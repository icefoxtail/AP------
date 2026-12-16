const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Record = require('../apmath/student/wrong-review-record.js');
const Review = require('../apmath/student/wrong-review.js');

const exam = { assignment_id: 'a1', session_id: 'session1', is_submitted: 1, archive_file: 'exams/original/high/h2/1mid/a.js', wrong_ids: [1] };
const original = { ssSrc: 1, ssKey: 'w:1', answer: 'NEVER POST', solution: 'PRIVATE SOLUTION' };
const direct = { ssKind: 'direct', ssSrc: 1, ssKey: 'fresh', ssUid: 'fresh', ssPt: 'PT_A', ssTpl: 'TPL_A' };
const meta = { exam, original, entry: original, hasSolution: true, mode: 'batch', roundId: 'round1' };
const at = Date.parse('2026-12-16T09:40:00Z');
const DAY = 86400000;
function localStorage() {
  const data = new Map();
  return {
    get length() { return data.size; }, key: i => [...data.keys()][i], getItem: k => data.get(k),
    setItem: (k, v) => data.set(k, v), removeItem: k => data.delete(k), dump: () => [...data.values()].join(' ')
  };
}
function makeServer() {
  const events = new Map(), calls = [];
  return {
    events, calls,
    async get() { return { ok: true, events: [...events.values()] }; },
    async post(payload) {
      calls.push(payload);
      const { assignment_id, session_id, grade_scope } = payload;
      for (const event of payload.events) events.set(event.event_id, { ...event, assignment_id, session_id, grade_scope });
      return { ok: true, event_ids: payload.events.map(e => e.event_id) };
    }
  };
}
function open(remote, opts = {}) {
  return Record.createJournal({ studentId: 's1', storage: localStorage(), now: () => at, remote, ...opts });
}
function action(kind, outcome, n, uid = 'v' + n) {
  return { kind, outcome, attempted_at: new Date(at + n).toISOString(), event_id: 'e' + n,
    question_uid: kind === 'original' ? 'w:1' : uid, original_no: 1, original_uid: 'w:1',
    assignment_id: 'a1', session_id: 'session1' };
}

test('one scroll, focused and batch practise share actual attempts and reasons, but never replay a redraw', async () => {
  const server = makeServer(), journal = open(server);
  assert.equal(await journal.refresh(), true);
  const card = Record.createRecorder({ journal, pairs: [meta] });
  card.record('w:1', { r: 'u', why: null, p: null, n: 1 });
  card.record('w:1', { why: 'concept' });
  assert.equal(card.get('w:1').r, 'u');
  assert.equal(card.get('w:1').n, 1);
  assert.equal(card.summary().unknown, 1);
  await journal.flush();
  const device2 = open(server, { now: () => at + 10 });
  await device2.refresh();
  const item = Record.createRecorder({ journal: device2, pairs: [{ ...meta, mode: 'single' }] });
  assert.equal(item.get('w:1').r, 'u');
  assert.equal(item.get('w:1').why, 'concept');
  assert.equal(server.events.size, 2);
  item.record('w:1', { r: null, why: null, p: null, n: 2 });
  item.record('w:1', { r: 'c', why: null, p: 3, n: 2 });
  const next = { ...meta, entry: direct, mode: 'single' };
  device2.add(next, { outcome: 'started' });
  await device2.flush();
  await journal.refresh();
  const history = journal.history(exam, 1);
  assert.deepEqual(history.map(e => e.outcome), ['unknown', 'viewed', 'started', 'correct', 'started']);
  assert.equal(history[0].explanation_viewed, true);
  assert.equal(history[1].explanation_viewed, false, 'reason tap is not another solution reveal');
  assert.equal(history[1].reason, 'concept');
  assert.equal(history[3].mode, 'single');
  assert.equal(history[4].tpl, 'TPL_A');
  assert.equal(Record.plan(history).resumeUid, 'fresh');
  const reopened = Record.createRecorder({ journal, pairs: [meta, next] });
  assert.equal(reopened.get('w:1').n, 2);
  assert.equal(reopened.get('w:1').p, 3);
  assert.equal(reopened.get('fresh').r, null);
  assert.equal(reopened.get('fresh').n, 1);
  assert.doesNotMatch(JSON.stringify(server.calls), /NEVER POST|PRIVATE SOLUTION|student_token|answer|solution/);
});

