import * as THREE from 'three';
import { createRng } from './core.js';
import {
  makeCanvas,
  canvasTexture,
  rr,
  FONT_DISPLAY,
  FONT_MONO,
  FONT_SERIF,
} from './textures.js';

/**
 * Procedural textures for the indoor desk stage.
 *
 * The rest of the project is deliberately offline and texture-free at runtime;
 * this stage keeps that contract by generating every surface in Canvas 2D.
 * Colors are authored for the warm desk / dark studio contrast around the
 * neon terrarium, not as a second copy of any Asset Lab material.
 */

const repeat = (texture, x, y) => {
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(x, y);
  return texture;
};

/** Walnut desk + tank plinth. Returns matching color and roughness maps. */
export function createWalnutMaps(seed = 4) {
  const size = 512;
  const colorCanvas = makeCanvas(size, size);
  const roughCanvas = makeCanvas(size, size);
  const c = colorCanvas.getContext('2d');
  const r = roughCanvas.getContext('2d');
  const rng = createRng(seed);

  c.fillStyle = '#36221a';
  c.fillRect(0, 0, size, size);
  r.fillStyle = '#a9a9a9';
  r.fillRect(0, 0, size, size);

  // Broad tonal bands run across the board.
  for (let i = 0; i < 22; i++) {
    const y = rng.range(-30, size + 30);
    const h = rng.range(8, 36);
    const g = c.createLinearGradient(0, y, 0, y + h);
    const a = rng.range(0.06, 0.24);
    g.addColorStop(0, `rgba(115, 68, 47, 0)`);
    g.addColorStop(0.45, `rgba(150, 94, 65, ${a})`);
    g.addColorStop(1, `rgba(18, 9, 7, 0)`);
    c.fillStyle = g;
    c.fillRect(0, y, size, h);
    r.fillStyle = `rgba(255,255,255,${rng.range(0.03, 0.1)})`;
    r.fillRect(0, y, size, h);
  }

  // Long wavy grain lines.
  for (let i = 0; i < 170; i++) {
    const y = rng.range(-10, size + 10);
    const amp = rng.range(1.5, 9);
    const freq = rng.range(0.008, 0.026);
    const phase = rng.range(0, Math.PI * 2);
    const dark = rng.chance(0.66);
    c.beginPath();
    for (let x = -8; x <= size + 8; x += 8) {
      const yy = y + Math.sin(x * freq + phase) * amp + Math.sin(x * 0.04 + phase * 1.7) * 1.8;
      if (x === -8) c.moveTo(x, yy);
      else c.lineTo(x, yy);
    }
    c.strokeStyle = dark
      ? `rgba(16, 8, 6, ${rng.range(0.12, 0.32)})`
      : `rgba(151, 93, 62, ${rng.range(0.08, 0.22)})`;
    c.lineWidth = rng.range(0.5, 2.4);
    c.stroke();

    r.beginPath();
    for (let x = -8; x <= size + 8; x += 12) {
      const yy = y + Math.sin(x * freq + phase) * amp;
      if (x === -8) r.moveTo(x, yy);
      else r.lineTo(x, yy);
    }
    r.strokeStyle = dark ? 'rgba(40,40,40,0.22)' : 'rgba(235,235,235,0.16)';
    r.lineWidth = rng.range(0.8, 3);
    r.stroke();
  }

  // Two restrained knots and a few pores.
  for (const [kx, ky, kr] of [[132, 166, 38], [386, 356, 49]]) {
    for (let ring = 0; ring < 9; ring++) {
      c.beginPath();
      c.ellipse(kx, ky, kr * (0.22 + ring * 0.115), kr * (0.1 + ring * 0.055), 0.2, 0, Math.PI * 2);
      c.strokeStyle = `rgba(12, 7, 5, ${0.32 - ring * 0.025})`;
      c.lineWidth = 1.4;
      c.stroke();
    }
    r.beginPath();
    r.ellipse(kx, ky, kr * 0.64, kr * 0.31, 0.2, 0, Math.PI * 2);
    r.fillStyle = 'rgba(40,40,40,0.2)';
    r.fill();
  }
  for (let i = 0; i < 1600; i++) {
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    c.fillStyle = `rgba(10, 6, 5, ${rng.range(0.04, 0.18)})`;
    c.fillRect(x, y, rng.range(0.5, 2.5), rng.range(0.5, 1.6));
  }

  const map = repeat(canvasTexture(colorCanvas), 1, 1);
  const roughnessMap = repeat(canvasTexture(roughCanvas), 1, 1);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  return { map, roughnessMap };
}

