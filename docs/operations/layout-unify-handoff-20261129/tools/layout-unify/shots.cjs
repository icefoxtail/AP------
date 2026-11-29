// 쪽마다 PNG 저장. usage: node shots.cjs <base|work> <E|M> <qpp> <시험지 경로 또는 파일명 일부>
//  출력: out/<라벨>/shots/<엔진>-qpp<n>/<시험지 파일명>/p01.png ...
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const { serve, loadBank, WT } = require('./measure.cjs');
(async () => {
  const [label, engine, qppS, key] = process.argv.slice(2);
  if (!label || !engine || !qppS || !key) { console.error('usage: node shots.cjs <base|work> <E|M> <qpp> <시험지 경로 또는 파일명 일부>'); process.exit(2); }
  const qpp = Number(qppS);
  const picks = JSON.parse(fs.readFileSync('D:/AI_WS/tmp/engine-robust/picks.json', 'utf8')).map(p => p.f);
  const exam = picks.find(f => f === key) || picks.find(f => f.includes(key)) || (fs.existsSync(path.join(WT, 'archive', key)) ? key : null);
  if (!exam) { console.error('시험지를 찾지 못했다:', key); process.exit(2); }
  const server = await serve(label);
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, serviceWorkers: 'block', deviceScaleFactor: 1.5 });
  await context.route('**/*', route => (route.request().url().startsWith(baseUrl) ? route.fallback() : route.abort()));
  const page = await context.newPage();
  await page.addInitScript(() => { window.print = () => {}; });
  if (engine === 'M') {
    const qs = loadBank(exam).map((q, i) => ({ ...q, sourceArchiveFile: exam, sourceOrdinal: i + 1 }));
    await page.goto(baseUrl + '/__seed.html');
    await page.evaluate(({ qs, qpp }) => { localStorage.setItem('mixedQuestions_cmp', JSON.stringify(qs)); localStorage.setItem('mixedMeta_cmp', JSON.stringify({ title: 'cmp', qpp, count: qs.length })); }, { qs, qpp });
    await page.goto(`${baseUrl}/archive/mixed_engine.html?key=cmp&mode=exam&qpp=${qpp}&assetBase=off&prewarm=0&snapshotCache=0`, { waitUntil: 'commit', timeout: 60000 });
  } else await page.goto(`${baseUrl}/archive/engine.html?data=${exam}&mode=exam&qpp=${qpp}&assetBase=off`, { waitUntil: 'commit', timeout: 60000 });
  await page.waitForFunction(() => document.documentElement.dataset.apRenderReady === 'true' || document.documentElement.dataset.apRenderError, null, { timeout: 90000, polling: 250 }).catch(() => {});
  await page.waitForTimeout(500);
  const dir = path.join(__dirname, 'out', label, 'shots', `${engine}-qpp${qpp}`, exam.split('/').pop());
  fs.mkdirSync(dir, { recursive: true });
  const pages = page.locator('#print-area .page');
  const n = await pages.count();
  for (let i = 0; i < n; i++) await pages.nth(i).screenshot({ path: path.join(dir, `p${String(i + 1).padStart(2, '0')}.png`) });
  console.log(`${n}쪽 저장: ${dir}`);
  await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1); });
