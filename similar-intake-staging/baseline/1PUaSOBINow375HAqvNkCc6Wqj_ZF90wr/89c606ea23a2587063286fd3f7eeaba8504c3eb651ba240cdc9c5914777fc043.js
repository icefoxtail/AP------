/* 2019학년도 동산중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "19_동산중_1학기_기말_중3_유사2";
window.examDisplayTitle = "19_동산중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "19_동산중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/19_동산중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "〈보기〉 조합형 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "이차방정식 판별"
    ],
    "content": "다음 〈보기〉 중 $x$에 대한 이차방정식인 것만을 있는 대로 고른 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $x(x - 3) = x^2 + 4$<br>\nㄴ. $(x + 2)^2 = 3x^2 - 1$<br>\nㄷ. $2x^2 - 5x + 1$<br>\nㄹ. $(2x - 1)(x + 3) = x^2 - 5$<br>\nㅁ. $\\dfrac{1}{x^2} + 2x = 3$\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄹ, ㅁ",
      "ㄴ, ㄹ, ㅁ"
    ],
    "answer": "③",
    "solution": "각 식을 전개하여 모든 항을 좌변으로 이항하면 다음과 같다.\nㄱ. $x^2 - 3x = x^2 + 4 \\implies -3x - 4 = 0$ (일차방정식)\nㄴ. $x^2 + 4x + 4 = 3x^2 - 1 \\implies -2x^2 + 4x + 5 = 0$ (이차방정식)\nㄷ. 등호가 없으므로 방정식이 아니다.\nㄹ. $2x^2 + 5x - 3 = x^2 - 5 \\implies x^2 + 5x + 2 = 0$ (이차방정식)\nㅁ. 분모에 미지수 $x^2$이 있으므로 이차방정식이 아니다.\n따라서 이차방정식인 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개·이항 후 $x^2$항이 남는 다항식 등식만을 〈보기〉에서 고른다.",
    "level": "하",
    "primaryMethod": "모든 항을 좌변으로 이항해 이차식이 $0$이 되는 등식을 찾는다.",
    "decisiveStep": "ㄷ은 등호가 없고 ㅁ은 분모에 $x^2$이 있어 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 정의",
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
      "questionUid": "PENDING_19_DS_1F_U2_01",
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
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주어진 수가 이차방정식의 해인지 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "대입"
    ],
    "content": "다음 〈보기〉 중 $[\\quad]$ 안의 수가 주어진 이차방정식의 해가 <u>아닌</u> 것만을 있는 대로 고른 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $x^2 - 5x = 0 \\quad [5]$<br>\nㄴ. $x^2 - 4x + 5 = 0 \\quad [-1]$<br>\nㄷ. $3x^2 - 7x + 4 = 0 \\quad [1]$<br>\nㄹ. $(x - 2)(x + 3) - 6 = 0 \\quad [-2]$\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄴ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "각 식의 $x$에 $[\\quad]$ 안의 수를 대입한다.\nㄱ. $5^2 - 5 \\cdot 5 = 0$ (해)\nㄴ. $(-1)^2 - 4(-1) + 5 = 1 + 4 + 5 = 10 \\neq 0$ (해가 아님)\nㄷ. $3(1)^2 - 7(1) + 4 = 0$ (해)\nㄹ. $(-2 - 2)(-2 + 3) - 6 = (-4)(1) - 6 = -10 \\neq 0$ (해가 아님)\n따라서 해가 아닌 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "괄호 안의 수를 대입하여 등식이 성립하지 않는 식을 고른다.",
    "level": "하",
    "primaryMethod": "네 식에 각각 주어진 수를 대입해 $0$이 되지 않는 것을 찾는다.",
    "decisiveStep": "ㄴ과 ㄹ에서 대입 결과가 $0$이 아님을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 해",
      "l4": "해의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "〈보기〉 이차방정식의 해가 아닌 것 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4개의 식과 대입값"
          }
        ],
        "goal": [
          {
            "term": "해가 아닌 것"
          }
        ],
        "method": [
          {
            "term": "대입 검산"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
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
      "이차방정식의 뜻",
      "이차항 계수"
    ],
    "content": "$4(x - 1)^2 + 1 = ax^2 + 2x - 5$가 $x$에 관한 이차방정식일 때, 다음 중 상수 $a$의 값이 될 수 <u>없는</u> 것은? [4점]",
    "choices": [
      "$-4$",
      "$0$",
      "$4$",
      "$8$",
      "$-2$"
    ],
    "answer": "③",
    "solution": "좌변을 전개하여 모든 항을 이항하면\n$4x^2 - 8x + 5 = ax^2 + 2x - 5$\n$(a - 4)x^2 + 10x - 10 = 0$\n$x$에 관한 이차방정식이 되려면 $x^2$의 계수 $a - 4 \\neq 0$이어야 하므로 $a \\neq 4$이다.\n따라서 상수 $a$의 값이 될 수 없는 것은 $4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌변 전개 후 이항하여 이차항 계수 $a-4 \\neq 0$ 조건을 구한다.",
    "level": "하",
    "primaryMethod": "양변을 한쪽으로 정리해 $x^2$ 계수가 $0$이 되는 $a$를 찾는다.",
    "decisiveStep": "$(a-4)x^2$에서 $a=4$이면 일차방정식이 됨을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 정의",
      "l4": "이차항 계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 성립 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4(x-1)^2+1 = ax^2+2x-5"
          }
        ],
        "goal": [
          {
            "term": "a가 될 수 없는 값"
          }
        ],
        "method": [
          {
            "term": "이항 후 x^2 계수 != 0"
          }
        ],
        "condition": [
          {
            "term": "x에 관한 이차방정식"
          }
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해된 일차항 계수가 1이 아닌 이차방정식의 해",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "다음 중 이차방정식 $(2x + 3)(x - 4) = 0$의 해는? [3점]",
    "choices": [
      "$x = -\\dfrac{3}{2}$ 또는 $x = -4$",
      "$x = \\dfrac{3}{2}$ 또는 $x = -4$",
      "$x = \\dfrac{3}{2}$ 또는 $x = 4$",
      "$x = -\\dfrac{3}{2}$ 또는 $x = 4$",
      "$x = -\\dfrac{2}{3}$ 또는 $x = 4$"
    ],
    "answer": "④",
    "solution": "$(2x + 3)(x - 4) = 0$에서 $2x + 3 = 0$ 또는 $x - 4 = 0$이므로\n$x = -\\dfrac{3}{2}$ 또는 $x = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2x+3=0$과 $x-4=0$을 각각 풀어 두 해를 구한다.",
    "level": "하",
    "primaryMethod": "두 일차식의 곱이 $0$이면 각각이 $0$임을 이용한다.",
    "decisiveStep": "$2x+3=0$의 해가 $-\\frac{3}{2}$임을 정확히 부호와 분수 형태로 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "해 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "인수분해된 이차방정식 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(2x+3)(x-4)=0"
          }
        ],
        "goal": [
          {
            "term": "방정식의 해"
          }
        ],
        "method": [
          {
            "term": "AB=0 성질"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해를 이용한 두 해의 차 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "인수분해"
    ],
    "content": "이차방정식 $x^2 - 5x - 36 = 0$의 두 해를 $x = a$ 또는 $x = b$ ($a > b$)라 할 때, $a - b$의 값은? [4점]",
    "choices": [
      "$-13$",
      "$-5$",
      "$5$",
      "$13$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$x^2 - 5x - 36 = (x - 9)(x + 4) = 0$이므로\n$x = 9$ 또는 $x = -4$\n$a > b$이므로 $a = 9, \\; b = -4$이다.\n따라서 $a - b = 9 - (-4) = 13$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 근 $9, -4$를 구한 뒤 차 $a-b$를 계산한다.",
    "level": "하",
    "primaryMethod": "곱이 $-36$, 합이 $-5$인 두 수를 찾아 인수분해한다.",
    "decisiveStep": "$a > b$ 조건에 맞춰 $9 - (-4) = 13$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "두 근의 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 두 해의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-5x-36=0"
          }
        ],
        "goal": [
          {
            "term": "a - b"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": [
          {
            "term": "a > b"
          }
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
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
      "근의 공식",
      "미정계수"
    ],
    "content": "이차방정식 $x^2 - 7x - k = 0$의 근이 $x = \\dfrac{A \\pm \\sqrt{61}}{2}$일 때, $A - k$의 값은? [4점]",
    "choices": [
      "$4$",
      "$3$",
      "$7$",
      "$10$",
      "$12$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2 - 7x - k = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-(-7) \\pm \\sqrt{(-7)^2 - 4 \\cdot 1 \\cdot (-k)}}{2 \\cdot 1} = \\dfrac{7 \\pm \\sqrt{49 + 4k}}{2}$\n주어진 근과 비교하면 $A = 7$이고 $49 + 4k = 61$이므로 $4k = 12 \\implies k = 3$이다.\n따라서 $A - k = 7 - 3 = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식을 적용해 $A=7$과 $49+4k=61$에서 $k=3$을 역산한다.",
    "level": "중",
    "primaryMethod": "근의 공식 결과와 주어진 근의 형태를 비교해 $A, k$를 구한다.",
    "decisiveStep": "근호 안 식 $49+4k=61$을 풀어 $k=3$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "근의 공식 계수 비교 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-7x-k=0, 근 (A±√61)/2"
          }
        ],
        "goal": [
          {
            "term": "A - k"
          }
        ],
        "method": [
          {
            "term": "근의 공식 비교"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "공통 해를 대입해 두 미정계수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "미정계수"
    ],
    "content": "두 이차방정식 $x^2 + 7x + a = 0$, $x^2 + bx + 12 = 0$을 동시에 만족하는 해가 $x = -3$일 때, $a - b$의 값은? (단, $a, b$는 상수) [4점]",
    "choices": [
      "$-19$",
      "$-5$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$x = -3$을 첫 번째 방정식에 대입하면\n$(-3)^2 + 7(-3) + a = 0 \\implies 9 - 21 + a = 0 \\implies a = 12$\n$x = -3$을 두 번째 방정식에 대입하면\n$(-3)^2 + b(-3) + 12 = 0 \\implies 9 - 3b + 12 = 0 \\implies 3b = 21 \\implies b = 7$\n따라서 $a - b = 12 - 7 = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통 해 $x=-3$을 두 식에 각각 대입해 $a, b$를 구한 뒤 차를 구한다.",
    "level": "하",
    "primaryMethod": "각 방정식에 $x=-3$을 대입해 일차방정식으로 $a, b$를 구한다.",
    "decisiveStep": "$a=12, b=7$을 구해 $a-b=5$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 해",
      "l4": "미정계수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "동시 만족 해 대입 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두 방정식, 공통 해 x=-3"
          }
        ],
        "goal": [
          {
            "term": "a - b"
          }
        ],
        "method": [
          {
            "term": "해 대입"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 해가 주어졌을 때 계수 결정 및 다른 한 해 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "이차방정식 $3x^2 + ax - 10 = 0$의 한 해가 $x = 2$일 때, 다른 한 해는? (단, $a$는 상수) [4점]",
    "choices": [
      "$x = \\dfrac{5}{3}$",
      "$x = -\\dfrac{5}{3}$",
      "$x = -\\dfrac{3}{5}$",
      "$x = \\dfrac{3}{5}$",
      "$x = -2$"
    ],
    "answer": "②",
    "solution": "$x = 2$를 $3x^2 + ax - 10 = 0$에 대입하면\n$3(2)^2 + 2a - 10 = 0 \\implies 12 + 2a - 10 = 0 \\implies 2a = -2 \\implies a = -1$\n따라서 주어진 이차방정식은 $3x^2 - x - 10 = 0$이고, 인수분해하면\n$(3x + 5)(x - 2) = 0 \\implies x = -\\dfrac{5}{3}$ 또는 $x = 2$\n그러므로 다른 한 해는 $x = -\\dfrac{5}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=2$를 대입해 $a=-1$을 구한 뒤 인수분해로 나머지 한 해를 찾는다.",
    "level": "중",
    "primaryMethod": "주어진 해를 대입해 상수 $a$를 구하고, 완성된 방정식을 인수분해한다.",
    "decisiveStep": "$3x^2-x-10=(3x+5)(x-2)=0$으로 인수분해해 $-\\frac{5}{3}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 해",
      "l4": "다른 한 근 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "한 해 조건에서 다른 한 해 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2+ax-10=0, 한 해 x=2"
          }
        ],
        "goal": [
          {
            "term": "다른 한 해"
          }
        ],
        "method": [
          {
            "term": "대입 후 인수분해"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식이 모두 중근을 가질 조건",
    "category": "이차방정식",
    "tags": [
      "중근 조건",
      "완전제곱식"
    ],
    "content": "두 이차방정식 $x^2 - 10x + m = 0$, $x^2 + \\dfrac{1}{5}(m + 5)x + p = 0$의 해가 모두 중근일 때, 상수 $p$의 값은? [4점]",
    "choices": [
      "$9$",
      "$3$",
      "$5$",
      "$6$",
      "$15$"
    ],
    "answer": "①",
    "solution": "첫 번째 방정식 $x^2 - 10x + m = 0$을 완전제곱식으로 변형하면 $(x - 5)^2 = 25 - m$이므로\n중근을 가지려면 $25 - m = 0 \\implies m = 25$이다.\n$m = 25$를 두 번째 방정식에 대입하면\n$x^2 + \\dfrac{1}{5}(25 + 5)x + p = 0 \\implies x^2 + 6x + p = 0$\n이를 변형하면 $(x + 3)^2 = 9 - p$이므로 중근을 가지려면 $9 - p = 0 \\implies p = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 번째 식의 중근 조건으로 $m=25$를 구한 뒤 두 번째 식의 중근 조건에 대입한다.",
    "level": "중",
    "primaryMethod": "각 이차방정식이 완전제곱식 $=0$이 되도록 상수항 조건을 차례로 적용한다.",
    "decisiveStep": "$m=25$를 대입해 $x^2+6x+p=0$을 만들고 $p=3^2=9$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "중근 조건 연쇄"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 이차방정식 중근 조건 연쇄"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-10x+m=0, x^2+(1/5)(m+5)x+p=0"
          }
        ],
        "goal": [
          {
            "term": "상수 p"
          }
        ],
        "method": [
          {
            "term": "중근 조건 연쇄 적용"
          }
        ],
        "condition": [
          {
            "term": "모두 중근"
          }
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식의 공통근 조건과 중복값 제외한 상수 합",
    "category": "이차방정식",
    "tags": [
      "공통근",
      "인수분해"
    ],
    "content": "두 이차방정식 $x^2 + ax + a - 1 = 0$, $x^2 - (a + 2)x + 2a = 0$이 공통인 근을 가지도록 하는 서로 다른 모든 상수 $a$의 값의 합은? [5점]",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{3}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{2}$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "두 번째 방정식을 인수분해하면\n$(x - a)(x - 2) = 0 \\implies x = a$ 또는 $x = 2$\n(i) 공통근이 $x = a$일 때, 첫 번째 방정식에 대입하면\n$a^2 + a^2 + a - 1 = 0 \\implies 2a^2 + a - 1 = 0 \\implies (2a - 1)(a + 1) = 0$\n따라서 $a = \\dfrac{1}{2}$ 또는 $a = -1$이다.\n(ii) 공통근이 $x = 2$일 때, 첫 번째 방정식에 대입하면\n$4 + 2a + a - 1 = 0 \\implies 3a + 3 = 0 \\implies a = -1$\n(i), (ii)에서 서로 다른 상수 $a$의 값은 $\\dfrac{1}{2}$과 $-1$뿐이므로 구하는 합은\n$\\dfrac{1}{2} + (-1) = -\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘째 식을 인수분해한 뒤 두 경우로 나누고, 중복되는 $a=-1$을 한 번만 더해 합을 구한다.",
    "level": "상",
    "primaryMethod": "$(x-a)(x-2)=0$의 두 근 $x=a, x=2$를 각각 첫째 식에 대입해 $a$를 찾는다.",
    "decisiveStep": "(i)과 (ii)에서 모두 나온 $a=-1$을 중복 합산하지 않고 $\\frac{1}{2}+(-1)=-\\frac{1}{2}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "공통근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "공통근 조건에서 중복 제외한 상수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+ax+a-1=0, x^2-(a+2)x+2a=0"
          }
        ],
        "goal": [
          {
            "term": "서로 다른 상수 a의 합"
          }
        ],
        "method": [
          {
            "term": "인수분해 후 경우 나누기"
          }
        ],
        "condition": [
          {
            "term": "공통근 존재"
          }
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "대각선의 개수로 다각형의 변 수 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "다각형 대각선"
    ],
    "content": "$n$각형의 대각선의 수는 $\\dfrac{1}{2}n(n - 3)$개이다. 대각선이 $35$개인 다각형은 몇 각형인가? [4점]",
    "choices": [
      "팔각형",
      "구각형",
      "십각형",
      "십일각형",
      "십이각형"
    ],
    "answer": "③",
    "solution": "$\\dfrac{1}{2}n(n - 3) = 35 \\implies n(n - 3) = 70$\n$n^2 - 3n - 70 = 0 \\implies (n - 10)(n + 7) = 0$\n$n$은 $3$ 이상의 자연수이므로 $n = 10$이다. 따라서 구하는 다각형은 십각형이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{2}n(n-3)=35$를 풀어 자연수 $n=10$을 구한다.",
    "level": "하",
    "primaryMethod": "양변에 $2$를 곱해 이차방정식을 인수분해하고 $n \\ge 3$인 해를 고른다.",
    "decisiveStep": "$(n-10)(n+7)=0$에서 양수 해 $n=10$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "도형 공식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "대각선 개수 다각형 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대각선 수 n(n-3)/2 = 35"
          }
        ],
        "goal": [
          {
            "term": "몇 각형인지 구하기"
          }
        ],
        "method": [
          {
            "term": "이차방정식 인수분해"
          }
        ],
        "condition": [
          {
            "term": "n >= 3 자연수"
          }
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "일정한 폭의 띠를 오려낸 직사각형 남은 넓이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형의 넓이"
    ],
    "content": "가로와 세로의 길이가 각각 $22\\text{ cm}$, $14\\text{ cm}$인 직사각형 모양의 종이를 그림과 같이 일정한 폭으로 오려내었더니 나머지 네 조각의 넓이의 합이 $180\\text{ cm}^2$가 되었다. 오려낸 부분의 폭은? [4점]",
    "choices": [
      "$1\\text{ cm}$",
      "$2\\text{ cm}$",
      "$3\\text{ cm}$",
      "$4\\text{ cm}$",
      "$5\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "오려낸 띠의 폭을 $x\\text{ cm}$ ($0 < x < 14$)라 하면, 남은 네 조각을 빈틈없이 이어 붙인 직사각형의 가로는 $(22 - x)\\text{ cm}$, 세로는 $(14 - x)\\text{ cm}$이다.\n넓이의 합이 $180\\text{ cm}^2$이므로\n$(22 - x)(14 - x) = 180 \\implies x^2 - 36x + 308 = 180$\n$x^2 - 36x + 128 = 0 \\implies (x - 4)(x - 32) = 0$\n$0 < x < 14$이므로 구하는 폭은 $4\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "가로 22cm, 세로 14cm 직사각형 내부에 가로·세로로 폭 x인 띠가 교차하여 네 조각으로 나뉜 도형 작도 엔진 연동 대기",
      "diagramType": "rectangle_cross_strip_cutout",
      "elements": [
        "가로 22cm, 세로 14cm 직사각형",
        "폭이 같은 가로·세로 십자 띠"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 조각을 평행이동해 합친 직사각형의 넓이 $(22-x)(14-x)=180$을 세워 푼다.",
    "level": "상",
    "primaryMethod": "오려낸 띠의 폭 $x$만큼 가로와 세로에서 각각 빼서 남은 넓이 방정식을 세운다.",
    "decisiveStep": "$(x-4)(x-32)=0$에서 $0 < x < 14$ 범위에 맞는 $x=4$를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "길·띠 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "십자 띠 제거 후 남은 직사각형 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "가로 22cm, 세로 14cm, 남은 넓이 180cm^2"
          }
        ],
        "goal": [
          {
            "term": "오려낸 띠의 폭"
          }
        ],
        "method": [
          {
            "term": "평행이동 넓이 식 세우기"
          }
        ],
        "condition": [
          {
            "term": "0 < x < 14"
          }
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "황금비 직사각형의 닮음비와 근의 공식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "닮음",
      "황금비"
    ],
    "content": "직사각형은 두 변의 길이의 비가 황금비일 때 가장 아름답게 보인다고 한다. 그림과 같이 정사각형 $\\mathrm{AFED}$를 제외한 나머지 직사각형 $\\mathrm{BCEF}$가 직사각형 $\\mathrm{ABCD}$와 닮은꼴이 되었을 때, $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}}$는 황금비가 된다. $\\overline{\\mathrm{AB}} = 4$일 때, $\\overline{\\mathrm{BC}}$의 길이는? [4점]",
    "choices": [
      "$-2 \\pm 2\\sqrt{5}$",
      "$-2 + 2\\sqrt{3}$",
      "$-4 + 4\\sqrt{5}$",
      "$-2 - 2\\sqrt{5}$",
      "$-2 + 2\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{AB}} = 4$, $\\overline{\\mathrm{BC}} = x$ ($0 < x < 4$)라 하면 정사각형 $\\mathrm{AFED}$의 한 변의 길이가 $x$이므로 $\\overline{\\mathrm{BF}} = 4 - x$이다.\n$\\square\\mathrm{ABCD} \\sim \\square\\mathrm{BCEF}$이므로 대응변의 비에서\n$4 : x = x : (4 - x) \\implies x^2 = 4(4 - x) \\implies x^2 + 4x - 16 = 0$\n근의 공식을 적용하면\n$x = \\dfrac{-4 \\pm \\sqrt{4^2 - 4 \\cdot 1 \\cdot (-16)}}{2} = \\dfrac{-4 \\pm \\sqrt{80}}{2} = \\dfrac{-4 \\pm 4\\sqrt{5}}{2} = -2 \\pm 2\\sqrt{5}$\n길이는 양수($x > 0$)이므로 $\\overline{\\mathrm{BC}} = -2 + 2\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "세로 AB=4인 직사각형 ABCD 내부 위쪽에 정사각형 AFED, 아래쪽에 닮은 직사각형 BCEF가 배치된 도형 작도 엔진 연동 대기",
      "diagramType": "golden_ratio_rectangle",
      "elements": [
        "직사각형 ABCD (세로 AB=4)",
        "정사각형 AFED",
        "작은 직사각형 BCEF"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "닮음비 $4:x=x:(4-x)$로 이차방정식을 세우고 근의 공식과 양수 조건을 적용한다.",
    "level": "상",
    "primaryMethod": "정사각형 변을 $x$로 두어 남은 변 $4-x$를 표현하고 비례식을 이차방정식으로 푼다.",
    "decisiveStep": "근의 공식 결과 $-2\\pm 2\\sqrt{5}$ 중 길이 조건 $x>0$에 따라 $-2+2\\sqrt{5}$를 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "황금비와 닮음"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "황금비 닮음 직사각형 변 길이"
    },
    "crossConceptKeys": [
      "CC_SIMILARITY_RATIO"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "AB=4, 정사각형 AFED, 직사각형 BCEF"
          }
        ],
        "goal": [
          {
            "term": "BC의 길이"
          }
        ],
        "method": [
          {
            "term": "닮음비례식 및 근의 공식"
          }
        ],
        "condition": [
          {
            "term": "0 < x < 4"
          }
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION",
    "conceptClusterKey": "실생활 문장에서 이차함수 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 뜻",
      "관계식"
    ],
    "content": "다음 중 $y$가 $x$에 관한 이차함수인 것은? [4점]",
    "choices": [
      "한 변의 길이가 $x\\text{ cm}$인 정삼각형의 둘레의 길이 $y\\text{ cm}$",
      "밑변의 길이가 $x\\text{ cm}$이고 높이가 $6\\text{ cm}$인 삼각형의 넓이 $y\\text{ cm}^2$",
      "한 모서리의 길이가 $(x + 1)\\text{ cm}$인 정육면체의 겉넓이 $y\\text{ cm}^2$",
      "$300\\text{ km}$의 거리를 시속 $x\\text{ km}$로 달렸을 때 걸린 시간 $y$시간",
      "한 개에 $1200$원인 공책 $x$권의 값 $y$원"
    ],
    "answer": "③",
    "solution": "각 문장을 $x$와 $y$ 사이의 관계식으로 나타내면 다음과 같다.\n① $y = 3x$ (일차함수)\n② $y = \\dfrac{1}{2} \\cdot x \\cdot 6 = 3x$ (일차함수)\n③ $y = 6(x + 1)^2 = 6x^2 + 12x + 6$ (이차함수)\n④ $y = \\dfrac{300}{x}$ (반비례)\n⑤ $y = 1200x$ (일차함수)\n따라서 $y$가 $x$에 관한 이차함수인 것은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 상황을 식으로 세워 $y=ax^2+bx+c$ ($a \\neq 0$) 꼴이 되는 것을 찾는다.",
    "level": "하",
    "primaryMethod": "다섯 문장을 각각 함수식으로 변환해 이차식인 것을 고른다.",
    "decisiveStep": "정육면체 겉넓이 $6(x+1)^2$이 $x$에 대한 이차식임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 정의",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "실생활 관계식 이차함수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 실생활 관계"
          }
        ],
        "goal": [
          {
            "term": "이차함수인 것"
          }
        ],
        "method": [
          {
            "term": "관계식 세우기"
          }
        ],
        "condition": []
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=-1/2 x^2 그래프의 성질 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "그래프 성질"
    ],
    "content": "다음은 이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프에 대한 설명이다. 옳지 <u>않은</u> 것은? [3점]",
    "choices": [
      "그래프의 모양은 위로 볼록하다.",
      "꼭짓점의 좌표는 $(0, 0)$이다.",
      "$y$축에 대하여 대칭이다.",
      "$x < 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.",
      "$y = \\dfrac{1}{2}x^2$의 그래프와 폭이 같다."
    ],
    "answer": "④",
    "solution": "$y = -\\dfrac{1}{2}x^2$의 그래프는 원점 $(0, 0)$을 꼭짓점으로 하고 $y$축에 대하여 대칭이며 위로 볼록한 포물선이다.\n따라서 $x < 0$일 때, $x$의 값이 증가하면 $y$의 값은 **증가**한다.\n그러므로 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 포물선 $y=-\\frac{1}{2}x^2$의 축 왼쪽($x<0$)에서 증가·감소 방향을 판별한다.",
    "level": "하",
    "primaryMethod": "그래프의 개형을 떠올려 각 성질의 참·거짓을 확인한다.",
    "decisiveStep": "위로 볼록할 때 $x<0$ 구간에서는 $x$ 증가 시 $y$도 증가함을 짚는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y=ax^2 그래프 성질 정오 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-1/2 x^2"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 설명"
          }
        ],
        "method": [
          {
            "term": "그래프 개형 성질 확인"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프 위의 점 〈보기〉 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "좌표 대입"
    ],
    "content": "다음 〈보기〉의 점 중 이차함수 $y = -2x^2$의 그래프 위에 있는 점만을 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $(1, -2)$ &nbsp;&nbsp; ㄴ. $(-2, 8)$<br>\nㄷ. $(-3, -18)$ &nbsp;&nbsp; ㄹ. $\\left(\\dfrac{1}{2}, -\\dfrac{1}{2}\\right)$\n</div>",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "각 점의 좌표를 $y = -2x^2$에 대입하면 다음과 같다.\nㄱ. $-2(1)^2 = -2$ (그래프 위)\nㄴ. $-2(-2)^2 = -8 \\neq 8$ (그래프 위 아님)\nㄷ. $-2(-3)^2 = -18$ (그래프 위)\nㄹ. $-2\\left(\\dfrac{1}{2}\\right)^2 = -2 \\times \\dfrac{1}{4} = -\\dfrac{1}{2}$ (그래프 위)\n따라서 그래프 위에 있는 점은 ㄱ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 점의 $x, y$ 좌표를 $y=-2x^2$에 대입해 등식이 성립하는 점만 고른다.",
    "level": "하",
    "primaryMethod": "각 점의 $x$좌표를 대입한 함숫값과 $y$좌표가 일치하는지 확인한다.",
    "decisiveStep": "음수 제곱 부호와 분수 대입을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프 위의 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "〈보기〉 그래프 위의 점 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2, 4개의 점"
          }
        ],
        "goal": [
          {
            "term": "그래프 위의 점"
          }
        ],
        "method": [
          {
            "term": "좌표 대입"
          }
        ],
        "condition": []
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 위 꼭짓점과 y절편에서 이차함수 식 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "평행이동"
    ],
    "content": "그림과 같이 꼭짓점의 좌표가 $(-2, 0)$이고 점 $(0, -12)$를 지나는 포물선을 그래프로 하는 이차함수의 식은? [3점]",
    "choices": [
      "$y = -3(x - 2)^2$",
      "$y = -3(x + 2)^2$",
      "$y = 3(x + 2)^2$",
      "$y = -2(x + 2)^2$",
      "$y = -3x^2 - 2$"
    ],
    "answer": "②",
    "solution": "꼭짓점의 좌표가 $(-2, 0)$이므로 이차함수의 식을 $y = a(x + 2)^2$이라 두자.\n이 그래프가 점 $(0, -12)$를 지나므로 대입하면\n$-12 = a(0 + 2)^2 \\implies 4a = -12 \\implies a = -3$\n따라서 구하는 이차함수의 식은 $y = -3(x + 2)^2$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "꼭짓점 (-2, 0), y절편 (0, -12)인 위로 볼록한 포물선 y=-3(x+2)^2 작도 엔진 연동 대기",
      "diagramType": "parabola_vertex_on_xaxis",
      "elements": [
        "좌표평면 및 원점 O",
        "꼭짓점 (-2, 0)",
        "y절편 (0, -12)",
        "위로 볼록한 포물선"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $(-2, 0)$으로 $y=a(x+2)^2$을 세우고 $(0, -12)$를 대입해 $a$를 결정한다.",
    "level": "중",
    "primaryMethod": "$y=a(x-p)^2$ 꼴에 $p=-2$와 지나는 점 $(0, -12)$를 대입한다.",
    "decisiveStep": "꼭짓점의 $x$좌표가 $-2$일 때 $(x+2)^2$ 부호에 유의하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2의 그래프",
      "l4": "식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점과 y절편으로 y=a(x-p)^2 식 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (-2, 0), y절편 (0, -12)"
          }
        ],
        "goal": [
          {
            "term": "이차함수의 식"
          }
        ],
        "method": [
          {
            "term": "표준형 대입"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 방향 평행이동 후 지나는 점으로 이동 거리 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "이차함수의 그래프"
    ],
    "content": "이차함수 $y = 4x^2$의 그래프를 $x$축의 방향으로 $p$만큼 평행이동하면 점 $(3, 36)$을 지난다. 이때 $p$의 값은? (단, $p \\neq 0$) [4점]",
    "choices": [
      "$6$",
      "$-6$",
      "$3$",
      "$-3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "이차함수 $y = 4x^2$의 그래프를 $x$축의 방향으로 $p$만큼 평행이동한 식은\n$y = 4(x - p)^2$\n이 그래프가 점 $(3, 36)$을 지나므로 대입하면\n$36 = 4(3 - p)^2 \\implies (3 - p)^2 = 9 \\implies 3 - p = \\pm 3$\n따라서 $p = 0$ 또는 $p = 6$이고, $p \\neq 0$이므로 $p = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 식 $y=4(x-p)^2$에 $(3, 36)$을 대입해 $p \\neq 0$인 값을 찾는다.",
    "level": "중",
    "primaryMethod": "$y=4(x-p)^2$에 점을 대입해 이차방정식 $(3-p)^2=9$를 푼다.",
    "decisiveStep": "$p=0$과 $p=6$ 중 $p \\neq 0$ 조건으로 $p=6$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동 미지수 p 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=4x^2, 점 (3, 36)"
          }
        ],
        "goal": [
          {
            "term": "평행이동 거리 p"
          }
        ],
        "method": [
          {
            "term": "평행이동 식 대입"
          }
        ],
        "condition": [
          {
            "term": "p != 0"
          }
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=-3x^2+2 그래프 성질 〈보기〉 참인 개수",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "평행이동"
    ],
    "content": "이차함수 $y = -3x^2 + 2$의 그래프에 대한 다음 〈보기〉의 설명 중 옳은 것의 개수는? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 위로 볼록한 포물선이다.<br>\nㄴ. 이차함수 $y = -5x^2$의 그래프보다 폭이 넓다.<br>\nㄷ. $x > 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.<br>\nㄹ. $x$축과 서로 다른 두 점에서 만난다.<br>\nㅁ. 제$1, 2, 3, 4$사분면을 모두 지난다.\n</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $x^2$의 계수 $-3 < 0$이므로 위로 볼록한 포물선이다. (참)\nㄴ. $|-3| < |-5|$이므로 $y = -5x^2$보다 폭이 넓다. (참)\nㄷ. 축 $x = 0$의 오른쪽($x > 0$)에서 $x$가 증가하면 $y$는 감소한다. (참)\nㄹ. 꼭짓점 $(0, 2)$가 $x$축 위쪽에 있고 위로 볼록하므로 $x$축과 서로 다른 두 점에서 만난다. (참)\nㅁ. $x$절편이 양수와 음수에 각각 존재하고 $y$절편이 $2 > 0$이므로 제$1, 2, 3, 4$사분면을 모두 지난다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ의 $5$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=-3x^2+2$의 볼록 방향, 폭, 증감, $x$축 교점, 지나는 사분면을 모두 판별한다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(0, 2)$와 위로 볼록한 개형을 그려 5개 명제를 각각 확인한다.",
    "decisiveStep": "꼭짓점이 $(0, 2)$이고 위로 볼록하면 4개 사분면을 모두 지남을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+q의 그래프",
      "l4": "그래프의 성질 종합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y=ax^2+q 성질 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-3x^2+2, 5개 명제"
          }
        ],
        "goal": [
          {
            "term": "옳은 것의 개수"
          }
        ],
        "method": [
          {
            "term": "그래프 성질 판별"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선 사이 색칠된 영역에 속하는 이차함수 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "그래프의 폭"
    ],
    "content": "그림은 두 이차함수 $y = 5x^2$과 $y = -2x^2$의 그래프를 그린 것이다. 다음 〈보기〉의 이차함수 중 그 그래프가 색칠한 부분에 속하는 것만을 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $y = -3x^2$ &nbsp;&nbsp; ㄴ. $y = -\\dfrac{1}{3}x^2$<br>\nㄷ. $y = 4x^2$ &nbsp;&nbsp; ㄹ. $y = 6x^2$\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "색칠한 부분은 두 그래프 $y = -2x^2$과 $y = 5x^2$ 사이의 영역이므로, 이차함수 $y = ax^2$의 그래프가 이 영역에 속하려면 $x \\neq 0$인 모든 $x$에 대하여\n$-2x^2 \\le ax^2 \\le 5x^2 \\implies -2 \\le a \\le 5$\n이어야 한다.\nㄱ. $a = -3$은 범위에 속하지 않는다.\nㄴ. $a = -\\dfrac{1}{3}$은 범위에 속한다.\nㄷ. $a = 4$는 범위에 속한다.\nㄹ. $a = 6$은 범위에 속하지 않는다.\n따라서 색칠한 부분에 속하는 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "아래로 볼록한 y=5x^2과 위로 볼록한 y=-2x^2 사이의 양쪽 바깥 영역이 색칠된 그래프 작도 엔진 연동 대기",
      "diagramType": "shaded_region_between_parabolas",
      "elements": [
        "좌표평면 및 원점 O",
        "y=5x^2 포물선",
        "y=-2x^2 포물선",
        "두 포물선 사이 색칠 영역"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선 사이 영역의 부등식 조건 $-2 \\le a \\le 5$를 이용해 〈보기〉를 판별한다.",
    "level": "상",
    "primaryMethod": "위쪽 경계 $y=5x^2$과 아래쪽 경계 $y=-2x^2$ 사이의 계수 범위 $-2 \\le a \\le 5$를 구한다.",
    "decisiveStep": "음수 계수($a \\ge -2$)와 양수 계수($a \\le 5$)를 합쳐 $-2 \\le a \\le 5$로 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 폭과 영역"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 포물선 사이 영역 조건"
    },
    "crossConceptKeys": [
      "CC_INEQUALITY_COEFF"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=5x^2, y=-2x^2 사이 색칠 영역"
          }
        ],
        "goal": [
          {
            "term": "영역에 속하는 식"
          }
        ],
        "method": [
          {
            "term": "계수 범위 부등식"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 그래프의 개형과 꼭짓점 위치로 계수 부호 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형",
      "계수의 부호"
    ],
    "content": "이차함수 $y = a(x - p)^2 + q$의 그래프가 그림과 같을 때, $a, p, q$의 부호는? [4점]",
    "choices": [
      "$a > 0, \\; p > 0, \\; q < 0$",
      "$a > 0, \\; p < 0, \\; q < 0$",
      "$a < 0, \\; p > 0, \\; q < 0$",
      "$a > 0, \\; p > 0, \\; q > 0$",
      "$a < 0, \\; p < 0, \\; q > 0$"
    ],
    "answer": "①",
    "solution": "그래프가 아래로 볼록하므로 $a > 0$이다.\n꼭짓점 $(p, q)$가 제$4$사분면($y$축 오른쪽, $x$축 아래쪽)에 있으므로 $p > 0, \\; q < 0$이다.\n따라서 $a > 0, \\; p > 0, \\; q < 0$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "아래로 볼록하고 꼭짓점이 제4사분면에 위치한 포물선 그래프 작도 엔진 연동 대기",
      "diagramType": "parabola_vertex_q4",
      "elements": [
        "x축, y축, 원점 O",
        "꼭짓점이 제4사분면에 있는 아래로 볼록한 포물선"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 볼록 방향으로 $a$의 부호를, 꼭짓점의 사분면 위치로 $p, q$의 부호를 정한다.",
    "level": "하",
    "primaryMethod": "아래로 볼록 $\\implies a>0$, 제4사분면 꼭짓점 $\\implies p>0, q<0$을 적용한다.",
    "decisiveStep": "표준형 $y=a(x-p)^2+q$에서 꼭짓점이 $(p, q)$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "계수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "표준형 그래프 계수 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=a(x-p)^2+q 그래프"
          }
        ],
        "goal": [
          {
            "term": "a, p, q의 부호"
          }
        ],
        "method": [
          {
            "term": "볼록 방향 및 꼭짓점 위치"
          }
        ],
        "condition": []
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
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해·제곱근·근의 공식을 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "서술형"
    ],
    "content": "[서술형 1] 다음 이차방정식을 풀어라. [6점]\n\n(1) $x^2 + 2x - 24 = 0$ (2점)\n(2) $(x - 3)^2 = 7$ (2점)\n(3) $\\dfrac{1}{4}x^2 = \\dfrac{1}{2}x + \\dfrac{1}{8}$ (2점)",
    "choices": [],
    "answer": "(1) $x = -6$ 또는 $x = 4$, (2) $x = 3 \\pm \\sqrt{7}$, (3) $x = \\dfrac{2 \\pm \\sqrt{6}}{2}$",
    "solution": "(1) $x^2 + 2x - 24 = (x + 6)(x - 4) = 0$이므로 $x = -6$ 또는 $x = 4$이다.\n(2) $(x - 3)^2 = 7$에서 제곱근을 취하면 $x - 3 = \\pm\\sqrt{7}$이므로 $x = 3 \\pm \\sqrt{7}$이다.\n(3) 양변에 $8$을 곱하여 정리하면\n$2x^2 = 4x + 1 \\implies 2x^2 - 4x - 1 = 0$\n근의 공식에 대입하면\n$x = \\dfrac{4 \\pm \\sqrt{(-4)^2 - 4 \\cdot 2 \\cdot (-1)}}{2 \\cdot 2} = \\dfrac{4 \\pm \\sqrt{24}}{4} = \\dfrac{4 \\pm 2\\sqrt{6}}{4} = \\dfrac{2 \\pm \\sqrt{6}}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해, 제곱근, 분수 계수 정수화 후 근의 공식을 각각 적용한다.",
    "level": "중",
    "primaryMethod": "세 소문항의 식 형태에 맞는 가장 효율적인 풀이법을 선택한다.",
    "decisiveStep": "(3)에서 $\\sqrt{24}=2\\sqrt{6}$을 꺼내 분자·분모를 $2$로 약분하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "다양한 이차방정식의 풀이",
      "l4": "종합 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 3종 풀이 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "3개의 이차방정식"
          }
        ],
        "goal": [
          {
            "term": "각 방정식의 해"
          }
        ],
        "method": [
          {
            "term": "인수분해·제곱근·근의 공식"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "쏘아 올린 물체의 낙하 시간 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "높이",
      "서술형"
    ],
    "content": "[서술형 2] 지면으로부터 $30\\text{ m}$ 높이의 건물 꼭대기에서 초속 $25\\text{ m}$로 똑바로 위로 쏘아 올린 물체의 $t$초 후의 높이는 $(-5t^2 + 25t + 30)\\text{ m}$라고 한다. 이 물체가 다시 땅에 떨어질 때까지 걸리는 시간을 구하여라. [4점]",
    "choices": [],
    "answer": "$6$초",
    "solution": "물체가 땅에 떨어지는 순간의 높이는 $0\\text{ m}$이므로\n$-5t^2 + 25t + 30 = 0$\n양변을 $-5$로 나누면\n$t^2 - 5t - 6 = 0 \\implies (t - 6)(t + 1) = 0$\n$t = 6$ 또는 $t = -1$인데, 시간은 양수($t > 0$)이므로 구하는 시간은 $6$초이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "높이 $= 0$을 대입해 이차방정식을 풀고 $t > 0$인 해를 구한다.",
    "level": "하",
    "primaryMethod": "$-5t^2+25t+30=0$의 양변을 $-5$로 나누어 인수분해한다.",
    "decisiveStep": "음수 해 $t=-1$을 버리고 양수 해 $t=6$을 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "속력·높이 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "물체 낙하 시간 이차방정식 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "t초 후 높이 -5t^2+25t+30"
          }
        ],
        "goal": [
          {
            "term": "땅에 떨어질 때까지 걸리는 시간"
          }
        ],
        "method": [
          {
            "term": "높이=0 대입 후 인수분해"
          }
        ],
        "condition": [
          {
            "term": "t > 0"
          }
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
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 이차함수의 꼭짓점·축·증가 구간·볼록 방향",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형",
      "그래프의 성질",
      "서술형"
    ],
    "content": "[서술형 3] 다음은 이차함수 $y = -4(x + 3)^2 + 5$의 그래프에 대한 설명이다. [ ] 안에 알맞은 것을 써넣어라. [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n이차함수 $y = -4(x + 3)^2 + 5$의 그래프의 꼭짓점의 좌표는 [ (가) ]이다. 축의 방정식은 [ (나) ]이고, [ (다) ]인 범위에서 $x$의 값이 증가할 때, $y$의 값도 증가한다.<br>\n또, 이 이차함수의 그래프는 [ (라) ]로 볼록한 포물선이다.\n</div>",
    "choices": [],
    "answer": "(가) $(-3, 5)$, (나) $x = -3$, (다) $x < -3$, (라) 위",
    "solution": "$y = -4(x + 3)^2 + 5$는 표준형 $y = a(x - p)^2 + q$에서 $a = -4, \\; p = -3, \\; q = 5$인 경우이다.\n따라서 꼭짓점의 좌표는 $(-3, 5)$이고, 축의 방정식은 $x = -3$이다.\n$a = -4 < 0$이므로 위로 볼록한 포물선이며, 축의 왼쪽인 $x < -3$인 범위에서 $x$의 값이 증가할 때 $y$의 값도 증가한다.\n그러므로 (가) $(-3, 5)$, (나) $x = -3$, (다) $x < -3$, (라) 위이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 $y=-4(x+3)^2+5$에서 꼭짓점, 축, 증가 구간, 볼록 방향을 읽는다.",
    "level": "하",
    "primaryMethod": "표준형의 계수 $a=-4, p=-3, q=5$를 해석해 빈칸을 채운다.",
    "decisiveStep": "위로 볼록할 때 $x$ 증가 시 $y$도 증가하는 구간이 축의 왼쪽($x < -3$)임을 적는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "표준형 그래프 성질 빈칸 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-4(x+3)^2+5"
          }
        ],
        "goal": [
          {
            "term": "(가)~(라) 빈칸 채우기"
          }
        ],
        "method": [
          {
            "term": "표준형 해석"
          }
        ],
        "condition": []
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
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선과 직선의 두 교점 및 사다리꼴 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수와 일차함수의 교점",
      "사다리꼴 넓이",
      "서술형"
    ],
    "content": "[서술형 4] 그림과 같이 이차함수 $y = x^2$의 그래프와 일차함수 $y = 2x + 3$의 그래프가 서로 두 점 $\\mathrm{P, S}$에서 만나고 있다. 두 점 $\\mathrm{P, S}$에서 $x$축에 내린 수선의 발을 각각 $\\mathrm{Q, R}$이라 할 때, 두 점 $\\mathrm{P, S}$의 좌표를 구하고, 사다리꼴 $\\mathrm{PQRS}$의 넓이를 구하여라. [6점]",
    "choices": [],
    "answer": "$\\mathrm{P}(-1, 1)$, $\\mathrm{S}(3, 9)$, 넓이: $20$",
    "solution": "두 그래프의 교점의 $x$좌표는 연립방정식 $x^2 = 2x + 3$의 해와 같다.\n$x^2 - 2x - 3 = 0 \\implies (x + 1)(x - 3) = 0 \\implies x = -1$ 또는 $x = 3$\n이를 $y = 2x + 3$에 대입하면 $x = -1$일 때 $y = 1$, $x = 3$일 때 $y = 9$이므로\n두 교점의 좌표는 $\\mathrm{P}(-1, 1)$, $\\mathrm{S}(3, 9)$이다.\n두 점 $\\mathrm{P, S}$에서 $x$축에 내린 수선의 발은 각각 $\\mathrm{Q}(-1, 0)$, $\\mathrm{R}(3, 0)$이므로\n$\\overline{\\mathrm{PQ}} = 1$, $\\overline{\\mathrm{RS}} = 9$, $\\overline{\\mathrm{QR}} = 3 - (-1) = 4$\n따라서 사다리꼴 $\\mathrm{PQRS}$의 넓이는\n$\\dfrac{(\\overline{\\mathrm{PQ}} + \\overline{\\mathrm{RS}}) \\times \\overline{\\mathrm{QR}}}{2} = \\dfrac{(1 + 9) \\times 4}{2} = 20$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 y=x^2과 직선 y=2x+3의 두 교점 P(-1,1), S(3,9) 및 x축 수선의 발 Q, R로 이루어진 사다리꼴 작도 엔진 연동 대기",
      "diagramType": "parabola_line_trapezoid",
      "elements": [
        "포물선 y=x^2",
        "직선 y=2x+3",
        "교점 P, S",
        "x축 수선의 발 Q, R"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립방정식 $x^2=2x+3$으로 두 교점 좌표를 구하고 사다리꼴의 윗변·아랫변·높이를 계산한다.",
    "level": "상",
    "primaryMethod": "$x^2=2x+3$을 풀어 교점 $\\mathrm{P, S}$를 구한 뒤 수선의 발을 이용해 넓이를 구한다.",
    "decisiveStep": "높이 $\\overline{\\mathrm{QR}}=3-(-1)=4$와 윗변·아랫변 길이 $1, 9$를 대입해 $20$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 활용",
      "l4": "직선과의 교점과 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선·직선 교점 사다리꼴 넓이 서술형"
    },
    "crossConceptKeys": [
      "CC_PARABOLA_LINE_INTERSECTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_DS_1F_U2_25",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=x^2, y=2x+3, 교점 P, S, 수선의 발 Q, R"
          }
        ],
        "goal": [
          {
            "term": "P, S 좌표 및 사다리꼴 PQRS 넓이"
          }
        ],
        "method": [
          {
            "term": "연립방정식 및 사다리꼴 넓이"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