/** Dark plaster/paint for side walls; subtle mottling rather than a pattern. */
export function createWallPaintMaps(seed = 9) {
  const size = 512;
  const colorCanvas = makeCanvas(size, size);
  const roughCanvas = makeCanvas(size, size);
  const c = colorCanvas.getContext('2d');
  const r = roughCanvas.getContext('2d');
  const rng = createRng(seed);
  c.fillStyle = '#30363c';
  c.fillRect(0, 0, size, size);
  r.fillStyle = '#c0c0c0';
  r.fillRect(0, 0, size, size);

  for (let i = 0; i < 9000; i++) {
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    const radius = rng.range(0.4, 2.2);
    const light = rng.chance(0.5);
    c.fillStyle = light
      ? `rgba(88, 96, 103, ${rng.range(0.02, 0.08)})`
      : `rgba(9, 12, 16, ${rng.range(0.025, 0.11)})`;
    c.fillRect(x, y, radius, radius);
    r.fillStyle = `rgba(${light ? 230 : 80},${light ? 230 : 80},${light ? 230 : 80},${rng.range(0.03, 0.12)})`;
    r.fillRect(x, y, radius, radius);
  }
  // A quiet vertical trowel rhythm, kept below conscious visibility.
  for (let i = 0; i < 26; i++) {
    const x = rng.range(0, size);
    c.fillStyle = `rgba(0,0,0,${rng.range(0.015, 0.05)})`;
    c.fillRect(x, 0, rng.range(1, 5), size);
  }

  const map = repeat(canvasTexture(colorCanvas), 1, 1);
  const roughnessMap = repeat(canvasTexture(roughCanvas), 1, 1);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  return { map, roughnessMap };
}

/** Acoustic slat wall for the studio backdrop. */
export function createSlatWallMaps(seed = 21) {
  const size = 512;
  const colorCanvas = makeCanvas(size, size);
  const roughCanvas = makeCanvas(size, size);
  const c = colorCanvas.getContext('2d');
  const r = roughCanvas.getContext('2d');
  const rng = createRng(seed);
  c.fillStyle = '#050607';
  c.fillRect(0, 0, size, size);
  r.fillStyle = '#e4e4e4';
  r.fillRect(0, 0, size, size);

  const slats = 32;
  const gap = 3.2;
  const slatW = size / slats;
  for (let i = 0; i < slats; i++) {
    const x = i * slatW + gap / 2;
    const w = slatW - gap;
    const g = c.createLinearGradient(x, 0, x + w, 0);
    const lift = rng.range(-10, 12);
    const base = 66 + lift;
    g.addColorStop(0, 'rgba(13, 8, 6, 0.9)');
    g.addColorStop(0.28, `rgb(${base + 30}, ${base + 15}, ${base + 7})`);
    g.addColorStop(0.62, `rgb(${base + 54}, ${base + 32}, ${base + 18})`);
    g.addColorStop(1, 'rgba(17, 10, 8, 0.95)');
    c.fillStyle = g;
    c.fillRect(x, 0, w, size);
    r.fillStyle = `rgb(${150 + lift}, ${150 + lift}, ${150 + lift})`;
    r.fillRect(x, 0, w, size);

    // Grain on the front of each slat.
    for (let k = 0; k < 9; k++) {
      const yy = rng.range(0, size);
      c.fillStyle = `rgba(8, 5, 4, ${rng.range(0.06, 0.22)})`;
      c.fillRect(x + rng.range(0, w), yy, rng.range(0.6, 1.4), rng.range(30, 160));
    }
  }
  const map = repeat(canvasTexture(colorCanvas), 1, 1);
  const roughnessMap = repeat(canvasTexture(roughCanvas), 1, 1);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  return { map, roughnessMap };
}

/** Deep-green cutting mat under the tank, keyboard and tools. */
export function createDeskMatTexture() {
  const size = 1024;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, '#1b2e27');
  g.addColorStop(0.48, '#1f362d');
  g.addColorStop(1, '#15251f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  // Grid: 20 cells, with fine subdivisions.
  const cells = 20;
  const step = size / cells;
  ctx.lineWidth = 1;
  for (let i = 0; i <= cells; i++) {
    const p = Math.round(i * step) + 0.5;
    ctx.strokeStyle = i % 5 === 0 ? 'rgba(141, 208, 190, 0.25)' : 'rgba(119, 184, 168, 0.12)';
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }
  for (let i = 0; i <= cells * 4; i++) {
    const p = Math.round((i * step) / 4) + 0.5;
    if (i % 4 === 0) continue;
    ctx.strokeStyle = 'rgba(125, 187, 172, 0.035)';
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
  }

  ctx.font = `600 15px ${FONT_MONO}`;
  ctx.fillStyle = 'rgba(168, 226, 205, 0.4)';
  for (let i = 1; i < cells; i++) {
    ctx.fillText(String(i), i * step + 4, 20);
    ctx.fillText(String(cells - i), 6, i * step - 4);
  }
  ctx.font = `600 24px ${FONT_DISPLAY}`;
  ctx.fillStyle = 'rgba(192, 239, 223, 0.62)';
  ctx.fillText('NEON RAIN / MODEL WORKBENCH', 30, size - 42);
  ctx.font = `12px ${FONT_MONO}`;
  ctx.fillStyle = 'rgba(154, 213, 194, 0.46)';
  ctx.fillText('SECTOR 08 · DISPLAY BUILD 2.4 · KEEP AWAY FROM WATER', 31, size - 22);

  // A few marker frames and masking-tape strips.
  ctx.strokeStyle = 'rgba(255, 164, 104, 0.32)';
  ctx.lineWidth = 2;
  ctx.strokeRect(210, 236, 470, 380);
  ctx.strokeStyle = 'rgba(174, 236, 235, 0.2)';
  ctx.setLineDash([8, 8]);
  ctx.strokeRect(270, 290, 350, 270);
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(227, 206, 148, 0.18)';
  ctx.save();
  ctx.translate(660, 84);
  ctx.rotate(-0.07);
  ctx.fillRect(-66, 0, 132, 34);
  ctx.restore();

  return canvasTexture(canvas);
}

