window.examTitle = "19_연향중_1학기_기말_중3_유사3";
window.examDisplayTitle = "2019 연향중 1학기 기말고사 중3 수학 유사3";
window.examMeta = {
  "stem": "19_연향중_1학기_기말_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1final/19_연향중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 23,
  "totalScore": 100,
  "ans_seq": [
    4,
    4,
    2,
    3,
    5,
    2,
    2,
    5,
    1,
    5,
    5,
    1,
    4,
    1,
    2,
    4,
    3,
    3,
    1,
    3
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q01",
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
    "conceptClusterKey": "〈보기〉 조합형 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "식 정리",
      "판별"
    ],
    "content": "다음 〈보기〉 중 $x$에 대한 이차방정식인 것만을 있는 대로 고른 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $x(x - 3) = x^2 + 5$<br>\nㄴ. $2x^2 - 1 = x(x + 4)$<br>\nㄷ. $x^3 + 3x^2 = x(x^2 - 2) + 7$<br>\nㄹ. $(x - 2)^2 = x^2 - 4x + 4$<br>\nㅁ. $\\dfrac{1}{x^2} + 2x = 3$\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ, ㅁ",
      "ㄷ, ㄹ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ"
    ],
    "answer": "④",
    "solution": "각 식의 우변의 항을 모두 좌변으로 이항하여 정리하면 다음과 같다.\nㄱ. $x^2 - 3x = x^2 + 5 \\implies -3x - 5 = 0$이므로 일차방정식이다.\nㄴ. $2x^2 - 1 = x^2 + 4x \\implies x^2 - 4x - 1 = 0$이므로 이차방정식이다.\nㄷ. $x^3 + 3x^2 = x^3 - 2x + 7 \\implies 3x^2 + 2x - 7 = 0$이므로 이차방정식이다.\nㄹ. $x^2 - 4x + 4 = x^2 - 4x + 4 \\implies 0 = 0$이므로 항등식이다.\nㅁ. 분모에 미지수 $x$가 포함되어 있으므로 이차방정식이 아니다.\n따라서 이차방정식인 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "기본 식 이항 후 이차항 소거 여부를 판별하는 하 난도 문항",
    "primaryMethod": "이항하여 ax^2+bx+c=0 꼴 판별",
    "decisiveStep": "x^3 항과 x^2 항의 소거 여부 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "보기 조합"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-029",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q02",
    "sourceQuestionNo": 2,
    "displayNo": 2,
    "sourceOrdinal": 2,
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
    "conceptClusterKey": "이차항 계수가 1이 아닌 이차방정식의 인수분해 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "인수분해",
      "해 구하기"
    ],
    "content": "이차방정식 $4x^2 + 4x - 15 = 0$을 풀면? [4점]",
    "choices": [
      "$x = -\\dfrac{5}{2}$ 또는 $x = -\\dfrac{3}{2}$",
      "$x = -\\dfrac{3}{2}$ 또는 $x = \\dfrac{5}{2}$",
      "$x = -\\dfrac{5}{4}$ 또는 $x = 3$",
      "$x = -\\dfrac{5}{2}$ 또는 $x = \\dfrac{3}{2}$",
      "$x = \\dfrac{3}{2}$ 또는 $x = \\dfrac{5}{2}$"
    ],
    "answer": "④",
    "solution": "$4x^2 + 4x - 15 = 0$의 좌변을 인수분해하면\n$(2x + 5)(2x - 3) = 0$\n$2x + 5 = 0$ 또는 $2x - 3 = 0$\n따라서 $x = -\\dfrac{5}{2}$ 또는 $x = \\dfrac{3}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "계수가 간단한 이차방정식의 직접 인수분해 풀이",
    "primaryMethod": "인수분해를 이용한 이차방정식의 풀이",
    "decisiveStep": "(2x+5)(2x-3)=0으로 인수분해",
    "crossConceptKeys": [],
    "conditionKeys": [
      "계수 정수"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q03",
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
    "conceptClusterKey": "완전제곱식을 이용한 이차방정식 풀이 과정 빈칸 추론",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "완전제곱식",
      "빈칸 추론"
    ],
    "content": "다음은 이차방정식 $3x^2 + 18x + 9 = 0$을 완전제곱식을 이용하여 푸는 과정이다. (가)~(라)에 들어갈 수를 차례로 나열한 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n$3x^2 + 18x + 9 = 0$에서<br>\n$x^2 + 6x + \\boxed{\\text{ (가) }} = -3 + \\boxed{\\text{ (가) }}$<br>\n$(x + \\boxed{\\text{ (나) }})^2 = \\boxed{\\text{ (다) }}$<br>\n$x = \\boxed{\\text{ (라) }}$\n</div>",
    "choices": [
      "$3, \\; 3, \\; 6, \\; -3 \\pm \\sqrt{6}$",
      "$9, \\; 3, \\; 6, \\; -3 \\pm \\sqrt{6}$",
      "$9, \\; 3, \\; 6, \\; 3 \\pm \\sqrt{6}$",
      "$6, \\; 3, \\; 3, \\; -3 \\pm \\sqrt{3}$",
      "$9, \\; 3, \\; 12, \\; -3 \\pm 2\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "양변을 $3$으로 나누고 상수항을 이항하면 $x^2 + 6x = -3$이다.\n일차항의 계수의 반의 제곱인 $\\left(\\dfrac{6}{2}\\right)^2 = 9$를 양변에 더하면\n$x^2 + 6x + 9 = -3 + 9$\n$(x + 3)^2 = 6$\n$x + 3 = \\pm \\sqrt{6}$이므로 $x = -3 \\pm \\sqrt{6}$이다.\n따라서 (가) $9$, (나) $3$, (다) $6$, (라) $-3 \\pm \\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "완전제곱식 변형 과정을 단계별로 채우는 기본 문항",
    "primaryMethod": "완전제곱식을 이용한 이차방정식의 풀이",
    "decisiveStep": "일차항 계수의 반의 제곱을 양변에 더하기",
    "crossConceptKeys": [],
    "conditionKeys": [
      "단계별 빈칸"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-034",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q04",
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
    "conceptClusterKey": "이차항 계수에 미지수가 있는 방정식의 중근 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근",
      "이차항 계수 조건"
    ],
    "content": "이차방정식 $(k^2 - 4)x^2 - 2(k - 2)x + 3 = 0$이 중근을 갖도록 하는 상수 $k$의 값은? [4점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-2$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$x$에 대한 이차방정식이므로 이차항의 계수가 $0$이 아니어야 한다.\n$k^2 - 4 \\neq 0$에서 $k \\neq 2, \\; k \\neq -2$이다.\n주어진 이차방정식이 중근을 가지려면 근호 안의 식이 $0$이어야 하므로\n$\\{-2(k - 2)\\}^2 - 4(k^2 - 4) \\cdot 3 = 0$\n$4(k - 2)^2 - 12(k - 2)(k + 2) = 0$\n양변을 $4$로 나누고 $(k - 2)$로 묶으면\n$(k - 2)\\{(k - 2) - 3(k + 2)\\} = 0$\n$(k - 2)(-2k - 8) = 0$\n$k = 2$ 또는 $k = -4$이다.\n그런데 $k \\neq 2$이므로 $k = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "중근 조건과 이차항 계수 비영(k≠±2) 조건을 동시에 점검하는 중 난도 문항",
    "primaryMethod": "근의 공식 근호 안의 식 = 0 및 이차항 계수 ≠ 0",
    "decisiveStep": "(k-2)로 인수분해 후 k=2 제외",
    "crossConceptKeys": [],
    "conditionKeys": [
      "이차방정식 정의"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q05",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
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
    "content": "이차방정식 $2x^2 + px - 3 = 0$의 근이 $x = \\dfrac{-3 \\pm \\sqrt{q}}{4}$일 때, $q - p$의 값은? (단, $p, q$는 상수) [4점]",
    "choices": [
      "$18$",
      "$21$",
      "$24$",
      "$27$",
      "$30$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $2x^2 + px - 3 = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-p \\pm \\sqrt{p^2 - 4 \\cdot 2 \\cdot (-3)}}{2 \\cdot 2} = \\dfrac{-p \\pm \\sqrt{p^2 + 24}}{4}$\n주어진 근 $x = \\dfrac{-3 \\pm \\sqrt{q}}{4}$와 비교하면\n$-p = -3$에서 $p = 3$이고,\n$q = p^2 + 24 = 3^2 + 24 = 33$이다.\n따라서 $q - p = 33 - 3 = 30$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "근의 공식 구조와 비교해 미지 계수 p, q를 역산하는 문항",
    "primaryMethod": "근의 공식 비교",
    "decisiveStep": "-p=-3에서 p=3 구하고 q=p^2+24 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "계수 비교"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q06",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "소수·분수 계수 이차방정식의 큰 근의 정수 부분",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "복잡한 식",
      "제곱근의 어림값"
    ],
    "content": "이차방정식 $0.5(x + 2)(x - 6) = \\dfrac{x(x - 5)}{3}$의 두 근 중 큰 근을 $a$라고 할 때, 부등식 $n < a < n + 1$을 만족시키는 정수 $n$의 값은? [4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "양변에 $6$을 곱하여 정리하면\n$3(x + 2)(x - 6) = 2x(x - 5)$\n$3(x^2 - 4x - 12) = 2x^2 - 10x$\n$3x^2 - 12x - 36 = 2x^2 - 10x$\n$x^2 - 2x - 36 = 0$\n근의 공식에 의해 $x = 1 \\pm \\sqrt{1 + 36} = 1 \\pm \\sqrt{37}$이다.\n두 근 중 큰 근은 $a = 1 + \\sqrt{37}$이고,\n$6 < \\sqrt{37} < 7$이므로 $7 < 1 + \\sqrt{37} < 8$이다.\n따라서 $n = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "소수·분수 계수 정리 후 무리수 근의 정수 부분을 찾는 문항",
    "primaryMethod": "최소공배수 곱셈 정리 및 제곱근 범위 추정",
    "decisiveStep": "6 < √37 < 7 부등식 이용",
    "crossConceptKeys": [
      "M3-01-RADICALS"
    ],
    "conditionKeys": [
      "n < a < n+1"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q07",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "정수 해 조건을 만족하는 두 자리 자연수 개수",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "정수 해",
      "제곱수"
    ],
    "content": "이차방정식 $x^2 - 6x - k = 0$의 해가 정수가 되도록 하는 두 자리의 자연수 $k$의 개수는? [5점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$x^2 - 6x - k = 0$에서 상수항을 이항하고 완전제곱식으로 고치면\n$x^2 - 6x + 9 = 9 + k$\n$(x - 3)^2 = 9 + k$\n이 방정식의 해 $x = 3 \\pm \\sqrt{9 + k}$가 정수가 되려면 $9 + k$가 어떤 자연수의 제곱이어야 한다.\n$k$가 두 자리의 자연수이므로 $10 \\le k \\le 99$이고,\n$19 \\le 9 + k \\le 108$이다.\n이 범위 안에 있는 제곱수는 $25, \\; 36, \\; 49, \\; 64, \\; 81, \\; 100$이다.\n각각에 대응하는 $k$의 값은 $16, \\; 27, \\; 40, \\; 55, \\; 72, \\; 91$로 모두 $6$개다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "완전제곱식 변형 후 제한된 범위 안의 제곱수 개수를 세는 상 난도 문항",
    "primaryMethod": "완전제곱식 변형 후 제곱수 조건 적용",
    "decisiveStep": "19 ≤ 9+k ≤ 108 범위의 제곱수 판별",
    "crossConceptKeys": [
      "M3-01-RADICALS"
    ],
    "conditionKeys": [
      "두 자리 자연수"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-034",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q08",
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "절반으로 자른 용지의 닮음비와 변의 길이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "닮음",
      "직사각형"
    ],
    "content": "그림과 같이 직사각형 용지의 두 긴 변의 중점을 잇는 선을 따라 자르면 원래 용지와 닮은 직사각형 두 장이 된다. 원래 용지의 짧은 변의 길이를 $4$, 긴 변의 길이를 $x + 2$라고 할 때, $x$의 값은? [4점]",
    "choices": [
      "$4 - 2\\sqrt{2}$",
      "$-2 + 2\\sqrt{2}$",
      "$-4 + 4\\sqrt{2}$",
      "$2 + 4\\sqrt{2}$",
      "$-2 + 4\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "원래 직사각형의 짧은 변과 긴 변의 길이의 비는 $4 : (x + 2)$이다.\n절반으로 자른 직사각형의 긴 변의 길이는 $4$, 짧은 변의 길이는 $\\dfrac{x + 2}{2}$이므로\n두 직사각형이 서로 닮음이라는 조건에서\n$4 : (x + 2) = \\dfrac{x + 2}{2} : 4$\n$\\dfrac{(x + 2)^2}{2} = 16$\n$(x + 2)^2 = 32$\n길이는 양수이므로 $x + 2 = \\sqrt{32} = 4\\sqrt{2}$이다.\n따라서 $x = -2 + 4\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_연향중_1학기_기말_중3_유사3_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "닮음비로 이차방정식을 세워 양수 조건으로 해를 선택하는 활용 문항",
    "primaryMethod": "비례식 세우기 및 제곱근 풀이",
    "decisiveStep": "(x+2)^2 = 32에서 x+2 > 0 적용",
    "crossConceptKeys": [],
    "conditionKeys": [
      "길이 양수 조건"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/19_연향중_1학기_기말_중3_유사3/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q09",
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
    "conceptClusterKey": "이차함수 높이 식에서 일정 높이 이상 체공 시간",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "높이",
      "체공 시간"
    ],
    "content": "지면으로부터 높이가 $2000\\text{ m}$인 어느 화산이 폭발하여 초속 $120\\text{ m}$로 용암이 분출되었다. 분출물의 $t$초 후의 높이가 $(-5t^2 + 120t + 2000)\\text{ m}$일 때, 분출물의 높이가 $2540\\text{ m}$ 이상인 것은 몇 초 동안인가? [4점]",
    "choices": [
      "$12$초",
      "$10$초",
      "$8$초",
      "$6$초",
      "$4$초"
    ],
    "answer": "①",
    "solution": "분출물의 높이가 $2540\\text{ m}$가 되는 시각을 구하면\n$-5t^2 + 120t + 2000 = 2540$\n$5t^2 - 120t + 540 = 0$\n$t^2 - 24t + 108 = 0$\n$(t - 6)(t - 18) = 0$\n$t = 6$ 또는 $t = 18$\n분출물이 올라갈 때 $6$초 후, 내려올 때 $18$초 후에 높이 $2540\\text{ m}$를 지나므로\n$2540\\text{ m}$ 이상인 시간은 $18 - 6 = 12$(초) 동안이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "주어진 높이 관계식에 목표 높이를 대입해 두 시각의 차를 구하는 문항",
    "primaryMethod": "이차방정식 세우기 및 두 근의 차 계산",
    "decisiveStep": "t=6과 t=18의 차 구하기",
    "crossConceptKeys": [],
    "conditionKeys": [
      "일정 높이 이상 구간"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-041",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q10",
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "실생활 문장에서 이차함수 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "뜻",
      "관계식 세우기"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수인 것은? [4점]",
    "choices": [
      "한 변의 길이가 $x$인 정육각형의 둘레의 길이 $y$",
      "밑면의 반지름의 길이가 $3$, 높이가 $x$인 원기둥의 부피 $y$",
      "소금 $20\\text{ g}$이 녹아 있는 소금물 $x\\text{ g}$의 농도 $y\\text{ \\%}$",
      "한 모서리의 길이가 $x$인 정육면체의 부피 $y$",
      "윗변의 길이가 $x$, 아랫변의 길이가 $x + 2$, 높이가 $2x$인 사다리꼴의 넓이 $y$"
    ],
    "answer": "⑤",
    "solution": "각 문장을 $x$와 $y$의 관계식으로 나타내면 다음과 같다.\n① $y = 6x$ (일차함수)\n② $y = 9\\pi x$ (일차함수)\n③ $y = \\dfrac{2000}{x}$ (반비례 관계, 분수함수)\n④ $y = x^3$ (삼차함수)\n⑤ $y = \\dfrac{1}{2}\\{x + (x + 2)\\} \\cdot 2x = 2x^2 + 2x$ (이차함수)\n따라서 $y$가 $x$에 대한 이차함수인 것은 사다리꼴의 넓이를 나타낸 식이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "문장 조건을 식으로 번역해 이차식 여부를 판별하는 기본 문항",
    "primaryMethod": "각 문장 관계식 세우기",
    "decisiveStep": "사다리꼴 넓이 식 전개하여 2x^2+2x 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "실생활 식 표현"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q11",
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
    "conceptClusterKey": "꼭짓점·치역·폭 조건을 만족하는 y=ax^2 식 찾기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 폭",
      "증가와 감소"
    ],
    "content": "다음 조건을 모두 만족하는 포물선을 그래프로 하는 이차함수의 식은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n(가) 원점을 꼭짓점으로 하고, $y$축을 축으로 한다.<br>\n(나) $x < 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.<br>\n(다) 이차함수 $y = -\\dfrac{4}{3}x^2$의 그래프보다 폭이 좁다.\n</div>",
    "choices": [
      "$y = -\\dfrac{3}{4}x^2$",
      "$y = \\dfrac{5}{2}x^2$",
      "$y = -x^2$",
      "$y = -\\dfrac{5}{4}x^2$",
      "$y = -\\dfrac{3}{2}x^2$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에 의해 구하는 이차함수의 식은 $y = ax^2$ ($a \\neq 0$) 꼴이다.\n조건 (나)에서 $x < 0$일 때 $x$가 증가하면 $y$도 증가하므로 그래프는 위로 볼록하다. 따라서 $a < 0$이다.\n조건 (다)에서 그래프의 폭이 $y = -\\dfrac{4}{3}x^2$보다 좁으려면 $|a| > \\dfrac{4}{3}$이어야 한다.\n$a < 0$이면서 $|a| > \\dfrac{4}{3}$을 만족하는 식은 $y = -\\dfrac{3}{2}x^2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "증감 방향에서 볼록성을 해석하고 계수 절댓값으로 폭을 비교하는 중 난도 문항",
    "primaryMethod": "성질 조건으로부터 a의 부호 및 절댓값 범위 결정",
    "decisiveStep": "위로 볼록(a<0)과 |a|>4/3 동시 만족 선지 선택",
    "crossConceptKeys": [],
    "conditionKeys": [
      "증감 조건",
      "폭 비교"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q12",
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
    "conceptClusterKey": "y=a(x-p)^2 그래프에서 계수 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점",
      "미정계수"
    ],
    "content": "그림과 같은 이차함수 $y = a(x - p)^2$의 그래프에서 $2a + p$의 값은? (단, $a, p$는 상수) [4점]",
    "choices": [
      "$4$",
      "$3$",
      "$1$",
      "$-1$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "그림에서 포물선의 꼭짓점이 $(-2, 0)$이므로 $p = -2$이다.\n따라서 식을 $y = a(x + 2)^2$으로 놓을 수 있다.\n이 그래프가 점 $(0, 12)$를 지나므로\n$12 = a(0 + 2)^2 = 4a \\implies a = 3$\n그러므로 $2a + p = 2 \\cdot 3 + (-2) = 4$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "19_연향중_1학기_기말_중3_유사3_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "그래프의 꼭짓점과 y절편으로 식을 결정하는 기본 문항",
    "primaryMethod": "표준형 식 세우기 및 지나는 점 대입",
    "decisiveStep": "p=-2 결정 후 (0,12) 대입하여 a=3 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "그래프 판독"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "image": "assets/images/19_연향중_1학기_기말_중3_유사3/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q13",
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
    "conceptClusterKey": "일반형 이차함수의 축의 방정식과 꼭짓점 좌표",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "축의 방정식",
      "꼭짓점"
    ],
    "content": "이차함수 $y = -2x^2 - 8x + 3$의 그래프의 축의 방정식과 꼭짓점의 좌표를 차례로 구하면? [4점]",
    "choices": [
      "$x = -2$, $(-2, 5)$",
      "$x = 2$, $(-2, 11)$",
      "$x = 2$, $(2, 11)$",
      "$x = -2$, $(-2, 11)$",
      "$x = -2$, $(-2, -5)$"
    ],
    "answer": "④",
    "solution": "주어진 식을 표준형 $y = a(x - p)^2 + q$ 꼴로 변형하면\n$y = -2(x^2 + 4x) + 3$\n$= -2(x^2 + 4x + 4 - 4) + 3$\n$= -2(x + 2)^2 + 8 + 3$\n$= -2(x + 2)^2 + 11$\n따라서 축의 방정식은 $x = -2$이고, 꼭짓점의 좌표는 $(-2, 11)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "일반형을 표준형으로 고쳐 축과 꼭짓점을 찾는 기본 문항",
    "primaryMethod": "완전제곱식 변형",
    "decisiveStep": "-2로 묶어 -2(x+2)^2+11로 정리",
    "crossConceptKeys": [],
    "conditionKeys": [
      "일반형→표준형"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q14",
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
    "conceptClusterKey": "표준형 이차함수에서 x 증가 시 y 감소하는 구간",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "증감 구간",
      "축의 방정식"
    ],
    "content": "이차함수 $y = -2(x + 4)^2 + 7$의 그래프에서 $x$의 값이 증가함에 따라 $y$의 값은 감소하는 $x$의 값의 범위는? [3점]",
    "choices": [
      "$x > -4$",
      "$x < -4$",
      "$x > 7$",
      "$x > 4$",
      "$x < 4$"
    ],
    "answer": "①",
    "solution": "이차함수 $y = -2(x + 4)^2 + 7$의 그래프는 위로 볼록하고, 축의 방정식은 $x = -4$이다.\n위로 볼록한 포물선에서 $x$의 값이 증가할 때 $y$의 값이 감소하는 범위는 축의 오른쪽 부분이다.\n따라서 구하는 $x$의 값의 범위는 $x > -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "위로 볼록한 포물선의 축을 기준으로 증감 구간을 구하는 기본 문항",
    "primaryMethod": "볼록성과 축의 방정식 판독",
    "decisiveStep": "a=-2<0이므로 축 x=-4의 오른쪽 구간 선택",
    "crossConceptKeys": [],
    "conditionKeys": [
      "증감 방향"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "평행이동 성질로 식 결정 후 새 이차함수 위의 점 찾기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "그래프 위의 점"
    ],
    "content": "이차함수 $y = ax^2 + q$의 그래프는 평행이동했을 때 $y = 3x^2$의 그래프와 겹쳐질 수 있고, 점 $(1, -2)$를 지난다. 다음 중 이차함수 $y = x^2 + qx + a$의 그래프 위에 있는 점의 좌표는? (단, $a, q$는 상수) [4점]",
    "choices": [
      "$(1, 1)$",
      "$(-1, 9)$",
      "$(4, 1)$",
      "$(3, 0)$",
      "$(-2, -2)$"
    ],
    "answer": "②",
    "solution": "$y = ax^2 + q$의 그래프가 평행이동하여 $y = 3x^2$과 겹쳐지므로 $a = 3$이다.\n$y = 3x^2 + q$의 그래프가 점 $(1, -2)$를 지나므로\n$-2 = 3 \\cdot 1^2 + q \\implies q = -5$\n따라서 새 이차함수의 식은 $y = x^2 - 5x + 3$이다.\n각 점의 $x$좌표를 대입해 보면,\n$x = -1$일 때 $y = (-1)^2 - 5(-1) + 3 = 1 + 5 + 3 = 9$이므로 점 $(-1, 9)$가 그래프 위에 있다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "평행이동 조건으로 계수를 구해 새 함수 식에 점을 대입하는 문항",
    "primaryMethod": "이차항 계수 결정 후 대입",
    "decisiveStep": "a=3, q=-5 결정 후 y=x^2-5x+3에 좌표 대입",
    "crossConceptKeys": [],
    "conditionKeys": [
      "평행이동 겹침"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 16,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "폭·최댓값·지나는 점·사분면 조건으로 계수 합 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "사분면 조건"
    ],
    "content": "다음 〈조건〉을 모두 만족하는 이차함수를 $y = ax^2 + bx + c$라고 할 때, $a + b + c$의 값은? (단, $a, b, c$는 상수) [5점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n(가) 이 이차함수의 그래프는 $y = -2x^2 + 3x + 1$의 그래프와 폭이 같다.<br>\n(나) 최댓값은 $4$이다.<br>\n(다) 그래프는 점 $(-1, -4)$를 지난다.<br>\n(라) 그래프의 꼭짓점은 제$1$사분면 위에 있다.\n</div>",
    "choices": [
      "$-4$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "④",
    "solution": "조건 (가), (나)에서 최댓값이 존재하므로 그래프는 위로 볼록하고, 폭이 $y = -2x^2 + 3x + 1$과 같으므로 $a = -2$이다.\n최댓값이 $4$이므로 꼭짓점의 좌표를 $(p, 4)$라고 하면 $y = -2(x - p)^2 + 4$이다.\n조건 (다)에서 점 $(-1, -4)$를 지나므로\n$-4 = -2(-1 - p)^2 + 4 \\implies (-1 - p)^2 = 4$\n$-1 - p = \\pm 2$이므로 $p = 1$ 또는 $p = -3$이다.\n조건 (라)에서 꼭짓점 $(p, 4)$가 제$1$사분면 위에 있으므로 $p > 0$, 즉 $p = 1$이다.\n따라서 $y = -2(x - 1)^2 + 4 = -2x^2 + 4x + 2$이므로 $a = -2, \\; b = 4, \\; c = 2$이다.\n그러므로 $a + b + c = -2 + 4 + 2 = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "폭, 최댓값, 지나는 점, 사분면 조건을 종합해 식을 결정하는 중 난도 문항",
    "primaryMethod": "표준형 설정 후 조건 순차 적용",
    "decisiveStep": "p=1, -3 중 제1사분면 조건으로 p=1 확정",
    "crossConceptKeys": [],
    "conditionKeys": [
      "폭",
      "최댓값",
      "사분면"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선 절편 삼각형 넓이를 이등분하는 직선",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "일차함수",
      "삼각형 넓이 이등분"
    ],
    "content": "그림은 이차함수 $y = x^2 - 6x + 8$과 직선 $y=mx+n$의 일부를 나타낸 것이다. (단, $\\mathrm{M}$은 이 직선과 $x$축의 교점이다.) 포물선과 $x$축과의 두 교점을 $\\mathrm{A, B}$라 하고 $y$축과의 교점을 $\\mathrm{C}$라 할 때, $\\triangle\\mathrm{ABC}$의 넓이가 점 $\\mathrm{C}$를 지나는 직선 $y = mx + n$에 의해 이등분된다. 이때 상수 $m, n$에 대하여 $m + n$의 값은? [4점]",
    "choices": [
      "$\\dfrac{32}{3}$",
      "$8$",
      "$\\dfrac{16}{3}$",
      "$\\dfrac{8}{3}$",
      "$-\\dfrac{16}{3}$"
    ],
    "answer": "③",
    "solution": "$y = x^2 - 6x + 8$에서 $y = 0$을 대입하면\n$x^2 - 6x + 8 = (x - 2)(x - 4) = 0 \\implies x = 2$ 또는 $x = 4$\n따라서 $x$축과의 두 교점은 $\\mathrm{A}(2, 0), \\; \\mathrm{B}(4, 0)$이고, $y$축과의 교점은 $\\mathrm{C}(0, 8)$이다.\n점 $\\mathrm{C}$를 지나는 직선 $y = mx + n$이 $\\triangle\\mathrm{ABC}$의 넓이를 이등분하려면 선분 $\\mathrm{AB}$의 중점 $\\mathrm{M}$을 지나야 한다.\n선분 $\\mathrm{AB}$의 중점의 좌표는 $\\mathrm{M}\\left(\\dfrac{2 + 4}{2}, 0\\right) = (3, 0)$이다.\n직선 $y = mx + n$이 $\\mathrm{C}(0, 8)$과 $\\mathrm{M}(3, 0)$을 지나므로\n$n = 8$, $0 = 3m + 8 \\implies m = -\\dfrac{8}{3}$\n따라서 $m + n = -\\dfrac{8}{3} + 8 = \\dfrac{16}{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "19_연향중_1학기_기말_중3_유사3_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "포물선 절편으로 삼각형을 구성하고 넓이 이등분 직선의 중점 통과 성질을 결합한 문항",
    "primaryMethod": "절편 구하기 및 중점을 지나는 직선 식 결정",
    "decisiveStep": "AB의 중점 M(3,0)과 C(0,8) 연결",
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "넓이 이등분"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/19_연향중_1학기_기말_중3_유사3/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q18",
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
    "conceptClusterKey": "그래프 개형에서 계수 부호 및 함숫값 부호 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "계수의 부호",
      "함숫값의 부호"
    ],
    "content": "다음 그림은 이차함수 $y = ax^2 + bx + c$의 그래프이다. 이 그래프에 대한 설명으로 옳지 <u>않은</u> 것은? (단, $a, b, c$는 상수) [4점]",
    "choices": [
      "$ac > 0$",
      "$a + b + c > 0$",
      "$a - b + c > 0$",
      "$ab < 0$",
      "$a + 2b + 4c > 0$"
    ],
    "answer": "③",
    "solution": "그래프가 위로 볼록하므로 $a < 0$이다.\n축이 $y$축의 오른쪽에 있으므로 $a$와 $b$의 부호는 서로 다르다. 따라서 $b > 0$이다.\n$y$축과의 교점이 $x$축보다 아래에 있으므로 $c < 0$이다.\n① $a < 0, \\; c < 0$이므로 $ac > 0$이다. (참)\n② $x = 1$일 때의 함숫값이 $x$축보다 위에 있으므로 $a + b + c > 0$이다. (참)\n③ $x = -1$일 때의 함숫값이 $x$축보다 아래에 있으므로 $a - b + c < 0$이다. (거짓)\n④ $a < 0, \\; b > 0$이므로 $ab < 0$이다. (참)\n⑤ $x = \\dfrac{1}{2}$일 때의 함숫값이 양수이므로 $\\dfrac{1}{4}a + \\dfrac{1}{2}b + c > 0$, 양변에 $4$를 곱하면 $a + 2b + 4c > 0$이다. (참)\n따라서 옳지 않은 것은 $a - b + c > 0$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "19_연향중_1학기_기말_중3_유사3_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "그래프의 볼록성·축·y절편·특정 x에서의 함숫값 부호를 종합 판독하는 문항",
    "primaryMethod": "계수 부호 및 f(1), f(1/2), f(-1) 부호 판독",
    "decisiveStep": "x=-1에서 함숫값 음수 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "개형 판독"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "image": "assets/images/19_연향중_1학기_기말_중3_유사3/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q19",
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
    "conceptClusterKey": "모든 사분면을 지나는 이차함수의 이차항 계수 범위",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "사분면",
      "y절편"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$는 $x = 2$일 때 최솟값이 $-4$이다. 이 이차함수의 그래프가 모든 사분면을 지날 때, 상수 $a$의 값의 범위는? (단, $a, b, c$는 상수) [4점]",
    "choices": [
      "$0 < a < 1$",
      "$a > 1$",
      "$-1 < a < 0$",
      "$0 < a < \\dfrac{1}{2}$",
      "$0 < a < 2$"
    ],
    "answer": "①",
    "solution": "$x = 2$일 때 최솟값이 $-4$이므로 이차함수의 식은\n$y = a(x - 2)^2 - 4$ ($a > 0$)이다.\n꼭짓점 $(2, -4)$는 제$4$사분면 위에 있고, 아래로 볼록하므로 $x$가 충분히 크거나 음의 방향으로 절댓값이 충분히 클 때 제$1, 2$사분면을 지난다.\n이 그래프가 제$3$사분면까지 모두 지나려면 $y$절편이 음수여야 한다.\n$x = 0$일 때 $y = 4a - 4 < 0$이므로 $a < 1$이다.\n따라서 $a > 0$과 $a < 1$을 동시에 만족하는 범위는 $0 < a < 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "최솟값 조건으로 a>0과 꼭짓점을 정한 뒤 모든 사분면 통과 조건으로 y절편 부호를 제한하는 문항",
    "primaryMethod": "표준형 설정 및 y절편 < 0 부등식 풀이",
    "decisiveStep": "a>0과 y(0)=4a-4<0 결합",
    "crossConceptKeys": [],
    "conditionKeys": [
      "최솟값",
      "모든 사분면"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q20",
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
    "conceptClusterKey": "이차함수 그래프가 선분과 만날 조건의 계수 범위",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "선분과의 교점",
      "경계값 조건"
    ],
    "content": "좌표평면 위의 두 점 $\\mathrm{A}(-3, 4), \\; \\mathrm{B}(-1, 4)$에 대하여 이차함수 $y = ax^2 - 2ax + a - 2$의 그래프가 선분 $\\mathrm{AB}$와 만날 때, 상수 $a$의 값의 범위는? [5점] (그림은 선분과 그래프가 만나는 한 예이다.)",
    "choices": [
      "$0 < a \\le \\dfrac{3}{2}$",
      "$\\dfrac{1}{4} \\le a \\le \\dfrac{3}{2}$",
      "$\\dfrac{3}{8} \\le a \\le \\dfrac{3}{2}$",
      "$\\dfrac{3}{8} \\le a \\le 2$",
      "$\\dfrac{3}{4} \\le a \\le \\dfrac{3}{2}$"
    ],
    "answer": "③",
    "solution": "주어진 이차함수의 식을 표준형으로 변형하면\n$y = a(x^2 - 2x + 1) - 2 = a(x - 1)^2 - 2$\n이므로 그래프의 꼭짓점은 $(1, -2)$이다.\n선분 $\\mathrm{AB}$는 $y = 4$ 위에 있고 $-3 \\le x \\le -1$인 선분이므로, 꼭짓점 $(1, -2)$보다 위쪽에 있다.\n포물선이 선분 $\\mathrm{AB}$와 만나려면 아래로 볼록($a > 0$)해야 하며, $x = -1$일 때의 함숫값이 $4$ 이하이고 $x = -3$일 때의 함숫값이 $4$ 이상이어야 한다.\n(1) 점 $\\mathrm{B}(-1, 4)$보다 아래 또는 위를 지나지 않게 $x = -1$에서 $y \\le 4$:\n$a(-1 - 1)^2 - 2 \\le 4 \\implies 4a \\le 6 \\implies a \\le \\dfrac{3}{2}$\n(2) 점 $\\mathrm{A}(-3, 4)$에서 $y \\ge 4$:\n$a(-3 - 1)^2 - 2 \\ge 4 \\implies 16a \\ge 6 \\implies a \\ge \\dfrac{3}{8}$\n따라서 상수 $a$의 값의 범위는 $\\dfrac{3}{8} \\le a \\le \\dfrac{3}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "19_연향중_1학기_기말_중3_유사3_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "고정된 꼭짓점을 갖는 포물선이 선분과 만나기 위한 양 끝점 부등식 조건을 도출하는 상 난도 문항",
    "primaryMethod": "표준형 변형 후 양 끝점 함숫값 경계 비교",
    "decisiveStep": "y(-1)≤4와 y(-3)≥4 연립",
    "crossConceptKeys": [],
    "conditionKeys": [
      "선분 교점 조건"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/19_연향중_1학기_기말_중3_유사3/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q21",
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
    "conceptClusterKey": "철판을 접어 만든 물받이 단면 넓이 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "서술형",
      "도형 넓이"
    ],
    "content": "[서술형 1] 그림과 같이 폭이 $28\\text{ cm}$인 철판의 양쪽을 $x\\text{ cm}$만큼 직각으로 접어 올려 물받이를 만들려고 한다. 점선과 철판으로 둘러싸인 직사각형 단면의 넓이가 $98\\text{ cm}^2$일 때, $x$의 값을 구하는 풀이 과정과 답을 서술하여라. [6점]",
    "choices": [],
    "answer": "$7\\text{ cm}$",
    "solution": "물받이 단면의 가로의 길이는 $(28 - 2x)\\text{ cm}$이고 세로의 길이는 $x\\text{ cm}$이다.\n단면의 넓이가 $98\\text{ cm}^2$이므로\n$x(28 - 2x) = 98$\n$28x - 2x^2 = 98$\n$2x^2 - 28x + 98 = 0$\n$x^2 - 14x + 49 = 0$\n$(x - 7)^2 = 0$\n$0 < x < 14$이므로 $x = 7$이다.\n따라서 구하는 $x$의 값은 $7\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_연향중_1학기_기말_중3_유사3_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "단면의 가로 길이를 28-2x로 표현해 중근이 나오는 이차방정식을 푸는 서술형 문항",
    "primaryMethod": "넓이 식 세우기 및 완전제곱식 풀이",
    "decisiveStep": "가로 28-2x, 세로 x 설정 후 (x-7)^2=0 풀이",
    "crossConceptKeys": [],
    "conditionKeys": [
      "서술형",
      "단면 넓이"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "image": "assets/images/19_연향중_1학기_기말_중3_유사3/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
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
    "conceptClusterKey": "두 포물선의 두 교점이 한 직선 위에 있을 때 계수 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "일차함수",
      "두 교점",
      "서술형"
    ],
    "content": "[서술형 2] 두 이차함수 $y = -x^2 + 4x + 5$, $y = ax^2 + bx - 4$의 그래프의 두 교점이 직선 $y = 2x + 2$ 위에 있을 때, 두 상수 $a, b$의 값을 각각 구하여라. (단, 풀이 과정을 자세히 써라.) [7점]",
    "choices": [],
    "answer": "$a = 2, \\; b = -2$",
    "solution": "먼저 이차함수 $y = -x^2 + 4x + 5$의 그래프와 직선 $y = 2x + 2$의 교점의 좌표를 구하면\n$-x^2 + 4x + 5 = 2x + 2$\n$x^2 - 2x - 3 = 0$\n$(x + 1)(x - 3) = 0 \\implies x = -1$ 또는 $x = 3$\n$y = 2x + 2$에 대입하면 두 교점의 좌표는 $(-1, 0), \\; (3, 8)$이다.\n이 두 점이 이차함수 $y = ax^2 + bx - 4$의 그래프 위에도 있으므로 각각 대입하면\n$x = -1, \\; y = 0$일 때: $a - b - 4 = 0 \\implies a - b = 4$\n$x = 3, \\; y = 8$일 때: $9a + 3b - 4 = 8 \\implies 3a + b = 4$\n두 식을 연립하여 더하면 $4a = 8$이므로 $a = 2$이고, $b = 2 - 4 = -2$이다.\n따라서 $a = 2, \\; b = -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "포물선과 직선의 교점 좌표를 먼저 구해 두 번째 이차함수의 계수를 연립으로 결정하는 서술형 문항",
    "primaryMethod": "포물선-직선 교점 구하기 후 미정계수 연립방정식",
    "decisiveStep": "교점 (-1,0), (3,8) 도출 후 대입",
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "서술형",
      "연립방정식"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "19_연향중_1학기_기말_중3_수학_q23",
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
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
    "conceptClusterKey": "직선 위 제1사분면 점으로 만든 직사각형 넓이 최댓값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "넓이",
      "서술형"
    ],
    "content": "[서술형 3] 그림과 같이 직선 $y = -3x + 12$ 위의 제$1$사분면에 있는 점 $\\mathrm{P}$에서 $x$축, $y$축에 내린 수선의 발을 각각 $\\mathrm{Q, R}$이라고 하자. 이때 직사각형 $\\mathrm{ORPQ}$의 넓이가 최대가 되는 점 $\\mathrm{P}$의 좌표를 구하여라. (단, 풀이 과정을 자세히 써라.) [7점]",
    "choices": [],
    "answer": "$(2, 6)$",
    "solution": "점 $\\mathrm{P}$의 $x$좌표를 $t$라고 하면 직선 $y = -3x + 12$ 위의 점이므로 $\\mathrm{P}(t, -3t + 12)$이다.\n점 $\\mathrm{P}$가 제$1$사분면에 있으므로 $t > 0$이고 $-3t + 12 > 0$, 즉 $0 < t < 4$이다.\n직사각형 $\\mathrm{ORPQ}$의 가로의 길이는 $t$, 세로의 길이는 $-3t + 12$이므로 넓이를 $S$라고 하면\n$S = t(-3t + 12) = -3t^2 + 12t = -3(t - 2)^2 + 12$\n$0 < t < 4$의 범위에서 $t = 2$일 때 넓이 $S$가 최댓값 $12$를 갖는다.\n$t = 2$일 때 $y = -3 \\cdot 2 + 12 = 6$이므로 구하는 점 $\\mathrm{P}$의 좌표는 $(2, 6)$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_연향중_1학기_기말_중3_유사3_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "직선 위의 점 좌표를 미지수로 두고 넓이 이차함수의 최댓값을 구하는 서술형 문항",
    "primaryMethod": "이차함수 식 세우기 및 표준형 최댓값",
    "decisiveStep": "S=-3(t-2)^2+12에서 t=2 도출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "제1사분면",
      "서술형"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "image": "assets/images/19_연향중_1학기_기말_중3_유사3/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  }
];
