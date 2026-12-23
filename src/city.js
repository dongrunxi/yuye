import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  NEON,
  createGlowSprite,
  createRng,
  createSignMaterial,
  getGlowTexture,
  neonMaterial,
  onUpdate,
  pbr,
  setLayer,
} from './core.js';
import {
  PALETTES,
  createBillboardTexture,
  createPavementTexture,
  createShopTexture,
  createStreetSignTexture,
  createVendingTexture,
  createWindowTexture,
  createHoloLabelTexture,
} from './textures.js';

/* ------------------------------------------------------------------ *
 *  Materials shared by every building
 * ------------------------------------------------------------------ */

const FACADE_VARIANTS = 8;
const facadeMats = [];
let roofMat;
let capMat;
let concreteMat;
let darkMetal;
let steelMat;
let backingMat;
let beaconMat;
let streetMetal;
let pavementMat;

const neonCache = new Map();
// Axis-aligned building volumes used by the camera collision pass in main.js.
const COLLISION_BOXES = [];

function getNeon(hex, intensity = 2.2) {
  const key = `${hex}:${intensity}`;
  if (!neonCache.has(key)) neonCache.set(key, neonMaterial(hex, intensity));
  return neonCache.get(key);
}

const billboardCache = new Map();
export function getBillboard(kind, seed) {
  const key = `${kind}:${seed}`;
  if (!billboardCache.has(key)) {
    billboardCache.set(key, createBillboardTexture(kind, seed));
  }
  return billboardCache.get(key);
}

export function initCityMaterials() {
  initMaterials();
}

function initMaterials() {
  if (facadeMats.length) return;
  for (let i = 0; i < FACADE_VARIANTS; i++) {
    const map = createWindowTexture(i);
    const material = new THREE.MeshStandardMaterial({
      map,
      emissiveMap: map,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.86,
      color: new THREE.Color(0x7b89a8),
      roughness: 0.52,
      metalness: 0.35,
      fog: true,
    });
    facadeMats.push(material);
  }
  roofMat = pbr(0x060a14, { roughness: 0.58, metalness: 0.48 });
  capMat = pbr(0x0a1120, { roughness: 0.45, metalness: 0.55 });
  concreteMat = pbr(0x0b1322, { roughness: 0.62, metalness: 0.28 });
  darkMetal = pbr(0x0d1421, { roughness: 0.34, metalness: 0.82 });
  steelMat = pbr(0x1a2537, { roughness: 0.3, metalness: 0.88 });
  backingMat = pbr(0x040811, { roughness: 0.6, metalness: 0.45 });
  beaconMat = neonMaterial(0xff2a3f, 4.5);
  streetMetal = pbr(0x1e2a3d, { roughness: 0.32, metalness: 0.86 });
  pavementMat = pbr(0x101725, { roughness: 0.36, metalness: 0.4, map: createPavementTexture() });
  pavementMat.map.anisotropy = 8;
}

/* ------------------------------------------------------------------ *
 *  Helpers
 * ------------------------------------------------------------------ */

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();

function mesh(geometry, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  return m;
}

function boxAt(w, h, d, material, x = 0, y = 0, z = 0) {
  return mesh(new THREE.BoxGeometry(w, h, d), material, x, y, z);
}

function scaleUV(geometry, su, sv) {
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  }
  uv.needsUpdate = true;
}

/** Assign window-bay / floor counts to each face of a BoxGeometry. */
function setFacadeUV(geometry, w, h, d, bay = 2.55, floor = 3.25, offset = 0) {
  const baysX = Math.max(2, Math.round(w / bay));
  const baysZ = Math.max(2, Math.round(d / bay));
  const floors = Math.max(2, Math.round(h / floor));
  const uv = geometry.attributes.uv;
  const scales = [
    [baysZ / 16, floors / 16],
    [baysZ / 16, floors / 16],
    [1, 1],
    [1, 1],
    [baysX / 16, floors / 16],
    [baysX / 16, floors / 16],
  ];
  for (let face = 0; face < 6; face++) {
    const [su, sv] = scales[face];
    for (let i = 0; i < 4; i++) {
      const k = face * 4 + i;
      const u = uv.getX(k) * su + offset;
      const v = uv.getY(k) * sv + (face === 4 || face === 5 ? offset * 0.37 : 0);
      uv.setXY(k, u, v);
    }
  }
  uv.needsUpdate = true;
}

/* ------------------------------------------------------------------ *
 *  Billboards
 * ------------------------------------------------------------------ */

/**
 * Mount a sign into a building's local frame.
 * local +Z is the "front" facade; rotationY turns it onto a side facade.
 */
export function addBillboard(parent, spec) {
  const {
    kind = 'target',
    seed = 1,
    height = 10,
    width: forcedWidth,
    x = 0,
    y = 10,
    z = 0,
    rotY = 0,
    intensity = 1.85,
    additive,
    backing = true,
    frame = false,
    flicker = 0.16,
    scan = 0.2,
    frameColor,
    opacity = 1,
    renderOrder = 0,
  } = spec;
  const info = getBillboard(kind, seed);
  const palette = PALETTES[(seed + 3) % PALETTES.length];
  const width = forcedWidth ?? height * info.aspect;
  const isAdditive = additive ?? info.additive;
  const material = createSignMaterial(info.texture, {
    intensity,
    additive: isAdditive,
    opacity,
    flicker,
    scan,
    seed: seed * 3.77 + 1.13,
    renderOrder,
  });

  const holder = new THREE.Group();
  holder.name = spec.name ?? `sign-${kind}-${seed}`;
  holder.position.set(x, y, z);
  holder.rotation.y = rotY;
  parent.add(holder);

  if (!isAdditive && backing) {
    const back = boxAt(width + 0.3, height + 0.3, 0.16, backingMat, 0, 0, -0.1);
    back.name = 'sign-backing';
    holder.add(back);
    // small mounting brackets
    if (frame) {
      const lip = boxAt(width + 0.2, 0.12, 0.34, backingMat, 0, -height / 2 - 0.15, -0.02);
      holder.add(lip);
    }
  }

  const plane = mesh(new THREE.PlaneGeometry(width, height), material, 0, 0, 0.035);
  plane.name = 'sign-face';
  plane.renderOrder = renderOrder;
  holder.add(plane);

  if (frame && !isAdditive) {
    const fc = frameColor ?? palette.a;
    const fmat = getNeon(fc, 1.6);
    const t = 0.11;
    holder.add(boxAt(width + 0.44, t, 0.12, fmat, 0, height / 2 + 0.16, 0.03));
    holder.add(boxAt(width + 0.44, t, 0.12, fmat, 0, -height / 2 - 0.16, 0.03));
    holder.add(boxAt(t, height + 0.44, 0.12, fmat, -width / 2 - 0.16, 0, 0.03));
    holder.add(boxAt(t, height + 0.44, 0.12, fmat, width / 2 + 0.16, 0, 0.03));
  }

  return holder;
}

/* ------------------------------------------------------------------ *
 *  Building assembly
 * ------------------------------------------------------------------ */

