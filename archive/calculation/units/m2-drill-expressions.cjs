'use strict';

const {
  stage, work, note, fraction, reduced, par, signed, sign, power, linear, quadratic, coefficient, polynomial
} = require('./middle-drill-format.cjs');

const factors = i => ({ a: i % 6 + 2, b: Math.floor(i / 6) + 2, s: i % 2 ? -1 : 1 });
const x = n => power('x', n);
const y = n => power('y', n);
const nonzero = 'x\\ne0';
const expression = (form, answer, steps, family, condition) =>
  work(condition ? [form, condition] : form, answer, steps, family);
const binomial = (a, b) => par(linear(a,b));
const monomialFraction = (n, variable, denominator) =>
  `${n < 0 ? '-' : ''}\\dfrac{${coefficient(Math.abs(n), variable)}}{${denominator}}`;

module.exports = {
  unitId: 'm2-drill-expressions', title: '중2-1 · 2. 식의 계산', grade: 'M2',
  stages: [
    stage('same-base-product', '같은 밑의 거듭제곱 곱하기', 1, i => {
      const a = 2 + Math.floor(i/4), b = a + i%4;
      const q = `${x(a)}\\times ${x(b)}`, answer = x(a+b);
      return expression(q, answer, [`${q}=x^{${a}+${b}}`, `=${answer}`]);
    }, { id: 'm2-powers-product', accepts: q => q.practiceLevel === 1 && /\\times x\$$/.test(q.content) }),
    stage('power-of-power', '거듭제곱을 다시 거듭제곱하기', 1, i => {
      const {a,b} = factors(i), q = `${par(x(a))}^{${b}}`, answer = x(a*b);
      return expression(q, answer, [`${q}=x^{${a}\\times ${b}}`, `=${answer}`]);
    }, { id: 'm2-powers-product', accepts: q => q.family === '거듭제곱의 거듭제곱' }),
    stage('same-base-quotient', '같은 밑의 몫을 양의 지수만 써서 나타내기', 2, i => {
      const a = 4 + i % 8, band = Math.floor(i / 8) - 1, gap = band * (1 + Math.floor(i % 8 / 2)), b = a - gap;
      const q = `${x(a)}\\div ${x(b)}`;
      const answer = gap < 0 ? `\\dfrac{1}{${x(-gap)}}` : x(gap);
      const first = gap < 0 ? `${q}=\\dfrac{1}{x^{${b}-${a}}}` : `${q}=x^{${a}-${b}}`;
      return expression(q, answer, [first, `=${answer}`], ['분모 쪽 지수가 큼','같은 지수','분자 쪽 지수가 큼'][band+1], nonzero);
    }),
    stage('distribute-powers', '곱 또는 몫의 거듭제곱을 간단히 하기', 2, i => {
      const {a,b,s} = factors(i), n = i % 3 + 2, k = a*s;
      if (i % 2 === 0) {
        const q = `${par(coefficient(k,x(b)) + 'y')}^{${n}}`;
        const answer = coefficient(k**n, x(b*n) + y(n));
        return expression(q, answer, [`${q}=${signed(k)}^{${n}}\\times ${par(x(b))}^{${n}}\\times ${y(n)}`,
          `=${coefficient(k**n, 'x^{'+b+'\\times'+n+'}'+y(n))}`, `=${answer}`], '곱');
      }
      const q = `${par(monomialFraction(k,x(b),'y'))}^{${n}}`;
      const answer = monomialFraction(k**n,x(b*n),y(n));
      return expression(q, answer, [`${q}=\\dfrac{${signed(k)}^{${n}}\\times ${par(x(b))}^{${n}}}{${y(n)}}`,
        `=${monomialFraction(k**n,'x^{'+b+'\\times'+n+'}',y(n))}`, `=${answer}`], '몫', 'y\\ne0');
    }),
    stage('monomial-product', '단항식의 곱을 간단히 하기', 2, i => {
      const {a,b,s} = factors(i), k = s*(1+i%3);
      const q = `${par(coefficient(k,x(a)+'y'))}\\times ${par(coefficient(b,'x'+y(2)))}`;
      const answer = coefficient(k*b,x(a+1)+y(3));
      return expression(q, answer, [`${q}=${par(`${signed(k)}\\times ${b}`)}x^{${a}+1}y^{1+2}`,
        `=${coefficient(k*b,`x^{${a}+1}y^{1+2}`)}`, `=${answer}`]);
    }, { id: 'm2-powers-monomial-product', accepts: q => q.practiceLevel <= 2 }),
    stage('monomial-quotient', '단항식의 몫을 간단히 하기', 2, i => {
      const {a,b,s} = factors(i), k = s*(1+i%3);
      const q = `${par(coefficient(k*b,x(a)+'y'))}\\div ${par(coefficient(b,'xy'))}`;
      const answer = coefficient(k,x(a-1));
      return expression(q, answer, [`${q}=${par(`${signed(k*b)}\\div ${b}`)}x^{${a}-1}${par('y\\div y')}`,
        `=${coefficient(k,`x^{${a}-1}`)}`, `=${answer}`], null, 'x\\ne0,\\quad y\\ne0');
    }, { id: 'm2-powers-monomial-quotient', accepts: q => q.practiceLevel === 2 }),
    stage('monomial-mixed', '단항식의 곱셈·나눗셈을 왼쪽부터 계산하기', 3, i => {
      const {a,b,s} = factors(i), divisor = a*(b-1);
      const q = `${coefficient(s*a,x(2)+'y')}\\div ${par(coefficient(a,'xy'))}\\times ${par(coefficient(b,'xy'))}\\div ${par(coefficient(b-1,'y'))}`;
      const start = `${coefficient(s*a,x(2)+'y')}\\div ${par(coefficient(a,'xy'))}`;
      const second = `${coefficient(s,'x')}\\times ${par(coefficient(b,'xy'))}`;
      const answer = reduced(s*b,b-1)+x(2);
      return expression(q, answer, [
        `${start}=${par(`${signed(s*a)}\\div ${a}`)}x^{2-1}${par('y\\div y')}`,
        `=${coefficient(s,'x')}`, `${second}=${coefficient(s*b,x(2)+'y')}`,
        `${coefficient(s*b,x(2)+'y')}\\div ${par(coefficient(divisor/a,'y'))}=${answer}`
      ], null, 'x\\ne0,\\quad y\\ne0');
    }),
    stage('polynomial-add', '다항식의 합을 동류항끼리 모아 정리하기', 1, i => {
      const {a,b,s} = factors(i), first = quadratic(a,s*b,-a), next = quadratic(-b,2,a+b);
      const q = `${par(first)}+${par(next)}`, answer = quadratic(a-b,s*b+2,b);
      return expression(q, answer, [`${q}=${first}${sign(-b)}x^{2}+2x+${a+b}`,
        `=${par(`${a}-${b}`)}x^{2}+${par(`${s*b}+2`)}x+${par(`-${a}+${a+b}`)}`, `=${answer}`]);
    }),
    stage('polynomial-subtract', '뺄 다항식의 모든 항에 부호를 바꾸어 정리하기', 2, i => {
      const {a,b,s} = factors(i), first = quadratic(a,s*b,-a), next = quadratic(b,-2,a+b);
      const q = `${par(first)}-${par(next)}`, answer = quadratic(a-b,s*b+2,-2*a-b);
      return expression(q, answer, [`${q}=${first}-${b}x^{2}+2x-${a+b}`,
        `=${par(`${a}-${b}`)}x^{2}+${par(`${s*b}+2`)}x+${par(`-${a}-${a+b}`)}`, `=${answer}`]);
    }),
    stage('fractional-coefficients', '분수 계수의 다항식을 통분하여 정리하기', 3, i => {
      const {a,b,s} = factors(i);
      const firstNumerator = [2,4,5,7,8,10][i%6], secondNumerator = 2*b-3;
      const first = fraction(s*firstNumerator,3), second = fraction(secondNumerator,4);
      const op = s > 0 ? '+' : '-', q = `${par(first+'x'+sign(b))}${op}${par(second+'x'+sign(-a))}`;
      const tail = b-s*a, numerator = s*(4*firstNumerator+3*secondNumerator);
      const result = reduced(numerator,12)+'x'+(tail ? sign(tail) : '');
      return expression(q, result, [
        `${q}=${first}x${op}${second}x+${b}${sign(-s*a)}`,
        `=${s<0?'-':''}\\dfrac{${firstNumerator}\\times4+${secondNumerator}\\times3}{12}x+${par(`${b}${sign(-s*a)}`)}`,
        `=${result}`
      ]);
    }),
    stage('distribute-monomial', '단항식을 다항식의 각 항에 곱하기', 2, i => {
      const {a,b,s} = factors(i), n = s*b, q = `${coefficient(n,'x')}${binomial(a,-b)}`;
      const answer = quadratic(n*a,-n*b,0);
      return expression(q, answer, [`${q}=${coefficient(n,'x')}\\times ${coefficient(a,'x')}+${coefficient(n,'x')}\\times ${par(-b)}`, `=${answer}`]);
    }),
    stage('divide-polynomial', '다항식의 각 항을 단항식으로 나누기', 2, i => {
      const {a,b,s} = factors(i), n = s*b;
      const q = `${par(quadratic(n*a,-n*b,0))}\\div ${par(coefficient(n,'x'))}`, answer = linear(a,-b);
      return expression(q, answer, [
        `${q}=${par(coefficient(n*a,x(2)))}\\div ${par(coefficient(n,'x'))}+${par(coefficient(-n*b,'x'))}\\div ${par(coefficient(n,'x'))}`,
        `=${par(`${signed(n*a)}\\div ${signed(n)}`)}x+${par(`${signed(-n*b)}\\div ${signed(n)}`)}`,
        `=${answer}`
      ], null, nonzero);
    }),
    stage('polynomial-mixed', '괄호와 곱셈·나눗셈이 섞인 다항식을 정리하기', 3, i => {
      const {a,b,s} = factors(i), left = `${a}${binomial(2,-b)}`;
      const numerator = quadratic(s*b*a,b*b,0), right = `${par(numerator)}\\div ${par(coefficient(b,'x'))}`;
      const q = `${left}-${par(right)}`, answer = linear(2*a-s*a,-a*b-b);
      return expression(q, answer, [
        `${left}=${a}\\times2x+${a}\\times ${par(-b)}`,
        `=${linear(2*a,-a*b)}`,
        `${right}=${monomialFraction(s*b*a,x(2),coefficient(b,'x'))}+${monomialFraction(b*b,'x',coefficient(b,'x'))}`,
        `=${linear(s*a,b)}`,
        `${q}=${par(linear(2*a,-a*b))}-${par(linear(s*a,b))}`,
        `=${linear(2*a,-a*b)}${sign(-s*a)}x-${b}`, `=${answer}`
      ], null, nonzero);
    }),
    stage('substitute-expressions', 'A, B를 주어진 식으로 바꾸어 넣고 정리하기', 3, i => {
      const {a,b,s} = factors(i), first = linear(a,s*b), second = linear(b,-a);
      const result = linear(2*a-b,2*s*b+a);
      return work([`A=${first},\\quad B=${second}`,'2A-B'], result, [
        `2A-B=2${par(first)}-${par(second)}`, `=${linear(2*a,2*s*b)}${sign(-b)}x+${a}`,
        `=${result}`
      ]);
    })
  ]
};
