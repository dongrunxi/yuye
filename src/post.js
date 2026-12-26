import * as THREE from 'three';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';

/**
 * Ground-truth ambient occlusion pass for the city.
 *
 * Reference values from the upgrade brief: radius 0.35 world units, 16
 * samples, blend intensity 0.85. The remaining GTAO terms stay near the
 * addon defaults and are tuned for the 1-unit = 1-metre city.
 *
 * Two safety/performance measures are applied:
 *  - The GTAO normal/depth pre-pass hides points, lines, sprites, the sky and
 *    transparent / non-depth-writing / custom-shader surfaces. Those effects
 *    are not solid occluders and otherwise produce halos around neon and glass.
 *  - The key-light shadow map is already rendered by RenderPass earlier in the
 *    composer chain; shadow-map updates are suppressed during GTAO's own
 *    renderer.render() call so the 4096 map is not rebuilt twice per frame.
 */
export function createGtaoPass({ scene, camera, sky, width, height }) {
  const gtaoPass = new GTAOPass(scene, camera, width, height, undefined, {
    radius: 0.35,
    distanceExponent: 1.0,
    thickness: 1.0,
    distanceFallOff: 1.0,
    scale: 1.0,
    samples: 16,
    screenSpaceRadius: false,
  });

  gtaoPass.output = GTAOPass.OUTPUT.Default;
  gtaoPass.blendIntensity = 0.85;

  const baseOverrideVisibility = gtaoPass.overrideVisibility.bind(gtaoPass);
  gtaoPass.overrideVisibility = function overrideVisibility() {
    baseOverrideVisibility();
    scene.traverse((object) => {
      if (object === sky?.mesh) {
        object.visible = false;
        return;
      }
      if (object.isPoints || object.isLine || object.isSprite) {
        object.visible = false;
        return;
      }
      if (!object.isMesh) return;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      if (
        materials.some(
          (m) =>
            m &&
            (m.transparent ||
              m.depthWrite === false ||
              m.blending !== THREE.NormalBlending ||
              m.isShaderMaterial),
        )
      ) {
        object.visible = false;
      }
    });
  };

  const baseRender = gtaoPass.render.bind(gtaoPass);
  gtaoPass.render = function render(renderer, writeBuffer, readBuffer, deltaTime, maskActive) {
    // RenderPass has already refreshed the shadow map for this frame.
    const autoUpdate = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    try {
      return baseRender(renderer, writeBuffer, readBuffer, deltaTime, maskActive);
    } finally {
      renderer.shadowMap.autoUpdate = autoUpdate;
    }
  };

  const baseSamples = 16;
  let qualityLevel = -1;
  gtaoPass.setQuality = function setQuality(level) {
    const next = Math.max(0, Math.min(2, level));
    if (next === qualityLevel) return;
    qualityLevel = next;
    if (next >= 2) {
      gtaoPass.enabled = false;
      return;
    }
    gtaoPass.enabled = true;
    const samples = next === 1 ? 8 : baseSamples;
    if (gtaoPass.gtaoMaterial.defines.SAMPLES !== samples) {
      gtaoPass.updateGtaoMaterial({ samples });
    }
  };

  return gtaoPass;
}