function addRoofExtras(group, spec, beaconGlow = true) {
  const { w, d, h, roof = 'block' } = spec;
  const capTop = h + 0.34;

  if (roof === 'flat') {
    return;
  }

  const blockW = roof === 'spire' ? w * 0.28 : w * 0.38;
  const blockD = roof === 'spire' ? d * 0.28 : d * 0.38;
  const blockH = roof === 'spire' ? 2.6 : 3.2;
  const block = boxAt(blockW, blockH, blockD, roofMat, 0, capTop + blockH / 2, 0);
  group.add(block);

  if (spec.roofNeon !== false) {
    const nmat = getNeon(spec.neon || NEON.cyan, 1.5);
    group.add(boxAt(blockW + 0.18, 0.1, 0.12, nmat, 0, capTop + blockH, blockD / 2 + 0.06));
  }

  let mastTop = capTop + blockH;
  if (roof === 'antenna' || roof === 'spire') {
    const mastHeight = spec.mastHeight ?? (roof === 'spire' ? 12 + (spec.seed % 7) * 1.7 : 7 + (spec.seed % 5) * 1.6);
    const mast = boxAt(0.18, mastHeight, 0.18, darkMetal, 0, mastTop + mastHeight / 2, 0);
    group.add(mast);
    if (roof === 'spire') {
      const cone = mesh(new THREE.ConeGeometry(0.55, 4.2, 4, 1), darkMetal, 0, mastTop + 2.1, 0);
      cone.rotation.y = Math.PI / 4;
      group.add(cone);
    }
    mastTop += mastHeight;
    const beacon = mesh(new THREE.SphereGeometry(0.17, 8, 8), beaconMat, 0, mastTop + 0.1, 0);
    group.add(beacon);
    if (beaconGlow && spec.glowBeacon) {
      const glow = createGlowSprite(0xff3347, 3.2, 0.7);
      glow.position.set(0, mastTop + 0.1, 0);
      group.add(glow);
    }
  }
}

function addEdgeNeon(group, spec, colors = {}) {
  const { w, d, h } = spec;
  const mainColor = colors.main ?? spec.neon ?? NEON.cyan;
  const accentColor = colors.accent ?? spec.accent ?? NEON.pink;
  const side = sideOf(spec);
  const mat = getNeon(mainColor, 2.0);
  const accent = getNeon(accentColor, 1.8);

  // front face edge bars
  group.add(boxAt(0.2, h * 0.82, 0.13, mat, -w * 0.42, h * 0.5, d / 2 + 0.08));
  group.add(boxAt(0.2, h * 0.55, 0.13, accent, w * 0.42, h * 0.36, d / 2 + 0.08));

  // street-facing corner
  group.add(boxAt(0.13, h * 0.88, 0.2, mat, side * (w / 2 + 0.07), h * 0.5, d * 0.38));

  // roof-line bar
  group.add(boxAt(w * 0.6, 0.13, 0.16, accent, 0, h - 0.65, d / 2 + 0.09));
}

function sideOf(spec) {
  return spec.side ?? (spec.x < 0 ? 1 : -1);
}

/**
 * Create a building block and add it to parent.
 * Groups are positioned at world (x, baseY, z) with local origin at their base centre.
 */
export function createBuilding(parent, spec) {
  const {
    x, z, w, d, h, baseY = 0, facade = 0, bay = 2.55, floor = 3.25,
    uvOffset = 0, neon = NEON.cyan, accent = NEON.pink, plinth = true, cap = true,
  } = spec;
  const group = new THREE.Group();
  group.position.set(x, baseY, z);
  parent.add(group);

  COLLISION_BOXES.push({
    minX: x - w / 2 - 1.1,
    maxX: x + w / 2 + 1.1,
    minZ: z - d / 2 - 1.1,
    maxZ: z + d / 2 + 1.1,
    top: baseY + h + 8.5,
  });

  const geo = new THREE.BoxGeometry(w, h, d);
  setFacadeUV(geo, w, h, d, bay, floor, uvOffset % 1);
  const facadeMat = facadeMats[Math.abs(facade) % FACADE_VARIANTS];
  const body = mesh(geo, facadeMat, 0, h / 2, 0);
  body.name = 'building-body';
  group.add(body);

  if (cap) {
    const capMesh = boxAt(w + 0.42, 0.34, d + 0.42, capMat, 0, h + 0.17, 0);
    capMesh.name = 'roof-cap';
    group.add(capMesh);
  }
  if (plinth) {
    const plinthMesh = boxAt(w + 0.5, 0.72, d + 0.5, capMat, 0, 0.36, 0);
    plinthMesh.name = 'plinth';
    group.add(plinthMesh);
  }

  if (spec.roof !== 'flat') {
    addRoofExtras(group, { ...spec, neon, w, d, h });
  }

  if (spec.trim !== false && baseY === 0) {
    addEdgeNeon(group, { ...spec, neon, accent }, spec.trimColors);
  }

  return group;
}

/* ------------------------------------------------------------------ *
 *  Shopfronts
 * ------------------------------------------------------------------ */

function addShopfronts(group, spec, baseSeed) {
  const isLeft = spec.x < 0;
  const sideX = isLeft ? spec.w / 2 + 0.11 : -spec.w / 2 - 0.11;
  const rotY = isLeft ? Math.PI / 2 : -Math.PI / 2;
  const outward = isLeft ? 1 : -1;
  const shopH = Math.min(5.2, (spec.d - 1.5) / 4);
  const shopW = shopH * 2;
  const gap = 0.55;
  const centerOffset = (shopW + gap) / 2;

  for (let i = 0; i < 2; i++) {
    const sign = i === 0 ? -1 : 1;
    const z = sign * centerOffset;
    const seed = baseSeed + i * 3;
    const info = createShopTexture(seed);
    const palette = PALETTES[seed % PALETTES.length];
    const mat = new THREE.MeshBasicMaterial({
      map: info.texture,
      color: new THREE.Color(0.95, 0.95, 0.95),
      toneMapped: false,
      side: THREE.DoubleSide,
      fog: true,
    });
    const plan = mesh(new THREE.PlaneGeometry(shopW, shopH), mat, sideX, 0.18 + shopH / 2, z);
    plan.name = `shopfront-${seed}`;
    plan.rotation.y = rotY;
    group.add(plan);

    // awning slab + lip light
    const awningY = 0.18 + shopH + 0.16;
    const awning = boxAt(0.98, 0.13, shopW + 0.1, darkMetal, sideX + outward * 0.42, awningY, z);
    awning.name = 'shop-awning';
    group.add(awning);
    const lipMat = getNeon(i === 0 ? palette.a : palette.b, 1.8);
    const lip = boxAt(0.08, 0.06, shopW * 0.9, lipMat, sideX + outward * 0.92, awningY - 0.1, z);
    lip.name = 'shop-awning-light';
    group.add(lip);

    // a small light pool spilling onto the pavement
    if (i === 0) {
      const glow = mesh(
        new THREE.PlaneGeometry(5.2, shopW * 2.15),
        new THREE.MeshBasicMaterial({
          map: getGlowTexture(),
          color: new THREE.Color(palette.a),
          transparent: true,
          opacity: 0.22,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          toneMapped: false,
          side: THREE.DoubleSide,
        }),
        sideX + outward * 2.6,
        0.186,
        0,
      );
      glow.rotation.x = -Math.PI / 2;
      glow.name = 'shop-light-pool';
      glow.layers.set(1);
      glow.userData.noBounds = true;
      group.add(glow);
    }
  }
}

/* ------------------------------------------------------------------ *
 *  Primary composition (hand placed to echo the reference frame)
 * ------------------------------------------------------------------ */

