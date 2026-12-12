const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
// 시험지 열기 주소 만들기는 공용 코드(assessment-pack-core.js)로 옮겨졌다(보관함과 빠른 평가가 같이 쓴다).
const assessment = fs.readFileSync(path.join(root, 'archive', 'assessment', 'assessment-mvp.html'), 'utf8') +
  fs.readFileSync(path.join(root, 'archive', 'assessment', 'assessment-pack-core.js'), 'utf8');
const mixedEngine = fs.readFileSync(path.join(root, 'archive', 'mixed_engine.html'), 'utf8');
const examsRoute = fs.readFileSync(path.join(root, 'apmath', 'worker-backup', 'worker', 'routes', 'exams.js'), 'utf8');
// 시험 묶기·정체성 판정은 통합 작업 화면의 자료 계산(ws-exam-data.js)으로 옮겨졌다(계산식은 그대로).
const qrOmr = fs.readFileSync(path.join(root, 'apmath', 'js', 'qr-omr.js'), 'utf8');
const migration = fs.readFileSync(path.join(root, 'apmath', 'worker-backup', 'worker', 'migrations', '20260616_class_exam_assignment_identity.sql'), 'utf8');

assert(
  assessment.includes("url.searchParams.set('assignmentRegistered', '1')") &&
    assessment.includes('options.assignmentRegistered || options.preRegistered') &&
    assessment.includes('assignmentRegistered: true') &&
    assessment.includes('preRegistered: true'),
  'assessment mixed handoff should mark pre-registered assignments and skip representative re-registration'
);

assert(
  mixedEngine.includes('function isAssignmentPreRegistered') &&
    mixedEngine.includes("params.get('assignmentRegistered') === '1'") &&
    mixedEngine.includes('if (isAssignmentPreRegistered()) return;'),
  'mixed engine should not re-register class_exam_assignments when assessment already registered them'
);

assert(
  examsRoute.includes('function buildAssignmentIdentityKey') &&
    examsRoute.includes('PACK||${packId}||${packHash}') &&
    examsRoute.includes('AND archive_file IN (${markers})') &&
    examsRoute.includes('AND pack_id = ?') &&
    examsRoute.includes("AND TRIM(COALESCE(archive_file, '')) = ''"),
  'class exam assignment route should use archive identity first and pack/manual fallbacks'
);

assert(
  examsRoute.includes('async function findExistingExamSessionByIdentity') &&
    examsRoute.includes('AND exam_date = ?') &&
    examsRoute.includes('AND archive_file IN (${markers})') &&
    examsRoute.includes('const archiveFile = normalizeAssignmentArchiveFile(d.archive_file || \'\');'),
  'OMR session saves should resolve existing sessions by archive-backed identity'
);

// Execute the data layer: independent assignments and ambiguous old records must not be merged.
{
  const state = { db: { students: ['s1','s2','s3'].map(id => ({ id, status: '재원' })),
    class_students: ['s1','s2','s3'].map(student_id => ({ class_id: 'c', student_id })) } };
  const ctx = vm.createContext({ state,
    normalizeClassroomArchiveFile: value => String(value || '').replace(/^exams\//, ''),
    makeExamListKey: (title, date, archive) => JSON.stringify([title, date, archive]),
    getClassroomExamDisplayTitle: row => row.displayTitle || row.title || row.exam_title || '' });
  vm.runInContext(fs.readFileSync(path.join(root, 'apmath/js/ws-exam-data.js'), 'utf8'), ctx);
  const base = { class_id:'c', exam_title:'시험', exam_date:'2026-01-02', archive_file:'test.js', question_count:10 };
  const a = { ...base, id:'A' }, b = { ...base, id:'B' };
  const sa = { ...base, id:'SA', student_id:'s1', assignment_id:'A' };
  const sb = { ...base, id:'SB', student_id:'s2', assignment_id:'B' };
  const old = { ...base, id:'OLD', student_id:'s3' };
  for (const assignments of [[a,b], [b,a]]) {
    const source = ctx.wsExamBuildSource('c', { assignments, sessions:[sa,sb,old] });
    const exams = ctx.wsExamBuildExams(source);
    for (const [id, sessionId] of [['A','SA'], ['B','SB']]) {
      const exam = exams.find(e => e.assignment?.id === id);
      assert.ok(exam, `missing assignment ${id}`);
      assert.deepStrictEqual(Array.from(exam.sessions, s => s.id), [sessionId]);
      assert.deepStrictEqual(Array.from(ctx.wsExamBuildDetail(source, exam).sessions, s => s.id), [sessionId]);
    }
    const unresolved = exams.find(e => !e.assignment && e.sessions.some(s => s.id === 'OLD'));
    assert.ok(unresolved, 'ambiguous old record must remain visible, not assigned to A or B');
    assert.deepStrictEqual(Array.from(ctx.wsExamBuildDetail(source, unresolved).sessions, s => s.id), ['OLD']);
  }
  const only = ctx.wsExamBuildSource('c', { assignments:[a], sessions:[old] });
  const exam = ctx.wsExamBuildExams(only).find(e => e.assignment?.id === 'A');
  assert.ok(exam);
  assert.deepStrictEqual(Array.from(exam.sessions, s => s.id), ['OLD']);
  assert.deepStrictEqual(Array.from(ctx.wsExamBuildDetail(only, exam).sessions, s => s.id), ['OLD']);
  // A legacy session without a file resolves only to a unique matching assignment.
  const noFile = { ...old, archive_file: '' };
  const merged = ctx.wsExamBuildExams(ctx.wsExamBuildSource('c', { assignments:[a], sessions:[noFile] }));
  assert.strictEqual(merged.length, 1);
  assert.strictEqual(merged[0].assignment.id, 'A');
  assert.strictEqual(merged[0].archiveFile, a.archive_file);
  assert.deepStrictEqual(Array.from(merged[0].sessions, s => s.id), ['OLD']);
  assert.strictEqual(ctx.wsExamAssignmentForSession([a], { ...old, archive_file:'exams/test.js' }), a);
  assert.strictEqual(ctx.wsExamAssignmentForSession([a], { ...old, archive_file:'other.js' }), null);

  // OMR now selects assignment IDs. A manual assignment with its own ID is not a duplicate.
  const ui = { classId:'c', assignmentId:'A', classAssignments:[
    a, { ...a, id:'MANUAL', archive_file:'' }, { ...a, id:'', archive_file:'' },
    { ...a, id:'OTHER', class_id:'other' }, { ...a, id:'CANCELLED', cancelled_at:'2026-01-03' },
    { ...a, id:'SUPERSEDED', replacement_assignment_id:'A' }
  ] };
  const history = qrOmr.slice(qrOmr.indexOf('function getOmrHistoricalExamList('), qrOmr.indexOf('function clearOmrBulkExam('));
  const options = vm.runInNewContext(history + '\nbuildOmrHistoryOptions()', {
    ensureOmrInputState: () => ui, getOmrExamDisplayTitle: row => row.exam_title, omrEscape: String
  });
  assert.deepStrictEqual(Array.from(options.matchAll(/<option value="([^"]*)"/g), m => m[1]), ['', 'A', 'MANUAL']);
  assert.match(options, /value="A" selected/);
}

assert(
  migration.includes('uq_class_exam_assignments_archive_identity') &&
    migration.includes('uq_class_exam_assignments_manual_identity') &&
    migration.includes('PARTITION BY class_id, exam_date, archive_file') &&
    migration.includes('PARTITION BY class_id, exam_title, exam_date'),
  'D1 migration should clean existing duplicate assignments and add canonical identity indexes'
);

console.log('apmath exam assignment identity checks passed');
