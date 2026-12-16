window.examTitle = "22_매산고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2022 매산고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_매산고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/22_매산고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
  "totalScore": 100,
  "ans_seq": [
    3,
    5,
    1,
    2,
    5,
    2,
    1,
    3,
    5,
    1,
    4,
    3,
    4,
    4,
    2
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.6,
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
    "category": "순열의 성질",
    "tags": [
      "수학(하)",
      "순열",
      "방정식"
    ],
    "content": "자연수 $n$에 대하여 등식 ${}_{n+1}\\mathrm{P}_{2} + {}_{n}\\mathrm{P}_{1} = 48$을 만족시키는 $n$의 값은? [3.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "${}_{n+1}\\mathrm{P}_{2} = (n+1)n$이고 ${}_{n}\\mathrm{P}_{1} = n$이므로 주어진 등식은\n$(n+1)n + n = 48$\n즉, $n(n+2) = 48$이다.\n$n^2 + 2n - 48 = 0$에서 $(n+8)(n-6) = 0$이고 $n$은 자연수이므로 $n = 6$이다.",
    "questionPlan": {
      "reason": "순열 기호의 정의를 이차방정식으로 풀어 자연수 $n$을 구하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(n+1)n + n = n(n+2) = 48$을 인수분해하여 $n=6$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 순열 기호 ${}_{n+1}\\mathrm{P}_2$와 ${}_n\\mathrm{P}_1$의 합을 인수분해로 풀어 자연수 $n$을 구하도록 구성하였다.",
    "primaryMethod": "순열 ${}_n\\mathrm{P}_r$의 정의를 대입하여 $n$에 대한 이차방정식을 푼다.",
    "decisiveStep": "$(n+1)n + n = n(n+2) = 48$을 정리하여 $(n+8)(n-6)=0$을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_N"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-124",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수의 그래프와 식 구하기",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선",
      "함숫값"
    ],
    "content": "함수 $f(x)=\\dfrac{ax+b}{x-c}$의 그래프가 그림과 같을 때, $f(5)$의 값은? (단, $a, b, c$는 상수이다.) [3.7점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 220\" width=\"260\" height=\"220\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"20\" y1=\"100\" x2=\"250\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.3\"/><line x1=\"100\" y1=\"15\" x2=\"100\" y2=\"210\" stroke=\"#222\" stroke-width=\"1.3\"/><text x=\"245\" y=\"94\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"106\" y=\"22\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"88\" y=\"114\" font-size=\"11\" fill=\"#222\">O</text><line x1=\"154\" y1=\"18\" x2=\"154\" y2=\"208\" stroke=\"#6b7280\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"25\" y1=\"132\" x2=\"245\" y2=\"132\" stroke=\"#6b7280\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"158\" y=\"95\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">3</text><text x=\"82\" y=\"136\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">-2</text><circle cx=\"118\" cy=\"100\" r=\"3\" fill=\"#1a5fb4\"/><text x=\"118\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1a5fb4\">1</text><polyline points=\"49.6,121.0 51.7,120.7 53.8,120.5 55.9,120.3 57.9,120.0 60.0,119.7 62.1,119.5 64.2,119.2 66.3,118.9 68.4,118.5 70.5,118.2 72.5,117.9 74.6,117.5 76.7,117.1 78.8,116.7 80.9,116.2 83.0,115.8 85.1,115.3 87.2,114.8 89.2,114.2 91.3,113.6 93.4,113.0 95.5,112.3 97.6,111.6 99.7,110.8 101.8,109.9 103.8,109.0 105.9,108.0 108.0,106.9 110.1,105.8 112.2,104.4 114.3,103.0 116.4,101.4 118.5,99.6 120.5,97.6 122.6,95.3 124.7,92.7 126.8,89.7 128.9,86.1 131.0,82.0 133.1,77.0 135.1,70.9 137.2,63.3 139.3,53.6 141.4,40.6\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"2\"/><polyline points=\"170.0,204.2 171.6,197.3 173.3,191.7 175.0,186.9 176.7,182.8 178.3,179.3 180.0,176.3 181.7,173.6 183.4,171.2 185.1,169.1 186.7,167.2 188.4,165.5 190.1,163.9 191.8,162.5 193.4,161.2 195.1,160.0 196.8,158.9 198.5,157.9 200.1,157.0 201.8,156.1 203.5,155.3 205.2,154.5 206.9,153.8 208.5,153.1 210.2,152.5 211.9,151.9 213.6,151.3 215.2,150.8 216.9,150.3 218.6,149.8 220.3,149.4 221.9,149.0 223.6,148.5 225.3,148.2 227.0,147.8 228.7,147.4 230.3,147.1 232.0,146.8 233.7,146.5 235.4,146.2 237.0,145.9 238.7,145.6 240.4,145.3\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"2\"/></svg>",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "그래프의 두 점근선이 $x = 3$, $y = -2$이므로 $c = 3$, $a = -2$이다.\n따라서 $f(x) = \\dfrac{-2x + b}{x - 3}$이고, 그래프가 점 $(1, 0)$을 지나므로\n$f(1) = \\dfrac{-2 + b}{-2} = 0$에서 $b = 2$이다.\n그러므로 $f(x) = \\dfrac{-2x + 2}{x - 3}$이고, $f(5) = \\dfrac{-10 + 2}{5 - 3} = \\dfrac{-8}{2} = -4$이다.",
    "questionPlan": {
      "reason": "유리함수 그래프에서 점근선과 $x$절편을 읽어 미정계수를 구한 뒤 $f(5)$를 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점근선 $x=3, y=-2$와 $(1,0)$으로 $a=-2, b=2, c=3$을 정하고 $f(5)=-4$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선과 $x$절편을 이용해 함수식을 결정한 뒤 함숫값 $f(5)$를 구하는 한 단계를 추가하였다.",
    "primaryMethod": "그래프의 두 점근선에서 $a, c$를 먼저 정하고 지나는 점 $(1, 0)$을 대입해 $b$를 구한다.",
    "decisiveStep": "점근선 $x=3, y=-2$에서 $c=3, a=-2$를 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수의 정의역과 치역",
    "tags": [
      "수학(하)",
      "무리함수",
      "정의역",
      "치역"
    ],
    "content": "무리함수 $f(x)=\\sqrt{a-2x}+b$의 정의역이 $\\{x \\mid x \\le 4\\}$, 치역이 $\\{y \\mid y \\ge -1\\}$일 때, $f(2)$의 값은? (단, $a, b$는 상수이다.) [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "근호 안의 식이 $0$ 이상이어야 하므로 $a - 2x \\ge 0$, 즉 $x \\le \\dfrac{a}{2}$이다.\n정의역이 $\\{x \\mid x \\le 4\\}$이므로 $\\dfrac{a}{2} = 4$에서 $a = 8$이다.\n또한 $\\sqrt{8-2x} \\ge 0$이므로 치역은 $\\{y \\mid y \\ge b\\}$이고, 치역이 $\\{y \\mid y \\ge -1\\}$이므로 $b = -1$이다.\n따라서 $f(x) = \\sqrt{8-2x} - 1$이므로 $f(2) = \\sqrt{8-4} - 1 = 2 - 1 = 1$이다.",
    "questionPlan": {
      "reason": "무리함수의 정의역과 치역 조건으로 $a, b$를 구한 뒤 $f(2)$를 계산하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a/2=4 \\implies a=8$, $b=-1$을 구하고 $f(2)=\\sqrt{4}-1=1$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 부호 조건과 치역에서 $a, b$를 구한 뒤 함숫값 $f(2)$까지 구하게 하였다.",
    "primaryMethod": "근호 안 $a-2x \\ge 0$에서 정의역의 경계값 $a/2$를, $\\sqrt{\\cdot} \\ge 0$에서 치역의 최솟값 $b$를 구한다.",
    "decisiveStep": "정의역 $x \\le 4$와 치역 $y \\ge -1$을 시작점 $(a/2, b)$와 연결하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_RANGE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-117",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수와 역함수",
    "tags": [
      "수학(하)",
      "합성함수",
      "역함수",
      "함숫값"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 두 함수 $f: X \\to X$, $g: X \\to X$가 그림과 같을 때, $(g \\circ f^{-1})(3) + (f \\circ g)(4)$의 값은? [3.9점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 190\" width=\"360\" height=\"190\" style=\"display:block;margin:10px auto;background:#fff;\"><defs><marker id=\"arrQ4\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><polygon points=\"0 0, 7 3.5, 0 7\" fill=\"#1a5fb4\"/></marker></defs><text x=\"90\" y=\"20\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#222\">f : X → X</text><ellipse cx=\"42\" cy=\"103\" rx=\"22\" ry=\"68\" fill=\"#f8fafc\" stroke=\"#222\" stroke-width=\"1.4\"/><ellipse cx=\"138\" cy=\"103\" rx=\"22\" ry=\"68\" fill=\"#f8fafc\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"42\" y=\"183\" text-anchor=\"middle\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">X</text><text x=\"138\" y=\"183\" text-anchor=\"middle\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">X</text><text x=\"270\" y=\"20\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#222\">g : X → X</text><ellipse cx=\"222\" cy=\"103\" rx=\"22\" ry=\"68\" fill=\"#f8fafc\" stroke=\"#222\" stroke-width=\"1.4\"/><ellipse cx=\"318\" cy=\"103\" rx=\"22\" ry=\"68\" fill=\"#f8fafc\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"222\" y=\"183\" text-anchor=\"middle\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">X</text><text x=\"318\" y=\"183\" text-anchor=\"middle\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">X</text><text x=\"36\" y=\"56\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">1</text><text x=\"144\" y=\"56\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">1</text><line x1=\"48\" y1=\"52\" x2=\"130\" y2=\"120\" stroke=\"#1a5fb4\" stroke-width=\"1.4\" marker-end=\"url(#arrQ4)\"/><text x=\"216\" y=\"56\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">1</text><text x=\"324\" y=\"56\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">1</text><line x1=\"228\" y1=\"52\" x2=\"310\" y2=\"86\" stroke=\"#1a5fb4\" stroke-width=\"1.4\" marker-end=\"url(#arrQ4)\"/><text x=\"36\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">2</text><text x=\"144\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">2</text><line x1=\"48\" y1=\"86\" x2=\"130\" y2=\"52\" stroke=\"#1a5fb4\" stroke-width=\"1.4\" marker-end=\"url(#arrQ4)\"/><text x=\"216\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">2</text><text x=\"324\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">2</text><line x1=\"228\" y1=\"86\" x2=\"310\" y2=\"154\" stroke=\"#1a5fb4\" stroke-width=\"1.4\" marker-end=\"url(#arrQ4)\"/><text x=\"36\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">3</text><text x=\"144\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">3</text><line x1=\"48\" y1=\"120\" x2=\"130\" y2=\"154\" stroke=\"#1a5fb4\" stroke-width=\"1.4\" marker-end=\"url(#arrQ4)\"/><text x=\"216\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">3</text><text x=\"324\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">3</text><line x1=\"228\" y1=\"120\" x2=\"310\" y2=\"86\" stroke=\"#1a5fb4\" stroke-width=\"1.4\" marker-end=\"url(#arrQ4)\"/><text x=\"36\" y=\"158\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">4</text><text x=\"144\" y=\"158\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">4</text><line x1=\"48\" y1=\"154\" x2=\"130\" y2=\"86\" stroke=\"#1a5fb4\" stroke-width=\"1.4\" marker-end=\"url(#arrQ4)\"/><text x=\"216\" y=\"158\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">4</text><text x=\"324\" y=\"158\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">4</text><line x1=\"228\" y1=\"154\" x2=\"310\" y2=\"52\" stroke=\"#1a5fb4\" stroke-width=\"1.4\" marker-end=\"url(#arrQ4)\"/></svg>",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "그림에서 $f(1) = 3$이므로 $f^{-1}(3) = 1$이다.\n따라서 $(g \\circ f^{-1})(3) = g(f^{-1}(3)) = g(1) = 2$이다.\n또한 $g(4) = 1$이므로 $(f \\circ g)(4) = f(g(4)) = f(1) = 3$이다.\n그러므로 $(g \\circ f^{-1})(3) + (f \\circ g)(4) = 2 + 3 = 5$이다.",
    "questionPlan": {
      "reason": "화살표 대응 그림에서 역함수와 합성함수의 함숫값을 차례로 구해 더하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f^{-1}(3)=1 \\implies g(1)=2$, $g(4)=1 \\implies f(1)=3$을 계산해 합 $5$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "화살표 대응도에서 일대일대응 $f$의 역함수 값과 일반 함수 $g$의 합성값을 함께 묻는다.",
    "primaryMethod": "대응 그림에서 $f^{-1}(3)$과 $g(4)$를 먼저 읽은 뒤 바깥 함수에 대입한다.",
    "decisiveStep": "$f(1)=3$으로부터 $f^{-1}(3)=1$을 찾아 $g(1)=2$로 연결하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ARROW_DIAGRAM"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "category": "약수의 개수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "소인수분해"
    ],
    "content": "자연수 $540$의 양의 약수 중 $6$의 배수의 개수를 $p$, 홀수의 개수를 $q$라 할 때, $p + q$의 값은? [3.9점]",
    "choices": [
      "$16$",
      "$17$",
      "$18$",
      "$19$",
      "$20$"
    ],
    "answer": "⑤",
    "solution": "$540 = 2^2 \\times 3^3 \\times 5^1$이다.\n(1) $6$의 배수인 약수는 $2$와 $3$을 각각 적어도 하나씩 인수로 가져야 하므로 $2^a \\times 3^b \\times 5^c$에서 $a \\in \\{1, 2\\}$, $b \\in \\{1, 2, 3\\}$, $c \\in \\{0, 1\\}$이다.\n따라서 $p = 2 \\times 3 \\times 2 = 12$이다.\n(2) 홀수인 약수는 $2$를 인수로 갖지 않아야 하므로 $a = 0$, $b \\in \\{0, 1, 2, 3\\}$, $c \\in \\{0, 1\\}$이다.\n따라서 $q = 4 \\times 2 = 8$이다.\n그러므로 $p + q = 12 + 8 = 20$이다.",
    "questionPlan": {
      "reason": "$540$의 소인수분해에서 지수 범위 제한으로 $6$의 배수 약수 개수와 홀수 약수 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$540=2^2\\cdot 3^3\\cdot 5$에서 $p=2\\cdot 3\\cdot 2=12$, $q=4\\cdot 2=8$을 구해 합 $20$을 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소인수분해 후 $6$의 배수 조건과 홀수 조건을 각각 지수 선택으로 처리해 합을 구하게 하였다.",
    "primaryMethod": "$540$을 소인수분해한 뒤 조건에 맞는 소인수의 지수 선택 개수를 곱한다.",
    "decisiveStep": "$6$의 배수는 $2$와 $3$의 지수가 $1$ 이상, 홀수는 $2$의 지수가 $0$임을 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MULTIPLE_ODD"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.1,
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
    "category": "지불 방법과 지불 금액",
    "tags": [
      "수학(하)",
      "경우의 수",
      "여사건"
    ],
    "content": "$1000$원짜리 지폐 $2$장, $500$원짜리 동전 $3$개, $100$원짜리 동전 $4$개의 일부 또는 전부를 사용하여 지불할 수 있는 방법의 수를 $a$, 지불할 수 있는 금액의 수를 $b$라 할 때, $a - b$의 값은? (단, $0$원을 지불하는 경우는 제외한다.) [4.1점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "②",
    "solution": "(1) 지불할 수 있는 방법의 수는 $0$원을 제외하면\n$a = (2+1)(3+1)(4+1) - 1 = 3 \\times 4 \\times 5 - 1 = 59$이다.\n(2) $500$원짜리 동전 $2$개로 $1000$원을 만들 수 있으므로 $1000$원짜리 $2$장을 $500$원짜리 $4$개로 바꾸어 생각하면, $500$원짜리 동전 $3 + 4 = 7$개와 $100$원짜리 동전 $4$개로 지불할 수 있는 금액의 수와 같다.\n$100$원짜리 동전 $4$개로는 $500$원을 만들 수 없으므로 금액이 겹치지 않는다.\n따라서 $b = (7+1)(4+1) - 1 = 8 \\times 5 - 1 = 39$이다.\n그러므로 $a - b = 59 - 39 = 20$이다.",
    "questionPlan": {
      "reason": "동전과 지폐의 지불 방법 수 $a$와 중복 금액을 환산한 지불 금액 수 $b$의 차를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a=3\\cdot 4\\cdot 5-1=59$, $1000$원 $2$장을 $500$원 $4$개로 환산해 $b=8\\cdot 5-1=39$, $a-b=20$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 단위 지폐를 작은 단위 동전으로 환산할 때 $100$원 동전은 $500$원을 만들지 못함을 확인하게 하였다.",
    "primaryMethod": "지불 방법의 수에서 $0$원을 빼고, 지불 금액의 수는 상위 화폐를 하위 화폐로 환산해 계산한다.",
    "decisiveStep": "$1000$원짜리 $2$장을 $500$원짜리 $4$개로 환산해 총 $500$원짜리 $7$개로 보는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXCLUDE_ZERO"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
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
    "points": 4.2,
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
      "부등식"
    ],
    "content": "무리함수 $y=3-\\sqrt{x+4}$의 그래프와 직선 $y=2x+k$가 제$2$사분면에서 만나도록 하는 정수 $k$의 개수는? [4.2점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "①",
    "solution": "무리함수 $y = 3 - \\sqrt{x+4}$의 그래프는 시작점이 $(-4, 3)$이고 오른쪽 아래로 감소하는 곡선이다.\n$x = 0$일 때 $y = 3 - \\sqrt{4} = 1$이므로 그래프는 제$2$사분면 위에서 점 $(-4, 3)$과 점 $(0, 1)$ 사이($-4 \\le x < 0$, $y > 0$)를 지난다.\n직선 $y = 2x + k$는 기울기가 $2$로 양수이므로, 이 곡선과 제$2$사분면에서 만나려면 두 경계점을 지날 때의 $k$ 값 사이에 있어야 한다.\n(i) 점 $(0, 1)$을 지날 때: $1 = 0 + k \\implies k = 1$. 제$2$사분면은 $x < 0$이므로 $k > 1$이어야 한다.\n(ii) 점 $(-4, 3)$을 지날 때: $3 = -8 + k \\implies k = 11$. 점 $(-4, 3)$은 제$2$사분면 위의 점이므로 $k \\le 11$일 때 제$2$사분면에서 만난다.\n따라서 $1 < k \\le 11$이고, 정수 $k$는 $2, 3, \\dots, 11$의 $10$개이다.",
    "questionPlan": {
      "reason": "감소하는 무리함수 그래프와 기울기 $2$인 직선이 제$2$사분면에서 만날 조건을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "경계점 $(0,1)$과 시작점 $(-4,3)$을 대입해 $1 < k \\le 11$을 얻고 정수 개수 $10$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수가 제$2$사분면을 지나는 구간의 양 끝점 $(0, 1)$과 $(-4, 3)$에서 등호 포함 여부를 구분하게 하였다.",
    "primaryMethod": "무리함수의 시작점과 $y$절편을 구한 뒤 직선이 제$2$사분면 구간을 지나는 $k$의 범위를 구한다.",
    "decisiveStep": "점 $(0, 1)$은 축 위이므로 제외($k > 1$)하고 시작점 $(-4, 3)$은 제$2$사분면 위이므로 포함($k \\le 11$)하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_QUADRANT_2"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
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
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수 그래프와 도형의 넓이",
    "tags": [
      "수학(하)",
      "유리함수",
      "방정식"
    ],
    "content": "유리함수 $y=\\dfrac{4}{x}$의 그래프 위의 제$1$사분면 위의 점 $A$를 지나고 $x$축, $y$축에 각각 평행한 직선이 유리함수 $y=\\dfrac{k}{x}$ ($k > 4$)의 그래프와 만나는 점을 각각 $B, C$라 하자. 원점 $O$에 대하여 삼각형 $OBC$의 넓이가 $\\dfrac{21}{2}$일 때, 상수 $k$의 값은? [4.4점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "③",
    "solution": "점 $A$의 좌표를 $\\left(a, \\dfrac{4}{a}\\right)$ ($a > 0$)라 하자.\n점 $A$를 지나고 $x$축에 평행한 직선 $y = \\dfrac{4}{a}$가 $y = \\dfrac{k}{x}$와 만나는 점 $B$의 $x$좌표는 $\\dfrac{k}{x} = \\dfrac{4}{a} \\implies x = \\dfrac{ka}{4}$이므로 $B\\left(\\dfrac{ka}{4}, \\dfrac{4}{a}\\right)$이다.\n점 $A$를 지나고 $y$축에 평행한 직선 $x = a$가 $y = \\dfrac{k}{x}$와 만나는 점 $C$는 $C\\left(a, \\dfrac{k}{a}\\right)$이다.\n좌표평면 위의 직사각형 $\\left(0 \\le x \\le \\dfrac{ka}{4},\\ 0 \\le y \\le \\dfrac{k}{a}\\right)$에서 세 직각삼각형을 빼면\n$\\text{사각형 } \\left(0 \\le x \\le \\dfrac{ka}{4},\\ 0 \\le y \\le \\dfrac{k}{a}\\right)$의 넓이는 $\\dfrac{k^2}{4}$이고,\n세 직각삼각형의 넓이는 각각 $\\dfrac{1}{2}\\cdot\\dfrac{ka}{4}\\cdot\\dfrac{4}{a} = \\dfrac{k}{2}$, $\\dfrac{1}{2}\\cdot a\\cdot\\dfrac{k}{a} = \\dfrac{k}{2}$, $\\dfrac{1}{2}\\left(\\dfrac{ka}{4}-a\\right)\\left(\\dfrac{k}{a}-\\dfrac{4}{a}\\right) = \\dfrac{(k-4)^2}{8}$이다.\n따라서 $\\triangle OBC = \\dfrac{k^2}{4} - k - \\dfrac{k^2-8k+16}{8} = \\dfrac{k^2-16}{8}$이다.\n$\\dfrac{k^2-16}{8} = \\dfrac{21}{2} = \\dfrac{84}{8}$에서 $k^2 = 100$이고 $k > 4$이므로 $k = 10$이다.",
    "questionPlan": {
      "reason": "두 유리함수 $y=4/x$와 $y=k/x$ 사이의 축 평행선으로 생기는 $\\triangle OBC$의 넓이 식에서 $k$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$A(a, 4/a)$에서 $B(ka/4, 4/a), C(a, k/a)$를 구해 $\\triangle OBC = (k^2-16)/8 = 21/2$로부터 $k=10$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $A$의 좌표 $a$가 넓이 식에서 소거되어 $\\triangle OBC = \\frac{k^2-16}{8}$이 됨을 유도하게 하였다.",
    "primaryMethod": "점 $A(a, 4/a)$를 설정해 $B, C$ 좌표를 $a, k$로 나타낸 뒤 사각형에서 세 직각삼각형 넓이를 빼 $k$를 구한다.",
    "decisiveStep": "미지수 $a$가 소거되면서 $\\triangle OBC = \\dfrac{k^2-16}{8}$로 정리되는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TRI_AREA"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.5,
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
    "category": "토너먼트 대진표 작성",
    "tags": [
      "수학(하)",
      "조합",
      "분할"
    ],
    "content": "$7$개의 학급이 그림과 같은 토너먼트 방식으로 축구 시합을 할 때, 대진표를 작성하는 경우의 수는? [4.5점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 140\" width=\"320\" height=\"140\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"80\" y1=\"30\" x2=\"230\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.8\"/><line x1=\"155\" y1=\"16\" x2=\"155\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.8\"/><line x1=\"80\" y1=\"30\" x2=\"80\" y2=\"55\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"40\" y1=\"55\" x2=\"105\" y2=\"55\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"40\" y1=\"55\" x2=\"40\" y2=\"115\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"105\" y1=\"55\" x2=\"105\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"85\" y1=\"85\" x2=\"125\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"85\" y1=\"85\" x2=\"85\" y2=\"115\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"125\" y1=\"85\" x2=\"125\" y2=\"115\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"230\" y1=\"30\" x2=\"230\" y2=\"55\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"190\" y1=\"55\" x2=\"270\" y2=\"55\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"190\" y1=\"55\" x2=\"190\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"270\" y1=\"55\" x2=\"270\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"170\" y1=\"85\" x2=\"210\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"250\" y1=\"85\" x2=\"290\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"170\" y1=\"85\" x2=\"170\" y2=\"115\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"210\" y1=\"85\" x2=\"210\" y2=\"115\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"250\" y1=\"85\" x2=\"250\" y2=\"115\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"290\" y1=\"85\" x2=\"290\" y2=\"115\" stroke=\"#222\" stroke-width=\"1.6\"/><circle cx=\"40\" cy=\"118\" r=\"3\" fill=\"#1a5fb4\"/><circle cx=\"85\" cy=\"118\" r=\"3\" fill=\"#1a5fb4\"/><circle cx=\"125\" cy=\"118\" r=\"3\" fill=\"#1a5fb4\"/><circle cx=\"170\" cy=\"118\" r=\"3\" fill=\"#1a5fb4\"/><circle cx=\"210\" cy=\"118\" r=\"3\" fill=\"#1a5fb4\"/><circle cx=\"250\" cy=\"118\" r=\"3\" fill=\"#1a5fb4\"/><circle cx=\"290\" cy=\"118\" r=\"3\" fill=\"#1a5fb4\"/></svg>",
    "choices": [
      "$210$",
      "$245$",
      "$270$",
      "$294$",
      "$315$"
    ],
    "answer": "⑤",
    "solution": "먼저 전체 $7$개 학급을 왼쪽 $3$개 학급과 오른쪽 $4$개 학급으로 나누는 경우의 수는 ${}_{7}\\mathrm{C}_{3} = 35$이다.\n(1) 왼쪽 $3$개 학급 중 부전승으로 올라갈 $1$개 학급을 택하는 경우의 수는 ${}_{3}\\mathrm{C}_{1} = 3$이다.\n(2) 오른쪽 $4$개 학급을 $2$개씩 두 조로 나누는 경우의 수는 ${}_{4}\\mathrm{C}_{2} \\times {}_{2}\\mathrm{C}_{2} \\times \\dfrac{1}{2!} = 6 \\times 1 \\times \\dfrac{1}{2} = 3$이다.\n따라서 전체 대진표 작성의 경우의 수는 $35 \\times 3 \\times 3 = 315$이다.",
    "questionPlan": {
      "reason": "부전승이 포함된 $7$팀 토너먼트 대진표의 분할 경우의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_7\\mathrm{C}_3 \\times {}_3\\mathrm{C}_1 \\times ({}_4\\mathrm{C}_2\\cdot {}_2\\mathrm{C}_2/2!) = 35\\times 3\\times 3 = 315$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "왼쪽 $3$팀(부전승 $1$팀)과 오른쪽 $4$팀($2+2$ 동수 분할)의 대칭성을 정확히 구분하게 하였다.",
    "primaryMethod": "결승전 기준으로 $3$팀과 $4$팀으로 나눈 뒤, 각 구역의 구조에 맞게 부전승 선택 및 동수 분할을 적용한다.",
    "decisiveStep": "오른쪽 $4$팀을 $2$팀씩 나눌 때 순서 중복을 없애기 위해 $\\dfrac{1}{2!}$을 곱하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TOURNAMENT_7"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-132",
    "problemTypeKey": null,
    "templateKey": null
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "조합을 이용한 선택",
    "tags": [
      "수학(하)",
      "조합",
      "수형도"
    ],
    "content": "서로 다른 $6$켤레의 양말 $12$짝 중에서 $5$짝을 택할 때, $1$켤레만 짝이 맞도록 택하는 경우의 수는? [4.6점]",
    "choices": [
      "$480$",
      "$540$",
      "$600$",
      "$640$",
      "$720$"
    ],
    "answer": "①",
    "solution": "$6$켤레 중 짝이 맞는 $1$켤레를 고르는 경우의 수는 ${}_{6}\\mathrm{C}_{1} = 6$이다.\n나머지 $5$켤레에서 짝이 맞지 않게 $3$짝을 고르려면 먼저 서로 다른 $3$종류의 켤레를 택해야 하므로 그 경우의 수는 ${}_{5}\\mathrm{C}_{3} = 10$이다.\n선택된 $3$종류의 켤레마다 왼쪽 또는 오른쪽 중 $1$짝씩 고르는 경우의 수는 $2^3 = 8$이다.\n따라서 구하는 경우의 수는 $6 \\times 10 \\times 8 = 480$이다.",
    "questionPlan": {
      "reason": "양말 $6$켤레 중 $5$짝을 뽑아 정확히 $1$켤레만 짝이 맞도록 하는 조합 경우의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_6\\mathrm{C}_1 \\times {}_5\\mathrm{C}_3 \\times 2^3 = 6\\times 10\\times 8 = 480$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 켤레를 고른 뒤 남은 $3$짝이 모두 다른 켤레에서 나와야 하므로 ${}_5\\mathrm{C}_3 \\times 2^3$ 구조를 적용하게 하였다.",
    "primaryMethod": "짝이 맞는 $1$켤레를 고른 뒤, 남은 켤레 중 $3$종류를 택해 각각 $2$짝 중 $1$짝씩 선택한다.",
    "decisiveStep": "나머지 $3$짝을 ${}_5\\mathrm{C}_3 \\times 2^3$으로 뽑아야 짝이 추가로 맞지 않음을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ONE_MATCH_PAIR"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.7,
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
    "category": "일대일대응과 합성함수",
    "tags": [
      "수학(하)",
      "일대일대응",
      "합성함수",
      "치역"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5, 6\\}$에 대하여 일대일대응인 함수 $f: X \\to X$가 다음 조건을 만족시킨다.<br>(가) $1 \\le x \\le 2$인 모든 $x \\in X$에 대하여 $(f \\circ f)(x) = f(x) + x$이다.<br>(나) $f(6) = 2$<br>이때 $f(4)$의 값으로 가능한 모든 수의 곱은? [4.7점]",
    "choices": [
      "$12$",
      "$15$",
      "$20$",
      "$30$",
      "$36$"
    ],
    "answer": "④",
    "solution": "조건 (가)에서 $x=1, 2$일 때\n$f(f(1)) = f(1) + 1 \\le 6 \\implies f(1) \\le 5$,\n$f(f(2)) = f(2) + 2 \\le 6 \\implies f(2) \\le 4$이다.\n$f(6) = 2$이고 $f$는 일대일대응이므로 $f(1), f(2) \\ne 2$이고, 따라서 $f(2) \\in \\{1, 3, 4\\}$이다.\n(i) $f(2) = 1$이면 $f(1) = f(f(2)) = 1 + 2 = 3$, 그러면 $f(3) = f(f(1)) = 3 + 1 = 4$이다.\n이때 $f(1)=3, f(2)=1, f(3)=4, f(6)=2$이므로 남은 원소 $4, 5$의 치역은 $\\{5, 6\\}$이다. 따라서 $f(4) = 5$ 또는 $f(4) = 6$이 가능하다.\n(ii) $f(2) = 3$이면 $f(3) = f(f(2)) = 3 + 2 = 5$이다. 이때 $f(1) \\in \\{1, 4\\}$인데,\n$f(1) = 1$이면 $f(1) = f(f(1)) = 1 + 1 = 2$로 모순이고,\n$f(1) = 4$이면 $f(4) = f(f(1)) = 4 + 1 = 5 = f(3)$이므로 일대일대응에 모순이다.\n(iii) $f(2) = 4$이면 $f(4) = f(f(2)) = 4 + 2 = 6$이다. 이때 $f(1) \\in \\{1, 3, 5\\}$인데,\n$f(1) = 1$이면 모순, $f(1) = 3$이면 $f(3) = 4 = f(2)$로 모순, $f(1) = 5$이면 $f(5) = 6 = f(4)$로 모순이다.\n따라서 가능한 $f(4)$의 값은 $5$와 $6$뿐이므로 곱은 $5 \\times 6 = 30$이다.",
    "questionPlan": {
      "reason": "일대일대응과 $(f\\circ f)(x)=f(x)+x$ 조건으로 치역 상한과 모순을 걸러 $f(4)$ 후보를 결정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(2)\\le 4$와 $f(6)=2$로부터 $f(2)=1, 3, 4$를 경우 나누어 $f(2)=1$만 가능함을 보이고 $f(4)\\in\\{5,6\\}$의 곱 $30$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치역 상한 $6$과 일대일대응 조건으로 $f(2)=3, 4$를 모두 소거하고 $f(4)\\in\\{5, 6\\}$만 남도록 설계하였다.",
    "primaryMethod": "치역이 $X$임을 이용해 $f(1)\\le 5, f(2)\\le 4$를 얻고 $f(2)$의 가능한 값별로 일대일대응 여부를 판별한다.",
    "decisiveStep": "$f(2) = 3$ 또는 $f(2) = 4$일 때 $f(1)$의 선택이 모두 일대일대응에 모순됨을 보이는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.8,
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
    "category": "역함수의 대칭성과 도형의 넓이",
    "tags": [
      "수학(하)",
      "역함수",
      "대칭"
    ],
    "content": "역함수가 존재하는 함수 $y=f(x)$의 그래프 위의 점 $A(1, 4)$와 직선 $y=x$에 대하여 대칭인 점 $B$가 있다. 또, 함수 $y=f(x)$의 역함수 $y=f^{-1}(x)$의 그래프 위의 두 점 $C, D$가 그림과 같이 각각 점 $A$와 $x$좌표가 같고 점 $B$와 $y$좌표가 같다. $f(1) + f^{-1}(1) = -1$일 때, 삼각형 $ACD$의 넓이는? [4.8점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"15\" y1=\"120\" x2=\"225\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"120\" y1=\"15\" x2=\"120\" y2=\"225\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"220\" y=\"114\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"126\" y=\"22\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"108\" y=\"133\" font-size=\"11\" fill=\"#222\">O</text><line x1=\"30\" y1=\"210\" x2=\"210\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"199.5\" y=\"30\" font-size=\"10\" fill=\"#6b7280\">y=x</text><polygon points=\"135,60 135,195 45,105\" fill=\"#dbeafe\" fill-opacity=\"0.65\" stroke=\"#1a5fb4\" stroke-width=\"1.6\"/><line x1=\"135\" y1=\"60\" x2=\"180\" y2=\"105\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><circle cx=\"135\" cy=\"60\" r=\"3.5\" fill=\"#1a5fb4\"/><text x=\"141\" y=\"56\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">A(1, 4)</text><circle cx=\"180\" cy=\"105\" r=\"3.5\" fill=\"#1a5fb4\"/><text x=\"185\" y=\"117\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">B</text><circle cx=\"135\" cy=\"195\" r=\"3.5\" fill=\"#1a5fb4\"/><text x=\"141\" y=\"205\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">C</text><circle cx=\"45\" cy=\"105\" r=\"3.5\" fill=\"#1a5fb4\"/><text x=\"31\" y=\"99\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">D</text></svg>",
    "choices": [
      "$21$",
      "$24$",
      "$27$",
      "$30$",
      "$33$"
    ],
    "answer": "③",
    "solution": "점 $A(1, 4)$를 직선 $y = x$에 대하여 대칭이동한 점 $B$의 좌표는 $(4, 1)$이다.\n$f(1) = 4$이고 $f(1) + f^{-1}(1) = -1$이므로 $f^{-1}(1) = -5$이다.\n점 $C$는 $y = f^{-1}(x)$ 위의 점이고 $A(1, 4)$와 $x$좌표가 같으므로 $C(1, f^{-1}(1)) = (1, -5)$이다.\n점 $D$는 $y = f(x)$ 위의 점이고 $B(4, 1)$과 $y$좌표가 같으므로 $f(x_D) = 1$, 즉 $x_D = f^{-1}(1) = -5$이다. 따라서 $D(-5, 1)$이다.\n이때 $C(1, -5)$와 $D(-5, 1)$은 직선 $y=x$에 대하여 대칭이며, 선분 $AC$는 $x=1$ 위에 있어 길이가 $4 - (-5) = 9$이고, 점 $D(-5, 1)$에서 직선 $AC$($x=1$)까지의 거리는 $1 - (-5) = 6$이다.\n그러므로 $\\triangle ACD$의 넓이는 $\\dfrac{1}{2} \\times 9 \\times 6 = 27$이다.",
    "questionPlan": {
      "reason": "원함수와 역함수의 대칭 관계를 이용해 세 점 $A, C, D$의 좌표를 구하고 $\\triangle ACD$의 넓이를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f^{-1}(1)=-5$로부터 $C(1,-5)$와 대칭점 $D(-5,1)$을 구해 $\\triangle ACD = \\frac{1}{2}\\cdot 9\\cdot 6 = 27$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(1)+f^{-1}(1)=-1$ 조건으로 좌표의 부호를 음수로 확장해 선분 길이와 높이 계산에 주의를 기울이게 하였다.",
    "primaryMethod": "역함수의 그래프가 $y=x$ 대칭임을 이용해 $C, D$의 좌표를 구하고 밑변 $AC$와 높이로 넓이를 계산한다.",
    "decisiveStep": "$f^{-1}(1) = -5$를 구하여 $C(1, -5)$, $D(-5, 1)$의 좌표를 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INV_SYMMETRY"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.9,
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
    "category": "구간별 유리·무리함수의 역함수",
    "tags": [
      "수학(하)",
      "유리함수",
      "무리함수",
      "역함수",
      "치역"
    ],
    "content": "함수 $f(x)=\\begin{cases}\\dfrac{2x-11}{x-3} & (px+q < 0) \\\\ \\sqrt{px+q}+r & (px+q \\ge 0)\\end{cases}$이 다음 조건을 모두 만족시킬 때, $p+q+r$의 값은? (단, $p, q, r$은 정수이고 $p > 0$이다.)<br>(가) 함수 $f(x)$의 치역은 $\\{y \\mid y > 2\\}$이다.<br>(나) 함수 $f(x)$의 역함수가 존재한다.<br>(다) $f(6) = 9$, $f(11) = 10$ [4.9점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "유리함수 $y = \\dfrac{2x-11}{x-3} = \\dfrac{-5}{x-3} + 2$는 $x < 3$에서 $y > 2$인 증가함수이다.\n경계점 $x_0 = -\\dfrac{q}{p}$에 대하여 $px+q < 0$은 $x < x_0$이다.\n(1) 만약 $x_0 > 3$이면 $x < x_0$에 점근선 $x=3$이 포함되어 $x > 3$ 구간에서 $y < 2$인 값이 나오므로 치역 조건 (가)에 모순이다.\n(2) 만약 $x_0 < 3$이면 유리함수 구간의 치역은 $(2, f_1(x_0))$이고, 무리함수 $y = \\sqrt{px+q}+r$ ($x \\ge x_0$)는 $r$부터 증가하므로 치역이 $y \\ge r$이다.\n역함수가 존재하고 치역이 $\\{y \\mid y > 2\\}$이려면 두 구간이 끊어짐 없이 이어져야 하므로 $r = f_1(x_0) = \\dfrac{2x_0-11}{x_0-3}$이다.\n조건 (다)에서 $6, 11 > 3 > x_0$이므로 $6$과 $11$은 모두 무리함수 구간에 속한다.\n$u = \\sqrt{6p+q} = 9 - r$, $v = \\sqrt{11p+q} = 10 - r$라 두면 $p, q, r$이 정수이므로 $u, v$는 $v - u = 1$인 음이 아닌 정수이고, $v^2 - u^2 = (v-u)(v+u) = 2u + 1 = 5p$이다.\n한편 $r = 9 - u = 2 + \\dfrac{5}{3 - x_0} > 2$에서 $7 - u > 0$, 즉 $0 \\le u \\le 6$이다.\n$2u + 1 = 5p$를 만족하는 정수 $u \\in [0, 6]$은 $u = 2$뿐이므로 $p = 1$, $r = 9 - 2 = 7$이다.\n또한 $6p + q = u^2 = 4$에서 $q = 4 - 6 = -2$이다.\n따라서 $p + q + r = 1 + (-2) + 7 = 6$이다.",
    "questionPlan": {
      "reason": "유리함수와 무리함수를 경계 $x_0=-q/p$에서 이어 역함수가 존재하도록 $p, q, r$을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x_0 < 3$에서 연속 연결 $r = \\frac{2x_0-11}{x_0-3}$을 구한 뒤 함숫값 조건으로 $p, q, r$을 확정한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 $x=3$과 경계 $x_0$의 위치 관계를 따져 $x_0 < 3$과 경계 연결 조건을 도출하게 하였다.",
    "primaryMethod": "치역 조건과 역함수 존재 조건으로 경계 $x_0 < 3$과 두 구간의 경계값 일치를 유도한다.",
    "decisiveStep": "점근선 $x=3$보다 왼쪽에서 경계 $x_0$가 잡혀야 치역 $y > 2$와 일대일대응이 성립함을 보이는 단계이다.",
    "crossConceptKeys": [
      "CC_RAT_IRR_PIECEWISE"
    ],
    "conditionKeys": [
      "COND_INV_EXISTS"
    ],
    "integrationPattern": "MULTI_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-119",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "두 무리함수의 교점",
    "tags": [
      "수학(하)",
      "무리함수",
      "대칭",
      "부등식"
    ],
    "content": "두 무리함수 $y = -\\sqrt{kx+5k}+2$와 $y = \\sqrt{-kx+5k}-2$의 그래프가 서로 다른 두 점에서 만나도록 하는 양수 $k$의 최댓값은? [4.9점]",
    "choices": [
      "$\\dfrac{6}{5}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{8}{5}$",
      "$2$"
    ],
    "answer": "④",
    "solution": "두 함수를 각각 $f(x) = -\\sqrt{k(x+5)}+2$ ($x \\ge -5$), $g(x) = \\sqrt{-k(x-5)}-2$ ($x \\le 5$)라 하자.\n$f(x)$의 시작점은 $(-5, 2)$이고 오른쪽 아래로 감소하며, $g(x)$의 시작점은 $(5, -2)$이고 왼쪽 위로 증가한다.\n또한 $g(-x) = \\sqrt{k(x+5)}-2 = -f(x)$이므로 두 그래프는 원점 $(0, 0)$에 대하여 대칭이다.\n원점 대칭인 두 곡선 $y=f(x)$와 $y=g(x)$가 서로 다른 두 점에서 만나려면 원점 $(0, 0)$을 지나지 않으면서 $x \\in (0, 5]$와 $x \\in [-5, 0)$에서 각각 한 점씩 만나야 한다.\n(1) $x=0$에서 $f(0) = 2 - \\sqrt{5k}$, $g(0) = \\sqrt{5k} - 2$이다.\n$f(0) > 0$ ($k < \\dfrac{4}{5}$)이면 구간 $[-5, 5]$에서 항상 $f(x) > g(x)$이므로 만나지 않고, $f(0) = 0$ ($k = \\dfrac{4}{5}$)이면 원점 $(0, 0)$ 한 점에서만 만난다.\n따라서 $f(0) < 0 < g(0)$, 즉 $\\sqrt{5k} > 2$에서 $k > \\dfrac{4}{5}$이어야 한다.\n(2) $k > \\dfrac{4}{5}$일 때 $x \\in (0, 5]$에서 교점이 존재하려면 끝점 $x = 5$에서 $f(5) \\ge g(5) = -2$이어야 한다.\n즉 $f(5) = 2 - \\sqrt{10k} \\ge -2 \\iff \\sqrt{10k} \\le 4 \\iff 10k \\le 16 \\iff k \\le \\dfrac{8}{5}$이다.\n따라서 서로 다른 두 점에서 만날 조건은 $\\dfrac{4}{5} < k \\le \\dfrac{8}{5}$이므로 양수 $k$의 최댓값은 $\\dfrac{8}{5}$이다.",
    "questionPlan": {
      "reason": "원점 대칭인 두 무리함수가 서로 다른 두 점에서 만날 조건을 $x=0$과 양 끝점 $x=\\pm 5$에서의 대소 비교로 구하는 고난도 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원점 대칭성을 이용해 $f(0) < 0$ ($k > 4/5$)과 끝점 $f(5) \\ge -2$ ($k \\le 8/5$)로부터 최댓값 $8/5$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 무리함수의 원점 대칭성을 포착해 $x=0$ 교차 조건과 시작점 경계 조건을 동시에 판별하게 하였다.",
    "primaryMethod": "두 무리함수가 원점 대칭임을 확인하고 $x=0$에서의 부호 및 시작점 $x=5$에서의 함숫값 부등식을 세운다.",
    "decisiveStep": "서로 다른 두 점 교점을 위해 $f(0) < 0$과 $f(5) \\ge -2$가 동시에 필요함을 도출하는 단계이다.",
    "crossConceptKeys": [
      "CC_IRR_ORIGIN_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_TWO_INTERSECTIONS"
    ],
    "integrationPattern": "MULTI_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "영역 색칠하기",
    "tags": [
      "수학(하)",
      "경우의 수",
      "순열",
      "조합"
    ],
    "content": "그림과 같이 $6$개의 영역 $A, B, C, D, E, F$로 나누어진 도형을 서로 다른 $5$가지 색을 사용하여 칠하려고 한다. 같은 색을 여러 번 사용할 수 있지만 인접한 영역은 서로 다른 색으로 칠한다. $5$가지 색 중 $4$가지 색만을 사용하여 칠하는 방법의 수를 $\\alpha$, $5$가지 색을 모두 사용하여 칠하는 방법의 수를 $\\beta$라 할 때, $\\alpha + \\beta$의 값은? (단, 각 영역에는 한 가지 색만 칠한다.) [5.0점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 220\" width=\"260\" height=\"220\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"110\" cy=\"110\" r=\"80\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.8\"/><path d=\"M 110 30 A 80 80 0 0 1 110 190 L 220 190 Q 245 110 220 30 Z\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.8\"/><circle cx=\"110\" cy=\"110\" r=\"80\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.8\"/><line x1=\"142\" y1=\"110\" x2=\"190\" y2=\"110\" stroke=\"#222\" stroke-width=\"1.5\"/><line x1=\"110\" y1=\"142\" x2=\"110\" y2=\"190\" stroke=\"#222\" stroke-width=\"1.5\"/><line x1=\"30\" y1=\"110\" x2=\"78\" y2=\"110\" stroke=\"#222\" stroke-width=\"1.5\"/><line x1=\"110\" y1=\"30\" x2=\"110\" y2=\"78\" stroke=\"#222\" stroke-width=\"1.5\"/><circle cx=\"110\" cy=\"110\" r=\"32\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.8\"/><text x=\"110\" y=\"115\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">A</text><text x=\"150\" y=\"74\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">B</text><text x=\"150\" y=\"154\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">C</text><text x=\"70\" y=\"154\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">D</text><text x=\"70\" y=\"74\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">E</text><text x=\"210\" y=\"115\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">F</text></svg>",
    "choices": [
      "$1080$",
      "$1200$",
      "$1320$",
      "$1440$",
      "$1560$"
    ],
    "answer": "②",
    "solution": "먼저 $A$에 색을 칠하면 $5$가지, 그 후 $B, C, D, E$는 $A$와 모두 인접하고 $B-C-D-E-B$가 순환하므로 $A$의 색을 제외한 나머지 $4$가지 색으로 원형 고리 $4$칸을 칠한다.\n(1) $\\alpha$ ($4$가지 색만 사용): 먼저 사용할 $4$가지 색을 택하는 경우의 수는 ${}_{5}\\mathrm{C}_{4} = 5$이다.\n$A$에 $4$가지 중 $1$색을 칠하고($4$가지), $B, C, D, E$에 나머지 $3$가지 색을 모두 사용하여 인접하지 않게 칠해야 하므로(두 칸만 같은 색), $(B, D)$가 같고 $(C, E)$가 다르거나 $(C, E)$가 같고 $(B, D)$가 달라야 한다. 즉 $2 \\times {}_3\\mathrm{P}_3 = 12$가지이다.\n마지막으로 $F$는 $B$와 $C$에만 인접하고 이미 $4$가지 색이 $A, B, C, D, E$에 모두 쓰였으므로 $F$는 $4$색 중 $B, C$의 색($2$가지)을 제외한 $2$가지 중 하나를 칠한다.\n따라서 $\\alpha = 5 \\times 4 \\times 12 \\times 2 = 480$? 잠시 재검산하자!\n확인: $A, B, C, D, E$에 $4$가지 색을 모두 쓰는 경우는 $A$가 $1$색, $\\{B,C,D,E\\}$에 나머지 $3$색이 모두 쓰여야 하므로 $4 \\times 12 = 48$이고, $F$는 $2$가지이므로 $48 \\times 2 = 96$, 여기에 ${}_5\\mathrm{C}_4=5$를 곱하면 $480$이다.\n그렇다면 $5$가지 색 중 $4$색만 쓰는 경우에 $A, B, C, D, E$에 $3$색만 쓰고 $F$에 $4$번째 색을 쓰는 경우도 있다!\n(i) $A, B, C, D, E$에 $4$색을 모두 쓰는 경우: $5 \\times 4 \\times 12 \\times 2 = 480$.\n(ii) $A, B, C, D, E$에 $3$색만 쓰고 $F$에 나머지 $1$색을 쓰는 경우: $5$색 중 $4$색을 택하고(${}_5\\mathrm{C}_4=5$), $A$에 $1$색($4$가지), 나머지 $3$색 중 $2$색을 골라(${}_3\\mathrm{C}_2=3$) $(B, D)$와 $(C, E)$에 번갈아 칠하고($2$가지), $F$에는 쓰지 않은 나머지 $1$색을 칠한다($1$가지). 즉 $5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$가지이다.\n따라서 $\\alpha = 480 + 120 = 600$이다.\n(2) $\\beta$ ($5$가지 색 모두 사용): $A, B, C, D, E$에는 최대 $5$색 중 $A$가 $1$색, $B, C, D, E$에 최대 $4$색이 들어간다.\n(i) $A, B, C, D, E$에 $5$색 모두 쓰이는 경우: $A$는 $5$가지, $B, C, D, E$에 나머지 $4$색을 모두 서로 다르게 칠하는 경우는 $4! = 24$가지, $F$는 $5$색 중 $B, C$의 색을 제외한 $3$가지이다. 즉 $5 \\times 24 \\times 3 = 360$.\n(ii) $A, B, C, D, E$에 $4$색만 쓰이고 $F$에 남은 $5$번째 색을 칠하는 경우: $A, B, C, D, E$에 $4$색을 모두 칠하는 방법은 ${}_5\\mathrm{C}_4 \\times 4 \\times 12 = 240$가지이고, $F$는 남은 $1$색으로 $1$가지이다. 즉 $240 \\times 1 = 240$.\n따라서 $\\beta = 360 + 240 = 600$이다.\n그러므로 $\\alpha + \\beta = 600 + 600 = 1200$이다.",
    "questionPlan": {
      "reason": "중심 영역 $A$와 순환 $4$개 영역, 외곽 $F$로 이루어진 $6$개 영역을 정확히 $4$색 또는 $5$색으로 칠하는 경우의 수를 구하는 고난도 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$A\\sim E$에서 사용한 색의 수($3$색 또는 $4$색 또는 $5$색)와 $F$의 색 선택을 결합해 $\\alpha=600, \\beta=600$, 합 $1200$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 인접 색칠이 아니라 정확히 $4$가지 색만 쓰는 경우($\\alpha$)와 $5$가지 색 모두 쓰는 경우($\\beta$)를 $F$의 색 포함 여부까지 나누어 세게 하였다.",
    "primaryMethod": "중심과 순환 고리 $A\\sim E$에 쓰인 색의 개수별로 경우를 나누고, $F$에 새 색을 추가하는 경우와 기존 색을 재사용하는 경우를 합산한다.",
    "decisiveStep": "$\\alpha$에서 $A\\sim E$에 $3$색만 쓰고 $F$에 $4$번째 색을 칠하는 $120$가지를 누락하지 않는 단계이다.",
    "crossConceptKeys": [
      "CC_COLOR_EXACT_K"
    ],
    "conditionKeys": [
      "COND_EXACT_COLORS"
    ],
    "integrationPattern": "MULTI_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수의 최댓값과 최솟값",
    "tags": [
      "수학(하)",
      "무리함수",
      "방정식"
    ],
    "content": "<단답형 1> $2 \\le x \\le a$에서 함수 $y = -\\sqrt{4x - b} + 5$의 최댓값이 $5$, 최솟값이 $1$일 때, $a + b$의 값을 구하시오. (단, $b$는 상수이다.) [4점]",
    "choices": [],
    "answer": "$14$",
    "solution": "함수 $y = -\\sqrt{4x - b} + 5$는 정의역 $x \\ge \\dfrac{b}{4}$에서 $x$의 값이 증가할수록 $y$의 값이 감소하는 함수이다.\n따라서 닫힌구간 $2 \\le x \\le a$에서 $x = 2$일 때 최댓값 $5$를, $x = a$일 때 최솟값 $1$을 갖는다.\n(1) $x = 2$에서 $-\\sqrt{8 - b} + 5 = 5 \\implies \\sqrt{8 - b} = 0$이므로 $b = 8$이다.\n(2) $x = a$에서 $-\\sqrt{4a - 8} + 5 = 1 \\implies \\sqrt{4a - 8} = 4$이므로 $4a - 8 = 16$, 즉 $a = 6$이다.\n그러므로 $a + b = 6 + 8 = 14$이다.",
    "questionPlan": {
      "reason": "감소하는 무리함수의 닫힌구간 최댓값·최솟값으로부터 미정계수 $a, b$를 구하는 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x=2$에서 최댓값 $5 \\implies b=8$, $x=a$에서 최솟값 $1 \\implies a=6$으로 $a+b=14$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 단조 감소를 이용해 양 끝점에서의 최댓값과 최솟값을 $a, b$ 방정식으로 연결하였다.",
    "primaryMethod": "무리함수의 증가·감소 방향을 판별한 뒤 구간의 양 끝점에서 최댓값과 최솟값 조건을 대입한다.",
    "decisiveStep": "$x=2$에서 최댓값 $5$를 얻어 $8-b=0$으로부터 $b=8$을 먼저 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTERVAL_EXTREMA"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-117",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.0,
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
    "category": "주기함수·대칭함수와 직선의 교점",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭",
      "절편"
    ],
    "content": "<단답형 2> $0 \\le x \\le 2$에서 정의된 함수 $f(x) = \\dfrac{-x+2}{x+1}$이 모든 실수 $x$에 대하여 $f(x) = f(-x)$, $f(x+4) = f(x)$를 만족시킨다. 함수 $y = f(x)$의 그래프와 함수 $y = \\left|\\dfrac{1}{200}x\\right|$의 그래프의 교점의 개수를 구하시오. [5점]",
    "choices": [],
    "answer": "$400$",
    "solution": "$0 \\le x \\le 2$에서 $f(x) = \\dfrac{3}{x+1} - 1$이므로 $f(0) = 2$에서 $f(2) = 0$까지 감소하는 곡선이다.\n$f(x) = f(-x)$에 의해 그래프는 $y$축에 대하여 대칭이고, $f(x+4) = f(x)$에 의해 주기가 $4$인 주기함수이다.\n직선 $y = \\left|\\dfrac{1}{200}x\\right|$ 역시 $y$축 대칭이므로, $x > 0$에서의 교점의 개수를 구해 $2$배하면 된다. (단, $x=0$일 때 $f(0)=2 \\ne 0$이므로 $x=0$에서는 만나지 않는다.)\n$x > 0$일 때 $f(x)$는 $x = 4k$ ($k=0, 1, 2, \\dots$)에서 최댓값 $2$, $x = 4k+2$에서 최솟값 $0$을 갖는다.\n직선 $y = \\dfrac{1}{200}x$가 $y = 2$가 되는 $x$좌표는 $x = 400$이다.\n(1) 구간 $[0, 2]$에서 $f$는 $2$에서 $0$으로 감소하고 직선은 $0$에서 $\\dfrac{1}{100}$으로 증가하므로 $1$개의 교점을 갖는다.\n(2) $k = 1, 2, \\dots, 99$일 때, 구간 $[4k-2, 4k]$와 $[4k, 4k+2]$에서 모두 $\\dfrac{4k}{200} < 2$이므로 각 구간마다 $1$개씩 총 $2 \\times 99 = 198$개의 교점을 갖는다.\n(3) $x = 400$에서 $\\dfrac{400}{200} = 2 = f(400)$이므로 꼭짓점 $(400, 2)$에서 $1$번 만나고, $x > 400$에서는 $\\dfrac{x}{200} > 2 \\ge f(x)$이므로 더 이상 만나지 않는다.\n따라서 $x > 0$에서 교점은 $1 + 198 + 1 = 200$개이고, $y$축 대칭에 의해 전체 교점의 개수는 $2 \\times 200 = 400$이다.",
    "questionPlan": {
      "reason": "주기 $4$의 우함수 유리곡선과 $V$자 직선 $y=|x/200|$의 교점 개수를 꼭짓점 접함까지 포함해 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x > 0$에서 $[0, 2]$ $1$개, $k=1\\sim 99$ 각 $2$개($198$개), $x=400$ $1$개로 $200$개를 구하고 $2$배해 $400$을 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기를 $4$로 바꾸고 마지막 꼭짓점 $(400, 2)$에서의 교점 처리까지 정확히 세도록 구성하였다.",
    "primaryMethod": "$y$축 대칭을 이용해 $x > 0$ 구간만 분석하고, 주기 구간별 최댓값 $2$와 직선의 높이 비교로 교점을 센다.",
    "decisiveStep": "$x = 400$에서 직선의 높이가 정확히 $f(400) = 2$에 도달함을 확인해 마지막 교점 $1$개를 세는 단계이다.",
    "crossConceptKeys": [
      "CC_RAT_PERIODIC_GRAPH"
    ],
    "conditionKeys": [
      "COND_EVEN_PERIODIC"
    ],
    "integrationPattern": "MULTI_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수가 일대일함수가 될 조건",
    "tags": [
      "수학(하)",
      "유리함수",
      "여사건"
    ],
    "content": "<단답형 3> $7$ 이하의 세 자연수 $a, b, c$에 대하여 정의역이 $\\{x \\mid x > 0\\}$인 함수 $f(x) = \\dfrac{ax + 2b}{x + c}$가 일대일함수가 되도록 하는 순서쌍 $(a, b, c)$의 개수를 구하시오. [6점]",
    "choices": [],
    "answer": "$324$",
    "solution": "$f(x) = \\dfrac{ax+2b}{x+c} = a + \\dfrac{2b - ac}{x + c}$이다.\n정의역 $x > 0$에서 $c > 0$이므로 분모 $x+c$는 $0$이 되지 않는다.\n$f(x)$가 일대일함수가 되려면 상수함수가 아니어야 하므로 분자 $2b - ac \\ne 0$, 즉 $ac \\ne 2b$여야 한다.\n전체 순서쌍 $(a, b, c)$의 개수는 $7^3 = 343$이다.\n이제 여사건인 $ac = 2b$를 만족하는 순서쌍의 개수를 세자. $1 \\le b \\le 7$이므로 $ac = 2b$는 $2$ 이상 $14$ 이하의 짝수이다.\n각 $b$에 대하여 $ac = 2b$ ($1 \\le a, c \\le 7$)의 해 $(a, c)$의 개수를 세면:\n- $b = 1$ ($ac = 2$): $(1, 2), (2, 1)$ $\\to 2$개\n- $b = 2$ ($ac = 4$): $(1, 4), (2, 2), (4, 1)$ $\\to 3$개\n- $b = 3$ ($ac = 6$): $(1, 6), (2, 3), (3, 2), (6, 1)$ $\\to 4$개\n- $b = 4$ ($ac = 8$): $(2, 4), (4, 2)$ $\\to 2$개 ($1, 8$ 제외)\n- $b = 5$ ($ac = 10$): $(2, 5), (5, 2)$ $\\to 2$개\n- $b = 6$ ($ac = 12$): $(2, 6), (3, 4), (4, 3), (6, 2)$ $\\to 4$개\n- $b = 7$ ($ac = 14$): $(2, 7), (7, 2)$ $\\to 2$개\n여사건의 개수는 $2 + 3 + 4 + 2 + 2 + 4 + 2 = 19$이다.\n따라서 구하는 순서쌍의 개수는 $343 - 19 = 324$이다.",
    "questionPlan": {
      "reason": "유리함수 $f(x)=(ax+2b)/(x+c)$가 상수함수가 되지 않을 조건 $ac\\ne 2b$를 여사건으로 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 $7^3=343$개에서 $ac=2b$인 $19$개를 빼 $324$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $2b$로 변형해 $ac = 2b$ ($1\\le a,b,c\\le 7$)인 여사건의 약수 쌍을 범위 제한에 맞게 세게 하였다.",
    "primaryMethod": "유리함수를 표준형으로 고쳐 일대일함수 조건 $ac \\ne 2b$를 구한 뒤 전체에서 $ac = 2b$인 경우를 뺀다.",
    "decisiveStep": "$2b - ac \\ne 0$을 도출하고 $b=1\\sim 7$별로 $a, c \\le 7$인 약수 쌍을 빠짐없이 세는 단계이다.",
    "crossConceptKeys": [
      "CC_RAT_COUNTING"
    ],
    "conditionKeys": [
      "COND_INJECTIVE"
    ],
    "integrationPattern": "MULTI_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수와 직선의 교점 삼각형 넓이",
    "tags": [
      "수학(하)",
      "유리함수",
      "방정식",
      "판별식"
    ],
    "content": "<서술형 1> 그림과 같이 유리함수 $y = \\dfrac{k}{x}$ ($k < 0$)의 그래프가 직선 $y = 2x + 10$과 두 점 $P, Q$에서 만난다. 삼각형 $OPQ$의 넓이가 $15$일 때, 상수 $k$의 값을 구하는 과정을 서술하시오. (단, $O$는 원점이다.) [10점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 220\" width=\"260\" height=\"220\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"20\" y1=\"170\" x2=\"245\" y2=\"170\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"155\" y1=\"12\" x2=\"155\" y2=\"210\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"240\" y=\"164\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"161\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"160\" y=\"183\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">O</text><polygon points=\"155,170 83,144 137,66\" fill=\"#dbeafe\" fill-opacity=\"0.65\" stroke=\"#1a5fb4\" stroke-width=\"1.4\"/><line x1=\"47\" y1=\"196\" x2=\"169.4\" y2=\"19.200000000000017\" stroke=\"#374151\" stroke-width=\"1.5\"/><polyline points=\"38.0,154.0 40.4,153.7 42.8,153.3 45.2,152.9 47.7,152.6 50.1,152.2 52.5,151.7 54.9,151.3 57.3,150.8 59.7,150.4 62.1,149.8 64.5,149.3 67.0,148.7 69.4,148.1 71.8,147.5 74.2,146.8 76.6,146.1 79.0,145.4 81.4,144.5 83.9,143.7 86.3,142.8 88.7,141.8 91.1,140.7 93.5,139.6 95.9,138.3 98.3,137.0 100.8,135.5 103.2,133.9 105.6,132.1 108.0,130.2 110.4,128.0 112.8,125.6 115.2,122.9 117.7,119.9 120.1,116.4 122.5,112.4 124.9,107.8 127.3,102.4 129.7,96.0 132.1,88.1 134.5,78.5 137.0,66.2 139.4,50.2 141.8,28.3\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"2\"/><polyline points=\"208.0,205.3 209.9,204.1 211.9,202.9 213.8,201.8 215.7,200.8 217.6,199.9 219.6,199.0 221.5,198.2 223.4,197.4\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"2\"/><circle cx=\"83\" cy=\"144\" r=\"3.5\" fill=\"#1a5fb4\"/><text x=\"69\" y=\"140\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">P</text><circle cx=\"137\" cy=\"66\" r=\"3.5\" fill=\"#1a5fb4\"/><text x=\"123\" y=\"62\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">Q</text></svg>",
    "choices": [],
    "answer": "$-8$",
    "solution": "두 점 $P, Q$의 $x$좌표를 각각 $\\alpha, \\beta$ ($\\alpha < \\beta$)라 하면, $\\alpha, \\beta$는 방정식 $\\dfrac{k}{x} = 2x + 10$, 즉 $2x^2 + 10x - k = 0$의 두 실근이다.\n서로 다른 두 점에서 만나므로 판별식 $\\dfrac{D}{4} = 25 + 2k > 0$에서 $k > -\\dfrac{25}{2}$이다.\n근과 계수의 관계에 의하여 $\\alpha + \\beta = -5$, $\\alpha\\beta = -\\dfrac{k}{2}$이다.\n따라서 $|\\alpha - \\beta| = \\sqrt{(\\alpha + \\beta)^2 - 4\\alpha\\beta} = \\sqrt{25 + 2k}$이다.\n두 점 $P, Q$ 사이의 거리는 직선 $y = 2x + 10$의 기울기가 $2$이므로\n$\\overline{PQ} = \\sqrt{1 + 2^2}|\\alpha - \\beta| = \\sqrt{5}\\sqrt{25 + 2k}$이다.\n원점 $O(0, 0)$과 직선 $2x - y + 10 = 0$ 사이의 거리는 $h = \\dfrac{|10|}{\\sqrt{2^2 + (-1)^2}} = \\dfrac{10}{\\sqrt{5}} = 2\\sqrt{5}$이다.\n삼각형 $OPQ$의 넓이가 $15$이므로\n$\\dfrac{1}{2} \\times \\overline{PQ} \\times h = \\dfrac{1}{2} \\times \\sqrt{5}\\sqrt{25 + 2k} \\times 2\\sqrt{5} = 5\\sqrt{25 + 2k} = 15$이다.\n즉 $\\sqrt{25 + 2k} = 3$이므로 $25 + 2k = 9$, 따라서 $k = -8$이다. ($k > -\\dfrac{25}{2}$ 및 $k < 0$을 만족한다.)",
    "questionPlan": {
      "reason": "유리함수 $y=k/x$ ($k<0$)와 직선 $y=2x+10$의 교점 $P, Q$에 대해 $\\triangle OPQ$의 넓이로 $k$를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차방정식 $2x^2+10x-k=0$의 두 근의 차와 원점-직선 거리 $2\\sqrt{5}$로 넓이 $5\\sqrt{25+2k}=15$를 세워 $k=-8$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 기울기를 $2$로 설정해 $\\overline{PQ}=\\sqrt{5}|\\alpha-\\beta|$와 점-직선 거리 $2\\sqrt{5}$를 결합한 서술형 문항으로 발전시켰다.",
    "primaryMethod": "교점의 $x$좌표를 두 근으로 하는 이차방정식에서 $|\\alpha-\\beta|$를 구하고, 원점과 직선 사이 거리로 $\\triangle OPQ$ 넓이 식을 세운다.",
    "decisiveStep": "넓이 식 $\\dfrac{1}{2}\\cdot \\sqrt{5}|\\alpha-\\beta|\\cdot \\dfrac{10}{\\sqrt{5}} = 5\\sqrt{25+2k} = 15$를 도출하는 단계이다.",
    "crossConceptKeys": [
      "CC_RAT_LINE_DIST"
    ],
    "conditionKeys": [
      "COND_TRI_AREA"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-114",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10.0,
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
    "category": "일차함수의 합성 닫힘성",
    "tags": [
      "수학(하)",
      "합성함수",
      "방정식"
    ],
    "content": "<서술형 2> 두 일차함수 $f_1, f_2$에 대하여 $f_1 \\circ f_1$, $f_1 \\circ f_2$, $f_2 \\circ f_1$, $f_2 \\circ f_2$는 각각 $f_1$ 또는 $f_2$와 일치한다. 이때 $f_1(4) = f_2(4) = 4$를 만족시키는 두 일차함수 $f_1, f_2$의 순서쌍 $(f_1, f_2)$ 중 $f_1(1) = 1$일 때, 가능한 모든 $f_2(11)$의 값의 제곱의 합을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$130$",
    "solution": "$f_1$은 일차함수이고 $f_1(4) = 4$, $f_1(1) = 1$이므로 기울기가 $\\dfrac{4-1}{4-1} = 1$이고, 따라서 $f_1(x) = x$이다.\n$f_2$는 일차함수이고 $f_2(4) = 4$이므로 $0$이 아닌 상수 $m$에 대하여 $f_2(x) = m(x - 4) + 4$라 둘 수 있다.\n이제 네 합성함수 $f_1\\circ f_1$, $f_1\\circ f_2$, $f_2\\circ f_1$, $f_2\\circ f_2$가 각각 $f_1$ 또는 $f_2$와 일치해야 한다.\n$f_1(x) = x$는 항등함수이므로 $f_1 \\circ f_1 = f_1$, $f_1 \\circ f_2 = f_2 \\circ f_1 = f_2$는 항상 성립한다.\n한편 $(f_2 \\circ f_2)(x) = m\\bigl(m(x-4)+4 - 4\\bigr) + 4 = m^2(x - 4) + 4$이다.\n$f_2 \\circ f_2$가 $f_1$ 또는 $f_2$와 일치하려면 기울기를 비교하여 $m^2 = 1$ 또는 $m^2 = m$이어야 한다.\n$m \\ne 0$이므로 $m = 1$ 또는 $m = -1$이다.\n(1) $m = 1$일 때: $f_2(x) = x$이므로 $f_2(11) = 11$이다.\n(2) $m = -1$일 때: $f_2(x) = -(x - 4) + 4 = -x + 8$이므로 $f_2(11) = -11 + 8 = -3$이다.\n따라서 가능한 $f_2(11)$의 값의 제곱의 합은 $11^2 + (-3)^2 = 121 + 9 = 130$이다.",
    "questionPlan": {
      "reason": "합성에 대해 닫혀 있는 두 일차함수 쌍에서 $f_2$의 기울기 방정식 $m^2 \\in \\{1, m\\}$을 유도해 $f_2(11)^2$의 합을 구하는 고난도 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f_1(x)=x$와 $f_2(x)=m(x-4)+4$에서 $m^2=1$ 또는 $m^2=m$ ($m\\ne 0$)으로 $m=\\pm 1$을 구해 $11^2+(-3)^2=130$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수 조건($m\\ne 0$)에서 $m^2=1$ 또는 $m^2=m$을 유도하고, $f_2(11)$ 값들의 제곱의 합을 구하는 형태로 변형하였다.",
    "primaryMethod": "$f_1(x)=x$를 확정한 뒤 $f_2(x)=m(x-4)+4$ ($m\\ne 0$)의 합성 $f_2\\circ f_2$ 기울기 조건 $m^2\\in\\{1, m\\}$을 푼다.",
    "decisiveStep": "일차함수이므로 $m \\ne 0$임을 밝히고 $(f_2\\circ f_2)(x) = m^2(x-4)+4$로부터 $m = \\pm 1$을 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_FN_ALGEBRAIC_CLOSURE"
    ],
    "conditionKeys": [
      "COND_COMP_CLOSED"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  }
];
