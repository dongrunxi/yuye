import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const CASE_MARGIN = 0.28;
const MIN_CASE_W = 1.35;
const MIN_CASE_H = 1.2;
const MIN_CASE_D = 1.0;
const CAMERA_FOV = 38;

function createBackdropTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // A quiet studio void: soft blue-grey pool in the middle, ink at the edges.
  const base = ctx.createLinearGradient(0, 0, 0, 1024);
  base.addColorStop(0, '#070c16');
  base.addColorStop(0.5, '#080d18');
  base.addColorStop(1, '#03050a');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 1024, 1024);

  const halo = ctx.createRadialGradient(512, 420, 40, 512, 460, 610);
  halo.addColorStop(0, 'rgba(48, 92, 134, 0.55)');
  halo.addColorStop(0.32, 'rgba(31, 65, 104, 0.34)');
  halo.addColorStop(0.68, 'rgba(12, 24, 44, 0.14)');
  halo.addColorStop(1, 'rgba(2, 4, 9, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 1024, 1024);

  const rim = ctx.createRadialGradient(180, 180, 0, 180, 180, 520);
  rim.addColorStop(0, 'rgba(83, 116, 180, 0.22)');
  rim.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, 1024, 1024);

  // Fine dithering prevents banding across the smooth gradient.
  const image = ctx.getImageData(0, 0, 1024, 1024);
  const data = image.data;
  let seed = 918273;
  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const n = ((seed >>> 16) & 255) / 255 - 0.5;
    const lift = n * 2.2;
    data[i] = Math.max(0, Math.min(255, data[i] + lift));
    data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + lift));
    data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + lift));
  }
  ctx.putImageData(image, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createRadialAlphaTexture(innerColor, outerColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.35, innerColor);
  g.addColorStop(1, outerColor);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * The clean "asset stage": a dark studio void, soft key light with shadows,
 * a camera-orbit rig and a reusable glass showcase case.
 */
export function createStudio(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    stencil: false,
    depth: true,
    powerPreference: 'high-performance',
  });
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x05080f, 1);

  const scene = new THREE.Scene();
  scene.background = createBackdropTexture();

  const camera = new THREE.PerspectiveCamera(CAMERA_FOV, window.innerWidth / window.innerHeight, 0.05, 80);
  camera.position.set(4.8, 3.3, 6.8);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.075;
  controls.rotateSpeed = 0.62;
  controls.zoomSpeed = 0.8;
  controls.enablePan = false;
  controls.minDistance = 1.3;
  controls.maxDistance = 22;
  controls.minPolarAngle = 0.12;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.autoRotateSpeed = 0.8;
  controls.target.set(0, 1.4, 0);
  controls.update();

  // ---- environment & studio lights ----
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.03).texture;
  scene.environmentIntensity = 0.5;
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0x93bfff, 0x04070e, 0.85);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xe6f3ff, 2.15);
  key.position.set(3.4, 6.2, 4.2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 26;
  key.shadow.camera.left = -4.2;
  key.shadow.camera.right = 4.2;
  key.shadow.camera.top = 4.2;
  key.shadow.camera.bottom = -4.2;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.025;
  scene.add(key, key.target);

  const rimCyan = new THREE.DirectionalLight(0x3fccff, 1.55);
  rimCyan.position.set(-4.2, 3.2, -4.5);
  scene.add(rimCyan, rimCyan.target);

  const rimPink = new THREE.DirectionalLight(0xff58cd, 0.75);
  rimPink.position.set(4.6, 2.0, -3.8);
  scene.add(rimPink, rimPink.target);

  // ---- floor dressing (shadow catcher, light pool, soft contact blob) ----
  const lightPoolTexture = createRadialAlphaTexture('rgba(255,255,255,0.9)', 'rgba(255,255,255,0)');
  const floorPool = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({
      map: lightPoolTexture,
      color: 0x2c5f9f,
      transparent: true,
      opacity: 0.17,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  floorPool.rotation.x = -Math.PI / 2;
  floorPool.position.set(0, -0.006, 0);
  floorPool.scale.set(8.5, 8.5, 1);
  floorPool.renderOrder = 0;
  scene.add(floorPool);

  const shadowPlane = new THREE.Mesh(
    new THREE.CircleGeometry(1, 48),
    new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.38, transparent: true, depthWrite: false }),
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, -0.003, 0);
  shadowPlane.scale.set(5.2, 5.2, 1);
  shadowPlane.receiveShadow = true;
  shadowPlane.renderOrder = 1;
  scene.add(shadowPlane);

  const blobTexture = createRadialAlphaTexture('rgba(0,0,0,0.72)', 'rgba(0,0,0,0)');
  const contactBlob = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({
      map: blobTexture,
      color: 0x000000,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  contactBlob.rotation.x = -Math.PI / 2;
  contactBlob.position.set(0, -0.001, 0);
  contactBlob.scale.set(2.2, 2.2, 1);
  contactBlob.renderOrder = 2;
  scene.add(contactBlob);

  // ---- asset mounting ----
  const assetMount = new THREE.Group();
  assetMount.name = 'asset-mount';
  scene.add(assetMount);

  const archive = new THREE.Group();
  archive.name = 'asset-archive';
  archive.visible = false;
  scene.add(archive);

  // ---- glass showcase case ----
  const caseRoot = new THREE.Group();
  caseRoot.name = 'glass-showcase';
  scene.add(caseRoot);

  let caseParts = [];
  let caseDims = new THREE.Vector3(2, 2, 2);
  let caseMix = 1;
  let caseTarget = 1;
  let dims = { w: 2, h: 2, d: 2 };
  let fittedView = { position: new THREE.Vector3(4.8, 3.3, 6.8), target: new THREE.Vector3(0, 1.2, 0) };
  let tween = null;

  function clearCase() {
    for (const child of [...caseRoot.children]) {
      child.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
      });
      caseRoot.remove(child);
    }
    for (const part of caseParts) {
      if (part.material) part.material.dispose();
    }
    caseParts = [];
  }

  function buildCase(w, h, d) {
    const radius = Math.min(0.1, Math.min(w, h, d) * 0.06);

    // glass shell
    const glassOpacity = 0.045;
    const shell = new THREE.Mesh(
      new RoundedBoxGeometry(w, h, d, 4, radius),
      new THREE.MeshPhysicalMaterial({
        color: 0x74c7f0,
        roughness: 0.09,
        metalness: 0.0,
        transparent: true,
        opacity: glassOpacity,
        side: THREE.DoubleSide,
        depthWrite: false,
        clearcoat: 0.55,
        clearcoatRoughness: 0.06,
        envMapIntensity: 0.55,
        specularIntensity: 0.8,
      }),
    );
    shell.position.y = h / 2;
    shell.name = 'glass-shell';
    shell.renderOrder = 8;
    caseRoot.add(shell);
    caseParts.push({ material: shell.material, baseOpacity: glassOpacity, kind: 'glass' });

    // merged metal frame
    const t = 0.034;
    const frameParts = [];
    const box = (x, y, z, sx, sy, sz) => {
      const g = new THREE.BoxGeometry(sx, sy, sz);
      g.translate(x, y, z);
      frameParts.push(g);
    };
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        box(sx * (w / 2 - t / 2), h / 2, sz * (d / 2 - t / 2), t, h, t);
      }
    }
    for (const sy of [t / 2, h - t / 2]) {
      for (const sz of [-1, 1]) box(0, sy, sz * (d / 2 - t / 2), w, t, t);
      for (const sx of [-1, 1]) box(sx * (w / 2 - t / 2), sy, 0, t, t, d);
    }
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x172538,
      metalness: 0.93,
      roughness: 0.22,
      emissive: 0x092236,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 1,
      envMapIntensity: 1.15,
    });
    const frame = new THREE.Mesh(mergeGeometries(frameParts, false), frameMat);
    frame.name = 'glass-frame';
    caseRoot.add(frame);
    caseParts.push({ material: frameMat, baseOpacity: 1, kind: 'frame' });

    // thin glowing rails hugging the inside base
    const ledParts = [];
    const rail = (x, y, z, sx, sy, sz) => {
      const g = new THREE.BoxGeometry(sx, sy, sz);
      g.translate(x, y, z);
      ledParts.push(g);
    };
    const inset = 0.06;
    rail(0, 0.075, d / 2 - inset, w - 0.12, 0.02, 0.02);
    rail(0, 0.075, -d / 2 + inset, w - 0.12, 0.02, 0.02);
    rail(w / 2 - inset, 0.075, 0, 0.02, 0.02, d - 0.12);
    rail(-w / 2 + inset, 0.075, 0, 0.02, 0.02, d - 0.12);
    const ledMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x2dd9ff).multiplyScalar(1.35),
      transparent: true,
      opacity: 1,
      toneMapped: false,
      fog: false,
    });
    const ledMesh = new THREE.Mesh(mergeGeometries(ledParts, false), ledMat);
    ledMesh.name = 'glass-led';
    caseRoot.add(ledMesh);
    caseParts.push({ material: ledMat, baseOpacity: 1, kind: 'led' });

    caseDims.set(w, h, d);
  }

  function applyCaseState() {
    const m = caseMix;
    const visible = m > 0.012;
    caseRoot.visible = visible;
    if (!visible) return;
    for (const part of caseParts) {
      const mat = part.material;
      if (mat && mat.transparent) mat.opacity = part.baseOpacity * m;
    }
    // The lid lifts away and settles back down as the object is taken out/put back.
    caseRoot.position.y = Math.pow(1 - m, 2) * 0.45;
    caseRoot.rotation.y = (1 - m) * 0.035;
    const s = 0.982 + 0.018 * m;
    caseRoot.scale.set(s, s, s);
  }

  function updateFloorAndLights(objectDims) {
    const { w, h, d } = objectDims;
    const cw = Math.max(w + CASE_MARGIN * 2, MIN_CASE_W);
    const ch = Math.max(h + CASE_MARGIN * 2, MIN_CASE_H);
    const cd = Math.max(d + CASE_MARGIN * 2, MIN_CASE_D);
    const footprint = Math.max(cw, cd);
    floorPool.scale.set(Math.max(7.4, footprint * 2.5), Math.max(7.4, footprint * 2.5), 1);
    shadowPlane.scale.set(Math.max(4.6, footprint * 1.4), Math.max(4.6, footprint * 1.4), 1);
    contactBlob.scale.set(Math.max(1.0, w * 0.98), Math.max(1.0, d * 0.98), 1);
    contactBlob.position.set(0, -0.001, 0);

    const cy = ch * 0.47;
    key.position.set(3.2, cy + 5.2, 4.2);
    key.target.position.set(0, cy - 0.35, 0);
    rimCyan.position.set(-4.2, cy + 2.8, -4.4);
    rimCyan.target.position.set(0, cy, 0);
    rimPink.position.set(4.6, cy + 1.9, -3.8);
    rimPink.target.position.set(0, cy, 0);
    key.target.updateMatrixWorld();
    rimCyan.target.updateMatrixWorld();
    rimPink.target.updateMatrixWorld();

    return { cw, ch, cd };
  }

  /**
   * On desktop the two glass side panels cover part of the canvas, so fitting
   * the object to the full window aspect would let it slide underneath them.
   * Fit against the open stage area instead; drawer mode uses the full width.
   */
  function getFitAspect() {
    if (window.innerWidth <= 1040) return camera.aspect;
    const computed = getComputedStyle(document.documentElement);
    const px = (name) => parseFloat(computed.getPropertyValue(name)) || 0;
    const libraryWidth = px('--library-w');
    const inspectorWidth = px('--inspector-w');
    const gap = px('--panel-gap');
    const freeWidth = Math.max(280, window.innerWidth - libraryWidth - inspectorWidth - gap * 2 - 40);
    return Math.min(camera.aspect, freeWidth / window.innerHeight);
  }

  function computeFitView(cw, ch, cd) {
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const fitAspect = getFitAspect();
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * fitAspect);
    // Leave the header and the bottom dock free: fit against the usable height
    // instead of the full viewport height.
    const computed = getComputedStyle(document.documentElement);
    const headerHeight = parseFloat(computed.getPropertyValue('--header-h')) || 78;
    const reserveBottom = window.innerWidth <= 1040 ? 104 : 118;
    const freeHeight = Math.max(240, window.innerHeight - headerHeight - 16 - reserveBottom);
    const fitHeightFraction = freeHeight / window.innerHeight;

    const horizontalSpan = Math.hypot(cw, cd);
    const verticalSpan = Math.hypot(ch, cd * 0.45);
    const fitHeight = verticalSpan / (2 * Math.tan(vFov / 2) * fitHeightFraction);
    const fitWidth = horizontalSpan / (2 * Math.tan(hFov / 2));
    const distance = Math.max(fitHeight, fitWidth) * 1.12 + 0.3;
    const target = new THREE.Vector3(0, ch * 0.47, 0);
    const direction = new THREE.Vector3(1.02, 0.46, 1.52).normalize();
    const position = target.clone().addScaledVector(direction, distance);
    return { position, target };
  }

  function startTween(to, duration = 0.62) {
    tween = {
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPos: to.position.clone(),
      toTarget: to.target.clone(),
      elapsed: 0,
      duration,
    };
    controls.enabled = false;
  }

  function cancelTween() {
    if (tween) {
      tween = null;
      controls.enabled = true;
      controls.update();
    }
  }

  /**
   * Reconfigure the case, lights, floor and camera for a newly selected asset.
   * Switching assets snaps the case to the requested state; the user's own
   * take-out/put-back action animates smoothly.
   */
  function configureForAsset(objectDims, options = {}) {
    if (objectDims && objectDims.isVector3) {
      dims = { w: objectDims.x, h: objectDims.y, d: objectDims.z };
    } else {
      dims = { w: objectDims?.w ?? 2, h: objectDims?.h ?? 2, d: objectDims?.d ?? 2 };
    }
    if (options.casePresent !== undefined) {
      caseTarget = options.casePresent ? 1 : 0;
    }
    caseMix = caseTarget;

    const { cw, ch, cd } = updateFloorAndLights(dims);
    clearCase();
    buildCase(cw, ch, cd);
    applyCaseState();
    fittedView = computeFitView(cw, ch, cd);

    if (options.immediate) {
      cancelTween();
      camera.position.copy(fittedView.position);
      controls.target.copy(fittedView.target);
      controls.enabled = true;
      controls.update();
    } else {
      startTween(fittedView, 0.62);
    }
  }

  function setCasePresent(present, options = {}) {
    caseTarget = present ? 1 : 0;
    if (options.immediate) {
      caseMix = caseTarget;
      applyCaseState();
    }
  }

  function resetView() {
    if (!fittedView) return;
    startTween(fittedView, 0.55);
  }

  function setAutoRotate(enabled) {
    controls.autoRotate = Boolean(enabled);
  }

  // ---- post-processing ----
  const target = new THREE.WebGLRenderTarget(window.innerWidth * pixelRatio, window.innerHeight * pixelRatio, {
    type: THREE.HalfFloatType,
    samples: 4,
  });
  const composer = new EffectComposer(renderer, target);
  composer.setPixelRatio(pixelRatio);
  composer.setSize(window.innerWidth, window.innerHeight);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.34,
    0.55,
    0.82,
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  // ---- resize ----
  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
    if (fittedView && !tween) fittedView = computeFitView(caseDims.x, caseDims.y, caseDims.z);
  }
  window.addEventListener('resize', resize);

  // ---- per-frame ----
  function update(dt) {
    if (tween) {
      tween.elapsed += dt;
      const t = Math.min(1, tween.elapsed / tween.duration);
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      camera.position.lerpVectors(tween.fromPos, tween.toPos, ease);
      controls.target.lerpVectors(tween.fromTarget, tween.toTarget, ease);
      camera.lookAt(controls.target);
      if (t >= 1) {
        controls.enabled = true;
        tween = null;
        controls.update();
      }
    } else if (controls.enabled) {
      controls.update();
    }

    const k = 1 - Math.exp(-dt * 7.5);
    if (Math.abs(caseTarget - caseMix) > 0.0005) {
      caseMix += (caseTarget - caseMix) * k;
    } else {
      caseMix = caseTarget;
    }
    applyCaseState();
  }

  function render(dt) {
    composer.render(dt);
  }

  return {
    renderer,
    scene,
    camera,
    controls,
    composer,
    bloomPass,
    assetMount,
    archive,
    configureForAsset,
    setCasePresent,
    resetView,
    setAutoRotate,
    cancelTween,
    update,
    render,
    resize,
    getCaseTarget: () => caseTarget,
    getCaseMix: () => caseMix,
    getDims: () => dims,
    getFittedView: () => fittedView,
    isTweening: () => Boolean(tween),
  };
}
