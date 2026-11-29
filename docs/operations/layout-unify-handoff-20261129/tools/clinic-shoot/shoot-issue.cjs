// 아카이브 클리닉 출제 단계 화면 확인: 로컬 정적 서버 + 헤드리스 Chrome. 로컬 밖 요청은 전부 가짜 응답(API) 또는 abort.
// "출제" 단추는 누르지 않는다(미리보기까지만).
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');

const ROOT = 'D:/AP-worktrees/clinic-issue2-20261129';
const OUT = 'D:/AI_WS/tmp/clinic-issue-ui/shots';
const PORT = 8793;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.gz': 'application/gzip' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  let file = path.join(ROOT, decodeURIComponent(url.pathname));
  if (!file.startsWith(path.normalize(ROOT))) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (!err && st.isDirectory()) file = path.join(file, 'index.html');
    fs.readFile(file, (e, data) => {
      if (e) { res.writeHead(404); return res.end('nf'); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
      res.end(data);
    });
  });
});

const FILE = 'exams/original/middle/m2/2mid/19_신흥중_2학기_중간_중2_수학.js';
const FILE2 = 'exams/original/middle/m2/2mid/18_동산중_2학기_중간_중2_수학.js';
const names = ['김하늘', '이도윤', '박서준', '최유나', '정민재', '한지우', '오세린', '윤태오'];
function byClass() {
  const students = names.map((name, i) => ({ id: `s${i + 1}`, name, grade: '중2' }));
  const sessions = [], wrong = [];
  const add = (aid, date, title, file, qc, sid, wrongs) => {
    const id = `${aid}-${sid}`;
    sessions.push({ id, assignment_id: aid, class_id: 'c1', student_id: sid, exam_date: date, exam_title: title, archive_file: file, question_count: qc });
    wrongs.forEach((q) => wrong.push({ session_id: id, question_id: q }));
  };
  const w1 = [[2, 5, 7], [2, 9], [], [3, 5, 11, 14], [2], [6, 8], [2, 5], []];
  const w2 = [[1, 4], [], [3], [1, 2, 6], [], [4], [], []];
  students.forEach((s, i) => add('a1', '2026-11-20', '2학기 중간 대비 1회', FILE, 20, s.id, w1[i]));
  students.slice(0, 6).forEach((s, i) => add('a2', '2026-11-27', '2학기 중간 대비 2회', FILE2, 20, s.id, w2[i]));
  students.slice(0, 5).forEach((s) => add('a3', '2026-09-12', '9월 단원평가', FILE2, 20, s.id, [1]));
  return {
    success: true, students, sessions, wrong_answers: wrong, blueprints: [],
    assignments: [
      { id: 'a1', class_id: 'c1', exam_date: '2026-11-20', exam_title: '2학기 중간 대비 1회', archive_file: FILE, question_count: 20 },
      { id: 'a2', class_id: 'c1', exam_date: '2026-11-27', exam_title: '2학기 중간 대비 2회', archive_file: FILE2, question_count: 20 },
      { id: 'a3', class_id: 'c1', exam_date: '2026-09-12', exam_title: '9월 단원평가', archive_file: FILE2, question_count: 20 },
    ],
    exclusions: [], result_items: [], assignment_questions: [],
  };
}
const classStatus = { success: true, clinics: [{ set_id: 'wcs1', title: '중2A 오답 클리닉 · 11/22', mode: 'student', created_at: '2026-11-22 10:00:00', student_packets: [{ packet_id: 'p1', packet_key: 'PKT-1', student_id: 's1', student_name: '김하늘', item_count: 4, is_submitted: 1, review_wrong_count: 1 }] }] };

