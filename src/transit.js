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

function frameMatrix(p, q) {
  return new THREE.Matrix4().compose(p, q, new THREE.Vector3(1, 1, 1));
}

function segmentFrame(curve, t0, t1) {
  const tm = (t0 + t1) * 0.5;
  const p = curve.getPointAt(tm);
  const tangent = curve.getTangentAt(tm).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(Z_AXIS, tangent);
  const len = curve.getPointAt(t1).distanceTo(curve.getPointAt(t0));
  return { p, q, len, tangent, matrix: frameMatrix(p, q) };
}

/** Bake a box into the merged geometry list, local to a segment frame. */
function pushSegmentBox(list, frame, localX, localY, width, height, extraLength = 0.07) {
  const geo = new THREE.BoxGeometry(width, height, frame.len + extraLength);
  geo.translate(localX, localY, 0);
  geo.applyMatrix4(frame.matrix);
  list.push(geo);
}

/** Put a geometry into a frame's local space: optional local rotation, then translation. */
function localizeGeometry(geo, frame, x, y, z, rx = 0, ry = 0, rz = 0) {
  if (rx || ry || rz) {
    geo.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  }
  geo.translate(x, y, z);
  geo.applyMatrix4(frame.matrix);
  return geo;
}

/** Bake a one-off box into a merged list, in a curve frame's local space. */
function pushBoxPart(list, frame, x, y, z, width, height, depth, rx = 0, ry = 0, rz = 0) {
  list.push(localizeGeometry(new THREE.BoxGeometry(width, height, depth), frame, x, y, z, rx, ry, rz));
}

/** Bake a rounded box into a merged list, in a curve frame's local space. */
function pushRoundedPart(
  list,
  frame,
  x,
  y,
  z,
  width,
  height,
  depth,
  radius,
  segments = 1,
  rx = 0,
  ry = 0,
  rz = 0,
) {
  list.push(
    localizeGeometry(
      new RoundedBoxGeometry(width, height, depth, segments, radius),
      frame,
      x,
      y,
      z,
      rx,
      ry,
      rz,
    ),
  );
}

/** Bake a world-aligned box into a merged list. */
function pushWorldBox(list, x, y, z, width, height, depth, ry = 0) {
  const geo = new THREE.BoxGeometry(width, height, depth);
  if (ry) geo.rotateY(ry);
  geo.translate(x, y, z);
  list.push(geo);
}

/** Merge a geometry list into a single named mesh. */
function addMergedGeometry(root, list, material, name) {
  if (!list.length) return null;
  const mesh = new THREE.Mesh(mergeGeometries(list, false), material);
  if (name) mesh.name = name;
  root.add(mesh);
  return mesh;
}

/** Add a plain box mesh to a group (usually merged later by mergeStaticMeshes). */
function addBoxMesh(parent, material, width, height, depth, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  parent.add(mesh);
  return mesh;
}

/** Add a chamfered box mesh to a group. */
function addRoundedMesh(
  parent,
  material,
  width,
  height,
  depth,
  radius,
  segments = 1,
  x = 0,
  y = 0,
  z = 0,
  rx = 0,
  ry = 0,
  rz = 0,
) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(width, height, depth, segments, radius), material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  parent.add(mesh);
  return mesh;
}

/** Add a thin tube mesh following a list of points (used for holographic trim lines). */
function addTubeMesh(parent, material, points, radius, radialSegments = 4, tubularSegments = 32, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points, closed, 'catmullrom', 0.25);
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, closed), material);
  parent.add(mesh);
  return mesh;
}

/** Sampled outline of a rounded rectangle in the XY plane, at a given Z. */
function roundedRectRingPoints(halfWidth, halfHeight, radius, centerY, z, arcSteps = 4, lineSteps = 3) {
  const r = Math.min(radius, halfWidth, halfHeight);
  const points = [];
  const corners = [
    { cx: halfWidth - r, cy: centerY + halfHeight - r, a0: 0, a1: Math.PI / 2 },
    { cx: -halfWidth + r, cy: centerY + halfHeight - r, a0: Math.PI / 2, a1: Math.PI },
    { cx: -halfWidth + r, cy: centerY - halfHeight + r, a0: Math.PI, a1: Math.PI * 1.5 },
    { cx: halfWidth - r, cy: centerY - halfHeight + r, a0: Math.PI * 1.5, a1: Math.PI * 2 },
  ];
  for (let c = 0; c < 4; c++) {
    const corner = corners[c];
    for (let s = 0; s <= arcSteps; s++) {
      const a = corner.a0 + ((corner.a1 - corner.a0) * s) / arcSteps;
      points.push(new THREE.Vector3(corner.cx + Math.cos(a) * r, corner.cy + Math.sin(a) * r, z));
    }
    const next = corners[(c + 1) % 4];
    const start = points[points.length - 1];
    const endX = next.cx + Math.cos(next.a0) * r;
    const endY = next.cy + Math.sin(next.a0) * r;
    for (let s = 1; s < lineSteps; s++) {
      const k = s / lineSteps;
      points.push(new THREE.Vector3(start.x + (endX - start.x) * k, start.y + (endY - start.y) * k, z));
    }
  }
  return points;
}

/** A thin seam tube wrapping a rounded-rectangle cross-section, like a folded panel joint. */
function addRoundedRectTube(parent, material, halfWidth, halfHeight, radius, centerY, z, tubeRadius, segments = 64) {
  const points = roundedRectRingPoints(halfWidth, halfHeight, radius, centerY, z, 4, 3);
  const curve = new THREE.CatmullRomCurve3(points, true, 'catmullrom', 0.1);
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segments, tubeRadius, 4, true), material);
  parent.add(mesh);
  return mesh;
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
  const basis = new THREE.Matrix4().makeBasis(side, up, tangent);
  return {
    p,
    side,
    up,
    tangent,
    quaternion: new THREE.Quaternion().setFromRotationMatrix(basis),
    matrix: new THREE.Matrix4().makeTranslation(p.x, p.y, p.z).multiply(basis),
  };
}

/* ------------------------------------------------------------------ *
 *  Elevated maglev guideway + train
 * ------------------------------------------------------------------ */

