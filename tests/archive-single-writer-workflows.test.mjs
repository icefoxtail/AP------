import { gitBash } from "../tools/ci/git-push-derived-with-retry.mjs";
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { classifyRegistrationFailure, issueBody, shouldTriage } from '../tools/ci/archive-registration-assistant.mjs';
import { admitDigest, nextDigest, registrationAdvance } from '../tools/ci/archive-registration-continuation.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const workflow = name => fs.readFileSync(path.join(root, '.github/workflows', name), 'utf8');
const preview = workflow('archive-meta-preview.yml');
const writer = workflow('archive-main-auto-meta.yml');
const pages = workflow('archive-pages-release.yml');
const problemBankMeta = workflow('problem-bank-meta.yml');
const compatibility = workflow('archive-reviewed-exam-meta-register.yml');
const legacy = workflow('archive-reviewed-apply.yml');
const assistant = workflow('archive-registration-assistant.yml');
const bash = gitBash();

test('registration assistant diagnoses one SVG source blocker without copying arbitrary logs into issues', () => {
  const finding = classifyRegistrationFailure('secret=DO_NOT_COPY SVG_STUDENT_LANGUAGE_CONTRACT_FAIL:assets/images/21_팔마중/q23.svg:SVG_SCALE_GUIDANCE_FORBIDDEN@title\\n');
  assert.deepEqual({ type: finding.type, code: finding.code, asset: finding.asset, location: finding.location },
    { type: 'SOURCE_VALIDATION', code: 'SVG_SCALE_GUIDANCE_FORBIDDEN', asset: 'archive/assets/images/21_팔마중/q23.svg', location: 'title' });
  const body = issueBody({ id: 123, repository: 'o/r' }, { id: 456, name: 'register' }, finding);
  assert.match(body, /SVG_SCALE_GUIDANCE_FORBIDDEN/);
  assert.doesNotMatch(body, /DO_NOT_COPY/);
  assert.match(body, /actions\/runs\/123\/job\/456/);
});

test('registration assistant ignores stale and pull-request workflow runs', () => {
  const newest = { id: 42 };
  assert.equal(shouldTriage({ id: 41, head_branch: 'main', event: 'push' }, newest), false);
  assert.equal(shouldTriage({ id: 42, head_branch: 'main', event: 'pull_request' }, newest), false);
  assert.equal(shouldTriage({ id: 42, head_branch: 'main', event: 'push' }, newest), true);
  assert.equal(classifyRegistrationFailure('NATIVE_COMMAND_FAILED:sharedDb:1').location, 'sharedDb');
  const korean = classifyRegistrationFailure('SVG_ACCESSIBILITY_KOREAN_REQUIRED:assets/images/21_매산중_2학기_기말_중3_기출/q10-solution.svg');
  assert.equal(korean.code, 'SVG_ACCESSIBILITY_KOREAN_REQUIRED');
  assert.equal(korean.asset, 'archive/assets/images/21_매산중_2학기_기말_중3_기출/q10-solution.svg');
});

test('registration assistant only triages and never launches or bypasses the registration writer', () => {
  assert.match(assistant, /workflow_run:/);
  assert.match(assistant, /issues: write/);
  assert.doesNotMatch(assistant, /archive-registration-writer\.mjs|gh workflow run|--force/);
  const invoked = spawnSync(process.execPath, ['tools/ci/archive-registration-assistant.mjs'],
    { cwd: root, encoding: 'utf8', env: { ...process.env, GITHUB_REPOSITORY: '' } });
  assert.equal(invoked.status, 1, 'the assistant CLI must execute instead of silently doing nothing');
  assert.match(invoked.stderr, /GITHUB_REPOSITORY required/);
});

