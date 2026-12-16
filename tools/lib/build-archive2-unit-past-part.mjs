// The part of a catalog shard that 단원별 기출 (archive/unit-past-exams.html) needs on top of the catalog records (stage 2-3).
//
// Today that screen downloads the whole question list twice over: question-index.js (every question of every grade, 11.6 MB) and the
// whole catalog bundle (about 20 MB) with the approved-metadata sidecar. It joins them in the browser (joinApprovedMetadata in
// archive/unit-past-exams.js) and then counts and picks from the joined rows. The catalog records alone are NOT enough to rebuild that
// join: the screen's unit and sub-unit come from the legacy question index, and the concept / difficulty / default-selectable values come from
// the approved metadata sidecar merged with the foundation runtime (they differ from the catalog's own values for about 5,000 questions).
//
// So this file computes, for every catalog record, exactly the two inputs the join reads, from the SAME sources the screen reads today:
//   index: the columns of the question-index.js row of that question that the screen reads (INDEX_COLUMNS)
//   meta:  the row window.ARCHIVE_QUESTION_METADATA holds for it after archive/question-meta.js and archive/meta-foundation-runtime.js
//          ran (the sidecar row merged with the foundation runtime), cut to the fields the join reads (META_FIELDS)
// The meta rows are not recomputed here: the two browser scripts themselves are run in a sandbox, so there is one definition of the merge.
// The shard stores them next to its records (`unit.index[i]`, `unit.meta[i]` belong to `records[i]`); the screen puts them back into the
// shapes the join takes (archive/archive2-catalog-shards.js unitPastRows) and runs the join unchanged.
//
// Inputs: archive/question-index.js (registered), archive/data/question_metadata.json (the assembly of the registered metadata shards, the
// same input as the question-metadata browser copy). Without the assembled sidecar nothing is stored and the screen keeps the whole-bundle path.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

export const UNIT_PAST_SCHEMA = 'archive2-catalog-unit-past-v1';
export const QUESTION_INDEX_PATH = 'archive/question-index.js';
export const QUESTION_META_PATH = 'archive/question-meta.js';
export const FOUNDATION_RUNTIME_PATH = 'archive/meta-foundation-runtime.js';
export const SIDECAR_PATH = 'archive/data/question_metadata.json';

// 단원별 기출의 보충 자료 판정에 필요한 개념어만 전송한다. 본문·보기는 전송하지 않는다.
export function unitCue(value) {
  const text = String(value || '');
  const tokens = text.match(/\\(?:sin|cos|tan|cot|log|sim)|삼각함수|호도법|동경|일반각|로그|확률|적어도|서로 영향|다시 넣|동시에 일어|여사건|독립|차례로|몇 가지|경우의 수|방법의 수|몇 개|인수분해|공통인수|인수가|인수인|접현각|내접사각형|접선과 현|원주각|최대공약수|최소공배수|공약수|공배수|서로소|약수|소수|소인수|거듭제곱|계산|연산|곱셈|덧셈|뺄셈|나눗셈|역수|절댓값|수직선|유리수|정수|일차방정식|연립방정식|방정식|정비례|반비례|합동|작도|꼬인|위치 관계|맞꼭지각|반직선|반지름|부채꼴|원주|중심각|활꼴|호의 길이|다각형|각형|내각|외각|대각선|부피|겉넓이|옆넓이|전개도|다면체|회전체|상대도수|중앙값|최빈값|대푯값|도수|히스토그램|줄기와 잎|다항식|기울기|절편|평행선|평행사변형|평행|두 점|외심|내심|내접원|외접원|사다리꼴|직사각형|정사각형|마름모|무게중심|피타고라스|빗변|닮음|분모의 유리화|무리수|실수의 대소|제곱근|전개|근의 공식|최댓값|최솟값|최대|최소|넓이|높이|현의 길이|접선의 길이|산점도|상관관계|상자그림|분산|표준편차|편차|산포도|평균/g) || [];
  if (/x\^2\s*[+-]\s*(?:\d+|[a-z])?x/.test(text)) tokens.push('x^2+x');
  return [...new Set(tokens)].join(' ') || null;
}

