import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import core from '../archive2-core.js';
import evidenceReader from './archive2-catalog-evidence.cjs';

export const LEAF_DIRECTORY = 'archive/data/archive2-registration-leaves';
export const LEAF_INDEX = LEAF_DIRECTORY + '/index.json';
export const INDEX_SCHEMA = 'archive2-registration-leaves-v1';
const LEAF_SCHEMA = 'archive2-registration-source-leaf-v1';
const catalogPath = 'archive/data/archive2-catalog.json';
const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');
const validSha = /^[a-f0-9]{64}$/;
const validBlob = /^[a-f0-9]{40}$/;
const read = (root, file) => fs.readFileSync(path.join(root, file));
const json = value => JSON.stringify(value) + '\n';
const normalizedText = text => text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const keyOf = row => row.sourceFile + '#' + row.sourceOrdinal;
export const validLeafSource = source => typeof source === 'string' && (source.startsWith('original/') || source.startsWith('similar/'))
  && source.endsWith('.js') && core.normalizeFile(source) === source
  && !source.split('/').some(part => !part || part === '.' || part === '..');
export const leafPath = sourceFile => LEAF_DIRECTORY + '/' + sha256(sourceFile) + '.json';

export function readLeafIndex(root) {
  if (!fs.existsSync(path.join(root, LEAF_INDEX))) return null;
  const value = JSON.parse(read(root, LEAF_INDEX));
  if (value.schemaVersion !== INDEX_SCHEMA || !validSha.test(value.baseCatalogSha256)
    || value.baseQuestionIndexReportBlob !== undefined && !validBlob.test(value.baseQuestionIndexReportBlob)
    || !Array.isArray(value.sources) || new Set(value.sources.map(row => row.sourceFile)).size !== value.sources.length
    || value.sources.some(row => !validLeafSource(row.sourceFile) || !validSha.test(row.sha256)
      || !validBlob.test(row.baseSourceBlob) || typeof row.answerSolutionOnly !== 'boolean'))
    throw new Error('REGISTRATION_LEAF_INDEX_INVALID');
  return value;
}

export function readPreparedLeaf(root, ref) {
  const bytes = read(root, leafPath(ref.sourceFile));
  if (sha256(bytes) !== ref.sha256) throw new Error('REGISTRATION_LEAF_BYTES_CHANGED: ' + ref.sourceFile);
  const leaf = JSON.parse(bytes);
  if (leaf.schemaVersion !== LEAF_SCHEMA || leaf.sourceFile !== ref.sourceFile || leaf.exam?.file !== ref.sourceFile
    || !validSha.test(leaf.sourceSha256) || !validSha.test(leaf.sourceRawSha256)
    || !Array.isArray(leaf.runtimeInputs) || !Array.isArray(leaf.records) || !leaf.records.length || leaf.records.length !== Number(leaf.exam.qCount)
    || leaf.records.some((row, i) => row.sourceFile !== leaf.sourceFile || row.sourceOrdinal !== i + 1))
    throw new Error('REGISTRATION_LEAF_SHAPE_INVALID: ' + ref.sourceFile);
  for (const input of leaf.runtimeInputs) {
    if (!/^data\/meta-foundation\/runtime\/[a-z0-9-]+\.json$/.test(input.path)
      || !Array.isArray(input.uids) || !input.uids.length || input.uids.some(uid => !leaf.records.some(row => row.questionUid === uid))
      || sha256(read(root, 'archive/' + input.path)) !== input.sha256)
      throw new Error('REGISTRATION_LEAF_RUNTIME_DRIFT: ' + input.path);
  }
  return leaf;
}

export function loadRegisteredLeaves(root) {
  const index = readLeafIndex(root);
  if (!index || !index.sources.length || index.baseCatalogSha256 !== sha256(read(root, catalogPath)))
    throw new Error('REGISTRATION_LEAF_PROJECTION_BASE_INVALID');
  return new Map(index.sources.map(ref => [ref.sourceFile, readPreparedLeaf(root, ref)]));
}

export function retireRegisteredLeaves(root) {
  const index = readLeafIndex(root);
  if (!index) return;
  for (const ref of index.sources) fs.rmSync(path.join(root, leafPath(ref.sourceFile)), { force: true });
  fs.rmSync(path.join(root, LEAF_INDEX), { force: true });
}

