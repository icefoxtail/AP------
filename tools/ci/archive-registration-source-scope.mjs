import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { isDeepStrictEqual, types } from 'node:util';
import examSourceReader from '../../archive/exam-source-reader.js';
import questionBinding from '../../archive/question-binding.js';
import { sourceFingerprint } from '../../archive/tools/intelligence/sync-question-identity-map-v1.mjs';
import { SHARD_DIR, shardKey } from '../../archive/tools/meta-foundation/question-metadata-format.mjs';
import { questionIndexSourceFields } from '../../archive/tools/question-index-source-fields.mjs';
import { compilePatterns } from './archive-registration-path-patterns.mjs';

const EXAMS = 'archive/exams/';
const DB = 'archive/db.js';
const IDENTITY = 'archive/data/question_identity_map.json';
const WRITER_STATE = '.archive-meta-register/auto/writer-state.json';
const ID_FIELDS = ['id', 'number', 'qid', 'questionUid', 'uid'];
const SHA = /^[a-f0-9]{40}$/;
const QUESTION_UID = /^qid_v1_[a-f0-9]{64}$/;
const QUESTION_BANK = Symbol('question bank');
const similarPresentationFields = new Set([
  'solution', 'image', 'imageRef', 'imageAlt', 'imageCaption', 'imageSize', 'visualAsset',
  'problemImage', 'problemImageRef', 'originalProblemImage', 'problemPlanRef',
  'solutionImage', 'solutionImageRef', 'solutionImageAlt', 'solutionImageCaption', 'solutionImageSize', 'solutionPlanRef',
]);
const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const git = (root, ...args) => execFileSync('git', args, {
  cwd: root, stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024,
  env: { ...process.env, GIT_NO_LAZY_FETCH: '1', GIT_OPTIONAL_LOCKS: '0' },
});

function treeRows(root, ref) {
  return decoder.decode(git(root, 'ls-tree', '-r', '-z', '--full-tree', ref)).split('\0').filter(Boolean).map(row => {
    const match = /^(\d+) \S+ ([a-f0-9]{40})\t([\s\S]+)$/.exec(row);
    if (!match) throw new Error('registration tree entry unreadable');
    return { mode: match[1], blob: match[2], path: match[3] };
  });
}

function readBlob(root, row) {
  if (!row || row.mode !== '100644' || !SHA.test(row.blob)) throw new Error('registration input is not a regular Git file');
  return git(root, 'cat-file', 'blob', row.blob);
}

function readBoundFile(root, row) {
  const expected = readBlob(root, row);
  const file = path.resolve(root, row.path);
  if (!file.startsWith(root + path.sep) || fs.realpathSync(file) !== file || !fs.lstatSync(file).isFile())
    throw new Error('registration input is not a regular checkout file');
  const actual = fs.readFileSync(file);
  if (!actual.equals(expected)) throw new Error('registration input differs from its Git blob');
  return actual;
}

function runSource(source, filename) {
  const scope = Object.create(null);
  const context = vm.createContext(scope, { codeGeneration: { strings: false, wasm: false }, microtaskMode: 'afterEvaluate' });
  vm.runInContext('this.window = {}; this.console = { log() {}, warn() {}, error() {} };', context);
  const objectPrototype = vm.runInContext('Object.prototype', context);
  const arrayPrototype = vm.runInContext('Array.prototype', context);
  const prototypes = [objectPrototype, arrayPrototype];
  const descriptorSnapshots = prototypes.map(Object.getOwnPropertyDescriptors);
  vm.runInContext(source, context, { filename, timeout: 3000 });
  if (prototypes.some((prototype, index) => !isDeepStrictEqual(Object.getOwnPropertyDescriptors(prototype), descriptorSnapshots[index])))
    throw new Error('registration source modifies data prototypes');
  const globals = Object.getOwnPropertyDescriptors(scope);
  const { console, globalThis, ...exports } = globals;
  return copyData(Object.fromEntries(Object.entries(exports).map(([name, descriptor]) => [name, ownValue(descriptor)])),
    objectPrototype, arrayPrototype);
}

function ownValue(descriptor) {
  if (!descriptor || !Object.hasOwn(descriptor, 'value') || !descriptor.enumerable)
    throw new Error('registration source uses dynamic data');
  return descriptor.value;
}

