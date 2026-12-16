// "같은 유형 문항" lookup for the STUDENT portal (유사 문항 풀어보기 for exams that have no similar paper, e.g. a made-up mock exam).
//
// The teacher's 오답 클리닉 "틀린 유형 기준" picks, for each wrong question, another question of the same type (세부 유형 TPL, else 유형 PT)
// with the type ladder of archive/archive2-derive.js, but it runs in the teacher's browser over the whole catalog. A student's phone cannot
// download that. This part cuts the SAME ladder facts (derive's candidate rows: type keys with the metaHint fallback, difficulty step, grade+unified
// subject "ck") into one small file per (grade, subject), plus one tiny index that says which exam file belongs to which shard:
//   student-type/index.json   { files: { "<exam file>": shard | [shards] }, shards: [{ ck, path, items }] }
//   student-type/<slug>.json  { ck, files[], keys[], items: [[fileIdx, ordinal, no, tplIdx, ptIdx, flags, bucket, uid64]] }
// A shard holds no question text, answer or explanation: the portal downloads only the exam JS file(s) of the few questions it picks (the same
// public files it already reads for 오답 다시 풀기), so nothing about a paper the student has not submitted is newly exposed.
//
// Offerable rows are the ladder-eligible questions only (the same set a teacher mock exam is drawn from: verified identity, canonical path, usable difficulty step).
// A source-bound hint without a canonical path can start a lookup, never make a question selectable.
// flags: 1 = TPL is an approved (formal) key, 2 = PT is formal, 4 = may be OFFERED to others (it has an answer and a real explanation).
// A row without flag 4 is kept so the type of a WRONG question is known even when the question itself is not offered.
// Files are in the shard index's folder (archive/data/archive2-catalog-shards-v1/student-type/), a release-build projection like exam-meta/ and svg-alt/.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { examQuestions } from './build-archive2-svg-alt-part.mjs';
import { normalizeExamFile } from './build-archive2-exam-meta-part.mjs';

export const STUDENT_TYPE_SCHEMA = 'archive2-student-type-v1';
export const STUDENT_TYPE_DIR = 'student-type';
export const FLAG_TPL_FORMAL = 1;
export const FLAG_PT_FORMAL = 2;
export const FLAG_OFFER = 4;
const UID = /^qid_v1_([a-f0-9]{64})$/;
const PLACEHOLDER_SOLUTION = /^\s*\[JS 기준 풀이\]/;
const GRADE_CODE = { 중1: 'm1', 중2: 'm2', 중3: 'm3', 고1: 'h1', 고2: 'h2', 고3: 'h3' };

const text = (value) => (value == null ? '' : String(value)).trim();

/** Answer present and an explanation that is not the stock placeholder (text or a figure). Same bar as the portal's own card (hasRealSolution). */
export function questionOffers(question) {
  if (!question || typeof question !== 'object') return false;
  if (!text(question.answer)) return false;
  const solution = text(question.solution);
  return (Boolean(solution) && !PLACEHOLDER_SOLUTION.test(solution)) || Boolean(text(question.solutionImage));
}

// Same student fields and order as Archive2Source.fingerprint. The release
// projection is synchronous, so use Node's SHA-256 over the same JSON.
export function sourceMatches(question, record) {
  const value = JSON.stringify({
    content: question.content ?? null, choices: Array.isArray(question.choices) ? question.choices : null,
    answer: question.answer ?? null, solution: question.solution ?? null, image: question.image ?? null,
  });
  return crypto.createHash('sha256').update(value).digest('hex') === record.sourceFingerprint;
}

export function shardSlug(ck) {
  const [grade, subject] = String(ck).split('|');
  const slug = `${GRADE_CODE[grade] || 'x'}-${String(subject || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '')}`;
  return /^[a-z0-9][a-z0-9_-]*$/.test(slug) && GRADE_CODE[grade] && subject
    ? slug : `k-${crypto.createHash('sha256').update(String(ck), 'utf8').digest('hex').slice(0, 16)}`;
}