function createTrainWindowTexture() {
  const w = 1024;
  const h = 160;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  // Deep carriage interior, with the original dark frame bands top and bottom.
  const backdrop = ctx.createLinearGradient(0, 0, 0, h);
  backdrop.addColorStop(0, '#081524');
  backdrop.addColorStop(0.5, '#050d19');
  backdrop.addColorStop(1, '#03070f');
  ctx.fillStyle = backdrop;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#0a1322';
  ctx.fillRect(0, 0, w, 14);
  ctx.fillRect(0, h - 16, w, 16);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(0, 14, w, 2);
  ctx.fillStyle = 'rgba(120,180,230,0.22)';
  ctx.fillRect(0, 17, w, 1);
  // continuous ceiling light trough
  ctx.fillStyle = 'rgba(150,215,255,0.16)';
  ctx.fillRect(18, 20, w - 36, 2);
  // panel seams between the window bays
  ctx.fillStyle = 'rgba(2,8,16,0.85)';
  for (let i = 0; i <= 9; i++) {
    const x = 24 + i * ((w - 48) / 9);
    ctx.fillRect(x - 2, 18, 4, h - 38);
  }

  const windows = 9;
  const margin = 24;
  const ww = (w - margin * 2) / windows;
  for (let i = 0; i < windows; i++) {
    const x = margin + i * ww + 7;
    const y = 24;
    const width = ww - 14;
    const height = h - 50;
    const lit = i % 3 !== 1;

    // dark window surround sits behind the glass
    ctx.save();
    rr(ctx, x - 2, y - 2, width + 4, height + 4, 13);
    ctx.fillStyle = 'rgba(2,7,14,0.9)';
    ctx.fill();
    ctx.restore();

    rr(ctx, x, y, width, height, 11);
    if (!lit) {
      const g = ctx.createLinearGradient(0, y, 0, y + height);
      g.addColorStop(0, '#0c1c30');
      g.addColorStop(0.55, '#0a1729');
      g.addColorStop(1, '#050c17');
      ctx.fillStyle = g;
      ctx.fill();
    } else {
      const g = ctx.createLinearGradient(0, y, 0, y + height);
      g.addColorStop(0, '#f6ead6');
      g.addColorStop(0.38, '#d9efff');
      g.addColorStop(0.72, '#7fbbe6');
      g.addColorStop(1, '#27527f');
      ctx.fillStyle = g;
      ctx.fill();
    }

    // interior detail, clipped to the glass
    ctx.save();
    rr(ctx, x + 2, y + 2, width - 4, height - 4, 9);
    ctx.clip();

    const cove = ctx.createLinearGradient(0, y, 0, y + 18);
    cove.addColorStop(0, lit ? 'rgba(255,255,255,0.55)' : 'rgba(100,150,200,0.1)');
    cove.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = cove;
    ctx.fillRect(x + 4, y + 2, width - 8, 18);

    // overhead handrail and hanging straps
    ctx.strokeStyle = lit ? 'rgba(9,22,38,0.55)' : 'rgba(80,130,180,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 6, y + 20);
    ctx.lineTo(x + width - 6, y + 20);
    ctx.stroke();
    for (let s = 0; s < 4; s++) {
      const sx = x + width * (0.16 + s * 0.23);
      ctx.beginPath();
      ctx.arc(sx, y + 26, 4, 0, Math.PI * 2);
      ctx.stroke();
    }

    // diagonal glass reflections
    ctx.save();
    ctx.globalAlpha = lit ? 0.1 : 0.05;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(x + width * 0.1, y);
    ctx.lineTo(x + width * 0.38, y);
    ctx.lineTo(x + width * 0.08, y + height);
    ctx.lineTo(x - width * 0.2, y + height);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + width * 0.55, y);
    ctx.lineTo(x + width * 0.66, y);
    ctx.lineTo(x + width * 0.34, y + height);
    ctx.lineTo(x + width * 0.23, y + height);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // seat headrests behind the passengers
    ctx.fillStyle = lit ? 'rgba(18,42,68,0.42)' : 'rgba(3,9,17,0.75)';
    for (let s = 0; s < 3; s++) {
      const sx = x + width * (0.22 + s * 0.28);
      rr(ctx, sx - 17, y + height * 0.62, 34, height * 0.42, 9);
      ctx.fill();
    }

    if (lit) {
      // main commuter silhouette, shoulders and coat
      ctx.fillStyle = 'rgba(6,14,26,0.72)';
      const px = x + width * (0.25 + (i % 4) * 0.14);
      ctx.beginPath();
      ctx.arc(px, y + height * 0.52, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(px - 15, y + height * 0.62);
      ctx.quadraticCurveTo(px - 12, y + height * 0.57, px - 7, y + height * 0.6);
      ctx.lineTo(px + 7, y + height * 0.6);
      ctx.quadraticCurveTo(px + 12, y + height * 0.57, px + 15, y + height * 0.62);
      ctx.lineTo(px + 17, y + height * 1.02);
      ctx.lineTo(px - 17, y + height * 1.02);
      ctx.closePath();
      ctx.fill();
      // a second, fainter passenger further down the car
      ctx.fillStyle = 'rgba(8,18,32,0.35)';
      ctx.beginPath();
      ctx.arc(px + width * 0.3, y + height * 0.58, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(px + width * 0.3 - 9, y + height * 0.64, 18, height * 0.36);
    }

    // small interior screen strip on every third bay
    if (i % 4 === 2) {
      ctx.fillStyle = 'rgba(90,220,255,0.25)';
      ctx.fillRect(x + width * 0.62, y + height * 0.34, width * 0.16, 3);
    }
    ctx.restore();

    // dark inner frame, mullion and thin metallic rim
    ctx.strokeStyle = 'rgba(5,12,22,0.92)';
    ctx.lineWidth = 4;
    rr(ctx, x, y, width, height, 11);
    ctx.stroke();
    ctx.fillStyle = 'rgba(6,14,24,0.65)';
    ctx.fillRect(x + width * 0.5 - 1.5, y + 3, 3, height - 6);
    ctx.strokeStyle = 'rgba(125,188,233,0.35)';
    ctx.lineWidth = 2;
    rr(ctx, x, y, width, height, 11);
    ctx.stroke();

    // sill highlight and a tiny status LED
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.fillRect(x + 6, y + 6, width * 0.28, 3);
    ctx.fillStyle = 'rgba(160,230,255,0.4)';
    ctx.fillRect(x + 4, y + height - 5, width - 8, 2);
    if (lit) {
      ctx.fillStyle = i % 2 ? 'rgba(255,190,90,0.8)' : 'rgba(130,240,255,0.8)';
      ctx.fillRect(x + width - 10, y + height - 11, 4, 3);
    }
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
    edge: pbr(0x2a3a55, { roughness: 0.34, metalness: 0.8 }),
    conduit: pbr(0x0b1422, { roughness: 0.65, metalness: 0.35 }),
    warning: pbr(0xc9983e, { roughness: 0.55, metalness: 0.2, emissive: 0x4a2c00, emissiveIntensity: 0.35 }),
    sensor: neonMaterial(0x8ff2ff, 1.7),
  };

  let guidewayDeck = null;
  let train = null;

  if (track) {
    const deckGeos = [];
    const railGeos = [];
    const edgeGeos = [];
    const conduitGeos = [];
    const warningGeos = [];
    const sensorGeos = [];
    const supportGeos = [];
    const supportRoundGeos = [];
    const N = 64;
    const RAIL_X = [-1.25, 0, 1.25];

    for (let i = 0; i < N; i++) {
      const frame = segmentFrame(curve, i / N, (i + 1) / N);
      const half = frame.len / 2;

      // deck slab, box girder and side upstands keep the original section
      pushSegmentBox(deckGeos, frame, 0, -0.27, 4.2, 0.54, 0.1);
      pushSegmentBox(deckGeos, frame, 0, -0.92, 1.55, 0.9, 0.08);
      pushSegmentBox(deckGeos, frame, -2.06, 0.12, 0.17, 0.58, 0.04);
      pushSegmentBox(deckGeos, frame, 2.06, 0.12, 0.17, 0.58, 0.04);

      // bottom flange, longitudinal girder stiffeners and slab haunches
      pushSegmentBox(deckGeos, frame, 0, -1.3, 2.04, 0.09, 0.06);
      pushSegmentBox(deckGeos, frame, -0.8, -0.96, 0.06, 0.58, 0.05);
      pushSegmentBox(deckGeos, frame, 0.8, -0.96, 0.06, 0.58, 0.05);
      pushSegmentBox(deckGeos, frame, -0.69, -0.48, 0.25, 0.16, 0.06);
      pushSegmentBox(deckGeos, frame, 0.69, -0.48, 0.25, 0.16, 0.06);

      // edge fascia beam, upstand cap and deck chamfer strips
      pushSegmentBox(edgeGeos, frame, -2.13, -0.58, 0.16, 0.13, 0.05);
      pushSegmentBox(edgeGeos, frame, 2.13, -0.58, 0.16, 0.13, 0.05);
      pushSegmentBox(edgeGeos, frame, -2.06, 0.48, 0.25, 0.1, 0.06);
      pushSegmentBox(edgeGeos, frame, 2.06, 0.48, 0.25, 0.1, 0.06);
      pushSegmentBox(deckGeos, frame, -1.95, -0.43, 0.26, 0.12, 0.05);
      pushSegmentBox(deckGeos, frame, 1.95, -0.43, 0.26, 0.12, 0.05);

      // maintenance handrail: two tubes and a post on each side
      pushSegmentBox(edgeGeos, frame, -2.06, 0.97, 0.055, 0.055, 0.05);
      pushSegmentBox(edgeGeos, frame, 2.06, 0.97, 0.055, 0.055, 0.05);
      pushSegmentBox(edgeGeos, frame, -2.06, 0.74, 0.042, 0.042, 0.05);
      pushSegmentBox(edgeGeos, frame, 2.06, 0.74, 0.042, 0.042, 0.05);
      const postOffset = (i % 2 === 0 ? -1 : 1) * frame.len * 0.25;
      for (const s of [-1, 1]) {
        pushBoxPart(edgeGeos, frame, s * 2.06, 0.73, postOffset, 0.06, 0.54, 0.06);
      }

      // running rails with foot plates, clips and bolts
      for (const rx of RAIL_X) {
        const rw = rx === 0 ? 0.14 : 0.16;
        pushSegmentBox(railGeos, frame, rx, 0.018, 0.3, 0.04, 0.04);
        pushSegmentBox(railGeos, frame, rx, 0.035, rw, 0.08, 0.06);
        for (const cs of [-1, 1]) {
          const cx = rx + cs * (rx === 0 ? 0.105 : 0.115);
          pushBoxPart(edgeGeos, frame, cx, 0.034, 0, 0.075, 0.055, 0.14);
          pushBoxPart(edgeGeos, frame, cx, 0.07, 0, 0.035, 0.02, 0.035);
        }
      }

      // cable trough under the deck, three cable runs, and a service conduit
      pushSegmentBox(conduitGeos, frame, -1.5, -0.66, 0.76, 0.06, 0.05);
      pushSegmentBox(conduitGeos, frame, -1.87, -0.79, 0.05, 0.26, 0.05);
      pushSegmentBox(conduitGeos, frame, -1.13, -0.79, 0.05, 0.26, 0.05);
      for (const cx of [-1.68, -1.48, -1.29]) {
        pushSegmentBox(conduitGeos, frame, cx, -0.59, 0.1, 0.075, 0.05);
      }
      pushSegmentBox(conduitGeos, frame, 1.55, -0.63, 0.12, 0.12, 0.05);
      if (i % 4 === 0) {
        pushSegmentBox(edgeGeos, frame, -1.5, -0.73, 0.88, 0.05, 0.12);
        pushSegmentBox(edgeGeos, frame, 1.55, -0.63, 0.19, 0.04, 0.14);
      }

      // expansion joint cover plates, girder joint flanges and dark seams
      if (i % 8 === 0) {
        pushBoxPart(edgeGeos, frame, 0, 0.012, -half, 4.02, 0.035, 0.34);
        pushBoxPart(conduitGeos, frame, 0, 0.02, -half, 4.02, 0.012, 0.06);
        pushBoxPart(edgeGeos, frame, 0, -0.92, -half, 1.66, 0.12, 0.14);
        pushBoxPart(conduitGeos, frame, -2.14, -0.32, -half, 0.02, 0.5, 0.08);
        pushBoxPart(conduitGeos, frame, 2.14, -0.32, -half, 0.02, 0.5, 0.08);
      }

      // side equipment cabinets: door plate, vents, hatch seam, warning plate, status light
      if (i % 16 === 7) {
        const s = i % 32 === 7 ? -1 : 1;
        const face = s * 2.5;
        pushBoxPart(supportGeos, frame, s * 2.33, -0.04, 0, 0.34, 0.72, 1.34);
        pushBoxPart(edgeGeos, frame, face + s * 0.01, -0.04, 0, 0.025, 0.58, 1.12);
        pushBoxPart(conduitGeos, frame, face + s * 0.025, 0.11, -0.2, 0.012, 0.26, 0.52);
        for (let slat = 0; slat < 4; slat++) {
          pushBoxPart(edgeGeos, frame, face + s * 0.035, 0.02 + slat * 0.065, -0.2, 0.014, 0.025, 0.46);
        }
        pushBoxPart(conduitGeos, frame, face + s * 0.03, -0.06, 0.28, 0.012, 0.44, 0.022);
        pushBoxPart(edgeGeos, frame, face + s * 0.035, -0.08, 0.2, 0.015, 0.12, 0.035);
        pushBoxPart(warningGeos, frame, face + s * 0.035, -0.26, 0.28, 0.012, 0.13, 0.36);
        pushBoxPart(sensorGeos, frame, face + s * 0.035, 0.25, 0.44, 0.02, 0.06, 0.1);
        pushBoxPart(conduitGeos, frame, s * 2.02, -0.45, 0.5, 0.1, 0.28, 0.1);
        pushBoxPart(edgeGeos, frame, s * 2.43, 0.35, 0, 0.2, 0.05, 1.4);
        pushBoxPart(edgeGeos, frame, s * 2.43, -0.4, 0, 0.2, 0.05, 1.4);
      }

      // small marker lights along the inspection walkway
      if (i % 8 === 0) {
        pushBoxPart(sensorGeos, frame, -1.86, 0.08, half * 0.5, 0.16, 0.03, 0.28);
      }
    }

    guidewayDeck = new THREE.Mesh(mergeGeometries(deckGeos, false), guideBellMats.deck);
    guidewayDeck.name = 'guideway-deck';
    root.add(guidewayDeck);
    const rails = new THREE.Mesh(mergeGeometries(railGeos, false), guideBellMats.rail);
    rails.name = 'guideway-rails';
    root.add(rails);
    addMergedGeometry(root, edgeGeos, guideBellMats.edge, 'guideway-edge-beams');
    addMergedGeometry(root, conduitGeos, guideBellMats.conduit, 'guideway-conduits');
    addMergedGeometry(root, warningGeos, guideBellMats.warning, 'guideway-warning-boxes');
    addMergedGeometry(root, sensorGeos, guideBellMats.sensor, 'guideway-marker-lights');

    // glowing edge rails (keep the original tube offsets)
    const cyan = neonMaterial(NEON.cyan, 2.7);
    const blue = neonMaterial(NEON.blue, 2.4);
    addTube(root, curve, -2.1, -0.38, 0.085, cyan, 96);
    addTube(root, curve, 2.1, -0.38, 0.085, cyan, 96);
    addTube(root, curve, 0, -1.45, 0.11, blue, 80);

    // support columns
    for (const t of [0.17, 0.32, 0.47, 0.61, 0.74, 0.86]) {
      const frame = orientedFrame(curve, t);
      const topY = frame.p.y - 1.2;
      const colGeo = new THREE.BoxGeometry(1.0, topY, 1.0);
      colGeo.translate(frame.p.x, topY / 2, frame.p.z);
      supportGeos.push(colGeo);

      // chamfered wrapper, capital and plinth block around the original pier
      const shell = new RoundedBoxGeometry(1.06, Math.max(1, topY - 0.6), 1.06, 1, 0.12);
      shell.translate(frame.p.x, topY / 2, frame.p.z);
      supportRoundGeos.push(shell);
      const capital = new RoundedBoxGeometry(1.36, 0.6, 1.36, 1, 0.1);
      capital.translate(frame.p.x, topY - 0.3, frame.p.z);
      supportRoundGeos.push(capital);
      const plinth = new RoundedBoxGeometry(1.5, 0.42, 1.5, 1, 0.1);
      plinth.translate(frame.p.x, 0.66, frame.p.z);
      supportRoundGeos.push(plinth);

      // flange plate, anchor bolts and foot stiffeners
      pushWorldBox(edgeGeos, frame.p.x, 0.9, frame.p.z, 1.74, 0.06, 1.74);
      for (const bx of [-1, 1]) {
        for (const bz of [-1, 1]) {
          pushWorldBox(edgeGeos, frame.p.x + bx * 0.68, 0.955, frame.p.z + bz * 0.68, 0.12, 0.1, 0.12);
        }
      }
      for (const s of [-1, 1]) {
        pushBoxPart(edgeGeos, frame, s * 0.62, 1.02, 0, 0.12, 0.3, 0.42);
        pushBoxPart(edgeGeos, frame, 0, 1.02, s * 0.62, 0.42, 0.3, 0.12);
      }

      const cross = new THREE.BoxGeometry(5.0, 0.5, 0.95);
      cross.applyQuaternion(frame.quaternion);
      cross.translate(frame.p.x, topY - 0.1, frame.p.z);
      supportGeos.push(cross);
      const collar = new THREE.BoxGeometry(1.9, 0.45, 1.9);
      collar.translate(frame.p.x, 0.22, frame.p.z);
      supportGeos.push(collar);

      // chamfered cap cover, bearing blocks and top ribs
      pushRoundedPart(supportRoundGeos, frame, 0, topY + 0.12, 0, 5.28, 0.3, 1.16, 0.09, 1);
      for (const s of [-1, 1]) {
        pushRoundedPart(supportRoundGeos, frame, s * 1.45, topY + 0.42, 0, 0.5, 0.56, 0.86, 0.07, 1);
      }
      for (const rx of [-2.3, 0, 2.3]) {
        pushBoxPart(supportGeos, frame, rx, topY + 0.27, 0, 0.12, 0.08, 1.1);
      }
      for (const s of [-1, 1]) {
        pushBoxPart(edgeGeos, frame, s * 2.56, topY - 0.12, 0, 0.07, 0.42, 0.94);
        for (const bz of [-0.32, 0.32]) {
          pushBoxPart(edgeGeos, frame, s * 2.605, topY - 0.12, bz, 0.02, 0.08, 0.08);
        }
      }

      // knee braces under the cap and stiffener bands up the shaft
      for (const s of [-1, 1]) {
        pushBoxPart(edgeGeos, frame, s * 0.96, topY - 0.68, 0, 1.3, 0.14, 0.22, 0, 0, s * 0.78);
      }
      for (let by = 3.2; by < topY - 1.6; by += 3.2) {
        const band = new RoundedBoxGeometry(1.16, 0.16, 1.16, 1, 0.05);
        band.translate(frame.p.x, by, frame.p.z);
        supportRoundGeos.push(band);
      }

      // maintenance ladder on the -X face
      const ladderTop = topY - 1.4;
      const ladderBottom = 1.25;
      if (ladderTop > ladderBottom + 0.6) {
        for (const sz of [-1, 1]) {
          pushBoxPart(edgeGeos, frame, -0.68, (ladderBottom + ladderTop) / 2, sz * 0.22, 0.05, ladderTop - ladderBottom, 0.05);
        }
        for (let ly = ladderBottom + 0.25; ly < ladderTop; ly += 0.5) {
          pushBoxPart(edgeGeos, frame, -0.68, ly, 0, 0.04, 0.045, 0.46);
        }
        for (const ly of [ladderBottom + 0.1, (ladderBottom + ladderTop) / 2, ladderTop - 0.1]) {
          for (const sz of [-1, 1]) {
            pushBoxPart(conduitGeos, frame, -0.6, ly, sz * 0.22, 0.18, 0.06, 0.06);
          }
        }
      }

      // warning cabinet and sensor on the +X face
      pushBoxPart(conduitGeos, frame, 0.57, 2.1, 0, 0.04, 0.66, 0.62);
      pushBoxPart(warningGeos, frame, 0.64, 2.1, 0, 0.14, 0.46, 0.54);
      for (const wy of [-0.14, 0, 0.14]) {
        pushBoxPart(conduitGeos, frame, 0.72, 2.1 + wy, 0, 0.012, 0.075, 0.54);
      }
      pushBoxPart(sensorGeos, frame, 0.74, 2.44, 0.18, 0.02, 0.07, 0.12);
      pushBoxPart(edgeGeos, frame, 0.735, 1.94, -0.2, 0.025, 0.18, 0.05);
    }

    const supports = new THREE.Mesh(mergeGeometries(supportGeos, false), guideBellMats.support);
    supports.name = 'guideway-supports';
    root.add(supports);
    addMergedGeometry(root, supportRoundGeos, guideBellMats.support, 'guideway-supports-chamfer');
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
  const trimMat = pbr(0x9db3d0, { roughness: 0.26, metalness: 0.9 });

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
  const lampRingGeo = new THREE.TorusGeometry(0.15, 0.022, 5, 16);
  const domeGeo = new THREE.SphereGeometry(0.12, 10, 7);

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

    // side windows, livery stripes and trim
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

      // window header, sill, mullions and body-panel break lines
      addBoxMesh(car, trimMat, 0.045, 0.06, 8.96, s * 1.468, 2.45, 0);
      addBoxMesh(car, trimMat, 0.06, 0.055, 8.96, s * 1.474, 1.585, 0);
      for (const mz of [-4.3, -1.45, 0.25, 1.6, 4.3]) {
        addBoxMesh(car, trimMat, 0.045, 0.86, 0.055, s * 1.466, 2.02, mz);
      }
      addBoxMesh(car, roofMat, 0.02, 0.028, 9.2, s * 1.456, 1.44, 0);
      addBoxMesh(car, roofMat, 0.02, 0.028, 9.2, s * 1.456, 2.82, 0);

      // door jambs, header, threshold, leaf break, grab rails and door light
      for (const dz of [-3.0, 2.9]) {
        for (const d of [-1, 1]) {
          addBoxMesh(car, trimMat, 0.045, 2.26, 0.055, s * 1.466, 1.94, dz + d * 0.51);
        }
        addBoxMesh(car, trimMat, 0.05, 0.08, 1.08, s * 1.468, 3.06, dz);
        addBoxMesh(car, trimMat, 0.05, 0.05, 1.06, s * 1.47, 0.825, dz);
        addBoxMesh(car, roofMat, 0.016, 0.03, 0.98, s * 1.462, 1.24, dz);
        addBoxMesh(car, trainCyan, 0.022, 0.03, 0.62, s * 1.476, 3.13, dz);
        for (const g of [-1, 1]) {
          addBoxMesh(car, trimMat, 0.028, 0.52, 0.028, s * 1.48, 1.72, dz + g * 0.68);
        }
      }

      // skirt seams and chamfer strips
      for (const sz of [-3.75, -1.25, 1.25, 3.75]) {
        addBoxMesh(car, roofMat, 0.018, 0.3, 0.05, s * 1.258, 0.34, sz);
      }
      addBoxMesh(car, trimMat, 0.022, 0.035, 9.28, s * 1.27, 0.505, 0);
      addBoxMesh(car, roofMat, 0.03, 0.065, 9.32, s * 1.265, 0.17, 0);
    }

    // under-car neon wash
    const under = new THREE.Mesh(underGeo, trainCyan);
    under.position.set(0, 0.18, 0);
    car.add(under);

    // underfloor levitation skids, equipment pods and small marker strips
    for (const s of [-1, 1]) {
      addBoxMesh(car, roofMat, 0.06, 0.1, 8.72, s * 1.275, 0.135, 0);
      addBoxMesh(car, trimMat, 0.02, 0.03, 8.2, s * 1.31, 0.2, 0);
      for (const bz of [-3.2, 3.2]) {
        addRoundedMesh(car, roofMat, 0.3, 0.22, 1.55, 0.05, 1, s * 1.06, 0.26, bz);
        addBoxMesh(car, trimMat, 0.32, 0.03, 0.08, s * 1.06, 0.16, bz + 0.55);
        addBoxMesh(car, trainCyan, 0.03, 0.035, 0.42, s * 1.285, 0.25, bz);
      }
    }

    // door seams (original centre lines kept)
    for (const s of [-1, 1]) {
      for (const dz of [-3.0, 2.9]) {
        const seam = new THREE.Mesh(new THREE.BoxGeometry(0.02, 2.3, 0.04), roofMat);
        seam.position.set(s * 1.46, 1.95, dz);
        car.add(seam);
      }
    }

    // roof HVAC units with louvres, base frames, pipes, antennae and a sensor dome
    for (const rz of [-2.35, 2.45]) {
      addRoundedMesh(car, roofMat, 1.38, 0.1, 1.72, 0.04, 1, 0, 3.31, rz);
      addRoundedMesh(car, roofMat, 1.18, 0.3, 1.5, 0.09, 2, 0, 3.47, rz);
      for (const s of [-1, 1]) {
        for (let q = 0; q < 4; q++) {
          addBoxMesh(car, roofMat, 0.02, 0.028, 0.92, s * 0.598, 3.39 + q * 0.058, rz);
        }
      }
      for (const ez of [-1, 1]) {
        for (let q = 0; q < 3; q++) {
          addBoxMesh(car, roofMat, 0.82, 0.02, 0.03, 0, 3.39 + q * 0.055, rz + ez * 0.77);
        }
      }
      addBoxMesh(car, trimMat, 0.32, 0.025, 0.44, 0, 3.63, rz + 0.3);
      addBoxMesh(car, roofMat, 0.24, 0.035, 0.18, 0, 3.635, rz - 0.34);
    }
    for (const s of [-1, 1]) {
      addBoxMesh(car, roofMat, 0.055, 0.06, 8.9, s * 0.72, 3.335, 0);
      for (const cz of [-3.4, -0.8, 1.8, 3.9]) {
        addBoxMesh(car, trimMat, 0.11, 0.035, 0.1, s * 0.72, 3.37, cz);
      }
    }
    addBoxMesh(car, trimMat, 0.2, 0.05, 0.32, 0.34, 3.33, 4.05);
    addBoxMesh(car, roofMat, 0.04, 0.5, 0.16, 0.34, 3.6, 4.05);
    addBoxMesh(car, trainCyan, 0.05, 0.04, 0.08, 0.34, 3.87, 4.05);
    addBoxMesh(car, trimMat, 0.18, 0.045, 0.26, -0.3, 3.325, -4.1);
    addBoxMesh(car, roofMat, 0.035, 0.42, 0.14, -0.3, 3.56, -4.1);
    const dome = new THREE.Mesh(domeGeo, roofMat);
    dome.position.set(0.3, 3.4, 3.65);
    dome.scale.y = 0.55;
    car.add(dome);

    // gangway bellows, coupler covers and air hoses between cars
    if (!isHead) {
      addRoundedMesh(car, roofMat, 1.94, 2.16, 0.68, 0.14, 2, 0, 1.92, 5.64);
      for (const rz of [5.42, 5.64, 5.86]) {
        addRoundedMesh(car, roofMat, 2.0, 2.22, 0.06, 0.1, 1, 0, 1.92, rz);
      }
      addRoundedMesh(car, roofMat, 2.16, 2.62, 0.1, 0.12, 1, 0, 1.84, 5.31);
      addRoundedMesh(car, roofMat, 0.52, 0.38, 0.36, 0.1, 1, 0, 0.58, 5.36);
      addBoxMesh(car, trimMat, 0.2, 0.16, 0.24, 0, 0.55, 5.74);
      for (const s of [-1, 1]) {
        addBoxMesh(car, roofMat, 0.05, 0.05, 0.34, s * 0.22, 0.58, 5.46);
      }
    }
    if (!isTail) {
      addRoundedMesh(car, roofMat, 1.94, 2.16, 0.68, 0.14, 2, 0, 1.92, -5.64);
      for (const rz of [-5.42, -5.64, -5.86]) {
        addRoundedMesh(car, roofMat, 2.0, 2.22, 0.06, 0.1, 1, 0, 1.92, rz);
      }
      addRoundedMesh(car, roofMat, 2.16, 2.62, 0.1, 0.12, 1, 0, 1.84, -5.31);
      addRoundedMesh(car, roofMat, 0.52, 0.38, 0.36, 0.1, 1, 0, 0.58, -5.36);
      addBoxMesh(car, trimMat, 0.2, 0.16, 0.24, 0, 0.55, -5.74);
      for (const s of [-1, 1]) {
        addBoxMesh(car, roofMat, 0.05, 0.05, 0.34, s * 0.22, 0.58, -5.46);
      }
    }

    // rounded end caps
    if (isHead) {
      const nose = new THREE.Mesh(noseGeo, bodyMat);
      nose.scale.set(1.45, 1.46, 2.1);
      nose.position.set(0, 1.82, 5.35);
      car.add(nose);
      // nose fairing seam rings
      addRoundedRectTube(car, roofMat, 1.452, 1.462, 0.5, 1.82, 4.72, 0.022, 60);
      addRoundedRectTube(car, trimMat, 1.456, 1.466, 0.5, 1.82, 4.66, 0.01, 60);
      // wraparound windshield strip on the nose
      const windshield = new THREE.Mesh(new THREE.PlaneGeometry(1.65, 0.5), windowMat);
      windshield.position.set(0, 2.35, 7.41);
      windshield.rotation.x = -0.28;
      car.add(windshield);
      const windshieldFrame = new THREE.Group();
      windshieldFrame.position.set(0, 2.35, 7.41);
      windshieldFrame.rotation.x = -0.28;
      car.add(windshieldFrame);
      addBoxMesh(windshieldFrame, trimMat, 1.82, 0.06, 0.055, 0, 0.285, 0.02);
      addBoxMesh(windshieldFrame, trimMat, 1.82, 0.06, 0.055, 0, -0.285, 0.02);
      for (const sx of [-1, 1]) {
        addBoxMesh(windshieldFrame, trimMat, 0.06, 0.62, 0.055, sx * 0.88, 0, 0.02);
      }
      addBoxMesh(windshieldFrame, roofMat, 0.05, 0.58, 0.04, 0, 0, 0.025);
      addBoxMesh(windshieldFrame, roofMat, 0.62, 0.028, 0.03, -0.24, -0.16, 0.06, 0, 0, 0.28);
      addBoxMesh(windshieldFrame, roofMat, 0.08, 0.05, 0.04, 0.1, -0.2, 0.05);
      for (const s of [-1, 1]) {
        // framed headlamp buckets, bezels and daytime running strip
        addRoundedMesh(car, roofMat, 0.36, 0.3, 0.16, 0.09, 1, s * 0.82, 1.22, 7.28);
        const ring = new THREE.Mesh(lampRingGeo, trimMat);
        ring.position.set(s * 0.82, 1.22, 7.39);
        car.add(ring);
        addBoxMesh(car, trainCyan, 0.28, 0.025, 0.035, s * 0.82, 1.06, 7.14);
        const lamp = new THREE.Mesh(lampGeo, headMat);
        lamp.position.set(s * 0.82, 1.22, 7.35);
        car.add(lamp);
        const glow = createGlowSprite(0xcff3ff, 2.6, 0.8);
        glow.position.set(s * 0.82, 1.22, 7.5);
        car.add(glow);
      }
      // lower intake, front coupler cover and hoses
      addRoundedMesh(car, roofMat, 0.84, 0.2, 0.22, 0.06, 1, 0, 0.87, 6.9);
      for (let q = 0; q < 3; q++) {
        addBoxMesh(car, trimMat, 0.64, 0.022, 0.035, 0, 0.8 + q * 0.058, 7.025);
      }
      addBoxMesh(car, roofMat, 0.03, 0.16, 0.05, 0, 0.87, 7.02);
      addRoundedMesh(car, roofMat, 0.5, 0.34, 0.56, 0.1, 1, 0, 0.58, 6.46);
      addBoxMesh(car, trimMat, 0.18, 0.14, 0.22, 0, 0.55, 6.82);
      for (const s of [-1, 1]) {
        addBoxMesh(car, roofMat, 0.05, 0.05, 0.34, s * 0.2, 0.58, 6.55);
      }
    }
    if (isTail) {
      const nose = new THREE.Mesh(noseGeo, bodyMat);
      nose.scale.set(1.45, 1.46, 2.1);
      nose.position.set(0, 1.82, -5.35);
      car.add(nose);
      // rear fairing seam rings
      addRoundedRectTube(car, roofMat, 1.452, 1.462, 0.5, 1.82, -4.72, 0.022, 60);
      addRoundedRectTube(car, trimMat, 1.456, 1.466, 0.5, 1.82, -4.66, 0.01, 60);
      for (const s of [-1, 1]) {
        // framed tail lamp buckets, bezels and red marker strips
        addRoundedMesh(car, roofMat, 0.36, 0.3, 0.16, 0.09, 1, s * 0.84, 1.28, -7.28);
        const ring = new THREE.Mesh(lampRingGeo, trimMat);
        ring.position.set(s * 0.84, 1.28, -7.39);
        car.add(ring);
        addBoxMesh(car, redMat, 0.28, 0.025, 0.035, s * 0.84, 1.1, -7.16);
        const lamp = new THREE.Mesh(lampGeo, redMat);
        lamp.position.set(s * 0.84, 1.28, -7.36);
        car.add(lamp);
        const glow = createGlowSprite(0xff2a3d, 2.3, 0.75);
        glow.position.set(s * 0.84, 1.28, -7.5);
        car.add(glow);
      }
      // rear diffuser, high-mounted red bar, coupler cover and hoses
      addRoundedMesh(car, roofMat, 0.84, 0.2, 0.22, 0.06, 1, 0, 0.84, -6.9);
      for (let q = 0; q < 3; q++) {
        addBoxMesh(car, trimMat, 0.64, 0.022, 0.035, 0, 0.77 + q * 0.058, -7.025);
      }
      addBoxMesh(car, redMat, 0.5, 0.035, 0.04, 0, 2.45, -7.25);
      addRoundedMesh(car, roofMat, 0.5, 0.34, 0.56, 0.1, 1, 0, 0.58, -6.46);
      addBoxMesh(car, trimMat, 0.18, 0.14, 0.22, 0, 0.55, -6.82);
      for (const s of [-1, 1]) {
        addBoxMesh(car, roofMat, 0.05, 0.05, 0.34, s * 0.2, 0.58, -6.55);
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
      // Extend the left end into the L3 facade (x=-33), instead of stopping
      // 2 m short in mid-air. The building wall then forms the bridge portal.
      new THREE.Vector3(-34.6, 8.18, -101.2),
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
  const trimMat = pbr(0x2b3d59, { roughness: 0.3, metalness: 0.83 });
  const conduitMat = pbr(0x0a1320, { roughness: 0.62, metalness: 0.35 });
  const supportMat = pbr(0x131e30, { roughness: 0.55, metalness: 0.45 });
  const warningMat = pbr(0xc9983e, { roughness: 0.55, metalness: 0.2, emissive: 0x4a2c00, emissiveIntensity: 0.35 });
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
  const trimGeos = [];
  const conduitGeos = [];
  const warningGeos = [];
  const supportGeos = [];
  const supportRoundGeos = [];

  for (let i = 0; i < N; i++) {
    const frame = segmentFrame(curve, i / N, (i + 1) / N);
    // floor slab and roof slab
    pushSegmentBox(slabGeos, frame, 0, -0.16, 3.7, 0.3, 0.08);
    pushSegmentBox(slabGeos, frame, 0, 3.08, 3.35, 0.2, 0.08);
    // glazed sides (a little thicker now)
    pushSegmentBox(glassGeos, frame, -1.66, 1.48, 0.072, 2.7, 0.02);
    pushSegmentBox(glassGeos, frame, 1.66, 1.48, 0.072, 2.7, 0.02);

    // floor / roof fascia, bottom chamfer strips and roof coping
    pushSegmentBox(trimGeos, frame, -1.88, -0.2, 0.12, 0.32, 0.05);
    pushSegmentBox(trimGeos, frame, 1.88, -0.2, 0.12, 0.32, 0.05);
    pushSegmentBox(frameGeos, frame, -1.79, -0.36, 0.15, 0.08, 0.05);
    pushSegmentBox(frameGeos, frame, 1.79, -0.36, 0.15, 0.08, 0.05);
    pushSegmentBox(trimGeos, frame, -1.72, 3.07, 0.14, 0.26, 0.05);
    pushSegmentBox(trimGeos, frame, 1.72, 3.07, 0.14, 0.26, 0.05);
    pushSegmentBox(trimGeos, frame, -1.63, 3.2, 0.16, 0.05, 0.05);
    pushSegmentBox(trimGeos, frame, 1.63, 3.2, 0.16, 0.05, 0.05);

    // glazing gaskets and one horizontal transom
    pushSegmentBox(frameGeos, frame, -1.67, 0.1, 0.09, 0.08, 0.05);
    pushSegmentBox(frameGeos, frame, 1.67, 0.1, 0.09, 0.08, 0.05);
    pushSegmentBox(frameGeos, frame, -1.67, 2.84, 0.09, 0.08, 0.05);
    pushSegmentBox(frameGeos, frame, 1.67, 2.84, 0.09, 0.08, 0.05);
    pushSegmentBox(frameGeos, frame, -1.675, 2.56, 0.05, 0.055, 0.05);
    pushSegmentBox(frameGeos, frame, 1.675, 2.56, 0.05, 0.055, 0.05);

    // extra vertical mullions between the structural hoops
    if (i % 2 === 0) {
      for (const s of [-1, 1]) {
        pushBoxPart(frameGeos, frame, s * 1.675, 1.47, 0, 0.075, 2.66, 0.075);
      }
    }

    // handrail posts, mid rails and floor guide strips
    for (const s of [-1, 1]) {
      if (i % 2 === 0) {
        pushBoxPart(frameGeos, frame, s * 1.45, 0.56, 0, 0.055, 1.12, 0.055);
      }
      pushSegmentBox(frameGeos, frame, s * 1.45, 0.64, 0.045, 0.045, 0.05);
    }

    // bottom chord beams and a cable tray under the floor
    for (const s of [-1, 1]) {
      pushSegmentBox(frameGeos, frame, s * 0.95, -0.42, 0.12, 0.24, 0.05);
    }
    pushSegmentBox(conduitGeos, frame, 0, -0.5, 0.46, 0.05, 0.05);
    pushSegmentBox(conduitGeos, frame, -0.24, -0.42, 0.04, 0.16, 0.05);
    pushSegmentBox(conduitGeos, frame, 0.24, -0.42, 0.04, 0.16, 0.05);
    pushSegmentBox(conduitGeos, frame, -0.11, -0.44, 0.08, 0.08, 0.05);
    pushSegmentBox(conduitGeos, frame, 0.11, -0.44, 0.08, 0.08, 0.05);
    if (i % 4 === 0) {
      pushSegmentBox(trimGeos, frame, 0, -0.48, 0.56, 0.04, 0.12);
    }

    // interior ceiling light strips, trough lips and perimeter fixtures
    if (i % 2 === 0) {
      pushSegmentBox(lightGeos, frame, 0, 2.93, 0.44, 0.055, 0.12);
      pushSegmentBox(lightGeos, frame, 0, 0.035, 1.2, 0.025, 0.12);
      pushSegmentBox(frameGeos, frame, -0.3, 2.985, 0.06, 0.085, 0.05);
      pushSegmentBox(frameGeos, frame, 0.3, 2.985, 0.06, 0.085, 0.05);
    }
    if (i % 4 === 0) {
      for (const s of [-1, 1]) {
        pushBoxPart(lightGeos, frame, s * 1.05, 2.94, 0, 0.16, 0.028, frame.len * 0.62);
        pushBoxPart(trimGeos, frame, s * 1.05, 2.972, 0, 0.24, 0.045, frame.len * 0.68);
        pushBoxPart(lightGeos, frame, s * 1.36, 0.03, 0, 0.08, 0.022, frame.len * 0.5);
      }
    }
  }

  // structural hoops every ~5m, with bottom-chord cross ribs and hangers
  const hoopCount = 24;
  for (let i = 0; i <= hoopCount; i++) {
    const f = segmentFrame(curve, Math.max(0, i / hoopCount - 0.003), Math.min(1, i / hoopCount + 0.003));
    pushSegmentBox(frameGeos, f, -1.7, 1.5, 0.16, 2.94, 0.02);
    pushSegmentBox(frameGeos, f, 1.7, 1.5, 0.16, 2.94, 0.02);
    pushSegmentBox(frameGeos, f, 0, 3.05, 3.55, 0.16, 0.02);
    pushSegmentBox(frameGeos, f, 0, -0.02, 3.7, 0.18, 0.02);
    pushBoxPart(frameGeos, f, 0, -0.4, 0, 3.5, 0.08, 0.16);
    for (const s of [-1, 1]) {
      pushBoxPart(frameGeos, f, s * 0.95, -0.29, 0, 0.08, 0.16, 0.12);
    }
  }

  // diagonal bracing in the glazed side bays, outside the glass plane
  for (let b = 0; b < hoopCount; b++) {
    const f = orientedFrame(curve, (b + 0.5) / hoopCount);
    const bayLen = length / hoopCount;
    const zSpan = bayLen - 0.12;
    const ySpan = 2.5;
    const braceLen = Math.hypot(zSpan, ySpan);
    const angle = Math.atan2(zSpan, ySpan) * (b % 2 === 0 ? 1 : -1);
    for (const s of [-1, 1]) {
      pushBoxPart(frameGeos, f, s * 1.735, 1.47, 0, 0.045, braceLen, 0.075, angle, 0, 0);
    }
  }

  // heavy connection collars where the bridge meets the buildings at both ends
  for (const t of [0.006, 0.994]) {
    const f = orientedFrame(curve, t);
    for (const s of [-1, 1]) {
      pushBoxPart(trimGeos, f, s * 1.84, 1.5, 0, 0.22, 2.96, 0.28);
      pushBoxPart(frameGeos, f, s * 1.66, 1.5, 0, 0.12, 2.78, 0.18);
      for (const by of [0.45, 2.55]) {
        pushBoxPart(trimGeos, f, s * 1.99, by, 0, 0.05, 0.12, 0.16);
      }
    }
    pushBoxPart(trimGeos, f, 0, 3.04, 0, 3.94, 0.22, 0.3);
    pushBoxPart(trimGeos, f, 0, -0.08, 0, 3.94, 0.2, 0.32);
    pushBoxPart(frameGeos, f, 0, 2.9, 0, 3.26, 0.12, 0.18);
    for (const s of [-1, 1]) {
      pushBoxPart(trimGeos, f, s * 1.62, 2.88, 0, 0.42, 0.3, 0.22);
    }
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
  addMergedGeometry(root, trimGeos, trimMat, 'skybridge-trim');
  addMergedGeometry(root, conduitGeos, conduitMat, 'skybridge-cables');
  addMergedGeometry(root, warningGeos, warningMat, 'skybridge-warning');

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

    // chamfered shaft wrapper, capital and plinth
    const shell = new RoundedBoxGeometry(1.0, Math.max(1.5, top - 0.6), 1.0, 1, 0.12);
    shell.translate(frame.p.x, top / 2, frame.p.z);
    supportRoundGeos.push(shell);
    const capital = new RoundedBoxGeometry(1.3, 0.55, 1.3, 1, 0.1);
    capital.translate(frame.p.x, top - 0.3, frame.p.z);
    supportRoundGeos.push(capital);
    const plinth = new RoundedBoxGeometry(1.35, 0.36, 1.35, 1, 0.09);
    plinth.translate(frame.p.x, 0.6, frame.p.z);
    supportRoundGeos.push(plinth);

    // base flange, anchor bolts and foot stiffeners
    pushWorldBox(trimGeos, frame.p.x, 0.84, frame.p.z, 1.56, 0.06, 1.56);
    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        pushWorldBox(trimGeos, frame.p.x + bx * 0.6, 0.895, frame.p.z + bz * 0.6, 0.11, 0.09, 0.11);
      }
    }
    for (const s of [-1, 1]) {
      pushBoxPart(trimGeos, frame, s * 0.55, 0.96, 0, 0.1, 0.28, 0.36);
      pushBoxPart(trimGeos, frame, 0, 0.96, s * 0.55, 0.36, 0.28, 0.1);
    }

    // chamfered cap beam, top ribs, end plates and knee braces
    pushRoundedPart(supportRoundGeos, frame, 0, top + 0.06, 0, 4.74, 0.3, 0.98, 0.08, 1);
    for (const rx of [-2.05, 0, 2.05]) {
      pushBoxPart(supportGeos, frame, rx, top + 0.24, 0, 0.1, 0.08, 0.9);
    }
    for (const s of [-1, 1]) {
      pushBoxPart(trimGeos, frame, s * 2.3, top - 0.04, 0, 0.07, 0.36, 0.82);
      for (const bz of [-0.28, 0.28]) {
        pushBoxPart(trimGeos, frame, s * 2.345, top - 0.04, bz, 0.02, 0.08, 0.08);
      }
    }
    for (const s of [-1, 1]) {
      pushBoxPart(trimGeos, frame, s * 0.84, top - 0.55, 0, 1.15, 0.13, 0.2, 0, 0, s * 0.78);
    }

    // stiffener bands, ladder, warning cabinet and a sensor
    for (let by = 2.6; by < top - 1.5; by += 2.8) {
      const band = new RoundedBoxGeometry(1.1, 0.16, 1.1, 1, 0.05);
      band.translate(frame.p.x, by, frame.p.z);
      supportRoundGeos.push(band);
    }
    const ladderTop = top - 1.25;
    const ladderBottom = 1.2;
    if (ladderTop > ladderBottom + 0.6) {
      for (const sz of [-1, 1]) {
        pushBoxPart(trimGeos, frame, -0.64, (ladderBottom + ladderTop) / 2, sz * 0.2, 0.05, ladderTop - ladderBottom, 0.05);
      }
      for (let ly = ladderBottom + 0.25; ly < ladderTop; ly += 0.45) {
        pushBoxPart(trimGeos, frame, -0.64, ly, 0, 0.04, 0.045, 0.42);
      }
      for (const ly of [ladderBottom + 0.1, (ladderBottom + ladderTop) / 2, ladderTop - 0.1]) {
        for (const sz of [-1, 1]) {
          pushBoxPart(conduitGeos, frame, -0.57, ly, sz * 0.2, 0.16, 0.055, 0.055);
        }
      }
    }
    pushBoxPart(conduitGeos, frame, 0.55, 1.95, 0, 0.04, 0.6, 0.56);
    pushBoxPart(warningGeos, frame, 0.61, 1.95, 0, 0.12, 0.42, 0.48);
    for (const wy of [-0.12, 0, 0.12]) {
      pushBoxPart(conduitGeos, frame, 0.68, 1.95 + wy, 0, 0.012, 0.07, 0.48);
    }
    pushBoxPart(lightGeos, frame, 0.7, 2.25, 0.16, 0.02, 0.06, 0.1);
    pushBoxPart(trimGeos, frame, 0.69, 1.8, -0.18, 0.02, 0.16, 0.04);
  }
  addMergedGeometry(root, supportGeos, supportMat, 'skybridge-supports');
  addMergedGeometry(root, supportRoundGeos, supportMat, 'skybridge-supports-chamfer');

  // silhouettes walking inside, with coats, bags and folded umbrellas
  const suitColors = [0x0a101b, 0x111827, 0xc9d8e8, 0x15101f, 0x101820, 0xdbe6f2, 0x171a22];
  const bridgePeople = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const t = 0.42 + i * 0.048 + (i % 2) * 0.012;
    const f = orientedFrame(curve, Math.min(0.92, t));
    const person = new THREE.Group();
    const color = suitColors[i % suitColors.length];
    const pale = color > 0x777777;
    const mat = pbr(color, {
      roughness: pale ? 0.55 : 0.7,
      metalness: pale ? 0.12 : 0.05,
      emissive: pale ? 0x25313e : 0x000000,
      emissiveIntensity: pale ? 0.35 : 0,
    });

    // torso and coat / jacket
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.62, 4, 8), mat);
    torso.position.y = 1.12;
    person.add(torso);
    if (i % 2 === 0) {
      const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.32, 0.5, 7, 1, true), mat);
      coat.position.y = 0.82;
      person.add(coat);
    } else {
      const jacket = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.27, 0.28, 7, 1, true), mat);
      jacket.position.y = 0.98;
      person.add(jacket);
    }
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.235, 0.12, 8, 1, true), mat);
    collar.position.y = 1.56;
    person.add(collar);

    // head with a cap or a hair bun
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), mat);
    head.position.y = 1.66;
    person.add(head);
    if (i % 4 === 0) {
      addBoxMesh(person, mat, 0.27, 0.045, 0.3, 0, 1.785, 0.02);
      addBoxMesh(person, mat, 0.24, 0.03, 0.12, 0, 1.775, 0.18);
    } else if (i % 4 === 2) {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), mat);
      bun.position.set(0, 1.76, -0.12);
      person.add(bun);
    }

    const stride = i % 2 === 0 ? 1 : -1;
    for (const s of [-1, 1]) {
      // legs and shoes (soles sit at y = 0.12, the slab top in person space)
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.55, 3, 6), mat);
      leg.position.set(s * 0.1, 0.47, stride * s * 0.12);
      leg.rotation.x = s * stride * 0.25;
      person.add(leg);
      addBoxMesh(person, mat, 0.16, 0.09, 0.32, s * 0.1, 0.165, 0.06 + stride * s * 0.1);

      // upper arm and a bent forearm with a hand
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.42, 3, 6), mat);
      arm.position.set(s * 0.26, 1.14, 0);
      arm.rotation.z = s * 0.18;
      arm.rotation.x = s * 0.12;
      person.add(arm);
      const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.25, 3, 6), mat);
      forearm.position.set(s * 0.285, 0.86, 0.1);
      forearm.rotation.x = -0.45;
      forearm.rotation.z = s * 0.08;
      person.add(forearm);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), mat);
      hand.position.set(s * 0.285, 0.72, 0.21);
      person.add(hand);
    }

    // backpack, shoulder bag, briefcase or folded umbrella
    if (i % 4 === 1) {
      addBoxMesh(person, mat, 0.32, 0.38, 0.18, 0, 1.15, -0.22);
      addBoxMesh(person, mat, 0.22, 0.06, 0.1, 0, 1.38, -0.2);
    } else if (i % 4 === 2) {
      addBoxMesh(person, mat, 0.14, 0.28, 0.34, -0.32, 0.92, 0.02);
      addBoxMesh(person, mat, 0.03, 0.52, 0.03, -0.28, 1.24, -0.02, 0, 0, -0.25);
    } else if (i % 4 === 3) {
      addBoxMesh(person, mat, 0.34, 0.24, 0.08, 0.32, 0.66, 0.22);
      addBoxMesh(person, mat, 0.18, 0.05, 0.06, 0.32, 0.81, 0.22);
    } else {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.72, 5), mat);
      shaft.position.set(-0.36, 0.78, 0.14);
      person.add(shaft);
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.32, 6), mat);
      canopy.position.set(-0.36, 0.52, 0.14);
      canopy.rotation.z = Math.PI;
      person.add(canopy);
      addBoxMesh(person, mat, 0.06, 0.08, 0.08, -0.36, 1.15, 0.14);
    }

    // origin sits 13 cm below the slab so the soles rest on the deck
    person.position.copy(f.p).addScaledVector(f.up, -0.13).addScaledVector(f.side, (i % 3 - 1) * 0.58);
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

  // overhead gantry that actually hangs the hologram from the bridge roof
  const mount = new THREE.Group();
  mount.name = 'skywalk-sign-mount';
  mount.position.copy(tag.position);
  mount.rotation.y = tag.rotation.y;
  root.add(mount);
  addBoxMesh(mount, trimMat, 5.5, 0.14, 0.18, 0, 1.36, 0);
  addBoxMesh(mount, frameMat, 5.2, 0.1, 0.32, 0, 1.28, 0);
  for (const sx of [-1, 1]) {
    // saddle posts landing on the roof, with foot plates and anchor bolts
    addBoxMesh(mount, frameMat, 0.16, 0.58, 0.16, sx * 2.55, 1.08, 0);
    addBoxMesh(mount, trimMat, 0.4, 0.06, 0.4, sx * 2.55, 0.79, 0);
    for (const bx of [-0.12, 0.12]) {
      addBoxMesh(mount, conduitMat, 0.05, 0.05, 0.05, sx * 2.55 + bx, 0.825, 0);
    }
    addBoxMesh(mount, frameMat, 0.06, 0.7, 0.1, sx * 2.28, 1.08, 0, 0, 0, sx * 0.65);
  }
  // hanger straps and clamp plates holding the top edge of the sign
  for (const hx of [-2.3, -0.85, 0.85, 2.3]) {
    addBoxMesh(mount, frameMat, 0.07, 0.26, 0.07, hx, 1.19, 0);
    addBoxMesh(mount, trimMat, 0.2, 0.06, 0.2, hx, 1.075, 0);
  }
  mergeStaticMeshes(mount, { name: 'skywalk-sign-mount' });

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

