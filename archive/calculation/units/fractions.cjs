'use strict';

// Original practice items. Prerequisite: elementary equivalent fractions and
// the four operations on positive fractions; no source problem is copied.
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const lcm = (a, b) => a / gcd(a, b) * b;
const f = (a, b) => `\\dfrac{${a}}{${b}}`;
const math = s => `$${s}$`;
const lines = xs => xs.map(math).join('<br>');
const simplified = (n, d) => {
  if (n === 0) return '0';
  const g = gcd(n, d), a = n / g, b = d / g;
  return b === 1 ? String(a) : f(a, b);
};
// Display the division of both parts before evaluating a reduction.
function reduceLines(n, d) {
  if (n === 0) return ['=0'];
  const g = gcd(n, d);
  if (g === 1) return d === 1 ? [`=${n}`] : [];
  return [`=${f(`${n}\\div ${g}`, `${d}\\div ${g}`)}`, `=${simplified(n, d)}`];
}
// A stable shuffle keeps small values and forms mixed across the 400 items.
function shuffle(a, seed) {
  a = a.slice(); let state = seed >>> 0;
  for (let i = a.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1); [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function balanced(groups) {
  const shuffled = groups.map((g, i) => shuffle(g, 1907 + i * 101));
  const out = [];
  for (let i = 0; out.length < 400; i++) {
    for (const group of shuffled) if (i < group.length && out.length < 400) out.push(group[i]);
    if (i >= Math.max(...shuffled.map(g => g.length))) throw Error('fraction pool too small');
  }
  return out;
}
const kind = (b, d) => b === d ? 0 : (b % d === 0 || d % b === 0 ? 1 : 2);
const pairs = [[], [], []];
for (let b = 2; b <= 12; b++) for (let d = 2; d <= 12; d++)
  for (let a = 1; a < b; a++) for (let c = 1; c < d; c++)
    if (lcm(b,d) <= 60) pairs[kind(b, d)].push([a, b, c, d]);
const commonPairs = balanced(pairs.filter((_, i) => i !== 0));
const addPairs = balanced(pairs);
const subPairs = balanced(pairs.map(group => group.filter(([a,b,c,d]) => a*d > c*b)));
const reductions = [];
for (let d = 2; d <= 16; d++) for (let n = 1; n < d; n++) if (gcd(n,d) === 1)
  for (let m = 2; m <= 8; m++) reductions.push([n*m,d*m]);
const reductionPool = shuffle(reductions, 12345).slice(0,400);
const products = [];
for (let b = 2; b <= 12; b++) for (let d = 2; d <= 12; d++)
  for (let a = 1; a < b; a++) for (let c = 1; c < d; c++)
    products.push([a,b,c,d]);
const productPool = shuffle(products.filter(([a,b,c,d]) => b*d/gcd(a*c,b*d) <= 60), 8123).slice(0,400);
const divisionPool = shuffle(products.filter(([a,b,c,d]) => b*c/gcd(a*d,b*c) <= 60), 9317).slice(0,400);

function commonLine(a, b, target) {
  const k = target / b;
  return k === 1 ? [] : [`=${f(`${a}\\times ${k}`, `${b}\\times ${k}`)}`, `=${f(a*k,target)}`];
}
function addSteps(a,b,c,d,op) {
  const t = lcm(b,d), x = t/b, y = t/d;
  const expr = `${f(a,b)}${op}${f(c,d)}`;
  const n1 = a*x, n2 = c*y, n = op === '+' ? n1+n2 : n1-n2;
  const s = [expr];
  if (x !== 1) s.push(`=${f(`${a}\\times ${x}`,`${b}\\times ${x}`)}${op}${f(c,d)}`, `=${f(n1,t)}${op}${f(c,d)}`);
  if (y !== 1) s.push(`=${f(n1,t)}${op}${f(`${c}\\times ${y}`,`${d}\\times ${y}`)}`, `=${f(n1,t)}${op}${f(n2,t)}`);
  s.push(`=${f(`${n1}${op}${n2}`,t)}`, `=${f(n,t)}`, ...reduceLines(n,t));
  return {s, answer:simplified(n,t)};
}
function multiplySteps(a,b,c,d) {
  const n = a*c, den = b*d;
  return {s:[`${f(a,b)}\\times ${f(c,d)}`, `=${f(`${a}\\times ${c}`,`${b}\\times ${d}`)}`, `=${f(n,den)}`, ...reduceLines(n,den)], answer:simplified(n,den)};
}
function divisionSteps(a,b,c,d) {
  const n=a*d, den=b*c;
  return {s:[`${f(a,b)}\\div ${f(c,d)}`, `=${f(a,b)}\\times ${f(d,c)}`, `=${f(`${a}\\times ${d}`,`${b}\\times ${c}`)}`, `=${f(n,den)}`, ...reduceLines(n,den)], answer:simplified(n,den)};
}
const mixedGroups = [[],[],[]];
for (let b=2; b<=9; b++) for (let a=1; a<b; a++)
  for (let d=2; d<=8; d++) for (let c=1; c<d; c++)
    for (let h=2; h<=6; h++) for (let e=1; e<h; e++) {
      const n=c*e, den=d*h, g=gcd(n,den), pn=n/g, pd=den/g;
      if (pd <= 12 && lcm(b,pd) <= 60) mixedGroups[kind(b,pd)].push([a,b,c,d,e,h]);
    }
const mixedPool = balanced(mixedGroups);
function mixedSteps(a,b,c,d,e,h,op) {
  const n=c*e, den=d*h, g=gcd(n,den), pn=n/g, pd=den/g;
  const prefix=f(a,b), s=[`${prefix}${op}${f(c,d)}\\times ${f(e,h)}`, `=${prefix}${op}${f(`${c}\\times ${e}`,`${d}\\times ${h}`)}`, `=${prefix}${op}${f(n,den)}`];
  if (g>1) s.push(`=${prefix}${op}${f(`${n}\\div ${g}`,`${den}\\div ${g}`)}`, `=${prefix}${op}${pd===1 ? pn : f(pn,pd)}`);
  const t=lcm(b,pd), x=t/b, y=t/pd;
  if (x!==1) s.push(`=${f(`${a}\\times ${x}`,`${b}\\times ${x}`)}${op}${f(pn,pd)}`, `=${f(a*x,t)}${op}${f(pn,pd)}`);
  if (y!==1) s.push(`=${f(a*x,t)}${op}${f(`${pn}\\times ${y}`,`${pd}\\times ${y}`)}`, `=${f(a*x,t)}${op}${f(pn*y,t)}`);
  const result=op==='+'?a*x+pn*y:a*x-pn*y;
  s.push(`=${f(`${a*x}${op}${pn*y}`,t)}`, `=${f(result,t)}`, ...reduceLines(result,t));
  return {s,answer:simplified(result,t)};
}
function item(question, answer, solution, family) {
  return {question:question.includes('$')?question:math(question),answer:math(answer),solution,family,long:solution.split('<br>').filter(line=>line.includes('$')).length>=7};
}
const pairFamily = (b,d) => ['같은 분모','한 분모가 다른 분모의 배수','서로 다른 분모의 최소공배수'][kind(b,d)];
function skill(id,title,pool,make) {
  return {id:`fractions-${id}`,title,grade:'M1_PREP',make(index) {
    if (!Number.isInteger(index) || index<0 || index>=400) throw RangeError('fraction index must be 0..399');
    return make(...pool[index],index);
  }};
}
module.exports = {unitId:'fractions',title:'중1 준비 · 분수',skills:[
  skill('reduce','약분',reductionPool,(a,b)=>item(`${math(f(a,b))}를 약분하여 기약분수로 나타내시오.`,simplified(a,b),lines([f(a,b),...reduceLines(a,b)]),b/gcd(a,b)===1?'이미 기약분수':'공약수로 나누어 약분')),
  skill('common','통분',commonPairs,(a,b,c,d)=>{
    const t=lcm(b,d), left=[f(a,b),...commonLine(a,b,t)],right=[f(c,d),...commonLine(c,d,t)];
    return item(`두 분수 ${math(f(a,b))}, ${math(f(c,d))}를 통분하시오.`,`${f(a*t/b,t)},\\quad ${f(c*t/d,t)}`,`첫째 분수<br>${lines(left)}<br>둘째 분수<br>${lines(right)}`,pairFamily(b,d));
  }),
  skill('add','덧셈',addPairs,(a,b,c,d)=>{const r=addSteps(a,b,c,d,'+');return item(`${f(a,b)}+${f(c,d)}`,r.answer,lines(r.s),pairFamily(b,d));}),
  skill('subtract','뺄셈',subPairs,(a,b,c,d)=>{const r=addSteps(a,b,c,d,'-');return item(`${f(a,b)}-${f(c,d)}`,r.answer,lines(r.s),pairFamily(b,d));}),
  skill('multiply','곱셈',productPool,(a,b,c,d)=>{const r=multiplySteps(a,b,c,d);return item(`${f(a,b)}\\times ${f(c,d)}`,r.answer,lines(r.s),gcd(a*c,b*d)>1?'곱한 뒤 약분':'기약인 곱');}),
  skill('divide','나눗셈',divisionPool,(a,b,c,d)=>{const r=divisionSteps(a,b,c,d);return item(`${f(a,b)}\\div ${f(c,d)}`,r.answer,lines(r.s),gcd(a*d,b*c)>1?'역수로 곱한 뒤 약분':'역수로 곱하여 기약');}),
  skill('mixed','혼합계산',mixedPool,(a,b,c,d,e,h,index)=>{const op=index%2===1&&a*d*h>c*e*b?'-':'+',r=mixedSteps(a,b,c,d,e,h,op);return item(`${f(a,b)}${op}${f(c,d)}\\times ${f(e,h)}`,r.answer,lines(r.s),`곱셈 후 ${op==='+'?'덧셈':'뺄셈'} · ${pairFamily(b,d*h/gcd(c*e,d*h))}`);})
]};
