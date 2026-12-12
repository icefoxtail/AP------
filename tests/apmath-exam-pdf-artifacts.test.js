const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const { assertLoads } = require('./helpers/html-asset-refs.cjs');

const root = path.resolve(__dirname, '..');
const read = (...parts) => fs.readFileSync(path.join(root, ...parts), 'utf8');

const migration = read('apmath', 'worker-backup', 'worker', 'migrations', '20260827_class_exam_assignment_pdfs.sql');
const config = read('apmath', 'worker-backup', 'worker', 'wrangler.jsonc');
const pdfRoute = read('apmath', 'worker-backup', 'worker', 'routes', 'exam-pdf.js');
const pdfReadiness = read('archive', 'archive2-pdf-readiness.js');
const mixedEngine = read('archive', 'mixed_engine.html');
const screenEngine = read('archive', 'engine.html');
const examsRoute = read('apmath', 'worker-backup', 'worker', 'routes', 'exams.js');
const studentRoute = read('apmath', 'worker-backup', 'worker', 'routes', 'student-portal.js');
const studentPortal = read('apmath', 'student', 'index.html');
// 시험 상세(출제본 PDF 버튼)는 원내평가·OMR 통합 작업 화면(ws-exam-workspace.js)이 그린다.
const classroomPlanner = read('apmath', 'js', 'classroom-planner.js') + read('apmath', 'js', 'ws-exam-workspace.js');
const archiveIndex = read('archive', 'index.html');
const assessment = read('archive', 'assessment', 'assessment-mvp.html');

for (const column of [
  'pdf_status', 'pdf_object_key', 'pdf_content_hash', 'pdf_qpp',
  'pdf_byte_size', 'pdf_page_count', 'pdf_generated_at', 'pdf_error'
]) {
  assert.ok(migration.includes(`ADD COLUMN ${column}`), `migration should add ${column}`);
}

assert.ok(config.includes('"binding": "BROWSER"'), 'Worker should bind Browser Rendering');
assert.ok(config.includes('"binding": "EXAM_PDF_BUCKET"'), 'Worker should bind the private exam PDF bucket');
assert.ok(pdfRoute.includes("import puppeteer from '@cloudflare/puppeteer'"), 'PDF route should use the Browser binding');
assert.ok(pdfRoute.includes("import outputContract from '../../../../archive/archive2-output-contract.js'"), 'PDF route should use the canonical output contract');
assert.ok(pdfRoute.includes('createOutputEnvelope'), 'PDF producer should build an envelope from server assignment snapshot');
assert.ok(pdfRoute.includes('validateOutputEnvelope'), 'PDF producer should verify the envelope contract and hash');
assert.ok(!pdfRoute.includes('archive2_output_hash: outputEnvelope?.payloadHash'), 'temporary envelope hash must not invalidate the immutable snapshot PDF cache key');
assert.ok(pdfRoute.includes('window.__AP_OUTPUT_ENVELOPE__ = envelope'), 'Worker should inject one envelope before page scripts run');
assert.ok(!pdfRoute.includes('localStorage.setItem(`mixedQuestions_'), 'PDF must not write split browser question data');
assert.ok(!pdfRoute.includes('localStorage.setItem(`mixedMeta_'), 'PDF must not write split browser metadata');
assert.ok(!pdfRoute.includes('indexedDB'), 'Worker must not use browser IndexedDB as an authority');
assert.ok(pdfRoute.includes('window.__AP_RENDER_READY__'), 'PDF generation should wait for archive rendering');
assert.ok(pdfRoute.includes('window.__AP_OUTPUT_RENDER_READY__'), 'PDF generation should verify the requested envelope rendered');
assert.ok(pdfRoute.includes('Archive2PdfReadiness.assertReady'), 'Worker must use the shared browser/PDF readiness gate');
assert.ok(pdfReadiness.includes('image.naturalWidth <= 0'), 'required image failures should block PDF sealing');
assert.ok(pdfReadiness.includes('image.decode()'), 'required images must decode before PDF sealing');
assert.ok(pdfReadiness.includes('layout overflow detected'), 'layout overflow should block PDF sealing');
assertLoads(mixedEngine, 'archive2-pdf-readiness.js', 'mixed engine (shared readiness gate)');
assertLoads(screenEngine, 'archive2-pdf-readiness.js', 'screen engine (shared readiness gate)');
assertLoads(mixedEngine, 'exam-render-executor.js', 'mixed engine (shared slot renderer)');
assertLoads(screenEngine, 'exam-render-executor.js', 'screen engine (shared slot renderer)');
assert.ok(pdfRoute.includes('env.EXAM_PDF_BUCKET.put'), 'generated PDF should be saved to R2');
assert.ok(pdfRoute.includes('env.EXAM_PDF_BUCKET.get'), 'downloads should stream the saved R2 object');
assert.ok(pdfRoute.includes("url.searchParams.set('class'"), 'rendered PDFs should preserve class QR identity');