function finShape(points) {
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
  return shape;
}

function finGeometry(points) {
  return new THREE.ShapeGeometry(finShape(points), 16);
}

/** Double contour + ribs for a holographic fin, in the fin's own XY plane. */
function finDetailGeometry(points, ribs = []) {
  const shape = finShape(points);
  const loop = shape.getPoints(24).map((p) => new THREE.Vector3(p.x, p.y, 0));
  if (loop.length > 1 && loop[0].distanceToSquared(loop[loop.length - 1]) < 1e-8) loop.pop();
  const outline = new THREE.CatmullRomCurve3(loop, true, 'catmullrom', 0.1);
  const geometries = [new THREE.TubeGeometry(outline, 64, 0.015, 4, true)];
  for (const rib of ribs) {
    const curve = new THREE.CatmullRomCurve3(
      rib.map(([x, y]) => new THREE.Vector3(x, y, 0)),
      false,
      'catmullrom',
      0.25,
    );
    geometries.push(new THREE.TubeGeometry(curve, 24, 0.011, 4, false));
  }
  return mergeGeometries(geometries, false);
}

/** A point on the whale's parametric hull; used for seams, pleats and scanner rings. */
function whaleSurfacePoint(x, angle, scale = 1) {
  const t = clamp((x + 2.85) / 5.2, 0, 1);
  const p = Math.pow(t, 0.64);
  const envelope = Math.pow(Math.max(0, Math.sin(Math.PI * p)), 0.58);
  const radius = 1.22 * envelope * scale;
  const yScale = Math.cos(angle) > 0 ? 0.74 : 0.86;
  return new THREE.Vector3(
    x,
    Math.cos(angle) * radius * yScale - 0.06 * Math.sin(Math.PI * t),
    Math.sin(angle) * radius,
  );
}

