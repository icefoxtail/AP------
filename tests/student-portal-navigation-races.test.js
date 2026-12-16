'use strict';

// Regression cases from the student portal UX review. Execute production
// functions with isolated API promises and minimal DOM/history boundaries.
// This checks state and request behavior; it is not browser/render evidence.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ArchiveExamGrading = require('../archive/exam-grading.js');

const portalPath = path.join(__dirname, '..', 'apmath', 'student', 'index.html');
const source = fs.readFileSync(portalPath, 'utf8');

function productionFunction(name) {
  const start = source.search(new RegExp(`^    (?:async )?function ${name}\\(`, 'm'));
  assert.notEqual(start, -1, `production function not found: ${name}`);
  // Top-level portal functions use four spaces; nested closing braces use more.
  // Compile the extracted declaration to fail clearly if that convention changes.
  const end = source.indexOf('\n    }', start);
  assert.notEqual(end, -1, `production function end not found: ${name}`);
  const declaration = source.slice(start, end + '\n    }'.length);
  new vm.Script(declaration, { filename: `${portalPath}:${name}` });
  return declaration;
}

const functionNames = [
  'escapeHtml', 'studentExamTitle', 'beginStudentRequest', 'captureStudentAuthContext',
  'isStudentAuthContextCurrent', 'isStudentRequestCurrent',
  'loadHome', 'refreshStudentHomeAssignments', 'setStudentPortalHomeData',
  'getAssignments', 'getStudentPortalHomeIndex', 'getStudentPortalAssignments', 'syncStudentHomeExam',
  'enterStudentView', 'captureStudentView', 'isStudentViewCurrent',
  'recordStudentView', 'studentRouteForView', 'restoreStudentView', 'hasPortalReadAccess', 'renderPreviewNotice',
  'normalizeOmrWrongIds', 'normalizeWrongClinicWrongIds',
  'getStudentPortalRecordedSubmission', 'loadMaterialWrongAssignments',
  'refreshMaterialWrongAssignments', 'openMaterialWrongOmr',
  'submitMaterialWrongOmr', 'renderWrongClinicReview', 'renderOmrInput',
  'refreshOmrExam', 'refreshVisibleOmr', 'openOmrDraft', 'omrDraftChanged', 'omrVersion', 'omrGradeBadges', 'omrPaperDetails',
  'applyOmrCurrent', 'drawCurrentOmrState', 'renderOmrResult', 'drawOmrResult', 'renderOmrExams', 'hasUnfinishedStudentWork',
  'reloadStudentPortalWithVersion', 'setOmrSubmitControls', 'submitOmr', 'toggleOmrWrong', 'studentErrorMessage',
  'omrGradeMarks', 'setOmrPoints', 'selfStudyGradeScope', 'openSelfStudy'
];
const production = functionNames.map(productionFunction).join('\n\n');

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}

function materialResponse(id, wrong = []) {
  return {
    material: { title: `Material ${id}`, number_start: 1, number_end: 200 },
    assignment: { title: `Assignment ${id}` },
    submission: { wrong_numbers: wrong, is_no_wrong: 0 }
  };
}

