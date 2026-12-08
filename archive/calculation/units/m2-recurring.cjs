'use strict';
// Original deterministic exercises. Repeating blocks always have their minimal period.
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(n,d)=>`${n<0?'-':''}\\dfrac{${Math.abs(n)}}{${d}}`;
const math=s=>`$${s}$`;
const lines=a=>a.map(s=>s[0]==='@'?s.slice(1):math(s)).join('<br>');
const fmt=(whole,prefix,cycle)=>`${whole}.${prefix}\\overline{${cycle}}`;
const reduce=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):frac(n,d)};
function buildPool(){
 const levels=[[],[],[],[],[]],seen=new Set();
 const specs=[
  {prefixLength:0,cycleLength:1,wholeMax:2,limit:48},
  {prefixLength:1,cycleLength:1,wholeMax:2,limit:400},
  {prefixLength:0,cycleLength:2,wholeMax:2,limit:400},
  {prefixLength:1,cycleLength:2,wholeMax:2,limit:200},
  {prefixLength:2,cycleLength:1,wholeMax:2,limit:200}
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
 if(g>1){s.push(`x=\\dfrac{${subtract}\\div${g}}{${den}\\div${g}}`,`x=\\dfrac{${subtract/g}}{${den}\\div${g}}`,`x=${reduce(subtract,den)}`)}
 if(sign<0)s.push(`-x=${reduce(-num,den)}`);
 return s;
}
function stepsToDecimal(c){
 const {num,den,sign}=c,g=gcd(num,den),n=num/g,d=den/g,whole=Math.floor(n/d);
 let rem=n%d;const seen=new Map(),digits=[],s=[`${n}\\div${d}=${whole}\\;\\text{나머지 }${rem}`];
 while(rem!==0&&!seen.has(rem)){
  seen.set(rem,digits.length);const product=rem*10,q=Math.floor(product/d),next=product%d;
  s.push(`${rem}\\times10=${product}`,`${product}\\div${d}=${q}\\;\\text{나머지 }${next}`);digits.push(q);rem=next;
 }
 const start=seen.get(rem),pre=digits.slice(0,start).join(''),cycle=digits.slice(start).join('');
 const decimal=fmt(whole,pre,cycle);
 s.push(`${frac(n,d)}=${decimal}`);
 if(sign<0)s.push(`${frac(-n,d)}=-${decimal}`);
 return {s,decimal:(sign<0?'-':'')+decimal};
}
function makeSkill(slug,title,convert){return {id:`m2-recurring-${slug}`,title,grade:'M2',count:pool.length,make(i){
 if(!Number.isInteger(i)||i<0||i>=pool.length)throw RangeError('index out of range');
 const c=pool[i],decimal=(c.sign<0?'-':'')+fmt(c.whole,c.prefix,c.cycle),fraction=reduce(c.sign*c.num,c.den);
 const result=convert==='fraction'?{question:`${math(decimal)}를 기약분수로 나타내시오.`,answer:math(fraction),s:stepsToFraction(c)}:(()=>{const r=stepsToDecimal(c);return {question:`${math(fraction)}를 순환소수로 나타내시오.`,answer:math(r.decimal),s:r.s}})();
 return {question:result.question,answer:result.answer,solution:lines(result.s),family:convert==='fraction'?'순환마디를 맞추어 빼기':'나눗셈의 나머지 순환',long:result.s.filter(s=>s[0]!=='@').length>=7,practiceLevel:c.level};
}}}
module.exports={unitId:'m2-recurring',title:'중2 순환소수',skills:[makeSkill('to-fraction','순환소수를 기약분수로','fraction'),makeSkill('to-decimal','분수를 순환소수로','decimal')]};
