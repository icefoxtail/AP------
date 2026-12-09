'use strict';

const { stage, work, note, fraction, reduced, signed, sign, linear, line, pair, par, cases } = require('./middle-drill-format.cjs');

const seed = i => ({ a: (i%2 ? -1 : 1)*(2+i%6), b: Math.floor(i/6)-2, x: i%6-3 });
const offset = b => b ? sign(b) : '';
function evalAt(a,b,x) { return `${a}\\times${signed(x)}${offset(b)}`; }

module.exports = [
  {
    unitId: 'm2-drill-function-values', title: '중2-1 · 5. 일차함수 ⑴', grade: 'M2',
    stages: [
      stage('evaluate', '일차함수에 x를 대입하여 함숫값 구하기', 1, i => {
        const {a,b,x}=seed(i), value=a*x+b;
        return work([`f(x)=${linear(a,b)}`,`f(${x})=`],`f(${x})=${value}`,[
          `f(${x})=${evalAt(a,b,x)}`,`=${value}`
        ],x<0?'음수 대입':'0 또는 양수 대입');
      }, { id: 'm2-linear-functions-evaluate', accepts: q => q.practiceLevel <= 2 }),
      stage('input', '주어진 함숫값이 나오는 입력 t 구하기', 2, i => {
        const {a,b,x}=seed(i), value=a*x+b;
        return work([`f(x)=${linear(a,b)}`,`f(t)=${value},\\quad t=`],`t=${x}`,[
          `${linear(a,b,'t')}=${value}`,`${linear(a,0,'t')}=${value-b}`,
          `t=${reduced(value-b,a)}`
        ]);
      }),
      stage('difference', '두 함숫값의 차 구하기', 2, i => {
        const {a,b,x}=seed(i), y=x+2+i%3, first=a*x+b, second=a*y+b, diff=first-second;
        const prompt=`f(${x})-f(${y})`;
        return work([`f(x)=${linear(a,b)}`,`${prompt}=`],String(diff),[
          `f(${x})=${evalAt(a,b,x)}`,`=${first}`,
          `f(${y})=${evalAt(a,b,y)}`,`=${second}`,
          `${prompt}=${first}-${signed(second)}`,`=${diff}`
        ]);
      }),
      stage('slope', '두 점의 좌표에서 y의 변화량을 x의 변화량으로 나누어 기울기 구하기', 2, i => {
        const {a,b,x}=seed(i), x2=x+(i%2?3:2), y=b-a, y2=y+a;
        const answer=reduced(y2-y,x2-x);
        return work(`A${pair(x,y)},\\quad B${pair(x2,y2)}`,answer,[
          note('한 점에서 다른 점으로 갈 때 x와 y의 변화량을 같은 순서로 뺍니다.'),
          `\\Delta x=${x2}-${signed(x)}`,`=${x2-x}`,
          `\\Delta y=${y2}-${signed(y)}`,`=${y2-y}`,
          `\\dfrac{\\Delta y}{\\Delta x}=${fraction(y2-y,x2-x)}`,
          ...(answer===fraction(y2-y,x2-x)?[]:[`=${answer}`])
        ],i%2?'분수 기울기':'정수 또는 분수 기울기');
      })
    ]
  },
  {
    unitId: 'm2-drill-function-formulas', title: '중2-1 · 6. 일차함수 ⑵', grade: 'M2',
    stages: [
      stage('slope-intercept', '기울기와 f(0)으로 일차함수의 식 구하기', 1, i => {
        const {a,b,x}=seed(i), c=b+x, answer=`f(x)=${linear(a,c)}`;
        return work([`f(x)=ax+b`,`a=${a},\\quad f(0)=${c}`],answer,[
          `f(0)=${a}\\times0+b`,`f(0)=b`,`b=${c}`,answer
        ]);
      }),
      stage('slope-point', '기울기와 한 점의 좌표를 대입하여 일차함수의 식 구하기', 2, i => {
        const {a,b,x}=seed(i), t=x<0?x:x+1, y=a*t+b, answer=`f(x)=${linear(a,b)}`;
        return work([`f(x)=ax+b`,`a=${a},\\quad f(${t})=${y}`],answer,[
          `${y}=${a}\\times${signed(t)}+b`,`${y}=${a*t}+b`,`b=${y}-${signed(a*t)}`,`b=${b}`,answer
        ]);
      }),
      stage('two-points', '두 점의 좌표로 기울기부터 구해 일차함수의 식 세우기', 3, i => {
        const {a,b,x}=seed(i), x2=x+2, y=a*x+b, y2=a*x2+b, answer=`f(x)=${linear(a,b)}`;
        return work([`f(x)=ax+b`,`A${pair(x,y)},\\quad B${pair(x2,y2)}`],answer,[
          `a=\\dfrac{${y2}-${signed(y)}}{${x2}-${signed(x)}}`,
          `a=${fraction(y2-y,x2-x)}`,`a=${a}`,
          `${y}=${a}\\times${signed(x)}+b`,
          `b=${y}-${signed(a*x)}`,`b=${b}`,answer
        ]);
      }, { id: 'm2-linear-functions-two-points', advancedLevels:[4,5] })
    ]
  },
  {
    unitId: 'm2-drill-function-equations', title: '중2-1 · 7. 일차함수와 일차방정식', grade: 'M2',
    stages: [
      stage('isolate-y', '일차방정식을 y를 x로 나타내는 식으로 바꾸기', 2, i => {
        const {a,b}=seed(i), d=i%3+2, c=b*d+a;
        const xCoefficient=reduced(-a,d), constant=reduced(c,d);
        const right=xCoefficient==='1'?'x':xCoefficient==='-1'?'-x':xCoefficient+'x';
        const answer=`y=${right}${c>0?'+'+constant:c<0?constant:''}`;
        return work(`${line(a,d,0)}=${c}`,answer,[
          `${d}y=${linear(-a,c)}`,
          `y=\\dfrac{${linear(-a,c)}}{${d}}`,
          answer
        ]);
      }),
      stage('equal-values', '두 일차함수의 값이 같아지는 x 구하기', 2, i => {
        const {a,b,x}=seed(i), p=a+(a>0?2:-2), q=(a-p)*x+b, answer=`x=${x}`;
        return work([`f(x)=${linear(a,b)}`, `g(x)=${linear(p,q)}`,'f(x)=g(x),\\quad x='],answer,[
          `${linear(a,b)}=${linear(p,q)}`,`${linear(a-p,0)}=${q-b}`,
          `x=${fraction(q-b,a-p)}`,answer
        ]);
      })
    ]
  }
];
