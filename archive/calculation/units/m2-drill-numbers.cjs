'use strict';

const { stage, work, note, fraction, reduced, gcd } = require('./middle-drill-format.cjs');

function recurrence(index) {
  const first = 1 + index % 8;
  const group = Math.floor(index / 8);
  const cycle = group === 0 ? String(first) : String(first) + ((first + 2 + group) % 10);
  const prefix = index % 2 ? nonRepeatingDigit(cycle, group) : '';
  const whole = index < 16 ? 0 : 1;
  return { whole, prefix, cycle };
}
// The digit directly before the block cannot extend its last repetition backwards.
function nonRepeatingDigit(cycle, group) {
  return String((Number(cycle.at(-1)) + 1 + group) % 10);
}
function decimal({whole, prefix, cycle}) {
  const dot = digit => `\\dot{${digit}}`;
  return `${whole}.${prefix}${dot(cycle[0])}${cycle.length > 1 ? cycle.slice(1, -1) + dot(cycle.at(-1)) : ''}`;
}
function ratio(whole, prefix, cycle) {
  const base = 10 ** cycle.length - 1;
  const scale = 10 ** prefix.length;
  return [(whole * scale + Number(prefix)) * base + Number(cycle), scale * base];
}
function toFraction(index, hasPrefix) {
  const whole = index % 3, digit = String(1 + index % 8);
  const cycle = index % 2 ? digit : digit + ((Number(digit) + 3) % 10);
  const prefix = hasPrefix ? nonRepeatingDigit(cycle, Math.floor(index / 8)) : '';
  const [n, d] = ratio(whole, prefix, cycle);
  const scale = 10 ** prefix.length, shift = scale * 10 ** cycle.length;
  const first = decimal({whole, prefix, cycle});
  const aligned = decimal({whole: whole * scale + Number(prefix), prefix: '', cycle});
  const shifted = decimal({whole: whole * shift + Number(prefix) * 10 ** cycle.length + Number(cycle), prefix: '', cycle});
  const result = reduced(n, d);
  const start = [`x=${first}`, ...(hasPrefix ? [`${scale}x=${aligned}`] : []), `${shift}x=${shifted}`];
  return work(first, result, [
    ...start, `${shift}x-${hasPrefix ? scale : ''}x=${n}`, `${d}x=${n}`,
    `x=${fraction(n,d)}`, ...(fraction(n,d) === result ? [] : [`x=${result}`])
  ], `${cycle.length}자리 순환마디`);
}
function divide(index) {
  const divisors = [3, 7, 9, 11, 13, 27, 33, 37];
  const d = divisors[index % divisors.length], n = d * Math.floor(index / 8) + (index % 2 ? 2 : 1);
  const digits = [], trail = [];
  let remainder = n % d;
  while (!trail.includes(remainder)) {
    trail.push(remainder);
    digits.push(Math.floor(10 * remainder / d));
    remainder = 10 * remainder % d;
  }
  const at = trail.indexOf(remainder), prefix = digits.slice(0, at).join(''), cycle = digits.slice(at).join('');
  const whole = Math.floor(n / d), answer = decimal({whole, prefix, cycle});
  return work(fraction(n,d), answer, [
    `${fraction(n,d)}=${n}\\div${d}`,
    `${n}=${d}\\times${whole}+${trail[0]}`,
    `${trail[0]}\\times10=${d}\\times${digits[0]}+${trail[1] ?? remainder}`,
    note(`같은 나머지가 다시 나올 때부터 같은 숫자가 반복됩니다. `),
    `${n}\\div${d}=${whole}.${prefix}${cycle}${cycle}\\cdots`,
    `=${answer}`
  ], `${cycle.length}자리 순환마디`);
}

