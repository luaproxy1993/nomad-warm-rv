import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('/workspace/rv-zombie-survival-build/node_modules/playwright');
import fs from 'node:fs';

const targetUrl = process.argv[2] || 'http://127.0.0.1:18795/';
const prefix = process.argv[3] || 'local';
const outDir = '/workspace/lofi-rv/qa';
fs.mkdirSync(outDir, { recursive: true });
const v2 = prefix.includes('live') ? 'live_v2' : prefix + '_v2';

const report = { url: targetUrl, prefix, consoleErrors: [], pageErrors: [], failedRequests: [], audioHttp: [], desktop: {}, mobile: {} };
const browser = await chromium.launch({ headless: true, executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });

function attach(page, tag) {
  page.on('console', (m) => { if (m.type() === 'error') report.consoleErrors.push(tag + ': ' + m.text()); });
  page.on('pageerror', (e) => report.pageErrors.push(tag + ': ' + String(e)));
  page.on('response', (r) => { if (r.status() >= 400) report.failedRequests.push(tag + ' ' + r.status() + ' ' + r.url()); });
}

async function stageInfo(page) {
  return page.evaluate(() => {
    const s = document.getElementById('stage-frame').getBoundingClientRect();
    const c = document.getElementById('pan-canvas');
    const cr = c.getBoundingClientRect();
    const v = document.querySelector('.stage-video.active');
    return {
      stageW: Math.round(s.width), stageH: Math.round(s.height),
      vw: window.innerWidth, vh: window.innerHeight,
      coverage: +((s.width * s.height) / (window.innerWidth * window.innerHeight)).toFixed(4),
      canvasW: Math.round(cr.width), canvasH: Math.round(cr.height),
      canvasLeft: Math.round(cr.left),
      transform: c.style.transform,
      video: { rs: v.readyState, paused: v.paused, w: v.videoWidth, h: v.videoHeight },
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      overflowY: document.documentElement.scrollHeight > window.innerHeight + 1,
      sidebarVisible: !!document.querySelector('.drawer') && getComputedStyle(document.querySelector('.drawer')).display !== 'none',
    };
  });
}

async function touchDrag(page, x1, y1, x2, y2, steps = 16) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x1, y: y1 }] });
  for (let i = 1; i <= steps; i++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x1 + (x2 - x1) * i / steps, y: y1 + (y2 - y1) * i / steps }] });
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await cdp.detach();
  await page.waitForTimeout(250);
}

async function drag(page, x1, y1, x2, y2, steps = 16) {
  await page.mouse.move(x1, y1);
  await page.mouse.down();
  await page.mouse.move(x2, y2, { steps });
  await page.mouse.up();
  await page.waitForTimeout(200);
}

