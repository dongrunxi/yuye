import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  NEON,
  clamp,
  createGlowSprite,
  createRng,
  createSignMaterial,
  getGlowTexture,
  neonMaterial,
  onUpdate,
  pbr,
  setLayer,
  setBoxBetween,
} from './core.js';
import {
  FONT_CN,
  FONT_DISPLAY,
  FONT_MONO,
  canvasTexture,
  createHoloLabelTexture,
  makeCanvas,
  rr,
  withAlpha,
} from './textures.js';
import { mergeStaticMeshes } from './merge.js';

const Z_AXIS = new THREE.Vector3(0, 0, 1);
const Y_AXIS = new THREE.Vector3(0, 1, 0);
const X_AXIS = new THREE.Vector3(1, 0, 0);
const _p0 = new THREE.Vector3();
const _p1 = new THREE.Vector3();
const _p2 = new THREE.Vector3();
const _t = new THREE.Vector3();
const _side = new THREE.Vector3();
const _up = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _m = new THREE.Matrix4();

/* ------------------------------------------------------------------ *
 *  Curve helpers
 * ------------------------------------------------------------------ */

function segmentFrame(curve, t0, t1) {
  const tm = (t0 + t1) * 0.5;
  const p = curve.getPointAt(tm);
  const tangent = curve.getTangentAt(tm).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(Z_AXIS, tangent);
  const len = curve.getPointAt(t1).distanceTo(curve.getPointAt(t0));
  return { p, q, len, tangent };
}

/** Bake a box into the merged geometry list, local to a segment frame. */
function pushSegmentBox(list, frame, localX, localY, width, height, extraLength = 0.07) {
  const geo = new THREE.BoxGeometry(width, height, frame.len + extraLength);
  geo.translate(localX, localY, 0);
  geo.applyQuaternion(frame.q);
  geo.translate(frame.p.x, frame.p.y, frame.p.z);
  list.push(geo);
}

function offsetCurve(curve, dx, dy, segments = 80) {
  const points = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, _p0);
    curve.getTangentAt(t, _t).normalize();
    _side.crossVectors(Y_AXIS, _t).normalize();
    points.push(new THREE.Vector3(_p0.x + _side.x * dx, _p0.y + dy, _p0.z + _side.z * dx));
  }
  return new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.2);
}

function addTube(parent, curve, dx, dy, radius, material, segments = 100) {
  const c = offsetCurve(curve, dx, dy, segments);
  const geo = new THREE.TubeGeometry(c, segments, radius, 5, false);
  const m = new THREE.Mesh(geo, material);
  parent.add(m);
  return m;
}

function orientedFrame(curve, t) {
  const p = curve.getPointAt(t);
  const tangent = curve.getTangentAt(t).normalize();
  const side = new THREE.Vector3().crossVectors(Y_AXIS, tangent).normalize();
  const up = new THREE.Vector3().crossVectors(tangent, side).normalize();
  const matrix = new THREE.Matrix4().makeBasis(side, up, tangent);
  return { p, side, up, tangent, quaternion: new THREE.Quaternion().setFromRotationMatrix(matrix) };
}

/* ------------------------------------------------------------------ *
 *  Elevated maglev guideway + train
 * ------------------------------------------------------------------ */

