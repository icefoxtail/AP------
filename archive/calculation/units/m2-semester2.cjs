'use strict';
// Original middle-school practice. Pools contain only small, meaningful cases.
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const M=x=>`$${x}$`;
const F=(n,d)=>`\\dfrac{${n}}{${d}}`;
const reduced=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):F(n,d)};
function reduceSteps(n,d,includeStart=true){
 const g=gcd(n,d),s=includeStart?[M(F(n,d))]:[];
 if(g>1){s.push(M(`=${F(`${n}\\div${g}`,`${d}\\div${g}`)}`),M(`=${reduced(n,d)}`));}
 else if(d===1)s.push(M(`=${n}`));
 return s;
}
function item(question,answer,steps,family,practiceLevel){return {question,answer:M(String(answer)),solution:steps.join('<br>'),family,long:steps.filter(s=>s.startsWith('$')).length>=7,practiceLevel}}
function skill(id,title,pools,produce){
 const rows=pools.flatMap((arr,i)=>arr.map(v=>({v,level:i+1})));
 return {id:`m2-semester2-${id}`,title,grade:'M2',count:rows.length,make(i){if(!Number.isInteger(i)||i<0||i>=rows.length)throw RangeError('index out of range');const x=rows[i];return produce(x.v,x.level)}};
}
const sim=[];
for(let a=2;a<=9;a++)for(let b=a+1;b<=10;b++)if(gcd(a,b)===1)for(let k=2;k<=10;k++)sim.push({a,b,k});
function similarity({a,b,k},level){
 const small=a*k,large=b*k,per=2*(a+b),bigper=per*k;
 let question,answer,s,family;
 if(level===1){
  question=`서로 닮은 두 삼각형의 작은 쪽과 큰 쪽의 닮음비가 ${M(`${a}:${b}`)}이다. 작은 삼각형의 한 변이 ${M(small)}일 때 대응하는 큰 삼각형의 변의 길이를 구하시오.`;
  answer=large;family='닮음비로 대응변 구하기';
  s=['구하는 길이를 $x$라 합니다.',M(`${small}:x=${a}:${b}`),M(`${a}x=${small}\\times${b}`),M(`${a}x=${small*b}`),M(`x=${small*b}\\div${a}`),M(`x=${answer}`)];
 }else if(level===2||level===3){
  question=`서로 닮은 두 삼각형의 대응하는 한 변의 길이가 차례로 ${M(a)}, ${M(b)}이다. 첫째 삼각형에서 길이가 ${M(a)}인 변과 다른 한 변의 길이가 ${M(small)}일 때, ${level===2?'길이가 '+M(small)+'인 변에 대응하는 둘째 삼각형의 변의 길이를 구하시오.':'길이가 '+M(small)+'인 변과 이에 대응하는 변의 길이의 합을 구하시오.'}`;
  answer=level===2?large:small+large;family=level===2?'대응변으로 닮음비를 찾기':'대응변을 구하고 길이 합 구하기';
  s=[`주어진 대응변의 비는 ${M(`${a}:${b}`)}입니다.`, '둘째 삼각형의 대응변을 $x$라 합니다.',M(`${small}:x=${a}:${b}`),M(`${a}x=${small}\\times${b}`),M(`${a}x=${small*b}`),M(`x=${small*b}\\div${a}`),M(`x=${large}`)];
  if(level===3)s.push(M(`${small}+${large}=${answer}`));
 } else {
  question=`가로와 세로가 각각 ${M(a)}, ${M(b)}인 직사각형과 닮은 큰 직사각형의 가로에 대응하는 변이 ${M(small)}이다. ${level===4?'큰 직사각형의 둘레':'두 직사각형의 둘레의 차'}를 구하시오.`;
  answer=level===4?bigper:bigper-per;family=level===4?'배율로 닮은 직사각형의 둘레':'닮은 직사각형의 둘레 차';
  s=['대응하는 길이에서 배율을 구합니다.',M(`${small}\\div${a}=${k}`),M(`${a}+${b}=${a+b}`),M(`${a+b}\\times2=${per}`),M(`${per}\\times${k}=${bigper}`)];
  if(level===5)s.push(M(`${bigper}-${per}=${answer}`));
 }
 return item(question,answer,s,family,level);
}
const triples=[];for(let a=3;a<=55;a++)for(let b=a+1;b<=55;b++){const c=Math.sqrt(a*a+b*b);if(Number.isInteger(c)&&c<=55)triples.push({a,b,c})}
function pyth({a,b,c},level){
 const findHyp=level===1,question=level===1?`직각삼각형의 두 직각변이 ${M(a)}, ${M(b)}이다. 빗변의 길이를 구하시오.`:level===2?`직각삼각형의 빗변이 ${M(c)}, 한 직각변이 ${M(a)}이다. 다른 직각변의 길이를 구하시오.`:level===3?`직각삼각형의 빗변이 ${M(c)}, 한 직각변이 ${M(a)}이다. 이 삼각형의 둘레를 구하시오.`:level===4?`직사각형의 대각선이 ${M(c)}, 가로가 ${M(a)}이다. 이 직사각형의 둘레를 구하시오.`:`직각삼각형의 빗변이 ${M(c)}, 한 직각변이 ${M(a)}이다. 이 삼각형의 넓이를 구하시오.`;
 let answer,s;
 if(findHyp){answer=c;s=['빗변의 길이를 양수인 $x$라 합니다.',M(`x^2=${a}^2+${b}^2`),M(`x^2=${a*a}+${b}^2`),M(`x^2=${a*a}+${b*b}`),M(`x^2=${c*c}`),M(`${c}^2=${c*c}`),M(`x=${c}`)]}
 else {s=['나머지 직각변의 길이를 양수인 $x$라 합니다.',M(`${a}^2+x^2=${c}^2`),M(`x^2=${c}^2-${a}^2`),M(`x^2=${c*c}-${a}^2`),M(`x^2=${c*c}-${a*a}`),M(`x^2=${b*b}`),M(`${b}^2=${b*b}`),M(`x=${b}`)];
  if(level===2)answer=b;
  if(level===3){answer=a+b+c;s.push(M(`${a}+${b}=${a+b}`),M(`${a+b}+${c}=${answer}`))}
  if(level===4){answer=2*(a+b);s.push(M(`${a}+${b}=${a+b}`),M(`${a+b}\\times2=${answer}`))}
  if(level===5){answer=a*b/2;s.push(M(`${a}\\times${b}=${a*b}`),M(`${a*b}\\div2=${answer}`))}
 }
 return item(question,answer,s,['','두 직각변에서 빗변','빗변에서 다른 직각변','직각삼각형의 둘레','직사각형의 둘레','직각삼각형의 넓이'][level],level);
}
const one=[],three=[],two=[];
for(let r=1;r<=12;r++)for(let b=1;b<=12;b++){one.push({r,b});if(r<=8&&b<=8)two.push({r,b});if(r<=8&&b<=8)for(let g=1;g<=5;g++)three.push({r,b,g})}
const twoDifferentColors=[...two.filter(({r,b})=>r!==1||b!==1),{r:1,b:9}];
function probability({r,b,g},level){
 let q,n,d,s,family;
 const assumption='각 공이 뽑힐 가능성은 같습니다.';
 if(level===1){d=r+b;n=r;q=`주머니에 빨간 공 ${M(r)}개와 파란 공 ${M(b)}개가 있다. 공 한 개를 임의로 꺼낼 때 빨간 공일 확률을 구하시오. ${assumption}`;s=[M(`${r}+${b}=${d}`)];family='한 색의 확률'}
 else if(level===2||level===3){d=r+b+g;n=r+b;q=`주머니에 빨간 공 ${M(r)}개, 파란 공 ${M(b)}개, 초록 공 ${M(g)}개가 있다. 공 한 개를 임의로 꺼낼 때 ${level===2?'빨간 공 또는 파란 공일':'초록 공이 아닐'} 확률을 구하시오. ${assumption}`;s=[M(`${r}+${b}=${r+b}`),M(`${r+b}+${g}=${d}`)];if(level===3)s.push(M(`${d}-${g}=${n}`));family=level===2?'두 색의 경우를 합하기':'반대 경우를 제외하기'}
 else {const total=r+b;d=total*(total-1);q=`주머니에 빨간 공 ${M(r)}개와 파란 공 ${M(b)}개가 있다. 한 개를 꺼내고 다시 넣지 않은 뒤 한 개 더 꺼낸다. ${level===4?'두 공이 모두 빨간색일':'빨간 공과 파란 공을 한 개씩 꺼낼'} 확률을 구하시오. 매번 남은 각 공이 뽑힐 가능성은 같습니다.`;s=[M(`${r}+${b}=${total}`),M(`${total}-1=${total-1}`),M(`${total}\\times${total-1}=${d}`)];
  if(level===4){n=r*(r-1);s.push(M(`${r}-1=${r-1}`),M(`${r}\\times${r-1}=${n}`));family='순서 있는 두 빨간 공'}
  else{
   n=2*r*b;family='빨강→파랑 또는 파랑→빨강의 두 순서';
   s.push('빨강을 먼저 뽑고 파랑을 다음에 뽑는 순서의 확률:',M(`${F(r,total)}\\times${F(b,total-1)}=${F(r*b,d)}`),
    '파랑을 먼저 뽑고 빨강을 다음에 뽑는 순서의 확률:',M(`${F(b,total)}\\times${F(r,total-1)}=${F(b*r,d)}`),
    '두 순서는 서로 다른 경우이므로 확률을 더합니다.',M(`${F(r*b,d)}+${F(b*r,d)}=${F(n,d)}`));
  }
 }
 if(level===5)s.push('이 합을 기약분수로 정리합니다.',...reduceSteps(n,d,false));
 else s.push('유리한 경우의 수를 전체 경우의 수로 나눕니다.',...reduceSteps(n,d));
 return item(q,reduced(n,d),s,family,level);
}
module.exports={unitId:'m2-semester2',title:'중2 2학기 계산',skills:[
 skill('similarity','닮음비와 길이',[sim,sim,sim,sim,sim],similarity),
 skill('pythagorean','피타고라스 정리로 길이 구하기',[triples,triples,triples,triples,triples],pyth),
 skill('probability','경우의 수와 확률',[one,three,three,two.filter(x=>x.r>=2),twoDifferentColors],probability)
]};
