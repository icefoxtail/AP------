'use strict';

const signed = n => n === 0 ? '' : n < 0 ? String(n) : '+' + n;
const linear = b => (b < 0 ? '-' : '+') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x';
const half = n => n % 2 === 0 ? signed(n / 2) : `${n < 0 ? '-' : '+'}\\dfrac{${Math.abs(n)}}{2}`;
const leading = n => `${n < 0 ? '-' : ''}\\dfrac{1}{2}`;

function make([sign, b, c]) {
  const center = sign * b;
  const kSquared = center ** 2;
  const given = `y=${leading(sign)}x^{2}${linear(b)}${signed(c)}`;
  const inside = `x^{2}${linear(2 * center)}`;
  const square = `(x${signed(center)})^{2}`;
  const factor = leading(sign);
  const head = factor + square;
  const adjusted = -sign * kSquared;
  const constant = 2 * c + adjusted;
  const answer = `y=${head}${half(constant)}`;
  const cSq = center < 0 ? `(${center})^{2}` : `${center}^{2}`;
  const steps = [
    given,
    `=${factor}\\left\\{${inside}\\right\\}${signed(c)}`,
    `=${factor}\\left\\{${inside}+${cSq}-${cSq}\\right\\}${signed(c)}`,
    `=${factor}\\left\\{${inside}+${kSquared}-${kSquared}\\right\\}${signed(c)}`,
    `=${factor}\\left\\{${square}-${kSquared}\\right\\}${signed(c)}`,
    `=${head}${half(adjusted)}${signed(c)}`
  ];
  if (adjusted % 2 !== 0) {
    steps.push(`=${head}${adjusted < 0 ? '-' : '+'}\\frac{${Math.abs(adjusted)}}{2}${c < 0 ? '-' : '+'}\\frac{${Math.abs(c)}\\times2}{2}`);
    steps.push(`=${head}+\\frac{${adjusted}${signed(2 * c)}}{2}`);
  }
  steps.push(`=${head}${half(constant)}`);
  return {
    question: `다음 이차함수를 $y=a(x-p)^{2}+q$ 꼴로 나타내시오. $${given}$`,
    answer: `$${answer}$`,
    solution: steps.filter((step,i) => step !== steps[i - 1]).map(step => `$${step}$`).join('<br>'),
    family: adjusted % 2 ? '분수 계수와 분수 상수항' : '분수 계수와 정수 상수항',
    long: true, practiceLevel: 5
  };
}

// Small expanded classroom forms. The constant is kept small independently of the shift.
const rows = [[1,-1,-2],[-1,1,2],[1,1,4],[-1,-1,-3],[1,2,1],[-1,-2,3],
  [-1,2,-3],[1,-2,-2],[-1,3,-4],[1,-3,5],[1,3,2],[-1,-3,-2],
  [1,4,5],[-1,4,-4],[1,-4,4],[-1,-4,-5]];
module.exports = { 'm3-quadratic-functions-standard-form': rows.map(make) };
