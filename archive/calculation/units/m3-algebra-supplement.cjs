'use strict';

const wrap = (question, answer, lines, family, practiceLevel) => {
  const start = lines[0].startsWith('=') ? [question.match(/\$([^$]+)\$/)[1], ...lines] : lines;
  const steps = start.filter((line, index) => index === 0 || line.replace(/\s/g, '') !== start[index - 1].replace(/\s/g, ''));
  return { question, answer: `$${answer}$`, solution: steps.map(line => `$${line}$`).join('<br>'),
    family, long: steps.length >= 7, practiceLevel };
};
const root = n => `\\sqrt{${n}}`;
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const rat = (n, d = 1) => {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d); n /= g; d /= g;
  return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
};
const sqrtParts = n => { let k = 1; for (let i = 2; i * i <= n; i++) if (n % (i * i) === 0) k = i; return [k, n / (k * k)]; };
const term = (n, v = '') => !n ? '' : `${n < 0 ? '-' : '+'}${Math.abs(n) === 1 && v ? '' : Math.abs(n)}${v}`;
const poly = (a, b, c) => `${a === 1 ? '' : a}x^{2}${term(b, 'x')}${term(c)}`;
const exp = (q, expanded, answer, family, level) => wrap(`다음 식을 전개하여 정리하시오. $${q}$`, answer, [q, `=${expanded}`, `=${answer}`], family, level);

