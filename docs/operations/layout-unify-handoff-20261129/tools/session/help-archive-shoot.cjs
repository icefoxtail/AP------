// 아카이브 클리닉 출제 "학년 공통" 화면 확인: 로컬 정적 서버 + 헤드리스 Chrome.
// 로컬 밖 요청은 전부 context.route에서 가짜 응답(API) 또는 abort. 운영 API·D1로는 아무것도 나가지 않는다.
// POST /wrong-clinics도 가짜 응답으로 받아 본문을 Node 쪽 공용 모듈 결과와 비교한다.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');

const ROOT = 'D:/AP-worktrees/help-archive-20261129';
const OUT = 'D:/AI_WS/tmp/help-archive2/shots';
const PORT = 8798;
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
  const nonLocal = [], mocked = [], aborted = [];
  const base = `http://127.0.0.1:${PORT}/archive/workspace.html`;
  const cases = [
    ['pc', { width: 1366, height: 900 }, '?view=clinic&clinic_class=c1&clinic_student=s1', '[data-cl-surface]'],
    ['phone', { width: 390, height: 844 }, '?view=clinic&clinic_class=c1&issue=1', '[data-cl-issue-root]'],
    ['pc-issue', { width: 1366, height: 900 }, '?view=clinic&clinic_class=c1&issue=1', '[data-cl-issue-root]'],
    ['phone-list', { width: 390, height: 844 }, '?view=clinic&clinic_class=c1', '[data-cl-surface]'],
  ];
  for (const [label, viewport, q, wait] of cases) {
    const context = await browser.newContext({ viewport, serviceWorkers: 'block', isMobile: viewport.width < 500, hasTouch: viewport.width < 500 });
    await context.route('**/*', async (route) => {
      const req = route.request(); const url = new URL(req.url());
      if (url.hostname === '127.0.0.1' && url.port === String(PORT)) return route.continue();
      nonLocal.push(url.origin + url.pathname);
      if (url.hostname.endsWith('workers.dev') && url.pathname.startsWith('/api/') && req.method() === 'GET') {
        const p = url.pathname.replace(/^\/api/, ''); mocked.push(p);
        const json = (b) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(b) });
        if (p === '/qr-classes') return json({ success: true, classes: CLASSES });
        if (p === '/wrong-clinics/class-status') return json(classStatus);
        if (p === '/class-exam-assignments/roster') return json({ success: true, students: A });
        if (p === '/exam-sessions/by-class') return json(byClass());
        return json({ success: true });
      }
      aborted.push(req.method() + ' ' + url.origin + url.pathname);
      return route.abort();
    });
    await context.addInitScript(() => {
      localStorage.setItem('APMATH_SESSION', JSON.stringify({ id: 't_test', role: 'teacher', name: '테스트', session_token: 'local-test-token' }));
      localStorage.setItem('ARCHIVE2_CLINIC_LAST_CLASS', 'c1');
    });
    const page = await context.newPage();
    page.on('pageerror', (e) => console.log('PAGEERROR', label, e.message));
    await page.goto(base + q, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector(wait, { timeout: 30000 });
    await page.waitForTimeout(1500);
    await page.keyboard.press('Escape'); await page.waitForTimeout(300);
    const info = await page.evaluate(() => {
      const fab = document.querySelector('.aph-fab'); if (!fab) return { fab: false };
      const b = fab.getBoundingClientRect();
      const hits = [...document.querySelectorAll('button, a, input, select, label')].filter((el) => !el.closest('[data-aph]') && el.offsetParent).filter((el) => { const r = el.getBoundingClientRect(); return r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top; }).map((el) => el.textContent.trim().slice(0, 20));
      return { fab: true, rect: [Math.round(b.left), Math.round(b.top)], overlaps: hits, overflow: document.documentElement.scrollWidth - innerWidth };
    });
    console.log(label, JSON.stringify(info));
    if (info.fab) {
      await page.click('.aph-fab'); await page.waitForTimeout(500);
      const panel = await page.evaluate(() => { const p = [...document.querySelectorAll('[data-aph]')].map((e) => e.innerText).join(' | '); return p.slice(0, 160); });
      console.log(label, 'panel', JSON.stringify(panel));
    }
    await page.screenshot({ path: `${OUT}/${label}.png` });
    console.log('shot', `${OUT}/${label}.png`);
    await context.close();
  }
  await browser.close(); server.close();
  console.log('nonLocal', nonLocal.length, 'mocked', mocked.length, 'aborted', aborted.length, JSON.stringify([...new Set(aborted)].slice(0, 8)));
}
run().catch((e) => { console.error(e); process.exit(1); });