const PRIMARY = [
  { id: 'L0', x: -41.5, z: -4, w: 29, d: 20, h: 38, facade: 4, neon: NEON.cyan, accent: NEON.pink, roof: 'spire', seed: 3, mastHeight: 9 },
  { id: 'L1', x: -51, z: -20, w: 32, d: 22, h: 42, facade: 6, neon: NEON.pink, accent: NEON.cyan, roof: 'block', seed: 5 },
  { id: 'L2', x: -50, z: -53, w: 30, d: 26, h: 66, facade: 2, neon: NEON.cyan, accent: NEON.violet, roof: 'antenna', seed: 7, mastHeight: 16 },
  { id: 'L3', x: -48, z: -91, w: 30, d: 28, h: 48, facade: 3, neon: NEON.cyan, accent: NEON.pink, roof: 'block', seed: 9 },
  { id: 'L4', x: -41, z: -128, w: 30, d: 26, h: 80, facade: 1, neon: NEON.violet, accent: NEON.cyan, roof: 'spire', seed: 11, mastHeight: 18 },
  { id: 'L5', x: -38, z: -166, w: 28, d: 28, h: 58, facade: 5, neon: NEON.pink, accent: NEON.cyan, roof: 'antenna', seed: 13, mastHeight: 14 },
  { id: 'L6', x: -36, z: -202, w: 26, d: 30, h: 72, facade: 0, neon: NEON.cyan, accent: NEON.pink, roof: 'block', seed: 15 },
  { id: 'R0', x: 47, z: -2, w: 30, d: 20, h: 42, facade: 2, neon: NEON.pink, accent: NEON.cyan, roof: 'spire', seed: 4, mastHeight: 11 },
  { id: 'R1', x: 40, z: -25, w: 28, d: 24, h: 50, facade: 0, neon: NEON.cyan, accent: NEON.pink, roof: 'block', seed: 6 },
  { id: 'R2', x: 42, z: -57, w: 30, d: 26, h: 74, facade: 6, neon: NEON.cyan, accent: NEON.pink, roof: 'antenna', seed: 8, mastHeight: 17 },
  { id: 'R3', x: 42, z: -89, w: 30, d: 26, h: 58, facade: 3, neon: NEON.pink, accent: NEON.cyan, roof: 'block', seed: 10 },
  { id: 'R4', x: 50, z: -120, w: 30, d: 30, h: 86, facade: 1, neon: NEON.violet, accent: NEON.cyan, roof: 'spire', seed: 12, mastHeight: 20 },
  { id: 'R5', x: 41, z: -156, w: 28, d: 28, h: 66, facade: 4, neon: NEON.pink, accent: NEON.cyan, roof: 'antenna', seed: 14, mastHeight: 15 },
  { id: 'R6', x: 36, z: -192, w: 28, d: 30, h: 76, facade: 2, neon: NEON.cyan, accent: NEON.pink, roof: 'spire', seed: 16, mastHeight: 18 },
];

export const PRIMARY_BUILDINGS = PRIMARY;

function signSpec(kind, seed, height, x, y, z, rotY, extra = {}) {
  return { kind, seed, height, x, y, z, rotY, ...extra };
}

function dressPrimary(group, b) {
  const seed = b.seed;
  const sx = b.x < 0 ? b.w / 2 + 0.14 : -b.w / 2 - 0.14;
  const sideRot = b.x < 0 ? Math.PI / 2 : -Math.PI / 2;
  const fz = b.d / 2 + 0.14;
  const add = (spec) => addBillboard(group, spec);

  addShopfronts(group, b, seed * 10 + 1);

  switch (b.id) {
    case 'L0': {
      add(signSpec('target', seed + 21, 10, sx, 27.2, 2.0, sideRot, { frame: true, frameColor: NEON.cyan }));
      add(signSpec('vertical', seed + 22, 13, sx, 14.2, -5.7, sideRot));
      add(signSpec('glyphTile', seed + 23, 5.2, sx, 34.6, 4.4, sideRot));
      add(signSpec('wide', seed + 24, 3.6, -8, 33.2, fz + 0.25, 0, { intensity: 1.65 }));
      add(signSpec('glyph', seed + 25, 8, sx, 31.5, -3.8, sideRot, { intensity: 2.0, additive: true }));
      break;
    }
    case 'L1': {
      add(signSpec('diamond', seed + 20, 10.5, sx, 33.5, 0.5, sideRot, { frame: true, frameColor: NEON.pink }));
      add(signSpec('wide', seed + 22, 4.6, sx, 24.2, -2.2, sideRot));
      add(signSpec('glyphVertical', seed + 24, 12, sx, 14.2, 7.0, sideRot, { additive: true, intensity: 2.0 }));
      add(signSpec('wide', seed + 26, 4.0, 2, 38.5, fz + 0.1, 0));
      break;
    }
    case 'L2': {
      add(signSpec('target', seed + 20, 14, sx, 47.5, 2.0, sideRot, { frame: true, frameColor: NEON.cyan }));
      add(signSpec('vertical', seed + 22, 20, sx, 25.5, -0.8, sideRot));
      add(signSpec('glyphTile', seed + 24, 7.8, sx, 60.5, 3.4, sideRot));
      add(signSpec('wide', seed + 26, 5.2, 1, 53.5, fz + 0.12, 0, { intensity: 1.8 }));
      add(signSpec('glyph', seed + 27, 9, 7.5, 33.5, fz + 0.4, 0, { additive: true }));
      break;
    }
    case 'L3': {
      add(signSpec('diamond', seed + 20, 12.5, sx, 33.5, 0.5, sideRot, { frame: true, frameColor: NEON.cyan }));
      add(signSpec('wide', seed + 22, 4.7, sx, 22.4, -2.0, sideRot));
      add(signSpec('glyphTile', seed + 24, 6.0, sx, 44.0, 2.4, sideRot));
      add(signSpec('wide', seed + 26, 4.2, -5, 40.5, fz + 0.1, 0));
      break;
    }
    case 'L4': {
      add(signSpec('verticalNeon', seed + 20, 22, sx, 54, 0, sideRot, { additive: true, intensity: 2.1 }));
      add(signSpec('target', seed + 22, 12, sx, 29, 0, sideRot, { frame: true }));
      add(signSpec('wide', seed + 24, 5.4, 1, 70, fz + 0.12, 0));
      add(signSpec('glyphTile', seed + 26, 7.0, 8, 50, fz + 0.16, 0));
      break;
    }
    case 'L5': {
      add(signSpec('target', seed + 20, 10.5, sx, 39, 0, sideRot));
      add(signSpec('vertical', seed + 22, 16, sx, 21, 0, sideRot));
      add(signSpec('glyphVertical', seed + 24, 13, sx, 44, 4.2, sideRot, { additive: true }));
      add(signSpec('wide', seed + 26, 4.2, -2, 51.5, fz + 0.1, 0));
      break;
    }
    case 'L6': {
      add(signSpec('diamond', seed + 20, 10.5, sx, 51, 0, sideRot));
      add(signSpec('verticalNeon', seed + 22, 17, sx, 31, 0, sideRot, { additive: true }));
      add(signSpec('wide', seed + 24, 5.0, 0, 63, fz + 0.12, 0));
      break;
    }
    case 'R0': {
      add(signSpec('vertical', seed + 21, 17, sx, 26.8, 0.4, sideRot, { frame: true, frameColor: NEON.pink }));
      add(signSpec('glyphTile', seed + 23, 5.5, sx, 38.4, -2.6, sideRot));
      add(signSpec('wide', seed + 25, 4.2, sx, 15.1, 1.2, sideRot, { intensity: 1.75 }));
      add(signSpec('target', seed + 27, 8.8, -1.5, 30.5, fz + 0.12, 0));
      break;
    }
    case 'R1': {
      add(signSpec('target', seed + 20, 13, sx, 35.5, 0.5, sideRot, { frame: true, frameColor: NEON.cyan }));
      add(signSpec('vertical', seed + 22, 16, sx, 15.6, -0.5, sideRot));
      add(signSpec('glyphTile', seed + 24, 6.2, sx, 45.2, 1.2, sideRot));
      add(signSpec('stripes', seed + 26, 8.5, 2.5, 36.5, fz + 0.12, 0));
      break;
    }
    case 'R2': {
      add(signSpec('verticalNeon', seed + 20, 25, sx, 46, -0.5, sideRot, { additive: true, intensity: 2.15 }));
      add(signSpec('target', seed + 22, 13, sx, 17.5, 0.5, sideRot, { frame: true, frameColor: NEON.pink }));
      add(signSpec('glyphTile', seed + 24, 8.5, sx, 65.8, 0.8, sideRot));
      add(signSpec('glyph', seed + 26, 10, 5.5, 61, fz + 0.3, 0, { additive: true }));
      add(signSpec('vertical', seed + 28, 19, 8.5, 48, fz + 0.15, 0));
      break;
    }
    case 'R3': {
      add(signSpec('wide', seed + 20, 5.8, sx, 39.5, 0, sideRot, { frame: true, frameColor: NEON.cyan }));
      add(signSpec('vertical', seed + 22, 20, sx, 19, -0.4, sideRot));
      add(signSpec('target', seed + 24, 9.5, sx, 49.2, 0.4, sideRot));
      add(signSpec('glyphVertical', seed + 26, 14, sx, 21, 7.2, sideRot, { additive: true }));
      add(signSpec('wide', seed + 28, 4.6, 0, 51, fz + 0.12, 0));
      break;
    }
    case 'R4': {
      add(signSpec('vertical', seed + 20, 25, sx, 53, 0, sideRot, { frame: true, frameColor: NEON.violet }));
      add(signSpec('target', seed + 22, 13, sx, 28, 0.5, sideRot));
      add(signSpec('glyphTile', seed + 24, 8, sx, 73, 2, sideRot));
      add(signSpec('wide', seed + 26, 5.4, 0, 59, fz + 0.12, 0));
      add(signSpec('glyph', seed + 28, 12, 0, 34, fz + 0.35, 0, { additive: true }));
      break;
    }
    case 'R5': {
      add(signSpec('verticalNeon', seed + 20, 22, sx, 42, 0, sideRot, { additive: true, intensity: 2.05 }));
      add(signSpec('stripes', seed + 22, 11, sx, 22.5, 0, sideRot));
      add(signSpec('target', seed + 24, 10.5, sx, 59, 0, sideRot));
      add(signSpec('wide', seed + 26, 4.4, 0, 55, fz + 0.12, 0));
      break;
    }
    case 'R6': {
      add(signSpec('wide', seed + 20, 5.5, sx, 48, 0, sideRot, { frame: true, frameColor: NEON.pink }));
      add(signSpec('target', seed + 22, 13, sx, 28, 0, sideRot));
      add(signSpec('verticalNeon', seed + 24, 19, sx, 62, 0, sideRot, { additive: true }));
      add(signSpec('glyph', seed + 26, 11, 0, 66, fz + 0.3, 0, { additive: true }));
      break;
    }
    default:
      break;
  }
}

