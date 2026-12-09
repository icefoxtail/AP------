'use strict';

// Original M1 mixed-operation supplement, patterned on the reviewed classroom
// references (signed powers, left-to-right products/quotients, and nested groups).
const absGcd = (a, b) => b ? absGcd(b, a % b) : Math.abs(a);
const Q = (n, d = 1) => {
  if (d === 0) throw Error('zero denominator');
  if (d < 0) { n = -n; d = -d; }
  const g = absGcd(n, d);
  return { n: n / g, d: d / g, t: 'q' };
};
const I = n => Q(n);
const P = (n, d) => Q(n, d);
const G = (x, style = 'p') => ({ t: 'group', x, style });
const N = x => ({ t: 'neg', x });
const E = (x, k) => ({ t: 'pow', x, k });
const B = (op, x, y) => ({ t: op, x, y });
const add = (x,y) => B('+',x,y), sub = (x,y) => B('-',x,y);
const mul = (x,y) => B('×',x,y), div = (x,y) => B('÷',x,y);
const gcd = (a,b) => absGcd(a,b);
const plus = (a,b) => Q(a.n*b.d+b.n*a.d,a.d*b.d);
const minus = (a,b) => Q(a.n*b.d-b.n*a.d,a.d*b.d);
const times = (a,b) => Q(a.n*b.n,a.d*b.d);
const over = (a,b) => Q(a.n*b.d,a.d*b.n);
function value(x) {
  if (x.t === 'q') return Q(x.n,x.d);
  if (x.t === 'group') return value(x.x);
  if (x.t === 'neg') { const a=value(x.x); return Q(-a.n,a.d); }
  if (x.t === 'pow') { const a=value(x.x); return Q(a.n ** x.k,a.d ** x.k); }
  const a=value(x.x), b=value(x.y);
  return x.t==='+'?plus(a,b):x.t==='-'?minus(a,b):x.t==='×'?times(a,b):over(a,b);
}
function fmt(q, parens = false) {
  const s = q.d === 1 ? String(Math.abs(q.n)) : `\\frac{${Math.abs(q.n)}}{${q.d}}`;
  const signed = q.n < 0 ? `-${s}` : s;
  return parens && q.n < 0 ? `\\left(${signed}\\right)` : signed;
}
const bracket = (s, style) => style==='b' ? `\\left[${s}\\right]` : style==='c' ? `\\left\\{${s}\\right\\}` : `\\left(${s}\\right)`;
function prec(x) { return x.t==='+'||x.t==='-'?1:x.t==='×'||x.t==='÷'?2:x.t==='pow'?4:x.t==='neg'?3:5; }
function render(x, parent = 0, side = '') {
  if (x.t==='q') return x.work ?? fmt(x);
  if (x.t==='group') return bracket(render(x.x),x.style);
  if (x.t==='neg') {
    const s = `-${render(x.x,3,'right')}`;
    return parent>3 ? `\\left(${s}\\right)` : s;
  }
  if (x.t==='pow') {
    let base = render(x.x,4,'left');
    if (x.x.t==='q' && x.x.n<0 || x.x.t==='neg' || x.x.t==='+' || x.x.t==='-') base=bracket(render(x.x),'p');
    const s = `${base}^{${x.k}}`;
    return parent>4 ? bracket(s,'p') : s;
  }
  const p=prec(x), op=x.t==='×'?'\\times':x.t==='÷'?'\\div':x.t;
  let l=render(x.x,p,'left'), r=render(x.y,p,'right');
  const negativePowerProduct = x.y.t==='×' && x.y.x.t==='pow' && value(x.y.x).n<0;
  if ((x.t==='+' || x.t==='-') && value(x.y).n<0 && !['group','pow'].includes(x.y.t) && !negativePowerProduct) r=bracket(r,'p');
  if ((x.t==='×' || x.t==='÷') && x.y.t==='q' && x.y.n<0) r=bracket(r,'p');
  if ((x.t==='-'||x.t==='÷') && prec(x.y)===p) r=bracket(r,'p');
  if (prec(x.x)<p) l=bracket(l,'p');
  if (prec(x.y)<p) r=bracket(r,'p');
  const s=`${l}${op}${r}`;
  return parent>p ? bracket(s,'p') : s;
}
function reduceOnce(x) {
  if (x.t==='q') return [x,false];
  if (x.t==='group') {
    const [z,changed,work]=reduceOnce(x.x);
    return [{...x,x:z},changed,work && {...x,x:work}];
  }
  if (x.t==='neg') {
    const [z,changed]=reduceOnce(x.x);
    if (changed) return [{...x,x:z},true];
    const v=value(x.x); return [Q(-v.n,v.d),true];
  }
  if (x.t==='pow') {
    const [z,changed]=reduceOnce(x.x);
    if (changed) return [{...x,x:z},true];
    const v=value(x); return [Q(v.n,v.d),true];
  }
  const [a,ca,aw]=reduceOnce(x.x); if(ca) return [{...x,x:a},true,aw && {...x,x:aw}];
  const [b,cb,bw]=reduceOnce(x.y); if(cb) return [{...x,y:b},true,bw && {...x,y:bw}];
  const divisor=value(b);
  if(x.t==='÷' && divisor.d!==1) return [mul(a,Q(divisor.d,divisor.n)),true];
  const left=value(a), v=value(x);
  const work=combineFractions(x.t,left,divisor);
  return [v,true,work && {...v,work}];
}
function combineFractions(op, a, b) {
  if (a.d===1 && b.d===1) return '';
  if (op==='×') {
    const den=a.d*b.d;
    return `\\frac{${a.n}\\times${b.n<0?`(${b.n})`:b.n}}{${den}}`;
  }
  if (op!=='+' && op!=='-') return '';
  const den=a.d*b.d/gcd(a.d,b.d);
  const left=a.n*(den/a.d), right=b.n*(den/b.d)*(op==='+'?1:-1);
  return `\\frac{${left}${right<0?'':'+'}${right}}{${den}}`;
}
function reducePower(x) {
  if (x.t === 'pow') return reduceOnce(x)[0];
  for (const child of ['x', 'y']) {
    if (!x[child]) continue;
    const reduced = reducePower(x[child]);
    if (reduced) return {...x, [child]:reduced};
  }
  return null;
}
function make(root, family, level) {
  const solution=[render(root)];
  let cur=root, guard=0;
  while(cur.t!=='q' && guard++<30) {
    const power = reducePower(cur);
    const [next,changed,work] = power ? [power,true] : reduceOnce(cur);
    if(!changed) throw Error('reduction stalled');
    cur=next;
    if (work && solution.at(-1)!==render(work)) solution.push(render(work));
    const line=render(cur);
    if(solution.at(-1)!==line) solution.push(line);
  }
  const ans=fmt(value(root));
  if(solution.at(-1)!==ans) solution.push(ans);
  return {question:`다음을 계산하시오. $${render(root)}$`,answer:`$${ans}$`,solution:solution.map((s,i)=>`$${i===0?'':'='}${s}$`).join('<br>'),family,long:solution.length>=7,practiceLevel:level};
}

