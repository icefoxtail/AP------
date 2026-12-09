const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const core = readFileSync(path.join(__dirname, '../apmath/js/core.js'), 'utf8');
const loadSource = core.slice(core.indexOf('function renderInitialDataError('), core.indexOf('async function refreshDataOnly('));

function bootstrap(data) {
    const paragraph = {};
    const button = { addEventListener(_, listener) { this.retry = listener; } };
    const root = { querySelector: selector => selector === 'p' ? paragraph : button };
    const requested = [];
    const ctx = {
        state: { ui: {} },
        document: { querySelector: () => null, getElementById: id => id === 'app-root' ? root : null },
        getSession: () => ({ id: 'teacher', name: 'Teacher', role: 'teacher' }),
        api: { async get(resource) { requested.push(resource); return data; } },
        toast() {},
        notifyApiFailure() {}
    };
    vm.createContext(ctx);
    vm.runInContext(loadSource, ctx);
    return { load: ctx.loadData, root, paragraph, button, requested };
}

test('initial data quota failure shows the KST retry time and allows a manual retry', async () => {
    const retryAt = new Date(Date.now() + 86400000);
    retryAt.setUTCHours(0, 0, 0, 0);
    const { load, root, paragraph, button, requested } = bootstrap({ error: 'database_read_limit', retryAt: retryAt.toISOString() });
    await load(true);
    assert.match(root.innerHTML, /role="alert"/);
    assert.match(paragraph.textContent, /한국시간 .*09:00부터/);
    await button.retry();
    assert.deepEqual(requested, ['initial-data', 'initial-data']);
    assert.equal(button.disabled, false);
});

test('ordinary refresh failures and unauthorized responses keep the current screen', async () => {
    const refresh = bootstrap({ error: 'Internal server error' });
    await refresh.load(false);
    assert.equal(refresh.root.innerHTML, undefined);

    const unauthorized = bootstrap({ error: 'unauthorized', status: 401 });
    await unauthorized.load(true);
    assert.equal(unauthorized.root.innerHTML, undefined);
});
