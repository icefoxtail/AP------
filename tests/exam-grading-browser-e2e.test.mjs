import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { gradingFixture, JEIL, MAESAN, marksFor, mutation, questionsFor, studentKey } from './helpers/exam-grading-worker.mjs';
import { applyD1Script } from './helpers/d1-fixture-sql.cjs';
import counsel from '../apmath/js/archive-counsel-model.js';
import dataDelivery from '../archive/archive-data-delivery.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); }
catch (error) {
  if (error.code !== 'MODULE_NOT_FOUND' || process.env.EXAM_GRADING_BROWSER_REQUIRED === '1') throw error;
}
const chrome = process.env.CHROME_BIN ||
  (existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : undefined);
const browserAvailable = chromium && (chrome || existsSync(chromium.executablePath()));
const assetTypes = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };

async function localSite(t, fixture) {
  const replaced = new Map();
  const actions = [];
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname.startsWith('/api/')) {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const body = Buffer.concat(chunks);
        const action = { method: req.method, path: url.pathname, search: url.search,
          body: body.length ? JSON.parse(body.toString()) : null };
        actions.push(action);
        const response = await fixture.fetch(url.href, { method: req.method, headers: req.headers,
          body: body.length ? body : undefined });
        action.status = response.status;
        res.writeHead(response.status, { 'Content-Type': response.headers.get('Content-Type') || 'application/json',
          'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-Student-Token, X-Archive2-Contract',
          'Cache-Control': 'no-store' });
        res.end(Buffer.from(await response.arrayBuffer()));
        return;
      }
      const pathname = decodeURIComponent(url.pathname);
      let file = path.resolve(root, '.' + pathname);
      if (pathname.endsWith('/')) file = path.join(file, 'index.html');
      const relative = path.relative(root, file);
      if (!relative.startsWith('..') && existsSync(file) && statSync(file).isFile()) {
        res.writeHead(200, { 'Content-Type': assetTypes[path.extname(file)] || 'application/octet-stream' });
        if (replaced.has(pathname)) res.end(replaced.get(pathname));
        else createReadStream(file).pipe(res);
      } else res.writeHead(404).end();
    } catch (error) { res.writeHead(500).end(error.message); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;
  return { base, actions, replaced };
}

async function browserContext(browser, base, viewport, isMobile = false) {
  const context = await browser.newContext({ viewport, isMobile, hasTouch: isMobile, serviceWorkers: 'block' });
  context.setDefaultTimeout(10_000);
  // Keep all account, assignment, scoring, and source traffic on the local fixtures.
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin === base) return route.continue();
    if (url.pathname.startsWith('/api/')) {
      const response = await route.fetch({ url: base + url.pathname + url.search });
      return route.fulfill({ response, headers: { ...response.headers(), 'access-control-allow-origin': base } });
    }
    const archive = url.pathname.indexOf('/archive/');
    if (archive >= 0) return route.fulfill({ response: await route.fetch({ url: base + url.pathname.slice(archive) + url.search }) });
    return route.abort();
  });
  return context;
}

const waitText = (page, text) => page.getByText(text, { exact: true }).first().waitFor({ state: 'visible' });
const click = (page, name) => page.getByRole('button', { name, exact: true }).click();
const row = (page, student) => page.locator(`.wsx-student[data-sid="${student}"]`);
const versionOf = ({ round_no, revision, rubric_v, paper_epoch }) => ({ round_no, revision, rubric_v, paper_epoch });
function dateAfter(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString('sv-SE');
}

async function teacherLogin(page, base, actor, query = '') {
  await page.goto(base + '/apmath/index.html' + query);
  await page.locator('#login-id').fill(actor);
  await page.locator('#login-pw').fill('grading-test-password');
  await click(page, '로그인');
  await page.waitForFunction(() => typeof state !== 'undefined' && state.db.classes.some(c => c.id === 'c'));
}

async function studentLogin(page, base, id) {
  await page.goto(base + '/apmath/student/index.html?view=exams');
  await page.getByLabel('이름', { exact: true }).fill(id);
  await page.getByLabel('개인 PIN', { exact: true }).fill('pin-' + id);
  await click(page, '로그인');
  await page.locator('.omr-card[data-assignment-id]').first().waitFor();
}

