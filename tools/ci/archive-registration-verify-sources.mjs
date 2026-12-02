import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import core from '../../archive/archive2-core.js';
import { runJs, sourceFingerprint } from '../../archive/tools/intelligence/sync-question-identity-map-v1.mjs';

const base = 'https://archive-registration.invalid/archive/';
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const normalizeText = text => text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const uidPattern = /^qid_v1_[a-f0-9]{64}$/;

// Verify the committed-format references through the same two loaders used by
// the students' original source and the Worker's mixed verification routes.
export async function verifyScopedSourceOutputs(root, sources) {
  const archive = path.join(root, 'archive');
  const read = relative => fs.readFileSync(path.join(archive, relative), 'utf8');
  const fetcher = async url => {
    if (!url.startsWith(base)) throw new Error('SCOPED_OUTPUT_URL_INVALID');
    const relative = decodeURIComponent(url.slice(base.length));
    if (relative.split('/').some(part => !part || part === '.' || part === '..') || relative.includes('\\'))
      throw new Error('SCOPED_OUTPUT_PATH_INVALID');
    return { ok: true, text: async () => read(relative) };
  };
  const manifest = JSON.parse(read('data/archive2-canonical-input-manifest.json'));
  const compact = core.Canonical.decodeCompactInputManifest(JSON.parse(read(core.Canonical.COMPACT_INPUT_MANIFEST_PATH)));
  if (JSON.stringify(manifest) !== JSON.stringify(compact)) throw new Error('SCOPED_OUTPUT_COMPACT_MANIFEST_DRIFT');
  const readiness = JSON.parse(read('data/meta-foundation/runtime/runtime-bridge-receipt.json'));
  if (readiness.checked?.currentCanonicalSourceReadinessV1?.catalogIndexVersion !== manifest.projectionVersion)
    throw new Error('SCOPED_OUTPUT_READINESS_DRIFT');
  const requests = [], expected = new Map();
  let questions = 0;
  for (const { sourceFile, afterSha256, changedUids } of sources) {
    const source = read('exams/' + sourceFile);
    if (hash(source) !== afterSha256) throw new Error('SCOPED_OUTPUT_RAW_SOURCE_DRIFT: ' + sourceFile);
    const normalized = normalizeText(source);
    const questionsInSource = runJs(sourceFile, normalized);
    const { shard } = await core.Canonical.loadSourceVerificationShard(fetcher, base, manifest.projectionVersion, sourceFile);
    if (!shard || shard.sourceSha256 !== hash(normalized) || shard.records.length !== questionsInSource.length)
      throw new Error('SCOPED_OUTPUT_ORIGINAL_SOURCE_DRIFT: ' + sourceFile);
    const edited = new Set(changedUids || []);
    for (const [index, record] of shard.records.entries()) {
      const question = questionsInSource[index];
      const ordinal = index + 1;
      if (!uidPattern.test(record.questionUid) || record.identityStatus !== 'VERIFIED'
        || record.sourceFile !== sourceFile || record.sourceOrdinal !== ordinal
        || record.identitySourceFile !== sourceFile || record.identitySourceOrdinal !== ordinal
        || record.rawQuestionHash !== hash(JSON.stringify(question))
        || record.sourceFingerprint !== sourceFingerprint(question))
        throw new Error('SCOPED_OUTPUT_ORIGINAL_QUESTION_DRIFT: ' + sourceFile + '#' + ordinal);
      if (edited.size && !edited.has(record.questionUid)) continue;
      if (expected.has(record.questionUid)) throw new Error('SCOPED_OUTPUT_DUPLICATE_UID: ' + record.questionUid);
      expected.set(record.questionUid, record);
      requests.push({ questionUid: record.questionUid, sourceFile, sourceOrdinal: ordinal });
    }
    for (const uid of edited) if (!expected.has(uid)) throw new Error('SCOPED_OUTPUT_EDITED_UID_MISSING: ' + uid);
    questions += shard.records.length;
  }
  const mixed = await core.Canonical.loadMixedVerificationRecords(fetcher, base, manifest.projectionVersion, requests);
  if (mixed.legacyManifest || mixed.records.length !== expected.size)
    throw new Error('SCOPED_OUTPUT_MIXED_COVERAGE_DRIFT');
  for (const { questionUid, sourceFile, sourceOrdinal, record } of mixed.records) {
    const original = expected.get(questionUid);
    if (!original || original.sourceFile !== sourceFile || original.sourceOrdinal !== sourceOrdinal
      || original.sourceFingerprint !== record.sourceFingerprint)
      throw new Error('SCOPED_OUTPUT_MIXED_QUESTION_DRIFT: ' + questionUid);
  }
  return { questions, mixedQuestions: mixed.records.length, projectionVersion: manifest.projectionVersion };
}