/** Software / project view on the studio monitor. */
export function createScreenTexture() {
  const w = 1024;
  const h = 576;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#07101c');
  grad.addColorStop(1, '#0b1726');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Window chrome.
  ctx.fillStyle = '#0b1729';
  ctx.fillRect(0, 0, w, 34);
  ctx.fillStyle = '#162b47';
  ctx.fillRect(0, 34, w, 1);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(20 + i * 18, 17, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = ['#ff6c8f', '#ffcf6b', '#6ee5bd'][i];
    ctx.globalAlpha = 0.78;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.font = `600 12px ${FONT_MONO}`;
  ctx.fillStyle = 'rgba(163, 208, 235, 0.64)';
  ctx.fillText('NEON RAIN · OBSERVATORY PROJECT / TERRARIUM_04.BLEND', 88, 22);

  // Left tool rail.
  ctx.fillStyle = 'rgba(12, 26, 45, 0.8)';
  ctx.fillRect(0, 35, 122, h - 35);
  ctx.strokeStyle = 'rgba(103, 185, 223, 0.16)';
  ctx.beginPath();
  ctx.moveTo(122, 35);
  ctx.lineTo(122, h);
  ctx.stroke();
  const tools = ['VIEW', 'LIGHT', 'GRID', 'RENDER', 'CAM'];
  tools.forEach((t, i) => {
    ctx.fillStyle = i === 0 ? 'rgba(57, 187, 228, 0.2)' : 'rgba(255,255,255,0.035)';
    ctx.fillRect(14, 58 + i * 44, 94, 31);
    ctx.fillStyle = i === 0 ? '#a9efff' : 'rgba(143, 185, 212, 0.66)';
    ctx.font = `600 11px ${FONT_MONO}`;
    ctx.fillText(t, 26, 78 + i * 44);
  });
  ctx.fillStyle = 'rgba(159, 205, 232, 0.4)';
  ctx.font = `10px ${FONT_MONO}`;
  ctx.fillText('WORLD', 22, 324);
  ctx.fillText('SECTOR 08', 22, 342);
  ctx.fillStyle = 'rgba(255, 92, 196, 0.75)';
  ctx.fillText('● LINK STABLE', 22, 520);

  // Main viewport with a neon-grid city silhouette.
  ctx.save();
  ctx.beginPath();
  ctx.rect(142, 54, 620, 430);
  ctx.clip();
  const bg = ctx.createLinearGradient(0, 54, 0, 484);
  bg.addColorStop(0, '#081827');
  bg.addColorStop(0.55, '#101a2c');
  bg.addColorStop(1, '#060b14');
  ctx.fillStyle = bg;
  ctx.fillRect(142, 54, 620, 430);

  ctx.strokeStyle = 'rgba(96, 205, 235, 0.15)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 15; i++) {
    ctx.beginPath();
    ctx.moveTo(142, 344 + i * 10);
    ctx.lineTo(762, 344 + i * 10);
    ctx.stroke();
  }
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    ctx.moveTo(142 + i * 42, 250);
    ctx.lineTo(330 + i * 26, 484);
    ctx.stroke();
  }
  const heights = [118, 210, 155, 284, 190, 336, 226, 170, 256, 204, 300, 162, 236, 182, 320, 245];
  for (let i = 0; i < heights.length; i++) {
    const bh = heights[i];
    const bx = 166 + i * 36;
    const bw = 23 + (i % 3) * 4;
    ctx.fillStyle = '#0b1727';
    ctx.fillRect(bx, 484 - bh, bw, bh);
    ctx.fillStyle = i % 2 ? 'rgba(87, 229, 255, 0.55)' : 'rgba(255, 83, 202, 0.4)';
    ctx.fillRect(bx, 484 - bh, bw, 2);
    ctx.fillStyle = 'rgba(115, 216, 241, 0.24)';
    for (let j = 0; j < Math.floor(bh / 18); j++) {
      ctx.fillRect(bx + 4, 484 - bh + 10 + j * 18, 4, 2);
      ctx.fillRect(bx + 13, 484 - bh + 10 + j * 18, 4, 2);
    }
  }
  ctx.fillStyle = 'rgba(104, 225, 255, 0.12)';
  ctx.fillRect(142, 54, 620, 1);
  ctx.restore();

  // Right inspector.
  ctx.fillStyle = 'rgba(11, 26, 43, 0.9)';
  ctx.fillRect(782, 35, 242, h - 35);
  ctx.strokeStyle = 'rgba(103, 185, 223, 0.16)';
  ctx.beginPath();
  ctx.moveTo(782, 35);
  ctx.lineTo(782, h);
  ctx.stroke();
  ctx.font = `600 12px ${FONT_MONO}`;
  ctx.fillStyle = '#c0e9ff';
  ctx.fillText('SCENE / 光与玻璃', 802, 72);
  ctx.fillStyle = 'rgba(146, 194, 219, 0.7)';
  ctx.font = `11px ${FONT_MONO}`;
  const rows = [
    ['IBL', 'PMREM × 3'],
    ['SHADOW', '4096 / SOFT'],
    ['GTAO', '0.35 / 16'],
    ['BLOOM', '0.16 / 0.35'],
    ['EXPOSURE', '1.12 NIGHT'],
    ['GLASS', 'IOR 1.50 / THIN'],
  ];
  rows.forEach(([k, v], i) => {
    ctx.fillStyle = 'rgba(136, 182, 208, 0.62)';
    ctx.fillText(k, 802, 112 + i * 31);
    ctx.fillStyle = '#93e9ff';
    ctx.fillText(v, 896, 112 + i * 31);
  });
  ctx.fillStyle = 'rgba(255, 197, 119, 0.7)';
  ctx.font = `10px ${FONT_MONO}`;
  ctx.fillText('FRAME 000487 / 24 FPS', 802, 546);
  ctx.fillStyle = 'rgba(134, 185, 214, 0.5)';
  ctx.fillText('CLICK TO INSPECT TERRARIUM', 802, 562);

  // Quiet scanlines and vignette.
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#000';
  for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
  ctx.globalAlpha = 1;
  const vig = ctx.createRadialGradient(w * 0.45, h * 0.45, h * 0.2, w * 0.5, h * 0.5, w * 0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.38)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  return canvasTexture(canvas);
}

