window.examTitle = "17_경북영신중_1학기_기말_중3_유사3";
window.examDisplayTitle = "2017 경북영신중 1학기 기말고사 중3 수학 유사3";
window.examMeta = {
  "stem": "17_경북영신중_1학기_기말_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1final/17_경북영신중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 25,
  "totalScore": 100,
  "ans_seq": [
    3,
    2,
    2,
    3,
    4,
    4,
    5,
    5,
    1,
    5,
    3,
    4,
    1,
    5,
    1,
    2,
    1,
    4,
    3,
    2
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q01",
    "sourceQuestionNo": 1,
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 해 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "해의 판별",
      "대입"
    ],
    "content": "다음 중 두 수 $x = -2$와 $x = 3$ 중에서 $x = 3$만을 근으로 갖는 이차방정식은? [3.0점]",
    "choices": [
      "$x^2 - x - 6 = 0$",
      "$(x + 2)(x - 1) = 0$",
      "$x^2 - 5x + 6 = 0$",
      "$2x^2 + x - 6 = 0$",
      "$x^2 - 6x + 5 = 0$"
    ],
    "answer": "③",
    "solution": "각 이차방정식에 $x = -2$와 $x = 3$을 대입하거나 인수분해하면 다음과 같다.\n$x^2 - 5x + 6 = (x - 2)(x - 3) = 0$의 해는 $x = 2$ 또는 $x = 3$이므로 $x = 3$만을 근으로 갖는다.\n$x^2 - x - 6 = (x + 2)(x - 3) = 0$은 $x = -2$와 $x = 3$을 모두 근으로 갖는다.\n$(x + 2)(x - 1) = 0$은 $x = -2$만을 근으로 갖는다.\n$2x^2 + x - 6 = (x + 2)(2x - 3) = 0$은 $x = -2$만을 근으로 갖는다.\n$x^2 - 6x + 5 = (x - 1)(x - 5) = 0$은 두 수 모두 근으로 갖지 않는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "두 수 중 하나만 해가 되는 이차방정식 판별",
    "primaryMethod": "인수분해 및 대입",
    "decisiveStep": "두 수 -2, 3 대입 확인",
    "crossConceptKeys": [
      "이차방정식",
      "근의 판별"
    ],
    "conditionKeys": [
      "x=-2, x=3"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q02",
    "sourceQuestionNo": 2,
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 형태의 중근 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근",
      "제곱근"
    ],
    "content": "이차방정식 $2(x + p)^2 = 6q + 18$이 중근을 가질 때, 상수 $q$의 값은? [3.0점]",
    "choices": [
      "$-6$",
      "$-3$",
      "$0$",
      "$3$",
      "$6$"
    ],
    "answer": "②",
    "solution": "양변을 $2$로 나누면 $(x + p)^2 = 3q + 9$이다.\n이차방정식이 중근을 가지려면 우변이 $0$이어야 하므로\n$3q + 9 = 0 \\implies q = -3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "완전제곱식 형태에서 중근 조건(=0) 적용",
    "primaryMethod": "제곱근을 이용한 풀이",
    "decisiveStep": "우변 6q+18=0 풀기",
    "crossConceptKeys": [
      "이차방정식",
      "중근 조건"
    ],
    "conditionKeys": [
      "완전제곱식"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q03",
    "sourceQuestionNo": 3,
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "유리수 근과 무리수 근 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "무리수 근",
      "근의 공식"
    ],
    "content": "다음 이차방정식 중 해가 무리수인 것은? [3.0점]",
    "choices": [
      "$x^2 - 9 = 0$",
      "$x^2 - 6x + 4 = 0$",
      "$(x + 1)^2 = 16$",
      "$2x^2 - 5x - 3 = 0$",
      "$3x^2 + 7x + 2 = 0$"
    ],
    "answer": "②",
    "solution": "$x^2 - 6x + 4 = 0$에 근의 공식을 적용하면 $x = 3 \\pm \\sqrt{9 - 4} = 3 \\pm \\sqrt{5}$로 무리수인 해를 갖는다.\n나머지 방정식은 각각 $x = \\pm 3$, $x = 3$ 또는 $-5$, $(2x + 1)(x - 3) = 0$, $(3x + 1)(x + 2) = 0$이므로 모두 유리수인 해를 갖는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "인수분해 가능 여부와 근의 공식으로 무리수 근 판별",
    "primaryMethod": "인수분해 및 근의 공식",
    "decisiveStep": "근호 안의 수가 제곱수인지 확인",
    "crossConceptKeys": [
      "이차방정식",
      "무리수"
    ],
    "conditionKeys": [
      "5개 방정식"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q04",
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
    "conceptClusterKey": "이차방정식의 근의 개수 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 개수",
      "인수분해"
    ],
    "content": "다음 이차방정식 중에서 서로 다른 두 근을 갖는 것을 모두 고른 것은? [4.0점]\n\n<table class=\"question-table\" style=\"width:100%;border-collapse:collapse;text-align:center\"><tr><td style=\"padding:4px;border:1px solid black\">ⓐ $x^2 + 8x + 16 = 0$</td><td style=\"padding:4px;border:1px solid black\">ⓑ $(x - 2)(x + 5) = 0$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">ⓒ $9x^2 - 12x + 4 = 0$</td><td style=\"padding:4px;border:1px solid black\">ⓓ $2x^2 - 3x - 1 = 0$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">ⓔ $4x^2 - 25 = 0$</td><td style=\"padding:4px;border:1px solid black\">ⓕ $x(x + 4) = -4$</td></tr></table>",
    "choices": [
      "ⓑ, ⓔ",
      "ⓐ, ⓒ, ⓕ",
      "ⓑ, ⓓ, ⓔ",
      "ⓑ, ⓓ, ⓕ",
      "ⓐ, ⓓ, ⓔ"
    ],
    "answer": "③",
    "solution": "각 이차방정식의 근을 조사하면 다음과 같다.\nⓐ $(x + 4)^2 = 0$이므로 중근 $x = -4$를 갖는다.\nⓑ $x = 2$ 또는 $x = -5$로 서로 다른 두 근을 갖는다.\nⓒ $(3x - 2)^2 = 0$이므로 중근 $x = \\dfrac{2}{3}$를 갖는다.\nⓓ 근의 공식에서 $x = \\dfrac{3 \\pm \\sqrt{(-3)^2 - 4 \\cdot 2 \\cdot (-1)}}{4} = \\dfrac{3 \\pm \\sqrt{17}}{4}$이므로 서로 다른 두 근을 갖는다.\nⓔ $(2x - 5)(2x + 5) = 0$이므로 서로 다른 두 근 $x = \\pm \\dfrac{5}{2}$를 갖는다.\nⓕ $x^2 + 4x + 4 = (x + 2)^2 = 0$이므로 중근 $x = -2$를 갖는다.\n따라서 서로 다른 두 근을 갖는 것은 ⓑ, ⓓ, ⓔ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.91,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "인수분해와 근의 공식을 이용한 근의 개수 판별",
    "primaryMethod": "근의 개수 판별",
    "decisiveStep": "각 방정식 풀이 후 중근/두 근 구분",
    "crossConceptKeys": [
      "이차방정식",
      "근의 개수"
    ],
    "conditionKeys": [
      "6개 방정식"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q05",
    "sourceQuestionNo": 5,
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "AB=0 성질과 부등식 조건의 순서쌍",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "AB=0 성질",
      "순서쌍"
    ],
    "content": "등식 $(a + 3)(b - 4) = 0$과 $a + b > 0$을 동시에 만족시키는 순서쌍 $(a, b)$가 될 수 있는 것은 다음 〈보기〉 중 모두 몇 개인가? [4.0점]<br><br>〈보기〉<br>ㄱ. $(-3, 5)$ 　 ㄴ. $(-3, 2)$ 　 ㄷ. $(1, 4)$<br>ㄹ. $(-5, 4)$ 　 ㅁ. $(0, 4)$ 　 ㅂ. $(-3, 4)$",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "④",
    "solution": "$(a + 3)(b - 4) = 0$이 성립하려면 $a = -3$ 또는 $b = 4$여야 하고, 동시에 $a + b > 0$이어야 한다.\nㄱ. $(-3, 5)$: $a = -3$, $-3 + 5 = 2 > 0$ (성립)\nㄴ. $(-3, 2)$: $-3 + 2 = -1 < 0$ (불성립)\nㄷ. $(1, 4)$: $b = 4$, $1 + 4 = 5 > 0$ (성립)\nㄹ. $(-5, 4)$: $-5 + 4 = -1 < 0$ (불성립)\nㅁ. $(0, 4)$: $b = 4$, $0 + 4 = 4 > 0$ (성립)\nㅂ. $(-3, 4)$: $a = -3$, $b = 4$, $-3 + 4 = 1 > 0$ (성립)\n따라서 조건을 만족시키는 순서쌍은 ㄱ, ㄷ, ㅁ, ㅂ의 $4$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "AB=0 조건과 합 부등식을 결합한 순서쌍 판별",
    "primaryMethod": "AB=0 성질",
    "decisiveStep": "a=-3 또는 b=4와 a+b>0 동시 확인",
    "crossConceptKeys": [
      "이차방정식",
      "부등식"
    ],
    "conditionKeys": [
      "AB=0",
      "a+b>0"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q06",
    "sourceQuestionNo": 6,
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "미지수가 포함된 이차방정식의 중근 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근",
      "상수 구하기"
    ],
    "content": "이차방정식 $x^2 - 2(k + 3)x + 8k + 17 = 0$이 중근을 가질 때, 모든 상수 $k$의 값의 합은? [4.0점]",
    "choices": [
      "$-8$",
      "$-4$",
      "$-2$",
      "$2$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$x^2 - 2(k + 3)x + 8k + 17 = 0$의 좌변이 완전제곱식이 되려면 상수항이 일차항 계수의 절반의 제곱과 같아야 한다.\n$8k + 17 = \\{-(k + 3)\\}^2 = k^2 + 6k + 9$\n$k^2 - 2k - 8 = 0 \\implies (k - 4)(k + 2) = 0$\n따라서 $k = 4$ 또는 $k = -2$이므로 모든 상수 $k$의 값의 합은 $4 + (-2) = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "완전제곱식 조건으로 k에 대한 이차방정식 세워 풀기",
    "primaryMethod": "완전제곱식 조건",
    "decisiveStep": "(일차항 계수/2)^2 = 상수항",
    "crossConceptKeys": [
      "이차방정식",
      "중근"
    ],
    "conditionKeys": [
      "일차항 계수 -2(k+3)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q07",
    "sourceQuestionNo": 7,
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "제곱근을 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "제곱근",
      "무리수 근"
    ],
    "content": "이차방정식 $2(x - 4)^2 - 14 = 0$의 해가 $x = a \\pm \\sqrt{b}$일 때, $2a - b$의 값은? (단, $a, b$는 유리수) [4.0점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$2(x - 4)^2 = 14$에서 양변을 $2$로 나누면 $(x - 4)^2 = 7$이다.\n제곱근을 구하면 $x - 4 = \\pm\\sqrt{7}$, 즉 $x = 4 \\pm \\sqrt{7}$이다.\n따라서 $a = 4$, $b = 7$이므로 $2a - b = 2(4) - 7 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "제곱근 풀이 후 계수 비교",
    "primaryMethod": "제곱근 이용 풀이",
    "decisiveStep": "(x-4)^2=7 풀기",
    "crossConceptKeys": [
      "이차방정식",
      "제곱근"
    ],
    "conditionKeys": [
      "2(x-4)^2-14=0"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-033",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q08",
    "sourceQuestionNo": 8,
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "위로 던진 물체의 높이 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "활용",
      "속도와 높이"
    ],
    "content": "지면에서 초속 $40\\text{ m}$로 똑바로 위로 던져 올린 물체의 $t$초 후의 높이를 $h\\text{ m}$라 하면 $h = 40t - 5t^2$인 관계가 성립한다. 이 물체의 높이가 $60\\text{ m}$ 이상인 시간은 모두 몇 초 동안인가? [4.0점]",
    "choices": [
      "$8$초",
      "$7$초",
      "$6$초",
      "$5$초",
      "$4$초"
    ],
    "answer": "⑤",
    "solution": "물체의 높이가 $60\\text{ m}$가 되는 시각을 구하면\n$40t - 5t^2 = 60 \\implies 5t^2 - 40t + 60 = 0 \\implies t^2 - 8t + 12 = 0$\n$(t - 2)(t - 6) = 0$이므로 $t = 2$ 또는 $t = 6$이다.\n따라서 물체는 $2$초 후부터 $6$초 후까지 $60\\text{ m}$ 이상의 높이에 있으므로 구하는 시간은 $6 - 2 = 4$초 동안이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "이차방정식 두 근 사이의 시간 간격 구하기",
    "primaryMethod": "이차방정식 활용",
    "decisiveStep": "h=60이 되는 두 시각의 차 계산",
    "crossConceptKeys": [
      "이차방정식 활용",
      "높이"
    ],
    "conditionKeys": [
      "h=40t-5t^2",
      "h>=60"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-041",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q09",
    "sourceQuestionNo": 9,
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "동차이차식에서 비의 값 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "치환",
      "근의 공식"
    ],
    "content": "$3x^2 - 6xy + y^2 = 0$이 성립할 때, $\\dfrac{x}{y}$의 값은? (단, $x > y > 0$) [5.0점]",
    "choices": [
      "$\\dfrac{3 + \\sqrt{6}}{3}$",
      "$\\dfrac{3 - \\sqrt{6}}{3}$",
      "$\\dfrac{-3 + \\sqrt{6}}{3}$",
      "$3 + \\sqrt{6}$",
      "$\\dfrac{3 + \\sqrt{12}}{3}$"
    ],
    "answer": "①",
    "solution": "$y > 0$이므로 주어진 식의 양변을 $y^2$으로 나누면\n$3\\left(\\dfrac{x}{y}\\right)^2 - 6\\left(\\dfrac{x}{y}\\right) + 1 = 0$\n$\\dfrac{x}{y} = t$로 놓으면 $3t^2 - 6t + 1 = 0$이므로 근의 공식을 이용하면\n$t = \\dfrac{3 \\pm \\sqrt{(-3)^2 - 3 \\cdot 1}}{3} = \\dfrac{3 \\pm \\sqrt{6}}{3}$\n$x > y > 0$에서 $\\dfrac{x}{y} > 1$이어야 하고 $\\dfrac{3 - \\sqrt{6}}{3} < 1$이므로 구하는 값은 $\\dfrac{3 + \\sqrt{6}}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "양변을 y^2으로 나눈 뒤 x/y>1 조건으로 근 선택",
    "primaryMethod": "치환 및 근의 공식",
    "decisiveStep": "y^2으로 나누어 x/y에 대한 이차방정식 풀기",
    "crossConceptKeys": [
      "이차방정식",
      "치환"
    ],
    "conditionKeys": [
      "x>y>0"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q10",
    "sourceQuestionNo": 10,
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차항 계수가 1이 아닌 방정식의 중근",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $9x^2 - 12x + k = 0$이 중근 $x = a$를 가질 때, 상수 $a, k$에 대하여 $k - 3a$의 값은? [5.0점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$9x^2 - 12x + k = 9\\left(x^2 - \\dfrac{4}{3}x\\right) + k = 0$이 중근을 가지려면 괄호 안의 상수항이 $\\left(-\\dfrac{2}{3}\\right)^2 = \\dfrac{4}{9}$이어야 한다.\n즉 $9\\left(x - \\dfrac{2}{3}\\right)^2 = 9x^2 - 12x + 4 = 0$이므로 $k = 4$이고 중근은 $a = \\dfrac{2}{3}$이다.\n따라서 $k - 3a = 4 - 3 \\cdot \\dfrac{2}{3} = 4 - 2 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "최고차항 계수가 9인 이차방정식의 중근과 k 구하기",
    "primaryMethod": "완전제곱식 변형",
    "decisiveStep": "(3x-2)^2=0 꼴과 비교",
    "crossConceptKeys": [
      "이차방정식",
      "중근"
    ],
    "conditionKeys": [
      "9x^2-12x+k=0"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q11",
    "sourceQuestionNo": 11,
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 이차함수 그래프의 폭과 대칭성 비교",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "대칭이동"
    ],
    "content": "다음 중 두 이차함수 $y = 3(x - 1)^2 + 2$, $y = -3x^2 - 4$의 그래프에 대한 설명으로 옳은 것은? [3.0점]",
    "choices": [
      "꼭짓점의 좌표가 서로 같다.",
      "축의 방정식이 서로 같다.",
      "한 그래프를 $x$축에 대하여 대칭이동한 후 평행이동하면 다른 그래프와 완전히 포갤 수 있다.",
      "두 그래프 모두 아래로 볼록하다.",
      "평행이동만으로 두 그래프를 서로 포갤 수 있다."
    ],
    "answer": "③",
    "solution": "두 이차함수의 $x^2$의 계수는 각각 $3$, $-3$으로 절댓값이 $3$으로 같고 부호가 반대이다.\n따라서 그래프의 폭은 같고 볼록한 방향만 반대이므로, 한 그래프를 $x$축에 대하여 대칭이동한 뒤 알맞게 평행이동하면 다른 그래프와 완전히 포개어진다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "x^2 계수의 절댓값과 부호가 그래프의 합동에 미치는 영향",
    "primaryMethod": "그래프 폭과 대칭 비교",
    "decisiveStep": "|a|가 같고 부호가 반대임을 확인",
    "crossConceptKeys": [
      "이차함수",
      "대칭과 평행이동"
    ],
    "conditionKeys": [
      "a=3, a=-3"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 12,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q12",
    "sourceQuestionNo": 12,
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프 개형으로부터 표준형 계수 부호 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "계수의 부호",
      "꼭짓점"
    ],
    "content": "그림은 이차함수 $y = a(x - p)^2 + q$의 그래프이다. 꼭짓점이 제$3$사분면에 있을 때, 다음 설명 중 옳지 않은 것은? [3.0점]",
    "choices": [
      "$a > 0$",
      "$p < 0$",
      "$q < 0$",
      "$x > p$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.",
      "이차방정식 $a(x - p)^2 + q = 0$은 서로 다른 두 근을 갖는다."
    ],
    "answer": "④",
    "solution": "그래프가 아래로 볼록하므로 $a > 0$이고, 꼭짓점 $(p, q)$가 제$3$사분면에 있으므로 $p < 0$, $q < 0$이다.\n아래로 볼록한 포물선의 꼭짓점이 $x$축 아래에 있으므로 $x$축과 서로 다른 두 점에서 만나고, 따라서 $a(x - p)^2 + q = 0$은 서로 다른 두 근을 갖는다.\n한편 $a > 0$이므로 축 $x = p$의 오른쪽인 $x > p$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북영신중_1학기_기말_중3_유사3_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.93,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "그래프 위치에 따른 a, p, q 부호 및 증감 판별",
    "primaryMethod": "표준형 계수 부호 판별",
    "decisiveStep": "아래로 볼록(a>0)이므로 x>p에서 증가",
    "crossConceptKeys": [
      "이차함수",
      "계수 부호"
    ],
    "conditionKeys": [
      "꼭짓점 제3사분면"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_경북영신중_1학기_기말_중3_유사3/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q13",
    "sourceQuestionNo": 13,
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 두 포물선 사이의 수직 선분 길이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "선분의 길이"
    ],
    "content": "그림은 두 이차함수 $y = \\dfrac{1}{3}x^2 + 5$, $y = \\dfrac{1}{3}x^2 - 4$의 그래프를 나타낸 것이다. 두 그래프 위의 같은 $x$좌표를 갖는 두 점 $\\text{A}, \\text{B}$를 이은 선분 $\\text{AB}$의 길이는? [3.0점]",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "①",
    "solution": "두 그래프는 $y = \\dfrac{1}{3}x^2$의 그래프를 $y$축의 방향으로 각각 $5$만큼, $-4$만큼 평행이동한 것이므로, 같은 $x$좌표에 대하여 두 점 $\\text{A}, \\text{B}$의 $y$좌표의 차는 항상 일정하다.\n따라서 $\\overline{\\text{AB}} = 5 - (-4) = 9$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북영신중_1학기_기말_중3_유사3_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "y축 평행이동 거리를 이용한 수직 선분 길이",
    "primaryMethod": "평행이동 거리",
    "decisiveStep": "두 y절편의 차 계산",
    "crossConceptKeys": [
      "이차함수",
      "평행이동"
    ],
    "conditionKeys": [
      "같은 x좌표"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_경북영신중_1학기_기말_중3_유사3/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 14,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q14",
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
    "conceptClusterKey": "그래프에서 일반형 계수 관계식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "표준형",
      "계수 관계"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 그림과 같이 꼭짓점이 $(-1, -4)$이고 점 $(1, 4)$를 지날 때, $a - b + c$의 값은? [4.0점]",
    "choices": [
      "$4$",
      "$2$",
      "$0$",
      "$-2$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "$x = -1$을 대입하면 이차함수의 함숫값이 $a(-1)^2 + b(-1) + c = a - b + c$이다.\n그런데 그래프의 꼭짓점이 $(-1, -4)$이므로 $x = -1$일 때의 함숫값은 $-4$이다.\n따라서 $a - b + c = -4$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북영신중_1학기_기말_중3_유사3_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.91,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "a-b+c가 x=-1에서의 함숫값임을 활용",
    "primaryMethod": "함숫값 해석",
    "decisiveStep": "x=-1 대입 시 y=a-b+c임을 이용",
    "crossConceptKeys": [
      "이차함수",
      "함숫값"
    ],
    "conditionKeys": [
      "꼭짓점 (-1, -4)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_경북영신중_1학기_기말_중3_유사3/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q15",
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
    "conceptClusterKey": "이차함수의 치역 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "치역",
      "최솟값"
    ],
    "content": "이차함수 $y = \\dfrac{1}{3}(x + 5)^2 - 4$의 $y$의 값의 범위는? [4.0점]",
    "choices": [
      "$y \\ge -4$",
      "$y \\le -4$",
      "$y \\ge -5$",
      "$y \\le -5$",
      "$y \\ge 4$"
    ],
    "answer": "①",
    "solution": "$x^2$의 계수가 $\\dfrac{1}{3} > 0$이므로 그래프는 아래로 볼록하고, 꼭짓점 $(-5, -4)$에서 최솟값 $-4$를 갖는다.\n따라서 $y$의 값의 범위는 $y \\ge -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "표준형에서 아래로 볼록일 때 치역 판별",
    "primaryMethod": "치역 판별",
    "decisiveStep": "꼭짓점 y좌표 -4 이상",
    "crossConceptKeys": [
      "이차함수",
      "치역"
    ],
    "conditionKeys": [
      "표준형"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q16",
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
    "conceptClusterKey": "x축과의 두 교점 사이 거리를 이용한 미정계수",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "x축과의 교점",
      "대칭축"
    ],
    "content": "이차함수 $y = x^2 + 6x + k$의 그래프가 $x$축과 만나는 두 점을 각각 $\\text{A}, \\text{B}$라 할 때, $\\overline{\\text{AB}} = 8$이다. 이때 상수 $k$의 값은? [4.0점]",
    "choices": [
      "$-16$",
      "$-7$",
      "$-4$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$y = x^2 + 6x + k = (x + 3)^2 + k - 9$이므로 그래프의 대칭축은 직선 $x = -3$이다.\n두 교점 $\\text{A}, \\text{B}$는 대칭축 $x = -3$으로부터 같은 거리에 있고 $\\overline{\\text{AB}} = 8$이므로, 각 교점의 $x$좌표는 $-3 - 4 = -7$과 $-3 + 4 = 1$이다.\n점 $(1, 0)$을 이차함수 식에 대입하면 $1^2 + 6(1) + k = 0 \\implies k = -7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.91,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "대칭축과 선분 길이로 x절편 좌표를 구해 k 결정",
    "primaryMethod": "대칭성 활용",
    "decisiveStep": "축 x=-3에서 좌우 4만큼 이동해 교점 구하기",
    "crossConceptKeys": [
      "이차함수",
      "대칭축"
    ],
    "conditionKeys": [
      "AB=8"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q17",
    "sourceQuestionNo": 17,
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "증가 구간 조건으로 미정계수와 꼭짓점 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "증가와 감소",
      "꼭짓점"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{2}x^2 + mx - 2m + 3$의 그래프에서 $x$의 값이 증가할 때 $y$의 값도 증가하는 $x$의 값의 범위가 $x < 4$이다. 이 이차함수의 꼭짓점의 좌표는? [4.0점]",
    "choices": [
      "$(4,\\ 3)$",
      "$(4,\\ 11)$",
      "$(-4,\\ 3)$",
      "$(4,\\ -5)$",
      "$(-4,\\ -13)$"
    ],
    "answer": "①",
    "solution": "그래프가 위로 볼록하고 $x < 4$에서 증가하므로 대칭축은 직선 $x = 4$이다.\n$y = -\\dfrac{1}{2}(x^2 - 2mx) - 2m + 3 = -\\dfrac{1}{2}(x - m)^2 + \\dfrac{1}{2}m^2 - 2m + 3$\n축의 방정식이 $x = m = 4$이므로 $m = 4$를 대입하면\n$y = -\\dfrac{1}{2}(x - 4)^2 + \\dfrac{1}{2}(16) - 8 + 3 = -\\dfrac{1}{2}(x - 4)^2 + 3$\n따라서 꼭짓점의 좌표는 $(4, 3)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.91,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "증감 경계로부터 축의 방정식 결정 후 꼭짓점 구하기",
    "primaryMethod": "표준형 변환",
    "decisiveStep": "축 x=m=4 대입 후 꼭짓점 계산",
    "crossConceptKeys": [
      "이차함수",
      "꼭짓점"
    ],
    "conditionKeys": [
      "x<4 증가"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q18",
    "sourceQuestionNo": 18,
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선 위의 세 점으로 이루어진 삼각형 넓이 활용",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "삼각형 넓이",
      "미정계수"
    ],
    "content": "이차함수 $y = a(x - p)^2$의 그래프가 그림과 같고 점 $\\text{A}(-2, 0)$은 이 그래프의 꼭짓점이다. 이차함수 그래프 위의 두 점 $\\text{B}, \\text{C}$의 $y$좌표가 모두 $9$이고 $\\triangle\\text{ABC}$의 넓이가 $27$일 때, 상수 $a, p$에 대하여 $a + p$의 값은? [4.0점]",
    "choices": [
      "$3$",
      "$1$",
      "$0$",
      "$-1$",
      "$-3$"
    ],
    "answer": "④",
    "solution": "꼭짓점 $\\text{A}$의 좌표가 $(-2, 0)$이므로 $p = -2$이다.\n두 점 $\\text{B}, \\text{C}$의 $y$좌표가 $9$이므로 $\\triangle\\text{ABC}$의 높이는 $9$이다.\n넓이가 $27$이므로 $\\dfrac{1}{2} \\times \\overline{\\text{BC}} \\times 9 = 27 \\implies \\overline{\\text{BC}} = 6$이다.\n대칭축 $x = -2$로부터 두 점 $\\text{B}, \\text{C}$까지의 가로 거리가 각각 $3$이므로, 두 점 중 오른쪽 점의 좌표는 $(-2 + 3, 9) = (1, 9)$이다.\n$y = a(x + 2)^2$에 $(1, 9)$를 대입하면 $9 = a(1 + 2)^2 = 9a \\implies a = 1$이다.\n따라서 $a + p = 1 + (-2) = -1$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북영신중_1학기_기말_중3_유사3_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "넓이로 밑변 길이를 구하고 대칭성으로 점 좌표 결정",
    "primaryMethod": "넓이와 대칭성 결합",
    "decisiveStep": "BC=6에서 (1, 9) 구해 a 결정",
    "crossConceptKeys": [
      "이차함수",
      "삼각형 넓이"
    ],
    "conditionKeys": [
      "꼭짓점 (-2,0)",
      "넓이 27"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/17_경북영신중_1학기_기말_중3_유사3/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q19",
    "sourceQuestionNo": 19,
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "특정 사분면을 지나지 않는 그래프 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "사분면",
      "그래프 개형"
    ],
    "content": "다음 이차함수의 그래프 중 제$4$사분면을 지나지 않는 것은? [4.0점]",
    "choices": [
      "$y = -(x + 1)^2 + 3$",
      "$y = (x - 2)^2 - 1$",
      "$y = 2(x + 1)^2 + 3$",
      "$y = -2(x - 1)^2 - 2$",
      "$y = x^2 - 4x + 3$"
    ],
    "answer": "③",
    "solution": "$y = 2(x + 1)^2 + 3$의 그래프는 꼭짓점이 $(-1, 3)$이고 아래로 볼록하므로 모든 실수 $x$에 대하여 $y \\ge 3 > 0$이다. 따라서 제$1$, $2$사분면만 지나고 제$4$사분면을 지나지 않는다.\n나머지 그래프는 각각 $x > 0$에서 $y < 0$인 점(예: $(1, -1)$, $(2, -1)$, $(1, -2)$, $(2, -1)$)을 지나므로 모두 제$4$사분면을 지난다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "꼭짓점과 볼록성으로 제4사분면 통과 여부 판별",
    "primaryMethod": "사분면 판별",
    "decisiveStep": "모든 x에서 y>0인지 확인",
    "crossConceptKeys": [
      "이차함수",
      "사분면"
    ],
    "conditionKeys": [
      "제4사분면 미통과"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q20",
    "sourceQuestionNo": 20,
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 이차함수의 최댓값과 최솟값이 같을 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값과 최솟값",
      "미정계수"
    ],
    "content": "이차함수 $y = ax^2 - 6ax$의 최댓값이 이차함수 $y = x^2 - 6x + 15$의 최솟값과 같을 때, 상수 $a$의 값은? [5.0점]",
    "choices": [
      "$-\\dfrac{3}{2}$",
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{1}{3}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "②",
    "solution": "$y = x^2 - 6x + 15 = (x - 3)^2 + 6$의 최솟값은 $6$이다.\n한편 $y = ax^2 - 6ax = a(x^2 - 6x + 9 - 9) = a(x - 3)^2 - 9a$가 최댓값을 가지려면 $a < 0$이어야 하고, 최댓값은 $-9a$이다.\n$-9a = 6$에서 $a = -\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.91,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "각각 표준형으로 변형해 최솟값과 최댓값 등치",
    "primaryMethod": "표준형 변환",
    "decisiveStep": "최솟값 6과 최댓값 -9a 비교",
    "crossConceptKeys": [
      "이차함수",
      "최댓값과 최솟값"
    ],
    "conditionKeys": [
      "y=ax^2-6ax",
      "y=x^2-6x+15"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q21",
    "sourceQuestionNo": 21,
    "displayNo": "서술형 1)",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 근을 대입한 분수식의 값",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 대입",
      "식의 값"
    ],
    "content": "서술형 1) 이차방정식 $x^2 - 3x - 2 = 0$의 한 근이 $m$일 때, $$\\dfrac{6m}{2 - m^2} + \\dfrac{m^2}{3m + 2}$$ 의 값을 구하는 과정을 서술하여라. [4.0점]",
    "choices": [],
    "answer": "$-1$",
    "solution": "$m$이 이차방정식 $x^2 - 3x - 2 = 0$의 근이므로 $m^2 - 3m - 2 = 0$이고, $m = 0$을 대입하면 $-2 \\neq 0$이므로 $m \\neq 0$이다.\n등식 $m^2 - 3m - 2 = 0$을 변형하면\n$2 - m^2 = -3m$, $3m + 2 = m^2$\n이를 주어진 식에 대입하면\n$\\dfrac{6m}{2 - m^2} + \\dfrac{m^2}{3m + 2} = \\dfrac{6m}{-3m} + \\dfrac{m^2}{m^2} = -2 + 1 = -1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "이차방정식 근 대입 후 분모를 단항식으로 치환",
    "primaryMethod": "근 대입 및 식 변형",
    "decisiveStep": "2-m^2=-3m, 3m+2=m^2 대입",
    "crossConceptKeys": [
      "이차방정식",
      "식의 값"
    ],
    "conditionKeys": [
      "분수식"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q22",
    "sourceQuestionNo": 22,
    "displayNo": "서술형 2)",
    "sourceOrdinal": 22,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형을 표준형으로 고쳐 평행이동량 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "표준형"
    ],
    "content": "서술형 2) 이차함수 $y = 3x^2 - 12x + 7$의 그래프는 $y = 3x^2$의 그래프를 $x$축, $y$축의 방향으로 각각 얼마만큼 평행이동한 것인지 구하여라. [4.0점]",
    "choices": [],
    "answer": "$x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-5$만큼",
    "solution": "주어진 식을 표준형으로 고치면\n$y = 3(x^2 - 4x) + 7 = 3(x^2 - 4x + 4 - 4) + 7 = 3(x - 2)^2 - 12 + 7 = 3(x - 2)^2 - 5$\n따라서 $y = 3x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "일반형 표준형 변환 후 평행이동량 읽기",
    "primaryMethod": "표준형 변환",
    "decisiveStep": "y=3(x-2)^2-5 변형",
    "crossConceptKeys": [
      "이차함수",
      "평행이동"
    ],
    "conditionKeys": [
      "y=3x^2-12x+7"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q23",
    "sourceQuestionNo": 23,
    "displayNo": "서술형 3)",
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식 근의 위치 조건과 부등식",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "인수분해",
      "연립부등식"
    ],
    "content": "서술형 3) $x$에 관한 두 이차방정식\n$$\\begin{aligned} &(x - 3)^2 = 25 - 6x &\\cdots \\text{㉠} \\\\ &x^2 - (5a - 2)x + (6a^2 - 5a + 1) = 0 &\\cdots \\text{㉡} \\end{aligned}$$\n가 있다. ㉡의 두 근이 모두 ㉠의 두 근 사이에 있을 때, 상수 $a$의 값의 범위를 구하여라. [5.0점]",
    "choices": [],
    "answer": "$-1 < a < \\dfrac{5}{3}$",
    "solution": "먼저 ㉠을 풀면\n$x^2 - 6x + 9 = 25 - 6x \\implies x^2 = 16 \\implies x = -4$ 또는 $x = 4$\n다음으로 ㉡의 상수항을 인수분해하면 $6a^2 - 5a + 1 = (2a - 1)(3a - 1)$이므로 ㉡은\n$\\{x - (2a - 1)\\}\\{x - (3a - 1)\\} = 0$\n따라서 ㉡의 두 근은 $x = 2a - 1$ 또는 $x = 3a - 1$이다.\n㉡의 두 근이 모두 $-4$와 $4$ 사이에 있어야 하므로\n$-4 < 2a - 1 < 4 \\implies -3 < 2a < 5 \\implies -\\dfrac{3}{2} < a < \\dfrac{5}{2}$\n$-4 < 3a - 1 < 4 \\implies -3 < 3a < 5 \\implies -1 < a < \\dfrac{5}{3}$\n두 부등식의 공통 범위를 구하면 $-1 < a < \\dfrac{5}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "문자 계수 이차방정식 인수분해 후 연립부등식 풀이",
    "primaryMethod": "문자식 인수분해 및 부등식",
    "decisiveStep": "두 근 2a-1, 3a-1이 -4와 4 사이에 있음",
    "crossConceptKeys": [
      "이차방정식",
      "일차부등식"
    ],
    "conditionKeys": [
      "근의 범위 조건"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q24",
    "sourceQuestionNo": 24,
    "displayNo": "서술형 4)",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "튀어 오른 공의 포물선 궤적과 최고 높이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "활용",
      "단위 변환"
    ],
    "content": "서술형 4) 그림은 두 축의 단위를 모두 $\\text{cm}$로 하여  $180\\text{ cm}$의 높이에서 공을 던졌을 때, 공의 경로를 나타낸 것이다. 공은 던진 위치에서 수평으로 각각 $40\\text{ cm}$, $100\\text{ cm}$ 떨어진 지점에서 바닥에 닿아 튀어 올랐다. 던진 위치에서 $60\\text{ cm}$ 떨어진 곳에서의 공의 높이가 $80\\text{ cm}$일 때, 첫 번째로 바닥에 닿은 뒤 두 번째로 바닥에 닿기까지 공이 포물선을 그리며 움직일 때의 최고 높이는 몇 $\\text{m}$인지 구하여라. [5.0점]",
    "choices": [],
    "answer": "$0.9\\text{ m}$ (또는 $90\\text{ cm}$)",
    "solution": "던진 위치의 바닥을 원점 $(0, 0)$, 수평 거리를 $x\\text{ cm}$, 공의 높이를 $y\\text{ cm}$라 하면, 튀어 오른 공의 궤적은 $x$축과 두 점 $(40, 0)$, $(100, 0)$에서 만나는 포물선이므로\n$y = a(x - 40)(x - 100)$ ($a < 0$)\n이 그래프가 점 $(60, 80)$을 지나므로\n$80 = a(60 - 40)(60 - 100) = -800a \\implies a = -\\dfrac{1}{10}$\n따라서 $y = -\\dfrac{1}{10}(x - 40)(x - 100) = -\\dfrac{1}{10}(x - 70)^2 + 90$이다.\n즉 $x = 70$일 때 최고 높이는 $90\\text{ cm}$이고, 이를 미터($\\text{m}$)로 나타내면 $0.9\\text{ m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북영신중_1학기_기말_중3_유사3_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "좌표계 설정 후 x절편 2개와 한 점으로 최고 높이 구하고 단위 변환",
    "primaryMethod": "좌표 설정 및 x절편형 식",
    "decisiveStep": "y=a(x-40)(x-100)에 (60,80) 대입 후 m 변환",
    "crossConceptKeys": [
      "이차함수 활용",
      "단위 변환"
    ],
    "conditionKeys": [
      "x절편 40, 100",
      "cm->m 변환"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/17_경북영신중_1학기_기말_중3_유사3/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 25,
    "sourceQid": "17_경북영신중_1학기_기말_중3_수학_Q25",
    "sourceQuestionNo": 25,
    "displayNo": "서술형 5)",
    "sourceOrdinal": 25,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최댓값이 음수가 되게 하는 정수 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "정수해"
    ],
    "content": "서술형 5) 이차함수 $y = -x^2 + 6kx - 63$의 최댓값이 음수가 되도록 하는 정수 $k$를 모두 구하여라. [5.0점]",
    "choices": [],
    "answer": "$-2,\\ -1,\\ 0,\\ 1,\\ 2$",
    "solution": "주어진 이차함수를 표준형으로 변형하면\n$y = -(x^2 - 6kx + 9k^2 - 9k^2) - 63 = -(x - 3k)^2 + 9k^2 - 63$\n최댓값은 $9k^2 - 63$이고 이 값이 음수여야 하므로\n$9k^2 - 63 < 0 \\implies k^2 < 7$\n이를 만족시키는 정수 $k$는 $-2, -1, 0, 1, 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "표준형 변형 후 최댓값 < 0 부등식 정수해 구하기",
    "primaryMethod": "표준형 및 제곱 부등식",
    "decisiveStep": "9k^2-63 < 0 만족 정수 찾기",
    "crossConceptKeys": [
      "이차함수",
      "최댓값",
      "부등식"
    ],
    "conditionKeys": [
      "최댓값 음수"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  }
];
