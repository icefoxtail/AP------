#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { assembleMetadataFile, hasShards } from '../../archive/tools/meta-foundation/question-metadata-format.mjs';
import archiveProjection from '../lib/archive-test-projection.js';

export const REGISTRATION_LEAF_INDEX = 'archive/data/archive2-registration-leaves/index.json';
const SCHEMA = 'ARCHIVE_PAGES_REGISTRATION_PROJECTION_V1';
const WORKTREE_PREFIX = 'archive-pages-package.';
const PRIVATE_PROOF = 'registration-projection.json';
const SHA = /^[a-f0-9]{40}$/;
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const git = (root, ...args) => execFileSync('git', args, {
  cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 32 * 1024 * 1024,
});

const catalogFiles = new Set([
  'archive/data/archive2-catalog.json',
  'archive/data/archive2-catalog-evidence.json',
  'archive/data/archive2-item-review-overrides.json',
  'archive/data/archive2-canonical-input-manifest.json',
  'archive/data/archive2-canonical-input-manifest.compact.json',
  'archive/data/archive2-source-verification-index.json',
  'archive/data/archive2-source-verification-index-v2.json',
  'archive/data/basic-scope-parent-links.json',
  ...archiveProjection.READINESS_OUTPUT_FILES,
]);

function isProjectionOutput(file) {
  return catalogFiles.has(file) ||
    /^archive\/data\/archive2-source-verification\/(?:v1\/[a-f0-9]{64}|index-v2\/[a-f0-9])\.json$/.test(file);
}

function hashRegularFile(root, file) {
  const absolute = path.join(root, file);
  if (!fs.lstatSync(absolute).isFile() || fs.realpathSync(absolute) !== absolute)
    throw new Error('Pages projection file is not a regular file in its checkout: ' + file);
  return sha256(fs.readFileSync(absolute));
}

function checkoutAt(root, sha) {
  if (!SHA.test(sha) || git(root, 'rev-parse', 'HEAD').trim() !== sha)
    throw new Error('Pages registration projection is not at the exact registered SHA');
  const top = git(root, 'rev-parse', '--show-toplevel').trim();
  if (fs.realpathSync(top) !== root) throw new Error('Pages registration projection needs the checkout root');
}

const NUL = value => value.split('\0').filter(Boolean);
const trackedChanges = root => NUL(git(root, 'diff', '--name-only', '--no-renames', '-z', 'HEAD', '--'));
const untrackedFiles = root => NUL(git(root, 'ls-files', '--others', '--exclude-standard', '-z'));

function projectionFiles(root) {
  const files = [...new Set([...trackedChanges(root), ...untrackedFiles(root)])].sort();
  for (const file of files) if (!isProjectionOutput(file))
    throw new Error('Pages registration projection changed a file outside the ready-catalog outputs: ' + file);
  return files.map(file => ({ file, sha256: hashRegularFile(root, file) }));
}