// ---------- Desktop ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  attach(page, 'desktop');
  const resp = await page.goto(targetUrl, { waitUntil: 'load', timeout: 45000 });
  report.desktop.http = resp.status();
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => { const v = document.querySelector('.stage-video.active'); return v && v.readyState >= 2; }, null, { timeout: 20000 });
  await page.waitForTimeout(600);
  report.desktop.stage = await stageInfo(page);
  await page.screenshot({ path: outDir + '/' + v2 + '_desktop.png' });

  const scenes = [];
  for (let i = 0; i < 8; i++) {
    await page.locator('#scene-strip .scene-btn').nth(i).click();
    await page.waitForFunction(() => { const v = document.querySelector('.stage-video.active'); return v && v.readyState >= 2 && v.videoWidth === 1280; }, null, { timeout: 15000 });
    scenes.push(await page.evaluate(() => {
      const v = document.querySelector('.stage-video.active');
      return { title: document.getElementById('scene-title').textContent, rs: v.readyState, paused: v.paused, cta: document.getElementById('btn-primary-closeup').textContent };
    }));
  }
  report.desktop.scenes = scenes;

  await page.locator('#scene-strip .scene-btn').nth(0).click();
  await page.waitForTimeout(300);
  await page.locator('#btn-primary-closeup').click();
  await page.waitForTimeout(300);
  report.desktop.primaryCloseup = await page.evaluate(() => ({ open: !document.getElementById('closeup-modal').classList.contains('hidden'), title: document.getElementById('modal-title').textContent }));
  await page.keyboard.press('Escape');

  await page.locator('#btn-audio').click();
  await page.waitForTimeout(300);
  report.desktop.audioSheetOpen = await page.evaluate(() => !document.getElementById('audio-sheet').classList.contains('hidden'));
  await page.locator('#btn-play-track').click();
  await page.waitForFunction(() => { const a = document.getElementById('lofi-player'); return a && !a.paused && a.duration > 30; }, null, { timeout: 15000 });
  report.desktop.musicPlaying = await page.evaluate(() => ({ paused: document.getElementById('lofi-player').paused, dur: document.getElementById('lofi-player').duration }));
  await page.screenshot({ path: outDir + '/' + v2 + '_drawer.png' });
  await page.keyboard.press('Escape');
  report.desktop.audioSheetClosedByEsc = await page.evaluate(() => document.getElementById('audio-sheet').classList.contains('hidden'));

  await page.locator('#btn-menu').click();
  await page.waitForTimeout(250);
  report.desktop.menuOpen = await page.evaluate(() => !document.getElementById('menu-sheet').classList.contains('hidden'));
  await page.locator('#menu-sheet .tab-btn[data-tab="status"]').click();
  report.desktop.statusTab = await page.evaluate(() => document.getElementById('panel-status').classList.contains('active') && document.getElementById('panel-audio').classList.contains('active'));
  const closeups = [];
  await page.locator('#menu-sheet .tab-btn[data-tab="interact"]').click();
  for (let i = 0; i < 7; i++) {
    await page.locator('#all-closeups-grid .mini-launch').nth(i).click();
    await page.waitForTimeout(200);
    closeups.push(await page.evaluate(() => document.getElementById('modal-title').textContent));
    if (i === 5) {
      const box = await page.locator('#fog-canvas').boundingBox();
      if (box) {
        await page.mouse.move(box.x + box.width * 0.4, box.y + box.height * 0.5);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.55, { steps: 8 });
        await page.mouse.up();
      }
    }
    await page.locator('#btn-close-modal').click();
    await page.waitForTimeout(100);
    if (await page.evaluate(() => document.getElementById('menu-sheet').classList.contains('hidden'))) {
      await page.locator('#btn-menu').click();
    }
  }
  report.desktop.closeups = closeups;
  await page.locator('#sheet-backdrop').click({ position: { x: 20, y: 400 } });
  report.desktop.menuClosedByBackdrop = await page.evaluate(() => document.getElementById('menu-sheet').classList.contains('hidden'));

  // hotspot dot opens closeup
  await page.locator('#scene-strip .scene-btn').nth(1).click();
  await page.waitForTimeout(500);
  const hs = page.locator('.hotspot').first();
  await hs.click();
  await page.waitForTimeout(250);
  report.desktop.hotspotOpens = await page.evaluate(() => !document.getElementById('closeup-modal').classList.contains('hidden'));
  await page.locator('#btn-close-modal').click();

  const files = ['lofi_cold_rainy.mp3', 'lofi_just_a_dream.mp3', 'lofi_friends_forever.mp3', 'lofi_short_walk.mp3'];
  for (const f of files) {
    const r = await page.request.get(new URL('./audio/' + f, targetUrl).href);
    report.audioHttp.push({ file: f, status: r.status(), bytes: (await r.body()).length });
  }
  await ctx.close();
}

