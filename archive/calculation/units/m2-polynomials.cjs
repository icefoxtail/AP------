'use strict';
const coeff = (n, v) => n === 0 ? '' : n === 1 ? v : n === -1 ? `-${v}` : `${n}${v}`;
const poly = (a,b,c) => {
  let s = '';
  for (const [n,v] of [[a,'x^2'],[b,'x'],[c,'']]) {
    if (!n) continue;
    const term = v ? coeff(Math.abs(n),v) : String(Math.abs(n));
    s += s ? (n < 0 ? '-' : '+') + term : (n < 0 ? '-' : '') + term;
  }
  return s || '0';
};
const stageOf = i => i < 400 ? 1 : i < 800 ? 2 : i < 1200 ? 3 : i < 1400 ? 4 : 5;
const localOf = (i,s) => i - [0,0,400,800,1200,1400][s];
const make = (question, answer, steps, family, practiceLevel) => ({question, answer:`$${answer}$`, solution:steps.map((s,i)=>`$${i?'=':''}${s}$`).join('<br>'), family, long:steps.length-1>=7, practiceLevel});
const skill = (slug,title,fn) => ({ id:`m2-polynomials-${slug}`, title, grade:'M2', count:1600, make(i) { const s=stageOf(i), n=localOf(i,s), a=Math.floor(n/20)+1, b=n%20+1; return fn(a,b,s); } });
module.exports = { unitId:'m2-polynomials', title:'다항식의 계산', skills:[
  skill('add-subtract','다항식의 덧셈과 뺄셈',(a,b,s)=>{
    const c=s+1, subtract=s%2===0, sign=subtract?-1:1;
    const q=`(${poly(a,b,c)})${subtract?'-':'+'}(${poly(1,c,-1)})`;
    const expanded=`${poly(a,b,c)}${sign>0?'+':'-'}x^2${sign>0?'+':'-'}${c}x${sign>0?'-':'+'}1`;
    const grouped=`${coeff(a,'x^2')}${sign>0?'+':'-'}x^2+${coeff(b,'x')}${sign>0?'+':'-'}${c}x+${c}${sign>0?'-':'+'}1`;
    const step=`(${a}${sign>0?'+':'-'}1)x^2+(${b}${sign>0?'+':'-'}${c})x+(${c}${sign>0?'-':'+'}1)`;
    const step2=`${coeff(a+sign,'x^2')}+(${b}${sign>0?'+':'-'}${c})x+(${c}${sign>0?'-':'+'}1)`;
    const mid=poly(a+sign,b+sign*c,0)+`+(${c}${sign>0?'-':'+'}1)`;
    return make(`다음 식을 간단히 하시오. $${q}$`,poly(a+sign,b+sign*c,c-sign),[q,expanded,grouped,step,step2,mid,poly(a+sign,b+sign*c,c-sign)],subtract?'다항식의 뺄셈':'다항식의 덧셈',s);
  }),
  skill('monomial','단항식과 다항식의 곱셈',(a,b,s)=>{
    if (s === 1) {
      const q=`2(${poly(0,a,b)})`, answer=poly(0,2*a,2*b);
      return make(`다음 식을 간단히 하시오. $${q}$`,answer,[q,`2\\times ${coeff(a,'x')}+2\\times${b}`,`${coeff(2*a,'x')}+2\\times${b}`,answer],'수의 분배',s);
    }
    if (s >= 4) {
      const k=s===4?3:-3, c=s===4?1:-1, q=`(${coeff(k,'x')})(${poly(a,b,c)})`;
      const tail=c<0?'-':'+';
      const p=`(${k})`, A=k*a, B=k*b, C=k*c;
      const answer=`${coeff(A,'x^3')}${B<0?'-':'+'}${coeff(Math.abs(B),'x^2')}${C<0?'-':'+'}${coeff(Math.abs(C),'x')}`;
      return make(`다음 식을 간단히 하시오. $${q}$`,answer,[q,
        `(${coeff(k,'x')})\\times ${coeff(a,'x^2')}+(${coeff(k,'x')})\\times ${coeff(b,'x')}${tail}(${coeff(k,'x')})\\times1`,
        `(${p}\\times${a})x^3+(${p}\\times${b})x^2${tail}(${p}\\times1)x`,
        `${coeff(A,'x^3')}+(${p}\\times${b})x^2${tail}(${p}\\times1)x`,
        `${coeff(A,'x^3')}${B<0?'-':'+'}${coeff(Math.abs(B),'x^2')}${tail}(${p}\\times1)x`,answer], '단항식과 세 항의 곱',s);
    }
    const k=s===2?2:-2, q=`(${coeff(k,'x')})(${poly(0,a,b)})`, A=k*a, B=k*b;
    const t1=`(${coeff(k,'x')})\\times ${coeff(a,'x')}+(${coeff(k,'x')})\\times${b}`;
    const t2=`(${k}\\times${a})x^2+(${k}\\times${b})x`;
    const t3=`${coeff(A,'x^2')}+(${k}\\times${b})x`;
    return make(`다음 식을 간단히 하시오. $${q}$`,poly(A,B,0),[q,t1,t2,t3,poly(A,B,0)],k<0?'음의 단항식 분배':'양의 단항식 분배',s);
  }),
  skill('distribute-sum','분배법칙을 이용한 다항식 정리',(a,b,s)=>{
    if (s>=4) {
      const k=s+1, d=s-2, q=`${k}(${coeff(a,'x')}+${b})-${d}(x-${s})`;
      const answer=poly(0,k*a-d,k*b+d*s);
      return make(`다음 식을 간단히 하시오. $${q}$`,answer,[q,
        `${k}\\times ${coeff(a,'x')}+${k}\\times${b}-${d}(x-${s})`,
        `${coeff(k*a,'x')}+${k}\\times${b}-${d}(x-${s})`,
        `${coeff(k*a,'x')}+${k*b}-${d}(x-${s})`,
        `${coeff(k*a,'x')}+${k*b}-${d}x+${d}\\times${s}`,
        `${coeff(k*a,'x')}+${k*b}-${d}x+${d*s}`,
        `(${k*a}-${d})x+(${k*b}+${d*s})`,
        `${coeff(k*a-d,'x')}+(${k*b}+${d*s})`,answer], '두 괄호에 분배 후 정리',s);
    }
    const k=s+1, q=`${k}(${coeff(a,'x')}+${b})-(${coeff(2,'x')}-${s})`;
    const z1=`${k}\\times ${coeff(a,'x')}+${k}\\times${b}-(${coeff(2,'x')}-${s})`;
    const z2=`${coeff(k*a,'x')}+${k}\\times${b}-(${coeff(2,'x')}-${s})`;
    const z3=`${coeff(k*a,'x')}+${k*b}-(${coeff(2,'x')}-${s})`;
    const z4=`${coeff(k*a,'x')}+${k*b}-2x+${s}`;
    const z5=`(${k*a}-2)x+(${k*b}+${s})`;
    const z6=`${coeff(k*a-2,'x')}+(${k*b}+${s})`;
    return make(`다음 식을 간단히 하시오. $${q}$`,poly(0,k*a-2,k*b+s),[q,z1,z2,z3,z4,z5,z6,poly(0,k*a-2,k*b+s)],'분배 후 동류항 정리',s);
  })
]};
