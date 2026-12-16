import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { auditGitGrowth, FOOTPRINT_LIMITS } from '../tools/check-git-growth.mjs';

test('per-file ordinary limit stays 64 MiB; the whole-change-set limit is a separate 512 MiB', () => {
  assert.equal(FOOTPRINT_LIMITS.changedBlobBytes, 64 * 1024 * 1024);
  assert.equal(FOOTPRINT_LIMITS.changesetBytes, 512 * 1024 * 1024);
  assert.equal(FOOTPRINT_LIMITS.analysisBlobBytes, 2 * 1024 * 1024);
  assert.equal(FOOTPRINT_LIMITS.transientBlobBytes, 8 * 1024 * 1024);
});

test('change-set limit blocks an over-cap total of individually allowed files, and a larger cap admits it', () => {
  const repo = makeRepo();
  try {
    for (const name of ['a', 'b', 'c']) write(repo.root, `receipts/${name}.bin`, Buffer.alloc(1024 * 1024, name.charCodeAt(0)));
    commit(repo.root, 'three 1 MiB files');
    const capped = auditGitGrowth({ root: repo.root, base: repo.base, head: 'HEAD', changesetBytes: 2 * 1024 * 1024 });
    assert.equal(capped.ok, false);
    assert.ok(capped.errors.some(error => error.startsWith('GIT_GROWTH_CHANGESET_LIMIT:')));
    assert.ok(!capped.errors.some(error => error.startsWith('GIT_GROWTH_FILE_LIMIT:')));
    const relaxed = auditGitGrowth({ root: repo.root, base: repo.base, head: 'HEAD', changesetBytes: 4 * 1024 * 1024 });
    assert.equal(relaxed.ok, true, relaxed.errors.join('\n'));
    assert.equal(relaxed.limits.changesetBytes, 4 * 1024 * 1024);
  } finally {
    cleanRepo(repo);
  }
});

test('a PR test-merge is charged only for its own change when the event base is stale', () => {
  const repo = makeRepo();
  try {
    const git = (...args) => execFileSync('git', args, { cwd: repo.root, encoding: 'utf8' }).trim();
    git('switch', '--quiet', '-c', 'pr');
    write(repo.root, 'receipts/pr-change.txt', 'small PR change\n');
    commit(repo.root, 'PR change');
    const prHead = git('rev-parse', 'HEAD');
    git('switch', '--quiet', '--detach', repo.base);
    write(repo.root, 'receipts/other-people.bin', Buffer.alloc(3 * 1024 * 1024, 9));
    commit(repo.root, 'main moved after the PR opened');
    const mainTip = git('rev-parse', 'HEAD');
    git('merge', '--quiet', '--no-ff', '-m', 'test merge', prHead);
    const merge = git('rev-parse', 'HEAD');
    const cap = 1024 * 1024;
    // The stale event base reproduces the defect: main's 3 MiB is charged to the PR.
    const stale = auditGitGrowth({ root: repo.root, base: repo.base, head: merge, changesetBytes: cap });
    assert.ok(stale.errors.some(error => error.startsWith('GIT_GROWTH_CHANGESET_LIMIT:')));
    // The merge's first parent is the base tip it was merged onto: only the PR's own file counts.
    assert.equal(git('rev-parse', `${merge}^1`), mainTip);
    const fixed = auditGitGrowth({ root: repo.root, base: mainTip, head: merge, changesetBytes: cap });
    assert.equal(fixed.ok, true, fixed.errors.join('\n'));
    assert.deepEqual(fixed.files.map(file => file.path), ['receipts/pr-change.txt']);
  } finally {
    cleanRepo(repo);
  }
});

test('ordinary change between 32 and 64 MiB passes the growth audit', () => {
  const repo = makeRepo();
  try {
    write(repo.root, 'receipts/large-but-allowed.bin', Buffer.alloc(40 * 1024 * 1024, 0x5a));
    execFileSync('git', ['add', '--', 'receipts/large-but-allowed.bin'], { cwd: repo.root });
    const head = execFileSync('git', ['write-tree'], { cwd: repo.root, encoding: 'utf8' }).trim();
    const commitOid = execFileSync('git', ['commit-tree', head, '-p', repo.base, '-m', 'allowed 40 MiB change'], {
      cwd: repo.root, encoding: 'utf8',
    }).trim();
    const report = auditGitGrowth({ root: repo.root, base: repo.base, head: commitOid });
    assert.equal(report.ok, true, report.errors.join('\n'));
    assert.equal(report.countedChangedBytes, 40 * 1024 * 1024);
  } finally {
    cleanRepo(repo);
  }
});

