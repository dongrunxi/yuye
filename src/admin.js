import * as THREE from 'three';
import { ASSETS, CATEGORIES, getAssetById } from './assetLibrary.js';
import { createStudio } from './adminStudio.js';
import { updateSignMaterials, updaters } from './core.js';

const MAX_DISPLAY_DIMENSION = 2.64;
const DEFAULT_ASSET_ID = 'hologram-whale';
const STORAGE_KEY_PULLED_OUT = 'neon-rain-asset-lab-pulled-out';

const $ = (id) => document.getElementById(id);

const UI = {
  canvas: $('lab-canvas'),
  search: $('asset-search'),
  chips: $('filter-chips'),
  list: $('asset-list'),
  libraryCount: $('library-count'),
  headerCount: $('header-count'),
  libraryPanel: $('library-panel'),
  inspectorPanel: $('inspector-panel'),
  scrim: $('panel-scrim'),
  toggleLibrary: $('toggle-library'),
  toggleInspector: $('toggle-inspector'),
  btnExtract: $('btn-extract'),
  extractLabel: $('extract-label'),
  extractSub: $('extract-sub'),
  btnReset: $('btn-reset'),
  btnAutoRotate: $('btn-autorotate'),
  btnWire: $('btn-wire'),
  dockHint: $('dock-hint'),
  stageCaptionText: $('stage-caption-text'),
  stageBusy: $('stage-busy'),
  stageBusyText: $('stage-busy-text'),
  toast: $('lab-toast'),
  loading: $('lab-loading'),
  loadingStep: $('loading-step'),
  loadingPct: $('loading-pct'),
  error: $('lab-error'),
  errorText: $('lab-error-text'),
  inspName: $('insp-name'),
  inspEn: $('insp-en'),
  inspKicker: $('insp-kicker'),
  inspSwatch: $('insp-swatch'),
  inspBadges: $('insp-badges'),
  inspDesc: $('insp-desc'),
  inspSource: $('insp-source'),
  inspFactory: $('insp-factory'),
  inspId: $('insp-id'),
  inspNote: $('insp-note-text'),
  statTris: $('stat-tris'),
  statMeshes: $('stat-meshes'),
  statMats: $('stat-mats'),
  statExtra: $('stat-extra'),
  statSize: $('stat-size'),
  statScale: $('stat-scale'),
};

const state = {
  activeId: null,
  activeEntry: null,
  activeCache: null,
  category: 'all',
  query: '',
  pulledOut: readPreference(STORAGE_KEY_PULLED_OUT, false),
  wireframe: false,
  autoRotate: false,
  loading: false,
  pendingId: null,
  ready: false,
  drawer: null,
};

const cache = new Map();
let studio = null;
let toastTimer = 0;
let booted = false;
let clock = null;
let elapsed = 0;

/* ------------------------------------------------------------------ *
 *  Small utilities
 * ------------------------------------------------------------------ */

function readPreference(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return raw === '1';
  } catch {
    return fallback;
  }
}

function writePreference(key, value) {
  try {
    window.localStorage.setItem(key, value ? '1' : '0');
  } catch {
    /* file:// or privacy mode can deny storage – not important */
  }
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function fmtInt(value) {
  return Math.round(value).toLocaleString('en-US');
}

function fmtMeters(value) {
  if (value >= 100) return Math.round(value).toString();
  if (value >= 10) return value.toFixed(1).replace(/\.0$/, '');
  if (value >= 1) return value.toFixed(2).replace(/0$/, '').replace(/\.$/, '');
  return value.toFixed(2);
}

function fmtSize(size) {
  return `${fmtMeters(size.x)} × ${fmtMeters(size.y)} × ${fmtMeters(size.z)} m`;
}

function setLoading(pct, step) {
  if (UI.loadingPct) UI.loadingPct.textContent = String(pct).padStart(2, '0');
  if (UI.loadingStep) UI.loadingStep.textContent = step;
}

function showToast(message) {
  if (!UI.toast) return;
  UI.toast.textContent = message;
  UI.toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => UI.toast.classList.remove('is-visible'), 2800);
}

