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
  if (x.t==='q') return fmt(x);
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
  if (x.t==='group') { const [z,changed]=reduceOnce(x.x); return [{...x,x:z},changed]; }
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
  const [a,ca]=reduceOnce(x.x); if(ca) return [{...x,x:a},true];
  const [b,cb]=reduceOnce(x.y); if(cb) return [{...x,y:b},true];
  const divisor=value(b);
  if(x.t==='÷' && divisor.d!==1) return [mul(a,Q(divisor.d,divisor.n)),true];
  const v=value(x); return [Q(v.n,v.d),true];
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
    const [next,changed] = power ? [power,true] : reduceOnce(cur);
    if(!changed) throw Error('reduction stalled');
    cur=next;
    const line=render(cur);
    if(solution.at(-1)!==line) solution.push(line);
  }
  const ans=fmt(value(root));
  if(solution.at(-1)!==ans) solution.push(ans);
  return {question:`다음을 계산하시오. $${render(root)}$`,answer:`$${ans}$`,solution:solution.map((s,i)=>`$${i===0?'':'='}${s}$`).join('<br>'),family,long:solution.length>=7,practiceLevel:level};
}

function stage4(family, i) {
  const j=i%8;
  if(family===0) { const a=2+j%3, c=2+(j+1)%3, b=1+j%4; return add(div(E(G(I(-a)),2),I(c)),I(b)); }
  if(family===1) { const a=1+j%4, d=2+j%3, b=2+(j%2); return div(mul(P(a,5),E(G(I(-b)),2)),I(d)); }
  const b=[2,3,4,2,5,5,3,4][j], c=[2,3,4,4,5,10,6,12][j], a=2;
  return add(E(N(I(a)),3),div(E(I(b),2),I(c)));
}
const rationalsMixed=[];
for(let f=0;f<3;f++) for(let i=0;i<4;i++) rationalsMixed.push(make(stage4(f,i),['음수의 제곱과 나눗셈','분수와 제곱의 곱셈·나눗셈','거듭제곱 뒤 사칙계산'][f],4));
const gc = x => G(x,'c'), gb = x => G(x,'b');
const sq = x => E(G(x),2), cube = x => E(G(x),3);
const stage5 = [
  [
    mul(N(E(I(2),2)),gc(sub(div(sq(P(1,2)),P(3,4)),sub(P(5,6),P(2,3))))),
    mul(N(E(I(3),2)),gc(sub(div(sq(P(1,2)),P(3,4)),sub(P(2,3),P(1,2))))),
    mul(N(E(I(2),2)),gc(sub(div(sq(P(1,2)),P(2,3)),sub(P(3,4),P(1,2))))),
  ],
  [
    sub(sub(P(5,2),gc(sub(P(11,4),G(sub(P(13,3),P(5,6)))))),I(1)),
    sub(sub(P(7,3),gc(sub(P(11,4),G(sub(P(8,3),P(5,6)))))),P(1,3)),
    sub(sub(P(3,2),gc(sub(P(5,4),G(sub(P(11,3),P(5,6)))))),I(1)),
  ],
  [
    mul(I(3),gb(sub(gc(add(div(cube(P(-1,3)),G(sub(P(2,3),I(1)))),I(1))),I(2)))),
    mul(I(4),gb(sub(gc(add(div(cube(P(-1,2)),G(sub(P(3,4),I(1)))),I(1))),I(2)))),
    mul(I(2),gb(sub(gc(add(div(cube(P(-1,2)),G(sub(P(2,3),I(1)))),I(1))),I(2)))),
  ],
  [
    sub(sub(div(E(I(2),4),sq(I(-2))),mul(cube(I(-1)),I(4))),sq(I(-2))),
    add(sub(div(mul(E(I(3),2),I(3)),sq(I(-3))),mul(sq(I(-2)),I(2))),sq(I(-2))),
    add(sub(div(mul(E(I(2),3),I(2)),sq(I(-2))),mul(sq(I(-1)),I(3))),sq(I(-2))),
  ],
  [
    sub(div(P(-1,3),cube(P(-1,2))),mul(G(I(-4)),G(add(P(5,4),I(-2))))),
    sub(div(P(-1,3),cube(P(-1,2))),mul(G(I(-3)),G(add(P(5,3),I(-2))))),
    sub(div(P(-1,3),cube(P(-1,3))),mul(G(I(-2)),G(add(P(3,2),I(-2))))),
  ],
  [
    sub(I(2),gb(sub(sub(P(1,3),div(I(2),gc(sub(mul(I(2),I(-2)),cube(I(-2)))))),P(4,3)))),
    sub(I(2),gb(sub(sub(P(1,2),div(I(3),gc(sub(mul(I(2),I(-2)),cube(I(-2)))))),P(3,2)))),
    sub(I(1),gb(sub(sub(P(1,2),div(I(2),gc(sub(mul(I(2),I(-2)),cube(I(-2)))))),I(1)))),
  ],
  [
    sub(I(4),gb(sub(I(3),mul(P(2,5),G(sub(div(E(I(3),2),P(3,2)),P(1,2))))))),
    sub(I(-3),mul(gc(sub(mul(cube(I(-2)),P(1,2)),div(I(6),P(3,2)))),P(1,4))),
    mul(P(-1,2),gc(sub(div(G(P(-3,4)),P(3,8)),div(sq(P(1,3)),P(2,9))))),
  ],
  [
    sub(mul(sq(P(-1,3)),cube(I(-3))),div(P(1,3),cube(P(-1,3)))),
    sub(mul(sq(P(-1,2)),cube(I(-2))),div(P(1,8),cube(P(-1,2)))),
  ],
];
const stage5Families=['거듭제곱과 분수 괄호의 차','중첩 분수 괄호와 뺄셈','음수의 세제곱과 중첩 괄호','거듭제곱 뒤 곱셈·나눗셈의 순서','분수와 음수 거듭제곱의 계산','분모가 되는 괄호 안 계산','교재형 혼합계산','분수의 제곱·정수의 세제곱·분수 나눗셈'];
for(let f=0;f<stage5.length;f++) for(const root of stage5[f]) rationalsMixed.push(make(root,stage5Families[f],5));
const rationalSigns = [
  add(E(G(I(-1)),2),E(G(I(-1)),3)), add(E(G(I(-1)),4),E(G(I(-1)),5)),
  add(E(G(I(-1)),6),E(G(I(-1)),7)), add(E(G(I(-1)),8),E(G(I(-1)),9)),
  sub(E(G(I(-1)),3),E(G(I(-1)),2)), sub(E(G(I(-1)),5),E(G(I(-1)),4)),
  sub(E(G(I(-1)),7),E(G(I(-1)),6)), sub(E(G(I(-1)),9),E(G(I(-1)),8)),
  sub(N(E(I(2),2)),E(G(I(-2)),2)), sub(N(E(I(3),2)),E(G(I(-3)),2)),
  sub(N(E(I(4),2)),E(G(I(-4)),2)), sub(N(E(I(5),2)),E(G(I(-5)),2)),
  add(N(E(I(2),3)),E(G(I(-2)),3)), add(N(E(I(3),3)),E(G(I(-3)),3)),
].map((root,i)=>make(root,['(-1)의 짝수·홀수 거듭제곱의 합','(-1)의 홀수·짝수 거듭제곱의 차','-a²와 (-a)²의 차','-a³와 (-a)³의 합'][Math.floor(i/4)],2));
const rationalProducts = [
  div(mul(E(G(I(-2)),2),I(3)),I(2)),
  div(mul(E(G(I(-3)),2),I(4)),I(3)),
  div(mul(N(E(I(2),2)),I(3)),I(2)),
  div(mul(N(E(I(3),2)),I(4)),I(3)),
  div(mul(E(G(P(1,2)),2),I(8)),I(2)),
  div(mul(E(G(P(-1,2)),2),I(12)),I(2)),
  div(mul(E(G(P(2,3)),2),I(3)),I(2)),
  div(mul(E(G(P(-3,4)),2),I(4)),I(3)),
].map(root=>make(root,'거듭제곱 뒤 곱셈·나눗셈을 왼쪽부터 계산',3));
rationalsMixed.unshift(...rationalSigns,...rationalProducts);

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

module.exports = {'rationals-mixed':rationalsMixed,'fractions-mixed':fractionsMixed};