assert.ok(examsRoute.includes("path[3] === 'pdf'"), 'teachers should have an assignment PDF endpoint');
assert.ok(examsRoute.includes('await canAccessClass(currentTeacher, assignment.class_id, env)'), 'teacher downloads should enforce class access');
assert.ok(examsRoute.includes('await canAccessClass(currentTeacher, d.class_id, env)'), 'issuing an exam should enforce class access');
assert.ok(examsRoute.includes('assignment = await ensureAssignmentPdf(env, assignment)'), 'issuing an archive exam should generate its PDF');
assert.ok(examsRoute.includes("assignment?.pdf_status !== 'ready'"), 'failed PDF generation should fail the issuing request');
assert.ok(examsRoute.includes('[1, 2, 4, 6, 8]'), 'issuing should preserve QPP 8');
const normalizePdfQpp = vm.runInNewContext(
  '(' + pdfRoute.match(/function normalizePdfQpp\([^)]*\) \{[\s\S]*?\n\}/)[0] + ')',
  { outputContract: require('../archive/archive2-output-contract.js') }
);
for (const qpp of [1, 2, 4, 6, 8]) assert.equal(normalizePdfQpp(String(qpp)), qpp);
for (const qpp of [16, 32]) {
  assert.equal(normalizePdfQpp(qpp), 4);
  assert.equal(normalizePdfQpp(qpp, 'calculation-practice-v1'), qpp);
}
assert.ok(pdfRoute.includes('normalizePdfQpp(assignment?.pdf_qpp, mixedPayload?.meta?.sourceKind)'));
assert.ok(studentRoute.includes("id === 'exam-pdf'"), 'students should have a PDF download endpoint');
assert.ok(studentRoute.includes('class_exam_assignment_recipients'), 'student PDF access should require assignment membership');
assert.ok(studentRoute.includes('class_exam_assignment_exclusions'), 'excluded students should not receive the PDF');

assert.ok(studentPortal.includes('PDF 다운로드'), 'student portal should show direct PDF download');
assert.ok(classroomPlanner.includes('출제본 PDF'), 'teacher exam detail should show the issued PDF');
assert.ok(classroomPlanner.includes('PDF 다시 생성'), 'teacher exam detail should support retry after a failed render');
assert.ok(archiveIndex.includes('pdf_qpp:'), 'archive assignment should persist the selected QPP');
assert.ok(assessment.includes('pdf_qpp:'), 'mixer assignment should persist the selected QPP');
assert.ok(assessment.includes('출제본 PDF를 준비하는 중입니다.'), 'mixer class issuing should show PDF progress');

function studentFunction(name) {
  const start = studentPortal.search(new RegExp(`^    (?:async )?function ${name}\\(`, 'm'));
  assert.notEqual(start, -1, `student renderer function not found: ${name}`);
  const end = studentPortal.indexOf('\n    }', start);
  assert.notEqual(end, -1, `student renderer function end not found: ${name}`);
  const declaration = studentPortal.slice(start, end + '\n    }'.length);
  new vm.Script(declaration, { filename: `student/index.html:${name}` });
  return declaration;
}