function showBusy(show, text = '') {
  if (!UI.stageBusy) return;
  UI.stageBusy.hidden = !show;
  if (show && UI.stageBusyText) UI.stageBusyText.textContent = text;
}

function showFatalError(error) {
  console.error('[asset-lab]', error);
  if (UI.error) {
    UI.error.hidden = false;
    if (UI.errorText) UI.errorText.textContent = error?.message
      ? `${error.message}`
      : '请使用支持 WebGL 2 的现代浏览器，并确认已开启硬件加速。';
  }
  document.body.classList.add('is-ready');
}

/* ------------------------------------------------------------------ *
 *  Bounds, stats, normalization
 * ------------------------------------------------------------------ */

function meshBounds(root) {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3();
  const tmp = new THREE.Box3();
  let found = false;
  root.traverse((obj) => {
    if (!obj.isMesh || obj.userData.noBounds) return;
    const geometry = obj.geometry;
    if (!geometry) return;
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    if (!geometry.boundingBox) return;
    tmp.copy(geometry.boundingBox).applyMatrix4(obj.matrixWorld);
    if (!Number.isFinite(tmp.min.x) || !Number.isFinite(tmp.max.x)) return;
    box.union(tmp);
    found = true;
  });
  if (!found) box.setFromObject(root);
  return box;
}

function inspectObject(root) {
  let meshes = 0;
  let triangles = 0;
  let lights = 0;
  let sprites = 0;
  let points = 0;
  let lines = 0;
  const materials = new Set();
  const textures = new Set();

  root.traverse((obj) => {
    if (obj.isLight) lights++;
    if (obj.isSprite) sprites++;
    if (obj.isPoints) points++;
    if (obj.isLine) lines++;
    if (!obj.isMesh) return;
    meshes++;
    const geometry = obj.geometry;
    if (geometry) {
      const indexCount = geometry.index ? geometry.index.count : geometry.attributes.position?.count ?? 0;
      triangles += Math.floor(indexCount / 3);
    }
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const mat of mats) {
      if (!mat) continue;
      materials.add(mat);
      for (const value of Object.values(mat)) {
        if (value && value.isTexture) textures.add(value);
      }
      if (mat.uniforms) {
        for (const uniform of Object.values(mat.uniforms)) {
          if (uniform && uniform.value && uniform.value.isTexture) textures.add(uniform.value);
        }
      }
    }
  });

  return { meshes, triangles, materials: materials.size, textures: textures.size, lights, sprites, points, lines };
}

function prepareRootForStage(root) {
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    if (obj.userData.noBounds) {
      obj.castShadow = false;
      obj.receiveShadow = false;
      return;
    }
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    const castable = mats.every((mat) => mat && !mat.transparent && !mat.isShaderMaterial);
    obj.castShadow = castable;
    obj.receiveShadow = castable;
  });
}

function normalizeAsset(root, entry) {
  // Source dimensions are measured before presentation rotations so the
  // inspector always reports the asset's real place in the main scene.
  const rawBox = meshBounds(root);
  const originalSize = rawBox.getSize(new THREE.Vector3());

  // Right-side buildings carry their signed facade on local -X and the main
  // tower carries one on -X plus +Z; a quarter turn presents those faces to
  // the studio camera instead of showing the blank back wall.
  if (entry.orientY) {
    root.rotation.y += entry.orientY;
    root.updateMatrixWorld(true);
  }

  // Long-in-depth objects (the maglev train, its guideway) read much better
  // when laid across the case instead of receding away from the camera.
  let layoutBox = meshBounds(root);
  let layoutSize = layoutBox.getSize(new THREE.Vector3());
  if (layoutSize.z > layoutSize.x * 1.35 && layoutSize.z > layoutSize.y * 1.25) {
    root.rotation.y += Math.PI / 2;
    root.updateMatrixWorld(true);
    layoutBox = meshBounds(root);
    layoutSize = layoutBox.getSize(new THREE.Vector3());
  }

  const maxDimension = Math.max(layoutSize.x, layoutSize.y, layoutSize.z);
  const scale = maxDimension > 0.0001 ? MAX_DISPLAY_DIMENSION / maxDimension : 1;

  root.scale.multiplyScalar(scale);
  root.updateMatrixWorld(true);
  let scaledBox = meshBounds(root);
  const center = scaledBox.getCenter(new THREE.Vector3());
  root.position.x -= center.x;
  root.position.z -= center.z;
  root.position.y -= scaledBox.min.y;
  root.updateMatrixWorld(true);
  scaledBox = meshBounds(root);
  const displaySize = scaledBox.getSize(new THREE.Vector3());

  return {
    originalSize: originalSize.clone(),
    displaySize: displaySize.clone(),
    scale,
    rawBox,
    scaledBox,
  };
}

