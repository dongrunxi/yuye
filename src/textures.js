import * as THREE from 'three';
import { createRng } from './core.js';

let maxAnisotropy = 8;

export function setTextureAnisotropy(value) {
  maxAnisotropy = Math.max(1, value || 1);
}

const FONT_DISPLAY = `"Bahnschrift SemiCondensed", "Bahnschrift", "Arial Narrow", "Segoe UI", sans-serif`;
const FONT_CN = `"Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`;
const FONT_MONO = `"Cascadia Code", "Consolas", "SFMono-Regular", monospace`;
const FONT_SERIF = `"Georgia", "Times New Roman", serif`;

const PALETTES = [
  { a: '#2fe7ff', b: '#ff3fc8', c: '#6c5cff', d: '#ffe36a', ink: '#041023' },
  { a: '#ff3fc8', b: '#ffb24a', c: '#7650ff', d: '#72f4ff', ink: '#16061a' },
  { a: '#7a6cff', b: '#2fe7ff', c: '#ff43c8', d: '#f9fbff', ink: '#060b22' },
  { a: '#ffb24a', b: '#ff3d62', c: '#6d58ff', d: '#62e9ff', ink: '#180a08' },
  { a: '#4fffc2', b: '#2e8dff', c: '#8f65ff', d: '#ff62cc', ink: '#031216' },
  { a: '#ff6a36', b: '#ff3fc8', c: '#6d4dff', d: '#8ff2ff', ink: '#19070b' },
  { a: '#ffde5c', b: '#ff4d9f', c: '#664cff', d: '#70f0ff', ink: '#150f04' },
  { a: '#35f0ff', b: '#ff6bce', c: '#5060ff', d: '#fff4c2', ink: '#031124' },
];

const VERTICAL_WORDS = ['霓虹', '雨夜', '未来', '夜城', '浮光', '不夜', '新港', '幻境', '零号区', '电子梦', '雨都', '无眠'];
const WIDE_WORDS = [
  ['CYBER', 'NIGHTS'],
  ['NEON', 'DISTRICT'],
  ['AFTER', 'DARK'],
  ['SYNTH', 'WAVE'],
  ['NEW', 'TOKYO'],
  ['ENDLESS', 'RAIN'],
  ['DREAM', 'STATE'],
  ['SIGNAL', 'LOST'],
];
const SINGLE_GLYPHS = ['雨', '夜', '霓', '梦', '电', '城', '光', '未', '来', '零', '幻', '港'];
const SHOP_NAMES = ['霓虹便利店', '深夜拉面', '未来电子', '夜行唱片', '24H 药局', '零号酒吧', '雨都书店', '幻光影像', '新港茶室', '极光网咖'];
const SHOP_EN = ['NEON MART', 'MIDNIGHT RAMEN', 'FUTURE TECH', 'NIGHT RECORDS', '24H PHARMACY', 'ZERO BAR', 'RAIN BOOKS', 'HALO CINEMA', 'HARBOR TEA', 'AURORA NET'];

