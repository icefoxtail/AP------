(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CalculationFormulaPrompt = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const activeSkillIds = new Set([
    'natural-addition', 'natural-subtraction', 'natural-multiplication', 'natural-division', 'natural-mixed',
    'factors-prime', 'factors-gcd', 'factors-lcm',
    'fractions-reduce', 'fractions-common', 'fractions-add', 'fractions-subtract', 'fractions-multiply', 'fractions-divide', 'fractions-mixed',
    'integers-addition', 'integers-subtraction', 'integers-multiplication', 'integers-division', 'integers-mixed',
    'rationals-add', 'rationals-subtract', 'rationals-multiply', 'rationals-divide', 'rationals-mixed',
    'expressions-substitution', 'expressions-like-terms', 'expressions-parentheses', 'expressions-multiply-divide', 'expressions-fraction-coefficients',
    'equations-one-side', 'equations-both-sides', 'equations-brackets', 'equations-fraction', 'equations-decimal',
    'm2-recurring-to-fraction', 'm2-recurring-to-decimal',
    'm2-powers-product', 'm2-powers-quotient', 'm2-powers-monomial-product', 'm2-powers-monomial-quotient',
    'm2-polynomials-add-subtract', 'm2-polynomials-monomial', 'm2-polynomials-distribute-sum',
    'm2-linear-functions-evaluate', 'm2-linear-functions-slope-intercept', 'm2-linear-functions-two-points',
    'm2-linear-solving-inequalities', 'm2-linear-solving-substitution', 'm2-linear-solving-elimination',
    'm3-radicals-simplify', 'm3-radicals-add-subtract', 'm3-radicals-multiply-divide',
    'm3-polynomials-expand', 'm3-polynomials-formula', 'm3-polynomials-common-factor', 'm3-polynomials-factor-quadratic',
    'm3-quadratic-solving-factor', 'm3-quadratic-solving-square-root', 'm3-quadratic-solving-formula',
    'm3-quadratic-functions-value', 'm3-quadratic-functions-standard-form'
  ]);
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
  function fractionParts(expression) {
    const match = expression.match(/\\(?:d|t)?frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/);
    return match ? [match[1], match[2]] : null;
  }
  function functionValue(expressions) {
    if (expressions.length < 2) return '';
    return mathLines([`${expressions[0]},\\quad ${expressions[1]}=\\square`]);
  }

  function display(question) {
    const prompt = promptOf(question);
    const skillId = question?.skillId;
    if (!activeSkillIds.has(skillId)) return prompt;
    const expressions = mathTokens(prompt);
    if (!expressions.length) return prompt;

    if (skillId === 'factors-prime') return mathLines([`${expressions[0]}=\\square\\times\\cdots\\times\\square`]);
    if (skillId === 'factors-gcd') return expressions.length >= 2 ? mathLines([`\\gcd(${expressions[0]},${expressions[1]})=\\square`]) : onlyFormula(prompt);
    if (skillId === 'factors-lcm') return expressions.length >= 2 ? mathLines([`\\operatorname{lcm}(${expressions[0]},${expressions[1]})=\\square`]) : onlyFormula(prompt);
    if (skillId === 'fractions-reduce') return mathLines([expressions[0]]);
    if (skillId === 'fractions-common') {
      const left = fractionParts(expressions[0]), right = fractionParts(expressions[1] || '');
      if (!left || !right) return onlyFormula(prompt);
      return mathLines([`${expressions[0]}=\\dfrac{\\square}{d},\\quad ${expressions[1]}=\\dfrac{\\square}{d}`]);
    }
    if (skillId === 'expressions-substitution') {
      return expressions.length >= 2 ? mathLines([`${expressions[0]},\\quad ${expressions[1]}=\\square`]) : onlyFormula(prompt);
    }
    if (skillId === 'm2-recurring-to-fraction' || skillId === 'm2-recurring-to-decimal') {
      const target = skillId === 'm2-recurring-to-fraction' ? '\\dfrac{\\square}{\\square}' : '\\square.\\ldots';
      return mathLines([`${expressions[0]}\\longrightarrow ${target}`]);
    }
    if (skillId === 'm2-linear-functions-evaluate') return functionValue(expressions);
    if (skillId === 'm3-quadratic-functions-value') {
      return expressions.length >= 3
        ? mathLines([`${expressions[0]},\\quad ${expressions[1]},\\quad y=\\square`])
        : onlyFormula(prompt);
    }
    if (skillId === 'm2-linear-functions-slope-intercept') {
      return mathLines([`${expressions[0]},\\quad y=ax+b,\\quad (a,b)=\\square`]);
    }
    if (skillId === 'm2-linear-functions-two-points') {
      const points = expressions.slice(-2).map(expression => expression.match(/^\((-?\d+),(-?\d+)\)$/));
      if (points.length === 2 && points.every(Boolean)) {
        return mathLines([
          `f(${points[0][1]})=${points[0][2]},\\quad f(${points[1][1]})=${points[1][2]}`,
          'f(x)=\\square x+\\square'
        ]);
      }
      return onlyFormula(prompt);
    }
    if (skillId === 'm3-polynomials-common-factor' || skillId === 'm3-polynomials-factor-quadratic') {
      return mathLines([`${expressions[0]}=(\\square)\\cdot(\\square)`]);
    }
    if (skillId === 'm3-quadratic-functions-standard-form') {
      return mathLines([expressions[expressions.length - 1], 'y=a(x-p)^2+q']);
    }
    if (skillId === 'm2-powers-quotient' || skillId === 'm2-powers-monomial-quotient') {
      const variables = new Set((expressions.join(' ').replace(/\\[a-zA-Z]+/g, ' ').match(/[a-z]/g) || []));
      return mathLines([expressions[0], ...Array.from(variables).sort().map(variable => `${variable}\\ne0`)]);
    }
    return onlyFormula(prompt);
  }

  return Object.freeze({ display, activeSkillIds: Object.freeze(Array.from(activeSkillIds)) });
});