function createTrainWindowTexture() {
  const w = 1024;
  const h = 160;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#060d18';
  ctx.fillRect(0, 0, w, h);

  // frame bands top / bottom
  ctx.fillStyle = '#0a1322';
  ctx.fillRect(0, 0, w, 14);
  ctx.fillRect(0, h - 16, w, 16);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(0, 14, w, 2);

  const windows = 9;
  const margin = 24;
  const ww = (w - margin * 2) / windows;
  for (let i = 0; i < windows; i++) {
    const x = margin + i * ww + 7;
    const y = 24;
    const width = ww - 14;
    const height = h - 50;
    const lit = i % 3 !== 1;
    rr(ctx, x, y, width, height, 11);
    if (!lit) {
      ctx.fillStyle = '#0f2238';
      ctx.fill();
      ctx.strokeStyle = 'rgba(125,188,233,0.25)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      continue;
    }
    const g = ctx.createLinearGradient(0, y, 0, y + height);
    g.addColorStop(0, '#fff4df');
    g.addColorStop(0.55, '#b5e5ff');
    g.addColorStop(1, '#356a9e');
    ctx.fillStyle = g;
    ctx.fill();
    // silhouettes
    ctx.fillStyle = 'rgba(6,14,26,0.72)';
    const px = x + width * (0.25 + (i % 4) * 0.14);
    ctx.beginPath();
    ctx.arc(px, y + height * 0.52, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(px - 13, y + height * 0.63, 26, height * 0.4);
    ctx.strokeStyle = 'rgba(255,255,255,0.68)';
    ctx.lineWidth = 2.5;
    rr(ctx, x, y, width, height, 11);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fillRect(x + 6, y + 6, width * 0.28, 3);
  }

  return canvasTexture(canvas);
}

export function buildGuideway(root, options = {}) {
  const { track = true, train: withTrain = true } = options;
  const curve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-58, 17.6, 4),
      new THREE.Vector3(-44, 16.0, -14),
      new THREE.Vector3(-33, 14.6, -34),
      new THREE.Vector3(-24, 13.6, -53),
      new THREE.Vector3(-17, 12.7, -72),
      new THREE.Vector3(-11, 11.9, -94),
      new THREE.Vector3(-6, 11.3, -118),
      new THREE.Vector3(-2.5, 10.9, -136),
    ],
    false,
    'catmullrom',
    0.35,
  );
  curve.arcLengthDivisions = 360;
  const length = curve.getLength();

  const guideBellMats = {
    deck: pbr(0x182233, { roughness: 0.42, metalness: 0.62 }),
    rail: pbr(0x273449, { roughness: 0.3, metalness: 0.86 }),
    support: pbr(0x111a2b, { roughness: 0.55, metalness: 0.45 }),
  };

  let guidewayDeck = null;
  let train = null;

  if (track) {
    const deckGeos = [];
    const railGeos = [];
    const N = 64;
    for (let i = 0; i < N; i++) {
      const frame = segmentFrame(curve, i / N, (i + 1) / N);
      pushSegmentBox(deckGeos, frame, 0, -0.27, 4.2, 0.54, 0.1);
      pushSegmentBox(deckGeos, frame, 0, -0.92, 1.55, 0.9, 0.08);
      pushSegmentBox(deckGeos, frame, -2.06, 0.12, 0.17, 0.58, 0.04);
      pushSegmentBox(deckGeos, frame, 2.06, 0.12, 0.17, 0.58, 0.04);
      pushSegmentBox(railGeos, frame, -1.25, 0.035, 0.16, 0.08, 0.06);
      pushSegmentBox(railGeos, frame, 1.25, 0.035, 0.16, 0.08, 0.06);
      pushSegmentBox(railGeos, frame, 0, 0.035, 0.14, 0.07, 0.06);
    }
    guidewayDeck = new THREE.Mesh(mergeGeometries(deckGeos, false), guideBellMats.deck);
    guidewayDeck.name = 'guideway-deck';
    root.add(guidewayDeck);
    const rails = new THREE.Mesh(mergeGeometries(railGeos, false), guideBellMats.rail);
    rails.name = 'guideway-rails';
    root.add(rails);

    // glowing edge rails
    const cyan = neonMaterial(NEON.cyan, 2.7);
    const blue = neonMaterial(NEON.blue, 2.4);
    addTube(root, curve, -2.1, -0.38, 0.085, cyan, 96);
    addTube(root, curve, 2.1, -0.38, 0.085, cyan, 96);
    addTube(root, curve, 0, -1.45, 0.11, blue, 80);

    // support columns
    const supportGeos = [];
    for (const t of [0.17, 0.32, 0.47, 0.61, 0.74, 0.86]) {
      const frame = orientedFrame(curve, t);
      const topY = frame.p.y - 1.2;
      const colGeo = new THREE.BoxGeometry(1.0, topY, 1.0);
      colGeo.translate(frame.p.x, topY / 2, frame.p.z);
      supportGeos.push(colGeo);
      const cross = new THREE.BoxGeometry(5.0, 0.5, 0.95);
      cross.applyQuaternion(frame.quaternion);
      cross.translate(frame.p.x, topY - 0.1, frame.p.z);
      supportGeos.push(cross);
      const collar = new THREE.BoxGeometry(1.9, 0.45, 1.9);
      collar.translate(frame.p.x, 0.22, frame.p.z);
      supportGeos.push(collar);
    }
    const supports = new THREE.Mesh(mergeGeometries(supportGeos, false), guideBellMats.support);
    supports.name = 'guideway-supports';
    root.add(supports);
  }

  // ---- the train ----
  if (withTrain) {
  train = new THREE.Group();
  train.name = 'maglev-train';
  root.add(train);

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xeaf3ff, roughness: 0.3, metalness: 0.25, emissive: 0x8ab4ee, emissiveIntensity: 0.82 });
  const bodyMatBlue = new THREE.MeshStandardMaterial({ color: 0xb9cbe6, roughness: 0.3, metalness: 0.3, emissive: 0x4c73b8, emissiveIntensity: 0.58 });
  const roofMat = pbr(0x172235, { roughness: 0.35, metalness: 0.7 });
  const windowMat = new THREE.MeshBasicMaterial({
    map: createTrainWindowTexture(),
    color: new THREE.Color(1.7, 1.7, 1.7),
    toneMapped: false,
    side: THREE.DoubleSide,
  });
  const trainBlue = neonMaterial(0x2f8dff, 2.5);
  const trainCyan = neonMaterial(NEON.cyan, 2.8);
  const headMat = neonMaterial(0xf2fbff, 4.5);
  const redMat = neonMaterial(0xff2438, 4.2);

  const bodyGeo = new RoundedBoxGeometry(2.9, 2.92, 10.6, 4, 0.5);
  const roofGeo = new RoundedBoxGeometry(1.2, 0.24, 3.1, 2, 0.1);
  const windowGeo = new THREE.PlaneGeometry(8.9, 0.82);
  const stripeGeo = new THREE.PlaneGeometry(9.5, 0.17);
  const stripeGeo2 = new THREE.PlaneGeometry(9.5, 0.06);
  const noseGeo = new THREE.SphereGeometry(1, 20, 14);
  const lampGeo = new THREE.SphereGeometry(0.12, 10, 8);
  const underGeo = new THREE.BoxGeometry(1.6, 0.06, 8.2);

  const CAR_LEN = 10.6;
  const CAR_SPACING = 12.1;
  const CARS = 4;
  const cars = [];

  for (let i = 0; i < CARS; i++) {
    const car = new THREE.Group();
    const isHead = i === 0;
    const isTail = i === CARS - 1;

    const body = new THREE.Mesh(bodyGeo, i % 2 === 0 ? bodyMat : bodyMatBlue);
    body.position.y = 1.82;
    car.add(body);

    // dark skirt
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.35, 9.4), roofMat);
    skirt.position.set(0, 0.34, 0);
    car.add(skirt);
    // roof pack
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.y = 3.38;
    car.add(roof);
    const roofUnit = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.15, 2.2), roofMat);
    roofUnit.position.set(0, 3.58, -0.2);
    car.add(roofUnit);

    // side windows & livery stripes
    for (const s of [-1, 1]) {
      const win = new THREE.Mesh(windowGeo, windowMat);
      win.position.set(s * 1.455, 2.02, 0);
      win.rotation.y = s * Math.PI / 2;
      car.add(win);

      const stripe = new THREE.Mesh(stripeGeo, trainBlue);
      stripe.position.set(s * 1.462, 1.05, 0);
      stripe.rotation.y = s * Math.PI / 2;
      car.add(stripe);

      const stripe2 = new THREE.Mesh(stripeGeo2, trainCyan);
      stripe2.position.set(s * 1.462, 0.91, 0);
      stripe2.rotation.y = s * Math.PI / 2;
      car.add(stripe2);
    }

    // under-car neon wash
    const under = new THREE.Mesh(underGeo, trainCyan);
    under.position.set(0, 0.18, 0);
    car.add(under);

    // door seams
    for (const s of [-1, 1]) {
      for (const dz of [-3.0, 2.9]) {
        const seam = new THREE.Mesh(new THREE.BoxGeometry(0.02, 2.3, 0.04), roofMat);
        seam.position.set(s * 1.46, 1.95, dz);
        car.add(seam);
      }
    }

    // rounded end caps
    if (isHead) {
      const nose = new THREE.Mesh(noseGeo, bodyMat);
      nose.scale.set(1.45, 1.46, 2.1);
      nose.position.set(0, 1.82, 5.35);
      car.add(nose);
      // wraparound windshield strip on the nose
      const windshield = new THREE.Mesh(new THREE.PlaneGeometry(1.65, 0.5), windowMat);
      windshield.position.set(0, 2.35, 7.41);
      windshield.rotation.x = -0.28;
      car.add(windshield);
      for (const s of [-1, 1]) {
        const lamp = new THREE.Mesh(lampGeo, headMat);
        lamp.position.set(s * 0.82, 1.22, 7.35);
        car.add(lamp);
        const glow = createGlowSprite(0xcff3ff, 2.6, 0.8);
        glow.position.set(s * 0.82, 1.22, 7.5);
        car.add(glow);
      }
    }
    if (isTail) {
      const nose = new THREE.Mesh(noseGeo, bodyMat);
      nose.scale.set(1.45, 1.46, 2.1);
      nose.position.set(0, 1.82, -5.35);
      car.add(nose);
      for (const s of [-1, 1]) {
        const lamp = new THREE.Mesh(lampGeo, redMat);
        lamp.position.set(s * 0.84, 1.28, -7.36);
        car.add(lamp);
        const glow = createGlowSprite(0xff2a3d, 2.3, 0.75);
        glow.position.set(s * 0.84, 1.28, -7.5);
        car.add(glow);
      }
    }

    // collapse shared-material parts of the car into a handful of draw calls
    mergeStaticMeshes(car, { name: 'train-car' });
    train.add(car);
    cars.push(car);
  }

  // place train cars along guideway
  const setCarTransform = (car, s) => {
    const u = clamp(s / length, 0.0005, 0.9995);
    const frame = orientedFrame(curve, u);
    car.position.copy(frame.p).addScaledVector(frame.up, 0.16);
    car.quaternion.copy(frame.quaternion);
  };

  const trainState = { offset: 84, speed: 8.5 };
  const updateTrain = (time) => {
    const period = length + CARS * CAR_SPACING + 26;
    const sHead = ((trainState.offset + time * trainState.speed) % period) - 12;
    for (let i = 0; i < CARS; i++) {
      const s = sHead - i * CAR_SPACING;
      const visible = s > 4 && s < length - 4;
      cars[i].visible = visible;
      if (visible) setCarTransform(cars[i], s);
    }
  };
  updateTrain(0);
  onUpdate((dt, time) => updateTrain(time));
  }

  if (track) {
    // a tiny station sign hanging under the guideway
    const tag = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 2.2),
      createSignMaterial(createHoloLabelTexture('MAGLEV // LINE 08', 'CPT HARBOR · 4 MIN'), {
        intensity: 1.5,
        additive: true,
        opacity: 0.9,
        flicker: 0.22,
        scan: 0.3,
        seed: 72,
      }),
    );
    tag.position.set(-23.6, 10.45, -53.6);
    tag.rotation.y = Math.PI / 2 + 0.08;
    tag.renderOrder = 2;
    tag.layers.set(1);
    root.add(tag);
  }

  return { curve, length, train, guideway: guidewayDeck };
}

