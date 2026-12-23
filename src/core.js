import * as THREE from 'three';

/* ------------------------------------------------------------------ *
 *  Shared registry – main.js drives these each frame.
 * ------------------------------------------------------------------ */

export const signMaterials = [];
export const updaters = [];

export function onUpdate(fn) {
  updaters.push(fn);
}

export function updateSignMaterials(time) {
  for (const material of signMaterials) {
    material.uniforms.uTime.value = time + material.userData.offset;
  }
}

/* ------------------------------------------------------------------ *
 *  Tiny deterministic RNG so the composition is stable between loads.
 * ------------------------------------------------------------------ */

export function createRng(seed = 1) {
  let a = seed >>> 0;
  const rng = () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  rng.range = (min, max) => min + (max - min) * rng();
  rng.int = (min, max) => Math.floor(min + (max - min + 1) * rng());
  rng.pick = (list) => list[Math.floor(rng() * list.length)];
  rng.chance = (p) => rng() < p;
  rng.sign = () => (rng() < 0.5 ? -1 : 1);
  return rng;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function damp(current, target, lambda, dt) {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

/* ------------------------------------------------------------------ *
 *  Materials
 * ------------------------------------------------------------------ */

export const NEON = {
  cyan: 0x37e6ff,
  ice: 0x9af4ff,
  blue: 0x2f6bff,
  pink: 0xff3fc8,
  magenta: 0xff2288,
  violet: 0x9366ff,
  amber: 0xffb24a,
  orange: 0xff6a36,
  red: 0xff2a3d,
  green: 0x54ffb0,
  white: 0xdff6ff,
};

/**
 * HDR-ish emissive material. Values above 1 feed the bloom pass.
 */
export function neonMaterial(hex, intensity = 2.2) {
  const color = new THREE.Color(hex).multiplyScalar(intensity);
  return new THREE.MeshBasicMaterial({ color, toneMapped: false, fog: true });
}

export function basicMaterial(hex, options = {}) {
  return new THREE.MeshBasicMaterial({ color: hex, toneMapped: false, ...options });
}

export function pbr(hex, options = {}) {
  return new THREE.MeshStandardMaterial({
    color: hex,
    roughness: 0.55,
    metalness: 0.25,
    ...options,
  });
}

/* ------------------------------------------------------------------ *
 *  Procedural sign / billboard shader (scanlines + neon flicker)
 * ------------------------------------------------------------------ */

const SIGN_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SIGN_FRAGMENT = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTime;
  uniform float uIntensity;
  uniform float uSeed;
  uniform float uFlicker;
  uniform float uScan;
  uniform float uOpacity;
  uniform float uAdditive;
  uniform vec2 uContentSize;
  varying vec2 vUv;

  float hash1(float n) {
    return fract(sin(n * 127.1 + 311.7) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv;

    // Occasional horizontal tearing, like a signal losing sync.
    float row = floor(uv.y * 34.0);
    float tearSeed = floor(uTime * 2.2);
    float tearGate = step(0.965, hash1(row * 3.13 + tearSeed * 17.71 + uSeed));
    uv.x += tearGate * (0.014 + 0.028 * hash1(row + tearSeed)) * sin(uTime * 47.0 + row * 4.7) * (uv.y < 0.6 ? 0.35 : 1.0);

    // Gentle bloom-ish bleed of the artwork.
    vec2 px = 1.0 / max(uContentSize, vec2(1.0));
    vec4 tex = texture2D(uMap, uv);
    vec3 bleed = (
      texture2D(uMap, uv + vec2(px.x * 2.2, 0.0)).rgb +
      texture2D(uMap, uv - vec2(px.x * 2.2, 0.0)).rgb +
      texture2D(uMap, uv + vec2(0.0, px.y * 2.2)).rgb +
      texture2D(uMap, uv - vec2(0.0, px.y * 2.2)).rgb
    ) * 0.25;

    vec3 col = tex.rgb * 0.9 + bleed * 0.14;
    col *= uIntensity;

    // LED scanline texture.
    float scanPos = (vUv.y + uSeed * 0.37) * uContentSize.y;
    float scan = 0.5 + 0.5 * sin(scanPos * 2.4 - uTime * 5.0);
    col *= 1.0 - uScan * 0.5 * scan;

    // A slow travelling band of brightness, like a refresh sweep.
    float sweep = fract(vUv.y - uTime * 0.085 + uSeed * 0.21);
    float sweepBand = smoothstep(0.0, 0.035, sweep) * (1.0 - smoothstep(0.035, 0.11, sweep));
    col += bleed * sweepBand * 0.1 * uIntensity;

    // Random mains flicker.
    float stepTime = floor(uTime * 13.0);
    float flick = step(0.935, hash1(stepTime * 1.317 + uSeed * 7.13));
    col *= 1.0 - flick * uFlicker;

    // Subtle dead-pixel noise on dark panels.
    float grain = hash1(floor(gl_FragCoord.x * 0.25) + floor(gl_FragCoord.y * 0.25) * 51.3 + stepTime);
    col += (grain - 0.5) * 0.022;

    if (uAdditive > 0.5) {
      gl_FragColor = vec4(col, tex.a * uOpacity);
    } else {
      gl_FragColor = vec4(col, 1.0);
    }
  }
`;

export function createSignMaterial(texture, options = {}) {
  const {
    intensity = 1.85,
    additive = false,
    opacity = 1,
    flicker = 0.18,
    scan = 0.2,
    seed = Math.random() * 100,
    depthWrite = !additive,
    renderOrder = 0,
  } = options;
  const contentSize = new THREE.Vector2(texture.image?.width || 512, texture.image?.height || 512);
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: texture },
      uTime: { value: 0 },
      uIntensity: { value: intensity * 0.68 },
      uSeed: { value: seed },
      uFlicker: { value: flicker },
      uScan: { value: scan },
      uOpacity: { value: opacity },
      uAdditive: { value: additive ? 1 : 0 },
      uContentSize: { value: contentSize },
    },
    vertexShader: SIGN_VERTEX,
    fragmentShader: SIGN_FRAGMENT,
    transparent: additive,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    depthWrite,
    depthTest: true,
    side: THREE.DoubleSide,
    toneMapped: false,
    fog: false,
  });
  material.userData.offset = (seed % 13) * 1.7;
  material.userData.baseIntensity = intensity * 0.68;
  material.userData.contentSize = contentSize;
  material.renderOrder = renderOrder;
  signMaterials.push(material);
  return material;
}

/** A plain emissive sign material (cheap, no shader) used for many small screens. */
export function createScreenMaterial(texture, intensity = 1.35) {
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    color: new THREE.Color(intensity, intensity, intensity),
    toneMapped: false,
    side: THREE.DoubleSide,
    fog: true,
  });
  material.userData.baseColor = new THREE.Color(intensity, intensity, intensity);
  return material;
}

/* ------------------------------------------------------------------ *
 *  Soft additive glow sprites for volumetric haze and lamp halos
 * ------------------------------------------------------------------ */

let _glowTexture = null;

export function getGlowTexture() {
  if (_glowTexture) return _glowTexture;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.12, 'rgba(255,255,255,0.82)');
  g.addColorStop(0.3, 'rgba(255,255,255,0.35)');
  g.addColorStop(0.58, 'rgba(255,255,255,0.09)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  _glowTexture = new THREE.CanvasTexture(canvas);
  _glowTexture.colorSpace = THREE.SRGBColorSpace;
  _glowTexture.needsUpdate = true;
  return _glowTexture;
}

export function createGlowSprite(color, size = 10, opacity = 0.5, options = {}) {
  const material = new THREE.SpriteMaterial({
    map: getGlowTexture(),
    color: new THREE.Color(color),
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: options.depthTest !== false,
    toneMapped: false,
    fog: false,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(size, size, 1);
  if (Array.isArray(size)) sprite.scale.set(size[0], size[1], 1);
  sprite.renderOrder = options.renderOrder || 3;
  return sprite;
}

/* ------------------------------------------------------------------ *
 *  Geometry / placement helpers
 * ------------------------------------------------------------------ */

const _Y = new THREE.Vector3(0, 1, 0);
const _Z = new THREE.Vector3(0, 0, 1);
const _dir = new THREE.Vector3();

export function setObjectBetween(object, a, b) {
  _dir.subVectors(b, a);
  const len = _dir.length();
  object.position.copy(a).add(b).multiplyScalar(0.5);
  object.quaternion.setFromUnitVectors(_Y, _dir.normalize());
  return len;
}

export function setBoxBetween(object, a, b) {
  _dir.subVectors(b, a);
  const len = _dir.length();
  object.position.copy(a).add(b).multiplyScalar(0.5);
  object.quaternion.setFromUnitVectors(_Z, _dir.normalize());
  return len;
}

/** Capsule limb stretched between two world points. */
export function makeLimb(a, b, radius, material, segments = 6) {
  const len = _dir.subVectors(b, a).length();
  const geo = new THREE.CapsuleGeometry(radius, Math.max(0.02, len - radius * 2), 4, segments);
  const mesh = new THREE.Mesh(geo, material);
  setObjectBetween(mesh, a, b);
  mesh.frustumCulled = true;
  return mesh;
}

/** Rounded box with sensible defaults. */
export function makeRounded(w, h, d, radius = 0.1, material) {
  // Local import avoidance: RoundedBoxGeometry is only used at a few call sites.
  return { w, h, d, radius, material };
}

/** Move every descendant of an object to one render layer. */
export function setLayer(object, layer) {
  object.traverse((child) => {
    child.layers.set(layer);
  });
}

/** Orthographic-ish helper: place a sign by centre and facing rotation. */
export function addSignPlane(parent, material, width, height, position, rotationY = 0, options = {}) {
  const geometry = new THREE.PlaneGeometry(width, height);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(position);
  mesh.rotation.y = rotationY;
  if (options.rotationX) mesh.rotation.x = options.rotationX;
  if (options.rotationZ) mesh.rotation.z = options.rotationZ;
  mesh.renderOrder = options.renderOrder || 0;
  parent.add(mesh);
  return mesh;
}

export function disposeMaterial(material) {
  if (!material) return;
  for (const key of Object.keys(material)) {
    const value = material[key];
    if (value && value.isTexture) value.dispose();
  }
  material.dispose();
}
