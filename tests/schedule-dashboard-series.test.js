const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');

function extractFunction(source, functionName, nextFunctionName) {
  const start = source.indexOf(`function ${functionName}`);
  const end = source.indexOf(`function ${nextFunctionName}`, start + 1);
  assert.ok(start >= 0 && end > start, `${functionName} source not found`);
  return source.slice(start, end);
}

function runHelper(file, functionName, nextFunctionName, rows) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  const functionSource = extractFunction(source, functionName, nextFunctionName);
  const context = { state: { db: { academy_schedules: rows } }, Map };
  vm.createContext(context);
  vm.runInContext(`${functionSource}; globalThis.result = ${functionName}('2026-07-01', '2026-07-08');`, context);
  return Array.from(context.result);
}

const rows = [
  { id: 'a1', series_id: 's1', schedule_date: '2026-07-01', title: '학원방학', target_scope: 'global', is_deleted: 0 },
  { id: 'a2', series_id: 's1', schedule_date: '2026-07-02', title: '학원방학', target_scope: 'global', is_deleted: 0 },
  { id: 'a3', series_id: 's1', schedule_date: '2026-07-03', title: '학원방학', target_scope: 'global', is_deleted: 0 },
  { id: 'hidden', series_id: 's2', schedule_date: '2026-07-04', title: '학생 일정', target_scope: 'student', is_deleted: 0 }
];

test('teacher dashboard aggregates academy occurrences into one weekly item', () => {
  const result = runHelper('apmath/js/dashboard.js', 'getDashboardAcademyScheduleSeries', 'renderTodoSections', rows);
  assert.equal(result.length, 1);
  assert.equal(result[0].range_start, '2026-07-01');
  assert.equal(result[0].range_end, '2026-07-03');
  assert.equal(result[0].occurrence_count, 3);
});

// 원장 대시보드도 같은 주간 렌더러(→ getDashboardAcademyScheduleSeries)를 쓴다. 원장 쪽에 따로 둔 사본은
// 호출되지 않는데 테스트만 그 사본을 시험해, 사본을 고치면 통과하고 화면은 그대로인 함정이었다.
test('admin dashboard aggregates through the shared teacher series helper (no admin copy)', () => {
  const teacherSource = fs.readFileSync(path.join(root, 'apmath/js/dashboard.js'), 'utf8');
  const adminSource = fs.readFileSync(path.join(root, 'apmath/js/dashboard-admin.js'), 'utf8');
  const weeklyRenderer = extractFunction(
    teacherSource,
    'renderDashboardWeeklyScheduleSection',
    'renderOnboardingWeeklyScheduleRows'
  );
  assert.match(weeklyRenderer, /getDashboardAcademyScheduleSeries\(/);
  assert.doesNotMatch(adminSource, /function\s+\w*AcademyScheduleSeries\s*\(/);
});

test('teacher and admin dashboards use the same weekly schedule renderer', () => {
  const teacherSource = fs.readFileSync(path.join(root, 'apmath/js/dashboard.js'), 'utf8');
  const adminSource = fs.readFileSync(path.join(root, 'apmath/js/dashboard-admin.js'), 'utf8');

  assert.match(teacherSource, /function renderDashboardWeeklyScheduleSection/);
  assert.match(teacherSource, /\$\{renderDashboardWeeklyScheduleSection\(todayStr\)\}/);
  assert.match(adminSource, /renderDashboardWeeklyScheduleSection\(todayStr\)/);
  assert.doesNotMatch(adminSource, /adminWeeklyItems/);
});

test('weekly schedule rows do not render hover preview overlays', () => {
  const teacherSource = fs.readFileSync(path.join(root, 'apmath/js/dashboard.js'), 'utf8');
  const weeklyRenderer = extractFunction(
    teacherSource,
    'renderDashboardWeeklyScheduleSection',
    'renderOnboardingWeeklyScheduleRows'
  );

  assert.doesNotMatch(weeklyRenderer, /class="ap-hover-source"/);
  assert.doesNotMatch(weeklyRenderer, /\$\{preview\}/);
});
