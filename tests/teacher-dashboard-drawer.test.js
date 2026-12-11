const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.resolve(__dirname, '..');
const teacherDashboard = fs.readFileSync(path.join(root, 'apmath/js/dashboard-teacher.js'), 'utf8');

const renderTeacherMatch = teacherDashboard.match(/function\s+renderTeacherDashboardView\s*\([^)]*\)\s*\{([\s\S]*?)\n\}/);
assert(renderTeacherMatch, 'renderTeacherDashboardView should exist');

assert(
  /renderAppDrawer\s*\(/.test(renderTeacherMatch[1]),
  'renderTeacherDashboardView should render the app drawer so the desktop sidebar rail exists for teacher accounts'
);

assert(
  !teacherDashboard.includes('Number(c.is_active) !== 0 && isClassScheduledTodayForDashboard(c.id)'),
  'teacher dashboard class management should show all active classes, not only classes scheduled today'
);

const vm = require('node:vm');
const ui = fs.readFileSync(path.join(root, 'apmath/js/ui.js'), 'utf8');
const drawerSource = ui.match(/function buildDrawerMenu\([^)]*\) \{[\s\S]*?\n\}/);
assert(drawerSource, 'The sidebar menu renderer should exist');
const buildDrawerMenu = vm.runInNewContext(`(${drawerSource[0]})`, {
  drawerItem: (_icon, label) => label,
  drawerSection: () => ''
});
const sidebar = (role, showOperations) => buildDrawerMenu(role, showOperations).split('\n').map(row => row.trim()).filter(Boolean);
assert.strictEqual(sidebar('teacher', true).at(-1), '운영 대시보드');
assert(!sidebar('teacher', false).includes('운영 대시보드'));
assert(!sidebar('admin', true).includes('운영 대시보드'));
assert(!teacherDashboard.includes('운영 대시보드'));

console.log('teacher-dashboard-drawer regression test passed');
