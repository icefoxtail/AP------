'use strict';

// Offline, deterministic calculation source builder. This is not an approval registrar.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const UNITS = ['natural', 'factors', 'fractions', 'integers', 'rationals', 'expressions', 'equations'];
const ADDITIONAL_UNITS = ['m2-recurring', 'm2-powers', 'm2-polynomials', 'm2-linear-functions', 'm2-linear-solving', 'm2-semester2', 'm3-radicals', 'm3-polynomials', 'm3-quadratic-solving', 'm3-quadratic-functions', 'm3-semester2'];
const COUNTS = [5, 3, 7, 5, 5, 5, 5];
const hash = value => crypto.createHash('sha256').update(value).digest('hex');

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
      if (!new RegExp('^' + slug + '-[a-z0-9-]+$').test(skill.id) || seenIds.has(skill.id) || !skill.title || !['M1', 'M1_PREP', 'M2', 'M3'].includes(skill.grade) || typeof skill.make !== 'function' || (unitIndex >= UNITS.length && (skill.grade !== slug.slice(0, 2).toUpperCase() || !Number.isInteger(skill.count) || skill.count < 1))) throw Error('INVALID_SKILL:' + skill.id);
      seenIds.add(skill.id);
      const sourceFile = 'calculation/data/' + skill.id + '.json';
      const questions = [];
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
        const ordinal = index + 1;
        const questionUid = 'qid_v1_' + hash(sourceFile + '#' + ordinal);
        if (seenUids.has(questionUid)) throw Error('DUPLICATE_UID:' + questionUid);
        seenUids.add(questionUid);
        const sourceFingerprint = hash(JSON.stringify({ content: item.question, choices: null, answer: item.answer, solution: item.solution, image: null }));
        questions.push({ questionUid, sourceFile, sourceOrdinal: ordinal, sourceFingerprint, unitId: slug, skillId: skill.id, grade: skill.grade, practiceLevel, content: item.question, answer: item.answer, solution: item.solution, family: item.family, long: item.long,
          provenance: { generator: 'calculation-build-v1', unitSource: 'archive/calculation/units/' + slug + '.cjs', unitSourceSha256: sourceHash, index, ...(unitIndex < UNITS.length ? { levelSource: 'archive/calculation/m1-levels.cjs', levelSourceSha256 } : {}) } });
      }
      skills.push({ id: skill.id, title: skill.title, grade: skill.grade, unitId: slug, unitTitle: unit.title, sourceFile, questions });
    }
  }
  return { schemaVersion: 'calculation-source-v1', skills };
}

if (require.main === module) {
  const dest = process.argv[2];
  if (!dest) throw Error('Specify output directory path');
  const data = build();
  fs.mkdirSync(dest, { recursive: true });
  const index = [];
  for (const skill of data.skills) {
    const content = JSON.stringify({ schemaVersion: data.schemaVersion, skill }) + '\n';
    const file = skill.id + '.json';
    fs.writeFileSync(path.join(dest, file), content);
    const levels = Object.fromEntries([1, 2, 3, 4, 5].map(level => [level, skill.questions.filter(question => question.practiceLevel === level).length]));
    index.push({ id: skill.id, title: skill.title, grade: skill.grade, unitId: skill.unitId, unitTitle: skill.unitTitle, file, sha256: hash(content), count: skill.questions.length, levels });
  }
  fs.writeFileSync(path.join(dest, 'index.json'), JSON.stringify({ schemaVersion: data.schemaVersion, skills: index }) + '\n');
  console.log(`Built ${data.skills.length} skills / ${data.skills.reduce((sum, skill) => sum + skill.questions.length, 0)} questions: ${dest}`);
}
module.exports = { build };