/** Brass plaque on the plinth, facing the room. */
export function createPlaqueTexture() {
  const w = 1024;
  const h = 256;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#242018');
  g.addColorStop(0.45, '#15130e');
  g.addColorStop(1, '#332a1d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(202, 167, 103, 0.76)';
  ctx.lineWidth = 4;
  ctx.strokeRect(16, 16, w - 32, h - 32);
  ctx.strokeStyle = 'rgba(202, 167, 103, 0.34)';
  ctx.lineWidth = 1;
  ctx.strokeRect(27, 27, w - 54, h - 54);

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(236, 213, 166, 0.94)';
  ctx.font = `600 73px ${FONT_SERIF}`;
  ctx.fillText('NEON RAIN', w / 2, 112);
  ctx.fillStyle = 'rgba(204, 175, 121, 0.85)';
  ctx.font = `600 25px ${FONT_MONO}`;
  ctx.fillText('SECTOR 08  ·  OBSERVATION TERRARIUM  ·  2088', w / 2, 168);
  ctx.fillStyle = 'rgba(203, 172, 111, 0.6)';
  ctx.font = `400 18px ${FONT_MONO}`;
  ctx.fillText('RAIN / GLASS / LIGHT / MEMORY', w / 2, 207);

  // Soft edge wear on the brass.
  const rng = createRng(88);
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = `rgba(240, 209, 151, ${rng.range(0.02, 0.16)})`;
    ctx.fillRect(rng.range(30, w - 30), rng.range(20, h - 20), rng.range(1, 12), rng.range(0.6, 2));
  }
  return canvasTexture(canvas);
}