function renderStudentScreensWithExam(overrides = {}) {
  const exam = {
    assignment_id: 'student-pdf-assignment',
    exam_title: 'Issued paper',
    question_count: 20,
    is_submitted: 0,
    archive_file: 'exams/synthetic-source.js',
    pdf_status: 'ready',
    ...overrides
  };
  const context = vm.createContext({
    URL, URLSearchParams,
    isTeacherPreview: false,
    teacherPreviewStudentId: '', omrListFilter: 'all',
    homeData: { student: { grade: '중2' } }, session: {},
    window: { location: { href: 'https://student.example/apmath/student/' } },
    getStudentPortalAssignments: () => [exam],
    splitAssignments: () => ({ missing: [], done: [] })
  });
  vm.runInContext([
    'escapeHtml', 'studentExamTitle', 'getStudentPortalRecordedSubmission', 'buildOmrReviewUrl',
    'isOmrReviewAvailable', 'isLegacyMixedOmrReview', 'renderOmrReviewActions',
    'studentExamTitle', 'renderOmrPdfAction', 'renderSimilarEntry', 'normalizeOmrWrongIds', 'getSelfStudyWrongCount', 'canOfferSelfStudySimilar', 'selfStudyProgressText', 'renderSelfStudyWrongButton', 'renderSelfStudySimilarButton', 'renderSelfStudyActions',
    'renderOmrExamCard', 'renderOmrHomeSection',
    'isStudentPortalSelfStudy', 'groupStudentPortalExams', 'geometryLabHref', 'renderGeometryLabEntry',
    'renderStudentQuickActions', 'renderOmrExamBrowser'
  ].map(studentFunction).join('\n'), context);
  return {
    home: context.renderStudentQuickActions() + context.renderOmrHomeSection(),
    exams: context.renderOmrExamBrowser([exam])
  };
}

test('the home exam entrance leads to the full list with each ready PDF download', () => {
  for (const readiness of [{ pdf_status: 'ready' }, { pdf_status: 'pending', pdf_ready: true }]) {
    const { home, exams: html } = renderStudentScreensWithExam(readiness);
    assert.match(home, /data-portal-feature="exams" onclick="renderOmrExams\(\)"/, 'the first-level home control opens the actual exam list');
    assert.match(html, /data-assignment-id="student-pdf-assignment"/, 'the full list contains the issued assignment');
    const download = html.match(/<button\b[^>]*onclick="downloadExamPdf\('student-pdf-assignment'\)"[^>]*>/);
    assert.ok(download, 'a server-ready artifact must have its assignment-specific download action in the full exam list');
    assert.ok(!/\bdisabled\b/.test(download[0]), 'a ready PDF download must be enabled');
    assert.ok(html.includes("renderOmrInput('student-pdf-assignment')"), 'a normal unsubmitted assignment retains its OMR action');
  }
});

test('the full student exam list keeps review-only assignments read-only even when a PDF is ready', () => {
  const { exams: html } = renderStudentScreensWithExam({ is_review_only: true, pdf_ready: true });
  assert.ok(!html.includes('downloadExamPdf('), 'review-only assignments must retain the existing PDF restriction');
  assert.ok(!html.includes('renderOmrInput('), 'review-only assignments must not expose OMR input');
  assert.ok(html.includes("openOmrReview('student-pdf-assignment', 'exam')"), 'the existing read-only paper viewer remains available');
});

test('the full student exam list cannot offer a download before the PDF artifact is ready', () => {
  for (const pdf_status of ['pending', 'generating', 'failed']) {
    const { exams: html } = renderStudentScreensWithExam({ pdf_status });
    assert.ok(!html.includes('downloadExamPdf('), `${pdf_status} artifacts must not produce a download action`);
    if (pdf_status !== 'pending') {
      assert.match(html, /<button\b[^>]*disabled[^>]*>PDF [^<]+<\/button>/, `${pdf_status} PDF status must remain non-interactive`);
    }
  }
});

test('PDF cache identity stays stable across temporary output envelope requests', async () => {
  const { buildPdfIdentity } = await import('../apmath/worker-backup/worker/routes/exam-pdf.js');
  const assignment = {
    id: 'assignment-cache-identity',
    class_id: 'class-cache-identity',
    exam_title: '동일한 고정 시험지',
    archive_file: 'MIXED:immutable-snapshot-1',
    pdf_qpp: 4,
    question_count: 1,
    mixed_payload_json: JSON.stringify({
      questions: [{ questionUid: 'question-cache-identity', question: '1 + 1 = ?' }],
      meta: { questionUids: ['question-cache-identity'], qpp: 4 }
    })
  };

  const first = await buildPdfIdentity(assignment);
  const second = await buildPdfIdentity(assignment);

  assert.notEqual(first.outputEnvelope.outputRequestId, second.outputEnvelope.outputRequestId);
  assert.notEqual(first.outputEnvelope.payloadHash, second.outputEnvelope.payloadHash);
  assert.equal(first.hash, second.hash, 'temporary envelope IDs and timestamps must not bust immutable PDF cache identity');
  assert.equal(first.objectKey, second.objectKey);
});

console.log('apmath exam PDF artifact checks passed');
