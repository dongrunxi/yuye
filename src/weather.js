import * as THREE from 'three';
import { createGlowSprite, createRng, onUpdate } from './core.js';

/* ------------------------------------------------------------------ *
 *  Rain – GPU point sprites stretched into streaks in the fragment shader
 * ------------------------------------------------------------------ */

const RAIN_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uHeight;
  uniform float uScale;
  uniform float uOpacity;
  uniform float uDepthMax;
  uniform vec2 uWind;
  attribute float aSpeed;
  attribute float aSize;
  varying float vAlpha;
  varying float vWidth;
  varying float vTint;

  void main() {
    vec3 p = position;
    float y = mod(p.y - uTime * aSpeed, uHeight);
    float fall = 1.0 - y / uHeight;
    p.x += uWind.x * fall;
    p.z += uWind.y * fall;
    p.y = y;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float depth = clamp(-mv.z, 0.35, uDepthMax);
    float ps = clamp(aSize * uScale / depth, 2.0, 64.0);
    gl_PointSize = ps;

    vWidth = clamp(0.95 / ps, 0.01, 0.12);
    vAlpha = smoothstep(0.0, 1.6, y) * (1.0 - smoothstep(uHeight - 8.0, uHeight, y));
    vAlpha *= smoothstep(0.7, 3.2, depth);
    vAlpha *= uOpacity;
    vTint = fract(sin(dot(p.xz, vec2(12.9898, 78.233))) * 43758.5453);
  }
`;

const RAIN_FRAGMENT = /* glsl */ `
  uniform float uSlant;
  varying float vAlpha;
  varying float vWidth;
  varying float vTint;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    c.x -= (0.5 - gl_PointCoord.y) * uSlant;
    float line = smoothstep(vWidth, 0.0, abs(c.x));
    float taper = 1.0 - smoothstep(0.3, 0.5, abs(c.y));
    float a = line * taper * vAlpha;
    if (a < 0.002) discard;

    vec3 cold = vec3(0.42, 0.64, 1.0);
    vec3 hot = vec3(0.86, 0.96, 1.0);
    vec3 col = mix(cold, hot, vTint * 0.7);
    col += vec3(0.1, 0.22, 0.3) * (1.0 - abs(c.x) * 5.0);
    gl_FragColor = vec4(col * 1.25, a * 0.62);
  }
