import { archiveDataFetcher } from './archive-data-fetch.js';
import { sha256hex } from './admin-db.js';

const SCHEMA = 'calculation-source-v1';
const HEX = /^[a-f0-9]{64}$/;
const SKILL = /^[a-z0-9]+(?:-[a-z0-9]+)+$/;
const FIELDS = ['questionUid', 'sourceFile', 'sourceOrdinal', 'sourceFingerprint', 'unitId', 'skillId', 'grade', 'practiceLevel', 'content', 'answer', 'solution', 'family', 'long', 'provenance'];
const GRADE = { M1_PREP: '중1', M1: '중1', M2: '중2', M3: '중3' };
const refuse = message => { const error = new Error(message); error.status = 409; throw error; };

// Keep the original filter shape intact: it is part of legacy request hashes.
export function calculationPracticeLevels(filters) {
  const single = Object.prototype.hasOwnProperty.call(filters || {}, 'practiceLevel');
  const multiple = Object.prototype.hasOwnProperty.call(filters || {}, 'practiceLevels');
  if (single === multiple) refuse('계산력 단계를 확인해 주세요.');
  const values = single ? [filters.practiceLevel] : filters.practiceLevels;
  if (!Array.isArray(values) || !values.length || values.some(n => !Number.isInteger(n) || n < 1 || n > 5) || new Set(values).size !== values.length)
    refuse('계산력 단계를 확인해 주세요.');
  return values;
}

async function readJson(fetcher, url, expectedHash) {
  let response, text;
  try {
    // Workers service bindings do not support redirect: 'error'. Reject manual
    // redirects explicitly so a trusted archive URL cannot redirect elsewhere.
    response = await fetcher(url, { redirect: 'manual', cache: 'no-store' });
    if ((response.status >= 300 && response.status < 400) || response.redirected || !response.ok)
      refuse('계산 자료를 읽을 수 없습니다.');
    text = await response.text();
  } catch (error) {
    if (error.status === 409) throw error;
    refuse('계산 자료를 읽을 수 없습니다.');
  }
  if (expectedHash && await sha256hex(text) !== expectedHash) refuse('계산 자료의 해시가 일치하지 않습니다.');
  try { return JSON.parse(text); } catch { refuse('계산 자료 형식이 올바르지 않습니다.'); }
}