/* ------------------------------------------------------------------ *
 *  Glazed pedestrian skybridge
 * ------------------------------------------------------------------ */

export function buildSkybridge(root) {
  const curve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(61, 11.5, -5),
      new THREE.Vector3(49, 10.9, -22),
      new THREE.Vector3(38, 10.3, -39),
      new THREE.Vector3(27, 9.8, -55),
      new THREE.Vector3(15, 9.35, -69),
      new THREE.Vector3(1, 8.95, -82),
      new THREE.Vector3(-16, 8.58, -93),
      new THREE.Vector3(-31, 8.25, -100.5),
    ],
    false,
    'catmullrom',
    0.3,
  );
  curve.arcLengthDivisions = 360;
  const length = curve.getLength();
  const N = 72;

  const frameMat = pbr(0x142033, { roughness: 0.34, metalness: 0.78 });
  const slabMat = pbr(0x1c2a3e, { roughness: 0.45, metalness: 0.58 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x8bd6ff,
    roughness: 0.06,
    metalness: 0.15,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide,
    depthWrite: false,
    emissive: 0x0f3156,
    emissiveIntensity: 0.8,
  });

  const slabGeos = [];
  const glassGeos = [];
  const frameGeos = [];
  const lightGeos = [];

  for (let i = 0; i < N; i++) {
    const frame = segmentFrame(curve, i / N, (i + 1) / N);
    // floor slab and roof slab
    pushSegmentBox(slabGeos, frame, 0, -0.16, 3.7, 0.3, 0.08);
    pushSegmentBox(slabGeos, frame, 0, 3.08, 3.35, 0.2, 0.08);
    // glazed sides
    pushSegmentBox(glassGeos, frame, -1.66, 1.48, 0.055, 2.7, 0.02);
    pushSegmentBox(glassGeos, frame, 1.66, 1.48, 0.055, 2.7, 0.02);
    // interior ceiling light strips
    if (i % 2 === 0) {
      pushSegmentBox(lightGeos, frame, 0, 2.93, 0.44, 0.055, 0.12);
      pushSegmentBox(lightGeos, frame, 0, 0.035, 1.2, 0.025, 0.12);
    }
  }

  // structural hoops every ~5m
  const hoopCount = 24;
  for (let i = 0; i <= hoopCount; i++) {
    const f = segmentFrame(curve, Math.max(0, i / hoopCount - 0.003), Math.min(1, i / hoopCount + 0.003));
    pushSegmentBox(frameGeos, f, -1.7, 1.5, 0.16, 2.94, 0.02);
    pushSegmentBox(frameGeos, f, 1.7, 1.5, 0.16, 2.94, 0.02);
    pushSegmentBox(frameGeos, f, 0, 3.05, 3.55, 0.16, 0.02);
    pushSegmentBox(frameGeos, f, 0, -0.02, 3.7, 0.18, 0.02);
  }

  const slab = new THREE.Mesh(mergeGeometries(slabGeos, false), slabMat);
  root.add(slab);
  const glass = new THREE.Mesh(mergeGeometries(glassGeos, false), glassMat);
  glass.renderOrder = 3;
  root.add(glass);
  const frames = new THREE.Mesh(mergeGeometries(frameGeos, false), frameMat);
  root.add(frames);
  const lights = new THREE.Mesh(mergeGeometries(lightGeos, false), neonMaterial(0xd8f4ff, 2.0));
  root.add(lights);

  // neon ribbons along roof + floor
  const edgeCyan = neonMaterial(NEON.cyan, 2.5);
  const edgePink = neonMaterial(NEON.pink, 2.2);
  addTube(root, curve, -1.73, 3.18, 0.075, edgeCyan, 100);
  addTube(root, curve, 1.73, 3.18, 0.075, edgeCyan, 100);
  addTube(root, curve, -1.75, -0.3, 0.065, edgePink, 100);
  addTube(root, curve, 1.75, -0.3, 0.065, edgePink, 100);

  // cyan handrail line inside
  addTube(root, curve, -1.45, 1.05, 0.035, edgeCyan, 80);
  addTube(root, curve, 1.45, 1.05, 0.035, edgeCyan, 80);

  // columns on the open part of the crossing
  const supportGeos = [];
  const supportMat = pbr(0x131e30, { roughness: 0.55, metalness: 0.45 });
  for (const t of [0.61, 0.75, 0.895]) {
    const frame = orientedFrame(curve, t);
    const top = frame.p.y - 0.42;
    const col = new THREE.BoxGeometry(0.95, top, 0.95);
    col.translate(frame.p.x, top / 2, frame.p.z);
    supportGeos.push(col);
    const cross = new THREE.BoxGeometry(4.5, 0.45, 0.9);
    cross.applyQuaternion(frame.quaternion);
    cross.translate(frame.p.x, top - 0.05, frame.p.z);
    supportGeos.push(cross);
    const collar = new THREE.BoxGeometry(1.8, 0.42, 1.8);
    collar.translate(frame.p.x, 0.21, frame.p.z);
    supportGeos.push(collar);
  }
  root.add(new THREE.Mesh(mergeGeometries(supportGeos, false), supportMat));

  // a few silhouettes walking inside
  const suitColors = [0x0a101b, 0x111827, 0x0c1927, 0x15101f, 0x101820, 0x0b1621, 0x171a22];
  const bridgePeople = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const t = 0.42 + i * 0.048 + (i % 2) * 0.012;
    const f = orientedFrame(curve, Math.min(0.92, t));
    const person = new THREE.Group();
    const mat = pbr(suitColors[i % suitColors.length], { roughness: 0.7, metalness: 0.05 });
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.62, 4, 8), mat);
    torso.position.y = 1.12;
    person.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), mat);
    head.position.y = 1.66;
    person.add(head);
    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.55, 3, 6), mat);
      leg.position.set(s * 0.1, 0.47, (i % 2 === 0 ? 1 : -1) * s * 0.12);
      leg.rotation.x = s * (i % 2 === 0 ? 0.25 : -0.25);
      person.add(leg);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.42, 3, 6), mat);
      arm.position.set(s * 0.26, 1.14, 0);
      arm.rotation.z = s * 0.18;
      arm.rotation.x = s * 0.12;
      person.add(arm);
    }
    person.position.copy(f.p).addScaledVector(f.up, 0.13).addScaledVector(f.side, (i % 3 - 1) * 0.58);
    person.quaternion.copy(f.quaternion);
    person.rotateY(i % 2 === 0 ? 0 : Math.PI);
    person.scale.setScalar(0.94 + (i % 3) * 0.035);
    mergeStaticMeshes(person, { name: 'bridge-person' });
    bridgePeople.add(person);
  }
  setLayer(bridgePeople, 1);
  root.add(bridgePeople);

  // holo tag bolted to the outer roof near the camera side
  const tagInfo = createHoloLabelTexture('SKYWALK // 08', 'PEDESTRIAN LINK · OPEN');
  const tag = new THREE.Mesh(
    new THREE.PlaneGeometry(6.2, 2.13),
    createSignMaterial(tagInfo, { intensity: 1.55, additive: true, opacity: 0.9, flicker: 0.2, scan: 0.25, seed: 92 }),
  );
  tag.position.set(35.15, 12.52, -42.1);
  tag.rotation.y = -0.68;
  tag.renderOrder = 4;
  tag.layers.set(1);
  root.add(tag);

  return { curve, length, glass, slab };
}

