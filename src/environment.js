import * as THREE from 'three';

/**
 * Procedural HDR environment maps for the city.
 *
 * Three equirectangular maps are baked into PMREM cubeUV textures once at
 * boot. They are intentionally stylised (no image downloads, no runtime
 * network): a deep rainy sky, a bright horizon, dark wet ground and sparse
 * HDR neon panels that feed specular reflections. The night map keeps the
 * original rainy-night colour language; day and dusk are the new time-of-day
 * counterparts.
 *
 * The data is stored row-major with row 0 at the bottom (DataTexture flipY is
 * false), matching three's equirectUv() convention.
 */

const WIDTH = 512;
const HEIGHT = 256;

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const mix = (a, b, t) => a + (b - a) * t;
const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const gauss = (x, sigma) => Math.exp(-(x * x) / (sigma * sigma));

function hash2(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function noise2(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return mix(mix(a, b, ux), mix(c, d, ux), uy);
}

function fbm2(x, y) {
  let value = 0;
  let amp = 0.5;
  for (let i = 0; i < 4; i++) {
    value += amp * noise2(x, y);
    x = x * 2.03 + 17.1;
    y = y * 2.03 + 9.2;
    amp *= 0.5;
  }
  return value;
}

// Shared real-world neon sign positions around the street canyon. The panels
// are elongated vertically; they contribute colored specular energy to the
// environment and are deliberately sparse so the IBL does not flatten the
// scene.
const NEON_PANELS = [
  { lon: -0.95, lat: 0.19, lonWidth: 0.2, latHeight: 0.3, color: [0.2, 1.15, 1.55] },
  { lon: 0.78, lat: 0.19, lonWidth: 0.18, latHeight: 0.3, color: [1.4, 0.28, 0.95] },
  { lon: 2.2, lat: 0.11, lonWidth: 0.24, latHeight: 0.24, color: [1.35, 0.58, 0.22] },
  { lon: -2.25, lat: 0.13, lonWidth: 0.2, latHeight: 0.28, color: [0.72, 0.46, 1.35] },
  { lon: 3.02, lat: 0.16, lonWidth: 0.24, latHeight: 0.3, color: [0.28, 1.05, 1.32] },
  { lon: -0.18, lat: 0.26, lonWidth: 0.13, latHeight: 0.22, color: [1.12, 0.28, 0.72] },
];

const ENVIRONMENT_MODES = {
  night: {
    zenith: [0.008, 0.015, 0.045],
    mid: [0.022, 0.04, 0.09],
    horizon: [0.07, 0.10, 0.16],
    ground: [0.006, 0.008, 0.012],
    haze: [0.1, 0.075, 0.13],
    cloudContrast: 0.34,
    neonScale: 0.95,
    sun: null,
    seed: 1.7,
  },
  day: {
    zenith: [0.13, 0.2, 0.32],
    mid: [0.35, 0.45, 0.58],
    horizon: [0.78, 0.84, 0.88],
    ground: [0.10, 0.11, 0.12],
    haze: [0.28, 0.25, 0.22],
    cloudContrast: 0.46,
    neonScale: 0.025,
    sun: { direction: [-0.36, 0.64, 0.68], color: [4.6, 4.2, 3.5], power: 38, glow: 0.22, glowPower: 4 },
    seed: 3.1,
  },
  dusk: {
    zenith: [0.018, 0.02, 0.06],
    mid: [0.12, 0.07, 0.16],
    horizon: [0.5, 0.22, 0.2],
    ground: [0.02, 0.015, 0.02],
    haze: [0.36, 0.16, 0.1],
    cloudContrast: 0.4,
    neonScale: 0.65,
    sun: { direction: [0.73, 0.055, 0.3], color: [3.2, 1.45, 0.8], power: 30, glow: 0.24, glowPower: 3 },
    seed: 2.2,
  },
};

function normalize3(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function buildEquirectData(mode) {
  const cfg = ENVIRONMENT_MODES[mode];
  const sun = cfg.sun ? { ...cfg.sun, direction: normalize3(cfg.sun.direction) } : null;
  const data = new Float32Array(WIDTH * HEIGHT * 4);

  for (let y = 0; y < HEIGHT; y++) {
    const v = (y + 0.5) / HEIGHT;
    const lat = (v - 0.5) * Math.PI;
    const h = Math.sin(lat);
    const cosLat = Math.max(0, Math.cos(lat));
    for (let x = 0; x < WIDTH; x++) {
      const u = (x + 0.5) / WIDTH;
      const lon = (u - 0.5) * Math.PI * 2;
      const dx = cosLat * Math.cos(lon);
      const dz = cosLat * Math.sin(lon);

      let r;
      let g;
      let b;
      if (h >= 0) {
        const a = smoothstep(0.0, 0.26, h);
        const c = smoothstep(0.28, 0.9, h);
        r = mix(mix(cfg.horizon[0], cfg.mid[0], a), cfg.zenith[0], c);
        g = mix(mix(cfg.horizon[1], cfg.mid[1], a), cfg.zenith[1], c);
        b = mix(mix(cfg.horizon[2], cfg.mid[2], a), cfg.zenith[2], c);
      } else {
        const t = smoothstep(0.0, 0.5, -h);
        r = mix(cfg.horizon[0], cfg.ground[0], t);
        g = mix(cfg.horizon[1], cfg.ground[1], t);
        b = mix(cfg.horizon[2], cfg.ground[2], t);
      }

      // Soft cloud/atmosphere variation, keyed by direction so the horizon
      // stays stable while the upper sky mottles.
      const cloud = fbm2(lon * 1.45 + cfg.seed, lat * 2.25 + cfg.seed * 0.4);
      const mottling = 1 - cfg.cloudContrast * 0.5 + cfg.cloudContrast * cloud;
      r *= mottling;
      g *= mottling;
      b *= mottling;

      // Light-pollution / haze band above and below the horizon.
      const haze = gauss(lat, 0.105) * 0.7 + gauss(lat, 0.2) * 0.3;
      r += cfg.haze[0] * haze;
      g += cfg.haze[1] * haze;
      b += cfg.haze[2] * haze;

      if (sun) {
        const ndl = dx * sun.direction[0] + h * sun.direction[1] + dz * sun.direction[2];
        const n = Math.max(ndl, 0);
        const core = Math.pow(n, sun.power) * sun.glow;
        const halo = Math.pow(n, sun.glowPower) * 0.25;
        const sunAmount = core + halo;
        r += sun.color[0] * sunAmount;
        g += sun.color[1] * sunAmount;
        b += sun.color[2] * sunAmount;
      }

      // Neon panels and their lower-hemisphere spill (wet street reflection).
      const lower = h < 0 ? 0.45 : 1;
      for (const p of NEON_PANELS) {
        const dlon = wrapAngle(lon - p.lon);
        const panelX = gauss(dlon, p.lonWidth);
        const panelY = gauss(lat - p.lat, p.latHeight * 0.52);
        const amount = panelX * panelY * cfg.neonScale * lower;
        r += p.color[0] * amount;
        g += p.color[1] * amount;
        b += p.color[2] * amount;
      }

      const i = (y * WIDTH + x) * 4;
      data[i] = Math.max(0, r);
      data[i + 1] = Math.max(0, g);
      data[i + 2] = Math.max(0, b);
      data[i + 3] = 1;
    }
  }

  return data;
}

/**
 * Bake the three time-of-day environments into PMREM textures.
 * Returns a dictionary keyed by time mode; keep the returned textures alive.
 */
export function createEnvironmentSet(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const targets = {};
  const textures = {};
  const sources = [];

  for (const mode of Object.keys(ENVIRONMENT_MODES)) {
    const data = buildEquirectData(mode);
    const texture = new THREE.DataTexture(
      data,
      WIDTH,
      HEIGHT,
      THREE.RGBAFormat,
      THREE.FloatType,
    );
    texture.mapping = THREE.EquirectangularReflectionMapping;
    texture.colorSpace = THREE.NoColorSpace;
    texture.magFilter = THREE.LinearFilter;
    texture.minFilter = THREE.LinearFilter;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.generateMipmaps = false;
    texture.flipY = false;
    texture.needsUpdate = true;
    sources.push(texture);

    const target = pmrem.fromEquirectangular(texture);
    targets[mode] = target;
    textures[mode] = target.texture;
  }

  pmrem.dispose();
  for (const source of sources) source.dispose();

  return { textures, targets };
}
