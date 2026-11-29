// 학생 포털: 통신이 잠깐 끊기거나 서버가 5xx를 내도 학생을 로그아웃시키지 않는다(2026-11-29).
// 세션을 지우는 것은 서버가 로그인을 거절했을 때(401/403/404)뿐이고, 학생 화면에 영어 원문("Failed to fetch")이 나오지 않는다.
// index.html의 인라인 스크립트와 student-fetch.js를 vm에서 실제로 돌려 확인한다(브라우저 없이, 가짜 fetch).
const assert = require('assert/strict');
const fs = require('fs');
const path = require('path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'apmath/student/index.html'), 'utf8');
const fetchHelper = fs.readFileSync(path.join(root, 'apmath/student/student-fetch.js'), 'utf8');
const StudentFetch = require(path.join(root, 'apmath/student/student-fetch.js'));
const scriptStart = html.lastIndexOf('<script>');
const source = html.slice(scriptStart + '<script>'.length, html.indexOf('</script>', scriptStart));
const program = source.slice(0, source.lastIndexOf('    boot();'));
const SESSION_KEY = 'APMATH_STUDENT_PORTAL_SESSION';
const STORED = { student_id: 's1', name: '김학생', student_token: 'tok', pin: '1234' };

function element() {
  return { innerHTML: '', textContent: '', value: '', disabled: false, hidden: false, dataset: {}, classList: { add() {}, remove() {}, toggle() {} },
    focus() {}, contains: () => false, querySelector: () => null, querySelectorAll: () => [], setAttribute() {}, removeAttribute() {} };
}

function makePortal(answer) {
  const store = new Map([[SESSION_KEY, JSON.stringify(STORED)]]);
  const elements = {};
  const calls = [];
  const location = { href: 'https://school.test/AP------/apmath/student/', search: '', pathname: '/AP------/apmath/student/' };
  const storage = { getItem: key => (store.has(key) ? store.get(key) : null), setItem: (key, value) => store.set(key, String(value)), removeItem: key => store.delete(key) };
  const context = vm.createContext({
    console: { ...console, warn() {}, info() {} },
    URL, URLSearchParams, AbortController, setTimeout, clearTimeout, Promise, JSON, Date, Math, Number, Set, Map, encodeURIComponent,
    document: { body: { dataset: {} }, activeElement: null, getElementById: id => (elements[id] ||= element()), querySelector: () => null, querySelectorAll: () => [] },
    location,
    window: { location, navigator: { userAgent: 'test' }, matchMedia: () => ({ matches: false }), addEventListener() {}, scrollTo() {}, history: { state: null, replaceState() {}, pushState() {} } },
    navigator: { userAgent: 'test' },
    requestAnimationFrame: callback => callback(),
    localStorage: storage,
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    fetch: async (url, init = {}) => { calls.push({ url: String(url), init }); return answer(String(url), init); },
  });
  vm.runInContext(fetchHelper, context, { filename: 'apmath/student/student-fetch.js' });
  vm.runInContext(program, context, { filename: 'apmath/student/index.html', timeout: 2500 });
  vm.runInContext('session = readSession();', context);
  return { context, store, elements, calls, run: code => vm.runInContext(code, context) };
}

const json = (status, body) => ({ ok: status >= 200 && status < 300, status, json: async () => body });
const offline = () => { throw new TypeError('Failed to fetch'); };

for (const [name, answer] of [
  ['오프라인(Failed to fetch)', offline],
  ['서버 503', () => json(503, { success: false, error: 'Service Unavailable' })],
  ['서버 500(본문 없음)', () => ({ ok: false, status: 500, json: async () => { throw new SyntaxError('Unexpected token <'); } })],
]) {
  test(`${name}: 세션을 지우지 않고 한국어 안내와 다시 시도 단추를 보여 준다`, async () => {
    const portal = makePortal(answer);
    await portal.run('loadHome()');
    assert.ok(portal.store.has(SESSION_KEY), '저장된 세션(토큰)이 남아 있다');
    assert.equal(portal.run('currentStudentView'), 'home-retry');
    const screen = portal.elements.app.innerHTML;
    assert.match(screen, /연결이 불안정합니다/);
    assert.match(screen, /retryLoadHome\(this\)/, '다시 시도 단추');
    assert.doesNotMatch(screen, /Failed to fetch|Service Unavailable|Unexpected token|REQUEST_/, '영어 원문이 화면에 없다');
    assert.ok(portal.calls.every(call => call.init.signal), '서버 호출에 시간 제한(AbortController)이 붙는다');
  });
}

test('다시 시도는 같은 세션으로 홈을 다시 부른다', async () => {
  const portal = makePortal(offline);
  await portal.run('loadHome()');
  const before = portal.calls.length;
  await portal.run('retryLoadHome(null)');
  assert.equal(portal.calls.length, before + 1);
  assert.match(portal.calls.at(-1).init.headers['X-Student-Token'], /^tok$/);
});

for (const status of [401, 403, 404]) {
  test(`서버가 로그인을 거절(${status})하면 세션을 지우고 로그인 화면으로`, async () => {
    const portal = makePortal(() => json(status, { success: false, message: '학생 로그인이 만료되었습니다.' }));
    await portal.run('loadHome()');
    assert.ok(!portal.store.has(SESSION_KEY), '세션이 지워진다');
    assert.equal(portal.run('currentStudentView'), 'login');
    assert.match(portal.elements.app.innerHTML, /학생 로그인이 만료되었습니다/);
  });
}

test('주소 없음 404(문구 없음, 배포가 어긋난 순간)는 로그아웃하지 않고 다시 시도 화면으로', async () => {
  const portal = makePortal(() => json(404, { error: 'API Endpoint Not Found' }));
  await portal.run('loadHome()');
  assert.ok(portal.store.has(SESSION_KEY), '세션이 남는다');
  assert.equal(portal.run('currentStudentView'), 'home-retry');
  assert.doesNotMatch(portal.elements.app.innerHTML, /Endpoint|Not Found/);
});

test('재원 아님 404(success:false + 문구)는 세션을 지우고 로그인 화면으로', async () => {
  const portal = makePortal(() => json(404, { success: false, message: '학생 정보를 확인할 수 없습니다.' }));
  await portal.run('loadHome()');
  assert.ok(!portal.store.has(SESSION_KEY));
  assert.equal(portal.run('currentStudentView'), 'login');
  assert.match(portal.elements.app.innerHTML, /학생 정보를 확인할 수 없습니다/);
});

test('다른 화면의 통신 오류 토스트에도 영어 코드(REQUEST_NETWORK 등)가 나가지 않는다', async () => {
  const portal = makePortal(offline);
  portal.run('enterStudentView("home")');
  await portal.run('openHomeOmrInput("a1")');
  const message = portal.context.document.getElementById('toast').textContent;
  assert.equal(message, '연결이 불안정합니다. 잠시 뒤 다시 시도해 주세요.');
  assert.doesNotMatch(message, /REQUEST_|Failed to fetch/);
});

test('로그인 중 통신 오류는 한국어 안내로, 단추는 다시 누를 수 있게', async () => {
  const portal = makePortal(offline);
  portal.run('clearSession(); renderLogin();');
  portal.context.document.getElementById('student-name').value = '김학생';
  portal.context.document.getElementById('student-pin').value = '1234';
  await portal.run('loginStudent()');
  assert.equal(portal.elements.toast.textContent, '연결이 불안정합니다. 잠시 뒤 다시 시도해 주세요.');
  assert.equal(portal.elements['login-btn'].disabled, false);
});

test('StudentFetch.send: 모든 HTTP 상태를 돌려주고, 답이 없으면 시간 제한으로 끊는다', async () => {
  const { response, body } = await StudentFetch.send(async () => json(401, { message: 'x' }), 'u', {}, { read: r => r.json() });
  assert.equal(response.status, 401);
  assert.deepEqual(body, { message: 'x' });
  const broken = await StudentFetch.send(async () => ({ ok: false, status: 502, json: async () => { throw new Error('html'); } }), 'u', {}, { read: r => r.json() });
  assert.equal(broken.body, null, '읽을 수 없는 본문은 null');
  await assert.rejects(StudentFetch.send(() => new Promise(() => {}), 'u', {}, { timeoutMs: 20 }), e => e.code === 'REQUEST_TIMEOUT' && e.transient === true);
  await assert.rejects(StudentFetch.send(offline, 'u', {}), e => e.code === 'REQUEST_NETWORK' && e.transient === true);
});