/* ------------------------------------------------------------------ *
 *  Holographic whale
 * ------------------------------------------------------------------ */

function createWhaleBodyGeometry() {
  const X_SEG = 68;
  const V_SEG = 44;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= X_SEG; i++) {
    const t = i / X_SEG;
    const x = -2.85 + 5.2 * t;
    const p = Math.pow(t, 0.64);
    const envelope = Math.pow(Math.max(0, Math.sin(Math.PI * p)), 0.58);
    const radius = 1.22 * envelope;
    for (let j = 0; j <= V_SEG; j++) {
      const v = j / V_SEG;
      const a = v * Math.PI * 2;
      // Slightly fuller belly, narrower back.
      const yScale = Math.cos(a) > 0 ? 0.74 : 0.86;
      const y = Math.cos(a) * radius * yScale - 0.06 * Math.sin(Math.PI * t);
      const z = Math.sin(a) * radius;
      positions.push(x, y, z);
      uvs.push(t, v);
    }
  }
  for (let i = 0; i < X_SEG; i++) {
    for (let j = 0; j < V_SEG; j++) {
      const a = i * (V_SEG + 1) + j;
      const b = a + V_SEG + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function finGeometry(points) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 2) {
    if (i + 1 < points.length) {
      shape.quadraticCurveTo(points[i][0], points[i][1], points[i + 1][0], points[i + 1][1]);
    } else {
      shape.lineTo(points[i][0], points[i][1]);
    }
  }
  shape.closePath();
  return new THREE.ShapeGeometry(shape, 16);
}

