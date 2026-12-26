import * as THREE from 'three';
import { NEON, createRng } from './core.js';
import {
  addBillboard,
  buildMainTower,
  buildStreetLamp,
  buildStreetSign,
  buildVending,
  createPrimaryBuildingAsset,
  createShopfrontAsset,
  getBillboard,
  initCityMaterials,
} from './city.js';
import { buildGuideway, buildSkybridge, buildWhale, createCraft } from './transit.js';
import { animateHeroBike, createBike, createPerson, createUmbrella } from './people.js';

/**
 * Asset Library
 * -------------
 * Every entry here is built from the same factory as the main scene:
 * buildings from `buildPrimaryInto`, the whale from `buildWhale`, the courier
 * from `createBike`, the signs from `addBillboard`, and so on. This module only
 * chooses which asset to build and supplies the metadata shown in the Asset Lab.
 */

export const CATEGORIES = [
  { id: 'hologram', label: '全息', en: 'HOLOGRAM', color: '#5fe8ff' },
  { id: 'characters', label: '角色', en: 'CHARACTERS', color: '#ff77d8' },
  { id: 'vehicles', label: '载具', en: 'VEHICLES', color: '#7fc4ff' },
  { id: 'architecture', label: '建筑', en: 'ARCHITECTURE', color: '#a893ff' },
  { id: 'signage', label: '招牌', en: 'SIGNAGE', color: '#ff9e7a' },
  { id: 'street', label: '街具', en: 'STREET', color: '#ffd06d' },
];

const categoryById = new Map(CATEGORIES.map((category) => [category.id, category]));

export const ASSETS = [];

function wrap(name) {
  const group = new THREE.Group();
  group.name = name;
  return group;
}

function register(entry) {
  const category = categoryById.get(entry.category);
  ASSETS.push({
    runUpdaters: true,
    animate: null,
    live: false,
    tags: [],
    glyph: '物',
    ...entry,
    categoryColor: category?.color ?? '#6cecff',
    categoryLabel: category?.label ?? entry.category,
  });
}

/* ------------------------------------------------------------------ *
 *  Hologram
 * ------------------------------------------------------------------ */

register({
  id: 'hologram-whale',
  name: '全息鲸鱼',
  en: 'HOLOGRAM WHALE',
  glyph: '鲸',
  category: 'hologram',
  description:
    '悬在街道上空的全息鲸鱼。参数曲面身体、尾鳍、胸鳍、眼与弯曲嘴线，叠加菲涅尔边缘光、扫描线、稀疏网格与偶发信号故障。展台里它仍会缓慢摆尾和呼吸。',
  tags: ['全息', '鲸鱼', '投影', 'hologram', 'whale', '动画', 'transit'],
  source: 'src/transit.js',
  factory: 'buildWhale()',
  create() {
    const root = wrap('asset-hologram-whale');
    buildWhale(root);
    return root;
  },
});

/* ------------------------------------------------------------------ *
 *  Characters & bikes
 * ------------------------------------------------------------------ */

register({
  id: 'courier',
  name: '霓虹骑手',
  en: 'NEON COURIER',
  glyph: '骑',
  category: 'characters',
  description:
    '穿雨衣的送餐骑手与摩托。外卖箱、尾灯、转向灯、车牌、排气管、后视镜、风挡、头盔灯带与底盘青色氛围灯；展台里会保持怠速起伏和后轮缓转。',
  tags: ['骑手', '摩托', '外卖箱', 'courier', 'bike', 'rider', '动画'],
  source: 'src/people.js',
  factory: 'createBike({ hero: true })',
  create() {
    const root = wrap('asset-courier');
    const bike = createBike({ hero: true, bodyColor: 0x112846, accent: NEON.cyan });
    root.add(bike);
    return root;
  },
  animate(root, dt, time) {
    const bike = root.getObjectByName('courier-bike');
    if (bike) animateHeroBike(bike, dt, time);
  },
});

