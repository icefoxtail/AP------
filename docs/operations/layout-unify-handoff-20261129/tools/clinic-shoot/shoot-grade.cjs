// 아카이브 클리닉 출제 "학년 공통" 화면 확인: 로컬 정적 서버 + 헤드리스 Chrome.
// 로컬 밖 요청은 전부 context.route에서 가짜 응답(API) 또는 abort. 운영 API·D1로는 아무것도 나가지 않는다.
// POST /wrong-clinics도 가짜 응답으로 받아 본문을 Node 쪽 공용 모듈 결과와 비교한다.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');

const ROOT = 'D:/AP-worktrees/clinic-grade-20261129';
const OUT = 'D:/AI_WS/tmp/clinic-grade/shots';
const PORT = 8797;
fs.mkdirSync(OUT, { recursive: true });
const Core = require(path.join(ROOT, 'shared/clinic/clinic-issue-core.js'));
const Model = require(path.join(ROOT, 'archive/archive2-clinic-model.js'));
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
const FILE3 = 'exams/original/middle/m2/2mid/17_신흥중_2학기_중간_중2_수학.js';
const CLASSES = [{ id: 'c1', name: '중2A', grade: '중2' }, { id: 'c2', name: '중2B', grade: '중2' }, { id: 'c3', name: '고1A', grade: '고1' }];
const A = ['김하늘', '이도윤', '박서준', '최유나', '정민재', '한지우', '오세린', '윤태오'].map((name, i) => ({ id: `s${i + 1}`, name, grade: '중2', status: '재원' }));
const B = ['강예준', '서하린', '임도현', '문지아', '배시우'].map((name, i) => ({ id: `t${i + 1}`, name, grade: '중2', status: '재원' }));
function build() {
  const sessions = [], wrong = [];
  const add = (aid, cls, date, title, file, sid, wrongs) => {
    const id = `${aid}-${sid}`;
    sessions.push({ id, assignment_id: aid, class_id: cls, student_id: sid, exam_date: date, exam_title: title, archive_file: file, question_count: 20 });
    wrongs.forEach((q) => wrong.push({ session_id: id, question_id: q }));
  };
  const w1 = [[2, 5, 7], [2, 9], [], [3, 5, 11, 14], [2], [6, 8], [2, 5], []];
  const w2 = [[1, 4], [], [3], [1, 2, 6], [], [4], [], []];
  A.forEach((s, i) => add('a1', 'c1', '2026-11-20', '2학기 중간 대비 1회', FILE, s.id, w1[i]));
  A.slice(0, 6).forEach((s, i) => add('a2', 'c1', '2026-11-27', '2학기 중간 대비 2회', FILE2, s.id, w2[i]));
  B.forEach((s, i) => add('b1', 'c2', '2026-11-21', '2학기 중간 대비 1회', FILE, s.id, [[2, 7, 15], [5], [2, 18], [], [9, 15]][i]));
  B.slice(0, 3).forEach((s) => add('b2', 'c2', '2026-10-20', '10월 단원평가', FILE3, s.id, [3]));
  const assignments = [
    { id: 'a1', class_id: 'c1', exam_date: '2026-11-20', exam_title: '2학기 중간 대비 1회', archive_file: FILE, question_count: 20 },
    { id: 'a2', class_id: 'c1', exam_date: '2026-11-27', exam_title: '2학기 중간 대비 2회', archive_file: FILE2, question_count: 20 },
    { id: 'b1', class_id: 'c2', exam_date: '2026-11-21', exam_title: '2학기 중간 대비 1회', archive_file: FILE, question_count: 20 },
    { id: 'b2', class_id: 'c2', exam_date: '2026-10-20', exam_title: '10월 단원평가', archive_file: FILE3, question_count: 20 },
  ];
  return { sessions, wrong, assignments };
}
function byClass() {
  const { sessions, wrong, assignments } = build();
  return { success: true, students: A, sessions: sessions.filter((s) => s.class_id === 'c1'), wrong_answers: wrong, blueprints: [],
    assignments: assignments.filter((a) => a.class_id === 'c1'), exclusions: [], result_items: [], assignment_questions: [] };
}
function byGrade(from, to) {
  const { sessions, wrong, assignments } = build();
  const inWin = (row) => row.exam_date >= from && row.exam_date <= to;
  const ss = sessions.filter(inWin);
  const ids = new Set(ss.map((s) => s.id));
  return { success: true, grade: '중2', from, to, classes: CLASSES.filter((c) => c.grade === '중2'),
    class_students: [...A.map((s) => ({ class_id: 'c1', student_id: s.id })), ...B.map((s) => ({ class_id: 'c2', student_id: s.id }))],
    students: [...A, ...B], assignments: assignments.filter(inWin), sessions: ss, wrong_answers: wrong.filter((w) => ids.has(w.session_id)),
    blueprints: [], exclusions: [], result_items: [], assignment_questions: [] };
}
const classStatus = { success: true, clinics: [] };