test('only the exact question identity map can grow to 96 MiB and its bytes still count', () => {
  const repo = makeRepo();
  const file = 'archive/data/question_identity_map.json';
  const near = 'archive/data/question_identity_map-copy.json';
  try {
    const emittedBytes = 71742957;
    const max = 96 * 1024 * 1024;
    assert.equal(FOOTPRINT_LIMITS.identityMapBytes, max);
    write(repo.root, file, Buffer.alloc(emittedBytes, 65));
    const preview = opts => auditGitGrowth({ root: repo.root, base: repo.base, head: 'HEAD', ...opts });
    const first = preview();
    assert.equal(first.ok, true, first.errors.join('; '));
    assert.equal(first.files.find(f => f.path === file).limitBytes, max);
    assert.ok(preview({ changesetBytes: emittedBytes - 1 }).errors.some(e => e.startsWith('GIT_GROWTH_CHANGESET_LIMIT:')));
    write(repo.root, file, Buffer.alloc(max, 66));
    assert.equal(preview().ok, true);
    write(repo.root, near, Buffer.alloc(emittedBytes, 67));
    write(repo.root, file, Buffer.alloc(max + 1, 68));
    const errors = preview().errors;
    assert.ok(errors.some(e => e.startsWith('GIT_GROWTH_FILE_LIMIT:' + near + ':' + emittedBytes + ':67108864:')));
    assert.ok(errors.some(e => e.startsWith('GIT_GROWTH_FILE_LIMIT:' + file + ':' + (max + 1) + ':' + max + ':')));
  } finally {
    cleanRepo(repo);
  }
});

function makeRepo() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-growth-policy-'));
  execFileSync('git', ['init', '--quiet'], { cwd: root, stdio: 'ignore' });
  execFileSync('git', ['config', 'user.email', 'policy-test@example.invalid'], { cwd: root });
  execFileSync('git', ['config', 'user.name', 'Policy Test'], { cwd: root });
  fs.writeFileSync(path.join(root, '.gitignore'), '/archive/analysis/**\n');
  commit(root, 'baseline');
  const base = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
  return { root, base };
}

function write(root, relative, content) {
  const file = path.join(root, relative);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  return file;
}

function commit(root, message) {
  execFileSync('git', ['add', '-A'], { cwd: root });
  execFileSync('git', ['commit', '--quiet', '-m', message], { cwd: root });
}

function cleanRepo(run) {
  try { fs.rmSync(run.root, { recursive: true, force: true }); } catch {}
}

test('ignore rules hide only rebuildable snapshot folders and the static-site output', () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'git-growth-ignore-'));
  try {
    fs.copyFileSync(path.join(import.meta.dirname, '..', '.gitignore'), path.join(tempRoot, '.gitignore'));
    execFileSync('git', ['init', '--quiet'], { cwd: tempRoot, stdio: 'ignore' });
    for (const relative of ['archive/analysis/run/conflict-stage-snapshots/catalog.bin', 'archive/evidence/run/physical-evidence.json', '_site/index.html']) {
      assert.doesNotThrow(() => execFileSync('git', ['check-ignore', '--no-index', '-q', '--', relative], { cwd: tempRoot, stdio: 'ignore' }));
    }
    assert.throws(() => execFileSync('git', ['check-ignore', '--no-index', '-q', '--',
      'archive/data/evidence-authority/v1/index.json'], { cwd: tempRoot, stdio: 'ignore' }));
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});

