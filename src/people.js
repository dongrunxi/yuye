import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  NEON,
  clamp,
  createGlowSprite,
  createRng,
  makeLimb,
  neonMaterial,
  onUpdate,
  pbr,
  setLayer,
  setObjectBetween,
} from './core.js';
import {
  createDeliveryTexture,
  createPlateTexture,
  makeCanvas,
  canvasTexture,
} from './textures.js';
import { mergeStaticMeshes, markNoMerge } from './merge.js';

const TAU = Math.PI * 2;
const Z_AXIS = new THREE.Vector3(0, 0, 1);
const Y_AXIS = new THREE.Vector3(0, 1, 0);

/* ------------------------------------------------------------------ *
 *  Shared bits
 * ------------------------------------------------------------------ */

const stdCache = new Map();
function std(hex, roughness = 0.6, metalness = 0.15) {
  const key = `${hex}:${roughness}:${metalness}`;
  if (!stdCache.has(key)) {
    stdCache.set(key, new THREE.MeshStandardMaterial({ color: hex, roughness, metalness }));
  }
  return stdCache.get(key);
}

// Hood shells need to show their inner side through the face opening, so they
// get a cached double-sided variant of the coat colour.
const hoodMatCache = new Map();
function hoodStd(hex) {
  if (!hoodMatCache.has(hex)) {
    hoodMatCache.set(hex, new THREE.MeshStandardMaterial({
      color: hex, roughness: 0.78, metalness: 0.08, side: THREE.DoubleSide,
    }));
  }
  return hoodMatCache.get(hex);
}

let _shadowTexture = null;
function getShadowTexture() {
  if (_shadowTexture) return _shadowTexture;
  const canvas = makeCanvas(128, 128);
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, 'rgba(0,0,0,0.8)');
  grad.addColorStop(0.45, 'rgba(0,0,0,0.5)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  _shadowTexture = canvasTexture(canvas);
  return _shadowTexture;
}

function addContactShadow(parent, x, y, z, width, length, rotY = 0, opacity = 0.62) {
  const holder = new THREE.Group();
  holder.position.set(x, y, z);
  holder.rotation.y = rotY;
  const geo = new THREE.PlaneGeometry(width, length);
  const mat = new THREE.MeshBasicMaterial({
    map: getShadowTexture(),
    color: 0x000000,
    transparent: true,
    opacity,
    depthWrite: false,
    toneMapped: false,
  });
  const plane = new THREE.Mesh(geo, mat);
  plane.rotation.x = -Math.PI / 2;
  plane.layers.set(1);
  holder.add(plane);
  holder.layers.set(1);
  parent.add(holder);
  return holder;
}

function tubeBetween(a, b, radius, material, radial = 10) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, radial), material);
  setObjectBetween(m, a, b);
  return m;
}

/** Slightly lightened/darkened hex derived from a base colour (kept in the dark palette). */
function shadeHex(hex, factor) {
  return new THREE.Color(hex).multiplyScalar(factor).getHex();
}

const _ringA = new THREE.Vector3();
const _ringB = new THREE.Vector3();
const _ringPos = new THREE.Vector3();
const _ringDir = new THREE.Vector3();

/** A torus positioned along the a→b axis at parameter t (rope/clamp rings, coils, cuffs). */
function addRing(parent, a, b, t, radius, tube, material, radial = 10) {
  _ringDir.subVectors(b, a);
  _ringPos.copy(a).addScaledVector(_ringDir, t);
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 4, radial), material);
  mesh.position.copy(_ringPos);
  mesh.quaternion.setFromUnitVectors(Z_AXIS, _ringDir.normalize());
  parent.add(mesh);
  return mesh;
}

/** A thin tube through a list of world-space points (cables, straps, umbrella hooks). */
function addCurveTube(parent, points, radius, material, tubular = 10, radial = 5) {
  const curve = new THREE.CatmullRomCurve3(points);
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, tubular, radius, radial, false), material);
  parent.add(mesh);
  return mesh;
}

/** A rectangular bar oriented along a→b. */
function addBarBetween(parent, a, b, width, depth, material) {
  const len = a.distanceTo(b);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, len, depth), material);
  setObjectBetween(mesh, a, b);
  parent.add(mesh);
  return mesh;
}

/* ------------------------------------------------------------------ *
 *  Motorcycles
 * ------------------------------------------------------------------ */

