window.examTitle = "17_대구오성중_1학기_기말_중3_유사3";
window.examDisplayTitle = "2017 대구오성중 1학기 기말고사 중3 수학 유사3";
window.examMeta = {
  "stem": "17_대구오성중_1학기_기말_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1final/17_대구오성중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    3,
    2,
    3,
    5,
    2,
    2,
    4,
    4,
    3,
    3,
    2,
    5,
    3,
    1,
    1,
    5,
    4,
    1,
    4,
    1,
    5,
    1,
    4
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q01",
    "sourceQuestionNo": 1,
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "세 다항식의 공통인수 구하기",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "공통인수",
      "전개 후 인수분해"
    ],
    "content": "다음 세 다항식의 $1$이 아닌 공통인수는? [4.0점]<br><br>$\\circ$ $x^3y - x^2y - 6xy$<br>$\\circ$ $(2x + 1)xy + 4xy + 2y$<br>$\\circ$ $(x + 4)^2 - 3(x + 2) - 4$",
    "choices": [
      "$x$",
      "$x + 2$",
      "$y$",
      "$x - 3$",
      "$2x + 1$"
    ],
    "answer": "②",
    "solution": "각 다항식을 인수분해하면 다음과 같다.\n$x^3y - x^2y - 6xy = xy(x^2 - x - 6) = xy(x + 2)(x - 3)$\n$(2x + 1)xy + 4xy + 2y = xy(2x + 1) + 2y(2x + 1) = y(2x + 1)(x + 2)$\n$(x + 4)^2 - 3(x + 2) - 4 = x^2 + 8x + 16 - 3x - 6 - 4 = x^2 + 5x + 6 = (x + 2)(x + 3)$\n따라서 세 다항식의 $1$이 아닌 공통인수는 $x + 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "세 다항식을 각각 인수분해하여 공통인수 찾기",
    "primaryMethod": "인수분해",
    "decisiveStep": "전개 및 공통인수 묶어 세 식 모두 인수분해",
    "crossConceptKeys": [
      "인수분해",
      "공통인수"
    ],
    "conditionKeys": [
      "세 다항식"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-021",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q02",
    "sourceQuestionNo": 2,
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.6,
    "score": 4.6,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "정수 조건을 만족하는 이차식 인수분해의 상수항 개수",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "정수 조건",
      "자연수 개수"
    ],
    "content": "다항식 $x^2 - 7x - k$가 $(x + a)(x + b)$로 인수분해될 때, $k$의 값이 될 수 있는 $60$ 이하의 자연수의 개수는? (단, $a, b$는 정수) [4.6점]",
    "choices": [
      "$3$개",
      "$4$개",
      "$5$개",
      "$6$개",
      "$7$개"
    ],
    "answer": "③",
    "solution": "$(x + a)(x + b) = x^2 + (a + b)x + ab$이므로 $a + b = -7$, $ab = -k$이다.\n$k$가 자연수이므로 $ab = -k < 0$이어서 $a, b$의 부호는 서로 다르다.\n$a < b$라 하고 $a + b = -7$인 정수 순서쌍 $(a, b)$를 구하면\n$(-8, 1) \\rightarrow k = 8$, $(-9, 2) \\rightarrow k = 18$, $(-10, 3) \\rightarrow k = 30$, $(-11, 4) \\rightarrow k = 44$, $(-12, 5) \\rightarrow k = 60$\n$(-13, 6) \\rightarrow k = 78 > 60$이므로 $60$ 이하의 자연수 $k$는 $8, 18, 30, 44, 60$의 $5$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.91,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "합이 -7이고 곱이 음수인 정수쌍 나열",
    "primaryMethod": "정수쌍 나열",
    "decisiveStep": "a+b=-7, 1<=-ab<=60 만족 쌍 세기",
    "crossConceptKeys": [
      "인수분해",
      "정수 조건"
    ],
    "conditionKeys": [
      "60 이하 자연수"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-028",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q03",
    "sourceQuestionNo": 3,
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
    "score": 3.8,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식이 되기 위한 계수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "정의",
      "이차항 계수"
    ],
    "content": "$x(9x + 2) = (a - 2)^2 x^2 - 5x$가 $x$에 관한 이차방정식이 되도록 하는 $a$의 값의 조건은? [3.8점]",
    "choices": [
      "$a \\ne 5$",
      "$a \\ne -1$이고 $a \\ne 5$",
      "$a \\ne -1$",
      "$a = -1$이고 $a = 5$",
      "$a \\ne -1$ 또는 $a \\ne 5$"
    ],
    "answer": "②",
    "solution": "주어진 식의 모든 항을 좌변으로 이항하여 정리하면\n$\\{9 - (a - 2)^2\\}x^2 + 7x = 0$\n이 식이 $x$에 관한 이차방정식이 되려면 $x^2$의 계수가 $0$이 아니어야 하므로\n$(a - 2)^2 \\ne 9 \\implies a - 2 \\ne \\pm 3$\n따라서 $a \\ne 5$이고 $a \\ne -1$이어야 한다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "이차항 계수 != 0 조건에서 '이고'와 '또는' 구분",
    "primaryMethod": "이차방정식 정의",
    "decisiveStep": "이차항 계수 9-(a-2)^2 != 0 풀기",
    "crossConceptKeys": [
      "이차방정식",
      "정의"
    ],
    "conditionKeys": [
      "계수 조건"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-029",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q04",
    "sourceQuestionNo": 4,
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "분수·소수 계수 이차방정식의 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "인수분해",
      "계수 정수화"
    ],
    "content": "이차방정식 $\\dfrac{1}{2}x^2 + 0.5x - 3 = 0$의 해는? [4.0점]",
    "choices": [
      "$x = -2$ 또는 $x = 3$",
      "$x = -6$ 또는 $x = 1$",
      "$x = -3$ 또는 $x = 2$",
      "$x = -1$ 또는 $x = 6$",
      "$x = 2$ 또는 $x = 3$"
    ],
    "answer": "③",
    "solution": "양변에 $2$를 곱하면 $x^2 + x - 6 = 0$이다.\n인수분해하면 $(x + 3)(x - 2) = 0$이므로 $x = -3$ 또는 $x = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.96,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "양변에 2를 곱해 계수를 정수로 바꾼 뒤 인수분해",
    "primaryMethod": "계수 정수화 후 인수분해",
    "decisiveStep": "양변에 2 곱해 (x+3)(x-2)=0 풀기",
    "crossConceptKeys": [
      "이차방정식",
      "인수분해"
    ],
    "conditionKeys": [
      "분수·소수 계수"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q05",
    "sourceQuestionNo": 5,
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
    "score": 3.8,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식이 완전제곱식이 될 조건",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "완전제곱식",
      "미정계수"
    ],
    "content": "다항식 $9x^2 - (k + 3)x + 16$이 완전제곱식일 때, 상수 $k$의 값을 모두 구하면? [3.8점]",
    "choices": [
      "$k = 21$",
      "$k = -27$",
      "$k = -21$ 또는 $k = 27$",
      "$k = -24$ 또는 $k = 24$",
      "$k = -27$ 또는 $k = 21$"
    ],
    "answer": "⑤",
    "solution": "$9x^2 - (k + 3)x + 16 = (3x)^2 - (k + 3)x + 4^2$이 완전제곱식이 되려면\n$-(k + 3) = \\pm 2 \\cdot 3 \\cdot 4 = \\pm 24$\n$k + 3 = 24$일 때 $k = 21$, $k + 3 = -24$일 때 $k = -27$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "완전제곱식 일차항 계수의 양·음 두 부호 모두 구하기",
    "primaryMethod": "완전제곱식 조건",
    "decisiveStep": "일차항 계수 = +-2*3*4",
    "crossConceptKeys": [
      "인수분해",
      "완전제곱식"
    ],
    "conditionKeys": [
      "9x^2-(k+3)x+16"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-023",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q06",
    "sourceQuestionNo": 6,
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
    "score": 3.8,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식을 이용한 계수 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식",
      "무리수 근"
    ],
    "content": "이차방정식 $2x^2 - 6x - a = 0$의 근이 $x = \\dfrac{b \\pm \\sqrt{21}}{2}$일 때, $a + b$의 값은? (단, $a, b$는 유리수) [3.8점]",
    "choices": [
      "$3$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "②",
    "solution": "근의 공식에 대입하면 $x = \\dfrac{3 \\pm \\sqrt{(-3)^2 - 2(-a)}}{2} = \\dfrac{3 \\pm \\sqrt{9 + 2a}}{2}$이다.\n따라서 $b = 3$이고 $9 + 2a = 21 \\implies 2a = 12 \\implies a = 6$이다.\n그러므로 $a + b = 6 + 3 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "근의 공식 적용 후 근호 안과 유리수 부분 비교",
    "primaryMethod": "근의 공식",
    "decisiveStep": "b=3, 9+2a=21 풀기",
    "crossConceptKeys": [
      "이차방정식",
      "근의 공식"
    ],
    "conditionKeys": [
      "2x^2-6x-a=0"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q07",
    "sourceQuestionNo": 7,
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.4,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식의 공통근과 자연수 계수",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "공통근",
      "자연수 조건"
    ],
    "content": "$x$에 관한 이차방정식 $x^2 - 2ax - 3a^2 + 15 = 0$의 두 근 중 작은 근이 이차방정식 $x^2 - x - 12 = 0$의 두 근 중 작은 근과 같을 때, 자연수 $a$의 값은? [4.4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$x^2 - x - 12 = (x - 4)(x + 3) = 0$의 두 근은 $x = -3$ 또는 $x = 4$이므로 작은 근은 $x = -3$이다.\n이 근이 $x^2 - 2ax - 3a^2 + 15 = 0$의 근이므로 $x = -3$을 대입하면\n$(-3)^2 - 2a(-3) - 3a^2 + 15 = 0 \\implies -3a^2 + 6a + 24 = 0 \\implies a^2 - 2a - 8 = 0$\n$(a - 4)(a + 2) = 0$이고 $a$는 자연수이므로 $a = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "작은 근을 구해 대입한 뒤 자연수 a 결정",
    "primaryMethod": "공통근 대입",
    "decisiveStep": "x=-3 대입 후 a^2-2a-8=0 풀기",
    "crossConceptKeys": [
      "이차방정식",
      "공통근"
    ],
    "conditionKeys": [
      "작은 근 일치",
      "자연수 a"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-031",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q08",
    "sourceQuestionNo": 8,
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.8,
    "score": 4.8,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "정수 근을 갖도록 하는 두 자리 자연수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "정수 근",
      "제곱수"
    ],
    "content": "이차방정식 $(x + 1)^2 = \\dfrac{k}{3} + 7$의 두 근이 모두 정수가 되도록 하는 두 자리 자연수 $k$의 값을 모두 더하면? [4.8점]",
    "choices": [
      "$114$",
      "$141$",
      "$156$",
      "$168$",
      "$195$"
    ],
    "answer": "④",
    "solution": "두 근이 모두 정수가 되려면 $\\dfrac{k}{3} + 7$이 $0$ 또는 자연수의 제곱, 즉 $m^2$ ($m$은 $0$ 이상의 정수) 꼴이어야 한다.\n따라서 $k = 3(m^2 - 7)$이고 $k$가 두 자리 자연수($10 \\le k \\le 99$)여야 하므로 $10 \\le 3(m^2 - 7) \\le 99$에서 $4 \\le m^2 - 7 \\le 33$, 즉 $11 \\le m^2 \\le 40$이다.\n가능한 정수 $m^2$은 $16, 25, 36$이므로\n$m^2 = 16$일 때 $k = 3(16 - 7) = 27$\n$m^2 = 25$일 때 $k = 3(25 - 7) = 54$\n$m^2 = 36$일 때 $k = 3(36 - 7) = 87$\n따라서 구하는 두 자리 자연수 $k$의 합은 $27 + 54 + 87 = 168$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "제곱수 조건과 두 자리 자연수 범위 결합",
    "primaryMethod": "제곱수 부등식",
    "decisiveStep": "11 <= m^2 <= 40 만족하는 m^2 찾기",
    "crossConceptKeys": [
      "이차방정식",
      "제곱수"
    ],
    "conditionKeys": [
      "두 자리 자연수 k"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-033",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q09",
    "sourceQuestionNo": 9,
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.6,
    "score": 4.6,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "일차함수 그래프 위 점으로 만든 사다리꼴의 넓이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "일차함수",
      "사다리꼴 넓이"
    ],
    "content": "그림과 같이 직선 $y = \\dfrac{2}{3}x + 4$ 위의 제$1$사분면 위의 한 점 $\\text{P}(a, b)$에서 $x$축에 내린 수선의 발을 $\\text{A}$, 직선과 $y$축의 교점을 $\\text{B}$, 원점을 $\\text{O}$라 하자. 사각형 $\\text{PBOA}$의 넓이가 $63$일 때, $a + b$의 값은? [4.6점]",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$23$"
    ],
    "answer": "④",
    "solution": "점 $\\text{B}$는 $y$절편이므로 $\\text{B}(0, 4)$이고 $\\overline{\\text{OB}} = 4$이다.\n점 $\\text{P}(a, b)$는 직선 위의 점이므로 $b = \\dfrac{2}{3}a + 4$ ($a > 0$)이다.\n사다리꼴 $\\text{PBOA}$의 넓이가 $63$이므로\n$\\dfrac{1}{2}(\\overline{\\text{OB}} + \\overline{\\text{PA}}) \\cdot \\overline{\\text{OA}} = \\dfrac{1}{2}\\left(4 + \\dfrac{2}{3}a + 4\\right)a = 63$\n$a\\left(4 + \\dfrac{1}{3}a\\right) = 63 \\implies a^2 + 12a - 189 = 0 \\implies (a + 21)(a - 9) = 0$\n$a > 0$이므로 $a = 9$, $b = \\dfrac{2}{3}(9) + 4 = 10$이다.\n따라서 $a + b = 9 + 10 = 19$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_대구오성중_1학기_기말_중3_유사3_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "좌표를 a로 나타내 사다리꼴 넓이 이차방정식 풀기",
    "primaryMethod": "사다리꼴 넓이 방정식",
    "decisiveStep": "b=2/3a+4 대입 후 a^2+12a-189=0 풀기",
    "crossConceptKeys": [
      "이차방정식 활용",
      "일차함수"
    ],
    "conditionKeys": [
      "넓이 63"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_대구오성중_1학기_기말_중3_유사3/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q10",
    "sourceQuestionNo": 10,
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.6,
    "score": 3.6,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 식 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "정의",
      "차수 판별"
    ],
    "content": "다음 〈보기〉에서 $y$가 $x$에 대한 이차함수인 것을 모두 고른 것은? [3.6점]<br><br>〈보기〉<br>ㄱ. $y = x^2 - 4x$ 　 ㄴ. $y = 3x - 7$<br>ㄷ. $y = x(x^2 - 1)$ 　 ㄹ. $y = 2(x - 3)^2 + 1$<br>ㅁ. $y = \\dfrac{2}{x^2} + 1$ 　 ㅂ. $y = (x - 2)^2 - x^2$",
    "choices": [
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄹ, ㅂ",
      "ㄱ, ㄹ",
      "ㄴ, ㄹ",
      "ㄱ, ㅁ"
    ],
    "answer": "③",
    "solution": "ㄱ, ㄹ은 우변을 정리하면 $x$에 대한 이차식이므로 이차함수이다.\nㄴ은 일차함수, ㄷ은 삼차함수, ㅁ은 분모에 $x^2$이 있으므로 이차함수가 아니며, ㅂ은 정리하면 $y = -4x + 4$이므로 일차함수이다.\n따라서 이차함수인 것은 ㄱ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "6개 식에서 x^2 항이 소거되지 않는 이차식 고르기",
    "primaryMethod": "이차함수 정의",
    "decisiveStep": "각 식 전개하여 차수 확인",
    "crossConceptKeys": [
      "이차함수",
      "정의"
    ],
    "conditionKeys": [
      "보기 6개"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q11",
    "sourceQuestionNo": 11,
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.6,
    "score": 3.6,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭인 포물선과 지나는 점",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "x축 대칭",
      "좌표 대입"
    ],
    "content": "이차함수 $y = \\dfrac{1}{4}x^2$의 그래프와 $x$축에 대하여 서로 대칭인 그래프가 점 $(k, -9)$를 지날 때, $k$의 값은? (단, $k < 0$) [3.6점]",
    "choices": [
      "$-36$",
      "$-12$",
      "$-6$",
      "$-4$",
      "$-3$"
    ],
    "answer": "③",
    "solution": "$y = \\dfrac{1}{4}x^2$의 그래프와 $x$축에 대하여 서로 대칭인 그래프의 식은 $y = -\\dfrac{1}{4}x^2$이다.\n이 그래프가 점 $(k, -9)$를 지나므로 $-9 = -\\dfrac{1}{4}k^2 \\implies k^2 = 36$\n$k < 0$이므로 $k = -6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "x축 대칭 식 구한 뒤 점 대입하여 음수 k 선택",
    "primaryMethod": "대칭 식 및 대입",
    "decisiveStep": "y=-1/4x^2에 (k, -9) 대입",
    "crossConceptKeys": [
      "이차함수",
      "대칭"
    ],
    "conditionKeys": [
      "k<0"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-047",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q12",
    "sourceQuestionNo": 12,
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.6,
    "score": 3.6,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=a(x-p)^2 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "y절편"
    ],
    "content": "이차함수 $y = -4(x + 3)^2$의 그래프에 대한 설명으로 옳지 않은 것은? [3.6점]",
    "choices": [
      "최댓값은 $0$이다.",
      "$y$축과 만나는 점의 좌표는 $(0, -12)$이다.",
      "$y = 4x^2$의 그래프와 폭이 같다.",
      "꼭짓점의 좌표는 $(-3, 0)$이다.",
      "$y = -4x^2$의 그래프를 $x$축의 방향으로 $-3$만큼 평행이동한 그래프이다."
    ],
    "answer": "②",
    "solution": "$y = -4(x + 3)^2$의 그래프는 꼭짓점이 $(-3, 0)$, 최댓값이 $0$이고 $|{-4}| = 4$이므로 $y = 4x^2$과 폭이 같으며 $y = -4x^2$을 $x$축 방향으로 $-3$만큼 평행이동한 것이다.\n한편 $x = 0$을 대입하면 $y = -4(0 + 3)^2 = -36$이므로 $y$축과 만나는 점의 좌표는 $(0, -36)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "y=a(x-p)^2에서 y절편(-36) 계산 실수 여부 판별",
    "primaryMethod": "성질 확인",
    "decisiveStep": "x=0 대입해 y=-36 확인",
    "crossConceptKeys": [
      "이차함수",
      "y절편"
    ],
    "conditionKeys": [
      "y=-4(x+3)^2"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q13",
    "sourceQuestionNo": 13,
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.6,
    "score": 3.6,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2+q 그래프의 꼭짓점 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점",
      "대입"
    ],
    "content": "이차함수 $y = -\\dfrac{3}{4}x^2 + q$의 그래프가 점 $(4, -7)$을 지날 때, 꼭짓점의 좌표는? [3.6점]",
    "choices": [
      "$(0,\\ -5)$",
      "$(5,\\ 0)$",
      "$(0,\\ 4)$",
      "$(-5,\\ 0)$",
      "$(0,\\ 5)$"
    ],
    "answer": "⑤",
    "solution": "점 $(4, -7)$을 식에 대입하면 $-7 = -\\dfrac{3}{4}(4)^2 + q = -12 + q \\implies q = 5$이다.\n따라서 $y = -\\dfrac{3}{4}x^2 + 5$의 꼭짓점의 좌표는 $(0, 5)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "점 대입으로 q를 구해 꼭짓점 (0, q) 찾기",
    "primaryMethod": "좌표 대입",
    "decisiveStep": "q=5 계산 후 (0, 5) 확인",
    "crossConceptKeys": [
      "이차함수",
      "꼭짓점"
    ],
    "conditionKeys": [
      "점 (4, -7)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q14",
    "sourceQuestionNo": 14,
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 y절편 조건으로 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "표준형",
      "y절편"
    ],
    "content": "이차함수 $y = 3(x - 2)^2 - 5$의 그래프와 꼭짓점의 좌표가 같고, 이차함수 $y = \\dfrac{1}{2}x^2 - 3x + 7$의 그래프와 $y$축에서 만나는 포물선을 그래프로 갖는 이차함수의 식은? [4.0점]",
    "choices": [
      "$y = 3x^2 + 12x + 7$",
      "$y = -3x^2 + 12x + 7$",
      "$y = 3x^2 - 12x + 7$",
      "$y = 3x^2 - 6x + 7$",
      "$y = 2x^2 - 8x + 7$"
    ],
    "answer": "③",
    "solution": "구하는 이차함수의 꼭짓점은 $(2, -5)$이므로 식을 $y = a(x - 2)^2 - 5$로 놓을 수 있다.\n또 $y = \\dfrac{1}{2}x^2 - 3x + 7$의 $y$절편이 $7$이므로 점 $(0, 7)$을 지난다.\n$7 = a(0 - 2)^2 - 5 = 4a - 5 \\implies 4a = 12 \\implies a = 3$\n따라서 $y = 3(x - 2)^2 - 5 = 3x^2 - 12x + 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "꼭짓점과 y절편 조건을 결합하여 식 결정 후 전개",
    "primaryMethod": "표준형 결정 및 전개",
    "decisiveStep": "꼭짓점 (2,-5)와 (0,7) 대입",
    "crossConceptKeys": [
      "이차함수",
      "식의 결정"
    ],
    "conditionKeys": [
      "꼭짓점 일치",
      "y절편 일치"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q15",
    "sourceQuestionNo": 15,
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "축의 방정식과 지나는 점으로 일반형 계수 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "축의 방정식",
      "계수 구하기"
    ],
    "content": "이차함수 $y = \\dfrac{1}{2}x^2 + bx + c$의 그래프가 점 $(-1, 0)$을 지나고, 직선 $x = 2$를 축으로 할 때, $b + c$의 값은? [4.0점]",
    "choices": [
      "$-\\dfrac{9}{2}$",
      "$-\\dfrac{5}{2}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{9}{2}$"
    ],
    "answer": "①",
    "solution": "축의 방정식이 $x = 2$이고 $x^2$의 계수가 $\\dfrac{1}{2}$이므로 식을 $y = \\dfrac{1}{2}(x - 2)^2 + q$로 놓을 수 있다.\n점 $(-1, 0)$을 지나므로 $0 = \\dfrac{1}{2}(-1 - 2)^2 + q = \\dfrac{9}{2} + q \\implies q = -\\dfrac{9}{2}$이다.\n전개하면 $y = \\dfrac{1}{2}(x^2 - 4x + 4) - \\dfrac{9}{2} = \\dfrac{1}{2}x^2 - 2x - \\dfrac{5}{2}$이므로 $b = -2$, $c = -\\dfrac{5}{2}$이다.\n따라서 $b + c = -2 + \\left(-\\dfrac{5}{2}\\right) = -\\dfrac{9}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.91,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "축의 방정식으로 표준형 설정 후 점 대입해 전개",
    "primaryMethod": "표준형 설정 및 전개",
    "decisiveStep": "y=1/2(x-2)^2+q에 (-1, 0) 대입",
    "crossConceptKeys": [
      "이차함수",
      "축의 방정식"
    ],
    "conditionKeys": [
      "x=2 축",
      "(-1, 0)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q16",
    "sourceQuestionNo": 16,
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최댓값과 한 점으로 표준형 계수 곱 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "표준형"
    ],
    "content": "이차함수 $y = a(x - p)^2 + q$의 그래프는 점 $(5, -7)$을 지나고, $x = 2$일 때 최댓값이 $11$이다. 이때 $apq$의 값은? [4.0점]",
    "choices": [
      "$-44$",
      "$-22$",
      "$0$",
      "$22$",
      "$44$"
    ],
    "answer": "①",
    "solution": "$x = 2$일 때 최댓값이 $11$이므로 $p = 2$, $q = 11$이고 $y = a(x - 2)^2 + 11$이다.\n점 $(5, -7)$을 지나므로 $-7 = a(5 - 2)^2 + 11 = 9a + 11 \\implies 9a = -18 \\implies a = -2$이다.\n따라서 $apq = (-2) \\times 2 \\times 11 = -44$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "꼭짓점 좌표와 한 점 대입으로 a 구하기",
    "primaryMethod": "표준형 대입",
    "decisiveStep": "p=2, q=11 및 (5, -7) 대입",
    "crossConceptKeys": [
      "이차함수",
      "표준형"
    ],
    "conditionKeys": [
      "최댓값 11",
      "(5,-7)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q17",
    "sourceQuestionNo": 17,
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3.8,
    "score": 3.8,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "계수 부호로 새 이차함수 그래프의 개형 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "계수의 부호",
      "그래프 개형"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 그림과 같이 아래로 볼록하고 축이 $y$축의 왼쪽에 있으며 $y$축과 음의 부분에서 만날 때, 이차함수 $y = bx^2 - ax + c$의 그래프로 알맞은 것은? [3.8점]",
    "choices": [
      "아래로 볼록하고 꼭짓점이 제$3$사분면에 있으며 $y$절편이 음수인 포물선",
      "위로 볼록하고 꼭짓점이 제$1$사분면에 있으며 $y$절편이 음수인 포물선",
      "아래로 볼록하고 꼭짓점이 제$4$사분면에 있으며 $y$절편이 양수인 포물선",
      "위로 볼록하고 꼭짓점이 제$4$사분면에 있으며 $y$절편이 음수인 포물선",
      "아래로 볼록하고 꼭짓점이 제$4$사분면에 있으며 $y$절편이 음수인 포물선"
    ],
    "answer": "⑤",
    "solution": "주어진 그래프가 아래로 볼록하므로 $a > 0$, 대칭축이 $y$축의 왼쪽에 있으므로 $a$와 $b$의 부호가 같아 $b > 0$, $y$축과 음의 부분에서 만나므로 $c < 0$이다.\n새 이차함수 $y = bx^2 - ax + c$에서 $b > 0$이므로 아래로 볼록하고, $y$절편이 $c < 0$이므로 음수이다.\n또 축의 방정식 $x = -\\dfrac{-a}{2b} = \\dfrac{a}{2b} > 0$이므로 축이 $y$축의 오른쪽에 있고, 아래로 볼록하면서 $y$절편이 음수이므로 꼭짓점은 제$4$사분면에 있다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_대구오성중_1학기_기말_중3_유사3_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "a, b, c 부호 판별 후 새 식의 볼록성·축·y절편 해석",
    "primaryMethod": "계수 부호 판별",
    "decisiveStep": "b>0, 축 a/2b>0, y절편 c<0 확인",
    "crossConceptKeys": [
      "이차함수",
      "계수 부호"
    ],
    "conditionKeys": [
      "y=bx^2-ax+c"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_대구오성중_1학기_기말_중3_유사3/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q18",
    "sourceQuestionNo": 18,
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.6,
    "score": 4.6,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 절편으로 만든 사각형 ABOC의 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "사각형 넓이",
      "꼭짓점"
    ],
    "content": "이차함수 $y = -x^2 - 4x + 5$의 그래프에서 꼭짓점을 $\\text{A}$, $x$축의 음의 부분과의 교점을 $\\text{B}$, $y$축과의 교점을 $\\text{C}$라 할 때, 사각형 $\\text{ABOC}$의 넓이는? (단, 점 $\\text{O}$는 원점이다.) [4.6점]",
    "choices": [
      "$25$",
      "$26$",
      "$\\dfrac{53}{2}$",
      "$\\dfrac{55}{2}$",
      "$28$"
    ],
    "answer": "④",
    "solution": "$y = -x^2 - 4x + 5 = -(x + 2)^2 + 9$이므로 꼭짓점은 $\\text{A}(-2, 9)$이다.\n$y = 0$을 대입하면 $(x + 5)(x - 1) = 0$이므로 $x$축의 음의 부분과의 교점은 $\\text{B}(-5, 0)$이고, $y$축과의 교점은 $\\text{C}(0, 5)$이다.\n사각형 $\\text{ABOC}$를 대각선 $\\text{AO}$로 나누면 $\\triangle\\text{ABO}$와 $\\triangle\\text{AOC}$의 합이므로\n$\\triangle\\text{ABO} = \\dfrac{1}{2} \\times 5 \\times 9 = \\dfrac{45}{2}$, $\\triangle\\text{AOC} = \\dfrac{1}{2} \\times 5 \\times 2 = 5$\n따라서 사각형 $\\text{ABOC}$의 넓이는 $\\dfrac{45}{2} + 5 = \\dfrac{55}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_대구오성중_1학기_기말_중3_유사3_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "대각선 AO로 사각형을 두 삼각형으로 분할하여 넓이 계산",
    "primaryMethod": "도형 분할 넓이",
    "decisiveStep": "삼각형 ABO와 AOC 넓이 합산",
    "crossConceptKeys": [
      "이차함수",
      "사각형 넓이"
    ],
    "conditionKeys": [
      "y=-x^2-4x+5"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_대구오성중_1학기_기말_중3_유사3/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q19",
    "sourceQuestionNo": 19,
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.6,
    "score": 4.6,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선과 내접 정사각형의 꼭짓점 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "정사각형",
      "표준형"
    ],
    "content": "그림은 이차함수 $y = a(x - p)^2 + q$의 그래프와 한 변의 길이가 $4$인 정사각형 $\\text{ABCD}$를 나타낸 것이다. 변 $\\text{BC}$는 $x$축 위에 있고 $\\text{B}$는 $\\text{C}$의 왼쪽에 있으며, 두 점 $\\text{A,D}$는 제1사분면에 있다. 포물선이 원점 $\\text{O}(0, 0)$과 정사각형의 두 꼭짓점 $\\text{A}, \\text{D}$를 지나고, 점 $\\text{B}$의 좌표가 $(2, 0)$일 때, $a + p + q$의 값은? [4.6점]",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "①",
    "solution": "정사각형 $\\text{ABCD}$의 한 변의 길이가 $4$이고 $\\text{B}(2, 0)$이므로 $\\text{A}(2, 4)$, $\\text{C}(6, 0)$, $\\text{D}(6, 4)$이다.\n포물선이 같은 $y$좌표를 갖는 두 점 $\\text{A}(2, 4)$, $\\text{D}(6, 4)$를 지나므로 대칭축은 $x = \\dfrac{2 + 6}{2} = 4$, 즉 $p = 4$이다.\n원점 $(0, 0)$과 대칭점 $(8, 0)$을 지나므로 식을 $y = ax(x - 8)$로 놓고 $\\text{A}(2, 4)$를 대입하면\n$4 = a \\cdot 2 \\cdot (-6) = -12a \\implies a = -\\dfrac{1}{3}$\n따라서 $y = -\\dfrac{1}{3}(x - 4)^2 + \\dfrac{16}{3}$이므로 $q = \\dfrac{16}{3}$이다.\n그러므로 $a + p + q = -\\dfrac{1}{3} + 4 + \\dfrac{16}{3} = 5 + 4 = 9$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_대구오성중_1학기_기말_중3_유사3_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "정사각형 좌표 추론 및 대칭축·원점 조건 결합해 a+p+q 구하기",
    "primaryMethod": "대칭축 및 x절편형 식",
    "decisiveStep": "A(2,4), D(6,4)로 축 x=4 구해 (0,0) 이용",
    "crossConceptKeys": [
      "이차함수",
      "정사각형"
    ],
    "conditionKeys": [
      "원점 통과",
      "B(2,0)"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/17_대구오성중_1학기_기말_중3_유사3/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q20",
    "sourceQuestionNo": 20,
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.4,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "직사각형 꽃밭의 변 길이 증감과 넓이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "활용",
      "직사각형 넓이"
    ],
    "content": "가로의 길이가 $15\\text{ m}$, 세로의 길이가 $10\\text{ m}$인 직사각형 모양의 꽃밭이 있다. 가로의 길이를 $x\\text{ m}$ 줄이고 세로의 길이를 $x\\text{ m}$ 늘였더니 그 넓이가 처음보다 $14\\text{ m}^2$만큼 작아졌다. $x$의 값은? (단, $0 < x < 15$) [4.4점]",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "변화 후의 넓이는 $(15 - x)(10 + x)\\text{ m}^2$이고 처음 넓이는 $15 \\times 10 = 150(\\text{m}^2)$이므로\n$(15 - x)(10 + x) = 150 - 14 = 136$\n$150 + 5x - x^2 = 136 \\implies x^2 - 5x - 14 = 0 \\implies (x - 7)(x + 2) = 0$\n$0 < x < 15$이므로 $x = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "변 길이 증감 후 넓이 차이 이차방정식 풀이",
    "primaryMethod": "이차방정식 활용",
    "decisiveStep": "(15-x)(10+x)=136 풀기",
    "crossConceptKeys": [
      "이차방정식 활용",
      "직사각형 넓이"
    ],
    "conditionKeys": [
      "0<x<15"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q21",
    "sourceQuestionNo": 21,
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.4,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "모든 사분면을 지나기 위한 계수 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "사분면",
      "부등식"
    ],
    "content": "이차함수 $y = ax^2 - 6ax + 9a + 6$의 그래프가 모든 사분면을 지날 때, 상수 $a$의 값으로 옳지 않은 것은? [4.4점]",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{3}$",
      "$-\\dfrac{1}{4}$",
      "$-\\dfrac{1}{6}$"
    ],
    "answer": "①",
    "solution": "$y = a(x^2 - 6x + 9) + 6 = a(x - 3)^2 + 6$이므로 꼭짓점의 좌표는 $(3, 6)$이고 제$1$사분면 위에 있다.\n모든 사분면을 지나려면 위로 볼록해야 하므로 $a < 0$이어야 하고, 제$2$사분면을 지나야 하므로 $x = 0$일 때의 함숫값($y$절편)이 양수여야 한다.\n$9a + 6 > 0 \\implies a > -\\dfrac{2}{3}$\n따라서 $-\\dfrac{2}{3} < a < 0$이므로 이 범위에 속하지 않는 것은 $-1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "표준형 변환 후 위로 볼록 및 y절편>0 범위 구하기",
    "primaryMethod": "사분면 통과 조건",
    "decisiveStep": "a<0과 9a+6>0 교집합 구하기",
    "crossConceptKeys": [
      "이차함수",
      "사분면 조건"
    ],
    "conditionKeys": [
      "모든 사분면"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q22",
    "sourceQuestionNo": 22,
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4.8,
    "score": 4.8,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선과 직선 사이 수평 선분 길이의 최솟값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "선분의 길이",
      "최솟값"
    ],
    "content": "그림과 같이 이차함수 $y = x^2 - 4x + 6$의 그래프 위의 한 점 $\\text{P}$에서 $x$축에 평행한 직선을 그어 직선 $y = 2x - 9$와 만나는 점을 $\\text{Q}$라 하자. 선분 $\\text{PQ}$의 길이가 최소가 되는 점 $\\text{Q}$의 좌표를 $(a, b)$라 할 때, $ab$의 값은? [4.8점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "점 $\\text{P}$의 $x$좌표를 $t$라 하면 $\\text{P}(t,\\ t^2 - 4t + 6)$이다.\n선분 $\\text{PQ}$가 $x$축에 평행하므로 점 $\\text{Q}$의 $y$좌표는 $t^2 - 4t + 6$이고, 직선 $y = 2x - 9$ 위의 점이므로 점 $\\text{Q}$의 $x$좌표는 $\\dfrac{t^2 - 4t + 6 + 9}{2} = \\dfrac{t^2 - 4t + 15}{2}$이다.\n따라서 선분 $\\text{PQ}$의 길이는\n$\\overline{\\text{PQ}} = \\dfrac{t^2 - 4t + 15}{2} - t = \\dfrac{t^2 - 6t + 15}{2} = \\dfrac{1}{2}(t - 3)^2 + 3$\n$t = 3$일 때 $\\overline{\\text{PQ}}$가 최소가 되므로, 점 $\\text{Q}$의 좌표는 $y = 3^2 - 4(3) + 6 = 3$에서 $2x - 9 = 3 \\implies x = 6$, 즉 $(6, 3)$이다.\n그러므로 $a = 6$, $b = 3$이고 $ab = 18$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_대구오성중_1학기_기말_중3_유사3_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "P의 x좌표 t로 Q의 x좌표를 표현해 수평 길이의 이차식 최소화",
    "primaryMethod": "매개변수 길이 최소화",
    "decisiveStep": "Q의 x좌표 (t^2-4t+15)/2에서 t 빼기",
    "crossConceptKeys": [
      "이차함수",
      "일차함수",
      "최솟값"
    ],
    "conditionKeys": [
      "수평 선분 PQ"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/17_대구오성중_1학기_기말_중3_유사3/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q23",
    "sourceQuestionNo": 23,
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4.8,
    "score": 4.8,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "삼각형에 내접하는 직사각형의 넓이 최대와 둘레",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "닮음",
      "최댓값"
    ],
    "content": "그림과 같은 $\\triangle\\text{ABC}$에서 꼭짓점 $\\text{A}$에서 변 $\\text{BC}$에 내린 수선의 발을 $\\text{H}$라 할 때, $\\overline{\\text{AH}} = 10$, $\\overline{\\text{BC}} = 16$이다. 변 $\\text{BC}$ 위에 두 꼭짓점 $\\text{Q}, \\text{R}$가 있고 두 변 $\\text{AB}, \\text{AC}$ 위에 각각 꼭짓점 $\\text{P}, \\text{S}$가 있는 직사각형 $\\text{PQRS}$의 넓이가 최대일 때, 직사각형 $\\text{PQRS}$의 둘레의 길이는? [4.8점]",
    "choices": [
      "$26$",
      "$24$",
      "$22$",
      "$20$",
      "$18$"
    ],
    "answer": "①",
    "solution": "직사각형 $\\text{PQRS}$의 세로의 길이를 $x$ ($0 < x < 10$)라 하면 $\\triangle\\text{APS} \\sim \\triangle\\text{ABC}$이므로\n$(10 - x) : 10 = \\overline{\\text{PS}} : 16 \\implies \\overline{\\text{PS}} = \\dfrac{8}{5}(10 - x) = 16 - \\dfrac{8}{5}x$\n직사각형 $\\text{PQRS}$의 넓이를 $S$라 하면\n$S = x\\left(16 - \\dfrac{8}{5}x\\right) = -\\dfrac{8}{5}(x^2 - 10x) = -\\dfrac{8}{5}(x - 5)^2 + 40$\n따라서 $x = 5$일 때 넓이가 최대가 되고, 이때 가로는 $16 - \\dfrac{8}{5}(5) = 8$, 세로는 $5$이므로 둘레의 길이는 $2(8 + 5) = 26$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_대구오성중_1학기_기말_중3_유사3_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "삼각형 닮음으로 가로 길이를 세운 뒤 넓이 최댓값 조건으로 둘레 계산",
    "primaryMethod": "닮음비와 이차함수 최대",
    "decisiveStep": "S=-8/5(x-5)^2+40에서 x=5 도출",
    "crossConceptKeys": [
      "이차함수",
      "삼각형 닮음"
    ],
    "conditionKeys": [
      "내접 직사각형"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/17_대구오성중_1학기_기말_중3_유사3/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "17_대구오성중_1학기_기말_중3_수학_Q24",
    "sourceQuestionNo": 24,
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 4.4,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "변량의 평균, 중앙값, 최빈값의 합",
    "category": "통계",
    "tags": [
      "통계",
      "평균",
      "중앙값",
      "최빈값"
    ],
    "content": "다음 변량의 평균을 $a$, 중앙값을 $b$, 최빈값을 $c$라고 할 때, $a + b + c$의 값은? [4.4점]\n\n$$5,\\quad 9,\\quad 6,\\quad 5,\\quad 10,\\quad 5,\\quad 8,\\quad 7,\\quad 5,\\quad 10$$",
    "choices": [
      "$17$",
      "$17.5$",
      "$18$",
      "$18.5$",
      "$19.5$"
    ],
    "answer": "④",
    "solution": "주어진 $10$개의 변량을 작은 값부터 순서대로 나열하면\n$5,\\ 5,\\ 5,\\ 5,\\ 6,\\ 7,\\ 8,\\ 9,\\ 10,\\ 10$\n평균은 $a = \\dfrac{5 + 5 + 5 + 5 + 6 + 7 + 8 + 9 + 10 + 10}{10} = \\dfrac{70}{10} = 7$이다.\n자료가 $10$개이므로 중앙값은 $5$번째와 $6$번째 값의 평균인 $b = \\dfrac{6 + 7}{2} = 6.5$이다.\n가장 많이 나타나는 값은 $5$($4$회)이므로 최빈값은 $c = 5$이다.\n따라서 $a + b + c = 7 + 6.5 + 5 = 18.5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "10개 변량의 세 가지 대푯값(평균, 중앙값, 최빈값) 계산",
    "primaryMethod": "대푯값 계산",
    "decisiveStep": "정렬 후 평균 7, 중앙값 6.5, 최빈값 5 합산",
    "crossConceptKeys": [
      "통계",
      "대푯값"
    ],
    "conditionKeys": [
      "10개 변량"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
    "templateKey": null
  }
];
