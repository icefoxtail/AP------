window.examTitle = "26_금당고_2학기_중간_고2_미적분I_유사3";
window.examDisplayTitle = "";

window.questionBank = [
  {
    "id": 1,
    "score": 3,
    "questionType": "객관식",
    "content": "$\\displaystyle\\lim_{x\\to\\infty}\\frac{(ax+1)(2x-3)}{4x^2+x-5}=3$일 때, 상수 $a$의 값은? [3점]",
    "choices": [
      "2",
      "3",
      "4",
      "6",
      "8"
    ],
    "answer": "④",
    "solution": "$x\\to\\infty$일 때 분자와 분모의 최고차항을 비교한다.\n분자를 전개하면 $(ax+1)(2x-3)=2ax^2+(2-3a)x-3$이므로 분모와 분자를 $x^2$으로 나누어 극한값을 구한다.\n$\\displaystyle\\lim_{x\\to\\infty}\\dfrac{(ax+1)(2x-3)}{4x^2+x-5}$\n$=\\lim_{x\\to\\infty}\\dfrac{2a+\\dfrac{2-3a}{x}-\\dfrac{3}{x^2}}{4+\\dfrac{1}{x}-\\dfrac{5}{x^2}}$\n$=\\dfrac{2a}{4}$\n$=\\dfrac{a}{2}$\n\n극한값이 $3$이므로\n$\\dfrac{a}{2}=3$\n$a=6$\n\n따라서 정답은 ④이다.",
    "variantNote": "극한값을 구하는 문제 → 극한값을 주고 미정계수를 구하는 문제"
  },
  {
    "id": 2,
    "score": 3,
    "questionType": "객관식",
    "content": "$\\displaystyle\\lim_{x\\to1}\\frac{x^2-1}{\\sqrt{x+3}-2}$의 값은? [3점]",
    "choices": [
      "1",
      "2",
      "4",
      "6",
      "8"
    ],
    "answer": "⑤",
    "solution": "$x\\to1$일 때 분자와 분모가 모두 $0$으로 가므로 분자를 인수분해하고 분모를 유리화한다.\n$\\displaystyle\\dfrac{x^2-1}{\\sqrt{x+3}-2}$\n$=\\dfrac{(x-1)(x+1)(\\sqrt{x+3}+2)}{(\\sqrt{x+3}-2)(\\sqrt{x+3}+2)}$\n$=\\dfrac{(x-1)(x+1)(\\sqrt{x+3}+2)}{x-1}$\n$=(x+1)(\\sqrt{x+3}+2)$\n\n따라서 구하는 극한값은\n$\\displaystyle\\lim_{x\\to1}(x+1)(\\sqrt{x+3}+2)$\n$=(1+1)(\\sqrt{4}+2)$\n$=2\\times4$\n$=8$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "분자를 유리화하는 문제 → 분자의 이차식을 인수분해하고 분모를 유리화하는 문제",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q02-solution.svg",
    "solutionImageCaption": "값이 비어 있는 점의 높이에 그래프가 가까워진다."
  },
  {
    "id": 3,
    "score": 3,
    "questionType": "객관식",
    "content": "함수 $f(x)=\\dfrac{x+1}{x^2-4}$가 연속인 모든 실수 $x$의 집합은? [3점]",
    "choices": [
      "$(-\\infty,-2)\\cup(2,\\infty)$",
      "$(-2,2)$",
      "$(-\\infty,-2)\\cup(-2,2)\\cup(2,\\infty)$",
      "$(-\\infty,-1)\\cup(-1,\\infty)$",
      "$(-\\infty,\\infty)$"
    ],
    "answer": "③",
    "solution": "유리함수는 분모가 $0$이 되는 값을 제외한 모든 실수에서 연속이다.\n분모가 $0$이 되는 $x$의 값을 구하면\n$x^2-4=0$\n$(x+2)(x-2)=0$\n$x=-2$ 또는 $x=2$\n\n따라서 함수 $f(x)$는 $x=-2$와 $x=2$를 제외한 모든 실수에서 연속이므로 구하는 구간은\n$(-\\infty,-2)\\cup(-2,2)\\cup(2,\\infty)$\n\n따라서 정답은 ③이다.",
    "variantNote": "일차식 분모의 정의역을 묻는 문제 → 이차식 분모의 연속인 구간을 묻는 문제",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q03-solution.svg",
    "solutionImageCaption": "분모가 0인 두 점만 빠지는 연속 구간"
  },
  {
    "id": 4,
    "score": 3.2,
    "questionType": "객관식",
    "content": "닫힌구간 $[2,4]$에서 함수 $f(x)=\\dfrac{a}{x-1}$ ($a>0$)의 최댓값과 최솟값의 차가 $4$일 때, 상수 $a$의 값은? [3.2점]",
    "choices": [
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "answer": "②",
    "solution": "닫힌구간 $[2,4]$에서 $x-1>0$이고 $a>0$이므로, $x$의 값이 커질수록 분모 $x-1$이 커져 $f(x)$의 값은 작아진다.\n따라서 최댓값은 $x=2$에서\n$f(2)=\\dfrac{a}{2-1}=a$\n\n최솟값은 $x=4$에서\n$f(4)=\\dfrac{a}{4-1}=\\dfrac{a}{3}$\n\n최댓값과 최솟값의 차가 $4$이므로\n$a-\\dfrac{a}{3}=4$\n$\\dfrac{2}{3}a=4$\n$a=6$\n\n따라서 정답은 ②이다.",
    "variantNote": "최댓값과 최솟값의 합을 구하는 문제 → 최댓값과 최솟값의 차를 주고 계수를 구하는 문제",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q04-solution.svg",
    "solutionImageCaption": "닫힌 구간에서 감소하는 함수의 양 끝값"
  },
  {
    "id": 5,
    "score": 3.3,
    "questionType": "객관식",
    "content": "두 함수 $f(x)=x^2-1$, $g(x)=x^2-2x+3$에 대하여 다음 중 실수 전체의 집합에서 연속인 함수는? [3.3점]",
    "choices": [
      "$\\dfrac{g(x)}{f(x)}$",
      "$\\dfrac{1}{f(x)+1}$",
      "$\\dfrac{f(x)}{g(x)}$",
      "$\\dfrac{f(x)}{g(x)-2}$",
      "$\\dfrac{1}{f(x)-g(x)}$"
    ],
    "answer": "③",
    "solution": "다항함수 $f(x)$와 $g(x)$는 실수 전체의 집합에서 연속이므로, 몫으로 정의된 함수는 분모가 $0$이 되지 않을 때 실수 전체의 집합에서 연속이다.\n각 보기의 분모가 $0$이 되는 실수 $x$가 있는지 확인한다.\n\n① $f(x)=x^2-1=0$에서 $x=\\pm1$일 때 정의되지 않는다.\n② $f(x)+1=x^2=0$에서 $x=0$일 때 정의되지 않는다.\n③ $g(x)=x^2-2x+3=(x-1)^2+2\\ge2>0$이므로 모든 실수 $x$에 대하여 $g(x)\\ne0$이다. 따라서 실수 전체의 집합에서 연속이다.\n④ $g(x)-2=x^2-2x+1=(x-1)^2=0$에서 $x=1$일 때 정의되지 않는다.\n⑤ $f(x)-g(x)=2x-4=0$에서 $x=2$일 때 정의되지 않는다.\n\n따라서 실수 전체의 집합에서 연속인 함수는 ③이므로 정답은 ③이다.",
    "variantNote": "연속이 아닌 함수 하나를 고르는 문제 → 모두 분수 꼴인 보기 중에서 연속인 함수 하나를 고르는 문제",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q05-solution.svg",
    "solutionImageCaption": "g는 x축과 만나지 않지만 g에서 2를 빼면 한 점에서 만난다."
  },
  {
    "id": 6,
    "score": 3.5,
    "questionType": "객관식",
    "content": "함수 $f(x)=2x^3-5x$에 대하여 $f'(a)=1$을 만족시키는 양수 $a$의 값은? [3.5점]",
    "choices": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "①",
    "solution": "함수 $f(x)=2x^3-5x$의 도함수를 구하면\n$f'(x)=6x^2-5$\n\n$f'(a)=1$이므로\n$6a^2-5=1$\n$6a^2=6$\n$a^2=1$\n\n$a>0$이므로\n$a=1$\n\n따라서 정답은 ①이다.",
    "variantNote": "미분계수를 구하는 문제 → 미분계수의 값을 주고 점을 구하는 문제",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q06-solution.svg",
    "solutionImageCaption": "도함수와 높이 1의 두 교점 중 오른쪽만 고른다."
  },
  {
    "id": 7,
    "score": 4,
    "questionType": "객관식",
    "content": "함수 $f(x)=x^2+2x$에 대하여 $x$의 값이 $-1$에서 $a$까지 변할 때의 평균변화율이 $5$일 때, 상수 $a$의 값은? (단, $a>-1$) [4점]",
    "choices": [
      "2",
      "3",
      "4",
      "5",
      "6"
    ],
    "answer": "③",
    "solution": "$x$의 값이 $-1$에서 $a$까지 변할 때의 평균변화율은\n$\\dfrac{f(a)-f(-1)}{a-(-1)}$\n$=\\dfrac{(a^2+2a)-(1-2)}{a+1}$\n$=\\dfrac{a^2+2a+1}{a+1}$\n$=\\dfrac{(a+1)^2}{a+1}$\n$=a+1$\n\n평균변화율이 $5$이므로\n$a+1=5$\n$a=4$\n\n따라서 정답은 ③이다.",
    "variantNote": "평균변화율을 구하는 문제 → 평균변화율을 주고 구간의 끝값을 구하는 문제",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q07-solution.svg",
    "solutionImageCaption": "두 점을 잇는 할선의 기울기가 평균변화율이다."
  },
  {
    "id": 8,
    "score": 4,
    "questionType": "객관식",
    "content": "미분가능한 함수 $f(x)$에 대하여 $\\displaystyle\\lim_{h\\to0}\\frac{f(a+2h)-f(a-3h)}{h}=10$일 때, $f'(a)$의 값은? [4점]",
    "choices": [
      "1",
      "2",
      "4",
      "5",
      "10"
    ],
    "answer": "②",
    "solution": "분자에 $-f(a)+f(a)$를 더하여 미분계수의 정의 꼴로 변형한다.\n$\\displaystyle\\dfrac{f(a+2h)-f(a-3h)}{h}$\n$=\\dfrac{f(a+2h)-f(a)}{h}-\\dfrac{f(a-3h)-f(a)}{h}$\n$=2\\cdot\\dfrac{f(a+2h)-f(a)}{2h}+3\\cdot\\dfrac{f(a-3h)-f(a)}{-3h}$\n\n$h\\to0$일 때 $2h\\to0$, $-3h\\to0$이므로\n$\\displaystyle\\lim_{h\\to0}\\dfrac{f(a+2h)-f(a-3h)}{h}$\n$=2f'(a)+3f'(a)$\n$=5f'(a)$\n\n극한값이 $10$이므로\n$5f'(a)=10$\n$f'(a)=2$\n\n따라서 정답은 ②이다.",
    "variantNote": "미분계수를 주고 극한값을 구하는 문제 → 두 항을 결합한 극한값을 주고 미분계수를 구하는 문제",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q08-solution.svg",
    "solutionImageCaption": "u=(x−a)/h에서 가운데 a와 양쪽 입력의 위치"
  },
  {
    "id": 9,
    "score": 4,
    "questionType": "객관식",
    "content": "다항함수 $f(x)$에 대하여 $f'(2)=3$일 때, $\\displaystyle\\lim_{x\\to2}\\frac{x^2-4}{f(x)-f(2)}$의 값은? [4점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "1",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$"
    ],
    "answer": "④",
    "solution": "분자를 인수분해하여 미분계수의 정의 꼴을 만든다.\n$\\displaystyle\\dfrac{x^2-4}{f(x)-f(2)}$\n$=\\dfrac{(x-2)(x+2)}{f(x)-f(2)}$\n$=\\dfrac{x+2}{\\dfrac{f(x)-f(2)}{x-2}}$\n\n$x\\to2$일 때 분자는 $4$로 수렴하고 분모는 $f'(2)=3$으로 수렴하므로\n$\\displaystyle\\lim_{x\\to2}\\dfrac{x^2-4}{f(x)-f(2)}=\\dfrac{4}{3}$\n\n따라서 정답은 ④이다.",
    "variantNote": "분모가 인수분해되는 극한 → 분자·분모의 위치를 바꾼 극한"
  },
  {
    "id": 10,
    "score": 4,
    "questionType": "객관식",
    "content": "실수 전체의 집합에서 연속인 함수 $f(x)$가 모든 실수 $x$에 대하여 $(x+1)f(x)=x^2+ax-4$를 만족시킬 때, $a+f(-1)$의 값은? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "-10",
      "-8",
      "-6",
      "-4",
      "-2"
    ],
    "answer": "②",
    "solution": "주어진 등식의 양변에 $x=-1$을 대입하면 좌변은 $0$이므로\n$(-1)^2+a(-1)-4=0$\n$-a-3=0$\n$a=-3$\n\n$a=-3$을 대입하면\n$x^2-3x-4=(x+1)(x-4)$\n\n따라서 $x\\ne-1$일 때\n$f(x)=x-4$\n\n함수 $f(x)$가 $x=-1$에서 연속이므로\n$f(-1)=\\lim_{x\\to-1}f(x)$\n$=\\lim_{x\\to-1}(x-4)$\n$=-5$\n\n그러므로\n$a+f(-1)=-3+(-5)=-8$\n\n따라서 정답은 ②이다.",
    "variantNote": "함숫값을 주고 두 미정계수의 합을 구하는 문제 → 상수항이 주어진 식에서 연속성을 이용해 미정계수와 함숫값의 합을 구하는 문제",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q10-solution.svg",
    "solutionImageCaption": "연속이므로 빈 점으로 남기지 않고 같은 높이를 채운다."
  },
  {
    "id": 11,
    "score": 4,
    "questionType": "객관식",
    "content": "함수 $f(x)=\\begin{cases}x^2+ax&(x\\ge1)\\\\bx+3&(-2<x<1)\\\\-x^2+c&(x\\le-2)\\end{cases}$가 실수 전체의 집합에서 연속이고 $f(2)=6$일 때, $a+b+c$의 값은? (단, $a,b,c$는 상수이다.) [4점]",
    "choices": [
      "3",
      "5",
      "7",
      "9",
      "11"
    ],
    "answer": "④",
    "solution": "$f(2)=6$이고 $2\\ge1$이므로\n$2^2+2a=6$\n$2a=2$\n$a=1$\n\n함수 $f(x)$가 $x=1$에서 연속이므로\n$\\lim_{x\\to1+}f(x)=\\lim_{x\\to1-}f(x)$\n$1^2+a=b+3$\n$a=1$을 대입하면\n$2=b+3$\n$b=-1$\n\n또 함수 $f(x)$가 $x=-2$에서 연속이므로\n$\\lim_{x\\to-2+}f(x)=\\lim_{x\\to-2-}f(x)$\n$-2b+3=-(-2)^2+c$\n$b=-1$을 대입하면\n$2+3=-4+c$\n$c=9$\n\n따라서\n$a+b+c=1+(-1)+9=9$\n\n따라서 정답은 ④이다.",
    "variantNote": "f(0)의 값을 주고 f(3)+f(-2)를 구하는 문제 → f(2)의 값을 주고 세 미정계수의 합을 구하는 문제",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q11-solution.svg",
    "solutionImageCaption": "세 식이 두 경계에서 같은 높이로 이어진다."
  },
  {
    "id": 12,
    "score": 4,
    "questionType": "객관식",
    "content": "함수 $f(x)$가 모든 실수 $x$에 대하여 $4x-3\\le f(x)\\le x^2+1$을 만족시킬 때, $\\displaystyle\\lim_{x\\to2}\\frac{\\{f(x)\\}^2-x^2}{x+1}$의 값은? [4점]",
    "choices": [
      "3",
      "5",
      "7",
      "9",
      "11"
    ],
    "answer": "③",
    "solution": "주어진 부등식에서 $x\\to2$일 때 양쪽 식의 극한값을 구한다.\n$\\lim_{x\\to2}(4x-3)=4\\times2-3=5$\n$\\lim_{x\\to2}(x^2+1)=2^2+1=5$\n\n함수의 극한의 대소 관계에 의하여\n$\\lim_{x\\to2}f(x)=5$\n\n따라서 구하는 극한값은\n$\\displaystyle\\lim_{x\\to2}\\dfrac{\\{f(x)\\}^2-x^2}{x+1}$\n$=\\dfrac{5^2-2^2}{2+1}$\n$=\\dfrac{21}{3}$\n$=7$\n\n따라서 정답은 ③이다.",
    "variantNote": "일차식이 곱해진 절댓값 극한을 구하는 문제 → f(x)의 제곱이 포함된 유리식의 극한을 구하는 문제",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q12-solution.svg",
    "solutionImageCaption": "위아래 두 경계가 x=2에서 같은 높이로 모인다."
  },
  {
    "id": 13,
    "score": 5,
    "questionType": "객관식",
    "content": "함수 $y=f(x)$의 그래프가 그림과 같을 때, $\\displaystyle\\lim_{t\\to-\\infty}f\\left(\\frac{t+2}{t-1}\\right)+\\lim_{t\\to\\infty}f\\left(\\frac{1}{t}\\right)$의 값은? [5점]\n[그림: 좌표평면 위에 함수 $y=f(x)$의 그래프가 있다. $-2\\le x<0$에서 두 점 $(-2,0)$(검은 점)과 $(0,-1)$(빈 점)을 잇는 선분, 점 $(0,0)$(검은 점), $0<x\\le1$에서 두 점 $(0,2)$(빈 점)과 $(1,1)$(검은 점)을 잇는 선분, $1<x\\le2$에서 두 점 $(1,-1)$(빈 점)과 $(2,1)$(검은 점)을 잇는 선분이 그려져 있다.]",
    "choices": [
      "-1",
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": "⑤",
    "solution": "각 극한에서 함수 $f$의 괄호 안의 식이 어느 방향에서 수렴하는지 확인한다.\n$\\dfrac{t+2}{t-1}=1+\\dfrac{3}{t-1}$에서 $t\\to-\\infty$일 때 $t-1<0$이고 $|t-1|\\to\\infty$이므로\n$\\dfrac{3}{t-1}\\to0-$\n따라서 $\\dfrac{t+2}{t-1}\\to1-$이므로 그래프에서\n$\\displaystyle\\lim_{t\\to-\\infty}f\\left(\\dfrac{t+2}{t-1}\\right)=\\lim_{x\\to1-}f(x)=1$\n\n또 $t\\to\\infty$일 때 $\\dfrac{1}{t}\\to0+$이므로 그래프에서\n$\\displaystyle\\lim_{t\\to\\infty}f\\left(\\dfrac{1}{t}\\right)=\\lim_{x\\to0+}f(x)=2$\n\n따라서 구하는 값은\n$1+2=3$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "그래프와 극한의 방향(1-, 0-)을 바꾸어 출제",
    "image": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q13-problem.svg",
    "imageAlt": "왼쪽 선분은 (-2,0)에서 시작하고 (0,-1)은 열린 점이다. (0,0)은 채운 점이다. 가운데 선분의 (0,2)는 열려 있고 (1,1)은 닫혀 있다. 오른쪽 선분의 (1,-1)은 열려 있고 (2,1)은 닫혀 있다.",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q13-solution.svg",
    "solutionImageCaption": "0에서는 오른쪽, 1에서는 왼쪽 선분을 읽는다."
  },
  {
    "id": 14,
    "score": 5,
    "questionType": "객관식",
    "content": "함수 $f(x)=\\begin{cases}ax^2+3&(x<1)\\\\x^3+bx&(x\\ge1)\\end{cases}$가 $x=1$에서 미분가능할 때, $a+b$의 값은? (단, $a,b$는 상수이다.) [5점]",
    "choices": [
      "6",
      "8",
      "10",
      "12",
      "14"
    ],
    "answer": "④",
    "solution": "함수 $f(x)$가 $x=1$에서 미분가능하므로 먼저 $x=1$에서 연속이어야 한다.\n$\\lim_{x\\to1-}f(x)=\\lim_{x\\to1+}f(x)=f(1)$에서\n$a+3=1+b$\n$b-a=2$\n\n또 $x=1$에서의 좌미분계수와 우미분계수가 같아야 하므로\n$2a(1)=3(1)^2+b$\n$2a=3+b$\n$b=2a-3$\n\n이를 $b-a=2$에 대입하면\n$(2a-3)-a=2$\n$a=5$\n\n따라서 $b=2\\times5-3=7$이므로\n$a+b=5+7=12$\n\n따라서 정답은 ④이다.",
    "variantNote": "이차식과 일차식 조합 → 미정계수가 양쪽에 나뉜 이차식과 삼차식 조합",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q14-solution.svg",
    "solutionImageCaption": "두 조각은 같은 점에서 만나고 같은 접선을 갖는다."
  },
  {
    "id": 15,
    "score": 5,
    "questionType": "객관식",
    "content": "두 다항함수 $f(x)$, $g(x)$가 다음 조건을 만족시킬 때, $g'(2)$의 값은? [5점]<br>(가) $\\displaystyle\\lim_{x\\to2}\\frac{f(x)+2g(x)-6}{x-2}=3$<br>(나) $\\displaystyle\\lim_{x\\to2}\\frac{xf(x)-2g(x)}{x-2}=5$",
    "choices": [
      "$\\dfrac{1}{2}$",
      "1",
      "$\\dfrac{3}{2}$",
      "2",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "①",
    "solution": "조건 (가)에서 $x\\to2$일 때 분모가 $0$으로 가고 극한값이 존재하므로 분자도 $0$으로 가야 한다.\n$f(2)+2g(2)-6=0$\n$f(2)+2g(2)=6$\n\n$h(x)=f(x)+2g(x)$라 하면 $h(2)=6$이므로 조건 (가)는\n$\\displaystyle\\lim_{x\\to2}\\dfrac{h(x)-h(2)}{x-2}=h'(2)=3$\n즉,\n$f'(2)+2g'(2)=3$\n\n조건 (나)에서도 분모가 $0$으로 가고 극한값이 존재하므로 분자도 $0$으로 가야 한다.\n$2f(2)-2g(2)=0$\n$f(2)=g(2)$\n\n이를 $f(2)+2g(2)=6$과 연립하면\n$3g(2)=6$\n$f(2)=g(2)=2$\n\n이제 $2f(2)-2g(2)=0$임을 이용하여 조건 (나)의 분자를 변형한다.\n$xf(x)-2g(x)$\n$=x\\{f(x)-f(2)\\}+(x-2)f(2)-2\\{g(x)-g(2)\\}$\n\n이를 $x-2$로 나누어 $x\\to2$일 때의 극한을 구하면\n$\\displaystyle\\lim_{x\\to2}\\left\\{x\\cdot\\dfrac{f(x)-f(2)}{x-2}+f(2)-2\\cdot\\dfrac{g(x)-g(2)}{x-2}\\right\\}$\n$=2f'(2)+f(2)-2g'(2)$\n$=2f'(2)+2-2g'(2)=5$\n\n따라서\n$2f'(2)-2g'(2)=3$\n\n$f'(2)+2g'(2)=3$의 양변에 $2$를 곱한 $2f'(2)+4g'(2)=6$에서 위 식을 빼면\n$6g'(2)=3$\n$g'(2)=\\dfrac{1}{2}$\n\n따라서 정답은 ①이다.",
    "variantNote": "합성 꼴 극한에서 f'(1)을 구하는 문제 → 곱 꼴 극한에서 g'(2)를 구하는 문제"
  },
  {
    "id": 16,
    "score": 5.2,
    "questionType": "객관식",
    "content": "그림과 같이 곡선 $y=x^2$ ($x>0$) 위의 점 $P(t,t^2)$을 지나고 직선 $OP$에 수직인 직선 $l$이 $x$축과 만나는 점을 $Q$, $y$축과 만나는 점을 $R$이라 하자. 삼각형 $OPQ$의 넓이를 $S_1(t)$, 삼각형 $OPR$의 넓이를 $S_2(t)$라 할 때, $\\displaystyle\\lim_{t\\to1}\\frac{S_1(t)-S_2(t)}{t-1}$의 값은? (단, $O$는 원점이다.) [5.2점]\n[그림: 좌표평면의 제1사분면 위에 곡선 $y=x^2$ ($x>0$)과 이 곡선 위의 점 $P$, 직선 $OP$에 수직이고 점 $P$를 지나는 직선 $l$이 $x$축과 만나는 점 $Q$, $y$축과 만나는 점 $R$이 그려져 있다.]",
    "choices": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "②",
    "solution": "$t>0$이고 점 $P$의 좌표가 $(t,t^2)$이므로 직선 $OP$의 기울기는\n$\\dfrac{t^2}{t}=t$\n\n직선 $l$은 직선 $OP$에 수직이므로 기울기가 $-\\dfrac{1}{t}$이고, 점 $P(t,t^2)$을 지나므로 직선 $l$의 방정식은\n$y-t^2=-\\dfrac{1}{t}(x-t)$\n\n점 $Q$는 $x$축 위의 점이므로 $y=0$을 대입하면\n$-t^2=-\\dfrac{1}{t}(x-t)$\n$t^3=x-t$\n$x=t^3+t$\n따라서 $Q(t^3+t,0)$이다.\n\n점 $R$은 $y$축 위의 점이므로 $x=0$을 대입하면\n$y=t^2+1$\n따라서 $R(0,t^2+1)$이다.\n\n$t>0$이므로 두 삼각형 $OPQ$, $OPR$의 넓이는 각각\n$S_1(t)=\\dfrac{1}{2}\\cdot(t^3+t)\\cdot t^2=\\dfrac{1}{2}(t^5+t^3)$\n$S_2(t)=\\dfrac{1}{2}\\cdot(t^2+1)\\cdot t=\\dfrac{1}{2}(t^3+t)$\n\n따라서\n$S_1(t)-S_2(t)=\\dfrac{1}{2}(t^5-t)=\\dfrac{1}{2}t(t-1)(t+1)(t^2+1)$\n\n그러므로 구하는 극한값은\n$\\displaystyle\\lim_{t\\to1}\\dfrac{S_1(t)-S_2(t)}{t-1}$\n$=\\lim_{t\\to1}\\dfrac{1}{2}t(t+1)(t^2+1)$\n$=\\dfrac{1}{2}\\cdot1\\cdot2\\cdot2$\n$=2$\n\n따라서 정답은 ②이다.",
    "variantNote": "곡선 y=1/x 위의 점과 수직인 직선 → 곡선 y=x^2 위의 점과 수직인 직선",
    "image": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q16-problem.svg",
    "imageAlt": "포물선 위 점 P를 지나는 직선은 OP와 수직이다. 그 직선이 가로축에서 Q, 세로축에서 R을 만난다.",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q16-solution.svg",
    "solutionImageCaption": "공통 삼각형 꼭짓점 P에서 서로 다른 축을 밑변으로 잡는다."
  },
  {
    "id": 17,
    "score": 5.5,
    "questionType": "객관식",
    "content": "최고차항의 계수가 $1$인 삼차함수 $f(x)$와 함수 $g(x)=\\begin{cases}\\dfrac{x+2}{x-1}&(x\\ne1)\\\\3&(x=1)\\end{cases}$에 대하여 $h(x)=f(x)g(x)$라 할 때, 함수 $h(x)$는 실수 전체의 집합에서 미분가능하고 $h'(1)=9$이다. $f(2)$의 값은? [5.5점]",
    "choices": [
      "2",
      "4",
      "6",
      "8",
      "10"
    ],
    "answer": "②",
    "solution": "$x\\ne1$일 때\n$h(x)=\\dfrac{f(x)(x+2)}{x-1}$\n\n함수 $h(x)$가 $x=1$에서 미분가능하므로 먼저 $x=1$에서 연속이어야 한다.\n$\\lim_{x\\to1}h(x)=h(1)$이 존재하려면 분모가 $0$으로 갈 때 분자도 $0$으로 가야 하므로\n$3f(1)=0$\n$f(1)=0$\n\n따라서 $h(1)=f(1)g(1)=0$이고, $x=1$에서의 연속 조건에 의해\n$\\displaystyle\\lim_{x\\to1}\\dfrac{f(x)-f(1)}{x-1}(x+2)=3f'(1)=0$\n$f'(1)=0$\n\n최고차항의 계수가 $1$인 삼차함수 $f(x)$가 $(x-1)^2$을 인수로 가지므로 상수 $r$에 대하여\n$f(x)=(x-1)^2(x-r)$\n로 놓을 수 있다.\n\n그러면 모든 실수 $x$에 대하여\n$h(x)=(x-1)(x-r)(x+2)$\n\n곱의 미분법에 의해\n$h'(x)=(x-r)(x+2)+(x-1)(x+2)+(x-1)(x-r)$\n\n$h'(1)=9$이므로\n$h'(1)=(1-r)(1+2)=3(1-r)=9$\n$1-r=3$\n$r=-2$\n\n따라서 $f(x)=(x-1)^2(x+2)$이므로\n$f(2)=(2-1)^2(2+2)=4$\n\n따라서 정답은 ②이다.",
    "variantNote": "분자가 상수 1인 불연속 함수 → 분자가 일차식 x+2인 불연속 함수",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q17-solution.svg",
    "solutionImageCaption": "f의 이중근과 약분 후 남는 h의 단순근"
  },
  {
    "id": 18,
    "score": 5.5,
    "questionType": "객관식",
    "content": "함수 $f(x)=\\begin{cases}ax+b&(x<1)\\\\cx^2+2x&(x\\ge1)\\end{cases}$가 실수 전체의 집합에서 연속이고 역함수를 갖는다. 함수 $y=f(x)$의 그래프와 역함수 $y=f^{-1}(x)$의 그래프의 교점이 $3$개이고 그 교점의 $x$좌표가 각각 $-3$, $1$, $3$일 때, $f(-1)+f(4)$의 값은? (단, $a,b,c$는 상수이다.) [5.5점]",
    "choices": [
      "-6",
      "-5",
      "-4",
      "-3",
      "-2"
    ],
    "answer": "①",
    "solution": "함수 $y=f(x)$의 그래프와 역함수 $y=f^{-1}(x)$의 그래프는 직선 $y=x$에 대하여 서로 대칭이다.\n따라서 두 그래프의 교점 $(p,q)$가 존재하면 점 $(q,p)$도 두 그래프의 교점이다.\n교점이 $3$개이고 그 $x$좌표가 $-3$, $1$, $3$이므로, 세 교점 중 적어도 한 점은 직선 $y=x$ 위에 있고 나머지 두 점은 직선 $y=x$ 위에 있거나 서로 직선 $y=x$에 대하여 대칭이다.\n\n(ⅰ) 세 교점이 $(-3,-3)$, $(1,1)$, $(3,3)$인 경우\n$f(1)=c+2=1$에서 $c=-1$이지만, $f(3)=-9+6=-3\\ne3$이므로 불가능하다.\n\n(ⅱ) 세 교점이 $(-3,-3)$, $(1,3)$, $(3,1)$인 경우\n$f(1)=c+2=3$에서 $c=1$이지만, $f(3)=9+6=15\\ne1$이므로 불가능하다.\n\n(ⅲ) 세 교점이 $(-3,1)$, $(1,-3)$, $(3,3)$인 경우\n$f(1)=c+2=-3$에서 $c=-5$이지만, $f(3)=-45+6=-39\\ne3$이므로 불가능하다.\n\n(ⅳ) 세 교점이 $(-3,3)$, $(1,1)$, $(3,-3)$인 경우\n$f(1)=c+2=1$에서 $c=-1$이고, $f(3)=-9+6=-3$이므로 성립한다.\n이때 $x\\ge1$에서 $f(x)=-x^2+2x=-(x-1)^2+1$은 감소함수이다.\n\n또한 $f(-3)=-3a+b=3$이고, $x=1$에서 연속이므로 $a+b=1$이다.\n두 식을 연립하여 풀면\n$4a=-2$\n$a=-\\dfrac{1}{2}$, $b=\\dfrac{3}{2}$\n$x<1$에서 $f(x)=-\\dfrac{1}{2}x+\\dfrac{3}{2}$도 감소함수이므로 함수 $f(x)$는 실수 전체의 집합에서 감소하여 역함수를 갖는다.\n\n따라서\n$f(-1)=-\\dfrac{1}{2}(-1)+\\dfrac{3}{2}=2$\n$f(4)=-4^2+2\\cdot4=-8$\n\n그러므로\n$f(-1)+f(4)=2+(-8)=-6$\n\n따라서 정답은 ①이다.",
    "variantNote": "경계 x=2와 교점 x좌표 0, 2, 4 → 경계 x=1과 교점 x좌표 -3, 1, 3",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q18-solution.svg",
    "solutionImageCaption": "함수와 역함수의 세 교점은 대각선의 한 점과 대칭 점 두 개다."
  },
  {
    "id": 19,
    "score": 5.8,
    "questionType": "객관식",
    "content": "이차함수 $f(x)=(x-k)^2$ ($k>0$)이 있다. 양수 $a$에 대하여 함수 $g(x)=\\begin{cases}f(x)&(x\\le2)\\\\kf(x-a)&(x>2)\\end{cases}$가 다음 조건을 만족시킬 때, 보기에서 옳은 것만을 있는 대로 고른 것은? [5.8점]<br>(가) $\\displaystyle\\lim_{x\\to2}g(x)$가 존재한다.<br>(나) 함수 $y=g(x)$의 그래프는 $x$축과 서로 다른 두 점에서 만난다.<br>[보기]<br>ㄱ. $f(1)=0$이면 $g(3)=0$이다.<br>ㄴ. $g(2)>g(0)$이다.<br>ㄷ. $a<2$이면 $k>1$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$x\\le2$에서 $g(x)=(x-k)^2$은 $x=k$에서 $0$이 되고, $x>2$에서 $g(x)=k(x-a-k)^2$은 $x=a+k$에서 $0$이 된다.\n조건 (나)에 의하여 함수 $y=g(x)$의 그래프가 $x$축과 서로 다른 두 점에서 만나려면\n$k\\le2$, $a+k>2$\n이어야 한다.\n만약 $k=2$이면 $\\lim_{x\\to2-}g(x)=0$이고 $\\lim_{x\\to2+}g(x)=2a^2>0$이므로 조건 (가)를 만족시키지 않는다.\n따라서\n$0<k<2$, $a+k>2$\n\n조건 (가)에서 좌극한과 우극한이 같으므로\n$(2-k)^2=k(2-a-k)^2$\n$2-k>0$이고 $a+k-2>0$이므로 양변의 양의 제곱근을 취하면\n$2-k=\\sqrt{k}(a+k-2)$\n$a+k-2=\\dfrac{2-k}{\\sqrt{k}}$\n$a=(2-k)\\left(1+\\dfrac{1}{\\sqrt{k}}\\right)$\n\n이제 각 보기의 참, 거짓을 판단한다.\n\nㄱ. $f(1)=(1-k)^2=0$이면 $k=1$이다.\n이를 위 식에 대입하면\n$a=(2-1)(1+1)=2$\n따라서 $g(3)=1\\cdot f(3-2)=f(1)=0$이므로 참이다.\n\nㄴ. $k=\\dfrac{3}{2}$이면 $0<k<2$이고 $a=\\dfrac{1}{2}\\left(1+\\sqrt{\\dfrac{2}{3}}\\right)>0$이므로 조건 (가), (나)를 모두 만족시킨다.\n이때 $g(2)=\\left(2-\\dfrac{3}{2}\\right)^2=\\dfrac{1}{4}$이고 $g(0)=\\left(0-\\dfrac{3}{2}\\right)^2=\\dfrac{9}{4}$이므로 $g(2)<g(0)$이다.\n따라서 거짓이다.\n\nㄷ. 만약 $0<k\\le1$이면 $2-k\\ge1$이고 $1+\\dfrac{1}{\\sqrt{k}}\\ge2$이므로\n$a=(2-k)\\left(1+\\dfrac{1}{\\sqrt{k}}\\right)\\ge2$\n따라서 대우에 의하여 $a<2$이면 $k>1$이므로 참이다.\n\n이상에서 옳은 것은 ㄱ, ㄷ이다.\n\n따라서 정답은 ③이다.",
    "variantNote": "경계를 x=3에서 x=2로 바꾸고 보기 조건과 참·거짓 구성을 변경",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q19-solution.svg",
    "solutionImageCaption": "두 영점과 같은 경계 높이를 가진 곡선의 두 사례"
  },
  {
    "id": 20,
    "score": 8,
    "questionType": "서술형",
    "content": "[서술형 1] 다항함수 $f(x)$가 다음 조건을 만족시킬 때, $f(3)$의 값을 구하는 과정을 서술하시오. [8점]<br>(가) $\\displaystyle\\lim_{x\\to\\infty}\\frac{f(x)-x^3}{x^2+3x+1}=2$<br>(나) $\\displaystyle\\lim_{x\\to2}\\frac{f(x)}{x^2-x-2}=3$",
    "choices": [],
    "answer": "$18$",
    "solution": "조건 (가)에서 극한값이 $2$이므로 $f(x)-x^3$은 최고차항의 계수가 $2$인 이차식이다.\n따라서 상수 $a,b$에 대하여\n$f(x)=x^3+2x^2+ax+b$\n로 놓을 수 있다.\n\n조건 (나)에서 $x^2-x-2=(x-2)(x+1)$이고 $x\\to2$일 때 분모가 $0$으로 가면서 극한값이 존재하므로 분자도 $0$으로 가야 한다.\n$f(2)=0$\n즉, $f(x)$는 $x-2$를 인수로 가지므로 상수 $c,d$에 대하여\n$f(x)=(x-2)(x^2+cx+d)$\n로 놓을 수 있다.\n\n이를 전개하면\n$f(x)=x^3+(c-2)x^2+(d-2c)x-2d$\n$x^2$의 계수가 $2$이므로\n$c-2=2$\n$c=4$\n\n이제 $f(x)=(x-2)(x^2+4x+d)$를 조건 (나)에 대입하면\n$\\displaystyle\\lim_{x\\to2}\\dfrac{(x-2)(x^2+4x+d)}{(x-2)(x+1)}$\n$=\\lim_{x\\to2}\\dfrac{x^2+4x+d}{x+1}$\n$=\\dfrac{4+8+d}{3}$\n$=3$\n\n따라서 $12+d=9$이므로\n$d=-3$\n\n그러므로 $f(x)=(x-2)(x^2+4x-3)$이고 구하는 값은\n$f(3)=(3-2)(3^2+4\\cdot3-3)=1\\times18=18$",
    "variantNote": "이차다항식 f(x)를 구하는 문제 → 삼차항이 포함된 극한에서 f(3)을 구하는 문제"
  },
  {
    "id": 21,
    "score": 12,
    "questionType": "서술형",
    "content": "[서술형 2] 최고차항의 계수가 $1$인 삼차함수 $f(x)$에 대하여 실수 전체의 집합에서 연속인 함수 $g(x)$가 다음 조건을 만족시킨다.<br>(가) 모든 실수 $x$에 대하여 $f(x)g(x)=x(x+6)$<br>(나) $g(0)=2$<br>$f(1)$이 자연수일 때, $g(2)$의 최댓값을 구하는 과정을 서술하시오. [12점]",
    "choices": [],
    "answer": "$8$",
    "solution": "조건 (가)에 $x=0$을 대입하면 $f(0)g(0)=0$이고, 조건 (나)에서 $g(0)=2\\ne0$이므로\n$f(0)=0$\n\n$f(x)$는 최고차항의 계수가 $1$인 삼차함수이므로 상수 $p,q$에 대하여\n$f(x)=x(x^2+px+q)$\n로 놓을 수 있다.\n\n$x\\ne0$일 때 조건 (가)에 의해\n$g(x)=\\dfrac{x+6}{x^2+px+q}$\n\n함수 $g(x)$가 $x=0$에서 연속이므로\n$\\displaystyle g(0)=\\lim_{x\\to0}g(x)=\\dfrac{6}{q}=2$\n$q=3$\n\n따라서 $f(x)=x(x^2+px+3)$이고 $x\\ne0$에서\n$g(x)=\\dfrac{x+6}{x^2+px+3}$\n\n함수 $g(x)$가 실수 전체의 집합에서 연속이려면 분모 $x^2+px+3$이 모든 실수 $x$에 대하여 $0$이 아니어야 한다.\n만약 $x=-6$이 $x^2+px+3=0$의 근이라 하더라도 근과 계수의 관계에 의해 다른 한 근이 $-\\dfrac{1}{2}$이 되어 $x=-\\dfrac{1}{2}$에서 연속일 수 없다.\n따라서 이차방정식 $x^2+px+3=0$이 실근을 갖지 않아야 하므로 판별식을 $D$라 하면\n$D=p^2-12<0$\n$-2\\sqrt{3}<p<2\\sqrt{3}$\n\n한편 $f(1)=1+p+3=p+4$가 자연수이므로 $p$는 정수여야 한다.\n$-2\\sqrt{3}<p<2\\sqrt{3}$을 만족시키는 정수는\n$p=-3,-2,-1,0,1,2,3$\n이고 이 모든 값에 대하여 $p+4$는 자연수이다.\n\n이제 $g(2)$를 구하면\n$g(2)=\\dfrac{2+6}{2^2+2p+3}=\\dfrac{8}{2p+7}$\n\n분모 $2p+7$이 가장 작을 때 $g(2)$가 최대가 되므로 $p=-3$일 때\n$g(2)=\\dfrac{8}{2(-3)+7}=8$\n\n따라서 $g(2)$의 최댓값은 $8$이다.",
    "variantNote": "f(x)g(x)=x(x+4)에서 g(2)의 최솟값 → f(x)g(x)=x(x+6)에서 g(2)의 최댓값",
    "solutionImage": "assets/images/26_금당고_2학기_중간_고2_미적분I_유사3/q21-solution.svg",
    "solutionImageCaption": "연속 조건을 만족하는 정수 p의 범위"
  }
];
