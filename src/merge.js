import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * Collapse static child meshes that share the same material into one draw call.
 *
 * The root's children keep their current transform; geometry is baked relative
 * to the root, so this may only be used on a sub-tree whose root transform can
 * still change afterwards (a building cluster, a vehicle, a train car), never on
 * the scene itself in a way that would freeze animated sub-trees.
 *
 * Skipped automatically:
 *  - transparent materials (sorting/overdraw) and ShaderMaterials (per-sign uniforms)
 *  - multi-material meshes, sprites, points and lines
 *  - meshes flagged with userData.noMerge
 *  - meshes with children or unusual attributes
 */
export function mergeStaticMeshes(root, options = {}) {
  const { exclude = null, minCount = 2, name = 'static-merged' } = options;
  root.updateWorldMatrix(true, true);
  const rootInverse = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const groups = new Map();

  root.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh) return;
    if (obj.children.length > 0) return;
    if (obj.userData.noMerge) return;
    if (exclude && exclude(obj)) return;
    const material = obj.material;
    if (!material || Array.isArray(material)) return;
    if (material.transparent || material.isShaderMaterial) return;
    const geo = obj.geometry;
    if (!geo || !geo.attributes.position || !geo.attributes.normal || !geo.attributes.uv) return;
    const attributes = Object.keys(geo.attributes).sort();
    if (attributes.length !== 3) return;
    if (geo.morphAttributes && Object.keys(geo.morphAttributes).length > 0) return;

    const key = [material.uuid, obj.layers.mask, obj.renderOrder, geo.index ? 'indexed' : 'plain'].join('|');
    let group = groups.get(key);
    if (!group) {
      group = { material, layerMask: obj.layers.mask, renderOrder: obj.renderOrder, meshes: [] };
      groups.set(key, group);
    }
    group.meshes.push(obj);
  });

  let mergedGroups = 0;
  let removedMeshes = 0;

  for (const group of groups.values()) {
    if (group.meshes.length < minCount) continue;
    const geometries = [];
    let failed = false;
    for (const mesh of group.meshes) {
      mesh.updateWorldMatrix(true, false);
      const local = new THREE.Matrix4().multiplyMatrices(rootInverse, mesh.matrixWorld);
      const g = mesh.geometry.clone();
      g.applyMatrix4(local);
      geometries.push(g);
      if (g.attributes.position.count > 200000) {
        failed = true;
        break;
      }
    }
    if (failed) continue;

    let merged = null;
    try {
      merged = mergeGeometries(geometries, false);
    } catch (error) {
      console.warn('[neon-rain] merge skipped:', error);
      merged = null;
    }
    if (!merged) {
      for (const g of geometries) g.dispose();
      continue;
    }

    const mergedMesh = new THREE.Mesh(merged, group.material);
    mergedMesh.layers.mask = group.layerMask;
    mergedMesh.renderOrder = group.renderOrder;
    mergedMesh.name = name;

    for (const mesh of group.meshes) {
      if (mesh.parent) mesh.parent.remove(mesh);
      removedMeshes++;
    }
    root.add(mergedMesh);
    mergedGroups++;
  }

  return { mergedGroups, removedMeshes };
}

/** Flag a whole object subtree as non-mergeable (for meshes that animate individually). */
export function markNoMerge(object) {
  object.traverse((child) => {
    child.userData.noMerge = true;
  });
  return object;
}
