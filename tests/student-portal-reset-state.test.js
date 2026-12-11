// 학생 포털: 학생이 바뀔 때 비우는 학생별 상태는 resetStudentState() 한 곳에만 있고, 다른 학생으로 로그인(saveSession)과
// 로그아웃(clearSession) 둘 다 그 함수를 부른다(2026-11-29). 예전에는 목록이 두 벌이라 한쪽에만 넣은 상태가 다음 학생에게 남았다.
// index.html 인라인 스크립트를 vm에서 실제로 돌려 확인한다(브라우저 없이).
const assert = require('assert/strict');
const fs = require('fs');
const path = require('path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'apmath/student/index.html'), 'utf8');
const scriptStart = html.lastIndexOf('<script>');
const source = html.slice(scriptStart + '<script>'.length, html.indexOf('</script>', scriptStart));
const program = source.slice(0, source.lastIndexOf('    boot();'));

function makePortal(send = async () => { throw new Error('no network in this test'); }) {
  const store = new Map();
  const storage = { getItem: key => (store.has(key) ? store.get(key) : null), setItem: (key, value) => store.set(key, String(value)), removeItem: key => store.delete(key) };
  const element = () => ({ innerHTML: '', textContent: '', hidden: false, dataset: {}, classList: { add() {}, remove() {}, toggle() {} }, contains: () => false });
  const elements = {};
  const location = { href: 'https://school.test/AP------/apmath/student/', search: '' };
  const context = vm.createContext({
    console, URL, URLSearchParams, setTimeout, clearTimeout, Promise, JSON, Date, Math, Number, Set, Map, WeakMap, encodeURIComponent,
    document: { body: { dataset: {} }, getElementById: id => (elements[id] ||= element()), querySelector: () => null, querySelectorAll: () => [] },
    location,
    window: { location, navigator: { userAgent: 'test' }, matchMedia: () => ({ matches: false }), addEventListener() {}, history: { state: null, replaceState() {}, pushState() {} } },
    navigator: { userAgent: 'test' },
    localStorage: storage,
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    fetch: send,
    StudentSelfStudyRecord: { parseAggregate: data => new Map(data.sets) },
  });
  vm.runInContext(program, context, { filename: 'apmath/student/index.html', timeout: 2500 });
  return code => vm.runInContext(code, context);
}

// 앞 학생이 화면을 쓰던 상태를 채운다.
const DIRTY = `
  homeData = { student: { name: '앞 학생' } }; homeIndex = {}; omrData = { exams: [] }; omrIndex = {}; omrLoadedAssignmentId = 'a1';
  omrDraft = { assignment_id: 'a1' }; omrListFilter = 'pending'; omrResultAssignmentId = 'a1'; materialShowAll = true; studentHistoryReady = true;
  materialWrongData = {}; materialWrongDraft = {}; materialWrongTargetId = 'm1';
  wrongClinicData = {}; wrongClinicLoadError = 'x'; wrongClinicView = 'all'; wrongClinicStatusFilter = 'done';
  latestWrongClinicRefresh = {}; pendingWrongClinicOpen = {}; wrongClinicDraft = {};
  selfStudyTypeExhausted.add('a1');
  selfStudyRemoteOff = true; selfStudyAggregate = new Map([['a1|wrong', 2]]);
  selfStudyAggregatePromise = Promise.resolve(); selfStudyAggregateTriedAt = 500;
  selfStudyRecorder = { stop() {} };
`;
const CLEAN = `JSON.stringify({ homeData, homeIndex, omrData, omrIndex, omrLoadedAssignmentId, omrDraft, omrListFilter, omrResultAssignmentId,
  materialShowAll, studentHistoryReady, materialWrongData, materialWrongDraft, materialWrongTargetId, wrongClinicData, wrongClinicLoadError,
  wrongClinicView, wrongClinicStatusFilter, latestWrongClinicRefresh, pendingWrongClinicOpen, wrongClinicDraft,
  exhausted: selfStudyTypeExhausted.size, selfStudyRemoteOff, selfStudyAggregate, selfStudyAggregatePromise,
  selfStudyAggregateTriedAt, selfStudyRecorder })`;
const EXPECTED = { homeData: null, homeIndex: null, omrData: null, omrIndex: null, omrLoadedAssignmentId: null, omrDraft: null, omrListFilter: 'all',
  omrResultAssignmentId: '', materialShowAll: false, studentHistoryReady: false, materialWrongData: null, materialWrongDraft: null, materialWrongTargetId: '',
  wrongClinicData: null, wrongClinicLoadError: '', wrongClinicView: 'recent', wrongClinicStatusFilter: 'all', latestWrongClinicRefresh: null,
  pendingWrongClinicOpen: null, wrongClinicDraft: null, exhausted: 0, selfStudyRemoteOff: false,
  selfStudyAggregate: null, selfStudyAggregatePromise: null, selfStudyAggregateTriedAt: 0, selfStudyRecorder: null };

test('로그아웃(clearSession)하면 학생별 상태가 모두 비워진다', () => {
  const run = makePortal();
  run(`saveSession({ student_id: 's1', student_token: 't1' });`);
  run(DIRTY);
  const before = run('studentRequestGeneration');
  run('clearSession()');
  assert.deepEqual(JSON.parse(run(CLEAN)), EXPECTED);
  assert.equal(run('wrongClinicFilterStudentId'), '');
  assert.equal(run('session'), null);
  assert.ok(run('studentRequestGeneration') > before, '진행 중인 앞 학생 요청은 낡은 것이 된다');
});

test('다른 학생으로 로그인(saveSession)해도 같은 상태가 비워지고, 같은 학생이면 그대로 둔다', () => {
  const run = makePortal();
  run(`saveSession({ student_id: 's1', student_token: 't1' });`);
  run(DIRTY);
  run(`saveSession({ student_id: 's1', student_token: 't1', name: '같은 학생' });`);
  assert.equal(run('omrListFilter'), 'pending', '같은 학생·같은 토큰이면 화면 상태 유지');
  run(`saveSession({ student_id: 's2', student_token: 't2' });`);
  assert.deepEqual(JSON.parse(run(CLEAN)), EXPECTED);
  assert.equal(run('wrongClinicFilterStudentId'), 's2|t2');
});

test('두 함수 모두 resetStudentState 한 곳을 부른다(목록을 다시 두 벌로 만들지 않기)', () => {
  const body = name => source.slice(source.indexOf(`    function ${name}(`), source.indexOf('\n    }', source.indexOf(`    function ${name}(`)));
  assert.match(body('saveSession'), /resetStudentState\(/);
  assert.match(body('clearSession'), /resetStudentState\(/);
  for (const name of ['saveSession', 'clearSession']) {
    assert.doesNotMatch(body(name), /wrongClinicDraft = null|omrData = null/, `${name}에 학생별 상태 목록이 다시 생기지 않았다`);
  }
});

test('이전 학생의 자습 응답이 새 학생의 다운로드나 저장을 중단시키지 않는다', async () => {
  const requests = [];
  const run = makePortal((url, init) => new Promise(resolve => { requests.push({ url, init, resolve }); }));
  run("saveSession({ student_id: 's1', student_token: 't1' });");
  run("selfStudyRecorder = { stop() { window.stoppedFor = session.student_id; } };");
  const oldRequest = run('ensureSelfStudyAggregate()');
  run("saveSession({ student_id: 's2', student_token: 't2' });");
  assert.equal(run('window.stoppedFor'), 's1', '마지막 저장은 이전 학생 인증으로 끝낸다');
  const newRequest = run('ensureSelfStudyAggregate()');
  assert.equal(requests.length, 2);
  assert.match(requests[0].url, /student_id=s1/);
  assert.match(requests[1].url, /student_id=s2/);
  requests[0].resolve({ status: 200, ok: true, json: async () => ({ code: 'FEATURE_UNAVAILABLE' }) });
  await oldRequest;
  assert.equal(run('selfStudyRemoteOff'), false);
  assert.equal(run('ensureSelfStudyAggregate()'), newRequest, '이전 요청의 종료가 새 요청을 지우지 않는다');
  requests[1].resolve({ status: 200, ok: true, json: async () => ({ sets: [['paper|wrong', 2]] }) });
  await newRequest;
  assert.equal(run("selfStudyAggregate.get('paper|wrong')"), 2);
  assert.equal(run('selfStudyAggregatePromise'), null);
  assert.equal(run('makeSelfStudyRemote().enabled()'), true);
});
