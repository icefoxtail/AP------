const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const review = require('../apmath/student/archive-review-output.js');
const contract = require('../archive/archive2-output-contract.js');
const output = require('../archive/archive2-output.js');
const { assertLoads } = require('./helpers/html-asset-refs.cjs');
const base = 'https://archive.test/apmath/student/index.html';
const payload = {
  questions: [{ id: 1, questionUid: 'q-old', content: 'issued question', answer: '2', solution: 'issued solution', image: 'data:image/png;base64,AAAA' }],
  meta: { sourceKind: 'archive2-original', qpp: 8, questionUids: ['q-old'], sourceArchiveFile: 'original/sample.js', printHeaderOptions: { title: 'issued title' } },
};
for (const file of ['original/sample.js', 'MIXED:saved-paper', 'MIXED:legacy']) {
  for (const mode of ['exam', 'sol', 'ans']) test(`${file} ${mode} opens the issued snapshot through the strict consumer contract`, async () => {
    const exam = { assignment_id: 'old-assignment', archive_file: file, question_count: 1, mixed_payload_json: JSON.stringify(payload), is_review_only: true };
    const before = JSON.stringify(exam);
    let envelope;
    const url = new URL(await review.prepare(exam, mode, {
      ...output,
      async publishOutputEnvelope(input) { envelope = await contract.createOutputEnvelope(input); return envelope; },
    }, base));
    await contract.validateOutputEnvelope(envelope, {
      outputRequestId: url.searchParams.get('outputRequestId'), ownerId: url.searchParams.get('outputOwnerId'), mode,
    });
    assert.equal(url.searchParams.get('archive2OutputContract'), contract.CONTRACT_VERSION);
    assert.equal(url.searchParams.get('assignmentId'), 'old-assignment');
    assert.equal(url.searchParams.get('qpp'), '8');
    assert.equal(url.searchParams.get('studentReview'), '1');
    assert.equal(url.searchParams.get('submitQr'), '0');
    assert.equal(url.searchParams.get('solQr'), '0');
    assert.equal(url.searchParams.has('originalSnapshot'), false);
    assert.equal(url.searchParams.has('key'), false);
    assert.equal(url.searchParams.has('data'), false);
    assert.deepEqual(envelope.questions, payload.questions);
    assert.deepEqual(envelope.meta, payload.meta);
    assert.equal(envelope.sourceKind, 'assignment');
    assert.equal(JSON.stringify(exam), before);
  });
}
test('student reopens compact calculation assignments using the saved page size and renderer', async () => {
  const transport = {
    ...output,
    async publishOutputEnvelope(input) { return contract.createOutputEnvelope(input); },
  };
  for (const qpp of [16, 32]) {
    const exam = { assignment_id:'compact-assignment', archive_file:'MIXED:compact', question_count:1 };
    exam.mixed_payload_json = JSON.stringify({...payload, meta:{...payload.meta, sourceKind:'calculation-practice-v1', qpp}});
    const url = new URL(await review.prepare(exam, 'exam', transport, base));
    assert.equal(url.pathname, '/archive/calculation/calculation-print.html');
    assert.equal(url.searchParams.get('qpp'), String(qpp));
    exam.mixed_payload_json = JSON.stringify({...payload, meta:{...payload.meta, qpp}});
    await assert.rejects(review.prepare(exam, 'exam', transport, base), /출력 설정/);
  }
});
test('student return context keeps the exact portal list and assignment but drops unrelated query secrets', async () => {
  const baseWithContext = 'https://archive.test/apmath/student/index.html?teacher_preview=1&student_id=student-a&assignment_id=assignment-exact&omr=1&access_token=do-not-copy&other=discard#omr-panel-all';
  const exam = { assignment_id: 'assignment-exact', archive_file: 'original/sample.js', question_count: 1, mixed_payload_json: JSON.stringify(payload) };
  const url = new URL(await review.prepare(exam, 'sol', {
    ...output,
    async publishOutputEnvelope(input) { return contract.createOutputEnvelope(input); },
  }, baseWithContext));
  const returnTo = new URL(url.searchParams.get('studentReturnTo'), url.origin);
  assert.equal(returnTo.pathname, '/apmath/student/index.html');
  assert.equal(returnTo.searchParams.get('teacher_preview'), '1');
  assert.equal(returnTo.searchParams.get('student_id'), 'student-a');
  assert.equal(returnTo.searchParams.get('assignment_id'), 'assignment-exact');
  assert.equal(returnTo.searchParams.get('omr'), '1');
  assert.equal(returnTo.searchParams.has('access_token'), false);
  assert.equal(returnTo.searchParams.has('other'), false);
  assert.equal(returnTo.hash, '#omr-panel-all');
});
test('only snapshot-less legacy originals retain the existing source route', async () => {
  assert.equal(await review.prepare({ archive_file: 'original/legacy.js' }, 'sol', {}, base), null);
  for (const mixed_payload_json of ['{bad', JSON.stringify({questions:[],meta:{}})]) {
    await assert.rejects(review.prepare({ assignment_id: 'a', archive_file: 'original/x.js', mixed_payload_json }, 'sol', {}, base));
  }
  await assert.rejects(review.prepare({ archive_file: 'MIXED:old' }, 'ans', {}, base));
});
test('storage failure and inconsistent count do not fall back to the current source', async () => {
  const exam = { assignment_id: 'a', archive_file: 'original/x.js', question_count: 2, mixed_payload_json: JSON.stringify(payload) };
  await assert.rejects(review.prepare(exam, 'sol', output, base), /문항 수/);
  exam.question_count = 1;
  await assert.rejects(review.prepare(exam, 'sol', { publishOutputEnvelope: async () => { throw new Error('quota'); } }, base), /quota/);
});
test('the click reserves its popup before async publication and closes it on failure', async () => {
  const html = fs.readFileSync(require.resolve('../apmath/student/index.html'), 'utf8');
  const handler = html.slice(html.indexOf('    async function openOmrReview('), html.indexOf('    function renderOmrReviewActions('))
    + html.slice(html.indexOf('    function studentErrorMessage('), html.indexOf('    async function apiPost('));
  const calls = [];
  const popup = { opener: {}, location: {}, close: () => calls.push('close') };
  const ctx = {
    findOmrExam: () => ({}), isOmrReviewAvailable: () => true,
    buildOmrReviewUrl: () => { throw new Error('unexpected legacy fallback'); },
    toast: message => calls.push(message),
    window: { location: { href: base }, open: () => { calls.push('open'); return popup; },
      Archive2Output: output, StudentArchiveReviewOutput: { prepare: async () => { calls.push('publish'); return 'https://archive.test/frozen'; } } },
  };
  vm.runInNewContext(handler, ctx);
  await ctx.openOmrReview('a', 'sol');
  assert.deepEqual(calls, ['open', 'publish']);
  assert.equal(popup.opener, null);
  assert.equal(popup.location.href, 'https://archive.test/frozen');
  ctx.window.StudentArchiveReviewOutput.prepare = async () => { throw new Error('storage unavailable'); };
  await ctx.openOmrReview('a', 'ans');
  // A raw English error is not shown to the student; the Korean guidance is (studentErrorMessage).
  assert.deepEqual(calls.slice(-3), ['open', 'close', '출력을 준비하지 못했습니다. 시험지 목록에서 다시 열어 주세요.']);
});