function withAlpha(hex, alpha) {
  const h = hex.replace('#', '');
  const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function rr(ctx, x, y, w, h, r) {
  const radius = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function canvasTexture(canvas, options = {}) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.wrapS = options.wrapS ?? THREE.ClampToEdgeWrapping;
  texture.wrapT = options.wrapT ?? THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function label(ctx, text, x, y, options = {}) {
  const {
    size = 22,
    font = FONT_MONO,
    weight = 600,
    fill = '#ffffff',
    align = 'left',
    baseline = 'middle',
    alpha = 1,
    glow = null,
    glowBlur = 12,
    spacing = 0,
  } = options;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textBaseline = baseline;
  ctx.fillStyle = fill;
  if (glow) {
    ctx.shadowColor = glow;
    ctx.shadowBlur = glowBlur;
  }
  if (!spacing) {
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
    ctx.restore();
    return;
  }
  const chars = [...text];
  const widths = chars.map((ch) => ctx.measureText(ch).width + spacing);
  const total = widths.reduce((a, b) => a + b, 0) - spacing;
  let cursor = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  ctx.textAlign = 'left';
  chars.forEach((ch, i) => {
    ctx.fillText(ch, cursor, y);
    cursor += widths[i];
  });
  ctx.restore();
}

function neonText(ctx, text, x, y, size, options = {}) {
  const {
    font = FONT_DISPLAY,
    weight = 800,
    color = '#ffffff',
    glow = '#29e2ff',
    align = 'center',
    core = '#ffffff',
    blur = size * 0.55,
    stroke = false,
    strokeWidth = 4,
  } = options;
  ctx.save();
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.shadowColor = glow;
  ctx.shadowBlur = blur;
  ctx.strokeStyle = glow;
  ctx.fillStyle = glow;
  if (stroke) {
    ctx.lineWidth = strokeWidth;
    ctx.strokeText(text, x, y);
  }
  ctx.fillText(text, x, y);
  ctx.shadowBlur = Math.max(4, blur * 0.24);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.shadowBlur = 0;
  ctx.fillStyle = core;
  ctx.globalAlpha = 0.32;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function panelBase(ctx, w, h, pal, rng, options = {}) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#030612');
  g.addColorStop(0.52, '#071026');
  g.addColorStop(1, withAlpha(pal.c, 0.24));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // faint grid
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.strokeStyle = pal.a;
  ctx.lineWidth = 1;
  const step = options.grid || 32;
  for (let x = step; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = step; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();

  // sparse star-dust
  ctx.save();
  for (let i = 0; i < 46; i++) {
    ctx.globalAlpha = rng.range(0.08, 0.36);
    ctx.fillStyle = rng.chance(0.5) ? pal.a : '#ffffff';
    const s = rng.range(0.8, 2.2);
    ctx.fillRect(rng.range(0, w), rng.range(0, h), s, s);
  }
  ctx.restore();
}

function cornerMarks(ctx, w, h, color, inset = 18, len = 28, lineWidth = 2) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.shadowColor = color;
  ctx.shadowBlur = 8;
  const pts = [
    [inset, inset, 1, 1],
    [w - inset, inset, -1, 1],
    [inset, h - inset, 1, -1],
    [w - inset, h - inset, -1, -1],
  ];
  for (const [x, y, sx, sy] of pts) {
    ctx.beginPath();
    ctx.moveTo(x + sx * len, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * len);
    ctx.stroke();
  }
  ctx.restore();
}

function hazardStrip(ctx, x, y, w, h, color = '#ffd35a', bg = '#0a0a10', stripe = 18) {
  ctx.save();
  rr(ctx, x, y, w, h, 3);
  ctx.clip();
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = color;
  for (let i = -h; i < w + h; i += stripe * 2) {
    ctx.beginPath();
    ctx.moveTo(x + i, y + h);
    ctx.lineTo(x + i + h, y);
    ctx.lineTo(x + i + h + stripe, y);
    ctx.lineTo(x + i + stripe, y + h);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

/* ------------------------------------------------------------------ *
 *  Building facades
 * ------------------------------------------------------------------ */

const WINDOW_PALETTES = [
  { bg: '#050a14', frame: '#0b1426', off: '#091322', lit: ['#a9e8ff', '#7cd8ff', '#e9f8ff', '#3389b8', '#637fd0'], p: 0.3 },
  { bg: '#060912', frame: '#111629', off: '#0b101e', lit: ['#ffe2a8', '#ffc478', '#fff6df', '#ff9b52', '#7dbaff'], p: 0.28 },
  { bg: '#070813', frame: '#16112a', off: '#0d0c1b', lit: ['#ff86dc', '#ffb1ee', '#cf9cff', '#8d70ff', '#72e5ff'], p: 0.27 },
  { bg: '#050b15', frame: '#0d1b2d', off: '#081322', lit: ['#60f0ff', '#a9f8ff', '#3ac9ff', '#d6fbff', '#ff86df'], p: 0.34 },
  { bg: '#060813', frame: '#10182a', off: '#0c1120', lit: ['#f9fbff', '#b5d9ff', '#ffd28a', '#ff6acb', '#50e4ff', '#9a7bff'], p: 0.4 },
  { bg: '#04080f', frame: '#0a1220', off: '#070e19', lit: ['#6bdfff', '#2c7cff', '#c5f2ff', '#ff6fd0'], p: 0.18 },
  { bg: '#050912', frame: '#101a2c', off: '#0a1422', lit: ['#cdf3ff', '#76d5ff', '#f4fcff', '#3f9ad6'], p: 0.46 },
  { bg: '#070812', frame: '#150f27', off: '#0c0a18', lit: ['#ff74d9', '#ff4fc5', '#e1a8ff', '#9c7bff', '#ffd2f3'], p: 0.33 },
];

export function createWindowTexture(variant = 0) {
  const pal = WINDOW_PALETTES[variant % WINDOW_PALETTES.length];
  const rng = createRng(900 + variant * 31);
  const size = 512;
  const cols = 16;
  const rows = 16;
  const cw = size / cols;
  const rh = size / rows;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 0, size);
  bg.addColorStop(0, pal.bg);
  bg.addColorStop(1, '#02050b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // horizontal floor slabs
  for (let r = 0; r < rows; r++) {
    const y = r * rh;
    ctx.fillStyle = 'rgba(2,5,11,0.66)';
    ctx.fillRect(0, y, size, 4);
    ctx.fillStyle = 'rgba(130,180,255,0.055)';
    ctx.fillRect(0, y + 4, size, 1.2);
  }

  // vertical bays
  for (let c = 0; c < cols; c++) {
    const x = c * cw;
    // occasional solid service columns / vertical fins
    if (c % 5 === 4 && rng.chance(0.35)) {
      ctx.fillStyle = 'rgba(4,8,16,0.86)';
      ctx.fillRect(x + 1, 0, cw - 2, size);
      ctx.fillStyle = withAlpha(pal.lit[0], 0.11);
      ctx.fillRect(x + cw * 0.46, 0, 1.5, size);
    } else {
      ctx.fillStyle = 'rgba(4,7,14,0.68)';
      ctx.fillRect(x, 0, 2.2, size);
    }
  }

  // lit windows
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cw + 5.2;
      const y = r * rh + 7;
      const w = cw - 10.4;
      const h = rh - 12.5;
      ctx.fillStyle = pal.off;
      ctx.fillRect(x, y, w, h);

      let litChance = pal.p;
      // clusters of activity: whole office floor, corner streaks
      if (rng.chance(0.075)) litChance = 0.9;
      const lit = rng.chance(litChance);
      if (!lit) {
        ctx.fillStyle = 'rgba(120,180,255,0.035)';
        ctx.fillRect(x, y, w, 1);
        continue;
      }
      const color = rng.pick(pal.lit);
      const grad = ctx.createLinearGradient(0, y, 0, y + h);
      grad.addColorStop(0, withAlpha(color, rng.range(0.5, 0.96)));
      grad.addColorStop(1, withAlpha(color, rng.range(0.18, 0.55)));
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, h);

      // blinds / interior shadow
      if (rng.chance(0.34)) {
        ctx.fillStyle = 'rgba(3,7,15,0.38)';
        const cut = rng.range(0.2, 0.72);
        ctx.fillRect(x, y, w, h * cut);
      }
      if (rng.chance(0.22)) {
        ctx.fillStyle = 'rgba(4,8,16,0.32)';
        ctx.fillRect(x + w * rng.range(0.3, 0.62), y, 2.4, h);
      }
      // tiny ceiling light
      if (rng.chance(0.4)) {
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.fillRect(x + rng.range(2, w - 5), y + 2, rng.range(2, 4.5), 1.2);
      }
    }
  }

  // glass sheen / dirt
  const sheen = ctx.createLinearGradient(0, 0, size, size);
  sheen.addColorStop(0, 'rgba(52,127,255,0.06)');
  sheen.addColorStop(0.45, 'rgba(0,0,0,0)');
  sheen.addColorStop(0.8, 'rgba(255,76,208,0.035)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, size, size);

  return canvasTexture(canvas, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
}

/* ------------------------------------------------------------------ *
 *  Billboards & neon panels
 * ------------------------------------------------------------------ */

function drawTargetSign(ctx, w, h, pal, rng) {
  panelBase(ctx, w, h, pal, rng);
  const cx = w * 0.5;
  const cy = h * 0.43;
  const R = w * 0.375;

  ctx.save();
  // faint oversized ghost ring
  ctx.strokeStyle = withAlpha(pal.b, 0.12);
  ctx.lineWidth = 34;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.2, 0, Math.PI * 2);
  ctx.stroke();

  const ringDefs = [
    { r: R, color: pal.a, lw: 24, from: -1.25, to: 1.95 },
    { r: R * 0.83, color: pal.b, lw: 17, from: 0.75, to: 3.75 },
    { r: R * 0.67, color: pal.d, lw: 12, from: -0.3, to: 2.5 },
    { r: R * 0.52, color: pal.c, lw: 26, from: 2.9, to: 5.7 },
  ];
  for (const ring of ringDefs) {
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = ring.lw;
    ctx.shadowColor = ring.color;
    ctx.shadowBlur = 24;
    ctx.beginPath();
    ctx.arc(cx, cy, ring.r, ring.from, ring.to);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = withAlpha('#ffffff', 0.28);
    ctx.lineWidth = Math.max(2, ring.lw * 0.14);
    ctx.beginPath();
    ctx.arc(cx, cy, ring.r, ring.from + 0.05, ring.to - 0.05);
    ctx.stroke();
  }

  // donut disc
  const disc = ctx.createRadialGradient(cx - 30, cy - 36, 6, cx, cy, R * 0.36);
  disc.addColorStop(0, '#ffffff');
  disc.addColorStop(0.22, pal.a);
  disc.addColorStop(0.7, pal.c);
  disc.addColorStop(1, '#12072b');
  ctx.fillStyle = disc;
  ctx.shadowColor = pal.a;
  ctx.shadowBlur = 30;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // pupil
  ctx.fillStyle = '#03060f';
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.19, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = pal.b;
  ctx.beginPath();
  ctx.arc(cx + R * 0.03, cy - R * 0.035, R * 0.085, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx - R * 0.02, cy - R * 0.09, R * 0.028, 0, Math.PI * 2);
  ctx.fill();

  // horizontal slits
  ctx.globalCompositeOperation = 'destination-out';
  for (const [yy, hh] of [
    [cy - R * 0.96, 9],
    [cy + R * 0.96, 9],
  ]) {
    ctx.fillStyle = 'rgba(0,0,0,0.9)';
    ctx.fillRect(cx - R * 1.15, yy - hh / 2, R * 2.3, hh);
  }
  ctx.restore();

  // crosshair ticks
  ctx.save();
  ctx.strokeStyle = withAlpha(pal.d, 0.7);
  ctx.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r1 = R * 1.055;
    const r2 = R * (i % 4 === 0 ? 1.14 : 1.105);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
    ctx.stroke();
  }
  ctx.restore();

  label(ctx, 'NEO—VISION', 26, 28, { size: 17, fill: withAlpha('#dcf4ff', 0.86), spacing: 2.4 });
  label(ctx, 'SYNC / 88.4', w - 26, 28, { size: 15, fill: pal.a, align: 'right', spacing: 1.6 });
  label(ctx, 'ALL EYES ON THE NIGHT', cx, h - 62, { size: 27, weight: 700, font: FONT_DISPLAY, fill: '#f4fcff', align: 'center', spacing: 2.6, glow: pal.a, glowBlur: 12 });
  label(ctx, '视线 · 永不闭眼', cx, h - 30, { size: 15, font: FONT_CN, fill: pal.b, align: 'center', spacing: 5 });
  cornerMarks(ctx, w, h, withAlpha(pal.a, 0.8), 16, 24, 2);
}

function drawDiamondSign(ctx, w, h, pal, rng) {
  panelBase(ctx, w, h, pal, rng);
  const cx = w * 0.5;
  const cy = h * 0.44;

  ctx.save();
  ctx.translate(cx, cy);
  // glow halo
  const halo = ctx.createRadialGradient(0, 0, 10, 0, 0, w * 0.52);
  halo.addColorStop(0, withAlpha(pal.a, 0.34));
  halo.addColorStop(0.55, withAlpha(pal.c, 0.12));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(-w, -h, w * 2, h * 2);

  ctx.rotate(Math.PI / 4);
  const sizes = [
    [w * 0.33, pal.a, 16, 0],
    [w * 0.265, pal.b, 11, 0],
    [w * 0.2, pal.d, 8, 0],
    [w * 0.13, pal.c, 20, 1],
  ];
  for (const [s, color, lw, fill] of sizes) {
    if (fill) {
      const g = ctx.createLinearGradient(-s, -s, s, s);
      g.addColorStop(0, pal.c);
      g.addColorStop(0.5, pal.a);
      g.addColorStop(1, '#11051f');
      ctx.fillStyle = g;
      ctx.shadowColor = pal.a;
      ctx.shadowBlur = 26;
      ctx.fillRect(-s, -s, s * 2, s * 2);
      ctx.shadowBlur = 0;
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    ctx.strokeRect(-s, -s, s * 2, s * 2);
    ctx.shadowBlur = 0;
  }
  // inner dark core
  ctx.fillStyle = '#030713';
  ctx.fillRect(-w * 0.075, -w * 0.075, w * 0.15, w * 0.15);
  ctx.rotate(-Math.PI / 4);
  neonText(ctx, 'N', 0, 2, 64, { color: '#ffffff', glow: pal.a, blur: 16, weight: 800 });
  ctx.restore();

  // diagonal scanning lines over the diamond
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, cy - w * 0.33);
  ctx.lineTo(cx + w * 0.33, cy);
  ctx.lineTo(cx, cy + w * 0.33);
  ctx.lineTo(cx - w * 0.33, cy);
  ctx.closePath();
  ctx.clip();
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = '#020612';
  for (let i = -h; i < w * 2; i += 16) {
    ctx.fillRect(i, 0, 4, h);
  }
  ctx.restore();

  // side indices
  label(ctx, 'DIAMOND', 26, 30, { size: 17, fill: withAlpha('#e8f7ff', 0.82), spacing: 2.2 });
  label(ctx, 'S/08', w - 26, 30, { size: 15, fill: pal.b, align: 'right', spacing: 1.8 });
  label(ctx, 'NOVA INDUSTRIES', cx, h - 64, { size: 28, weight: 700, font: FONT_DISPLAY, fill: '#f4fcff', align: 'center', spacing: 3, glow: pal.a, glowBlur: 12 });
  label(ctx, '未 来 能 源 · 点 亮 永 夜', cx, h - 30, { size: 15, font: FONT_CN, fill: pal.a, align: 'center', spacing: 4 });
  cornerMarks(ctx, w, h, withAlpha(pal.a, 0.72), 16, 24, 2);
}

function drawVerticalSign(ctx, w, h, pal, rng, variant) {
  const word = rng.pick(VERTICAL_WORDS).slice(0, rng.chance(0.55) ? 2 : 3);
  ctx.save();
  if (variant === 0) {
    // bright gradient lightbox
    const g = ctx.createLinearGradient(0, 0, w * 0.35, h);
    g.addColorStop(0, pal.b);
    g.addColorStop(0.43, pal.a);
    g.addColorStop(1, pal.c);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // geometric bands
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = pal.ink;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.88);
    ctx.lineTo(w, h * 0.76);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.64, 0);
    ctx.lineTo(0, h * 0.54);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.15;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.arc(w * 0.88, h * 0.15, 30 + i * 30, 0.2, 1.5);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // top dark tab
    ctx.fillStyle = pal.ink;
    ctx.fillRect(0, 0, w, 96);
    label(ctx, `CITY LIGHT / ${String(rng.int(1, 99)).padStart(2, '0')}`, 24, 34, { size: 16, fill: pal.a, spacing: 2 });
    label(ctx, '2088', w - 24, 34, { size: 16, fill: withAlpha('#ffffff', 0.8), align: 'right', spacing: 3 });
    ctx.fillStyle = withAlpha(pal.a, 0.7);
    ctx.fillRect(24, 66, w - 48, 2);

    const chars = [...word];
    const usable = h - 176;
    const step = usable / chars.length;
    ctx.fillStyle = pal.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 ${Math.min(206, step * 0.86)}px ${FONT_CN}`;
    chars.forEach((ch, i) => {
      const y = 118 + step * (i + 0.46);
      ctx.save();
      ctx.shadowColor = withAlpha('#ffffff', 0.76);
      ctx.shadowBlur = 10;
      ctx.fillStyle = pal.ink;
      ctx.fillText(ch, w * 0.5, y);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(ch, w * 0.5, y - 3);
      ctx.restore();
    });

    // footer text
    label(ctx, '24H · OPEN', 24, h - 26, { size: 16, fill: pal.a, spacing: 2.4 });
    label(ctx, 'NO. 08', w - 24, h - 26, { size: 16, fill: withAlpha('#ffffff', 0.75), align: 'right', spacing: 2.4 });
    cornerMarks(ctx, w, h, withAlpha(pal.ink, 0.8), 14, 22, 2);
  } else {
    // dark neon version
    panelBase(ctx, w, h, pal, rng, { grid: 36 });
    const g = ctx.createRadialGradient(w * 0.5, h * 0.42, 20, w * 0.5, h * 0.5, h * 0.56);
    g.addColorStop(0, withAlpha(pal.c, 0.28));
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = withAlpha(pal.a, 0.72);
    ctx.lineWidth = 4;
    rr(ctx, 26, 26, w - 52, h - 52, 26);
    ctx.shadowColor = pal.a;
    ctx.shadowBlur = 16;
    ctx.stroke();
    ctx.shadowBlur = 0;

    label(ctx, 'OPEN ALL NIGHT', w * 0.5, 74, { size: 17, fill: withAlpha('#e8f8ff', 0.82), align: 'center', spacing: 3 });
    label(ctx, '01 — 99', w * 0.5, 102, { size: 13, fill: pal.b, align: 'center', spacing: 3 });

    const chars = [...word];
    const top = 148;
    const bottom = h - 118;
    const step = (bottom - top) / chars.length;
    const fontSize = Math.min(188, step * 0.82);
    chars.forEach((ch, i) => {
      const cy = top + step * (i + 0.47);
      const gradient = ctx.createLinearGradient(0, cy - fontSize / 2, 0, cy + fontSize / 2);
      gradient.addColorStop(0, '#ffffff');
      gradient.addColorStop(0.35, pal.a);
      gradient.addColorStop(0.65, pal.a);
      gradient.addColorStop(1, pal.c);
      ctx.save();
      ctx.font = `900 ${fontSize}px ${FONT_CN}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.shadowColor = pal.a;
      ctx.shadowBlur = 26;
      ctx.fillStyle = pal.a;
      ctx.fillText(ch, w * 0.5, cy);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = withAlpha('#ffffff', 0.86);
      ctx.lineWidth = 2.5;
      ctx.strokeText(ch, w * 0.5, cy);
      ctx.fillStyle = gradient;
      ctx.globalAlpha = 0.92;
      ctx.fillText(ch, w * 0.5, cy);
      ctx.restore();
    });

    ctx.fillStyle = pal.b;
    ctx.fillRect(w * 0.5 - 44, h - 100, 88, 3);
    label(ctx, 'NIGHT CITY SIGNAL', w * 0.5, h - 74, { size: 14, fill: withAlpha('#e6f8ff', 0.8), align: 'center', spacing: 2.6 });
    label(ctx, '24H', w * 0.5, h - 49, { size: 20, fill: pal.b, align: 'center', spacing: 6 });
    cornerMarks(ctx, w, h, withAlpha(pal.b, 0.8), 42, 18, 2);
  }
  ctx.restore();
}

