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

/* Reusable micro-detail helpers for the physical sign / panel pass. */
function bevelRect(ctx, x, y, w, h, r, options = {}) {
  const {
    light = 'rgba(255,255,255,0.28)',
    dark = 'rgba(0,0,0,0.55)',
    lineWidth = 2,
  } = options;
  const lw = lineWidth;
  ctx.save();
  ctx.strokeStyle = dark;
  ctx.lineWidth = lw;
  rr(ctx, x, y, w, h, r);
  ctx.stroke();
  ctx.strokeStyle = light;
  ctx.lineWidth = Math.max(1, lw * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + r, y + lw * 0.5);
  ctx.lineTo(x + w - r, y + lw * 0.5);
  ctx.moveTo(x + lw * 0.5, y + r);
  ctx.lineTo(x + lw * 0.5, y + h - r);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath();
  ctx.moveTo(x + r, y + h - lw * 0.5);
  ctx.lineTo(x + w - r, y + h - lw * 0.5);
  ctx.moveTo(x + w - lw * 0.5, y + r);
  ctx.lineTo(x + w - lw * 0.5, y + h - r);
  ctx.stroke();
  ctx.restore();
}

function screwDot(ctx, x, y, r = 3, tone = 'rgba(165,205,240,0.75)') {
  ctx.save();
  ctx.fillStyle = 'rgba(2,5,11,0.7)';
  ctx.beginPath();
  ctx.arc(x, y, r * 1.25, 0, Math.PI * 2);
  ctx.fill();
  const g = ctx.createRadialGradient(x - r * 0.45, y - r * 0.5, r * 0.08, x, y, r * 1.05);
  g.addColorStop(0, 'rgba(255,255,255,0.92)');
  g.addColorStop(0.35, tone);
  g.addColorStop(0.8, 'rgba(48,76,112,0.9)');
  g.addColorStop(1, 'rgba(2,5,11,0.95)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(2,6,12,0.7)';
  ctx.lineWidth = Math.max(0.8, r * 0.26);
  ctx.beginPath();
  ctx.moveTo(x - r * 0.58, y - r * 0.2);
  ctx.lineTo(x + r * 0.58, y + r * 0.2);
  ctx.stroke();
  ctx.restore();
}

function panelSeams(ctx, w, h, options = {}) {
  const {
    vertical = [1 / 3, 2 / 3],
    horizontal = [],
    dark = 'rgba(0,0,0,0.26)',
    light = 'rgba(255,255,255,0.06)',
    width = 1.4,
    inset = 0,
  } = options;
  ctx.save();
  for (const f of vertical) {
    const x = w * f;
    ctx.fillStyle = dark;
    ctx.fillRect(x, inset, width, h - inset * 2);
    ctx.fillStyle = light;
    ctx.fillRect(x + width, inset, 1, h - inset * 2);
  }
  for (const f of horizontal) {
    const y = h * f;
    ctx.fillStyle = dark;
    ctx.fillRect(inset, y, w - inset * 2, width);
    ctx.fillStyle = light;
    ctx.fillRect(inset, y + width, w - inset * 2, 1);
  }
  ctx.restore();
}

function dustSpeckle(ctx, w, h, rng, options = {}) {
  const {
    count = 50,
    alpha = 0.1,
    area = [0, 0, w, h],
  } = options;
  const [ax, ay, aw, ah] = area;
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = ax + rng.range(0, aw);
    const y = ay + rng.range(0, ah);
    const s = rng.range(0.6, 2.1);
    ctx.globalAlpha = rng.range(0.02, alpha);
    ctx.fillStyle = rng.chance(0.35) ? '#ffffff' : '#8fbfe8';
    ctx.fillRect(x, y, s, s * rng.range(0.6, 1.4));
  }
  ctx.restore();
}