function harness() {
  const calls = { gets: [], posts: [], draws: [], homes: 0, toasts: [], history: [], confirmations: [], replacements: [] };
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) elements.set(id, {
      id, innerHTML: '', textContent: '', disabled: false, isConnected: true,
      focus() {}, querySelector() { return null; }, querySelectorAll() { return []; },
      classList: { add() {}, remove() {}, toggle() {} }
    });
    return elements.get(id);
  }
  const exams = new Map([
    ['exam-A', { assignment_id: 'exam-A', exam_title: 'Exam A', question_count: 10, is_submitted: 0, wrong_ids: [1] }],
    ['exam-B', { assignment_id: 'exam-B', exam_title: 'Exam B', question_count: 10, is_submitted: 0, wrong_ids: [] }]
  ]);
  const packets = new Map([
    ['clinic-A', { packet_key: 'clinic-A', title: 'Clinic A', item_count: 10, is_submitted: 1, review_wrong_ids: [1] }]
  ]);
  const history = {
    state: { apStudentView: 'home' },
    pushState(state) { this.state = { ...state }; calls.history.push({ kind: 'push', state: this.state }); },
    replaceState(state) { this.state = { ...state }; calls.history.push({ kind: 'replace', state: this.state }); }
  };
  let get = async url => {
    const request = new URL(url, 'https://fixture/');
    if (request.pathname === '/student-portal/exams' && request.searchParams.has('assignment_id')) {
      const exam = exams.get(request.searchParams.get('assignment_id'));
      return { exams: exam ? [structuredClone(exam)] : [] };
    }
    throw new Error(`unexpected GET: ${url}`);
  };
  let post = async () => { throw new Error('unexpected POST'); };
  const context = vm.createContext({
    console, URL, URLSearchParams, encodeURIComponent, crypto: require('node:crypto').webcrypto, ArchiveExamGrading,
    STUDENT_APP_VERSION: 'fixture-version',
    isTeacherPreview: false, exactOmrAssignmentId: '',
    previewParams: new URLSearchParams(),
    session: { student_id: 'student-A', student_token: 'synthetic-token-A' },
    studentRequestGeneration: 0, studentRequestSequences: Object.create(null),
    studentViewGeneration: 1, currentStudentView: 'home',
    isLoading: false, isLoadingViewGeneration: null, pendingStudentWrites: 0,
    pendingOmrSubmissionIds: new Set(),
    studentHistoryReady: true, studentHistoryRestoring: false,
    clinicLearningController: null, homeData: null,
    homeIndex: null, latestStudentHomeRefresh: null,
    initialStudentRouteConsumed: false, omrData: null,
    omrDraft: null, omrDrafts: new Map(), omrIndex: null, omrRefresh: null, omrResultAssignmentId: '',
    selfStudyAggregate: new Map(), wrongReviewJournal: null, wrongClinicDraft: null,
    materialWrongData: null, materialWrongDraft: null, materialWrongTargetId: '',
    $: element,
    document: { body: { dataset: {} }, getElementById: id => elements.get(id) || null,
      querySelector: selector => selector === '.omr-browser' ? element('omr-browser') : null },
    window: {
      history, location: { href: 'https://student.example/apmath/student/', replace: url => calls.replacements.push(url) },
      scrollTo() {}, addEventListener() {},
      requestAnimationFrame(callback) { callback(); return 1; }
    },
    requestAnimationFrame(callback) { callback(); return 1; },
    queueMicrotask(callback) { callback(); },
    setTimeout() { return 1; }, clearTimeout() {},
    confirm(message) { calls.confirmations.push(message); return false; },
    readTeacherPreviewToken: () => '', disposeClinicLearningView() {},
    updateStudentNavigation() {}, setTopStudent() {},
    getPendingWrongClinicKeyFromUrl: () => '', shouldOpenOmrFromUrl: () => false,
    toast: message => calls.toasts.push(message),
    findOmrExam: id => exams.get(String(id)) || null,
    findWrongClinicPacket: key => packets.get(String(key)) || null,
    drawOmrInput: exam => calls.draws.push({ type: 'omr', id: exam.assignment_id }),
    updateOmrDraftSummary() {},
    drawWrongClinicReview: packet => calls.draws.push({ type: 'clinic', id: packet.packet_key }),
    isOmrReviewAvailable: () => false,
    renderOmrReviewActions: () => '', renderOmrPdfAction: () => '', renderSelfStudyActions: () => '', ensureSelfStudyAggregate: () => {},
    getVisibleOmrExams: () => Array.from(exams.values()),
    renderOmrExamBrowser: () => '<div>exam browser</div>',
    loadOmrExams: async () => {},
    loadSimilarLinks: async () => {},
    apiGet: (url, token, options) => { calls.gets.push({ url, token, options }); return get(url, token, options); },
    apiPost: (url, body, method = 'POST') => { calls.posts.push({ url, body, method }); return post(url, body, method); }
  });
  context.renderHome = (options = {}) => {
    calls.homes += 1;
    context.enterStudentView('home', options.preserveView, !options.preserveView);
    element('student-portal-omr-home-section');
    element('app').innerHTML = 'home';
  };
  context.renderAssignments = () => context.enterStudentView('assignments', false, true);
  context.openStudentReview = () => {};
  context.drawMaterialWrongOmr = () => calls.draws.push({ type: 'material', id: context.materialWrongDraft?.assignment_id });
  vm.runInContext(production, context, { filename: portalPath });
  return { context, calls, history, exams, packets, element,
    setGet: callback => { get = callback; }, setPost: callback => { post = callback; },
    switchStudent() {
      context.session = { student_id: 'student-B', student_token: 'synthetic-token-B' };
      context.studentRequestGeneration += 1;
      context.materialWrongData = null;
      context.materialWrongDraft = null;
      context.enterStudentView('home', false, true);
    }
  };
}

