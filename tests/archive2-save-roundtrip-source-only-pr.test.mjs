// A pull request that changes original exam JS or meta carries only sources; the registrar writes the generated files after the merge.
// The save round trip builds the ignored package shards from the checkout's own sources on a pull request and directly
// projects the exact successfully published source SHA for main. Manual runs keep the strict registered `--package-only` check.
// This test pins that split and shows the pull request path computes the same source projection as `--package-only`
// (a broken exam JS still throws), minus only the comparison with registered bytes. Duplicate questionUid is guarded elsewhere
// (verify-archive-registration in the PR registration projection of ci.yml), unchanged by this split.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(repo, rel), 'utf8').replace(/\r\n/g, '\n');
const workflow = read('.github/workflows/archive2-save-roundtrip.yml');
const builder = read('archive/tools/build-archive2-catalog.mjs');
const bashExecutable = process.platform === 'win32' ? 'C:/Program Files/Git/bin/bash.exe' : 'bash';

function steps(text) {
  const jobStart = text.indexOf('\n  save-round-trip:\n');
  assert.ok(jobStart >= 0, 'save-round-trip job exists');
  const body = text.slice(jobStart);
  const stepsStart = body.indexOf('\n    steps:\n');
  assert.ok(stepsStart >= 0, 'save-round-trip job has steps');
  const stepBody = body.slice(stepsStart);
  return stepBody.split(/\n      - /).slice(1).map(chunk => '- ' + chunk);
}

test('main save test starts after successful student publication and scopes to the source SHA', () => {
  assert.doesNotMatch(workflow, /^  push:/m);
  assert.match(workflow, /^  workflow_run:\n    workflows: \['Archive Pages Release'\]\n    types: \[completed\]\n    branches: \[main\]/m);
  assert.match(workflow, /if: needs\.scope\.outputs\.run_save == 'true'/);
  assert.match(workflow, /SOURCE_RESULT.*github\.event\.workflow_run\.conclusion/);
  assert.match(workflow, /SOURCE_EVENT.*github\.event\.workflow_run\.event/);
  assert.match(workflow, /SOURCE_BRANCH.*github\.event\.workflow_run\.head_branch/);
  assert.match(workflow, /SOURCE_REPOSITORY.*github\.event\.workflow_run\.head_repository\.full_name/);
  assert.match(workflow, /ref: \$\{\{ github\.event_name == 'workflow_run' && github\.event\.workflow_run\.head_sha \|\| github\.sha \}\}/);
  assert.match(workflow, /prepare-student-worktree/);
  assert.match(workflow, /count >= 300/, 'truncated commits must fail open to running the test');
  for (const path of [
    'archive/archive2-*.js', 'archive/workspace.html', 'archive/data/*', 'archive/problem-bank-*.js',
    'archive/tools/build-archive2-catalog.mjs', 'archive/tools/materialize-archive-package-shards.mjs',
    'archive/tools/meta-foundation/question-metadata-format.mjs',
    'archive/meta-foundation-runtime.js', 'archive/mixer-selector.js', 'archive/rpm-middle-toc.js',
    'archive/unit-past-exams-core.js', 'apmath/worker-backup/*',
    'tests/archive2-save-roundtrip.e2e.mjs', 'tests/archive-saved-papers-many-images.test.mjs',
    'tests/helpers/archive2-save-roundtrip-harness.mjs', 'tests/helpers/archive2-scope-harness.cjs',
    '.github/workflows/archive2-save-roundtrip.yml',
  ]) assert.ok(workflow.includes(path), `save-sensitive trigger path missing: ${path}`);
});

