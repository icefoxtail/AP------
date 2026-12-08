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
module.exports={unitId:'m2-semester2',title:'경우의 수와 확률',skills:[
 skill('probability','경우의 수와 확률',[one,three,three,two.filter(x=>x.r>=2),twoDifferentColors],probability)
]};
