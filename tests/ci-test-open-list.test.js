// tools/ci/test-open-list.mjs: the CI open list compares this run's failures with the latest main list
// (new / still open / resolved), keeps the first-seen commit, and never blocks (exit code 0).
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const tool = path.join(root, 'tools/ci/test-open-list.mjs');
const load = () => import(require('node:url').pathToFileURL(tool).href);
const shard = (index, failed, failedDetail = {}, of = 2) => ({
  schema: 'archive-test-shard-result-v1', shard: index, of, mode: 'full', total: 3, fullTotal: 3 * of,
  passed: 3 - failed.length, failed, knownFailed: [], failedDetail
});

test('new, still open and resolved are told apart; first-seen commit is kept', async () => {
  const { buildOpenList, compareOpenLists, renderMarkdown } = await load();
  const baseline = buildOpenList({ results: [shard(1, ['tests/a.test.js', 'tests/b.test.js', 'tests/gone.test.js'], {}, 1)], sha: 'old0000000aaa' });
  const current = buildOpenList({
    results: [shard(2, ['tests/new.test.js'], { 'tests/new.test.js': { exit: 'exit 1' } }), shard(1, ['tests/a.test.js', 'tests/b.test.js'])],
    sha: 'new0000000bbb', baseline,
  });
  const cmp = compareOpenLists(current, baseline);
  assert.strictEqual(cmp.baselineAvailable, true);
  assert.deepStrictEqual(cmp.added.map(e => e.test), ['tests/new.test.js']);
  assert.deepStrictEqual(cmp.kept.map(e => e.test), ['tests/a.test.js', 'tests/b.test.js']);
  assert.deepStrictEqual(cmp.resolved.map(e => e.test), ['tests/gone.test.js']);
  assert.strictEqual(cmp.kept[0].firstSeenSha, 'old0000000aaa', 'a still-open failure keeps the commit where it was first seen');
  assert.strictEqual(cmp.added[0].firstSeenSha, 'new0000000bbb');
  assert.strictEqual(cmp.added[0].exit, 'exit 1');
  const md = renderMarkdown(cmp, { sha: current.sha, baselineSha: baseline.sha });
  assert.match(md, /#### New: 1/);
  assert.match(md, /#### Still open: 2/);
  assert.match(md, /#### Resolved: 1/);
});

test('missing, duplicate and scoped shards cannot resolve prior failures', async () => {
  const { buildOpenList, compareOpenLists, renderMarkdown } = await load();
  const baseline = buildOpenList({ results: [shard(1, ['tests/old.test.js'], {}, 1)], sha: 'main' });
  const first = shard(1, ['tests/new.test.js']);
  const second = shard(2, []);
  for (const results of [[], [first], [first, first], [first, { ...second, mode: 'scoped' }], [first, { ...second, fullTotal: 7 }]]) {
    const current = buildOpenList({ results });
    const compared = compareOpenLists(current, baseline);
    assert.strictEqual(current.coverageComplete, false);
    assert.deepStrictEqual(compared.resolved, []);
    assert.match(renderMarkdown(compared), /Resolution was not assessed/);
    assert.doesNotMatch(renderMarkdown(compared), /#### Resolved/);
  }
  const invalidBaseline = { ...baseline, coverageComplete: false };
  assert.strictEqual(compareOpenLists(buildOpenList({ results: [first, second] }), invalidBaseline).baselineAvailable, false);
});

test('no baseline: list only, no comparison', async () => {
  const { buildOpenList, compareOpenLists, renderMarkdown } = await load();
  const current = buildOpenList({ results: [shard(1, ['tests/a.test.js'])], sha: 'abc' });
  for (const baseline of [null, { schema: 'something-else' }]) {
    const cmp = compareOpenLists(current, baseline);
    assert.strictEqual(cmp.baselineAvailable, false);
    assert.deepStrictEqual(cmp.added, []);
    assert.deepStrictEqual(cmp.kept.map(e => e.test), ['tests/a.test.js']);
    assert.match(renderMarkdown(cmp), /without comparison/);
  }
});

test('CLI writes open-list.json, warns only for new failures, and exits 0 even on bad input', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'open-list-'));
  try {
    const shards = path.join(dir, 'shards');
    fs.mkdirSync(path.join(shards, 'test-shard-1'), { recursive: true });
    fs.writeFileSync(path.join(shards, 'test-shard-1', 'r.json'), JSON.stringify(shard(1, ['tests/a.test.js', 'tests/new.test.js'])));
    const baseline = path.join(dir, 'base.json');
    fs.writeFileSync(baseline, JSON.stringify({ schema: 'archive-test-open-list-v1', sha: 'base', coverageComplete: true, entries: [{ test: 'tests/a.test.js', firstSeenSha: 'base' }] }));
    const out = path.join(dir, 'out', 'open-list.json');
    const summary = path.join(dir, 'summary.md');
    const run = spawnSync(process.execPath, [tool, '--dir', shards, '--baseline', baseline, '--sha', 'head', '--out', out, '--summary', summary, '--warn-new'], { encoding: 'utf8' });
    assert.strictEqual(run.status, 0, run.stderr);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(out, 'utf8')).entries.map(e => e.test), ['tests/a.test.js', 'tests/new.test.js']);
    assert.deepStrictEqual(run.stdout.split('\n').filter(l => l.startsWith('::warning')), ['::warning title=New test failure (not on main)::tests/new.test.js']);
    assert.match(fs.readFileSync(summary, 'utf8'), /#### New: 1/);
    const baselineOut = path.join(dir, 'publishable.json');
    const partial = spawnSync(process.execPath, [tool, '--dir', shards, '--out', baselineOut, '--complete-only'], { encoding: 'utf8' });
    assert.strictEqual(partial.status, 0);
    assert.strictEqual(fs.existsSync(baselineOut), false, 'a missing shard must not replace the main baseline');
    fs.writeFileSync(path.join(shards, 'test-shard-1', 'r.json'), JSON.stringify(shard(1, [], {}, 1)));
    const complete = spawnSync(process.execPath, [tool, '--dir', shards, '--out', baselineOut, '--complete-only'], { encoding: 'utf8' });
    assert.strictEqual(complete.status, 0);
    assert.strictEqual(JSON.parse(fs.readFileSync(baselineOut, 'utf8')).coverageComplete, true);
    const broken = spawnSync(process.execPath, [tool, '--dir', path.join(dir, 'missing'), '--baseline', path.join(dir, 'missing.json'), '--out', path.join(out, 'x', 'y')], { encoding: 'utf8' });
    assert.strictEqual(broken.status, 0, 'the open list never blocks');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});


test('only exact current-run shard jobs produce links; absent or ambiguous metadata preserves the report', async () => {
  const { shardJobLinks, buildOpenList, compareOpenLists, renderMarkdown } = await load();
  const ctx = { server: 'https://github.com', repository: 'owner/repo', runId: '123' };
  const job = { name: 'test (shard 1/5)', id: 99, run_id: 123, status: 'completed', html_url: 'https://github.com/owner/repo/actions/runs/123/job/99' };
  const links = shardJobLinks({total_count: 1, jobs: [job]}, ctx);
  assert.strictEqual(shardJobLinks({total_count: 4, jobs: [job, null, 42, 'invalid']}, ctx).get(1), job.html_url);
  assert.strictEqual(shardJobLinks({total_count: 2, jobs: [null, 42]}, ctx).size, 0);
  const current = buildOpenList({ results: [shard(1, ['tests/a.test.js'])] });
  assert.match(renderMarkdown(compareOpenLists(current, null), {jobLinks: links}), /\[1\]\(https:\/\/github\.com\/owner\/repo\/actions\/runs\/123\/job\/99\)/);
  for (const bad of [null, {total_count: 2, jobs: [job]}, {total_count: 2, jobs: [job, job]},
    {total_count: 1, jobs: [{...job, html_url: 'https://evil.invalid/owner/repo/actions/runs/123/job/99'}]},
    {total_count: 1, jobs: [{...job, run_id: 124}]}, {total_count: 1, jobs: [{...job, name: 'Test (shard 1/5)'}]}]) {
    assert.strictEqual(shardJobLinks(bad, ctx).size, 0);
  }
  assert.match(renderMarkdown(compareOpenLists(current, null), {jobLinks: shardJobLinks(null, ctx)}), /\| 1 \|/);
});