async function validateActiveQuestions(env, questions, selectionFilters, expectedIndexVersion) {
  if (!Array.isArray(questions) || !questions.length || questions.length > 400) refuse('계산 문항을 확인할 수 없습니다.');
  if (!selectionFilters || !['중1', '중2', '중3'].includes(selectionFilters.grade) || !Array.isArray(selectionFilters.sourceFiles) || !selectionFilters.sourceFiles.length)
    refuse('계산 문항의 학년과 선택 범위를 확인할 수 없습니다.');
  const selectedLevels = new Set(calculationPracticeLevels(selectionFilters));
  if ((selectionFilters.primaryPaths && (!Array.isArray(selectionFilters.primaryPaths) || selectionFilters.primaryPaths.length)) ||
      (selectionFilters.scopeQuestionUids && (!Array.isArray(selectionFilters.scopeQuestionUids) || questions.some(q => !selectionFilters.scopeQuestionUids.includes(q?.questionUid)))) ||
      Object.keys(selectionFilters).some(k => !['grade', 'sourceFiles', 'primaryPaths', 'scopeQuestionUids', 'practiceLevel', 'practiceLevels'].includes(k)))
    refuse('계산 문항의 선택 범위를 확인할 수 없습니다.');
  const base = String(env.ARCHIVE_PUBLIC_BASE_URL || 'https://icefoxtail.github.io/AP------/archive').replace(/\/+$/, '') + '/';
  const fetcher = archiveDataFetcher(env);
  const index = await readJson(fetcher, new URL('calculation/data/index.json', base).href, expectedIndexVersion);
  if (index?.schemaVersion !== SCHEMA || !Array.isArray(index.skills)) refuse('계산 자료 목록이 올바르지 않습니다.');
  const entries = new Map();
  for (const item of index.skills) {
    if (!item || !SKILL.test(item.id || '') || item.file !== item.id + '.json' || !HEX.test(item.sha256 || '') || entries.has(item.id) || !GRADE[item.grade] || !Number.isInteger(item.count) || item.count < 1 || !item.levels || [1,2,3,4,5].some(n => !Number.isInteger(item.levels[n]) || item.levels[n] < 0) || [1,2,3,4,5].reduce((sum,n) => sum + item.levels[n],0) !== item.count)
      refuse('계산 자료 목록이 올바르지 않습니다.');
    entries.set(item.id, item);
  }
  const selected = new Set(selectionFilters.sourceFiles);
  const needed = new Set();
  const seen = new Set();
  for (const q of questions) {
    if (!q || !SKILL.test(q.skillId || '') || !entries.has(q.skillId) || q.sourceFile !== `calculation/data/${q.skillId}.json` || !selected.has(q.sourceFile) || seen.has(q.questionUid))
      refuse('계산 문항의 출처 또는 선택 범위가 올바르지 않습니다.');
    seen.add(q.questionUid); needed.add(q.skillId);
  }
  const compareFields = expectedIndexVersion ? FIELDS : FIELDS.filter(key => key !== 'provenance');
  const shards = new Map();
  await Promise.all([...needed].map(async id => {
    const entry = entries.get(id);
    const shard = await readJson(fetcher, new URL(`calculation/data/${entry.file}`, base).href, entry.sha256);
    const skill = shard?.skill;
    if (shard?.schemaVersion !== SCHEMA || !skill || ['id', 'title', 'grade', 'unitId', 'unitTitle'].some(k => skill[k] !== entry[k]) || skill.sourceFile !== `calculation/data/${id}.json` || !Array.isArray(skill.questions) || skill.questions.length !== entry.count || skill.questions.some(q => q.skillId !== id || q.grade !== entry.grade || !Number.isInteger(q.practiceLevel) || q.practiceLevel < 1 || q.practiceLevel > 5) || [1,2,3,4,5].some(n => skill.questions.filter(q => q.practiceLevel === n).length !== entry.levels[n]))
      refuse('계산 자료의 문항 묶음이 올바르지 않습니다.');
    // Ordinals are assigned at publication and survive removal from the active pool.
    const activeByOrdinal = new Map();
    for (const question of skill.questions) {
      const ordinal = question.sourceOrdinal;
      if (!Number.isSafeInteger(ordinal) || ordinal < 1 || activeByOrdinal.has(ordinal))
        refuse('계산 자료의 문항 번호가 올바르지 않습니다.');
      activeByOrdinal.set(ordinal, question);
    }
    shards.set(id, activeByOrdinal);
  }));
  for (const q of questions) {
    const entry = entries.get(q.skillId);
    if (!Number.isSafeInteger(q.sourceOrdinal) || q.sourceOrdinal < 1) refuse('계산 문항 번호가 올바르지 않습니다.');
    const canonical = shards.get(q.skillId).get(q.sourceOrdinal);
    if (Object.keys(q).some(k => !FIELDS.includes(k) && !['sourceArchiveFile', 'choices', 'image'].includes(k)) ||
        (q.sourceArchiveFile !== undefined && q.sourceArchiveFile !== q.sourceFile))
      refuse('계산 문항의 추가 출처 또는 분류가 올바르지 않습니다.');
    if (!canonical || compareFields.some(k => JSON.stringify(q[k]) !== JSON.stringify(canonical[k])) || q.unitId !== entry.unitId || q.grade !== entry.grade || GRADE[q.grade] !== selectionFilters.grade || !selectedLevels.has(canonical.practiceLevel) || q.questionUid !== 'qid_v1_' + await sha256hex(`${q.sourceFile}#${q.sourceOrdinal}`))
      refuse('계산 문항과 출처가 일치하지 않습니다.');
    if ((q.choices != null) || (q.image != null)) refuse('계산 문항의 추가 내용이 올바르지 않습니다.');
    const fingerprint = await sha256hex(JSON.stringify({ content: q.content, choices: null, answer: q.answer, solution: q.solution, image: null }));
    if (q.sourceFingerprint !== fingerprint) refuse('계산 문항 내용이 일치하지 않습니다.');
  }
  const identityByUid = Object.create(null);
  const records = questions.map(q => {
    identityByUid[q.questionUid] = { status: 'VERIFIED', questionUid: q.questionUid, sourceArchiveFile: q.sourceFile, sourceOrdinal: q.sourceOrdinal };
    return { questionUid: q.questionUid, sourceGrade: GRADE[q.grade] };
  });
  return { indexVersion: expectedIndexVersion, records, canonicalAuthority: { identityByUid }, sourceGrades: [selectionFilters.grade] };
}

// Verify the deployed calculation source; this does not approve four-slot metadata.
export async function validateCalculationSources(env, questions, selectionFilters, expectedIndexVersion) {
  if (!HEX.test(String(expectedIndexVersion || ''))) refuse('계산 자료 버전이 올바르지 않습니다.');
  return validateActiveQuestions(env, questions, selectionFilters, expectedIndexVersion);
}

// A frozen snapshot may outlive its public catalog. Check current membership
// before delivering it to a new recipient, including when copied from history.
export async function validateCalculationForIssue(env, paper) {
  if (paper?.meta?.sourceKind !== 'calculation-practice-v1') return;
  if (Number(paper.meta.qpp) !== 8 || !paper.questions?.length || paper.questions.length % 8)
    refuse('계산력 문제지는 한 쪽에 8문항씩 준비해 주세요.');
  const questions = paper.questions.map(({ sourceGrade, sourceIdentityEvidence, ...question }) => question);
  const filters = {
    grade: GRADE[questions[0]?.grade],
    sourceFiles: [...new Set(questions.map(q => q.sourceFile))],
    practiceLevels: [...new Set(questions.map(q => q.practiceLevel))]
  };
  try {
    await validateActiveQuestions(env, questions, filters);
  } catch (error) {
    if (error.status !== 409) throw error;
    refuse('현재 계산력 목록으로 이 문제지를 출제할 수 없습니다. 계산력에서 새 문제지를 만들어 주세요.');
  }
}