module.exports = {
  unitId: 'm2-drill-recurring', title: '중2-1 · 1. 유리수와 순환소수', grade: 'M2',
  stages: [
    stage('cycle', '순환마디를 쓰고 점을 찍어 나타내기', 1, i => {
      const parts = recurrence(i), {whole, prefix, cycle} = parts;
      const given = `${whole}.${prefix}${cycle.repeat(3)}\\cdots`;
      const marked = decimal(parts);
      return work(given, `${cycle},\\quad ${marked}`, [
        note('반복되지 않는 숫자를 건너뛰고, 처음부터 되풀이되는 가장 짧은 부분을 찾습니다.'),
        `${whole}.${prefix}\\,\\underbrace{${cycle}}\\,\\underbrace{${cycle}}\\,\\underbrace{${cycle}}\\cdots`,
        `${cycle},\\quad ${marked}`
      ], `${cycle.length}자리 순환마디`);
    }),
    stage('classify', '먼저 약분한 뒤 유한소수인지 순환소수인지 판단하기', 2, i => {
      const reducedD = [8, 6, 25, 21, 16, 14, 20, 15][i % 8];
      const multiplier = 2 + Math.floor(i / 8), n = (i % 4 === 0 ? 3 : 1) * multiplier, d = reducedD * multiplier;
      const terminal = i % 2 === 0, answer = terminal ? '\\text{유한소수}' : '\\text{순환소수}';
      const factors = ['2^{3}', '2\\times3', '5^{2}', '3\\times7', '2^{4}', '2\\times7', '2^{2}\\times5', '3\\times5'];
      return work(fraction(n,d), answer, [
        `${fraction(n,d)}=${fraction(n/multiplier,d/multiplier)}`,
        `${reducedD}=${factors[i % 8]}`,
        note(terminal ? '기약분수의 분모에 있는 소인수는 2 또는 5뿐입니다.' : '기약분수의 분모에 2와 5 이외의 소인수가 남습니다.'),
        answer
      ], terminal ? '유한' : '순환');
    }),
    stage('power-of-ten', '분모를 10의 거듭제곱으로 바꾸어 유한소수로 나타내기', 2, i => {
      const d = [4, 5, 8, 20, 25, 125][i % 6], n = 1 + 2 * Math.floor(i / 6);
      const base = 10 ** [2, 1, 3, 2, 2, 3][i % 6], scale = base / d;
      return work(fraction(n,d), String(n/d), [
        `${d}\\times${scale}=${base}`,
        `${fraction(n,d)}=\\dfrac{${n}\\times${scale}}{${d}\\times${scale}}`,
        `=${fraction(n*scale,base)}`, `=${n/d}`
      ], `분모 ${base}`);
    }),
    stage('least-multiplier', '곱한 결과가 유한소수가 되게 하는 가장 작은 자연수 n 구하기', 3, i => {
      const factors = [3, 7, 9, 11, 21, 27], factor = factors[i % 6];
      const scale = [2, 4, 5, 8][Math.floor(i / 6)], d = scale * factor;
      const prefix = [1, 2, 3, 4][Math.floor(i / 6)], n = factor % 3 ? prefix : prefix + 1;
      const divisor = gcd(n, d), simpleD = d / divisor;
      let needed = simpleD;
      while (needed % 2 === 0) needed /= 2;
      while (needed % 5 === 0) needed /= 5;
      return work(`${fraction(n,d)}\\times n`, `n=${needed}`, [
        `${fraction(n,d)}\\times n=\\dfrac{${n/divisor}\\times n}{${simpleD}}`,
        `${simpleD}=${simpleD/needed}\\times${needed}`,
        note('분모의 2와 5 이외의 인수가 모두 약분되게 하는 가장 작은 자연수를 고릅니다.'),
        `n=${needed}`
      ]);
    }),
    stage('fraction-to-decimal', '나눗셈으로 분수를 순환소수로 나타내기', 2, divide,
      { id: 'm2-recurring-to-decimal', accepts: q => q.practiceLevel <= 3 }),
    stage('pure-to-fraction', '소수 첫째 자리부터 순환하는 소수를 기약분수로 나타내기', 2,
      i => toFraction(i, false), { id: 'm2-recurring-to-fraction', accepts: q => q.practiceLevel <= 2 }),
    stage('delayed-to-fraction', '순환이 뒤에서 시작하는 소수를 기약분수로 나타내기', 3,
      i => toFraction(i, true), { id: 'm2-recurring-to-fraction', accepts: q => q.practiceLevel === 3 || q.practiceLevel === 5 }),
    stage('arithmetic', '순환소수를 분수로 바꾸어 계산하고 기약분수로 나타내기', 3, i => {
      const a = i % 6 + 2, b = Math.floor(i / 6) + 1;
      const first = decimal({whole: 0, prefix: '', cycle: String(a)});
      const last = decimal({whole: 0, prefix: '', cycle: String(b)});
      const left = fraction(a,9), right = fraction(b,9);
      const [op,n,d,operation,family] = [
        ['+',a+b,9,`\\dfrac{${a}+${b}}{9}`,'합'],
        ['-',a-b,9,`\\dfrac{${a}-${b}}{9}`,'차'],
        ['\\times ',a*b,81,`\\dfrac{${a}\\times${b}}{9\\times9}`,'곱'],
        ['\\div ',a*9,9*b,`${left}\\times${fraction(9,b)}`,'몫']
      ][i % 4];
      const answer = reduced(n,d), unreduced = fraction(n,d);
      return work(`${first}${op}${last}`, answer, [
        `${first}=${left}`, `${last}=${right}`,
        `${left}${op}${right}=${operation}`,
        `=${unreduced}`, ...(answer===unreduced ? [] : [`=${answer}`])
      ],family);
    })
  ]
};
