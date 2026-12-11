const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const core = read('apmath/js/core.js');

function functionSource(name) {
  const marker = `function ${name}(`;
  const markerStart = core.indexOf(marker);
  assert.notEqual(markerStart, -1, `${name} exists`);
  const start = core.slice(Math.max(0, markerStart - 6), markerStart).endsWith('async ')
    ? markerStart - 6 : markerStart;
  let depth = 0;
  let opened = false;
  for (let i = core.indexOf('{', start); i < core.length; i += 1) {
    if (core[i] === '{') { depth += 1; opened = true; }
    if (core[i] === '}') {
      depth -= 1;
      if (opened && depth === 0) return core.slice(start, i + 1);
    }
  }
  throw new Error(`Unclosed ${name}`);
}

function makeQueueHarness({ session = { id: 'teacher-a' }, workspace = '', fetchImpl = async () => new Response('{"success":true}', { status: 200 }), queue = [] } = {}) {
  let activeSession = session;
  const writes = [];
  const store = { AP_SYNC_QUEUE: JSON.stringify(queue), APMATH_SESSION: JSON.stringify(session) };
  const context = {
    CONFIG: { API_BASE: 'https://fixture.invalid/api' },
    AUTH_KEY: 'APMATH_SESSION',
    syncQueue: queue,
    syncQueueInFlight: false,
    localStorage: { getItem: key => store[key] || null, setItem: (key, value) => { store[key] = value; } },
    getSession: () => activeSession ? { ...activeSession, session_token: activeSession.session_token || activeSession.id } : null,
    window: { location: { search: workspace ? '?workspace=' + workspace : '' } },
    URLSearchParams,
    handleUnauthorizedResponse() { activeSession = null; },
    toast() {}, loadData: async () => { writes.push(['reload']); },
    console: { warn() {}, error() {} }, Date, Math, JSON, Response,
    fetch: async (...args) => { writes.push(args); return fetchImpl(...args); }
  };
  vm.createContext(context);
  vm.runInContext([
    functionSource('isApmathOperationsWorkspace'),
    functionSource('getAuthHeader'),
    functionSource('currentQueueAccountId'),
    functionSource('captureWriteSession'),
    functionSource('isCurrentWriteSession'),
    functionSource('parseApiResponse'),
    functionSource('requestWrite'),
    functionSource('isManagedGradeWrite'),
    functionSource('holdGradeConflict'),
    functionSource('persistSyncQueue'),
    functionSource('removeSyncQueueTask'),
    functionSource('addToSyncQueue'),
    functionSource('processSyncQueue')
  ].join('\n'), context);
  return { context, writes, store, setSession: next => { activeSession = next; } };
}

test('navigator.onLine is never used as a write or queue-sync gate', () => {
  assert.doesNotMatch(core.slice(core.indexOf('async patch(res, d)'), core.indexOf('getPlannerOverview')), /navigator\.onLine/);
  assert.doesNotMatch(functionSource('processSyncQueue'), /navigator\.onLine/);
  assert.match(read('apmath/app.js'), /await processSyncQueue\(\)/);
});

test('operations access keeps teacher drafts out of the elevated request queue', async () => {
  const task = { id: 'teacher-draft', accountId: 'teacher-a', method: 'PATCH', resource: 'consultations/own', data: { content: 'draft' } };
  const { context, store, writes } = makeQueueHarness({
    workspace: 'operations',
    queue: [task],
    fetchImpl: async () => { throw new TypeError('network down'); }
  });
  const replay = await context.processSyncQueue();
  assert.equal(replay.skipped, true);
  assert.equal(writes.length, 0);
  const result = await context.requestWrite('PATCH', 'consultations/elsewhere', { content: 'fixture edit' });
  assert.equal(result.success, false);
  assert.equal(result.queued, undefined);
  assert.equal(writes[0][1].headers['X-APMS-Workspace'], 'operations');
  assert.deepEqual(JSON.parse(store.AP_SYNC_QUEUE), [task]);
});