function copyData(input, objectPrototype, arrayPrototype, omit) {
  const copied = new WeakMap(), pending = new WeakSet();
  function copy(value) {
    if (omit !== undefined && value === omit) return QUESTION_BANK;
    if (value == null || ['boolean', 'string', 'number', 'undefined'].includes(typeof value)) return value;
    if (typeof value !== 'object' || types.isProxy(value) || pending.has(value))
      throw new Error('registration source uses dynamic data');
    if (copied.has(value)) return copied.get(value);
    const array = Array.isArray(value), prototype = Object.getPrototypeOf(value);
    const descriptors = Object.getOwnPropertyDescriptors(value);
    if (array
      ? prototype !== arrayPrototype || Object.keys(descriptors).length !== value.length + 1
      : prototype !== objectPrototype && prototype !== Object.prototype)
      throw new Error('registration source uses unsupported data');
    if (Object.getOwnPropertySymbols(value).length) throw new Error('registration source uses symbol fields');
    pending.add(value);
    const result = array
      ? Array.from({ length: value.length }, (_, index) => copy(ownValue(descriptors[index])))
      : Object.fromEntries(Object.entries(descriptors).map(([key, descriptor]) => [key, copy(ownValue(descriptor))]));
    pending.delete(value);
    copied.set(value, result);
    return result;
  }
  return copy(input);
}

function examSnapshot(bytes, file) {
  const scope = runSource(decoder.decode(bytes), file);
  const bank = examSourceReader.readQuestionArray(scope.window, scope);
  if (!bank?.length || bank.some(q => !q || typeof q !== 'object' || Array.isArray(q)))
    throw new Error('registration source bank unavailable');
  // Production catalog reads the window payload and identity/index also support
  // the global alias. A scoped update requires those consumers to agree.
  if (examSourceReader.readQuestionArray(scope.window) !== bank)
    throw new Error('registration source aliases disagree');
  return { bank, header: copyData(scope, Object.prototype, Array.prototype, bank) };
}

function registeredRows(identity, sources) {
  if (!Array.isArray(identity.records)) throw new Error('registration identities unavailable');
  const wanted = new Set(sources);
  const bySource = new Map(sources.map(source => [source, new Map()]));
  const uidCounts = new Map();
  for (const row of identity.records) {
    uidCounts.set(row.questionUid, (uidCounts.get(row.questionUid) ?? 0) + 1);
    if (!wanted.has(row.sourceArchiveFile)) continue;
    const byOrdinal = bySource.get(row.sourceArchiveFile);
    if (byOrdinal.has(row.sourceOrdinal)) throw new Error('registration ordinal ambiguous');
    byOrdinal.set(row.sourceOrdinal, row);
  }
  return { bySource, uidCounts, explicitSources: new Set(identity.explicitSourceFiles || []) };
}

