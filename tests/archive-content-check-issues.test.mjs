import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { isSupportedArchiveRun, reconcileCheckReport } from '../tools/ci/archive-registration-assistant.mjs';
import { writeLegacyMetadataDefectReport } from '../archive/tools/intelligence/sync-pending-question-metadata-v1.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const asset = 'archive/assets/images/25_왕운중_2학기_중간_중2_유사/q24-solution.svg';
const check = {
  asset, uid: 'wangun-24', role: 'solution', code: 'SVG_ACCESSIBILITY_KOREAN_REQUIRED',
  location: 'title', status: 'fail',
};
const revision = n => String(n).padStart(40, '0');

test('assistant accepts post-Pages workflow_run registration from this repo main only', () => {
  const run = { path: '.github/workflows/archive-main-auto-meta.yml', event: 'workflow_run',
    head_branch: 'main', head_repository: { full_name: 'o/r' } };
  assert.equal(isSupportedArchiveRun(run, 'o/r'), true);
  assert.equal(isSupportedArchiveRun({ ...run, head_repository: { full_name: 'fork/r' } }, 'o/r'), false);
  assert.equal(isSupportedArchiveRun({ ...run, head_branch: 'feature' }, 'o/r'), false);
  assert.equal(isSupportedArchiveRun({ ...run, path: '.github/workflows/archive-pages-release.yml' }, 'o/r'), false,
    'a Pages workflow_run does not create a second registrar failure incident');
});

test('metadata OPEN diagnostics close only for the same UID, source, role, and code', () => {
  const issues = [];
  const actions = {
    save: (issue, update) => ({ number: issue?.number || 88, ...update }),
    canAdvance: () => true,
  };
  const metadataCheck = {
    uid: 'qid_v1_123', asset: 'archive/exams/similar/high/h1/2final/example.js',
    sourceQid: 20, role: 'metadata', code: 'LEGACY_REVIEW_BIND_FAIL', status: 'fail',
  };
  const apply = (id, row) => reconcileCheckReport({ schemaVersion: 1, sha: revision(id), checks: [row] },
    { repository: 'o/r', id }, issues, actions);
  apply(1, metadataCheck);
  assert.equal(issues.length, 1);
  assert.equal(issues[0].state, 'open');
  assert.match(issues[0].title, /\[메타 등록\]/);
  assert.match(issues[0].body, /이 문항만 등록을 열어두고 나머지 검수를 계속합니다/);
  apply(2, { ...metadataCheck, uid: 'qid_v1_other', status: 'pass' });
  assert.equal(issues[0].state, 'open', 'another question cannot close this OPEN item');
  apply(3, { ...metadataCheck, code: 'A_DIFFERENT_CHECK', status: 'pass' });
  assert.equal(issues[0].state, 'open', 'another check cannot close this OPEN item');
  apply(4, { ...metadataCheck, status: 'pass' });
  assert.equal(issues[0].state, 'closed');
  assert.match(issues[0].body, /같은 메타 검사 통과/);
});