function installRoot(root, entry) {
  prepareRootForStage(root);
  const fit = normalizeAsset(root, entry);
  studio.archive.add(root);
  return fit;
}

/* ------------------------------------------------------------------ *
 *  Asset loading / caching
 * ------------------------------------------------------------------ */

async function loadAsset(entry) {
  if (cache.has(entry.id)) return cache.get(entry.id);

  // Let the loading pill paint before a potentially heavy synchronous build.
  await nextFrame();

  const before = updaters.length;
  let root = null;
  try {
    root = entry.create();
  } finally {
    const ownUpdaters = updaters.splice(before);
    if (root) root.userData.ownUpdaters = ownUpdaters;
  }
  if (!root) throw new Error(`Factory for ${entry.id} returned nothing`);

  const stats = inspectObject(root);
  const fit = installRoot(root, entry);

  const record = {
    entry,
    root,
    stats,
    ownUpdaters: root.userData.ownUpdaters || [],
    originalSize: fit.originalSize,
    displaySize: fit.displaySize,
    scale: fit.scale,
  };
  cache.set(entry.id, record);
  return record;
}

/* ------------------------------------------------------------------ *
 *  UI construction
 * ------------------------------------------------------------------ */

function buildChips() {
  if (!UI.chips) return;
  const counts = new Map();
  for (const asset of ASSETS) counts.set(asset.category, (counts.get(asset.category) ?? 0) + 1);

  const all = document.createElement('button');
  all.type = 'button';
  all.className = 'chip is-active';
  all.dataset.category = 'all';
  all.innerHTML = `全部 <em>${ASSETS.length}</em>`;
  UI.chips.appendChild(all);

  for (const category of CATEGORIES) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.dataset.category = category.id;
    chip.innerHTML = `${escapeHtml(category.label)} <em>${counts.get(category.id) ?? 0}</em>`;
    chip.style.setProperty('--cat', category.color);
    UI.chips.appendChild(chip);
  }

  UI.chips.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip) return;
    state.category = chip.dataset.category;
    for (const node of UI.chips.querySelectorAll('.chip')) {
      node.classList.toggle('is-active', node === chip);
    }
    renderLibrary();
  });
}

function matchesQuery(asset, tokens) {
  if (!tokens.length) return true;
  const haystack = [
    asset.id,
    asset.name,
    asset.en,
    asset.categoryLabel,
    asset.description,
    asset.factory,
    asset.source,
    ...(asset.tags ?? []),
  ]
    .join(' ')
    .toLowerCase();
  return tokens.every((token) => haystack.includes(token));
}

function filterAssets() {
  const tokens = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return ASSETS.filter((asset) => {
    if (state.category !== 'all' && asset.category !== state.category) return false;
    return matchesQuery(asset, tokens);
  });
}

function assetCard(asset) {
  const active = asset.id === state.activeId;
  return `
    <button
      class="asset-card${active ? ' is-active' : ''}"
      type="button"
      data-id="${escapeHtml(asset.id)}"
      style="--cat:${asset.categoryColor}"
      aria-current="${active ? 'true' : 'false'}"
      title="${escapeHtml(asset.name)} · ${escapeHtml(asset.en)}"
    >
      <span class="asset-thumb" aria-hidden="true">${escapeHtml(asset.glyph)}</span>
      <span class="asset-copy">
        <b>${escapeHtml(asset.name)}</b>
        <small>${escapeHtml(asset.en)}</small>
      </span>
    </button>
  `;
}

