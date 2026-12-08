(function (root, factory) {
    const api = factory();
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.ArchiveCounselStore = api;
})(globalThis, function () {
    'use strict';

    const copy = value => JSON.parse(JSON.stringify(value));
    const identity = value => ({
        session_id: String(value.session_id || ''),
        assignment_id: String(value.assignment_id || ''),
        student_id: String(value.student_id || '')
    });
    const keyOf = value => JSON.stringify(Object.values(identity(value)));
    const busy = row => Boolean(row.loading || row.saving || row.publishing);
    const dirty = row => row.memo !== row.savedMemo;
    function failure(reply, fallback) {
        const error = new Error(reply?.message || reply?.error || fallback);
        error.code = reply?.code || '';
        error.status = reply?.status || 0;
        return error;
    }

    function create(request, changed = () => {}, makeId = () => globalThis.crypto.randomUUID()) {
        const rows = new Map();
        const publications = new Map();
        function state(context) {
            const key = keyOf(context);
            if (!rows.has(key)) rows.set(key, {
                context: identity(context), memo: '', savedMemo: '', version: 0, updatedAt: '',
                loaded: false, status: 'clean', message: '', published: [], remote: null,
                loading: null, saving: null, publishing: null, pendingPublication: null
            });
            return rows.get(key);
        }
        const notify = row => changed(row.context, row);
        const query = row => new URLSearchParams(row.context).toString();
        const matches = (row, published) => [1, 2].includes(published?.snapshot?.schema_version) &&
            published.snapshot.entry?.session?.id === row.context.session_id &&
            published.snapshot.entry?.session?.studentId === row.context.student_id &&
            published.snapshot.entry?.pack?.assignment?.id === row.context.assignment_id;
        const mergePublished = (row, publication) => {
            row.published = [publication, ...row.published.filter(item => item.id !== publication.id)];
            if (publication.snapshot) publications.set(keyOf(row.context) + ':' + publication.id, publication);
        };

        function load(context, reviewConflict = false) {
            const row = state(context);
            if (row.loading) return row.loading;
            if (row.loaded && (row.saving || row.publishing)) return Promise.resolve(row);
            if (row.loaded && !reviewConflict) return Promise.resolve(row);
            row.status = 'loading';
            row.message = '';
            const work = Promise.resolve().then(() => request('GET', 'counsel-reports?' + query(row))).then(reply => {
                if (reply?.success !== true || !Array.isArray(reply.published)) throw failure(reply, '저장된 상담을 불러오지 못했습니다.');
                const draft = reply.draft || { memo: '', version: 0, updated_at: '' };
                if (typeof draft.memo !== 'string' || !Number.isInteger(draft.version) || draft.version < 0) {
                    throw new Error('저장된 상담 내용을 확인하지 못했습니다.');
                }
                row.published = reply.published;
                if (reviewConflict && row.loaded && dirty(row)) {
                    row.remote = draft;
                    row.status = 'conflict';
                    row.message = '작성한 의견을 유지했습니다. 저장된 의견과 비교한 뒤 사용할 내용을 골라 주세요.';
                } else {
                    const edited = dirty(row);
                    row.savedMemo = draft.memo;
                    row.version = draft.version;
                    row.updatedAt = draft.updated_at || '';
                    if (!edited) row.memo = draft.memo;
                    row.status = dirty(row) ? 'dirty' : row.version ? 'saved' : 'clean';
                    row.message = edited && draft.memo ? '불러온 의견을 덮어쓰지 않도록 작성 중인 내용을 유지했습니다.' : '';
                }
                row.loaded = true;
                return row;
            }).catch(error => {
                row.status = 'error';
                row.message = '저장된 상담을 불러오지 못했습니다. 작성한 의견은 그대로 있습니다. 다시 불러와 주세요.';
                throw error;
            }).finally(() => { row.loading = null; notify(row); });
            row.loading = work;
            notify(row);
            return work;
        }

        function edit(context, value) {
            const row = state(context);
            row.memo = String(value).slice(0, 180);
            if (!busy(row) && row.status !== 'conflict') {
                row.status = dirty(row) ? 'dirty' : row.version ? 'saved' : 'clean';
                row.message = '';
            }
            notify(row);
            return row;
        }

        function resolveConflict(context, useSaved) {
            const row = state(context);
            if (!row.remote) return false;
            row.savedMemo = row.remote.memo;
            row.version = row.remote.version;
            row.updatedAt = row.remote.updated_at || '';
            if (useSaved) row.memo = row.remote.memo;
            row.remote = null;
            row.status = dirty(row) ? 'dirty' : 'saved';
            row.message = '';
            notify(row);
            return true;
        }

        function save(context, fromPublication = false) {
            const row = state(context);
            if (row.saving) return row.saving;
            if (row.publishing && !fromPublication) return Promise.reject(new Error('발행본을 보관하는 중입니다.'));
            const work = Promise.resolve().then(async () => {
                if (!row.loaded) await load(context);
                if (row.status === 'conflict') throw failure({ code: 'conflict', status: 409 }, '저장된 의견을 먼저 확인해 주세요.');
                if (row.version && !dirty(row)) return row;
                const memo = row.memo;
                const expected = row.version;
                row.status = 'saving';
                row.message = '';
                notify(row);
                const reply = await request('POST', 'counsel-reports/draft', {
                    ...row.context, memo, expected_version: expected
                });
                if (reply?.success !== true) throw failure(reply, '상담을 저장하지 못했습니다.');
                const draft = reply.draft;
                if (!draft || draft.memo !== memo || !Number.isInteger(draft.version) || draft.version < 1) {
                    throw new Error('저장 결과를 확인하지 못했습니다.');
                }
                row.savedMemo = memo;
                row.version = draft.version;
                row.updatedAt = draft.updated_at || '';
                row.status = dirty(row) ? 'dirty' : 'saved';
                row.message = dirty(row) ? '저장 중 추가로 작성한 의견이 있습니다.' : '';
                return row;
            }).catch(error => {
                row.status = error.code === 'conflict' || error.status === 409 ? 'conflict' : 'error';
                row.message = row.status === 'conflict'
                    ? '다른 화면에서 상담이 변경됐습니다. 내 의견은 유지했으니 저장된 의견을 확인해 주세요.'
                    : '상담을 저장하지 못했습니다. 작성한 의견을 유지했습니다. 다시 저장해 주세요.';
                throw error;
            }).finally(() => { row.saving = null; notify(row); });
            row.saving = work;
            return work;
        }

        function publish(context, snapshot) {
            const row = state(context);
            if (row.publishing) return row.publishing;
            const work = Promise.resolve().then(async () => {
                if (!row.pendingPublication) {
                    await save(context, true);
                    if (dirty(row) || snapshot.memo !== row.memo) throw new Error('의견이 변경됐습니다. 다시 보관해 주세요.');
                    row.pendingPublication = {
                        ...row.context, expected_version: row.version, request_id: makeId(), snapshot: copy(snapshot)
                    };
                }
                row.status = 'publishing';
                row.message = '';
                notify(row);
                const reply = await request('POST', 'counsel-reports/publish', row.pendingPublication);
                if (reply?.success !== true) {
                    const error = failure(reply, '발행 결과를 확인하지 못했습니다.');
                    // A definite rejection did not publish. A lost/unknown response must
                    // keep the original request and snapshot for an idempotent retry.
                    if (error.status >= 400 && error.status < 500) row.pendingPublication = null;
                    throw error;
                }
                const published = reply.published;
                if (!published?.id || !matches(row, published)) throw new Error('선택한 응시의 발행 결과를 확인하지 못했습니다.');
                mergePublished(row, published);
                row.pendingPublication = null;
                row.status = dirty(row) ? 'dirty' : 'published';
                row.message = published.snapshot.memo === row.memo
                    ? '당시 결과와 의견을 발행본으로 보관했습니다.'
                    : '이전 요청의 발행본을 확인했습니다. 이후 작성한 의견은 아직 발행하지 않았습니다.';
                return published;
            }).catch(error => {
                row.status = error.code === 'conflict' || error.status === 409 ? 'conflict' : 'error';
                row.message = row.status === 'conflict'
                    ? '저장된 의견이 변경됐습니다. 내 의견을 유지했으니 확인한 뒤 다시 보관해 주세요.'
                    : row.pendingPublication
                        ? '발행 결과를 확인하지 못했습니다. 다시 누르면 같은 요청의 결과를 확인합니다.'
                        : '발행본을 보관하지 못했습니다. 의견을 확인하고 다시 시도해 주세요.';
                throw error;
            }).finally(() => { row.publishing = null; notify(row); });
            // save() is allowed to run as the first part of this operation.
            row.publishing = work;
            return work;
        }

        async function publication(context, id) {
            const row = state(context);
            const key = keyOf(context) + ':' + id;
            if (publications.has(key)) return publications.get(key);
            const reply = await request('GET', 'counsel-reports/published/' + encodeURIComponent(id) + '?' + query(row));
            if (reply?.success !== true || !reply.published?.snapshot) throw failure(reply, '발행본을 불러오지 못했습니다.');
            if (!matches(row, reply.published)) {
                throw new Error('선택한 응시의 발행본을 확인하지 못했습니다.');
            }
            publications.set(key, reply.published);
            return reply.published;
        }

        return { state, load, edit, save, publish, publication, resolveConflict,
            hasUnsaved: () => [...rows.values()].some(row => dirty(row) || row.saving || row.publishing || row.pendingPublication),
            busy, dirty, keyOf };
    }
    return { create, keyOf };
});
