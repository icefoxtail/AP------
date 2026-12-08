'use strict';
// Original practice. 2022 M3-1: quadratic functions and their graphs.
const pm=n=>n<0?`-${-n}`:`+${n}`;
const coef=(a,s)=>a===1?s:a===-1?`-${s}`:`${a}${s}`;
const m=s=>`$${s}$`;
const lines=xs=>xs.map(m).join('<br>');
const sq=n=>`(${n})^{2}`;
const signed=n=>n<0?`(${n})`:String(n);
function shuffle(items,seed){items=items.slice();let s=seed>>>0;for(let i=items.length-1;i>0;i--){s=(Math.imul(s,1664525)+1013904223)>>>0;let j=s%(i+1);[items[i],items[j]]=[items[j],items[i]]}return items;}
function groups(fn){let g=Array.from({length:5},()=>[]);fn(g);return g.map((a,i)=>{if(a.length<(i<3?400:200))throw Error('not enough cases '+i);return shuffle(a,7281+i).slice(0,i<3?400:200)});}
function take(g,index){for(let level=1;level<=5;level++){let n=level<=3?400:200;if(index<n)return {level,data:g[level-1][index]};index-=n}throw Error('index out of range');}
const values=groups(g=>{for(let a=1;a<=5;a++)for(let x=1;x<=10;x++)for(let c=1;c<=10;c++){if(a<=2&&x<=5)g[0].push([a,0,c,x,0,'f']);g[1].push([a,0,c,-x,0]);g[2].push([a,1,c,x,0]);g[3].push([-a,2,-c,-x,0]);for(let p=1;p<=3;p++)g[4].push([a,0,c,x,p]);}for(let a=1;a<=10;a++)for(const signA of [-1,1])for(let x=1;x<=7;x++)for(const signX of [-1,1])g[0].push([signA*a,0,0,signX*x,0,'y']);for(let a=1;a<=5;a++)for(const signA of [-1,1])for(const signX of [-1,1])g[0].push([signA*a,0,0,signX*8,0,'y']);});
const vertices=groups(g=>{for(let a=1;a<=4;a++)for(let p=1;p<=10;p++)for(let q=1;q<=10;q++){g[0].push([a,p,q]);g[1].push([-a,p,-q]);g[2].push([a+1,p,q]);g[3].push([a+1,-p,-q]);g[4].push([-a-1,-p,q]);}});
const standard=groups(g=>{for(let p=1;p<=10;p++)for(let q=1;q<=10;q++)for(const ps of [-1,1])for(const qs of [-1,1]){g[0].push([1,ps*p,qs*q]);g[1].push([-1,ps*p,qs*q]);for(let a=2;a<=5;a++){g[2].push([a,ps*p,qs*q]);if(ps===1&&qs===1){g[3].push([a,-p,-q]);g[4].push([-a,-p,q]);}}}});
function value(index){const {level,data:[a,b,c,x,p,notation='f']}=take(values,index);const expr=p?`${coef(a,`(x${pm(-p)})^{2}`)}${pm(c)}`:`${coef(a,'x^{2}')}${b?`+${coef(b,'x')}`:''}${c?pm(c):''}`;const sub=p?`${a}\\times (${x}${pm(-p)})^{2}${pm(c)}`:`${a}\\times ${sq(x)}${b?`+${b}\\times ${signed(x)}`:''}${c?pm(c):''}`;const square=p?(x-p)**2:x*x, product=a*square, linear=b*x,result=product+linear+c,target=notation==='y'?'y':`${notation}(${x})`;const inner=p?[`=${a}\\times ${sq(x-p)}${pm(c)}`]:[];const family=p?'vertex-form-function-value':b===0?c===0?'quadratic-pure-square-value':'quadratic-value-without-linear-term':a<0?'negative-leading-quadratic-value':'quadratic-value-with-linear-term';const question=notation==='y'?`이차함수 ${m(`y=${expr}`)}에서 ${m(`x=${x}`)}일 때 $y$의 값을 구하시오.`:`이차함수 ${m(`${notation}(x)=${expr}`)}에서 ${m(target)}의 값을 구하시오.`;const solution=[`${target}=${sub}`,...inner,`=${a}\\times ${square}${b?`+${b}\\times ${signed(x)}`:''}${c?pm(c):''}`,`=${product}${b?pm(linear):''}${c?pm(c):''}`,`=${result}`];const clean=solution.filter((step,i)=>i===0||step.replace(/\\s/g,'')!==solution[i-1].replace(/\\s/g,''));return {question,answer:m(String(result)),solution:lines(clean),family,long:false,practiceLevel:level};}
function vertex(index){const {level,data:[a,p,q]}=take(vertices,index);const compact=`${coef(a,`(x${pm(-p)})^{2}`)}${pm(q)}`;const b=-2*a*p,c=a*p*p+q,expr=level<3?compact:`${coef(a,'x^{2}')}${pm(b)}x${pm(c)}`;const steps=[];if(level>=3){const t=-2*p;steps.push(...[`y=${expr}`,`=${a}(x^{2}${pm(t)}x)${pm(c)}`,`=${a}(x^{2}${pm(t)}x+${p*p}-${p*p})${pm(c)}`,`=${a}((x${pm(-p)})^{2}-${p*p})${pm(c)}`,`=${coef(a,`(x${pm(-p)})^{2}`)}${pm(-a*p*p)}${pm(c)}`,`=${compact}`].map(m));}steps.push(`표준형 ${m('y=a(x-p)^{2}+q')}의 꼭짓점은 ${m('(p,q)')}, 축은 ${m('x=p')}입니다.`,`${m(`p=${p}`)}, ${m(`q=${q}`)}입니다.`,`따라서 꼭짓점은 ${m(`(${p},${q})`)}, 축은 ${m(`x=${p}`)}입니다.`);return {question:`이차함수 ${m(`y=${expr}`)}의 꼭짓점과 축을 구하시오.`,answer:`꼭짓점 ${m(`(${p},${q})`)}, 축 ${m(`x=${p}`)}`,solution:steps.join('<br>'),family:level<3?'vertex-read-from-vertex-form':'vertex-complete-square-from-standard-form',long:level>=3,practiceLevel:level};}
function convert(index){
 const {level,data:[baseA,p,baseQ]}=take(standard,index);
 const baseB=-2*baseA*p,baseC=baseA*p*p+baseQ;
 const baseExpr=`${coef(baseA,'x^{2}')}${pm(baseB)}x${pm(baseC)}`;
 const a=level===4?2*baseA:baseA,q=level===4?2*baseQ+1:baseQ;
 const b=-2*a*p,c=a*p*p+q,inside=-2*p,d=a*p*p;
 const expr=`${coef(a,'x^{2}')}${pm(b)}x${pm(c)}`,linear=`x^{2}${pm(inside)}x`;
 const compact=`${coef(a,`(x${pm(-p)})^{2}`)}${pm(q)}`;
 const given=level===4?`2(${baseExpr})+1`:expr;
 const s=[`y=${given}`,...(level===4?[`=${expr}`]:[]),...(a===1?[]:[`=${a}(${linear})${pm(c)}`]),`=${a}(${linear}+${p*p}-${p*p})${pm(c)}`,`=${a}((x${pm(-p)})^{2}-${p*p})${pm(c)}`,`=${coef(a,`(x${pm(-p)})^{2}`)}${pm(-d)}${pm(c)}`,`=${compact}`];
 const family=level===4?'distribute-then-complete-square':a<0?'complete-square-negative-leading-coefficient':a===1?'complete-square-monic':'complete-square-scaled-positive';
 return {question:`다음 이차함수를 ${m('y=a(x-p)^{2}+q')} 꼴로 나타내시오. ${m(`y=${given}`)}`,answer:m(`y=${compact}`),solution:lines(s),family,long:level===4,practiceLevel:level};
}
module.exports={unitId:'m3-quadratic-functions',title:'이차함수',skills:[['value','이차함수의 함숫값',value],['vertex-axis','꼭짓점과 축',vertex],['standard-form','이차함수의 표준형',convert]].map(([slug,title,make])=>({id:`m3-quadratic-functions-${slug}`,title,grade:'M3',count:1600,make}))};
