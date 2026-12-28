import { NomadAudio, TRACKS } from './audio.js';

const STORAGE_KEY = 'nomad09_rv_state_v1';

const WEATHERS = [
  { id: 'rain_pine', label: '雨夜松林公路', desc: '细雨轻拍前挡，松林路灯在湿润沥青上拉出暖色倒影。' },
  { id: 'snow_pass', label: '雪夜盘山道', desc: '微雪掠过山脊护栏，车内暖风与恒温座舱隔绝寒意。' },
  { id: 'coast_dusk', label: '海岸霓虹黄昏', desc: '海雾与晚霞交界，远处灯塔和港湾暖灯缓缓退去。' },
  { id: 'aurora_camp', label: '极光荒野营地', desc: '静谧荒原上空泛起淡绿微光，适合停靠扎营发呆。' },
];

const SCENES = [
  {
    id: 'rv01_cockpit',
    num: '01',
    name: '驾驶室',
    short: '驾驶室',
    desc: '全景挡风窗 · 暖琥珀中控',
    story: '雨夜松林在宽大前挡外缓缓流过，钛灰与黄铜中控亮着柔和琥珀微光，杯架里的热饮正冒着白气。',
    campStory: '房车已稳稳停靠在雨夜松林营地空地上，挡风窗外松影静谧、低矮营灯微亮，车内暖饮正冒着白气。',
    videos: { cruise: './videos/rv01_cockpit_cruise.mp4', camp: './videos/rv01_cockpit_camp.mp4' },
    posters: { cruise: './assets/scenes/rv01_cockpit.png', camp: './assets/scenes/rv01_cockpit_camp.png' },
    hotspots: [
      { x: 44, y: 58, label: '中控路线与天气', closeup: 'cockpit' },
      { x: 32, y: 26, label: '车外路段氛围', closeup: 'cockpit' },
      { x: 58, y: 78, label: '啜一口热饮', action: 'sipMug' },
    ],
  },
  {
    id: 'rv02_kitchen',
    num: '02',
    name: '开放式小厨房',
    short: '小厨房',
    desc: '一尘不染 · 自热料理台',
    story: '收拾得干干净净的胡桃木小厨房，彩色自热餐盒码得整整齐齐，恒温烧水壶正在琥珀加热环上轻轻吐雾。',
    videos: { cruise: './videos/rv02_kitchen_cruise.mp4', camp: './videos/rv02_kitchen_camp.mp4' },
    posters: { cruise: './assets/scenes/rv02_kitchen.png', camp: './assets/scenes/rv02_kitchen.png' },
    hotspots: [
      { x: 35, y: 64, label: '自热食品冲泡', closeup: 'selfheat' },
      { x: 67, y: 63, label: '恒温烧水加热', closeup: 'selfheat' },
      { x: 54, y: 36, label: '香草绿植架', action: 'inspectHerbs' },
    ],
  },
  {
    id: 'rv03_desk',
    num: '03',
    name: '双屏工作台',
    short: '工作台',
    desc: '移动书房 · 黄铜咖啡机',
    story: '两块发着柔和暖光的极简屏幕静静运行着路线与日记，手边黄铜咖啡机随时能萃出一杯焦糖拿铁。',
    videos: { cruise: './videos/rv03_desk_cruise.mp4', camp: './videos/rv03_desk_camp.mp4' },
    posters: { cruise: './assets/scenes/rv03_desk.png', camp: './assets/scenes/rv03_desk.png' },
    hotspots: [
      { x: 54, y: 44, label: '双屏终端 · 日记与委托', closeup: 'terminal' },
      { x: 81, y: 57, label: '咖啡机萃取特写', closeup: 'coffee' },
      { x: 33, y: 68, label: '皮质转椅小憩', action: 'stretchBreak' },
    ],
  },
  {
    id: 'rv04_bedroom',
    num: '04',
    name: '温馨卧室',
    short: '卧室',
    desc: '金色灯珠串 · 熟睡橘猫',
    story: '顶棚垂着一圈暖金色灯珠串，粗针织毛毯与毛绒玩具中间，一只橘猫正蜷成毛球发出细微的呼噜声。',
    videos: { cruise: './videos/rv04_bedroom_cruise.mp4', camp: './videos/rv04_bedroom_camp.mp4' },
    posters: { cruise: './assets/scenes/rv04_bedroom.png', camp: './assets/scenes/rv04_bedroom.png' },
    hotspots: [
      { x: 53, y: 63, label: '近景撸猫', closeup: 'cat' },
      { x: 34, y: 15, label: '调节灯珠串', closeup: 'cat' },
      { x: 28, y: 50, label: '整理毛绒玩具', action: 'hugPlush' },
    ],
  },
  {
    id: 'rv05_shower',
    num: '05',
    name: '天窗淋浴间',
    short: '淋浴间',
    desc: '夜雨天窗 · 绿植与雾气镜',
    story: '头顶天窗外细雨轻敲松枝，垂挂的绿萝在鼠尾草绿砖墙间舒展，花洒散出温润的薄雾。',
    videos: { cruise: './videos/rv05_shower_cruise.mp4', camp: './videos/rv05_shower_camp.mp4' },
    posters: { cruise: './assets/scenes/rv05_shower.png', camp: './assets/scenes/rv05_shower.png' },
    hotspots: [
      { x: 33, y: 64, label: '雾气镜面涂鸦', closeup: 'mirror' },
      { x: 49, y: 19, label: '天窗听雨', closeup: 'mirror' },
      { x: 72, y: 69, label: '琥珀洗漱壁龛', action: 'inspectSoap' },
    ],
  },
  {
    id: 'rv06_storage',
    num: '06',
    name: '智能收纳仓',
    short: '收纳仓',
    desc: '燃料监控 · 无人机调度',
    story: '暖琥珀灯带照亮模块化补给箱，墙面图形仪表实时汇报燃料液位、净水循环与送货无人机航线。',
    videos: { cruise: './videos/rv06_storage_cruise.mp4', camp: './videos/rv06_storage_camp.mp4' },
    posters: { cruise: './assets/scenes/rv06_storage.png', camp: './assets/scenes/rv06_storage.png' },
    hotspots: [
      { x: 24, y: 45, label: '能源与无人机补给', closeup: 'drone' },
      { x: 67, y: 75, label: '清点补给箱', action: 'openStatusTab' },
      { x: 42, y: 47, label: '净水循环模块', action: 'inspectWater' },
    ],
  },
  {
    id: 'rv07_airlock',
    num: '07',
    name: '无人机回收玄关',
    short: '回收玄关',
    desc: '气密舱门 · 投递拆箱坞',
    story: '温暖车厢与外界夜雨的缓冲带，冲锋衣与户外靴整齐收好，投递舱里闪着暖灯等待拆箱。',
    videos: { cruise: './videos/rv07_airlock_cruise.mp4', camp: './videos/rv07_airlock_camp.mp4' },
    posters: { cruise: './assets/scenes/rv07_airlock.png', camp: './assets/scenes/rv07_airlock.png' },
    hotspots: [
      { x: 75, y: 64, label: '无人机投递舱拆箱', closeup: 'drone' },
      { x: 47, y: 56, label: '烘干冲锋衣与靴子', action: 'dryJacket' },
      { x: 21, y: 40, label: '检查气密门封', action: 'checkSeal' },
    ],
  },
  {
    id: 'rv08_lounge',
    num: '08',
    name: '全景观景卡座',
    short: '观景卡座',
    desc: '防雾落地窗 · 黑胶小音箱',
    story: '车尾环绕式落地窗外是雨雾松林山谷与远方海岸灯火，胡桃木桌上的暖台灯与复古小音箱正适合发呆。',
    videos: { cruise: './videos/rv08_lounge_cruise.mp4', camp: './videos/rv08_lounge_camp.mp4' },
    posters: { cruise: './assets/scenes/rv08_lounge.png', camp: './assets/scenes/rv08_lounge.png' },
    hotspots: [
      { x: 56, y: 56, label: '调节 Lofi 黑胶音景', action: 'openAudioTab' },
      { x: 38, y: 32, label: '切换窗外路段风景', closeup: 'cockpit' },
      { x: 20, y: 72, label: '窝进卡座发呆', action: 'relaxLounge' },
    ],
  },
];

