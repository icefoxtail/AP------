'use strict';

const retiredSkillIds = Object.freeze([
  'm2-semester2-similarity',
  'm2-semester2-pythagorean',
  'm3-semester2-trig-length',
  'm3-semester2-inscribed-angle',
  'm2-semester2-probability',
  'm3-semester2-variance',
  'm3-semester2-standard-deviation',
  'm3-quadratic-functions-vertex-axis'
]);
const retiredSkillIdSet = new Set(retiredSkillIds);

function hasRetiredCalculationQuestions(payload) {
  if (payload?.meta?.sourceKind !== 'calculation-practice-v1' || !Array.isArray(payload.questions)) return false;
  return payload.questions.some(question => retiredSkillIdSet.has(question?.skillId));
}

module.exports = { retiredSkillIds, hasRetiredCalculationQuestions };