/**
 * records: resolved catalog records. deps: { core, unified, derive, recs } (Archive2Core, Archive2UnifiedUnits, Archive2Derive, ClinicRecommendations).
 * readQuestions(file) -> question list of the exam file, or null when it cannot be read (its rows are then not offered).
 * Pure given those inputs. Returns { byCk: Map<ck, rows[]> } with rows in catalog order.
 */
export function studentTypeRows(records, projectionPolicy, deps, readQuestions) {
  const { core, unified: Unified, derive: Derive, recs } = deps;
  const fields = [...new Set([...(Array.isArray(core.META_FIELDS) ? core.META_FIELDS : []), ...(Array.isArray(core.OPTIONAL_METADATA_FIELDS) ? core.OPTIONAL_METADATA_FIELDS : [])])];
  const prepared = records.map((record) => {
    const canonicalMeta = {};
    for (const field of fields) if (Object.prototype.hasOwnProperty.call(record, field)) canonicalMeta[field] = record[field];
    return { ...record, canonicalMeta, canonicalMetaFields: fields };
  });
  const unified = Unified.buildIndex(prepared, { projectionPolicy });
  const index = Derive.buildDeriveIndex(prepared, {
    unified, projectionPolicy,
    eligible: (record) => recs.typeLadderEligible(record, core, ''),
  });
  const banks = new Map();
  const bankOf = (file) => {
    if (!banks.has(file)) { let list = null; try { list = readQuestions(file); } catch (error) { list = null; } banks.set(file, Array.isArray(list) ? list : null); }
    if (deps.digests && !deps.digests.has(file) && banks.get(file)) {
      deps.digests.set(file, crypto.createHash('sha256').update(JSON.stringify(banks.get(file))).digest('hex'));
    }
    return banks.get(file);
  };
  const byCk = new Map();
  const seen = new Set(), ambiguous = new Set();
  for (const record of records) {
    if (seen.has(record.questionUid)) ambiguous.add(record.questionUid);
    seen.add(record.questionUid);
  }
  for (const record of records) {
    const match = UID.exec(text(record.questionUid));
    const ordinal = Number(record.sourceOrdinal);
    const file = normalizeExamFile(record.sourceFile);
    if (!Number.isInteger(ordinal) || ordinal < 1 || !file) continue;
    // A paper-level direct link does not grant an exception to source holds.
    // Record bad positions even if they have no type key or usable course shard.
    const question = bankOf(file)?.[ordinal - 1];
    if (!match || ambiguous.has(record.questionUid) || !core.generalUseEligibility(record).ok ||
        record.sourceIssueHold === true || record.sourceDefectCandidate === true || record.gradeConflict ||
        !record.sourceFingerprint || !question || (question.questionUid && question.questionUid !== record.questionUid) ||
        (deps.verifySource && !deps.verifySource(question, record))) {
      deps.blockedPositions?.add(file + '#' + ordinal);
      continue;
    }
    const cand = index.byUid.get(text(record.questionUid));
    if (!cand || !cand.ck || !/^[^|]+\|[^|]+$/.test(cand.ck)) continue;
    const identity = recs.identityOf(record);
    if (!identity.verified || identity.sourceQuestionNo == null) continue;
    const no = text(record.sourceQuestionNo);
    if (question.id != null && Number.isFinite(Number(question.id)) && Number(question.id) !== Number(no)) continue;
    if (deps.parents?.has(file)) {
      const byNo = deps.parents.get(file);
      const n = Number(record.sourceQuestionNo);
      byNo.set(n, byNo.has(n) ? null : { record, ck: cand.ck });
    }
    // A missing RPM parent does not erase a verified source's navigation hints.
    // Never turn a hint (even an approved display facet) into a formal key or approval.
    const amended = core.hasCurrentTypeAmendment?.(record);
    const code = text(record.metaHintStatus);
    const hint = (key, slot) => record.metaBinding === 'text' && /[AP]/.test(code[slot] || '') ? text(record[key]) : '';
    const tpl = cand.tplFormal && !amended ? cand.tpl : hint('metaHintTPL', 2);
    const pt = cand.ptFormal && !amended ? cand.pt : hint('metaHintPT', 1);
    if (!tpl && !pt) continue;
    const anchorOnly = !cand.eligible && !recs.canonicalPath(record) &&
      (hint('metaHintTPL', 2) || hint('metaHintPT', 1));
    if (!cand.eligible && !anchorOnly) continue;
    let flags = (cand.tplFormal && !amended ? FLAG_TPL_FORMAL : 0) | (cand.ptFormal && !amended ? FLAG_PT_FORMAL : 0);
    if (cand.eligible && questionOffers(question)) flags |= FLAG_OFFER;
    if (!byCk.has(cand.ck)) byCk.set(cand.ck, []);
    byCk.get(cand.ck).push({ file, ordinal, no: text(record.sourceQuestionNo), tpl, pt, flags, method: cand.l4, bucket: cand.bucket ?? 0, uid: match[1] });
  }
  return byCk;
}

