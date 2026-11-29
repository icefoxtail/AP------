// 로컬 끝까지 출제 확인. 로컬(127.0.0.1) 밖 요청: 운영 API 주소는 로컬 Worker로 fulfill 프록시, 나머지 abort.
const fs = require('fs');
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const V = 'D:/AI_WS/tmp/clinic-issue-verify';
const OUT = `${V}/shots`; fs.mkdirSync(OUT, { recursive: true });
const creds = JSON.parse(fs.readFileSync(`${V}/creds.json`, 'utf8'));
const API = 'http://127.0.0.1:8788', WEB = 'http://127.0.0.1:8793';
const sql = async (q) => (await fetch(`${API}/__sql`, { method: 'POST', body: q })).json();
const stats = { proxied: 0, aborted: [], posts: [], netOutside: 0 };
let fail = '';  // '' | '500' | 'abort'
const log = (...a) => console.log(...a);

async function makeContext(browser, viewport) {
  const ctx = await browser.newContext({ viewport, serviceWorkers: 'block', isMobile: viewport.width < 500, hasTouch: viewport.width < 500 });
  await ctx.route('**/*', async (route) => {
    const r = route.request(); const u = new URL(r.url());
    if (u.hostname === '127.0.0.1' || u.hostname === 'localhost') return route.continue();
    if (u.hostname === 'ap-math-os-v2612.js-pdf.workers.dev') {
      const p = u.pathname + u.search;
      if (r.method() === 'POST' && u.pathname === '/api/wrong-clinics') {
        stats.posts.push({ fail, body: r.postData() });
        if (fail === '500') return route.fulfill({ status: 500, contentType: 'application/json', body: '{"error":"injected"}' });
        if (fail === 'abort') return route.abort('connectionreset');
      }
      if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
      stats.proxied++;
      const h = { ...r.headers() }; delete h.host; delete h.origin; delete h.referer;
      const res = await fetch(API + p, { method: r.method(), headers: h, body: ['GET', 'HEAD'].includes(r.method()) ? undefined : r.postDataBuffer() });
      const buf = Buffer.from(await res.arrayBuffer());
      const rh = {}; res.headers.forEach((v, k) => { if (!['content-encoding', 'content-length', 'transfer-encoding'].includes(k)) rh[k] = v; });
      rh['access-control-allow-origin'] = '*';
      return route.fulfill({ status: res.status, headers: rh, body: buf });
    }
    stats.aborted.push(u.origin + u.pathname);
    return route.abort();
  });
  return ctx;
}
const shot = async (page, name, full = false) => { await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: full }); log('shot', name); };

