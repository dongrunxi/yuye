import * as THREE from 'three';

/**
 * Set up the single directional key-light shadow for the city.
 *
 * 4096 x 4096 on desktop-class hardware, 2048 on narrow / touch devices, or
 * whatever the GPU's max texture size allows. Shadow casters are deliberately
 * limited to opaque, lit meshes: neon shaders, holograms, decals, weather,
 * sprites and the reflective street are excluded. The sky dome, the road
 * surface and all non-standard materials opt out of casting. Receivers are
 * similarly limited to opaque lit geometry.
 */

function chooseShadowSize(renderer) {
  const max = renderer.capabilities.maxTextureSize || 2048;
  const coarse = window.matchMedia?.('(pointer: coarse)')?.matches ?? false;
  const compact = Math.min(window.innerWidth, window.innerHeight) <= 620;
  let size = coarse || compact ? 2048 : 4096;
  while (size > max) size >>= 1;
  return Math.max(512, size);
}

function materialFlags(materials) {
  const all = Array.isArray(materials) ? materials : [materials];
  if (!all.length) return { lit: false, opaque: false, hasStandard: false };
  const hasStandard = all.some(
    (m) => m && (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial),
  );
  const allOpaque = all.every(
    (m) => m && !m.transparent && !m.isShaderMaterial && (m.opacity === undefined || m.opacity >= 0.98),
  );
  return { lit: hasStandard && allOpaque, opaque: allOpaque, hasStandard };
}

export function setupSceneShadows({ renderer, scene, sky, keyLight, city }) {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = true;

  const noCastMaterials = new Set();
  if (city?.materials?.pavementMat) noCastMaterials.add(city.materials.pavementMat);

  let casters = 0;
  let receivers = 0;

  scene.traverse((object) => {
    if (!object.isMesh || object === sky?.mesh) return;
    // The studio room is rendered on its own layer and is lit by its own
    // practical rig. It must never become a caster/receiver in the city's
    // key-light shadow map (nor inflate the reported caster/receiver counts).
    if (object.userData.noKeyShadow || (object.layers.mask & (1 << 2)) !== 0) return;

    const mats = Array.isArray(object.material) ? object.material : [object.material];
    const flags = materialFlags(mats);
    if (!flags.lit) return;

    object.receiveShadow = true;
    receivers++;

    if (!mats.some((m) => noCastMaterials.has(m))) {
      object.castShadow = true;
      casters++;
    }
  });

  // Focus the shadow camera on the near/mid city corridor where the player
  // spends almost all of the time. 0.038 m per texel at 4096 over 156 m.
  if (keyLight.target && !keyLight.target.parent) scene.add(keyLight.target);
  keyLight.target.position.set(0, 0, -30);
  keyLight.target.updateMatrixWorld();

  keyLight.castShadow = true;
  const size = chooseShadowSize(renderer);
  keyLight.shadow.mapSize.set(size, size);
  const camera = keyLight.shadow.camera;
  camera.left = -78;
  camera.right = 78;
  camera.top = 78;
  camera.bottom = -78;
  camera.near = 1;
  camera.far = 320;
  camera.updateProjectionMatrix();
  keyLight.shadow.bias = -0.00035;
  keyLight.shadow.normalBias = 0.055;
  keyLight.shadow.radius = 3;

  const baseSize = size;
  let currentSize = size;

  /**
   * Adaptive-quality hook: 0 = base (4096 desktop / 2048 mobile),
   * 1 = 2048 max, 2 = 1024 max. Recreates the shadow target on the next frame.
   */
  function setQuality(level) {
    const next =
      level <= 0
        ? baseSize
        : Math.min(baseSize, level === 1 ? 2048 : 1024);
    if (next === currentSize) return currentSize;
    currentSize = next;
    keyLight.shadow.mapSize.set(next, next);
    if (keyLight.shadow.map) {
      keyLight.shadow.map.dispose();
      keyLight.shadow.map = null;
    }
    return currentSize;
  }

  return {
    get mapSize() {
      return currentSize;
    },
    baseMapSize: baseSize,
    casters,
    receivers,
    cameraBounds: { left: -78, right: 78, top: 78, bottom: -78, near: 1, far: 320 },
    bias: keyLight.shadow.bias,
    normalBias: keyLight.shadow.normalBias,
    type: 'PCFSoftShadowMap',
    setQuality,
  };
}