export function createBike(options = {}) {
  const {
    hero = false,
    bodyColor = 0x10213d,
    accent = NEON.cyan,
    rider = hero,
    deliveryBox = hero,
    kickstand = false,
    kickstandLean = 0,
  } = options;

  const group = new THREE.Group();
  const wheels = [];

  const rubber = std(0x05070b, 0.86, 0.02);
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x2c3a4e, roughness: 0.26, metalness: 0.92 });
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.24, metalness: 0.72 });
  const bodyMat2 = new THREE.MeshStandardMaterial({ color: 0x0a111b, roughness: 0.34, metalness: 0.64 });
  const engineMat = new THREE.MeshStandardMaterial({ color: 0x1d2838, roughness: 0.42, metalness: 0.82 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0x99adc6, roughness: 0.18, metalness: 0.96 });
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x070b12, roughness: 0.68, metalness: 0.08 });
  const accentMat = neonMaterial(accent, 3.2);
  const redMat = neonMaterial(0xff2234, hero ? 4.2 : 1.6);
  const amberMat = neonMaterial(0xffa53c, hero ? 2.8 : 0.9);
  const headMat = neonMaterial(0xf2fbff, hero ? 4.5 : 0.8);
  const cyanGlowMat = neonMaterial(accent, 2.8);

  // Shared bolt-on materials (std() caches them, which also lets the static
  // merge group the small parts by material instead of per mesh).
  const darkMetal = std(0x121a25, 0.42, 0.82);
  const tireShoulder = std(0x0c1219, 0.84, 0.03);
  const brakeSteel = std(0x7e8b9c, 0.28, 0.92);
  const leatherTrim = std(0x182231, 0.62, 0.12);
  const finMat = std(0x1b2532, 0.52, 0.78);
  const cableMat = std(0x0a1017, 0.62, 0.1);
  const indicatorHousing = std(0x0c121b, 0.52, 0.42);
  const reflectiveMat = std(0x9fb2c5, 0.4, 0.3);
  const mirrorGlassMat = new THREE.MeshBasicMaterial({ color: 0x75d9ff, toneMapped: false, side: THREE.DoubleSide });

  // Accepts an existing Mesh or a bare Geometry (a default dark material is applied
  // and can be swapped with `.material = ...` immediately afterwards).
  const add = (thing, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const mesh = thing.isMesh ? thing : new THREE.Mesh(thing, bodyMat2);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    group.add(mesh);
    return mesh;
  };

  const makeWheel = (radius, width = 0.23, sprocket = false) => {
    const wheel = new THREE.Group();

    // Tire – the old build scaled local X after the axle rotation, which
    // squashed the rolling plane and pushed the spokes through the tire.
    // Scaling local Z instead gives the tire its real axial width.
    const tire = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.7, radius * 0.3, 14, 32), rubber);
    tire.rotation.y = Math.PI / 2;
    tire.scale.z = width / 0.26;
    wheel.add(tire);

    // Raised shoulder bands + tread blocks.
    const shoulderGeo = new THREE.TorusGeometry(radius * 0.86, radius * 0.028, 5, 26);
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Mesh(shoulderGeo, tireShoulder);
      shoulder.rotation.y = Math.PI / 2;
      shoulder.position.x = side * width * 0.4;
      wheel.add(shoulder);
    }
    const treadGeo = new THREE.BoxGeometry(width * 0.52, radius * 0.05, radius * 0.12);
    const treadCount = 14;
    for (let i = 0; i < treadCount; i++) {
      const a = (i / treadCount) * TAU;
      const tread = new THREE.Mesh(treadGeo, tireShoulder);
      tread.position.set(0, Math.cos(a) * radius * 0.982, Math.sin(a) * radius * 0.982);
      tread.rotation.x = a;
      wheel.add(tread);
    }

    // Open rim barrel: the hub, spokes and rotor stay readable through it.
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.42, radius * 0.42, width * 0.66, 24, 1, true), rimMat);
    rim.rotation.z = Math.PI / 2;
    wheel.add(rim);
    const lipGeo = new THREE.TorusGeometry(radius * 0.42, radius * 0.025, 5, 26);
    for (const side of [-1, 1]) {
      const lip = new THREE.Mesh(lipGeo, rimMat);
      lip.rotation.y = Math.PI / 2;
      lip.position.x = side * width * 0.33;
      wheel.add(lip);
    }

    // Hub, axle and axle nuts.
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.17, radius * 0.17, width * 0.5, 14), rimMat);
    hub.rotation.z = Math.PI / 2;
    wheel.add(hub);
    const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.085, radius * 0.085, width * 0.66, 10), chrome);
    hubCap.rotation.z = Math.PI / 2;
    wheel.add(hubCap);
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.05, radius * 0.05, width + 0.16, 8), darkMetal);
    axle.rotation.z = Math.PI / 2;
    wheel.add(axle);
    const nutGeo = new THREE.CylinderGeometry(radius * 0.085, radius * 0.085, 0.03, 6);
    for (const side of [-1, 1]) {
      const nut = new THREE.Mesh(nutGeo, chrome);
      nut.rotation.z = Math.PI / 2;
      nut.position.x = side * (width * 0.5 + 0.06);
      wheel.add(nut);
    }

    // Two sets of five spokes.
    const spokeGeo = new THREE.BoxGeometry(0.044, radius * 0.36, 0.034);
    for (let i = 0; i < 5; i++) {
      const spoke = new THREE.Mesh(spokeGeo, rimMat);
      spoke.position.y = radius * 0.28;
      spoke.rotation.x = (i / 5) * Math.PI;
      wheel.add(spoke);
    }
    const spokeGeo2 = new THREE.BoxGeometry(0.028, radius * 0.3, 0.026);
    for (let i = 0; i < 5; i++) {
      const spoke = new THREE.Mesh(spokeGeo2, darkMetal);
      spoke.position.y = radius * 0.28;
      spoke.rotation.x = (i / 5) * Math.PI + Math.PI / 5;
      wheel.add(spoke);
    }

    // Vented rotor + carrier, tucked to one side so the caliper can sit outside.
    const discX = width * 0.28;
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.32, radius * 0.32, 0.012, 26), brakeSteel);
    disc.rotation.z = Math.PI / 2;
    disc.position.x = discX;
    wheel.add(disc);
    const discEdge = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.325, radius * 0.016, 4, 26), brakeSteel);
    discEdge.rotation.y = Math.PI / 2;
    discEdge.position.x = discX;
    wheel.add(discEdge);
    const carrier = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.18, radius * 0.026, 4, 18), rimMat);
    carrier.rotation.y = Math.PI / 2;
    carrier.position.x = discX;
    wheel.add(carrier);

    if (sprocket) {
      const sprocketDisc = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.26, radius * 0.26, 0.022, 20), brakeSteel);
      sprocketDisc.rotation.z = Math.PI / 2;
      sprocketDisc.position.x = -width * 0.26;
      wheel.add(sprocketDisc);
    }

    // Bake the wheel's own parts by material. The wheel group remains a
    // separate, spinning unit for animateHeroBike.
    mergeStaticMeshes(wheel, { name: 'bike-wheel' });
    return wheel;
  };

  // ---- wheels ----
  const rear = makeWheel(0.43, 0.27, true);
  rear.position.set(0, 0.43, 0.58);
  group.add(rear);
  wheels.push(rear);

  const front = makeWheel(0.415, 0.2);
  front.position.set(0, 0.415, -0.86);
  group.add(front);
  wheels.push(front);

  // Brake calipers clamp the rotors but stay with the frame, not the wheel.
  const addCaliper = (cy, cz, radius, width) => {
    const cx = width * 0.28 + 0.012;
    const py = cy + radius * 0.24;
    const pz = cz - radius * 0.19;
    add(new RoundedBoxGeometry(0.06, 0.13, 0.09, 1, 0.02), cx, py, pz, 0.62).material = rimMat;
    add(new THREE.BoxGeometry(0.066, 0.025, 0.06), cx, py + 0.04, pz).material = accentMat;
    add(new THREE.CylinderGeometry(0.016, 0.016, 0.075, 8), cx, py - 0.045, pz + 0.01, 0, 0, Math.PI / 2).material = chrome;
  };
  addCaliper(0.43, 0.58, 0.43, 0.27);
  addCaliper(0.415, -0.86, 0.415, 0.2);

  // swingarm + chain
  const swingL = add(new THREE.BoxGeometry(0.075, 0.11, 1.05), -0.19, 0.52, 0.25);
  const swingR = add(new THREE.BoxGeometry(0.075, 0.11, 1.05), 0.19, 0.52, 0.25);
  swingL.rotation.x = 0.09;
  swingR.rotation.x = 0.09;
  add(new THREE.BoxGeometry(0.08, 0.08, 0.95), -0.25, 0.5, 0.14);
  add(new THREE.CylinderGeometry(0.025, 0.025, 0.95, 8), -0.28, 0.48, 0.3, Math.PI / 2);
  // chain run, guard and adjusters
  add(new THREE.CylinderGeometry(0.017, 0.017, 0.86, 6), -0.29, 0.61, 0.17, Math.PI / 2).material = darkMetal;
  add(new RoundedBoxGeometry(0.04, 0.055, 0.74, 1, 0.018), -0.295, 0.555, 0.34).material = darkMetal;
  add(new RoundedBoxGeometry(0.09, 0.1, 0.12, 1, 0.02), -0.255, 0.53, 0.79).material = darkMetal;
  for (const s of [-1, 1]) {
    add(new THREE.CylinderGeometry(0.07, 0.07, 0.035, 12), s * 0.235, 0.525, 0.22, 0, 0, Math.PI / 2).material = darkMetal;
    add(new THREE.BoxGeometry(0.04, 0.045, 0.16), s * 0.22, 0.52, 0.72).material = darkMetal;
  }

  // ---- engine & frame ----
  const engine = new THREE.Mesh(new RoundedBoxGeometry(0.48, 0.44, 0.58, 3, 0.1), engineMat);
  add(engine, 0, 0.7, -0.06);
  for (const s of [-1, 1]) {
    const cover = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.06, 18), chrome);
    add(cover, s * 0.265, 0.7, -0.02, 0, 0, Math.PI / 2);
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.07, 10), rimMat);
    add(bolt, s * 0.305, 0.7, -0.02, 0, 0, Math.PI / 2);
  }
  add(new THREE.BoxGeometry(0.38, 0.34, 0.16), 0, 0.86, 0.33, -0.35);
  add(new THREE.BoxGeometry(0.1, 0.58, 0.12), 0, 0.72, -0.5, 0.28);
  add(new THREE.BoxGeometry(0.44, 0.09, 0.5), 0, 0.51, -0.22);

  // engine cooling fins, case bolts and drain plug
  for (let i = 0; i < 5; i++) {
    add(new THREE.BoxGeometry(0.52, 0.018, 0.36), 0, 0.545 + i * 0.065, -0.02).material = finMat;
  }
  for (const s of [-1, 1]) {
    for (const [yy, zz] of [[0.56, -0.27], [0.56, 0.15], [0.84, -0.27], [0.84, 0.15]]) {
      add(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 6), s * 0.268, yy, zz, 0, 0, Math.PI / 2).material = chrome;
    }
    for (let i = 0; i < 3; i++) {
      const a = 0.4 + (i / 3) * TAU;
      add(new THREE.CylinderGeometry(0.016, 0.016, 0.03, 6), s * 0.302, 0.7 + Math.cos(a) * 0.11, -0.02 + Math.sin(a) * 0.11, 0, 0, Math.PI / 2).material = chrome;
    }
  }
  add(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 8), 0, 0.47, 0.12).material = chrome;

  // radiator with glowing slats
  add(new THREE.BoxGeometry(0.36, 0.28, 0.06), 0, 0.78, -0.6, 0.16);
  for (let i = 0; i < 3; i++) {
    add(new THREE.BoxGeometry(0.3, 0.03, 0.02), 0, 0.7 + i * 0.075, -0.635, 0.16).material = accentMat;
  }
  // radiator fins between the lit slats, plus painted side shrouds
  for (let i = 0; i < 5; i++) {
    add(new THREE.BoxGeometry(0.014, 0.22, 0.012), -0.12 + i * 0.06, 0.78, -0.629, 0.16).material = darkMetal;
  }
  for (const s of [-1, 1]) {
    add(new RoundedBoxGeometry(0.06, 0.3, 0.34, 1, 0.025), s * 0.215, 0.8, -0.55, 0.16).material = bodyMat;
    add(new THREE.BoxGeometry(0.012, 0.06, 0.2), s * 0.249, 0.84, -0.55, 0.16).material = accentMat;
  }

  // fuel tank
  const tank = new THREE.Mesh(new THREE.SphereGeometry(0.35, 26, 16), bodyMat);
  add(tank, 0, 1.03, -0.22, 0, 0, 0);
  tank.scale.set(1.0, 0.82, 1.68);
  // tank top cap (sits on the crown of the tank, with a ring and hinge)
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.035, 14), rimMat), 0, 1.327, -0.28);
  add(new THREE.TorusGeometry(0.075, 0.013, 5, 18), 0, 1.328, -0.28, Math.PI / 2);
  add(new THREE.BoxGeometry(0.03, 0.022, 0.06), 0.075, 1.332, -0.28).material = chrome;
  // tank graphic stripes
  for (const s of [-1, 1]) {
    add(new THREE.BoxGeometry(0.018, 0.06, 0.74), s * 0.29, 1.03, -0.25, 0.08, 0, s * -0.22).material = accentMat;
  }
  // tank strap over the front of the tank + rubber knee grips
  addCurveTube(group, [
    new THREE.Vector3(0, 1.232, -0.65),
    new THREE.Vector3(0, 1.3, -0.45),
    new THREE.Vector3(0, 1.322, -0.28),
    new THREE.Vector3(0, 1.315, -0.08),
    new THREE.Vector3(0, 1.278, 0.1),
    new THREE.Vector3(0, 1.247, 0.18),
  ], 0.02, leatherTrim, 12, 5);
  for (const s of [-1, 1]) {
    add(new RoundedBoxGeometry(0.05, 0.12, 0.2, 1, 0.022), s * 0.3, 0.925, 0.06).material = leatherTrim;
  }

  // seat / tail
  const seat = new THREE.Mesh(new RoundedBoxGeometry(0.39, 0.14, 0.7, 3, 0.07), seatMat);
  add(seat, 0, 1.11, 0.3);
  const cowl = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.21, 0.52, 3, 0.08), bodyMat);
  add(cowl, 0, 1.06, 0.7, -0.1);
  add(new THREE.Mesh(new RoundedBoxGeometry(0.29, 0.07, 0.5, 2, 0.03), rubber), 0, 0.86, 0.72, 0.06);
  // seat piping, seat strap and tail vents
  for (const s of [-1, 1]) {
    add(new THREE.BoxGeometry(0.01, 0.045, 0.62), s * 0.197, 1.105, 0.3).material = leatherTrim;
    add(new THREE.BoxGeometry(0.012, 0.07, 0.16), s * 0.163, 1.058, 0.78, -0.1).material = darkMetal;
  }
  add(new THREE.BoxGeometry(0.4, 0.016, 0.05), 0, 1.186, 0.34).material = leatherTrim;
  add(new THREE.BoxGeometry(0.24, 0.013, 0.07), 0, 0.956, 0.88, -0.1).material = accentMat;

  // tail light, signals, plate
  add(new RoundedBoxGeometry(0.31, 0.09, 0.055, 1, 0.022), 0, 1.11, 0.955).material = darkMetal;
  add(new THREE.BoxGeometry(0.27, 0.055, 0.045), 0, 1.11, 0.985).material = redMat;
  for (const s of [-1, 1]) {
    add(new THREE.SphereGeometry(0.035, 10, 8), s * 0.32, 1.02, 0.93).material = amberMat;
    add(new RoundedBoxGeometry(0.06, 0.06, 0.07, 1, 0.02), s * 0.32, 1.02, 0.9).material = indicatorHousing;
    add(new THREE.BoxGeometry(0.05, 0.035, 0.05), s * 0.2, 0.93, 0.98).material = rimMat;
    group.add(tubeBetween(new THREE.Vector3(s * 0.27, 1.035, 0.955), new THREE.Vector3(s * 0.31, 1.025, 0.925), 0.01, darkMetal, 6));
  }
  // plate
  const plateMat = new THREE.MeshBasicMaterial({ map: createPlateTexture(), toneMapped: false, color: new THREE.Color(0.92, 0.92, 0.92), side: THREE.DoubleSide });
  const plateBack = add(new RoundedBoxGeometry(0.39, 0.2, 0.022, 1, 0.025), 0, 0.842, 0.992, -0.12);
  plateBack.material = darkMetal;
  const plate = add(new THREE.PlaneGeometry(0.34, 0.17), 0, 0.838, 1.015, -0.12);
  plate.material = plateMat;
  add(new THREE.BoxGeometry(0.37, 0.045, 0.045), 0, 0.935, 0.995, 0.08);
  for (const s of [-1, 1]) {
    add(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 6), s * 0.14, 0.87, 1.025, Math.PI / 2).material = chrome;
  }
  if (hero) {
    const tailGlow = createGlowSprite(0xff2234, 1.4, 0.6);
    tailGlow.position.set(0, 1.1, 1.05);
    group.add(tailGlow);
  }

  // exhausts
  group.add(tubeBetween(new THREE.Vector3(0.18, 0.58, 0.05), new THREE.Vector3(0.29, 0.5, 0.55), 0.055, rimMat));
  group.add(tubeBetween(new THREE.Vector3(0.29, 0.5, 0.55), new THREE.Vector3(0.33, 0.56, 1.0), 0.075, rimMat));
  group.add(tubeBetween(new THREE.Vector3(0.33, 0.56, 1.0), new THREE.Vector3(0.335, 0.575, 1.12), 0.09, chrome));
  group.add(tubeBetween(new THREE.Vector3(-0.18, 0.56, 0.08), new THREE.Vector3(-0.27, 0.52, 0.95), 0.045, rimMat));
  const exhaustHole = add(new THREE.CircleGeometry(0.074, 16), 0.336, 0.575, 1.125, 0, 0, 0);
  exhaustHole.material = std(0x020408, 0.9, 0.1);
  // exhaust clamps, heat shield, hanger and tip trim
  {
    const exA = new THREE.Vector3(0.29, 0.5, 0.55);
    const exB = new THREE.Vector3(0.33, 0.56, 1.0);
    const exC = new THREE.Vector3(0.335, 0.575, 1.12);
    addRing(group, exA, exB, 0.12, 0.083, 0.011, darkMetal, 14);
    addRing(group, exA, exB, 0.88, 0.085, 0.011, darkMetal, 14);
    addRing(group, exB, exC, 0.6, 0.099, 0.012, chrome, 14);
    add(new RoundedBoxGeometry(0.09, 0.02, 0.34, 1, 0.01), 0.372, 0.645, 0.77, -0.13).material = darkMetal;
    for (const zz of [0.65, 0.89]) {
      add(new THREE.BoxGeometry(0.03, 0.04, 0.035), 0.36, 0.615, zz).material = darkMetal;
    }
    add(new RoundedBoxGeometry(0.03, 0.16, 0.05, 1, 0.012), 0.315, 0.68, 0.86).material = darkMetal;
  }

  // footpegs — the pegs top out exactly under the rider's boot soles (local
  // y≈0.44), instead of passing through the rider's boots.
  for (const s of [-1, 1]) {
    add(new THREE.CylinderGeometry(0.025, 0.025, 0.2, 8), s * 0.34, 0.415, 0.18, 0, 0, Math.PI / 2);
    add(new RoundedBoxGeometry(0.045, 0.15, 0.13, 1, 0.02), s * 0.25, 0.395, 0.175).material = darkMetal;
    add(new RoundedBoxGeometry(0.02, 0.1, 0.16, 1, 0.01), s * 0.3, 0.48, 0.18).material = darkMetal;
    add(new THREE.CylinderGeometry(0.03, 0.03, 0.035, 8), s * 0.442, 0.415, 0.18, 0, 0, Math.PI / 2).material = rubber;
    group.add(tubeBetween(new THREE.Vector3(s * 0.32, 0.39, 0.09), new THREE.Vector3(s * 0.42, 0.33, 0.015), 0.011, chrome, 6));
    add(new THREE.CylinderGeometry(0.018, 0.018, 0.055, 8), s * 0.425, 0.33, 0.012, 0, 0, Math.PI / 2).material = rubber;
  }

  // front forks & fender
  for (const s of [-1, 1]) {
    group.add(tubeBetween(new THREE.Vector3(s * 0.13, 1.0, -0.65), new THREE.Vector3(s * 0.13, 0.44, -0.86), 0.038, chrome));
    group.add(tubeBetween(new THREE.Vector3(s * 0.13, 0.72, -0.75), new THREE.Vector3(s * 0.13, 0.38, -0.87), 0.052, rimMat));
    const forkTop = new THREE.Vector3(s * 0.13, 1.0, -0.65);
    const forkBottom = new THREE.Vector3(s * 0.13, 0.44, -0.86);
    // fork seal and rubber dust boot
    addRing(group, forkTop, forkBottom, 0.33, 0.054, 0.014, darkMetal, 12);
    addRing(group, forkTop, forkBottom, 0.42, 0.056, 0.018, rubber, 12);
    add(new THREE.CylinderGeometry(0.04, 0.04, 0.035, 10), s * 0.13, 1.015, -0.644).material = chrome;
    // axle clamp + nut
    add(new RoundedBoxGeometry(0.07, 0.08, 0.1, 1, 0.02), s * 0.155, 0.42, -0.86).material = darkMetal;
    add(new THREE.CylinderGeometry(0.028, 0.028, 0.03, 8), s * 0.19, 0.42, -0.86, 0, 0, Math.PI / 2).material = chrome;
    // fender stay
    group.add(tubeBetween(new THREE.Vector3(s * 0.14, 0.64, -0.79), new THREE.Vector3(s * 0.155, 0.84, -0.61), 0.011, darkMetal, 6));
  }
  add(new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.08, 0.58, 2, 0.06), bodyMat), 0, 0.86, -0.84, 0.08);
  add(new THREE.BoxGeometry(0.2, 0.012, 0.06), 0, 0.92, -1.05, 0.08).material = accentMat;
  // triple clamps, steering head and clamp bolts
  add(new RoundedBoxGeometry(0.34, 0.05, 0.11, 1, 0.02), 0, 0.985, -0.662, -0.36).material = bodyMat2;
  add(new RoundedBoxGeometry(0.34, 0.055, 0.12, 1, 0.02), 0, 0.815, -0.718, -0.36).material = bodyMat2;
  group.add(tubeBetween(new THREE.Vector3(0, 0.83, -0.71), new THREE.Vector3(0, 0.99, -0.658), 0.062, darkMetal, 12));
  for (const s of [-1, 1]) {
    add(new THREE.CylinderGeometry(0.017, 0.017, 0.045, 6), s * 0.17, 0.985, -0.662, 0, 0, Math.PI / 2).material = chrome;
    add(new THREE.CylinderGeometry(0.017, 0.017, 0.045, 6), s * 0.17, 0.815, -0.718, 0, 0, Math.PI / 2).material = chrome;
  }
  add(new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.44, 0.28, 3, 0.1), bodyMat), 0, 1.06, -0.82, 0.22);
  add(new THREE.BoxGeometry(0.28, 0.08, 0.05), 0, 1.22, -0.93, 0.25).material = accentMat;
  // headlight
  const head = add(new THREE.SphereGeometry(0.105, 16, 10), 0, 1.02, -1.0, 0, 0, 0);
  head.scale.set(1.1, 1, 0.62);
  head.material = headMat;
  add(new THREE.TorusGeometry(0.113, 0.018, 5, 22), 0, 1.02, -0.997).material = darkMetal;
  for (const s of [-1, 1]) {
    add(new THREE.SphereGeometry(0.026, 8, 6), s * 0.207, 1.05, -0.9).material = amberMat;
    add(new RoundedBoxGeometry(0.03, 0.05, 0.06, 1, 0.012), s * 0.2, 1.05, -0.875).material = indicatorHousing;
  }
  if (hero) {
    const headGlow = createGlowSprite(0xe7f8ff, 1.9, 0.7);
    headGlow.position.set(0, 1.02, -1.08);
    group.add(headGlow);
  }
  // handlebars & mirrors
  group.add(tubeBetween(new THREE.Vector3(-0.4, 1.28, -0.79), new THREE.Vector3(0.4, 1.28, -0.79), 0.025, rimMat));
  for (const s of [-1, 1]) {
    group.add(tubeBetween(new THREE.Vector3(s * 0.28, 1.28, -0.8), new THREE.Vector3(s * 0.4, 1.31, -0.79), 0.036, rubber));
    group.add(tubeBetween(new THREE.Vector3(s * 0.34, 1.3, -0.8), new THREE.Vector3(s * 0.46, 1.42, -0.8), 0.014, rimMat));
    add(new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.085, 0.035, 2, 0.03), bodyMat2), s * 0.46, 1.45, -0.81, 0, s * 0.18, 0);
    add(new THREE.PlaneGeometry(0.115, 0.055), s * 0.46, 1.45, -0.79, 0, 0, 0).material = mirrorGlassMat;
    // bar-end weight, brake lever, master cylinder, riser and cables
    add(new THREE.CylinderGeometry(0.034, 0.034, 0.04, 10), s * 0.425, 1.285, -0.79, 0, 0, Math.PI / 2).material = chrome;
    group.add(tubeBetween(new THREE.Vector3(s * 0.3, 1.285, -0.765), new THREE.Vector3(s * 0.43, 1.26, -0.72), 0.009, chrome, 6));
    add(new THREE.SphereGeometry(0.014, 6, 5), s * 0.43, 1.26, -0.72).material = chrome;
    add(new RoundedBoxGeometry(0.055, 0.055, 0.08, 1, 0.02), s * 0.3, 1.315, -0.755).material = darkMetal;
    add(new THREE.CylinderGeometry(0.03, 0.03, 0.035, 10), s * 0.3, 1.35, -0.755).material = rubber;
    add(new THREE.SphereGeometry(0.024, 6, 5), s * 0.34, 1.3, -0.8).material = darkMetal;
    group.add(tubeBetween(new THREE.Vector3(s * 0.12, 1.12, -0.72), new THREE.Vector3(s * 0.17, 1.275, -0.78), 0.022, darkMetal, 8));
    addCurveTube(group, [
      new THREE.Vector3(s * 0.29, 1.25, -0.79),
      new THREE.Vector3(s * 0.27, 1.2, -0.87),
      new THREE.Vector3(s * 0.18, 1.14, -0.9),
      new THREE.Vector3(s * 0.12, 1.08, -0.92),
    ], 0.007, cableMat, 10, 4);
  }
  // instrument cluster
  add(new THREE.BoxGeometry(0.24, 0.035, 0.12), 0, 1.35, -0.78, -0.35);
  add(new THREE.BoxGeometry(0.18, 0.012, 0.075), 0, 1.376, -0.783, -0.35).material = neonMaterial(0x69e5ff, 1.6);
  // windscreen
  const screenMat = new THREE.MeshPhysicalMaterial({
    color: 0x6cb8e8,
    roughness: 0.08,
    metalness: 0.2,
    transparent: true,
    opacity: 0.26,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  add(new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), screenMat), 0, 1.38, -0.93, -0.38);
  for (const s of [-1, 1]) {
    add(new THREE.BoxGeometry(0.035, 0.04, 0.03), s * 0.17, 1.2, -0.87, -0.38).material = darkMetal;
  }

  // under-body neon glow
  add(new THREE.BoxGeometry(0.36, 0.045, 0.85), 0, 0.27, 0.15).material = cyanGlowMat;
  add(new THREE.BoxGeometry(0.1, 0.035, 0.6), 0.32, 0.34, 0.12).material = cyanGlowMat;

  // ---- courier box ----
  if (deliveryBox) {
    const rearTex = createDeliveryTexture('rear');
    const sideTex = createDeliveryTexture('side');
    const rearMat = new THREE.MeshStandardMaterial({
      map: rearTex,
      emissiveMap: rearTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.42,
      roughness: 0.58,
      metalness: 0.1,
    });
    const sideMat = new THREE.MeshStandardMaterial({
      map: sideTex,
      emissiveMap: sideTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.36,
      roughness: 0.6,
      metalness: 0.1,
    });
    const boxMats = [sideMat, sideMat, bodyMat2, bodyMat2, rearMat, sideMat];
    const boxGeo = new THREE.BoxGeometry(0.82, 0.74, 0.72);
    const cargo = new THREE.Mesh(boxGeo, boxMats);
    add(cargo, 0, 1.62, 0.69, -0.02, 0, 0);
    // beveled corner rails, corner protectors and lid
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        add(new RoundedBoxGeometry(0.05, 0.78, 0.05, 1, 0.02), sx * 0.41, 1.62, 0.69 + sz * 0.36).material = bodyMat2;
        for (const sy of [-1, 1]) {
          add(new RoundedBoxGeometry(0.075, 0.075, 0.075, 1, 0.02), sx * 0.402, 1.62 + sy * 0.368, 0.69 + sz * 0.352).material = darkMetal;
        }
      }
    }
    add(new RoundedBoxGeometry(0.85, 0.045, 0.75, 1, 0.02), 0, 1.988, 0.69).material = bodyMat2;
    // hinges at the rear, latches at the sides
    for (const s of [-1, 1]) {
      add(new THREE.CylinderGeometry(0.022, 0.022, 0.12, 8), s * 0.22, 1.995, 1.045, 0, 0, Math.PI / 2).material = chrome;
      add(new RoundedBoxGeometry(0.05, 0.1, 0.03, 1, 0.012), s * 0.27, 1.86, 1.052).material = darkMetal;
      add(new THREE.BoxGeometry(0.06, 0.035, 0.018), s * 0.27, 1.86, 1.07).material = chrome;
      // reflective lowering bands on rear + sides
      add(new THREE.BoxGeometry(0.012, 0.04, 0.72), s * 0.421, 1.29, 0.69).material = reflectiveMat;
    }
    add(new THREE.BoxGeometry(0.84, 0.04, 0.012), 0, 1.29, 1.056).material = reflectiveMat;
    // rack + braces + rubber isolators under the box
    add(new THREE.BoxGeometry(0.76, 0.055, 0.62), 0, 1.22, 0.62);
    for (const s of [-1, 1]) {
      add(new THREE.BoxGeometry(0.04, 0.12, 0.72), s * 0.3, 1.14, 0.67).material = darkMetal;
      group.add(tubeBetween(new THREE.Vector3(s * 0.3, 1.2, 0.96), new THREE.Vector3(s * 0.24, 1.08, 0.8), 0.012, darkMetal, 6));
      for (const zz of [0.42, 0.4 + 0.5]) {
        add(new THREE.CylinderGeometry(0.034, 0.034, 0.028, 10), s * 0.32, 1.258, zz).material = rubber;
      }
    }
    add(new THREE.BoxGeometry(0.82, 0.045, 0.04), 0, 1.25, 0.98).material = darkMetal;
  } else {
    // small tail rack with stays and a reflector
    add(new RoundedBoxGeometry(0.34, 0.035, 0.36, 1, 0.015), 0, 1.02, 0.82).material = bodyMat2;
    add(new THREE.BoxGeometry(0.12, 0.025, 0.012), 0, 1.04, 1.005).material = redMat;
    for (const s of [-1, 1]) {
      group.add(tubeBetween(new THREE.Vector3(s * 0.14, 1.02, 0.78), new THREE.Vector3(s * 0.2, 0.98, 0.62), 0.01, darkMetal, 6));
    }
  }

  // pillion grab rail (all bikes)
  for (const s of [-1, 1]) {
    group.add(tubeBetween(new THREE.Vector3(s * 0.17, 1.11, 0.5), new THREE.Vector3(s * 0.19, 1.17, 0.86), 0.012, darkMetal, 8));
  }
  group.add(tubeBetween(new THREE.Vector3(-0.19, 1.17, 0.86), new THREE.Vector3(0.19, 1.17, 0.86), 0.012, darkMetal, 8));

  // rear hugger over the tire
  const hugger = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.04, 5, 16, Math.PI * 0.7), bodyMat2);
  hugger.position.set(0, 0.43, 0.58);
  hugger.rotation.set(0.12 * Math.PI, Math.PI / 2, 0);
  group.add(hugger);
  add(new RoundedBoxGeometry(0.28, 0.045, 0.09, 1, 0.02), 0, 0.605, 0.14, 0.9).material = darkMetal;
  for (const s of [-1, 1]) {
    group.add(tubeBetween(new THREE.Vector3(s * 0.14, 0.6, 0.16), new THREE.Vector3(s * 0.19, 0.54, 0.32), 0.012, darkMetal, 6));
  }

  // ---- rider ----
  if (rider) {
    const jacket = std(0x080d16, 0.58, 0.18);
    const pants = std(0x070b12, 0.8, 0.06);
    const glove = std(0x05090f, 0.65, 0.1);
    const boot = std(0x04070c, 0.55, 0.16);
    const helmet = new THREE.MeshStandardMaterial({ color: 0x081426, roughness: 0.2, metalness: 0.7 });
    const visor = new THREE.MeshPhysicalMaterial({ color: 0x06101c, roughness: 0.06, metalness: 0.7, clearcoat: 1 });

    const hip = new THREE.Vector3(0, 1.3, 0.12);
    const shoulder = new THREE.Vector3(0, 1.8, -0.14);
    const torsoDir = new THREE.Vector3().subVectors(shoulder, hip);
    const torsoLen = torsoDir.length();
    torsoDir.normalize();

    const torso = makeLimb(hip, shoulder, 0.225, jacket, 12);
    group.add(torso);

    // reflective bands around the jacket
    for (const [t, color] of [
      [0.38, accent],
      [0.62, 0xffffff],
    ]) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.233, 0.011, 5, 24), neonMaterial(color, t > 0.5 ? 1.1 : 2.2));
      band.position.copy(hip).addScaledVector(torsoDir, torsoLen * t);
      band.quaternion.setFromUnitVectors(Z_AXIS, torsoDir);
      group.add(band);
    }

    // neck + helmet
    add(new THREE.CylinderGeometry(0.09, 0.1, 0.16, 12), 0, 1.88, -0.16).material = jacket;
    const helmetMesh = add(new THREE.Mesh(new THREE.SphereGeometry(0.235, 24, 18), helmet), 0, 2.05, -0.2);
    helmetMesh.scale.set(0.95, 1.02, 1.05);
    // dark visor on the front face
    const visorMesh = add(new THREE.Mesh(new THREE.SphereGeometry(0.238, 18, 12, Math.PI * 0.58, Math.PI * 0.84, Math.PI * 0.34, Math.PI * 0.25), visor), 0, 2.05, -0.2);
    visorMesh.scale.set(0.95, 1.02, 1.05);
    // luminous strips on the back of the helmet
    add(new THREE.BoxGeometry(0.24, 0.032, 0.022), 0, 2.075, 0.036).material = neonMaterial(accent, 2.6);
    add(new THREE.BoxGeometry(0.065, 0.11, 0.02), 0.08, 2.0, 0.076, 0.25).material = neonMaterial(accent, 1.9);
    add(new THREE.BoxGeometry(0.065, 0.11, 0.02), -0.08, 2.0, 0.076, 0.25).material = neonMaterial(accent, 1.9);
    // Helmet shell hardware: rear vent slots, chin guard, comm module and a
    // short antenna, all sitting outside the existing visor.
    for (const [vx, vy, vz] of [[-0.08, 2.22, 0.02], [0, 2.235, 0.06], [0.08, 2.22, 0.02]]) {
      add(new RoundedBoxGeometry(0.045, 0.018, 0.1, 1, 0.009), vx, vy, vz, 0.3).material = finMat;
    }
    add(new RoundedBoxGeometry(0.205, 0.07, 0.09, 1, 0.025), 0, 1.9, -0.33).material = darkMetal;
    for (const s of [-1, 1]) {
      add(new RoundedBoxGeometry(0.052, 0.085, 0.1, 1, 0.018), s * 0.225, 2.01, -0.18).material = darkMetal;
    }
    add(new THREE.CylinderGeometry(0.007, 0.007, 0.22, 6), 0.24, 2.17, -0.17, 0, 0, 0.12).material = darkMetal;
    add(new THREE.SphereGeometry(0.014, 6, 5), 0.253, 2.28, -0.17).material = accentMat;

    // chest zip / utility harness
    addCurveTube(group, [
      new THREE.Vector3(0, 1.33, -0.055),
      new THREE.Vector3(0, 1.55, -0.205),
      new THREE.Vector3(0, 1.75, -0.295),
    ], 0.0075, leatherTrim, 10, 4);
    add(new RoundedBoxGeometry(0.105, 0.085, 0.05, 1, 0.02), 0.13, 1.43, -0.175, 0.25).material = leatherTrim;

    // arms
    for (const s of [-1, 1]) {
      const shoulderP = new THREE.Vector3(s * 0.24, 1.75, -0.1);
      const elbow = new THREE.Vector3(s * 0.33, 1.52, -0.39);
      const hand = new THREE.Vector3(s * 0.38, 1.29, -0.78);
      group.add(makeLimb(shoulderP, elbow, 0.078, jacket, 8));
      group.add(makeLimb(elbow, hand, 0.066, jacket, 8));
      const gloveMesh = add(new THREE.SphereGeometry(0.07, 10, 8), hand.x, hand.y, hand.z);
      gloveMesh.material = glove;
      gloveMesh.scale.set(1.05, 0.85, 1.25);
      // shoulder pad, elbow guard and sleeve cuffs
      add(new RoundedBoxGeometry(0.17, 0.085, 0.185, 1, 0.035), s * 0.235, 1.755, -0.105, 0.05, 0, s * 0.06).material = leatherTrim;
      add(new THREE.SphereGeometry(0.086, 10, 8), elbow.x, elbow.y, elbow.z).material = leatherTrim;
      addRing(group, shoulderP, elbow, 0.9, 0.079, 0.011, leatherTrim, 10);
      addRing(group, elbow, hand, 0.88, 0.069, 0.011, leatherTrim, 10);
      addRing(group, elbow, hand, 0.97, 0.071, 0.006, reflectiveMat, 12);
    }

    // legs
    for (const s of [-1, 1]) {
      const hipP = new THREE.Vector3(s * 0.16, 1.28, 0.12);
      const knee = new THREE.Vector3(s * 0.32, 0.93, -0.14);
      const ankle = new THREE.Vector3(s * 0.33, 0.57, 0.12);
      group.add(makeLimb(hipP, knee, 0.105, pants, 8));
      group.add(makeLimb(knee, ankle, 0.082, pants, 8));
      const bootMesh = add(new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.12, 0.31, 2, 0.045), boot), s * 0.34, 0.5, 0.17, 0.08);
      bootMesh.rotation.y = s * 0.12;
      add(new THREE.SphereGeometry(0.098, 10, 8), knee.x, knee.y, knee.z).material = pants;
      add(new RoundedBoxGeometry(0.135, 0.09, 0.16, 1, 0.03), s * 0.32, 0.945, -0.2, 0.32).material = leatherTrim;
      // Boot sole now rests on the lowered footpeg top (y≈0.44)
      add(new RoundedBoxGeometry(0.15, 0.032, 0.33, 1, 0.015), s * 0.34, 0.456, 0.17, 0, s * 0.12, 0).material = rubber;
      add(new RoundedBoxGeometry(0.143, 0.065, 0.075, 1, 0.02), s * 0.34, 0.48, 0.305, 0, s * 0.12, 0).material = leatherTrim;
      add(new RoundedBoxGeometry(0.13, 0.055, 0.075, 1, 0.02), s * 0.34, 0.48, 0.045, 0, s * 0.12, 0).material = leatherTrim;
    }

    // backpack strap hint / collar
    add(new THREE.TorusGeometry(0.19, 0.035, 6, 20, Math.PI), 0, 1.83, -0.15, 0.5, 0, 0).material = jacket;
  }

  // ---- headlight / underglow practical lights ----
  if (hero) {
    const underLight = new THREE.PointLight(accent, 18, 5.5, 2);
    underLight.position.set(0, 0.38, 0.25);
    group.add(underLight);
    const tailLight = new THREE.PointLight(0xff2438, 10, 4.5, 2);
    tailLight.position.set(0, 1.12, 1.08);
    group.add(tailLight);
  }

  if (kickstand) {
    const kickMat = std(0x1b2637, 0.4, 0.8);
    const kx = 0.44;
    const kz = 0.26;
    const lean = kickstandLean || 0;
    // Solve for the local foot height that puts the pad on the same ground
    // plane as the tires once the parked bike is leaned around Z.
    const tireSink = 0.43 * (1 - Math.cos(lean));
    const footY = -(kx * Math.sin(lean) + tireSink) / Math.cos(lean);
    const mount = new THREE.Vector3(0.145, 0.445, 0.2);
    const foot = new THREE.Vector3(kx, footY + 0.022, kz);
    // Frame bracket + hinge pin.
    add(new RoundedBoxGeometry(0.075, 0.12, 0.11, 1, 0.025), 0.115, 0.47, 0.2).material = darkMetal;
    add(new THREE.CylinderGeometry(0.034, 0.034, 0.095, 10), 0.17, 0.44, 0.208, 0, 0, Math.PI / 2).material = kickMat;
    // Telescoping leg with a chrome inner section.
    group.add(tubeBetween(mount, foot, 0.022, kickMat, 8));
    group.add(tubeBetween(mount.clone().lerp(foot, 0.62), foot, 0.015, chrome, 8));
    // Return-spring coils on the upper leg.
    for (let i = 0; i < 5; i++) {
      addRing(group, mount, foot, 0.1 + i * 0.055, 0.029, 0.006, chrome, 10);
    }
    // Rubber foot pad, its steel base and a toe lever; the pad stays flat
    // on the pavement because it is counter-rotated by the parking lean.
    add(new RoundedBoxGeometry(0.13, 0.03, 0.2, 1, 0.012), kx, footY + 0.015, kz, 0, 0, -lean).material = rubber;
    add(new THREE.BoxGeometry(0.1, 0.012, 0.16), kx, footY + 0.036, kz, 0, 0, -lean).material = kickMat;
    add(new RoundedBoxGeometry(0.035, 0.03, 0.07, 1, 0.01), kx + 0.075, footY + 0.014, kz, 0, 0, -lean).material = kickMat;
  }

  // Keep the spinning wheels separate; everything else on the bike can be
  // collapsed by material (the whole group still moves/bobs as one object).
  if (hero) {
    markNoMerge(rear);
    markNoMerge(front);
  }
  mergeStaticMeshes(group, { name: 'bike-static' });

  group.name = hero ? 'courier-bike' : 'parked-bike';
  group.userData.wheels = wheels;
  group.userData.hero = hero;
  group.userData.baseY = 0.015;
  return group;
}

