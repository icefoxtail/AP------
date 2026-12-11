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
  drawerSection: () => '',
  drawerIcon: () => ''
});
const teacherSidebar = buildDrawerMenu('teacher', true).trim();
const operationsLink = teacherSidebar.match(/<a\b[^>]*data-nav="operations"[^>]*>[\s\S]*?<\/a>$/);
assert(operationsLink, 'the operations link belongs at the end of the teacher sidebar');
assert.match(operationsLink[0], /href="\?workspace=operations"/);
assert.match(operationsLink[0], /target="_blank"/);
assert.match(operationsLink[0], /rel="noopener"/);
assert.doesNotMatch(operationsLink[0], /onclick|window\.open/);
assert(!buildDrawerMenu('teacher', false).includes('운영 대시보드'));
assert(!buildDrawerMenu('admin', true).includes('운영 대시보드'));
assert(!teacherDashboard.includes('운영 대시보드'));

console.log('teacher-dashboard-drawer regression test passed');
