window.examTitle = "22_제일고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2022 제일고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_제일고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/22_제일고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    4,
    1,
    3,
    5,
    2,
    5,
    2,
    1,
    3,
    2,
    1,
    3,
    3,
    2,
    5,
    5,
    4
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수와 역함수",
    "tags": [
      "수학(하)",
      "합성함수",
      "역함수",
      "대응"
    ],
    "content": "그림은 두 함수 $f: X \\to Y$, $g: Y \\to X$를 나타낸 것이다. $(f \\circ g)^{-1}(4) - (g \\circ f)(3)$의 값은?<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 185\" width=\"360\" height=\"175\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:13px;\"><br>  <defs><marker id=\"arr1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L10,5 L0,9 z\" fill=\"#111\"/></marker></defs><br>  <text x=\"65\" y=\"22\" text-anchor=\"middle\" font-weight=\"bold\" font-style=\"italic\">X</text><br>  <text x=\"190\" y=\"22\" text-anchor=\"middle\" font-weight=\"bold\" font-style=\"italic\">Y</text><br>  <text x=\"315\" y=\"22\" text-anchor=\"middle\" font-weight=\"bold\" font-style=\"italic\">X</text><br>  <text x=\"127\" y=\"18\" text-anchor=\"middle\" font-style=\"italic\">f</text><br>  <text x=\"252\" y=\"18\" text-anchor=\"middle\" font-style=\"italic\">g</text><br>  <path d=\"M105,24 Q127,15 150,24\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\" marker-end=\"url(#arr1)\"/><br>  <path d=\"M230,24 Q252,15 275,24\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\" marker-end=\"url(#arr1)\"/><br>  <ellipse cx=\"65\" cy=\"105\" rx=\"34\" ry=\"66\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/><br>  <ellipse cx=\"190\" cy=\"105\" rx=\"34\" ry=\"66\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/><br>  <ellipse cx=\"315\" cy=\"105\" rx=\"34\" ry=\"66\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/><br>  <text x=\"65\" y=\"68\" text-anchor=\"middle\">1</text><text x=\"65\" y=\"109\" text-anchor=\"middle\">2</text><text x=\"65\" y=\"150\" text-anchor=\"middle\">3</text><br>  <text x=\"190\" y=\"68\" text-anchor=\"middle\">4</text><text x=\"190\" y=\"109\" text-anchor=\"middle\">5</text><text x=\"190\" y=\"150\" text-anchor=\"middle\">6</text><br>  <text x=\"315\" y=\"68\" text-anchor=\"middle\">1</text><text x=\"315\" y=\"109\" text-anchor=\"middle\">2</text><text x=\"315\" y=\"150\" text-anchor=\"middle\">3</text><br>  <line x1=\"78\" y1=\"65\" x2=\"175\" y2=\"103\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr1)\"/><br>  <line x1=\"78\" y1=\"105\" x2=\"175\" y2=\"66\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr1)\"/><br>  <line x1=\"78\" y1=\"146\" x2=\"175\" y2=\"146\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr1)\"/><br>  <line x1=\"203\" y1=\"65\" x2=\"300\" y2=\"144\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr1)\"/><br>  <line x1=\"203\" y1=\"105\" x2=\"300\" y2=\"66\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr1)\"/><br>  <line x1=\"203\" y1=\"146\" x2=\"300\" y2=\"107\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr1)\"/><br></svg>",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "그림에서 $f(1) = 5$, $f(2) = 4$, $f(3) = 6$이고 $g(4) = 3$, $g(5) = 1$, $g(6) = 2$이다.\n먼저 $(f \\circ g)(6) = f(g(6)) = f(2) = 4$이므로\n$(f \\circ g)^{-1}(4) = 6$\n또한 $(g \\circ f)(3) = g(f(3)) = g(6) = 2$이다.\n따라서 $(f \\circ g)^{-1}(4) - (g \\circ f)(3) = 6 - 2 = 4$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "두 집합 X, Y 사이의 함수 f, g의 화살표 대응 다이어그램을 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "화살표 대응 값을 읽어 합성함수와 역함숫값을 계산하는 대수 풀이이다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "화살표 대응 그림에서 $(f \\circ g)^{-1}(4)$와 $(g \\circ f)(3)$의 순서를 구별해 차를 구하는 기본 문항이다.",
    "primaryMethod": "대응 그림에서 $f(g(6))=4$로 역함숫값을, $g(f(3))$로 합성함숫값을 읽어 뺀다.",
    "decisiveStep": "$(f \\circ g)(6) = f(g(6)) = f(2) = 4$에서 $(f \\circ g)^{-1}(4) = 6$을 찾는 단계이다.",
    "crossConceptKeys": [
      "CC_INVERSE_FROM_COMPOSITION"
    ],
    "conditionKeys": [
      "COND_FINITE_DOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 그래프",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭",
      "점근선"
    ],
    "content": "함수 $y = \\dfrac{2x - 5}{x - 3}$의 그래프에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "$y = \\dfrac{1}{x}$의 그래프를 평행이동한 것이다.",
      "정의역은 $\\{x \\mid x \\ne 3\\}$인 실수 전체의 집합이다.",
      "직선 $y = -x + 5$에 대하여 대칭이다.",
      "제$4$사분면을 지나지 않는다.",
      "점 $(3, 2)$에 대하여 대칭이다."
    ],
    "answer": "④",
    "solution": "$y = \\dfrac{2(x - 3) + 1}{x - 3} = \\dfrac{1}{x - 3} + 2$이다.\n① $y = \\dfrac{1}{x}$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $2$만큼 평행이동한 것이므로 옳다.\n② 점근선이 $x = 3$이므로 정의역은 $\\{x \\mid x \\ne 3\\}$인 실수 전체의 집합이다. (옳음)\n③ 점근선의 교점 $(3, 2)$를 지나고 기울기가 $-1$인 직선은 $y - 2 = -(x - 3)$, 즉 $y = -x + 5$이므로 옳다.\n④ $x = \\dfrac{11}{4}$일 때 $y = \\dfrac{1}{-\\frac{1}{4}} + 2 = -2 < 0$이므로 제$4$사분면을 지난다. 따라서 옳지 않다.\n⑤ 두 점근선 $x = 3$, $y = 2$의 교점 $(3, 2)$에 대하여 대칭이다. (옳음)\n그러므로 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "reason": "유리함수 식의 표준형 변형만으로 성질을 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형과 절편·대칭축 식으로 모든 선지를 검증할 수 있다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 변형 후 대칭직선과 사분면 통과 여부를 함께 판정하는 기본 문항이다.",
    "primaryMethod": "$y=\\frac{2x-5}{x-3}$을 표준형 $\\frac{1}{x-3}+2$로 고쳐 평행이동, 대칭직선, 사분면을 판별한다.",
    "decisiveStep": "$x=0$에서의 $y$절편 부호와 점근선 $y=2$를 비교해 사분면 통과 여부를 가리는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-111",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "역함수의 그래프 판독",
    "tags": [
      "수학(하)",
      "역함수",
      "합성함수",
      "그래프"
    ],
    "content": "그림과 같이 직선 $y = x$와 $x \\ge 0$에서 정의된 두 함수 $y = f(x)$, $y = g(x)$의 그래프가 있다. 두 함수 $f, g$의 역함수가 존재할 때, $(f \\circ g)^{-1}(e)$의 값은? (단, 모든 점선은 $x$축 또는 $y$축에 평행하다.)<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 250\" width=\"250\" height=\"240\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:12px;\"><br>  <defs><marker id=\"arr3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L10,5 L0,9 z\" fill=\"#111\"/></marker></defs><br>  <line x1=\"25\" y1=\"215\" x2=\"240\" y2=\"215\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr3)\"/><br>  <line x1=\"35\" y1=\"225\" x2=\"35\" y2=\"15\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr3)\"/><br>  <text x=\"242\" y=\"220\" font-style=\"italic\">x</text><text x=\"30\" y=\"13\" font-style=\"italic\">y</text><text x=\"23\" y=\"227\" font-style=\"italic\">O</text><br>  <!-- Grid ticks at 65(a), 97(b), 129(c), 161(d), 193(e) and y=185(a), 153(b), 121(c), 89(d), 57(e) --><br>  <g stroke=\"#888\" stroke-width=\"0.9\" stroke-dasharray=\"3,3\"><br>    <line x1=\"65\" y1=\"215\" x2=\"65\" y2=\"153\"/><line x1=\"35\" y1=\"185\" x2=\"97\" y2=\"185\"/><br>    <line x1=\"97\" y1=\"215\" x2=\"97\" y2=\"121\"/><line x1=\"35\" y1=\"153\" x2=\"129\" y2=\"153\"/><br>    <line x1=\"129\" y1=\"215\" x2=\"129\" y2=\"89\"/><line x1=\"35\" y1=\"121\" x2=\"161\" y2=\"121\"/><br>    <line x1=\"161\" y1=\"215\" x2=\"161\" y2=\"57\"/><line x1=\"35\" y1=\"89\" x2=\"193\" y2=\"89\"/><br>    <line x1=\"193\" y1=\"215\" x2=\"193\" y2=\"57\"/><line x1=\"35\" y1=\"57\" x2=\"193\" y2=\"57\"/><br>  </g><br>  <text x=\"65\" y=\"229\" text-anchor=\"middle\" font-style=\"italic\">a</text><text x=\"97\" y=\"229\" text-anchor=\"middle\" font-style=\"italic\">b</text><br>  <text x=\"129\" y=\"229\" text-anchor=\"middle\" font-style=\"italic\">c</text><text x=\"161\" y=\"229\" text-anchor=\"middle\" font-style=\"italic\">d</text><br>  <text x=\"193\" y=\"229\" text-anchor=\"middle\" font-style=\"italic\">e</text><br>  <text x=\"23\" y=\"189\" text-anchor=\"middle\" font-style=\"italic\">a</text><text x=\"23\" y=\"157\" text-anchor=\"middle\" font-style=\"italic\">b</text><br>  <text x=\"23\" y=\"125\" text-anchor=\"middle\" font-style=\"italic\">c</text><text x=\"23\" y=\"93\" text-anchor=\"middle\" font-style=\"italic\">d</text><br>  <text x=\"23\" y=\"61\" text-anchor=\"middle\" font-style=\"italic\">e</text><br>  <line x1=\"35\" y1=\"215\" x2=\"215\" y2=\"35\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <text x=\"213\" y=\"30\" font-style=\"italic\">y=x</text><br>  <path d=\"M35,195 Q95,125 182,38\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><br>  <text x=\"168\" y=\"35\" font-style=\"italic\">y=f(x)</text><br>  <path d=\"M55,215 Q135,148 212,68\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><br>  <text x=\"205\" y=\"83\" font-style=\"italic\">y=g(x)</text><br>  <circle cx=\"65\" cy=\"153\" r=\"2.5\" fill=\"#111\"/><circle cx=\"97\" cy=\"121\" r=\"2.5\" fill=\"#111\"/><br>  <circle cx=\"129\" cy=\"89\" r=\"2.5\" fill=\"#111\"/><circle cx=\"161\" cy=\"57\" r=\"2.5\" fill=\"#111\"/><br>  <circle cx=\"97\" cy=\"185\" r=\"2.5\" fill=\"#111\"/><circle cx=\"129\" cy=\"153\" r=\"2.5\" fill=\"#111\"/><br>  <circle cx=\"161\" cy=\"121\" r=\"2.5\" fill=\"#111\"/><circle cx=\"193\" cy=\"89\" r=\"2.5\" fill=\"#111\"/><br></svg>",
    "choices": [
      "$e$",
      "$d$",
      "$c$",
      "$b$",
      "$a$"
    ],
    "answer": "①",
    "solution": "직선 $y = x$ 위의 점과 점선을 따라 $x$축과 $y$축의 눈금을 읽으면\n$f(a) = b$, $f(b) = c$, $f(c) = d$, $f(d) = e$이고\n$g(b) = a$, $g(c) = b$, $g(d) = c$, $g(e) = d$이다.\n따라서 $(f \\circ g)^{-1}(e) = (g^{-1} \\circ f^{-1})(e) = g^{-1}(f^{-1}(e))$에서\n$f(d) = e$이므로 $f^{-1}(e) = d$이고,\n$g(e) = d$이므로 $g^{-1}(d) = e$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "직선 y=x와 두 함수 y=f(x), y=g(x) 및 격자 점선을 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "그래프의 격자 점선에서 함숫값을 읽어 역함수를 추적하는 풀이이다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(f \\circ g)^{-1}$을 $g^{-1} \\circ f^{-1}$로 전개해 그래프 격자에서 두 번 역추적하는 기본 문항이다.",
    "primaryMethod": "$(f \\circ g)^{-1}(e) = g^{-1}(f^{-1}(e))$로 바꾸어 $y=x$ 격자에서 $f^{-1}$과 $g^{-1}$을 차례로 읽는다.",
    "decisiveStep": "$f(d)=e$에서 $f^{-1}(e)=d$를 얻고, 다시 $g(e)=d$에서 $g^{-1}(d)=e$를 찾는 단계이다.",
    "crossConceptKeys": [
      "CC_INVERSE_FROM_COMPOSITION"
    ],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "조합과 홀짝성",
    "tags": [
      "수학(하)",
      "조합",
      "경우의 수",
      "합"
    ],
    "content": "$1$부터 $10$까지의 자연수 중에서 서로 다른 $3$개의 수를 선택할 때, 선택한 $3$개의 수의 합이 짝수가 되는 경우의 수는?",
    "choices": [
      "$40$",
      "$50$",
      "$60$",
      "$70$",
      "$80$"
    ],
    "answer": "③",
    "solution": "$1$부터 $10$까지의 자연수에는 홀수가 $5$개($1, 3, 5, 7, 9$), 짝수가 $5$개($2, 4, 6, 8, 10$) 있다.\n서로 다른 $3$개의 수의 합이 짝수가 되는 경우는 다음과 같다.\n(1) 짝수 $3$개를 선택하는 경우: ${}_{5}\\mathrm{C}_{3} = 10$\n(2) 짝수 $1$개와 홀수 $2$개를 선택하는 경우: ${}_{5}\\mathrm{C}_{1} \\times {}_{5}\\mathrm{C}_{2} = 5 \\times 10 = 50$\n(1), (2)에 의하여 구하는 경우의 수는 $10 + 50 = 60$이다.",
    "questionPlan": {
      "reason": "자연수 집합에서 세 수의 합이 짝수인 경우를 조합으로 세는 순수 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수와 홀수 개수를 나누어 조합의 합으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 수의 합이 짝수인 두 가지 홀짝 조합을 분류해 조합으로 계산하는 기본 문항이다.",
    "primaryMethod": "합이 짝수가 되는 (짝수 3개)와 (짝수 1개, 홀수 2개)의 두 경우로 나누어 조합을 더한다.",
    "decisiveStep": "짝수 $1$개와 홀수 $2$개를 뽑는 경우의 수 ${}_5\\mathrm{C}_1 \\times {}_5\\mathrm{C}_2$를 빠뜨리지 않고 더하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "H15-SB-08-COMBINATION_BASIC",
    "category": "조합의 성질 증명",
    "tags": [
      "수학(하)",
      "조합",
      "증명",
      "계산"
    ],
    "content": "다음은 자연수 $r$에 대하여 조합의 성질 $r \\cdot {}_{9}\\mathrm{C}_{r} = 9 \\cdot {}_{8}\\mathrm{C}_{r-1}$이 성립함을 증명하는 과정이다. ㉠~㉤ 중 옳지 않은 것은?<br><br>단, $1 \\le r \\le 9$인 자연수 … ㉠<br>$r \\cdot {}_{9}\\mathrm{C}_{r} = r \\cdot \\dfrac{9!}{(9 - r)!r!}$ … ㉡<br>$= \\dfrac{9!}{(9 - r)!(r - 1)!}$ … ㉢<br>$= 9 \\cdot \\dfrac{8!}{(9 - r)!(r - 1)!}$ … ㉣<br>$= 9 \\cdot \\dfrac{8!}{(8 - r)!(r - 1)!} = 9 \\cdot {}_{8}\\mathrm{C}_{r-1}$ … ㉤",
    "choices": [
      "㉠",
      "㉡",
      "㉢",
      "㉣",
      "㉤"
    ],
    "answer": "⑤",
    "solution": "㉠ $r \\cdot {}_{9}\\mathrm{C}_{r} = 9 \\cdot {}_{8}\\mathrm{C}_{r-1}$에서 $1 \\le r \\le 9$인 자연수 조건은 옳다.\n㉡ ${}_{9}\\mathrm{C}_{r} = \\dfrac{9!}{(9 - r)!r!}$이므로 옳다.\n㉢ $r \\cdot \\dfrac{1}{r!} = \\dfrac{1}{(r - 1)!}$이므로 옳다.\n㉣ $9! = 9 \\cdot 8!$이므로 옳다.\n㉤ $9 - r = 8 - (r - 1)$이므로 분모는 $(8 - r)!$이 아니라 $\\{8 - (r - 1)\\}!$이어야 한다. 따라서 옳지 않은 것은 ㉤이다.",
    "questionPlan": {
      "reason": "조합 공식의 대수적 증명 단계에서 오류를 찾는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "팩토리얼 계산 변형을 한 줄씩 대조해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합 등식 $r\\cdot{}_9\\mathrm{C}_r = 9\\cdot{}_8\\mathrm{C}_{r-1}$의 팩토리얼 변형 과정에서 지수·항의 오류를 판별하는 문항이다.",
    "primaryMethod": "조합의 팩토리얼 정의를 각 단계별로 대조해 $(9-r)! = \\{8-(r-1)\\}!$과 다른 오류를 찾는다.",
    "decisiveStep": "㉤에서 $8 - (r - 1) = 9 - r$이어야 하는데 $8 - r$로 잘못 변형된 부분을 짚어내는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-128",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "색칠하기 경우의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "곱의 법칙",
      "색칠"
    ],
    "content": "그림과 같이 $A, B, C, D, E$의 $5$개의 영역에 서로 다른 $4$가지 색을 칠하려고 한다. 같은 색을 중복하여 사용해도 좋으나 인접한 영역은 서로 다른 색으로 칠할 때, 칠하는 방법의 수는?<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 155\" width=\"270\" height=\"150\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:15px;\"><br>  <rect x=\"20\" y=\"15\" width=\"240\" height=\"125\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><br>  <line x1=\"20\" y1=\"68\" x2=\"260\" y2=\"68\" stroke=\"#111\" stroke-width=\"1.6\"/><br>  <line x1=\"80\" y1=\"68\" x2=\"80\" y2=\"140\" stroke=\"#111\" stroke-width=\"1.6\"/><br>  <line x1=\"140\" y1=\"68\" x2=\"140\" y2=\"140\" stroke=\"#111\" stroke-width=\"1.6\"/><br>  <line x1=\"200\" y1=\"68\" x2=\"200\" y2=\"140\" stroke=\"#111\" stroke-width=\"1.6\"/><br>  <text x=\"140\" y=\"47\" text-anchor=\"middle\" font-weight=\"bold\" font-style=\"italic\">A</text><br>  <text x=\"50\" y=\"110\" text-anchor=\"middle\" font-weight=\"bold\" font-style=\"italic\">B</text><br>  <text x=\"110\" y=\"110\" text-anchor=\"middle\" font-weight=\"bold\" font-style=\"italic\">C</text><br>  <text x=\"170\" y=\"110\" text-anchor=\"middle\" font-weight=\"bold\" font-style=\"italic\">D</text><br>  <text x=\"230\" y=\"110\" text-anchor=\"middle\" font-weight=\"bold\" font-style=\"italic\">E</text><br></svg>",
    "choices": [
      "$72$",
      "$96$",
      "$108$",
      "$144$",
      "$192$"
    ],
    "answer": "②",
    "solution": "그림에서 영역 $A$는 $B, C, D, E$와 모두 인접하고, $B$와 $C$, $C$와 $D$, $D$와 $E$가 각각 인접해 있다.\n가장 많은 영역과 인접한 $A$부터 차례로 색을 정하면\n- $A$에 칠할 수 있는 색: $4$가지\n- $B$에 칠할 수 있는 색: $A$를 제외한 $3$가지\n- $C$에 칠할 수 있는 색: $A, B$를 제외한 $2$가지\n- $D$에 칠할 수 있는 색: $A, C$를 제외한 $2$가지\n- $E$에 칠할 수 있는 색: $A, D$를 제외한 $2$가지\n따라서 곱의 법칙에 의하여 구하는 방법의 수는 $4 \\times 3 \\times 2 \\times 2 \\times 2 = 96$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "영역 A가 B, C, D, E와 모두 인접하고 B-C-D-E가 차례로 인접한 5영역 도형을 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "인접 영역 수를 파악해 곱의 법칙으로 계산하는 풀이이다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가장 인접이 많은 영역 $A$부터 순서대로 칠하며 각 영역의 선택지 수를 곱하는 기본 문항이다.",
    "primaryMethod": "모든 영역과 인접한 $A$를 먼저 정하고 $B \\to C \\to D \\to E$ 순으로 인접 색을 제외해 곱한다.",
    "decisiveStep": "$C, D, E$가 각각 직전 두 영역($A$와 앞 영역)만 피해 $2$가지씩 선택됨을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "일대일대응과 구간별 함수",
    "tags": [
      "수학(하)",
      "일대일함수",
      "유리함수",
      "무리함수"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $f(x) = \\begin{cases} \\dfrac{2x - 7}{x - 3} & (x < 2) \\\\ \\sqrt{x - 2} + a & (x \\ge 2) \\end{cases}$가 다음 조건을 모두 만족시킨다.<br>(가) 치역은 $\\{y \\mid y > 2\\}$이다.<br>(나) 임의의 두 실수 $x_1, x_2$에 대하여 $f(x_1) = f(x_2)$이면 $x_1 = x_2$이다.<br>$f(6) - f(k) = \\dfrac{5}{2}$일 때, 상수 $k$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$x < 2$일 때 $f(x) = \\dfrac{2(x - 3) - 1}{x - 3} = -\\dfrac{1}{x - 3} + 2$이다.\n$x < 2$이면 $x - 3 < -1$이므로 $0 < -\\dfrac{1}{x - 3} < 1$, 즉 $2 < f(x) < 3$이고 $f(x)$는 증가한다.\n$x \\ge 2$일 때 $f(x) = \\sqrt{x - 2} + a$는 $x = 2$에서 최솟값 $a$를 갖고 증가한다.\n조건 (가), (나)에 의하여 치역이 $\\{y \\mid y > 2\\}$이면서 일대일함수이어야 하므로 $a = 3$이다.\n따라서 $f(6) = \\sqrt{6 - 2} + 3 = 5$이다.\n$f(6) - f(k) = \\dfrac{5}{2}$에서 $f(k) = 5 - \\dfrac{5}{2} = \\dfrac{5}{2}$이다.\n$2 < \\dfrac{5}{2} < 3$이므로 $k < 2$이고,\n$\\dfrac{2k - 7}{k - 3} = \\dfrac{5}{2} \\implies 4k - 14 = 5k - 15 \\implies k = 1$이다.",
    "questionPlan": {
      "reason": "유리함수와 무리함수로 나뉜 구간별 함수의 치역과 일대일 조건을 다루는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "구간별 치역 분석과 일차방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 제한된 정의역 치역 $(2, 3)$과 무리함수의 시작점 $a=3$을 연결해 $k$의 구간까지 판정하는 문항이다.",
    "primaryMethod": "$x<2$에서 유리함수의 치역 $(2, 3)$을 구하고 치역이 $\\{y \\mid y > 2\\}$가 되도록 $a=3$을 확정한 뒤 $f(k)=\\frac{5}{2}$를 푼다.",
    "decisiveStep": "$f(k) = \\frac{5}{2}$가 $3$보다 작으므로 $k < 2$인 유리함수 식에 대입해야 함을 판정하는 단계이다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_MONOTONICITY"
    ],
    "conditionKeys": [
      "COND_ONE_TO_ONE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수의 최대·최소",
    "tags": [
      "수학(하)",
      "유리함수",
      "최솟값",
      "최댓값"
    ],
    "content": "정의역이 $\\{x \\mid 2 \\le x \\le 4\\}$인 유리함수 $y = \\dfrac{3x - k}{x - 1}$ ($k < 3$)의 최댓값이 $4$일 때, 이 함수의 최솟값은?",
    "choices": [
      "$3$",
      "$\\dfrac{10}{3}$",
      "$\\dfrac{7}{2}$",
      "$\\dfrac{11}{3}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$y = \\dfrac{3(x - 1) + 3 - k}{x - 1} = \\dfrac{3 - k}{x - 1} + 3$이다.\n$k < 3$이므로 $3 - k > 0$이고, 정의역 $2 \\le x \\le 4$는 점근선 $x = 1$의 오른쪽에 있으므로 함수는 감소한다.\n따라서 $x = 2$일 때 최댓값 $4$를 가지므로\n$\\dfrac{3 - k}{2 - 1} + 3 = 4 \\implies 3 - k = 1 \\implies k = 2$\n그러므로 최솟값은 $x = 4$일 때 $\\dfrac{1}{4 - 1} + 3 = \\dfrac{10}{3}$이다.",
    "questionPlan": {
      "reason": "닫힌구간에서 유리함수의 단조성을 이용해 상수 k와 최솟값을 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변환 후 양 끝점 함숫값 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수 표준형의 분자 부호 $3-k>0$으로 감소성을 판정해 최댓값에서 $k$를 구하고 최솟값을 계산하는 문항이다.",
    "primaryMethod": "표준형 $\\frac{3-k}{x-1}+3$에서 $3-k>0$임을 이용해 $x=2$에서 $k$를 정하고 $x=4$에서 최솟값을 구한다.",
    "decisiveStep": "$k < 3$ 조건으로 $3 - k > 0$을 확정해 $x = 2$가 최댓값 지점임을 판정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CLOSED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-113",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "무리함수와 직선의 위치 관계",
    "tags": [
      "수학(하)",
      "무리함수",
      "직선",
      "교점"
    ],
    "content": "함수 $y = \\sqrt{4 - x}$의 그래프와 직선 $y = -x + k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위가 $\\alpha \\le k < \\beta$일 때, $\\alpha + \\beta$의 값은?",
    "choices": [
      "$\\dfrac{33}{4}$",
      "$\\dfrac{17}{2}$",
      "$\\dfrac{35}{4}$",
      "$9$",
      "$\\dfrac{37}{4}$"
    ],
    "answer": "①",
    "solution": "함수 $y = \\sqrt{4 - x}$의 그래프는 점 $(4, 0)$에서 시작하여 왼쪽 위로 뻗어 나간다.\n직선 $y = -x + k$는 기울기가 $-1$이고 $y$절편이 $k$이다.\n(1) 직선이 시작점 $(4, 0)$을 지날 때: $0 = -4 + k \\implies k = 4$\n(2) 직선이 곡선과 접할 때: $\\sqrt{4 - x} = -x + k$의 양변을 제곱하면\n$4 - x = x^2 - 2kx + k^2 \\implies x^2 - (2k - 1)x + k^2 - 4 = 0$\n판별식 $D = (2k - 1)^2 - 4(k^2 - 4) = -4k + 17 = 0 \\implies k = \\dfrac{17}{4}$\n따라서 서로 다른 두 점에서 만나기 위한 범위는 $4 \\le k < \\dfrac{17}{4}$이므로 $\\alpha = 4$, $\\beta = \\dfrac{17}{4}$이다.\n그러므로 $\\alpha + \\beta = 4 + \\dfrac{17}{4} = \\dfrac{33}{4}$이다.",
    "questionPlan": {
      "reason": "무리함수 그래프의 시작점과 직선의 접선 조건을 구해 경계 합을 묻는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점 대입과 이차방정식 판별식 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수 시작점 통과와 접선 판별식을 통해 두 교점 범위의 양 끝값 합을 구하는 문항이다.",
    "primaryMethod": "시작점 $(4, 0)$ 통과 시의 $k$와 제곱 방정식의 판별식 $D=0$일 때의 $k$를 구해 범위를 확정한다.",
    "decisiveStep": "서로 다른 두 점 교점 범위가 시작점 포함($\\le$)부터 접선 미만($<$)까지임을 판정하는 단계이다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_TANGENCY"
    ],
    "conditionKeys": [
      "COND_TWO_INTERSECTIONS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "무리함수의 역함수와 합성",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "합성함수"
    ],
    "content": "함수 $f(x) = -\\sqrt{2 - x} + 3$ ($x \\le 2$)와 함수 $g(x), h(x)$에 대하여 다음 보기에서 옳은 것만을 있는 대로 고른 것은?<br><br>ㄱ. 함수 $y = f(x)$의 그래프와 그 역함수 $y = f^{-1}(x)$의 그래프가 만난다면 그 교점은 반드시 직선 $y = x$ 위에 있다.<br>ㄴ. 두 함수 $f \\circ f^{-1}$과 $f^{-1} \\circ f$는 서로 같다.<br>ㄷ. $x \\le 2$에서 $h(x)$의 역함수가 존재할 때, $(h \\circ g \\circ f)(x) = h(x)$를 만족시키면 $g(-1) = -14$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. $f(x) = -\\sqrt{2 - x} + 3$은 정의역 $\\{x \\mid x \\le 2\\}$에서 증가함수이다. 교점 $(u,v)$가 있다면 $f(u)=v$, $f(v)=u$이므로 증가하는 성질에 의해 $u<v$와 $u>v$가 모두 불가능하다. 따라서 $u=v$이어야 한다. (참)\nㄴ. $f$의 정의역은 $\\{x \\mid x \\le 2\\}$이고 치역은 $\\{y \\mid y \\le 3\\}$이므로 $f \\circ f^{-1}$의 정의역은 $\\{x \\mid x \\le 3\\}$이고 $f^{-1} \\circ f$의 정의역은 $\\{x \\mid x \\le 2\\}$이다. 두 합성함수의 정의역이 다르므로 같지 않다. (거짓)\nㄷ. $x \\le 2$에서 $h(x)$의 역함수가 존재하므로 $(h \\circ g \\circ f)(x) = h(x)$의 양변에 $h^{-1}$을 합성하면 $g(f(x)) = x$이다.\n$f(x) = -1$에서 $-\\sqrt{2 - x} + 3 = -1 \\implies \\sqrt{2 - x} = 4 \\implies x = -14 \\le 2$이므로 $g(-1) = g(f(-14)) = -14$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "증가하는 무리함수의 역함수 교점, 정의역·치역 일치 여부, 합성함수 소거를 묻는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단조증가성, 정의역 비교, 역함수 합성 소거로 각 보기의 참·거짓을 판별한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증가함수의 역함수 교점 성질, 정의역과 치역 불일치에 따른 $f\\circ f^{-1} \\ne f^{-1}\\circ f$, 합성 소거를 모두 검증하는 문항이다.",
    "primaryMethod": "단조증가성으로 ㄱ을, 정의역·치역 차이로 ㄴ을, $h^{-1}$ 합성 소거로 ㄷ을 각각 판정한다.",
    "decisiveStep": "$f$의 정의역($x \\le 2$)과 치역($y \\le 3$)이 달라 $f \\circ f^{-1}$과 $f^{-1} \\circ f$의 정의역이 다름을 짚어내는 단계이다.",
    "crossConceptKeys": [
      "CC_INVERSE_DOMAIN_RANGE_SWAP"
    ],
    "conditionKeys": [
      "COND_MONOTONE_INCREASING"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수의 성질과 순서쌍",
    "tags": [
      "수학(상)",
      "복소수",
      "순허수",
      "순서쌍"
    ],
    "content": "$7$ 이하의 두 자연수 $m, n$에 대하여 복소수 $z$를 $z = (m - n - 1) + (m + n - 7)i$라 하자. $z^2$이 음의 실수가 되도록 하는 모든 순서쌍 $(m, n)$의 개수는?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$z^2$이 음의 실수가 되려면 $z$는 순허수이어야 한다.\n즉 실수부분은 $0$이고 허수부분은 $0$이 아니어야 하므로\n$m - n - 1 = 0$이고 $m + n - 7 \\ne 0$\n$m = n + 1$을 만족시키는 $7$ 이하의 자연수 순서쌍 $(m, n)$은\n$(2, 1), (3, 2), (4, 3), (5, 4), (6, 5), (7, 6)$의 $6$개이다.\n이 중 $m + n - 7 = 0$인 경우는 $(4, 3)$이므로 이를 제외하면\n구하는 순서쌍 $(m, n)$의 개수는 $6 - 1 = 5$이다.",
    "questionPlan": {
      "reason": "복소수의 제곱이 음의 실수가 되는 순허수 조건을 만족시키는 자연수 순서쌍을 세는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "실수부분 0, 허수부분 비영 조건의 연립과 순서쌍 나열로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2 < 0$ 조건을 순허수($\\text{Re}=0, \\text{Im}\\ne 0$)로 번역해 $z=0$인 $(4,3)$을 제외하는 문항이다.",
    "primaryMethod": "$z^2 < 0$을 순허수 조건($m-n-1=0, m+n-7\\ne 0$)으로 바꾸어 자연수 순서쌍을 센다.",
    "decisiveStep": "$(4, 3)$에서 $z = 0$이 되어 $z^2 = 0$이 음의 실수가 아님을 걸러내는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PURE_IMAGINARY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-026",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "도로망 경우의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "합의법칙",
      "곱의 법칙"
    ],
    "content": "그림과 같이 네 지점 $A, B, C, D$를 연결하는 도로가 있다. 지점 $A$에서 출발하여 지점 $C$로 가는 모든 경우의 수는? (단, $C$지점에 도달하면 이동을 멈추고, 한 번 지나간 지점은 다시 지날 수 없다.)<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\" width=\"290\" height=\"175\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:13px;\"><br>  <!-- A-B (3) --><br>  <path d=\"M35,90 Q85,42 150,30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <line x1=\"35\" y1=\"90\" x2=\"150\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <path d=\"M35,90 Q100,78 150,30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <!-- A-D (2) --><br>  <path d=\"M35,90 Q85,138 150,150\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <path d=\"M35,90 Q100,102 150,150\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <!-- B-C (2) --><br>  <path d=\"M150,30 Q215,42 265,90\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <path d=\"M150,30 Q200,78 265,90\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <!-- D-C (3) --><br>  <path d=\"M150,150 Q215,138 265,90\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <line x1=\"150\" y1=\"150\" x2=\"265\" y2=\"90\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <path d=\"M150,150 Q200,102 265,90\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <!-- A-C (2) --><br>  <path d=\"M35,90 Q150,76 265,90\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <path d=\"M35,90 Q150,104 265,90\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <!-- B-D (1) --><br>  <line x1=\"150\" y1=\"30\" x2=\"150\" y2=\"150\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <circle cx=\"35\" cy=\"90\" r=\"11\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/><text x=\"35\" y=\"95\" text-anchor=\"middle\" font-weight=\"bold\" font-style=\"italic\">A</text><br>  <circle cx=\"150\" cy=\"30\" r=\"11\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/><text x=\"150\" y=\"35\" text-anchor=\"middle\" font-weight=\"bold\" font-style=\"italic\">B</text><br>  <circle cx=\"265\" cy=\"90\" r=\"11\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/><text x=\"265\" y=\"95\" text-anchor=\"middle\" font-weight=\"bold\" font-style=\"italic\">C</text><br>  <circle cx=\"150\" cy=\"150\" r=\"11\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.5\"/><text x=\"150\" y=\"155\" text-anchor=\"middle\" font-weight=\"bold\" font-style=\"italic\">D</text><br></svg>",
    "choices": [
      "$27$",
      "$28$",
      "$29$",
      "$30$",
      "$31$"
    ],
    "answer": "①",
    "solution": "그림에서 두 지점을 잇는 도로의 개수는 $AB: 3$, $AC: 2$, $AD: 2$, $BC: 2$, $BD: 1$, $DC: 3$이다.\n$A$에서 출발하여 $C$로 가는 경로를 나누면 다음과 같다.\n(1) $A \\to C$: $2$가지\n(2) $A \\to B \\to C$: $3 \\times 2 = 6$가지\n(3) $A \\to D \\to C$: $2 \\times 3 = 6$가지\n(4) $A \\to B \\to D \\to C$: $3 \\times 1 \\times 3 = 9$가지\n(5) $A \\to D \\to B \\to C$: $2 \\times 1 \\times 2 = 4$가지\n따라서 구하는 모든 경우의 수는 $2 + 6 + 6 + 9 + 4 = 27$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "네 지점 A, B, C, D 사이의 도로 개수가 표시된 도로망 그래프를 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "경로를 5가지로 분류해 곱의 법칙과 합의 법칙으로 계산하는 풀이이다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도로망 그림에서 5개의 단순 경로를 중복 없이 분류하여 합의 법칙과 곱의 법칙을 적용하는 문항이다.",
    "primaryMethod": "$A \\to C$ 단순 경로를 5가지로 분류해 각 도로 수를 곱한 뒤 모두 더한다.",
    "decisiveStep": "$B-D$ 사이 도로를 지나는 $A\\to B\\to D\\to C$와 $A\\to D\\to B\\to C$ 두 경로를 빠뜨리지 않는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_BASIC",
    "category": "사전식 배열",
    "tags": [
      "수학(하)",
      "순열",
      "사전식 배열",
      "경우의 수"
    ],
    "content": "$5$개의 문자 $a, b, c, e, h$를 모두 한 번씩 사용하여 사전식으로 배열할 때, $75$번째에 오는 문자열은?",
    "choices": [
      "$eabhc$",
      "$eabch$",
      "$eacbh$",
      "$eachb$",
      "$ebach$"
    ],
    "answer": "③",
    "solution": "첫 번째 자리에 $a, b, c$ 중 하나가 오는 문자열의 개수는 각각 $4! = 24$개이므로\n$a, b, c$로 시작하는 문자열은 모두 $24 \\times 3 = 72$개이다.\n따라서 $75$번째 문자열은 $e$로 시작하는 문자열 중 $3$번째이다.\n$e$로 시작하고 두 번째 자리가 $a$인 문자열을 사전식으로 나열하면\n$73$번째: $eabch$\n$74$번째: $eabhc$\n$75$번째: $eacbh$\n따라서 $75$번째에 오는 문자열은 $eacbh$이다.",
    "questionPlan": {
      "reason": "5개 문자의 사전식 배열에서 특정 순번의 문자열을 찾는 순열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "앞자리별 $4!$ 계승 묶음 계산과 직접 나열로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "앞자리 $4!$ 묶음으로 $72$번째까지 건너뛴 뒤 남은 $3$개를 사전식으로 나열하는 기본 문항이다.",
    "primaryMethod": "$a, b, c$로 시작하는 각 $24$개씩 $72$개를 제외한 뒤 $e$로 시작하는 $3$번째 문자열을 나열한다.",
    "decisiveStep": "$24 \\times 3 = 72$를 구해 $75$번째가 $e$로 시작하는 $3$번째임을 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-124",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "자릿수 합과 경우의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "자릿수",
      "합"
    ],
    "content": "$5$개의 숫자 $0, 2, 4, 5, 7$에서 서로 다른 $2$개를 사용하여 두 자리 자연수를 만들 때, 만들 수 있는 모든 두 자리 자연수의 총합은?",
    "choices": [
      "$720$",
      "$756$",
      "$774$",
      "$792$",
      "$810$"
    ],
    "answer": "③",
    "solution": "두 자리 자연수의 십의 자리에는 $0$이 올 수 없으므로 십의 자리에 올 수 있는 숫자는 $2, 4, 5, 7$이다.\n(1) 십의 자리에 $2, 4, 5, 7$이 각각 오는 경우는 나머지 $4$개 숫자 중 일의 자리를 정하므로 각각 $4$번씩 나타난다.\n따라서 십의 자리 숫자들의 합은 $4 \\times (2 + 4 + 5 + 7) \\times 10 = 4 \\times 18 \\times 10 = 720$이다.\n(2) 일의 자리에 $2, 4, 5, 7$ 중 하나가 오는 경우는 십의 자리에 $0$과 그 수를 제외한 $3$개의 숫자가 올 수 있으므로 각각 $3$번씩 나타난다. ($0$은 일의 자리에 $4$번 나타나지만 합에 영향이 없다.)\n따라서 일의 자리 숫자들의 합은 $3 \\times (2 + 4 + 5 + 7) \\times 1 = 3 \\times 18 = 54$이다.\n그러므로 모든 두 자리 자연수의 총합은 $720 + 54 = 774$이다.",
    "questionPlan": {
      "reason": "0을 포함한 5개 숫자로 만든 두 자리 자연수 전체의 합을 구하는 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "십의 자리와 일의 자리의 등장 횟수를 각각 구해 자릿값 합산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0$이 포함되어 십의 자리($4$회)와 일의 자리($3$회)의 등장 횟수가 달라지는 비대칭 자릿값 합산 문항이다.",
    "primaryMethod": "십의 자리에 $0$이 올 수 없음을 반영해 각 0이 아닌 숫자의 십의 자리($4$회)와 일의 자리($3$회) 기여분을 합산한다.",
    "decisiveStep": "일의 자리에 $2, 4, 5, 7$이 올 때 십의 자리에는 $0$을 제외해 $3$번씩만 등장함을 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_LEADING"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수와 도형의 넓이",
    "tags": [
      "수학(하)",
      "유리함수",
      "절편",
      "넓이"
    ],
    "content": "좌표평면에서 곡선 $y = \\dfrac{k}{x - 2} + 3$ ($k < 0$)이 $x$축, $y$축과 만나는 점을 각각 $A, B$라 하자. 원점 $O$에 대하여 삼각형 $OAB$의 넓이가 $12$일 때, 상수 $k$의 값은?",
    "choices": [
      "$-4$",
      "$-6$",
      "$-8$",
      "$-10$",
      "$-12$"
    ],
    "answer": "②",
    "solution": "$y = \\dfrac{k}{x - 2} + 3$에서\n$y = 0$일 때 $\\dfrac{k}{x - 2} = -3 \\implies x = 2 - \\dfrac{k}{3}$이므로 $A\\left(2 - \\dfrac{k}{3},\\ 0\\right)$이다.\n$x = 0$일 때 $y = -\\dfrac{k}{2} + 3 = 3 - \\dfrac{k}{2}$이므로 $B\\left(0,\\ 3 - \\dfrac{k}{2}\\right)$이다.\n$k < 0$이므로 $2 - \\dfrac{k}{3} > 0$, $3 - \\dfrac{k}{2} > 0$이다.\n삼각형 $OAB$의 넓이가 $12$이므로\n$\\dfrac{1}{2}\\left(2 - \\dfrac{k}{3}\\right)\\left(3 - \\dfrac{k}{2}\\right) = 12$\n$\\dfrac{1}{2} \\cdot \\dfrac{6 - k}{3} \\cdot \\dfrac{6 - k}{2} = 12 \\implies (6 - k)^2 = 144$\n$6 - k > 0$이므로 $6 - k = 12 \\implies k = -6$이다.",
    "questionPlan": {
      "reason": "유리함수의 두 축 절편으로 이루어진 삼각형의 넓이 조건에서 상수 k를 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x절편과 y절편을 k로 나타내고 넓이 이차방정식을 풀어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 $x, y$절편을 $k$로 표현하고 $k < 0$ 부호 조건으로 삼각형 넓이 방정식의 유일해를 확정하는 심화 문항이다.",
    "primaryMethod": "곡선의 $x, y$절편을 $k$로 구한 뒤 $\\triangle OAB = 12$와 $k < 0$ 조건으로 $k$를 푼다.",
    "decisiveStep": "$\\frac{6-k}{3} \\cdot \\frac{6-k}{2}$의 완전제곱 꼴을 파악하고 $6 - k > 0$으로 부호를 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_COORDINATE_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_NEGATIVE_PARAM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "구간별 이차함수의 역함수 존재 조건",
    "tags": [
      "수학(하)",
      "역함수",
      "일대일대응",
      "이차함수"
    ],
    "content": "두 실수 $a, b$와 두 함수 $f(x) = x^2 - 4x + 5$, $g(x) = -x^2 + 2x + 1$에 대하여 실수 전체의 집합에서 실수 전체의 집합으로 정의된 함수 $h(x)$를<br>$$h(x) = \\begin{cases} f(x) & (x < a) \\\\ g(x + b) & (x \\ge a) \\end{cases}$$<br>라 하자. 함수 $h$가 역함수를 갖도록 하는 $a, b$의 모든 순서쌍 $(a, b)$만을 원소로 하는 집합을 $A$라 할 때, 다음 보기에서 옳은 것만을 있는 대로 고른 것은?<br><br>ㄱ. $n > 2$일 때, $(n, k) \\in A$를 만족시키는 실수 $k$는 존재하지 않는다.<br>ㄴ. $(1, 0) \\in A$<br>ㄷ. 집합 $\\{m + l \\mid (m, l) \\in A\\text{이고 } m, l\\text{은 정수}\\}$의 모든 원소의 합은 $3$이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$f(x) = (x - 2)^2 + 1$은 $x \\le 2$에서 감소하고 $x \\ge 2$에서 증가한다.\n$g(x) = -(x - 1)^2 + 2$는 $x \\le 1$에서 증가하고 $x \\ge 1$에서 감소한다.\n실수 전체에서 정의된 $h(x)$가 역함수를 가지려면(일대일대응) 양쪽 구간이 모두 감소하고 치역이 실수 전체를 빈틈없이 덮어야 한다.\n(만약 둘 다 증가하는 경우는 $x < a$에서 $f$가 증가할 수 없으므로 불가능하다. $x < a$에서 $f$가 증가하면 $x \\ge 2$를 포함해 $x < a$에 최솟값이 생겨 일대일함수가 되지 않는다.)\n따라서\n1) $x < a$에서 $f(x)$가 감소해야 하므로 $a \\le 2$\n2) $x \\ge a$에서 $g(x + b)$가 감소해야 하므로 $a + b \\ge 1$\n3) 치역이 일치하려면 경계에서 함숫값이 같아야 하므로\n$f(a) = g(a + b) \\implies (a - 2)^2 + 1 = -(a + b - 1)^2 + 2$\n$(a - 2)^2 + (a + b - 1)^2 = 1$\nㄱ. $a \\le 2$이어야 하므로 $n > 2$이면 $(n, k) \\in A$인 실수 $k$는 존재하지 않는다. (참)\nㄴ. $a = 1, b = 0$을 대입하면 $1 \\le 2$, $1 + 0 = 1 \\ge 1$, $(1 - 2)^2 + (1 + 0 - 1)^2 = 1$을 모두 만족하므로 $(1, 0) \\in A$이다. (참)\nㄷ. $(a - 2)^2 + (a + b - 1)^2 = 1$을 만족시키는 정수 $m, l$은 $m - 2 = 0, m + l - 1 = 1$인 $(2, 0)$과 $m - 2 = -1, m + l - 1 = 0$인 $(1, 0)$뿐이다. (둘 다 $m \\le 2$, $m + l \\ge 1$을 만족한다.)\n따라서 $m + l$의 값은 $2$와 $1$이므로 모든 원소의 합은 $2 + 1 = 3$이다. (참)\n그러므로 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "두 이차함수를 구간별로 연결한 함수가 역함수를 가질 조건을 원의 방정식 형태로 유도해 판별하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단조감소 조건과 경계 일치 등식으로부터 $(a-2)^2+(a+b-1)^2=1$을 유도해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 두 이차함수의 단조감소 구간과 경계 일치를 결합해 $(a-2)^2+(a+b-1)^2=1$과 부등식 제한을 도출하는 고난도 문항이다.",
    "primaryMethod": "두 이차함수의 단조감소 조건($a \\le 2$, $a+b \\ge 1$)과 경계 일치 조건 $(a-2)^2+(a+b-1)^2=1$을 세워 보기를 판정한다.",
    "decisiveStep": "실수 전체 일대일대응을 위해 두 구간 모두 감소해야 함과 경계 연속성 $(a-2)^2+(a+b-1)^2=1$을 이끌어내는 단계이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_VERTEX_MONOTONICITY"
    ],
    "conditionKeys": [
      "COND_BIJECTION",
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "치역의 원소 개수와 함수의 개수",
    "tags": [
      "수학(하)",
      "함수",
      "치역",
      "경우의 수"
    ],
    "content": "두 집합 $X = \\{1, 2, 3, 4, 5\\}$, $Y = \\{a, b, c\\}$에 대하여 함수 $f: X \\to Y$ 중 치역의 원소의 개수가 $2$인 함수의 개수는?",
    "choices": [
      "$60$",
      "$70$",
      "$75$",
      "$80$",
      "$90$"
    ],
    "answer": "⑤",
    "solution": "공역 $Y = \\{a, b, c\\}$에서 치역이 될 $2$개의 원소를 선택하는 경우의 수는 ${}_{3}\\mathrm{C}_{2} = 3$이다.\n선택한 $2$개의 원소로만 대응하는 함수의 개수는 $2^5 = 32$이고, 이 중 한 원소로만 대응하는 상수함수는 $2$개이므로\n선택한 $2$개의 원소 모두를 치역으로 갖는 함수의 개수는 $2^5 - 2 = 30$이다.\n따라서 구하는 함수의 개수는 $3 \\times 30 = 90$이다.",
    "questionPlan": {
      "reason": "유한집합 사이의 함수 중 치역의 원소 개수가 2인 함수의 개수를 조합과 여사건으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치역 부분집합 선택 ${}_3\\mathrm{C}_2$와 상수함수 제외 $2^5-2$ 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치역의 크기 $2$를 만족시키는 함수의 개수를 치역 부분집합 선택과 상수함수 제외로 계산하는 문항이다.",
    "primaryMethod": "치역이 될 $2$개 원소를 고른 뒤($\\binom{3}{2}$), 두 원소로의 함수 전체 $2^5$에서 상수함수 $2$개를 뺀다.",
    "decisiveStep": "선택한 $2$개 원소 모두를 치역에 포함하기 위해 상수함수 $2$개를 제외하는 단계이다.",
    "crossConceptKeys": [
      "CC_INCLUSION_EXCLUSION_COUNT"
    ],
    "conditionKeys": [
      "COND_FINITE_DOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-101",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "입체도형 최단경로",
    "tags": [
      "수학(하)",
      "경우의 수",
      "최단경로",
      "합의법칙"
    ],
    "content": "그림과 같이 한 모서리의 길이가 $1$인 정육면체를 가로 $3$칸, 세로 $2$칸, 높이 $2$칸으로 쌓은 직육면체에서 위층 앞쪽 오른쪽 모퉁이의 정육면체 $1$개를 떼어 낸 입체도형이 있다. 꼭짓점 $A$를 출발하여 꼭짓점 $B$까지 모서리를 따라 최단거리로 이동하는 방법의 수는?<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 175\" width=\"270\" height=\"170\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:13px;\"><br>  <line x1=\"50\" y1=\"145\" x2=\"50\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"50\" y1=\"145\" x2=\"78\" y2=\"123\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"50\" y1=\"145\" x2=\"100\" y2=\"145\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"50\" y1=\"100\" x2=\"50\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"50\" y1=\"100\" x2=\"78\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"50\" y1=\"100\" x2=\"100\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"50\" y1=\"55\" x2=\"78\" y2=\"33\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"50\" y1=\"55\" x2=\"100\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"78\" y1=\"123\" x2=\"78\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"78\" y1=\"123\" x2=\"106\" y2=\"101\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"78\" y1=\"123\" x2=\"128\" y2=\"123\" stroke=\"#111\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"78\" y1=\"78\" x2=\"78\" y2=\"33\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"78\" y1=\"78\" x2=\"106\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"78\" y1=\"78\" x2=\"128\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"78\" y1=\"33\" x2=\"106\" y2=\"11\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"78\" y1=\"33\" x2=\"128\" y2=\"33\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"101\" x2=\"106\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"101\" x2=\"156\" y2=\"101\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"56\" x2=\"106\" y2=\"11\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"56\" x2=\"156\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"11\" x2=\"156\" y2=\"11\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"145\" x2=\"100\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"145\" x2=\"128\" y2=\"123\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"145\" x2=\"150\" y2=\"145\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"100\" x2=\"100\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"100\" x2=\"128\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"100\" x2=\"150\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"55\" x2=\"128\" y2=\"33\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"55\" x2=\"150\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"128\" y1=\"123\" x2=\"128\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"128\" y1=\"123\" x2=\"156\" y2=\"101\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"128\" y1=\"123\" x2=\"178\" y2=\"123\" stroke=\"#111\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"128\" y1=\"78\" x2=\"128\" y2=\"33\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"128\" y1=\"78\" x2=\"156\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"128\" y1=\"78\" x2=\"178\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"128\" y1=\"33\" x2=\"156\" y2=\"11\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"128\" y1=\"33\" x2=\"178\" y2=\"33\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"101\" x2=\"156\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"101\" x2=\"206\" y2=\"101\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"56\" x2=\"156\" y2=\"11\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"56\" x2=\"206\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"11\" x2=\"206\" y2=\"11\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"150\" y1=\"145\" x2=\"150\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"150\" y1=\"145\" x2=\"178\" y2=\"123\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"150\" y1=\"145\" x2=\"200\" y2=\"145\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"150\" y1=\"100\" x2=\"150\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"150\" y1=\"100\" x2=\"178\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"150\" y1=\"100\" x2=\"200\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"150\" y1=\"55\" x2=\"178\" y2=\"33\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"178\" y1=\"123\" x2=\"178\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"178\" y1=\"123\" x2=\"206\" y2=\"101\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"178\" y1=\"123\" x2=\"228\" y2=\"123\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"178\" y1=\"78\" x2=\"178\" y2=\"33\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"178\" y1=\"78\" x2=\"206\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"178\" y1=\"78\" x2=\"228\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"178\" y1=\"33\" x2=\"206\" y2=\"11\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"178\" y1=\"33\" x2=\"228\" y2=\"33\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"101\" x2=\"206\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"101\" x2=\"256\" y2=\"101\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"56\" x2=\"206\" y2=\"11\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"56\" x2=\"256\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"11\" x2=\"256\" y2=\"11\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"145\" x2=\"200\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"145\" x2=\"228\" y2=\"123\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"100\" x2=\"228\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"228\" y1=\"123\" x2=\"228\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"228\" y1=\"123\" x2=\"256\" y2=\"101\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"228\" y1=\"78\" x2=\"228\" y2=\"33\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"228\" y1=\"78\" x2=\"256\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"228\" y1=\"33\" x2=\"256\" y2=\"11\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"256\" y1=\"101\" x2=\"256\" y2=\"56\" stroke=\"#111\" stroke-width=\"1.2\"/><line x1=\"256\" y1=\"56\" x2=\"256\" y2=\"11\" stroke=\"#111\" stroke-width=\"1.2\"/><br>  <circle cx=\"50\" cy=\"145\" r=\"3.5\" fill=\"#111\"/><text x=\"38\" y=\"157\" font-weight=\"bold\" font-style=\"italic\">A</text><br>  <circle cx=\"256\" cy=\"11\" r=\"3.5\" fill=\"#111\"/><text x=\"264\" y=\"15\" font-weight=\"bold\" font-style=\"italic\">B</text><br></svg>",
    "choices": [
      "$180$",
      "$190$",
      "$195$",
      "$200$",
      "$210$"
    ],
    "answer": "④",
    "solution": "가로 $3$칸, 세로 $2$칸, 높이 $2$칸인 완전한 직육면체에서 $A(0, 0, 0)$에서 $B(3, 2, 2)$까지 최단거리로 이동하는 전체 경우의 수는\n$\\dfrac{7!}{3!2!2!} = 210$\n이때 떼어 낸 정육면체 $[2, 3] \\times [0, 1] \\times [1, 2]$의 가장 바깥쪽 꼭짓점 $P(3, 0, 2)$는 존재하지 않으며, $P$를 지나는 최단경로만 사라진다. (다른 모서리들은 남은 정육면체들과 공유되어 모두 존재한다.)\n$A(0, 0, 0)$에서 $P(3, 0, 2)$까지 가는 경우의 수는 $\\dfrac{5!}{3!2!} = 10$이고, $P(3, 0, 2)$에서 $B(3, 2, 2)$까지 가는 경우의 수는 $1$가지이다.\n따라서 구하는 방법의 수는 $210 - 10 \\times 1 = 200$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "3x2x2 직육면체에서 한 모퉁이 정육면체를 떼어 낸 입체 격자와 A, B를 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "전체 최단경로 수에서 사라진 꼭짓점 P를 지나는 경로 수를 빼서 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3차원 최단경로 전체 $\\frac{7!}{3!2!2!}=210$에서 떼어 낸 블록으로 사라진 꼭짓점 $(3,0,2)$ 경유 경로를 빼는 문항이다.",
    "primaryMethod": "전체 최단경로 수 $\\frac{7!}{3!2!2!}$에서 결손 꼭짓점 $P(3, 0, 2)$를 지나는 경로 수를 뺀다.",
    "decisiveStep": "떼어 낸 정육면체 때문에 사라지는 꼭짓점이 $P(3,0,2)$ 하나뿐임을 확인해 여사건으로 계산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SHORTEST_PATH"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수의 개수 (조합·순열)",
    "tags": [
      "수학(하)",
      "함수",
      "순열",
      "조합"
    ],
    "content": "[서술형 1] 두 집합 $X = \\{1, 2, 3, 4\\}$, $Y = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$에 대하여 함수 $f: X \\to Y$가 다음 조건을 만족시킬 때, 각 물음에 답하시오. [총 4점]<br>(1) $f(1) \\le 7$이고 집합 $X$의 임의의 두 원소 $x_1, x_2$에 대하여 $x_1 < x_2$이면 $f(x_1) > f(x_2)$를 만족시키는 함수 $f$의 개수를 구하시오. [2점]<br>(2) $f(2)$가 짝수이고 집합 $X$의 임의의 두 원소 $x_1, x_2$에 대하여 $x_1 \\ne x_2$이면 $f(x_1) \\ne f(x_2)$를 만족시키는 함수 $f$의 개수를 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $35$, (2) $840$",
    "solution": "(1) $x_1 < x_2$일 때 $f(x_1) > f(x_2)$이므로 공역에서 서로 다른 $4$개의 원소를 뽑으면 큰 수부터 차례로 $f(1), f(2), f(3), f(4)$에 대응된다.\n이때 $f(1) \\le 7$이어야 하므로 $8$을 제외한 $\\{1, 2, 3, 4, 5, 6, 7\\}$의 $7$개 원소 중에서 $4$개를 뽑으면 된다.\n따라서 구하는 함수의 개수는 ${}_{7}\\mathrm{C}_{4} = {}_{7}\\mathrm{C}_{3} = \\dfrac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$이다.\n(2) $f(2)$가 짝수이므로 $f(2)$가 될 수 있는 수는 $2, 4, 6, 8$의 $4$가지이다.\n나머지 $f(1), f(3), f(4)$는 $f(2)$를 제외한 $7$개의 원소에서 서로 다르게 대응시키면 되므로 ${}_{7}\\mathrm{P}_{3} = 7 \\times 6 \\times 5 = 210$가지이다.\n따라서 구하는 함수의 개수는 $4 \\times 210 = 840$이다.",
    "questionPlan": {
      "reason": "단조감소 조건과 일대일조건에 제한 조건을 결합해 함수 개수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조합 ${}_7\\mathrm{C}_4$와 순열 $4 \\times {}_7\\mathrm{P}_3$ 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단조감소 함수에 최댓값 제한 $f(1) \\le 7$을, 일대일함수에 $f(2)$ 짝수 제한을 결합해 조합과 순열을 적용하는 문항이다.",
    "primaryMethod": "(1) $8$을 제외한 $7$개에서 $4$개를 고르는 조합으로, (2) $f(2)$의 짝수 $4$가지와 나머지 ${}_7\\mathrm{P}_3$의 곱으로 구한다.",
    "decisiveStep": "단조감소 조건과 $f(1)\\le 7$을 결합해 공역에서 $8$을 미리 제외하고 ${}_7\\mathrm{C}_4$를 적용하는 단계이다.",
    "crossConceptKeys": [
      "CC_ORDER_FIXED_COMBINATION"
    ],
    "conditionKeys": [
      "COND_MONOTONE_DECREASING",
      "COND_ONE_TO_ONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수의 치역과 함수의 개수",
    "tags": [
      "수학(하)",
      "합성함수",
      "치역",
      "경우의 수"
    ],
    "content": "[서술형 2] 집합 $X = \\{1, 2, 3, 4\\}$와 함수 $f: X \\to X$에 대하여 함수 $f$의 치역을 $A$, 합성함수 $f \\circ f$의 치역을 $B$라 할 때, 다음 조건을 만족시키는 함수 $f$의 개수를 구하는 과정을 서술하시오. [6점]<br>(가) $n(A) = n(B)$<br>(나) $f(1) = 2$이고 $f(2) \\ne 1$이다.",
    "choices": [],
    "answer": "$25$",
    "solution": "합성함수 $f \\circ f$의 치역 $B = f(A)$는 $A$의 부분집합이므로 조건 (가) $n(A) = n(B)$는 $f(A) = A$, 즉 $f$를 $A$로 제한한 함수가 $A$에서 $A$로의 일대일대응(치환)임을 뜻한다.\n조건 (나)에서 $f(1) = 2$이므로 $2 \\in A$이고 $f(2) \\ne 1$이다. $n(A)$의 값에 따라 경우를 나누자.\n(1) $n(A) = 1$일 때: $A = \\{2\\}$이어야 하므로 $f(1)=f(2)=f(3)=f(4)=2$ ($f(2)=2 \\ne 1$ 만족)인 $1$가지이다.\n(2) $n(A) = 2$일 때: $A = \\{2, k\\}$ ($k \\in \\{1, 3, 4\\}$)에서 $k = 1$이면 $f(1)=2$이므로 일대일대응을 위해 $f(2)=1$이 되어 모순이다. 따라서 $k \\in \\{3, 4\\}$ ($2$가지)이고, $A$ 위의 일대일대응이 $2$가지, 남은 원소 $1$개의 함숫값이 $2$가지이므로 $2 \\times 2 \\times 2 = 8$가지이다.\n(3) $n(A) = 3$일 때:\n  - $1 \\notin A$, 즉 $A = \\{2, 3, 4\\}$이면 $A$ 위의 일대일대응 $3! = 6$가지 모두 $f(2) \\ne 1$을 만족하므로 $6$가지이다.\n  - $1 \\in A$, 즉 $A = \\{1, 2, c\\}$ ($c \\in \\{3, 4\\}$, $2$가지)이면 $f(1) = 2$이고 $f(2) \\ne 1$이므로 일대일대응을 위해 $f(2) = c$, $f(c) = 1$로 유일하게 정해지며, $A$에 속하지 않는 남은 $1$개 원소의 함숫값이 $3$가지이므로 $2 \\times 1 \\times 3 = 6$가지이다.\n(4) $n(A) = 4$일 때: $A = X$이므로 $f$는 $X$의 일대일대응이다. $f(1)=2$이고 $f(2) \\in \\{3, 4\\}$ ($2$가지), 나머지 두 원소 $3, 4$의 대응이 $2! = 2$가지이므로 $2 \\times 2 = 4$가지이다.\n(1)~(4)에 의하여 구하는 함수 $f$의 개수는 $1 + 8 + 6 + 6 + 4 = 25$이다.",
    "questionPlan": {
      "reason": "합성함수 치역 크기 일치 조건과 함숫값 제약을 만족시키는 함수 개수를 분류해 세는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(A)=A$ 일대일대응 해석 후 $n(A)=1,2,3,4$ 경우 분류로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n(A)=n(B)$를 치역 $A$ 위의 일대일대응으로 해석하고 $n(A)=1,2,3,4$별로 $f(1)=2, f(2)\\ne 1$ 제약을 처리하는 고난도 문항이다.",
    "primaryMethod": "$n(A)=n(B)$가 $f|_A$의 일대일대응임을 이용해 $n(A)=1,2,3,4$로 나누어 센다.",
    "decisiveStep": "$n(A)=2, 3$에서 $1 \\in A$인 경우와 $1 \\notin A$인 경우에 $f(2) \\ne 1$ 조건이 다르게 작용함을 구분하는 단계이다.",
    "crossConceptKeys": [
      "CC_BIJECTION_ON_IMAGE"
    ],
    "conditionKeys": [
      "COND_CASE_SPLIT",
      "COND_FINITE_DOMAIN"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "곱셈 공식의 변형과 입체도형",
    "tags": [
      "수학(상)",
      "곱셈공식",
      "인수분해",
      "각뿔"
    ],
    "content": "[서술형 3] 그림과 같이 모든 모서리의 길이가 $a$인 정사각뿔 $O-ABCD$가 있다. 네 선분 $OA, OB, OC, OD$ 위의 네 점 $E, F, G, H$를 $\\overline{OE} = \\overline{OF} = \\overline{OG} = \\overline{OH} = b$가 되도록 잡는다. 두 정사각뿔 $O-ABCD$와 $O-EFGH$의 부피의 합이 $12\\sqrt{2}$이고 선분 $AF$의 길이가 $2\\sqrt{3}$일 때, $a^2 + b^2$의 값을 구하는 과정을 서술하시오. [5점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 210\" width=\"230\" height=\"200\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:12px;\"><br>  <!-- Base ABCD: A(35,175), B(145,185), C(205,140), D(95,130), O(120,25) --><br>  <!-- Mid/cut points at t=0.5: E(77.5,100), F(132.5,105), G(162.5,82.5), H(107.5,77.5) --><br>  <line x1=\"35\" y1=\"175\" x2=\"145\" y2=\"185\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"145\" y1=\"185\" x2=\"205\" y2=\"140\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"205\" y1=\"140\" x2=\"95\" y2=\"130\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><br>  <line x1=\"95\" y1=\"130\" x2=\"35\" y2=\"175\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><br>  <line x1=\"120\" y1=\"25\" x2=\"35\" y2=\"175\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"120\" y1=\"25\" x2=\"145\" y2=\"185\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"120\" y1=\"25\" x2=\"205\" y2=\"140\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"120\" y1=\"25\" x2=\"95\" y2=\"130\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><br>  <!-- EFGH --><br>  <line x1=\"77.5\" y1=\"100\" x2=\"132.5\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <line x1=\"132.5\" y1=\"105\" x2=\"162.5\" y2=\"82.5\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <line x1=\"162.5\" y1=\"82.5\" x2=\"107.5\" y2=\"77.5\" stroke=\"#111\" stroke-width=\"1.0\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"107.5\" y1=\"77.5\" x2=\"77.5\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.0\" stroke-dasharray=\"3,3\"/><br>  <!-- AF --><br>  <line x1=\"35\" y1=\"175\" x2=\"132.5\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <text x=\"120\" y=\"18\" text-anchor=\"middle\" font-style=\"italic\">O</text><br>  <text x=\"23\" y=\"182\" font-style=\"italic\">A</text><text x=\"148\" y=\"196\" font-style=\"italic\">B</text><br>  <text x=\"210\" y=\"144\" font-style=\"italic\">C</text><text x=\"83\" y=\"128\" font-style=\"italic\">D</text><br>  <text x=\"64\" y=\"102\" font-style=\"italic\">E</text><text x=\"137\" y=\"116\" font-style=\"italic\">F</text><br>  <text x=\"168\" y=\"83\" font-style=\"italic\">G</text><text x=\"95\" y=\"75\" font-style=\"italic\">H</text><br></svg>",
    "choices": [],
    "answer": "$20$",
    "solution": "모든 모서리의 길이가 $a$인 정사각뿔 $O-ABCD$의 밑넓이는 $a^2$이고, 꼭짓점 $O$에서 밑면에 내린 수선의 발을 $M$이라 하면 $\\overline{AM} = \\dfrac{\\sqrt{2}}{2}a$이므로 높이는 $\\sqrt{a^2 - \\left(\\dfrac{\\sqrt{2}}{2}a\\right)^2} = \\dfrac{\\sqrt{2}}{2}a$이다.\n따라서 정사각뿔 $O-ABCD$의 부피는 $\\dfrac{1}{3} \\cdot a^2 \\cdot \\dfrac{\\sqrt{2}}{2}a = \\dfrac{\\sqrt{2}}{6}a^3$이고, 같은 방식으로 정사각뿔 $O-EFGH$의 부피는 $\\dfrac{\\sqrt{2}}{6}b^3$이다.\n두 부피의 합이 $12\\sqrt{2}$이므로\n$\\dfrac{\\sqrt{2}}{6}(a^3 + b^3) = 12\\sqrt{2} \\implies a^3 + b^3 = 72$\n한편 옆면 $OAB$는 한 변의 길이가 $a$인 정삼각형이므로 $\\angle AOF = 60^\\circ$이다. 점 $F$에서 선분 $OA$에 내린 수선의 발을 $K$라 하면 $\\overline{OK} = \\dfrac{b}{2}$, $\\overline{FK} = \\dfrac{\\sqrt{3}}{2}b$, $\\overline{AK} = a - \\dfrac{b}{2}$이므로 직각삼각형 $AFK$에서\n$\\overline{AF}^2 = \\left(a - \\dfrac{b}{2}\\right)^2 + \\left(\\dfrac{\\sqrt{3}}{2}b\\right)^2 = a^2 - ab + b^2$\n$\\overline{AF} = 2\\sqrt{3}$이므로 $a^2 - ab + b^2 = 12$이다.\n인수분해 공식 $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$에 대입하면\n$72 = (a + b) \\cdot 12 \\implies a + b = 6$\n이제 $(a + b)^2 - 3ab = a^2 - ab + b^2$에서 $36 - 3ab = 12 \\implies ab = 8$이다.\n따라서 $a^2 + b^2 = (a + b)^2 - 2ab = 36 - 16 = 20$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "정사각뿔 O-ABCD와 내부 정사각뿔 O-EFGH, 선분 AF를 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "정사각뿔 부피 공식과 60도 직각삼각형 피타고라스 정리로 식을 세운 뒤 곱셈 공식 변형으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각뿔 부피 합과 정삼각형 옆면의 수선으로 $a^3+b^3$과 $a^2-ab+b^2$을 얻어 $a^2+b^2$까지 구하는 문항이다.",
    "primaryMethod": "부피 합에서 $a^3+b^3=72$를, 옆면 $OAB$ 수선에서 $a^2-ab+b^2=12$를 구해 곱셈 공식으로 $a^2+b^2$을 계산한다.",
    "decisiveStep": "$a+b=6$을 구한 데 그치지 않고 $ab=8$을 연립해 $a^2+b^2=(a+b)^2-2ab$로 연결하는 단계이다.",
    "crossConceptKeys": [
      "CC_PYRAMID_VOLUME_PYTHAGORAS"
    ],
    "conditionKeys": [
      "COND_POSITIVE_LENGTH"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-020",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수와 망원급수",
    "tags": [
      "수학(하)",
      "무리함수",
      "유리화",
      "합"
    ],
    "content": "[서술형 4] 그림과 같이 좌표평면 위의 두 곡선 $y = \\sqrt{x}$와 $y = \\sqrt{x + 2}$가 $y$축에 평행한 직선 $x = k$ ($k = 2, 4, 6, \\dots, 46$)와 만나는 점을 각각 $P_k, Q_k$라 하자. $\\overline{P_2Q_2} + \\overline{P_4Q_4} + \\overline{P_6Q_6} + \\cdots + \\overline{P_{46}Q_{46}} = a\\sqrt{2} + b\\sqrt{3}$일 때, 유리수 $a, b$에 대하여 $a + b$의 값을 구하는 과정을 서술하시오. [5점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 185\" width=\"270\" height=\"180\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:12px;\"><br>  <defs><marker id=\"arr22\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L10,5 L0,9 z\" fill=\"#111\"/></marker></defs><br>  <line x1=\"15\" y1=\"155\" x2=\"265\" y2=\"155\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr22)\"/><br>  <line x1=\"65\" y1=\"172\" x2=\"65\" y2=\"15\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr22)\"/><br>  <text x=\"267\" y=\"160\" font-style=\"italic\">x</text><text x=\"60\" y=\"13\" font-style=\"italic\">y</text><text x=\"53\" y=\"168\" font-style=\"italic\">O</text><br>  <!-- scale: x_px = 65 + 14*x, y_px = 155 - 22*sqrt(...) --><br>  <path d=\"M65,155 Q110,115 245,86\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><br>  <path d=\"M23,155 Q75,95 245,74\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><br>  <text x=\"200\" y=\"108\" font-style=\"italic\">y=&#x221A;x</text><br>  <text x=\"170\" y=\"64\" font-style=\"italic\">y=&#x221A;(x+2)</text><br>  <line x1=\"95\" y1=\"155\" x2=\"95\" y2=\"108\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"150\" y1=\"155\" x2=\"150\" y2=\"90\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><br>  <circle cx=\"95\" cy=\"123\" r=\"2.5\" fill=\"#111\"/><circle cx=\"95\" cy=\"108\" r=\"2.5\" fill=\"#111\"/><br>  <circle cx=\"150\" cy=\"101\" r=\"2.5\" fill=\"#111\"/><circle cx=\"150\" cy=\"90\" r=\"2.5\" fill=\"#111\"/><br>  <text x=\"98\" y=\"135\" font-style=\"italic\">P&#x2082;</text><text x=\"98\" y=\"103\" font-style=\"italic\">Q&#x2082;</text><br>  <text x=\"153\" y=\"113\" font-style=\"italic\">P&#x2084;</text><text x=\"153\" y=\"86\" font-style=\"italic\">Q&#x2084;</text><br>  <text x=\"180\" y=\"128\" font-size=\"14\">&#x22EF;</text><br></svg>",
    "choices": [],
    "answer": "$3$",
    "solution": "직선 $x = k$가 두 곡선 $y = \\sqrt{x}$, $y = \\sqrt{x + 2}$와 만나는 점은 $P_k(k, \\sqrt{k})$, $Q_k(k, \\sqrt{k + 2})$이다.\n$\\sqrt{k + 2} > \\sqrt{k}$이므로 선분 $P_kQ_k$의 길이는\n$\\overline{P_kQ_k} = \\sqrt{k + 2} - \\sqrt{k}$\n$k = 2, 4, 6, \\dots, 46$을 차례로 대입하여 더하면\n$\\overline{P_2Q_2} + \\overline{P_4Q_4} + \\cdots + \\overline{P_{46}Q_{46}}$\n$= (\\sqrt{4} - \\sqrt{2}) + (\\sqrt{6} - \\sqrt{4}) + (\\sqrt{8} - \\sqrt{6}) + \\cdots + (\\sqrt{48} - \\sqrt{46})$\n$= \\sqrt{48} - \\sqrt{2} = 4\\sqrt{3} - \\sqrt{2}$\n따라서 $a = -1$, $b = 4$이므로 $a + b = -1 + 4 = 3$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "두 무리함수 y=sqrt(x), y=sqrt(x+2) 그래프와 x=k 교점 선분 P_kQ_k를 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "선분 길이를 무리수 차로 표현하고 망원합으로 소거해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "간격 $2$인 공차수열 $k = 2, 4, 6, \\dots, 46$에서 두 무리함수 차의 망원 소거를 수행해 $4\\sqrt{3} - \\sqrt{2}$를 구하는 문항이다.",
    "primaryMethod": "선분 길이 $\\overline{P_kQ_k} = \\sqrt{k+2} - \\sqrt{k}$를 $k = 2, 4, \\dots, 46$에 대해 망원 소거한다.",
    "decisiveStep": "짝수 항 $k = 2m$만 더하므로 인접한 $k$와 $k+2$가 정확히 쌍을 이루어 소거됨을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_TELESCOPING_CANCEL"
    ],
    "conditionKeys": [
      "COND_RATIONAL_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-115",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
  }
];