test('all changed analysis outputs are forbidden while production authority receipts remain allowed', () => {
  const repo = makeRepo();
  try {
    write(repo.root, 'archive/analysis/run/catalog.snapshot.json', Buffer.alloc(3 * 1024 * 1024));
    write(repo.root, 'archive/analysis/run/receipt.json', JSON.stringify({ status: 'captured', count: 2 }));
    write(repo.root, 'archive/data/evidence-authority/v1/receipt.json', JSON.stringify({ status: 'FULL_BYTES_VERIFIED', count: 2 }));
    execFileSync('git', ['add', '-f', 'archive/analysis/run/catalog.snapshot.json', 'archive/analysis/run/receipt.json', 'archive/data/evidence-authority/v1/receipt.json'], { cwd: repo.root });
    commit(repo.root, 'add analysis evidence');
    const report = auditGitGrowth({ root: repo.root, base: repo.base, head: 'HEAD' });
    assert.equal(report.ok, false);
    assert.ok(report.errors.some(error => error === 'GIT_RAW_OUTPUT_FORBIDDEN:archive/analysis/run/catalog.snapshot.json'));
    assert.ok(report.errors.some(error => error === 'GIT_RAW_OUTPUT_FORBIDDEN:archive/analysis/run/receipt.json'));
    assert.ok(report.files.some(file => file.path === 'archive/data/evidence-authority/v1/receipt.json' && file.checked));
    assert.ok(!report.errors.some(error => error.includes('archive/data/evidence-authority/v1/receipt.json')));
  } finally {
    cleanRepo(repo);
  }
});

test('production images and the canonical catalog projection are explicit large-data lanes', () => {
  const repo = makeRepo();
  try {
    write(repo.root, 'archive/assets/images/approved/diagram.png', Buffer.alloc(10 * 1024 * 1024));
    write(repo.root, 'archive/data/archive2-catalog.json', Buffer.alloc(40 * 1024 * 1024));
    commit(repo.root, 'add production data');
    const report = auditGitGrowth({ root: repo.root, base: repo.base, head: 'HEAD' });
    assert.equal(report.ok, true, report.errors.join('\n'));
    assert.ok(report.files.filter(file => !file.checked).length >= 2);
  } finally {
    cleanRepo(repo);
  }
});

// The question metadata is committed as one small shard per exam. The assembled one-file form is no longer a large-data lane, so
// committing it again (it is ignored, but a force-add is possible) is held to the ordinary per-file cap.
test('the assembled question_metadata.json is no longer an exempt large file', () => {
  const repo = makeRepo();
  try {
    write(repo.root, 'archive/data/question_metadata.json', Buffer.alloc(70 * 1024 * 1024));
    commit(repo.root, 'add the assembled metadata file');
    const report = auditGitGrowth({ root: repo.root, base: repo.base, head: 'HEAD' });
    assert.equal(report.ok, false);
  } finally {
    cleanRepo(repo);
  }
});

test('a force-staged ignored snapshot is detected before commit', () => {
  const repo = makeRepo();
  try {
    write(repo.root, 'archive/analysis/run/forced.snapshot.json', Buffer.alloc(3 * 1024 * 1024));
    execFileSync('git', ['add', '-f', 'archive/analysis/run/forced.snapshot.json'], { cwd: repo.root });
    const report = auditGitGrowth({ root: repo.root, base: repo.base, head: 'HEAD' });
    assert.equal(report.ok, false);
    assert.ok(report.errors.some(error => error.includes('forced.snapshot.json')));
  } finally {
    cleanRepo(repo);
  }
});

test('visible untracked output is checked before it is staged', () => {
  const repo = makeRepo();
  try {
    write(repo.root, 'reports/untracked-capture.capture.json', Buffer.alloc(9 * 1024 * 1024));
    const report = auditGitGrowth({ root: repo.root, base: repo.base, head: 'HEAD' });
    assert.equal(report.ok, false);
    assert.ok(report.errors.some(error => error.includes('untracked-capture.capture.json')));
  } finally {
    cleanRepo(repo);
  }
});