const square = x => E(G(x),2);
const braces = x => G(x,'c');
const brackets = x => G(x,'b');
const rationalsMixed = [];
const smallFractions = [[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[5,6]];
for (const [i,[n,d]] of smallFractions.entries()) {
  const a = P(-n,d), b = P(1,d), c = P(1,2+i%3);
  rationalsMixed.push(
    make(add(square(a),b),'음의 분수의 제곱과 덧셈',2),
    make(sub(P(2,3),square(a)),'음의 분수의 제곱과 뺄셈',2),
    make(add(I(-1),square(a)),'음의 정수와 분수의 제곱 더하기',2),
    make(mul(G(add(a,I(1))),P(2,3)),'괄호 안의 합과 분수의 곱셈',3),
    make(div(G(sub(a,b)),c),'괄호 안의 차와 분수의 나눗셈',3),
    make(sub(I(2),mul(square(a),b)),'분수의 제곱을 곱한 뒤 빼기',3),
    make(add(a,div(b,G(add(c,I(-2))))),'괄호 안의 합으로 나눈 뒤 더하기',3)
  );
  for (const sign of [-1,1]) {
    const q = P(sign, 2+i%3);
    const squaredAdjustment = P(sign*(n===1?2:1),d*d);
    const multiplier = P(-2,3+i%2);
    rationalsMixed.push(
      make(add(mul(square(a),G(sub(q,b))),c),'제곱과 괄호 안의 차를 곱하기',4),
      make(sub(div(square(a),G(add(c,I(-1)))),q),'분수의 제곱을 괄호 안의 합으로 나누기',4),
      make(add(c,brackets(mul(multiplier,braces(sub(square(a),q))))),'제곱과 분수의 곱이 있는 중첩 괄호',5),
      make(sub(I(1),brackets(div(P(-2,d),braces(add(square(a),squaredAdjustment))))),'제곱과 분수의 나눗셈이 있는 중첩 괄호',5)
    );
  }
}
const fractionsMixed = [
  add(P(1,2),G(div(P(1,3),P(1,2)))),
  add(P(1,3),G(div(P(2,5),P(4,5)))),
  add(P(2,5),G(div(P(3,4),P(2,3)))),
  div(G(add(P(1,2),P(1,3))),P(1,2)),
  div(G(add(P(1,3),P(1,4))),P(1,2)),
  div(G(add(P(2,5),P(1,5))),P(3,4)),
  div(P(1,2),G(add(P(1,3),P(1,2)))),
  div(P(2,3),G(add(P(1,4),P(1,2)))),
  div(P(3,4),G(add(P(1,2),P(1,3)))),
  add(P(1,3),div(P(1,2),P(3,4))),
  add(P(1,4),div(P(2,3),P(4,5))),
  add(P(2,5),div(P(1,3),P(2,3))),
].map((root,i)=>make(root,['덧셈과 괄호 속 나눗셈','합을 먼저 계산한 뒤 나누기','분모가 되는 합을 계산하기','나눗셈을 먼저 하는 혼합계산'][Math.floor(i/3)],4));

for (const [i,[n,d]] of smallFractions.entries()) {
  const a=P(n,d), b=P(1,7+i%3), c=P(2,3);
  fractionsMixed.push(
    make(div(G(add(a,b)),c),'합을 먼저 계산한 뒤 나누기',4),
    make(add(b,div(a,c)),'나눗셈을 먼저 하는 혼합계산',4),
    make(div(c,G(add(a,b))),'분모가 되는 합을 계산하기',4)
  );
}

module.exports = {'rationals-mixed':rationalsMixed,'fractions-mixed':fractionsMixed};
