'use strict';

// 2022 revised middle-school mathematics: square roots and their operations.
// Original deterministic exercises; every radicand used below is positive.
const bases = [2,3,5,6,7,10,11,13,14,15];
const introductoryPairs = [
  [2,2],[3,2],[5,2],[6,2],[7,2],[10,2],[11,2],[13,2],[14,2],[15,2],
  [2,3],[3,3],[5,3],[6,3],[7,3],[10,3],[11,3],[13,3],[14,3],[15,3],
  [2,4],[3,4],[5,4],[6,4],[7,4],
  [2,5],[3,5],[5,5],[6,5],[7,5]
];
const divisionPairs = introductoryPairs.filter(([,k])=>k>2);
const distinctProductPairs = [[2,3],[2,5],[3,5],[2,7],[3,7]];
const introductoryStageSizes = [30,30,30,30,30];
const practiceStageSizes = [50,50,50,50,50];
const multiplicationStageSizes = [30,30,30,divisionPairs.length,bases.length*distinctProductPairs.length];
const totalIntroductoryStock = introductoryStageSizes.reduce((sum,size)=>sum+size,0);
const totalPracticeStock = practiceStageSizes.reduce((sum,size)=>sum+size,0);
const totalMultiplicationStock = multiplicationStageSizes.reduce((sum,size)=>sum+size,0);
const root = n => `\\sqrt{${n}}`;
const coeff = (n, r) => n===0 ? '0' : `${n===1?'':n===-1?'-':n}${root(r)}`;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(a,b)=> {const g=gcd(a,b);a/=g;b/=g;return b===1?`${a}`:`\\dfrac{${a}}{${b}}`;};
const radicalFrac=(n,d,r)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?coeff(n,r):`\\dfrac{${coeff(n,r)}}{${d}}`;};
const m=s=>`$${s}$`;
function item(expr,answer,steps,family,level) {
  return {question:`다음을 간단히 하시오. ${m(expr)}`,answer:m(answer),solution:steps.map(m).join('<br>'),family,long:steps.length>=7,practiceLevel:level};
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
function introductoryPosition(index) {
  const count=totalIntroductoryStock;
  if(!Number.isInteger(index)||index<0||index>=count) throw RangeError(`index 0..${count-1}`);
  let j=index;
  for(let level=1;level<=introductoryStageSizes.length;level++){
    const size=introductoryStageSizes[level-1];
    if(j<size){
      const [r,k]=introductoryPairs[j];
      return {level,j,r,k};
    }
    j-=size;
  }
  throw RangeError('introductory index out of range');
}
function simplify(i) {
  const {level,r,k}=introductoryPosition(i), n=k*k*r, s=root(n),t=`${k}\\times${k}\\times${r}`, out=coeff(k,r);
  if(level===1)return item(s,out,[s,`=${root(t)}`,`=${k}${root(r)}`],'정수계수 없는 근호 간단히 하기',level);
  if(level===2)return item(`2${s}`,coeff(2*k,r),[`2${s}`,`=2${root(t)}`,`=2\\times${k}${root(r)}`,`=${coeff(2*k,r)}`],'정수계수를 곱해 근호 간단히 하기',level);
  const factor=level===5?2:1, den=level===3?2:3, numerator=factor*k, g=gcd(numerator,den);
  const expr=`\\dfrac{${factor===1?'':factor}${s}}{${den}}`,answer=radicalFrac(numerator,den,r);
  const steps=[expr,`=\\dfrac{${factor===1?'':factor}${root(t)}}{${den}}`];
  if(factor!==1)steps.push(`=\\dfrac{${factor}\\times${k}${root(r)}}{${den}}`);
  steps.push(`=\\dfrac{${numerator}${root(r)}}{${den}}`);
  if(g>1)steps.push(`=\\dfrac{(${numerator}\\div${g})${root(r)}}{${den}\\div${g}}`,`=${answer}`);
  return item(expr,answer,steps,`분수의 근호 간단히 하기-${den===2?'분모 2':'분모 3'}${factor===2?' 계수 2':''}`,level);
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
function multiply(i) {
  const {level,r,k,pair}=multiplicationPosition(i), b=root(r), big=k?root(k*k*r):''; let expr,answer,steps;
  if(level===1){expr=`${b}\\times${big}`;answer=String(k*r);steps=[expr,`=${b}\\times${k}${b}`,`=${k}\\times${b}\\times${b}`,`=${k}\\times${r}`,`=${answer}`];}
  if(level===2){expr=`${k}${b}\\times2${b}`;answer=String(2*k*r);steps=[expr,`=${k}\\times2\\times${b}\\times${b}`,`=${2*k}\\times${r}`,`=${answer}`];}
  if(level===3){expr=`${big}\\div${b}`;answer=String(k);steps=[expr,`=${k}${b}\\div${b}`,`=${k}\\times(${b}\\div${b})`,`=${k}\\times1`,`=${k}`];}
  if(level===4){expr=`${k}${b}\\div(2${b})`;answer=frac(k,2);steps=[expr,`=\\dfrac{${k}${b}}{2${b}}`,`=\\dfrac{${k}}{2}\\times\\dfrac{${b}}{${b}}`,`=\\dfrac{${k}}{2}\\times1`,`=\\dfrac{${k}}{2}`];if(k%2===0)steps.push(`=\\dfrac{${k}\\div2}{2\\div2}`,`=${answer}`);}
  if(level===5){const [left,right]=pair;expr=`${root(left*r)}\\times${root(right*r)}`;answer=coeff(r,left*right);steps=[expr,`=\\sqrt{${left}\\times${r}\\times${right}\\times${r}}`,`=\\sqrt{${left*right}\\times${r}^{2}}`,`=${answer}`];}
  const family=['근호끼리 곱하기','계수와 근호를 곱하기','근호끼리 나누기','근호의 계수 나누기','서로 다른 근호를 곱해 공통 제곱인수 정리하기'][level-1];
  return item(expr,answer,steps,family,level);
}
function multiplicationPosition(index){
  if(!Number.isInteger(index)||index<0||index>=totalMultiplicationStock)throw RangeError(`index 0..${totalMultiplicationStock-1}`);
  let j=index;
  for(let level=1;level<=multiplicationStageSizes.length;level++){
    const size=multiplicationStageSizes[level-1];
    if(j<size){
      if(level===5)return {level,j,r:bases[j%bases.length],pair:distinctProductPairs[Math.floor(j/bases.length)]};
      const candidates=level===4?divisionPairs:introductoryPairs;
      const [r,k]=candidates[j];
      return {level,j,r,k};
    }
    j-=size;
  }
  throw RangeError('multiplication index out of range');
}
module.exports={unitId:'m3-radicals',title:'제곱근의 계산',skills:[['simplify','제곱근 간단히 하기',simplify,totalIntroductoryStock],['add-subtract','근호의 덧셈과 뺄셈',add,totalPracticeStock],['multiply-divide','근호의 곱셈과 나눗셈',multiply,totalMultiplicationStock]].map(([slug,title,make,count])=>({id:`m3-radicals-${slug}`,title,grade:'M3',count,make}))};
