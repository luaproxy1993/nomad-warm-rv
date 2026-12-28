import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('/workspace/rv-zombie-survival-build/node_modules/playwright');
import fs from 'node:fs';

const targetUrl = process.argv[2] || 'http://127.0.0.1:18794/';
const prefix = process.argv[3] || 'local';
const outDir = '/workspace/lofi-rv/qa';
fs.mkdirSync(outDir, { recursive: true });

const report = { url: targetUrl, prefix, consoleErrors: [], pageErrors: [], failedRequests: [], audioHttp: [], viewports: {} };

const browser = await chromium.launch({
  headless: true,
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'],
});

async function checkViewport(name, viewport, mobile) {
  const context = await browser.newContext({ viewport, hasTouch: mobile, isMobile: mobile });
  const page = await context.newPage();
  page.on('console', (m) => { if (m.type() === 'error') report.consoleErrors.push(name + ': ' + m.text()); });
  page.on('pageerror', (e) => report.pageErrors.push(name + ': ' + String(e)));
  page.on('response', (r) => { if (r.status() >= 400) report.failedRequests.push(name + ' ' + r.status() + ' ' + r.url()); });

  const resp = await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 45000 });
  const http = resp ? resp.status() : 0;
  await page.waitForFunction(() => {
    const v = document.querySelector('.stage-video.active');
    return v && v.readyState >= 2;
  }, { timeout: 20000 });

  const files = ['lofi_cold_rainy.mp3', 'lofi_just_a_dream.mp3', 'lofi_friends_forever.mp3', 'lofi_short_walk.mp3'];
  const audioHttp = [];
  for (const f of files) {
    const u = new URL('./audio/' + f, targetUrl).href;
    const r = await page.request.get(u);
    audioHttp.push({ file: f, status: r.status(), type: r.headers()['content-type'], bytes: (await r.body()).length });
  }
  if (name === 'desktop') report.audioHttp = audioHttp;

  await page.locator('.tab-btn[data-tab="audio"]').click();
  await page.waitForTimeout(200);

  const durations = await page.evaluate(async () => {
    const files = ['./audio/lofi_cold_rainy.mp3', './audio/lofi_just_a_dream.mp3', './audio/lofi_friends_forever.mp3', './audio/lofi_short_walk.mp3'];
    const out = [];
    for (const src of files) {
      const a = document.createElement('audio');
      a.preload = 'metadata';
      a.src = src;
      const dur = await new Promise((resolve) => {
        const t = setTimeout(() => resolve(-1), 15000);
        a.addEventListener('loadedmetadata', () => { clearTimeout(t); resolve(a.duration); }, { once: true });
        a.addEventListener('error', () => { clearTimeout(t); resolve(-2); }, { once: true });
      });
      out.push({ src, duration: dur });
    }
    return out;
  });

  await page.locator('#btn-play-track').click();
  await page.waitForFunction(() => {
    const a = document.getElementById('lofi-player');
    return a && !a.paused && a.currentTime > 0.15 && a.duration > 30;
  }, { timeout: 15000 });

  const afterPlay = await page.evaluate(() => {
    const a = document.getElementById('lofi-player');
    return {
      paused: a.paused,
      currentTime: a.currentTime,
      duration: a.duration,
      src: a.currentSrc,
      title: document.getElementById('np-title').textContent,
      badge: document.getElementById('audio-state-badge').textContent,
      volume: a.volume,
    };
  });

  // scene switch should not stop music
  await page.locator('.scene-btn').nth(3).click();
  await page.waitForTimeout(400);
  const afterScene = await page.evaluate(() => {
    const a = document.getElementById('lofi-player');
    return { paused: a.paused, t: a.currentTime, scene: document.getElementById('scene-title').textContent };
  });

  // open a closeup, music continues
  await page.locator('.tab-btn[data-tab="interact"]').click();
  await page.locator('.mini-launch').nth(4).click();
  await page.waitForTimeout(300);
  const afterCloseup = await page.evaluate(() => {
    const a = document.getElementById('lofi-player');
    return { paused: a.paused, t: a.currentTime, modalOpen: !document.getElementById('closeup-modal').classList.contains('hidden') };
  });
  await page.locator('#btn-close-modal').click();

  await page.locator('.tab-btn[data-tab="audio"]').click();
  const beforeNext = await page.evaluate(() => document.getElementById('np-title').textContent);
  await page.locator('#btn-next-track').click();
  await page.waitForFunction((prev) => {
    const a = document.getElementById('lofi-player');
    return document.getElementById('np-title').textContent !== prev && a && !a.paused && a.duration > 30;
  }, beforeNext, { timeout: 15000 });
  const afterNext = await page.evaluate(() => {
    const a = document.getElementById('lofi-player');
    return { title: document.getElementById('np-title').textContent, paused: a.paused, duration: a.duration, src: a.currentSrc };
  });

  await page.locator('#btn-prev-track').click();
  await page.waitForTimeout(600);
  const afterPrev = await page.evaluate(() => document.getElementById('np-title').textContent);

  await page.locator('#btn-loop-mode').click();
  const loopLabel = await page.locator('#btn-loop-mode').textContent();

  await page.locator('#vol-music').fill('40');
  await page.locator('#vol-music').dispatchEvent('input');
  await page.locator('#vol-rain').fill('70');
  await page.locator('#vol-rain').dispatchEvent('input');
  await page.locator('#vol-vinyl').fill('20');
  await page.locator('#vol-vinyl').dispatchEvent('input');
  const vols = await page.evaluate(() => ({
    music: document.getElementById('lofi-player').volume,
    rain: document.getElementById('vol-rain').value,
    vinyl: document.getElementById('vol-vinyl').value,
  }));

  await page.locator('#btn-play-track').click();
  await page.waitForTimeout(250);
  const paused = await page.evaluate(() => document.getElementById('lofi-player').paused);
  await page.locator('#btn-play-track').click();
  await page.waitForFunction(() => {
    const a = document.getElementById('lofi-player');
    return a && !a.paused;
  }, { timeout: 10000 });

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  await page.locator('.tab-btn[data-tab="audio"]').click();
  await page.waitForTimeout(200);
  const shot = name === 'desktop'
    ? outDir + '/' + prefix + '_audio_panel.png'
    : outDir + '/' + prefix + '_audio_mobile.png';
  await page.screenshot({ path: shot, fullPage: false });

  // existing closeup sanity: selfheat still works
  await page.locator('.tab-btn[data-tab="interact"]').click();
  await page.locator('.mini-launch').nth(0).click();
  await page.locator('#btn-sh-cook').click();
  const selfheat = await page.locator('#sh-progress-box').isVisible();
  await page.locator('#btn-close-modal').click();

  const scenes = [];
  for (let i = 0; i < 8; i++) {
    await page.locator('.scene-btn').nth(i).click();
    await page.waitForFunction(() => {
      const v = document.querySelector('.stage-video.active');
      return v && v.readyState >= 2 && v.videoWidth === 1280;
    }, { timeout: 15000 });
    scenes.push(await page.evaluate(() => {
      const v = document.querySelector('.stage-video.active');
      return { readyState: v.readyState, paused: v.paused, w: v.videoWidth, h: v.videoHeight };
    }));
  }

  report.viewports[name] = {
    http, overflow, durations, afterPlay, afterScene, afterCloseup, beforeNext, afterNext, afterPrev, loopLabel, vols, pausedAfterPauseClick: paused, selfheat, scenes,
  };
  await context.close();
}