function compareSource({ root, previous, current, exam, identities, ordinalRows, explicit }) {
  const sourceFile = current.path.slice(EXAMS.length);
  const beforeBytes = readBlob(root, previous), afterBytes = readBoundFile(root, current);
  const before = examSnapshot(beforeBytes, sourceFile), after = examSnapshot(afterBytes, sourceFile);
  if (before.bank.length !== after.bank.length || before.bank.length !== Number(exam?.qCount)
      || ordinalRows.size !== before.bank.length || !isDeepStrictEqual(before.header, after.header)) return null;

  const beforeBindings = before.bank.map(questionBinding.bindingSerialize);
  const beforeIds = new Set();
  const changedOrdinals = [], changedUids = [], changedFields = new Set(), visualIndexChanges = [];
  let indexInputsUnchanged = true;
  let identityInputsUnchanged = true;
  for (const [index, left] of before.bank.entries()) {
    const ordinal = index + 1, right = after.bank[index], record = ordinalRows.get(ordinal);
    const uid = record?.questionUid;
    if (!QUESTION_UID.test(uid) || identities.uidCounts.get(uid) !== 1) return null;
    const number = left.id ?? left.number ?? left.qid;
    if (!['string', 'number'].includes(typeof number) || String(number).trim() === ''
      || beforeIds.has(String(number)) || ID_FIELDS.some(key => !sameField(left, right, key))
      || String(record.sourceQuestionNo ?? '') !== String(left.id ?? '')
      || (explicit && left.questionUid !== uid)
      || [left.questionUid, left.uid].some(value => value != null && value !== uid)) return null;
    beforeIds.add(String(number));
    const binding = questionBinding.bindingSerialize(right);
    if (binding !== beforeBindings[index] && beforeBindings.includes(binding)) return null;
    const fields = [...new Set([...Object.keys(left), ...Object.keys(right)])].filter(key => !sameField(left, right, key));
    if (!fields.length) continue;
    changedOrdinals.push(ordinal);
    changedUids.push(uid);
    fields.forEach(field => changedFields.add(field));
    const leftIndex = questionIndexSourceFields(left, exam.primaryStandardCourse);
    const rightIndex = questionIndexSourceFields(right, exam.primaryStandardCourse);
    if (!isDeepStrictEqual(leftIndex, rightIndex)) {
      indexInputsUnchanged = false;
      if (sourceFile.startsWith('similar/') && fields.every(key => similarPresentationFields.has(key))) {
        const visual = ({ hasImage, hasSolutionImage, _vis }) => ({ hasImage, hasSolutionImage, explicitImage: _vis.explicitImage });
        visualIndexChanges.push({ ordinal, id: leftIndex.id, before: visual(leftIndex), after: visual(rightIndex) });
      }
    }
    if (explicit) identityInputsUnchanged &&= sourceFingerprint(left) === sourceFingerprint(right);
  }
  if (sourceFile.startsWith('similar/') && [...changedFields].some(key => !similarPresentationFields.has(key))) return null;
  return {
    ...(visualIndexChanges.length ? { visualIndexChanges } : {}),
    sourceFile, beforeBlob: previous.blob, afterBlob: current.blob,
    beforeSha256: digest(beforeBytes), afterSha256: digest(afterBytes),
    changedOrdinals, changedUids, changedFields: [...changedFields].sort(),
    indexInputsUnchanged, identityInputsUnchanged, byteDelta: afterBytes.length - beforeBytes.length,
  };
}

function sameField(left, right, key) {
  return Object.hasOwn(left, key) === Object.hasOwn(right, key) && isDeepStrictEqual(left[key], right[key])
    && JSON.stringify(left[key]) === JSON.stringify(right[key]);
}

// A push can coalesce multiple merges. Independently bind the last committed
// lane proof to its Git tree before using any prior shared output.
function withVerifiedDelta({ root, currentRows, cachedShared, sharedLane, inputFingerprint, outputFingerprint }, plan) {
  if (cachedShared?.enabled !== true) return null;
  try {
    root = fs.realpathSync(root);
    const baseCommit = git(root, 'log', '-1', '--first-parent', '--format=%H', '--', WRITER_STATE).toString('ascii').trim();
    if (!SHA.test(baseCommit)) return null;
    const baseRows = treeRows(root, baseCommit);
    if (inputFingerprint(baseRows, sharedLane) !== cachedShared.inputDigest
        || outputFingerprint(baseRows, sharedLane.outputs) !== cachedShared.outputDigest) return null;
    const before = new Map(baseRows.map(row => [row.path, row]));
    const after = new Map(currentRows.map(row => [row.path, row]));
    const included = compilePatterns(sharedLane.inputs);
    const excluded = compilePatterns(sharedLane.excludeInputs || []);
    const edits = [];
    for (const file of new Set([...before.keys(), ...after.keys()])) {
      const previous = before.get(file), current = after.get(file);
      if (previous?.blob === current?.blob && previous?.mode === current?.mode) continue;
      if (path.posix.basename(file) === '.gitattributes') return null;
      if (file === WRITER_STATE || !included(file) || excluded(file)) continue;
      if (previous?.mode !== '100644' || current?.mode !== '100644') return null;
      edits.push({ previous, current });
    }
    return edits.length ? plan({ root, baseCommit, edits, after }) : null;
  } catch {
    // Missing history, invalid JS/data, Git filters, and unsupported structures
    // all leave the existing complete registration path responsible.
    return null;
  }
}