test('raw artifacts are forbidden in designated output roots even when small', () => {
  const repo = makeRepo();
  try {
    for (const relative of [
      'output/run.json',
      'reports/run.json',
      'render_review/run.json',
      'artifacts/run.json',
      'archive-work/run.json',
      'archive/evidence/run.json',
      'evidence/run.json',
      '스캔_인테이크_산출물/run.json'
    ]) write(repo.root, relative, '{"ok":true}\n');
    commit(repo.root, 'add small raw outputs');
    const report = auditGitGrowth({ root: repo.root, base: repo.base, head: 'HEAD' });
    assert.equal(report.ok, false);
    for (const relative of [
      'output/run.json',
      'reports/run.json',
      'render_review/run.json',
      'artifacts/run.json',
      'archive-work/run.json',
      'archive/evidence/run.json',
      'evidence/run.json',
      '스캔_인테이크_산출물/run.json'
    ]) assert.ok(report.errors.includes(`GIT_RAW_OUTPUT_FORBIDDEN:${relative}`), relative);
  } finally {
    cleanRepo(repo);
  }
});

test('a force-staged small archive/evidence file remains forbidden despite the ignore rule', () => {
  const repo = makeRepo();
  try {
    fs.copyFileSync(path.join(import.meta.dirname, '..', '.gitignore'), path.join(repo.root, '.gitignore'));
    execFileSync('git', ['add', '.gitignore'], { cwd: repo.root });
    commit(repo.root, 'install production cold-root ignores');
    const base = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo.root, encoding: 'utf8' }).trim();
    const relative = 'archive/evidence/run/physical-evidence.json';
    write(repo.root, relative, '{"status":"captured"}\n');
    assert.doesNotThrow(() => execFileSync('git', ['check-ignore', '-q', '--', relative], { cwd: repo.root, stdio: 'ignore' }));
    execFileSync('git', ['add', '-f', relative], { cwd: repo.root });
    const report = auditGitGrowth({ root: repo.root, base, head: 'HEAD' });
    assert.equal(report.ok, false);
    assert.ok(report.errors.includes(`GIT_RAW_OUTPUT_FORBIDDEN:${relative}`));
  } finally {
    cleanRepo(repo);
  }
});

test('only the three canonical generated inputs are allowed under archive/_generated', () => {
  const repo = makeRepo();
  try {
    const allowed = [
      'archive/_generated/intelligence/meta-foundation/h2-math2-continuity/STAGE6_FINAL_FOUNDATION.json',
      'archive/_generated/intelligence/phase1/middle1-foundation/global/B01_B16_CANONICAL_MAPPING.json',
      'archive/_generated/intelligence/phase1/middle1-foundation/global/B01_B16_SOURCE_NORMALIZATION_RECEIPT.json'
    ];
    for (const relative of [...allowed, 'archive/_generated/intelligence/other/generated-output.json']) {
      const destination = path.join(repo.root, relative);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.writeFileSync(destination, '{"ok":true}\n');
    }
    commit(repo.root, 'add canonical generated inputs');
    const report = auditGitGrowth({ root: repo.root, base: repo.base, head: 'HEAD' });
    assert.equal(report.ok, false);
    assert.ok(report.errors.includes('GIT_RAW_OUTPUT_FORBIDDEN:archive/_generated/intelligence/other/generated-output.json'));
    for (const relative of allowed) assert.ok(!report.errors.some(error => error.includes(relative)), relative);
  } finally {
    cleanRepo(repo);
  }
});

test('new large transient patch is blocked and unchanged legacy size is grandfathered', () => {
  const repo = makeRepo();
  try {
    write(repo.root, 'archive/analysis/legacy.json', Buffer.alloc(3 * 1024 * 1024, 1));
    execFileSync('git', ['add', '-f', 'archive/analysis/legacy.json'], { cwd: repo.root });
    commit(repo.root, 'add historical large evidence');
    const legacy = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo.root, encoding: 'utf8' }).trim();
    assert.equal(auditGitGrowth({ root: repo.root, base: legacy, head: 'HEAD' }).ok, true);
    write(repo.root, 'reports/new-change.patch', Buffer.alloc(9 * 1024 * 1024));
    commit(repo.root, 'add patch artifact');
    const report = auditGitGrowth({ root: repo.root, base: legacy, head: 'HEAD' });
    assert.equal(report.ok, false);
    assert.ok(report.errors.some(error => error.includes('new-change.patch')));
  } finally {
    cleanRepo(repo);
  }
});

