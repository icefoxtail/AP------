'use strict';

const formatHalf = twice => {
  if (!Number.isInteger(twice)) throw Error('INVALID_HALF_INTEGER');
  if (twice % 2 === 0) return String(twice / 2);
  return `${twice < 0 ? '-' : ''}\\dfrac{${Math.abs(twice)}}{2}`;
};
const signed = value => value < 0 ? `(${formatHalf(value)})` : formatHalf(value);
const add = value => value === 0 ? '' : value < 0 ? String(value) : `+${value}`;
const par = value => value < 0 ? `(${value})` : String(value);
const term = (coefficient, variable) => coefficient === 1 ? variable : `${coefficient}${variable}`;
const L = values => values.map(value => `$${value}$`).join('<br>');
function item(question, answer, steps, family, level) {
  steps = steps.filter((step, index) => index === 0 || step !== steps[index - 1]);
  return { question: `다음 문제를 푸시오.<br>$${question}$`, answer: `$${answer}$`, solution: L(steps), family, long: steps.length >= 7, practiceLevel: level };
}
function withinSmallNumbers(values) {
  const numbers = String(values.join(' ')).match(/-?\d+/g) || [];
  return numbers.every(value => Math.abs(Number(value)) <= 30);
}

function inequalityDraft(level, a, b) {
  const t = b - 5;
  let question, answer, steps;
  if (level === 1) {
    question = `x+${b}>${a + b}`; answer = `x>${a}`;
    steps = [question, `x+${b}-${b}>${a + b}-${b}`, answer];
  } else if (level === 2) {
    question = `${a}x+${b}>${a * t + b}`; answer = `x>${t}`;
    steps = [question, `${a}x+${b}-${b}>${a * t + b}-${b}`, `${a}x>${a * t}`, `\\dfrac{${a}x}{${a}}>\\dfrac{${a * t}}{${a}}`, answer];
  } else if (level === 3) {
    question = `-${a}x+${b}>${-a * t + b}`; answer = `x<${t}`;
    steps = [question, `-${a}x+${b}-${b}>${-a * t + b}-${b}`, `-${a}x>${-a * t}`, `\\dfrac{-${a}x}{-${a}}<\\dfrac{${-a * t}}{-${a}}`, answer];
  } else if (level === 4) {
    question = `${a}(x+${b})>${a * (t + b)}`; answer = `x>${t}`;
    steps = [question, `${a}x+${a * b}>${a * (t + b)}`, `${a}x+${a * b}-${a * b}>${a * (t + b)}-${a * b}`, `${a}x>${a * t}`, `\\dfrac{${a}x}{${a}}>\\dfrac{${a * t}}{${a}}`, answer];
  } else {
    question = `-${a}(x+${b})>${-a * (t + b)}`; answer = `x<${t}`;
    steps = [question, `-${a}x-${a * b}>${-a * (t + b)}`, `-${a}x-${a * b}+${a * b}>${-a * (t + b)}+${a * b}`, `-${a}x>${-a * t}`, `\\dfrac{-${a}x}{-${a}}<\\dfrac{${-a * t}}{-${a}}`, answer];
  }
  if ((a + b) % 2) {
    question = question.replace(/>/g, '\\ge ' ).replace(/</g, '\\le ');
    answer = answer.replace(/>/g, '\\ge ').replace(/</g, '\\le ');
    steps = steps.map(step => step.replace(/>/g, '\\ge ').replace(/</g, '\\le '));
  }
  return { question, answer, steps, family: '부등식의 성질', level };
}
function inequalityCases() {
  const cases = [];
  for (let level = 1; level <= 5; level++) for (let a = 2; a <= 10; a++) for (let b = 1; b <= 10; b++) {
    const row = inequalityDraft(level, a, b);
    if (withinSmallNumbers([row.question, row.answer, ...row.steps])) cases.push({ level, a, b });
  }
  return cases;
}

function pairCases() {
  const pairs = [];
  for (let x2 = -8; x2 <= 8; x2++) for (let y2 = -8; y2 <= 8; y2++) {
    if (x2 || y2) pairs.push({ x2, y2 });
  }
  return pairs;
}
const coordinateCases = pairCases();
function substitutionCoefficients(level) {
  if (level === 1) return { p: 1, k: 0 };
  if (level === 2) return { p: 1, k: 1 };
  if (level === 3) return { p: 1, k: 2 };
  if (level === 4) return { p: 2, k: 1 };
  return { p: 2, k: 3 };
}
function substitutionDraft({ level, x2, y2 }) {
  const { p, k } = substitutionCoefficients(level);
  const c2 = p * x2 - k * y2;
  const d2 = p * x2 + y2;
  if (c2 % 2 || d2 % 2) return null;
  const c = c2 / 2, d = d2 / 2, x = formatHalf(x2), y = formatHalf(y2);
  let first, steps;
  if (level === 1) {
    first = `x=${x}`;
    steps = [
      `\\begin{cases}${first}\\\\x+y=${d}\\end{cases}`,
      `${x}+y=${d}`,
      `${x}+y-${signed(x2)}=${d}-${signed(x2)}`,
      `y=${y}`,
      `x=${x}`
    ];
  } else {
    first = `${p === 1 ? '' : p}x=${k === 1 ? '' : k}y${add(c)}`;
    const ky = k + 1;
    const value2 = ky * y2;
    const px2 = k * y2 + 2 * c;
    if (value2 % 2) return null;
    const subY = k === 1 ? y : (y.startsWith('-') ? `${k}\\times (${y})` : `${k}\\times ${y}`);
    steps = [
      `\\begin{cases}${first}\\\\${p === 1 ? '' : p}x+y=${d}\\end{cases}`,
      `${k === 1 ? '' : k}y${add(c)}+y=${d}`,
      `${ky}y${add(c)}=${d}`,
      `${ky}y${add(c)}${add(-c)}=${d}${add(-c)}`,
      `${ky}y=${d - c}`,
      `\\dfrac{${ky}y}{${ky}}=\\dfrac{${d - c}}{${ky}}`,
      `y=${y}`,
      `${p === 1 ? '' : p}x=${subY}${add(c)}`,
      `${term(p, 'x')}=${formatHalf(px2)}`
    ];
    if (p === 1) steps.push(`x=${x}`);
    else steps.push(`\\dfrac{${p}x}{${p}}=\\dfrac{${formatHalf(px2)}}{${p}}`, `x=${x}`);
  }
  const answer = `x=${x},\\quad y=${y}`;
  return { question: steps[0], answer, steps, family: '대입하여 한 미지수 소거', level };
}
function substitutionCases() {
  const cases = [];
  for (let level = 1; level <= 5; level++) for (const pair of coordinateCases) {
    const row = substitutionDraft({ level, ...pair });
    if (row && withinSmallNumbers([row.question, row.answer, ...row.steps])) cases.push({ level, ...pair });
  }
  return cases;
}

