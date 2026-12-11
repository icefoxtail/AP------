const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'apmath', 'student', 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'apmath', 'student', 'sw.js'), 'utf8');

assert(
  html.includes("navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })"),
  'student portal should bypass the HTTP cache when checking its service worker'
);
assert(
  html.includes("navigator.serviceWorker.addEventListener('controllerchange'") &&
    html.includes('window.location.reload()'),
  'student portal should reload once a new service worker takes control'
);
assert(
  html.includes("window.addEventListener('pageshow', refreshStudentPortalUpdate)") &&
    html.includes("document.addEventListener('visibilitychange'") &&
    html.includes('30 * 1000'),
  'installed student portal should recheck for updates when resumed and while open'
);
assert(
  sw.includes("fetch(req, { cache: 'no-store' })"),
  'student portal navigation should bypass the browser HTTP cache before using its offline fallback'
);


// Execute the real inline controllerchange handler without opening a network or Worker.
const vm = require('node:vm');
function controllerFixture(initial) {
  const handlers = new Map(), events = { reloads: 0, notices: 0 }, serviceWorker = {
    controller: initial ? { scriptURL: initial } : null,
    addEventListener: (name, fn) => handlers.set(name, fn),
  };
  let dirty = false;
  const context = vm.createContext({ URL, navigator: { serviceWorker }, document: { addEventListener() {}, visibilityState: 'visible' },
    window: { location: { href: 'https://app.test/AP------/apmath/student/?v=1', reload() { events.reloads++; } }, addEventListener() {}, setInterval() {} },
    hasUnfinishedStudentWork: () => dirty, showStudentUpdateNotice: () => { events.notices++; }, STUDENT_APP_VERSION: 'fixture',
    checkStudentPortalVersion() {}, refreshVisibleStudentAssignments() {}, refreshVisibleOmr() {}, console });
  const start = html.lastIndexOf("    if ('serviceWorker' in navigator) {");
  const end = html.indexOf('\n  </script>', start);
  assert.ok(start >= 0 && end > start);
  vm.runInContext(html.slice(start, end), context);
  return { events, setDirty: value => { dirty = value; }, change: url => { serviceWorker.controller = url ? {scriptURL:url} : null; handlers.get('controllerchange')(); } };
}
const student = 'https://app.test/AP------/apmath/student/sw.js';
const parent = 'https://app.test/AP------/apmath/service-worker.js';
{
  const h = controllerFixture(parent); h.change(student+'?v=1');
  assert.equal(h.events.reloads, 0, 'parent → first student controller must not reload');
  h.change(student+'?v=2'); assert.equal(h.events.reloads, 1, 'later student → student update reloads');
  h.change(student+'?v=3'); assert.equal(h.events.reloads, 1, 'reload remains one-shot');
}
{
  const h = controllerFixture(null); h.change(student+'?v=1'); assert.equal(h.events.reloads,0, 'first controller never reloads');
  h.change(student+'?v=2'); assert.equal(h.events.reloads,1, 'later update reloads');
}
{
  const h = controllerFixture(student+'?v=old');h.setDirty(true);h.change(student+'?v=new');
  assert.equal(h.events.reloads,0);assert.equal(h.events.notices,1,'unfinished work is preserved with update notice');
  h.setDirty(false);h.change(student+'?v=newer');assert.equal(h.events.reloads,1);
}
{
  const h=controllerFixture(student);h.change('https://elsewhere.test/AP------/apmath/student/sw.js');
  h.change('https://app.test/AP------/apmath/other/sw.js');h.change(student);
  assert.equal(h.events.reloads,0,'other origin/path and subsequent first student takeover do not reload');
}

// Keep an already-open list current without rerendering navigation or starting a second read.
(async () => {
  let view = { view: 'omr-list', generation: 1 };
  let exams = [];
  let finish;
  let reads = 0;
  let homeRefreshes = 0;
  const root = { isConnected: true, innerHTML: '' };
  const context = vm.createContext({
    Date, JSON, console, document: { querySelector: () => root },
    captureStudentView: () => view, isStudentViewCurrent: current => current === view,
    getVisibleOmrExams: () => exams, renderOmrExamBrowser: rows => rows.map(row => row.assignment_id).join(','),
    refreshStudentHomeAssignments: () => homeRefreshes++,
    loadOmrExams: () => {
      reads++;
      return new Promise(resolve => { finish = resolve; });
    },
    exactOmrAssignmentId: '', isTeacherPreview: false, session: { student_id: 's1' }, isLoading: false,
  });
  const start = html.indexOf('    function paintStudentExamList(');
  const end = html.indexOf('    function renderOmrExamCard(', start);
  assert.ok(start >= 0 && end > start);
  vm.runInContext(html.slice(start, end), context);
  const update = context.refreshVisibleStudentAssignments();
  await context.refreshVisibleStudentAssignments();
  assert.equal(reads, 1);
  exams = [{ assignment_id: 'now-published' }];
  finish({ exams });
  await update;
  assert.equal(root.innerHTML, 'now-published');

  view = { view: 'omr-list', generation: 2 };
  const late = context.refreshVisibleStudentAssignments();
  view = { view: 'home', generation: 3 };
  exams = [];
  finish({ exams });
  await late;
  assert.equal(root.innerHTML, 'now-published');
  await context.refreshVisibleStudentAssignments();
  assert.equal(homeRefreshes, 1);
  console.log('student portal live update checks passed');
})().catch(error => { console.error(error); process.exitCode = 1; });