function renderLibrary() {
  if (!UI.list) return;
  const filtered = filterAssets();
  let html = '';
  if (!filtered.length) {
    html = `<div class="asset-empty">没有找到匹配的物件。<br />试试“鲸鱼 / 灯牌 / 人物 / bike”等关键词。</div>`;
  } else {
    for (const category of CATEGORIES) {
      const groupAssets = filtered.filter((asset) => asset.category === category.id);
      if (!groupAssets.length) continue;
      html += `
        <section class="asset-group" aria-label="${escapeHtml(category.label)}">
          <div class="asset-group-head" style="--cat:${category.color}">
            <i></i><b>${escapeHtml(category.label)}</b><span>${escapeHtml(category.en)} · ${groupAssets.length}</span>
          </div>
          ${groupAssets.map(assetCard).join('')}
        </section>
      `;
    }
  }
  UI.list.innerHTML = html;

  if (UI.libraryCount) UI.libraryCount.textContent = String(ASSETS.length);
  if (UI.headerCount) UI.headerCount.textContent = `${ASSETS.length} OBJECTS`;

  // Keep the current card visible without yanking the list around on every click.
  const activeCard = UI.list.querySelector('.asset-card.is-active');
  if (activeCard && state.ready) {
    activeCard.scrollIntoView({ block: 'nearest' });
  }
}

function updateActiveCard() {
  if (!UI.list) return;
  for (const card of UI.list.querySelectorAll('.asset-card')) {
    const active = card.dataset.id === state.activeId;
    card.classList.toggle('is-active', active);
    card.setAttribute('aria-current', active ? 'true' : 'false');
    if (active) card.scrollIntoView({ block: 'center', behavior: state.ready ? 'smooth' : 'auto' });
  }
}

function updateBadges() {
  if (!UI.inspBadges) return;
  const entry = state.activeEntry;
  if (!entry) {
    UI.inspBadges.innerHTML = '';
    return;
  }
  const cached = state.activeCache;
  const hasLive =
    Boolean(entry.live || entry.animate) ||
    (entry.runUpdaters !== false && cached && cached.ownUpdaters.length > 0);
  const badges = [
    `<span class="badge">${escapeHtml(entry.categoryLabel)}</span>`,
    hasLive ? `<span class="badge is-live">实时动画</span>` : `<span class="badge">静态检查</span>`,
    `<span class="badge">共享工厂</span>`,
    `<span class="badge is-box">${state.pulledOut ? '已拎出' : '玻璃盒中'}</span>`,
  ];
  UI.inspBadges.innerHTML = badges.join('');
}

function updateInspector(entry, cached) {
  if (!entry || !cached) return;

  if (UI.inspectorPanel) UI.inspectorPanel.style.setProperty('--cat', entry.categoryColor);
  if (UI.inspKicker) UI.inspKicker.textContent = `SELECTED OBJECT · ${entry.categoryLabel}`;
  if (UI.inspName) UI.inspName.textContent = entry.name;
  if (UI.inspEn) UI.inspEn.textContent = entry.en;
  if (UI.inspDesc) UI.inspDesc.textContent = entry.description;
  if (UI.inspSource) UI.inspSource.textContent = entry.source;
  if (UI.inspFactory) UI.inspFactory.textContent = entry.factory;
  if (UI.inspId) UI.inspId.textContent = entry.id;
  if (UI.inspSwatch) UI.inspSwatch.style.background = entry.categoryColor;
  if (UI.inspSwatch) UI.inspSwatch.style.boxShadow = `0 0 18px ${entry.categoryColor}66`;

  UI.statTris.textContent = fmtInt(cached.stats.triangles);
  UI.statMeshes.textContent = fmtInt(cached.stats.meshes);
  UI.statMats.textContent = `${cached.stats.materials} / ${cached.stats.textures}`;
  UI.statExtra.textContent = `${cached.stats.lights} / ${cached.stats.sprites + cached.stats.points}`;
  UI.statSize.textContent = fmtSize(cached.originalSize);
  UI.statScale.textContent = `×${cached.scale >= 10 ? cached.scale.toFixed(1) : cached.scale.toFixed(2)}`;

  updateBadges();
  updateDockState();
}