export function buildWhale(root) {
  const whale = new THREE.Group();
  const base = new THREE.Vector3(-17.5, 49.5, -94);
  whale.position.copy(base);
  whale.scale.setScalar(5.35);
  whale.rotation.z = 0.1;
  whale.rotation.y = 0.08;
  root.add(whale);

  const holoUniforms = {
    uTime: { value: 0 },
    uColorA: { value: new THREE.Color(0x0090f0) },
    uColorB: { value: new THREE.Color(0x86ecff) },
    uIntensity: { value: 1.65 },
  };
  const holoMaterial = new THREE.ShaderMaterial({
    uniforms: holoUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorldPos = world.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - world.xyz);
        vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uIntensity;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        vec3 n = normalize(vNormalW);
        float facing = abs(dot(n, normalize(vViewDir)));
        float fresnel = pow(1.0 - facing, 2.1);
        float rim = pow(1.0 - facing, 4.6);

        // longitudinal hologram scanlines
        float scan = 0.72 + 0.28 * sin(vWorldPos.y * 4.6 - uTime * 2.8);
        float fine = 0.88 + 0.12 * sin(vWorldPos.y * 38.0 - uTime * 14.0);

        // slow bright bands moving up the projection
        float band = smoothstep(0.72, 1.0, sin(vWorldPos.y * 0.55 - uTime * 0.85 + vWorldPos.x * 0.08));
        float band2 = smoothstep(0.82, 1.0, sin(vWorldPos.y * 0.22 + uTime * 0.4));

        // sparse hologram mesh baked into UVs
        float gx = smoothstep(0.962, 1.0, abs(sin(vUv.x * 3.14159265 * 16.0)));
        float gy = smoothstep(0.965, 1.0, abs(sin(vUv.y * 3.14159265 * 19.0)));
        float grid = max(gx * 0.42, gy * 0.3);

        // flicker + occasional signal interference
        float flick = 0.9 + 0.1 * sin(uTime * 27.0 + vWorldPos.y * 3.0);
        float drop = step(0.985, fract(sin(floor(uTime * 9.0) * 5.31 + 0.7) * 43758.5));

        float glow = 0.46 + rim * 1.5 + fresnel * 0.55 + band * 0.4 + band2 * 0.16 + grid * 0.32;
        vec3 col = mix(uColorA, uColorB, clamp(rim * 0.9 + fresnel * 0.35 + grid * 0.22 + band * 0.22, 0.0, 1.0));
        col *= glow * scan * fine * uIntensity * (1.0 - drop * 0.55) * flick;

        float alpha = clamp(0.5 + rim * 0.34 + fresnel * 0.08 + grid * 0.17 + band * 0.13, 0.0, 0.96) * (1.0 - drop * 0.65);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    blending: THREE.NormalBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
    fog: false,
  });

  const body = new THREE.Mesh(createWhaleBodyGeometry(), holoMaterial);
  body.renderOrder = 6;
  whale.add(body);

  // tail section
  const tail = new THREE.Group();
  tail.position.set(2.1, 0, 0);
  whale.add(tail);

  const tailCone = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.2, 22, 1, true), holoMaterial);
  tailCone.rotation.z = -Math.PI / 2;
  // after the rotation local X becomes the vertical axis; flatten it slightly
  tailCone.scale.set(0.82, 1, 1);
  tailCone.position.set(1.1, 0, 0);
  tail.add(tailCone);

  const fluke = new THREE.Mesh(
    finGeometry([
      [1.72, 0.06],
      [2.25, 0.95],
      [2.78, 1.58],
      [2.77, 0.92],
      [3.12, 0.34],
      [2.82, 0.12],
      [2.74, -0.56],
      [2.36, -1.08],
      [1.78, -0.1],
    ]),
    holoMaterial,
  );
  fluke.position.set(0.05, 0, 0);
  fluke.renderOrder = 6;
  tail.add(fluke);

  // pectoral fins
  const finGeo = finGeometry([
    [0.0, 0.08],
    [0.2, -0.45],
    [0.82, -0.98],
    [1.02, -1.16],
    [0.72, -0.37],
    [0.32, 0.1],
  ]);
  const fins = [];
  for (const s of [-1, 1]) {
    const fin = new THREE.Mesh(finGeo, holoMaterial);
    fin.position.set(-0.55, -0.72, s * 0.8);
    fin.rotation.y = s * 0.3;
    fin.rotation.x = s * 0.22;
    fin.rotation.z = -0.85;
    fin.renderOrder = 6;
    whale.add(fin);
    fins.push(fin);
  }

  // dorsal fin
  const dorsal = new THREE.Mesh(
    finGeometry([
      [0.0, 0.0],
      [0.12, 0.26],
      [0.34, 0.58],
      [0.46, 0.66],
      [0.42, 0.34],
      [0.4, 0.0],
    ]),
    holoMaterial,
  );
  dorsal.position.set(0.5, 0.86, 0);
  dorsal.renderOrder = 6;
  whale.add(dorsal);

  // body seam rings / highlight hoops
  const hoopMat = neonMaterial(0x86f2ff, 1.35);
  for (const [x, radius] of [
    [-2.25, 0.48],
    [-1.5, 1.16],
    [1.15, 0.8],
  ]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.018, 5, 44), hoopMat);
    hoop.rotation.y = Math.PI / 2;
    hoop.position.x = x;
    hoop.scale.y = 0.82;
    whale.add(hoop);
  }

  // eyes
  const eyeMat = neonMaterial(0xdffdff, 5.0);
  for (const s of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 9), eyeMat);
    eye.position.set(-1.92, 0.15, s * 1.08);
    whale.add(eye);

    // curved mouth line sweeping back from the snout
    const mouthCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.72, -0.06, s * 0.36),
      new THREE.Vector3(-2.38, -0.3, s * 0.78),
      new THREE.Vector3(-1.8, -0.43, s * 1.0),
      new THREE.Vector3(-1.18, -0.38, s * 1.1),
    ]);
    const mouth = new THREE.Mesh(new THREE.TubeGeometry(mouthCurve, 20, 0.018, 5, false), neonMaterial(0x9ff6ff, 2.2));
    whale.add(mouth);
  }

  // projection glow & halo
  const aura = createGlowSprite(0x2bcfff, 26, 0.11, { renderOrder: 1 });
  aura.position.set(0.5, 0.4, -1.2);
  whale.add(aura);
  const aura2 = createGlowSprite(0x5a55ff, 18, 0.07, { renderOrder: 1 });
  aura2.position.set(1.5, -0.6, 0.5);
  whale.add(aura2);

  // floating projection particles
  const rng = createRng(808);
  const pcount = 170;
  const pos = new Float32Array(pcount * 3);
  for (let i = 0; i < pcount; i++) {
    pos[i * 3] = rng.range(-20, 22);
    pos[i * 3 + 1] = rng.range(-9, 11);
    pos[i * 3 + 2] = rng.range(-7, 7);
  }
  const pgeo = new THREE.BufferGeometry();
  pgeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pmat = new THREE.PointsMaterial({
    map: getGlowTexture(),
    color: new THREE.Color(0x6cecff),
    size: 0.42,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const motes = new THREE.Points(pgeo, pmat);
  motes.position.copy(base);
  motes.layers.set(1);
  root.add(motes);

  onUpdate((dt, time) => {
    holoUniforms.uTime.value = time;
    whale.position.y = base.y + Math.sin(time * 0.42) * 0.95 + Math.sin(time * 0.91) * 0.28;
    whale.position.x = base.x + Math.sin(time * 0.26) * 0.8;
    whale.rotation.z = 0.1 + Math.sin(time * 0.37) * 0.035;
    whale.rotation.y = 0.08 + Math.sin(time * 0.22) * 0.035;
    tail.rotation.z = 0.22 + Math.sin(time * 1.15) * 0.17;
    tail.rotation.y = Math.sin(time * 0.84) * 0.12;
    fins[0].rotation.z = -0.85 + Math.sin(time * 1.02) * 0.12;
    fins[1].rotation.z = -0.85 - Math.sin(time * 1.02 + 0.6) * 0.12;
    motes.rotation.y = time * 0.015;
    motes.position.y = base.y + Math.sin(time * 0.42) * 0.6;
    pmat.opacity = 0.65 + Math.sin(time * 1.7) * 0.12;
  });

  return { whale, holoUniforms, tail };
}

/* ------------------------------------------------------------------ *
 *  Flying craft & light trails
 * ------------------------------------------------------------------ */

let _trailTexture = null;
function getTrailTexture() {
  if (_trailTexture) return _trailTexture;
  const w = 512;
  const h = 128;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  // bright at the engine (u = 0, left), fading toward the right
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.06, 'rgba(255,255,255,0.8)');
  g.addColorStop(0.28, 'rgba(255,255,255,0.3)');
  g.addColorStop(0.62, 'rgba(255,255,255,0.08)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // soften top and bottom
  ctx.globalCompositeOperation = 'destination-in';
  const v = ctx.createLinearGradient(0, 0, 0, h);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(0.3, 'rgba(0,0,0,0.8)');
  v.addColorStop(0.5, 'rgba(0,0,0,1)');
  v.addColorStop(0.7, 'rgba(0,0,0,0.8)');
  v.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, w, h);

  _trailTexture = canvasTexture(canvas);
  return _trailTexture;
}