const CLOSEUP_META = [
  { id: 'selfheat', icon: '🍲', label: '自热食品' },
  { id: 'coffee', icon: '☕', label: '咖啡萃取' },
  { id: 'terminal', icon: '🖥️', label: '双屏终端' },
  { id: 'cockpit', icon: '🧭', label: '中控换景' },
  { id: 'cat', icon: '🐱', label: '撸猫调灯' },
  { id: 'mirror', icon: '🪞', label: '雾气镜涂鸦' },
  { id: 'drone', icon: '📦', label: '无人机补给' },
];

const DEFAULT_STATE = {
  sceneIndex: 0,
  weather: 'rain_pine',
  driveMode: 'cruise',
  wipersOn: true,
  fairyMode: 'steady',
  warmth: 76,
  focus: 68,
  catBond: 64,
  fuel: 84,
  water: 96,
  credits: 180,
  showHotspots: true,
  pureMode: false,
  pan: {},
  inventory: {
    selfheat: 5,
    coffeeBeans: 6,
    catFood: 4,
    fuelCell: 2,
  },
  drone: {
    status: 'idle', // idle | enroute | arrived
    eta: 0,
    total: 10,
    packId: null,
    packName: '',
  },
  journal: [
    { time: '今日 20:45', text: '穿过松林盘山道时下起了细雨，车内恒温 23°C，橘猫在毛毯上睡得很沉。' },
  ],
  completedGigs: [],
};

const GIGS = [
  { id: 'gig_buoy', title: '校准松林气象浮标遥测', reward: 45 },
  { id: 'gig_map', title: '整理海岸公路离线图谱', reward: 55 },
  { id: 'gig_log', title: '归档夜航自动驾驶日志', reward: 40 },
  { id: 'gig_grid', title: '微调固态电池均衡曲线', reward: 60 },
];