function updateDockState() {
  const entry = state.activeEntry;
  if (UI.btnExtract) {
    UI.btnExtract.classList.toggle('is-open', state.pulledOut);
    UI.btnExtract.setAttribute('aria-pressed', String(state.pulledOut));
    UI.btnExtract.disabled = !state.ready || !entry;
  }
  if (UI.extractLabel) UI.extractLabel.textContent = state.pulledOut ? '放回玻璃盒' : '拎出物件';
  if (UI.extractSub) {
    UI.extractSub.textContent = state.pulledOut ? 'RETURN TO THE GLASS CASE' : 'TAKE OUT OF THE GLASS CASE';
  }
  if (UI.btnAutoRotate) UI.btnAutoRotate.setAttribute('aria-pressed', String(state.autoRotate));
  if (UI.btnWire) UI.btnWire.setAttribute('aria-pressed', String(state.wireframe));

  if (UI.dockHint) {
    UI.dockHint.textContent = state.pulledOut ? '已拎出玻璃盒 · 拖拽旋转 · 滚轮缩放' : '拖拽旋转 · 滚轮缩放';
  }
  if (UI.stageCaptionText && entry) {
    UI.stageCaptionText.textContent = state.pulledOut
      ? `CLEAN BACKDROP · ${entry.en}`
      : 'STUDIO VIEW · CLEAN BACKDROP';
  }
  if (UI.inspNote) {
    if (!entry) {
      UI.inspNote.textContent = '玻璃方盒只是陈列。点下方「拎出物件」，把它单独留在干净背景里慢慢看。';
    } else if (state.pulledOut) {
      UI.inspNote.textContent = '物件已经离开玻璃盒，背景只剩干净的暗场与地面光。按 B 或点上方按钮可放回。';
    } else {
      UI.inspNote.textContent = '玻璃方盒只是陈列。点下方「拎出物件」，把它单独留在干净背景里慢慢看。';
    }
  }
  if (UI.list && entry) {
    // aria-current already handled; badges can depend on pull-out state.
    updateBadges();
  }
}

/* ------------------------------------------------------------------ *
 *  Wireframe
 * ------------------------------------------------------------------ */

function applyWireframe(root, enabled) {
  if (!root) return;
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const mat of mats) {
      if (!mat || mat.isShaderMaterial || !('wireframe' in mat)) continue;
      if (enabled) {
        if (mat.userData.__labWireOriginal === undefined) mat.userData.__labWireOriginal = mat.wireframe;
        mat.wireframe = true;
      } else if (mat.userData.__labWireOriginal !== undefined) {
        mat.wireframe = mat.userData.__labWireOriginal;
        delete mat.userData.__labWireOriginal;
      }
      mat.needsUpdate = true;
    }
  });
}

function setWireframe(enabled) {
  state.wireframe = Boolean(enabled);
  if (state.activeCache) applyWireframe(state.activeCache.root, state.wireframe);
  updateDockState();
}

function setAutoRotate(enabled) {
  state.autoRotate = Boolean(enabled);
  studio?.setAutoRotate(state.autoRotate);
  updateDockState();
}

function togglePullOut() {
  if (!state.ready || !state.activeEntry) return;
  state.pulledOut = !state.pulledOut;
  writePreference(STORAGE_KEY_PULLED_OUT, state.pulledOut);
  studio?.setCasePresent(!state.pulledOut);
  updateDockState();
}

/* ------------------------------------------------------------------ *
 *  Selection
 * ------------------------------------------------------------------ */