/* ------------------------------------------------------------------ *
 *  Reusable asset factories (shared with the admin Asset Lab)
 * ------------------------------------------------------------------ */

/** Build one of the hand-composed street buildings into `parent`. */
export function buildPrimaryInto(parent, spec) {
  const group = createBuilding(parent, { ...spec, uvOffset: (spec.seed % 7) * 0.11 });
  dressPrimary(group, spec);
  return group;
}

/**
 * Standalone primary building for the Asset Lab. The returned wrapper holds the
 * exact same building, signs, shopfronts and roof that appear in the main scene.
 */
export function createPrimaryBuildingAsset(id) {
  initMaterials();
  const spec = PRIMARY.find((item) => item.id === id);
  if (!spec) throw new Error(`Unknown primary building: ${id}`);
  const root = new THREE.Group();
  root.name = `asset-building-${id}`;
  buildPrimaryInto(root, spec);
  return root;
}

/**
 * A two-shop street facade, built from the same shopfront routine used by the
 * main street buildings.
 */
export function createShopfrontAsset(seed = 31) {
  initMaterials();
  const root = new THREE.Group();
  root.name = 'asset-shopfront';
  const spec = {
    id: 'SHOP', x: -1, z: 0, w: 6, d: 20, h: 7.6,
    facade: seed % FACADE_VARIANTS, neon: NEON.cyan, accent: NEON.pink,
    roof: 'flat', seed, trim: false, plinth: false,
  };
  const row = createBuilding(root, { ...spec, uvOffset: (seed % 7) * 0.11 });
  addShopfronts(row, spec, seed * 10 + 1);
  root.rotation.y = -Math.PI / 2;
  return root;
}

/* ------------------------------------------------------------------ *
 *  Main tower – stacked tiers with the landmark signage
 * ------------------------------------------------------------------ */

export function buildMainTower(parent) {
  const cx = 18;
  const cz = -139;
  const tiers = [
    { key: 'base', x: cx, z: cz, w: 34, d: 26, h: 52, baseY: 0, facade: 5, neon: NEON.cyan, accent: NEON.pink, roof: 'flat', seed: 101, plinth: true, trim: false },
    { key: 'mid', x: cx, z: cz - 1, w: 24, d: 20, h: 34, baseY: 52.34, facade: 0, neon: NEON.cyan, accent: NEON.pink, roof: 'flat', seed: 102, plinth: false, trim: false },
    { key: 'top', x: cx, z: cz - 2, w: 13, d: 14, h: 22, baseY: 86.68, facade: 2, neon: NEON.cyan, accent: NEON.pink, roof: 'antenna', seed: 103, plinth: false, trim: false, mastHeight: 13, roofNeon: false, glowBeacon: true },
  ];
  const groups = {};
  for (const tier of tiers) {
    groups[tier.key] = createBuilding(parent, tier);
  }

  const base = groups.base;
  const mid = groups.mid;
  const top = groups.top;

  // huge front-facing display wall
  addBillboard(base, signSpec('diamond', 301, 13.2, -9.2, 14.2, 13.16, 0, { frame: true, frameColor: NEON.cyan }));
  addBillboard(base, signSpec('glyphTile', 302, 8.5, -9.0, 45.4, 13.16, 0));
  addBillboard(base, signSpec('vertical', 303, 17.5, -8.9, 30.5, 13.2, 0));
  addBillboard(base, signSpec('target', 304, 15.2, 8.9, 40.8, 13.16, 0, { frame: true, frameColor: NEON.pink }));
  addBillboard(base, signSpec('data', 305, 11.4, 8.9, 25.8, 13.16, 0));
  addBillboard(base, signSpec('wide', 306, 5.6, 8.8, 14.2, 13.22, 0));

  // street-facing side
  addBillboard(base, signSpec('verticalNeon', 311, 22, -17.14, 35, -1.5, Math.PI / 2, { additive: true, intensity: 2.2 }));
  addBillboard(base, signSpec('target', 312, 12, -17.14, 14.5, 5.4, Math.PI / 2, { frame: true }));
  addBillboard(base, signSpec('glyphTile', 314, 7.0, -17.14, 17.8, -7.6, Math.PI / 2));
  addBillboard(base, signSpec('wide', 313, 4.6, -17.14, 47.8, -5.2, Math.PI / 2));

  // mid tier
  addBillboard(mid, signSpec('vertical', 321, 19, -5.4, 19, 10.26, 0, { frame: true, frameColor: NEON.cyan }));
  addBillboard(mid, signSpec('target', 322, 10.0, 6.6, 25.5, 10.22, 0));
  addBillboard(mid, signSpec('data', 323, 8.5, 6.6, 12.6, 10.22, 0));
  addBillboard(mid, signSpec('glyphVertical', 324, 17, -12.14, 18, 1.6, Math.PI / 2, { additive: true, intensity: 2.1 }));
  addBillboard(mid, signSpec('verticalNeon', 325, 17, 12.14, 18.5, 1.6, -Math.PI / 2, { additive: true }));

  // top tier / crown
  addBillboard(top, signSpec('verticalNeon', 331, 15.5, 0, 12.0, 7.25, 0, { additive: true, intensity: 2.3 }));
  addBillboard(top, signSpec('glyphVertical', 332, 14.5, -6.64, 11.8, 0, Math.PI / 2, { additive: true, intensity: 2.05 }));
  addBillboard(top, signSpec('vertical', 333, 15, 6.64, 12, 0, -Math.PI / 2));

  // structural neon ribs
  const cyan = getNeon(NEON.cyan, 2.5);
  const pink = getNeon(NEON.pink, 2.2);
  const violet = getNeon(NEON.violet, 2.0);

  // base ribs
  for (const [x, z] of [
    [-16.85, 13.12],
    [16.85, 13.12],
    [-17.14, 11.4],
    [-17.14, -11.4],
  ]) {
    base.add(boxAt(0.26, 46, 0.2, cyan, x, 28, z));
  }
  base.add(boxAt(32, 0.22, 0.18, cyan, 0, 50.8, 13.14));
  base.add(boxAt(0.18, 46, 0.24, cyan, -17.12, 28, 0));
  base.add(boxAt(0.16, 24, 0.22, pink, 16.95, 32, 12.5));
  base.add(boxAt(0.14, 36, 0.2, pink, 0.1, 28, 13.15));

  // mid ribs
  for (const [x, z] of [
    [-11.85, 10.28],
    [11.85, 10.28],
    [-12.14, 8.2],
    [-12.14, -8.2],
  ]) {
    mid.add(boxAt(0.22, 31, 0.18, cyan, x, 18, z));
  }
  mid.add(boxAt(22.5, 0.2, 0.16, pink, 0, 32.6, 10.28));
  mid.add(boxAt(0.16, 30, 0.2, violet, -12.12, 18, 0));

  // top ribs
  for (const [x, z] of [
    [-6.25, 7.28],
    [6.25, 7.28],
    [-6.64, 5.8],
    [-6.64, -5.8],
  ]) {
    top.add(boxAt(0.18, 21, 0.16, cyan, x, 12, z));
  }
  top.add(boxAt(11.8, 0.18, 0.15, pink, 0, 21.2, 7.28));

  // height beacons & halo glow
  const halo = createGlowSprite(0x2bd4ff, 52, 0.08);
  halo.position.set(cx, 102, cz - 2);
  parent.add(halo);
  const haloPink = createGlowSprite(0xff3fc8, 42, 0.065);
  haloPink.position.set(cx + 14, 32, cz + 13);
  parent.add(haloPink);

  return { groups, x: cx, z: cz };
}