const DRONE_PACKS = [
  { id: 'combo', name: '暖屋综合补给箱', cost: 50, desc: '自热餐 +2 · 咖啡豆 +2 · 猫罐头 +2', grant: { selfheat: 2, coffeeBeans: 2, catFood: 2 } },
  { id: 'fuel', name: '固态能源燃料棒', cost: 60, desc: '直接补充房车能源 +16% · 燃料棒 +1', grant: { fuelCell: 1, fuelBoost: 16 } },
  { id: 'catpack', name: '金枪鱼猫罐头礼盒', cost: 30, desc: '猫罐头 +3 · 橘猫好感 +5', grant: { catFood: 3, catBoost: 5 } },
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      inventory: { ...DEFAULT_STATE.inventory, ...(parsed.inventory || {}) },
      drone: { ...DEFAULT_STATE.drone, ...(parsed.drone || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
const audio = new NomadAudio();
let activeVideoSlot = 'a';
let activeCloseup = null;
let toastTimer = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function clamp(v, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function showToast(msg) {
  const el = document.getElementById('stage-toast');
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function nextIdxSafe() { return state.sceneIndex; }

const PRIMARY_CLOSEUP = {
  rv01_cockpit: { id: 'cockpit', label: '中控换景' },
  rv02_kitchen: { id: 'selfheat', label: '自热食品' },
  rv03_desk: { id: 'coffee', label: '意式咖啡' },
  rv04_bedroom: { id: 'cat', label: '近景撸猫' },
  rv05_shower: { id: 'mirror', label: '雾气镜涂鸦' },
  rv06_storage: { id: 'drone', label: '无人机补给' },
  rv07_airlock: { id: 'drone', label: '无人机补给' },
  rv08_lounge: { id: 'cockpit', label: '切换窗外风景' },
};

// ---------- Pan canvas (drag to look around) ----------
const panView = { x: 0, canvasW: 0, stageW: 0, stageH: 0 };

function panLimit() {
  return Math.max(0, panView.canvasW - panView.stageW);
}

function applyPanTransform() {
  const canvas = document.getElementById('pan-canvas');
  if (canvas) canvas.style.transform = `translate3d(${panView.x.toFixed(2)}px, 0, 0)`;
}

function layoutPanCanvas(restore) {
  const stage = document.getElementById('stage-frame');
  const canvas = document.getElementById('pan-canvas');
  if (!stage || !canvas) return;
  const W = stage.clientWidth;
  const H = stage.clientHeight;
  const cw = Math.max(W, Math.round((H * 16) / 9));
  panView.stageW = W;
  panView.stageH = H;
  panView.canvasW = cw;
  canvas.style.width = cw + 'px';
  canvas.style.height = H + 'px';
  const L = panLimit();
  const scene = SCENES[state.sceneIndex];
  if (restore) {
    const saved = state.pan && typeof state.pan[scene.id] === 'number' ? state.pan[scene.id] : 0.5;
    panView.x = L > 0 ? -saved * L : 0;
  }
  panView.x = Math.min(0, Math.max(-L, panView.x));
  applyPanTransform();
  const hint = document.getElementById('pan-hint');
  if (hint) hint.classList.toggle('hidden', !(L > 40 && window.innerWidth <= 720 && !state.panHintSeen));
}

function rememberPan() {
  const L = panLimit();
  if (L <= 0) return;
  const scene = SCENES[state.sceneIndex];
  state.pan = state.pan || {};
  state.pan[scene.id] = Math.min(1, Math.max(0, -panView.x / L));
  saveState();
}

// ---------- Stage Video Crossfade (Dual Mode: cruise / camp) ----------
function getModeKey() {
  return state.driveMode === 'camp' ? 'camp' : 'cruise';
}

function getSceneVideo(scene) {
  const mode = getModeKey();
  return (scene.videos && scene.videos[mode]) || scene.video;
}

function getScenePoster(scene) {
  const mode = getModeKey();
  return (scene.posters && scene.posters[mode]) || scene.poster;
}

function crossfadeStageVideo(scene) {
  const vidA = document.getElementById('video-a');
  const vidB = document.getElementById('video-b');
  const incoming = activeVideoSlot === 'a' ? vidB : vidA;
  const outgoing = activeVideoSlot === 'a' ? vidA : vidB;

  incoming.poster = getScenePoster(scene);
  incoming.src = getSceneVideo(scene);
  incoming.load();
  const playPromise = incoming.play();
  if (playPromise) playPromise.catch(() => {});

  incoming.classList.add('active');
  outgoing.classList.remove('active');
  activeVideoSlot = activeVideoSlot === 'a' ? 'b' : 'a';
}

function setDriveMode(mode, silent = false) {
  const nextMode = mode === 'camp' ? 'camp' : 'cruise';
  const changed = state.driveMode !== nextMode;
  state.driveMode = nextMode;
  saveState();
  if (!silent) audio.playSwitchClick();
  if (changed) {
    crossfadeStageVideo(SCENES[state.sceneIndex]);
  }
  renderSceneUI();
  renderStatusUI();
  if (activeCloseup === 'cockpit') renderCloseup('cockpit');
  if (!silent) {
    showToast(
      nextMode === 'camp'
        ? '⛺ 已靠边停稳扎营 · 全舱切换至静谧松林营地模式'
        : '🛣️ 重新启程巡航 · 全舱窗景恢复夜间行车流动'
    );
  }
}

function switchScene(index, silent = false) {
  const nextIdx = (index + SCENES.length) % SCENES.length;
  state.sceneIndex = nextIdx;
  saveState();

  const scene = SCENES[nextIdx];
  crossfadeStageVideo(scene);

  if (!silent) audio.playSwitchClick();
  renderSceneUI();
}

function renderSceneUI() {
  const scene = SCENES[state.sceneIndex];
  document.getElementById('scene-num').textContent = scene.num;
  document.getElementById('scene-title').textContent = scene.name;
  document.getElementById('scene-desc').textContent = scene.desc;
  document.getElementById('drawer-scene-tag').textContent = `${scene.num} / 08`;
  document.getElementById('drawer-scene-story').textContent = (state.driveMode === 'camp' && scene.campStory) ? scene.campStory : scene.story;

  // Tint
  const tint = document.getElementById('stage-tint');
  tint.className = `stage-tint weather-${state.weather}`;

  // Hotspots
  const layer = document.getElementById('hotspots-layer');
  layer.classList.toggle('is-hidden', !state.showHotspots);
  layer.innerHTML = '';
  scene.hotspots.forEach((h) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hotspot' + (h.closeup ? ' closeup-pin' : '');
    btn.style.left = h.x + '%';
    btn.style.top = h.y + '%';
    btn.innerHTML = `<span class="hotspot-orb"></span><span class="hotspot-label">${h.label}</span>`;
    btn.setAttribute('aria-label', h.label);
    btn.title = h.label;
    btn.addEventListener('click', () => {
      if (h.closeup) openCloseup(h.closeup);
      else runQuickAction(h.action);
    });
    layer.appendChild(btn);
  });

  // Primary close-up CTA for this room
  const primary = PRIMARY_CLOSEUP[scene.id];
  const cta = document.getElementById('btn-primary-closeup');
  if (cta && primary) cta.textContent = primary.label;

  // Pure mode + per-room pan restore
  document.body.classList.toggle('pure', !!state.pureMode);
  layoutPanCanvas(true);

  // Scene Strip active state
  document.querySelectorAll('#scene-strip .scene-btn, #room-grid .scene-btn').forEach((btn) => {
    const idx = Array.prototype.indexOf.call(btn.parentElement.children, btn);
    btn.classList.toggle('active', idx === state.sceneIndex);
  });
  const activePill = document.querySelector('#scene-strip .scene-btn.active');
  if (activePill && activePill.scrollIntoView) {
    activePill.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }

  // Drawer quick actions for this scene
  const qa = document.getElementById('drawer-scene-actions');
  qa.innerHTML = '';
  const uniqueCloseups = [...new Set(scene.hotspots.filter((h) => h.closeup).map((h) => h.closeup))];
  uniqueCloseups.forEach((cid) => {
    const meta = CLOSEUP_META.find((m) => m.id === cid);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'primary-btn';
    b.textContent = `进入近景特写：${meta ? meta.icon + ' ' + meta.label : cid}`;
    b.addEventListener('click', () => openCloseup(cid));
    qa.appendChild(b);
  });
  if (uniqueCloseups.length === 0) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'secondary-btn';
    b.textContent = '调节 Lofi 黑胶音景';
    b.addEventListener('click', () => selectTab('audio'));
    qa.appendChild(b);
  }
}

function renderStatusUI() {
  const w = WEATHERS.find((x) => x.id === state.weather) || WEATHERS[0];
  const chipDrive = document.getElementById('chip-drive');
  chipDrive.textContent = state.driveMode === 'cruise' ? '巡航中' : '已扎营';
  chipDrive.classList.toggle('is-camp', state.driveMode === 'camp');
  chipDrive.setAttribute('aria-pressed', String(state.driveMode === 'camp'));
  document.getElementById('chip-weather').textContent = w.label;
  document.getElementById('chip-fuel').textContent = `能源 ${state.fuel}%`;
  document.getElementById('chip-credits').textContent = `${state.credits} CR`;

  document.getElementById('meter-warmth').style.width = state.warmth + '%';
  document.getElementById('val-warmth').textContent = state.warmth;
  document.getElementById('meter-focus').style.width = state.focus + '%';
  document.getElementById('val-focus').textContent = state.focus;
  document.getElementById('meter-cat').style.width = state.catBond + '%';
  document.getElementById('val-cat').textContent = state.catBond;
  document.getElementById('cat-mood-badge').textContent =
    state.catBond >= 85 ? '橘猫黏人呼噜' : state.catBond >= 70 ? '橘猫舒展打盹' : '橘猫熟睡中';

  document.getElementById('meter-fuel').style.width = state.fuel + '%';
  document.getElementById('val-fuel').textContent = state.fuel + '%';
  document.getElementById('meter-water').style.width = state.water + '%';
  document.getElementById('val-water').textContent = state.water + '%';
  document.getElementById('status-mode-badge').textContent = state.driveMode === 'cruise' ? '巡航耗能中' : '营地休整 · 太阳能微充';
  document.getElementById('status-credits-badge').textContent = `${state.credits} CR`;

  const invGrid = document.getElementById('inv-grid');
  invGrid.innerHTML = `
    <div class="inv-item"><span>🍲 自热食品</span><strong>${state.inventory.selfheat}</strong></div>
    <div class="inv-item"><span>☕ 精品咖啡豆</span><strong>${state.inventory.coffeeBeans}</strong></div>
    <div class="inv-item"><span>🐟 金枪鱼猫粮</span><strong>${state.inventory.catFood}</strong></div>
    <div class="inv-item"><span>🔋 备用燃料棒</span><strong>${state.inventory.fuelCell}</strong></div>
  `;

  // Drone UI
  const chipAlert = document.getElementById('chip-drone-alert');
  const dBadge = document.getElementById('drone-status-badge');
  const dText = document.getElementById('drone-status-text');
  const dBarWrap = document.getElementById('drawer-drone-bar-wrap');
  const dBar = document.getElementById('drawer-drone-bar');

  if (state.drone.status === 'enroute') {
    const pct = Math.min(100, Math.round(((state.drone.total - state.drone.eta) / state.drone.total) * 100));
    chipAlert.classList.remove('hidden');
    chipAlert.textContent = `无人机返航中 ${state.drone.eta}s`;
    dBadge.textContent = `返航 ${state.drone.eta}s`;
    dText.textContent = `正在运送「${state.drone.packName}」，预计 ${state.drone.eta} 秒后落入车尾回收坞。`;
    dBarWrap.classList.remove('hidden');
    dBar.style.width = pct + '%';
  } else if (state.drone.status === 'arrived') {
    chipAlert.classList.remove('hidden');
    chipAlert.textContent = '📦 无人机包裹已送达 · 点击拆箱';
    dBadge.textContent = '已送达';
    dText.textContent = `「${state.drone.packName}」已安全落入车尾玄关，打开特写即可拆箱入库！`;
    dBarWrap.classList.remove('hidden');
    dBar.style.width = '100%';
  } else {
    chipAlert.classList.add('hidden');
    dBadge.textContent = '待命';
    dText.textContent = '无人机停泊在车尾回收坞，随时可用信用点下单补给。';
    dBarWrap.classList.add('hidden');
  }

  // Hotspots button
  document.getElementById('btn-hotspots').classList.toggle('active', state.showHotspots);
  audio.setWeatherProfile(state.weather, state.driveMode);
}

function runQuickAction(action) {
  audio.playSwitchClick();
  if (action === 'sipMug') {
    state.warmth = clamp(state.warmth + 4);
    showToast('啜了一口保温杯里的暖茶，暖意 +4');
  } else if (action === 'inspectHerbs') {
    showToast('迷迭香与罗勒长得郁郁葱葱，台面散着淡淡草本清香。');
  } else if (action === 'stretchBreak') {
    state.focus = clamp(state.focus + 5);
    showToast('在皮质转椅上伸了个懒腰，专注 +5');
  } else if (action === 'hugPlush') {
    state.warmth = clamp(state.warmth + 3);
    showToast('把床头的毛绒小熊摆整齐了，卧室暖意 +3');
  } else if (action === 'inspectSoap') {
    showToast('雪松与柑橘沐浴露存量充足，毛巾已经恒温烘干。');
  } else if (action === 'inspectWater') {
    showToast(`车底闭环净水系统运行平稳，当前净水储备 ${state.water}%。`);
  } else if (action === 'dryJacket') {
    showToast('玄关暖风已开启，冲锋衣和户外靴正在烘干中。');
  } else if (action === 'checkSeal') {
    showToast('车尾气密舱锁闭完好，室外 4°C，室内恒温 23°C。');
  } else if (action === 'relaxLounge') {
    state.warmth = clamp(state.warmth + 6);
    showToast('窝进车尾全景卡座看窗外灯火发呆，暖意 +6');
  } else if (action === 'openStatusTab') {
    selectTab('status');
    return;
  } else if (action === 'openAudioTab') {
    selectTab('audio');
    return;
  }
  saveState();
  renderStatusUI();
}

function selectTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach((b) => {
    const active = b.dataset.tab === tabName;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('#menu-sheet .tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `panel-${tabName}`);
  });
}

// ---------- Close-Up Modal System (6+1 Mini-Games) ----------
function openCloseup(id) {
  activeCloseup = id;
  audio.playSwitchClick();
  const modal = document.getElementById('closeup-modal');
  modal.classList.remove('hidden');
  renderCloseup(id);
}

function closeCloseup() {
  activeCloseup = null;
  document.getElementById('closeup-modal').classList.add('hidden');
  document.getElementById('modal-body').innerHTML = '';
}

function renderCloseup(id) {
  const kicker = document.getElementById('modal-kicker');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');

  if (id === 'selfheat') {
    kicker.textContent = '02 开放式小厨房 · 近景特写';
    title.textContent = '自热食品冲泡台';
    let selectedFlavor = '番茄牛腩饭';
    body.innerHTML = `
      <div class="closeup-stage">
        <img class="closeup-img" src="./assets/closeups/closeup_selfheat.png" alt="自热食品近景特写" />
        <div class="steam-layer hidden" id="sh-steam">
          <span class="steam-puff" style="left:26%;animation-delay:0s"></span>
          <span class="steam-puff" style="left:33%;animation-delay:0.55s"></span>
          <span class="steam-puff" style="left:40%;animation-delay:1.1s"></span>
        </div>
      </div>
      <div class="closeup-controls">
        <div class="choice-row" id="sh-flavors">
          <button type="button" class="secondary-btn active" data-f="番茄牛腩饭">🍅 番茄牛腩饭</button>
          <button type="button" class="secondary-btn" data-f="麻辣牛肉锅">🌶️ 麻辣牛肉锅</button>
          <button type="button" class="secondary-btn" data-f="豚骨味噌拉面">🍜 豚骨味噌拉面</button>
        </div>
        <div class="progress-box hidden" id="sh-progress-box">
          <span id="sh-progress-label">发热包嘶嘶冒汽中…</span>
          <div class="meter-track"><div class="meter-fill amber" id="sh-progress-bar" style="width:0%"></div></div>
        </div>
        <div class="action-row">
          <button type="button" class="primary-btn" id="btn-sh-cook">撕包注水加热（库存 ${state.inventory.selfheat}）</button>
          <button type="button" class="secondary-btn" id="btn-feed-cat">🐟 给橘猫开罐头（库存 ${state.inventory.catFood}）</button>
        </div>
      </div>
    `;
    body.querySelectorAll('#sh-flavors button').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedFlavor = btn.dataset.f;
        body.querySelectorAll('#sh-flavors button').forEach((x) => x.classList.toggle('active', x === btn));
        audio.playSwitchClick();
      });
    });
    const cookBtn = body.querySelector('#btn-sh-cook');
    cookBtn.addEventListener('click', () => {
      if (state.inventory.selfheat <= 0) {
        showToast('自热食品库存不足，去叫无人机补货吧！');
        return;
      }
      state.inventory.selfheat--;
      saveState();
      renderStatusUI();
      cookBtn.disabled = true;
      cookBtn.textContent = `正在加热 ${selectedFlavor}…`;
      audio.playSizzle(3.4);
      body.querySelector('#sh-steam').classList.remove('hidden');
      body.querySelector('#sh-progress-box').classList.remove('hidden');
      let pct = 0;
      const t = setInterval(() => {
        pct += 10;
        const bar = document.getElementById('sh-progress-bar');
        const lbl = document.getElementById('sh-progress-label');
        if (!bar) { clearInterval(t); return; }
        bar.style.width = pct + '%';
        lbl.textContent = pct < 100 ? `${selectedFlavor} · 发热包沸腾中 ${pct}%` : `✨ ${selectedFlavor} 热好了！香气扑鼻`;
        if (pct >= 100) {
          clearInterval(t);
          audio.playChime();
          state.warmth = clamp(state.warmth + 18);
          saveState();
          renderStatusUI();
          cookBtn.disabled = false;
          cookBtn.textContent = `再热一份（库存 ${state.inventory.selfheat}）`;
          showToast(`享用了热腾腾的${selectedFlavor}，暖意 +18！`);
        }
      }, 320);
    });
    const catBtn = body.querySelector('#btn-feed-cat');
    catBtn.addEventListener('click', () => {
      if (state.inventory.catFood <= 0) {
        showToast('猫罐头吃完了，快让无人机送一盒吧！');
        return;
      }
      state.inventory.catFood--;
      state.catBond = clamp(state.catBond + 12);
      audio.playPurr();
      saveState();
      renderStatusUI();
      catBtn.textContent = `🐟 给橘猫开罐头（库存 ${state.inventory.catFood}）`;
      showToast('啪嗒打开金枪鱼罐头，卧室里的橘猫开心得直呼噜，亲密 +12！');
    });
    return;
  }

  if (id === 'coffee') {
    kicker.textContent = '03 双屏工作台 · 近景特写';
    title.textContent = '黄铜意式咖啡机';
    let drink = '琥珀焦糖拿铁';
    body.innerHTML = `
      <div class="closeup-stage">
        <img class="closeup-img" src="./assets/closeups/closeup_coffee.png" alt="意式咖啡机近景特写" />
        <div class="steam-layer hidden" id="cf-steam">
          <span class="steam-puff" style="left:45%;animation-delay:0s"></span>
          <span class="steam-puff" style="left:50%;animation-delay:0.6s"></span>
        </div>
      </div>
      <div class="closeup-controls">
        <div class="choice-row" id="cf-drinks">
          <button type="button" class="secondary-btn active" data-d="琥珀焦糖拿铁">☕ 琥珀焦糖拿铁</button>
          <button type="button" class="secondary-btn" data-d="耶加雪菲手冲">🫖 耶加雪菲手冲</button>
          <button type="button" class="secondary-btn" data-d="肉桂热可可">🍫 肉桂热可可</button>
        </div>
        <div class="progress-box hidden" id="cf-progress-box">
          <span id="cf-progress-label">研磨咖啡豆并预浸泡中…</span>
          <div class="meter-track"><div class="meter-fill gold" id="cf-progress-bar" style="width:0%"></div></div>
        </div>
        <div class="action-row">
          <button type="button" class="primary-btn" id="btn-cf-brew">研磨萃取一杯（咖啡豆库存 ${state.inventory.coffeeBeans}）</button>
        </div>
      </div>
    `;
    body.querySelectorAll('#cf-drinks button').forEach((btn) => {
      btn.addEventListener('click', () => {
        drink = btn.dataset.d;
        body.querySelectorAll('#cf-drinks button').forEach((x) => x.classList.toggle('active', x === btn));
        audio.playSwitchClick();
      });
    });
    const brewBtn = body.querySelector('#btn-cf-brew');
    brewBtn.addEventListener('click', () => {
      if (state.inventory.coffeeBeans <= 0) {
        showToast('咖啡豆见底了，去无人机面板补货吧！');
        return;
      }
      state.inventory.coffeeBeans--;
      saveState();
      renderStatusUI();
      brewBtn.disabled = true;
      brewBtn.textContent = `正在萃取 ${drink}…`;
      audio.playCoffeeBrew();
      body.querySelector('#cf-steam').classList.remove('hidden');
      body.querySelector('#cf-progress-box').classList.remove('hidden');
      let pct = 0;
      const t = setInterval(() => {
        pct += 12.5;
        const bar = document.getElementById('cf-progress-bar');
        const lbl = document.getElementById('cf-progress-label');
        if (!bar) { clearInterval(t); return; }
        bar.style.width = Math.min(100, pct) + '%';
        lbl.textContent = pct < 100 ? `${drink} · 黄金油脂萃取中 ${Math.round(pct)}%` : `✨ 一杯热腾腾的${drink}已出杯！`;
        if (pct >= 100) {
          clearInterval(t);
          audio.playChime();
          state.focus = clamp(state.focus + 20);
          state.warmth = clamp(state.warmth + 8);
          saveState();
          renderStatusUI();
          brewBtn.disabled = false;
          brewBtn.textContent = `再萃取一杯（库存 ${state.inventory.coffeeBeans}）`;
          showToast(`端起${drink}，专注 +20，暖意 +8！`);
        }
      }, 300);
    });
    return;
  }

  if (id === 'terminal') {
    kicker.textContent = '03 双屏工作台 · 移动终端特写';
    title.textContent = '双屏行车雷达 · 日记与微委托';
    const droneDotX = state.drone.status === 'enroute'
      ? 235 - Math.round(((state.drone.total - state.drone.eta) / state.drone.total) * 115)
      : 120;
    body.innerHTML = `
      <div class="terminal-dual">
        <div class="term-screen">
          <div class="term-head">
            <span>LEFT · 航线与无人机雷达</span>
            <span>${state.driveMode === 'cruise' ? '62 km/h' : 'CAMP 0 km/h'}</span>
          </div>
          <svg class="radar-svg" viewBox="0 0 280 180">
            <defs>
              <radialGradient id="rg" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="rgba(245,166,73,0.28)" />
                <stop offset="100%" stop-color="rgba(245,166,73,0)" />
              </radialGradient>
            </defs>
            <circle cx="120" cy="92" r="72" fill="url(#rg)" stroke="rgba(245,166,73,0.22)" />
            <circle cx="120" cy="92" r="44" fill="none" stroke="rgba(245,166,73,0.18)" stroke-dasharray="4 4" />
            <path d="M 18 148 Q 75 110 120 92 T 264 36" fill="none" stroke="#f5a649" stroke-width="2.4" stroke-linecap="round" />
            <circle cx="120" cy="92" r="6" fill="#ffcf7c" />
            <text x="129" y="96" fill="#ffcf7c" font-size="10">NOMAD-09</text>
            <circle cx="${droneDotX}" cy="64" r="4.5" fill="#6cc2b3" />
            <text x="${droneDotX - 18}" y="53" fill="#6cc2b3" font-size="9">${state.drone.status === 'enroute' ? 'DRONE ETA ' + state.drone.eta + 's' : 'DRONE DOCKED'}</text>
          </svg>
          <p class="muted-text">当前路段：${(WEATHERS.find(w => w.id === state.weather) || WEATHERS[0]).label} · 信用点余额 ${state.credits} CR</p>
        </div>

        <div class="term-screen">
          <div class="term-head">
            <span>RIGHT · 行车日记 / 远程微委托</span>
            <div style="display:flex;gap:4px">
              <button type="button" class="secondary-btn active" id="rtab-journal" style="padding:3px 8px;font-size:11px">日记</button>
              <button type="button" class="secondary-btn" id="rtab-gigs" style="padding:3px 8px;font-size:11px">微委托</button>
            </div>
          </div>

          <div id="term-journal-pane" style="display:flex;flex-direction:column;gap:7px">
            <textarea class="journal-input" id="journal-input" placeholder="记下此刻窗外的雨声、猫猫或路过的小镇…"></textarea>
            <button type="button" class="primary-btn" id="btn-save-journal">写入行车日记</button>
            <div class="journal-list" id="journal-list"></div>
          </div>

          <div id="term-gigs-pane" class="hidden" style="display:flex;flex-direction:column;gap:7px">
            <p class="muted-text">接几个轻松的远程数据小单，赚取信用点叫无人机送补给。</p>
            <div class="gig-list" id="gig-list"></div>
          </div>
        </div>
      </div>
    `;

    const renderJournal = () => {
      const list = body.querySelector('#journal-list');
      list.innerHTML = state.journal
        .map((j) => `<div class="journal-entry"><span class="journal-time">${j.time}</span>${j.text}</div>`)
        .join('');
    };
    const renderGigs = () => {
      const list = body.querySelector('#gig-list');
      list.innerHTML = '';
      GIGS.forEach((g) => {
        const done = state.completedGigs.includes(g.id);
        const card = document.createElement('div');
        card.className = 'gig-card';
        card.innerHTML = `<span>${g.title} <strong style="color:#ffcf86">+${g.reward} CR</strong></span>`;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = done ? 'secondary-btn' : 'primary-btn';
        b.style.padding = '5px 10px';
        b.style.fontSize = '11px';
        b.disabled = done;
        b.textContent = done ? '已完成' : '完成委托';
        b.addEventListener('click', () => {
          state.credits += g.reward;
          state.completedGigs.push(g.id);
          if (state.completedGigs.length >= GIGS.length) state.completedGigs = [];
          audio.playChime();
          saveState();
          renderStatusUI();
          renderGigs();
          showToast(`完成「${g.title}」，入账 +${g.reward} CR！`);
        });
        card.appendChild(b);
        list.appendChild(card);
      });
    };
    renderJournal();
    renderGigs();

    body.querySelector('#rtab-journal').addEventListener('click', (e) => {
      e.target.classList.add('active');
      body.querySelector('#rtab-gigs').classList.remove('active');
      body.querySelector('#term-journal-pane').classList.remove('hidden');
      body.querySelector('#term-gigs-pane').classList.add('hidden');
    });
    body.querySelector('#rtab-gigs').addEventListener('click', (e) => {
      e.target.classList.add('active');
      body.querySelector('#rtab-journal').classList.remove('active');
      body.querySelector('#term-gigs-pane').classList.remove('hidden');
      body.querySelector('#term-journal-pane').classList.add('hidden');
    });
    body.querySelector('#btn-save-journal').addEventListener('click', () => {
      const inp = body.querySelector('#journal-input');
      const txt = inp.value.trim();
      if (!txt) return;
      const now = new Date();
      const stamp = `今日 ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      state.journal.unshift({ time: stamp, text: txt });
      inp.value = '';
      audio.playSwitchClick();
      saveState();
      renderJournal();
      showToast('已记入行车日记。');
    });
    return;
  }

  if (id === 'cockpit') {
    kicker.textContent = '01 驾驶室 · 中控特写';
    title.textContent = '中控仪表与车外路段氛围';
    body.innerHTML = `
      <div class="closeup-stage">
        <img class="closeup-img" src="./assets/closeups/closeup_cockpit.png" alt="驾驶室中控近景特写" />
      </div>
      <div class="closeup-controls">
        <div class="action-row">
          <button type="button" class="secondary-btn ${state.driveMode === 'cruise' ? 'active' : ''}" id="btn-mode-cruise">🛣️ 自动驾驶巡航</button>
          <button type="button" class="secondary-btn ${state.driveMode === 'camp' ? 'active' : ''}" id="btn-mode-camp">⛺ 靠边安全扎营</button>
          <button type="button" class="secondary-btn ${state.wipersOn ? 'active' : ''}" id="btn-wipers">🌧️ 雨刷：${state.wipersOn ? '开启' : '关闭'}</button>
        </div>
        <div class="choice-row" id="weather-choices">
          ${WEATHERS.map((w) => `<button type="button" class="secondary-btn ${state.weather === w.id ? 'active' : ''}" data-w="${w.id}">${w.label}</button>`).join('')}
        </div>
        <p class="muted-text" id="weather-desc">${(WEATHERS.find((w) => w.id === state.weather) || WEATHERS[0]).desc}</p>
      </div>
    `;
    body.querySelector('#btn-mode-cruise').addEventListener('click', () => setDriveMode('cruise'));
    body.querySelector('#btn-mode-camp').addEventListener('click', () => setDriveMode('camp'));
    body.querySelector('#btn-wipers').addEventListener('click', () => {
      state.wipersOn = !state.wipersOn;
      audio.playSwitchClick();
      saveState(); renderCloseup('cockpit');
    });
    body.querySelectorAll('#weather-choices button').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.weather = btn.dataset.w;
        audio.playSwitchClick();
        saveState(); renderSceneUI(); renderStatusUI(); renderCloseup('cockpit');
        const w = WEATHERS.find((x) => x.id === state.weather);
        showToast(`车外路段已切换：${w.label}`);
      });
    });
    return;
  }

  if (id === 'cat') {
    kicker.textContent = '04 温馨卧室 · 近景特写';
    title.textContent = '轻抚熟睡橘猫 & 灯珠串调光';
    const filterMap = {
      steady: 'brightness(1)',
      campfire: 'brightness(1.06) saturate(1.18) sepia(0.1)',
      night: 'brightness(0.76) contrast(1.08)',
    };
    body.innerHTML = `
      <div class="closeup-stage" id="cat-stage">
        <img class="closeup-img" id="cat-img" src="./assets/closeups/closeup_cat.png" alt="熟睡橘猫近景特写" style="filter:${filterMap[state.fairyMode]};transition:filter 0.35s ease" />
        <div class="cat-hit-area" id="cat-hit" title="点击轻抚橘猫"></div>
      </div>
      <div class="closeup-controls">
        <p class="muted-text" id="cat-feedback">点一点画面里的橘猫轻轻撸毛（当前亲密度 ${state.catBond}/100）。</p>
        <div class="choice-row" id="fairy-choices">
          <button type="button" class="secondary-btn ${state.fairyMode === 'steady' ? 'active' : ''}" data-m="steady">✨ 暖琥珀常亮</button>
          <button type="button" class="secondary-btn ${state.fairyMode === 'campfire' ? 'active' : ''}" data-m="campfire">🔥 篝火微闪</button>
          <button type="button" class="secondary-btn ${state.fairyMode === 'night' ? 'active' : ''}" data-m="night">🌙 深夜低光</button>
        </div>
      </div>
    `;
    const moods = [
      '橘猫发出了满足的呼噜呼噜声，耳朵轻轻抖了一下。',
      '它把小爪子往针织毛毯里缩了缩，蜷得更圆了。',
      '橘猫蹭了蹭你的指尖，又继续发出绵长的 Zzz…',
    ];
    body.querySelector('#cat-hit').addEventListener('click', (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const p = document.createElement('span');
      p.className = 'cat-float';
      p.textContent = Math.random() > 0.4 ? '💛 呼噜~' : 'Zzz ✨';
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      body.querySelector('#cat-stage').appendChild(p);
      setTimeout(() => p.remove(), 1250);

      audio.playPurr();
      state.catBond = clamp(state.catBond + 5);
      state.warmth = clamp(state.warmth + 2);
      saveState();
      renderStatusUI();
      body.querySelector('#cat-feedback').textContent =
        moods[Math.floor(Math.random() * moods.length)] + `（亲密度 ${state.catBond}/100）`;
    });
    body.querySelectorAll('#fairy-choices button').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fairyMode = btn.dataset.m;
        audio.playSwitchClick();
        saveState();
        body.querySelector('#cat-img').style.filter = filterMap[state.fairyMode];
        body.querySelectorAll('#fairy-choices button').forEach((x) => x.classList.toggle('active', x === btn));
        showToast(`灯珠串已切换：${btn.textContent.trim()}`);
      });
    });
    return;
  }

  if (id === 'mirror') {
    kicker.textContent = '05 天窗淋浴间 · 近景特写';
    title.textContent = '雾气镜面涂鸦 & 天窗听雨';
    body.innerHTML = `
      <div class="closeup-stage">
        <img class="closeup-img" src="./assets/closeups/closeup_mirror.png" alt="淋浴间镜面近景特写" />
        <canvas class="fog-canvas" id="fog-canvas" width="960" height="540"></canvas>
      </div>
      <div class="closeup-controls">
        <p class="muted-text">用鼠标或手指直接在起雾的镜面上划开水痕画画、写字，听雨滴轻敲头顶天窗。</p>
        <div class="action-row">
          <button type="button" class="primary-btn" id="btn-fog-steam">♨️ 开热水起雾</button>
          <button type="button" class="secondary-btn" id="btn-fog-clear">🧽 一键擦净镜面</button>
        </div>
        <label class="slider-row">
          <span>天窗雨声</span>
          <input type="range" id="modal-rain-slider" min="0" max="100" value="${Math.round(audio.volumes.rain * 100)}" />
        </label>
      </div>
    `;
    const canvas = body.querySelector('#fog-canvas');
    const ctx = canvas.getContext('2d');
    const applyFog = () => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Soft translucent steam focused on mirror glass center
      const grad = ctx.createRadialGradient(480, 260, 40, 480, 260, 380);
      grad.addColorStop(0, 'rgba(235, 232, 224, 0.72)');
      grad.addColorStop(0.65, 'rgba(225, 222, 214, 0.45)');
      grad.addColorStop(1, 'rgba(220, 215, 206, 0.12)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };
    applyFog();

    let drawing = false;
    const wipeAt = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;
      ctx.globalCompositeOperation = 'destination-out';
      const brush = ctx.createRadialGradient(x, y, 4, x, y, 24);
      brush.addColorStop(0, 'rgba(0,0,0,0.95)');
      brush.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = brush;
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();
    };
    canvas.addEventListener('pointerdown', (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      wipeAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (drawing) wipeAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointerup', () => { drawing = false; });
    canvas.addEventListener('pointercancel', () => { drawing = false; });

    body.querySelector('#btn-fog-steam').addEventListener('click', () => {
      audio.playWaterMist();
      applyFog();
      showToast('温润的热水蒸汽重新蒙上了镜面。');
    });
    body.querySelector('#btn-fog-clear').addEventListener('click', () => {
      audio.playSwitchClick();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      showToast('镜面已擦拭干净。');
    });
    body.querySelector('#modal-rain-slider').addEventListener('input', (e) => {
      const v = Number(e.target.value) / 100;
      audio.setVolume('rain', v);
      document.getElementById('vol-rain').value = e.target.value;
    });
    return;
  }

  if (id === 'drone') {
    kicker.textContent = '06 收纳仓 & 07 回收玄关 · 近景特写';
    title.textContent = '送货无人机下单与拆箱坞';
    const pct = state.drone.status === 'enroute'
      ? Math.round(((state.drone.total - state.drone.eta) / state.drone.total) * 100)
      : state.drone.status === 'arrived' ? 100 : 0;

    body.innerHTML = `
      <div class="closeup-stage">
        <img class="closeup-img" src="./assets/closeups/closeup_drone.png" alt="无人机投递舱近景特写" />
      </div>
      <div class="closeup-controls">
        <div class="progress-box">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span id="modal-drone-label">${
              state.drone.status === 'enroute'
                ? `🚁 无人机配送中：${state.drone.packName}（剩余 ${state.drone.eta}s）`
                : state.drone.status === 'arrived'
                  ? `📦 已抵达投递舱：${state.drone.packName}，请点击拆箱！`
                  : `无人机在坞待命 · 余额 ${state.credits} CR`
            }</span>
            <strong>${pct}%</strong>
          </div>
          <div class="meter-track"><div class="meter-fill amber" style="width:${pct}%"></div></div>
        </div>

        ${state.drone.status === 'arrived' ? `
          <button type="button" class="primary-btn full-w" id="btn-unbox-now">📦 拆开补给箱并整理入库</button>
        ` : `
          <div class="choice-row" id="drone-order-list">
            ${DRONE_PACKS.map((p) => `
              <button type="button" class="secondary-btn" data-pack="${p.id}" ${state.drone.status === 'enroute' || state.credits < p.cost ? 'disabled' : ''}>
                <div><strong>${p.name}</strong> · ${p.cost} CR</div>
                <div style="font-size:11px;color:#b7a590;margin-top:2px">${p.desc}</div>
              </button>
            `).join('')}
          </div>
        `}
      </div>
    `;

    const unboxBtn = body.querySelector('#btn-unbox-now');
    if (unboxBtn) {
      unboxBtn.addEventListener('click', () => {
        const pack = DRONE_PACKS.find((p) => p.id === state.drone.packId);
        if (pack) {
          if (pack.grant.selfheat) state.inventory.selfheat += pack.grant.selfheat;
          if (pack.grant.coffeeBeans) state.inventory.coffeeBeans += pack.grant.coffeeBeans;
          if (pack.grant.catFood) state.inventory.catFood += pack.grant.catFood;
          if (pack.grant.fuelCell) state.inventory.fuelCell += pack.grant.fuelCell;
          if (pack.grant.fuelBoost) state.fuel = clamp(state.fuel + pack.grant.fuelBoost);
          if (pack.grant.catBoost) state.catBond = clamp(state.catBond + pack.grant.catBoost);
        }
        const name = state.drone.packName;
        state.drone = { status: 'idle', eta: 0, total: 10, packId: null, packName: '' };
        audio.playChime();
        saveState();
        renderStatusUI();
        renderCloseup('drone');
        showToast(`已拆开「${name}」，全部物资整齐入库！`);
      });
    } else {
      body.querySelectorAll('#drone-order-list button').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pack = DRONE_PACKS.find((p) => p.id === btn.dataset.pack);
          if (!pack || state.credits < pack.cost) return;
          state.credits -= pack.cost;
          state.drone = { status: 'enroute', eta: 10, total: 10, packId: pack.id, packName: pack.name };
          audio.playSwitchClick();
          saveState();
          renderStatusUI();
          renderCloseup('drone');
          showToast(`已派发无人机运送「${pack.name}」，10 秒后送达玄关！`);
        });
      });
    }
  }
}

// ---------- Global Drone & Energy Ticker ----------
let energyTick = 0;
setInterval(() => {
  energyTick += 1;
  if (state.driveMode === 'cruise' && energyTick % 45 === 0 && state.fuel > 5) {
    state.fuel = clamp(state.fuel - 1, 5, 100);
    saveState();
    renderStatusUI();
  } else if (state.driveMode === 'camp' && energyTick % 60 === 0 && state.fuel < 100) {
    state.fuel = clamp(state.fuel + 1, 0, 100);
    saveState();
    renderStatusUI();
  }
  if (state.drone.status === 'enroute') {
    state.drone.eta = Math.max(0, state.drone.eta - 1);
    if (state.drone.eta === 0) {
      state.drone.status = 'arrived';
      audio.playChime();
      showToast(`📦 无人机已将「${state.drone.packName}」送达车尾玄关！`);
    }
    saveState();
    renderStatusUI();
    if (activeCloseup === 'drone' || activeCloseup === 'terminal') {
      renderCloseup(activeCloseup);
    }
  }
}, 1000);

// ---------- Init & Event Wiring ----------
function init() {
  // Build 8-scene strip
  const strip = document.getElementById('scene-strip');
  SCENES.forEach((s, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'scene-btn';
    b.innerHTML = `<span class="scene-btn-idx">${s.num}</span><span class="scene-btn-name">${s.short}</span>`;
    b.addEventListener('click', () => switchScene(idx));
    strip.appendChild(b);
  });

  // Build All Closeups Grid
  const grid = document.getElementById('all-closeups-grid');
  CLOSEUP_META.forEach((m) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mini-launch';
    b.innerHTML = `<span>${m.icon}</span><span>${m.label}</span>`;
    b.addEventListener('click', () => openCloseup(m.id));
    grid.appendChild(b);
  });

  // Build Audio Track List
  const tList = document.getElementById('track-list');
  TRACKS.forEach((t, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'secondary-btn' + (idx === 0 ? ' active' : '');
    b.innerHTML = `<span>${t.title}</span><span class="track-meta">${t.artist} · ${t.license}</span>`;
    b.addEventListener('click', () => audio.setTrack(idx));
    tList.appendChild(b);
  });

  // Tabs
  document.querySelectorAll('.tab-btn').forEach((b) => {
    b.addEventListener('click', () => selectTab(b.dataset.tab));
  });

  // Topbar & Stage Controls
  const chipDriveBtn = document.getElementById('chip-drive');
  if (chipDriveBtn) {
    chipDriveBtn.addEventListener('click', () => setDriveMode(state.driveMode === 'cruise' ? 'camp' : 'cruise'));
  }
  document.getElementById('btn-hotspots').addEventListener('click', () => {
    state.pureMode = !state.pureMode;
    state.showHotspots = !state.pureMode;
    saveState();
    renderSceneUI();
    renderStatusUI();
  });

  const fmtTime = (s) => {
    if (!Number.isFinite(s) || s < 0) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return m + ':' + String(sec).padStart(2, '0');
  };

  const renderPlayer = (snap) => {
    const t = snap.track;
    document.getElementById('np-title').textContent = t.title;
    document.getElementById('np-meta').textContent = snap.error
      ? '这首暂时没加载出来，可以换下一首'
      : snap.loading && snap.wanted
        ? `${t.artist} · ${t.license} · 加载中…`
        : `${t.artist} · ${t.license}`;
    document.getElementById('np-time').textContent = fmtTime(snap.currentTime);
    document.getElementById('np-dur').textContent = fmtTime(snap.duration);
    const pct = snap.duration > 0 ? Math.min(100, (snap.currentTime / snap.duration) * 100) : 0;
    document.getElementById('np-bar').style.width = pct + '%';
    const playBtn = document.getElementById('btn-play-track');
    playBtn.textContent = snap.wanted && !snap.error ? '❚❚ 暂停' : '▶ 播放';
    document.getElementById('btn-loop-mode').textContent = snap.loopOne ? '单曲循环' : '顺序连播';
    document.getElementById('btn-loop-mode').classList.toggle('active', snap.loopOne);
    tList.querySelectorAll('button').forEach((x, i) => x.classList.toggle('active', i === snap.index));

    const soundOn = snap.ambientOn || snap.wanted;
    document.getElementById('btn-audio').classList.toggle('active', soundOn);
    const badge = document.getElementById('audio-state-badge');
    if (snap.error) badge.textContent = '加载失败';
    else if (snap.loading && snap.wanted) badge.textContent = '加载中';
    else if (snap.playing) badge.textContent = '播放中';
    else if (snap.ambientOn) badge.textContent = '仅环境音';
    else badge.textContent = '未开启';
    document.getElementById('btn-audio-toggle-big').textContent = soundOn ? '暂停音乐与环境音' : '开启音乐 + 环境音';
  };

  audio.onChange(renderPlayer);
  renderPlayer(audio.snapshot());

  const toggleAudioUI = () => {
    audio.toggle();
    audio.setWeatherProfile(state.weather, state.driveMode);
    renderPlayer(audio.snapshot());
  };
  document.getElementById('btn-play-track').addEventListener('click', () => {
    audio.toggleMusic();
    audio.setWeatherProfile(state.weather, state.driveMode);
  });
  document.getElementById('btn-prev-track').addEventListener('click', () => audio.prev());
  document.getElementById('btn-next-track').addEventListener('click', () => audio.next());
  document.getElementById('btn-loop-mode').addEventListener('click', () => audio.toggleLoopMode());
  document.getElementById('btn-audio').addEventListener('click', toggleAudioUI);
  document.getElementById('btn-audio-toggle-big').addEventListener('click', toggleAudioUI);

  ['music', 'vinyl', 'rain', 'engine'].forEach((k) => {
    document.getElementById(`vol-${k}`).addEventListener('input', (e) => {
      audio.setVolume(k, Number(e.target.value) / 100);
    });
  });

  document.getElementById('btn-open-drone-from-drawer').addEventListener('click', () => openCloseup('drone'));
  document.getElementById('chip-drone-alert').addEventListener('click', () => openCloseup('drone'));

  // Modal Close
  document.getElementById('btn-close-modal').addEventListener('click', closeCloseup);
  document.getElementById('closeup-modal').addEventListener('click', (e) => {
    if (e.target.id === 'closeup-modal') closeCloseup();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeCloseup) closeCloseup();
  });

  wireImmersiveUI();

  // Initial Load
  switchScene(state.sceneIndex, true);
  renderStatusUI();
}

init();


// ---------- Immersive HUD, sheets, drag-to-pan ----------
let openSheetId = null;

function openSheet(id) {
  closeSheets();
  const sheet = document.getElementById(id);
  if (!sheet) return;
  sheet.classList.remove('hidden');
  document.getElementById('sheet-backdrop').classList.remove('hidden');
  openSheetId = id;
}

function closeSheets() {
  ['menu-sheet', 'audio-sheet'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });
  const bd = document.getElementById('sheet-backdrop');
  if (bd) bd.classList.add('hidden');
  openSheetId = null;
}

function wireImmersiveUI() {
  // Room overview inside menu
  const roomGrid = document.getElementById('room-grid');
  if (roomGrid) {
    SCENES.forEach((s, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'scene-btn';
      b.innerHTML = `<span class="scene-btn-idx">${s.num}</span><span class="scene-btn-name">${s.short}</span>`;
      b.addEventListener('click', () => { switchScene(idx); closeSheets(); });
      roomGrid.appendChild(b);
    });
  }

  // 🎵 opens the audio sheet (playback itself is controlled inside / mini player)
  const audioBtn = document.getElementById('btn-audio');
  audioBtn.replaceWith(audioBtn.cloneNode(true));
  document.getElementById('btn-audio').addEventListener('click', () => {
    if (openSheetId === 'audio-sheet') closeSheets();
    else openSheet('audio-sheet');
  });
  document.getElementById('btn-menu').addEventListener('click', () => {
    if (openSheetId === 'menu-sheet') closeSheets();
    else openSheet('menu-sheet');
  });
  document.getElementById('btn-close-menu').addEventListener('click', closeSheets);
  document.getElementById('btn-close-audio').addEventListener('click', closeSheets);
  document.getElementById('sheet-backdrop').addEventListener('click', closeSheets);

  // Mini player
  document.getElementById('btn-mini-play').addEventListener('click', () => {
    audio.toggleMusic();
    audio.setWeatherProfile(state.weather, state.driveMode);
  });
  document.getElementById('btn-mini-next').addEventListener('click', () => audio.next());
  document.getElementById('btn-mini-open').addEventListener('click', () => openSheet('audio-sheet'));
  audio.onChange((snap) => {
    document.getElementById('mini-track').textContent = snap.track.title;
    document.getElementById('btn-mini-play').textContent = snap.wanted && !snap.error ? '❚❚' : '▶';
    document.getElementById('btn-audio').classList.toggle('is-playing', !!snap.playing);
  });
  const snap0 = audio.snapshot();
  document.getElementById('mini-track').textContent = snap0.track.title;

  // Primary CTA
  document.getElementById('btn-primary-closeup').addEventListener('click', () => {
    const scene = SCENES[state.sceneIndex];
    const p = PRIMARY_CLOSEUP[scene.id];
    if (p) openCloseup(p.id);
  });

  // Esc closes sheets first
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openSheetId) closeSheets();
  }, true);

  // Drag to pan
  const stage = document.getElementById('stage-frame');
  let drag = null;
  let suppressClick = false;

  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target.closest('button')) return;
    const edge = 20;
    if (e.clientX < edge || e.clientX > window.innerWidth - edge) return;
    drag = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      startPan: panView.x,
      active: false,
      overscroll: 0,
    };
  });

  stage.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.active) {
      if (Math.hypot(dx, dy) < 5) return;
      if (Math.abs(dx) <= 1.15 * Math.abs(dy)) { drag = null; return; }
      drag.active = true;
      stage.classList.add('is-dragging');
      // Do not capture the pointer: touch pointers are implicitly captured by the
      // hit target, and re-capturing fires lostpointercapture mid-gesture.
    }
    const L = panLimit();
    if (L <= 0) {
      drag.overscroll = dx;
      return;
    }
    const raw = drag.startPan + dx;
    const clamped = Math.min(0, Math.max(-L, raw));
    drag.overscroll = raw - clamped;
    panView.x = clamped;
    applyPanTransform();
    drag.lastX = e.clientX;
  });

  const endDrag = (e) => {
    if (!drag || (e && e.pointerId !== undefined && e.pointerId !== drag.id)) return;
    const d = drag;
    drag = null;
    stage.classList.remove('is-dragging');
    if (!d.active) return;
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 0);
    const L = panLimit();
    if (L <= 0) return;
    // Clamp strictly within current room; room switching is only via bottom buttons or menu
    panView.x = Math.min(0, Math.max(-L, panView.x));
    applyPanTransform();
    state.panHintSeen = true;
    const hint = document.getElementById('pan-hint');
    if (hint) hint.classList.add('hidden');
    rememberPan();
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  window.addEventListener('pointerup', endDrag);
  stage.addEventListener('click', (e) => {
    if (suppressClick) { e.stopPropagation(); e.preventDefault(); }
  }, true);

  window.addEventListener('resize', () => layoutPanCanvas(true));
  window.addEventListener('orientationchange', () => setTimeout(() => layoutPanCanvas(true), 120));
  layoutPanCanvas(true);
}
