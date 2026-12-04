// archive/data/item-4slot/ 아래 compact 4칸 파일의 결함 검사. 개수는 세지 않는다(계속 늘어나는 운영 데이터).
// 결함 조건: JSON 깨짐, schemaVersion·필수 필드 누락, 사전에 없거나 RETIRED인 용어 번호, 한 칸 안 중복 번호,
//            goal·method 비어 있음, 문항 번호 중복/시험지 문항과 불일치.
// 시험지가 그사이 수정되어 blob가 달라진 것은 실패가 아니다(다른 세션의 정상 수정이 해시 고정값을 깨서 main CI가 막힌 전례가 있다).
// 그런 파일은 STALE 안내만 출력한다. 재검 방법: docs/operations/JS_Archive_4Slot_Review_and_Main_Import_CURRENT_v1.md §7.
// evidence·reviewedBy(또는 evidence.branch/commit/path)가 없는 파일은 검수 전 초안 등급이다(docs/agents/metadata.md "단일 모델 초안 등급").
// 실패가 아니라 DRAFT 안내와 건수만 출력하고 검수 값으로 세지 않는다. 형식·사전·문항 결함은 그대로 실패한다.
'use strict';
const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { loadExam } = require('../tools/4slot/exam-items.cjs');
const runtime = require('../tools/4slot/build-4slot-runtime.cjs');
const partial = require('../tools/4slot/partial-submission.cjs');
const { DICT_FILES, loadDict } = require('../tools/4slot/validate-4slot.cjs');

const root = path.resolve(__dirname, '..');
const identities = JSON.parse(fs.readFileSync(path.join(root, 'archive/data/question_identity_map.json'), 'utf8')).records;

// The legacy examData.questions source also exposes the same objects as questionBank.
// Its stem field is `question`, not `content`; ensure the adapter preserves those stems.
const yeonhyangSource = path.join(root, 'archive/exams/original/middle/m2/2mid/19_연향중_2학기_중간_중2_수학.js');
const yeonhyangItems = loadExam(yeonhyangSource);
assert.strictEqual(yeonhyangItems.length, 24, 'Yeonhyang source denominator');
assert.ok(yeonhyangItems.every(q => typeof q.stem === 'string' && q.stem.trim()), 'questionBank alias must load question stems from `question`');
const dataDir = path.join(root, 'archive/data/item-4slot');
const SCHEMA = 'archive-meta-4slot-compact-v1';
const SLOTS = ['given', 'goal', 'method', 'condition'];
const FORMATS = ['단일 정답', '옳은 것 고르기', '옳지 않은 것 고르기', '보기(ㄱㄴㄷ) 판정', '보기 판정', '빈칸 채우기', '단답', '서술', '증명', '소문항 묶음'];
const v15 = loadDict(root, DICT_FILES['term-dict-v1.5-2026-11-04']);
const v16 = loadDict(root, DICT_FILES['term-dict-v1.6-2026-11-15']);
assert.deepStrictEqual(v16.terms.slice(0, v15.terms.length), v15.terms, 'v1.6 must preserve every previous term, definition and alias');
assert.ok(v16.terms.slice(v15.terms.length).every(t => t.id > Math.max(...v15.terms.map(x => x.id))), 'new term IDs must be append-only');
assert.strictEqual(new Set(v16.terms.map(t => t.id)).size, v16.terms.length, 'dictionary IDs must be unique');
assert.strictEqual(v16.terms.find(t => t.id === 750).ko, '문자식의연산기호생략', 'reviewed method candidate retains its exact concept');

const v17 = loadDict(root, DICT_FILES['term-dict-v1.7-2026-12-04']);
assert.deepStrictEqual(v17.terms.slice(0, v16.terms.length), v16.terms, 'v1.7 must preserve every v1.6 term, definition and alias');
assert.deepStrictEqual(
  v17.terms.slice(v16.terms.length).map(({ id, ko, status }) => [id, ko, status]),
  [[757, '확률의총합', 'ACTIVE'], [758, '정규근사', 'ACTIVE'], [759, '표준점수', 'ACTIVE']],
  'v1.7 must append the three reviewed probability terms with their assigned IDs'
);

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out.sort();
}

