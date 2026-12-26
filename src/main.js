import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { clamp, updateSignMaterials, updaters } from './core.js';
import { createSky } from './sky.js';
import { buildCity } from './city.js';
import { buildTransit } from './transit.js';
import { buildPeople } from './people.js';
import { buildWeather } from './weather.js';
import { setTextureAnisotropy } from './textures.js';
import { mergeStaticMeshes } from './merge.js';
import { createTimeOfDaySystem } from './lighting.js';
import { setupSceneShadows } from './shadows.js';
import { createGtaoPass } from './post.js';
import { buildTerrarium, TERRARIUM } from './terrarium.js';

const STAGE = document.getElementById('stage');
const LOADING = document.getElementById('loading');
const LOADER_STEP = document.getElementById('loader-step');
const LOADER_PCT = document.getElementById('loader-pct');
const ABOUT = document.getElementById('about');
const HINT = document.getElementById('hint');
const VIEW_TAG_TEXT = document.getElementById('view-tag-text');
const PRESET_BUTTONS = [...document.querySelectorAll('.preset-btn')];
const BTN_TIME = document.getElementById('btn-time');
const TIME_LABEL = document.getElementById('time-label');
const PERIOD_LABEL = document.getElementById('period-label');
const CLOCK_LABEL = document.getElementById('clock-label');
const SCENE_VEIL = document.getElementById('scene-veil');
const INTERACT_TIP = document.getElementById('interact-tip');

const VIEWS = {
  street: {
    position: new THREE.Vector3(0.2, 2.55, 36),
    target: new THREE.Vector3(1.2, 12.2, -62),
    tag: 'CAM_01 · STREET LEVEL',
  },
  skyline: {
    position: new THREE.Vector3(18, 13.5, 9),
    target: new THREE.Vector3(8, 23, -98),
    tag: 'CAM_02 · TOWER SKYLINE',
  },
  aerial: {
    position: new THREE.Vector3(-42, 60, 48),
    target: new THREE.Vector3(2, 17, -72),
    tag: 'CAM_03 · AERIAL OVERVIEW',
  },
};

// A portrait phone has roughly half the horizontal field of view of a 16:9
// monitor. Pull the starting camera back and widen the lens so the whale,
// tower and courier all stay in frame.
const MOBILE_STREET = {
  position: new THREE.Vector3(0.6, 3.0, 48),
  target: new THREE.Vector3(0.9, 14.0, -62),
  tag: 'CAM_01 · STREET LEVEL',
};

// The display tank is viewed from just outside/above the desk. The city is
// untouched inside; only the observation camera and the new studio room are
// around it. FOV 42 gives a product-shot lens on desktop; portrait keeps the
// same orbit distance and widens to FOV 50 so the glass tank fits the frame.
const DESK_VIEW = {
  position: new THREE.Vector3(580, 530, 1340),
  target: new THREE.Vector3(0, 95, -60),
  tag: 'CAM_00 · DESK TERRARIUM',
};
const MOBILE_DESK_FACTOR = 1.0;

// Presentation-specific camera and interaction limits. The three original
// street cameras keep their exact old envelopes.
const CITY_CONTROLS = { minDistance: 6.5, maxDistance: 185, minPolar: 0.16, maxPolar: Math.PI * 0.57 };
const DESK_CONTROLS = { minDistance: 420, maxDistance: 1600, minPolar: 0.14, maxPolar: Math.PI * 0.49 };
const CITY_TARGET = { x: [-18, 18], y: [1, 50], z: [-115, 42] };
const DESK_TARGET = { x: [-250, 250], y: [0, 150], z: [-80, 160] };
const DESK_AO = { radius: 7.0, thickness: 3.5 };
const DESK_FOG_SCALE = 0.06;

function isPortraitAspect(aspect) {
  return aspect < 0.8;
}

