'use strict';

const coeff = (n, v) => n === 0 ? '' : n === 1 ? v : n === -1 ? `-${v}` : `${n}${v}`;
const poly = (a, b, c) => {
  let out = '';
  for (const [n, v] of [[a, 'x^2'], [b, 'x'], [c, '']]) {
    if (n === 0) continue;
    const term = v ? coeff(Math.abs(n), v) : String(Math.abs(n));
    out += out ? (n < 0 ? '-' : '+') + term : (n < 0 ? '-' : '') + term;
  }
  return out || '0';
};
const signed = term => String(term).startsWith('-') ? '(' + term + ')' : String(term);
const linear = (a, b) => {
  const x = a === 0 ? '' : coeff(a, 'x');
  const c = b === 0 ? '' : `${b < 0 ? '-' : x ? '+' : ''}${Math.abs(b)}`;
  return x + c || '0';
};
const plusTerm = (n, v) => n < 0 ? `+(${coeff(n, v)})` : `+${coeff(n, v)}`;
const make = (question, answer, steps, family, practiceLevel) => {
  steps = steps.filter((s, i) => i === 0 || s !== steps[i - 1]);
  return {
    question: `다음 식을 간단히 하시오. $${question}$`, answer: `$${answer}$`,
    solution: steps.map((s, i) => `$${i ? '=' : ''}${s}$`).join('<br>'),
    family, long: steps.length - 1 >= 7, practiceLevel
  };
};
const inventorySkill = (slug, title, inventory) => ({
  id: `m2-polynomials-${slug}`, title, grade: 'M2', count: inventory.length,
  make(i) { if (!Number.isInteger(i) || i < 0 || i >= inventory.length) throw new RangeError(`NO_ITEM:${slug}:${i}`); return inventory[i]; }
});

// Curated coefficient tuples keep cancellation and signed terms meaningful,
// while avoiding a Cartesian product of cosmetic coefficient substitutions.
const addInputs = [
  [[1, 2, 3], [2, 1, 1], 1], [[1, 3, 2], [2, 1, -1], 1],
  [[2, 1, 3], [1, 2, -2], 1], [[2, -1, 2], [1, 3, 1], 1],
  [[1, 2, 3], [2, 1, -1], 3], [[2, -1, 2], [1, 3, -2], 3],
  [[-1, 3, 2], [2, -2, 1], 3], [[2, 1, -3], [-1, 3, 2], 3],
  [[1, -3, 2], [-1, 2, 3], 5], [[-2, 1, 3], [2, -1, -2], 5],
  [[3, -2, 1], [-2, 3, -1], 5], [[-1, -2, 3], [2, 3, -1], 5]
];
const subtractInputs = [
  [[2, 3, 3], [1, 1, 1], 2], [[3, 2, 2], [1, 2, 1], 2],
  [[2, 1, 3], [1, 2, 2], 2], [[3, 3, 1], [2, 1, 1], 2],
  [[2, 3, 2], [1, 2, 3], 4], [[3, -2, 2], [1, 1, -2], 4],
  [[-2, 3, 1], [1, -2, 2], 4], [[3, 1, -2], [-1, 2, 1], 4]
];
const addSubtract = [];
for (const [left, right, level] of [...addInputs, ...subtractInputs]) {
  const subtract = subtractInputs.some(item => item[0] === left && item[1] === right && item[2] === level);
  const sign = subtract ? -1 : 1;
  const [a, b, c] = left; const [d, e, f] = right;
  const result = [a + sign * d, b + sign * e, c + sign * f];
  const op = subtract ? '-' : '+';
  const question = `(${poly(a, b, c)})${op}(${poly(d, e, f)})`;
  const grouped = `(${a}${op}${signed(d)})x^2+(${b}${op}${signed(e)})x+(${c}${op}${signed(f)})`;
  const answer = poly(...result);
  addSubtract.push(make(question, answer, [question, grouped, answer], subtract ? '다항식의 뺄셈' : '다항식의 덧셈', level));
}
const addSubtractKeys = new Set(addSubtract.map(item => item.question));
const tuplesByStage = {
  1: [[1, 1, 1], [1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 2, 1], [3, 1, 2], [3, 2, 1], [2, 3, 3]],
  2: [[1, 1, 1], [1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 2, 1], [3, 1, 2], [3, 2, 1], [2, 3, 3]],
  3: [[-1, 2, 3], [1, -2, 3], [2, 1, -1], [3, -1, 2], [-2, 3, 1], [1, 3, -2], [2, -3, 1], [-3, 1, 2]],
  4: [[-1, 2, 3], [1, -2, 3], [2, 1, -1], [3, -1, 2], [-2, 3, 1], [1, 3, -2], [2, -3, 1], [-3, 1, 2]],
  5: [[-1, 2, 3], [1, -2, 3], [2, 1, -1], [3, -1, 2], [-2, 3, 1], [1, 3, -2], [2, -3, 1], [-3, 1, 2]]
};
for (const level of [1, 3, 5]) {
  const pool = tuplesByStage[level];
  for (let i = 0; i < pool.length && addSubtract.filter(item => item.practiceLevel === level).length < 20; i++) {
    for (let j = i; j < pool.length && addSubtract.filter(item => item.practiceLevel === level).length < 20; j++) {
      const [a, b, c] = pool[i], [d, e, f] = pool[j];
      const result = [a + d, b + e, c + f];
      if (result.some(n => Math.abs(n) > 6)) continue;
      const question = `다음 식을 간단히 하시오. $(${poly(a, b, c)})+(${poly(d, e, f)})$`;
      if (addSubtractKeys.has(question)) continue;
      const answer = poly(...result);
      addSubtract.push(make(`(${poly(a, b, c)})+(${poly(d, e, f)})`, answer,
        [`(${poly(a, b, c)})+(${poly(d, e, f)})`, `(${a}+${signed(d)})x^2+(${b}+${signed(e)})x+(${c}+${signed(f)})`, answer], '다항식의 덧셈', level));
      addSubtractKeys.add(question);
    }
  }
}
for (const level of [2, 4]) {
  const pool = tuplesByStage[level];
  for (let i = 0; i < pool.length && addSubtract.filter(item => item.practiceLevel === level).length < 20; i++) {
    for (let j = 0; j < pool.length && addSubtract.filter(item => item.practiceLevel === level).length < 20; j++) {
      const [a, b, c] = pool[i], [d, e, f] = pool[j];
      const result = [a - d, b - e, c - f];
      if (result.every(n => n === 0) || result.some(n => Math.abs(n) > 5)) continue;
      const body = `(${poly(a, b, c)})-(${poly(d, e, f)})`;
      const question = `다음 식을 간단히 하시오. $${body}$`;
      if (addSubtractKeys.has(question)) continue;
      const answer = poly(...result);
      addSubtract.push(make(body, answer, [body, `(${a}-${signed(d)})x^2+(${b}-${signed(e)})x+(${c}-${signed(f)})`, answer], '다항식의 뺄셈', level));
      addSubtractKeys.add(question);
    }
  }
}