const dictCache = new Map();
function dictionary(version) {
  if (!dictCache.has(version)) {
    if (!Object.hasOwn(DICT_FILES, version)) return null;
    const dict = loadDict(root, DICT_FILES[version]);
    assert.strictEqual(dict.dictionaryVersion, version, 'dictionary file must declare its registered version');
    dictCache.set(version, new Map(dict.terms.map(t => [t.id, t])));
  }
  return dictCache.get(version);
}

function gitBlob(file) {
  const buf = fs.readFileSync(file);
  return crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${buf.length}\0`), buf])).digest('hex');
}

const problems = [];
const stale = [];
const drafts = [];
// 등록 여부는 등록기가 만든 4칸 색인으로 가른다. 색인 files에 있으나 records(화면에 쓰이는 등록 문항)가 하나도 없는
// 파일은 등록 전(등록기가 pending으로 뺀) 초안이라 그 흠은 실패가 아니라 OPEN으로 출력한다(원장 2026-11-29 "항상 경고나 오픈을 해놓고 병합은 성공하게").
// 등록된 문항이 하나라도 있거나 색인에 없어 등록 여부를 모르는 파일의 흠은 실패한다.
const openItems = [];
const indexPath = path.join(root, 'archive/data/item-4slot-index.json');
const index4 = fs.existsSync(indexPath) ? JSON.parse(fs.readFileSync(indexPath, 'utf8')) : { files: [], records: [] };
const indexedFiles = new Set((index4.files || []).map(f => f.path));
const registeredFiles = new Set((index4.records || []).map(r => r.compactPath));
const OPEN_KINDS = [
  ['format value not in list', /bad format /],
  ['term name string instead of dictionary id', /has non-integer id /],
  ['RETIRED term id', /is RETIRED$/],
  ['non-compact schema (v0) / ordinal missing', /schemaVersion |ordinal is not an integer|missing field /],
  ['other', /./]
];
let files = [];
if (fs.existsSync(dataDir)) files = walk(dataDir);

for (const file of files) {
  const rel = path.relative(root, file).split(path.sep).join('/');
  const unregistered = indexedFiles.has(rel) && !registeredFiles.has(rel);
  const bad = msg => (unregistered ? openItems : problems).push(`${rel}: ${msg}`);
  if (!rel.endsWith('.4slot.json')) { bad('unexpected file (only *.4slot.json allowed)'); continue; }
  let d;
  try { d = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { bad('JSON parse error ' + e.message); continue; }
  if (d.schemaVersion !== SCHEMA) bad(`schemaVersion ${d.schemaVersion} != ${SCHEMA}`);
  for (const k of ['sourceArchiveFile', 'sourceGitBlobSha', 'dictionaryVersion', 'items']) if (!(k in d)) bad('missing field ' + k);
  const draftWhy = ['evidence', 'reviewedBy'].filter(k => !(k in d)).map(k => 'no ' + k);
  if (!partial.hasScope(d) && d.evidence) {
    const gaps = ['branch', 'commit', 'path'].filter(k => !d.evidence[k] || typeof d.evidence[k] !== 'string');
    if (gaps.length) draftWhy.push('evidence without ' + gaps.join('/'));
  }
  if (draftWhy.length) drafts.push(`${rel}: ${draftWhy.join(', ')}`);
  if (d.reviewedBy) {
    if (!d.reviewedBy.agent || typeof d.reviewedBy.agent !== 'string') bad('reviewedBy.agent missing');
    if (!d.reviewedBy.at) bad('reviewedBy.at missing');
    if (!Array.isArray(d.reviewedBy.sampled)) bad('reviewedBy.sampled must be an array');
  }
  const expectedRel = 'archive/data/item-4slot/' + String(d.sourceArchiveFile).replace(/\.js$/, '.4slot.json');
  if (rel !== expectedRel) bad(`path does not match sourceArchiveFile (expected ${expectedRel})`);
  const dict = dictionary(d.dictionaryVersion);
  if (!dict) { bad('unknown dictionaryVersion ' + d.dictionaryVersion); continue; }
  if (!Array.isArray(d.items) || !d.items.length) { bad('items empty'); continue; }

  const ords = new Set();
  for (const it of d.items) {
    const at = `#${it.ordinal}`;
    if (!Number.isInteger(it.ordinal)) { bad(`${at}: ordinal is not an integer`); continue; }
    if (ords.has(it.ordinal)) bad(`${at}: duplicate ordinal`);
    ords.add(it.ordinal);
    if (!FORMATS.includes(it.format)) bad(`${at}: bad format ${it.format}`);
    for (const s of SLOTS) {
      const ids = it[s];
      if (!Array.isArray(ids)) { bad(`${at}: ${s} is not an array`); continue; }
      const seen = new Set();
      for (const id of ids) {
        if (!Number.isInteger(id)) { bad(`${at}: ${s} has non-integer id ${id}`); continue; }
        const t = dict.get(id);
        if (!t) bad(`${at}: ${s} id ${id} not in ${d.dictionaryVersion}`);
        else if (t.status === 'RETIRED') bad(`${at}: ${s} id ${id} (${t.ko}) is RETIRED`);
        if (seen.has(id)) bad(`${at}: ${s} has duplicate id ${id}`);
        seen.add(id);
      }
    }
    if (Array.isArray(it.goal) && !it.goal.length) bad(`${at}: goal is empty`);
    if (Array.isArray(it.method) && !it.method.length) bad(`${at}: method is empty`);
    if (!Array.isArray(it.candidates) || it.candidates.some(c => typeof c !== 'string')) bad(`${at}: candidates must be an array of strings`);
  }

  const examFile = path.join(root, 'archive/exams', String(d.sourceArchiveFile));
  if (!fs.existsSync(examFile)) { bad('source exam does not exist: ' + d.sourceArchiveFile); continue; }
  const isStale = gitBlob(examFile) !== d.sourceGitBlobSha;
  let exam;
  try { exam = loadExam(examFile); } catch (e) { bad('cannot load exam: ' + e.message); continue; }
  // 부분 제출 4칸은 영수증 사슬(원본 blob·원문 인용 해시)이 4칸을 만든 시점의 원본에 묶여 있다.
  // 원본이 그 뒤 정상 수정되어 blob가 달라졌으면 그 사슬을 현재 원본에 대고 재검증하지 않는다(실패가 아니라 STALE 안내).
  // blob가 같은 파일은 아래에서 사슬 전체를 그대로 검증한다. 메타 결속은 발문+보기 하나라는 사용자 기준
  // (docs/agents/metadata.md)이지만 4칸 파일은 문항별 지문을 싣지 않아 blob를 발문+보기 지문으로 바꾸려면 형식 변경이 필요하다.
  if (partial.hasScope(d) && isStale) { stale.push(`${rel}: partial 4slot made from an older exam text (receipt chain not rechecked)`); continue; }
  // Explicit native holds keep the full denominator and all ordinary slot checks.
  // A hold must name the existing canonical UID/ordinal and the exact original review.
  const nativeBank = runtime.loadBank(fs.readFileSync(examFile));
  let submissionScope = null;
  if (partial.hasScope(d)) {
    try { submissionScope = partial.publicEvidence(root,d,{bank:nativeBank,identity:{records:identities},dictPath:DICT_FILES[d.dictionaryVersion]}); }
    catch(e) {
      // 2026-11-24: 그림 파일이 새로 그려져 재결속 검토가 본 그림 바이트와 달라진 것은 실패가 아니라 STALE 안내다(그림이 바뀌어도 판정은 유효,
      // 새 그림을 게시할 때의 검수가 곧 새 승인). 문항 지문·UID 같은 다른 사유는 그대로 실패한다.
      if (/PUBLIC_REBIND_(?:RENDERER_REVIEW_CURRENT_ASSETS|UNCHANGED_QUESTION_AND_ASSETS|EXISTING_ASSET_CHANGED)$/.test(e.message)) {
        stale.push(`${rel}: partial 4slot renderer review saw older figure bytes (${e.message})`); continue;
      }
      bad(e.message); continue;
    }
  }
  for (const it of d.items.filter(x => Object.prototype.hasOwnProperty.call(x, 'registrationHold'))) {
    const index = exam.findIndex(q => Number(q.ordinal) === it.ordinal);
    const ids = identities.filter(r => r.sourceArchiveFile === d.sourceArchiveFile && r.sourceOrdinal === index + 1);
    if (index < 0 || ids.length !== 1) { bad(`#${it.ordinal}: explicit hold identity missing or ambiguous`); continue; }
    for (const error of runtime.validateRegistrationHold(root, d, it, ids[0], {q: nativeBank[index], ordinal: index + 1})) bad(`#${it.ordinal}: ${error}`);
  }
  const examOrds = submissionScope ? submissionScope.selected.map(row => row.displayNumber) : exam.map(q => Number(q.ordinal));
  const missing = examOrds.filter(o => !ords.has(o));
  const extra = [...ords].filter(o => !examOrds.includes(o));
  if (missing.length || extra.length) {
    const msg = `ordinals differ from the exam (missing ${JSON.stringify(missing)}, extra ${JSON.stringify(extra)})`;
    if (isStale) stale.push(`${rel}: exam changed and ${msg}`);
    else bad(msg);
  } else if (isStale) {
    stale.push(`${rel}: exam blob changed since import`);
  }
}

