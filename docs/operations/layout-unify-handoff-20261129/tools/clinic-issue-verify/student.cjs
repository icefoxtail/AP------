// 학생 포털(로컬) + 오답 출력 엔진 <p> 비교. 로컬 밖: 운영 API는 로컬 Worker로 fulfill, 나머지 abort.
const fs = require('fs');
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const V = 'D:/AI_WS/tmp/clinic-issue-verify', OUT = `${V}/shots`;
const creds = JSON.parse(fs.readFileSync(`${V}/creds.json`, 'utf8'));
const API = 'http://127.0.0.1:8788', WEB = 'http://127.0.0.1:8793';
let proxied = 0; const aborted = [];
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true });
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
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  await page.goto(`${WEB}/apmath/student/index.html`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#student-name', { timeout: 30000 });
  await page.fill('#student-name', '김하늘');
  await page.fill('#student-pin', creds.student_pin);
  await page.press('#student-pin', 'Enter');
  await page.waitForTimeout(4000);
  await page.evaluate(() => window.renderClinicList && window.renderClinicList());
  await page.waitForTimeout(3000);
  const txt = await page.evaluate(() => document.getElementById('app')?.innerText.slice(0, 700));
  console.log('portal clinic text', JSON.stringify(txt));
  await page.screenshot({ path: `${OUT}/student-1-clinic-list.png`, fullPage: true });
  const key = (await (await fetch(API + '/__sql', { method: 'POST', body: "SELECT packet_key FROM wrong_clinic_packets WHERE recipient_student_id='s1' ORDER BY created_at LIMIT 1" })).json())[0].packet_key;
  console.log('packet key found', !!key);
  if (key) {
    const p2 = await ctx.newPage();
    await p2.goto(`${WEB}/apmath/wrong_print_engine.html?packet=${encodeURIComponent(key)}&mode=exam&fit=screen&studentReview=1`, { waitUntil: 'domcontentloaded' });
    await p2.waitForTimeout(7000);
    const t = await p2.evaluate(() => document.body.innerText.slice(0, 400));
    console.log('student packet text', JSON.stringify(t), 'has <p> literal', /<p>/.test(t));
    await p2.screenshot({ path: `${OUT}/student-2-packet-exam.png`, fullPage: false });
  }
  // 교사 쪽 packet을 같은 엔진으로(아카이브와 무관한 기존 경로): <p> 문자열이 보이는지
  const pk = await (await fetch(`${API}/__sql`, { method: 'POST', body: "SELECT packet_key FROM wrong_clinic_packets WHERE recipient_student_id='s4' ORDER BY created_at LIMIT 1" })).json();
  if (pk[0]) {
    const p3 = await ctx.newPage();
    await p3.goto(`${WEB}/apmath/wrong_print_engine.html?packet=${encodeURIComponent(pk[0].packet_key)}&mode=exam`, { waitUntil: 'domcontentloaded' });
    await p3.waitForTimeout(7000);
    const t = await p3.evaluate(() => document.body.innerText);
    console.log('engine direct (s4 packet) has <p> literal', /<p>/.test(t), JSON.stringify((t.match(/.{0,30}<p>.{0,30}/) || [''])[0]));
  }
  await browser.close();
  console.log('student run: proxied', proxied, 'aborted non-local', aborted.length, '| reached outside 0');
})().catch((e) => { console.error('STUDENT FAIL', e); process.exit(1); });