const monomialInputs = [
  [2, 1, 3, 0, 2, 1], [-2, 2, -1, 0, 2, 1], [3, 1, -2, 0, 2, 2], [-3, 2, 1, 0, 2, 2],
  [2, 1, 2, 3, 3, 3], [-2, 2, -1, 3, 3, 3], [3, -1, 2, -2, 3, 4], [-3, 2, -3, 1, 3, 4],
  [2, 3, -2, 1, 3, 5], [-2, -3, 1, 2, 3, 5], [3, -2, 3, -1, 3, 5], [-3, 1, -2, 3, 3, 5]
];
const monomial = monomialInputs.map(([k, a, b, c, terms, level]) => {
  const polynomial = terms === 2 ? linear(a, b) : poly(a, b, c);
  const input = `(${coeff(k, 'x')})(${polynomial})`;
  const xCoefficient = k * a, constant = k * b, xTermCoefficient = k * c;
  const answer = terms === 2
    ? `${coeff(xCoefficient, 'x^2')}${constant < 0 ? '-' : '+'}${Math.abs(constant)}x`
    : `${coeff(xCoefficient, 'x^3')}${constant < 0 ? '-' : '+'}${Math.abs(constant)}x^2${xTermCoefficient < 0 ? '-' : '+'}${Math.abs(xTermCoefficient)}x`;
  const distributed = terms === 2
    ? `(${coeff(k, 'x')})\\times ${signed(coeff(a, 'x'))}+(${coeff(k, 'x')})\\times ${signed(b)}`
    : `(${coeff(k, 'x')})\\times ${signed(coeff(a, 'x^2'))}+(${coeff(k, 'x')})\\times ${signed(coeff(b, 'x'))}+(${coeff(k, 'x')})\\times ${signed(c)}`;
  const calculated = terms === 2
    ? `${coeff(xCoefficient, 'x^2')}+(${k}\\times${signed(b)})x`
    : `${coeff(xCoefficient, 'x^3')}${plusTerm(constant, 'x^2')}+(${k}\\times${signed(c)})x`;
  return make(input, answer, [input, distributed, calculated, answer], terms === 2 ? '단항식과 이항식의 곱' : '단항식과 삼항식의 곱', level);
});
const monomialKeys = new Set(monomial.map(item => item.question));
for (const level of [1, 2, 3, 4, 5]) {
  const polys = level <= 2
    ? [[1, 2, 0, 2], [2, 1, 0, 2], [1, 3, 0, 2], [3, 1, 0, 2], [1, -2, 0, 2], [2, -1, 0, 2], [-1, 3, 0, 2], [3, -2, 0, 2]]
    : [[1, 2, -1, 3], [2, -1, 3, 3], [-1, 3, 2, 3], [3, 1, -2, 3], [2, 3, -1, 3], [-2, 1, 3, 3], [3, -2, 1, 3], [-3, 2, -1, 3]];
  const ks = level === 1 ? [2, 3, 4] : level === 2 ? [-2, -3, -4] : level === 3 ? [2, 3] : level === 4 ? [-2, -3] : [2, -2, 3, -3];
  for (const k of ks) for (const [a, b, c, terms] of polys) {
    if (monomial.filter(item => item.practiceLevel === level).length >= (level <= 2 ? 24 : 12)) break;
    const polynomial = terms === 2 ? linear(a, b) : poly(a, b, c);
    const input = `(${coeff(k, 'x')})(${polynomial})`;
    const xCoefficient = k * a, constant = k * b, xTermCoefficient = k * c;
    const answer = terms === 2
      ? `${coeff(xCoefficient, 'x^2')}${constant < 0 ? '-' : '+'}${Math.abs(constant)}x`
      : `${coeff(xCoefficient, 'x^3')}${constant < 0 ? '-' : '+'}${Math.abs(constant)}x^2${xTermCoefficient < 0 ? '-' : '+'}${Math.abs(xTermCoefficient)}x`;
    const distributed = terms === 2
      ? `(${coeff(k, 'x')})\\times ${signed(coeff(a, 'x'))}+(${coeff(k, 'x')})\\times ${signed(b)}`
      : `(${coeff(k, 'x')})\\times ${signed(coeff(a, 'x^2'))}+(${coeff(k, 'x')})\\times ${signed(coeff(b, 'x'))}+(${coeff(k, 'x')})\\times ${signed(c)}`;
    const products = terms === 2
      ? `${coeff(xCoefficient, 'x^2')}${plusTerm(constant, 'x')}`
      : `${coeff(xCoefficient, 'x^3')}${plusTerm(constant, 'x^2')}${plusTerm(xTermCoefficient, 'x')}`;
    const item = make(input, answer, [input, distributed, products, answer], terms === 2 ? '단항식과 이항식의 곱' : '단항식과 삼항식의 곱', level);
    if (monomialKeys.has(item.question)) continue;
    monomial.push(item); monomialKeys.add(item.question);
  }
}

