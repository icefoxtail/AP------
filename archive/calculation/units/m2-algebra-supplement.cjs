'use strict';

const abs = Math.abs;
const gcd = (a,b) => b ? gcd(b,a%b) : abs(a);
const lcm = (a,b) => abs(a*b)/gcd(a,b);
function fraction(n,d=1) {
  if (d===0) throw Error('ZERO_DENOMINATOR');
  if (d<0) { n=-n; d=-d; }
  const g=gcd(n,d)||1; n/=g; d/=g;
  if (d===1) return String(n);
  return `${n<0?'-':''}\\dfrac{${abs(n)}}{${d}}`;
}
const coefficient = (n,v) => n===0 ? '' : `${n<0?'-':''}${abs(n)===1?'':abs(n)}${v}`;
function linearX(a,b) {
  const x=coefficient(a,'x');
  if (!b) return x||'0';
  const constant=String(abs(b));
  return x ? `${x}${b<0?'-':'+'}${constant}` : `${b<0?'-':''}${constant}`;
}
function linearXY(a,b,c=0) {
  const terms=[];
  for (const [n,v] of [[a,'x'],[b,'y'],[c,'']]) {
    if (!n) continue;
    const body=v ? `${abs(n)===1?'':abs(n)}${v}` : String(abs(n));
    terms.push(`${terms.length?(n<0?'-':'+'):n<0?'-':''}${body}`);
  }
  return terms.join('')||'0';
}
function difference(a,b) { return `${a}${b<0?'+':'-'}${abs(b)}`; }
const opReverse = op => ({'<':'>','>':'<','\\le':'\\ge','\\ge':'\\le'})[op];
const math = value => `$${value}$`;
const text = value => value;
function makeItem(question,answer,lines,family,practiceLevel) {
  lines = lines.filter((line, i) => i === 0 || line.value !== lines[i - 1].value);
  return {
    question,
    answer:math(answer),
    solution:lines.map(line=>line.kind==='text'?text(line.value):math(line.value)).join('<br>'),
    family,
    long:lines.length>=8,
    practiceLevel
  };
}
const M=value=>({kind:'math',value});
const T=value=>({kind:'text',value});

function scaledParen(scale,expression) { return `${scale===1?'':scale===-1?'-':scale}\\left(${expression}\\right)`; }
function objectParticle(n) { return [0,1,3,6,7,8].includes(abs(n)%10)?'을':'를'; }
function fractionInequality({level,a,b,m,c,d,n,op}) {
  const left=linearX(a,b),right=linearX(c,d),denominator=lcm(m,n),sm=denominator/m,sn=denominator/n;
  const questionExpr=`\\dfrac{${left}}{${m}}${op}\\dfrac{${right}}{${n}}`;
  const cleared=`${scaledParen(sm,left)}${op}${scaledParen(sn,right)}`;
  const expanded=`${linearX(sm*a,sm*b)}${op}${linearX(sn*c,sn*d)}`;
  const A=sm*a-sn*c,B=sn*d-sm*b;
  if (!A) throw Error('INEQUALITY_ZERO_X_COEFFICIENT');
  const moved=`${coefficient(A,'x')}${op}${B}`;
  const finalOp=A<0?opReverse(op):op;
  const boundary=fraction(B,A);
  const lines=[M(questionExpr),T(`양변에 ${denominator}${objectParticle(denominator)} 곱해 분모를 없앤다.`),M(cleared),T('괄호를 풀어 동류항을 정리한다.'),M(expanded),M(moved)];
  if (A<0) lines.push(T('음수로 나누므로 부등호 방향을 바꾼다.'));
  if (A!==1) lines.push(M(`x${finalOp}${boundary}`));
  return makeItem(`다음 부등식을 푸시오.<br>${math(questionExpr)}`,`x${finalOp}${boundary}`,lines,
    A<0?'분모 제거 후 음수로 나누어 방향 바꾸기':'분수 부등식에서 분모 제거',level);
}
const inequalitySpecs=[
  [4,1,1,2,1,7,3,'<'],[4,2,1,3,1,-2,2,'>'],[4,2,-1,3,1,5,2,'\\le'],[4,1,0,2,1,5,3,'<'],
  [4,3,1,4,1,-1,2,'>'],[4,2,3,5,1,1,3,'\\ge'],[4,3,-2,4,2,5,5,'\\le'],[4,2,-1,3,1,4,4,'\\ge'],
  [5,1,1,2,3,-2,4,'>'],[5,1,-1,3,2,3,4,'\\ge'],[5,2,1,5,3,-2,4,'<'],[5,1,3,4,2,-1,3,'\\le'],
  [5,3,-2,5,2,1,3,'>'],[5,1,-4,6,3,2,4,'\\ge'],[5,2,-3,4,3,1,5,'\\le'],[5,1,2,3,5,-1,6,'>']
];
const inequalities=inequalitySpecs.map(([level,a,b,m,c,d,n,op])=>fractionInequality({level,a,b,m,c,d,n,op}));

