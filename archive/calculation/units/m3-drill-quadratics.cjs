'use strict';

const { stage, work, note, fraction, reduced, gcd, signed, sign, par, root, square, coefficient, linear, quadratic, polynomial, pair, cases } = require('./middle-drill-format.cjs');
const seed = i => ({a:2+i%6,b:2+Math.floor(i/6),s:i%2?-1:1});
const shift = n => linear(1,n);
const namedRoot = n => `x=${n}`;
function rootPair(a,b) {
  return a===b ? `x=${a}\\;\\text{(중근)}` : `x=${Math.min(a,b)},\\quad x=${Math.max(a,b)}`;
}
function radicalParts(value) {
  for (let out=Math.floor(Math.sqrt(value));out>1;out--) {
    if (value%(out*out)===0) return [out,value/(out*out)];
  }
  return [1,value];
}
function simplifyRoots(center, rad, den=1) {
  const [k,r]=radicalParts(rad);
  if (r===1) {
    return `x=${reduced(center-k,den)},\\quad x=${reduced(center+k,den)}`;
  }
  const g=gcd(gcd(center,k),den), c=center/g, d=den/g, out=k/g;
  const signs=`${c||''}\\pm${out===1?'':out}${root(r)}`;
  return 'x='+(d===1?signs:`\\dfrac{${signs}}{${d}}`);
}
function valueForm(a,h,q) {
  return (a===1?'':a===-1?'-':String(a))+square(shift(-h))+(q?sign(q):'');
}