// question-index.js columns the screen reads (unit-past-exams.js, unit-past-exams-core.js, archive2-unit-tree.js). The text columns
// (contentText, choicesText, tags) and the image flags are never read there; the exam header columns (school ... examType) are per exam.
export const INDEX_COLUMNS = Object.freeze([
  'id', 'standardUnit', 'standardUnitKey', 'subUnitKey', 'subUnit', 'level', 'school', 'schoolKey', 'examYear', 'semester', 'examType', 'grade', 'unitCue', 'sourceDifficultyBucket',
]);
// Fields of the merged metadata row that joinApprovedMetadata and validateMetaFoundationSelection read (tests/archive2-catalog-shards-unit-past
// .test.js keeps this list in step with the screen). metadataStatus is written onto the joined row but nothing reads it.
export const META_FIELDS = Object.freeze([
  'questionUid', 'question_uid',
  'subUnitKey', 'sub_unit_key', 'standardUnitKey', 'standard_unit_key', 'subUnit', 'sub_unit',
  'problemTypeKey', 'problem_type_key', 'templateKey', 'template_key', 'L3', 'L4',
  'difficultyBucket', 'defaultSelectable', 'metadataRevision',
  'metaFoundationStatus', 'metaFoundationPackId', 'curriculumKey', 'courseKey', 'L1', 'L2',
]);
const SCOPE_FIELDS = ['curriculumKey', 'courseKey', 'L1', 'L2'];
const TAXONOMY_FIELDS = [...SCOPE_FIELDS, 'problemTypeKey', 'templateKey'];

const pickFields = (row, fields) => {
  const out = {};
  for (const field of fields) if (row && Object.hasOwn(row, field) && row[field] !== undefined) out[field] = row[field];
  return out;
};

export function readQuestionIndex(root) {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, QUESTION_INDEX_PATH), 'utf8'), sandbox, { filename: QUESTION_INDEX_PATH });
  if (!Array.isArray(sandbox.window.questionIndex)) throw new Error('question-index.js did not define questionIndex');
  return sandbox.window.questionIndex;
}

// Runs archive/question-meta.js and archive/meta-foundation-runtime.js the way a page does, on the bundle and catalog the builder already
// holds (no second download or second resolve). Returns what they leave on `window`.
export async function runBrowserMetadataScripts(root, { catalog, bundle, canonical, core, browserDoc }) {
  const sandbox = {
    console, URL, TextDecoder, crypto: globalThis.crypto, setTimeout, clearTimeout, Promise,
    document: { baseURI: 'https://shards.invalid/archive/unit-past-exams.html' },
    // Match the page: prefer the build-local browser copy, otherwise load the full sidecar.
    fetch: async (url) => {
      const rel = decodeURIComponent(new URL(url).pathname.replace(/^\/+/, ''));
      if (browserDoc && rel === 'archive/data/question-metadata-browser-v1.json') {
        return { ok: true, status: 200, json: async () => browserDoc };
      }
      if (!/archive\/data\/question_metadata\.json$/.test(rel)) return { ok: false, status: 404 };
      const bytes = fs.readFileSync(path.join(root, SIDECAR_PATH));
      return { ok: true, status: 200, json: async () => JSON.parse(new TextDecoder('utf-8').decode(bytes)) };
    },
  };
  sandbox.window = sandbox;
  // The runtime script calls these two; they get the bundle and catalog already loaded (it also writes `health` onto its copy of the catalog).
  sandbox.Archive2Canonical = { ...canonical, loadInputBundle: async () => bundle, resolveCatalog: () => ({ ...catalog }) };
  sandbox.Archive2Core = core;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, QUESTION_META_PATH), 'utf8'), sandbox, { filename: QUESTION_META_PATH });
  vm.runInContext(fs.readFileSync(path.join(root, FOUNDATION_RUNTIME_PATH), 'utf8'), sandbox, { filename: FOUNDATION_RUNTIME_PATH });
  await sandbox.__ARCHIVE_METADATA_READY__;
  await sandbox.__META_FOUNDATION_RUNTIME_READY__;
  const sidecar = sandbox.ARCHIVE_QUESTION_METADATA;
  if (!sidecar || !Array.isArray(sidecar.records) || !sidecar.records.length) throw new Error('the metadata scripts left no sidecar records');
  return {
    metaRecords: sidecar.records,
    runtime: sandbox.ARCHIVE_META_FOUNDATION_RUNTIME,
    subUnitLabels: sandbox.ARCHIVE_SUBUNIT_LABELS,
    labels: sandbox.ARCHIVE_META_FOUNDATION_LABELS,
  };
}

