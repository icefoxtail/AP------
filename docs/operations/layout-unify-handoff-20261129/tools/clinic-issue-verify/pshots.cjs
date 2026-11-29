// 오답 엔진 <p> 전/후 비교. node pshots.cjs before|after
const fs = require('fs');
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const V = 'D:/AI_WS/tmp/clinic-issue-verify', OUT = `${V}/shots/ptag`; fs.mkdirSync(OUT, { recursive: true });
const tag = process.argv[2] || 'before';
const creds = JSON.parse(fs.readFileSync(`${V}/creds.json`, 'utf8'));
const API = 'http://127.0.0.1:8788', WEB = 'http://127.0.0.1:8793';
const sql = async (q) => (await fetch(`${API}/__sql`, { method: 'POST', body: q })).json();
let proxied = 0; const aborted = [];
(async () => {
  const login = await (await fetch(`${API}/api/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login_id: creds.login_id, password: creds.password }) })).json();
  const keyFile = `${V}/nop-packet.txt`;
  if (!fs.existsSync(keyFile)) {
    const posts = JSON.parse(fs.readFileSync(`${V}/posts.json`, 'utf8')).filter((p) => !p.fail);
    const body = JSON.parse(posts[1].body);
    const F = 'exams/original/middle/m2/2mid/23_신흥중_2학기_중간_중2_수학.js';
    body.title = 'p 없는 시험 확인';
    body.targets = body.targets.filter((t) => t.student_id === 's2');
    body.payload.classWrongItems = body.payload.classWrongItems.slice(0, 4).map((it, i) => ({ ...it, itemKey: `nop|${i + 1}`, archiveFile: F, displayArchiveFile: F, questionNo: i + 1, displayQuestionNo: i + 1, sourceOriginRefs: [] }));
    const r = await fetch(`${API}/api/wrong-clinics`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + login.session_token }, body: JSON.stringify(body) });
    const j = await r.json(); console.log('nop packet create', r.status, j.packet_count);
    const k = await sql(`SELECT packet_key FROM wrong_clinic_packets WHERE set_id='${j.set_id}'`);
    fs.writeFileSync(keyFile, k[0].packet_key);
  }
  const pKey = (await sql("SELECT packet_key FROM wrong_clinic_packets WHERE recipient_student_id='s4' ORDER BY created_at LIMIT 1"))[0].packet_key;
  const nopKey = fs.readFileSync(keyFile, 'utf8').trim();
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 1400 }, serviceWorkers: 'block' });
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
  const result = {};
  for (const [name, key] of [['ptag', pKey], ['nop', nopKey]]) for (const mode of ['exam', 'sol']) {
    const page = await ctx.newPage();
    const errs = []; page.on('pageerror', (e) => errs.push(e.message));
    await page.goto(`${WEB}/apmath/wrong_print_engine.html?packet=${encodeURIComponent(key)}&mode=${mode}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(9000);
    const m = await page.evaluate(() => {
      const t = document.body.innerText;
      return { pLiteral: (t.match(/<\/?p>/g) || []).length, mathjax: document.querySelectorAll('mjx-container').length, imgs: document.querySelectorAll('img').length,
        choices: (t.match(/[①②③④⑤]/g) || []).length, rawDollar: (t.match(/\$[^$\s]/g) || []).length, textHash: t.replace(/\s+/g, ' ').length, pEls: document.querySelectorAll('.question p, p').length };
    });
    m.errors = errs.length;
    result[`${name}-${mode}`] = m;
    await page.screenshot({ path: `${OUT}/${tag}-${name}-${mode}.png` });
    if (name === 'nop') fs.writeFileSync(`${OUT}/${tag}-${name}-${mode}.txt`, await page.evaluate(() => document.body.innerText));
    await page.close();
  }
  await browser.close();
  console.log(JSON.stringify(result, null, 0));
  fs.writeFileSync(`${OUT}/${tag}.json`, JSON.stringify(result, null, 1));
  console.log('proxied', proxied, 'aborted non-local', aborted.length, '| reached outside 0');
})().catch((e) => { console.error('FAIL', e); process.exit(1); });
