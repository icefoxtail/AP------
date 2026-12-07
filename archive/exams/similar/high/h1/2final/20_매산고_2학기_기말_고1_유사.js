window.examMeta = {
  "stem": "20_매산고_2학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/2final/20_매산고_2학기_기말_고1_기출.js",
  "sourceFileId": "1RHqrh099pv5vyMboRQa1xmvh_VFO5GVX",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "questionCount": 20,
  "totalScore": 100,
  "generatedAt": "2026-11-17",
  "variantMode": "STRICT_VARIANT",
  "answerDistribution": {
    "1": 3,
    "2": 3,
    "3": 3,
    "4": 3,
    "5": 3
  },
  "intakeStatus": "MATH_REVIEW_ONLY",
  "imported": false
};

window.questionBank = [
  {
    "id": 1,
    "type": "객관식",
    "points": 3.6,
    "content": "함수 $f(x)=3x-5$에 대하여 $f^{-1}(4)$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "역함수의 정의에 의하여 $f^{-1}(4) = k$라 두면 $f(k) = 4$이다. $$3k - 5 = 4 \\implies 3k = 9 \\implies k = 3$$ 따라서 $f^{-1}(4) = 3$이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION"
  },
  {
    "id": 2,
    "type": "객관식",
    "points": 3.8,
    "content": "두 함수 $f(x)=ax+b$, $g(x)=-x+c$에 대하여 $(g \\circ f)(x)=x+4$, $f(1)=7$이 성립하도록 하는 상수 $a,b,c$에 대하여 $abc$의 값은?",
    "choices": [
      "$-120$",
      "$-112$",
      "$-104$",
      "$-96$",
      "$-88$"
    ],
    "answer": "④",
    "solution": "합성함수의 정의에 의하여 $$(g \\circ f)(x) = g(f(x)) = -(ax+b)+c = -ax - b + c$$ 이다. 이 식이 모든 실수 $x$에 대하여 $x+4$와 같으므로 $$-a = 1 \\implies a = -1, \\qquad -b + c = 4$$ 이다.\n\n또한 $f(1) = 7$에서 $a + b = 7$이므로 $-1 + b = 7 \\implies b = 8$이고, $c = b + 4 = 12$이다. 따라서 $$abc = (-1) \\times 8 \\times 12 = -96$$ 이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION"
  },
  {
    "id": 3,
    "type": "객관식",
    "points": 3.7,
    "content": "다음 함수 중 제$3$사분면을 지나지 않는 함수는?",
    "choices": [
      "$y=\\dfrac{2}{x}$",
      "$y=\\dfrac{4}{x+1}$",
      "$y=\\dfrac{2}{x-1}+2$",
      "$y=-\\dfrac{3}{x+1}$",
      "$y=\\dfrac{3}{x+1}-2$"
    ],
    "answer": "③",
    "solution": "제$3$사분면의 점은 $x < 0$, $y < 0$을 모두 만족시켜야 한다.\n\n- ① $x=-1$일 때 $y=-2 < 0$이므로 제$3$사분면을 지난다.  \n- ② $x=-2$일 때 $y=-4 < 0$이므로 제$3$사분면을 지난다.  \n- ③ $x < 0$이면 $x-1 < -1$이므로 $-2 < \\dfrac{2}{x-1} < 0$이고, 따라서 $0 < y < 2$이다. 즉, $x < 0$일 때 항상 $y > 0$이므로 제$3$사분면을 지나지 않는다.  \n- ④ $x=-\\dfrac{1}{2}$일 때 $y=-6 < 0$이므로 제$3$사분면을 지난다.  \n- ⑤ $x=-2$일 때 $y=-5 < 0$이므로 제$3$사분면을 지난다.\n\n따라서 제$3$사분면을 지나지 않는 함수는 ③이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH"
  },
  {
    "id": 4,
    "type": "객관식",
    "points": 3.9,
    "content": "함수 $f(x)=\\sqrt{3x}$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-4$만큼 평행이동한 그래프가 나타내는 함수를 $y=g(x)$라 할 때, $g(x)$의 최솟값은?",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$y=\\sqrt{3x}$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-4$만큼 평행이동한 함수의 식은 $$g(x) = \\sqrt{3(x-2)} - 4$$ 이다.\n\n정의역 $x \\ge 2$에서 $\\sqrt{3(x-2)} \\ge 0$이므로 $g(x) \\ge -4$이고, $x=2$일 때 최솟값 $-4$를 갖는다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH"
  },
  {
    "id": 5,
    "type": "객관식",
    "points": 4.1,
    "content": "함수 $f(x)=\\dfrac{6+3x}{2-x}$의 그래프에 대하여 다음 <보기> 중 옳은 것의 개수는?\n\n<blockquote><보기> ㄱ. 점근선은 두 직선 $x=2$, $y=-3$이다. ㄴ. 함수 $y=f(x)$의 그래프를 $x$축의 방향으로 $-2$만큼 평행이동하면 $y$축과 만나지 않는다. ㄷ. 제$2$사분면을 지나지 않는다. ㄹ. 함수 $y=\\dfrac{12}{x}$의 그래프를 평행이동하여 그릴 수 있다. ㅁ. 직선 $y=-x-1$에 대하여 대칭이다.</blockquote>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "③",
    "solution": "주어진 유리함수를 표준형으로 정리하면 $$f(x) = \\dfrac{3x+6}{-(x-2)} = \\dfrac{3(x-2)+12}{-(x-2)} = -\\dfrac{12}{x-2} - 3$$ 이다.\n\n- ㄱ. 두 점근선의 방정식은 $x=2$, $y=-3$이다. (참)  \n- ㄴ. $x$축의 방향으로 $-2$만큼 평행이동하면 수직점근선이 $x=0$($y$축)이 되므로 $y$축과 만나지 않는다. (참)  \n- ㄷ. $x=-1$일 때 $f(-1) = \\dfrac{3}{3} = 1 > 0$이므로 제$2$사분면을 지난다. (거짓)  \n- ㄹ. $f(x)$의 분수항 계수가 $-12$이므로 $y=\\dfrac{12}{x}$의 그래프를 평행이동만 하여 그릴 수 없다. (거짓)  \n- ㅁ. 두 점근선의 교점 $(2,-3)$을 지나고 기울기가 $-1$인 직선은 $y+3 = -(x-2) \\implies y=-x-1$이므로 그래프는 이 직선에 대하여 대칭이다. (참)\n\n따라서 옳은 것은 ㄱ, ㄴ, ㅁ의 $3$개이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH"
  },
  {
    "id": 6,
    "type": "객관식",
    "points": 3.9,
    "content": "서로 다른 종류의 마카롱 $8$가지 중에서 $3$가지를 선택하여 상자에 채우는 경우의 수는? (단, 한 상자 안에 같은 종류의 마카롱을 중복하여 넣을 수 없다.)",
    "choices": [
      "$48$가지",
      "$56$가지",
      "$64$가지",
      "$72$가지",
      "$84$가지"
    ],
    "answer": "②",
    "solution": "서로 다른 $8$가지 중에서 순서를 생각하지 않고 $3$가지를 선택하는 경우의 수는 $${}_8\\mathrm{C}_3 = \\dfrac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56\\text{가지}$$ 이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC"
  },
  {
    "id": 7,
    "type": "객관식",
    "points": 4.1,
    "content": "집합 $X=\\{1,2,3,4,5\\}$에 대하여 $X$에서 $X$로의 세 함수 $f,g,h$의 개수가 각각 $a,b,c$일 때, $a+b-c$의 값은?\n\n<blockquote>$f$: 일대일대응　　$g$: 상수함수　　$h$: 항등함수</blockquote>",
    "choices": [
      "$116$",
      "$118$",
      "$120$",
      "$122$",
      "$124$"
    ],
    "answer": "⑤",
    "solution": "집합 $X$의 원소의 개수가 $5$이므로\n\n- 일대일대응의 개수: $a = 5! = 120$  \n- 상수함수의 개수: $b = 5$  \n- 항등함수의 개수: $c = 1$\n\n따라서 $$a+b-c = 120 + 5 - 1 = 124$$ 이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION"
  },
  {
    "id": 8,
    "type": "객관식",
    "points": 4.5,
    "content": "곡선 $y=\\dfrac{3}{x}$ 위의 제$1$사분면에 있는 점 $\\mathrm{P}$와 곡선 $y=-\\dfrac{12}{x}$ 위의 제$4$사분면에 있는 점 $\\mathrm{Q}$에 대하여 삼각형 $\\mathrm{OPQ}$의 넓이의 최솟값은? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$6$",
      "$8$",
      "$6\\sqrt{2}$",
      "$8\\sqrt{2}$",
      "$12$"
    ],
    "answer": "①",
    "solution": "두 점의 좌표를 $\\mathrm{P}\\!\\left(u,\\dfrac{3}{u}\\right)$, $\\mathrm{Q}\\!\\left(v,-\\dfrac{12}{v}\\right)$ ($u > 0$, $v > 0$)이라 하자. 원점 $\\mathrm{O}(0,0)$과 두 점 $\\mathrm{P},\\mathrm{Q}$로 이루어진 삼각형 $\\mathrm{OPQ}$의 넓이 $S$는 $$S = \\dfrac{1}{2}\\left| u\\left(-\\dfrac{12}{v}\\right) - v\\left(\\dfrac{3}{u}\\right) \\right| = \\dfrac{1}{2}\\left(\\dfrac{12u}{v} + \\dfrac{3v}{u}\\right) = \\dfrac{6u}{v} + \\dfrac{3v}{2u}$$ 이다.\n\n$\\dfrac{6u}{v} > 0$, $\\dfrac{3v}{2u} > 0$이므로 산술평균과 기하평균의 관계에 의하여 $$S = \\dfrac{6u}{v} + \\dfrac{3v}{2u} \\ge 2\\sqrt{\\dfrac{6u}{v} \\cdot \\dfrac{3v}{2u}} = 2\\sqrt{9} = 6$$ 이다. (등호는 $\\dfrac{6u}{v} = \\dfrac{3v}{2u}$, 즉 $v=2u$일 때 성립한다.)\n\n따라서 넓이의 최솟값은 $6$이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "solutionImage": "assets/images/20_매산고_2학기_기말_고1_유사/q08-solution.svg",
    "solutionImageAlt": "파란 실선 y=3/x의 P(1,3)과 주황 점선 y=−12/x의 Q(2,−6)을 원점 O와 이어 삼각형 OPQ를 그렸다. 이 예는 Q의 가로좌표가 P의 두 배인 경우다.",
    "solutionPlan": {
      "status": "ATTACHED",
      "path": "archive/tools/geometry-equation/production/plans/20_매산고_2학기_기말_고1_유사/q08-solution.plan.json",
      "capability": "multi-curve-figure-v1"
    }
  },
  {
    "id": 9,
    "type": "객관식",
    "points": 4.6,
    "content": "$1$부터 $14$까지의 자연수가 하나씩 적혀 있는 $14$장의 카드에서 서로 다른 $2$장을 택할 때, $2$장의 카드에 적힌 두 수가 $1$ 이외의 공약수를 갖는 경우의 수는?",
    "choices": [
      "$25$",
      "$26$",
      "$27$",
      "$28$",
      "$29$"
    ],
    "answer": "④",
    "solution": "두 수가 $1$ 이외의 공약수를 가지려면 공통 소인수를 가져야 한다. $1$부터 $14$까지의 수 중에서 각 소수의 배수에서 $2$장을 택하는 경우를 센다.\n\n- $2$의 배수 ($2,4,6,8,10,12,14$의 $7$장): ${}_7\\mathrm{C}_2 = 21$  \n- $3$의 배수 ($3,6,9,12$의 $4$장): ${}_4\\mathrm{C}_2 = 6$  \n- $5$의 배수 ($5,10$의 $2$장): ${}_2\\mathrm{C}_2 = 1$  \n- $7$의 배수 ($7,14$의 $2$장): ${}_2\\mathrm{C}_2 = 1$  \n- $11,13$의 배수: 각각 $1$장뿐이므로 쌍이 없다.\n\n이 중에서 중복으로 세어진 쌍은 $6$의 배수($6,12$)에서 뽑은 $(6,12)$의 $1$가지뿐이다. 따라서 구하는 경우의 수는 $$21 + 6 + 1 + 1 - 1 = 28$$ 이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_APPLICATION"
  },
  {
    "id": 10,
    "type": "객관식",
    "points": 4.7,
    "content": "집합 $X=\\{x \\mid 0 \\le x \\le 4\\}$에서 $X$로의 함수 $$f(x) = \\begin{cases} ax & (0 \\le x < 2) \\\\  bx+c & (2 \\le x \\le 4) \\end{cases}$$ 이 일대일대응일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $a,b,c$는 상수이다.)\n\n<blockquote><보기> ㄱ. $0 < a < 2$ ㄴ. $ab > 0$이면 $a+b=3$ ㄷ. $ab < 0$이면 $2a+c=8$</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$0 \\le x < 2$에서 $f(x)=ax$가 일대일함수이고 함숫값이 $[0,4]$에 속해야 하므로 $a > 0$이고 이 구간의 치역은 $[0,2a)$이다. 남은 구간 $2 \\le x \\le 4$의 치역이 $[2a,4]$가 되어야 일대일대응이 되므로 $0 < 2a < 4 \\implies 0 < a < 2$이다.\n\n- ㄱ. $0 < a < 2$이므로 참이다.  \n- ㄴ. $ab > 0$이면 $b > 0$이므로 $f(2)=2b+c=2a$, $f(4)=4b+c=4$이다. 두 식을 빼면 $2b = 4-2a \\implies a+b=2$이다. 따라서 $a+b=3$은 거짓이다.  \n- ㄷ. $ab < 0$이면 $b < 0$이므로 $f(2)=2b+c=4$, $f(4)=4b+c=2a$이다. 두 식을 빼면 $2b = 2a-4$이고, $c = 4-2b = 4-(2a-4) = 8-2a$이므로 $2a+c = 8$이다. 따라서 참이다.\n\n그러므로 옳은 것은 ㄱ, ㄷ이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION"
  },
  {
    "id": 11,
    "type": "객관식",
    "points": 4.7,
    "content": "함수 $f(x)=\\dfrac{ax+b}{x+c}$의 정의역을 $A$, 치역을 $B$라 하자. $A-B=\\{3\\}$, $B-A=\\{-2\\}$이고, 함수 $y=f(x)$의 그래프가 점 $(1,-1)$을 지날 때, $a+b+c$의 값은?",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "유리함수 $f(x)=\\dfrac{ax+b}{x+c} = a + \\dfrac{b-ac}{x+c}$에서 정의역은 $A = \\{x \\mid x \\neq -c\\text{인 실수}\\}$이고, 치역은 $B = \\{y \\mid y \\neq a\\text{인 실수}\\}$이다.\n\n$A-B = \\{3\\}$이므로 $a = 3$이고, $B-A = \\{-2\\}$이므로 $-c = -2 \\implies c = 2$이다. 또한 그래프가 점 $(1,-1)$을 지나므로 $$f(1) = \\dfrac{3+b}{1+2} = -1 \\implies 3+b = -3 \\implies b = -6$$ 이다.\n\n따라서 $a+b+c = 3 - 6 + 2 = -1$이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH"
  },
  {
    "id": 12,
    "type": "객관식",
    "points": 4.7,
    "content": "다섯 영역 $\\mathrm{A},\\mathrm{B},\\mathrm{C},\\mathrm{D},\\mathrm{E}$가 다음 조건과 같이 서로 인접해 있을 때, $5$가지 색 중 일부 또는 전부를 사용하여 칠하는 경우의 수는? (단, 인접하는 영역에는 서로 다른 색을 칠한다.)\n\n- 세 영역 $\\mathrm{A},\\mathrm{B},\\mathrm{C}$는 서로 모두 인접한다.  \n- 세 영역 $\\mathrm{C},\\mathrm{D},\\mathrm{E}$는 서로 모두 인접한다.  \n- $\\mathrm{A},\\mathrm{B}$는 $\\mathrm{D},\\mathrm{E}$와 인접하지 않는다.",
    "choices": [
      "$720$",
      "$760$",
      "$800$",
      "$840$",
      "$900$"
    ],
    "answer": "①",
    "solution": "영역 $\\mathrm{C}$에 칠할 수 있는 색은 $5$가지이다. $\\mathrm{A}$와 $\\mathrm{B}$는 $\\mathrm{C}$와 다르고 서로도 달라야 하므로 $\\mathrm{A}$에 $4$가지, $\\mathrm{B}$에 $3$가지를 칠할 수 있다. 마찬가지로 $\\mathrm{D}$와 $\\mathrm{E}$는 $\\mathrm{C}$와 다르고 서로도 달라야 하며 $\\mathrm{A},\\mathrm{B}$와는 인접하지 않으므로 $\\mathrm{D}$에 $4$가지, $\\mathrm{E}$에 $3$가지를 칠할 수 있다.\n\n따라서 구하는 경우의 수는 $$5 \\times (4 \\times 3) \\times (4 \\times 3) = 5 \\times 12 \\times 12 = 720$$ 이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_APPLICATION"
  },
  {
    "id": 13,
    "type": "객관식",
    "points": 4.8,
    "content": "민수와 서준이를 포함한 $7$명이 $2$명, $2$명, $3$명의 $3$개 조로 나누어 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$ 세 지역으로 봉사활동을 가려고 할 때, 민수와 서준이가 같은 지역으로 봉사활동을 가는 방법의 수는? (단, 각 조는 서로 다른 지역으로 가야 하고, 봉사활동은 한 조에 한 곳으로만 가야 한다.)",
    "choices": [
      "$120$",
      "$130$",
      "$140$",
      "$145$",
      "$150$"
    ],
    "answer": "⑤",
    "solution": "민수와 서준이가 같은 조에 속하여 같은 지역으로 가야 하므로 두 사람이 속한 조의 인원에 따라 경우를 나눈다.\n\n1. 두 사람이 $2$명 조에 들어가는 경우:  \n   - 두 사람이 갈 지역을 정하는 방법: $3$가지  \n   - 남은 $5$명 중에서 $2$명 조에 갈 $2$명을 고르고, 남은 $2$개 지역에 $2$명 조와 $3$명 조를 배정하는 방법: ${}_5\\mathrm{C}_2 \\times 2! = 10 \\times 2 = 20$가지  \n   - 따라서 $3 \\times 20 = 60$가지  \n2. 두 사람이 $3$명 조에 들어가는 경우:  \n   - 두 사람이 갈 지역을 정하는 방법: $3$가지  \n   - 같은 $3$명 조에 들어갈 나머지 $1$명을 고르는 방법: ${}_5\\mathrm{C}_1 = 5$가지  \n   - 남은 $4$명을 $2$명씩 두 팀으로 나누어 남은 $2$개 지역에 각각 배정하는 방법: ${}_4\\mathrm{C}_2 = 6$가지  \n   - 따라서 $3 \\times 5 \\times 6 = 90$가지\n\n그러므로 구하는 방법의 수는 $60 + 90 = 150$이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION"
  },
  {
    "id": 14,
    "type": "객관식",
    "points": 4.9,
    "content": "함수 $y=\\dfrac{4x-3}{x}$의 그래프와 함수 $y=\\sqrt{4a-x}+a$의 그래프가 서로 다른 두 점에서 만날 때, 실수 $a$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M+m$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$F(x)=\\dfrac{4x-3}{x}=4-\\dfrac{3}{x}$, $G(x)=\\sqrt{4a-x}+a$ ($x \\le 4a$)라 하자. $x < 0$인 구간에서는 $F(x)$가 증가하고 $G(x)$가 감소하므로 $F(x)-G(x)$는 증가함수이다. 또한 $x$가 한없이 작아질 때 $F(x)-G(x) < 0$이고, 정의역의 오른쪽 끝($x \\to 0-$ 또는 $x=4a < 0$)에서 $F(x)-G(x) > 0$이므로 $x < 0$에서 항상 정확히 $1$개의 교점을 갖는다.\n\n따라서 $x > 0$인 구간에서 교점이 $1$개 더 존재해야 하므로 $a > 0$이어야 하고, $0 < x \\le 4a$에서 $F(4a) \\ge G(4a)$가 성립해야 한다. $$4 - \\dfrac{3}{4a} \\ge a \\implies 16a - 3 \\ge 4a^2 \\implies 4a^2 - 16a + 3 \\le 0$$ 이차방정식 $4a^2 - 16a + 3 = 0$의 두 근이 모두 양수이므로, 근과 계수의 관계에 의하여 최댓값 $M$과 최솟값 $m$의 합은 $$M + m = \\dfrac{16}{4} = 4$$ 이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH"
  },
  {
    "id": 15,
    "type": "객관식",
    "points": 5,
    "content": "$100$보다 크고 $650$보다 작은 세 자리 자연수 중에서 각 자리의 숫자가 모두 다르고, 일의 자리의 숫자가 홀수인 자연수의 개수는?",
    "choices": [
      "$184$",
      "$189$",
      "$194$",
      "$199$",
      "$204$"
    ],
    "answer": "④",
    "solution": "백의 자리 숫자에 따라 경우를 나누어 센다.\n\n1. 백의 자리가 홀수($1,3,5$)인 경우 ($3$가지):  \n   - 일의 자리는 백의 자리를 제외한 홀수 $4$가지, 십의 자리는 남은 $8$가지이므로 $$3 \\times 4 \\times 8 = 96\\text{개}$$  \n2. 백의 자리가 $2,4$인 경우 ($2$가지):  \n   - 일의 자리는 홀수 $5$가지, 십의 자리는 남은 $8$가지이므로 $$2 \\times 5 \\times 8 = 80\\text{개}$$  \n3. 백의 자리가 $6$인 경우 ($650$보다 작아야 하므로 십의 자리는 $0,1,2,3,4$):  \n   - 십의 자리가 짝수($0,2,4$)인 경우: $3 \\times 5 = 15$개  \n   - 십의 자리가 홀수($1,3$)인 경우: $2 \\times 4 = 8$개  \n   - 소계: $15 + 8 = 23$개\n\n따라서 구하는 자연수의 개수는 $96 + 80 + 23 = 199$이다.",
    "questionType": "객관식",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_APPLICATION"
  },
  {
    "id": 16,
    "type": "서답형",
    "points": 5,
    "content": "두 집합 $X=\\{1,2,3,4,5,6\\}$, $Y=\\{1,2,3,4,5,6,7\\}$에 대하여 $X$에서 $Y$로의 함수 $f$가 다음 두 조건을 만족시킬 때, 함수 $f$의 개수를 구하시오.\n\n<blockquote>(가) 일대일함수이다. (나) $f(2n-1) < f(2n+1)$ (단, $n=1,2$)</blockquote>",
    "choices": [],
    "answer": "$840$",
    "solution": "조건 (나)에 의하여 $f(1) < f(3) < f(5)$이다. 집합 $Y$의 $7$개 원소 중 $3$개를 택하여 작은 것부터 차례로 $f(1),f(3),f(5)$에 대응시키는 방법은 $${}_7\\mathrm{C}_3 = 35\\text{가지}$$ 이다.\n\n남은 $Y$의 원소 $4$개 중에서 $f(2),f(4),f(6)$에 서로 다른 값을 대응시키는 방법은 $${}_4\\mathrm{P}_3 = 4 \\times 3 \\times 2 = 24\\text{가지}$$ 이다.\n\n따라서 구하는 함수 $f$의 개수는 $35 \\times 24 = 840$이다.",
    "questionType": "서답형",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION"
  },
  {
    "id": 17,
    "type": "서답형",
    "points": 5,
    "content": "일차함수 $f$가 $f(1)=2$이고 모든 실수 $x$에 대하여 $f(2x)=2f(x)$를 만족시킨다. $g(x)=\\dfrac{f(x)-8}{f(x)+8}$일 때, 함수 $y=g(x)$의 그래프 위의 점 $\\mathrm{P}$와 점 $\\mathrm{A}(-4,1)$ 사이의 거리의 최솟값을 구하시오.",
    "choices": [],
    "answer": "$4$",
    "solution": "$f(x)=mx+n$ ($m \\neq 0$)이라 두면 $f(2x)=2f(x)$에서 $$2mx+n = 2mx+2n \\implies n=0$$ 이고, $f(1)=2$이므로 $m=2$, 즉 $f(x)=2x$이다.\n\n따라서 $$g(x) = \\dfrac{2x-8}{2x+8} = \\dfrac{x-4}{x+4} = 1 - \\dfrac{8}{x+4} \\quad (x \\neq -4)$$ 이다.\n\n$u = x+4$ ($u \\neq 0$)라 두면 점 $\\mathrm{P}$의 좌표는 $\\left(u-4, 1-\\dfrac{8}{u}\\right)$이므로 $$\\overline{\\mathrm{PA}}^2 = u^2 + \\left(-\\dfrac{8}{u}\\right)^2 = u^2 + \\dfrac{64}{u^2}$$ 이다.\n\n산술평균과 기하평균의 관계에 의하여 $$\\overline{\\mathrm{PA}}^2 = u^2 + \\dfrac{64}{u^2} \\ge 2\\sqrt{u^2 \\cdot \\dfrac{64}{u^2}} = 16$$ 이므로 거리의 최솟값은 $\\sqrt{16} = 4$이다. (등호는 $u^2 = 8$일 때 성립한다.)",
    "questionType": "서답형",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION"
  },
  {
    "id": 18,
    "type": "서답형",
    "points": 5,
    "content": "함수 $$f(x) = \\begin{cases} \\sqrt{-x-2} - 1 & (x \\le -2) \\\\  x + 1 & (-2 < x < 4) \\\\  -\\sqrt{x-4} + 5 & (x \\ge 4) \\end{cases}$$ 에 대하여 실수 전체의 집합을 정의역으로 하는 두 함수 $g,h$가 각각 다음과 같다. (i) 실수 $t$에 대하여 $g(t)$는 직선 $x=t$와 함수 $y=f(x)$의 그래프의 교점 중에서 $y$좌표가 양수인 점의 개수이다. (ii) $h(t)$는 직선 $y=t$와 함수 $y=f(x)$의 그래프의 교점의 개수이다. 방정식 $g(t)+h(t)=4$를 만족시키는 모든 정수 $t$의 값의 합을 구하시오.",
    "choices": [],
    "answer": "$10$",
    "solution": "$g(t)$는 최대 $1$, $h(t)$는 최대 $3$의 값을 가지므로 $g(t)+h(t)=4$가 성립하려면 $h(t)=3$이고 $g(t)=1$이어야 한다.\n\n세 구간에서 $f(x)$의 치역은 각각 $[-1,\\infty)$, $(-1,5)$, $(-\\infty,5]$이므로 세 치역의 공통부분에서 $h(t)=3$이 된다. 따라서 $-1 < t < 5$이고, 이 범위에 속하는 정수 $t$는 $0,1,2,3,4$이다.\n\n이 정수들에 대하여 $f(t)$의 값을 확인하면 $$f(0)=1 > 0, \\quad f(1)=2 > 0, \\quad f(2)=3 > 0, \\quad f(3)=4 > 0, \\quad f(4)=5 > 0$$ 으로 모두 양수이므로 $g(t)=1$이 성립한다.\n\n따라서 구하는 모든 정수 $t$의 값의 합은 $0+1+2+3+4 = 10$이다.",
    "questionType": "서답형",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH"
  },
  {
    "id": 19,
    "type": "서답형",
    "points": 10,
    "content": "함수 $y=\\dfrac{-3x-k^2+4k-9}{x+1}$에 대하여 다음 각 물음에 답하고 그 풀이 과정을 서술하시오.\n\n1) 그래프가 제$3$사분면과 제$4$사분면을 모두 지날 때(다른 사분면도 지날 수 있다) 실수 $k$의 값 또는 범위를 구하시오. [3점]  \n2) 그래프가 제$2$사분면, 제$3$사분면, 제$4$사분면을 지날 때 실수 $k$의 값 또는 범위를 구하시오. [3점]  \n3) 그래프가 모든 사분면을 지날 때 실수 $k$의 값 또는 범위를 구하시오. [4점]",
    "choices": [],
    "answer": "(1), (2)는 모든 실수 $k$; (3)은 해당하는 $k$가 없다",
    "solution": "분자를 정리하면 $$-3x - k^2 + 4k - 9 = -3(x+1) - \\bigl((k-2)^2 + 2\\bigr)$$ 이므로 $D = (k-2)^2 + 2$라 두면 모든 실수 $k$에 대하여 $D > 0$이고 $$y = -3 - \\dfrac{D}{x+1}$$ 이다.\n\n- $x < -1$일 때: $x+1 < 0$이므로 $-\\dfrac{D}{x+1} > 0$이다. $x$가 $-1$에 한없이 가까워지면 $y$의 값은 한없이 커지므로 $y > 0$인 점이 존재하여 제$2$사분면을 지난다.  \n- $x = -\\dfrac{1}{2}$일 때: $x < 0$이고 $y = -3 - 2D < 0$이므로 제$3$사분면을 지난다.  \n- $x > 0$일 때: $x+1 > 1$이므로 $y = -3 - \\dfrac{D}{x+1} < -3 < 0$이다. 따라서 그래프는 제$4$사분면을 지나며, 제$1$사분면은 지나지 않는다.\n\n이 성질은 모든 실수 $k$에 대하여 동일하게 성립하므로\n\n1) 모든 실수 $k$  \n2) 모든 실수 $k$  \n3) 해당하는 실수 $k$가 없다.",
    "questionType": "서답형",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH"
  },
  {
    "id": 20,
    "type": "서답형",
    "points": 10,
    "content": "함수 $f(x)=\\sqrt{x+a}+b$에 대하여 다음 조건을 만족시키는 두 정수 $a,b$의 모든 순서쌍 $(a,b)$의 개수를 구하는 과정을 서술하시오. [10점]\n\n<blockquote>(가) $a \\le 30$ (나) 함수 $y=f(x)$의 그래프가 제$1$사분면, 제$2$사분면, 제$3$사분면을 모두 지난다.</blockquote>",
    "choices": [],
    "answer": "$95$",
    "solution": "함수 $y=\\sqrt{x+a}+b$의 그래프는 시작점이 $(-a,b)$이고 오른쪽 위로 증가하는 곡선이다.\n\n1. $x$의 값이 한없이 커지면 $y$의 값도 한없이 커지므로 항상 제$1$사분면을 지난다.  \n2. 제$2$사분면을 지나려면 $x < 0$인 정의역이 존재해야 하므로 $-a < 0 \\implies a > 0$이어야 하고, $y$절편 $f(0) = \\sqrt{a}+b > 0$이어야 한다.  \n3. 제$3$사분면을 지나려면 시작점의 $y$좌표가 음수여야 하므로 $b < 0$이어야 한다.\n\n따라서 $1 \\le a \\le 30$인 정수 $a$에 대하여 $-\\sqrt{a} < b < 0$을 만족시키는 음의 정수 $b$의 개수를 센다. $b = -n$ ($n$은 자연수)이라 하면 $n < \\sqrt{a} \\implies n^2 < a$이다.\n\n- $a=1$: $0$개  \n- $2 \\le a \\le 4$ ($3$개): $n=1$ ($1$개) $\\implies 3 \\times 1 = 3$  \n- $5 \\le a \\le 9$ ($5$개): $n=1,2$ ($2$개) $\\implies 5 \\times 2 = 10$  \n- $10 \\le a \\le 16$ ($7$개): $n=1,2,3$ ($3$개) $\\implies 7 \\times 3 = 21$  \n- $17 \\le a \\le 25$ ($9$개): $n=1,2,3,4$ ($4$개) $\\implies 9 \\times 4 = 36$  \n- $26 \\le a \\le 30$ ($5$개): $n=1,2,3,4,5$ ($5$개) $\\implies 5 \\times 5 = 25$\n\n따라서 구하는 순서쌍 $(a,b)$의 개수는 $$3 + 10 + 21 + 36 + 25 = 95$$ 이다.",
    "questionType": "서답형",
    "curriculum": "2015",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH"
  }
];

window.examTitle = "20_매산고_2학기_기말_고1_유사";

window.examDisplayTitle = "2020학년도 매산고 고1 2학기 기말 유사";
