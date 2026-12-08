'use strict';

// 2022 revised middle-school mathematics: square roots and their operations.
// Original deterministic exercises; every radicand used below is positive.
const bases = [2,3,5,6,7,10,11,13,14,15,17,19,21,22,23,26,29,30,31,33];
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
  if(!Number.isInteger(index)||index<0||index>=1600) throw RangeError('index 0..1599');
  const level=index<1200?Math.floor(index/400)+1:index<1400?4:5;
  const j=index<1200?index%400:index<1400?index-1200:index-1400;
  return {level,r:bases[j%20],k:Math.floor(j/20)+2};
}
function simplify(i) {
  const {level,r,k}=position(i), n=k*k*r, s=root(n),t=`${k}\\times${k}\\times${r}`, out=coeff(k,r);
  if(level===1)return item(s,out,[s,`=${root(t)}`,`=${k}${root(r)}`],'제곱인수 꺼내기',level);
  if(level===2)return item(`2${s}`,coeff(2*k,r),[`2${s}`,`=2${root(t)}`,`=2\\times${k}${root(r)}`,`=${coeff(2*k,r)}`],'계수가 있는 근호 간단히 하기',level);
  const factor=level===5?2:1, den=level===3?2:3, numerator=factor*k, g=gcd(numerator,den);
  const expr=`\\dfrac{${factor===1?'':factor}${s}}{${den}}`,answer=radicalFrac(numerator,den,r);
  const steps=[expr,`=\\dfrac{${factor===1?'':factor}${root(t)}}{${den}}`];
  if(factor!==1)steps.push(`=\\dfrac{${factor}\\times${k}${root(r)}}{${den}}`);
  steps.push(`=\\dfrac{${numerator}${root(r)}}{${den}}`);
  if(g>1)steps.push(`=\\dfrac{(${numerator}\\div${g})${root(r)}}{${den}\\div${g}}`,`=${answer}`);
  return item(expr,answer,steps,'분수의 분자에 있는 제곱근 간단히 하기',level);
}
function add(i) {
  const {level,r,k}=position(i), a=coeff(k,r), b=root(r); let expr,steps,result;
  if(level===1){expr=`${a}+${b}`;result=k+1;steps=[expr,`=(${k}+1)${b}`,`=${coeff(result,r)}`];}
  if(level===2){expr=`${a}-${b}`;result=k-1;steps=[expr,`=(${k}-1)${b}`,`=${coeff(result,r)}`];}
  if(level===3){expr=`${root(4*r)}+${a}`;result=k+2;steps=[expr,`=${root(`4\\times${r}`)}+${a}`,`=2${b}+${a}`,`=(2+${k})${b}`,`=${coeff(result,r)}`];}
  if(level===4){expr=`${root(4*r)}+${root(9*r)}+${a}`;result=k+5;steps=[expr,`=${root(`4\\times${r}`)}+${root(9*r)}+${a}`,`=2${b}+${root(9*r)}+${a}`,`=2${b}+${root(`9\\times${r}`)}+${a}`,`=2${b}+3${b}+${a}`,`=(2+3+${k})${b}`,`=${coeff(result,r)}`];}
  if(level===5){expr=`${root(9*r)}-${root(4*r)}+${a}`;result=k+1;steps=[expr,`=${root(`9\\times${r}`)}-${root(4*r)}+${a}`,`=3${b}-${root(4*r)}+${a}`,`=3${b}-${root(`4\\times${r}`)}+${a}`,`=3${b}-2${b}+${a}`,`=(3-2+${k})${b}`,`=${coeff(result,r)}`];}
  return item(expr,coeff(result,r),steps,'동류 근호의 덧셈과 뺄셈',level);
}
function multiply(i) {
  const {level,r,k}=position(i), b=root(r), big=root(k*k*r); let expr,answer,steps;
  if(level===1){expr=`${b}\\times${big}`;answer=String(k*r);steps=[expr,`=${b}\\times${k}${b}`,`=${k}\\times${b}\\times${b}`,`=${k}\\times${r}`,`=${answer}`];}
  if(level===2){expr=`${k}${b}\\times2${b}`;answer=String(2*k*r);steps=[expr,`=${k}\\times2\\times${b}\\times${b}`,`=${2*k}\\times${r}`,`=${answer}`];}
  if(level===3){expr=`${big}\\div${b}`;answer=String(k);steps=[expr,`=${k}${b}\\div${b}`,`=${k}\\times(${b}\\div${b})`,`=${k}\\times1`,`=${k}`];}
  if(level===4){expr=`${k}${b}\\div(2${b})`;answer=frac(k,2);steps=[expr,`=\\dfrac{${k}${b}}{2${b}}`,`=\\dfrac{${k}}{2}\\times\\dfrac{${b}}{${b}}`,`=\\dfrac{${k}}{2}\\times1`,`=\\dfrac{${k}}{2}`];if(k%2===0)steps.push(`=\\dfrac{${k}\\div2}{2\\div2}`,`=${answer}`);}
  if(level===5){expr=`${k}${b}\\times2${b}\\div${b}`;answer=coeff(2*k,r);steps=[expr,`=${k}\\times2\\times${b}\\times${b}\\div${b}`,`=${2*k}\\times${r}\\div${b}`,`=\\dfrac{${2*k*r}}{${b}}`,`=\\dfrac{${2*k*r}\\times${b}}{${b}\\times${b}}`,`=\\dfrac{${2*k*r}${b}}{${r}}`,`=\\dfrac{(${2*k*r}\\div${r})${b}}{${r}\\div${r}}`,`=${answer}`];}
  return item(expr,answer,steps,'근호의 곱셈과 나눗셈',level);
}
module.exports={unitId:'m3-radicals',title:'제곱근의 계산',skills:[['simplify','제곱근 간단히 하기',simplify],['add-subtract','근호의 덧셈과 뺄셈',add],['multiply-divide','근호의 곱셈과 나눗셈',multiply]].map(([slug,title,make])=>({id:`m3-radicals-${slug}`,title,grade:'M3',count:1600,make}))};