test('offline and partial acknowledgement retain the same event and do not cross student or session boundaries', async () => {
  const server = makeServer(), storage = localStorage();
  const journal = open({ get: async () => { throw Error('offline'); } }, { storage });
  assert.equal(await journal.refresh(), false);
  const event = journal.add(meta, { outcome: 'wrong' });
  assert.match(Review.syncText(journal.status()), /이 기기에만/);
  assert.equal(storage.length, 1);
  assert.doesNotMatch(storage.dump(), /student_token|NEVER POST|PRIVATE SOLUTION/);
  journal.dispose();
  const stranger = open(server, { studentId: 's2', storage });
  await stranger.refresh();
  assert.equal(server.calls.length, 0);
  const lostAck = open({ ...server, post: async p => { await server.post(p); return { ok: true, event_ids: [] }; } }, { storage });
  await lostAck.refresh();
  assert.equal(lostAck.status().pending, 1);
  assert.equal(lostAck.status().error, true);
  assert.equal(storage.length, 1);
  lostAck.dispose();
  const restored = open(server, { storage });
  await restored.refresh();
  assert.ok(server.calls.length >= 2); // pagehide/dispose can also retry a lost ACK
  for (const retry of server.calls.slice(1)) assert.deepEqual(server.calls[0], retry);
  assert.equal(server.calls[1].events[0].event_id, event.event_id);
  assert.equal(server.events.size, 1);
  assert.equal(restored.status().pending, 0);
  assert.equal(storage.length, 0);
  assert.equal(restored.history({ ...exam, session_id: 'session2' }, 1).length, 0);
});

test('server canonical source and timestamps win over ACKed local fallback; in-flight reads do not erase newer attempts', async () => {
  const server = makeServer();
  const journal = open(server);
  await journal.refresh();
  const first = journal.add(meta, { outcome: 'correct' });
  await journal.flush();
  const canonical = { ...first, source_uid: 'server-uid', attempted_at: new Date(at - 1000).toISOString() };
  let finish;
  server.get = () => new Promise(resolve => { finish = resolve; });
  const loading = journal.refresh();
  journal.add({ ...meta, entry: direct }, { outcome: 'wrong' });
  await journal.flush();
  finish({ ok: true, events: [canonical] });
  await loading;
  assert.equal(journal.history(exam, 1, 'server-uid')[0].attempted_at, canonical.attempted_at);
  assert.equal(journal.history(exam, 1, 'another-uid').some(e => e.event_id === first.event_id), false);
  assert.deepEqual(journal.history(exam, 1).map(e => e.outcome), ['correct', 'wrong']);
  assert.equal(journal.history(exam, 1, 'w:1').length, 2);
});

test('protection and history use all pages, including unknown and beyond the first visible list', async () => {
  const pending = { assignment_id: 'a3', is_submitted: 0, archive_file: 'exams/open.js' };
  const pages = {
    0: { exams: [exam], review_protected_complete: true, review_protected: [], notebook_next_offset: 60 },
    60: { exams: [], review_protected_complete: true, review_protected: [pending], notebook_next_offset: null }
  };
  const read = () => Review.readPages(({ notebook_offset }) => pages[notebook_offset]);
  assert.deepEqual((await read()).protectedExams, [pending]);
  assert.equal((await read()).complete, true);
  delete pages[60].review_protected_complete;
  assert.equal((await read()).complete, false);
  assert.equal((await read()).exams.size, 1);
  pages[60].notebook_next_offset = 60;
  await assert.rejects(read, /OFFSET/);
  const journal = open({ get: async cursor => cursor === null
    ? { ok: true, events: [action('original', 'correct', 1)], next_cursor: 500 }
    : { ok: true, events: [action('direct', 'correct', 2)] } });
  assert.equal(await journal.refresh(), true);
  assert.equal(journal.history(exam, 1).length, 2);
});

test('read-only, hidden and changed submissions are not written; actual100 stays bound to its grade input', async () => {
  const server = makeServer();
  const journal = open(server);
  await journal.refresh();
  for (const patch of [{ is_submitted: 0 }, { is_submitted: null }, { is_cancelled: true }, { is_review_only: true },
    { student_hidden: true }, { is_excluded: true }, { is_replaced: true }, { session_id: null }, { grade_mode: 'actual100' }]) {
    assert.equal(journal.add({ ...meta, exam: { ...exam, ...patch } }, { outcome: 'unknown' }), null);
  }
  assert.equal(server.calls.length, 0);
  const grading = { round_no: 3, input_hash: 'hash3', session_id: 'graded-3' };
  const graded = { ...exam, grade_mode: 'actual100', grading: { ...grading, sid: grading.session_id } };
  journal.add({ ...meta, exam: graded, grading }, { outcome: 'unknown' });
  await journal.flush();
  assert.deepEqual(server.calls[0].grade_scope, grading);
  assert.equal(server.calls[0].session_id, grading.session_id);
  assert.equal(journal.history({ ...graded, grading: { ...graded.grading, input_hash: 'hash2' } }, 1).length, 0);
  assert.equal(journal.history(graded, 1).length, 1);
  assert.equal(journal.history(exam, 1).length, 0);
  journal.dispose();
  assert.equal(journal.add(meta, { outcome: 'wrong' }), null);
});

