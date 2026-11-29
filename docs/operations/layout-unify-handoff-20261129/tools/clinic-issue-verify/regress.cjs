const fs = require('fs');
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const V = 'D:/AI_WS/tmp/clinic-issue-verify', OUT = `${V}/shots`;
const creds = JSON.parse(fs.readFileSync(`${V}/creds.json`, 'utf8'));
const API = 'http://127.0.0.1:8788', WEB = 'http://127.0.0.1:8793';
let proxied = 0; const aborted = [];
const sql = async (q) => (await fetch(`${API}/__sql`, { method: 'POST', body: q })).json();
(async () => {
  const login = await (await fetch(`${API}/api/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login_id: creds.login_id, password: creds.password }) })).json();
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 }, serviceWorkers: 'block' });
  await ctx.route('**/*', async (route) => {
    const r = route.request(); const u = new URL(r.url());
    if (u.hostname === '127.0.0.1' || u.hostname === 'localhost') return route.continue();
    if (u.hostname === 'ap-math-os-v2612.js-pdf.workers.dev') {
      if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
      proxied++;
      const h = { ...r.headers() }; delete h.host; delete h.origin; delete h.referer;
      const res = await fetch(API + u.pathname + u.search, { method: r.method(), headers: h, body: ['GET', 'HEAD'].includes(r.method()) ? undefined : r.postDataBuffer() });
      const rh = {}; res.headers.forEach((v, k) => { if (!['content-encoding', 'content-length', 'transfer-encoding'].includes(k)) rh[k] = v; });
      rh['access-control-allow-origin'] = '*';
      return route.fulfill({ status: res.status, headers: rh, body: Buffer.from(await res.arrayBuffer()) });
    }
    aborted.push(u.origin + u.pathname); return route.abort();
  });
  await ctx.addInitScript((s) => localStorage.setItem('APMATH_SESSION', s), JSON.stringify({ id: login.id, role: login.role, name: login.name, login_id: login.login_id, session_token: login.session_token }));
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  // 권한 없는 반
  await page.goto(`${WEB}/archive/workspace.html?view=clinic&clinic_class=c2&issue=1`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(4000);
  console.log('c2 issue url:', JSON.stringify((await page.evaluate(() => document.querySelector('[data-cl-surface]')?.innerText || document.body.innerText)).replace(/\s+/g, ' ').slice(0, 300)));
  console.log('c2 student pills shown:', await page.locator('[data-cl="issue-student"]').count(), '| x1 visible:', await page.locator('text=다른반학생').count());
  await page.screenshot({ path: `${OUT}/pc-r1-forbidden-class-url.png` });
  // 보기 흐름: 반 → 학생 → 목록 → 삭제
  await page.goto(`${WEB}/archive/workspace.html?view=clinic&clinic_class=c1`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-cl-new]', { timeout: 30000 }); await page.waitForTimeout(1500);
  const byStudent = page.locator('[data-cl="by"][data-by="student"], button:has-text("학생별")').first();
  await byStudent.click(); await page.waitForTimeout(500);
  await page.locator('button:has-text("김하늘"), [data-cl="student"]:has-text("김하늘")').first().click();
  await page.waitForTimeout(1500);
  const listText = (await page.evaluate(() => document.querySelector('[data-cl-surface]').innerText)).replace(/\s+/g, ' ');
  console.log('view student list:', JSON.stringify(listText.slice(0, 400)));
  await page.screenshot({ path: `${OUT}/pc-r2-view-student.png`, fullPage: true });
  const before = await sql("SELECT count(*) n FROM wrong_clinic_packets WHERE recipient_student_id='s1' AND status='active'");
  page.once('dialog', (d) => d.accept());
  const del = page.locator('[data-cl="delete"], button:has-text("삭제")').first();
  console.log('delete buttons', await page.locator('button:has-text("삭제")').count());
  await del.click(); await page.waitForTimeout(2500);
  const after = await sql("SELECT count(*) n FROM wrong_clinic_packets WHERE recipient_student_id='s1' AND status='active'");
  console.log('delete active packets s1', before[0].n, '->', after[0].n, '| all s1 rows', JSON.stringify(await sql("SELECT status, count(*) n FROM wrong_clinic_packets WHERE recipient_student_id='s1' GROUP BY status")));
  // 다른 view
  await page.goto(`${WEB}/archive/workspace.html`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);
  console.log('default view has clinic issue root:', await page.locator('[data-cl-issue-root]').count(), '| clinic surface:', await page.locator('[data-cl-surface]').count());
  await page.screenshot({ path: `${OUT}/pc-r3-default-view.png` });
  console.log('pageerrors', JSON.stringify(errs));
  await browser.close();
  console.log('regress: proxied', proxied, 'aborted non-local', aborted.length, '| reached outside 0');
})().catch((e) => { console.error('REGRESS FAIL', e.message); process.exit(1); });
