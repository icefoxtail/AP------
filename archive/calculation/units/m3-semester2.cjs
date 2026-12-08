'use strict';

// 2022 mathematics: dispersion (variance and standard deviation).
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fraction=(a,b)=>{const g=gcd(a,b);a/=g;b/=g;return b===1?`${a}`:`\\dfrac{${a}}{${b}}`;};
const m=s=>`$${s}$`;
function position(i){if(!Number.isInteger(i)||i<0||i>=1600)throw RangeError('index 0..1599');return {level:i<1200?Math.floor(i/400)+1:i<1400?4:5,j:i<1200?i%400:i<1400?i-1200:i-1400};}
function item(question,answer,steps,family,level){steps=steps.filter((s,i)=>i===0||s.replace(/\s/g,'')!==steps[i-1].replace(/\s/g,''));return {question,answer:m(answer),solution:steps.map(m).join('<br>'),family,long:steps.length>=7,practiceLevel:level};}
function radicalFraction(n,r,d){let g=gcd(n,d);n/=g;d/=g;let top=`${n===1?'':n}\\sqrt{${r}}`;return d===1?top:`\\dfrac{${top}}{${d}}`;}
function stats(i,wantStd){
  const {level,j}=position(i),a=j%20+1,mean=2*a+Math.floor(j/20)+1;
  let deltas;
  if(level===1)deltas=[-a,a];
  if(level===2)deltas=[-a,-a,a,a];
  if(level===3)deltas=wantStd?[-a,-2*a,a,2*a]:[-a,-(a+1),a,a+1];
  if(level===4)deltas=[-a,-a,-a,a,a,a];
  if(level===5)deltas=[-2*a,-a,0,a,2*a];
  const values=deltas.map(d=>mean+d),n=values.length,sumSq=deltas.reduce((s,d)=>s+d*d,0),g=gcd(sumSq,n),vn=sumSq/g,vd=n/g;
  let answer=wantStd?(vd===1&&Number.isInteger(Math.sqrt(vn))?String(Math.sqrt(vn)):level===5?coeff(a,2):level===3?radicalFraction(a,10,2):`\\sqrt{${fraction(vn,vd)}}`):fraction(vn,vd);
  const name=wantStd?'표준편차':'분산';
  const q=`100점 만점 수학 퀴즈에서 학생들이 받은 점수(점)가 ${values.map(v=>m(String(v))).join(', ')}일 때, ${name}${wantStd?'를':'을'} 구하시오.`;
  const sum=values.map(v=>v<0?`(${v})`:String(v)).join('+');
  const squares=deltas.map(d=>`(${d})^2`).join('+');
  const steps=[`\\text{평균}=\\dfrac{${sum}}{${n}}`];
  let total=values[0];
  for(let k=1;k<values.length;k++){
    total+=values[k];
    const rest=values.slice(k+1).map(v=>v<0?`(${v})`:String(v));
    steps.push(`=\\dfrac{${[String(total),...rest].join('+')}}{${n}}`);
  }
  steps.push(`=${mean}`,`\\text{편차}:\\quad ${deltas.join(',\\ ')}`,`\\text{분산}=\\dfrac{${squares}}{${n}}`);
  const squared=deltas.map(d=>d*d);
  for(let k=0;k<squared.length;k++){
    const terms=squared.map((v,z)=>z<=k?String(v):`(${deltas[z]})^2`);
    steps.push(`=\\dfrac{${terms.join('+')}}{${n}}`);
  }
  let squareTotal=squared[0];
  for(let k=1;k<squared.length;k++){
    squareTotal+=squared[k];
    steps.push(`=\\dfrac{${[squareTotal,...squared.slice(k+1)].join('+')}}{${n}}`);
  }
  if(g>1)steps.push(`=\\dfrac{${sumSq}\\div${g}}{${n}\\div${g}}`);
  steps.push(`=${fraction(vn,vd)}`);
  if(wantStd){
    steps.push(`\\text{표준편차}=\\sqrt{${fraction(vn,vd)}}`);
    if(level===5)steps.push(`=\\sqrt{${a}^2\\times2}`);
    else if(level===3){
      steps.push(`=\\sqrt{\\dfrac{${5*a*a}}{2}\\times\\dfrac{2}{2}}`,`=\\dfrac{\\sqrt{${10*a*a}}}{2}`);
      if(a!==1)steps.push(`=\\dfrac{${a}\\sqrt{10}}{2}`);
      if(a%2===0){const g=gcd(a,2);steps.push(`=\\dfrac{(${a}\\div${g})\\sqrt{10}}{2\\div${g}}`);}
    }
    else steps.push(`=\\sqrt{${a}^2}`);
    steps.push(`=${answer}`);
  }
  return item(q,answer,steps,`${n}개 자료의 평균과 ${name}`,level);
}
function coeff(n,r){return `${n===1?'':n}\\sqrt{${r}}`;}
module.exports={unitId:'m3-semester2',title:'산포도',skills:[['variance','분산 계산',i=>stats(i,false)],['standard-deviation','표준편차 계산',i=>stats(i,true)]].map(([slug,title,make])=>({id:`m3-semester2-${slug}`,title,grade:'M3',count:1600,make}))};