function systemTex(first,second) { return `\\begin{cases}${first}\\\\${second}\\end{cases}`; }
function signedConstant(n) { return n<0?String(n):n?`+${n}`:''; }
function signedVariableTerm(n,v) { return n<0?`-${coefficient(abs(n),v)}`:n>0?`+${coefficient(n,v)}`:''; }
function simpleSubstitution({level,x,y,p,s,r,u,v}) {
  const Tvalue=x+s*y,R1=p*Tvalue+r,R2=u*x+v*y;
  const first=`${scaledParen(p,linearXY(1,s))}${signedConstant(r)}=${R1}`;
  const second=`${linearXY(u,v)}=${R2}`;
  const expanded=`${linearXY(p,p*s)}=${R1-r}`;
  const t=(R1-r)/p;
  const xInTerms=`x=${linearXY(0,-s,t)}`;
  const yCoefficient=v-u*s,yRhs=R2-u*t;
  if (!yCoefficient) throw Error('SUBSTITUTION_ZERO_Y_COEFFICIENT');
  const substituted=`${scaledParen(u,linearXY(0,-s,t))}${signedVariableTerm(v,'y')}=${R2}`;
  const collected=`${linearXY(0,yCoefficient,u*t)}=${R2}`;
  const yAnswer=fraction(yRhs,yCoefficient),xAnswer=fraction(x);
  const yValue=yRhs/yCoefficient;
  const lines=[M(systemTex(first,second)),T('첫째 식의 괄호를 풀고 상수항을 이항한다.'),M(expanded),M(xInTerms),
    T('정리한 x식을 둘째 식에 대입한다.'),M(substituted),M(collected),M(`${coefficient(yCoefficient,'y')}=${R2-u*t}`),
    M(`y=${yAnswer}`),T('구한 y를 둘째 식에 대입해 x를 구한다.'),M(`${linearX(u,v*yValue)}=${R2}`),M(`x=${xAnswer}`)];
  return makeItem(`다음 연립방정식을 푸시오.<br>${math(systemTex(first,second))}`,`x=${xAnswer},\\quad y=${yAnswer}`,lines,
    '괄호를 풀어 정리한 뒤 대입',level);
}
const parenthesesSubstitutionSpecs=[
  [4,2,1,2,1,1,1,-1],[4,3,-1,2,-1,2,2,1],[4,-1,3,3,1,2,1,2],[4,1,3,2,-1,1,2,-1],
  [4,-2,-2,3,1,1,-1,2],[4,0,4,2,-1,2,1,1],[4,4,0,2,1,1,1,2],[4,-3,-1,3,-1,2,1,2]
];
const substitutions=parenthesesSubstitutionSpecs.map(([level,x,y,p,s,r,u,v])=>simpleSubstitution({level,x,y,p,s,r,u,v}));

