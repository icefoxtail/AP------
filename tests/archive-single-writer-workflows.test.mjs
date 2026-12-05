import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { classifyRegistrationFailure, issueBody, shouldTriage } from '../tools/ci/archive-registration-assistant.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const workflow = name => fs.readFileSync(path.join(root, '.github/workflows', name), 'utf8');
const writer = workflow('archive-main-auto-meta.yml');
const pages = workflow('archive-pages-release.yml');
const problemBankMeta = workflow('problem-bank-meta.yml');
const compatibility = workflow('archive-reviewed-exam-meta-register.yml');
const legacy = workflow('archive-reviewed-apply.yml');
const assistant = workflow('archive-registration-assistant.yml');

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
  const env = { ...process.env, PATH: `${path.join(dir, 'bin')}:${process.env.PATH}`,
    GITHUB_OUTPUT: path.join(dir, 'output'), GITHUB_STEP_SUMMARY: path.join(dir, 'summary'),
    WRITER_WORK_DIR: path.join(dir, 'writer'), COMMAND_TRACE: path.join(dir, 'command-trace') };
  const run = (script, extra = {}) => spawnSync('bash', ['--noprofile', '--norc', '-e', '-o', 'pipefail', '-c', script],
    { cwd: dir, encoding: 'utf8', env: { ...env, ...extra } });
  return { dir, put, read, env, run };
}
const git = (dir, ...args) => execFileSync('git', args, { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

test('only the serialized main registration job persists shared outputs, using one retryable transaction', () => {
  const register = job(writer, 'register');
  assert.match(register, /needs: classify\n    if: \$\{\{ !cancelled\(\) && github\.event_name != 'pull_request' && github\.ref == 'refs\/heads\/main' && needs\.classify\.outputs\.skip_register != 'true' \}\}/);
  assert.match(register, /permissions:\n      contents: write\n      actions: write/);
  assert.match(register, /group: archive-reviewed-exam-meta-register-main\n      cancel-in-progress: false/);
  assert.equal((register.match(/node tools\/ci\/git-push-derived-with-retry\.mjs/g) || []).length, 2, 'required-lane save, then the full save');
  assert.doesNotMatch(step(register, /^        id: persist_required$/m), /--regenerate|--reapply-check|--race-fetch-scope/, 'a race never recomputes: the finished result is written onto the new tip');
  assert.match(step(register, /^        id: prepare_required$/m), /archive-registration-writer\.mjs --required-only --work-dir/);
  assert.match(register, /--paths-file "\$WRITER_WORK_DIR\/commit\.paths"/);
  assert.doesNotMatch(register, /--regenerate|--reapply-check|--race-fetch-scope|--unrelated-range/);
  assert.equal((register.match(/--remote origin --branch main --max-attempts 4/g) || []).length, 2, 'both saves allow four cheap write-onto-the-new-tip attempts');
  // HANDED_OVER and RETRY_EXHAUSTED pushed nothing: queue one more run right away rather than waiting for the next push or the daily cron.
  const requeue = step(register, /^      - name: Queue another registration run when nothing could be pushed$/m);
  assert.match(requeue, /if: always\(\) && github\.event_name != 'push' && \(contains\(fromJSON\('\["HANDED_OVER","RETRY_EXHAUSTED"\]'\), steps\.persist_required\.outputs\.result\) \|\| contains\(fromJSON\('\["HANDED_OVER","RETRY_EXHAUSTED"\]'\), steps\.persist\.outputs\.result\) \|\| steps\.persist_required\.outputs\.overlaid == 'true'\)/);
  assert.match(requeue, /gh workflow run archive-main-auto-meta\.yml --ref main/);
  assert.match(step(register, /^        id: prepare$/m), /if: success\(\) && steps\.persist_required\.outputs\.overlaid != 'true'/, 'a run whose first save was written onto a newer tip stops; the merge that landed queued its own run');
  assert.doesNotMatch(job(writer, 'test'), /--race-fetch-scope|--regenerate/);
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
  const pr = job(writer, 'test');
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

test('the publication handoff consumes only the push helper registered SHA and has one dispatch', () => {
  const register = job(writer, 'register');
  const bound = step(register, /^        id: registered$/m);
  const dispatch = step(register, /name: Dispatch the exact registered snapshot/);
  for (const block of [bound, dispatch]) {
    assert.match(block, /REGISTERED_MAIN_SHA: \$\{\{ steps\.persist\.outputs\.registered_sha \}\}/);
    assert.doesNotMatch(block, /outputs\.main_sha|ref: main|rev-parse (?:origin\/main|main)|git pull|git fetch/);
  }
  assert.match(bound, /if: steps\.persist\.outcome == 'success'/);
  assert.match(dispatch, /if: steps\.registered\.outputs\.publishable == 'true'/);
  assert.match(dispatch, /steps\.persist\.outputs\.result == 'PUSHED' \|\| github\.event_name != 'schedule'/,
    'unchanged periodic registration does not dispatch the same package again');
  assert.equal((register.match(/gh workflow run archive-pages-release\.yml/g) || []).length, 2, 'after each of the two saves');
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

test('actual dispatch shell sends one exact SHA, rejects malformed refs and skips a SHA already sent in this run', t => {
  const f = fixture(t);
  f.put('bin/gh', '#!/usr/bin/env bash\nprintf "%s\\n" "$@" >> "$COMMAND_TRACE"\n', 0o755);
  const command = shell(step(job(writer, 'register'), /name: Dispatch the exact registered snapshot/));
  const sha = '2'.repeat(40);
  const result = f.run(command, { REGISTERED_MAIN_SHA: sha });
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(f.read('command-trace').trim().split('\n'),
    ['workflow', 'run', 'archive-pages-release.yml', '--ref', 'main', '-f', `registered_main_sha=${sha}`]);
  for (const earlierOutput of ['CLASSIFY_PAGES_SHA', 'REQUIRED_PAGES_SHA']) {
    f.put('command-trace', '');
    const duplicate = f.run(command, { REGISTERED_MAIN_SHA: sha, [earlierOutput]: sha });
    assert.equal(duplicate.status, 0, duplicate.stderr);
    assert.equal(f.read('command-trace'), '');
    const newSnapshot = f.run(command, { REGISTERED_MAIN_SHA: sha, [earlierOutput]: '3'.repeat(40) });
    assert.equal(newSnapshot.status, 0, newSnapshot.stderr);
    assert.match(f.read('command-trace'), new RegExp(`registered_main_sha=${sha}`));
  }
  for (const invalid of ['', 'main', 'refs/heads/main', `${sha}0`]) {
    f.put('command-trace', '');
    const rejected = f.run(command, { REGISTERED_MAIN_SHA: invalid });
    assert.notEqual(rejected.status, 0, invalid || 'empty SHA');
    assert.equal(f.read('command-trace'), '', 'no unbound publication request was sent');
  }
});

test('a second dispatch reuses the first when only the writer state changed', t => {
  const f = fixture(t);
  git(f.dir, 'init', '-q', '-b', 'main');
  const commit = () => {
    git(f.dir, 'add', '.archive-meta-register/auto/writer-state.json', 'archive/exams/a.js', 'tools');
    git(f.dir, '-c', 'user.name=Fixture', '-c', 'user.email=f@example.invalid', '-c', 'commit.gpgsign=false', 'commit', '-qm', 'fixture');
    return git(f.dir, 'rev-parse', 'HEAD');
  };
  const state = '.archive-meta-register/auto/writer-state.json';
  f.put(state, '{"required":"settled"}\n');
  f.put('archive/exams/a.js', 'window.questions=[];\n');
  f.put('tools/archive-pages-release-manifest.json', JSON.stringify({ schemaVersion: 'ARCHIVE_PAGES_SITE_MANIFEST_V1',
    trees: [{ path: 'archive' }] }));
  f.put('tools/ci/apms-worker-bundle-paths.txt', 'archive/**\n');
  const scriptPath = path.join(root, 'tools', 'ci', 'archive-pages-live-inputs.mjs');
  f.put('tools/ci/archive-pages-live-inputs.mjs', fs.readFileSync(scriptPath, 'utf8'));
  const first = commit();
  f.put(state, '{"required":"settled","optional":"settled"}\n');
  const second = commit();
  const script = 'gh() { printf "%s\\n" "$*"; }\n' +
    shell(step(job(writer, 'register'), /name: Dispatch the exact registered snapshot/));
  const run = sha => f.run(script, { REQUIRED_PAGES_SHA: first, REGISTERED_MAIN_SHA: sha });
  const duplicate = run(second);
  assert.equal(duplicate.status, 0, duplicate.stderr);
  assert.match(duplicate.stdout, /already received the same publication inputs/);
  assert.doesNotMatch(duplicate.stdout, /^workflow run/m);
  f.put('archive/exams/a.js', 'window.questions=[{id:1}];\n');
  const third = commit();
  const changed = run(third);
  assert.equal(changed.status, 0, changed.stderr);
  assert.match(changed.stdout, new RegExp(`^workflow run.*registered_main_sha=${third}`, 'm'));
});

test('required-lane handoff remembers only a successful exact dispatch and recognizes the classify handoff', t => {
  const f = fixture(t);
  f.put('bin/git', '#!/usr/bin/env bash\nexit 0\n', 0o755);
  f.put('bin/node', '#!/usr/bin/env bash\nif [[ "$1" == -p ]]; then echo "${PUBLISHABLE:-true}"; fi\n', 0o755);
  f.put('bin/gh', '#!/usr/bin/env bash\nprintf "%s\\n" "$@" >> "$COMMAND_TRACE"\nexit "${GH_EXIT:-0}"\n', 0o755);
  const command = shell(step(job(writer, 'register'), /^        id: publish_required$/m));
  const sha = '5'.repeat(40);
  const run = extra => {
    f.put('command-trace', ''); f.put('output', '');
    return f.run(command, { FIRST_SAVE_SHA: sha, FIRST_SAVE_RESULT: 'NO_OP', GITHUB_EVENT_NAME: 'push', ...extra });
  };
  assert.equal(run({ CLASSIFY_PAGES_SHA: sha }).status, 0);
  assert.equal(f.read('command-trace') + f.read('output'), '');
  assert.equal(run({ PUBLISHABLE: 'false' }).status, 0);
  assert.equal(f.read('command-trace') + f.read('output'), '');
  assert.equal(run({ GH_EXIT: '7' }).status, 7);
  assert.equal(f.read('output'), '');
  assert.equal(run({ CLASSIFY_PAGES_SHA: '4'.repeat(40) }).status, 0);
  assert.match(f.read('command-trace'), new RegExp(`registered_main_sha=${sha}`));
  assert.equal(f.read('output'), `dispatched_sha=${sha}\n`);
});

// An already registered push must not wait behind the register lock; any doubt leaves it to the register job.
test('classify hands only a push that needs no registration straight to Pages, outside the lock', t => {
  const classify = job(writer, 'classify');
  assert.match(classify, /if: github\.event_name == 'push' && github\.ref == 'refs\/heads\/main'/);
  assert.doesNotMatch(classify, /concurrency:|contents: write|git-push-derived-with-retry/);
  const handoff = step(classify, /^        id: handoff$/m);
  assert.match(handoff, /continue-on-error: true/);
  const command = shell(handoff);
  const sha = '4'.repeat(40);
  const f = fixture(t);
  const nodeStub = [
    '#!/usr/bin/env bash',
    'if [[ "$1" == tools/ci/archive-registration-writer.mjs ]]; then',
    '  mkdir -p "$4"; printf \'{"needed":%s,"publishable":%s}\' "$NEEDED" "${PUBLISHABLE:-true}" > "$4/report.json"; [[ "${WRITER_FAIL:-}" != 1 ]]; exit',
    'fi',
    'exec "$REAL_NODE" "$@"', ''].join('\n');
  const run = (needed, extra = {}) => {
    f.put('bin/node', nodeStub, 0o755);
    f.put('bin/gh', '#!/usr/bin/env bash\nprintf "%s\\n" "$@" >> "$COMMAND_TRACE"\n', 0o755);
    f.put('command-trace', '');
    f.put('output', '');
    return f.run(command, { PUSH_SHA: sha, NEEDED: needed, REAL_NODE: process.execPath, RUNNER_TEMP: path.join(f.dir, 'tmp'), ...extra });
  };
  assert.equal(run('false').status, 0);
  assert.deepEqual(f.read('command-trace').trim().split('\n'),
    ['workflow', 'run', 'archive-pages-release.yml', '--ref', 'main', '-f', `registered_main_sha=${sha}`]);
  assert.equal(f.read('output'), `dispatched_sha=${sha}\ndispatched=true\n`);
  // Required lanes current but other work pending: publish now, and keep the register job.
  run('true');
  assert.deepEqual(f.read('command-trace').trim().split('\n'),
    ['workflow', 'run', 'archive-pages-release.yml', '--ref', 'main', '-f', `registered_main_sha=${sha}`]);
  assert.equal(f.read('output'), `dispatched_sha=${sha}\n`, 'the exact dispatch is remembered and the register job is not skipped');
  for (const [needed, extra] of [['true', { PUBLISHABLE: 'false' }], ['false', { WRITER_FAIL: '1' }], ['false', { PUSH_SHA: 'main' }]]) {
    run(needed, extra);
    assert.equal(f.read('command-trace'), '', 'nothing was dispatched');
    assert.equal(f.read('output'), '', 'the register job is not skipped');
  }
});

function applyFixture(t, targetRef, count = 1) {
  const f = fixture(t);
  // Packet validation itself remains covered by archive-reviewed-apply-bridge.test.mjs.
  // This boundary fixture supplies a successful inspection so the *workflow* main guard must act.
  f.put('archive/tools/meta-foundation/archive-reviewed-apply-staging.mjs',
    `console.log(JSON.stringify(${JSON.stringify({ targetRef, targetBaseSha: '3'.repeat(40), applyId: 'sealed-recovery-fixture' })}));\n`);
  fs.mkdirSync(path.join(f.dir, '.archive-apply/inbox'), { recursive: true });
  for (let i = 0; i < count; i++) f.put(`.archive-apply/inbox/packet-${i}.json`, '{}\n');
  const command = shell(step(legacy, /^        id: packet$/m)) + '\nprintf "reached\\n" > later-write-stage\n';
  return { ...f, result: f.run(command) };
}

test('actual legacy guard rejects main before any write-stage output and preserves non-main recovery routing', t => {
  const main = applyFixture(t, 'main');
  assert.equal(main.result.status, 1);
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

test('Pages checks and packages the fixed registered tree, then gates receipt and deployment', () => {
  const build = job(pages, 'build');
  const deploy = job(pages, 'deploy');
  assert.match(build, /ref: \$\{\{ inputs\.registered_main_sha \|\| github\.sha \}\}/);
  assert.match(build, /persist-credentials: false/);
  assert.match(build, /git merge-base --is-ancestor "\$REGISTERED_MAIN_SHA" origin\/main/);
  assert.match(step(build, /^        id: registered$/m), /archive-registration-writer\.mjs --check/);
  assert.match(step(build, /^        id: package_shards$/m), /node --max-old-space-size=6144 archive\/tools\/build-archive2-catalog\.mjs --package-only/);
  assert.match(step(build, /^        id: archive2_runtime$/m), /check-archive2-runtime\.cjs --registered/);
  assert.doesNotMatch(build, /archive\/build_db\.py|archive-pages-registration-derive\.sh|reviewed-meta-register-pass\.sh|archive-main-auto-meta-pass\.sh/);
  assert.match(step(build, /^        id: snapshot_guard$/m), /git diff --exit-code HEAD --/);
  const gate = step(build, /^        id: release_gate$/m);
  assert.match(gate, /STEPS_JSON: \$\{\{ toJSON\(steps\) \}\}/);
  const required = /--required ([\w,]+)/.exec(gate)?.[1].split(',');
  for (const id of ['registered', 'package_shards', 'pages_build', 'release_order', 'staged_site_chrome', 'worker_order', 'snapshot_guard']) {
    assert.ok(required?.includes(id), `${id} outcome must reach the release gate`);
  }
  assert.ok(build.indexOf('id: release_gate') < build.indexOf('id: release_receipt'));
  assert.ok(build.indexOf('id: release_receipt') < build.indexOf('uses: actions/upload-pages-artifact'));
  assert.match(step(build, /^        id: release_receipt$/m), /--registered-main-sha "\$REGISTERED_MAIN_SHA"/);
  assert.match(deploy, /needs: build/);
  assert.match(deploy, /if: needs\.build\.outputs\.ready == 'true' && needs\.build\.outputs\.needed == 'true'/);
  assert.doesNotMatch(deploy, /always\(\)|continue-on-error|contents: write/);
});

test('one main push entrypoint and periodic reconciliation preserve interrupted-run recovery', () => {
  assert.match(writer, /^  push:\n    branches: \[main\]/m);
  assert.match(writer, /^  schedule:\n    - cron:/m);
  assert.match(pages, /^  schedule:\n    - cron:/m);
  assert.match(pages, /^  workflow_dispatch:/m);
  assert.doesNotMatch(pages, /^  (?:push|workflow_run):/m, 'publication does not fan out from duplicate registration events');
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
    const result = f.run(shell(step(block, /name: Initialize runner evidence paths/)), { RUNNER_TEMP: temp, GITHUB_ENV: envFile });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(fs.readFileSync(envFile, 'utf8'), `${variable}=${temp}/${suffix}\n`);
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
  assert.match(result.stdout + result.stderr, /workflow version differs from the registered snapshot/);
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