function assertWorktreePair({ sourceRoot, projectionRoot, registeredMainSHA }) {
  checkoutAt(sourceRoot, registeredMainSHA);
  checkoutAt(projectionRoot, registeredMainSHA);
  const commonDir = root => fs.realpathSync(git(root, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim());
  if (sourceRoot === projectionRoot || commonDir(sourceRoot) !== commonDir(projectionRoot) ||
      git(projectionRoot, 'rev-parse', '--abbrev-ref', 'HEAD').trim() !== 'HEAD')
    throw new Error('Pages compatibility output requires an isolated checkout of the registered tree');
  if (trackedChanges(sourceRoot).length) throw new Error('Registered files changed during Pages projection');
}

function externalProofPath(proofPath, roots) {
  if (!path.isAbsolute(proofPath)) throw new Error('Pages registration projection proof must be outside the checkouts');
  const absolute = path.resolve(proofPath);
  const physical = path.join(fs.realpathSync(path.dirname(absolute)), path.basename(absolute));
  if (absolute !== physical || roots.some(root => root === physical || physical.startsWith(root + path.sep)))
    throw new Error('Pages registration projection proof must be outside the checkouts');
  return physical;
}

export function preparePagesRegistrationProjection({ sourceRoot, projectionRoot, proofPath, registeredMainSHA,
  runCatalog = (root, env) => execFileSync(process.execPath, ['archive/tools/build-archive2-ready-catalog.mjs'],
    { cwd: root, env, stdio: 'inherit' }),
} = {}) {
  sourceRoot = fs.realpathSync(sourceRoot);
  projectionRoot = fs.realpathSync(projectionRoot);
  assertWorktreePair({ sourceRoot, projectionRoot, registeredMainSHA });
  if (trackedChanges(projectionRoot).length || untrackedFiles(projectionRoot).length)
    throw new Error('Pages registration projection requires a clean initial checkout');
  const proofFile = externalProofPath(proofPath, [sourceRoot, projectionRoot]);
  const leafIndexSha256 = hashRegularFile(sourceRoot, REGISTRATION_LEAF_INDEX);
  if (hashRegularFile(projectionRoot, REGISTRATION_LEAF_INDEX) !== leafIndexSha256)
    throw new Error('Pages checkout does not contain the registered leaf index');
  if (hasShards(projectionRoot)) assembleMetadataFile(projectionRoot);
  runCatalog(projectionRoot, {
    ...process.env,
    NODE_OPTIONS: process.env.NODE_OPTIONS || '--max-old-space-size=6144',
    ARCHIVE_REGISTRATION_ACTIVE_LEAVES: sourceRoot,
    ARCHIVE_REGISTRATION_SOURCE_SCOPE: '',
  });
  assertWorktreePair({ sourceRoot, projectionRoot, registeredMainSHA });
  const proof = {
    schemaVersion: SCHEMA, registeredMainSHA, projectionRoot, leafIndexSha256,
    files: projectionFiles(projectionRoot),
  };
  fs.writeFileSync(proofFile, JSON.stringify(proof) + '\n', { flag: 'wx' });
  return proof;
}

export function resolvePagesRegistrationProjection({ sourceRoot, registeredMainSHA,
  projectionRoot = process.env.ARCHIVE_PAGES_PROJECTION_ROOT,
  proofPath = process.env.ARCHIVE_PAGES_PROJECTION_PROOF,
} = {}) {
  if (!fs.existsSync(path.join(sourceRoot, REGISTRATION_LEAF_INDEX))) {
    if (projectionRoot || proofPath) throw new Error('Pages projection supplied without a registered leaf index');
    return { root: sourceRoot, generated: new Set() };
  }
  if (!projectionRoot || !proofPath) throw new Error('Registered source leaves require a verified Pages projection');
  sourceRoot = fs.realpathSync(sourceRoot);
  projectionRoot = fs.realpathSync(projectionRoot);
  assertWorktreePair({ sourceRoot, projectionRoot, registeredMainSHA });
  const proofFile = externalProofPath(proofPath, [sourceRoot, projectionRoot]);
  if (!fs.lstatSync(proofFile).isFile()) throw new Error('Pages registration projection proof is not a regular file');
  const proof = JSON.parse(fs.readFileSync(proofFile, 'utf8'));
  if (proof.schemaVersion !== SCHEMA || proof.registeredMainSHA !== registeredMainSHA || proof.projectionRoot !== projectionRoot ||
      proof.leafIndexSha256 !== hashRegularFile(sourceRoot, REGISTRATION_LEAF_INDEX) ||
      JSON.stringify(proof.files) !== JSON.stringify(projectionFiles(projectionRoot)))
    throw new Error('Pages registration projection proof no longer matches the registered inputs and generated outputs');
  return { root: projectionRoot, generated: new Set(proof.files.map(row => row.file)) };
}

function removeWorkflowWorktree(sourceRoot, runnerTemp, projectionRoot) {
  const temporary = path.dirname(path.resolve(projectionRoot));
  if (path.dirname(temporary) !== runnerTemp || !path.basename(temporary).startsWith(WORKTREE_PREFIX) ||
      path.resolve(projectionRoot) !== path.join(temporary, 'checkout'))
    throw new Error('Unexpected Pages projection worktree cleanup path');
  if (fs.existsSync(projectionRoot)) git(sourceRoot, 'worktree', 'remove', '--force', projectionRoot);
  fs.rmSync(path.join(temporary, PRIVATE_PROOF), { force: true });
  fs.rmdirSync(temporary);
}

function materializeRegisteredWorktree(sourceRoot, projectionRoot, registeredMainSHA) {
  const configKeys = NUL(git(sourceRoot, 'config', '--name-only', '--null', '--list'));
  const partial = configKeys.some(key => /^(?:extensions\.partialclone|remote\..+\.(?:promisor|partialclonefilter))$/i.test(key));
  const sparse = git(sourceRoot, 'config', '--type=bool', '--default=false', '--get', 'core.sparseCheckout').trim() === 'true';
  if (!partial && !sparse) {
    // A full local object store can populate the files and their index together.
    git(sourceRoot, '-c', 'checkout.workers=4', 'worktree', 'add', '--detach', projectionRoot, registeredMainSHA);
    return 'git-worktree';
  }

  // Partial clones may have the registered files without the corresponding blobs.
  git(sourceRoot, 'worktree', 'add', '--detach', '--no-checkout', projectionRoot, registeredMainSHA);
  git(projectionRoot, 'read-tree', registeredMainSHA);
  for (const relative of NUL(git(sourceRoot, 'ls-files', '--full-name', '-z'))) {
    const input = path.join(sourceRoot, relative);
    const output = path.join(projectionRoot, relative);
    const info = fs.lstatSync(input);
    fs.mkdirSync(path.dirname(output), { recursive: true });
    if (info.isSymbolicLink()) fs.symlinkSync(fs.readlinkSync(input), output);
    else if (info.isFile()) fs.copyFileSync(input, output, fs.constants.COPYFILE_FICLONE);
    else throw new Error('Unsupported tracked file in Pages checkout: ' + relative);
  }
  // Check the copied tree against the registered Git objects before the
  // compatibility generator may modify its own isolated output files.
  git(projectionRoot, 'update-index', '--refresh');
  return 'registered-files';
}

function prepareWorkflowWorktree({ sourceRoot, runnerTemp, registeredMainSHA, evidenceProofPath, env }) {
  checkoutAt(sourceRoot, registeredMainSHA);
  if (trackedChanges(sourceRoot).length) throw new Error('Registered files changed before Pages projection');
  const temporary = fs.mkdtempSync(path.join(runnerTemp, WORKTREE_PREFIX));
  const projectionRoot = path.join(temporary, 'checkout');
  const proofPath = evidenceProofPath || path.join(temporary, PRIVATE_PROOF);
  try {
    const started = performance.now();
    const checkoutMode = materializeRegisteredWorktree(sourceRoot, projectionRoot, registeredMainSHA);
    const checkedOut = performance.now();
    console.log(JSON.stringify({
      status: 'PAGES_REGISTRATION_CHECKOUT_READY', registeredMainSHA, checkoutMode, checkoutMs: Math.round(checkedOut - started),
    }));
    const proof = preparePagesRegistrationProjection({ sourceRoot, projectionRoot, proofPath, registeredMainSHA });
    fs.appendFileSync(env.GITHUB_ENV, 'ARCHIVE_PAGES_PROJECTION_ROOT=' + projectionRoot + '\nARCHIVE_PAGES_PROJECTION_PROOF=' + proofPath + '\n');
    fs.appendFileSync(env.GITHUB_OUTPUT, 'root=' + projectionRoot + '\n');
    console.log(JSON.stringify({
      status: 'PAGES_REGISTRATION_PROJECTION_READY', registeredMainSHA, checkoutMode, files: proof.files.length,
      checkoutMs: Math.round(checkedOut - started), projectionMs: Math.round(performance.now() - checkedOut),
    }));
  } catch (error) {
    try { removeWorkflowWorktree(sourceRoot, runnerTemp, projectionRoot); }
    catch (cleanupError) { console.error(cleanupError.message); }
    throw error;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [command, registeredMainSHA, evidenceProofPath] = process.argv.slice(2);
  const env = process.env;
  const sourceRoot = fs.realpathSync(process.cwd());
  const runnerTemp = fs.realpathSync(env.RUNNER_TEMP);
  if (command === 'prepare-worktree' && registeredMainSHA) {
    prepareWorkflowWorktree({ sourceRoot, runnerTemp, registeredMainSHA, evidenceProofPath, env });
  } else if (command === 'remove-worktree' && env.ARCHIVE_PAGES_PROJECTION_ROOT) {
    removeWorkflowWorktree(sourceRoot, runnerTemp, env.ARCHIVE_PAGES_PROJECTION_ROOT);
  } else {
    throw new Error('usage: archive-pages-registration-projection.mjs prepare-worktree <registered SHA> [proof file] | remove-worktree');
  }
}
