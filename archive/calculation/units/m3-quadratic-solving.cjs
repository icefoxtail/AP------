'use strict';
const count=1600;
const spec=i=>i<400?[1,i]:i<800?[2,i-400]:i<1200?[3,i-800]:i<1400?[4,i-1200]:[5,i-1400];
const term=(n,v='')=>n===0?'':`${n<0?'-':'+'}${Math.abs(n)===1&&v?'':Math.abs(n)}${v}`;
const form=(a,b,c)=>`${a===1?'':a}x^{2}${term(b,'x')}${term(c)}=0`;
const fact=r=>`(x${term(-r)})`;
const sqrt=n=>{let a=1;for(let k=2;k*k<=n;k++)if(n%(k*k)===0)a=k;const d=n/(a*a);return d===1?`${a}`:`${a===1?'':a}\\sqrt{${d}}`;};
const sqrts=n=>{let a=1;for(let k=2;k*k<=n;k++)if(n%(k*k)===0)a=k;return [a,n/(a*a)];};
const radicands=[2,3,5,6,7,8,10,11,12,13,14,15,17,18,19,20,21,22,23,24];
const pair=n=>{for(let r=-14;r<=14;r++)for(let s=r;s<=14;s++)if(n--===0)return [r,s];};
const wrap=(q,answer,lines,family,level)=>{lines=lines.filter((s,i)=>i===0||s.replace(/\s/g,'')!==lines[i-1].replace(/\s/g,''));return {question:`다음 방정식을 푸시오.<br>$${q}$`,answer:`$${answer}$`,solution:lines.map(s=>`$${s}$`).join('<br>'),family,long:lines.length>=7,practiceLevel:level};};
const skill=(slug,title,make)=>({id:`m3-quadratic-solving-${slug}`,title,grade:'M3',count,make});
module.exports={unitId:'m3-quadratic-solving',title:'이차방정식',skills:[
 skill('factor','인수분해',i=>{
  const [level,n]=spec(i),[r,s]=pair(n), B=-(r+s),C=r*s, base=form(1,B,C), scaled=form(2,2*B,2*C), f=`${fact(r)}${fact(s)}=0`;
  let q,ls;
  if(level===1){q=f;ls=[q];}
  if(level===2){q=C===0?`x^{2}${term(B,'x')}+1=1`:`x^{2}${term(B,'x')}=${-C}`;ls=C===0?[q,`x^{2}${term(B,'x')}+1-1=1-1`,base,f]:[q,`x^{2}${term(B,'x')}${term(C)}=${-C}${term(C)}`,base,f];}
  if(level===3){q=scaled;ls=[q,`\\dfrac{2x^{2}${term(2*B,'x')}${term(2*C)}}{2}=\\dfrac{0}{2}`,base,f];}
  if(level===4){q=`x^{2}${term(B+1,'x')}${term(C)}=x`;ls=[q,`x^{2}${term(B+1,'x')}${term(C)}-x=x-x`,base,f];}
  if(level===5){q=`2x^{2}${term(2*B+2,'x')}${term(2*C)}=2x`;ls=[q,`2x^{2}${term(2*B+2,'x')}${term(2*C)}-2x=2x-2x`,scaled,`\\dfrac{2x^{2}${term(2*B,'x')}${term(2*C)}}{2}=\\dfrac{0}{2}`,base,f];}
  ls.push(r===s?`x${term(-r)}=0`:`x${term(-r)}=0\\quad\\text{또는}\\quad x${term(-s)}=0`);
  ls.push(r===s?`x=${r}`:`x=${r}\\quad\\text{또는}\\quad x=${s}`);
  const family=['곱이 0인 꼴에서 바로 풀기','이항하여 인수분해하기','양변을 나누고 인수분해하기','x항을 이항하고 인수분해하기','이항·계수 약분 후 인수분해하기'][level-1];
  return wrap(q,r===s?`x=${r}`:`x=${r},\\ ${s}`,ls,family,level);
 }),
 skill('square-root','제곱근 이용',i=>{
  const [level,n]=spec(i), a=Math.floor(n/20)+1,d=radicands[n%20],h=level>=3?(a<=9?a-10:a-9):a-10,rad=sqrt(d),[k,v]=sqrts(d),ax2=`${a===1?'':a}x^{2}`;
  let q,ls,ans;
  if(level<=2){q=level===1?`${ax2}=${a*d}`:`${ax2}+1=${a*d+1}`;ans=`x=\\pm ${rad}`;ls=[q];if(level===2)ls.push(`${ax2}+1-1=${a*d+1}-1`,`${ax2}=${a*d}`);ls.push(`\\dfrac{${ax2}}{${a}}=\\dfrac{${a*d}}{${a}}`,`x^{2}=${d}`,`x=\\pm\\sqrt{${d}}`);if(k>1&&v>1)ls.push(`x=\\pm\\sqrt{${k*k}\\times ${v}}`);ls.push(ans);}
  else {const m=level===3?1:2,extra=level===5?1:0,inside=h===0?'x^{2}':`(x${term(-h)})^{2}`;q=`${m===1?'':m}${inside}${extra?'+1':''}=${m*d+extra}`;ans=h===0?`x=\\pm ${rad}`:`x=${h}\\pm ${rad}`;ls=[q];if(extra)ls.push(`${m}${inside}+1-1=${m*d+extra}-1`,`${m}${inside}=${m*d}`);if(m>1)ls.push(`\\dfrac{${m}${inside}}{${m}}=\\dfrac{${m*d}}{${m}}`,`${inside}=${d}`);ls.push(`x${term(-h)}=\\pm\\sqrt{${d}}`);if(k>1&&v>1)ls.push(`x${term(-h)}=\\pm\\sqrt{${k*k}\\times ${v}}`);ls.push(`x${term(-h)}=\\pm ${rad}`);if(h!==0)ls.push(`x${term(-h)}+(${h})=${h}\\pm ${rad}`);ls.push(ans);}
  const family=['제곱근을 이용해 양쪽 근 구하기','상수항 이항 후 제곱근 이용하기','완전제곱식의 제곱근 구하기','계수로 나눈 뒤 완전제곱식의 제곱근 구하기','상수항 이항·계수 약분 후 제곱근 이용하기'][level-1];
  return wrap(q,ans,ls,family,level);
 }),
 skill('formula','근의 공식',i=>{
  const [level,n]=spec(i);let A,B,C,D,q,ls,ans;
  if(level===1){const [r,s]=pair(n);A=1;B=-(r+s);C=r*s;D=(s-r)**2;q=form(A,B,C);ans=r===s?`x=${r}`:`x=${r},\\ ${s}`;ls=[q,`a=1,\\quad b=${B},\\quad c=${C}`,`D=(${B})^{2}-4\\times1\\times(${C})`,`D=${B*B}-(${4*C})`,`D=${D}`,`x=\\dfrac{-(${B})\\pm\\sqrt{${D}}}{2\\times1}`,`x=\\dfrac(${-B}\\pm ${s-r}){2}`,r===s?`x=${r}`:`x=${r}\\quad\\text{또는}\\quad x=${s}`];ls[ls.length-2]=`x=\\dfrac{${-B}\\pm ${s-r}}{2}`;return wrap(q,ans,ls,'근의 공식과 완전제곱 판별식',level);}
  const h=Math.floor(n/20)-9,d=radicands[n%20],rad=sqrt(d),[k,v]=sqrts(d);A=level===2?1:level<=4?2:3;B=-2*A*h;C=A*(h*h-d);D=4*A*A*d;
  q=form(A,B,C);ls=[q];
  if(level===4){q=`${A}x^{2}${term(B+2,'x')}${term(C)}=2x`;ls=[q,`${A}x^{2}${term(B+2,'x')}${term(C)}-2x=2x-2x`,form(A,B,C)];}
  if(level===5){q=`${A}x^{2}${term(B,'x')}${term(C+1)}=1`;ls=[q,`${A}x^{2}${term(B,'x')}${term(C+1)}-1=1-1`,form(A,B,C)];}
  ans=h===0?`x=\\pm ${rad}`:`x=${h}\\pm ${rad}`;
  ls.push(`a=${A},\\quad b=${B},\\quad c=${C}`,`D=(${B})^{2}-4\\times${A}\\times(${C})`,`D=${B*B}-(${4*A*C})`,`D=${D}`,`x=\\dfrac{-(${B})\\pm\\sqrt{${D}}}{2\\times${A}}`,`x=\\dfrac{${-B}\\pm\\sqrt{${(2*A*k)**2}\\times ${v}}}{${2*A}}`,`x=\\dfrac{${-B}\\pm ${2*A*k}${v===1?'':`\\sqrt{${v}}`}}{${2*A}}`,ans);
  const family=['근의 공식-완전제곱 판별식','근의 공식-계수 1의 근호 판별식','근의 공식-계수 2의 근호 판별식','이항 후 근의 공식-계수 2','상수항 이항 후 근의 공식-계수 3'][level-1];
  return wrap(q,ans,ls,family,level);
 })
]};