test('same-size rewrite of an existing large analysis blob is checked', () => {
  const repo = makeRepo();
  try {
    const relative = 'archive/analysis/legacy/catalog.json';
    write(repo.root, relative, Buffer.alloc(3 * 1024 * 1024, 1));
    execFileSync('git', ['add', '-f', relative], { cwd: repo.root });
    commit(repo.root, 'establish legacy catalog');
    const base = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo.root, encoding: 'utf8' }).trim();
    write(repo.root, relative, Buffer.alloc(3 * 1024 * 1024, 2));
    execFileSync('git', ['add', '-f', relative], { cwd: repo.root });
    commit(repo.root, 'rewrite same-size catalog');
    const report = auditGitGrowth({ root: repo.root, base, head: 'HEAD' });
    assert.equal(report.ok, false);
    assert.ok(report.errors.some(error => error.includes('legacy/catalog.json')));
  } finally {
    cleanRepo(repo);
  }
});

test('reused blob content is counted once across changed paths', () => {
  const repo = makeRepo();
  try {
    const payload = Buffer.alloc(128 * 1024, 7);
    write(repo.root, 'receipts/first.json', payload);
    write(repo.root, 'receipts/second.json', payload);
    commit(repo.root, 'reuse receipt bytes');
    const report = auditGitGrowth({ root: repo.root, base: repo.base, head: 'HEAD' });
    assert.equal(report.ok, true, report.errors.join('\n'));
    assert.equal(report.countedChangedBytes, payload.length);
  } finally {
    cleanRepo(repo);
  }
});

test('working-tree CRLF conversion follows the Git clean-filter path', () => {
  const repo = makeRepo();
  try {
    write(repo.root, '.gitattributes', '*.txt text\n');
    write(repo.root, 'receipt.txt', 'status=PASS\n');
    commit(repo.root, 'add text receipt');
    const base = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo.root, encoding: 'utf8' }).trim();
    write(repo.root, 'receipt.txt', 'status=PASS\r\n');
    const report = auditGitGrowth({ root: repo.root, base, head: 'HEAD' });
    assert.equal(report.ok, true, report.errors.join('\n'));
    assert.equal(report.files.some(file => file.path === 'receipt.txt' && file.checked), false);
  } finally {
    cleanRepo(repo);
  }
});

test('non-image file under an image directory is not a production exemption', () => {
  const repo = makeRepo();
  try {
    write(repo.root, 'archive/assets/images/approved/catalog.bin', Buffer.alloc(65 * 1024 * 1024));
    commit(repo.root, 'add oversized non-image data');
    const report = auditGitGrowth({ root: repo.root, base: repo.base, head: 'HEAD' });
    assert.equal(report.ok, false);
    assert.ok(report.errors.some(error => error.includes('catalog.bin')));
  } finally {
    cleanRepo(repo);
  }
});

test('zero-before initial push requires a full-history audit for a root commit', () => {
  const repo = makeRepo();
  try {
    assert.throws(
      () => auditGitGrowth({ root: repo.root, base: '0'.repeat(40), head: 'HEAD' }),
      /INITIAL_PUSH_BASE_UNAVAILABLE: full-history audit is required/
    );
  } finally {
    cleanRepo(repo);
  }
});

test('zero-before initial push requires a full-history audit for a multi-commit history', () => {
  const repo = makeRepo();
  try {
    write(repo.root, 'later.txt', 'second commit');
    commit(repo.root, 'second commit');
    assert.throws(
      () => auditGitGrowth({ root: repo.root, base: '0'.repeat(40), head: 'HEAD' }),
      /INITIAL_PUSH_BASE_UNAVAILABLE: full-history audit is required/
    );
  } finally {
    cleanRepo(repo);
  }
});

