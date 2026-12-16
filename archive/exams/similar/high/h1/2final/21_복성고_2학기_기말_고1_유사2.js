window.examTitle = "21_복성고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2021 복성고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_복성고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/21_복성고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    1,
    1,
    3,
    5,
    4,
    3,
    5,
    4,
    2,
    4,
    2,
    2,
    1,
    1,
    4,
    5,
    3,
    1,
    3,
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
    "points": 3.3,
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
    "category": "대응 그림과 역함숫값",
    "tags": [
      "수학(하)",
      "함수",
      "역함수",
      "대응"
    ],
    "content": "오른쪽 그림과 같은 함수 $f : X \\to Y$에 대하여 $f(1) + 2f^{-1}(8)$의 값을 구하시오. [3.3점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 165\" width=\"230\" height=\"158\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:13px;\"><br>  <defs><marker id=\"arr1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L10,5 L0,9 z\" fill=\"#111\"/></marker></defs><br>  <text x=\"58\" y=\"18\" text-anchor=\"middle\" font-style=\"italic\" font-weight=\"bold\">X</text><br>  <text x=\"182\" y=\"18\" text-anchor=\"middle\" font-style=\"italic\" font-weight=\"bold\">Y</text><br>  <text x=\"120\" y=\"18\" text-anchor=\"middle\" font-style=\"italic\">f</text><br>  <path d=\"M 92,24 Q 120,12 148,24\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\" marker-end=\"url(#arr1)\"/><br>  <ellipse cx=\"58\" cy=\"92\" rx=\"30\" ry=\"62\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <ellipse cx=\"182\" cy=\"92\" rx=\"30\" ry=\"62\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <text x=\"52\" y=\"54\" text-anchor=\"end\">1</text><circle cx=\"62\" cy=\"50\" r=\"2.2\" fill=\"#111\"/><br>  <text x=\"52\" y=\"82\" text-anchor=\"end\">2</text><circle cx=\"62\" cy=\"78\" r=\"2.2\" fill=\"#111\"/><br>  <text x=\"52\" y=\"110\" text-anchor=\"end\">3</text><circle cx=\"62\" cy=\"106\" r=\"2.2\" fill=\"#111\"/><br>  <text x=\"52\" y=\"138\" text-anchor=\"end\">4</text><circle cx=\"62\" cy=\"134\" r=\"2.2\" fill=\"#111\"/><br>  <circle cx=\"178\" cy=\"50\" r=\"2.2\" fill=\"#111\"/><text x=\"188\" y=\"54\">2</text><br>  <circle cx=\"178\" cy=\"78\" r=\"2.2\" fill=\"#111\"/><text x=\"188\" y=\"82\">4</text><br>  <circle cx=\"178\" cy=\"106\" r=\"2.2\" fill=\"#111\"/><text x=\"188\" y=\"110\">6</text><br>  <circle cx=\"178\" cy=\"134\" r=\"2.2\" fill=\"#111\"/><text x=\"188\" y=\"138\">8</text><br>  <line x1=\"64\" y1=\"50\" x2=\"174\" y2=\"106\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr1)\"/><br>  <line x1=\"64\" y1=\"78\" x2=\"174\" y2=\"50\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr1)\"/><br>  <line x1=\"64\" y1=\"106\" x2=\"174\" y2=\"134\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr1)\"/><br>  <line x1=\"64\" y1=\"134\" x2=\"174\" y2=\"78\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr1)\"/><br></svg>",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "주어진 대응 그림에서 $f(1) = 6$이다.\n또한 $f(3) = 8$이므로 역함수의 정의에 의하여 $f^{-1}(8) = 3$이다.\n따라서 $f(1) + 2f^{-1}(8) = 6 + 2 \\times 3 = 12$이다.",
    "questionPlan": {
      "reason": "화살표 대응 그림에서 함숫값과 역함숫값을 읽어 일차식을 계산하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(1)=6과 f(3)=8로부터 f^{-1}(8)=3을 구해 대입하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "화살표 대응 그림에서 함숫값과 역함숫값을 직접 읽고 $f(1)+2f^{-1}(8)$을 구하는 $1$단계 문항이다.",
    "primaryMethod": "대응 화살표에서 $f(1)=6$과 $f(3)=8$에 따른 $f^{-1}(8)=3$을 읽어 계산한다.",
    "decisiveStep": "$f(3)=8$에서 $f^{-1}(8)=3$을 읽는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.3,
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
    "category": "합성함수의 함숫값",
    "tags": [
      "수학(하)",
      "합성함수",
      "함숫값"
    ],
    "content": "두 함수 $f, g$가 $f(x) = 2x - 3$, $g(x) = -\\dfrac{1}{2}x^2 + 5$일 때, $(f \\circ g)(4)$의 값을 구하시오. [3.3점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "먼저 $g(4)$를 구하면\n$g(4) = -\\dfrac{1}{2} \\times 4^2 + 5 = -8 + 5 = -3$\n이므로\n$(f \\circ g)(4) = f(g(4)) = f(-3) = 2 \\times (-3) - 3 = -9$이다.",
    "questionPlan": {
      "reason": "두 함수 f, g의 식에서 합성함수의 함숫값 (f∘g)(4)를 구하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "g(4)=-3을 먼저 계산한 뒤 f(-3)을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "안쪽 함수 $g(4)$의 값을 구한 뒤 바깥 함수 $f$에 순차 대입하는 기본 합성함수 문항이다.",
    "primaryMethod": "$g(4) = -3$을 먼저 계산하고, 그 결과를 $f(x)$에 대입하여 $f(-3)$을 구한다.",
    "decisiveStep": "$(f \\circ g)(4) = f(g(4))$ 순서로 대입하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.3,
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
    "category": "유리함수의 점근선",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선"
    ],
    "content": "유리함수 $y = \\dfrac{9x - 4}{3x + 6}$의 그래프의 두 점근선의 교점의 좌표를 $(a, b)$라 할 때, $a + 2b$의 값은? [3.3점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "유리함수 $y = \\dfrac{9x - 4}{3x + 6}$에서 분모를 $0$으로 하는 $x$의 값은\n$3x + 6 = 0 \\iff x = -2$\n이고, 분자와 분모의 $x$의 계수의 비는 $\\dfrac{9}{3} = 3$이다.\n(또는 $y = \\dfrac{3(3x + 6) - 22}{3x + 6} = -\\dfrac{22}{3(x + 2)} + 3$)\n따라서 두 점근선은 $x = -2$, $y = 3$이므로 교점의 좌표는 $(-2, 3)$이다.\n즉 $a = -2$, $b = 3$이므로 $a + 2b = -2 + 2 \\times 3 = 4$이다.",
    "questionPlan": {
      "reason": "일차식 분수꼴 유리함수의 두 점근선 교점 좌표를 구해 일차식을 계산하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모=0에서 x=-2, 계수비에서 y=3을 구해 a+2b를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수식의 분모와 계수비로 두 점근선 $x=-2, y=3$을 바로 구하는 기본 문항이다.",
    "primaryMethod": "분모 $3x+6=0$에서 $a=-2$, $x$계수의 비 $\\frac{9}{3}$에서 $b=3$을 구한다.",
    "decisiveStep": "분모가 $0$인 값과 일차항 계수비로 점근선 교점을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-110",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "무리함수 $y = \\sqrt{3x + 6} - 2$의 정의역과 치역을 차례로 구하시오. [3.3점]",
    "choices": [
      "정의역: $\\{x \\mid x \\le -2\\}$, 치역: $\\{y \\mid y \\ge -2\\}$",
      "정의역: $\\{x \\mid x \\ge -2\\}$, 치역: $\\{y \\mid y \\le -2\\}$",
      "정의역: $\\{x \\mid x \\ge -2\\}$, 치역: $\\{y \\mid y \\ge -2\\}$",
      "정의역: $\\{x \\mid x \\ge 2\\}$, 치역: $\\{y \\mid y \\ge -2\\}$",
      "정의역: $\\{x \\mid x \\ge -2\\}$, 치역: $\\{y \\mid y \\ge 2\\}$"
    ],
    "answer": "③",
    "solution": "근호 안의 식의 값이 $0$ 이상이어야 하므로\n$3x + 6 \\ge 0 \\iff x \\ge -2$\n따라서 정의역은 $\\{x \\mid x \\ge -2\\}$이다.\n또한 모든 $x \\ge -2$에 대하여 $\\sqrt{3x + 6} \\ge 0$이므로\n$y = \\sqrt{3x + 6} - 2 \\ge -2$\n따라서 치역은 $\\{y \\mid y \\ge -2\\}$이다.",
    "questionPlan": {
      "reason": "무리함수 y=sqrt(3x+6)-2의 정의역과 치역을 구하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근호 안 3x+6>=0에서 정의역을, 제곱근>=0에서 치역을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 내부 부등식 $3x+6 \\ge 0$과 제곱근의 부호로 정의역·치역을 바로 판정하는 기본 문항이다.",
    "primaryMethod": "근호 안 $3x+6 \\ge 0$에서 정의역을, $\\sqrt{3x+6} \\ge 0$에서 치역을 구한다.",
    "decisiveStep": "근호 안과 제곱근 앞의 부호를 확인해 부등호 방향을 정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-117",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.3,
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
    "category": "주사위 눈의 수의 차",
    "tags": [
      "수학(하)",
      "경우의수",
      "합의법칙"
    ],
    "content": "서로 다른 두 개의 주사위를 동시에 던질 때, 나오는 두 눈의 수의 차의 절댓값이 $2$ 이하인 경우의 수는? [3.3점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "두 주사위에서 나오는 눈의 수를 순서쌍 $(a, b)$라 하자. $|a - b| \\le 2$인 경우는 다음과 같다.\n(1) $|a - b| = 0$인 경우: $(1,1), (2,2), \\dots, (6,6)$의 $6$가지\n(2) $|a - b| = 1$인 경우: $(1,2), (2,1), (2,3), (3,2), \\dots, (5,6), (6,5)$의 $10$가지\n(3) $|a - b| = 2$인 경우: $(1,3), (3,1), (2,4), (4,2), (3,5), (5,3), (4,6), (6,4)$의 $8$가지\n합의 법칙에 의하여 구하는 경우의 수는 $6 + 10 + 8 = 24$이다.",
    "questionPlan": {
      "reason": "두 주사위 눈의 차가 2 이하인 순서쌍의 개수를 차의 값별로 분류해 세는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차가 0, 1, 2인 경우를 각각 세어 합의 법칙으로 더한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 눈의 차 $|a-b|$가 $0, 1, 2$인 경우를 나누어 순서쌍을 빠짐없이 세는 기본 문항이다.",
    "primaryMethod": "두 눈의 차 $|a-b|$의 값($0, 1, 2$)으로 경우를 나누어 합의 법칙을 적용한다.",
    "decisiveStep": "차가 $1$과 $2$일 때 순서쌍 $(a,b)$와 $(b,a)$를 모두 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "이웃하지 않게 세우는 순열",
    "tags": [
      "수학(하)",
      "순열",
      "이웃하지않는순열"
    ],
    "content": "남학생 $3$명과 여학생 $3$명을 일렬로 세울 때, 여학생끼리 서로 이웃하지 않도록 세우는 경우의 수는? [3.3점]",
    "choices": [
      "$72$",
      "$96$",
      "$120$",
      "$144$",
      "$192$"
    ],
    "answer": "④",
    "solution": "먼저 남학생 $3$명을 일렬로 세우는 경우의 수는\n$3! = 6$\n남학생 $3$명의 사이와 양 끝의 $4$개의 자리에 여학생 $3$명을 세우는 경우의 수는\n${}_4\\mathrm{P}_3 = 4 \\times 3 \\times 2 = 24$\n곱의 법칙에 의하여 구하는 경우의 수는 $6 \\times 24 = 144$이다.",
    "questionPlan": {
      "reason": "남학생 3명을 먼저 세우고 사이 및 양 끝 4자리에 여학생 3명을 배열하는 기본 순열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "남학생 3!과 여학생 4P3을 곱의 법칙으로 결합해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이웃하지 않는 조건을 남학생 배열 후 빈자리 삽입 순열로 처리하는 기본 문항이다.",
    "primaryMethod": "남학생 $3$명을 먼저 세운 뒤 생긴 $4$개의 자리에 여학생 $3$명을 ${}_4\\mathrm{P}_3$으로 배열한다.",
    "decisiveStep": "남학생 사이와 양 끝 $4$개의 자리를 정확히 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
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
    "category": "그래프와 합성·역함수",
    "tags": [
      "수학(하)",
      "역함수",
      "합성함수",
      "그래프"
    ],
    "content": "다음 그림은 직선 $y = x$와 $x \\ge 0$에서 정의된 두 함수 $y = f(x)$, $y = g(x)$의 그래프를 나타낸 것이다. 두 함수 $f, g$의 역함수가 존재할 때, $(g \\circ f^{-1})^{-1}(a)$의 값을 구하시오. (단, 모든 점선은 $x$축 또는 $y$축에 평행하다.) [3.8점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 215\" width=\"215\" height=\"210\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:11px;\"><br>  <defs><marker id=\"arr7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L10,5 L0,9 z\" fill=\"#111\"/></marker></defs><br>  <line x1=\"15\" y1=\"190\" x2=\"205\" y2=\"190\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr7)\"/><br>  <line x1=\"30\" y1=\"205\" x2=\"30\" y2=\"15\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr7)\"/><br>  <text x=\"208\" y=\"194\" font-style=\"italic\">x</text><br>  <text x=\"24\" y=\"13\" font-style=\"italic\">y</text><br>  <text x=\"19\" y=\"201\" font-style=\"italic\">O</text><br>  <line x1=\"30\" y1=\"190\" x2=\"195\" y2=\"25\" stroke=\"#555\" stroke-width=\"1.2\"/><br>  <text x=\"188\" y=\"22\" font-style=\"italic\">y=x</text><br>  <!-- Dashed grid for a=1(60), b=2(90), c=3(120), d=4(150), e=5(180) --><br>  <line x1=\"60\" y1=\"190\" x2=\"60\" y2=\"130\" stroke=\"#999\" stroke-width=\"0.9\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"90\" y1=\"190\" x2=\"90\" y2=\"100\" stroke=\"#999\" stroke-width=\"0.9\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"120\" y1=\"190\" x2=\"120\" y2=\"70\" stroke=\"#999\" stroke-width=\"0.9\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"150\" y1=\"190\" x2=\"150\" y2=\"40\" stroke=\"#999\" stroke-width=\"0.9\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"180\" y1=\"190\" x2=\"180\" y2=\"70\" stroke=\"#999\" stroke-width=\"0.9\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"30\" y1=\"160\" x2=\"90\" y2=\"160\" stroke=\"#999\" stroke-width=\"0.9\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"30\" y1=\"130\" x2=\"120\" y2=\"130\" stroke=\"#999\" stroke-width=\"0.9\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"30\" y1=\"100\" x2=\"150\" y2=\"100\" stroke=\"#999\" stroke-width=\"0.9\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"30\" y1=\"70\" x2=\"180\" y2=\"70\" stroke=\"#999\" stroke-width=\"0.9\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"30\" y1=\"40\" x2=\"150\" y2=\"40\" stroke=\"#999\" stroke-width=\"0.9\" stroke-dasharray=\"3,3\"/><br>  <!-- Axis labels --><br>  <text x=\"60\" y=\"202\" text-anchor=\"middle\" font-style=\"italic\">a</text><br>  <text x=\"90\" y=\"202\" text-anchor=\"middle\" font-style=\"italic\">b</text><br>  <text x=\"120\" y=\"202\" text-anchor=\"middle\" font-style=\"italic\">c</text><br>  <text x=\"150\" y=\"202\" text-anchor=\"middle\" font-style=\"italic\">d</text><br>  <text x=\"180\" y=\"202\" text-anchor=\"middle\" font-style=\"italic\">e</text><br>  <text x=\"20\" y=\"164\" text-anchor=\"end\" font-style=\"italic\">a</text><br>  <text x=\"20\" y=\"134\" text-anchor=\"end\" font-style=\"italic\">b</text><br>  <text x=\"20\" y=\"104\" text-anchor=\"end\" font-style=\"italic\">c</text><br>  <text x=\"20\" y=\"74\" text-anchor=\"end\" font-style=\"italic\">d</text><br>  <text x=\"20\" y=\"44\" text-anchor=\"end\" font-style=\"italic\">e</text><br>  <!-- y=f(x): (0,a)->(a,b)->(b,c)->(c,d)->(d,e) --><br>  <path d=\"M 30,165 Q 60,130 90,100 T 150,40 L 160,30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><br>  <text x=\"148\" y=\"26\" font-style=\"italic\">y=f(x)</text><br>  <!-- y=g(x): (a,0)->(b,a)->(c,b)->(d,c)->(e,d) --><br>  <path d=\"M 60,190 Q 90,160 120,130 T 180,70 L 195,55\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><br>  <text x=\"186\" y=\"78\" font-style=\"italic\">y=g(x)</text><br>  <circle cx=\"60\" cy=\"130\" r=\"2.2\" fill=\"#111\"/><circle cx=\"90\" cy=\"100\" r=\"2.2\" fill=\"#111\"/><circle cx=\"120\" cy=\"70\" r=\"2.2\" fill=\"#111\"/><circle cx=\"150\" cy=\"40\" r=\"2.2\" fill=\"#111\"/><br>  <circle cx=\"90\" cy=\"160\" r=\"2.2\" fill=\"#111\"/><circle cx=\"120\" cy=\"130\" r=\"2.2\" fill=\"#111\"/><circle cx=\"150\" cy=\"100\" r=\"2.2\" fill=\"#111\"/><circle cx=\"180\" cy=\"70\" r=\"2.2\" fill=\"#111\"/><br></svg>",
    "choices": [
      "$a$",
      "$b$",
      "$c$",
      "$d$",
      "$e$"
    ],
    "answer": "③",
    "solution": "합성함수의 역함수 성질에 의하여\n$(g \\circ f^{-1})^{-1}(a) = ((f^{-1})^{-1} \\circ g^{-1})(a) = (f \\circ g^{-1})(a) = f(g^{-1}(a))$\n주어진 그래프와 직선 $y = x$를 따라 점선을 읽으면 $g(b) = a$이므로 $g^{-1}(a) = b$이다.\n또한 $f(b) = c$이므로\n$f(g^{-1}(a)) = f(b) = c$이다.",
    "questionPlan": {
      "reason": "y=x와 두 함수 y=f(x), y=g(x)의 그래프에서 합성함수의 역함숫값을 판독하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(g∘f^{-1})^{-1} = f∘g^{-1}으로 변형한 뒤 그래프에서 g^{-1}(a)=b, f(b)=c를 읽어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수의 역함수 순서 반전 공식 $(g\\circ f^{-1})^{-1} = f\\circ g^{-1}$을 적용해 그래프 좌표를 읽는 문항이다.",
    "primaryMethod": "$(g \\circ f^{-1})^{-1}(a) = f(g^{-1}(a))$로 식을 정리한 뒤 그래프에서 $g(b)=a, f(b)=c$를 읽는다.",
    "decisiveStep": "합성함수의 역함수를 $f \\circ g^{-1}$로 바르게 전개하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.8,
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
    "category": "합성함수와 미정계수",
    "tags": [
      "수학(하)",
      "합성함수",
      "일차함수",
      "계수비교"
    ],
    "content": "세 일차함수 $f, g, h$가 $f(x) = 2x - 1$, $g(x) = x + a$, $(f \\circ h)(x) = 4x + 5$, $(h \\circ g)(x) = bx - 3$을 만족시킬 때, 상수 $a, b$에 대하여 $a + b$의 값을 구하시오. [3.8점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "$(f \\circ h)(x) = f(h(x)) = 2h(x) - 1 = 4x + 5$이므로\n$2h(x) = 4x + 6 \\implies h(x) = 2x + 3$\n이제 $(h \\circ g)(x)$를 구하면\n$(h \\circ g)(x) = h(g(x)) = 2(x + a) + 3 = 2x + 2a + 3$\n이것이 $bx - 3$과 모든 실수 $x$에 대하여 같으므로\n$b = 2$, $2a + 3 = -3 \\implies a = -3$\n따라서 $a + b = -3 + 2 = -1$이다.",
    "questionPlan": {
      "reason": "합성함수 (f∘h)(x)에서 h(x)를 먼저 구하고 (h∘g)(x)의 계수 비교로 a, b를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2h(x)-1=4x+5에서 h(x)=2x+3을 구한 뒤 h(g(x))와 bx-3을 비교해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 번째 합성식에서 미지 함수 $h(x)$를 구한 뒤 두 번째 합성식의 계수를 비교하는 $2$단계 문항이다.",
    "primaryMethod": "$(f\\circ h)(x)$에서 $h(x)=2x+3$을 구한 후 $h(g(x))$와 $bx-3$의 계수를 비교한다.",
    "decisiveStep": "$2h(x)-1=4x+5$로부터 $h(x)$의 식을 역산해 내는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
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
    "category": "일대일대응·항등함수·상수함수",
    "tags": [
      "수학(하)",
      "일대일대응",
      "항등함수",
      "상수함수"
    ],
    "content": "집합 $X = \\{1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 일대일대응, 항등함수, 상수함수를 각각 $f(x)$, $g(x)$, $h(x)$라 하자. 세 함수가 다음 조건을 만족시킬 때, $f(1) + g(3) + h(4)$의 값을 구하시오. [3.8점]<div class=\"note-box\">(가) $f(2) = g(3) = h(2)$<br>(나) $f(4) \\times g(2) \\times h(1) = 12$<br>(다) $f(1) - f(3) = 3$</div>",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$g(x)$는 항등함수이므로 $g(2) = 2$, $g(3) = 3$이다.\n조건 (가)에서 $f(2) = g(3) = h(2) = 3$이고, $h(x)$는 상수함수이므로 모든 $x \\in X$에 대하여 $h(x) = 3$이다. 따라서 $h(1) = 3$, $h(4) = 3$이다.\n조건 (나)에서 $f(4) \\times 2 \\times 3 = 12$이므로 $f(4) = 2$이다.\n$f(x)$는 일대일대응이고 $f(2) = 3, f(4) = 2$이므로 $f(1), f(3)$은 남은 원소 $1, 4$ 중 하나씩을 값으로 갖는다.\n조건 (다) $f(1) - f(3) = 3$을 만족시키려면 $f(1) = 4$, $f(3) = 1$이어야 한다.\n따라서 $f(1) + g(3) + h(4) = 4 + 3 + 3 = 10$이다.",
    "questionPlan": {
      "reason": "항등함수·상수함수·일대일대응의 정의와 세 조건을 결합해 함숫값을 결정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "g(x)=x에서 h(x)=3, f(2)=3을 정하고 (나),(다)로 f(4), f(1), f(3)을 확정한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등함수에서 상수함수 값을 먼저 확정하고 곱과 차 조건으로 일대일대응을 결정하는 문항이다.",
    "primaryMethod": "항등함수 $g(3)=3$으로부터 $h(x)=3, f(2)=3$을 확정한 뒤 (나), (다)로 나머지 값을 구한다.",
    "decisiveStep": "항등함수 값 $g(3)=3$에서 상수함수 $h$ 전체를 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIQUE_DETERMINE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-107",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.8,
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
    "category": "유리함수의 그래프와 계수 결정",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선",
      "그래프"
    ],
    "content": "유리함수 $f(x) = \\dfrac{ax + b}{x + c}$의 그래프가 오른쪽 그림과 같을 때, $a + b + c$의 값을 구하시오. (단, $a, b, c$는 상수) [3.8점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 210 190\" width=\"205\" height=\"185\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:11px;\"><defs><marker id=\"arr10\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L10,5 L0,9 z\" fill=\"#111\"/></marker></defs><line x1=\"10\" y1=\"145\" x2=\"195\" y2=\"145\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr10)\"/><line x1=\"110\" y1=\"180\" x2=\"110\" y2=\"12\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr10)\"/><text x=\"198\" y=\"149\" font-style=\"italic\">x</text><text x=\"104\" y=\"10\" font-style=\"italic\">y</text><text x=\"100\" y=\"157\" font-style=\"italic\">O</text><line x1=\"74.0\" y1=\"16\" x2=\"74.0\" y2=\"178\" stroke=\"#666\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"12\" y1=\"97.0\" x2=\"190\" y2=\"97.0\" stroke=\"#666\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><text x=\"71.0\" y=\"157\" text-anchor=\"end\">-2</text><text x=\"115\" y=\"93.0\">3</text><circle cx=\"110.0\" cy=\"129.0\" r=\"2.6\" fill=\"#111\"/><text x=\"115.0\" y=\"132.0\">1</text><polyline points=\"5.6,80.2 9.2,79.2 12.8,78.2 16.4,77.0 20.0,75.7 23.6,74.1 27.2,72.4 30.8,70.3 34.4,67.9 38.0,65.0 41.6,61.4 45.2,57.0 48.8,51.3 52.4,43.7 56.0,33.0 59.6,17.0\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><polyline points=\"89.3,172.3 93.8,155.2 98.3,144.4 102.8,137.0 107.3,131.6 111.8,127.5 116.3,124.2 120.8,121.6 125.3,119.5 129.8,117.6 134.3,116.1 138.8,114.8 143.3,113.6 147.8,112.6 152.3,111.7 156.8,110.9 161.3,110.2 165.8,109.5 170.3,109.0 174.8,108.4 179.3,107.9\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/></svg>",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "주어진 그래프에서 두 점근선의 방정식이 $x = -2$, $y = 3$이므로\n$-c = -2 \\implies c = 2$, $a = 3$\n즉 $f(x) = \\dfrac{3x + b}{x + 2}$이다.\n또한 그래프가 점 $(0, 1)$을 지나므로\n$f(0) = \\dfrac{b}{2} = 1 \\implies b = 2$\n따라서 $a + b + c = 3 + 2 + 2 = 7$이다.",
    "questionPlan": {
      "reason": "그래프의 점근선과 y절편을 읽어 유리함수의 미정계수 a, b, c를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점근선 x=-2, y=3에서 c=2, a=3을 구하고 점 (0,1) 대입으로 b=2를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 두 점근선 $x=-2, y=3$과 $y$절편 $(0,1)$을 읽어 미정계수를 구하는 문항이다.",
    "primaryMethod": "점근선에서 $a=3, c=2$를 구하고 지나는 점 $(0,1)$을 대입해 $b=2$를 구한다.",
    "decisiveStep": "점근선 $x=-2, y=3$을 유리함수 식의 계수와 연결하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.8,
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
      "판별식"
    ],
    "content": "무리함수 $y = \\sqrt{2x - 4}$의 그래프와 직선 $y = x + k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위가 $\\alpha \\le k < \\beta$일 때, $\\beta - \\alpha$의 값을 구하시오. [3.8점]",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "④",
    "solution": "무리함수 $y = \\sqrt{2x - 4}$의 그래프는 점 $(2, 0)$을 시작점으로 하여 오른쪽 위로 뻗어 나간다.\n(1) 직선 $y = x + k$가 점 $(2, 0)$을 지날 때:\n$0 = 2 + k \\implies k = -2$ (교점 $(2, 0), (4, 2)$로 서로 다른 두 점에서 만난다.)\n(2) 직선 $y = x + k$가 곡선 $y = \\sqrt{2x - 4}$에 접할 때:\n$\\sqrt{2x - 4} = x + k$의 양변을 제곱하여 정리하면\n$x^2 + 2(k - 1)x + k^2 + 4 = 0$\n판별식 $D/4 = (k - 1)^2 - (k^2 + 4) = -2k - 3 = 0 \\implies k = -\\dfrac{3}{2}$\n따라서 서로 다른 두 점에서 만나기 위한 범위는 $-2 \\le k < -\\dfrac{3}{2}$이므로\n$\\alpha = -2$, $\\beta = -\\dfrac{3}{2}$이고, $\\beta - \\alpha = -\\dfrac{3}{2} - (-2) = \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "reason": "무리함수 그래프와 기울기 1인 직선이 서로 다른 두 점에서 만날 k의 범위를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점 (2,0) 통과 시 k=-2와 접할 때 판별식 D=0에서 k=-3/2를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수 시작점 통과 경계와 이차방정식 판별식 접선 경계를 모두 구해 범위를 결정하는 문항이다.",
    "primaryMethod": "시작점 $(2,0)$을 지날 때의 $k=-2$와 접할 때 판별식 $D=0$의 $k=-\\frac{3}{2}$을 구한다.",
    "decisiveStep": "시작점을 지날 때는 교점이 $2$개이므로 등호가 포함됨을 판별하는 단계이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "category": "무리함수와 역함수의 접점",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "평행이동",
      "판별식"
    ],
    "content": "함수 $y = f(x)$의 그래프는 무리함수 $y = \\sqrt{3x}$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $a$만큼 평행이동한 것이다. 함수 $y = f(x)$의 그래프와 그 역함수 $y = f^{-1}(x)$의 그래프가 서로 접할 때, 상수 $a$의 값은? [3.8점]",
    "choices": [
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{7}{4}$",
      "$2$"
    ],
    "answer": "②",
    "solution": "평행이동한 함수의 식은 $f(x) = \\sqrt{3(x - 2)} + a$ ($x \\ge 2$)이다.\n$f(x)$는 증가함수이므로 $y = f(x)$와 $y = f^{-1}(x)$가 접하는 점은 직선 $y = x$ 위에 있다.\n따라서 $\\sqrt{3(x - 2)} + a = x$, 즉 $\\sqrt{3x - 6} = x - a$ ($x \\ge 2, x \\ge a$)\n양변을 제곱하여 정리하면\n$3x - 6 = x^2 - 2ax + a^2 \\iff x^2 - (2a + 3)x + a^2 + 6 = 0$\n이 이차방정식이 중근을 가져야 하므로 판별식 $D$에 대하여\n$D = (2a + 3)^2 - 4(a^2 + 6) = 12a - 15 = 0 \\implies a = \\dfrac{5}{4}$\n이때 접점의 $x$좌표는 $\\dfrac{2a + 3}{2} = \\dfrac{11}{4} > 2$이고 $\\dfrac{11}{4} > \\dfrac{5}{4}$이므로 조건을 만족시킨다.",
    "questionPlan": {
      "reason": "평행이동된 증가 무리함수와 그 역함수가 직선 y=x에서 접하도록 하는 상수 a를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=x로 연립해 제곱한 이차방정식의 판별식 D=0과 정의역 확인으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증가하는 무리함수와 역함수의 접점이 직선 $y=x$ 위에 있음을 이용해 판별식 $D=0$과 접점의 정의역 조건을 확인하는 문항이다.",
    "primaryMethod": "$f(x)$가 증가함수이므로 $f(x)=x$가 중근을 가지도록 판별식 $D=0$을 풀고 접점이 정의역에 속함을 확인한다.",
    "decisiveStep": "증가함수와 역함수의 교점이 $y=x$ 위에 있음을 적용하고 접점의 좌표를 검증하는 단계이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.8,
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
    "category": "유리함수의 거듭 합성",
    "tags": [
      "수학(하)",
      "유리함수",
      "합성함수",
      "주기성"
    ],
    "content": "유리함수 $f(x) = \\dfrac{x - 1}{x + 1}$에 대하여 $f^1 = f$, $f^{n+1} = f^n \\circ f$ ($n$은 자연수)로 정의할 때, $f^1(2) + f^2(2) + f^3(2) + \\cdots + f^{30}(2)$의 값은? [3.8점]",
    "choices": [
      "$-\\dfrac{28}{3}$",
      "$-\\dfrac{25}{3}$",
      "$-8$",
      "$-\\dfrac{22}{3}$",
      "$-7$"
    ],
    "answer": "②",
    "solution": "$x = 2$에서 함숫값을 차례로 구하면\n$f^1(2) = f(2) = \\dfrac{2 - 1}{2 + 1} = \\dfrac{1}{3}$\n$f^2(2) = f\\left(\\dfrac{1}{3}\\right) = \\dfrac{\\frac{1}{3} - 1}{\\frac{1}{3} + 1} = -\\dfrac{1}{2}$\n$f^3(2) = f\\left(-\\dfrac{1}{2}\\right) = \\dfrac{-\\frac{1}{2} - 1}{-\\frac{1}{2} + 1} = -3$\n$f^4(2) = f(-3) = \\dfrac{-3 - 1}{-3 + 1} = 2$\n$f^5(2) = f(2) = \\dfrac{1}{3}$이므로 주기가 $4$이다.\n한 주기의 합은 $\\dfrac{1}{3} - \\dfrac{1}{2} - 3 + 2 = -\\dfrac{7}{6}$이다.\n$30 = 4 \\times 7 + 2$이므로 구하는 합은\n$7 \\times \\left(-\\dfrac{7}{6}\\right) + \\dfrac{1}{3} - \\dfrac{1}{2} = -\\dfrac{49}{6} - \\dfrac{1}{6} = -\\dfrac{50}{6} = -\\dfrac{25}{3}$이다.",
    "questionPlan": {
      "reason": "유리함수의 거듭 합성이 주기 4를 가짐을 찾아 30항의 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f^1(2)부터 f^4(2)=2까지 주기 4를 확인하고 7주기+2항을 합산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 반복 합성에서 주기 $4$를 발견하여 $30$항의 합을 계산하는 문항이다.",
    "primaryMethod": "$f^1(2)$부터 차례로 계산해 주기 $4$를 찾고 한 주기의 합과 나머지 $2$항을 더한다.",
    "decisiveStep": "$f^4(2) = 2$로 되돌아와 주기가 $4$임을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3.8,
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
    "category": "삼각형의 결정 조건과 경우의 수",
    "tags": [
      "수학(하)",
      "경우의수",
      "경우분류",
      "삼각형"
    ],
    "content": "서로 다른 세 자연수 $a, b, c$ ($a > b > c$)를 세 변의 길이로 하고 둘레의 길이가 $21$인 삼각형의 개수는? [3.8점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "삼각형의 결정 조건에 의하여 가장 긴 변의 길이 $a$는 나머지 두 변의 길이의 합보다 작아야 하므로\n$a < b + c \\iff 2a < a + b + c = 21 \\iff a \\le 10$\n또한 $a > b > c \\ge 1$이고 $b + c = 21 - a$이므로 각 $a$에 따른 순서쌍 $(a, b, c)$는 다음과 같다.\n(1) $a = 10$일 때, $b + c = 11$ ($10 > b > c$): $(10, 9, 2), (10, 8, 3), (10, 7, 4), (10, 6, 5)$의 $4$개\n(2) $a = 9$일 때, $b + c = 12$ ($9 > b > c$): $(9, 8, 4), (9, 7, 5)$의 $2$개\n(3) $a = 8$일 때, $b + c = 13$ ($8 > b > c$): $(8, 7, 6)$의 $1$개\n($a \\le 7$이면 $b \\le 6, c \\le 5$이므로 $a + b + c \\le 18 < 21$이 되어 불가능하다.)\n따라서 구하는 삼각형의 개수는 $4 + 2 + 1 = 7$이다.",
    "questionPlan": {
      "reason": "세 변이 서로 다른 자연수이고 둘레가 21인 삼각형의 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "삼각형 조건 a<=10과 크기순으로 a=10, 9, 8일 때 (b, c)를 세어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 결정 조건 $2a < 21$과 엄격한 부등식 $a > b > c$를 이용해 최장변 $a$별로 세는 문항이다.",
    "primaryMethod": "$a < b+c$에서 $a \\le 10$을 얻고, $a=10, 9, 8$에 대해 $a>b>c$를 만족하는 $(b,c)$를 센다.",
    "decisiveStep": "$2a < 21$과 $a > b > c$의 상하한을 모두 적용해 누락·중복 없이 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "NONE",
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
    "points": 3.8,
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
    "category": "계단 오르기 경우의 수",
    "tags": [
      "수학(하)",
      "경우의수",
      "합의법칙"
    ],
    "content": "지민이는 한 걸음에 $1$계단 또는 $3$계단을 오를 수 있다. 지민이가 $9$개의 계단을 오르는 방법의 수는? [3.8점]",
    "choices": [
      "$19$",
      "$21$",
      "$24$",
      "$28$",
      "$31$"
    ],
    "answer": "①",
    "solution": "$n$개의 계단을 오르는 방법의 수를 $a_n$이라 하자.\n$a_1 = 1$, $a_2 = 1$, $a_3 = 2$ ($1+1+1$, $3$)이다.\n$n \\ge 4$일 때 마지막 걸음이 $1$계단인 경우($a_{n-1}$가지)와 $3$계단인 경우($a_{n-3}$가지)로 나뉘므로\n$a_n = a_{n-1} + a_{n-3}$\n차례로 계산하면\n$a_4 = a_3 + a_1 = 2 + 1 = 3$\n$a_5 = a_4 + a_2 = 3 + 1 = 4$\n$a_6 = a_5 + a_3 = 4 + 2 = 6$\n$a_7 = a_6 + a_4 = 6 + 3 = 9$\n$a_8 = a_7 + a_5 = 9 + 4 = 13$\n$a_9 = a_8 + a_6 = 13 + 6 = 19$\n따라서 구하는 방법의 수는 $19$이다.",
    "questionPlan": {
      "reason": "1계단 또는 3계단씩 9계단을 오르는 방법의 수를 점화 관계로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a_n = a_{n-1} + a_{n-3}으로 a_1~a_9를 순차 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$1$계단과 $3$계단 오르기의 마지막 걸음 분류 $a_n = a_{n-1} + a_{n-3}$을 적용하는 문항이다.",
    "primaryMethod": "마지막 걸음이 $1$계단 또는 $3$계단인 경우로 나누어 $a_n = a_{n-1} + a_{n-3}$을 순차 계산한다.",
    "decisiveStep": "$a_n = a_{n-1} + a_{n-3}$ 관계식을 세우고 초기값 $a_1, a_2, a_3$을 정확히 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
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
    "category": "합성 형태의 이차함수 최댓값",
    "tags": [
      "수학(하)",
      "함수",
      "최댓값",
      "이차함수"
    ],
    "content": "이차함수 $f(x) = x^2 - 6x + 5$에 대하여 함수 $g(x)$가 모든 실수 $x$에 대하여 $g(3x + 1) = -f(x + 2) + 4$를 만족시킨다. 함수 $g(x)$가 $x = a$에서 최댓값 $b$를 가질 때, $a + b$의 값을 구하시오. [4.3점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "④",
    "solution": "$f(t) = t^2 - 6t + 5 = (t - 3)^2 - 4$이므로 $f(t)$는 $t = 3$에서 최솟값 $-4$를 갖는다.\n따라서 $-f(x + 2) + 4$는 $x + 2 = 3$, 즉 $x = 1$일 때 최댓값 $-(-4) + 4 = 8$을 갖는다.\n이때 $g(3x + 1)$의 $x$에 $1$을 대입하면 입력값이 $3 \\times 1 + 1 = 4$가 되므로, $g(x)$는 $x = 4$에서 최댓값 $8$을 갖는다.\n(직접 식을 구하면 $t = 3x + 1$에서 $x + 2 = \\dfrac{t + 5}{3}$이므로 $g(t) = -\\left(\\dfrac{t - 4}{3}\\right)^2 + 8$이다.)\n따라서 $a = 4$, $b = 8$이므로 $a + b = 4 + 8 = 12$이다.",
    "questionPlan": {
      "reason": "합성 관계식 g(3x+1)=-f(x+2)+4에서 g(x)의 최댓값과 그때의 x좌표를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(t)의 최솟값 위치를 구해 x=1을 찾고 3x+1=4와 최댓값 8을 도출해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "안쪽 일차식 $3x+1$과 $x+2$의 대응을 혼동하지 않고 최댓값의 위치 $a=4$를 찾는 중난도 문항이다.",
    "primaryMethod": "$f(t)$의 꼭짓점 $t=3$으로부터 $x+2=3$인 $x=1$을 구하고 $3x+1=4$와 최댓값 $8$을 구한다.",
    "decisiveStep": "최댓값이 생기는 $x=1$을 $g$의 변수 $3x+1$에 대입해 $a=4$를 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_VERTEX"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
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
    "category": "구간별 함수의 일대일 조건",
    "tags": [
      "수학(하)",
      "일대일함수",
      "유리함수",
      "무리함수"
    ],
    "content": "실수 전체의 집합에서 정의된 함수<br>$$f(x) = \\begin{cases} \\dfrac{a - 2x}{x - 1} & (x > 2) \\\\ -\\sqrt{2 - x} - 3 & (x \\le 2) \\end{cases}$$<br>가 임의의 두 실수 $x_1, x_2$에 대하여 $x_1 \\ne x_2$이면 $f(x_1) \\ne f(x_2)$를 만족시킨다. 실수 $a$가 $a < 2$일 때, 가능한 $a$의 최솟값에 대하여 $a - 2f(3)$의 값을 구하시오. [4.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$x \\le 2$일 때 $f(x) = -\\sqrt{2 - x} - 3$은 $x$가 증가함에 따라 증가하는 함수이고 $f(2) = -3$이므로 치역은 $(-\\infty, -3]$이다.\n$x > 2$일 때 $f(x) = \\dfrac{-2(x - 1) + a - 2}{x - 1} = \\dfrac{a - 2}{x - 1} - 2$이다.\n$a < 2$이므로 $a - 2 < 0$이고, 따라서 $x > 2$에서 $f(x)$는 증가함수이며 치역은 $(a - 4, -2)$이다.\n함수 $f(x)$가 일대일함수가 되려면 두 구간의 치역이 서로 겹치지 않아야 하므로\n$a - 4 \\ge -3 \\implies a \\ge 1$\n따라서 가능한 $a$의 최솟값은 $a = 1$이다.\n$a = 1$일 때 $f(3) = \\dfrac{1 - 2 \\times 3}{3 - 1} = -\\dfrac{5}{2}$이므로\n$a - 2f(3) = 1 - 2 \\times \\left(-\\dfrac{5}{2}\\right) = 1 + 5 = 6$이다.",
    "questionPlan": {
      "reason": "유리함수와 무리함수로 나뉜 구간별 함수가 일대일함수가 되기 위한 조건에서 a의 최솟값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 구간 모두 증가함수일 때 치역이 겹치지 않을 조건 a-4>=-3에서 a=1을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수와 무리함수의 치역 경계를 비교해 일대일함수 조건 $a-4 \\ge -3$을 도출하는 문항이다.",
    "primaryMethod": "$x \\le 2$의 치역 $(-\\infty, -3]$과 $x>2$의 치역 $(a-4, -2)$가 겹치지 않도록 $a-4 \\ge -3$을 푼다.",
    "decisiveStep": "표준형 $\\frac{a-2}{x-1}-2$에서 $a<2$일 때 증가함을 확인하고 치역 경계를 비교하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ONE_TO_ONE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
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
    "category": "합성함수 방정식",
    "tags": [
      "수학(하)",
      "합성함수",
      "방정식",
      "경우분류"
    ],
    "content": "실수 전체의 집합에서 정의된 함수<br>$$f(x) = \\begin{cases} x + 4 & (x < 1) \\\\ x^2 - 4x + 4 & (x \\ge 1) \\end{cases}$$<br>에 대하여 $(f \\circ f)(k) = f(k)$를 만족시키는 모든 실수 $k$의 값의 합을 구하시오. [4.3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$t = f(k)$라 하면 주어진 방정식은 $f(t) = t$이다.\n(1) $t < 1$일 때: $t + 4 = t$이므로 해가 없다.\n(2) $t \\ge 1$일 때: $t^2 - 4t + 4 = t \\iff t^2 - 5t + 4 = 0 \\iff (t - 1)(t - 4) = 0$\n따라서 $t = 1$ 또는 $t = 4$이다.\n이제 $f(k) = 1$ 또는 $f(k) = 4$를 만족시키는 $k$를 구하자.\n- $k < 1$일 때: $k + 4 = 1 \\implies k = -3$, $k + 4 = 4 \\implies k = 0$ (모두 $k < 1$을 만족)\n- $k \\ge 1$일 때:\n  $k^2 - 4k + 4 = (k - 2)^2 = 1 \\implies k - 2 = \\pm 1 \\implies k = 1, 3$ (모두 $k \\ge 1$을 만족)\n  $(k - 2)^2 = 4 \\implies k - 2 = \\pm 2 \\implies k = 0, 4$ 중 $k \\ge 1$을 만족하는 것은 $k = 4$\n따라서 구하는 모든 실수 $k$의 값은 $-3, 0, 1, 3, 4$이고, 그 합은 $-3 + 0 + 1 + 3 + 4 = 5$이다.",
    "questionPlan": {
      "reason": "구간별 함수에서 f(f(k))=f(k)를 치환 t=f(k)로 2단계 풀이해 모든 실수 k의 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(t)=t의 해 t=1, 4를 구한 뒤 각 경우에 대해 f(k)=t의 해 k를 구간별로 구해 합산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 $t=f(k)$ 후 각 구간의 정의역 조건($k<1, k \\ge 1$)에 맞지 않는 무연근($k=0$)을 걸러내는 문항이다.",
    "primaryMethod": "$t=f(k)$로 치환해 $f(t)=t$의 해 $t=1, 4$를 구한 뒤 각각에 대해 $f(k)=t$를 구간별로 푼다.",
    "decisiveStep": "방정식 $f(k)=4$의 해 중 $k=0$이 $k \\ge 1$ 조건에서 탈락함을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "서로소 조건을 만족하는 집합의 분할",
    "tags": [
      "수학(하)",
      "경우의수",
      "집합",
      "서로소",
      "곱의법칙"
    ],
    "content": "집합 $A = \\{1, 2, 3, \\cdots, 9\\}$를 모든 원소가 포함되도록 서로소인 공집합이 아닌 여러 개의 부분집합으로 나누려고 한다.<div class=\"note-box\">예) $\\{1, 2, 3\\}$, $\\{4, 5, 6, 7\\}$, $\\{8, 9\\}$</div>다음 조건을 만족하도록 나누는 모든 방법의 수는? [4.5점]<div class=\"note-box\">(가) 각 부분집합 내에서 임의의 서로 다른 두 원소는 서로소이다.<br>(나) 나누려는 부분집합의 개수는 최소가 되도록 한다.</div>",
    "choices": [
      "$384$",
      "$432$",
      "$512$",
      "$576$",
      "$768$"
    ],
    "answer": "①",
    "solution": "집합 $A$의 짝수 원소 $2, 4, 6, 8$은 모두 $2$를 공약수로 가지므로 서로 다른 부분집합에 들어가야 한다. 따라서 부분집합의 최소 개수는 $4$개이다.\n$2, 4, 6, 8$이 각각 속한 $4$개의 부분집합을 순서대로 $S_2, S_4, S_6, S_8$이라 하자.\n(1) $3$의 배수인 홀수 $3, 9$의 배치: $6 \\in S_6$이므로 $3, 9$는 $S_6$에 들어갈 수 없고, $3$과 $9$도 같은 집합에 들어갈 수 없다. 따라서 $S_2, S_4, S_8$ 중 서로 다른 두 집합에 $3, 9$를 배치하는 경우의 수는 ${}_3\\mathrm{P}_2 = 3 \\times 2 = 6$가지이다.\n(2) 나머지 원소 $1, 5, 7$의 배치: $1, 5, 7$은 $A$의 다른 모든 원소와 서로소이므로 각각 $4$개의 부분집합 $S_2, S_4, S_6, S_8$ 중 어느 곳에 들어가도 조건 (가)를 만족시킨다. 따라서 경우의 수는 $4^3 = 64$가지이다.\n곱의 법칙에 의하여 구하는 방법의 수는 $6 \\times 64 = 384$이다.",
    "questionPlan": {
      "reason": "집합 {1..9}를 최소 개수의 서로소 부분집합들로 분할하는 경우의 수를 소인수 충돌로 세는 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 4개로부터 최소 4개 집합을 확정한 뒤 3, 9와 1, 5, 7을 순차 배치해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 $4$개로 최소 집합 수 $4$를 정한 뒤 $3$의 배수와 서로소 원소를 단계별로 배치하는 심화 문항이다.",
    "primaryMethod": "짝수 $\\{2,4,6,8\\}$로 $4$개의 구별되는 집합을 정한 뒤 $3, 9$를 ${}_3\\mathrm{P}_2$로, $1, 5, 7$을 $4^3$으로 배치한다.",
    "decisiveStep": "소인수 $2$와 $3$의 충돌 관계를 파악해 $3, 9$가 $S_6$을 피해 들어가야 함을 짚는 단계이다.",
    "crossConceptKeys": [
      "CC_NUMBER_THEORY_COUNTING"
    ],
    "conditionKeys": [
      "COND_COPRIME_PARTITION"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.3,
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
    "category": "배수 판정과 자연수 만들기",
    "tags": [
      "수학(하)",
      "경우의수",
      "순열",
      "3의배수"
    ],
    "content": "$0, 1, 2, 3, 4, 5, 6$의 $7$개의 숫자 중에서 서로 다른 $3$개의 숫자를 택하여 세 자리의 자연수를 만들 때, $3$의 배수인 자연수의 개수는? [4.3점]",
    "choices": [
      "$60$",
      "$64$",
      "$68$",
      "$72$",
      "$76$"
    ],
    "answer": "③",
    "solution": "세 자리 자연수가 $3$의 배수이려면 각 자리 숫자의 합이 $3$의 배수여야 한다.\n$7$개의 숫자를 $3$으로 나눈 나머지에 따라 분류하면 다음과 같다.\n- 나머지 $0$: $\\{0, 3, 6\\}$ ($3$개)\n- 나머지 $1$: $\\{1, 4\\}$ ($2$개)\n- 나머지 $2$: $\\{2, 5\\}$ ($2$개)\n서로 다른 $3$개의 숫자의 합이 $3$의 배수가 되는 조합은 다음과 같다.\n(1) 나머지가 모두 $0$인 경우: $\\{0, 3, 6\\}$ ($1$쌍) $\\to 0$이 포함되므로 $2 \\times 2 \\times 1 = 4$개\n(2) 나머지가 $0, 1, 2$에서 하나씩 뽑는 경우: 총 $3 \\times 2 \\times 2 = 12$쌍\n- $0$을 포함하는 경우($1 \\times 2 \\times 2 = 4$쌍): 각각 $2 \\times 2 \\times 1 = 4$개씩이므로 $4 \\times 4 = 16$개\n- $0$을 포함하지 않는 경우($2 \\times 2 \\times 2 = 8$쌍): 각각 $3! = 6$개씩이므로 $8 \\times 6 = 48$개\n따라서 구하는 $3$의 배수의 개수는 $4 + 16 + 48 = 68$이다.",
    "questionPlan": {
      "reason": "0~6 중 서로 다른 3개 숫자로 3의 배수인 세 자리 자연수를 만드는 경우의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "mod 3 나머지로 분류하고 0 포함 여부를 구분하여 배열 개수를 합산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "숫자를 $3$으로 나눈 나머지로 분류하고 백의 자리에 $0$이 올 수 없는 제약을 분리해 세는 문항이다.",
    "primaryMethod": "$3$으로 나눈 나머지 분류 $\\{0,3,6\\}, \\{1,4\\}, \\{2,5\\}$에서 합이 $3$의 배수인 조합을 $0$ 포함 여부로 나누어 배열한다.",
    "decisiveStep": "$0$을 포함하는 조합과 포함하지 않는 조합을 구분해 배열 수를 계산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ZERO_LEADING",
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "같은 것과 다른 것의 혼합 분배",
    "tags": [
      "수학(하)",
      "조합",
      "순열",
      "경우분류"
    ],
    "content": "똑같은 딸기맛 사탕 $4$개와 서로 다른 $4$종류의 쿠키(초코, 녹차, 버터, 아몬드) 각 $1$개씩 총 $8$개의 간식이 있다. $4$명의 학생 $A, B, C, D$에게 각각 $2$개씩 나누어 줄 때, 초코 쿠키와 녹차 쿠키를 서로 다른 학생이 받도록 나누어 주는 방법의 수는? [4.3점]",
    "choices": [
      "$144$",
      "$168$",
      "$180$",
      "$192$",
      "$204$"
    ],
    "answer": "②",
    "solution": "$4$명의 학생에게 똑같은 사탕 $4$개를 각각 $2$개 이하씩 나누어 주는 경우로 나누자.\n(1) 사탕을 $(2, 2, 0, 0)$으로 나누어 주는 경우:\n사탕 $2$개를 받을 학생 $2$명을 고르는 경우의 수는 ${}_4\\mathrm{C}_2 = 6$가지이다.\n남은 학생 $2$명에게 쿠키 $4$개를 $2$개씩 주어야 하는데, 초코 쿠키와 녹차 쿠키를 서로 다른 학생이 받으려면 두 쿠키를 받을 학생을 순서대로 정하는 $2$가지와 남은 버터·아몬드 쿠키를 배정하는 $2$가지로 $2 \\times 2 = 4$가지이다.\n따라서 $6 \\times 4 = 24$가지이다.\n(2) 사탕을 $(2, 1, 1, 0)$으로 나누어 주는 경우:\n사탕 $2$개 받을 학생 $1$명, $1$개 받을 학생 $2$명을 정하는 경우의 수는 $4 \\times {}_3\\mathrm{C}_2 = 12$가지이다.\n쿠키 $4$개를 각각 $0, 1, 1, 2$개씩 나누어 주는 전체 경우의 수 ${}_4\\mathrm{C}_2 \\times {}_2\\mathrm{C}_1 \\times 1 = 12$가지 중에서, 초코 쿠키와 녹차 쿠키를 모두 $2$개 받는 학생에게 주는 경우($1 \\times 2! = 2$가지)를 제외하면 $12 - 2 = 10$가지이다.\n따라서 $12 \\times 10 = 120$가지이다.\n(3) 사탕을 $(1, 1, 1, 1)$로 나누어 주는 경우:\n사탕을 나누는 방법은 $1$가지이고, $4$명에게 쿠키를 $1$개씩 주므로 초코·녹차 쿠키는 항상 다른 학생이 받는다. 경우의 수는 $4! = 24$가지이다.\n(1), (2), (3)에 의하여 구하는 방법의 수는 $24 + 120 + 24 = 168$이다.",
    "questionPlan": {
      "reason": "동일 사탕 4개와 서로 다른 쿠키 4개를 4명에게 2개씩 분배할 때 특정 두 쿠키가 다른 학생에게 가도록 세는 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "사탕의 개수 분할 (2,2,0,0), (2,1,1,0), (1,1,1,1)별로 쿠키 분배에서 금지 경우를 제외해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동일 사탕 분배의 분할 유형 $3$가지에 따라 서로 다른 쿠키의 제한 조건(여사건)을 결합하는 심화 문항이다.",
    "primaryMethod": "사탕 $4$개의 분할 유형 $(2,2,0,0), (2,1,1,0), (1,1,1,1)$별로 나눈 뒤 두 쿠키가 같은 학생에게 가는 경우를 제외한다.",
    "decisiveStep": "사탕 분배가 $(2,1,1,0)$일 때 쿠키를 $2$개 받는 학생 $1$명에게 두 쿠키가 몰리는 $2$가지를 빼는 단계이다.",
    "crossConceptKeys": [
      "CC_INCLUSION_EXCLUSION_COUNT"
    ],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10.0,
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
    "category": "무리함수 위의 점과 삼각형 넓이",
    "tags": [
      "수학(하)",
      "무리함수",
      "좌표",
      "삼각형넓이"
    ],
    "content": "<서술형 1><br>함수 $y = 4\\sqrt{x}$의 그래프 위의 점 $A(t, 4\\sqrt{t})$ ($t > 0$)를 지나고 $x$축, $y$축에 각각 평행한 직선이 함수 $y = \\sqrt{x}$의 그래프와 만나는 점을 각각 $C, B$라 하자. [총 10점]<br>(1) 두 점 $B, C$의 좌표를 $t$를 사용하여 나타내시오. [3점]<br>(2) $\\overline{AB} : \\overline{AC} = 1 : 5$일 때, 직각삼각형 $ABC$의 넓이를 구하시오. [7점]",
    "choices": [],
    "answer": "(1) $B(t, \\sqrt{t})$, $C(16t, 4\\sqrt{t})$ / (2) $\\dfrac{45}{2}$",
    "solution": "(1) 점 $B$는 점 $A(t, 4\\sqrt{t})$를 지나고 $y$축에 평행한 직선 $x = t$와 $y = \\sqrt{x}$의 교점이므로 $B(t, \\sqrt{t})$이다.\n점 $C$는 점 $A$를 지나고 $x$축에 평행한 직선 $y = 4\\sqrt{t}$와 $y = \\sqrt{x}$의 교점이므로 $\\sqrt{x} = 4\\sqrt{t}$에서 $x = 16t$이다. 따라서 $C(16t, 4\\sqrt{t})$이다.\n(2) $t > 0$이므로\n$\\overline{AB} = 4\\sqrt{t} - \\sqrt{t} = 3\\sqrt{t}$\n$\\overline{AC} = 16t - t = 15t$\n$\\overline{AB} : \\overline{AC} = 1 : 5$에서 $\\overline{AC} = 5\\overline{AB}$이므로\n$15t = 5 \\times 3\\sqrt{t} \\iff 15t = 15\\sqrt{t}$\n$t > 0$이므로 양변을 $15\\sqrt{t}$로 나누면 $\\sqrt{t} = 1$, 즉 $t = 1$이다.\n따라서 $\\overline{AB} = 3$, $\\overline{AC} = 15$이므로 직각삼각형 $ABC$의 넓이는\n$\\dfrac{1}{2} \\times \\overline{AB} \\times \\overline{AC} = \\dfrac{1}{2} \\times 3 \\times 15 = \\dfrac{45}{2}$이다.",
    "questionPlan": {
      "reason": "두 무리함수 y=4sqrt(x)와 y=sqrt(x) 사이의 축에 평행한 선분 길이 비로 직각삼각형 넓이를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "B, C의 좌표를 t로 나타낸 뒤 비례식 15t=15sqrt(t)에서 t=1을 구해 넓이를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 좌표를 매개변수 $t$로 표현해 선분 비례 방정식을 세우고 넓이를 구하는 서술형 문항이다.",
    "primaryMethod": "축에 평행한 조건으로 $B(t,\\sqrt{t}), C(16t,4\\sqrt{t})$를 구한 뒤 $\\overline{AC}=5\\overline{AB}$에서 $t=1$을 구한다.",
    "decisiveStep": "$y=4\\sqrt{t}$를 $y=\\sqrt{x}$에 대입해 $C$의 $x$좌표가 $16t$임을 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_DISTANCE_AREA_SYNTHESIS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-115",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 10.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "조건을 만족시키는 함수의 개수",
    "tags": [
      "수학(하)",
      "함수의개수",
      "순열",
      "조합",
      "여사건"
    ],
    "content": "<서술형 2><br>두 집합 $X = \\{1, 2, 3, 4\\}$, $Y = \\{1, 2, 3, 4, 5, 6\\}$에 대하여 $X$에서 $Y$로의 함수 $f$ 중 다음 조건을 만족시키는 함수의 개수를 각각 구하시오. [총 10점]<br>(단, (1), (2), (3), (4)는 서로 독립인 문제이다.)<br>(1) 일대일함수의 개수 [2점]<br>(2) 임의의 $a, b \\in X$에 대하여 $a < b$이면 $f(a) < f(b)$를 만족시키는 함수의 개수 [2점]<br>(3) $f(1)f(2)f(3)f(4)$의 값이 짝수인 함수의 개수 [3점]<br>(4) $f(1) + f(2) + f(3) + f(4)$의 값이 짝수인 함수의 개수 [3점]",
    "choices": [],
    "answer": "(1) $360$ / (2) $15$ / (3) $1215$ / (4) $648$",
    "solution": "(1) $X$의 원소 $4$개에 $Y$의 서로 다른 원소 $4$개를 순서 있게 대응시키는 경우의 수이므로\n${}_6\\mathrm{P}_4 = 6 \\times 5 \\times 4 \\times 3 = 360$\n(2) $Y$의 원소 $6$개 중 $4$개를 택하면 크기순으로 유일하게 대응되므로\n${}_6\\mathrm{C}_4 = {}_6\\mathrm{C}_2 = \\dfrac{6 \\times 5}{2} = 15$\n(3) 곱이 짝수인 경우의 수는 전체 함수의 개수에서 모두 홀수인 경우를 뺀 것과 같다. $Y$의 홀수는 $\\{1, 3, 5\\}$의 $3$개이므로\n$6^4 - 3^4 = 1296 - 81 = 1215$\n(4) $Y$에는 짝수 $3$개($2, 4, 6$)와 홀수 $3$개($1, 3, 5$)가 있다. 네 함숫값의 합이 짝수이려면 홀수인 함숫값의 개수가 $0$개, $2$개, $4$개이어야 한다.\n- 홀수가 $0$개(모두 짝수): $3^4 = 81$\n- 홀수가 $2$개: ${}_4\\mathrm{C}_2 \\times 3^2 \\times 3^2 = 6 \\times 81 = 486$\n- 홀수가 $4$개(모두 홀수): $3^4 = 81$\n따라서 구하는 함수의 개수는 $81 + 486 + 81 = 648$이다.",
    "questionPlan": {
      "reason": "정의역 4원소, 공역 6원소에서 일대일·단조증가·곱의 짝수·합의 짝수 조건의 함수 개수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(1) 6P4=360, (2) 6C4=15, (3) 6^4-3^4=1215, (4) 홀수 0·2·4개 분류 648로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열·조합·여사건·홀짝성 경우분류 $4$가지 함수의 개수 유형을 한 세트로 묻는 서술형 문항이다.",
    "primaryMethod": "(1) 순열 ${}_6\\mathrm{P}_4$, (2) 조합 ${}_6\\mathrm{C}_4$, (3) 여사건 $6^4-3^4$, (4) 홀수 개수($0,2,4$) 분류로 각각 센다.",
    "decisiveStep": "(4)에서 네 수의 합이 짝수일 조건을 홀수 개수가 짝수($0, 2, 4$)인 경우로 분류하는 단계이다.",
    "crossConceptKeys": [
      "CC_PARITY_CASE_SPLIT"
    ],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  }
];