export function createCraft(color) {
  const group = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({ color: 0x16263e, roughness: 0.32, metalness: 0.82 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x2b3d5c, roughness: 0.28, metalness: 0.85 });
  const canopyMat = new THREE.MeshStandardMaterial({
    color: 0x0a1c33,
    roughness: 0.08,
    metalness: 0.6,
    emissive: new THREE.Color(color),
    emissiveIntensity: 0.7,
  });
  const engineMat = neonMaterial(color, 4.5);
  const accentMat = neonMaterial(color, 2.2);

  const body = new THREE.Mesh(new RoundedBoxGeometry(4.6, 0.48, 1.0, 3, 0.2), hullMat);
  body.position.set(-0.15, 0, 0);
  group.add(body);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 10), hullMat);
  nose.scale.set(2.1, 0.72, 0.94);
  nose.position.set(-2.35, 0, 0);
  group.add(nose);

  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 9), canopyMat);
  canopy.scale.set(1.65, 0.7, 0.82);
  canopy.position.set(-0.95, 0.26, 0);
  group.add(canopy);

  const wingShape = new THREE.Shape();
  wingShape.moveTo(-1.15, 0.35);
  wingShape.lineTo(-0.35, 3.1);
  wingShape.lineTo(1.85, 2.75);
  wingShape.lineTo(1.25, 0.35);
  wingShape.closePath();
  const wingGeo = new THREE.ShapeGeometry(wingShape);
  const wingMat = new THREE.MeshStandardMaterial({ color: 0x111d30, roughness: 0.34, metalness: 0.8, side: THREE.DoubleSide });
  for (const s of [1, -1]) {
    const wing = new THREE.Mesh(wingGeo, wingMat);
    wing.rotation.x = Math.PI / 2;
    wing.scale.z = s;
    wing.position.y = -0.06;
    group.add(wing);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.035, 0.07), accentMat);
    strip.position.set(0.15, -0.02, s * 2.9);
    strip.rotation.y = s * -0.25;
    group.add(strip);
  }

  // vertical fin
  const finShape = new THREE.Shape();
  finShape.moveTo(1.15, 0.25);
  finShape.lineTo(1.9, 0.95);
  finShape.lineTo(2.1, 0.28);
  finShape.closePath();
  const fin = new THREE.Mesh(new THREE.ShapeGeometry(finShape), wingMat);
  fin.position.set(0.1, 0.15, 0);
  group.add(fin);

  // engine pods
  const podGeo = new THREE.CylinderGeometry(0.21, 0.24, 1.65, 12);
  podGeo.rotateZ(Math.PI / 2);
  const nozzleGeo = new THREE.CylinderGeometry(0.16, 0.2, 0.18, 14);
  nozzleGeo.rotateZ(Math.PI / 2);
  const glowSprites = [];
  for (const s of [-1, 1]) {
    const pod = new THREE.Mesh(podGeo, trimMat);
    pod.position.set(1.5, -0.07, s * 0.85);
    group.add(pod);
    const nozzle = new THREE.Mesh(nozzleGeo, engineMat);
    nozzle.position.set(2.42, -0.07, s * 0.85);
    group.add(nozzle);
    const glow = createGlowSprite(color, 2.7, 0.9);
    glow.position.set(2.75, -0.07, s * 0.85);
    group.add(glow);
    glowSprites.push(glow);
  }

  // small nav lights
  const nav = createGlowSprite(0xff3344, 1.3, 0.8);
  nav.position.set(2.0, 0.34, 0);
  group.add(nav);

  // light trails – vertical and horizontal crossed planes
  const trailMat = new THREE.MeshBasicMaterial({
    map: getTrailTexture(),
    color: new THREE.Color(color).multiplyScalar(1.7),
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
    fog: false,
  });
  const TRAIL_LEN = 30;
  const trailGeo = new THREE.PlaneGeometry(TRAIL_LEN, 3.2);
  const trailA = new THREE.Mesh(trailGeo, trailMat);
  trailA.position.set(2.55 + TRAIL_LEN / 2, -0.05, 0);
  trailA.layers.set(1);
  trailA.userData.trail = true;
  trailA.userData.noBounds = true;
  group.add(trailA);
  const trailB = new THREE.Mesh(trailGeo, trailMat);
  trailB.rotation.x = Math.PI / 2;
  trailB.position.set(2.55 + TRAIL_LEN / 2, -0.07, 0);
  trailB.layers.set(1);
  trailB.userData.trail = true;
  trailB.userData.noBounds = true;
  group.add(trailB);

  mergeStaticMeshes(group, { name: 'craft' });
  group.scale.setScalar(0.82);
  return { group, glowSprites, trailMat };
}