// ---------- Mobile ----------
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  attach(page, 'mobile');
  const resp = await page.goto(targetUrl, { waitUntil: 'load', timeout: 45000 });
  report.mobile.http = resp.status();
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => { const v = document.querySelector('.stage-video.active'); return v && v.readyState >= 2; }, null, { timeout: 20000 });
  await page.waitForTimeout(700);
  report.mobile.stageBefore = await stageInfo(page);
  const hotBefore = await page.evaluate(() => { const h = document.querySelector('.hotspot'); return h ? Math.round(h.getBoundingClientRect().left) : null; });
  await page.screenshot({ path: outDir + '/' + v2 + '_mobile.png' });

  // drag left to pan (finger moves left => reveals right side)
  await touchDrag(page, 300, 420, 90, 424, 20);
  report.mobile.stageAfterPan = await stageInfo(page);
  const hotAfter = await page.evaluate(() => { const h = document.querySelector('.hotspot'); return h ? Math.round(h.getBoundingClientRect().left) : null; });
  report.mobile.pan = {
    canvasShift: report.mobile.stageAfterPan.canvasLeft - report.mobile.stageBefore.canvasLeft,
    hotspotShift: hotAfter !== null && hotBefore !== null ? hotAfter - hotBefore : null,
    sceneAfterPan: await page.evaluate(() => document.getElementById('scene-title').textContent),
  };
  await page.screenshot({ path: outDir + '/' + v2 + '_mobile_panned.png' });

  // reload keeps pan for this room
  await page.reload({ waitUntil: 'load' });
  await page.waitForTimeout(800);
  report.mobile.panAfterReload = (await stageInfo(page)).canvasLeft;

  // continue dragging past right edge of canvas to change room
  const before = await page.evaluate(() => document.getElementById('scene-title').textContent);
  for (let k = 0; k < 3; k++) {
    await touchDrag(page, 340, 420, 60, 420, 16);
  }
  report.mobile.edgeSwitch = { before, after: await page.evaluate(() => document.getElementById('scene-title').textContent) };

  await page.locator('#btn-next').click({ force: true }).catch(() => {});
  await page.locator('#scene-strip .scene-btn').nth(3).click();
  await page.waitForTimeout(400);
  report.mobile.pillSwitch = await page.evaluate(() => document.getElementById('scene-title').textContent);

  await page.locator('#btn-primary-closeup').click();
  await page.waitForTimeout(300);
  report.mobile.primaryCloseup = await page.evaluate(() => ({ open: !document.getElementById('closeup-modal').classList.contains('hidden'), title: document.getElementById('modal-title').textContent }));
  await page.locator('#btn-close-modal').click();

  await page.locator('#btn-audio').click();
  await page.waitForTimeout(300);
  report.mobile.audioSheetOpen = await page.evaluate(() => !document.getElementById('audio-sheet').classList.contains('hidden'));
  await page.locator('#btn-close-audio').click();
  await page.locator('#btn-menu').click();
  await page.waitForTimeout(300);
  report.mobile.menuOpen = await page.evaluate(() => !document.getElementById('menu-sheet').classList.contains('hidden'));
  await page.screenshot({ path: outDir + '/' + v2 + '_mobile_menu.png' });
  await page.locator('#btn-close-menu').click();
  report.mobile.menuClosed = await page.evaluate(() => document.getElementById('menu-sheet').classList.contains('hidden'));

  await page.locator('#btn-mini-play').click();
  await page.waitForTimeout(1200);
  report.mobile.miniPlay = await page.evaluate(() => ({ paused: document.getElementById('lofi-player').paused, dur: document.getElementById('lofi-player').duration }));

  const scenes = [];
  for (let i = 0; i < 8; i++) {
    await page.locator('#scene-strip .scene-btn').nth(i).click();
    await page.waitForFunction(() => { const v = document.querySelector('.stage-video.active'); return v && v.readyState >= 2 && v.videoWidth === 1280; }, null, { timeout: 15000 });
    const v = await page.evaluate(() => { const v = document.querySelector('.stage-video.active'); return { rs: v.readyState, paused: v.paused }; });
    scenes.push(v);
  }
  report.mobile.scenes = scenes;
  report.mobile.finalStage = await stageInfo(page);
  await ctx.close();
}

await browser.close();
fs.writeFileSync(outDir + '/' + prefix + '_v2_report.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));

const bad = [];
if (report.consoleErrors.length) bad.push('console');
if (report.pageErrors.length) bad.push('pageerror');
if (report.failedRequests.length) bad.push('http');
if (report.audioHttp.some((a) => a.status !== 200)) bad.push('audio');
if (report.desktop.stage.coverage < 0.95 || report.desktop.stage.overflowX) bad.push('desktop coverage');
if (report.mobile.stageBefore.coverage < 0.95 || report.mobile.stageBefore.overflowX) bad.push('mobile coverage');
if (report.mobile.stageBefore.canvasH < report.mobile.stageBefore.vh - 1) bad.push('mobile height');
if (!(report.mobile.pan.canvasShift < -40)) bad.push('pan');
if (report.mobile.pan.hotspotShift === null || Math.abs(report.mobile.pan.hotspotShift - report.mobile.pan.canvasShift) > 3) bad.push('hotspot follow');
if (!report.desktop.primaryCloseup.open || !report.mobile.primaryCloseup.open) bad.push('cta');
if (!report.desktop.audioSheetOpen || !report.desktop.menuOpen || !report.mobile.audioSheetOpen || !report.mobile.menuOpen) bad.push('sheets');
if (report.desktop.scenes.some((s) => s.paused || s.rs < 2) || report.mobile.scenes.some((s) => s.paused || s.rs < 2)) bad.push('videos');
if (bad.length) { console.error('QA FAIL', bad.join(', ')); process.exit(1); }
console.log('QA PASS');
