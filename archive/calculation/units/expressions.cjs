'use strict';

// Original deterministic practice, informed by the supplied middle-school HWP.
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
function rational(n, d) {
  if (!n) return '0';
  const g = gcd(Math.abs(n), d), p = Math.abs(n) / g, q = d / g;
  return (n < 0 ? '-' : '') + (q === 1 ? String(p) : `\\dfrac{${p}}{${q}}`);
}
const substitutionValues = [[0,1],[1,1],[-1,1],[2,1],[-2,1],[3,1],[-3,1],[1,2],[-1,2],[1,3],[-1,3],[2,3],[-2,3]];
const showRational = ([n,d]) => rational(n,d);
function linear(a, b) {
  const x = a === 0 ? '' : a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`;
  if (!b) return x || '0';
  return x ? `${x}${b > 0 ? '+' : '-'}${Math.abs(b)}` : String(b);
}
function rationalLinear(a, b, den) {
  const x = a === 0 ? '' : Math.abs(a) === den ? (a < 0 ? '-x' : 'x') : `${rational(a, den)}x`;
  const c = rational(Math.abs(b), den);
  return !b ? (x || '0') : x ? `${x}${b > 0 ? '+' : '-'}${c}` : rational(b, den);
}
const signedTerms = terms => terms.filter(term => term && term !== '0').reduce((text, term) =>
  text + (text && !term.startsWith('-') ? '+' : '') + term, '') || '0';
const signedDifference = (a, b) => `${a}${b < 0 ? '+' : '-'}${Math.abs(b)}`;
function finish(question, answer, steps, family) {
  // Adjacent equal lines do not contribute a calculation step.
  steps = steps.filter((s, i) => i === 0 || s !== steps[i - 1]);
  return {question, answer:`$${answer}$`, solution:steps.map((s, i) => `$${i ? '=' : ''}${s}$`).join('<br>'), family, long:steps.length >= 7};
}
const skill = (slug, title, make, count = 400) => ({id:`expressions-${slug}`, title, grade:'M1', count, make});
const likeTermSources = Array.from({length:400}, (_,i) => i).filter(i => {
  const a = [-4,-3,-2,-1,0,1,2,3,4][Math.floor(i / 45)];
  const b = [-5,-3,-1,0,1,3,5][Math.floor(i / 9) % 7];
  const c = [-3,-2,-1,1,2,3,4,5,6][i % 9];
  const d = [-4,-2,-1,0,1,2,4,5,7][Math.floor(i / 9) % 9];
  return a !== 0 && b !== 0 && c !== 0 && d !== 0;
});

module.exports = {
  unitId:'expressions', title:'일차식의 계산', skills:[
    skill('substitution', '값 대입', i => {
      const a = 1 + Math.floor(i / 80), k = i % 80, b = [1,-1,2,-2,3,-3,4,-4][Math.floor(k / 10)];
      const [xn, xd] = substitutionValues[k % 10 % substitutionValues.length];
      const value = rational(a * xn + b * xd, xd), x = showRational([xn,xd]), expr = linear(a,b);
      const first = `${a}\\times\\left(${x}\\right)+(${b})`;
      const second = `${rational(a*xn,xd)}+(${b})`;
      return finish(`$x=${x}$일 때, $${expr}$의 값을 구하시오.`, value,
        [expr, first, second, value], Number.isInteger(xn / xd) ? '일차식에 정수 대입' : '일차식에 분수 대입');
    }),
    skill('like-terms', '동류항 정리', i => {
      i = likeTermSources[i];
      const a = [-4,-3,-2,-1,0,1,2,3,4][Math.floor(i / 45)], b = [-5,-3,-1,0,1,3,5][Math.floor(i / 9) % 7];
      const c = [-3,-2,-1,1,2,3,4,5,6][i % 9], d = [-4,-2,-1,0,1,2,4,5,7][Math.floor(i / 9) % 9];
      const expr = signedTerms([linear(a,0), linear(c,0), String(b), String(-d)]);
      const coefficient = a + c, constant = b - d, answer = linear(coefficient,constant);
      const combined = coefficient === 0 ? String(constant) : constant === 0 ? linear(coefficient,0) : `${linear(coefficient,0)}+(${constant})`;
      return finish(`다음 식을 간단히 하시오. $${expr}$`, answer,
        [expr, `${signedTerms([linear(a,0), linear(c,0)])}+(${b})+(${-d})`, `(${signedDifference(a,-c)})x+(${signedDifference(b,d)})`, combined, answer], '문자항과 상수항 모으기');
    }, likeTermSources.length),
    skill('parentheses', '괄호가 있는 덧셈·뺄셈', i => {
      const a = Math.floor(i / 20) + 1, b = i % 20 + 1;
      const minus = i % 2 === 0, c = minus ? -2 : 3, d = minus ? 4 : -5;
      const expr = `(${linear(a,b)})${minus ? '-' : '+'}(${linear(c,d)})`;
      const ec = minus ? -c : c, ed = minus ? -d : d, ax=linear(a,0);
      const expanded = `${ax}+${b}${ec < 0 ? '-' : '+'}${Math.abs(ec)}x${ed < 0 ? '-' : '+'}${Math.abs(ed)}`;
      const grouped = `${ax}${ec < 0 ? '-' : '+'}${Math.abs(ec)}x+${b}${ed < 0 ? '-' : '+'}${Math.abs(ed)}`;
      return finish(`다음 식을 간단히 하시오. $${expr}$`, linear(a+ec,b+ed),
        [expr, expanded, grouped, `(${a}${ec < 0 ? '-' : '+'}${Math.abs(ec)})x+(${b}${ed < 0 ? '-' : '+'}${Math.abs(ed)})`, `${a+ec}x+(${b}${ed < 0 ? '-' : '+'}${Math.abs(ed)})`, linear(a+ec,b+ed)], minus?'괄호 앞의 빼기':'괄호 앞의 더하기');
    }),
    skill('multiply-divide', '수와 일차식의 곱셈·나눗셈', i => {
      const a = Math.floor(i / 20) + 1, b = i % 20 + 1;
      const k = i % 2 ? -2 : 3, div = i % 4 >= 2;
      const expr = div ? `(${linear(a*k,b*k)})\\div(${k})` : `${k}(${linear(a,b)})`;
      const factored = div ? `(${a*k}x)\\div(${k})+(${b*k})\\div(${k})` : `(${k})\\times${a}x+(${k})\\times${b}`;
      const intermediate = div ? `${linear(a,0)}+(${b*k})\\div(${k})` : `${linear(a*k,0)}+(${k})\\times${b}`;
      return finish(`다음 식을 간단히 하시오. $${expr}$`, div ? linear(a,b) : linear(a*k,b*k),
        [expr, factored, intermediate, div ? linear(a,b) : linear(a*k,b*k)], div?'일차식의 나눗셈':'수의 분배법칙');
    }),
    skill('fraction-coefficients', '분수계수 식 정리', i => {
      const a = Math.floor(i / 20) + 1, b = i % 20 + 1;
      const sign = i % 2 ? 1 : -1, op=sign>0?'+':'-', op2=sign>0?'-':'+';
      const expr = `\\dfrac{${a}}{6}x+\\dfrac{${b}}{4}${op}\\dfrac{1}{4}x${op2}\\dfrac{1}{6}`;
      const x0=`\\left(\\dfrac{${a}}{6}${op}\\dfrac{1}{4}\\right)x`;
      const x1=`\\left(\\dfrac{${2*a}}{12}${op}\\dfrac{3}{12}\\right)x`;
      const c0=`\\left(\\dfrac{${b}}{4}${op2}\\dfrac{1}{6}\\right)`;
      const c1=`\\left(\\dfrac{${3*b}}{12}${op2}\\dfrac{2}{12}\\right)`;
      const xn=2*a+3*sign, cn=3*b-2*sign;
      const x2=`\\dfrac{${2*a}${op}3}{12}x`, c2=`\\dfrac{${3*b}${op2}2}{12}`;
      const x3=`\\dfrac{${xn}}{12}x`, c3=`\\dfrac{${cn}}{12}`;
      const xr= rational(xn,12), x4 = xn===12?'x':xn===-12?'-x':`${xr}x`;
      const answer=rationalLinear(xn,cn,12);
      if (a % 6 === 0 && b % 4 === 0) {
        const wholeX = a / 6, wholeConstant = b / 4;
        const xNumerator = 4 * wholeX + sign, constantNumerator = 6 * wholeConstant - sign;
        return finish(`다음 식을 간단히 하시오. $${expr}$`, answer, [
          expr,
          `${linear(wholeX,0)}+${wholeConstant}${op}\\dfrac{1}{4}x${op2}\\dfrac{1}{6}`,
          `\\dfrac{${4 * wholeX}${op}1}{4}x+\\dfrac{${6 * wholeConstant}${op2}1}{6}`,
          `\\dfrac{${xNumerator}}{4}x+\\dfrac{${constantNumerator}}{6}`,
          answer
        ], sign>0?'분수계수 통분과 덧셈':'분수계수 통분과 뺄셈');
      }
      return finish(`다음 식을 간단히 하시오. $${expr}$`, answer,
        [expr, `${x0}+${c0}`, `${x1}+${c0}`, `${x1}+${c1}`, `${x2}+${c1}`, `${x2}+${c2}`, `${x3}+${c2}`, `${x3}+${c3}`, `${x4}+${c3}`, answer], sign>0?'분수계수 통분과 덧셈':'분수계수 통분과 뺄셈');
    })
  ]
};