export function planSourceRegistration(options) {
  const { currentRows, cachedShared, sharedLane, outputFingerprint } = options;
  if (outputFingerprint(currentRows, sharedLane.outputs) !== cachedShared?.outputDigest) return null;
  return withVerifiedDelta(options, ({ root, baseCommit, edits, after }) => {
    if (edits.some(({ current }) => !/^archive\/exams\/(?:original|similar)\/(?:[^/]+\/)*[^/]+\.js$/.test(current.path)
      || /[\\\x00-\x1f]/.test(current.path))) return null;
    const db = runSource(decoder.decode(readBoundFile(root, after.get(DB))), DB);
    if (!Array.isArray(db.window?.mainDB?.exams)) return null;
    const exams = new Map();
    for (const exam of db.window.mainDB.exams) {
      if (exams.has(exam.file)) return null;
      exams.set(exam.file, exam);
    }
    const sourceFiles = edits.map(({ current }) => current.path.slice(EXAMS.length));
    // The native legacy ledger producer also updates identities, metadata and source links.
    // Send its bound files through that producer even for an otherwise presentation-only edit.
    if (sourceFiles.some(file => file.startsWith('similar/'))) {
      for (const row of currentRows.filter(row => row.path.startsWith('archive/data/legacy-similar-reviewed/') && row.path.endsWith('.review.json'))) {
        const ledger = JSON.parse(decoder.decode(readBoundFile(root, row)));
        if (typeof ledger.sourceFile !== 'string' || sourceFiles.includes(ledger.sourceFile.replaceAll('\\', '/'))) return null;
      }
    }
    const identities = registeredRows(JSON.parse(decoder.decode(readBoundFile(root, after.get(IDENTITY)))), sourceFiles);
    const sources = edits.map(({ previous, current }, index) => {
      const sourceFile = sourceFiles[index];
      return compareSource({ root, previous, current, exam: exams.get(sourceFile), identities,
        ordinalRows: identities.bySource.get(sourceFile), explicit: identities.explicitSources.has(sourceFile) });
    });
    if (sources.some(source => !source)) return null;
    sources.sort((left, right) => left.sourceFile.localeCompare(right.sourceFile, 'en'));
    return { baseCommit, sources };
  });
}

const metadataShardPattern = new RegExp('^' + SHARD_DIR + '/[a-f0-9]{64}\\.json$');

export function planMetadataRegistration(options) {
  const { currentRows, cachedShared, sharedLane, outputFingerprint } = options;
  if (outputFingerprint(currentRows, sharedLane.outputs) === cachedShared?.outputDigest) return null;
  return withVerifiedDelta(options, ({ root, baseCommit, edits, after }) => {
    if (edits.some(({ current }) => !metadataShardPattern.test(current.path))) return null;
    const priorShards = new Map(edits.map(({ previous }) => [previous.path, previous]));
    const restored = currentRows.map(row => priorShards.get(row.path) ?? row);
    if (outputFingerprint(restored, sharedLane.outputs) !== cachedShared.outputDigest) return null;

    const { records } = JSON.parse(decoder.decode(readBoundFile(root, after.get(IDENTITY))));
    const identityByUid = new Map(records.map(row => [row.questionUid, row]));
    if (identityByUid.size !== records.length) return null;
    const metadataChanges = [];
    for (const { previous, current } of edits) {
      const currentBytes = readBoundFile(root, current);
      const before = JSON.parse(decoder.decode(readBlob(root, previous)));
      const after = JSON.parse(decoder.decode(currentBytes));
      if (!Array.isArray(before) || !Array.isArray(after) || !before.length || before.length !== after.length) return null;
      const previousUids = new Set(before.map(row => row.questionUid));
      const currentUids = new Set(after.map(row => row.questionUid));
      if (currentUids.size !== after.length || previousUids.size !== before.length
        || [...currentUids].some(uid => !previousUids.has(uid))) return null;
      for (const row of [...before, ...after]) {
        const identity = identityByUid.get(row.questionUid);
        if (!identity || row.sourceArchiveFile !== identity.sourceArchiveFile || row.sourceOrdinal !== identity.sourceOrdinal
          || path.posix.basename(current.path) !== shardKey(row.sourceArchiveFile)) return null;
      }
      metadataChanges.push({ path: current.path, beforeBlob: previous.blob, afterBlob: current.blob, afterSha256: digest(currentBytes) });
    }
    return { baseCommit, metadataChanges };
  });
}