function createParkedBikeAsset(id, glyph, name, en, description, color, accent) {
  register({
    id,
    name,
    en,
    glyph,
    category: 'characters',
    description,
    tags: ['摩托', '街边', 'bike', 'parked', 'vehicle'],
    source: 'src/people.js',
    factory: 'createBike({ hero: false })',
    create() {
      const root = wrap(`asset-${id}`);
      root.add(createBike({
        hero: false,
        rider: false,
        deliveryBox: false,
        kickstand: true,
        bodyColor: color,
        accent,
      }));
      return root;
    },
  });
}

createParkedBikeAsset(
  'parked-bike-violet',
  '摩',
  '街边摩托 · 紫',
  'PARKED BIKE · VIOLET',
  '停在便利店门前的深紫色摩托，带边撑、轮毂、制动盘、排气与油箱上的霓虹饰条。主场景里它停在左侧路边，微微倾斜。',
  0x291b38,
  NEON.pink,
);

createParkedBikeAsset(
  'parked-bike-teal',
  '摩',
  '街边摩托 · 青',
  'PARKED BIKE · TEAL',
  '右侧路边的青色街车版本，车架与轮组和主场景里的停放车辆共用同一套 `createBike` 工厂，只改变车漆与饰条颜色。',
  0x103548,
  NEON.cyan,
);

function createWalkerAsset(id, glyph, name, en, description, seed, options) {
  register({
    id,
    name,
    en,
    glyph,
    category: 'characters',
    description,
    tags: ['行人', '雨伞', '行人剪影', 'pedestrian', 'walker', 'umbrella', 'people'],
    source: 'src/people.js',
    factory: 'createPerson({ mode: "static" })',
    create() {
      const root = wrap(`asset-${id}`);
      const person = createPerson(createRng(seed), {
        mode: 'static',
        umbrellaColored: false,
        ...options,
      });
      root.add(person.root);
      return root;
    },
  });
}

createWalkerAsset(
  'walker-clear-umbrella',
  '人',
  '透明伞行人',
  'WALKER · CLEAR UMBRELLA',
  '穿长外套、背着背包的行人，撑一把透明雨伞。头部、雨伞骨架、衣摆和背部发光饰条都来自主场景同一个行人构造函数。',
  77331,
  { umbrella: true, longCoat: true, backpack: true, accent: NEON.cyan, scale: 1.03 },
);

createWalkerAsset(
  'walker-hooded',
  '人',
  '连帽夜行者',
  'HOODED WALKER',
  '没有打伞的连帽夜行者，长外套、背包和粉色背部灯条。用于检查人物在不同伞型与配色下的剪影差异。',
  4217,
  { umbrella: false, longCoat: true, backpack: true, accent: NEON.pink, scale: 1.0, hood: true },
);

createWalkerAsset(
  'walker-amber',
  '人',
  '暖光行人',
  'WALKER · AMBER',
  '更轻便的雨天装束：短外套、透明伞、没有背包，背部换成琥珀色饰条，比例也略矮一些。',
  7811,
  { umbrella: true, longCoat: false, backpack: false, accent: NEON.amber, scale: 0.95 },
);

register({
  id: 'clear-umbrella',
  name: '透明雨伞',
  en: 'CLEAR UMBRELLA',
  glyph: '伞',
  category: 'characters',
  description:
    '行人手中的透明雨伞单件。半球伞面用高光清漆材质表现，透明伞面上有实体伞骨、包边伞沿与通风顶冠；下方是带防滑握把、伞骨滑套、加强套环和弯钩伞柄的金属中棒。',
  tags: ['雨伞', '透明伞', 'umbrella', 'prop', 'people'],
  source: 'src/people.js',
  factory: 'createUmbrella()',
  create() {
    const root = wrap('asset-clear-umbrella');
    root.add(createUmbrella(createRng(9091), { clear: true, colored: false, radius: 0.68 }));
    return root;
  },
});

/* ------------------------------------------------------------------ *
 *  Vehicles
 * ------------------------------------------------------------------ */