// The same lookups the screen's join makes for a question-index row: file#ordinal first, then the question number. The builder only keeps
// the first, so it refuses a row the join would have found another way.
const normFile = (value) => String(value || '').replace(/\\/g, '/');
const parseNo = (value) => {
  if (typeof value === 'number') return Number.isInteger(value) && value > 0 ? value : null;
  if (typeof value === 'string') { const match = value.match(/\d+/); if (match) { const n = Number(match[0]); return Number.isInteger(n) && n > 0 ? n : null; } }
  return null;
};

// -> { common, rowOf(record) } where rowOf returns [indexTuple|null, metaObject|null] and `common` is what the screen needs once per page.
export async function unitPastExtras(root, ctx) {
  if (!fs.existsSync(path.join(root, SIDECAR_PATH))) return null; // no assembled sidecar: the screen keeps the whole-bundle path
  const { catalog } = ctx;
  const questionIndex = readQuestionIndex(root);
  const { metaRecords, runtime, subUnitLabels } = await runBrowserMetadataScripts(root, ctx);
  const recordByKey = new Map(catalog.records.map((record) => [`${record.sourceFile}#${record.sourceOrdinal}`, record]));
  const metaByKey = new Map(metaRecords.map((meta) => [`${normFile(meta.sourceArchiveFile)}#${meta.sourceOrdinal}`, meta]));
  const metaByNo = new Map();
  for (const meta of metaRecords) {
    const file = normFile(meta.sourceArchiveFile);
    if (meta.sourceQuestionNo === undefined) continue;
    const no = parseNo(meta.sourceQuestionNo);
    if (no !== null) metaByNo.set(`${file}#id:${no}`, meta);
    metaByNo.set(`${file}#id:${meta.sourceQuestionNo}`, meta);
  }
  const indexByKey = new Map();
  for (const row of questionIndex) {
    const key = `${normFile(row.sourceFile)}#${row.sourceOrdinal}`;
    if (!recordByKey.has(key)) throw new Error(`question-index.js row has no catalog record: ${key}`);
    if (indexByKey.has(key)) throw new Error(`question-index.js lists a question twice: ${key}`);
    // The whole index retains contentText. Only the transport tuple needs a compact cue.
    indexByKey.set(key, row);
    // a row the screen's join would find by question number only is not representable here (never happens today)
    if (!metaByKey.has(key)) {
      const byNo = metaByNo.get(`${normFile(row.sourceFile)}#id:${parseNo(row.id)}`) || metaByNo.get(`${normFile(row.sourceFile)}#id:${row.id}`);
      if (byNo) throw new Error(`question-index.js row is joined to its metadata by question number, not by position: ${key}`);
    }
  }
  const common = {
    schemaVersion: UNIT_PAST_SCHEMA,
    indexColumns: [...INDEX_COLUMNS],
    runtime: {
      ownedScopes: (runtime.ownedScopes || []).map((row) => pickFields(row, SCOPE_FIELDS)),
      taxonomyRows: (runtime.taxonomyRows || []).map((row) => pickFields(row, TAXONOMY_FIELDS)),
    },
    subUnitLabels,
  };
  return {
    common,
    rowOf(record) {
      const key = `${record.sourceFile}#${record.sourceOrdinal}`;
      const indexRow = indexByKey.get(key);
      const meta = metaByKey.get(key);
      let metaOut = null;
      if (meta) {
        metaOut = pickFields(meta, META_FIELDS);
        if (metaOut.questionUid === record.questionUid) metaOut.questionUid = true; // the screen puts the record's own uid back
      }
      if (!indexRow) return [null, metaOut];
      return [INDEX_COLUMNS.map(column => {
        if (column === 'unitCue') return record.sourceFile.startsWith('original/') ? null : unitCue(indexRow.contentText);
        return indexRow[column] ?? null;
      }), metaOut];
    },
  };
}
