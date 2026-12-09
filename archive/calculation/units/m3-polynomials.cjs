'use strict';
// Original calculation practice; 2022 middle-school M3-1: polynomial multiplication and factorization.
const V=['x','y','z','t','u','v','w','s','r','q','p','n','m','k','h','g'];
const pm=n=>n<0?`-${-n}`:`+${n}`;
const term=(a,v)=>a===1?v:a===-1?`-${v}`:`${a}${v}`;
const poly=(a,b,c,v)=>`${term(a,v+'^{2}')}${b===0?'':b>0?`+${term(b,v)}`:term(b,v)}${c===0?'':pm(c)}`;
const bin=(a,b,v)=>`(${term(a,v)}${pm(b)})`;
const m=s=>`$${s}$`;
const join=xs=>xs.map(m).join('<br>');
const par=n=>n<0?`(${n})`:String(n);
function shuffled(items,seed){items=items.slice();let s=seed>>>0;for(let i=items.length-1;i>0;i--){s=(Math.imul(s,1664525)+1013904223)>>>0;const j=s%(i+1);[items[i],items[j]]=[items[j],items[i]]}return items;}
function pick(groups,index){let k=index;for(let i=0;i<groups.length;i++){const n=groups[i].length;if(k<n)return {level:i+1,data:groups[i][k]};k-=n}throw Error('index out of range');}
function build(fn){
 const candidates=Array.from({length:5},()=>[]);fn(candidates);
 return candidates.map((rows,level)=>{
  const unique=new Map();
  for(const row of rows){const key=JSON.stringify(row.slice(1));if(!unique.has(key))unique.set(key,['x',...row.slice(1)]);}
  const limit=level<3?400:200;
  return shuffled([...unique.values()],9163+level).slice(0,limit);
 });
}
const expansion=build(g=>{for(const v of V){for(let b=1;b<=5;b++)for(let d=b+1;d<=8;d++)g[0].push([v,1,b,1,d]);for(let b=1;b<=5;b++)for(let d=1;d<=5;d++)g[1].push([v,1,b,1,-d]);for(let a=2;a<=3;a++)for(let b=1;b<=5;b++)for(let d=1;d<=5;d++){g[2].push([v,a,b,1,d]);g[3].push([v,a,-b,1,d]);for(let c=2;c<=3;c++)if(a!==c||b!==d)g[4].push([v,a,b,c,-d]);}}});
 const formula=build(g=>{for(const v of V)for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
  g[0].push([v,1,a,b]);g[1].push([v,2,a,b]);g[2].push([v,3,a,b],[v,2,a,b+5],[v,1,a,b+5]);
  g[3].push([v,4,a,b]);g[4].push([v,5,a,b],[v,6,a,b],[v,7,a,b]);
 }});