/* ------------------------------------------------------------------ *
 *  Background city blocks
 * ------------------------------------------------------------------ */

function randomBillboardOnBuilding(group, spec, rng, seed, style = 'back') {
  const { w, d, h } = spec;
  const kinds = ['target', 'diamond', 'vertical', 'wide', 'stripes', 'data', 'glyphTile', 'glyph'];
  const side = sideOf(spec);
  const count = style === 'far' ? (rng.chance(0.45) ? 1 : 0) : rng.chance(0.65) ? 2 : rng.chance(0.5) ? 1 : 0;

  const place = (face, index) => {
    let kind = rng.pick(kinds);
    const info = getBillboard(kind, seed + 900);
    const additive = info.additive;
    let maxH;
    let height;
    let x;
    let y;
    let z;
    let rotY;
    if (face === 'front') {
      const maxW = w * 0.58;
      maxH = Math.min(h * 0.26, maxW / info.aspect, 14);
      if (maxH < 4.5) return;
      height = rng.range(4.5, Math.max(4.6, maxH));
      x = rng.range(-w * 0.25, w * 0.25);
      y = rng.range(Math.max(height / 2 + 8, h * 0.52), Math.max(height / 2 + 9, h - height / 2 - 3.5));
      z = d / 2 + 0.16;
      rotY = 0;
    } else {
      const maxW = d * 0.58;
      maxH = Math.min(h * 0.27, maxW / info.aspect, 15);
      if (maxH < 4.5) return;
      height = rng.range(4.5, Math.max(4.6, maxH));
      x = side * (w / 2 + 0.16);
      y = rng.range(Math.max(height / 2 + 8, h * 0.5), Math.max(height / 2 + 9, h - height / 2 - 3.5));
      z = rng.range(-d * 0.22, d * 0.22);
      rotY = side * Math.PI / 2;
    }
    addBillboard(group, {
      kind: kind === 'glyph' && !info.additive ? 'diamond' : kind,
      seed: seed + 900 + index * 17,
      height,
      x,
      y,
      z,
      rotY,
      additive,
      intensity: style === 'far' ? 1.8 : 1.7,
      frame: style !== 'far' && index === 0 && rng.chance(0.35),
      backing: style !== 'far',
      flicker: 0.15,
    });
  };

  if (count >= 1) place('front', 0);
  if (count >= 2) place('side', 1);
}

function buildBackground(parent) {
  const rng = createRng(20881223);
  const specs = [];

  // left & right second row – close enough to read as "more city"
  const leftBack = [
    [-83, -18, 34, 28, 96], [-104, -10, 28, 28, 128], [-81, -54, 32, 28, 84],
    [-107, -48, 30, 28, 112], [-83, -91, 34, 30, 102], [-103, -128, 30, 28, 122],
    [-79, -137, 30, 26, 86], [-92, -170, 36, 30, 118], [-103, -210, 34, 30, 132],
    [-70, -228, 30, 28, 94], [-128, -84, 32, 30, 140],
  ];
  const rightBack = [
    [86, -18, 34, 30, 102], [106, -38, 32, 28, 122], [85, -56, 32, 28, 90],
    [110, -88, 32, 30, 132], [84, -106, 32, 28, 104], [111, -140, 34, 30, 126],
    [84, -155, 34, 30, 112], [86, -196, 32, 28, 124], [112, -214, 38, 32, 140],
    [66, -226, 30, 28, 90], [129, -24, 30, 28, 136],
  ];

  let seed = 400;
  for (const [x, z, w, d, h] of [...leftBack, ...rightBack]) {
    specs.push({ x, z, w, d, h, seed: seed++, facade: rng.int(0, 7), roof: rng.pick(['antenna', 'spire', 'block', 'block']), neon: rng.pick([NEON.cyan, NEON.pink, NEON.violet, NEON.blue]), accent: rng.pick([NEON.pink, NEON.cyan, NEON.amber]), trim: rng.chance(0.72), style: 'back' });
  }

  // distant skyline rows
  const rows = [
    { z: -238, count: 15, x0: -152, x1: 152, hMin: 46, hMax: 112, style: 'far' },
    { z: -274, count: 15, x0: -170, x1: 170, hMin: 52, hMax: 118, style: 'far' },
    { z: -314, count: 13, x0: -185, x1: 185, hMin: 58, hMax: 132, style: 'far' },
    { z: -358, count: 11, x0: -200, x1: 200, hMin: 60, hMax: 140, style: 'far' },
  ];
  for (const row of rows) {
    for (let i = 0; i < row.count; i++) {
      const t = row.count === 1 ? 0.5 : i / (row.count - 1);
      const x = row.x0 + (row.x1 - row.x0) * t + rng.range(-8, 8);
      const w = rng.range(20, 34);
      const d = rng.range(20, 30);
      // Leave a lower "valley" of skyline behind the street so the whale can breathe.
      const centreDip = 1.0 - 0.4 * Math.exp(-Math.pow(x / 88, 2));
      const h = rng.range(row.hMin, row.hMax) * centreDip * (0.94 + 0.16 * Math.cos(x * 0.02));
      specs.push({
        x, z: row.z + rng.range(-16, 16), w, d, h, seed: seed++, facade: rng.int(0, 7),
        roof: rng.chance(0.62) ? rng.pick(['antenna', 'spire']) : 'block',
        neon: rng.pick([NEON.cyan, NEON.pink, NEON.violet, NEON.amber, NEON.blue]),
        accent: rng.pick([NEON.pink, NEON.cyan, NEON.amber]),
        trim: rng.chance(0.3), style: 'far', mastHeight: rng.range(8, 18),
      });
    }
  }

  const groups = [];
  for (const spec of specs) {
    const group = createBuilding(parent, {
      ...spec,
      baseY: 0,
      plinth: spec.style !== 'far',
      trim: spec.trim && spec.style !== 'far',
      cap: true,
    });
    // correct signage needs the actual style and spec
    const signSeed = spec.seed * 13 + 5;
    if (spec.style === 'far') {
      if (rng.chance(0.35)) {
        const kinds = ['target', 'diamond', 'vertical', 'wide', 'glyphTile', 'glyphVertical'];
        const kind = rng.pick(kinds);
        const info = getBillboard(kind, signSeed);
        const height = Math.min(spec.h * 0.24, (spec.w * 0.55) / info.aspect, 15);
        if (height > 5) {
          const extra = kind === 'vertical' || kind === 'glyphVertical' ? 1.1 : 1.0;
          const yBase = rng.range(Math.max(height / 2 + 12, spec.h * 0.6), Math.max(height / 2 + 13, spec.h - height / 2 - 3));
          addBillboard(group, {
            kind,
            seed: signSeed,
            height: height * extra,
            x: rng.range(-spec.w * 0.2, spec.w * 0.2),
            y: yBase,
            z: spec.d / 2 + 0.18,
            rotY: 0,
            backing: false,
            additive: info.additive,
            intensity: 1.9,
            frame: false,
          });
        }
      }
    } else {
      randomBillboardOnBuilding(group, spec, rng, signSeed, 'back');
    }
    groups.push(group);
  }
  return groups;
}

