window.examTitle = "21_순천고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2021 순천고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_순천고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/21_순천고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    5,
    2,
    4,
    5,
    5,
    3,
    2,
    2,
    1,
    1,
    2,
    3,
    1,
    4,
    3,
    3,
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
    "points": 3.9,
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
    "category": "유리식의 사칙연산",
    "tags": [
      "수학(하)",
      "유리식",
      "통분",
      "인수분해"
    ],
    "content": "다음 중 유리식 계산이 옳은 것은? [3.9점]",
    "choices": [
      "$\\dfrac{x^2 - 1}{x^2 + 2x} \\div \\dfrac{x + 1}{x + 2} = \\dfrac{x - 1}{x}$",
      "$\\dfrac{1}{x - 1} - \\dfrac{2}{x + 1} = \\dfrac{-x - 3}{x^2 - 1}$",
      "$\\dfrac{x^2 + 2x - 3}{x^3 + 1} = \\dfrac{x - 3}{x^2 - x + 1}$",
      "$\\dfrac{2x - 1}{x^2 - 4} \\times \\dfrac{x + 2}{x} = \\dfrac{2x - 1}{x(x + 2)}$",
      "$\\dfrac{2}{x} + \\dfrac{x}{x - 2} = \\dfrac{x^2 + 2x + 4}{x(x - 2)}$"
    ],
    "answer": "①",
    "solution": "① $\\dfrac{(x - 1)(x + 1)}{x(x + 2)} \\times \\dfrac{x + 2}{x + 1} = \\dfrac{x - 1}{x}$ (옳음)\n② $\\dfrac{(x + 1) - 2(x - 1)}{x^2 - 1} = \\dfrac{-x + 3}{x^2 - 1} \\ne \\dfrac{-x - 3}{x^2 - 1}$\n③ 분자는 $(x + 3)(x - 1)$이고 분모는 $(x + 1)(x^2 - x + 1)$이므로 약분되지 않는다.\n④ $\\dfrac{2x - 1}{(x - 2)(x + 2)} \\times \\dfrac{x + 2}{x} = \\dfrac{2x - 1}{x(x - 2)}$\n⑤ $\\dfrac{2(x - 2) + x^2}{x(x - 2)} = \\dfrac{x^2 + 2x - 4}{x(x - 2)}$\n따라서 옳은 것은 ①이다.",
    "questionPlan": {
      "reason": "5개 유리식의 사칙연산 결과 중 옳은 식 1개를 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 약분과 통분으로 각 선지를 직접 계산해 ①만 참임을 보인다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수식의 나눗셈·뺄셈·곱셈·덧셈 $5$개 선지를 인수분해와 통분으로 검증하는 문항이다.",
    "primaryMethod": "다항식을 인수분해하여 약분하거나 분모를 통분하여 각 선지의 등식 성립 여부를 판별한다.",
    "decisiveStep": "①에서 나눗셈을 역수의 곱셈으로 바꾸어 $(x+1)(x+2)$가 약분됨을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "points": 3.7,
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
    "category": "유리함수의 점근선과 계수",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선",
      "계수비교"
    ],
    "content": "유리함수 $y = \\dfrac{ax + 5}{2x + b}$의 그래프의 두 점근선의 방정식이 $x = -3$, $y = 2$일 때, $a + b$의 값은? (단, $a, b$는 상수이다.) [3.7점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "수직점근선은 분모 $2x + b = 0$에서 $x = -\\dfrac{b}{2} = -3$이므로 $b = 6$이다.\n수평점근선은 분자와 분모의 $x$의 계수의 비에서 $y = \\dfrac{a}{2} = 2$이므로 $a = 4$이다.\n따라서 $a + b = 4 + 6 = 10$이다.",
    "questionPlan": {
      "reason": "유리함수의 두 점근선 방정식에서 분자·분모의 미정계수를 구하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모=0에서 b=6, x계수비에서 a=4를 구해 합산하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 방정식 $x=-3, y=2$를 분모의 $0$과 $x$계수의 비에 바로 대응시키는 기본 문항이다.",
    "primaryMethod": "분모 $2x+b=0$에 $x=-3$을 대입해 $b=6$을, 계수비 $\\frac{a}{2}=2$에서 $a=4$를 구한다.",
    "decisiveStep": "분모의 $x$계수가 $2$임을 반영하여 $\\frac{a}{2}=2$로 계산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-110",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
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
    "category": "양 끝 조건이 있는 순열",
    "tags": [
      "수학(하)",
      "순열",
      "곱의법칙"
    ],
    "content": "남학생 $3$명과 여학생 $3$명이 일렬로 줄을 설 때, 양 끝에 모두 여학생이 서는 경우의 수는? [3.6점]",
    "choices": [
      "$120$",
      "$144$",
      "$192$",
      "$216$",
      "$288$"
    ],
    "answer": "②",
    "solution": "양 끝의 $2$개의 자리에 여학생 $3$명 중 $2$명을 세우는 경우의 수는 ${}_3\\mathrm{P}_2 = 3 \\times 2 = 6$가지이다.\n남은 $4$명의 학생을 가운데 $4$개의 자리에 일렬로 세우는 경우의 수는 $4! = 24$가지이다.\n곱의 법칙에 의하여 구하는 경우의 수는 $6 \\times 24 = 144$이다.",
    "questionPlan": {
      "reason": "남학생 3명, 여학생 3명을 일렬로 세울 때 양 끝에 여학생이 서는 경우의 수를 구하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양 끝 3P2=6과 가운데 4!=24를 곱해 144를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝 자리 제한 조건을 먼저 배치한 뒤 나머지 자리를 배열하는 기본 순열 문항이다.",
    "primaryMethod": "양 끝에 여학생 $2$명을 ${}_3\\mathrm{P}_2$로 세우고 가운데 $4$명을 $4!$로 배열한다.",
    "decisiveStep": "제한 조건이 있는 양 끝 자리를 먼저 결정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "points": 3.4,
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
    "category": "순열과 조합 방정식",
    "tags": [
      "수학(하)",
      "순열",
      "조합",
      "방정식"
    ],
    "content": "${}_n\\mathrm{P}_2 + {}_n\\mathrm{C}_2 = 45$를 만족시키는 자연수 $n$의 값은? [3.4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "${}_n\\mathrm{P}_2 = n(n - 1)$, ${}_n\\mathrm{C}_2 = \\dfrac{n(n - 1)}{2}$이므로\n$n(n - 1) + \\dfrac{n(n - 1)}{2} = \\dfrac{3}{2}n(n - 1) = 45$\n양변에 $\\dfrac{2}{3}$를 곱하면 $n(n - 1) = 30 = 6 \\times 5$\n$n$은 자연수이므로 $n = 6$이다.",
    "questionPlan": {
      "reason": "순열과 조합의 기호 nP2 + nC2 = 45에서 자연수 n을 구하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(n-1)로 묶어 n(n-1)=30을 풀면 n=6이 되어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "${}_n\\mathrm{P}_2$와 ${}_n\\mathrm{C}_2$를 $n$의 식으로 나타내어 일차적 인수분해로 $n$을 구하는 기본 문항이다.",
    "primaryMethod": "${}_n\\mathrm{P}_2 = n(n-1)$, ${}_n\\mathrm{C}_2 = \\frac{n(n-1)}{2}$를 대입해 $n(n-1)=30$을 푼다.",
    "decisiveStep": "두 항을 $\\frac{3}{2}n(n-1)$로 묶어내는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-129",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "H15-SB-08-COMBINATION_BASIC",
    "category": "조합 수 방정식",
    "tags": [
      "수학(하)",
      "조합",
      "방정식"
    ],
    "content": "${}_{n+1}\\mathrm{C}_3 = 35$를 만족시키는 자연수 $n$의 값은? [3.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "${}_{n+1}\\mathrm{C}_3 = \\dfrac{(n + 1)n(n - 1)}{3 \\times 2 \\times 1} = 35$이므로\n$(n + 1)n(n - 1) = 35 \\times 6 = 210 = 7 \\times 6 \\times 5$\n따라서 $n = 6$이다.",
    "questionPlan": {
      "reason": "조합식 {}_{n+1}C_3 = 35를 만족시키는 자연수 n을 구하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(n+1)n(n-1)=210=7×6×5로 연속 세 자연수의 곱을 비교해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합 공식을 연속 세 자연수의 곱 $(n+1)n(n-1)=210$으로 바꾸어 $n$을 구하는 기본 문항이다.",
    "primaryMethod": "${}_{n+1}\\mathrm{C}_3$을 분수식으로 풀어 $(n+1)n(n-1)=7\\times 6\\times 5$에서 $n=6$을 구한다.",
    "decisiveStep": "$210$을 연속하는 세 자연수의 곱 $7\\times 6\\times 5$로 분해하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 3.5,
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
    "category": "여사건을 이용한 조합",
    "tags": [
      "수학(하)",
      "조합",
      "여사건"
    ],
    "content": "남학생 $5$명과 여학생 $4$명으로 이루어진 동아리에서 대표 $3$명을 뽑을 때, 적어도 한 명의 여학생을 포함하여 뽑는 경우의 수는? [3.5점]",
    "choices": [
      "$54$",
      "$60$",
      "$64$",
      "$70$",
      "$74$"
    ],
    "answer": "⑤",
    "solution": "전체 $9$명 중에서 대표 $3$명을 뽑는 전체 경우의 수는\n${}_9\\mathrm{C}_3 = \\dfrac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84$\n모두 남학생만 뽑히는 경우의 수는\n${}_5\\mathrm{C}_3 = {}_5\\mathrm{C}_2 = \\dfrac{5 \\times 4}{2 \\times 1} = 10$\n여사건에 의하여 적어도 한 명의 여학생이 포함되는 경우의 수는 $84 - 10 = 74$이다.",
    "questionPlan": {
      "reason": "전체 9명 중 대표 3명을 뽑을 때 적어도 1명의 여학생을 포함하는 경우의 수를 여사건으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "9C3 - 5C3 = 84 - 10 = 74로 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "‘적어도 한 명의 여학생’ 조건을 전체 조합에서 남학생만 뽑는 경우를 빼서 구하는 기본 문항이다.",
    "primaryMethod": "전체 경우 ${}_9\\mathrm{C}_3$에서 남학생만 $3$명 뽑는 ${}_5\\mathrm{C}_3$을 뺀다.",
    "decisiveStep": "여사건인 ‘모두 남학생인 경우’를 정확히 설정해 빼는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AT_LEAST_ONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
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
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "조 나누기와 분배",
    "tags": [
      "수학(하)",
      "조합",
      "조나누기",
      "분배"
    ],
    "content": "$8$명의 학생을 $3$명, $3$명, $2$명의 $3$개 조로 나눈 뒤, 세 개의 봉사 장소 $A, B, C$에 각각 배정하는 경우의 수는? [3.8점]",
    "choices": [
      "$840$",
      "$1120$",
      "$1680$",
      "$2240$",
      "$3360$"
    ],
    "answer": "③",
    "solution": "먼저 $8$명을 $3$명, $3$명, $2$명의 $3$개 조로 나누는 경우의 수는 인원수가 같은 조가 $2$개 있으므로\n${}_8\\mathrm{C}_3 \\times {}_5\\mathrm{C}_3 \\times {}_2\\mathrm{C}_2 \\times \\dfrac{1}{2!} = 56 \\times 10 \\times 1 \\times \\dfrac{1}{2} = 280$\n이제 나눈 $3$개 조를 서로 다른 봉사 장소 $A, B, C$에 배정하는 경우의 수는 $3! = 6$가지이다.\n곱의 법칙에 의하여 구하는 경우의 수는 $280 \\times 6 = 1680$이다.",
    "questionPlan": {
      "reason": "8명을 3,3,2명으로 분할한 뒤 서로 다른 3개 장소에 분배하는 경우의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분할 수 280에 장소 배정 3!=6을 곱해 1680을 도출하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 인원 조가 있는 분할에서 $\\frac{1}{2!}$로 나눈 뒤 서로 다른 $3$곳에 배정하는 $3!$을 곱하는 문항이다.",
    "primaryMethod": "조 분할 ${}_8\\mathrm{C}_3\\cdot{}_5\\mathrm{C}_3\\cdot\\frac{1}{2!}$을 계산한 뒤 장소 배정 $3!$을 곱한다.",
    "decisiveStep": "분할 시 $2!$로 나눈 다음 서로 다른 장소 배정을 위해 $3!$을 곱하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-132",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.7,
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
    "content": "무리함수 $y = \\sqrt{4 - 2x}$의 그래프와 직선 $y = -x + k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위가 $a \\le k < b$일 때, $b - a$의 값은? [4.7점]",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "②",
    "solution": "무리함수 $y = \\sqrt{4 - 2x}$의 그래프는 점 $(2, 0)$을 시작점으로 하여 왼쪽 위로 뻗어 나간다.\n(1) 직선 $y = -x + k$가 점 $(2, 0)$을 지날 때:\n$0 = -2 + k \\implies k = 2$ (교점 $(2, 0), (0, 2)$로 서로 다른 두 점에서 만난다.)\n(2) 직선 $y = -x + k$가 곡선 $y = \\sqrt{4 - 2x}$에 접할 때:\n$\\sqrt{4 - 2x} = -x + k$의 양변을 제곱하여 정리하면\n$4 - 2x = x^2 - 2kx + k^2 \\iff x^2 - 2(k - 1)x + k^2 - 4 = 0$\n판별식 $D/4 = (k - 1)^2 - (k^2 - 4) = -2k + 5 = 0 \\implies k = \\dfrac{5}{2}$\n따라서 서로 다른 두 점에서 만나는 범위는 $2 \\le k < \\dfrac{5}{2}$이므로\n$a = 2$, $b = \\dfrac{5}{2}$이고, $b - a = \\dfrac{5}{2} - 2 = \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "reason": "x<=2 방향 무리함수와 기울기 -1 직선이 두 점에서 만나는 k의 범위 길이를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점 (2,0) 대입으로 k=2, 판별식 D=0으로 k=5/2를 구해 차이를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "왼쪽 위로 향하는 무리함수의 시작점 통과와 접선 경계를 모두 구해 구간의 길이 $b-a$를 구하는 문항이다.",
    "primaryMethod": "시작점 $(2,0)$을 지나는 $k=2$와 접할 때 판별식 $D=0$의 $k=\\frac{5}{2}$를 구해 차를 계산한다.",
    "decisiveStep": "음의 $x$계수 무리함수의 방향을 파악하고 접선 조건을 세우는 단계이다.",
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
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
    "category": "무리함수의 성질과 대칭",
    "tags": [
      "수학(하)",
      "무리함수",
      "정의역",
      "치역",
      "대칭이동"
    ],
    "content": "함수 $y = -\\sqrt{-ax}$ ($a \\ne 0$)에 대한 설명으로 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $a$는 상수이다.) [4.2점]<div class=\"question-note-box\">&lt;보기&gt;<br>ㄱ. $a > 0$일 때, 정의역은 $\\{x \\mid x \\le 0\\}$이다.<br>ㄴ. $a$의 부호에 관계없이 치역은 $\\{y \\mid y \\le 0\\}$이다.<br>ㄷ. $a < 0$일 때, 그래프는 원점을 지나고 제$1$사분면을 지난다.<br>ㄹ. 함수 $y = -\\sqrt{-ax}$의 그래프는 함수 $y = \\sqrt{ax}$의 그래프와 $y$축에 대하여 대칭이다.</div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㄹ"
    ],
    "answer": "②",
    "solution": "ㄱ. $a > 0$일 때 근호 안 $-ax \\ge 0$에서 $x \\le 0$이므로 정의역은 $\\{x \\mid x \\le 0\\}$이다. (참)\nㄴ. 근호 앞의 부호가 음수이므로 $a$의 부호에 관계없이 $y = -\\sqrt{-ax} \\le 0$이다. 따라서 치역은 $\\{y \\mid y \\le 0\\}$이다. (참)\nㄷ. $a < 0$일 때 $-a > 0$이므로 정의역은 $x \\ge 0$, 치역은 $y \\le 0$이다. 따라서 그래프는 원점을 지나고 제$4$사분면을 지난다. (거짓)\nㄹ. $y = \\sqrt{ax}$의 그래프를 원점에 대하여 대칭이동하면 $-y = \\sqrt{a(-x)}$, 즉 $y = -\\sqrt{-ax}$가 된다. 따라서 $y$축 대칭이 아니라 원점 대칭이다. (거짓)\n그러므로 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "미지수 부호가 포함된 무리함수 y=-sqrt(-ax)의 정의역·치역·사분면·대칭성을 판정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a>0과 a<0일 때 -ax>=0의 부호와 원점 대칭 변환을 확인하여 ㄱ, ㄴ이 참임을 보인다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $a$의 부호에 따른 정의역 변화와 원점 대칭 변환을 정확히 구분해야 하는 진위 판정 문항이다.",
    "primaryMethod": "근호 안 $-ax \\ge 0$을 $a$의 부호별로 풀고, $x \\to -x, y \\to -y$ 변환이 원점 대칭임을 확인한다.",
    "decisiveStep": "ㄷ의 사분면과 ㄹ의 대칭축($y$축 vs 원점)을 정확히 구분하는 단계이다.",
    "crossConceptKeys": [
      "CC_SYMMETRY_TRANSFORM"
    ],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-118",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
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
    "category": "무리함수 그래프의 계수 결정",
    "tags": [
      "수학(하)",
      "무리함수",
      "그래프",
      "평행이동"
    ],
    "content": "무리함수 $y = -\\sqrt{ax + b} + c$의 그래프가 다음 그림과 같을 때, $a + b + c$의 값은? (단, $a, b, c$는 상수이다.) [4.1점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 210 160\" width=\"205\" height=\"156\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:11px;\"><defs><marker id=\"arr10\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L10,5 L0,9 z\" fill=\"#111\"/></marker></defs><line x1=\"12\" y1=\"130.0\" x2=\"195\" y2=\"130.0\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr10)\"/><line x1=\"65.0\" y1=\"150\" x2=\"65.0\" y2=\"12\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr10)\"/><text x=\"198\" y=\"134.0\" font-style=\"italic\">x</text><text x=\"59.0\" y=\"10\" font-style=\"italic\">y</text><text x=\"55.0\" y=\"142.0\" font-style=\"italic\">O</text><line x1=\"33.0\" y1=\"130.0\" x2=\"33.0\" y2=\"50.0\" stroke=\"#777\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"65.0\" y1=\"50.0\" x2=\"33.0\" y2=\"50.0\" stroke=\"#777\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"33.0\" y=\"142.0\" text-anchor=\"middle\">-2</text><text x=\"71.0\" y=\"54.0\">4</text><circle cx=\"33.0\" cy=\"50.0\" r=\"2.5\" fill=\"#111\"/><circle cx=\"65.0\" cy=\"90.0\" r=\"2.5\" fill=\"#111\"/><text x=\"71.0\" y=\"86.0\">2</text><polyline points=\"33.0,50.0 39.4,67.9 45.8,75.3 52.2,81.0 58.6,85.8 65.0,90.0 71.4,93.8 77.8,97.3 84.2,100.6 90.6,103.7 97.0,106.6 103.4,109.3 109.8,112.0 116.2,114.5 122.6,116.9 129.0,119.3 135.4,121.6 141.8,123.8 148.2,125.9 154.6,128.0 161.0,130.0 167.4,132.0 173.8,133.9\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/></svg>",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "①",
    "solution": "주어진 그래프의 시작점이 $(-2, 4)$이므로 함수의 식을\n$y = -\\sqrt{a(x + 2)} + 4$ ($a > 0$)\n로 놓을 수 있다.\n그래프가 점 $(0, 2)$를 지나므로 $x = 0, y = 2$를 대입하면\n$2 = -\\sqrt{2a} + 4 \\implies \\sqrt{2a} = 2 \\implies 2a = 4 \\implies a = 2$\n따라서 $y = -\\sqrt{2(x + 2)} + 4 = -\\sqrt{2x + 4} + 4$이므로\n$a = 2, b = 4, c = 4$이고, $a + b + c = 2 + 4 + 4 = 10$이다.",
    "questionPlan": {
      "reason": "무리함수 그래프의 시작점 (-2,4)와 y절편 (0,2)를 읽어 계수 a, b, c를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점으로 y=-sqrt(a(x+2))+4를 세우고 (0,2)를 대입해 a=2를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 시작점 $(-2,4)$와 지나는 점 $(0,2)$를 읽어 무리함수 식의 계수를 구하는 문항이다.",
    "primaryMethod": "시작점 $(-2,4)$로 $y=-\\sqrt{a(x+2)}+4$를 세우고 점 $(0,2)$를 대입해 $a$를 구한다.",
    "decisiveStep": "시작점을 이용해 $y=-\\sqrt{a(x+2)}+4$ 형태로 먼저 식을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-119",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "category": "무리함수와 역함수의 교점 거리",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "두점사이의거리"
    ],
    "content": "함수 $y = \\sqrt{3x - 6} + 2$의 그래프와 그 역함수의 그래프가 서로 다른 두 점에서 만날 때, 이 두 점 사이의 거리는? [4.5점]",
    "choices": [
      "$3\\sqrt{2}$",
      "$4\\sqrt{2}$",
      "$5\\sqrt{2}$",
      "$6\\sqrt{2}$",
      "$7\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "함수 $y = \\sqrt{3x - 6} + 2$ ($x \\ge 2$)는 증가함수이므로 그 역함수의 그래프와의 교점은 직선 $y = x$ 위에 있다.\n따라서 $\\sqrt{3x - 6} + 2 = x$, 즉 $\\sqrt{3x - 6} = x - 2$ ($x \\ge 2$)\n양변을 제곱하여 정리하면\n$3x - 6 = (x - 2)^2 = x^2 - 4x + 4 \\iff x^2 - 7x + 10 = 0 \\iff (x - 2)(x - 5) = 0$\n$x = 2$ 또는 $x = 5$ (모두 $x \\ge 2$를 만족)\n따라서 두 교점은 $(2, 2)$, $(5, 5)$이고, 두 점 사이의 거리는\n$\\sqrt{(5 - 2)^2 + (5 - 2)^2} = \\sqrt{9 + 9} = 3\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "증가 무리함수와 그 역함수 그래프의 두 교점 사이 거리를 y=x와의 연립으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y=x와 연립해 교점 (2,2), (5,5)를 구하고 두 점 사이 거리 공식을 적용한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증가하는 무리함수와 역함수의 교점이 $y=x$ 위에 있음을 이용해 두 교점 사이의 거리를 구하는 문항이다.",
    "primaryMethod": "$\\sqrt{3x-6}+2=x$를 풀어 교점 $(2,2), (5,5)$를 구한 뒤 두 점 사이의 거리를 계산한다.",
    "decisiveStep": "증가함수와 역함수의 교점을 $y=x$와의 교점으로 치환하는 단계이다.",
    "crossConceptKeys": [
      "CC_DISTANCE_AREA_SYNTHESIS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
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
    "category": "자릿수 조건과 짝수 순열",
    "tags": [
      "수학(하)",
      "순열",
      "경우분류",
      "짝수"
    ],
    "content": "$1, 2, 3, 4, 5, 6$의 $6$개의 숫자를 모두 한 번씩 사용하여 여섯 자리의 자연수를 만들 때, $240000$보다 작은 짝수의 개수는? [4.4점]",
    "choices": [
      "$84$",
      "$96$",
      "$108$",
      "$120$",
      "$144$"
    ],
    "answer": "②",
    "solution": "$240000$보다 작은 짝수는 앞자리 숫자에 따라 다음과 같이 나뉜다.\n(1) 십만 자리 숫자가 $1$인 경우: 남은 숫자 $\\{2, 3, 4, 5, 6\\}$ 중 일의 자리에는 짝수 $2, 4, 6$의 $3$가지가 올 수 있고, 나머지 $4$자리는 $4! = 24$가지이므로 $3 \\times 24 = 72$개이다.\n(2) 십만 자리 숫자가 $2$, 만 자리 숫자가 $1$인 경우: 남은 숫자 $\\{3, 4, 5, 6\\}$ 중 일의 자리에는 짝수 $4, 6$의 $2$가지가 올 수 있고, 나머지 $3$자리는 $3! = 6$가지이므로 $2 \\times 6 = 12$개이다.\n(3) 십만 자리 숫자가 $2$, 만 자리 숫자가 $3$인 경우: 남은 숫자 $\\{1, 4, 5, 6\\}$ 중 일의 자리에는 짝수 $4, 6$의 $2$가지가 올 수 있고, 나머지 $3$자리는 $3! = 6$가지이므로 $2 \\times 6 = 12$개이다.\n따라서 구하는 짝수의 개수는 $72 + 12 + 12 = 96$이다.",
    "questionPlan": {
      "reason": "1~6 순열로 만든 6자리 자연수 중 240000 미만인 짝수의 개수를 앞자리 분류로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "1xxxxx(72), 21xxxx(12), 23xxxx(12) 세 경우의 일의 자리 짝수 조건을 세어 합산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상한 조건($<240000$)과 끝자리 짝수 조건을 동시에 만족시키도록 앞자리별로 경우를 나누는 문항이다.",
    "primaryMethod": "십만·만 자리를 $1\\square$, $21$, $23$으로 분류한 뒤 남은 숫자 중 일의 자리 짝수 개수와 나머지 순열을 곱한다.",
    "decisiveStep": "앞자리 $2$를 쓸 때 $2$가 일의 자리 후보에서 빠짐을 반영해 $2$가지로 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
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
    "points": 4.0,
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
    "category": "순서가 정해진 순열",
    "tags": [
      "수학(하)",
      "조합",
      "순열",
      "순서가정해진배열"
    ],
    "content": "$8$명의 농구 선수 중에서 $5$명을 뽑아 자유투 순서를 정할 때, 두 선수 $A, B$가 모두 포함되고 $A$가 $B$보다 먼저 던지도록 순서를 정하는 경우의 수는? [4.0점]",
    "choices": [
      "$720$",
      "$960$",
      "$1200$",
      "$1440$",
      "$1680$"
    ],
    "answer": "③",
    "solution": "$A, B$를 제외한 나머지 $6$명의 선수 중에서 함께 출전할 $3$명을 뽑는 경우의 수는\n${}_6\\mathrm{C}_3 = \\dfrac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20$\n이제 뽑힌 $5$명을 일렬로 세우는 $5!$가지 중에서 $A$가 $B$보다 앞서는 경우와 $B$가 $A$보다 앞서는 경우의 수가 같으므로 순서를 정하는 경우의 수는\n$\\dfrac{5!}{2} = \\dfrac{120}{2} = 60$\n(또는 $5$자리 중 $A, B$가 들어갈 $2$자리를 택하는 ${}_5\\mathrm{C}_2 = 10$가지에 나머지 $3$명을 배열하는 $3! = 6$가지를 곱해도 $10 \\times 6 = 60$이다.)\n따라서 구하는 경우의 수는 $20 \\times 60 = 1200$이다.",
    "questionPlan": {
      "reason": "8명 중 A, B를 포함해 5명을 뽑고 A가 B보다 먼저 던지도록 순서를 정하는 경우의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지 3명 선택 6C3=20과 A<B 순서 배열 5!/2=60을 곱해 1200을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포함 인원 $A, B$ 외 추가 인원 선택(${}_6\\mathrm{C}_3$)과 상대 순서 고정 배열(${}_5\\mathrm{C}_2 \\times 3!$)을 결합한 문항이다.",
    "primaryMethod": "나머지 $6$명 중 $3$명을 뽑는 ${}_6\\mathrm{C}_3$과 $5$명 중 $A$가 $B$보다 앞서는 $\\frac{5!}{2}$을 곱한다.",
    "decisiveStep": "$A$와 $B$의 상대 순서가 고정되어 전체 배열의 절반 $\\frac{5!}{2}$만 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FIXED_ORDER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.3,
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
    "category": "크기 순서가 정해진 자연수",
    "tags": [
      "수학(하)",
      "조합",
      "짝수",
      "경우분류"
    ],
    "content": "천의 자리의 수 $a$, 백의 자리의 수 $b$, 십의 자리의 수 $c$, 일의 자리의 수 $d$가 $0 < a < b < c < d < 10$을 만족시키는 네 자리의 자연수 중 짝수의 개수는? [4.3점]",
    "choices": [
      "$46$",
      "$50$",
      "$56$",
      "$64$",
      "$72$"
    ],
    "answer": "①",
    "solution": "네 자리 자연수가 짝수이려면 일의 자리의 수 $d$가 짝수이어야 한다.\n또한 $0 < a < b < c < d < 10$이므로 $d \\ge 4$이어야 하고, 가능한 $d$는 $4, 6, 8$이다.\n(1) $d = 4$일 때: $\\{1, 2, 3\\}$에서 $3$개를 택하므로 ${}_3\\mathrm{C}_3 = 1$개\n(2) $d = 6$일 때: $\\{1, 2, 3, 4, 5\\}$에서 $3$개를 택하므로 ${}_5\\mathrm{C}_3 = {}_5\\mathrm{C}_2 = 10$개\n(3) $d = 8$일 때: $\\{1, 2, 3, 4, 5, 6, 7\\}$에서 $3$개를 택하므로 ${}_7\\mathrm{C}_3 = \\dfrac{7 \\times 6 \\times 5}{6} = 35$개\n따라서 구하는 짝수의 개수는 $1 + 10 + 35 = 46$이다.",
    "questionPlan": {
      "reason": "0<a<b<c<d<10 조건을 만족하는 네 자리 자연수 중 짝수의 개수를 d 값별로 조합으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "d=4, 6, 8 각각에 대해 1~(d-1) 중 3개를 뽑는 조합의 합 1+10+35=46으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단조증가 자릿수 조건에 짝수 조건($d \\in \\{4,6,8\\}$)을 결합해 $d$별로 조합을 적용하는 문항이다.",
    "primaryMethod": "일의 자리 $d$를 $4, 6, 8$로 분류한 뒤 각 경우에 $1$부터 $d-1$까지의 숫자 중 $3$개를 조합으로 택한다.",
    "decisiveStep": "$0<a<b<c<d$이므로 $d=2$가 불가능하고 $d=4,6,8$만 가능함을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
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
    "category": "조건을 만족시키는 일대일대응의 개수",
    "tags": [
      "수학(하)",
      "일대일대응",
      "순열",
      "묶음"
    ],
    "content": "집합 $A = \\{1, 2, 3, 4, 5, 6\\}$에서 $A$로의 함수 중에서 다음 두 조건을 만족시키는 함수 $f$의 개수는? [4.6점]<div class=\"question-note-box\">(가) 함수 $f$는 일대일대응이다.<br>(나) 정의역 $A$의 어떤 원소 $k \\in \\{1, 2, 3, 4, 5\\}$에 대하여 $f(k) + f(k + 1) = 11$이다.</div>",
    "choices": [
      "$120$",
      "$168$",
      "$192$",
      "$240$",
      "$360$"
    ],
    "answer": "④",
    "solution": "집합 $A = \\{1, 2, 3, 4, 5, 6\\}$의 서로 다른 두 원소의 합이 $11$이 되는 쌍은 $\\{5, 6\\}$뿐이다.\n따라서 조건 (나)는 연속한 두 함숫값 $f(k), f(k + 1)$이 $5$와 $6$이 되도록 하는 $k$가 존재함, 즉 $f(1), f(2), f(3), f(4), f(5), f(6)$의 배열에서 $5$와 $6$이 서로 이웃함을 뜻한다.\n$5$와 $6$을 한 묶음으로 보고 나머지 $1, 2, 3, 4$와 함께 일렬로 배열하는 경우의 수는 $5! = 120$가지이고, 묶음 안에서 $5$와 $6$의 순서를 바꾸는 경우의 수는 $2! = 2$가지이다.\n따라서 구하는 함수 $f$의 개수는 $5! \\times 2! = 120 \\times 2 = 240$이다.",
    "questionPlan": {
      "reason": "집합 {1..6}의 일대일대응 중 f(k)+f(k+1)=11을 만족하는 k가 존재하는 함수 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합이 11인 쌍이 {5,6}뿐이므로 5와 6이 이웃하는 순열 5!×2!=240으로 환원해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수 조건 $f(k)+f(k+1)=11$을 공역 원소 $5, 6$의 이웃 순열 조건으로 번역하는 중난도 문항이다.",
    "primaryMethod": "합이 $11$이 되는 유일한 쌍 $\\{5,6\\}$이 이웃한 함숫값 순서에 배치되도록 $5!\\times 2!$을 계산한다.",
    "decisiveStep": "$f(k)+f(k+1)=11$을 함숫값 $5, 6$이 연속된 위치에 오는 조건으로 해석하는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTION_TO_PERMUTATION"
    ],
    "conditionKeys": [
      "COND_ADJACENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.8,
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
    "category": "부등식 조건의 자연수 개수",
    "tags": [
      "수학(하)",
      "경우의수",
      "조합",
      "경우분류"
    ],
    "content": "$1 \\le c \\le b < a < 10$인 자연수 $a, b, c$에 대하여 백의 자리의 수, 십의 자리의 수, 일의 자리의 수가 각각 $a, b, c$인 세 자리 자연수 중 $300$보다 크고 $700$보다 작은 모든 자연수의 개수는? [4.8점]",
    "choices": [
      "$28$",
      "$31$",
      "$34$",
      "$38$",
      "$42$"
    ],
    "answer": "③",
    "solution": "세 자리 자연수가 $300$보다 크고 $700$보다 작으므로 백의 자리 숫자 $a$는 $3, 4, 5, 6$ 중 하나이다.\n각 $a$에 대하여 $1 \\le c \\le b \\le a - 1$을 만족시키는 순서쌍 $(b, c)$는 $b = c$인 경우 $(a - 1)$개와 $b > c$인 경우 ${}_{a-1}\\mathrm{C}_2$개로 이루어지므로 총 ${}_a\\mathrm{C}_2$개이다.\n- $a = 3$일 때: ${}_3\\mathrm{C}_2 = 3$개\n- $a = 4$일 때: ${}_4\\mathrm{C}_2 = 6$개\n- $a = 5$일 때: ${}_5\\mathrm{C}_2 = 10$개\n- $a = 6$일 때: ${}_6\\mathrm{C}_2 = 15$개\n따라서 구하는 자연수의 개수는 $3 + 6 + 10 + 15 = 34$이다.",
    "questionPlan": {
      "reason": "1<=c<=b<a<10인 300 초과 700 미만 세 자리 자연수의 개수를 a별로 세어 합산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a=3,4,5,6 각각에 대해 (b,c) 개수 aC2를 구해 3+6+10+15=34로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등호 포함($c \\le b$)과 엄격 부등호($b < a$)가 섞인 자릿수 조건을 백의 자리 $a$별로 세는 문항이다.",
    "primaryMethod": "$a \\in \\{3,4,5,6\\}$별로 $1 \\le c \\le b \\le a-1$의 개수가 $(a-1)+{}_{a-1}\\mathrm{C}_2 = {}_a\\mathrm{C}_2$임을 이용해 더한다.",
    "decisiveStep": "$1 \\le c \\le b \\le a-1$의 개수가 ${}_a\\mathrm{C}_2$임을 파악하거나 $b=c, b>c$로 나누어 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.9,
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
    "category": "자릿수의 합과 홀짝성",
    "tags": [
      "수학(하)",
      "경우의수",
      "순열",
      "홀짝성"
    ],
    "content": "$0, 1, 2, 3, 4, 5, 6, 7, 8$의 $9$장의 숫자 카드에서 서로 다른 $3$장을 뽑아 세 자리 자연수를 만들 때, 세 자리 숫자의 합이 홀수인 자연수의 개수는? [4.9점]",
    "choices": [
      "$208$",
      "$220$",
      "$232$",
      "$244$",
      "$256$"
    ],
    "answer": "③",
    "solution": "$0$부터 $8$까지의 숫자 중 짝수는 $\\{0, 2, 4, 6, 8\\}$의 $5$개($0$ 제외 $4$개), 홀수는 $\\{1, 3, 5, 7\\}$의 $4$개이다.\n세 수의 합이 홀수이려면 홀수가 $3$개이거나 홀수 $1$개·짝수 $2$개이어야 한다.\n(1) 홀수 $3$개인 경우: ${}_4\\mathrm{P}_3 = 4 \\times 3 \\times 2 = 24$개\n(2) 홀수 $1$개, 짝수 $2$개인 경우:\n- 백의 자리가 홀수인 경우: 백의 자리에 홀수 $4$가지, 십의 자리·일의 자리에 짝수 $5$개 중 $2$개를 배열하므로 $4 \\times {}_5\\mathrm{P}_2 = 4 \\times 20 = 80$개\n- 백의 자리가 짝수인 경우: 백의 자리에 $0$을 제외한 짝수 $4$가지, 남은 두 자리 중 홀수 자리 선택 $2$가지, 홀수 $4$가지, 남은 짝수 $4$가지이므로 $4 \\times 2 \\times 4 \\times 4 = 128$개\n따라서 구하는 자연수의 개수는 $24 + 80 + 128 = 232$이다.",
    "questionPlan": {
      "reason": "0~8 중 서로 다른 3장으로 만든 세 자리 자연수의 자릿수 합이 홀수인 개수를 홀짝 분류로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "홀수 3개(24)와 홀수 1개·짝수 2개(백의 자리 홀수 80 + 백의 자리 짝수 128)를 합산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합이 홀수인 홀짝 조합과 백의 자리 $0$ 제외 조건을 동시에 처리해 $3$가지 경우로 세는 문항이다.",
    "primaryMethod": "홀수 $3$개인 경우와 홀수 $1$개·짝수 $2$개인 경우(백의 자리 홀/짝 구분)로 나누어 더한다.",
    "decisiveStep": "짝수 $2$개·홀수 $1$개일 때 백의 자리가 홀수인 경우와 $0$이 아닌 짝수인 경우를 분리하는 단계이다.",
    "crossConceptKeys": [
      "CC_PARITY_CASE_SPLIT"
    ],
    "conditionKeys": [
      "COND_ZERO_LEADING",
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.1,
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
    "category": "원과 유리함수의 교점과 대칭성",
    "tags": [
      "수학(하)",
      "유리함수",
      "원",
      "대칭성"
    ],
    "content": "원 $x^2 + y^2 = 13$과 유리함수 $y = \\dfrac{k}{x}$ ($k > 0$)의 그래프가 제$1$사분면의 서로 다른 두 점에서 만날 때, 두 교점의 $x$좌표의 비가 $2 : 3$이다. 이때 상수 $k$의 값은? [5.1점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "원 $x^2 + y^2 = 13$과 쌍곡선 $y = \\dfrac{k}{x}$는 모두 직선 $y = x$에 대하여 대칭이므로 제$1$사분면의 두 교점도 직선 $y = x$에 대하여 대칭이다.\n두 교점의 $x$좌표의 비가 $2 : 3$이므로 두 교점의 좌표를 $(2t, 3t)$, $(3t, 2t)$ ($t > 0$)로 놓을 수 있다.\n점 $(2t, 3t)$가 원 $x^2 + y^2 = 13$ 위의 점이므로\n$(2t)^2 + (3t)^2 = 13 \\iff 13t^2 = 13 \\implies t = 1$ ($t > 0$)\n따라서 두 교점은 $(2, 3)$, $(3, 2)$이고, $y = \\dfrac{k}{x}$에 대입하면 $k = 2 \\times 3 = 6$이다.",
    "questionPlan": {
      "reason": "원 x^2+y^2=13과 y=k/x의 제1사분면 두 교점의 y=x 대칭성을 이용해 k를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 교점을 (2t,3t), (3t,2t)로 두고 원의 방정식에 대입해 t=1, k=6을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원과 반비례 곡선의 직선 $y=x$ 대칭성으로 교점 좌표를 $(2t, 3t), (3t, 2t)$로 놓는 문항이다.",
    "primaryMethod": "$y=x$ 대칭성을 이용해 두 교점을 $(2t,3t), (3t,2t)$로 두고 $x^2+y^2=13$에 대입해 $t$와 $k$를 구한다.",
    "decisiveStep": "두 교점이 $y=x$ 대칭이므로 $x$좌표 비 $2:3$에서 교점이 $(2t, 3t), (3t, 2t)$임을 도출하는 단계이다.",
    "crossConceptKeys": [
      "CC_SYMMETRY_TRANSFORM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 5.2,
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
    "category": "합과 곱 조건을 만족하는 부분집합의 개수",
    "tags": [
      "수학(하)",
      "집합",
      "조합",
      "홀짝성",
      "배수"
    ],
    "content": "전체집합 $U = \\{x \\mid x\\text{는 } 12\\text{ 이하의 자연수}\\}$의 부분집합 중 원소의 개수가 $4$개이고, 모든 원소의 합은 짝수이며 모든 원소의 곱은 $8$의 배수인 부분집합의 개수는? [5.2점]",
    "choices": [
      "$165$",
      "$180$",
      "$185$",
      "$195$",
      "$210$"
    ],
    "answer": "④",
    "solution": "$U = \\{1, 2, \\dots, 12\\}$에서 홀수는 $\\{1, 3, 5, 7, 9, 11\\}$의 $6$개, 짝수는 $\\{2, 4, 6, 8, 10, 12\\}$의 $6$개이다.\n짝수 $6$개 중 $4$의 배수가 아닌 수($2, 6, 10$)가 $3$개, $4$의 배수($4, 8, 12$)가 $3$개이다.\n$4$개 원소의 합이 짝수이려면 홀수의 개수가 $0$개, $2$개, $4$개이어야 한다.\n(1) 홀수가 $4$개(짝수 $0$개): 곱이 홀수이므로 $8$의 배수가 될 수 없다. ($0$개)\n(2) 홀수가 $2$개, 짝수가 $2$개인 경우:\n홀수 $2$개를 고르는 경우의 수는 ${}_6\\mathrm{C}_2 = 15$가지이다.\n짝수 $2$개의 곱이 $8$의 배수가 되려면 전체 짝수 쌍 ${}_6\\mathrm{C}_2 = 15$가지 중에서 $4$의 배수가 하나도 없는 쌍($\\{2, 6, 10\\}$에서 $2$개 택하는 ${}_3\\mathrm{C}_2 = 3$가지)을 제외해야 하므로 $15 - 3 = 12$가지이다. (적어도 하나가 $4$의 배수이면 나머지 짝수에서 $2$를 하나 이상 더 곱하므로 항상 $8$의 배수이다.)\n따라서 $15 \\times 12 = 180$개이다.\n(3) 홀수가 $0$개, 짝수가 $4$개인 경우:\n짝수 $6$개 중 어떤 $4$개를 뽑아도 $4$의 배수가 적어도 $1$개 포함되고 짝수가 $4$개이므로 곱은 항상 $16$의 배수, 즉 $8$의 배수이다. 따라서 ${}_6\\mathrm{C}_4 = 15$개이다.\n그러므로 구하는 부분집합의 개수는 $180 + 15 = 195$이다.",
    "questionPlan": {
      "reason": "1~12의 4원소 부분집합 중 합이 짝수이고 곱이 8의 배수인 개수를 홀짝과 인수 2 개수로 세는 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "홀수 2·짝수 2(180)와 짝수 4(15)로 나누어 8의 배수 여사건 조합을 적용해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 합의 짝수 조건(홀수 $0,2,4$개)과 곱의 $8$의 배수 조건($2$의 지수 합 $\\ge 3$)을 동시에 조합으로 처리하는 심화 문항이다.",
    "primaryMethod": "합이 짝수인 홀짝 비율($2$홀$2$짝, $0$홀$4$짝)로 나눈 뒤 짝수 선택에서 $\\{2,6,10\\}$만 뽑는 여사건을 제외한다.",
    "decisiveStep": "짝수 $2$개 곱이 $8$의 배수가 아닐 조건이 둘 다 $\\{2,6,10\\}$에서 뽑히는 경우뿐임을 포착하는 단계이다.",
    "crossConceptKeys": [
      "CC_PARITY_CASE_SPLIT",
      "CC_NUMBER_THEORY_COUNTING"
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
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "대진표 작성 경우의 수",
    "tags": [
      "수학(하)",
      "조합",
      "분할",
      "대진표"
    ],
    "content": "<서술형1><br>$6$개의 학급 팀이 그림과 같이 부전승 $2$팀을 포함한 승자 진출전 방식으로 경기를 치를 때, 대진표를 작성하는 경우의 수를 구하는 풀이 과정과 답을 서술하시오. (단, 대진 관계가 같고 자리의 순서만 다른 대진표는 같은 것으로 본다.) [6점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 120\" width=\"240\" height=\"115\" style=\"display:block;margin:8px auto;\"><br>  <line x1=\"125\" y1=\"12\" x2=\"125\" y2=\"28\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"65\" y1=\"28\" x2=\"185\" y2=\"28\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"65\" y1=\"28\" x2=\"65\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"35\" y1=\"55\" x2=\"95\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"80\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"20\" y1=\"80\" x2=\"50\" y2=\"80\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"20\" y1=\"80\" x2=\"20\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"50\" y1=\"80\" x2=\"50\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"95\" y1=\"55\" x2=\"95\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"185\" y1=\"28\" x2=\"185\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"155\" y1=\"55\" x2=\"215\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"155\" y1=\"55\" x2=\"155\" y2=\"80\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"140\" y1=\"80\" x2=\"170\" y2=\"80\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"140\" y1=\"80\" x2=\"140\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"170\" y1=\"80\" x2=\"170\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"215\" y1=\"55\" x2=\"215\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.4\"/><br></svg>",
    "choices": [],
    "answer": "$90$",
    "solution": "결승전 선을 기준으로 대진표의 왼쪽 $3$팀과 오른쪽 $3$팀의 두 조로 나누는 경우의 수는 인원수가 같은 두 조로 분할하는 경우이므로\n${}_6\\mathrm{C}_3 \\times {}_3\\mathrm{C}_3 \\times \\dfrac{1}{2!} = 20 \\times 1 \\times \\dfrac{1}{2} = 10$\n이제 왼쪽 $3$팀 중에서 $1$회전 부전승으로 올라갈 $1$팀을 고르는 경우의 수는 ${}_3\\mathrm{C}_1 = 3$가지이고(나머지 $2$팀은 자동으로 $1$회전을 치른다),\n마찬가지로 오른쪽 $3$팀 중에서 부전승 $1$팀을 고르는 경우의 수도 ${}_3\\mathrm{C}_1 = 3$가지이다.\n따라서 구하는 대진표 작성 경우의 수는\n$10 \\times 3 \\times 3 = 90$이다.",
    "questionPlan": {
      "reason": "좌우 대칭 3팀-3팀 구조의 6팀 토너먼트 대진표 작성 경우의 수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "6팀을 3팀씩 대칭 분할(10)한 뒤 각 조의 부전승 1팀 선택(3×3)을 곱해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 구조의 대진표 분할에서 중복 $\\frac{1}{2!}$을 제거하고 각 반쪽의 부전승 팀을 선택하는 서술형 문항이다.",
    "primaryMethod": "결승 기준으로 $3$팀씩 대칭 분할(${}_6\\mathrm{C}_3 \\cdot \\frac{1}{2!}$)한 뒤 양쪽 부전승 팀 ${}_3\\mathrm{C}_1 \\times {}_3\\mathrm{C}_1$을 곱한다.",
    "decisiveStep": "좌우 대칭으로 인한 $2!$ 나눗셈과 부전승 $1$팀만 정하면 나머지 $2$팀 대진이 자동 확정됨을 짚는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYMMETRY_DIV"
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
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "도로망 왕복 경우의 수",
    "tags": [
      "수학(하)",
      "경우의수",
      "합의법칙",
      "곱의법칙"
    ],
    "content": "<서술형2><br>그림과 같이 세 지점 $A, B, C$를 연결하는 도로가 있다. ($A$와 $B$ 사이 $3$개, $B$와 $C$ 사이 $3$개, $A$와 $C$ 사이 $2$개) $A$에서 출발하여 $C$로 갔다가 다시 $A$로 돌아올 때, 한 번 지난 도로는 다시 지나지 않는 모든 경로의 수를 구하는 풀이 과정과 답을 서술하시오. [7점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 120\" width=\"250\" height=\"115\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:13px;\"><br>  <!-- A(30,50), B(130,50), C(230,50) --><br>  <!-- A-B: 3 roads --><br>  <path d=\"M 30,50 Q 80,25 130,50\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"30\" y1=\"50\" x2=\"130\" y2=\"50\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <path d=\"M 30,50 Q 80,75 130,50\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <!-- B-C: 3 roads --><br>  <path d=\"M 130,50 Q 180,25 230,50\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"130\" y1=\"50\" x2=\"230\" y2=\"50\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <path d=\"M 130,50 Q 180,75 230,50\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <!-- A-C: 2 roads below --><br>  <path d=\"M 30,50 Q 130,100 230,50\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <path d=\"M 30,50 Q 130,125 230,50\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <circle cx=\"30\" cy=\"50\" r=\"4\" fill=\"#111\"/><text x=\"16\" y=\"54\" font-style=\"italic\" font-weight=\"bold\">A</text><br>  <circle cx=\"130\" cy=\"50\" r=\"4\" fill=\"#111\"/><text x=\"125\" y=\"40\" font-style=\"italic\" font-weight=\"bold\">B</text><br>  <circle cx=\"230\" cy=\"50\" r=\"4\" fill=\"#111\"/><text x=\"238\" y=\"54\" font-style=\"italic\" font-weight=\"bold\">C</text><br></svg>",
    "choices": [],
    "answer": "$74$",
    "solution": "$A$에서 $C$로 가는 경로와 $C$에서 $A$로 돌아오는 경로를 $B$ 경유 여부에 따라 $4$가지 경우로 나누자.\n(1) $A \\to C \\to A$: 갈 때 $2$가지, 올 때 남은 도로 $1$가지이므로 $2 \\times 1 = 2$가지\n(2) $A \\to C \\to B \\to A$: 갈 때 $2$가지, 올 때 $3 \\times 3 = 9$가지이므로 $2 \\times 9 = 18$가지\n(3) $A \\to B \\to C \\to A$: 갈 때 $3 \\times 3 = 9$가지, 올 때 $2$가지이므로 $9 \\times 2 = 18$가지\n(4) $A \\to B \\to C \\to B \\to A$: 갈 때 $3 \\times 3 = 9$가지, 올 때 이미 지난 도로를 제외하면 $2 \\times 2 = 4$가지이므로 $9 \\times 4 = 36$가지\n합의 법칙에 의하여 구하는 모든 경로의 수는 $2 + 18 + 18 + 36 = 74$이다.",
    "questionPlan": {
      "reason": "A-B-C 도로망에서 이미 지난 도로를 재사용하지 않고 A->C->A 왕복하는 경로 수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "B 경유 여부에 따른 4가지 왕복 유형(2, 18, 18, 36)을 각각 계산해 합산하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "왕복 경로의 $B$ 지점 경유 여부 $4$가지 조합을 나누고 재방문 도로 제외를 적용하는 서술형 문항이다.",
    "primaryMethod": "갈 때와 올 때의 $B$ 경유 여부로 $4$가지 경우를 나누어 각 도로 수의 곱을 합산한다.",
    "decisiveStep": "(4) $A\\to B\\to C\\to B\\to A$에서 돌아올 때 남은 도로 수가 $2\\times 2$가 됨을 짚는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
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
    "category": "유리함수의 거듭 합성과 주기성",
    "tags": [
      "수학(하)",
      "유리함수",
      "합성함수",
      "주기성"
    ],
    "content": "<서술형3><br>함수 $f(x) = \\dfrac{x + 1}{x - 1}$에 대하여 $f^1 = f$, $f^{n+1} = f \\circ f^n$ ($n$은 자연수)로 정의할 때, $f^{101}(3) + f^{202}(4) + f^{303}(5)$의 값을 구하는 풀이 과정과 답을 서술하시오. [7점]",
    "choices": [],
    "answer": "$\\dfrac{15}{2}$",
    "solution": "먼저 $f^2(x)$를 구하면 ($x \\ne 1$)\n$f^2(x) = f(f(x)) = \\dfrac{\\frac{x + 1}{x - 1} + 1}{\\frac{x + 1}{x - 1} - 1} = \\dfrac{(x + 1) + (x - 1)}{(x + 1) - (x - 1)} = \\dfrac{2x}{2} = x$\n따라서 $f$는 주기가 $2$인 함수이므로 자연수 $m$에 대하여\n$f^{2m-1}(x) = f(x)$, $f^{2m}(x) = x$\n가 성립한다.\n각 항을 구하면\n- $f^{101}(3) = f(3) = \\dfrac{3 + 1}{3 - 1} = 2$\n- $f^{202}(4) = 4$\n- $f^{303}(5) = f(5) = \\dfrac{5 + 1}{5 - 1} = \\dfrac{6}{4} = \\dfrac{3}{2}$\n따라서 구하는 값은 $2 + 4 + \\dfrac{3}{2} = \\dfrac{15}{2}$이다.",
    "questionPlan": {
      "reason": "유리함수 f(x)=(x+1)/(x-1)의 자기합성 f^2(x)=x 주기성을 밝혀 세 거듭합성 함숫값의 합을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(f(x))=x로 주기 2를 증명한 뒤 101(홀), 202(짝), 303(홀) 항을 계산해 합산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반적인 $x$에 대해 $f^2(x)=x$임을 직접 대수적으로 증명한 뒤 지수의 홀짝성으로 세 값을 합산하는 서술형 문항이다.",
    "primaryMethod": "$f(f(x))=x$를 직접 계산해 주기 $2$를 보인 뒤 홀수·짝수 횟수 합성을 구해 더한다.",
    "decisiveStep": "번분수식 $\\frac{\\frac{x+1}{x-1}+1}{\\frac{x+1}{x-1}-1}$을 정리해 항등함수 $x$가 됨을 유도하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  }
];