const common=build(g=>{for(const v of V)for(let a=2;a<=5;a++)for(let b=1;b<=5;b++){g[0].push([v,a,1,b]);g[1].push([v,a,1,-b]);g[2].push([v,a,2,b]);g[3].push([v,a,2,-b]);g[4].push([v,a,3,b]);}});
const monicFactor=build(g=>{for(const v of V){for(let a=1;a<=5;a++)for(let b=a;b<=5;b++){g[0].push([v,1,a,b]);g[2].push([v,3,a,b]);g[4].push([v,5,a,b]);}for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){g[1].push([v,2,a,b]);g[3].push([v,4,a,b]);}}});
function stock(groups){return groups.reduce((sum,rows)=>sum+rows.length,0);}
function exp(i){
 const {level,data:[v,a,b,c,d]}=pick(expansion,i), input=bin(a,b,v)+bin(c,d,v), A=a*c,B=a*d+b*c,C=b*d;
 const raw=`${term(a,v)}\\times ${term(c,v)}+${term(a,v)}\\times ${par(d)}+${par(b)}\\times ${term(c,v)}+${par(b)}\\times ${par(d)}`;
 const part=`${term(A,v+'^{2}')}${a*d<0?'-':'+'}${term(Math.abs(a*d),v)}${b*c<0?'-':'+'}${term(Math.abs(b*c),v)}${pm(C)}`;
 const crossSum=`${a*d}${b*c<0?`-${Math.abs(b*c)}`:`+${b*c}`}`;
 const steps=[`${input}=${raw}`,`=${part}`,`=${term(A,v+'^{2}')}+(${crossSum})${v}${pm(C)}`,`=${poly(A,B,C,v)}`];
 return {question:`다음 식을 전개하시오. ${m(input)}`,answer:m(poly(A,B,C,v)),solution:join(steps),family:`distribute-${a===1?'monic':'nonmonic'}-${b>0?'plus':'minus'}-${d>0?'plus':'minus'}`,long:false,practiceLevel:level};
}
function identity(i){
 let {level,data:[v,k,a,b]}=pick(formula,i);if(k>=4)a+=1;
 const x=term(a,v), sign=k===2||k===4?'-':'+';
 if(k===3 || k===4){
  const extra=k===4?1+(a+b)%4:0, suffix=extra?'+'+term(extra,v):'';
  const input=bin(a,b,v)+bin(a,-b,v)+suffix;
  const result=poly(a*a,extra,-b*b,v);
  const simplified = `${term(a*a,v+'^{2}')}-${b*b}${suffix}`;
  const steps=[`${input}=${a===1?v:`(${x})`}^{2}-${b}^{2}${suffix}`, `=${simplified}`];
  if (simplified!==result) steps.push(`=${result}`);
  return {question:`곱셈공식을 이용하여 전개하시오. ${m(input)}`,answer:m(result),solution:join(steps),family:'formula-'+k,long:false,practiceLevel:level};
 }
  if(k===5||k===6){
   const signMid=k===6?'-':'+', midCoeff=k===6?-2*a*b:2*a*b;
   const input=`${bin(a,k===6?-b:b,v)}^{2}+${term(b,v)}`,A=a*a,B=midCoeff+b,C=b*b;
   const first=`${term(A,v+'^{2}')}${signMid}${term(2*a*b,v)}+${b*b}+${term(b,v)}`,result=poly(A,B,C,v);
   const steps=[`${input}=(${term(a,v)})^{2}${signMid}2\\times ${term(a,v)}\\times ${b}+${b*b}+${term(b,v)}`,`=${first}`,`=${result}`];
   return {question:`곱셈공식을 이용하여 전개하시오. ${m(input)}`,answer:m(result),solution:join(steps),family:k===6?'formula-5-minus':'formula-5',long:false,practiceLevel:level};
  }
  if(k===7){
   const input=`${bin(a,b,v)}^{2}+${bin(1,b,v)}${bin(1,-b,v)}`,A=a*a+1,B=2*a*b,result=poly(A,B,0,v);
   const step1=`(${term(a,v)})^{2}+2\\times ${term(a,v)}\\times ${b}+${b}^{2}+${v}^{2}-${b}^{2}`;
   const step2=`${term(a*a,v+'^{2}')}+${term(2*a*b,v)}+${b*b}+${v}^{2}-${b*b}`;
   const steps=[`${input}=${step1}`,`=${step2}`,`=${result}`];
   return {question:`곱셈공식을 이용하여 전개하시오. ${m(input)}`,answer:m(result),solution:join(steps),family:'formula-5-combined',long:false,practiceLevel:level};
  }
 const input=`${bin(a,sign==='-'?-b:b,v)}^{2}`;
 const A=a*a, B=sign==='-'?-2*a*b:2*a*b, C=b*b;
 const squareA=`(${x})^{2}`, mid=`2\\times ${x}\\times ${b}`;
 const initial=`${squareA}${sign}${mid}+${b}^{2}`;
 const first=`${term(A,v+'^{2}')}${sign}${mid}+${b}^{2}`;
 const second=`${term(A,v+'^{2}')}${sign}${term(2*a*b,v)}+${b}^{2}`;
 const steps=[`${input}=${initial}`,`=${first}`,`=${second}`,`=${poly(A,B,C,v)}`];
 return {question:`곱셈공식을 이용하여 전개하시오. ${m(input)}`,answer:m(poly(A,B,C,v)),solution:join(steps),family:`formula-${k}`,long:false,practiceLevel:level};
}
function commonFactor(i){const {level,data:[v,a,k,b]}=pick(common,i);const power=k===1?v:v+`^{${k}}`, higher=v+`^{${k+1}}`,expr=`${term(a,higher)}${b>0?'+':'-'}${term(a*Math.abs(b),power)}`,ans=`${term(a,power)}(${v}${pm(b)})`;return {question:`공통인수를 묶어 인수분해하시오. ${m(expr)}`,answer:m(ans),solution:join([`${expr}=${term(a,power)}\\times ${v}${b>0?'+':'-'}${term(a,power)}\\times ${Math.abs(b)}`,`=${ans}`]),family:`common-${k}-${b<0?'minus':'plus'}`,long:false,practiceLevel:level};}