/* ------------------------------------------------------------------ *
 *  Wet asphalt
 * ------------------------------------------------------------------ */

const WET_ROAD_VERTEX = /* glsl */ `
  uniform mat4 textureMatrix;
  varying vec4 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    vUv = textureMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const WET_ROAD_FRAGMENT = /* glsl */ `
  uniform sampler2D tDiffuse;
  uniform vec3 color;
  uniform mat4 textureMatrix;
  uniform float uTime;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uAsphalt;
  uniform float uReflectivity;
  varying vec4 vUv;
  varying vec3 vWorldPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float sum = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      sum += amp * noise(p);
      p = p * 2.07 + vec2(11.3, 5.9);
      amp *= 0.5;
    }
    return sum;
  }

  vec3 reflection(vec2 uv, float puddle) {
    vec2 texel = vec2(1.0 / 768.0, 1.0 / 384.0);
    vec3 sharp = texture2D(tDiffuse, uv).rgb;
    vec3 broad = texture2D(tDiffuse, uv + vec2(4.5, 0.0) * texel).rgb
               + texture2D(tDiffuse, uv + vec2(-4.5, 0.0) * texel).rgb
               + texture2D(tDiffuse, uv + vec2(0.0, 4.0) * texel).rgb
               + texture2D(tDiffuse, uv + vec2(0.0, -4.0) * texel).rgb;
    broad *= 0.25;
    // Wet asphalt smears light vertically; puddles keep a tighter reflection.
    vec3 streak = texture2D(tDiffuse, uv + vec2(0.0, 11.0) * texel).rgb
                + texture2D(tDiffuse, uv + vec2(0.0, -11.0) * texel).rgb
                + texture2D(tDiffuse, uv + vec2(0.0, 5.0) * texel).rgb
                + texture2D(tDiffuse, uv + vec2(0.0, -5.0) * texel).rgb;
    streak *= 0.25;
    vec3 wetLook = mix(broad, streak, 0.45);
    return mix(wetLook, sharp, 0.16 + 0.55 * puddle);
  }

  void main() {
    vec2 p = vWorldPos.xz;

    float puddle = smoothstep(0.45, 0.66, fbm(p * 0.072 + vec2(2.1, 7.3)));
    float damp = smoothstep(0.18, 0.82, fbm(p * 0.205 + vec2(6.4, 1.8)));

    // slow currents and fine rain agitation
    vec2 rip = vec2(
      fbm(p * 1.15 + vec2(0.0, uTime * 0.14)),
      fbm(p * 1.15 + vec2(8.7, -uTime * 0.11))
    ) - 0.5;
    vec2 drops = vec2(
      noise(p * 19.0 + vec2(uTime * 1.4, 0.0)),
      noise(p * 19.0 + vec2(0.0, -uTime * 1.7))
    ) - 0.5;

    vec4 uvp = vUv;
    uvp.xy += (rip * (0.006 + 0.015 * puddle) + drops * 0.0024) * uvp.w;
    vec2 uv = uvp.xy / uvp.w;

    vec3 refl = reflection(uv, puddle);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - clamp(viewDir.y, 0.0, 1.0), 3.2);
    float wet = mix(0.1, 0.56, fresnel) * (0.48 + 0.52 * damp) * (0.64 + 0.46 * puddle);

    float grain = fbm(p * 3.7 + vec2(1.3, 4.9));
    vec3 asphalt = uAsphalt * (0.45 + 0.85 * grain);
    asphalt += vec3(0.013, 0.02, 0.036) * (0.4 + 0.6 * drops.x);

    vec3 col = asphalt + refl * wet * uReflectivity;

    // tiny wet sparkles where the lamp light grazes the surface
    float sparkle = pow(noise(p * 27.0 + vec2(uTime * 0.35, 3.2)), 20.0);
    col += vec3(0.28, 0.52, 0.9) * sparkle * (0.14 + 0.32 * puddle) * (0.35 + 0.65 * damp);

    // slight darkening toward the kerbs
    float kerb = smoothstep(16.0, 18.4, abs(p.x));
    col *= 1.0 - kerb * 0.35;

    float dist = length(vWorldPos - cameraPosition);
    float fog = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    col = mix(col, uFogColor, fog * 0.92);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function buildRoad(parent, fog) {
  const shader = {
    name: 'WetRoadShader',
    uniforms: {
      color: { value: new THREE.Color(0x060b18) },
      tDiffuse: { value: null },
      textureMatrix: { value: new THREE.Matrix4() },
      uTime: { value: 0 },
      uFogColor: { value: fog.color.clone() },
      uFogDensity: { value: fog.density },
      uAsphalt: { value: new THREE.Color(0x050a14) },
      uReflectivity: { value: 1.02 },
    },
    vertexShader: WET_ROAD_VERTEX,
    fragmentShader: WET_ROAD_FRAGMENT,
  };

  const geometry = new THREE.PlaneGeometry(300, 560);
  const road = new Reflector(geometry, {
    clipBias: 0.0028,
    textureWidth: 768,
    textureHeight: 384,
    color: 0x080d18,
    shader,
    multisample: 0,
  });
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0, -110);
  road.name = 'WetRoad';
  road.renderOrder = 1;
  road.camera.layers.set(0);
  parent.add(road);

  // Re-render the mirror at half rate. Animated neon and rain still move at
  // full speed in the road shader; only the reflected image refreshes on
  // alternate frames, which is imperceptible at 60 fps but saves ~4 ms/frame.
  const renderMirror = road.onBeforeRender;
  let mirrorTick = 0;
  road.onBeforeRender = function (renderer, scene, camera) {
    if ((mirrorTick++ & 1) === 1) return;
    renderMirror.call(this, renderer, scene, camera);
  };

  onUpdate((dt, time) => {
    road.material.uniforms.uTime.value = time;
  });

  return road;
}