test('unrelated-root commits with identical trees pass the base-to-head audit', () => {
  const repo = makeRepo();
  try {
    write(repo.root, 'ordinary.txt', 'same tree contents\n');
    execFileSync('git', ['add', '--', 'ordinary.txt'], { cwd: repo.root });
    commit(repo.root, 'base history');
    const base = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo.root, encoding: 'utf8' }).trim();
    const tree = execFileSync('git', ['rev-parse', `${base}^{tree}`], { cwd: repo.root, encoding: 'utf8' }).trim();
    const unrelatedHead = execFileSync('git', ['commit-tree', tree, '-m', 'disconnected but identical tree'], { cwd: repo.root, encoding: 'utf8' }).trim();
    assert.throws(() => execFileSync('git', ['merge-base', base, unrelatedHead], { cwd: repo.root, stdio: 'ignore' }));
    assert.equal(execFileSync('git', ['rev-parse', `${unrelatedHead}^{tree}`], { cwd: repo.root, encoding: 'utf8' }).trim(), tree);

    const report = auditGitGrowth({ root: repo.root, base, head: unrelatedHead });
    assert.equal(report.ok, true, report.errors.join('\n'));
    assert.equal(report.countedChangedBytes, 0);
  } finally {
    cleanRepo(repo);
  }
});

test('active rewritten-history frontier blocks an identical-tree merge of old ancestry', () => {
  const repo = makeRepo();
  try {
    const oldBase = repo.base;
    const oldChanged = write(repo.root, 'old-only.txt', 'temporary old content\n');
    execFileSync('git', ['add', '--', 'old-only.txt'], { cwd: repo.root });
    commit(repo.root, 'old changed history');
    const oldChangedOid = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo.root, encoding: 'utf8' }).trim();
    fs.rmSync(oldChanged);
    execFileSync('git', ['add', '-A'], { cwd: repo.root });
    commit(repo.root, 'old revert to baseline tree');
    const oldRevert = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo.root, encoding: 'utf8' }).trim();

    const baselineTree = execFileSync('git', ['rev-parse', `${oldBase}^{tree}`], { cwd: repo.root, encoding: 'utf8' }).trim();
    const rewrittenRoot = execFileSync('git', ['commit-tree', baselineTree, '-m', 'post-filter main baseline'], { cwd: repo.root, encoding: 'utf8' }).trim();
    execFileSync('git', ['checkout', '--quiet', '--detach', rewrittenRoot], { cwd: repo.root });
    execFileSync('git', ['merge', '--quiet', '--no-ff', '--allow-unrelated-histories', oldRevert, '-m', 'merge old ancestry without tree change'], { cwd: repo.root });
    const mergedHead = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo.root, encoding: 'utf8' }).trim();
    assert.equal(execFileSync('git', ['rev-parse', `${mergedHead}^{tree}`], { cwd: repo.root, encoding: 'utf8' }).trim(), baselineTree);

    write(repo.root, 'tools/git-history-rewrite-policy.v1.json', JSON.stringify({
      schemaVersion: 'git-history-rewrite-policy/v1',
      status: 'ACTIVE',
      sourceCommitMapSha256: 'a'.repeat(64),
      sourceChangedOldCommitCount: 2,
      sourceAncestorGraphCommitCount: 4,
      baselinePostFilterMain: rewrittenRoot,
      deniedOldFrontier: [oldChangedOid]
    }, null, 2));
    const report = auditGitGrowth({ root: repo.root, base: rewrittenRoot, head: mergedHead });
    assert.equal(report.ok, false);
    assert.equal(report.rewriteHistory.status, 'BLOCKED_REWRITTEN_ANCESTRY');
    assert.ok(report.errors.includes(`GIT_HISTORY_REWRITTEN_ANCESTRY_FORBIDDEN:${oldChangedOid}`));
    assert.equal(report.rewriteHistory.baselinePostFilterMain, rewrittenRoot);
    assert.equal(report.rewriteHistory.sourceCommitMapSha256, 'a'.repeat(64));

    const cleanReport = auditGitGrowth({ root: repo.root, base: rewrittenRoot, head: rewrittenRoot });
    assert.equal(cleanReport.rewriteHistory.status, 'PASS_NO_REWRITTEN_ANCESTRY');
  } finally {
    cleanRepo(repo);
  }
});