/** Small blueprint pinned to the studio wall. */
export function createBlueprintTexture() {
  const w = 1024;
  const h = 704;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0b2232';
  ctx.fillRect(0, 0, w, h);
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, 'rgba(67, 157, 188, 0.16)');
  g.addColorStop(1, 'rgba(10, 24, 37, 0.04)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(142, 221, 237, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(w, y + 0.5);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(166, 235, 248, 0.54)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 42, w - 96, h - 84);
  ctx.strokeStyle = 'rgba(166, 235, 248, 0.2)';
  ctx.strokeRect(64, 58, w - 128, h - 116);

  ctx.fillStyle = 'rgba(190, 242, 251, 0.92)';
  ctx.font = `600 35px ${FONT_MONO}`;
  ctx.fillText('NEON RAIN // TERRARIUM STUDY', 92, 120);
  ctx.fillStyle = 'rgba(160, 219, 236, 0.65)';
  ctx.font = `15px ${FONT_MONO}`;
  ctx.fillText('SECTOR 08 · DISPLAY OBJECT 04 · SCALE 1:24 · REV C', 94, 149);

  // Top-down plan of the glass tank and city block.
  const ox = 300;
  const oy = 212;
  const tw = 424;
  const th = 300;
  ctx.strokeStyle = 'rgba(210, 246, 250, 0.78)';
  ctx.lineWidth = 3;
  ctx.strokeRect(ox, oy, tw, th);
  ctx.strokeStyle = 'rgba(112, 233, 255, 0.8)';
  ctx.lineWidth = 2;
  ctx.strokeRect(ox + 18, oy + 14, tw - 36, th - 26);
  for (let i = 0; i < 9; i++) {
    const bw = 26 + (i % 3) * 7;
    const bh = 74 + ((i * 37) % 120);
    ctx.fillStyle = i % 2 ? 'rgba(255, 104, 204, 0.18)' : 'rgba(92, 221, 255, 0.18)';
    ctx.fillRect(ox + 38 + i * 39, oy + th - 56 - bh, bw, bh);
    ctx.strokeStyle = i % 2 ? 'rgba(255, 115, 212, 0.7)' : 'rgba(96, 231, 255, 0.7)';
    ctx.strokeRect(ox + 38 + i * 39, oy + th - 56 - bh, bw, bh);
  }
  ctx.strokeStyle = 'rgba(204, 246, 250, 0.52)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(ox + tw / 2, oy - 34);
  ctx.lineTo(ox + tw / 2, oy + th + 34);
  ctx.moveTo(ox - 34, oy + th / 2);
  ctx.lineTo(ox + tw + 34, oy + th / 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(214, 250, 253, 0.7)';
  ctx.font = `13px ${FONT_MONO}`;
  ctx.fillText('CAM 00', ox + tw / 2 - 28, oy - 44);
  ctx.fillText('504 × 648', ox + 42, oy + 24);
  ctx.fillText('TANK 608 × 472 × 190', ox + 250, oy + 24);

  // Side notes / section markers.
  ctx.fillStyle = 'rgba(180, 236, 245, 0.62)';
  ctx.font = `14px ${FONT_MONO}`;
  const notes = [
    ['01', 'GLASS 3mm · FLOAT', 'DIFFUSION'],
    ['02', 'CITY LIGHT 23:48', 'WARM LAMP 2700K'],
    ['03', 'RAIN / 98% / WIND 2.2', 'CONTAINED'],
    ['04', 'MONITOR / OBSERVATION', 'REMOTE CAM'],
  ];
  notes.forEach((n, i) => {
    const x = 94;
    const y = 404 + i * 57;
    ctx.strokeStyle = 'rgba(171, 233, 243, 0.38)';
    ctx.strokeRect(x, y - 23, 166, 36);
    ctx.fillStyle = 'rgba(182, 240, 249, 0.8)';
    ctx.fillText(n[0], x + 12, y + 2);
    ctx.fillStyle = 'rgba(158, 219, 233, 0.7)';
    ctx.font = `11px ${FONT_MONO}`;
    ctx.fillText(n[1], x + 39, y - 4);
    ctx.fillText(n[2], x + 39, y + 10);
    ctx.font = `14px ${FONT_MONO}`;
  });

  // Stamps.
  ctx.save();
  ctx.translate(w - 174, h - 98);
  ctx.rotate(-0.12);
  ctx.strokeStyle = 'rgba(255, 111, 195, 0.7)';
  ctx.lineWidth = 3;
  ctx.strokeRect(-84, -28, 168, 56);
  ctx.fillStyle = 'rgba(255, 116, 199, 0.82)';
  ctx.font = `600 17px ${FONT_MONO}`;
  ctx.fillText('REV C / APPROVED', -68, 5);
  ctx.restore();

  return canvasTexture(canvas);
}

/** Keycaps/backlight map for the mechanical keyboard top. */
export function createKeyboardTexture() {
  const w = 1024;
  const h = 352;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#090b0f';
  ctx.fillRect(0, 0, w, h);
  const rows = 5;
  const cols = 15;
  const pad = 18;
  const kw = (w - pad * 2) / cols;
  const kh = (h - pad * 2) / rows;
  const labels = [
    'ESC', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'BK', 'DEL',
    'TAB', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\', 'PG',
    'CAP', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'ENT', 'SHIFT', '↑',
    'SHIFT', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'SHIFT', 'SHIFT', '←', '↓',
    'CTRL', 'WIN', 'ALT', '', '', '', 'SPACE', '', '', '', '', 'ALT', 'FN', '←', '→',
  ];
  const rng = createRng(901);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = pad + col * kw + 3;
      const y = pad + row * kh + 3;
      const cw = kw - 6;
      const ch = kh - 6;
      ctx.fillStyle = '#141a22';
      rr(ctx, x, y, cw, ch, 6);
      ctx.fill();
      ctx.strokeStyle = 'rgba(101, 169, 198, 0.2)';
      ctx.lineWidth = 1;
      ctx.stroke();
      // Under-key glow, pink on the left, cyan on the right.
      const tint = col < 7 ? 'rgba(255, 78, 199, 0.16)' : 'rgba(74, 224, 255, 0.15)';
      ctx.fillStyle = tint;
      rr(ctx, x + 3, y + ch - 6, cw - 6, 3, 2);
      ctx.fill();
      const label = labels[row * cols + col] || '';
      if (label) {
        ctx.fillStyle = 'rgba(204, 232, 244, 0.64)';
        ctx.font = `${label.length > 2 ? 11 : 14}px ${FONT_MONO}`;
        ctx.fillText(label, x + 8, y + ch * 0.6);
      }
      if (rng.chance(0.2)) {
        ctx.fillStyle = 'rgba(0,0,0,0.16)';
        ctx.fillRect(x + 4, y + 4, cw - 8, 1);
      }
    }
  }
  return canvasTexture(canvas);
}

