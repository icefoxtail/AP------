'use strict';

// Offline, deterministic calculation source builder. This is not an approval registrar.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { retiredSkillIds } = require('../../apmath/worker-backup/worker/helpers/calculation-retired-skills.cjs');
const retiredSkillIdSet = new Set(retiredSkillIds);
const UNITS = ['natural', 'fractions', 'integers', 'rationals', 'expressions', 'equations'];
const ADDITIONAL_UNITS = ['m2-recurring', 'm2-powers', 'm2-polynomials', 'm2-linear-functions', 'm2-linear-solving', 'm3-radicals', 'm3-polynomials', 'm3-quadratic-solving', 'm3-quadratic-functions'];
const COUNTS = [5, 5, 5, 5, 5, 5];
const hash = value => crypto.createHash('sha256').update(value).digest('hex');
const uidFor = (file, ordinal) => 'qid_v1_' + hash(file + '#' + ordinal);
const editionKey = q => q.sourceFingerprint + ':' + q.practiceLevel;
function promptKey(skillId, question) {
  if (skillId === 'm3-quadratic-functions-value' && question.practiceLevel === 1)
    return question.content.replace(/\b[fghk](?=\()/g, 'F');
  if (!/^(?:expressions-|m2-(?:powers|polynomials)-|m3-(?:polynomials|quadratic-solving)-)/.test(skillId))
    return question.content;
  const variables = new Map();
  return question.content.replace(/\$[^$]+\$/g, span => span.replace(/\\[a-zA-Z]+|[a-z]/g, token => {
    if (token.startsWith('\\')) return token;
    if (!variables.has(token)) variables.set(token, String.fromCharCode(97 + variables.size));
    return variables.get(token);
  }));
}

// Keep more repetitions in first-year arithmetic. Within each stage, rotate
// through the solution families and response forms, starting with smaller
// numbers. This keeps the released pool finite and within its reviewed stock.
function curate(questions, grade) {
  const limit = grade === 'M1' || grade === 'M1_PREP' ? 128 : 64;
  const selected = new Set();
  for (const level of [1,2,3,4,5]) {
    const atLevel = questions.filter(question => question.practiceLevel === level);
    if (atLevel.length <= limit) {
      for (const question of atLevel) selected.add(question);
      continue;
    }
    const ordered = atLevel.map(question => {
      const math = [...question.content.matchAll(/\$([^$]+)\$/g)].map(match => match[1]).join(' ');
      const numbers = [...(math + ' ' + question.answer).matchAll(/\d+/g)].map(match => Number(match[0]));
      return { question, magnitude: Math.max(0, ...numbers) };
    }).sort((a, b) => a.magnitude - b.magnitude || a.question.sourceOrdinal - b.question.sourceOrdinal);

    const groups = new Map();
    for (const { question } of ordered) {
      const answerForm = question.answer.replace(/\d+/g, n => n === '0' ? '0' : '#');
      const key = JSON.stringify([question.family, answerForm]);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(question);
    }
    let kept = 0;
    for (let index = 0; kept < limit; index++) {
      for (const group of groups.values()) {
        if (index >= group.length) continue;
        selected.add(group[index]);
        if (++kept === limit) break;
      }
    }
  }
  return questions.filter(question => selected.has(question));
}

function build() {
  const skills = [], seenIds = new Set(), seenQuestions = new Set(), seenUids = new Set();
  const levelSourcePath = path.join(__dirname, 'm1-levels.cjs');
  const levelSourceSha256 = hash(fs.readFileSync(levelSourcePath));
  for (const [unitIndex, slug] of [...UNITS, ...ADDITIONAL_UNITS].entries()) {
    const unitPath = path.join(__dirname, 'units', slug + '.cjs');
    const unit = require(unitPath);
    if (unit.unitId !== slug || typeof unit.title !== 'string' || !Array.isArray(unit.skills) || !unit.skills.length || (unitIndex < UNITS.length && unit.skills.length !== COUNTS[unitIndex])) throw Error('INVALID_UNIT:' + slug);
    const sourceHash = hash(fs.readFileSync(unitPath));
    for (const skill of unit.skills) {
      if (retiredSkillIdSet.has(skill.id)) throw Error('RETIRED_SKILL_ACTIVE_GENERATOR:' + skill.id);
      if (!new RegExp('^' + slug + '-[a-z0-9-]+$').test(skill.id) || seenIds.has(skill.id) || !skill.title || !['M1', 'M1_PREP', 'M2', 'M3'].includes(skill.grade) || typeof skill.make !== 'function' || (unitIndex >= UNITS.length && (skill.grade !== slug.slice(0, 2).toUpperCase() || !Number.isInteger(skill.count) || skill.count < 1))) throw Error('INVALID_SKILL:' + skill.id);
      seenIds.add(skill.id);
      const sourceFile = 'calculation/data/' + skill.id + '.json';
      const questions = [];
      const exerciseKeys = new Set();
      const count = skill.count ?? 400;
      for (let index = 0; index < count; index++) {
        const item = skill.make(index);
        if (!item || ['question', 'answer', 'solution', 'family'].some(key => typeof item[key] !== 'string' || !item[key].trim()) || typeof item.long !== 'boolean') throw Error('INVALID_ITEM:' + skill.id + ':' + index);
        const again = skill.make(index);
        if (JSON.stringify(item) !== JSON.stringify(again)) throw Error('NONDETERMINISTIC:' + skill.id + ':' + index);
        const practiceLevel = unitIndex < UNITS.length ? require('./m1-levels.cjs').levelFor(skill.id, index, item) : item.practiceLevel;
        if (!Number.isInteger(practiceLevel) || practiceLevel < 1 || practiceLevel > 5) throw Error('INVALID_PRACTICE_LEVEL:' + skill.id + ':' + index);
        if (seenQuestions.has(item.question)) throw Error('DUPLICATE_QUESTION:' + skill.id + ':' + index);
        seenQuestions.add(item.question);
        const exercise = promptKey(skill.id,{content:item.question,practiceLevel});
        if (exerciseKeys.has(exercise)) continue;
        exerciseKeys.add(exercise);
        const ordinal = index + 1;
        const questionUid = uidFor(sourceFile, ordinal);
        if (seenUids.has(questionUid)) throw Error('DUPLICATE_UID:' + questionUid);
        seenUids.add(questionUid);
        const sourceFingerprint = hash(JSON.stringify({ content: item.question, choices: null, answer: item.answer, solution: item.solution, image: null }));
        questions.push({ questionUid, sourceFile, sourceOrdinal: ordinal, sourceFingerprint, unitId: slug, skillId: skill.id, grade: skill.grade, practiceLevel, content: item.question, answer: item.answer, solution: item.solution, family: item.family, long: item.long,
          provenance: { generator: 'calculation-build-v1', unitSource: 'archive/calculation/units/' + slug + '.cjs', unitSourceSha256: sourceHash, index, ...(unitIndex < UNITS.length ? { levelSource: 'archive/calculation/m1-levels.cjs', levelSourceSha256 } : {}) } });
      }
      if (!questions.length) throw Error('EMPTY_CALCULATION_SKILL:' + skill.id);
      skills.push({ id: skill.id, title: skill.title, grade: skill.grade, unitId: slug, unitTitle: unit.title, sourceFile, questions: curate(questions, skill.grade) });
    }
  }
  return { schemaVersion: 'calculation-source-v1', skills };
}

// A published UID belongs to one exercise. New editions take unused ordinals,
// and a student's saved review rounds can still load the editions they used.
function reconcile(skill, previous = [], retired = []) {
  const old = [...previous, ...retired];
  const byEdition = new Map(), byOrdinal = new Set();
  let highWater = 0;
  for (const q of old) {
    if (!Number.isSafeInteger(q.sourceOrdinal) || q.sourceOrdinal < 1 ||
        byOrdinal.has(q.sourceOrdinal) || q.sourceFile !== skill.sourceFile ||
        q.skillId !== skill.id || q.grade !== skill.grade ||
        q.questionUid !== uidFor(skill.sourceFile, q.sourceOrdinal)) throw Error('INVALID_PREVIOUS_UID:' + skill.id);
    byOrdinal.add(q.sourceOrdinal);
    highWater = Math.max(highWater, q.sourceOrdinal);
    if (!byEdition.has(editionKey(q))) byEdition.set(editionKey(q), q);
  }
  const questions = skill.questions.map(q => {
    const match = byEdition.get(editionKey(q));
    const sourceOrdinal = match?.sourceOrdinal ?? ++highWater;
    return { ...q, questionUid: uidFor(skill.sourceFile, sourceOrdinal), sourceOrdinal };
  });
  const active = new Set(questions.map(q => q.questionUid));
  const historical = old.filter(q => !active.has(q.questionUid)).sort((a, b) => a.sourceOrdinal - b.sourceOrdinal);
  const currentByPrompt = new Map(questions.map(q => [promptKey(skill.id, q), q.questionUid]));
  const equivalentUids = Object.fromEntries(historical.filter(q => currentByPrompt.has(promptKey(skill.id, q)))
    .map(q => [q.questionUid, currentByPrompt.get(promptKey(skill.id, q))]));
  return { questions, historical, equivalentUids };
}

function readVerified(dir, file, digest) {
  const bytes = fs.readFileSync(path.join(dir, file));
  if (hash(bytes) !== digest) throw Error('PREVIOUS_CALCULATION_DIGEST:' + file);
  return JSON.parse(bytes);
}

function publish(dest, data = build(), previousDir = dest) {
  if (!Array.isArray(data.skills) || data.skills.some(skill => retiredSkillIdSet.has(skill.id)))
    throw Error('RETIRED_SKILL_ACTIVE_GENERATOR');
  const indexPath = path.join(previousDir, 'index.json');
  const previousIndex = fs.existsSync(indexPath) ? JSON.parse(fs.readFileSync(indexPath, 'utf8')) : { skills: [] };
  if (!Array.isArray(previousIndex.skills) || (previousIndex.retiredSkills !== undefined && !Array.isArray(previousIndex.retiredSkills)) || ((previousIndex.skills.length || previousIndex.retiredSkills?.length) && previousIndex.schemaVersion !== data.schemaVersion))
    throw Error('INVALID_PREVIOUS_CALCULATION_INDEX');
  const previousRows = new Map(previousIndex.skills.map(row => [row.id, row]));
  const previousRetiredRows = new Map((previousIndex.retiredSkills || []).map(row => [row.id, row]));
  if (previousRetiredRows.size !== (previousIndex.retiredSkills || []).length ||
      (previousIndex.retiredSkills || []).some(row => !retiredSkillIdSet.has(row.id))) throw Error('INVALID_PREVIOUS_RETIRED_CALCULATION_INDEX');
  const outputs = new Map();
  const index = [];
  for (const generated of data.skills) {
    const skill = { ...generated };
    const file = skill.id + '.json';
    const historyFile = 'history/' + file;
    const prev = previousRows.get(skill.id);
    if (prev) {
      if (prev.file !== file) throw Error('INVALID_PREVIOUS_CALCULATION_FILE:' + file);
      const previous = readVerified(previousDir, file, prev.sha256).skill;
      let historical = [];
      if (previous.history) {
        if (previous.history.file !== historyFile) throw Error('INVALID_CALCULATION_HISTORY_FILE:' + file);
        historical = readVerified(previousDir, historyFile, previous.history.sha256).questions;
      }
      const next = reconcile(skill, previous.questions, historical);
      skill.questions = next.questions;
      if (next.historical.length) {
        const history = JSON.stringify({ schemaVersion: data.schemaVersion, skillId: skill.id, questions: next.historical }) + '\n';
        outputs.set(historyFile, history);
        skill.history = { file: historyFile, sha256: hash(history) };
      }
      if (Object.keys(next.equivalentUids).length) skill.equivalentUids = next.equivalentUids;
    }
    const content = JSON.stringify({ schemaVersion: data.schemaVersion, skill }) + '\n';
    outputs.set(file, content);
    const levels = Object.fromEntries([1, 2, 3, 4, 5].map(level => [level, skill.questions.filter(question => question.practiceLevel === level).length]));
    index.push({ id: skill.id, title: skill.title, grade: skill.grade, unitId: skill.unitId, unitTitle: skill.unitTitle, file, sha256: hash(content), count: skill.questions.length, levels });
  }
  const retiredIndex = [];
  for (const skillId of retiredSkillIds) {
    const previousRow = previousRows.get(skillId);
    const retiredRow = previousRetiredRows.get(skillId);
    if (previousRow && retiredRow) throw Error('DUPLICATE_RETIRED_CALCULATION_INDEX:' + skillId);
    const row = previousRow || retiredRow;
    if (!row) continue;
    const file = skillId + '.json';
    const historyFile = 'history/' + file;
    if (row.file !== file) throw Error('INVALID_PREVIOUS_CALCULATION_FILE:' + file);
    const previous = readVerified(previousDir, row.file, row.sha256);
    const priorSkill = previous.skill;
    if (previous.schemaVersion !== data.schemaVersion || priorSkill?.id !== skillId || !Array.isArray(priorSkill.questions)) throw Error('INVALID_PREVIOUS_RETIRED_CALCULATION:' + skillId);
    let historical = [];
    if (priorSkill.history) {
      if (priorSkill.history.file !== historyFile) throw Error('INVALID_CALCULATION_HISTORY_FILE:' + file);
      const history = readVerified(previousDir, historyFile, priorSkill.history.sha256);
      if (history.schemaVersion !== data.schemaVersion || history.skillId !== skillId || !Array.isArray(history.questions)) throw Error('INVALID_CALCULATION_HISTORY:' + file);
      historical = history.questions;
    }
    const archive = reconcile({ id:skillId, sourceFile:priorSkill.sourceFile, grade:priorSkill.grade, questions:[] }, priorSkill.questions, historical);
    const historyContent = JSON.stringify({ schemaVersion:data.schemaVersion, skillId, questions:archive.historical }) + '\n';
    outputs.set(historyFile, historyContent);
    const retiredSkill = { ...priorSkill, retired:true, questions:[], history:{ file:historyFile, sha256:hash(historyContent) } };
    delete retiredSkill.equivalentUids;
    const content = JSON.stringify({ schemaVersion:data.schemaVersion, skill:retiredSkill }) + '\n';
    outputs.set(file, content);
    retiredIndex.push({ id:skillId, file, sha256:hash(content) });
  }
  outputs.set('index.json', JSON.stringify({ schemaVersion: data.schemaVersion, skills: index, retiredSkills:retiredIndex }) + '\n');
  for (const [file, content] of outputs) {
    const output = path.join(dest, file);
    fs.mkdirSync(path.dirname(output), { recursive: true });
    if (!fs.existsSync(output) || hash(fs.readFileSync(output)) !== hash(content)) fs.writeFileSync(output, content);
  }
  console.log(`Built ${data.skills.length} skills / ${data.skills.reduce((sum, skill) => sum + skill.questions.length, 0)} questions: ${dest}`);
}

if (require.main === module) {
  const dest = process.argv[2];
  if (!dest) throw Error('Specify output directory path');
  publish(dest, build(), process.argv[3] || dest);
}
module.exports = { build, publish, reconcile };
