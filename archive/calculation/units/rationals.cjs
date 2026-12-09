'use strict';

// Reproducible original practice; operands are signed fractions and terminating decimals.
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const frac = (n, d) => `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
const par = x => x.startsWith('-') ? `\\left(${x}\\right)` : x;
const product = (a,b) => a === 1 ? String(b) : b === 1 ? String(a) : `${a}\\times${par(String(b))}`;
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
  return [`${frac(n, d)}=${frac(n * k, target)}`];
}
function reductionLines(n, d) {
  const g = gcd(n, d);
  if (g === 1) return [];
  const sign = n < 0 ? '-' : '';
  const divided = `${sign}\\frac{${Math.abs(n)}\\div${g}}{${d}\\div${g}}`;
  return [`${frac(n, d)}=${divided}`, `${divided}=${reduced(n, d)}`];
}

function operands(index, operation) {
  if (!Number.isInteger(index) || index < 0 || index >= 400) throw new RangeError('index must be 0..399');
  const pool = [];
  for (let d = 3; d <= 9; d++) for (let a = 1; a < d; a++) {
    if (gcd(a, d) !== 1) continue;
    for (const sign of [-1, 1]) for (const tenth of [1, 3, 7, 9]) for (const decimalSign of [-1, 1]) {
      const ks = operation === 'mixed' ? [-2, 2] : [undefined];
      for (const k of ks) pool.push({ n: sign * a, d, m: decimalSign * tenth, k });
    }
  }
  const rank = z => (Math.abs(z.n) * 97 + z.d * 193 + Math.abs(z.m) * 389 + (z.n < 0 ? 521 : 0) + (z.m < 0 ? 1031 : 0) + (z.k || 0) * 2053 + 65536) % 65521;
  pool.sort((x, y) => rank(x) - rank(y) || x.d - y.d || x.n - y.n || x.m - y.m || (x.k || 0) - (y.k || 0));
  return pool[index];
}

function build(index, operation) {
  const { n, d, m, k = index % 2 ? -2 : 2 } = operands(index, operation);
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
    work.push(`${x}+${par(frac(eff, 10))}=\\frac{${left}}{${lcm}}+\\frac{${right}}{${lcm}}`);
    work.push(`\\frac{${left}}{${lcm}}+\\frac{${right}}{${lcm}}=\\frac{${left}+(${right})}{${lcm}}`);
    work.push(`\\frac{${left}+(${right})}{${lcm}}=${frac(num, den)}`);
    work.push(...reductionLines(num, den));
    family = subtraction ? '이종 분모와 부호의 뺄셈' : '이종 분모와 부호의 덧셈';
  } else if (operation === 'multiply' || operation === 'divide') {
    const division = operation === 'divide';
    const op = division ? '\\div' : '\\times';
    const factorN = division ? (m < 0 ? -10 : 10) : m;
    const factorD = division ? Math.abs(m) : 10;
    const factor = par(factorD===1?String(factorN):frac(factorN, factorD));
    num = n * factorN; den = d * factorD;
    expression = `${x}${op}${dec}`;
    work = [first, `${expression}=${x}${op}${y}`];
    if (division) work.push(`${x}\\div${y}=${x}\\times${factor}`);
    const raw = `\\frac{${product(n,factorN)}}{${product(d,factorD)}}`;
    work.push(`${x}\\times${factor}=${raw}`);
    if (raw!==`\\frac{${num}}{${den}}`) work.push(`${raw}=\\frac{${num}}{${den}}`);
    work.push(...reductionLines(num, den));
    family = division ? '소수의 역수를 이용한 나눗셈' : '부호가 있는 수의 곱셈';
  } else {
    // Multiplication takes priority over addition.
    const p = m * k;
    const productGcd = gcd(p, 10), productNumerator = p / productGcd, productDenominator = 10 / productGcd;
    const lcm = d * productDenominator / gcd(d, productDenominator);
    const left = n * (lcm / d), right = productNumerator * (lcm / productDenominator);
    num = left + right; den = lcm;
    expression = `${x}+${dec}\\times${par(String(k))}`;
    const raw = `\\frac{${product(m,k)}}{10}`;
    work = [first, `${dec}\\times${par(String(k))}=${y}\\times${par(String(k))}`,
      `${y}\\times${par(String(k))}=${raw}`,
      ...(raw===`\\frac{${p}}{10}`?[]:[`${raw}=\\frac{${p}}{10}`]),
      ...reductionLines(p, 10),
      `${expression}=${x}+${par(reduced(p, 10))}`,
      ...scaleLines(n, d, lcm), ...scaleLines(productNumerator, productDenominator, lcm),
      `${x}+${par(reduced(p, 10))}=\\frac{${left}}{${lcm}}+\\frac{${right}}{${lcm}}`,
      `\\frac{${left}}{${lcm}}+\\frac{${right}}{${lcm}}=\\frac{${left}+(${right})}{${lcm}}`,
      `\\frac{${left}+(${right})}{${lcm}}=\\frac{${num}}{${den}}`,
      ...reductionLines(num, den),
    ];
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
