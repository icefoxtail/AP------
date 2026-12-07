window.examTitle = "26_효천고_2학기_중간_고2_미적분I_유사4";
window.examDisplayTitle = "";

window.questionBank = [
  {
    "id": 1,
    "score": 3.3,
    "questionType": "객관식",
    "content": "함수 $f(x)=ax^2+2x-1$의 $x=2$에서의 미분계수가 $10$일 때, 상수 $a$의 값은?",
    "choices": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "②",
    "solution": "함수 $f(x)=ax^2+2x-1$의 도함수는\n$f'(x)=2ax+2$\n\n$x=2$에서의 미분계수가 $10$이므로\n$f'(2)=4a+2=10$\n$4a=8$\n$a=2$\n\n따라서 정답은 ②이다.",
    "variantNote": "미분계수를 구하는 문제 → 미분계수가 주어졌을 때 미정계수를 구하는 문제"
  },
  {
    "id": 2,
    "score": 3.4,
    "questionType": "객관식",
    "content": "함수 $f(x)=\\begin{cases}x^2+a&(x\\lt2)\\\\3x-5&(x\\ge2)\\end{cases}$에 대하여 $\\lim_{x\\to2}f(x)$의 값이 존재할 때, 상수 $a$의 값은?",
    "choices": [
      "-5",
      "-4",
      "-3",
      "-2",
      "-1"
    ],
    "answer": "③",
    "solution": "$x\\to2+$일 때 $f(x)=3x-5$이므로 우극한은\n$\\lim_{x\\to2+}f(x)=\\lim_{x\\to2+}(3x-5)$\n$=3\\times2-5=1$\n\n$x\\to2-$일 때 $f(x)=x^2+a$이므로 좌극한은\n$\\lim_{x\\to2-}f(x)=\\lim_{x\\to2-}(x^2+a)$\n$=4+a$\n\n극한값이 존재하려면 좌극한과 우극한이 같아야 하므로\n$4+a=1$\n$a=-3$\n\n따라서 정답은 ③이다.",
    "variantNote": "좌극한과 우극한이 같다는 조건 → 극한이 존재한다는 조건으로 표현 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q02-solution.svg",
    "solutionImageAlt": "해에서 두 구간이 x=2의 높이 1에서 이어진다. 왼쪽 끝점은 열린 쪽, 오른쪽 점은 실제 함수값이다.",
    "solutionImageCaption": "왼쪽 포물선과 오른쪽 직선이 같은 높이에서 연결"
  },
  {
    "id": 3,
    "score": 3.5,
    "questionType": "객관식",
    "content": "극한값 $\\displaystyle\\lim_{x\\to3}\\dfrac{x-3}{\\sqrt{x+2}-\\sqrt{5}}$의 값은?",
    "choices": [
      "$\\dfrac{\\sqrt{5}}{2}$",
      "$\\sqrt{5}$",
      "$\\dfrac{3\\sqrt{5}}{2}$",
      "$2\\sqrt{5}$",
      "$\\dfrac{5\\sqrt{5}}{2}$"
    ],
    "answer": "④",
    "solution": "분자와 분모가 모두 $0$으로 가므로 분모의 켤레식을 곱하여 유리화한다.\n$\\displaystyle\\lim_{x\\to3}\\dfrac{x-3}{\\sqrt{x+2}-\\sqrt{5}}$\n$=\\displaystyle\\lim_{x\\to3}\\dfrac{(x-3)(\\sqrt{x+2}+\\sqrt{5})}{(\\sqrt{x+2}-\\sqrt{5})(\\sqrt{x+2}+\\sqrt{5})}$\n$=\\displaystyle\\lim_{x\\to3}\\dfrac{(x-3)(\\sqrt{x+2}+\\sqrt{5})}{x-3}$\n$=\\displaystyle\\lim_{x\\to3}(\\sqrt{x+2}+\\sqrt{5})$\n$=\\sqrt{5}+\\sqrt{5}=2\\sqrt{5}$\n\n따라서 정답은 ④이다.",
    "variantNote": "분자의 유리화 → 분모의 유리화로 식의 구조 변경"
  },
  {
    "id": 4,
    "score": 3.6,
    "questionType": "객관식",
    "content": "모든 실수 $x$에서 함수 $f(x)=\\begin{cases}x^2+ax-5&(x\\ne a)\\\\6x+3&(x=a)\\end{cases}$가 연속일 때, 모든 실수 $a$의 값의 합은?",
    "choices": [
      "-4",
      "-3",
      "3",
      "4",
      "5"
    ],
    "answer": "③",
    "solution": "$x\\ne a$에서 $f(x)$는 다항함수이므로 연속이다.\n$x=a$에서 연속이려면 $\\lim_{x\\to a}f(x)=f(a)$이어야 한다.\n\n극한값과 함숫값을 각각 구하면\n$\\lim_{x\\to a}f(x)=a^2+a\\cdot a-5=2a^2-5$\n$f(a)=6a+3$\n\n두 값이 같으므로\n$2a^2-5=6a+3$\n$2a^2-6a-8=0$\n$a^2-3a-4=0$\n$(a-4)(a+1)=0$\n\n따라서 $a=-1$ 또는 $a=4$이므로 모든 실수 $a$의 값의 합은\n$-1+4=3$\n\n따라서 정답은 ③이다.",
    "variantNote": "모든 실수 $a$의 값의 곱 → 모든 실수 $a$의 값의 합으로 묻는 대상 변경"
  },
  {
    "id": 5,
    "score": 3.7,
    "questionType": "객관식",
    "content": "곡선 $y=x^3+ax^2+bx+1$ 위의 점 $(1,3)$에서의 접선의 방정식이 $y=6x-3$일 때, 두 상수 $a,b$에 대하여 $a-b$의 값은?",
    "choices": [
      "-1",
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": "⑤",
    "solution": "점 $(1,3)$이 곡선 위에 있으므로 $x=1, y=3$을 대입하면\n$1+a+b+1=3$\n$a+b=1$\n\n$f(x)=x^3+ax^2+bx+1$이라 하면 도함수는\n$f'(x)=3x^2+2ax+b$\n\n접선 $y=6x-3$의 기울기가 $6$이므로\n$f'(1)=3+2a+b=6$\n$2a+b=3$\n\n두 식 $2a+b=3$과 $a+b=1$을 연립하여 빼면\n$a=2$\n$b=-1$\n\n구하는 값은\n$a-b=2-(-1)=3$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "접선의 기울기가 주어짐 → 접선의 방정식이 주어지고 $a-b$를 구하는 문제로 변경"
  },
  {
    "id": 6,
    "score": 3.7,
    "questionType": "객관식",
    "content": "양수 $k$와 함수 $f(x)=x^3-6x^2+8x+1$에 대하여 닫힌구간 $[0,k]$에서 함수 $f(x)$가 롤의 정리의 조건을 만족시키도록 하는 모든 양수 $k$의 값의 합은?",
    "choices": [
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": "④",
    "solution": "다항함수 $f(x)$는 닫힌구간 $[0,k]$에서 연속이고 열린구간 $(0,k)$에서 미분가능하다.\n롤의 정리의 조건을 만족시키려면 구간의 양 끝에서의 함숫값이 같아야 하므로\n$f(k)=f(0)$\n\n$f(0)=1$이므로\n$k^3-6k^2+8k+1=1$\n$k^3-6k^2+8k=0$\n$k(k^2-6k+8)=0$\n$k(k-2)(k-4)=0$\n\n$k\\gt0$이므로\n$k=2$ 또는 $k=4$\n\n따라서 모든 양수 $k$의 값의 합은\n$2+4=6$\n\n따라서 정답은 ④이다.",
    "variantNote": "상수항이 없는 함수와 구간 $[-k,0]$ → 상수항이 있는 함수와 구간 $[0,k]$로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q06-solution.svg",
    "solutionImageAlt": "y=1이 곡선과 x=0,2,4에서 만난다. 왼쪽 끝점 0은 고정이고 양수 오른쪽 끝점은 2,4이다.",
    "solutionImageCaption": "왼쪽 끝점과 같은 높이를 만드는 두 후보"
  },
  {
    "id": 7,
    "score": 3.8,
    "questionType": "객관식",
    "content": "실수 $t$에 대하여 함수 $y=|2x-3|+1$의 그래프와 직선 $y=t$가 만나는 점의 개수를 $f(t)$라 하자. 함수 $g(x)=3x+a$에 대하여 함수 $f(x)g(x)$가 실수 전체의 집합에서 연속일 때, 상수 $a$의 값은?",
    "choices": [
      "-6",
      "-3",
      "-1",
      "1",
      "3"
    ],
    "answer": "②",
    "solution": "함수 $y=|2x-3|+1$의 최솟값은 $x=\\dfrac{3}{2}$일 때 $1$이므로 직선 $y=t$와의 교점의 개수 $f(t)$는\n$f(t)=\\begin{cases}0&(t\\lt1)\\\\1&(t=1)\\\\2&(t\\gt1)\\end{cases}$\n\n$x\\ne1$에서는 $f(x)$가 상수함수이고 $g(x)$가 다항함수이므로 $f(x)g(x)$는 연속이다.\n$x=1$에서 연속이어야 하므로 좌극한, 우극한, 함숫값이 모두 같아야 한다.\n\n$\\lim_{x\\to1-}f(x)g(x)=0\\cdot(3+a)=0$\n$\\lim_{x\\to1+}f(x)g(x)=2(3+a)$\n$f(1)g(1)=1\\cdot(3+a)=3+a$\n\n세 값이 모두 같으려면\n$3+a=0$\n$a=-3$\n\n따라서 정답은 ②이다.",
    "variantNote": "유리함수와 직선의 교점 개수 → 절댓값 일차함수와 직선의 교점 개수로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q07-solution.svg",
    "solutionImageAlt": "대표 수평선 t=1/2, 1, 2에서 교점은 각각 0개, 1개, 2개이다. t=1은 V자의 꼭짓점을 통과한다.",
    "solutionImageCaption": "V자 그래프를 수평선 높이로 절단한 세 경우"
  },
  {
    "id": 8,
    "score": 3.9,
    "questionType": "객관식",
    "content": "함수 $f(x)=mx+2$에 대하여 $\\displaystyle\\lim_{h\\to0}\\dfrac{f(a+3h)+2f(a)-15}{h}=9$일 때, $f(a+2)$의 값은? (단, $m,a$는 상수이다.)",
    "choices": [
      "11",
      "13",
      "15",
      "17",
      "19"
    ],
    "answer": "①",
    "solution": "극한값이 존재하고 $h\\to0$일 때 분모가 $0$으로 가므로 분자도 $0$으로 가야 한다.\n$f(a)+2f(a)-15=0$\n$3f(a)=15$\n$f(a)=5$\n\n$15=3f(a)$를 주어진 극한식에 대입하면\n$\\displaystyle\\lim_{h\\to0}\\dfrac{f(a+3h)+2f(a)-3f(a)}{h}$\n$=\\displaystyle\\lim_{h\\to0}\\dfrac{f(a+3h)-f(a)}{h}$\n$=3f'(a)$\n\n$f(x)=mx+2$에서 $f'(x)=m$이므로\n$3m=9$\n$m=3$\n\n$f(a)=3a+2=5$에서 $a=1$이므로\n$f(a+2)=f(3)=3\\times3+2=11$\n\n따라서 정답은 ①이다.",
    "variantNote": "극한식의 계수 구조($2f(a) \\to 3f(a)$)와 구하는 함수값($f(3a) \\to f(a+2)$) 변경"
  },
  {
    "id": 9,
    "score": 4,
    "questionType": "객관식",
    "content": "닫힌구간 $[-1,4]$에서 정의된 함수 $f(x)$가 $\\displaystyle f(x)=\\lim_{t\\to\\infty}\\dfrac{t(x+1)-3}{t+2}(x-3)$일 때, 함수 $f(x)$의 최댓값과 최솟값의 차는?",
    "choices": [
      "5",
      "7",
      "9",
      "11",
      "13"
    ],
    "answer": "③",
    "solution": "먼저 $t\\to\\infty$일 때 극한을 구하면\n$\\displaystyle\\lim_{t\\to\\infty}\\dfrac{t(x+1)-3}{t+2}=\\lim_{t\\to\\infty}\\dfrac{x+1-\\dfrac{3}{t}}{1+\\dfrac{2}{t}}=x+1$\n\n따라서 함수 $f(x)$는\n$f(x)=(x+1)(x-3)$\n$=x^2-2x-3$\n$=(x-1)^2-4$\n\n꼭짓점의 $x$좌표 $1$이 닫힌구간 $[-1,4]$에 포함되므로\n$f(1)=-4$\n$f(-1)=0$\n$f(4)=5$\n\n최댓값은 $5$, 최솟값은 $-4$이므로 그 차는\n$5-(-4)=9$\n\n따라서 정답은 ③이다.",
    "variantNote": "최댓값과 최솟값의 곱 → 최댓값과 최솟값의 차로 묻는 대상 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q09-solution.svg",
    "solutionImageAlt": "포물선은 x가 −1부터 4까지인 부분만 보인다. (1,−4)는 최솟값, 오른쪽 끝점 (4,5)는 최댓값이다.",
    "solutionImageCaption": "극한으로 얻은 포물선에서 두 끝점과 꼭짓점을 비교"
  },
  {
    "id": 10,
    "score": 4.1,
    "questionType": "객관식",
    "content": "다항함수 $f(x)$가 다음 조건을 만족시킬 때, $f(-1)$의 값은? (단, $k$는 상수이다.)<div class=\"question-note-box\"><strong>〈조건〉</strong><br>(가) $\\displaystyle\\lim_{x\\to\\infty}\\dfrac{2f(x)-x^2+3x}{x^2+f(x)}=1$<br>(나) $\\displaystyle\\lim_{x\\to2}\\dfrac{f(x)}{(x-2)^2}=k$</div>",
    "choices": [
      "10",
      "12",
      "14",
      "16",
      "18"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에서 $f(x)$의 차수가 $2$보다 크면 극한값이 $2$이고, $2$보다 작으면 극한값이 $-1$이므로 $f(x)$는 이차다항함수이다.\n$f(x)=Ax^2+Bx+C$ ($A\\ne0$)라 하면 최고차항의 계수의 비가 $1$이어야 하므로\n$\\dfrac{2A-1}{1+A}=1$\n$2A-1=1+A$\n$A=2$\n\n조건 (나)에서 분모가 $(x-2)^2$이고 극한값이 존재하므로 $f(x)$는 $(x-2)^2$을 인수로 가진다.\n따라서\n$f(x)=2(x-2)^2$\n\n$x=-1$을 대입하면\n$f(-1)=2(-1-2)^2=18$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "이중근 위치와 최고차항 계수 조건을 바꾸고 음수 지점의 함숫값으로 변경"
  },
  {
    "id": 11,
    "score": 4.3,
    "questionType": "객관식",
    "content": "다음 그림과 같이 직선 $y=3x+3$ 위의 두 점 $A(-1,0)$, $P(t,3t+3)$ ($t\\gt0$)이 있다. 점 $P$를 지나고 직선 $y=3x+3$에 수직인 직선이 $y$축과 만나는 점을 $Q$, 삼각형 $APQ$의 넓이를 $S(t)$라 할 때, 극한값 $\\displaystyle\\lim_{t\\to\\infty}\\dfrac{S(t)}{\\overline{AQ}^{\\,2}}$의 값은?\n[그림: 좌표평면 위에 직선 $y=3x+3$과 $x$축 위의 점 $A$, 제1사분면 위의 직선 위의 점 $P$, 점 $P$를 지나고 직선 $y=3x+3$에 수직인 직선이 $y$축과 만나는 점 $Q$, 선분 $AQ$가 그려져 있다.]",
    "choices": [
      "$\\dfrac{1}{10}$",
      "$\\dfrac{3}{20}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{10}$"
    ],
    "answer": "②",
    "solution": "직선 $y=3x+3$의 기울기가 $3$이므로 점 $P$에서 이 직선에 수직인 직선의 기울기는 $-\\dfrac{1}{3}$이다.\n직선 $PQ$의 방정식은\n$y-(3t+3)=-\\dfrac{1}{3}(x-t)$\n\n$x=0$을 대입하면 점 $Q$의 $y$좌표는\n$y=3t+3+\\dfrac{1}{3}t=\\dfrac{10}{3}t+3$\n이므로 $Q\\left(0,\\dfrac{10}{3}t+3\\right)$이다.\n\n$\\overline{AP}$와 $\\overline{PQ}$의 길이를 구하면\n$\\overline{AP}=\\sqrt{(t+1)^2+(3t+3)^2}=\\sqrt{10}(t+1)$\n$\\overline{PQ}=\\sqrt{t^2+\\left(3t+3-\\dfrac{10}{3}t-3\\right)^2}=\\sqrt{t^2+\\dfrac{1}{9}t^2}=\\dfrac{\\sqrt{10}}{3}t$\n\n$\\angle APQ=90^{\\circ}$이므로 삼각형 $APQ$의 넓이 $S(t)$는\n$S(t)=\\dfrac{1}{2}\\overline{AP}\\cdot\\overline{PQ}=\\dfrac{1}{2}\\cdot\\sqrt{10}(t+1)\\cdot\\dfrac{\\sqrt{10}}{3}t=\\dfrac{5}{3}t(t+1)$\n\n또 $\\overline{AQ}^{\\,2}$은\n$\\overline{AQ}^{\\,2}=(0+1)^2+\\left(\\dfrac{10}{3}t+3\\right)^2=\\dfrac{100}{9}t^2+20t+10$\n\n따라서 구하는 극한값은\n$\\displaystyle\\lim_{t\\to\\infty}\\dfrac{S(t)}{\\overline{AQ}^{\\,2}}=\\dfrac{\\dfrac{5}{3}}{\\dfrac{100}{9}}=\\dfrac{5}{3}\\times\\dfrac{9}{100}=\\dfrac{3}{20}$\n\n따라서 정답은 ②이다.",
    "variantNote": "두 선분의 제곱의 비 → 삼각형의 넓이와 선분의 제곱의 비로 묻는 대상 변경",
    "image": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q11-problem.svg",
    "imageAlt": "A는 x축 위 주어진 점이고, P는 직선의 제1사분면 위 대표 점이다. P를 지나는 수직선이 y축과 Q에서 만나고 A와 Q를 잇는다. P의 대표 매개값이나 새 좌표는 표기하지 않는다.",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q11-solution.svg",
    "solutionImageAlt": "색칠된 삼각형의 두 직각변 AP와 PQ로 넓이를 구하며, 비교량은 빗변 AQ의 제곱이다. P의 축 투영에서 가로 이동 t와 Q의 높이를 읽는다.",
    "solutionImageCaption": "직각변 AP와 PQ를 이용한 넓이와 빗변 AQ 구별"
  },
  {
    "id": 12,
    "score": 4.5,
    "questionType": "객관식",
    "content": "좌표평면 위의 곡선 $y=x^2-2x+4$ 위의 점과 직선 $y=2x+k$ 사이의 거리의 최솟값이 $\\sqrt{5}$일 때, 상수 $k$의 값은? (단, 곡선 $y=x^2-2x+4$와 직선 $y=2x+k$는 만나지 않는다.)",
    "choices": [
      "-5",
      "-3",
      "1",
      "3",
      "5"
    ],
    "answer": "①",
    "solution": "곡선 $y=x^2-2x+4$ 위의 점 $P$에서 직선 $y=2x+k$까지의 거리가 최소가 되려면 점 $P$에서의 접선이 직선 $y=2x+k$와 평행해야 한다.\n\n$y'=2x-2$이므로 접선의 기울기가 $2$가 되는 $x$좌표는\n$2x-2=2$\n$x=2$\n\n$x=2$일 때 $y=2^2-2(2)+4=4$이므로 점 $P$의 좌표는 $(2,4)$이다.\n점 $(2,4)$와 직선 $2x-y+k=0$ 사이의 거리가 $\\sqrt{5}$이므로\n$\\dfrac{|2\\times2-4+k|}{\\sqrt{2^2+(-1)^2}}=\\sqrt{5}$\n$\\dfrac{|k|}{\\sqrt{5}}=\\sqrt{5}$\n$|k|=5$\n\n따라서 $k=5$ 또는 $k=-5$이다.\n곡선과 직선이 만나지 않으려면 이차방정식 $x^2-2x+4=2x+k$, 즉 $x^2-4x+4-k=0$의 판별식 $D$가 $D\\lt0$이어야 한다.\n$\\dfrac{D}{4}=(-2)^2-(4-k)=k\\lt0$\n\n그러므로 $k=-5$이다.\n따라서 정답은 ①이다.",
    "variantNote": "최단 거리를 구하는 문제 → 최단 거리가 주어졌을 때 직선의 미정계수를 구하는 문제",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q12-solution.svg",
    "solutionImageAlt": "포물선 위 P(2,4)에서 접선 y=2x와 아래의 직선 y=2x−5가 평행하다. P에서 그 직선에 내린 수선의 발은 H(4,3)이고 선분 PH의 길이는 √5이다.",
    "solutionImageCaption": "평행한 접선의 접점에서 목표 직선으로 내린 최단거리"
  },
  {
    "id": 13,
    "score": 4.6,
    "questionType": "객관식",
    "content": "정의역이 $\\{x\\mid-2\\lt x\\lt2\\}$인 함수 $y=f(x)$의 그래프가 그림과 같을 때, [보기]에서 옳은 것만을 있는 대로 고른 것은?<div class=\"question-note-box\"><strong>〈보기〉</strong><br>ㄱ. $\\lim_{x\\to0+}f(x)+\\lim_{x\\to-1-}f(x)=4$<br>ㄴ. 함수 $f(x)+f(-x)$는 $x=0$에서 연속이다.<br>ㄷ. 함수 $f(x)f(-x)$는 $x=1$에서 연속이다.</div>\n[그림: 정의역 $-2\\lt x\\lt 2$에서 $(-2,1)$(빈 원)과 $(-1,2)$(빈 원)을 잇는 선분, $(-1,0)$(색칠된 원)과 $(0,-1)$(색칠된 원)을 잇는 선분, $(0,2)$(빈 원)과 $(1,1)$(색칠된 원)을 잇는 선분, $(1,0)$(빈 원)과 $(2,-1)$(빈 원)을 잇는 선분으로 이루어진 함수 $y=f(x)$의 그래프가 그려져 있다.]",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. 그래프에서 $\\lim_{x\\to0+}f(x)=2$이고 $\\lim_{x\\to-1-}f(x)=2$이므로\n$\\lim_{x\\to0+}f(x)+\\lim_{x\\to-1-}f(x)=2+2=4$\n따라서 ㄱ은 옳다.\n\nㄴ. $x=0$에서의 우극한, 좌극한, 함숫값을 각각 구하면\n$\\lim_{x\\to0+}\\{f(x)+f(-x)\\}=2+(-1)=1$\n$\\lim_{x\\to0-}\\{f(x)+f(-x)\\}=-1+2=1$\n$f(0)+f(0)=-1+(-1)=-2$\n극한값과 함숫값이 서로 다르므로 $f(x)+f(-x)$는 $x=0$에서 불연속이다.\n따라서 ㄴ은 옳지 않다.\n\nㄷ. $x=1$에서의 우극한, 좌극한, 함숫값을 각각 구하면\n$\\lim_{x\\to1+}f(x)f(-x)=0\\cdot2=0$\n$\\lim_{x\\to1-}f(x)f(-x)=1\\cdot0=0$\n$f(1)f(-1)=1\\cdot0=0$\n세 값이 모두 $0$으로 같으므로 $f(x)f(-x)$는 $x=1$에서 연속이다.\n따라서 ㄷ은 옳다.\n\n그러므로 옳은 것은 ㄱ, ㄷ이다.\n따라서 정답은 ④이다.",
    "variantNote": "그래프의 구간별 선분 위치를 바꾸고 $x=0$, $x=1$에서의 연속성 판정 보기로 변경",
    "image": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q13-problem.svg",
    "imageAlt": "x가 −2와 2 사이인 네 선분을 잇지 않고 원문의 각 열린 점과 채운 점을 구분한다. x=−1, 0, 1에서 같은 x에 서로 다른 두 높이가 있으며 그중 실제 함수값만 채운다.",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q13-solution.svg",
    "solutionImageAlt": "합 u=f(x)+f(−x)는 0을 제외한 근방에서 1이지만 u(0)=−2이다. 곱 v=f(x)f(−x)는 짝함수이다. 1의 양쪽에서 0으로 가까워지며 v(1)=0이다.",
    "solutionImageCaption": "합과 곱이 각각 경계에서 연속인지 별도로 확인"
  },
  {
    "id": 14,
    "score": 4.6,
    "questionType": "객관식",
    "content": "최고차항의 계수가 $1$인 삼차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(5)$의 값은?<div class=\"question-note-box\"><strong>〈조건〉</strong><br>(가) 모든 실수 $x$에 대하여 $f(1+x)+f(1-x)=0$이다.<br>(나) 방정식 $f(x)=4(x-1)$의 서로 다른 실근의 개수는 $3$이다.<br>(다) 방정식 $|f(x)|=16$의 서로 다른 실근의 개수는 $4$이다.</div>",
    "choices": [
      "12",
      "16",
      "20",
      "24",
      "28"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 곡선 $y=f(x)$는 점 $(1,0)$에 대하여 대칭이므로 상수 $a$에 대하여\n$f(x)=(x-1)^3+a(x-1)$\n로 놓을 수 있다.\n\n조건 (나)에서 방정식 $(x-1)^3+a(x-1)=4(x-1)$, 즉\n$(x-1)\\{(x-1)^2+a-4\\}=0$\n의 서로 다른 실근의 개수가 $3$이어야 하므로\n$a-4\\lt0$\n$a\\lt4$\n\n조건 (다)에서 방정식 $|f(x)|=16$의 서로 다른 실근의 개수가 $4$이려면 함수 $f(x)$가 극값을 가지고 극댓값이 $16$, 극솟값이 $-16$이어야 한다.\n$f'(x)=3(x-1)^2+a=0$에서 $a\\lt0$이고\n$x-1=\\pm\\sqrt{-\\dfrac{a}{3}}$\n\n$x=1-\\sqrt{-\\dfrac{a}{3}}$에서 극댓값 $16$을 가지므로\n$\\left(-\\sqrt{-\\dfrac{a}{3}}\\right)^3+a\\left(-\\sqrt{-\\dfrac{a}{3}}\\right)=16$\n$2\\left(-\\dfrac{a}{3}\\right)\\sqrt{-\\dfrac{a}{3}}=16$\n$\\left(-\\dfrac{a}{3}\\right)^{\\dfrac{3}{2}}=8$\n$-\\dfrac{a}{3}=4$\n$a=-12$\n\n따라서 $f(x)=(x-1)^3-12(x-1)$이므로\n$f(5)=4^3-12\\times4=64-48=16$\n\n따라서 정답은 ②이다.",
    "variantNote": "원점 대칭 조건 → 점 $(1,0)$ 대칭 조건으로 변경하고 극값을 바꾸어 출제",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q14-solution.svg",
    "solutionImageAlt": "점 (1,0)에 대하여 대칭인 삼차함수에서 y=16이 x=−1,5, y=−16이 x=−3,3에서 만난다. x=−1과 3은 극점이다.",
    "solutionImageCaption": "높이 ±16에서 각각 한 접점과 한 교점이 생겨 총 네 해"
  },
  {
    "id": 15,
    "score": 4.6,
    "questionType": "객관식",
    "content": "최고차항의 계수가 $1$인 사차함수 $f(x)$에 대하여 도함수 $f'(x)$가 $x=1$에서 극값 $0$을 갖고, 방정식 $f'(x)=0$의 또 다른 실근이 $x=-2$이다. $f(0)=3$일 때, $f(2)$의 값은?",
    "choices": [
      "3",
      "5",
      "7",
      "9",
      "11"
    ],
    "answer": "⑤",
    "solution": "사차함수 $f(x)$의 최고차항의 계수가 $1$이므로 도함수 $f'(x)$는 최고차항의 계수가 $4$인 삼차함수이다.\n$f'(x)$가 $x=1$에서 극값 $0$을 가지므로 $f'(1)=0$이고 $f''(1)=0$이다.\n즉 $f'(x)$는 $(x-1)^2$을 인수로 가지며 $f'(-2)=0$이므로\n$f'(x)=4(x-1)^2(x+2)$\n$=4(x^2-2x+1)(x+2)$\n$=4x^3-12x+8$\n\n따라서 상수 $C$에 대하여\n$f(x)=x^4-6x^2+8x+C$\n\n$f(0)=3$이므로 $C=3$이다.\n그러므로 $f(2)$의 값은\n$f(2)=2^4-6\\times2^2+8\\times2+3$\n$=16-24+16+3=11$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "도함수 $f'(x)$의 극값과 근 조건을 구체화하고 $f(0)$에서 $f(2)$를 구하는 문제로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q15-solution.svg",
    "solutionImageAlt": "g=f′이다. 단순근 x=−2 앞뒤로 부호가 바뀌고 중근 x=1에서는 최솟값 0을 찍고 다시 양수가 된다.",
    "solutionImageCaption": "도함수는 x=−2에서 가로축을 지나고 x=1에서 접한다"
  },
  {
    "id": 16,
    "score": 4.8,
    "questionType": "객관식",
    "content": "닫힌구간 $[0,4]$에서 정의된 함수 $f(x)=x^3-3x^2+ax+b$의 최댓값이 $20$, 최솟값이 $-7$일 때, 두 상수 $a,b$에 대하여 $a+b$의 값은? (단, $a\\lt0$)",
    "choices": [
      "5",
      "7",
      "9",
      "11",
      "13"
    ],
    "answer": "④",
    "solution": "$f'(x)=3x^2-6x+a$에서 $a\\lt0$이므로 방정식 $f'(x)=0$은 음의 근 $\\alpha$와 $2$보다 큰 양의 근 $\\beta$를 갖는다.\n최댓값과 최솟값의 차는 $20-(-7)=27$이다.\n\n먼저 $\\beta\\ge4$인 경우, 즉 $a\\le-24$이면 닫힌구간 $[0,4]$에서 $f(x)$는 감소하므로\n$f(0)-f(4)=b-(b+16+4a)=-16-4a\\ge80\\ne27$\n이므로 조건을 만족시키지 않는다.\n\n다음으로 $2\\lt\\beta\\lt4$인 경우, 즉 $-24\\lt a\\lt0$이면 최솟값은 $f(\\beta)$이다.\n만약 $-4\\lt a\\lt0$이면 $f(4)-f(0)=16+4a\\gt0$이므로 최댓값은 $f(4)$가 된다. 그러나 $a\\lt0$에서 $f'(x)\\lt3x^2-6x$이므로\n$f(4)-f(\\beta)=\\displaystyle\\int_{\\beta}^{4}f'(x)\\,dx\\lt\\int_{2}^{4}(3x^2-6x)\\,dx=20\\lt27$\n이 되어 모순이다.\n\n따라서 $-24\\lt a\\le-4$이고 최댓값은 $f(0)=b=20$이다.\n$f'(\\beta)=3\\beta^2-6\\beta+a=0$에서 $a=6\\beta-3\\beta^2$이므로 이를 $f(\\beta)=-7$에 대입하면\n$\\beta^3-3\\beta^2+(6\\beta-3\\beta^2)\\beta+20=-7$\n$-2\\beta^3+3\\beta^2=-27$\n$2\\beta^3-3\\beta^2-27=0$\n$(\\beta-3)(2\\beta^2+3\\beta+9)=0$\n\n$\\beta$는 실수이므로 $\\beta=3$이고 $a=6(3)-3(3)^2=-9$이다.\n그러므로 $a+b=-9+20=11$이다.\n\n따라서 정답은 ④이다.",
    "variantNote": "최고차항이 음수이고 $a\\gt0$인 구간 $[1,5]$ → 최고차항이 양수이고 $a\\lt0$인 구간 $[0,4]$로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q16-solution.svg",
    "solutionImageAlt": "해를 대입한 f의 [0,4] 부분이다. x=0에서 20부터 감소하여 x=3에서 −7이고, 다시 증가하여 x=4에서 0이다.",
    "solutionImageCaption": "해의 실제 폐구간에서 왼쪽 끝점 최댓값과 내부 최솟값"
  },
  {
    "id": 17,
    "score": 3,
    "questionType": "단답형",
    "content": "함수 $f(x)=2x^2-5x+1$에 대하여 $x$의 값이 $-1$에서 $5$까지 변할 때의 평균변화율이 $x=k$에서의 미분계수와 같을 때, 상수 $k$의 값을 구하시오.",
    "choices": [],
    "answer": "2",
    "solution": "$x$의 값이 $-1$에서 $5$까지 변할 때의 평균변화율은\n$\\dfrac{f(5)-f(-1)}{5-(-1)}=\\dfrac{(50-25+1)-(2+5+1)}{6}$\n$=\\dfrac{26-8}{6}=3$\n\n$f'(x)=4x-5$이므로 $x=k$에서의 미분계수가 $3$이려면\n$4k-5=3$\n$4k=8$\n$k=2$\n\n따라서 구하는 값은 $2$이다.",
    "variantNote": "평균변화율 구간의 끝점을 구하는 문제 → 미분계수가 같아지는 지점 $k$를 구하는 문제",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q17-solution.svg",
    "solutionImageAlt": "A(−1,8), B(5,26)를 잇는 기울기 3의 할선과 T(2,−1)에서 기울기 3인 접선이 평행하다.",
    "solutionImageCaption": "두 끝점의 할선과 x=2에서의 평행한 접선"
  },
  {
    "id": 18,
    "score": 3,
    "questionType": "단답형",
    "content": "다항식 $x^8-2x^3+3x+1$을 $(x+1)^2$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(1)$의 값을 구하시오.",
    "choices": [],
    "answer": "-21",
    "solution": "다항식 $x^8-2x^3+3x+1$을 $(x+1)^2$으로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a,b$는 상수)라 하면\n$x^8-2x^3+3x+1=(x+1)^2Q(x)+ax+b$\n\n양변에 $x=-1$을 대입하면\n$1+2-3+1=-a+b$\n$-a+b=1$\n\n또 주어진 항등식의 양변을 $x$에 대하여 미분하면\n$8x^7-6x^2+3=2(x+1)Q(x)+(x+1)^2Q'(x)+a$\n\n양변에 $x=-1$을 대입하면\n$-8-6+3=a$\n$a=-11$\n\n$-a+b=1$에 $a=-11$을 대입하면 $b=-10$이므로\n$R(x)=-11x-10$\n\n따라서\n$R(1)=-11-10=-21$",
    "variantNote": "나누는 식을 $(x-1)^2$에서 $(x+1)^2$으로 바꾸고 $R(1)$을 구하도록 변경"
  },
  {
    "id": 19,
    "score": 4,
    "questionType": "단답형",
    "content": "곡선 $y=x^3-3x$에 접하고 직선 $x+9y-3=0$에 수직인 직선의 방정식이 $y=ax+b$일 때, $a+b^2$의 값을 구하시오.",
    "choices": [],
    "answer": "265",
    "solution": "직선 $x+9y-3=0$, 즉 $y=-\\dfrac{1}{9}x+\\dfrac{1}{3}$의 기울기가 $-\\dfrac{1}{9}$이므로 이 직선에 수직인 직선의 기울기는 $9$이다.\n따라서 $a=9$이다.\n\n곡선 $y=x^3-3x$에서 $y'=3x^2-3$이므로 접선의 기울기가 $9$가 되는 접점의 $x$좌표는\n$3x^2-3=9$\n$3x^2=12$\n$x^2=4$\n$x=\\pm2$\n\n$x=2$일 때 $y=2^3-3(2)=2$이므로 접선의 방정식은\n$y-2=9(x-2)$\n$y=9x-16$\n\n$x=-2$일 때 $y=(-2)^3-3(-2)=-2$이므로 접선의 방정식은\n$y+2=9(x+2)$\n$y=9x+16$\n\n두 경우 모두 $b=\\pm16$이므로 $b^2=256$이다.\n따라서\n$a+b^2=9+256=265$",
    "variantNote": "기울기를 직접 주는 조건 → 주어진 직선에 수직이라는 조건으로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q19-solution.svg",
    "solutionImageAlt": "접점은 (-2,-2)와 (2,2)이다. 두 접선은 기울기 9이고 절편은 ±16이다. 점선은 그 접선들과 수직인 발문의 직선이다.",
    "solutionImageCaption": "서로 평행하고 원점 대칭인 두 접선"
  },
  {
    "id": 20,
    "score": 4,
    "questionType": "단답형",
    "content": "극한값 $\\displaystyle\\lim_{x\\to2}\\dfrac{x^3+ax^2+bx+4}{x^2-4}=2$를 만족시키는 두 상수 $a,b$에 대하여 $a^2+b^2$의 값을 구하시오.",
    "choices": [],
    "answer": "65",
    "solution": "극한값이 존재하고 $x\\to2$일 때 분모가 $0$으로 가므로 분자도 $0$으로 가야 한다.\n$8+4a+2b+4=0$\n$4a+2b=-12$\n$b=-2a-6$\n\n이를 분자에 대입하여 인수분해하면\n$x^3+ax^2-(2a+6)x+4=(x-2)\\{x^2+(a+2)x-2\\}$\n\n주어진 극한식에 대입하면\n$\\displaystyle\\lim_{x\\to2}\\dfrac{(x-2)\\{x^2+(a+2)x-2\\}}{(x-2)(x+2)}$\n$=\\displaystyle\\lim_{x\\to2}\\dfrac{x^2+(a+2)x-2}{x+2}$\n$=\\dfrac{4+2(a+2)-2}{4}$\n$=\\dfrac{2a+6}{4}=2$\n\n따라서 $2a+6=8$에서 $a=1$이고 $b=-2(1)-6=-8$이다.\n그러므로 구하는 값은\n$a^2+b^2=1^2+(-8)^2=65$",
    "variantNote": "분자의 최고차항 계수와 극한 지점을 바꾸고 $a^2+b^2$을 구하도록 변경"
  },
  {
    "id": 21,
    "score": 4,
    "questionType": "서술형",
    "content": "[서술형 1] 함수 $f(x)=x^4-2x^3+x+1$에 대하여 닫힌구간 $[0,2]$에서 평균값 정리를 만족시키는 실수 $c$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{3}{2}$",
    "solution": "다항함수 $f(x)=x^4-2x^3+x+1$은 닫힌구간 $[0,2]$에서 연속이고 열린구간 $(0,2)$에서 미분가능하므로 평균값 정리에 의하여\n$\\dfrac{f(2)-f(0)}{2-0}=f'(c)$\n를 만족시키는 실수 $c$가 열린구간 $(0,2)$에 적어도 하나 존재한다.\n\n$f(0)=1$, $f(2)=16-16+2+1=3$이므로\n$\\dfrac{f(2)-f(0)}{2-0}=\\dfrac{3-1}{2}=1$\n\n또 $f'(x)=4x^3-6x^2+1$이므로\n$4c^3-6c^2+1=1$\n$4c^3-6c^2=0$\n$2c^2(2c-3)=0$\n\n따라서 $c=0$ 또는 $c=\\dfrac{3}{2}$이다.\n이때 $0\\lt c\\lt2$이어야 하므로 구하는 실수 $c$의 값은 $\\dfrac{3}{2}$이다.",
    "variantNote": "방정식이 유리수 근을 갖도록 사차함수를 재구성하고 구간 경계 근을 제외하는 판단 추가",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사4/q21-solution.svg",
    "solutionImageAlt": "구간 끝 A(0,1), B(2,3)를 이은 할선은 A에서도 접하지만 A는 열린구간 밖이다. 허용되는 접점 C는 x=3/2이다.",
    "solutionImageCaption": "할선의 기울기와 평행한 열린구간 내부 접선"
  },
  {
    "id": 22,
    "score": 6,
    "questionType": "서술형",
    "content": "[서술형 2] 함수 $f(x)$의 도함수가 $f'(x)=2x^2+3x-4$일 때, 극한값 $\\displaystyle\\lim_{n\\to\\infty}n\\left\\{f\\left(1+\\dfrac{2}{n}\\right)-f\\left(1-\\dfrac{3}{n}\\right)\\right\\}$을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "5",
    "solution": "$\\dfrac{1}{n}=h$로 놓으면 $n\\to\\infty$일 때 $h\\to0+$이므로 주어진 극한은\n$\\displaystyle\\lim_{h\\to0+}\\dfrac{f(1+2h)-f(1-3h)}{h}$\n$=\\displaystyle\\lim_{h\\to0+}\\dfrac{\\{f(1+2h)-f(1)\\}-\\{f(1-3h)-f(1)\\}}{h}$\n$=\\displaystyle\\lim_{h\\to0+}\\left\\{2\\cdot\\dfrac{f(1+2h)-f(1)}{2h}+3\\cdot\\dfrac{f(1-3h)-f(1)}{-3h}\\right\\}$\n\n함수 $f(x)$는 $x=1$에서 미분가능하므로\n$=2f'(1)+3f'(1)=5f'(1)$\n\n$f'(x)=2x^2+3x-4$에서\n$f'(1)=2(1)^2+3(1)-4=1$\n\n따라서 구하는 극한값은\n$5f'(1)=5\\times1=5$",
    "variantNote": "기준점과 증분의 계수($2 \\to 1$, $\\frac{3}{n}, \\frac{1}{n} \\to \\frac{2}{n}, \\frac{3}{n}$)를 변경"
  },
  {
    "id": 23,
    "score": 6,
    "questionType": "서술형",
    "content": "[서술형 3] 함수 $f(x)=\\begin{cases}x^3+ax+b&(x\\lt1)\\\\bx^2+3x+2&(x\\ge1)\\end{cases}$가 $x=1$에서 미분가능할 때, 두 상수 $a,b$의 값을 각각 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$a=4, b=2$",
    "solution": "함수 $f(x)$가 $x=1$에서 미분가능하면 $x=1$에서 연속이어야 하므로\n$\\lim_{x\\to1-}f(x)=\\lim_{x\\to1+}f(x)=f(1)$\n\n좌극한과 우극한, 함숫값을 각각 구하면\n$\\lim_{x\\to1-}f(x)=1+a+b$\n$\\lim_{x\\to1+}f(x)=f(1)=b+3+2=b+5$\n\n두 값이 같으므로\n$1+a+b=b+5$\n$a=4$\n\n또 $x=1$에서 미분가능하므로 좌미분계수와 우미분계수가 같아야 한다.\n$\\displaystyle\\lim_{x\\to1-}\\dfrac{f(x)-f(1)}{x-1}=\\lim_{x\\to1-}\\dfrac{(x^3+4x+b)-(5+b)}{x-1}$\n$=\\displaystyle\\lim_{x\\to1-}\\dfrac{x^3+4x-5}{x-1}$\n$=\\displaystyle\\lim_{x\\to1-}\\dfrac{(x-1)(x^2+x+5)}{x-1}$\n$=\\displaystyle\\lim_{x\\to1-}(x^2+x+5)=7$\n\n$\\displaystyle\\lim_{x\\to1+}\\dfrac{f(x)-f(1)}{x-1}=\\lim_{x\\to1+}\\dfrac{(bx^2+3x+2)-(b+5)}{x-1}$\n$=\\displaystyle\\lim_{x\\to1+}\\dfrac{b(x^2-1)+3(x-1)}{x-1}$\n$=\\displaystyle\\lim_{x\\to1+}\\{b(x+1)+3\\}=2b+3$\n\n좌미분계수와 우미분계수가 같으므로\n$2b+3=7$\n$2b=4$\n$b=2$\n\n따라서 $a=4, b=2$이다.",
    "variantNote": "구간 경계와 미지 계수의 위치를 변경 ($x=-1 \\to x=1$)"
  }
];
