(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CalculationFormulaPrompt = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const activeSkillIds = new Set([
    'natural-addition', 'natural-subtraction', 'natural-multiplication', 'natural-division', 'natural-mixed',
    'fractions-add', 'fractions-subtract', 'fractions-multiply', 'fractions-divide', 'fractions-mixed',
    'integers-addition', 'integers-subtraction', 'integers-multiplication', 'integers-division', 'integers-mixed',
    'rationals-add', 'rationals-subtract', 'rationals-multiply', 'rationals-divide', 'rationals-mixed',
    'expressions-substitution', 'expressions-like-terms', 'expressions-parentheses', 'expressions-multiply-divide', 'expressions-fraction-coefficients',
    'equations-one-side', 'equations-both-sides', 'equations-brackets', 'equations-fraction', 'equations-decimal',
    'm2-recurring-to-fraction', 'm2-recurring-to-decimal',
    'm2-powers-product', 'm2-powers-quotient', 'm2-powers-monomial-product', 'm2-powers-monomial-quotient',
    'm2-polynomials-add-subtract', 'm2-polynomials-monomial', 'm2-polynomials-distribute-sum',
    'm2-linear-functions-evaluate', 'm2-linear-functions-two-points',
    'm2-linear-solving-inequalities', 'm2-linear-solving-substitution', 'm2-linear-solving-elimination',
    'm3-radicals-square-value', 'm3-radicals-simplify', 'm3-radicals-to-single-root', 'm3-radicals-add-subtract', 'm3-radicals-multiply-divide',
    'm3-polynomials-expand', 'm3-polynomials-formula', 'm3-polynomials-common-factor', 'm3-polynomials-factor-quadratic',
    'm3-quadratic-solving-factor', 'm3-quadratic-solving-square-root', 'm3-quadratic-solving-formula',
    'm3-quadratic-functions-value', 'm3-quadratic-functions-standard-form'
  ]);
  const isMiddleDrill = skillId => /^m[23]-drill-/.test(skillId || '');
  function promptOf(question) {
    return typeof question?.content === 'string' ? question.content :
      typeof question?.question === 'string' ? question.question : '';
  }
  function mathTokens(prompt) {
    return Array.from(prompt.matchAll(/\$([^$]+)\$/g), match => match[1].trim()).filter(Boolean);
  }
  function mathLines(expressions) {
    return expressions.filter(Boolean).map(expression => `$${expression}$`).join('<br>');
  }
  function onlyFormula(prompt) {
    return mathLines(mathTokens(prompt));
  }
  function divisors(expression) {
    const fraction = expression.match(/^\\(?:d|t)?frac\{/);
    if (!fraction) return expression.split(/\\div\b/).slice(1).join(' ');
    let depth = 1;
    for (let i = fraction[0].length; i < expression.length; i++) {
      if (expression[i] === '{') depth++;
      if (expression[i] === '}' && --depth === 0) return expression.slice(i + 1);
    }
    return '';
  }
  function functionValue(expressions) {
    if (expressions.length < 2) return '';
    const target = `${expressions.at(-1).replace(/=\s*$/, '')}=`;
    if (expressions.length === 2) return mathLines([`${expressions[0]},\\quad ${target}`]);
    return mathLines([expressions[0], [...expressions.slice(1, -1), target].join(',\\quad ')]);
  }

  function display(question) {
    const prompt = promptOf(question);
    const skillId = question?.skillId;
    if (isMiddleDrill(skillId)) return onlyFormula(prompt);
    if (!activeSkillIds.has(skillId)) return prompt;
    const expressions = mathTokens(prompt);
    if (!expressions.length) return prompt;

    if (skillId === 'expressions-substitution') {
      return expressions.length >= 2 ? mathLines([`${expressions[0]},\\quad ${expressions[1]}=`]) : onlyFormula(prompt);
    }
    if (skillId === 'm2-linear-functions-evaluate') return functionValue(expressions);
    if (skillId === 'm3-quadratic-functions-value') {
      if (expressions.length === 2) return functionValue(expressions);
      return expressions.length >= 3
        ? mathLines([`${expressions[0]},\\quad ${expressions[1]},\\quad y=`]) : onlyFormula(prompt);
    }
    if (skillId === 'm2-linear-functions-two-points') return mathLines([expressions.slice(-2).join(',\\quad ')]);
    if (skillId === 'm3-quadratic-functions-standard-form') return mathLines(expressions.slice(-1));
    if (skillId === 'm2-powers-quotient' || skillId === 'm2-powers-monomial-quotient') {
      const divisor = divisors(expressions[0]);
      const variables = new Set((divisor.replace(/\\[a-zA-Z]+/g, ' ').match(/[a-z]/g) || []));
      return mathLines([expressions[0], ...Array.from(variables).sort().map(variable => `${variable}\\ne0`)]);
    }
    return onlyFormula(prompt);
  }

  const specificLabels = {
    'm2-recurring-to-fraction': '순환소수를 기약분수로',
    'm2-recurring-to-decimal': '분수를 순환소수로',
    'm2-linear-functions-evaluate': '함숫값 또는 입력값 구하기',
    'm2-linear-functions-two-points': '두 점을 지나는 직선의 식',
    'm2-linear-solving-inequalities': '부등식 풀기',
    'm2-linear-solving-substitution': '대입법',
    'm2-linear-solving-elimination': '가감법',
    'm3-radicals-square-value': '제곱근의 값 구하기',
    'm3-radicals-simplify': '근호 밖으로 꺼내기',
    'm3-radicals-to-single-root': '근호 안으로 넣기',
    'm3-polynomials-expand': '전개',
    'm3-polynomials-formula': '전개',
    'm3-polynomials-common-factor': '인수분해',
    'm3-polynomials-factor-quadratic': '인수분해',
    'm3-quadratic-solving-factor': '인수분해로 풀기',
    'm3-quadratic-solving-square-root': '제곱근으로 풀기',
    'm3-quadratic-solving-formula': '근의 공식으로 풀기',
    'm3-quadratic-functions-value': '함숫값 구하기',
    'expressions-substitution': '대입하여 값 구하기',
    'm3-quadratic-functions-standard-form': '표준형 y=a(x-p)²+q로 바꾸기'
  };
  const taskLabels = Object.freeze(Object.fromEntries(Array.from(activeSkillIds, id => [
    id, specificLabels[id] ?? (id.startsWith('equations-') ? '방정식 풀기'
      : /^(?:expressions-|m2-(?:powers|polynomials)-|m3-radicals-)/.test(id) ? '식 정리'
      : '계산')
  ])));
  function taskLabel(question) {
    if (isMiddleDrill(question?.skillId)) return promptOf(question).split('\n', 1)[0];
    return taskLabels[question?.skillId];
  }
  return Object.freeze({ display, taskLabel, taskLabels, isMiddleDrill, activeSkillIds: Object.freeze(Array.from(activeSkillIds)) });
});
