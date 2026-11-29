// 보충 샤드 실패 안내·다시 시도 확인 + 소단원 줄 숫자. 로컬 정적 서버(워크트리, 없으면 루트에서 읽기만) + 헤드리스 Chrome. 로컬 밖 요청은 abort.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const ROOT = 'D:/AP-worktrees/unit-small-20261129', FALLBACK = 'C:/Users/USER/Desktop/AP------';
const OUT = 'D:/AI_WS/tmp/unit-small/shots', PORT = 8819;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = path.join(ROOT, p);
  if (!fs.existsSync(file)) file = path.join(FALLBACK, p);
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404); res.end('nf'); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT);
const hash = encodeURIComponent(Buffer.from(JSON.stringify({ role: 'teacher', login_id: 'browser-qa', name: '브라우저 검수' }), 'utf8').toString('base64'));
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const report = { leaked: 0 };
async function open(failKeys) {
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, serviceWorkers: 'block' });
  const log = { shard: [], aborted: [] };
  const ctl = { fail: failKeys };
  await context.route('**/*', route => {
    const url = route.request().url();
    if (!/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(url)) { report.leaked += 1; (report.leakedUrls ||= []).push(url.slice(0, 120)); return route.abort(); }
    if (url.includes('archive2-catalog-shards-v1/')) {
      log.shard.push(url);
      if (ctl.fail && ctl.fail.some(k => url.includes(k))) { log.aborted.push(url); return route.abort(); }
    }
    return route.continue();
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(`http://127.0.0.1:${PORT}/archive/unit-past-exams.html?grade=h2&course=${encodeURIComponent('기하')}#apmsess=${hash}`);
  await page.waitForSelector('.ug-table', { timeout: 180000 });
  return { context, page, log, ctl, errors };
}
try {
  // 1) 정상: 표가 뜬 뒤 받는 샤드 = 보충 샤드
  const a = await open(null);
  const before = a.log.shard.length;
  await a.page.waitForTimeout(8000);
  report.allShards = a.log.shard.map(u => u.split('archive2-catalog-shards-v1/')[1]); const supp = a.log.shard.slice(before).map(u => u.split('archive2-catalog-shards-v1/')[1].split('?')[0]);
  report.okSupplementRequests = supp;
  // 소단원 줄: 공간좌표 펼치기
  const row = a.page.locator('.ug-row', { hasText: '공간좌표' }).first();
  await row.scrollIntoViewIfNeeded();
  report.unitRowText = (await row.innerText()).replace(/\s+/g, ' ').slice(0, 200);
  const tog = row.locator('button[aria-expanded]').first();
  if (await tog.count()) await tog.click();
  await a.page.waitForTimeout(500);
  report.childRows = await a.page.evaluate(() => [...document.querySelectorAll('.ug-row')].filter(r => r.classList.contains('ug-subrow')).slice(0, 8).map(r => r.innerText.replace(/\s+/g, ' ').slice(0, 160)));
  await row.scrollIntoViewIfNeeded();
  await a.page.screenshot({ path: `${OUT}/pc-geo-subunit.png` });
  await a.context.close();
  // 2) 보충 샤드 실패
  if (supp.length) {
    const b = await open(supp);
    await b.page.waitForTimeout(6000);
    const opts = b.page.locator('#ug-opts');
    if (!(await opts.getAttribute('open'))) await opts.locator('summary').click();
    report.failNotice = await b.page.locator('#ug-pool').innerText();
    const n0 = b.log.aborted.length;
    const cells = b.page.locator('.ug-cell:not(.is-zero)');
    for (let i = 0; i < 4; i += 1) { await cells.nth(i).click(); await b.page.waitForTimeout(400); }
    report.abortedBeforeClicks = n0; report.abortedAfter4Clicks = b.log.aborted.length;
    await b.page.locator('#ug-pool').scrollIntoViewIfNeeded();
    await b.page.screenshot({ path: `${OUT}/pc-supplement-failed.png` });
    // 다시 시도 → 성공
    b.ctl.fail = null;
    const s0 = b.log.shard.length;
    await b.page.locator('#ug-pool button', { hasText: '다시 시도' }).click();
    await b.page.waitForTimeout(8000);
    report.retryRequests = b.log.shard.length - s0;
    report.afterRetryPool = await b.page.locator('#ug-pool').innerText().catch(() => 'gone');
    report.afterRetryHasRetryBtn = await b.page.locator('#ug-pool button', { hasText: '다시 시도' }).count();
    report.errors = b.errors.slice(0, 5);
    await b.context.close();
  }
} catch (error) { report.error = String(error && error.stack || error).slice(0, 800); }
console.log(JSON.stringify(report, null, 1));
await browser.close();
process.exit(0);
