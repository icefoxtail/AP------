'use strict';

// Reproducible original practice; operands are signed fractions and terminating decimals.
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const frac = (n, d) => `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
const par = x => `\\left(${x}\\right)`;
const reduced = (n, d) => {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  n /= g; d /= g;
  return d === 1 ? String(n) : frac(n, d);
};
const lines = xs => xs.map(x => `$${x}$`).join('<br>');
const decimal = (n) => `${n < 0 ? '-' : ''}${Math.floor(Math.abs(n) / 10)}.${Math.abs(n) % 10}`;
function scaleLines(n, d, target) {
  const k = target / d;
  if (k === 1) return [];
  const sign = n < 0 ? '-' : '', a = Math.abs(n);
  const expanded = `${sign}\\frac{${a}\\times${k}}{${d}\\times${k}}`;
  const numerator = `${sign}\\frac{${a * k}}{${d}\\times${k}}`;
  return [`${frac(n, d)}=${expanded}`, `${expanded}=${numerator}`, `${numerator}=${frac(n * k, target)}`];
}
function reductionLines(n, d) {
  if (n === 0) return [`${frac(0, d)}=0`];
  const g = gcd(n, d), final = reduced(n, d);
  if (g === 1) return frac(n, d) === final ? [] : [`${frac(n, d)}=${final}`];
  const sign = n < 0 ? '-' : '', a = Math.abs(n);
  const divided = `${sign}\\frac{${a}\\div${g}}{${d}\\div${g}}`;
  const numerator = `${sign}\\frac{${a / g}}{${d}\\div${g}}`;
  return [`${frac(n, d)}=${divided}`, `${divided}=${numerator}`, `${numerator}=${final}`];
}

function operands(index) {
  if (!Number.isInteger(index) || index < 0 || index >= 400) throw new RangeError('index must be 0..399');
  const a = index % 20 + 1;
  const b = Math.floor(index / 20) + 1;
  const n = ((index + Math.floor(index / 7)) % 2 ? 1 : -1) * a;
  const m = ((Math.floor(index / 2) + Math.floor(index / 11)) % 2 ? -1 : 1) * b;
  const d = 3 + index % 7;
  return { n, d, m, a, b };
}

function build(index, operation) {
  const { n, d, m } = operands(index);
  const x = par(frac(n, d));
  const dec = par(decimal(m));
  const y = par(frac(m, 10));
  const first = `${dec}=${y}`;
  let expression, work, num, den, family;
  if (operation === 'add' || operation === 'subtract') {
    const subtraction = operation === 'subtract';
    const op = subtraction ? '-' : '+';
    const eff = subtraction ? -m : m;
    const lcm = d * 10 / gcd(d, 10);
    const left = n * (lcm / d), right = eff * (lcm / 10);
    num = left + right; den = lcm;
    expression = `${x}${op}${dec}`;
    work = [first, `${expression}=${x}${op}${y}`];
    if (subtraction) work.push(`${x}-${y}=${x}+${par(frac(eff, 10))}`);
    work.push(...scaleLines(n, d, lcm), ...scaleLines(eff, 10, lcm));
    work.push(`${x}+${par(frac(eff, 10))}=${par(frac(left, lcm))}+${par(frac(right, lcm))}`);
    work.push(`${par(frac(left, lcm))}+${par(frac(right, lcm))}=\\frac{${left}+(${right})}{${lcm}}`);
    work.push(`\\frac{${left}+(${right})}{${lcm}}=${frac(num, den)}`);
    work.push(...reductionLines(num, den));
    family = subtraction ? '이종 분모와 부호의 뺄셈' : '이종 분모와 부호의 덧셈';
  } else if (operation === 'multiply' || operation === 'divide') {
    const division = operation === 'divide';
    const op = division ? '\\div' : '\\times';
    const factorN = division ? (m < 0 ? -10 : 10) : m;
    const factorD = division ? Math.abs(m) : 10;
    const factor = par(frac(factorN, factorD));
    num = n * factorN; den = d * factorD;
    expression = `${x}${op}${dec}`;
    work = [first, `${expression}=${x}${op}${y}`];
    if (division) work.push(`${x}\\div${y}=${x}\\times${factor}`);
    work.push(`${x}\\times${factor}=\\frac{${n}\\times(${factorN})}{${d}\\times${factorD}}`);
    work.push(`\\frac{${n}\\times(${factorN})}{${d}\\times${factorD}}=\\frac{${num}}{${d}\\times${factorD}}`);
    work.push(`\\frac{${num}}{${d}\\times${factorD}}=${frac(num, den)}`);
    work.push(...reductionLines(num, den));
    family = division ? '소수의 역수를 이용한 나눗셈' : '부호가 있는 수의 곱셈';
  } else {
    // Multiplication takes priority over addition.
    const k = index % 2 ? -2 : 2;
    const p = m * k;
    const lcm = d * 10 / gcd(d, 10);
    const left = n * (lcm / d), right = p * (lcm / 10);
    num = left + right; den = lcm;
    expression = `${x}+${dec}\\times${par(String(k))}`;
    work = [first, `${dec}\\times${par(String(k))}=${y}\\times${par(String(k))}`,
      `${y}\\times${par(String(k))}=\\frac{${m}\\times(${k})}{10}`,
      `\\frac{${m}\\times(${k})}{10}=${frac(p, 10)}`,
      `${expression}=${x}+${par(frac(p, 10))}`,
      ...scaleLines(n, d, lcm), ...scaleLines(p, 10, lcm),
      `${x}+${par(frac(p, 10))}=${par(frac(left, lcm))}+${par(frac(right, lcm))}`,
      `${par(frac(left, lcm))}+${par(frac(right, lcm))}=\\frac{${left}+(${right})}{${lcm}}`,
      `\\frac{${left}+(${right})}{${lcm}}=${frac(num, den)}`,
    ];
    work.push(...reductionLines(num, den));
    family = '곱셈을 먼저 하는 혼합계산';
  }
  return { question: `다음을 계산하시오. $${expression}$`, answer: `$${reduced(num, den)}$`, solution: lines(work), family, long: work.length >= 7 };
}

const specs = [
  ['add', '부호가 있는 분수·소수의 덧셈'],
  ['subtract', '부호가 있는 분수·소수의 뺄셈'],
  ['multiply', '부호가 있는 분수·소수의 곱셈'],
  ['divide', '부호가 있는 분수·소수의 나눗셈'],
  ['mixed', '부호가 있는 분수·소수의 혼합계산'],
];
module.exports = { unitId: 'rationals', title: '정수와 유리수의 계산', skills: specs.map(([slug, title]) => ({ id: `rationals-${slug}`, title, grade: 'M1', make(index) { return build(index, slug); } })) };