`;

function createRain(camera, renderer, layer, containment = null) {
  const group = new THREE.Group();
  group.name = 'rain';
  const uniformsBase = {
    uTime: { value: 0 },
    uScale: { value: 900 },
    uOpacity: { value: 1 },
    uWind: { value: new THREE.Vector2(-1.6, 2.2) },
  };
  // The original street cameras are close enough that the old 160-unit depth
  // clamp works. From the desk the same rain is a kilometre away in shader
  // units, so the containment mode raises that clamp and rescales the drops.
  let contained = false;
  const containmentCfg = containment
    ? {
        anchor: containment.anchor?.clone?.() || new THREE.Vector3(0, 0, -108),
        scale: containment.scale ?? 2.2,
        depthMax: containment.depthMax ?? 5000,
        sizeGain: containment.sizeGain ?? 1.6,
      }
    : null;
  group.userData.setContained = (value) => {
    contained = Boolean(value) && Boolean(containmentCfg);
  };

  const makeLayer = (count, areaX, areaZ, height, sizeMin, sizeMax, opacity, seed) => {
    const rng = createRng(seed);
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = rng.range(-areaX, areaX);
      positions[i * 3 + 1] = rng.range(0, height);
      positions[i * 3 + 2] = rng.range(-areaZ, areaZ);
      speeds[i] = rng.range(14, 25);
      sizes[i] = rng.range(sizeMin, sizeMax);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: uniformsBase.uTime,
        uScale: uniformsBase.uScale,
        uOpacity: { value: opacity },
        uWind: { value: new THREE.Vector2(-areaX * 0.05, areaZ * 0.03) },
        uHeight: { value: height },
        uSlant: { value: 0.32 },
        uDepthMax: { value: 160 },
      },
      vertexShader: RAIN_VERTEX,
      fragmentShader: RAIN_FRAGMENT,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
      fog: false,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    points.layers.set(layer);
    points.renderOrder = 8;
    return points;
  };

  const near = makeLayer(2000, 20, 22, 36, 0.5, 1.05, 0.5, 9101);
  const mid = makeLayer(2500, 40, 42, 56, 0.8, 1.6, 0.25, 9102);
  const far = makeLayer(1700, 80, 90, 80, 1.3, 2.6, 0.1, 9103);
  group.add(near, mid, far);

  const scaleVec = new THREE.Vector2();
  onUpdate((dt, time) => {
    // uTime is driven by the primary material below
    near.material.uniforms.uTime.value = time;
    mid.material.uniforms.uTime.value = time;
    far.material.uniforms.uTime.value = time;

    renderer.getDrawingBufferSize(scaleVec);
    const scale = scaleVec.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)));

    if (contained) {
      // Keep every rain layer inside the glass tank. The three layers are
      // uniformly enlarged around one anchor instead of following the room
      // camera. Their local wind slant is preserved.
      const cfg = containmentCfg;
      const sizeScale = scale * cfg.sizeGain;
      near.material.uniforms.uScale.value = sizeScale;
      mid.material.uniforms.uScale.value = sizeScale;
      far.material.uniforms.uScale.value = sizeScale;
      near.material.uniforms.uDepthMax.value = cfg.depthMax;
      mid.material.uniforms.uDepthMax.value = cfg.depthMax;
      far.material.uniforms.uDepthMax.value = cfg.depthMax;
      near.scale.setScalar(cfg.scale);
      mid.scale.setScalar(cfg.scale);
      far.scale.setScalar(cfg.scale);
      near.position.set(cfg.anchor.x, 0, cfg.anchor.z);
      mid.position.set(cfg.anchor.x, 0, cfg.anchor.z);
      far.position.set(cfg.anchor.x, 0, cfg.anchor.z);
      return;
    }

    near.material.uniforms.uScale.value = scale;
    mid.material.uniforms.uScale.value = scale;
    far.material.uniforms.uScale.value = scale;
    near.material.uniforms.uDepthMax.value = 160;
    mid.material.uniforms.uDepthMax.value = 160;
    far.material.uniforms.uDepthMax.value = 160;
    near.scale.setScalar(1);
    mid.scale.setScalar(1);
    far.scale.setScalar(1);

    const baseComfort = Math.max(0, camera.position.y - 4);
    near.position.set(camera.position.x, baseComfort, camera.position.z);
    mid.position.set(camera.position.x, Math.max(0, camera.position.y - 14), camera.position.z);
    far.position.set(camera.position.x, 0, camera.position.z);
  });

  return group;
}

/* ------------------------------------------------------------------ *
 *  Steam vents
 * ------------------------------------------------------------------ */

const STEAM_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aParams; // phase, speed, size0, growth
  attribute vec4 aDrift;  // driftX, driftZ, rise, wobble
  varying float vAlpha;
  varying float vAge;
  varying float vSeed;

  void main() {
    float age = fract(aParams.x + uTime * aParams.y);
    vec3 p = position;
    float wob = aDrift.w;
    p.y += age * aDrift.z;
    p.x += aDrift.x * age * age * 1.8 + sin(age * 8.0 + aParams.x * 33.0) * wob * age;
    p.z += aDrift.y * age * age * 1.8 + cos(age * 6.3 + aParams.x * 21.0) * wob * age;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float depth = clamp(-mv.z, 0.6, 180.0);
    float worldSize = aParams.z + age * aParams.w;
    gl_PointSize = clamp(worldSize * uScale / depth, 2.0, 240.0);

    vAlpha = smoothstep(0.0, 0.1, age) * (1.0 - smoothstep(0.55, 1.0, age));
    vAge = age;
    vSeed = aParams.x * 91.7;
  }
`;

const STEAM_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  varying float vAlpha;
  varying float vAge;
  varying float vSeed;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    vec2 uv = gl_PointCoord;
    vec2 c = uv - 0.5;
    float dist = length(c);
    float soft = 1.0 - smoothstep(0.12, 0.5, dist);
    soft *= soft;

    // wispy internal structure, drifting slowly upward
    vec2 np = uv * 4.2 + vec2(vSeed * 0.17, -vAge * 1.8 + uTime * 0.01);
    float n = noise2(np) * 0.65 + noise2(np * 2.2 + 4.3) * 0.35;
    float wisps = smoothstep(0.3, 0.88, n + soft * 0.38);
    float a = soft * (0.26 + 0.74 * wisps) * vAlpha * uOpacity;

    vec3 col = uColor * (0.72 + 0.5 * wisps) * (0.78 + 0.3 * vAge);
    col += vec3(0.06, 0.11, 0.18) * (1.0 - vAge);
    gl_FragColor = vec4(col, a);
  }