test('Wave 4 · student 390px and teacher desktop use real Chrome with the local grading Worker', {
  timeout: 300_000,
  skip: browserAvailable || process.env.EXAM_GRADING_BROWSER_REQUIRED === '1' ? false : 'NOT_RUN: Playwright and Chrome are required',
}, async t => {
  assert.ok(browserAvailable, 'Install Playwright and provide Chrome via CHROME_BIN');
  const fixture = await gradingFixture(t, { size: 28 });
  const { db, api, all, students, seedPaper } = fixture;
  const site = await localSite(t, fixture);
  const { base, actions } = site;
  await db.prepare("UPDATE classes SET schedule_days='월,수', is_active=1 WHERE id='c'").run();
  await db.prepare("UPDATE students SET status='재원', school_name='매산여고'").run();
  await db.prepare("ALTER TABLE operation_memos ADD COLUMN teacher_name TEXT DEFAULT ''").run();
  await applyD1Script(db, readFileSync(new URL(
    '../apmath/worker-backup/worker/migrations/20260918_class_progress_phases.sql', import.meta.url), 'utf8'));
  await seedPaper('actual100', MAESAN);
  await seedPaper('withdrawal', MAESAN, ['s01', 's02']);
  await seedPaper('bulk-omr', MAESAN);
  await seedPaper('legacy-review', MAESAN, ['s01']);
  await db.batch([
    db.prepare("UPDATE class_exam_assignments SET exam_title='실제 배점 시험' WHERE id='actual100'"),
    db.prepare("UPDATE class_exam_assignments SET exam_title='철회 연습 시험' WHERE id='withdrawal'"),
    db.prepare("UPDATE class_exam_assignments SET exam_title='일괄 입력 시험' WHERE id='bulk-omr'"),
    db.prepare('UPDATE class_exam_assignments SET exam_date=?').bind(dateAfter(0)),
  ]);
  const browser = await chromium.launch({ ...(chrome && { executablePath: chrome }), headless: true });
  t.after(() => browser.close());
  const mobile = await browserContext(browser, base, { width: 390, height: 844 }, true);
  const desktop = await browserContext(browser, base, { width: 1440, height: 900 });
  const pupil = await mobile.newPage();
  const teacher = await desktop.newPage();
  const archive = await desktop.newPage();
  const errors = [];
  for (const page of [pupil, teacher, archive]) page.on('pageerror', error => errors.push(error.message));
  const step = async (name, run) => {
    let failure;
    await t.test(name, async st => {
      try { await run(); }
      catch (error) {
        failure = error;
        const { pathname, search } = new URL(teacher.url());
        st.diagnostic(JSON.stringify({ errors, routes: actions.slice(-12).map(({ method, path, search, status }) => [method, path + search, status]),
          student: (await pupil.locator('#app').innerText().catch(() => '')).slice(0, 650),
          teacherUrl: pathname + search,
          teacherModal: (await teacher.locator('#modal-content').innerText({ timeout: 500 }).catch(() => '')).slice(0, 650),
          teacherClinic: (await teacher.locator('[data-cl-surface]').innerText({ timeout: 500 }).catch(() => '')).slice(-650),
          teacher: (await teacher.locator('#app-root').innerText({ timeout: 500 }).catch(() => '')).slice(0, 450) }));
        throw error;
      }
    });
    if (failure) throw failure;
  };
  const assignment = 'actual100';
  const prefix = 'class-exam-assignments/' + encodeURIComponent(assignment);
  const getGrade = async id => {
    const result = await api('GET', prefix + '/students/' + id + '/grade-history');
    assert.equal(result.status, 200, JSON.stringify(result.body));
    return result.body.current;
  };
  const card = (id = assignment) => pupil.locator(`[data-assignment-id="${id}"]`);
  const start = id => card(id).getByRole('button', { name: /틀린 번호 체크/ }).click();
  const submit = async () => {
    await click(pupil, '제출 확인');
    await click(pupil.getByRole('dialog'), 'OMR 제출');
  };
  const point = (page, no, label) => click(page.getByRole('group', { name: `${no}번 빠른 입력` }), label);
  const gradeQuery = id => '?' + new URLSearchParams({ gradingClass: 'c', gradingAssignment: id });
  let historicalReportUrl;
  async function issueFromPanel(date, { hidden = false } = {}) {
    const panel = archive.locator('dialog.assign-panel');
    const classCheckbox = panel.locator('[data-assign-action="class"][data-class-id="c"]');
    await classCheckbox.waitFor();
    await panel.locator('#assign-date-input').fill(date);
    await classCheckbox.check();
    const [response] = await Promise.all([
      archive.waitForResponse(res => res.request().method() === 'POST' &&
        new URL(res.url()).pathname === '/api/class-exam-assignments'),
      click(panel, hidden ? '숨긴 채 출제' : '공개하며 출제'),
    ]);
    const result = await response.json();
    assert.ok(result.assignment?.id, JSON.stringify(result));
    assert.equal(result.assignment.student_hidden, Number(hidden));
    await panel.getByRole('heading', { name: '출제 결과' }).waitFor();
    await panel.locator('[data-focus="done-close"]').click();
    return result.assignment.id;
  }

  await step('Archive에서 100점 원본 출제 및 내역 재출제', async () => {
    await teacherLogin(teacher, base, 'teacher');
    const original = questionsFor(MAESAN);
    const indexVersion = await fixture.rebaseOriginal(MAESAN, original);
    await archive.goto(base + '/archive/workspace.html?view=recent', { waitUntil: 'domcontentloaded' });
    await archive.waitForFunction(() => window.Archive2Assign && window.Archive2Workspace?.api?.assignRequest);
    await archive.evaluate(({ file, questions, indexVersion }) => {
      window.Archive2Assign.open({
        request: window.Archive2Workspace.api.assignRequest,
        items: [{ kind: 'original', file, title: '원본 배점 시험', count: questions.length, grade: '고1' }],
        original: { indexVersion, loadQuestions: async () => questions },
      });
    }, { file: MAESAN, questions: original, indexVersion });
    await waitText(archive, '100점 실제 배점 확인됨');
    const issued = await issueFromPanel(dateAfter(2));
    await archive.evaluate(() => window.Archive2Workspace.api.loadRecent());
    await archive.waitForFunction(id => window.Archive2Workspace.api.state.recentRows.some(row => row.id === id), issued);
    await archive.evaluate(id => window.Archive2Workspace.api.openRecentAssignmentIssue(id), issued);
    const copy = await issueFromPanel(dateAfter(3), { hidden: true });
    const [source, replay] = await Promise.all([issued, copy].map(id => api('GET', `class-exam-assignments/${id}/status`)));
    assert.equal(replay.body.grading.mode, 'actual100');
    assert.deepEqual(replay.body.rubric.map(line => line.cap), source.body.rubric.map(line => line.cap));
  });

  await step('1 · 시험지 확인, 객관식 배점, 서술형 칩과 제출 취소', async () => {
    await studentLogin(pupil, base, 's01');
    await start();
    await waitText(pupil, '100점 실제 배점');
    const popup = pupil.waitForEvent('popup');
    await click(pupil, '시험지 미리보기');
    const paper = await popup;
    await paper.waitForURL('**/archive/engine.html?**');
    await paper.close();
    assert.match(await pupil.locator('[data-omr-no="1"]').innerText(), /\[3\.6점\]/);
    assert.equal(await pupil.evaluate(() => document.documentElement.scrollWidth), 390);
    await click(pupil, '1번 오답');
    await point(pupil, 21, '0점');
    assert.equal(await pupil.locator('#omr-points-21').inputValue(), '0');
    await point(pupil, 21, '미입력');
    await point(pupil, 22, '만점');
    await point(pupil, 23, '만점');
    await click(pupil, '제출 확인');
    await waitText(pupil, '잠정 점수 90.4점');
    if (process.env.EXAM_GRADING_SCREENSHOTS === '1') {
      await pupil.screenshot({ path: path.join(root, 'tmp/exam-grading-tests/student-review.png') });
    }
    await click(pupil.getByRole('dialog'), '취소');
    assert.equal((await getGrade('s01')).revision, 0);
    assert.ok(actions.some(a => a.path === '/api/student-portal/exams' &&
      new URLSearchParams(a.search).get('assignment_id') === assignment));
  });

  await step('2 · 잠정 제출, 1회 수정, 부분득점 오답노트', async () => {
    await submit();
    await waitText(pupil, '서술형 1문항 미입력(잠정)');
    assert.equal((await getGrade('s01')).earned_x100, 9040);
    await waitText(pupil, '1회 수정 가능');
    await teacher.goto(base + '/apmath/index.html' + gradeQuery(assignment));
    await teacher.getByRole('button', { name: /미채점 서술형 1/ }).waitFor();
    await click(row(teacher, 's01'), '수정');
    await teacher.locator('#wsx-panel').getByText('학생 입력', { exact: true }).first().waitFor();
    await click(teacher, '접기');
    await archive.evaluate(id => window.Archive2Workspace.api.openRecentAssignmentStatus(id), assignment);
    await archive.locator('.assignment-students').getByText(/90\.4점 \(잠정\)/).waitFor();
    const previewTab = archive.waitForEvent('popup');
    await archive.locator('.assignment-students .recent-row').filter({ hasText: 's01' })
      .getByRole('link', { name: '이 출제 확인' }).click();
    const preview = await previewTab;
    await waitText(preview, '점수·오답 확인');
    assert.equal(await preview.locator('button.omr-start').count(), 0);
    await preview.close();
    await click(pupil, '1회 수정');
    await click(pupil, '제출 확인');
    await click(pupil.getByRole('dialog'), '취소');
    assert.equal((await getGrade('s01')).edits_used, 0);
    await pupil.locator('#omr-points-21').fill('4.00');
    await submit();
    await waitText(pupil, '수정 완료');
    await waitText(pupil, '94.4점');
    assert.equal((await getGrade('s01')).edits_used, 1);
    const data = (await api('GET', 'exam-sessions/by-class?class=c&assignment=' + assignment)).body;
    const pack = counsel.buildPack(data, { id: assignment, classId: 'c', file: MAESAN,
      className: '시험반', date: dateAfter(0), count: 23 });
    const entry = counsel.analyzeStudent(pack, pack.submitted.find(item => item.studentId === 's01'), null);
    const snapshot = counsel.publicationSnapshot({ file: MAESAN, title: '실제 배점 시험', kind: '기출' }, entry, null, null, '초기화 전 상담');
    const ids = { assignment_id: assignment, session_id: (await getGrade('s01')).sid, student_id: 's01' };
    const draft = await api('POST', 'counsel-reports/draft', { ...ids, expected_version: 0, memo: '초기화 전 상담' });
    assert.equal(draft.status, 200, JSON.stringify(draft.body));
    const published = await api('POST', 'counsel-reports/publish', { ...ids, expected_version: 1, snapshot, request_id: randomUUID() });
    assert.equal(published.status, 200, JSON.stringify(published.body));
    historicalReportUrl = 'counsel-reports/published/' + published.body.published.id + '?' + new URLSearchParams(ids);
    await pupil.goto(base + '/apmath/student/index.html?view=wrong-notebook');
    await waitText(pupil, '4/6점');
  });

  await step('3 · 잘못 입력한 시험 1회 철회, 재제출', async () => {
    await pupil.goto(base + '/apmath/student/index.html?view=exams');
    await start('withdrawal');
    await point(pupil, 21, '만점');
    await point(pupil, 22, '만점');
    await point(pupil, 23, '만점');
    await submit();
    await waitText(pupil, '1회 수정 가능');
    const historyPath = 'class-exam-assignments/withdrawal/students/s01/grade-history';
    const original = (await api('GET', historyPath)).body.current;
    assert.ok(original.sid);
    pupil.once('dialog', dialog => dialog.accept());
    await click(pupil, '다른 시험지 잘못 입력(1회 철회)');
    await waitText(pupil, '철회됨·다시 제출');
    await submit();
    await waitText(pupil, '수정 완료');
    assert.equal(await pupil.getByRole('button', { name: /1회 철회/ }).count(), 0);
    const resubmitted = (await api('GET', historyPath)).body.current;
    assert.ok(resubmitted.sid);
    assert.notEqual(resubmitted.sid, original.sid);
    assert.equal(resubmitted.edits_used, 1);
    const secondWithdrawal = await api('POST', 'student-portal/omr-withdraw', {
      assignment_id: 'withdrawal', student_id: 's01', student_token: studentKey('s01'),
      ...mutation({}, versionOf(resubmitted)),
    }, null);
    assert.deepEqual([secondWithdrawal.status, secondWithdrawal.body.code], [409, 'EDIT_USED']);
  });

  await step('교사는 철회 상태의 입력을 초기화할 수 있다', async () => {
    const identity = { assignment_id: 'withdrawal', student_id: 's02', student_token: studentKey('s02') };
    const submitted = await api('POST', 'student-portal/omr-submit',
      { ...identity, ...mutation({ items: marksFor(MAESAN, '4') }) }, null);
    assert.equal(submitted.status, 201, JSON.stringify(submitted.body));
    const withdrawn = await api('POST', 'student-portal/omr-withdraw',
      { ...identity, ...mutation({}, versionOf(submitted.body.current)) }, null);
    assert.equal(withdrawn.status, 200, JSON.stringify(withdrawn.body));
    await teacher.goto(base + '/apmath/index.html' + gradeQuery('withdrawal'));
    await waitText(row(teacher, 's02'), '철회됨');
    await click(row(teacher, 's02'), '입력 초기화');
    await click(teacher.getByRole('dialog', { name: '입력 초기화' }), '입력 초기화');
    await waitText(row(teacher, 's02'), '초기화됨·다시 제출');
    const reset = (await api('GET', 'class-exam-assignments/withdrawal/students/s02/grade-history')).body.current;
    assert.deepEqual([reset.sid, reset.edits_used], [null, 0]);
  });

  await step('이전 제출 선택, 응답 유실 후 재시도, 45일 출제 제한', async () => {
    await db.batch([
      db.prepare(`INSERT INTO exam_sessions(id,assignment_id,student_id,class_id,exam_title,exam_date,question_count,archive_file,score)
        SELECT 'held-a',id,'s01',class_id,exam_title,exam_date,question_count,archive_file,90 FROM class_exam_assignments WHERE id='legacy-review'`),
      db.prepare(`INSERT INTO exam_sessions(id,assignment_id,student_id,class_id,exam_title,exam_date,question_count,archive_file,score)
        SELECT 'held-b',id,'s01',class_id,exam_title,exam_date,question_count,archive_file,85 FROM class_exam_assignments WHERE id='legacy-review'`),
      db.prepare(`INSERT INTO assessment_result_items(session_id,student_id,order_no,score,max_score,result_status)
        VALUES ('held-b','s01',1,NULL,NULL,'wrong'), ('held-b','s01',2,NULL,NULL,'unchecked'), ('held-b','s01',21,4,6,'partial'),
          ('held-b','s01',23,NULL,NULL,'wrong')`),
      db.prepare("INSERT INTO wrong_answers(session_id,question_id,student_id) VALUES ('held-b',1,'s01'), ('held-b',2,'s01')"),
    ]);
    await teacher.goto(base + '/apmath/index.html' + gradeQuery('legacy-review'));
    const student = row(teacher, 's01');
    await waitText(student, '확인 필요');
    await student.getByRole('button', { name: /^(입력|수정)$/ }).click();
    const picker = teacher.getByRole('dialog', { name: '이전 제출 선택' });
    assert.match(await picker.getByRole('combobox').innerText(), /85점.*held-b/);
    await picker.getByRole('combobox').selectOption('held-b');
    await click(picker, '선택한 제출 열기');
    const panel = teacher.locator('#wsx-panel');
    const input = panel.getByRole('spinbutton', { name: /^21번 득점/ });
    await input.waitFor();
    assert.equal(await input.inputValue(), '4');
    assert.equal(await panel.locator('#wsx-grid input[value="1"]').isChecked(), true);
    assert.equal(await panel.locator('#wsx-grid input[value="2"]').isChecked(), true);
    const unchecked = panel.getByRole('spinbutton', { name: /^22번 득점/ });
    const markedWrong = panel.getByRole('spinbutton', { name: /^23번 득점/ });
    const originalPoints = [await unchecked.inputValue(), await markedWrong.inputValue()];
    await panel.getByRole('spinbutton', { name: /^22번 득점/ }).fill('2');
    await panel.getByRole('spinbutton', { name: /^23번 득점/ }).fill('2');
    const gradePath = '/api/class-exam-assignments/legacy-review/students/s01/grade-history';
    const gradeRoute = url => url.pathname === gradePath;
    const gradeWrite = res => gradeRoute(new URL(res.url())) && res.request().method() === 'POST';
    let committed;
    const loseResponse = async route => {
      if (route.request().method() !== 'POST') return route.fallback();
      const response = await route.fetch({ url: base + gradePath });
      committed = { status: response.status(), body: await response.json() };
      return route.fulfill({ status: 502, json: { success: false },
        headers: { 'Access-Control-Allow-Origin': base } });
    };
    await teacher.route(gradeRoute, loseResponse);
    const lost = teacher.waitForResponse(gradeWrite);
    await click(teacher, '저장');
    const lostResponse = await lost;
    assert.equal(lostResponse.status(), 502);
    assert.equal(committed.status, 200, JSON.stringify(committed.body));
    assert.deepEqual(originalPoints, ['', '0']);
    const recovery = lostResponse.request().postDataJSON();
    assert.equal(recovery.session_id, 'held-b');
    assert.deepEqual(recovery.changes.find(mark => mark.order_no === 1), { order_no: 1, correct: false });
    await waitText(teacher, '성적 입력을 저장하지 못했습니다.');
    await teacher.unroute(gradeRoute, loseResponse);
    const reviewed = teacher.waitForResponse(gradeWrite);
    await click(teacher, '저장');
    const retried = await reviewed;
    assert.deepEqual(retried.request().postDataJSON(), lostResponse.request().postDataJSON());
    assert.equal(retried.status(), 200);
    const receipt = await retried.json();
    assert.deepEqual([receipt.replayed, receipt.session.id, receipt.revision],
      [true, committed.body.session.id, committed.body.revision]);
    assert.deepEqual(await all("SELECT id,grade_active FROM exam_sessions WHERE id LIKE 'held-%' ORDER BY id"),
      [{ id: 'held-a', grade_active: 0 }, { id: 'held-b', grade_active: 0 }]);
    assert.deepEqual(await all("SELECT state,sid,revision FROM exam_grade_head WHERE a='legacy-review' AND t='s01'"),
      [{ state: 'submitted', sid: receipt.session.id, revision: receipt.revision }]);
    assert.deepEqual(await all('SELECT score,earned_x100,result_status FROM assessment_result_items WHERE session_id=? AND order_no=1', receipt.session.id),
      [{ score: 0, earned_x100: 0, result_status: 'wrong' }]);
    assert.deepEqual(await all('SELECT CAST(question_id AS INTEGER) AS n FROM wrong_answers WHERE session_id=? ORDER BY n', receipt.session.id),
      receipt.session.wrong_ids.map(n => ({ n })));
    assert.ok([1, 2].every(n => receipt.session.wrong_ids.includes(n)));

    const oldDate = dateAfter(-80);
    await db.batch([
      db.prepare("UPDATE class_exam_assignments SET exam_date=? WHERE id='legacy-review'").bind(oldDate),
      db.prepare("UPDATE exam_sessions SET exam_date=? WHERE assignment_id='legacy-review'").bind(oldDate),
    ]);
    const query = new URLSearchParams({ view: 'clinic', issue: '1', clinic_class: 'c', clinic_student: 's01',
      clinic_assignment: 'legacy-review', clinic_sessions: receipt.session.id });
    await archive.goto(base + '/archive/workspace.html?' + query);
    await archive.locator('[data-cl-issue-error]').filter({ hasText: /최근 출제 목록/ }).waitFor();
    assert.equal(await archive.locator('[data-cl-exam]:checked').count(), 0);
    assert.ok(await archive.locator('[data-cl="issue-submit"]').isDisabled());
  });

  await step('4 · 담당 교사의 확인, 학생 복귀 시 단건 갱신, 변경 이력', async () => {
    await teacher.goto(base + '/apmath/index.html' + gradeQuery(assignment));
    await row(teacher, 's01').getByRole('button', { name: '확인 완료', exact: true }).waitFor();
    if (process.env.EXAM_GRADING_SCREENSHOTS === '1') {
      await teacher.screenshot({ path: path.join(root, 'tmp/exam-grading-tests/teacher-review.png') });
    }
    await pupil.goto(base + '/apmath/student/index.html?view=exams');
    await card().getByRole('button', { name: '점수·오답 확인' }).click();
    await waitText(pupil, '수정 완료');
    await click(row(teacher, 's01'), '확인 완료');
    await row(teacher, 's01').locator('.wsx-student__score .apms-chip').filter({ hasText: '확인 완료' }).waitFor();
    await pupil.bringToFront();
    await pupil.evaluate(() => window.dispatchEvent(new Event('focus')));
    await waitText(pupil, '선생님 확인 완료');
    await click(row(teacher, 's01'), '변경 이력');
    await teacher.getByRole('dialog', { name: '변경 이력' }).getByText(/교사 확인 완료/).waitFor();
    await click(teacher.getByRole('dialog', { name: '변경 이력' }), '닫기');
  });

  await step('5 · 기본 사유 초기화, 오래된 제출의 409, 초안 복구', async () => {
    await click(row(teacher, 's01'), '입력 초기화');
    await click(teacher.getByRole('dialog', { name: '입력 초기화' }), '입력 초기화');
    await waitText(row(teacher, 's01'), '초기화됨·다시 제출');
    await pupil.evaluate(() => window.dispatchEvent(new Event('pageshow')));
    await waitText(pupil, '초기화됨·다시 제출');
    await click(pupil, '1번 오답');
    await point(pupil, 21, '만점');
    const current = await getGrade('s01');
    const parallel = await api('PATCH', 'exam-sessions/new', mutation({
      assignment_id: assignment, student_id: 's01', class_id: 'c', items: marksFor(MAESAN),
    }, versionOf(current)));
    assert.equal(parallel.status, 200, JSON.stringify(parallel.body));
    const stale = pupil.waitForResponse(res => res.url().endsWith('/omr-submit') && res.status() === 409);
    await submit();
    await stale;
    await waitText(pupil, '선생님 채점 반영');
    await teacher.reload();
    await click(row(teacher, 's01'), '입력 초기화');
    await teacher.getByRole('dialog', { name: '입력 초기화' }).getByRole('combobox').selectOption('학생 요청');
    await click(teacher.getByRole('dialog', { name: '입력 초기화' }), '입력 초기화');
    await waitText(row(teacher, 's01'), '초기화됨·다시 제출');
    await pupil.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await click(pupil, '초안 불러오기');
    assert.equal(await pupil.locator('#omr-points-21').inputValue(), '6');
    assert.equal(await pupil.locator('[data-omr-no="1"]').getAttribute('aria-pressed'), 'true');
    const older = versionOf(current);
    const queue = await teacher.evaluate(async ({ assignment, older }) => {
      addToSyncQueue('PATCH', 'exam-sessions/new', {
        assignment_id: assignment, student_id: 's01', expected: older, changes: [], client_mutation_id: crypto.randomUUID()
      });
      await processSyncQueue();
      return { pending: JSON.parse(localStorage.getItem('AP_SYNC_QUEUE')),
        conflicts: JSON.parse(localStorage.getItem('AP_SYNC_GRADE_CONFLICTS')) };
    }, { assignment, older });
    assert.deepEqual(queue.pending, []);
    assert.equal(queue.conflicts.at(-1).status, 409);
    await point(pupil, 22, '만점');
    await point(pupil, 23, '만점');
    await submit();
    await waitText(pupil, '1회 수정 가능');
    await teacher.reload();
    await click(pupil, '1회 수정');
    await pupil.locator('#omr-points-21').fill('4.00');
    await click(pupil, '제출 확인');
    const review = pupil.getByRole('dialog', { name: '제출 전 확인' });
    await review.waitFor();
    await click(row(teacher, 's01'), '입력 초기화');
    await click(teacher.getByRole('dialog', { name: '입력 초기화' }), '입력 초기화');
    await waitText(row(teacher, 's01'), '초기화됨·다시 제출');
    const editConflict = pupil.waitForResponse(res => res.url().endsWith('/omr-submit') &&
      res.request().method() === 'PATCH' && res.status() === 409);
    const refreshed = pupil.waitForResponse(res => {
      const url = new URL(res.url());
      return url.pathname.endsWith('/student-portal/exams') && url.searchParams.get('assignment_id') === assignment && res.status() === 200;
    });
    await click(review, 'OMR 제출');
    await Promise.all([editConflict, refreshed]);
    await waitText(pupil, '초기화됨·다시 제출');
    await pupil.locator('#omr-submit-btn:enabled').waitFor();
    assert.equal(await pupil.locator('#omr-submit-btn').textContent(), '제출 확인');
    assert.ok(await pupil.locator('#omr-points-21').isEnabled());
    assert.ok(await pupil.getByRole('group', { name: '21번 빠른 입력' }).getByRole('button', { name: '만점', exact: true }).isEnabled());
    await click(pupil, '초안 불러오기');
    assert.equal(await pupil.locator('#omr-points-21').inputValue(), '4.00');
    await click(pupil, '1번 오답');
    await point(pupil, 22, '만점');
    await point(pupil, 23, '만점');
    await submit();
    await waitText(pupil, '94.4점');
  });

  await step('6 · 일괄표 한 명 저장, 26명은 25+1명 분할, 손대지 않은 학생 수정권 유지', async () => {
    await api('POST', 'student-portal/omr-submit', mutation({
      assignment_id: 'bulk-omr', student_id: 's28', student_token: (await api('POST', 'student-portal/auth', {
        name: 's28', pin: 'pin-s28',
      }, null)).body.student_token, items: marksFor(MAESAN)
    }), null).then(result => assert.equal(result.status, 201, JSON.stringify(result.body)));
    await click(teacher, '표로 한 번에 입력');
    await teacher.locator('#omr-history').selectOption('bulk-omr');
    await teacher.locator('#omr-cell-s01-1:not(:disabled)').waitFor();
    async function saveRows(count) {
      let targetSummary;
      teacher.once('dialog', dialog => {
        targetSummary = dialog.message();
        return dialog.accept();
      });
      await click(teacher, '선택 저장');
      assert.match(targetSummary, new RegExp(`저장 대상 ${count}명`));
      await teacher.getByText(new RegExp(`OMR 입력이 저장되었습니다.*${count}명`)).waitFor();
      await teacher.waitForFunction(() => document.querySelector('.omr-footer-info')?.textContent.startsWith('선택 0명'));
      await teacher.locator('#omr-cell-s01-1:not(:disabled)').waitFor();
    }
    await teacher.locator('#omr-cell-s01-1').click();
    const written = teacher.locator('tr').filter({ has: teacher.locator('#omr-cell-s01-1') })
      .locator('td').filter({ has: teacher.getByRole('spinbutton', { name: /^21번 득점/ }) });
    await click(written, '만점');
    assert.equal(await written.getByRole('spinbutton').inputValue(), '6');
    await click(written, '0점');
    assert.equal(await written.getByRole('spinbutton').inputValue(), '0');
    await click(written, '미입력');
    assert.equal(await written.getByRole('spinbutton').inputValue(), '');
    await saveRows(1);
    assert.deepEqual(await all("SELECT t FROM exam_grade_head WHERE a='bulk-omr' AND locked_at IS NOT NULL"), [{ t: 's01' }]);
    await teacher.locator('#omr-cell-s01-2').click();
    await teacher.evaluate(ids => {
      for (const id of ids) document.getElementById(`omr-cell-${id}-1`).click();
    }, students.slice(1, 26));
    await saveRows(26);
    assert.deepEqual(actions.filter(a => a.path.endsWith('/bulk-omr')).map(a => a.body.rows.length), [1, 25, 1]);
    assert.equal((await all("SELECT count(*) AS n FROM exam_grade_head WHERE a='bulk-omr' AND locked_at IS NOT NULL"))[0].n, 26);
    assert.deepEqual(await all("SELECT t,locked_at,edits_used FROM exam_grade_head WHERE a='bulk-omr' AND t IN ('s27','s28')"),
      [{ t: 's28', locked_at: null, edits_used: 0 }]);
  });

  await step('일괄 입력의 409 뒤 최신 기록과 남은 초안으로 다시 저장', async () => {
    await teacher.locator('#omr-cell-s28-2').click();
    const before = (await api('GET', 'class-exam-assignments/bulk-omr/students/s28/grade-history')).body.current;
    const auth = await api('POST', 'student-portal/auth', { name: 's28', pin: 'pin-s28' }, null);
    const edited = await api('PATCH', 'student-portal/omr-submit', mutation({
      assignment_id: 'bulk-omr', student_id: 's28', student_token: auth.body.student_token,
      changes: [{ order_no: 3, correct: false }],
    }, versionOf(before)), null);
    assert.equal(edited.status, 200, JSON.stringify(edited.body));
    const save = async status => {
      teacher.once('dialog', dialog => dialog.accept());
      const response = teacher.waitForResponse(res => res.url().endsWith('/bulk-omr') && res.request().method() === 'POST');
      await click(teacher, '선택 저장');
      const result = await response;
      assert.equal(result.status(), status, await result.text());
      return result.request().postDataJSON().rows[0];
    };
    await save(409);
    await teacher.getByText(/최신 기록과 남은 초안을 확인한 뒤 다시 저장/).waitFor();
    await waitText(teacher.locator('#omr-cell-s28-2'), 'X');
    await waitText(teacher.locator('#omr-cell-s28-3'), 'X');
    const resent = await save(200);
    assert.equal(resent.expected.revision, edited.body.revision);
    assert.deepEqual(resent.changes, [{ order_no: 2, correct: false }]);
  });

  await step('초기화 후 재제출 점수를 APMS·성적표·Archive·클리닉·이전 발행본과 대조', async () => {
    await teacher.goto(base + '/apmath/index.html' + gradeQuery(assignment));
    await waitText(row(teacher, 's01'), '94.4점');
    const sid = (await getGrade('s01')).sid;
    const history = await teacher.evaluate(url => api.get(url), historicalReportUrl);
    assert.equal(history.published.snapshot.entry.session.score, 94.4);
    assert.notEqual(history.published.snapshot.entry.session.id, sid);
    await archive.goto(base + '/archive/workspace.html?view=recent', { waitUntil: 'domcontentloaded' });
    await archive.waitForFunction(() => window.Archive2Workspace?.api?.openRecentAssignmentStatus);
    await archive.evaluate(id => window.Archive2Workspace.api.openRecentAssignmentStatus(id), assignment);
    const summary = archive.locator('.assignment-students .recent-row').filter({ hasText: 's01' });
    await waitText(summary, '94.4점');
    assert.equal(new URL(await summary.getByRole('link', { name: '변경 이력' }).getAttribute('href')).searchParams.get('gradingStudent'), 's01');
    await teacher.bringToFront();
    await teacher.getByRole('button', { name: '배점 변경 확인', exact: true }).waitFor();
    await Promise.all([
      teacher.waitForURL(url => url.pathname === '/archive/workspace.html' && url.searchParams.get('view') === 'clinic'),
      row(teacher, 's01').getByRole('button', { name: /오답 클리닉/ }).click(),
    ]);
    const scopedClinicUrl = teacher.url();
    const clinicQuery = new URL(scopedClinicUrl).searchParams;
    assert.equal(clinicQuery.get('clinic_class'), 'c');
    assert.equal(clinicQuery.get('clinic_student'), 's01');
    assert.equal(clinicQuery.get('clinic_sessions'), sid);
    assert.equal(clinicQuery.get('issue'), '1');
    await click(teacher, '미리보기 열기');
    const preview = teacher.frameLocator('iframe[data-cl-frame]');
    await preview.locator('#clinic-render-status[data-status="ready"]').waitFor({ state: 'attached' });
    assert.equal(clinicQuery.get('clinic_assignment'), assignment);
    const questionNos = await preview.locator('#print-area .q-box[data-ap-diag-src-no]').evaluateAll(boxes =>
      boxes.map(box => Number(box.getAttribute('data-ap-diag-src-no'))).sort((a, b) => a - b));
    assert.deepEqual(questionNos, [1, 21]);
    await click(teacher, '학년 공통 오답');
    await teacher.waitForURL(url => url.searchParams.get('issue') === '1' && !url.searchParams.has('clinic_sessions') && !url.searchParams.has('clinic_assignment'));
    await teacher.locator('[data-cl-mode="grade"][aria-pressed="true"]').waitFor();
    assert.equal(await teacher.locator('[data-cl-exam]:checked').count(), 0);
    assert.ok(await teacher.locator('[data-cl="issue-submit"]').isDisabled());
    await teacher.waitForLoadState('networkidle');
    await teacher.evaluate(url => { location.replace(url); }, scopedClinicUrl);
    await teacher.waitForURL(scopedClinicUrl);
    teacher.once('dialog', dialog => dialog.accept());
    const issueResponse = teacher.waitForResponse(res => res.url().endsWith('/wrong-clinics') && res.request().method() === 'POST');
    await click(teacher, '1명에게 출제');
    const issued = await issueResponse;
    assert.equal(issued.status(), 200, await issued.text());
    const [recipient] = issued.request().postDataJSON().payload.students;
    assert.equal(recipient.studentId, 's01');
    assert.deepEqual(recipient.wrongItems.map(item => Number(item.questionNo)).sort((a, b) => a - b), [1, 21]);
    assert.ok(recipient.wrongItems.every(item => item.sourceOriginRefs.length === 1 &&
      item.sourceOriginRefs[0].sessionId === sid && item.sourceOriginRefs[0].assignmentId === assignment));
    await teacher.goBack();
    await waitText(row(teacher, 's01'), '94.4점');
    await teacher.evaluate(() => { closeModal(true); openStudentDetail('s01', { tab: 'grade' }); });
    await click(teacher, '원내평가');
    await waitText(teacher.locator('#modal-content'), '94.4점');
    await teacher.locator(`button[data-student-exam-clinic="${sid}"]`).waitFor();
    await teacher.locator(`button.apms-button[onclick*="openStudentReportOutputFromDetail"][onclick*="${sid}"]`).click();
    assert.equal(await teacher.locator('[data-report-preload-archive-session]').getAttribute('data-report-preload-archive-session'), sid);
    await teacher.locator('#report-center-wide-body').getByText(/94\.4/).first().waitFor();
  });

  await step('7 · 수동 제외와 복원, 반 화면의 시험 공개 진입점', async () => {
    await teacher.goto(base + '/apmath/index.html?' + new URLSearchParams({ gradingClass: 'c', gradingAssignment: assignment }));
    const submission = await getGrade('s01');
    await click(row(teacher, 's01'), '수정');
    teacher.once('dialog', dialog => dialog.accept());
    await click(teacher, '출제 대상 제외·제출 기록 보존');
    await waitText(teacher, '제외한 학생 1명');
    await teacher.getByText('제외한 학생 1명', { exact: true }).click();
    await click(teacher, '복원');
    await row(teacher, 's01').waitFor();
    assert.equal((await getGrade('s01')).sid, submission.sid);
    await teacher.evaluate(() => { closeModal(true); renderClass('c'); });
    const toolbar = teacher.locator('.cls-v4-tools');
    const visibility = toolbar.getByRole('button', { name: '시험 공개', exact: true });
    await visibility.waitFor();
    assert.equal(await toolbar.locator('button').last().innerText(), '시험 공개');
    assert.equal(await teacher.getByRole('button', { name: 'QR 생성기', exact: true }).count(), 0);
    await visibility.click();
    await teacher.locator('#classroom-exam-visibility').getByRole('button', { name: '전체 시험 보기' }).waitFor();
    // The retained legacy handler remains callable for integrations without a visible toolbar entry.
    assert.equal(await teacher.evaluate(() => openClassroomFeature('c', 'qr')), true);
    await teacher.getByText(/QR 생성기|학생용 QR/).first().waitFor();
  });

  await step('8 · 원본 출제 배점 확인, 배점 재동기화와 배정 롤백', async () => {
    const original = questionsFor(JEIL);
    const indexVersion = await fixture.rebaseOriginal(JEIL, original);
    const issued = await api('POST', 'class-exam-assignments', {
      class_id: 'c', student_ids: ['s01'], contract_version: 'archive2-v1',
      exam_title: '배점 변경 확인 시험', exam_date: dateAfter(1),
      archive_file: 'exams/' + JEIL, question_count: original.length, index_version: indexVersion,
      original_payload_json: { questions: original, meta: {} }, assignment_batch_id: randomUUID(),
    });
    const id = issued.body.assignment?.id;
    assert.ok(id, JSON.stringify(issued));
    const copied = await api('POST', 'class-exam-assignments', {
      class_id: 'c', student_ids: ['s01'], contract_version: 'archive2-v1', source_assignment_id: id,
      exam_date: dateAfter(4), assignment_batch_id: randomUUID(),
    });
    const copiedId = copied.body.assignment?.id;
    assert.match(copied.body.assignment?.archive_file || '', /^MIXED:archive2-history-/);
    const changed = structuredClone(original);
    for (const [index, before, after] of [[0, '2.8', '3.0'], [1, '2.9', '2.7']]) {
      const field = changed[index].content ? 'content' : 'question';
      changed[index][field] = changed[index][field].replace(before, after);
    }
    await fixture.rebaseOriginal(JEIL, changed);
    const digest = value => createHash('sha256').update(value).digest('hex');
    const logical = 'archive/exams/' + JEIL;
    const script = `window.questionBank = ${JSON.stringify(changed)};`;
    const bucket = JSON.stringify({ schemaVersion: dataDelivery.SCHEMA, files: { [logical]: [digest(script), Buffer.byteLength(script)] } });
    const lookups = Array(256).fill(null);
    lookups[parseInt(digest(logical).slice(0, 2), 16)] = digest(bucket);
    const manifest = JSON.stringify({ schemaVersion: dataDelivery.SCHEMA, lookups });
    const r2 = new Map([
      [dataDelivery.R2_BASE + dataDelivery.objectKey(logical, digest(script)), script],
      [dataDelivery.R2_BASE + dataDelivery.bucketKey(digest(bucket)), bucket],
      [dataDelivery.R2_BASE + dataDelivery.manifestKey(digest(manifest)), manifest],
    ]);
    const descriptorRoute = route => route.fulfill({ json: { schemaVersion: dataDelivery.SCHEMA, manifest: digest(manifest) } });
    const rawRoute = route => route.fulfill({ status: 404 });
    let r2SourceReads = 0;
    const r2Route = route => {
      const url = route.request().url();
      if (url.endsWith('.js')) r2SourceReads++;
      return route.fulfill({ body: r2.get(url), status: r2.has(url) ? 200 : 404, headers: { 'Access-Control-Allow-Origin': '*' } });
    };
    const pagesSource = url => decodeURIComponent(url.pathname) === '/' + logical;
    await teacher.route('**/archive/data-release-v1.json', descriptorRoute);
    await teacher.route(pagesSource, rawRoute);
    await teacher.route(dataDelivery.R2_BASE + '**', r2Route);
    for (const selected of [copiedId, id]) {
      await teacher.goto(base + '/apmath/index.html' + gradeQuery(selected));
      const unavailable = await teacher.evaluate(url => fetch(url).then(response => response.status), '/' + logical);
      assert.equal(unavailable, 404);
      await click(teacher, '배점 변경 확인');
      await teacher.getByRole('dialog').getByText('1번 · 2.8점 → 3점').waitFor();
      await click(teacher.getByRole('dialog'), '배점 변경 적용');
      await teacher.getByRole('button', { name: '배점 변경 되돌리기' }).waitFor();
      const active = (await api('GET', `class-exam-assignments/${selected}/status`)).body.grading;
      assert.deepEqual([active.file, active.active_v], [JEIL, 2]);
    }
    assert.equal(r2SourceReads, 2);

    const invalid = structuredClone(original);
    const invalidField = invalid[0].content ? 'content' : 'question';
    invalid[0][invalidField] = invalid[0][invalidField].replace('2.8', '2.888');
    const blockedVersion = await fixture.rebaseOriginal(JEIL, invalid);
    const blocked = await api('POST', 'class-exam-assignments', {
      class_id: 'c', student_ids: ['s01'], contract_version: 'archive2-v1', exam_title: '배점 확인이 필요한 시험',
      exam_date: dateAfter(5), archive_file: 'exams/' + JEIL, question_count: invalid.length,
      index_version: blockedVersion, original_payload_json: { questions: invalid },
    });
    const blockedId = blocked.body.assignment?.id;
    assert.equal(blocked.body.assignment?.grading?.mode, 'blocked', JSON.stringify(blocked.body));
    await fixture.rebaseOriginal(JEIL, changed);
    await teacher.goto(base + '/apmath/index.html' + gradeQuery(blockedId));
    await waitText(teacher, '배점 확인 필요 · 1번');
    await click(teacher, '배점 다시 확인');
    await teacher.getByRole('dialog').getByText('1번 · 3점', { exact: true }).waitFor();
    await click(teacher.getByRole('dialog'), '배점 변경 적용');
    await teacher.getByRole('button', { name: '배점 변경 확인', exact: true }).waitFor();
    const unblocked = (await api('GET', `class-exam-assignments/${blockedId}/status`)).body;
    assert.deepEqual([unblocked.grading.mode, unblocked.grading.active_v, unblocked.rollback_job_id], ['actual100', 1, null]);

    await teacher.waitForLoadState('networkidle');
    await teacher.unrouteAll({ behavior: 'wait' });
    await teacher.goto(base + '/apmath/index.html' + gradeQuery(id));
    teacher.once('dialog', dialog => dialog.accept());
    await click(teacher, '배점 변경 되돌리기');
    await teacher.getByRole('button', { name: '배점 변경 되돌리기' }).waitFor({ state: 'hidden' });
    const status = await api('GET', `class-exam-assignments/${id}/status`);
    assert.deepEqual([status.body.grading.active_v, status.body.grading.epoch], [1, 3]);
    assert.equal(status.body.rollback_job_id, null);

    const additional = Array.from({ length: 50 }, (_, i) => `stage-${i + 1}`);
    await db.batch([
      db.prepare(`INSERT INTO students(id,name,grade,status) SELECT value,value,'고1','재원' FROM json_each(?)`)
        .bind(JSON.stringify(additional)),
      db.prepare(`INSERT INTO class_students(class_id,student_id) SELECT 'c',value FROM json_each(?)`)
        .bind(JSON.stringify(additional)),
      db.prepare(`INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) SELECT ?,value FROM json_each(?)`)
        .bind(id, JSON.stringify(additional)),
    ]);
    const prefix = `class-exam-assignments/${id}/grading/`;
    const scored = await api('POST', 'exam-sessions/bulk-omr', { assignment_id: id, client_mutation_id: randomUUID(),
      rows: [{ student_id: 's01', ...mutation({ items: marksFor(JEIL) },
        { round_no: 1, revision: 0, rubric_v: 1, paper_epoch: 3 }) }],
    });
    assert.equal(scored.status, 200, JSON.stringify(scored));
    const data = { original_payload_json: { questions: changed } };
    const preview = await api('POST', prefix + 'resync-preview', data);
    assert.equal(preview.body.staged, true);
    const running = await api('POST', prefix + 'resync-apply', {
      ...data, plan_hash: preview.body.plan_hash, client_mutation_id: randomUUID(),
    });
    assert.equal(running.body.state, 'running');
    await teacher.reload();
    await click(teacher, '배점 변경 계속');
    await teacher.getByRole('button', { name: '배점 변경 되돌리기' }).waitFor();
    const resumed = await api('GET', prefix + 'jobs/' + running.body.job_id);
    assert.equal(resumed.body.job.state, 'applied');
    assert.equal(actions.filter(action => action.path === `/api/${prefix}jobs/${running.body.job_id}/resume`).length, 2);
  });

  await step('원본 직접 열기와 인쇄 QR 리다이렉트', async () => {
    const engine = await desktop.newPage();
    for (const mode of ['exam', 'sol', 'ans']) {
      const query = new URLSearchParams({ data: 'exams/' + MAESAN, mode });
      await engine.goto(base + '/archive/engine.html?' + query, { waitUntil: 'domcontentloaded' });
      await engine.waitForFunction(mode => {
        const readiness = JSON.parse(document.documentElement.dataset.apPrintReadiness || '{}');
        return readiness.state === 'RENDER_READY' && AppState.mode === mode && AppState.data.length === 23;
      }, mode, { timeout: 45_000 });
      assert.equal(await engine.locator('#print-area mjx-merror').count(), 0);
    }
    await engine.goto(base + '/check/index.html');
    await engine.waitForURL('**/apmath/student/?omr=1');
    assert.deepEqual(errors, []);
  });
  await step('학생 포털 서비스 워커가 채점 모듈을 버전과 같이 캐시', async () => {
    const context = await browser.newContext();
    try {
      await context.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
      const page = await context.newPage();
      await page.goto(base + '/apmath/student/?v=grading-e2e');
      await page.waitForFunction(async () => {
        const module = document.querySelector('script[src*="/exam-grading.js"]');
        return navigator.serviceWorker.controller && module && Boolean(await caches.match(module.src));
      });
    } finally { await context.close(); }
  });
});