const gcd = (a,b) => b ? gcd(b,a%b) : Math.abs(a);
const factor = monicFactor.map(rows => rows.map(([v,k,a,b]) => {
 const lead = k < 4 ? 1 : k - 2;
 return [v, lead, 1, k === 3 || k === 5 ? -a : a, 1, k === 2 || k === 4 || k === 5 ? -b : b];
}));
for(let n=2;n<=9;n++) factor[0].push(['x',1,1,n,1,-n]);
for(const a of [2,3,4]) for(let n=2;n<=9;n++) {
 if(gcd(a,n)===1) factor[1].push(['x',1,a,n,a,-n]);
}
for(const [level, leadingPairs] of [[3,[[2,1],[3,1]]],[5,[[2,3],[3,4]]]]) {
 for(const [a,c] of leadingPairs) for(const b of [-5,-3,-2,-1,1,2,3,5]) for(const d of [-4,-3,-2,-1,1,2,3,4]) {
  if(gcd(a,b)!==1 || gcd(c,d)!==1 || gcd(gcd(a*c,a*d+b*c),b*d)!==1) continue;
  factor[level-1].push(['x',1,a,b,c,d]);
 }
}
const seenQuadratics = new Set();
for(const rows of factor) {
 const unique = rows.filter(([,k,a,b,c,d]) => {
  const key = [k*a*c,k*(a*d+b*c),k*b*d].join(',');
  if(seenQuadratics.has(key)) return false;
  seenQuadratics.add(key);
  return true;
 });
 rows.splice(0,rows.length,...unique);
}
function factorQuad(i){
 const {level,data:[v,k,a,b,c,d]}=pick(factor,i);
 const A=a*c,B=a*d+b*c,C=b*d, core=poly(A,B,C,v), expr=poly(k*A,k*B,k*C,v);
 const left=bin(a,b,v), right=bin(c,d,v);
 const product=left===right ? `${left}^{2}` : left+right;
 const ans=k===1 ? product : `${k}${product}`;
 const steps=[];
 if(a===c && b===-d) {
  steps.push(`${core}=${a===1?v:"("+term(a,v)+")"}^{2}-${Math.abs(b)}^{2}`);
 } else if(A===1) {
  steps.push(`${b}${pm(d)}=${B}`, `${b}\\times ${d<0?"("+d+")":d}=${C}`);
 } else {
  const cross=term(a*d,v), other=term(b*c,v);
  const split=term(A,v+'^{2}')+(cross.startsWith('-')?'':'+')+cross+(other.startsWith('-')?'':'+')+other+pm(C);
  const grouped=term(a,v)+right+(b<0?'-':'+')+(Math.abs(b)===1?'':Math.abs(b))+right;
  steps.push(`${core}=${split}=${grouped}`);
 }
 if(k!==1) steps.push(`${expr}=${k}(${core})`);
 steps.push(`${k===1?expr:k+"("+core+")"}=${ans}`);
 return {question:`다음 식을 인수분해하시오. ${m(expr)}`,answer:m(ans),solution:join(steps),family:a===c&&b===-d?'제곱의 차':left===right?'완전제곱식':A===1?'합과 곱으로 인수분해':'가운데 항을 나누어 인수분해',long:false,practiceLevel:level};
}
module.exports={unitId:'m3-polynomials',title:'다항식의 곱셈과 인수분해',skills:[['expand','다항식의 곱셈',exp,expansion],['formula','곱셈공식',identity,formula],['common-factor','공통인수 묶기',commonFactor,common],['factor-quadratic','이차식 인수분해',factorQuad,factor]].map(([slug,title,make,groups])=>({id:`m3-polynomials-${slug}`,title,grade:'M3',count:stock(groups),make}))};
