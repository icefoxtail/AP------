'use strict';

// 2022 revised middle-school mathematics: square roots and their operations.
// Original deterministic exercises for reading and simplifying radicals.
const bases = [2,3,5,6,7,10,11,13,14,15];
const perfectRoots = Array.from({length:17}, (_, index) => index);
const introductoryPairs = [
  [2,2],[3,2],[5,2],[6,2],[7,2],[10,2],[11,2],[13,2],[14,2],[15,2],
  [2,3],[3,3],[5,3],[6,3],[7,3],[10,3],[11,3],[13,3],[14,3],[15,3],
  [2,4],[3,4],[5,4],[6,4],[7,4],
  [2,5],[3,5],[5,5],[6,5],[7,5]
];
const extractionPairs = [
  ...introductoryPairs,
  [2,6],[3,6],[5,6],[6,6],[7,6],
  [2,7],[3,7],
  [2,8],[3,8],
  [2,9],[3,9],
  [2,10],[2,11],[2,12]
];
const insidePairs = [2,3,4].flatMap(k => [2,3,5,6,7].map(r => [r,k]));
const practiceStageSizes = [50,50,50,50,50];
const totalPracticeStock = practiceStageSizes.reduce((sum,size)=>sum+size,0);
const root = n => `\\sqrt{${n}}`;
const coeff = (n, r) => n===0 ? '0' : `${n===1?'':n===-1?'-':n}${root(r)}`;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const m=s=>`$${s}$`;
function item(expr,answer,steps,family,level,instruction='다음을 간단히 하시오.') {
  return {question:`${instruction} ${m(expr)}`,answer:m(answer),solution:steps.map(m).join('<br>'),family,long:steps.length>=7,practiceLevel:level};
}
function position(index) {
  if(!Number.isInteger(index)||index<0||index>=totalPracticeStock) throw RangeError(`index 0..${totalPracticeStock-1}`);
  let j=index;
  for(let level=1;level<=practiceStageSizes.length;level++){
    const size=practiceStageSizes[level-1];
    if(j<size)return {level,r:bases[j%bases.length],k:Math.floor(j/bases.length)+2};
    j-=size;
  }
  throw RangeError('practice index out of range');
}
function squareValue(i) {
  const n = perfectRoots[i];
  const expr = root(n * n);
  const answer = String(n);
  return item(expr, answer, [expr, `=${root(`${n}^{2}`)}`, `=${answer}`], '완전제곱수의 근호 값', 1, '다음 값을 구하시오.');
}
function simplify(i) {
  const [r,k] = extractionPairs[i];
  const square = k * k;
  const expr = root(square * r);
  const answer = coeff(k,r);
  const steps = [expr, `=${root(`${square}\\times${r}`)}`, `=${root(square)}\\times${root(r)}`, `=${answer}`];
  return item(expr, answer, steps, '근호 밖으로 제곱인수 꺼내기', k <= 5 && square * r <= 100 ? 1 : 2);
}
function toSingleRoot(i) {
  const [r,k] = insidePairs[i];
  const square = k * k;
  const expr = coeff(k,r);
  const answer = root(square * r);
  const steps = [expr, `=${root(`${k}^{2}`)}\\times${root(r)}`, `=${root(square)}\\times${root(r)}`,
    `=${root(`${square}\\times${r}`)}`, `=${answer}`];
  return item(expr, answer, steps, '양의 계수를 근호 안으로 넣기', 2, '다음을 하나의 근호로 나타내시오.');
}
function add(i) {
  const {level,r,k}=position(i), a=coeff(k,r), b=root(r); let expr,steps,result;
  if(level===1){expr=`${a}+${b}`;result=k+1;steps=[expr,`=(${k}+1)${b}`,`=${coeff(result,r)}`];}
  if(level===2){expr=`${a}-${b}`;result=k-1;steps=[expr,`=(${k}-1)${b}`,`=${coeff(result,r)}`];}
  if(level===3){expr=`${root(4*r)}+${a}`;result=k+2;steps=[expr,`=${root(`4\\times${r}`)}+${a}`,`=2${b}+${a}`,`=(2+${k})${b}`,`=${coeff(result,r)}`];}
  if(level===4){expr=`${root(4*r)}+${root(9*r)}+${a}`;result=k+5;steps=[expr,`=${root(`4\\times${r}`)}+${root(9*r)}+${a}`,`=2${b}+${root(9*r)}+${a}`,`=2${b}+${root(`9\\times${r}`)}+${a}`,`=2${b}+3${b}+${a}`,`=(2+3+${k})${b}`,`=${coeff(result,r)}`];}
  if(level===5){expr=`${root(9*r)}-${root(4*r)}+${a}`;result=k+1;steps=[expr,`=${root(`9\\times${r}`)}-${root(4*r)}+${a}`,`=3${b}-${root(4*r)}+${a}`,`=3${b}-${root(`4\\times${r}`)}+${a}`,`=3${b}-2${b}+${a}`,`=(3-2+${k})${b}`,`=${coeff(result,r)}`];}
  const family=['동류 근호의 덧셈','동류 근호의 뺄셈','제곱수배 근호를 간단히 하여 덧셈','두 제곱수배 근호를 간단히 하여 덧셈','제곱수배 근호를 간단히 하여 뺄셈 후 덧셈'][level-1];
  return item(expr,coeff(result,r),steps,family,level);
}

