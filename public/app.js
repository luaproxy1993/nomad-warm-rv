(function (global) {
  'use strict';

  var NomadAudio = global.NomadAudio;
  var TRACKS = global.NOMAD_TRACKS;
  var Icons = global.NomadIcons;

  function ico(name, size) {
    return Icons ? Icons.svg(name, size || 16) : '';
  }

  const STORAGE_KEY = 'nomad09_rv_state_v1';

  const WEATHERS = [
    { id: 'rain_pine', label: '雨夜松林营地', desc: '细雨轻落在静谧松林营地，低矮灯桩在湿润地面上映出暖光。' },
    { id: 'snow_pass', label: '雪夜松林营地', desc: '细雪轻轻落在营地松枝上，车内暖风把寒意隔在窗外。' },
    { id: 'coast_dusk', label: '海岸黄昏营地', desc: '房车停在海岸边，晚霞与远处港湾暖灯静静亮着。' },
    { id: 'aurora_camp', label: '极光荒野营地', desc: '静谧荒原上空泛起淡绿微光，适合停靠扎营发呆。' },
  ];

  const SCENES = [
    {
      id: 'rv01_cockpit',
      num: '01',
      name: '驾驶室',
      short: '驾驶室',
      desc: '全景挡风窗 · 暖琥珀中控',
      story: '房车已稳稳停靠在雨夜松林营地空地上，挡风窗外松影静谧、低矮营灯微亮，车内暖饮正冒着白气。',
      video: './videos/rv01_cockpit_camp.mp4',
      poster: './assets/scenes/rv01_cockpit_camp.png',
      hotspots: [
        { x: 44, y: 58, label: '营地中控', closeup: 'cockpit' },
        { x: 32, y: 26, label: '营地窗外氛围', closeup: 'cockpit' },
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
      video: './videos/rv02_kitchen_camp.mp4',
      poster: './assets/scenes/rv02_kitchen.png',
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
      video: './videos/rv03_desk_camp.mp4',
      poster: './assets/scenes/rv03_desk.png',
      hotspots: [
        { x: 54, y: 44, label: '双屏终端 · 4频道电波', closeup: 'terminal' },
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
      video: './videos/rv04_bedroom_camp.mp4',
      poster: './assets/scenes/rv04_bedroom.png',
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
      video: './videos/rv05_shower_camp.mp4',
      poster: './assets/scenes/rv05_shower.png',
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
      video: './videos/rv06_storage_camp.mp4',
      poster: './assets/scenes/rv06_storage.png',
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
      video: './videos/rv07_airlock_camp.mp4',
      poster: './assets/scenes/rv07_airlock.png',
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
      video: './videos/rv08_lounge_camp.mp4',
      poster: './assets/scenes/rv08_lounge.png',
      hotspots: [
        { x: 56, y: 56, label: '调节 Lofi 黑胶音景', action: 'openAudioTab' },
        { x: 38, y: 32, label: '营地窗外氛围', closeup: 'cockpit' },
        { x: 20, y: 72, label: '窝进卡座发呆', action: 'relaxLounge' },
      ],
    },
  ];

  const CLOSEUP_META = [
    { id: 'selfheat', icon: 'meal', label: '自热食品' },
    { id: 'coffee', icon: 'coffee', label: '咖啡萃取' },
    { id: 'terminal', icon: 'terminal', label: '双屏终端' },
    { id: 'cockpit', icon: 'console', label: '营地中控' },
    { id: 'cat', icon: 'cat', label: '撸猫调灯' },
    { id: 'mirror', icon: 'mirror', label: '雾气镜涂鸦' },
    { id: 'drone', icon: 'crate', label: '无人机补给' },
  ];

  const PRIMARY_CLOSEUP = {
    rv01_cockpit: { id: 'cockpit', label: '营地中控' },
    rv02_kitchen: { id: 'selfheat', label: '自热食品' },
    rv03_desk: { id: 'terminal', label: '短波终端' },
    rv04_bedroom: { id: 'cat', label: '近景撸猫' },
    rv05_shower: { id: 'mirror', label: '雾气镜涂鸦' },
    rv06_storage: { id: 'drone', label: '无人机补给' },
    rv07_airlock: { id: 'drone', label: '无人机补给' },
    rv08_lounge: { id: 'cockpit', label: '营地氛围' },
  };

  const DEFAULT_STATE = {
    sceneIndex: 0,
    weather: 'rain_pine',
    campLanterns: true,
    defrostOn: false,
    roofGlow: true,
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
      status: 'idle',
      eta: 0,
      total: 10,
      packId: null,
      packName: '',
    },
    journal: [
      { time: '今日 20:45', text: '穿过松林盘山道时下起了细雨，车内恒温 23°C，橘猫在毛毯上睡得很沉。' },
    ],
    completedGigs: [],
    recentActions: [],
  };

  const GIGS = [
    { id: 'gig_buoy', title: '校准松林气象浮标遥测', reward: 45 },
    { id: 'gig_map', title: '整理海岸营地离线图谱', reward: 55 },
    { id: 'gig_log', title: '归档夜航自动驾驶日志', reward: 40 },
    { id: 'gig_grid', title: '微调固态电池均衡曲线', reward: 60 },
  ];

  const DRONE_PACKS = [
    { id: 'combo', icon: 'crate', name: '暖屋综合补给箱', cost: 50, desc: '自热餐 +2 · 咖啡豆 +2 · 猫罐头 +2', grant: { selfheat: 2, coffeeBeans: 2, catFood: 2 } },
    { id: 'fuel', icon: 'battery', name: '固态能源燃料棒', cost: 60, desc: '房车能源 +16% · 燃料棒 +1', grant: { fuelCell: 1, fuelBoost: 16 } },
    { id: 'catpack', icon: 'fish', name: '金枪鱼猫罐头盒', cost: 30, desc: '猫罐头 +3 · 橘猫好感 +5', grant: { catFood: 3, catBoost: 5 } },
  ];

  function cloneObj(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeState(parsed) {
    var base = cloneObj(DEFAULT_STATE);
    if (!parsed || typeof parsed !== 'object') return base;
    var merged = Object.assign({}, base, parsed);
    merged.inventory = Object.assign({}, DEFAULT_STATE.inventory, parsed.inventory || {});
    merged.drone = Object.assign({}, DEFAULT_STATE.drone, parsed.drone || {});
    if (!Array.isArray(merged.recentActions)) merged.recentActions = [];
    if (merged && 'driveMode' in merged) delete merged.driveMode;
    return merged;
  }

  function recordRecentAction(text) {
    if (!Array.isArray(state.recentActions)) state.recentActions = [];
    state.recentActions.push(text);
    if (state.recentActions.length > 6) {
      state.recentActions = state.recentActions.slice(-6);
    }
  }

  let state = cloneObj(DEFAULT_STATE);
  const audio = new NomadAudio();
  let activeVideoSlot = 'a';
  let activeCloseup = null;
  let toastTimer = null;
  let saveTimer = null;

  function saveState() {
    if (!global.NomadXhs) return;
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      global.NomadXhs.setStorage(STORAGE_KEY, state);
    }, 150);
  }

  function clamp(v, min, max) {
    var lo = min === undefined ? 0 : min;
    var hi = max === undefined ? 100 : max;
    return Math.max(lo, Math.min(hi, Math.round(v)));
  }

  function showToast(msg) {
    const el = document.getElementById('stage-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('show');
    }, 2600);
  }

  // ---------- Segmented Square Volume Control (OPTIONS style) ----------
  const SEG_STEPS = 8;
  const segSyncFns = {};

  function renderSegmentedControl(container, initialVal01, onChange) {
    if (!container) return function () {};
    container.innerHTML = '';

    var minusBtn = document.createElement('button');
    minusBtn.type = 'button';
    minusBtn.className = 'seg-btn';
    minusBtn.setAttribute('aria-label', '降低音量');
    minusBtn.innerHTML = ico('minus', 12);

    var cellsWrap = document.createElement('div');
    cellsWrap.className = 'seg-cells';
    var cells = [];
    for (var i = 1; i <= SEG_STEPS; i++) {
      (function (stepIdx) {
        var c = document.createElement('button');
        c.type = 'button';
        c.className = 'seg-cell';
        c.setAttribute('aria-label', '音量格 ' + stepIdx + '/' + SEG_STEPS);
        c.addEventListener('click', function () {
          var nextVal = stepIdx / SEG_STEPS;
          updateVisual(nextVal);
          onChange(nextVal);
        });
        cells.push(c);
        cellsWrap.appendChild(c);
      })(i);
    }

    var plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.className = 'seg-btn';
    plusBtn.setAttribute('aria-label', '提高音量');
    plusBtn.innerHTML = ico('plus', 12);

    var curSteps = Math.round(initialVal01 * SEG_STEPS);

    function updateVisual(val01) {
      curSteps = Math.max(0, Math.min(SEG_STEPS, Math.round(val01 * SEG_STEPS)));
      for (var j = 0; j < cells.length; j++) {
        cells[j].classList.toggle('filled', j < curSteps);
      }
    }

    minusBtn.addEventListener('click', function () {
      var next = Math.max(0, curSteps - 1) / SEG_STEPS;
      updateVisual(next);
      onChange(next);
    });

    plusBtn.addEventListener('click', function () {
      var next = Math.min(SEG_STEPS, curSteps + 1) / SEG_STEPS;
      updateVisual(next);
      onChange(next);
    });

    container.appendChild(minusBtn);
    container.appendChild(cellsWrap);
    container.appendChild(plusBtn);
    updateVisual(initialVal01);

    return updateVisual;
  }

  // ---------- Pan canvas (drag to look around, strictly locked to current room) ----------
  const panView = { x: 0, canvasW: 0, stageW: 0, stageH: 0 };
  let panMomentumFrame = 0;
  let panLayoutVersion = 0;

  function panNow() {
    return global.performance && typeof global.performance.now === 'function'
      ? global.performance.now() : Date.now();
  }

  function stopPanMomentum(save) {
    if (!panMomentumFrame) return false;
    global.cancelAnimationFrame(panMomentumFrame);
    panMomentumFrame = 0;
    if (save !== false) rememberPan();
    return true;
  }

  function startPanMomentum(initialVelocity) {
    stopPanMomentum(false);
    let vx = Math.max(-2.4, Math.min(2.4, initialVelocity));
    const L0 = panLimit();
    if (L0 <= 0 || Math.abs(vx) <= 0.08) return;
    if ((vx < 0 && panView.x <= -L0) || (vx > 0 && panView.x >= 0)) return;
    if (typeof global.requestAnimationFrame !== 'function' || typeof global.cancelAnimationFrame !== 'function') return;

    const sceneIndex = state.sceneIndex;
    const decayRate = -Math.log(0.945) / 16.67;
    let lastTime = panNow();

    function tick() {
      panMomentumFrame = 0;
      if (state.sceneIndex !== sceneIndex) return;
      const now = panNow();
      const dt = Math.max(0, now - lastTime);
      lastTime = now;
      const L = panLimit();
      // Exact displacement for exponential damping, independent of frame rate.
      const decay = Math.exp(-decayRate * dt);
      const next = panView.x + vx * (1 - decay) / decayRate;
      vx *= decay;
      panView.x = Math.min(0, Math.max(-L, next));
      applyPanTransform();

      if (L <= 0 || next <= -L || next >= 0 || Math.abs(vx) < 0.015) {
        rememberPan();
        return;
      }
      panMomentumFrame = global.requestAnimationFrame(tick);
    }
    panMomentumFrame = global.requestAnimationFrame(tick);
  }

  function isLandscapeRotated() {
    return document.body.classList.contains('landscape-rotated');
  }

  function getViewportSize() {
    const w = window.innerWidth || document.documentElement.clientWidth;
    const h = window.innerHeight || document.documentElement.clientHeight;
    return isLandscapeRotated() ? { w: h, h: w } : { w: w, h: h };
  }

  function visualPoint(e) {
    return isLandscapeRotated() ? { x: e.clientY, y: -e.clientX } : { x: e.clientX, y: e.clientY };
  }

  function localElementPoint(el, clientX, clientY) {
    const rect = el.getBoundingClientRect();
    if (isLandscapeRotated()) {
      return {
        x: (clientY - rect.top) / (rect.height || 1),
        y: (rect.right - clientX) / (rect.width || 1),
      };
    }
    return {
      x: (clientX - rect.left) / (rect.width || 1),
      y: (clientY - rect.top) / (rect.height || 1),
    };
  }

  function syncViewportRotation() {
    const w = window.innerWidth || document.documentElement.clientWidth;
    const h = window.innerHeight || document.documentElement.clientHeight;
    if (isLandscapeRotated() && w >= h) {
      document.body.classList.remove('landscape-rotated');
    }
    const vp = document.getElementById('app-viewport');
    const root = document.documentElement;
    if (vp && isLandscapeRotated()) {
      root.style.setProperty('--vp-w', h + 'px');
      root.style.setProperty('--vp-h', w + 'px');
      const cs = window.getComputedStyle(root);
      const physicalTop = parseFloat(cs.getPropertyValue('--xhs-top-offset')) || 0;
      const physicalBottom = parseFloat(cs.getPropertyValue('--xhs-bottom-offset')) || 0;
      // Clockwise rotation maps the physical top edge to the local left edge.
      root.style.setProperty('--rot-safe-left', Math.ceil(12 + physicalTop) + 'px');
      root.style.setProperty('--rot-safe-right', Math.ceil(12 + physicalBottom) + 'px');
    }
    updateRotationSafeAreas();
    const btn = document.getElementById('btn-rotate');
    if (btn) {
      btn.classList.toggle('active', isLandscapeRotated());
      btn.setAttribute('aria-pressed', String(isLandscapeRotated()));
    }
    if (document.body.classList.contains('immersive')) {
      const stage = document.getElementById('stage-frame');
      if (stage) stage.classList.remove('is-dragging');
    }
  }

  function setLandscapeRotated(on) {
    if (on && window.innerWidth >= window.innerHeight) return false;
    if (isLandscapeRotated() === !!on) return false;
    stopPanMomentum(true);
    rememberPan();
    document.body.classList.toggle('landscape-rotated', !!on);
    syncViewportRotation();
    layoutPanCanvas(!on);
    const stage = document.getElementById('stage-frame');
    if (stage) { stage.scrollLeft = 0; stage.scrollTop = 0; }
    const vp = document.getElementById('app-viewport');
    if (vp) { vp.scrollLeft = 0; vp.scrollTop = 0; }
    const pill = document.querySelector('#scene-strip .scene-btn.active');
    const strip = document.getElementById('scene-strip');
    if (pill && strip && !on) {
      strip.scrollLeft = Math.max(0, pill.offsetLeft - (strip.clientWidth - pill.offsetWidth) / 2);
    } else if (strip && on) {
      strip.scrollLeft = 0;
    }
    if (global.NomadXhs && typeof global.NomadXhs.applyWindowInfo === 'function') {
      Promise.resolve(global.NomadXhs.applyWindowInfo()).then(updateRotationSafeAreas).catch(function () {});
    }
    return true;
  }

  function updateRotationSafeAreas() {
    if (!isLandscapeRotated()) return;
    const root = document.documentElement;
    const cs = window.getComputedStyle(root);
    const top = parseFloat(cs.getPropertyValue('--xhs-top-offset')) || 0;
    const bottom = parseFloat(cs.getPropertyValue('--xhs-bottom-offset')) || 0;
    const sensor = document.getElementById('safe-area-sensor');
    let nativeTop = 0, nativeBottom = 0;
    if (sensor) {
      const sc = window.getComputedStyle(sensor);
      nativeTop = parseFloat(sc.paddingTop) || 0;
      nativeBottom = parseFloat(sc.paddingBottom) || 0;
    }
    root.style.setProperty('--rot-safe-left', Math.ceil(12 + Math.max(top, nativeTop)) + 'px');
    root.style.setProperty('--rot-safe-right', Math.ceil(12 + Math.max(bottom, nativeBottom)) + 'px');
  }

  function panLimit() {
    return Math.max(0, panView.canvasW - panView.stageW);
  }

  function applyPanTransform() {
    const canvas = document.getElementById('pan-canvas');
    if (canvas) canvas.style.transform = 'translate3d(' + (Math.round(panView.x * 100) / 100) + 'px, 0, 0)';
  }

  function layoutPanCanvas(restore) {
    stopPanMomentum(true);
    panLayoutVersion++;
    const stage = document.getElementById('stage-frame');
    const canvas = document.getElementById('pan-canvas');
    if (!stage || !canvas) return;
    const viewport = getViewportSize();
    const sw = isLandscapeRotated() ? viewport.w : stage.clientWidth;
    const sh = isLandscapeRotated() ? viewport.h : stage.clientHeight;
    panView.stageW = sw;
    panView.stageH = sh;
    const aspect = 16 / 9;
    const neededW = Math.max(sw, Math.round(sh * aspect));
    panView.canvasW = neededW;
    canvas.style.width = neededW + 'px';
    canvas.style.height = sh + 'px';

    const L = panLimit();
    const scene = SCENES[state.sceneIndex];
    if (L <= 0) {
      panView.x = 0;
    } else if (restore && scene && state.pan && typeof state.pan[scene.id] === 'number') {
      panView.x = Math.min(0, Math.max(-L, -state.pan[scene.id] * L));
    } else {
      panView.x = Math.min(0, Math.max(-L, -L * 0.5));
    }
    applyPanTransform();

    const hint = document.getElementById('pan-hint');
    if (hint) {
      if (L > 40 && !state.panHintSeen) hint.classList.remove('hidden');
      else hint.classList.add('hidden');
    }
  }

  function rememberPan() {
    const L = panLimit();
    const scene = SCENES[state.sceneIndex];
    if (L > 0 && scene) {
      if (!state.pan) state.pan = {};
      state.pan[scene.id] = Math.min(1, Math.max(0, -panView.x / L));
      saveState();
    }
  }

  function crossfadeStageVideo(scene) {
    const slotIn = activeVideoSlot === 'a' ? 'b' : 'a';
    const vIn = document.getElementById('video-' + slotIn);
    const vOut = document.getElementById('video-' + activeVideoSlot);
    const poster = document.getElementById('stage-poster');
    if (poster) poster.src = scene.poster;
    if (!vIn || !vOut) return;

    vIn.src = scene.video;
    vIn.load();
    const finish = function () {
      vIn.classList.add('active');
      vOut.classList.remove('active');
      activeVideoSlot = slotIn;
    };
    const p = vIn.play();
    if (p && typeof p.then === 'function') {
      p.then(finish).catch(finish);
    } else {
      finish();
    }
  }

  function switchScene(index, silent) {
    if (index < 0 || index >= SCENES.length) return;
    stopPanMomentum(false);
    rememberPan();
    state.sceneIndex = index;
    saveState();
    const scene = SCENES[index];
    crossfadeStageVideo(scene);
    renderSceneUI();
    if (!silent) {
      audio.playSwitchClick();
    }
  }

  function renderSceneUI() {
    const scene = SCENES[state.sceneIndex];
    document.getElementById('scene-num').textContent = scene.num;
    document.getElementById('scene-title').textContent = scene.name;
    document.getElementById('scene-desc').textContent = scene.desc;
    document.getElementById('drawer-scene-tag').textContent = scene.num + ' / 08';
    document.getElementById('drawer-scene-story').textContent = scene.story;

    // Hotspots
    const layer = document.getElementById('hotspots-layer');
    layer.classList.toggle('is-hidden', !state.showHotspots);
    layer.innerHTML = '';
    scene.hotspots.forEach(function (h) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot' + (h.closeup ? ' closeup-pin' : '');
      btn.style.left = h.x + '%';
      btn.style.top = h.y + '%';
      btn.innerHTML = '<span class="hotspot-orb"></span><span class="hotspot-label">' + h.label + '</span>';
      btn.setAttribute('aria-label', h.label);
      btn.title = h.label;
      btn.addEventListener('click', function () {
        if (h.closeup) openCloseup(h.closeup);
        else runQuickAction(h.action);
      });
      layer.appendChild(btn);
    });

    // Primary close-up CTA for this room
    const primary = PRIMARY_CLOSEUP[scene.id];
    const cta = document.getElementById('btn-primary-closeup');
    if (cta && primary) cta.textContent = primary.label;

    document.body.classList.toggle('pure', !!state.pureMode);
    layoutPanCanvas(true);

    // Scene strip active state
    document.querySelectorAll('#scene-strip .scene-btn, #room-grid .scene-btn').forEach(function (btn) {
      const idx = Array.prototype.indexOf.call(btn.parentElement.children, btn);
      btn.classList.toggle('active', idx === state.sceneIndex);
    });
    const activePill = document.querySelector('#scene-strip .scene-btn.active');
    if (activePill && isLandscapeRotated()) {
      const strip = document.getElementById('scene-strip');
      if (strip) {
        const ar = activePill.getBoundingClientRect();
        const sr = strip.getBoundingClientRect();
        strip.scrollLeft += (ar.top + ar.height / 2) - (sr.top + sr.height / 2);
      }
    } else if (activePill && activePill.scrollIntoView) {
      activePill.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }

    // Drawer quick actions
    const qa = document.getElementById('drawer-scene-actions');
    qa.innerHTML = '';
    const uniqueCloseups = [];
    scene.hotspots.forEach(function (h) {
      if (h.closeup && uniqueCloseups.indexOf(h.closeup) === -1) uniqueCloseups.push(h.closeup);
    });
    uniqueCloseups.forEach(function (cid) {
      const meta = CLOSEUP_META.find(function (m) { return m.id === cid; });
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'primary-btn';
      b.innerHTML = ico(meta ? meta.icon : 'crosshair', 15) + '<span>进入特写：' + (meta ? meta.label : cid) + '</span>';
      b.addEventListener('click', function () { closeSheets(); openCloseup(cid); });
      qa.appendChild(b);
    });
    if (uniqueCloseups.length === 0) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'secondary-btn';
      b.innerHTML = ico('music', 15) + '<span>打开 Lofi 音景台</span>';
      b.addEventListener('click', function () { openSheet('audio-sheet'); });
      qa.appendChild(b);
    }
  }

  function renderStatusUI() {
    const w = WEATHERS.find(function (x) { return x.id === state.weather; }) || WEATHERS[0];
    document.body.classList.toggle('camp-lanterns-off', state.campLanterns === false);
    document.body.classList.toggle('camp-defrost', !!state.defrostOn);
    document.body.classList.toggle('camp-roof-off', state.roofGlow === false);
    document.getElementById('chip-weather').textContent = w.label;
    document.getElementById('chip-fuel').textContent = '能源 ' + state.fuel + '%';
    document.getElementById('chip-credits').textContent = state.credits + ' CR';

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
    document.getElementById('status-mode-badge').textContent = '营地休整 · 太阳能微充';
    document.getElementById('status-credits-badge').textContent = state.credits + ' CR';

    const invGrid = document.getElementById('inv-grid');
    invGrid.innerHTML =
      '<div class="inv-item"><span class="inv-item-left">' + ico('meal', 15) + '自热食品</span><strong>' + state.inventory.selfheat + '</strong></div>' +
      '<div class="inv-item"><span class="inv-item-left">' + ico('coffee', 15) + '精品咖啡豆</span><strong>' + state.inventory.coffeeBeans + '</strong></div>' +
      '<div class="inv-item"><span class="inv-item-left">' + ico('fish', 15) + '金枪鱼猫粮</span><strong>' + state.inventory.catFood + '</strong></div>' +
      '<div class="inv-item"><span class="inv-item-left">' + ico('battery', 15) + '备用燃料棒</span><strong>' + state.inventory.fuelCell + '</strong></div>';

    // Drone UI
    const chipAlert = document.getElementById('chip-drone-alert');
    const chipText = document.getElementById('chip-drone-text');
    const dBadge = document.getElementById('drone-status-badge');
    const dText = document.getElementById('drone-status-text');
    const dBarWrap = document.getElementById('drawer-drone-bar-wrap');
    const dBar = document.getElementById('drawer-drone-bar');

    if (state.drone.status === 'enroute') {
      const pct = Math.min(100, Math.round(((state.drone.total - state.drone.eta) / state.drone.total) * 100));
      chipAlert.classList.remove('hidden');
      if (chipText) chipText.textContent = 'ETA ' + state.drone.eta + 's';
      dBadge.textContent = '返航 ' + state.drone.eta + 's';
      dText.textContent = '正在运送「' + state.drone.packName + '」，预计 ' + state.drone.eta + ' 秒后落入车尾回收坞。';
      dBarWrap.classList.remove('hidden');
      dBar.style.width = pct + '%';
    } else if (state.drone.status === 'arrived') {
      chipAlert.classList.remove('hidden');
      if (chipText) chipText.textContent = '待拆箱';
      dBadge.textContent = '已送达';
      dText.textContent = '「' + state.drone.packName + '」已安全落入车尾玄关，打开特写即可拆箱入库。';
      dBarWrap.classList.remove('hidden');
      dBar.style.width = '100%';
    } else {
      chipAlert.classList.add('hidden');
      dBadge.textContent = '待命';
      dText.textContent = '无人机停泊在车尾回收坞，随时可用信用点下单补给。';
      dBarWrap.classList.add('hidden');
    }

    document.getElementById('btn-hotspots').classList.toggle('active', state.showHotspots);
    audio.setWeatherProfile(state.weather);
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
      showToast('车底闭环净水系统运行平稳，当前净水储备 ' + state.water + '%。');
    } else if (action === 'dryJacket') {
      showToast('玄关暖风已开启，冲锋衣和户外靴正在烘干中。');
    } else if (action === 'checkSeal') {
      showToast('车尾气密舱锁闭完好，室外 4°C，室内恒温 23°C。');
    } else if (action === 'relaxLounge') {
      state.warmth = clamp(state.warmth + 6);
      showToast('窝进车尾全景卡座看窗外灯火发呆，暖意 +6');
    } else if (action === 'openStatusTab') {
      openSheet('menu-sheet');
      selectTab('status');
      return;
    } else if (action === 'openAudioTab') {
      openSheet('audio-sheet');
      return;
    }
    saveState();
    renderStatusUI();
  }

  function selectTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(function (b) {
      const active = b.dataset.tab === tabName;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('#menu-sheet .tab-panel').forEach(function (p) {
      p.classList.toggle('active', p.id === 'panel-' + tabName);
    });
  }

  // ---------- Close-Up Modal System ----------
  function openCloseup(id) {
    stopPanMomentum(true);
    if (id === 'terminal' && isLandscapeRotated()) {
      setLandscapeRotated(false);
      showToast('已自动切回竖屏，方便打字聊天');
    }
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
      kicker.textContent = 'KITCHEN // 02 · 自热料理台';
      title.textContent = '自热食品冲泡台';
      let selectedFlavor = '番茄牛腩饭';
      body.innerHTML =
        '<div class="closeup-stage">' +
          '<img class="closeup-img" src="./assets/closeups/closeup_selfheat.png" alt="自热食品近景特写" />' +
          '<div class="steam-layer hidden" id="sh-steam">' +
            '<span class="steam-puff" style="left:26%;animation-delay:0s"></span>' +
            '<span class="steam-puff" style="left:33%;animation-delay:0.55s"></span>' +
            '<span class="steam-puff" style="left:40%;animation-delay:1.1s"></span>' +
          '</div>' +
        '</div>' +
        '<div class="closeup-controls">' +
          '<div class="choice-row" id="sh-flavors">' +
            '<button type="button" class="secondary-btn active" data-f="番茄牛腩饭">' + ico('meal', 14) + '番茄牛腩饭</button>' +
            '<button type="button" class="secondary-btn" data-f="麻辣牛肉锅">' + ico('flame', 14) + '麻辣牛肉锅</button>' +
            '<button type="button" class="secondary-btn" data-f="豚骨味噌拉面">' + ico('heat', 14) + '豚骨味噌拉面</button>' +
          '</div>' +
          '<div class="progress-box hidden" id="sh-progress-box">' +
            '<span id="sh-progress-label">发热包嘶嘶冒汽中…</span>' +
            '<div class="meter-track"><div class="meter-fill red" id="sh-progress-bar" style="width:0%"></div></div>' +
          '</div>' +
          '<div class="action-row">' +
            '<button type="button" class="primary-btn" id="btn-sh-cook">' + ico('heat', 15) + '撕包注水加热（库存 ' + state.inventory.selfheat + '）</button>' +
            '<button type="button" class="secondary-btn" id="btn-feed-cat">' + ico('fish', 15) + '给橘猫开罐头（库存 ' + state.inventory.catFood + '）</button>' +
          '</div>' +
        '</div>';

      body.querySelectorAll('#sh-flavors button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedFlavor = btn.dataset.f;
          body.querySelectorAll('#sh-flavors button').forEach(function (x) { x.classList.toggle('active', x === btn); });
          audio.playSwitchClick();
        });
      });

      const cookBtn = body.querySelector('#btn-sh-cook');
      cookBtn.addEventListener('click', function () {
        if (state.inventory.selfheat <= 0) {
          showToast('自热食品库存不足，去叫无人机补货吧！');
          return;
        }
        state.inventory.selfheat--;
        recordRecentAction('刚吃了一份热腾腾的自热餐');
        saveState();
        renderStatusUI();
        cookBtn.disabled = true;
        cookBtn.textContent = '正在加热 ' + selectedFlavor + '…';
        audio.playSizzle(3.4);
        body.querySelector('#sh-steam').classList.remove('hidden');
        body.querySelector('#sh-progress-box').classList.remove('hidden');
        let pct = 0;
        const t = setInterval(function () {
          pct += 10;
          const bar = document.getElementById('sh-progress-bar');
          const lbl = document.getElementById('sh-progress-label');
          if (!bar) { clearInterval(t); return; }
          bar.style.width = pct + '%';
          lbl.textContent = pct < 100 ? selectedFlavor + ' · 发热包沸腾中 ' + pct + '%' : '[READY] ' + selectedFlavor + ' 热好了！香气扑鼻';
          if (pct >= 100) {
            clearInterval(t);
            audio.playChime();
            state.warmth = clamp(state.warmth + 18);
            saveState();
            renderStatusUI();
            cookBtn.disabled = false;
            cookBtn.innerHTML = ico('heat', 15) + '再热一份（库存 ' + state.inventory.selfheat + '）';
            showToast('享用了热腾腾的' + selectedFlavor + '，暖意 +18！');
          }
        }, 320);
      });

      const catBtn = body.querySelector('#btn-feed-cat');
      catBtn.addEventListener('click', function () {
        if (state.inventory.catFood <= 0) {
          showToast('猫罐头吃完了，快让无人机送一盒吧！');
          return;
        }
        state.inventory.catFood--;
        state.catBond = clamp(state.catBond + 12);
        audio.playPurr();
        saveState();
        renderStatusUI();
        catBtn.innerHTML = ico('fish', 15) + '给橘猫开罐头（库存 ' + state.inventory.catFood + '）';
        showToast('啪嗒打开金枪鱼罐头，卧室里的橘猫开心得直呼噜，亲密 +12！');
      });
      return;
    }

    if (id === 'coffee') {
      kicker.textContent = 'WORKBENCH // 03 · 咖啡萃取';
      title.textContent = '黄铜意式咖啡机';
      let drink = '琥珀焦糖拿铁';
      body.innerHTML =
        '<div class="closeup-stage">' +
          '<img class="closeup-img" src="./assets/closeups/closeup_coffee.png" alt="意式咖啡机近景特写" />' +
          '<div class="steam-layer hidden" id="cf-steam">' +
            '<span class="steam-puff" style="left:45%;animation-delay:0s"></span>' +
            '<span class="steam-puff" style="left:50%;animation-delay:0.6s"></span>' +
          '</div>' +
        '</div>' +
        '<div class="closeup-controls">' +
          '<div class="choice-row" id="cf-drinks">' +
            '<button type="button" class="secondary-btn active" data-d="琥珀焦糖拿铁">' + ico('coffee', 14) + '琥珀焦糖拿铁</button>' +
            '<button type="button" class="secondary-btn" data-d="耶加雪菲手冲">' + ico('coffee', 14) + '耶加雪菲手冲</button>' +
            '<button type="button" class="secondary-btn" data-d="肉桂热可可">' + ico('coffee', 14) + '肉桂热可可</button>' +
          '</div>' +
          '<div class="progress-box hidden" id="cf-progress-box">' +
            '<span id="cf-progress-label">研磨咖啡豆并预浸泡中…</span>' +
            '<div class="meter-track"><div class="meter-fill red" id="cf-progress-bar" style="width:0%"></div></div>' +
          '</div>' +
          '<div class="action-row">' +
            '<button type="button" class="primary-btn" id="btn-cf-brew">' + ico('coffee', 15) + '研磨萃取一杯（咖啡豆库存 ' + state.inventory.coffeeBeans + '）</button>' +
          '</div>' +
        '</div>';

      body.querySelectorAll('#cf-drinks button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          drink = btn.dataset.d;
          body.querySelectorAll('#cf-drinks button').forEach(function (x) { x.classList.toggle('active', x === btn); });
          audio.playSwitchClick();
        });
      });

      const brewBtn = body.querySelector('#btn-cf-brew');
      brewBtn.addEventListener('click', function () {
        if (state.inventory.coffeeBeans <= 0) {
          showToast('咖啡豆见底了，去无人机面板补货吧！');
          return;
        }
        state.inventory.coffeeBeans--;
        recordRecentAction('刚研磨萃取了一杯中深烘意式咖啡');
        saveState();
        renderStatusUI();
        brewBtn.disabled = true;
        brewBtn.textContent = '正在萃取 ' + drink + '…';
        audio.playCoffeeBrew();
        body.querySelector('#cf-steam').classList.remove('hidden');
        body.querySelector('#cf-progress-box').classList.remove('hidden');
        let pct = 0;
        const t = setInterval(function () {
          pct += 12.5;
          const bar = document.getElementById('cf-progress-bar');
          const lbl = document.getElementById('cf-progress-label');
          if (!bar) { clearInterval(t); return; }
          bar.style.width = Math.min(100, pct) + '%';
          lbl.textContent = pct < 100 ? drink + ' · 黄金油脂萃取中 ' + Math.round(pct) + '%' : '[READY] 一杯热腾腾的' + drink + '已出杯！';
          if (pct >= 100) {
            clearInterval(t);
            audio.playChime();
            state.focus = clamp(state.focus + 20);
            state.warmth = clamp(state.warmth + 8);
            saveState();
            renderStatusUI();
            brewBtn.disabled = false;
            brewBtn.innerHTML = ico('coffee', 15) + '再萃取一杯（库存 ' + state.inventory.coffeeBeans + '）';
            showToast('端起' + drink + '，专注 +20，暖意 +8！');
          }
        }, 300);
      });
      return;
    }

    if (id === 'terminal') {
      kicker.textContent = 'TERMINAL // 03 · SHORTWAVE AI';
      title.textContent = '双屏短波电台终端';
      const droneDotX = state.drone.status === 'enroute'
        ? 235 - Math.round(((state.drone.total - state.drone.eta) / state.drone.total) * 115)
        : 120;
      const weatherObj = WEATHERS.find(function (w) { return w.id === state.weather; }) || WEATHERS[0];

      body.innerHTML =
        '<div class="term-mode-tabs">' +
          '<button type="button" class="term-mode-btn active" id="tmode-ai">' + ico('radio', 15) + 'SHORTWAVE AI · 4 频道电波</button>' +
          '<button type="button" class="term-mode-btn" id="tmode-radar">' + ico('radar', 15) + 'RADAR & LOG · 雷达与日记</button>' +
        '</div>' +
        '<div id="term-ai-pane" class="ai-terminal-shell"></div>' +
        '<div id="term-radar-pane" class="hidden">' +
          '<div class="terminal-dual">' +
            '<div class="term-screen">' +
              '<div class="term-head"><span>LEFT // RADAR</span><span>CAMP PARKED</span></div>' +
              '<svg class="radar-svg" viewBox="0 0 280 180">' +
                '<circle cx="120" cy="92" r="72" fill="none" stroke="#75604a" stroke-width="1.5" />' +
                '<circle cx="120" cy="92" r="44" fill="none" stroke="#75604a" stroke-dasharray="4 4" />' +
                '<line x1="120" y1="16" x2="120" y2="168" stroke="#3d2e23" />' +
                '<line x1="40" y1="92" x2="200" y2="92" stroke="#3d2e23" />' +
                '<rect x="115" y="87" width="10" height="10" fill="#e7dcc8" />' +
                '<rect x="' + (droneDotX - 4) + '" y="46" width="8" height="8" fill="#e88a45" />' +
                '<text x="12" y="20" fill="#e7dcc8" font-size="10" font-family="monospace">NOMAD-09 [CAMP]</text>' +
                '<text x="12" y="168" fill="#cbb99d" font-size="10" font-family="monospace">DRONE: ' + state.drone.status.toUpperCase() + '</text>' +
              '</svg>' +
              '<p class="muted-text" style="margin-top:8px">当前坐标：' + weatherObj.label + ' · 余额 ' + state.credits + ' CR</p>' +
            '</div>' +
            '<div class="term-screen">' +
              '<div class="term-head"><span>RIGHT // LOG & GIGS</span><span>NOMAD-OS</span></div>' +
              '<div class="term-subtabs">' +
                '<button type="button" class="active" id="rtab-journal">营地日记</button>' +
                '<button type="button" id="rtab-gigs">远程委托</button>' +
              '</div>' +
              '<div id="term-journal-pane">' +
                '<div class="journal-list" id="journal-list"></div>' +
                '<div class="journal-form">' +
                  '<input type="text" id="journal-input" maxlength="80" placeholder="记一句今晚的营地见闻…" />' +
                  '<button type="button" class="secondary-btn" id="btn-save-journal">记入</button>' +
                '</div>' +
              '</div>' +
              '<div id="term-gigs-pane" class="hidden">' +
                '<div class="gig-list" id="gig-list"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      const aiPane = body.querySelector('#term-ai-pane');
      const radarPane = body.querySelector('#term-radar-pane');
      if (global.NomadTerminalAI) {
        global.NomadTerminalAI.renderTerminalChat(aiPane, {
          state: state,
          audio: audio,
          weatherLabel: weatherObj.label,
          onToast: showToast,
        });
      }

      body.querySelector('#tmode-ai').addEventListener('click', function () {
        body.querySelector('#tmode-ai').classList.add('active');
        body.querySelector('#tmode-radar').classList.remove('active');
        aiPane.classList.remove('hidden');
        radarPane.classList.add('hidden');
      });
      body.querySelector('#tmode-radar').addEventListener('click', function () {
        body.querySelector('#tmode-radar').classList.add('active');
        body.querySelector('#tmode-ai').classList.remove('active');
        radarPane.classList.remove('hidden');
        aiPane.classList.add('hidden');
      });

      var renderJournal = function () {
        var list = body.querySelector('#journal-list');
        list.textContent = '';
        state.journal.forEach(function (j) {
          var entry = document.createElement('div');
          entry.className = 'journal-entry';
          var tm = document.createElement('span');
          tm.className = 'journal-time';
          tm.textContent = j.time;
          entry.appendChild(tm);
          entry.appendChild(document.createTextNode(j.text));
          list.appendChild(entry);
        });
      };

      var renderGigs = function () {
        var list = body.querySelector('#gig-list');
        list.textContent = '';
        GIGS.forEach(function (g) {
          var done = state.completedGigs.indexOf(g.id) !== -1;
          var card = document.createElement('div');
          card.className = 'gig-card';
          var sp = document.createElement('span');
          sp.appendChild(document.createTextNode(g.title + ' '));
          var st = document.createElement('strong');
          st.style.color = '#e88a45';
          st.textContent = '+' + g.reward + ' CR';
          sp.appendChild(st);
          card.appendChild(sp);

          var b = document.createElement('button');
          b.type = 'button';
          b.className = done ? 'secondary-btn' : 'primary-btn';
          b.style.padding = '4px 9px';
          b.style.fontSize = '11px';
          b.disabled = done;
          b.textContent = done ? 'DONE' : '接单';
          b.addEventListener('click', function () {
            state.credits += g.reward;
            state.completedGigs.push(g.id);
            if (state.completedGigs.length >= GIGS.length) state.completedGigs = [];
            audio.playChime();
            saveState();
            renderStatusUI();
            renderGigs();
            showToast('完成「' + g.title + '」，入账 +' + g.reward + ' CR！');
          });
          card.appendChild(b);
          list.appendChild(card);
        });
      };

      renderJournal();
      renderGigs();

      body.querySelector('#rtab-journal').addEventListener('click', function (e) {
        e.target.classList.add('active');
        body.querySelector('#rtab-gigs').classList.remove('active');
        body.querySelector('#term-journal-pane').classList.remove('hidden');
        body.querySelector('#term-gigs-pane').classList.add('hidden');
      });
      body.querySelector('#rtab-gigs').addEventListener('click', function (e) {
        e.target.classList.add('active');
        body.querySelector('#rtab-journal').classList.remove('active');
        body.querySelector('#term-gigs-pane').classList.remove('hidden');
        body.querySelector('#term-journal-pane').classList.add('hidden');
      });
      body.querySelector('#btn-save-journal').addEventListener('click', function () {
        var inp = body.querySelector('#journal-input');
        var txt = inp.value.trim();
        if (!txt) return;
        var now = new Date();
        var hh = String(now.getHours());
        var mm = String(now.getMinutes());
        var stamp = '今日 ' + (hh.length < 2 ? '0' + hh : hh) + ':' + (mm.length < 2 ? '0' + mm : mm);
        state.journal.unshift({ time: stamp, text: txt });
        recordRecentAction('刚写了一条营地日记');
        inp.value = '';
        audio.playSwitchClick();
        saveState();
        renderJournal();
        showToast('已记入营地日记。');
      });
      return;
    }

    if (id === 'cockpit') {
      kicker.textContent = 'COCKPIT // 01 · CAMP CONSOLE';
      title.textContent = '营地驻车中控';
      body.innerHTML =
        '<div class="closeup-stage">' +
          '<img class="closeup-img" src="./assets/closeups/closeup_cockpit.png" alt="停靠在雨夜松林营地的驾驶室中控近景" />' +
        '</div>' +
        '<div class="closeup-controls">' +
          '<div class="cockpit-switches">' +
            '<button type="button" class="cockpit-sw-btn ' + (state.campLanterns !== false ? 'active' : '') + '" id="btn-camp-lanterns">' +
              '<span class="cockpit-sw-left">' + ico('lantern', 15) + '营地灯桩</span><span class="cockpit-sw-state">' + (state.campLanterns !== false ? 'ON' : 'OFF') + '</span>' +
            '</button>' +
            '<button type="button" class="cockpit-sw-btn ' + (state.defrostOn ? 'active' : '') + '" id="btn-defrost">' +
              '<span class="cockpit-sw-left">' + ico('heat', 15) + '暖风除雾</span><span class="cockpit-sw-state">' + (state.defrostOn ? 'ON' : 'OFF') + '</span>' +
            '</button>' +
            '<button type="button" class="cockpit-sw-btn ' + (state.roofGlow !== false ? 'active' : '') + '" id="btn-roof-glow">' +
              '<span class="cockpit-sw-left">' + ico('bulb', 15) + '车顶暖光</span><span class="cockpit-sw-state">' + (state.roofGlow !== false ? 'ON' : 'OFF') + '</span>' +
            '</button>' +
            '<button type="button" class="cockpit-sw-btn ' + (state.wipersOn ? 'active' : '') + '" id="btn-wipers">' +
              '<span class="cockpit-sw-left">' + ico('rain', 15) + '挡风雨刷</span><span class="cockpit-sw-state">' + (state.wipersOn ? 'ON' : 'OFF') + '</span>' +
            '</button>' +
          '</div>' +
          '<div class="choice-row" id="weather-choices">' +
            WEATHERS.map(function (w) {
              return '<button type="button" class="secondary-btn ' + (state.weather === w.id ? 'active' : '') + '" data-w="' + w.id + '">' + w.label + '</button>';
            }).join('') +
          '</div>' +
          '<div class="progress-box">' +
            '<span id="weather-desc">' + (WEATHERS.find(function (w) { return w.id === state.weather; }) || WEATHERS[0]).desc + '</span>' +
          '</div>' +
        '</div>';

      body.querySelector('#btn-camp-lanterns').addEventListener('click', function () {
        state.campLanterns = state.campLanterns === false;
        audio.playSwitchClick();
        saveState(); renderStatusUI(); renderCloseup('cockpit');
        showToast(state.campLanterns ? '营地灯桩亮起，松林空地映着暖黄光。' : '营地灯桩已熄，只剩车内暖光。');
      });
      body.querySelector('#btn-defrost').addEventListener('click', function () {
        state.defrostOn = !state.defrostOn;
        audio.playSwitchClick();
        saveState(); renderStatusUI(); renderCloseup('cockpit');
        showToast(state.defrostOn ? '暖风除雾已开启，挡风玻璃慢慢透亮。' : '暖风除雾已关闭。');
      });
      body.querySelector('#btn-roof-glow').addEventListener('click', function () {
        state.roofGlow = state.roofGlow === false;
        audio.playSwitchClick();
        saveState(); renderStatusUI(); renderCloseup('cockpit');
        showToast(state.roofGlow ? '车顶暖光亮起，座舱更暖了一点。' : '车顶暖光已关闭。');
      });
      body.querySelector('#btn-wipers').addEventListener('click', function () {
        state.wipersOn = !state.wipersOn;
        audio.playSwitchClick();
        saveState(); renderCloseup('cockpit');
      });
      body.querySelectorAll('#weather-choices button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.weather = btn.dataset.w;
          audio.playSwitchClick();
          saveState(); renderSceneUI(); renderStatusUI(); renderCloseup('cockpit');
          const w = WEATHERS.find(function (x) { return x.id === state.weather; });
          showToast('营地氛围已切换：' + w.label);
        });
      });
      return;
    }

    if (id === 'cat') {
      kicker.textContent = 'BEDROOM // 04 · CAT & LIGHTING';
      title.textContent = '轻抚熟睡橘猫 & 灯珠调光';
      const filterMap = {
        steady: 'brightness(1)',
        campfire: 'brightness(1.06) saturate(1.18) sepia(0.1)',
        night: 'brightness(0.76) contrast(1.08)',
      };
      body.innerHTML =
        '<div class="closeup-stage" id="cat-stage">' +
          '<img class="closeup-img" id="cat-img" src="./assets/closeups/closeup_cat.png" alt="熟睡橘猫近景特写" style="filter:' + filterMap[state.fairyMode] + ';transition:filter 0.35s ease" />' +
          '<div class="cat-hit-area" id="cat-hit" title="点击轻抚橘猫"></div>' +
        '</div>' +
        '<div class="closeup-controls">' +
          '<div class="progress-box" id="cat-feedback">点一点画面里的橘猫轻轻撸毛（当前亲密度 ' + state.catBond + '/100）。</div>' +
          '<div class="choice-row" id="fairy-choices">' +
            '<button type="button" class="secondary-btn ' + (state.fairyMode === 'steady' ? 'active' : '') + '" data-m="steady">' + ico('star', 14) + '暖琥珀常亮</button>' +
            '<button type="button" class="secondary-btn ' + (state.fairyMode === 'campfire' ? 'active' : '') + '" data-m="campfire">' + ico('flame', 14) + '篝火微闪</button>' +
            '<button type="button" class="secondary-btn ' + (state.fairyMode === 'night' ? 'active' : '') + '" data-m="night">' + ico('moon', 14) + '深夜低光</button>' +
          '</div>' +
        '</div>';

      const moods = [
        '橘猫发出了满足的呼噜呼噜声，耳朵轻轻抖了一下。',
        '它把小爪子往针织毛毯里缩了缩，蜷得更圆了。',
        '橘猫蹭了蹭你的指尖，又继续发出绵长的 Zzz…',
      ];
      body.querySelector('#cat-hit').addEventListener('click', function (e) {
        const hit = e.currentTarget;
        const point = localElementPoint(hit, e.clientX, e.clientY);
        const x = point.x * (isLandscapeRotated() ? hit.offsetWidth : hit.getBoundingClientRect().width);
        const y = point.y * (isLandscapeRotated() ? hit.offsetHeight : hit.getBoundingClientRect().height);
        const p = document.createElement('span');
        p.className = 'cat-float';
        p.textContent = Math.random() > 0.4 ? 'PURR +5' : 'Zzz +5';
        p.style.left = x + 'px';
        p.style.top = y + 'px';
        body.querySelector('#cat-stage').appendChild(p);
        setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, 1250);

        audio.playPurr();
        state.catBond = clamp(state.catBond + 5);
        recordRecentAction('刚在卧室毛毯边摸了熟睡的橘猫');
        state.warmth = clamp(state.warmth + 2);
        saveState();
        renderStatusUI();
        body.querySelector('#cat-feedback').textContent =
          moods[Math.floor(Math.random() * moods.length)] + '（亲密度 ' + state.catBond + '/100）';
      });
      body.querySelectorAll('#fairy-choices button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.fairyMode = btn.dataset.m;
          audio.playSwitchClick();
          saveState();
          body.querySelector('#cat-img').style.filter = filterMap[state.fairyMode];
          body.querySelectorAll('#fairy-choices button').forEach(function (x) { x.classList.toggle('active', x === btn); });
          showToast('灯珠串已切换：' + btn.textContent.trim());
        });
      });
      return;
    }

    if (id === 'mirror') {
      kicker.textContent = 'SHOWER // 05 · FOG MIRROR';
      title.textContent = '雾气镜面涂鸦 & 天窗听雨';
      body.innerHTML =
        '<div class="closeup-stage">' +
          '<img class="closeup-img" src="./assets/closeups/closeup_mirror.png" alt="淋浴间镜面近景特写" />' +
          '<canvas class="fog-canvas" id="fog-canvas" width="960" height="540"></canvas>' +
        '</div>' +
        '<div class="closeup-controls">' +
          '<div class="progress-box">用鼠标或手指直接在起雾的镜面上划开水痕画画、写字，听雨滴轻敲头顶天窗。</div>' +
          '<div class="action-row">' +
            '<button type="button" class="primary-btn" id="btn-fog-steam">' + ico('heat', 15) + '开热水起雾</button>' +
            '<button type="button" class="secondary-btn" id="btn-fog-clear">' + ico('wipe', 15) + '一键擦净镜面</button>' +
          '</div>' +
          '<div class="options-screen" style="margin:0">' +
            '<div class="opt-seg-row">' +
              '<span class="opt-label">RN  雨声</span>' +
              '<div class="seg-control" id="modal-rain-seg"></div>' +
            '</div>' +
          '</div>' +
        '</div>';

      const canvas = body.querySelector('#fog-canvas');
      const ctx = canvas.getContext('2d');
      const applyFog = function () {
        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const grad = ctx.createRadialGradient(480, 260, 40, 480, 260, 380);
        grad.addColorStop(0, 'rgba(242, 233, 216, 0.72)');
        grad.addColorStop(0.65, 'rgba(231, 220, 200, 0.45)');
        grad.addColorStop(1, 'rgba(212, 196, 168, 0.12)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      };
      applyFog();

      let drawing = false;
      const wipeAt = function (clientX, clientY) {
        const point = localElementPoint(canvas, clientX, clientY);
        const x = point.x * canvas.width;
        const y = point.y * canvas.height;
        ctx.globalCompositeOperation = 'destination-out';
        const brush = ctx.createRadialGradient(x, y, 4, x, y, 24);
        brush.addColorStop(0, 'rgba(0,0,0,0.95)');
        brush.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = brush;
        ctx.beginPath();
        ctx.arc(x, y, 24, 0, Math.PI * 2);
        ctx.fill();
      };
      canvas.addEventListener('pointerdown', function (e) {
        drawing = true;
        if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
        wipeAt(e.clientX, e.clientY);
      });
      canvas.addEventListener('pointermove', function (e) {
        if (drawing) wipeAt(e.clientX, e.clientY);
      });
      canvas.addEventListener('pointerup', function () { drawing = false; });
      canvas.addEventListener('pointercancel', function () { drawing = false; });

      body.querySelector('#btn-fog-steam').addEventListener('click', function () {
        audio.playWaterMist();
        applyFog();
        showToast('温润的热水蒸汽重新蒙上了镜面。');
      });
      body.querySelector('#btn-fog-clear').addEventListener('click', function () {
        audio.playSwitchClick();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        showToast('镜面已擦拭干净。');
      });
      renderSegmentedControl(body.querySelector('#modal-rain-seg'), audio.volumes.rain, function (val) {
        audio.setVolume('rain', val);
        if (segSyncFns.rain) segSyncFns.rain(val);
      });
      return;
    }

    if (id === 'drone') {
      kicker.textContent = 'SHOP // 06-07 · DRONE SUPPLY';
      title.textContent = '补给商店与无人机拆箱坞';
      const pct = state.drone.status === 'enroute'
        ? Math.round(((state.drone.total - state.drone.eta) / state.drone.total) * 100)
        : state.drone.status === 'arrived' ? 100 : 0;

      const statusLine = state.drone.status === 'enroute'
        ? '[ENROUTE] 无人机配送中：' + state.drone.packName + '（剩余 ' + state.drone.eta + 's）'
        : state.drone.status === 'arrived'
          ? '[ARRIVED] 已抵达投递舱：' + state.drone.packName + '，请点击拆箱！'
          : '[STANDBY] 蜂鸟-04 在坞待命 · 选择补给箱派发';

      const shopCardsHtml = DRONE_PACKS.map(function (p) {
        const disabledAttr = (state.drone.status === 'enroute' || state.credits < p.cost) ? ' disabled' : '';
        return '<button type="button" class="shop-card" data-pack="' + p.id + '"' + disabledAttr + '>' +
          '<div class="shop-card-box">' + ico(p.icon, 28) + '</div>' +
          '<div class="shop-card-info">' +
            '<div class="shop-card-name">' + p.name + '</div>' +
            '<div class="shop-card-desc">' + p.desc + '</div>' +
          '</div>' +
          '<div class="shop-card-price">' + ico('bag', 14) + p.cost + ' CR</div>' +
        '</button>';
      }).join('');

      body.innerHTML =
        '<div class="closeup-stage">' +
          '<img class="closeup-img" src="./assets/closeups/closeup_drone.png" alt="无人机投递舱近景特写" />' +
        '</div>' +
        '<div class="closeup-controls">' +
          '<div class="progress-box">' +
            '<div style="display:flex;justify-content:space-between;align-items:center">' +
              '<span id="modal-drone-label">' + statusLine + '</span>' +
              '<strong>' + pct + '%</strong>' +
            '</div>' +
            '<div class="meter-track"><div class="meter-fill red" style="width:' + pct + '%"></div></div>' +
          '</div>' +
          (state.drone.status === 'arrived'
            ? '<button type="button" class="primary-btn full-w" id="btn-unbox-now">' + ico('crate', 16) + '拆开补给箱并整理入库</button>'
            : '<div class="shop-grid" id="drone-order-list">' + shopCardsHtml + '</div>'
          ) +
          '<div class="shop-balance-bar">' +
            '<span>CREDITS // 信用点余额</span>' +
            '<span class="shop-balance-val">' + ico('bag', 14) + state.credits + ' CR</span>' +
          '</div>' +
        '</div>';

      const unboxBtn = body.querySelector('#btn-unbox-now');
      if (unboxBtn) {
        unboxBtn.addEventListener('click', function () {
          const pack = DRONE_PACKS.find(function (p) { return p.id === state.drone.packId; });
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
          recordRecentAction('刚在玄关拆开无人机送来的「' + name + '」');
          audio.playChime();
          saveState();
          renderStatusUI();
          renderCloseup('drone');
          showToast('已拆开「' + name + '」，全部物资整齐入库！');
        });
      } else {
        body.querySelectorAll('#drone-order-list button').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const pack = DRONE_PACKS.find(function (p) { return p.id === btn.dataset.pack; });
            if (!pack || state.credits < pack.cost) return;
            state.credits -= pack.cost;
            state.drone = { status: 'enroute', eta: 10, total: 10, packId: pack.id, packName: pack.name };
            audio.playSwitchClick();
            saveState();
            renderStatusUI();
            renderCloseup('drone');
            showToast('已派发蜂鸟-04 运送「' + pack.name + '」，10 秒后送达玄关！');
          });
        });
      }
    }
  }

  // ---------- Global Drone & Energy Ticker ----------
  let energyTick = 0;
  setInterval(function () {
    energyTick += 1;
    if (energyTick % 60 === 0 && state.fuel < 100) {
      state.fuel = clamp(state.fuel + 1, 0, 100);
      saveState();
      renderStatusUI();
    }
    if (state.drone.status === 'enroute') {
      state.drone.eta = Math.max(0, state.drone.eta - 1);
      if (state.drone.eta === 0) {
        state.drone.status = 'arrived';
        audio.playChime();
        showToast('[ARRIVED] 无人机已将「' + state.drone.packName + '」送达车尾玄关！');
      }
      saveState();
      renderStatusUI();
      if (activeCloseup === 'drone') {
        renderCloseup(activeCloseup);
      }
    }
  }, 1000);

  // ---------- Init & Event Wiring ----------
  function hydrateFromXhsStorage() {
    if (!global.NomadXhs) return;
    global.NomadXhs.getStorage(STORAGE_KEY).then(function (res) {
      if (res && res.ok && res.data) {
        state = mergeState(res.data);
        renderStatusUI();
        switchScene(state.sceneIndex || 0, true);
      }
    });
    if (global.NomadTerminalAI) {
      global.NomadTerminalAI.hydrateChats();
    }
  }

  function init() {
    hydrateFromXhsStorage();

    // Build 8-scene strip (LEVEL SELECT hardware keys)
    const strip = document.getElementById('scene-strip');
    SCENES.forEach(function (s, idx) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'scene-btn';
      b.innerHTML = '<span class="scene-btn-idx">' + s.num + '</span><span class="scene-btn-name">' + s.short + '</span>';
      b.addEventListener('click', function () { switchScene(idx); });
      strip.appendChild(b);
    });

    // Build All Closeups Grid
    const grid = document.getElementById('all-closeups-grid');
    CLOSEUP_META.forEach(function (m) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'mini-launch';
      b.innerHTML = '<span class="ui-ico-wrap">' + ico(m.icon, 16) + '</span><span>' + m.label + '</span>';
      b.addEventListener('click', function () { closeSheets(); openCloseup(m.id); });
      grid.appendChild(b);
    });

    // Build Audio Track List
    const tList = document.getElementById('track-list');
    TRACKS.forEach(function (t, idx) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'secondary-btn' + (idx === 0 ? ' active' : '');
      b.innerHTML = '<span>' + t.title + '</span><span class="track-meta">' + t.artist + ' · ' + t.license + '</span>';
      b.addEventListener('click', function () { audio.setTrack(idx); });
      tList.appendChild(b);
    });

    // Build Segmented Square Volume Controls (OPTIONS style)
    ['music', 'vinyl', 'rain', 'pine'].forEach(function (k) {
      const el = document.getElementById('seg-' + k);
      const initV = audio.volumes && typeof audio.volumes[k] === 'number' ? audio.volumes[k] : 0.5;
      segSyncFns[k] = renderSegmentedControl(el, initV, function (val) {
        audio.setVolume(k, val);
      });
    });

    // Tabs
    document.querySelectorAll('.tab-btn').forEach(function (b) {
      b.addEventListener('click', function () { selectTab(b.dataset.tab); });
    });

    // Pure mode / hotspots button
    document.getElementById('btn-hotspots').addEventListener('click', function () {
      state.pureMode = !state.pureMode;
      state.showHotspots = !state.pureMode;
      saveState();
      renderSceneUI();
      renderStatusUI();
    });

    const fmtTime = function (s) {
      if (!Number.isFinite(s) || s < 0) return '0:00';
      const m = Math.floor(s / 60);
      const sec = Math.floor(s % 60);
      return m + ':' + (sec < 10 ? '0' + sec : String(sec));
    };

    const renderPlayer = function (snap) {
      const t = snap.track;
      document.getElementById('np-title').textContent = t.title;
      document.getElementById('np-meta').textContent = snap.error
        ? '这首暂时没加载出来，可以换下一首'
        : snap.loading && snap.wanted
          ? t.artist + ' · ' + t.license + ' · 加载中…'
          : t.artist + ' · ' + t.license;
      document.getElementById('np-time').textContent = fmtTime(snap.currentTime);
      document.getElementById('np-dur').textContent = fmtTime(snap.duration);
      const pct = snap.duration > 0 ? Math.min(100, (snap.currentTime / snap.duration) * 100) : 0;
      document.getElementById('np-bar').style.width = pct + '%';

      const playBtn = document.getElementById('btn-play-track');
      const isPlayingWanted = snap.wanted && !snap.error;
      playBtn.innerHTML = ico(isPlayingWanted ? 'pause' : 'play', 14) + (isPlayingWanted ? 'PAUSE · 暂停' : 'PLAY · 播放');

      const loopBtn = document.getElementById('btn-loop-mode');
      loopBtn.classList.toggle('active', !!snap.loopOne);
      loopBtn.setAttribute('aria-pressed', String(!!snap.loopOne));

      tList.querySelectorAll('button').forEach(function (x, i) { x.classList.toggle('active', i === snap.index); });

      const soundOn = !!(snap.ambientOn || snap.wanted);
      document.getElementById('btn-audio').classList.toggle('active', soundOn);
      const masterBtn = document.getElementById('btn-audio-toggle-big');
      masterBtn.classList.toggle('active', soundOn);
      masterBtn.setAttribute('aria-pressed', String(soundOn));

      const badge = document.getElementById('audio-state-badge');
      if (snap.error) badge.textContent = 'ERR';
      else if (snap.loading && snap.wanted) badge.textContent = 'LOADING';
      else if (snap.playing) badge.textContent = 'PLAYING';
      else if (snap.ambientOn) badge.textContent = 'AMBIENT';
      else badge.textContent = 'OFF';
    };

    audio.onChange(renderPlayer);
    renderPlayer(audio.snapshot());

    const toggleAudioUI = function () {
      audio.toggle();
      audio.setWeatherProfile(state.weather);
      renderPlayer(audio.snapshot());
    };
    document.getElementById('btn-play-track').addEventListener('click', function () {
      audio.toggleMusic();
      audio.setWeatherProfile(state.weather);
    });
    document.getElementById('btn-prev-track').addEventListener('click', function () { audio.prev(); });
    document.getElementById('btn-next-track').addEventListener('click', function () { audio.next(); });
    document.getElementById('btn-loop-mode').addEventListener('click', function () { audio.toggleLoopMode(); });
    document.getElementById('btn-audio-toggle-big').addEventListener('click', toggleAudioUI);

    document.getElementById('btn-open-drone-from-drawer').addEventListener('click', function () { closeSheets(); openCloseup('drone'); });
    document.getElementById('chip-drone-alert').addEventListener('click', function () { openCloseup('drone'); });

    // Modal Close
    document.getElementById('btn-close-modal').addEventListener('click', closeCloseup);
    document.getElementById('closeup-modal').addEventListener('click', function (e) {
      if (e.target.id === 'closeup-modal') closeCloseup();
    });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && activeCloseup) closeCloseup();
    });

    wireImmersiveUI();

    // Initial Load: first visit starts in 01 cockpit; saved visits are restored asynchronously.
    switchScene(state.sceneIndex, true);
    renderStatusUI();

    // Start default music and ambience; audio.js falls back to the first user gesture.
    audio.startDefaultAudio();
    audio.setWeatherProfile(state.weather);
  }

  // ---------- Immersive HUD, sheets, drag-to-pan ----------
  let openSheetId = null;

  function openSheet(id) {
    stopPanMomentum(true);
    closeSheets();
    const sheet = document.getElementById(id);
    if (!sheet) return;
    sheet.classList.remove('hidden');
    document.getElementById('sheet-backdrop').classList.remove('hidden');
    openSheetId = id;
  }

  function closeSheets() {
    ['menu-sheet', 'audio-sheet'].forEach(function (id) {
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
      SCENES.forEach(function (s, idx) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'scene-btn';
        b.innerHTML = '<span class="scene-btn-idx">' + s.num + '</span><span class="scene-btn-name">' + s.short + '</span>';
        b.addEventListener('click', function () { switchScene(idx); closeSheets(); });
        roomGrid.appendChild(b);
      });
    }

    document.getElementById('btn-audio').addEventListener('click', function () {
      if (openSheetId === 'audio-sheet') closeSheets();
      else openSheet('audio-sheet');
    });
    document.getElementById('btn-menu').addEventListener('click', function () {
      if (openSheetId === 'menu-sheet') closeSheets();
      else openSheet('menu-sheet');
    });
    document.getElementById('btn-close-menu').addEventListener('click', closeSheets);
    document.getElementById('btn-close-audio').addEventListener('click', closeSheets);
    const okBtn = document.getElementById('btn-audio-ok');
    if (okBtn) okBtn.addEventListener('click', closeSheets);
    const cancelBtn = document.getElementById('btn-audio-cancel');
    if (cancelBtn) cancelBtn.addEventListener('click', closeSheets);
    document.getElementById('sheet-backdrop').addEventListener('click', closeSheets);

    // Mini player
    document.getElementById('btn-mini-play').addEventListener('click', function () {
      audio.toggleMusic();
      audio.setWeatherProfile(state.weather);
    });
    document.getElementById('btn-mini-next').addEventListener('click', function () { audio.next(); });
    document.getElementById('btn-mini-open').addEventListener('click', function () { openSheet('audio-sheet'); });
    audio.onChange(function (snap) {
      document.getElementById('mini-track').textContent = snap.track.title;
      document.getElementById('btn-mini-play').innerHTML = ico(snap.wanted && !snap.error ? 'pause' : 'play', 14);
      document.getElementById('btn-audio').classList.toggle('is-playing', !!snap.playing);
    });
    const snap0 = audio.snapshot();
    document.getElementById('mini-track').textContent = snap0.track.title;

    // Primary CTA
    document.getElementById('btn-primary-closeup').addEventListener('click', function () {
      const scene = SCENES[state.sceneIndex];
      const p = PRIMARY_CLOSEUP[scene.id];
      if (p) openCloseup(p.id);
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && openSheetId) closeSheets();
    }, true);

    // Horizontal drag-to-pan with momentum, strictly clamped within current room
    const stage = document.getElementById('stage-frame');
    let drag = null;
    let suppressClick = false;

    window.addEventListener('pointerdown', function () {
      suppressClick = false;
      if (stopPanMomentum(true)) {
        // A tap that catches a gliding view should only stop it.
        suppressClick = true;
      }
    }, true);

    stage.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target.closest('.hud-top, .hud-bottom, .sheet, .modal-backdrop')) return;
      const t = panNow();
      const point = visualPoint(e);
      drag = {
        id: e.pointerId,
        startX: point.x,
        startY: point.y,
        lastX: point.x,
        startPan: panView.x,
        active: false,
        overscroll: 0,
        layoutVersion: panLayoutVersion,
        sceneIndex: state.sceneIndex,
        samples: [{ t: t, x: panView.x }],
      };
    });

    stage.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.layoutVersion !== panLayoutVersion || drag.sceneIndex !== state.sceneIndex) {
        drag = null;
        stage.classList.remove('is-dragging');
        return;
      }
      const point = visualPoint(e);
      const dx = point.x - drag.startX;
      const dy = point.y - drag.startY;
      if (!drag.active) {
        if (Math.hypot(dx, dy) < 5) return;
        if (Math.abs(dx) <= 1.15 * Math.abs(dy)) { drag = null; return; }
        drag.active = true;
        stage.classList.add('is-dragging');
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
      drag.lastX = point.x;

      const t = panNow();
      const samples = drag.samples;
      const last = samples[samples.length - 1];
      if (last.t === t) last.x = clamped;
      else samples.push({ t: t, x: clamped });
      // Retain the last 100ms, plus one earlier sample for the window boundary.
      while (samples.length > 2 && t - samples[1].t >= 100) samples.shift();
    });

    function releaseVelocity(d) {
      const samples = d.samples;
      if (samples.length < 2) return 0;
      const now = panNow();
      const last = samples[samples.length - 1];
      if (now - last.t > 70) return 0;

      let first = samples[0];
      let firstX = first.x;
      let firstT = first.t;
      const windowStart = last.t - 100;
      if (first.t < windowStart) {
        const second = samples[1];
        const span = second.t - first.t;
        const ratio = span > 0 ? Math.min(1, (windowStart - first.t) / span) : 0;
        firstX = first.x + (second.x - first.x) * ratio;
        firstT = windowStart;
      }
      const elapsed = last.t - firstT;
      if (elapsed < 4) return 0;
      return (last.x - firstX) / elapsed;
    }

    const endDrag = function (e) {
      if (!drag || (e && e.pointerId !== undefined && e.pointerId !== drag.id)) return;
      const d = drag;
      drag = null;
      stage.classList.remove('is-dragging');
      if (!d.active) {
        if (suppressClick) setTimeout(function () { suppressClick = false; }, 0);
        return;
      }
      suppressClick = true;
      setTimeout(function () { suppressClick = false; }, 0);
      const L = panLimit();
      if (L <= 0) return;
      if (d.layoutVersion !== panLayoutVersion || d.sceneIndex !== state.sceneIndex) return;
      panView.x = Math.min(0, Math.max(-L, panView.x));
      applyPanTransform();
      state.panHintSeen = true;
      const hint = document.getElementById('pan-hint');
      if (hint) hint.classList.add('hidden');
      rememberPan();
      const vx = releaseVelocity(d);
      if (Math.abs(vx) > 0.08) startPanMomentum(vx);
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    stage.addEventListener('click', function (e) {
      if (suppressClick) { e.stopPropagation(); e.preventDefault(); }
    }, true);

    window.addEventListener('orientationchange', function () { stopPanMomentum(true); });
    window.addEventListener('blur', function () { stopPanMomentum(true); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopPanMomentum(true);
    });
    global.addEventListener('pagehide', function () { stopPanMomentum(true); });

    document.getElementById('btn-rotate').addEventListener('click', function () {
      if (!isLandscapeRotated() && window.innerWidth >= window.innerHeight) {
        showToast('当前已是横屏宽视角');
        return;
      }
      setLandscapeRotated(!isLandscapeRotated());
    });

    document.addEventListener('focusin', function (e) {
      const t = e.target;
      if (isLandscapeRotated() && t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') && t.type !== 'button') {
        setLandscapeRotated(false);
        showToast('已自动切回竖屏，方便打字聊天');
        // Keep the focused field ready for the keyboard.
        if (typeof t.focus === 'function') t.focus();
      }
    });

    function relayoutViewport() {
      if (isLandscapeRotated()) {
        stopPanMomentum(true);
        rememberPan();
      }
      syncViewportRotation();
      layoutPanCanvas(true);
    }
    window.addEventListener('resize', relayoutViewport);
    window.addEventListener('orientationchange', function () { setTimeout(relayoutViewport, 120); });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', function () {
        if (isLandscapeRotated()) relayoutViewport();
      });
    }

    // The container bridge writes safe-area values asynchronously.
    if (window.MutationObserver) {
      const root = document.documentElement;
      new MutationObserver(function () {
        if (!isLandscapeRotated()) return;
        const oldL = root.style.getPropertyValue('--rot-safe-left');
        const oldR = root.style.getPropertyValue('--rot-safe-right');
        updateRotationSafeAreas();
        if (oldL === root.style.getPropertyValue('--rot-safe-left') && oldR === root.style.getPropertyValue('--rot-safe-right')) return;
      }).observe(root, { attributes: true, attributeFilter: ['style'] });
    }
    syncViewportRotation();
    layoutPanCanvas(true);
  }

  init();
})(window);
