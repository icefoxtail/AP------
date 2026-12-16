window.examTitle = "22_팔마고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2022 팔마고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_팔마고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/22_팔마고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    1,
    1,
    4,
    5,
    4,
    2,
    5,
    2,
    4,
    1,
    3,
    2,
    2,
    5,
    3,
    1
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리식의 항등식",
    "tags": [
      "수학(하)",
      "유리식",
      "통분",
      "항등식"
    ],
    "content": "분모를 $0$으로 만들지 않는 모든 실수 $x$에 대하여 등식<br>$$\\dfrac{a}{x - 1} - \\dfrac{b}{x + 2} = \\dfrac{x + 11}{x^2 + x - 2}$$<br>이 성립할 때, $a^2 + b^2$의 값은? (단, $a, b$는 상수이다.)",
    "choices": [
      "$10$",
      "$13$",
      "$25$",
      "$29$",
      "$34$"
    ],
    "answer": "③",
    "solution": "좌변을 $(x - 1)(x + 2) = x^2 + x - 2$로 통분하면\n$\\dfrac{a}{x - 1} - \\dfrac{b}{x + 2} = \\dfrac{a(x + 2) - b(x - 1)}{(x - 1)(x + 2)} = \\dfrac{(a - b)x + (2a + b)}{x^2 + x - 2}$\n양변의 분자를 비교하면 $x$에 대한 항등식이므로\n$a - b = 1$, $2a + b = 11$\n두 식을 변변 더하면 $3a = 12 \\implies a = 4$, $b = 3$이다.\n따라서 $a^2 + b^2 = 4^2 + 3^2 = 25$이다.",
    "questionPlan": {
      "reason": "유리식의 차를 통분하여 항등식의 미정계수를 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분 후 계수 비교와 연립일차방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "뺄셈이 포함된 유리식을 통분하고 $a, b$를 연립해 $a^2+b^2$을 구하는 기본 문항이다.",
    "primaryMethod": "좌변을 $(x-1)(x+2)$로 통분해 분자 계수 비교로 $a-b=1, 2a+b=11$을 연립한다.",
    "decisiveStep": "가운데 뺄셈 부호에 유의하여 분자를 $a(x+2)-b(x-1)$로 전개하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리식의 실수 조건",
    "tags": [
      "수학(하)",
      "무리식",
      "실수",
      "부등식"
    ],
    "content": "무리식 $\\sqrt{5 - x} + \\dfrac{1}{\\sqrt{x + 1}}$의 값이 실수가 되도록 하는 모든 정수 $x$의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{5 - x}$가 실수가 되려면 $5 - x \\ge 0 \\implies x \\le 5$이어야 한다.\n$\\dfrac{1}{\\sqrt{x + 1}}$이 실수가 되려면 분모가 $0$이 아니면서 근호 안이 양수이어야 하므로 $x + 1 > 0 \\implies x > -1$이어야 한다.\n두 조건의 공통범위는 $-1 < x \\le 5$이다.\n따라서 이를 만족시키는 정수 $x$는 $0, 1, 2, 3, 4, 5$의 $6$개이다.",
    "questionPlan": {
      "reason": "무리식의 합이 실수가 되기 위한 정수 x의 개수를 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 근호 조건의 공통범위를 구해 정수를 세는 것으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자 근호($\\ge 0$)와 분모 근호($> 0$)의 경계 등호 차이를 적용해 정수 개수를 세는 기본 문항이다.",
    "primaryMethod": "$5 - x \\ge 0$과 $x + 1 > 0$의 공통범위에서 정수 $x$의 개수를 센다.",
    "decisiveStep": "분모의 $\\sqrt{x+1}$에서 $x + 1 = 0$을 제외해 $x > -1$을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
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
    "points": 3.7,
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
    "category": "순열과 조합의 계산",
    "tags": [
      "수학(하)",
      "순열",
      "조합",
      "방정식"
    ],
    "content": "등식 ${}_{n}\\mathrm{C}_{2} + {}_{n}\\mathrm{P}_{2} = 45$를 만족시키는 자연수 $n$의 값은? (단, $n \\ge 2$)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "${}_{n}\\mathrm{C}_{2} = \\dfrac{n(n - 1)}{2}$, ${}_{n}\\mathrm{P}_{2} = n(n - 1)$이므로\n$\\dfrac{n(n - 1)}{2} + n(n - 1) = 45$\n$\\dfrac{3}{2}n(n - 1) = 45 \\implies n(n - 1) = 30$\n$6 \\times 5 = 30$이므로 자연수 $n = 6$이다.",
    "questionPlan": {
      "reason": "조합과 순열이 포함된 방정식에서 자연수 n을 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조합·순열을 n의 다항식으로 전개해 이차방정식을 풀어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합과 순열의 정의 식을 합쳐 $n(n-1)=30$의 자연수 해를 구하는 기본 문항이다.",
    "primaryMethod": "${}_n\\mathrm{C}_2$와 ${}_n\\mathrm{P}_2$를 $n(n-1)$로 묶어 $n(n-1)=30$을 푼다.",
    "decisiveStep": "$\\frac{1}{2}n(n-1) + n(n-1) = \\frac{3}{2}n(n-1)$로 동류항을 정리하는 단계이다.",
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.1,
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
    "category": "유리함수의 평행이동과 대칭이동",
    "tags": [
      "수학(하)",
      "유리함수",
      "평행이동",
      "대칭이동"
    ],
    "content": "다음 보기 중 그 그래프가 평행이동 또는 대칭이동에 의하여 함수 $y = \\dfrac{3}{x - 2} + 1$의 그래프와 겹쳐지는 것만을 있는 대로 고른 것은?<br><br>ㄱ. $y = \\dfrac{2x + 1}{x - 1}$<br>ㄴ. $y = \\dfrac{x - 1}{2 - x}$<br>ㄷ. $y = \\dfrac{6x - 3}{2x + 1}$<br>ㄹ. $y = -\\dfrac{3x}{x - 1}$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "평행이동 또는 대칭이동에 의하여 $y = \\dfrac{3}{x - 2} + 1$의 그래프와 겹쳐지려면 표준형 $y = \\dfrac{k}{x - p} + q$에서 $|k| = 3$이어야 한다.\nㄱ. $y = \\dfrac{2(x - 1) + 3}{x - 1} = \\dfrac{3}{x - 1} + 2$이므로 $k = 3$이다. (겹쳐진다.)\nㄴ. $y = \\dfrac{-(x - 2) + 1}{-(x - 2)} = -\\dfrac{1}{x - 2} - 1$이므로 $k = -1$이다. (겹쳐지지 않는다.)\nㄷ. $y = \\dfrac{6x - 3}{2x + 1} = \\dfrac{3(2x + 1) - 6}{2x + 1} = \\dfrac{-6}{2x + 1} + 3 = \\dfrac{-3}{x + \\frac{1}{2}} + 3$이므로 $k = -3$이다. (대칭이동과 평행이동으로 겹쳐진다.)\nㄹ. $y = -\\dfrac{3x}{x - 1} = \\dfrac{-3(x - 1) - 3}{x - 1} = \\dfrac{-3}{x - 1} - 3$이므로 $k = -3$이다. (대칭이동과 평행이동으로 겹쳐진다.)\n따라서 겹쳐지는 것은 ㄱ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "reason": "유리함수 식을 표준형으로 고쳐 비례상수 |k|의 일치를 판별하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 보기의 유리함수를 표준형으로 변형해 k 값을 비교하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동뿐만 아니라 대칭이동을 포함해 표준형 비례상수의 절댓값 $|k|=3$ 일치 여부를 판정하는 문항이다.",
    "primaryMethod": "네 유리식을 표준형 $y = \\frac{k}{x - p} + q$로 고쳐 $|k| = 3$인 보기를 모두 찾는다.",
    "decisiveStep": "ㄷ에서 분모의 $x$ 계수 $2$로 분자·분모를 나누어 $k = -3$임을 정확히 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-109",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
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
    "category": "완전순열과 경우의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "순열",
      "조합"
    ],
    "content": "$5$명의 학생이 각각 자신의 계산기를 $1$개씩 제출하였다. 수업이 끝난 후 $5$명의 학생이 계산기를 $1$개씩 임의로 나누어 가질 때, $2$명 이상의 학생이 자신의 계산기를 가져가는 경우의 수는?",
    "choices": [
      "$15$",
      "$20$",
      "$24$",
      "$30$",
      "$31$"
    ],
    "answer": "⑤",
    "solution": "자신의 계산기를 가져가는 학생 수에 따라 경우를 나누자. ($n$명이 모두 남의 것을 가져가는 완전순열의 수를 $D_n$이라 하면 $D_0 = 1$, $D_2 = 1$, $D_3 = 2$이다.)\n(1) $5$명 모두 자신의 계산기를 가져가는 경우: $1$가지\n(2) 정확히 $4$명이 자신의 계산기를 가져가는 경우: 불가능하다($0$가지).\n(3) 정확히 $3$명이 자신의 계산기를 가져가는 경우: ${}_{5}\\mathrm{C}_{3} \\times D_2 = 10 \\times 1 = 10$가지\n(4) 정확히 $2$명이 자신의 계산기를 가져가는 경우: ${}_{5}\\mathrm{C}_{2} \\times D_3 = 10 \\times 2 = 20$가지\n따라서 구하는 경우의 수는 $1 + 0 + 10 + 20 = 31$이다.",
    "questionPlan": {
      "reason": "5명의 학생 중 2명 이상이 자신의 물건을 가져가는 완전순열 조합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "자기 것을 가져가는 학생 수 2, 3, 5명별로 완전순열을 곱해 합산하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자기 계산기를 가져가는 학생 수를 $2, 3, 5$명으로 분류하고 남은 인원에 완전순열 $D_3=2, D_2=1$을 곱하는 문항이다.",
    "primaryMethod": "자기 계산기를 가져가는 인원을 $2, 3, 5$명으로 분류해 조합과 완전순열($D_3=2, D_2=1$)을 곱해 더한다.",
    "decisiveStep": "정확히 $4$명이 자기 것을 가져가는 경우는 불가능함을 확인하고 $2, 3, 5$명만 합산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4.2,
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
    "category": "유리함수의 대칭성과 미정계수",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭",
      "점근선"
    ],
    "content": "유리함수 $f(x) = \\dfrac{ax + b}{x + c}$의 그래프가 두 직선 $y = x - 3$, $y = -x + 1$에 대하여 모두 대칭이고 $f(0) = -\\dfrac{1}{2}$일 때, $a + b + c$의 값은? (단, $a, b, c$는 상수이다.)",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "④",
    "solution": "유리함수 $f(x) = \\dfrac{ax + b}{x + c}$의 그래프의 두 대칭직선의 교점이 점근선의 교점이므로\n$x - 3 = -x + 1 \\implies 2x = 4 \\implies x = 2$, $y = -1$\n따라서 점근선은 $x = 2$, $y = -1$이므로 $c = -2$, $a = -1$이다.\n또한 $f(0) = -\\dfrac{1}{2}$이므로 $\\dfrac{b}{-2} = -\\dfrac{1}{2} \\implies b = 1$이다.\n그러므로 $a + b + c = (-1) + 1 + (-2) = -2$이다.",
    "questionPlan": {
      "reason": "유리함수의 두 대칭직선 교점에서 점근선을 찾고 한 점 조건으로 계수를 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 직선 연립으로 점근선 교점을 구한 뒤 함숫값 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점을 직접 주지 않고 두 대칭직선의 교점으로 역산하게 한 기본 문항이다.",
    "primaryMethod": "두 대칭직선 $y=x-3$과 $y=-x+1$의 교점 $(2, -1)$에서 $a, c$를 정하고 $f(0)$으로 $b$를 구한다.",
    "decisiveStep": "유리함수의 두 대칭직선의 교점이 곧 점근선의 교점 $( -c, a )$임을 이용하는 단계이다.",
    "crossConceptKeys": [
      "CC_LINE_INTERSECTION_ASYMPTOTE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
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
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "이웃하지 않는 순열",
    "tags": [
      "수학(하)",
      "순열",
      "이웃하지 않는",
      "경우의 수"
    ],
    "content": "$\\text{promise}$의 $7$개의 문자를 일렬로 나열할 때, 모음 $o, i, e$가 어느 두 개도 서로 이웃하지 않도록 배열하는 방법의 수는?",
    "choices": [
      "$1200$",
      "$1440$",
      "$1680$",
      "$1920$",
      "$2160$"
    ],
    "answer": "②",
    "solution": "모음 $o, i, e$를 제외한 자음 $p, r, m, s$의 $4$개를 일렬로 배열하는 방법의 수는 $4! = 24$이다.\n자음 $4$개를 배열한 뒤 양 끝과 사이사이의 $5$개 자리에 모음 $3$개를 넣는 방법의 수는 ${}_{5}\\mathrm{P}_{3} = 5 \\times 4 \\times 3 = 60$이다.\n따라서 구하는 방법의 수는 $24 \\times 60 = 1440$이다.",
    "questionPlan": {
      "reason": "7개 서로 다른 문자 중 3개 모음이 이웃하지 않게 배열하는 순열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "자음 4개 배열 후 사이 5자리에 모음 3개를 배치하는 곱의 법칙으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자음 $4$개를 먼저 배열한 뒤 사이와 양 끝 $5$개 자리에 모음 $3$개를 끼워 넣는 기본 문항이다.",
    "primaryMethod": "자음 $4$개를 일렬로 배열($4!$)하고 양 끝·사이 $5$자리에 모음 $3$개를 배치(${}_5\\mathrm{P}_3$)해 곱한다.",
    "decisiveStep": "모음이 이웃하지 않도록 자음 사이와 양 끝의 $5$개 빈자리를 먼저 확보하는 단계이다.",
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.6,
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
    "category": "유리함수와 직선 교점 거리",
    "tags": [
      "수학(하)",
      "유리함수",
      "직선",
      "최솟값"
    ],
    "content": "유리함수 $y = \\dfrac{3x - 2}{x - 2}$의 그래프와 직선 $y = x + k$ ($k$는 실수)가 서로 다른 두 점에서 만날 때, 두 교점 사이의 거리가 최소가 되도록 하는 실수 $k$의 값을 $m$, 그때의 거리의 최솟값을 $d$라 하자. $m^2 + d^2$의 값은?",
    "choices": [
      "$17$",
      "$21$",
      "$25$",
      "$29$",
      "$33$"
    ],
    "answer": "⑤",
    "solution": "$y = \\dfrac{3(x - 2) + 4}{x - 2} = \\dfrac{4}{x - 2} + 3$이다.\n두 점의 $x$좌표를 $\\alpha, \\beta$라 하면 방정식 $\\dfrac{4}{x - 2} + 3 = x + k$에서 $t = x - 2$로 치환하면\n$\\dfrac{4}{t} + 3 = t + 2 + k \\implies t^2 + (k - 1)t - 4 = 0$\n근과 계수의 관계에 의하여 $t_1 + t_2 = -(k - 1)$, $t_1 t_2 = -4$이므로\n$(t_1 - t_2)^2 = (t_1 + t_2)^2 - 4t_1 t_2 = (k - 1)^2 + 16$\n직선 $y = x + k$의 기울기가 $1$이므로 두 교점 사이의 거리는 $\\sqrt{2}|\\alpha - \\beta| = \\sqrt{2}|t_1 - t_2| = \\sqrt{2\\{(k - 1)^2 + 16\\}}$이다.\n따라서 $k = 1$일 때 거리가 최소이므로 $m = 1$, $d = \\sqrt{32} = 4\\sqrt{2}$이다.\n그러므로 $m^2 + d^2 = 1^2 + (4\\sqrt{2})^2 = 1 + 32 = 33$이다.",
    "questionPlan": {
      "reason": "유리함수와 기울기 1 직선의 두 교점 사이 거리가 최소가 되는 k와 최솟값을 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환과 이차방정식 근과 계수의 관계로 거리의 식을 세워 최솟값을 구하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점 $(2, 3)$으로 평행이동된 유리함수에서 거리 최솟값 $d$뿐 아니라 그때의 $k$값 $m$까지 함께 구하는 문항이다.",
    "primaryMethod": "$t=x-2$ 치환 후 근과 계수의 관계로 두 교점 거리를 $\\sqrt{2\\{(k-1)^2+16\\}}$로 나타내 $m, d$를 구한다.",
    "decisiveStep": "기울기가 $1$인 직선 위에서 거리가 $\\sqrt{2}|t_1 - t_2|$임을 이용해 $(k-1)^2 + 16$의 최솟값을 찾는 단계이다.",
    "crossConceptKeys": [
      "CC_VIETA_DISTANCE_MIN"
    ],
    "conditionKeys": [
      "COND_TWO_INTERSECTIONS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-114",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.1,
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
    "category": "구간별 함수의 합성 방정식",
    "tags": [
      "수학(하)",
      "합성함수",
      "무리함수",
      "방정식"
    ],
    "content": "함수 $f(x) = \\begin{cases} -\\sqrt{6 - x} & (x < 5) \\\\ \\sqrt{x} - 3 & (x \\ge 5) \\end{cases}$에 대하여 $(f \\circ f)(a) = -2\\sqrt{2}$를 만족시키는 실수 $a$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$t = f(a)$라 하면 $f(t) = -2\\sqrt{2}$이다.\n(1) $t < 5$일 때: $-\\sqrt{6 - t} = -2\\sqrt{2} \\implies 6 - t = 8 \\implies t = -2$ ($-2 < 5$이므로 성립)\n(2) $t \\ge 5$일 때: $\\sqrt{t} - 3 = -2\\sqrt{2} \\implies \\sqrt{t} = 3 - 2\\sqrt{2} < 1$이므로 $t < 1$이 되어 모순이다.\n따라서 $f(a) = -2$이다.\n(1) $a < 5$일 때: $-\\sqrt{6 - a} = -2 \\implies 6 - a = 4 \\implies a = 2$ ($2 < 5$이므로 성립)\n(2) $a \\ge 5$일 때: $\\sqrt{a} - 3 = -2 \\implies \\sqrt{a} = 1 \\implies a = 1$이 되어 모순이다.\n그러므로 $a = 2$이다.",
    "questionPlan": {
      "reason": "구간별로 정의된 무리함수의 합성방정식 $(f \\circ f)(a) = c$를 역추적해 a를 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "바깥 함수 f(t)=-2sqrt(2)를 먼저 풀어 t를 정한 뒤 f(a)=t를 풀어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 합성이 아닌 $(f \\circ f)(a) = -2\\sqrt{2}$를 $f(t)=-2\\sqrt{2}$와 $f(a)=t$로 나누어 구간 조건을 검산하는 문항이다.",
    "primaryMethod": "$t=f(a)$로 치환해 $f(t)=-2\\sqrt{2}$의 해를 구간 조건으로 거른 뒤 $f(a)=t$를 푼다.",
    "decisiveStep": "각 구간에서 얻은 해가 정의역 범위($x<5$ 또는 $x\\ge 5$)를 만족하는지 검증하는 단계이다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_CASE_FILTER"
    ],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "선발 후 이웃하지 않게 배열",
    "tags": [
      "수학(하)",
      "조합",
      "순열",
      "경우의 수"
    ],
    "content": "선생님 $4$명, 학생 $4$명 중에서 선생님과 학생을 각각 $1$명 이상 포함하여 모두 $4$명을 뽑아 일렬로 세울 때, 학생끼리는 서로 이웃하지 않도록 세우는 경우의 수는?",
    "choices": [
      "$648$",
      "$720$",
      "$768$",
      "$816$",
      "$864$"
    ],
    "answer": "④",
    "solution": "학생끼리 서로 이웃하지 않으려면 $4$명 중 학생은 최대 $2$명까지 뽑을 수 있다.\n(1) 선생님 $3$명, 학생 $1$명을 뽑아 세우는 경우:\n${}_{4}\\mathrm{C}_{3} \\times {}_{4}\\mathrm{C}_{1} \\times 4! = 4 \\times 4 \\times 24 = 384$\n(2) 선생님 $2$명, 학생 $2$명을 뽑아 학생이 이웃하지 않게 세우는 경우:\n먼저 선생님을 세우는 방법은 $2! = 2$가지이고, 선생님 양 끝과 사이 $3$자리 중 $2$자리에 학생을 세우는 방법은 ${}_{3}\\mathrm{P}_{2} = 6$가지이므로\n${}_{4}\\mathrm{C}_{2} \\times {}_{4}\\mathrm{C}_{2} \\times 2! \\times {}_{3}\\mathrm{P}_{2} = 6 \\times 6 \\times 2 \\times 6 = 432$\n(1), (2)에 의하여 구하는 경우의 수는 $384 + 432 = 816$이다.",
    "questionPlan": {
      "reason": "선생님과 학생 중 4명을 뽑아 학생끼리 이웃하지 않게 세우는 조합·순열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "학생 1명, 2명인 두 경우로 나누어 조합과 끼워넣기 순열을 곱해 합산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "학생 비이웃 조건으로 가능한 학생 인원이 $1, 2$명뿐임을 파악하고 조합과 끼워넣기 순열을 결합하는 문항이다.",
    "primaryMethod": "학생이 $1$명인 경우와 $2$명인 경우로 나누어 선발(${}_4\\mathrm{C}_k$)과 비이웃 배열을 곱해 더한다.",
    "decisiveStep": "학생 $3$명 이상이면 $4$자리에서 반드시 이웃하므로 학생 $1$명·$2$명만 가능함을 판정하는 단계이다.",
    "crossConceptKeys": [
      "CC_COMB_THEN_PERM"
    ],
    "conditionKeys": [
      "COND_NON_ADJACENT",
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "조건을 만족시키는 함수의 개수",
    "tags": [
      "수학(하)",
      "함수",
      "경우의 수",
      "부등식"
    ],
    "content": "두 집합 $X = \\{1, 2, 3\\}$, $Y = \\{1, 2, 3, 4, 5, 6\\}$에 대하여 $X$에서 $Y$로의 함수 $f$ 중 모든 $x \\in X$에 대하여 $f(x) \\ne 3$이고 $f(1) < f(2)$, $f(2) > f(3)$을 만족시키는 함수 $f$의 개수는?",
    "choices": [
      "$30$",
      "$32$",
      "$36$",
      "$40$",
      "$45$"
    ],
    "answer": "①",
    "solution": "$f(x) \\ne 3$이므로 공역에서 가능한 값은 $\\{1, 2, 4, 5, 6\\}$의 $5$개이다.\n$f(2)$의 값에 따라 $f(1) < f(2)$와 $f(3) < f(2)$를 만족시키는 $(f(1), f(3))$의 개수를 세면 다음과 같다.\n- $f(2) = 1$: $0^2 = 0$개\n- $f(2) = 2$: $f(1), f(3) \\in \\{1\\}$이므로 $1^2 = 1$개\n- $f(2) = 4$: $f(1), f(3) \\in \\{1, 2\\}$이므로 $2^2 = 4$개\n- $f(2) = 5$: $f(1), f(3) \\in \\{1, 2, 4\\}$이므로 $3^2 = 9$개\n- $f(2) = 6$: $f(1), f(3) \\in \\{1, 2, 4, 5\\}$이므로 $4^2 = 16$개\n따라서 구하는 함수 $f$의 개수는 $0 + 1 + 4 + 9 + 16 = 30$이다.",
    "questionPlan": {
      "reason": "치역 제외 조건과 V자 역전 부등식 f(1)<f(2)>f(3)을 만족시키는 함수 개수를 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "최댓값 f(2)를 기준으로 가능한 f(1), f(3) 쌍의 수를 제곱합으로 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제외 원소 $3$을 뺀 뒤 최댓값 $f(2)$를 기준으로 독립적인 $f(1), f(3)$의 선택지 제곱을 합산하는 문항이다.",
    "primaryMethod": "$3$을 제외한 $5$개 원소에서 $f(2)$의 값별로 $f(1), f(3)$의 선택 개수를 제곱해 더한다.",
    "decisiveStep": "$f(1)$과 $f(3)$ 사이에는 대소 제약이 없어 각각 독립적으로 선택됨을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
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
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "무리함수와 직선의 교점",
    "tags": [
      "수학(하)",
      "무리함수",
      "직선",
      "판별식"
    ],
    "content": "무리함수 $y = \\sqrt{x - 1} + 2$의 그래프와 직선 $y = \\dfrac{1}{2}x + k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위가 $\\alpha \\le k < \\beta$일 때, $\\alpha + \\beta$의 값은?",
    "choices": [
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$"
    ],
    "answer": "③",
    "solution": "함수 $y = \\sqrt{x - 1} + 2$의 그래프는 점 $(1, 2)$에서 시작하여 오른쪽 위로 뻗어 나간다.\n(1) 직선 $y = \\dfrac{1}{2}x + k$가 시작점 $(1, 2)$를 지날 때:\n$2 = \\dfrac{1}{2}(1) + k \\implies k = \\dfrac{3}{2}$\n(2) 직선이 곡선과 접할 때:\n$\\sqrt{x - 1} + 2 = \\dfrac{1}{2}x + k \\implies \\sqrt{x - 1} = \\dfrac{1}{2}x + k - 2$\n양변을 제곱하여 정리하면\n$x^2 + 4(k - 3)x + 4(k - 2)^2 + 4 = 0$\n판별식 $\\dfrac{D}{4} = 4(k - 3)^2 - \\{4(k - 2)^2 + 4\\} = 0 \\implies -2k + 4 = 0 \\implies k = 2$\n따라서 서로 다른 두 점에서 만나기 위한 범위는 $\\dfrac{3}{2} \\le k < 2$이므로 $\\alpha = \\dfrac{3}{2}$, $\\beta = 2$이다.\n그러므로 $\\alpha + \\beta = \\dfrac{3}{2} + 2 = \\dfrac{7}{2}$이다.",
    "questionPlan": {
      "reason": "무리함수와 기울기 1/2 직선이 두 점에서 만나는 절편 범위의 양 끝값 합을 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점 통과 조건과 접선 판별식 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시작점 $(1, 2)$ 통과와 기울기 $\\frac{1}{2}$ 접선 판별식을 통해 두 교점 범위의 양 끝값 합을 구하는 문항이다.",
    "primaryMethod": "시작점 $(1, 2)$를 지나는 $k$와 제곱 방정식의 판별식 $D=0$인 $k$를 구해 범위를 확정한다.",
    "decisiveStep": "$\\sqrt{x-1} = \\frac{1}{2}x + k - 2$에서 상수항 $2$를 넘긴 뒤 제곱하여 판별식을 세우는 단계이다.",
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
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
    "category": "순열과 조합의 관계",
    "tags": [
      "수학(하)",
      "순열",
      "조합",
      "방정식"
    ],
    "content": "등식 ${}_{n}\\mathrm{P}_{r} = 120$, ${}_{n}\\mathrm{C}_{r} = 20$을 만족시키는 두 자연수 $n, r$에 대하여 $n + r$의 값은? (단, $r \\le n$)",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "${}_{n}\\mathrm{C}_{r} = \\dfrac{{}_{n}\\mathrm{P}_{r}}{r!}$이므로\n$20 = \\dfrac{120}{r!} \\implies r! = 6 \\implies r = 3$\n이제 ${}_{n}\\mathrm{C}_{3} = 20$에서\n$\\dfrac{n(n - 1)(n - 2)}{6} = 20 \\implies n(n - 1)(n - 2) = 120 = 6 \\times 5 \\times 4$\n따라서 $n = 6$이다.\n그러므로 $n + r = 6 + 3 = 9$이다.",
    "questionPlan": {
      "reason": "순열과 조합의 관계식으로부터 r과 n을 차례로 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "r!=6으로 r을 구한 뒤 조합 정의로 n을 찾아 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열과 조합의 비로 $r!$을 먼저 확정하고 연속된 세 자연수의 곱으로 $n$을 구하는 기본 문항이다.",
    "primaryMethod": "${}_n\\mathrm{C}_r = \\frac{{}_n\\mathrm{P}_r}{r!}$에서 $r=3$을 구한 뒤 ${}_n\\mathrm{C}_3=20$에서 $n=6$을 찾는다.",
    "decisiveStep": "두 식을 나누어 $r! = 6$을 먼저 구해내는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-128",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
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
    "category": "원 위의 점과 도형의 개수",
    "tags": [
      "수학(하)",
      "조합",
      "삼각형",
      "사각형"
    ],
    "content": "그림과 같이 원 위에 같은 간격으로 놓인 $12$개의 점 중에서 $3$개의 점을 꼭짓점으로 하는 삼각형 중 직각삼각형의 개수를 $p$, $4$개의 점을 꼭짓점으로 하는 사각형 중 직사각형의 개수를 $q$라 할 때, $p - q$의 값은?<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 220\" width=\"210\" height=\"210\" style=\"display:block;margin:8px auto;\"><br>  <circle cx=\"110\" cy=\"110\" r=\"75\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/><br>  <circle cx=\"185.0\" cy=\"110.0\" r=\"3.2\" fill=\"#111\"/><circle cx=\"175.0\" cy=\"147.5\" r=\"3.2\" fill=\"#111\"/><circle cx=\"147.5\" cy=\"175.0\" r=\"3.2\" fill=\"#111\"/><circle cx=\"110.0\" cy=\"185.0\" r=\"3.2\" fill=\"#111\"/><circle cx=\"72.5\" cy=\"175.0\" r=\"3.2\" fill=\"#111\"/><circle cx=\"45.0\" cy=\"147.5\" r=\"3.2\" fill=\"#111\"/><circle cx=\"35.0\" cy=\"110.0\" r=\"3.2\" fill=\"#111\"/><circle cx=\"45.0\" cy=\"72.5\" r=\"3.2\" fill=\"#111\"/><circle cx=\"72.5\" cy=\"45.0\" r=\"3.2\" fill=\"#111\"/><circle cx=\"110.0\" cy=\"35.0\" r=\"3.2\" fill=\"#111\"/><circle cx=\"147.5\" cy=\"45.0\" r=\"3.2\" fill=\"#111\"/><circle cx=\"175.0\" cy=\"72.5\" r=\"3.2\" fill=\"#111\"/><br></svg>",
    "choices": [
      "$35$",
      "$45$",
      "$55$",
      "$60$",
      "$75$"
    ],
    "answer": "②",
    "solution": "$12$개의 점으로 만들 수 있는 원의 지름의 개수는 $\\dfrac{12}{2} = 6$개이다.\n(1) 직각삼각형은 빗변이 원의 지름이어야 하므로 지름 $1$개를 택하고 나머지 $10$개의 점 중 $1$개를 택하면 된다.\n따라서 $p = 6 \\times 10 = 60$\n(2) 직사각형은 두 대각선이 모두 원의 지름이어야 하므로 $6$개의 지름 중에서 서로 다른 $2$개를 택하면 된다.\n따라서 $q = {}_{6}\\mathrm{C}_{2} = 15$\n그러므로 $p - q = 60 - 15 = 45$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "원 위에 같은 간격으로 놓인 12개의 점을 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "원의 지름 개수를 이용해 직각삼각형과 직사각형 개수를 조합으로 계산하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$12$등분 원 위의 지름 $6$개를 기준으로 직각삼각형과 직사각형 개수를 구해 차를 계산하는 문항이다.",
    "primaryMethod": "원의 지름 $6$개를 기준으로 직각삼각형($6 \\times 10$)과 직사각형(${}_6\\mathrm{C}_2$) 개수를 구해 뺀다.",
    "decisiveStep": "직각삼각형은 지름 $1$개와 나머지 점 $1$개, 직사각형은 지름 $2$개로 결정됨을 연결하는 단계이다.",
    "crossConceptKeys": [
      "CC_DIAMETER_INSCRIBED_ANGLE"
    ],
    "conditionKeys": [],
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
    "points": 4.2,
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
    "content": "$M, A, T, H, S$의 $5$개의 문자를 모두 한 번씩 사용하여 사전식으로 배열할 때, $82$번째에 오는 문자열은?",
    "choices": [
      "$SHAMT$",
      "$SHATM$",
      "$SHMAT$",
      "$SHTAM$",
      "$SHMTA$"
    ],
    "answer": "⑤",
    "solution": "다섯 문자를 알파벳 순서대로 놓으면 $A, H, M, S, T$이다.\n첫 번째 자리에 $A, H, M$이 오는 문자열은 각각 $4! = 24$개이므로 모두 $24 \\times 3 = 72$개이다.\n$S$로 시작하는 문자열 중 두 번째 자리가 $A$인 것은 $3! = 6$개이므로 $72 + 6 = 78$번째까지가 $SA\\square\\square\\square$이다.\n따라서 $82$번째 문자열은 $SH$로 시작하는 문자열 중 $4$번째이다.\n$SH$로 시작하는 문자열을 사전식으로 나열하면\n$79$번째: $SHAMT$\n$80$번째: $SHATM$\n$81$번째: $SHMAT$\n$82$번째: $SHMTA$\n따라서 $82$번째에 오는 문자열은 $SHMTA$이다.",
    "questionPlan": {
      "reason": "5개 영문자의 사전식 배열에서 82번째 문자열을 찾는 순열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4!과 3! 묶음으로 78번째까지 건너뛴 뒤 직접 나열해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사전식 순번 $82$번째가 주어졌을 때 앞자리 $4!, 3!$ 묶음을 빼며 문자열을 역추적하는 문항이다.",
    "primaryMethod": "$A, H, M$으로 시작하는 $72$개와 $SA$로 시작하는 $6$개를 제외한 뒤 $SH$로 시작하는 $4$번째를 나열한다.",
    "decisiveStep": "알파벳 순서 $A, H, M, S, T$를 먼저 정리하고 $72 + 6 = 78$개를 건너뛰는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-124",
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
    "category": "무리함수 그래프와 넓이",
    "tags": [
      "수학(하)",
      "무리함수",
      "평행이동",
      "넓이"
    ],
    "content": "그림과 같이 두 무리함수 $y = \\sqrt{x + 2} + 3$, $y = \\sqrt{x - 2} + 3$의 그래프와 두 직선 $y = 3$, $y = 5$로 둘러싸인 도형의 넓이는?<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 185\" width=\"240\" height=\"175\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:11px;\"><br>  <defs><marker id=\"arr16\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L10,5 L0,9 z\" fill=\"#111\"/></marker></defs><br>  <line x1=\"15\" y1=\"165\" x2=\"230\" y2=\"165\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr16)\"/><br>  <line x1=\"65\" y1=\"175\" x2=\"65\" y2=\"15\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr16)\"/><br>  <text x=\"233\" y=\"169\" font-style=\"italic\">x</text><text x=\"60\" y=\"13\" font-style=\"italic\">y</text><text x=\"53\" y=\"176\" font-style=\"italic\">O</text><br>  <!-- y=3 and y=5 --><br>  <line x1=\"20\" y1=\"99\" x2=\"210\" y2=\"99\" stroke=\"#555\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"20\" y1=\"55\" x2=\"210\" y2=\"55\" stroke=\"#555\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><br>  <text x=\"70\" y=\"111\">3</text><text x=\"70\" y=\"51\">5</text><br>  <!-- curve 1: (-2,3)=(29,99) to (2,5)=(101,55) to (6,5.83)=(173,37) --><br>  <path d=\"M29,99 Q42,68 101,55 T190,34\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><br>  <!-- curve 2: (2,3)=(101,99) to (6,5)=(173,55) --><br>  <path d=\"M101,99 Q114,68 173,55 T215,43\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><br>  <text x=\"20\" y=\"92\" font-style=\"italic\">y=&#x221A;(x+2)+3</text><br>  <text x=\"148\" y=\"88\" font-style=\"italic\">y=&#x221A;(x-2)+3</text><br></svg>",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "곡선 $y = \\sqrt{x - 2} + 3$은 곡선 $y = \\sqrt{x + 2} + 3$을 $x$축의 방향으로 $4$만큼 평행이동한 것이다.\n$y = 3$일 때 두 곡선의 시작점은 각각 $(-2, 3)$, $(2, 3)$이고,\n$y = 5$일 때 $\\sqrt{x + 2} + 3 = 5 \\implies x = 2$, $\\sqrt{x - 2} + 3 = 5 \\implies x = 6$이므로 두 교점은 각각 $(2, 5)$, $(6, 5)$이다.\n곡선 $y = \\sqrt{x + 2} + 3$과 직선 $x = 2$, $y = 3$으로 둘러싸인 부분과 곡선 $y = \\sqrt{x - 2} + 3$과 직선 $x = 6$, $y = 3$으로 둘러싸인 부분의 모양과 넓이가 평행이동에 의해 일치하므로, 잘라 옮기면 가로 길이가 $4$, 세로 길이가 $5 - 3 = 2$인 직사각형과 넓이가 같다.\n따라서 구하는 넓이는 $4 \\times 2 = 8$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "x축 방향으로 평행이동된 두 무리함수와 두 가로선 y=3, y=5로 둘러싸인 도형을 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "수평 평행이동량 4와 수직 높이 2의 직사각형 등적변형으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세로선이 아닌 두 가로선 $y=3, y=5$와 수평 평행이동된 두 무리함수로 둘러싸인 넓이를 등적변형으로 구하는 심화 문항이다.",
    "primaryMethod": "두 곡선이 $x$축 방향으로 $4$만큼 평행이동 관계임을 이용해 가로 $4$, 세로 $2$인 직사각형으로 등적변형한다.",
    "decisiveStep": "$y=5$와 두 곡선의 교점 $(2, 5)$, $(6, 5)$를 구하고 수평 평행이동으로 직사각형 넓이 $4\\times 2$로 환원하는 단계이다.",
    "crossConceptKeys": [
      "CC_AREA_BY_TRANSLATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합의 부분집합 순서쌍 개수",
    "tags": [
      "수학(하)",
      "집합",
      "조합",
      "교집합"
    ],
    "content": "집합 $X = \\{1, 2, 3, 4, 5, 6\\}$의 부분집합 중에서 두 부분집합 $A, B$를 택할 때, 다음 조건을 만족시키는 순서쌍 $(A, B)$의 개수는?<br>(가) $n(A) = n(B) = 3$<br>(나) $n(A \\cap B) \\ge 2$",
    "choices": [
      "$200$",
      "$220$",
      "$240$",
      "$260$",
      "$280$"
    ],
    "answer": "①",
    "solution": "집합 $A$를 택하는 경우의 수는 ${}_{6}\\mathrm{C}_{3} = 20$이다.\n$A$가 고정되었을 때 $n(B) = 3$이면서 $n(A \\cap B) \\ge 2$가 되려면 $n(A \\cap B) = 2$ 또는 $n(A \\cap B) = 3$이어야 한다.\n(1) $n(A \\cap B) = 2$인 경우: $A$에서 $2$개, $X - A$에서 $1$개를 택하므로 ${}_{3}\\mathrm{C}_{2} \\times {}_{3}\\mathrm{C}_{1} = 3 \\times 3 = 9$가지\n(2) $n(A \\cap B) = 3$인 경우: $B = A$인 $1$가지\n따라서 각 $A$마다 $B$를 택하는 경우의 수는 $9 + 1 = 10$가지이므로\n구하는 순서쌍 $(A, B)$의 개수는 $20 \\times 10 = 200$이다.",
    "questionPlan": {
      "reason": "원소 3개짜리 두 부분집합의 교집합 원소가 2개 이상인 순서쌍 개수를 조합으로 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A 선택 후 교집합 원소 수 2, 3에 따른 B의 개수를 곱해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합 크기가 $2$ 이상인 두 경우($n(A\\cap B)=2, 3$)를 나누어 부분집합 순서쌍을 조합으로 계산하는 심화 문항이다.",
    "primaryMethod": "$A$를 먼저 정한 뒤(${}_6\\mathrm{C}_3$) 교집합 크기가 $2$인 경우와 $3$인 경우로 나누어 $B$의 개수를 곱한다.",
    "decisiveStep": "$A$를 고정했을 때 $B$의 개수가 $n(A\\cap B)=2$($9$가지)와 $3$($1$가지)으로 대칭임을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_SUBSET_COMBINATION"
    ],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 주기적 합성",
    "tags": [
      "수학(하)",
      "유리함수",
      "합성함수",
      "주기"
    ],
    "content": "[서답형 1] 함수 $f(x) = \\dfrac{x - 1}{x}$에 대하여 $f^1 = f$, $f^{n+1} = f \\circ f^n$ ($n$은 자연수)으로 정의할 때, $f^{101}(3)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$-\\dfrac{1}{2}$",
    "solution": "$f^1(3) = f(3) = \\dfrac{3 - 1}{3} = \\dfrac{2}{3}$\n$f^2(3) = f\\left(\\dfrac{2}{3}\\right) = \\dfrac{\\frac{2}{3} - 1}{\\frac{2}{3}} = -\\dfrac{1}{2}$\n$f^3(3) = f\\left(-\\dfrac{1}{2}\\right) = \\dfrac{-\\frac{1}{2} - 1}{-\\frac{1}{2}} = 3$\n따라서 $f^n(3)$의 값은 주기 $3$으로 $\\dfrac{2}{3}, -\\dfrac{1}{2}, 3$이 반복된다.\n$101 = 3 \\times 33 + 2$이므로 $f^{101}(3) = f^2(3) = -\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "reason": "유리함수의 반복 합성이 주기 3으로 순환함을 발견해 101번째 값을 구하는 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "초기항 3개를 계산해 주기 3을 확인하고 나머지 2로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 $2$가 아닌 주기 $3$으로 순환하는 유리함수 $f(x)=\\frac{x-1}{x}$의 거듭 합성을 계산하는 문항이다.",
    "primaryMethod": "$f^1(3), f^2(3), f^3(3)$을 차례로 계산해 주기 $3$을 찾고 $101 \\equiv 2 \\pmod 3$을 적용한다.",
    "decisiveStep": "$f^3(3) = 3$이 되어 주기가 $3$임을 확인하고 $101 = 3\\times 33 + 2$로 환원하는 단계이다.",
    "crossConceptKeys": [
      "CC_PERIODIC_COMPOSITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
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
    "category": "부등식을 만족시키는 자연수 순서쌍",
    "tags": [
      "수학(하)",
      "조합",
      "부등식",
      "경우의 수"
    ],
    "content": "[서답형 2] $A, B, C, D, E$ 다섯 명에게 같은 종류의 쿠키를 $1$명당 $1$개 이상 $8$개 미만으로 나누어 주려고 한다. $A, B, C, D, E$가 받는 쿠키의 개수를 각각 $a, b, c, d, e$라 할 때, $a < b \\le c < d \\le e$를 만족시키도록 나누어 주는 경우의 수를 구하시오. [5점]",
    "choices": [],
    "answer": "$126$",
    "solution": "조건에 의하여 $1 \\le a < b \\le c < d \\le e \\le 7$이다.\n등호가 포함된 부등호를 엄격한 부등호로 바꾸기 위해 다음과 같이 치환하자.\n$a' = a$, $b' = b$, $c' = c + 1$, $d' = d + 1$, $e' = e + 2$\n그러면 $1 \\le a' < b' < c' < d' < e' \\le 9$이다.\n따라서 $1$부터 $9$까지의 $9$개 자연수 중에서 서로 다른 $5$개를 뽑아 작은 수부터 $a', b', c', d', e'$에 대응시키면 된다.\n그러므로 구하는 경우의 수는 ${}_{9}\\mathrm{C}_{5} = {}_{9}\\mathrm{C}_{4} = \\dfrac{9 \\times 8 \\times 7 \\times 6}{4 \\times 3 \\times 2 \\times 1} = 126$이다.",
    "questionPlan": {
      "reason": "등호와 부등호가 섞인 정수 부등식 순서쌍 개수를 치환으로 조합 계산하는 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "등호 위치에 +1씩 더해 엄격한 부등식으로 변환한 뒤 조합 ${}_9\\mathrm{C}_5$로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등호 위치가 교차된 $a < b \\le c < d \\le e$를 $+1, +2$ 평행이동 치환으로 엄격한 순증가 조합 ${}_9\\mathrm{C}_5$로 바꾸는 심화 문항이다.",
    "primaryMethod": "등호가 들어간 위치마다 $+1$씩 더한 $a', b', c', d', e'$로 치환해 ${}_9\\mathrm{C}_5$로 계산한다.",
    "decisiveStep": "$b \\le c$와 $d \\le e$ 두 곳의 등호를 해소하여 상한이 $7+2=9$로 바뀜을 정확히 세우는 단계이다.",
    "crossConceptKeys": [
      "CC_INEQUALITY_SHIFT_COMB"
    ],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 6.0,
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
    "category": "무리식의 유리화와 식의 값",
    "tags": [
      "수학(하)",
      "무리식",
      "유리화",
      "식의값"
    ],
    "content": "[서술형 1] $x = \\sqrt{2}$일 때, $\\dfrac{\\sqrt{x + 1} + 1}{\\sqrt{x + 1} - 1} + \\dfrac{\\sqrt{x + 1} - 1}{\\sqrt{x + 1} + 1} = a + b\\sqrt{2}$이다. 유리수 $a, b$에 대하여 $a + b$의 값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$t = \\sqrt{x + 1}$이라 하면 $t^2 = x + 1$이고, 주어진 식을 통분하면\n$\\dfrac{t + 1}{t - 1} + \\dfrac{t - 1}{t + 1} = \\dfrac{(t + 1)^2 + (t - 1)^2}{(t - 1)(t + 1)} = \\dfrac{2(t^2 + 1)}{t^2 - 1}$\n여기에 $t^2 = x + 1$을 대입하면\n$\\dfrac{2(x + 2)}{x} = 2 + \\dfrac{4}{x}$\n이제 $x = \\sqrt{2}$를 대입하여 분모를 유리화하면\n$2 + \\dfrac{4}{\\sqrt{2}} = 2 + 2\\sqrt{2}$\n따라서 유리수 $a, b$는 $a = 2, b = 2$이므로 $a + b = 4$이다.",
    "questionPlan": {
      "reason": "이중근호 꼴의 무리식을 통분으로 먼저 유리식화한 뒤 대입해 값을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분으로 무리식을 $2 + 4/x$로 간단히 한 뒤 $x=\\sqrt{2}$를 대입해 유리화하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 관계의 두 무리식을 통분하여 $\\sqrt{x+1}$을 소거하고 $2+\\frac{4}{x}$로 줄인 뒤 유리화하는 문항이다.",
    "primaryMethod": "주어진 식을 통분해 $\\frac{2(x+2)}{x}$로 간단히 한 뒤 $x=\\sqrt{2}$를 대입하여 유리화한다.",
    "decisiveStep": "성급히 $x=\\sqrt{2}$를 대입하지 않고 통분으로 $\\sqrt{x+1}$을 $x+1$로 소거하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-115",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "무리함수 부호와 유리함수 사분면",
    "tags": [
      "수학(하)",
      "무리함수",
      "유리함수",
      "사분면"
    ],
    "content": "[서술형 2] 무리함수 $y = a\\sqrt{x - b} + c$의 그래프가 그림과 같을 때, 유리함수 $y = \\dfrac{ax + c}{x - b}$의 그래프가 지나는 사분면을 모두 구하는 과정을 서술하시오. (단, $a, b, c$는 상수이다.)<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 230 175\" width=\"220\" height=\"165\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:12px;\"><br>  <defs><marker id=\"arr21\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L10,5 L0,9 z\" fill=\"#111\"/></marker></defs><br>  <line x1=\"20\" y1=\"140\" x2=\"215\" y2=\"140\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr21)\"/><br>  <line x1=\"55\" y1=\"165\" x2=\"55\" y2=\"15\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr21)\"/><br>  <text x=\"217\" y=\"144\" font-style=\"italic\">x</text><text x=\"50\" y=\"13\" font-style=\"italic\">y</text><text x=\"43\" y=\"153\" font-style=\"italic\">O</text><br>  <line x1=\"105\" y1=\"140\" x2=\"105\" y2=\"95\" stroke=\"#888\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><br>  <line x1=\"55\" y1=\"95\" x2=\"105\" y2=\"95\" stroke=\"#888\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><br>  <circle cx=\"105\" cy=\"95\" r=\"3\" fill=\"#111\"/><br>  <path d=\"M105,95 Q130,52 195,35\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><br>  <text x=\"125\" y=\"45\" font-style=\"italic\">y=a&#x221A;(x-b)+c</text><br></svg>",
    "choices": [],
    "answer": "제$1$사분면, 제$3$사분면, 제$4$사분면",
    "solution": "그림에서 무리함수 $y = a\\sqrt{x - b} + c$의 시작점 $(b, c)$가 제$1$사분면에 있으므로 $b > 0$, $c > 0$이다.\n또한 시작점에서 오른쪽 위로 뻗어 나가므로 $a > 0$이다.\n이제 유리함수 $y = \\dfrac{ax + c}{x - b}$를 표준형으로 변형하면\n$y = \\dfrac{a(x - b) + ab + c}{x - b} = \\dfrac{ab + c}{x - b} + a$\n$a > 0, b > 0, c > 0$이므로 $ab + c > 0$이고, 두 점근선은 $x = b > 0$, $y = a > 0$이다.\n$x = 0$일 때 $y = -\\dfrac{c}{b} < 0$이고, $y = 0$일 때 $x = -\\dfrac{c}{a} < 0$이다.\n- $x > b$이면 $y > a > 0$이므로 제$1$사분면을 지난다.\n- $0 < x < b$에서 $y < 0$이므로 제$4$사분면을 지난다.\n- $x < 0$일 때 $y < -\\dfrac{c}{b} < 0$이므로 제$3$사분면을 지나고 제$2$사분면은 지나지 않는다.\n따라서 그래프가 지나는 사분면은 제$1$사분면, 제$3$사분면, 제$4$사분면이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "시작점 (b, c)가 제1사분면에 있고 오른쪽 위로 뻗는 무리함수 y=a*sqrt(x-b)+c 그래프를 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "그래프에서 a, b, c의 부호를 읽고 유리함수 표준형과 y절편으로 사분면을 판별해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제$1$사분면 시작 무리함수 그래프에서 $a, b, c$ 부호를 읽고 유리함수 표준형의 점근선·절편으로 사분면을 판정하는 문항이다.",
    "primaryMethod": "무리함수 그래프에서 $a>0, b>0, c>0$을 읽고 유리함수를 표준형 $\\frac{ab+c}{x-b}+a$로 고쳐 절편과 사분면을 판별한다.",
    "decisiveStep": "$y$절편 $-\\frac{c}{b} < 0$을 확인하여 제$2$사분면을 지나지 않음을 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_SIGN_FROM_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "category": "서로소와 포함·배제 원리",
    "tags": [
      "수학(하)",
      "조합",
      "여사건",
      "서로소"
    ],
    "content": "[서술형 3] $1$부터 $12$까지의 자연수가 하나씩 적혀 있는 $12$장의 카드에서 서로 다른 $2$장을 택할 때, $2$장의 카드에 적힌 두 수가 서로소인 경우의 수를 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$45$",
    "solution": "$12$장의 카드에서 $2$장을 택하는 전체 경우의 수는 ${}_{12}\\mathrm{C}_{2} = 66$이다.\n두 수가 서로소가 아닌 경우, 즉 $1$ 이외의 공약수를 갖는 경우는 두 수가 $2, 3, 5$ 중 적어도 하나의 공통 배수인 경우이다. ($7$ 이상의 소수는 $12$ 이하에 배수가 $1$개뿐이다.)\n- $2$의 배수 $\\{2, 4, 6, 8, 10, 12\\}$ 중 $2$장: ${}_{6}\\mathrm{C}_{2} = 15$가지\n- $3$의 배수 $\\{3, 6, 9, 12\\}$ 중 $2$장: ${}_{4}\\mathrm{C}_{2} = 6$가지\n- $5$의 배수 $\\{5, 10\\}$ 중 $2$장: ${}_{2}\\mathrm{C}_{2} = 1$가지\n이 중 $2$와 $3$의 공배수인 $6$의 배수 $\\{6, 12\\}$에서 $2$장을 뽑는 ${}_{2}\\mathrm{C}_{2} = 1$가지가 중복되어 세어졌으므로 ($2$와 $5$, $3$과 $5$의 공배수는 $12$ 이하에 $2$개 미만이다.)\n서로소가 아닌 경우의 수는 $15 + 6 + 1 - 1 = 21$이다.\n따라서 두 수가 서로소인 경우의 수는 여사건에 의하여 $66 - 21 = 45$이다.",
    "questionPlan": {
      "reason": "1부터 12까지 자연수 중 서로소인 두 수 쌍의 개수를 포함·배제와 여사건으로 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "소인수 2, 3, 5의 배수 쌍에서 6의 배수 쌍 중복을 빼고 전체 66에서 차감해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로소 쌍의 개수를 직접 세지 않고 전체 조합에서 소인수 $2, 3, 5$의 배수 쌍과 $6$의 배수 중복을 여사건으로 빼는 심화 문항이다.",
    "primaryMethod": "전체 ${}_{12}\\mathrm{C}_2$에서 소인수 $2, 3, 5$의 공통 배수 쌍의 합집합($15+6+1-1$)을 여사건으로 뺀다.",
    "decisiveStep": "$2$의 배수와 $3$의 배수에 동시에 속하는 $6$의 배수 쌍 $\\{6, 12\\}$의 중복 $1$가지를 제외하는 단계이다.",
    "crossConceptKeys": [
      "CC_INCLUSION_EXCLUSION_COUNT"
    ],
    "conditionKeys": [
      "COND_COPRIME"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  }
];
