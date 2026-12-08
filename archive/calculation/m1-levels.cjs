'use strict';

// 계산력 내부 단계. Archive difficultyBucket과는 별개이며 원문과 UID를 바꾸지 않는다.
// 단계는 출력된 식의 연산 구조를 기준으로 한다. 일부 기능에 없는 단계는 채워 넣지 않는다.
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const numeric = s => [...s.matchAll(/\d+/g)].map(m => Number(m[0]));
const fractions = s => [...s.matchAll(/\\d?frac\{(\d+)\}\{(\d+)\}/g)].map(m => [Number(m[1]), Number(m[2])]);
const signedOperands = s => [...s.matchAll(/\(([+-]?\d+)\)/g)].map(m => Number(m[1]));
function need(test, skillId) { if (!test) throw Error('UNRECOGNIZED_M1_ITEM:' + skillId); }
function levelFor(skillId, index, item) {
  if (!Number.isInteger(index) || index < 0 || index >= 400) throw RangeError('M1_INDEX_OUT_OF_RANGE');
  const q = item?.question;
  if (typeof q !== 'string' || !q) throw Error('MISSING_M1_QUESTION:' + skillId);
  const n = numeric(q), f = fractions(q), signed = signedOperands(q);
  let a, b, c, d;
  switch (skillId) {
    case 'natural-addition':
      need(n.length === 2, skillId); [a,b] = n;
      return a % 10 + b % 10 >= 10 ? 2 : 1;
    case 'natural-subtraction':
      need(n.length === 2, skillId); [a,b] = n;
      return a % 10 < b % 10 ? 2 : 1;
    case 'natural-multiplication':
      need(n.length === 2, skillId); [a,b] = n;
      return a % 10 === 0 || b % 10 === 0 ? 2 : 3;
    case 'natural-division':
      need(n.length === 2, skillId); return n[1] < 10 ? 2 : 3;
    case 'natural-mixed':
      need(n.length === 4, skillId); return 3;

    case 'fractions-add':
    case 'fractions-subtract':
      need(f.length === 2, skillId); [[a,b],[c,d]] = f;
      if (b === d) return 1;
      if (b % d === 0 || d % b === 0) return 2;
      return 3;
    case 'fractions-multiply':
      need(f.length === 2, skillId); [[a,b],[c,d]] = f;
      return gcd(a*c,b*d) === 1 ? 2 : 3;
    case 'fractions-divide':
      need(f.length === 2, skillId); [[a,b],[c,d]] = f;
      return gcd(a*d,b*c) === 1 ? 3 : 4;
    case 'fractions-mixed': {
      need(f.length === 3, skillId); const [[,firstDen],[p,r],[s,t]] = f;
      const reducedProductDen = r*t/gcd(p*s,r*t);
      if (firstDen === reducedProductDen) return 3;
      return firstDen % reducedProductDen === 0 || reducedProductDen % firstDen === 0 ? 4 : 5;
    }

    case 'integers-addition':
      need(signed.length === 2, skillId); [a,b] = signed;
      return !a || !b || a === -b ? 1 : 2;
    case 'integers-subtraction':
      need(signed.length === 2, skillId); [a,b] = signed;
      return !b ? 1 : b > 0 ? 2 : 3;
    case 'integers-multiplication':
    case 'integers-division':
      need(signed.length === 2, skillId); [a,b] = signed;
      return !a || Math.abs(b) === 1 || (skillId === 'integers-multiplication' && Math.abs(a) === 1) ? 1 : 2;
    case 'integers-mixed':
      need(signed.length === 3, skillId); [a,b,c] = signed;
      if (!a || !b) return 2;
      return q.includes(']-(') || /\\right\]-\(/.test(q) || /\)-\(/.test(q) ? 4 : 3;

    case 'rationals-add':
    case 'rationals-subtract':
      need(f.length === 1, skillId); d = f[0][1];
      return 10 % d === 0 ? 3 : 4;
    case 'rationals-multiply':
      need(f.length === 1, skillId); return 3;
    case 'rationals-divide':
      need(f.length === 1, skillId); return 4;
    case 'rationals-mixed':
      need(f.length === 1, skillId); d = f[0][1]; return 10 % d === 0 ? 4 : 5;

    case 'expressions-substitution':
      need(n.length >= 2, skillId); return /x=-/.test(q) ? 3 : 2;
    case 'expressions-like-terms': return 2;
    case 'expressions-parentheses': return item.family === '괄호 앞의 빼기' ? 4 : 3;
    case 'expressions-multiply-divide': return /\(-\d+\)|\$-\d+\(/.test(q) ? 4 : 3;
    case 'expressions-fraction-coefficients': return 4;

    case 'equations-one-side': return /\\d?frac/.test(item.answer || '') ? 3 : 2;
    case 'equations-both-sides': return /=-|x-/.test(q) ? 4 : 3;
    case 'equations-brackets': return /\(x-/.test(q) ? 4 : 3;
    case 'equations-fraction': return 4;
    case 'equations-decimal': return 4;
    default: throw Error('UNKNOWN_M1_SKILL:' + skillId);
  }
}
module.exports = { levelFor };