/** Open notebook pages with a rough city plan sketch. */
export function createNotebookTexture() {
  const w = 768;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#b7ad95';
  ctx.fillRect(0, 0, w, h);
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, 'rgba(0,0,0,0.2)');
  g.addColorStop(0.06, 'rgba(0,0,0,0)');
  g.addColorStop(0.5, 'rgba(0,0,0,0.18)');
  g.addColorStop(0.94, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.18)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(60, 61, 57, 0.28)';
  ctx.lineWidth = 1;
  for (let x = 22; x < w; x += 23) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 20; y < h; y += 23) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(35, 38, 38, 0.7)';
  ctx.font = `600 19px ${FONT_MONO}`;
  ctx.fillText('TERRARIUM / LIGHT TEST 17', 34, 44);
  ctx.font = `13px ${FONT_MONO}`;
  ctx.fillStyle = 'rgba(50, 54, 54, 0.72)';
  for (let i = 0; i < 6; i++) {
    ctx.fillText(
      ['- rain should stay inside', '- bloom too strong? try .16', '- fix glass seam top right', '- warm lamp vs cyan city', '- day: keep shadows soft', '- check 4096 @ desk view'][i],
      34,
      78 + i * 27,
    );
  }

  // Hand-drawn tank sections.
  ctx.strokeStyle = 'rgba(30, 43, 48, 0.8)';
  ctx.lineWidth = 2;
  ctx.strokeRect(404, 76, 316, 184);
  ctx.beginPath();
  ctx.moveTo(418, 88);
  ctx.lineTo(418, 250);
  ctx.lineTo(706, 250);
  ctx.moveTo(436, 236);
  ctx.lineTo(436, 142);
  ctx.lineTo(456, 142);
  ctx.lineTo(456, 195);
  ctx.lineTo(482, 195);
  ctx.lineTo(482, 105);
  ctx.lineTo(506, 105);
  ctx.lineTo(506, 228);
  ctx.moveTo(548, 228);
  ctx.lineTo(548, 126);
  ctx.lineTo(572, 126);
  ctx.lineTo(572, 176);
  ctx.lineTo(596, 176);
  ctx.lineTo(596, 108);
  ctx.lineTo(622, 108);
  ctx.lineTo(622, 232);
  ctx.moveTo(656, 232);
  ctx.lineTo(656, 164);
  ctx.lineTo(690, 164);
  ctx.lineTo(690, 232);
  ctx.stroke();
  ctx.fillStyle = 'rgba(40, 48, 50, 0.7)';
  ctx.font = `11px ${FONT_MONO}`;
  ctx.fillText('A-A / GLASS', 408, 278);
  ctx.fillText('LAMP 2700K →', 420, 304);
  ctx.strokeStyle = 'rgba(40, 48, 50, 0.55)';
  ctx.beginPath();
  ctx.moveTo(420, 310);
  ctx.lineTo(680, 310);
  ctx.stroke();
  const marks = ['414', '516', '620', '704'];
  marks.forEach((n, i) => {
    ctx.fillText(n, 420 + i * 75, 326);
    ctx.beginPath();
    ctx.moveTo(420 + i * 75, 312);
    ctx.lineTo(420 + i * 75, 318);
    ctx.stroke();
  });

  // Highlighter marks in the margin.
  ctx.strokeStyle = 'rgba(255, 143, 206, 0.45)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(29, 66);
  ctx.lineTo(279, 66);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(82, 187, 255, 0.35)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(29, 198);
  ctx.lineTo(277, 198);
  ctx.stroke();

  // Assignment 5 is the one page that leaves the sketchbook: clicking the
  // notebook opens the portfolio in a new tab. Keep the note in the sketch's
  // existing red-pencil / blueprint language so it still belongs on the desk.
  ctx.fillStyle = 'rgba(255, 87, 68, 0.1)';
  ctx.fillRect(34, 332, 318, 134);
  ctx.strokeStyle = 'rgba(158, 45, 31, 0.82)';
  ctx.lineWidth = 3;
  ctx.strokeRect(34, 332, 318, 134);
  ctx.fillStyle = 'rgba(151, 40, 27, 0.96)';
  ctx.font = `700 40px ${FONT_SERIF}`;
  ctx.fillText('ASSIGNMENT 5', 50, 380);
  ctx.fillStyle = 'rgba(42, 50, 52, 0.88)';
  ctx.font = `700 20px ${FONT_MONO}`;
  ctx.fillText('OPEN PORTFOLIO ↗', 50, 413);
  ctx.strokeStyle = 'rgba(151, 40, 27, 0.72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(50, 426);
  ctx.lineTo(196, 426);
  ctx.stroke();
  ctx.fillStyle = 'rgba(70, 78, 78, 0.72)';
  ctx.font = `11px ${FONT_MONO}`;
  ctx.fillText('DONGRUNXI.GITHUB.IO/ASSIGNMENT5', 50, 448);

  // Pencil / ink stains.
  const rng = createRng(44);
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = `rgba(57, 53, 47, ${rng.range(0.015, 0.05)})`;
    ctx.fillRect(rng.range(0, w), rng.range(0, h), rng.range(1, 4), rng.range(1, 2));
  }
  return canvasTexture(canvas);
}

