import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createGlowSprite, createRng, onUpdate, setObjectBetween } from './core.js';
import { mergeStaticMeshes } from './merge.js';
import {
  createWalnutMaps,
  createWallPaintMaps,
  createSlatWallMaps,
  createDeskMatTexture,
  createScreenTexture,
  createPlaqueTexture,
  createBlueprintTexture,
  createKeyboardTexture,
  createNotebookTexture,
  createGlassSurfaceMaps,
  GLASS_DETAIL_TILE_MM,
} from './deskTextures.js';

/**
 * 1 unit = 1 mm for the indoor stage.
 *
 * The city is already a miniature diorama (its wet road is 300 x 560 and the
 * tank fits the whole thing), so keeping the existing world untouched and
 * adding a real-world-scale room around it gives the intended "display object
 * on a studio workbench" read without rescaling a single city element.
 */
export const TERRARIUM = Object.freeze({
  outerLayer: 0,
  roomLayer: 2,
  assignmentUrl: 'https://dongrunxi.github.io/assignment5/',
  tank: {
    innerX: 236,
    innerZMin: -412,
    innerZMax: 196,
    innerYMax: 185,
    glassThickness: 3,
    baseTop: -0.3,
    baseBottom: -55.8,
    baseX: 252,
    baseZMin: -430,
    baseZMax: 214,
    center: new THREE.Vector3(0, 92.5, -108),
  },
  room: {
    halfWidth: 1900,
    backZ: -1700,
    frontZ: 1900,
    floorY: -750,
    ceilingY: 1750,
    window: { x: 1000, y0: 40, y1: 1180 },
  },
  desk: { topY: -57, thickness: 36, zMin: -1000, zMax: 900, x: 1150 },
  mat: { topY: -55.8, thickness: 1.2, xMin: -700, xMax: 800, zMin: -700, zMax: 800 },
});

/** Warm practicals for the studio. The city's own sun/moon/neon stays intact. */
export const ROOM_LIGHT_MODES = {
  night: {
    window: { color: 0x526bff, intensity: 0.45 },
    lamp: { color: 0xffb26b, intensity: 6000000 },
    // A low warm bounce from the camera side. It gives the glass, keyboard and
    // front faces of the plinth a readable form without pulling the scene out
    // of the night palette; it is switched off for the in-tank street cameras.
    bounce: { color: 0xffc993, intensity: 1.0 },
    screenGlow: [1.55, 1.66, 1.82],
    lampEmissive: 1.6,
  },
  day: {
    window: { color: 0xdfeaff, intensity: 0.9 },
    lamp: { color: 0xffb26b, intensity: 3000 },
    bounce: { color: 0xffe2c2, intensity: 0.22 },
    screenGlow: [0.97, 0.99, 1.0],
    lampEmissive: 0.22,
  },
  dusk: {
    window: { color: 0xff9e6d, intensity: 0.58 },
    lamp: { color: 0xffb26b, intensity: 3200000 },
    bounce: { color: 0xffcf9f, intensity: 0.6 },
    screenGlow: [1.28, 1.38, 1.54],
    lampEmissive: 1.0,
  },
};

// The practical's default state follows the time mode, but once the visitor
// toggles it we keep that explicit choice across night/day/dusk.
const LAMP_AUTO_ON_THRESHOLD = 100000;
const LAMP_MANUAL_INTENSITY = 3200000;
const LAMP_MANUAL_EMISSIVE = 1.0;
const INTERACTION_RGB = [0x2bd4ff, 0xff3fc8, 0xffb14a, 0x7dff9c, 0xffffff];

function std(options = {}) {
  return new THREE.MeshStandardMaterial({ fog: false, ...options });
}

function copyMap(texture, repeatX, repeatY) {
  const out = texture.clone();
  out.repeat.set(repeatX, repeatY);
  out.needsUpdate = true;
  return out;
}

function addMesh(parent, geometry, material, x = 0, y = 0, z = 0, options = {}) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  if (options.rotation) mesh.rotation.set(...options.rotation);
  if (options.name) mesh.name = options.name;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.userData.noKeyShadow = true;
  parent.add(mesh);
  return mesh;
}

function rounded(w, h, d, radius = 0.5, segments = 2) {
  return new RoundedBoxGeometry(w, h, d, segments, radius);
}

function addCylinderBetween(parent, a, b, radius, material, name, sides = 10) {
  const geo = new THREE.CylinderGeometry(radius, radius, 1, sides, 1, false);
  const mesh = addMesh(parent, geo, material, 0, 0, 0, { name });
  const length = setObjectBetween(mesh, a, b);
  mesh.scale.y = length;
  return mesh;
}

function stripUVToWorld(geometry, minX, minY, tile) {
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  if (!uv) return;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, (position.getX(i) - minX) / tile, (position.getY(i) - minY) / tile);
  }
  uv.needsUpdate = true;
}

function remapGlassUVs(geometry, tile, offsetU, offsetV) {
  const position = geometry.attributes.position;
  const normal = geometry.attributes.normal;
  const uv = geometry.attributes.uv;
  if (!position || !normal || !uv) return;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const y = position.getY(i);
    const z = position.getZ(i);
    const ax = Math.abs(normal.getX(i));
    const ay = Math.abs(normal.getY(i));
    const az = Math.abs(normal.getZ(i));
    // World-scaled triplanar UVs keep the glass detail at a consistent physical
    // size across the front, back, sides and lid. The per-pane offset prevents
    // adjacent panes from showing the exact same smudge in the same place.
    if (ax >= ay && ax >= az) uv.setXY(i, z / tile + offsetU, y / tile + offsetV);
    else if (ay >= ax && ay >= az) uv.setXY(i, x / tile + offsetU, z / tile + offsetV);
    else uv.setXY(i, x / tile + offsetU, y / tile + offsetV);
  }
  uv.needsUpdate = true;
}

/**
 * Build the glass display tank, the studio room and the workbench props.
 *
 * Returns a small controller rather than wiring itself into time-of-day; main
 * passes the current mode in through setTimeMode(). The room lights stay in
 * the scene at intensity 0 while the original street cameras are active so the
 * light count (and therefore every compiled shader) never changes when the
 * presentation switches.
 */
