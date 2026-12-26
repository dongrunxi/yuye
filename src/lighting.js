import * as THREE from 'three';
import { createEnvironmentSet } from './environment.js';

/**
 * Time-of-day lighting presets for the city.
 *
 * The night preset intentionally mirrors the original scene lighting values
 * so the default look stays familiar. Day and dusk are the new time-of-day
 * baselines; the render lighting stages build on top of them.
 *
 * Positions are world-space light positions (directionals point at the world
 * origin, which is also the initial shadow target until the shadow stage
 * re-centres it).
 */
export const TIME_MODES = {
  night: {
    id: 'night',
    label: '夜晚',
    period: 'NIGHT CITY',
    clock: '23:48',
    skyMode: 0,
    exposure: 1.12,
    clearColor: 0x03060e,
    fogColor: 0x07122a,
    fogDensity: 0.0043,
    environmentIntensity: 0.5,
    hemi: { sky: 0x3156a8, ground: 0x04060e, intensity: 0.62 },
    key: { color: 0x4d74ff, intensity: 1.12, position: [-40, 90, 50] },
    fill: { color: 0xff4fae, intensity: 0.36, position: [60, 40, -40] },
    pointScale: 0.9,
    bloom: { strength: 0.16, radius: 0.35, threshold: 0.85 },
  },
  day: {
    id: 'day',
    label: '白天',
    period: 'DAY CITY',
    clock: '11:20',
    skyMode: 2,
    exposure: 1.08,
    clearColor: 0x6d7e8d,
    fogColor: 0x7a8b9c,
    fogDensity: 0.0026,
    environmentIntensity: 0.95,
    hemi: { sky: 0xc2d2e6, ground: 0x3a424b, intensity: 0.36 },
    key: { color: 0xfff0da, intensity: 1.85, position: [-40, 90, 50] },
    fill: { color: 0x8bb4d4, intensity: 0.2, position: [60, 40, -40] },
    pointScale: 0.55,
    bloom: { strength: 0.16, radius: 0.35, threshold: 0.85 },
  },
  dusk: {
    id: 'dusk',
    label: '黄昏',
    period: 'DUSK CITY',
    clock: '18:42',
    skyMode: 1,
    exposure: 1.06,
    clearColor: 0x1a1421,
    fogColor: 0x3b2b3b,
    fogDensity: 0.0034,
    environmentIntensity: 0.74,
    hemi: { sky: 0x9b86b8, ground: 0x1a1219, intensity: 0.45 },
    key: { color: 0xffa36b, intensity: 1.3, position: [-55, 65, 30] },
    fill: { color: 0x6c7dff, intensity: 0.24, position: [60, 40, -40] },
    pointScale: 0.78,
    bloom: { strength: 0.16, radius: 0.35, threshold: 0.85 },
  },
};

export const TIME_CYCLE = ['night', 'day', 'dusk'];

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/**
 * Small controller that owns the current time-of-day state and applies it to
 * the renderer, fog, sky shader, existing city lights and bloom pass.
 *
 * It deliberately does not touch DOM/UI. main.js drives the button and HUD
 * text from getSnapshot().
 */
export function createTimeOfDaySystem({
  renderer,
  scene,
  sky,
  lights,
  bloomPass,
  initial = 'night',
  onModeChange = null,
}) {
  if (!renderer || !scene || !sky || !lights?.hemi || !lights?.key || !lights?.fill) {
    throw new Error('createTimeOfDaySystem: missing renderer, scene, sky or city lights');
  }

  const pointLights = [];
  scene.traverse((object) => {
    if (object.isPointLight) {
      pointLights.push({ light: object, baseIntensity: object.intensity });
    }
  });

  // Three HDR equirect maps baked to PMREM cubeUV textures (night/day/dusk).
  // The visible sky keeps its shader; these maps feed scene.environment for
  // PBR reflections and softer ambient fill.
  const environment = createEnvironmentSet(renderer);

  const state = { mode: TIME_MODES[initial] ? initial : 'night' };

  function applyMode(modeKey) {
    const mode = TIME_MODES[modeKey];
    if (!mode) throw new Error(`Unknown time mode: ${modeKey}`);

    renderer.toneMappingExposure = mode.exposure;
    renderer.setClearColor(mode.clearColor, 1);

    scene.environment = environment.textures[modeKey];
    scene.environmentIntensity = mode.environmentIntensity;

    if (scene.fog) {
      scene.fog.color.setHex(mode.fogColor);
      scene.fog.density = mode.fogDensity;
    }

    lights.hemi.color.setHex(mode.hemi.sky);
    lights.hemi.groundColor.setHex(mode.hemi.ground);
    lights.hemi.intensity = mode.hemi.intensity;

    lights.key.color.setHex(mode.key.color);
    lights.key.intensity = mode.key.intensity;
    lights.key.position.set(...mode.key.position);

    lights.fill.color.setHex(mode.fill.color);
    lights.fill.intensity = mode.fill.intensity;
    lights.fill.position.set(...mode.fill.position);

    for (const item of pointLights) {
      item.light.intensity = item.baseIntensity * mode.pointScale;
    }

    if (sky?.material?.uniforms?.uMode) {
      sky.material.uniforms.uMode.value = mode.skyMode;
    }

    if (bloomPass) {
      bloomPass.strength = mode.bloom.strength;
      bloomPass.radius = mode.bloom.radius;
      bloomPass.threshold = mode.bloom.threshold;
    }

    state.mode = modeKey;
    // Consumers that own work lights / view-specific atmosphere (the desk
    // terrarium, fog scaling) can react after every mode switch, including the
    // initial one. The callback must not call back into setMode().
    if (typeof onModeChange === 'function') onModeChange(modeKey, mode);
    return mode;
  }

  function getSnapshot() {
    const mode = TIME_MODES[state.mode];
    const index = TIME_CYCLE.indexOf(state.mode);
    const nextId = TIME_CYCLE[(index + 1) % TIME_CYCLE.length];
    return {
      mode: mode.id,
      config: mode,
      next: TIME_MODES[nextId],
    };
  }

  function setMode(modeKey) {
    applyMode(modeKey);
    return getSnapshot();
  }

  function cycle() {
    const index = TIME_CYCLE.indexOf(state.mode);
    const nextId = TIME_CYCLE[(index + 1) % TIME_CYCLE.length];
    return setMode(nextId);
  }

  applyMode(state.mode);

  return {
    modes: TIME_MODES,
    order: TIME_CYCLE,
    getMode: () => state.mode,
    getSnapshot,
    setMode,
    cycle,
    /** Exposed for later lighting stages (shadows/post). */
    applyMode,
    environment,
    pointLights: pointLights.map((item) => item.light),
    helpers: { clamp },
  };
}