module.exports = [
  {
    unitId: 'm3-drill-equations', title: '중3-1 · 5. 이차방정식', grade: 'M3',
    stages: [
      stage('standard-form', '모든 항을 한쪽으로 옮겨 ax²+bx+c=0 꼴로 정리하기', 1, i => {
        const {a,b,s}=seed(i), k=s*(b+1), left=quadratic(a,k,b), right=quadratic(1,-b,-a);
        const q=`${left}=${right}`, ans=`${quadratic(a-1,k+b,a+b)}=0`;
        return work(q,ans,[`${left}-${par(right)}=0`,
          `${left}-x^{2}+${b}x+${a}=0`,ans],s>0?'양의 일차항':'음의 일차항');
      }),
      stage('check-root', '주어진 수를 대입하여 이차방정식의 해인지 확인하기', 1, i => {
        const {a,b,s}=seed(i), t=s*(b-1), valid=i%3!==0, c=-(t*t+a*t)+(valid?0:1);
        const q=quadratic(1,a,c);
        return work([`${q}=0`,namedRoot(t)],valid?'\\text{해이다}':'\\text{해가 아니다}',[
          `${q}\\Big|_{x=${t}}=${signed(t)}^{2}+${a}\\times${signed(t)}${c?sign(c):''}`,
          `=${t*t+a*t+c}`,
          note(valid?'값이 0이므로 주어진 수는 해입니다.':'값이 0과 다르므로 주어진 수는 해가 아닙니다.')
        ],valid?'식 성립':'식 불성립');
      }),
      stage('zero-product', '곱이 0이면 적어도 한 인수가 0임을 이용해 근 구하기', 1, i => {
        const {a,b,s}=seed(i), repeated=i%6===0;
        const first=s*(a+4+(repeated?b-2:0)), second=repeated?first:i<12?-b:b;
        const q=`${par(shift(-first))}${par(shift(-second))}=0`, ans=rootPair(first,second);
        return work(q,ans,[
          note('곱이 0이므로 두 인수 중 적어도 하나는 0입니다.'),
          repeated ? `${shift(-first)}=0` : `${shift(-first)}=0\\quad\\text{또는}\\quad ${shift(-second)}=0`,ans
        ],first===second?'같은 근':'서로 다른 근');
      }),
      stage('factor-to-solve', '이차식을 인수분해한 뒤 각 인수를 0으로 놓아 풀기', 2, i => {
        const {a,b,s}=seed(i), k=i<12?-b:b, p=s*(a+4);
        const left=quadratic(1,-(k+p),k*p), ans=rootPair(k,p);
        return work(`${left}=0`,ans,[
          `${-k}${sign(-p)}=${-k-p}`,
          `${signed(-k)}\\times${signed(-p)}=${k*p}`,
          `${par(shift(-k))}${par(shift(-p))}=0`,
          `${shift(-k)}=0\\quad\\text{또는}\\quad ${shift(-p)}=0`,ans
        ],k===p?'중근':'서로 다른 근');
      }, { id: 'm3-quadratic-solving-factor', accepts: q => q.practiceLevel===1 && !q.content.includes('(') }),
      stage('square-root', '제곱근을 이용하여 이차방정식 풀기', 2, i => {
        const {a,b,s}=seed(i), h=s*(b-1), squareValue=i<12?a*a:a+1;
        const expression=shift(-h), q=`${square(expression)}=${squareValue}`, answer=simplifyRoots(h,squareValue);
        const [n,d]=radicalParts(squareValue);
        return work(q,answer,[
          note('제곱해서 오른쪽 값이 되는 양수와 음수를 각각 구합니다.'),
          `${expression}=\\pm${root(squareValue)}`,
          ...(d===1?[`${expression}=\\pm${n}`]:[]),answer],d===1?'정수 해':'무리수 해');
      }),
      stage('complete-square', '완전제곱식을 만들어 이차방정식 풀기', 3, i => {
        const {a,b,s}=seed(i), h=s*(a-1), leading=i%3+1, r=b+3, rhs=r-h*h;
        const equation=`${quadratic(leading,2*leading*h,-leading*rhs)}=0`;
        const expression=shift(h), answer=simplifyRoots(-h,r);
        return work(equation,answer,[
          `${quadratic(leading,2*leading*h,0)}=${leading*rhs}`,
          ...(leading===1?[]:[`${quadratic(1,2*h,0)}=${rhs}`]),
          `${quadratic(1,2*h,0)}+${h*h}=${rhs}+${h*h}`,
          `${square(expression)}=${r}`,
          `${expression}=\\pm${root(r)}`,answer
        ],leading===1?'바로 제곱 만들기':'먼저 이차항 계수로 나누기');
      }),
      stage('quadratic-formula', 'a, b, c를 확인하여 근의 공식으로 이차방정식 풀기', 3, i => {
        const {a,b,s}=seed(i), c=-(i%3+1), mid=s*(2*b-3), discriminant=mid*mid-4*a*c;
        const prompt=`${quadratic(a,mid,c)}=0`, answer=simplifyRoots(-mid,discriminant,2*a);
        return work(prompt,answer,[
          `a=${a},\\quad b=${mid},\\quad c=${c}`,
          `b^{2}-4ac=${signed(mid)}^{2}-4\\times${a}\\times${signed(c)}`,
          `=${discriminant}`,
          `x=\\dfrac{-b\\pm\\sqrt{b^{2}-4ac}}{2a}`,
          `=\\dfrac{${-mid}\\pm${root(discriminant)}}{${2*a}}`,answer
        ],s>0?'양의 일차항':'음의 일차항');
      }, { id: 'm3-quadratic-solving-formula', accepts: q => q.practiceLevel<=2 }),
      stage('real-root-count', '완전제곱식을 만들어 서로 다른 근의 개수 구하기', 2, i => {
        const {a,b,s}=seed(i), delta=i%3-1, h=s*b, c=a*h*h-delta;
        const prompt=`${quadratic(a,2*a*h,c)}=0`, count=delta>0?2:delta===0?1:0;
        const ans=`${count}\\text{개}`, squared=square(shift(h));
        return work(prompt,ans,[
          `${quadratic(a,2*a*h,0)}=${-c}`,
          `${quadratic(a,2*a*h,0)}+${a*h*h}=${-c}+${a*h*h}`,
          `${a}${squared}=${delta}`,
          `${squared}=${reduced(delta,a)}`,
          note(count===2?'제곱해서 양수가 되는 값은 부호가 서로 다른 두 개이므로 근은 두 개입니다.':
            count===1?'제곱해서 0이 되는 값은 0뿐이므로 서로 다른 근은 한 개입니다.':
              '실수의 제곱은 음수가 될 수 없으므로 근이 없습니다.'),ans
        ],`근 ${count}개`);
      }),
      stage('double-root-coefficient', '중근을 갖도록 상수 k 구하기', 3, i => {
        const {a,b,s}=seed(i), mid=2*s*a*b,k=a*b*b;
        return work(`${quadratic(a,mid,0)}+k=0`,`k=${k}`,[
          note('서로 같은 두 근을 가지려면 근의 공식에서 근호 안이 0이어야 합니다.'),
          `${signed(mid)}^{2}-4\\times${a}\\times k=0`,
          `${4*a}k=${mid*mid}`,`k=${k}`
        ],s>0?'양의 일차항':'음의 일차항');
      }),
      stage('equation-from-roots', '주어진 두 근을 가지며 x²의 계수가 1인 이차방정식 만들기', 2, i => {
        const {a,b,s}=seed(i), p=s*a,q=(i<12?1:-1)*(b+5), ans=`${quadratic(1,-p-q,p*q)}=0`;
        return work(`x=${p},\\quad x=${q}`,ans,[
          `${shift(-p)}=0\\quad\\text{또는}\\quad ${shift(-q)}=0`,
          `${par(shift(-p))}${par(shift(-q))}=0`,
          `x^{2}-${par(`${p}${sign(q)}`)}x+${signed(p)}\\times${signed(q)}=0`,ans
        ],p*q<0?'서로 다른 부호':'같은 부호');
      })
    ]
  },
  {
    unitId: 'm3-drill-quadratic-values', title: '중3-1 · 6. 이차함수', grade: 'M3',
    stages: [
      stage('expanded', '전개형 이차함수에 x를 대입하여 함숫값 구하기', 2, i => {
        const {a,b,s}=seed(i), t=s*(a-1), c=s*b, k=b+1, answer=a*t*t+c*t+k;
        return work([`f(x)=${quadratic(a,c,k)}`,`f(${t})=`],String(answer),[
          `f(${t})=${a}\\times${signed(t)}^{2}+${signed(c)}\\times${signed(t)}+${k}`,
          `=${a}\\times${t*t}+${signed(c)}\\times${signed(t)}+${k}`,
          `=${a*t*t}${sign(c*t)}+${k}`,`=${answer}`
        ],t<0?'음수 대입':'양수 대입');
      }, { id: 'm3-quadratic-functions-value', accepts: q => q.practiceLevel===3 }),
      stage('vertex', '괄호 제곱 꼴의 이차함수에 x를 대입하여 함숫값 구하기', 2, i => {
        const {a,b,s}=seed(i), t=s*(a-1), h=b-1, q=b+3, c=s*(a-1), value=c*(t-h)**2+q;
        return work([`f(x)=${valueForm(c,h,q)}`,`f(${t})=`],String(value),[
          `f(${t})=${signed(c)}\\times${square(`${t}-${h}`)}+${q}`,
          `=${signed(c)}\\times${signed(t-h)}^{2}+${q}`,
          `=${signed(c)}\\times${(t-h)**2}+${q}`,
          `=${c*(t-h)**2}+${q}`,`=${value}`
        ],c<0?'음의 계수':'양의 계수');
      }, { id: 'm3-quadratic-functions-value', accepts: q => q.practiceLevel===5 && q.family.includes('표준형') })
    ]
  },
  {
    unitId: 'm3-drill-quadratic-formulas', title: '중3-1 · 7. 이차함수의 활용', grade: 'M3',
    stages: [
      stage('complete-square-form', '전개형을 y=a(x-p)²+q 꼴로 바꾸기', 3, i => {
        const {a,b,s}=seed(i), p=s*(a-1), q=b-3, n=i%3+1, c=n*p*p+q;
        const given=`y=${quadratic(n,-2*n*p,c)}`, ans=`y=${valueForm(n,p,q)}`;
        const constant=c?sign(c):'', adjusted=`${quadratic(1,-2*p,p*p)}-${p*p}`;
        return work(given,ans,[
          ...(n===1?[`y=${adjusted}${constant}`]:[
            `y=${n}${par(quadratic(1,-2*p,0))}${constant}`,
            `=${n}${par(adjusted)}${constant}`
          ]),
          `=${coefficient(n,square(shift(-p)))}-${n*p*p}${constant}`,
          ans
        ],p<0?'괄호 안에서 더하기':'괄호 안에서 빼기');
      }, { id: 'm3-quadratic-functions-standard-form', accepts: q => q.practiceLevel<=2, advancedLevels:[4,5] }),
      stage('one-point-coefficient', 'p, q와 한 점을 대입하여 이차항의 계수 a 구하기', 2, i => {
        const {a,b,s}=seed(i), p=s*(b-1), q=b+1, t=p+a-1,k=s*(i%3+1), y=k*(t-p)**2+q;
        return work(['y=a(x-p)^{2}+q',`p=${p},\\quad q=${q}`,`(x,y)=${pair(t,y)}`],`a=${k}`,[
          `${y}=a${square(`${t}-${signed(p)}`)}+${q}`,
          `${y}=${(t-p)**2}a+${q}`,
          `${(t-p)**2}a=${y-q}`,`a=${k}`
        ]);
      }),
      stage('three-points', '세 점을 대입하여 이차함수의 계수 a, b, c 구하기', 3, i => {
        const {a,b,s}=seed(i), n=s*(a-1), k=b+1,c=s*(b-2), v1=n-k+c,v2=n+k+c;
        const answer=`a=${n},\\quad b=${k},\\quad c=${c}`;
        return work(['y=ax^{2}+bx+c',`${pair(-1,v1)},\\quad ${pair(0,c)},\\quad ${pair(1,v2)}`],answer,[
          `${c}=a\\times0^{2}+b\\times0+c`,`c=${c}`,
          `${v1}=a${square(-1)}+b${par(-1)}${sign(c)}`,
          `${v2}=a\\times1^{2}+b\\times1${sign(c)}`,
          cases(`a-b=${v1-c}`,`a+b=${v2-c}`),
          `2a=${v1+v2-2*c}`,`a=${n}`,
          `b=${v2-c}-${signed(n)}`,answer
        ],n<0?'음의 이차항 계수':'양의 이차항 계수');
      })
    ]
  }
];
