'use strict';

// 2022 mathematics: trigonometric ratios, inscribed angles, variance and standard deviation.
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fraction=(a,b)=>{const g=gcd(a,b);a/=g;b/=g;return b===1?`${a}`:`\\dfrac{${a}}{${b}}`;};
const fmt=n=>String(n);
const m=s=>`$${s}$`;
function position(i){if(!Number.isInteger(i)||i<0||i>=1600)throw RangeError('index 0..1599');return {level:i<1200?Math.floor(i/400)+1:i<1400?4:5,j:i<1200?i%400:i<1400?i-1200:i-1400};}
const angleStageSizes=[80,80,80,80,50];
function anglePosition(i){const total=angleStageSizes.reduce((a,b)=>a+b,0);if(!Number.isInteger(i)||i<0||i>=total)throw RangeError(`angle index 0..${total-1}`);let j=i;for(let k=0;k<angleStageSizes.length;k++){if(j<angleStageSizes[k])return {level:k+1,j};j-=angleStageSizes[k];}}
function item(question,answer,steps,family,level){steps=steps.filter((s,i)=>i===0||s.replace(/\s/g,'')!==steps[i-1].replace(/\s/g,''));return {question,answer:m(answer),solution:steps.map(m).join('<br>'),family,long:steps.length>=7,practiceLevel:level};}
function radicalFraction(n,r,d){let g=gcd(n,d);n/=g;d/=g;let top=`${n===1?'':n}\\sqrt{${r}}`;return d===1?top:`\\dfrac{${top}}{${d}}`;}
function trig(i){
  const {level,j}=position(i),h=j+1;
  if(level===2){
    const q=`직각삼각형 $ABC$에서 $\\angle C=90^\\circ$, $\\angle A=30^\\circ$, $BC=${h}$이다. 빗변 $AB$의 길이를 구하시오.`;
    return item(q,String(2*h),[`\\sin30^\\circ=\\dfrac{BC}{AB}`,`\\dfrac{1}{2}=\\dfrac{${h}}{AB}`,`AB=2\\times${h}`,`AB=${2*h}`],'사인으로 빗변 구하기',level);
  }
  if(level===3){
    const q=`직각삼각형 $ABC$에서 $\\angle C=90^\\circ$, $\\angle A=60^\\circ$, $AC=${h}$이다. 변 $BC$의 길이를 구하시오.`;
    const ans=coeff(h,3);
    return item(q,ans,[`\\tan60^\\circ=\\dfrac{BC}{AC}`,`\\sqrt{3}=\\dfrac{BC}{${h}}`,`BC=${h}\\times\\sqrt{3}`,`BC=${ans}`],'탄젠트로 다른 직각변 구하기',level);
  }
  if(level===5){
    const ans=radicalFraction(2*h,3,3), q=`직각삼각형 $ABC$에서 $\\angle C=90^\\circ$, $\\angle A=60^\\circ$, $BC=${h}$이다. 빗변 $AB$의 길이를 구하시오.`;
    const steps=[`\\sin60^\\circ=\\dfrac{BC}{AB}`,`\\dfrac{\\sqrt{3}}{2}=\\dfrac{${h}}{AB}`,`\\sqrt{3}\\times AB=2\\times${h}`,`\\sqrt{3}\\times AB=${2*h}`,`AB=\\dfrac{${2*h}}{\\sqrt{3}}`,`AB=\\dfrac{${2*h}\\times\\sqrt{3}}{\\sqrt{3}\\times\\sqrt{3}}`,`AB=\\dfrac{${2*h}\\sqrt{3}}{3}`];
    if((2*h)%3===0)steps.push(`AB=\\dfrac{(${2*h}\\div3)\\sqrt{3}}{3\\div3}`,`AB=${ans}`);
    return item(q,ans,steps,'사인으로 빗변을 구하고 분모 유리화',level);
  }
  const patterns=level===1?[[30,true],[30,false],[60,true],[60,false]]:[[45,true],[45,false],[30,false],[60,true]];
  const n=Math.floor(j/4)+(level===1?1:101),[angle,opposite]=patterns[j%4],side=opposite?'BC':'AC',ratio=opposite?'\\sin':'\\cos';
  const radicand=angle===45?2:(angle===30? (opposite?1:3):(opposite?3:1));
  const special=radicand===1?'\\dfrac{1}{2}':`\\dfrac{\\sqrt{${radicand}}}{2}`;
  const ans=radicand===1?fraction(n,2):radicalFraction(n,radicand,2);
  const q=`직각삼각형 $ABC$에서 $\\angle C=90^\\circ$, $\\angle A=${angle}^\\circ$, 빗변 $AB=${n}$이다. 변 $${side}$의 길이를 구하시오.`;
  const steps=[`${ratio}${angle}^\\circ=\\dfrac{${side}}{AB}`,`${special}=\\dfrac{${side}}{${n}}`,`${side}=${n}\\times${special}`,`${side}=${radicand===1?`\\dfrac{${n}}{2}`:`\\dfrac{${n===1?'':n}\\sqrt{${radicand}}}{2}`}`];
  if(n%2===0){steps.push(`${side}=\\dfrac{(${n}\\div2)${radicand===1?'':`\\sqrt{${radicand}}`}}{2\\div2}`,`${side}=${ans}`);}
  return item(q,ans,steps,opposite?'사인으로 대변 길이':'코사인으로 인접 변 길이',level);
}
function angle(i){
  const {level,j}=anglePosition(i);let question,answer,steps;
  if(level===1){let a=20+j;question=`한 원에서 중심각 $\\angle AOB=${fmt(a)}^\\circ$이고, 점 $P$는 중심각이 나타내는 작은 호 $AB$ 위에 있지 않다. 원주각 $\\angle APB$의 크기를 구하시오.`;answer=`${fmt(a/2)}^\\circ`;steps=[`\\angle APB=\\dfrac{1}{2}\\angle AOB`,`=\\dfrac{${fmt(a)}}{2}^\\circ`,`=${answer}`];}
  if(level===2){let a=10+j;question=`한 원에서 점 $P$는 작은 호 $AB$ 위에 있지 않고, 원주각 $\\angle APB=${fmt(a)}^\\circ$이다. 작은 중심각 $\\angle AOB$의 크기를 구하시오.`;answer=`${fmt(2*a)}^\\circ`;steps=[`\\angle AOB=2\\angle APB`,`=2\\times${fmt(a)}^\\circ`,`=${answer}`];}
  if(level===3){let a=20+j;question=`원에 내접하는 사각형 $ABCD$에서 $\\angle A=${fmt(a)}^\\circ$이다. 대각 $\\angle C$의 크기를 구하시오.`;answer=`${fmt(180-a)}^\\circ`;steps=[`\\angle A+\\angle C=180^\\circ`,`${fmt(a)}^\\circ+\\angle C=180^\\circ`,`\\angle C=180^\\circ-${fmt(a)}^\\circ`,`\\angle C=${answer}`];}
  if(level===4){let x=5+j,a=2*x+1;question=`한 원 위의 서로 다른 점 $P,Q$는 현 $AB$의 같은 쪽에 있다. $\\angle APB=${fmt(a)}^\\circ$, $\\angle AQB=(2x+1)^\\circ$일 때 $x$를 구하시오.`;answer=fmt(x);steps=[`\\angle APB=\\angle AQB`,`2x+1=${fmt(a)}`,`2x=${fmt(a)}-1`,`2x=${fmt(2*x)}`,`x=${answer}`];}
  if(level===5){let a=20+3*j,n=170-a;question=`원에 내접하는 사각형 $ABCD$에서 대각의 크기가 각각 $\\angle A=(x+10)^\\circ$, $\\angle C=(2x+${fmt(a)})^\\circ$이다. $x$를 구하시오.`;answer=fmt(n/3);steps=[`\\angle A+\\angle C=180^\\circ`,`(x+10)+(2x+${fmt(a)})=180`,`x+10+2x+${fmt(a)}=180`,`3x+10+${fmt(a)}=180`,`3x+${fmt(10+a)}=180`,`3x+${fmt(10+a)}-${fmt(10+a)}=180-${fmt(10+a)}`,`3x=180-${fmt(10+a)}`,`3x=${fmt(n)}`,`\\dfrac{3x}{3}=\\dfrac{${fmt(n)}}{3}`,`x=\\dfrac{${fmt(n)}}{3}`,`x=${answer}`];}
  const family=['중심각에서 원주각 구하기','원주각에서 중심각 구하기','내접사각형의 대각 구하기','같은 현의 원주각으로 미지수 구하기','내접사각형의 대각 합으로 일차방정식 풀기'][level-1];
  return item(question,answer,steps,family,level);
}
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
module.exports={unitId:'m3-semester2',title:'삼각비·원주각·산포도',skills:[['trig-length','삼각비로 길이 구하기',trig],['inscribed-angle','원주각의 각도 계산',angle],['variance','분산 계산',i=>stats(i,false)],['standard-deviation','표준편차 계산',i=>stats(i,true)]].map(([slug,title,make])=>({id:`m3-semester2-${slug}`,title,grade:'M3',count:slug==='inscribed-angle'?angleStageSizes.reduce((a,b)=>a+b,0):1600,make}))};
