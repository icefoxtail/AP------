window.examTitle = "24_금당고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2024 금당고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "24_금당고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/24_금당고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    1,
    5,
    2,
    4,
    1,
    3,
    5,
    4,
    2,
    5,
    3,
    1,
    4,
    2,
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
    "points": 3.8,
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
    "category": "순열의 수와 방정식",
    "tags": [
      "수학(하)",
      "순열"
    ],
    "content": "자연수 $n$에 대하여 ${}_nP_3 = 5 \\cdot {}_nP_2$일 때, $n$의 값은? [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "${}_nP_3$과 ${}_nP_2$가 정의되려면 $n \\ge 3$이어야 한다.\n$n(n-1)(n-2) = 5n(n-1)$의 양변을 $n(n-1) \\ne 0$으로 나누면\n$n-2=5 \\implies n=7$이다.",
    "questionPlan": {
      "reason": "순열 기호가 포함된 등식에서 자연수 $n$을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_nP_3$과 ${}_nP_2$를 전개해 약분하면 $n-2=5$가 된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 계승 계산 대신 ${}_nP_3 = 5\\cdot{}_nP_2$ 등식을 세워 순열의 정의를 활용하도록 발전시켰다.",
    "primaryMethod": "${}_nP_3 = n(n-1)(n-2)$와 ${}_nP_2 = n(n-1)$을 대입해 약분한다.",
    "decisiveStep": "$n \\ge 3$ 조건을 확인하고 양변을 $n(n-1)$로 나누는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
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
    "category": "번분수식의 계산",
    "tags": [
      "수학(하)",
      "유리식",
      "번분수식"
    ],
    "content": "$x \\ne 0$, $x \\ne 1$, $x \\ne -1$일 때, 유리식 $\\dfrac{\\dfrac{1}{x-1}-\\dfrac{1}{x+1}}{\\dfrac{1}{x-1}+\\dfrac{1}{x+1}}$을 간단히 하면? [3.8점]",
    "choices": [
      "$\\dfrac{1}{x}$",
      "$x$",
      "$\\dfrac{2}{x}$",
      "$\\dfrac{x-1}{x+1}$",
      "$\\dfrac{x+1}{x-1}$"
    ],
    "answer": "①",
    "solution": "분자와 분모에 각각 $(x-1)(x+1)$을 곱하여 정리하면\n$\\dfrac{(x+1)-(x-1)}{(x+1)+(x-1)} = \\dfrac{2}{2x} = \\dfrac{1}{x}$이다.",
    "questionPlan": {
      "reason": "분모와 분자에 두 분수식의 차와 합이 있는 번분수식을 간단히 하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분자·분모에 $(x-1)(x+1)$을 곱해 약분한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차분모 1개였던 기존 번분수식을 $(x-1)(x+1)$ 통분이 필요한 형태로 발전시켰다.",
    "primaryMethod": "분자와 분모에 공통분모 $(x-1)(x+1)$을 곱한 뒤 동류항을 정리한다.",
    "decisiveStep": "분자 $(x+1)-(x-1)=2$와 분모 $(x+1)+(x-1)=2x$에서 부호를 정확히 계산하는 단계이다.",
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 대칭성",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭성"
    ],
    "content": "유리함수 $f(x)=\\dfrac{ax+5}{x+b}$의 그래프가 점 $(2, 3)$에 대하여 대칭일 때, 두 상수 $a, b$에 대하여 $a+b$의 값은? (단, $2a+5 \\ne 0$) [3.8점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "유리함수의 그래프는 두 점근선의 교점에 대하여 대칭이므로 두 점근선은 $x=2$, $y=3$이다.\n분모 $x+b=0$의 근이 $x=2$이므로 $b=-2$이고,\n$x$의 계수의 비에서 $y=a=3$이다.\n따라서 $a+b=3+(-2)=1$이다.",
    "questionPlan": {
      "reason": "유리함수의 대칭 중심 좌표에서 점근선을 읽어 미정계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭 중심 $(2,3)$이 두 점근선의 교점임을 이용해 $a, b$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 방정식을 직접 주던 기존 문항에서 '점 $(2,3)$에 대하여 대칭'이라는 동치 표현으로 조건을 전환하였다.",
    "primaryMethod": "유리함수의 대칭 중심 $(2,3)$이 두 점근선 $x=2, y=3$의 교점임을 이용한다.",
    "decisiveStep": "대칭 중심의 좌표를 점근선 방정식 $x=2, y=3$으로 바로 연결하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYMMETRY_CENTER"
    ],
    "integrationPattern": "DIRECT",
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
    "points": 3.8,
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
    "category": "조합의 성질",
    "tags": [
      "수학(하)",
      "조합"
    ],
    "content": "등식 ${}_{15}C_r = {}_{15}C_{2r-3}$을 만족시키는 모든 자연수 $r$의 값의 합은? [3.8점]",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "②",
    "solution": "${}_nC_a = {}_nC_b$이면 $a=b$ 또는 $a+b=n$이다.\n(i) $r = 2r-3$일 때: $r=3$\n(ii) $r + (2r-3) = 15$일 때: $3r=18 \\implies r=6$\n$r=3, 6$ 모두 $1 \\le r \\le 15$와 $0 \\le 2r-3 \\le 15$를 만족하므로 구하는 합은 $3+6=9$이다.",
    "questionPlan": {
      "reason": "조합의 성질 ${}_nC_a={}_nC_b$를 이용해 가능한 모든 자연수 $r$을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$r=2r-3$과 $r+(2r-3)=15$ 두 경우를 모두 풀어 합한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 조합값 계산에서 ${}_nC_r={}_nC_{n-r}$ 성질을 이용해 미지수 $r$의 두 해를 모두 찾는 방정식으로 발전시켰다.",
    "primaryMethod": "${}_nC_a = {}_nC_b$에서 $a=b$인 경우와 $a+b=n$인 경우로 나누어 푼다.",
    "decisiveStep": "$r=2r-3$ 외에 $r+(2r-3)=15$인 경우를 빠뜨리지 않고 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMBO_SYMMETRY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-128",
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수의 최댓값",
    "tags": [
      "수학(하)",
      "무리함수",
      "최댓값"
    ],
    "content": "함수 $y=-\\sqrt{3x-6}+5$는 $x=a$일 때 최댓값 $b$를 갖는다. 두 상수 $a, b$에 대하여 $a+b$의 값은? [3.8점]",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$7$",
      "$10$"
    ],
    "answer": "④",
    "solution": "무리함수 $y=-\\sqrt{3x-6}+5$의 정의역은 $3x-6 \\ge 0$, 즉 $x \\ge 2$이다.\n모든 $x \\ge 2$에 대하여 $\\sqrt{3x-6} \\ge 0$이므로 $-\\sqrt{3x-6}+5 \\le 5$이다.\n따라서 $x=2$일 때 최댓값 $5$를 가지므로 $a=2$, $b=5$이다.\n그러므로 $a+b=2+5=7$이다.",
    "questionPlan": {
      "reason": "근호 앞이 음수인 무리함수의 최댓값과 그때의 $x$좌표를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정의역 $x\\ge 2$와 $-\\sqrt{3x-6}\\le 0$에서 시작점 $(2,5)$가 최댓값임을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값을 묻던 기존 문항에서 근호 앞 부호를 음수로 바꾸어 최댓값을 판별하도록 전환하였다.",
    "primaryMethod": "근호 안이 $0$이 되는 $x=2$에서 최댓값 $b=5$가 됨을 확인한다.",
    "decisiveStep": "근호 앞의 마이너스 부호 때문에 시작점에서 최댓값을 가짐을 판별하는 단계이다.",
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "category": "역함수의 성질",
    "tags": [
      "수학(하)",
      "일차함수",
      "역함수"
    ],
    "content": "일차함수 $f(x)=ax-4$에 대하여 $f^{-1}(8)=3$일 때, $f(5)$의 값은? (단, $a$는 상수) [3.8점]",
    "choices": [
      "$16$",
      "$14$",
      "$12$",
      "$10$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$f^{-1}(8)=3$이므로 역함수의 정의에 의해 $f(3)=8$이다.\n$f(3)=3a-4=8$에서 $3a=12$, 즉 $a=4$이다.\n따라서 $f(x)=4x-4$이므로 $f(5)=4(5)-4=16$이다.",
    "questionPlan": {
      "reason": "역함숫값 조건으로 일차함수의 계수를 구한 뒤 새로운 함숫값을 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(3)=8$로 $a=4$를 구하고 $f(5)$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 역함숫값 계산에서 역함숫값 조건을 이용해 미정계수 $a$를 먼저 결정한 뒤 $f(5)$를 구하도록 2단계화하였다.",
    "primaryMethod": "$f^{-1}(8)=3$을 $f(3)=8$로 바꾸어 $a=4$를 구한 뒤 $f(5)$를 계산한다.",
    "decisiveStep": "역함수를 직접 구하지 않고 $f(3)=8$을 이용해 $a$를 바로 찾는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INVERSE_SWAP"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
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
    "category": "순열의 활용",
    "tags": [
      "수학(하)",
      "순열"
    ],
    "content": "서로 다른 $5$개의 동아리에 서로 다른 $3$개의 교실을 한 동아리에 최대 $1$개씩 배정하되, 남는 교실이 없도록 배정하는 모든 방법의 수는? [4점]",
    "choices": [
      "$10$",
      "$30$",
      "$60$",
      "$120$",
      "$125$"
    ],
    "answer": "③",
    "solution": "남는 교실이 없으려면 서로 다른 $5$개의 동아리 중에서 교실을 배정받을 $3$개의 동아리를 순서 있게 골라 $3$개의 교실에 하나씩 짝지으면 된다.\n따라서 구하는 방법의 수는 ${}_5P_3 = 5 \\times 4 \\times 3 = 60$이다.",
    "questionPlan": {
      "reason": "5개 동아리와 3개 교실의 일대일 배정 조건을 순열로 해석하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "서로 다른 5개 중 3개를 택해 배열하는 ${}_5P_3$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선택하는 쪽(동아리 5)과 배정되는 쪽(교실 3)의 문맥을 뒤집어 ${}_5P_3$ 구조를 파악하도록 변형하였다.",
    "primaryMethod": "$3$개의 교실에 배정할 $3$개의 동아리를 $5$개 중에서 순서 있게 뽑는 ${}_5P_3$을 계산한다.",
    "decisiveStep": "교실 $3$개를 기준으로 각각 동아리를 배정하면 ${}_5P_3$이 됨을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_OBJECTS"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-124",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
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
    "category": "유리함수의 최댓값과 최솟값",
    "tags": [
      "수학(하)",
      "유리함수",
      "최댓값",
      "최솟값"
    ],
    "content": "유리함수 $y=\\dfrac{bx-3}{x+a}$의 그래프의 두 점근선이 $x=2$, $y=3$일 때, 닫힌구간 $[3, 5]$에서 이 함수의 최댓값과 최솟값의 곱은? (단, $a, b$는 상수) [4점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "두 점근선이 $x=2$, $y=3$이므로 $a=-2$, $b=3$이다.\n따라서 $y=\\dfrac{3x-3}{x-2}=\\dfrac{3(x-2)+3}{x-2}=3+\\dfrac{3}{x-2}$이다.\n구간 $[3, 5]$에서 $y$는 감소하는 함수이므로\n- 최댓값: $x=3$일 때 $3+\\dfrac{3}{3-2}=6$\n- 최솟값: $x=5$일 때 $3+\\dfrac{3}{5-2}=4$\n따라서 최댓값과 최솟값의 곱은 $6 \\times 4 = 24$이다.",
    "questionPlan": {
      "reason": "점근선으로 유리함수를 정한 뒤 닫힌구간에서의 최댓값과 최솟값의 곱을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변환으로 감소함수임을 확인하고 양 끝값 $x=3, 5$의 함숫값을 곱한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합을 묻던 기존 문항에서 최댓값과 최솟값의 곱으로 목표를 바꾸고, 표준형 변환을 통해 감소 여부를 확인하게 구성하였다.",
    "primaryMethod": "점근선에서 $a=-2, b=3$을 구하고 표준형 $3+\\dfrac{3}{x-2}$으로 고쳐 구간 양 끝 함숫값을 곱한다.",
    "decisiveStep": "분자의 상수 $3 > 0$이므로 $x > 2$에서 감소함수임을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MONOTONICITY"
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
    "points": 4.2,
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
    "category": "일대일대응의 개수",
    "tags": [
      "수학(하)",
      "함수",
      "일대일대응",
      "역함수"
    ],
    "content": "집합 $X=\\{1,2,3,4,5\\}$에서 집합 $Y$로의 함수 $f: X \\to Y$가 다음 조건을 만족시킨다.<br><div class=\"note-box\">(가) $f$는 역함수가 존재한다.<br>(나) $f(1) < f(2)$</div><br>$n(Y)$의 값을 $p$, 조건을 만족시키는 함수 $f$의 개수를 $q$라 할 때, $p+q$의 값은? (단, $Y$는 실수의 부분집합) [4.2점]",
    "choices": [
      "$50$",
      "$55$",
      "$60$",
      "$65$",
      "$70$"
    ],
    "answer": "④",
    "solution": "조건 (가)에서 $f$의 역함수가 존재하므로 $f$는 일대일대응이다.\n따라서 $p = n(Y) = n(X) = 5$이다.\n집합 $X$에서 $Y$로의 전체 일대일대응의 개수는 $5! = 120$이고, 대칭성에 의해 $f(1) < f(2)$인 경우와 $f(1) > f(2)$인 경우의 수가 같으므로\n$q = \\dfrac{120}{2} = 60$이다.\n따라서 $p+q = 5+60 = 65$이다.",
    "questionPlan": {
      "reason": "역함수 존재 조건과 크기 순서 조건 $f(1)<f(2)$가 결합된 일대일대응 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$n(Y)=5$를 구하고 대칭성으로 $5!/2=60$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 일대일대응 개수에 $f(1)<f(2)$ 대소 조건을 결합해 대칭성(또는 상대순서 고정)으로 풀도록 발전시켰다.",
    "primaryMethod": "역함수 존재에서 $n(Y)=5$를 얻고, 전체 일대일대응 $5!$의 절반이 $f(1)<f(2)$임을 이용한다.",
    "decisiveStep": "$f(1) < f(2)$와 $f(1) > f(2)$의 개수가 대칭성에 의해 같음을 이용해 $5!/2$로 계산하는 단계이다.",
    "crossConceptKeys": [
      "CC_BIJECTION_PERM"
    ],
    "conditionKeys": [
      "COND_RELATIVE_ORDER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "category": "무리함수의 그래프와 직선의 위치 관계",
    "tags": [
      "수학(하)",
      "무리함수",
      "직선",
      "판별식"
    ],
    "content": "무리함수 $y=\\sqrt{2x-4}$의 그래프와 직선 $y=x+k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위가 $a \\le k < b$일 때, $a+b$의 값은? [4.2점]",
    "choices": [
      "$-4$",
      "$-\\dfrac{7}{2}$",
      "$-3$",
      "$-\\dfrac{5}{2}$",
      "$-2$"
    ],
    "answer": "②",
    "solution": "무리함수 $y=\\sqrt{2x-4}=\\sqrt{2(x-2)}$의 그래프는 점 $(2, 0)$에서 시작하여 오른쪽 위로 뻗어 나간다.\n(i) 직선 $y=x+k$가 시작점 $(2, 0)$을 지날 때:\n$0 = 2+k \\implies k = -2$\n(ii) 직선 $y=x+k$가 곡선 $y=\\sqrt{2x-4}$에 접할 때:\n$\\sqrt{2x-4} = x+k$의 양변을 제곱하여 정리하면\n$x^2 + 2(k-1)x + (k^2+4) = 0$\n판별식 $D/4 = (k-1)^2 - (k^2+4) = -2k-3 = 0 \\implies k = -\\dfrac{3}{2}$\n따라서 서로 다른 두 점에서 만나기 위한 범위는 $-2 \\le k < -\\dfrac{3}{2}$이므로 $a=-2$, $b=-\\dfrac{3}{2}$이다.\n그러므로 $a+b = -2 + \\left(-\\dfrac{3}{2}\\right) = -\\dfrac{7}{2}$이다.",
    "questionPlan": {
      "reason": "무리함수와 기울기 1인 직선이 서로 다른 두 점에서 만날 상수 범위를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점 $(2,0)$ 통과 조건과 판별식 $D=0$ 접선 조건의 사이 범위를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면 방향 곡선이었던 기존 문항을 제1사분면 방향 곡선 $y=\\sqrt{2x-4}$로 바꾸어 경계 포함 방향($a\\le k < b$)이 반전되도록 구성하였다.",
    "primaryMethod": "시작점 $(2,0)$을 지나는 $k=-2$와 접할 때의 판별식 $D=0$인 $k=-\\dfrac{3}{2}$ 사이를 구한다.",
    "decisiveStep": "시작점을 지날 때는 교점이 $2$개이므로 등호가 포함되고, 접할 때는 교점이 $1$개이므로 등호가 제외됨을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENCY_D0"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "category": "무리함수의 그래프와 기울기",
    "tags": [
      "수학(하)",
      "무리함수",
      "기울기"
    ],
    "content": "무리함수 $y=4\\sqrt{x+2}-1$의 그래프 위의 서로 다른 두 점 $P(a, b)$, $Q(c, d)$에 대하여 직선 $PQ$의 기울기가 $\\dfrac{1}{2}$일 때, $b+d$의 값은? [4.2점]",
    "choices": [
      "$14$",
      "$18$",
      "$22$",
      "$26$",
      "$30$"
    ],
    "answer": "⑤",
    "solution": "두 점 $P(a, b)$, $Q(c, d)$가 곡선 $y=4\\sqrt{x+2}-1$ 위의 점이므로\n$b+1 = 4\\sqrt{a+2} \\implies a+2 = \\dfrac{(b+1)^2}{16}$\n$d+1 = 4\\sqrt{c+2} \\implies c+2 = \\dfrac{(d+1)^2}{16}$\n두 식을 빼면 $c-a = \\dfrac{(d+1)^2-(b+1)^2}{16} = \\dfrac{(d-b)(b+d+2)}{16}$이다.\n직선 $PQ$의 기울기가 $\\dfrac{1}{2}$이므로\n$\\dfrac{d-b}{c-a} = \\dfrac{16}{b+d+2} = \\dfrac{1}{2}$\n따라서 $b+d+2 = 32$이므로 $b+d = 30$이다.",
    "questionPlan": {
      "reason": "무리함수 위 두 점의 기울기가 주어졌을 때 두 $y$좌표의 합을 역산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a, c$를 $b, d$에 대한 이차식으로 바꾼 뒤 합차공식으로 $c-a$를 인수분해해 기울기 식에 대입한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$b+d$가 주어지고 기울기를 묻던 기존 문항에서 기울기가 주어지고 $b+d$를 역으로 구하도록 입력과 출력을 뒤바꾸었다.",
    "primaryMethod": "$a, c$를 $b, d$로 나타낸 뒤 합차공식으로 $\\dfrac{d-b}{c-a}=\\dfrac{16}{b+d+2}$를 유도한다.",
    "decisiveStep": "$(d+1)^2-(b+1)^2$을 합차공식으로 인수분해해 $d-b$를 약분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SLOPE_FACTOR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-119",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "조합과 순열의 응용",
    "tags": [
      "수학(하)",
      "조합",
      "순열",
      "이웃하는 순열"
    ],
    "content": "남학생 $5$명과 여학생 $4$명 중에서 $4$명을 뽑아 일렬로 세울 때, 남학생 $2$명, 여학생 $2$명을 뽑고 여학생 $2$명이 서로 이웃하도록 세우는 경우의 수는? [4.2점]",
    "choices": [
      "$360$",
      "$540$",
      "$720$",
      "$1080$",
      "$1440$"
    ],
    "answer": "③",
    "solution": "남학생 $5$명 중 $2$명, 여학생 $4$명 중 $2$명을 뽑는 경우의 수는\n${}_5C_2 \\times {}_4C_2 = 10 \\times 6 = 60$이다.\n뽑힌 $4$명 중 여학생 $2$명을 한 묶음으로 생각하여 남학생 $2$명과 함께 일렬로 세우는 방법의 수는 $3! = 6$이고, 묶음 안에서 여학생 $2$명이 자리를 바꾸는 방법의 수는 $2! = 2$이다.\n따라서 구하는 경우의 수는 $60 \\times 6 \\times 2 = 720$이다.",
    "questionPlan": {
      "reason": "조합으로 인원을 뽑은 뒤 이웃 조건이 있는 순열로 배열하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_5C_2 \\times {}_4C_2$로 뽑고 $3! \\times 2!$로 배열한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 추출 후 전체 배열($4!$)하던 기존 문항에 '여학생 2명이 서로 이웃' 조건을 추가해 묶음 순열을 결합하였다.",
    "primaryMethod": "먼저 ${}_5C_2 \\times {}_4C_2$로 인원을 뽑은 뒤 여학생 묶음 배열 $3! \\times 2!$를 곱한다.",
    "decisiveStep": "뽑기 단계와 이웃 조건이 포함된 배열 단계를 분리해 곱하는 단계이다.",
    "crossConceptKeys": [
      "CC_COMBO_PERM_PAIR"
    ],
    "conditionKeys": [
      "COND_ADJACENT_PAIR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-132",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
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
    "category": "역함수와 일대일대응 추론",
    "tags": [
      "수학(하)",
      "함수",
      "일대일대응",
      "역함수"
    ],
    "content": "집합 $X=\\{-3,-1,0,1,3\\}$에 대하여 함수 $f: X \\to X$의 역함수가 존재하고, 다음 조건을 만족시킨다.<br><div class=\"note-box\">(가) $(f \\circ f)(-1) + f^{-1}(-3) = 6$<br>(나) $k=1, 3$일 때, $f(k)f(k-2) \\le 0$이다.</div><br>$2f(-3) + 3f(0) + f(1)$의 값은? [4.4점]",
    "choices": [
      "$8$",
      "$6$",
      "$4$",
      "$2$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "$X=\\{-3,-1,0,1,3\\}$의 원소 중 두 수의 합이 $6$이 되는 경우는 $3+3=6$뿐이다.\n따라서 조건 (가)에 의해 $f(f(-1))=3$이고 $f^{-1}(-3)=3$, 즉 $f(3)=-3$이다.\n조건 (나)에서 $k=3$일 때 $f(3)f(1) \\le 0$이고 $f(3)=-3 < 0$이므로 $f(1) \\ge 0$이다.\n만약 $f(1)=0$이면 $f(f(-1))=3$을 만족시키는 $f(-1)$은 $-1, 0, -3$ 중 하나여야 하는데,\n- $f(-1)=-1$이면 $f(f(-1))=-1 \\ne 3$\n- $f(-1)=0$이면 $f(0)=3$이 되어 일대일대응이므로 가능하나 $k=1$일 때 $f(1)f(-1)=0$, 남은 함숫값은 $\\{-1, 1\\}$로 $f(-3)$과 $f(0)$? 이미 $f(0)=3$이므로 남는 정의역은 $-3$뿐이고 치역에 $-1, 1$ 두 개가 남아 모순이다.\n- $f(-1)=-3$이면 $f(3)=-3 \\ne 3$으로 모순이다.\n따라서 $f(1) > 0$이다.\n조건 (나)에서 $k=1$일 때 $f(1)f(-1) \\le 0$이므로 $f(-1) \\le 0$이다.\n$f(3)=-3$이므로 $f(-1)$은 $-1$ 또는 $0$인데, $f(-1)=-1$이면 $f(f(-1))=-1 \\ne 3$이므로 $f(-1)=0$이다.\n그러면 $f(f(-1))=f(0)=3$이 된다.\n이제 남은 정의역 원소 $-3, 1$에 남은 공역 원소 $-1, 1$이 대응해야 하고 $f(1) > 0$이므로 $f(1)=1$, $f(-3)=-1$이다.\n따라서 $2f(-3)+3f(0)+f(1) = 2(-1)+3(3)+1 = 8$이다.",
    "questionPlan": {
      "reason": "합성·역함수 값과 부호 부등식 조건으로 일대일대응을 유일하게 추론하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합이 6이 되는 유일한 쌍 $(3,3)$에서 $f(3)=-3$을 얻고, 부등식과 모순 배제로 나머지 함숫값을 결정한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0을 포함한 대칭 집합에서 (가)의 유일 합 조건과 (나)의 부등식 조건을 결합해 $f(1)=0$ 모순을 걸러내야 하는 고난도 추론 문항이다.",
    "primaryMethod": "$X$의 두 원소 합이 $6$이 되는 유일한 경우 $3+3=6$에서 출발해 부등식 조건과 일대일대응 모순을 점검한다.",
    "decisiveStep": "$f(1)=0$인 경우를 일대일대응 원소 수 모순으로 배제해 $f(1)>0$과 $f(-1)=0$을 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_BIJECTION_LOGIC"
    ],
    "conditionKeys": [
      "COND_UNIQUE_SUM",
      "COND_SIGN_INEQ"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "category": "무리함수와 이차함수의 대칭과 넓이",
    "tags": [
      "수학(하)",
      "무리함수",
      "대칭이동",
      "넓이"
    ],
    "content": "함수 $f(x)=\\begin{cases} 2x^2 & (x \\ge 0) \\\\ \\sqrt{-\\dfrac{1}{2}x} & (x < 0) \\end{cases}$의 그래프와 직선 $3x-5y+34=0$이 두 점 $A(2, 8)$, $B(-8, 2)$에서 만난다. 주어진 함수 $y=f(x)$의 그래프와 직선 $3x-5y+34=0$으로 둘러싸인 부분의 넓이는? [4.4점]",
    "choices": [
      "$17$",
      "$24$",
      "$30$",
      "$34$",
      "$68$"
    ],
    "answer": "④",
    "solution": "점 $A(2, 8)$을 원점을 중심으로 시계 반대 방향으로 $90^\\circ$ 회전이동하면 점 $B(-8, 2)$가 된다.\n마찬가지로 $x \\ge 0$에서 곡선 $y=2x^2$ 위의 임의의 점 $(t, 2t^2)$을 원점을 중심으로 시계 반대 방향으로 $90^\\circ$ 회전이동하면 $(-2t^2, t)$가 되며, 이는 $x=-2t^2 < 0$일 때 $y=\\sqrt{-\\dfrac{1}{2}x}$ 위의 점이다.\n따라서 곡선 $y=2x^2$ ($0 \\le x \\le 2$)와 선분 $OA$로 둘러싸인 부분의 넓이는 곡선 $y=\\sqrt{-\\dfrac{1}{2}x}$ ($-8 \\le x \\le 0$)와 선분 $OB$로 둘러싸인 부분의 넓이와 같다.\n구하는 넓이는 곡선 영역을 잘라 붙이면 삼각형 $OAB$의 넓이와 같으므로\n$\\dfrac{1}{2} |2 \\cdot 2 - 8 \\cdot (-8)| = \\dfrac{1}{2} |4+64| = 34$이다.",
    "questionPlan": {
      "reason": "원점 기준 $90^\\circ$ 회전 관계인 이차곡선과 무리곡선, 직선 사이의 넓이를 등적변형으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 곡선 조각의 회전 합동을 밝혀 구하는 넓이가 $\\triangle OAB$와 같음을 보인다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 $2$와 $1/2$로 바꾼 조각함수에서 $90^\\circ$ 회전 대칭성을 포착해 삼각형 $OAB$로 넓이를 환원하는 문항이다.",
    "primaryMethod": "$y=2x^2$ ($x\\ge 0$)과 $y=\\sqrt{-\\frac{1}{2}x}$ ($x<0$)가 원점 중심 $90^\\circ$ 회전 관계임을 이용해 $\\triangle OAB$ 넓이를 구한다.",
    "decisiveStep": "활꼴 형태의 두 영역이 합동이어서 $\\triangle OAB$의 넓이로 정확히 상쇄됨을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_AREA_BY_ROTATION"
    ],
    "conditionKeys": [
      "COND_ROTATION_SYM"
    ],
    "integrationPattern": "SYNTHESIS",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-118",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "category": "유리함수와 산술기하평균",
    "tags": [
      "수학(하)",
      "유리함수",
      "산술기하평균",
      "점과 직선 사이의 거리"
    ],
    "content": "유리함수 $y=\\dfrac{4}{x}$ ($x>0$)의 그래프 위의 점 $P(a, b)$에 대하여 원점 $O$와 점 $P$를 지나는 직선을 $l$이라 하자. 점 $P$에서 $y$축에 내린 수선의 발을 $R$, 점 $R$에서 직선 $l$에 내린 수선의 발을 $H$라 할 때, 선분 $RH$의 길이의 최댓값은? [4.4점]",
    "choices": [
      "$1$",
      "$\\sqrt{2}$",
      "$2$",
      "$2\\sqrt{2}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "점 $P(a, b)$가 $y=\\dfrac{4}{x}$ 위의 점이므로 $ab=4$ ($a>0, b>0$)이다.\n직선 $l$의 방정식은 $y=\\dfrac{b}{a}x$, 즉 $bx-ay=0$이고, 점 $R$의 좌표는 $(0, b)$이다.\n선분 $RH$의 길이는 점 $R(0, b)$와 직선 $l$ 사이의 거리이므로\n$\\overline{RH} = \\dfrac{|b \\cdot 0 - a \\cdot b|}{\\sqrt{a^2+b^2}} = \\dfrac{ab}{\\sqrt{a^2+b^2}} = \\dfrac{4}{\\sqrt{a^2+b^2}}$\n산술평균과 기하평균의 관계에 의해 $a^2+b^2 \\ge 2\\sqrt{a^2b^2} = 2ab = 8$이므로\n$\\overline{RH} \\le \\dfrac{4}{\\sqrt{8}} = \\sqrt{2}$이다. (등호는 $a=b=2$일 때 성립)\n따라서 최댓값은 $\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "수선의 발을 $y$축 위로 바꾸어 점과 직선 사이의 거리에 산술기하평균을 적용하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$R(0,b)$와 $bx-ay=0$ 사이 거리를 $\\frac{4}{\\sqrt{a^2+b^2}}$로 나타내고 $a^2+b^2 \\ge 2ab$를 쓴다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선의 발 기준을 $x$축에서 $y$축으로 전환해 좌표 설정과 거리 공식을 독립적으로 세우게 만든 문항이다.",
    "primaryMethod": "직선 $l: bx-ay=0$과 $R(0, b)$ 사이의 거리 $\\dfrac{ab}{\\sqrt{a^2+b^2}}$에 산술기하평균을 적용한다.",
    "decisiveStep": "$ab=4$와 $a^2+b^2 \\ge 2ab=8$을 연결해 분모의 최솟값을 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_AMGM"
    ],
    "conditionKeys": [
      "COND_AMGM_POSITIVE"
    ],
    "integrationPattern": "SYNTHESIS",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-113",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": null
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수와 삼각형 넓이의 최솟값",
    "tags": [
      "수학(하)",
      "유리함수",
      "산술기하평균",
      "넓이"
    ],
    "content": "유리함수 $y=\\dfrac{8}{x}$의 그래프의 제$1$사분면 위의 점 $A$와 두 점 $B(-2, -1)$, $C(2, -5)$를 꼭짓점으로 하는 삼각형 $ABC$의 넓이가 최소일 때, 점 $A$의 좌표를 $(p, q)$라 하자. 이때 $p+q$의 값과 삼각형 $ABC$의 넓이의 최솟값의 합은? [4.6점]",
    "choices": [
      "$4+8\\sqrt{2}$",
      "$6+8\\sqrt{2}$",
      "$4+12\\sqrt{2}$",
      "$6+10\\sqrt{2}$",
      "$6+12\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "두 점 $B(-2, -1)$, $C(2, -5)$를 지나는 직선 $BC$의 기울기는 $\\dfrac{-5-(-1)}{2-(-2)}=-1$이므로 직선 $BC$의 방정식은 $x+y+3=0$이다.\n선분 $BC$의 길이는 $\\overline{BC}=\\sqrt{(2-(-2))^2+(-5-(-1))^2}=4\\sqrt{2}$이다.\n점 $A$의 좌표를 $\\left(p, \\dfrac{8}{p}\\right)$ ($p>0$)라 하면 점 $A$에서 직선 $BC$까지의 거리 $d$는\n$d = \\dfrac{\\left|p+\\dfrac{8}{p}+3\\right|}{\\sqrt{2}} = \\dfrac{p+\\dfrac{8}{p}+3}{\\sqrt{2}}$\n산술평균과 기하평균의 관계에 의해 $p+\\dfrac{8}{p} \\ge 2\\sqrt{8} = 4\\sqrt{2}$이고, 등호는 $p=\\dfrac{8}{p}$, 즉 $p=2\\sqrt{2}$일 때 성립한다.\n이때 $q=\\dfrac{8}{2\\sqrt{2}}=2\\sqrt{2}$이므로 $p+q=4\\sqrt{2}$이다.\n또한 삼각형 $ABC$의 넓이의 최솟값은 $\\dfrac{1}{2} \\times 4\\sqrt{2} \\times \\dfrac{4\\sqrt{2}+3}{\\sqrt{2}} = 6+8\\sqrt{2}$이다.\n따라서 구하는 합은 $4\\sqrt{2}+(6+8\\sqrt{2})=6+12\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "삼각형 넓이의 최솟값뿐만 아니라 등호 성립 조건에서의 점 $A$ 좌표 합을 함께 묻는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직선 $BC$ 방정식과 거리에 산술기하평균을 적용해 최솟값과 등호 조건의 $(p,q)$를 모두 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 넓이 최솟값만 묻던 기존 문항에 등호 성립 시점의 좌표 $(p,q)$까지 계산해 합산하도록 심화시킨 문항이다.",
    "primaryMethod": "직선 $BC: x+y+3=0$과 점 $A(p, 8/p)$ 사이 거리에 산술기하평균을 써서 최솟값과 등호 조건 $p=2\\sqrt{2}$를 구한다.",
    "decisiveStep": "등호 성립 조건 $p=\\dfrac{8}{p}$에서 $p=q=2\\sqrt{2}$를 함께 구해 합산하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_AMGM"
    ],
    "conditionKeys": [
      "COND_AMGM_EQUALITY"
    ],
    "integrationPattern": "SYNTHESIS",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-113",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.6,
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
    "category": "역함수의 그래프와 도형의 넓이",
    "tags": [
      "수학(하)",
      "역함수",
      "일차함수",
      "넓이"
    ],
    "content": "원점을 지나는 일차함수 $y=f(x)$의 그래프가 $x$축의 양의 방향과 이루는 예각의 크기는 $15^\\circ$이다. 함수 $f$의 역함수를 $g$라 할 때, 양수 $k$에 대하여 직선 $y=g(x-k)+k$가 두 직선 $y=x$, $y=f(x)$와 만나는 점을 각각 $A, B$라 하자. 삼각형 $OAB$의 넓이가 $8\\sqrt{3}$일 때, $k^2$의 값은? [4.6점]",
    "choices": [
      "$24$",
      "$32$",
      "$36$",
      "$48$",
      "$64$"
    ],
    "answer": "④",
    "solution": "직선 $y=f(x)$가 $x$축의 양의 방향과 이루는 각이 $15^\\circ$이고 직선 $y=x$가 $x$축의 양의 방향과 이루는 각이 $45^\\circ$이므로 두 직선이 이루는 예각의 크기는 $45^\\circ - 15^\\circ = 30^\\circ$이다.\n역함수 $y=g(x)$는 $y=f(x)$를 직선 $y=x$에 대하여 대칭이동한 직선이므로 $y=x$와 이루는 각도 $30^\\circ$이다.\n직선 $y=g(x-k)+k$는 $y=g(x)$를 $x$축으로 $k$, $y$축으로 $k$만큼 평행이동한 직선이므로 직선 $y=x$ 위의 점 $A(k, k)$를 지난다.\n따라서 $\\overline{OA} = \\sqrt{2}k$이고, 삼각형 $OAB$에서 $\\angle AOB = 30^\\circ$, $\\angle OAB = 30^\\circ$, $\\angle OBA = 120^\\circ$인 이등변삼각형이 된다.\n점 $B$에서 선분 $OA$에 내린 수선의 길이는 $\\dfrac{\\overline{OA}}{2} \\tan 30^\\circ = \\dfrac{\\sqrt{2}k}{2\\sqrt{3}}$이므로\n$\\triangle OAB = \\dfrac{1}{2} \\cdot \\sqrt{2}k \\cdot \\dfrac{\\sqrt{2}k}{2\\sqrt{3}} = \\dfrac{\\sqrt{3}}{6}k^2 = 8\\sqrt{3}$\n따라서 $k^2 = 48$이다.",
    "questionPlan": {
      "reason": "원점 통과 직선의 기울기 각도를 $15^\\circ$로 주어 역함수 평행이동과 이등변삼각형 넓이를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$A(k,k)$와 $\\angle AOB=\\angle OAB=30^\\circ$인 이등변삼각형 성질로 넓이 식을 세운다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 $x$축이 이루는 각 $15^\\circ$ 조건에서 $y=x$와의 사잇각 $30^\\circ$를 이끌어내어 이등변삼각형 넓이로 $k^2$을 구하는 문항이다.",
    "primaryMethod": "직선 $y=g(x-k)+k$가 $A(k,k)$를 지나고 $y=x$와 $30^\\circ$를 이룸을 이용해 이등변삼각형 $\\triangle OAB$의 넓이를 구한다.",
    "decisiveStep": "원점 대칭과 $(k,k)$ 평행이동에서 $A(k,k)$ 및 $\\angle AOB=\\angle OAB=30^\\circ$를 읽어내는 단계이다.",
    "crossConceptKeys": [
      "CC_INVERSE_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_LINE_ANGLE"
    ],
    "integrationPattern": "SYNTHESIS",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수와 무리함수의 교점",
    "tags": [
      "수학(하)",
      "유리함수",
      "무리함수",
      "단답형"
    ],
    "content": "<단답형 1> 두 함수 $y=\\dfrac{2x+1}{x-1}$, $y=-\\sqrt{x-k}$의 그래프가 만나지 않도록 하는 실수 $k$의 값의 범위를 구하시오. [4점]",
    "choices": [],
    "answer": "$k \\ge 1$",
    "solution": "유리함수 $y=\\dfrac{2x+1}{x-1}=2+\\dfrac{3}{x-1}$의 그래프는 점근선 $x=1, y=2$를 가지며,\n- $x > 1$인 구간에서는 항상 $y > 2$이다.\n- $x < 1$인 구간에서는 $x=-\\dfrac{1}{2}$일 때 $y=0$이고, $-\\dfrac{1}{2} \\le x < 1$에서 $y \\le 0$이며 $x \\to 1^-$일 때 $y \\to -\\infty$이다.\n한편 무리함수 $y=-\\sqrt{x-k}$의 그래프는 점 $(k, 0)$에서 시작하여 오른쪽 아래($x \\ge k, y \\le 0$)로 뻗어 나간다.\n따라서 두 그래프가 만나지 않으려면 무리함수의 정의역 $x \\ge k$가 유리함수의 $y \\le 0$인 구간 $(-\\infty, 1)$과 겹치지 않아야 하므로 $k \\ge 1$이어야 한다.",
    "questionPlan": {
      "reason": "유리함수와 아래쪽으로 향하는 무리함수가 만나지 않을 조건을 구하는 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "유리함수가 $y\\le 0$인 구간이 $x<1$에 있음을 확인하고 $k\\ge 1$을 도출한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 1개/2개 조건이던 기존 문항에서 $y=-\\sqrt{x-k}$로 부호를 바꾸고 '만나지 않도록' 하는 경계 $k\\ge 1$을 찾도록 전환하였다.",
    "primaryMethod": "$y=-\\sqrt{x-k} \\le 0$이므로 유리함수의 $y \\le 0$인 영역($x<1$)과 만나지 않을 조건 $k \\ge 1$을 구한다.",
    "decisiveStep": "$k=1$일 때도 유리함수가 $x=1$에서 정의되지 않아 교점이 생기지 않음을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_IRRATIONAL_LINK"
    ],
    "conditionKeys": [
      "COND_DOMAIN_DISJOINT"
    ],
    "integrationPattern": "SYNTHESIS",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-114",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "조건을 만족시키는 경우의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "단답형"
    ],
    "content": "<단답형 2> 그림과 같이 직사각형 $4$개가 한 줄로 이어져 있고, 가운데 두 직사각형의 위쪽 변과 아래쪽 변에 정삼각형이 각각 $1$개씩 붙어 있는 도형이 있다. 숫자 $1, 2, 3, 4, 5, 6$ 중에서 같은 수를 여러 번 사용하는 것을 허락하여 $6$개의 수를 택해 $6$개의 다각형 내부에 하나씩 적을 때, 다음 조건을 만족시키는 경우의 수를 구하시오. [6점]<br><svg viewBox=\"0 0 260 170\" width=\"240\" height=\"156\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><rect x=\"30\" y=\"60\" width=\"50\" height=\"50\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.6\"/><rect x=\"80\" y=\"60\" width=\"50\" height=\"50\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.6\"/><rect x=\"130\" y=\"60\" width=\"50\" height=\"50\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.6\"/><rect x=\"180\" y=\"60\" width=\"50\" height=\"50\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"80,60 130,60 105,17\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"130,110 180,110 155,153\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/></svg><br><div class=\"note-box\">(가) $4$개의 직사각형에 적힌 수는 두 정삼각형에 적힌 수보다 모두 작다.<br>(나) 변을 공유하는 두 직사각형에 적힌 수는 서로 다르다.<br>(다) 두 정삼각형에 적힌 수의 합은 $9$ 이상이다.</div>",
    "choices": [],
    "answer": "$744$",
    "solution": "두 정삼각형에 적힌 수를 $t_1, t_2$라 하고 $m = \\min(t_1, t_2)$라 하자.\n조건 (가), (나)에 의해 $4$개의 직사각형에는 $1$부터 $m-1$까지의 $m-1$개의 수 중에서 인접한 두 수가 다르도록 적어야 하므로, 가능한 경우의 수는 $(m-1)(m-2)^3$이다. (단, $m \\ge 3$)\n조건 (다) $t_1+t_2 \\ge 9$를 만족시키는 $(t_1, t_2)$를 $m$의 값에 따라 분류하면 다음과 같다.\n- $m=3$: $(3,6), (6,3)$의 $2$가지 $\\implies 2 \\times (2 \\times 1^3) = 4$\n- $m=4$: $(4,5), (5,4), (4,6), (6,4)$의 $4$가지 $\\implies 4 \\times (3 \\times 2^3) = 96$\n- $m=5$: $(5,5), (5,6), (6,5)$의 $3$가지 $\\implies 3 \\times (4 \\times 3^3) = 324$\n- $m=6$: $(6,6)$의 $1$가지 $\\implies 1 \\times (5 \\times 4^3) = 320$\n따라서 구하는 전체 경우의 수는 $4 + 96 + 324 + 320 = 744$이다.",
    "questionPlan": {
      "reason": "4개 직사각형과 2개 정삼각형에 합의 조건 (다)가 추가된 고난도 경우의 수 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 삼각형 수의 최솟값 $m$으로 분류하여 $(m-1)(m-2)^3$과 순서쌍 개수를 곱해 합한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형을 4개로 늘리고 두 정삼각형 수의 합이 9 이상이라는 조건을 추가해 최솟값 $m$ 기준 분류가 필요한 최고난도 문항이다.",
    "primaryMethod": "두 정삼각형 수의 최솟값 $m$을 기준으로 $(t_1, t_2)$를 분류하고 각 경우의 직사각형 배열 수 $(m-1)(m-2)^3$을 곱한다.",
    "decisiveStep": "직사각형에 올 수 있는 수의 개수가 두 정삼각형 수 중 작은 값 $m$에 의해 $m-1$개로 결정됨을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_MIN_BOUND_COUNT"
    ],
    "conditionKeys": [
      "COND_SUM_LOWER_BOUND",
      "COND_ADJACENT_DIFF"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "무리함수와 역함수의 교점 개수",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "서술형"
    ],
    "content": "<서·논술형 1> 함수 $f(x)=\\sqrt{ax-18}+3$ $(a \\ge 6)$에 대하여 집합 $\\left\\{x \\,\\middle|\\, x \\ge 3\\right\\}$에서 정의된 함수<br>$g(x)=\\begin{cases} f(x) & (f(x) \\ge f^{-1}(x)\\text{인 경우}) \\\\ f^{-1}(x) & (f(x) < f^{-1}(x)\\text{인 경우}) \\end{cases}$<br>가 있다. 실수 $t$ $(t \\ge 0)$에 대하여 함수 $y=g(x)$의 그래프와 직선 $y=x+t$가 만나는 서로 다른 점의 개수를 $h(t)$라 하자. $h(t)=2$를 만족시키는 $t$가 $t=0$, $t=\\dfrac{3}{2}$일 때, $g(12)$의 값을 풀이 과정과 함께 상세하게 서술하시오. (단, $a$는 상수) [10점]",
    "choices": [],
    "answer": "$\\dfrac{33}{2}$",
    "solution": "$y=f(x)$는 증가하는 무리함수이므로 $y=f(x)$와 $y=f^{-1}(x)$의 교점은 직선 $y=x$ 위에 있다.\n$h(0)=2$이므로 방정식 $\\sqrt{ax-18}+3=x$ ($x \\ge 3$)는 서로 다른 두 실근을 갖는다.\n양변을 제곱하면 $x^2-(a+6)x+27=0$이다. $a>6$이면 좌변에 $x=3$을 대입한 값이 $18-3a<0$이므로 두 근 중 하나는 $3$보다 작다. 따라서 $a=6$이다.\n이때 $3\\le x\\le9$에서는 $g(x)=f(x)$이고 $x\\ge9$에서는 $g(x)=f^{-1}(x)$이다. 앞 구간에서 $u=\\sqrt{6x-18}$로 놓으면 $0\\le u\\le6$이고 $g(x)-x=\\dfrac32-\\dfrac{(u-3)^2}{6}$이다. 뒤 구간에서는 $g(x)-x=\\dfrac{(x-6)^2-9}{6}$이므로 $0$에서부터 계속 증가한다. 따라서 양수 $t$ 중 교점이 두 개인 경우는 $t=\\dfrac32$뿐이다.\n\n$x=12 > 9$에서는 $f(12) < f^{-1}(12)$이므로 $g(12)=f^{-1}(12)$이다.\n$f^{-1}(12)=p$라 하면 $\\sqrt{6p-18}+3=12 \\implies \\sqrt{6p-18}=9 \\implies 6p-18=81 \\implies p=\\dfrac{33}{2}$이다.\n따라서 $g(12)=\\dfrac{33}{2}$이다.",
    "questionPlan": {
      "reason": "$\\max(f(x), f^{-1}(x))$ 형태의 함수와 직선 $y=x+t$의 교점 개수 함수 $h(t)=2$ 조건을 해석하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$t=3/2$에서 $y=x+t$가 $f(x)$에 접함을 판별식 $D=0$으로 풀어 $a=6$을 구하고 $g(12)=f^{-1}(12)$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수와의 대소 비교로 정의된 함수 $g(x)$의 그래프에서 $h(t)=2$의 기하학적 의미를 접선 조건으로 전환해 푸는 최고난도 서술형 문항이다.",
    "primaryMethod": "$t=\\dfrac{3}{2}$일 때 $y=x+t$가 $y=f(x)$에 접함을 판별식으로 풀어 $a=6$을 구한 뒤 $g(12)=f^{-1}(12)$를 계산한다.",
    "decisiveStep": "$h(t)=2$가 성립하는 양수 $t$가 직선 $y=x+t$와 $y=f(x)$가 접하는 순간임을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_MAX_F_FINV_TANGENCY"
    ],
    "conditionKeys": [
      "COND_TANGENCY_D0",
      "COND_INVERSE_SWAP"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수와 도형의 대칭성",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭성",
      "서술형"
    ],
    "content": "<서·논술형 2> 곡선 $y=-\\dfrac{4}{x}$와 직선 $y=x+k$가 제$2$사분면에서 만나는 서로 다른 두 점을 각각 $A, B$라 하자. $\\angle ABC=90^\\circ$인 점 $C$가 곡선 $y=-\\dfrac{4}{x}$ 위에 있고 $\\overline{AC}=4\\sqrt{5}$일 때, 상수 $k$에 대하여 $k^2$의 값을 풀이 과정과 함께 상세하게 서술하시오. (단, $k > 4$) [10점]",
    "choices": [],
    "answer": "$28$",
    "solution": "두 점 $A, B$의 좌표를 각각 $A\\left(a, -\\dfrac{4}{a}\\right)$, $B\\left(b, -\\dfrac{4}{b}\\right)$ ($a < 0, b < 0$)라 하자.\n곡선 $y=-\\dfrac{4}{x}$와 직선 $y=x+k$가 모두 직선 $y=-x$에 대하여 대칭이므로, 두 점 $A, B$는 직선 $y=-x$에 대하여 대칭이다. 따라서 $a = \\dfrac{4}{b}$이다.\n직선 $AB$의 기울기가 $1$이고 $\\angle ABC=90^\\circ$이므로 직선 $BC$의 기울기는 $-1$이다.\n점 $C$의 좌표를 $\\left(c, -\\dfrac{4}{c}\\right)$라 하면 직선 $BC$의 기울기는\n$\\dfrac{-\\frac{4}{c}-\\left(-\\frac{4}{b}\\right)}{c-b} = \\dfrac{4}{bc} = -1 \\implies bc = -4$\n따라서 $c = -\\dfrac{4}{b} = -a$이므로 점 $C$의 좌표는 $\\left(-a, \\dfrac{4}{a}\\right)$이며, 두 점 $A, C$는 원점 $O$에 대하여 대칭이다.\n즉, $\\overline{AC} = 2\\overline{OA} = 4\\sqrt{5}$에서 $\\overline{OA} = 2\\sqrt{5}$이므로\n$a^2 + \\left(-\\dfrac{4}{a}\\right)^2 = a^2 + \\dfrac{16}{a^2} = (2\\sqrt{5})^2 = 20$\n한편 점 $A\\left(a, -\\dfrac{4}{a}\\right)$가 직선 $y=x+k$ 위의 점이므로 $k = -\\dfrac{4}{a}-a$이다.\n따라서 $k^2 = \\left(a+\\dfrac{4}{a}\\right)^2 = a^2 + \\dfrac{16}{a^2} + 8 = 20 + 8 = 28$이다.",
    "questionPlan": {
      "reason": "유리함수 위 직각삼각형에서 원점 대칭성과 $y=-x$ 대칭성을 결합해 $k^2$을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$y=-x$ 대칭과 기울기 $-1$ 조건으로 $A, C$가 원점 대칭임을 보이고 곱셈공식으로 $k^2$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각 조건과 유리함수의 두 대칭성($y=-x$ 대칭, 원점 대칭)을 모두 연결해 곱셈공식 변형으로 $k^2$을 구하는 최고난도 서술형 문항이다.",
    "primaryMethod": "$A, B$의 $y=-x$ 대칭성과 직선 $BC$의 기울기 $-1$에서 $A, C$가 원점 대칭임을 유도해 $\\overline{OA}=2\\sqrt{5}$를 얻는다.",
    "decisiveStep": "$bc=-4$와 $a=4/b$를 결합해 $c=-a$, 즉 $A$와 $C$가 원점 대칭임을 밝히는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_SYMMETRY_TRI"
    ],
    "conditionKeys": [
      "COND_PERPENDICULAR",
      "COND_ORIGIN_SYM"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-114",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  }
];
