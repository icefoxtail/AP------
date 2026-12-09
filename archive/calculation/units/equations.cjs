'use strict';

// 중1 입문을 위해 작은 계수와 상수를 쓰는 결정적 방정식이다.
const term = n => n < 0 ? `-${Math.abs(n)}` : `+${n}`;
const par = n => n < 0 ? `(${n})` : `${n}`;
const xTerm = n => n === 1 ? 'x' : `${n}x`;
const frac = (n, d) => {
  if (n % d === 0) return `${n / d}`;
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const g = gcd(Math.abs(n), d);
  return `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n) / g}}{${d / g}}`;
};
const decimal = n => String(n / 10);
const params = index => {
  if (!Number.isInteger(index) || index < 0 || index >= 400) throw new RangeError('index must be 0..399');
  const group = Math.floor(index / 50), j = index % 50;
  const b = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5][j % 10];
  const x = [-3, -2, -1, 1, 2][Math.floor(j / 10)];
  return { group, b, x, j };
};
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const reduced = (n, d = 1) => {
  const g = gcd(n, d), p = n / g, q = d / g;
  return q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\dfrac{${Math.abs(p)}}{${q}}`;
};
const roots = [-4, -3, -2, -1, 0, 1, 2, 3, 4, 1 / 2, -1 / 2, 1 / 3, -1 / 3, 2 / 3, -2 / 3];
function rootAt(index, allowHalf = true) {
  let root = roots[Math.floor(index / 4) % roots.length];
  if (!allowHalf && !Number.isInteger(root)) root = roots[(Math.floor(index / 4) + 5) % 9];
  return root;
}
const out = (eq, answer, family, steps) => ({
  question: `다음 방정식을 푸시오.<br>$${eq}$`, answer: `$x=${answer}$`, family,
  solution: steps.map(step => `$${step}$`).join('<br>'), long: steps.length >= 7
});
const skill = (slug, title, make) => ({ id: `equations-${slug}`, title, grade: 'M1', make });

module.exports = {
  unitId: 'equations', title: '일차방정식의 풀이', skills: [
    skill('one-side', '한쪽에 미지수', index => {
      const rootIndex = Math.floor(index / 4) % 10, group = Math.floor(index / 40);
      const fractions = [
        [[-3, 2], [1, 2]], [[-5, 3], [2, 3]], [[-2, 3], [3, 2]],
        [[-4, 3], [5, 2]], [[-1, 2], [4, 3]], [[3, 4], [-5, 4]],
        [[-3, 5], [4, 5]], [[2, 5], [-4, 5]], [[5, 4], [-7, 4]],
        [[1, 3], [-5, 2]]
      ];
      const [xn, xd] = rootIndex < 8 ? [-4 + rootIndex, 1] : fractions[group][rootIndex - 8];
      const a = xd === 1 ? 2 + 2 * (index % 4) : xd * (1 + index % 4);
      const b = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5][group], ax = a * xn / xd, c = ax + b, eq = `${a}x${term(b)}=${c}`;
      return out(eq, reduced(xn, xd), 'ax+b=c', [
        eq,
        `${a}x${term(b)}-${par(b)}=${c}-${par(b)}`,
        `${a}x=${ax}`,
        `\\dfrac{${a}x}{${a}}=\\dfrac{${ax}}{${a}}`,
        `x=${reduced(ax, a)}`
      ]);
    }),
    skill('both-sides', '양쪽에 미지수', index => {
      const x = [-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8][index % 16], b = [-5,-2,1,4,7][Math.floor(index / 16) % 5];
      const delta = 2 + Math.floor(index / 80) % 5, c = 1 + Math.floor(index / 80) % 3, a = c + delta, d = b + delta * x;
      const zeroSafeTerm = n => n === 0 ? '' : term(n);
      const eq = `${xTerm(a)}${term(b)}=${xTerm(c)}${zeroSafeTerm(d)}`;
      return out(eq, x, 'ax+b=cx+d', [
        eq,
        `${xTerm(a)}${term(b)}-${xTerm(c)}=${xTerm(c)}${zeroSafeTerm(d)}-${xTerm(c)}`,
        `${delta}x${term(b)}=${d}`,
        `${delta}x${term(b)}-${par(b)}=${d}-${par(b)}`,
        `${delta}x=${delta * x}`,
        `\\dfrac{${delta}x}{${delta}}=\\dfrac{${delta * x}}{${delta}}`,
        `x=${x}`
      ]);
    }),
    skill('brackets', '괄호', index => {
      const x = [-5,-4,-3,-2,-1,1,2,3,4,5][index % 10], b = [-5,-4,-3,-2,-1,1,2,3,4,5][Math.floor(index / 10) % 10], a = 2 + Math.floor(index / 100);
      const c = a * (x + b), ab = a * b, eq = `${a}(x${term(b)})=${c}`;
      return out(eq, x, 'a(x+b)=c', [
        eq,
        `${a}\\times x+${a}\\times${par(b)}=${c}`,
        `${a}x+${a}\\times${par(b)}=${c}`,
        `${a}x${term(ab)}=${c}`,
        `${a}x${term(ab)}-${par(ab)}=${c}-${par(ab)}`,
        `${a}x=${a * x}`,
        `\\dfrac{${a}x}{${a}}=\\dfrac{${a * x}}{${a}}`,
        `x=${x}`
      ]);
    }),
    skill('fraction', '분수계수', index => {
      const d = 2 + Math.floor(index / 100), k = [-5,-4,-3,-2,-1,1,2,3,4,5][index % 10], x = d * k;
      const b = [-5,-4,-3,-2,-1,1,2,3,4,5][Math.floor(index / 10) % 10], c = k + b;
      const eq = `\\dfrac{1}{${d}}x${term(b)}=${c}`;
      return out(eq, x, 'x/d+b=c', [
        eq,
        `${d}\\left(\\dfrac{1}{${d}}x${term(b)}\\right)=${d}\\times${par(c)}`,
        `${d}\\times\\dfrac{1}{${d}}x+${d}\\times${par(b)}=${d}\\times${par(c)}`,
        `x+${d}\\times${par(b)}=${d}\\times${par(c)}`,
        `x${term(d * b)}=${d}\\times${par(c)}`,
        `x${term(d * b)}=${d * c}`,
        `x${term(d * b)}-${par(d * b)}=${d * c}-${par(d * b)}`,
        `x=${x}`
      ]);
    }),
    skill('decimal', '소수계수', index => {
      const a = 1 + index % 4, x = [-5,-4,-3,-2,-1,1,2,3,4,5][Math.floor(index / 4) % 10], b = [-5, -4, -3, -2, -1, 5, 1, 2, 3, 4][Math.floor(index / 40)], c10 = a * x + 10 * b;
      const additive = n => n === 0 ? '' : term(n);
      const coeff = xTerm(a);
      const eq = `${decimal(a)}x${additive(b)}=${decimal(c10)}`;
      const steps = [
        eq,
        `10\\left(${decimal(a)}x${additive(b)}\\right)=10\\times(${decimal(c10)})`,
        `10\\times${decimal(a)}x${b === 0 ? '' : `+10\\times${par(b)}`}=10\\times(${decimal(c10)})`,
        `${coeff}${b === 0 ? '' : `+10\\times${par(b)}`}=10\\times(${decimal(c10)})`,
        `${coeff}${additive(10 * b)}=${c10}`
      ];
      if (b !== 0) steps.push(`${coeff}${term(10 * b)}-${par(10 * b)}=${c10}-${par(10 * b)}`);
      steps.push(`${coeff}=${a * x}`);
      if (a !== 1) steps.push(`\\dfrac{${a}x}{${a}}=\\dfrac{${a * x}}{${a}}`);
      if (steps[steps.length - 1] !== `x=${x}`) steps.push(`x=${x}`);
      return out(eq, x, 'decimal-ax+b=c', steps);
    })
  ]
};
