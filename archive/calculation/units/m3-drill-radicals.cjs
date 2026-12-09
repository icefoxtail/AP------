'use strict';

const { stage, work, note, fraction, reduced, gcd, signed, sign, par, root, square, coefficient } = require('./middle-drill-format.cjs');

const radicands = [2,3,5,6,7,10,11,13];
const operationFactor = r => r === 2 ? 3 : 2;
const radical = (n,r) => n===0 ? '0' : r===1 ? String(n) : coefficient(n,root(r));
const seed = i => ({a:2+i%6,b:2+Math.floor(i/6),r:radicands[i%8],s:i%2?-1:1});

module.exports = [
  {
    unitId: 'm3-drill-real-numbers', title: '중3-1 · 1. 제곱근과 무리수', grade: 'M3',
    stages: [
      stage('root-count-sign', '실수인 제곱근의 개수와 각 제곱근의 부호 쓰기', 1, i => {
        if(i===0) return work('0','1\\text{개},\\quad 0',[
          '0^{2}=0',note('0의 제곱근은 하나이며 그 값은 0입니다.'),'1\\text{개},\\quad 0'
        ],'0');
        const a=2+i%12, value=i<12?a*a:-a*a, positive=value>0;
        const answer=positive?'2\\text{개},\\quad\\text{양수와 음수}':'0\\text{개}';
        return work(String(value),answer,positive?[
          `${a}^{2}=${value}`,
          `${square(-a)}=${value}`,
          note('서로 부호가 다른 두 수의 제곱이 각각 주어진 양수입니다.'),answer
        ]:[
          'x^{2}\\ge0\\quad(x\\in\\mathbb{R})',
          note('실수의 제곱은 음수가 될 수 없으므로 실수인 제곱근이 없습니다.'),answer
        ],positive?'양수':'음수');
      }),
      stage('perfect-square', '완전제곱수의 근호 값을 계산하기', 1, i => {
        const a=2+i%12,s=i<12?1:-1, q=radical(s,a*a), answer=String(a*s);
        return work(q,answer,[`${a*a}=${a}^{2}`,`${q}=${s<0?'-':''}${root(`${a}^{2}`)}`,`=${answer}`],s<0?'근호 앞 음수':'양의 제곱근');
      }, { id: 'm3-radicals-square-value', accepts: q => q.practiceLevel === 1 && !q.content.includes('\\pm') && /^.*\$-?\\sqrt\{\d+\}\$/.test(q.content) }),
      stage('signed-square', '제곱한 식의 부호를 확인하여 근호 값 구하기', 2, i => {
        const {a,b,s}=seed(i), difference=s*(a+b), inside=`${b}${sign(difference-b)}`;
        return work(root(square(inside)),String(a+b),[
          `${inside}=${difference}`,`${root(square(inside))}=${root(square(difference))}`,
          `=\\left|${difference}\\right|`,`=${a+b}`
        ],s>0?'괄호 값이 양수':'괄호 값이 음수');
      }),
      stage('least-square-multiplier', '완전제곱수가 되도록 곱하는 가장 작은 자연수 n 구하기', 2, i => {
        const {r}=seed(i), a=Math.floor(i/8)+2, n=r*a*a;
        return work(`${n}n`,`n=${r}`,[
          `${n}=${a}^{2}\\times${r}`,
          note('제곱인 인수를 제외한 부분의 소인수 지수를 모두 짝수로 맞춥니다.'),
          `${n}\\times${r}=${a}^{2}\\times${r}^{2}`,
          `=${a*r}^{2}`,`n=${r}`
        ]);
      }),
      stage('classify', '식을 간단히 한 뒤 유리수인지 무리수인지 판단하기', 2, i => {
        const {a,b,r}=seed(i), difference=i%2?0:b, extracted=a+b, c=extracted-difference;
        const expression=`${root(extracted*extracted*r)}-${radical(c,r)}`, simplified=radical(difference,r);
        const answer=difference===0?'\\text{유리수}':'\\text{무리수}';
        return work(expression,answer,[
          `${root(extracted*extracted*r)}=${root(`${extracted}^{2}\\times${r}`)}`,`=${radical(extracted,r)}`,
          `${expression}=${radical(extracted,r)}-${radical(c,r)}`,
          `=${simplified}`,answer
        ],difference===0?'유리수':'무리수');
      }),
      stage('compare', '두 실수 사이에 들어갈 부등호 쓰기', 2, i => {
        const {a,b,s}=seed(i), value=a*a+(i%3?b:-b+1), aSquared=a*a;
        const left=radical(s,value), right=String(s*a);
        const answer=s*(value-aSquared)>0?'>':'<';
        return work(`${left}\\;?\\;${right}`,answer,[
          `${a}^{2}=${aSquared}`,
          `${value}${value>aSquared?'>':'<'}${aSquared}`,
          `${root(value)}${value>aSquared?'>':'<'}${a}`,
          ...(s<0?[note('두 수의 부호를 모두 바꾸면 부등호의 방향이 반대가 됩니다.')]:[]),
          `${left}${answer}${right}`
        ],s<0?'음수 비교':'양수 비교');
      }),
      stage('estimate', '주어진 근삿값으로 표시된 제곱근의 근삿값 구하기', 3, i => {
        const {r}=seed(i), d=Math.floor(i/8), k=[10,100,0.1][d], known=Math.sqrt(r).toFixed(3);
        const input=[100*r,10000*r,r/100][d], expected=(k*Number(known)).toFixed([2,1,4][d]);
        return work([`${root(r)}\\approx${known}`,`${root(input)}\\approx`],String(expected),[
          `${input}=${k}^{2}\\times${r}`,`${root(input)}=${k}${root(r)}`,
          `\\approx${k}\\times${known}`,`\\approx${expected}`
        ],d===2?'소수의 제곱근':'큰 수의 제곱근');
      })
    ]
  },
  {
    unitId: 'm3-drill-radical-operations', title: '중3-1 · 2. 근호를 포함한 식의 계산', grade: 'M3',
    stages: [
      stage('extract', '제곱인 인수를 근호 밖으로 꺼내기', 1, i => {
        const {r,s}=seed(i), a=2+Math.floor(i/8), q=radical(s,a*a*r), answer=radical(s*a,r);
        return work(q,answer,[`${a*a*r}=${a}^{2}\\times${r}`,
          `${q}=${s<0?'-':''}${root(`${a}^{2}\\times${r}`)}`,`=${answer}`],`\\sqrt{${r}}`);
      }, { id: 'm3-radicals-simplify', accepts: q => q.practiceLevel <= 2 && /^.*\$-?\\sqrt\{\d+\}\$/.test(q.content) }),
      stage('move-in', '부호를 그대로 두고 계수의 절댓값을 근호 안으로 넣기', 2, i => {
        const {r,s}=seed(i), a=2+Math.floor(i/8), from=radical(s*a,r), to=radical(s,a*a*r), signText=s>0?'':'-';
        return work(from,to,[`${a}=${root(a*a)}`,
          `${from}=${signText}${root(a*a)}\\times${root(r)}`,
          `=${signText}${root(`${a*a}\\times${r}`)}`,`=${to}`],s<0?'음의 계수':'양의 계수');
      }, { id: 'm3-radicals-to-single-root', accepts: q => q.practiceLevel === 1 }),
      stage('multiply', '근호가 있는 두 수의 곱 계산하기', 2, i => {
        const {r,s}=seed(i), a=2+Math.floor(i/8), factor=operationFactor(r);
        const q=`${radical(s*a,r)}\\times${root(factor*r)}`, answer=radical(a*s*r,factor);
        return work(q,answer,[`${q}=${s*a}${root(`${r}\\times${factor*r}`)}`,
          `=${s*a}${root(`${r}^{2}\\times${factor}`)}`,`=${answer}`]);
      }),
      stage('divide', '근호가 있는 두 수의 몫 계산하기', 2, i => {
        const {r,s}=seed(i), a=2+Math.floor(i/8), factor=operationFactor(r);
        const q=`${radical(s*a,factor*r)}\\div${root(r)}`, answer=radical(s*a,factor);
        return work(q,answer,[`${q}=${s*a}${root(fraction(factor*r,r))}`,`=${answer}`]);
      }),
      stage('rationalize-single', '한 항으로 된 분모의 근호를 없애고 약분하기', 2, i => {
        const {r,s}=seed(i), a=2+Math.floor(i/8), n=s*(a+1), d=i%2?2:1, divisor=gcd(n,d*r);
        const minus=n<0?'-':'', magnitude=Math.abs(n);
        const q=`${minus}\\dfrac{${magnitude}}{${radical(d,r)}}`;
        const raw=`${minus}\\dfrac{${radical(magnitude,r)}}{${d*r}}`;
        const answer=d*r===divisor?radical(n/divisor,r):`${minus}\\dfrac{${radical(magnitude/divisor,r)}}{${d*r/divisor}}`;
        return work(q,answer,[
          `${q}=${minus}\\dfrac{${magnitude}\\times${root(r)}}{${radical(d,r)}\\times${root(r)}}`,
          `=${minus}\\dfrac{${radical(magnitude,r)}}{${d}\\times${r}}`,`=${raw}`,
          ...(raw===answer?[]:[`=${answer}`])
        ],d===1?'근호만 있는 분모':'계수가 있는 분모');
      }),
      stage('like-radicals', '근호 안의 수가 같은 항끼리 더하거나 빼기', 2, i => {
        const {r,s}=seed(i), a=2+Math.floor(i/8), b=2+i%6, n=a+s*b;
        const q=`${radical(a,r)}${s>0?'+':'-'}${radical(b,r)}`, ans=radical(n,r);
        return work(q,ans,[`${q}=${par(`${a}${sign(s*b)}`)}${root(r)}`,`=${ans}`],s>0?'합':'차');
      }),
      stage('simplify-then-combine', '근호 안을 먼저 간단히 한 뒤 동류항 모으기', 3, i => {
        const {r,s}=seed(i), a=2+Math.floor(i/8), b=2+i%6;
        const q=`${root(a*a*r)}${s>0?'+':'-'}${root(b*b*r)}`, ans=radical(a+s*b,r);
        return work(q,ans,[`${root(a*a*r)}=${radical(a,r)}`,`${root(b*b*r)}=${radical(b,r)}`,
          `${q}=${radical(a,r)}${s>0?'+':'-'}${radical(b,r)}`,
          `=${par(`${a}${sign(s*b)}`)}${root(r)}`,`=${ans}`]);
      }),
      stage('mixed', '근호가 있는 식에서 곱셈·나눗셈을 먼저 계산하기', 3, i => {
        const {r,s}=seed(i), a=2+Math.floor(i/8), factor=operationFactor(r);
        const p=`${root(factor*r)}\\times${root(r)}`, v=`${root(factor*a*a*r)}\\div${root(r)}`;
        const q=`${p}${s>0?'+':'-'}${v}`, ans=radical(r+s*a,factor);
        return work(q,ans,[`${p}=${root(`${factor}\\times${r}^{2}`)}`,`=${radical(r,factor)}`,
          `${v}=${root(fraction(factor*a*a*r,r))}`,`=${radical(a,factor)}`,
          `${q}=${radical(r,factor)}${s>0?'+':'-'}${radical(a,factor)}`,`=${ans}`],s>0?'곱과 몫의 합':'곱과 몫의 차');
      })
    ]
  }
];
