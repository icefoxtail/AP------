'use strict';

const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const R = (n, d = 1) => {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1;
  return [n / g, d / g];
};
const add = ([a,b],[c,d]) => R(a*d+c*b,b*d);
const sub = ([a,b],[c,d]) => R(a*d-c*b,b*d);
const mul = ([a,b],[c,d]) => R(a*c,b*d);
const div = ([a,b],[c,d]) => R(a*d,b*c);
const lcm = (a,b) => Math.abs(a*b)/(gcd(a,b)||1);
const lcmAll = ds => ds.reduce(lcm,1);
const rat = ([n,d]) => n === 0 ? '0' : d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${d}}`;
const intTerm = (a,b) => `${a === 1 ? 'x' : a === -1 ? '-x' : a === 0 ? '' : `${a}x`}${b ? `${b > 0 ? '+' : '-'}${Math.abs(b)}` : ''}` || '0';
const termSign = (s, first = false) => {
  const negative = s.startsWith('-');
  const body = negative ? s.slice(1) : s;
  return first ? `${negative ? '-' : ''}${body}` : `${negative ? '-' : '+'}${body}`;
};
const signedList = (items) => items.filter(s => s && s !== '0').reduce((out, s) => out + termSign(s, !out), '') || '0';
function linearRational(x, c) {
  const xs = x[0] === 0 ? '' : x[0] === x[1] ? 'x' : x[0] === -x[1] ? '-x' : `${rat(x)}x`;
  if (c[0] === 0) return xs || '0';
  const cs = rat(R(Math.abs(c[0]), c[1]));
  return xs ? `${xs}${c[0] < 0 ? '-' : '+'}${cs}` : rat(c);
}
const fracTerm = (n,d,variable=false) => `${rat(R(n,d))}${variable ? 'x' : ''}`;
const fracExpression = ([x,c]) => linearRational(x,c);
const makeItem = (kind, expression, answer, steps, family, practiceLevel) => {
  const cleanSteps=steps.filter((s,i) => i===0||s!==steps[i-1]);
  return {
    question: `${kind === 'equation' ? '다음 방정식을 푸시오.' : '식'} $${expression}$${kind === 'equation' ? '' : '을 간단히 하시오.'}`,
    answer: `$${answer}$`,
    solution: cleanSteps.map((s,i) => `$${kind === 'expression' && i ? '=' : ''}${s}$`).join('<br>'),
    family, long: cleanSteps.length >= 7, practiceLevel
  };
};
const expressionItem = (expression, answer, steps, family, level) => makeItem('expression',expression,answer,steps,family,level);
const equationItem = (expression, answer, steps, family, level) => makeItem('equation',expression,`x=${answer}`,steps,family,level);
const signedBinomial = (a,b) => `${a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`}${b ? `${b > 0 ? '+' : '-'}${Math.abs(b)}` : ''}` || '0';
const multiplierBracket = (a,b) => `${a<0?'-':''}${Math.abs(a)}(${signedBinomial(1,b)})`;
const signedSub = (a,b) => {
  const rhs=String(b);
  if (rhs==='0') return String(a);
  return `${a}${rhs.startsWith('-')? '+'+rhs.slice(1) : '-'+rhs}`;
};
function spreadRoots(rows, count=32) {
  const groups=new Map();
  for(const row of rows){const key=row.root.join('/');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(row);}
  const ordered=[...groups.values()].sort((a,b)=>Math.abs(a[0].root[0]/a[0].root[1])-Math.abs(b[0].root[0]/b[0].root[1]) || b[0].root[0]/b[0].root[1]-a[0].root[0]/a[0].root[1]);
  const out=[],used=new Map();
  while(out.length<count){let added=false;for(const group of ordered){if(!group.length)continue;let bestIndex=0,bestScore=-1;for(let i=0;i<group.length;i++){let score=0;for(const [key,value] of Object.entries(group[i])){if(key==='key'||key==='root')continue;if(!used.has(key)||!used.get(key).has(String(value)))score++;}if(score>bestScore){bestScore=score;bestIndex=i;}}const row=group.splice(bestIndex,1)[0];out.push(row);for(const [key,value] of Object.entries(row)){if(key==='key'||key==='root')continue;if(!used.has(key))used.set(key,new Set());used.get(key).add(String(value));}added=true;if(out.length===count)break;}if(!added)break;}
  return out;
}

function sumRats(terms) {
  return terms.map((r,i) => {
    const text = rat(R(Math.abs(r[0]),r[1]));
    return i === 0 ? `${r[0] < 0 ? '-' : ''}${text}` : `${r[0] < 0 ? '-' : '+'}${text}`;
  }).join('') || '0';
}
function commonRats(terms, den) {
  const ns = terms.map(([n,d]) => n * (den / d));
  return ns.map((n,i) => {
    const text = den === 1 ? String(Math.abs(n)) : `\\dfrac{${Math.abs(n)}}{${den}}`;
    return i === 0 ? `${n < 0 ? '-' : ''}${text}` : `${n < 0 ? '-' : '+'}${text}`;
  }).join('') || '0';
}
const signedFraction = (n,d) => `${n<0?'-':''}\\dfrac{${Math.abs(n)}}{${d}}`;
function fractionExpressionItem(terms, family, level) {
  const expression = terms.map(({a,b,d,sign},i) => {
    const numerator = signedBinomial(a,b);
    const term = `\\dfrac{${numerator}}{${d}}`;
    return i === 0 ? `${sign < 0 ? '-' : ''}${term}` : `${sign < 0 ? '-' : '+'}${term}`;
  }).join('');
  const xTerms = terms.map(t => R(t.sign*t.a,t.d));
  const cTerms = terms.map(t => R(t.sign*t.b,t.d));
  const x = xTerms.reduce(add,R(0)), c = cTerms.reduce(add,R(0));
  const xDen = lcmAll(xTerms.map(t => t[1])), cDen = lcmAll(cTerms.map(t => t[1]));
  const expanded = signedList([
    ...xTerms.map(t => linearRational(t,R(0))),
    ...cTerms.map(t => rat(t))
  ]);
  const grouped = `\\left(${sumRats(xTerms)}\\right)x+\\left(${sumRats(cTerms)}\\right)`;
  const normalized = `\\left(${commonRats(xTerms,xDen)}\\right)x+\\left(${commonRats(cTerms,cDen)}\\right)`;
  const combined = `${signedFraction(x[0]*(xDen/x[1]),xDen)}x+\\left(${signedFraction(c[0]*(cDen/c[1]),cDen)}\\right)`;
  const answer = fracExpression([x,c]);
  return expressionItem(expression,answer,[expression,expanded,grouped,normalized,combined,answer],family,level);
}

function fractionDivisionItem(a,b,d,p,q,family,level) {
  const expression = `\\left(\\dfrac{${signedBinomial(a,b)}}{${d}}\\right)\\div\\dfrac{${p}}{${q}}`;
  const reciprocal = `\\left(\\dfrac{${signedBinomial(a,b)}}{${d}}\\right)\\times${rat(R(q,p))}`;
  const x = mul(R(a,d),R(q,p)), c = mul(R(b,d),R(q,p));
  const xProduct = a === d ? linearRational(x,R(0)) : `\\left(${rat(R(a,d))}\\times${rat(R(q,p))}\\right)x`;
  const distributed = `${xProduct}+\\left(${rat(R(b,d))}\\times${rat(R(q,p))}\\right)`;
  const answer = fracExpression([x,c]);
  return expressionItem(expression,answer,[expression,reciprocal,distributed,answer],family,level);
}

function productMinusQuotientItem(a,b,p,q,c,d,e,r,s,family,level) {
  const product = `${signedFraction(p,q)}\\left(${signedBinomial(a,b)}\\right)`;
  const dividend = `\\dfrac{${signedBinomial(c,d)}}{${e}}`;
  const divisor = signedFraction(r,s), inverse = rat(R(s,r));
  const factor = tex => tex.startsWith('-') ? `\\left(${tex}\\right)` : tex;
  const expression = `${product}-${dividend}\\div${factor(divisor)}`;
  const reciprocal = `${product}-${dividend}\\times${factor(inverse)}`;
  const xLeft = mul(R(p,q),R(a)), cLeft = mul(R(p,q),R(b));
  const xRight = mul(R(c,e),R(s,r)), cRight = mul(R(d,e),R(s,r));
  const distributed = signedList([linearRational(xLeft,R(0)),rat(cLeft),linearRational(R(-xRight[0],xRight[1]),R(0)),rat(R(-cRight[0],cRight[1]))]);
  const grouped = `\\left(${sumRats([xLeft,R(-xRight[0],xRight[1])])}\\right)x+\\left(${sumRats([cLeft,R(-cRight[0],cRight[1])])}\\right)`;
  const x = sub(xLeft,xRight), k = sub(cLeft,cRight);
  const xDen = lcm(xLeft[1],xRight[1]), cDen = lcm(cLeft[1],cRight[1]);
  const normalized = `\\left(${commonRats([xLeft,R(-xRight[0],xRight[1])],xDen)}\\right)x+\\left(${commonRats([cLeft,R(-cRight[0],cRight[1])],cDen)}\\right)`;
  const combined = linearRational(x,k);
  const answer = fracExpression([x,k]);
  return expressionItem(expression,answer,[expression,reciprocal,distributed,grouped,normalized,combined,answer],family,level);
}

function bracketEquation(a,b,c,d,level,family) {
  const expression = `${a}(${signedBinomial(1,b)})=${c}(${signedBinomial(1,d)})`;
  const L = a*b, Rv = c*d, coeff = a-c, constant = Rv-L;
  const answer = div(R(constant),R(coeff));
  const expanded = `${intTerm(a,L)}=${intTerm(c,Rv)}`;
  const moved = `${signedSub(signedBinomial(a,0),signedBinomial(c,0))}=${signedSub(Rv,L)}`;
  const collected = `${intTerm(coeff,0)}=${constant}`;
  const steps = [expression,expanded,moved,collected,`x=${rat(answer)}`];
  return equationItem(expression,rat(answer),steps,family,level);
}
function tripleBracketEquation(a,b,c,d,e,f,level,family) {
  const first=multiplierBracket(a,b),second=multiplierBracket(c,d);
  const expression = `${first}${second.startsWith('-')?'':'+'}${second}=${multiplierBracket(e,f)}`;
  const ax = a+c, ac = a*b+c*d, coeff = ax-e, constant = e*f-ac;
  const answer = div(R(constant),R(coeff));
  const expanded = signedList([`${a}x`,String(a*b),`${c}x`,String(c*d)])+`=${intTerm(e,e*f)}`;
  const grouped = `${intTerm(ax,ac)}=${intTerm(e,e*f)}`;
  const movedX = ax === 0 ? intTerm(-e,0) : signedSub(intTerm(ax,0),intTerm(e,0));
  const moved = `${movedX}=${signedSub(e*f,ac)}`;
  const collected = `${intTerm(coeff,0)}=${constant}`;
  return equationItem(expression,rat(answer),[expression,expanded,grouped,moved,collected,`x=${rat(answer)}`],family,level);
}

function pairFractionEquation(a,b,d1,c,e,d2,level,family) {
  const expression = `\\dfrac{${signedBinomial(a,b)}}{${d1}}=\\dfrac{${signedBinomial(c,e)}}{${d2}}`;
  const L = lcm(d1,d2), m1=L/d1, m2=L/d2;
  const leftA=m1*a,leftB=m1*b,rightA=m2*c,rightB=m2*e;
  const coeff=leftA-rightA, constant=rightB-leftB, answer=div(R(constant),R(coeff));
  const multiplyBothSides=`${L}\\left(\\dfrac{${signedBinomial(a,b)}}{${d1}}\\right)=${L}\\left(\\dfrac{${signedBinomial(c,e)}}{${d2}}\\right)`;
  const cleared = `${m1 === 1 ? '' : m1}(${signedBinomial(a,b)})=${m2 === 1 ? '' : m2}(${signedBinomial(c,e)})`;
  const expanded = `${intTerm(leftA,leftB)}=${intTerm(rightA,rightB)}`;
  const moved = `${signedSub(signedBinomial(leftA,0),signedBinomial(rightA,0))}=${signedSub(rightB,leftB)}`;
  const collected = `${intTerm(coeff,0)}=${constant}`;
  return equationItem(expression,rat(answer),[expression,multiplyBothSides,cleared,expanded,moved,collected,`x=${rat(answer)}`],family,level);
}
function threeFractionEquation(a,b,d1,c,e,d2,f,g,d3,level,family) {
  const expression = `\\dfrac{${signedBinomial(a,b)}}{${d1}}+\\dfrac{${signedBinomial(c,e)}}{${d2}}=\\dfrac{${signedBinomial(f,g)}}{${d3}}`;
  const L=lcmAll([d1,d2,d3]),m1=L/d1,m2=L/d2,m3=L/d3;
  const A=m1*a+m2*c,B=m1*b+m2*e,C=m3*f,D=m3*g,coeff=A-C,constant=D-B;
  const answer=div(R(constant),R(coeff));
  const multiplyBothSides=`${L}\\left(\\dfrac{${signedBinomial(a,b)}}{${d1}}+\\dfrac{${signedBinomial(c,e)}}{${d2}}\\right)=${L}\\left(\\dfrac{${signedBinomial(f,g)}}{${d3}}\\right)`;
  const cleared=`${m1===1?'':m1}(${signedBinomial(a,b)})+${m2===1?'':m2}(${signedBinomial(c,e)})=${m3===1?'':m3}(${signedBinomial(f,g)})`;
  const expanded=`${signedList([intTerm(m1*a,m1*b),intTerm(m2*c,m2*e)])}=${intTerm(m3*f,m3*g)}`;
  const grouped=`${intTerm(A,B)}=${intTerm(C,D)}`;
  const movedX=A===0?intTerm(-C,0):signedSub(intTerm(A,0),intTerm(C,0));
  const moved=`${movedX}=${signedSub(D,B)}`;
  return equationItem(expression,rat(answer),[expression,multiplyBothSides,cleared,expanded,grouped,moved,`${intTerm(coeff,0)}=${constant}`,`x=${rat(answer)}`],family,level);
}

const decimal1 = n => String(n / 10);
const decimalAdd = n => n === 0 ? '' : `${n < 0 ? '-' : '+'}${decimal1(Math.abs(n))}`;
const integerAdd = n => n === 0 ? '' : `${n < 0 ? '-' : '+'}${Math.abs(n)}`;
function decimalBracketEquation(U,p,V,W,q,Z,level,family) {
  const expression=`${decimal1(U)}(${signedBinomial(1,p)})${decimalAdd(V)}=${decimal1(W)}(${signedBinomial(1,q)})${decimalAdd(Z)}`;
  const a=R(U,10), b=add(mul(a,R(p)),R(V,10)), c=R(W,10), d=add(mul(c,R(q)),R(Z,10));
  const answer=div(sub(d,b),sub(a,c));
  const multiplyBothSides=`10\\left(${decimal1(U)}(${signedBinomial(1,p)})${decimalAdd(V)}\\right)=10\\left(${decimal1(W)}(${signedBinomial(1,q)})${decimalAdd(Z)}\\right)`;
  const multiplied=`${U}(${signedBinomial(1,p)})${integerAdd(V)}=${W}(${signedBinomial(1,q)})${integerAdd(Z)}`;
  const distributed=`${signedList([`${U}x`,String(U*p),String(V)])}=${signedList([`${W}x`,String(W*q),String(Z)])}`;
  const expanded=`${intTerm(U,U*p+V)}=${intTerm(W,W*q+Z)}`;
  const collected=`${intTerm(U-W,0)}=${W*q+Z-U*p-V}`;
  return equationItem(expression,rat(answer),[expression,multiplyBothSides,multiplied,distributed,expanded,collected,`x=${rat(answer)}`],family,level);
}
function mixedDecimalFractionEquation(U,p,V,a,b,d,W,q,level,family) {
  const expression=`${decimal1(U)}(${signedBinomial(1,p)})${V<0?'-':'+'}${decimal1(Math.abs(V))}=\\dfrac{${signedBinomial(a,b)}}{${d}}+${decimal1(W)}(${signedBinomial(1,q)})`;
  const L=lcm(10,d), leftX=U*(L/10), leftC=leftX*p+V*(L/10), rightX=a*(L/d)+W*(L/10), rightC=b*(L/d)+W*(L/10)*q;
  const answer=div(R(rightC-leftC),R(leftX-rightX));
  const multiplyBothSides=`${L}\\left(${decimal1(U)}(${signedBinomial(1,p)})${V<0?'-':'+'}${decimal1(Math.abs(V))}\\right)=${L}\\left(\\dfrac{${signedBinomial(a,b)}}{${d}}+${decimal1(W)}(${signedBinomial(1,q)})\\right)`;
  const cleared=`${leftX}(${signedBinomial(1,p)})${V<0?'-':'+'}${Math.abs(V)*(L/10)}=${L/d}(${signedBinomial(a,b)})+${W*(L/10)}(${signedBinomial(1,q)})`;
  const distributed=`${signedList([`${leftX}x`,String(leftX*p),String(V*(L/10))])}=${signedList([`${a*(L/d)}x`,String(b*(L/d)),`${W*(L/10)}x`,String(W*(L/10)*q)])}`;
  const expanded=`${intTerm(leftX,leftC)}=${intTerm(rightX,rightC)}`;
  const moved=`${signedSub(intTerm(leftX,0),intTerm(rightX,0))}=${signedSub(rightC,leftC)}`;
  return equationItem(expression,rat(answer),[expression,multiplyBothSides,cleared,distributed,expanded,moved,`${intTerm(leftX-rightX,0)}=${rightC-leftC}`,`x=${rat(answer)}`],family,level);
}

const supplement = {
  'expressions-fraction-coefficients': [],
  'expressions-multiply-divide': [],
  'equations-brackets': [],
  'equations-fraction': [],
  'equations-decimal': []
};

// Fractional coefficients: paired binomial numerators at level 4, three at level 5.
const pairDen = [2,3,4,6];
let lowerFractionCount=0;
for (let i=0;i<128&&lowerFractionCount<32;i++) {
  const d1=pairDen[i%4],d2=pairDen[(Math.floor(i/4)+1)%4],a=[d1,d1+1,2*d1-1,3][Math.floor(i/16)%4],b=[-2,1,3,-1][Math.floor(i/4)%4],c=[d2+1,2,4,5][(i+Math.floor(i/16))%4],d=[1,-2,d2,3][Math.floor(i/16)%4],sign=i%2?-1:1;
  if(d1===d2||(a===c&&b===d))continue;
  const xt=add(R(a,d1),R(sign*c,d2)),ct=add(R(b,d1),R(sign*d,d2));
  if(!xt[0]||!ct[0])continue;
  const q=fractionExpressionItem([{a,b,d:d1,sign:1},{a:c,b:d,d:d2,sign}],`두 분수식의 계수와 상수항 정리`,4);
  if(supplement['expressions-fraction-coefficients'].some(x=>x.question===q.question))continue;
  supplement['expressions-fraction-coefficients'].push(q);lowerFractionCount++;
}
let upperFractionCount=0;
for (let i=0;i<256&&upperFractionCount<32;i++) {
  const ds=[2,3,4,6],d1=ds[i%4],d2=ds[(i+1)%4],d3=ds[(i+2)%4];
  const a=1+i%3,b=[-2,1,3,2][i%4],c=2+(i%2),d=[1,-1,2,-2][Math.floor(i/4)%4],e=2+(Math.floor(i/4)%3),f=[-1,2,-2,1][Math.floor(i/16)%4];
  const s2=i%2?-1:1,s3=i%3===0?-1:1;
  if((a===c&&b===d)||(a===e&&b===f)||(c===e&&d===f))continue;
  const xt=add(add(R(a,d1),R(s2*c,d2)),R(s3*e,d3)),ct=add(add(R(b,d1),R(s2*d,d2)),R(s3*f,d3));
  if(!xt[0]||!ct[0])continue;
  const q=fractionExpressionItem([{a,b,d:d1,sign:1},{a:c,b:d,d:d2,sign:s2},{a:e,b:f,d:d3,sign:s3}],`세 분수항의 문자항·상수항 따로 통분`,5);
  if(supplement['expressions-fraction-coefficients'].some(x=>x.question===q.question))continue;
  supplement['expressions-fraction-coefficients'].push(q);upperFractionCount++;
}

// Fraction division and mixed product-minus-quotient structures.
let divisionCount=0;
for (let i=0;i<64&&divisionCount<32;i++) {
  const a=2+(i%4),b=[-3,-1,2,4][Math.floor(i/4)%4],d=[2,3,4,6][i%4],pq=[[1,2],[2,3],[3,4],[2,5]][Math.floor(i/16)%4];
  if(a%d===0&&b%d===0)continue;
  const q=fractionDivisionItem(a,b,d,pq[0],pq[1],'일차식을 분수로 나눈 뒤 정리',4);
  if(supplement['expressions-multiply-divide'].some(x=>x.question===q.question))continue;
  supplement['expressions-multiply-divide'].push(q);divisionCount++;
}
let productQuotientCount=0;
for (let i=0;i<128&&productQuotientCount<32;i++) {
  const pq=[[1,2],[-2,3],[3,4],[-1,3]][i%4],rs=[[1,2],[-2,3],[3,4],[2,5]][Math.floor(i/4)%4];
  const a=2+(i%2),b=[-2,1,3,-1][Math.floor(i/4)%4],c=4+(Math.floor(i/4)%2),d=[1,-2,2,-1][Math.floor(i/16)%4],e=[2,3,4,6][i%4];
  if(a===c&&b===d)continue;
  const q=productMinusQuotientItem(a,b,pq[0],pq[1],c,d,e,rs[0],rs[1],'분수계수 곱셈에서 분수 나눗셈 빼기',5);
  if(supplement['expressions-multiply-divide'].some(x=>x.question===q.question))continue;
  supplement['expressions-multiply-divide'].push(q);productQuotientCount++;
}

function rootForBracket(a,b,c,d) { return div(sub(R(c*d),R(a*b)),R(a-c)); }
const simpleBrackets=[];
simpleBracketSearch: for (const a of [2,3,4,-2,-3,-4]) for (const c of [3,2,4,-2,-3,-4]) for (const b of [-3,-2,-1,1,2,3]) for (const d of [-3,-2,-1,1,2,3]) {
  if(a===c||Math.abs(a)===1||Math.abs(c)===1||b===d)continue;const root=rootForBracket(a,b,c,d);
  if(!root[0]||Math.abs(root[0])>5*root[1]||root[1]>4)continue;
  const key=`${a}(x${b<0?b:`+${b}`})=${c}(x${d<0?d:`+${d}`})`;
  if(simpleBrackets.some(x=>x.key===key))continue;
  simpleBrackets.push({key,a,b,c,d,root});if(simpleBrackets.length===64)break simpleBracketSearch;
}
for(const p of spreadRoots(simpleBrackets))supplement['equations-brackets'].push(bracketEquation(p.a,p.b,p.c,p.d,4,'양변의 괄호 전개와 이항'));

const tripleBrackets=[];
for(const b of [-5,-4,-3,-2,-1,1,2,3,4,5]) for(const d of [-5,-4,-3,-2,-1,1,2,3,4,5]) for(const f of [-5,-4,-3,-2,-1,1,2,3,4,5]) for(const a of [2,3,4,-2,-3,-4]) for(const c of [2,3,4,-2,-3,-4]) for(const e of [2,3,4,-2,-3,-4]) {
  const coeff=a+c-e;if(!coeff||a===c||a===e||c===e)continue;const root=R(e*f-a*b-c*d,coeff);
  if(!root[0]||Math.abs(root[0])>8*root[1]||root[1]>6||b===d||b===f||d===f)continue;
  const key=`${a}(x${b<0?b:`+${b}`})+${c}(x${d<0?d:`+${d}`})=${e}(x${f<0?f:`+${f}`})`;

  tripleBrackets.push({key,a,b,c,d,e,f,root});
}
for(const p of spreadRoots(tripleBrackets))supplement['equations-brackets'].push(tripleBracketEquation(p.a,p.b,p.c,p.d,p.e,p.f,5,'양변의 세 괄호 전개'));

// Fraction equations: clear small common denominators on both sides, then collect x terms.
const pairFractionRows=[];
pairFractionSearch: for(const d1 of [2,3,4,6])for(const d2 of [2,3,4,6])for(const a of [-3,-2,-1,1,2,3])for(const b of [-3,-1,1,3])for(const c of [-3,-2,-1,1,2,3])for(const d of [-3,-1,1,3]){
  if(d1===d2||(a===c&&b===d))continue;
  const ca=R(a,d1),cc=R(c,d2),cb=R(b,d1),cd=R(d,d2),coef=sub(ca,cc);if(!coef[0])continue;const root=div(sub(cd,cb),coef);if(!root[0]||root[1]>6||Math.abs(root[0])>5*root[1])continue;
  const key=`${a},${b},${d1},${c},${d},${d2}`;if(pairFractionRows.some(x=>x.key===key))continue;
  pairFractionRows.push({key,a,b,d1,c,e:d,d2,root});if(pairFractionRows.length===64)break pairFractionSearch;
}
for(const p of spreadRoots(pairFractionRows))supplement['equations-fraction'].push(pairFractionEquation(p.a,p.b,p.d1,p.c,p.e,p.d2,4,'양변의 분수식에 공배수 곱하기'));

const tripleFractionRows=[];
tripleFractionSearch: for(const d1 of [2,3,4,6])for(const d2 of [2,3,4,6])for(const d3 of [2,3,4,6])for(const a of [-2,-1,1,2,3])for(const b of [-2,-1,1,2])for(const c of [-2,-1,1,2,3])for(const e of [-2,-1,1,2])for(const f of [-2,-1,1,2,3])for(const g of [-2,-1,1,2]){
  if(d1===d2||d1===d3||d2===d3||(a===c&&b===e)||(a===f&&b===g)||(c===f&&e===g))continue;
  const x1=R(a,d1),x2=R(c,d2),x3=R(f,d3),coef=sub(add(x1,x2),x3);if(!coef[0]||x1[0]*x2[1]===x2[0]*x1[1]||x1[0]*x3[1]===x3[0]*x1[1]||x2[0]*x3[1]===x3[0]*x2[1])continue;
  const constant=sub(R(g,d3),add(R(b,d1),R(e,d2))),root=div(constant,coef);if(!root[0]||!add(R(b,d1),R(e,d2))[0]||!R(g,d3)[0]||root[1]>6||Math.abs(root[0])>5*root[1])continue;
  const key=`${a},${b},${d1},${c},${e},${d2},${f},${g},${d3}`;if(tripleFractionRows.some(x=>x.key===key))continue;
  tripleFractionRows.push({key,a,b,d1,c,e,d2,f,g,d3,root});if(tripleFractionRows.length===512)break tripleFractionSearch;
}
for(const p of spreadRoots(tripleFractionRows))supplement['equations-fraction'].push(threeFractionEquation(p.a,p.b,p.d1,p.c,p.e,p.d2,p.f,p.g,p.d3,5,'세 분수항의 양변 방정식'));

// Decimal equations: finite decimals at level 4; decimal and fraction coefficients together at level 5.
const decimalRows=[];
const decimalTargets=[1,2,3,4,5,6,7,8].flatMap(n=>[[n,1],[-n,1],[2*n-1,2],[1-2*n,2]]);
const decimalUsed={U:new Set(),W:new Set(),p:new Set(),q:new Set(),V:new Set(),Z:new Set()};
for(const [rn,rd] of decimalTargets){
  let best=null,bestScore=-1;
  for(const U of [2,3,4,5,6,7,8])for(const W of [2,3,4,5,6,7,8])for(const p of [-4,-3,-2,-1,1,2,3,4])for(const q of [-4,-3,-2,-1,1,2,3,4]){
    if(U===W||p===q||(U-W)*rn%rd!==0)continue;
    const delta=(U-W)*rn/rd-W*q+U*p;
    if(Math.abs(delta)>12)continue;
    for(let V=-6;V<=6;V++)for(let Z=-6;Z<=6;Z++){
      if(Z-V!==delta||(delta===0&&(V!==0||Z!==0)))continue;
      const score=['U','W','p','q','V','Z'].reduce((n,key)=>n+(decimalUsed[key].has(({U,W,p,q,V,Z})[key])?0:1),0);
      if(score>bestScore){bestScore=score;best={U,W,p,q,V,Z,root:R(rn,rd)};}
    }
  }
  if(!best)continue;
  best.key=`${best.U},${best.p},${best.V},${best.W},${best.q},${best.Z}`;
  decimalRows.push(best);
  for(const key of Object.keys(decimalUsed))decimalUsed[key].add(best[key]);
}
for(const p of spreadRoots(decimalRows))supplement['equations-decimal'].push(decimalBracketEquation(p.U,p.p,p.V,p.W,p.q,p.Z,4,'소수계수와 괄호 전개'));

const mixedDecimalRows=[];
for(const U of [2,3,4,5])for(const W of [2,3,4,5])for(const p of [-3,-2,-1,1,2,3])for(const q of [-3,-2,-1,1,2,3])for(const V of [-3,-1,1,3])for(const d of [2,3,4,6])for(const a of [-3,-2,-1,1,2,3])for(const b of [-3,-1,1,3]){
  if(p===q||U===W||(a===1&&b===p))continue;
  const left=R(U,10);
  const lc=add(mul(R(U,10),R(p)),R(V,10)),rx=add(R(a,d),R(W,10)),rc=add(R(b,d),mul(R(W,10),R(q))),root=div(sub(rc,lc),sub(left,rx));
  if(!root[0]||root[1]>6||Math.abs(root[0])>5*root[1])continue;
  const key=`${U},${p},${V},${a},${b},${d},${W},${q}`;
  mixedDecimalRows.push({key,U,p,V,a,b,d,W,q,root});
}
for(const p of spreadRoots(mixedDecimalRows))supplement['equations-decimal'].push(mixedDecimalFractionEquation(p.U,p.p,p.V,p.a,p.b,p.d,p.W,p.q,5,'소수와 분수계수 혼합 방정식'));

for (const [key,items] of Object.entries(supplement)) {
  const byLevel=[4,5].map(level=>items.filter(q=>q.practiceLevel===level).length);
  if (byLevel.some(count=>count<8)) throw new Error(`SUPPLEMENT_POOL_TOO_SMALL:${key}:${items.length}:${byLevel.join('/')}`);
}
module.exports = supplement;