async function run() {
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const all = [], mocked = [], aborted = [], continuedNonLocal = [], posts = [], gradeGets = [];
  async function newContext(viewport, mode) {
    const context = await browser.newContext({ viewport, serviceWorkers: 'block', deviceScaleFactor: 1, isMobile: viewport.width < 500, hasTouch: viewport.width < 500 });
    await context.route('**/*', async (route) => {
      const req = route.request();
      const url = new URL(req.url());
      all.push(url.origin);
      if (url.hostname === '127.0.0.1' && url.port === String(PORT)) return route.continue();
      if (url.hostname.endsWith('workers.dev') && url.pathname.startsWith('/api/')) {
        const p = url.pathname.replace(/^\/api/, '');
        mocked.push(`${req.method()} ${p}`);
        const json = (status, body) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
        if (req.method() === 'POST' && p === '/wrong-clinics') {
          posts.push(JSON.parse(req.postData() || 'null'));
          return json(200, { success: true, set_id: 'wcs_mock', packet_count: posts[posts.length - 1]?.targets?.length || 0, packets: [] });
        }
        if (req.method() !== 'GET') return route.abort();
        if (p === '/qr-classes') return json(200, { success: true, classes: CLASSES });
        if (p === '/wrong-clinics/class-status') return json(200, classStatus);
        if (p === '/class-exam-assignments/roster') return json(200, { success: true, students: A });
        if (p === '/exam-sessions/by-class') return json(200, byClass());
        if (p === '/exam-sessions/by-grade') {
          gradeGets.push(url.search);
          if (mode === 'grade-fail') return route.abort();
          return json(200, byGrade(url.searchParams.get('from'), url.searchParams.get('to')));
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
  const shot = async (page, name, full = false) => { await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: full }); console.log('shot', `${OUT}/${name}.png`); };
  const summary = async (page) => page.evaluate(() => { const el = document.querySelector('[data-cl-sum]'); return el ? { text: el.textContent.trim(), students: el.dataset.students, classes: el.dataset.classes, items: el.dataset.items, reason: el.dataset.reason } : null; });

  for (const [label, viewport] of [['pc', { width: 1366, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const context = await newContext(viewport, 'ok');
    const page = await context.newPage();
    page.on('pageerror', (e) => console.log('PAGEERROR', label, e.message));
    page.on('dialog', (d) => { console.log(label, 'confirm:', JSON.stringify(d.message())); d.accept(); });
    await page.goto(`${base}?view=clinic&clinic_class=c1&issue=1`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-cl-issue-root]', { timeout: 30000 });
    console.log(label, 'class-mode exam span', JSON.stringify(await page.$eval('[data-cl-exam-span]', (el) => el.textContent.trim())));
    await page.click('[data-cl-mode="grade"]');
    await page.waitForSelector('[data-cl-grade-target]', { timeout: 15000 });
    console.log(label, 'grade target', JSON.stringify(await page.$eval('[data-cl-grade-target]', (el) => el.textContent.trim())));
    console.log(label, 'grade exams (1달)', JSON.stringify(await page.$$eval('.cl-exam .cl-line', (els) => els.map((e) => e.textContent.trim()))));
    console.log(label, 'reason before pick', JSON.stringify(await summary(page)));
    await page.click('[data-cl="issue-students-all"]');
    await page.locator('[data-cl-exam]:not([disabled])').first().check();
    await page.waitForTimeout(200);
    const sum = await summary(page);
    console.log(label, 'grade summary', JSON.stringify(sum));
    console.log(label, 'by class', JSON.stringify(await page.$$eval('[data-cl-by-class] li', (els) => els.map((e) => e.textContent.trim().replace(/\s+/g, ' ')))));
    const btn = await page.$eval('[data-cl="issue-submit"]', (el) => ({ text: el.textContent.trim(), disabled: el.disabled }));
    console.log(label, 'submit button', JSON.stringify(btn));
    if (label === 'phone') { await page.evaluate(() => window.scrollTo(0, 600)); await shot(page, 'phone-grade-viewport'); await page.evaluate(() => window.scrollTo(0, 0)); }
    await shot(page, `${label}-grade-issue`, true);
    if (label === 'pc') {
      await page.click('[data-cl="issue-preview"]');
      await page.waitForSelector('[data-cl-frame]');
      await page.waitForTimeout(6000);
      const frame = page.frames().find((f) => f.url().includes('wrong_print_engine'));
      console.log(label, 'preview text', JSON.stringify(frame ? (await frame.evaluate(() => document.body.innerText.slice(0, 160))) : 'NO FRAME'));
      await page.locator('.cl-issue-preview').scrollIntoViewIfNeeded();
      await shot(page, `${label}-grade-preview`);
      // 더 보기(45일): 다시 받고 10월 단원평가가 보인다
      await page.click('[data-cl="issue-exams-more"]');
      await page.waitForSelector('[data-cl-grade-target]', { timeout: 15000 });
      await page.waitForTimeout(300);
      console.log(label, 'grade exams (더 보기)', JSON.stringify(await page.$$eval('.cl-exam .cl-line', (els) => els.map((e) => e.textContent.trim()))));
      console.log(label, 'exam span', JSON.stringify(await page.$eval('[data-cl-exam-span]', (el) => el.textContent.trim())));
      console.log(label, 'still checked after refetch', await page.locator('[data-cl-exam]:checked').count());
      await page.click('[data-cl="issue-exams-more"]');
      await page.waitForSelector('[data-cl-grade-target]', { timeout: 15000 });
      await page.waitForTimeout(300);
      console.log(label, 'summary before submit', JSON.stringify(await summary(page)));
      await page.click('[data-cl="issue-submit"]');
      await page.waitForSelector('[data-cl-notice]', { timeout: 15000 });
      console.log(label, 'notice', JSON.stringify(await page.$eval('[data-cl-notice]', (el) => el.textContent.trim())));
    } else {
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      console.log('phone horizontal overflow px', overflow);
      await page.evaluate(() => window.scrollTo(0, 600)); await shot(page, 'phone-grade-sticky');
      const r = await page.$eval('[data-cl="issue-submit"]', (el) => { const b = el.getBoundingClientRect(); const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return { top: Math.round(b.top), bottom: Math.round(b.bottom), visibleOnTop: el === hit || el.contains(hit) }; });
      console.log('phone sticky button', JSON.stringify(r));
    }
    await context.close();
  }

  // 학년 자료 실패
  {
    const context = await newContext({ width: 1366, height: 900 }, 'grade-fail');
    const page = await context.newPage();
    await page.goto(`${base}?view=clinic&clinic_class=c1&issue=1`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-cl-issue-root]', { timeout: 30000 });
    await page.click('[data-cl-mode="grade"]');
    await page.waitForSelector('[data-cl-grade-state="error"]', { timeout: 30000 });
    console.log('grade-fail', JSON.stringify(await page.$eval('[data-cl-grade-state="error"]', (el) => el.textContent.trim().replace(/\s+/g, ' '))));
    console.log('grade-fail summary', JSON.stringify(await summary(page)));
    console.log('grade-fail button', JSON.stringify(await page.$eval('[data-cl="issue-submit"]', (el) => ({ text: el.textContent.trim(), disabled: el.disabled }))));
    await shot(page, 'pc-grade-fail');
    await context.close();
  }
  await browser.close();
  server.close();

  // 본문 대조: 같은 가짜 응답으로 Node 쪽 공용 모듈이 만든 결과와 같은가
  if (posts.length) {
    const q = new URLSearchParams(gradeGets[gradeGets.length - 1]);
    const range = { from: q.get('from'), to: q.get('to') };
    const g = Model.buildGradeData(byGrade(range.from, range.to), range);
    const db = Model.buildIssueDb({ classId: 'c1', classes: CLASSES, byClass: byClass() });
    const ctx = { db: Model.withGradeClasses(db, g, 'c1'), gradeData: new Map([['c1', g]]), now: () => new Date() };
    const body = posts[0];
    const examKeys = body.payload.exams.map((e) => e.examKey);
    const ids = body.targets.map((t) => String(t.student_id));
    const payload = Core.buildPayload(ctx, 'c1', { mode: 'grade', selectedExamKeys: examKeys, selectedStudentIds: ids, headerOptions: body.payload.headerOptions });
    const expected = Core.buildWrongClinicRequest(ctx, 'c1', payload, ids);
    const strip = (b) => JSON.parse(JSON.stringify({ ...b, payload: { ...b.payload, createdAt: '', createdDate: '' } }));
    const same = JSON.stringify(strip(body)) === JSON.stringify(strip(expected));
    console.log('POST count', posts.length, 'mode', body.mode, 'scope', body.source.scope_type, 'targets', ids.length,
      'classes', new Set(body.targets.map((t) => t.class_id)).size, 'gradeWrongItems', body.payload.gradeWrongItems.length, 'range', JSON.stringify(body.payload.range));
    console.log('POST body equals core result:', same);
  } else console.log('POST count 0');
  console.log('by-grade GETs', gradeGets.join(' | '));
  console.log('MOCKED API', mocked.length, [...new Set(mocked)].join(' | '));
  console.log('ABORTED non-local', aborted.length, [...new Set(aborted)].slice(0, 10).join(' | '));
  console.log('NON-LOCAL REQUESTS CONTINUED TO NETWORK', continuedNonLocal.length, '/ total routed', all.length);
}
run().catch((e) => { console.error(e); server.close(); process.exit(1); });