register({
  id: 'maglev-train',
  name: '磁浮列车',
  en: 'MAGLEV TRAIN',
  glyph: '列',
  category: 'vehicles',
  description:
    '四节编组的白蓝磁浮列车：圆角车头、贯通车窗、车顶设备、底裙、车灯与底盘灯带。这里冻结在主场景列车沿弯道驶过的初始姿态，方便逐节检查。',
  tags: ['列车', '磁浮', 'train', 'maglev', 'transit', 'vehicle'],
  source: 'src/transit.js',
  factory: 'buildGuideway({ track: false, train: true })',
  runUpdaters: false,
  create() {
    const root = wrap('asset-maglev-train');
    buildGuideway(root, { track: false, train: true });
    return root;
  },
});

register({
  id: 'guideway',
  name: '高架轨道',
  en: 'ELEVATED GUIDEWAY',
  glyph: '轨',
  category: 'vehicles',
  description:
    '左侧弧形高架轨道：导梁、护栏、桥墩、支撑与三路霓虹灯管，还挂着主场景里的“MAGLEV // LINE 08”站牌。列车已拆出，方便单独精修结构。',
  tags: ['轨道', '高架', 'guideway', 'track', 'transit'],
  source: 'src/transit.js',
  factory: 'buildGuideway({ track: true, train: false })',
  create() {
    const root = wrap('asset-guideway');
    buildGuideway(root, { track: true, train: false });
    return root;
  },
});

function createFlyerAsset(id, glyph, name, en, color, description) {
  register({
    id,
    name,
    en,
    glyph,
    category: 'vehicles',
    description,
    tags: ['飞行器', '飞船', 'flyer', 'craft', 'transit', 'vehicle'],
    source: 'src/transit.js',
    factory: 'createCraft()',
    create() {
      const root = wrap(`asset-${id}`);
      const { group } = createCraft(color);
      // The long light trails are a motion effect; hide them while the craft
      // sits still inside the showcase, engine glow and hull remain identical.
      group.traverse((obj) => {
        if (obj.userData.trail) obj.visible = false;
      });
      root.add(group);
      return root;
    },
  });
}

createFlyerAsset(
  'flyer-cyan',
  '飞',
  '飞行器 · 青',
  'FLYER · CYAN',
  0x54e8ff,
  '掠过楼顶的青色飞行器：尖鼻机身、后掠翼、垂直尾翼、双引擎舱与喷口光晕。光轨在静止展台中隐藏，方便检查船体结构。',
);

createFlyerAsset(
  'flyer-magenta',
  '飞',
  '飞行器 · 洋红',
  'FLYER · MAGENTA',
  0xff57ce,
  '洋红引擎版本，船体、翼面与驾驶舱材质一致，只替换引擎与光轨的强调色，对应主场景里不同编队的配色。',
);

createFlyerAsset(
  'flyer-amber',
  '飞',
  '飞行器 · 琥珀',
  'FLYER · AMBER',
  0xffa64a,
  '琥珀色引擎版本。三架飞行器都直接调用主场景的 `createCraft`，没有单独的模型副本。',
);

/* ------------------------------------------------------------------ *
 *  Architecture
 * ------------------------------------------------------------------ */

register({
  id: 'main-tower',
  name: '霓虹主塔',
  en: 'NEO TOWER',
  glyph: '塔',
  category: 'architecture',
  description:
    '街景尽头的三层退台主塔：34 米宽的基座、收分的塔身、天线与红色航标。立面和侧面同时挂载圆靶、菱形、竖排灯箱和数据屏，结构灯带勾勒出整栋塔。',
  tags: ['主塔', '地标', 'tower', 'building', 'architecture'],
  source: 'src/city.js',
  factory: 'buildMainTower()',
  // Turn the signed side toward the studio camera (the tower's front is +Z and
  // its street-facing side is -X).
  orientY: Math.PI / 2,
  create() {
    const root = wrap('asset-main-tower');
    buildMainTower(root);
    return root;
  },
});

