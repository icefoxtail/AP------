'use strict';
// Original deterministic exercises. Repeating blocks always have their minimal period.
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(n,d)=>`${n<0?'-':''}\\dfrac{${Math.abs(n)}}{${d}}`;
const math=s=>`$${s}$`;
const subjectParticle=n=>'013678'.includes(String(n).slice(-1))?'이':'가';
const lines=a=>a.map(s=>s[0]==='@'?s.slice(1):math(s)).join('<br>');
const fmt = (whole, prefix, cycle) => {
 const dot = digit => `\\dot{${digit}}`;
 const marked = cycle.length === 1 ? dot(cycle) : dot(cycle[0]) + cycle.slice(1, -1) + dot(cycle.at(-1));
 return `${whole}.${prefix}${marked}`;
};
const reduce=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):frac(n,d)};
function buildPool(){
 const levels=[[],[],[],[],[]],seen=new Set();
 const specs=[
  {prefixLength:0,cycleLength:1,wholeMax:2,limit:48},
  {prefixLength:0,cycleLength:2,wholeMax:2,limit:64},
  {prefixLength:1,cycleLength:1,wholeMax:2,limit:64},
  {prefixLength:0,cycleLength:3,wholeMax:2,limit:64},
  {prefixLength:1,cycleLength:2,wholeMax:2,limit:64}
 ];
 for(let level=1;level<=5;level++) {
  const {prefixLength,cycleLength,wholeMax,limit}=specs[level-1];
  const maxPrefix=10**prefixLength, maxCycle=10**cycleLength;
  for(let whole=0;whole<=wholeMax;whole++) for(let p=0;p<maxPrefix;p++) for(let r=1;r<maxCycle;r++) {
   const cycle=String(r).padStart(cycleLength,'0');
   if ((cycleLength===2 && cycle[0]===cycle[1]) || /^9+$/.test(cycle)) continue;
   const prefix=prefixLength?String(p).padStart(prefixLength,'0'):'';
   if(level===2&&prefix===cycle)continue;
   const den=10**prefixLength*(10**cycleLength-1);
   const num=whole*den+p*(10**cycleLength-1)+r;
   const canonical=decimalParts(num,den);
   if(!canonical||canonical.prefix!==prefix||canonical.cycle!==cycle)continue;
   if(den/gcd(num,den)>=100)continue;
   for(const sign of [1,-1]) {
    const g=gcd(num,den),key=`${sign*num/g}/${den/g}`;
    if(seen.has(key))continue;seen.add(key);
    levels[level-1].push({whole,prefix,cycle,num,den,sign,level});
   }
  }
  levels[level-1]=levels[level-1].slice(0,limit);
  if(levels[level-1].length!==limit)throw Error(`INSUFFICIENT_RECURRING_STOCK:${level}:${levels[level-1].length}/${limit}`);
 }
 return levels.flat();
}
const pool=buildPool();
function decimalParts(n, d) {
 const seen = new Map(), digits = [], remainders = [];
 let remainder = n % d;
 while (remainder && !seen.has(remainder)) {
  seen.set(remainder, digits.length);
  remainders.push(remainder);
  remainder *= 10;
  digits.push(Math.floor(remainder / d));
  remainder %= d;
 }
 const start = seen.get(remainder), cycleStartRemainder = remainder;
 return start === undefined ? null : {
  whole: Math.floor(n / d), prefix: digits.slice(0, start).join(''), cycle: digits.slice(start).join(''),
  cycleStartRemainder, remainderTrail: [...remainders, cycleStartRemainder]
 };
}
const decimalPool = [];
for (const den of [3,6,7,9,11,12,15,18,22,26,30,33,37,39,42,45,55,63,66,70,77,78,84,90,91,99]) {
 for (let num = 1; num < den * 2; num++) {
  if (gcd(num, den) !== 1) continue;
  const parts = decimalParts(num, den);
  if (!parts || parts.cycle.length > 6) continue;
  const {prefix, cycle} = parts;
  const level = !prefix && cycle.length === 1 ? 1
   : !prefix && cycle.length === 2 ? 2
   : prefix && cycle.length === 1 ? 3
   : !prefix ? 4 : 5;
  for (const sign of [1, -1]) decimalPool.push({...parts, num, den, sign, level});
 }
}
function stepsToFraction(c){
 const {whole,prefix,cycle,num,den,sign}=c;
 const p=prefix.length,r=cycle.length,scale=10**p,shift=10**(p+r),factor=10**r-1;
 const plain=fmt(whole,prefix,cycle), body=fmt(whole*scale+(prefix?Number(prefix):0),'',cycle);
 const shifted=fmt((whole*scale+(prefix?Number(prefix):0))*10**r+Number(cycle),'',cycle);
 const subtract=whole*scale*factor+(prefix?Number(prefix):0)*factor+Number(cycle);
 const s=sign<0?['@부호를 제외한 순환소수를 x로 놓습니다.',`x=${plain}`]:[`x=${plain}`];
 if(p) s.push(`${scale}x=${body}`);
 s.push(`${shift}x=${shifted}`,`${shift}x-${scale===1?'x':`${scale}x`}=${subtract}`,`${den}x=${subtract}`,`x=${frac(subtract,den)}`);
 const g=gcd(subtract,den);
 if(g>1) s[s.length-1] += `=${reduce(subtract,den)}`;
 if(sign<0)s.push(`-x=${reduce(-num,den)}`);
 return s;
}
function stepsToDecimal(c){
 const {num, den, sign, whole, prefix, cycle, cycleStartRemainder, remainderTrail} = c;
 const minus = sign < 0 ? '-' : '';
 const decimal = minus + fmt(whole, prefix, cycle);
 const steps = [
  `${frac(sign * num, den)}=${minus}${num}\\div${den}`,
  `=${minus}${whole}.${prefix}${cycle.repeat(cycle.length > 3 ? 1 : 2)}\\cdots`,
  ...(cycle.length > 3 ? [`@나머지가 $${remainderTrail.join('\\to')}$ 순서로 바뀌며, 반복된 나머지 $${cycleStartRemainder}$${subjectParticle(cycleStartRemainder)} 다시 나옵니다.`] : []),
  `=${decimal}`
 ];
 return {decimal, s:steps};
}
function makeSkill(slug,title,convert){const stock = convert === 'fraction' ? pool : decimalPool; return {id:`m2-recurring-${slug}`,title,grade:'M2',count:stock.length,make(i){
 if(!Number.isInteger(i)||i<0||i>=stock.length)throw RangeError('index out of range');
 const c=stock[i],decimal=(c.sign<0?'-':'')+fmt(c.whole,c.prefix,c.cycle),fraction=reduce(c.sign*c.num,c.den);
 const result=convert==='fraction'?{question:`${math(decimal)}를 기약분수로 나타내시오.`,answer:math(fraction),s:stepsToFraction(c)}:(()=>{const r=stepsToDecimal(c);return {question:`${math(fraction)}를 순환소수로 나타내시오.`,answer:math(r.decimal),s:r.s}})();
 return {question:result.question,answer:result.answer,solution:lines(result.s),family:convert==='fraction'?'순환마디를 맞추어 빼기':'나눗셈의 나머지 순환',long:result.s.filter(s=>s[0]!=='@').length>=7,practiceLevel:c.level};
}}}
module.exports={unitId:'m2-recurring',title:'중2 순환소수',skills:[makeSkill('to-fraction','순환소수를 기약분수로','fraction'),makeSkill('to-decimal','분수를 순환소수로','decimal')]};