function addMarkings(parent) {
  const geos = [];
  const push = (w, d, x, z) => {
    const g = new THREE.PlaneGeometry(w, d);
    g.rotateX(-Math.PI / 2);
    g.translate(x, 0.014, z);
    geos.push(g);
  };
  // lane dashes
  for (const x of [-8.75, 8.75, 0]) {
    for (let z = 31; z > -145; z -= 12) {
      push(x === 0 ? 0.14 : 0.13, x === 0 ? 4.6 : 3.2, x, z);
    }
  }
  // edge lines
  for (const x of [-16.9, 16.9]) {
    push(0.14, 190, x, -52);
  }
  // crossing at the foreground junction
  for (let x = -15; x <= 15; x += 2.1) {
    push(1.05, 4.4, x, 4.2);
  }
  const merged = mergeGeometries(geos, false);
  const mat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0.44, 0.54, 0.7),
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    toneMapped: false,
    fog: true,
  });
  const markingMesh = new THREE.Mesh(merged, mat);
  markingMesh.renderOrder = 2;
  parent.add(markingMesh);

  // drain covers / manhole discs
  const coverMat = pbr(0x111a28, { roughness: 0.3, metalness: 0.8 });
  for (const [x, z, r] of [
    [6.2, 14.6, 0.48],
    [-4.2, -22, 0.52],
    [10.8, -48, 0.5],
    [-9.4, -78, 0.5],
  ]) {
    const cover = mesh(new THREE.CylinderGeometry(r, r, 0.025, 24), coverMat, x, 0.016, z);
    cover.rotation.y = 0;
    parent.add(cover);
  }
}

function buildGround(parent) {
  // pavement planes
  const left = new THREE.PlaneGeometry(16.9, 242);
  scaleUV(left, 16.9 / 4.2, 242 / 4.2);
  const leftMesh = mesh(left, pavementMat, -26.05, 0.16, -82);
  leftMesh.rotation.x = -Math.PI / 2;
  parent.add(leftMesh);

  const right = new THREE.PlaneGeometry(8.4, 242);
  scaleUV(right, 8.4 / 4.2, 242 / 4.2);
  const rightMesh = mesh(right, pavementMat, 21.8, 0.16, -82);
  rightMesh.rotation.x = -Math.PI / 2;
  parent.add(rightMesh);

  // kerbs
  parent.add(boxAt(0.34, 0.27, 242, concreteMat, -17.62, 0.12, -82));
  parent.add(boxAt(0.34, 0.27, 242, concreteMat, 17.62, 0.12, -82));

  // manhole grates used by the steam system
  for (const [x, z] of [
    [20.8, -7.6],
    [9.6, -19.5],
    [18.5, -44],
  ]) {
    parent.add(boxAt(1.5, 0.05, 1.1, darkMetal, x, 0.19, z));
    for (let i = 0; i < 4; i++) {
      parent.add(boxAt(1.2, 0.012, 0.09, pbr(0x02050b, { roughness: 0.9 }), x, 0.218, z - 0.35 + i * 0.23));
    }
  }
}

/* ------------------------------------------------------------------ *
 *  Street furniture
 * ------------------------------------------------------------------ */

function buildRailings(parent) {
  const geos = [];
  const H = 1.02;
  const baseY = 0.18;
  const push = (w, h, d, x, y, z) => {
    const g = new THREE.BoxGeometry(w, h, d);
    g.translate(x, y, z);
    geos.push(g);
  };
  const segments = [
    { x: -17.82, a: 29, b: 11 },
    { x: -17.82, a: 4.0, b: -35 },
    { x: -17.82, a: -42, b: -112 },
    { x: 17.82, a: 29, b: 12 },
    { x: 17.82, a: 4.8, b: -36 },
    { x: 17.82, a: -43, b: -116 },
  ];
  for (const seg of segments) {
    const from = Math.max(seg.a, seg.b);
    const to = Math.min(seg.a, seg.b);
    const len = Math.abs(from - to);
    const zc = (from + to) / 2;
    // two horizontal rails
    push(0.065, 0.085, len, seg.x, baseY + H, zc);
    push(0.045, 0.055, len, seg.x, baseY + H * 0.56, zc);
    // posts
    for (let z = from; z >= to; z -= 2.65) {
      push(0.09, H + 0.1, 0.09, seg.x, baseY + (H + 0.1) / 2, z);
      push(0.14, 0.07, 0.14, seg.x, baseY + H + 0.07, z);
    }
  }
  const merged = mergeGeometries(geos, false);
  const rail = new THREE.Mesh(merged, streetMetal);
  parent.add(rail);
}