test('managed OMR retries only transient responses and keeps permanent failures with their drafts', async () => {
  const statuses = [409, 428, 422, 503];
  const queue = statuses.map(status => ({ id: String(status), accountId: 'teacher-a', method: 'PATCH', resource: 'exam-sessions/new',
    data: { client_mutation_id: String(status), expected: { revision: 1 }, changes: [{ order_no: 1, correct: false }] } }));
  const oldDraft = { id: 'old-grade', accountId: 'teacher-a', method: 'PATCH', resource: 'exam-sessions/new',
    data: { assignment_id: 'paper', student_id: 's1', wrong_ids: [1] } };
  const { context, store } = makeQueueHarness({ queue: [...queue, oldDraft], fetchImpl: async (_, options) => {
    const id = JSON.parse(options.body).client_mutation_id;
    return id ? new Response('{"success":false}', { status: Number(id) })
      : new Response('{"success":false,"code":"GRADE_CLIENT_UPGRADE_REQUIRED"}', { status: 428 });
  } });
  await context.processSyncQueue();
  assert.deepEqual(JSON.parse(store.AP_SYNC_QUEUE), [queue[3]]);
  const held = JSON.parse(store.AP_SYNC_GRADE_CONFLICTS);
  assert.deepEqual(held.map(({ status, ...task }) => [status, task]),
    [...queue.slice(0, 3).map(task => [Number(task.id), task]), [428, oldDraft]]);
});

test('navigator.onLine=false still attempts an API write; a real failure queues only idempotent POSTs', async () => {
  const calls = [];
  const context = {
    CONFIG: { API_BASE: 'https://fixture.invalid/api' },
    captureWriteSession: () => ({ accountId: 'teacher-a', headers: {} }),
    isCurrentWriteSession: () => true,
    parseApiResponse: async response => response.json(),
    addToSyncQueue: (...args) => { calls.push(['queue', ...args]); return { success: false, offline: true, queued: true }; },
    notifyApiFailure() {}, navigator: { onLine: false },
    fetch: async (...args) => { calls.push(['fetch', ...args]); return new Response('{"success":true}', { status: 200 }); }
  };
  vm.createContext(context);
  vm.runInContext([functionSource('isManagedGradeWrite'), functionSource('requestWrite')].join('\n'), context);
  const saved = await context.requestWrite('POST', 'consultations', { clientRequestId: 'rid-1' });
  assert.equal(saved.success, true);
  assert.equal(calls[0][0], 'fetch');
  context.fetch = async () => { throw new TypeError('network down'); };
  const queued = await context.requestWrite('POST', 'consultations', { clientRequestId: 'rid-2' });
  assert.equal(queued.queued, true);
  assert.equal(calls.at(-1)[0], 'queue');
  const before = calls.length;
  await assert.rejects(context.requestWrite('POST', 'non-idempotent-operation', { content: 'draft' }), /network down/);
  assert.equal(calls.length, before, 'a POST without an idempotency key is never auto-retried');
});

test('queue sync deduplicates in-flight runs, preserves legacy and foreign-account rows, and removes only successful rows', async () => {
  let resolveRequest;
  const queue = [
    { id: 'legacy', method: 'POST', resource: 'consultations', data: { clientRequestId: 'legacy-id' } },
    { id: 'foreign', accountId: 'teacher-b', method: 'POST', resource: 'consultations', data: { clientRequestId: 'foreign-id' } },
    { id: 'ok', accountId: 'teacher-a', method: 'POST', resource: 'consultations', data: { clientRequestId: 'ok-id' } },
    { id: 'bad', accountId: 'teacher-a', method: 'POST', resource: 'consultations', data: { clientRequestId: 'bad-id' } }
  ];
  let calls = 0;
  const harness = makeQueueHarness({ queue, fetchImpl: async (_url, options) => {
    calls += 1;
    if (calls === 1) await new Promise(resolve => { resolveRequest = resolve; });
    return options.body.includes('bad-id')
      ? new Response('{"success":false,"error":"invalid"}', { status: 422 })
      : new Response('{"success":true}', { status: 200 });
  } });
  const first = harness.context.processSyncQueue();
  await new Promise(resolve => setImmediate(resolve));
  const second = await harness.context.processSyncQueue();
  assert.equal(second.skipped, true, 'concurrent sync does not send rows twice');
  resolveRequest();
  const result = await first;
  assert.equal(result.synced, 1);
  assert.equal(result.failed, 1);
  assert.deepEqual(JSON.parse(harness.store.AP_SYNC_QUEUE).map(row => row.id), ['legacy', 'foreign', 'bad']);
  assert.equal(calls, 2, 'legacy and foreign account rows are held without transmission');
});