/** Shared idle animation for the hero courier bike (main scene + Asset Lab). */
export function animateHeroBike(hero, dt, time) {
  const baseY = hero.userData.baseY ?? 0.015;
  hero.position.y = baseY + Math.sin(time * 2.1) * 0.011 + Math.sin(time * 5.3) * 0.004;
  hero.rotation.z = Math.sin(time * 1.15) * 0.006;
  hero.rotation.x = Math.sin(time * 0.8) * 0.004;
  for (const wheel of hero.userData.wheels) {
    wheel.rotation.x -= dt * 2.6;
  }
}

function buildBikes(parent) {
  const hero = createBike({ hero: true, bodyColor: 0x112846, accent: NEON.cyan });
  hero.position.set(2.0, 0.015, 28.0);
  parent.add(hero);

  addContactShadow(parent, 2.0, 0.027, 28.05, 2.4, 4.2, 0, 0.72);
  // extra soft tail pool from the lamp
  addContactShadow(parent, 2.0, 0.031, 26.65, 1.1, 1.4, 0, 0.22);

  // parked bikes along the kerbs
  const parked = [
    { x: -19.2, z: -0.35, rot: 1.05, lean: 0.11, color: 0x291b38, accent: NEON.pink },
    { x: -22.7, z: -11.8, rot: 2.2, lean: 0.12, color: 0x103548, accent: NEON.cyan },
    { x: 19.45, z: -2.0, rot: -0.85, lean: -0.1, color: 0x2b1920, accent: NEON.amber },
    { x: 21.9, z: -15.2, rot: 2.55, lean: 0.11, color: 0x111f3c, accent: NEON.violet },
  ];
  for (const p of parked) {
    const bike = createBike({
      hero: false, rider: false, deliveryBox: false, kickstand: true, kickstandLean: p.lean,
      bodyColor: p.color, accent: p.accent,
    });
    bike.position.set(p.x, 0.165, p.z);
    bike.rotation.y = p.rot;
    bike.rotation.z = p.lean;
    bike.scale.setScalar(0.94);
    parent.add(bike);
    addContactShadow(parent, p.x, 0.172, p.z, 1.5, 2.5, p.rot, 0.42);
  }

  onUpdate((dt, time) => animateHeroBike(hero, dt, time));

  return { hero, parked };
}