const BUILDING_META = {
  L0: {
    glyph: '夜',
    name: '雨夜电玩城',
    en: 'NEON ARCADE',
    blurb: '左侧街角旗舰楼：圆靶灯牌、竖排灯箱、字形方块与顶层宽幅广告，底层是两间霓虹店面。',
  },
  L1: {
    glyph: '数',
    name: '数据银行',
    en: 'DATA BANK',
    blurb: '左侧第二栋主楼：菱形灯牌叠在宽幅灯牌上，正面有一块竖向霓虹字牌，底层为双店门面。',
  },
  L2: {
    glyph: '靶',
    name: '圆靶广场',
    en: 'TARGET PLAZA',
    blurb: '较高的一栋：圆靶大灯牌加竖排灯箱，顶部字形方块，底层店面并排；主场景中悬浮鲸鱼从它前方掠过。',
  },
  L3: {
    glyph: '菱',
    name: '菱形画廊',
    en: 'DIAMOND GALLERY',
    blurb: '青色菱形灯牌与宽幅广告组合，屋顶是简洁的设备层。适合检查菱形版式在不同高度上的比例。',
  },
  L4: {
    glyph: '紫',
    name: '紫罗兰大厦',
    en: 'VIOLET TOWER',
    blurb: '左侧较高的退台楼，紫色主光灯带与竖排霓虹字，顶层宽幅广告。主场景里站在它背后的街区尽头。',
  },
  L5: {
    glyph: '雨',
    name: '雨幕饭店',
    en: 'RAIN VEIL HOTEL',
    blurb: '左侧中段高楼，圆靶灯牌加竖向灯箱，屋顶天线带红色航标；底部店面在街道深处继续发光。',
  },
  L6: {
    glyph: '岸',
    name: '远岸公寓',
    en: 'FAR SHORE BLOCK',
    blurb: '街道更远处的左侧公寓楼，以菱形灯牌和竖排霓虹字为主。背景楼群会遮住它一部分，可在此单独检查。',
  },
  R0: {
    glyph: '梦',
    name: '梦游百货',
    en: 'DREAM STATE',
    blurb: '右侧近景主楼：紫粉立面、竖排灯箱、字形方块、宽幅广告与正面圆靶灯牌，是画面右侧的主要视觉锚点。',
  },
  R1: {
    glyph: '桥',
    name: '天桥入口',
    en: 'SKYBRIDGE GATE',
    blurb: '玻璃天桥在右侧接入的楼体：圆靶灯牌、斜纹灯牌与竖排霓虹，底层店面正对天桥下方。',
  },
  R2: {
    glyph: '屏',
    name: '竖屏大厦',
    en: 'VERTICAL TOWER',
    blurb: '右侧较高的主楼，正面是一整块竖排霓虹大字，顶部字形方块和圆靶灯牌组合，底层两间店。',
  },
  R3: {
    glyph: '广',
    name: '广告塔',
    en: 'AD TOWER',
    blurb: '横向宽幅广告压在竖排灯箱上，侧边还有一组竖排霓虹字。适合检查宽幅灯牌与建筑立面的比例关系。',
  },
  R4: {
    glyph: '心',
    name: '霓虹中心',
    en: 'NEON CENTRAL',
    blurb: '右侧高塔，紫色竖排灯箱、圆靶、字形方块和宽幅广告层层叠放，顶部有整片霓虹字投影。',
  },
  R5: {
    glyph: '幕',
    name: '雨幕酒店',
    en: 'RAIN HOTEL',
    blurb: '右侧中段主楼：青色竖排霓虹字、斜纹灯牌与圆靶广告，天线顶端有红色航标。',
  },
  R6: {
    glyph: '眼',
    name: '东岸之眼',
    en: 'EAST EYE',
    blurb: '右侧远端的高楼，宽幅灯牌、圆靶与竖排霓虹字组合。它是右侧街道天际线的收尾建筑。',
  },
};

initCityMaterials();

for (const [id, meta] of Object.entries(BUILDING_META)) {
  register({
    id: `building-${id}`,
    name: meta.name,
    en: meta.en,
    glyph: meta.glyph,
    category: 'architecture',
    description: `主场景中的 ${id} 楼：${meta.blurb}窗格、屋顶设备、霓虹边条、招牌与店面都随楼体一起建出。`,
    tags: ['建筑', '主楼', '沿街', 'building', id, 'architecture'],
    source: 'src/city.js',
    factory: `createPrimaryBuildingAsset('${id}')`,
    // The right-hand row carries its neon facade on local -X, away from the
    // studio camera at +X/+Z. Present it with a quarter turn.
    orientY: id.startsWith('R') ? Math.PI / 2 : 0,
    create() {
      return createPrimaryBuildingAsset(id);
    },
  });
}