const radicals = [
  { level: 3, family: '분배법칙으로 근호 곱을 전개하고 동류항 정리', q: `2${root(3)}(${root(3)}+${root(2)})-${root(12)}`, lines: [`2${root(3)}(${root(3)}+${root(2)})-${root(12)}`, `=2\\times3+2${root(6)}-${root(4 * 3)}`, `=6+2${root(6)}-2${root(3)}`], answer: `6+2${root(6)}-2${root(3)}` },
  { level: 3, family: '분배법칙으로 근호 곱을 전개하고 동류항 정리', q: `3${root(2)}(${root(2)}-${root(6)})+2${root(3)}`, lines: [`3${root(2)}(${root(2)}-${root(6)})+2${root(3)}`, `=6-3${root(12)}+2${root(3)}`, `=6-6${root(3)}+2${root(3)}`, `=6-4${root(3)}`], answer: `6-4${root(3)}` },
  { level: 3, family: '분배법칙으로 근호 곱을 전개하고 동류항 정리', q: `2${root(5)}(${root(5)}+${root(20)})-4${root(5)}`, lines: [`2${root(5)}(${root(5)}+${root(20)})-4${root(5)}`, `=10+2${root(100)}-4${root(5)}`, `=10+20-4${root(5)}`, `=30-4${root(5)}`], answer: `30-4${root(5)}` },
  { level: 3, family: '분배법칙으로 근호 곱을 전개하고 동류항 정리', q: `3${root(3)}(${root(3)}-${root(12)})+2${root(27)}`, lines: [`3${root(3)}(${root(3)}-${root(12)})+2${root(27)}`, `=9-3${root(36)}+2\\times3${root(3)}`, `=9-18+6${root(3)}`, `=-9+6${root(3)}`], answer: `-9+6${root(3)}` },
  { level: 3, family: '분배법칙으로 근호 곱을 전개하고 동류항 정리', q: `2${root(2)}(${root(8)}+${root(2)})-3${root(8)}`, lines: [`2${root(2)}(${root(8)}+${root(2)})-3${root(8)}`, `=2${root(16)}+4-6${root(2)}`, `=8+4-6${root(2)}`, `=12-6${root(2)}`], answer: `12-6${root(2)}` },
  { level: 4, family: '근호 분모를 유리화한 뒤 동류항 정리', q: `3${root(5)}(${root(5)}-${root(2)})+\\dfrac{2${root(10)}}{${root(2)}}`, lines: [`3${root(5)}(${root(5)}-${root(2)})+\\dfrac{2${root(10)}}{${root(2)}}`, `=15-3${root(10)}+\\dfrac{2${root(20)}}{2}`, `=15-3${root(10)}+2${root(5)}`], answer: `15-3${root(10)}+2${root(5)}` },
  { level: 4, family: '근호 분모를 유리화한 뒤 동류항 정리', q: `2${root(3)}(${root(3)}+${root(6)})-\\dfrac{4${root(6)}}{${root(2)}}`, lines: [`2${root(3)}(${root(3)}+${root(6)})-\\dfrac{4${root(6)}}{${root(2)}}`, `=6+2${root(18)}-\\dfrac{4${root(12)}}{2}`, `=6+6${root(2)}-4${root(3)}`], answer: `6+6${root(2)}-4${root(3)}` },
  { level: 4, family: '근호 분모를 유리화한 뒤 동류항 정리', q: `2${root(6)}(${root(6)}-${root(3)})+\\dfrac{6${root(15)}}{${root(5)}}`, lines: [`2${root(6)}(${root(6)}-${root(3)})+\\dfrac{6${root(15)}}{${root(5)}}`, `=12-2${root(18)}+\\dfrac{6${root(75)}}{5}`, `=12-6${root(2)}+6${root(3)}`], answer: `12-6${root(2)}+6${root(3)}` },
  { level: 4, family: '근호 분모를 유리화한 뒤 동류항 정리', q: `${root(2)}(3${root(8)}-${root(2)})+\\dfrac{4${root(18)}}{${root(2)}}`, lines: [`${root(2)}(3${root(8)}-${root(2)})+\\dfrac{4${root(18)}}{${root(2)}}`, `=3${root(16)}-2+\\dfrac{4${root(36)}}{2}`, `=12-2+12`, `=22`], answer: '22' },
  { level: 4, family: '근호 분모를 유리화한 뒤 동류항 정리', q: `5${root(3)}(${root(3)}+${root(6)})-\\dfrac{3${root(18)}}{${root(2)}}`, lines: [`5${root(3)}(${root(3)}+${root(6)})-\\dfrac{3${root(18)}}{${root(2)}}`, `=15+5${root(18)}-\\dfrac{3${root(36)}}{2}`, `=15+15${root(2)}-9`, `=6+15${root(2)}`], answer: `6+15${root(2)}` },
  { level: 5, family: '분배·단일근호분모 유리화·동류항 정리', q: `2${root(3)}(${root(12)}-${root(6)})+\\dfrac{6${root(15)}}{${root(5)}}-2${root(27)}`, lines: [`2${root(3)}(${root(12)}-${root(6)})+\\dfrac{6${root(15)}}{${root(5)}}-2${root(27)}`, `=12-6${root(2)}+\\dfrac{6${root(75)}}{5}-6${root(3)}`, `=12-6${root(2)}+6${root(3)}-6${root(3)}`, `=12-6${root(2)}`], answer: `12-6${root(2)}` },
  { level: 5, family: '분배·단일근호분모 유리화·동류항 정리', q: `2${root(5)}(${root(20)}+${root(5)})-\\dfrac{8${root(6)}}{${root(2)}}`, lines: [`2${root(5)}(${root(20)}+${root(5)})-\\dfrac{8${root(6)}}{${root(2)}}`, `=20+10-\\dfrac{8${root(12)}}{2}`, `=30-4${root(12)}`, `=30-8${root(3)}`], answer: `30-8${root(3)}` },
  { level: 5, family: '분배·단일근호분모 유리화·동류항 정리', q: `2${root(2)}(${root(8)}-${root(6)})+\\dfrac{4${root(18)}}{${root(2)}}-2${root(3)}`, lines: [`2${root(2)}(${root(8)}-${root(6)})+\\dfrac{4${root(18)}}{${root(2)}}-2${root(3)}`, `=8-4${root(3)}+\\dfrac{4${root(36)}}{2}-2${root(3)}`, `=8-4${root(3)}+12-2${root(3)}`, `=20-6${root(3)}`], answer: `20-6${root(3)}` },
  { level: 5, family: '분배·단일근호분모 유리화·동류항 정리', q: `3${root(3)}(${root(12)}-${root(3)})+\\dfrac{4${root(30)}}{${root(5)}}`, lines: [`3${root(3)}(${root(12)}-${root(3)})+\\dfrac{4${root(30)}}{${root(5)}}`, `=18-9+\\dfrac{4${root(150)}}{5}`, `=9+4${root(6)}`], answer: `9+4${root(6)}` },
  { level: 5, family: '분배·단일근호분모 유리화·동류항 정리', q: `3${root(2)}(${root(8)}+${root(2)})-\\dfrac{6${root(10)}}{${root(5)}}`, lines: [`3${root(2)}(${root(8)}+${root(2)})-\\dfrac{6${root(10)}}{${root(5)}}`, `=3${root(16)}+6-\\dfrac{6${root(50)}}{5}`, `=12+6-6${root(2)}`, `=18-6${root(2)}`], answer: `18-6${root(2)}` },
  { level: 5, family: '분배·단일근호분모 유리화·동류항 정리', q: `2${root(7)}(${root(7)}-${root(28)})+\\dfrac{6${root(21)}}{${root(3)}}+2${root(7)}`, lines: [`2${root(7)}(${root(7)}-${root(28)})+\\dfrac{6${root(21)}}{${root(3)}}+2${root(7)}`, `=14-2${root(196)}+\\dfrac{6${root(63)}}{3}+2${root(7)}`, `=14-28+6${root(7)}+2${root(7)}`, `=-14+8${root(7)}`], answer: `-14+8${root(7)}` }
].map(row => {
  const worked = row.q.replace(/\\dfrac\{(\d*\\sqrt\{\d+\})\}\{(\\sqrt\{\d+\})\}/g,
    (_, numerator, radical) => `\\dfrac{${numerator}}{${radical}}\\times\\dfrac{${radical}}{${radical}}`);
  const steps = worked === row.q ? row.lines : [row.lines[0], `=${worked}`, ...row.lines.slice(1)];
  return wrap(`다음을 계산하시오. $${row.q}$`, row.answer, steps, row.family, row.level);
});