test('unrelated-root tree comparison still rejects oversized ordinary and raw additions', () => {
  const repo = makeRepo();
  try {
    const base = repo.base;
    const ordinaryPath = 'receipts/disconnected-large.bin';
    const rawPath = 'archive/analysis/disconnected-raw.json';
    write(repo.root, ordinaryPath, Buffer.alloc(65 * 1024 * 1024, 0x5a));
    write(repo.root, rawPath, '{"status":"cold"}\n');
    execFileSync('git', ['add', '--', ordinaryPath], { cwd: repo.root });
    execFileSync('git', ['add', '-f', '--', rawPath], { cwd: repo.root });
    const tree = execFileSync('git', ['write-tree'], { cwd: repo.root, encoding: 'utf8' }).trim();
    const unrelatedHead = execFileSync('git', ['commit-tree', tree, '-m', 'disconnected oversized additions'], { cwd: repo.root, encoding: 'utf8' }).trim();
    const headPaths = execFileSync('git', ['ls-tree', '-r', '--name-only', unrelatedHead], { cwd: repo.root, encoding: 'utf8' });
    assert.ok(headPaths.split(/\r?\n/).includes(rawPath), 'detached head tree must include the raw file');
    execFileSync('git', ['read-tree', '--reset', base], { cwd: repo.root });
    fs.rmSync(path.join(repo.root, ordinaryPath), { force: true });
    fs.rmSync(path.join(repo.root, 'archive/analysis'), { recursive: true, force: true });
    assert.throws(() => execFileSync('git', ['merge-base', base, unrelatedHead], { cwd: repo.root, stdio: 'ignore' }));

    const report = auditGitGrowth({ root: repo.root, base, head: unrelatedHead, changesetBytes: 64 * 1024 * 1024 });
    assert.equal(report.ok, false);
    assert.ok(report.errors.some(error => error.startsWith('GIT_GROWTH_FILE_LIMIT:receipts/disconnected-large.bin:')));
    assert.ok(report.errors.includes(`GIT_RAW_OUTPUT_FORBIDDEN:${rawPath}`), report.errors.join('\n'));
    assert.ok(report.errors.some(error => error.startsWith('GIT_GROWTH_CHANGESET_LIMIT:')));
  } finally {
    cleanRepo(repo);
  }
});

test('bulk committed deletions use a bounded number of Git processes', () => {
  const repo = makeRepo();
  try {
    execFileSync('git', ['config', 'core.autocrlf', 'false'], { cwd: repo.root });
    const directory = 'archive/analysis/bulk-delete-fixture';
    for (let index = 0; index < 3000; index += 1) {
      write(repo.root, `${directory}/receipt-${String(index).padStart(4, '0')}.json`, '{"ok":true}\n');
    }
    execFileSync('git', ['add', '-f', '--', directory], { cwd: repo.root });
    commit(repo.root, 'add bulk deletion fixture');
    const base = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo.root, encoding: 'utf8' }).trim();
    fs.rmSync(path.join(repo.root, directory), { recursive: true, force: true });
    commit(repo.root, 'delete bulk analysis receipts');

    const metrics = {};
    const report = auditGitGrowth({ root: repo.root, base, head: 'HEAD', metrics });
    assert.equal(report.ok, true, report.errors.join('\n'));
    assert.equal(report.countedChangedBytes, 0);
    assert.equal(report.files.length, 0);
    assert.ok(metrics.gitCommands <= 12, `expected a bounded audit, got ${metrics.gitCommands} Git processes`);
  } finally {
    cleanRepo(repo);
  }
});

test('ignored local evidence retained after rm --cached is skipped with bounded Git processes', () => {
  const repo = makeRepo();
  try {
    const paths = Array.from({ length: 48 }, (_, index) => `archive/evidence/retained-${String(index).padStart(3, '0')}.json`);
    for (const [index, relative] of paths.entries()) write(repo.root, relative, `baseline evidence ${index}\n`);
    execFileSync('git', ['add', '-f', '--', ...paths], { cwd: repo.root });
    commit(repo.root, 'seed tracked cold evidence');
    const base = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo.root, encoding: 'utf8' }).trim();

    fs.appendFileSync(path.join(repo.root, '.gitignore'), '/archive/evidence/\n');
    execFileSync('git', ['rm', '--cached', '--', ...paths], { cwd: repo.root, stdio: 'ignore' });
    commit(repo.root, 'remove cold evidence from Git while retaining local copies');
    for (const [index, relative] of paths.entries()) {
      write(repo.root, relative, `locally modified retained evidence ${index}\n`);
    }
    assert.doesNotThrow(() => execFileSync('git', ['check-ignore', '-q', '--', paths[0]], { cwd: repo.root, stdio: 'ignore' }));

    const metrics = {};
    const report = auditGitGrowth({ root: repo.root, base, head: 'HEAD', metrics });
    assert.equal(report.ok, true, report.errors.join('\n'));
    assert.ok(metrics.gitCommands <= 12, `expected bounded Git work, got ${metrics.gitCommands} commands`);
    assert.ok(!report.files.some(file => paths.includes(file.path)));
  } finally {
    cleanRepo(repo);
  }
});

