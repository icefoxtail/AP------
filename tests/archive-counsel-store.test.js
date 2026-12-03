const test = require('node:test');
const assert = require('node:assert/strict');
const Store = require('../apmath/js/archive-counsel-store.js');

const a = { session_id: 'attempt-a', assignment_id: 'assignment-a', student_id: 'student-1' };
const b = { session_id: 'attempt-b', assignment_id: 'assignment-b', student_id: 'student-1' };
const deferred = () => { let resolve; const promise = new Promise(r => { resolve = r; }); return { promise, resolve }; };
const tick = () => new Promise(resolve => setImmediate(resolve));
const snapshot = (context, memo) => ({ schema_version: 1, memo, entry: {
    session: { id: context.session_id, studentId: context.student_id }, pack: { assignment: { id: context.assignment_id } }
} });

function database() {
    const drafts = new Map();
    const publications = new Map();
    const request = async (method, path, body) => {
        const context = method === 'GET' ? Object.fromEntries(new URLSearchParams(path.split('?')[1])) : body;
        const key = Store.keyOf(context);
        if (method === 'GET') return { success: true, draft: drafts.get(key) || null,
            published: [...publications.values()].filter(row => row.snapshot.entry.session.id === context.session_id) };
        if (path.endsWith('/draft')) {
            const current = drafts.get(key);
            if ((current?.version || 0) !== body.expected_version && current?.memo !== body.memo) {
                return { success: false, status: 409, code: 'conflict' };
            }
            const draft = current?.memo === body.memo ? current : { memo: body.memo, version: (current?.version || 0) + 1, updated_at: '2026-12-03T08:00:00Z' };
            drafts.set(key, draft);
            return { success: true, draft };
        }
        if (!publications.has(body.request_id)) publications.set(body.request_id, {
            id: body.request_id, created_at: '2026-12-03T08:00:00Z', snapshot: structuredClone(body.snapshot)
        });
        return { success: true, published: publications.get(body.request_id) };
    };
    return { drafts, publications, request };
}

test('same student and file keep A/B drafts separate across a new screen', async () => {
    const db = database();
    const first = Store.create(db.request);
    await first.load(a); first.edit(a, 'A의 50점 상담'); await first.save(a);
    await first.load(b); first.edit(b, 'B의 0점 상담'); await first.save(b);
    const reopened = Store.create(db.request);
    await Promise.all([reopened.load(a), reopened.load(b)]);
    assert.equal(reopened.state(a).memo, 'A의 50점 상담');
    assert.equal(reopened.state(b).memo, 'B의 0점 상담');
    assert.equal(reopened.hasUnsaved(), false);
});

test('late A response cannot replace B typing or typing started before the first read', async () => {
    const slow = deferred();
    const store = Store.create(async (_, path) => path.includes('attempt-a') ? slow.promise :
        { success: true, draft: null, published: [] });
    const loadingA = store.load(a);
    await store.load(b); store.edit(b, 'B에서 작성 중');
    store.edit(a, '응답 전 작성');
    slow.resolve({ success: true, draft: { memo: '예전 A 의견', version: 7 }, published: [] });
    await loadingA;
    assert.equal(store.state(a).memo, '응답 전 작성');
    assert.equal(store.state(a).savedMemo, '예전 A 의견');
    assert.equal(store.state(b).memo, 'B에서 작성 중');
    assert.equal(store.state(b).version, 0);
});

test('typing while a save is in flight stays dirty and is not overwritten by the response', async () => {
    const db = database();
    const slow = deferred();
    const store = Store.create((method, path, body) => method === 'POST' ? slow.promise : db.request(method, path, body));
    await store.load(a); store.edit(a, '먼저 저장한 의견');
    const saving = store.save(a);
    await tick(); store.edit(a, '그 뒤에 추가한 의견');
    slow.resolve({ success: true, draft: { memo: '먼저 저장한 의견', version: 1 } });
    await saving;
    assert.equal(store.state(a).memo, '그 뒤에 추가한 의견');
    assert.equal(store.state(a).savedMemo, '먼저 저장한 의견');
    assert.equal(store.state(a).status, 'dirty');
});

test('409 preserves my draft, shows the other saved draft, and only rebases after a choice', async () => {
    const db = database();
    const left = Store.create(db.request); const right = Store.create(db.request);
    await Promise.all([left.load(a), right.load(a)]);
    left.edit(a, '다른 화면의 의견'); await left.save(a);
    right.edit(a, '내가 작성한 의견');
    await assert.rejects(right.save(a));
    assert.equal(right.state(a).status, 'conflict');
    assert.equal(right.state(a).memo, '내가 작성한 의견');
    await right.load(a, true);
    assert.equal(right.state(a).remote.memo, '다른 화면의 의견');
    assert.equal(right.state(a).version, 0);
    assert.equal(db.drafts.get(Store.keyOf(a)).memo, '다른 화면의 의견');
    right.resolveConflict(a, false); await right.save(a);
    assert.equal(db.drafts.get(Store.keyOf(a)).memo, '내가 작성한 의견');
    assert.equal(db.drafts.get(Store.keyOf(a)).version, 2);
});

test('lost publish response retries the same request and immutable snapshot once', async () => {
    const db = database(); let lose = true; const sent = [];
    const store = Store.create(async (method, path, body) => {
        const result = await db.request(method, path, body);
        if (path.endsWith('/publish')) {
            sent.push(structuredClone(body));
            if (lose) { lose = false; throw new Error('lost response'); }
        }
        return result;
    }, () => {}, () => 'publication-request-1');
    await store.load(a); store.edit(a, '발행 당시 의견');
    const original = snapshot(a, '발행 당시 의견');
    await assert.rejects(store.publish(a, original));
    original.memo = '나중에 바뀐 원본 객체'; store.edit(a, '발행 후 작성한 의견');
    const record = await store.publish(a, snapshot(a, '발행 후 작성한 의견'));
    assert.equal(sent.length, 2);
    assert.deepEqual(sent[0], sent[1]);
    assert.equal(db.publications.size, 1);
    assert.equal(record.snapshot.memo, '발행 당시 의견');
    assert.equal(store.state(a).memo, '발행 후 작성한 의견');
    assert.equal(store.state(a).status, 'dirty');
    assert.equal(store.state(a).pendingPublication, null);
});

test('double save and double publish share one in-flight operation', async () => {
    const db = database(); let publishedCalls = 0;
    const store = Store.create(async (method, path, body) => {
        if (path.endsWith('/publish')) publishedCalls++;
        return db.request(method, path, body);
    }, () => {}, () => 'one-request');
    await store.load(a); store.edit(a, '확인할 의견');
    const saving = store.save(a);
    assert.equal(store.save(a), saving);
    await saving;
    const publishing = store.publish(a, snapshot(a, '확인할 의견'));
    assert.equal(store.publish(a, snapshot(a, '확인할 의견')), publishing);
    await publishing;
    assert.equal(publishedCalls, 1);
    assert.equal(store.hasUnsaved(), false);
});