function squareParts(n) {
 let k=1;
 for(let j=2;j*j<=n;j++) if(n%(j*j)===0) k=j;
 return [k,n/(k*k)];
}
function reducedRadical(n,d=1) {
 const [outer,inner]=squareParts(n), divisor=gcd(outer,d);
 const k=outer/divisor, den=d/divisor;
 const numerator=inner===1 ? String(k) : coeff(k,inner);
 return den===1 ? numerator : `\\dfrac{${numerator}}{${den}}`;
}
const multiplicationItems = [];
function push(expr, answer, work, family, level) {
 const steps=[expr,...work.map(step=>'='+step),'='+answer];
 multiplicationItems.push(item(expr,answer,steps.filter((step,i)=>step!==steps[i-1]),family,level));
}
const basicRadicands = [2,3,5,6,7,8,10,11];
for(const [i,a] of basicRadicands.entries()) for(const b of basicRadicands.slice(i)) {
 const result=reducedRadical(a*b);
 push(`${root(a)}\\times${root(b)}`,result,[`${root(a*b)}`],'근호끼리 곱하기',1);
}
for(const r of bases) for(const k of [2,3,4,9]) {
 if(k===4||k===9) {
  const top=r*k*k;
  push(`${root(top)}\\div${root(r)}`,String(k),[`\\sqrt{\\dfrac{${top}}{${r}}}`,`${root(k*k)}`],'근호 안에서 나누기',2);
 } else if(!Number.isInteger(Math.sqrt(r*k))) {
  push(`${root(r*k)}\\div${root(r)}`,root(k),[`\\sqrt{\\dfrac{${r*k}}{${r}}}`,`${root(k)}`],'근호끼리 나누어 무리수 몫 구하기',2);
 }
 const other=r===2?6:2;
 const result=reducedRadical(k*k*r*other);
 push(`${coeff(k,r)}\\times${root(other)}`,result,[`${coeff(k,r*other)}`],'계수와 근호를 각각 곱하기',2);
}
for(const d of [2,3,5,6,7,10]) for(let n=2;n<=6;n++) {
 const result=reducedRadical(n*n*d,d);
 push(`\\dfrac{${n}}{${root(d)}}`,result,[`\\dfrac{${n}\\times${root(d)}}{${root(d)}\\times${root(d)}}`,`\\dfrac{${coeff(n,d)}}{${d}}`],'분모의 근호를 곱하여 유리화',3);
 if (n % 2 === 0) {
  const weighted = reducedRadical(n*n*d,2*d);
  push(`\\dfrac{${n}}{2${root(d)}}`,weighted,[
   `\\dfrac{${n}\\times${root(d)}}{2${root(d)}\\times${root(d)}}`,
   `\\dfrac{${coeff(n,d)}}{${2*d}}`
  ],'계수가 있는 분모의 유리화',3);
 }
}
for(const d of [2,3,5,6,7,10,11,13]) for(const a of [2,3,5,6,7,10,11,13]) {
 if(a===d || a%d===0) continue;
 const result=reducedRadical(a*d,d);
 push(`\\dfrac{${root(a)}}{${root(d)}}`,result,[`\\dfrac{${root(a)}\\times${root(d)}}{${root(d)}\\times${root(d)}}`,`\\dfrac{${root(a*d)}}{${d}}`],'서로 다른 근호의 분수를 유리화',4);
 const k=2+a%3;
 const resultWithCoefficient=reducedRadical(k*k*a*d,2*d);
 push(`\\dfrac{${coeff(k,a)}}{2${root(d)}}`,resultWithCoefficient,[`\\dfrac{${coeff(k,a)}\\times${root(d)}}{2${root(d)}\\times${root(d)}}`,`\\dfrac{${coeff(k,a*d)}}{${2*d}}`],'계수가 있는 근호의 분수를 유리화',5);
}
function multiply(i) { return multiplicationItems[i]; }
module.exports = {
  unitId:'m3-radicals',
  title:'제곱근의 계산',
  skills:[
    ['square-value', '제곱근의 값', squareValue, perfectRoots.length],
    ['simplify', '근호 밖으로 꺼내기', simplify, extractionPairs.length],
    ['to-single-root', '근호 안으로 넣기', toSingleRoot, insidePairs.length],
    ['add-subtract', '근호의 덧셈과 뺄셈', add, totalPracticeStock],
    ['multiply-divide', '근호의 곱셈과 나눗셈', multiply, multiplicationItems.length]
  ].map(([slug,title,make,count])=>({id:`m3-radicals-${slug}`,title,grade:'M3',count,make}))
};