export function buildTerrarium({ scene, sky }) {
  const room = new THREE.Group();
  room.name = 'terrarium-room';
  room.visible = false;
  room.userData.noKeyShadow = true;

  const lightRig = new THREE.Group();
  lightRig.name = 'terrarium-lights';

  const current = {
    mode: 'night',
    presentation: 'city',
    lampOverride: null, // null = follow the time mode, true/false = explicit switch
    monitorOn: true,
    mugSteam: false,
    rgbIndex: 0,
    leafSway: 0.8, // idle sway in mm; clicking the plant sends a damped impulse
  };

  // Shared uniforms for the plant's vertex-shader breeze. The leaves keep their
  // existing merged geometry; only the silhouette moves, by a few millimetres.
  const leafSwayUniforms = {
    uLeafSway: { value: current.leafSway },
    uLeafSwayTime: { value: 0 },
    uLeafSwayBase: { value: TERRARIUM.desk.topY + 86 },
  };

  /* ---------------------------------------------------------------- *
   *  Procedural material palette
   * ---------------------------------------------------------------- */
  const walnut = createWalnutMaps(4);
  const wallPaint = createWallPaintMaps(9);
  const slatWall = createSlatWallMaps(21);

  const deskWoodMap = copyMap(walnut.map, 4.2, 3.4);
  const deskWoodRough = copyMap(walnut.roughnessMap, 4.2, 3.4);
  const baseWoodMap = copyMap(walnut.map, 1.3, 1.65);
  const baseWoodRough = copyMap(walnut.roughnessMap, 1.3, 1.65);
  const floorWoodMap = copyMap(walnut.map, 5.5, 5.2);
  const floorWoodRough = copyMap(walnut.roughnessMap, 5.5, 5.2);
  const paintMap = copyMap(wallPaint.map, 2.4, 1.8);
  const paintRough = copyMap(wallPaint.roughnessMap, 2.4, 1.8);
  const slatMap = copyMap(slatWall.map, 1, 1);
  const slatRough = copyMap(slatWall.roughnessMap, 1, 1);
  const matMap = createDeskMatTexture();
  const screenMap = createScreenTexture();
  const plaqueMap = createPlaqueTexture();
  const blueprintMap = createBlueprintTexture();
  const keyboardMap = createKeyboardTexture();
  const notebookMap = createNotebookTexture();
  const glassMaps = createGlassSurfaceMaps(2048);
  const glassRimOpacity = { value: 0.22 };

  const mat = {
    deskWood: std({
      map: deskWoodMap,
      roughnessMap: deskWoodRough,
      roughness: 1,
      metalness: 0,
      color: 0xffffff,
      envMapIntensity: 0.38,
    }),
    baseWood: std({
      map: baseWoodMap,
      roughnessMap: baseWoodRough,
      roughness: 1,
      metalness: 0,
      color: 0xf1e1d0,
      envMapIntensity: 0.42,
    }),
    floorWood: std({
      map: floorWoodMap,
      roughnessMap: floorWoodRough,
      roughness: 1,
      metalness: 0,
      color: 0xb9a38c,
      envMapIntensity: 0.24,
    }),
    baseTop: std({
      map: baseWoodMap,
      roughnessMap: baseWoodRough,
      roughness: 1,
      metalness: 0,
      color: 0xcbb49f,
      envMapIntensity: 0.3,
    }),
    wallPaint: std({
      map: paintMap,
      roughnessMap: paintRough,
      roughness: 1,
      metalness: 0,
      color: 0xe4e7ea,
      envMapIntensity: 0.22,
    }),
    slatWall: std({
      map: slatMap,
      roughnessMap: slatRough,
      roughness: 1,
      metalness: 0,
      color: 0xffffff,
      envMapIntensity: 0.28,
    }),
    ceiling: std({
      color: 0x0a0d11,
      roughness: 0.9,
      metalness: 0,
      envMapIntensity: 0.16,
    }),
    mat: std({
      map: matMap,
      roughness: 0.72,
      metalness: 0.02,
      color: 0xffffff,
      envMapIntensity: 0.26,
    }),
    terrain: std({
      color: 0x060b11,
      roughness: 0.26,
      metalness: 0.4,
      envMapIntensity: 0.7,
    }),
    gasket: std({
      color: 0x07090c,
      roughness: 0.82,
      metalness: 0.02,
      envMapIntensity: 0.16,
    }),
    brass: std({
      color: 0xa17b44,
      roughness: 0.31,
      metalness: 0.9,
      envMapIntensity: 0.95,
    }),
    darkBrass: std({
      color: 0x5c4528,
      roughness: 0.38,
      metalness: 0.86,
      envMapIntensity: 0.72,
    }),
    bronze: std({
      color: 0x1c1712,
      roughness: 0.39,
      metalness: 0.84,
      envMapIntensity: 0.58,
    }),
    blackMetal: std({
      color: 0x0a0c10,
      roughness: 0.43,
      metalness: 0.72,
      envMapIntensity: 0.45,
    }),
    monitorBody: std({
      color: 0x0b0e13,
      roughness: 0.38,
      metalness: 0.38,
      envMapIntensity: 0.45,
    }),
    keyboardBody: std({
      color: 0x0a0d12,
      roughness: 0.56,
      metalness: 0.18,
      envMapIntensity: 0.35,
    }),
    mouseBody: std({
      color: 0x0d1117,
      roughness: 0.32,
      metalness: 0.3,
      envMapIntensity: 0.48,
    }),
    ceramic: std({
      color: 0x232d35,
      roughness: 0.29,
      metalness: 0.05,
      envMapIntensity: 0.55,
    }),
    paper: std({
      map: notebookMap,
      roughness: 0.86,
      metalness: 0,
      color: 0xf2ead7,
      envMapIntensity: 0.12,
    }),
    paperEdge: std({
      color: 0xb8ad95,
      roughness: 0.92,
      metalness: 0,
      envMapIntensity: 0.1,
    }),
    notebookLeather: std({
      color: 0x1b1c21,
      roughness: 0.64,
      metalness: 0.07,
      envMapIntensity: 0.32,
    }),
    plantPot: std({
      color: 0x20262b,
      roughness: 0.55,
      metalness: 0.12,
      envMapIntensity: 0.32,
    }),
    leaf: std({
      color: 0x3f764b,
      roughness: 0.62,
      metalness: 0,
      envMapIntensity: 0.28,
    }),
    stem: std({
      color: 0x28482e,
      roughness: 0.7,
      metalness: 0,
      envMapIntensity: 0.22,
    }),
    plaque: std({
      map: plaqueMap,
      roughness: 0.38,
      metalness: 0.48,
      envMapIntensity: 0.72,
      color: 0xffffff,
    }),
    blueprint: std({
      map: blueprintMap,
      roughness: 0.82,
      metalness: 0.02,
      envMapIntensity: 0.14,
      color: 0xffffff,
    }),
    screen: new THREE.MeshBasicMaterial({
      map: screenMap,
      color: 0xf2f7ff,
      toneMapped: false,
      fog: false,
    }),
    keys: new THREE.MeshBasicMaterial({
      map: keyboardMap,
      color: 0xb6c3d1,
      toneMapped: false,
      fog: false,
    }),
    lampShade: std({
      color: 0x1d1813,
      roughness: 0.36,
      metalness: 0.8,
      envMapIntensity: 0.55,
      side: THREE.DoubleSide,
    }),
    lampInner: std({
      color: 0x2c1e13,
      roughness: 0.5,
      metalness: 0.25,
      envMapIntensity: 0.2,
      emissive: 0xffb269,
      emissiveIntensity: 1.4,
      side: THREE.BackSide,
    }),
    bulb: new THREE.MeshBasicMaterial({
      color: 0xffe5bd,
      toneMapped: false,
      fog: false,
    }),
    windowGlass: new THREE.MeshPhysicalMaterial({
      color: 0x7ea9bb,
      roughness: 0.04,
      metalness: 0,
      ior: 1.5,
      transparent: true,
      opacity: 0.055,
      envMapIntensity: 1.3,
      depthWrite: false,
      side: THREE.FrontSide,
      fog: false,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xa3d9d7,
      roughness: 0.35,
      roughnessMap: glassMaps.roughnessMap,
      normalMap: glassMaps.normalMap,
      normalScale: new THREE.Vector2(0.22, 0.22),
      metalness: 0,
      ior: 1.5,
      transparent: true,
      opacity: 0.07,
      envMapIntensity: 1.28,
      depthWrite: false,
      side: THREE.FrontSide,
      fog: false,
      clearcoat: 1,
      clearcoatRoughness: 0.35,
      clearcoatRoughnessMap: glassMaps.roughnessMap,
      clearcoatNormalMap: glassMaps.normalMap,
      clearcoatNormalScale: new THREE.Vector2(0.14, 0.14),
    }),
  };

  // Glass reflections already gain physical Fresnel energy through the PBR
  // model, but a transparent pane's alpha stays nearly constant. Add a
  // view-dependent alpha term so grazing panes and polished edges read as a
  // visible 3 mm glass wall. Transmission is deliberately not used: it would
  // force an extra opaque-scene render target/pass and break the performance
  // gate for the whole studio scene.
  mat.glass.onBeforeCompile = (shader) => {
    shader.uniforms.uGlassRimOpacity = glassRimOpacity;
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uGlassRimOpacity;')
      .replace(
        '#include <opaque_fragment>',
        `float glassViewDot = saturate(abs(dot(normalize(normal), normalize(vViewPosition))));
        float glassRim = pow(1.0 - glassViewDot, 2.4);
        diffuseColor.a = clamp(diffuseColor.a + glassRim * uGlassRimOpacity, 0.0, 0.92);
        #include <opaque_fragment>`,
      );
  };
  mat.glass.customProgramCacheKey = () => 'neon-rain-tank-glass-fresnel';

  // A tiny procedural breeze, applied in the vertex stage so the merged plant
  // geometry stays untouched. The base of each blade/stem is stable; only the
  // upper parts move. Leaves and stems share the same uniforms, which keeps the
  // silhouette coherent when the plant is clicked.
  const addPlantSway = (material, key, gain) => {
    const gainLiteral = Number(gain).toFixed(2);
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uLeafSway = leafSwayUniforms.uLeafSway;
      shader.uniforms.uLeafSwayTime = leafSwayUniforms.uLeafSwayTime;
      shader.uniforms.uLeafSwayBase = leafSwayUniforms.uLeafSwayBase;
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          '#include <common>\nuniform float uLeafSway;\nuniform float uLeafSwayTime;\nuniform float uLeafSwayBase;',
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float leafSwayHeight = clamp((position.y - uLeafSwayBase) / 92.0, 0.0, 1.0);
          transformed.x += sin(uLeafSwayTime * 2.25 + position.z * 0.026 + position.y * 0.012) * leafSwayHeight * uLeafSway * ${gainLiteral};
          transformed.z += cos(uLeafSwayTime * 1.72 + position.x * 0.022) * leafSwayHeight * uLeafSway * 0.62 * ${gainLiteral};`,
        );
    };
    material.customProgramCacheKey = () => key;
  };
  addPlantSway(mat.leaf, 'neon-rain-terrarium-leaf-sway', 1.0);
  addPlantSway(mat.stem, 'neon-rain-terrarium-stem-sway', 0.86);

  /* ---------------------------------------------------------------- *
   *  The glass habitat
   * ---------------------------------------------------------------- */
  const tank = TERRARIUM.tank;
  const roomCfg = TERRARIUM.room;
  const deskCfg = TERRARIUM.desk;
  const matCfg = TERRARIUM.mat;
  const tankBaseH = tank.baseTop - tank.baseBottom;

  // Walnut plinth with a soft edge.
  addMesh(
    room,
    rounded(tank.baseX * 2, tankBaseH, tank.baseZMax - tank.baseZMin, 5, 3),
    mat.baseWood,
    0,
    (tank.baseTop + tank.baseBottom) / 2,
    (tank.baseZMin + tank.baseZMax) / 2,
    { name: 'tank-plinth' },
  );

  // Slim brass inlay on the plinth top.
  const trimY = tank.baseTop - 1.4;
  addMesh(room, new THREE.BoxGeometry(tank.baseX * 2 + 2, 1.6, 4), mat.brass, 0, trimY, tank.baseZMax + 1.2, {
    name: 'plinth-trim-front',
  });
  addMesh(room, new THREE.BoxGeometry(tank.baseX * 2 + 2, 1.6, 4), mat.brass, 0, trimY, tank.baseZMin - 1.2, {
    name: 'plinth-trim-back',
  });
  addMesh(room, new THREE.BoxGeometry(4, 1.6, tank.baseZMax - tank.baseZMin + 2.4), mat.brass, tank.baseX + 1.2, trimY, (tank.baseZMin + tank.baseZMax) / 2, {
    name: 'plinth-trim-right',
  });
  addMesh(room, new THREE.BoxGeometry(4, 1.6, tank.baseZMax - tank.baseZMin + 2.4), mat.brass, -tank.baseX - 1.2, trimY, (tank.baseZMin + tank.baseZMax) / 2, {
    name: 'plinth-trim-left',
  });

  // Terrain fills the tank around the existing 300 x 560 wet road. The road
  // itself is untouched, so the city's reflective surface and its markings
  // remain exactly where they always were.
  const terrainH = 0.3;
  const terrainY = -terrainH / 2;
  const terrain = new THREE.Group();
  terrain.name = 'terrarium-terrain';
  const addTerrain = (w, d, x, z) => {
    addMesh(
      terrain,
      new THREE.BoxGeometry(w, terrainH, d),
      mat.terrain,
      x,
      terrainY,
      z,
    );
  };
  addTerrain(86, 608, -193, -108);
  addTerrain(86, 608, 193, -108);
  addTerrain(300, 22, 0, -401);
  addTerrain(300, 26, 0, 183);
  room.add(terrain);

  // Glass panes: four walls plus the lid. Rounded edges catch highlights.
  const glassBottom = tank.baseTop;
  const glassSideH = 186.3;
  const glassCenterY = glassBottom + glassSideH / 2;
  const glassFront = addMesh(room, rounded(478, glassSideH, 3, 0.8, 2), mat.glass, 0, glassCenterY, 197.5, {
    name: 'glass-front',
  });
  glassFront.renderOrder = 6;
  const glassBack = addMesh(room, rounded(478, glassSideH, 3, 0.8, 2), mat.glass, 0, glassCenterY, -413.5, {
    name: 'glass-back',
  });
  glassBack.renderOrder = 6;
  const glassLeft = addMesh(room, rounded(3, glassSideH, 614, 0.8, 2), mat.glass, -237.5, glassCenterY, -108, {
    name: 'glass-left',
  });
  glassLeft.renderOrder = 6;
  const glassRight = addMesh(room, rounded(3, glassSideH, 614, 0.8, 2), mat.glass, 237.5, glassCenterY, -108, {
    name: 'glass-right',
  });
  glassRight.renderOrder = 6;
  const glassTop = addMesh(room, rounded(478, 3, 614, 0.8, 2), mat.glass, 0, 187.5, -108, {
    name: 'glass-top',
  });
  glassTop.renderOrder = 6;

  // World-scaled UVs for the 2K glazing maps. Offsets are in tile units and
  // only keep the five panes from repeating the same fingerprint/smudge at the
  // same local position; 420 mm = 1.0 UV across every pane.
  remapGlassUVs(glassFront.geometry, GLASS_DETAIL_TILE_MM, 0.0, 0.0);
  remapGlassUVs(glassBack.geometry, GLASS_DETAIL_TILE_MM, 0.37, 0.21);
  remapGlassUVs(glassLeft.geometry, GLASS_DETAIL_TILE_MM, 0.13, 0.47);
  remapGlassUVs(glassRight.geometry, GLASS_DETAIL_TILE_MM, 0.61, 0.33);
  remapGlassUVs(glassTop.geometry, GLASS_DETAIL_TILE_MM, 0.27, 0.59);

  // A dark silicone gasket where the 3 mm panes meet the walnut plinth. It
  // seals the glass/wood seam and hides the open gap that a direct hard contact
  // would leave at grazing angles. The four strips merge into the room's
  // static set; the tank's geometry and proportions are otherwise unchanged.
  const tankSealY = tank.baseTop + 1.3;
  addMesh(room, rounded(486, 2.6, 3.2, 1.25, 2), mat.gasket, 0, tankSealY, 200.4, {
    name: 'tank-gasket-front',
  });
  addMesh(room, rounded(486, 2.6, 3.2, 1.25, 2), mat.gasket, 0, tankSealY, -416.4, {
    name: 'tank-gasket-back',
  });
  addMesh(room, rounded(3.2, 2.6, 622, 1.25, 2), mat.gasket, 240.6, tankSealY, -108, {
    name: 'tank-gasket-right',
  });
  addMesh(room, rounded(3.2, 2.6, 622, 1.25, 2), mat.gasket, -240.6, tankSealY, -108, {
    name: 'tank-gasket-left',
  });

  // Bronze frame around the glass, keeping the enclosure legible from far away.
  const frameTopY = 190.5;
  for (const x of [-239, 239]) {
    for (const z of [-415, 199]) {
      addMesh(room, new THREE.BoxGeometry(5, 196, 5), mat.bronze, x, 94, z, {
        name: 'tank-post',
      });
      addMesh(room, new THREE.BoxGeometry(11, 5, 11), mat.brass, x, 192, z, {
        name: 'tank-post-cap',
      });
    }
  }
  addMesh(room, new THREE.BoxGeometry(483, 5, 5), mat.bronze, 0, frameTopY, 199, {
    name: 'tank-rim-front',
  });
  addMesh(room, new THREE.BoxGeometry(483, 5, 5), mat.bronze, 0, frameTopY, -415, {
    name: 'tank-rim-back',
  });
  addMesh(room, new THREE.BoxGeometry(5, 5, 619), mat.bronze, 239, frameTopY, -108, {
    name: 'tank-rim-right',
  });
  addMesh(room, new THREE.BoxGeometry(5, 5, 619), mat.bronze, -239, frameTopY, -108, {
    name: 'tank-rim-left',
  });

  // A single low lid handle, split into a bar and two small mounts.
  addMesh(room, new THREE.BoxGeometry(164, 4, 5), mat.brass, 0, 197, -108, {
    name: 'lid-handle',
  });
  for (const x of [-78, 78]) {
    addMesh(room, new THREE.BoxGeometry(6, 12, 8), mat.bronze, x, 192.5, -108);
  }

  // Brass plaque on the plinth face.
  const plaqueY = -28;
  addMesh(room, new THREE.BoxGeometry(194, 50, 3), mat.bronze, 0, plaqueY, tank.baseZMax + 1.4, {
    name: 'plaque-backing',
  });
  addMesh(room, new THREE.PlaneGeometry(180, 45), mat.plaque, 0, plaqueY, tank.baseZMax + 3.05, {
    name: 'plaque',
  });

  // A tiny status LED makes the plinth feel powered, not merely carved.
  const statusLed = new THREE.MeshBasicMaterial({
    color: 0x5ae7ff,
    toneMapped: false,
    fog: false,
  });
  addMesh(room, new THREE.CircleGeometry(2.4, 16), statusLed, 181, -45, tank.baseZMax + 0.35, {
    name: 'status-led',
  });

  /* ---------------------------------------------------------------- *
   *  The room shell
   * ---------------------------------------------------------------- */
  const RW = roomCfg.halfWidth;
  const backZ = roomCfg.backZ;
  const frontZ = roomCfg.frontZ;
  const floorY = roomCfg.floorY;
  const ceilY = roomCfg.ceilingY;
  const win = roomCfg.window;
  const midZ = (backZ + frontZ) / 2;
  const roomHeight = ceilY - floorY;
  const roomDepth = frontZ - backZ;
  const roomMidY = (floorY + ceilY) / 2;

  // Back wall with the actual window opening (the sky is seen through it).
  const backShape = new THREE.Shape();
  backShape.moveTo(-RW, floorY);
  backShape.lineTo(RW, floorY);
  backShape.lineTo(RW, ceilY);
  backShape.lineTo(-RW, ceilY);
  backShape.closePath();
  const windowHole = new THREE.Path();
  windowHole.moveTo(-win.x, win.y0);
  windowHole.lineTo(-win.x, win.y1);
  windowHole.lineTo(win.x, win.y1);
  windowHole.lineTo(win.x, win.y0);
  windowHole.closePath();
  backShape.holes.push(windowHole);
  const backGeo = new THREE.ShapeGeometry(backShape);
  stripUVToWorld(backGeo, -RW, floorY, 640);
  addMesh(room, backGeo, mat.slatWall, 0, 0, backZ, { name: 'wall-back' });

  // Side/front walls. Planes face inward because the camera can orbit within
  // the room but never goes outside the shell.
  addMesh(room, new THREE.PlaneGeometry(roomDepth, roomHeight), mat.wallPaint, -RW, roomMidY, midZ, {
    rotation: [0, Math.PI / 2, 0],
    name: 'wall-left',
  });
  addMesh(room, new THREE.PlaneGeometry(roomDepth, roomHeight), mat.wallPaint, RW, roomMidY, midZ, {
    rotation: [0, -Math.PI / 2, 0],
    name: 'wall-right',
  });
  addMesh(room, new THREE.PlaneGeometry(RW * 2, roomHeight), mat.wallPaint, 0, roomMidY, frontZ, {
    rotation: [0, Math.PI, 0],
    name: 'wall-front',
  });

  // Floor and ceiling.
  addMesh(room, new THREE.PlaneGeometry(RW * 2, roomDepth), mat.floorWood, 0, floorY, midZ, {
    rotation: [-Math.PI / 2, 0, 0],
    name: 'floor',
  });
  addMesh(room, new THREE.PlaneGeometry(RW * 2, roomDepth), mat.ceiling, 0, ceilY, midZ, {
    rotation: [Math.PI / 2, 0, 0],
    name: 'ceiling',
  });

  // Window frame, mullions and pane.
  addMesh(room, new THREE.PlaneGeometry(win.x * 2, win.y1 - win.y0), mat.windowGlass, 0, (win.y0 + win.y1) / 2, backZ + 8, {
    name: 'window-pane',
  }).renderOrder = 5;

  // Rain on the studio window. The city's own rain is contained in the tank;
  // this second, much cheaper shader is purely visual weather on the pane.
  const windowRainMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.78 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float rainLayer(vec2 uv, float t, float cols, float rows, float speed, float seed) {
        vec2 g = vec2(uv.x * cols, uv.y * rows + t * speed + seed * 11.7);
        vec2 id = floor(g);
        vec2 f = fract(g);
        float rnd = hash21(id + seed);
        float cx = 0.24 + 0.52 * hash21(id * 1.73 + 3.1);
        float width = 0.012 + 0.028 * rnd;
        float line = smoothstep(width, 0.0, abs(f.x - cx));
        float tail = smoothstep(0.0, 0.24, f.y) * (1.0 - smoothstep(0.55, 0.95, f.y));
        return line * tail * step(0.7, rnd);
      }

      void main() {
        vec2 uv = vUv;
        float rain = 0.0;
        rain += rainLayer(uv, uTime, 17.0, 7.0, 0.17, 1.0) * 0.9;
        rain += rainLayer(uv, uTime * 1.25, 31.0, 11.0, 0.2, 2.0) * 0.6;
        rain += rainLayer(uv, uTime * 0.8, 9.0, 4.0, 0.11, 3.0) * 1.1;

        // Tiny static condensation beads so the larger streaks have company.
        vec2 bead = vec2(uv.x * 92.0, uv.y * 54.0 + uTime * 0.25);
        float beadCell = hash21(floor(bead) + 5.0);
        float beadDot = smoothstep(0.22, 0.0, length(fract(bead) - 0.5));
        rain += step(0.9, beadCell) * beadDot * 0.32;

        vec3 base = vec3(0.012, 0.03, 0.055);
        vec3 streak = vec3(0.55, 0.8, 0.98);
        vec3 color = mix(base, streak, rain);
        float film = 0.12 + 0.06 * smoothstep(0.0, 0.45, uv.y);
        float alpha = film + rain * 0.42;
        gl_FragColor = vec4(color, min(alpha, 0.72) * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    toneMapped: false,
    fog: false,
  });
  const windowRain = addMesh(
    room,
    new THREE.PlaneGeometry(win.x * 2, win.y1 - win.y0),
    windowRainMat,
    0,
    (win.y0 + win.y1) / 2,
    backZ + 16,
    { name: 'window-rain' },
  );
  windowRain.renderOrder = 5;
  onUpdate((dt, time) => {
    windowRainMat.uniforms.uTime.value = time;
  });
  const frameDepth = 70;
  const frameZ = backZ + 22;
  addMesh(room, new THREE.BoxGeometry(60, win.y1 - win.y0 + 120, frameDepth), mat.bronze, -win.x - 30, (win.y0 + win.y1) / 2, frameZ, {
    name: 'window-frame-left',
  });
  addMesh(room, new THREE.BoxGeometry(60, win.y1 - win.y0 + 120, frameDepth), mat.bronze, win.x + 30, (win.y0 + win.y1) / 2, frameZ, {
    name: 'window-frame-right',
  });
  addMesh(room, new THREE.BoxGeometry(win.x * 2 + 120, 60, frameDepth), mat.bronze, 0, win.y1 + 30, frameZ, {
    name: 'window-frame-top',
  });
  addMesh(room, new THREE.BoxGeometry(win.x * 2 + 120, 60, frameDepth), mat.bronze, 0, win.y0 - 30, frameZ, {
    name: 'window-frame-bottom',
  });
  addMesh(room, new THREE.BoxGeometry(30, win.y1 - win.y0, 44), mat.bronze, -win.x / 3, (win.y0 + win.y1) / 2, backZ + 30, {
    name: 'window-mullion-a',
  });
  addMesh(room, new THREE.BoxGeometry(30, win.y1 - win.y0, 44), mat.bronze, win.x / 3, (win.y0 + win.y1) / 2, backZ + 30, {
    name: 'window-mullion-b',
  });
  addMesh(room, new THREE.BoxGeometry(win.x * 2, 30, 44), mat.bronze, 0, (win.y0 + win.y1) / 2, backZ + 30, {
    name: 'window-mullion-h',
  });
  // Deep sill, one of the few places in the room where the rain light catches
  // the edge of the frame.
  addMesh(room, new THREE.BoxGeometry(win.x * 2 + 140, 22, 150), mat.darkBrass, 0, win.y0 - 70, backZ + 110, {
    name: 'window-sill',
  });

  // Small blueprint pinned on the slat wall to the right of the window.
  addMesh(room, new THREE.BoxGeometry(770, 540, 12), mat.bronze, 1440, 760, backZ + 14, {
    name: 'blueprint-frame',
  });
  addMesh(room, new THREE.PlaneGeometry(720, 495), mat.blueprint, 1440, 760, backZ + 20.8, {
    name: 'blueprint-poster',
  });

  // Baseboards give the wall/floor junction a readable, inhabited scale.
  addMesh(room, new THREE.BoxGeometry(RW * 2, 90, 18), mat.bronze, 0, floorY + 45, backZ + 9, {
    name: 'baseboard-back',
  });
  addMesh(room, new THREE.BoxGeometry(18, 90, roomDepth), mat.bronze, -RW + 9, floorY + 45, midZ, {
    name: 'baseboard-left',
  });
  addMesh(room, new THREE.BoxGeometry(18, 90, roomDepth), mat.bronze, RW - 9, floorY + 45, midZ, {
    name: 'baseboard-right',
  });

  /* ---------------------------------------------------------------- *
   *  Desk and workbench
   * ---------------------------------------------------------------- */
  addMesh(
    room,
    rounded(deskCfg.x * 2, deskCfg.thickness, deskCfg.zMax - deskCfg.zMin, 9, 4),
    mat.deskWood,
    0,
    deskCfg.topY - deskCfg.thickness / 2,
    (deskCfg.zMin + deskCfg.zMax) / 2,
    { name: 'desk-top' },
  );
  // Four slim legs. They are mostly seen while orbiting, but the room has a
  // floor and these prevent the desk reading as a floating slab.
  const legTop = deskCfg.topY - deskCfg.thickness;
  for (const x of [-1050, 1050]) {
    for (const z of [-900, 800]) {
      addMesh(room, new THREE.BoxGeometry(64, legTop - floorY, 64), mat.blackMetal, x, (legTop + floorY) / 2, z, {
        name: 'desk-leg',
      });
    }
  }
  addMesh(room, new THREE.BoxGeometry(1960, 26, 48), mat.blackMetal, 0, deskCfg.topY - deskCfg.thickness - 13, -960, {
    name: 'desk-apron',
  });

  const matWidth = matCfg.xMax - matCfg.xMin;
  const matDepth = matCfg.zMax - matCfg.zMin;
  addMesh(
    room,
    rounded(matWidth, matCfg.thickness, matDepth, 0.5, 2),
    mat.mat,
    (matCfg.xMin + matCfg.xMax) / 2,
    matCfg.topY - matCfg.thickness / 2,
    (matCfg.zMin + matCfg.zMax) / 2,
    { name: 'workmat' },
  );

  /* ---------------------------------------------------------------- *
   *  Monitor on the left
   * ---------------------------------------------------------------- */
  const monitor = new THREE.Group();
  monitor.name = 'monitor';
  room.add(monitor);
  addMesh(monitor, rounded(300, 18, 190, 4, 2), mat.monitorBody, -720, deskCfg.topY + 9, -770, {
    name: 'monitor-foot',
  });
  addMesh(monitor, new THREE.BoxGeometry(58, 168, 52), mat.monitorBody, -720, deskCfg.topY + 100, -782, {
    name: 'monitor-neck',
  });
  addMesh(monitor, rounded(736, 432, 32, 7, 3), mat.monitorBody, -720, 322, -758, {
    name: 'monitor-shell',
  });
  const monitorScreen = addMesh(monitor, new THREE.PlaneGeometry(690, 392), mat.screen, -720, 326, -741.7, {
    name: 'monitor-screen',
  });
  monitorScreen.renderOrder = 0;
  // A small sticky note under the screen edge.
  const noteMat = std({ color: 0xd9b95d, roughness: 0.82, metalness: 0, envMapIntensity: 0.12 });
  addMesh(monitor, new THREE.PlaneGeometry(72, 72), noteMat, -1020, 148, -741.2, {
    name: 'sticky-note',
    rotation: [0, 0, 0.06],
  });

  /* ---------------------------------------------------------------- *
   *  Keyboard + mouse
   * ---------------------------------------------------------------- */
  const keyboard = new THREE.Group();
  keyboard.name = 'keyboard';
  room.add(keyboard);
  addMesh(keyboard, rounded(580, 18, 200, 5, 2), mat.keyboardBody, 0, matCfg.topY + 9, 520, {
    name: 'keyboard-body',
  });
  const keyTop = addMesh(keyboard, new THREE.PlaneGeometry(558, 182), mat.keys, 0, matCfg.topY + 18.2, 520, {
    name: 'keyboard-keys',
    rotation: [-Math.PI / 2, 0, 0],
  });
  keyTop.renderOrder = 1;
  // Front RGB underglow strip.
  const rgbStrip = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x2bd4ff), toneMapped: false, fog: false });
  addMesh(keyboard, new THREE.BoxGeometry(530, 1.2, 1.2), rgbStrip, 0, matCfg.topY + 1.2, 621, {
    name: 'keyboard-underglow',
  });

  addMesh(room, rounded(82, 31, 124, 10, 3), mat.mouseBody, 410, matCfg.topY + 15.5, 520, {
    name: 'mouse',
  });
  addMesh(room, rounded(14, 8, 32, 3, 2), mat.blackMetal, 410, matCfg.topY + 32.5, 512, {
    name: 'mouse-wheel',
  });

  /* ---------------------------------------------------------------- *
   *  Articulated desk lamp (warm practical)
   * ---------------------------------------------------------------- */
  const lamp = new THREE.Group();
  lamp.name = 'desk-lamp';
  room.add(lamp);
  const lampBase = new THREE.Vector3(870, deskCfg.topY, -610);
  addMesh(lamp, new THREE.CylinderGeometry(95, 102, 24, 32), mat.blackMetal, lampBase.x, lampBase.y + 12, lampBase.z, {
    name: 'lamp-base',
  });
  const p0 = new THREE.Vector3(lampBase.x, lampBase.y + 24, lampBase.z);
  const p1 = new THREE.Vector3(lampBase.x, 292, lampBase.z);
  const p2 = new THREE.Vector3(658, 408, -486);
  const p3 = new THREE.Vector3(556, 336, -370);
  addCylinderBetween(lamp, p0, p1, 11, mat.blackMetal, 'lamp-post');
  addCylinderBetween(lamp, p1, p2, 9, mat.blackMetal, 'lamp-arm');
  addMesh(lamp, new THREE.SphereGeometry(20, 16, 10), mat.brass, p1.x, p1.y, p1.z, {
    name: 'lamp-joint',
  });
  addMesh(lamp, new THREE.SphereGeometry(15, 14, 9), mat.brass, p2.x, p2.y, p2.z, {
    name: 'lamp-joint-head',
  });
  // The cone's apex is toward the arm joint and its opening faces the desk.
  const shade = addMesh(lamp, new THREE.ConeGeometry(122, 172, 32, 1, true), mat.lampShade, 0, 0, 0, {
    name: 'lamp-shade',
  });
  setObjectBetween(shade, p3, p2);
  shade.scale.y = 1;
  const shadeInner = addMesh(lamp, new THREE.ConeGeometry(112, 160, 32, 1, true), mat.lampInner, 0, 0, 0, {
    name: 'lamp-shade-inner',
  });
  setObjectBetween(shadeInner, p3, p2);
  const bulbPos = p3.clone().lerp(p2, 0.22);
  addMesh(lamp, new THREE.SphereGeometry(18, 18, 12), mat.bulb, bulbPos.x, bulbPos.y, bulbPos.z, {
    name: 'lamp-bulb',
  });

  /* ---------------------------------------------------------------- *
   *  Mug
   * ---------------------------------------------------------------- */
  const mug = new THREE.Group();
  mug.name = 'mug';
  room.add(mug);
  addMesh(mug, new THREE.CylinderGeometry(40, 34, 92, 32, 1, true), mat.ceramic, 650, matCfg.topY + 46, 235, {
    name: 'mug-body',
  });
  addMesh(mug, new THREE.CircleGeometry(34, 32), mat.ceramic, 650, matCfg.topY + 0.2, 235, {
    name: 'mug-bottom',
    rotation: [-Math.PI / 2, 0, 0],
  });
  const coffee = new THREE.MeshBasicMaterial({ color: 0x100b08, toneMapped: false, fog: false });
  addMesh(mug, new THREE.CircleGeometry(34.5, 32), coffee, 650, matCfg.topY + 82.5, 235, {
    name: 'coffee',
    rotation: [-Math.PI / 2, 0, 0],
  });
  const handle = addMesh(mug, new THREE.TorusGeometry(27, 7.5, 12, 24, Math.PI), mat.ceramic, 690, matCfg.topY + 47, 235, {
    name: 'mug-handle',
    rotation: [0, 0, -Math.PI / 2],
  });
  handle.scale.set(1, 1.05, 1);

  // Small additive wisps above the mug. They are only visible after the mug is
  // clicked and are parented to the room so the street cameras never see them.
  const mugSteam = new THREE.Group();
  mugSteam.name = 'mug-steam';
  mugSteam.visible = false;
  room.add(mugSteam);
  const mugSteamBaseY = matCfg.topY + 96;
  const mugSteamSprites = [];
  for (let i = 0; i < 5; i++) {
    const sprite = createGlowSprite(0xd3e3ef, 34, 0.0, { renderOrder: 4 });
    sprite.position.set(650, mugSteamBaseY, 235);
    sprite.userData.phase = i / 5;
    sprite.userData.lateral = 0.55 + i * 0.23;
    sprite.userData.speed = 0.23 + i * 0.017;
    sprite.material.opacity = 0;
    mugSteam.add(sprite);
    mugSteamSprites.push(sprite);
  }

  /* ---------------------------------------------------------------- *
   *  Open sketchbook
   * ---------------------------------------------------------------- */
  const notebook = new THREE.Group();
  notebook.name = 'sketchbook';
  room.add(notebook);
  const nbX = -515;
  const nbZ = 545;
  addMesh(notebook, rounded(478, 16, 312, 4, 2), mat.notebookLeather, nbX, matCfg.topY + 8, nbZ, {
    name: 'sketchbook-cover',
  });
  for (const side of [-1, 1]) {
    addMesh(notebook, new THREE.BoxGeometry(222, 16, 292), mat.paperEdge, nbX + side * 112, matCfg.topY + 24, nbZ, {
      name: 'sketchbook-paper-block',
    });
  }
  addMesh(notebook, new THREE.PlaneGeometry(466, 290), mat.paper, nbX, matCfg.topY + 32.4, nbZ, {
    name: 'sketchbook-pages',
    rotation: [-Math.PI / 2, 0, 0],
  });
  // Spiral binding.
  for (let i = -5; i <= 5; i++) {
    addMesh(notebook, new THREE.TorusGeometry(5, 1.8, 6, 14), mat.darkBrass, nbX, matCfg.topY + 33, nbZ + i * 26, {
      rotation: [Math.PI / 2, 0, 0],
      name: 'sketchbook-ring',
    });
  }
  const pen = new THREE.Group();
  pen.name = 'pen';
  notebook.add(pen);
  addMesh(pen, new THREE.CylinderGeometry(3.4, 3.4, 150, 10), mat.brass, 0, 0, 0, {
    rotation: [0, 0, Math.PI / 2],
  });
  addMesh(pen, new THREE.ConeGeometry(4.2, 22, 10), mat.brass, 85, 0, 0, {
    rotation: [0, 0, -Math.PI / 2],
  });
  pen.position.set(nbX + 84, matCfg.topY + 40, nbZ + 112);
  pen.rotation.y = 0.28;

  /* ---------------------------------------------------------------- *
   *  Potted plant
   * ---------------------------------------------------------------- */
  const plant = new THREE.Group();
  plant.name = 'plant';
  room.add(plant);
  addMesh(plant, new THREE.CylinderGeometry(52, 42, 92, 24), mat.plantPot, -1010, deskCfg.topY + 46, -690, {
    name: 'plant-pot',
  });
  addMesh(plant, new THREE.TorusGeometry(51, 5.5, 10, 24), mat.plantPot, -1010, deskCfg.topY + 91, -690, {
    name: 'plant-rim',
  });
  const plantRng = createRng(507);
  const leafGeos = [];
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2 + plantRng.range(-0.18, 0.18);
    const tilt = plantRng.range(0.15, 0.8);
    const reach = plantRng.range(26, 66);
    const lift = plantRng.range(78, 190);
    const leaf = new THREE.SphereGeometry(1, 7, 5);
    leaf.scale(8.5, plantRng.range(42, 72), 4.2);
    leaf.rotateZ(tilt * (i % 2 ? 0.76 : 0.52));
    leaf.rotateY(angle);
    leaf.translate(
      -1010 + Math.cos(angle) * reach,
      deskCfg.topY + lift,
      -690 + Math.sin(angle) * reach,
    );
    leafGeos.push(leaf);
  }
  const leafMesh = addMesh(plant, mergeGeometries(leafGeos, false), mat.leaf, 0, 0, 0, {
    name: 'plant-leaves',
  });
  leafMesh.frustumCulled = false;
  // A few visible stems.
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 + 0.3;
    const a = new THREE.Vector3(-1010, deskCfg.topY + 90, -690);
    const b = new THREE.Vector3(-1010 + Math.cos(angle) * 36, deskCfg.topY + 168, -690 + Math.sin(angle) * 36);
    addCylinderBetween(plant, a, b, 3.2, mat.stem, 'plant-stem', 6);
  }

  /* ---------------------------------------------------------------- *
   *  Outer sky (shared shader) for the studio window
   * ---------------------------------------------------------------- */
  const outerSky = new THREE.Mesh(new THREE.SphereGeometry(6000, 48, 32), sky.material);
  outerSky.name = 'terrarium-window-sky';
  outerSky.frustumCulled = false;
  outerSky.renderOrder = -20;
  outerSky.layers.set(TERRARIUM.outerLayer);
  room.add(outerSky);

  // The objects are merged for draw-call efficiency below, so sample their
  // bounds first and use invisible, raycastable boxes for hover/click picking.
  room.updateWorldMatrix(true, true);
  const interactionBoxes = [
    ['monitor', monitor],
    ['keyboard', keyboard],
    ['lamp', lamp],
    ['mug', mug],
    ['notebook', notebook],
    ['plant', plant],
  ].map(([id, object]) => ({
    id,
    box: new THREE.Box3().setFromObject(object).expandByScalar(8),
  }));

  /* ---------------------------------------------------------------- *
   *  Lights
   * ---------------------------------------------------------------- */
  const windowLight = new THREE.DirectionalLight(0x526bff, 0.0);
  windowLight.name = 'terrarium-window-light';
  windowLight.position.set(0, 1200, -2400);
  windowLight.target.position.set(0, 90, -100);
  windowLight.castShadow = false;
  lightRig.add(windowLight, windowLight.target);

  const lampLight = new THREE.SpotLight(0xffb26b, 0, 2400, 0.75, 0.9, 2);
  lampLight.name = 'terrarium-lamp-light';
  lampLight.position.copy(bulbPos);
  // The practical is a soft work light rather than a narrow pin spot: it
  // should pool across the keyboard/keymat in front of the tank, not only on
  // the tank lid. The shade geometry above is aimed at the same patch.
  lampLight.target.position.set(50, -20, 200);
  lampLight.castShadow = false;
  lightRig.add(lampLight, lampLight.target);

  // Invisible soft bounce for the studio presentation. The visible lamp is
  // behind the tank and rim-lights the glass; this fills the keyboard, front
  // faces and the city's street-facing facades that the camera actually sees.
  const bounceLight = new THREE.DirectionalLight(0xffc993, 0);
  bounceLight.name = 'terrarium-studio-bounce';
  bounceLight.position.set(760, 640, 1800);
  bounceLight.target.position.set(0, 60, -60);
  bounceLight.castShadow = false;
  lightRig.add(bounceLight, bounceLight.target);

  /* ---------------------------------------------------------------- *
   *  Layers, assets and lifecycle
   * ---------------------------------------------------------------- */
  // All room props are static. Collapse shared materials into a handful of
  // draw calls before the layers are assigned; transparent glass, the shader
  // window rain and the shared outer sky are automatically left untouched.
  const roomMergeStats = mergeStaticMeshes(room, { name: 'terrarium-static' });

  // Invisible pick volumes, added after the merge so they never affect the
  // merged draw-call budget. Raycasting works on hidden meshes; the renderer
  // skips them, and the layer traversal below still marks them as room-only.
  const interactionDim = new THREE.Vector3();
  const interactionCenter = new THREE.Vector3();
  const interactionMaterial = new THREE.MeshBasicMaterial({ visible: false });
  const interactionTargets = [];
  for (const { id, box } of interactionBoxes) {
    box.getSize(interactionDim);
    box.getCenter(interactionCenter);
    const proxy = new THREE.Mesh(
      new THREE.BoxGeometry(interactionDim.x, interactionDim.y, interactionDim.z),
      interactionMaterial,
    );
    proxy.name = `hit-${id}`;
    proxy.position.copy(interactionCenter);
    proxy.visible = false;
    proxy.userData.interaction = id;
    proxy.userData.noKeyShadow = true;
    proxy.updateMatrixWorld(true);
    room.add(proxy);
    interactionTargets.push(proxy);
  }

  room.traverse((object) => {
    if (object.isMesh || object.isPoints || object.isSprite || object.isLine) {
      object.layers.set(TERRARIUM.roomLayer);
      object.userData.noKeyShadow = true;
    }
  });
  outerSky.layers.set(TERRARIUM.outerLayer);

  scene.add(room, lightRig);

  function isLampEffectivelyOn() {
    const mode = ROOM_LIGHT_MODES[current.mode] || ROOM_LIGHT_MODES.night;
    if (current.lampOverride !== null) return current.lampOverride;
    return mode.lamp.intensity > LAMP_AUTO_ON_THRESHOLD;
  }

  function applyKeyboardRgb() {
    rgbStrip.color.setHex(INTERACTION_RGB[current.rgbIndex] || INTERACTION_RGB[0]);
  }

  function applyRoomLights() {
    const mode = ROOM_LIGHT_MODES[current.mode] || ROOM_LIGHT_MODES.night;
    const active = current.presentation === 'desk';
    const autoLampOn = mode.lamp.intensity > LAMP_AUTO_ON_THRESHOLD;

    windowLight.color.setHex(mode.window.color);
    windowLight.intensity = active ? mode.window.intensity : 0;

    let lampIntensity = mode.lamp.intensity;
    let lampEmissive = mode.lampEmissive;
    if (current.lampOverride === false) {
      lampIntensity = 0;
      lampEmissive = 0;
    } else if (current.lampOverride === true && !autoLampOn) {
      // Daytime's auto practical is only 3,000 lm; an explicit click should
      // still turn on a readable warm practical instead of doing nothing.
      lampIntensity = LAMP_MANUAL_INTENSITY;
      lampEmissive = LAMP_MANUAL_EMISSIVE;
    }
    lampLight.color.setHex(mode.lamp.color);
    lampLight.intensity = active ? lampIntensity : 0;

    bounceLight.color.setHex(mode.bounce.color);
    bounceLight.intensity = active
      ? mode.bounce.intensity * (current.lampOverride === false ? 0.28 : 1)
      : 0;

    if (active && current.monitorOn && mode.screenGlow) mat.screen.color.setRGB(...mode.screenGlow);
    else if (active) mat.screen.color.setRGB(0.012, 0.014, 0.018);
    else mat.screen.color.setRGB(0.95, 0.97, 1);

    mat.lampInner.emissiveIntensity = active ? lampEmissive : 0;
    mat.bulb.color.setHex(active && current.lampOverride !== false ? 0xffcf96 : 0x302a22);
  }

  function setTimeMode(modeKey) {
    if (!ROOM_LIGHT_MODES[modeKey]) return;
    current.mode = modeKey;
    applyRoomLights();
  }

  function setPresentation(presentation) {
    current.presentation = presentation === 'desk' ? 'desk' : 'city';
    room.visible = current.presentation === 'desk';
    applyRoomLights();
  }

  function getInteractionLabel(id) {
    switch (id) {
      case 'lamp':
        return isLampEffectivelyOn() ? '台灯 · 点击关闭' : '台灯 · 点击打开';
      case 'monitor':
        return current.monitorOn ? '显示器 · 点击熄灭' : '显示器 · 点击唤醒';
      case 'keyboard':
        return '键盘背光 · 点击换色';
      case 'mug':
        return current.mugSteam ? '马克杯 · 关闭热气' : '马克杯 · 冒出热气';
      case 'plant':
        return '盆栽 · 轻轻晃一下';
      case 'notebook':
        return '笔记本 · 打开作品集 ↗';
      default:
        return '';
    }
  }

  function triggerInteraction(id) {
    switch (id) {
      case 'lamp':
        current.lampOverride = !isLampEffectivelyOn();
        applyRoomLights();
        return true;
      case 'monitor':
        current.monitorOn = !current.monitorOn;
        applyRoomLights();
        return true;
      case 'keyboard':
        current.rgbIndex = (current.rgbIndex + 1) % INTERACTION_RGB.length;
        applyKeyboardRgb();
        return true;
      case 'mug':
        current.mugSteam = !current.mugSteam;
        mugSteam.visible = current.mugSteam && current.presentation === 'desk';
        return true;
      case 'plant':
        current.leafSway = Math.max(current.leafSway, 15);
        return true;
      case 'notebook':
        window.open(TERRARIUM.assignmentUrl, '_blank', 'noopener,noreferrer');
        return true;
      default:
        return false;
    }
  }

  onUpdate((dt, time) => {
    // Idle breeze plus a decaying click impulse. dt is seconds.
    current.leafSway += (0.8 - current.leafSway) * (1 - Math.exp(-dt * 2.4));
    leafSwayUniforms.uLeafSway.value = current.leafSway;
    leafSwayUniforms.uLeafSwayTime.value = time;

    if (current.mugSteam && current.presentation === 'desk') {
      mugSteam.visible = true;
      for (const sprite of mugSteamSprites) {
        const phase = sprite.userData.phase;
        const life = (time * sprite.userData.speed + phase) % 1;
        const lateral = sprite.userData.lateral;
        sprite.position.set(
          650 + Math.sin(time * 0.62 + phase * 8.2) * 11 * life * lateral,
          mugSteamBaseY + life * 86,
          235 + Math.cos(time * 0.48 + phase * 9.1) * 7 * life * lateral,
        );
        sprite.material.opacity = Math.sin(Math.PI * life) * 0.135 * (0.75 + 0.25 * Math.sin(time * 1.7 + phase * 7));
        const size = 27 + life * 38;
        sprite.scale.set(size, size, 1);
      }
    } else {
      mugSteam.visible = false;
    }
  });

  applyKeyboardRgb();
  applyRoomLights();

  return {
    room,
    lightRig,
    outerSky,
    lights: { window: windowLight, lamp: lampLight, bounce: bounceLight },
    mergeStats: roomMergeStats,
    interactionTargets,
    getInteractionLabel,
    triggerInteraction,
    getInteractionState: () => ({
      lampOn: isLampEffectivelyOn(),
      lampOverride: current.lampOverride,
      monitorOn: current.monitorOn,
      rgbIndex: current.rgbIndex,
      mugSteam: current.mugSteam,
      leafSway: current.leafSway,
    }),
    get mode() {
      return current.mode;
    },
    get presentation() {
      return current.presentation;
    },
    setTimeMode,
    setPresentation,
  };
}