const expansions = [
  exp(`(x+2)^{2}+(x-3)(x+1)`, `(x^{2}+4x+4)+(x^{2}-2x-3)`, `2x^{2}+2x+1`, '두 전개식의 합 정리', 3),
  exp(`(x-2)^{2}-(x+1)(x-4)`, `(x^{2}-4x+4)-(x^{2}-3x-4)`, `-x+8`, '두 전개식의 차 정리', 3),
  exp(`(2x+1)(x-2)+(x-1)^{2}`, `(2x^{2}-3x-2)+(x^{2}-2x+1)`, `3x^{2}-5x-1`, '곱의 전개식과 제곱식의 합', 3),
  exp(`(x+3)(x-1)+(x-2)(x+2)`, `(x^{2}+2x-3)+(x^{2}-4)`, `2x^{2}+2x-7`, '두 곱의 전개식 합 정리', 3),
  exp(`(2x-1)^{2}-(x+1)(x-3)`, `(4x^{2}-4x+1)-(x^{2}-2x-3)`, `3x^{2}-2x+4`, '제곱식과 곱의 전개식 차 정리', 3),
  exp(`(\\dfrac{1}{2}x+1)^{2}+(x-2)(x+1)`, `(\\dfrac{1}{4}x^{2}+x+1)+(x^{2}-x-2)`, `\\dfrac{5}{4}x^{2}-1`, '분수 계수 제곱식과 곱의 합', 4),
  exp(`(2x+1)(x-3)-(x-2)^{2}`, `(2x^{2}-5x-3)-(x^{2}-4x+4)`, `x^{2}-x-7`, '계수 있는 곱과 제곱식의 차', 4),
  exp(`(x+2)^{2}+2(x-1)(x+3)`, `(x^{2}+4x+4)+(2x^{2}+4x-6)`, `3x^{2}+8x-2`, '제곱식과 계수 있는 곱의 합', 4),
  exp(`(3x-1)(x+2)-(x-3)(x+1)`, `(3x^{2}+5x-2)-(x^{2}-2x-3)`, `2x^{2}+7x+1`, '두 곱의 전개식 차 정리', 4),
  exp(`(x-2)^{2}+(2x+3)(x-1)`, `(x^{2}-4x+4)+(2x^{2}+x-3)`, `3x^{2}-3x+1`, '제곱식과 곱의 전개식 합', 4),
  exp(`(x+1)^{2}+(x-1)^{2}-(x+2)(x-2)`, `(x^{2}+2x+1)+(x^{2}-2x+1)-(x^{2}-4)`, `x^{2}+6`, '세 전개식의 합과 차 정리', 5),
  exp(`(2x-3)^{2}+(x+1)(x-5)-(x-2)^{2}`, `(4x^{2}-12x+9)+(x^{2}-4x-5)-(x^{2}-4x+4)`, `4x^{2}-12x`, '세 전개식의 합과 차 정리', 5),
  exp(`(x+3)(x-2)+(x-1)(x-4)+(x+2)^{2}`, `(x^{2}+x-6)+(x^{2}-5x+4)+(x^{2}+4x+4)`, `3x^{2}+2`, '세 식을 전개한 뒤 동류항 정리', 5),
  exp(`(2x+1)^{2}-(x-3)(x+4)+(x-1)^{2}`, `(4x^{2}+4x+1)-(x^{2}+x-12)+(x^{2}-2x+1)`, `4x^{2}+x+14`, '제곱식과 두 곱의 합·차 정리', 5),
  exp(`(x+4)(x-2)-2(x-1)^{2}+(x+3)(x-3)`, `(x^{2}+2x-8)-2(x^{2}-2x+1)+(x^{2}-9)`, `6x-19`, '계수 있는 제곱식과 곱의 합·차', 5),
  exp(`(3x-2)(x+1)+(x-2)^{2}-2(x+2)(x-1)`, `(3x^{2}+x-2)+(x^{2}-4x+4)-2(x^{2}+x-2)`, `2x^{2}-5x+6`, '세 전개식의 계수 정리', 5)
];