test('student home reads the exam list once and coalesces the return and timer refreshes', async () => {
  const h = harness();
  let now = 30_000;
  h.context.Date = class extends Date { static now() { return now; } };
  const exam = { assignment_id: 'exam-A', exam_title: 'Exam A', is_submitted: 0 };
  const home = { student: { id: 'student-A' }, assignments: [], class_exam_assignments: [exam] };
  const refresh = deferred();
  h.setGet(url => {
    assert.match(url, /^student-portal\/home\?/);
    return h.calls.gets.length === 1 ? home : refresh.promise;
  });

  await h.context.loadHome();
  assert.equal(h.calls.homes, 1);
  assert.equal(h.calls.gets.length, 1);
  assert.equal(h.context.getStudentPortalAssignments()[0].is_submitted, 0);

  // An earlier exam-list view must not hide the new home snapshot.
  h.context.omrData = { exams: [structuredClone(exam)] };
  const firstReturn = h.context.refreshStudentHomeAssignments();
  await h.context.refreshStudentHomeAssignments();
  assert.equal(h.calls.gets.length, 2, 'coincident events must share one home request');
  refresh.resolve({ ...home, class_exam_assignments: [{ ...exam, is_submitted: 1 }] });
  await firstReturn;
  assert.equal(h.calls.homes, 2);
  assert.equal(h.context.getStudentPortalAssignments()[0].is_submitted, 1);

  now += 10;
  await h.context.refreshStudentHomeAssignments();
  assert.equal(h.calls.gets.length, 2, 'the other return event can arrive immediately after a fast response');
  now += 30_000;
  await h.context.refreshStudentHomeAssignments();
  assert.equal(h.calls.gets.length, 3, 'the next scheduled refresh still runs');
  assert.equal(h.calls.homes, 2, 'unchanged assignments do not redraw the screen');
  assert.ok(h.calls.gets.every(({ url }) => url.startsWith('student-portal/home?')));
});

test('a successful submission refreshes the home card without an exam list fetch', () => {
  const h = harness();
  const exam = { assignment_id: 'exam-A', is_submitted: 0, grading: {} };
  h.context.setStudentPortalHomeData({ class_exam_assignments: [{ assignment_id: 'exam-A', is_submitted: 0 }] });
  h.context.applyOmrCurrent(exam, { state: 'submitted', sid: 'session-A', score: 90 });
  const [recent] = h.context.getStudentPortalAssignments();
  assert.equal(recent.is_submitted, 1);
  assert.equal(recent.score, 90);
  assert.equal(h.calls.gets.length, 0);
});

test('unsubmitted or unavailable exams cannot open a study card or write review history', async () => {
  const h = harness();
  h.context.StudentSelfStudyView = { show() { assert.fail('unexpected study card'); } };
  h.context.isOmrReviewAvailable = () => true;
  await h.context.openSelfStudy('wrong', 'exam-A');
  h.exams.get('exam-A').is_submitted = 1;
  h.context.isOmrReviewAvailable = () => false;
  await h.context.openSelfStudy('wrong', 'exam-A');
  assert.equal(h.calls.gets.length, 0);
  assert.equal(h.calls.posts.length, 0);
  assert.equal(h.calls.toasts.length, 2);
});

test('a review action held only in memory blocks automatic PWA reload until acknowledged', () => {
  const h = harness();
  let unsafe = true;
  h.context.wrongReviewJournal = { status: () => ({ unsafe }) };
  assert.equal(h.context.hasUnfinishedStudentWork(), true);
  unsafe = false;
  assert.equal(h.context.hasUnfinishedStudentWork(), false);
});