function whaleRadiusAt(x) {
  const t = clamp((x + 2.85) / 5.2, 0, 1);
  const p = Math.pow(t, 0.64);
  return 1.22 * Math.pow(Math.max(0, Math.sin(Math.PI * p)), 0.58);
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

  const holoDetailMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0x7fe8ff).multiplyScalar(1.2),
    transparent: true,
    opacity: 0.52,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
    fog: false,
    side: THREE.DoubleSide,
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

  const flukePoints = [
    [1.72, 0.06],
    [2.25, 0.95],
    [2.78, 1.58],
    [2.77, 0.92],
    [3.12, 0.34],
    [2.82, 0.12],
    [2.74, -0.56],
    [2.36, -1.08],
    [1.78, -0.1],
  ];
  const fluke = new THREE.Mesh(finGeometry(flukePoints), holoMaterial);
  fluke.position.set(0.05, 0, 0);
  fluke.renderOrder = 6;
  tail.add(fluke);
  const flukeDetail = new THREE.Mesh(
    finDetailGeometry(flukePoints, [
      [
        [1.8, 0.05],
        [2.3, 0.72],
        [2.78, 1.5],
      ],
      [
        [1.82, -0.05],
        [2.24, -0.5],
        [2.68, -0.82],
      ],
    ]),
    holoDetailMat,
  );
  flukeDetail.position.z = 0.004;
  flukeDetail.renderOrder = 7;
  flukeDetail.castShadow = false;
  fluke.add(flukeDetail);

  // pectoral fins
  const pectoralPoints = [
    [0.0, 0.08],
    [0.2, -0.45],
    [0.82, -0.98],
    [1.02, -1.16],
    [0.72, -0.37],
    [0.32, 0.1],
  ];
  const finGeo = finGeometry(pectoralPoints);
  const fins = [];
  for (const s of [-1, 1]) {
    const fin = new THREE.Mesh(finGeo, holoMaterial);
    fin.position.set(-0.55, -0.72, s * 0.8);
    fin.rotation.y = s * 0.3;
    fin.rotation.x = s * 0.22;
    fin.rotation.z = -0.85;
    fin.renderOrder = 6;
    whale.add(fin);
    const finDetail = new THREE.Mesh(
      finDetailGeometry(pectoralPoints, [
        [
          [0.12, 0.0],
          [0.5, -0.5],
          [0.92, -1.02],
        ],
        [
          [0.2, 0.0],
          [0.42, -0.28],
          [0.66, -0.6],
        ],
      ]),
      holoDetailMat,
    );
    finDetail.position.z = 0.004;
    finDetail.renderOrder = 7;
    finDetail.castShadow = false;
    fin.add(finDetail);
    fins.push(fin);
  }

  // dorsal fin
  const dorsalPoints = [
    [0.0, 0.0],
    [0.12, 0.26],
    [0.34, 0.58],
    [0.46, 0.66],
    [0.42, 0.34],
    [0.4, 0.0],
  ];
  const dorsal = new THREE.Mesh(finGeometry(dorsalPoints), holoMaterial);
  dorsal.position.set(0.5, 0.86, 0);
  dorsal.renderOrder = 6;
  whale.add(dorsal);
  const dorsalDetail = new THREE.Mesh(
    finDetailGeometry(dorsalPoints, [
      [
        [0.04, 0.02],
        [0.2, 0.3],
        [0.42, 0.58],
      ],
    ]),
    holoDetailMat,
  );
  dorsalDetail.position.z = 0.004;
  dorsalDetail.renderOrder = 7;
  dorsalDetail.castShadow = false;
  dorsal.add(dorsalDetail);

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

  // holographic shell detail: belly pleats, extra seams, dorsal ridge plates,
  // scanner rings and eye rims, all merged into one additive mesh
  const detailGeos = [];
  for (const angle of [Math.PI, Math.PI - 0.32, Math.PI + 0.32, Math.PI - 0.62, Math.PI + 0.62]) {
    const pts = [];
    for (let k = 0; k <= 28; k++) {
      const x = -2.35 + (4.3 * k) / 28;
      pts.push(whaleSurfacePoint(x, angle, 1.012));
    }
    const pleatCurve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.2);
    detailGeos.push(new THREE.TubeGeometry(pleatCurve, 48, 0.012, 4, false));
  }
  for (const x of [-2.55, -0.65, 0.2, 0.9, 1.55, 1.95]) {
    const radius = Math.max(0.12, whaleRadiusAt(x) * 1.018);
    const seam = new THREE.TorusGeometry(radius, 0.011, 5, 40);
    seam.rotateY(Math.PI / 2);
    seam.scale(1, 0.82, 1);
    seam.translate(x, 0, 0);
    detailGeos.push(seam);
  }
  for (const x of [-2.15, -1.75, -1.35, -0.95, -0.55, -0.15, 1.2, 1.55, 1.9]) {
    const radius = whaleRadiusAt(x) * 1.012;
    const t = clamp((x + 2.85) / 5.2, 0, 1);
    const topY = radius * 0.74 - 0.06 * Math.sin(Math.PI * t);
    const plate = new THREE.BoxGeometry(0.3, 0.05, 0.42);
    plate.rotateZ(
      Math.atan2(
        whaleSurfacePoint(x + 0.15, 0, 1.012).y - whaleSurfacePoint(x - 0.15, 0, 1.012).y,
        0.3,
      ),
    );
    plate.translate(x, topY + 0.035, 0);
    detailGeos.push(plate);
  }
  for (const x of [-2.45, 1.95]) {
    const radius = whaleRadiusAt(x) * 1.2;
    const scan = new THREE.TorusGeometry(radius, 0.012, 5, 44);
    scan.rotateY(Math.PI / 2);
    scan.scale(1, 0.84, 1);
    scan.translate(x, 0, 0);
    detailGeos.push(scan);
  }
  for (const s of [-1, 1]) {
    const rim = new THREE.TorusGeometry(0.135, 0.016, 5, 18);
    rim.translate(-1.92, 0.15, s * 1.105);
    detailGeos.push(rim);
  }
  const detailMesh = new THREE.Mesh(mergeGeometries(detailGeos, false), holoDetailMat);
  detailMesh.name = 'whale-holo-detail';
  detailMesh.renderOrder = 7;
  detailMesh.castShadow = false;
  detailMesh.receiveShadow = false;
  whale.add(detailMesh);

  // a small holographic telemetry tag floating beside the head of the projection
  const dataTag = new THREE.Mesh(
    new THREE.PlaneGeometry(0.66, 0.227),
    createSignMaterial(createHoloLabelTexture('BIO-SCAN // 08', 'MASS 42T · SIGNAL STABLE'), {
      intensity: 1.25,
      additive: true,
      opacity: 0.82,
      flicker: 0.22,
      scan: 0.3,
      seed: 118,
    }),
  );
  dataTag.position.set(-1.25, 0.62, 1.12);
  dataTag.rotation.y = 0.18;
  dataTag.renderOrder = 8;
  dataTag.layers.set(1);
  dataTag.castShadow = false;
  whale.add(dataTag);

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

  // hull spine, chines, nose seam, vents and side scoops
  addBoxMesh(group, hullMat, 3.4, 0.06, 0.2, -0.05, 0.255, 0);
  for (const s of [-1, 1]) {
    addBoxMesh(group, trimMat, 3.5, 0.05, 0.05, -0.1, 0.08, s * 0.505);
    for (let q = 0; q < 3; q++) {
      addBoxMesh(group, trimMat, 0.26, 0.026, 0.03, 0.7 + q * 0.14, 0.05, s * 0.515);
    }
    addBoxMesh(group, hullMat, 0.42, 0.1, 0.08, -1.45, 0.0, s * 0.52);
    addBoxMesh(group, trimMat, 0.34, 0.02, 0.03, -1.45, 0.045, s * 0.565);
  }
  const noseSeam = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.018, 5, 28), trimMat);
  noseSeam.rotation.y = Math.PI / 2;
  noseSeam.scale.y = 0.76;
  noseSeam.position.x = -2.1;
  group.add(noseSeam);

  // canopy arch frames and a spine tube
  for (const cx of [-1.25, -0.72]) {
    const factor = Math.sqrt(Math.max(0, 1 - Math.pow((cx + 0.95) / 0.462, 2)));
    const zh = 0.28 * 0.82 * factor;
    const yh = 0.28 * 0.7 * factor;
    const pts = [];
    for (let k = 0; k <= 10; k++) {
      const a = -Math.PI / 2 + (Math.PI * k) / 10;
      pts.push(new THREE.Vector3(cx, 0.26 + yh * Math.cos(a), zh * Math.sin(a)));
    }
    addTubeMesh(group, trimMat, pts, 0.018, 5, 14, false);
  }
  {
    const pts = [];
    for (let k = 0; k <= 8; k++) {
      const x = -1.36 + (0.8 * k) / 8;
      const factor = Math.sqrt(Math.max(0, 1 - Math.pow((x + 0.95) / 0.462, 2)));
      pts.push(new THREE.Vector3(x, 0.26 + 0.196 * factor, 0));
    }
    addTubeMesh(group, trimMat, pts, 0.016, 5, 16, false);
  }

  // wings: a thin extruded shell with bevel, chordwise ribs and edge strips
  const wingShape = new THREE.Shape();
  wingShape.moveTo(-1.15, 0.35);
  wingShape.lineTo(-0.35, 3.1);
  wingShape.lineTo(1.85, 2.75);
  wingShape.lineTo(1.25, 0.35);
  wingShape.closePath();
  const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelSegments: 1,
    bevelSize: 0.012,
    bevelThickness: 0.012,
    curveSegments: 1,
  });
  wingGeo.translate(0, 0, -0.03);
  const wingMat = new THREE.MeshStandardMaterial({ color: 0x111d30, roughness: 0.34, metalness: 0.8, side: THREE.DoubleSide });
  for (const s of [1, -1]) {
    const wing = new THREE.Mesh(wingGeo, wingMat);
    wing.rotation.x = Math.PI / 2;
    // the shape's local Y becomes the span (world Z) after the X rotation, so
    // mirror it there; scaling local Z would only mirror the thickness.
    wing.scale.y = s;
    wing.position.y = -0.06;
    group.add(wing);

    // chordwise ribs on the upper skin
    for (const span of [1.0, 1.7, 2.4]) {
      const xl = -1.15 + (span - 0.35) * (0.8 / 2.75);
      const xr = 1.25 + (span - 0.35) * (0.6 / 2.4);
      addBoxMesh(group, trimMat, xr - xl - 0.12, 0.028, 0.055, (xl + xr) / 2, -0.012, s * span);
    }
    // leading / trailing edge strips
    addBoxMesh(group, trimMat, 0.07, 0.035, 2.864, -0.75, -0.012, s * 1.725, 0, s * 0.283, 0);
    addBoxMesh(group, hullMat, 0.05, 0.03, 2.474, 1.55, -0.012, s * 1.55, 0, s * 0.245, 0);

    const strip = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.035, 0.07), accentMat);
    strip.position.set(0.15, -0.008, s * 2.9);
    strip.rotation.y = s * -0.25;
    group.add(strip);

    // wingtip navigation light fixture and glow
    addBoxMesh(group, trimMat, 0.16, 0.05, 0.14, 0.75, 0.0, s * 2.92);
    const nav = createGlowSprite(s > 0 ? 0xff3344 : 0x44ff99, 0.95, 0.8);
    nav.position.set(0.75, 0.03, s * 2.96);
    group.add(nav);
  }

  // vertical fin with thickness, bevel and a leading-edge strip
  const finOutline = new THREE.Shape();
  finOutline.moveTo(1.15, 0.25);
  finOutline.lineTo(1.9, 0.95);
  finOutline.lineTo(2.1, 0.28);
  finOutline.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finOutline, {
    depth: 0.05,
    bevelEnabled: true,
    bevelSegments: 1,
    bevelSize: 0.01,
    bevelThickness: 0.01,
    curveSegments: 1,
  });
  finGeo.translate(0, 0, -0.025);
  const fin = new THREE.Mesh(finGeo, wingMat);
  fin.position.set(0.1, 0.15, 0);
  group.add(fin);
  addBoxMesh(group, trimMat, 1.03, 0.045, 0.06, 1.625, 0.75, 0, 0, 0, 0.75);
  addBoxMesh(group, hullMat, 0.85, 0.07, 0.12, 1.65, 0.36, 0);

  // engine pods: intake rings, discs, cooling louvres, hangers and nozzle rings
  const podGeo = new THREE.CylinderGeometry(0.21, 0.24, 1.65, 12);
  podGeo.rotateZ(Math.PI / 2);
  const nozzleGeo = new THREE.CylinderGeometry(0.16, 0.2, 0.18, 14);
  nozzleGeo.rotateZ(Math.PI / 2);
  const intakeRingGeo = new THREE.TorusGeometry(0.225, 0.022, 6, 18);
  intakeRingGeo.rotateY(Math.PI / 2);
  const nozzleRingGeo = new THREE.TorusGeometry(0.195, 0.024, 6, 18);
  nozzleRingGeo.rotateY(Math.PI / 2);
  const intakeDiscGeo = new THREE.CylinderGeometry(0.18, 0.2, 0.06, 14);
  intakeDiscGeo.rotateZ(Math.PI / 2);
  const glowSprites = [];
  for (const s of [-1, 1]) {
    const pod = new THREE.Mesh(podGeo, trimMat);
    pod.position.set(1.5, -0.07, s * 0.85);
    group.add(pod);
    const nozzle = new THREE.Mesh(nozzleGeo, engineMat);
    nozzle.position.set(2.42, -0.07, s * 0.85);
    group.add(nozzle);
    const intakeRing = new THREE.Mesh(intakeRingGeo, trimMat);
    intakeRing.position.set(0.69, -0.07, s * 0.85);
    group.add(intakeRing);
    const intakeDisc = new THREE.Mesh(intakeDiscGeo, hullMat);
    intakeDisc.position.set(0.665, -0.07, s * 0.85);
    group.add(intakeDisc);
    const nozzleRing = new THREE.Mesh(nozzleRingGeo, trimMat);
    nozzleRing.position.set(2.52, -0.07, s * 0.85);
    group.add(nozzleRing);
    for (let q = 0; q < 3; q++) {
      addBoxMesh(group, trimMat, 0.14, 0.022, 0.16, 1.02 + q * 0.14, 0.145, s * 0.85);
    }
    // hanger fairing from the pod up over the wing
    addBoxMesh(group, trimMat, 0.95, 0.17, 0.2, 1.3, 0.2, s * 0.85);
    addBoxMesh(group, trimMat, 1.0, 0.05, 0.26, 1.3, 0.155, s * 0.85);
    const glow = createGlowSprite(color, 2.7, 0.9);
    glow.position.set(2.75, -0.07, s * 0.85);
    group.add(glow);
    glowSprites.push(glow);
  }

  // landing skids, belly sensor pod, antennae and beacon
  for (const s of [-1, 1]) {
    addBoxMesh(group, trimMat, 1.15, 0.05, 0.07, -0.05, -0.34, s * 0.28);
    addBoxMesh(group, trimMat, 0.22, 0.05, 0.07, -0.63, -0.315, s * 0.28, 0, 0, -0.35);
    addBoxMesh(group, trimMat, 0.22, 0.05, 0.07, 0.53, -0.315, s * 0.28, 0, 0, 0.35);
    for (const sx of [-0.32, 0.22]) {
      addBoxMesh(group, trimMat, 0.05, 0.14, 0.05, sx, -0.285, s * 0.28);
    }
  }
  addBoxMesh(group, hullMat, 0.56, 0.16, 0.3, -0.5, -0.31, 0);
  const sensorLens = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 7), engineMat);
  sensorLens.scale.y = 0.6;
  sensorLens.position.set(-0.5, -0.4, 0);
  group.add(sensorLens);
  addBoxMesh(group, trimMat, 0.22, 0.05, 0.18, 0.9, 0.27, 0);
  addBoxMesh(group, hullMat, 0.04, 0.36, 0.12, 0.9, 0.44, 0);
  addBoxMesh(group, accentMat, 0.05, 0.035, 0.05, 0.9, 0.63, 0);
  const whip = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.42, 5), trimMat);
  whip.position.set(-1.55, 0.45, -0.15);
  whip.rotation.z = 0.18;
  group.add(whip);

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