// Derive a small course-local lookup, not a second generated catalog. Only the picked
// consumer shard will be fetched and restored by Archive2Source in the student's browser.
export function generatedRows(doc, parents, problemBank) {
  const generated = new Map();
  if (doc?.schemaVersion !== 'ALIVE_GENERATED_CONSUMER_INDEX_V1' || !Array.isArray(doc.records)) return generated;
  const disabled = [...(doc.userDisabledUids || []), ...(doc.excludedHoldUids || [])];
  const seen = new Set(), duplicate = new Set();
  for (const row of doc.records) {
    if (seen.has(row.uid)) duplicate.add(row.uid);
    seen.add(row.uid);
  }
  for (const row of doc.records) {
    if (duplicate.has(row.uid) || !/^ALI(?:VE|TE)-[A-Za-z0-9_-]+$/.test(row.uid) ||
        row.technicalStatus !== 'READY' || row.userDisabled || row.sourceIssueHold === true || row.consumerSelectable !== true ||
        !problemBank.isGeneratedSelectable(row, disabled) || !/^[a-f0-9]{64}$/.test(row.consumerShardSha256) ||
        !/^data\/generated-lite-consumer\/v1\/shards\/[A-Za-z0-9_/-]+\.json$/.test(row.shard)) continue;
    const file = normalizeExamFile(row.sourceExamPath);
    const parent = parents.get(file)?.get(Number(row.sourceQid));
    if (!parent || row.grade !== parent.record.sourceGrade || !Number.isInteger(row.localOrdinal) || row.localOrdinal < 1) continue;
    const meta = row.meta || row.metaProjection || {};
    // New main-source variants need their own UID-bound origin; legacy reviewed
    // variants predate that field and have a unique reviewed file + source number.
    if (meta.sourceUid ? meta.sourceUid !== parent.record.questionUid :
      !(row.reviewStatus === 'REVIEW_PASS' && row.approval === 'REVIEW_APPROVED')) continue;
    if (meta.sourceRuntimeMetaRecordSourceOrdinal && Number(meta.sourceRuntimeMetaRecordSourceOrdinal) !== Number(parent.record.sourceOrdinal)) continue;
    const group = generated.get(parent.ck) || [];
    const { uid, localOrdinal, sourceExamPath, sourceExamBlobSha, sourceQid, sourceShardGitSha, l2,
      shard, consumerShardSha256, contentFingerprint, sourceKind, technicalStatus, consumerSelectable, grade, school, year } = row;
    group.push({ uid, localOrdinal, sourceExamPath, sourceExamBlobSha, sourceQid, sourceShardGitSha, l2,
      shard, consumerShardSha256, contentFingerprint, sourceKind, technicalStatus, consumerSelectable, grade, school, year,
      parentUid: parent.record.questionUid, parentOrdinal: Number(parent.record.sourceOrdinal),
      pt: text(meta.problemTypeKey), tpl: text(meta.templateKey), bucket: meta.difficultyBucket });
    generated.set(parent.ck, group);
  }
  return generated;
}

