const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'apmath/student/index.html'), 'utf8');
const helpers = source.match(
  /const STUDENT_PORTAL_RECENT_EXAM_DAYS = 30;[\s\S]*?function groupStudentPortalExams\(exams, today = new Date\(\)\) \{[\s\S]*?\n    \}/
);

assert(helpers, 'student exam grouping helpers should exist');

const context = { Date, Number, String, Array, Math };
vm.createContext(context);
vm.runInContext(helpers[0], context, { filename: 'student-portal-exam-groups.js' });

const grouped = context.groupStudentPortalExams([
  { assignment_id: 'recent', exam_date: '2026-08-11', is_submitted: 0 },
  { assignment_id: 'boundary', exam_date: '2026-07-14', is_submitted: 0 },
  { assignment_id: 'previous', exam_date: '2026-07-13', is_submitted: 0 },
  { assignment_id: 'created-fallback', exam_date: '', created_at: '2026-07-01T09:00:00Z', is_submitted: 0 },
  { assignment_id: 'invalid-fallback', exam_date: '2026-02-31', created_at: '2026-08-01T09:00:00Z', is_submitted: 0 },
  { assignment_id: 'missing-date', exam_date: '', is_submitted: 0 },
  { assignment_id: 'complete', exam_date: '2026-06-04', is_submitted: 1 }
]);

assert.deepStrictEqual(Array.from(grouped.all, row => row.assignment_id), ['recent', 'boundary', 'previous', 'created-fallback', 'invalid-fallback', 'missing-date', 'complete']);
assert.deepStrictEqual(Array.from(grouped.pending, row => row.assignment_id), ['recent', 'boundary', 'previous', 'created-fallback', 'invalid-fallback', 'missing-date']);
assert.deepStrictEqual(Array.from(grouped.complete, row => row.assignment_id), ['complete']);
const lifecycle = context.groupStudentPortalExams([
  { assignment_id: 'active', is_submitted: 0 },
  { assignment_id: 'cancelled', is_submitted: 0, is_cancelled: true },
  { assignment_id: 'replaced', is_submitted: 0, is_replaced: true },
  { assignment_id: 'review-only', is_submitted: 0, is_review_only: true },
  { assignment_id: 'recorded', is_submitted: 1, is_cancelled: true }
]);
assert.deepStrictEqual(Array.from(lifecycle.all, row => row.assignment_id), ['active', 'cancelled', 'replaced', 'review-only', 'recorded'], 'lifecycle records remain reachable in the complete list');
assert.deepStrictEqual(Array.from(lifecycle.pending, row => row.assignment_id), ['active'], 'progress counts must not ask students to submit read-only or cancelled work');
assert.deepStrictEqual(Array.from(lifecycle.complete, row => row.assignment_id), ['recorded'], 'recorded submissions stay visible even when their assignment was cancelled');
assert(source.includes("{ key: 'all', label: '전체' }"), 'all tab should be the default discoverable view');
assert(source.includes("{ key: 'pending', label: '진행 중' }"), 'pending tab should collect all unsubmitted exams regardless of age');
assert(source.includes("{ key: 'complete', label: '제출 완료' }"), 'completed tab should stay available');
assert(source.includes("let omrListFilter = 'all';"), 'the full assignment list should be selected by default');
assert(source.includes('role="tablist"') && source.includes('aria-selected='), 'tabs should expose accessible state');
assert(source.includes("active === tab.key ? `aria-controls=\"omr-panel-${tab.key}\"` : ''"), 'only the active tab should reference the rendered panel');
assert(source.includes('function handleOmrListTabKey') && source.includes("event.key === 'ArrowRight'"), 'tabs should support arrow-key navigation');

const notebookUrlHelper = source.match(/function wrongNotebookStudyUrl\(view, scope, assignmentId = ''\) \{[\s\S]*?\n    \}/);
assert(notebookUrlHelper, 'notebook links should reuse the exact-assignment route');
const routeWindow = { location: { origin: 'https://portal.example', pathname: '/AP------/apmath/student/index.html' } };
const routeContext = { URL, window: routeWindow, isTeacherPreview: false, teacherPreviewStudentId: '' };
vm.createContext(routeContext);
vm.runInContext(notebookUrlHelper[0], routeContext);
const assignmentRoute = new URL(routeContext.wrongNotebookStudyUrl('exams', 'h2:1:final', 'assignment&one'), routeWindow.location.origin);
assert.strictEqual(assignmentRoute.pathname, routeWindow.location.pathname);
assert.strictEqual(assignmentRoute.searchParams.get('view'), 'exams');
assert.strictEqual(assignmentRoute.searchParams.get('notebook_scope'), 'h2:1:final');
assert.strictEqual(assignmentRoute.searchParams.get('notebook_assignment'), 'assignment&one');
assert.strictEqual(assignmentRoute.searchParams.has('student_id'), false, 'student navigation uses the logged-in session');
routeContext.isTeacherPreview = true;
routeContext.teacherPreviewStudentId = 'preview-student';
const backRoute = new URL(routeContext.wrongNotebookStudyUrl('wrong-notebook', 'h2:1:final'), routeWindow.location.origin);
assert.strictEqual(backRoute.searchParams.get('view'), 'wrong-notebook');
assert.strictEqual(backRoute.searchParams.get('notebook_scope'), 'h2:1:final');
assert.strictEqual(backRoute.searchParams.has('notebook_assignment'), false, 'returning to the notebook clears the exact assignment');
assert.strictEqual(backRoute.searchParams.get('teacher_preview'), '1');
assert.strictEqual(backRoute.searchParams.get('student_id'), 'preview-student');

console.log('student portal exam list tabs test passed');