if (stale.length) {
  console.log(`STALE notice (not a failure): ${stale.length} compact file(s) were made from an older exam text. Re-annotate when convenient (Review doc §7).`);
  for (const s of stale.slice(0, 20)) console.log('  STALE ' + s);
  if (stale.length > 20) console.log(`  ... and ${stale.length - 20} more`);
}
if (drafts.length) {
  console.log(`DRAFT notice (not a failure): ${drafts.length} compact file(s) have no review/evidence reference (draft grade, not counted as reviewed).`);
  for (const s of drafts.slice(0, 20)) console.log('  DRAFT ' + s);
  if (drafts.length > 20) console.log(`  ... and ${drafts.length - 20} more`);
}
if (openItems.length) {
  const openFiles = new Set(openItems.map(s => s.slice(0, s.indexOf('.4slot.json:') + 11)));
  console.log(`OPEN notice (not a failure): ${openItems.length} defect(s) in ${openFiles.size} unregistered compact file(s) (registrar keeps them pending; fix the data, then they register).`);
  for (const [kind, re] of OPEN_KINDS) {
    const hit = openItems.filter(s => OPEN_KINDS.find(([, r]) => r.test(s))[1] === re);
    if (!hit.length) continue;
    const byFile = new Map();
    for (const s of hit) { const f = s.slice(0, s.indexOf('.4slot.json:') + 11); byFile.set(f, (byFile.get(f) || 0) + 1); }
    console.log(`  OPEN ${kind}: ${hit.length} in ${byFile.size} file(s)`);
    for (const [f, n] of byFile) console.log(`    ${n}  ${f}`);
  }
}
if (problems.length) {
  console.error(`item-4slot-data: ${problems.length} defect(s)`);
  for (const p of problems.slice(0, 50)) console.error('  FAIL ' + p);
  if (problems.length > 50) console.error(`  ... and ${problems.length - 50} more`);
}
assert.strictEqual(problems.length, 0, 'item-4slot data defects found');
console.log(`item-4slot-data: ${files.length} file(s) checked, 0 defects` + (stale.length ? `, ${stale.length} STALE` : '') + (drafts.length ? `, ${drafts.length} DRAFT` : '') + (openItems.length ? `, ${openItems.length} OPEN` : ''));