function fractionTerm(n,d,v) {
  const [nn,dd]=(()=>{const f=fraction(n,d);if(!f.includes('\\dfrac'))return [Number(f),1];const m=f.match(/^(-?)\\dfrac\{(\d+)\}\{(\d+)\}$/);return [Number(m[1]+m[2]),Number(m[3])];})();
  if (!nn) return '';
  const absCoeff=abs(nn)===dd?'':dd===1?String(abs(nn)):`\\dfrac{${abs(nn)}}{${dd}}`;
  return `${nn<0?'-':''}${absCoeff}${v}`;
}
function decimalTerm(tenths,v) {
  if (!tenths) return v ? '' : '0';
  const value=String(abs(tenths)/10);
  return `${tenths<0?'-':''}${value}${v}`;
}
function joinSignedTerms(terms) {
  let out='';
  for (const term of terms.filter(Boolean)) {
    const negative=term[0]==='-';
    const body=negative?term.slice(1):term;
    out+=out?(negative?'-':'+')+body:term;
  }
  return out||'0';
}
function fractionalSystem({level,x,y,a,da,b,db,c10,d10}) {
  const L=lcm(da,db),A=a*L/da,B=b*L/db,E=A*x+B*y,F=c10*x+d10*y;
  const row1=`${joinSignedTerms([fractionTerm(a,da,'x'),fractionTerm(b,db,'y')])}=${fraction(E,L)}`;
  const row2=`${joinSignedTerms([decimalTerm(c10,'x'),decimalTerm(d10,'y')])}=${decimalTerm(F,'')}`;
  const clear1=`${linearXY(A,B)}=${E}`,clear2=`${linearXY(c10,d10)}=${F}`;
  if (![-1,1].includes(d10)) throw Error('SUBSTITUTION_EXPECTS_UNIT_Y_COEFFICIENT');
  const ySlope=-d10*c10,yConstant=d10*F;
  const yExpr=linearX(ySlope,yConstant);
  const sub=`${linearXY(A,0)}+${scaledParen(B,yExpr)}=${E}`;
  const xCoeff=d10===1?A-B*c10:A+B*c10;
  const xConst=d10===1?B*F:-B*F;
  const xRhs=E-xConst;
  if (!xCoeff) throw Error('FRACTIONAL_SUBSTITUTION_ZERO_X_COEFFICIENT');
  const xAnswer=fraction(xRhs,xCoeff);
  const solvedX=xRhs/xCoeff;
  const solvedY=d10===1?F-c10*solvedX:c10*solvedX-F;
  const yOut=fraction(solvedY,1);
  const lines=[M(systemTex(row1,row2)),T(`첫째 식 양변에 ${L}${objectParticle(L)} 곱해 분모를 없애고, 둘째 식 양변에 10을 곱해 계수를 정수로 만든다.`),M(clear1),M(clear2),
    T('둘째 식을 y에 대하여 정리한다.'),M(`y=${yExpr}`),T('이를 첫째 식에 대입하고 동류항을 정리한다.'),M(sub),
    M(`${coefficient(xCoeff,'x')}${signedConstant(xConst)}=${E}`),M(`${coefficient(xCoeff,'x')}=${xRhs}`),M(`x=${xAnswer}`)];
  const xFactor=solvedX<0?`(${xAnswer})`:xAnswer;
  const yProduct=abs(ySlope)>1?`${ySlope}\\times ${xFactor}`:coefficient(ySlope,xFactor)||'0';
  lines.push(T('앞에서 y에 대하여 정리한 식에 x를 대입한다.'),M(`y=${yProduct}${signedConstant(yConstant)}=${yOut}`));
  return makeItem(`다음 연립방정식을 푸시오.<br>${math(systemTex(row1,row2))}`,`x=${xAnswer},\\quad y=${yOut}`,lines,
    '분수·소수 계수를 정수로 바꾼 뒤 대입',level);
}
const fractionalSubstitutionSpecs=[
  [5,2,1,1,2,1,3,2,1],[5,3,-1,1,3,1,2,4,-1],[5,-1,2,1,4,1,2,3,1],[5,1,3,1,2,1,4,1,1],
  [5,-2,1,1,3,1,4,4,1],[5,0,-2,1,2,1,5,3,-1],[5,2,-3,1,4,1,3,1,1],[5,-3,-1,1,3,1,5,2,-1]
];
const fractionalSubstitutions=fractionalSubstitutionSpecs.map(([level,x,y,a,da,b,db,c10,d10])=>fractionalSystem({level,x,y,a,da,b,db,c10,d10}));
substitutions.push(...fractionalSubstitutions);