test('blobless audit charges a historical resurrection exactly as a full clone and fetches only changed blobs', () => {
  const repo = makeRepo();
  const partial = fs.mkdtempSync(path.join(os.tmpdir(), 'git-growth-promisor-'));
  const git = (root, ...args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim();
  try {
    git(repo.root, 'config', 'uploadpack.allowFilter', 'true');
    git(repo.root, 'config', 'uploadpack.allowAnySHA1InWant', 'true');
    write(repo.root, 'cold/unchanged', 'unrelated current blob');
    write(repo.root, 'cold/removed', 'unrelated historical blob');
    write(repo.root, 'cold/resurrected', 'reused from history');
    write(repo.root, 'outside/edited', 'previous');
    commit(repo.root, 'historical objects');
    const unrelated = ['cold/unchanged', 'cold/removed'].map(file => git(repo.root, 'rev-parse', 'HEAD:' + file));
    git(repo.root, 'rm', '--quiet', 'cold/removed', 'cold/resurrected');
    commit(repo.root, 'base after deletion');
    const base = git(repo.root, 'rev-parse', 'HEAD');
    write(repo.root, 'audit/reused', 'reused from history');
    write(repo.root, 'outside/edited', 'fresh content, outside the sparse worktree');
    commit(repo.root, 'resurrection and a fresh replacement');

    git(repo.root, 'clone', '--quiet', '--no-checkout', '--no-local', '--filter=blob:none', repo.root, partial);
    git(partial, 'sparse-checkout', 'set', 'audit');
    git(partial, 'checkout', '--quiet', 'HEAD');
    assert.equal(fs.existsSync(path.join(partial, 'outside/edited')), false);
    const missing = () => new Set(git(partial, 'rev-list', '--objects', '--no-object-names', '--all', '--missing=print').split('\n'));
    assert.ok(unrelated.every(oid => missing().has('?' + oid)));

    // A missing, required blob must not turn a failed fetch into a passing audit.
    git(partial, 'remote', 'set-url', 'origin', path.join(partial, 'unavailable-origin'));
    assert.throws(() => auditGitGrowth({ root: partial, base, head: 'HEAD' }), /GIT_GROWTH_BLOB_SIZE_UNAVAILABLE|Command failed/);
    git(partial, 'remote', 'set-url', 'origin', repo.root);
    const expected = auditGitGrowth({ root: repo.root, base, head: 'HEAD' });
    const actual = auditGitGrowth({ root: partial, base, head: 'HEAD' });
    assert.deepEqual(actual, expected);
    assert.equal(actual.countedChangedBytes, Buffer.byteLength('fresh content, outside the sparse worktree'));
    assert.equal(actual.files.find(file => file.path === 'outside/edited').baseBytes, Buffer.byteLength('previous'));
    assert.ok(unrelated.every(oid => missing().has('?' + oid)));
  } finally {
    cleanRepo(repo);
    cleanRepo({ root: partial });
  }
});

test('a staged object superseded by smaller worktree content is still charged at its own size', () => {
  const repo = makeRepo();
  try {
    write(repo.root, 'edited.txt', 'staged content');
    execFileSync('git', ['-C', repo.root, 'add', '--', 'edited.txt']);
    write(repo.root, 'edited.txt', 'x');
    const report = auditGitGrowth({ root: repo.root, base: repo.base, changesetBytes: 2 });
    assert.equal(report.ok, false);
    assert.equal(report.countedChangedBytes, Buffer.byteLength('staged content') + 1);
    assert.equal(report.files[0].candidateBytes, Buffer.byteLength('staged content'));
  } finally {
    cleanRepo(repo);
  }
});