const factors = [
  wrap('다음 식을 인수분해하시오. $9x^{2}-16y^{2}$', '(3x-4y)(3x+4y)', ['9x^{2}-16y^{2}=(3x)^{2}-(4y)^{2}', '=(3x-4y)(3x+4y)'], '두 문자항 제곱의 차', 2),
  wrap('다음 식을 인수분해하시오. $(x+2)^{2}-5(x+2)+6$', 'x(x-1)', ['A=x+2\\text{로 놓으면}', 'A^{2}-5A+6=(A-2)(A-3)', '=(x+2-2)(x+2-3)', '=x(x-1)'], '공통부분을 한 문자로 바꾸어 인수분해', 3),
  wrap('다음 식을 인수분해하시오. $(2x-1)^{2}+(2x-1)-12$', '2(2x+3)(x-2)', ['A=2x-1\\text{로 놓으면}', 'A^{2}+A-12=(A+4)(A-3)', '=(2x+3)(2x-4)', '=2(2x+3)(x-2)'], '공통부분 치환 후 공통인수까지 묶기', 3),
  wrap('다음 식을 인수분해하시오. $3(x-1)^{2}-(x-1)-2$', '(3x-1)(x-2)', ['A=x-1\\text{로 놓으면}', '3A^{2}-A-2=(3A+2)(A-1)', '=(3x-1)(x-2)'], '공통부분 치환 후 이차식 인수분해', 3),
  wrap('다음 식을 인수분해하시오. $(2x+1)^{2}-(x-3)^{2}$', '(x+4)(3x-2)', ['=(2x+1-(x-3))(2x+1+(x-3))', '=(x+4)(3x-2)'], '두 완전제곱식의 차', 4),
  wrap('다음 식을 인수분해하시오. $(3x-2)^{2}-(x+4)^{2}$', '4(x-3)(2x+1)', ['=(3x-2-(x+4))(3x-2+(x+4))', '=(2x-6)(4x+2)', '=4(x-3)(2x+1)'], '계수가 있는 두 제곱의 차와 공통인수', 4),
  wrap('다음 식을 인수분해하시오. $4(x+1)^{2}-(x-2)^{2}$', '3x(x+4)', ['=(2(x+1)-(x-2))(2(x+1)+(x-2))', '=(x+4)(3x)', '=3x(x+4)'], '계수 제곱근을 먼저 만들어 제곱의 차', 4),
  wrap('다음 식을 인수분해하시오. $2(3x-1)^{2}-2(x+2)^{2}$', '2(2x-3)(4x+1)', ['=2\\{(3x-1)^{2}-(x+2)^{2}\\}', '=2(3x-1-(x+2))(3x-1+(x+2))', '=2(2x-3)(4x+1)'], '공통인수와 제곱의 차를 차례로 이용', 4),
  wrap('다음 식을 인수분해하시오. $(2x+3)^{2}-(x-1)^{2}$', '(x+4)(3x+2)', ['=(2x+3-(x-1))(2x+3+(x-1))', '=(x+4)(3x+2)'], '두 제곱식의 차', 4),
  wrap('다음 식을 인수분해하시오. $x^{2}y-xy^{2}+x-y$', '(x-y)(xy+1)', ['=xy(x-y)+(x-y)', '=(x-y)(xy+1)'], '네 항을 두 묶음으로 나누어 공통부분 묶기', 5),
  wrap('다음 식을 인수분해하시오. $2x^{2}+2xy-3x-3y$', '(x+y)(2x-3)', ['=2x(x+y)-3(x+y)', '=(x+y)(2x-3)'], '공통부분이 생기도록 두 묶음으로 묶기', 5),
  wrap('다음 식을 인수분해하시오. $ax+ay-bx-by$', '(a-b)(x+y)', ['=(ax+ay)-(bx+by)', '=a(x+y)-b(x+y)', '=(a-b)(x+y)'], '네 항을 두 묶음으로 나누어 인수분해', 5),
  wrap('다음 식을 인수분해하시오. $x^{2}+2xy+y^{2}-16$', '(x+y-4)(x+y+4)', ['=(x+y)^{2}-4^{2}', '=(x+y-4)(x+y+4)'], '완전제곱식으로 묶은 뒤 제곱의 차', 5),
  wrap('다음 식을 인수분해하시오. $9x^{2}-(y+1)^{2}$', '(3x-y-1)(3x+y+1)', ['9x^{2}-(y+1)^{2}=(3x)^{2}-(y+1)^{2}', '=(3x-(y+1))(3x+(y+1))', '=(3x-y-1)(3x+y+1)'], '다항식 제곱의 차', 5),
  wrap('다음 식을 인수분해하시오. $(x+2)^{2}-4(x-1)^{2}$', '3x(4-x)', ['=(x+2)^{2}-(2(x-1))^{2}', '=(x+2-2(x-1))(x+2+2(x-1))', '=(4-x)(3x)', '=3x(4-x)'], '계수 제곱근을 이용한 제곱의 차', 5),
  wrap('다음 식을 인수분해하시오. $3x^{2}+3xy+2x+2y$', '(x+y)(3x+2)', ['=3x(x+y)+2(x+y)', '=(x+y)(3x+2)'], '공통부분을 만들어 두 묶음으로 인수분해', 5),
  wrap('다음 식을 인수분해하시오. $4x^{2}-12xy+9y^{2}-25$', '(2x-3y-5)(2x-3y+5)', ['=(2x-3y)^{2}-5^{2}', '=(2x-3y-5)(2x-3y+5)'], '완전제곱식 차를 알아보아 인수분해', 5)
];

