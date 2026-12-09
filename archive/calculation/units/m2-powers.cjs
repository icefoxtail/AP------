'use strict';
// Original practice; only positive integral exponents are used. Quotients are defined for nonzero variables.
const power=(v,n)=>n===1?v:`${v}^{${n}}`;
const smath=s=>`$${s}$`;
const qlines=a=>a.map(s=>smath(s)).join('<br>');
function parameters(skipIdentity=false){
 const rows=[];
 for(let level=1;level<=5;level++)for(let j=0;j<64;j++){
  const a=j%8+1,b=Math.floor(j/8)+1;
  // Use a power inside the parentheses when practising a power of a power.
  if(skipIdentity&&((level===2||level===5)&&(a===1||b===1)||level===4&&a===1))continue;
  rows.push({level,a,b,v:'x',w:'y'});
 }
 return rows;
}
function make(slug,title,calculate,skipIdentity=false){const cases=parameters(skipIdentity);return {id:`m2-powers-${slug}`,title,grade:'M2',count:cases.length,make(i){
 if(!Number.isInteger(i)||i<0||i>=cases.length)throw RangeError('index out of range');
 const p=cases[i],r=calculate(p);return {question:`${slug.includes('quotient')?'문자는 0이 아니다. ':''}다음 식을 간단히 하시오. ${smath(r.q)}`,answer:smath(r.a),solution:qlines(r.s),family:r.family,long:r.s.length>=7,practiceLevel:p.level};
}}}
function powerProduct({level,a,b,v,w}){
 let q,answer,s;
 if(level===1){q=`${power(v,a)}\\times ${power(v,b)}`;answer=power(v,a+b);s=[`${q}=${v}^{${a}+${b}}`,`${v}^{${a}+${b}}=${answer}`]}
 else if(level===2){q=`\\left(${power(v,a)}\\right)^{${b}}`;answer=power(v,a*b);s=[`${q}=${v}^{${a}\\times${b}}`,`${v}^{${a}\\times${b}}=${answer}`]}
 else if(level===3){q=`${power(v,a)}\\times ${power(v,b)}\\times ${v}`;const t=power(v,a+b);answer=power(v,a+b+1);s=[`${power(v,a)}\\times ${power(v,b)}=${v}^{${a}+${b}}`,`${v}^{${a}+${b}}=${t}`,`${q}=${t}\\times ${v}`,`${t}\\times ${v}=${v}^{${a+b}+1}`,`${v}^{${a+b}+1}=${answer}`]}
 else if(level===4){q=`\\left(${power(v,a)}\\right)^{2}\\times ${power(v,b)}`;const t=power(v,a*2);answer=power(v,a*2+b);s=[`\\left(${power(v,a)}\\right)^{2}=${v}^{${a}\\times2}`,`${v}^{${a}\\times2}=${t}`,`${q}=${t}\\times ${power(v,b)}`,`${t}\\times ${power(v,b)}=${v}^{${a*2}+${b}}`,`${v}^{${a*2}+${b}}=${answer}`]}
 else {q=`\\left(${power(v,a)}\\right)^{2}\\times\\left(${power(v,b)}\\right)^{2}`;const t=power(v,a*2),u=power(v,b*2);answer=power(v,2*a+2*b);s=[`\\left(${power(v,a)}\\right)^{2}=${v}^{${a}\\times2}`,`${v}^{${a}\\times2}=${t}`,`\\left(${power(v,b)}\\right)^{2}=${v}^{${b}\\times2}`,`${v}^{${b}\\times2}=${u}`,`${q}=${t}\\times ${u}`,`${t}\\times ${u}=${v}^{${2*a}+${2*b}}`,`${v}^{${2*a}+${2*b}}=${answer}`]}
 return {q,a:answer,s,family:level===2?'거듭제곱의 거듭제곱':'같은 밑의 곱'};
}
function powerDivision({level,a,b,v,w}){
 let q,answer,s;const N=a+b;
 if(level===1){q=`${power(v,N)}\\div ${power(v,b)}`;answer=power(v,a);s=[`${q}=${v}^{${N}-${b}}`,`${v}^{${N}-${b}}=${answer}`]}
 else if(level===2){q=`\\dfrac{${power(v,N)}${w}}{${power(v,b)}}`;answer=`${power(v,a)}${w}`;s=[`${q}=${v}^{${N}-${b}}${w}`,`${v}^{${N}-${b}}${w}=${answer}`]}
 else if(level===3){q=`${power(v,N)}\\times ${v}\\div ${power(v,b)}`;const t=power(v,N+1);answer=power(v,a+1);s=[`${power(v,N)}\\times ${v}=${v}^{${N}+1}`,`${v}^{${N}+1}=${t}`,`${q}=${t}\\div ${power(v,b)}`,`${t}\\div ${power(v,b)}=${v}^{${N+1}-${b}}`,`${v}^{${N+1}-${b}}=${answer}`]}
 else if(level===4){q=`\\left(${power(v,N)}\\div ${power(v,b)}\\right)^{2}`;const t=power(v,a);answer=power(v,2*a);s=[`${power(v,N)}\\div ${power(v,b)}=${v}^{${N}-${b}}`,`${v}^{${N}-${b}}=${t}`,`${q}=\\left(${t}\\right)^2`,`\\left(${t}\\right)^2=${v}^{${a}\\times2}`,`${v}^{${a}\\times2}=${answer}`]}
 else {q=`\\left(${power(v,N)}\\right)^2\\div ${power(v,b)}`;const t=power(v,N*2);answer=power(v,N*2-b);s=[`\\left(${power(v,N)}\\right)^2=${v}^{${N}\\times2}`,`${v}^{${N}\\times2}=${t}`,`${q}=${t}\\div ${power(v,b)}`,`${t}\\div ${power(v,b)}=${v}^{${N*2}-${b}}`,`${v}^{${N*2}-${b}}=${answer}`]}
 return {q,a:answer,s,family:'같은 밑의 몫'};
}
function monomial({level,a,b,v,w},division){
 const c=level<3?2:level===3?-2:level===4?-3:-4,d=level<4?3:2,second=level===1?'':w;
 const xa=power(v,a),xb=power(v,b),N=a+b;
 const lhs=`${c}${division?power(v,N):xa}${second}`,rhs=`${d}${xb}${level>=4?w:''}`;
 let q,answer,s;
 if(!division){
  q=`\\left(${lhs}\\right)\\times\\left(${rhs}\\right)${level===5?`\\times ${v}`:''}`;
  const yexp=Number(Boolean(second))+Number(level>=4),y=yexp?power(w,yexp):'';
  answer=`${c*d}${power(v,N+(level===5?1:0))}${y}`;
  const coefficient = c < 0 ? `(${c})` : String(c);
  const xProduct = `${xa}\\times ${xb}${level===5?"\\times "+v:""}`;
  const yProduct = yexp===2 ? `${w}\\times ${w}` : y;
  const exponent = level===5 ? `${a}+${b}+1` : `${a}+${b}`;
  s=[q, `=\\{${coefficient}\\times${d}\\}(${xProduct})${yexp===2?"("+yProduct+")":yProduct}`, `=${c*d}${v}^{${exponent}}${yexp===2?w+"^{1+1}":y}`, `=${answer}`];
 } else {
  // Multiplying the coefficient beforehand keeps the quotient integral.
  const first=`${c*d}${power(v,N+(level===5?1:0))}${level>=4?power(w,2):second}`;
  q=`\\left(${first}\\right)\\div\\left(${rhs}\\right)${level===5?`\\div ${v}`:''}`;
  const current=N+(level===5?1:0);
  const numeratorW=level>=4?2:Number(Boolean(second)),denominatorW=Number(level>=4);
  const remainingW=numeratorW-denominatorW;
  answer=`${c}${xa}${remainingW?power(w,remainingW):''}`;
  const xPower = level===5 ? `${current}-${b}-1` : `${current}-${b}`;
  const xDenominator = level===5 ? `${xb}\\times ${v}` : xb;
  const yQuotient = denominatorW ? `\\dfrac{${power(w,numeratorW)}}{${w}}` : second;
  s=[q, `=\\dfrac{${c*d}}{${d}}\\times\\dfrac{${power(v,current)}}{${xDenominator}}${yQuotient?"\\times "+yQuotient:""}`, `=${c}${v}^{${xPower}}${denominatorW?w+"^{2-1}":second}`, `=${answer}`];
 }
 return {q,a:answer,s,family:division?'계수와 같은 문자의 지수를 나누기':'계수와 같은 문자의 지수를 곱하기'};
}
module.exports={unitId:'m2-powers',title:'중2 지수법칙과 단항식',skills:[make('product','지수법칙의 곱과 거듭제곱',powerProduct,true),make('quotient','지수법칙의 몫',powerDivision),make('monomial-product','단항식의 곱셈',p=>monomial(p,false)),make('monomial-quotient','단항식의 나눗셈',p=>monomial(p,true))]};