async function run() {
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const leaks = [], mocked = [], aborted = [];
  async function newContext(viewport, mode, opts = {}) {
    const context = await browser.newContext({ viewport, serviceWorkers: 'block', deviceScaleFactor: 1, isMobile: viewport.width < 500, hasTouch: viewport.width < 500 });
    await context.route('**/*', async (route) => {
      const url = new URL(route.request().url());
      if (url.hostname === '127.0.0.1' && url.port === String(PORT)) return route.continue();
      if (url.hostname.endsWith('workers.dev') && url.pathname.startsWith('/api/')) {
        const p = url.pathname.replace(/^\/api/, '');
        mocked.push(`${route.request().method()} ${p}${url.search}`);
        if (route.request().method() !== 'GET') { leaks.push(`BLOCKED-WRITE ${p}`); return route.abort(); }
        const json = (status, body) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
        if (p === '/qr-classes') return json(200, { success: true, classes: [{ id: 'c1', name: '중2A', grade: '중2' }, { id: 'c2', name: '중2B', grade: '중2' }, { id: 'c3', name: '고1A', grade: '고1' }] });
        if (p === '/wrong-clinics/class-status') return json(200, classStatus);
        if (p === '/class-exam-assignments/roster') return json(200, { success: true, students: byClass().students });
        if (p === '/exam-sessions/by-class') {
          if (mode === 'forbidden') return json(403, { error: 'Forbidden' });
          if (mode === 'login') return json(401, { error: 'Unauthorized' });
          if (mode === 'failed') return route.abort();
          return json(200, byClass());
        }
        return json(200, { success: true });
      }
      aborted.push(url.origin + url.pathname);
      return route.abort();
    });
    await context.addInitScript(() => {
      localStorage.setItem('APMATH_SESSION', JSON.stringify({ id: 't_test', role: 'teacher', name: '테스트', session_token: 'local-test-token' }));
      localStorage.setItem('ARCHIVE2_CLINIC_LAST_CLASS', 'c1');
    });
    return context;
  }
  const base = `http://127.0.0.1:${PORT}/archive/workspace.html`;
  const shot = async (page, name, full = false) => { await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: full }); console.log('shot', name); };
  const summary = async (page) => page.evaluate(() => { const el = document.querySelector('[data-cl-sum]'); return el ? { text: el.textContent.trim(), students: el.dataset.students, items: el.dataset.items, reason: el.dataset.reason } : null; });

  for (const [label, viewport] of [['pc', { width: 1366, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const context = await newContext(viewport, 'ok');
    const page = await context.newPage();
    page.on('pageerror', (e) => console.log('PAGEERROR', label, e.message));
    await page.goto(`${base}?view=clinic&clinic_class=c1`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-cl-new]', { timeout: 30000 });
    await shot(page, `${label}-1-view`);
    await page.click('[data-cl-new]');
    await page.waitForSelector('[data-cl-issue-root]', { timeout: 15000 });
    console.log(label, 'url', page.url());
    await page.click('[data-cl="issue-students-all"]');
    const n = await page.locator('[data-cl-exam]:not([disabled])').count();
    for (let i = 0; i < n; i++) await page.locator('[data-cl-exam]:not([disabled])').nth(i).check();
    await page.waitForTimeout(200);
    console.log(label, 'student summary', JSON.stringify(await summary(page)));
    await shot(page, `${label}-2-issue-student`, true);
    if (label === 'phone') { await page.evaluate(() => window.scrollTo(0, 420)); await shot(page, 'phone-2b-sticky-button'); const r = await page.$eval('[data-cl="issue-submit"]', (el) => { const b = el.getBoundingClientRect(); const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return { top: Math.round(b.top), bottom: Math.round(b.bottom), visibleOnTop: el === hit || el.contains(hit) }; }); console.log('phone sticky button', JSON.stringify(r)); }
    await page.click('[data-cl="issue-exams-more"]');
    await page.waitForTimeout(150);
    await page.click('[data-cl-mode="class"]');
    await page.waitForTimeout(200);
    console.log(label, 'class summary', JSON.stringify(await summary(page)));
    await shot(page, `${label}-3-issue-class`, true);
    await page.click('[data-cl-mode="student"]');
    await page.click('[data-cl="issue-preview"]');
    await page.waitForSelector('[data-cl-frame]');
    await page.waitForTimeout(6000);
    const frame = page.frames().find((f) => f.url().includes('wrong_print_engine'));
    const frameText = frame ? (await frame.evaluate(() => document.body.innerText.slice(0, 200))) : 'NO FRAME';
    console.log(label, 'preview text', JSON.stringify(frameText));
    await page.locator('.cl-issue-preview').scrollIntoViewIfNeeded();
    await shot(page, `${label}-4-preview`);
    const btn = await page.$eval('[data-cl="issue-submit"]', (el) => ({ text: el.textContent.trim(), disabled: el.disabled }));
    console.log(label, 'submit button', JSON.stringify(btn), '(not clicked)');
    if (label === 'phone') {
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      console.log('phone horizontal overflow px', overflow);
    }
    await context.close();
  }

  // 오류 화면 + 오답 0건
  for (const mode of ['login', 'forbidden', 'failed']) {
    const context = await newContext({ width: 1366, height: 900 }, mode);
    const page = await context.newPage();
    await page.goto(`${base}?view=clinic&clinic_class=c1&issue=1`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-cl-state]', { timeout: 30000 });
    console.log(mode, JSON.stringify(await page.$eval('[data-cl-state]', (el) => el.textContent.trim().replace(/\s+/g, ' '))));
    await shot(page, `pc-err-${mode}`);
    await context.close();
  }
  {
    const context = await newContext({ width: 1366, height: 900 }, 'ok');
    const page = await context.newPage();
    await page.goto(`${base}?view=clinic&clinic_class=c1&issue=1`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-cl-issue-root]', { timeout: 30000 });
    await page.click('[data-cl="issue-student"][data-id="s3"]');
    await page.locator('[data-cl-exam]').nth(1).check();
    await page.waitForTimeout(200);
    console.log('zero-wrong', JSON.stringify(await summary(page)));
    await shot(page, 'pc-zero-wrong');
    await context.close();
  }
  {
    // 로그인 안 됨(세션 없음)
    const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, serviceWorkers: 'block' });
    await context.route('**/*', (route) => { const u = new URL(route.request().url()); if (u.hostname === '127.0.0.1') return route.continue(); aborted.push(u.origin + u.pathname); return route.abort(); });
    const page = await context.newPage();
    await page.goto(`${base}?view=clinic&clinic_class=c1&issue=1`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(4000);
    console.log('no-session', JSON.stringify((await page.textContent('#content')).trim().replace(/\s+/g, ' ').slice(0, 160)));
    await shot(page, 'pc-no-session');
    await context.close();
  }
  await browser.close();
  server.close();
  console.log('MOCKED API', mocked.length, [...new Set(mocked.map((m) => m.split('?')[0]))].join(' | '));
  console.log('ABORTED non-local', aborted.length, [...new Set(aborted)].slice(0, 10).join(' | '));
  console.log('WRITE attempts blocked', leaks.length, leaks.join(' | '));
  console.log('REQUESTS REACHING NETWORK OUTSIDE LOCALHOST: 0 (every non-local request was fulfilled by mock or aborted in context.route)');
}
run().catch((e) => { console.error(e); server.close(); process.exit(1); });