test('teacher preview assignment links show only the exact student Assignment', () => {
  const html = fs.readFileSync(require.resolve('../apmath/student/index.html'), 'utf8');
  assert.match(html, /previewParams\.get\('assignment_id'\)/);
  assert.match(html, /getVisibleOmrExams\(\)/);
  assert.match(html, /data-assignment-id="\$\{escapeHtml\(String\(exam\.assignment_id/);
  const start = html.indexOf('    function getVisibleOmrExams() {');
  const end = html.indexOf('    const STUDENT_PORTAL_RECENT_EXAM_DAYS', start);
  assert.ok(start >= 0 && end > start, 'exact Assignment projection helper exists');
  const context = {
    exactOmrAssignmentId: 'assignment-exact-b',
    getOmrExams: () => [
      { assignment_id: 'assignment-a' },
      { assignment_id: 'assignment-exact-b' },
      { assignment_id: 'assignment-c' },
    ],
  };
  vm.runInNewContext(html.slice(start, end), context);
  assert.deepEqual(Array.from(context.getVisibleOmrExams(), row => row.assignment_id), ['assignment-exact-b']);
  context.getOmrExams = () => [];
  assert.deepEqual(Array.from(context.getVisibleOmrExams()), [], 'a missing exact receipt does not fall back to all assignments');
});
test('student exact deep links call the Assignment-scoped endpoint while ordinary lists remain bounded', async () => {
  const html = fs.readFileSync(require.resolve('../apmath/student/index.html'), 'utf8');
  const start = html.indexOf('    async function loadOmrExams(force = false) {');
  const end = html.indexOf('    function getOmrExams()', start);
  assert.ok(start >= 0 && end > start);
  // loadOmrExams now starts its request through the portal's real request guard, so run that guard too.
  const guardStart = html.indexOf('    function beginStudentRequest(resource) {');
  const guardEnd = html.indexOf('    function enterStudentView(', guardStart);
  assert.ok(guardStart >= 0 && guardEnd > guardStart);
  const guard = html.slice(guardStart, guardEnd);
  async function requestFor(exactOmrAssignmentId) {
    const calls = [];
    const context = {
      URLSearchParams,
      exactOmrAssignmentId,
      studentRequestGeneration: 0,
      studentRequestSequences: Object.create(null),
      isTeacherPreview: false,
      readTeacherPreviewToken: () => '',
      omrData: null,
      omrLoadedAssignmentId: null,
      omrIndex: null,
      session: { student_id: 'student-a', student_token: 'student-token' },
      hasPortalReadAccess: () => true,
      apiGet: async (url, token) => { calls.push({ url, token }); return { exams: [] }; },
    };
    vm.runInNewContext(guard + html.slice(start, end), context);
    await context.loadOmrExams();
    return calls[0];
  }
  const exact = await requestFor('assignment-old');
  const exactUrl = new URL(exact.url, base);
  assert.equal(exactUrl.searchParams.get('student_id'), 'student-a');
  assert.equal(exactUrl.searchParams.get('assignment_id'), 'assignment-old');
  assert.equal(exact.token, 'student-token');
  const list = await requestFor('');
  const listUrl = new URL(list.url, base);
  assert.equal(listUrl.searchParams.get('student_id'), 'student-a');
  assert.equal(listUrl.searchParams.has('assignment_id'), false);
  const worker = fs.readFileSync(require.resolve('../apmath/worker-backup/worker/routes/student-portal.js'), 'utf8');
  assert.match(worker, /const STUDENT_EXAM_LIST_LIMIT = 150;/);
  assert.match(worker, /loadStudentClassExamAssignments\(\s*env,\s*verified\.student\.id,\s*STUDENT_EXAM_LIST_LIMIT,\s*exactAssignmentId,\s*allowedClassIds,/);
  assert.ok(worker.includes("exactAssignmentId ? 'AND cea.id = ?' : ''"));
  assert.ok(worker.includes("exactAssignmentId ? 'LIMIT 1' : notebook ? 'LIMIT ? OFFSET ?' : 'LIMIT ?'"));
});

test('student app, manifest, service worker, and version endpoint advance together', () => {
  const html = fs.readFileSync(require.resolve('../apmath/student/index.html'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(require.resolve('../apmath/student/manifest.json'), 'utf8'));
  const version = JSON.parse(fs.readFileSync(require.resolve('../apmath/student/student-version.json'), 'utf8'));
  const sw = fs.readFileSync(require.resolve('../apmath/student/sw.js'), 'utf8');
  const appVersion = html.match(/const STUDENT_APP_VERSION = '([^']+)'/)?.[1];
  const swVersion = sw.match(/const STUDENT_SW_VERSION = '([^']+)'/)?.[1];
  // The version moves on every portal release, so check that the places the release rule in index.html lists
  // (app, student-version.json, manifest, sw.js, static ?v=) agree, not a fixed value.
  const parts = v => String(v).match(/^(\d{4})\.(\d{2})\.(\d{2})\.(\d+)$/)?.slice(1).map(Number);
  assert.ok(parts(appVersion), `STUDENT_APP_VERSION must look like YYYY.MM.DD.N, got ${appVersion}`);
  // The assignment-scoped output envelope shipped in 2026.10.03.3; a release older than that would lose it.
  const floor = parts('2026.10.03.3');
  const cmp = parts(appVersion).reduce((d, n, i) => d || n - floor[i], 0);
  assert.ok(cmp >= 0, `student portal version ${appVersion} must not go back before 2026.10.03.3`);
  assert.equal(manifest.version, appVersion);
  assert.equal(version.version, appVersion);
  assert.equal(swVersion, appVersion);
  assert.match(sw, /const CACHE_NAME = `[^`]*\$\{STUDENT_SW_VERSION\}`/, 'cache name must follow the sw version');
  const staticVersions = [...html.matchAll(/\?v=(\d{4}\.\d{2}\.\d{2}\.\d+)/g)].map(m => m[1]);
  assert.ok(staticVersions.length > 0, 'index.html static resources carry a ?v= release version');
  assert.deepEqual([...new Set(staticVersions)], [appVersion], 'every ?v= release version in index.html equals STUDENT_APP_VERSION');
  assertLoads(html, 'archive2-output.js', 'html');
});
