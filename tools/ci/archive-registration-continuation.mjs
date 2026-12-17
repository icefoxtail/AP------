// Continue the existing serialized digest writer, never a separate producer.
// Only committed state may request a follow-up. A queued run rechecks it under
// the writer lock before it can touch any input.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { readLiveReceipt, receiptUrl, validateReleaseIdentity } from './archive-pages-live-inputs.mjs';
import { compilePatterns } from './archive-registration-path-patterns.mjs';

const stateFile = '.archive-meta-register/auto/state.json';
const writerFile = '.archive-meta-register/auto/writer-state.json';
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sha = /^[0-9a-f]{40}$/;
const git = (cwd, ...args) => execFileSync('git', args, {
  cwd, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe']
}).trim();

function untried(state) {
  // Refused rows, including early refusals with no signature, are debt.
  // The native planner reconsiders them when their inputs change.
  return new Set(Object.entries(state.pending).filter(([, item]) =>
    item && !item.attemptSignature && !item.lastReasons?.length).map(([key]) => key));
}

function remaining(writer, state) {
  const lane = writer.lanes.semantic;
  if (!lane?.enabled || !lane.needsContinuation || writer.blockedLanes?.includes('semantic')) return 0;
  return untried(state).size;
}

export function nextDigest({ prepared, checked, writer, state, previous, result, registered }) {
  if (!sha.test(registered) || checked.inputSha !== registered || checked.mode !== 'check' ||
      !checked.publishable || prepared.mode !== 'prepare' || !prepared.safeToPersist ||
      !prepared.publishable || prepared.registrationMode !== checked.registrationMode)
    return 'UNVERIFIED';
  const lane = prepared.lanes.find(l => l.id === 'semantic');
  if (!lane || !['VERIFIED', 'NO_OP'].includes(lane.status) || !remaining(writer, state)) return 'STOP';
  // A merge intentionally leaves the historical queue untouched. It can
  // start one digest even when the merge had no new questions to persist.
  if (prepared.registrationMode === 'merge' && ['PUSHED', 'ALREADY_CURRENT'].includes(result))
    return 'CONTINUE';
  if (prepared.registrationMode !== 'digest' || result !== 'PUSHED' || lane.status !== 'VERIFIED')
    return 'NO_PROGRESS';
  const before = untried(previous), after = untried(state);
  const consumed = [...before].some(key => !after.has(key));
  // A first digest may enqueue a new diff beyond the budget in the same
  // transaction. A repeated no-op or a change only to another lane cannot loop.
  const overflow = lane.instrumentation?.autoMeta?.run?.notReachedBudget > 0 &&
    [...after].some(key => !before.has(key));
  return consumed || overflow ? 'CONTINUE' : 'NO_PROGRESS';
}

// A merge may wait behind a numbered batch in the same writer group.
// Forward the wake-up only across a fast-forward of registrar outputs.
// Never infer this from a commit message or carry a verification across SHAs.
export function registrationAdvance(root, previous, current, outputs) {
  if (!sha.test(previous) || !sha.test(current) || previous === current) return false;
  try {
    git(root, 'merge-base', '--is-ancestor', previous, current);
    const paths = git(root, 'diff', '--no-renames', '--name-only', '-z', previous, current, '--')
      .split('\0').filter(Boolean);
    const allowed = compilePatterns(outputs);
    return paths.includes(writerFile) && paths.includes(stateFile) &&
      paths.every(file => !file.startsWith('archive/exams/') && allowed(file));
  } catch { return false; }
}

async function checkLatest(root, previous, current, saved) {
  try { git(root, 'cat-file', '-e', previous + ':' + writerFile); }
  catch { return false; }
  const { nativeLanes, checkRegistration } = await import('./archive-registration-writer.mjs');
  const lanes = nativeLanes(root);
  if (!registrationAdvance(root, previous, current, [...lanes.flatMap(l => l.outputs), writerFile])) return false;
  const check = checkRegistration({ root, lanes });
  const semantic = check.lanes.find(l => l.id === 'semantic');
  return check.inputSha === current && check.publishable && semantic?.enabled &&
    semantic.inputDigest === saved.inputDigest && semantic.outputDigest === saved.outputDigest;
}

export async function admitDigest({ root, expected, readReceipt, verifyAdvance = checkLatest }) {
  if (!sha.test(expected)) throw Error('INVALID_CONTINUATION_SHA');
  const current = git(root, 'rev-parse', 'HEAD');
  if (git(root, 'rev-parse', 'refs/remotes/origin/main') !== current) return 'SUPERSEDED';
  const writer = read(path.join(root, writerFile));
  if (!remaining(writer, read(path.join(root, stateFile)))) return 'STOP';
  if (current !== expected && !await verifyAdvance(root, expected, current, writer.lanes.semantic)) return 'SUPERSEDED';
  const live = await readReceipt();
  if (!validateReleaseIdentity(live, { requireGate: true })) throw Error('UNVERIFIED_PUBLICATION');
  // Registration outputs may have advanced since Pages served the exams.
  // A newer source tree must go through Pages first, even after a lost race.
  git(root, 'merge-base', '--is-ancestor', live.registeredMainSHA, current);
  const exams = ref => git(root, 'rev-parse', ref + ':archive/exams');
  if (exams(live.registeredMainSHA) !== exams(current)) return 'WAIT_FOR_PUBLICATION';
  return 'CONTINUE';
}

async function main(action) {
  const root = process.cwd(), env = process.env;
  if (env.ARCHIVE_M1_BATCH) throw Error('SCOPED_BATCH_CANNOT_CONTINUE');
  if (action === 'admit') return admitDigest({ root, expected: env.ARCHIVE_CONTINUE_FROM,
    readReceipt: () => readLiveReceipt(receiptUrl({ repo: env.GITHUB_REPOSITORY })) });
  if (!['next', 'forward'].includes(action)) throw Error('UNKNOWN_CONTINUATION_ACTION');
  const registered = env.REGISTERED_MAIN_SHA;
  if (!sha.test(registered) || git(root, 'rev-parse', 'HEAD') !== registered) throw Error('REGISTRATION_HEAD_MISMATCH');
  if (action === 'forward') {
    const paths = fs.readFileSync(path.join(env.WRITER_WORK_DIR, 'commit.paths'), 'utf8').split(/\r?\n/).filter(Boolean);
    return registrationAdvance(root, registered, process.argv[3], paths) ? 'CONTINUE' : 'SUPERSEDED';
  }
  const prepared = read(path.join(env.WRITER_WORK_DIR, 'report.json'));
  const checked = read(path.join(env.WRITER_WORK_DIR, 'persisted', 'report.json'));
  if (!sha.test(prepared.inputSha)) throw Error('INVALID_PREPARED_SHA');
  const writer = read(writerFile), state = read(stateFile);
  const previous = prepared.registrationMode === 'digest' && remaining(writer, state) &&
    env.ARCHIVE_PERSIST_RESULT === 'PUSHED' ? JSON.parse(git(root, 'show', prepared.inputSha + ':' + stateFile)) : null;
  return nextDigest({ prepared, checked, writer, state, previous, result: env.ARCHIVE_PERSIST_RESULT, registered });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  console.log(await main(process.argv[2]));
