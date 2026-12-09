'use strict';

const { stage, work, note, gcd, signed, sign, par, root, square, linear, quadratic, coefficient, polynomial } = require('./middle-drill-format.cjs');

const seed = i => ({a:2+i%6,b:2+Math.floor(i/6),s:i%2?-1:1});
const factor = (a,b) => par(linear(a,b));
function product(a,b,c,d) {
  const f=factor(a,b), g=factor(c,d), q=f+g, answer=quadratic(a*c,a*d+b*c,b*d);
  const terms=[
    `${linear(a,0)}\\times${linear(c,0)}`,`${linear(a,0)}\\times${signed(d)}`,
    `${signed(b)}\\times${linear(c,0)}`,`${signed(b)}\\times${signed(d)}`
  ];
  return {q,answer,steps:[`${q}=${terms.join('+')}`,`=${quadratic(a*c,a*d,0)}${sign(b*c)}x${sign(b*d)}`,`=${answer}`]};
}
function factorQuadratic(a,b,c,d) {
  const {q,answer} = product(a,b,c,d);
  return work(answer,q,[
    `${a}\\times${c}=${a*c}`,`${signed(b)}\\times${signed(d)}=${b*d}`,
    `${a}\\times${signed(d)}+${signed(b)}\\times${c}=${a*d+b*c}`,
    `${answer}=${q}`
  ]);
}
module.exports = [
  {
    unitId: 'm3-drill-expansion', title: '중3-1 · 3. 다항식의 곱셈', grade: 'M3',
    stages: [
      stage('distribute', '분배법칙으로 각 항을 빠짐없이 곱해 전개하기', 1, i => {
        const {a,b,s}=seed(i), p=product(a,s*b,b+1,1);
        return work(p.q,p.answer,p.steps);
      }, { id: 'm3-polynomials-expand', accepts: q => q.practiceLevel === 1 && /\([2-9]x/.test(q.content) }),
      stage('binomial-square', '합 또는 차의 제곱 공식을 사용하여 전개하기', 2, i => {
        const {a,b,s}=seed(i), p=linear(a,s*b), q=square(p), answer=quadratic(a*a,2*a*s*b,b*b);
        const term=s>0?'':'-';
        return work(q,answer,[
          `${q}=${square(linear(a,0))}${s>0?'+':'-'}2\\times${linear(a,0)}\\times${b}+${b}^{2}`,
          `=${quadratic(a*a,0,0)}${term||'+'}${2*a*b}x+${b*b}`
        ],s>0?'합의 제곱':'차의 제곱');
      }),
      stage('conjugates', '합과 차의 곱을 두 제곱의 차로 전개하기', 2, i => {
        const {a,b}=seed(i), v=2*b-1, q=factor(a,v)+factor(a,-v), answer=quadratic(a*a,0,-v*v);
        return work(q,answer,[`${q}=${square(linear(a,0))}-${v}^{2}`,`=${answer}`]);
      }),
      stage('monic-product', 'x의 계수가 모두 1인 두 일차식을 전개하기', 2, i => {
        const {a,b,s}=seed(i), first=s*(a+4), p=product(1,first,1,-b);
        return work(p.q,p.answer,[
          `${p.q}=x^{2}+${par(`${first}-${b}`)}x+${signed(first)}\\times${signed(-b)}`,
          `=${p.answer}`
        ],s>0?'상수의 부호가 다름':'상수의 부호가 같음');
      }),
      stage('nonmonic-product', 'x의 계수가 1이 아닌 일차식을 포함한 두 식의 곱 전개하기', 2, i => {
        const {a,b,s}=seed(i), p=product(a,s*(b+2),b,-a);
        return work(p.q,p.answer,p.steps,s>0?'상수의 부호가 다름':'상수의 부호가 같음');
      }),
      stage('multiple-expansions', '각 곱을 전개한 뒤 다항식의 합이나 차 정리하기', 3, i => {
        const {a,b,s}=seed(i), k=s*a, left=square(linear(1,k)), right=factor(1,b)+factor(1,-b);
        const prompt=left+'-'+par(right), p=quadratic(1,2*k,k*k), q=quadratic(1,0,-b*b), answer=linear(2*k,k*k+b*b);
        return work(prompt,answer,[
          `${left}=x^{2}+2\\times x\\times${signed(k)}+${square(k)}`,`=${p}`,
          `${right}=x^{2}-${b}^{2}`,`=${q}`,
          `${prompt}=${par(p)}-${par(q)}`,`=${linear(2*k,0)}+${k*k}+${b*b}`,`=${answer}`
        ]);
      }),
      stage('numeric-identity', '곱셈 공식을 사용하여 두 수의 곱 계산하기', 3, i => {
        const {a,b}=seed(i), center=10*b,c=i<12?a:2*a, q=`${center-c}\\times${center+c}`;
        const answer=String(center*center-c*c);
        return work(q,answer,[
          `${q}=${par(center+'-'+c)}${par(center+'+'+c)}`,
          `=${center}^{2}-${c}^{2}`,`=${center*center}-${c*c}`,`=${answer}`
        ]);
      }),
      stage('identity-value', '합과 곱을 이용하도록 곱셈 공식을 변형하여 식의 값 구하기', 3, i => {
        const {a,b,s}=seed(i), c=s*b;
        const x=a,y=c,total=x+y,mult=x*y,prompt=i<12?'x^{2}+y^{2}':'(x-y)^{2}';
        const factor=i<12?2:4, answer=String(total*total-factor*mult);
        return work([`x+y=${total},\\quad xy=${mult}`,`${prompt}=`],answer,[
          `${prompt}=(x+y)^{2}-${factor}xy`,
          `=${signed(total)}^{2}-${factor}\\times${signed(mult)}`,
          `=${total*total}${sign(-factor*mult)}`,`=${answer}`
        ],i<12?'제곱의 합':'차의 제곱');
      }),
      stage('rationalize-conjugate', '분모가 두 항인 분수를 유리화하기', 3, i => {
        const base=i%6+3,r=[2,3,5,7][Math.floor(i/6)],s=i%2?-1:1,den=base*base-r;
        const body=`${base}${s>0?'+':'-'}${root(r)}`;
        const conjugate=`${base}${s>0?'-':'+'}${root(r)}`;
        const q=`\\dfrac{1}{${body}}`, answer=`\\dfrac{${conjugate}}{${den}}`;
        return work(q,answer,[
          `${q}=\\dfrac{${conjugate}}{${par(body)}${par(conjugate)}}`,
          `=\\dfrac{${conjugate}}{${base}^{2}-${square(root(r))}}`,`=${answer}`
        ],s>0?'분모가 합':'분모가 차');
      })
    ]
  },
  {
    unitId: 'm3-drill-factoring', title: '중3-1 · 4. 인수분해', grade: 'M3',
    stages: [
      stage('common-factor', '공통인수를 괄호 밖으로 묶어 인수분해하기', 1, i => {
        const {a,b,s}=seed(i), q=quadratic(a*b,s*a*(b+1),0), answer=coefficient(a,'x')+factor(b,s*(b+1));
        return work(q,answer,[
          `${q}=${a}x\\cdot${b}x+${a}x\\cdot${signed(s*(b+1))}`,`=${answer}`
        ]);
      }, { id: 'm3-polynomials-common-factor', accepts: q => q.practiceLevel === 1 }),
      stage('perfect-square', '완전제곱식인지 확인하여 제곱 꼴로 인수분해하기', 2, i => {
        const {a,b,s}=seed(i);
        const n=s*[2,3,4,5,6,7,8,9,10,11,12,13].filter(value=>gcd(a,value)===1)[b-2];
        const q=quadratic(a*a,2*a*n,n*n), answer=square(linear(a,n));
        return work(q,answer,[
          `${q}=${square(linear(a,0))}+2\\times${linear(a,0)}\\times${signed(n)}+${n*n}`,
          `=${answer}`
        ],s>0?'합의 제곱':'차의 제곱');
      }),
      stage('difference-of-squares', '두 제곱의 차를 합과 차의 곱으로 인수분해하기', 2, i => {
        const {a,b}=seed(i), n=b+a-1, q=quadratic(a*a,0,-n*n), answer=factor(a,n)+factor(a,-n);
        // Separate any positive integer common factor so the final result is fully factored.
        const g=gcd(a,n);
        const factored=(g>1?String(g*g):'')+factor(a/g,n/g)+factor(a/g,-n/g);
        return work(q,factored,[`${q}=${square(linear(a,0))}-${n}^{2}`,`=${answer}`,
          ...(answer===factored?[]:[`=${factored}`])]);
      }),
      stage('monic-quadratic', '합과 곱이 맞는 두 수를 찾아 x²의 계수가 1인 식 인수분해하기', 2, i => {
        const a=i%6+6,b=Math.floor(i/6)+2,signs=i<12?1:-1;
        return factorQuadratic(1,a,1,signs*b);
      }),
      stage('nonmonic-quadratic', 'x²의 계수가 1이 아닌 이차식을 인수분해하기', 3, i => {
        const a=i%6+2,b=Math.floor(i/6)+2;
        return factorQuadratic(a,a+1,b,-1);
      }),
      stage('repeated-subexpression', '반복되는 부분을 한 문자로 놓아 인수분해하기', 3, i => {
        const {a,b}=seed(i), v=linear(1,a,'x^{2}'), q=`${square(v)}+${b+1}${par(v)}+${b}`;
        const factorization='(U+1)(U+'+b+')', answer=par(linear(1,a+1,'x^{2}'))+par(linear(1,a+b,'x^{2}'));
        return work(q,answer,[`U=${v}`,`${q}=U^{2}+${b+1}U+${b}`,
          `U^{2}+${b+1}U+${b}=${factorization}`,
          `${factorization}=${par(v+'+1')}${par(v+'+'+b)}`,`=${answer}`]);
      }),
      stage('group-four-terms', '네 항을 둘씩 묶어 공통인수로 인수분해하기', 3, i => {
        const {a,b,s}=seed(i), q=polynomial([1,'x^{3}'],[s*a,'x^{2}'],[b,'x'],[s*a*b,'']);
        const f=factor(1,s*a), suffix=par(linear(1,b,'x^{2}')), answer=f+suffix;
        return work(q,answer,[`${q}=${par(polynomial([1,'x^{3}'],[s*a,'x^{2}']))}+${par(linear(b,s*a*b))}`,
          `=x^{2}${f}+${b}${f}`,`=${answer}`]);
      }),
      stage('square-coefficient', '완전제곱식이 되게 하는 상수 k 구하기', 2, i => {
        const a=i%12+2,s=i<12?1:-1, q=`${quadratic(1,2*s*a,0)}+k`, answer=`k=${a*a}`;
        return work(q,answer,[`${2*s*a}=2\\times${signed(s*a)}`,
          `${square(linear(1,s*a))}=${quadratic(1,2*s*a,a*a)}`,answer],s>0?'양의 일차항':'음의 일차항');
      }),
      stage('evaluate-by-factoring', '인수분해를 이용하여 주어진 수 또는 식의 값 계산하기', 3, i => {
        const {a,b,s}=seed(i), x=10+a, y=10*x+(b-2), first=x+y, second=x-y;
        const answer=String(x*x-y*y);
        if(s<0) {
          const concrete=`${x}^{2}-${y}^{2}`;
          return work(concrete,answer,[`${concrete}=${par(x+'+'+y)}${par(x+'-'+y)}`,
            `=${first}\\times${signed(second)}`,`=${answer}`],'두 제곱수의 차');
        }
        return work([`x=${x},\\quad y=${y}`,'x^{2}-y^{2}='],answer,[
          'x^{2}-y^{2}=(x+y)(x-y)',`=${par(x+'+'+y)}${par(x+'-'+y)}`,
          `=${first}\\times${signed(second)}`,`=${answer}`
        ],'인수분해 후 대입');
      })
    ]
  }
];