function buildFlyers(root) {
  const rng = createRng(9917);
  const configs = [
    { start: [-84, 71, -92], end: [88, 76, -108], speed: 25, phase: 0.12, color: 0x54e8ff },
    { start: [91, 63, -68], end: [-88, 68, -86], speed: 21, phase: 0.58, color: 0xffa64a },
    { start: [-75, 88, -150], end: [76, 83, -162], speed: 24, phase: 0.38, color: 0x66e8ff },
    { start: [10, 60, -54], end: [96, 72, -126], speed: 18, phase: 0.72, color: 0xff57ce },
    { start: [-104, 59, -154], end: [-18, 68, -68], speed: 17, phase: 0.84, color: 0xffb05a },
    { start: [89, 79, -146], end: [8, 71, -62], speed: 16, phase: 0.24, color: 0x5ee9ff },
  ];
  const flyers = configs.map((cfg) => {
    const { group, glowSprites, trailMat } = createCraft(cfg.color);
    // The distant craft are not worth re-drawing in the road reflection.
    setLayer(group, 1);
    root.add(group);
    const start = new THREE.Vector3(...cfg.start);
    const end = new THREE.Vector3(...cfg.end);
    return { cfg, group, glowSprites, trailMat, start, end };
  });

  onUpdate((dt, time) => {
    for (const f of flyers) {
      const { cfg, group, start, end } = f;
      const len = start.distanceTo(end);
      const u = ((cfg.phase + (time * cfg.speed) / len) % 1 + 1) % 1;
      group.position.lerpVectors(start, end, u);
      const dx = end.x - start.x;
      const dz = end.z - start.z;
      // model forward is local -X
      group.rotation.y = Math.atan2(dz, -dx);
      group.rotation.z = Math.sin(time * 0.5 + cfg.phase * 8) * 0.1;
      group.position.y += Math.sin(time * 0.9 + cfg.phase * 12) * 0.3;
      const flick = 0.86 + 0.14 * Math.sin(time * 26 + cfg.phase * 30) * Math.sin(time * 7.3 + cfg.phase);
      for (const glow of f.glowSprites) glow.material.opacity = 0.72 + 0.2 * flick;
      f.trailMat.opacity = 0.56 + 0.16 * flick;
    }
  });

  return flyers;
}

/* ------------------------------------------------------------------ *
 *  Entry point
 * ------------------------------------------------------------------ */

export function buildTransit(scene) {
  const root = new THREE.Group();
  root.name = 'transit';
  scene.add(root);

  const guideway = buildGuideway(root);
  const bridge = buildSkybridge(root);
  const whale = buildWhale(root);
  const flyers = buildFlyers(root);

  return { group: root, guideway, bridge, whale, flyers };
}