/** Build-time extras: reads the exam files (for the "answer + explanation present" flag) from root/archive/exams. null when the inputs are missing. */
export function studentTypeExtras(root, catalog) {
  const require = createRequire(import.meta.url);
  const deps = {
    verifySource: sourceMatches,
    core: require(path.join(root, 'archive/archive2-core.js')),
    unified: require(path.join(root, 'archive/archive2-unified-units.js')),
    derive: require(path.join(root, 'archive/archive2-derive.js')),
    recs: require(path.join(root, 'apmath/js/clinic-recommendations.js')),
  };
  const readQuestions = (file) => examQuestions(fs.readFileSync(path.join(root, 'archive/exams', file), 'utf8'));
  const generatedIndex = path.join(root, 'archive/data/generated-lite-consumer/v1/index.json');
  const doc = fs.existsSync(generatedIndex) ? JSON.parse(fs.readFileSync(generatedIndex, 'utf8')) : null;
  deps.digests = new Map();
  deps.blockedPositions = new Set();
  deps.parents = new Map((doc?.records || []).map(row => [normalizeExamFile(row.sourceExamPath), new Map()]));
  const byCk = studentTypeRows(catalog.records, catalog.projectionPolicy, deps, readQuestions);
  const generated = doc ? generatedRows(doc, deps.parents, require(path.join(root, 'archive/problem-bank-meta.js'))) : new Map();
  // A generated-only subject has no typed anchor and cannot pass the release validator.
  for (const ck of generated.keys()) if (!byCk.has(ck)) generated.delete(ck);
  return { byCk, generated, digests: deps.digests, blockedPositions: [...deps.blockedPositions].sort() };
}

/** { index part, files: Map<relative path, Buffer> }, deterministic: shards in ck order, rows in catalog order. */
export function projectStudentType(extras, indexVersion) {
  const files = new Map();
  const shards = [];
  const fileShards = new Map();
  for (const ck of [...extras.byCk.keys()].sort()) {
    const rows = extras.byCk.get(ck);
    const fileList = []; const fileIdx = new Map();
    const keyList = []; const keyIdx = new Map();
    const keyOf = (key) => {
      if (!key) return -1;
      if (!keyIdx.has(key)) { keyIdx.set(key, keyList.length); keyList.push(key); }
      return keyIdx.get(key);
    };
    const items = rows.map((row) => {
      if (!fileIdx.has(row.file)) { fileIdx.set(row.file, fileList.length); fileList.push(row.file); }
      const item = [fileIdx.get(row.file), row.ordinal, row.no, keyOf(row.tpl), keyOf(row.pt), row.flags, row.bucket, row.uid];
      if (row.method) item.push(keyOf(row.method));
      return item;
    });
    const generated = extras.generated?.get(ck);
    for (const row of generated || []) {
      const file = normalizeExamFile(row.sourceExamPath);
      if (!fileIdx.has(file)) { fileIdx.set(file, fileList.length); fileList.push(file); }
    }
    const digests = extras.digests ? fileList.map(file => extras.digests.get(file)) : undefined;
    const slug = shardSlug(ck);
    const rel = `${STUDENT_TYPE_DIR}/${slug}.json`;
    if (files.has(rel)) throw new Error(`student-type slug collision: ${slug}`);
    files.set(rel, Buffer.from(`${JSON.stringify({ schemaVersion: STUDENT_TYPE_SCHEMA, indexVersion, ck, files: fileList, keys: keyList, items, generated, digests })}\n`, 'utf8'));
    const shardNo = shards.length;
    shards.push({ ck, path: `${slug}.json`, items: items.length });
    for (const file of fileList) {
      if (!fileShards.has(file)) fileShards.set(file, []);
      fileShards.get(file).push(shardNo);
    }
  }
  const fileMap = {};
  for (const file of [...fileShards.keys()].sort()) { const list = fileShards.get(file); fileMap[file] = list.length === 1 ? list[0] : list; }
  files.set(`${STUDENT_TYPE_DIR}/index.json`, Buffer.from(`${JSON.stringify({ schemaVersion: STUDENT_TYPE_SCHEMA, indexVersion, shards, files: fileMap, blockedPositions: extras.blockedPositions })}\n`, 'utf8'));
  return { index: { schemaVersion: STUDENT_TYPE_SCHEMA, dir: STUDENT_TYPE_DIR, count: files.size }, files };
}