test('post-registration scope selection runs only for relevant changes and fails open for truncated commits', t => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'archive2-save-scope-'));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const output = path.join(tmp, 'github-output');
  const scope = workflow.slice(workflow.indexOf('      - name: Check the triggering commit for save-sensitive files'), workflow.indexOf('\n  save-round-trip:\n'));
  const scriptStart = scope.indexOf('        run: |\n');
  assert.ok(scriptStart >= 0);
  const script = scope.slice(scriptStart + '        run: |\n'.length).split('\n').map(line => line.replace(/^ {10}/, '')).join('\n');
  const run = (event, changed = [], result = 'success', overrides = {}) => {
    // The GitHub CLI is replaced with the exact commit path list. No network or production access.
    const bash = 'gh() { printf "%s\\n" "$FAKE_CHANGED_PATHS"; }\n' + script;
    fs.writeFileSync(output, '');
    const response = spawnSync(bashExecutable, ['-c', bash], {
      encoding: 'utf8',
      env: {
        ...process.env,
        EVENT_NAME: event, SOURCE_EVENT: 'push', SOURCE_RESULT: result,
        SOURCE_BRANCH: 'main', SOURCE_REPOSITORY: 'icefoxtail/AP------', ...overrides,
        SOURCE_SHA: 'a'.repeat(40), GITHUB_REPOSITORY: 'icefoxtail/AP------',
        GITHUB_OUTPUT: output, GITHUB_STEP_SUMMARY: '/dev/null',
        FAKE_CHANGED_PATHS: changed.join('\n'),
      },
    });
    assert.equal(response.status, 0, response.stderr);
    return fs.readFileSync(output, 'utf8').match(/run_save=(true|false)/)?.[1];
  };
  assert.equal(run('pull_request'), 'true');
  assert.equal(run('workflow_dispatch'), 'true');
  assert.equal(run('workflow_run', ['docs/readme.md']), 'false');
  assert.equal(run('workflow_run', ['archive/data/question-metadata/v1/sample.json']), 'true');
  assert.equal(run('workflow_run', ['archive/tools/build-archive2-catalog.mjs']), 'true');
  assert.equal(run('workflow_run', ['archive/data/entry.json'], 'success', { SOURCE_BRANCH: 'develop' }), 'false');
  assert.equal(run('workflow_run', ['archive/data/entry.json'], 'success', { SOURCE_REPOSITORY: 'other/repo' }), 'false');
  assert.equal(run('workflow_run', ['archive/data/entry.json'], 'failure'), 'false');
  assert.equal(run('workflow_run', Array.from({ length: 300 }, (_, i) => `docs/${i}.md`)), 'true');
});

test('pull requests use checkout sources, published main uses the student projection, and manual runs retain package-only', () => {
  const prepare = steps(workflow).find(step => /name: Prepare package inputs for the exact test checkout/.test(step));
  assert.ok(prepare);
  assert.match(prepare, /if \[\[ "\$GITHUB_EVENT_NAME" == pull_request \]\]/);
  assert.match(prepare, /node archive\/tools\/build-archive2-catalog\.mjs/);
  assert.match(prepare, /elif \[\[ "\$GITHUB_EVENT_NAME" == workflow_run \]\]/);
  assert.match(prepare, /prepare-student-worktree/);
  assert.match(prepare, /else\n/);
  assert.match(prepare, /archive-registration-writer\.mjs --check/);
  assert.match(prepare, /--package-only/);
  assert.match(prepare, /Registered archive inputs are incomplete/);
});

test('step names stay valid plain YAML scalars (a ": " inside one makes the whole workflow invalid and no job starts)', () => {
  for (const line of workflow.split('\n')) {
    const match = /^\s*(?:- )?name: (.*)$/.exec(line);
    if (match) assert.ok(!/: /.test(match[1]) && !/ #/.test(match[1]), `invalid plain scalar: ${line.trim()}`);
  }
});

test('the package preparation still runs before the real Worker save round trip tests', () => {
  const all = steps(workflow);
  const lastBuild = all.findIndex(s => /name: Prepare package inputs for the exact test checkout/.test(s));
  const e2e = all.findIndex(s => /node --test tests\/archive2-save-roundtrip\.e2e\.mjs/.test(s));
  assert.ok(lastBuild >= 0 && e2e > lastBuild);
  assert.match(workflow, /fetch-depth: 0/);
});

test('the pull request path computes exactly what --package-only computes: the flag only picks the final output branch', () => {
  // Everything before the branch (reading and running every exam source, canonical identity, mixed lookup, manifests) is shared,
  // so a broken exam JS or a duplicate canonical identity stops both. Only the comparison with the registered bytes differs.
  const flagLines = builder.split('\n').map((line, i) => [i + 1, line]).filter(([, line]) => /packageOnly/.test(line));
  assert.equal(flagLines.length, 4, 'packageOnly is declared, guarded against incompatible options, and selects the output branch');
  assert.match(builder, /const packageOnly = process\.argv\.includes\("--package-only"\);/);
  assert.ok(builder.indexOf('if (packageOnly) {') > builder.indexOf('const compactManifestTarget'), 'the branch comes after all computation');
  assert.match(builder, /throw new Error\("duplicate canonical identity"\)/);
  assert.match(builder, /vm\.runInContext\(source, scope, \{ filename: file, timeout: 3000 \}\)/);
  const defaultBranch = builder.slice(builder.indexOf('} else {\n  const writeOutput ='));
  assert.match(defaultBranch, /writeOutput\(mixedContextTarget, mixedContextText\)/);
  assert.match(defaultBranch, /mixedSourceShardTexts/);
  assert.match(defaultBranch, /mixedUidBucketTexts/);
  assert.ok(!/process\.argv\.includes\("--pull-request"\)|GITHUB_EVENT_NAME/.test(builder), 'no per-event branch inside the tool');
});
