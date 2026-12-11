const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'apmath/worker-backup/worker/routes/student-portal.js'), 'utf8');
const studentPortal = fs.readFileSync(path.join(root, 'apmath/student/index.html'), 'utf8');

assert(
  source.includes('async function loadStudentClassExamAssignments') &&
    source.includes('FROM class_exam_assignments cea') &&
    source.includes('JOIN class_exam_assignment_recipients ar ON ar.assignment_id = cea.id') &&
    source.includes('ORDER BY exam_date DESC'),
  'student portal should load every issued assignment from the frozen recipient roster'
);

assert(
    source.includes('function buildAssignmentDedupeKey') &&
    source.includes('function dedupeClassExamAssignments') &&
    source.includes('return `ASSIGNMENT|${assignmentId}`') &&
    source.includes('dedupeClassExamAssignments(scopedAssignmentRows, sessionByAssignment).map'),
  'student portal should preserve each issued assignment by assignment_id without collapsing same-day reissues'
);

const examsRoute = source.slice(source.indexOf("if (method === 'GET' && id === 'exams')"));
assert.match(source, /const STUDENT_EXAM_LIST_LIMIT = 150;/);
assert.match(examsRoute, /const studentToken = pickStudentPortalToken\(url, request\);[\s\S]*verifyStudentPortalReadAccess\(env, teacher, studentId, studentToken\)/,
  'the historical OMR route verifies the student token');
assert.match(examsRoute, /loadStudentClassExamAssignments\(\s*env,\s*verified\.student\.id,\s*STUDENT_EXAM_LIST_LIMIT,/,
  'the historical OMR route uses the full list limit with the verified identity');

const legacySubmit = source.slice(source.indexOf("if (method !== 'POST' || id !== 'omr-submit')"));
assert.match(legacySubmit, /legacyOmrReceipt[\s\S]*INSERT INTO exam_sessions[\s\S]*INSERT INTO wrong_answers[\s\S]*saveAssessmentResultItems[\s\S]*env\.DB\.batch\(statements\)/,
  'a legacy submission checks for an existing receipt before saving the exam and all results together');
assert.match(legacySubmit, /NOT EXISTS \(SELECT 1 FROM exam_sessions WHERE assignment_id = \? AND student_id = \?\)/,
  'a concurrent submission cannot overwrite the previously saved answers');

assert(
  source.includes('class_exam_assignments: classExamAssignments') &&
    source.includes("status: 'ready'"),
  'student portal home should include historical exam assignments and mark OMR ready'
);

assert(
  /student-portal\/exams\?\$\{params\.toString\(\)\}/.test(studentPortal) &&
    studentPortal.includes('student-portal/omr-submit'),
  'student portal frontend should call the historical OMR list and submit endpoints'
);

assert(
  studentPortal.includes('getStudentPortalHomeIndex().classExamAssignments.slice()') &&
    !studentPortal.includes(".filter(row => String(row?.class_id || '') === String(classId))"),
  'student home uses the server-filtered home snapshot without narrowing to the current class'
);

assert(
  studentPortal.includes('async function refreshStudentHomeAssignments()') &&
    studentPortal.includes("document.getElementById('student-portal-omr-home-section')") &&
    studentPortal.includes('}, 30 * 1000);'),
  'student home should refresh newly issued exams while the portal stays open'
);

assert(
  studentPortal.includes('const visible = getStudentPortalAssignments();') &&
    studentPortal.includes('class="portal-recent-item"') &&
    studentPortal.includes('onclick="renderOmrExams()"') &&
    studentPortal.includes('function openRecentLearning(assignmentId)') &&
    studentPortal.includes("|| getStudentPortalAssignments().find(exam => String(exam.assignment_id) === key)"),
  'home should show one recent canonical exam and an operable route to the full historical list'
);

function helper(name) {
  const match = studentPortal.match(new RegExp(`function ${name}\\([^\\n]*\\) \\{[\\s\\S]*?\\n    \\}`));
  assert(match, `${name} should exist`);
  return match[0];
}
const allExams = Array.from({ length: 7 }, (_, index) => ({ assignment_id: `issued-${index + 1}` }));
const homeContext = {
  omrData: { exams: allExams },
  exactOmrAssignmentId: '',
  isTeacherPreview: false,
  homeData: {class_exam_assignments: allExams.slice(0, 2)},
  getStudentPortalHomeIndex: () => ({classExamAssignments: homeContext.homeData.class_exam_assignments}),
  escapeHtml: value => String(value ?? ''),
  studentExamTitle: (exam, fallback) => exam.exam_title || fallback
};
vm.createContext(homeContext);
vm.runInContext(['getStudentPortalRecordedSubmission', 'getStudentPortalAssignments', 'getOmrExams', 'getVisibleOmrExams', 'findOmrExam', 'isStudentPortalSelfStudy', 'studentExamTitle', 'renderOmrHomeSection'].map(helper).join('\n'), homeContext);
const homeMarkup = homeContext.renderOmrHomeSection();
assert.strictEqual((homeMarkup.match(/class="portal-recent-item"/g) || []).length, 1, 'home should keep one compact recent item');
assert(homeMarkup.includes("openRecentLearning('issued-1')"), 'the recent item resolves the first canonical assignment for tied dates');
assert.match(homeMarkup, /<button[^>]+onclick="renderOmrExams\(\)"[^>]*>전체 보기/, 'the full-list route must be an operable navigation control');
assert.strictEqual(homeContext.getVisibleOmrExams().length, 7, 'the full exam page must retain every server-filtered canonical exam');
assert.strictEqual(homeContext.findOmrExam('issued-7').assignment_id, 'issued-7', 'an assignment outside the home preview must remain resolvable for review/input');
assert.strictEqual(allExams.length, 7, 'rendering a compact preview must not truncate the cached canonical list');
homeContext.homeData = {class_exam_assignments: []};
assert(homeContext.renderOmrHomeSection().includes('시험지를 배정하면'), 'an empty canonical list should show an honest empty state');

console.log('student portal OMR history route checks passed');