/* ------------------------------------------------------------------ *
 *  Pedestrians & their clear umbrellas
 * ------------------------------------------------------------------ */

const COAT_COLORS = [0x070d16, 0x0c1422, 0x151019, 0x1c1227, 0x21120f, 0x0a171c, 0x111118, 0x171c25];
const UMBRELLA_TINTS = [0xcfeaff, 0xbbe4ff, 0xe4f4ff, 0xb4f0ff, 0xf2dcff, 0xd6e9ff];

export function createUmbrella(rng, options = {}) {
  const group = new THREE.Group();
  const radius = options.radius ?? rng.range(0.6, 0.7);
  const tint = options.tint ?? new THREE.Color(rng.pick(UMBRELLA_TINTS));
  const clear = options.clear ?? true;
  const colored = options.colored ?? rng.chance(0.14);

  // shaft
  const shaftMat = std(0x1c2735, 0.32, 0.86);
  const ribMat = std(0x1a2635, 0.36, 0.84);
  const gripMat = std(0x071019, 0.76, 0.08);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.12, 6), shaftMat);
  shaft.position.y = 1.6;
  group.add(shaft);

  const canopyGroup = new THREE.Group();
  canopyGroup.position.y = 2.1;
  group.add(canopyGroup);

  const canopyMat = colored
    ? new THREE.MeshPhysicalMaterial({
        color: tint,
        roughness: 0.28,
        metalness: 0.05,
        transparent: true,
        opacity: 0.52,
        side: THREE.DoubleSide,
        depthWrite: false,
        clearcoat: 0.7,
        clearcoatRoughness: 0.15,
      })
    : new THREE.MeshPhysicalMaterial({
        color: 0xc9ecff,
        roughness: 0.05,
        metalness: 0.08,
        transparent: true,
        opacity: 0.2,
        side: THREE.DoubleSide,
        depthWrite: false,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        emissive: new THREE.Color(0x1f4568),
        emissiveIntensity: 0.55,
      });
  const domeGeo = new THREE.SphereGeometry(radius, 20, 7, 0, TAU, 0, Math.PI / 2);
  const dome = new THREE.Mesh(domeGeo, canopyMat);
  dome.scale.y = 0.56;
  dome.renderOrder = 4;
  canopyGroup.add(dome);

  // Panel seams and rim, packed into one LineSegments draw call.
  const linePositions = [];
  const ribs = 8;
  for (let i = 0; i < ribs; i++) {
    const a = (i / ribs) * TAU;
    linePositions.push(0, radius * 0.56, 0, Math.cos(a) * radius, 0.005, Math.sin(a) * radius);
  }
  const rimSegments = 28;
  for (let i = 0; i < rimSegments; i++) {
    const a0 = (i / rimSegments) * TAU;
    const a1 = ((i + 1) / rimSegments) * TAU;
    linePositions.push(
      Math.cos(a0) * radius, 0.004, Math.sin(a0) * radius,
      Math.cos(a1) * radius, 0.004, Math.sin(a1) * radius,
    );
  }
  const lineMat = new THREE.LineBasicMaterial({
    color: 0xd2efff,
    transparent: true,
    opacity: colored ? 0.25 : 0.56,
    depthWrite: false,
  });
  const ribGeo = new THREE.BufferGeometry();
  ribGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
  canopyGroup.add(new THREE.LineSegments(ribGeo, lineMat));

  // Physical ribs, rim and rib tips give the clear canopy real thickness
  // without hiding the panel seams underneath.
  const apexY = radius * 0.56;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.009, 4, 40), ribMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.006;
  canopyGroup.add(rim);
  const ribTipGeo = new THREE.SphereGeometry(0.018, 6, 4);
  for (let i = 0; i < ribs; i++) {
    const a = (i / ribs) * TAU;
    const ribPoints = [];
    for (let j = 0; j <= 5; j++) {
      const phi = (j / 5) * (Math.PI / 2);
      ribPoints.push(new THREE.Vector3(
        Math.cos(a) * radius * Math.sin(phi),
        apexY * Math.cos(phi),
        Math.sin(a) * radius * Math.sin(phi),
      ));
    }
    addCurveTube(canopyGroup, ribPoints, 0.0055, ribMat, 8, 4);
    const ribTip = new THREE.Mesh(ribTipGeo, ribMat);
    ribTip.position.set(Math.cos(a) * radius, 0.006, Math.sin(a) * radius);
    canopyGroup.add(ribTip);
  }

  // Runner below the canopy and its eight stretchers. These keep the ribs
  // physically tied to the shaft rather than letting them float as decals.
  const runnerY = 2.1 - 0.29;
  const runner = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.03, 0.06, 12), shaftMat);
  runner.position.y = runnerY;
  group.add(runner);
  const runnerRing = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.008, 4, 14), ribMat);
  runnerRing.rotation.x = Math.PI / 2;
  runnerRing.position.y = runnerY + 0.035;
  group.add(runnerRing);
  for (let i = 0; i < ribs; i++) {
    const a = (i / ribs) * TAU;
    // Endpoint on the dome at 46% of the radius: sin(phi)=0.46, so the
    // vertical component is apexY*sqrt(1-0.46²). The runner sits in group
    // coordinates, so convert it into canopyGroup space before attaching.
    const strutEnd = new THREE.Vector3(
      Math.cos(a) * radius * 0.46,
      apexY * Math.sqrt(1 - 0.46 * 0.46),
      Math.sin(a) * radius * 0.46,
    );
    const strutStart = new THREE.Vector3(0, runnerY - 2.1, 0);
    addCurveTube(canopyGroup, [strutStart, strutEnd], 0.0035, ribMat, 4, 3);
  }

  // Top finial, shaft collars, a rubber grip at the holding height and a
  // curved crook handle. The grip is near y=1.11, which matches the
  // pedestrian hand pose in createPerson so the umbrella is actually held.
  const finial = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.13, 8), ribMat);
  finial.position.y = apexY + 0.075;
  canopyGroup.add(finial);
  for (const y of [2.045, 1.83]) {
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.055, 10), shaftMat);
    collar.position.y = y;
    group.add(collar);
  }
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.021, 0.25, 12), gripMat);
  grip.position.y = 1.12;
  group.add(grip);
  for (const y of [1.03, 1.08, 1.13, 1.18, 1.23]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.021, 0.0035, 4, 12), ribMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    group.add(ring);
  }
  const crook = addCurveTube(group, [
    new THREE.Vector3(0, 1.04, 0),
    new THREE.Vector3(0, 0.995, 0.015),
    new THREE.Vector3(0, 0.96, 0.065),
    new THREE.Vector3(0, 0.953, 0.13),
    new THREE.Vector3(0, 0.98, 0.18),
  ], 0.014, gripMat, 12, 6);
  crook.name = 'umbrella-crook';

  // Static parts can share material batches; the translucent dome and the
  // panel seam lines remain separate because they are sorted differently.
  mergeStaticMeshes(group, { name: 'umbrella-static' });

  group.rotation.z = rng.range(-0.07, 0.07);
  group.rotation.x = rng.range(-0.04, 0.04);
  group.userData.canopyGroup = canopyGroup;
  group.userData.baseTilt = group.rotation.z;
  return group;
}