function equationItem(questionExpression, answer, solutionLines, family, practiceLevel) {
  return wrap(`다음 이차방정식을 푸시오. $${questionExpression}$`, answer, solutionLines, family, practiceLevel);
}
const factorEquations = [
  equationItem('(x+2)(x-3)=-6', 'x=0,\\ 1', ['(x+2)(x-3)=-6', 'x^{2}-x-6=-6', 'x^{2}-x=0', 'x(x-1)=0', 'x=0\\quad\\text{또는}\\quad x=1'], '괄호를 전개하고 상수항을 이항한 뒤 인수분해', 3),
  equationItem('(2x-1)(x+2)=-3', 'x=-\\frac{1}{2},\\ -1', ['(2x-1)(x+2)=-3', '2x^{2}+3x-2=-3', '2x^{2}+3x+1=0', '(2x+1)(x+1)=0', '2x+1=0\\quad\\text{또는}\\quad x+1=0', 'x=-\\frac{1}{2},\\ -1'], '전개 뒤 일차인수의 곱으로 인수분해', 4),
  equationItem('(x-2)^{2}-x+2=0', 'x=2,\\ 3', ['(x-2)^{2}-x+2=0', 'x^{2}-4x+4-x+2=0', 'x^{2}-5x+6=0', '(x-2)(x-3)=0', 'x=2\\quad\\text{또는}\\quad x=3'], '제곱식을 전개해 정리한 뒤 인수분해', 4),
  equationItem('2(x-1)^{2}=2x-2', 'x=1,\\ 2', ['2(x-1)^{2}=2x-2', '2x^{2}-4x+2=2x-2', '2x^{2}-6x+4=0', 'x^{2}-3x+2=0', '(x-1)(x-2)=0', 'x=1\\quad\\text{또는}\\quad x=2'], '괄호를 전개하고 양변 정리 후 공통계수 나누기', 5),
  equationItem('x(x+4)=3x', 'x=0,\\ -1', ['x(x+4)=3x', 'x^{2}+4x=3x', 'x^{2}+x=0', 'x(x+1)=0', 'x=0\\quad\\text{또는}\\quad x=-1'], '양변에 있는 x항을 정리한 뒤 인수분해', 3),
  equationItem('3x(x-2)+4=3x+4', 'x=0,\\ 3', ['3x(x-2)+4=3x+4', '3x^{2}-6x+4=3x+4', '3x^{2}-9x=0', '3x(x-3)=0', 'x=0\\quad\\text{또는}\\quad x=3'], '분배법칙과 이항 후 공통인수 묶기', 4),
  equationItem('\\dfrac{1}{2}x^{2}+\\dfrac{1}{2}x-3=0', 'x=-3,\\ 2', ['2(\\dfrac{1}{2}x^{2}+\\dfrac{1}{2}x-3)=2\\times0', 'x^{2}+x-6=0', '(x+3)(x-2)=0', 'x=-3\\quad\\text{또는}\\quad x=2'], '분수 계수를 없앤 뒤 인수분해', 4),
  equationItem('0.3x^{2}+0.6x-0.9=0', 'x=-3,\\ 1', ['10(0.3x^{2}+0.6x-0.9)=10\\times0', '3x^{2}+6x-9=0', 'x^{2}+2x-3=0', '(x+3)(x-1)=0', 'x=-3\\quad\\text{또는}\\quad x=1'], '소수 계수를 정수로 바꾸고 공통계수 나누기', 5),
  equationItem('\\dfrac{2}{3}x^{2}-\\dfrac{2}{3}x-\\dfrac{4}{3}=0', 'x=-1,\\ 2', ['3(\\dfrac{2}{3}x^{2}-\\dfrac{2}{3}x-\\dfrac{4}{3})=3\\times0', '2x^{2}-2x-4=0', 'x^{2}-x-2=0', '(x+1)(x-2)=0', 'x=-1\\quad\\text{또는}\\quad x=2'], '분수 계수 정리 후 공통계수 나누어 인수분해', 5),
  equationItem('0.5x^{2}-2.5x+2=0', 'x=1,\\ 4', ['2(0.5x^{2}-2.5x+2)=2\\times0', 'x^{2}-5x+4=0', '(x-1)(x-4)=0', 'x=1\\quad\\text{또는}\\quad x=4'], '소수 계수를 정수로 바꾼 뒤 인수분해', 4),
  equationItem('\\dfrac{1}{2}x^{2}-\\dfrac{3}{2}x-2=0', 'x=-1,\\ 4', ['2(\\dfrac{1}{2}x^{2}-\\dfrac{3}{2}x-2)=2\\times0', 'x^{2}-3x-4=0', '(x+1)(x-4)=0', 'x=-1\\quad\\text{또는}\\quad x=4'], '분수 계수를 없앤 뒤 인수분해', 4),
  equationItem('\\dfrac{1}{3}x^{2}-\\dfrac{4}{3}x+1=0', 'x=1,\\ 3', ['3(\\dfrac{1}{3}x^{2}-\\dfrac{4}{3}x+1)=3\\times0', 'x^{2}-4x+3=0', '(x-1)(x-3)=0', 'x=1\\quad\\text{또는}\\quad x=3'], '분모를 없애고 인수분해', 4),
  equationItem('0.4x^{2}-1.4x+0.6=0', 'x=\\dfrac{1}{2},\\ 3', ['10(0.4x^{2}-1.4x+0.6)=10\\times0', '4x^{2}-14x+6=0', '2x^{2}-7x+3=0', '(2x-1)(x-3)=0', 'x=\\dfrac{1}{2}\\quad\\text{또는}\\quad x=3'], '소수 계수 정리 후 분수근을 갖는 식 인수분해', 5),
  equationItem('0.4x^{2}-0.2x-0.2=0', 'x=-\\frac{1}{2},\\ 1', ['5(0.4x^{2}-0.2x-0.2)=5\\times0', '2x^{2}-x-1=0', '(2x+1)(x-1)=0', 'x=-\\frac{1}{2}\\quad\\text{또는}\\quad x=1'], '소수 계수를 정리하고 분수근을 인수분해', 5),
  equationItem('2(x+1)(x-4)=12', 'x=-2,\\ 5', ['2(x+1)(x-4)=12', '2(x^{2}-3x-4)=12', '2x^{2}-6x-8=12', '2x^{2}-6x-20=0', 'x^{2}-3x-10=0', '(x+2)(x-5)=0', 'x=-2\\quad\\text{또는}\\quad x=5'], '괄호곱의 전개와 양변 이항 후 인수분해', 5),
  equationItem('\\dfrac{3}{4}x^{2}-\\dfrac{9}{4}x-3=0', 'x=-1,\\ 4', ['4(\\dfrac{3}{4}x^{2}-\\dfrac{9}{4}x-3)=4\\times0', '3x^{2}-9x-12=0', 'x^{2}-3x-4=0', '(x+1)(x-4)=0', 'x=-1\\quad\\text{또는}\\quad x=4'], '분모를 없애고 공통계수로 나누어 인수분해', 5)
];

