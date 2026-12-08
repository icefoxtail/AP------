'use strict';
const count=1600;
const spec=i=> i<400?[1,i]:i<800?[2,i-400]:i<1200?[3,i-800]:i<1400?[4,i-1200]:[5,i-1400];
const add=n=>n===0?'':n<0?`${n}`:`+${n}`;
const par=n=>n<0?`(${n})`:`${n}`;
const L=a=>a.map(t=>`$${t}$`).join('<br>');
const make=(question,answer,steps,family,level)=>{ steps=steps.filter((s,i)=>i===0||s!==steps[i-1]);return ({question:`다음 문제를 푸시오.<br>$${question}$`,answer:`$${answer}$`,solution:L(steps),family,long:steps.length>=7,practiceLevel:level});};
const skill=(slug,title,fn)=>({id:`m2-linear-solving-${slug}`,title,grade:'M2',count,make:fn});
module.exports={unitId:'m2-linear-solving',title:'일차부등식과 연립방정식',skills:[
 skill('inequalities','일차부등식',i=>{
  const [level,n]=spec(i), a=Math.floor(n/20)+2,b=n%20+1,t=b-10;let q,ans,steps;
  if(level===1){q=`x+${b}>${a+b}`;ans=`x>${a}`;steps=[q,`x+${b}-${b}>${a+b}-${b}`,`x>${a}`];}
  if(level===2){q=`${a}x+${b}>${a*t+b}`;ans=`x>${t}`;steps=[q,`${a}x+${b}-${b}>${a*t+b}-${b}`,`${a}x>${a*t}`,`\\dfrac{${a}x}{${a}}>\\dfrac{${a*t}}{${a}}`,ans];}
  if(level===3){q=`-${a}x+${b}>${-a*t+b}`;ans=`x<${t}`;steps=[q,`-${a}x+${b}-${b}>${-a*t+b}-${b}`,`-${a}x>${-a*t}`,`\\dfrac{-${a}x}{-${a}}<\\dfrac{${-a*t}}{-${a}}`,ans];}
  if(level===4){q=`${a}(x+${b})>${a*(t+b)}`;ans=`x>${t}`;steps=[q,`${a}x+${a*b}>${a*(t+b)}`,`${a}x+${a*b}-${a*b}>${a*(t+b)}-${a*b}`,`${a}x>${a*t}`,`\\dfrac{${a}x}{${a}}>\\dfrac{${a*t}}{${a}}`,ans];}
  if(level===5){q=`-${a}(x+${b})>${-a*(t+b)}`;ans=`x<${t}`;steps=[q,`-${a}x-${a*b}>${-a*(t+b)}`,`-${a}x-${a*b}+${a*b}>${-a*(t+b)}+${a*b}`,`-${a}x>${-a*t}`,`\\dfrac{-${a}x}{-${a}}<\\dfrac{${-a*t}}{-${a}}`,ans];}
  if(n%2){q=q.replace(/>/g,'\\ge ').replace(/</g,'\\le ');ans=ans.replace(/>/g,'\\ge ').replace(/</g,'\\le ');steps=steps.map(s=>s.replace(/>/g,'\\ge ').replace(/</g,'\\le '));}
  return make(q,ans,steps,'부등식의 성질',level);
 }),
 skill('substitution','연립방정식 대입법',i=>{
  const [level,n]=spec(i), x=Math.floor(n/20)+1,y=n%20+1;let p=1,k=1;if(level===3)k=2;if(level===4)p=2;if(level===5){p=2;k=3;}
  const c=p*x-k*y, d=p*x+y;
  const first=level===1?`x=${x}`:`${p===1?'':p}x=${k===1?'':k}y${add(c)}`;
  const second=`${p===1?'':p}x+y=${d}`;
  const eq=`\\begin{cases}${first}\\\\${second}\\end{cases}`;
  const ky=k+1, val=ky*y;
  const steps=level===1?[eq,`${x}+y=${d}`,`${x}+y-${x}=${d}-${x}`,`y=${y}`,`x=${x}`]:[eq,`${k===1?'':k}y${add(c)}+y=${d}`,`${ky}y${add(c)}=${d}`,`${ky}y${add(c)}-${par(c)}=${d}-${par(c)}`,`${ky}y=${val}`,`\\dfrac{${ky}y}{${ky}}=\\dfrac{${val}}{${ky}}`,`y=${y}`,`${p===1?'':p}x+${y}=${d}`,`${p===1?'':p}x+${y}-${y}=${d}-${y}`,`${p===1?'':p}x=${p*x}`];
  if(level!==1&&p!==1)steps.push(`\\dfrac{${p}x}{${p}}=\\dfrac{${p*x}}{${p}}`);
  if(level!==1)steps.push(`x=${x}`);
  return make(eq,`x=${x},\\quad y=${y}`,steps,'대입하여 한 미지수 소거',level);
 }),
 skill('elimination','연립방정식 가감법',i=>{
  const [level,n]=spec(i),x=Math.floor(n/20)+1,y=n%20+1,p=level===1?1:level===2?2:level===3?3:level===4?2:3,q=level===1?1:level===2?1:level===3?2:level===4?1:2;
  const r=level<4?1:2,s=level<4?1:3,c=p*x+r*y,d=q*x-s*y;
  const term=(v,vname)=>v===1?vname:`${v}${vname}`;
  const e1=`${term(p,'x')}+${term(r,'y')}=${c}`,e2=`${term(q,'x')}-${term(s,'y')}=${d}`;
  const eq=`\\begin{cases}${e1}\\\\${e2}\\end{cases}`;
  const steps=[eq];
  if(level>=4){steps.push(`3(${term(p,'x')}+2y)=3\\times${c}`,`${3*p}x+6y=${3*c}`,`2(${term(q,'x')}-3y)=2\\times${par(d)}`,`${2*q}x-6y=${2*d}`);}
  const coeff=level<4?p+q:3*p+2*q;
  if(level<4)steps.push(`(${term(p,'x')}+${term(r,'y')})+(${term(q,'x')}-${term(s,'y')})=${c}+${par(d)}`,`${term(p,'x')}+${term(q,'x')}+${term(r,'y')}-${term(s,'y')}=${c}+${par(d)}`,`${term(p,'x')}+${term(q,'x')}+0=${c+d}`);
  else steps.push(`(${3*p}x+6y)+(${2*q}x-6y)=${3*c}+${par(2*d)}`,`${3*p}x+${2*q}x+6y-6y=${3*c}+${par(2*d)}`,`${3*p}x+${2*q}x+0=${3*c+2*d}`);
  steps.push(`${coeff}x=${coeff*x}`,`\\dfrac{${coeff}x}{${coeff}}=\\dfrac{${coeff*x}}{${coeff}}`,`x=${x}`,`${p}\\times${x}+${term(r,'y')}=${c}`,`${p*x}+${term(r,'y')}=${c}`,`${p*x}+${term(r,'y')}-${p*x}=${c}-${p*x}`,`${term(r,'y')}=${r*y}`);
  if(r!==1)steps.push(`\\dfrac{${r}y}{${r}}=\\dfrac{${r*y}}{${r}}`);
  steps.push(`y=${y}`);
  return make(eq,`x=${x},\\quad y=${y}`,steps,'계수를 맞추어 가감',level);
 })
]};
