// APMS "유사 제작" consumes the published course ladder and direct links. No
// changes to student picks, no questions/solutions or student data in this index.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { CATALOG_SHARDS_DIR, CATALOG_SHARDS_INPUTS } from './build-archive2-catalog-shards.mjs';
import { SIMILAR_LINKS_PATH, TEXTBOOK_SIMILAR_LINKS_PATH } from './build-similar-links.mjs';
import { normalizeExamFile } from './build-archive2-exam-meta-part.mjs';
import { FLAG_OFFER, questionOffers } from './build-archive2-student-type-part.mjs';
import { examQuestions } from './build-archive2-svg-alt-part.mjs';

const SCHEMA = 'apms-similar-supply-v1';
const DIRECTORY = CATALOG_SHARDS_DIR + '/supply/';
const GENERATED = 'archive/data/generated-lite-consumer/v1/index.json';
const uidPattern = /^qid_v1_[a-f0-9]{64}$/;
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const text = v => String(v ?? '').trim();
const safeFile = v => v && !/[?#\\:\x00-\x1f]/.test(v) && v.endsWith('.js') && !v.split('/').some(p => !p || p === '.' || p === '..');
const entryFor = (file, rows, dependencies) => {
  const content = Buffer.from(JSON.stringify(rows) + '\n');
  return { path: DIRECTORY + file, content, bytes: content.length, sourceBytes: 0,
    reasons: ['teacher production planning: registered question availability, not study records'],
    catalogShardInputs: dependencies };
};

// The student's matcher is authoritative. A single source mark may not claim
// two positions; an ambiguous match is a link repair, not a missing paper.
export function alignPaper(original, similar, matcher) {
  if (!original.length || similar.length !== original.length) return original.map(() => -1);
  const picks = original.map((_, i) => similar.indexOf(matcher.matchQuestion(original, similar, i + 1)));
  const marks = similar.map(q => matcher.sourceMark(q)).map(mark =>
    mark && mark.kind + ':' + (mark.value || mark.raw || mark.n));
  return picks.map(i => i < 0 || picks.indexOf(i) !== picks.lastIndexOf(i) ||
    (marks[i] && marks.indexOf(marks[i]) !== marks.lastIndexOf(marks[i])) ? -1 : i);
}

async function attachGenerated(root, rows, source, dependencies) {
  const bank = JSON.parse(fs.readFileSync(path.join(root, GENERATED)));
  if (bank.schemaVersion !== 'ALIVE_GENERATED_CONSUMER_INDEX_V1' || !Array.isArray(bank.records)) throw Error('generated inventory unavailable');
  dependencies.add(GENERATED);
  const blocked = [...(bank.userDisabledUids || []), ...(bank.excludedHoldUids || [])];
  const parents = new Map(), duplicate = new Set(), seen = new Set(), cache = new Map();
  for (const row of rows) {
    const k = row.file + '#' + row.no;
    parents.set(k, parents.has(k) ? null : row);
  }
  for (const row of bank.records) {
    if (seen.has(row.uid)) duplicate.add(row.uid);
    seen.add(row.uid);
  }
  for (const row of bank.records) {
    const parent = parents.get(normalizeExamFile(row.sourceExamPath) + '#' + row.sourceQid);
    if (!parent) continue;
    const meta = row.meta || row.metaProjection || {};
    if (duplicate.has(row.uid) || !/^ALI(?:VE|TE)-[A-Za-z0-9_-]+$/.test(row.uid) ||
        row.grade !== parent.grade || (meta.sourceUid && meta.sourceUid !== parent.uid) ||
        (meta.sourceRuntimeMetaRecordSourceOrdinal && Number(meta.sourceRuntimeMetaRecordSourceOrdinal) !== parent.ordinal)) {
      parent.broken++; continue;
    }
    if (row.technicalStatus !== 'READY' || row.sourceIssueHold || row.userDisabled || row.consumerSelectable !== true ||
        (!meta.sourceUid && (row.approval !== 'REVIEW_APPROVED' || row.reviewStatus !== 'REVIEW_PASS')) ||
        blocked.includes(row.uid)) { parent.held++; continue; }
    const rel = 'archive/' + row.shard;
    if (!/^archive\/data\/generated-lite-consumer\/v1\/shards\/[A-Za-z0-9_/-]+\.json$/.test(rel)) { parent.broken++; continue; }
    try {
      if (!cache.has(rel)) {
        const bytes = fs.readFileSync(path.join(root, rel));
        cache.set(rel, { sha: digest(bytes), doc: JSON.parse(bytes) });
        dependencies.add(rel);
      }
      const { sha, doc } = cache.get(rel);
      if (row.consumerShardSha256 !== sha) { parent.broken++; continue; }
      const q = await source.restoreGenerated(row, doc, blocked);
      if (!questionOffers(q) || q.contentFingerprintStatus !== 'CONFIRMED') { parent.held++; continue; }
      parent.direct.add(row.uid);
    } catch { parent.broken++; }
  }
}

export function packSupply(rows, indexVersion, dependencies) {
  const groups = new Map(), entries = [], groupsIndex = [];
  for (const row of rows) {
    if (!groups.has(row.course)) groups.set(row.course, []);
    groups.get(row.course).push(row);
  }
  for (const [course, members] of groups) {
    const files = new Map(), keys = new Map();
    const id = (map, v) => { if (!v) return -1; if (!map.has(v)) map.set(v, map.size); return map.get(v); };
    const positions = new Map(members.map((q, i) => [q.uid, i]));
    const items = members.map(q => [q.uid.slice(7), id(files, q.file), q.no, id(keys, q.tpl), id(keys, q.pt),
      q.status, q.typed ? 1 : 0, [...q.direct].map(uid => positions.get(uid) ?? uid), q.broken, q.held]);
    const part = entryFor('', { schemaVersion: SCHEMA, indexVersion, course, files: [...files.keys()], keys: [...keys.keys()], items }, dependencies);
    const sha = digest(part.content);
    part.path += sha + '.json';
    entries.push(part);
    // A prefix only routes the lookup. Collisions fetch both parts; the browser
    // requires exactly one complete UID match and verifies the content digest.
    groupsIndex.push({ course, sha, prefixes: items.map(item => item[0].slice(0, 8)).join('') });
  }
  return [...entries, entryFor('index.json', { schemaVersion: SCHEMA, indexVersion, groups: groupsIndex }, dependencies)];
}

export async function buildSupplyEntries(root, built, published) {
  const require = createRequire(import.meta.url);
  const dependencies = new Set(CATALOG_SHARDS_INPUTS);
  const load = file => { dependencies.add(file); return require(path.join(root, file)); };
  const core = load('archive/archive2-core.js'), unified = load('archive/archive2-unified-units.js');
  const source = load('archive/archive2-source.js'), links = load('apmath/student/similar-link.js');
  const matcher = load('apmath/student/self-study-similar.js'), pairing = load('archive/archive2-similar.js');
  const { catalog, files } = built, { indexVersion } = built.index;
  const direct = published.find(row => row.path === SIMILAR_LINKS_PATH);
  const textbooks = published.find(row => row.path === TEXTBOOK_SIMILAR_LINKS_PATH);
  const raw = JSON.parse(direct.content);
  if (raw.version !== 1 || !raw.map || (raw.hasTextbooks && !textbooks)) throw Error('direct inventory unavailable');
  const map = links.normalizeMap({ ...raw, ...(textbooks ? JSON.parse(textbooks.content) : {}) });
  const pairs = pairing.pairsFor(catalog), typed = new Map();
  const typeIndex = JSON.parse(files.get('student-type/index.json'));
  if (typeIndex.indexVersion !== indexVersion || !typeIndex.shards?.length) throw Error('type inventory unavailable');
  for (const part of typeIndex.shards) {
    const data = JSON.parse(files.get('student-type/' + part.path));
    if (data.indexVersion !== indexVersion || data.ck !== part.ck || data.items.length !== part.items) throw Error('type inventory mismatch');
    for (const [f, ordinal, , , , flags, , hash] of data.items) {
      typed.set('qid_v1_' + hash, { course: data.ck, file: data.files[f], ordinal, offer: !!(flags & FLAG_OFFER) });
    }
  }
  const rows = [], byFile = new Map(), byUid = new Map(), marks = new Map();
  const remaining = new Map(), banks = new Map();
  for (const record of catalog.records) {
    const file = normalizeExamFile(record.sourceFile);
    remaining.set(file, (remaining.get(file) || 0) + 1);
  }
  const readQuestion = (file, ordinal) => {
    if (!banks.has(file)) {
      const rel = 'archive/exams/' + file;
      // Release each full source right after verification. Only the few
      // identifying marks used by the existing matcher survive this pass.
      let questions;
      try {
        questions = examQuestions(fs.readFileSync(path.join(root, rel), 'utf8')) || [];
        dependencies.add(rel);
      } catch { questions = []; }
      banks.set(file, questions);
      marks.set(file, Array.from(questions, q => ({ id: q?.id, sourceQuestionNo: q?.sourceQuestionNo,
        sourceQid: q?.sourceQid, sourceQuestionUid: matcher.sourceUidOf(q) })));
    }
    const q = banks.get(file)[ordinal - 1];
    remaining.set(file, remaining.get(file) - 1);
    if (!remaining.get(file)) banks.delete(file);
    return q;
  };
  for (const record of catalog.records) {
    const uid = record.questionUid, file = normalizeExamFile(record.sourceFile), ordinal = Number(record.sourceOrdinal);
    if (!uidPattern.test(uid) || !safeFile(file) || !Number.isInteger(ordinal) || ordinal < 1) continue;
    if (byUid.has(uid)) { byUid.get(uid).status = 'link'; continue; }
    if (!byFile.has(file)) byFile.set(file, []);
    const exam = byFile.get(file);
    const lane = typed.get(uid);
    const entry = lane ? null : unified.classify(record, { projectionPolicy: catalog.projectionPolicy }).entry;
    const course = lane?.course || (entry?.subject ? entry.grade + '|' + entry.subject : '');
    const q = readQuestion(file, ordinal);
    const facets = core.metaFacetsOf(record) || {};
    const amended = core.hasCurrentTypeAmendment(record);
    const bound = key => record.metaBinding === 'text' && /[AP]/.test(text(record.metaHintStatus)[key] || '');
    const tpl = (!amended && record.templateKey) || (bound(2) ? facets.tpl : '');
    const pt = (!amended && record.problemTypeKey) || (bound(1) ? facets.pt : '');
    let status = 'ok';
    if (exam[ordinal - 1] || !core.generalUseEligibility(record).ok || !q || (q.questionUid && q.questionUid !== uid) ||
        (lane && (lane.file !== file || lane.ordinal !== ordinal)) ||
        !(await source.uidMatchesSource(record, catalog)) || (await source.fingerprint(q)) !== record.sourceFingerprint) status = 'link';
    else if (record.sourceIssueHold || record.sourceDefectCandidate || record.gradeConflict || !questionOffers(q)) status = 'hold';
    if (exam[ordinal - 1]) exam[ordinal - 1].status = 'link';
    const row = { uid, file, ordinal, grade: record.sourceGrade, no: text(record.sourceQuestionNo) || String(ordinal),
      course: course || '?', tpl: text(tpl), pt: text(pt), status, typed: Boolean(lane && (lane.offer || status !== 'ok')),
      direct: new Set(), broken: 0, held: 0 };
    rows.push(row); byUid.set(uid, row); exam[ordinal - 1] = row;
  }
  const connect = (base, target) => {
    if (!target || target.status === 'link' || target.course !== base.course || target.uid === base.uid || base.course === '?') base.broken++;
    else if (target.status !== 'ok') base.held++;
    else base.direct.add(target.uid);
  };
  const unlinked = new Set(pairs.unlinked.map(({ exam }) => exam.file.split('/').pop().replace(/_유사\d*\.js$/, '.js')));
  for (const [file, exam] of byFile) {
    if (file.startsWith('textbooks/')) {
      for (const group of links.roundsForSource(map, file)) {
        exam.forEach(base => {
          const ref = group.sourceQuestions[base.uid];
          const target = ref && byFile.get(ref.file)?.[ref.questionNo - 1];
          connect(base, target && ref.sourceQid === base.ordinal && matcher.sourceUidOf(marks.get(ref.file)[ref.questionNo - 1]) === base.uid ? target : null);
        });
      }
      continue;
    }
    if (!file.startsWith('original/')) continue;
    const sets = links.setsForSource(map, file);
    if (unlinked.has(file.split('/').pop()) || pairs.setsFor(file).length !== sets.length) exam.forEach(q => q.broken++);
    if (!sets.length) continue;
    const original = marks.get(file).map((q, i) => ({ ...q, questionUid: exam[i]?.uid }));
    for (const set of sets) {
      const candidates = byFile.get(set.file);
      if (!candidates || set.count !== original.length || original.length !== exam.length) { exam.forEach(q => q.broken++); continue; }
      const positions = alignPaper(original, marks.get(set.file), matcher);
      exam.forEach((base, i) => connect(base, candidates[positions[i]]));
    }
  }
  banks.clear(); marks.clear();
  await attachGenerated(root, rows, source, dependencies);
  return packSupply(rows, indexVersion, [...dependencies].sort());
}