function drawWideSign(ctx, w, h, pal, rng) {
  const pair = rng.pick(WIDE_WORDS);
  const flip = rng.chance(0.5);
  ctx.save();
  const g = ctx.createLinearGradient(0, 0, w, h * 0.6);
  g.addColorStop(0, '#030614');
  g.addColorStop(0.55, '#08102a');
  g.addColorStop(1, withAlpha(pal.c, 0.36));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // giant horizon disc
  const dx = flip ? w * 0.2 : w * 0.8;
  const dy = h * 0.48;
  const R = h * 0.42;
  const disc = ctx.createLinearGradient(0, dy - R, 0, dy + R);
  disc.addColorStop(0, pal.b);
  disc.addColorStop(0.45, pal.a);
  disc.addColorStop(1, withAlpha(pal.c, 0.28));
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = disc;
  ctx.shadowColor = pal.b;
  ctx.shadowBlur = 40;
  ctx.beginPath();
  ctx.arc(dx, dy, R, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // horizontal cut bars through disc
  ctx.save();
  ctx.fillStyle = '#050a1a';
  for (let i = 0; i < 7; i++) {
    const yy = dy - R * 0.15 + i * (R * 0.2);
    ctx.globalAlpha = 0.2 + i * 0.09;
    ctx.fillRect(dx - R * 1.1, yy, R * 2.2, 4 + i * 1.4);
  }
  ctx.restore();

  // perspective grid floor
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.strokeStyle = pal.a;
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.moveTo(i * (w / 11), h);
    ctx.lineTo(w * 0.5 + (i - 5.5) * 34, h * 0.62);
    ctx.stroke();
  }
  ctx.restore();

  // headline
  const textX = flip ? w * 0.57 : w * 0.045;
  const align = 'left';
  ctx.save();
  ctx.transform(1, 0, -0.1, 1, 0, 0);
  label(ctx, pair[0], textX + 22, h * 0.35, { size: h * 0.42, font: FONT_DISPLAY, weight: 800, fill: '#f6fcff', align, spacing: 3, glow: pal.a, glowBlur: 22 });
  label(ctx, pair[1], textX + 34, h * 0.68, { size: h * 0.42, font: FONT_DISPLAY, weight: 800, fill: pal.b, align, spacing: 3, glow: pal.b, glowBlur: 18 });
  ctx.restore();

  // top strip and footer
  ctx.fillStyle = withAlpha('#02050f', 0.72);
  ctx.fillRect(0, 0, w, 44);
  label(ctx, `NEON DISTRICT / BROADCAST ${String(rng.int(10, 99))}`, 28, 23, { size: 16, fill: withAlpha('#e7f7ff', 0.82), spacing: 2.4 });
  label(ctx, '永夜直播', w - 28, 23, { size: 16, font: FONT_CN, fill: pal.a, align: 'right', spacing: 4 });
  hazardStrip(ctx, 0, h - 24, w, 24, pal.a, '#050a16', 22);
  ctx.restore();
}