// Read only the small YAML blocks under test; execution below uses the workflow's actual shell.
function job(text, id) {
  const lines = text.slice(text.indexOf('\njobs:\n') + 7).split('\n');
  const start = lines.indexOf(`  ${id}:`);
  assert.notEqual(start, -1, `missing job ${id}`);
  let end = start + 1;
  while (end < lines.length && !/^  [\w-]+:/.test(lines[end])) end++;
  return lines.slice(start, end).join('\n');
}
function step(text, selector) {
  const blocks = text.split(/(?=^      - )/m).filter(block => /^      - /m.test(block));
  const found = blocks.filter(block => selector.test(block));
  assert.equal(found.length, 1, `expected one step matching ${selector}`);
  return found[0];
}
function shell(block) {
  const lines = block.split('\n');
  const start = lines.findIndex(line => /^        run: \|$/.test(line));
  assert.notEqual(start, -1, 'expected a literal shell block');
  const result = [];
  for (const line of lines.slice(start + 1)) {
    if (line.trim() && !line.startsWith('          ')) break;
    result.push(line.slice(10));
  }
  return result.join('\n');
}
function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-writer-workflow-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const put = (rel, content, mode) => {
    const file = path.join(dir, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content, mode ? { mode } : undefined);
    return file;
  };
  const read = rel => fs.existsSync(path.join(dir, rel)) ? fs.readFileSync(path.join(dir, rel), 'utf8') : '';
  const pathSeparator = process.platform === 'win32' ? ';' : ':';
  const env = { ...process.env, PATH: `${path.join(dir, 'bin')}${pathSeparator}${process.env.PATH}`,
    GITHUB_OUTPUT: path.join(dir, 'output'), GITHUB_STEP_SUMMARY: path.join(dir, 'summary'),
    WRITER_WORK_DIR: path.join(dir, 'writer'), COMMAND_TRACE: path.join(dir, 'command-trace') };
  const run = (script, extra = {}) => spawnSync(bash, ['--noprofile', '--norc', '-e', '-o', 'pipefail', '-c', script],
    { cwd: dir, encoding: 'utf8', env: { ...env, ...extra } });
  return { dir, put, read, env, run };
}
const git = (dir, ...args) => execFileSync('git', args, { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

test('only the serialized post-publication writer persists shared outputs, using one retryable transaction', () => {
  const register = job(writer, 'register');
  assert.match(register, /github\.event_name == 'workflow_run'/);
  assert.match(register, /workflow_run\.head_sha/);
  assert.match(register, /ARCHIVE_REGISTRATION_MODE: \$\{\{ github\.event_name == 'workflow_run' && 'merge' \|\| 'digest' \}\}/);
  assert.doesNotMatch(register, /needs: classify|needs\.classify/);
  assert.doesNotMatch(writer, /^  push:\n/m, 'main source pushes publish through Pages before starting this writer');
  assert.match(register, /permissions:\n      contents: write\n      actions: write/);
  assert.match(register, /group: archive-reviewed-exam-meta-register-main\n      cancel-in-progress: false/);
  const lock = register.split('    concurrency:\n')[1].split('    steps:')[0];
  assert.match(lock, /^      queue: max$/m, 'automatic continuations must not replace a waiting scoped registration');
  assert.equal((lock.match(/^      group:/gm) || []).length, 1, 'all registration modes share one lock');
  assert.doesNotMatch(pages, /queue: max/, 'do not accumulate costly Pages transfers');
  assert.equal((register.match(/node tools\/ci\/git-push-derived-with-retry\.mjs/g) || []).length, 1, 'one registration transaction is persisted');
  assert.doesNotMatch(register, /prepare_required|persist_required|publish_required|--required-only/);
  assert.match(register, /--paths-file "\$WRITER_WORK_DIR\/commit\.paths"/);
  assert.doesNotMatch(register, /--regenerate|--reapply-check|--race-fetch-scope|--unrelated-range/);
  assert.equal((register.match(/--remote origin --branch main --max-attempts 4/g) || []).length, 1, 'the one save allows four cheap write-onto-the-new-tip attempts');
  // A digest run whose write lost a race queues one fresh digest retry.
  const requeue = step(register, /^      - name: Queue another registration run when nothing could be pushed$/m);
  assert.match(requeue, /github\.event_name == 'workflow_dispatch' \|\| github\.event_name == 'schedule'/);
  assert.match(requeue, /steps\.persist\.outputs\.result/);
  assert.doesNotMatch(requeue, /steps\.persist_required|workflow_run/);
  assert.match(requeue, /gh workflow run archive-main-auto-meta\.yml --ref main/);
  assert.doesNotMatch(step(register, /^        id: prepare$/m), /persist_required/);
  assert.doesNotMatch(job(preview, 'test'), /--race-fetch-scope|--regenerate/);
  assert.match(register.split('    steps:')[0], /timeout-minutes: 345/);
  assert.match(step(register, /^        id: persist$/m), /timeout-minutes: 170/);
  // The reviewed inbox lane may run 120 minutes; its enclosing prepare step must outlast it.
  assert.match(step(register, /^        id: prepare$/m), /timeout-minutes: 150/);
  assert.match(register, /--verify-command 'node tools\/check-git-growth\.mjs --base "\$DERIVED_BASE_SHA" --head "\$DERIVED_HEAD_SHA"'/);
  assert.doesNotMatch(register, /--reapply-check/);
  assert.doesNotMatch(register, /--force|git\s+(?:commit|push)\b/);
  assert.match(step(register, /^        id: persist$/m), /if: steps\.prepare\.outputs\.safe_to_persist == 'true'/);
  for (const [name, text] of [['Pages', pages], ['compatibility recovery', compatibility]]) {
    assert.doesNotMatch(text, /contents: write|git-push-derived-with-retry|git\s+(?:commit|push)\b/, `${name} has no shared Git writer`);
  }
  assert.doesNotMatch(compatibility, /actions\/checkout|reviewed-meta-register-pass|archive-pages-release\.yml/);
  assert.equal((compatibility.match(/gh workflow run archive-main-auto-meta\.yml/g) || []).length, 1);
});

test('PR validation jobs do not retain checkout credentials or inherit the main writer permission', () => {
  assert.match(writer, /^permissions:\n  contents: read\njobs:/m);
  const pr = job(preview, 'test');
  assert.match(pr, /if: github\.event_name == 'pull_request'/);
  for (const [name, text] of [['writer fixtures', pr],
    ['QID9 validation', workflow('auto-register-approved-qid9.yml')]]) {
    assert.match(text, /persist-credentials: false/, name);
    assert.doesNotMatch(text, /(?:contents|actions|id-token|pages|pull-requests): write|GH_TOKEN:|secrets\.|git\s+(?:commit|push)\b|gh workflow run/, name);
  }
});

// 2026-11-07: the separate Archive Registration Sync workflow was removed. Its Chrome check runs in
// Problem Bank Shared Meta and its registration data check runs in CI; neither may be weakened.
test('original exam Chrome check is a blocking Problem Bank Shared Meta step on archive PRs', () => {
  assert.equal(fs.existsSync(path.join(root, '.github/workflows/archive-registration-sync.yml')), false);
  const triggers = problemBankMeta.slice(0, problemBankMeta.indexOf('\npermissions:'));
  assert.match(triggers, /pull_request:\n    branches: \[main\]\n    paths: \[[^\]]*'archive\/\*\*'/);
  assert.match(triggers, /pull_request:[^]*tests\/archive-original-exam-access\.browser\.cjs/);
  const chrome = step(problemBankMeta, /name: Verify original exam opens for students in actual Chrome/);
  assert.match(chrome, /run: node tests\/archive-original-exam-access\.browser\.cjs/);
  assert.doesNotMatch(chrome, /continue-on-error/);
});

test('background publication uses the persisted SHA only when student package inputs changed', () => {
  const register = job(writer, 'register');
  const bound = step(register, /^        id: registered$/m);
  const dispatch = step(register, /name: Publish changed student inputs after registration/);
  for (const block of [bound, dispatch]) {
    assert.match(block, /REGISTERED_MAIN_SHA: \$\{\{ steps\.persist\.outputs\.registered_sha \}\}/);
    assert.doesNotMatch(block, /outputs\.main_sha|git pull/);
  }
  assert.match(bound, /if: steps\.persist\.outcome == 'success'/);
  assert.match(dispatch, /if: steps\.registered\.outcome == 'success' && steps\.persist\.outputs\.result == 'PUSHED'/);
  assert.match(dispatch, /archive-pages-live-inputs\.mjs/);
  assert.match(dispatch, /unchanged === true/);
  assert.ok(register.indexOf('id: continued') < register.indexOf('name: Publish changed student inputs'));
  assert.match(dispatch, /env\.ARCHIVE_CONTINUE_FROM != '' && steps\.continued\.outcome == 'success' && steps\.continued\.outputs\.queued == 'true'/);
  assert.match(dispatch, /!cancelled\(\)/, 'a failed dispatch must not suppress publication of saved student inputs');
  assert.match(dispatch, /git fetch --no-tags origin/);
  assert.match(dispatch, /refs\/remotes\/origin\/main.*REGISTERED_MAIN_SHA/);
  assert.equal((register.match(/gh workflow run archive-pages-release\.yml/g) || []).length, 1);
  assert.doesNotMatch(dispatch, /outputs\.publishable/);
  assert.doesNotMatch(compatibility, /gh workflow run archive-pages-release\.yml/);
});

test('actual binding shell checks the registered commit even when main has advanced', t => {
  const f = fixture(t);
  git(f.dir, 'init', '-q', '-b', 'main');
  git(f.dir, 'config', 'user.name', 'Workflow fixture');
  git(f.dir, 'config', 'user.email', 'workflow-fixture@example.invalid');
  git(f.dir, 'config', 'commit.gpgsign', 'false');
  f.put('tracked.txt', 'registered\n');
  git(f.dir, 'add', 'tracked.txt'); git(f.dir, 'commit', '-qm', 'registered');
  const registered = git(f.dir, 'rev-parse', 'HEAD');
  f.put('tracked.txt', 'later unrelated main\n');
  git(f.dir, 'commit', '-qam', 'main moved');
  const newerMain = git(f.dir, 'rev-parse', 'HEAD');
  git(f.dir, 'update-ref', 'refs/remotes/origin/main', newerMain);
  f.put('bin/node', '#!/usr/bin/env bash\nset -e\nprintf "%s\\n" "$@" > "$COMMAND_TRACE"\ngit rev-parse HEAD > checked-sha\nexit "${CHECK_EXIT:-0}"\n', 0o755);
  const command = shell(step(job(writer, 'register'), /^        id: registered$/m));
  const result = f.run(command, { REGISTERED_MAIN_SHA: registered });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(git(f.dir, 'rev-parse', 'HEAD'), registered);
  assert.equal(git(f.dir, 'rev-parse', 'origin/main'), newerMain);
  assert.equal(f.read('checked-sha').trim(), registered, 'the unchanged-tree verifier sees the exact committed output');
  assert.deepEqual(f.read('command-trace').trim().split('\n'),
    ['tools/ci/archive-registration-writer.mjs', '--check', '--work-dir', `${f.env.WRITER_WORK_DIR}/persisted`]);
  assert.equal(f.read('summary'), `registered_main_sha=${registered}\n`);
  f.put('summary', '');
  const failed = f.run(command, { REGISTERED_MAIN_SHA: registered, CHECK_EXIT: '7' });
  assert.equal(failed.status, 7, 'a failed persisted verification is a failed job step');
  assert.equal(f.read('summary'), '', 'a failed check emits no registration completion claim');
});

test('actual publication shell skips unchanged inputs and refuses an older main snapshot', t => {
  const f = fixture(t);
  const command = [
    'git() { if [[ "$1" == fetch ]]; then return 0; fi; if [[ "$1" == rev-parse ]]; then printf "%s\\n" "$REMOTE_SHA"; return 0; fi; return 2; }',
    'node() { if [[ "$1" == tools/ci/archive-pages-live-inputs.mjs ]]; then printf \'{"unchanged":%s}\\n\' "$INPUTS_UNCHANGED"; return 0; fi; if [[ "$1" == -p ]]; then printf "%s\\n" "$INPUTS_UNCHANGED"; return 0; fi; return 2; }',
    'gh() { printf "%s\\n" "$@" >> "$COMMAND_TRACE"; }',
    shell(step(job(writer, 'register'), /name: Publish changed student inputs after registration/)),
  ].join('\n');
  const sha = '2'.repeat(40);
  fs.mkdirSync(path.join(f.dir, 'tmp'), { recursive: true });
  const run = (extra = {}) => {
    f.put('command-trace', '');
    return f.run(command, { REGISTERED_MAIN_SHA: sha, REMOTE_SHA: sha, INPUTS_UNCHANGED: 'false',
      RUNNER_TEMP: path.join(f.dir, 'tmp'), ...extra });
  };
  const firstDispatch = run();
  assert.equal(firstDispatch.status, 0, firstDispatch.stdout + firstDispatch.stderr);
  assert.match(f.read('command-trace'), /registered_main_sha=/);
  assert.equal(run({ QUEUED_DIGEST: 'true' }).status, 0);
  assert.equal(f.read('command-trace'), '', 'no intermediate Pages job or R2 sweep for a queued digest');
  assert.equal(run({ QUEUED_DIGEST: 'false' }).status, 0);
  assert.match(f.read('command-trace'), /registered_main_sha=/, 'last digest or failed continuation publishes normally');
  assert.equal(run({ INPUTS_UNCHANGED: 'true' }).status, 0);
  assert.equal(f.read('command-trace'), '', 'a matching live receipt avoids a duplicate Pages release');
  assert.equal(run({ REMOTE_SHA: '3'.repeat(40) }).status, 0);
  assert.equal(f.read('command-trace'), '', 'an overtaken Pages completion cannot replace the newer push release');
  for (const invalid of ['', 'main', 'refs/heads/main', `${sha}0`]) {
    assert.notEqual(run({ REGISTERED_MAIN_SHA: invalid }).status, 0, invalid || 'empty SHA');
    assert.equal(f.read('command-trace'), '', 'malformed registered refs never dispatch a Pages release');
  }
});

test('ordinary registration continues from a verified merge or a digest with durable progress, never from refusal counts alone', () => {
  const registered = 'a'.repeat(40);
  const writerState = { lanes: { semantic: { enabled: true, needsContinuation: true } } };
  const row = { sourceArchiveFile: 'm1.js', sourceOrdinal: 1 };
  const previous = { pending: { first: row, second: row } };
  const state = { pending: { first: { ...row, lastReasons: ['missing UID'] }, second: row } };
  const checked = { mode: 'check', registrationMode: 'digest', publishable: true, inputSha: registered };
  const lane = { id: 'semantic', status: 'VERIFIED' };
  const prepared = { mode: 'prepare', registrationMode: 'digest', safeToPersist: true, publishable: true, lanes: [lane] };
  const next = extra => nextDigest({ prepared, checked, writer: writerState, state, previous, registered, result: 'PUSHED', ...extra });
  assert.equal(next(), 'CONTINUE', 'a refused row does not hold up the next unattempted row');
  assert.equal(next({ state: previous }), 'NO_PROGRESS');
  assert.equal(next({ result: 'ALREADY_CURRENT' }), 'NO_PROGRESS');
  assert.equal(next({ state: { pending: { first: state.pending.first, third: { ...row, attemptSignature: 'known' } } } }), 'STOP');
  assert.equal(next({ writer: { ...writerState, blockedLanes: ['semantic'] } }), 'STOP');
  assert.equal(next({ prepared: { ...prepared, lanes: [{ ...lane, status: 'FAILED' }] } }), 'STOP');
  assert.equal(next({ checked: { ...checked, inputSha: 'b'.repeat(40) } }), 'UNVERIFIED');
  assert.equal(next({ prepared: { ...prepared, safeToPersist: false } }), 'UNVERIFIED');
  assert.equal(next({ checked: { ...checked, publishable: false } }), 'UNVERIFIED');
  const exceeded = { ...lane, instrumentation: { autoMeta: { run: { notReachedBudget: 1 } } } };
  assert.equal(next({ prepared: { ...prepared, lanes: [exceeded] }, previous: { pending: {} } }), 'CONTINUE');
  assert.equal(next({ prepared: { ...prepared, lanes: [exceeded] }, previous: state }), 'NO_PROGRESS');
  assert.equal(next({ result: 'ALREADY_CURRENT', checked: { ...checked, registrationMode: 'merge' },
    prepared: { ...prepared, registrationMode: 'merge', lanes: [{ ...lane, status: 'NO_OP' }] } }), 'CONTINUE');
});

test('a queued digest checks the exact main snapshot, its live exam tree and the persisted pending flag under the writer lock', async t => {
  const f = fixture(t);
  git(f.dir, 'init', '-q', '-b', 'main');
  git(f.dir, 'config', 'user.name', 'Registration fixture');
  git(f.dir, 'config', 'user.email', 'test@example.org');
  git(f.dir, 'config', 'commit.gpgsign', 'false');
  const commit = () => {
    git(f.dir, 'add', '.');
    git(f.dir, 'commit', '-qm', 'state');
    git(f.dir, 'update-ref', 'refs/remotes/origin/main', 'HEAD');
    return git(f.dir, 'rev-parse', 'HEAD');
  };
  f.put('archive/exams/a.js', 'original');
  const live = commit();
  const receipt = { schemaVersion:'ARCHIVE_PAGES_RELEASE_V1', registeredMainSHA:live, releaseGate:'RELEASE_GATE_PASS',
    packageDigest:'1'.repeat(64), externalDependencyDigest:'2'.repeat(64), validatorDigest:'3'.repeat(64),
    archiveValidationDigest:'4'.repeat(64), totalBytes: 50, fileCount: 1 };
  f.put('.archive-meta-register/auto/state.json', JSON.stringify({ pending: { 'a.js#1': { sourceOrdinal: 1 } } }));
  f.put('.archive-meta-register/auto/writer-state.json', JSON.stringify({ lanes: { semantic: { enabled: true, needsContinuation: true } } }));
  const registered = commit();
  let reads = 0;
  const admit = (expected, doc = receipt) => admitDigest({ root: f.dir, expected, readReceipt: () => { reads++; return doc; } });
  assert.equal(await admit(live), 'SUPERSEDED');
  await assert.rejects(admit('main'), /INVALID_CONTINUATION_SHA/);
  assert.equal(reads, 0);
  assert.equal(await admit(registered), 'CONTINUE', 'metadata only, same live exams');
  await assert.rejects(admit(registered, { ...receipt, releaseGate: 'FAIL' }), /UNVERIFIED_PUBLICATION/);
  f.put('archive/exams/a.js', 'not yet live');
  const changed = commit();
  assert.equal(await admit(changed), 'WAIT_FOR_PUBLICATION');
  f.put('.archive-meta-register/auto/state.json', '{"pending":{}}');
  assert.equal(await admit(commit()), 'STOP');
  assert.equal(reads, 3, 'no R2 calls or redundant receipt reads');
});

test('a newer metadata batch can carry the wake-up but cannot borrow the old release or accept source or tool changes', async t => {
  const f = fixture(t);
  git(f.dir, 'init', '-q', '-b', 'main');
  git(f.dir, 'config', 'user.name', 'Registration fixture');
  git(f.dir, 'config', 'user.email', 'test@example.org');
  git(f.dir, 'config', 'commit.gpgsign', 'false');
  const state = '.archive-meta-register/auto/state.json', writerFile = '.archive-meta-register/auto/writer-state.json';
  const outputs = [state, writerFile, '.archive-meta-register/auto/receipts/*.json'];
  const batch = n => {
    f.put(writerFile, JSON.stringify({ lanes: { semantic: { enabled: true, needsContinuation: true, inputDigest: 'i' + n } } }));
    f.put(state, JSON.stringify({ pending: { ['a.js#'+n]: { sourceOrdinal: n } } }));
    f.put('.archive-meta-register/auto/receipts/'+n+'.json', '{}');
    git(f.dir, 'add', '.'); git(f.dir, 'commit', '-qm', 'batch');
    git(f.dir, 'update-ref', 'refs/remotes/origin/main', 'HEAD');
    return git(f.dir, 'rev-parse', 'HEAD');
  };
  f.put('archive/exams/a.js', 'published');
  const previous = batch(1);
  batch(2);
  const fresh = batch(3);
  assert.equal(registrationAdvance(f.dir, previous, fresh, outputs), true);
  assert.equal(registrationAdvance(f.dir, fresh, previous, outputs), false);
  assert.equal(registrationAdvance(f.dir, previous, fresh, [state, writerFile]), false);
  const live = { schemaVersion:'ARCHIVE_PAGES_RELEASE_V1', registeredMainSHA: previous, releaseGate:'RELEASE_GATE_PASS',
    packageDigest:'1'.repeat(64), externalDependencyDigest:'2'.repeat(64), validatorDigest:'3'.repeat(64),
    archiveValidationDigest:'4'.repeat(64), totalBytes: 50, fileCount: 1 };
  const admit = verifyAdvance => admitDigest({ root:f.dir, expected:previous, readReceipt:()=>live, verifyAdvance });
  assert.equal(await admit(() => false), 'SUPERSEDED', 'latest check failed');
  assert.equal(await admit((root, from, to, saved) =>
    registrationAdvance(root, from, to, outputs) && saved.inputDigest === 'i3'), 'CONTINUE');
  f.put('tools/ci/config.mjs', '// new code');
  const changed = batch(4);
  assert.equal(registrationAdvance(f.dir, fresh, changed, outputs), false);
  f.put('archive/exams/a.js', 'not published');
  const unpublished = batch(5);
  assert.equal(registrationAdvance(f.dir, changed, unpublished, [...outputs, 'archive/exams/']), false);
  assert.equal(await admit(() => true), 'WAIT_FOR_PUBLICATION', 'fresh publication proof remains mandatory');
});

test('the actual continuation shell queues one ordinary successor for the current saved SHA only', t => {
  const f = fixture(t);
  const register = job(writer, 'register');
  const cont = step(register, /name: Continue unattempted metadata/);
  assert.match(cont, /steps\.registered\.outcome == 'success'.*outputs\.publishable == 'true'.*env\.ARCHIVE_M1_BATCH == ''.*overlaid == 'false'/);
  assert.match(step(register, /name: Queue another registration run/), /env\.ARCHIVE_CONTINUE_FROM == ''/);
  const prepare = shell(step(register, /^        id: prepare$/m));
  assert.ok(prepare.includes('archive-registration-continuation.mjs admit') &&
    prepare.indexOf('archive-registration-continuation.mjs admit') < prepare.indexOf('archive-registration-writer.mjs'));
  const script = [
    'node() { if [[ "$2" == next ]]; then echo "$RESULT"; elif [[ "$2" == forward && "$3" == "$REMOTE" ]]; then echo "$FORWARD"; else return 2; fi; }',
    'git() { [[ "$1" == ls-remote ]] && echo "$REMOTE"; }',
    'gh() { echo "$*" >> "$COMMAND_TRACE"; }', shell(cont),
  ].join('\n');
  f.put('tools/ci/archive-registration-continuation.mjs', '');
  const sha = 'a'.repeat(40);
  for (const [result, remote] of [['STOP', sha], ['NO_PROGRESS', sha], ['CONTINUE', 'b'.repeat(40)], ['CONTINUE', sha]]) {
    const r = f.run(script, { RESULT: result, REMOTE: remote, REGISTERED_MAIN_SHA: sha });
    assert.equal(r.status, 0, r.stderr);
  }
  assert.equal(f.read('command-trace').trim(), 'workflow run archive-main-auto-meta.yml --ref main -f continue_from=' + sha);
  for (const forward of ['SUPERSEDED', 'CONTINUE']) {
    f.put('command-trace', '');
    f.put('output', '');
    const r = f.run(script, { RESULT: 'CONTINUE', REMOTE: 'b'.repeat(40), REGISTERED_MAIN_SHA: sha,
      OBSERVED_MAIN_SHA: 'b'.repeat(40), FORWARD: forward });
    assert.equal(r.status, 0, r.stderr);
    assert.equal(f.read('output').trim(), forward === 'CONTINUE' ? 'queued=true' : '');
    assert.equal(f.read('command-trace').trim(), forward === 'CONTINUE'
      ? 'workflow run archive-main-auto-meta.yml --ref main -f continue_from=' + sha : '');
  }
  f.put('output', '');
  const denied = f.run(script.replace('echo "$*" >> "$COMMAND_TRACE"', 'return 1'), {
    RESULT: 'CONTINUE', REMOTE: sha, REGISTERED_MAIN_SHA: sha });
  assert.notEqual(denied.status, 0);
  assert.equal(f.read('output'), '', 'a failed dispatch cannot coalesce the saved release');
  for (const status of ['SUPERSEDED', 'STOP', 'WAIT_FOR_PUBLICATION', 'CONTINUE']) {
    f.put('command-trace', '');
    const r = f.run('node() { if [[ "$2" == admit ]]; then echo "$RESULT"; else echo prepared >> "$COMMAND_TRACE"; fi; }\n' + prepare,
      { RESULT: status, ARCHIVE_CONTINUE_FROM: sha, ARCHIVE_M1_BATCH: '' });
    assert.equal(r.status, 0, r.stderr);
    assert.equal(f.read('command-trace').trim(), status === 'CONTINUE' ? 'prepared' : '');
  }
});

test('writer waits for a successful same-repository main Pages push, then processes that exact source SHA', () => {
  assert.doesNotMatch(writer, /^  push:\n/m);
  assert.match(writer, /workflows: \['Archive Pages Release'\]/);
  assert.match(writer, /workflow_run\.event == 'push'/);
  assert.match(writer, /workflow_run\.conclusion == 'success'/);
  assert.match(writer, /workflow_run\.head_branch == 'main'/);
  assert.match(writer, /workflow_run\.head_repository\.full_name == github\.repository/);
  assert.match(writer, /ref: \$\{\{ github\.event_name == 'workflow_run' && github\.event\.workflow_run\.head_sha \|\| 'main' \}\}/);
  assert.match(writer, /ARCHIVE_REGISTRATION_MODE: \$\{\{ github\.event_name == 'workflow_run' && 'merge' \|\| 'digest' \}\}/);
  assert.doesNotMatch(writer, /needs: classify|prepare_required|persist_required|classify:|--required-only/);
  assert.match(writer, /if: steps\.registered\.outcome == 'success' && steps\.persist\.outputs\.result == 'PUSHED'/);
});
function applyFixture(t, targetRef, count = 1) {
  const f = fixture(t);
  // Packet validation itself remains covered by archive-reviewed-apply-bridge.test.mjs.
  // This boundary fixture supplies a successful inspection so the *workflow* main guard must act.
  f.put('archive/tools/meta-foundation/archive-reviewed-apply-staging.mjs',
    `console.log(JSON.stringify(${JSON.stringify({ targetRef, targetBaseSha: '3'.repeat(40), applyId: 'sealed-recovery-fixture' })}));\n`);
  fs.mkdirSync(path.join(f.dir, '.archive-apply/inbox'), { recursive: true });
  for (let i = 0; i < count; i++) f.put(`.archive-apply/inbox/packet-${i}.json`, '{}\n');
  const jq = 'jq() { case "$*" in *.targetRef*) printf "%s\\n" "$TARGET_REF";; *.targetBaseSha*) printf "%s\\n" "3333333333333333333333333333333333333333";; *.applyId*) printf "%s\\n" sealed-recovery-fixture;; *) return 2;; esac; }';
  const command = jq + '\n' + shell(step(legacy, /^        id: packet$/m)) + '\nprintf "reached\\n" > later-write-stage\n';
  return { ...f, result: f.run(command, { TARGET_REF: targetRef }) };
}

test('actual legacy guard rejects main before any write-stage output and preserves non-main recovery routing', t => {
  const main = applyFixture(t, 'main');
  assert.equal(main.result.status, 1, main.result.stderr);
  assert.match(main.result.stderr, /LEGACY_MAIN_WRITER_RETIRED/);
  assert.equal(main.read('output'), '', 'no main target is exposed to later steps');
  assert.equal(main.read('later-write-stage'), '');
  const branch = 'codex/meta-foundation/middle1';
  const recovery = applyFixture(t, branch);
  assert.equal(recovery.result.status, 0, recovery.result.stderr);
  assert.match(recovery.read('output'), new RegExp(`^target_ref=${branch}$`, 'm'));
  assert.equal(recovery.read('later-write-stage'), 'reached\n');
  assert.ok(legacy.indexOf('id: packet') < legacy.indexOf('apply-reviewed-meta-patch.mjs'));
  assert.match(legacy, /archive-reviewed-apply-staging\.mjs\n\s+preflight/);
  assert.match(legacy, /APPLY_BASE_STALE: target changed during APPLY; refusing push/);
  assert.match(legacy, /git push origin "HEAD:refs\/heads\/\$\{TARGET_REF\}"/);
  assert.doesNotMatch(legacy, /git push[^\n]*--force/);
});

test('actual legacy guard refuses missing or ambiguous packets before exposing a target', t => {
  for (const count of [0, 2]) {
    const f = applyFixture(t, 'codex/meta-foundation/middle1', count);
    assert.equal(f.result.status, 1);
    assert.match(f.result.stderr, /Expected exactly one APPLY_PACKET/);
    assert.equal(f.read('output'), '');
    assert.equal(f.read('later-write-stage'), '');
  }
});

test('only an uploaded Pages content report dispatches diagnosis independently of deployment', () => {
  const build = job(pages, 'build');
  const dispatch = job(pages, 'reconcile_content_checks');
  const deploy = job(pages, 'deploy');
  assert.match(build, /content_check_artifact_id:.*steps\.content_check_artifact\.outcome == 'success'.*outputs\.artifact-id/);
  assert.doesNotMatch(build, /content_check_artifact_id:.*steps\.public_svg_checks\.outcome/);
  assert.match(dispatch, /github\.ref == 'refs\/heads\/main'.*content_check_artifact_id != ''/);
  assert.match(dispatch, /needs: build/);
  assert.match(dispatch, /continue-on-error: true/);
  assert.match(dispatch, /permissions:\n      actions: write\n    steps:/);
  assert.doesNotMatch(dispatch, /actions\/checkout|issues: write|pages: write/);
  assert.match(dispatch, /gh workflow run archive-registration-assistant\.yml --repo "\$GITHUB_REPOSITORY" --ref main/);
  assert.match(dispatch, /-f run_id="\$GITHUB_RUN_ID" -f pages_attempt="\$GITHUB_RUN_ATTEMPT"/);
  assert.match(dispatch, /-f pages_artifact_id="\$CHECK_ARTIFACT_ID" -f pages_registered_sha="\$REGISTERED_MAIN_SHA"/);
  assert.match(deploy, /    needs: build\n/);
  assert.doesNotMatch(deploy, /reconcile_content_checks/);
});

test('Pages builds the exact main source tree and gates the student release without a registration check', () => {
  const build = job(pages, 'build');
  const deploy = job(pages, 'deploy');
  assert.match(pages.slice(0, pages.indexOf('permissions:')), /^name: Archive Pages Release\n[^]*  push:\n    branches: \[main\]/);
  assert.match(build, /ref: \$\{\{ inputs\.registered_main_sha \|\| github\.sha \}\}/);
  assert.match(build, /persist-credentials: false/);
  assert.match(build, /git merge-base --is-ancestor "\$REGISTERED_MAIN_SHA" origin\/main/);
  assert.doesNotMatch(build, /archive-registration-writer\.mjs --check|outputs\.publishable|DEFERRED_REGISTRATION/);
  assert.match(step(build, /^        id: package_shards$/m), /prepare-student-worktree/);
  assert.match(step(build, /^        id: package_shards$/m), /timeout-minutes: 45/);
  assert.match(step(build, /^        id: pages_build$/m), /timeout-minutes: 25/);
  assert.match(build, /actions\/setup-python@v5[\s\S]*python-version: '3\.12'/);
  assert.match(step(build, /^        id: archive2_runtime$/m), /check-archive2-runtime\.cjs --registered/);
  assert.doesNotMatch(build, /archive\/build_db\.py|archive-pages-registration-derive\.sh|reviewed-meta-register-pass\.sh|archive-main-auto-meta-pass\.sh/);
  assert.match(step(build, /^        id: snapshot_guard$/m), /git diff --exit-code HEAD --/);
  const gate = step(build, /^        id: release_gate$/m);
  assert.match(gate, /STEPS_JSON: \$\{\{ toJSON\(steps\) \}\}/);
  const required = /--required ([\w,]+)/.exec(gate)?.[1].split(',');
  for (const id of ['context', 'package_shards', 'pages_build', 'release_order', 'staged_site_chrome', 'worker_order', 'snapshot_guard']) {
    assert.ok(required?.includes(id), `${id} outcome must reach the release gate`);
  }
  assert.ok(build.indexOf('id: release_gate') < build.indexOf('id: release_receipt'));
  assert.ok(build.indexOf('id: release_receipt') < build.indexOf('uses: actions/upload-pages-artifact'));
  assert.match(step(build, /^        id: release_receipt$/m), /--registered-main-sha "\$REGISTERED_MAIN_SHA"/);
  assert.match(deploy, /needs: build/);
  assert.match(deploy, /if: needs\.build\.result == 'success' && needs\.build\.outputs\.needed == 'true'/);
  assert.doesNotMatch(deploy, /always\(\)|continue-on-error|contents: write/);
});

test('student Pages push is first and registration keeps daily and manual recovery', () => {
  assert.match(pages, /^  push:\n    branches: \[main\]/m);
  assert.match(writer, /^  workflow_run:\n    workflows: \['Archive Pages Release'\]/m);
  assert.match(writer, /^  schedule:\n    - cron:/m);
  assert.match(writer, /^  workflow_dispatch:/m);
  assert.match(pages, /^  schedule:\n    - cron:/m);
  assert.match(pages, /^  workflow_dispatch:/m);
  assert.doesNotMatch(compatibility, /^  (?:push|schedule):/m);
  assert.match(legacy, /^      - "archive-apply\/\*\*"/m);
});

test('runner-dependent evidence paths are initialized in executing steps, not unsupported job env contexts', t => {
  const f = fixture(t);
  const envFile = path.join(f.dir, 'github-env');
  const temp = path.join(f.dir, 'runner-temp');
  for (const [workflowText, id, variable, suffix] of [
    [writer, 'register', 'WRITER_WORK_DIR', 'archive-registration-writer'],
    [pages, 'build', 'RELEASE_EVIDENCE_DIR', 'archive-pages-release-evidence'],
  ]) {
    const block = job(workflowText, id);
    assert.doesNotMatch(block.split('    steps:')[0], /\$\{\{[^}]*runner\./);
    fs.writeFileSync(envFile, '');
    const result = f.run(shell(step(block, /name: Initialize runner evidence paths/)), { RUNNER_TEMP: temp, GITHUB_ENV: envFile, GITHUB_RUN_ID: '98765', GITHUB_RUN_ATTEMPT: '3' });
    assert.equal(result.status, 0, result.stderr);
    const expected = `${variable}=${temp}/${suffix}\n` +
      (id === 'build' ? `ARCHIVE_PUBLIC_DATA_DIR=${temp}/archive-public-data-98765-3\n` : '');
    assert.equal(fs.readFileSync(envFile, 'utf8'), expected);
  }
});

function pagesContextFixture(t) {
  const f = fixture(t), workflowPath = '.github/workflows/archive-pages-release.yml';
  git(f.dir, 'init', '-q', '-b', 'main');
  git(f.dir, 'config', 'user.name', 'Workflow fixture');
  git(f.dir, 'config', 'user.email', 'workflow-fixture@example.invalid');
  git(f.dir, 'config', 'commit.gpgsign', 'false');
  f.put('.gitignore', 'context-evidence/\noutput\nsummary\nwriter/\ncommand-trace\n');
  f.put('source.txt', 'fixed registered input\n');
  f.put(workflowPath, pages);
  git(f.dir, 'add', '-A'); git(f.dir, 'commit', '-qm', 'registered snapshot with its workflow');
  const registered = git(f.dir, 'rev-parse', 'HEAD');
  git(f.dir, 'update-ref', 'refs/remotes/origin/main', registered);
  const command = shell(step(job(pages, 'build'), /^        id: context$/m));
  const snapshot = () => ({
    head: git(f.dir, 'rev-parse', 'HEAD'),
    refs: git(f.dir, 'for-each-ref', '--format=%(refname) %(objectname)', 'refs/heads', 'refs/remotes'),
    index: git(f.dir, 'write-tree'),
    status: git(f.dir, 'status', '--porcelain'),
    source: f.read('source.txt'),
    workflow: f.read(workflowPath),
  });
  const runContext = (workflowSHA, extra = {}) => {
    const before = snapshot();
    const result = f.run(command, {
      REGISTERED_MAIN_SHA: registered, GITHUB_WORKFLOW_SHA: workflowSHA,
      GITHUB_WORKFLOW_REF: `o/r/${workflowPath}@refs/heads/main`,
      GITHUB_EVENT_NAME: 'workflow_dispatch', GITHUB_RUN_ID: 'fixture', GITHUB_RUN_ATTEMPT: '1',
      GITHUB_SERVER_URL: 'https://github.com', GITHUB_REPOSITORY: 'o/r',
      RELEASE_EVIDENCE_DIR: path.join(f.dir, 'context-evidence'), ...extra,
    });
    assert.deepEqual(snapshot(), before, 'the context check must not change HEAD, refs, index or input files');
    return result;
  };
  const advanceMain = (changeWorkflow = false) => {
    if (changeWorkflow) f.put(workflowPath, pages + '\n# different workflow definition fixture\n');
    else f.put('unrelated.txt', 'an unrelated main change\n');
    git(f.dir, 'add', '-A'); git(f.dir, 'commit', '-qm', 'main advanced');
    const newer = git(f.dir, 'rev-parse', 'HEAD');
    git(f.dir, 'update-ref', 'refs/remotes/origin/main', newer);
    git(f.dir, 'checkout', '-q', '--detach', registered);
    return newer;
  };
  return { ...f, registered, workflowPath, runContext, advanceMain };
}

test('actual Pages context binds the executing workflow blob to the registered snapshot', t => {
  const f = pagesContextFixture(t);
  const result = f.runContext(f.registered);
  assert.equal(result.status, 0, result.stderr);
  const evidence = f.read('context-evidence/context.txt');
  assert.match(evidence, new RegExp(`^source_sha=${f.registered}$`, 'm'));
  assert.match(evidence, new RegExp(`^workflow_sha=${f.registered}$`, 'm'));
  assert.match(evidence, new RegExp(`^workflow_blob=${git(f.dir, 'rev-parse', `${f.registered}:${f.workflowPath}`)}$`, 'm'));
  assert.equal(f.read('output'), `registered_main_sha=${f.registered}\n`);
});

test('actual Pages context accepts unrelated later main when its executing workflow blob is identical', t => {
  const f = pagesContextFixture(t), newer = f.advanceMain();
  assert.notEqual(newer, f.registered);
  const result = f.runContext(newer);
  assert.equal(result.status, 0, result.stderr);
  const evidence = f.read('context-evidence/context.txt');
  assert.match(evidence, new RegExp(`^source_sha=${f.registered}$`, 'm'));
  assert.match(evidence, new RegExp(`^workflow_sha=${newer}$`, 'm'));
  assert.match(evidence, new RegExp(`^workflow_blob=${git(f.dir, 'rev-parse', `${f.registered}:${f.workflowPath}`)}$`, 'm'));
});

test('actual Pages context rejects a newer workflow definition even with an exact registered checkout', t => {
  const f = pagesContextFixture(t), newer = f.advanceMain(true);
  assert.equal(git(f.dir, 'rev-parse', 'HEAD'), f.registered);
  const result = f.runContext(newer);
  assert.notEqual(result.status, 0, 'the executing definition must be the one represented by validatorDigest');
  assert.match(result.stdout + result.stderr, /workflow version differs from the main snapshot/);
  assert.equal(f.read('output'), '', 'no registration handoff output is emitted after a workflow mismatch');
  assert.equal(f.read('context-evidence/context.txt'), '', 'no bound context claim is issued for a different workflow');
});

test('actual Pages context refuses missing, malformed or unavailable workflow SHAs without changing refs or inputs', t => {
  const f = pagesContextFixture(t);
  for (const invalid of [undefined, '', 'main', 'refs/heads/main', 'a'.repeat(39), `${f.registered}0`, '0'.repeat(40)]) {
    const result = f.runContext(invalid);
    assert.notEqual(result.status, 0, `invalid or unavailable workflow SHA: ${String(invalid)}`);
    assert.equal(f.read('output'), '');
    assert.equal(f.read('context-evidence/context.txt'), '');
  }
});

test('PR validation and main diagnostics have disjoint triggers before queue admission', () => {
  assert.doesNotMatch(writer, /^  pull_request:/m);
  assert.match(preview, /^  pull_request:\n    branches: \[main\]/m);
  assert.match(preview, /archive\/data\/item-4slot\/\*\*/);
  assert.match(preview, /node tools\/4slot\/build-4slot-runtime/);
  assert.match(preview, /group: archive-meta-preview-pr-.*pull_request.number/);
  assert.doesNotMatch(preview, /: write|workflow_run:|workflow_dispatch:|schedule:/);
  assert.match(assistant, /workflows: \[Archive Main Auto Metadata, Archive Pages Release\]\n    types: \[completed\]\n    branches: \[main\]/);
  assert.doesNotMatch(assistant, /^concurrency:/m);
  assert.match(assistant, /diagnose:\n.*\n    concurrency:\n      group: archive-registration-assistant-main\n      queue: max/);
  assert.match(assistant, /conclusion != 'skipped'.*event != 'pull_request'/);
});

test('only a saved and verified M1 batch schedules the next fixed slice and stops at eight', t => {
  const f = fixture(t);
  const block = step(job(writer,'register'), /name: Continue the verified M1 selection only/);
  assert.match(block,/steps\.registered\.outcome == 'success'.*publishable == 'true'.*result == 'PUSHED'.*ARCHIVE_M1_BATCH != ''.*ARCHIVE_CONTINUE_FROM == ''/);
  const script = [
    'git() { echo "$REMOTE"; }',
    'node() { [[ "$2" == inspect && "$ARCHIVE_M1_BATCH" == "$EXPECTED" ]] && echo "$RESULT"; }',
    'gh() { echo "$*" >> "$COMMAND_TRACE"; }', shell(block)
  ].join('\n');
  const sha = 'a'.repeat(40);
  for (const [n,remote,result,ok,queue] of [
    ['1',sha,'M1_PENDING',true,true], ['7',sha,'M1_PENDING',true,true],
    ['7',sha,'M1_ALREADY_REGISTERED',true,false], ['7','b'.repeat(40),'M1_PENDING',true,false],
    ['8',sha,'M1_PENDING',true,false], ['7',sha,'UNKNOWN',false,false],
    ['9',sha,'M1_PENDING',false,false], ['',sha,'M1_PENDING',false,false],
  ]) {
    f.put('command-trace','');
    const run=f.run(script,{REGISTERED_MAIN_SHA:sha,REMOTE:remote,ARCHIVE_M1_BATCH:n,EXPECTED:String(Number(n)+1),RESULT:result});
    assert.equal(run.status===0,ok,run.stderr);
    assert.equal(f.read('command-trace').trim(),queue?'workflow run archive-main-auto-meta.yml --ref main -f m1_batch='+(Number(n)+1):'');
  }
});
