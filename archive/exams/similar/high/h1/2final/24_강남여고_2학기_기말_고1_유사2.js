window.examTitle = "24_강남여고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2024 강남여고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "24_강남여고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/24_강남여고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    4,
    1,
    5,
    3,
    1,
    4,
    2,
    5,
    3,
    5,
    2,
    1,
    4,
    3,
    2,
    5,
    3,
    1,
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
    "points": 2.9,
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
    "category": "유리식의 뜻과 구분",
    "tags": [
      "수학(하)",
      "유리식",
      "분수식"
    ],
    "content": "다음 식 중 다항식이 아닌 유리식(분수식)인 것은? [2.9점]",
    "choices": [
      "$\\dfrac{x^2-3x+1}{4}$",
      "$\\dfrac{2x-1}{x+3}$",
      "$\\sqrt{3x+1}$",
      "$\\dfrac{1}{2}y^2-y+5$",
      "$\\sqrt{x^2+4}$"
    ],
    "answer": "②",
    "solution": "유리식은 다항식과 분수식으로 구분되며, 다항식이 아닌 유리식(분수식)은 분모에 $0$이 아닌 다항식(문자)이 포함된 식이다.\n①, ④는 분모가 상수이므로 다항식이고, ③, ⑤는 근호 안에 문자가 있으므로 무리식이다.\n따라서 분모에 $x+3$이 있는 ② $\\dfrac{2x-1}{x+3}$이 다항식이 아닌 유리식이다.",
    "questionPlan": {
      "reason": "다항식, 분수식, 무리식을 구분하여 다항식이 아닌 유리식을 고르는 개념 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 선택지의 분모와 근호 포함 여부를 판별해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순히 유리식이 아닌 것을 고르던 기존 문항에서 다항식·분수식·무리식의 분류 기준을 정확히 묻는 문항으로 변형하였다.",
    "primaryMethod": "분모에 문자가 포함되고 근호 안에 문자가 없는 분수식을 찾는다.",
    "decisiveStep": "상수 분모인 ①, ④를 다항식으로, 근호 안 문자가 있는 ③, ⑤를 무리식으로 걸러내는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL_EXPR"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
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
    "content": "무리함수 $y=\\sqrt{8-2x}-1$의 정의역이 $\\{x \\mid x \\le a\\}$, 치역이 $\\{y \\mid y \\ge b\\}$일 때, $a+b$의 값은? [3점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "근호 안의 식의 값이 $0$ 이상이어야 하므로\n$8-2x \\ge 0 \\implies x \\le 4$\n따라서 정의역은 $\\{x \\mid x \\le 4\\}$이므로 $a=4$이다.\n또한 $\\sqrt{8-2x} \\ge 0$이므로 $y=\\sqrt{8-2x}-1 \\ge -1$이다.\n따라서 치역은 $\\{y \\mid y \\ge -1\\}$이므로 $b=-1$이다.\n그러므로 $a+b=4+(-1)=3$이다.",
    "questionPlan": {
      "reason": "무리함수의 정의역과 치역의 경계값을 구해 합을 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근호 안 부등식과 제곱근의 부호를 이용해 $a, b$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역과 치역의 경계값 $a, b$를 구해 $a+b$를 계산하도록 수치와 질문을 재구성한 문항이다.",
    "primaryMethod": "$8-2x \\ge 0$에서 $a=4$, $\\sqrt{8-2x} \\ge 0$에서 $b=-1$을 구한다.",
    "decisiveStep": "부등호 방향을 정확히 판별하여 $x \\le 4$와 $y \\ge -1$을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RADICAND_NONNEG"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-117",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.1,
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
    "category": "순열의 수",
    "tags": [
      "수학(하)",
      "순열"
    ],
    "content": "일렬로 놓인 서로 다른 $6$개의 전시 부스 중 양 끝의 $2$개 부스를 제외한 나머지 부스에 서로 다른 $3$개의 동아리 작품을 한 부스에 최대 $1$개씩 배치하는 경우의 수는? [3.1점]",
    "choices": [
      "$24$",
      "$36$",
      "$48$",
      "$60$",
      "$120$"
    ],
    "answer": "①",
    "solution": "양 끝의 $2$개 부스를 제외하면 작품을 배치할 수 있는 서로 다른 부스는 $6-2=4$개이다.\n서로 다른 $4$개의 부스에 서로 다른 $3$개의 작품을 한 부스에 최대 $1$개씩 배치하는 경우의 수는\n${}_4P_3 = 4 \\times 3 \\times 2 = 24$이다.",
    "questionPlan": {
      "reason": "양 끝 부스 제외 조건을 적용한 뒤 순열의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "배치 가능한 부스 수 $4$를 확인하고 ${}_4P_3$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 대입형 순열 문제에 양 끝 제외 조건을 결합해 배치 대상의 개수를 먼저 파악하게 만든 문항이다.",
    "primaryMethod": "양 끝 $2$개를 제외한 $4$개의 부스에 $3$개의 작품을 일렬로 배치하므로 ${}_4P_3$을 계산한다.",
    "decisiveStep": "실제 선택 가능한 부스가 $6$개가 아니라 $4$개임을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_OBJECTS"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.2,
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
    "category": "조합의 수",
    "tags": [
      "수학(하)",
      "조합"
    ],
    "content": "서로 다른 $8$개의 사물함 중 $1$번 사물함을 반드시 포함하여 같은 종류의 자물쇠 $3$개를 서로 다른 사물함에 $1$개씩 채우는 방법의 수는? [3.2점]",
    "choices": [
      "$7$",
      "$14$",
      "$15$",
      "$18$",
      "$21$"
    ],
    "answer": "⑤",
    "solution": "$1$번 사물함에는 자물쇠를 반드시 채워야 하므로, 나머지 $7$개의 사물함 중에서 자물쇠를 채울 $2$개의 사물함을 선택하면 된다.\n자물쇠는 모두 같은 종류이므로 구하는 방법의 수는\n${}_7C_2 = \\dfrac{7 \\times 6}{2 \\times 1} = 21$이다.",
    "questionPlan": {
      "reason": "특정 원소 1개를 반드시 포함하는 조합의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지 $7$개에서 $2$개를 뽑는 ${}_7C_2$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 조합 계산에서 특정 사물함 1개를 먼저 고정하는 조건을 추가한 문항이다.",
    "primaryMethod": "$1$번 사물함을 미리 선택하고 나머지 $7$개 중 $2$개를 고르는 ${}_7C_2$를 계산한다.",
    "decisiveStep": "같은 종류의 자물쇠이므로 순서 없이 $2$개만 선택하면 됨을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FIXED_ELEMENT"
    ],
    "integrationPattern": "DIRECT",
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
    "points": 3.4,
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
    "content": "유리함수 $y=\\dfrac{ax+7}{2x-4}$의 그래프의 두 점근선의 교점의 좌표가 $(b, 3)$일 때, $a+b$의 값은? (단, $a, b$는 상수) [3.4점]",
    "choices": [
      "$5$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "유리함수 $y=\\dfrac{ax+7}{2x-4}$의 분모를 $0$으로 하는 $x$의 값은 $2x-4=0$에서 $x=2$이므로 수직 점근선은 $x=2$이다.\n또한 $x$의 계수의 비에서 수평 점근선은 $y=\\dfrac{a}{2}$이다.\n두 점근선의 교점이 $(b, 3)$이므로 $b=2$, $\\dfrac{a}{2}=3$에서 $a=6$이다.\n($x=2$일 때 분자 $6(2)+7=19 \\ne 0$이므로 성립한다.)\n따라서 $a+b=6+2=8$이다.",
    "questionPlan": {
      "reason": "유리함수의 점근선의 교점 좌표를 이용해 미정계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모가 $0$이 되는 $x$와 계수의 비로 두 점근선을 구해 $a, b$를 찾는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선을 직접 구하던 문항을 점근선의 교점 좌표에서 미정계수 $a, b$를 역추적하는 형태로 발전시켰다.",
    "primaryMethod": "분모 $2x-4=0$에서 $b=2$, 계수의 비 $\\dfrac{a}{2}=3$에서 $a=6$을 구한다.",
    "decisiveStep": "$x$의 계수가 $1$이 아닌 $2$임에 유의하여 수평 점근선을 $y=\\dfrac{a}{2}$로 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE_INTERSECTION"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-110",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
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
    "category": "무리함수의 평행이동",
    "tags": [
      "수학(하)",
      "무리함수",
      "평행이동"
    ],
    "content": "무리함수 $y=\\sqrt{4x-8}+3$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 $y=\\sqrt{4x+12}-2$의 그래프와 일치하였다. 이때 $m+n$의 값은? [3.5점]",
    "choices": [
      "$-10$",
      "$-6$",
      "$-4$",
      "$0$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$y=\\sqrt{4x-8}+3 = \\sqrt{4(x-2)}+3$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하면\n$y=\\sqrt{4(x-m-2)}+3+n = \\sqrt{4x-4m-8}+3+n$이다.\n이 식이 $y=\\sqrt{4x+12}-2$와 일치하므로\n$-4m-8=12 \\implies -4m=20 \\implies m=-5$\n$3+n=-2 \\implies n=-5$\n따라서 $m+n=-5+(-5)=-10$이다.",
    "questionPlan": {
      "reason": "두 무리함수의 식으로부터 평행이동량 $m, n$을 역산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점의 좌표 비교 또는 평행이동 대입 후 계수 비교로 $m, n$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 결과를 구하던 기존 문항에서 평행이동된 두 식 사이의 이동량 $m, n$을 구하도록 역발상화하였다.",
    "primaryMethod": "두 그래프의 시작점 $(2, 3)$과 $(-3, -2)$를 비교하거나 식을 평행이동해 계수를 비교한다.",
    "decisiveStep": "$x$의 계수 $4$로 묶어 시작점의 $x$좌표 변화가 $-3-2=-5$임을 정확히 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GRAPH_TRANSLATION"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-116",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.7,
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
    "category": "합의 법칙과 경우의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "합의 법칙"
    ],
    "content": "서로 다른 두 개의 주사위 $A, B$를 동시에 던져 나온 눈의 수를 각각 $a, b$라 할 때, $a+b$가 $5$의 배수이거나 $ab=12$인 경우의 수는? [3.7점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "④",
    "solution": "(i) $a+b$가 $5$의 배수인 경우는 $a+b=5$ 또는 $a+b=10$이다.\n- $a+b=5$: $(1,4), (2,3), (3,2), (4,1)$의 $4$가지\n- $a+b=10$: $(4,6), (5,5), (6,4)$의 $3$가지\n따라서 $4+3=7$가지이다.\n(ii) $ab=12$인 경우는 $(2,6), (3,4), (4,3), (6,2)$의 $4$가지이다.\n이때 $ab=12$인 네 순서쌍의 합은 각각 $8, 7, 7, 8$이므로 $a+b$가 $5$의 배수인 경우와 동시에 일어나는 경우는 없다.\n따라서 구하는 경우의 수는 $7+4=11$이다.",
    "questionPlan": {
      "reason": "합 조건과 곱 조건을 합사건으로 묶어 중복 여부를 확인하는 경우의 수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 사건의 순서쌍을 나열하고 교집합이 공집합임을 확인해 합한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 합 범위를 세던 문항에서 합이 $5$의 배수인 사건과 곱이 $12$인 사건의 합사건을 구하도록 구조를 발전시켰다.",
    "primaryMethod": "$a+b=5, 10$인 순서쌍과 $ab=12$인 순서쌍을 구하고 교집합 여부를 확인한다.",
    "decisiveStep": "두 사건이 동시에 일어나는 순서쌍이 없음을 직접 대조하여 중복 계산을 방지하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INCLUSION_EXCLUSION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "제한 조건이 있는 일대일대응",
    "tags": [
      "수학(하)",
      "순열",
      "일대일대응"
    ],
    "content": "집합 $X=\\{1,2,3,4,5\\}$에 대하여 일대일대응 $f: X \\to X$ 중에서 $f(1) \\ne 1$이고 $f(2) \\ne 2$인 함수 $f$의 개수는? [3.8점]",
    "choices": [
      "$72$",
      "$78$",
      "$84$",
      "$90$",
      "$96$"
    ],
    "answer": "②",
    "solution": "집합 $X$에서 $X$로의 전체 일대일대응의 개수는 $5!=120$이다.\n- $f(1)=1$인 일대일대응의 개수는 $4!=24$\n- $f(2)=2$인 일대일대응의 개수는 $4!=24$\n- $f(1)=1$이고 $f(2)=2$인 일대일대응의 개수는 $3!=6$\n포함·배제의 원리에 의해 $f(1)=1$ 또는 $f(2)=2$인 함수의 개수는 $24+24-6=42$이다.\n따라서 $f(1) \\ne 1$이고 $f(2) \\ne 2$인 함수 $f$의 개수는 $120-42=78$이다.",
    "questionPlan": {
      "reason": "두 개의 고정점 제한 조건을 여사건과 포함배제로 푸는 일대일대응 개수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$5!$에서 $f(1)=1$ 또는 $f(2)=2$인 경우의 수 $4!+4!-3!$을 뺀다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1개 함숫값만 제한하던 기존 문항에서 2개 함숫값 $f(1) \\ne 1, f(2) \\ne 2$를 동시에 제한해 포함배제를 적용하게 발전시켰다.",
    "primaryMethod": "전체 $5!$에서 $f(1)=1$ 또는 $f(2)=2$인 경우 $4!+4!-3!$을 뺀다.",
    "decisiveStep": "여사건 $f(1)=1$ 또는 $f(2)=2$의 개수에서 교집합 $3!$을 빼는 단계이다.",
    "crossConceptKeys": [
      "CC_BIJECTION_PERM"
    ],
    "conditionKeys": [
      "COND_INCLUSION_EXCLUSION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.9,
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
    "category": "유리함수의 그래프와 식",
    "tags": [
      "수학(하)",
      "유리함수",
      "그래프"
    ],
    "content": "유리함수 $y=\\dfrac{k}{x+a}+b$의 그래프가 다음 그림과 같을 때, 상수 $a, b, k$의 합 $a+b+k$의 값은? [3.9점]<br><svg viewBox=\"0 0 220 200\" width=\"210\" height=\"190\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"15\" y1=\"95\" x2=\"205\" y2=\"95\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"90\" y1=\"15\" x2=\"90\" y2=\"185\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"198\" y=\"89\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"95\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"79\" y=\"107\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"130\" y1=\"18\" x2=\"130\" y2=\"182\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"18\" y1=\"115\" x2=\"202\" y2=\"115\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"133\" y=\"107\" font-size=\"10\" fill=\"#0f172a\">2</text><text x=\"72\" y=\"119\" font-size=\"10\" fill=\"#0f172a\">-1</text><text x=\"95\" y=\"73\" font-size=\"10\" fill=\"#0f172a\">1</text><circle cx=\"90\" cy=\"75\" r=\"2.5\" fill=\"#2563eb\"/><path d=\"M 20 105 Q 85 92 123 20\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M 136 180 Q 142 124 202 121\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/></svg>",
    "choices": [
      "$-1$",
      "$-3$",
      "$-5$",
      "$-6$",
      "$-7$"
    ],
    "answer": "⑤",
    "solution": "주어진 그래프의 두 점근선이 $x=2$, $y=-1$이므로\n$y=\\dfrac{k}{x-2}-1$이다. 따라서 $a=-2$, $b=-1$이다.\n또한 그래프가 점 $(0, 1)$을 지나므로 대입하면\n$1=\\dfrac{k}{0-2}-1 \\implies 2=-\\dfrac{k}{2} \\implies k=-4$\n따라서 $a+b+k=(-2)+(-1)+(-4)=-7$이다.",
    "questionPlan": {
      "reason": "그래프의 점근선과 $y$절편을 읽어 유리함수의 식을 완성하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점근선에서 $a, b$를 구하고 정점 $(0,1)$ 대입으로 $k$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선과 $y$절편이 모두 음수·양수로 엇갈린 그래프를 제시하여 부호 실수를 점검하도록 구성한 문항이다.",
    "primaryMethod": "점근선 $x=2, y=-1$로부터 $a=-2, b=-1$을 구한 뒤 $(0,1)$을 대입해 $k$를 찾는다.",
    "decisiveStep": "분모 $x+a=0$의 근이 $x=2$이므로 $a=-2$임을 부호에 주의해 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GRAPH_READ"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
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
    "category": "무리식의 계산",
    "tags": [
      "수학(하)",
      "무리식",
      "이중근호"
    ],
    "content": "$x=4+\\sqrt{15}$일 때, $\\dfrac{\\sqrt{x}+1}{\\sqrt{x}-1}-\\dfrac{\\sqrt{x}-1}{\\sqrt{x}+1}$의 값은? [4점]",
    "choices": [
      "$\\dfrac{\\sqrt{6}}{3}$",
      "$\\dfrac{\\sqrt{6}}{2}$",
      "$\\dfrac{2\\sqrt{6}}{3}$",
      "$\\sqrt{6}$",
      "$\\dfrac{4\\sqrt{6}}{3}$"
    ],
    "answer": "③",
    "solution": "주어진 식을 통분하여 정리하면\n$\\dfrac{(\\sqrt{x}+1)^2-(\\sqrt{x}-1)^2}{(\\sqrt{x}-1)(\\sqrt{x}+1)} = \\dfrac{4\\sqrt{x}}{x-1}$이다.\n한편 $x=4+\\sqrt{15}=\\dfrac{8+2\\sqrt{15}}{2}=\\dfrac{(\\sqrt{5}+\\sqrt{3})^2}{2}$이므로\n$\\sqrt{x}=\\dfrac{\\sqrt{5}+\\sqrt{3}}{\\sqrt{2}}$이고, $x-1=3+\\sqrt{15}=\\sqrt{3}(\\sqrt{3}+\\sqrt{5})$이다.\n따라서 구하는 값은\n$\\dfrac{4\\sqrt{x}}{x-1} = \\dfrac{4 \\cdot \\frac{\\sqrt{5}+\\sqrt{3}}{\\sqrt{2}}}{\\sqrt{3}(\\sqrt{5}+\\sqrt{3})} = \\dfrac{4}{\\sqrt{6}} = \\dfrac{2\\sqrt{6}}{3}$이다.",
    "questionPlan": {
      "reason": "분수 형태의 무리식을 통분한 뒤 $x=4+\\sqrt{15}$의 제곱근을 구해 약분하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분 후 $\\sqrt{x}=\\frac{\\sqrt{5}+\\sqrt{3}}{\\sqrt{2}}$와 $x-1=\\sqrt{3}(\\sqrt{5}+\\sqrt{3})$의 공통인수를 약분한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합 대신 차를 계산하고, $x$의 제곱근을 완전제곱꼴로 변형해 공통인수 $\\sqrt{5}+\\sqrt{3}$을 약분하도록 발전시켰다.",
    "primaryMethod": "식을 $\\dfrac{4\\sqrt{x}}{x-1}$로 통분하고 $x=\\dfrac{(\\sqrt{5}+\\sqrt{3})^2}{2}$을 이용해 약분한다.",
    "decisiveStep": "$4+\\sqrt{15}=\\dfrac{(\\sqrt{5}+\\sqrt{3})^2}{2}$로 변형하여 $\\sqrt{x}$를 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONALIZE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-115",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "category": "자연수의 개수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "곱의 법칙"
    ],
    "content": "세 자리 자연수 중에서 각 자리의 숫자가 모두 다르고, 백의 자리의 수는 $12$의 약수이며 일의 자리의 수는 짝수인 자연수의 개수는? [4.1점]",
    "choices": [
      "$144$",
      "$152$",
      "$160$",
      "$168$",
      "$176$"
    ],
    "answer": "⑤",
    "solution": "백의 자리의 수는 한 자리인 $12$의 약수이므로 $\\{1, 2, 3, 4, 6\\}$ 중 하나이고, 일의 자리의 수는 짝수 $\\{0, 2, 4, 6, 8\\}$ 중 하나이다.\n각 자리의 숫자가 모두 달라야 하므로 백의 자리 숫자의 홀짝성에 따라 나눈다.\n(i) 백의 자리가 홀수 $\\{1, 3\\}$ ($2$개)인 경우:\n일의 자리는 $\\{0, 2, 4, 6, 8\\}$ 모두 가능하므로 $5$가지, 십의 자리는 나머지 $8$가지이다. $\\implies 2 \\times 5 \\times 8 = 80$\n(ii) 백의 자리가 짝수 $\\{2, 4, 6\\}$ ($3$개)인 경우:\n일의 자리는 백의 자리 숫자를 제외한 $4$가지, 십의 자리는 나머지 $8$가지이다. $\\implies 3 \\times 4 \\times 8 = 96$\n따라서 구하는 자연수의 개수는 $80+96=176$이다.",
    "questionPlan": {
      "reason": "자리수 조건에 '각 자리 숫자가 모두 다르다'는 제약을 추가해 경우를 분류하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "백의 자리 숫자가 홀수일 때와 짝수일 때로 나누어 곱의 법칙을 적용한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 곱의 법칙 문제에 '각 자리 숫자가 모두 다르다'는 조건을 추가해 백의 자리 홀짝 분류가 필요하도록 발전시켰다.",
    "primaryMethod": "백의 자리 숫자($1,2,3,4,6$)를 홀수와 짝수로 분류해 일의 자리($0,2,4,6,8$)와의 중복을 피한다.",
    "decisiveStep": "백의 자리와 일의 자리에 모두 포함되는 $2, 4, 6$ 때문에 홀짝으로 경우를 나누는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_DIGITS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.2,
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
    "category": "이웃하지 않는 순열",
    "tags": [
      "수학(하)",
      "순열",
      "이웃하지 않는 순열"
    ],
    "content": "남학생 $3$명과 여학생 $4$명이 일렬로 설 때, 남학생 $3$명 중 어느 $2$명도 서로 이웃하지 않도록 세우는 방법의 수는? [4.2점]",
    "choices": [
      "$720$",
      "$1440$",
      "$2160$",
      "$2880$",
      "$3600$"
    ],
    "answer": "②",
    "solution": "먼저 여학생 $4$명을 일렬로 세우는 방법의 수는 $4!=24$이다.\n여학생 $4$명의 양 끝과 사이사이의 빈자리는 모두 $5$곳이므로, 이 $5$곳 중 $3$곳을 택하여 남학생 $3$명을 세우는 방법의 수는\n${}_5P_3 = 5 \\times 4 \\times 3 = 60$이다.\n따라서 구하는 방법의 수는 $24 \\times 60 = 1440$이다.",
    "questionPlan": {
      "reason": "이웃하지 않는 순열의 표준 구조로 남학생 3명을 여학생 4명 사이사이에 배치하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "여학생 배열 $4!$과 빈자리 순열 ${}_5P_3$의 곱을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정 위치 지정형 순열에서 이웃하지 않도록 배열하는 구조로 전환한 문항이다.",
    "primaryMethod": "여학생 $4$명을 먼저 세운($4!$) 뒤 양 끝과 사이 $5$개 자리에 남학생 $3$명을 배치(${}_5P_3$)한다.",
    "decisiveStep": "이웃하지 않아야 하는 남학생을 여학생 사이의 $5$개 빈자리에 끼워 넣는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "category": "합성함수의 주기성",
    "tags": [
      "수학(하)",
      "합성함수",
      "주기성"
    ],
    "content": "함수 $f(x)=\\dfrac{x-1}{x+1}$에 대하여 $f^1(x)=f(x)$, $f^{n+1}(x)=(f \\circ f^n)(x)$ ($n$은 자연수)로 정의할 때, $f^{2025}(3)$의 값은? [4.3점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$",
      "$0$",
      "$-\\dfrac{1}{3}$",
      "$-\\dfrac{1}{2}$"
    ],
    "answer": "①",
    "solution": "$x=3$을 차례로 대입해 함숫값을 구하면\n$f^1(3)=\\dfrac{3-1}{3+1}=\\dfrac{1}{2}$\n$f^2(3)=f\\left(\\dfrac{1}{2}\\right)=\\dfrac{\\frac{1}{2}-1}{\\frac{1}{2}+1}=-\\dfrac{1}{3}$\n$f^3(3)=f\\left(-\\dfrac{1}{3}\\right)=\\dfrac{-\\frac{1}{3}-1}{-\\frac{1}{3}+1}=-2$\n$f^4(3)=f(-2)=\\dfrac{-2-1}{-2+1}=3$\n따라서 함숫값은 주기가 $4$로 반복된다.\n$2025 = 4 \\times 506 + 1$이므로 $f^{2025}(3)=f^1(3)=\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "reason": "합성함수의 주기가 4인 유리함수의 고차 합성 함숫값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f^1(3)$부터 $f^4(3)=3$까지 계산해 주기 $4$를 확인하고 $2025$를 $4$로 나눈 나머지를 쓴다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 3이던 기존 문항에서 주기 4를 갖는 유리함수 $f(x)=\\dfrac{x-1}{x+1}$로 함수식과 주기를 모두 교체하였다.",
    "primaryMethod": "$f^1(3), f^2(3), f^3(3), f^4(3)=3$을 차례로 구해 주기 $4$를 찾는다.",
    "decisiveStep": "$f^4(3)=3$이 되어 주기가 $4$임을 확인하고 $2025=4\\times 506+1$을 적용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PERIODIC_COMP"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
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
    "category": "무리함수의 최댓값과 최솟값",
    "tags": [
      "수학(하)",
      "무리함수",
      "최댓값",
      "최솟값"
    ],
    "content": "닫힌구간 $[-1, a]$에서 무리함수 $y=-\\sqrt{7-2x}+k$의 최댓값이 $0$, 최솟값이 $-2$일 때, 두 상수 $a, k$에 대하여 $a+k$의 값은? (단, $-1 < a \\le \\dfrac{7}{2}$) [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "무리함수 $y=-\\sqrt{7-2x}+k$는 정의역 $x \\le \\dfrac{7}{2}$에서 $x$의 값이 커질수록 $7-2x$의 값이 작아지고 $-\\sqrt{7-2x}$의 값은 커지므로 증가하는 함수이다.\n따라서 구간 $[-1, a]$에서 최솟값은 $x=-1$일 때, 최댓값은 $x=a$일 때 갖는다.\n- $x=-1$일 때: $-\\sqrt{7-2(-1)}+k=-3+k=-2 \\implies k=1$\n- $x=a$일 때: $-\\sqrt{7-2a}+1=0 \\implies \\sqrt{7-2a}=1 \\implies 7-2a=1 \\implies a=3$\n($-1 < 3 \\le \\dfrac{7}{2}$이므로 조건을 만족한다.)\n따라서 $a+k=3+1=4$이다.",
    "questionPlan": {
      "reason": "부호가 모두 음수인 무리함수의 증가 여부를 판별해 구간 양 끝에서 최대·최소를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "증가함수임을 확인한 뒤 $x=-1$에서 최솟값, $x=a$에서 최댓값 식을 푼다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안팎이 모두 양수였던 기존 문항과 달리 근호 안팎의 계수가 모두 음수인 증가함수로 변형하여 단조성 판단력을 묻는다.",
    "primaryMethod": "$x$의 계수와 근호 앞이 모두 음수이므로 증가함수임을 파악하고 $x=-1$에서 최솟값, $x=a$에서 최댓값을 구한다.",
    "decisiveStep": "근호 앞의 마이너스와 $x$ 앞의 마이너스가 겹쳐 증가함수가 됨을 정확히 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MONOTONICITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-117",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.5,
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
    "category": "제한 조건이 있는 순열",
    "tags": [
      "수학(하)",
      "순열",
      "문자배열"
    ],
    "content": "서로 다른 $7$개의 문자 $p, i, c, t, u, r, e$를 일렬로 나열할 때, 양 끝에 자음 $1$개와 모음 $1$개가 각각 오도록 나열하는 경우의 수는? [4.5점]",
    "choices": [
      "$1440$",
      "$2160$",
      "$2880$",
      "$3600$",
      "$4320$"
    ],
    "answer": "③",
    "solution": "주어진 $7$개의 문자 중 자음은 $p, c, t, r$의 $4$개, 모음은 $i, u, e$의 $3$개이다.\n양 끝에 자음 $1$개와 모음 $1$개가 오는 경우는 (자음, $\\cdots$, 모음) 또는 (모음, $\\cdots$, 자음)의 $2$가지이다.\n각 경우에 대하여 자음 $1$개를 고르는 방법 $4$가지, 모음 $1$개를 고르는 방법 $3$가지, 가운데 $5$개 문자를 나열하는 방법 $5!=120$가지이다.\n따라서 구하는 경우의 수는\n$2 \\times 4 \\times 3 \\times 120 = 2880$이다.",
    "questionPlan": {
      "reason": "양 끝에 자음 1개와 모음 1개가 오는 순열의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양 끝 배치 순서 $2$가지와 자음·모음 선택, 가운데 $5!$을 곱한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝이 모두 자음/모음이던 기존 문항에서 양 끝에 자음 1개와 모음 1개가 교대로 오도록 조건을 변형하였다.",
    "primaryMethod": "양 끝의 (자음, 모음) 배치 순서 $2$가지에 $4 \\times 3 \\times 5!$을 곱한다.",
    "decisiveStep": "(자음, 모음)과 (모음, 자음) 두 가지 순서가 있음을 빠뜨리지 않고 $\\times 2$를 곱하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ENDPOINT_RESTRICTION"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수의 그래프와 넓이",
    "tags": [
      "수학(하)",
      "무리함수",
      "평행이동",
      "넓이"
    ],
    "content": "두 무리함수 $y=\\sqrt{2x+8}$, $y=\\sqrt{2x-4}$의 그래프와 두 직선 $y=1$, $y=4$로 둘러싸인 부분의 넓이는? [4.6점]",
    "choices": [
      "$12$",
      "$18$",
      "$20$",
      "$24$",
      "$27$"
    ],
    "answer": "②",
    "solution": "$y=\\sqrt{2x+8}=\\sqrt{2(x+4)}$이고 $y=\\sqrt{2x-4}=\\sqrt{2(x-2)}$이므로, 두 그래프는 모양이 같고 $x$축의 방향으로 $2-(-4)=6$만큼 평행이동한 관계이다.\n따라서 $1 \\le y \\le 4$인 모든 $y$에 대하여 두 곡선 사이의 수평 거리는 항상 $6$으로 일정하다.\n도형을 잘라 평행이동해 붙이면 가로의 길이가 $6$, 세로의 길이가 $4-1=3$인 직사각형이 되므로 구하는 넓이는\n$6 \\times 3 = 18$이다.",
    "questionPlan": {
      "reason": "평행이동 관계에 있는 두 무리함수와 두 수평선 사이의 넓이를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수평 평행이동량 $6$과 높이 $4-1=3$의 곱으로 직사각형 넓이를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계선을 $x$축이 아닌 $y=1, y=4$로 일반화하여 평행이동에 의한 넓이 보존 원리를 적용하는 심화형 문항이다.",
    "primaryMethod": "두 곡선의 $x$축 방향 평행이동량 $6$과 두 직선 사이의 높이 $4-1=3$을 곱한다.",
    "decisiveStep": "두 식을 $\\sqrt{2(x+4)}$와 $\\sqrt{2(x-2)}$로 묶어 평행이동 거리가 $6$임을 읽어내는 단계이다.",
    "crossConceptKeys": [
      "CC_AREA_BY_TRANSLATION"
    ],
    "conditionKeys": [
      "COND_GRAPH_TRANSLATION"
    ],
    "integrationPattern": "SYNTHESIS",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-116",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "합성함수와 역함수",
    "tags": [
      "수학(하)",
      "합성함수",
      "역함수"
    ],
    "content": "두 함수 $f(x)=\\dfrac{x+1}{x-1}$, $g(x)=\\dfrac{2x-3}{x+1}$에 대하여 $(f \\circ g)^{-1}(a)=1$, $(g \\circ f)^{-1}(b)=2$일 때, $a+b$의 값은? [4.7점]",
    "choices": [
      "$\\dfrac{1}{12}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{5}{12}$"
    ],
    "answer": "⑤",
    "solution": "역함수의 정의에 의해 $(f \\circ g)^{-1}(a)=1$은 $(f \\circ g)(1)=a$와 같으므로\n$g(1)=\\dfrac{2(1)-3}{1+1}=-\\dfrac{1}{2}$\n$a=f\\left(-\\dfrac{1}{2}\\right)=\\dfrac{-\\frac{1}{2}+1}{-\\frac{1}{2}-1}=\\dfrac{\\frac{1}{2}}{-\\frac{3}{2}}=-\\dfrac{1}{3}$\n마찬가지로 $(g \\circ f)^{-1}(b)=2$는 $(g \\circ f)(2)=b$와 같으므로\n$f(2)=\\dfrac{2+1}{2-1}=3$\n$b=g(3)=\\dfrac{2(3)-3}{3+1}=\\dfrac{3}{4}$\n따라서 $a+b=-\\dfrac{1}{3}+\\dfrac{3}{4}=\\dfrac{5}{12}$이다.",
    "questionPlan": {
      "reason": "합성함수의 역함수 조건 $(f\\circ g)^{-1}(a)=1$을 정방향 합성 $(f\\circ g)(1)=a$로 전환하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "역함수 정의로 $a=f(g(1))$, $b=g(f(2))$를 각각 계산해 더한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "개별 역함수를 구해 합성하던 기존 문항에서 $(f\\circ g)^{-1}(a)=1 \\iff f(g(1))=a$ 성질을 이용해 역함수를 직접 구하지 않고 푸는 문항으로 고도화하였다.",
    "primaryMethod": "역함수의 성질 $(f \\circ g)^{-1}(a)=1 \\iff f(g(1))=a$를 이용해 $a, b$를 직접 계산한다.",
    "decisiveStep": "역함수를 직접 구하지 않고 $(f \\circ g)^{-1}(a)=1$을 $f(g(1))=a$로 바꾸어 푸는 단계이다.",
    "crossConceptKeys": [
      "CC_INV_COMP_PROP"
    ],
    "conditionKeys": [
      "COND_INVERSE_SWAP"
    ],
    "integrationPattern": "SYNTHESIS",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "H15-SB-08-COMBINATION_BASIC",
    "category": "조합의 성질과 방정식",
    "tags": [
      "수학(하)",
      "조합",
      "방정식"
    ],
    "content": "다음 등식을 만족시키는 자연수 $n$의 값은? [4.8점]<br><div class=\"note-box\">${}_{n+2}C_2 + {}_nC_2 = 73$</div>",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "조합의 수를 $n$에 대한 식으로 나타내면\n$\\dfrac{(n+2)(n+1)}{2} + \\dfrac{n(n-1)}{2} = 73$\n양변에 $2$를 곱하여 정리하면\n$(n^2+3n+2)+(n^2-n)=146$\n$2n^2+2n-144=0 \\implies n^2+n-72=0$\n$(n+9)(n-8)=0$\n$n$은 자연수이므로 $n=8$이다.",
    "questionPlan": {
      "reason": "조합 기호가 포함된 이차방정식을 풀어 자연수 $n$을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조합식을 다항식으로 풀어내어 이차방정식 $n^2+n-72=0$을 푼다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속된 두 조합 대신 ${}_{n+2}C_2 + {}_nC_2 = 73$으로 변형하여 완전제곱이 아닌 이차방정식 인수분해로 풀게 하였다.",
    "primaryMethod": "조합의 정의로 분수식을 세운 뒤 이차방정식 $n^2+n-72=0$을 인수분해한다.",
    "decisiveStep": "양변에 $2$를 곱해 $n^2+n-72=0$으로 정리하고 자연수 조건으로 $n=8$을 택하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-128",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.9,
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
    "category": "색칠하기 경우의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "색칠하기"
    ],
    "content": "다음 그림의 $5$개 영역 $A, B, C, D, E$를 서로 다른 $5$가지 색으로 칠하려고 한다. 같은 색을 여러 번 사용할 수 있으나 인접하는 영역은 서로 다른 색으로 칠할 때, 칠하는 방법의 수는? [4.9점]<br><svg viewBox=\"0 0 200 200\" width=\"185\" height=\"185\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><circle cx=\"100\" cy=\"100\" r=\"82\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"42\" y1=\"42\" x2=\"158\" y2=\"158\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"158\" y1=\"42\" x2=\"42\" y2=\"158\" stroke=\"#334155\" stroke-width=\"1.5\"/><circle cx=\"100\" cy=\"100\" r=\"30\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"100\" y=\"105\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">A</text><text x=\"100\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">B</text><text x=\"155\" y=\"105\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">C</text><text x=\"100\" y=\"162\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">D</text><text x=\"45\" y=\"105\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">E</text></svg>",
    "choices": [
      "$420$",
      "$480$",
      "$540$",
      "$600$",
      "$660$"
    ],
    "answer": "①",
    "solution": "중앙의 영역 $A$에 칠할 수 있는 색은 $5$가지이다.\n$A$에 칠한 색을 제외한 $4$가지 색으로 $B, C, D, E$를 칠해야 하며, $B$에 칠할 수 있는 색은 $4$가지이다.\n마주 보는 두 영역 $B$와 $D$의 색이 같은지 여부에 따라 나눈다.\n(i) $B$와 $D$가 같은 색인 경우:\n$C$는 $A, B$와 달라야 하므로 $3$가지, $D$는 $B$와 같으므로 $1$가지, $E$는 $A, B$와 달라야 하므로 $3$가지이다.\n$\\implies 4 \\times 3 \\times 1 \\times 3 = 36$가지\n(ii) $B$와 $D$가 다른 색인 경우:\n$C$는 $A, B$와 다른 $3$가지, $D$는 $A, B, C$와 다른 $2$가지, $E$는 $A, B, D$와 다른 $2$가지이다.\n$\\implies 4 \\times 3 \\times 2 \\times 2 = 48$가지\n따라서 구하는 방법의 수는 $5 \\times (36+48) = 5 \\times 84 = 420$이다.",
    "questionPlan": {
      "reason": "중앙 영역과 4개의 순환 인접 영역을 색칠할 때 마주 보는 영역의 동색 여부로 분류하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$A$를 먼저 칠하고 $B=D$와 $B\\ne D$ 두 경우로 나누어 곱의 법칙과 합의 법칙을 적용한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순환형 4개 영역($B-C-D-E$)에서 $B$와 $D$의 색이 같을 때와 다를 때로 반드시 경우 분류해야 풀리는 고난도 색칠 문항이다.",
    "primaryMethod": "가장 많은 영역과 인접한 $A$를 먼저 칠한 뒤, $B=D$인 경우와 $B \\ne D$인 경우로 분류한다.",
    "decisiveStep": "$E$에 칠할 색의 수가 $B$와 $D$의 일치 여부에 따라 $3$가지 또는 $2$가지로 달라짐을 포착하는 단계이다.",
    "crossConceptKeys": [
      "CC_CYCLE_COLORING_SPLIT"
    ],
    "conditionKeys": [
      "COND_ADJACENT_DIFF"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 5,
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
    "category": "조 나누기와 분배",
    "tags": [
      "수학(하)",
      "조합",
      "분배"
    ],
    "content": "어느 건물의 $1$층에서 $6$명이 함께 승강기를 탔다. 승강기를 타고 올라가다가 $3$층에서 $2$명, $5$층에서 $1$명이 내리고, $7, 8, 9$층 중 서로 다른 두 층에서 각각 $2$명과 $1$명이 내린다고 할 때, $6$명이 내리는 방법의 수는? [5점]",
    "choices": [
      "$540$",
      "$720$",
      "$900$",
      "$1080$",
      "$1260$"
    ],
    "answer": "④",
    "solution": "$3$층에서 내릴 $2$명을 고르는 방법의 수는 ${}_6C_2 = 15$이다.\n남은 $4$명 중 $5$층에서 내릴 $1$명을 고르는 방법의 수는 ${}_4C_1 = 4$이다.\n나머지 $3$명을 $2$명과 $1$명으로 조를 나누는 방법의 수는 ${}_3C_2 \\times {}_1C_1 = 3$이다.\n이 두 조가 $7, 8, 9$층 중 서로 다른 두 층에서 내리는 방법의 수는 ${}_3P_2 = 6$이다.\n따라서 구하는 방법의 수는 $15 \\times 4 \\times 3 \\times 6 = 1080$이다.",
    "questionPlan": {
      "reason": "고정된 층과 선택된 두 층에 인원을 분할·분배하는 조합 응용 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3층 2명, 5층 1명 선택 후 남은 3명을 (2,1)로 분할해 3개 층 중 2개 층에 배치한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남은 인원이 한 층에 다 내리던 기존 문항에서 서로 다른 두 층에 각각 2명, 1명씩 나뉘어 내리도록 분할·분배 단계를 추가하였다.",
    "primaryMethod": "${}_6C_2 \\times {}_4C_1$로 $3, 5$층 인원을 정하고, 남은 $3$명을 $(2,1)$로 나눈 뒤 ${}_3P_2$로 층을 배정한다.",
    "decisiveStep": "나머지 $3$명을 $(2,1)$로 나누는 경우(${}_3C_2$)와 어느 층에서 내릴지 정하는 순열(${}_3P_2$)을 구분해 곱하는 단계이다.",
    "crossConceptKeys": [
      "CC_PARTITION_DISTRIBUTE"
    ],
    "conditionKeys": [
      "COND_GROUP_SIZE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-132",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수 그래프가 지나는 사분면",
    "tags": [
      "수학(하)",
      "유리함수",
      "서술형",
      "사분면"
    ],
    "content": "풀이 과정을 자세히 작성하기 바랍니다.<br>유리함수 $y=\\dfrac{k}{x+2}-3$의 그래프가 제$1$, $2$, $3$, $4$사분면을 모두 지나도록 하는 정수 $k$의 최솟값을 구하시오. [4점]",
    "choices": [],
    "answer": "$7$",
    "solution": "유리함수 $y=\\dfrac{k}{x+2}-3$의 그래프의 두 점근선은 $x=-2$, $y=-3$이다.\n(i) $k < 0$인 경우: $x > -2$인 부분에서 $y < -3$이므로 제$1$사분면을 지나지 않는다.\n(ii) $k > 0$인 경우: $x < -2$인 부분은 항상 $y < -3$이므로 제$3$사분면을 지나고, $x > -2$인 부분에서 제$1, 2, 4$사분면을 모두 지나려면 $y$절편이 양수여야 한다.\n즉, $x=0$일 때의 함숫값이 $0$보다 커야 하므로\n$\\dfrac{k}{0+2}-3 > 0 \\implies \\dfrac{k}{2} > 3 \\implies k > 6$\n따라서 조건을 만족하는 정수 $k$의 최솟값은 $7$이다.",
    "questionPlan": {
      "reason": "점근선 교점이 제3사분면에 있는 유리함수가 모든 사분면을 지날 $y$절편 조건을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$k>0$ 조건과 $x=0$에서의 $y$절편 부등식 $\\frac{k}{2}-3>0$을 풀어 최솟값을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점이 제1사분면에서 제3사분면으로 옮겨짐에 따라 $y$절편이 양수여야 모든 사분면을 지남을 서술하는 문항이다.",
    "primaryMethod": "점근선 $(-2, -3)$을 확인하고 $k > 0$일 때 $y$절편 $\\dfrac{k}{2}-3 > 0$ 조건을 푼다.",
    "decisiveStep": "$k < 0$일 때 제1사분면을 지날 수 없음을 보이고, $k > 0$에서 $y$절편이 양수여야 함을 부등식으로 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALL_QUADRANTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-111",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "나머지에 따른 경우의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "서술형"
    ],
    "content": "풀이 과정을 자세히 작성하기 바랍니다.<br>$1$에서 $120$까지의 자연수 중에서 $8$로 나누었을 때의 나머지가 $0$이 아닌 짝수인 자연수의 개수를 구하시오. [5점]",
    "choices": [],
    "answer": "$45$",
    "solution": "$8$로 나누었을 때의 나머지가 $0$이 아닌 짝수인 경우는 나머지가 $2, 4, 6$인 경우의 $3$가지이다.\n한편 $120 = 8 \\times 15$이므로, $1$부터 $120$까지의 자연수는 $8$개씩 연속한 $15$개의 구간으로 나눌 수 있다.\n각 구간마다 $8$로 나눈 나머지가 $2, 4, 6$인 수가 각각 $1$개씩, 총 $3$개씩 포함된다.\n따라서 구하는 자연수의 개수는 $15 \\times 3 = 45$이다.",
    "questionPlan": {
      "reason": "나머지가 0이 아닌 짝수인 자연수의 개수를 주기성을 이용해 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$120=8\\times 15$임을 이용해 $15$개 구간에 각 $3$개씩 포함됨을 서술한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지가 홀수이던 기존 문항에서 $0$이 아닌 짝수($2, 4, 6$)로 조건을 바꾸어 $0$ 제외 판단을 요구하는 서술형 문항이다.",
    "primaryMethod": "가능한 나머지 $2, 4, 6$을 구하고 $120=8\\times 15$의 주기성을 이용해 $15\\times 3$을 계산한다.",
    "decisiveStep": "나머지 $0$을 제외해 $2, 4, 6$의 $3$가지만 세고 $120=8\\times 15$와 곱하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REMAINDER_SET"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "특정 조건이 있는 조합",
    "tags": [
      "수학(하)",
      "조합",
      "서술형"
    ],
    "content": "풀이 과정을 자세히 작성하기 바랍니다.<br>서윤이가 동아리 부원 $10$명 중에서 $6$명을 봉사활동 팀으로 선발하려고 할 때, 다음을 구하시오. [5점]<br>(1) 봉사활동 팀을 선발하는 모든 경우의 수 [2점]<br>(2) $10$명 중 특정한 $2$명의 임원은 함께 선발되거나 함께 선발되지 않는다고 할 때, 봉사활동 팀을 선발하는 모든 경우의 수 [3점]",
    "choices": [],
    "answer": "(1) $210$, (2) $98$",
    "solution": "(1) $10$명 중에서 $6$명을 선택하는 경우의 수는\n${}_{10}C_6 = {}_{10}C_4 = \\dfrac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1} = 210$이다.\n(2) 특정한 $2$명의 임원이 함께 선발되거나 함께 선발되지 않는 경우로 나누어 구한다.\n- $2$명 모두 선발되는 경우: 나머지 $8$명 중에서 $4$명을 선택하므로 ${}_8C_4 = \\dfrac{8 \\times 7 \\times 6 \\times 5}{4 \\times 3 \\times 2 \\times 1} = 70$\n- $2$명 모두 선발되지 않는 경우: 나머지 $8$명 중에서 $6$명을 선택하므로 ${}_8C_6 = {}_8C_2 = \\dfrac{8 \\times 7}{2 \\times 1} = 28$\n따라서 구하는 경우의 수는 $70 + 28 = 98$이다.",
    "questionPlan": {
      "reason": "전체 조합과 특정 2명의 동반 선발·미선발 경우의 수를 나누어 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(1) ${}_{10}C_6$, (2) ${}_8C_4 + {}_8C_6$을 각각 계산해 합한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상황과 인원수($10$명 중 $6$명, 특정 $2$명 동반 조건)를 새롭게 구성하여 조합의 성질 ${}_nC_r={}_nC_{n-r}$을 활용하도록 설계하였다.",
    "primaryMethod": "(1) ${}_{10}C_6={}_{10}C_4$를 계산하고, (2) 특정 $2$명이 모두 포함(${}_8C_4$)되거나 제외(${}_8C_6$)되는 경우를 더한다.",
    "decisiveStep": "특정 $2$명을 모두 포함하는 경우와 모두 제외하는 경우가 배반사건임을 이용해 합의 법칙을 적용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PAIR_TOGETHER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "무리함수와 유리함수의 연계",
    "tags": [
      "수학(하)",
      "무리함수",
      "유리함수",
      "서술형"
    ],
    "content": "풀이 과정을 자세히 작성하기 바랍니다.<br>무리함수 $y=\\sqrt{ax+b}+c$의 그래프가 다음 그림과 같을 때, 유리함수 $y=\\dfrac{cx+5}{ax+b}$의 두 점근선의 교점의 좌표를 $(m, n)$이라 하자. $m+n$의 값을 구하시오. [6점]<br><svg viewBox=\"0 0 220 200\" width=\"210\" height=\"190\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"20\" y1=\"80\" x2=\"205\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"115\" y1=\"15\" x2=\"115\" y2=\"185\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"198\" y=\"74\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"120\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"103\" y=\"92\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"155\" y1=\"80\" x2=\"155\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><line x1=\"115\" y1=\"140\" x2=\"155\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><text x=\"152\" y=\"74\" font-size=\"10\" fill=\"#0f172a\">2</text><text x=\"98\" y=\"144\" font-size=\"10\" fill=\"#0f172a\">-3</text><text x=\"98\" y=\"105\" font-size=\"10\" fill=\"#0f172a\">-1</text><circle cx=\"155\" cy=\"140\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"115\" cy=\"100\" r=\"2.5\" fill=\"#2563eb\"/><path d=\"M 155 140 Q 130 108 25 50\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/></svg>",
    "choices": [],
    "answer": "$\\dfrac{7}{2}$",
    "solution": "주어진 그래프의 시작점이 $(2, -3)$이고 왼쪽 위로 뻗어 나가므로\n$y=\\sqrt{a(x-2)}-3$ ($a < 0$)의 꼴이다.\n즉, $b=-2a$, $c=-3$이다.\n또한 그래프가 점 $(0, -1)$을 지나므로 대입하면\n$-1=\\sqrt{-2a}-3 \\implies \\sqrt{-2a}=2 \\implies -2a=4 \\implies a=-2$\n따라서 $b=-2(-2)=4$, $c=-3$이다.\n이를 유리함수에 대입하면 $y=\\dfrac{-3x+5}{-2x+4}$이다.\n분모 $-2x+4=0$에서 수직 점근선은 $x=2$이므로 $m=2$이고,\n$x$의 계수의 비에서 수평 점근선은 $y=\\dfrac{-3}{-2}=\\dfrac{3}{2}$이므로 $n=\\dfrac{3}{2}$이다.\n($x=2$일 때 분자 $-3(2)+5=-1 \\ne 0$이므로 성립한다.)\n따라서 $m+n=2+\\dfrac{3}{2}=\\dfrac{7}{2}$이다.",
    "questionPlan": {
      "reason": "왼쪽 위로 향하는 무리함수 그래프에서 계수를 구해 유리함수의 점근선 교점을 구하는 고난도 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점 $(2,-3)$과 $y$절편 $(0,-1)$으로 $a,b,c$를 결정하고 유리함수의 두 점근선을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면에서 시작해 왼쪽 위로 뻗는 무리함수($a<0$)의 그래프를 해석하여 음수 계수가 포함된 유리함수의 점근선을 구하는 최고난도 문항이다.",
    "primaryMethod": "시작점 $(2,-3)$과 정점 $(0,-1)$으로 $a=-2, b=4, c=-3$을 구한 뒤 $y=\\dfrac{-3x+5}{-2x+4}$의 점근선을 찾는다.",
    "decisiveStep": "그래프의 방향에서 $a < 0$임을 확인해 $y=\\sqrt{a(x-2)}-3$을 세우고 $(0,-1)$로 $a=-2$를 결정하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_IRRATIONAL_LINK"
    ],
    "conditionKeys": [
      "COND_GRAPH_READ"
    ],
    "integrationPattern": "SYNTHESIS",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-119",
    "problemTypeKey": null,
    "templateKey": null
  }
];
