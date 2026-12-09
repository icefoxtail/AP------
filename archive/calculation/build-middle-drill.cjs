'use strict';

const formula = require('./calculation-formula-prompt.js');
const units = [
  require('./units/m2-drill-numbers.cjs'), require('./units/m2-drill-expressions.cjs'),
  ...require('./units/m2-drill-solving.cjs'), ...require('./units/m2-drill-functions.cjs'),
  ...require('./units/m3-drill-radicals.cjs'), ...require('./units/m3-drill-polynomials.cjs'),
  ...require('./units/m3-drill-quadratics.cjs')
];
const reuseLimit = 8;
const initialAdvancedReuseLimit = 20;
const advancedReuseLimit = 24;

function printKey(question) {
  const terms = [...formula.display(question).matchAll(/\$([^$]+)\$/g)].map(match => match[1]);
  const display = terms.join(',\\quad ')
    .replace(/\\(?:left|right)\b/g, '')
    .replace(/\\(?:t|d)frac\b/g, '\\frac')
    .replace(/\+?\\frac\{-(\d+)\}\{/g, '-\\frac{$1}{')
    .replace(/\\div\s*-(\\frac\{\d+\}\{\d+\})/g, '\\div (-$1)')
    .replace(/\\overline\{(\d+)\}/g, (_, cycle) =>
      cycle.length === 1 ? `\\dot{${cycle}}` : `\\dot{${cycle[0]}}${cycle.slice(1, -1)}\\dot{${cycle.at(-1)}}`)
    .replace(/\^\{(\d)\}/g, '^$1');
  if (question.skillId === 'm3-quadratic-functions-standard-form' ||
      question.skillId === 'm3-drill-quadratic-formulas-complete-square-form')
    return display.replace(/\+\s*0\s*$/, '').replace(/\s+/g, '');
  if (question.skillId === 'm2-powers-product' ||
      question.skillId === 'm2-drill-expressions-same-base-product') {
    const pair = display.trim().match(/^([a-z])(?:\^(?:\{(\d+)\}|(\d)))?\s*\\times\s*\1(?:\^(?:\{(\d+)\}|(\d)))?$/);
    if (pair) {
      const [, , firstBraced, firstDigit, secondBraced, secondDigit] = pair;
      const exponents = [Number(firstBraced || firstDigit || 1),Number(secondBraced || secondDigit || 1)];
      const [low,high] = exponents.sort((a,b)=>a-b);
      return `a^${low}\\times a^${high}`;
    }
  }
  if (/^m3-(?:quadratic-functions-value$|drill-quadratic-values-)/.test(question.skillId))
    return display.replace(/\b[fghk](?=\()/g, 'F').replace(/\s+/g, '');
  // Published algebra editions already treat consistent variable renaming as the
  // same exercise. Tokenize before dropping control-word separator spaces.
  if (!/^(?:m2-(?:powers|polynomials|drill-expressions)-|m3-(?:polynomials|quadratic-solving|drill-expansion|drill-factoring|drill-equations)-)/.test(question.skillId))
    return display.replace(/\s+/g, '');
  const variables = new Map();
  return display
    .replace(/\\[A-Za-z]+|[a-z]/g, token => {
      if (token.startsWith('\\')) return token;
      if (!variables.has(token)) variables.set(token, String.fromCharCode(97 + variables.size));
      return variables.get(token);
    }).replace(/\s+/g, '');
}

function middleDrillSkills(legacySkills, hash, uidFor, normalizeFractionSigns, readFile) {
  const sharedFile = 'archive/calculation/units/middle-drill-format.cjs';
  const sharedHash = hash(readFile(sharedFile));
  const legacyById = new Map(legacySkills.map(s => [s.id,s]));
  const seen = new Map();
  return units.flatMap(unit => unit.stages.map(stage => {
    const id = unit.unitId + '-' + stage.id;
    const sourceFile = 'calculation/data/' + id + '.json';
    const sourceNames = {
      'm2-drill-recurring':'m2-drill-numbers', 'm2-drill-inequalities':'m2-drill-solving',
      'm2-drill-systems':'m2-drill-solving', 'm2-drill-function-values':'m2-drill-functions',
      'm2-drill-function-formulas':'m2-drill-functions', 'm2-drill-function-equations':'m2-drill-functions',
      'm3-drill-real-numbers':'m3-drill-radicals', 'm3-drill-radical-operations':'m3-drill-radicals',
      'm3-drill-expansion':'m3-drill-polynomials', 'm3-drill-factoring':'m3-drill-polynomials',
      'm3-drill-equations':'m3-drill-quadratics', 'm3-drill-quadratic-values':'m3-drill-quadratics',
      'm3-drill-quadratic-formulas':'m3-drill-quadratics'
    };
    const unitSource = 'archive/calculation/units/' + (sourceNames[unit.unitId] || unit.unitId) + '.cjs';
    const unitSourceSha256 = hash(readFile(unitSource));
    const rows = stage.make();
    if (JSON.stringify(rows) !== JSON.stringify(stage.make())) throw Error('NONDETERMINISTIC:' + id);

    const questions = [];
    const include = (item, provenance, ordinal) => {
      const solution = normalizeFractionSigns(item.solution);
      const content = item.question;
      const question = {
        questionUid: uidFor(sourceFile, ordinal), sourceFile, sourceOrdinal: ordinal,
        sourceFingerprint: hash(JSON.stringify({content, choices:null, answer:item.answer, solution, image:null})),
        unitId: unit.unitId, skillId: id, grade: unit.grade, practiceLevel: item.practiceLevel,
        content, answer: item.answer, solution, family: item.family, long: item.long,
        provenance: { generator:'calculation-build-v1', ...provenance, sharedSource:sharedFile, sharedSourceSha256:sharedHash }
      };
      const key = unit.grade + ':' + printKey(question);
      if (seen.has(key)) return false;
      seen.set(key,id);
      questions.push(question);
      return true;
    };
    rows.forEach((item,index) => include(item,{unitSource,unitSourceSha256,index},index+1));
    if (stage.reuse) {
      const source = legacyById.get(stage.reuse.id);
      if (!source) throw Error('UNKNOWN_DRILL_REUSE:' + stage.reuse.id);
      const advancedLevels = new Set(stage.reuse.advancedLevels || []);
      const reusedAtLevel = new Map();
      const advancedAdditions = [];
      let reused = 0;
      const addOriginal = (original, practiceLevel, usedAtLevel) => {
        const item = {
          question: stage.title + '\n' + formula.display(original), practiceLevel,
          answer:original.answer, solution:original.solution, family:original.family, long:original.long
        };
        if (include(item, { ...original.provenance, originalSourceFingerprint:original.sourceFingerprint }, rows.length + reused + 1)) {
          reused++;
          reusedAtLevel.set(practiceLevel,usedAtLevel+1);
        }
      };
      for (const original of source.questions) {
        const advanced = advancedLevels.has(original.practiceLevel);
        if (!advanced && !stage.reuse.accepts?.(original)) continue;
        const practiceLevel = advanced ? original.practiceLevel : rows[0].practiceLevel;
        const usedAtLevel = reusedAtLevel.get(practiceLevel) || 0;
        if (advanced && usedAtLevel >= initialAdvancedReuseLimit) advancedAdditions.push(original);
        else if (advanced || usedAtLevel < reuseLimit) addOriginal(original,practiceLevel,usedAtLevel);
      }
      // Append expanded reserves after the first advanced stock so its ordinals stay stable.
      for (const original of advancedAdditions) {
        const level = original.practiceLevel;
        const usedAtLevel = reusedAtLevel.get(level);
        if (usedAtLevel < advancedReuseLimit) addOriginal(original,level,usedAtLevel);
      }
      for (const level of advancedLevels) {
        if ((reusedAtLevel.get(level) || 0) < advancedReuseLimit)
          throw Error('INSUFFICIENT_ADVANCED_DRILL_REVIEW_STOCK:' + id + ':' + level);
      }
    }
    if (questions.length < 18) throw Error('INSUFFICIENT_DRILL_REVIEW_STOCK:' + id + ':' + questions.length);
    return {id,title:stage.title,grade:unit.grade,unitId:unit.unitId,unitTitle:unit.title,sourceFile,questions};
  }));
}

// Match released editions after publication assigns their stable ordinals.
function linkMiddleDrillPrompts(skills, historicalBySkill) {
  const staged = new Map(), legacy = new Map();
  for (const skill of skills.filter(s => s.grade==='M2'||s.grade==='M3')) {
    const current = skill.worksheetSelection===false ? legacy : staged;
    const inactive = historicalBySkill.get(skill.id) || [];
    const active = new Set(skill.questions.map(question => question.questionUid));
    for (const question of [...skill.questions,...inactive]) {
      const key = question.grade + ':' + printKey(question);
      if (!current.has(key)) current.set(key, []);
      current.get(key).push({skill, question, selectable:active.has(question.questionUid)});
    }
  }
  for (const [key, stagedRows] of staged) {
    const old = legacy.get(key);
    if (!old) continue;
    for (const [source, target] of [[old,stagedRows],[stagedRows,old]]) {
      for (const {question:from} of source) {
        for (const {skill,question:to,selectable} of target) {
          if (!selectable) continue;
          (skill.crossSkillEquivalentUids ??= {})[from.questionUid] ??= [];
          const aliases = skill.crossSkillEquivalentUids[from.questionUid];
          if (!aliases.includes(to.questionUid)) aliases.push(to.questionUid);
        }
      }
    }
  }
}

module.exports = { middleDrillSkills, linkMiddleDrillPrompts, printKey };