function drawStripeSign(ctx, w, h, pal, rng) {
  const colors = [pal.a, pal.c, pal.b, '#ffffff', pal.d];
  ctx.fillStyle = '#040713';
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(-Math.PI / 4);
  const span = w * 1.5;
  const stripeW = 34;
  for (let i = -span; i < span; i += stripeW * 2) {
    ctx.fillStyle = rng.pick(colors);
    ctx.fillRect(i, -span, stripeW, span * 2);
  }
  // overlay black diagonals for rhythm
  ctx.fillStyle = 'rgba(3,6,14,0.85)';
  for (let i = -span; i < span; i += stripeW * 5) {
    ctx.fillRect(i + stripeW * 3.4, -span, stripeW * 0.7, span * 2);
  }
  ctx.restore();

  // center block
  ctx.save();
  ctx.fillStyle = '#040814';
  rr(ctx, w * 0.09, h * 0.33, w * 0.82, h * 0.34, 10);
  ctx.fill();
  ctx.strokeStyle = pal.a;
  ctx.lineWidth = 4;
  ctx.shadowColor = pal.a;
  ctx.shadowBlur = 18;
  rr(ctx, w * 0.09, h * 0.33, w * 0.82, h * 0.34, 10);
  ctx.stroke();
  ctx.restore();
  neonText(ctx, rng.chance(0.5) ? 'NEO//08' : '24H', w * 0.5, h * 0.46, 88, { color: '#ffffff', glow: pal.a, blur: 26 });
  label(ctx, 'MEGA CITY MEDIA', w * 0.5, h * 0.59, { size: 20, fill: pal.b, align: 'center', spacing: 4 });
  label(ctx, '霓虹之下 · 皆可抵达', w * 0.5, h * 0.94, { size: 20, font: FONT_CN, fill: '#f1fbff', align: 'center', spacing: 6, glow: pal.a, glowBlur: 10 });
  label(ctx, '01', 26, 30, { size: 16, fill: withAlpha('#ffffff', 0.7), spacing: 2 });
  label(ctx, 'S/08', w - 26, 30, { size: 16, fill: withAlpha('#ffffff', 0.7), align: 'right', spacing: 2 });
}