// Stage one needs one distribution. Later stages add a second factor,
// mixed signs and then cancellation of just one type of term.
const distribute = [], distributeKeys = new Set();
for (const level of [1, 2, 3, 4, 5]) {
  const inventory = [];
  const positive = [1, 2, 3];
  const signedValues = [-3, -2, -1, 1, 2, 3];
  for (const p of [2, 3]) for (const q of level === 1 ? [1] : [2, 3])
    for (const a of level >= 4 ? signedValues : positive) for (const b of positive)
      for (const c of level >= 4 ? [-2, -1] : positive) for (const d of level === 3 ? [-2, -1] : positive) {
        if (a === c && b === d) continue;
        const v = p * a - q * c, w = p * b - q * d;
        if ((v === 0 && w === 0) || (level === 5 && v !== 0 && w !== 0)) continue;
        const first = linear(a, b), second = linear(c, d);
        const body = `${p}(${first})-${q === 1 ? '' : q}(${second})`;
        const left = linear(p * a, p * b), right = linear(q * c, q * d);
        const distributed = `${left}-(${right})`;
        const applied = `${left}${q * c < 0 ? '+' : '-'}${coeff(Math.abs(q * c), 'x')}${q * d < 0 ? '+' : '-'}${Math.abs(q * d)}`;
        const grouped = `(${p * a}-${signed(q * c)})x+(${p * b}-${signed(q * d)})`;
        const answer = linear(v, w);
        const family = v === 0 ? '문자항 소거' : w === 0 ? '상수항 소거' : '두 일차식에 분배 후 동류항 정리';
        const score = Math.max(Math.abs(v), Math.abs(w), Math.abs(p * a), Math.abs(q * c), Math.abs(p * b), Math.abs(q * d));
        inventory.push({body, answer, steps: [body, distributed, applied, grouped, answer], score, family});
      }
  inventory.sort((a, b) => a.score - b.score);
  let kept = 0;
  for (const {body, answer, steps, family} of inventory) {
    if (distributeKeys.has(body)) continue;
    distributeKeys.add(body);
    distribute.push(make(body, answer, steps, family, level));
    if (++kept === (level <= 2 ? 24 : 12)) break;
  }
}

module.exports = { unitId: 'm2-polynomials', title: '다항식의 계산', skills: [
  inventorySkill('add-subtract', '다항식의 덧셈과 뺄셈', addSubtract),
  inventorySkill('monomial', '단항식과 다항식의 곱셈', monomial),
  inventorySkill('distribute-sum', '분배법칙을 이용한 다항식 정리', distribute)
] };