const formulaCore = (a, b, c) => { const d = gcd(gcd(a, b), c); return `${a / d},${b / d},${c / d}`; };
const existingFormulaCores = new Set();
for (const item of require('./m3-quadratic-solving.cjs').skills.find(skill => skill.id === 'm3-quadratic-solving-formula').make
  ? (() => { const skill = require('./m3-quadratic-solving.cjs').skills.find(row => row.id === 'm3-quadratic-solving-formula'); return Array.from({ length: skill.count }, (_, i) => skill.make(i)); })()
  : []) {
  const match = /\$a=(\d+),\\quad b=(-?\d+),\\quad c=(-?\d+)\$/.exec(item.solution);
  if (match) existingFormulaCores.add(formulaCore(Number(match[1]), Number(match[2]), Number(match[3])));
}
function formulaItem(question, a, b, c, normalizeLines, family, practiceLevel) {
  const d = b * b - 4 * a * c;
  if (d <= 0) throw Error(`formula supplement requires two real distinct roots: ${question}`);
  const [k, r] = sqrtParts(d), denominator = 2 * a, common = gcd(gcd(Math.abs(b), k), denominator) || 1;
  const center = -b / common, radicalCoefficient = k / common, finalDenominator = denominator / common;
  const radicandPart = r === 1 ? String(radicalCoefficient) : `${radicalCoefficient === 1 ? '' : radicalCoefficient}\\sqrt{${r}}`;
  const formula = `x=\\dfrac{${-b}\\pm\\sqrt{${d}}}{${denominator}}`;
  const simplified = `x=${finalDenominator === 1 ? `${center}\\pm${radicandPart}` : `\\dfrac{${center}\\pm${radicandPart}}{${finalDenominator}}`}`;
  const answer = r === 1
    ? `x=${rat(-b - k, denominator)},\\ ${rat(-b + k, denominator)}`
    : simplified;
  const bSq = b < 0 ? `(${b})^{2}` : `${b}^{2}`;
  const cVal = c < 0 ? `(${c})` : String(c);
  const lines = [question, ...normalizeLines, `${poly(a, b, c)}=0`, `a=${a},\\quad b=${b},\\quad c=${c}`,
    `b^{2}-4ac=${bSq}-4\\times${a}\\times${cVal}=${d}`, formula];
  if (k > 1 && r > 1) lines.push(`\\sqrt{${d}}=${k}\\sqrt{${r}}`, simplified);
  else if (formula !== simplified) lines.push(simplified);
  if (r === 1) {
    lines.push(answer);
  }
  return wrap(`다음 이차방정식을 푸시오. $${question}$`, answer, lines, family, practiceLevel);
}
const formulaSpecs = [
  ['(x+1)(x-4)=1', 1, -3, -5, ['x^{2}-3x-4=1', 'x^{2}-3x-5=0'], '괄호곱을 전개하고 상수항을 이항한 뒤 근의 공식', 3],
  ['2x^{2}-1=2(x+3)', 2, -2, -7, ['2x^{2}-1=2x+6', '2x^{2}-2x-7=0'], '우변 괄호를 전개하고 이항한 뒤 근의 공식', 4],
  ['\\dfrac{1}{2}x^{2}+\\dfrac{1}{4}x-\\dfrac{1}{2}=0', 2, 1, -2, ['4(\\dfrac{1}{2}x^{2}+\\dfrac{1}{4}x-\\dfrac{1}{2})=4\\times0'], '분수 계수를 정리한 뒤 근의 공식', 4],
  ['0.2x^{2}+0.6x-0.4=0', 1, 3, -2, ['10(0.2x^{2}+0.6x-0.4)=10\\times0', '2x^{2}+6x-4=0', 'x^{2}+3x-2=0'], '소수 계수를 정수로 바꾼 뒤 근의 공식', 4],
  ['\\dfrac{1}{4}x^{2}+\\dfrac{1}{4}x-\\dfrac{7}{4}=0', 1, 1, -7, ['4(\\dfrac{1}{4}x^{2}+\\dfrac{1}{4}x-\\dfrac{7}{4})=4\\times0'], '분수 계수를 정리해 작은 근호 판별식 계산', 4],
  ['0.2x^{2}+0.1x-0.15=0', 4, 2, -3, ['20(0.2x^{2}+0.1x-0.15)=20\\times0', '4x^{2}+2x-3=0'], '소수 계수 식을 정리해 근의 공식', 5],
  ['\\dfrac{1}{3}x^{2}-\\dfrac{2}{3}x-\\dfrac{1}{3}=0', 1, -2, -1, ['3(\\dfrac{1}{3}x^{2}-\\dfrac{2}{3}x-\\dfrac{1}{3})=3\\times0'], '분수 계수를 없앤 뒤 근의 공식', 4],
  ['0.2x^{2}-0.1x-0.2=0', 2, -1, -2, ['10(0.2x^{2}-0.1x-0.2)=10\\times0'], '소수 계수를 정리해 계수가 1이 아닌 식에 근의 공식', 5],
  ['(x-2)(x+3)+x=6', 1, 2, -12, ['x^{2}+x-6+x=6', 'x^{2}+2x-12=0'], '두 괄호곱과 x항을 정리한 뒤 근의 공식', 5],
  ['0.4x^{2}+0.6x+0.1=0', 4, 6, 1, ['10(0.4x^{2}+0.6x+0.1)=10\\times0', '4x^{2}+6x+1=0'], '소수 계수 정리 후 근의 공식', 5],
  ['(x+2)(x-5)=-2', 1, -3, -8, ['x^{2}-3x-10=-2', 'x^{2}-3x-8=0'], '괄호곱 전개와 상수항 이항 후 근의 공식', 4],
  ['\\dfrac{1}{2}x^{2}-\\dfrac{1}{2}x-2=0', 1, -1, -4, ['2(\\dfrac{1}{2}x^{2}-\\dfrac{1}{2}x-2)=2\\times0'], '분수 계수를 정리해 근의 공식', 4],
  ['0.4x^{2}-0.2x-0.1=0', 4, -2, -1, ['10(0.4x^{2}-0.2x-0.1)=10\\times0', '4x^{2}-2x-1=0'], '소수 계수의 공통인수를 나눈 뒤 근의 공식', 5],
  ['2(x+2)^{2}-x=4', 2, 7, 4, ['2(x^{2}+4x+4)-x=4', '2x^{2}+7x+8=4', '2x^{2}+7x+4=0'], '괄호 제곱을 전개하고 이항한 뒤 근의 공식', 5],
  ['\\dfrac{1}{3}x^{2}+\\dfrac{2}{3}x-\\dfrac{1}{3}=0', 1, 2, -1, ['3(\\dfrac{1}{3}x^{2}+\\dfrac{2}{3}x-\\dfrac{1}{3})=3\\times0'], '분수 계수를 정리해 근의 공식', 4],
  ['0.3x^{2}+0.9x-1.5=0', 1, 3, -5, ['10(0.3x^{2}+0.9x-1.5)=10\\times0', '3x^{2}+9x-15=0', 'x^{2}+3x-5=0'], '소수 계수의 공통인수를 나눈 뒤 근의 공식', 5],
  ['(x-1)(x+4)+2x=0', 1, 5, -4, ['x^{2}+3x-4+2x=0', 'x^{2}+5x-4=0'], '괄호곱과 추가 x항을 정리해 근의 공식', 5]
];
const formulas = [];
const formulaSeen = new Set(existingFormulaCores);
for (const [q, a, b, c, steps, family, level] of formulaSpecs) {
  const key = formulaCore(a, b, c);
  if (formulaSeen.has(key)) continue;
  formulaSeen.add(key);
  formulas.push(formulaItem(q, a, b, c, steps, family, level));
}

module.exports = {
  'm3-radicals-multiply-divide': radicals,
  'm3-polynomials-factor-quadratic': factors,
  'm3-polynomials-expand': expansions,
  'm3-quadratic-solving-factor': factorEquations,
  'm3-quadratic-solving-formula': formulas
};