test('managed self-study opens with the current submission and its current wrong questions', async () => {
  const h = harness();
  // Use a card that the student can actually open. Its old wrong list must
  // be refreshed before the current actual100 grading scope is used.
  Object.assign(h.exams.get('exam-A'), { grading_mode: 'actual100', is_submitted: 1, archive_file: 'exams/snapshot.js' });
  h.context.isOmrReviewAvailable = exam => Boolean(exam.archive_file);
  const grade = { mode: 'actual100', state: 'submitted', round_no: 2, sid: 'ex-new', input_hash: 'hash-new' };
  let draft;
  let wrongIds;
  h.setGet(async () => ({ exams: [{
    assignment_id: 'exam-A', is_submitted: 1, grading_mode: 'actual100', wrong_ids: [3], grading: grade,
  }] }));
  Object.assign(h.context, {
    selfStudyRecorder: null, selfStudyStorage: () => null, makeSelfStudyRemote: () => ({}),
    canOfferSelfStudySimilar: () => false,
    StudentSelfStudyRecord: { createRecorder: options => { draft = options; return {}; } },
    StudentSelfStudyView: {
      buildTitle: ({ examTitle }) => examTitle,
      loadExamQuestions: async () => [],
      buildWrongSet: options => {
        wrongIds = Array.from(options.wrongIds);
        return { questions: [{ no: 3, ssKey: 'w:3' }] };
      },
      show: async () => {},
      loadFailureHtml: () => 'failed',
    },
  });
  await h.context.openSelfStudy('wrong', 'exam-A');
  assert.equal(h.calls.gets[0].url, 'student-portal/exams?assignment_id=exam-A&student_id=student-A');
  assert.deepEqual(wrongIds, [3]);
  assert.deepEqual({ ...draft.grading }, { round_no: 2, session_id: 'ex-new', input_hash: 'hash-new' });
  assert.equal(draft.entries[0].key, 'w:3');
});

test('late material list and detail responses cannot cross an authenticated student change', async () => {
  const h = harness();
  const list = deferred();
  const detail = deferred();
  h.setGet(url => url.startsWith('material-omr/student-assignments') ? list.promise : detail.promise);
  const listRequest = h.context.loadMaterialWrongAssignments(true);
  const openRequest = h.context.openMaterialWrongOmr('material-A');
  assert.ok(h.calls.gets.every(call => call.token === 'synthetic-token-A'));
  h.switchStudent();
  h.element('app').innerHTML = 'student B screen';
  list.resolve({ items: [{ assignment_id: 'material-A' }] });
  detail.resolve(materialResponse('material-A', [3]));
  await Promise.all([listRequest, openRequest]);
  assert.equal(h.context.materialWrongData, null, 'old student list must not replace current data');
  assert.equal(h.context.materialWrongDraft, null, 'old student detail must not create a current draft');
  assert.equal(h.element('app').innerHTML, 'student B screen');
  assert.deepEqual(h.calls.draws, []);
  assert.deepEqual(h.calls.toasts, []);
});

test('a late material open cannot replace a newer assignment or a screen the student left for', async () => {
  const h = harness();
  const first = deferred();
  h.setGet(url => url.includes('assignment_id=material-A') ? first.promise : Promise.resolve(materialResponse('material-B', [8])));
  const oldOpen = h.context.openMaterialWrongOmr('material-A');
  await h.context.openMaterialWrongOmr('material-B');
  const newerDraft = h.context.materialWrongDraft;
  first.resolve(materialResponse('material-A', [3]));
  await oldOpen;
  assert.equal(h.context.materialWrongDraft, newerDraft);
  assert.equal(h.context.materialWrongDraft.assignment_id, 'material-B');
  assert.deepEqual(h.calls.draws, [{ type: 'material', id: 'material-B' }]);

  const another = deferred();
  h.setGet(() => another.promise);
  const leaving = h.context.openMaterialWrongOmr('material-C');
  h.context.renderHome();
  another.resolve(materialResponse('material-C'));
  await leaving;
  assert.equal(h.context.currentStudentView, 'home');
  assert.equal(h.element('app').innerHTML, 'home');
  assert.equal(h.context.materialWrongDraft, newerDraft);
});