test('changing accounts pauses replay and retains the original owner for pending rows', async () => {
  for (const status of [200, 401]) {
    let respond;
    const queue = ['sending', 'waiting'].map(id => ({
      id, accountId: 'teacher-a', method: 'POST', resource: 'consultations', data: { clientRequestId: id }
    }));
    const harness = makeQueueHarness({ queue, fetchImpl: () => new Promise(resolve => { respond = resolve; }) });
    const sync = harness.context.processSyncQueue();
    harness.setSession({ id: 'teacher-b' });
    respond(new Response(JSON.stringify({ success: status === 200 }), { status }));

    const result = await sync;
    assert.equal(result.reason, 'session_changed');
    assert.equal(harness.writes.length, 1, 'the old operation does not send another row or reload the new account');
    assert.equal(harness.writes[0][1].headers.Authorization, 'Bearer teacher-a');
    assert.equal(harness.context.getSession().id, 'teacher-b');
    assert.deepEqual(JSON.parse(harness.store.AP_SYNC_QUEUE).map(row => row.id),
      status === 200 ? ['waiting'] : ['sending', 'waiting']);
  }
});

test('a write that fails after an account change stays with its initiating account', async () => {
  let rejectWrite;
  const harness = makeQueueHarness({ fetchImpl: () => new Promise((_, reject) => { rejectWrite = reject; }) });
  const pending = harness.context.requestWrite('POST', 'consultations', { clientRequestId: 'request-a' });
  harness.setSession({ id: 'teacher-b' });
  rejectWrite(new TypeError('connection lost'));
  assert.equal((await pending).queued, true);

  const [row] = JSON.parse(harness.store.AP_SYNC_QUEUE);
  assert.equal(row.accountId, 'teacher-a');
  assert.equal(row.data.clientRequestId, 'request-a');
  assert.equal(await harness.context.processSyncQueue().then(result => result.synced), 0);
  assert.equal(harness.writes.length, 1);
});

test('a late 401 on a direct write leaves the new session active', async () => {
  let respond;
  const harness = makeQueueHarness({ fetchImpl: () => new Promise(resolve => { respond = resolve; }) });
  const pending = harness.context.requestWrite('POST', 'consultations', { clientRequestId: 'request-a' });
  harness.setSession({ id: 'teacher-b' });
  respond(new Response('{"success":false}', { status: 401 }));
  assert.equal((await pending).status, 401);
  assert.equal(harness.context.getSession().id, 'teacher-b');
});

test('offline consultation enqueue is account-scoped and idempotent, and preserves same clientRequestId', () => {
  const harness = makeQueueHarness();
  const payload = { studentId: 's1', content: 'saved locally', clientRequestId: 'stable-id' };
  const first = harness.context.addToSyncQueue('POST', 'consultations', payload);
  const duplicate = harness.context.addToSyncQueue('POST', 'consultations', payload);
  assert.equal(first.success, false);
  assert.equal(first.queued, true);
  assert.equal(duplicate.queueId, first.queueId);
  assert.equal(JSON.parse(harness.store.AP_SYNC_QUEUE).length, 1);
  assert.equal(JSON.parse(harness.store.AP_SYNC_QUEUE)[0].data.clientRequestId, 'stable-id');
});

test('401 and 403 responses retain queued source for the signed-in account', async () => {
  for (const status of [401, 403]) {
    const row = { id: `auth-${status}`, accountId: 'teacher-a', method: 'POST', resource: 'consultations', data: { clientRequestId: `rid-${status}` } };
    const harness = makeQueueHarness({ queue: [row], fetchImpl: async () => new Response('{"success":false}', { status }) });
    const result = await harness.context.processSyncQueue();
    assert.equal(result.authFailure, true);
    assert.deepEqual(JSON.parse(harness.store.AP_SYNC_QUEUE), [row]);
  }
});

test('consultation UI distinguishes pending storage from server success and reuses request ID on retry', () => {
  const student = read('apmath/js/student.js');
  const save = student.slice(student.indexOf('async function handleSaveConsultation(sid)'), student.indexOf('async function generateConsultationAiSummary('));
  assert.match(save, /requestIdField\.dataset\.clientRequestId/);
  assert.match(save, /if \(r\?\.offline && r\?\.queued\)[\s\S]*서버 저장 대기 중/);
  assert.match(save, /if \(r\?\.success\)[\s\S]*상담 기록이 저장되었습니다/);
});

test('manual sync status checks the API and reports result instead of closing blindly', () => {
  const dashboard = read('apmath/js/dashboard.js');
  assert.match(dashboard, /async function refreshOperationConnectionStatus\(\)[\s\S]*api\.checkConnectivity\(\)/);
  assert.match(dashboard, /async function syncQueueFromStatus\(\)[\s\S]*await processSyncQueue\(\)/);
  assert.doesNotMatch(dashboard, /onclick="if\(typeof processSyncQueue==='function'\) processSyncQueue\(\); closeModal\(\);"/);
});