function parenthesizedElimination({level,x,y,p,s,r,q,t,u}) {
  const rhs1=p*(x+s*y)+r,rhs2=q*(x+t*y)+u;
  const raw1=`${scaledParen(p,linearXY(1,s))}${signedConstant(r)}=${rhs1}`;
  const raw2=`${scaledParen(q,linearXY(1,t))}${signedConstant(u)}=${rhs2}`;
  const A=p,B=p*s,C=rhs1-r,D=q,E=q*t,F=rhs2-u;
  const first=linearXY(A,B),second=linearXY(D,E),g=gcd(A,D),m1=D/g,m2=A/g;
  const yCoefficient=m1*B-m2*E,yRhs=m1*C-m2*F;
  if(!yCoefficient)throw Error('ELIMINATION_ZERO_Y_COEFFICIENT');
  const yAnswer=fraction(yRhs,yCoefficient),xAnswer=fraction(C-B*y, A);
  const lines=[M(systemTex(raw1,raw2)),T('괄호를 풀어 상수항을 오른쪽으로 옮긴다.'),M(`${first}=${C}`),M(`${second}=${F}`),
    T('x의 계수를 맞춘 뒤 첫째 식에서 둘째 식을 뺀다.'),...(m1===1?[]:[M(`${linearXY(m1*A,m1*B)}=${m1*C}`)]),...(m2===1?[]:[M(`${linearXY(m2*D,m2*E)}=${m2*F}`)]),
    M(`\\left(${linearXY(m1*A,m1*B)}\\right)-\\left(${linearXY(m2*D,m2*E)}\\right)=${difference(m1*C,m2*F)}`),
    M(`${coefficient(yCoefficient,'y')}=${yRhs}`),M(`y=${yAnswer}`),T('구한 y를 첫째 정리식에 대입한다.'),
    M(`${linearX(A,B*(yRhs/yCoefficient))}=${C}`),M(`x=${xAnswer}`)];
  return makeItem(`다음 연립방정식을 푸시오.<br>${math(systemTex(raw1,raw2))}`,`x=${xAnswer},\\quad y=${yAnswer}`,lines,
    '괄호를 풀고 계수를 맞추어 가감',level);
}
const parenthesizedEliminationSpecs=[
  [4,2,1,2,1,1,3,-1,-2],[4,3,-1,3,-1,2,2,1,1],[4,-1,2,2,-1,3,1,1,-2],[4,1,3,3,1,2,-1,-1,2],
  [4,-2,-2,2,1,1,3,-1,1],[4,0,3,4,-1,3,2,1,-1],[4,3,1,2,-1,4,1,1,2],[4,-3,-1,3,1,2,-1,-1,-2]
];
const elimination=parenthesizedEliminationSpecs.map(([level,x,y,p,s,r,q,t,u])=>parenthesizedElimination({level,x,y,p,s,r,q,t,u}));

function fractionalElimination({level,x,y,a,da,b,db,c10,d10}) {
  const L=lcm(da,db),A=a*L/da,B=b*L/db,C=A*x+B*y,D=c10,E=d10,F=c10*x+d10*y;
  const raw1=`${joinSignedTerms([fractionTerm(a,da,'x'),fractionTerm(b,db,'y')])}=${fraction(C,L)}`;
  const raw2=`${joinSignedTerms([decimalTerm(c10,'x'),decimalTerm(d10,'y')])}=${decimalTerm(F,'')}`;
  const eq1=linearXY(A,B),eq2=linearXY(D,E),g=gcd(A,D),m1=D/g,m2=A/g;
  const yCoeff=m1*B-m2*E,yRhs=m1*C-m2*F;
  if(!yCoeff)throw Error('FRACTIONAL_ELIMINATION_ZERO_Y_COEFFICIENT');
  const yAnswer=fraction(yRhs,yCoeff),xAnswer=fraction(C-B*y,A);
  const lines=[M(systemTex(raw1,raw2)),T(`첫째 식 양변에 ${L}${objectParticle(L)} 곱해 분모를 없애고, 둘째 식 양변에 10을 곱해 계수를 정수로 만든다.`),M(`${eq1}=${C}`),M(`${eq2}=${F}`),
    T('x의 계수를 맞춘 뒤 첫째 식에서 둘째 식을 뺀다.'),...(m1===1?[]:[M(`${linearXY(m1*A,m1*B)}=${m1*C}`)]),...(m2===1?[]:[M(`${linearXY(m2*D,m2*E)}=${m2*F}`)]),
    M(`\\left(${linearXY(m1*A,m1*B)}\\right)-\\left(${linearXY(m2*D,m2*E)}\\right)=${difference(m1*C,m2*F)}`),
    M(`${coefficient(yCoeff,'y')}=${yRhs}`),M(`y=${yAnswer}`),T('구한 y를 첫째 정리식에 대입한다.'),M(`${linearX(A,B*(yRhs/yCoeff))}=${C}`),M(`x=${xAnswer}`)];
  return makeItem(`다음 연립방정식을 푸시오.<br>${math(systemTex(raw1,raw2))}`,`x=${xAnswer},\\quad y=${yAnswer}`,lines,
    '분수·소수 계수를 정수로 바꾼 뒤 가감',level);
}
const fractionalEliminationSpecs=[
  [5,2,1,1,3,1,2,2,1],[5,3,-1,1,3,1,4,3,-1],[5,-1,2,1,4,1,2,2,1],[5,1,3,1,2,1,3,2,1],
  [5,-2,1,2,3,1,4,4,1],[5,0,-2,1,3,1,4,3,-1],[5,2,-3,3,4,2,5,1,1],[5,-3,-1,2,5,1,3,2,-1]
];
elimination.push(...fractionalEliminationSpecs.map(([level,x,y,a,da,b,db,c10,d10])=>fractionalElimination({level,x,y,a,da,b,db,c10,d10})));

