'use strict';

const { stage, work, note, reduced, gcd, coefficient, signed, sign, par, linear, line, pair, cases } = require('./middle-drill-format.cjs');

const seed = i => ({ a: 2+i%6, b: 2+Math.floor(i/6), x: i%6-2, y: 2-Math.floor(i/6) });
const relation = i => ['<', '\\le', '>', '\\ge'][i % 4] + ' ';
const flip = operator => ({ '< ': '> ', '> ': '< ', '\\le ': '\\ge ', '\\ge ': '\\le ' })[operator];

function solveInequality(i, negative) {
  const {a, b, x} = seed(i), op = relation(i), coefficient = negative ? -b : b;
  const left = linear(a, b - 4), right = linear(a - coefficient, coefficient*x + b - 4);
  const prompt = left + op + right;
  const answer = 'x' + (negative ? flip(op) : op) + x;
  return work(prompt, answer, [
    `${linear(coefficient,0)}${op}${coefficient*x}`,
    ...(negative ? [note('양변을 음수로 나누면 부등호의 방향이 바뀝니다.')] : []),
    `${par(`${linear(coefficient,0)}\\div${signed(coefficient)}`)}${negative ? flip(op) : op}${par(`${signed(coefficient*x)}\\div${signed(coefficient)}`)}`,
    answer
  ], op);
}
function decimalLinear(a,b) { return linear(a,b).replace(/\d+/g, digits => String(Number(digits)/10)); }
function denominatorFor(n, start) {
  let d = start;
  while (gcd(n,d) !== 1) d++;
  return d;
}
function rationalTerm(n,d,variable) {
  return n%d === 0 ? coefficient(n/d,variable) : reduced(n,d)+variable;
}
function intoIntegers(i, decimal) {
  const {a,b,x} = seed(i), v = i%2 ? -b : b, op = relation(i);
  const value = v*x+a, d = denominatorFor(v, i%3+2);
  const form = decimal
    ? `${decimalLinear(v,a)}${op}${value/10}`
    : `${rationalTerm(v,d,'x')}+${reduced(a,d)}${op}${reduced(value,d)}`;
  const answer = 'x' + (v < 0 ? flip(op) : op) + x;
  return work(form, answer, [
    note(`양변을 ${decimal ? 10 : d}배 하여 ${decimal ? '소수' : '분모'}를 없앱니다.`),
    `${linear(v,a)}${op}${value}`, `${linear(v,0)}${op}${v*x}`,
    ...(v < 0 ? [note('음수로 나누므로 부등호 방향을 바꿉니다.')] : []),
    answer
  ], v < 0 ? '부등호 반대' : '부등호 유지');
}
function system(a,b,c,d,x,y) {
  const lhs = a*x+b*y, rhs = c*x+d*y;
  return { first: `${line(a,b,0)}=${lhs}`, second: `${line(c,d,0)}=${rhs}`, lhs, rhs };
}
function elimination(a,b,c,d,x,y) {
  const { first, second, lhs, rhs } = system(a,b,c,d,x,y);
  const answer = `(x,y)=${pair(x,y)}`;
  const scale = Math.sign(d)*Math.abs(b), subtract = d/scale;
  const coefficient = c-subtract*a;
  return { first, second, lhs, rhs, answer, steps: [
    ...(subtract === 1 ? [] : [note(`첫째 식의 양변을 ${subtract}배 하여 두 식의 y항 계수를 맞춥니다.`),
      `${line(subtract*a, subtract*b,0)}=${subtract*lhs}`]),
    note('둘째 식에서 y항의 계수가 같은 식을 뺍니다.'),
    `${par(line(c,d,0))}-${par(line(subtract*a,subtract*b,0))}=${rhs}-${signed(subtract*lhs)}`,
    `${line(coefficient,0,0)}=${rhs-subtract*lhs}`,
    `x=${x}`,
    `${signed(a)}\\times${signed(x)}${sign(b)}y=${lhs}`,
    `${line(0,b,0)}=${lhs-a*x}`, `y=${y}`, answer
  ] };
}
function scaledSystem(i, decimal) {
  const {a,b,x,y}=seed(i), c=a+1,d=b,g=denominatorFor(b,i%3+2),h=denominatorFor(d,g+1);
  const p=elimination(a,b,c,d,x,y);
  const decimalTerm = (n,variable) => String(n/10)+variable;
  const prompt = decimal
    ? cases(`${decimalTerm(a,'x')}+${decimalTerm(b,'y')}=${p.lhs/10}`, `${decimalTerm(c,'x')}+${decimalTerm(d,'y')}=${p.rhs/10}`)
    : cases(`${rationalTerm(a,g,'x')}+${rationalTerm(b,g,'y')}=${reduced(p.lhs,g)}`,
      `${rationalTerm(c,h,'x')}+${rationalTerm(d,h,'y')}=${reduced(p.rhs,h)}`);
  return work(prompt,p.answer,[
    note(decimal ? '각 식의 양변을 10배 하여 소수를 없앱니다.' :
      `첫째 식의 양변을 ${g}배, 둘째 식의 양변을 ${h}배 하여 분모를 없앱니다.`),
    p.first,p.second,...p.steps
  ]);
}