test('late material A submission preserves the newer material B draft and view', async () => {
  const h = harness();
  h.setGet(url => Promise.resolve(materialResponse(new URL(url, 'https://fixture/').searchParams.get('assignment_id'))));
  await h.context.openMaterialWrongOmr('material-A');
  h.context.materialWrongDraft.wrong_numbers.add(7);
  const response = deferred();
  h.setPost(() => response.promise);
  const submit = h.context.submitMaterialWrongOmr();
  assert.equal(h.context.pendingStudentWrites, 1);
  await h.context.openMaterialWrongOmr('material-B');
  const newerDraft = h.context.materialWrongDraft;
  newerDraft.wrong_numbers.add(9);
  response.resolve({ success: true });
  await submit;
  assert.equal(h.context.materialWrongDraft, newerDraft);
  assert.deepEqual(Array.from(newerDraft.wrong_numbers), [9]);
  assert.equal(h.context.currentStudentView, 'material-wrong');
  assert.equal(h.calls.homes, 0);
  assert.equal(h.context.pendingStudentWrites, 0);
  assert.equal(h.calls.posts.length, 1);
  assert.equal(h.calls.posts[0].body.assignment_id, 'material-A');
  assert.equal(h.calls.posts[0].body.student_id, 'student-A');
  assert.deepEqual(Array.from(h.calls.posts[0].body.wrong_numbers), [7]);
});

test('a late material submission cannot clear a replacement student draft', async () => {
  const h = harness();
  h.setGet(() => Promise.resolve(materialResponse('material-A')));
  await h.context.openMaterialWrongOmr('material-A');
  const response = deferred();
  h.setPost(() => response.promise);
  const submit = h.context.submitMaterialWrongOmr();
  h.switchStudent();
  const nextDraft = { assignment_id: 'student-B-material', wrong_numbers: new Set([12]) };
  h.context.materialWrongDraft = nextDraft;
  h.context.materialWrongData = { items: [{ assignment_id: 'student-B-material' }] };
  response.resolve({ success: true });
  await submit;
  assert.equal(h.context.materialWrongDraft, nextDraft);
  assert.equal(h.context.materialWrongData.items[0].assignment_id, 'student-B-material');
  assert.equal(h.calls.homes, 0);
  assert.equal(h.context.pendingStudentWrites, 0);
  assert.deepEqual(h.calls.toasts, []);
});

test('reopening the same OMR or restoring the same clinic preserves unsaved selections', async () => {
  const h = harness();
  await h.context.renderOmrInput('exam-A');
  const omrDraft = h.context.omrDraft;
  omrDraft.wrong_ids = [2, 3];
  h.context.renderHome();
  await h.context.renderOmrInput('exam-A');
  assert.equal(h.context.omrDraft, omrDraft);
  assert.deepEqual(Array.from(h.context.omrDraft.wrong_ids), [2, 3]);
  assert.deepEqual(Array.from(h.context.omrDraft.saved_wrong_ids), [1]);

  h.context.renderWrongClinicReview('clinic-A');
  const clinicDraft = h.context.wrongClinicDraft;
  clinicDraft.wrong_ids = [4, 5];
  h.context.renderHome();
  h.history.state = { apStudentView: 'clinic-review', packetKey: 'clinic-A' };
  await h.context.restoreStudentView({ state: h.history.state });
  assert.equal(h.context.wrongClinicDraft, clinicDraft);
  assert.deepEqual(Array.from(h.context.wrongClinicDraft.wrong_ids), [4, 5]);
  assert.deepEqual(Array.from(h.context.wrongClinicDraft.saved_wrong_ids), [1]);
});

test('history identifies the displayed result and each material assignment', async () => {
  const h = harness();
  h.context.omrDraft = { assignment_id: 'exam-B', wrong_ids: [9] };
  const examA = h.exams.get('exam-A');
  Object.assign(examA, { is_submitted: 1, score: 80 });
  await h.context.renderOmrResult(examA);
  assert.equal(h.history.state.apStudentView, 'omr-result');
  assert.equal(h.history.state.assignmentId, 'exam-A', 'result identity must come from the rendered exam');
  assert.equal(h.context.omrDraft.assignment_id, 'exam-B');
  assert.ok(h.element('app').innerHTML.includes('Exam A'));

  h.setGet(url => Promise.resolve(materialResponse(new URL(url, 'https://fixture/').searchParams.get('assignment_id'))));
  await h.context.openMaterialWrongOmr('material-A');
  await h.context.openMaterialWrongOmr('material-B');
  assert.deepEqual(h.calls.history.filter(call => call.state.apStudentView === 'material-wrong').map(call => call.state.assignmentId), ['material-A', 'material-B']);
  h.history.state = { apStudentView: 'material-wrong', assignmentId: 'material-A' };
  const countBeforeBack = h.calls.history.length;
  await h.context.restoreStudentView({ state: h.history.state });
  assert.equal(h.context.materialWrongDraft.assignment_id, 'material-A');
  assert.equal(h.calls.history.length, countBeforeBack, 'restoring history must not push another entry');
});