function viewForAspect(name, aspect) {
  if (name === 'desk') {
    if (!isPortraitAspect(aspect)) return DESK_VIEW;
    return {
      position: DESK_VIEW.target
        .clone()
        .add(DESK_VIEW.position.clone().sub(DESK_VIEW.target).multiplyScalar(MOBILE_DESK_FACTOR)),
      target: DESK_VIEW.target.clone(),
      tag: DESK_VIEW.tag,
    };
  }
  const base = VIEWS[name];
  if (!base) return base;
  if (!isPortraitAspect(aspect)) return base;
  if (name === 'street') return MOBILE_STREET;
  // Pull skyline and aerial presets back a little for a narrow frame.
  const factor = name === 'aerial' ? 1.14 : 1.28;
  return {
    position: base.target.clone().add(base.position.clone().sub(base.target).multiplyScalar(factor)),
    target: base.target.clone(),
    tag: base.tag,
  };
}

function fovForAspect(aspect, isDesk = false) {
  if (isDesk) return isPortraitAspect(aspect) ? 50 : 42;
  return isPortraitAspect(aspect) ? 67 : 59;
}

const GRADE_SHADER = {
  name: 'CinemaGradeShader',
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uAberration: { value: 0.001 },
    uGrain: { value: 0.026 },
    uVignette: { value: 0.3 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uResolution;
    uniform float uAberration;
    uniform float uGrain;
    uniform float uVignette;
    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 c = vUv - 0.5;
      float r2 = dot(c, c);

      // Lens chromatic aberration, stronger toward the corners.
      vec2 shift = c * uAberration * (0.35 + r2 * 3.2);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + shift).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - shift).b;

      // Deep cool shadows and gentle highlight roll-off.
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col, col * vec3(0.95, 1.0, 1.08), smoothstep(0.12, 0.95, lum) * 0.45);
      col += vec3(0.0012, 0.0028, 0.0065) * (1.0 - smoothstep(0.0, 0.3, lum));

      // Vignette.
      vec2 vc = c * vec2(1.02, 1.08);
      float vig = 1.0 - smoothstep(0.34, 0.82, length(vc));
      col *= mix(1.0 - uVignette, 1.0, vig);

      // Animated 35mm grain. It lives mostly in the shadows to keep neon crisp.
      float grain = hash(vUv * uResolution.xy * 0.6 + vec2(fract(uTime) * 131.7, fract(uTime * 0.73) * 97.3)) - 0.5;
      col += grain * uGrain * (0.62 + 0.38 * (1.0 - clamp(lum, 0.0, 1.0)));

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `,
};

function setLoader(step, pct) {
  if (LOADER_STEP) LOADER_STEP.textContent = step;
  if (LOADER_PCT) LOADER_PCT.textContent = String(pct).padStart(2, '0');
  LOADING?.style.setProperty('--load-progress', `${pct}%`);
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

function showFatalError(error) {
  console.error('[neon-rain]', error);
  const panel = document.getElementById('webgl-error');
  if (panel) panel.hidden = false;
  LOADING?.classList.add('is-hidden');
  document.body.classList.add('is-ready');
}

async function init() {
  if (!STAGE) throw new Error('Missing #stage');
  if (!window.WebGL2RenderingContext) {
    throw new Error('WebGL 2 is not available in this browser.');
  }

  const width = STAGE.clientWidth || window.innerWidth;
  const height = STAGE.clientHeight || window.innerHeight;
  const isSmallScreen = Math.min(window.screen.width, window.screen.height) < 760;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.2 : 1.35);

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  STAGE.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    stencil: false,
    depth: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  renderer.setClearColor(0x03060e, 1);
  setTextureAnisotropy(Math.min(8, renderer.capabilities.getMaxAnisotropy()));

  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    showFatalError(new Error('WebGL context lost'));
  });

  const scene = new THREE.Scene();
  scene.name = 'NeonRainCity';
  scene.fog = new THREE.FogExp2(0x07122a, 0.0043);

  const aspect = width / height;
  // The page opens on the glass display case; the original three street
  // cameras remain one click away. presentation switches at the midpoint of a
  // short veil while the desk/tank and the city sky trade places.
  let presentation = 'desk';
  const initialView = viewForAspect('desk', aspect);
  const camera = new THREE.PerspectiveCamera(fovForAspect(aspect, true), aspect, 5, 12000);
  camera.position.copy(initialView.position);
  camera.layers.enable(1); // neon, people, rain, light pools – visible to the main camera
  camera.layers.enable(2); // the indoor studio shell and its workbench props
  camera.lookAt(initialView.target);

  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(initialView.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.058;
  controls.rotateSpeed = 0.5;
  controls.zoomSpeed = 0.82;
  controls.panSpeed = 0.65;
  controls.screenSpacePanning = true;
  controls.minDistance = DESK_CONTROLS.minDistance;
  controls.maxDistance = DESK_CONTROLS.maxDistance;
  controls.minPolarAngle = DESK_CONTROLS.minPolar;
  controls.maxPolarAngle = DESK_CONTROLS.maxPolar;
  controls.update();

  // Post-processing: HDR scene -> GTAO -> bloom -> cinematic grade -> ACES output -> SMAA
  const target = new THREE.WebGLRenderTarget(width * pixelRatio, height * pixelRatio, {
    type: THREE.HalfFloatType,
    samples: 4,
  });
  const composer = new EffectComposer(renderer, target);
  composer.setPixelRatio(pixelRatio);
  composer.setSize(width, height);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.4, 0.56, 0.74);
  composer.addPass(bloomPass);

  const gradePass = new ShaderPass(GRADE_SHADER);
  gradePass.uniforms.uResolution.value.set(width * pixelRatio, height * pixelRatio);
  composer.addPass(gradePass);
  composer.addPass(new OutputPass());
  // Display-referred SMAA after ACES/OutputPass: it cleans up thin neon,
  // glass and silhouette edges in the final sRGB image without softening the
  // linear-grade stage. Adaptive quality disables it at the lowest tier.
  const smaaPass = new SMAAPass(width, height);
  composer.addPass(smaaPass);

  // ---- build the world in visible stages so the loader can breathe ----
  setLoader('IGNITING SKY DOME', 10);
  await nextFrame();
  const sky = createSky(scene);

  setLoader('COMPILING NEON GRID', 24);
  await nextFrame();
  const city = buildCity(scene, scene.fog);
  const cityMergeStats = mergeStaticMeshes(city.group, { name: 'city-static' });

  setLoader('ROUTING TRANSIT LINES', 46);
  await nextFrame();
  const transit = buildTransit(scene);

  setLoader('WAKING THE NIGHT WALKERS', 65);
  await nextFrame();
  const people = buildPeople(scene);

  setLoader('LETTING IT RAIN', 84);
  await nextFrame();
  const weather = buildWeather(scene, camera, renderer, {
    // From the desk camera all rain is kept inside the glass. The original
    // street cameras keep the exact old camera-following rain system.
    rainContainment: {
      // Anchor at the tank centre so the strong near/mid layers sit in front
      // of the city instead of only behind it. 2x keeps every layer, wind
      // included, inside the 472 x 608 x 185 interior.
      anchor: new THREE.Vector3(0, 0, 0),
      scale: 2.0,
      depthMax: 5000,
      sizeGain: 1.8,
    },
  });

  setLoader('SEALING THE TERRARIUM', 91);
  await nextFrame();
  const terrarium = buildTerrarium({ scene, sky });

  setLoader('FINALIZING EXPOSURE', 95);
  await nextFrame();

  // ---- GTAO: insert between scene render and bloom ----
  const gtaoPass = createGtaoPass({ scene, camera, sky, width, height });
  composer.insertPass(gtaoPass, 1);

  // ---- key-light shadows on opaque lit geometry only ----
  const shadowSetup = setupSceneShadows({
    renderer,
    scene,
    sky,
    keyLight: city.lights.key,
    city,
  });

  // The wet-road shader owns its own fog uniforms. In the room view the city
  // is much farther away, so those uniforms need the same view-scaled density
  // as the scene fog; when the street cameras return we restore the exact old
  // values so their look (including day/dusk) stays bit-for-bit familiar.
  const wetRoad = city.group.getObjectByName('WetRoad');
  const wetRoadUniforms = wetRoad?.material?.uniforms || null;
  const roadFogBase = wetRoadUniforms
    ? {
        color: wetRoadUniforms.uFogColor.value.clone(),
        density: wetRoadUniforms.uFogDensity.value,
      }
    : null;

  const applySceneForMode = (mode) => {
    const isDesk = presentation === 'desk';
    const fogScale = isDesk ? DESK_FOG_SCALE : 1;
    // The desk diorama is a studio-lit miniature, not the street-level night
    // the exposure preset was tuned for. Lift only the night desk presentation
    // slightly; the original in-tank exposure remains untouched.
    renderer.toneMappingExposure = mode.exposure * (isDesk && mode.id === 'night' ? 1.14 : 1);
    if (scene.fog) scene.fog.density = mode.fogDensity * fogScale;
    if (wetRoadUniforms) {
      if (isDesk) {
        wetRoadUniforms.uFogColor.value.setHex(mode.fogColor);
        wetRoadUniforms.uFogDensity.value = mode.fogDensity * fogScale;
      } else {
        wetRoadUniforms.uFogColor.value.copy(roadFogBase.color);
        wetRoadUniforms.uFogDensity.value = roadFogBase.density;
      }
    }
  };

  // ---- time of day (night is the default look; day/dusk are additive) ----
  const timeOfDay = createTimeOfDaySystem({
    renderer,
    scene,
    sky,
    lights: city.lights,
    bloomPass,
    initial: 'night',
    onModeChange: (modeKey, mode) => {
      terrarium.setTimeMode(modeKey);
      applySceneForMode(mode);
    },
  });

  function applyPresentation(name) {
    presentation = name === 'desk' ? 'desk' : 'city';
    const isDesk = presentation === 'desk';
    const mode = timeOfDay.getSnapshot().config;
    terrarium.setPresentation(presentation);
    sky.mesh.visible = !isDesk;
    weather.setViewMode?.(presentation);
    applySceneForMode(mode);
    const limits = isDesk ? DESK_CONTROLS : CITY_CONTROLS;
    controls.minDistance = limits.minDistance;
    controls.maxDistance = limits.maxDistance;
    controls.minPolarAngle = limits.minPolar;
    controls.maxPolarAngle = limits.maxPolar;
    gtaoPass.updateGtaoMaterial(
      isDesk
        ? { radius: DESK_AO.radius, thickness: DESK_AO.thickness }
        : { radius: 0.35, thickness: 1.0 },
    );
    camera.near = isDesk ? 5 : 0.12;
    camera.far = isDesk ? 12000 : 1000;
    camera.updateProjectionMatrix();
  }

  applyPresentation('desk');
  controls.update();

  const refreshTimeUi = () => {
    const { mode, config, next } = timeOfDay.getSnapshot();
    if (BTN_TIME) {
      BTN_TIME.dataset.mode = config.id;
      BTN_TIME.setAttribute('aria-label', `切换时段，当前${config.label}`);
      BTN_TIME.title = `切换时段：${config.label} → ${next.label}`;
    }
    if (TIME_LABEL) TIME_LABEL.textContent = config.label;
    if (PERIOD_LABEL) PERIOD_LABEL.textContent = config.period;
    if (CLOCK_LABEL) CLOCK_LABEL.textContent = config.clock;
    document.body.dataset.time = config.id;
    return mode;
  };
  const advanceTime = () => {
    timeOfDay.cycle();
    refreshTimeUi();
  };
  refreshTimeUi();
  BTN_TIME?.addEventListener('click', advanceTime);

  // ---- responsive ----
  const resize = () => {
    const w = STAGE.clientWidth || window.innerWidth;
    const h = STAGE.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.fov = fovForAspect(camera.aspect, presentation === 'desk');
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(currentPixelRatio);
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    gradePass.uniforms.uResolution.value.set(w * currentPixelRatio, h * currentPixelRatio);
    bloomPass.setSize(w, h);
  };
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 80);
  });
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 80);
    }).observe(STAGE);
  }

  // ---- interface ----
  let activeTween = null;
  let hintHidden = false;
  let transitioning = false;
  let pointerStart = null;
  const activePointers = new Set();
  const interactionRaycaster = new THREE.Raycaster();
  interactionRaycaster.layers.enable(TERRARIUM.roomLayer);
  const interactionPointer = new THREE.Vector2();

  // Keep the lens out of the buildings: if the orbit path cuts through a
  // block, the camera smoothly rises above its roof instead of clipping inside.
  const keepCameraClear = (dt) => {
    const p = camera.position;
    let floor = 0.72;
    const boxes = city.collisionBoxes;
    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      if (p.x > b.minX && p.x < b.maxX && p.z > b.minZ && p.z < b.maxZ) {
        if (b.top > floor) floor = b.top;
      }
    }
    if (p.y < floor) {
      // Exponential ease, fast enough to feel responsive but never a hard pop.
      p.y += (floor - p.y) * (1 - Math.exp(-dt * 9));
      if (floor - p.y < 0.025) p.y = floor;
      camera.lookAt(controls.target);
    }
  };

  const hideHint = () => {
    if (hintHidden) return;
    hintHidden = true;
    HINT?.classList.add('is-hidden');
  };
  window.setTimeout(hideHint, 9000);

  const hideInteractionTip = () => {
    INTERACT_TIP?.classList.remove('is-visible');
    if (INTERACT_TIP) INTERACT_TIP.textContent = '';
    canvas.style.cursor = '';
  };

  const pickInteraction = (clientX, clientY) => {
    if (presentation !== 'desk' || transitioning || activeTween) return null;
    if (!terrarium.interactionTargets?.length) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    interactionPointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    interactionPointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    interactionRaycaster.setFromCamera(interactionPointer, camera);
    const hits = interactionRaycaster.intersectObjects(terrarium.interactionTargets, false);
    return hits.length ? hits[0].object.userData.interaction : null;
  };

  const updateHoverAt = (clientX, clientY, pointerType = 'mouse') => {
    if (pointerType === 'touch') {
      hideInteractionTip();
      return;
    }
    const id = pickInteraction(clientX, clientY);
    if (!id || !INTERACT_TIP) {
      hideInteractionTip();
      return;
    }
    const label = terrarium.getInteractionLabel(id);
    if (!label) {
      hideInteractionTip();
      return;
    }
    INTERACT_TIP.textContent = label;
    INTERACT_TIP.classList.add('is-visible');
    canvas.style.cursor = 'pointer';
    const x = Math.max(12, Math.min(window.innerWidth - INTERACT_TIP.offsetWidth - 12, clientX + 16));
    const y = Math.max(12, Math.min(window.innerHeight - INTERACT_TIP.offsetHeight - 12, clientY + 18));
    INTERACT_TIP.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const setActivePreset = (name) => {
    for (const btn of PRESET_BUTTONS) {
      btn.classList.toggle('is-active', btn.dataset.view === name);
    }
  };

  const currentAspect = () =>
    (STAGE.clientWidth || window.innerWidth) / (STAGE.clientHeight || window.innerHeight);

  const jumpTo = (name) => {
    const view = viewForAspect(name, currentAspect());
    if (!view) return;
    activeTween = null;
    camera.position.copy(view.position);
    controls.target.copy(view.target);
    applyPresentation(name === 'desk' ? 'desk' : 'city');
    camera.fov = fovForAspect(currentAspect(), name === 'desk');
    camera.updateProjectionMatrix();
    camera.lookAt(controls.target);
    setActivePreset(name);
    if (VIEW_TAG_TEXT) VIEW_TAG_TEXT.textContent = view.tag;
    hideHint();
    hideInteractionTip();
    controls.enabled = true;
    controls.update();
  };

  const veilTo = (name, effect = 'cut') => {
    // Cross-presentation cuts go through a short dark veil: the city sky and
    // the studio shell swap while the frame is black, so the camera never flies
    // through a room wall or a 6 m sky sphere. The wheel-triggered scale cross
    // uses a soft lens flash instead, to read as passing through the glass.
    if (!SCENE_VEIL) {
      jumpTo(name);
      return;
    }
    transitioning = true;
    activeTween = null;
    controls.enabled = false;
    STAGE.classList.remove('is-dragging');
    hideHint();
    hideInteractionTip();
    SCENE_VEIL.classList.toggle('is-scale', effect === 'scale');
    SCENE_VEIL.classList.add('is-active');
    window.setTimeout(() => {
      jumpTo(name);
      controls.enabled = false;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          SCENE_VEIL.classList.remove('is-active');
          window.setTimeout(() => {
            transitioning = false;
            controls.enabled = true;
            controls.update();
            SCENE_VEIL.classList.remove('is-scale');
          }, 380);
        });
      });
    }, 260);
  };

  const flyTo = (name, duration = 1.9) => {
    if (transitioning) return;
    const view = viewForAspect(name, currentAspect());
    if (!view) return;
    const targetPresentation = name === 'desk' ? 'desk' : 'city';
    if (targetPresentation !== presentation) {
      veilTo(name);
      return;
    }
    activeTween = {
      elapsed: 0,
      duration,
      fromPos: camera.position.clone(),
      toPos: view.position.clone(),
      fromTarget: controls.target.clone(),
      toTarget: view.target.clone(),
    };
    controls.enabled = false;
    hideInteractionTip();
    setActivePreset(name);
    if (VIEW_TAG_TEXT) VIEW_TAG_TEXT.textContent = view.tag;
    hideHint();
  };

  // Wheel-driven scale crossing. The capture-phase listener reads the distance
  // before OrbitControls sees the same wheel event: at the 420 mm desk limit a
  // further zoom-in enters the tank, and at the 185 unit city limit a further
  // zoom-out exits to the workbench. Buttons and the old camera tweens remain.
  window.addEventListener('wheel', (event) => {
    if (event.target !== canvas || event.ctrlKey || event.metaKey) return;
    if (transitioning || activeTween || !controls.enabled) return;
    const direction = Math.sign(event.deltaY);
    if (!direction) return;
    const distance = camera.position.distanceTo(controls.target);
    if (presentation === 'desk' && direction < 0 && distance <= controls.minDistance + 0.6) {
      veilTo('street', 'scale');
    } else if (presentation === 'city' && direction > 0 && distance >= controls.maxDistance - 0.6) {
      veilTo('desk', 'scale');
    }
  }, { capture: true, passive: true });

  setActivePreset('desk');
  for (const btn of PRESET_BUTTONS) {
    btn.addEventListener('click', () => flyTo(btn.dataset.view));
  }

  document.getElementById('btn-reset')?.addEventListener('click', () => flyTo('desk', 1.7));

  const updateFullscreenIcon = () => {
    const btn = document.getElementById('btn-fullscreen');
    if (!btn) return;
    const active = Boolean(document.fullscreenElement);
    btn.setAttribute('aria-label', active ? '退出全屏' : '切换全屏');
    btn.setAttribute('title', active ? '退出全屏' : '切换全屏');
  };
  document.getElementById('btn-fullscreen')?.addEventListener('click', async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch (error) {
      console.warn('[neon-rain] fullscreen unavailable', error);
    }
  });
  document.addEventListener('fullscreenchange', updateFullscreenIcon);

  document.getElementById('btn-info')?.addEventListener('click', () => {
    if (!ABOUT) return;
    if (typeof ABOUT.showModal === 'function') ABOUT.showModal();
    else ABOUT.setAttribute('open', '');
  });
  document.getElementById('btn-close-about')?.addEventListener('click', () => {
    if (!ABOUT) return;
    if (typeof ABOUT.close === 'function') ABOUT.close();
    else ABOUT.removeAttribute('open');
  });
  ABOUT?.addEventListener('click', (event) => {
    if (event.target === ABOUT && typeof ABOUT.close === 'function') ABOUT.close();
  });

  window.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (ABOUT?.open) return;
    const key = event.key.toLowerCase();
    if (transitioning) return;
    if (key === 'r') flyTo('desk', 1.7);
    if (key === 'h') hideHint();
    if (key === 't') advanceTime();
  });

  const markFreeView = () => {
    if (activeTween || transitioning) return;
    setActivePreset('');
    if (VIEW_TAG_TEXT) VIEW_TAG_TEXT.textContent = 'FREE CAMERA · ORBIT';
    hideHint();
  };

  canvas.addEventListener('pointerdown', (event) => {
    if (transitioning) return;
    if (activeTween) {
      activeTween = null;
      controls.enabled = true;
      controls.update();
    }
    activePointers.add(event.pointerId);
    if (activePointers.size > 1) {
      // A second finger/button means a pinch or another multi-touch gesture,
      // not an object click.
      pointerStart = null;
      markFreeView();
    } else {
      pointerStart = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        moved: false,
        canClick: event.button === 0,
      };
    }
    STAGE.classList.add('is-dragging');
    hideHint();
    hideInteractionTip();
  });

  canvas.addEventListener('pointermove', (event) => {
    if (pointerStart && pointerStart.id === event.pointerId) {
      if (!pointerStart.moved) {
        const dx = event.clientX - pointerStart.x;
        const dy = event.clientY - pointerStart.y;
        if (Math.hypot(dx, dy) > 5) {
          pointerStart.moved = true;
          pointerStart.canClick = false;
          hideInteractionTip();
          markFreeView();
        }
      }
      return;
    }
    if (activePointers.size > 0) return;
    updateHoverAt(event.clientX, event.clientY, event.pointerType);
  });

  window.addEventListener('pointerup', (event) => {
    activePointers.delete(event.pointerId);
    if (activePointers.size === 0) STAGE.classList.remove('is-dragging');
    const candidate = pointerStart && pointerStart.id === event.pointerId ? pointerStart : null;
    if (candidate) {
      pointerStart = null;
      if (
        !candidate.moved &&
        candidate.canClick &&
        event.button === 0 &&
        presentation === 'desk' &&
        !transitioning
      ) {
        const id = pickInteraction(event.clientX, event.clientY);
        if (id) {
          terrarium.triggerInteraction(id);
          if (event.pointerType !== 'touch') updateHoverAt(event.clientX, event.clientY, event.pointerType);
          return;
        }
      }
    }
    if (event.pointerType !== 'touch' && event.target === canvas) {
      updateHoverAt(event.clientX, event.clientY, event.pointerType);
    } else {
      hideInteractionTip();
    }
  });

  window.addEventListener('pointercancel', (event) => {
    activePointers.delete(event.pointerId);
    if (pointerStart?.id === event.pointerId) pointerStart = null;
    if (activePointers.size === 0) STAGE.classList.remove('is-dragging');
    hideInteractionTip();
  });
  canvas.addEventListener('pointerleave', () => {
    if (activePointers.size === 0) hideInteractionTip();
  });
  canvas.addEventListener('wheel', () => {
    if (activeTween || transitioning) return;
    hideHint();
  }, { passive: true });
  controls.addEventListener('end', () => STAGE.classList.remove('is-dragging'));

  // ---- render loop ----
  const clock = new THREE.Clock();
  let elapsed = 0;
  let fpsFrames = 0;
  let fpsAccum = 0;
  let qualityLevel = 0;
  let currentPixelRatio = pixelRatio;
  let running = true;

  const render = () => {
    if (!running) return;
    if (document.hidden) {
      clock.getDelta();
      requestAnimationFrame(render);
      return;
    }

    requestAnimationFrame(render);
    const rawDelta = clock.getDelta();
    const dt = Math.min(rawDelta, 0.05);
    elapsed += dt;

    if (activeTween) {
      activeTween.elapsed += dt;
      const t = clamp(activeTween.elapsed / activeTween.duration, 0, 1);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      camera.position.lerpVectors(activeTween.fromPos, activeTween.toPos, eased);
      controls.target.lerpVectors(activeTween.fromTarget, activeTween.toTarget, eased);
      camera.lookAt(controls.target);
      if (t >= 1) {
        controls.enabled = true;
        activeTween = null;
        controls.update();
      }
    } else if (presentation === 'desk') {
      // Keep the orbit target on/around the display tank rather than letting a
      // pan push the camera through the studio wall.
      controls.target.x = clamp(controls.target.x, DESK_TARGET.x[0], DESK_TARGET.x[1]);
      controls.target.y = clamp(controls.target.y, DESK_TARGET.y[0], DESK_TARGET.y[1]);
      controls.target.z = clamp(controls.target.z, DESK_TARGET.z[0], DESK_TARGET.z[1]);
      controls.update();
    } else {
      // keep the target inside the city and the lens above the wet asphalt
      controls.target.x = clamp(controls.target.x, CITY_TARGET.x[0], CITY_TARGET.x[1]);
      controls.target.y = clamp(controls.target.y, CITY_TARGET.y[0], CITY_TARGET.y[1]);
      controls.target.z = clamp(controls.target.z, CITY_TARGET.z[0], CITY_TARGET.z[1]);
      controls.update();
      keepCameraClear(dt);
    }

    for (const update of updaters) update(dt, elapsed);
    updateSignMaterials(elapsed);

    sky.material.uniforms.uTime.value = elapsed;
    gradePass.uniforms.uTime.value = elapsed;

    composer.render(dt);

    // Gentle adaptive quality if the machine is genuinely struggling:
    // pixel ratio + shadow map + GTAO + SMAA share the same two-step fallback.
    // Long frame gaps mean the tab was throttled/backgrounded, not that the
    // GPU is slow, so those samples are discarded.
    if (rawDelta < 0.12) {
      fpsFrames++;
      fpsAccum += rawDelta;
    } else {
      fpsFrames = 0;
      fpsAccum = 0;
    }
    if (fpsAccum > 3.5) {
      const fps = fpsFrames / fpsAccum;
      if (fps < 28 && qualityLevel < 2 && !activeTween) {
        qualityLevel++;
        currentPixelRatio = qualityLevel === 1 ? Math.min(currentPixelRatio, 1) : 0.82;
        shadowSetup.setQuality(qualityLevel);
        gtaoPass.setQuality(qualityLevel);
        smaaPass.enabled = qualityLevel < 2;
        renderer.setPixelRatio(currentPixelRatio);
        composer.setPixelRatio(currentPixelRatio);
        composer.setSize(STAGE.clientWidth || window.innerWidth, STAGE.clientHeight || window.innerHeight);
        gradePass.uniforms.uResolution.value.set(
          (STAGE.clientWidth || window.innerWidth) * currentPixelRatio,
          (STAGE.clientHeight || window.innerHeight) * currentPixelRatio,
        );
        bloomPass.setSize(STAGE.clientWidth || window.innerWidth, STAGE.clientHeight || window.innerHeight);
      }
      fpsFrames = 0;
      fpsAccum = 0;
    }
  };

  // one synchronous first frame before revealing the page
  for (const update of updaters) update(0, 0);
  sky.material.uniforms.uTime.value = 0;
  composer.render(0);
  renderer.compile(scene, camera);

  setLoader('TERRARIUM ONLINE', 100);
  document.getElementById('loader-step').textContent = 'TERRARIUM ONLINE';
  await nextFrame();
  document.body.classList.remove('is-loading');
  document.body.classList.add('is-ready');
  window.__NEON_CITY__ = {
    scene,
    camera,
    controls,
    renderer,
    composer,
    city,
    transit,
    people,
    weather,
    terrarium,
    timeOfDay,
    shadows: shadowSetup,
    gtaoPass,
    smaaPass,
    get presentation() {
      return presentation;
    },
    /** Current effective GTAO values; radius/thickness are view-dependent. */
    ambientOcclusion: {
      get radius() {
        return gtaoPass.gtaoMaterial.uniforms.radius.value;
      },
      get thickness() {
        return gtaoPass.gtaoMaterial.uniforms.thickness.value;
      },
      get samples() {
        return gtaoPass.gtaoMaterial.defines.SAMPLES;
      },
      blendIntensity: gtaoPass.blendIntensity,
      reference: {
        radius: 0.35,
        thickness: 1.0,
        samples: 16,
        blendIntensity: 0.85,
        deskRadius: DESK_AO.radius,
        deskThickness: DESK_AO.thickness,
        deskFogScale: DESK_FOG_SCALE,
      },
    },
    /** Internal QA hooks: freeze/resume the RAF-driven simulation. */
    pause: () => { running = false; },
    resume: () => {
      if (!running) {
        running = true;
        clock.getDelta();
        requestAnimationFrame(render);
      }
    },
    setView: (name, duration = 1.7) => {
      if (name === 'desk' || VIEWS[name]) flyTo(name, duration);
    },
    mergeStats: { city: cityMergeStats },
    stats: {
      drawCalls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      programs: renderer.info.programs?.length || 0,
    },
  };
  render();
}

init().catch((error) => {
  showFatalError(error);
});
