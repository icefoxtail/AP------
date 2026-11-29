'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.join(__dirname, '..');
const workflow = name => fs.readFileSync(path.join(root, '.github/workflows', `${name}.yml`), 'utf8').replace(/\r\n/g, '\n');
const gate = workflow('archive-pages-live-audit-gate');
const runBlock = gate.split('        run: |\n')[1].trimEnd().split('\n').map(line => line.slice(10)).join('\n');

test('the live-audit signal skips confirmed no-deploy attempts and keeps audits on ambiguity', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pages-live-audit-gate-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const cases = [
    { runId: '123', attempt: '2', outcome: 'skipped', exit: '0', audit: 'false', apiCalled: true },
    { runId: '123', attempt: '2', outcome: 'success', exit: '0', audit: 'true', apiCalled: true },
    { runId: '123', attempt: '2', outcome: 'unknown', exit: '0', audit: 'true', apiCalled: true },
    { runId: '123', attempt: '2', outcome: 'skipped', exit: '1', audit: 'true', apiCalled: true },
    { runId: '123', attempt: '', outcome: 'skipped', exit: '0', audit: 'true', apiCalled: false },
  ];
  const fixture = 'gh() { printf "%s\\n" "$@" > "$TRACE_FILE"; printf "%s\\n" "$FIXTURE_OUTCOME"; return "$FIXTURE_EXIT"; }';
  for (const [index, config] of cases.entries()) {
    const output = path.join(dir, `output-${index}`);
    const trace = path.join(dir, `trace-${index}`);
    const run = spawnSync('bash', ['-e', '-c', `${fixture}\n${runBlock}`], {
      cwd: root, encoding: 'utf8', env: { ...process.env, GITHUB_OUTPUT: output, TRACE_FILE: trace,
        RELEASE_RUN_ID: config.runId, RELEASE_RUN_ATTEMPT: config.attempt, GITHUB_REPOSITORY: 'owner/repo',
        FIXTURE_OUTCOME: config.outcome, FIXTURE_EXIT: config.exit }
    });
    assert.equal(run.status, 0, run.stderr || String(run.error || ''));
    assert.equal(fs.readFileSync(output, 'utf8').trim(), `audit=${config.audit}`);
    assert.equal(fs.existsSync(trace), config.apiCalled);
    if (config.apiCalled) assert.match(fs.readFileSync(trace, 'utf8'), /repos\/owner\/repo\/actions\/runs\/123\/attempts\/2\/jobs\?per_page=100/);
  }
});

test('a skipped deployment does not reserve the browser jobs’ concurrency groups', () => {
  for (const name of ['apmath-g7-toc-ux', 'g7-student-live', 'g8-g9-student-live', 'high-lab-student-live']) {
    const yaml = workflow(name);
    assert.doesNotMatch(yaml, /^concurrency:/m, name);
    assert.match(yaml, /needs: release-activity\n\s+if:.*!cancelled\(\).*needs\.release-activity\.outputs\.audit != 'false'/, name);
    assert.match(yaml, /uses: \.\/\.github\/workflows\/archive-pages-live-audit-gate\.yml/, name);
  }
  assert.match(workflow('high-lab-student-live'), /group: high-school-student-live-\$\{\{ matrix\.course \}\}/);
});
