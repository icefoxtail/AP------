window.examTitle = "16_동원중_1학기_기말_중3_유사2";
window.examDisplayTitle = "16_동원중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "16_동원중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/16_동원중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100,
  "generatedAt": "2026-12-05"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "식 정리를 통한 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차방정식의 뜻"
    ],
    "content": "1. 다음 <보기>에서 $x$에 대한 이차방정식인 것을 모두 고른 것은? [3점]\n\n<보기>\nㄱ. $2x^2 - 3x + 5$\nㄴ. $(x - 1)(x + 4) = x^2 + 3$\nㄷ. $x^3 + 2x^2 = x(x^2 - 3)$\nㄹ. $\\dfrac{1}{x^2} + 2x - 1 = 0$\nㅁ. $3x^2 - 1 = (x + 2)(2x - 1)$",
    "choices": [
      "① ㄴ, ㄹ, ㅁ",
      "② ㄴ, ㄷ",
      "③ ㄱ, ㄷ",
      "④ ㄷ, ㅁ",
      "⑤ ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "ㄱ. 등호가 없으므로 방정식이 아니다.\nㄴ. $x^2 + 3x - 4 = x^2 + 3 \\implies 3x - 7 = 0$ (일차방정식)\nㄷ. $x^3 + 2x^2 = x^3 - 3x \\implies 2x^2 + 3x = 0$ (이차방정식)\nㄹ. 분모에 $x^2$이 있으므로 이차방정식이 아니다.\nㅁ. $3x^2 - 1 = 2x^2 + 3x - 2 \\implies x^2 - 3x + 1 = 0$ (이차방정식)\n따라서 $x$에 대한 이차방정식인 것은 ㄷ, ㅁ이므로 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 식을 전개·이항하여 ax^2+bx+c=0 (a!=0) 꼴인지 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "모든 항을 좌변으로 이항하여 최고차항의 차수가 $2$인 다항식 등식인지 확인한다.",
    "decisiveStep": "ㄷ에서 $x^3$이 소거되어 이차식이 남고 ㄴ에서 $x^2$이 소거됨을 구분하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DEFINITION",
      "templateKey": null,
      "why": "단일 선택을 <보기> 복수 판별 조합 형식으로 발전시켰다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          "식 5개"
        ],
        "condition": [
          "이차방정식 모두 고르기"
        ],
        "goal": [
          "이차방정식 조합"
        ],
        "method": [
          "전개 후 이항 정리"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "대입을 통한 이차방정식의 해 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "해의 확인"
    ],
    "content": "2. 다음 중 [  ] 안의 수가 주어진 이차방정식의 해가 아닌 것은? [3점]",
    "choices": [
      "① $x^2 - 9 = 0 \\quad [-3]$",
      "② $3x^2 - 7x + 2 = 0 \\quad [2]$",
      "③ $2x^2 + 3x - 2 = 0 \\quad [-2]$",
      "④ $(2x + 1)(x - 4) = 0 \\quad [1]$",
      "⑤ $(x - 1)^2 = 16 \\quad [5]$"
    ],
    "answer": "④",
    "solution": "각 식의 $x$에 [  ] 안의 수를 대입하면 다음과 같다.\n• $x^2 - 9 = 0$에 $x = -3$ 대입: $(-3)^2 - 9 = 0$ (참)\n• $2x^2 + 3x - 2 = 0$에 $x = -2$ 대입: $2(-2)^2 + 3(-2) - 2 = 8 - 6 - 2 = 0$ (참)\n• $(x - 1)^2 = 16$에 $x = 5$ 대입: $(5 - 1)^2 = 16$ (참)\n• $3x^2 - 7x + 2 = 0$에 $x = 2$ 대입: $3(2)^2 - 7(2) + 2 = 12 - 14 + 2 = 0$ (참)\n• $(2x + 1)(x - 4) = 0$에 $x = 1$ 대입: $(2 + 1)(1 - 4) = 3 \\times (-3) = -9 \\ne 0$ (거짓)\n따라서 해가 아닌 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제시된 수를 각 이차방정식에 대입하여 등식이 성립하지 않는 것을 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "각 선지의 수를 $x$에 대입해 좌변과 우변이 같지 않은 식을 찾는다.",
    "decisiveStep": "$(2x+1)(x-4)=0$에 $x=1$을 대입하면 $-9 \\ne 0$이 됨을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해의 확인"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "해가 되는 것에서 해가 아닌 것 찾기로 발문 조건을 반전했다."
    },
    "crossConceptKeys": [
      "CC_EQUATION_SUBSTITUTION_CHECK"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          "이차방정식과 대입할 수 5쌍"
        ],
        "condition": [
          "해가 아닌 것"
        ],
        "goal": [
          "거짓인 식 선택"
        ],
        "method": [
          "직접 대입"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해된 이차방정식의 두 근의 합",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "인수분해"
    ],
    "content": "3. 다음 이차방정식 중 두 근의 합이 $\\dfrac{5}{2}$인 것은? [4점]",
    "choices": [
      "① $(x + 2)(2x - 1) = 0$",
      "② $(2x - 1)(x - 2) = 0$",
      "③ $(2x - 3)(x + 1) = 0$",
      "④ $x(2x + 5) = 0$",
      "⑤ $(2x + 5)(x - 1) = 0$"
    ],
    "answer": "②",
    "solution": "각 이차방정식의 두 근과 두 근의 합을 구하면 다음과 같다.\n• $x(2x + 5) = 0$: $x = 0$ 또는 $x = -\\dfrac{5}{2} \\implies 0 + \\left(-\\dfrac{5}{2}\\right) = -\\dfrac{5}{2}$\n• $(x + 2)(2x - 1) = 0$: $x = -2$ 또는 $x = \\dfrac{1}{2} \\implies -2 + \\dfrac{1}{2} = -\\dfrac{3}{2}$\n• $(2x + 5)(x - 1) = 0$: $x = -\\dfrac{5}{2}$ 또는 $x = 1 \\implies -\\dfrac{5}{2} + 1 = -\\dfrac{3}{2}$\n• $(2x - 3)(x + 1) = 0$: $x = \\dfrac{3}{2}$ 또는 $x = -1 \\implies \\dfrac{3}{2} + (-1) = \\dfrac{1}{2}$\n• $(2x - 1)(x - 2) = 0$: $x = \\dfrac{1}{2}$ 또는 $x = 2 \\implies \\dfrac{1}{2} + 2 = \\dfrac{5}{2}$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 이차방정식에서 두 근을 구해 합이 5/2인 식을 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "각 식의 두 일차인수를 $0$으로 하는 $x$값을 구한 뒤 더한다.",
    "decisiveStep": "$(2x-1)(x-2)=0$의 두 근 $\\frac{1}{2}$과 $2$의 합이 $\\frac{5}{2}$임을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "두 근의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
      "templateKey": null,
      "why": "두 근의 곱에서 분수 값을 갖는 두 근의 합으로 목표를 전환했다."
    },
    "crossConceptKeys": [
      "CC_ZERO_PRODUCT_PROPERTY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          "인수분해된 이차방정식 5개"
        ],
        "condition": [
          "두 근의 합이 5/2"
        ],
        "goal": [
          "해당 이차방정식"
        ],
        "method": [
          "두 근 구하기 후 덧셈"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "식 정리를 통한 중근 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근"
    ],
    "content": "4. 다음 이차방정식 중 중근을 갖는 것은? [4점]",
    "choices": [
      "① $x(x - 8) = -16$",
      "② $(x + 2)^2 = 4$",
      "③ $4x^2 - 9 = 0$",
      "④ $2x^2 - 4x + 1 = 0$",
      "⑤ $x^2 + 6x = 9$"
    ],
    "answer": "①",
    "solution": "각 이차방정식을 정리하면 다음과 같다.\n• $(x + 2)^2 = 4$: $x + 2 = \\pm 2 \\implies x = 0$ 또는 $x = -4$ (서로 다른 두 근)\n• $4x^2 - 9 = 0$: $(2x + 3)(2x - 3) = 0 \\implies x = \\pm\\dfrac{3}{2}$ (서로 다른 두 근)\n• $x^2 + 6x = 9$: $x^2 + 6x - 9 = 0$ (완전제곱식이 아니므로 서로 다른 두 근)\n• $2x^2 - 4x + 1 = 0$: $x = \\dfrac{4 \\pm \\sqrt{16 - 8}}{4} = \\dfrac{2 \\pm \\sqrt{2}}{2}$ (서로 다른 두 근)\n• $x(x - 8) = -16$: $x^2 - 8x + 16 = 0 \\implies (x - 4)^2 = 0$ (중근 $x = 4$)\n따라서 중근을 갖는 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 이차방정식을 일반형으로 정리해 완전제곱식=0 꼴이 되는지 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "괄호를 전개하고 상수를 이항해 $(\\text{일차식})^2 = 0$ 꼴이 되는 식을 찾는다.",
    "decisiveStep": "$(x+2)^2=4$는 우변이 $0$이 아니어서 중근이 아님을 구분하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "중근 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이항·전개 과정을 추가해 우변이 0이 아닌 완전제곱식 오답을 변별하도록 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          "이차방정식 5개"
        ],
        "condition": [
          "중근을 갖는 것"
        ],
        "goal": [
          "완전제곱식=0 찾기"
        ],
        "method": [
          "이항 정리 후 판별"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근을 이용한 미정계수와 다른 한 근 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "한 근이 주어질 때"
    ],
    "content": "5. 이차방정식 $2x^2 + ax - 15 = 0$의 한 근이 $x = 3$일 때, 상수 $a$와 다른 한 근 $\\beta$에 대하여 $a + \\beta$의 값은? [4점]",
    "choices": [
      "① $-\\dfrac{9}{2}$",
      "② $-\\dfrac{7}{2}$",
      "③ $-\\dfrac{5}{2}$",
      "④ $-\\dfrac{3}{2}$",
      "⑤ $\\dfrac{3}{2}$"
    ],
    "answer": "②",
    "solution": "한 근이 $x = 3$이므로 주어진 방정식에 $x = 3$을 대입하면\n$$2(3)^2 + 3a - 15 = 0 \\implies 18 + 3a - 15 = 0 \\implies 3a = -3 \\implies a = -1$$\n따라서 이차방정식은 $2x^2 - x - 15 = 0$이고, 인수분해하면\n$$(2x + 5)(x - 3) = 0 \\implies x = -\\dfrac{5}{2} \\text{ 또는 } x = 3$$\n그러므로 다른 한 근은 $\\beta = -\\dfrac{5}{2}$이다.\n따라서 $a + \\beta = -1 + \\left(-\\dfrac{5}{2}\\right) = -\\dfrac{7}{2}$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 한 근을 대입해 계수 a를 구한 뒤 인수분해하여 다른 한 근을 찾아 더하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=3$을 대입해 $a=-1$을 구하고 $2x^2-x-15=0$을 인수분해해 $\\beta$를 구한다.",
    "decisiveStep": "$a=-1$과 $\\beta=-\\frac{5}{2}$를 모두 구해 더하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "다른 한 근 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "다른 한 근만 묻던 것을 상수 a와 다른 한 근의 합으로 확장했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          "2x^2+ax-15=0",
          "한 근 x=3"
        ],
        "condition": [
          "다른 한 근 beta"
        ],
        "goal": [
          "a+beta"
        ],
        "method": [
          "대입 후 인수분해"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제곱근을 이용한 이차방정식과 계수 비교",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "제곱근 풀이"
    ],
    "content": "6. 이차방정식 $2(x - a)^2 = 14$의 해가 $x = -4 \\pm \\sqrt{b}$일 때, $a + b$의 값은? (단, $a$, $b$는 상수) [4점]",
    "choices": [
      "① $-11$",
      "② $-7$",
      "③ $-4$",
      "④ $-3$",
      "⑤ $3$"
    ],
    "answer": "⑤",
    "solution": "양변을 $2$로 나누면 $(x - a)^2 = 7$이므로\n$$x - a = \\pm\\sqrt{7} \\implies x = a \\pm \\sqrt{7}$$\n이 해가 $x = -4 \\pm \\sqrt{b}$와 같으므로 $a = -4$, $b = 7$이다.\n따라서 $a + b = -4 + 7 = 3$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 풀이 형태로 정리한 뒤 두 해를 비교해 상수의 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "양변을 $2$로 나눈 뒤 제곱근을 취해 $x = a \\pm \\sqrt{7}$과 비교한다.",
    "decisiveStep": "$(x-a)^2=7$의 해의 상수 부분이 $+a$임을 부호 실수 없이 비교하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "해의 계수 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차항 앞 계수 2를 추가하고 (x-a)^2 꼴과 합 a+b로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          "2(x-a)^2=14",
          "x=-4±sqrt(b)"
        ],
        "condition": [
          "a, b 상수"
        ],
        "goal": [
          "a+b"
        ],
        "method": [
          "양변 나눗셈 후 제곱근 비교"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근이 주어진 이차방정식의 계수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "두 근과 계수"
    ],
    "content": "7. 이차방정식 $-2x^2 + ax + b = 0$의 해가 $x = -\\dfrac{1}{2}$ 또는 $x = 4$일 때, $a - b$의 값은? (단, $a$, $b$는 상수) [4점]",
    "choices": [
      "① $3$",
      "② $4$",
      "③ $7$",
      "④ $11$",
      "⑤ $15$"
    ],
    "answer": "①",
    "solution": "두 근이 $-\\dfrac{1}{2}$, $4$이고 $x^2$의 계수가 $-2$인 이차방정식은\n$$-2\\left(x + \\dfrac{1}{2}\\right)(x - 4) = 0$$\n$$-(2x + 1)(x - 4) = -(2x^2 - 7x - 4) = -2x^2 + 7x + 4 = 0$$\n따라서 $a = 7$, $b = 4$이므로 $a - b = 7 - 4 = 3$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 최고차항 계수와 분수 근이 주어진 이차방정식을 전개해 계수의 차를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$-2(x+\\frac{1}{2})(x-4)=0$을 전개해 $a, b$를 비교한다.",
    "decisiveStep": "부호 $-2$를 빠뜨리지 않고 곱하여 $a=7, b=4$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해가 주어진 이차방정식의 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "최고차항 계수를 음수 -2로, 한 근을 분수로 바꾸고 목표를 a-b로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          "-2x^2+ax+b=0",
          "해 -1/2, 4"
        ],
        "condition": [
          "a, b 상수"
        ],
        "goal": [
          "a-b"
        ],
        "method": [
          "인수분해식 전개 및 계수 비교"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "소수와 분수가 섞인 이차방정식의 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "복잡한 이차방정식"
    ],
    "content": "8. 이차방정식 $0.5x^2 - \\dfrac{1}{4}x - \\dfrac{1}{2} = 0.5x$의 두 근 중 큰 근에서 작은 근을 뺀 값은? [4점]",
    "choices": [
      "① $\\dfrac{1}{2}$",
      "② $\\dfrac{5}{2}$",
      "③ $3$",
      "④ $\\dfrac{7}{2}$",
      "⑤ $\\dfrac{9}{2}$"
    ],
    "answer": "②",
    "solution": "$0.5 = \\dfrac{1}{2}$이므로 양변에 $4$를 곱해 계수를 정수로 바꾸면\n$$2x^2 - x - 2 = 2x \\implies 2x^2 - 3x - 2 = 0$$\n좌변을 인수분해하면 $(2x + 1)(x - 2) = 0$이므로\n$$x = -\\dfrac{1}{2} \\text{ 또는 } x = 2$$\n따라서 큰 근에서 작은 근을 뺀 값은 $2 - \\left(-\\dfrac{1}{2}\\right) = \\dfrac{5}{2}$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수와 소수를 정수 계수로 바꾼 뒤 인수분해하여 두 근의 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "양변에 $4$를 곱해 $2x^2-3x-2=0$으로 정리하고 인수분해한다.",
    "decisiveStep": "두 근 $2$와 $-\\frac{1}{2}$의 차를 부호 실수 없이 계산하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "복잡한 이차방정식",
      "l4": "분수·소수 계수 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분모 4와 소수 0.5를 섞고 두 근의 차를 구하도록 목표를 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          "0.5x^2 - 1/4 x - 1/2 = 0.5x"
        ],
        "condition": [
          "큰 근 - 작은 근"
        ],
        "goal": [
          "두 근의 차"
        ],
        "method": [
          "정수 계수 변환 후 인수분해"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "치환을 이용한 이차방정식과 연립방정식의 결합",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "치환",
      "연립일차방정식"
    ],
    "content": "9. $(x + 2y)^2 - 2x - 4y - 15 = 0$을 만족시키는 두 수 $x$, $y$에 대하여 $x - 2y = 3$일 때, $xy$의 값은? (단, $x + 2y > 0$) [5점]",
    "choices": [
      "① $2$",
      "② $1$",
      "③ $-1$",
      "④ $-2$",
      "⑤ $-4$"
    ],
    "answer": "①",
    "solution": "$-2x - 4y = -2(x + 2y)$이므로 $t = x + 2y$($t > 0$)로 치환하면\n$$t^2 - 2t - 15 = 0 \\implies (t - 5)(t + 3) = 0$$\n$t > 0$이므로 $t = 5$, 즉 $x + 2y = 5$이다.\n이를 $x - 2y = 3$과 연립하여 두 식을 변끼리 더하면\n$$2x = 8 \\implies x = 4$$\n$x = 4$를 대입하면 $4 + 2y = 5 \\implies y = \\dfrac{1}{2}$이다.\n따라서 $xy = 4 \\times \\dfrac{1}{2} = 2$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분 x+2y를 치환해 이차방정식을 푼 뒤 부등식 조건을 거쳐 연립방정식으로 xy를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x+2y=t$로 치환해 $t=5$를 구한 뒤 $x-2y=3$과 연립한다.",
    "decisiveStep": "부등식 $x+2y>0$으로 $-3$을 제외하고 $x+2y=5$를 확정하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "복잡한 이차방정식",
      "l4": "치환과 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "치환 식을 x+2y로 바꾸고 구하는 값을 곱 xy로 전환했다."
    },
    "crossConceptKeys": [
      "CC_SUBSTITUTION_LINEAR_SYSTEM"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          "(x+2y)^2-2x-4y-15=0",
          "x-2y=3"
        ],
        "condition": [
          "x+2y > 0"
        ],
        "goal": [
          "xy"
        ],
        "method": [
          "치환 및 연립방정식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식 적용 및 무리수 해 비교",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식"
    ],
    "content": "10. 이차방정식 $2x^2 - 3x = 4$의 근이 $x = \\dfrac{A \\pm \\sqrt{B}}{4}$일 때, 두 정수 $A$, $B$에 대하여 $B - A$의 값은? [4점]",
    "choices": [
      "① $22$",
      "② $32$",
      "③ $35$",
      "④ $36$",
      "⑤ $38$"
    ],
    "answer": "⑤",
    "solution": "우변의 $4$를 좌변으로 이항하면 $2x^2 - 3x - 4 = 0$이다.\n근의 공식에 $a = 2$, $b = -3$, $c = -4$를 대입하면\n$$x = \\dfrac{-(-3) \\pm \\sqrt{(-3)^2 - 4 \\times 2 \\times (-4)}}{2 \\times 2} = \\dfrac{3 \\pm \\sqrt{9 + 32}}{4} = \\dfrac{3 \\pm \\sqrt{41}}{4}$$\n따라서 $A = 3$, $B = 41$이므로 $B - A = 41 - 3 = 38$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항 후 근의 공식으로 해를 구하고 계수를 비교해 차를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$2x^2-3x-4=0$으로 정리한 뒤 근의 공식에 대입한다.",
    "decisiveStep": "$-4 \\times 2 \\times (-4) = +32$의 부호를 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 공식 계수 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "최고차항 계수를 2로 높이고 이항 단계 및 B-A를 묻는 구조로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          "2x^2-3x=4",
          "x=(A±sqrt(B))/4"
        ],
        "condition": [
          "A, B 정수"
        ],
        "goal": [
          "B-A"
        ],
        "method": [
          "이항 후 근의 공식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "유리수 근을 가질 조건과 자연수 해",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "유리수 근 조건"
    ],
    "content": "11. 이차방정식 $3x^2 - 5x + a - 2 = 0$의 근이 모두 유리수가 되도록 하는 모든 자연수 $a$의 값의 합은? [4점]",
    "choices": [
      "① $2$",
      "② $4$",
      "③ $6$",
      "④ $7$",
      "⑤ $10$"
    ],
    "answer": "③",
    "solution": "근의 공식 $x = \\dfrac{5 \\pm \\sqrt{(-5)^2 - 4 \\times 3 \\times (a - 2)}}{6} = \\dfrac{5 \\pm \\sqrt{49 - 12a}}{6}$에서 근이 모두 유리수가 되려면 근호 안의 수 $49 - 12a$가 $0$ 또는 어떤 정수의 제곱이 되어야 한다.\n$49 - 12a \\ge 0$이므로 가능한 자연수 $a$는 $1, 2, 3, 4$이다.\n• $a = 1$: $49 - 12 = 37$ (제곱수 아님)\n• $a = 2$: $49 - 24 = 25 = 5^2$ (유리수 근)\n• $a = 3$: $49 - 36 = 13$ (제곱수 아님)\n• $a = 4$: $49 - 48 = 1 = 1^2$ (유리수 근)\n따라서 조건을 만족시키는 자연수 $a$는 $2, 4$이므로 구하는 합은 $2 + 4 = 6$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식의 근호 안의 수가 0 또는 제곱수가 되도록 하는 자연수를 모두 찾아 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "근호 안의 식 $49-12a \\ge 0$이 제곱수가 되는 자연수 $a$를 대입해 찾는다.",
    "decisiveStep": "자연수 $a \\in \\{1,2,3,4\\}$ 중 제곱수가 되는 $a=2, 4$를 선별해 더하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "유리수 근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "자연수의 개수에서 모든 자연수의 합으로 목표를 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          "3x^2-5x+a-2=0"
        ],
        "condition": [
          "근이 모두 유리수",
          "a는 자연수"
        ],
        "goal": [
          "모든 자연수 a의 합"
        ],
        "method": [
          "근호 안 제곱수 조건"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "계수를 바꾸어 푼 이차방정식 복원",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "계수 바꾸어 풀기"
    ],
    "content": "12. 이차방정식 $x^2 + kx + (k + 9) = 0$의 일차항의 계수와 상수항을 바꾸어 풀었더니 한 근이 $1$이었다. 이때 처음 이차방정식의 두 근의 곱은? (단, $k$는 상수) [4점]",
    "choices": [
      "① $5$",
      "② $4$",
      "③ $1$",
      "④ $-1$",
      "⑤ $-5$"
    ],
    "answer": "②",
    "solution": "일차항의 계수 $k$와 상수항 $k + 9$를 바꾼 이차방정식은\n$$x^2 + (k + 9)x + k = 0$$\n이 방정식의 한 근이 $x = 1$이므로 대입하면\n$$1^2 + (k + 9)(1) + k = 0 \\implies 2k + 10 = 0 \\implies k = -5$$\n따라서 처음 이차방정식은 $x^2 - 5x + 4 = 0$이다.\n인수분해하면 $(x - 1)(x - 4) = 0$이므로 두 근은 $1$과 $4$이다.\n그러므로 처음 이차방정식의 두 근의 곱은 $1 \\times 4 = 4$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 바꾼 방정식에 한 근을 대입해 k를 구한 뒤 처음 방정식을 풀어 두 근의 곱을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "바꾼 방정식 $x^2+(k+9)x+k=0$에 $x=1$을 대입해 $k=-5$를 구하고 처음 식을 푼다.",
    "decisiveStep": "처음 식 $x^2-5x+4=0$을 복원해 두 근 $1, 4$의 곱을 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "계수를 잘못 보고 푼 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "구하는 목표를 두 근의 합에서 두 근의 곱으로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2+kx+(k+9)=0",
          "바꾼 식의 한 근 1"
        ],
        "condition": [
          "일차항 계수와 상수항 교환"
        ],
        "goal": [
          "처음 식 두 근의 곱"
        ],
        "method": [
          "대입 후 식 복원 및 인수분해"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "수에 관한 이차방정식 세우기",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "식 세우기"
    ],
    "content": "13. 연속하는 두 홀수의 곱이 $143$일 때, 두 홀수 중 작은 수를 $x$라 하여 세운 이차방정식으로 알맞은 것은? [4점]",
    "choices": [
      "① $2x^2 + 2x - 143 = 0$",
      "② $x^2 + 2x + 143 = 0$",
      "③ $x^2 - 2x - 143 = 0$",
      "④ $x^2 + 2x - 143 = 0$",
      "⑤ $x^2 + x - 143 = 0$"
    ],
    "answer": "④",
    "solution": "연속하는 두 홀수 중 작은 수를 $x$라 하면 큰 홀수는 $x + 2$이다.\n두 홀수의 곱이 $143$이므로\n$$x(x + 2) = 143 \\implies x^2 + 2x - 143 = 0$$\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속하는 두 홀수의 조건을 식으로 세워 일반형 이차방정식으로 나타내는 문항이다.",
    "level": "하",
    "primaryMethod": "큰 홀수를 $x+2$로 놓고 $x(x+2)=143$을 정리한다.",
    "decisiveStep": "연속하는 두 홀수의 차가 $2$임을 반영해 $x+2$로 놓는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수 활용",
      "l4": "방정식 세우기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "단일 수 조건에서 연속하는 두 홀수의 곱 조건으로 소재를 변경했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          "연속하는 두 홀수의 곱 143"
        ],
        "condition": [
          "작은 수 x"
        ],
        "goal": [
          "이차방정식 식"
        ],
        "method": [
          "x(x+2)=143 정리"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "똑같이 나누어 주기와 이차방정식 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "나누어 주기"
    ],
    "content": "14. 사탕 $150$개를 학생들에게 남김없이 똑같이 나누어 주려고 한다. 한 학생이 받는 사탕의 수는 전체 학생 수보다 $5$만큼 작다고 할 때, 전체 학생 수는? [4점]",
    "choices": [
      "① $20$명",
      "② $15$명",
      "③ $12$명",
      "④ $10$명",
      "⑤ $6$명"
    ],
    "answer": "②",
    "solution": "전체 학생 수를 $x$명($x > 5$)이라 하면 한 학생이 받는 사탕의 수는 $(x - 5)$개이다.\n사탕의 총개수가 $150$개이므로\n$$x(x - 5) = 150 \\implies x^2 - 5x - 150 = 0$$\n$$(x - 15)(x + 10) = 0$$\n$x > 5$이므로 $x = 15$이다. 따라서 전체 학생 수는 $15$명이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 학생 수를 미지수로 놓고 이차방정식을 세워 푸는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "학생 수 $x$와 1인당 사탕 수 $x-5$의 곱이 $150$임을 이용해 방정식을 푼다.",
    "decisiveStep": "$x=15$가 문제에서 묻는 전체 학생 수임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·생활 활용",
      "l4": "나누어 주기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "1인당 개수에서 전체 학생 수로 구하는 대상을 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          "사탕 150개",
          "1인당 사탕 수 = 학생 수 - 5"
        ],
        "condition": [
          "남김없이 똑같이 배분"
        ],
        "goal": [
          "전체 학생 수"
        ],
        "method": [
          "이차방정식 세우기 및 인수분해"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "일차함수 그래프와 좌표축으로 둘러싸인 넓이 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "일차함수",
      "도형의 넓이"
    ],
    "content": "15. 일차함수 $y = -\\dfrac{a - 1}{3}x + a + 2$의 그래프와 $x$축, $y$축으로 둘러싸인 도형의 넓이가 $24$일 때, 상수 $a$의 값은? (단, $a > 1$이고, $x$절편은 $y$절편보다 크다.) [5점]",
    "choices": [
      "① $2$",
      "② $4$",
      "③ $6$",
      "④ $8$",
      "⑤ $10$"
    ],
    "answer": "①",
    "solution": "$a > 1$이므로 기울기 $-\\dfrac{a - 1}{3} < 0$이고, $y$절편은 $a + 2 > 0$이다.\n$y = 0$을 대입해 $x$절편을 구하면\n$$\\dfrac{a - 1}{3}x = a + 2 \\implies x = \\dfrac{3(a + 2)}{a - 1} > 0$$\n좌표축으로 둘러싸인 직각삼각형의 넓이가 $24$이므로\n$$\\dfrac{1}{2} \\times \\dfrac{3(a + 2)}{a - 1} \\times (a + 2) = 24$$\n$$\\dfrac{(a + 2)^2}{a - 1} = 16 \\implies a^2 + 4a + 4 = 16a - 16$$\n$$a^2 - 12a + 20 = 0 \\implies (a - 2)(a - 10) = 0$$\n• $a = 2$일 때: $y$절편은 $4$, $x$절편은 $\\dfrac{3 \\times 4}{1} = 12$이므로 ($x$절편) $>$ ($y$절편)을 만족한다.\n• $a = 10$일 때: $y$절편은 $12$, $x$절편은 $\\dfrac{3 \\times 12}{9} = 4$이므로 조건에 맞지 않는다.\n따라서 $a = 2$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수의 x절편과 y절편을 미지수로 구해 넓이 방정식을 풀고 절편의 대소 조건으로 유일 해를 판별하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x$절편과 $y$절편을 $a$로 나타낸 뒤 삼각형 넓이 식으로 이차방정식을 풀어 대소 조건을 검증한다.",
    "decisiveStep": "두 해 $a=2, 10$ 중 $x$절편 $> y$절편 조건을 만족하는 $a=2$만 남기는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "일차함수와 이차방정식",
      "l4": "좌표축 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "절편 대소 조건을 반전(x절편 > y절편)해 작은 근이 선택되도록 재설계했다."
    },
    "crossConceptKeys": [
      "CC_LINEAR_INTERCEPT_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-(a-1)/3 x + a + 2",
          "넓이 24"
        ],
        "condition": [
          "a > 1",
          "x절편 > y절편"
        ],
        "goal": [
          "상수 a"
        ],
        "method": [
          "절편 구하기 및 이차방정식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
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
      "이차함수의 뜻"
    ],
    "content": "16. $y$가 $x$에 대한 이차함수인 것을 <보기>에서 모두 고른 것은? [4점]\n\n<보기>\nㄱ. 한 변의 길이가 $x\\text{ cm}$인 정육면체의 겉넓이는 $y\\text{ cm}^2$이다.\nㄴ. 밑면의 반지름의 길이가 $4\\text{ cm}$이고 높이가 $x\\text{ cm}$인 원기둥의 부피는 $y\\text{ cm}^3$이다.\nㄷ. $x$각형의 대각선의 총 개수는 $y$개이다.\nㄹ. 가로의 길이가 $x\\text{ cm}$, 세로의 길이가 $5\\text{ cm}$인 직사각형의 둘레의 길이는 $y\\text{ cm}$이다.",
    "choices": [
      "① ㄱ, ㄷ",
      "② ㄱ, ㄴ, ㄷ",
      "③ ㄴ, ㄷ",
      "④ ㄱ, ㄴ",
      "⑤ ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "각 문장에서 $x$와 $y$ 사이의 관계식을 세우면 다음과 같다.\nㄱ. $y = 6x^2$ (이차함수)\nㄴ. $y = \\pi \\times 4^2 \\times x = 16\\pi x$ (일차함수)\nㄷ. $y = \\dfrac{x(x - 3)}{2} = \\dfrac{1}{2}x^2 - \\dfrac{3}{2}x$ (이차함수)\nㄹ. $y = 2(x + 5) = 2x + 10$ (일차함수)\n따라서 $y$가 $x$에 대한 이차함수인 것은 ㄱ, ㄷ이므로 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형과 기하 공식을 y=f(x)로 세워 이차함수 여부를 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "각 보기의 공식을 $x$에 대한 식으로 세워 최고차수가 $2$인 다항식인지 확인한다.",
    "decisiveStep": "정육면체 겉넓이 $6x^2$과 다각형 대각선 개수 $\\frac{x(x-3)}{2}$이 이차식임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 뜻",
      "l4": "문장에서 이차함수 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "정육면체 겉넓이, 원기둥 부피, 대각선 개수 등 새로운 도형 소재로 교체했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          "문장 4개"
        ],
        "condition": [
          "이차함수 모두 고르기"
        ],
        "goal": [
          "이차함수 조합"
        ],
        "method": [
          "관계식 작성 후 차수 판별"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax² 그래프가 지나는 두 점",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "y=ax² 그래프"
    ],
    "content": "17. 이차함수 $y = ax^2$의 그래프가 두 점 $(-2, -8)$과 $(b, -18)$을 지날 때, $a + b$의 값은? (단, $b > 0$) [4점]",
    "choices": [
      "① $-5$",
      "② $-3$",
      "③ $-1$",
      "④ $1$",
      "⑤ $5$"
    ],
    "answer": "④",
    "solution": "점 $(-2, -8)$을 $y = ax^2$에 대입하면\n$$-8 = a(-2)^2 = 4a \\implies a = -2$$\n따라서 이차함수의 식은 $y = -2x^2$이다.\n점 $(b, -18)$을 대입하면\n$$-18 = -2b^2 \\implies b^2 = 9$$\n$b > 0$이므로 $b = 3$이다.\n그러므로 $a + b = -2 + 3 = 1$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지나는 한 점으로 a를 구한 뒤 다른 점의 x좌표 b를 양수 조건으로 구해 더하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(-2, -8)$을 대입해 $a=-2$를 구하고 $(b, -18)$에서 $b>0$을 찾는다.",
    "decisiveStep": "$b^2=9$에서 $b>0$ 조건으로 $b=3$을 확정하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프가 지나는 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "미지수 b의 위치를 y좌표에서 x좌표로 옮기고 b>0 조건을 추가했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          "y=ax^2",
          "점 (-2, -8), (b, -18)"
        ],
        "condition": [
          "b > 0"
        ],
        "goal": [
          "a+b"
        ],
        "method": [
          "좌표 대입"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "특정 구간에서 이차함수의 증가·감소",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "증가와 감소"
    ],
    "content": "18. $x < 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소하는 함수를 <보기>에서 모두 고른 것은? [4점]\n\n<보기>\nㄱ. $y = 2x^2 - 3$\nㄴ. $y = -x^2 + 4$\nㄷ. $y = 3(x + 1)^2 - 2$\nㄹ. $y = \\dfrac{1}{2}(x - 2)^2 + 1$",
    "choices": [
      "① ㄷ, ㄹ",
      "② ㄱ, ㄴ",
      "③ ㄱ, ㄷ",
      "④ ㄱ, ㄹ",
      "⑤ ㄴ, ㄹ"
    ],
    "answer": "④",
    "solution": "각 이차함수의 볼록 방향과 축의 방정식을 확인하면 다음과 같다.\nㄱ. 아래로 볼록하고 축이 $x = 0$이므로 $x < 0$일 때 $x$가 증가하면 $y$는 감소한다. (참)\nㄴ. 위로 볼록하고 축이 $x = 0$이므로 $x < 0$일 때 $x$가 증가하면 $y$도 증가한다. (거짓)\nㄷ. 아래로 볼록하고 축이 $x = -1$이므로 $-1 < x < 0$에서 $x$가 증가하면 $y$도 증가한다. (거짓)\nㄹ. 아래로 볼록하고 축이 $x = 2$이므로 $x < 2$에서 $x$가 증가하면 $y$는 감소한다. 특히 $x < 0$에서도 감소한다. (참)\n따라서 조건을 만족시키는 것은 ㄱ, ㄹ이므로 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "볼록 방향과 대칭축의 위치를 파악해 x<0 전체에서 감소하는 함수를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "아래로 볼록($a>0$)이면서 축 $x=p$가 $p \\ge 0$인 함수를 찾는다.",
    "decisiveStep": "축이 $x=2$인 ㄹ은 $x<0$이 $x<2$에 포함되어 감소 구간임이 성립함을 판단하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "증가·감소 구간"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x>0 증가 조건을 x<0 감소 조건으로 방향과 구간을 모두 반전했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          "이차함수 4개"
        ],
        "condition": [
          "x<0에서 x 증가 시 y 감소"
        ],
        "goal": [
          "해당 함수 조합"
        ],
        "method": [
          "볼록 방향과 축 비교"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프의 폭 비교",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 폭"
    ],
    "content": "19. 다음 이차함수 중 그래프의 폭이 가장 넓은 것은? [3점]",
    "choices": [
      "① $y = \\dfrac{1}{2}(x + 3)^2 - 1$",
      "② $y = -5x^2 - 2$",
      "③ $y = 2(x - 1)^2$",
      "④ $y = -\\dfrac{3}{4}x^2$",
      "⑤ $y = -\\dfrac{1}{3}x^2 + 4$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = a(x - p)^2 + q$의 그래프의 폭은 $|a|$의 값이 작을수록 넓어진다.\n각 식의 $x^2$의 계수 $a$의 절댓값은 다음과 같다.\n• $y = \\dfrac{1}{2}(x + 3)^2 - 1 \\implies |a| = \\dfrac{1}{2}$\n• $y = -\\dfrac{1}{3}x^2 + 4 \\implies |a| = \\dfrac{1}{3}$\n• $y = -\\dfrac{3}{4}x^2 \\implies |a| = \\dfrac{3}{4}$\n• $y = 2(x - 1)^2 \\implies |a| = 2$\n• $y = -5x^2 - 2 \\implies |a| = 5$\n이 중 $|a|$가 가장 작은 것은 $\\dfrac{1}{3}$이므로 그래프의 폭이 가장 넓은 것은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수의 절댓값이 작을수록 포물선의 폭이 넓어짐을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 이차함수의 $|a|$를 비교해 가장 작은 값을 찾는다.",
    "decisiveStep": "부호와 평행이동에 무관하게 $|a|$의 크기만 비교하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "가장 좁은 것에서 가장 넓은 것 찾기로 목표를 반전했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          "이차함수 5개"
        ],
        "condition": [
          "폭이 가장 넓은 것"
        ],
        "goal": [
          "|a|가 가장 작은 식"
        ],
        "method": [
          "계수 절댓값 비교"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "계수의 부호와 표준형 그래프의 개형",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 개형"
    ],
    "content": "20. $a > 0$, $p < 0$, $q < 0$일 때, 이차함수 $y = a(x - p)^2 + q$의 그래프에 대한 설명으로 알맞은 것은? [4점]",
    "choices": [
      "① 아래로 볼록하고, 꼭짓점이 제$4$사분면 위에 있다.",
      "② 위로 볼록하고, 꼭짓점이 제$2$사분면 위에 있다.",
      "③ 아래로 볼록하고, 꼭짓점이 제$3$사분면 위에 있다.",
      "④ 아래로 볼록하고, 꼭짓점이 제$2$사분면 위에 있다.",
      "⑤ 위로 볼록하고, 꼭짓점이 제$3$사분면 위에 있다."
    ],
    "answer": "③",
    "solution": "$a > 0$이므로 포물선은 아래로 볼록하다.\n또 꼭짓점의 좌표는 $(p, q)$이고, $p < 0$, $q < 0$이므로 꼭짓점은 제$3$사분면 위에 있다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a, p, q의 부호로부터 볼록 방향과 꼭짓점이 속한 사분면을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "$a>0$이면 아래로 볼록, 꼭짓점 $(p,q)$의 부호로 사분면을 정한다.",
    "decisiveStep": "$(p, q)$가 모두 음수이므로 제3사분면에 놓임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "부호와 그래프 개형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "부호 조합을 a>0, p<0, q<0으로 바꾸고 텍스트 기반 개형 선지로 명확히 구성했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          "y=a(x-p)^2+q",
          "a>0, p<0, q<0"
        ],
        "condition": [
          "그래프 개형"
        ],
        "goal": [
          "볼록 방향 및 꼭짓점 사분면"
        ],
        "method": [
          "부호 해석"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 이차함수 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동과 성질"
    ],
    "content": "21. 이차함수 $y = -2x^2$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $-4$만큼 평행이동한 이차함수의 그래프에 대한 설명으로 옳지 않은 것은? [4점]",
    "choices": [
      "① 그래프는 $y = -2x^2$의 그래프와 폭이 같다.",
      "② 축의 방정식은 $x = -3$이다.",
      "③ 그래프의 모양은 위로 볼록하다.",
      "④ 꼭짓점의 좌표는 $(-3, -4)$이다.",
      "⑤ 제$2$사분면을 지난다."
    ],
    "answer": "⑤",
    "solution": "평행이동한 이차함수의 식은 $y = -2(x + 3)^2 - 4$이다.\n• 축의 방정식은 $x = -3$이다. (옳다)\n• 꼭짓점의 좌표는 $(-3, -4)$이다. (옳다)\n• $x^2$의 계수가 $-2 < 0$이므로 위로 볼록하다. (옳다)\n• 평행이동해도 $|a| = 2$가 같으므로 $y = -2x^2$과 폭이 같다. (옳다)\n• 꼭짓점 $(-3, -4)$에서 위로 볼록하므로 그래프 전체가 $y \\le -4 < 0$인 영역에 놓인다. 따라서 제$3$, $4$사분면만 지나고 제$2$사분면은 지나지 않는다. (옳지 않다)\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 후 꼭짓점의 y좌표가 음수이고 위로 볼록일 때 지나는 사분면을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동한 식을 세워 꼭짓점과 최댓값($-4 < 0$)을 이용해 지나는 사분면을 확인한다.",
    "decisiveStep": "그래프의 모든 점의 $y$좌표가 $-4$ 이하이므로 제1, 2사분면을 지나지 않음을 판별하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "평행이동 후 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "옳은 것 고르기에서 옳지 않은 것 고르기로 전환하고 위로 볼록 사분면 조건을 결합했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-2x^2",
          "x축 -3, y축 -4 평행이동"
        ],
        "condition": [
          "옳지 않은 설명"
        ],
        "goal": [
          "거짓인 선지"
        ],
        "method": [
          "평행이동 식 작성 후 성질 판별"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 평행이동과 y절편 일치 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "y절편"
    ],
    "content": "22. 이차함수 $y = -2(x - 5)^2 + 3$의 그래프의 $y$절편과 이 그래프를 $x$축의 방향으로 $p$만큼 평행이동한 그래프의 $y$절편이 서로 같을 때, 상수 $p$의 값은? (단, $p \\ne 0$) [4점]",
    "choices": [
      "① $-20$",
      "② $-15$",
      "③ $-10$",
      "④ $-8$",
      "⑤ $-5$"
    ],
    "answer": "③",
    "solution": "원래 그래프의 $y$절편은 $x = 0$일 때 $y = -2(-5)^2 + 3 = -47$이다.\n$x$축의 방향으로 $p$만큼 평행이동한 그래프의 식은\n$$y = -2(x - 5 - p)^2 + 3$$\n이 그래프의 $y$절편도 $-47$이므로 $x = 0$을 대입하면\n$$-2(-5 - p)^2 + 3 = -47 \\implies (p + 5)^2 = 25$$\n$$p + 5 = \\pm 5 \\implies p = 0 \\text{ 또는 } p = -10$$\n$p \\ne 0$이므로 $p = -10$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 전후의 y절편이 같음을 이용해 이동 거리 p를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 식에 $x=0$을 대입한 값을 같다고 놓고 $p \\ne 0$인 해를 구한다.",
    "decisiveStep": "$(p+5)^2=25$에서 $p=0$을 제외하고 $p=-10$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "평행이동과 절편"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상수항 +3이 포함된 완전제곱식으로 확장하고 수치를 교체했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_22",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-2(x-5)^2+3",
          "x축 p 이동"
        ],
        "condition": [
          "y절편 일치",
          "p != 0"
        ],
        "goal": [
          "상수 p"
        ],
        "method": [
          "x=0 대입 후 방정식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y축 평행이동과 지나는 점의 좌표",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동"
    ],
    "content": "23. 이차함수 $y = -\\dfrac{2}{5}x^2$의 그래프를 $y$축의 방향으로 $7$만큼 평행이동한 그래프가 점 $(-5, k)$를 지날 때, $k$의 값은? [4점]",
    "choices": [
      "① $-3$",
      "② $-7$",
      "③ $-10$",
      "④ $-17$",
      "⑤ $-20$"
    ],
    "answer": "①",
    "solution": "$y = -\\dfrac{2}{5}x^2$의 그래프를 $y$축의 방향으로 $7$만큼 평행이동한 그래프의 식은\n$$y = -\\dfrac{2}{5}x^2 + 7$$\n이 그래프가 점 $(-5, k)$를 지나므로 대입하면\n$$k = -\\dfrac{2}{5}(-5)^2 + 7 = -\\dfrac{2}{5} \\times 25 + 7 = -10 + 7 = -3$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y축 평행이동 식을 세운 뒤 지나는 점의 좌표를 대입해 k를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$y = -\\frac{2}{5}x^2+7$에 $(-5, k)$를 대입한다.",
    "decisiveStep": "$(-5)^2 = 25$의 부호를 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+q의 그래프",
      "l4": "평행이동과 함숫값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음수 분수 계수와 음수 x좌표 대입으로 수치를 전면 교체했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_23",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-2/5 x^2",
          "y축 +7 이동",
          "점 (-5, k)"
        ],
        "condition": [
          "그래프 위의 점"
        ],
        "goal": [
          "k"
        ],
        "method": [
          "식 작성 후 대입"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 4.0,
    "solutionImage": "assets/images/16_동원중_1학기_기말_중3_유사2/q24-solution.svg",
    "solutionImageSize": "full",
    "solutionImageAlt": "같은 크기의 직사각형 두 개를 비교한다. 첫 그림의 색칠한 부분을 위아래로 뒤집으면 둘째 그림 직사각형의 색칠하지 않은 부분이 된다.",
    "solutionImageCaption": "가로 8, 세로 4인 같은 직사각형입니다. 첫 그림의 색칠한 부분을 위아래로 뒤집으면 둘째 그림의 색칠하지 않은 부분이 됩니다.",
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선의 대칭성과 등적변형을 이용한 도형의 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 대칭성",
      "도형의 넓이"
    ],
    "content": "24. 이차함수 $y = \\dfrac{1}{4}x^2 - 4$의 그래프와 $x$축으로 둘러싸인 도형의 넓이가 $\\dfrac{64}{3}$일 때, 이차함수 $y = -\\dfrac{1}{4}x^2$의 그래프와 두 직선 $x = -4$, $x = 4$ 및 $x$축으로 둘러싸인 도형의 넓이는? [4점]",
    "choices": [
      "① $8$",
      "② $\\dfrac{28}{3}$",
      "③ $\\dfrac{32}{3}$",
      "④ $12$",
      "⑤ $\\dfrac{40}{3}$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = \\dfrac{1}{4}x^2 - 4$의 그래프에서 $x$축과의 교점은 $\\dfrac{1}{4}x^2 - 4 = 0 \\implies x = \\pm 4$이므로 $(-4, 0)$, $(4, 0)$이고 꼭짓점은 $(0, -4)$이다.\n네 점 $(-4, 0)$, $(4, 0)$, $(4, -4)$, $(-4, -4)$를 꼭짓점으로 하는 직사각형의 넓이는 $8 \\times 4 = 32$이다.\n한편, $y = -\\dfrac{1}{4}x^2$의 그래프는 $y = \\dfrac{1}{4}x^2 - 4$의 그래프와 폭이 같고 위아래가 뒤집힌 모양이므로, $y = -\\dfrac{1}{4}x^2$과 $x = -4$, $x = 4$, $x$축으로 둘러싸인 도형은 위 직사각형에서 $y = \\dfrac{1}{4}x^2 - 4$와 $x$축으로 둘러싸인 부분을 제외한 영역과 넓이가 같다.\n따라서 구하는 넓이는\n$$32 - \\dfrac{64}{3} = \\dfrac{96}{3} - \\dfrac{64}{3} = \\dfrac{32}{3}$$\n정답은 ③이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -5,
        5
      ],
      "yRange": [
        -5,
        2
      ],
      "curves": [
        {
          "expr": "0.25*x^2 - 4",
          "label": "y = (1/4)x^2 - 4"
        },
        {
          "expr": "-0.25*x^2",
          "label": "y = -(1/4)x^2"
        }
      ],
      "verticalLines": [
        -4,
        4
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "폭이 같은 두 포물선의 대칭성과 합동 관계를 이용해 외접 직사각형에서 주어진 넓이를 빼어 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "직사각형 넓이 $8\\times 4 = 32$에서 주어진 포물선 영역 넓이 $\\frac{64}{3}$을 뺀다.",
    "decisiveStep": "두 포물선의 $|a|=\\frac{1}{4}$이 같으므로 곡선 영역이 서로 합동임을 파악하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 대칭성",
      "l4": "등적변형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "계수를 1/4로 바꾸어 가로 8, 세로 4 직사각형의 등적변형 문제로 재구성했다."
    },
    "crossConceptKeys": [
      "CC_PARABOLA_AREA_COMPLEMENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_24",
      "format": "객관식",
      "slots": {
        "given": [
          "y=1/4 x^2 - 4 넓이 64/3",
          "y=-1/4 x^2, x=±4"
        ],
        "condition": [
          "두 곡선의 폭 일치"
        ],
        "goal": [
          "둘러싸인 도형의 넓이"
        ],
        "method": [
          "직사각형 넓이 - 주어진 넓이"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점의 직선 위 조건과 사분면 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점의 위치",
      "일차함수"
    ],
    "content": "25. 이차함수 $y = 3(x - a)^2 + a^2 + 3a - 4$의 그래프의 꼭짓점이 일차함수 $y = -x + 8$의 그래프 위에 있고 제$2$사분면 위에 있을 때, 이 꼭짓점의 좌표는? (단, $a$는 상수) [5점]",
    "choices": [
      "① $(-2, 10)$",
      "② $(2, 6)$",
      "③ $(-6, 2)$",
      "④ $(6, 2)$",
      "⑤ $(-6, 14)$"
    ],
    "answer": "⑤",
    "solution": "주어진 이차함수의 꼭짓점의 좌표는 $(a,\\ a^2 + 3a - 4)$이다.\n이 꼭짓점이 직선 $y = -x + 8$ 위에 있으므로 대입하면\n$$a^2 + 3a - 4 = -a + 8 \\implies a^2 + 4a - 12 = 0$$\n$$(a + 6)(a - 2) = 0 \\implies a = -6 \\text{ 또는 } a = 2$$\n꼭짓점이 제$2$사분면 위에 있으려면 $x$좌표가 음수, $y$좌표가 양수여야 하므로 $a < 0$이다.\n따라서 $a = -6$이고, 이때 꼭짓점의 $y$좌표는 $-(-6) + 8 = 14 > 0$이다.\n그러므로 구하는 꼭짓점의 좌표는 $(-6, 14)$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에서 꼭짓점을 문자로 나타낸 뒤 직선 식에 대입해 이차방정식을 풀고 제2사분면 조건을 적용하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "꼭짓점 $(a, a^2+3a-4)$를 $y=-x+8$에 대입해 $a$를 구하고 제2사분면($x<0, y>0$) 조건으로 선별한다.",
    "decisiveStep": "두 해 $a=-6, 2$ 중 제2사분면 조건 $a<0$을 만족하는 $a=-6$만 택하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "꼭짓점과 일차함수의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음의 기울기 직선과 제2사분면 조건으로 방향과 사분면을 전면 전환했다."
    },
    "crossConceptKeys": [
      "CC_VERTEX_ON_LINE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_DW_1F_U2_25",
      "format": "객관식",
      "slots": {
        "given": [
          "y=3(x-a)^2+a^2+3a-4",
          "직선 y=-x+8"
        ],
        "condition": [
          "꼭짓점 제2사분면"
        ],
        "goal": [
          "꼭짓점의 좌표"
        ],
        "method": [
          "대입 후 이차방정식 및 사분면 판별"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