// Read the legacy transport once and decode only the selected exam's packed
// rows. The old catalog and evidence have already been bound by writer state.
function loadLegacyBaseline(root, bytes) {
  const catalog = JSON.parse(bytes);
  const evidenceText = normalizedText(read(root, 'archive/' + evidenceReader.EVIDENCE_PATH).toString('utf8'));
  if (!catalog.catalogEvidence || sha256(evidenceText) !== catalog.catalogEvidence.sha256)
    throw new Error('REGISTRATION_LEAF_BASE_EVIDENCE_MISMATCH');
  const evidence = JSON.parse(evidenceText);
  if (evidence.catalogIndexVersion !== catalog.indexVersion || evidence.recordCount !== catalog.records.length)
    throw new Error('REGISTRATION_LEAF_BASE_EVIDENCE_SHAPE');
  const ranges = new Map();
  let start = 0;
  for (const exam of catalog.exams) {
    const file = core.normalizeFile(exam.file);
    const end = start + Number(exam.qCount);
    if (!Number.isSafeInteger(end) || end <= start || ranges.has(file)) throw new Error('REGISTRATION_LEAF_BASE_RANGE');
    ranges.set(file, { start, end, exam });
    start = end;
  }
  if (start !== catalog.records.length) throw new Error('REGISTRATION_LEAF_BASE_COVERAGE');
  const hashes = new Map(catalog.sourceHashes);
  const rawHashes = new Map(catalog.sourceRawHashes);
  return file => {
    const range = ranges.get(file);
    if (!range) throw new Error('REGISTRATION_LEAF_BASE_SOURCE_MISSING: ' + file);
    const records = core.decodeCatalog({ ...catalog, records: catalog.records.slice(range.start, range.end) }).records;
    for (const [index, row] of records.entries()) {
      if (row.sourceFile !== file || row.sourceOrdinal !== index + 1) throw new Error('REGISTRATION_LEAF_BASE_ROW_DRIFT: ' + file);
      for (const column of catalog.catalogEvidence.columns) {
        const value = evidence.columns[column]?.[range.start + index];
        if (value !== undefined && value !== null) row[column] = value;
      }
    }
    return { sourceFile: file, sourceRawSha256: rawHashes.get(file) || hashes.get(file), exam: range.exam, records };
  };
}

const rawProjection = row => Object.fromEntries(Object.entries(row)
  .filter(([key, value]) => value != null && key !== 'metaHintUnit' && key !== 'automatic'));

function assertLocalReplacement(before, candidate, changedUids) {
  const changed = new Set(changedUids);
  const differentKeys = (left, right) => [...new Set([...Object.keys(left), ...Object.keys(right)])]
    .filter(key => !isDeepStrictEqual(left[key], right[key]));
  const examDifferences = differentKeys(before.exam, candidate.exam).filter(key => key !== 'automaticCount');
  if (before.records.length !== candidate.records.length || examDifferences.length)
    throw new Error('REGISTRATION_LEAF_EXAM_PROJECTION_CHANGED: ' + candidate.sourceFile + ':' + examDifferences.join(','));
  for (const [i, row] of candidate.records.entries()) {
    const prior = rawProjection(before.records[i]), next = rawProjection(row);
    if (changed.has(next.questionUid)) {
      for (const current of [prior, next]) {
        delete current.rawQuestionHash;
        delete current.sourceFingerprint;
        // A changed problem figure participates in this fingerprint. The remaining
        // fields still check the actual classification, joins and selection flags.
        if (candidate.sourceFile.startsWith('similar/')) delete current.assignmentFingerprint;
        if (current.metaProjection?.sourceBinding) {
          const { sourceFingerprint, approvedSourceFingerprint, bindingMode, ...unchangedBinding } = current.metaProjection.sourceBinding;
          current.metaProjection = { ...current.metaProjection, sourceBinding: unchangedBinding };
        }
      }
    }
    const differences = differentKeys(prior, next);
    if (differences.length)
      throw new Error('REGISTRATION_LEAF_FIELDS_AFFECT_SHARED_PROJECTION: ' + keyOf(row) + ':' + differences.join(','));
  }
}

function collectRuntimeInputs(root, sources) {
  const manifest = JSON.parse(read(root, 'archive/data/archive2-canonical-input-manifest.json'));
  const requested = new Map(sources.flatMap(source => source.changedUids.map(uid => [uid, source.sourceFile])));
  const inputs = new Map(sources.map(source => [source.sourceFile, []]));
  for (const file of core.Canonical.runtimeInputPathsFromManifest(manifest.files)) {
    if (!/^data\/meta-foundation\/runtime\/[a-z0-9-]+\.json$/.test(file))
      throw new Error('REGISTRATION_LEAF_RUNTIME_PATH_INVALID');
    const bytes = read(root, 'archive/' + file);
    const pack = JSON.parse(bytes);
    const bySource = new Map();
    for (const row of pack.records || []) {
      const source = requested.get(row.questionUid);
      if (!source) continue;
      if (core.normalizeFile(row.sourceArchiveFile) !== source)
        throw new Error('REGISTRATION_LEAF_RUNTIME_IDENTITY_DRIFT');
      if (!bySource.has(source)) bySource.set(source, []);
      bySource.get(source).push(row.questionUid);
    }
    for (const [source, uids] of bySource) inputs.get(source).push({ path: file, sha256: sha256(bytes), uids });
  }
  return inputs;
}