function drawDataSign(ctx, w, h, pal, rng) {
  panelBase(ctx, w, h, pal, rng, { grid: 24 });
  const col = rng.pick([pal.a, pal.b, pal.d, '#73ffc8']);

  ctx.save();
  ctx.strokeStyle = withAlpha(col, 0.45);
  ctx.lineWidth = 2;
  // circuit traces
  for (let i = 0; i < 12; i++) {
    let x = rng.range(20, w - 20);
    let y = rng.range(20, h - 20);
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let j = 0; j < rng.int(2, 4); j++) {
      if (j % 2 === 0) x += rng.range(-110, 110);
      else y += rng.range(-80, 80);
      x = Math.max(12, Math.min(w - 12, x));
      y = Math.max(12, Math.min(h - 12, y));
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = col;
    ctx.fillRect(x - 3, y - 3, 6, 6);
  }
  ctx.restore();

  const bigNum = rng.pick(['08', '24', '99', '01']);
  ctx.save();
  ctx.globalAlpha = 0.2;
  neonText(ctx, bigNum, w * 0.5, h * 0.4, 280, { color: '#ffffff', glow: col, blur: 32, weight: 800 });
  ctx.restore();

  label(ctx, 'SECTOR / DATA', 28, 30, { size: 17, fill: withAlpha('#e7f8ff', 0.8), spacing: 2.4 });
  label(ctx, 'LIVE', w - 28, 30, { size: 16, fill: col, align: 'right', spacing: 3, glow: col, glowBlur: 10 });
  label(ctx, bigNum, 28, h * 0.46, { size: 190, weight: 800, font: FONT_DISPLAY, fill: '#f8fdff', spacing: 2, glow: col, glowBlur: 26 });

  // bar graph
  const bx = 34;
  const by = h - 122;
  for (let i = 0; i < 22; i++) {
    const bh = rng.range(10, 78);
    ctx.fillStyle = i % 4 === 0 ? pal.b : col;
    ctx.globalAlpha = rng.range(0.35, 0.95);
    ctx.fillRect(bx + i * 16, by + 80 - bh, 9, bh);
  }
  ctx.globalAlpha = 1;

  // QR-ish block
  const qx = w - 132;
  const qy = h - 138;
  ctx.fillStyle = '#dff7ff';
  ctx.fillRect(qx, qy, 92, 92);
  ctx.fillStyle = '#030711';
  for (let yy = 0; yy < 11; yy++) {
    for (let xx = 0; xx < 11; xx++) {
      if (rng.chance(0.46)) {
        ctx.fillRect(qx + 5 + xx * 7.6, qy + 5 + yy * 7.6, 6.2, 6.2);
      }
    }
  }

  const sweepY = ((rng() * 0.7 + 0.15) * h) | 0;
  const sweep = ctx.createLinearGradient(0, sweepY - 12, 0, sweepY + 12);
  sweep.addColorStop(0, withAlpha(col, 0));
  sweep.addColorStop(0.5, withAlpha(col, 0.35));
  sweep.addColorStop(1, withAlpha(col, 0));
  ctx.fillStyle = sweep;
  ctx.fillRect(0, sweepY - 12, w, 24);

  label(ctx, 'RAIN 98% · VIS 1.2KM', 28, h - 52, { size: 15, fill: withAlpha('#cdefff', 0.72), spacing: 2 });
  label(ctx, '深夜运行中', 28, h - 28, { size: 16, font: FONT_CN, fill: col, spacing: 4 });
  cornerMarks(ctx, w, h, withAlpha(col, 0.6), 14, 20, 2);
}

