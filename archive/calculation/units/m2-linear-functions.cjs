'use strict';
const coeff = (n, variable) => n === 1 ? variable : n === -1 ? `-${variable}` : `${n}${variable}`;
const linear = (a,b) => `${coeff(a,'x')}${b < 0 ? '-' : '+'}${Math.abs(b)}`;
const stageOf = i => i < 400 ? 1 : i < 800 ? 2 : i < 1200 ? 3 : i < 1400 ? 4 : 5;
const localOf = (i,s) => i - [0,0,400,800,1200,1400][s];
const item = (question,answer,steps,family,practiceLevel) => ({question,answer:`$${answer}$`,solution:steps.join('<br>'),family,long:steps.length>=7,practiceLevel});
const skill = (slug,title,fn) => ({id:`m2-linear-functions-${slug}`,title,grade:'M2',count:1600,make(i){const s=stageOf(i), n=localOf(i,s), a=Math.floor(n/20)+1, b=n%20+1; return fn(a,b,s);}});
module.exports={unitId:'m2-linear-functions',title:'일차함수',skills:[
  skill('evaluate','일차함수의 함숫값',(a,b,s)=>{
    const t=[0,-2,-1,2,1,2][s], m=s===2?-a:a, n=s===3?-b:b;
    const expression=s===4?`${a}(x+1)+${b}`:s===5?`${a}(2x-1)+${b}`:linear(m,n);
    let steps, value;
    if (s===4 || s===5) {
      const factor=s===4?t+1:2*t-1; value=a*factor+b;
      steps=s===4?[`$f(${t})=${a}\\times((${t})+1)+${b}$`,`$=${a}\\times(${factor})+${b}$`,`$=${a*factor}+${b}$`,`$=${value}$`]
        :[`$f(${t})=${a}\\times(2\\times(${t})-1)+${b}$`,`$=${a}\\times(${2*t}-1)+${b}$`,`$=${a}\\times(${factor})+${b}$`,`$=${a*factor}+${b}$`,`$=${value}$`];
    } else {
      value=m*t+n;
      steps=[`$f(${t})=(${m})\\times(${t})${n<0?'-':'+'}${Math.abs(n)}$`, `$=${m*t}${n<0?'-':'+'}${Math.abs(n)}$`, `$=${value}$`];
    }
    return item(`일차함수 $f(x)=${expression}$에 대하여 $f(${t})$의 값을 구하시오.`,String(value),steps,s>=4?'괄호가 있는 식에 대입':t<0?'음수 대입':'양수 대입',s);
  }),
  skill('slope-intercept','기울기와 y절편',(a,b,s)=>{
    const m=(s===2||s===4)?-a:a, n=(s===3||s===4)?-b:b;
    const equation=s===4?`2y=${linear(-2*a,-2*b)}`:s===5?`y+3=${linear(a,b+3)}`:`y=${linear(m,n)}`;
    const transform=s===4?[`$${equation}$`, '양변을 $2$로 나눈다.', `$y=${linear(m,n)}$`]
      :s===5?[`$${equation}$`, `$y=${linear(a,b+3)}-3$`, `$y=${linear(m,n)}$`]:[`$${equation}$`];
    return item(`일차함수 $${equation}$의 기울기와 $y$절편을 차례로 구하시오.`,`${m},\\ ${n}`,[
      ...transform,
      `일차함수의 식 $y=mx+n$에서 기울기는 $m$, $y$절편은 $n$이다.`,
      `$m=${m}$`, `$n=${n}$`
    ],s>=4?'식을 변형한 뒤 기울기와 절편':'기울기와 절편 읽기',s);
  }),
  skill('two-points','두 점을 지나는 일차함수의 식',(a,b,s)=>{
    const x1=s-3, dx=Math.max(1,s-1), x2=x1+dx, y1=a*x1+b, y2=a*x2+b, prod=a*x1;
    return item(`두 점 $(${x1},${y1})$, $(${x2},${y2})$를 지나는 일차함수의 식을 구하시오.`,`y=${linear(a,b)}`,[
      `일차함수의 식을 $y=mx+n$이라 하자.`,
      `$m=\\dfrac{${y2}-(${y1})}{${x2}-(${x1})}$`,
      `$m=\\dfrac{${y2-y1}}{${x2}-(${x1})}$`,
      `$m=\\dfrac{${y2-y1}}{${dx}}$`,
      `$m=${a}$`,
      `$${y1}=${a}\\times(${x1})+n$`,
      `$${y1}=${prod}+n$`,
      `$n=${y1}-(${prod})$`,
      `$n=${b}$`,
      `$y=${linear(a,b)}$`
    ],x1<0?'음의 x좌표를 포함한 두 점':'음이 아닌 x좌표의 두 점',s);
  })
]};
