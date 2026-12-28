import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('/workspace/rv-zombie-survival-build/node_modules/playwright');
import fs from 'node:fs';

const targetUrl = process.argv[2] || 'http://127.0.0.1:8791/';
const prefix = process.argv[3] || 'local';
const outDir = '/workspace/lofi-rv/qa';
fs.mkdirSync(outDir, { recursive: true });

const report = {
  url: targetUrl,
  prefix,
  consoleErrors: [],
  pageErrors: [],
  failedRequests: [],
  scenes: [],
  closeups: {},
  desktopOverflow: false,
  mobileOverflow: false,
};

const browser = await chromium.launch({ headless: true, executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });

// 1. Desktop 1280x800
const dCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await dCtx.newPage();
page.on('console', (m) => { if (m.type() === 'error') report.consoleErrors.push(m.text()); });
page.on('pageerror', (e) => report.pageErrors.push(String(e)));
page.on('response', (r) => { if (r.status() >= 400) report.failedRequests.push(`${r.status()} ${r.url()}`); });

await page.goto(targetUrl, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);

report.desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

// Check all 8 scenes
for (let i = 0; i < 8; i++) {
  await page.locator('.scene-btn').nth(i).click();
  await page.waitForFunction(() => {
    const v = document.querySelector('.stage-video.active');
    return v && v.readyState >= 2 && v.videoWidth === 1280 && v.videoHeight === 720;
  }, { timeout: 12000 });
  await page.waitForTimeout(250);
  const info = await page.evaluate(() => {
    const v = document.querySelector('.stage-video.active');
    return {
      title: document.getElementById('scene-title').textContent,
      readyState: v.readyState,
      w: v.videoWidth,
      h: v.videoHeight,
      paused: v.paused,
      hotspots: document.querySelectorAll('.hotspot').length,
    };
  });
  report.scenes.push(info);
}

// Back to scene 01 for desktop hero shot
await page.locator('.scene-btn').nth(0).click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/${prefix}_desktop.png`, fullPage: false });

// Test all 7 close-ups
// 1) selfheat
await page.locator('.mini-launch').nth(0).click();
await page.waitForTimeout(250);
await page.locator('#btn-sh-cook').click();
await page.locator('#btn-feed-cat').click();
await page.waitForTimeout(300);
report.closeups.selfheat = await page.locator('#sh-progress-box').isVisible();
await page.locator('#btn-close-modal').click();

// 2) coffee
await page.locator('.mini-launch').nth(1).click();
await page.waitForTimeout(250);
await page.locator('#btn-cf-brew').click();
await page.waitForTimeout(300);
report.closeups.coffee = await page.locator('#cf-progress-box').isVisible();
await page.locator('#btn-close-modal').click();

// 3) terminal (journal + gig)
await page.locator('.mini-launch').nth(2).click();
await page.waitForTimeout(250);
await page.fill('#journal-input', '雨夜松林很安静，咖啡很香。');
await page.click('#btn-save-journal');
const jCount = await page.locator('.journal-entry').count();
await page.click('#rtab-gigs');
await page.locator('#gig-list button').first().click();
report.closeups.terminal = { journalEntries: jCount, creditsAfterGig: await page.locator('#chip-credits').textContent() };
await page.locator('#btn-close-modal').click();

// 4) cockpit
await page.locator('.mini-launch').nth(3).click();
await page.waitForTimeout(250);
await page.locator('#weather-choices button').nth(2).click();
await page.locator('#btn-mode-camp').click();
report.closeups.cockpit = {
  weather: await page.locator('#chip-weather').textContent(),
  drive: await page.locator('#chip-drive').textContent(),
};
await page.locator('#weather-choices button').nth(0).click();
await page.locator('#btn-mode-cruise').click();
await page.locator('#btn-close-modal').click();

// 5) cat
await page.locator('.mini-launch').nth(4).click();
await page.waitForTimeout(300);
await page.locator('#cat-hit').click({ position: { x: 320, y: 200 } });
await page.locator('#fairy-choices button').nth(1).click();
await page.waitForTimeout(250);
await page.screenshot({ path: `${outDir}/${prefix}_closeup_cat.png`, fullPage: false });
report.closeups.cat = await page.locator('#cat-feedback').textContent();
await page.locator('#btn-close-modal').click();

// 6) mirror fog canvas
await page.locator('.mini-launch').nth(5).click();
await page.waitForTimeout(300);
const box = await page.locator('#fog-canvas').boundingBox();
await page.mouse.move(box.x + box.width * 0.38, box.y + box.height * 0.45);
await page.mouse.down();
await page.mouse.move(box.x + box.width * 0.62, box.y + box.height * 0.55, { steps: 12 });
await page.mouse.up();
await page.waitForTimeout(250);
await page.screenshot({ path: `${outDir}/${prefix}_closeup.png`, fullPage: false });
const alphaCenter = await page.evaluate(() => {
  const c = document.getElementById('fog-canvas');
  const d = c.getContext('2d').getImageData(Math.round(c.width * 0.5), Math.round(c.height * 0.5), 1, 1).data;
  return d[3];
});
report.closeups.mirror = { centerAlphaAfterWipe: alphaCenter };
await page.locator('#btn-close-modal').click();

// 7) drone order + wait + unbox
await page.locator('.mini-launch').nth(6).click();
await page.waitForTimeout(250);
await page.locator('#drone-order-list button').first().click();
await page.waitForSelector('#btn-unbox-now', { timeout: 14000 });
await page.locator('#btn-unbox-now').click();
await page.waitForTimeout(250);
report.closeups.drone = { unboxed: await page.locator('#drone-order-list').isVisible() };
await page.locator('#btn-close-modal').click();

await dCtx.close();

// 2. Mobile 390x844
const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const mPage = await mCtx.newPage();
mPage.on('console', (m) => { if (m.type() === 'error') report.consoleErrors.push('mobile: ' + m.text()); });
mPage.on('pageerror', (e) => report.pageErrors.push('mobile: ' + String(e)));
mPage.on('response', (r) => { if (r.status() >= 400) report.failedRequests.push(`mobile ${r.status()} ${r.url()}`); });

await mPage.goto(targetUrl, { waitUntil: 'networkidle' });
await mPage.waitForFunction(() => {
  const v = document.querySelector('.stage-video.active');
  return v && v.readyState >= 2;
}, { timeout: 12000 });
await mPage.waitForTimeout(450);
report.mobileOverflow = await mPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
await mPage.screenshot({ path: `${outDir}/${prefix}_mobile.png`, fullPage: false });

await mCtx.close();
await browser.close();

console.log(JSON.stringify(report, null, 2));
if (
  report.consoleErrors.length ||
  report.pageErrors.length ||
  report.failedRequests.length ||
  report.desktopOverflow ||
  report.mobileOverflow ||
  report.scenes.some((s) => s.paused || s.readyState < 2 || s.w !== 1280 || s.h !== 720)
) {
  process.exit(1);
}