test('an async history restoration does not suppress a subsequent real navigation', async () => {
  const h = harness();
  const response = deferred();
  h.context.loadOmrExams = () => response.promise;
  h.history.state = { apStudentView: 'omr-list' };
  const restore = h.context.restoreStudentView({ state: h.history.state });
  assert.equal(h.context.currentStudentView, 'omr-list');
  h.context.renderHome();
  assert.equal(h.history.state.apStudentView, 'home', 'new navigation during the await must be recorded');
  response.resolve();
  await restore;
  assert.equal(h.context.currentStudentView, 'home');
  assert.equal(h.element('app').innerHTML, 'home', 'late list response must not repaint after leaving');
  assert.equal(h.context.studentHistoryRestoring, false);
});

test('PWA update protection follows dirty drafts on home and outstanding writes', () => {
  const h = harness();
  assert.equal(h.context.hasUnfinishedStudentWork(), false);
  const drafts = [
    { field: 'omrDraft', value: { assignment_id: 'exam-A', wrong_ids: [2], saved_wrong_ids: [1] } },
    { field: 'wrongClinicDraft', value: { packet_key: 'clinic-A', wrong_ids: [2], saved_wrong_ids: [1] } },
    { field: 'materialWrongDraft', value: { assignment_id: 'material-A', wrong_numbers: new Set([2]), saved_wrong_numbers: [1], is_no_wrong: 0, saved_is_no_wrong: 0 } }
  ];
  for (const { field, value } of drafts) {
    h.context[field] = value;
    assert.equal(h.context.currentStudentView, 'home');
    assert.equal(h.context.hasUnfinishedStudentWork(), true, `${field} must remain protected away from its form`);
    h.context.reloadStudentPortalWithVersion('new-version');
    assert.equal(h.calls.replacements.length, 0, 'declining update must retain the current document');
    h.context[field] = null;
  }
  assert.equal(h.calls.confirmations.length, drafts.length);
  h.context.pendingStudentWrites = 1;
  assert.equal(h.context.hasUnfinishedStudentWork(), true, 'a write remains protected even after its view changes');
  h.context.pendingStudentWrites = 0;
  assert.equal(h.context.hasUnfinishedStudentWork(), false);
  h.context.reloadStudentPortalWithVersion('new-version');
  assert.equal(h.calls.replacements.length, 1);
});

test('a changed OMR correction on the home screen blocks an update', () => {
  const h = harness();
  h.exams.get('exam-A').is_submitted = 1;
  h.context.omrDraft = {
    assignment_id: 'exam-A', editing: true, wrong_ids: [1], saved_wrong_ids: [1],
    points: { 2: '4' }, savedPoints: JSON.stringify({ 2: '4' }),
  };
  assert.equal(h.context.hasUnfinishedStudentWork(), false, 'opening a correction without changes is clean');
  h.context.omrDraft.points[2] = '3.25';
  assert.equal(h.context.hasUnfinishedStudentWork(), true, 'the previous submission does not save new correction marks');
  h.context.reloadStudentPortalWithVersion('new-version');
  assert.equal(h.calls.replacements.length, 0);
});