register({
  id: 'skybridge',
  name: '玻璃天桥',
  en: 'GLASS SKYBRIDGE',
  glyph: '桥',
  category: 'architecture',
  description:
    '斜跨街道的玻璃步行桥：弧形路径、玻璃侧墙、金属吊框、桥体楼板、扶手灯带、三根落地支撑，以及桥内走动的剪影行人。',
  tags: ['天桥', '玻璃', 'skybridge', 'bridge', 'glass', 'transit'],
  source: 'src/transit.js',
  factory: 'buildSkybridge()',
  create() {
    const root = wrap('asset-skybridge');
    buildSkybridge(root);
    return root;
  },
});

register({
  id: 'shopfront',
  name: '街角店面',
  en: 'SHOPFRONT',
  glyph: '店',
  category: 'architecture',
  description:
    '两间并排的霓虹店面，从主场景的 `createShopTexture`、雨棚和灯带工厂单独拎出。可以清楚看到橱窗内货架、门框、灯箱标题和雨棚边缘的发光条。',
  tags: ['店面', '商铺', '橱窗', 'shop', 'storefront', 'architecture'],
  source: 'src/city.js',
  factory: 'createShopfrontAsset()',
  create() {
    return createShopfrontAsset(31);
  },
});

/* ------------------------------------------------------------------ *
 *  Signage
 * ------------------------------------------------------------------ */

function createSignAsset(id, glyph, name, en, description, kind, seed, height, tags = []) {
  register({
    id,
    name,
    en,
    glyph,
    category: 'signage',
    description,
    tags: ['招牌', '灯牌', '霓虹', 'sign', 'signage', kind, ...tags],
    source: 'src/city.js · src/textures.js',
    factory: `addBillboard({ kind: '${kind}' })`,
    // Sign faces keep scanning/flickering through updateSignMaterials().
    live: true,
    create() {
      initCityMaterials();
      const root = wrap(`asset-${id}`);
      const info = getBillboard(kind, seed);
      addBillboard(root, {
        kind,
        seed,
        height,
        x: 0,
        y: 0,
        z: 0,
        rotY: 0,
        backing: !info.additive,
        frame: !info.additive,
        intensity: 1.95,
        flicker: 0.18,
        scan: 0.22,
      });
      return root;
    },
  });
}

createSignAsset(
  'sign-target',
  '靶',
  '圆靶灯牌',
  'TARGET LIGHTBOX',
  '主场景里最常出现的圆靶版式：同心缺口圆环、发光瞳孔和底部说明文字。这个版本使用主塔正面同款 seed，可直接对照。',
  'target',
  304,
  8.4,
  ['圆靶', 'target'],
);

createSignAsset(
  'sign-diamond',
  '菱',
  '菱形灯牌',
  'DIAMOND LIGHTBOX',
  '旋转 45 度的嵌套菱形、中央 N 标识和斜向扫描纹。对应主塔基座左侧的青色主招牌。',
  'diamond',
  301,
  8.4,
  ['菱形', 'diamond'],
);

createSignAsset(
  'sign-vertical',
  '竖',
  '竖排灯箱',
  'VERTICAL LIGHTBOX',
  '亮色渐变底上的竖排汉字灯箱，深色标题带、角标和上下装饰条齐全。高度改成了适合展台的 10.4 米。',
  'vertical',
  321,
  10.4,
  ['竖排', '灯箱', 'vertical'],
);

createSignAsset(
  'sign-vertical-neon',
  '霓',
  '竖排霓虹字',
  'VERTICAL NEON',
  '透明底、发光笔画的竖排霓虹字，属于叠加发光版式。展台上能直接看到发光效果和背景透叠。',
  'verticalNeon',
  331,
  10.2,
  ['竖排', '霓虹字', 'additive', 'verticalNeon'],
);

createSignAsset(
  'sign-wide',
  '广',
  '宽幅广告',
  'WIDE BILLBOARD',
  '横向宽幅广告：落日圆盘、横向切割条、透视网格、两行超大字和警示斜纹底边。',
  'wide',
  306,
  5.4,
  ['宽幅', '广告', 'wide'],
);

