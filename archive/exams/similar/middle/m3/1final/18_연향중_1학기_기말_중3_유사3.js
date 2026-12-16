window.examTitle = "18_연향중_1학기_기말_중3_유사3";
window.examDisplayTitle = "2018 연향중 1학기 기말고사 중3 수학 유사3";
window.examMeta = {
  "stem": "18_연향중_1학기_기말_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1final/18_연향중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 23,
  "totalScore": 100,
  "ans_seq": [
    3,
    4,
    5,
    2,
    4,
    5,
    1,
    1,
    2,
    1,
    4,
    5,
    4,
    3,
    5,
    2,
    1,
    2,
    3,
    3
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q01",
    "sourceQuestionNo": 1,
    "displayNo": 1,
    "sourceOrdinal": 1,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식이 되기 위한 이차항 계수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "성립 조건",
      "이항"
    ],
    "content": "$3(2x^2 - x) + 5 = ax^2 + 7x$가 $x$에 대한 이차방정식이 되도록 하는 상수 $a$의 값의 조건으로 옳은 것은? [3점]",
    "choices": [
      "$a = 6$",
      "$a \\neq -6$",
      "$a \\neq 6$",
      "$a \\neq 2$",
      "$a \\neq 0$"
    ],
    "answer": "③",
    "solution": "주어진 식을 전개하여 모두 좌변으로 이항하면\n$6x^2 - 3x + 5 - ax^2 - 7x = 0$\n$(6 - a)x^2 - 10x + 5 = 0$\n$x$에 대한 이차방정식이 되려면 $x^2$의 계수가 $0$이 아니어야 하므로\n$6 - a \\neq 0 \\implies a \\neq 6$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.96,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "전개 및 이항 후 이차항 계수가 0이 아님을 판별하는 기본 문항",
    "primaryMethod": "좌변 이항 후 x^2 계수 ≠ 0 적용",
    "decisiveStep": "6-a ≠ 0 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "a 조건"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-029",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q02",
    "sourceQuestionNo": 2,
    "displayNo": 2,
    "sourceOrdinal": 2,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "〈보기〉 조합형 중근을 갖는 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근",
      "완전제곱식"
    ],
    "content": "다음 〈보기〉의 이차방정식 중 중근을 갖는 것만을 있는 대로 고른 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $9x^2 - 6x + 1 = 0$<br>\nㄴ. $x(x - 8) = -16$<br>\nㄷ. $(x + 2)^2 = 9$<br>\nㄹ. $x^2 + 4x = 4$\n</div>",
    "choices": [
      "ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. $(3x - 1)^2 = 0$이므로 $x = \\dfrac{1}{3}$을 중근으로 갖는다.\nㄴ. $x^2 - 8x + 16 = (x - 4)^2 = 0$이므로 $x = 4$를 중근으로 갖는다.\nㄷ. $x + 2 = \\pm 3$이므로 $x = 1$ 또는 $x = -5$ (서로 다른 두 근).\nㄹ. $x^2 + 4x - 4 = 0$은 $(x + 2)^2 = 8$이므로 서로 다른 두 근을 갖는다.\n따라서 중근을 갖는 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "식을 정리한 뒤 완전제곱식 여부를 판별해 중근을 갖는 방정식을 고르는 문항",
    "primaryMethod": "우변 0 정리 후 완전제곱식 판별",
    "decisiveStep": "ㄱ (3x-1)^2=0, ㄴ (x-4)^2=0 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "보기 조합"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q03",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "대괄호 안의 수가 이차방정식의 해인지 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "해의 판별",
      "대입"
    ],
    "content": "다음 이차방정식 중에서 $[\\quad]$ 안의 수가 해인 것은? [3점]",
    "choices": [
      "$2x^2 + 3x - 2 = 0 \\quad [2]$",
      "$x^2 - 9 = 0 \\quad [\\sqrt{3}]$",
      "$4x^2 - 1 = 0 \\quad \\left[\\dfrac{1}{4}\\right]$",
      "$x^2 - 6x + 8 = 0 \\quad [-2]$",
      "$3x^2 - 5x - 2 = 0 \\quad \\left[-\\dfrac{1}{3}\\right]$"
    ],
    "answer": "⑤",
    "solution": "$3x^2 - 5x - 2 = 0$에 $x = -\\dfrac{1}{3}$을 대입하면\n$3\\left(-\\dfrac{1}{3}\\right)^2 - 5\\left(-\\dfrac{1}{3}\\right) - 2 = \\dfrac{1}{3} + \\dfrac{5}{3} - 2 = 0$이므로 해가 된다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "주어진 수를 대입하여 등식이 성립하는 방정식을 찾는 기본 문항",
    "primaryMethod": "대괄호 안의 수 직접 대입",
    "decisiveStep": "1/3 + 5/3 - 2 = 0 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "대입 검증"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q04",
    "sourceQuestionNo": 4,
    "displayNo": 4,
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "치환과 부등호 조건을 이용한 식의 값 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "치환",
      "부등호 조건"
    ],
    "content": "$3x > y$이고 $(3x - y)(3x - y - 6) = 7$일 때, $3x - y$의 값은? [4점]",
    "choices": [
      "$8$",
      "$7$",
      "$6$",
      "$1$",
      "$-1$"
    ],
    "answer": "②",
    "solution": "$3x - y = A$라고 하면 $3x > y$이므로 $A > 0$이다.\n주어진 식은 $A(A - 6) = 7$이므로\n$A^2 - 6A - 7 = 0$\n$(A - 7)(A + 1) = 0$\n$A > 0$이므로 $A = 7$, 즉 $3x - y = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "공통 부분을 치환해 이차방정식을 풀고 부등호 조건으로 부호를 결정하는 문항",
    "primaryMethod": "3x-y=A 치환 후 이차방정식 풀이",
    "decisiveStep": "A>0 조건으로 A=7 선택",
    "crossConceptKeys": [],
    "conditionKeys": [
      "부등호 조건"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q05",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "공통근과 중근 조건을 이용한 세 미정계수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "공통근",
      "중근",
      "미정계수"
    ],
    "content": "두 이차방정식 $x^2 + ax - 12 = 0$과 $\\dfrac{1}{2}x^2 + bx - c = 0$의 공통인 근이 $x = -4$이고, 이차방정식 $\\dfrac{1}{2}x^2 + bx - c = 0$은 중근을 갖는다. 세 상수 $a, b, c$에 대하여 $a + b - c$의 값은? [5점]",
    "choices": [
      "$-3$",
      "$5$",
      "$9$",
      "$13$",
      "$17$"
    ],
    "answer": "④",
    "solution": "$x^2 + ax - 12 = 0$의 한 근이 $x = -4$이므로 대입하면\n$(-4)^2 - 4a - 12 = 0 \\implies 4 - 4a = 0 \\implies a = 1$\n또한 $\\dfrac{1}{2}x^2 + bx - c = 0$이 $x = -4$를 중근으로 가지므로\n$\\dfrac{1}{2}(x + 4)^2 = 0$\n$\\dfrac{1}{2}(x^2 + 8x + 16) = 0$\n$\\dfrac{1}{2}x^2 + 4x + 8 = 0$\n따라서 $b = 4, \\; -c = 8$에서 $c = -8$이다.\n그러므로 $a + b - c = 1 + 4 - (-8) = 13$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "공통근 대입과 중근 식 작성을 결합해 세 계수 a, b, c를 구하는 문항",
    "primaryMethod": "근 대입 및 1/2(x+4)^2=0 전개 비교",
    "decisiveStep": "-c=8에서 c=-8 부호 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "공통근",
      "중근"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q06",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차함수의 대칭성과 함숫값 0 조건을 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차함수",
      "축의 대칭성"
    ],
    "content": "이차함수 $f(x) = ax^2 + bx + c$에 대하여 $f(-2) = f(6)$이고 $f(5) = 0$일 때, 이차방정식 $ax^2 + bx + c = 0$의 해는? (단, $a, b, c$는 상수, $a \\neq 0$) [5점]",
    "choices": [
      "$x = -3$ 또는 $x = 5$",
      "$x = -2$ 또는 $x = 6$",
      "$x = 2$ 또는 $x = 5$",
      "$x = 1$ 또는 $x = 5$",
      "$x = -1$ 또는 $x = 5$"
    ],
    "answer": "⑤",
    "solution": "$f(-2) = f(6)$이므로 이차함수 $y = f(x)$의 그래프의 축의 방정식은\n$x = \\dfrac{-2 + 6}{2} = 2$이다.\n이차함수의 그래프는 축 $x = 2$에 대하여 대칭이고 $f(5) = 0$이므로,\n$5$와 축 $x = 2$에 대하여 대칭인 $x$의 값 $2 - (5 - 2) = -1$에서도 $f(-1) = 0$이다.\n따라서 이차방정식 $ax^2 + bx + c = 0$의 해는 $x = -1$ 또는 $x = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "f(-2)=f(6) 조건에서 대칭축 x=2를 찾고 대칭성을 이용해 다른 근을 구하는 문항",
    "primaryMethod": "축 x=(-2+6)/2=2 도출 후 대칭점 찾기",
    "decisiveStep": "x=5와 대칭인 x=-1 계산",
    "crossConceptKeys": [
      "M3-04-QUADRATIC_FUNCTION_GRAPH"
    ],
    "conditionKeys": [
      "대칭성"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-031",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q07",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식에서 근호 안 수로 상수항 역산",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식",
      "미정계수"
    ],
    "content": "이차방정식 $2x^2 - 6x + a = 0$의 근이 $x = \\dfrac{b \\pm \\sqrt{17}}{2}$일 때, $a + 2b$의 값은? (단, $a, b$는 유리수) [4점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$2x^2 - 6x + a = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-(-6) \\pm \\sqrt{(-6)^2 - 4 \\cdot 2 \\cdot a}}{2 \\cdot 2} = \\dfrac{6 \\pm \\sqrt{36 - 8a}}{4} = \\dfrac{3 \\pm \\sqrt{9 - 2a}}{2}$\n주어진 근 $x = \\dfrac{b \\pm \\sqrt{17}}{2}$와 비교하면\n$b = 3$, $9 - 2a = 17 \\implies -2a = 8 \\implies a = -4$\n따라서 $a + 2b = -4 + 2 \\cdot 3 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "짝수 계수 약분 형태의 근의 공식을 비교하여 두 상수 a, b를 역산하는 문항",
    "primaryMethod": "근의 공식 약분 후 계수 비교",
    "decisiveStep": "b=3, 9-2a=17에서 a=-4 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "약분 비교"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q08",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주사위 눈으로 결정되는 이차방정식이 서로 다른 두 근을 가질 확률",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 개수",
      "확률"
    ],
    "content": "두 개의 주사위를 동시에 던질 때, 나온 눈의 수를 각각 $a, b$라고 하자. 이때 이차방정식 $x^2 - 2ax + 2b = 0$이 서로 다른 두 근을 가질 확률은? [4점]",
    "choices": [
      "$\\dfrac{23}{36}$",
      "$\\dfrac{7}{12}$",
      "$\\dfrac{19}{36}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{4}{9}$"
    ],
    "answer": "①",
    "solution": "$x^2 - 2ax + 2b = 0$을 근의 공식으로 풀면 $x = a \\pm \\sqrt{a^2 - 2b}$이다.\n이차방정식이 서로 다른 두 근을 가지려면 근호 안의 식이 양수여야 하므로 $a^2 - 2b > 0$, 즉 $2b < a^2$이어야 한다.\n$a$의 값에 따라 조건을 만족하는 $b$ ($1 \\le b \\le 6$)를 구하면 다음과 같다.\n$a = 1$일 때 $2b < 1 \\implies$ 없음 ($0$가지)\n$a = 2$일 때 $2b < 4 \\implies b = 1$ ($1$가지)\n$a = 3$일 때 $2b < 9 \\implies b = 1, 2, 3, 4$ ($4$가지)\n$a = 4, 5, 6$일 때 $2b < 16, 25, 36 \\implies b = 1, 2, 3, 4, 5, 6$ (각 $6$가지씩 $18$가지)\n따라서 경우의 수는 $0 + 1 + 4 + 18 = 23$가지이고, 구하는 확률은 $\\dfrac{23}{36}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "근호 안의 식이 양수인 순서쌍 (a, b)의 개수를 세어 확률을 구하는 문항",
    "primaryMethod": "a^2 - 2b > 0 조건에서 a=1~6 경우의 수 세기",
    "decisiveStep": "a=1~6별 가능한 b 개수 합산 (23가지)",
    "crossConceptKeys": [
      "M2-PROBABILITY"
    ],
    "conditionKeys": [
      "주사위 2개"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q09",
    "sourceQuestionNo": 9,
    "displayNo": 9,
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "일정한 폭의 도로를 낸 땅의 남은 넓이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도로의 폭",
      "넓이"
    ],
    "content": "그림과 같이 가로, 세로의 길이가 각각 $35\\text{ m}, \\; 25\\text{ m}$인 직사각형 모양의 땅에 수평 도로와 비스듬한 도로를 만들었다. 수평 도로의 세로 방향 길이와 비스듬한 도로의 가로 방향 길이는 각각 어디서나 $x\\text{ m}$이다. 도로를 제외한 땅의 넓이가 $600\\text{ m}^2$일 때, $x$의 값은 몇 $\\text{m}$인가? [4점]",
    "choices": [
      "$4\\text{ m}$",
      "$5\\text{ m}$",
      "$6\\text{ m}$",
      "$7\\text{ m}$",
      "$8\\text{ m}$"
    ],
    "answer": "②",
    "solution": "도로를 제외한 네 부분의 땅을 한쪽으로 모아 붙이면 가로의 길이가 $(35 - x)\\text{ m}$, 세로의 길이가 $(25 - x)\\text{ m}$인 직사각형이 된다.\n$(35 - x)(25 - x) = 600$\n$875 - 60x + x^2 = 600$\n$x^2 - 60x + 275 = 0$\n$(x - 5)(x - 55) = 0$\n$0 < x < 25$이므로 $x = 5$이다. 따라서 구하는 길이는 $5\\text{ m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "18_연향중_1학기_기말_중3_유사3_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "평행사변형 도로가 포함된 직사각형의 남은 넓이를 평행이동으로 정리해 푸는 문항",
    "primaryMethod": "도로를 한쪽으로 모은 직사각형 넓이 식",
    "decisiveStep": "(35-x)(25-x)=600 풀이",
    "crossConceptKeys": [],
    "conditionKeys": [
      "0 < x < 25"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "image": "assets/images/18_연향중_1학기_기말_중3_유사3/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "위로 던져 올린 물체가 처음으로 특정 높이를 지나는 시각",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "높이",
      "처음 시각"
    ],
    "content": "지상에서 초속 $60\\text{ m}$로 똑바로 위로 던져 올린 물체의 $x$초 후의 높이는 $(60x - 5x^2)\\text{ m}$라고 한다. 이 물체가 처음으로 지면으로부터의 높이가 $135\\text{ m}$인 지점을 지나는 것은 던져 올린 지 몇 초 후인가? [4점]",
    "choices": [
      "$3$초 후",
      "$4$초 후",
      "$6$초 후",
      "$9$초 후",
      "$12$초 후"
    ],
    "answer": "①",
    "solution": "$60x - 5x^2 = 135$에서\n$5x^2 - 60x + 135 = 0$\n$x^2 - 12x + 27 = 0$\n$(x - 3)(x - 9) = 0$\n$x = 3$ 또는 $x = 9$\n따라서 처음으로 높이 $135\\text{ m}$인 지점을 지나는 것은 $3$초 후이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "높이 식에 목표 높이를 대입해 구한 두 시각 중 작은 시각을 고르는 문항",
    "primaryMethod": "이차방정식 풀이 후 작은 근 선택",
    "decisiveStep": "(x-3)(x-9)=0에서 x=3 선택",
    "crossConceptKeys": [],
    "conditionKeys": [
      "처음 지나는 시각"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-041",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "〈보기〉에서 y가 x에 관한 이차함수인 것 모두 고르기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "뜻",
      "관계식"
    ],
    "content": "다음 〈보기〉 중 $y$가 $x$에 관한 이차함수인 것만을 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 한 모서리의 길이가 $x\\text{ cm}$인 정육면체의 겉넓이 $y\\text{ cm}^2$<br>\nㄴ. 둘레의 길이가 $20\\text{ cm}$이고 가로의 길이가 $x\\text{ cm}$인 직사각형의 세로의 길이 $y\\text{ cm}$<br>\nㄷ. 밑면의 반지름의 길이가 $x\\text{ cm}$이고 높이가 $5\\text{ cm}$인 원뿔의 부피 $y\\text{ cm}^3$<br>\nㄹ. 시속 $80\\text{ km}$로 $x\\text{ km}$를 달리는 데 걸린 시간 $y$시간\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "각 문장을 $x$와 $y$의 관계식으로 나타내면 다음과 같다.\nㄱ. $y = 6x^2$ (이차함수)\nㄴ. $y = 10 - x$ (일차함수)\nㄷ. $y = \\dfrac{1}{3} \\cdot \\pi x^2 \\cdot 5 = \\dfrac{5}{3}\\pi x^2$ (이차함수)\nㄹ. $y = \\dfrac{x}{80}$ (일차함수)\n따라서 이차함수인 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "실생활 및 도형 관계식을 세워 이차함수 여부를 판별하는 기본 문항",
    "primaryMethod": "문장별 관계식 세우기",
    "decisiveStep": "ㄱ(6x^2), ㄷ(5/3 πx^2) 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "보기 조합"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭인 두 쌍의 포물선 계수 관계 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "x축 대칭",
      "그래프의 폭"
    ],
    "content": "그림은 원점을 꼭짓점으로 하고 아래로 볼록한 두 이차함수 $f(x)=ax^2$, $g(x)=bx^2$의 그래프이다. $y=ax^2$의 그래프는 $y=bx^2$의 그래프보다 폭이 좁다. 이 두 그래프를 각각 $x$축에 대하여 대칭이동한 그래프의 식을 차례로 $y=dx^2$, $y=cx^2$이라 하자. 다음 〈보기〉 중 옳은 것만을 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $a + b + c + d = 0$<br>\nㄴ. $|a| > |c|$<br>\nㄷ. $abcd > 0$<br>\nㄹ. $a, b, c, d$ 중 가장 작은 값은 $c$이다.\n</div>",
    "choices": [
      "ㄱ, ㄴ, ㄷ, ㄹ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "그림과 대칭 조건에서 $a > 0, \\; b > 0, \\; c < 0, \\; d < 0$이고,\n$x$축 대칭이므로 $d = -a$, $c = -b$이다.\n또 $y = ax^2$의 폭이 $y = bx^2$보다 좁으므로 $a > b > 0$이고 $0 > c > d$이다.\nㄱ. $a + b + c + d = (a + d) + (b + c) = 0 + 0 = 0$이다. (참)\nㄴ. $|a| = a$, $|c| = b$이고 $a > b$이므로 $|a| > |c|$이다. (참)\nㄷ. $a, b$는 양수, $c, d$는 음수이므로 네 수의 곱 $abcd > 0$이다. (참)\nㄹ. $0 > c > d$이므로 가장 작은 값은 $d$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "18_연향중_1학기_기말_중3_유사3_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "x축 대칭과 폭 비교 조건을 결합해 네 계수의 대소·합·곱을 판별하는 문항",
    "primaryMethod": "d=-a, c=-b 및 a>b>0>c>d 관계 도출",
    "decisiveStep": "음수의 대소 비교(0>c>d)로 가장 작은 값 d 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "두 쌍 대칭"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/18_연향중_1학기_기말_중3_유사3/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "모든 사분면을 지나는 이차함수 찾기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "사분면",
      "그래프 개형"
    ],
    "content": "다음 중 그래프가 제$1, 2, 3, 4$사분면을 모두 지나는 이차함수는? [4점]",
    "choices": [
      "$y = \\dfrac{1}{2}x^2 + 4$",
      "$y = -3(x - 2)^2 - 1$",
      "$y = 2(x + 3)^2 + 1$",
      "$y = 2(x - 1)^2 - 6$",
      "$y = -(x - 1)^2$"
    ],
    "answer": "④",
    "solution": "$y = 2(x - 1)^2 - 6$의 그래프는 아래로 볼록하고 꼭짓점 $(1, -6)$이 제$4$사분면 위에 있다.\n$y$절편은 $x = 0$일 때 $y = 2(-1)^2 - 6 = -4 < 0$이므로 $y$축과 $x$축 아래에서 만나며, $x$가 음수 방향으로 충분히 작아지면 $y > 0$이 되므로 제$1, 2, 3, 4$사분면을 모두 지난다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "꼭짓점의 사분면과 y절편의 부호를 확인해 모든 사분면을 지나는 그래프를 고르는 문항",
    "primaryMethod": "볼록성, 꼭짓점, y절편 부호 확인",
    "decisiveStep": "꼭짓점 (1,-6)과 y절편 -4<0 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "모든 사분면"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점 좌표로 평행이동한 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "표준형"
    ],
    "content": "다음 중 이차함수 $y = \\dfrac{3}{4}x^2$의 그래프를 꼭짓점의 좌표가 $(-3, 2)$가 되도록 평행이동한 식은? [3점]",
    "choices": [
      "$y = \\dfrac{4}{3}(x + 3)^2 + 2$",
      "$y = \\dfrac{3}{4}(x + 3)^2 - 2$",
      "$y = \\dfrac{3}{4}(x + 3)^2 + 2$",
      "$y = -\\dfrac{3}{4}(x + 3)^2 + 2$",
      "$y = \\dfrac{3}{4}(x - 3)^2 + 2$"
    ],
    "answer": "③",
    "solution": "$y = \\dfrac{3}{4}x^2$의 그래프를 평행이동하여 꼭짓점이 $(-3, 2)$가 되게 하면\n$x^2$의 계수 $\\dfrac{3}{4}$은 변하지 않으므로 구하는 식은 $y = \\dfrac{3}{4}(x + 3)^2 + 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.96,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "평행이동 후에도 이차항 계수가 보존됨과 꼭짓점 부호를 확인하는 기본 문항",
    "primaryMethod": "표준형 y=a(x-p)^2+q에 대입",
    "decisiveStep": "p=-3, q=2 대입",
    "crossConceptKeys": [],
    "conditionKeys": [
      "꼭짓점 주어짐"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 15,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "직선과 포물선 위 같은 x좌표 두 점 사이 거리의 최솟값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "일차함수",
      "최솟값",
      "선분 길이"
    ],
    "content": "그림과 같이 이차함수 $y = -x^2 - 5$의 그래프 위의 한 점 $\\mathrm{P}$에서 $y$축과 평행한 직선을 그어 직선 $y = 4x + 8$과 만나는 점을 $\\mathrm{Q}$라고 하자. 이때 $\\overline{\\mathrm{PQ}}$의 길이의 최솟값은? [5점]",
    "choices": [
      "$17$",
      "$15$",
      "$13$",
      "$11$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{P}$의 $x$좌표를 $t$라고 하면 $\\mathrm{P}(t, -t^2 - 5)$, $\\mathrm{Q}(t, 4t + 8)$이다.\n모든 실수 $t$에 대하여 직선 $y = 4t + 8$이 포물선 $y = -t^2 - 5$보다 항상 위쪽에 있으므로\n$\\overline{\\mathrm{PQ}} = (4t + 8) - (-t^2 - 5) = t^2 + 4t + 13$\n$= (t + 2)^2 + 9$\n따라서 $t = -2$일 때 $\\overline{\\mathrm{PQ}}$의 길이의 최솟값은 $9$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "18_연향중_1학기_기말_중3_유사3_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "두 그래프 위 같은 x좌표 점 사이의 세로 길이를 이차함수로 표현해 최솟값을 구하는 상 난도 문항",
    "primaryMethod": "y좌표 차 (4t+8)-(-t^2-5) 식 세우기 후 표준형 최솟값",
    "decisiveStep": "(t+2)^2+9 변형",
    "crossConceptKeys": [],
    "conditionKeys": [
      "수직 선분 길이"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/18_연향중_1학기_기말_중3_유사3/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프에서 얻은 계수 부호로 새 이차함수 개형 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "계수의 부호",
      "그래프 개형"
    ],
    "content": "그림은 이차함수 $y = ax^2 - bx - c$의 그래프이다. 이때 이차함수 $y = bx^2 + cx + a$의 그래프에 대한 설명으로 옳은 것은? [4점]",
    "choices": [
      "원점을 지나고 아래로 볼록하다.",
      "아래로 볼록하고 꼭짓점이 $(0, a)$이며 제$1, 2$사분면을 지난다.",
      "위로 볼록하고 꼭짓점이 $(0, a)$이며 제$3, 4$사분면을 지난다.",
      "모든 사분면을 지난다.",
      "꼭짓점이 제$4$사분면 위에 있다."
    ],
    "answer": "②",
    "solution": "주어진 그래프가 원점을 지나므로 상수항 $-c = 0$, 즉 $c = 0$이다.\n아래로 볼록하므로 $a > 0$이고,\n꼭짓점이 제$4$사분면 위에 있어 축의 방정식 $x = \\dfrac{b}{2a} > 0$이므로 $b > 0$이다.\n따라서 이차함수 $y = bx^2 + cx + a$는 $c = 0$이므로 $y = bx^2 + a$이다.\n$b > 0$이므로 아래로 볼록하고, 꼭짓점이 $(0, a)$인데 $a > 0$이므로 꼭짓점은 $y$축의 양의 부분 위에 있으며 그래프는 제$1, 2$사분면을 지난다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "18_연향중_1학기_기말_중3_유사3_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "주어진 그래프에서 a, b, c의 부호 및 c=0을 판독해 계수가 재배치된 포물선의 개형을 추론하는 문항",
    "primaryMethod": "원점 통과(c=0), 볼록성(a>0), 축 위치(b>0) 판독",
    "decisiveStep": "y=bx^2+a에서 b>0, a>0 해석",
    "crossConceptKeys": [],
    "conditionKeys": [
      "그래프 판독"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/18_연향중_1학기_기말_중3_유사3/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 증가·감소 구간 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "증가 구간",
      "축의 방정식"
    ],
    "content": "이차함수 $y = 3x^2 - 12x + 7$의 그래프에서 $x$의 값이 증가할 때 $y$의 값도 증가하는 $x$의 값의 범위는? [4점]",
    "choices": [
      "$x > 2$",
      "$x > -5$",
      "$x < -2$",
      "$x < 2$",
      "$x > -2$"
    ],
    "answer": "①",
    "solution": "$y = 3x^2 - 12x + 7 = 3(x^2 - 4x + 4 - 4) + 7 = 3(x - 2)^2 - 5$\n그래프는 아래로 볼록하고 축의 방정식은 $x = 2$이다.\n아래로 볼록한 포물선에서 $x$의 값이 증가할 때 $y$의 값도 증가하는 범위는 축의 오른쪽 부분인 $x > 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "일반형을 표준형으로 고쳐 축을 찾고 증가 구간을 판별하는 문항",
    "primaryMethod": "표준형 변형 후 증가 구간 판독",
    "decisiveStep": "3(x-2)^2-5에서 x>2 선택",
    "crossConceptKeys": [],
    "conditionKeys": [
      "증가 구간"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "완전제곱식 형태 이차함수의 성질 〈보기〉 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "완전제곱식",
      "그래프의 성질"
    ],
    "content": "이차함수 $y = -2x^2 + 8x - 8$의 그래프에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 제$3, 4$사분면을 지난다.<br>\nㄴ. 꼭짓점의 좌표는 $(2, 0)$이다.<br>\nㄷ. 축의 방정식은 $x = -2$이다.<br>\nㄹ. $x = 2$일 때 최솟값 $0$을 갖는다.\n</div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄷ"
    ],
    "answer": "②",
    "solution": "$y = -2x^2 + 8x - 8 = -2(x^2 - 4x + 4) = -2(x - 2)^2$\nㄱ. 위로 볼록하고 꼭짓점이 $(2, 0)$, $y$절편이 $(0, -8)$이므로 제$3, 4$사분면을 지난다. (참)\nㄴ. 꼭짓점의 좌표는 $(2, 0)$이다. (참)\nㄷ. 축의 방정식은 $x = 2$이다. (거짓)\nㄹ. 위로 볼록하므로 $x = 2$일 때 최댓값 $0$을 갖는다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "x축에 접하는 포물선의 사분면, 꼭짓점, 축, 최대·최소 성질을 종합 판별하는 문항",
    "primaryMethod": "-2(x-2)^2 변형 후 보기 검증",
    "decisiveStep": "최댓값과 최솟값 구분 및 축 x=2 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "보기 조합"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최솟값과 y절편 조건으로 이차함수 일반형 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값",
      "y절편",
      "일반형"
    ],
    "content": "$x = 3$일 때 최솟값 $-4$를 갖고, $y$축과 만나는 점의 $y$좌표가 $5$인 포물선을 그래프로 하는 이차함수의 식은? [4점]",
    "choices": [
      "$y = x^2 + 6x + 5$",
      "$y = -x^2 + 6x + 5$",
      "$y = x^2 - 6x + 5$",
      "$y = 2x^2 - 12x + 5$",
      "$y = x^2 - 6x - 4$"
    ],
    "answer": "③",
    "solution": "$x = 3$일 때 최솟값 $-4$를 가지므로 꼭짓점의 좌표는 $(3, -4)$이다.\n따라서 식을 $y = a(x - 3)^2 - 4$ ($a > 0$)로 놓을 수 있다.\n$y$축과 만나는 점이 $(0, 5)$이므로 대입하면\n$5 = a(0 - 3)^2 - 4 \\implies 9a = 9 \\implies a = 1$\n따라서 $y = (x - 3)^2 - 4 = x^2 - 6x + 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "최솟값과 y절편 조건으로 표준형을 세워 일반형으로 전개하는 문항",
    "primaryMethod": "표준형 설정 → (0,5) 대입 → 전개",
    "decisiveStep": "9a-4=5에서 a=1 도출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "최솟값",
      "y절편"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선 위의 점으로 이루어진 정사각형 꼭짓점 좌표",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "정사각형",
      "좌표 추론"
    ],
    "content": "그림에서 제1사분면 안의 사각형 $\\mathrm{ABCD}$는 각 변이 $x$축, $y$축에 각각 평행한 정사각형이다. 두 점 $\\mathrm{A, C}$는 포물선 $y = x^2$ 위의 점이고 점 $\\mathrm{D}$는 포물선 $y=g(x)=9x^2$ 위의 점일 때, 점 $\\mathrm{B}$의 좌표는? (단, 점 $\\mathrm{A}$는 점 $\\mathrm{B}$의 왼쪽에 있고, 점 $\\mathrm{D}$는 점 $\\mathrm{A}$의 위쪽에 있다.) [5점]",
    "choices": [
      "$\\left(\\dfrac{1}{4}, \\; \\dfrac{1}{16}\\right)$",
      "$\\left(\\dfrac{1}{2}, \\; \\dfrac{1}{16}\\right)$",
      "$\\left(\\dfrac{3}{4}, \\; \\dfrac{1}{16}\\right)$",
      "$\\left(\\dfrac{3}{4}, \\; \\dfrac{9}{16}\\right)$",
      "$\\left(\\dfrac{3}{4}, \\; \\dfrac{1}{4}\\right)$"
    ],
    "answer": "③",
    "solution": "점 $\\mathrm{A}$의 $x$좌표를 $t$ ($t > 0$)라고 하면 $\\mathrm{A}(t, t^2)$이다.\n점 $\\mathrm{D}$는 점 $\\mathrm{A}$와 $x$좌표가 같고 $y = 9x^2$ 위의 점이므로 $\\mathrm{D}(t, 9t^2)$이다.\n점 $\\mathrm{C}$는 점 $\\mathrm{D}$와 $y$좌표가 같고 $y = x^2$ 위의 제$1$사분면의 점이므로 $x^2 = 9t^2$에서 $\\mathrm{C}(3t, 9t^2)$이다.\n사각형 $\\mathrm{ABCD}$가 정사각형이므로 가로와 세로의 길이가 같다.\n$3t - t = 9t^2 - t^2 \\implies 2t = 8t^2$\n$t > 0$이므로 양변을 $2t$로 나누면 $4t = 1$, 즉 $t = \\dfrac{1}{4}$이다.\n점 $\\mathrm{B}$는 점 $\\mathrm{C}$와 $x$좌표가 같고 점 $\\mathrm{A}$와 $y$좌표가 같으므로\n$\\mathrm{B}(3t, t^2) = \\left(\\dfrac{3}{4}, \\; \\dfrac{1}{16}\\right)$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "18_연향중_1학기_기말_중3_유사3_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "두 포물선 위 꼭짓점 좌표를 매개변수 t로 표현해 정사각형 변 길이 등식을 푸는 상 난도 문항",
    "primaryMethod": "A(t, t^2) 설정 → D, C 좌표 표현 → 가로=세로 방정식",
    "decisiveStep": "2t = 8t^2에서 t=1/4 구한 뒤 B(3t, t^2) 대입",
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "제1사분면"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/18_연향중_1학기_기말_중3_유사3/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q21",
    "sourceQuestionNo": 21,
    "displayNo": 21,
    "sourceOrdinal": 21,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "DESC",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "직사각형 변 길이 변경 후 넓이 2배 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "직사각형 넓이",
      "서술형"
    ],
    "content": "[서술형 1] 가로의 길이가 세로의 길이보다 $4\\text{ m}$ 긴 직사각형 모양의 땅을 가로의 길이는 $4\\text{ m}$ 줄이고, 세로의 길이는 $15\\text{ m}$ 늘였더니 넓이가 처음의 $2$배가 되었다. 이때 처음 땅의 가로의 길이를 구하여라. [6점]",
    "choices": [],
    "answer": "$11\\text{ m}$",
    "solution": "처음 땅의 가로의 길이를 $x\\text{ m}$ ($x > 4$)라고 하면 세로의 길이는 $(x - 4)\\text{ m}$이다.\n가로의 길이를 $4\\text{ m}$ 줄이면 $(x - 4)\\text{ m}$, 세로의 길이를 $15\\text{ m}$ 늘이면 $(x - 4 + 15) = (x + 11)\\text{ m}$이다.\n바뀐 넓이가 처음 넓이의 $2$배이므로\n$(x - 4)(x + 11) = 2x(x - 4)$\n$x^2 + 7x - 44 = 2x^2 - 8x$\n$x^2 - 15x + 44 = 0$\n$(x - 4)(x - 11) = 0$\n$x > 4$이므로 $x = 11$이다. 따라서 처음 땅의 가로의 길이는 $11\\text{ m}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "변형된 직사각형 넓이가 처음 넓이의 2배인 이차방정식을 세워 푸는 서술형 문항",
    "primaryMethod": "가로 x, 세로 x-4 설정 후 넓이 방정식 풀이",
    "decisiveStep": "(x-4)(x+11)=2x(x-4)에서 x>4인 해 선택",
    "crossConceptKeys": [],
    "conditionKeys": [
      "서술형",
      "x > 4"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "DESC",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 포물선이 x축과 만나지 않을 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "x축과의 교점",
      "서술형"
    ],
    "content": "[서술형 2] 이차함수 $y = -x^2 + 6x + k$의 그래프를 $y$축의 방향으로 $-4$만큼 평행이동하였더니 $x$축과 만나지 않았다. 이때 수 $k$의 값의 범위를 구하시오. [7점]",
    "choices": [],
    "answer": "$k < -5$",
    "solution": "$y = -x^2 + 6x + k$의 그래프를 $y$축의 방향으로 $-4$만큼 평행이동한 식은\n$y = -x^2 + 6x + k - 4$\n표준형으로 고치면\n$y = -(x^2 - 6x + 9 - 9) + k - 4 = -(x - 3)^2 + k + 5$\n이 그래프는 위로 볼록하므로 $x$축과 만나지 않으려면 꼭짓점의 $y$좌표가 $0$보다 작아야 한다.\n따라서 $k + 5 < 0$이므로 $k < -5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "평행이동 후 표준형으로 변환하여 위로 볼록한 포물선이 x축과 만나지 않을 조건을 구하는 서술형 문항",
    "primaryMethod": "평행이동 → 표준형 → 꼭짓점 y좌표 < 0",
    "decisiveStep": "k+5 < 0 부등식 풀이",
    "crossConceptKeys": [],
    "conditionKeys": [
      "서술형",
      "x축 미교차"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "18_연향중_1학기_기말_중3_수학_q23",
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "DESC",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "매개변수가 있는 이차함수의 최솟값의 최댓값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값의 최댓값",
      "매개변수",
      "서술형"
    ],
    "content": "[서술형 3] 이차함수 $y = x^2 - ax - 3a$의 최솟값이 $m$일 때, $m$의 최댓값과 그때의 $a$의 값을 구하여라. [7점]",
    "choices": [],
    "answer": "$m$의 최댓값은 $9$, 그때의 $a = -6$",
    "solution": "$y = x^2 - ax - 3a$를 $x$에 대하여 표준형으로 고치면\n$y = \\left(x^2 - ax + \\dfrac{a^2}{4} - \\dfrac{a^2}{4}\\right) - 3a = \\left(x - \\dfrac{a}{2}\\right)^2 - \\dfrac{a^2}{4} - 3a$\n이므로 최솟값 $m = -\\dfrac{1}{4}a^2 - 3a$이다.\n이제 $m$을 $a$에 대한 이차함수로 보고 표준형으로 고치면\n$m = -\\dfrac{1}{4}(a^2 + 12a + 36 - 36) = -\\dfrac{1}{4}(a + 6)^2 + 9$\n따라서 $a = -6$일 때 $m$의 최댓값은 $9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "x에 대한 최솟값 m을 a의 이차함수로 다시 표현해 최댓값을 구하는 2단 완전제곱식 서술형 문항",
    "primaryMethod": "x에 대해 표준형 → m을 a에 대해 다시 표준형",
    "decisiveStep": "m=-1/4(a+6)^2+9 변환",
    "crossConceptKeys": [],
    "conditionKeys": [
      "서술형",
      "2단계 극값"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  }
];
