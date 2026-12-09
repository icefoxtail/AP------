'use strict';
const coeff = (n, variable) => n === 1 ? variable : n === -1 ? `-${variable}` : `${n}${variable}`;
const linear = (a,b) => `${coeff(a,'x')}${b === 0 ? '' : `${b < 0 ? '-' : '+'}${Math.abs(b)}`}`;
const gcd = (a,b) => b === 0 ? Math.abs(a) : gcd(b,a%b);
const rational = (n,d=1) => { const g=gcd(n,d)||1; return {n:n/g,d:d/g}; };
const addR = (u,v) => rational(u.n*v.d+v.n*u.d,u.d*v.d);
const multiplyR = (u,v) => rational(u.n*v.n,u.d*v.d);
const texR = r => r.d===1?String(r.n):`${r.n<0?'-':''}\\dfrac{${Math.abs(r.n)}}{${r.d}}`;
const par = value => String(value).startsWith('-') ? `(${value})` : String(value);
const substitutionProduct = (m, input) => m.n === m.d
  ? String(input) : `${par(texR(m))}\\times${par(input)}`;
const linearR = (m,b) => `${m.d===1?coeff(m.n,'x'):`${m.n<0?'-':''}\\dfrac{${Math.abs(m.n)}}{${m.d}}x`}${b===0?'':`${b<0?'-':'+'}${Math.abs(b)}`}`;
const stageOf = i => i < 400 ? 1 : i < 800 ? 2 : i < 1200 ? 3 : i < 1400 ? 4 : 5;
const localOf = (i,s) => i - [0,0,400,800,1200,1400][s];
const sameStep = (step, previous) => step===previous || (step.startsWith('$=') && previous?.endsWith(step.slice(1)));
const item = (question,answer,steps,family,practiceLevel) => ({question,answer:`$${answer}$`,solution:steps.filter((step,i)=>!sameStep(step,steps[i-1])).join('<br>'),family,long:steps.length>=7,practiceLevel});
const skill = (slug,title,fn) => ({id:`m2-linear-functions-${slug}`,title,grade:'M2',count:1600,make(i){const s=stageOf(i), n=localOf(i,s), a=Math.floor(n/20)+1, b=n%20+1; return fn(a,b,s,n);}});
module.exports={unitId:'m2-linear-functions',title:'일차함수',skills:[
  skill('evaluate','일차함수의 함숫값',(a,b,s,index)=>{
    const integerInputs = s===1 ? [0,1,2,3] : [1,-1,2,-2,3,-3,5,-5];
    const fractionalInputs = s===4 ? [rational(1),rational(-1),rational(2),rational(-2),rational(5),rational(-5),rational(1,2),rational(-1,2)]
      : s===5 ? [rational(1),rational(-1),rational(2),rational(-2),rational(5),rational(-5),rational(1,3),rational(-1,3)] : null;
    const x = rational(...(fractionalInputs ? [fractionalInputs[index%fractionalInputs.length].n,fractionalInputs[index%fractionalInputs.length].d] : [integerInputs[index%integerInputs.length]]));
    const xText = texR(x), inputText = x.n<0?`(${xText})`:xText;
    let m, n, expression, result, steps, family;
    if (s <= 3) {
      m = s===1 ? 1+Math.floor(index/40) : s===2 ? 1+Math.floor(index/80) : -(1+Math.floor(index/80));
      n = s===1 ? Math.floor((index%40)/4) : s===2 ? -1-(Math.floor(index/8)%10) : -5+(Math.floor(index/8)%10);
      expression = linear(m,n);
      result = rational(m*x.n+n);
      const signTerm=n<0?`-${Math.abs(n)}`:n>0?`+${n}`:'';
      steps = [`$f(${xText})=${substitutionProduct(rational(m),xText)}${signTerm}$`, `$=${m*x.n}${signTerm}$`];
      if(n!==0) steps.push(`$=${texR(result)}$`);
      family = s===1 ? (x.n===0 ? '0 대입으로 y절편 확인' : '작은 양의 정수 대입')
        : s===3 ? (n===0?'음수 기울기와 상수항 0':`음수 기울기와 ${x.n>0?'양':'음'}의 정수 대입`)
        : x.n>0 ? '양의 정수 대입' : '음의 정수 대입';
    } else {
      const denominator=s===4?2:3;
      const row=Math.floor(index/20), pattern=s===4?[1,-1,3,-3]:[1,-1,2,-2];
      m=rational(pattern[row%pattern.length],denominator);
      n=(index%17)-8;
      expression=`${texR(m)}x${n===0?'':n<0?`-${Math.abs(n)}`:`+${n}`}`;
      const product=multiplyR(m,x), constant=rational(n), sum=addR(product,constant);
      const rawProductNumerator=m.n*x.n, rawProductDenominator=m.d*x.d;
      const productDivisor=gcd(rawProductNumerator,rawProductDenominator)||1;
      result=sum;
      const constantTerm=n<0?`-${Math.abs(n)}`:n>0?`+${n}`:'';
      steps=[`$f(${xText})=${texR(m)}\\times${inputText}${constantTerm}$`];
      if(rawProductDenominator>1) {
        const rawProduct=`${rawProductNumerator<0?'-':''}\\dfrac{${Math.abs(rawProductNumerator)}}{${rawProductDenominator}}`;
        steps.push(`$=${rawProduct}${constantTerm}$`);
        if(productDivisor>1) {
          steps.push(`$=${rawProductNumerator<0?'-':''}\\dfrac{${Math.abs(rawProductNumerator)}\\div${productDivisor}}{${rawProductDenominator}\\div${productDivisor}}${constantTerm}$`);
          steps.push(`$=${texR(product)}${constantTerm}$`);
        }
      } else steps.push(`$=${texR(product)}${constantTerm}$`);
      if(n!==0 && product.d>1) {
        const rawNumerator=product.n+n*product.d;
        const scaledConstant = Math.abs(n) === 1 ? product.d : `${Math.abs(n)}\\times${product.d}`;
        steps.push(`$=\\dfrac{${product.n}${n<0?'-':'+'}${scaledConstant}}{${product.d}}$`);
        steps.push(`$=${texR(sum)}$`);
        const needsReduction=product.d>1 && gcd(rawNumerator,product.d)>1;
        const calcFamily=needsReduction||productDivisor>1?'통분·약분':'통분하여 계산';
        family=`${m.n<0?'음수':'양수'} 기울기 · ${x.d===1?'정수':'분수'} 입력 · ${x.n<0?'음수':'양수'} 대입 · ${calcFamily}`;
      } else if(n!==0) {
        steps.push(`$=${texR(sum)}$`);
        family=`${m.n<0?'음수':'양수'} 기울기 · ${x.d===1?'정수':'분수'} 입력 · ${x.n<0?'음수':'양수'} 대입 · ${productDivisor>1?'곱셈 약분':'정수 계산'}`;
      } else {
        if(product.n!==sum.n || product.d!==sum.d) steps.push(`$=${texR(sum)}$`);
        family=`${m.n<0?'음수':'양수'} 기울기 · ${x.d===1?'정수':'분수'} 입력 · ${x.n<0?'음수':'양수'} 대입 · ${productDivisor>1?'곱셈 약분':'상수항 0'}`;
      }
    }
    return item(`일차함수 $f(x)=${expression}$에 대하여 $f(${xText})$의 값을 구하시오.`,texR(result),steps,family,s);
  }),
  skill('two-points','두 점을 지나는 일차함수의 식',(a,b,s,index)=>{
    let m,n,x1,x2,pair,family;
    const integerPairs=[[-2,-1],[-2,0],[-1,0],[-1,1],[0,1],[0,2],[1,2],[1,3],[2,3],[2,4]];
    if(s<=3){
      pair=integerPairs[index%10];x1=pair[0];x2=pair[1];
      if(s===1){m=rational(1+Math.floor(index/80));n=-4+Math.floor(index/10)%8;family='양의 정수 기울기와 작은 점';}
      else if(s===2){m=rational(-(1+Math.floor(index/80)));n=-3+Math.floor(index/10)%8;family='음의 정수 기울기와 작은 점';}
      else {const slopes=[1,-1,2,-2,3];m=rational(slopes[Math.floor(index/80)]);n=5+Math.floor(index/10)%8;family='부호가 섞인 기울기와 작은 점';}
    }else{
      const slopeNumerators=s===4?[1,-1,3,-3,5]:[1,-1,2,-2,4],denominator=s===4?2:3;
      m=rational(slopeNumerators[Math.floor(index/40)],denominator);
      n=(s===4?-2:3)+Math.floor(index/8)%5;
      const pairs=s===4?[[-2,0],[-2,2],[0,2],[0,4],[2,4],[2,6],[4,6],[4,8]]:[[-6,-3],[-6,0],[-3,0],[-3,3],[0,3],[0,6],[3,6],[3,9]];
      pair=pairs[index%8];x1=pair[0];x2=pair[1];family=s===4?'분모 2의 기울기로 두 점 연결':'분모 3의 기울기로 두 점 연결';
    }
    const pointY=x=>addR(multiplyR(m,rational(x)),rational(n));
    const y1r=pointY(x1),y2r=pointY(x2);
    if(y1r.d!==1||y2r.d!==1)throw Error('two-point coordinates must be integers');
    const y1=y1r.n,y2=y2r.n,dy=y2-y1,dx=x2-x1,slope=rational(dy,dx),g=gcd(dy,dx);
    const product=multiplyR(m,rational(x1));
    if(product.d!==1)throw Error('two-point intercept substitution must be integral');
    const prod=product.n,answer=`y=${linearR(m,n)}`;
    const steps=[
      '일차함수의 식을 $y=mx+n$이라 하자.',
      `$m=\\dfrac{${y2}-${par(y1)}}{${x2}-${par(x1)}}$`,
      `$m=${dx===1 ? dy : `\\dfrac{${dy}}{${dx}}`}$`
    ];
    if(g>1)steps.push(`$m=\\dfrac{${dy}\\div${g}}{${dx}\\div${g}}$`,`$m=${texR(slope)}$`);
    steps.push(`$${y1}=${substitutionProduct(m,x1)}+n$`,`$${y1}=${prod}+n$`,`$n=${y1}-${par(prod)}$`,`$n=${n}$`,`$${answer}$`);
    return item(`두 점 $(${x1},${y1})$, $(${x2},${y2})$를 지나는 일차함수의 식을 구하시오.`,answer,steps,family,s);
  })
]};