export function prepareRegisteredLeaves({ root, sources, projections, baseQuestionIndexReportBlob }) {
  const verifyStarted = performance.now();
  const base = read(root, catalogPath);
  const baseCatalogSha256 = sha256(base);
  const existing = readLeafIndex(root) || { schemaVersion: INDEX_SCHEMA, baseCatalogSha256, baseQuestionIndexReportBlob, sources: [] };
  if (existing.baseCatalogSha256 !== baseCatalogSha256) throw new Error('REGISTRATION_LEAF_BASE_BYTES_CHANGED');
  const refs = new Map(existing.sources.map(row => [row.sourceFile, row]));
  const runtime = collectRuntimeInputs(root, sources);
  const verifiedLeaves = [];
  let legacy;
  for (const source of sources) {
    const file = source.sourceFile;
    const prior = refs.has(file)
      ? readPreparedLeaf(root, refs.get(file))
      : (legacy ||= loadLegacyBaseline(root, base))(file);
    // Exam rows come from the JS source reader's VM realm. Compare the same
    // serialized data shapes the catalog and leaf readers expose.
    const projected = projections.get(file);
    const projection = projected && JSON.parse(JSON.stringify(projected));
    if (!projection || prior.sourceRawSha256 !== source.beforeSha256 || projection.sourceRawSha256 !== source.afterSha256)
      throw new Error('REGISTRATION_LEAF_SOURCE_BYTES_CHANGED: ' + file);
    assertLocalReplacement(prior, projection, source.changedUids);
    const inputs = new Map((prior.runtimeInputs || []).map(row => [row.path, row]));
    for (const input of runtime.get(file)) {
      const existingInput = inputs.get(input.path);
      if (existingInput && existingInput.sha256 !== input.sha256)
        throw new Error('REGISTRATION_LEAF_RUNTIME_DRIFT: ' + input.path);
      inputs.set(input.path, { ...input, uids: [...new Set([...(existingInput?.uids || []), ...input.uids])].sort() });
    }
    const leaf = { schemaVersion: LEAF_SCHEMA, ...projection, runtimeInputs: [...inputs.values()] };
    const earlier = refs.get(file);
    verifiedLeaves.push({ leaf, baseSourceBlob: earlier?.baseSourceBlob || source.beforeBlob,
      answerSolutionOnly: (!earlier || earlier.answerSolutionOnly)
        && source.changedFields.every(field => field === 'solution' || field === 'answer') });
  }
  const verificationMs = Math.round(performance.now() - verifyStarted);
  const serializeStarted = performance.now();
  const nextFiles = new Map();
  for (const {leaf, baseSourceBlob, answerSolutionOnly} of verifiedLeaves) {
    const bytes = json(leaf);
    refs.set(leaf.sourceFile, { sourceFile: leaf.sourceFile, sha256: sha256(bytes), baseSourceBlob, answerSolutionOnly });
    nextFiles.set(leafPath(leaf.sourceFile), bytes);
  }
  const ordered = [...refs.values()].sort((a, b) => a.sourceFile.localeCompare(b.sourceFile, 'en'));
  nextFiles.set(LEAF_INDEX, json({ ...existing, sources: ordered }));
  const serializationMs = Math.round(performance.now() - serializeStarted);
  const writeStarted = performance.now();
  fs.mkdirSync(path.join(root, LEAF_DIRECTORY), { recursive: true });
  let writtenBytes = 0;
  const changedFiles = [];
  for (const [file, text] of nextFiles) {
    const target = path.join(root, file);
    if (fs.existsSync(target) && fs.readFileSync(target, 'utf8') === text) continue;
    fs.writeFileSync(target, text);
    changedFiles.push(file);
    writtenBytes += Buffer.byteLength(text);
  }
  return { editedSources: sources.length, changedFiles, writtenBytes, verificationMs, serializationMs,
    writeMs: Math.round(performance.now() - writeStarted), readsLegacyPackedBaseline: Boolean(legacy),
    touchedRuntimePacks: [...new Set([...runtime.values()].flat().map(input => input.path))] };
}
