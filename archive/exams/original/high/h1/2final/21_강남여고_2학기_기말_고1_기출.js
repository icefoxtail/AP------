window.examTitle = "21_강남여고_2학기_기말_고1_기출";

window.questionBank = [
  {
    "id": 1,
    "level": "중",
    "category": "집합",
    "originalCategory": "집합",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-01",
    "standardUnit": "집합",
    "standardUnitOrder": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "도형"
    ],
    "wide": false,
    "content": "전체집합 $U$의 두 부분집합 $A,B$에 대하여 다음이 성립할 때, $A,B$ 사이의 포함관계를 벤 다이어그램으로 옳게 나타낸 것은? [2.1점]<br>$\\{(A^C\\cup B^C)\\cap(A\\cup B^C)\\}\\cap A=\\varnothing$",
    "choices": [],
    "answer": "①",
    "solution": "[키포인트] 주어진 식을 $A$와의 교집합부터 정리하여 포함관계로 바꾼다.\n주어진 식은 $A\\cap(A^C\\cup B^C)\\cap(A\\cup B^C)=(A\\cap B^C)\\cap(A\\cup B^C)=A\\cap B^C$이다.\n따라서 주어진 조건은 $A\\cap B^C=\\varnothing$과 같다.\n즉 $A$의 원소 중 $B$에 속하지 않는 원소가 없으므로 $A\\subseteq B$이다.\n따라서 이를 나타낸 벤 다이어그램은 ①이다.\n따라서 정답은 ①이다.",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q1.png",
    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q01-solution.svg",
    "solutionImageAlt": "A와 B의 포함관계를 나타낸 해설 Venn diagram",
    "solutionImageCaption": "A∩Bᶜ=∅이므로 A⊆B",
    "solutionImageSize": "full",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "subUnit": "집합의 뜻과 표현",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 2,
    "level": "중",
    "category": "명제",
    "originalCategory": "명제",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-02",
    "standardUnit": "명제",
    "standardUnitOrder": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [],
    "wide": false,
    "content": "실수 $x$에 대한 두 조건 $p:x^2+ax-8\\gt0$, $q:|x-1|\\le b$가 있다. $\\sim p$가 $q$이기 위한 필요충분조건이 되도록 하는 두 상수 $a,b$에 대하여 $a+b$의 값은? [2.2점]",
    "choices": [
      "$-1$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "②",
    "solution": "[키포인트] $\\sim p$가 나타내는 이차부등식의 해가 $|x-1|\\le b$의 구간과 정확히 같아야 한다.\n$\\sim p$는 $x^2+ax-8\\le0$이다. 이 부등식의 두 근은 $1-b$, $1+b$가 되어야 한다.\n두 근의 합은 $2$이므로 $-a=2$에서 $a=-2$이다.\n두 근의 곱은 $(1-b)(1+b)=1-b^2=-8$이므로 $b^2=9$이다. $|x-1|\\le b$가 구간을 나타내려면 $b\\ge0$이므로 $b=3$이다.\n따라서 $a+b=-2+3=1$이다.\n따라서 정답은 ②이다.",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "subUnit": "필요조건과 충분조건",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category",
    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q2-solution.svg",
    "solutionImageAlt": "해설 그림: 포물선과 x축의 교점 두 개, 꼭짓점을 표시한 그래프.",
    "solutionImageCaption": "포물선이 x축 이하인 구간은 두 근 사이이고, 근은 x=1을 중심으로 대칭이다. 정답은 ②이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 3,
    "level": "하",
    "category": "유리함수",
    "originalCategory": "유리함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-04",
    "standardUnit": "유리함수",
    "standardUnitOrder": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "그래프"
    ],
    "wide": false,
    "content": "함수 $y=\\dfrac{2x-3}{x-1}$의 그래프의 두 점근선의 교점의 좌표가 $(a,b)$일 때, $b-a$의 값은? [2.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "[키포인트] 유리함수를 상수항과 분수항으로 나누면 점근선을 바로 읽을 수 있다.\n$\\dfrac{2x-3}{x-1}=2-\\dfrac1{x-1}$이므로 점근선은 $x=1$, $y=2$이다.\n따라서 $(a,b)=(1,2)$이고 $b-a=2-1=1$이다.\n따라서 정답은 ①이다.",

    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q3-solution-v2.svg",

    "solutionImageAlt": "해설 그림: 유리함수와 두 점근선, 점근선의 교점을 나타낸 그래프.",

    "solutionImageCaption": "두 점근선이 만나는 위치에서 좌표를 읽어 차를 계산한다. 정답은 ①이다.",

    "solutionImageSize": "medium",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "subUnit": "유리함수의 그래프",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 4,
    "level": "하",
    "category": "무리함수",
    "originalCategory": "무리함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-05",
    "standardUnit": "무리함수",
    "standardUnitOrder": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [],
    "wide": false,
    "content": "다음 무리함수의 그래프 중 평행이동에 의하여 무리함수 $y=\\sqrt{2x}$의 그래프와 겹쳐지는 것은? [2.5점]",
    "choices": [
      "$y=\\sqrt{x}$",
      "$y=-\\sqrt{-2x}$",
      "$y=-\\sqrt{2x}+1$",
      "$y=\\sqrt{2x+1}-1$",
      "$y=\\sqrt{-2x-1}-1$"
    ],
    "answer": "④",
    "solution": "[키포인트] 평행이동에서는 그래프의 방향과 $x$의 계수는 변하지 않는다.\n$y=\\sqrt{2x}$를 $x$축 방향으로 $-\\dfrac12$, $y$축 방향으로 $-1$만큼 평행이동하면\n$y=\\sqrt{2(x+\\dfrac12)}-1=\\sqrt{2x+1}-1$이 된다.\n이는 ④와 같다.\n따라서 정답은 ④이다.",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "subUnit": "무리함수의 그래프",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category",
    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q4-solution.svg",
    "solutionImageAlt": "해설 그림: 평행이동 전후 무리함수 그래프와 두 시작점을 나타낸 그림.",
    "solutionImageCaption": "f(x)=√(2x), g(x)=√(2x+1)−1이다. g는 f를 왼쪽으로 1/2, 아래로 1만큼 옮긴 그래프이다(시작점 (0,0)에서 (−1/2,−1)로 이동). 정답은 ④이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 5,
    "level": "하",
    "category": "경우의 수",
    "originalCategory": "경우의 수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-06",
    "standardUnit": "경우의 수",
    "standardUnitOrder": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [],
    "wide": false,
    "content": "어느 커피숍에서 커피 4종류, 빵 6종류, 케이크 5종류를 판매하고 있다. 커피, 빵, 케이크를 각각 한 종류씩 주문할 때, 주문하는 방법의 수는? [2.7점]",
    "choices": [
      "$140$",
      "$120$",
      "$100$",
      "$80$",
      "$60$"
    ],
    "answer": "②",
    "solution": "[키포인트] 세 종류를 각각 하나씩 고르므로 곱의 법칙을 사용한다.\n커피는 $4$가지, 빵은 $6$가지, 케이크는 $5$가지이므로\n주문하는 방법의 수는 $4\\times6\\times5=120$이다.\n따라서 정답은 ②이다.",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "subUnit": "경우의 수의 기본 원리",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 6,
    "level": "중",
    "category": "순열",
    "originalCategory": "순열",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-07",
    "standardUnit": "순열",
    "standardUnitOrder": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [],
    "wide": false,
    "content": "다음 옳지 않은 것은? [2.7점]",
    "choices": [
      "$5!=120$",
      "${}_7C_3=35$",
      "${}_6P_2=30$",
      "${}_5C_5=1$",
      "${}_6P_0=0$"
    ],
    "answer": "⑤",
    "solution": "[키포인트] 순열과 조합의 기본값을 각각 확인한다.\n$5!=120$, ${}_7C_3=35$, ${}_6P_2=6\\times5=30$, ${}_5C_5=1$은 모두 옳다.\n한편 아무것도 택하지 않아 배열하는 경우는 한 가지이므로 ${}_6P_0=1$이다.\n따라서 옳지 않은 것은 ⑤이다.\n따라서 정답은 ⑤이다.",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "subUnit": "순열",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 7,
    "level": "중",
    "category": "순열",
    "originalCategory": "순열",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-07",
    "standardUnit": "순열",
    "standardUnitOrder": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [],
    "wide": false,
    "content": "강남여고 학생 3명과 금당고 학생 4명을 한 줄로 세울 때, 강남여고 학생끼리 이웃하도록 세우는 경우의 수는? [3점]",
    "choices": [
      "$640$",
      "$660$",
      "$680$",
      "$700$",
      "$720$"
    ],
    "answer": "⑤",
    "solution": "[키포인트] 강남여고 학생 3명을 하나의 묶음으로 본다.\n강남여고 학생 3명의 묶음과 금당고 학생 4명을 합하면 모두 $5$개의 대상을 배열하므로 $5!$가지이다.\n묶음 안의 강남여고 학생 3명은 $3!$가지로 배열할 수 있다.\n따라서 경우의 수는 $5!\\times3!=120\\times6=720$이다.\n따라서 정답은 ⑤이다.",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "subUnit": "조건이 있는 순열",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 8,
    "level": "하",
    "category": "조합",
    "originalCategory": "조합",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-08",
    "standardUnit": "조합",
    "standardUnitOrder": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [],
    "wide": false,
    "content": "댄스 동호회 회원 9명 중에서 4명의 대표를 뽑을 때, 특정한 세명 $A,B,C$중에서 $A,B$는 함께 뽑히고, $C$는 뽑히지 않도록 뽑는 방법의 수는? [3점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "②",
    "solution": "[키포인트] $A,B$는 반드시 포함하고 $C$는 제외한 뒤 나머지를 고른다.\n$A,B,C$를 제외한 회원은 $6$명이다. $A,B$를 이미 뽑았으므로 대표 $4$명을 만들기 위해 이 $6$명 중 $2$명을 고르면 된다.\n따라서 경우의 수는 ${}_6C_2=15$이다.\n따라서 정답은 ②이다.",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "subUnit": "조합의 활용",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 9,
    "level": "중",
    "category": "순열",
    "originalCategory": "순열",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-07",
    "standardUnit": "순열",
    "standardUnitOrder": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [],
    "wide": false,
    "content": "5개의 문자 $a,b,c,d,e$를 일렬로 배열할 때, 적어도 한쪽 끝에 모음이 오는 경우의 수는? [3.2점]",
    "choices": [
      "$72$",
      "$75$",
      "$78$",
      "$81$",
      "$84$"
    ],
    "answer": "⑤",
    "solution": "[키포인트] 전체 배열에서 양쪽 끝이 모두 자음인 경우를 빼는 것이 간단하다.\n전체 배열은 $5!=120$가지이다.\n양쪽 끝에 올 자음 두 개를 순서 있게 고르는 방법은 ${}_3P_2=6$가지이고, 가운데 세 문자를 배열하는 방법은 $3!=6$가지이다.\n따라서 양쪽 끝이 모두 자음인 경우는 $6\\times6=36$가지이다.\n구하는 경우의 수는 $120-36=84$이다.\n따라서 정답은 ⑤이다.",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "subUnit": "조건이 있는 순열",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 10,
    "level": "중",
    "category": "집합",
    "originalCategory": "집합",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-01",
    "standardUnit": "집합",
    "standardUnitOrder": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [],
    "wide": false,
    "content": "전체집합 $U=\\{1,2,3,4,5,6,7,8\\}$의 두 부분집합 $A=\\{3,4\\}$, $B=\\{4,5,6\\}$에 대하여 $U$의 부분집합 $X$가 $A\\cup X=X$, $(B-A)\\cap X=\\{6\\}$을 만족시킨다. $n(X)=5$일 때, 모든 $X$의 개수는? [3점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "[키포인트] 두 집합 조건에서 반드시 들어갈 원소와 들어가면 안 되는 원소를 먼저 정한다.\n$A\\cup X=X$이므로 $3,4$는 반드시 $X$에 들어간다.\n$B-A=\\{5,6\\}$이고 $(B-A)\\cap X=\\{6\\}$이므로 $6$은 들어가고 $5$는 들어가지 않는다.\n따라서 $X$에는 $3,4,6$이 반드시 들어가며, 원소의 개수가 $5$이므로 $\\{1,2,7,8\\}$ 중에서 $2$개를 더 고른다.\n그 방법의 수는 ${}_4C_2=6$이다.\n따라서 정답은 ③이다.",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "subUnit": "집합의 원소의 개수",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 11,
    "level": "중",
    "category": "함수",
    "originalCategory": "함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-03",
    "standardUnit": "함수",
    "standardUnitOrder": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "도형"
    ],
    "wide": false,
    "content": "두 함수 $f,g$가 그림과 같을 때, $(g\\circ f)^{-1}(2)+(f\\circ g)^{-1}(2)$의 값을 구하면? [3.3점]",
    "choices": [
      "$8$",
      "$7$",
      "$6$",
      "$5$",
      "$4$"
    ],
    "answer": "③",
    "solution": "[키포인트] 그림의 대응을 따라 합성함수의 값을 먼저 만든 뒤 역함수의 뜻을 적용한다.\n그림에서 $f(1)=2$, $f(2)=3$, $f(3)=4$, $f(4)=1$이고, $g(1)=2$, $g(2)=1$, $g(3)=4$, $g(4)=3$이다.\n따라서 $(g\\circ f)(4)=g(1)=2$이므로 $(g\\circ f)^{-1}(2)=4$이다.\n또 $(f\\circ g)(2)=f(1)=2$이므로 $(f\\circ g)^{-1}(2)=2$이다.\n따라서 구하는 값은 $4+2=6$이다.\n따라서 정답은 ③이다.",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q11.png",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "subUnit": "합성함수",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category",
    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q11-solution.svg",
    "solutionImageAlt": "해설 그림: 점과 도형의 관계를 확인한다.",
    "solutionImageCaption": "g∘f의 합성 대응이다. 마지막 열의 2에서 시작하여 강조된 경로를 거슬러 올라가 역함수 입력을 찾는다. f∘g의 합성 대응이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 12,
    "level": "중",
    "category": "유리함수",
    "originalCategory": "유리함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-04",
    "standardUnit": "유리함수",
    "standardUnitOrder": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "그래프"
    ],
    "wide": false,
    "content": "그림과 같이 직선 $x=n$ $(n=1,2,3,\\cdots)$이 두 함수 $y=\\dfrac4x$와 $y=\\dfrac4{x+1}$의 그래프에 의하여 잘린 선분의 길이를 $f(n)$이라 할 때, $f(1)+f(2)+f(3)+f(4)+f(5)$의 값은? [3.5점]",
    "choices": [
      "$\\dfrac73$",
      "$\\dfrac83$",
      "$3$",
      "$\\dfrac{10}3$",
      "$\\dfrac{11}3$"
    ],
    "answer": "④",
    "solution": "[키포인트] 같은 $x=n$에서 두 함수값의 차를 구하면 선분의 길이가 된다.\n$f(n)=\\dfrac4n-\\dfrac4{n+1}=4\\left(\\dfrac1n-\\dfrac1{n+1}\\right)$이다.\n따라서\n$f(1)+\\cdots+f(5)=4\\left(1-\\dfrac16\\right)=\\dfrac{10}{3}$이다.\n따라서 정답은 ④이다.",

    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q12-solution-v2.svg",

    "solutionImageAlt": "해설 그림: 두 유리함수 그래프와 x=2에서의 세로 선분.",

    "solutionImageCaption": "예: n=2일 때 직선 x=2가 두 그래프와 만나는 점을 P, Q라 하면 선분 PQ의 길이가 f(2)이다. 이 길이를 n=1부터 5까지 더한다. 정답은 ④이다.",

    "solutionImageSize": "full",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q12.png",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "subUnit": "유리함수의 그래프",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 13,
    "level": "중",
    "category": "무리함수",
    "originalCategory": "무리함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-05",
    "standardUnit": "무리함수",
    "standardUnitOrder": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "그래프"
    ],
    "wide": false,
    "content": "무리함수 $y=\\sqrt{ax+b}+c$의 그래프가 오른쪽 그림과 같을 때, $\\dfrac{|a|}{a}+\\dfrac{|b|}{b}+\\dfrac{|c|}{c}$의 값은? [3.3점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "[키포인트] 무리함수 그래프의 끝점과 진행 방향으로 $a,b,c$의 부호를 판단한다.\n그림의 끝점은 $(3,-1)$이므로 $c=-1\\lt0$이고 $-\\dfrac{b}{a}=3$이다.\n그래프가 왼쪽으로 뻗으므로 정의역이 $x\\le3$인 형태여서 $a\\lt0$이다.\n$-\\dfrac{b}{a}=3$과 $a\\lt0$에서 $b=-3a\\gt0$이다.\n따라서 $\\dfrac{|a|}{a}=-1$, $\\dfrac{|b|}{b}=1$, $\\dfrac{|c|}{c}=-1$이므로 합은 $-1$이다.\n따라서 정답은 ②이다.",

    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q13-solution-v2.svg",

    "solutionImageAlt": "해설 그림: 끝점 (3,−1)에서 왼쪽으로 뻗는 무리함수 그래프.",

    "solutionImageCaption": "예: 끝점과 그래프가 뻗는 방향에서 근호 안 계수와 바깥 상수의 부호를 판단한다. 정답은 ②이다.",

    "solutionImageSize": "medium",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q13.png",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "subUnit": "무리함수의 그래프",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 14,
    "level": "중",
    "category": "함수",
    "originalCategory": "함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-03",
    "standardUnit": "함수",
    "standardUnitOrder": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "그래프"
    ],
    "wide": false,
    "content": "일차함수 $f(x)$에 대하여 함수 $y=\\dfrac{f(x)+5}{2-f(x)}$의 그래프의 점근선은 두 직선 $x=4$, $y=-1$이다. $f(1)=5$일 때, $f(3)$의 값은? [3.3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "①",
    "solution": "[키포인트] 수직점근선에서는 분모가 $0$이 된다.\n점근선이 $x=4$이므로 $2-f(4)=0$, 즉 $f(4)=2$이다.\n일차함수 $f$는 두 점 $(1,5)$, $(4,2)$를 지나므로 기울기는 $\\dfrac{2-5}{4-1}=-1$이다.\n따라서 $f(3)=5-1\\times(3-1)=3$이다.\n따라서 정답은 ①이다.",

    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q14-solution-v2.svg",

    "solutionImageAlt": "해설 그림: 두 좌표점을 지나는 일차함수와 수평 기준선.",

    "solutionImageCaption": "분모가 0이 되는 x=4에서 f(4)=2를 얻고, 주어진 다른 점과 함께 일차함수를 정한다. 정답은 ①이다.",

    "solutionImageSize": "full",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "subUnit": "함수의 뜻과 대응",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 15,
    "level": "중",
    "category": "순열",
    "originalCategory": "순열",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-07",
    "standardUnit": "순열",
    "standardUnitOrder": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [],
    "wide": false,
    "content": "1부터 6까지의 자연수가 각각 하나씩 적힌 6장의 카드를 모두 일렬로 나열할 때, 서로 이웃하는 두 카드에 적힌 수를 곱하여 만들어지는 5개의 수가 모두 짝수인 경우의 수는? [3.4점]",
    "choices": [
      "$64$",
      "$72$",
      "$100$",
      "$128$",
      "$144$"
    ],
    "answer": "⑤",
    "solution": "[키포인트] 이웃한 두 수의 곱이 모두 짝수이려면 홀수 카드끼리는 서로 이웃할 수 없다.\n짝수 카드 $2,4,6$을 먼저 배열하는 방법은 $3!$가지이다. 그러면 짝수 카드의 앞뒤로 홀수를 넣을 수 있는 자리가 모두 $4$곳 생긴다.\n홀수 카드 $1,3,5$가 서로 이웃하지 않으려면 이 $4$곳 중 서로 다른 $3$곳을 골라 한 장씩 놓아야 한다. 자리 선택은 ${}_4C_3$가지, 홀수 배열은 $3!$가지이다.\n따라서 경우의 수는 $3!\\times{}_4C_3\\times3!=6\\times4\\times6=144$이다.\n따라서 정답은 ⑤이다.",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "subUnit": "조건이 있는 순열",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 16,
    "level": "중",
    "category": "유리함수",
    "originalCategory": "유리함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-04",
    "standardUnit": "유리함수",
    "standardUnitOrder": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "도형",
      "그래프"
    ],
    "wide": false,
    "content": "초점거리가 4로 일정한 렌즈가 있다. 렌즈에서 상이 생긴 지점까지 거리를 $x$라 하고, 렌즈에서 물체까지의 거리를 $y$라 할 때, $\\dfrac1x+\\dfrac1y=\\dfrac14$의 식이 성립한다. 점 $(x,y)$를 좌표평면 위에 나타내면 점근선이 직선 $x=a$, $y=b$인 유리함수의 그래프의 일부라고 할 때, 두 상수 $a,b$의 합 $a+b$의 값은? [3.4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "[키포인트] 주어진 식을 $y$에 대하여 정리하여 유리함수의 점근선을 찾는다.\n$\\dfrac1x+\\dfrac1y=\\dfrac14$에서 $4x+4y=xy$이므로\n$y=\\dfrac{4x}{x-4}=4+\\dfrac{16}{x-4}$이다.\n따라서 점근선은 $x=4$, $y=4$이므로 $a=b=4$이다.\n따라서 $a+b=8$이다.\n따라서 정답은 ③이다.",

    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q16-solution-v2.svg",

    "solutionImageAlt": "해설 그림: 양의 거리 구간의 유리함수 가지와 수직·수평 점근선.",

    "solutionImageCaption": "양의 거리 조건을 만족하는 가지에서 두 점근선을 확인한다. 정답은 ③이다.",

    "solutionImageSize": "full",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q16.png",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "subUnit": "유리함수의 활용",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 17,
    "level": "상",
    "category": "유리함수",
    "originalCategory": "유리함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-04",
    "standardUnit": "유리함수",
    "standardUnitOrder": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "그래프"
    ],
    "wide": false,
    "content": "1보다 큰 실수 $a$에 대하여 직선 $x=a$가 두 함수 $y=\\dfrac1{x-1}$, $y=-4x$의 그래프와 만나는 점을 각각 $P,Q$라 하자. 선분 $PQ$ 길이의 최솟값은? [3.4점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "[키포인트] 두 점의 $x$좌표가 같으므로 세로 길이를 식으로 나타낸 뒤 완전제곱을 이용한다.\n$a\\gt1$이므로 $P$의 $y$좌표는 $\\dfrac1{a-1}\\gt0$, $Q$의 $y$좌표는 $-4a\\lt0$이다. 따라서\n$PQ=\\dfrac1{a-1}+4a$이다.\n$t=a-1\\gt0$이라 두면 $PQ=\\dfrac1t+4t+4$이다.\n$4t+\\dfrac1t-4=\\dfrac{(2t-1)^2}{t}\\ge0$이므로 $4t+\\dfrac1t\\ge4$이다.\n등호는 $2t-1=0$, 즉 $t=\\dfrac12$일 때 성립한다.\n따라서 $PQ$의 최솟값은 $4+4=8$이다.\n따라서 정답은 ④이다.",

    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q17-solution-v2.svg",

    "solutionImageAlt": "해설 그림: 유리함수와 직선 위 두 점, 같은 x좌표의 세로 선분.",

    "solutionImageCaption": "예: a=3/2일 때 P(3/2, 2), Q(3/2, −6)이고 선분 PQ는 두 그래프 사이의 세로 거리이다. 일반적인 a에 대한 길이식을 정리해 최솟값을 구한다. 정답은 ④이다.",

    "solutionImageSize": "full",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "subUnit": "유리함수의 활용",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 18,
    "level": "중",
    "category": "경우의 수",
    "originalCategory": "경우의 수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-06",
    "standardUnit": "경우의 수",
    "standardUnitOrder": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "도형"
    ],
    "wide": false,
    "content": "그림의 $A,B,C,D,E$ 5개의 영역을 서로 다른 4가지 색으로 칠하려고 한다. 같은 색은 중복하여 사용할 수 있지만 인접한 영역은 서로 다른 색으로 칠할 때, 칠하는 경우의 수는? [3.5점]",
    "choices": [
      "$128$",
      "$120$",
      "$112$",
      "$96$",
      "$72$"
    ],
    "answer": "⑤",
    "solution": "[키포인트] 가운데 영역 $A$의 색을 먼저 정한 뒤 바깥 네 영역의 인접 조건을 센다.\n$A$의 색은 $4$가지이다. $A$와 인접한 $B$의 색은 $3$가지, $B$와 인접한 $C$의 색은 $2$가지이다.\n$A,B,C$의 색을 고정하자. $D$는 $A,C$와 달라야 하므로 $2$가지이다. 이 중 $D=B$인 경우에는 $E$가 $A,B$와 다른 색이면 되므로 $2$가지이고, $D\\ne B$인 경우에는 $E$가 $A,B,D$와 모두 달라야 하므로 $1$가지이다.\n따라서 고정된 $A,B,C$에 대해 $(D,E)$는 $2+1=3$가지이다.\n전체 경우의 수는 $4\\times3\\times2\\times3=72$이다.\n따라서 정답은 ⑤이다.",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q18.png",
    "subUnitKey": "H15-SB-06-COUNTING_APPLICATION",
    "subUnit": "경우의 수의 활용",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 19,
    "level": "상",
    "category": "경우의 수",
    "originalCategory": "경우의 수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-06",
    "standardUnit": "경우의 수",
    "standardUnitOrder": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "도형"
    ],
    "wide": false,
    "content": "오른쪽 그림과 같이 네 지점 $A,B,C,D$를 연결하는 도로망이 있다. $C$지점과 $D$지점 사이에 도로를 추가하여 $A$지점에서 $B$지점까지 이동하는 모든 경우의 수가 60 이상이 되도록 만들려고 한다. 각 지점은 한 번씩만 지날 수 있다고 할 때, $C$지점과 $D$지점 사이에 추가 연결해야 하는 도로의 개수의 최솟값은? [3.5점]",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "②",
    "solution": "[키포인트] 그림의 평행한 도로 개수를 읽고, $C-D$ 도로를 이용하지 않는 경로와 이용하는 경로를 나누어 센다.\n그림에서 $A-C$는 $2$개, $C-B$는 $1$개, $A-D$는 $3$개, $D-B$는 $2$개의 도로로 연결되어 있다. $C-D$에 새로 놓는 도로의 수를 $k$라 하자.\n$C-D$를 이용하지 않는 경로는 $A-C-B$가 $2\\times1=2$가지, $A-D-B$가 $3\\times2=6$가지이므로 모두 $8$가지이다.\n$C-D$를 이용하는 경로는 $A-C-D-B$가 $2\\times k\\times2=4k$가지, $A-D-C-B$가 $3\\times k\\times1=3k$가지이다.\n따라서 전체는 $8+7k$가지이고 $8+7k\\ge60$이어야 한다. 즉 $7k\\ge52$이므로 가장 작은 자연수 $k$는 $8$이다.\n따라서 정답은 ②이다.",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q19.png",
    "subUnitKey": "H15-SB-06-COUNTING_APPLICATION",
    "subUnit": "경우의 수의 활용",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 20,
    "level": "상",
    "category": "조합",
    "originalCategory": "조합",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-08",
    "standardUnit": "조합",
    "standardUnitOrder": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "그래프"
    ],
    "wide": false,
    "content": "오른쪽 그림과 같이 좌표평면 위에 15개의 점이 있다. 이 점 중에서 세 점을 꼭짓점으로 하는 삼각형을 만들 때, 한 꼭짓점이 점 $P$인 삼각형의 개수를 구하면? [3.8점]",
    "choices": [
      "$91$",
      "$88$",
      "$85$",
      "$82$",
      "$79$"
    ],
    "answer": "④",
    "solution": "[키포인트] $P$ 이외의 두 점을 고른 전체 경우에서 $P$와 일직선이 되는 두 점의 선택을 뺀다.\n$P$ 이외의 점은 $14$개이므로 두 점을 고르는 방법은 ${}_{14}C_2=91$가지이다.\n이 중 $P$와 같은 가로줄에는 다른 점이 $4$개 있으므로 일직선이 되는 선택은 ${}_4C_2=6$가지이다.\n$P$와 같은 세로줄에는 다른 점이 $2$개 있어 $1$가지, 왼쪽 아래 대각선과 오른쪽 아래 대각선에도 각각 다른 점이 $2$개씩 있어 각각 $1$가지가 제외된다.\n따라서 일직선이 되는 선택은 $6+1+1+1=9$가지이다.\n구하는 삼각형의 개수는 $91-9=82$이다.\n따라서 정답은 ④이다.",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q20.png",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "subUnit": "조합의 활용",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category",
    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q20-solution.svg",
    "solutionImageAlt": "해설 그림: 좌표평면에 가로 5개, 세로 3개로 놓인 15개의 점이 있고, 맨 윗줄 가운데 점 P를 지나는 가로선과 P에서 아래로 향하는 세로선, P에서 왼쪽 아래와 오른쪽 아래로 향하는 두 대각선이 그어져 있다.",
    "solutionImageCaption": "P 이외의 14개 점에서 두 점을 고르는 방법은 91가지이다. P와 일직선이 되는 선택은 가로줄 6가지, 세로줄 1가지, 왼쪽 아래 대각선 1가지, 오른쪽 아래 대각선 1가지로 모두 9가지이다. 따라서 91−9=82이다. 따라서 답은 ④이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 21,
    "level": "상",
    "category": "순열",
    "originalCategory": "순열",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-07",
    "standardUnit": "순열",
    "standardUnitOrder": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "도형"
    ],
    "wide": false,
    "content": "오른쪽 그림과 같이 9칸으로 이루어진 진열장이 있다. 서로 다른 화분 6개를 1층에 1개, 2층에 2개, 3층에 3개 배치하는 경우의 수가 $5^a\\times2^b\\times3^c$일 때, $a+b+c$의 값을 구하면? [3.8점]",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "①",
    "solution": "[키포인트] 층별로 사용할 칸을 정한 뒤 서로 다른 화분을 선택된 칸에 배열한다.\n3층은 세 칸을 모두 사용하고, 2층은 세 칸 중 두 칸을 고르므로 ${}_3C_2=3$가지, 1층은 세 칸 중 한 칸을 고르므로 ${}_3C_1=3$가지이다.\n따라서 사용할 여섯 칸을 정하는 방법은 $3\\times3=9$가지이다.\n선택된 여섯 칸에 서로 다른 화분 $6$개를 놓는 방법은 $6!=720$가지이므로 전체는 $9\\times720=6480$가지이다.\n$6480=5^1\\times2^4\\times3^4$이므로 $a=1$, $b=4$, $c=4$이다.\n따라서 $a+b+c=9$이다.\n따라서 정답은 ①이다.",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q21.png",
    "imageSize": "large",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "subUnit": "조건이 있는 순열",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 22,
    "level": "중",
    "category": "유리함수",
    "originalCategory": "유리함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-04",
    "standardUnit": "유리함수",
    "standardUnitOrder": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "그래프"
    ],
    "wide": false,
    "content": "함수 $y=f(x)$의 그래프가 그림과 같다. $f(x)$의 역함수가 $g(x)=\\dfrac{ax+b}{x+c}$일 때, $2a+b+c$의 값은? [3.5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "[키포인트] 역함수의 그래프는 원래 그래프를 직선 $y=x$에 대하여 대칭이동한 것이므로 점근선의 역할이 서로 바뀐다.\n그림에서 $f$의 점근선은 $x=2$, $y=1$이고 $f(1)=0$이다.\n따라서 역함수 $g$의 점근선은 $x=1$, $y=2$이고 $g(0)=1$이다.\n$g(x)=\\dfrac{ax+b}{x+c}$의 수평점근선은 $y=a$이므로 $a=2$이고, 수직점근선은 $x=-c$이므로 $c=-1$이다.\n또 $g(0)=\\dfrac{b}{c}=1$이므로 $b=-1$이다.\n따라서 $2a+b+c=4-1-1=2$이다.\n따라서 정답은 ①이다.",

    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q22-solution-v2.svg",

    "solutionImageAlt": "해설 그림: 역함수의 그래프와 대칭축, 점근선, g(0)의 점을 나타낸 좌표 그림.",

    "solutionImageCaption": "역함수의 점근선 x=1, y=2와 g(0)=1을 확인한다. 정답은 ①이다.",

    "solutionImageSize": "full",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q22.png",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "subUnit": "유리함수의 그래프",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 23,
    "level": "상",
    "category": "함수",
    "originalCategory": "함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-03",
    "standardUnit": "함수",
    "standardUnitOrder": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "그래프"
    ],
    "wide": false,
    "content": "그림과 같이 두 상수 $a,b$에 대하여 함수 $f(x)=a\\sqrt{x+5}+b$의 그래프와 역함수 $f^{-1}(x)$의 그래프가 만나는 점을 $A$라 하자. 곡선 $y=f(x)$ 위의 점 $B(-1,7)$과 곡선 $y=f^{-1}(x)$ 위의 점 $C$에 대하여 삼각형 $ABC$는 $\\overline{AB}=\\overline{AC}$인 이등변삼각형이다. 삼각형 $ABC$의 넓이가 64일 때, $a+b$의 값은? (단, 점 $C$의 $x$좌표는 점 $A$의 $x$좌표보다 작다.) [3.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "[키포인트] 함수와 역함수의 그래프는 직선 $y=x$에 대하여 대칭이므로 대응하는 두 점을 이용한다.\n그림에서 $f$는 증가함수이고 $A$는 $B$보다 오른쪽에 있다.\n교점 $A=(u,v)$에서는 $v=f(u)$, $u=f(v)$이다.\n$u<v$라면 증가성에 의해 $v=f(u)<f(v)=u$가 되어 모순이다.\n$u>v$도 같은 이유로 모순이므로 $u=v$이다. 따라서 $A=(t,t)$로 놓을 수 있다.\n$A$가 $B(-1,7)$보다 오른쪽이므로 $t>-1$이다.\n증가성에 의해 $t=f(t)>f(-1)=7$이다.\n$B$를 직선 $y=x$에 대하여 대칭이동한 점을 $B'=(7,-1)$이라 하면 $B'$는 역함수 그래프 위에 있고 $AB'=AB$이다.\n또한 $7<t$이므로 $B'$는 $A$의 왼쪽에 있다.\n역함수도 증가하므로 그 그래프에서 $x<t$인 점은 $y<t$이다.\n이 가지에서 $x$가 커질수록 $A$까지의 가로거리 $t-x$와 세로거리 $t-f^{-1}(x)$가 모두 줄어들어 $A$까지의 거리도 줄어든다.\n따라서 $A$의 왼쪽에서 $AC=AB$를 만족하는 점은 하나뿐이므로 $C=B'=(7,-1)$이다. $BC$의 중점은 $(3,3)$이고 $BC$는 직선 $y=x$에 수직이다. $BC=8\\sqrt2$이고, $A$에서 $BC$까지의 높이는 $\\sqrt2(t-3)$이다.\n삼각형의 넓이가 $64$이므로 $\\dfrac12\\times8\\sqrt2\\times\\sqrt2(t-3)=64$에서 $8(t-3)=64$, 따라서 $t=11$이다.\n그러므로 $A=(11,11)$이고 $f(11)=11$이다. 또한 $B(-1,7)$이 그래프 위에 있으므로 $2a+b=7$, $f(11)=4a+b=11$이다.\n두 식을 빼면 $2a=4$이므로 $a=2$, $b=3$이다. 따라서 $a+b=5$이다.\n따라서 정답은 ③이다.",

    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q23-solution-v2.svg",

    "solutionImageAlt": "해설 그림: 함수와 역함수 그래프, 대칭축 y=x, 점 A·B·C와 삼각형을 나타낸 그림.",

    "solutionImageCaption": "g는 f의 역함수이다. B와 C는 대칭축 y=x에 대한 대응점이고, A는 교점이다. 삼각형의 구조를 확인한다. 정답은 ③이다.",

    "solutionImageSize": "full",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q23.png",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "subUnit": "역함수",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 24,
    "level": "중",
    "category": "순열",
    "originalCategory": "순열",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-07",
    "standardUnit": "순열",
    "standardUnitOrder": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "도형"
    ],
    "wide": false,
    "content": "그림과 같이 의자 6개가 나란히 설치되어 있다. 여학생 2명과 남학생 3명이 모두 의자에 앉을 때, 여학생이 이웃하지 않게 앉는 경우의 수를 구하면? (단 두 학생 사이에 빈 의자가 있는 경우는 이웃하지 않는 것으로 한다.) [3.6점]",
    "choices": [
      "$72$",
      "$120$",
      "$288$",
      "$480$",
      "$720$"
    ],
    "answer": "④",
    "solution": "[키포인트] 여학생이 앉을 두 자리만 서로 이웃하지 않게 고른 뒤 학생들을 배열한다.\n의자 $6$개 중 두 자리를 고르는 방법은 ${}_6C_2=15$가지이고, 서로 이웃한 두 자리를 고르는 방법은 $5$가지이다.\n따라서 여학생 자리의 선택은 $15-5=10$가지이다.\n선택한 두 자리에 여학생을 앉히는 방법은 $2!$가지, 남은 네 자리 중 세 자리에 남학생을 앉히는 방법은 ${}_4P_3=24$가지이다.\n여학생 자리를 정한 뒤 남은 네 자리에서 남학생 세 명을 배치하는 ${}_4P_3=24$가지에는 빈 의자의 위치까지 함께 정해진다.\n따라서 경우의 수는 $10\\times2\\times24=480$이다.\n따라서 정답은 ④이다.",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q24.png",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "subUnit": "조건이 있는 순열",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 25,
    "level": "상",
    "category": "함수",
    "originalCategory": "함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-03",
    "standardUnit": "함수",
    "standardUnitOrder": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [],
    "wide": false,
    "content": "집합 $X=\\{1,2,3,4,5,6\\}$에 대하여 다음 조건을 만족시키는 함수 $f:X\\to X$의 개수는? [4점]<br><div class=\"note-box\">(가) $f$는 일대일대응이다.<br>(나) $f(f(1))=1$<br>(다) $f(2)-f(1)=2$</div>",
    "choices": [
      "$36$",
      "$40$",
      "$44$",
      "$48$",
      "$52$"
    ],
    "answer": "①",
    "solution": "[키포인트] $f(1)$의 값을 가능한 경우로 나누고 일대일대응 조건으로 나머지 대응을 센다.\n$f(1)=r$라 하면 $f(2)=r+2$이므로 $r=1,2,3,4$만 가능하다.\n$r=1$이면 $f(1)=1$, $f(2)=3$이고 나머지 네 원소의 대응은 $4!=24$가지이다.\n$r=2$이면 $f(f(1))=f(2)=1$이어야 하지만 $f(2)=4$이므로 불가능하다.\n$r=3$이면 $f(3)=1$, $f(2)=5$가 정해지고 나머지는 $3!=6$가지이다.\n$r=4$이면 $f(4)=1$, $f(2)=6$이 정해지고 나머지는 $3!=6$가지이다.\n따라서 함수의 개수는 $24+6+6=36$이다.\n따라서 정답은 ①이다.",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "subUnit": "함수의 뜻과 대응",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 26,
    "level": "중",
    "category": "순열",
    "originalCategory": "순열",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-07",
    "standardUnit": "순열",
    "standardUnitOrder": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "tags": [
      "서술형"
    ],
    "wide": false,
    "content": "서술형1]<br>부등식 ${}_6P_r\\le2\\times{}_6P_{r-2}$를 만족시키는 자연수 $r$의 값을 구하여라. (단, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$6$",
    "solution": "[키포인트] 두 순열의 비를 이용하여 $r$의 범위를 직접 비교한다.\n${}_6P_{r-2}$가 정의되므로 $2\\le r\\le6$이다.\n${}_6P_r={}_6P_{r-2}(8-r)(7-r)$이므로 주어진 부등식에서 양수인 ${}_6P_{r-2}$로 나누면\n$(8-r)(7-r)\\le2$이다.\n$r=2,3,4,5$일 때 왼쪽 값은 각각 $30,20,12,6$으로 모두 $2$보다 크고, $r=6$일 때는 $2$이다.\n따라서 구하는 값은 $r=6$이다.",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "subUnit": "조건이 있는 순열",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 27,
    "level": "중",
    "category": "무리함수",
    "originalCategory": "무리함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-05",
    "standardUnit": "무리함수",
    "standardUnitOrder": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "tags": [
      "서술형",
      "그래프"
    ],
    "wide": false,
    "content": "서술형2]<br>함수 $f(x)=\\dfrac{ax+b}{x+c}$의 그래프가 오른쪽 그림과 같을 때, 함수 $g(x)=\\sqrt{ax+b}+c$의 그래프가 지나는 사분면을 구하시오. [5점]<br>(단, 풀이과정을 자세히 쓰시오.)",
    "choices": [],
    "answer": "제2사분면과 제3사분면",
    "solution": "[키포인트] 유리함수 그래프의 점근선과 절편으로 $a,b,c$를 정한 뒤 무리함수의 위치를 판단한다.\n그림에서 $f(x)$의 수평점근선은 $y=-2$이므로 $a=-2$이고, 수직점근선은 $x=1$이므로 $-c=1$, 즉 $c=-1$이다.\n또 그래프의 $y$절편이 $1$이므로 $f(0)=\\dfrac{b}{c}=1$에서 $b=-1$이다.\n따라서 $g(x)=\\sqrt{-2x-1}-1$이다. 정의역은 $x\\le-\\dfrac12$이다.\n$-1\\lt x\\le-\\dfrac12$에서는 $x\\lt0$, $-1\\le g(x)\\lt0$이므로 제3사분면을 지나고, $x\\lt-1$에서는 $x\\lt0$, $g(x)\\gt0$이므로 제2사분면을 지난다.\n따라서 그래프가 지나는 사분면은 제2사분면과 제3사분면이다.",

    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q27-solution-v2.svg",

    "solutionImageAlt": "해설 그림: 무리함수 y=√(−2x−1)−1의 그래프가 점 (−1, 0)에서 x축을 지나 (−1/2, −1)에서 끝나는 곡선으로 그려져 있다. 그래프 위의 점 (−5, 2)와 정의역 x≤−1/2, 치역 y≥−1이 표시되어 있다.",

    "solutionImageCaption": "그림에서 수평점근선 y=−2와 수직점근선 x=1, y절편 1이므로 a=−2, c=−1, b=−1이고 g(x)=√(−2x−1)−1이다. x<−1에서는 y>0으로 제2사분면, −1<x≤−1/2에서는 y<0으로 제3사분면을 지나므로 답은 제2사분면과 제3사분면이다.",

    "solutionImageSize": "medium",
    "image": "assets/images/21_강남여고_2학기_기말_고1_기출/q27.png",
    "imageSize": "full",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "subUnit": "무리함수의 그래프",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 28,
    "level": "중",
    "category": "유리함수",
    "originalCategory": "유리함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-04",
    "standardUnit": "유리함수",
    "standardUnitOrder": 4,
    "questionType": "서술형",
    "layoutTag": "grid",
    "tags": [
      "서술형",
      "그래프"
    ],
    "wide": false,
    "content": "서술형3]<br>$-3\\le x\\le6$에서 정의된 함수 $f(x)=\\dfrac{k}{x+4}-3$의 그래프가 점 $(-2,-4)$를 지난다. 함수 $f(x)$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, 최댓값과 최솟값의 곱 $M\\times m$을 구하여라. [5점]<br>(단, 풀이과정을 자세히 쓰시오.)",
    "choices": [],
    "answer": "$16$",
    "solution": "[키포인트] 먼저 $k$를 구한 뒤 주어진 구간에서 분모의 범위를 이용해 함수값의 범위를 찾는다.\n점 $(-2,-4)$를 지나므로 $-4=\\dfrac{k}{2}-3$에서 $k=-2$이다. 따라서\n$f(x)=-\\dfrac2{x+4}-3$이다.\n$-3\\le x\\le6$에서 $1\\le x+4\\le10$이다. 양수 $x+4$가 커질수록 $\\dfrac2{x+4}$는 작아지므로 $-\\dfrac2{x+4}-3$은 커진다.\n따라서 최솟값은 $x=-3$일 때 $m=-2-3=-5$이고, 최댓값은 $x=6$일 때 $M=-\\dfrac15-3=-\\dfrac{16}{5}$이다.\n그러므로 $M\\times m=\\left(-\\dfrac{16}{5}\\right)(-5)=16$이다.\n따라서 구하는 값은 $16$이다.",

    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q28-solution-v2.svg",

    "solutionImageAlt": "해설 그림: 주어진 구간에서 증가하는 유리함수와 양 끝의 함수값을 나타낸 그림.",

    "solutionImageCaption": "주어진 구간에서 증가하므로 양 끝에서 최솟값과 최댓값을 갖는다. 정답은 16이다.",

    "solutionImageSize": "medium",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "subUnit": "유리함수의 활용",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  },
  {
    "id": 29,
    "level": "상",
    "category": "무리함수",
    "originalCategory": "무리함수",
    "standardCourse": "수학(하)",
    "standardUnitKey": "H15-SB-05",
    "standardUnit": "무리함수",
    "standardUnitOrder": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "tags": [
      "서술형",
      "그래프"
    ],
    "wide": false,
    "content": "서술형4]<br>함수 $y=\\sqrt{x+|x|}$의 그래프와 직선 $y=x+k$가 서로 다른 세 점에서 만나도록 하는 실수 $k$의 값의 범위를 구하여라. (단, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$0\\lt k\\lt\\dfrac12$",
    "solution": "[키포인트] 절댓값 때문에 $x\\lt0$과 $x\\ge0$으로 나누어 교점의 개수를 센다.\n$x\\lt0$이면 $x+|x|=0$이므로 그래프는 $y=0$이다. 직선 $y=x+k$와의 교점은 $x=-k$이고, 이 점이 $x\\lt0$에 있으려면 $k\\gt0$이어야 한다.\n$x\\ge0$이면 $y=\\sqrt{2x}$이므로 $\\sqrt{2x}=x+k$를 푼다. $t=\\sqrt{2x}\\ge0$이라 두면 $x=\\dfrac{t^2}{2}$이므로\n$t=\\dfrac{t^2}{2}+k$, 즉 $(t-1)^2=1-2k$이다.\n양의 서로 다른 두 해를 가지려면 $1-2k\\gt0$이고 작은 해 $1-\\sqrt{1-2k}$도 양수여야 한다. 이는 각각 $k\\lt\\dfrac12$, $k\\gt0$과 같다.\n따라서 $0\\lt k\\lt\\dfrac12$일 때 $x\\lt0$에서 한 점, $x\\gt0$에서 두 점을 만나 모두 서로 다른 세 교점이 생긴다.\n따라서 구하는 범위는 $0\\lt k\\lt\\dfrac12$이다.",

    "solutionImage": "assets/images/21_강남여고_2학기_기말_고1_기출/q29-solution-v2.svg",

    "solutionImageAlt": "해설 그림: 수평 가지와 무리함수 가지, 세 곳에서 만나는 직선.",

    "solutionImageCaption": "예: k=1/4에서 직선은 왼쪽 가지와 P1에서, 오른쪽 가지와 P2, P3에서 만난다. 구하는 범위는 0<k<1/2이다.",

    "solutionImageSize": "full",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "subUnit": "무리함수의 그래프",
    "subUnitConfidence": "category_or_cue_inferred",
    "subUnitClassificationDepth": "complete_category"
  }
];