await checkViewport('desktop', { width: 1280, height: 800 }, false);
await checkViewport('mobile', { width: 390, height: 844 }, true);
await browser.close();

console.log(JSON.stringify(report, null, 2));

const bad = [];
if (report.consoleErrors.length) bad.push('console');
if (report.pageErrors.length) bad.push('pageerror');
if (report.failedRequests.length) bad.push('404');
if (report.audioHttp.some((a) => a.status !== 200)) bad.push('audio http');
for (const [name, v] of Object.entries(report.viewports)) {
  if (v.http !== 200) bad.push(name + ' http');
  if (v.overflow) bad.push(name + ' overflow');
  if (v.durations.some((d) => !(d.duration > 30))) bad.push(name + ' duration');
  if (v.afterPlay.paused || !(v.afterPlay.duration > 30)) bad.push(name + ' play');
  if (v.afterScene.paused) bad.push(name + ' scene stopped music');
  if (v.afterCloseup.paused) bad.push(name + ' closeup stopped music');
  if (v.afterNext.paused || v.afterNext.title === v.beforeNext) bad.push(name + ' next');
  if (!v.pausedAfterPauseClick) bad.push(name + ' pause');
  if (Math.abs(v.vols.music - 0.4) > 0.02) bad.push(name + ' music volume');
  if (v.scenes.some((s) => s.paused || s.readyState < 2)) bad.push(name + ' video');
}
if (bad.length) {
  console.error('QA FAIL', bad.join(', '));
  process.exit(1);
}
console.log('QA PASS');