async function selectAsset(id, options = {}) {
  const entry = getAssetById(id);
  if (!entry) return;

  if (state.loading) {
    state.pendingId = id;
    return;
  }

  const initial = Boolean(options.initial);
  const restore = Boolean(options.instant) || initial;
  state.loading = true;
  state.pendingId = null;

  if (!initial) showBusy(true, `正在准备 ${entry.name}…`);

  try {
    const cached = await loadAsset(entry);

    if (state.activeCache && state.activeCache.root) {
      if (state.wireframe) applyWireframe(state.activeCache.root, false);
      studio.archive.add(state.activeCache.root);
    }

    state.activeId = entry.id;
    state.activeEntry = entry;
    state.activeCache = cached;
    studio.assetMount.add(cached.root);

    if (state.wireframe) applyWireframe(cached.root, true);

    studio.configureForAsset(cached.displaySize, {
      immediate: restore,
      casePresent: !state.pulledOut,
    });

    updateActiveCard();
    updateInspector(entry, cached);
    document.title = `${entry.name} · 物件管理台 · 霓虹雨夜`;
    try {
      history.replaceState(null, '', `#${entry.id}`);
    } catch {
      /* file:// history can be restricted in rare browsers */
    }

    // Close the mobile library once the object has been picked.
    if (window.innerWidth <= 1040) closeDrawers();

    if (!initial) showBusy(false);
  } catch (error) {
    console.error('[asset-lab] failed to build asset', id, error);
    showToast(`「${entry.name}」构建失败：${error?.message ?? '未知错误'}`);
    showBusy(false);
    if (initial) throw error;
  } finally {
    state.loading = false;
    if (state.pendingId) {
      const nextId = state.pendingId;
      state.pendingId = null;
      if (nextId !== state.activeId) selectAsset(nextId);
    }
  }
}

/* ------------------------------------------------------------------ *
 *  Mobile drawers
 * ------------------------------------------------------------------ */

function closeDrawers() {
  if (!UI.libraryPanel || !UI.inspectorPanel) return;
  UI.libraryPanel.classList.remove('is-open');
  UI.inspectorPanel.classList.remove('is-open');
  UI.scrim?.classList.remove('is-visible');
  UI.toggleLibrary?.classList.remove('is-active');
  UI.toggleInspector?.classList.remove('is-active');
  UI.toggleLibrary?.setAttribute('aria-expanded', 'false');
  UI.toggleInspector?.setAttribute('aria-expanded', 'false');
  state.drawer = null;
}

function openDrawer(name) {
  closeDrawers();
  const panel = name === 'library' ? UI.libraryPanel : UI.inspectorPanel;
  const toggle = name === 'library' ? UI.toggleLibrary : UI.toggleInspector;
  if (!panel) return;
  panel.classList.add('is-open');
  UI.scrim?.classList.add('is-visible');
  toggle?.classList.add('is-active');
  toggle?.setAttribute('aria-expanded', 'true');
  state.drawer = name;
}

function toggleDrawer(name) {
  if (state.drawer === name) closeDrawers();
  else openDrawer(name);
}

/* ------------------------------------------------------------------ *
 *  Events
 * ------------------------------------------------------------------ */