module.exports = [
  {
    unitId: 'm2-drill-inequalities', title: '중2-1 · 3. 일차부등식', grade: 'M2',
    stages: [
      stage('properties', '부등식의 성질을 적용하여 물음표에 들어갈 부등호 쓰기', 1, i => {
        const op = relation(i), n = 2 + Math.floor(i/4), negative = i % 3 === 0;
        const operation = i % 3, answer = negative ? flip(op) : op;
        const left = operation === 0 ? `-${n}a` : operation === 1 ? `a+${n}` : `\\dfrac{a}{${n}}`;
        const right = operation === 2 ? `\\dfrac{b}{${n}}` : left.replace('a','b');
        return work([`a${op}b`, `${left}\\;?\\;${right}`], answer.trim(), [
          note(operation === 0 ? '양변에 같은 음수를 곱하면 부등호의 방향이 바뀝니다.' :
            operation === 1 ? '양변에 같은 수를 더해도 부등호의 방향은 그대로입니다.' :
              '양변을 같은 양수로 나누어도 부등호의 방향은 그대로입니다.'),
          `${left}${answer}${right}`
        ], ['음수 곱','같은 수 더하기','양수 나눗셈'][operation]);
      }),
      stage('positive-coefficient', '정리한 x의 계수가 양수인 일차부등식 풀기', 2, i => solveInequality(i,false)),
      stage('negative-coefficient', '정리한 x의 계수가 음수인 일차부등식 풀기', 2, i => solveInequality(i,true)),
      stage('brackets', '괄호를 풀어 일차부등식 풀기', 3, i => {
        const {a,b,x}=seed(i), n=i%2 ? -a : a, c=n*x+n*b;
        const op=relation(i), answer='x'+(n<0?flip(op):op)+x, left=`${n}${par(linear(1,b))}`;
        return work(`${left}${op}${c}`,answer,[
          `${linear(n,n*b)}${op}${c}`, `${linear(n,0)}${op}${c-n*b}`,
          ...(n<0?[note('음수로 나누므로 부등호 방향을 바꿉니다.')]:[]),answer
        ], n<0 ? '음의 분배계수' : '양의 분배계수');
      }),
      stage('decimals', '소수를 없앤 뒤 일차부등식 풀기', 3, i => intoIntegers(i,true)),
      stage('fractions', '분모를 없앤 뒤 일차부등식 풀기', 3, i => intoIntegers(i,false))
    ]
  },
  {
    unitId: 'm2-drill-systems', title: '중2-1 · 4. 연립일차방정식', grade: 'M2',
    stages: [
      stage('check-pair', '순서쌍이 두 식을 모두 만족하는지 확인하기', 1, i => {
        const {a,b,x,y}=seed(i), correct=i%3!==0, second=a*x-b*y, test=correct?second:second+1;
        const prompt=cases(`${line(a,b,0)}=${a*x+b*y}`, `${line(a,-b,0)}=${test}`);
        return work([prompt,`(x,y)=${pair(x,y)}`],correct?'\\text{해이다}':'\\text{해가 아니다}',[
          `${a}\\times${signed(x)}+${b}\\times${signed(y)}=${a*x+b*y}`,
          `${a}\\times${signed(x)}-${b}\\times${signed(y)}=${second}`,
          note(correct?'두 식이 모두 성립하므로 주어진 순서쌍은 해입니다.':'둘째 식이 성립하지 않으므로 주어진 순서쌍은 해가 아닙니다.')
        ],correct?'만족':'불만족');
      }),
      stage('substitution', '대입법으로 연립일차방정식 풀기', 2, i => {
        const {a,b,x,y}=seed(i), k=y-a*x, d=b*x+y, answer=`(x,y)=${pair(x,y)}`;
        const second=`${line(b,1,0)}=${d}`;
        return work(cases(`y=${linear(a,k)}`,second),answer,[
          `${linear(b,0)}+${par(linear(a,k))}=${d}`,
          `${linear(a+b,k)}=${d}`,`${linear(a+b,0)}=${d-k}`,`x=${x}`,
          `y=${a}\\times${signed(x)}${sign(k)}`,`y=${y}`,answer
        ]);
      }, { id: 'm2-linear-solving-substitution', accepts: q => q.practiceLevel === 1 }),
      stage('elimination', '가감법으로 연립일차방정식 풀기', 2, i => {
        const {a,b,x,y}=seed(i), d=i%2?2*b:b;
        // Adjust the one case whose x-coefficients would also cancel.
        const c=a+2+Number(d===2*b&&a===2);
        const q=elimination(a,b,c,d,x,y);
        return work(cases(q.first,q.second),q.answer,q.steps,i%2?'계수 맞추기':'바로 빼기');
      }, { id: 'm2-linear-solving-elimination', accepts: q => q.practiceLevel === 1 }),
      stage('brackets', '괄호를 먼저 풀어 연립일차방정식 풀기', 3, i => {
        const {a,b,x,y}=seed(i), p=elimination(a,b,a+1,b,x,y), n=i%2? -a:a;
        const first=`${n}${par(linear(Math.sign(n), b))}+${b}y=${p.lhs+n*b}`;
        return work(cases(first,p.second),p.answer,[
          `${line(a,b,n*b)}=${p.lhs+n*b}`,p.first,...p.steps
        ]);
      }),
      stage('decimals', '소수를 없앤 뒤 연립일차방정식 풀기', 3, i => scaledSystem(i,true)),
      stage('fractions', '분모를 없앤 뒤 연립일차방정식 풀기', 3, i => scaledSystem(i,false)),
      stage('three-expressions', '이어진 세 식을 두 방정식으로 나누어 x, y 구하기', 3, i => {
        const {a,b,x,y}=seed(i), p=elimination(a,b,a+1,b,x,y);
        const prompt=`${line(a,b,0)}=${p.lhs}=${line(a+1,b,-x)}`;
        return work(prompt,p.answer,[
          cases(p.first, `${line(a+1,b,-x)}=${p.lhs}`),p.second,...p.steps
        ]);
      }),
      stage('solution-type', '연립일차방정식의 해가 없거나 무수히 많은지 판단하기', 3, i => {
        const {a,b}=seed(i), c=a+b, k=2+Math.floor(i/8), equal=i%2===0;
        const constant=k*c+(equal?0:1), contradiction=constant-k*c;
        const answer=equal?'\\text{해가 무수히 많다}':'\\text{해가 없다}';
        return work(cases(`${line(a,-b,0)}=${c}`,`${line(k*a,-k*b,0)}=${constant}`),answer,[
          `${line(a,-b,0)}=${c}`, `${line(a,-b,0)}=${reduced(constant,k)}`,
          `0=${reduced(contradiction,k)}`,
          note(equal?'두 식이 같으므로 첫째 식을 만족하는 모든 순서쌍이 해입니다.':'같은 좌변이 서로 다른 값과 같을 수 없으므로 해가 없습니다.')
        ],equal?'무수히 많은 해':'해 없음');
      })
    ]
  }
];
