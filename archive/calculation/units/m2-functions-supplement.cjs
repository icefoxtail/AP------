'use strict';

// Direct values, inverse values, and unknown coefficients are different exercises.
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
function fraction(n, d = 1) {
  if (d < 0) { n = -n; d = -d; }
  const divisor = gcd(n, d);
  return { n: n / divisor, d: d / divisor };
}
const display = ({n, d}) => d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
const par = text => String(text).startsWith('-') ? `(${text})` : String(text);
const sign = n => n === 0 ? '' : n < 0 ? String(n) : '+' + n;
const productFactors = (a, b) => a === 1 ? String(b) : b === 1 ? String(a) : `${a}\\times${b}`;
const term = (n, x) => n === 0 ? '' : n === 1 ? x : n === -1 ? '-' + x : String(n) + x;
const f = arg => `f(${arg})`;
const item = (given, conditions, target, answer, steps, family, practiceLevel) => {
  const givens = [given, ...conditions].map(line => `$${line}$`).join(', ');
  const solution = steps.filter((step, i) => step !== steps[i - 1]);
  return {
    question: `${givens}일 때 $${target}$의 값을 구하시오.`,
    answer: `$${answer}$`,
    solution: solution.map(line => `$${line}$`).join('<br>'),
    family, long: solution.length >= 7, practiceLevel
  };
};

function evaluation(m, b, input, label = f(display(input))) {
  const product = fraction(m.n * input.n, m.d * input.d);
  const answer = fraction(product.n + b * product.d, product.d);
  const tail = sign(b);
  const lines = [`${label}=${par(display(m))}\\times${par(display(input))}${tail}`];
  if (m.d !== 1 || input.d !== 1) {
    const numerator = productFactors(Math.abs(m.n), Math.abs(input.n));
    const denominator = productFactors(m.d, input.d);
    lines.push(`=${product.n < 0 ? '-' : ''}\\frac{${numerator}}{${denominator}}${tail}`);
    lines.push(`=${product.n < 0 ? '-' : ''}\\frac{${Math.abs(m.n * input.n)}}{${m.d * input.d}}${tail}`);
    const divisor = gcd(m.n * input.n, m.d * input.d);
    if (divisor > 1) lines.push(`=${product.n < 0 ? '-' : ''}\\frac{${Math.abs(m.n * input.n)}\\div${divisor}}{${m.d * input.d}\\div${divisor}}${tail}`);
  }
  lines.push(`=${display(product)}${tail}`);
  if (b && product.d > 1) {
    lines.push(`=${display(product)}${b < 0 ? '-' : '+'}\\frac{${productFactors(Math.abs(b), product.d)}}{${product.d}}`);
    lines.push(`=\\frac{${product.n}${b < 0 ? '-' : '+'}${Math.abs(b) * product.d}}{${product.d}}`);
  }
  if (b) lines.push(`=${display(answer)}`);
  return { answer, lines };
}

function inverse(m, b, x) {
  const y = m * x + b, given = `f(x)=${term(m,'x')}${sign(b)}`;
  const expression = term(m,'a');
  return item(given, [`f(a)=${y}`], 'a', String(x), [
    `f(a)=${expression}${sign(b)}`, `${expression}${sign(b)}=${y}`,
    `${expression}=${y}${sign(-b)}`, `${expression}=${y - b}`,
    `\\frac{${expression}}{${m}}=\\frac{${y - b}}{${m}}`, `a=${x}`
  ], '함숫값을 만족시키는 입력 찾기', 3);
}

function difference(m, b, p, q) {
  const given = `f(x)=${term(m,'x')}${sign(b)}`;
  const left = evaluation(fraction(m), b, fraction(p));
  const right = evaluation(fraction(m), b, fraction(q));
  const result = left.answer.n - right.answer.n;
  return item(given, [], `${f(p)}-${f(q)}`, String(result), [
    ...left.lines, ...right.lines,
    `${f(p)}-${f(q)}=${left.answer.n}-${par(right.answer.n)}`, `=${result}`
  ], '두 함숫값의 차', 3);
}

function oneCondition(m, b, p, q, missingSlope) {
  const y = m * p + b, target = f(display(q));
  const given = missingSlope ? `f(x)=ax${sign(b)}` : `f(x)=${term(m,'x')}+b`;
  const lines = missingSlope ? [
    `f(${p})=a\\times${par(p)}${sign(b)}`,
    `${term(p,'a')}${sign(b)}=${y}`,
    `${term(p,'a')}=${y}${sign(-b)}`,
    `${term(p,'a')}=${y-b}`,
    `\\frac{${term(p,'a')}}{${p}}=\\frac{${y-b}}{${p}}`, `a=${m}`
  ] : [
    `f(${p})=${par(m)}\\times${par(p)}+b`,
    `${m*p}+b=${y}`,
    `b=${y}${sign(-m*p)}`,
    `b=${b}`
  ];
  const evaluated = evaluation(fraction(m), b, q, target);
  return item(given, [`f(${p})=${y}`], target, display(evaluated.answer), [
    ...lines, `f(x)=${term(m,'x')}${sign(b)}`, ...evaluated.lines
  ], missingSlope ? '한 함숫값으로 기울기 구해 대입' : '한 함숫값으로 상수항 구해 대입', 4);
}

