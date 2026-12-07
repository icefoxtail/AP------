window.examTitle = "26_효천고_1학기_중간_고2_대수_유사6";
window.examDisplayTitle = "";

window.questionBank = [
  {
    "id": 1,
    "score": 3.3,
    "questionType": "객관식",
    "content": "$4^{\\frac{5}{4}}\\div2^{-\\frac{1}{2}}\\times2^x=16$을 만족시키는 실수 $x$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$\\dfrac{9}{4}$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "밑이 다르므로 $2$의 거듭제곱으로 통일한 뒤 지수를 비교한다.\n$4^{\\frac{5}{4}}=(2^2)^{\\frac{5}{4}}=2^{\\frac{5}{2}}$\n$16=2^4$\n좌변에 지수법칙을 적용하면\n$2^{\\frac{5}{2}}\\div2^{-\\frac{1}{2}}\\times2^x=2^{\\frac{5}{2}-\\left(-\\frac{1}{2}\\right)+x}$\n$=2^{3+x}$\n$2^{3+x}=2^4$이므로\n$3+x=4$\n$x=1$\n\n그러므로 정답은 ①이다.",
    "variantNote": "곱셈식의 지수 구하기 → 밑이 다른 곱셈·나눗셈 방정식에서 지수 미지수 구하기"
  },
  {
    "id": 2,
    "score": 3.4,
    "questionType": "객관식",
    "content": "다음 중 식을 간단히 한 값이 나머지 넷과 다른 하나는?",
    "choices": [
      "$\\log_{\\sqrt{2}}4$",
      "$(9^{0.75})^{\\frac{2}{3}}$",
      "$3^{\\sqrt{3}+2}\\div3^{\\sqrt{3}+1}$",
      "$(3\\times2^2)^{\\frac{1}{2}}\\times\\sqrt{3\\times2^{-2}}$",
      "$\\log_3 7\\times\\log_7 27$"
    ],
    "answer": "①",
    "solution": "각 식을 지수법칙과 로그의 성질로 계산한다.\n① $\\log_{\\sqrt{2}}4=\\log_{2^{\\frac{1}{2}}}2^2=\\dfrac{2}{\\dfrac{1}{2}}\\log_2 2=4$\n② $(9^{0.75})^{\\frac{2}{3}}=(9^{\\frac{3}{4}})^{\\frac{2}{3}}=9^{\\frac{3}{4}\\times\\frac{2}{3}}=9^{\\frac{1}{2}}=3$\n③ $3^{\\sqrt{3}+2}\\div3^{\\sqrt{3}+1}=3^{(\\sqrt{3}+2)-(\\sqrt{3}+1)}=3^1=3$\n④ $(3\\times2^2)^{\\frac{1}{2}}\\times\\sqrt{3\\times2^{-2}}$\n$=3^{\\frac{1}{2}}\\times2^1\\times3^{\\frac{1}{2}}\\times2^{-1}$\n$=3^{\\frac{1}{2}+\\frac{1}{2}}\\times2^{1-1}$\n$=3$\n⑤ $\\log_3 7\\times\\log_7 27=\\log_3 27=\\log_3 3^3=3$\n\n따라서 계산 결과가 다른 하나는 ①이다.",
    "variantNote": "등식의 참·거짓 판별 → 다섯 식을 직접 계산하여 값이 다른 하나 고르기"
  },
  {
    "id": 3,
    "score": 3.5,
    "questionType": "객관식",
    "content": "$\\log 3.42=0.5340$일 때, $\\log x=-1.4660$을 만족시키는 $x$의 값은?",
    "choices": [
      "$0.00342$",
      "$0.0342$",
      "$0.342$",
      "$34.2$",
      "$342$"
    ],
    "answer": "②",
    "solution": "$-1.4660$을 정수 부분과 소수 부분의 합으로 나타내면\n$-1.4660=-2+0.5340=-2+\\log 3.42$이다.\n따라서\n$\\log x-\\log 3.42=-2$\n$\\log\\dfrac{x}{3.42}=-2$\n$\\dfrac{x}{3.42}=10^{-2}=0.01$\n$x=0.0342$이다.\n\n그러므로 정답은 ②이다.",
    "variantNote": "양수 상용로그값에서 진수 구하기 → 음수 상용로그값을 정수 부분과 소수 부분으로 나누어 진수 구하기"
  },
  {
    "id": 4,
    "score": 3.6,
    "questionType": "객관식",
    "content": "정육각형의 한 내각의 크기를 호도법으로 나타내면 $a\\pi$이고, 한 외각의 크기를 육십분법으로 나타내면 $b^\\circ$이다. $\\frac{b}{a}$의 값은?",
    "choices": [
      "$40$",
      "$90$",
      "$120$",
      "$180$",
      "$360$"
    ],
    "answer": "②",
    "solution": "정육각형의 한 외각의 크기는\n$\\dfrac{360^\\circ}{6}=60^\\circ$이므로 $b=60$이다.\n한 내각의 크기는 $180^\\circ-60^\\circ=120^\\circ$이고, 이를 호도법으로 나타내면\n$120^\\circ=120\\times\\dfrac{\\pi}{180}=\\dfrac{2}{3}\\pi$이므로 $a=\\dfrac{2}{3}$이다.\n따라서\n$\\dfrac{b}{a}=\\dfrac{60}{\\dfrac{2}{3}}=60\\times\\dfrac{3}{2}=90$이다.\n\n그러므로 정답은 ②이다.",
    "variantNote": "주어진 두 각의 단순 단위 변환 → 정다각형의 내각·외각 조건으로 단위 변환 및 비 구하기",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사6/q04-solution.svg",
    "solutionImageAlt": "한 변을 연장하면 안쪽의 2π/3 라디안과 바깥쪽의 60도가 한 직선을 이룬다.",
    "solutionImageCaption": "정육각형에서 내각과 외각"
  },
  {
    "id": 5,
    "score": 3.6,
    "questionType": "객관식",
    "content": "$\\tan\\theta=-\\frac{5}{12}$이고 $\\sin\\theta<0$일 때, $\\sin\\theta+\\cos\\theta$의 값은?",
    "choices": [
      "$-\\frac{17}{13}$",
      "$-\\frac{7}{13}$",
      "$\\frac{5}{13}$",
      "$\\frac{5}{12}$",
      "$\\frac{7}{13}$"
    ],
    "answer": "⑤",
    "solution": "$\\tan\\theta<0$이고 $\\sin\\theta<0$이므로 $\\theta$는 제4사분면의 각이고 $\\cos\\theta>0$이다.\n$\\dfrac{\\sin\\theta}{\\cos\\theta}=-\\dfrac{5}{12}$에서 $\\sin\\theta=-\\dfrac{5}{12}\\cos\\theta$이다.\n이를 $\\sin^2\\theta+\\cos^2\\theta=1$에 대입하면\n$\\left(-\\dfrac{5}{12}\\cos\\theta\\right)^2+\\cos^2\\theta=1$\n$\\dfrac{25}{144}\\cos^2\\theta+\\cos^2\\theta=1$\n$\\dfrac{169}{144}\\cos^2\\theta=1$\n$\\cos^2\\theta=\\dfrac{144}{169}$이다.\n$\\cos\\theta>0$이므로 $\\cos\\theta=\\dfrac{12}{13}$이고,\n$\\sin\\theta=-\\dfrac{5}{12}\\times\\dfrac{12}{13}=-\\dfrac{5}{13}$이다.\n따라서\n$\\sin\\theta+\\cos\\theta=-\\dfrac{5}{13}+\\dfrac{12}{13}=\\dfrac{7}{13}$이다.\n\n그러므로 정답은 ⑤이다.",
    "variantNote": "사분면 범위와 sin을 주고 tan 구하기 → 부호 조건과 tan을 주고 sin+cos 구하기",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사6/q05-solution.svg",
    "solutionImageAlt": "오른쪽 12, 아래 5, 빗변 13인 직각삼각형에서 수평 성분은 양, 수직 성분은 음이다.",
    "solutionImageCaption": "제4사분면에서 코사인과 사인의 부호"
  },
  {
    "id": 6,
    "score": 3.7,
    "questionType": "객관식",
    "content": "부피가 $\\frac{128}{3}\\pi$인 구의 반지름의 길이가 $\\sqrt[n]{2^m}$일 때, 서로소인 두 자연수 $m$, $n$에 대하여 $2m-n$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$7$",
      "$8$",
      "$11$"
    ],
    "answer": "③",
    "solution": "구의 반지름의 길이를 $r$이라 하면 구의 부피 공식에 따라\n$\\dfrac{4}{3}\\pi r^3=\\dfrac{128}{3}\\pi$\n$r^3=32=2^5$이다.\n따라서 $r=2^{\\frac{5}{3}}=\\sqrt[3]{2^5}$이다.\n$m$, $n$은 서로소인 두 자연수이므로 $m=5$, $n=3$이다.\n그러므로\n$2m-n=2\\times5-3=7$이다.\n\n따라서 정답은 ③이다.",
    "variantNote": "구의 겉넓이 조건(제곱근) → 구의 부피 조건(세제곱근)으로 변경"
  },
  {
    "id": 7,
    "score": 3.8,
    "questionType": "객관식",
    "content": "두 수 $(16)^{\\frac{3}{n}}$, $\\left(\\frac{1}{81}\\right)^{\\frac{3}{2-n}}$이 모두 자연수가 되도록 하는 모든 정수 $n$의 값의 합은?",
    "choices": [
      "$3$",
      "$7$",
      "$9$",
      "$13$",
      "$15$"
    ],
    "answer": "④",
    "solution": "밑을 소수의 거듭제곱으로 바꾸어 지수가 자연수가 되는 조건을 찾는다.\n$16^{\\frac{3}{n}}=(2^4)^{\\frac{3}{n}}=2^{\\frac{12}{n}}$\n이 값이 자연수이려면 $\\dfrac{12}{n}$이 자연수여야 하므로 $n$은 $12$의 양의 약수이다.\n$n=1,2,3,4,6,12$\n\n$\\left(\\dfrac{1}{81}\\right)^{\\frac{3}{2-n}}=(3^{-4})^{\\frac{3}{2-n}}$\n$=3^{-\\frac{12}{2-n}}$\n$=3^{\\frac{12}{n-2}}$\n이 값이 자연수이려면 $\\dfrac{12}{n-2}$가 자연수여야 하므로 $n-2$는 $12$의 양의 약수이다.\n$n-2=1,2,3,4,6,12$\n$n=3,4,5,6,8,14$\n\n두 조건을 모두 만족시키는 정수 $n$은 $3$, $4$, $6$이므로\n$3+4+6=13$\n\n그러므로 정답은 ④이다.",
    "variantNote": "밑이 자연수인 두 지수 조건 → 음의 지수(분수 밑) 표현을 포함해 부호 판단 추가"
  },
  {
    "id": 8,
    "score": 3.9,
    "questionType": "객관식",
    "content": "$2^a=3$, $\\log_3 5=b$, $\\log_5 7=c$일 때, $\\log_3\\frac{14}{5}$를 $a$, $b$, $c$에 대한 식으로 나타낸 것은?",
    "choices": [
      "$\\frac{1+abc-ab}{a}$",
      "$\\frac{1+abc+ab}{a}$",
      "$\\frac{1+ac-ab}{a}$",
      "$a+bc-b$",
      "$\\frac{c+ab-abc}{ac}$"
    ],
    "answer": "①",
    "solution": "$2^a=3$에서 $\\log_2 3=a$이므로\n$\\log_3 2=\\dfrac{1}{a}$\n밑의 변환 공식에 의하여\n$\\log_3 7=\\log_3 5\\times\\log_5 7=bc$\n진수 $\\dfrac{14}{5}$를 곱과 몫으로 나누어 쓰면\n$\\log_3\\dfrac{14}{5}=\\log_3 2+\\log_3 7-\\log_3 5$\n$=\\dfrac{1}{a}+bc-b$\n$=\\dfrac{1+abc-ab}{a}$\n\n그러므로 정답은 ①이다.",
    "variantNote": "로그 조건 3개와 곱의 진수 → 지수 조건 1개 혼합 및 몫의 진수 표현"
  },
  {
    "id": 9,
    "score": 4,
    "questionType": "객관식",
    "content": "어느 도시의 미세먼지 농도는 매시간 일정한 비율로 감소하여 $5$시간 후에는 처음의 $\\frac{1}{4}$이 된다고 한다. 미세먼지 농도가 매시간 $r\\%$씩 감소한다고 할 때, 실수 $r$의 값은? (단, $\\log 2=0.3$, $\\log 7.6=0.88$로 계산한다.)",
    "choices": [
      "$2.4$",
      "$12$",
      "$15$",
      "$24$",
      "$76$"
    ],
    "answer": "④",
    "solution": "매시간 $r\\%$씩 감소하므로 $1$시간 후 남는 농도의 비율은 $1-\\dfrac{r}{100}$이다.\n$5$시간 후의 비율이 $\\dfrac{1}{4}$이므로\n$\\left(1-\\dfrac{r}{100}\\right)^5=\\dfrac{1}{4}$\n양변에 상용로그를 취하면\n$5\\log\\left(1-\\dfrac{r}{100}\\right)=\\log 2^{-2}$\n$=-2\\log 2$\n$=-2\\times0.3=-0.6$\n양변을 $5$로 나누면\n$\\log\\left(1-\\dfrac{r}{100}\\right)=-0.12$\n$-0.12=-1+0.88$이고 $\\log 7.6=0.88$이므로\n$\\log\\left(1-\\dfrac{r}{100}\\right)=\\log 10^{-1}+\\log 7.6$\n$=\\log 0.76$\n따라서\n$1-\\dfrac{r}{100}=0.76$\n$\\dfrac{r}{100}=0.24$\n$r=24$\n\n그러므로 정답은 ④이다.",
    "variantNote": "감소율을 주고 걸리는 시간 구하기 → 걸린 시간과 남은 비율을 주고 감소율 구하기",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사6/q09-solution.svg",
    "solutionImageAlt": "처음 높이는 1, 다섯 시간 뒤 높이는 1/4이다. 매시간 같은 양이 아니라 같은 비율로 감소한다.",
    "solutionImageCaption": "처음 농도를 1로 놓은 지수적 감소"
  },
  {
    "id": 10,
    "score": 4.2,
    "questionType": "객관식",
    "content": "$\\sin\\theta-\\cos\\theta=\\frac{1}{2}$일 때, $\\tan\\theta+\\frac{1}{\\tan\\theta}$의 값은?",
    "choices": [
      "$-\\frac{8}{3}$",
      "$-\\frac{4}{3}$",
      "$\\frac{3}{8}$",
      "$\\frac{4}{3}$",
      "$\\frac{8}{3}$"
    ],
    "answer": "⑤",
    "solution": "주어진 식의 양변을 제곱하면\n$\\sin^2\\theta-2\\sin\\theta\\cos\\theta+\\cos^2\\theta=\\dfrac{1}{4}$\n$\\sin^2\\theta+\\cos^2\\theta=1$이므로\n$1-2\\sin\\theta\\cos\\theta=\\dfrac{1}{4}$\n$2\\sin\\theta\\cos\\theta=\\dfrac{3}{4}$\n$\\sin\\theta\\cos\\theta=\\dfrac{3}{8}$이다.\n구하는 식을 $\\sin\\theta$와 $\\cos\\theta$로 나타내면\n$\\tan\\theta+\\dfrac{1}{\\tan\\theta}=\\dfrac{\\sin\\theta}{\\cos\\theta}+\\dfrac{\\cos\\theta}{\\sin\\theta}=\\dfrac{\\sin^2\\theta+\\cos^2\\theta}{\\sin\\theta\\cos\\theta}=\\dfrac{1}{\\sin\\theta\\cos\\theta}$이다.\n따라서\n$\\dfrac{1}{\\dfrac{3}{8}}=\\dfrac{8}{3}$이다.\n\n그러므로 정답은 ⑤이다.",
    "variantNote": "합에서 차 구하기 → 차에서 tanθ+1/tanθ 구하기"
  },
  {
    "id": 11,
    "score": 4.3,
    "questionType": "객관식",
    "content": "세 양수 $a$, $b$, $c$와 $0$이 아닌 세 실수 $x$, $y$, $z$가 $a^x=b^y=c^z$, $\\frac{1}{x}+\\frac{3}{y}=\\frac{2}{z}$를 만족시킨다. $ab^3=36$일 때, $c$의 값은?",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$18$",
      "$36$"
    ],
    "answer": "①",
    "solution": "공통값을 $k$라 두고 $a$, $b$, $c$를 $k$의 거듭제곱으로 나타낸다.\n$a^x=b^y=c^z=k$ ($k>0$)라 하면\n$a=k^{\\frac{1}{x}}$, $b=k^{\\frac{1}{y}}$, $c=k^{\\frac{1}{z}}$\n지수 조건 $\\dfrac{1}{x}+\\dfrac{3}{y}=\\dfrac{2}{z}$를 쓰기 위해 $ab^3$을 $k$로 나타내면\n$ab^3=k^{\\frac{1}{x}}\\cdot\\left(k^{\\frac{1}{y}}\\right)^3$\n$=k^{\\frac{1}{x}+\\frac{3}{y}}$\n$=k^{\\frac{2}{z}}$\n$=\\left(k^{\\frac{1}{z}}\\right)^2$\n$=c^2$\n$ab^3=36$이므로\n$c^2=36$\n$c>0$이므로 $c=6$\n\n그러므로 정답은 ①이다.",
    "variantNote": "상수값과 abc를 주고 지수 역수 합 구하기 → 지수의 관계식과 ab^3을 주고 c 구하기"
  },
  {
    "id": 12,
    "score": 4.5,
    "questionType": "객관식",
    "content": "상수 $a$ ($a>1$)에 대하여 곡선 $y=a^{-x}-3$ 위의 점 중 제2사분면에 있는 점 $A$를 지나고 $y$축에 평행한 직선이 $x$축과 만나는 점을 $B$, 곡선 $y=a^{-x}-3$의 점근선과 만나는 점을 $C$라 하자. $\\overline{AB}=3\\overline{BC}$이고 삼각형 $AOC$의 넓이가 $36$일 때, $a\\times\\overline{OB}$의 값은? (단, $O$는 원점이다.)",
    "choices": [
      "$2^{\\frac{2}{3}}3^{\\frac{4}{3}}$",
      "$2^{1}3^{\\frac{4}{3}}$",
      "$2^{\\frac{4}{3}}3^{\\frac{7}{6}}$",
      "$2^{\\frac{13}{4}}3^{\\frac{1}{8}}$",
      "$2^{\\frac{5}{3}}3^{\\frac{4}{3}}$"
    ],
    "answer": "③",
    "solution": "곡선 $y=a^{-x}-3$의 점근선은 $y=-3$이다.\n점 $A$의 $x$좌표를 $t$라 하면 제2사분면의 점이므로 $t<0$이고\n$A(t,a^{-t}-3)$, $B(t,0)$, $C(t,-3)$\n$\\overline{BC}=3$이므로 $\\overline{AB}=3\\overline{BC}=9$이다.\n점 $A$의 $y$좌표가 양수이므로\n$a^{-t}-3=9$\n$a^{-t}=12$\n\n삼각형 $AOC$의 밑변은 $\\overline{AC}=\\overline{AB}+\\overline{BC}=12$이고 높이는 $\\overline{OB}=-t$이다.\n넓이가 $36$이므로\n$\\dfrac{1}{2}\\times12\\times(-t)=36$\n$-t=6$\n$\\overline{OB}=6$\n\n$a^{-t}=12$에 $-t=6$을 대입하면\n$a^6=12$\n$a=12^{\\frac{1}{6}}=(2^2\\times3)^{\\frac{1}{6}}=2^{\\frac{1}{3}}3^{\\frac{1}{6}}$\n따라서\n$a\\times\\overline{OB}=6\\times2^{\\frac{1}{3}}3^{\\frac{1}{6}}$\n$=2\\times3\\times2^{\\frac{1}{3}}3^{\\frac{1}{6}}$\n$=2^{\\frac{4}{3}}3^{\\frac{7}{6}}$\n\n그러므로 정답은 ③이다.",
    "variantNote": "제1사분면 증가 지수함수와 1:1 길이 조건 → 제2사분면 감소 지수함수와 3:1 길이 비 조건",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사6/q12-solution.svg",
    "solutionImageAlt": "A와 C 사이의 세로 길이는 12, 원점에서 세 점을 지나는 수직선까지의 가로 거리는 6이다.",
    "solutionImageCaption": "세로 밑변 AC의 길이와 가로 높이"
  },
  {
    "id": 13,
    "score": 4.7,
    "questionType": "객관식",
    "content": "$200$ 이하의 자연수 $n$에 대하여 $\\frac{3\\log_2 n+1}{2}$의 값이 정수가 되도록 하는 모든 $n$의 값의 합은?",
    "choices": [
      "$42$",
      "$84$",
      "$168$",
      "$170$",
      "$254$"
    ],
    "answer": "④",
    "solution": "식의 값을 정수 $m$이라 두면\n$\\dfrac{3\\log_2 n+1}{2}=m$\n$3\\log_2 n=2m-1$\n$\\log_2 n=\\dfrac{2m-1}{3}$\n$n=2^{\\frac{2m-1}{3}}$이다.\n$n$이 자연수이려면 지수 $\\dfrac{2m-1}{3}$이 $0$ 이상의 정수여야 한다.\n$\\dfrac{2m-1}{3}=k$ ($k$는 $0$ 이상의 정수)라 두면 $2m-1=3k$이다.\n좌변 $2m-1$은 홀수이므로 $3k$도 홀수이고, 따라서 $k$는 홀수인 자연수여야 한다.\n$n\\le 200$을 만족시키는 $k$와 $n$의 값을 차례로 구하면\n$k=1$일 때 $n=2^1=2$\n$k=3$일 때 $n=2^3=8$\n$k=5$일 때 $n=2^5=32$\n$k=7$일 때 $n=2^7=128$\n$k=9$일 때 $n=2^9=512>200$이므로 $k\\ge 9$는 조건을 만족시키지 않는다.\n따라서 모든 $n$의 값의 합은\n$2+8+32+128=170$이다.\n\n그러므로 정답은 ④이다.",
    "variantNote": "식의 값 범위(6 이하의 자연수) 제한 → 진수 범위(200 이하의 자연수)와 식의 정수 조건으로 전환"
  },
  {
    "id": 14,
    "score": 4.8,
    "questionType": "객관식",
    "content": "$1$보다 큰 한 자리의 자연수 $n$과 실수 $k$에 대하여 방정식 $(x^n+4)(x^{2n}-4)=0$을 만족시키는 모든 실근의 곱을 $k$라 하자. $n+k$의 최댓값과 최솟값을 더하면 $a+b2^c$꼴로 나타낼 수 있을 때, $a+b+c$의 값은? (단, $a$는 자연수, $b=1$, $0<c<1$)",
    "choices": [
      "$\\frac{112}{9}$",
      "$\\frac{94}{9}$",
      "$\\frac{92}{9}$",
      "$\\frac{85}{9}$",
      "$\\frac{76}{9}$"
    ],
    "answer": "②",
    "solution": "$n=2,3,\\cdots,9$이고, $x^n=-4$ 또는 $x^{2n}=4$인 실수 $x$가 실근이다.\n$x^{2n}=4$는 $2n$이 짝수이므로 실근이 $x=\\pm2^{\\frac{1}{n}}$이다.\n이 두 근의 곱은 $-2^{\\frac{2}{n}}$이다.\n$x^n=-4$의 실근은 $n$의 홀짝에 따라 다르므로 나누어 본다.\n\n$n$이 짝수일 때\n$x^n\\ge0$이므로 $x^n=-4$의 실근은 없다.\n모든 실근의 곱은 $k=-2^{\\frac{2}{n}}$이므로\n$n+k=n-2^{\\frac{2}{n}}$\n$n=2$이면 $n+k=2-2=0$\n$n=4,6,8$이면 $0<2^{\\frac{2}{n}}<2$이므로 $0<n+k<n\\le8$이다.\n\n$n$이 홀수일 때\n$x^n=-4$의 실근은 $x=-4^{\\frac{1}{n}}=-2^{\\frac{2}{n}}$ 하나이고, $2^{\\frac{2}{n}}\\ne2^{\\frac{1}{n}}$이므로 $\\pm2^{\\frac{1}{n}}$과 겹치지 않는다.\n두 방정식의 실근의 곱은 $\\left(-2^{\\frac{2}{n}}\\right)\\times\\left(-2^{\\frac{2}{n}}\\right)$이므로\n$k=2^{\\frac{4}{n}}$\n$n+k=n+2^{\\frac{4}{n}}>0$이다.\n$n=3,5,7$일 때\n$3+2^{\\frac{4}{3}}<3+4=7$\n$5+2^{\\frac{4}{5}}<5+2=7$\n$7+2^{\\frac{4}{7}}<7+2=9$\n$n=9$일 때 $n+k=9+2^{\\frac{4}{9}}>9$이다.\n\n따라서 $n+k$의 최댓값은 $9+2^{\\frac{4}{9}}$이고, 최솟값은 $n=2$일 때의 $0$이다.\n둘의 합은\n$9+2^{\\frac{4}{9}}+0=9+2^{\\frac{4}{9}}$\n$a=9$, $b=1$, $c=\\dfrac{4}{9}$이므로\n$a+b+c=9+1+\\dfrac{4}{9}=\\dfrac{94}{9}$\n\n그러므로 정답은 ②이다.",
    "variantNote": "실근이 항상 존재하는 (x^n-2)(x^{2n}-2)=0 → 짝수일 때 실근이 사라지는 (x^n+4)(x^{2n}-4)=0 조건으로 변경"
  },
  {
    "id": 15,
    "score": 4.8,
    "questionType": "객관식",
    "content": "$a>0$인 실수 $a$에 대하여 두 곡선 $y=\\log_{\\frac{1}{2}}\\left(\\frac{4}{x}\\right)$, $y=\\log_{\\frac{1}{2}}(-x+6a)$가 만나는 두 점을 $A$, $B$라 하자. 선분 $AB$의 중점이 직선 $2x-3y-11=0$ 위에 있을 때, $a$의 값은?",
    "choices": [
      "$\\frac{5}{6}$",
      "$\\frac{4}{3}$",
      "$\\frac{19}{12}$",
      "$\\frac{7}{3}$",
      "$\\frac{17}{6}$"
    ],
    "answer": "②",
    "solution": "두 곡선이 만나는 점에서는 진수가 같으므로\n$\\dfrac{4}{x}=-x+6a$\n양변에 $x$를 곱하여 정리하면\n$x^2-6ax+4=0$\n진수 $\\dfrac{4}{x}>0$에서 $x>0$이므로 이 방정식은 서로 다른 두 양의 실근을 가져야 한다.\n판별식이 양수여야 하므로\n$\\dfrac{D}{4}=9a^2-4>0$\n$a>\\dfrac{2}{3}$ ($a>0$)\n두 점 $A$, $B$의 $x$좌표를 $x_1$, $x_2$라 하면 근과 계수의 관계에 의하여\n$x_1+x_2=6a$\n$x_1x_2=4$\n\n두 점의 $y$좌표의 합은\n$y_1+y_2=\\log_{\\frac{1}{2}}\\dfrac{4}{x_1}+\\log_{\\frac{1}{2}}\\dfrac{4}{x_2}$\n$=\\log_{\\frac{1}{2}}\\dfrac{16}{x_1x_2}$\n$=\\log_{\\frac{1}{2}}4$\n$=-2$\n따라서 선분 $AB$의 중점의 좌표는\n$\\left(\\dfrac{x_1+x_2}{2},\\dfrac{y_1+y_2}{2}\\right)=(3a,-1)$\n\n이 점이 직선 $2x-3y-11=0$ 위에 있으므로\n$2(3a)-3(-1)-11=0$\n$6a-8=0$\n$a=\\dfrac{4}{3}$\n이 값은 $a>\\dfrac{2}{3}$를 만족시킨다.\n\n그러므로 정답은 ②이다.",
    "variantNote": "밑이 3이고 중점의 y좌표가 0인 경우 → 밑이 1/2이고 중점의 y좌표가 0이 아닌 경우로 변경",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사6/q15-solution.svg",
    "solutionImageAlt": "이 그림은 원래 로그 대신 진수 4/x와 8−x를 비교한다. 두 교점의 x좌표 평균은 4이다. 원래 로그의 y좌표 평균은 진수의 곱을 이용하여 −1로 구한다.",
    "solutionImageCaption": "두 로그의 진수를 비교해 교점 x좌표 구하기"
  },
  {
    "id": 16,
    "score": 4.9,
    "questionType": "객관식",
    "content": "함수 $f(x)=|2^x-8|+4$에 대하여 방정식 $4^{f(x)}-9\\times2^{n+f(x)}+2^{2n+3}=0$의 서로 다른 실근의 개수가 $3$개가 되도록 하는 자연수 $n$의 값의 합은?",
    "choices": [
      "$21$",
      "$30$",
      "$34$",
      "$37$",
      "$46$"
    ],
    "answer": "③",
    "solution": "$t=2^{f(x)}$, $A=2^n$이라 두면 주어진 방정식은\n$t^2-9At+8A^2=0$\n$(t-A)(t-8A)=0$이다.\n따라서 $2^{f(x)}=2^n$ 또는 $2^{f(x)}=2^{n+3}$이므로\n$f(x)=n$ 또는 $f(x)=n+3$이다.\n절댓값을 풀어 $f(x)$를 구간별로 나타내면\n$f(x)=\\begin{cases}2^x-4&(x\\ge3)\\\\-2^x+12&(x<3)\\end{cases}$이다.\n$x\\ge3$에서 $2^x-4$는 증가하고 값의 범위는 $[4,\\infty)$이다.\n$x<3$에서 $-2^x+12$는 감소하고 값의 범위는 $(4,12)$이다.\n따라서 방정식 $f(x)=y$의 실근의 개수는\n$y<4$일 때 $0$개,\n$y=4$일 때 $1$개,\n$4<y<12$일 때 $2$개,\n$y\\ge12$일 때 $1$개이다.\n$f(x)=n$과 $f(x)=n+3$의 실근은 $n\\ne n+3$이므로 서로 겹치지 않는다.\n두 방정식의 실근 개수 합이 $3$이 되려면 실근 개수가 $(1,2)$ 또는 $(2,1)$이어야 한다.\n$n=4$일 때 $f(x)=4$ ($1$개), $f(x)=7$ ($2$개)이므로 합이 $3$개이다.\n$n=9$일 때 $f(x)=9$ ($2$개), $f(x)=12$ ($1$개)이므로 합이 $3$개이다.\n$n=10$일 때 $f(x)=10$ ($2$개), $f(x)=13$ ($1$개)이므로 합이 $3$개이다.\n$n=11$일 때 $f(x)=11$ ($2$개), $f(x)=14$ ($1$개)이므로 합이 $3$개이다.\n$n\\le3$이면 합이 $2$ 이하이고, $n\\ge12$이면 합이 $2$개이며, $5\\le n\\le8$이면 합이 $4$개이다.\n따라서 조건을 만족시키는 자연수 $n$은 $4$, $9$, $10$, $11$이고 그 합은\n$4+9+10+11=34$이다.\n\n그러므로 정답은 ③이다.",
    "variantNote": "구간별로 나뉜 식 → 절댓값 함수 표현으로 바꾸어 구간을 직접 나누어 해석하게 함",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사6/q16-solution.svg",
    "solutionImageAlt": "x=3에서 높이 4로 이어지는 지수함수의 두 가지와 높이 7, 12의 가로선을 비교한다. 왼쪽 가지는 높이 12에 닿지 않는다. 각 가지의 식은 본문에 있다.",
    "solutionImageCaption": "최솟값 4와 도달하지 않는 왼쪽 높이 12"
  },
  {
    "id": 17,
    "score": 5,
    "questionType": "객관식",
    "content": "상수 $k$에 대하여 정의역과 공역이 각각 실수 전체의 집합인 함수 $f(x)=\\begin{cases}-\\log_3(3-x)+1&(x<k)\\\\3^{x-3}+1&(x\\ge k)\\end{cases}$가 일대일 대응이다. 함수 $g(x)=\\begin{cases}2^{-x-3}+3&(x<-k)\\\\\\log_2(x+3)+3&(x\\ge-k)\\end{cases}$라 할 때, $f(a)\\le b\\le g(a)$를 만족시키는 정수 $a$, $b$의 모든 순서쌍 $(a,b)$의 개수는? (단, $0\\le a\\le4$)",
    "choices": [
      "$16$",
      "$17$",
      "$19$",
      "$20$",
      "$21$"
    ],
    "answer": "⑤",
    "solution": "$f$가 실수 전체의 집합에서 실수 전체의 집합으로의 일대일 대응이 되도록 $k$의 범위를 먼저 구한다.\n$x<k$에서 로그의 진수 조건에 의해 $3-x>0$이어야 하므로 $k\\le3$이다.\n만약 $k=3$이면 $x<3$인 구간의 치역이 실수 전체가 되어 $x\\ge3$인 구간의 치역과 겹치므로 일대일이 될 수 없다. 따라서 $k<3$이다.\n$x<k$에서 $-\\log_3(3-x)+1$은 증가하므로 치역은 $(-\\infty,-\\log_3(3-k)+1)$이고,\n$x\\ge k$에서 $3^{x-3}+1$도 증가하므로 치역은 $[3^{k-3}+1,\\infty)$이다.\n일대일 대응이 되려면 두 치역이 경계에서 이어져야 하므로\n$-\\log_3(3-k)+1=3^{k-3}+1$\n$-\\log_3(3-k)=3^{k-3}$이다.\n$3^{k-3}>0$이므로\n$-\\log_3(3-k)>0$\n$\\log_3(3-k)<0$이다.\n따라서 $0<3-k<1$이므로 $2<k<3$이다.\n그러므로 $-3<-k<-2$이고, $0\\le a\\le4$인 정수 $a$에 대하여 항상 $a>-k$이다.\n이제 각 $a$에 대하여 $f(a)\\le b\\le g(a)$를 만족시키는 정수 $b$의 개수를 구한다.\n$a=0$일 때 $0<k$이므로 $f(0)=-\\log_3 3+1=0$이고, $g(0)=\\log_2 3+3$이다.\n$1<\\log_2 3<2$이므로 $4<g(0)<5$이고, 정수 $b$는 $0,1,2,3,4$의 $5$개이다.\n$a=1$일 때 $1<k$이므로 $f(1)=-\\log_3 2+1$이다. $0<\\log_3 2<1$이므로 $0<f(1)<1$이다.\n또 $g(1)=\\log_2 4+3=5$이므로 정수 $b$는 $1,2,3,4,5$의 $5$개이다.\n$a=2$일 때 $2<k$이므로 $f(2)=-\\log_3 1+1=1$이고, $g(2)=\\log_2 5+3$이다.\n$2<\\log_2 5<3$이므로 $5<g(2)<6$이고, 정수 $b$는 $1,2,3,4,5$의 $5$개이다.\n$a=3$일 때 $3>k$이므로 $f(3)=3^0+1=2$이고, $g(3)=\\log_2 6+3$이다.\n$2<\\log_2 6<3$이므로 $5<g(3)<6$이고, 정수 $b$는 $2,3,4,5$의 $4$개이다.\n$a=4$일 때 $4>k$이므로 $f(4)=3^1+1=4$이고, $g(4)=\\log_2 7+3$이다.\n$2<\\log_2 7<3$이므로 $5<g(4)<6$이고, 정수 $b$는 $4,5$의 $2$개이다.\n따라서 구하는 순서쌍 $(a,b)$의 개수는\n$5+5+5+4+2=21$이다.\n\n그러므로 정답은 ⑤이다.",
    "variantNote": "감소하는 일대일 대응 함수 → 증가하는 일대일 대응 함수와 양수 구간 격자점 세기로 변경",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사6/q17-solution.svg",
    "solutionImageAlt": "a=0에서 정수 b는 0~4, a=1 또는 2에서는 1~5, a=3에서는 2~5, a=4에서는 4~5이다. 두 번 적용하는 둘째 줄을 포함하여 모두 21가지이다.",
    "solutionImageCaption": "정수 a별로 가능한 정수 b를 세기"
  },
  {
    "id": 18,
    "score": 3,
    "questionType": "단답형",
    "content": "다음을 만족시키는 각 $\\theta$는 제 몇 사분면의 각인지 쓰시오.<br>$\\sin\\theta\\cos\\theta<0$, $\\sin\\theta-\\cos\\theta<0$",
    "choices": [],
    "answer": "제4사분면",
    "solution": "$\\sin\\theta\\cos\\theta<0$이므로 $\\sin\\theta$와 $\\cos\\theta$의 부호가 서로 다르다.\n또 $\\sin\\theta-\\cos\\theta<0$에서 $\\sin\\theta<\\cos\\theta$이다.\n부호가 서로 다른 두 수 중 작은 수가 음수이고 큰 수가 양수이므로\n$\\sin\\theta<0$, $\\cos\\theta>0$이다.\n따라서 각 $\\theta$는 제4사분면의 각이다.",
    "variantNote": "두 삼각함수의 부호를 직접 제시 → 곱과 차의 부호 조건으로 제시",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사6/q18-solution.svg",
    "solutionImageAlt": "예시 동경은 양의 x축 아래인 제4사분면을 향한다. 가로 성분의 부호는 양수, 세로 성분의 부호는 음수이다.",
    "solutionImageCaption": "코사인은 양수, 사인은 음수"
  },
  {
    "id": 19,
    "score": 3,
    "questionType": "단답형",
    "content": "[단답형 2], [서술형 3]에 해당되는 문제입니다.<br>$\\log_a b$, $\\log_b a$, $\\log_b\\frac{b}{a}$, $\\log_{\\frac{1}{b}}a$의 대소를 다음 물음에 맞게 비교하시오.<br>$a=2$, $b=3$일 때, 대소를 비교하시오.",
    "choices": [],
    "answer": "$\\log_a b>\\log_b a>\\log_b\\frac{b}{a}>\\log_{\\frac{1}{b}}a$",
    "solution": "$a=2$, $b=3$을 각 식에 대입하여 값의 범위를 비교한다.\n$\\log_a b=\\log_2 3$은 $2<3<4$이므로 $1<\\log_2 3<2$이다.\n$\\log_b a=\\log_3 2=\\dfrac{1}{\\log_2 3}$은 $1<\\log_2 3<2$이므로 $\\dfrac{1}{2}<\\log_3 2<1$이다.\n$\\log_b\\dfrac{b}{a}=\\log_3\\dfrac{3}{2}=1-\\log_3 2$는 $\\dfrac{1}{2}<\\log_3 2<1$이므로 $0<\\log_3\\dfrac{3}{2}<\\dfrac{1}{2}$이다.\n$\\log_{\\frac{1}{b}}a=\\log_{\\frac{1}{3}}2=-\\log_3 2$이므로 음수이다.\n따라서 대소 관계는\n$\\log_a b>\\log_b a>\\log_b\\dfrac{b}{a}>\\log_{\\frac{1}{b}}a$이다.",
    "variantNote": "0과 1 사이의 분수 밑 대소 비교 → 1보다 큰 자연수 밑과 변형된 네 로그 식의 대소 비교"
  },
  {
    "id": 20,
    "score": 5,
    "questionType": "서술형",
    "content": "다음 부등식 $\\log_{\\frac{1}{3}}(3x-2)\\ge-2$를 만족시키는 $x$의 범위를 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\frac{2}{3}<x\\le\\frac{11}{3}$",
    "solution": "로그의 진수 조건에 의하여 진수는 양수여야 하므로\n$3x-2>0$\n$x>\\dfrac{2}{3}$이다.\n주어진 부등식의 우변을 밑이 $\\dfrac{1}{3}$인 로그로 나타내면\n$-2=\\log_{\\frac{1}{3}}\\left(\\dfrac{1}{3}\\right)^{-2}=\\log_{\\frac{1}{3}}9$이다.\n밑 $\\dfrac{1}{3}$은 $0<\\dfrac{1}{3}<1$이므로 로그함수는 감소한다. 따라서 부등호의 방향이 바뀌어\n$3x-2\\le9$\n$3x\\le11$\n$x\\le\\dfrac{11}{3}$이다.\n두 조건을 함께 만족시키는 $x$의 범위는\n$\\dfrac{2}{3}<x\\le\\dfrac{11}{3}$이다.",
    "variantNote": "밑이 2인 증가 로그부등식 → 밑이 1/3인 감소 로그부등식으로 부등호 반전 판단 추가",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사6/q20-solution.svg",
    "solutionImageAlt": "정의역은 2/3보다 큰 쪽이다. 감소 로그 조건은 11/3 이하이므로, 공통 범위의 왼쪽 끝은 열리고 오른쪽 끝은 닫힌다.",
    "solutionImageCaption": "진수의 정의역과 감소 로그 부등식의 교집합"
  },
  {
    "id": 21,
    "score": 6,
    "questionType": "서술형",
    "content": "다음 방정식 $3^{2x}-k3^{x+1}+6k+3=0$의 두 실근의 차가 $1$일 때, 실수 $k$의 값을 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$4$",
    "solution": "$t=3^x$이라 두면 $t>0$이고 주어진 방정식은\n$t^2-3kt+6k+3=0$\n두 실근의 차가 $1$이므로 두 실근을 $\\alpha$, $\\alpha+1$이라 하면 이차방정식의 두 근은\n$t_1=3^{\\alpha}$, $t_2=3^{\\alpha+1}=3t_1$ ($t_1>0$)\n근과 계수의 관계에 의하여\n$t_1+3t_1=3k$\n$4t_1=3k$\n$t_1\\times3t_1=6k+3$\n$3t_1^2=6k+3$\n$4t_1=3k$의 양변에 $2$를 곱하면 $6k=8t_1$이므로 이를 대입하면\n$3t_1^2=8t_1+3$\n$3t_1^2-8t_1-3=0$\n$(3t_1+1)(t_1-3)=0$\n$t_1>0$이므로 $t_1=3$\n$4\\times3=3k$에서\n$k=4$",
    "variantNote": "두 실근의 비가 1:2인 지수방정식 → 두 실근의 차가 1인 지수방정식으로 조건 변경"
  },
  {
    "id": 22,
    "score": 6,
    "questionType": "서술형",
    "content": "[단답형 2], [서술형 3]에 해당되는 문제입니다.<br>$\\log_a b$, $\\log_b a$, $\\log_b\\frac{b}{a}$, $\\log_{\\frac{1}{b}}a$의 대소를 다음 물음에 맞게 비교하시오.<br>$1<a<b<a^2$을 만족시키는 실수 $a$, $b$에 대하여 대소를 비교하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\log_a b>\\log_b a>\\log_b\\frac{b}{a}>\\log_{\\frac{1}{b}}a$",
    "solution": "$1<a<b<a^2$이므로 $a>1$, $b>1$이다.\n부등식 $a<b<a^2$의 각 변에 밑이 $a$인 로그를 취한다. 밑 $a$가 $1$보다 크므로 부등호의 방향이 유지되어\n$1<\\log_a b<2$이다.\n$\\log_b a=\\dfrac{1}{\\log_a b}$이므로 역수를 취하면\n$\\dfrac{1}{2}<\\log_b a<1$이다.\n또 $\\log_b\\dfrac{b}{a}=\\log_b b-\\log_b a=1-\\log_b a$이므로\n$0<\\log_b\\dfrac{b}{a}<\\dfrac{1}{2}$이다.\n마지막으로 $\\log_{\\frac{1}{b}}a=\\log_{b^{-1}}a=-\\log_b a$이므로\n$-1<\\log_{\\frac{1}{b}}a<-\\dfrac{1}{2}<0$이다.\n따라서 네 식의 대소 관계는\n$\\log_a b>\\log_b a>\\log_b\\dfrac{b}{a}>\\log_{\\frac{1}{b}}a$이다.",
    "variantNote": "0<b^2<a<b 범위(0<밑<1) → 1<a<b<a^2 범위(밑>1)로 조건 변경",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사6/q22-solution.svg",
    "solutionImageAlt": "위에서부터 네 로그값의 2배 u가 속하는 열린 구간은 (2,4), (1,2), (0,1), (−2,−1)이다. 두 배를 해도 네 로그값의 순서는 같다.",
    "solutionImageCaption": "가로축 u는 각 로그값의 2배이다. 위에서부터 발문 순서대로 그렸다."
  },
  {
    "id": 23,
    "score": 7,
    "questionType": "서술형",
    "content": "그림과 같이 기울기가 $-1$인 직선이 두 곡선 $y=2^x$, $y=\\log_2 x$와 만나는 두 점을 각각 $A$, $B$라 하자. 선분 $AB$의 길이가 $12\\sqrt2$이고, 원점 $O$에 대하여 삼각형 $OAB$의 넓이가 $120$이다. 점 $A$의 $x$좌표를 $\\alpha$라 할 때, $\\alpha+\\log_2\\alpha$의 값을 구하고 그 과정을 서술하시오. [그림: 곡선 $y=2^x$ 위의 점 $A$, 곡선 $y=\\log_2 x$ 위의 점 $B$, 기울기가 $-1$인 직선 $AB$, 원점 $O$]",
    "choices": [],
    "answer": "6",
    "solution": "점 $A$는 곡선 $y=2^x$ 위의 점이므로 $A(\\alpha,2^\\alpha)$이다.\n두 곡선 $y=2^x$, $y=\\log_2 x$는 서로 역함수이므로 직선 $y=x$에 대하여 대칭이다.\n기울기가 $-1$인 직선은 $y=x$와 수직이므로 $y=x$에 대하여 대칭이동해도 자기 자신과 겹친다.\n따라서 $A$의 대칭점 $(2^\\alpha,\\alpha)$는 이 직선 위의 점이면서 곡선 $y=\\log_2 x$ 위의 점이므로\n$B(2^\\alpha,\\alpha)$이다.\n\n$2^\\alpha>\\alpha$이므로 $B$는 $A$의 오른쪽 아래에 있고, 두 점의 $x$좌표의 차와 $y$좌표의 차는 모두 $2^\\alpha-\\alpha$이다.\n$\\overline{AB}=\\sqrt2(2^\\alpha-\\alpha)=12\\sqrt2$\n$2^\\alpha-\\alpha=12$\n\n선분 $AB$의 중점을 $M$이라 하면\n$M\\left(\\dfrac{\\alpha+2^\\alpha}{2},\\dfrac{\\alpha+2^\\alpha}{2}\\right)$\n$M$은 직선 $y=x$ 위에 있고, 원점 $O$도 직선 $y=x$ 위에 있다.\n$y=x$와 $AB$는 수직이므로 $\\overline{OM}$이 삼각형 $OAB$의 높이이다.\n$\\overline{OM}=\\sqrt2\\times\\dfrac{|\\alpha+2^\\alpha|}{2}$\n삼각형 $OAB$의 넓이가 $120$이므로\n$\\dfrac{1}{2}\\times12\\sqrt2\\times\\sqrt2\\times\\dfrac{|\\alpha+2^\\alpha|}{2}=120$\n$|\\alpha+2^\\alpha|=20$이다. 만약 $\\alpha+2^\\alpha=-20$이면 $2^\\alpha-\\alpha=12$와 더하여 $2\\cdot2^\\alpha=-8$이 되어 불가능하다. 따라서 $2^\\alpha+\\alpha=20$이다.\n\n$2^\\alpha-\\alpha=12$와 변끼리 더하면\n$2\\times2^\\alpha=32$\n$2^\\alpha=16$\n$\\alpha=4$\n따라서\n$\\alpha+\\log_2\\alpha=4+\\log_2 4=4+2=6$이다.",
    "variantNote": "곡선 밑 3→2, 수평선 위 점 C와 삼각형 ABC 넓이 조건 → 원점을 꼭짓점으로 하는 삼각형 OAB 넓이 조건(변끼리 더해 2^α 구하기), 묻는 값 α−log α → α+log α",
    "image": "assets/images/26_효천고_1학기_중간_고2_대수_유사6/q23-problem.svg",
    "imageAlt": "지수곡선 위 A와 로그곡선 위 B를 기울기가 −1인 직선으로 이었고, 두 점을 원점 O에도 연결했다. A와 B의 수치 좌표는 표시하지 않는다.",
    "solutionImage": "assets/images/26_효천고_1학기_중간_고2_대수_유사6/q23-solution.svg",
    "solutionImageAlt": "A(4,16)와 B(16,4)는 y=x에 대해 대칭이고, 그 중점 M(10,10)으로 향하는 OM은 밑변 AB에 수직이다.",
    "solutionImageCaption": "대칭으로 만든 밑변 AB와 높이 OM"
  }
];
