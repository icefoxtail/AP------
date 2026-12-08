'use strict';
// Original calculation practice; 2022 middle-school M3-1: polynomial multiplication and factorization.
const V=['x','y','z','t','u','v','w','s','r','q','p','n','m','k','h','g'];
const pm=n=>n<0?`-${-n}`:`+${n}`;
const term=(a,v)=>a===1?v:a===-1?`-${v}`:`${a}${v}`;
const poly=(a,b,c,v)=>`${term(a,v+'^{2}')}${b===0?'':b>0?`+${term(b,v)}`:term(b,v)}${c===0?'':pm(c)}`;
const bin=(a,b,v)=>`(${term(a,v)}${pm(b)})`;
const m=s=>`$${s}$`;
const join=xs=>xs.map(m).join('<br>');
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
const expansion=build(g=>{for(const v of V){for(let b=1;b<=5;b++)for(let d=b;d<=5;d++)g[0].push([v,1,b,1,d]);for(let b=1;b<=5;b++)for(let d=1;d<=5;d++)g[1].push([v,1,b,1,-d]);for(let a=2;a<=3;a++)for(let b=1;b<=5;b++)for(let d=1;d<=5;d++){g[2].push([v,a,b,1,d]);g[3].push([v,a,-b,1,d]);for(let c=2;c<=3;c++)if(a!==c||b!==d)g[4].push([v,a,b,c,-d]);}}});
const formula=build(g=>{for(const v of V)for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){g[0].push([v,1,a,b]);g[1].push([v,2,a,b]);g[2].push([v,3,a,b]);g[3].push([v,4,a,b]);g[4].push([v,5,a,b]);}});
const common=build(g=>{for(const v of V)for(let a=2;a<=5;a++)for(let b=1;b<=5;b++){g[0].push([v,a,1,b]);g[1].push([v,a,1,-b]);g[2].push([v,a,2,b]);g[3].push([v,a,2,-b]);g[4].push([v,a,3,b]);}});
const factor=build(g=>{for(const v of V){for(let a=1;a<=5;a++)for(let b=a;b<=5;b++){g[0].push([v,1,a,b]);g[2].push([v,3,a,b]);g[4].push([v,5,a,b]);}for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){g[1].push([v,2,a,b]);g[3].push([v,4,a,b]);}}});
function stock(groups){return groups.reduce((sum,rows)=>sum+rows.length,0);}
function exp(i){
 const {level,data:[v,a,b,c,d]}=pick(expansion,i), input=bin(a,b,v)+bin(c,d,v), A=a*c,B=a*d+b*c,C=b*d;
 const raw=`${term(a,v)}\\times ${term(c,v)}+${term(a,v)}\\times (${d})+(${b})\\times ${term(c,v)}+(${b})\\times (${d})`;
 const part=`${term(A,v+'^{2}')}${a*d<0?'-':'+'}${term(Math.abs(a*d),v)}${b*c<0?'-':'+'}${term(Math.abs(b*c),v)}${pm(C)}`;
 const crossSum=`${a*d}${b*c<0?`-${Math.abs(b*c)}`:`+${b*c}`}`;
 const steps=[`${input}=${raw}`,`=${part}`,`=${term(A,v+'^{2}')}+(${crossSum})${v}${pm(C)}`,`=${poly(A,B,C,v)}`];
 return {question:`다음 식을 전개하시오. ${m(input)}`,answer:m(poly(A,B,C,v)),solution:join(steps),family:`distribute-${a===1?'monic':'nonmonic'}-${b>0?'plus':'minus'}-${d>0?'plus':'minus'}`,long:false,practiceLevel:level};
}
function identity(i){
 let {level,data:[v,k,a,b]}=pick(formula,i);if(k>=4)a+=1;
 const x=term(a,v), sign=k===2||k===4?'-':'+', extra=k===3?1+(a+b)%3:0;
 if(k===4){
  const input=`${bin(a,b,v)}${bin(a,-b,v)}`,A=a*a,C=-b*b;
  const result=poly(A,0,C,v);
  const steps=[input,`=${result}`];
  return {question:`곱셈공식을 이용하여 전개하시오. ${m(input)}`,answer:m(result),solution:join(steps),family:'formula-4',long:false,practiceLevel:level};
 }
 if(k===5){
  const input=`${bin(a,b,v)}^{2}+${term(b,v)}`,A=a*a,B=2*a*b+b,C=b*b;
  const first=`${term(A,v+'^{2}')}+${term(2*a*b,v)}+${b*b}+${term(b,v)}`,result=poly(A,B,C,v);
  const steps=[`${input}=(${term(a,v)})^{2}+2\\times ${term(a,v)}\\times ${b}+${b*b}+${term(b,v)}`,`=${first}`,`=${result}`];
  return {question:`곱셈공식을 이용하여 전개하시오. ${m(input)}`,answer:m(result),solution:join(steps),family:'formula-5',long:false,practiceLevel:level};
 }
 const input=k===3?`${bin(a,b,v)}${bin(a,-b,v)}+${term(extra,v)}`:`${bin(a,sign==='-'?-b:b,v)}^{2}`;
 const A=a*a, B=k===3?extra:(sign==='-'?-2*a*b:2*a*b), C=k===3?-b*b:b*b;
 const squareA=`(${x})^{2}`, mid=`2\\times ${x}\\times ${b}`;
 const initial=k===3?`${squareA}-${b}^{2}+${term(extra,v)}`:`${squareA}${sign}${mid}+${b}^{2}`;
 const first=k===3?`${term(A,v+'^{2}')}-${b}^{2}+${term(extra,v)}`:`${term(A,v+'^{2}')}${sign}${mid}+${b}^{2}`;
 const second=k===3?`${term(A,v+'^{2}')}-${b*b}+${term(extra,v)}`:`${term(A,v+'^{2}')}${sign}${term(2*a*b,v)}+${b}^{2}`;
 const steps=[`${input}=${initial}`,`=${first}`,`=${second}`,`=${poly(A,B,C,v)}`];
 return {question:`곱셈공식을 이용하여 전개하시오. ${m(input)}`,answer:m(poly(A,B,C,v)),solution:join(steps),family:`formula-${k}`,long:false,practiceLevel:level};
}
function commonFactor(i){const {level,data:[v,a,k,b]}=pick(common,i);const power=k===1?v:v+`^{${k}}`, higher=v+`^{${k+1}}`,expr=`${term(a,higher)}${b>0?'+':'-'}${term(a*Math.abs(b),power)}`,ans=`${term(a,power)}(${v}${pm(b)})`;return {question:`공통인수를 묶어 인수분해하시오. ${m(expr)}`,answer:m(ans),solution:join([`${expr}=${term(a,power)}\\times ${v}${b>0?'+':'-'}${term(a,power)}\\times ${Math.abs(b)}`,`=${ans}`]),family:`common-${k}-${b<0?'minus':'plus'}`,long:false,practiceLevel:level};}
function factorQuad(i){const {level,data:[v,k,a,b]}=pick(factor,i);let p,q,lead=1;if(k===1){p=a;q=b}else if(k===2){p=a;q=-b}else if(k===3){p=-a;q=-b}else if(k===4){p=a;q=-b;lead=2}else{p=-a;q=-b;lead=3}const B=lead*(p+q),C=lead*p*q,expr=poly(lead,B,C,v),middle=lead===1?`(${v}${pm(p)})(${v}${pm(q)})`:`${lead}(${v}^{2}${p+q===0?'':p+q>0?`+${term(p+q,v)}`:term(p+q,v)}${pm(p*q)})`,ans=lead===1?middle:`${lead}(${v}${pm(p)})(${v}${pm(q)})`;const lines=[`${p}+(${q})=${p+q}`,`${p}\\times (${q})=${p*q}`];if(lead!==1)lines.unshift(`${expr}=${lead}(${v}^{2}${p+q===0?'':p+q>0?`+${term(p+q,v)}`:term(p+q,v)}${pm(p*q)})`);lines.push(`${lead===1?expr:middle}=${ans}`);return {question:`다음 식을 인수분해하시오. ${m(expr)}`,answer:m(ans),solution:join(lines),family:`quadratic-factor-${k}`,long:false,practiceLevel:level};}
module.exports={unitId:'m3-polynomials',title:'다항식의 곱셈과 인수분해',skills:[['expand','다항식의 곱셈',exp,expansion],['formula','곱셈공식',identity,formula],['common-factor','공통인수 묶기',commonFactor,common],['factor-quadratic','이차식 인수분해',factorQuad,factor]].map(([slug,title,make,groups])=>({id:`m3-polynomials-${slug}`,title,grade:'M3',count:stock(groups),make}))};
