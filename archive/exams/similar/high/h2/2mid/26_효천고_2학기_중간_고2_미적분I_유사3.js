window.examTitle = "26_효천고_2학기_중간_고2_미적분I_유사3";
window.examDisplayTitle = "";

window.questionBank = [
  {
    "id": 1,
    "score": 3.3,
    "questionType": "객관식",
    "content": "함수 $f(x)=2x^2+ax+1$의 $x=1$에서의 미분계수가 $9$일 때, 상수 $a$의 값은? [3.3점]",
    "choices": [
      "4",
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": "②",
    "solution": "함수 $f(x)=2x^2+ax+1$의 도함수를 구하면\n$f'(x)=4x+a$\n\n$x=1$에서의 미분계수가 $9$이므로\n$f'(1)=4+a=9$\n$a=5$\n\n따라서 정답은 ②이다.",
    "variantNote": "미분계수를 구하는 문제 → 미분계수 값을 주고 일차항의 계수를 구하는 문제"
  },
  {
    "id": 2,
    "score": 3.4,
    "questionType": "객관식",
    "content": "함수 $f(x)=\\begin{cases}2x+a&(x\\lt1)\\\\x^2+1&(x\\ge1)\\end{cases}$에 대하여 $\\displaystyle\\lim_{x\\to1-}f(x)=\\lim_{x\\to1+}f(x)+4$를 만족시킬 때, 상수 $a$의 값은? [3.4점]",
    "choices": [
      "-4",
      "0",
      "2",
      "4",
      "6"
    ],
    "answer": "④",
    "solution": "$x=1$에서의 좌극한을 구하면\n$\\displaystyle\\lim_{x\\to1-}f(x)=\\lim_{x\\to1-}(2x+a)$\n$=2+a$\n\n$x=1$에서의 우극한을 구하면\n$\\displaystyle\\lim_{x\\to1+}f(x)=\\lim_{x\\to1+}(x^2+1)$\n$=1^2+1=2$\n\n주어진 조건에 대입하면\n$2+a=2+4$\n$a=4$\n\n따라서 정답은 ④이다.",
    "variantNote": "좌극한과 우극한이 같다는 조건 → 좌극한과 우극한의 차 조건으로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q02-solution.svg",
    "solutionImageAlt": "x=1에서 왼쪽 가지는 높이 6의 빈 점으로 다가가고, 오른쪽 가지는 높이 2의 채운 점에서 시작한다.",
    "solutionImageCaption": "x=1에서 왼쪽 가지는 높이 6의 빈 점으로 다가가고, 오른쪽 가지는 높이 2의 채운 점에서 시작한다."
  },
  {
    "id": 3,
    "score": 3.5,
    "questionType": "객관식",
    "content": "극한값 $\\displaystyle\\lim_{x\\to2}\\dfrac{x-2}{\\sqrt{x+3}-\\sqrt{5}}$의 값은? [3.5점]",
    "choices": [
      "$\\dfrac{\\sqrt{5}}{2}$",
      "$\\sqrt{5}$",
      "$2\\sqrt{5}$",
      "$3\\sqrt{5}$",
      "$4\\sqrt{5}$"
    ],
    "answer": "③",
    "solution": "$x\\to2$일 때 분모와 분자가 모두 $0$으로 가므로 분모를 유리화한다.\n$\\displaystyle\\lim_{x\\to2}\\dfrac{x-2}{\\sqrt{x+3}-\\sqrt{5}}$\n$=\\lim_{x\\to2}\\dfrac{(x-2)(\\sqrt{x+3}+\\sqrt{5})}{(\\sqrt{x+3}-\\sqrt{5})(\\sqrt{x+3}+\\sqrt{5})}$\n$=\\lim_{x\\to2}\\dfrac{(x-2)(\\sqrt{x+3}+\\sqrt{5})}{x-2}$\n$=\\lim_{x\\to2}(\\sqrt{x+3}+\\sqrt{5})$\n$=2\\sqrt{5}$\n\n따라서 정답은 ③이다.",
    "variantNote": "분자 유리화 → 분모 유리화 형태 및 다른 극한 지점으로 변경"
  },
  {
    "id": 4,
    "score": 3.6,
    "questionType": "객관식",
    "content": "함수 $f(x)=\\begin{cases}3x^2+ax+1&(x\\lt a)\\\\x^2-3x+19&(x\\ge a)\\end{cases}$가 실수 전체의 집합에서 연속일 때, 모든 실수 $a$의 값의 합은? [3.6점]",
    "choices": [
      "-3",
      "-1",
      "1",
      "2",
      "5"
    ],
    "answer": "②",
    "solution": "$x\\ne a$인 모든 실수 $x$에서 함수 $f(x)$는 다항함수이므로 연속이다.\n따라서 $x=a$에서 연속이어야 하므로 좌극한과 우극한 및 함숫값이 같아야 한다.\n$\\displaystyle\\lim_{x\\to a-}f(x)=3a^2+a^2+1$\n$=4a^2+1$\n\n$\\displaystyle\\lim_{x\\to a+}f(x)=f(a)$\n$=a^2-3a+19$\n\n두 값이 같으므로\n$4a^2+1=a^2-3a+19$\n$3a^2+3a-18=0$\n$a^2+a-6=0$\n$(a+3)(a-2)=0$\n$a=-3$ 또는 $a=2$\n\n모든 실수 $a$의 값의 합은\n$-3+2=-1$\n\n따라서 정답은 ②이다.",
    "variantNote": "$x\\ne a, x=a$ 구간 분할 및 곱 구하기 → $x\\lt a, x\\ge a$ 구간 분할 및 합 구하기로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q04-solution.svg",
    "solutionImageAlt": "x축을 매개변수 a로 읽으면 두 곡선의 높이는 경계 x=a에서의 각각의 좌·우극한이다. 두 높이가 같아지는 a는 −3과 2이다.",
    "solutionImageCaption": "x축을 매개변수 a로 읽으면 두 곡선의 높이는 경계 x=a에서의 각각의 좌·우극한이다. 두 높이가 같아지는 a는 −3과 2이다."
  },
  {
    "id": 5,
    "score": 3.7,
    "questionType": "객관식",
    "content": "곡선 $y=x^3+ax^2+bx+1$ 위의 $x$좌표가 $1$인 점에서의 접선의 방정식이 $y=7x-4$일 때, 두 상수 $a, b$에 대하여 $ab$의 값은? [3.7점]",
    "choices": [
      "-6",
      "-2",
      "1",
      "2",
      "6"
    ],
    "answer": "①",
    "solution": "$f(x)=x^3+ax^2+bx+1$이라 하자.\n$x=1$에서의 접선의 방정식이 $y=7x-4$이므로 접점의 $y$좌표는\n$7\\times1-4=3$\n\n점 $(1, 3)$이 곡선 위의 점이므로\n$f(1)=1+a+b+1=3$\n$a+b=1$\n\n접선의 기울기가 $7$이므로 $f'(1)=7$이다.\n$f'(x)=3x^2+2ax+b$\n$f'(1)=3+2a+b=7$\n$2a+b=4$\n\n두 식을 연립하여 빼면\n$a=3, b=-2$\n\n따라서 구하는 값은\n$ab=3\\times(-2)=-6$\n\n따라서 정답은 ①이다.",
    "variantNote": "접점의 좌표와 기울기를 주는 조건 → 접선의 방정식을 주고 접점의 $y$좌표와 기울기를 추론하는 문제",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q05-solution.svg",
    "solutionImageAlt": "접선과 곡선은 점 (1,3)에서 만나고, 그 점에서 곡선의 기울기는 직선처럼 7이다.",
    "solutionImageCaption": "접선과 곡선은 점 (1,3)에서 만나고, 그 점에서 곡선의 기울기는 직선처럼 7이다."
  },
  {
    "id": 6,
    "score": 3.7,
    "questionType": "객관식",
    "content": "$k\\gt1$인 실수 $k$와 함수 $f(x)=x^3-6x^2+11x-4$에 대하여 닫힌구간 $[1, k]$에서 롤의 정리를 만족시키는 실수 $c$가 존재하도록 하는 모든 $k$의 값의 합은? [3.7점]",
    "choices": [
      "2",
      "3",
      "4",
      "5",
      "6"
    ],
    "answer": "④",
    "solution": "다항함수 $f(x)$는 닫힌구간 $[1, k]$에서 연속이고 열린구간 $(1, k)$에서 미분가능하므로 롤의 정리를 적용하려면 $f(1)=f(k)$여야 한다.\n$f(1)=1-6+11-4=2$\n\n따라서 $f(k)=2$를 풀면\n$k^3-6k^2+11k-4=2$\n$k^3-6k^2+11k-6=0$\n$(k-1)(k^2-5k+6)=0$\n$(k-1)(k-2)(k-3)=0$\n\n$k\\gt1$이므로 가능한 값은\n$k=2$ 또는 $k=3$\n\n구하는 모든 $k$의 값의 합은\n$2+3=5$\n\n따라서 정답은 ④이다.",
    "variantNote": "구간 $[-k, 0]$에서 $f(0)=0$ 이용 → 구간 $[1, k]$에서 인수정리를 이용한 방정식 풀이로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q06-solution.svg",
    "solutionImageAlt": "롤의 정리를 적용할 두 끝점의 높이는 같아야 한다. x=1의 높이와 같은 오른쪽 끝점은 2와 3이다.",
    "solutionImageCaption": "롤의 정리를 적용할 두 끝점의 높이는 같아야 한다. x=1의 높이와 같은 오른쪽 끝점은 2와 3이다."
  },
  {
    "id": 7,
    "score": 3.8,
    "questionType": "객관식",
    "content": "실수 $t$에 대하여 이차함수 $y=x^2-2x+3$의 그래프와 직선 $y=t$가 만나는 점의 개수를 $f(t)$라 하자. 함수 $g(x)=3x+a$에 대하여 함수 $f(x)g(x)$가 실수 전체의 집합에서 연속일 때, 상수 $a$의 값은? [3.8점]",
    "choices": [
      "-9",
      "-6",
      "-3",
      "3",
      "6"
    ],
    "answer": "②",
    "solution": "이차함수의 식을 변형하면\n$y=(x-1)^2+2$\n\n꼭짓점의 $y$좌표가 $2$이고 아래로 볼록하므로 직선 $y=t$와 만나는 점의 개수 $f(t)$는 다음과 같다.\n$f(t)=\\begin{cases}0&(t\\lt2)\\\\1&(t=2)\\\\2&(t\\gt2)\\end{cases}$\n\n함수 $f(x)g(x)$는 $x\\ne2$에서 연속이므로 $x=2$에서 연속이 되도록 하면 된다.\n$\\displaystyle\\lim_{x\\to2-}f(x)g(x)=0$\n$\\displaystyle\\lim_{x\\to2+}f(x)g(x)=2(6+a)$\n$f(2)g(2)=1\\times(6+a)=6+a$\n\n세 값이 모두 같아야 하므로\n$6+a=0$\n$a=-6$\n\n따라서 정답은 ②이다.",
    "variantNote": "유리함수와 수평선의 교점 개수 → 이차함수와 수평선의 교점 개수로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q07-solution.svg",
    "solutionImageAlt": "포물선과 수평선의 교점 수는 높이 2 바로 아래에서 0, 정확히 2에서 1, 바로 위에서 2로 달라진다.",
    "solutionImageCaption": "포물선과 수평선의 교점 수는 높이 2 바로 아래에서 0, 정확히 2에서 1, 바로 위에서 2로 달라진다."
  },
  {
    "id": 8,
    "score": 3.9,
    "questionType": "객관식",
    "content": "함수 $f(x)=mx-2$에 대하여 $\\displaystyle\\lim_{x\\to a}\\dfrac{f(3x-2a)+f(a)-8}{x-a}=18$일 때, $f(a+1)$의 값은? (단, $m, a$는 상수이다.) [3.9점]",
    "choices": [
      "5",
      "6",
      "10",
      "13",
      "14"
    ],
    "answer": "③",
    "solution": "$x\\to a$일 때 분모가 $0$으로 가고 극한값이 존재하므로 분자도 $0$으로 가야 한다.\n$f(a)+f(a)-8=0$\n$f(a)=4$\n\n$f(x)=mx-2$에 대입하면\n$ma-2=4$\n$ma=6$\n\n주어진 식의 분자를 정리하면\n$f(3x-2a)+f(a)-8$\n$=m(3x-2a)-2+4-8$\n$=3mx-2ma-6$\n$=3mx-12-6$\n$=3mx-18$\n$=3m(x-a)$\n\n따라서 극한값은\n$\\displaystyle\\lim_{x\\to a}\\dfrac{3m(x-a)}{x-a}=3m=18$\n$m=6$\n\n$ma=6$이므로 $a=1$이다.\n그러므로 구하는 값은\n$f(a+1)=f(2)$\n$=6\\times2-2$\n$=10$\n\n따라서 정답은 ③이다.",
    "variantNote": "$h\\to0$ 꼴의 극한 → $x\\to a$ 꼴의 극한으로 표현 변경"
  },
  {
    "id": 9,
    "score": 4,
    "questionType": "객관식",
    "content": "닫힌구간 $[-1, 3]$에서 정의된 함수 $f(x)$가 $\\displaystyle f(x)=\\lim_{t\\to\\infty}\\dfrac{tx^2-(4t-2)x+5}{t+1}$이다. 함수 $f(x)$의 최댓값과 최솟값의 곱은? [4점]",
    "choices": [
      "-20",
      "-15",
      "1",
      "10",
      "12"
    ],
    "answer": "①",
    "solution": "분자와 분모를 $t$로 나누어 극한을 구하면\n$f(x)=\\displaystyle\\lim_{t\\to\\infty}\\dfrac{x^2-\\left(4-\\dfrac{2}{t}\\right)x+\\dfrac{5}{t}}{1+\\dfrac{1}{t}}$\n$=x^2-4x$\n$=(x-2)^2-4$\n\n아래로 볼록한 이차함수이므로 구간 $[-1, 3]$에서 $x=2$일 때 최솟값 $-4$를 갖는다.\n구간의 양 끝점에서의 함숫값을 구하면\n$f(-1)=(-1)^2-4(-1)=5$\n$f(3)=3^2-4(3)=-3$\n\n따라서 최댓값은 $5$이다.\n최댓값과 최솟값의 곱은\n$5\\times(-4)=-20$\n\n따라서 정답은 ①이다.",
    "variantNote": "위로 볼록한 함수의 극한 표현 → 아래로 볼록한 이차식 극한 표현 및 구간 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q09-solution.svg",
    "solutionImageAlt": "극한으로 얻은 포물선은 닫힌구간 [−1,3]에서 왼쪽 끝점이 가장 높고, 꼭짓점이 가장 낮다.",
    "solutionImageCaption": "극한으로 얻은 포물선은 닫힌구간 [−1,3]에서 왼쪽 끝점이 가장 높고, 꼭짓점이 가장 낮다."
  },
  {
    "id": 10,
    "score": 4.1,
    "questionType": "객관식",
    "content": "다항함수 $f(x)$가 다음 조건을 만족시킬 때, $f(2)$의 값은? [4.1점]<div class=\"question-note-box\"><strong>〈조건〉</strong><br>(가) $\\displaystyle\\lim_{x\\to\\infty}\\dfrac{f(x)-2x^3}{x^2}=3$<br>(나) $\\displaystyle\\lim_{x\\to1}\\dfrac{f(x)}{x-1}=4$</div>",
    "choices": [
      "7",
      "9",
      "12",
      "15",
      "25"
    ],
    "answer": "④",
    "solution": "조건 (가)에서 극한값이 $3$이므로 $f(x)-2x^3$은 최고차항이 $3x^2$인 이차식이다.\n따라서 상수 $a, b$에 대하여\n$f(x)=2x^3+3x^2+ax+b$\n\n조건 (나)에서 $x\\to1$일 때 분모가 $0$으로 가고 극한값이 존재하므로 분자도 $0$으로 가야 한다.\n$f(1)=2+3+a+b=0$\n$a+b=-5$\n\n또한 미분계수의 정의에 의해\n$\\displaystyle\\lim_{x\\to1}\\dfrac{f(x)-f(1)}{x-1}=f'(1)=4$\n\n$f'(x)=6x^2+6x+a$이므로\n$f'(1)=6+6+a=4$\n$a=-8$\n\n$a+b=-5$에 대입하면 $b=3$이므로\n$f(x)=2x^3+3x^2-8x+3$\n\n구하는 값은\n$f(2)=2(8)+3(4)-8(2)+3$\n$=16+12-16+3$\n$=15$\n\n따라서 정답은 ④이다.",
    "variantNote": "이중근 조건으로 이차함수 결정 → 일차 인수와 미분계수 조건으로 삼차함수 결정"
  },
  {
    "id": 11,
    "score": 4.3,
    "questionType": "객관식",
    "content": "다음 그림과 같이 직선 $y=\\dfrac{1}{3}x+2$ 위의 두 점 $A(0, 2)$, $P\\left(t, \\dfrac{1}{3}t+2\\right)$ ($t\\gt0$)이 있다. 점 $P$를 지나고 직선 $y=\\dfrac{1}{3}x+2$에 수직인 직선이 $x$축과 만나는 점을 $Q$라고 할 때, 극한값 $\\displaystyle\\lim_{t\\to\\infty}\\dfrac{\\overline{AP}^{\\,2}}{\\overline{AQ}^{\\,2}}$의 값은? [4.3점]\n[그림: 좌표평면에서 y축 위의 점 A(0, 2)를 지나는 직선 y=1/3 x+2 위의 제1사분면의 점 P와, 점 P를 지나고 이 직선에 수직인 직선이 x축과 만나는 점 Q, 선분 AQ를 나타낸 그림]",
    "choices": [
      "$\\dfrac{1}{10}$",
      "$\\dfrac{1}{9}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{9}{10}$"
    ],
    "answer": "⑤",
    "solution": "직선 $AP$의 기울기가 $\\dfrac{1}{3}$이므로 점 $P$를 지나고 직선 $AP$에 수직인 직선의 기울기는 $-3$이다.\n수직인 직선의 방정식은\n$y-\\left(\\dfrac{1}{3}t+2\\right)=-3(x-t)$\n\n점 $Q$는 이 직선이 $x$축과 만나는 점이므로 $y=0$을 대입하면\n$-\\left(\\dfrac{1}{3}t+2\\right)=-3(x-t)$\n$x-t=\\dfrac{1}{9}t+\\dfrac{2}{3}$\n$x=\\dfrac{10}{9}t+\\dfrac{2}{3}$\n\n따라서 점 $Q$의 좌표는 $\\left(\\dfrac{10}{9}t+\\dfrac{2}{3}, 0\\right)$이다.\n두 점 사이의 거리 공식을 이용하여 $\\overline{AP}^{\\,2}$과 $\\overline{AQ}^{\\,2}$을 구하면\n$\\overline{AP}^{\\,2}=t^2+\\left(\\dfrac{1}{3}t\\right)^2=\\dfrac{10}{9}t^2$\n$\\overline{AQ}^{\\,2}=\\left(\\dfrac{10}{9}t+\\dfrac{2}{3}\\right)^2+4$\n\n분자와 분모를 $t^2$으로 나누어 $t\\to\\infty$일 때의 극한값을 구하면\n$\\displaystyle\\lim_{t\\to\\infty}\\dfrac{\\overline{AP}^{\\,2}}{\\overline{AQ}^{\\,2}}=\\dfrac{\\dfrac{10}{9}}{\\left(\\dfrac{10}{9}\\right)^2}$\n$=\\dfrac{9}{10}$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "$x$축 위의 점 $A$와 $y$축 교점 $Q$ → $y$축 위의 점 $A$와 $x$축 교점 $Q$로 좌표축 역할 변경",
    "image": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q11-problem.svg",
    "imageAlt": "직선 위의 A와 P를 표시했다. P에서 직각을 이루는 직선이 x축과 Q에서 만나며, A와 Q를 선분으로 이었다.",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q11-solution.svg",
    "solutionImageAlt": "한 예에서 P와 Q의 좌표를 읽는다. AP의 가로 차이는 t이지만 AQ의 가로 차이는 Q의 x좌표이며, 두 거리의 제곱은 다른 최고차항을 갖는다.",
    "solutionImageCaption": "한 예에서 P와 Q의 좌표를 읽는다. AP의 가로 차이는 t이지만 AQ의 가로 차이는 Q의 x좌표이며, 두 거리의 제곱은 다른 최고차항을 갖는다."
  },
  {
    "id": 12,
    "score": 4.5,
    "questionType": "객관식",
    "content": "포물선 $y=x^2-2x+3$ 위의 점과 직선 $y=2x+k$ 사이의 거리의 최솟값이 $\\sqrt{5}$일 때, 상수 $k$의 값은? (단, 포물선과 직선은 만나지 않는다.) [4.5점]",
    "choices": [
      "-12",
      "-6",
      "-2",
      "-1",
      "4"
    ],
    "answer": "②",
    "solution": "포물선 위의 점에서의 접선이 직선 $y=2x+k$와 평행할 때 거리가 최소가 된다.\n$y'=2x-2=2$에서 $x=2$이므로 접점의 좌표는 $P(2, 3)$이다.\n\n점 $P(2, 3)$에서의 접선의 방정식은 $y=2x-1$이다.\n포물선 $y=x^2-2x+3$은 아래로 볼록하므로 직선 $y=2x+k$가 포물선과 만나지 않으려면 접선보다 아래쪽에 있어야 한다.\n즉, $k\\lt-1$이어야 한다.\n\n점 $P(2, 3)$에서 직선 $2x-y+k=0$까지의 거리가 $\\sqrt{5}$이므로\n$\\dfrac{|2(2)-3+k|}{\\sqrt{2^2+(-1)^2}}=\\sqrt{5}$\n$\\dfrac{|k+1|}{\\sqrt{5}}=\\sqrt{5}$\n$|k+1|=5$\n$k=4$ 또는 $k=-6$\n\n$k\\lt-1$이므로 구하는 값은 $k=-6$이다.\n\n따라서 정답은 ②이다.",
    "variantNote": "두 도형 사이의 최소 거리를 구하는 문제 → 최소 거리를 주고 직선의 $y$절편을 역산하는 문제",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q12-solution.svg",
    "solutionImageAlt": "직선과 평행한 포물선의 접선은 P에서 닿는다. 접선 아래의 외부 직선까지 내린 수선 PH가 가장 짧다.",
    "solutionImageCaption": "직선과 평행한 포물선의 접선은 P에서 닿는다. 접선 아래의 외부 직선까지 내린 수선 PH가 가장 짧다."
  },
  {
    "id": 13,
    "score": 4.7,
    "questionType": "객관식",
    "content": "다항식 $(x^2+1)(x^2+ax)+4$를 $(x-1)^2$으로 나누었을 때의 나머지를 $R(x)$라 하자. $R(x)$가 $x-2$로 나누어떨어질 때, $R(a+2)$의 값은? (단, $a$는 상수이다.) [4.7점]",
    "choices": [
      "-4",
      "0",
      "4",
      "8",
      "12"
    ],
    "answer": "③",
    "solution": "$P(x)=(x^2+1)(x^2+ax)+4$라 하자.\n$P(x)$를 $(x-1)^2$으로 나눈 몫을 $Q(x)$라 하면 나머지 $R(x)$는 일차 이하의 다항식이므로 상수 $p, q$에 대하여\n$P(x)=(x-1)^2Q(x)+p(x-1)+q$\n\n양변에 $x=1$을 대입하면\n$q=P(1)=2(1+a)+4=2a+6$\n\n양변을 $x$에 대하여 미분하면\n$P'(x)=2(x-1)Q(x)+(x-1)^2Q'(x)+p$\n$P'(x)=2x(x^2+ax)+(x^2+1)(2x+a)$\n\n$x=1$을 대입하면\n$p=P'(1)=2(1+a)+2(2+a)=4a+6$\n\n따라서 $R(x)=(4a+6)(x-1)+2a+6$이다.\n$R(x)$가 $x-2$로 나누어떨어지므로 $R(2)=0$이다.\n$R(2)=(4a+6)+2a+6=6a+12=0$\n$a=-2$\n\n$a=-2$를 대입하면\n$R(x)=-2(x-1)+2=-2x+4$\n\n그러므로 구하는 값은\n$R(a+2)=R(0)=4$\n\n따라서 정답은 ③이다.",
    "variantNote": "나머지가 나누는 식의 일차 인수로 나누어떨어지는 조건 → 나머지 $R(x)$가 별도의 일차식 $x-2$로 나누어떨어지는 조건으로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q13-solution.svg",
    "solutionImageAlt": "나머지 직선은 x=1에서 원래 다항식과 같은 값과 같은 기울기를 갖는다. 또한 x=2에서 0이 된다.",
    "solutionImageCaption": "나머지 직선은 x=1에서 원래 다항식과 같은 값과 같은 기울기를 갖는다. 또한 x=2에서 0이 된다."
  },
  {
    "id": 14,
    "score": 4.8,
    "questionType": "객관식",
    "content": "$x\\gt-2$인 모든 실수 $x$에서 연속인 함수 $f(x)$가 $x\\gt-2$인 모든 실수 $x$에 대하여 $(\\sqrt{x+2}-2)f(x)=x^2+ax+b$를 만족시키고 $f(-1)=-3$일 때, $f(2)$의 값은? (단, $a, b$는 상수이다.) [4.8점]",
    "choices": [
      "-8",
      "0",
      "4",
      "8",
      "16"
    ],
    "answer": "④",
    "solution": "주어진 등식의 양변에 $x=-1$을 대입하면\n$(\\sqrt{1}-2)f(-1)=(-1)^2-a+b$\n$(-1)(-3)=1-a+b$\n$-a+b=2$\n\n$x=2$일 때 좌변의 $\\sqrt{x+2}-2$가 $0$이므로 우변도 $0$이어야 한다.\n$4+2a+b=0$\n\n두 식을 연립하여 풀면\n$3a=-6$\n$a=-2, b=0$\n\n따라서 $x\\ne2$일 때 $f(x)$는\n$f(x)=\\dfrac{x^2-2x}{\\sqrt{x+2}-2}$\n$=\\dfrac{x(x-2)(\\sqrt{x+2}+2)}{(\\sqrt{x+2}-2)(\\sqrt{x+2}+2)}$\n$=\\dfrac{x(x-2)(\\sqrt{x+2}+2)}{x-2}$\n$=x(\\sqrt{x+2}+2)$\n\n함수 $f(x)$는 $x=2$에서 연속이므로\n$f(2)=\\displaystyle\\lim_{x\\to2}x(\\sqrt{x+2}+2)$\n$=2(\\sqrt{4}+2)=8$\n\n따라서 정답은 ④이다.",
    "variantNote": "정의역과 근호 안의 식 변경 및 함숫값 조건이 주어지는 지점 이동",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q14-solution.svg",
    "solutionImageAlt": "유리화한 식은 x=2를 제외한 주변에서 원래 함수와 같다. f가 연속이므로 x=2에서도 접근하는 높이를 채운다.",
    "solutionImageCaption": "유리화한 식은 x=2를 제외한 주변에서 원래 함수와 같다. f가 연속이므로 x=2에서도 접근하는 높이를 채운다."
  },
  {
    "id": 15,
    "score": 4.8,
    "questionType": "객관식",
    "content": "두 함수 $f(x)=|x-2|$, $g(x)=\\begin{cases}x+2&(x\\lt0)\\\\x^3+ax^2+bx+c&(x\\ge0)\\end{cases}$에 대하여 함수 $f(x)g(x)$가 실수 전체의 집합에서 미분가능할 때, 세 상수 $a, b, c$에 대하여 $a-b+c$의 값은? [4.8점]",
    "choices": [
      "-6",
      "-3",
      "-2",
      "0",
      "1"
    ],
    "answer": "③",
    "solution": "$h(x)=|x-2|g(x)$라 하자.\n함수 $h(x)$가 실수 전체의 집합에서 미분가능하므로 $x=0$에서 연속이어야 한다.\n$\\displaystyle\\lim_{x\\to0-}h(x)=2\\times2=4$\n$h(0)=2c$\n\n따라서 $2c=4$이므로 $c=2$이다.\n\n$x=0$에서 미분가능해야 하므로 좌미분계수와 우미분계수가 같아야 한다.\n$x\\lt0$일 때 $h(x)=(2-x)(x+2)=4-x^2$이므로\n$h'(x)=-2x$\n$\\displaystyle\\lim_{x\\to0-}h'(x)=0$\n\n$0\\lt x\\lt2$일 때 $h(x)=(2-x)(x^3+ax^2+bx+2)$이므로\n$h'(x)=-(x^3+ax^2+bx+2)+(2-x)(3x^2+2ax+b)$\n$\\displaystyle\\lim_{x\\to0+}h'(x)=-2+2b$\n\n따라서 $-2+2b=0$이므로 $b=1$이다.\n\n한편, $x=2$에서 $|x-2|$의 좌미분계수와 우미분계수가 다르므로 $h(x)$가 $x=2$에서 미분가능하려면 $g(2)=0$이어야 한다.\n$g(2)=8+4a+2(1)+2=4a+12=0$\n$a=-3$\n\n그러므로 구하는 값은\n$a-b+c=-3-1+2=-2$\n\n따라서 정답은 ③이다.",
    "variantNote": "절댓값의 중심과 경계 구간 식 변경 및 구하는 대상을 $a-b+c$로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q15-solution.svg",
    "solutionImageAlt": "x=0에서 왼쪽과 오른쪽 조각은 높이 4와 기울기 0을 공유한다. x=2에서는 g(2)=0이므로 절댓값 부호가 바뀌어도 곱은 수평으로 이어진다.",
    "solutionImageCaption": "x=0에서 왼쪽과 오른쪽 조각은 높이 4와 기울기 0을 공유한다. x=2에서는 g(2)=0이므로 절댓값 부호가 바뀌어도 곱은 수평으로 이어진다."
  },
  {
    "id": 16,
    "score": 4.9,
    "questionType": "객관식",
    "content": "다항함수 $f(x)$가 $\\displaystyle\\lim_{x\\to1}\\dfrac{f(x)}{x-1}=4$, $\\displaystyle\\lim_{x\\to0}\\dfrac{f(x)-1}{x}=3$을 만족시킬 때, 극한값 $\\displaystyle\\lim_{x\\to0}\\dfrac{f(f(x))}{x^2+2x}$의 값은? [4.9점]",
    "choices": [
      "2",
      "3",
      "4",
      "6",
      "12"
    ],
    "answer": "④",
    "solution": "주어진 두 극한에서 분모가 $0$으로 가고 극한값이 존재하므로 분자도 $0$으로 가야 한다.\n$f(1)=0, f(0)=1$\n\n또한 미분계수의 정의에 의해 $f'(0)=3\\ne0$이므로 $x=0$에 가까운 $x\\ne0$에 대하여 $f(x)\\ne1$이다.\n주어진 식을 변형하면\n$\\displaystyle\\dfrac{f(f(x))}{x^2+2x}=\\dfrac{f(f(x))}{f(x)-1}\\cdot\\dfrac{f(x)-1}{x}\\cdot\\dfrac{1}{x+2}$\n\n$x\\to0$일 때 $f(x)\\to1$이므로 $u=f(x)$라 두면 $u\\to1$이다.\n따라서 각 부분의 극한값을 구하면\n$\\displaystyle\\lim_{x\\to0}\\dfrac{f(f(x))}{f(x)-1}=\\lim_{u\\to1}\\dfrac{f(u)}{u-1}=4$\n$\\displaystyle\\lim_{x\\to0}\\dfrac{f(x)-1}{x}=3$\n$\\displaystyle\\lim_{x\\to0}\\dfrac{1}{x+2}=\\dfrac{1}{2}$\n\n그러므로 구하는 극한값은\n$4\\times3\\times\\dfrac{1}{2}=6$\n\n따라서 정답은 ④이다.",
    "variantNote": "함수의 값이 $0$으로 모이는 합성 극한 → 함숫값 $f(0)=1$을 거쳐 $f(1)=0$으로 가는 합성 극한으로 변경"
  },
  {
    "id": 17,
    "score": 5,
    "questionType": "객관식",
    "content": "$-2\\lt x\\lt2$에서 정의된 함수 $y=f(x)$의 그래프가 그림과 같을 때, 보기에서 옳은 것만을 있는 대로 고른 것은? (단, $f^{-1}(x)$는 함수 $f(x)$의 역함수이다.) [5점]\n[그림: -2<x<2에서 정의된 함수 y=f(x)의 그래프. (-2, 2) 열린점과 (-1, 1) 열린점을 잇는 선분, (-1, 0) 닫힌점과 (0, 1) 닫힌점을 잇는 선분, (0, -1) 열린점과 (1, -2) 열린점을 잇는 선분, (1, -1) 닫힌점과 (2, 0) 열린점을 잇는 선분으로 이루어져 있음]\n<div class=\"question-note-box\"><strong>〈보기〉</strong><br>ㄱ. $\\displaystyle\\lim_{x\\to0+}f(x)=-1$<br>ㄴ. $\\displaystyle\\lim_{x\\to1-}f^{-1}(x)=0$<br>ㄷ. $\\displaystyle\\lim_{x\\to a-}f^{-1}(x)+\\lim_{x\\to a+}f^{-1}(x)=-1$을 만족시키는 실수 $a$는 오직 하나 존재한다.</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. $0\\lt x\\lt1$인 구간에서 함수 $y=f(x)$의 그래프는 $(0, -1)$의 열린점에서 $(1, -2)$의 열린점으로 이어지는 선분이므로\n$\\displaystyle\\lim_{x\\to0+}f(x)=-1$\n따라서 ㄱ은 옳다.\n\nㄴ. $y=f(x)$의 그래프에서 치역이 $[0, 1]$인 부분은 $-1\\le x\\le0$에서 $(-1, 0)$과 $(0, 1)$을 잇는 선분이다.\n함숫값 $y$가 $1$보다 작은 쪽에서 $1$에 가까워질 때 $x$좌표는 $0$에 가까워지므로\n$\\displaystyle\\lim_{x\\to1-}f^{-1}(x)=0$\n따라서 ㄴ은 옳다.\n\nㄷ. 함수 $f(x)$의 그래프를 직선 $y=x$에 대하여 대칭이동하면 $f^{-1}(x)$는 $-2\\lt x\\lt2$에서 다음과 같이 나타난다.\n$f^{-1}(x)=\\begin{cases}-x-1&(-2\\lt x\\lt-1)\\\\x+2&(-1\\le x\\lt0)\\\\x-1&(0\\le x\\le1)\\\\-x&(1\\lt x\\lt2)\\end{cases}$\n\n$a=\\dfrac{1}{2}$일 때 $f^{-1}(x)$는 $x=\\dfrac{1}{2}$에서 연속이므로\n$\\displaystyle\\lim_{x\\to\\dfrac{1}{2}-}f^{-1}(x)+\\lim_{x\\to\\dfrac{1}{2}+}f^{-1}(x)=-\\dfrac{1}{2}+\\left(-\\dfrac{1}{2}\\right)=-1$\n\n또한 $a=1$일 때\n$\\displaystyle\\lim_{x\\to1-}f^{-1}(x)+\\lim_{x\\to1+}f^{-1}(x)=0+(-1)=-1$\n\n따라서 조건을 만족시키는 실수 $a$는 $\\dfrac{1}{2}$과 $1$로 $2$개 존재하므로 ㄷ은 옳지 않다.\n\n옳은 것은 ㄱ, ㄴ이므로 정답은 ③이다.",
    "variantNote": "구간별 일대일대응 함수 그래프와 역함수의 극한 및 불연속점에서의 극한 합 조건 변경",
    "image": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q17-problem.svg",
    "imageAlt": "정의역 −2<x<2에서 네 선분의 열린 끝점과 닫힌 끝점을 구별해 표시했다.",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q17-solution.svg",
    "solutionImageAlt": "위는 주어진 함수, 아래는 좌표를 바꾼 역함수이다. 역함수에서 x=1의 왼쪽 극한은 0이고 오른쪽 극한은 −1이다.",
    "solutionImageCaption": "위는 주어진 함수, 아래는 좌표를 바꾼 역함수이다. 역함수에서 x=1의 왼쪽 극한은 0이고 오른쪽 극한은 −1이다."
  },
  {
    "id": 18,
    "score": 3,
    "questionType": "단답형",
    "content": "두 함수 $f(x), g(x)$에 대하여 $\\displaystyle\\lim_{x\\to1}f(x)=4$, $\\displaystyle\\lim_{x\\to1}\\dfrac{f(x)+g(x)}{f(x)-1}=2$일 때, 극한값 $\\displaystyle\\lim_{x\\to1}\\{3f(x)-2g(x)\\}$를 구하시오. [3점]",
    "choices": [],
    "answer": "8",
    "solution": "$\\displaystyle\\lim_{x\\to1}f(x)=4$이고 $\\displaystyle\\lim_{x\\to1}\\dfrac{f(x)+g(x)}{f(x)-1}=2$이므로 $\\displaystyle\\lim_{x\\to1}g(x)$의 값이 존재한다.\n$\\displaystyle\\lim_{x\\to1}g(x)=a$라 하면 극한의 성질에 의해\n$\\dfrac{4+a}{4-1}=2$\n$4+a=6$\n$a=2$\n\n따라서 구하는 극한값은\n$\\displaystyle\\lim_{x\\to1}\\{3f(x)-2g(x)\\}=3(4)-2(2)$\n$=12-4=8$\n\n따라서 구하는 값은 $8$이다.",
    "variantNote": "곱의 극한 조건 → 몫의 극한 조건으로 변경"
  },
  {
    "id": 19,
    "score": 3,
    "questionType": "단답형",
    "content": "함수 $y=(2x-1)(x^2+3x-2)$의 도함수를 구하시오. [3점]",
    "choices": [],
    "answer": "$6x^2+10x-7$",
    "solution": "곱의 미분법을 적용하면\n$y'=2(x^2+3x-2)+(2x-1)(2x+3)$\n$=(2x^2+6x-4)+(4x^2+4x-3)$\n$=6x^2+10x-7$\n\n따라서 구하는 도함수는 $6x^2+10x-7$이다.",
    "variantNote": "짝수차 다항식의 곱 → 일차식과 이차식의 곱의 도함수 계산으로 변경"
  },
  {
    "id": 20,
    "score": 5,
    "questionType": "서술형",
    "content": "[서술형 1] 실수 전체의 집합에서 미분가능하고 다음 조건을 만족시키는 모든 함수 $f(x)$에 대하여 $f(3)$의 최댓값을 구하는 과정을 서술하시오. [5점]<div class=\"question-note-box\"><strong>〈조건〉</strong><br>(가) $f(-1)=5$<br>(나) $-1\\lt x\\lt3$인 모든 실수 $x$에 대하여 $f'(x)\\le3$이다.</div>",
    "choices": [],
    "answer": "17",
    "solution": "함수 $f(x)$는 실수 전체의 집합에서 미분가능하므로 닫힌구간 $[-1, 3]$에서 연속이고 열린구간 $(-1, 3)$에서 미분가능하다.\n평균값 정리에 의하여 다음을 만족시키는 $c\\in(-1, 3)$가 존재한다.\n$\\dfrac{f(3)-f(-1)}{3-(-1)}=f'(c)$\n\n조건 (가), (나)에 의해 $f(-1)=5$이고 $f'(c)\\le3$이므로\n$\\dfrac{f(3)-5}{4}\\le3$\n$f(3)-5\\le12$\n$f(3)\\le17$\n\n한편, 함수 $f(x)=3x+8$은 실수 전체의 집합에서 미분가능하고 $f(-1)=5$, $f'(x)=3\\le3$이므로 주어진 조건을 모두 만족시킨다.\n이때 $f(3)=17$이다.\n\n따라서 $f(3)$의 최댓값은 $17$이다.",
    "variantNote": "도함수의 하한 조건과 최솟값 → 도함수의 상한 조건과 최댓값으로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q20-solution.svg",
    "solutionImageAlt": "A에서 시작하는 기울기 3의 직선이 허용되는 최대 증가량을 이룬다. x=3에서 이 직선의 높이는 17이다.",
    "solutionImageCaption": "A에서 시작하는 기울기 3의 직선이 허용되는 최대 증가량을 이룬다. x=3에서 이 직선의 높이는 17이다."
  },
  {
    "id": 21,
    "score": 6,
    "questionType": "서술형",
    "content": "[서술형 2] 함수 $f(x)=\\begin{cases}ax+b&(|x|\\ge2)\\\\\\dfrac{(x+1)(|x|-2)}{x^2-4}&(|x|\\lt2)\\end{cases}$가 실수 전체의 집합에서 연속일 때, 두 상수 $a, b$에 대하여 $8a+12b$의 값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "5",
    "solution": "$|x|\\lt2$일 때 $x^2-4=|x|^2-4=(|x|-2)(|x|+2)$이므로\n$f(x)=\\dfrac{(x+1)(|x|-2)}{(|x|-2)(|x|+2)}=\\dfrac{x+1}{|x|+2}$\n\n함수 $f(x)$가 $x=2$에서 연속이어야 하므로 $\\displaystyle\\lim_{x\\to2-}f(x)=f(2)$이다.\n$\\dfrac{2+1}{2+2}=2a+b$\n$2a+b=\\dfrac{3}{4}$\n\n함수 $f(x)$가 $x=-2$에서 연속이어야 하므로 $\\displaystyle\\lim_{x\\to-2+}f(x)=f(-2)$이다.\n$\\dfrac{-2+1}{2+2}=-2a+b$\n$-2a+b=-\\dfrac{1}{4}$\n\n두 식을 더하면\n$2b=\\dfrac{1}{2}$\n$b=\\dfrac{1}{4}$\n\n$2a+\\dfrac{1}{4}=\\dfrac{3}{4}$에서 $a=\\dfrac{1}{4}$이다.\n\n따라서 구하는 값은\n$8a+12b=8\\left(\\dfrac{1}{4}\\right)+12\\left(\\dfrac{1}{4}\\right)=2+3=5$\n\n따라서 구하는 값은 $5$이다.",
    "variantNote": "좌우 대칭식($a=0$) → 비대칭 분자 인수 추가로 $a\\ne0$인 연립방정식 풀이로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q21-solution.svg",
    "solutionImageAlt": "가운데 유리식의 두 끝에서 다가가는 높이 −1/4과 3/4에 바깥 일차식이 각각 붙어야 한다.",
    "solutionImageCaption": "가운데 유리식의 두 끝에서 다가가는 높이 −1/4과 3/4에 바깥 일차식이 각각 붙어야 한다."
  },
  {
    "id": 22,
    "score": 6,
    "questionType": "서술형",
    "content": "[서술형 3] 삼차함수 $f(x)$에 대하여 $\\displaystyle\\left\\{t\\;\\middle|\\;\\lim_{x\\to t}\\dfrac{f(x)-2x^2+x}{x-t}=4t-6\\right\\}=\\{0, 2\\}$일 때, $f(4)$의 값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "20",
    "solution": "$g(x)=f(x)-2x^2+x$라 두면 $g(x)$는 삼차함수이다.\n$\\displaystyle\\lim_{x\\to t}\\dfrac{g(x)}{x-t}$의 값이 존재하려면 $g(t)=0$이어야 하고, 이때 극한값은 $g'(t)$이다.\n\n제시된 집합이 $\\{0, 2\\}$이므로 $g(0)=g(2)=0$이고\n$g'(0)=4(0)-6=-6$\n$g'(2)=4(2)-6=2$\n\n$g(x)=Ax(x-2)(x-r)$ ($A\\ne0$)으로 놓으면\n$g'(x)=A(x-2)(x-r)+Ax(x-r)+Ax(x-2)$\n\n$x=0$을 대입하면\n$g'(0)=A(-2)(-r)=2Ar=-6$\n$Ar=-3$\n\n$x=2$를 대입하면\n$g'(2)=2A(2-r)=4A-2Ar=2$\n$4A-2(-3)=2$\n$4A=-4$\n$A=-1$\n\n$Ar=-3$에 대입하면 $r=3$이다.\n한편, $g(x)=0$의 또 다른 실근 $t=3$에 대하여 $g'(3)=(-1)(3)(3-2)=-3$이고 $4(3)-6=6$이므로 $t=3$은 제시된 집합에 포함되지 않아 조건을 만족한다.\n\n따라서 $g(x)=-x(x-2)(x-3)=-x^3+5x^2-6x$이고\n$f(x)=g(x)+2x^2-x=-x^3+7x^2-7x$\n\n그러므로 구하는 값은\n$f(4)=-64+112-28=20$\n\n따라서 구하는 값은 $20$이다.",
    "variantNote": "양수 최고차항 계수와 0이 아닌 근 조건 → 음수 최고차항 계수와 $t=0$ 포함 조건으로 변경",
    "solutionImage": "assets/images/26_효천고_2학기_중간_고2_미적분I_유사3/q22-solution.svg",
    "solutionImageAlt": "g의 영점 중 0과 2에서는 접선의 기울기가 각각 조건을 만족한다. 또 다른 영점 3에서는 기울기가 −3이라서 조건에서 제외된다.",
    "solutionImageCaption": "g의 영점 중 0과 2에서는 접선의 기울기가 각각 조건을 만족한다. 또 다른 영점 3에서는 기울기가 −3이라서 조건에서 제외된다."
  },
  {
    "id": 23,
    "score": 7,
    "questionType": "서술형",
    "content": "[서술형 4] 다음 조건을 만족시키는 모든 다항함수 $f(x)$에 대하여 $f(1)$의 최댓값을 구하는 과정을 서술하시오. [7점]<div class=\"question-note-box\"><strong>〈조건〉</strong><br>$\\displaystyle\\lim_{x\\to\\infty}\\dfrac{f(x)-3x^4+5x^3}{x^{n+1}+1}=2$, $\\displaystyle\\lim_{x\\to0}\\dfrac{f(x)}{x^n}=4$인 자연수 $n$이 존재한다.</div>",
    "choices": [],
    "answer": "9",
    "solution": "$\\displaystyle\\lim_{x\\to0}\\dfrac{f(x)}{x^n}=4$이므로 다항함수 $f(x)$에서 차수가 가장 낮은 항은 $4x^n$이다.\n또한 $\\displaystyle\\lim_{x\\to\\infty}\\dfrac{f(x)-3x^4+5x^3}{x^{n+1}+1}=2$이므로 $f(x)-3x^4+5x^3$의 최고차항은 $2x^{n+1}$이어야 한다.\n자연수 $n$의 값에 따라 경우를 나눈다.\n\n(1) $n=1$일 때\n분모의 최고차항이 $x^2$이므로 $f(x)-3x^4+5x^3$은 최고차항이 $2x^2$인 이차식이다.\n$f(x)=3x^4-5x^3+2x^2+4x$\n$f(1)=3-5+2+4=4$\n\n(2) $n=2$일 때\n분모의 최고차항이 $x^3$이므로 $f(x)-3x^4+5x^3$은 최고차항이 $2x^3$인 삼차식이다.\n$f(x)=3x^4-3x^3+4x^2$\n$f(1)=3-3+4=4$\n\n(3) $n=3$일 때\n분모의 최고차항이 $x^4$이므로 $f(x)-3x^4+5x^3$은 최고차항이 $2x^4$인 사차식이다.\n$f(x)=5x^4+4x^3$\n$f(1)=5+4=9$\n\n(4) $n\\ge4$일 때\n분모의 최고차항이 $x^{n+1}$ ($n+1\\ge5$)이므로 $f(x)$ 자체의 최고차항이 $2x^{n+1}$이어야 하고 가장 낮은 차수의 항은 $4x^n$이다.\n$f(x)=2x^{n+1}+4x^n$\n$f(1)=2+4=6$\n\n각 경우에서 얻은 $f(1)$의 값은 $4, 4, 9, 6$이므로 구하는 $f(1)$의 최댓값은 $9$이다.",
    "variantNote": "분모·분자 계수 변경에 따라 각 차수별 최고차항과 최솟차항 조합 재구성"
  }
];