export function buildStreetLamp(parent, x, z, side, color = 0xd9edff, addPool = true) {
  const g = new THREE.Group();
  g.position.set(x, 0.16, z);
  const poleH = 8.2;
  const pole = mesh(new THREE.CylinderGeometry(0.1, 0.15, poleH, 8), darkMetal, 0, poleH / 2, 0);
  g.add(pole);
  const base = mesh(new THREE.CylinderGeometry(0.24, 0.34, 0.5, 8), darkMetal, 0, 0.25, 0);
  g.add(base);
  // arm reaching over the road
  const armLen = 2.8;
  const arm = boxAt(armLen, 0.12, 0.16, darkMetal, side * armLen * 0.48, poleH - 0.22, 0);
  arm.rotation.z = side * -0.12;
  g.add(arm);
  const headX = side * armLen * 0.98;
  const head = boxAt(1.6, 0.12, 0.42, darkMetal, headX, poleH - 0.52, 0);
  g.add(head);
  const lampMat = getNeon(color, 4.0);
  g.add(boxAt(1.35, 0.05, 0.3, lampMat, headX, poleH - 0.6, 0));
  // little secondary light on top
  const strip = boxAt(0.22, 0.08, 0.22, getNeon(NEON.cyan, 2.2), 0, poleH + 0.02, 0);
  g.add(strip);

  const glow = createGlowSprite(color, 7.5, 0.55);
  glow.position.set(headX, poleH - 0.55, 0);
  g.add(glow);

  if (addPool) {
    const pool = mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.MeshBasicMaterial({
        map: getGlowTexture(),
        color: new THREE.Color(color),
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
      headX,
      0.02,
      0,
    );
    pool.rotation.x = -Math.PI / 2;
    pool.name = 'lamp-light-pool';
    pool.layers.set(1);
    pool.userData.noBounds = true;
    g.add(pool);
  }

  parent.add(g);
  return g;
}

export function buildVending(parent, x, z, rotY, seed, tint) {
  const g = new THREE.Group();
  g.position.set(x, 0.16, z);
  g.rotation.y = rotY;

  const body = boxAt(1.22, 2.12, 0.86, pbr(0x0b1728, { roughness: 0.32, metalness: 0.65 }), 0, 1.06, 0);
  g.add(body);
  g.add(boxAt(1.3, 0.1, 0.94, darkMetal, 0, 2.14, 0));
  const info = createVendingTexture(seed);
  const mat = new THREE.MeshBasicMaterial({ map: info, color: new THREE.Color(0.92, 0.92, 0.92), toneMapped: false });
  g.add(mesh(new THREE.PlaneGeometry(1.08, 1.92), mat, 0, 1.06, 0.435));
  g.add(boxAt(1.12, 0.055, 0.05, getNeon(tint, 3.0), 0, 2.12, 0.46));
  g.add(boxAt(0.05, 1.8, 0.05, getNeon(tint, 2.2), -0.58, 1.06, 0.44));

  const glow = createGlowSprite(tint, 3.6, 0.35);
  glow.position.set(0, 1.2, 0.7);
  g.add(glow);

  // little pool of light on the pavement
  const pool = mesh(
    new THREE.PlaneGeometry(3.6, 3.0),
    new THREE.MeshBasicMaterial({
      map: getGlowTexture(),
      color: new THREE.Color(tint),
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
    0,
    0.03,
    1.6,
  );
  pool.rotation.x = -Math.PI / 2;
  pool.name = 'vending-light-pool';
  pool.layers.set(1);
  pool.userData.noBounds = true;
  g.add(pool);

  parent.add(g);
  return g;
}

function buildKiosks(parent) {
  buildVending(parent, -19.35, 2.1, 0.04, 3, NEON.cyan);
  buildVending(parent, -20.85, 2.25, 0.03, 6, NEON.amber);
  buildVending(parent, 19.25, -5.0, -0.02, 2, NEON.cyan);
  buildVending(parent, 20.6, -5.12, 0.02, 5, NEON.pink);
}

function buildCables(parent) {
  const cableMat = pbr(0x070c15, { roughness: 0.6, metalness: 0.35 });
  const defs = [
    [[-24, 23, 3], [-9, 13.5, 2], [6, 14.8, 1], [30, 27, -2]],
    [[-33, 18, -38], [-17, 10.5, -39], [4, 11.2, -40], [27, 17, -42]],
    [[-33, 23, -74], [-12, 12, -72], [10, 12.6, -70], [27, 21, -68]],
    [[16, 8.8, -52], [10, 7.0, -45], [-8, 8.2, -40], [-24, 16, -48]],
  ];
  for (const points of defs) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    const tube = new THREE.TubeGeometry(curve, 36, 0.045, 5, false);
    parent.add(new THREE.Mesh(tube, cableMat));
  }
}

export function buildStreetSign(parent) {
  const info = createStreetSignTexture();
  const mat = new THREE.MeshBasicMaterial({ map: info, toneMapped: false, transparent: true, side: THREE.DoubleSide, fog: true, color: new THREE.Color(0.92, 0.92, 0.92) });
  const sign = mesh(new THREE.PlaneGeometry(8.4, 2.46), mat, -12.8, 8.2, -20.5);
  sign.rotation.y = 0.04;
  parent.add(sign);

  // gantry
  parent.add(mesh(new THREE.CylinderGeometry(0.12, 0.16, 9.3, 8), darkMetal, -17.25, 4.65, -20.65));
  const arm = boxAt(9.4, 0.14, 0.18, darkMetal, -12.75, 9.62, -20.65);
  parent.add(arm);
  parent.add(boxAt(0.12, 1.3, 0.16, darkMetal, -17.25, 9.0, -20.65));
  // thin cyan underline
  parent.add(boxAt(8.45, 0.08, 0.1, getNeon(NEON.cyan, 2.0), -12.8, 6.93, -20.42));
}

/* ------------------------------------------------------------------ *
 *  Entry point
 * ------------------------------------------------------------------ */

export function buildCity(scene, fog) {
  initMaterials();
  COLLISION_BOXES.length = 0;
  const root = new THREE.Group();
  root.name = 'city';
  scene.add(root);

  // ---- ambient / key lighting ----
  const hemi = new THREE.HemisphereLight(0x3156a8, 0x04060e, 1.15);
  root.add(hemi);
  const moon = new THREE.DirectionalLight(0x4d74ff, 1.0);
  moon.position.set(-40, 90, 50);
  root.add(moon);
  const fill = new THREE.DirectionalLight(0xff4fae, 0.55);
  fill.position.set(60, 40, -40);
  root.add(fill);

  const pointLights = [
    [0x38dfff, 260, 46, -22, 6.5, 3],
    [0xff4ecb, 230, 42, 26, 7, -3],
    [0x3a8dff, 320, 62, 0, 9, -42],
    [0x8c6cff, 420, 95, 8, 20, -105],
    [0x36e7ff, 380, 85, 20, 40, -122],
  ];
  for (const [color, intensity, distance, x, y, z] of pointLights) {
    const light = new THREE.PointLight(color, intensity, distance, 2);
    light.position.set(x, y, z);
    root.add(light);
  }

  // ---- ground ----
  buildRoad(root, fog);
  buildGround(root);
  addMarkings(root);
  buildRailings(root);
  buildKiosks(root);
  buildCables(root);
  buildStreetSign(root);

  // ---- primary buildings ----
  const primaryById = {};
  for (const spec of PRIMARY) {
    primaryById[spec.id] = buildPrimaryInto(root, spec);
  }

  // ---- landmark tower ----
  const tower = buildMainTower(root);

  // ---- background city ----
  buildBackground(root);

  // ---- street lamps ----
  const lampDefs = [
    [-17.95, 22, 1, 0xddf0ff, true],
    [17.95, -1, -1, 0xbfe8ff, true],
    [-17.95, -18, 1, 0xe2f3ff, false],
    [17.95, -32, -1, 0xffd8ee, false],
    [-17.95, -52, 1, 0xd6f0ff, false],
    [17.95, -72, -1, 0xc7e9ff, false],
    [-17.95, -96, 1, 0xe4f5ff, false],
    [17.95, -118, -1, 0xffd9f2, false],
  ];
  for (const [x, z, side, color, addPool] of lampDefs) {
    buildStreetLamp(root, x, z, side, color, addPool);
  }

  // ---- soft haze around bright clusters ----
  const hazeDefs = [
    [0x40d8ff, 56, 0.05, 2, 52, -135],
    [0xff3fc8, 44, 0.045, 25, 30, -128],
    [0x315fff, 90, 0.04, -10, 28, -165],
    [0x35ddff, 30, 0.05, 2, 32, -62],
    [0xff46cb, 28, 0.04, 33, 34, -36],
    [0xff5b4e, 22, 0.03, -32, 38, -2],
    [0x337cff, 150, 0.065, -8, 28, -238],
    [0xff4cc5, 78, 0.04, 42, 24, -228],
  ];
  for (const [color, size, opacity, x, y, z] of hazeDefs) {
    const halo = createGlowSprite(color, size, opacity, { renderOrder: -1 });
    halo.position.set(x, y, z);
    root.add(halo);
  }

  // small holographic status tag near the landmark tower
  const holo = mesh(
    new THREE.PlaneGeometry(11, 3.78),
    createSignMaterial(createHoloLabelTexture('NEO TOWER // 08', 'RAIN SIGNAL · STABLE'), {
      intensity: 1.5,
      additive: true,
      opacity: 0.9,
      flicker: 0.25,
      scan: 0.4,
      seed: 41,
    }),
    40,
    84,
    -128,
  );
  holo.rotation.y = -0.2;
  root.add(holo);

  // thin light pools under a few signs on the pavement
  const pools = [
    [NEON.cyan, -24, 7.2, 11, 20, 0.16],
    [NEON.pink, 22, 0, 9, 16, 0.14],
    [NEON.cyan, -27, -18, 12, 22, 0.13],
    [NEON.violet, 22, -27, 8, 18, 0.12],
    [NEON.cyan, -24, -52, 12, 24, 0.13],
    [NEON.pink, 22, -58, 9, 20, 0.12],
  ];
  for (const [color, x, z, w, d, opacity] of pools) {
    const pool = mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({
        map: getGlowTexture(),
        color: new THREE.Color(color),
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
      x,
      0.187,
      z,
    );
    pool.rotation.x = -Math.PI / 2;
    pool.layers.set(1);
    root.add(pool);
  }

  return {
    group: root,
    primaryById,
    tower,
    collisionBoxes: COLLISION_BOXES,
    streetLights: pointLights,
    materials: { pavementMat, darkMetal, facadeMats },
  };
}

export { neonMaterial };
