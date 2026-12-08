'use strict';

// Original, deterministic practice; no source exam was copied.
function factor(n) {
  const factors = [];
  let rest = n;
  for (let p = 2; p * p <= rest; p++) {
    while (rest % p === 0) { factors.push(p); rest /= p; }
  }
  if (rest > 1) factors.push(rest);
  return factors;
}
function powers(factors) {
  const result = new Map();
  for (const p of factors) result.set(p, (result.get(p) || 0) + 1);
  return result;
}
function power(p, e) { return e === 1 ? String(p) : `${p}^{${e}}`; }
function product(parts) { return parts.join(' \\times '); }
function factorTex(factors) {
  return product([...powers(factors)].map(([p, e]) => power(p, e)));
}
function factorSteps(n) {
  const fs = factor(n);
  let rest = n;
  const lines = [];
  if (fs.length === 1) return [`$${n}$: 소수입니다.`];
  for (let i = 0; i < fs.length - 1; i++) {
    const next = rest / fs[i];
    lines.push(`$${rest}=${product([String(fs[i]), String(next)])}$`);
    rest = next;
  }
  const expanded = product(fs.map(String));
  const compact = factorTex(fs);
  if (fs.length > 2 || expanded !== compact) {
    const expandedLine = `$${n}=${expanded}$`;
    if (!lines.includes(expandedLine)) lines.push(expandedLine);
    if (expanded !== compact) lines.push(`$${expanded}=${compact}$`);
  }
  return lines;
}
function multiplication(parts) {
  if (parts.length === 0) return '1';
  let total = 1;
  const expanded = [];
  for (const [p, e] of parts) for (let i = 0; i < e; i++) expanded.push(p);
  const stages = [product(parts.map(([p,e]) => power(p,e)))];
  if (expanded.length > 1) stages.push(product(expanded.map(String)));
  for (let i = 0; i < expanded.length; i++) {
    total *= expanded[i];
    if (i > 0 && i < expanded.length - 1) stages.push(product([String(total), ...expanded.slice(i + 1).map(String)]));
  }
  stages.push(String(total));
  return stages.filter((x,i) => i === 0 || x !== stages[i-1]).join('$<br>$=');
}
const composites = [];
for (let n = 4; n <= 500; n++) if (factor(n).length > 1) composites.push(n);
const lcmPairs = [];
for (let a = 2; a <= 40; a++) for (let b = a + 1; b <= 40; b++) {
  let x = a, y = b;
  while (y) [x,y] = [y,x % y];
  if (a * b / x <= 360) lcmPairs.push([a,b]);
}
lcmPairs.sort((x,y) => (x[0]+x[1])-(y[0]+y[1]) || x[0]-y[0]);

// GCD practice keeps coprime examples, while giving more space to useful shared-factor cases.
const gcdGroups = { coprime: [], divides: [], sharedTwoPrimeTypes: [], sharedThreePrimeTypes: [] };
for (let a = 2; a <= 50; a++) for (let b = a + 1; b <= 50; b++) {
  let x = a, y = b;
  while (y) [x,y] = [y,x % y];
  if (a * b / x > 600) continue;
  const sharedPrimeTypes = new Set([...factor(a), ...factor(b)]).size;
  if (x === 1) gcdGroups.coprime.push([a,b]);
  else if (x === a) gcdGroups.divides.push([a,b]);
  else if (sharedPrimeTypes >= 3) gcdGroups.sharedThreePrimeTypes.push([a,b]);
  else gcdGroups.sharedTwoPrimeTypes.push([a,b]);
}
for (const group of Object.values(gcdGroups)) group.sort((x,y) => (x[0]+x[1])-(y[0]+y[1]) || x[0]-y[0]);
function sample(group, count) {
  if (group.length < count) throw Error('gcd pair pool too small');
  return Array.from({length:count}, (_,i) => group[Math.floor(i * group.length / count)]);
}
const gcdPairs = [
  ...sample(gcdGroups.coprime, 120),
  ...sample(gcdGroups.divides, 100),
  ...sample(gcdGroups.sharedTwoPrimeTypes, 93),
  ...sample(gcdGroups.sharedThreePrimeTypes, 87)
];
function getPair(index, isGcd) {
  return isGcd ? gcdPairs[index] : lcmPairs[Math.floor(index * lcmPairs.length / 400)];
}
function pairQuestion(index, isGcd) {
  const [a,b] = getPair(index, isGcd);
  const af = factor(a), bf = factor(b), ap = powers(af), bp = powers(bf);
  const primes = [...new Set([...ap.keys(),...bp.keys()])].sort((x,y)=>x-y);
  const chosen = [];
  const lines = [`두 자연수 $${a}$, $${b}$를 각각 소인수분해합니다.`, ...factorSteps(a), ...factorSteps(b)];
  lines.push(isGcd ? '공통인 소인수의 지수 중 작은 지수를 택합니다. 없는 소인수의 지수는 $0$입니다.' : '나오는 모든 소인수의 지수 중 큰 지수를 택합니다. 없는 소인수의 지수는 $0$입니다.');
  for (const p of primes) {
    const ea = ap.get(p) || 0, eb = bp.get(p) || 0;
    const e = isGcd ? Math.min(ea,eb) : Math.max(ea,eb);
    if (e) chosen.push([p,e]);
    lines.push(`$${p}$의 지수: $${ea}$, $${eb}$ 중 ${isGcd ? '작은' : '큰'} 지수는 $${e}$입니다.`);
  }
  const answer = chosen.reduce((n,[p,e])=>n*p**e,1);
  if (isGcd && !chosen.length) lines.push('공통인 소인수가 없으므로 두 수는 서로소입니다.');
  lines.push(`따라서 ${isGcd ? '최대공약수' : '최소공배수'}는 $${multiplication(chosen)}$입니다.`);
  return {question:`두 자연수 $${a}$, $${b}$의 ${isGcd ? '최대공약수' : '최소공배수'}를 구하시오.`, answer:`$${answer}$`, solution:lines.join('<br>'), family:`${isGcd ? 'gcd' : 'lcm'}-${primes.some(p => ap.has(p) && bp.has(p)) ? 'shared' : 'coprime'}-${primes.length}primes`, long:af.length + bf.length + 1 >= 7};
}
module.exports = {
  unitId:'factors', title:'소인수분해', skills:[
    {id:'factors-prime', title:'소인수분해', grade:'M1', make(index) {
      const n = composites[Math.floor(index * composites.length / 400)];
      const fs = factor(n);
      const hasRepeatedPrime = [...powers(fs).values()].some(exponent => exponent > 1);
      const steps = ['작은 소수부터 나누어 소인수의 곱으로 나타냅니다.', ...factorSteps(n)];
      if (hasRepeatedPrime) steps.push('같은 소인수는 거듭제곱으로 나타냈습니다.');
      return {question:`$${n}$의 소인수분해 결과를 구하시오.`, answer:`$${factorTex(fs)}$`, solution:steps.join('<br>'), family:`prime-factorization-${powers(fs).size}primes`, long:fs.length >= 7};
    }},
    {id:'factors-gcd', title:'최대공약수', grade:'M1', make(index) { return pairQuestion(index,true); }},
    {id:'factors-lcm', title:'최소공배수', grade:'M1', make(index) { return pairQuestion(index,false); }}
  ]
};