`;

function createSteam() {
  const rng = createRng(55221);
  const vents = [
    { x: 20.75, y: 0.25, z: -7.55, count: 96, rise: 10.5, spread: 2.2, drift: [-0.5, 0.85] },
    { x: 9.55, y: 0.06, z: -19.5, count: 56, rise: 5.4, spread: 1.6, drift: [-0.2, -0.35] },
    { x: 18.45, y: 0.22, z: -44, count: 72, rise: 8.5, spread: 1.9, drift: [0.35, 0.3] },
  ];

  const total = vents.reduce((sum, v) => sum + v.count, 0);
  const positions = new Float32Array(total * 3);
  const params = new Float32Array(total * 4);
  const drifts = new Float32Array(total * 4);
  let index = 0;
  for (const vent of vents) {
    for (let i = 0; i < vent.count; i++) {
      positions[index * 3] = vent.x + rng.range(-0.45, 0.45);
      positions[index * 3 + 1] = vent.y + rng.range(0, 0.2);
      positions[index * 3 + 2] = vent.z + rng.range(-0.35, 0.35);
      params[index * 4] = rng();
      params[index * 4 + 1] = rng.range(0.035, 0.072);
      params[index * 4 + 2] = rng.range(0.62, 1.3);
      params[index * 4 + 3] = rng.range(1.8, vent.spread + 2.3);
      drifts[index * 4] = vent.drift[0] + rng.range(-0.6, 0.6);
      drifts[index * 4 + 1] = vent.drift[1] + rng.range(-0.6, 0.6);
      drifts[index * 4 + 2] = vent.rise * rng.range(0.6, 1.0);
      drifts[index * 4 + 3] = rng.range(0.25, 1.3);
      index++;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aParams', new THREE.BufferAttribute(params, 4));
  geo.setAttribute('aDrift', new THREE.BufferAttribute(drifts, 4));
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uScale: { value: 900 },
      uColor: { value: new THREE.Color(0.36, 0.45, 0.62) },
      uOpacity: { value: 0.34 },
    },
    vertexShader: STEAM_VERTEX,
    fragmentShader: STEAM_FRAGMENT,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.NormalBlending,
    toneMapped: false,
    fog: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 7;

  const scaleVec = new THREE.Vector2();
  onUpdate((dt, time) => {
    mat.uniforms.uTime.value = time;
  });
  return { points, material: mat, scaleVec };
}

/* ------------------------------------------------------------------ *
 *  Drifting ground haze
 * ------------------------------------------------------------------ */

function createGroundHaze() {
  const group = new THREE.Group();
  group.name = 'ground-haze';
  const defs = [
    { x: 9, y: 2.1, z: -20, wx: 48, wy: 9, color: 0x2e7cff, opacity: 0.055, speed: 0.016, phase: 0.2 },
    { x: -14, y: 1.8, z: -38, wx: 52, wy: 8, color: 0x30c8ff, opacity: 0.05, speed: 0.021, phase: 1.1 },
    { x: 18, y: 2.4, z: -62, wx: 58, wy: 10, color: 0xff48c8, opacity: 0.045, speed: 0.013, phase: 2.3 },
    { x: -4, y: 3.0, z: -82, wx: 80, wy: 12, color: 0x3d6cff, opacity: 0.055, speed: 0.018, phase: 3.2 },
    { x: 5, y: 1.5, z: -8, wx: 34, wy: 6, color: 0x4b9bff, opacity: 0.045, speed: 0.024, phase: 4.4 },
    { x: 24, y: 1.2, z: -2, wx: 26, wy: 7, color: 0xff5bd2, opacity: 0.04, speed: 0.02, phase: 5.1 },
  ];
  const items = [];
  for (const d of defs) {
    const sprite = createGlowSprite(d.color, [d.wx, d.wy], d.opacity, { renderOrder: 1 });
    sprite.position.set(d.x, d.y, d.z);
    sprite.layers.set(1);
    group.add(sprite);
    items.push({ sprite, baseX: d.x, baseZ: d.z, speed: d.speed, phase: d.phase, baseOpacity: d.opacity });
  }
  onUpdate((dt, time) => {
    for (const it of items) {
      it.sprite.position.x = it.baseX + Math.sin(time * it.speed * 2.0 + it.phase) * 4.2;
      it.sprite.position.z = it.baseZ + Math.cos(time * it.speed * 1.3 + it.phase) * 2.2;
      it.sprite.material.opacity = it.baseOpacity * (0.84 + 0.16 * Math.sin(time * 0.27 + it.phase));
    }
  });
  return group;
}

/* ------------------------------------------------------------------ *
 *  Entry point
 * ------------------------------------------------------------------ */

export function buildWeather(scene, camera, renderer, options = {}) {
  const root = new THREE.Group();
  root.name = 'weather';
  scene.add(root);

  // rain lives on layer 1 so it is skipped by the planar reflection pass
  const rain = createRain(camera, renderer, 1, options.rainContainment || null);
  root.add(rain);

  const steam = createSteam();
  root.add(steam.points);

  const haze = createGroundHaze();
  root.add(haze);

  // share the steam projection scale with the rain system
  const scaleVec = new THREE.Vector2();
  onUpdate(() => {
    renderer.getDrawingBufferSize(scaleVec);
    const scale = scaleVec.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)));
    steam.material.uniforms.uScale.value = scale;
  });

  return {
    group: root,
    rain,
    steam,
    haze,
    setViewMode(presentation) {
      rain.userData.setContained?.(presentation === 'desk');
    },
  };
}
