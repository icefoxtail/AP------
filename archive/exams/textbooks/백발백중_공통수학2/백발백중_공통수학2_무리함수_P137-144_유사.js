/* 백발백중_공통수학2_무리함수_P137-144_유사 */
window.examTitle = "백발백중_공통수학2_무리함수_P137-144_유사";
window.examDisplayTitle = "백발백중_공통수학2_무리함수_P137-144_유사";
window.examMeta = {
  "stem": "백발백중_공통수학2_무리함수_P137-144_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "백발백중_공통수학2(하) (2022개정).pdf",
  "sourcePdfFileId": "1A52XLv33QvN62fNrdegQHfZ_kZxEmGdr",
  "pageRange": "P137-144",
  "grade": "고1",
  "subject": "공통수학2",
  "curriculum": "2022",
  "questionCount": 23,
  "generatedAt": "2026-11-27",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P137-Q01",
    "sourceLocation": "P137 #12",
    "displayNo": 1,
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "직선 $y=\\dfrac{1}{2}x+1$ 위의 한 점 $\\mathrm{P}$를 지나고 $x$축과 평행한 직선이 두 곡선 $y=\\sqrt{x}$, $y=\\sqrt{x-8}$과 만나는 점을 각각 $\\mathrm{Q}$, $\\mathrm{R}$라 하자. 선분 $\\mathrm{PQ}$의 길이가 최소일 때, 두 곡선 $y=\\sqrt{x}$, $y=\\sqrt{x-8}$과 직선 $\\mathrm{QR}$ 및 $x$축으로 둘러싸인 부분의 넓이는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "점 $\\mathrm{P}$의 $y$좌표를 $a$ ($a>0$)라 하면 $a=\\dfrac{1}{2}x+1$에서 $x=2a-2$이므로 $\\mathrm{P}(2a-2,a)$이고, $a=\\sqrt{x}$에서 $x=a^2$이므로 $\\mathrm{Q}(a^2,a)$이다. 이때 선분 $\\mathrm{PQ}$의 길이는 $$\\overline{\\mathrm{PQ}}=a^2-(2a-2)=(a-1)^2+1$$ 이므로 $a=1$일 때 최소이다. 또, 곡선 $y=\\sqrt{x-8}$은 곡선 $y=\\sqrt{x}$를 $x$축의 방향으로 $8$만큼 평행이동한 것이므로 $a=1$일 때 두 곡선 $y=\\sqrt{x}$, $y=\\sqrt{x-8}$과 직선 $\\mathrm{QR}$($y=1$) 및 $x$축으로 둘러싸인 부분의 넓이는 가로의 길이가 $8$, 세로의 길이가 $1$인 직사각형의 넓이와 같다. $$\\therefore; 8\\times 1=8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 제시된 그래프에서 PQ=(a-1)^2+1의 최솟값 조건 a=1과 평행이동 등적변형(8×1)으로 넓이를 구하므로 별도의 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수평선 위의 두 점 사이 거리를 y좌표에 대한 이차함수로 나타내어 최솟값 위치를 찾고 평행이동 등적변형으로 곡선 넓이를 구하는 4단계 심화 문항이다.",
    "primaryMethod": "점 P, Q의 y좌표를 a로 두어 PQ=a^2-2a+2=(a-1)^2+1이 최소가 되는 a=1을 구하고, 평행이동 등적변형으로 가로 8, 세로 1인 직사각형의 넓이 8을 계산한다.",
    "decisiveStep": "점 P(2a-2,a)와 Q(a^2,a)의 가로 거리 PQ=(a-1)^2+1이 a=1에서 최소임을 구하고 둘러싸인 영역을 8×1 직사각형으로 바꾸는 단계",
    "crossConceptKeys": [
      "H22-C2-04-TRANSLATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-267",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 2,
    "sourceQid": "P137-Q02",
    "sourceLocation": "P137 #13",
    "displayNo": 2,
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "이차함수 $y=ax^2+bx+c$의 그래프가 위로 볼록하고 꼭짓점이 제$2$사분면에 있으며 $y$절편이 양수일 때, 정의역이 $\\{x\\mid -5\\le x\\le -2\\}$인 함수 $y=-\\sqrt{ax+b}+3$의 최댓값이 $2$, 최솟값이 $-2$이다. $a+b$의 값은? (단, $a$, $b$, $c$는 상수이다.)",
    "choices": [
      "$-23$",
      "$-21$",
      "$-19$",
      "$-17$",
      "$-15$"
    ],
    "answer": "①",
    "solution": "주어진 이차함수의 그래프가 위로 볼록하므로 $a<0$이고, 축 $x=-\\dfrac{b}{2a}<0$이므로 $b<0$이다. 따라서 함수 $y=-\\sqrt{ax+b}+3=-\\sqrt{a\\left(x+\\dfrac{b}{a}\\right)}+3$은 $a<0$이므로 $x$의 값이 증가할 때 $y$의 값도 증가한다. $-5\\le x\\le -2$에서 $x=-2$일 때 최댓값 $2$를 가지므로 $$-\\sqrt{-2a+b}+3=2 \\implies \\sqrt{-2a+b}=1 \\implies -2a+b=1 \\quad\\cdots\\cdots\\text{㉠}$$ $x=-5$일 때 최솟값 $-2$를 가지므로 $$-\\sqrt{-5a+b}+3=-2 \\implies \\sqrt{-5a+b}=5 \\implies -5a+b=25 \\quad\\cdots\\cdots\\text{㉡}$$ ㉠, ㉡을 연립하여 풀면 $3a=-24$이므로 $a=-8$, $b=-15$이다. $$\\therefore; a+b=-8+(-15)=-23$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 개형으로 계수의 부호를 추론해 무리함수의 증감을 결정하고 양 끝점 최대·최소 연립방정식을 푸는 3단계 문항이다.",
    "primaryMethod": "이차함수 개형에서 a<0, b<0을 판정해 y=-√(ax+b)+3이 증가함수임을 밝히고, x=-2에서 최댓값 2(-2a+b=1), x=-5에서 최솟값 -2(-5a+b=25)를 연립해 a=-8, b=-15, a+b=-23을 구한다.",
    "decisiveStep": "이차함이 위로 볼록하여 a<0이므로 무리함수 y=-√(ax+b)+3이 왼쪽 아래에서 시작점(-b/a,3)으로 올라가는 증가함수임을 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 3,
    "sourceQid": "P137-Q03",
    "sourceLocation": "P137 #14",
    "displayNo": 3,
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=\\sqrt{2x+2k+4}$의 그래프와 직선 $y=x+2k$의 교점에 대하여 보기에서 옳은 것만을 있는 대로 고른 것은? (단, $k$는 상수이다.)\n\n\n<보기> ㄱ. $k>\\dfrac{5}{2}$이면 교점은 없다. ㄴ. $2\\le k\\le\\dfrac{5}{2}$이면 교점의 개수는 $2$이다. ㄷ. $k<2$이면 교점의 개수는 $1$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "함수 $y=\\sqrt{2x+2k+4}=\\sqrt{2(x+k+2)}$의 그래프의 시작점은 $(-k-2,0)$이다. (i) 직선 $y=x+2k$가 시작점 $(-k-2,0)$을 지날 때 $$0=(-k-2)+2k \\implies k=2$$ (ii) 직선 $y=x+2k$가 함수 $y=\\sqrt{2x+2k+4}$의 그래프와 접할 때 $$x+2k=\\sqrt{2x+2k+4}$$ 양변을 제곱하여 정리하면 $$x^2+4kx+4k^2=2x+2k+4 \\implies x^2+2(2k-1)x+4k^2-2k-4=0$$ 이 이차방정식의 판별식을 $D$라 하면 $$\\frac{D}{4}=(2k-1)^2-(4k^2-2k-4)=-2k+5=0 \\implies k=\\frac{5}{2}$$ 따라서\n\n\n* $k>\\dfrac{5}{2}$일 때 교점의 개수는 $0$이다. (ㄱ 참)\n* $k=\\dfrac{5}{2}$일 때 교점의 개수는 $1$이고, $2\\le k<\\dfrac{5}{2}$일 때 교점의 개수는 $2$이다. (ㄴ 거짓)\n* $k<2$일 때 교점의 개수는 $1$이다. (ㄷ 참) 그러므로 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 k를 포함한 무리함수와 직선의 교점 개수를 판별하는 합답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수와 직선 모두에 매개변수 k가 포함된 상태에서 시작점 통과 조건과 접선 판별식을 결합해 교점 개수를 분류하는 3단계 문항이다.",
    "primaryMethod": "직선 y=x+2k가 무리함수 y=√(2(x+k+2))의 시작점 (-k-2,0)을 지날 때 k=2와 접할 때 판별식 D/4=-2k+5=0에서 k=5/2를 구해 k 구간별 교점 개수로 ㄱ, ㄷ이 참임을 판정한다.",
    "decisiveStep": "시작점 (-k-2,0) 통과 조건 k=2와 접선 조건 k=5/2를 경계로 k=5/2에서는 교점이 1개이므로 ㄴ이 거짓임을 가려내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 4,
    "sourceQid": "P137-Q04",
    "sourceLocation": "P137 #15",
    "displayNo": 4,
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "지구 주위를 도는 인공위성의 공전 속도를 $v$, 고도를 $r$라 하면 다음과 같은 관계식이 성립한다. $$v=\\sqrt{\\frac{GM}{r}} \\quad (\\text{단, } G\\text{는 중력 상수, } M\\text{은 지구의 질량})$$ 지구 주위를 도는 인공위성 $\\mathrm{A}$의 공전 속도는 인공위성 $\\mathrm{B}$의 공전 속도의 $3$배이다. 인공위성 $\\mathrm{A}$의 고도가 $3000,\\text{km}$일 때, 인공위성 $\\mathrm{B}$의 고도는 얼마인가?",
    "choices": [
      "$18000,\\text{km}$",
      "$27000,\\text{km}$",
      "$30000,\\text{km}$",
      "$36000,\\text{km}$",
      "$45000,\\text{km}$"
    ],
    "answer": "②",
    "solution": "인공위성 $\\mathrm{A}$, $\\mathrm{B}$의 공전 속도를 각각 $v_{\\mathrm{A}}$, $v_{\\mathrm{B}}$라 하고, 고도를 각각 $r_{\\mathrm{A}}$, $r_{\\mathrm{B}}$라 하면 $r_{\\mathrm{A}}=3000$이고 $$v_{\\mathrm{A}}=\\sqrt{\\frac{GM}{r_{\\mathrm{A}}}},\\quad v_{\\mathrm{B}}=\\sqrt{\\frac{GM}{r_{\\mathrm{B}}}}$$ 인공위성 $\\mathrm{A}$의 공전 속도는 인공위성 $\\mathrm{B}$의 공전 속도의 $3$배이므로 $v_{\\mathrm{A}}=3v_{\\mathrm{B}}$에서 $$\\sqrt{\\frac{GM}{r_{\\mathrm{A}}}}=3\\sqrt{\\frac{GM}{r_{\\mathrm{B}}}} \\implies \\frac{1}{\\sqrt{r_{\\mathrm{A}}}}=\\frac{3}{\\sqrt{r_{\\mathrm{B}}}} \\implies \\sqrt{r_{\\mathrm{B}}}=3\\sqrt{r_{\\mathrm{A}}}$$ 양변을 제곱하면 $r_{\\mathrm{B}}=9r_{\\mathrm{A}}$이므로 인공위성 $\\mathrm{B}$의 고도는 $$r_{\\mathrm{B}}=9\\times 3000=27000,(\\text{km})$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리식 공식에 속도와 고도 비율 조건을 대입해 고도를 계산하는 실생활 활용 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "v_A=3v_B 관계식에서 양변을 제곱해 r_B=9r_A를 도출하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 실생활 무리식 관계식에 두 대상의 비율 조건을 대입하고 제곱하여 미지수를 구하는 2단계 활용 문항이다.",
    "primaryMethod": "공전 속도 관계식 v=√(GM/r)에 v_A=3v_B와 r_A=3000을 대입하여 √r_B=3√r_A에서 r_B=9r_A=27000(km)을 구한다.",
    "decisiveStep": "v_A=3v_B로부터 1/√r_A=3/√r_B를 세우고 양변을 제곱하여 r_B=9r_A를 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 5,
    "sourceQid": "P138-Q05",
    "sourceLocation": "P138 #16",
    "displayNo": 5,
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $f(x)=\\sqrt{x-3}$의 역함수를 $g(x)$라 할 때, 함수 $y=f(x)$의 그래프 위를 움직이는 점 $\\mathrm{P}$와 함수 $y=g(x)$의 그래프 위를 움직이는 점 $\\mathrm{Q}$에 대하여 $\\overline{\\mathrm{PQ}}$의 길이의 최솟값은?",
    "choices": [
      "$\\dfrac{7\\sqrt{2}}{4}$",
      "$\\dfrac{9\\sqrt{2}}{4}$",
      "$\\dfrac{5\\sqrt{2}}{2}$",
      "$\\dfrac{11\\sqrt{2}}{4}$",
      "$3\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "두 함수 $y=f(x)$, $y=g(x)$의 그래프는 직선 $y=x$에 대하여 대칭이므로 두 점 $\\mathrm{P}$, $\\mathrm{Q}$ 사이의 거리가 최소가 되려면 점 $\\mathrm{P}$는 기울기가 $1$인 직선 $y=x+k$가 함수 $y=\\sqrt{x-3}$의 그래프에 접할 때의 접점이고, 점 $\\mathrm{Q}$는 점 $\\mathrm{P}$를 직선 $y=x$에 대하여 대칭이동한 점이어야 한다. $$\\sqrt{x-3}=x+k$$ 양변을 제곱하여 정리하면 $$x-3=x^2+2kx+k^2 \\implies x^2+(2k-1)x+k^2+3=0$$ 이 이차방정식의 판별식을 $D$라 하면 $$D=(2k-1)^2-4(k^2+3)=-4k-11=0 \\implies k=-\\frac{11}{4}$$ 구하는 거리의 최솟값은 두 평행선 $y=x$와 $y=x-\\dfrac{11}{4}$ 사이의 거리의 $2$배와 같다. 원점 $(0,0)$과 직선 $4x-4y-11=0$ 사이의 거리는 $$d=\\frac{|-11|}{\\sqrt{4^2+(-4)^2}}=\\frac{11}{4\\sqrt{2}}=\\frac{11\\sqrt{2}}{8}$$ 이므로 $\\overline{\\mathrm{PQ}}$의 길이의 최솟값은 $$2d=2\\times\\frac{11\\sqrt{2}}{8}=\\frac{11\\sqrt{2}}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수와 그 역함수 위의 두 동점 사이의 최단거리를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수의 y=x 대칭성을 이용해 두 곡선 사이의 최단거리를 기울기 1인 접선과 y=x 사이 거리의 2배로 전환하는 4단계 심화 문항이다.",
    "primaryMethod": "기울기 1인 직선 y=x+k가 y=√(x-3)에 접할 조건 D=-4k-11=0에서 k=-11/4을 구하고, 직선 y=x와 y=x-11/4 사이의 거리 11√2/8의 2배인 11√2/4를 계산한다.",
    "decisiveStep": "원래 함수와 역함수 위 두 점의 최단거리가 기울기 1인 접선과 직선 y=x 사이 거리의 2배임을 파악하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE",
      "H22-C2-01-DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 6,
    "sourceQid": "P138-Q06",
    "sourceLocation": "P138 #17",
    "displayNo": 6,
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "$x\\ge 0$에서 정의된 함수 $$f(x)=\\begin{cases} \\sqrt{x} & (0\\le x<2) \\\\ (x-2)^2+2 & (x\\ge 2) \\end{cases}$$ 에 대하여 $y=f(x)$의 그래프와 $x$축, 직선 $x=3$으로 둘러싸인 도형의 넓이는?",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$9$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$x\\ge 2$일 때 $y=(x-2)^2+2$ ($y\\ge 2$)라 하면 $(x-2)^2=y-2$에서 $x-2=\\sqrt{y-2}$, $x=\\sqrt{y-2}+2$이므로 역함수는 $$y=\\sqrt{x-2}+2 \\quad (x\\ge 2)$$ 이다. 즉, $x\\ge 2$에서 곡선 $y=(x-2)^2+2$와 곡선 $y=\\sqrt{x-2}+2$는 직선 $y=x$에 대하여 대칭이고, 곡선 $y=\\sqrt{x-2}+2$는 곡선 $y=\\sqrt{x}$를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $2$만큼 평행이동한 것이다. 이때 $f(3)=(3-2)^2+2=3$이므로 $0\\le x<1$에서의 곡선 $y=\\sqrt{x}$ 위쪽 부분과 $2\\le x\\le 3$에서의 곡선 $y=(x-2)^2+2$의 아랫부분을 잘라 붙이면, 구하는 도형의 넓이는 가로의 길이가 $3-1=2$, 세로의 길이가 $3$인 직사각형의 넓이와 같다. $$\\therefore; (3-1)\\times 3=6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별로 정의된 무리함수·이차함수 그래프와 축, 수직선으로 둘러싸인 넓이를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 구간과 무리함수 구간 사이의 역함수 대칭 및 평행이동 합동 관계를 찾아 곡선 영역을 직사각형으로 등적변형하는 4단계 심화 문항이다.",
    "primaryMethod": "x>=2에서 y=(x-2)^2+2의 역함수 y=√(x-2)+2가 y=√x를 (2,2) 평행이동한 것임을 이용해 둘러싸인 도형을 가로 3-1=2, 세로 3인 직사각형으로 등적변형하여 넓이 6을 구한다.",
    "decisiveStep": "2<=x<=3에서 이차함수 호와 0<=x<=1에서 무리함수 호가 역함수·평행이동 관계로 합동임을 파악해 직사각형 넓이로 변환하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE",
      "H22-C2-04-TRANSLATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 7,
    "sourceQid": "P138-Q07",
    "sourceLocation": "P138 #18",
    "displayNo": 7,
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "두 함수 $f(x)=-x^2+6$, $g(x)=\\begin{cases} \\sqrt{x+4}+3 & (x\\ge -4) \\\\ \\dfrac{1}{2}x+5 & (x<-4) \\end{cases}$에 대하여 $(f\\circ g)(0)-g^{-1}(4)$의 값은?",
    "choices": [
      "$-16$",
      "$-15$",
      "$-14$",
      "$-13$",
      "$-12$"
    ],
    "answer": "①",
    "solution": "$0\\ge -4$이므로 $g(0)=\\sqrt{0+4}+3=5$이고, $$(f\\circ g)(0)=f(g(0))=f(5)=-5^2+6=-19$$ 한편 함수 $g(x)$에서 $x\\ge -4$일 때 $g(x)=\\sqrt{x+4}+3\\ge 3$이고, $x<-4$일 때 $g(x)=\\dfrac{1}{2}x+5<3$이다. $g^{-1}(4)=k$라 하면 $g(k)=4\\ge 3$이므로 $k\\ge -4$이고 $$\\sqrt{k+4}+3=4 \\implies \\sqrt{k+4}=1 \\implies k+4=1 \\implies k=-3$$ 즉, $g^{-1}(4)=-3$이므로 $$(f\\circ g)(0)-g^{-1}(4)=-19-(-3)=-16$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 구간별 무리·일차함수의 합성함숫값과 역함숫값의 차를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "g(0)=5에서 f(5)를 구하고 치역 구간 y>=3에서 g(k)=4를 푸는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 함수의 정의역과 치역 범위를 구분하여 합성함숫값과 역함숫값을 각각 계산하는 2단계 문항이다.",
    "primaryMethod": "0>=-4에서 g(0)=5, f(5)=-19를 구하고 치역 y>=3에 속하는 g^{-1}(4)=k에서 √(k+4)+3=4를 풀어 k=-3을 얻은 뒤 -19-(-3)=-16을 계산한다.",
    "decisiveStep": "g(x)의 두 구간 치역이 y>=3(x>=-4)과 y<3(x<-4)으로 나뉨을 이용해 g(k)=4를 x>=-4 구간 식에서 푸는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_COMPOSITION",
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 8,
    "sourceQid": "P138-Q08",
    "sourceLocation": "P138 #19",
    "displayNo": 8,
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $f(x)=\\begin{cases} \\sqrt{3x-3}+2 & (x\\ge 1) \\\\ -\\sqrt{-2x+3}+3 & (x<1) \\end{cases}$와 그 역함수 $y=f^{-1}(x)$에 대하여 $f(4)+(f^{-1}\\circ f^{-1})(k)=2$를 만족시키는 실수 $k$의 값은?",
    "choices": [
      "$2-\\sqrt{2}$",
      "$2+\\sqrt{2}$",
      "$\\sqrt{3}-1$",
      "$3+\\sqrt{3}$",
      "$3-\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$4\\ge 1$이므로 $f(4)=\\sqrt{12-3}+2=3+2=5$이다. 이를 주어진 등식에 대입하면 $$5+(f^{-1}\\circ f^{-1})(k)=2 \\implies (f^{-1}\\circ f^{-1})(k)=-3$$ 역함수의 성질에 의하여 $k=(f\\circ f)(-3)=f(f(-3))$이다. $-3<1$이므로 $$f(-3)=-\\sqrt{-2\\times(-3)+3}+3=-\\sqrt{9}+3=0$$ 이고, $0<1$이므로 $$k=f(0)=-\\sqrt{-2\\times 0+3}+3=3-\\sqrt{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 무리함수에서 함숫값과 역함수 2회 합성 등식을 만족시키는 k를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(4)=5에서 (f^{-1}∘f^{-1})(k)=-1을 얻어 k=f(f(-1))을 순차 대입하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수의 2회 합성을 원래 함수의 2회 합성으로 전환하고 구간별 정의역 조건에 맞추어 연속 대입하는 3단계 문항이다.",
    "primaryMethod": "f(4)=5에서 (f^{-1}∘f^{-1})(k)=-3을 얻고 역함수 성질 k=f(f(-3))으로 바꾸어 x<1 구간 식에 두 번 대입해 f(-3)=0, k=f(0)=3-√3을 구한다.",
    "decisiveStep": "f(4)=5를 대입해 (f^{-1}∘f^{-1})(k)=-3으로 정리하고 양변에 f를 두 번 취해 k=f(f(-3))으로 바꾸는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_COMPOSITION",
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 9,
    "sourceQid": "P138-Q09",
    "sourceLocation": "P138 #20",
    "displayNo": 9,
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=\\dfrac{a}{x+b}+c$의 그래프가 점근선의 방정식이 $x=3$, $y=2$이고 원점 $\\mathrm{O}(0,0)$을 지날 때, 함수 $y=-\\sqrt{bx+c}+a$의 그래프가 지나는 사분면은? (단, $a$, $b$, $c$는 상수이고, $a\\ne 0$, $b\\ne 0$이다.)",
    "choices": [
      "제$1$, $4$사분면",
      "제$2$, $4$사분면",
      "제$1$, $2$, $3$사분면",
      "제$1$, $3$, $4$사분면",
      "제$2$, $3$, $4$사분면"
    ],
    "answer": "③",
    "solution": "유리함수 $y=\\dfrac{a}{x+b}+c$의 그래프의 점근선의 방정식이 $x=3$, $y=2$이므로 $$b=-3,\\quad c=2$$ 즉, $y=\\dfrac{a}{x-3}+2$의 그래프가 원점 $(0,0)$을 지나므로 $$0=\\frac{a}{-3}+2 \\implies a=6$$ 이를 무리함수의 식에 대입하면 $$y=-\\sqrt{-3x+2}+6=-\\sqrt{-3\\left(x-\\frac{2}{3}\\right)}+6$$ 이므로 시작점이 $\\left(\\dfrac{2}{3},6\\right)$이고 왼쪽 아래로 뻗어 나간다. 이때 $x=0$일 때 $y=6-\\sqrt{2}>0$이므로 $y$절편이 양수이다. 따라서 그래프가 지나는 사분면은 제$1$, $2$, $3$사분면이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 그래프에서 세 상수를 구해 무리함수에 대입하고 시작점·방향·y절편 부호로 지나는 사분면을 판별하는 3단계 문항이다.",
    "primaryMethod": "유리함수의 점근선 x=3, y=2와 원점 통과로 a=6, b=-3, c=2를 구한 뒤 무리함수 y=-√(-3x+2)+6의 시작점 (2/3,6), 진행 방향(왼쪽 아래), y절편(6-√2>0)으로 제1, 2, 3사분면 통과를 판별한다.",
    "decisiveStep": "시작점 (2/3,6)에서 왼쪽 아래로 뻗을 때 y절편 6-√2>0이 양수이므로 제4사분면을 지나지 않고 제1, 2, 3사분면을 지남을 확인하는 단계",
    "crossConceptKeys": [
      "H22-C2-08-FUNCTION_BASIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 10,
    "sourceQid": "P139-Q10",
    "sourceLocation": "P139 #21",
    "displayNo": 10,
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=\\sqrt{ax+b}$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $8$만큼 평행이동한 후 $y$축에 대하여 대칭이동한 그래프가 함수 $y=\\sqrt{1-3x}-2c$의 그래프와 일치할 때, 함수 $y=\\dfrac{1}{x+2c}-ab$의 그래프의 점근선의 교점의 좌표는? (단, $a$, $b$, $c$는 상수이다.)",
    "choices": [
      "$(-8,-21)$",
      "$(-8,21)$",
      "$(8,21)$",
      "$(8,-21)$",
      "$(21,-8)$"
    ],
    "answer": "④",
    "solution": "함수 $y=\\sqrt{ax+b}$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $8$만큼 평행이동한 그래프의 식은 $$y-8=\\sqrt{a(x-2)+b} \\implies y=\\sqrt{ax-2a+b}+8$$ 이 그래프를 $y$축에 대하여 대칭이동한 그래프의 식은 $$y=\\sqrt{-ax-2a+b}+8$$ 이것이 함수 $y=\\sqrt{1-3x}-2c$와 일치하므로 $$-a=-3,\\quad -2a+b=1,\\quad -2c=8$$ 따라서 $a=3$, $b=7$, $c=-4$이다. 이를 대입하면 유리함수는 $$y=\\frac{1}{x-8}-21$$ 이므로 점근선의 방정식은 $x=8$, $y=-21$이고, 점근선의 교점의 좌표는 $(8,-21)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 평행·대칭이동으로 계수를 구해 유리함수 점근선의 교점을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 및 y축 대칭이동 식의 계수 비교로 a=3, b=7, c=-4를 구해 점근선 공식을 적용하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 평행이동·대칭이동 계수 비교와 유리함수의 점근선 교점 구하기를 결합한 2단계 문항이다.",
    "primaryMethod": "y=√(ax+b)를 (2,8) 평행이동 후 y축 대칭이동한 y=√(-ax-2a+b)+8과 y=√(1-3x)-2c를 비교해 a=3, b=7, c=-4를 구하고 유리함수 y=1/(x-8)-21의 점근선 교점 (8,-21)을 구한다.",
    "decisiveStep": "평행이동과 y축 대칭이동 후 계수 비교로 a=3, b=7, c=-4를 구해 유리함수 점근선 x=-2c, y=-ab에 대입하는 단계",
    "crossConceptKeys": [
      "H22-C2-04-TRANSLATION",
      "H22-C2-04-SYMMETRY",
      "H22-C2-08-FUNCTION_BASIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-267",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 11,
    "sourceQid": "P139-Q11",
    "sourceLocation": "P139 #22",
    "displayNo": 11,
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=\\sqrt{2x-5}+k$의 그래프와 그 역함수의 그래프가 한 점에서 접할 때, 상수 $k$의 값은?",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "②",
    "solution": "함수 $y=\\sqrt{2x-5}+k$의 그래프와 그 역함수의 그래프가 한 점에서 접하려면 함수 $y=\\sqrt{2x-5}+k$의 그래프와 직선 $y=x$가 접해야 한다. $$\\sqrt{2x-5}+k=x \\implies \\sqrt{2x-5}=x-k$$ 양변을 제곱하여 정리하면 $$2x-5=x^2-2kx+k^2 \\implies x^2-2(k+1)x+k^2+5=0$$ 이 이차방정식의 판별식을 $D$라 하면 $$\\frac{D}{4}=(k+1)^2-(k^2+5)=2k-4=0 \\implies k=2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수와 그 역함수가 접할 때의 상수 k를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수와 역함수가 접할 조건을 직선 y=x와의 판별식 D=0으로 바꾸어 미정계수를 구하는 2단계 문항이다.",
    "primaryMethod": "무리함수 y=√(2x-5)+k와 역함수가 접할 조건을 직선 y=x와의 접선 조건으로 바꾸어 x^2-2(k+1)x+k^2+5=0의 판별식 D/4=2k-4=0에서 k=2를 구한다.",
    "decisiveStep": "역함수와의 접선 조건을 직선 y=x와의 연립방정식 판별식 D=0으로 전환하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 12,
    "sourceQid": "P139-Q12",
    "sourceLocation": "P139 #23",
    "displayNo": 12,
    "sourceOrdinal": 12,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=\\sqrt{x-4}$의 그래프와 직선 $y=x+k$가 한 점에서 만날 때, 실수 $k$의 값 또는 값의 범위는 $k=\\alpha$ 또는 $k<\\beta$이다. $100\\alpha\\beta$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$1500$",
    "solution": "함수 $y=\\sqrt{x-4}$의 그래프는 점 $(4,0)$에서 시작하여 오른쪽 위로 뻗어 나간다. (i) 직선 $y=x+k$가 함수 $y=\\sqrt{x-4}$의 그래프에 접할 때 $$x+k=\\sqrt{x-4}$$ 양변을 제곱하여 정리하면 $$x^2+2kx+k^2=x-4 \\implies x^2+(2k-1)x+k^2+4=0$$ 이 이차방정식의 판별식을 $D$라 하면 $$D=(2k-1)^2-4(k^2+4)=-4k-15=0 \\implies k=-\\frac{15}{4}$$ (ii) 직선 $y=x+k$가 시작점 $(4,0)$을 지날 때 $$0=4+k \\implies k=-4$$ (i), (ii)에 의하여 한 점에서 만나는 경우는 직선이 접하거나 점 $(4,0)$을 지날 때보다 아래에 있을 때이므로 $$k=-\\frac{15}{4} \\quad\\text{또는}\\quad k<-4$$ 따라서 $\\alpha=-\\dfrac{15}{4}$, $\\beta=-4$이므로 $$100\\alpha\\beta=100\\times\\left(-\\frac{15}{4}\\right)\\times(-4)=1500$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수와 기울기 1인 직선이 한 점에서 만날 k의 조건을 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수와 직선이 한 점에서 만나는 조건을 접할 때의 단일 값과 시작점 아래쪽의 부등식 범위로 동시에 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "직선 y=x+k가 y=√(x-4)에 접할 때 판별식 D=-4k-15=0에서 α=-15/4를 구하고 시작점 (4,0)을 지날 때보다 아래인 k<-4에서 β=-4를 구해 100αβ=1500을 계산한다.",
    "decisiveStep": "한 점에서 만나는 경우가 접할 때(k=-15/4)뿐 아니라 시작점 (4,0)보다 아래를 지날 때(k<-4)까지 두 경우로 나뉨을 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 13,
    "sourceQid": "P139-Q13",
    "sourceLocation": "P139 #24",
    "displayNo": 13,
    "sourceOrdinal": 13,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "두 양수 $a$, $b$에 대하여 함수 $f(x)=\\sqrt{ax+b}$의 역함수를 $g(x)$라 하자. $g(1)=-1$이고, 원점 $\\mathrm{O}$에서 두 곡선 $y=f(x)$, $y=g(x)$의 교점까지의 거리가 $4\\sqrt{2}$일 때, $a+b$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$7$",
    "solution": "$g(1)=-1$에서 역함수의 성질에 의하여 $f(-1)=1$이므로 $$\\sqrt{-a+b}=1 \\implies -a+b=1 \\quad\\cdots\\cdots\\text{㉠}$$ $a>0$, $b>0$이므로 함수 $y=f(x)$는 제$1$사분면에서 증가하고, 두 곡선 $y=f(x)$, $y=g(x)$의 교점은 직선 $y=x$ 위의 점 $\\mathrm{P}(c,c)$ ($c>0$)이다. 원점 $\\mathrm{O}$에서 점 $\\mathrm{P}(c,c)$까지의 거리가 $4\\sqrt{2}$이므로 $$\\overline{\\mathrm{OP}}=\\sqrt{c^2+c^2}=\\sqrt{2}c=4\\sqrt{2} \\implies c=4$$ 따라서 점 $\\mathrm{P}(4,4)$는 함수 $y=f(x)$의 그래프 위의 점이므로 $f(4)=4$에서 $$\\sqrt{4a+b}=4 \\implies 4a+b=16 \\quad\\cdots\\cdots\\text{㉡}$$ ㉠, ㉡을 연립하여 풀면 $5a=15$이므로 $a=3$, $b=4$이다. $$\\therefore; a+b=3+4=7$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 함숫값과 원점에서 교점까지의 거리 조건으로 미정계수를 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수의 함숫값 성질과 직선 y=x 위 교점의 원점 거리 조건을 연립방정식으로 결합하는 3단계 서술형 문항이다.",
    "primaryMethod": "g(1)=-1에서 얻은 -a+b=1과 y=x 위의 교점 P(c,c)까지의 거리 √2c=4√2에서 얻은 P(4,4) 통과 식 4a+b=16을 연립해 a=3, b=4, a+b=7을 구한다.",
    "decisiveStep": "두 곡선의 교점이 직선 y=x 위의 점 P(c,c)(c>0)임을 이용해 원점 거리 4√2로부터 교점 좌표 (4,4)를 바로 결정하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE",
      "H22-C2-01-DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 14,
    "sourceQid": "P140-Q14",
    "sourceLocation": "P140 #1",
    "displayNo": 14,
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=-\\sqrt{x-a}+a+4$의 그래프가 점 $(a,-a)$를 지날 때, 이 함수의 치역은? (단, $a$는 상수이다.)",
    "choices": [
      "$\\{y\\mid y\\le 2\\}$",
      "$\\{y\\mid y\\ge 2\\}$",
      "$\\{y\\mid y\\le 0\\}$",
      "$\\{y\\mid y\\le -2\\}$",
      "$\\{y\\mid y\\ge -2\\}$"
    ],
    "answer": "①",
    "solution": "함수 $y=-\\sqrt{x-a}+a+4$의 그래프가 점 $(a,-a)$를 지나므로 $$-a=-\\sqrt{a-a}+a+4 \\implies -2a=4 \\implies a=-2$$ 따라서 주어진 함수는 $y=-\\sqrt{x+2}+2$이고, $-\\sqrt{x+2}\\le 0$이므로 $$y=-\\sqrt{x+2}+2\\le 2$$ 그러므로 이 함수의 치역은 $\\{y\\mid y\\le 2\\}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수 그래프가 지나는 점으로 상수를 구하고 치역을 판독하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시작점의 x좌표와 일치하는 점을 대입해 미정계수를 구하고 무리함수의 치역을 판독하는 1단계 기본 문항이다.",
    "primaryMethod": "함수 y=-√(x-a)+a+4에 시작점 (a,-a)를 대입해 -a=a+4에서 a=-2를 구한 뒤 y=-√(x+2)+2의 치역 {y|y<=2}를 구한다.",
    "decisiveStep": "점 (a,-a)를 대입할 때 근호 안이 a-a=0으로 소거되어 -a=a+4에서 바로 a=-2를 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 15,
    "sourceQid": "P140-Q15",
    "sourceLocation": "P140 #2",
    "displayNo": 15,
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $f(x)=\\sqrt{ax+12}+b$의 정의역이 $\\{x\\mid x\\le 4\\}$이고, 함수 $y=f(x)$의 그래프가 점 $(4,-4)$를 지날 때, 함수 $f(x)$의 치역은? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "$\\{y\\mid y\\le -4\\}$",
      "$\\{y\\mid y\\ge -3\\}$",
      "$\\{y\\mid y\\ge -2\\}$",
      "$\\{y\\mid y\\ge -4\\}$",
      "$\\{y\\mid y\\le 4\\}$"
    ],
    "answer": "④",
    "solution": "$ax+12\\ge 0$에서 정의역이 $\\{x\\mid x\\le 4\\}$이므로 $a<0$이고 $$x\\le -\\frac{12}{a} \\implies -\\frac{12}{a}=4 \\implies a=-3$$ 따라서 $f(x)=\\sqrt{-3x+12}+b$이고, 그래프가 점 $(4,-4)$를 지나므로 $$f(4)=\\sqrt{-12+12}+b=-4 \\implies b=-4$$ 즉, $f(x)=\\sqrt{-3x+12}-4$에서 $\\sqrt{-3x+12}\\ge 0$이므로 함수 $f(x)$의 치역은 $\\{y\\mid y\\ge -4\\}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 정의역과 시작점 좌표로 치역을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의역 상한 x=4와 지나는 점 (4, -4)로부터 시작점의 y좌표 b=-4를 구해 치역을 판독하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 정의역 경계와 통과점을 이용해 시작점의 y좌표와 치역을 구하는 1단계 기본 문항이다.",
    "primaryMethod": "정의역 {x|x<=4}에서 -12/a=4로 a=-3을 구하고 점 (4,-4)를 대입해 b=-4를 확정한 뒤 f(x)=√(-3x+12)-4의 치역 {y|y>=-4}를 구한다.",
    "decisiveStep": "정의역의 경계 x=4와 지나는 점 (4,-4)의 x좌표가 일치하므로 (4,-4)가 곧 무리함수의 시작점(b=-4)임을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 16,
    "sourceQid": "P141-Q16",
    "sourceLocation": "P141 #3",
    "displayNo": 16,
    "sourceOrdinal": 16,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "$-6\\le x\\le -1$에서 함수 $f(x)=\\sqrt{-ax+1}$ ($a>0$)의 최댓값이 $5$가 되도록 하는 상수 $a$의 값을 구하시오.",
    "choices": [],
    "answer": "$4$",
    "solution": "$a>0$이므로 함수 $f(x)=\\sqrt{-ax+1}$은 $x$의 값이 증가할 때 $y$의 값이 감소한다. 따라서 $-6\\le x\\le -1$에서 $f(x)$는 $x=-6$일 때 최댓값 $5$를 가지므로 $$f(-6)=\\sqrt{6a+1}=5$$ 양변을 제곱하면 $$6a+1=25 \\implies 6a=24 \\implies a=4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "닫힌구간에서 무리함수의 최댓값 조건으로 상수 a를 구하는 단답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a>0에서 감소함수임을 이용해 f(-6)=√(6a+1)=5를 푸는 1단계 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단조감소하는 무리함수의 구간 끝점 최댓값 조건으로 미정계수를 구하는 1단계 기본 문항이다.",
    "primaryMethod": "a>0일 때 감소하는 무리함수 f(x)=√(-ax+1)이 구간 [-6,-1]의 왼쪽 끝 x=-6에서 최댓값 f(-6)=√(6a+1)=5를 가짐을 이용해 a=4를 구한다.",
    "decisiveStep": "a>0이므로 x의 계수 -a가 음수여서 구간 왼쪽 끝 x=-6에서 최댓값 5를 가짐을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 17,
    "sourceQid": "P141-Q17",
    "sourceLocation": "P141 #4",
    "displayNo": 17,
    "sourceOrdinal": 17,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "$-1\\le x\\le 5$에서 함수 $f(x)=-\\sqrt{3x+k}+2$의 최솟값이 $-3$일 때, 상수 $k$의 값을 구하시오.",
    "choices": [],
    "answer": "$10$",
    "solution": "함수 $f(x)=-\\sqrt{3x+k}+2$는 $x$의 값이 증가할 때 $y$의 값이 감소한다. 따라서 $-1\\le x\\le 5$에서 $f(x)$는 $x=5$일 때 최솟값 $-3$을 가지므로 $$f(5)=-\\sqrt{15+k}+2=-3 \\implies \\sqrt{15+k}=5$$ 양변을 제곱하면 $$15+k=25 \\implies k=10$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "닫힌구간에서 무리함수의 최솟값 조건으로 상수 k를 구하는 단답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "감소함수이므로 구간 오른쪽 끝 x=5에서 f(5)=-3을 풀어 k=10을 구하는 1단계 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 감소 성질을 이용해 구간 끝점에서 최솟값 방정식을 푸는 1단계 기본 문항이다.",
    "primaryMethod": "감소하는 무리함수 f(x)=-√(3x+k)+2가 구간 [-1,5]의 오른쪽 끝 x=5에서 최솟값 f(5)=-√(15+k)+2=-3을 가짐을 이용해 k=10을 구한다.",
    "decisiveStep": "근호 앞 부호가 음수이고 x의 계수가 양수(3)이므로 구간 오른쪽 끝 x=5에서 최솟값 -3을 가짐을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 18,
    "sourceQid": "P142-Q18",
    "sourceLocation": "P142 #5",
    "displayNo": 18,
    "sourceOrdinal": 18,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $f(x)=\\sqrt{x-3}+2$에 대하여 $f^{-1}(8)$의 값을 구하시오.",
    "choices": [],
    "answer": "$39$",
    "solution": "$f^{-1}(8)=k$라 하면 역함수의 성질에 의하여 $f(k)=8$이므로 $$\\sqrt{k-3}+2=8 \\implies \\sqrt{k-3}=6$$ 양변을 제곱하면 $$k-3=36 \\implies k=39$$ $$\\therefore; f^{-1}(8)=39$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 역함숫값 하나를 구하는 기본 단답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f^{-1}(8)=k를 f(k)=8로 바꾸어 일차 무리방정식을 푸는 1단계 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수의 기본 정의 f^{-1}(a)=b <=> f(b)=a를 이용해 무리함수의 역함숫값을 구하는 1단계 기본 문항이다.",
    "primaryMethod": "역함수의 성질로 f^{-1}(8)=k를 f(k)=√(k-3)+2=8로 바꾸어 양변을 제곱해 k=39를 구한다.",
    "decisiveStep": "역함수 식을 직접 구하지 않고 f^{-1}(8)=k를 f(k)=8로 변환하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 19,
    "sourceQid": "P142-Q19",
    "sourceLocation": "P142 #6",
    "displayNo": 19,
    "sourceOrdinal": 19,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $f(x)=-\\sqrt{2x+k}+4$의 역함수 $f^{-1}(x)$에 대하여 $f^{-1}(-2)=14$일 때, $f^{-1}(0)$의 값을 구하시오. (단, $k$는 상수이다.)",
    "choices": [],
    "answer": "$4$",
    "solution": "$f^{-1}(-2)=14$이므로 역함수의 성질에 의하여 $f(14)=-2$이다. $$-\\sqrt{28+k}+4=-2 \\implies \\sqrt{28+k}=6 \\implies 28+k=36 \\implies k=8$$ 따라서 $f(x)=-\\sqrt{2x+8}+4$이다. $f^{-1}(0)=a$라 하면 $f(a)=0$이므로 $$-\\sqrt{2a+8}+4=0 \\implies \\sqrt{2a+8}=4 \\implies 2a+8=16 \\implies a=4$$ $$\\therefore; f^{-1}(0)=4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 역함숫값 조건으로 미정계수 k를 구한 뒤 다른 역함숫값을 구하는 단답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(14)=-2로 k=8을 구하고 f(a)=0을 풀어 a=4를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수의 성질을 두 번 적용하여 먼저 미정계수 k를 결정한 뒤 목표 역함숫값을 구하는 2단계 문항이다.",
    "primaryMethod": "f^{-1}(-2)=14에서 f(14)=-√(28+k)+4=-2를 풀어 k=8을 구하고, f^{-1}(0)=a에서 f(a)=-√(2a+8)+4=0을 풀어 a=4를 구한다.",
    "decisiveStep": "역함수 조건 두 개 f^{-1}(-2)=14와 f^{-1}(0)=a를 모두 원래 함수의 등식 f(14)=-2, f(a)=0으로 바꾸어 순차 풀이하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 20,
    "sourceQid": "P143-Q20",
    "sourceLocation": "P143 #7",
    "displayNo": 20,
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $f(x)=\\sqrt{4x-12}$가 있다. 함수 $g(x)$가 $2$ 이상의 모든 실수 $x$에 대하여 $$f^{-1}(g(x))=2x$$ 를 만족시킬 때, $g(3)$의 값은?",
    "choices": [
      "$2$",
      "$\\sqrt{6}$",
      "$2\\sqrt{3}$",
      "$4$",
      "$2\\sqrt{6}$"
    ],
    "answer": "③",
    "solution": "$f^{-1}(g(x))=2x$에서 역함수의 성질에 의하여 $$g(x)=f(2x)$$ 이다. 따라서 $x=3$을 대입하면 $$g(3)=f(6)=\\sqrt{4\\times 6-12}=\\sqrt{12}=2\\sqrt{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수와 역함수 관계식 f^{-1}(g(x))=2x로부터 함숫값 g(3)을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f^{-1}(g(x))=2x를 g(x)=f(2x)로 바꾸어 x=3을 대입하는 1단계 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수가 포함된 항등 관계식을 원래 함수에 대한 식으로 변환하여 함숫값을 구하는 2단계 문항이다.",
    "primaryMethod": "관계식 f^{-1}(g(x))=2x에서 역함수 성질로 g(x)=f(2x)를 도출하고 x=3을 대입해 g(3)=f(6)=√(24-12)=2√3을 구한다.",
    "decisiveStep": "f^{-1}(x)를 구하지 않고 f^{-1}(g(x))=2x의 양변에 f를 취해 g(x)=f(2x)로 변환하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE",
      "H22-C2-07-FUNCTION_COMPOSITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 21,
    "sourceQid": "P143-Q21",
    "sourceLocation": "P143 #8",
    "displayNo": 21,
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $f(x)=\\sqrt{x-a}$가 있다. 함수 $g(x)$가 $\\dfrac{a}{4}$ 이상의 모든 실수 $x$에 대하여 $$f^{-1}(g(x))=4x$$ 를 만족시키고 $g(2)=2$일 때, $f(10a)$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$f^{-1}(g(x))=4x$에서 역함수의 성질에 의하여 $$g(x)=f(4x)=\\sqrt{4x-a}$$ 이다. $g(2)=2$이므로 $$\\sqrt{8-a}=2 \\implies 8-a=4 \\implies a=4$$ 따라서 $f(x)=\\sqrt{x-4}$이므로 $$f(10a)=f(40)=\\sqrt{40-4}=\\sqrt{36}=6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성·역함수 관계식과 함숫값 조건으로 미정계수 a를 구한 뒤 f(10a)를 계산하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "g(x)=f(4x)=√(4x-a)에 x=2를 대입해 a=4를 구하고 f(40)을 계산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 관계식을 원래 함수의 합성식으로 바꾸어 미정계수를 구하고 목표 함숫값을 계산하는 2단계 문항이다.",
    "primaryMethod": "f^{-1}(g(x))=4x에서 g(x)=f(4x)=√(4x-a)를 구하고 g(2)=2로부터 a=4를 확정한 뒤 f(10a)=f(40)=√36=6을 계산한다.",
    "decisiveStep": "f^{-1}(g(x))=4x를 g(x)=f(4x)로 바꾸어 g(2)=f(8)=√(8-a)=2로 미정계수 a=4를 결정하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE",
      "H22-C2-07-FUNCTION_COMPOSITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 22,
    "sourceQid": "P144-Q22",
    "sourceLocation": "P144 #9",
    "displayNo": 22,
    "sourceOrdinal": 22,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "$k>1$인 상수 $k$에 대하여 점 $\\mathrm{A}(k,0)$을 지나고 $y$축에 평행한 직선이 두 곡선 $y=\\sqrt{x}$, $y=\\sqrt{kx}$와 만나는 점을 각각 $\\mathrm{B}$, $\\mathrm{C}$라 하자. 삼각형 $\\mathrm{OBC}$의 넓이가 삼각형 $\\mathrm{OAB}$의 넓이의 $3$배일 때, 삼각형 $\\mathrm{OBC}$의 넓이는? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$96$",
      "$108$",
      "$120$",
      "$128$",
      "$144$"
    ],
    "answer": "①",
    "solution": "점 $\\mathrm{A}(k,0)$을 지나고 $y$축에 평행한 직선 $x=k$가 두 곡선 $y=\\sqrt{x}$, $y=\\sqrt{kx}$와 만나는 점은 각각 $$\\mathrm{B}(k,\\sqrt{k}),\\quad \\mathrm{C}(k,k) \\quad (\\because k>1)$$ 이다. 두 삼각형 $\\mathrm{OBC}$, $\\mathrm{OAB}$는 높이가 $\\overline{\\mathrm{OA}}=k$로 같고 삼각형 $\\mathrm{OBC}$의 넓이가 삼각형 $\\mathrm{OAB}$의 넓이의 $3$배이므로 $$\\overline{\\mathrm{BC}}=3\\overline{\\mathrm{AB}}$$ 이때 $\\overline{\\mathrm{AB}}=\\sqrt{k}$, $\\overline{\\mathrm{BC}}=k-\\sqrt{k}$이므로 $$k-\\sqrt{k}=3\\sqrt{k} \\implies k=4\\sqrt{k}$$ $k>1$이므로 양변을 제곱하면 $k^2=16k$에서 $k=16$이다. 따라서 $\\overline{\\mathrm{OA}}=16$, $\\overline{\\mathrm{BC}}=16-4=12$이므로 삼각형 $\\mathrm{OBC}$의 넓이는 $$\\frac{1}{2}\\times\\overline{\\mathrm{OA}}\\times\\overline{\\mathrm{BC}}=\\frac{1}{2}\\times 16\\times 12=96$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 두 곡선과 삼각형 OAB, OBC가 제시되어 있고 해설은 높이가 같은 두 삼각형의 밑변 비 BC=3AB 계산이므로 별도의 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 무리함수와 수직선의 교점 좌표를 문자 k로 나타내고 높이가 같은 삼각형의 넓이 비로 k를 결정하는 3단계 문항이다.",
    "primaryMethod": "직선 x=k 위의 점 B(k,√k), C(k,k)에서 높이가 k로 같은 두 삼각형 넓이 비로부터 BC=3AB, 즉 k-√k=3√k를 풀어 k=16과 삼각형 OBC의 넓이 96을 구한다.",
    "decisiveStep": "높이가 OA=k로 같은 두 삼각형 OBC, OAB의 넓이 비 3:1을 밑변 길이 관계 k-√k=3√k로 전환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 23,
    "sourceQid": "P144-Q23",
    "sourceLocation": "P144 #10",
    "displayNo": 23,
    "sourceOrdinal": 23,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "두 함수 $y=\\sqrt{x}$, $y=\\sqrt{4x}$의 그래프가 직선 $y=k$와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 점 $\\mathrm{A}$를 지나고 $y$축에 평행한 직선이 함수 $y=\\sqrt{4x}$의 그래프와 만나는 점을 $\\mathrm{C}$라 하자. 삼각형 $\\mathrm{ACB}$의 넓이가 $24$일 때, 양수 $k$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "두 점 $\\mathrm{A}$, $\\mathrm{B}$의 $y$좌표가 $k$ ($k>0$)이므로 $k=\\sqrt{x}$에서 $x=k^2$이고, $k=\\sqrt{4x}$에서 $4x=k^2$, 즉 $x=\\dfrac{1}{4}k^2$이다. 따라서 $\\mathrm{A}(k^2,k)$, $\\mathrm{B}\\left(\\dfrac{1}{4}k^2,k\\right)$이고, 점 $\\mathrm{C}$의 $x$좌표는 $k^2$이므로 $$\\mathrm{C}\\left(k^2,\\sqrt{4k^2}\\right)=\\mathrm{C}(k^2,2k) \\quad (\\because k>0)$$ 이다. 이때 $\\overline{\\mathrm{AB}}=k^2-\\dfrac{1}{4}k^2=\\dfrac{3}{4}k^2$, $\\overline{\\mathrm{AC}}=2k-k=k$이므로 직각삼각형 $\\mathrm{ACB}$의 넓이는 $$\\frac{1}{2}\\times\\overline{\\mathrm{AB}}\\times\\overline{\\mathrm{AC}}=\\frac{1}{2}\\times\\frac{3}{4}k^2\\times k=\\frac{3}{8}k^3=24$$ $$k^3=64 \\implies k=4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 직각삼각형 ACB가 포함된 그래프가 제시되어 있고 해설은 세 꼭짓점 좌표를 k로 나타내어 넓이 식 (3/8)k^3=24를 푸는 대수 과정이므로 별도의 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 무리함수와 수평선·수직선의 교점 좌표를 매개변수 k로 나타내고 직각삼각형 넓이 방정식을 세워 푸는 3단계 문항이다.",
    "primaryMethod": "직선 y=k와의 교점 A(k^2,k), B(k^2/4,k)와 x=k^2 위의 점 C(k^2,2k)를 구해 직각삼각형 ACB의 넓이 (1/2)(3k^2/4)(k)=(3/8)k^3=24로부터 k=4를 구한다.",
    "decisiveStep": "세 점 A(k^2,k), B(k^2/4,k), C(k^2,2k)의 좌표를 k로 표현해 밑변 AB=3k^2/4과 높이 AC=k의 곱으로 삼각형 넓이 식을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  }
];