function bindUiEvents() {
  UI.list?.addEventListener('click', (event) => {
    const card = event.target.closest('.asset-card');
    if (!card) return;
    selectAsset(card.dataset.id);
  });

  UI.search?.addEventListener('input', () => {
    state.query = UI.search.value;
    renderLibrary();
  });

  UI.list?.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    const cards = [...UI.list.querySelectorAll('.asset-card')];
    if (!cards.length) return;
    const currentIndex = cards.findIndex((card) => card.classList.contains('is-active'));
    let next = currentIndex + (event.key === 'ArrowDown' ? 1 : -1);
    if (next < 0) next = cards.length - 1;
    if (next >= cards.length) next = 0;
    event.preventDefault();
    event.stopPropagation();
    selectAsset(cards[next].dataset.id);
    cards[next].focus({ preventScroll: true });
  });

  UI.btnExtract?.addEventListener('click', togglePullOut);
  UI.btnReset?.addEventListener('click', () => studio?.resetView());
  UI.btnAutoRotate?.addEventListener('click', () => setAutoRotate(!state.autoRotate));
  UI.btnWire?.addEventListener('click', () => setWireframe(!state.wireframe));

  UI.toggleLibrary?.addEventListener('click', () => toggleDrawer('library'));
  UI.toggleInspector?.addEventListener('click', () => toggleDrawer('inspector'));
  UI.scrim?.addEventListener('click', closeDrawers);

  UI.canvas?.addEventListener(
    'pointerdown',
    () => {
      // Run before OrbitControls' own listener: a drag that starts during the
      // short framing tween should take over immediately instead of being lost.
      if (studio?.isTweening()) studio.cancelTween();
      UI.canvas.classList.add('is-dragging');
    },
    { capture: true },
  );
  window.addEventListener('pointerup', () => UI.canvas?.classList.remove('is-dragging'));
  window.addEventListener('pointercancel', () => UI.canvas?.classList.remove('is-dragging'));

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1040) closeDrawers();
  });

  window.addEventListener('hashchange', () => {
    if (!booted) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id && id !== state.activeId && getAssetById(id)) selectAsset(id);
  });

  window.addEventListener('keydown', (event) => {
    const target = event.target;
    const typing = target instanceof HTMLElement && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

    if (event.key === 'Escape') {
      closeDrawers();
      if (typing && target === UI.search) {
        UI.search.value = '';
        state.query = '';
        renderLibrary();
        UI.search.blur();
      }
      return;
    }
    if (typing || event.ctrlKey || event.metaKey || event.altKey) return;

    const key = event.key.toLowerCase();
    if (key === '/') {
      event.preventDefault();
      openDrawer('library');
      UI.search?.focus();
      return;
    }
    if (key === 'b') {
      event.preventDefault();
      togglePullOut();
      return;
    }
    if (key === 'r') {
      event.preventDefault();
      studio?.resetView();
      return;
    }
    if (key === 'w') {
      event.preventDefault();
      setWireframe(!state.wireframe);
      return;
    }
    if (event.key === ' ') {
      event.preventDefault();
      setAutoRotate(!state.autoRotate);
      return;
    }
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const visible = filterAssets();
      if (!visible.length) return;
      const currentIndex = Math.max(0, visible.findIndex((asset) => asset.id === state.activeId));
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const next = visible[(currentIndex + direction + visible.length) % visible.length];
      event.preventDefault();
      selectAsset(next.id);
    }
  });
}

/* ------------------------------------------------------------------ *
 *  Frame loop
 * ------------------------------------------------------------------ */

function frame() {
  requestAnimationFrame(frame);
  if (!studio) return;

  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;

  const entry = state.activeEntry;
  const cached = state.activeCache;
  if (entry && cached) {
    if (entry.runUpdaters !== false) {
      for (const update of cached.ownUpdaters) update(dt, elapsed);
    }
    if (entry.animate) entry.animate(cached.root, dt, elapsed);
  }

  updateSignMaterials(elapsed);
  studio.update(dt);
  studio.render(dt);
}

/* ------------------------------------------------------------------ *
 *  Boot
 * ------------------------------------------------------------------ */

async function boot() {
  const initialHash = decodeURIComponent(window.location.hash.slice(1));
  const initialId = getAssetById(initialHash) ? initialHash : DEFAULT_ASSET_ID;

  if (!window.WebGL2RenderingContext) {
    throw new Error('当前浏览器不支持 WebGL 2。');
  }

  studio = createStudio(UI.canvas);
  // People, holo motes and signage tags on layer 1 must stay visible.
  studio.camera.layers.enable(1);

  clock = new THREE.Clock();
  buildChips();
  renderLibrary();
  bindUiEvents();
  updateDockState();
  setLoading(42, 'BUILDING ASSET LIBRARY');

  await nextFrame();
  setLoading(68, `LIFTING ${getAssetById(initialId).en}`);
  await selectAsset(initialId, { initial: true });

  if (UI.libraryCount) UI.libraryCount.textContent = String(ASSETS.length);

  // small settle before the studio fades in
  await nextFrame();
  updateActiveCard();
  setLoading(100, 'STUDIO ONLINE');
  await nextFrame();

  document.body.classList.remove('is-loading');
  document.body.classList.add('is-ready');
  state.ready = true;
  booted = true;
  updateDockState();
  requestAnimationFrame(frame);
}

boot().catch((error) => {
  showFatalError(error);
});

window.__ASSET_LAB__ = {
  get state() {
    return state;
  },
  get studio() {
    return studio;
  },
  cache,
  assets: ASSETS,
  selectAsset,
  togglePullOut,
  setWireframe,
  setAutoRotate,
};