function eliminationCoefficients(level) {
  if (level === 1) return { p: 1, q: 1, r: 1, s: 1 };
  if (level === 2) return { p: 2, q: 1, r: 1, s: 1 };
  if (level === 3) return { p: 3, q: 2, r: 1, s: 1 };
  if (level === 4) return { p: 2, q: 1, r: 2, s: 3 };
  return { p: 3, q: 2, r: 2, s: 3 };
}
function eliminationDraft({ level, x2, y2 }) {
  const { p, q, r, s } = eliminationCoefficients(level);
  const c2 = p * x2 + r * y2;
  const d2 = q * x2 - s * y2;
  if (c2 % 2 || d2 % 2) return null;
  const c = c2 / 2, d = d2 / 2, x = formatHalf(x2), y = formatHalf(y2);
  const e1 = `${term(p, 'x')}+${term(r, 'y')}=${c}`;
  const e2 = `${term(q, 'x')}-${term(s, 'y')}=${d}`;
  const steps = [`\\begin{cases}${e1}\\\\${e2}\\end{cases}`];
  if (level >= 4) {
    steps.push(`3(${term(p, 'x')}+2y)=3\\times${c}`, `${3 * p}x+6y=${3 * c}`,
      `2(${term(q, 'x')}-3y)=2\\times${par(d)}`, `${2 * q}x-6y=${2 * d}`);
  }
  const coefficient = level < 4 ? p + q : 3 * p + 2 * q;
  const combined = level < 4 ? c + d : 3 * c + 2 * d;
  if (level < 4) steps.push(`(${term(p, 'x')}+${term(r, 'y')})+(${term(q, 'x')}-${term(s, 'y')})=${c}+${par(d)}`,
    `${term(p, 'x')}+${term(q, 'x')}+${term(r, 'y')}-${term(s, 'y')}=${c}+${par(d)}`,
    `${term(p, 'x')}+${term(q, 'x')}+0=${combined}`);
  else steps.push(`(${3 * p}x+6y)+(${2 * q}x-6y)=${3 * c}+${par(2 * d)}`,
    `${3 * p}x+${2 * q}x+6y-6y=${3 * c}+${par(2 * d)}`,
    `${3 * p}x+${2 * q}x+0=${combined}`);
  steps.push(`${coefficient}x=${combined}`, `\\dfrac{${coefficient}x}{${coefficient}}=\\dfrac{${combined}}{${coefficient}}`, `x=${x}`,
    `${term(p, 'x')}+${term(r, 'y')}=${c}`, `${formatHalf(p * x2)}+${term(r, 'y')}=${c}`,
    `${formatHalf(p * x2)}+${term(r, 'y')}-${signed(p * x2)}=${c}-${signed(p * x2)}`,
    `${term(r, 'y')}=${formatHalf(r * y2)}`);
  if (r !== 1) steps.push(`\\dfrac{${r}y}{${r}}=\\dfrac{${formatHalf(r * y2)}}{${r}}`);
  steps.push(`y=${y}`);
  return { question: steps[0], answer: `x=${x},\\quad y=${y}`, steps, family: '계수를 맞추어 가감', level };
}
function eliminationCases() {
  const cases = [];
  for (let level = 1; level <= 5; level++) for (const pair of coordinateCases) {
    const row = eliminationDraft({ level, ...pair });
    if (row && withinSmallNumbers([row.question, row.answer, ...row.steps])) cases.push({ level, ...pair });
  }
  return cases;
}

function makeSkill(slug, title, cases, draft) {
  return {
    id: `m2-linear-solving-${slug}`, title, grade: 'M2', count: cases.length,
    make(index) {
      if (!Number.isInteger(index) || index < 0 || index >= cases.length) throw RangeError('index out of range');
      const row = draft(cases[index]);
      if (!row) throw Error('INVALID_LINEAR_CASE');
      return item(row.question, row.answer, row.steps, row.family, row.level);
    }
  };
}

const inequalities = inequalityCases();
const substitutions = substitutionCases();
const eliminations = eliminationCases();
module.exports = {
  unitId: 'm2-linear-solving', title: '일차부등식과 연립방정식', skills: [
    makeSkill('inequalities', '일차부등식', inequalities, row => inequalityDraft(row.level, row.a, row.b)),
    makeSkill('substitution', '연립방정식 대입법', substitutions, substitutionDraft),
    makeSkill('elimination', '연립방정식 가감법', eliminations, eliminationDraft)
  ]
};