/** Real-world size of one tile of the glazing micro-detail maps (mm). */
export const GLASS_DETAIL_TILE_MM = 420;

/**
 * Procedural 2K glazing micro-detail maps for the showcase tank.
 *
 * A single tiling "defect height" image drives both outputs:
 *  - roughnessMap: the grayscale height image itself. The glass material scales
 *    it down to the polished base roughness, so smudges, wipe marks, scratches
 *    and dust become local roughness variation.
 *  - normalMap: a Sobel-derived tangent-space normal map from the same height
 *    field, giving the clearcoat and specular reflections a slight, physically
 *    motivated waviness without using transmission (which would require an
 *    expensive extra scene render pass).
 *
 * Both maps use the same 420 mm square tile and are sampled through explicit
 * world-space triplanar UVs on the five panes. Everything stays procedural and
 * offline; no external download or color/alpha scan is involved.
 */
export function createGlassSurfaceMaps(size = 2048) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rng = createRng(731);
  const baseByte = Math.round(0.08 * 255);
  ctx.fillStyle = `rgb(${baseByte}, ${baseByte}, ${baseByte})`;
  ctx.fillRect(0, 0, size, size);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const white = (a) => `rgba(255, 255, 255, ${a})`;
  const wrap = (draw) => {
    for (let ox = -1; ox <= 1; ox++) {
      for (let oy = -1; oy <= 1; oy++) {
        ctx.save();
        ctx.translate(ox * size, oy * size);
        draw();
        ctx.restore();
      }
    }
  };

  // Deep, soft waviness and broad hand smudges: tiny variations in the glass
  // surface and residue. These keep the reflections from looking perfectly CG.
  for (let i = 0; i < 18; i++) {
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    const rx = rng.range(0.045, 0.2) * size;
    const ry = rx * rng.range(0.35, 0.82);
    const angle = rng.range(0, Math.PI);
    const alpha = rng.range(0.018, 0.045);
    wrap(() => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, white(alpha));
      g.addColorStop(0.55, white(alpha * 0.55));
      g.addColorStop(1, white(0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  // Dry-cleaning wipe bands, built from two soft passes so the edge is not
  // razor sharp. Some run nearly across the tile, as if the glass was wiped by
  // hand before being put back on the plinth.
  for (let i = 0; i < 14; i++) {
    const x0 = rng.range(0, size);
    const y0 = rng.range(0, size);
    const x1 = x0 + rng.range(-0.55, 0.55) * size;
    const y1 = y0 + rng.range(-0.45, 0.45) * size;
    const cx = (x0 + x1) / 2 + rng.range(-0.2, 0.2) * size;
    const cy = (y0 + y1) / 2 + rng.range(-0.25, 0.25) * size;
    const width = rng.range(0.015, 0.07) * size;
    const alpha = rng.range(0.008, 0.026);
    wrap(() => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx, cy, x1, y1);
      ctx.strokeStyle = white(alpha);
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.strokeStyle = white(alpha * 0.8);
      ctx.lineWidth = width * 0.55;
      ctx.stroke();
    });
  }

  // A few partial fingerprint whorls. Parameters are sampled once before the
  // wrap copies so the map stays seamless at the texture borders.
  for (let k = 0; k < 3; k++) {
    const cx = rng.range(0.1, 0.9) * size;
    const cy = rng.range(0.12, 0.88) * size;
    const radius = rng.range(0.032, 0.048) * size;
    const rotation = rng.range(-0.7, 0.7);
    const arcs = [];
    for (let r = 0; r < 16; r++) {
      const start = rng.range(0, Math.PI * 2);
      arcs.push({
        rx: radius * (0.22 + r * 0.048),
        ry: radius * (0.16 + r * 0.038),
        start,
        sweep: rng.range(Math.PI * 1.05, Math.PI * 1.85),
        width: rng.range(1.1, 2.2),
        alpha: rng.range(0.06, 0.12),
      });
    }
    wrap(() => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      for (const arc of arcs) {
        ctx.beginPath();
        ctx.ellipse(0, 0, arc.rx, arc.ry, 0, arc.start, arc.start + arc.sweep);
        ctx.strokeStyle = white(arc.alpha);
        ctx.lineWidth = arc.width;
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  // Fine handling scratches: mostly short, with a handful of longer arcs.
  for (let i = 0; i < 150; i++) {
    const x0 = rng.range(0, size);
    const y0 = rng.range(0, size);
    const length = rng.range(0.015, 0.12) * size;
    const angle = rng.range(0, Math.PI * 2);
    const x1 = x0 + Math.cos(angle) * length;
    const y1 = y0 + Math.sin(angle) * length;
    const bend = rng.range(-0.14, 0.14) * length;
    const cx = (x0 + x1) / 2 + Math.cos(angle + Math.PI / 2) * bend;
    const cy = (y0 + y1) / 2 + Math.sin(angle + Math.PI / 2) * bend;
    const alpha = rng.range(0.08, 0.22);
    const width = rng.range(0.5, 1.25);
    wrap(() => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx, cy, x1, y1);
      ctx.strokeStyle = white(alpha);
      ctx.lineWidth = width;
      ctx.stroke();
    });
  }

  // Dust and tiny dried specks. Sparse, small and low contrast: enough to
  // break perfectly smooth reflections, not enough to look like a dirty jar.
  for (let i = 0; i < 520; i++) {
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    const radius = rng.range(0.45, 1.8);
    const alpha = rng.range(0.18, 0.55);
    wrap(() => {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = white(alpha);
      ctx.fill();
    });
  }

  // Keep the grayscale defect image as the roughness map; the material's
  // roughness scalar scales it down to the polished base level.
  const roughnessMap = new THREE.CanvasTexture(canvas);
  roughnessMap.name = 'tank-glass-roughness-2k';
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.anisotropy = 8;
  roughnessMap.minFilter = THREE.LinearMipmapLinearFilter;
  roughnessMap.magFilter = THREE.LinearFilter;
  roughnessMap.generateMipmaps = true;
  roughnessMap.needsUpdate = true;

  const height = ctx.getImageData(0, 0, size, size).data;
  const normalCanvas = makeCanvas(size, size);
  const nctx = normalCanvas.getContext('2d');
  const normalImage = nctx.createImageData(size, size);
  const normalData = normalImage.data;
  const strength = 7;
  for (let y = 0; y < size; y++) {
    const yUp = ((y - 1 + size) % size) * size;
    const yDown = ((y + 1) % size) * size;
    const ySelf = y * size;
    for (let x = 0; x < size; x++) {
      const xLeft = (x - 1 + size) % size;
      const xRight = (x + 1) % size;
      const hL = height[(ySelf + xLeft) * 4] / 255;
      const hR = height[(ySelf + xRight) * 4] / 255;
      const hU = height[(yUp + x) * 4] / 255;
      const hD = height[(yDown + x) * 4] / 255;
      let nx = -(hR - hL) * strength;
      let ny = (hD - hU) * strength;
      const inv = 1 / Math.sqrt(nx * nx + ny * ny + 1);
      nx *= inv;
      ny *= inv;
      const i = (ySelf + x) * 4;
      normalData[i] = Math.round((nx * 0.5 + 0.5) * 255);
      normalData[i + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      normalData[i + 2] = Math.round((inv * 0.5 + 0.5) * 255);
      normalData[i + 3] = 255;
    }
  }
  nctx.putImageData(normalImage, 0, 0);
  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.name = 'tank-glass-normal-2k';
  normalMap.colorSpace = THREE.NoColorSpace;
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.anisotropy = 8;
  normalMap.minFilter = THREE.LinearMipmapLinearFilter;
  normalMap.magFilter = THREE.LinearFilter;
  normalMap.generateMipmaps = true;
  normalMap.needsUpdate = true;

  return { roughnessMap, normalMap };
}

/** Tiny paint pots / wire spool labels for the workbench. */
export function createWorkbenchLabel(text, color) {
  const w = 256;
  const h = 128;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0a0e13';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.fillStyle = color;
  ctx.font = `600 25px ${FONT_MONO}`;
  ctx.fillText(text, 25, 54);
  ctx.fillStyle = 'rgba(204, 234, 243, 0.6)';
  ctx.font = `13px ${FONT_MONO}`;
  ctx.fillText('NEON RAIN / 08', 25, 82);
  ctx.fillText('WORKBENCH', 25, 100);
  return canvasTexture(canvas);
}