test('today separates original success from unseen transfer; repeats cannot promote intervals or count as fresh', () => {
  const wrong = action('original', 'wrong', 0);
  const solved = action('original', 'correct', 1);
  const first = action('direct', 'correct', 2);
  const seen = { ...action('tpl', 'correct', 3), question_uid: first.question_uid };
  const another = action('pt', 'correct', 4);
  const history = [wrong, solved, first];
  assert.equal(Record.plan([wrong, action('original', 'unknown', 1)]).misses, 2);
  assert.equal(Record.plan([solved]).due, true);
  assert.equal(Record.plan([solved]).firstTry, 0);
  assert.equal(Record.plan(history, at + 5).nextAt, at + 2 + DAY);
  assert.equal(Record.plan(history, at + 2 + DAY).due, true);
  assert.equal(Record.plan([...history, seen], at + 5).nextAt, at + 3 + DAY);
  assert.equal(Record.plan([...history, seen, another], at + 5).nextAt, at + 4 + 3 * DAY);
  const prior = { ...action('pt', 'unknown', -10), assignment_id: 'other', question_uid: first.question_uid };
  const journal = { all: () => [prior, ...history], history: () => history };
  const { plans, due } = Review.today([{ exam, no: 1 }], journal, at + 5);
  assert.equal(plans[0].originalSolved, true);
  assert.equal(plans[0].firstTry, 0);
  assert.equal(due.length, 0);
  assert.equal(Record.plan([solved, action('original', 'completed', 5)], at + 6).due, false);
});

test('an interrupted scheduled revisit resumes the original despite an earlier success', () => {
  const solved = action('original', 'correct', 1);
  const transfer = action('direct', 'correct', 2);
  const start = action('original', 'started', DAY + 3);
  const viewed = action('original', 'viewed', DAY + 4);
  const earlier = [solved, transfer];
  const now = at + DAY + 10;
  const pending = Record.plan([...earlier, start, viewed], now);
  assert.equal(pending.resumeOriginal, true);
  assert.equal(pending.resumeUid, '');
  assert.equal(pending.originalSolved, true, 'starting again does not erase earlier success');
  assert.equal(pending.firstTry, 1);
  assert.equal(Record.plan([...earlier, start, action('original', 'correct', DAY + 5)], now).resumeOriginal, false);
  assert.equal(Record.plan([...earlier, action('direct', 'started', DAY + 6)], now).resumeOriginal, false);
});

test('student portal auth sends review history under the session and the preview never opens the journal', async () => {
  const html = fs.readFileSync(path.resolve(__dirname, '../apmath/student/index.html'), 'utf8');
  const body = html.slice(html.indexOf('    function getWrongReviewJournal()'), html.indexOf('    function reviewExams('));
  const calls = [];
  const context = vm.createContext({
    StudentWrongReviewRecord: Record, isTeacherPreview: true, wrongReviewJournal: null, URLSearchParams,
    captureStudentAuthContext: () => ({ studentId: 's1', studentToken: 'test-only' }),
    isStudentAuthContextCurrent: () => true, selfStudyStorage: localStorage,
    apiGet: async (path, token, opts) => { calls.push({ path, token, opts }); return { ok: true, events: [] }; },
    apiRequest: async (path, opts) => { calls.push({ path, opts }); return { ok: true, event_ids: JSON.parse(opts.body).events.map(e => e.event_id) }; }
  });
  vm.runInContext(body, context);
  assert.equal(context.getWrongReviewJournal(), null);
  assert.equal(calls.length, 0);
  context.isTeacherPreview = false;
  const journal = context.getWrongReviewJournal();
  await journal.refresh();
  journal.add(meta, { outcome: 'unknown' });
  await journal.flush();
  assert.equal(calls[0].path, 'student-portal/wrong-review?student_id=s1');
  assert.equal(calls[0].token, 'test-only');
  assert.equal(calls[0].opts.cache, 'no-store');
  assert.equal(calls[1].path, 'student-portal/wrong-review');
  assert.equal(calls[1].opts.method, 'POST');
  assert.equal(JSON.parse(calls[1].opts.body).student_token, 'test-only');
  assert.equal(JSON.parse(calls[1].opts.body).student_id, 's1');
  context.isTeacherPreview = true;
  assert.equal(journal.add(meta, { outcome: 'correct' }), null);
  assert.equal(calls.length, 2);
});