function drawGlyphSign(ctx, w, h, pal, rng, vertical = false) {
  ctx.clearRect(0, 0, w, h);
  const glyph = rng.pick(SINGLE_GLYPHS);
  const color = rng.pick([pal.a, pal.b, pal.d, pal.c]);
  const cx = w / 2;

  ctx.save();
  if (vertical) {
    // transparent stacked glyphs
    const chars = [...rng.pick(VERTICAL_WORDS).slice(0, 3)];
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.shadowColor = color;
    ctx.shadowBlur = 24;
    rr(ctx, 30, 30, w - 60, h - 60, 28);
    ctx.stroke();
    ctx.shadowBlur = 0;
    const step = (h - 230) / chars.length;
    chars.forEach((ch, i) => {
      const cy = 150 + step * (i + 0.5);
      ctx.save();
      ctx.font = `900 ${Math.min(190, step * 0.82)}px ${FONT_CN}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.shadowColor = color;
      ctx.shadowBlur = 32;
      ctx.strokeStyle = color;
      ctx.lineWidth = 7;
      ctx.strokeText(ch, cx, cy);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = withAlpha('#ffffff', 0.86);
      ctx.lineWidth = 2;
      ctx.strokeText(ch, cx, cy);
      ctx.fillStyle = withAlpha(color, 0.28);
      ctx.fillText(ch, cx, cy);
      ctx.restore();
    });
    label(ctx, 'NIGHT SIGNAL', cx, 68, { size: 18, fill: withAlpha('#ffffff', 0.86), align: 'center', spacing: 3.4, glow: color, glowBlur: 12 });
    label(ctx, '24H', cx, h - 56, { size: 26, fill: color, align: 'center', spacing: 8, glow: color, glowBlur: 16 });
  } else {
    ctx.strokeStyle = withAlpha(color, 0.92);
    ctx.lineWidth = 8;
    ctx.shadowColor = color;
    ctx.shadowBlur = 32;
    ctx.beginPath();
    ctx.arc(cx, h * 0.48, w * 0.33, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 12;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, h * 0.48, w * 0.40, 0.3, Math.PI * 1.25);
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.save();
    ctx.font = `900 ${w * 0.45}px ${FONT_CN}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.shadowColor = color;
    ctx.shadowBlur = 34;
    ctx.strokeStyle = color;
    ctx.lineWidth = 8;
    ctx.strokeText(glyph, cx, h * 0.49);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = withAlpha('#ffffff', 0.9);
    ctx.lineWidth = 2;
    ctx.strokeText(glyph, cx, h * 0.49);
    ctx.restore();

    label(ctx, 'NIGHT CITY', cx, h - 62, { size: 24, fill: withAlpha('#ffffff', 0.9), align: 'center', spacing: 5, glow: color, glowBlur: 12 });
    label(ctx, '霓虹长明', cx, h - 32, { size: 16, font: FONT_CN, fill: color, align: 'center', spacing: 7, glow: color, glowBlur: 10 });
  }
  ctx.restore();
}

function drawGlyphTile(ctx, w, h, pal, rng, colorA, colorB) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, colorA);
  g.addColorStop(0.55, colorA);
  g.addColorStop(1, colorB);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // angular light shard
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.68, 0);
  ctx.lineTo(0, h * 0.62);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // cut corner
  ctx.fillStyle = 'rgba(3,7,18,0.94)';
  ctx.beginPath();
  ctx.moveTo(w, 0);
  ctx.lineTo(w, h * 0.16);
  ctx.lineTo(w * 0.84, 0);
  ctx.closePath();
  ctx.fill();

  // glyph
  const glyph = rng.pick(SINGLE_GLYPHS);
  ctx.save();
  ctx.font = `900 ${w * 0.62}px ${FONT_CN}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(3,8,20,0.94)';
  ctx.shadowColor = 'rgba(255,255,255,0.35)';
  ctx.shadowBlur = 12;
  ctx.fillText(glyph, w * 0.5, h * 0.48);
  ctx.restore();

  label(ctx, `0${rng.int(1, 9)}`, 20, 26, { size: 18, fill: withAlpha('#041022', 0.86), spacing: 2 });
  label(ctx, 'CITY', w - 20, 26, { size: 16, fill: withAlpha('#041022', 0.82), align: 'right', spacing: 2.6 });
  label(ctx, 'SECTOR 08', 20, h - 22, { size: 16, fill: withAlpha('#f8fdff', 0.92), spacing: 2.6 });
  label(ctx, '永夜', w - 20, h - 22, { size: 18, font: FONT_CN, fill: withAlpha('#ffffff', 0.95), align: 'right', spacing: 3 });
  // border
  ctx.strokeStyle = withAlpha('#ffffff', 0.42);
  ctx.lineWidth = 3;
  ctx.strokeRect(7, 7, w - 14, h - 14);
}

/* ------------------------------------------------------------------ *
 *  Wet paving slabs
 * ------------------------------------------------------------------ */

export function createPavementTexture() {
  const size = 512;
  const rng = createRng(5511);
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');

  const base = ctx.createLinearGradient(0, 0, size, size);
  base.addColorStop(0, '#0c1422');
  base.addColorStop(0.45, '#080f1b');
  base.addColorStop(1, '#0d1525');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // large damp clouding
  for (let i = 0; i < 22; i++) {
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    const r = rng.range(40, 150);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const tint = rng.pick(['rgba(59,105,166,0.12)', 'rgba(2,6,12,0.28)', 'rgba(135,72,160,0.07)', 'rgba(70,140,170,0.08)']);
    g.addColorStop(0, tint);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // slab seams – 4 x 4 tiles
  const cells = 4;
  const step = size / cells;
  ctx.strokeStyle = 'rgba(2,5,11,0.8)';
  ctx.lineWidth = 5;
  for (let i = 0; i <= cells; i++) {
    const p = i * step;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(130,175,225,0.09)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < cells; i++) {
    const p = i * step + 3.5;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // grit and wear
  for (let i = 0; i < 2600; i++) {
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    ctx.fillStyle = rng.chance(0.5) ? `rgba(190,225,255,${rng.range(0.02, 0.13)})` : `rgba(0,0,0,${rng.range(0.05, 0.22)})`;
    ctx.fillRect(x, y, rng.range(1, 2.4), rng.range(1, 2.4));
  }

  // wet streaks catching neon from above
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 18; i++) {
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    const g = ctx.createLinearGradient(x, y, x + rng.range(-60, 60), y + rng.range(30, 110));
    const c = rng.pick(['rgba(52,195,255,0.1)', 'rgba(255,66,203,0.07)', 'rgba(130,113,255,0.08)']);
    g.addColorStop(0, c);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 40, y, rng.range(25, 80), rng.range(40, 140));
  }
  ctx.restore();

  const tex = canvasTexture(canvas, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createBillboardTexture(kind = 'square', seed = 1) {
  const rng = createRng(seed * 7919 + 13);
  const pal = PALETTES[(seed + 3) % PALETTES.length];
  let w = 512;
  let h = 512;
  let additive = false;
  if (kind === 'vertical' || kind === 'verticalNeon') {
    w = 512;
    h = 768;
  } else if (kind === 'wide') {
    w = 1024;
    h = 384;
  }
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  switch (kind) {
    case 'target':
      drawTargetSign(ctx, w, h, pal, rng);
      break;
    case 'diamond':
      drawDiamondSign(ctx, w, h, pal, rng);
      break;
    case 'vertical':
      drawVerticalSign(ctx, w, h, pal, rng, 0);
      break;
    case 'verticalNeon':
      drawVerticalSign(ctx, w, h, pal, rng, 1);
      break;
    case 'wide':
      drawWideSign(ctx, w, h, pal, rng);
      break;
    case 'stripes':
      drawStripeSign(ctx, w, h, pal, rng);
      break;
    case 'data':
      drawDataSign(ctx, w, h, pal, rng);
      break;
    case 'glyph':
      drawGlyphSign(ctx, w, h, pal, rng, false);
      additive = true;
      break;
    case 'glyphVertical':
      drawGlyphSign(ctx, w, h, pal, rng, true);
      additive = true;
      break;
    case 'glyphTile': {
      const pair = rng.pick([
        ['#2fe7ff', '#2b7bff'],
        ['#ff3fc8', '#8a42ff'],
        ['#ffc24a', '#ff4a8e'],
        ['#55ffc3', '#1c7eff'],
        ['#ff6a36', '#d92fff'],
      ]);
      drawGlyphTile(ctx, w, h, pal, rng, pair[0], pair[1]);
      break;
    }
    default:
      drawTargetSign(ctx, w, h, pal, rng);
  }

  const texture = canvasTexture(canvas);
  return { texture, aspect: w / h, additive, width: w, height: h };
}

/* ------------------------------------------------------------------ *
 *  Street-level shop fronts
 * ------------------------------------------------------------------ */

export function createShopTexture(seed = 1) {
  const rng = createRng(seed * 1117 + 7);
  const w = 1024;
  const h = 512;
  const pal = PALETTES[seed % PALETTES.length];
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const name = SHOP_NAMES[seed % SHOP_NAMES.length];
  const en = SHOP_EN[seed % SHOP_EN.length];

  // base wall
  ctx.fillStyle = '#040812';
  ctx.fillRect(0, 0, w, h);

  // window viewport
  const vx = 40;
  const vy = 104;
  const vw = w - 80;
  const vh = 344;

  const interior = ctx.createLinearGradient(0, vy, 0, vy + vh);
  const isWarm = seed % 3 === 0;
  interior.addColorStop(0, isWarm ? '#ffd08a' : withAlpha(pal.a, 0.92));
  interior.addColorStop(0.32, isWarm ? '#ff9957' : withAlpha(pal.b, 0.55));
  interior.addColorStop(0.7, isWarm ? '#552759' : '#17305c');
  interior.addColorStop(1, '#090c1e');
  ctx.fillStyle = interior;
  ctx.fillRect(vx, vy, vw, vh);

  // back shelves / displays
  const rows = 4;
  for (let r = 0; r < rows; r++) {
    const sy = vy + 70 + r * 68;
    ctx.fillStyle = 'rgba(2,6,16,0.46)';
    ctx.fillRect(vx, sy, vw, 7);
    for (let x = vx + 14; x < vx + vw - 20; x += rng.range(18, 38)) {
      const bh = rng.range(18, 50);
      ctx.fillStyle = rng.chance(0.7) ? withAlpha(rng.pick([pal.a, pal.b, '#ffffff', pal.d, pal.c]), rng.range(0.5, 1)) : 'rgba(4,9,18,0.7)';
      ctx.fillRect(x, sy - bh, rng.range(8, 20), bh);
    }
  }

  // vertical interior panels
  for (let i = 0; i < 5; i++) {
    const x = vx + (i + 0.5) * (vw / 5);
    ctx.fillStyle = 'rgba(3,7,16,0.44)';
    ctx.fillRect(x - 3, vy, 6, vh);
  }

  // silhouettes / figures inside
  for (let i = 0; i < 2; i++) {
    const sx = vx + rng.range(0.18, 0.82) * vw;
    const sh = rng.range(150, 205);
    ctx.fillStyle = 'rgba(2,5,12,0.72)';
    ctx.beginPath();
    ctx.ellipse(sx, vy + vh - sh * 0.42, 19, sh * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sx, vy + vh - sh * 0.92, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(sx - 20, vy + vh - sh * 0.2, 40, sh * 0.2);
  }

  // glass reflection
  ctx.save();
  ctx.globalAlpha = 0.13;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(vx + vw * 0.08, vy);
  ctx.lineTo(vx + vw * 0.25, vy);
  ctx.lineTo(vx + vw * 0.05, vy + vh);
  ctx.lineTo(vx - 40, vy + vh);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(vx + vw * 0.36, vy);
  ctx.lineTo(vx + vw * 0.43, vy);
  ctx.lineTo(vx + vw * 0.25, vy + vh);
  ctx.lineTo(vx + vw * 0.18, vy + vh);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // frame
  ctx.strokeStyle = '#0c1426';
  ctx.lineWidth = 16;
  ctx.strokeRect(vx, vy, vw, vh);
  ctx.strokeStyle = withAlpha(pal.a, 0.55);
  ctx.lineWidth = 2;
  ctx.strokeRect(vx - 7, vy - 7, vw + 14, vh + 14);

  // header band
  const head = ctx.createLinearGradient(0, 0, w, 0);
  head.addColorStop(0, '#040813');
  head.addColorStop(0.55, '#08142c');
  head.addColorStop(1, withAlpha(pal.c, 0.35));
  ctx.fillStyle = head;
  ctx.fillRect(0, 0, w, 92);
  label(ctx, name, 38, 47, { size: 46, font: FONT_CN, weight: 700, fill: '#f4fcff', spacing: 3, glow: pal.a, glowBlur: 16 });
  label(ctx, en, w - 38, 33, { size: 23, font: FONT_DISPLAY, weight: 700, fill: pal.a, align: 'right', spacing: 3.4 });
  label(ctx, 'OPEN · 24H', w - 38, 65, { size: 16, fill: withAlpha('#f0fbff', 0.7), align: 'right', spacing: 2.6 });
  ctx.fillStyle = pal.b;
  ctx.fillRect(0, 90, w, 3);

  // door + frame center-right
  const dx = w * 0.61;
  const dw = 116;
  ctx.fillStyle = 'rgba(2,5,12,0.74)';
  ctx.fillRect(dx, vy + 34, dw, vh - 34);
  ctx.strokeStyle = withAlpha('#a9e6ff', 0.55);
  ctx.lineWidth = 3;
  ctx.strokeRect(dx + 5, vy + 39, dw - 10, vh - 44);
  ctx.fillStyle = withAlpha(pal.a, 0.46);
  ctx.fillRect(dx + 14, vy + 48, dw - 28, vh * 0.35);
  ctx.fillStyle = '#f5fcff';
  ctx.fillRect(dx + dw * 0.78, vy + vh * 0.54, 5, 24);

  // bottom sill / counter
  ctx.fillStyle = '#040915';
  ctx.fillRect(0, vy + vh, w, h - vy - vh);
  label(ctx, `NO.${String(seed).padStart(2, '0')} — SECTOR 08`, 38, h - 28, { size: 14, fill: withAlpha('#d4f2ff', 0.46), spacing: 2.4 });
  label(ctx, '雨夜照常营业', w - 38, h - 28, { size: 15, font: FONT_CN, fill: withAlpha(pal.a, 0.8), align: 'right', spacing: 4 });

  return { texture: canvasTexture(canvas), name };
}

/* ------------------------------------------------------------------ *
 *  Hero motorcycle delivery box, licence plate, street signs
 * ------------------------------------------------------------------ */

export function createDeliveryTexture(side = 'rear') {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rng = createRng(side === 'rear' ? 81 : 47);

  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#07182c');
  g.addColorStop(0.58, '#0b2541');
  g.addColorStop(1, '#07111f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // scuffed panels
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = `rgba(255,255,255,${rng.range(0.015, 0.06)})`;
    ctx.fillRect(rng.range(0, w), rng.range(0, h), rng.range(20, 120), rng.range(1, 3));
  }

  // frame & edges
  ctx.strokeStyle = 'rgba(4,10,20,0.95)';
  ctx.lineWidth = 22;
  ctx.strokeRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(120,215,255,0.36)';
  ctx.lineWidth = 3;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  if (side === 'rear') {
    // top brand strip
    ctx.fillStyle = '#061725';
    ctx.fillRect(28, 28, w - 56, 94);
    label(ctx, '霓虹速运', 48, 75, { size: 56, weight: 700, font: FONT_CN, fill: '#f4fcff', spacing: 3, glow: '#2fe7ff', glowBlur: 10 });
    label(ctx, 'N//01', w - 46, 68, { size: 36, weight: 700, font: FONT_DISPLAY, fill: '#35e9ff', align: 'right', spacing: 2 });
    label(ctx, 'NEON EXPRESS', w - 46, 102, { size: 16, font: FONT_MONO, fill: '#d9f6ff', align: 'right', spacing: 2.4 });

    // cyan diagonal block
    ctx.save();
    ctx.fillStyle = '#15c8df';
    ctx.beginPath();
    ctx.moveTo(28, 300);
    ctx.lineTo(210, 300);
    ctx.lineTo(150, 440);
    ctx.lineTo(28, 440);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // pink warning panel
    ctx.fillStyle = '#ff3fc8';
    rr(ctx, 238, 168, 228, 112, 8);
    ctx.fill();
    label(ctx, '雨夜专送', 352, 205, { size: 36, weight: 700, font: FONT_CN, fill: '#12051a', align: 'center', spacing: 3 });
    label(ctx, 'RAIN OR SHINE', 352, 250, { size: 18, weight: 700, font: FONT_MONO, fill: '#12051a', align: 'center', spacing: 2.4 });

    // dark code bar
    ctx.fillStyle = '#030a14';
    ctx.fillRect(238, 296, 228, 70);
    label(ctx, '24H / SECTOR 08', 256, 331, { size: 20, fill: '#eaf9ff', spacing: 2 });

    // barcode
    ctx.fillStyle = '#effbff';
    ctx.fillRect(238, 384, 228, 56);
    ctx.fillStyle = '#06101e';
    let bx = 248;
    while (bx < 454) {
      const bw = rng.range(2, 6);
      ctx.fillRect(bx, 392, bw, 40);
      bx += bw + rng.range(2, 5);
    }

    label(ctx, 'SCAN · DELIVER · DISAPPEAR', 256, 474, { size: 13, fill: 'rgba(214,245,255,0.56)', spacing: 1.8 });
  } else {
    ctx.fillStyle = '#ff3fc8';
    ctx.fillRect(28, 28, 30, h - 56);
    ctx.fillStyle = '#2fe7ff';
    ctx.fillRect(w - 58, 28, 30, h - 56);
    label(ctx, 'N//', 108, 172, { size: 148, weight: 800, font: FONT_DISPLAY, fill: '#f5fcff', spacing: 4, glow: '#2fe7ff', glowBlur: 18 });
    label(ctx, '01', 108, 318, { size: 148, weight: 800, font: FONT_DISPLAY, fill: '#35e9ff', spacing: 4, glow: '#ff3fc8', glowBlur: 16 });
    label(ctx, 'NEON EXPRESS', 108, 414, { size: 30, font: FONT_MONO, fill: '#e8f9ff', spacing: 3 });
    label(ctx, 'KEEP THE CITY MOVING', 108, 456, { size: 17, font: FONT_MONO, fill: 'rgba(215,244,255,0.6)', spacing: 2 });
    hazardStrip(ctx, 108, 72, 300, 28, '#ffd35a', '#06101d', 16);
  }

  // corner bolts
  for (const [x, y] of [
    [24, 24],
    [w - 24, 24],
    [24, h - 24],
    [w - 24, h - 24],
  ]) {
    ctx.fillStyle = '#0a1422';
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(160,220,255,0.35)';
    ctx.beginPath();
    ctx.arc(x - 2, y - 2, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvasTexture(canvas);
}

export function createPlateTexture() {
  const w = 384;
  const h = 192;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0a1324';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#e8f7ff';
  ctx.lineWidth = 8;
  ctx.strokeRect(9, 9, w - 18, h - 18);
  label(ctx, '新港 · 2088', w / 2, 36, { size: 26, font: FONT_CN, weight: 700, fill: '#effbff', align: 'center', spacing: 4 });
  label(ctx, 'NR·0824', w / 2, 116, { size: 96, font: FONT_DISPLAY, weight: 800, fill: '#f7fdff', align: 'center', spacing: 1 });
  label(ctx, 'NEO RAIN DELIVERY', w / 2, 168, { size: 18, font: FONT_MONO, fill: '#6cecff', align: 'center', spacing: 2.8 });
  return canvasTexture(canvas);
}

export function createVendingTexture(seed = 1) {
  const w = 256;
  const h = 448;
  const rng = createRng(seed * 733 + 17);
  const pal = PALETTES[seed % PALETTES.length];
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#040a14';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(150,220,255,0.35)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, w - 6, h - 6);

  // glowing header
  const head = ctx.createLinearGradient(0, 0, w, 0);
  head.addColorStop(0, pal.c);
  head.addColorStop(0.5, pal.a);
  head.addColorStop(1, pal.b);
  ctx.fillStyle = head;
  ctx.fillRect(14, 14, w - 28, 58);
  label(ctx, 'COLD DRINKS', w / 2, 44, { size: 25, weight: 700, font: FONT_DISPLAY, fill: pal.ink, align: 'center', spacing: 2.4 });

  // glass
  const gx = 18;
  const gy = 86;
  const gw = w - 36;
  const gh = 270;
  const glass = ctx.createLinearGradient(0, gy, 0, gy + gh);
  glass.addColorStop(0, '#d9f8ff');
  glass.addColorStop(0.5, '#7ccfee');
  glass.addColorStop(1, '#163a6a');
  ctx.fillStyle = glass;
  ctx.fillRect(gx, gy, gw, gh);

  // shelves + products
  for (let r = 0; r < 4; r++) {
    const sy = gy + 8 + r * (gh / 4);
    const shelfH = gh / 4 - 10;
    ctx.fillStyle = 'rgba(3,8,18,0.55)';
    ctx.fillRect(gx, sy + shelfH, gw, 5);
    for (let x = gx + 6; x < gx + gw - 14; x += rng.range(18, 26)) {
      const bw = rng.range(11, 17);
      const bh = rng.range(shelfH * 0.42, shelfH * 0.92);
      const y = sy + shelfH - bh;
      ctx.fillStyle = rng.pick([pal.a, pal.b, pal.c, '#ffffff', '#ffcc54', '#ff555f', '#57ffc0']);
      rr(ctx, x, y, bw, bh, 3);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.72)';
      ctx.fillRect(x + 2, y + bh * 0.2, bw - 4, Math.max(2, bh * 0.12));
      ctx.fillStyle = 'rgba(4,10,20,0.44)';
      ctx.fillRect(x + 2, y + bh * 0.58, bw - 4, bh * 0.16);
    }
  }

  // glass reflections
  ctx.save();
  ctx.globalAlpha = 0.26;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(gx + 10, gy);
  ctx.lineTo(gx + 50, gy);
  ctx.lineTo(gx + 10, gy + gh);
  ctx.lineTo(gx - 16, gy + gh);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(gx + 80, gy);
  ctx.lineTo(gx + 94, gy);
  ctx.lineTo(gx + 54, gy + gh);
  ctx.lineTo(gx + 40, gy + gh);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#091423';
  ctx.lineWidth = 8;
  ctx.strokeRect(gx, gy, gw, gh);

  // keypad / dispenser
  ctx.fillStyle = '#07111f';
  ctx.fillRect(18, 368, w - 36, 58);
  ctx.fillStyle = pal.a;
  ctx.fillRect(30, 380, 48, 30);
  ctx.fillStyle = pal.b;
  ctx.fillRect(88, 380, 26, 30);
  label(ctx, '24H', w - 30, 397, { size: 28, weight: 700, font: FONT_DISPLAY, fill: '#f7fdff', align: 'right', spacing: 2 });
  label(ctx, '雨夜补给站', w / 2, h - 14, { size: 14, font: FONT_CN, fill: 'rgba(218,246,255,0.65)', align: 'center', spacing: 3 });

  return canvasTexture(canvas);
}

export function createStreetSignTexture() {
  const w = 1024;
  const h = 300;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  rr(ctx, 10, 10, w - 20, h - 20, 20);
  ctx.fillStyle = '#05142a';
  ctx.fill();
  ctx.strokeStyle = '#3fe4ff';
  ctx.lineWidth = 8;
  ctx.shadowColor = '#3fe4ff';
  ctx.shadowBlur = 18;
  rr(ctx, 10, 10, w - 20, h - 20, 20);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(120,231,255,0.35)';
  ctx.lineWidth = 2;
  rr(ctx, 26, 26, w - 52, h - 52, 13);
  ctx.stroke();

  label(ctx, '新港', 72, 106, { size: 82, font: FONT_CN, weight: 700, fill: '#f4fcff', spacing: 6 });
  label(ctx, 'NEW HARBOR', 300, 82, { size: 44, font: FONT_DISPLAY, weight: 700, fill: '#77edff', spacing: 4 });
  label(ctx, 'SECTOR 08  ↑  CENTRAL', 302, 132, { size: 28, font: FONT_MONO, fill: '#e6f8ff', spacing: 2.4 });

  // arrows
  ctx.strokeStyle = '#f2fcff';
  ctx.fillStyle = '#f2fcff';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(840, 138);
  ctx.lineTo(940, 138);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(900, 88);
  ctx.lineTo(948, 138);
  ctx.lineTo(900, 188);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(856, 138);
  ctx.lineTo(818, 92);
  ctx.moveTo(856, 138);
  ctx.lineTo(818, 184);
  ctx.stroke();

  ctx.fillStyle = '#ffcf5a';
  ctx.fillRect(64, 226, w - 128, 4);
  label(ctx, 'RAIN CITY EXPRESSWAY  /  KEEP CLEAR  /  24H', 70, 258, { size: 20, fill: '#bfeeff', spacing: 3 });
  label(ctx, '雨夜路滑 · 慢行', w - 70, 258, { size: 20, font: FONT_CN, fill: '#ffd77c', align: 'right', spacing: 4 });

  return canvasTexture(canvas);
}

export function createHoloLabelTexture(text = 'HOLO-WHALE // 00', sub = 'PROJECTION STABLE') {
  const w = 512;
  const h = 176;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(90,235,255,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(10, 20);
  ctx.lineTo(170, 20);
  ctx.lineTo(186, 36);
  ctx.lineTo(186, 140);
  ctx.lineTo(170, 156);
  ctx.lineTo(10, 156);
  ctx.stroke();
  label(ctx, text, 28, 66, { size: 24, fill: '#bff8ff', spacing: 2, glow: '#42e8ff', glowBlur: 10 });
  label(ctx, sub, 28, 108, { size: 15, fill: 'rgba(180,245,255,0.8)', spacing: 1.8 });
  label(ctx, '雨夜 08', 28, 138, { size: 15, font: FONT_CN, fill: '#59eaff', spacing: 3 });
  ctx.fillStyle = 'rgba(90,235,255,0.8)';
  for (let i = 0; i < 14; i++) ctx.fillRect(220 + i * 18, 120, 9, 8 + (i % 4) * 4);
  return canvasTexture(canvas);
}

export { PALETTES, FONT_DISPLAY, FONT_CN, FONT_MONO, FONT_SERIF, withAlpha, makeCanvas, rr, canvasTexture };