export function createPerson(rng, options = {}) {
  const {
    umbrella = options.umbrella ?? false,
    clearUmbrella = true,
    scale = 1,
    longCoat = options.longCoat ?? rng.chance(0.32),
    accent = options.accent ?? rng.pick([NEON.cyan, NEON.pink, NEON.violet, NEON.amber]),
    coatColor = options.coatColor ?? rng.pick(COAT_COLORS),
    hood = options.hood ?? rng.chance(0.28),
    backpack = options.backpack ?? rng.chance(0.35),
    headColor = options.headColor ?? rng.pick([0x16100f, 0x1d1512, 0x0f0c0d, 0x251a16]),
  } = options;

  const root = new THREE.Group();
  const visual = new THREE.Group();
  root.add(visual);

  const coat = std(coatColor, 0.78, 0.08);
  const pants = std(rng.pick([0x060b13, 0x0a101b, 0x0d0c14]), 0.84, 0.04);
  const boots = std(0x04070d, 0.55, 0.14);
  const headMat = std(headColor, 0.7, 0.05);
  const accentMat = neonMaterial(accent, 1.7);
  const gloveMat = std(0x05090f, 0.66, 0.1);
  const trimMat = std(0x0b131f, 0.56, 0.3);
  const metalMat = std(0x6b7b8d, 0.3, 0.9);
  const faceMat = std(0x070c12, 0.58, 0.12);
  const visorMat = std(0x0b2134, 0.16, 0.72);

  const hipY = 0.88;
  const body = new THREE.Group();
  body.name = 'person-body';
  visual.add(body);

  // Torso, hooded head, long-coat skirt and backpack share one material so
  // they collapse into a single draw call before the scene starts.
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.185, 0.42, 10, 6), coat);
  torso.position.y = 1.22;
  body.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.118, 10, 8), coat);
  head.position.set(0, 1.7, -0.01);
  body.add(head);

  // Optional hood: an open-fronted shell that sits over the head while leaving
  // room for the mask/visor. It uses a double-sided coat material so the inner
  // surface remains visible through the front opening.
  if (hood) {
    const hoodShell = new THREE.Mesh(
      new THREE.SphereGeometry(0.151, 14, 10, Math.PI * 0.74, Math.PI * 1.52, 0, Math.PI * 0.68),
      hoodStd(coatColor),
    );
    hoodShell.position.set(0, 1.705, -0.035);
    hoodShell.scale.set(0.96, 1.07, 1.02);
    body.add(hoodShell);
  }

  // Neck, raincollar, face mask, reflective visor and a small comm earpiece.
  // The dark hooded silhouette stays intact while the front now reads as a
  // layered rainwear head rather than a bare sphere.
  body.add(new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.07, 0.13, 10), headMat).translateX(0).translateY(1.54).translateZ(-0.01));
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.033, 6, 18), coat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 1.57, -0.004);
  body.add(collar);
  const faceMask = new THREE.Mesh(new RoundedBoxGeometry(0.148, 0.078, 0.062, 1, 0.025), faceMat);
  faceMask.position.set(0, 1.665, 0.078);
  body.add(faceMask);
  const visor = new THREE.Mesh(new RoundedBoxGeometry(0.178, 0.032, 0.028, 1, 0.012), visorMat);
  visor.position.set(0, 1.724, 0.103);
  body.add(visor);
  const visorGlint = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.012, 0.012), metalMat);
  visorGlint.position.set(-0.012, 1.732, 0.119);
  body.add(visorGlint);
  const earpiece = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.036, 0.04, 10), metalMat);
  earpiece.rotation.z = Math.PI / 2;
  earpiece.position.set(0.115, 1.706, 0);
  body.add(earpiece);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.2, 5), metalMat);
  antenna.position.set(0.133, 1.815, -0.01);
  antenna.rotation.z = -0.18;
  body.add(antenna);

  if (longCoat) {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.3, 0.58, 10, 1), coat);
    skirt.position.y = 0.92;
    body.add(skirt);
    // Hem welt, waist belt, front placket and two rain-proof pockets.
    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.012, 4, 22), trimMat);
    hem.rotation.x = Math.PI / 2;
    hem.position.y = 0.64;
    body.add(hem);
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.018, 5, 22), trimMat);
    belt.rotation.x = Math.PI / 2;
    belt.position.y = 1.185;
    body.add(belt);
    const buckle = new THREE.Mesh(new RoundedBoxGeometry(0.065, 0.05, 0.025, 1, 0.012), metalMat);
    buckle.position.set(0, 1.185, 0.206);
    body.add(buckle);
    addCurveTube(body, [
      new THREE.Vector3(0, 1.17, 0.195),
      new THREE.Vector3(0, 0.94, 0.243),
      new THREE.Vector3(0, 0.68, 0.297),
    ], 0.008, trimMat, 10, 4);
    for (const s of [-1, 1]) {
      const pocket = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.095, 0.026, 1, 0.02), trimMat);
      pocket.position.set(s * 0.125, 0.925, 0.219);
      body.add(pocket);
    }
  }

  // Tailoring: a front zip, two chest welts and a small shoulder pass-through
  // for the backpack straps.
  addCurveTube(body, [
    new THREE.Vector3(0, 1.445, 0.168),
    new THREE.Vector3(0, 1.26, 0.184),
    new THREE.Vector3(0, 1.06, 0.178),
  ], 0.0065, trimMat, 10, 4);
  const zipPull = new THREE.Mesh(new RoundedBoxGeometry(0.022, 0.045, 0.018, 1, 0.007), metalMat);
  zipPull.position.set(0, 1.41, 0.178);
  body.add(zipPull);
  for (const s of [-1, 1]) {
    const welt = new THREE.Mesh(new RoundedBoxGeometry(0.098, 0.022, 0.018, 1, 0.008), trimMat);
    welt.position.set(s * 0.092, 1.283, 0.165);
    welt.rotation.z = s * -0.1;
    body.add(welt);
  }

  // back accent strip
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.34, 0.018), accentMat);
  stripe.position.set(0, 1.28, -0.205);
  visual.add(stripe);

  // backpack
  if (backpack) {
    const pack = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.36, 0.16, 2, 0.045), coat);
    pack.position.set(0, 1.26, -0.28);
    body.add(pack);
    // Top grab loop, rear face pocket, side pockets, compression strap and an
    // emissive tail-tab so the coat strip isn't hidden by the pack.
    const grab = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.011, 4, 12, Math.PI), trimMat);
    grab.rotation.x = Math.PI / 2;
    grab.position.set(0, 1.445, -0.28);
    body.add(grab);
    const rearPocket = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.14, 0.05, 1, 0.025), trimMat);
    rearPocket.position.set(0, 1.175, -0.367);
    body.add(rearPocket);
    const rearZip = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.015, 0.014), metalMat);
    rearZip.position.set(0, 1.222, -0.392);
    body.add(rearZip);
    for (const s of [-1, 1]) {
      const sidePocket = new THREE.Mesh(new RoundedBoxGeometry(0.058, 0.18, 0.105, 1, 0.024), coat);
      sidePocket.position.set(s * 0.157, 1.19, -0.28);
      body.add(sidePocket);
      const strap = new THREE.Mesh(new RoundedBoxGeometry(0.034, 0.35, 0.02, 1, 0.009), trimMat);
      strap.position.set(s * 0.105, 1.31, 0.168);
      strap.rotation.x = -0.045;
      body.add(strap);
      const buck = new THREE.Mesh(new RoundedBoxGeometry(0.048, 0.045, 0.022, 1, 0.01), metalMat);
      buck.position.set(s * 0.105, 1.235, 0.187);
      body.add(buck);
    }
    const packTab = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.016), accentMat);
    packTab.position.set(0, 1.35, -0.365);
    body.add(packTab);
  }

  // arms
  const armGeo = new THREE.CapsuleGeometry(0.057, 0.42, 3, 7);
  const dressArm = (arm) => {
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.059, 0.013, 5, 14), gloveMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.475;
    arm.add(cuff);
    const glove = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.115, 0.08, 1, 0.03), gloveMat);
    glove.position.set(0, -0.535, 0.004);
    arm.add(glove);
    const thumb = new THREE.Mesh(new RoundedBoxGeometry(0.027, 0.055, 0.035, 1, 0.012), gloveMat);
    thumb.position.set(0, -0.512, 0.052);
    arm.add(thumb);
    mergeStaticMeshes(arm, { name: 'person-arm' });
    return arm;
  };

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.245, 1.47, 0);
  leftArm.rotation.z = -0.1;
  const leftArmMesh = new THREE.Mesh(armGeo, coat);
  leftArmMesh.position.y = -0.27;
  leftArm.add(leftArmMesh);
  dressArm(leftArm);
  visual.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.245, 1.47, 0);
  rightArm.rotation.z = 0.1;
  const rightArmMesh = new THREE.Mesh(armGeo, coat);
  rightArmMesh.position.y = -0.27;
  rightArm.add(rightArmMesh);
  dressArm(rightArm);
  visual.add(rightArm);

  // legs: capsule each plus layered boot, shaft and sole so the feet now
  // actually meet the pavement instead of fading into capsule rounded ends.
  const legGeo = new THREE.CapsuleGeometry(0.073, 0.72, 3, 7);
  const makeLeg = (x) => {
    const leg = new THREE.Group();
    leg.position.set(x, hipY, 0);
    const mesh = new THREE.Mesh(legGeo, pants);
    mesh.position.y = -0.435;
    leg.add(mesh);
    const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.081, 0.095, 0.2, 10), boots);
    bootShaft.position.set(0, -0.77, 0.012);
    leg.add(bootShaft);
    const shoe = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.085, 0.265, 2, 0.035), boots);
    shoe.position.set(0, -0.833, 0.055);
    leg.add(shoe);
    const sole = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.024, 0.28, 1, 0.01), boots);
    sole.position.set(0, -0.868, 0.055);
    leg.add(sole);
    const toeCap = new THREE.Mesh(new RoundedBoxGeometry(0.135, 0.035, 0.06, 1, 0.015), boots);
    toeCap.position.set(0, -0.848, 0.17);
    leg.add(toeCap);
    mergeStaticMeshes(leg, { name: 'person-leg' });
    visual.add(leg);
    return leg;
  };
  const leftLeg = makeLeg(-0.11);
  const rightLeg = makeLeg(0.11);

  // umbrella
  let umb = null;
  if (umbrella) {
    umb = createUmbrella(rng, {
      clear: clearUmbrella,
      colored: options.umbrellaColored,
      tint: options.umbrellaTint,
      radius: options.umbrellaRadius,
    });
    // A natural raised forearm puts the gloved hand around y≈1.13, exactly at
    // the umbrella grip. Place the umbrella's shaft through that hand instead
    // of leaving it floating near the torso. The canopy keeps its own sway in
    // the animation; this only removes the initial random lean that would
    // pull the shaft out of the hand.
    rightArm.rotation.x = -0.86;
    rightArm.rotation.z = -0.16;
    rightArm.updateMatrix();
    const handPos = new THREE.Vector3(0, -0.535, 0.004).applyMatrix4(rightArm.matrix);
    umb.position.set(handPos.x, 0, handPos.z);
    umb.rotation.x = 0;
    umb.rotation.z = 0;
    umb.userData.baseTilt = 0;
    visual.add(umb);
    leftArm.rotation.x = 0.05;
    leftLeg.rotation.x = 0.15;
    rightLeg.rotation.x = -0.15;
  }
  // Anything that animates (arms, legs, the umbrella) must stay separate.
  // Everything else collapses by material into one or two meshes.
  markNoMerge(leftArm);
  markNoMerge(leftLeg);
  markNoMerge(rightLeg);
  if (umb) markNoMerge(umb);
  if (options.mode !== 'static' && !umbrella) markNoMerge(rightArm);
  mergeStaticMeshes(visual, { name: 'person-body' });

  visual.scale.setScalar(scale * (options.heightScale ?? 1));
  visual.position.y = 0;

  const person = {
    root,
    visual,
    leftLeg,
    rightLeg,
    leftArm,
    rightArm,
    umbrellaGroup: umb,
    hasUmbrella: umbrella,
    phase: rng.range(0, TAU),
    accent,
  };
  setLayer(root, 1);
  return person;
}