test('the old full-paper controls require a current submitted session, complete protection and the exact direct round', async () => {
  const html = fs.readFileSync(path.resolve(__dirname, '../apmath/student/index.html'), 'utf8');
  const body = html.slice(html.indexOf('    async function openGuardedSimilarRound('), html.indexOf('    function renderOmrPdfAction('));
  const row = { ...exam, question_count: 2 };
  const pending = { assignment_id: 'pending', archive_file: 'exams/similar/scheduled.js' };
  let current = row, complete = false, opened = 0, denied = 0, checked = 0;
  const slots = [{ ssSrc: 1, ssKind: 'direct' }, { ssSrc: 2, ssKind: 'direct' }];
  let selected = [];
  const context = vm.createContext({
    captureStudentAuthContext: () => ({ studentId: 's1' }), captureStudentView: () => ({}),
    isStudentAuthContextCurrent: () => true, isStudentViewCurrent: () => true,
    window: { open: () => ({ close() { denied++; } }) }, findOmrExam: () => row,
    toast() {}, similarLinksMap: {}, typeIndexData: null,
    reviewExams: (_, params) => params.assignment_id ? { exams: [current] } :
      { exams: [row], review_protected: [pending], review_protected_complete: complete },
    StudentWrongReview: Review, StudentWrongReviewRecord: Record, StudentSelfStudySimilar: {},
    StudentSimilarLink: { originalFileOf: f => f.slice(6) }, StudentSelfStudyView: {},
    StudentSelfStudyRecommend: { async loadRound(opts) {
      assert.equal(opts.exams[0], pending);
      assert.equal(opts.roundNo, 4);
      assert.equal(opts.directOnly, true);
      assert.equal(opts.remember, false);
      checked++;
      return { questions: selected };
    } },
    publishSimilarRound(source, set, title, mode) {
      assert.equal(source, row); assert.equal(set.questions, slots);
      assert.match(title, /4/); assert.equal(mode, 'sol');
      opened++;
    }
  });
  vm.runInContext(body, context);
  const openRound = () => context.openGuardedSimilarRound('a1', 4, 'sol');
  await openRound();
  assert.equal(checked, 0, 'an incomplete pending page prevents even loading the variant');
  complete = true;
  for (const patch of [{ is_submitted: 0 }, { session_id: 'replaced' }, { is_excluded: true }]) {
    current = { ...row, ...patch };
    await openRound();
  }
  assert.equal(checked, 0);
  current = row;
  for (selected of [slots.slice(0, 1), [slots[0], { ssSrc: 2, ssKind: 'tpl' }], [slots[1], slots[0]]]) {
    await openRound();
  }
  assert.equal(denied, 7);
  assert.equal(opened, 0);
  selected = slots;
  await openRound();
  assert.equal(opened, 1);
});

test('manual sync failure does not advertise a cross-device save, even when browser storage is blocked', async () => {
  const server = makeServer();
  const journal = open({ ...server, post: async () => { throw Error('offline'); } }, { storage: null });
  await journal.refresh();
  journal.add(meta, { outcome: 'unknown' });
  await journal.flush();
  const status = journal.status();
  assert.equal(status.unsafe, true);
  assert.equal(status.error, true);
  assert.equal(status.pending, 1);
  assert.match(Review.syncText(status), /닫지 마세요/);
  assert.doesNotMatch(Review.syncText(status), /다른 기기에서도|저장됐어요/);
});

test('a figure-only explanation stays hidden until revealing the card, without displaying a boilerplate answer', () => {
  const view = require('../apmath/student/self-study-view.js');
  const deps = { text: require('../archive/render-text.js'), imageUrl: src => src, crossOrigin: () => '', resolveHtml: html => html };
  for (const solution of ['', '[JS 기준 풀이] 틀 문장']) {
    const entry = { no: 1, content: '원본 풀이', solution, solutionImage: 'assets/s.svg', answer: '5' };
    assert.equal(view.hasRealSolution(entry), true);
    const text = view.renderCard(entry, deps);
    assert.match(text, /class="ss-reveal ss-solution"[^>]*hidden/);
    assert.match(text, /class="ss-figure ss-solution-figure"><img src="assets\/s.svg"/);
    assert.doesNotMatch(text, /틀 문장/);
  }
});
