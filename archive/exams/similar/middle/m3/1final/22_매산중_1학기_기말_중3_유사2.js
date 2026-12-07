/* 2022학년도 매산중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "22_매산중_1학기_기말_중3_유사2";
window.examDisplayTitle = "22_매산중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "22_매산중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/22_매산중_1학기_기말_중3_기출.js",
  examFolder: "1final",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 24,
  totalScore: 100,
  generatedAt: "2026-12-03"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "분배법칙과 동류항 정리",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "다항식의 전개",
      "분배법칙"
    ],
    "content": "$-2a(3a - 4b) + 5ab$를 바르게 전개하여 간단히 한 식은? [3점]",
    "choices": [
      "$-6a^2 - 3ab$",
      "$-6a^2 + 3ab$",
      "$6a^2 + 13ab$",
      "$-6a^2 - 13ab$",
      "$-6a^2 + 13ab$"
    ],
    "answer": "⑤",
    "solution": "$-2a(3a - 4b) + 5ab = -6a^2 + 8ab + 5ab = -6a^2 + 13ab$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 단항식을 분배법칙으로 전개한 뒤 동류항을 정리하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$-2a$를 각 항에 곱하고 $ab$항을 모은다.",
    "decisiveStep": "$-2a \\times (-4b) = +8ab$의 부호를 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "단항식 분배 전개"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "-2a(3a-4b)+5ab"
          }
        ],
        "goal": [
          {
            "term": "전개식"
          }
        ],
        "method": [
          {
            "term": "분배법칙·동류항"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_MULTIPLICATION_EXPANSION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "인수분해된 두 다항식의 전개와 차",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "다항식의 전개",
      "다항식의 뺄셈"
    ],
    "content": "다항식 $A$를 인수분해하면 $2x(3x - 5)$이고, 다항식 $B$를 인수분해하면 $(2x - 1)(x + 4)$일 때, $A - B$를 간단히 한 식은? [4점]",
    "choices": [
      "$4x^2 - 17x + 4$",
      "$4x^2 - 3x + 4$",
      "$4x^2 - 17x - 4$",
      "$8x^2 - 3x - 4$",
      "$4x^2 + 17x + 4$"
    ],
    "answer": "①",
    "solution": "$A = 2x(3x - 5) = 6x^2 - 10x$\n$B = (2x - 1)(x + 4) = 2x^2 + 7x - 4$\n따라서 $A - B = (6x^2 - 10x) - (2x^2 + 7x - 4) = 4x^2 - 17x + 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 두 다항식을 각각 전개하여 뺄셈을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$A$와 $B$를 전개한 뒤 괄호를 풀어 동류항끼리 뺀다.",
    "decisiveStep": "$-(2x^2 + 7x - 4)$의 부호를 모두 반대로 바꾸어 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "인수분해식 전개 후 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "A=2x(3x-5)"
          },
          {
            "term": "B=(2x-1)(x+4)"
          }
        ],
        "goal": [
          {
            "term": "A-B"
          }
        ],
        "method": [
          {
            "term": "전개·뺄셈"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_MULTIPLICATION_EXPANSION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "다항식의 인수 판별",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수의 뜻",
      "보기형"
    ],
    "content": "다음 〈보기〉 중 다항식 $2x(x - 3)(x + 5)$의 인수인 것만을 있는 대로 고른 것은? [4점]\n\n〈보기〉\nㄱ. $x - 3$\nㄴ. $2x + 10$\nㄷ. $x + 3$\nㄹ. $x^2 + 2x - 15$",
    "choices": [
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "$2x(x - 3)(x + 5)$의 인수는 $2, x, x - 3, x + 5$ 및 이들의 곱으로 이루어진 식이다.\n- ㄱ. $x - 3$ (인수)\n- ㄴ. $2x + 10 = 2(x + 5)$ (인수)\n- ㄷ. $x + 3$ (인수가 아님)\n- ㄹ. $x^2 + 2x - 15 = (x - 3)(x + 5)$ (인수)\n따라서 인수인 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수배 또는 두 일차식의 곱으로 표현된 식이 주어진 다항식의 인수인지 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "보기의 각 식을 인수분해하여 원래 식의 인수들의 곱으로 나타나는지 확인한다.",
    "decisiveStep": "ㄴ $2(x+5)$와 ㄹ $(x-3)(x+5)$가 모두 인수임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "다항식의 인수 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x(x-3)(x+5)"
          }
        ],
        "goal": [
          {
            "term": "인수인것"
          }
        ],
        "method": [
          {
            "term": "인수분해대조"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_FACTOR_IDENTIFY"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 계수 비교",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "계수 비교"
    ],
    "content": "다항식 $2x^2 + ax - 15$를 인수분해하면 $(2x + b)(x - 5)$일 때, 상수 $a, b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$-10$",
      "$-4$",
      "$-3$",
      "$4$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$(2x + b)(x - 5) = 2x^2 + (b - 10)x - 5b$이므로\n$-5b = -15 \\implies b = 3$\n$a = b - 10 = 3 - 10 = -7$\n따라서 $a + b = -7 + 3 = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $2$인 이차식의 인수분해 결과를 전개하여 계수를 비교하는 문항이다.",
    "level": "하",
    "primaryMethod": "우변을 전개해 상수항으로 $b$를 구하고 일차항 계수 $a$를 구한다.",
    "decisiveStep": "$-5b=-15$에서 $b=3$을 구한 뒤 $a=3-10=-7$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "인수분해 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+ax-15=(2x+b)(x-5)"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "전개·계수비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_COEFFICIENT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수로 묶은 뒤 합차 공식",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "합차 공식",
      "공통인수"
    ],
    "content": "다항식 $3x^2 - 75y^2$을 바르게 인수분해한 것은? [4점]",
    "choices": [
      "$3(x - 5y)^2$",
      "$(3x + 5y)(x - 5y)$",
      "$3(x + 5y)(x - 5y)$",
      "$3(x + 25y)(x - 25y)$",
      "$(x + 5y)(3x - 5y)$"
    ],
    "answer": "③",
    "solution": "공통인수 $3$으로 묶은 뒤 합차 공식을 적용하면\n$3x^2 - 75y^2 = 3(x^2 - 25y^2) = 3(x + 5y)(x - 5y)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $3$을 먼저 묶어낸 후 제곱의 차를 인수분해하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "공통인수 $3$으로 묶어 $x^2 - 25y^2$을 만든 뒤 합차 공식을 적용한다.",
    "decisiveStep": "$25y^2 = (5y)^2$임을 확인해 $3(x+5y)(x-5y)$로 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "공통인수와 합차 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-75y^2"
          }
        ],
        "goal": [
          {
            "term": "인수분해식"
          }
        ],
        "method": [
          {
            "term": "공통인수·합차"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_DIFFERENCE_OF_SQUARES_CHAIN"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 판별",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "완전제곱식",
      "인수분해"
    ],
    "content": "다음 중 일차식의 제곱, 즉 완전제곱식인 것은? [3점]",
    "choices": [
      "$(x + 2)(x - 2)$",
      "$4x^2 - 12x + 9$",
      "$x^2 + 6x - 9$",
      "$9x^2 + 6x + 4$",
      "$(x - 1)(x + 3) + 2$"
    ],
    "answer": "②",
    "solution": "- $(x + 2)(x - 2) = x^2 - 4$: 제곱의 차로 완전제곱식이 아니다.\n- $4x^2 - 12x + 9 = (2x - 3)^2$: 일차식 $2x - 3$의 제곱이므로 완전제곱식이다.\n- $x^2 + 6x - 9$: 상수항의 부호가 음수이므로 완전제곱식이 아니다.\n- $9x^2 + 6x + 4$: $2 \\times 3x \\times 2 = 12x \\ne 6x$이므로 완전제곱식이 아니다.\n- $(x - 1)(x + 3) + 2 = x^2 + 2x - 1$: 완전제곱식이 아니다.\n따라서 완전제곱식인 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항의 부호와 가운데 항의 계수 조건을 확인해 완전제곱식을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$A^2 \\pm 2AB + B^2$ 꼴이 되는 식을 찾는다.",
    "decisiveStep": "$4x^2 - 12x + 9 = (2x - 3)^2$임을 확인하고 다른 오답들의 부호·계수 함정을 피하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "완전제곱식 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개다항식"
          }
        ],
        "goal": [
          {
            "term": "완전제곱식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_PERFECT_SQUARE_CONDITION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 될 조건",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "이차식 $9x^2 + kx + 16$이 완전제곱식이 되도록 하는 음수 $k$의 값은? [4점]",
    "choices": [
      "$-48$",
      "$-24$",
      "$-12$",
      "$12$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$9x^2 + kx + 16 = (3x)^2 + kx + (\\pm 4)^2$이 완전제곱식이 되려면\n$k = \\pm 2 \\times 3 \\times 4 = \\pm 24$이어야 한다.\n따라서 음수 $k$의 값은 $-24$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $9$인 이차식이 완전제곱식이 되도록 하는 음의 일차항 계수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$(3x \\pm 4)^2$의 전개식과 계수를 비교한다.",
    "decisiveStep": "두 값 $\\pm 24$ 중 음수 조건에 맞는 $-24$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "완전제곱식 음수 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "9x^2+kx+16완전제곱식"
          }
        ],
        "goal": [
          {
            "term": "음수k"
          }
        ],
        "method": [
          {
            "term": "계수비교"
          }
        ],
        "condition": [
          {
            "term": "k<0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_PERFECT_SQUARE_CONDITION"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 정의 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "대화형"
    ],
    "content": "다음은 세 학생이 주어진 식이 이차방정식인지 아닌지 이야기한 것이다. 옳게 말한 학생을 모두 고른 것은? [4점]\n\n- 서준: $2(x^2 - 1) = x^2 + 3x$는 모든 항을 좌변으로 이항하면 $x^2 - 3x - 2 = 0$이므로 이차방정식이야.\n- 하은: $x(x + 4) = x^2 - 5$는 $x^2$이 들어 있으므로 이차방정식이야.\n- 민지: $(x - 2)^2 = x^2 - 4x + 4$는 항등식이므로 이차방정식이 아니야.",
    "choices": [
      "서준, 민지",
      "서준",
      "서준, 하은",
      "하은, 민지",
      "서준, 하은, 민지"
    ],
    "answer": "①",
    "solution": "- 서준: $2x^2 - 2 = x^2 + 3x \\implies x^2 - 3x - 2 = 0$이므로 이차방정식이 맞다. (참)\n- 하은: $x^2 + 4x = x^2 - 5 \\implies 4x + 5 = 0$이므로 일차방정식이다. (거짓)\n- 민지: $(x - 2)^2 = x^2 - 4x + 4$는 $0 = 0$ 꼴의 항등식이므로 이차방정식이 아니다. (참)\n따라서 옳게 말한 학생은 서준, 민지이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "학생들의 대화 속에서 이항 후 최고차항 소거와 항등식 여부를 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "각 학생이 제시한 식을 전개·이항하여 참·거짓을 가린다.",
    "decisiveStep": "하은의 식에서 $x^2$항이 소거되어 일차방정식이 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 판별 대화형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "세학생설명"
          }
        ],
        "goal": [
          {
            "term": "옳은학생"
          }
        ],
        "method": [
          {
            "term": "식정리판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식이 되지 않을 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "계수 조건"
    ],
    "content": "등식 $3ax^2 - 2x + 5 = (a + 4)x^2 + 7$이 $x$에 대한 이차방정식이 되지 않도록 하는 상수 $a$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "모든 항을 좌변으로 이항하여 정리하면\n$(3a - a - 4)x^2 - 2x - 2 = 0$\n$(2a - 4)x^2 - 2x - 2 = 0$\n이 식이 이차방정식이 되지 않으려면 $x^2$의 계수가 $0$이어야 하므로\n$2a - 4 = 0 \\implies a = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변의 $x^2$항을 한쪽으로 모아 계수가 $0$이 되는 상수 값을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "이차항을 좌변으로 모아 계수 $2a-4=0$을 푼다.",
    "decisiveStep": "$3a - (a + 4) = 2a - 4$의 부호를 정확히 계산해 $a=2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 안 될 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3ax^2-2x+5=(a+4)x^2+7"
          }
        ],
        "goal": [
          {
            "term": "a"
          }
        ],
        "method": [
          {
            "term": "이항·이차항계수0"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 정수 근 구하기",
    "category": "이차방정식",
    "tags": [
      "인수분해",
      "정수 근"
    ],
    "content": "이차방정식 $2x^2 - 5x - 12 = 0$의 두 근 중 정수인 근은? [4점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$2x^2 - 5x - 12 = (2x + 3)(x - 4) = 0$이므로\n$x = -\\dfrac{3}{2}$ 또는 $x = 4$이다.\n따라서 정수인 근은 $4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $2$인 이차방정식을 인수분해하여 두 근 중 정수 근을 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "$(2x+3)(x-4)=0$으로 인수분해하여 두 근을 구한다.",
    "decisiveStep": "두 근 $-\\frac{3}{2}$과 $4$ 중 정수인 $4$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "인수분해 정수 근 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-5x-12=0"
          }
        ],
        "goal": [
          {
            "term": "정수근"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": [
          {
            "term": "정수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
    "templateKey": "TPL_M3_ZERO_PRODUCT_ROOT_VALUE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해된 방정식의 두 근의 곱",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "두 근의 곱"
    ],
    "content": "이차방정식 $(2x - 6)(3x + 15) = 0$의 두 근의 곱은? [3점]",
    "choices": [
      "$-15$",
      "$-8$",
      "$-2$",
      "$2$",
      "$15$"
    ],
    "answer": "①",
    "solution": "$(2x - 6)(3x + 15) = 0$에서 $2x - 6 = 0$ 또는 $3x + 15 = 0$이므로\n$x = 3$ 또는 $x = -5$이다.\n따라서 두 근의 곱은 $3 \\times (-5) = -15$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 두 일차식에서 각각의 해를 구한 뒤 곱을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "각 인수를 $0$으로 놓아 두 근 $3, -5$를 구하고 곱한다.",
    "decisiveStep": "두 근의 부호에 유의해 $3 \\times (-5) = -15$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
      "templateKey": null,
      "why": "인수분해형 두 근의 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(2x-6)(3x+15)=0"
          }
        ],
        "goal": [
          {
            "term": "두근의곱"
          }
        ],
        "method": [
          {
            "term": "일차방정식풀이"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
    "templateKey": "TPL_M3_ZERO_PRODUCT_ROOT_VALUE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제곱근을 이용한 풀이",
    "category": "이차방정식",
    "tags": [
      "제곱근 풀이",
      "완전제곱식"
    ],
    "content": "이차방정식 $3(x - 2)^2 - 15 = 0$의 해는? [4점]",
    "choices": [
      "$x = -2 \\pm \\sqrt{5}$",
      "$x = 2 \\pm \\sqrt{15}$",
      "$x = -2 \\pm \\sqrt{15}$",
      "$x = 2 \\pm \\sqrt{5}$",
      "$x = 5 \\pm \\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "$3(x - 2)^2 = 15$에서 양변을 $3$으로 나누면\n$(x - 2)^2 = 5$\n$x - 2 = \\pm\\sqrt{5} \\implies x = 2 \\pm \\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 상수로 나눈 뒤 제곱근을 이용해 해를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$-15$를 이항하고 $3$으로 나눈 뒤 양변에 제곱근을 취한다.",
    "decisiveStep": "$(x-2)^2=5$에서 $x = 2 \\pm \\sqrt{5}$로 이항 부호를 정확히 쓰는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT",
      "templateKey": null,
      "why": "제곱근 이용한 해 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3(x-2)^2-15=0"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "제곱근풀이"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
    "templateKey": "TPL_M3_SOLVE_QUADRATIC_VIA_COMPLETED_SQUARE_ROOT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "전개 후 재인수분해",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "전개 후 정리"
    ],
    "content": "다항식 $(2x + 1)(x - 3) - 15$를 인수분해하면 $(2x + a)(x + b)$일 때, 정수 $a, b$에 대하여 $a - b$의 값은? [4점]",
    "choices": [
      "$-13$",
      "$-11$",
      "$-7$",
      "$7$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$(2x + 1)(x - 3) - 15 = 2x^2 - 5x - 3 - 15 = 2x^2 - 5x - 18$\n$2x^2 - 5x - 18 = (2x - 9)(x + 2)$\n따라서 $a = -9$, $b = 2$이므로 $a - b = -9 - 2 = -11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항이 붙어 있는 다항식을 전개하여 정리한 뒤 다시 인수분해하는 문항이다.",
    "level": "중",
    "primaryMethod": "괄호를 전개하고 $-15$와 합친 뒤 대각선 인수분해한다.",
    "decisiveStep": "$2x^2 - 5x - 18 = (2x - 9)(x + 2)$로 인수분해해 $a-b=-11$을 구하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "전개 후 재인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(2x+1)(x-3)-15"
          }
        ],
        "goal": [
          {
            "term": "a-b"
          }
        ],
        "method": [
          {
            "term": "전개·재인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_INTEGER_CONSTRAINT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT",
    "conceptClusterKey": "근호 안 완전제곱식의 부호 판별",
    "category": "실수와 그 계산",
    "tags": [
      "제곱근의 성질",
      "완전제곱식"
    ],
    "content": "$-2 < x < 3$일 때, $\\sqrt{x^2 + 4x + 4} + \\sqrt{x^2 - 6x + 9}$를 간단히 한 것은? [4점]",
    "choices": [
      "$-5$",
      "$2x - 1$",
      "$5$",
      "$1 - 2x$",
      "$1$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{x^2 + 4x + 4} + \\sqrt{x^2 - 6x + 9} = \\sqrt{(x + 2)^2} + \\sqrt{(x - 3)^2} = |x + 2| + |x - 3|$\n$-2 < x < 3$이므로 $x + 2 > 0$, $x - 3 < 0$이다.\n따라서 $|x + 2| + |x - 3| = (x + 2) - (x - 3) = x + 2 - x + 3 = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 식을 완전제곱식으로 고친 뒤 주어진 $x$의 범위에 따라 절댓값을 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "완전제곱식으로 고쳐 절댓값으로 바꾼 후 각 식의 부호를 판별한다.",
    "decisiveStep": "$x-3 < 0$이므로 $\\sqrt{(x-3)^2} = -(x-3)$으로 꺼내는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근의 성질",
      "l4": "근호의 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_SIMPLIFICATION",
      "templateKey": null,
      "why": "근호 안 완전제곱식 정리"
    },
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE_SIGN"
    ],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "-2<x<3"
          },
          {
            "term": "√(x^2+4x+4)+√(x^2-6x+9)"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·부호판별"
          }
        ],
        "condition": [
          {
            "term": "-2<x<3"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_ROOT_PROPERTY_ABSOLUTE"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "정수 계수 인수분해와 상수항 최댓값",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "정수 조건",
      "최댓값"
    ],
    "content": "정수 $k$에 대하여 $x^2 - 11x + k$를 $(x + a)(x + b)$로 인수분해할 때, $k$의 값이 될 수 있는 가장 큰 수는? (단, $a, b$는 정수이다.) [4점]",
    "choices": [
      "$18$",
      "$24$",
      "$28$",
      "$30$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$x^2 - 11x + k = (x + a)(x + b) = x^2 + (a + b)x + ab$이므로\n$a + b = -11$, $k = ab$이다.\n$k = ab$가 최대가 되려면 $a, b$는 모두 음의 정수이면서 두 수의 차가 가장 작아야 한다.\n합이 $-11$인 두 음의 정수 쌍 $(-1, -10), (-2, -9), (-3, -8), (-4, -7), (-5, -6)$에 대하여 $ab$의 값은 각각 $10, 18, 24, 28, 30$이다.\n따라서 $k$의 최댓값은 $30$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 홀수 $-11$일 때 정수 조건에서 두 정수의 곱의 최댓값을 구하는 심화 문항이다.",
    "level": "중",
    "primaryMethod": "$a+b=-11$인 정수 쌍의 곱 $ab$를 비교하여 최댓값을 찾는다.",
    "decisiveStep": "두 정수가 같을 수 없으므로 가장 가까운 $(-5, -6)$에서 최댓값 $30$이 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "홀수 계수 정수 인수분해 최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-11x+k=(x+a)(x+b)"
          }
        ],
        "goal": [
          {
            "term": "k최댓값"
          }
        ],
        "method": [
          {
            "term": "합일정곱최대"
          }
        ],
        "condition": [
          {
            "term": "a,b,k정수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_INTEGER_CONSTRAINT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식의 공통근과 나머지 근",
    "category": "이차방정식",
    "tags": [
      "공통근",
      "인수분해"
    ],
    "content": "두 이차방정식 $2x^2 - 7x + 3 = 0$, $3x^2 - 10x + 3 = 0$의 공통근을 $p$라 하고, 나머지 두 근을 각각 $q, r$라 할 때, $p + q + r$의 값은? [4점]",
    "choices": [
      "$\\dfrac{17}{6}$",
      "$3$",
      "$\\dfrac{19}{6}$",
      "$\\dfrac{23}{6}$",
      "$\\dfrac{25}{6}$"
    ],
    "answer": "④",
    "solution": "$2x^2 - 7x + 3 = (2x - 1)(x - 3) = 0 \\implies x = \\dfrac{1}{2}$ 또는 $x = 3$\n$3x^2 - 10x + 3 = (3x - 1)(x - 3) = 0 \\implies x = \\dfrac{1}{3}$ 또는 $x = 3$\n따라서 공통근은 $p = 3$이고, 나머지 두 근은 $\\dfrac{1}{2}, \\dfrac{1}{3}$이므로\n$p + q + r = 3 + \\dfrac{1}{2} + \\dfrac{1}{3} = \\dfrac{18 + 3 + 2}{6} = \\dfrac{23}{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식을 각각 인수분해해 공통근과 나머지 두 근의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 방정식을 모두 인수분해하여 공통근 $3$과 나머지 근 $\\frac{1}{2}, \\frac{1}{3}$을 찾는다.",
    "decisiveStep": "세 근을 통분하여 $\\frac{23}{6}$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_COMMON_ROOT",
      "templateKey": null,
      "why": "공통근과 나머지 근 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-7x+3=0"
          },
          {
            "term": "3x^2-10x+3=0"
          }
        ],
        "goal": [
          {
            "term": "p+q+r"
          }
        ],
        "method": [
          {
            "term": "인수분해·덧셈"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
    "templateKey": "TPL_M3_ZERO_PRODUCT_COMMON_ROOT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 변형 계수 비교",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "계수 비교"
    ],
    "content": "이차방정식 $3x^2 - 12x + 6 = 0$을 $(x + A)^2 = B$의 꼴로 나타낼 때, 상수 $A, B$에 대하여 $B - A$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "양변을 $3$으로 나누면 $x^2 - 4x + 2 = 0$\n$x^2 - 4x = -2$\n양변에 $4$를 더하면 $(x - 2)^2 = 2$\n따라서 $A = -2$, $B = 2$이므로 $B - A = 2 - (-2) = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $3$으로 나눈 뒤 $(x+A)^2=B$ 꼴로 고쳐 $B-A$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "양변을 $3$으로 나눈 뒤 완전제곱식으로 고쳐 $A, B$를 찾는다.",
    "decisiveStep": "$A=-2$의 부호에 주의하여 $B-A=2-(-2)=4$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_COMPLETING_SQUARE",
      "templateKey": null,
      "why": "완전제곱식 꼴 변환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-12x+6=0"
          }
        ],
        "goal": [
          {
            "term": "B-A"
          }
        ],
        "method": [
          {
            "term": "완전제곱식변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_COMPLETION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "상수항에 따른 이차방정식의 근의 성질",
    "category": "이차방정식",
    "tags": [
      "근의 성질",
      "보기형"
    ],
    "content": "이차방정식 $x^2 - 4x + m = 0$에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은? [5점]\n\n〈보기〉\nㄱ. $m = -5$일 때, 두 근은 모두 정수이다.\nㄴ. $m = 2$일 때, 두 근은 모두 무리수이다.\nㄷ. $m = 4$일 때, 서로 다른 두 근을 갖는다.\nㄹ. $m = 5$일 때, 근이 없다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄷ",
      "ㄱ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "- ㄱ. $m = -5$일 때, $x^2 - 4x - 5 = (x - 5)(x + 1) = 0$이므로 두 근 $5, -1$은 모두 정수이다. (참)\n- ㄴ. $m = 2$일 때, $x = 2 \\pm \\sqrt{4 - 2} = 2 \\pm \\sqrt{2}$이므로 두 근은 모두 무리수이다. (참)\n- ㄷ. $m = 4$일 때, $(x - 2)^2 = 0$이므로 중근 $x = 2$를 갖는다. (거짓)\n- ㄹ. $m = 5$일 때, $2^2 - 5 = -1 < 0$이므로 근이 없다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $m$의 값에 따라 이차방정식의 근이 정수·무리수·중근·해 없음으로 변함을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 보기의 $m$ 값을 대입하여 방정식을 풀거나 근호 안의 부호를 조사한다.",
    "decisiveStep": "ㄷ에서 $m=4$일 때 중근이 되므로 서로 다른 두 근이 아님을 가려내는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DISCRIMINANT",
      "templateKey": null,
      "why": "상수항별 근의 성질 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-4x+m=0"
          }
        ],
        "goal": [
          {
            "term": "옳은보기"
          }
        ],
        "method": [
          {
            "term": "대입·근의공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_COUNT",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_COUNT_AUDIT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "바둑돌 배열 규칙과 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "규칙 찾기"
    ],
    "content": "바둑돌을 $1$단계는 가로 $2$개·세로 $1$개의 직사각형 오른쪽에 $2$개를 더 놓고, $2$단계는 가로 $3$개·세로 $2$개의 직사각형 오른쪽에 $2$개를 더 놓으며, $3$단계는 가로 $4$개·세로 $3$개의 직사각형 오른쪽에 $2$개를 더 놓는다. 즉, $n$단계에서는 가로 $(n+1)$개, 세로 $n$개의 직사각형 오른쪽에 $2$개를 더 놓는다. 바둑돌의 총 개수가 $274$개가 되는 단계는 몇 단계인가? [5점]",
    "choices": [
      "$14$단계",
      "$15$단계",
      "$16$단계",
      "$17$단계",
      "$18$단계"
    ],
    "answer": "③",
    "solution": "$n$단계에서 직사각형 부분의 바둑돌은 가로 $(n + 1)$개, 세로 $n$개이고 오른쪽에 $2$개가 추가로 놓이므로 총 개수는\n$n(n + 1) + 2$개이다.\n총 개수가 $274$개이므로\n$n(n + 1) + 2 = 274$\n$n^2 + n - 272 = 0$\n$(n + 17)(n - 16) = 0$\n$n$은 자연수이므로 $n = 16$이다. 따라서 $16$단계이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "pattern_stone_grid_step",
      "engineNote": "1단계(1x2 + 2), 2단계(2x3 + 2), 3단계(3x4 + 2) 바둑돌 배열 도식 렌더링은 엔진 연동 대기",
      "steps": [
        {
          "label": "1단계",
          "rows": 1,
          "cols": 2,
          "extra": 2
        },
        {
          "label": "2단계",
          "rows": 2,
          "cols": 3,
          "extra": 2
        },
        {
          "label": "3단계",
          "rows": 3,
          "cols": 4,
          "extra": 2
        }
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단계별 바둑돌 배열 규칙을 $n$에 대한 이차식으로 세워 해당 단계를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$n$단계 바둑돌 개수를 $n(n+1)+2$로 세우고 $274$와 같다고 놓는다.",
    "decisiveStep": "$n^2+n-272=0$을 $(n+17)(n-16)=0$으로 인수분해해 자연수 해를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_NUMBER",
      "templateKey": null,
      "why": "바둑돌 배열 단계 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "바둑돌규칙"
          },
          {
            "term": "총274개"
          }
        ],
        "goal": [
          {
            "term": "단계n"
          }
        ],
        "method": [
          {
            "term": "규칙식·인수분해"
          }
        ],
        "condition": [
          {
            "term": "n자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_QUANTITY",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_매산중_1학기_기말_중3_유사2/q19-problem.plan.json",
    "image": "assets/images/22_매산중_1학기_기말_중3_유사2/q19-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근이 자연수일 조건과 순서쌍 개수",
    "category": "이차방정식",
    "tags": [
      "자연수 근",
      "순서쌍 개수"
    ],
    "content": "$x$에 대한 이차방정식 $ax^2 - 6x + b = 0$의 두 근이 모두 자연수가 되도록 하는 두 자연수 $a, b$의 순서쌍 $(a, b)$의 개수는? [5점]",
    "choices": [
      "$3$개",
      "$4$개",
      "$5$개",
      "$6$개",
      "$8$개"
    ],
    "answer": "③",
    "solution": "이차방정식 $ax^2 - 6x + b = 0$의 두 자연수 근을 $\\alpha, \\beta$ ($\\alpha \\le \\beta$)라 하면\n$a(x - \\alpha)(x - \\beta) = ax^2 - a(\\alpha + \\beta)x + a\\alpha\\beta = 0$\n계수를 비교하면 $a(\\alpha + \\beta) = 6$, $b = a\\alpha\\beta$이다.\n$\\alpha, \\beta$가 자연수이므로 $\\alpha + \\beta \\ge 2$이고, $a$는 $6$의 약수 중 $1, 2, 3$만 가능하다.\n- $a = 1$일 때, $\\alpha + \\beta = 6$이므로 $(\\alpha, \\beta)$는 $(1, 5), (2, 4), (3, 3)$이고, $b = 5, 8, 9$이다.\n- $a = 2$일 때, $\\alpha + \\beta = 3$이므로 $(\\alpha, \\beta) = (1, 2)$이고, $b = 2 \\times 1 \\times 2 = 4$이다.\n- $a = 3$일 때, $\\alpha + \\beta = 2$이므로 $(\\alpha, \\beta) = (1, 1)$이고, $b = 3 \\times 1 \\times 1 = 3$이다.\n따라서 구하는 순서쌍 $(a, b)$는 $(1, 5), (1, 8), (1, 9), (2, 4), (3, 3)$의 $5$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근이 모두 자연수일 조건을 만족하는 자연수 계수 순서쌍을 빠짐없이 분류해 세는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "두 자연수 근 $\\alpha, \\beta$로 식을 세워 $a(\\alpha+\\beta)=6$을 만족하는 $a$와 $(\\alpha, \\beta)$를 분류한다.",
    "decisiveStep": "$a=1, 2, 3$에 따라 가능한 모든 $b=a\\alpha\\beta$를 구해 $5$개임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_INTEGER_ROOTS",
      "templateKey": null,
      "why": "자연수 근 순서쌍 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "ax^2-6x+b=0"
          },
          {
            "term": "두근자연수"
          }
        ],
        "goal": [
          {
            "term": "순서쌍개수"
          }
        ],
        "method": [
          {
            "term": "인수분해역추적·경우분류"
          }
        ],
        "condition": [
          {
            "term": "a,b,근자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 공식을 이용한 수의 계산",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "서술형",
      "수준별 문항",
      "인수분해 활용"
    ],
    "content": "【서답형 1】 [서술형]\n다음 두 수준별 문항 중 하나를 선택하여 풀이 과정과 답을 쓰시오.\n\n【수준별 1-①】 (4점)\n인수분해 공식을 이용하여 다음 식의 값을 구하는 풀이 과정과 답을 쓰시오.\n$$103^2 - 97^2$$\n\n【수준별 1-②】 (5점)\n인수분해 공식을 이용하여 다음 식의 값을 구하는 풀이 과정과 답을 쓰시오.\n$$12^2 - 11^2 + 10^2 - 9^2 + 8^2 - 7^2 + 6^2 - 5^2$$",
    "choices": [],
    "answer": "수준별 1-①: $1200$ / 수준별 1-②: $68$",
    "solution": "【수준별 1-①】\n$103^2 - 97^2 = (103 + 97)(103 - 97) = 200 \\times 6 = 1200$\n\n【수준별 1-②】\n$12^2 - 11^2 + 10^2 - 9^2 + 8^2 - 7^2 + 6^2 - 5^2$\n$= (12 + 11)(12 - 11) + (10 + 9)(10 - 9) + (8 + 7)(8 - 7) + (6 + 5)(6 - 5)$\n$= 23 \\times 1 + 19 \\times 1 + 15 \\times 1 + 11 \\times 1$\n$= 23 + 19 + 15 + 11 = 68$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식을 이용해 두 제곱의 차 또는 연속된 제곱의 차의 합을 계산하는 수준별 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$a^2 - b^2 = (a+b)(a-b)$를 적용한다.",
    "decisiveStep": "두 항씩 짝지어 차가 $1$이 되도록 합차 공식을 반복 적용하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "인수분해 수 계산 수준별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "제곱차식"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_DIFFERENCE_OF_SQUARES_CHAIN"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "도형 넓이와 인수분해 활용",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "서술형",
      "수준별 문항",
      "도형의 넓이"
    ],
    "content": "【서답형 2】 [서술형]\n다음 두 수준별 문항 중 하나를 선택하여 풀이 과정과 답을 쓰시오.\n\n【수준별 2-①】 (4점)\n세로의 길이가 $x + 3$이고 넓이가 $x^2 + 7x + 12$인 직사각형이 있다. 이 직사각형의 가로의 길이를 구하는 풀이 과정과 답을 쓰시오.\n\n【수준별 2-②】 (5점)\n도형 $\\text{A}$는 한 변의 길이가 $2x + 3$인 정사각형에서 한 변의 길이가 $x - 1$인 정사각형을 잘라 낸 도형이고, 도형 $\\text{B}$는 세로의 길이가 $x + 4$인 직사각형이다. 두 도형 $\\text{A}, \\text{B}$의 넓이가 같을 때, 도형 $\\text{B}$의 가로의 길이를 구하는 풀이 과정과 답을 쓰시오. (단, $x > 1$이다.)",
    "choices": [],
    "answer": "수준별 2-①: $x + 4$ / 수준별 2-②: $3x + 2$",
    "solution": "【수준별 2-①】\n$x^2 + 7x + 12 = (x + 3)(x + 4)$이므로 직사각형의 가로의 길이는 $x + 4$이다.\n\n【수준별 2-②】\n도형 $\\text{A}$의 넓이는\n$(2x + 3)^2 - (x - 1)^2 = \\{(2x + 3) + (x - 1)\\}\\{(2x + 3) - (x - 1)\\} = (3x + 2)(x + 4)$\n도형 $\\text{B}$의 넓이도 같고 세로의 길이가 $x + 4$이므로 도형 $\\text{B}$의 가로의 길이는 $3x + 2$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "geometry_area_equivalence",
      "engineNote": "수준별 2-① 직사각형(세로 x+3, 넓이 x^2+7x+12) 및 수준별 2-② 정사각형 절단 도형 A와 직사각형 B 도형(채움 없음) 렌더링은 엔진 연동 대기",
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 넓이 식 또는 정사각형 차의 넓이 식을 합차 공식으로 인수분해해 변의 길이를 구하는 수준별 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "넓이를 인수분해하여 $(x+3)$ 또는 $(x+4)$로 나누어 가로의 길이를 구한다.",
    "decisiveStep": "$(2x+3)^2 - (x-1)^2$을 합차 공식으로 바로 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "도형 넓이 인수분해 수준별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "도형넓이식"
          }
        ],
        "goal": [
          {
            "term": "가로길이"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": [
          {
            "term": "x>1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_매산중_1학기_기말_중3_유사2/q22-problem.plan.json",
    "image": "assets/images/22_매산중_1학기_기말_중3_유사2/q22-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식과 유리수 근 조건",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "수준별 문항",
      "근의 공식",
      "유리수 근"
    ],
    "content": "【서답형 3】 [서술형]\n다음 두 수준별 문항 중 하나를 선택하여 풀이 과정과 답을 쓰시오.\n\n【수준별 3-①】 (4점)\n(1) 이차방정식 $ax^2 + 2b'x + c = 0\\ (a \\ne 0)$의 근의 공식에서 $\\square$ 안에 알맞은 식을 쓰시오. (2점)\n$x = \\square$ (단, $b'^2 - ac \\ge 0$)\n(2) 이 공식을 이용하여 이차방정식 $3x^2 - 4x - 2 = 0$을 푸시오. (2점)\n\n【수준별 3-②】 (5점)\n이차방정식 $2x^2 - 7x + a - 2 = 0$의 두 근이 모두 유리수가 되도록 하는 자연수 $a$의 값을 모두 구하는 풀이 과정과 답을 쓰시오.",
    "choices": [],
    "answer": "수준별 3-①: (1) $\\dfrac{-b' \\pm \\sqrt{b'^2 - ac}}{a}$, (2) $x = \\dfrac{2 \\pm \\sqrt{10}}{3}$ / 수준별 3-②: $a = 2, 5, 7, 8$",
    "solution": "【수준별 3-①】\n(1) $x = \\dfrac{-b' \\pm \\sqrt{b'^2 - ac}}{a}$\n(2) $b' = -2$이므로 $x = \\dfrac{-(-2) \\pm \\sqrt{(-2)^2 - 3 \\times (-2)}}{3} = \\dfrac{2 \\pm \\sqrt{10}}{3}$\n\n【수준별 3-②】\n이차방정식 $2x^2 - 7x + a - 2 = 0$에 근의 공식을 적용하면\n$x = \\dfrac{7 \\pm \\sqrt{(-7)^2 - 4 \\times 2 \\times (a - 2)}}{4} = \\dfrac{7 \\pm \\sqrt{65 - 8a}}{4}$\n두 근이 모두 유리수가 되려면 근호 안의 식 $65 - 8a$가 $0$ 이상의 제곱수여야 한다.\n$a$가 자연수이므로 $65 - 8a < 65$이고, 가능한 제곱수를 대입하면\n- $65 - 8a = 1 \\implies 8a = 64 \\implies a = 8$\n- $65 - 8a = 9 \\implies 8a = 56 \\implies a = 7$\n- $65 - 8a = 25 \\implies 8a = 40 \\implies a = 5$\n- $65 - 8a = 49 \\implies 8a = 16 \\implies a = 2$\n($65 - 8a = 0, 4, 16, 36, 64$인 경우는 $a$가 자연수가 아니다.)\n따라서 구하는 자연수 $a$의 값은 $2, 5, 7, 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식을 적용한 뒤 근호 안의 식이 $0$ 이상의 제곱수가 되도록 하는 자연수 계수를 모두 찾는 수준별 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "근의 공식을 적용해 근호 안 $65-8a$가 제곱수가 되는 자연수 $a$를 모두 조사한다.",
    "decisiveStep": "$65-8a$가 홀수의 제곱수 $1, 9, 25, 49$일 때만 자연수 $a$가 나옴을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "유리수 근 조건 자연수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "2x^2-7x+a-2=0"
          }
        ],
        "goal": [
          {
            "term": "자연수a모두"
          }
        ],
        "method": [
          {
            "term": "근의공식·제곱수조건"
          }
        ],
        "condition": [
          {
            "term": "a자연수,유리수근"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_ROOT_FORMULA"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "도형과 타일 배치를 이용한 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "수준별 문항",
      "이차방정식의 활용",
      "도형"
    ],
    "content": "【서답형 4】 [서술형]\n다음 두 수준별 문항 중 하나를 선택하여 풀이 과정과 답을 쓰시오.\n\n【수준별 4-①】 (4점)\n정사각형의 가로의 길이를 $4\\text{ cm}$ 늘이고 세로의 길이를 $3\\text{ cm}$ 줄여서 만든 직사각형의 넓이가 $60\\text{ cm}^2$이었다. 처음 정사각형의 한 변의 길이를 구하는 풀이 과정과 답을 쓰시오.\n\n【수준별 4-②】 (5점)\n넓이가 $504\\text{ cm}^2$인 직사각형 모양의 판이 있다. 판의 왼쪽 부분을 모양과 크기가 같은 직사각형 타일로 빈틈없이 채웠다. 위쪽 줄에는 긴 변이 가로가 되도록 $2$장, 아래쪽 줄에는 짧은 변이 가로가 되도록 $4$장을 나란히 놓았다. 위아래 두 줄의 왼쪽 끝과 오른쪽 끝은 각각 일치하고, 판의 오른쪽에는 세로 전체에 걸쳐 폭 $4\\text{ cm}$인 직사각형이 남았다. 이 판의 둘레의 길이를 구하는 풀이 과정과 답을 쓰시오.",
    "choices": [],
    "answer": "수준별 4-①: $8\\text{ cm}$ / 수준별 4-②: $92\\text{ cm}$",
    "solution": "【수준별 4-①】\n처음 정사각형의 한 변의 길이를 $x\\text{ cm}$ ($x > 3$)라 하면 직사각형의 가로는 $(x + 4)\\text{ cm}$, 세로는 $(x - 3)\\text{ cm}$이므로\n$(x + 4)(x - 3) = 60 \\implies x^2 + x - 72 = 0 \\implies (x + 9)(x - 8) = 0$\n$x > 3$이므로 처음 정사각형의 한 변의 길이는 $8\\text{ cm}$이다.\n\n【수준별 4-②】\n타일 한 장의 짧은 변의 길이를 $x\\text{ cm}$라 하면 위쪽에 가로로 놓인 타일 $2$장의 긴 변의 길이의 합과 아래쪽에 세로로 놓인 타일 $4$장의 짧은 변의 길이의 합이 같으므로 타일의 긴 변의 길이는 $2x\\text{ cm}$이다.\n따라서 직사각형 모양의 판의 가로의 길이는 $(4x + 4)\\text{ cm}$, 세로의 길이는 $(x + 2x) = 3x\\text{ cm}$이다.\n판의 넓이가 $504\\text{ cm}^2$이므로\n$3x(4x + 4) = 504 \\implies 12x(x + 1) = 504 \\implies x(x + 1) = 42$\n$x^2 + x - 42 = 0 \\implies (x + 7)(x - 6) = 0$\n$x > 0$이므로 $x = 6$이다.\n그러므로 판의 가로는 $4(6) + 4 = 28\\text{ cm}$, 세로는 $3(6) = 18\\text{ cm}$이고, 둘레의 길이는 $2(28 + 18) = 92\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "geometry_tile_board",
      "engineNote": "수준별 4-① 정사각형 변형 직사각형 및 수준별 4-② 위쪽 가로 타일 2장, 아래쪽 세로 타일 4장, 오른쪽 폭 4cm 빈 부분 직사각형 판 도형(채움 없음) 렌더링은 엔진 연동 대기",
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타일의 가로·세로 비율 관계를 도형 배치에서 파악해 판의 가로와 세로를 $x$로 표현하고 넓이 방정식을 푸는 수준별 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "타일 2장의 긴 변이 4장의 짧은 변과 같음을 이용해 긴 변을 $2x$로 놓고 판의 넓이 방정식을 세운다.",
    "decisiveStep": "$12x(x+1)=504$에서 $x=6$을 구하고 둘레 $2(28+18)=92\\text{ cm}$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "타일 배치 판 둘레 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_MS_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "타일6장배치"
          },
          {
            "term": "판넓이504"
          }
        ],
        "goal": [
          {
            "term": "판둘레"
          }
        ],
        "method": [
          {
            "term": "변관계·이차방정식"
          }
        ],
        "condition": [
          {
            "term": "x>0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_매산중_1학기_기말_중3_유사2/q24-problem.plan.json",
    "image": "assets/images/22_매산중_1학기_기말_중3_유사2/q24-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
  }
];