createSignAsset(
  'sign-stripes',
  '纹',
  '斜纹灯牌',
  'STRIPE BOARD',
  '密集的斜向霓虹条纹被中央黑色灯箱压住，白字 NEO//08、说明文字与上下角标组成街头潮流广告风格。',
  'stripes',
  509,
  7.6,
  ['斜纹', 'stripes'],
);

createSignAsset(
  'sign-data',
  '数',
  '数据面板',
  'DATA PANEL',
  '带电路走线、巨型数字、柱状图、伪二维码和水平扫光的数据屏，是街道上最“系统界面”的招牌。',
  'data',
  505,
  8.4,
  ['数据', '面板', 'data'],
);

createSignAsset(
  'sign-glyph',
  '字',
  '汉字霓虹',
  'GLYPH NEON',
  '透明底的单字霓虹灯牌：笔画用多层描边叠加发光，外加一个断开的圆环与底部小字标签。',
  'glyph',
  516,
  8.8,
  ['汉字', '透明', 'additive', 'glyph'],
);

createSignAsset(
  'sign-glyph-vertical',
  '霓',
  '竖排霓虹 · 框',
  'GLYPH STACK',
  '透明底竖排汉字霓虹，带圆角外框、顶部标签和底部 24H 标。与竖排实底灯箱形成一实一虚的对照。',
  'glyphVertical',
  532,
  10.4,
  ['竖排', '汉字', '透明', 'additive', 'glyphVertical'],
);

createSignAsset(
  'sign-glyph-tile',
  '块',
  '字形方块',
  'GLYPH TILE',
  '渐变底上的单字方块灯牌，带斜向高光、切角和底部城市标签，是主塔与各主楼立面上最亮的色块之一。',
  'glyphTile',
  302,
  7.8,
  ['字形', '方块', 'glyphTile'],
);

/* ------------------------------------------------------------------ *
 *  Street furniture
 * ------------------------------------------------------------------ */

register({
  id: 'street-lamp',
  name: '街灯',
  en: 'STREET LAMP',
  glyph: '灯',
  category: 'street',
  description:
    '8 米高的双臂街灯：灯杆、弯臂、灯头、顶部青色环灯和暖白光晕，底部保留主场景里的地面光池。用于统一调整街道灯光的色温和亮度。',
  tags: ['街灯', '路灯', 'lamp', 'street'],
  source: 'src/city.js',
  factory: 'buildStreetLamp()',
  create() {
    const root = wrap('asset-street-lamp');
    buildStreetLamp(root, 0, 0, 1, 0xe2f3ff, true);
    return root;
  },
});

register({
  id: 'vending-machine',
  name: '自动售货机',
  en: 'VENDING KIOSK',
  glyph: '售',
  category: 'street',
  description:
    '街边冷饮自动售货机：发光橱窗里四排商品、玻璃反光、顶部标题条、冷色灯条、按键板和地面光。左右两侧各放了一台不同配色的版本。',
  tags: ['售货机', '街边', 'vending', 'kiosk', 'street'],
  source: 'src/city.js',
  factory: 'buildVending()',
  create() {
    const root = wrap('asset-vending-machine');
    buildVending(root, 0, 0, 0, 5, NEON.cyan);
    return root;
  },
});

register({
  id: 'harbor-sign',
  name: '新港路牌',
  en: 'HARBOR SIGN GANTRY',
  glyph: '牌',
  category: 'street',
  description:
    '悬在路口上方的方向指示牌：双色边框、发光文字、双向箭头、警示条与落地门架。对应主场景左侧的“新港 NEW HARBOR”路牌。',
  tags: ['路牌', '门架', '指示牌', 'sign', 'gantry', 'street'],
  source: 'src/city.js',
  factory: 'buildStreetSign()',
  create() {
    const root = wrap('asset-harbor-sign');
    buildStreetSign(root);
    return root;
  },
});

export function getAssetById(id) {
  return ASSETS.find((asset) => asset.id === id) ?? null;
}

export function getCategoryById(id) {
  return categoryById.get(id) ?? null;
}