function twoConditions(m, b, p, q, r) {
  const firstProduct = m.n * p / m.d, secondProduct = m.n * q / m.d;
  const u = firstProduct + b, v = secondProduct + b;
  const delta = q - p, diff = v - u, div = gcd(diff, delta);
  const pTerm = term(p, 'a'), qTerm = term(q, 'a');
  const target = f(display(r));
  const evaluated = evaluation(m, b, r, target);
  const slope = m.d === 1 ? term(m.n,'x') : display(m) + 'x';
  const steps = [
    `f(${p})=a\\times${par(p)}+b`, `${pTerm}+b=${u}`,
    `f(${q})=a\\times${par(q)}+b`, `${qTerm}+b=${v}`,
    `(${qTerm}+b)-(${pTerm}+b)=${v}${sign(-u)}`,
    `${term(delta,'a')}=${diff}`,
    `\\frac{${term(delta,'a')}}{${delta}}=\\frac{${diff}}{${delta}}`
  ];
  if (m.d !== 1 && div > 1) steps.push(`a=\\frac{${diff}\\div${div}}{${delta}\\div${div}}`);
  steps.push(
    `a=${display(m)}`, `${par(display(m))}\\times${par(p)}+b=${u}`,
    `${firstProduct}+b=${u}`, `b=${u}${sign(-firstProduct)}`, `b=${b}`,
    `f(x)=${slope}${sign(b)}`, ...evaluated.lines
  );
  const family = m.d > 1 ? '두 함숫값과 분수 기울기' : r.d > 1 ? '두 함숫값과 분수 입력' : '두 함숫값에서 정수 입력까지';
  return item('f(x)=ax+b', [`f(${p})=${u}`, `f(${q})=${v}`], target,
    display(evaluated.answer), steps, family, 5);
}

// The rows vary the actual knowns and target. They are bounded deliberately.
const inverseRows = [[2,3,-3],[-3,2,3],[4,-5,2],[-2,-3,-4],[3,-1,5],[2,-5,-5],
  [-4,1,-2],[3,4,-2],[-3,5,-1],[-2,4,4],[2,-2,5],[4,3,-1]];
const differenceRows = [[2,1,3,-2],[-3,4,-1,2],[3,-2,1,-3],[-2,5,5,2],[4,-3,-1,-3],
  [2,4,-3,1],[-3,-2,2,-1],[3,2,-2,3],[-2,-1,1,-4],[4,1,2,-2],[-2,2,3,5],[3,3,-1,2]];
const conditionRows = [[2,4,3,-3,1],[-3,5,-2,3,1],[3,-4,2,-1,2],[-2,-3,-3,1,2],
  [4,1,2,-1,2],[2,-5,-3,5,1],[-4,3,2,-3,2],[3,4,-2,1,3],[-2,5,4,-3,1],
  [2,-1,5,-1,3],[-3,-2,3,2,1],[4,-3,-2,1,4],[3,1,-4,2,3],[-2,-1,3,-3,2],
  [3,-5,3,-2,1],[-4,-1,2,3,2],[2,5,3,4,1],[-3,3,-3,-5,1]];
const twoConditionRows = [[2,1,3,-4,2,-1,2],[-3,1,4,-1,2,3,1],[3,2,-2,-2,2,-3,1],
  [-1,2,3,-4,2,3,1],[3,1,-1,-2,1,1,2],[-2,1,5,-1,3,-2,1],[1,2,-4,-2,4,-3,2],
  [2,1,-3,1,4,1,2],[-3,2,4,-4,-2,2,1],[2,1,5,-3,-1,4,1],[-1,1,3,-4,5,-1,2],
  [3,1,2,-1,3,-2,1],[1,2,4,-2,2,-1,1],[-2,1,-4,-3,-2,1,2],[-3,1,2,1,5,-1,3],
  [2,1,4,-2,3,1,1],[-1,2,-3,-4,4,2,1],[3,2,1,-2,2,1,1],[-2,1,1,-4,3,-3,2],
  [-3,1,-2,-2,1,5,1],[1,2,2,2,4,-1,2],[-2,1,2,1,3,-4,1],[3,1,-4,-3,2,1,3],
  [-3,2,-1,-2,4,3,1],[1,1,-3,-4,2,3,1],[-2,1,3,-3,1,-1,4],[2,1,-1,-2,1,4,1],
  [-1,2,1,-4,-2,3,2],[3,2,-3,-2,4,-3,2],[-3,1,-5,-2,1,2,1],[2,1,-5,-1,2,-3,1],
  [1,1,4,-4,-1,1,2]];

module.exports = {
  'm2-linear-functions-evaluate': [
    ...inverseRows.map(row => inverse(...row)),
    ...differenceRows.map(row => difference(...row)),
    ...conditionRows.flatMap(([m,b,p,n,d]) => [true,false].map(slope => oneCondition(m,b,p,fraction(n,d),slope))),
    ...twoConditionRows.map(([n,d,b,p,q,rn,rd]) => twoConditions(fraction(n,d),b,p,q,fraction(rn,rd)))
  ]
};