function monomialText(c,xExp,yExp) {
  const vars=`${xExp?`x${xExp===1?'':`^{${xExp}}`}`:''}${yExp?`y${yExp===1?'':`^{${yExp}}`}`:''}`;
  const magnitude=abs(c)===1&&vars?'':String(abs(c));
  return `${c<0?'-':''}${magnitude}${vars}`;
}
function polynomialText(terms) {
  let out='';
  for(const [c,xe,ye] of terms){if(!c)continue;const body=monomialText(abs(c),xe,ye);out+=out?(c<0?'-':'+')+body:`${c<0?'-':''}${body}`;}
  return out||'0';
}
function divideTerms(terms,divisor) {
  const [dc,dx,dy]=divisor;
  if(terms.some(([,xe,ye])=>xe<dx||ye<dy))throw Error('NEGATIVE_EXPONENT_IN_DIVISION');
  const quotient=terms.map(([c,xe,ye])=>[c/dc,xe-dx,ye-dy]);
  if(quotient.some(([c])=>!Number.isInteger(c)))throw Error('NONINTEGER_DIVISION_COEFFICIENT');
  return quotient;
}
function dividedTermsText(terms,divisor) {
  const divisorText=monomialText(...divisor),denominator=divisor[0]<0?`\\left(${divisorText}\\right)`:divisorText;
  return divisor[0]<0
    ? terms.map(([c,xe,ye])=>`\\dfrac{${monomialText(c,xe,ye)}}{${denominator}}`).join('+')
    : joinSignedTerms(terms.map(([c,xe,ye])=>`${c<0?'-':''}\\dfrac{${monomialText(abs(c),xe,ye)}}{${denominator}}`));
}
function nonzeroCondition(divisors) {
  const variables=new Set(divisors.flatMap(([,dx,dy])=>[...(dx?['x']:[]),...(dy?['y']:[])]));
  return [...variables].sort().map(v=>`${v}\\ne0`);
}
function polynomialDivision(spec) {
  const {level,terms,divisor}=spec,[dc,dx,dy]=divisor;
  const quotient=divideTerms(terms,divisor);
  const dividend=polynomialText(terms),divisorText=monomialText(dc,dx,dy),answer=polynomialText(quotient);
  const cond=nonzeroCondition([divisor]);
  const question=`다음 식을 간단히 하시오.<br>${math(`\\left(${dividend}\\right)\\div\\left(${divisorText}\\right)`)}${cond.length?`<br>${math(cond.join(',\\quad '))}`:''}`;
  const distributed=dividedTermsText(terms,divisor);
  const exponentWork=quotient.map(([c,xe,ye],i)=>{
    const source=terms[i],vars=[];
    if(xe)vars.push(`x^{${source[1]}-${dx}}`);if(ye)vars.push(`y^{${source[2]}-${dy}}`);
    const magnitude=abs(c)===1&&vars.length?'':String(abs(c));
    return `${c<0?'-':''}${magnitude}${vars.join('')}`;
  });
  const lines=[M(`\\left(${dividend}\\right)\\div\\left(${divisorText}\\right)`),...(cond.length?[M(cond.join(',\\quad '))]:[]),
    T('나눗셈을 각 항에 적용한다.'),M(`=${distributed}`),T('계수는 나누고 같은 문자의 지수는 뺀다.'),M(`=${joinSignedTerms(exponentWork)}`),M(`=${answer}`)];
  return makeItem(question,answer,lines,'다항식을 단항식으로 나누어 각 항 정리',level);
}
const divisionSpecs=[
  {level:4,terms:[[12,3,0],[-18,2,0],[6,1,0]],divisor:[6,1,0]},
  {level:4,terms:[[12,3,0],[8,2,0],[-4,1,0]],divisor:[4,1,0]},
  {level:4,terms:[[-6,3,0],[9,2,0],[12,1,0]],divisor:[3,1,0]},
  {level:4,terms:[[10,2,0],[15,1,0]],divisor:[5,1,0]},
  {level:4,terms:[[8,2,1],[12,1,2],[-4,1,1]],divisor:[4,1,1]},
  {level:4,terms:[[9,3,1],[-6,2,2],[3,1,1]],divisor:[3,1,1]},
  {level:4,terms:[[6,3,1],[-4,2,2],[2,1,1]],divisor:[2,1,0]},
  {level:4,terms:[[10,2,2],[15,1,3]],divisor:[5,1,1]}
];
const simplePolynomialDivision=divisionSpecs.map(polynomialDivision);
function combineTerms(left,right,op) {
  const sums=new Map();
  for(const [c,xe,ye] of left)sums.set(`${xe},${ye}`,(sums.get(`${xe},${ye}`)||0)+c);
  for(const [c,xe,ye] of right)sums.set(`${xe},${ye}`,(sums.get(`${xe},${ye}`)||0)+(op==='-'?-c:c));
  return [...sums.entries()].map(([key,c])=>[c,...key.split(',').map(Number)]).filter(([c])=>c!==0).sort((a,b)=>b[1]-a[1]||b[2]-a[2]);
}
function compositePolynomialDivision({level,left,leftDivisor,op,right,rightDivisor}) {
  const quotientLeft=divideTerms(left,leftDivisor),quotientRight=divideTerms(right,rightDivisor);
  const answerTerms=combineTerms(quotientLeft,quotientRight,op),answer=polynomialText(answerTerms);
  const leftText=polynomialText(left),rightText=polynomialText(right),leftDivisorText=monomialText(...leftDivisor),rightDivisorText=monomialText(...rightDivisor);
  const raw=`\\left(${leftText}\\right)\\div\\left(${leftDivisorText}\\right)${op}\\left(${rightText}\\right)\\div\\left(${rightDivisorText}\\right)`;
  const cond=nonzeroCondition([leftDivisor,rightDivisor]);
  const qLeft=polynomialText(quotientLeft),qRight=polynomialText(quotientRight);
  const question=`다음 식을 간단히 하시오.<br>${math(raw)}${cond.length?`<br>${math(cond.join(',\\quad '))}`:''}`;
  const divided=`${dividedTermsText(left,leftDivisor)}${op}\\left(${dividedTermsText(right,rightDivisor)}\\right)`;
  const lines=[M(raw),...(cond.length?[M(cond.join(',\\quad '))]:[]),T('각 다항식의 각 항을 단항식으로 나눈다.'),M(`=${divided}`),
    M(`=${qLeft}${op}\\left(${qRight}\\right)`),T('동류항을 정리한다.'),M(`=${answer}`)];
  return makeItem(question,answer,lines,'두 다항식의 나눗셈 결과를 더하거나 빼기',level);
}
const compositeDivisionSpecs=[
  {level:5,left:[[9,2,0],[-18,1,1]],leftDivisor:[3,1,0],op:'+',right:[[-4,1,1],[-8,0,2]],rightDivisor:[2,0,1]},
  {level:5,left:[[12,2,0],[6,1,1]],leftDivisor:[3,1,0],op:'-',right:[[4,1,1],[-8,0,2]],rightDivisor:[2,0,1]},
  {level:5,left:[[8,3,0],[-4,2,1]],leftDivisor:[4,2,0],op:'+',right:[[6,1,1],[-12,0,2]],rightDivisor:[3,0,1]},
  {level:5,left:[[-15,2,0],[10,1,1]],leftDivisor:[-5,1,0],op:'+',right:[[12,1,1],[6,0,2]],rightDivisor:[3,0,1]},
  {level:5,left:[[2,2,0],[-6,1,1]],leftDivisor:[2,1,0],op:'-',right:[[9,1,1],[-6,0,2]],rightDivisor:[3,0,1]},
  {level:5,left:[[6,2,0],[12,1,1]],leftDivisor:[2,1,0],op:'+',right:[[-9,1,1],[-3,0,2]],rightDivisor:[-3,0,1]},
  {level:5,left:[[18,1,2],[-6,0,3]],leftDivisor:[3,0,1],op:'+',right:[[8,2,1],[-4,1,2]],rightDivisor:[4,1,0]},
  {level:5,left:[[12,3,1],[-6,2,2]],leftDivisor:[6,2,0],op:'-',right:[[10,1,2],[5,0,3]],rightDivisor:[5,0,1]}
];
const polynomialDivisionItems=[...simplePolynomialDivision,...compositeDivisionSpecs.map(compositePolynomialDivision)];