test('legacy metadata diagnostics are written as real per-item checks tied to the current Git SHA', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-metadata-diagnostics-'));
  try {
    const reportPath = path.join(dir, 'metadata.json');
    const checks = [{ uid: 'qid_v1_123', asset: 'archive/exams/similar/high/h1/2final/example.js',
      role: 'metadata', code: 'LEGACY_REVIEW_BIND_FAIL', sourceQid: 20, status: 'fail' }];
    const first = writeLegacyMetadataDefectReport(checks, reportPath);
    assert.match(first.sha, /^[a-f0-9]{40}$/);
    assert.equal(first.sha, execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim());
    assert.deepEqual(JSON.parse(fs.readFileSync(reportPath, 'utf8')), first);
    assert.deepEqual(first.checks, checks, 'the reporter preserves only the observed result');
    assert.throws(() => writeLegacyMetadataDefectReport([{
      ...checks[0], uid: 'qid_v1_123', status: 'pass', asset: 'archive/exams/../outside.js',
    }], reportPath), /Invalid question-level metadata defect report/);
    assert.throws(() => writeLegacyMetadataDefectReport(checks, path.join(root, 'intruder.json')),
      /outside the repository/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('migrates the original Wangun issue and requires positive evidence from its exact checker to close it', () => {
  const issues = [{ number: 3431, title: '[자동 진단] Archive 등록기 차단 오류', state: 'open',
    body: `<!-- archive-registration-assistant:v1 -->\n- 대상: \`${asset}\`\n- 오류 코드: \`${check.code}\`` }];
  const actions = {
    save: (issue, update) => ({ number: issue?.number ?? issues.length + 4000, ...update }),
    canAdvance: (a, b) => a < b,
  };
  const apply = (runId, rev, checks) => reconcileCheckReport(
    { schemaVersion: 1, sha: revision(rev), checks }, { id: runId, repository: 'example/archive' }, issues, actions);
  apply(1, 1, [check, check]);
  apply(2, 2, [{ ...check, uid: 'wangun-25', asset: asset.replace('24', '25'), status: 'pass' }]);
  apply(3, 2, [check]);
  assert.equal(issues.length, 1);
  assert.equal(issues[0].number, 3431);
  assert.equal(issues[0].state, 'open');
  assert.match(issues[0].body, /actions\/runs\/3/);
  apply(4, 2, [{ ...check, code: 'DIFFERENT_CODE', status: 'pass' }]);
  apply(5, 2, [{ ...check, role: 'problem', status: 'pass' }]);
  apply(6, 2, []);
  assert.equal(issues[0].state, 'open');
  apply(7, 3, [{ ...check, uid: undefined, status: 'pass' }]);
  assert.equal(issues[0].state, 'closed');
  apply(8, 5, [{ ...check, status: 'pass' }]);
  apply(9, 4, [check]); // An older Pages run finishes later.
  assert.equal(issues[0].state, 'closed');
  apply(10, 6, [{ ...check, uid: undefined }]);
  apply(11, 6, [check]); // A retry reopens the same issue.
  assert.equal(issues.length, 1);
  assert.equal(issues[0].state, 'open');
});

test('all checks for one role must pass; an asset-only issue also acquires the known UID', () => {
  const issues = [];
  const actions = {
    save: (existing, update) => ({ number: existing?.number || 10, ...update }),
    canAdvance: () => true,
  };
  const apply = (id, checks) => reconcileCheckReport(
    { schemaVersion: 1, sha: revision(id), checks }, { id, repository: 'o/r' }, issues, actions);
  apply(1, [{ ...check, uid: undefined }]);
  apply(2, [check, { ...check, asset: asset + '-second', status: 'pass' }]);
  assert.equal(issues.length, 1);
  assert.equal(issues[0].state, 'open');
  assert.match(issues[0].body, /wangun-24/);
  apply(3, [{ ...check, status: 'pass' }]);
  assert.equal(issues[0].state, 'closed');
});

test('an issue API failure is visible in the independent assistant and a later successful run can retry', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-diagnosis-test-'));
  try {
    const run = { id: 123, run_attempt: 2, path: '.github/workflows/archive-pages-release.yml',
      head_branch: 'main', status: 'completed', event: 'workflow_dispatch', conclusion: 'success',
      head_repository: { full_name: 'o/r' }, head_sha: revision(2) };
    const report = { schemaVersion: 1, sha: revision(1), checks: [check] };
    const mock = `#!/usr/bin/env node
const fs = require('node:fs'), path = require('node:path');
const args = process.argv.slice(2);
const has = value => args.some(arg => arg.includes(value));
if (has('/artifacts?name=')) console.log(JSON.stringify({ artifacts: [{ id: 44, name: 'archive-content-checks-123-2' }] }));
else if (has('/actions/artifacts/44/zip')) process.stdout.write(fs.readFileSync(process.env.PAGES_TEST_ZIP));
else if (args[0] === 'run' && args[1] === 'download') {
  fs.writeFileSync(path.join(args[args.indexOf('--dir') + 1], 'checks.json'), process.env.EXAMPLE_REPORT);
} else if (args.includes('repos/o/r/actions/runs/123')) console.log(process.env.EXAMPLE_RUN);
else if (has('issues?creator=')) process.exit(0);
else if (has('/issues') && args.includes('POST')) {
  if (process.env.BREAK_API) { console.error('HTTP 503'); process.exit(1); }
  console.log(JSON.stringify({ number: 3431, state: 'open' }));
} else { console.error('Unexpected arguments', args); process.exit(1); }
`;
    fs.writeFileSync(path.join(dir, 'gh'), mock, { mode: 0o755 });
    const env = { ...process.env, PATH: dir + path.delimiter + process.env.PATH, GITHUB_REPOSITORY: 'o/r',
      GITHUB_STEP_SUMMARY: path.join(dir, 'summary'), EXAMPLE_RUN: JSON.stringify(run),
      EXAMPLE_REPORT: JSON.stringify(report), BREAK_API: '1' };
    const execute = () => spawnSync(process.execPath, ['tools/ci/archive-registration-assistant.mjs', '123'],
      { cwd: root, encoding: 'utf8', env });
    const failed = execute();
    assert.equal(failed.status, 1);
    assert.match(failed.stderr, /HTTP 503/);
    assert.match(fs.readFileSync(env.GITHUB_STEP_SUMMARY, 'utf8'), /진단 오류/);
    env.BREAK_API = '';
    const retried = execute();
    assert.equal(retried.status, 0, retried.stderr);
    assert.match(retried.stdout, /CREATED #3431 open/);

    // A checked Pages report can arrive while the separate release deployment is still running.
    const artifact = path.join(dir, 'checks.zip');
    fs.writeFileSync(path.join(dir, 'pages.json'), JSON.stringify(report));
    execFileSync('zip', ['-q', artifact, 'pages.json'], { cwd: dir });
    Object.assign(env, { PAGES_TEST_ZIP: artifact, PAGES_CHECK_ATTEMPT: '2',
      PAGES_CHECK_ARTIFACT_ID: '44', PAGES_CHECK_REGISTERED_SHA: report.sha });
    const verify = (runChanges, inputChanges = {}) => {
      const result = spawnSync(process.execPath, ['tools/ci/archive-registration-assistant.mjs', '123'],
        { cwd: root, encoding: 'utf8', env: { ...env, EXAMPLE_RUN: JSON.stringify({ ...run, status: 'in_progress', ...runChanges }), ...inputChanges } });
      return result;
    };
    assert.match(verify({}).stdout, /CREATED #3431 open/);
    fs.writeFileSync(path.join(dir, 'r2.json'), JSON.stringify({
      ...report, checks: [{ asset: 'archive/assets/images/stale.svg', code: 'R2_IMAGE_NOT_CURRENT', status: 'fail' }]
    }));
    execFileSync('zip', ['-q', artifact, 'r2.json'], { cwd: dir });
    // Pages has uploaded both reports but its deploy job may still be queued.
    const bothReports = verify({ status: 'queued' });
    assert.equal(bothReports.status, 0, bothReports.stderr);
    assert.equal((bothReports.stdout.match(/CREATED #3431 open/g) || []).length, 2);
    for (const [overrides, inputs, reason] of [
      [{ path: '.github/workflows/archive-main-auto-meta.yml' }, {}, /does not match the requested run/],
      [{ id: 456 }, {}, /does not match the requested run/],
      [{}, { PAGES_CHECK_ATTEMPT: '3' }, /attempt is unavailable/],
      [{}, { PAGES_CHECK_ARTIFACT_ID: '45' }, /different ID/],
      [{}, { PAGES_CHECK_REGISTERED_SHA: revision(3) }, /does not match its registered SHA/],
      [{}, { PAGES_CHECK_ATTEMPT: '' }, /Invalid Pages check handoff/],
    ]) {
      const result = verify(overrides, inputs);
      assert.equal(result.status, 1);
      assert.match(result.stderr, reason);
      assert.doesNotMatch(result.stdout, /CREATED|UPDATED/);
    }
    for (const overrides of [{ head_branch: 'feature' }, { event: 'pull_request' },
      { head_repository: { full_name: 'outside/fork' } }, { run_attempt: 3 }]) {
      const result = verify(overrides);
      assert.equal(result.status, 0, result.stderr);
      assert.match(result.stdout, /SKIPPED:/);
      assert.doesNotMatch(result.stdout, /CREATED|UPDATED/);
    }
    const withoutHandoff = verify({ path: '.github/workflows/archive-main-auto-meta.yml' },
      { PAGES_CHECK_ATTEMPT: '', PAGES_CHECK_ARTIFACT_ID: '', PAGES_CHECK_REGISTERED_SHA: '' });
    assert.match(withoutHandoff.stdout, /has not completed/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('two failing SVGs on one UID stay one open issue until both files have explicitly passed', () => {
  const issues = [];
  const actions = {
    save: (issue, fields) => ({ number: issue?.number || 3431, ...fields }),
    canAdvance: () => true,
  };
  const first = check, second = { ...check, asset: 'archive/assets/images/q24-detail.svg' };
  const apply = (id, checks) => reconcileCheckReport({ schemaVersion: 1, sha: revision(id), checks },
    { repository: 'o/r', id }, issues, actions);
  apply(1, [first, second]);
  apply(2, [{ ...first, status: 'pass' }]);
  assert.equal(issues.length, 1);
  assert.equal(issues[0].state, 'open');
  assert.ok(issues[0].body.includes(second.asset));
  apply(3, [{ ...second, uid: undefined, status: 'pass' }]);
  assert.equal(issues.length, 1);
  assert.equal(issues[0].state, 'closed');
});
