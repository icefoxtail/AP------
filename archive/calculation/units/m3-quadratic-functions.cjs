'use strict';
// Original practice. 2022 M3-1: quadratic functions and their graphs.
const pm=n=>n<0?`-${-n}`:`+${n}`;
const coef=(a,s)=>a===1?s:a===-1?`-${s}`:`${a}${s}`;
const m=s=>`$${s}$`;
const lines=xs=>xs.map(m).join('<br>');
const sq=n=>`${n<0?"("+n+")":n}^{2}`;
const multiply=(a,term)=>a===1?String(term):a===-1?`-${term}`:`${a<0?"("+a+")":a}\\times ${term}`;
const signed=n=>n<0?`(${n})`:String(n);
function shuffle(items,seed){items=items.slice();let s=seed>>>0;for(let i=items.length-1;i>0;i--){s=(Math.imul(s,1664525)+1013904223)>>>0;let j=s%(i+1);[items[i],items[j]]=[items[j],items[i]]}return items;}
const DEFAULT_LEVEL_COUNTS=[400,400,400,200,200];
const VALUE_LEVEL_COUNTS=[152,150,150,150,396];
const STANDARD_LEVEL_COUNTS=[36,36,48,48,236];
const VALUE_COUNT=VALUE_LEVEL_COUNTS.reduce((sum,n)=>sum+n,0);
const STANDARD_COUNT=STANDARD_LEVEL_COUNTS.reduce((sum,n)=>sum+n,0);
function groups(fn,sizes=DEFAULT_LEVEL_COUNTS){let g=Array.from({length:5},()=>[]);fn(g);return g.map((a,i)=>{if(a.length<sizes[i])throw Error('not enough cases '+i);return shuffle(a,7281+i).slice(0,sizes[i])});}
function take(g,index,sizes=DEFAULT_LEVEL_COUNTS){for(let level=1;level<=sizes.length;level++){const n=sizes[level-1];if(index<n)return {level,data:g[level-1][index]};index-=n}throw Error('index out of range');}
const values=groups(g=>{
 for(const a of [1,2])for(let x=1;x<=5;x++)for(let c=1;c<=10;c++)g[0].push([a,0,c,x,0,'f']);
 for(let a=1;a<=4;a++)for(const signA of [-1,1])for(let x=1;x<=5;x++)g[0].push([signA*a,0,0,x,0,'y']);
 for(let a=1;a<=4;a++)for(const signA of [-1,1])g[0].push([signA*a,0,0,-1,0,'y']);
 for(let a=1;a<=2;a++)for(const signA of [-1,1])g[0].push([signA*a,0,0,-6,0,'y']);
 for(let a=1;a<=3;a++)for(let x=1;x<=5;x++)for(let c=1;c<=10;c++)g[1].push([a,0,c,-x,0]);
 for(let a=1;a<=3;a++)for(let x=1;x<=5;x++)for(let c=1;c<=10;c++)g[2].push([a,1,c,x,0]);
 for(let a=1;a<=3;a++)for(let x=1;x<=5;x++)for(let c=1;c<=10;c++)g[3].push([-a,2,-c,-x,0]);
 for(let a=1;a<=3;a++)for(let x=1;x<=5;x++)for(let c=1;c<=10;c++)for(let p=1;p<=3;p++)if(x!==p)g[4].push([a,0,c,x,p]);
 for(const a of [-3,-2,-1,1,2,3])for(let p=1;p<=3;p++)for(const offset of [-5,5])for(let c=1;c<=4;c++)g[4].push([a,0,c,p+offset,p]);
 for(const a of [-3,-2,-1,1,2,3])for(let p=1;p<=3;p++)for(const offset of [-5,-3,-1,1,3,5])for(let c=1;c<=4;c++)g[4].push([a,0,c,[2*p+offset,2],p]);
},VALUE_LEVEL_COUNTS);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function rational(n,d=1){if(d<0){n=-n;d=-d;}const g=gcd(n,d);return {n:n/g,d:d/g};}
function addRational(a,b){return rational(a.n*b.d+b.n*a.d,a.d*b.d);}
function scaleRational(k,a){return rational(k*a.n,a.d);}
function formatRational(a){return a.d===1?String(a.n):`${a.n<0?'-':''}\\dfrac{${Math.abs(a.n)}}{${a.d}}`;}
function squaredTerm(tex){return `${tex.includes('\\dfrac')?`\\left(${tex}\\right)`:`(${tex})`}^{2}`;}
function valueSquared(tex){return `${tex.includes('\\dfrac')?`\\left(${tex}\\right)`:tex.startsWith('-')?`(${tex})`:tex}^{2}`;}
function absoluteRational(a){return {n:Math.abs(a.n),d:a.d};}
function signedRational(a){return a.n===0?'':`${a.n>0?'+':'-'}${formatRational(absoluteRational(a))}`;}
function coefficientTerm(a,term){return a===1?term:a===-1?`-${term}`:`${a}${term}`;}
function signedLinear(b){return b===0?'':`${b>0?'+':'-'}${Math.abs(b)===1?'':Math.abs(b)}x`;}
function expandedPolynomial(a,b,c){return `${coefficientTerm(a,'x^{2}')}${signedLinear(b)}${signedRational(c)}`;}
function shiftedX(p){return `x${p.n>0?'-':'+'}${formatRational(absoluteRational(p))}`;}
function standardFamily(a,b){return `complete-square-a${a}-b${b}`;}
const standard=groups(g=>{
 function add(level,a,pn,pd,qn,qd){
  const p=rational(pn,pd),q=rational(qn,qd),b=-2*a*p.n/p.d;
  const c=addRational(scaleRational(a,rational(p.n*p.n,p.d*p.d)),q);
  if(!Number.isInteger(b)||Math.abs(a)>3||Math.abs(b)>12||Math.abs(c.n)>10*c.d)return;
  g[level-1].push([a,b,c.n,c.d,p.n,p.d,q.n,q.d]);
 }
 function addHalfShiftWithIntegerConstant(a,pn,cValue){
  const p=rational(pn,2),c=rational(cValue),p2=rational(p.n*p.n,p.d*p.d),q=addRational(c,scaleRational(-a,p2)),b=-2*a*p.n/p.d;
  if(!Number.isInteger(b)||Math.abs(a)>3||Math.abs(b)>12||Math.abs(c.n)>10*c.d||q.d>4||Math.abs(q.n)>5*q.d)return;
  g[4].push([a,b,c.n,c.d,p.n,p.d,q.n,q.d]);
 }
 for (const [level, coefficients, shift] of [[1,[1],5],[2,[-1],5],[3,[2,3],4],[4,[-2,-3],4]]) {
  for (const a of coefficients) for (let p = -shift; p <= shift; p++) {
   if (!p) continue;
   const center = (p + 8) % 5 - 2;
   for (const c of [center-3,center-1,center+1,center+3,center+5]) add(level,a,p,1,c-a*p*p,1);
  }
 }
 for(const a of [-3,-2,-1,1,2,3])for(const pn of [-3,-1,1,3])for(let c=-10;c<=10;c++)addHalfShiftWithIntegerConstant(a,pn,c);
},STANDARD_LEVEL_COUNTS);
function value(index) {
 const {level,data:[a,b,c,x,p,notation='f']}=take(values,index,VALUE_LEVEL_COUNTS);
 if (!p) {
  const expr=`${coef(a,'x^{2}')}${b?`+${coef(b,'x')}`:''}${c?pm(c):''}`;
  const sub=`${multiply(a,sq(x))}${b?`+${multiply(b,signed(x))}`:''}${c?pm(c):''}`;
  const square=x*x, product=a*square, linear=b*x, result=product+linear+c, target=notation==='y'?'y':`${notation}(${x})`;
  const question=notation==='y'?`이차함수 ${m(`y=${expr}`)}에서 ${m(`x=${x}`)}일 때 $y$의 값을 구하시오.`:`이차함수 ${m(`${notation}(x)=${expr}`)}에서 ${m(target)}의 값을 구하시오.`;
  const solution=[`${target}=${sub}`,`=${multiply(a,square)}${b?`+${multiply(b,signed(x))}`:''}${c?pm(c):''}`,`=${product}${b?pm(linear):''}${c?pm(c):''}`,`=${result}`];
  const clean=solution.filter((step,i)=>i===0||step.replace(/\s/g,'')!==solution[i-1].replace(/\s/g,''));
  const family=b===0?c===0?a<0?'quadratic-pure-square-negative':'quadratic-pure-square-positive':'quadratic-value-without-linear-term':a<0?'negative-leading-quadratic-value':'quadratic-value-with-linear-term';
  return {question,answer:m(String(result)),solution:lines(clean),family,long:false,practiceLevel:level};
 }
 const input=rational(...(Array.isArray(x)?x:[x]));
 const inputTex=formatRational(input);
 const shifted=rational(input.n-p*input.d,input.d);
 const square=rational(shifted.n**2,shifted.d**2);
 const product=scaleRational(a,square), result=addRational(product,rational(c));
 const expression=`${coefficientTerm(a,`(x${pm(-p)})^{2}`)}${pm(c)}`;
 const target=notation==='y'?'y':`${notation}(${inputTex})`;
 const question=notation==='y'?`이차함수 ${m(`y=${expression}`)}에서 ${m(`x=${inputTex}`)}일 때 $y$의 값을 구하시오.`:`이차함수 ${m(`${notation}(x)=${expression}`)}에서 ${m(target)}의 값을 구하시오.`;
 const constant=signedRational(rational(c));
 const linesOut=[
  `${target}=${coefficientTerm(a,squaredTerm(`${inputTex}${pm(-p)}`))}${constant}`,
  `=${coefficientTerm(a,valueSquared(formatRational(shifted)))}${constant}`,
  `=${multiply(a,formatRational(square))}${constant}`
 ];
 if(Math.abs(a)>1&&c!==0) linesOut.push(`=${formatRational(product)}${constant}`);
 if(product.d>1&&c!==0) {
  linesOut.push(`=${formatRational(product)}${c<0?'-':'+'}\\dfrac{${Math.abs(c*product.d)}}{${product.d}}`);
 }
 linesOut.push(`=${formatRational(result)}`);
 const difference=Math.abs(input.n-p*input.d)/input.d;
 const family=`vertex-form-function-value-distance-${difference}`;
 return {question,answer:m(formatRational(result)),solution:lines(linesOut),family,long:false,practiceLevel:level};
}
function convert(index){
 const {level,data:[a,b,cN,cD,pN,pD,qN,qD]}=take(standard,index,STANDARD_LEVEL_COUNTS);
 const c=rational(cN,cD),p=rational(pN,pD),q=rational(qN,qD),p2=rational(p.n*p.n,p.d*p.d),aP2=scaleRational(a,p2);
 const inner=`x^{2}${signedLinear(b/a)}`;
 const square=`(${shiftedX(p)})^{2}`;
 const given=expandedPolynomial(a,b,c),compact=`${coefficientTerm(a,square)}${signedRational(q)}`;
 const factor=a===-1?'-':a===1?'':String(a);
 const linesOut=[`y=${given}`];
 if(a!==1)linesOut.push(`=${factor}\\{${inner}\\}${signedRational(c)}`);
 linesOut.push(`=${factor}\\{${inner}+${formatRational(p2)}-${formatRational(p2)}\\}${signedRational(c)}`);
 if(a===1)linesOut.push(`=${square}-${formatRational(p2)}${signedRational(c)}`);
 else linesOut.push(`=${factor}\\{${square}-${formatRational(p2)}\\}${signedRational(c)}`,`=${coefficientTerm(a,square)}${signedRational(scaleRational(-1,aP2))}${signedRational(c)}`);
 const finalLine=`=${compact}`;
 if(linesOut[linesOut.length-1].replace(/\s/g,'')!==finalLine.replace(/\s/g,''))linesOut.push(finalLine);
 return {question:`다음 이차함수를 ${m('y=a(x-p)^{2}+q')} 꼴로 나타내시오. ${m(`y=${given}`)}`,answer:m(`y=${compact}`),solution:lines(linesOut),family:standardFamily(a,b),long:linesOut.length>=7,practiceLevel:level};
}
module.exports={unitId:'m3-quadratic-functions',title:'이차함수',skills:[['value','이차함수의 함숫값',value],['standard-form','이차함수의 표준형',convert]].map(([slug,title,make])=>({id:`m3-quadratic-functions-${slug}`,title,grade:'M3',count:slug==='standard-form'?STANDARD_COUNT:VALUE_COUNT,make}))};