test('the actual service worker controller-change handler defers reload for off-screen drafts and pending writes', () => {
  const h = harness();
  const listeners = new Map();
  let reloads = 0;
  let notices = 0;
  h.context.navigator = { serviceWorker: {
    controller: { scriptURL: 'https://student.example/apmath/student/sw.js?v=old' }, addEventListener: (name, callback) => listeners.set(name, callback)
  } };
  h.context.document.addEventListener = () => {};
  h.context.window.setInterval = () => 1;
  h.context.window.location.reload = () => { reloads += 1; };
  h.context.showStudentUpdateNotice = () => { notices += 1; };
  const start = source.indexOf("    if ('serviceWorker' in navigator) {");
  const end = source.indexOf('\n  </script>', start);
  assert.ok(start >= 0 && end > start, 'student service worker event wiring must be available');
  vm.runInContext(source.slice(start, end), h.context, { filename: `${portalPath}:serviceWorker` });
  const controllerChange = listeners.get('controllerchange');
  assert.equal(typeof controllerChange, 'function');

  h.context.pendingStudentWrites = 1;
  controllerChange();
  assert.equal(reloads, 0);
  h.context.pendingStudentWrites = 0;
  h.context.omrDraft = { assignment_id: 'exam-A', wrong_ids: [4], saved_wrong_ids: [] };
  controllerChange();
  assert.equal(h.context.currentStudentView, 'home');
  assert.equal(reloads, 0, 'a retained draft must not be lost merely because home is visible');
  assert.equal(notices, 2);
  h.context.omrDraft = null;
  controllerChange();
  controllerChange();
  assert.equal(reloads, 1, 'a clean session may update, but only one reload is scheduled');
});

test('reentering an OMR with a pending submission cannot send a duplicate or change its answers', async () => {
  const h = harness();
  await h.context.renderOmrInput('exam-A');
  h.context.omrDraft.wrong_ids = [2, 3];
  const response = deferred();
  h.setPost(() => response.promise);
  const firstSubmit = h.context.submitOmr();
  assert.equal(h.calls.posts.length, 1);
  assert.equal(h.context.pendingStudentWrites, 1);
  h.context.renderHome();
  await h.context.renderOmrInput('exam-A');
  h.context.toggleOmrWrong(8);
  assert.deepEqual(Array.from(h.context.omrDraft.wrong_ids), [2, 3], 'the submitted selection stays fixed while its result is pending');
  await h.context.submitOmr();
  assert.equal(h.calls.posts.length, 1, 'reentry must not supersede the first write with a duplicate POST');
  response.resolve({ session: { id: 'session-A', score: 80, wrong_ids: [2, 3] } });
  await firstSubmit;
  assert.equal(h.exams.get('exam-A').is_submitted, 1);
  assert.equal(h.exams.get('exam-A').score, 80);
  assert.equal(h.context.currentStudentView, 'omr-result');
  assert.equal(h.history.state.assignmentId, 'exam-A');
  assert.equal(h.context.pendingStudentWrites, 0);
  assert.equal(h.context.pendingOmrSubmissionIds.size, 0);
  assert.deepEqual(Array.from(h.calls.posts[0].body.wrong_ids), [2, 3]);
});

test('a failed OMR submission after reentry is reported and releases the lock for an explicit retry', async () => {
  const h = harness();
  await h.context.renderOmrInput('exam-A');
  h.context.omrDraft.wrong_ids = [2];
  const response = deferred();
  h.setPost(() => response.promise);
  const submit = h.context.submitOmr();
  h.context.renderHome();
  await h.context.renderOmrInput('exam-A');
  response.reject(new Error('Synthetic connection failure'));
  await submit;
  assert.equal(h.context.currentStudentView, 'omr-input');
  assert.equal(h.exams.get('exam-A').is_submitted, 0);
  assert.deepEqual(Array.from(h.context.omrDraft.wrong_ids), [2]);
  // The student sees the Korean fallback, never the raw English error text (studentErrorMessage).
  assert.ok(h.calls.toasts.includes('OMR 제출에 실패했습니다.'), 'a reentered form still needs the result of its own pending submission');
  assert.equal(h.context.pendingOmrSubmissionIds.size, 0);
  assert.equal(h.context.pendingStudentWrites, 0);
  assert.equal(h.element('omr-submit-btn').disabled, false);
  h.setPost(() => Promise.resolve({ session: { id: 'session-A', score: 90, wrong_ids: [2] } }));
  await h.context.submitOmr();
  assert.equal(h.calls.posts.length, 2);
  assert.equal(h.exams.get('exam-A').is_submitted, 1);
  assert.equal(h.context.currentStudentView, 'omr-result');
});