function buildCrowd(parent) {
  const rng = createRng(77331);
  const people = [];
  const root = new THREE.Group();
  root.name = 'crowd';
  parent.add(root);

  const push = (cfg) => {
    const p = createPerson(rng, cfg);
    p.root.position.set(cfg.x, cfg.y, cfg.z);
    if (cfg.mode === 'static') {
      p.root.rotation.y = cfg.rot ?? 0;
    } else if (cfg.mode === 'x') {
      p.root.rotation.y = cfg.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    } else if (cfg.mode === 'z') {
      p.root.rotation.y = cfg.dir > 0 ? 0 : Math.PI;
    }
    root.add(p.root);
    people.push({ ...p, ...cfg });
    return p;
  };

  // --- a pair crossing the near lane, reading as foreground silhouettes
  push({ mode: 'x', x: -15.4, y: 0.03, z: 23.4, min: -23, max: 16, dir: 1, speed: 0.58, umbrella: true, scale: 1.03, longCoat: true, accent: NEON.cyan, clearUmbrella: true });
  push({ mode: 'x', x: -11.0, y: 0.03, z: 20.6, min: -23, max: 16, dir: 1, speed: 0.46, umbrella: true, scale: 0.95, accent: NEON.pink, clearUmbrella: true, hood: true });

  // --- intersection / crosswalk group
  push({ mode: 'x', x: 1.6, y: 0.03, z: 7.5, min: -19, max: 19, dir: -1, speed: 0.7, umbrella: true, scale: 1.01, accent: NEON.violet, backpack: true });
  push({ mode: 'x', x: -11.4, y: 0.03, z: 5.9, min: -19, max: 19, dir: 1, speed: 0.78, umbrella: true, scale: 0.93, accent: NEON.amber });
  push({ mode: 'x', x: 8.9, y: 0.03, z: 3.6, min: -19, max: 19, dir: -1, speed: 0.64, umbrella: false, scale: 1.0, hood: true, longCoat: true, accent: NEON.cyan, backpack: true });
  push({ mode: 'x', x: 14.0, y: 0.03, z: 8.6, min: -19, max: 19, dir: 1, speed: 0.55, umbrella: true, scale: 0.98, accent: NEON.pink, clearUmbrella: true });

  // --- left pavement
  const leftPavement = [
    // Keep the left walking lanes in the clear strip between the nearest
    // shopfronts (x≈-26.9) and the kiosks/bikes. The old -27.8/-30.6 lanes
    // ran through the L0 building volume, and the kerb-side lanes crossed the
    // vending machines and parked bikes.
    [-24.25, 14.0, -1, 0.86, true, 1.0, NEON.cyan],
    [-24.75, 1.0, 1, 0.8, true, 0.95, NEON.pink],
    [-25.15, -9.0, -1, 0.72, false, 1.02, NEON.violet],
    [-25.55, -21.5, 1, 0.83, true, 0.97, NEON.amber],
    [-24.45, -31.0, -1, 0.9, true, 1.0, NEON.cyan],
    [-25.35, -46.0, 1, 0.77, true, 0.95, NEON.pink],
    [-24.95, -57.0, -1, 0.86, false, 0.98, NEON.violet],
    [-25.25, -68.0, 1, 0.9, true, 0.96, NEON.cyan],
    [-24.65, -84.0, -1, 0.95, true, 1.0, NEON.amber],
  ];
  for (const [x, z, dir, speed, umbrella, scale, accent] of leftPavement) {
    push({ mode: 'z', x, y: 0.165, z, min: -95, max: 26, dir, speed, umbrella, scale, accent, clearUmbrella: true });
  }

  // --- right pavement
  const rightPavement = [
    // Clear of the kiosks (x≈19.3–20.6), parked bikes (x≈19.45/21.9) and
    // the new shopfront frames, while still in front of the R1–R3 shop walls.
    [23.6, 13.0, 1, 0.82, true, 1.0, NEON.cyan],
    [24.1, 2.5, -1, 0.74, true, 0.92, NEON.pink],
    [24.55, -11.0, 1, 0.86, false, 1.03, NEON.cyan],
    [23.85, -21.0, -1, 0.78, true, 0.95, NEON.violet],
    [24.3, -32.5, 1, 0.92, true, 0.98, NEON.amber],
    [24.7, -39.5, -1, 0.7, false, 0.97, NEON.pink],
    [24.0, -56.0, 1, 0.84, true, 0.95, NEON.cyan],
  ];
  for (const [x, z, dir, speed, umbrella, scale, accent] of rightPavement) {
    push({ mode: 'z', x, y: 0.165, z, min: -75, max: 24, dir, speed, umbrella, scale, accent, clearUmbrella: true });
  }

  // --- people who stand under the shop lights, watching the rain
  const standing = [
    [-19.75, 8.3, 0.55, true, 1.02, NEON.cyan],
    [-20.95, 7.35, -0.25, true, 0.95, NEON.pink],
    [21.35, -17.2, 2.45, false, 1.0, NEON.amber],
    [20.25, -15.9, 2.0, true, 0.94, NEON.violet],
    [-22.2, -36.0, 0.75, true, 0.98, NEON.cyan],
    [20.6, -35.4, 2.8, true, 0.96, NEON.pink],
  ];
  for (const [x, z, rot, umbrella, scale, accent] of standing) {
    push({ mode: 'static', x, y: 0.165, z, rot, umbrella, scale, accent, speed: 0, longCoat: rng.chance(0.5), clearUmbrella: true, phase: rng.range(0, TAU) });
  }

  onUpdate((dt, time) => {
    for (const p of people) {
      if (p.mode === 'static') {
        const breathe = Math.sin(time * 1.1 + p.phase) * 0.006;
        p.visual.position.y = breathe;
        if (p.umbrellaGroup) p.umbrellaGroup.rotation.z = p.umbrellaGroup.userData.baseTilt + Math.sin(time * 0.8 + p.phase) * 0.025;
        p.leftArm.rotation.x = Math.sin(time * 0.5 + p.phase) * 0.03;
        continue;
      }

      // move & wrap
      if (p.mode === 'x') {
        p.root.position.x += p.dir * p.speed * dt;
        if (p.dir > 0 && p.root.position.x > p.max) p.root.position.x = p.min;
        if (p.dir < 0 && p.root.position.x < p.min) p.root.position.x = p.max;
      } else {
        p.root.position.z += p.dir * p.speed * dt * 0.72;
        if (p.dir > 0 && p.root.position.z > p.max) p.root.position.z = p.min;
        if (p.dir < 0 && p.root.position.z < p.min) p.root.position.z = p.max;
      }

      p.phase += dt * (p.speed * 5.2 + 0.5);
      const swing = Math.sin(p.phase) * 0.52;
      const bob = Math.abs(Math.sin(p.phase)) * 0.028;
      p.visual.position.y = bob;

      if (p.hasUmbrella) {
        p.leftLeg.rotation.x = swing;
        p.rightLeg.rotation.x = -swing;
        p.leftArm.rotation.x = -swing * 0.55;
        if (p.umbrellaGroup) {
          p.umbrellaGroup.rotation.z = p.umbrellaGroup.userData.baseTilt + Math.sin(p.phase * 0.55 + 0.4) * 0.035;
          p.umbrellaGroup.rotation.x = Math.sin(p.phase * 0.5) * 0.025;
        }
      } else {
        p.leftLeg.rotation.x = swing;
        p.rightLeg.rotation.x = -swing;
        p.leftArm.rotation.x = -swing * 0.75;
        p.rightArm.rotation.x = swing * 0.75;
      }
    }
  });

  return { root, people };
}

/* ------------------------------------------------------------------ *
 *  Entry point
 * ------------------------------------------------------------------ */

export function buildPeople(scene) {
  const root = new THREE.Group();
  root.name = 'people';
  scene.add(root);

  const bikes = buildBikes(root);
  const crowd = buildCrowd(root);

  return { group: root, bikes, crowd };
}