// Vary coefficients, signs and targets.
function extendStock(items, level, candidates) {
 const seen = new Set(items.map(item => item.question));
 let count = items.filter(item => item.practiceLevel === level).length;
 for (const item of candidates) {
  if (seen.has(item.question)) continue;
  items.push(item);
  seen.add(item.question);
  if (++count >= 32) break;
 }
}
for (const level of [4,5]) {
 const inequalityCandidates = [], substitutionCandidates = [], eliminationCandidates = [], polynomialCandidates = [];
 for (let i=0; i<96; i++) {
  const k=2+i%4, j=1+Math.floor(i/4)%6, sign=i%2 ? -1 : 1;
  const x=sign*j, y=[-3,-2,-1,1,2,3][i%6], op=['<','>','\\le','\\ge'][i%4];
  inequalityCandidates.push(fractionInequality({
   level,a:level===4?1:sign,b:sign*j,m:k,c:level===4?2:3,d:-y,n:k+1,op
  }));
  if (level===4) {
   const s=sign*(1+i%3), u=i%3+1, v=-sign*(i%2+1);
   substitutionCandidates.push(simpleSubstitution({level,x,y,p:k,s,r:y,u,v}));
   eliminationCandidates.push(parenthesizedElimination({level,x,y,p:k,s,r:y,q:sign*(k-1),t:-s,u:j}));
   polynomialCandidates.push(polynomialDivision({level,terms:[[2*k,3,0],[-sign*j*k,2,1],[k,1,0]],divisor:[sign*k,1,0]}));
  } else {
   const d10=sign,c10=k,da=k+1,db=k,b=1,a=1+i%3;
   const A=a*db,B=b*da;
   if (A*d10!==B*c10) {
    substitutionCandidates.push(fractionalSystem({level,x,y,a,da,b,db,c10,d10}));
    const eliminationY = d10 * (2+i%2);
    if (A*eliminationY !== B*c10) eliminationCandidates.push(fractionalElimination({level,x,y,a,da,b,db,c10,d10:eliminationY}));
   }
   polynomialCandidates.push(compositePolynomialDivision({level,
    left:[[sign*2*k,3,0],[-j*k,1,1]],leftDivisor:[k,1,0],op:i%2?'+':'-',
    right:[[3*j,1,1],[-3*(j+1),0,2]],rightDivisor:[3,0,1]}));
  }
 }
 extendStock(inequalities,level,inequalityCandidates);
 extendStock(substitutions,level,substitutionCandidates);
 extendStock(elimination,level,eliminationCandidates);
 extendStock(polynomialDivisionItems,level,polynomialCandidates);
}

module.exports={
  'm2-linear-solving-inequalities':inequalities,
  'm2-linear-solving-substitution':substitutions,
  'm2-linear-solving-elimination':elimination,
  'm2-polynomials-monomial':polynomialDivisionItems
};
