// 해설 모드가 왜 오래 걸리는지 보는 일회용 점검: 막힌 요청, 콘솔 시각, ready 시각.
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const { serve } = require('./measure.cjs');
(async () => {
  const exam = process.argv[2] || 'exams/original/high/h2/1final/23_매산고_1학기_기말_고2_확률과통계.js';
  const mode = process.argv[3] || 'sol';
  const server = await serve('base');
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, serviceWorkers: 'block' });
  const t0 = Date.now();
  const aborted = [];
  await context.route('**/*', route => { const u = route.request().url(); if (u.startsWith(baseUrl)) return route.fallback(); aborted.push(((Date.now() - t0) / 1000).toFixed(1) + 's ' + u.slice(0, 120)); return route.abort(); });
  const page = await context.newPage();
  page.on('console', m => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's', m.type(), m.text().slice(0, 200)));
  const slow = [];
  page.on('requestfinished', r => { const t = r.timing(); if (t.responseEnd > 3000) slow.push(r.url().slice(-80) + ' ' + Math.round(t.responseEnd)); });
  page.on('requestfailed', r => { if (r.url().startsWith(baseUrl)) console.log('FAILED', r.url().slice(-100), r.failure()?.errorText); });
  await page.goto(`${baseUrl}/archive/engine.html?data=${exam}&mode=${mode}&qpp=4&assetBase=off`, { waitUntil: 'commit' });
  await page.waitForFunction(() => document.documentElement.dataset.apRenderReady === 'true' || document.documentElement.dataset.apRenderError, null, { timeout: 200000, polling: 250 });
  console.log('READY at', (Date.now() - t0) / 1000, 's');
  console.log('aborted:', aborted.slice(0, 20).join('\n'));
  console.log('slow:', slow.slice(0, 10).join('\n'));
  const metrics = await page.evaluate(() => { const m = window.APRenderLoop?.lastMetrics?.() || window.__AP_RENDER_METRICS__ || null; return m ? JSON.stringify(m).slice(0, 1500) : Object.keys(window).filter(k => /metric|Metric/.test(k)).join(','); });
  console.log('metrics:', metrics);
  await browser.close(); server.close();
})();