function rainWash(ctx, w, h, rng, options = {}) {
  const {
    streaks = 14,
    drops = 14,
    alpha = 0.16,
    color = '#cdeeff',
    edge = 0.22,
  } = options;
  ctx.save();
  for (let i = 0; i < streaks; i++) {
    let x = rng.range(0, w);
    if (edge > 0 && rng.chance(0.65)) {
      x = rng.chance(0.5) ? rng.range(0, w * edge) : rng.range(w * (1 - edge), w);
    }
    const y = rng.range(-h * 0.08, h * 0.72);
    const len = rng.range(h * 0.1, h * 0.34);
    const drift = rng.range(-w * 0.006, w * 0.006);
    const g = ctx.createLinearGradient(x, y, x + drift, y + len);
    g.addColorStop(0, withAlpha(color, 0));
    g.addColorStop(0.35 + rng() * 0.2, withAlpha(color, rng.range(alpha * 0.22, alpha)));
    g.addColorStop(1, withAlpha(color, 0));
    ctx.fillStyle = g;
    ctx.fillRect(x, y, rng.range(1.1, 2.6), len);
  }
  for (let i = 0; i < drops; i++) {
    let x = rng.range(0, w);
    let y = rng.range(0, h);
    if (edge > 0 && rng.chance(0.6)) {
      x = rng.chance(0.5) ? rng.range(0, w * edge * 1.3) : rng.range(w * (1 - edge * 1.3), w);
      y = rng.range(0, h);
    }
    const r = rng.range(1, 3);
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, 0, x, y, r);
    g.addColorStop(0, withAlpha('#ffffff', alpha * 1.4));
    g.addColorStop(0.5, withAlpha(color, alpha * 0.55));
    g.addColorStop(1, withAlpha(color, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function acrylicSheen(ctx, w, h, options = {}) {
  const {
    alpha = 0.05,
    bands = 2,
    start = 0.06,
    gap = 0.4,
    span = 0.16,
    lean = 0.14,
  } = options;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < bands; i++) {
    const x0 = w * (start + gap * i);
    const width = w * span;
    const g = ctx.createLinearGradient(x0, 0, x0 + width, h);
    g.addColorStop(0, withAlpha('#ffffff', alpha));
    g.addColorStop(0.45, withAlpha('#bfe9ff', alpha * 0.42));
    g.addColorStop(1, withAlpha('#ffffff', 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x0, 0);
    ctx.lineTo(x0 + width, 0);
    ctx.lineTo(x0 + width - w * lean, h);
    ctx.lineTo(x0 - w * lean, h);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function scanVeil(ctx, w, h, options = {}) {
  const {
    alpha = 0.03,
    step = 5,
    color = '#02060f',
  } = options;
  ctx.save();
  for (let y = 1; y < h; y += step) {
    ctx.globalAlpha = alpha * (y % (step * 2) === 1 ? 1 : 0.55);
    ctx.fillStyle = color;
    ctx.fillRect(0, y, w, 1);
  }
  ctx.restore();
}

function glitchTear(ctx, w, h, rng, options = {}) {
  const {
    count = 2,
    alpha = 0.16,
    colors = ['#35e9ff', '#ff3fc8'],
    yMin = 0.28,
    yMax = 0.72,
  } = options;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < count; i++) {
    const y = h * rng.range(yMin, yMax);
    const bh = rng.range(1, 2.4);
    const bx = w * rng.range(0.05, 0.25);
    const bw = w * rng.range(0.32, 0.7);
    ctx.globalAlpha = alpha * rng.range(0.55, 1);
    ctx.fillStyle = rng.pick(colors);
    ctx.fillRect(bx, y, bw, bh);
  }
  ctx.restore();
}

/* Shared surface pass used by the opaque sign faces. */
function decoratePanel(ctx, w, h, rng, options = {}) {
  const {
    sheen = 0.05,
    sheenBands = 2,
    sheenSpan = 0.16,
    rain = 0.16,
    rainColor = '#cdeeff',
    rainStreaks = 14,
    rainDrops = 14,
    rainEdge = 0.22,
    scan = 0.03,
    dust = 48,
    dustAlpha = 0.1,
    bevelInset = 7,
    bevelRadius = 12,
    bevelLight = 'rgba(255,255,255,0.26)',
    bevelDark = 'rgba(0,0,0,0.55)',
    bevelWidth = 2,
    screws = true,
    screwTone = 'rgba(170,208,240,0.72)',
    screwSize = 3,
    screwXs = [0.28, 0.72],
    screwYs = [0.5],
    microText = '',
    microX = w / 2,
    microY = h - bevelInset - 8,
    microColor = 'rgba(206,234,255,0.44)',
    microSize = 9.5,
    tears = 0,
    tearColors = null,
  } = options;
  if (sheen > 0) acrylicSheen(ctx, w, h, { alpha: sheen, bands: sheenBands, span: sheenSpan });
  if (rain > 0) rainWash(ctx, w, h, rng, { streaks: rainStreaks, drops: rainDrops, alpha: rain, color: rainColor, edge: rainEdge });
  if (scan > 0) scanVeil(ctx, w, h, { alpha: scan });
  if (dust > 0) dustSpeckle(ctx, w, h, rng, { count: dust, alpha: dustAlpha });
  if (tears > 0) glitchTear(ctx, w, h, rng, { count: tears, colors: tearColors || undefined });
  if (bevelInset >= 0) {
    bevelRect(ctx, bevelInset, bevelInset, w - bevelInset * 2, h - bevelInset * 2, bevelRadius, {
      light: bevelLight,
      dark: bevelDark,
      lineWidth: bevelWidth,
    });
  }
  if (screws) {
    for (const f of screwXs) {
      screwDot(ctx, w * f, bevelInset + 4, screwSize, screwTone);
      screwDot(ctx, w * f, h - bevelInset - 4, screwSize, screwTone);
    }
    for (const f of screwYs) {
      screwDot(ctx, bevelInset + 4, h * f, screwSize, screwTone);
      screwDot(ctx, w - bevelInset - 4, h * f, screwSize, screwTone);
    }
  }
  if (microText) {
    label(ctx, microText, microX, microY, {
      size: microSize,
      font: FONT_MONO,
      weight: 600,
      fill: microColor,
      align: 'center',
      baseline: 'middle',
      spacing: 1.4,
    });
  }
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

  // concrete / metal weathering on the facade skin
  ctx.save();
  for (let i = 0; i < 46; i++) {
    ctx.globalAlpha = rng.range(0.015, 0.055);
    ctx.fillStyle = rng.chance(0.55) ? '#9fc4ff' : '#000000';
    ctx.fillRect(rng.range(0, size), rng.range(0, size), rng.range(0.6, 1.6), rng.range(30, 170));
  }
  ctx.restore();

  // horizontal floor slabs
  for (let r = 0; r < rows; r++) {
    const y = r * rh;
    ctx.fillStyle = 'rgba(2,5,11,0.66)';
    ctx.fillRect(0, y, size, 4);
    ctx.fillStyle = 'rgba(130,180,255,0.055)';
    ctx.fillRect(0, y + 4, size, 1.2);
    // raised lip: shadow above, faint edge light below the slab
    ctx.fillStyle = 'rgba(150,195,255,0.06)';
    ctx.fillRect(0, y - 0.8, size, 0.8);
    ctx.fillStyle = 'rgba(2,4,9,0.3)';
    ctx.fillRect(0, y + 4, size, 1.8);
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
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.fillRect(x + cw - 3.6, 0, 2.4, size);
      ctx.fillStyle = withAlpha(pal.lit[0], 0.16);
      ctx.fillRect(x + 2.4, 0, 0.9, size);
    } else {
      ctx.fillStyle = 'rgba(4,7,14,0.68)';
      ctx.fillRect(x, 0, 2.2, size);
      ctx.fillStyle = 'rgba(140,185,255,0.08)';
      ctx.fillRect(x + 2.2, 0, 0.8, size);
    }
  }

  // a couple of exterior service risers
  ctx.save();
  for (const [fx, tone] of [[0.125, 0.08], [0.625, 0.05], [0.875, 0.075]]) {
    const px = Math.round(fx * size) + 0.5;
    ctx.fillStyle = 'rgba(2,5,10,0.48)';
    ctx.fillRect(px - 1.2, 0, 2.4, size);
    ctx.fillStyle = `rgba(150,195,255,${tone})`;
    ctx.fillRect(px - 0.8, 0, 0.7, size);
    for (let y = 20; y < size; y += 64) {
      ctx.fillStyle = 'rgba(4,9,17,0.62)';
      ctx.fillRect(px - 2.4, y, 4.8, 2);
      ctx.fillStyle = 'rgba(160,205,255,0.1)';
      ctx.fillRect(px - 2.4, y - 1, 4.8, 0.7);
    }
  }
  ctx.restore();

  // windows: off / half-lit / full-lit states with bevel frames
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cw + 5.2;
      const y = r * rh + 7;
      const w = cw - 10.4;
      const h = rh - 12.5;

      // dark glass base, slightly reflective at the top
      const off = ctx.createLinearGradient(x, y, x + w * 0.6, y + h);
      off.addColorStop(0, withAlpha(pal.lit[0], 0.075));
      off.addColorStop(0.45, pal.off);
      off.addColorStop(1, '#040a15');
      ctx.fillStyle = off;
      ctx.fillRect(x, y, w, h);

      let litChance = pal.p;
      // clusters of activity: whole office floor, corner streaks
      if (rng.chance(0.075)) litChance = 0.9;
      const lit = rng.chance(litChance);
      const color = rng.pick(pal.lit);
      const state = lit ? (rng.chance(0.3) ? 'half' : 'full') : 'off';

      if (state === 'off') {
        // faint furniture read behind dark glass
        if (rng.chance(0.28)) {
          const shelfY = y + h * rng.range(0.55, 0.8);
          ctx.fillStyle = 'rgba(80,120,170,0.07)';
          ctx.fillRect(x + 1, shelfY, w - 2, 1.2);
          if (rng.chance(0.5)) {
            ctx.fillStyle = 'rgba(3,7,14,0.52)';
            ctx.fillRect(x + 1 + rng.range(1, 7), shelfY - rng.range(3, 7), rng.range(4, 9), rng.range(3, 7));
          }
        }
        if (rng.chance(0.16)) {
          ctx.fillStyle = 'rgba(150,180,220,0.05)';
          ctx.fillRect(x + rng.range(1, w - 4), y + 1, rng.range(2, 5), h - 2);
        }
        if (rng.chance(0.4)) {
          ctx.save();
          ctx.globalAlpha = rng.range(0.05, 0.12);
          ctx.fillStyle = '#cfe7ff';
          ctx.beginPath();
          ctx.moveTo(x + w * 0.12, y);
          ctx.lineTo(x + w * 0.34, y);
          ctx.lineTo(x - w * 0.06, y + h);
          ctx.lineTo(x - w * 0.28, y + h);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        if (rng.chance(0.12)) {
          ctx.fillStyle = 'rgba(170,215,255,0.1)';
          ctx.fillRect(x + rng.range(3, w - 3), y + 1, 0.8, rng.range(4, h * 0.7));
        }
        // inner shadows + frame bevel
        ctx.fillStyle = 'rgba(2,5,11,0.55)';
        ctx.fillRect(x, y, w, 1.4);
        ctx.fillRect(x, y, 1.2, h);
        ctx.fillStyle = 'rgba(150,195,255,0.15)';
        ctx.fillRect(x, y + h, w, 1);
        ctx.fillStyle = 'rgba(160,205,255,0.09)';
        ctx.fillRect(x + w, y, 1, h);
        continue;
      }

      // interior light gradient: "half" = dimmer / less deep light
      const grad = ctx.createLinearGradient(0, y, 0, y + h);
      const topA = state === 'half' ? rng.range(0.34, 0.58) : rng.range(0.62, 0.97);
      const botA = state === 'half' ? rng.range(0.1, 0.24) : rng.range(0.24, 0.55);
      grad.addColorStop(0, withAlpha(color, topA));
      grad.addColorStop(0.55, withAlpha(color, (topA + botA) * 0.5));
      grad.addColorStop(1, withAlpha(color, botA));
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, h);

      // interior depth: lower room falls away
      const depth = ctx.createLinearGradient(0, y + h * 0.32, 0, y + h);
      depth.addColorStop(0, 'rgba(2,6,14,0)');
      depth.addColorStop(1, 'rgba(2,6,14,0.42)');
      ctx.fillStyle = depth;
      ctx.fillRect(x, y + h * 0.32, w, h * 0.68);

      // curtains pulled to one or both sides
      if (rng.chance(0.32)) {
        const left = rng.range(0.16, 0.4);
        const right = rng.chance(0.45) ? rng.range(0.1, 0.3) : 0;
        ctx.save();
        ctx.globalAlpha = 0.36;
        ctx.fillStyle = rng.chance(0.5) ? '#030812' : color;
        ctx.fillRect(x, y, w * left, h);
        if (right) ctx.fillRect(x + w * (1 - right), y, w * right, h);
        ctx.globalAlpha = 0.2;
        ctx.fillStyle = '#000000';
        for (let i = 0; i < 3; i++) {
          ctx.fillRect(x + w * left * (0.24 + i * 0.25), y, 0.9, h);
          if (right) ctx.fillRect(x + w * (1 - right * (0.3 + i * 0.25)), y, 0.9, h);
        }
        ctx.restore();
      }

      // slatted blinds
      if (rng.chance(0.36)) {
        const cut = rng.range(0.2, 0.68);
        const blindTop = y + 0.5;
        const blindH = h * cut;
        ctx.save();
        ctx.globalAlpha = 0.34;
        ctx.fillStyle = 'rgba(3,7,15,0.8)';
        ctx.fillRect(x, blindTop, w, blindH);
        ctx.globalAlpha = 0.24;
        ctx.fillStyle = '#dfefff';
        const slat = Math.max(2.4, blindH / rng.range(5, 8));
        for (let sy = blindTop + 1; sy < blindTop + blindH; sy += slat) {
          ctx.fillRect(x + 0.6, sy, w - 1.2, 0.7);
        }
        ctx.fillStyle = 'rgba(3,7,15,0.82)';
        ctx.fillRect(x + w - 2.2, blindTop, 1.6, blindH + 1);
        ctx.restore();
      }

      // ceiling lamp with a small light spill
      if (rng.chance(0.46)) {
        const lampX = x + rng.range(2.4, w - 7);
        const lampW = rng.range(2.8, 5.4);
        const lampY = y + 2.2;
        const spill = ctx.createRadialGradient(lampX + lampW / 2, lampY, 0.5, lampX + lampW / 2, lampY, w * 0.62);
        spill.addColorStop(0, 'rgba(255,255,255,0.3)');
        spill.addColorStop(0.4, withAlpha(color, state === 'half' ? 0.08 : 0.14));
        spill.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = spill;
        ctx.fillRect(x, y, w, h * 0.72);
        ctx.fillStyle = 'rgba(255,255,255,0.76)';
        ctx.fillRect(lampX, lampY, lampW, 1.4);
      }

      // furniture silhouettes
      if (rng.chance(0.32)) {
        const deskY = y + h * rng.range(0.66, 0.82);
        const deskX = x + w * rng.range(0.08, 0.34);
        const deskW = w * rng.range(0.32, 0.64);
        ctx.fillStyle = 'rgba(3,7,14,0.44)';
        ctx.fillRect(deskX, deskY, deskW, y + h - deskY + 1);
        ctx.fillStyle = 'rgba(3,7,14,0.5)';
        ctx.fillRect(deskX + deskW * 0.12, deskY + 1.2, deskW * 0.66, 1.1);
        if (rng.chance(0.55)) {
          ctx.fillStyle = withAlpha(color, state === 'half' ? 0.4 : 0.58);
          ctx.fillRect(deskX + deskW * rng.range(0.24, 0.6), deskY - rng.range(2.6, 5), 3.4, 2.6);
        }
      }

      // person silhouette
      if (rng.chance(0.17)) {
        const px = x + w * rng.range(0.16, 0.84);
        const headY = y + h * rng.range(0.4, 0.58);
        const headR = rng.range(1.7, 2.5);
        ctx.fillStyle = 'rgba(2,5,11,0.55)';
        ctx.beginPath();
        ctx.arc(px, headY, headR, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(px, headY + headR + (y + h - headY) * 0.34, headR * 1.25, (y + h - headY) * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(px - headR * 1.25, headY + headR, headR * 2.5, Math.max(0, y + h - headY - headR));
      }

      // vertical mullion with bevel (some windows)
      if (rng.chance(0.34)) {
        const mullionX = x + w * rng.range(0.36, 0.64);
        ctx.fillStyle = 'rgba(4,8,16,0.62)';
        ctx.fillRect(mullionX, y, 2.2, h);
        ctx.fillStyle = 'rgba(200,225,255,0.16)';
        ctx.fillRect(mullionX + 2.2, y, 0.8, h);
      }

      // diagonal glass reflection
      ctx.save();
      ctx.globalAlpha = rng.range(0.07, 0.16);
      ctx.fillStyle = '#e4f4ff';
      ctx.beginPath();
      ctx.moveTo(x + w * 0.16, y);
      ctx.lineTo(x + w * 0.37, y);
      ctx.lineTo(x - w * 0.02, y + h);
      ctx.lineTo(x - w * 0.23, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // inner shadows and frame bevel
      ctx.fillStyle = 'rgba(2,5,11,0.55)';
      ctx.fillRect(x, y, w, 1.4);
      ctx.fillRect(x, y, 1.2, h);
      ctx.fillStyle = 'rgba(235,246,255,0.2)';
      ctx.fillRect(x, y, w, 0.7);
      ctx.fillRect(x + w, y, 1, h);
      ctx.fillStyle = 'rgba(150,195,255,0.2)';
      ctx.fillRect(x, y + h, w, 1);
    }
  }

  // handful of AC units / sill clutter for close-up scale
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cw + 5.2;
      const y = r * rh + 7;
      const w = cw - 10.4;
      const h = rh - 12.5;

      if (rng.chance(0.022)) {
        const aw = rng.range(7, 10.2);
        const ah = rng.range(3.4, 4.6);
        const ax = x + w * rng.range(0.36, 0.56);
        const ay = y + h + 0.7;
        ctx.fillStyle = 'rgba(2,5,10,0.58)';
        ctx.fillRect(ax + 0.6, ay + ah, aw, 1.2);
        const g = ctx.createLinearGradient(ax, ay, ax, ay + ah);
        g.addColorStop(0, '#16243a');
        g.addColorStop(1, '#070e1a');
        ctx.fillStyle = g;
        ctx.fillRect(ax, ay, aw, ah);
        ctx.strokeStyle = 'rgba(160,205,255,0.2)';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(ax + 0.4, ay + 0.4, aw - 0.8, ah - 0.8);
        ctx.fillStyle = 'rgba(2,5,10,0.55)';
        for (let i = 1; i <= 2; i++) ctx.fillRect(ax + 1.2, ay + ah * 0.3 * i, aw - 2.4, 0.6);
        ctx.fillStyle = 'rgba(140,190,255,0.16)';
        ctx.beginPath();
        ctx.arc(ax + aw * 0.78, ay + ah * 0.5, ah * 0.24, 0, Math.PI * 2);
        ctx.fill();
      } else if (rng.chance(0.014)) {
        // planter box on the sill
        const pw = rng.range(3.8, 5.2);
        const px = x + w * rng.range(0.12, 0.78);
        const py = y + h - 0.3;
        ctx.fillStyle = 'rgba(2,5,10,0.55)';
        ctx.fillRect(px + 0.4, py + 2.6, pw, 1);
        ctx.fillStyle = '#0d1a2b';
        ctx.fillRect(px, py, pw, 3);
        ctx.fillStyle = 'rgba(125,205,165,0.35)';
        ctx.beginPath();
        ctx.ellipse(px + pw * 0.32, py - 1.6, 1.8, 3, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(px + pw * 0.68, py - 1.1, 1.5, 2.5, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // grime runs and water staining on the concrete
  for (let i = 0; i < 26; i++) {
    const gx = rng.range(0, size);
    const gy = rng.range(0, size * 0.9);
    const gl = rng.range(12, 64);
    const g = ctx.createLinearGradient(0, gy, 0, gy + gl);
    g.addColorStop(0, 'rgba(2,5,10,0.2)');
    g.addColorStop(1, 'rgba(2,5,10,0)');
    ctx.fillStyle = g;
    ctx.fillRect(gx, gy, rng.range(0.9, 2.2), gl);
  }

  // glass sheen / dirt
  const sheen = ctx.createLinearGradient(0, 0, size, size);
  sheen.addColorStop(0, 'rgba(52,127,255,0.06)');
  sheen.addColorStop(0.45, 'rgba(0,0,0,0)');
  sheen.addColorStop(0.8, 'rgba(255,76,208,0.035)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, size, size);

  // a couple of broad reflected neon bands across the facade
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha = 0.035;
  ctx.fillStyle = '#6fdcff';
  ctx.beginPath();
  ctx.moveTo(size * 0.05, 0);
  ctx.lineTo(size * 0.18, 0);
  ctx.lineTo(size * 0.02, size);
  ctx.lineTo(0, size);
  ctx.lineTo(0, size * 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ff6ad5';
  ctx.beginPath();
  ctx.moveTo(size * 0.78, 0);
  ctx.lineTo(size * 0.86, 0);
  ctx.lineTo(size * 0.98, size);
  ctx.lineTo(size * 0.9, size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  rainWash(ctx, size, size, rng, { streaks: 22, drops: 18, alpha: 0.13, color: '#bfe6ff', edge: 0.3 });
  dustSpeckle(ctx, size, size, rng, { count: 70, alpha: 0.08 });

  return canvasTexture(canvas, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
}

/* ------------------------------------------------------------------ *
 *  Billboards & neon panels
 * ------------------------------------------------------------------ */

function drawTargetSign(ctx, w, h, pal, rng) {
  panelBase(ctx, w, h, pal, rng);
  panelSeams(ctx, w, h, { vertical: [1 / 3, 2 / 3], horizontal: [0.5], dark: 'rgba(0,0,0,0.24)', light: 'rgba(255,255,255,0.055)' });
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
    // glossy tube highlight near the start of each arc
    ctx.strokeStyle = withAlpha('#ffffff', 0.5);
    ctx.lineWidth = Math.max(1.2, ring.lw * 0.08);
    ctx.beginPath();
    ctx.arc(cx, cy, ring.r + ring.lw * 0.18, ring.from + 0.18, ring.from + 0.55);
    ctx.stroke();
    // detached chromatic echo toward the inside of the tube
    ctx.strokeStyle = withAlpha(ring.color === pal.b ? pal.a : pal.b, 0.22);
    ctx.lineWidth = Math.max(1.5, ring.lw * 0.12);
    ctx.beginPath();
    ctx.arc(cx, cy, ring.r - ring.lw * 0.46, ring.from + 0.3, ring.to - 0.2);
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
  decoratePanel(ctx, w, h, rng, {
    microText: 'SER.08 / A-04 · REV.C',
    microY: h - 15,
    tears: 2,
    tearColors: [pal.a, pal.b],
    sheenSpan: 0.18,
  });
  cornerMarks(ctx, w, h, withAlpha(pal.a, 0.8), 16, 24, 2);
}

function drawDiamondSign(ctx, w, h, pal, rng) {
  panelBase(ctx, w, h, pal, rng);
  panelSeams(ctx, w, h, { vertical: [0.25, 0.5, 0.75], horizontal: [0.22, 0.8], dark: 'rgba(0,0,0,0.22)', light: 'rgba(255,255,255,0.05)' });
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
    ctx.strokeStyle = withAlpha('#ffffff', 0.2);
    ctx.lineWidth = Math.max(1.2, lw * 0.16);
    ctx.strokeRect(-s + lw * 0.38, -s + lw * 0.38, s * 2 - lw * 0.76, s * 2 - lw * 0.76);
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
  decoratePanel(ctx, w, h, rng, {
    microText: 'NOVA / N-08 · OPTICAL',
    microY: h - 15,
    tears: 2,
    tearColors: [pal.a, pal.c],
  });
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
    panelSeams(ctx, w, h, { vertical: [1 / 3, 2 / 3], dark: 'rgba(3,8,20,0.1)', light: 'rgba(255,255,255,0.14)' });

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
    decoratePanel(ctx, w, h, rng, {
      bevelInset: 9,
      bevelRadius: 16,
      bevelLight: 'rgba(255,255,255,0.5)',
      bevelDark: 'rgba(2,6,16,0.55)',
      screwTone: 'rgba(255,255,255,0.55)',
      screwXs: [0.36, 0.64],
      sheen: 0.075,
      rain: 0.14,
      rainStreaks: 18,
      rainDrops: 16,
      scan: 0.024,
      dust: 58,
      dustAlpha: 0.09,
      microText: `UNIT ${String(rng.int(1, 99)).padStart(2, '0')} / 24H · OPEN`,
      microY: 82,
      microColor: 'rgba(220,240,255,0.55)',
    });
    cornerMarks(ctx, w, h, withAlpha(pal.ink, 0.8), 14, 22, 2);
  } else {
    // dark neon version
    panelBase(ctx, w, h, pal, rng, { grid: 36 });
    panelSeams(ctx, w, h, { vertical: [0.333, 0.667], horizontal: [0.33, 0.66], dark: 'rgba(0,0,0,0.22)', light: 'rgba(255,255,255,0.05)' });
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
    ctx.strokeStyle = withAlpha('#ffffff', 0.18);
    ctx.lineWidth = 1.5;
    rr(ctx, 36, 36, w - 72, h - 72, 20);
    ctx.stroke();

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
    decoratePanel(ctx, w, h, rng, {
      bevelInset: 10,
      bevelRadius: 18,
      sheen: 0.055,
      rain: 0.18,
      rainStreaks: 16,
      scan: 0.03,
      dust: 56,
      dustAlpha: 0.09,
      microText: 'SIGNAL UNIT 08 / DARK MODE',
      tears: 2,
      tearColors: [pal.a, pal.b],
    });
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
  panelSeams(ctx, w, h, { vertical: [0.25, 0.5, 0.75], horizontal: [0.55], dark: 'rgba(0,0,0,0.22)', light: 'rgba(255,255,255,0.05)' });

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
  // rim highlight and inner halo on the disc
  ctx.save();
  ctx.strokeStyle = withAlpha('#ffffff', 0.35);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(dx, dy, R * 0.97, Math.PI * 1.08, Math.PI * 1.5);
  ctx.stroke();
  ctx.strokeStyle = withAlpha(pal.d, 0.28);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(dx, dy, R * 0.78, 0, Math.PI * 2);
  ctx.stroke();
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
  for (let i = 0; i < 4; i++) {
    const yy = h * 0.64 + i * h * 0.045 + i * i * h * 0.018;
    ctx.beginPath();
    ctx.moveTo(0, yy);
    ctx.lineTo(w, yy);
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
  ctx.fillStyle = withAlpha(pal.a, 0.16);
  ctx.fillRect(0, 44, w, 1.5);
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.fillRect(0, 45.5, w, 1.5);
  label(ctx, `NEON DISTRICT / BROADCAST ${String(rng.int(10, 99))}`, 28, 23, { size: 16, fill: withAlpha('#e7f7ff', 0.82), spacing: 2.4 });
  label(ctx, '永夜直播', w - 28, 23, { size: 16, font: FONT_CN, fill: pal.a, align: 'right', spacing: 4 });
  hazardStrip(ctx, 0, h - 24, w, 24, pal.a, '#050a16', 22);
  decoratePanel(ctx, w, h, rng, {
    sheen: 0.05,
    sheenBands: 2,
    sheenSpan: 0.14,
    rain: 0.16,
    rainStreaks: 18,
    rainDrops: 18,
    scan: 0.028,
    dust: 70,
    dustAlpha: 0.09,
    bevelInset: 7,
    bevelRadius: 12,
    screwXs: [0.035, 0.965],
    screwYs: [0.5],
    microText: 'BROADCAST RELAY 08 // 24H',
    microY: 23,
    microColor: 'rgba(226,246,255,0.5)',
    tears: 2,
    tearColors: [pal.a, pal.b],
  });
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
  // thin specular edges along the stripes
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  for (let i = -span; i < span; i += stripeW * 2) {
    ctx.fillRect(i, -span, 1.6, span * 2);
  }
  // overlay black diagonals for rhythm
  ctx.fillStyle = 'rgba(3,6,14,0.85)';
  for (let i = -span; i < span; i += stripeW * 5) {
    ctx.fillRect(i + stripeW * 3.4, -span, stripeW * 0.7, span * 2);
  }
  ctx.restore();
  panelSeams(ctx, w, h, { vertical: [0.333, 0.667], horizontal: [0.33, 0.67], dark: 'rgba(2,5,11,0.24)', light: 'rgba(255,255,255,0.07)' });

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
  ctx.shadowBlur = 0;
  ctx.strokeStyle = withAlpha('#ffffff', 0.2);
  ctx.lineWidth = 1.6;
  rr(ctx, w * 0.09 + 11, h * 0.33 + 9, w * 0.82 - 22, h * 0.34 - 18, 6);
  ctx.stroke();
  ctx.restore();
  for (const [bx, by] of [
    [w * 0.09 + 19, h * 0.33 + 18],
    [w * 0.91 - 19, h * 0.33 + 18],
    [w * 0.09 + 19, h * 0.67 - 18],
    [w * 0.91 - 19, h * 0.67 - 18],
  ]) {
    screwDot(ctx, bx, by, 2.6, 'rgba(170,208,240,0.6)');
  }
  neonText(ctx, rng.chance(0.5) ? 'NEO//08' : '24H', w * 0.5, h * 0.46, 88, { color: '#ffffff', glow: pal.a, blur: 26 });
  label(ctx, 'MEGA CITY MEDIA', w * 0.5, h * 0.59, { size: 20, fill: pal.b, align: 'center', spacing: 4 });
  label(ctx, '霓虹之下 · 皆可抵达', w * 0.5, h * 0.94, { size: 20, font: FONT_CN, fill: '#f1fbff', align: 'center', spacing: 6, glow: pal.a, glowBlur: 10 });
  label(ctx, '01', 26, 30, { size: 16, fill: withAlpha('#ffffff', 0.7), spacing: 2 });
  label(ctx, 'S/08', w - 26, 30, { size: 16, fill: withAlpha('#ffffff', 0.7), align: 'right', spacing: 2 });
  decoratePanel(ctx, w, h, rng, {
    microText: 'CH.08 / 24H · NO SIGNAL LOST',
    microY: 15,
    microSize: 9,
    tears: 2,
    tearColors: [pal.a, pal.b],
    rainStreaks: 16,
    rainDrops: 16,
  });
}

function drawDataSign(ctx, w, h, pal, rng) {
  panelBase(ctx, w, h, pal, rng, { grid: 24 });
  panelSeams(ctx, w, h, { vertical: [0.25, 0.5, 0.75], horizontal: [0.5], dark: 'rgba(0,0,0,0.22)', light: 'rgba(255,255,255,0.05)' });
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
    ctx.strokeStyle = withAlpha(col, 0.38);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, 5.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = withAlpha(col, 0.45);
    ctx.lineWidth = 2;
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

  // small telemetry read-out column on the right
  label(ctx, 'UPLINK 98.2%', w - 28, 64, { size: 12, fill: withAlpha('#e4f8ff', 0.62), align: 'right', spacing: 1.6 });
  label(ctx, 'NODES 08 / 24', w - 28, 86, { size: 12, fill: withAlpha(col, 0.62), align: 'right', spacing: 1.6 });
  label(ctx, 'LAT 31.20 · VIS 1.2KM', w - 28, 108, { size: 12, fill: withAlpha('#cdefff', 0.46), align: 'right', spacing: 1.4 });
  for (let i = 0; i < 12; i++) {
    const bh = rng.range(4, 20);
    ctx.fillStyle = i % 3 === 0 ? pal.b : col;
    ctx.globalAlpha = rng.range(0.3, 0.72);
    ctx.fillRect(w - 146 + i * 10, 164 - bh, 6, bh);
  }
  ctx.globalAlpha = 1;

  // bar graph
  const bx = 34;
  const by = h - 122;
  ctx.save();
  ctx.fillStyle = withAlpha(col, 0.15);
  ctx.fillRect(bx, by + 80, 22 * 16 - 7, 1.2);
  for (let i = 1; i < 4; i++) ctx.fillRect(bx, by + 20 + i * 20, 22 * 16 - 7, 1);
  ctx.restore();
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
  // three finder patterns so the block reads as a real QR code
  for (const [fx, fy] of [
    [qx + 5, qy + 5],
    [qx + 5 + 8 * 7.6, qy + 5],
    [qx + 5, qy + 5 + 8 * 7.6],
  ]) {
    ctx.fillStyle = '#030711';
    ctx.fillRect(fx, fy, 22.8, 22.8);
    ctx.fillStyle = '#dff7ff';
    ctx.fillRect(fx + 4.2, fy + 4.2, 14.4, 14.4);
    ctx.fillStyle = '#030711';
    ctx.fillRect(fx + 8.2, fy + 8.2, 6.4, 6.4);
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
  decoratePanel(ctx, w, h, rng, {
    microText: 'RAIN NET // NODE 08 · 98.2%',
    microY: 15,
    microSize: 9,
    tears: 2,
    tearColors: [col, pal.b],
    rainStreaks: 16,
    rainDrops: 16,
  });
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
    ctx.strokeStyle = withAlpha(color, 0.32);
    ctx.lineWidth = 1.5;
    rr(ctx, 39, 39, w - 78, h - 78, 21);
    ctx.stroke();

    // side ruler ticks and serial read-outs
    ctx.fillStyle = withAlpha(color, 0.24);
    for (let y = 92; y < h - 100; y += 38) {
      ctx.fillRect(42, y, 7, 1.4);
      ctx.fillRect(w - 49, y, 7, 1.4);
    }
    label(ctx, 'NODE 08', 52, 112, { size: 9, fill: withAlpha('#ffffff', 0.42), spacing: 1.6 });
    label(ctx, 'LAT 31.20', 52, 126, { size: 9, fill: withAlpha(color, 0.5), spacing: 1.4 });
    label(ctx, 'SYNC 88.4', w - 52, 112, { size: 9, fill: withAlpha('#ffffff', 0.42), align: 'right', spacing: 1.6 });
    label(ctx, 'LON 121.47', w - 52, 126, { size: 9, fill: withAlpha(color, 0.5), align: 'right', spacing: 1.4 });

    const step = (h - 230) / chars.length;
    const fontSize = Math.min(190, step * 0.82);
    chars.forEach((ch, i) => {
      const cy = 150 + step * (i + 0.5);
      ctx.save();
      ctx.font = `900 ${fontSize}px ${FONT_CN}`;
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

    // displaced hologram slices across the first two glyph rows
    for (const [sliceY, dx] of [
      [150 + step * 0.5, 3],
      [150 + step * 1.5, -3],
    ]) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(20, sliceY - 7, w - 40, 14);
      ctx.clip();
      ctx.translate(dx, 0);
      ctx.font = `900 ${fontSize}px ${FONT_CN}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeStyle = withAlpha(color, 0.38);
      ctx.lineWidth = 3.5;
      for (const [ci, ch] of [...chars].entries()) ctx.strokeText(ch, cx, 150 + step * (ci + 0.5));
      ctx.restore();
    }

    label(ctx, 'NIGHT SIGNAL', cx, 68, { size: 18, fill: withAlpha('#ffffff', 0.86), align: 'center', spacing: 3.4, glow: color, glowBlur: 12 });
    label(ctx, '24H', cx, h - 56, { size: 26, fill: color, align: 'center', spacing: 8, glow: color, glowBlur: 16 });
    label(ctx, 'HOLO // SECTOR 08 · 88.4', cx, h - 18, { size: 10, fill: withAlpha(color, 0.55), align: 'center', spacing: 2.2 });
    cornerMarks(ctx, w, h, withAlpha(color, 0.5), 16, 16, 1.8);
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

    // detached chromatic echo and dashed hologram rings
    ctx.save();
    ctx.translate(2.5, 0.6);
    ctx.strokeStyle = withAlpha(color === pal.a ? pal.b : pal.a, 0.2);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, h * 0.48, w * 0.33, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = withAlpha(color, 0.3);
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 13]);
    ctx.beginPath();
    ctx.arc(cx, h * 0.48, w * 0.445, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = withAlpha(color, 0.32);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, h * 0.48, w * 0.27, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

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

    // displaced hologram slice across the glyph
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, h * 0.49 - 8, w, 16);
    ctx.clip();
    ctx.translate(3, 0);
    ctx.font = `900 ${w * 0.45}px ${FONT_CN}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = withAlpha(color, 0.36);
    ctx.lineWidth = 3.5;
    ctx.strokeText(glyph, cx, h * 0.49);
    ctx.restore();

    label(ctx, 'HOLO // 88.4 · SYNC', cx, 42, { size: 11, fill: withAlpha('#ffffff', 0.48), align: 'center', spacing: 3, glow: color, glowBlur: 8 });
    label(ctx, 'NIGHT CITY', cx, h - 62, { size: 24, fill: withAlpha('#ffffff', 0.9), align: 'center', spacing: 5, glow: color, glowBlur: 12 });
    label(ctx, '霓虹长明', cx, h - 32, { size: 16, font: FONT_CN, fill: color, align: 'center', spacing: 7, glow: color, glowBlur: 10 });
    label(ctx, 'HOLO // SECTOR 08 · 88.4', cx, h - 14, { size: 10, fill: withAlpha(color, 0.55), align: 'center', spacing: 2.2 });
    cornerMarks(ctx, w, h, withAlpha(color, 0.5), 16, 16, 1.8);
  }
  // a few condensation sparkles near the frame; the background stays transparent
  rainWash(ctx, w, h, rng, { streaks: 0, drops: 12, alpha: 0.12, color: '#d8f4ff', edge: 0.2 });
  ctx.restore();
}

function drawGlyphTile(ctx, w, h, pal, rng, colorA, colorB) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, colorA);
  g.addColorStop(0.55, colorA);
  g.addColorStop(1, colorB);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // fine diagonal brushing and panel seams under the artwork
  ctx.save();
  ctx.globalAlpha = 0.055;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1;
  for (let i = -h; i < w + h; i += 16) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + h, h);
    ctx.stroke();
  }
  ctx.restore();
  panelSeams(ctx, w, h, { vertical: [1 / 3, 2 / 3], horizontal: [0.5], dark: 'rgba(3,7,18,0.14)', light: 'rgba(255,255,255,0.14)' });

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
  ctx.strokeStyle = withAlpha('#ffffff', 0.5);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.84, 0);
  ctx.lineTo(w, h * 0.16);
  ctx.stroke();

  // glyph
  const glyph = rng.pick(SINGLE_GLYPHS);
  ctx.save();
  ctx.font = `900 ${w * 0.62}px ${FONT_CN}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(3,8,20,0.94)';
  ctx.shadowColor = 'rgba(255,255,255,0.35)';
  ctx.shadowBlur = 12;
  ctx.fillText(glyph, w * 0.5, h * 0.48);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = withAlpha('#ffffff', 0.22);
  ctx.lineWidth = 2;
  ctx.strokeText(glyph, w * 0.5, h * 0.48);
  ctx.restore();

  label(ctx, `0${rng.int(1, 9)}`, 20, 26, { size: 18, fill: withAlpha('#041022', 0.86), spacing: 2 });
  label(ctx, 'CITY', w - 20, 26, { size: 16, fill: withAlpha('#041022', 0.82), align: 'right', spacing: 2.6 });
  label(ctx, 'SECTOR 08', 20, h - 22, { size: 16, fill: withAlpha('#f8fdff', 0.92), spacing: 2.6 });
  label(ctx, '永夜', w - 20, h - 22, { size: 18, font: FONT_CN, fill: withAlpha('#ffffff', 0.95), align: 'right', spacing: 3 });
  label(ctx, 'TILE 0824 / REV.B', w * 0.5, h - 22, { size: 9.5, fill: withAlpha('#f8fdff', 0.62), align: 'center', spacing: 1.8 });
  // border
  ctx.strokeStyle = withAlpha('#ffffff', 0.42);
  ctx.lineWidth = 3;
  ctx.strokeRect(7, 7, w - 14, h - 14);
  decoratePanel(ctx, w, h, rng, {
    sheen: 0.05,
    rain: 0.13,
    rainStreaks: 12,
    rainDrops: 12,
    scan: 0.022,
    dust: 42,
    bevelInset: 13,
    bevelRadius: 0,
    bevelLight: 'rgba(255,255,255,0.45)',
    bevelDark: 'rgba(3,7,18,0.4)',
    bevelWidth: 2,
    microText: 'SN 0824 / 08',
    microY: 26,
    microSize: 9,
    microColor: 'rgba(4,16,34,0.72)',
    tears: 1,
    tearColors: ['#ffffff', colorA],
  });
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
  // opposite chamfer highlight so the seam reads as a recessed joint
  ctx.fillStyle = 'rgba(170,215,255,0.075)';
  for (let i = 1; i <= cells; i++) {
    const p = i * step - 3.4;
    ctx.fillRect(p, 0, 1.2, size);
    ctx.fillRect(0, p, size, 1.2);
  }
  // small chips and worn notches along the joints
  for (let i = 0; i < 30; i++) {
    const alongX = rng.chance(0.5);
    const seam = rng.int(0, cells) * step;
    const pos = rng.range(0, size);
    ctx.fillStyle = rng.chance(0.55) ? 'rgba(0,0,0,0.34)' : 'rgba(170,212,250,0.14)';
    if (alongX) {
      ctx.fillRect(pos, seam + rng.range(-3, 3), rng.range(2, 8), rng.range(1, 2.2));
    } else {
      ctx.fillRect(seam + rng.range(-3, 3), pos, rng.range(1, 2.2), rng.range(2, 8));
    }
  }

  // hairline cracks, each kept inside a single slab so the tiling stays continuous
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const cellX = rng.int(0, cells - 1);
    const cellY = rng.int(0, cells - 1);
    const minX = cellX * step + 9;
    const maxX = (cellX + 1) * step - 9;
    const minY = cellY * step + 10;
    const maxY = (cellY + 1) * step - 9;
    let x = rng.range(minX, maxX);
    let y = minY;
    const pts = [[x, y]];
    const segs = rng.int(3, 5);
    for (let k = 0; k < segs; k++) {
      x += rng.range(-24, 24);
      y += rng.range(14, 32);
      x = Math.max(minX, Math.min(maxX, x));
      y = Math.max(minY, Math.min(maxY, y));
      pts.push([x, y]);
    }
    const strokeCrack = (offset, color, lw) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.beginPath();
      pts.forEach(([px, py], idx) => {
        if (idx === 0) ctx.moveTo(px + offset, py + offset);
        else ctx.lineTo(px + offset, py + offset);
      });
      ctx.stroke();
    };
    strokeCrack(0.8, 'rgba(0,0,0,0.5)', 1.5);
    strokeCrack(-0.6, 'rgba(160,205,245,0.14)', 0.8);
    // short side branch from the middle of the crack
    const [bx, by] = pts[Math.floor(pts.length / 2)];
    ctx.strokeStyle = 'rgba(0,0,0,0.32)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(Math.max(minX, Math.min(maxX, bx + rng.range(-18, 18))), Math.max(minY, Math.min(maxY, by + rng.range(8, 20))));
    ctx.stroke();
  }
  ctx.restore();

  // tactile guidance patch (raised dots) in one slab
  ctx.save();
  const tcx = step * 1 + 26;
  const tcy = step * 3 + 26;
  ctx.fillStyle = 'rgba(74,112,148,0.11)';
  rr(ctx, tcx - 8, tcy - 8, 96, 96, 8);
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,205,245,0.12)';
  ctx.lineWidth = 1.4;
  rr(ctx, tcx - 8, tcy - 8, 96, 96, 8);
  ctx.stroke();
  for (let gy = 0; gy < 5; gy++) {
    for (let gx = 0; gx < 5; gx++) {
      const dx = tcx + gx * 18;
      const dy = tcy + gy * 18;
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.arc(dx + 1.4, dy + 1.8, 5.4, 0, Math.PI * 2);
      ctx.fill();
      const dg = ctx.createRadialGradient(dx - 1.6, dy - 2, 0.5, dx, dy, 5.6);
      dg.addColorStop(0, 'rgba(190,225,255,0.34)');
      dg.addColorStop(0.5, 'rgba(60,95,130,0.52)');
      dg.addColorStop(1, 'rgba(8,14,24,0.45)');
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.arc(dx, dy, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(190,228,255,0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(dx, dy, 5, Math.PI * 1.05, Math.PI * 1.65);
      ctx.stroke();
    }
  }
  ctx.restore();

  // recessed drain grate
  ctx.save();
  const gx0 = 398;
  const gy0 = 178;
  const gw = 64;
  const gh = 34;
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(gx0 + gw / 2, gy0 + gh + 5, gw * 0.55, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  const fg = ctx.createLinearGradient(gx0, gy0, gx0, gy0 + gh);
  fg.addColorStop(0, '#283c52');
  fg.addColorStop(1, '#0b1420');
  ctx.fillStyle = fg;
  rr(ctx, gx0, gy0, gw, gh, 4);
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,205,245,0.36)';
  ctx.lineWidth = 1.6;
  rr(ctx, gx0, gy0, gw, gh, 4);
  ctx.stroke();
  ctx.fillStyle = 'rgba(2,5,10,0.86)';
  for (let i = 0; i < 6; i++) ctx.fillRect(gx0 + 8 + i * 8.6, gy0 + 7, 4.2, gh - 14);
  ctx.fillStyle = 'rgba(150,195,235,0.18)';
  for (let i = 0; i < 6; i++) ctx.fillRect(gx0 + 12.6 + i * 8.6, gy0 + 8, 0.9, gh - 16);
  ctx.fillStyle = 'rgba(110,160,205,0.2)';
  ctx.fillRect(gx0 + 5, gy0 + gh / 2 - 0.6, gw - 10, 1.2);
  screwDot(ctx, gx0 + 6, gy0 + 6, 1.8, 'rgba(170,208,240,0.6)');
  screwDot(ctx, gx0 + gw - 6, gy0 + 6, 1.8, 'rgba(170,208,240,0.6)');
  screwDot(ctx, gx0 + 6, gy0 + gh - 6, 1.8, 'rgba(170,208,240,0.6)');
  screwDot(ctx, gx0 + gw - 6, gy0 + gh - 6, 1.8, 'rgba(170,208,240,0.6)');
  ctx.fillStyle = 'rgba(80,170,220,0.14)';
  ctx.fillRect(gx0 + 9, gy0 + gh - 8, 12, 2);
  ctx.restore();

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

  // shallow puddles with neon reflections and a thin wet rim
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 6; i++) {
    const cellX = rng.int(0, cells - 1);
    const cellY = rng.int(0, cells - 1);
    const rx = rng.range(26, 52);
    const ry = rng.range(15, 28);
    const px = cellX * step + rng.range(rx + 10, step - rx - 10);
    const py = cellY * step + rng.range(ry + 10, step - ry - 10);
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(1, ry / rx);
    const pg = ctx.createRadialGradient(-rx * 0.24, -rx * 0.2, 2, 0, 0, rx);
    pg.addColorStop(0, 'rgba(95,175,225,0.24)');
    pg.addColorStop(0.55, 'rgba(55,110,170,0.12)');
    pg.addColorStop(1, 'rgba(55,110,170,0)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(180,230,255,0.2)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(px, py, rx * 0.86, ry * 0.86, 0, Math.PI * 1.05, Math.PI * 1.66);
    ctx.stroke();
    const refl = ctx.createLinearGradient(0, py - ry, 0, py + ry);
    refl.addColorStop(0, 'rgba(0,0,0,0)');
    refl.addColorStop(0.5, rng.pick(['rgba(90,220,255,0.14)', 'rgba(255,90,205,0.1)', 'rgba(140,120,255,0.1)']));
    refl.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = refl;
    ctx.fillRect(px - rx * 0.4, py - ry, rx * 0.8, ry * 2);
  }
  // rain ripples in the standing water
  for (let i = 0; i < 9; i++) {
    const cellX = rng.int(0, cells - 1);
    const cellY = rng.int(0, cells - 1);
    const rx = rng.range(16, 44);
    const px = cellX * step + rng.range(rx + 8, step - rx - 8);
    const py = cellY * step + rng.range(12, step - 12);
    for (let k = 0; k < 3; k++) {
      ctx.strokeStyle = `rgba(170,225,255,${0.13 - k * 0.035})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(px, py, 4 + k * 5.5, 2 + k * 2.6, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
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

  // wall panel seams and weather staining in the visible margins
  ctx.save();
  for (let x = 20; x < w; x += 256) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(x, 0, 2, h);
    ctx.fillStyle = 'rgba(140,185,255,0.055)';
    ctx.fillRect(x + 2, 0, 1, h);
  }
  for (let i = 0; i < 30; i++) {
    const sx = rng.range(0, w);
    const sy = rng.range(0, h * 0.58);
    const len = rng.range(30, 150);
    const g = ctx.createLinearGradient(0, sy, 0, sy + len);
    g.addColorStop(0, 'rgba(2,5,10,0.3)');
    g.addColorStop(1, 'rgba(2,5,10,0)');
    ctx.fillStyle = g;
    ctx.fillRect(sx, sy, rng.range(1, 3), len);
  }
  ctx.restore();

  // slim neon strips mounted on the side columns
  ctx.save();
  for (const [sx, color, y0, len] of [
    [17, pal.a, 132, 232],
    [w - 17, pal.b, 216, 184],
  ]) {
    ctx.strokeStyle = withAlpha(color, 0.5);
    ctx.lineWidth = 3;
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.moveTo(sx, y0);
    ctx.lineTo(sx, y0 + len);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(3,7,14,0.7)';
    for (let cy = y0 + 18; cy < y0 + len; cy += 42) ctx.fillRect(sx - 4, cy, 8, 3);
  }
  ctx.restore();

  // window viewport
  const vx = 40;
  const vy = 104;
  const vw = w - 80;
  const vh = 344;
  const isWarm = seed % 3 === 0;

  // interior behind the glass
  ctx.save();
  ctx.beginPath();
  ctx.rect(vx, vy, vw, vh);
  ctx.clip();

  const interior = ctx.createLinearGradient(0, vy, 0, vy + vh);
  interior.addColorStop(0, isWarm ? '#ffd08a' : withAlpha(pal.a, 0.92));
  interior.addColorStop(0.32, isWarm ? '#ff9957' : withAlpha(pal.b, 0.55));
  interior.addColorStop(0.7, isWarm ? '#552759' : '#17305c');
  interior.addColorStop(1, '#090c1e');
  ctx.fillStyle = interior;
  ctx.fillRect(vx, vy, vw, vh);

  // interior depth: ceiling falloff, floor weight
  const depth = ctx.createLinearGradient(0, vy, 0, vy + vh);
  depth.addColorStop(0, 'rgba(3,7,16,0.4)');
  depth.addColorStop(0.2, 'rgba(3,7,16,0)');
  depth.addColorStop(0.78, 'rgba(3,7,16,0)');
  depth.addColorStop(1, 'rgba(2,5,12,0.56)');
  ctx.fillStyle = depth;
  ctx.fillRect(vx, vy, vw, vh);

  // implied back wall and room perspective
  ctx.save();
  ctx.strokeStyle = 'rgba(3,8,18,0.34)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(vx, vy + 12);
  ctx.lineTo(vx + vw * 0.1, vy + vh * 0.23);
  ctx.lineTo(vx + vw * 0.1, vy + vh * 0.77);
  ctx.lineTo(vx, vy + vh - 10);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(vx + vw, vy + 12);
  ctx.lineTo(vx + vw * 0.9, vy + vh * 0.23);
  ctx.lineTo(vx + vw * 0.9, vy + vh * 0.77);
  ctx.lineTo(vx + vw, vy + vh - 10);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(140,190,245,0.09)';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(vx + vw * 0.1, vy + vh * 0.23, vw * 0.8, vh * 0.54);
  ctx.restore();

  // back shelves / displays
  const rows = 4;
  for (let r = 0; r < rows; r++) {
    const sy = vy + 70 + r * 68;
    const sb = ctx.createLinearGradient(0, sy, 0, sy + 7);
    sb.addColorStop(0, 'rgba(2,6,16,0.42)');
    sb.addColorStop(0.55, 'rgba(2,6,16,0.64)');
    sb.addColorStop(1, 'rgba(1,4,11,0.8)');
    ctx.fillStyle = sb;
    ctx.fillRect(vx, sy, vw, 7);
    ctx.fillStyle = withAlpha(pal.a, 0.14);
    ctx.fillRect(vx, sy, vw, 1);
    for (let x = vx + 14; x < vx + vw - 20; x += rng.range(18, 38)) {
      const pw = rng.range(8, 20);
      const bh = rng.range(18, 50);
      const col = rng.pick([pal.a, pal.b, '#ffffff', pal.d, pal.c]);
      if (rng.chance(0.7)) {
        ctx.fillStyle = withAlpha(col, rng.range(0.5, 1));
        ctx.fillRect(x, sy - bh, pw, bh);
        // shrink-wrap highlight and label band
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.fillRect(x + 1, sy - bh + 1.5, Math.max(1, pw * 0.22), bh - 3);
        ctx.fillStyle = 'rgba(4,9,18,0.42)';
        ctx.fillRect(x + 1.5, sy - bh * rng.range(0.55, 0.7), pw - 3, Math.max(2, bh * 0.12));
      } else {
        ctx.fillStyle = 'rgba(4,9,18,0.7)';
        ctx.fillRect(x, sy - bh * 0.45, pw, bh * 0.45);
      }
      // price tag on the shelf front
      if (rng.chance(0.38)) {
        ctx.fillStyle = 'rgba(240,250,255,0.82)';
        ctx.fillRect(x, sy + 1.2, rng.range(7, 11), 4.4);
        ctx.fillStyle = 'rgba(5,11,22,0.72)';
        ctx.fillRect(x + 1.2, sy + 2.6, rng.range(3, 6), 1.2);
      }
    }
    // shelf supports
    for (let i = 0; i < 5; i++) {
      const sx = vx + (i + 0.1) * (vw / 5);
      ctx.fillStyle = 'rgba(3,7,16,0.65)';
      ctx.fillRect(sx, sy, 4, 12);
      ctx.fillStyle = 'rgba(160,210,255,0.13)';
      ctx.fillRect(sx, sy, 1, 12);
    }
  }

  // vertical interior panels
  for (let i = 0; i < 5; i++) {
    const x = vx + (i + 0.5) * (vw / 5);
    ctx.fillStyle = 'rgba(3,7,16,0.42)';
    ctx.fillRect(x - 3, vy, 6, vh);
    ctx.fillStyle = 'rgba(160,210,255,0.1)';
    ctx.fillRect(x + 3, vy, 1, vh);
  }

  // pendant lights with a little warm spill
  for (let i = 0; i < 4; i++) {
    const lx = vx + vw * ((i + 0.5) / 4) + rng.range(-26, 26);
    const drop = rng.range(16, 44);
    const ly = vy + drop;
    ctx.strokeStyle = 'rgba(2,5,11,0.6)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(lx, vy);
    ctx.lineTo(lx, ly);
    ctx.stroke();
    ctx.fillStyle = 'rgba(4,8,16,0.8)';
    ctx.beginPath();
    ctx.moveTo(lx - 16, ly + 10);
    ctx.lineTo(lx - 5, ly);
    ctx.lineTo(lx + 5, ly);
    ctx.lineTo(lx + 16, ly + 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = isWarm ? 'rgba(255,236,190,0.9)' : withAlpha(pal.a, 0.9);
    ctx.beginPath();
    ctx.arc(lx, ly + 13, 3.4, 0, Math.PI * 2);
    ctx.fill();
    const glow = ctx.createRadialGradient(lx, ly + 16, 2, lx, ly + 16, 76);
    glow.addColorStop(0, isWarm ? 'rgba(255,210,140,0.32)' : withAlpha(pal.a, 0.26));
    glow.addColorStop(0.5, isWarm ? 'rgba(255,160,80,0.11)' : withAlpha(pal.b, 0.1));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lx - 80, ly, 160, 170);
  }

  // small neon accents inside the window
  ctx.save();
  ctx.shadowColor = pal.a;
  ctx.shadowBlur = 16;
  ctx.fillStyle = withAlpha(pal.a, 0.7);
  ctx.fillRect(vx + 8, vy + 24, 4, vh * 0.26);
  ctx.shadowColor = pal.b;
  ctx.fillStyle = withAlpha(pal.b, 0.65);
  ctx.fillRect(vx + vw - 12, vy + vh * 0.55, 4, vh * 0.24);
  ctx.shadowBlur = 12;
  ctx.fillRect(vx + vw * 0.38, vy + 16, vw * 0.24, 2);
  ctx.restore();

  // wet footprints on the shop floor, leading toward the door
  for (let i = 0; i < 10; i++) {
    const t = i / 9;
    const fx = vx + vw * (0.3 + t * 0.36) + (i % 2 ? -7 : 7);
    const fy = vy + vh - 18 - (i % 2) * 9 - Math.sin(t * 7) * 5;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(0.32 + (i % 2 ? 0.2 : -0.1));
    ctx.globalAlpha = 0.26;
    ctx.fillStyle = 'rgba(2,6,12,0.9)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(9, 2.6, 4.4, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.18;
    ctx.strokeStyle = withAlpha(pal.a, 0.75);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(-1, -1, 7, 2.6, 0, Math.PI * 1.05, Math.PI * 1.9);
    ctx.stroke();
    ctx.restore();
  }

  // silhouettes / figures inside
  for (let i = 0; i < 2; i++) {
    const sx = vx + rng.range(0.18, 0.82) * vw;
    const sh = rng.range(150, 205);
    const feetY = vy + vh - 6 - i * 4;
    const headY = feetY - sh;
    ctx.fillStyle = 'rgba(2,5,12,0.74)';
    ctx.fillRect(sx - 11, feetY - sh * 0.3, 8, sh * 0.3);
    ctx.fillRect(sx + 4, feetY - sh * 0.3, 8, sh * 0.3);
    ctx.beginPath();
    ctx.ellipse(sx, headY + sh * 0.52, 24, sh * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(sx, headY + sh * 0.25, 27, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(sx + 18, headY + sh * 0.32, 7, sh * 0.34);
    ctx.beginPath();
    ctx.arc(sx, headY + sh * 0.14, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = withAlpha(pal.a, 0.18);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(sx, headY + sh * 0.14, 15, Math.PI * 1.1, Math.PI * 1.6);
    ctx.stroke();
  }

  // posters taped to the glass
  for (const p of [
    { x: vx + 56, y: vy + 78, w: 76, h: 106, title: 'SALE', glyph: '折', price: '¥08' },
    { x: vx + vw - 190, y: vy + 84, w: 66, h: 94, title: 'NEW', glyph: '光', price: '¥12' },
  ]) {
    ctx.save();
    ctx.fillStyle = 'rgba(2,5,11,0.45)';
    ctx.fillRect(p.x + 4, p.y + 5, p.w, p.h);
    const pg = ctx.createLinearGradient(p.x, p.y, p.x + p.w, p.y + p.h);
    pg.addColorStop(0, '#091728');
    pg.addColorStop(1, '#0e2038');
    ctx.fillStyle = pg;
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.strokeStyle = withAlpha(pal.a, 0.7);
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x + 0.5, p.y + 0.5, p.w - 1, p.h - 1);
    label(ctx, p.title, p.x + p.w / 2, p.y + 16, { size: 14, fill: pal.a, align: 'center', font: FONT_DISPLAY, weight: 700, spacing: 2 });
    label(ctx, p.glyph, p.x + p.w / 2, p.y + p.h * 0.5, { size: 46, font: FONT_CN, weight: 700, fill: withAlpha('#ffffff', 0.82), align: 'center', glow: pal.b, glowBlur: 8 });
    ctx.fillStyle = withAlpha(pal.b, 0.75);
    ctx.fillRect(p.x + 10, p.y + p.h - 26, p.w - 20, 1.5);
    label(ctx, p.price, p.x + p.w / 2, p.y + p.h - 12, { size: 14, fill: '#f2fcff', align: 'center', spacing: 2 });
    ctx.fillStyle = 'rgba(210,235,255,0.24)';
    ctx.fillRect(p.x + p.w * 0.2, p.y - 4, p.w * 0.22, 9);
    ctx.fillRect(p.x + p.w * 0.62, p.y - 4, p.w * 0.22, 9);
    ctx.restore();
  }

  // coloured neon spill reflected in the glass
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const [rx, rw, c, a] of [
    [vx + vw * 0.52, vw * 0.035, pal.a, 0.14],
    [vx + vw * 0.705, vw * 0.02, pal.b, 0.1],
    [vx + vw * 0.9, vw * 0.03, pal.d, 0.08],
  ]) {
    const g = ctx.createLinearGradient(rx, vy, rx, vy + vh);
    g.addColorStop(0, withAlpha(c, a));
    g.addColorStop(0.55, withAlpha(c, a * 0.35));
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(rx, vy, rw, vh);
  }
  ctx.restore();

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

  // extra narrow glints near the top-right
  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(vx + vw * 0.66, vy);
  ctx.lineTo(vx + vw * 0.7, vy);
  ctx.lineTo(vx + vw * 0.58, vy + vh);
  ctx.lineTo(vx + vw * 0.54, vy + vh);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // rain and condensation on the glass
  ctx.save();
  ctx.translate(vx, vy);
  rainWash(ctx, vw, vh, rng, { streaks: 16, drops: 36, alpha: 0.16, color: '#d6f2ff', edge: 0.12 });
  ctx.restore();

  // grime gathering at the bottom corners of the window
  for (const gcx of [vx, vx + vw]) {
    const gg = ctx.createRadialGradient(gcx, vy + vh, 0, gcx, vy + vh, vw * 0.18);
    gg.addColorStop(0, 'rgba(2,5,12,0.34)');
    gg.addColorStop(1, 'rgba(2,5,12,0)');
    ctx.fillStyle = gg;
    ctx.fillRect(vx, vy + vh - vh * 0.4, vw, vh * 0.4);
  }
  ctx.fillStyle = 'rgba(2,5,12,0.14)';
  ctx.fillRect(vx, vy + vh - 8, vw, 8);

  ctx.restore();

  // frame
  ctx.strokeStyle = '#0c1426';
  ctx.lineWidth = 16;
  ctx.strokeRect(vx, vy, vw, vh);
  ctx.strokeStyle = withAlpha(pal.a, 0.55);
  ctx.lineWidth = 2;
  ctx.strokeRect(vx - 7, vy - 7, vw + 14, vh + 14);
  // bevel highlight and shadow on the frame
  ctx.save();
  ctx.strokeStyle = 'rgba(190,225,255,0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(vx + vw + 8, vy - 8);
  ctx.lineTo(vx - 8, vy - 8);
  ctx.lineTo(vx - 8, vy + vh + 8);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.moveTo(vx - 8, vy + vh + 8);
  ctx.lineTo(vx + vw + 8, vy + vh + 8);
  ctx.lineTo(vx + vw + 8, vy - 8);
  ctx.stroke();
  ctx.restore();
  for (const sx of [vx + 34, vx + vw * 0.5, vx + vw - 34]) screwDot(ctx, sx, vy - 2, 2.4, 'rgba(170,208,240,0.55)');
  for (const sy of [vy + vh * 0.33, vy + vh * 0.66]) {
    screwDot(ctx, vx - 2, sy, 2.2, 'rgba(170,208,240,0.5)');
    screwDot(ctx, vx + vw + 2, sy, 2.2, 'rgba(170,208,240,0.5)');
  }

  // header band
  const head = ctx.createLinearGradient(0, 0, w, 0);
  head.addColorStop(0, '#040813');
  head.addColorStop(0.55, '#08142c');
  head.addColorStop(1, withAlpha(pal.c, 0.35));
  ctx.fillStyle = head;
  ctx.fillRect(0, 0, w, 92);
  panelSeams(ctx, w, 92, { vertical: [0.34, 0.67], dark: 'rgba(0,0,0,0.24)', light: 'rgba(255,255,255,0.05)' });
  const headerGloss = ctx.createLinearGradient(0, 0, 0, 92);
  headerGloss.addColorStop(0, 'rgba(255,255,255,0.06)');
  headerGloss.addColorStop(0.35, 'rgba(255,255,255,0)');
  headerGloss.addColorStop(1, 'rgba(0,0,0,0.2)');
  ctx.fillStyle = headerGloss;
  ctx.fillRect(0, 0, w, 92);
  label(ctx, name, 38, 47, { size: 46, font: FONT_CN, weight: 700, fill: '#f4fcff', spacing: 3, glow: pal.a, glowBlur: 16 });
  label(ctx, en, w - 38, 33, { size: 23, font: FONT_DISPLAY, weight: 700, fill: pal.a, align: 'right', spacing: 3.4 });
  label(ctx, 'OPEN · 24H', w - 38, 65, { size: 16, fill: withAlpha('#f0fbff', 0.7), align: 'right', spacing: 2.6 });
  ctx.fillStyle = pal.b;
  ctx.fillRect(0, 90, w, 3);
  ctx.fillStyle = withAlpha('#ffffff', 0.25);
  ctx.fillRect(0, 90, w, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(0, 93, w, 1.5);
  label(ctx, 'EST. 2088 · SECTOR 08 · NIGHT SHIFT', w * 0.5, 14, { size: 9.5, fill: 'rgba(220,242,255,0.42)', align: 'center', spacing: 2 });
  for (const [sx, sy] of [
    [20, 16],
    [w - 20, 16],
    [20, 76],
    [w - 20, 76],
  ]) {
    screwDot(ctx, sx, sy, 3, 'rgba(170,208,240,0.6)');
  }
  ctx.save();
  ctx.shadowColor = pal.a;
  ctx.shadowBlur = 10;
  ctx.fillStyle = pal.a;
  ctx.beginPath();
  ctx.arc(w - 34, 14, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // door + frame center-right
  const dx = w * 0.61;
  const dw = 116;
  const doorTop = vy + 34;
  const doorH = vh - 34;
  ctx.save();
  ctx.fillStyle = 'rgba(2,5,12,0.74)';
  ctx.fillRect(dx, doorTop, dw, doorH);
  ctx.strokeStyle = '#0b1322';
  ctx.lineWidth = 7;
  ctx.strokeRect(dx + 3.5, doorTop + 3.5, dw - 7, doorH - 7);
  ctx.strokeStyle = withAlpha('#a9e6ff', 0.55);
  ctx.lineWidth = 2.5;
  ctx.strokeRect(dx + 5, doorTop + 5, dw - 10, doorH - 10);
  const dgx = dx + 14;
  const dgy = doorTop + 14;
  const dgw = dw - 28;
  const dgh = vh * 0.35;
  const doorGlass = ctx.createLinearGradient(dgx, dgy, dgx + dgw, dgy + dgh);
  doorGlass.addColorStop(0, withAlpha(pal.a, 0.55));
  doorGlass.addColorStop(0.55, withAlpha(pal.b, 0.26));
  doorGlass.addColorStop(1, 'rgba(5,10,22,0.62)');
  ctx.fillStyle = doorGlass;
  ctx.fillRect(dgx, dgy, dgw, dgh);
  ctx.save();
  ctx.beginPath();
  ctx.rect(dgx, dgy, dgw, dgh);
  ctx.clip();
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(dgx + dgw * 0.12, dgy);
  ctx.lineTo(dgx + dgw * 0.34, dgy);
  ctx.lineTo(dgx - dgw * 0.2, dgy + dgh);
  ctx.lineTo(dgx - dgw * 0.42, dgy + dgh);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(dgx + dgw * 0.62, dgy);
  ctx.lineTo(dgx + dgw * 0.7, dgy);
  ctx.lineTo(dgx + dgw * 0.28, dgy + dgh);
  ctx.lineTo(dgx + dgw * 0.2, dgy + dgh);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  label(ctx, 'OPEN', dgx + dgw * 0.5, dgy + dgh * 0.5, { size: 15, font: FONT_DISPLAY, weight: 700, fill: 'rgba(255,255,255,0.62)', align: 'center', spacing: 3, glow: pal.a, glowBlur: 8 });
  const kickY = doorTop + doorH - 48;
  const kick = ctx.createLinearGradient(0, kickY, 0, kickY + 28);
  kick.addColorStop(0, '#23374e');
  kick.addColorStop(0.45, '#0d1929');
  kick.addColorStop(1, '#050b15');
  ctx.fillStyle = kick;
  ctx.fillRect(dx + 12, kickY, dw - 24, 28);
  ctx.strokeStyle = 'rgba(180,220,255,0.25)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(dx + 12, kickY, dw - 24, 28);
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(dx + 18, kickY + 10, dw - 36, 1.4);
  ctx.fillRect(dx + 18, kickY + 18, dw - 36, 1.4);
  screwDot(ctx, dx + 18, kickY + 5, 1.8, 'rgba(170,208,240,0.5)');
  screwDot(ctx, dx + dw - 18, kickY + 5, 1.8, 'rgba(170,208,240,0.5)');
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(dx + 14, doorTop + doorH - 10, dw - 28, 1.5);
  ctx.fillStyle = 'rgba(2,5,11,0.55)';
  ctx.fillRect(dx + dw * 0.78 - 2.5, vy + vh * 0.54 - 2.5, 10, 29);
  ctx.fillStyle = '#f5fcff';
  ctx.fillRect(dx + dw * 0.78, vy + vh * 0.54, 5, 24);
  ctx.fillStyle = 'rgba(160,220,255,0.8)';
  ctx.fillRect(dx + dw * 0.78, vy + vh * 0.54, 1.5, 24);
  label(ctx, 'PUSH', dx + 20, doorTop + doorH * 0.56, { size: 10, fill: 'rgba(200,235,255,0.55)', spacing: 2 });
  label(ctx, 'D-07', dx + dw - 18, doorTop + 22, { size: 9, fill: 'rgba(200,235,255,0.45)', align: 'right', spacing: 1.6 });
  ctx.restore();

  // bottom sill / counter
  ctx.fillStyle = '#040915';
  ctx.fillRect(0, vy + vh, w, h - vy - vh);
  ctx.fillStyle = 'rgba(120,170,230,0.05)';
  ctx.fillRect(0, vy + vh, w, 1);
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = `rgba(2,5,10,${rng.range(0.08, 0.24)})`;
    ctx.fillRect(rng.range(0, w), vy + vh + 2, rng.range(1, 2.4), rng.range(18, 55));
  }
  // metal window ledge and threshold
  const ledgeY = vy + vh;
  const ledgeH = 14;
  const ledge = ctx.createLinearGradient(0, ledgeY, 0, ledgeY + ledgeH);
  ledge.addColorStop(0, '#1b2c43');
  ledge.addColorStop(0.45, '#0c1626');
  ledge.addColorStop(1, '#040a13');
  ctx.fillStyle = ledge;
  ctx.fillRect(vx - 8, ledgeY, vw + 16, ledgeH);
  ctx.fillStyle = 'rgba(170,215,255,0.25)';
  ctx.fillRect(vx - 8, ledgeY, vw + 16, 1.4);
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(vx - 8, ledgeY + ledgeH, vw + 16, 3);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(vx - 8, ledgeY + 7, vw + 16, 1);
  for (let sx = vx + 24; sx < vx + vw; sx += 96) screwDot(ctx, sx, ledgeY + 5.2, 1.6, 'rgba(170,208,240,0.5)');
  // ribbed doormat beneath the door
  ctx.save();
  const matX = dx - 12;
  const matY = ledgeY + ledgeH + 4;
  const matW = dw + 24;
  const matH = 38;
  ctx.fillStyle = 'rgba(2,6,12,0.55)';
  rr(ctx, matX, matY, matW, matH, 5);
  ctx.fill();
  ctx.strokeStyle = withAlpha(pal.a, 0.18);
  ctx.lineWidth = 1.4;
  rr(ctx, matX, matY, matW, matH, 5);
  ctx.stroke();
  ctx.fillStyle = 'rgba(130,180,235,0.09)';
  for (let mx = matX + 8; mx < matX + matW - 6; mx += 8) ctx.fillRect(mx, matY + 4, 2, matH - 8);
  ctx.restore();
  // puddle sheen on the base beside the mat
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const pud = ctx.createRadialGradient(matX - 40, matY + 18, 2, matX - 40, matY + 18, 58);
  pud.addColorStop(0, withAlpha(pal.a, 0.14));
  pud.addColorStop(0.6, withAlpha(pal.b, 0.06));
  pud.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = pud;
  ctx.beginPath();
  ctx.ellipse(matX - 40, matY + 18, 58, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  label(ctx, `NO.${String(seed).padStart(2, '0')} — SECTOR 08`, 38, h - 28, { size: 14, fill: withAlpha('#d4f2ff', 0.46), spacing: 2.4 });
  label(ctx, '雨夜照常营业', w - 38, h - 28, { size: 15, font: FONT_CN, fill: withAlpha(pal.a, 0.8), align: 'right', spacing: 4 });
  label(ctx, 'EST. 2088 · OPEN ALL NIGHT · UNIT 08', 38, h - 12, { size: 9.5, fill: withAlpha('#d4f2ff', 0.3), spacing: 2 });
  label(ctx, 'NIGHT DISTRICT / 24H', w - 38, h - 12, { size: 9.5, fill: withAlpha('#d4f2ff', 0.3), align: 'right', spacing: 2 });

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

  // corrugated box-panel ribs
  ctx.save();
  for (let x = 0; x < w; x += 18) {
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(x, 0, 2, h);
    ctx.fillStyle = 'rgba(160,210,255,0.06)';
    ctx.fillRect(x + 2, 0, 1.2, h);
    ctx.fillStyle = 'rgba(255,255,255,0.025)';
    ctx.fillRect(x + 8, 0, 4, h);
  }
  ctx.restore();
  panelSeams(ctx, w, h, { vertical: [0.25, 0.5, 0.75], horizontal: [0.24, 0.9], dark: 'rgba(0,0,0,0.2)', light: 'rgba(255,255,255,0.05)' });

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
  ctx.strokeStyle = 'rgba(190,230,255,0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(15, h - 15);
  ctx.lineTo(15, 15);
  ctx.lineTo(w - 15, 15);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.42)';
  ctx.beginPath();
  ctx.moveTo(w - 15, 15);
  ctx.lineTo(w - 15, h - 15);
  ctx.lineTo(15, h - 15);
  ctx.stroke();

  if (side === 'rear') {
    // top brand strip
    ctx.fillStyle = '#061725';
    ctx.fillRect(28, 28, w - 56, 94);
    ctx.fillStyle = 'rgba(170,225,255,0.18)';
    ctx.fillRect(28, 28, w - 56, 2);
    ctx.strokeStyle = 'rgba(120,215,255,0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(28.5, 28.5, w - 57, 93);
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
    ctx.save();
    ctx.clip();
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = '#02101c';
    ctx.beginPath();
    ctx.moveTo(64, 300);
    ctx.lineTo(110, 300);
    ctx.lineTo(50, 440);
    ctx.lineTo(4, 440);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = '#e8ffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(30, 302);
    ctx.lineTo(208, 302);
    ctx.lineTo(149, 438);
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    // pink warning panel
    ctx.fillStyle = '#ff3fc8';
    rr(ctx, 238, 168, 228, 112, 8);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(243, 171, 218, 2.4);
    ctx.strokeStyle = 'rgba(24,6,32,0.42)';
    ctx.lineWidth = 2;
    rr(ctx, 246, 176, 212, 96, 5);
    ctx.stroke();
    for (const [sx, sy] of [
      [251, 181],
      [453, 181],
      [251, 267],
      [453, 267],
    ]) {
      screwDot(ctx, sx, sy, 2.2, 'rgba(255,255,255,0.55)');
    }
    label(ctx, '雨夜专送', 352, 205, { size: 36, weight: 700, font: FONT_CN, fill: '#12051a', align: 'center', spacing: 3 });
    label(ctx, 'RAIN OR SHINE', 352, 250, { size: 18, weight: 700, font: FONT_MONO, fill: '#12051a', align: 'center', spacing: 2.4 });

    // dark code bar
    ctx.fillStyle = '#030a14';
    ctx.fillRect(238, 296, 228, 70);
    ctx.fillStyle = 'rgba(120,215,255,0.2)';
    ctx.fillRect(238, 296, 228, 1.6);
    ctx.strokeStyle = 'rgba(120,215,255,0.25)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(238.5, 296.5, 227, 69);
    label(ctx, '24H / SECTOR 08', 256, 331, { size: 20, fill: '#eaf9ff', spacing: 2 });
    label(ctx, 'TRACK 88-0824-01 · NODE 08', 256, 354, { size: 10, fill: 'rgba(200,235,255,0.45)', spacing: 1.4 });

    // barcode
    ctx.fillStyle = '#effbff';
    ctx.fillRect(238, 384, 228, 56);
    ctx.fillStyle = '#06101e';
    ctx.fillRect(248, 388, 190, 2);
    ctx.fillRect(248, 434, 190, 2);
    let bx = 248;
    while (bx < 454) {
      const bw = rng.range(2, 6);
      ctx.fillRect(bx, 392, bw, 40);
      bx += bw + rng.range(2, 5);
    }
    label(ctx, 'NR 0824 · 08 · 24 · 01', 352, 451, { size: 9, fill: 'rgba(214,245,255,0.42)', align: 'center', spacing: 1.6 });

    // shipping label in the empty left bay
    ctx.save();
    const lx = 40;
    const ly = 154;
    const lw = 126;
    const lh = 82;
    ctx.fillStyle = 'rgba(2,6,12,0.34)';
    ctx.fillRect(lx + 3, ly + 4, lw, lh);
    const sheet = ctx.createLinearGradient(lx, ly, lx + lw, ly + lh);
    sheet.addColorStop(0, '#e9f7ff');
    sheet.addColorStop(1, '#b6d9ea');
    ctx.fillStyle = sheet;
    ctx.fillRect(lx, ly, lw, lh);
    ctx.strokeStyle = 'rgba(6,16,30,0.5)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(lx + 0.5, ly + 0.5, lw - 1, lh - 1);
    ctx.fillStyle = '#06101e';
    ctx.fillRect(lx + 7, ly + 7, lw - 14, 2.4);
    label(ctx, 'NEON EXPRESS', lx + 7, ly + 21, { size: 11, weight: 700, fill: '#06101e', spacing: 1.5 });
    label(ctx, 'SECTOR 08 / RAIN', lx + 7, ly + 36, { size: 8.5, fill: 'rgba(6,16,30,0.78)', spacing: 1.1 });
    label(ctx, 'AWB 0824-08-01', lx + 7, ly + 50, { size: 8.5, fill: 'rgba(6,16,30,0.78)', spacing: 1.1 });
    // mini matrix code
    for (let yy = 0; yy < 9; yy++) {
      for (let xx = 0; xx < 9; xx++) {
        if (rng.chance(0.48)) {
          ctx.fillRect(lx + lw - 34 + xx * 2.6, ly + 15 + yy * 2.6, 2.2, 2.2);
        }
      }
    }
    // price / route strip
    ctx.fillStyle = '#06101e';
    let lb = lx + 7;
    while (lb < lx + lw - 54) {
      const lwBar = rng.range(1, 2.8);
      ctx.fillRect(lb, ly + 62, lwBar, 12);
      lb += lwBar + rng.range(1.4, 3.2);
    }
    label(ctx, '24H', lx + lw - 26, ly + 70, { size: 11, weight: 700, font: FONT_DISPLAY, fill: '#06101e', align: 'right', spacing: 1.4 });
    ctx.fillStyle = 'rgba(210,235,255,0.32)';
    ctx.fillRect(lx + lw - 40, ly + 9, 12, 4);
    ctx.restore();

    // packing tape bridging the top bay
    ctx.save();
    const tape = ctx.createLinearGradient(0, 130, 0, 148);
    tape.addColorStop(0, 'rgba(226,238,222,0.2)');
    tape.addColorStop(0.5, 'rgba(255,255,255,0.32)');
    tape.addColorStop(1, 'rgba(226,238,222,0.16)');
    ctx.fillStyle = tape;
    ctx.beginPath();
    ctx.moveTo(30, 131);
    ctx.lineTo(230, 132);
    ctx.lineTo(228, 147);
    ctx.lineTo(28, 146);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(48, 133);
    ctx.lineTo(52, 146);
    ctx.moveTo(146, 133);
    ctx.lineTo(150, 146);
    ctx.stroke();
    ctx.restore();

    // reflective strip under the barcode
    ctx.save();
    const refl = ctx.createLinearGradient(238, 0, 466, 0);
    refl.addColorStop(0, 'rgba(180,235,255,0.5)');
    refl.addColorStop(0.33, 'rgba(235,250,255,0.2)');
    refl.addColorStop(0.66, 'rgba(180,235,255,0.5)');
    refl.addColorStop(1, 'rgba(235,250,255,0.2)');
    ctx.fillStyle = refl;
    ctx.fillRect(238, 457, 228, 8);
    ctx.fillStyle = 'rgba(3,10,18,0.55)';
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.moveTo(238 + i * 20, 465);
      ctx.lineTo(248 + i * 20, 457);
      ctx.lineTo(252 + i * 20, 457);
      ctx.lineTo(242 + i * 20, 465);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    label(ctx, 'SCAN · DELIVER · DISAPPEAR', 256, 474, { size: 13, fill: 'rgba(214,245,255,0.56)', spacing: 1.8 });
  } else {
    ctx.fillStyle = '#ff3fc8';
    ctx.fillRect(28, 28, 30, h - 56);
    ctx.fillStyle = '#2fe7ff';
    ctx.fillRect(w - 58, 28, 30, h - 56);
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(28, 28, 30, 2);
    ctx.fillRect(w - 58, 28, 30, 2);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(55, 28, 3, h - 56);
    ctx.fillRect(w - 31, 28, 3, h - 56);
    label(ctx, 'AWB 0824-08-01 · NIGHT RUN', 108, 50, { size: 10, fill: 'rgba(214,245,255,0.45)', spacing: 1.6 });
    label(ctx, 'N//01', w - 86, 50, { size: 10, fill: 'rgba(214,245,255,0.35)', align: 'right', spacing: 1.6 });
    label(ctx, 'N//', 108, 172, { size: 148, weight: 800, font: FONT_DISPLAY, fill: '#f5fcff', spacing: 4, glow: '#2fe7ff', glowBlur: 18 });
    label(ctx, '01', 108, 318, { size: 148, weight: 800, font: FONT_DISPLAY, fill: '#35e9ff', spacing: 4, glow: '#ff3fc8', glowBlur: 16 });
    label(ctx, 'NEON EXPRESS', 108, 414, { size: 30, font: FONT_MONO, fill: '#e8f9ff', spacing: 3 });
    label(ctx, 'KEEP THE CITY MOVING', 108, 456, { size: 17, font: FONT_MONO, fill: 'rgba(215,244,255,0.6)', spacing: 2 });
    hazardStrip(ctx, 108, 72, 300, 28, '#ffd35a', '#06101d', 16);
    // reflective strip at the base
    ctx.save();
    const refl = ctx.createLinearGradient(108, 0, 420, 0);
    refl.addColorStop(0, 'rgba(180,235,255,0.5)');
    refl.addColorStop(0.33, 'rgba(235,250,255,0.24)');
    refl.addColorStop(0.66, 'rgba(180,235,255,0.5)');
    refl.addColorStop(1, 'rgba(235,250,255,0.24)');
    ctx.fillStyle = refl;
    ctx.fillRect(108, 472, 312, 8);
    ctx.fillStyle = 'rgba(3,10,18,0.55)';
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      ctx.moveTo(108 + i * 20, 480);
      ctx.lineTo(118 + i * 20, 472);
      ctx.lineTo(122 + i * 20, 472);
      ctx.lineTo(112 + i * 20, 480);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    label(ctx, 'AWB 0824-08-01 · 24H · SECTOR 08', 108, 488, { size: 9, fill: 'rgba(214,245,255,0.4)', spacing: 1.4 });
    // a wide strip of packing tape along the right side
    ctx.save();
    const tape = ctx.createLinearGradient(392, 0, 414, 0);
    tape.addColorStop(0, 'rgba(226,238,222,0.14)');
    tape.addColorStop(0.5, 'rgba(255,255,255,0.26)');
    tape.addColorStop(1, 'rgba(226,238,222,0.12)');
    ctx.fillStyle = tape;
    ctx.beginPath();
    ctx.moveTo(394, 148);
    ctx.lineTo(412, 150);
    ctx.lineTo(410, 356);
    ctx.lineTo(392, 354);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(398, 152);
    ctx.lineTo(399, 354);
    ctx.moveTo(406, 154);
    ctx.lineTo(405, 354);
    ctx.stroke();
    ctx.restore();
  }

  // pressed metal corner guards
  ctx.save();
  for (const [cx, cy, sx, sy] of [
    [15, 15, 1, 1],
    [w - 15, 15, -1, 1],
    [15, h - 15, 1, -1],
    [w - 15, h - 15, -1, -1],
  ]) {
    const cg = ctx.createLinearGradient(cx, cy, cx + sx * 44, cy + sy * 44);
    cg.addColorStop(0, 'rgba(170,220,255,0.32)');
    cg.addColorStop(0.5, 'rgba(80,120,160,0.18)');
    cg.addColorStop(1, 'rgba(20,40,64,0.46)');
    ctx.strokeStyle = cg;
    ctx.lineWidth = 7;
    ctx.lineCap = 'square';
    ctx.beginPath();
    ctx.moveTo(cx + sx * 42, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + sy * 42);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(210,240,255,0.25)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx + sx * 38, cy + sy * 3.2);
    ctx.lineTo(cx + sx * 3.2, cy + sy * 3.2);
    ctx.lineTo(cx + sx * 3.2, cy + sy * 38);
    ctx.stroke();
    screwDot(ctx, cx + sx * 24, cy + sy * 9, 2, 'rgba(170,208,240,0.5)');
    screwDot(ctx, cx + sx * 9, cy + sy * 24, 2, 'rgba(170,208,240,0.5)');
  }
  ctx.restore();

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
  for (const [rx, ry] of [
    [w / 2, 14],
    [w / 2, h - 14],
    [14, h / 2],
    [w - 14, h / 2],
  ]) {
    screwDot(ctx, rx, ry, 2.2, 'rgba(170,208,240,0.5)');
  }

  // handling wear and scuffs
  ctx.save();
  for (let i = 0; i < 26; i++) {
    ctx.strokeStyle = rng.chance(0.55) ? `rgba(210,235,255,${rng.range(0.035, 0.1)})` : `rgba(0,0,0,${rng.range(0.08, 0.22)})`;
    ctx.lineWidth = rng.range(0.6, 1.5);
    const sx = rng.range(18, w - 18);
    const sy = rng.range(18, h - 18);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + rng.range(-28, 28), sy + rng.range(-3, 3));
    ctx.stroke();
  }
  ctx.restore();

  rainWash(ctx, w, h, rng, { streaks: 12, drops: 14, alpha: 0.11, color: '#cdeeff', edge: 0.25 });
  dustSpeckle(ctx, w, h, rng, { count: 40, alpha: 0.08 });

  return canvasTexture(canvas);
}

export function createPlateTexture() {
  const w = 384;
  const h = 192;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rng = createRng(8204);
  ctx.fillStyle = '#0a1324';
  ctx.fillRect(0, 0, w, h);
  // brushed metal and weather grime
  ctx.save();
  for (let i = 0; i < 46; i++) {
    ctx.fillStyle = `rgba(180,220,255,${rng.range(0.012, 0.045)})`;
    ctx.fillRect(rng.range(0, w), rng.range(0, h), rng.range(14, 80), rng.range(0.6, 1.6));
  }
  for (let i = 0; i < 9; i++) {
    const gx = rng.range(18, w - 18);
    const gy = rng.range(20, h * 0.7);
    const gl = rng.range(14, 52);
    const g = ctx.createLinearGradient(0, gy, 0, gy + gl);
    g.addColorStop(0, 'rgba(2,5,10,0.28)');
    g.addColorStop(1, 'rgba(2,5,10,0)');
    ctx.fillStyle = g;
    ctx.fillRect(gx, gy, rng.range(1, 2.4), gl);
  }
  ctx.restore();
  // inner recessed panel line and faint diagnostic stripes
  ctx.strokeStyle = 'rgba(140,205,255,0.2)';
  ctx.lineWidth = 1.5;
  rr(ctx, 20, 20, w - 40, h - 40, 6);
  ctx.stroke();
  ctx.fillStyle = 'rgba(110,200,255,0.05)';
  ctx.fillRect(22, 78, w - 44, 1.2);
  ctx.fillRect(22, 154, w - 44, 1.2);
  // outer reflective border
  ctx.strokeStyle = '#e8f7ff';
  ctx.lineWidth = 8;
  ctx.strokeRect(9, 9, w - 18, h - 18);
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(13, h - 13);
  ctx.lineTo(13, 13);
  ctx.lineTo(w - 13, 13);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.moveTo(w - 13, 13);
  ctx.lineTo(w - 13, h - 13);
  ctx.lineTo(13, h - 13);
  ctx.stroke();
  ctx.restore();
  label(ctx, '新港 · 2088', w / 2, 36, { size: 26, font: FONT_CN, weight: 700, fill: '#effbff', align: 'center', spacing: 4 });
  label(ctx, 'NR·0824', w / 2, 116, { size: 96, font: FONT_DISPLAY, weight: 800, fill: '#f7fdff', align: 'center', spacing: 1 });
  label(ctx, 'NEO RAIN DELIVERY', w / 2, 168, { size: 18, font: FONT_MONO, fill: '#6cecff', align: 'center', spacing: 2.8 });
  // embossed corner bolts
  for (const [sx, sy] of [
    [26, 26],
    [w - 26, 26],
    [26, h - 26],
    [w - 26, h - 26],
  ]) {
    screwDot(ctx, sx, sy, 3.2, 'rgba(190,225,255,0.6)');
  }
  // micro registration copy around the header
  label(ctx, 'SECTOR 08', 40, 32, { size: 8, fill: 'rgba(190,230,255,0.45)', spacing: 1.2 });
  label(ctx, 'NEO RAIN', w - 40, 32, { size: 8, fill: 'rgba(190,230,255,0.45)', align: 'right', spacing: 1.2 });
  // acrylic glare, rain and dust
  acrylicSheen(ctx, w, h, { alpha: 0.055, bands: 2, start: 0.08, gap: 0.46, span: 0.13, lean: 0.16 });
  rainWash(ctx, w, h, rng, { streaks: 8, drops: 12, alpha: 0.12, color: '#d6f2ff', edge: 0.2 });
  dustSpeckle(ctx, w, h, rng, { count: 30, alpha: 0.08 });
  // a few fine scratches
  ctx.save();
  for (let i = 0; i < 12; i++) {
    ctx.strokeStyle = `rgba(200,230,255,${rng.range(0.05, 0.14)})`;
    ctx.lineWidth = 0.8;
    const sx = rng.range(20, w - 20);
    const sy = rng.range(20, h - 20);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + rng.range(-24, 24), sy + rng.range(-2, 2));
    ctx.stroke();
  }
  ctx.restore();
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
  ctx.save();
  for (let i = 0; i < 38; i++) {
    ctx.fillStyle = `rgba(180,220,255,${rng.range(0.012, 0.045)})`;
    ctx.fillRect(rng.range(0, w), rng.range(0, h), rng.range(8, 42), rng.range(0.6, 1.6));
  }
  ctx.restore();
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
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(14, 14, w - 28, 2.4);
  ctx.fillStyle = 'rgba(3,10,20,0.28)';
  ctx.fillRect(14, 68, w - 28, 4);
  ctx.strokeStyle = 'rgba(4,14,26,0.45)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(14, 14, w - 28, 58);
  ctx.save();
  ctx.shadowColor = pal.a;
  ctx.shadowBlur = 12;
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillRect(18, 22, 1.8, 42);
  ctx.fillRect(w - 20, 22, 1.8, 42);
  ctx.restore();
  label(ctx, 'COLD DRINKS', w / 2, 44, { size: 25, weight: 700, font: FONT_DISPLAY, fill: pal.ink, align: 'center', spacing: 2.4 });
  label(ctx, 'AQUA·88 / CHILLED', w / 2, 23, { size: 7.5, fill: withAlpha('#03101c', 0.7), align: 'center', spacing: 1.8 });
  screwDot(ctx, 22, 22, 1.8, 'rgba(255,255,255,0.45)');
  screwDot(ctx, w - 22, 22, 1.8, 'rgba(255,255,255,0.45)');
  screwDot(ctx, 22, 64, 1.8, 'rgba(255,255,255,0.4)');
  screwDot(ctx, w - 22, 64, 1.8, 'rgba(255,255,255,0.4)');

  // ventilation slots between header and glass
  ctx.save();
  for (const vx0 of [26, 180]) {
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = 'rgba(2,6,12,0.58)';
      ctx.fillRect(vx0, 75 + i * 4, 50, 2);
      ctx.fillStyle = 'rgba(160,210,250,0.16)';
      ctx.fillRect(vx0, 77 + i * 4, 50, 0.8);
    }
  }
  ctx.restore();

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
      ctx.fillStyle = 'rgba(255,255,255,0.24)';
      ctx.fillRect(x + 2, y + 1.5, bw - 4, 1.2);
    }
    // shelf front lip with miniature price tickets
    ctx.fillStyle = 'rgba(170,220,255,0.18)';
    ctx.fillRect(gx, sy + shelfH, gw, 1);
    for (let px = gx + 10; px < gx + gw - 18; px += rng.range(34, 58)) {
      ctx.fillStyle = 'rgba(244,251,255,0.8)';
      ctx.fillRect(px, sy + shelfH + 1.2, 10, 4);
      ctx.fillStyle = 'rgba(5,11,22,0.7)';
      ctx.fillRect(px + 1.5, sy + shelfH + 2.6, 5.4, 1);
    }
    // vertical shelf dividers
    for (let i = 1; i < 4; i++) {
      const dx0 = gx + i * (gw / 4);
      ctx.fillStyle = 'rgba(3,8,18,0.32)';
      ctx.fillRect(dx0, sy, 1.5, shelfH + 5);
      ctx.fillStyle = 'rgba(170,220,255,0.09)';
      ctx.fillRect(dx0 + 1.5, sy, 0.8, shelfH + 5);
    }
  }

  // condensation droplets on the inside of the glass
  ctx.save();
  ctx.beginPath();
  ctx.rect(gx, gy, gw, gh);
  ctx.clip();
  for (let i = 0; i < 34; i++) {
    const dx0 = rng.range(gx + 6, gx + gw - 6);
    const dy0 = rng.range(gy + 6, gy + gh - 10);
    const dr = rng.range(1, 2.7);
    const dg = ctx.createRadialGradient(dx0 - dr * 0.3, dy0 - dr * 0.35, 0, dx0, dy0, dr);
    dg.addColorStop(0, 'rgba(255,255,255,0.55)');
    dg.addColorStop(0.45, 'rgba(190,235,255,0.24)');
    dg.addColorStop(1, 'rgba(190,235,255,0)');
    ctx.fillStyle = dg;
    ctx.beginPath();
    ctx.arc(dx0, dy0, dr, 0, Math.PI * 2);
    ctx.fill();
    if (rng.chance(0.24)) {
      const sg = ctx.createLinearGradient(dx0, dy0, dx0, dy0 + dr * 7);
      sg.addColorStop(0, 'rgba(210,245,255,0.22)');
      sg.addColorStop(1, 'rgba(210,245,255,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(dx0 - 0.6, dy0, 1.2, dr * 7);
    }
  }
  ctx.restore();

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
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(gx + gw * 0.72, gy + 6, 2.4, gh - 12);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(gx + gw * 0.18, gy + 6, 1.2, gh - 12);
  ctx.restore();
  ctx.strokeStyle = 'rgba(170,220,255,0.22)';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(gx + 5, gy + 5, gw - 10, gh - 10);
  ctx.fillStyle = 'rgba(210,245,255,0.16)';
  ctx.fillRect(gx + 6, gy + gh - 6, gw - 12, 1);

  // keypad / dispenser
  const kx = 18;
  const ky = 368;
  const kw = w - 36;
  const kh = 58;
  const kpanel = ctx.createLinearGradient(0, ky, 0, ky + kh);
  kpanel.addColorStop(0, '#0a1627');
  kpanel.addColorStop(0.5, '#07111f');
  kpanel.addColorStop(1, '#030912');
  ctx.fillStyle = kpanel;
  ctx.fillRect(kx, ky, kw, kh);
  ctx.strokeStyle = 'rgba(150,220,255,0.18)';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(kx + 0.5, ky + 0.5, kw - 1, kh - 1);
  ctx.fillStyle = withAlpha(pal.a, 0.5);
  ctx.fillRect(kx + 2, ky + 2, kw - 4, 1.4);
  ctx.fillStyle = pal.a;
  rr(ctx, 30, 380, 48, 30, 4);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  rr(ctx, 32, 382, 44, 4, 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(3,10,20,0.35)';
  ctx.fillRect(34, 390, 40, 1);
  ctx.fillRect(34, 394, 28, 1);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  for (let i = 0; i < 3; i++) ctx.fillRect(36 + i * 10, 399, 6, 4);
  ctx.strokeStyle = 'rgba(255,255,255,0.3)';
  ctx.lineWidth = 1;
  rr(ctx, 30.5, 380.5, 47, 29, 4);
  ctx.stroke();
  ctx.fillStyle = pal.b;
  rr(ctx, 88, 380, 26, 30, 4);
  ctx.fill();
  ctx.fillStyle = 'rgba(2,6,12,0.8)';
  ctx.fillRect(97, 384, 8, 22);
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(98, 385, 1.5, 20);
  // card reader
  ctx.fillStyle = '#02060d';
  rr(ctx, 118, 376, 34, 16, 3);
  ctx.fill();
  ctx.fillStyle = 'rgba(190,240,255,0.7)';
  ctx.fillRect(122, 386, 26, 2);
  ctx.fillStyle = 'rgba(120,255,190,0.8)';
  ctx.beginPath();
  ctx.arc(147, 380, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,220,255,0.32)';
  ctx.lineWidth = 1;
  rr(ctx, 118.5, 376.5, 33, 15, 3);
  ctx.stroke();
  // coin slot
  ctx.fillStyle = '#02060d';
  ctx.fillRect(158, 376, 12, 16);
  ctx.strokeStyle = 'rgba(160,220,255,0.3)';
  ctx.strokeRect(158.5, 376.5, 11, 15);
  ctx.fillStyle = 'rgba(2,5,10,0.9)';
  ctx.fillRect(162.5, 378.5, 3, 7);
  ctx.fillStyle = 'rgba(190,230,255,0.35)';
  ctx.fillRect(163.5, 378.5, 1, 7);
  // selector buttons
  for (let i = 0; i < 4; i++) {
    const bx = 121 + i * 13;
    ctx.fillStyle = i === 0 ? pal.a : i === 3 ? pal.b : 'rgba(40,62,90,0.9)';
    rr(ctx, bx, 401, 9, 10, 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(bx + 1, 402, 7, 1.5);
    ctx.strokeStyle = 'rgba(160,210,255,0.25)';
    ctx.lineWidth = 0.8;
    rr(ctx, bx + 0.4, 401.4, 8.2, 9.2, 2);
    ctx.stroke();
  }
  label(ctx, 'CARD · COIN · SELECT', 143, 420, { size: 6.4, fill: 'rgba(200,235,255,0.55)', align: 'center', spacing: 1 });
  label(ctx, '24H', w - 30, 397, { size: 28, weight: 700, font: FONT_DISPLAY, fill: '#f7fdff', align: 'right', spacing: 2 });
  screwDot(ctx, 23, 373, 1.7, 'rgba(170,208,240,0.45)');
  screwDot(ctx, w - 23, 373, 1.7, 'rgba(170,208,240,0.45)');
  label(ctx, '雨夜补给站', w / 2, h - 14, { size: 14, font: FONT_CN, fill: 'rgba(218,246,255,0.65)', align: 'center', spacing: 3 });

  // outer bezel bevel and corner bolts
  bevelRect(ctx, 7, 7, w - 14, h - 14, 7, { light: 'rgba(180,225,255,0.28)', dark: 'rgba(0,0,0,0.4)', lineWidth: 2 });
  for (const [sx, sy] of [
    [11, 11],
    [w - 11, 11],
    [11, h - 11],
    [w - 11, h - 11],
  ]) {
    screwDot(ctx, sx, sy, 2.2, 'rgba(170,208,240,0.55)');
  }
  // small scuffs around the base
  ctx.save();
  for (let i = 0; i < 10; i++) {
    ctx.strokeStyle = `rgba(190,225,255,${rng.range(0.05, 0.14)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    const sx = rng.range(10, w - 10);
    const sy = h - rng.range(8, 36);
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + rng.range(4, 20), sy + rng.range(-2, 2));
    ctx.stroke();
  }
  ctx.restore();

  return canvasTexture(canvas);
}

export function createStreetSignTexture() {
  const w = 1024;
  const h = 300;
  const rng = createRng(8824);
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  rr(ctx, 10, 10, w - 20, h - 20, 20);
  ctx.fillStyle = '#05142a';
  ctx.fill();
  panelSeams(ctx, w, h, { vertical: [0.25, 0.5, 0.75], dark: 'rgba(0,0,0,0.2)', light: 'rgba(255,255,255,0.045)', inset: 24 });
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
  // raised inner lip highlight
  ctx.strokeStyle = 'rgba(190,235,255,0.18)';
  ctx.lineWidth = 1.4;
  rr(ctx, 30, 30, w - 60, h - 60, 11);
  ctx.stroke();

  // faint route trace with waypoint markers along the lower band
  ctx.save();
  ctx.strokeStyle = 'rgba(120,231,255,0.28)';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 11]);
  ctx.beginPath();
  ctx.moveTo(72, 210);
  ctx.lineTo(790, 210);
  ctx.stroke();
  ctx.setLineDash([]);
  for (const [nx, nlabel] of [
    [150, 'N1'],
    [312, 'N2'],
    [474, 'N3'],
    [636, 'N4'],
    [772, '08'],
  ]) {
    ctx.fillStyle = '#05142a';
    ctx.beginPath();
    ctx.arc(nx, 210, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,231,255,0.75)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(nx, 210, 6.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(191,238,255,0.55)';
    ctx.beginPath();
    ctx.arc(nx, 210, 2.2, 0, Math.PI * 2);
    ctx.fill();
    label(ctx, nlabel, nx, 193, { size: 10, fill: 'rgba(191,238,255,0.55)', align: 'center', spacing: 1.4 });
  }
  ctx.restore();

  label(ctx, 'ROUTE 08 · NEW HARBOR / CENTRAL', w * 0.5, 46, { size: 12, fill: 'rgba(191,238,255,0.5)', align: 'center', spacing: 2 });
  label(ctx, 'GRID 19-24', w - 70, 46, { size: 11, fill: 'rgba(191,238,255,0.38)', align: 'right', spacing: 1.6 });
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
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(64, 226, w - 128, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(64, 230, w - 128, 1.2);
  label(ctx, 'RAIN CITY EXPRESSWAY  /  KEEP CLEAR  /  24H', 70, 258, { size: 20, fill: '#bfeeff', spacing: 3 });
  label(ctx, '雨夜路滑 · 慢行', w - 70, 258, { size: 20, font: FONT_CN, fill: '#ffd77c', align: 'right', spacing: 4 });
  // chamfered mounting bolts
  for (const [sx, sy] of [
    [34, 34],
    [w - 34, 34],
    [34, h - 34],
    [w - 34, h - 34],
    [w * 0.5, 34],
    [34, h * 0.5],
    [w - 34, h * 0.5],
  ]) {
    screwDot(ctx, sx, sy, 3, 'rgba(170,215,250,0.65)');
  }
  // acrylic glare, rain and dust
  acrylicSheen(ctx, w, h, { alpha: 0.05, bands: 2, start: 0.07, gap: 0.45, span: 0.1, lean: 0.06 });
  rainWash(ctx, w, h, rng, { streaks: 14, drops: 18, alpha: 0.14, color: '#bfe8ff', edge: 0.2 });
  dustSpeckle(ctx, w, h, rng, { count: 64, alpha: 0.08 });

  return canvasTexture(canvas);
}

export function createHoloLabelTexture(text = 'HOLO-WHALE // 00', sub = 'PROJECTION STABLE') {
  const w = 512;
  const h = 176;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  // main bracket frame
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
  // doubled inner accent
  ctx.strokeStyle = 'rgba(90,235,255,0.26)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(17, 28);
  ctx.lineTo(162, 28);
  ctx.lineTo(178, 44);
  ctx.lineTo(178, 132);
  ctx.lineTo(162, 148);
  ctx.lineTo(17, 148);
  ctx.stroke();

  // dashed frame extension and right-side locating brackets
  ctx.save();
  ctx.strokeStyle = 'rgba(90,235,255,0.28)';
  ctx.lineWidth = 1.4;
  ctx.setLineDash([7, 10]);
  ctx.beginPath();
  ctx.moveTo(198, 20);
  ctx.lineTo(498, 20);
  ctx.moveTo(198, 156);
  ctx.lineTo(498, 156);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(90,235,255,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(484, 20);
  ctx.lineTo(500, 20);
  ctx.lineTo(500, 36);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(484, 156);
  ctx.lineTo(500, 156);
  ctx.lineTo(500, 140);
  ctx.stroke();
  ctx.restore();

  // sparse scan lines and a sweep across the telemetry area only
  ctx.save();
  for (let y = 28; y < 150; y += 6) {
    ctx.globalAlpha = 0.055;
    ctx.fillStyle = '#59ebff';
    ctx.fillRect(200, y, 298, 1);
  }
  ctx.globalAlpha = 1;
  const sweep = ctx.createLinearGradient(0, 48, 0, 72);
  sweep.addColorStop(0, 'rgba(90,235,255,0)');
  sweep.addColorStop(0.5, 'rgba(90,235,255,0.1)');
  sweep.addColorStop(1, 'rgba(90,235,255,0)');
  ctx.fillStyle = sweep;
  ctx.fillRect(200, 48, 298, 24);
  ctx.restore();

  // locating / registration labels and telemetry read-outs
  label(ctx, 'SYS.08', 202, 34, { size: 9, fill: 'rgba(180,245,255,0.5)', spacing: 1.4 });
  label(ctx, 'LINK 98.2%', 498, 38, { size: 10, fill: 'rgba(180,245,255,0.62)', align: 'right', spacing: 1.4 });
  label(ctx, 'SYNC 0.04', 498, 54, { size: 9, fill: 'rgba(90,235,255,0.55)', align: 'right', spacing: 1.4 });
  label(ctx, 'SIG 88.4', 220, 104, { size: 10, fill: 'rgba(180,245,255,0.6)', spacing: 1.4 });
  label(ctx, 'CH 08', 463, 104, { size: 10, fill: 'rgba(90,235,255,0.55)', align: 'right', spacing: 1.4 });

  // target reticle
  ctx.save();
  ctx.strokeStyle = 'rgba(90,235,255,0.4)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(474, 80, 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(474, 63);
  ctx.lineTo(474, 97);
  ctx.moveTo(457, 80);
  ctx.lineTo(491, 80);
  ctx.stroke();
  ctx.fillStyle = 'rgba(180,245,255,0.7)';
  ctx.fillRect(472.5, 78.5, 3, 3);
  ctx.restore();

  label(ctx, text, 28, 66, { size: 24, fill: '#bff8ff', spacing: 2, glow: '#42e8ff', glowBlur: 10 });
  label(ctx, sub, 28, 108, { size: 15, fill: 'rgba(180,245,255,0.8)', spacing: 1.8 });
  label(ctx, '雨夜 08', 28, 138, { size: 15, font: FONT_CN, fill: '#59eaff', spacing: 3 });

  // data bars with baseline ticks
  ctx.fillStyle = 'rgba(90,235,255,0.8)';
  for (let i = 0; i < 14; i++) ctx.fillRect(220 + i * 18, 120, 9, 8 + (i % 4) * 4);
  ctx.fillStyle = 'rgba(90,235,255,0.35)';
  for (let i = 0; i < 14; i++) ctx.fillRect(220 + i * 18, 144, 9, 1.2);
  ctx.fillStyle = 'rgba(90,235,255,0.16)';
  ctx.fillRect(220, 112, 243, 1);

  // small alignment ticks at the left edge
  ctx.fillStyle = 'rgba(90,235,255,0.3)';
  for (let y = 44; y <= 140; y += 16) ctx.fillRect(20, y, 4, 1.2);

  return canvasTexture(canvas);
}

export { PALETTES, FONT_DISPLAY, FONT_CN, FONT_MONO, FONT_SERIF, withAlpha, makeCanvas, rr, canvasTexture };