async function login(page) {
  await page.goto(`${WEB}/apmath/index.html`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#login-id', { timeout: 30000 });
  await page.fill('#login-id', creds.login_id);
  await page.fill('#login-pw', creds.password);
  await page.press('#login-pw', 'Enter');
  await page.waitForFunction(() => { try { return !!JSON.parse(localStorage.getItem('APMATH_SESSION') || 'null')?.session_token; } catch { return false; } }, null, { timeout: 30000 });
  log('login ok');
}
async function openIssue(page) {
  await page.goto(`${WEB}/archive/workspace.html?view=clinic`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2500);
  const chip = page.locator('[data-cl="class"][data-id="c1"], [data-cl-class="c1"], button:has-text("중2A")').first();
  if (await chip.count()) await chip.click().catch(() => {});
  await page.waitForSelector('[data-cl-new]', { timeout: 30000 });
  await page.click('[data-cl-new]');
  await page.waitForSelector('[data-cl-issue-root]', { timeout: 20000 });
}
async function pickAll(page, mode) {
  for (const id of ['s1', 's2', 's3', 's4']) await page.click(`[data-cl="issue-student"][data-id="${id}"]`);
  const n = await page.locator('[data-cl-exam]:not([disabled])').count();
  for (let i = 0; i < n; i++) await page.locator('[data-cl-exam]:not([disabled])').nth(i).check();
  if (mode === 'class') await page.click('[data-cl-mode="class"]');
  await page.waitForTimeout(200);
  return page.evaluate(() => { const el = document.querySelector('[data-cl-sum]'); return el && { text: el.textContent.trim(), students: el.dataset.students, items: el.dataset.items, skipped: document.querySelector('[data-cl-skipped]')?.textContent.trim() || '' }; });
}
async function submit(page) {
  page.once('dialog', (d) => { log('confirm:', d.message().replace(/\n/g, ' / ')); d.accept(); });
  await page.click('[data-cl="issue-submit"]');
}
const counts = async () => { const r = await sql(`SELECT (SELECT count(*) FROM wrong_clinic_sets) s,(SELECT count(*) FROM wrong_clinic_distributions) d,(SELECT count(*) FROM wrong_clinic_packets) p,(SELECT count(*) FROM wrong_clinic_packet_items) i`).catch(() => null); return Array.isArray(r) ? r[0] : 'no tables yet'; };
const packets = () => sql(`SELECT p.set_id, p.recipient_student_id sid, p.item_count, count(i.id) n, group_concat(substr(i.archive_file,-20) || '#' || i.question_no) q FROM wrong_clinic_packets p LEFT JOIN wrong_clinic_packet_items i ON i.packet_id=p.id GROUP BY p.id ORDER BY p.created_at, p.recipient_student_id`);

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await makeContext(browser, { width: 1366, height: 900 });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => log('PAGEERROR', e.message));
  await login(page);
  log('before', JSON.stringify(await counts()));

  // a. 학생별
  await openIssue(page);
  log('student summary', JSON.stringify(await pickAll(page, 'student')));
  await page.click('[data-cl="issue-preview"]');
  await page.waitForSelector('[data-cl-frame]'); await page.waitForTimeout(5000);
  const fr = page.frames().find((f) => f.url().includes('wrong_print_engine'));
  log('preview text', JSON.stringify(fr ? (await fr.evaluate(() => document.body.innerText.slice(0, 160))) : 'NO FRAME'));
  await shot(page, 'pc-a1-before-submit', true);
  log('button', await page.textContent('[data-cl="issue-submit"]'));
  await submit(page);
  await page.waitForFunction(() => !document.querySelector('[data-cl-issue-root]'), null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  const after = await page.evaluate(() => (document.querySelector('[data-cl-surface]') || document.body).innerText.slice(0, 600));
  log('after submit text', JSON.stringify(after));
  await shot(page, 'pc-a2-after-submit', true);
  log('after a', JSON.stringify(await counts()));
  log('a packets', JSON.stringify(await packets()));
  log('a sets/dists', JSON.stringify(await sql(`SELECT id, title, mode FROM wrong_clinic_sets`)), JSON.stringify(await sql(`SELECT * FROM wrong_clinic_distributions`)).slice(0, 600));

  // c. 반 공통
  await openIssue(page);
  log('class summary', JSON.stringify(await pickAll(page, 'class')));
  await submit(page);
  await page.waitForFunction(() => !document.querySelector('[data-cl-issue-root]'), null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  await shot(page, 'pc-c-after-class-submit', true);
  log('after c', JSON.stringify(await counts()));
  log('all packets', JSON.stringify(await packets()));

  // f. 실패 경로
  for (const mode of ['500', 'abort']) {
    fail = mode;
    const before = await counts();
    await openIssue(page);
    await pickAll(page, 'student');
    await submit(page);
    await page.waitForSelector('[data-cl-issue-error]', { timeout: 60000 });
    const err = await page.textContent('[data-cl-issue-error]');
    const kept = await page.evaluate(() => ({ students: document.querySelectorAll('[data-cl="issue-student"][aria-pressed="true"]').length, exams: document.querySelectorAll('[data-cl-exam]:checked').length, btn: document.querySelector('[data-cl="issue-submit"]').textContent.trim() }));
    log(`fail ${mode}:`, JSON.stringify(err.trim()), JSON.stringify(kept), 'rows before/after', JSON.stringify(before), JSON.stringify(await counts()));
    await shot(page, `pc-f-fail-${mode}`, true);
  }
  fail = '';
  // 두 번 빠르게
  {
    const before = await counts(); const postsBefore = stats.posts.length;
    let dialogs = 0; page.on('dialog', (d) => { dialogs++; d.accept(); });
    await page.locator('[data-cl="issue-submit"]').dblclick();
    await page.waitForFunction(() => !document.querySelector('[data-cl-issue-root]'), null, { timeout: 60000 });
    await page.waitForTimeout(1500);
    log('double click: dialogs', dialogs, 'posts', stats.posts.length - postsBefore, 'rows', JSON.stringify(before), '->', JSON.stringify(await counts()));
    page.removeAllListeners('dialog');
  }
  fs.writeFileSync(`${V}/posts.json`, JSON.stringify(stats.posts, null, 1));

  // 폰 390
  const pctx = await makeContext(browser, { width: 390, height: 844 });
  await pctx.addInitScript((s) => localStorage.setItem('APMATH_SESSION', s), await page.evaluate(() => localStorage.getItem('APMATH_SESSION')));
  const pp = await pctx.newPage();
  await openIssue(pp);
  await pickAll(pp, 'student');
  await shot(pp, 'phone-1-issue', true);
  await pp.evaluate(() => window.scrollTo(0, 400));
  const r = await pp.$eval('[data-cl="issue-submit"]', (el) => { const b = el.getBoundingClientRect(); const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return { top: Math.round(b.top), bottom: Math.round(b.bottom), onTop: el === hit || el.contains(hit) }; });
  log('phone sticky', JSON.stringify(r), 'overflow', await pp.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await shot(pp, 'phone-2-sticky');
  // 하단 고정 단추에 가려지는 단추가 있는지: 맨 아래까지 내려 각 단추 중심이 단추 자신인지
  const covered = await pp.evaluate(async () => {
    const bad = [];
    for (const el of document.querySelectorAll('[data-cl-issue-root] button, [data-cl-issue-root] input, [data-cl-issue-root] select')) {
      if (el.closest('[data-cl-part="submit"]')) continue;
      el.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 30));
      const b = el.getBoundingClientRect(); if (!b.width) continue;
      const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
      if (hit && !(el === hit || el.contains(hit) || hit.contains(el))) bad.push((el.textContent || el.value || el.tagName).trim().slice(0, 20));
    }
    return bad;
  });
  log('phone covered controls (centered)', JSON.stringify(covered));
  await browser.close();
  log('PROXIED to local worker', stats.proxied, '| ABORTED non-local', stats.aborted.length, [...new Set(stats.aborted)].slice(0, 8).join(' | '));
  log('REACHED NETWORK OUTSIDE LOCAL: 0 (route: proxied->127.0.0.1:8788 or aborted)');
})().catch((e) => { console.error('DRIVE FAIL', e); process.exit(1); });
