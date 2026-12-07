/* 2021학년도 팔마중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "21_팔마중_1학기_기말_중3_유사2";
window.examDisplayTitle = "21_팔마중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "21_팔마중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/21_팔마중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100,
  "generatedAt": "2026-12-04"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 판별 (보기 조합형)",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차방정식 판별"
    ],
    "content": "다음 〈보기〉 중 $x$에 대한 이차방정식인 것만을 있는 대로 고른 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $2x^2 - 7 = x(2x + 3)$<br>\nㄴ. $(x + 3)(x - 1) = 4$<br>\nㄷ. $\\dfrac{1}{x^2} + 2x = 5$<br>\nㄹ. $x^3 + 3x^2 = x(x^2 - 2)$<br>\nㅁ. $3x^2 - 5x + 2$\n</div>",
    "choices": [
      "ㄴ, ㄹ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄹ",
      "ㄴ, ㄹ, ㅁ"
    ],
    "answer": "①",
    "solution": "각 식을 정리하면 다음과 같다.\nㄱ. $2x^2 - 7 = 2x^2 + 3x \\implies 3x + 7 = 0$ (일차방정식)\nㄴ. $x^2 + 2x - 3 = 4 \\implies x^2 + 2x - 7 = 0$ (이차방정식)\nㄷ. 분모에 $x^2$이 있으므로 이차방정식이 아니다.\nㄹ. $x^3 + 3x^2 = x^3 - 2x \\implies 3x^2 + 2x = 0$ (이차방정식)\nㅁ. 등호가 없으므로 방정식이 아니다.\n따라서 이차방정식인 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "전개·이항 후 최고차항이 이차인지와 등호, 분모 미지수 유무를 판별한다.",
    "level": "하",
    "primaryMethod": "모든 항을 좌변으로 이항하여 $x^2$항이 남는 등식을 고른다.",
    "decisiveStep": "ㄹ에서 $x^3$이 소거되어 이차방정식이 되고 ㅁ은 등호가 없어 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "〈보기〉 조합형 이차방정식 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식인 것"
          }
        ],
        "method": [
          {
            "term": "전개·이항"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해 풀이 후 두 근의 일차결합",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "인수분해"
    ],
    "content": "이차방정식 $4x^2 + 5x - 6 = 0$의 두 근 중 큰 근을 $\\alpha$, 작은 근을 $\\beta$라 할 때, $4\\alpha - 2\\beta$의 값은? [4점]",
    "choices": [
      "$-7$",
      "$-1$",
      "$1$",
      "$7$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$4x^2 + 5x - 6 = (4x - 3)(x + 2) = 0$이므로 $x = \\dfrac{3}{4}$ 또는 $x = -2$이다.\n$\\alpha > \\beta$이므로 $\\alpha = \\dfrac{3}{4}$, $\\beta = -2$이고\n$4\\alpha - 2\\beta = 4 \\cdot \\dfrac{3}{4} - 2(-2) = 3 + 4 = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 근의 대소를 가린 뒤 일차결합을 계산한다.",
    "level": "하",
    "primaryMethod": "$(4x-3)(x+2)=0$으로 인수분해해 $\\alpha=\\frac{3}{4}, \\beta=-2$를 대입한다.",
    "decisiveStep": "$-2\\beta = -2(-2) = +4$의 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "기본 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "인수분해 후 큰 근과 작은 근의 일차결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2+5x-6=0"
          }
        ],
        "goal": [
          {
            "term": "4α-2β"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": [
          {
            "term": "α>β"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근 대입 후 다른 근과 계수의 연산",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "이차방정식 $2x^2 + ax - 15 = 0$의 한 근이 $x = 3$이고 다른 한 근이 $x = b$일 때, $a - 2b$의 값은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$x = 3$을 대입하면 $2 \\cdot 9 + 3a - 15 = 0 \\implies 3a + 3 = 0 \\implies a = -1$이다.\n원래 방정식은 $2x^2 - x - 15 = (2x + 5)(x - 3) = 0$이므로 다른 한 근은 $b = -\\dfrac{5}{2}$이다.\n따라서 $a - 2b = -1 - 2\\left(-\\dfrac{5}{2}\\right) = -1 + 5 = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근을 대입해 $a$를 구하고 인수분해로 $b$를 구해 $a-2b$를 계산한다.",
    "level": "중",
    "primaryMethod": "$x=3$을 대입해 $a=-1$을 구한 뒤 $(2x+5)(x-3)=0$에서 $b=-\\frac{5}{2}$를 찾는다.",
    "decisiveStep": "$-2b = -2(-\\frac{5}{2}) = +5$로 부호 실수 없이 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해가 주어진 이차방정식의 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "한 근 대입으로 계수 결정 후 다른 근과 연산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+ax-15=0, 두 근 3, b"
          }
        ],
        "goal": [
          {
            "term": "a-2b"
          }
        ],
        "method": [
          {
            "term": "대입·인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_ROOT_COEFFICIENT"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "전개·이항 후 두 근의 일차결합",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "인수분해"
    ],
    "content": "이차방정식 $(x - 1)(x + 5) = 2x + 19$의 두 근을 $A, B$ ($A < B$)라 할 때, $B - 2A$의 값은? [4점]",
    "choices": [
      "$-16$",
      "$-8$",
      "$8$",
      "$12$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "좌변을 전개하여 모든 항을 좌변으로 이항하면\n$x^2 + 4x - 5 = 2x + 19 \\implies x^2 + 2x - 24 = 0$\n$(x + 6)(x - 4) = 0$이므로 $x = -6$ 또는 $x = 4$이다.\n$A < B$이므로 $A = -6, B = 4$이고 $B - 2A = 4 - 2(-6) = 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 정리해 인수분해한 뒤 대소 조건에 맞춰 $B-2A$를 계산한다.",
    "level": "중",
    "primaryMethod": "$x^2+2x-24=0$을 인수분해해 $A=-6, B=4$를 구하고 대입한다.",
    "decisiveStep": "$-2A = -2(-6) = +12$로 계산해 $B-2A=16$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "기본 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "전개·정리 후 두 근의 대소에 따른 식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(x-1)(x+5)=2x+19"
          }
        ],
        "goal": [
          {
            "term": "B-2A"
          }
        ],
        "method": [
          {
            "term": "전개·인수분해"
          }
        ],
        "condition": [
          {
            "term": "A<B"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "미지수가 포함된 중근 조건",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "상수 $a$ ($a > 0$)에 대하여 다음 이차방정식이 $x = b$를 중근으로 가질 때, $a + b$의 값은? [4점]\n\n<table style=\"border: 1px solid #000; width: 100%; text-align: center; padding: 10px;\"><tr><td>$x^2 - 2ax + 2a + 3 = 0$</td></tr></table>",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$x^2 - 2ax + 2a + 3 = 0$이 중근을 가지려면 좌변이 완전제곱식 $(x - a)^2$이 되어야 하므로\n$a^2 = 2a + 3 \\implies a^2 - 2a - 3 = (a - 3)(a + 1) = 0$\n$a > 0$이므로 $a = 3$이다.\n이를 원래 식에 대입하면 $x^2 - 6x + 9 = (x - 3)^2 = 0$이므로 중근은 $b = 3$이다.\n따라서 $a + b = 3 + 3 = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건으로 얻은 $a$에 대한 이차방정식에서 $a>0$ 조건으로 유일한 $a$를 택한 뒤 중근 $b$를 구한다.",
    "level": "중",
    "primaryMethod": "완전제곱식 조건 $a^2=2a+3$을 풀어 $a=3$을 구하고 중근 $b=3$을 구해 더한다.",
    "decisiveStep": "$a^2-2a-3=0$의 두 근 중 $a>0$ 조건으로 $a=3$을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 개수·판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "미지수가 포함된 식의 중근 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-2ax+2a+3=0, 중근 x=b"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 조건"
          }
        ],
        "condition": [
          {
            "term": "a>0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DOUBLE_ROOT_COEFFICIENT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "한 근과 역수의 제곱합",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "곱셈공식 변형"
    ],
    "content": "이차방정식 $2x^2 - 10x - 2 = 0$의 한 근을 $a$라 할 때, $a^2 + \\dfrac{1}{a^2}$의 값은? [4점]",
    "choices": [
      "$21$",
      "$23$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "④",
    "solution": "$a$가 $2x^2 - 10x - 2 = 0$의 근이므로 $2a^2 - 10a - 2 = 0$이고 $a \\ne 0$이다.\n양변을 $2a$로 나누면 $a - 5 - \\dfrac{1}{a} = 0 \\implies a - \\dfrac{1}{a} = 5$이다.\n따라서 $a^2 + \\dfrac{1}{a^2} = \\left(a - \\dfrac{1}{a}\\right)^2 + 2 = 5^2 + 2 = 27$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 $2a$로 나누어 $a-\\frac{1}{a}=5$를 얻은 뒤 곱셈공식 변형을 적용한다.",
    "level": "중",
    "primaryMethod": "$2a^2-10a-2=0$을 $2a$로 나누어 $a-\\frac{1}{a}=5$를 구하고 제곱합을 구한다.",
    "decisiveStep": "$\\left(a-\\frac{1}{a}\\right)^2+2$에서 상수 $+2$의 부호를 정확히 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해의 확인"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 한 근을 이용한 역수 제곱합"
    },
    "crossConceptKeys": [
      "M3-02-MULT_FORMULA"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-10x-2=0, 한 근 a"
          }
        ],
        "goal": [
          {
            "term": "a^2+1/a^2"
          }
        ],
        "method": [
          {
            "term": "양변 나누기·곱셈공식 변형"
          }
        ],
        "condition": [
          {
            "term": "a≠0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION_RECIPROCAL"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "제곱근을 이용한 풀이와 두 근의 곱",
    "category": "이차방정식",
    "tags": [
      "제곱근",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $4(x + 3)^2 - 16 = 0$의 두 근의 곱은? [3점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$4(x + 3)^2 = 16$의 양변을 $4$로 나누면 $(x + 3)^2 = 4$이므로\n$x + 3 = \\pm 2 \\implies x = -1$ 또는 $x = -5$이다.\n따라서 두 근의 곱은 $(-1) \\cdot (-5) = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 성질로 두 근을 구한 뒤 곱한다.",
    "level": "하",
    "primaryMethod": "$(x+3)^2=4$에서 두 근 $-1, -5$를 구해 곱한다.",
    "decisiveStep": "두 음수 근 $-1$과 $-5$의 곱이 $+5$임을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "제곱근 이용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "제곱근 풀이 후 두 근의 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4(x+3)^2-16=0"
          }
        ],
        "goal": [
          {
            "term": "두 근의 곱"
          }
        ],
        "method": [
          {
            "term": "제곱근 이용"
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
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_FORMULA"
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
    "conceptClusterKey": "완전제곱식 변형과 계수 곱",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $3x^2 + 18x + 11 = 0$을 $(x + a)^2 = b$의 꼴로 나타낼 때, $ab$의 값은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "$16$",
      "$11$",
      "$\\dfrac{16}{3}$",
      "$-\\dfrac{16}{3}$",
      "$-16$"
    ],
    "answer": "①",
    "solution": "양변을 $3$으로 나누어 상수항을 우변으로 이항하면 $x^2 + 6x = -\\dfrac{11}{3}$이다.\n양변에 $\\left(\\dfrac{6}{2}\\right)^2 = 9$를 더하면\n$x^2 + 6x + 9 = -\\dfrac{11}{3} + 9 \\implies (x + 3)^2 = \\dfrac{16}{3}$\n따라서 $a = 3$, $b = \\dfrac{16}{3}$이므로 $ab = 3 \\cdot \\dfrac{16}{3} = 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "이차항 계수 $3$으로 나눈 뒤 완전제곱식으로 변형해 $ab$를 구한다.",
    "level": "중",
    "primaryMethod": "양변을 $3$으로 나누고 상수 $9$를 양변에 더해 $(x+3)^2=\\frac{16}{3}$을 얻는다.",
    "decisiveStep": "우변 $-\\frac{11}{3}+9=\\frac{16}{3}$을 정확히 계산해 $ab=16$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "완전제곱식 변형 후 계수 곱 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2+18x+11=0"
          }
        ],
        "goal": [
          {
            "term": "ab"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변형"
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
    "conceptClusterKey": "분수 계수 이차방정식의 근의 공식",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "복잡한 이차방정식"
    ],
    "content": "이차방정식 $\\dfrac{1}{4}x^2 - \\dfrac{1}{2}x - \\dfrac{1}{6} = 0$의 해가 $x = \\dfrac{a \\pm \\sqrt{b}}{3}$일 때, 두 유리수 $a, b$에 대하여 $b - a$의 값은? [4점]",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "③",
    "solution": "양변에 $12$를 곱하면 $3x^2 - 6x - 2 = 0$이다.\n근의 공식을 적용하면\n$x = \\dfrac{6 \\pm \\sqrt{(-6)^2 - 4 \\cdot 3 \\cdot (-2)}}{2 \\cdot 3} = \\dfrac{6 \\pm \\sqrt{60}}{6} = \\dfrac{6 \\pm 2\\sqrt{15}}{6} = \\dfrac{3 \\pm \\sqrt{15}}{3}$\n따라서 $a = 3$, $b = 15$이므로 $b - a = 15 - 3 = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 없앤 뒤 근의 공식에서 $2$를 약분하여 $a, b$를 비교한다.",
    "level": "중",
    "primaryMethod": "양변에 $12$를 곱해 $3x^2-6x-2=0$을 얻고 근의 공식 후 약분한다.",
    "decisiveStep": "$\\sqrt{60}=2\\sqrt{15}$로 꺼내어 분자·분모를 $2$로 약분하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "복잡한 이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분수 계수 이차방정식의 근의 공식 약분"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(1/4)x^2-(1/2)x-1/6=0"
          }
        ],
        "goal": [
          {
            "term": "b-a"
          }
        ],
        "method": [
          {
            "term": "정수화·근의 공식"
          }
        ],
        "condition": [
          {
            "term": "a, b 유리수"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "공통근을 이용한 세 번째 방정식의 다른 한 근",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "공통근"
    ],
    "content": "두 이차방정식 $x^2 - x - 12 = 0$, $x^2 - 7x + 12 = 0$을 동시에 만족하는 $x$의 값이 이차방정식 $2x^2 - (k + 3)x + 3k = 0$의 한 근일 때, 이차방정식 $2x^2 - (k + 3)x + 3k = 0$의 다른 한 근은? (단, $k$는 상수이다.) [4점]",
    "choices": [
      "$\\dfrac{5}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{15}{2}$"
    ],
    "answer": "⑤",
    "solution": "$x^2 - x - 12 = (x - 4)(x + 3) = 0$의 해는 $x = 4$ 또는 $x = -3$이고,\n$x^2 - 7x + 12 = (x - 4)(x - 3) = 0$의 해는 $x = 4$ 또는 $x = 3$이므로 공통인 해는 $x = 4$이다.\n$x = 4$를 $2x^2 - (k + 3)x + 3k = 0$에 대입하면\n$32 - 4(k + 3) + 3k = 0 \\implies 20 - k = 0 \\implies k = 20$\n$k = 20$을 대입하면 $2x^2 - 23x + 60 = (2x - 15)(x - 4) = 0$이므로 다른 한 근은 $\\dfrac{15}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 방정식의 공통근을 구해 세 번째 방정식의 $k$를 정한 뒤 인수분해로 나머지 근까지 구한다.",
    "level": "상",
    "primaryMethod": "두 방정식의 공통근 $x=4$를 대입해 $k=20$을 구하고 $2x^2-23x+60=0$을 인수분해한다.",
    "decisiveStep": "$k=20$에서 멈추지 않고 $(2x-15)(x-4)=0$으로 다른 한 근 $\\frac{15}{2}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "공통근·연립"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 방정식의 공통근으로 세 번째 방정식의 다른 근 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-x-12=0, x^2-7x+12=0 공통근 -> 2x^2-(k+3)x+3k=0"
          }
        ],
        "goal": [
          {
            "term": "다른 한 근"
          }
        ],
        "method": [
          {
            "term": "공통근·대입·인수분해"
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 해가 모두 자연수가 될 정수 계수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "자연수 조건"
    ],
    "content": "이차방정식 $x^2 - 4x + a - 5 = 0$의 두 근이 모두 자연수(중근 포함)가 되도록 하는 모든 정수 $a$의 값의 합은? [4점]",
    "choices": [
      "$12$",
      "$13$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "⑤",
    "solution": "$x^2 - 4x + a - 5 = 0$을 완전제곱식 꼴로 변형하면\n$(x - 2)^2 = 9 - a \\implies x = 2 \\pm \\sqrt{9 - a}$\n두 해가 모두 자연수가 되려면 $9 - a$가 $0$ 이상의 제곱수이면서 작은 근 $2 - \\sqrt{9 - a} \\ge 1$이어야 한다.\n즉, $\\sqrt{9 - a} \\le 1$이므로 $9 - a = 0$ 또는 $9 - a = 1$이다.\n따라서 $a = 9$ (중근 $x = 2$) 또는 $a = 8$ (두 근 $x = 1, 3$)이므로 구하는 모든 정수 $a$의 합은 $9 + 8 = 17$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 근 조건뿐만 아니라 두 근이 모두 자연수($\\ge 1$)여야 하므로 작은 근의 하한 $2-\\sqrt{9-a}\\ge 1$을 점검해야 한다.",
    "level": "상",
    "primaryMethod": "$(x-2)^2=9-a$에서 $9-a$가 제곱수이면서 $2-\\sqrt{9-a}\\ge 1$인 $a$를 찾는다.",
    "decisiveStep": "$9-a=4, 9$일 때 작은 근이 $0$ 또는 음수가 되어 자연수 조건에서 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "해의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 근이 모두 자연수가 되도록 하는 정수 계수의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL",
      "COND_INTEGER"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-4x+a-5=0, 두 해 모두 자연수"
          }
        ],
        "goal": [
          {
            "term": "정수 a의 합"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·자연수 하한 조건"
          }
        ],
        "condition": [
          {
            "term": "a는 정수, 두 근은 자연수이며 중근 포함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "위로 볼록하고 폭이 가장 넓은 이차함수",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프의 폭"
    ],
    "content": "다음 이차함수 중 그 그래프가 위로 볼록하면서 그래프의 폭이 가장 넓은 것은? [3점]",
    "choices": [
      "$y = -\\dfrac{1}{4}x^2$",
      "$y = -x^2$",
      "$y = -3x^2$",
      "$y = \\dfrac{1}{5}x^2$",
      "$y = 2x^2$"
    ],
    "answer": "①",
    "solution": "위로 볼록하려면 $x^2$의 계수 $a < 0$이어야 하므로 ④, ⑤는 제외된다.\n①, ②, ③의 $x^2$ 계수의 절댓값은 각각 $\\dfrac{1}{4}, 1, 3$이고, $|a|$가 작을수록 폭이 넓으므로 ①의 폭이 가장 넓다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록($a<0$) 조건과 폭이 가장 넓음($|a|$ 최소) 조건을 결합해 판별한다.",
    "level": "하",
    "primaryMethod": "계수가 음수인 식 중에서 계수의 절댓값이 가장 작은 것을 고른다.",
    "decisiveStep": "양수 계수 $\\frac{1}{5}$이 절댓값은 더 작지만 아래로 볼록이므로 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록하고 폭이 가장 넓은 이차함수 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 y=ax^2 식"
          }
        ],
        "goal": [
          {
            "term": "위로 볼록하고 폭이 가장 넓은 것"
          }
        ],
        "method": [
          {
            "term": "부호·절댓값 비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_WIDTH"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프 위의 점으로 미정계수 구해 함숫값 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "함숫값"
    ],
    "content": "이차함수 $y = ax^2$의 그래프가 점 $(-2, -16)$을 지날 때, 이 그래프 위의 점 중 $x$좌표가 $3$인 점의 $y$좌표는? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "$36$",
      "$-12$",
      "$-24$",
      "$-36$",
      "$-48$"
    ],
    "answer": "④",
    "solution": "점 $(-2, -16)$을 $y = ax^2$에 대입하면 $-16 = a(-2)^2 = 4a \\implies a = -4$이다.\n따라서 $y = -4x^2$이고, $x = 3$을 대입하면 $y = -4 \\cdot 3^2 = -36$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 점 대입으로 $a$를 구한 뒤 $x=3$에서의 함숫값을 계산한다.",
    "level": "하",
    "primaryMethod": "$(-2, -16)$을 대입해 $a=-4$를 구하고 $x=3$을 대입한다.",
    "decisiveStep": "$a=-4$에서 멈추지 않고 $x=3$의 $y$좌표 $-36$까지 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프 위의 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y=ax^2 위 한 점으로 다른 점의 y좌표 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2, 점 (-2,-16)"
          }
        ],
        "goal": [
          {
            "term": "x=3일 때 y좌표"
          }
        ],
        "method": [
          {
            "term": "대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
    "templateKey": "TPL_M3_DETERMINE_EQUATION_FROM_GRAPH_POINT"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 이차함수 그래프의 공통점 (보기 조합)",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프의 성질"
    ],
    "content": "다음 〈보기〉에서 두 이차함수 $y = -2x^2 + 3$과 $y = \\dfrac{1}{3}x^2 + 3$의 그래프의 공통점인 것만을 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n㉠ 꼭짓점의 좌표는 $(0, 3)$이다.<br>\n㉡ $y$축을 대칭축으로 한다.<br>\n㉢ $y = x^2$의 그래프보다 폭이 넓다.<br>\n㉣ $x > 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.\n</div>",
    "choices": [
      "㉠",
      "㉡",
      "㉠, ㉡",
      "㉠, ㉡, ㉢",
      "㉠, ㉡, ㉣"
    ],
    "answer": "③",
    "solution": "두 이차함수 $y = -2x^2 + 3$과 $y = \\dfrac{1}{3}x^2 + 3$에 대하여\n㉠ 두 그래프 모두 꼭짓점의 좌표가 $(0, 3)$이다. (공통점 O)\n㉡ 두 그래프 모두 축의 방정식이 $x = 0$($y$축)이다. (공통점 O)\n㉢ $y = -2x^2 + 3$은 $|-2| > 1$이므로 $y = x^2$보다 폭이 좁다. (공통점 X)\n㉣ $y = -2x^2 + 3$은 위로 볼록하므로 $x > 0$일 때 $x$가 증가하면 $y$는 감소한다. (공통점 X)\n따라서 공통점인 것은 ㉠, ㉡이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "평행이동된 두 이차함수의 꼭짓점·축·폭·증감 방향을 비교하여 공통점을 고른다.",
    "level": "중",
    "primaryMethod": "두 식의 꼭짓점, 대칭축, 절댓값 크기, 볼록 방향을 각각 확인한다.",
    "decisiveStep": "두 그래프의 상수항 $+3$이 같아 꼭짓점이 $(0, 3)$으로 일치함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+q의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y=ax^2+q 두 그래프의 공통점 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2+3, y=(1/3)x^2+3"
          }
        ],
        "goal": [
          {
            "term": "두 그래프의 공통점"
          }
        ],
        "method": [
          {
            "term": "성질 비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "templateKey": "TPL_M3_IDENTIFY_COMMON_PROPERTY_OF_TWO_PARABOLAS"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭 이차함수의 함숫값",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "대칭이동"
    ],
    "content": "이차함수 $y = -\\dfrac{2}{5}x^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식을 $y = ax^2$이라 할 때, $x = -5$에서의 함숫값은? [3점]",
    "choices": [
      "$-10$",
      "$-2$",
      "$2$",
      "$10$",
      "$25$"
    ],
    "answer": "④",
    "solution": "$y = -\\dfrac{2}{5}x^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = \\dfrac{2}{5}x^2$이다.\n$x = -5$를 대입하면 $y = \\dfrac{2}{5}(-5)^2 = \\dfrac{2}{5} \\cdot 25 = 10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭 식 $y=\\frac{2}{5}x^2$을 구한 뒤 $x=-5$를 대입해 함숫값을 구한다.",
    "level": "하",
    "primaryMethod": "부호를 바꾼 식 $y=\\frac{2}{5}x^2$에 $x=-5$를 대입한다.",
    "decisiveStep": "$(-5)^2=25$와 양수 계수 $\\frac{2}{5}$를 곱해 $+10$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 대칭 이차함수의 함숫값 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-(2/5)x^2, x축 대칭"
          }
        ],
        "goal": [
          {
            "term": "x=-5일 때 함숫값"
          }
        ],
        "method": [
          {
            "term": "대칭이동·대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_REFLECTION"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 방향 평행이동과 지나는 점",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "이차함수"
    ],
    "content": "이차함수 $y = ax^2$의 그래프를 $x$축의 방향으로 $2$만큼 평행이동하였더니 점 $(5, -18)$을 지날 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$3$",
      "$2$",
      "$-\\dfrac{18}{25}$",
      "$-2$",
      "$-3$"
    ],
    "answer": "④",
    "solution": "$y = ax^2$의 그래프를 $x$축의 방향으로 $2$만큼 평행이동한 그래프의 식은 $y = a(x - 2)^2$이다.\n점 $(5, -18)$을 대입하면 $-18 = a(5 - 2)^2 = 9a \\implies a = -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 방향 평행이동 식 $y=a(x-2)^2$에 점을 대입해 $a$를 구한다.",
    "level": "하",
    "primaryMethod": "평행이동 식 $y=a(x-2)^2$에 $(5, -18)$을 대입해 $a$를 푼다.",
    "decisiveStep": "$x$축 방향으로 $+2$ 이동 시 $(x+2)^2$이 아니라 $(x-2)^2$임을 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 평행이동 후 지나는 점으로 a 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2, x축 +2 평행이동, 점 (5,-18)"
          }
        ],
        "goal": [
          {
            "term": "상수 a"
          }
        ],
        "method": [
          {
            "term": "평행이동·대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
    "templateKey": "TPL_M3_TRANSLATION_POINT"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형을 표준형으로 고쳐 평행이동량 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "표준형 변환"
    ],
    "content": "이차함수 $y = 2x^2$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 이차함수 $y = 2x^2 + 8x + 3$의 그래프와 일치하였다. $m - n$의 값은? [4점]",
    "choices": [
      "$-7$",
      "$-3$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$y = 2x^2 + 8x + 3 = 2(x^2 + 4x + 4) - 8 + 3 = 2(x + 2)^2 - 5$\n이는 $y = 2x^2$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이므로 $m = -2$, $n = -5$이다.\n따라서 $m - n = -2 - (-5) = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형으로 변형해 평행이동량 $m, n$을 구하고 $m-n$을 계산한다.",
    "level": "중",
    "primaryMethod": "$2x^2+8x+3$을 $2(x+2)^2-5$로 변형해 $m=-2, n=-5$를 구한다.",
    "decisiveStep": "괄호 밖으로 $-4$를 꺼낼 때 $2$를 곱해 $-8+3=-5$로 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "평행이동과 표준형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수의 평행이동량 차 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2 -> y=2x^2+8x+3"
          }
        ],
        "goal": [
          {
            "term": "m-n"
          }
        ],
        "method": [
          {
            "term": "표준형 변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
    "templateKey": "TPL_M3_DETERMINE_TRANSLATION_AMOUNTS_FROM_GENERAL_FORM_DESCRIPTIVE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 이차함수 그래프의 성질 (보기 조합)",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프의 성질"
    ],
    "content": "다음 〈보기〉 중 이차함수 $y = 3(x - 2)^2 - 5$의 그래프에 대한 설명으로 옳은 것만을 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n㉠ 아래로 볼록한 포물선이다.<br>\n㉡ 꼭짓점의 좌표는 $(2, -5)$이다.<br>\n㉢ $y$축과 점 $(0, -5)$에서 만난다.<br>\n㉣ 축의 방정식은 $x = 2$이다.<br>\n㉤ 이차함수 $y = 3x^2$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이다.\n</div>",
    "choices": [
      "㉠, ㉡, ㉢",
      "㉠, ㉢, ㉣",
      "㉠, ㉡, ㉣",
      "㉡, ㉣, ㉤",
      "㉠, ㉡, ㉤"
    ],
    "answer": "③",
    "solution": "이차함수 $y = 3(x - 2)^2 - 5$에 대하여\n㉠ $a = 3 > 0$이므로 아래로 볼록한 포물선이다. (참)\n㉡ 꼭짓점의 좌표는 $(2, -5)$이다. (참)\n㉢ $x = 0$일 때 $y = 3(-2)^2 - 5 = 7$이므로 $y$축과 점 $(0, 7)$에서 만난다. (거짓)\n㉣ 축의 방정식은 $x = 2$이다. (참)\n㉤ $y = 3x^2$의 그래프를 $x$축의 방향으로 $+2$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이다. (거짓)\n따라서 옳은 것은 ㉠, ㉡, ㉣이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "표준형의 볼록 방향, 꼭짓점, $y$절편, 축, 평행이동 부호를 모두 확인한다.",
    "level": "중",
    "primaryMethod": "표준형에서 꼭짓점과 축을 읽고 $x=0$ 대입으로 $y$절편을 검증한다.",
    "decisiveStep": "$y$절편이 상수항 $-5$가 아니라 $3(-2)^2-5=7$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "표준형 이차함수 성질 〈보기〉 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=3(x-2)^2-5"
          }
        ],
        "goal": [
          {
            "term": "옳은 보기"
          }
        ],
        "method": [
          {
            "term": "표준형 성질 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "templateKey": "TPL_M3_EVALUATE_PARABOLA_PROPERTIES_STATEMENTS"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프 개형과 일반형·표준형 계수 부호",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "계수의 부호"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 위로 볼록하고, 꼭짓점이 제$1$사분면 위에 있으며, $y$축과 음의 부분에서 만날 때, 이 이차함수의 식을 $y = a(x - p)^2 + q$의 꼴로 나타내었을 때 다음 중 옳지 않은 것은? (단, $a, b, c, p, q$는 상수이다.) [4점]",
    "choices": [
      "$a < 0$",
      "$b < 0$",
      "$p > 0$",
      "$q > 0$",
      "$c < 0$"
    ],
    "answer": "②",
    "solution": "그래프가 위로 볼록하므로 $a < 0$이다.\n꼭짓점 $(p, q)$가 제$1$사분면 위에 있으므로 $p > 0$, $q > 0$이다.\n축이 $x = p > 0$으로 $y$축의 오른쪽에 있으므로 $a$와 $b$의 부호가 반대이다. 즉 $b > 0$이다.\n$y$축과 음의 부분에서 만나므로 $c < 0$이다.\n따라서 옳지 않은 것은 ② $b < 0$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "위로 볼록하고 꼭짓점이 제1사분면에 있으며 y절편이 음수인 포물선 작도 엔진 연동 대기",
      "diagramType": "quadratic_general_standard_signs",
      "elements": [
        "x축, y축, 원점 O",
        "위로 볼록 포물선",
        "제1사분면 꼭짓점 (p,q), 음의 y절편 (0,c)"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프 개형에서 $a, p, q$의 부호와 일반형 $b, c$의 부호를 연결해 판별한다.",
    "level": "중",
    "primaryMethod": "위로 볼록($a<0$), 꼭짓점 제1사분면($p>0, q>0$), $y$절편($c<0$)과 축 위치로 $b>0$을 구한다.",
    "decisiveStep": "$a<0$이고 축이 $y$축의 오른쪽($-\\frac{b}{2a}>0$)이므로 $b>0$임을 판단하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "계수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형·표준형 계수의 부호 종합 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "위로 볼록, 꼭짓점 제1사분면, y절편 음수"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 부등식"
          }
        ],
        "method": [
          {
            "term": "개형·축 위치 부호 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
    "templateKey": "TPL_M3_IDENTIFY_FALSE_PROPERTY_FROM_PARABOLA_GRAPH",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사2/q19-problem.plan.json",
    "image": "assets/images/21_팔마중_1학기_기말_중3_유사2/q19-problem.svg",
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x절편과 y절편이 이루는 삼각형의 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "도형의 넓이"
    ],
    "content": "이차함수 $y = x^2 - 2x - 8$의 그래프가 $x$축과 만나는 두 점을 각각 $\\mathrm{A, B}$라 하고, $y$축과 만나는 점을 $\\mathrm{C}$라 할 때, $\\triangle\\mathrm{ABC}$의 넓이는? [4점]",
    "choices": [
      "$12$",
      "$24$",
      "$32$",
      "$36$",
      "$48$"
    ],
    "answer": "②",
    "solution": "$y = 0$을 대입하면 $x^2 - 2x - 8 = (x - 4)(x + 2) = 0$이므로 $x = -2$ 또는 $x = 4$이다.\n따라서 $\\overline{\\mathrm{AB}} = 4 - (-2) = 6$이다.\n또 $x = 0$일 때 $y = -8$이므로 점 $\\mathrm{C}$의 좌표는 $(0, -8)$이고 높이는 $|-8| = 8$이다.\n그러므로 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 6 \\times 8 = 24$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "y=x^2-2x-8 그래프와 x축 교점 A(-2,0), B(4,0), y축 교점 C(0,-8)로 이루어진 △ABC 작도 엔진 연동 대기",
      "diagramType": "parabola_intercepts_triangle",
      "elements": [
        "x축, y축, 원점 O",
        "아래로 볼록 포물선 y=x^2-2x-8",
        "삼각형 ABC"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편 두 개와 $y$절편을 구해 삼각형의 밑변과 높이를 계산한다.",
    "level": "중",
    "primaryMethod": "$x^2-2x-8=0$의 두 해로 $\\overline{\\mathrm{AB}}=6$을 구하고 $y$절편으로 높이 $8$을 구한다.",
    "decisiveStep": "두 $x$절편 사이의 거리 $4-(-2)=6$과 높이 $|-8|=8$을 정확히 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프와 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수의 x절편과 y절편이 이루는 삼각형 넓이"
    },
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=x^2-2x-8, x축 교점 A,B, y축 교점 C"
          }
        ],
        "goal": [
          {
            "term": "△ABC의 넓이"
          }
        ],
        "method": [
          {
            "term": "절편 구하기·삼각형 넓이"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_M3_GRAPH_GEOMETRY_TRIANGLE_AREA",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사2/q20-problem.plan.json",
    "image": "assets/images/21_팔마중_1학기_기말_중3_유사2/q20-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 y절편을 이용한 사분면 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "사분면"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점의 좌표가 $(-2, 4)$이고 $y$절편이 $-4$일 때, 이 그래프가 지나지 않는 사분면은? [4점]",
    "choices": [
      "제$1$사분면",
      "제$2$사분면",
      "제$3$사분면",
      "제$4$사분면",
      "모든 사분면을 지난다."
    ],
    "answer": "①",
    "solution": "꼭짓점의 좌표가 $(-2, 4)$이므로 $y = a(x + 2)^2 + 4$라 하자.\n$y$절편이 $-4$이므로 점 $(0, -4)$를 대입하면 $-4 = 4a + 4 \\implies 4a = -8 \\implies a = -2$이다.\n즉 $y = -2(x + 2)^2 + 4$는 위로 볼록하고 꼭짓점이 제$2$사분면 위 $(-2, 4)$에 있으며 $y$절편이 $-4 < 0$이다.\n따라서 $x > 0$일 때는 항상 $y < -4 < 0$이므로 제$1$사분면을 지나지 않는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에 $y$절편을 대입해 볼록 방향($a=-2<0$)을 정하고 $y$절편 부호로 지나지 않는 사분면을 판별한다.",
    "level": "상",
    "primaryMethod": "$y=a(x+2)^2+4$에 $(0,-4)$를 대입해 $a=-2$를 구하고, $x>0$에서의 $y$ 부호를 확인한다.",
    "decisiveStep": "위로 볼록이고 $y$절편이 음수이며 축이 $x=-2<0$이므로 $x>0$에서 $y<0$임을 판단하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "사분면 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점과 y절편으로 지나지 않는 사분면 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (-2,4), y절편 -4"
          }
        ],
        "goal": [
          {
            "term": "지나지 않는 사분면"
          }
        ],
        "method": [
          {
            "term": "표준형 식 세우기·부호 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION_AVOID_EXISTING"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해 및 근의 공식 풀이 (서술형)",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "서술형"
    ],
    "content": "[서술형1] 다음 이차방정식을 주어진 조건에 맞게 풀이 과정을 쓰고 푸시오. [4점]<br><br>(1) $3x^2 - 12x = 0$ (조건: 인수분해 이용) [2점]<br>(2) $3x^2 + 6x - 2 = 0$ (조건: 근의 공식 이용) [2점]",
    "choices": [],
    "answer": "(1) $x = 0$ 또는 $x = 4$; (2) $x = \\dfrac{-3 \\pm \\sqrt{15}}{3}$",
    "solution": "(1) 공통인수 $3x$로 묶어 인수분해하면 $3x(x - 4) = 0$이므로 $x = 0$ 또는 $x = 4$이다.\n(2) 근의 공식을 적용하면\n$x = \\dfrac{-6 \\pm \\sqrt{6^2 - 4 \\cdot 3 \\cdot (-2)}}{2 \\cdot 3} = \\dfrac{-6 \\pm \\sqrt{60}}{6} = \\dfrac{-6 \\pm 2\\sqrt{15}}{6} = \\dfrac{-3 \\pm \\sqrt{15}}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 인수분해와 근의 공식(약분 포함)을 각각 정확히 서술한다.",
    "level": "하",
    "primaryMethod": "(1)은 $3x$로 묶어 풀고, (2)는 근의 공식 적용 후 $2$로 약분한다.",
    "decisiveStep": "(2)에서 $\\sqrt{60}=2\\sqrt{15}$를 꺼내어 기약분수 꼴로 정리하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 공식 적용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "인수분해와 근의 공식 지정 풀이 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "3x^2-12x=0, 3x^2+6x-2=0"
          }
        ],
        "goal": [
          {
            "term": "각 방정식의 해"
          }
        ],
        "method": [
          {
            "term": "인수분해·근의 공식"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "상자 부피를 이용한 이차방정식 활용 (서술형)",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형의 부피",
      "서술형"
    ],
    "content": "[서술형2] 가로의 길이가 세로의 길이보다 $6\\text{ cm}$ 더 긴 직사각형 모양의 종이에서, 네 귀퉁이를 한 변의 길이가 $2\\text{ cm}$인 정사각형 모양으로 잘라 내어 뚜껑이 없는 직육면체 모양의 상자를 만들었더니 부피가 $110\\text{ cm}^3$이었다. 처음 종이의 세로의 길이를 $x\\text{ cm}$라 할 때, 다음 물음에 풀이 과정을 쓰고 답을 구하시오. [6점]<br><br>(1) 만든 상자의 밑면의 가로의 길이와 세로의 길이를 각각 $x$를 사용하여 나타내시오. [1점]<br>(2) 상자의 부피를 이용하여 $x$에 대한 이차방정식을 세우시오. [2점]<br>(3) 위 (2)에서 세운 이차방정식을 풀어 처음 종이의 세로의 길이를 구하시오. [3점]<br><span class=\"figure-schematic-note\">※ 그림은 절단 위치만 나타낸 것으로, 길이의 비율은 실제와 다를 수 있다.</span>",
    "choices": [],
    "answer": "(1) 가로 $(x + 2)\\text{ cm}$, 세로 $(x - 4)\\text{ cm}$; (2) $2(x + 2)(x - 4) = 110$; (3) $9\\text{ cm}$",
    "solution": "(1) 처음 종이의 세로의 길이가 $x\\text{ cm}$이므로 가로의 길이는 $(x + 6)\\text{ cm}$이다.\n양쪽에서 $2\\text{ cm}$씩 잘라 내므로 상자의 밑면의 가로의 길이는 $(x + 6 - 4)\\text{ cm} = (x + 2)\\text{ cm}$, 세로의 길이는 $(x - 4)\\text{ cm}$이다.\n(2) 상자의 높이가 $2\\text{ cm}$이고 부피가 $110\\text{ cm}^3$이므로 $2(x + 2)(x - 4) = 110$이다.\n(3) 양변을 $2$로 나누면 $(x + 2)(x - 4) = 55 \\implies x^2 - 2x - 8 = 55 \\implies x^2 - 2x - 63 = 0$\n$(x - 9)(x + 7) = 0$이므로 $x = 9$ 또는 $x = -7$이다.\n$x > 4$이어야 하므로 처음 종이의 세로의 길이는 $9\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "가로 x+6, 세로 x인 직사각형 네 귀퉁이에 한 변 2cm 정사각형 절단선 표시 전개도 작도 엔진 연동 대기",
      "diagramType": "box_net_corner_cutouts",
      "elements": [
        "직사각형 종이 (가로 x+6, 세로 x)",
        "네 귀퉁이 2cm×2cm 정사각형 절단 표시"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 종이에서 정사각형을 잘라낸 상자의 가로·세로·높이를 $x$로 표현해 부피 방정식을 푼다.",
    "level": "상",
    "primaryMethod": "양쪽에서 $2\\text{ cm}$씩 총 $4\\text{ cm}$를 빼서 밑면 길이를 구하고 부피 방정식을 푼다.",
    "decisiveStep": "길이 조건 $x - 4 > 0$, 즉 $x > 4$를 확인하여 $x = 9\\text{ cm}$만 채택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "도형·부피 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상자 전개도 부피 이차방정식 활용 단계별 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "가로=세로+6, 네 귀퉁이 2cm 정사각형 절단, 부피 110"
          }
        ],
        "goal": [
          {
            "term": "밑면 길이, 방정식, 처음 세로 x"
          }
        ],
        "method": [
          {
            "term": "전개도 길이 설정·이차방정식"
          }
        ],
        "condition": [
          {
            "term": "x>4"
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
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사2/q23-problem.plan.json",
    "image": "assets/images/21_팔마중_1학기_기말_중3_유사2/q23-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프의 꼭짓점과 y절편으로 일반형 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "서술형"
    ],
    "content": "[서술형3] 꼭짓점이 점 $(-2, 0)$이고 $y$축과 점 $(0, -8)$에서 만나는 이차함수의 그래프를 나타내는 식을 구하고자 한다. 다음 물음에 풀이 과정을 쓰고 답을 구하시오. [5점]<br><br>(1) 축의 방정식을 구하시오. [1점]<br>(2) 주어진 조건을 이용하여 $y = ax^2 + bx + c$의 꼴로 나타내고 $a + b + c$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $x=-2$; (2) $y = -2x^2 - 8x - 8$, $a + b + c = -18$",
    "solution": "(1) 꼭짓점이 $(-2,0)$이므로 축의 방정식은 $x=-2$이다.\n(2) 꼭짓점이 $(-2, 0)$이므로 이차함수의 식을 $y = a(x + 2)^2$이라 하자.\n점 $(0, -8)$을 지나므로 $-8 = a(0 + 2)^2 = 4a \\implies a = -2$이다.\n따라서 $y = -2(x + 2)^2 = -2(x^2 + 4x + 4) = -2x^2 - 8x - 8$이고,\n$a = -2, b = -8, c = -8$이므로 $a + b + c = -2 - 8 - 8 = -18$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "꼭짓점 (-2,0)에서 x축에 접하고 (0,-8)을 지나는 위로 볼록 포물선 작도 엔진 연동 대기",
      "diagramType": "parabola_vertex_xaxis_down",
      "elements": [
        "x축, y축, 원점 O",
        "꼭짓점 (-2,0), y축 교점 (0,-8)",
        "위로 볼록 포물선"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축에 접하는 포물선의 꼭짓점과 $y$절편으로 표준형을 세워 일반형으로 전개한다.",
    "level": "중",
    "primaryMethod": "꼭짓점의 x좌표로 축을 구하고, 표준형 $y=a(x+2)^2$에 $(0, -8)$을 대입해 $a=-2$를 구하고 전개한다.",
    "decisiveStep": "일반형으로 전개한 뒤 $a, b, c$의 음수 부호를 합산해 $-18$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 식 구하기",
      "l4": "꼭짓점과 한 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점의 x좌표로 축을 결정하고 y절편을 표준형에 대입해 일반형 및 계수 합을 구함"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (-2,0), y절편 (0,-8)"
          }
        ],
        "goal": [
          {
            "term": "축의 방정식, 일반형 식, a+b+c"
          }
        ],
        "method": [
          {
            "term": "꼭짓점의 x좌표로 축 결정, 표준형에 y절편 대입 후 전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
    "templateKey": "TPL_M3_DETERMINE_COEFFICIENTS_FROM_VERTEX_AND_Y_INTERCEPT",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사2/q24-problem.plan.json",
    "image": "assets/images/21_팔마중_1학기_기말_중3_유사2/q24-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형을 표준형으로 변형해 꼭짓점과 축 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형 변환",
      "서술형"
    ],
    "content": "[서술형4] 이차함수 $y = 2x^2 - 12x + 13$의 그래프를 그리려고 한다. 물음에 풀이 과정을 쓰고 답을 구하시오. [5점]<br><br>(1) 이차함수 $y = 2x^2 - 12x + 13$을 $y = a(x - p)^2 + q$의 꼴로 변형하여 나타내시오. [3점]<br>(2) 위 (1)에서 구한 이차함수의 표준형 꼴에서 꼭짓점의 좌표와 축의 방정식을 각각 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $y = 2(x - 3)^2 - 5$; (2) 꼭짓점 $(3, -5)$, 축의 방정식 $x = 3$",
    "solution": "(1) $y = 2(x^2 - 6x) + 13 = 2(x^2 - 6x + 9 - 9) + 13 = 2(x - 3)^2 - 18 + 13 = 2(x - 3)^2 - 5$\n(2) 따라서 꼭짓점의 좌표는 $(3, -5)$이고, 축의 방정식은 $x = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $2$로 묶어 완전제곱식으로 변형한 뒤 꼭짓점과 축의 방정식을 읽는다.",
    "level": "하",
    "primaryMethod": "$2$로 묶어 $y=2(x-3)^2-5$로 변형하고 꼭짓점과 축을 구한다.",
    "decisiveStep": "$-9$를 괄호 밖으로 꺼낼 때 $2$를 곱해 $-18+13=-5$로 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "표준형 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수의 표준형 변형 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PM_1F_U2_25",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=2x^2-12x+13"
          }
        ],
        "goal": [
          {
            "term": "표준형, 꼭짓점, 축의 방정식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
    "templateKey": "TPL_M3_CONVERT_GENERAL_TO_VERTEX_FORM_DESCRIPTIVE"
  }
];