test('an incomplete legacy OMR receipt keeps the editable draft until a confirmed retry', async () => {
  const h = harness();
  await h.context.renderOmrInput('exam-A');
  const draft = h.context.omrDraft;
  draft.wrong_ids = [2, 3];
  for (const receipt of [null, { session: { id: 'session-A', wrong_ids: [2, 3] } }, { session: { id: 'session-A', score: 80 } }]) {
    h.setPost(async () => receipt);
    await h.context.submitOmr();
    assert.equal(h.context.omrDraft, draft);
    assert.equal(h.context.currentStudentView, 'omr-input');
    assert.equal(h.exams.get('exam-A').is_submitted, 0);
    assert.equal(h.element('omr-submit-btn').disabled, false);
  }
  assert.deepEqual(Array.from(draft.wrong_ids), [2, 3]);
  assert.equal(h.calls.toasts.filter(message => message.includes('제출 결과를 확인하지 못했습니다.')).length, 3);
  h.setPost(async () => ({ session: { id: 'session-A', score: 80, wrong_ids: [2, 3] } }));
  await h.context.submitOmr();
  assert.equal(h.exams.get('exam-A').score, 80);
  assert.equal(h.context.currentStudentView, 'omr-result');
});

test('actual grading form sends typed points and reuses the same mutation on retry', async () => {
  const h = harness();
  vm.runInContext(productionFunction('drawOmrInput'), h.context);
  const exam = h.exams.get('exam-A');
  const expected = { round_no: 2, revision: 5, rubric_v: 1, paper_epoch: 1 };
  const rubric = [
    { order_no: 1, fmt: 'objective', cap_x100: 8000 },
    { order_no: 2, fmt: 'essay', cap_x100: 1200 },
    { order_no: 3, fmt: 'short_answer', cap_x100: 800 }
  ];
  Object.assign(exam, { question_count: 3, grading_mode: 'actual100', wrong_ids: [],
    grading: { ...expected, mode: 'actual100', rubric, items: [] } });
  await h.context.renderOmrInput('exam-A');
  assert.match(h.calls.gets[0].url, /assignment_id=exam-A/);
  assert.equal(h.calls.gets[0].options.cache, 'no-store');
  assert.match(h.element('app').innerHTML, /onclick="toggleOmrWrong\(1\)"/);
  assert.match(h.element('app').innerHTML, /id="omr-points-2"/);
  assert.match(h.element('app').innerHTML, /id="omr-points-3"/);
  h.context.toggleOmrWrong(1);
  h.context.setOmrPoints(2, '3.25');
  h.setPost(async () => { throw new TypeError('connection lost'); });
  await h.context.submitOmr();
  const draft = h.context.omrDraft;
  h.setPost(async () => ({ revision: 6, session: { id: 'ex-managed' } }));
  await h.context.submitOmr();
  assert.equal(h.context.omrDraft, draft);
  assert.equal(h.context.currentStudentView, 'omr-input');
  assert.equal(exam.is_submitted, 0);
  assert.ok(h.calls.toasts.some(message => message.includes('제출 결과를 확인하지 못했습니다.')));
  h.setPost(async () => ({
    revision: 6,
    session: { id: 'ex-managed', score: null, wrong_ids: [1, 2] },
    current: { ...expected, revision: 6, state: 'submitted', sid: 'ex-managed', missing_count: 1, earned_x100: 325 }
  }));
  await h.context.submitOmr();
  const body = JSON.parse(JSON.stringify(h.calls.posts[0].body));
  assert.deepEqual(body.expected, expected);
  assert.deepEqual(body.items, [{ order_no: 1, correct: false }, { order_no: 2, points_x100: 325 }, { order_no: 3, points_x100: null }]);
  assert.equal(Object.hasOwn(body, 'wrong_ids'), false);
  assert.deepEqual(JSON.parse(JSON.stringify(h.calls.posts[1].body)), body);
  assert.deepEqual(JSON.parse(JSON.stringify(h.calls.posts[2].body)), body);
  assert.match(h.element('app').innerHTML, /3\.25<small>점/);
  assert.match(h.element('app').innerHTML, /서술형 1문항 미입력\(잠정\)/);
  assert.equal(h.context.hasUnfinishedStudentWork(), false, 'a confirmed score clears the saved draft');
});
