/* 2022학년도 향림중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "22_향림중_1학기_기말_중3_유사2";
window.examDisplayTitle = "22_향림중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "22_향림중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/22_향림중_1학기_기말_중3_수학.js",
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "세 다항식의 공통인 인수",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "인수분해"
    ],
    "content": "다음 세 다항식 $x^2 - 4$, $2x^2 + 4x$, $x^2 + 5x + 6$의 공통인 인수는? [3점]",
    "choices": [
      "$x - 2$",
      "$x + 2$",
      "$x$",
      "$x + 3$",
      "$2x$"
    ],
    "answer": "②",
    "solution": "- $x^2 - 4 = (x + 2)(x - 2)$\n- $2x^2 + 4x = 2x(x + 2)$\n- $x^2 + 5x + 6 = (x + 2)(x + 3)$\n따라서 세 다항식의 공통인 인수는 $x + 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 다항식을 각각 인수분해하여 공통으로 들어 있는 일차 인수를 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "세 다항식을 모두 인수분해해 공통인 인수를 찾는다.",
    "decisiveStep": "세 식 모두 $(x+2)$를 인수로 가짐을 확인하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "세 다항식 공통인수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "세다항식"
          }
        ],
        "goal": [
          {
            "term": "공통인수"
          }
        ],
        "method": [
          {
            "term": "인수분해"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식이 아닌 것 판별",
    "category": "이차방정식의 풀이",
    "tags": [
      "이차방정식",
      "보기형"
    ],
    "content": "다음 〈보기〉에서 $x$에 대한 이차방정식이 **아닌** 것만을 있는 대로 고른 것은? [3점]\n\n〈보기〉\nㄱ. $x^2 - 3x + 2$\nㄴ. $3x^2 - 2x = 3x(x - 1)$\nㄷ. $(x - 1)(x + 4) = 2x^2$\nㄹ. $x^3 - 2x^2 = x^3 + 5x - 1$",
    "choices": [
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ",
      "ㄱ, ㄴ"
    ],
    "answer": "⑤",
    "solution": "- ㄱ. 등호가 없으므로 방정식이 아니다.\n- ㄴ. $3x^2 - 2x = 3x^2 - 3x \\implies x = 0$ (일차방정식)\n- ㄷ. $x^2 + 3x - 4 = 2x^2 \\implies -x^2 + 3x - 4 = 0$ (이차방정식)\n- ㄹ. $-2x^2 - 5x + 1 = 0$ (이차방정식)\n따라서 이차방정식이 아닌 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등호 유무와 최고차항 소거 여부를 확인해 이차방정식이 아닌 것을 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "등식의 형태인지 먼저 보고, 식을 정리해 $x^2$항이 남는지 확인한다.",
    "decisiveStep": "ㄱ이 다항식이고 ㄴ에서 $3x^2$이 소거됨을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 아닌 것 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "네개식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식아닌것"
          }
        ],
        "method": [
          {
            "term": "등호·차수판별"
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
    "conceptClusterKey": "대입을 통한 해 판별",
    "category": "이차방정식의 풀이",
    "tags": [
      "이차방정식의 해",
      "대입"
    ],
    "content": "다음 중 $[\\quad]$ 안의 수가 주어진 이차방정식의 **해인** 것은? [3점]",
    "choices": [
      "$x^2 - 3x - 4 = 0 \\quad [\\ 1\\ ]$",
      "$(x + 2)(2x - 1) = 0 \\quad [\\ -1\\ ]$",
      "$x^2 - 9 = 0 \\quad [\\ 0\\ ]$",
      "$3x^2 + 5x - 2 = 0 \\quad [\\ -2\\ ]$",
      "$x^2 + 4x = 0 \\quad [\\ 4\\ ]$"
    ],
    "answer": "④",
    "solution": "각 방정식에 $[\\quad]$ 안의 수를 대입하면 다음과 같다.\n- $x^2 - 3x - 4 = 0$에 $x = 1$ 대입: $1 - 3 - 4 = -6 \\ne 0$\n- $(x + 2)(2x - 1) = 0$에 $x = -1$ 대입: $1 \\times (-3) = -3 \\ne 0$\n- $x^2 - 9 = 0$에 $x = 0$ 대입: $-9 \\ne 0$\n- $3x^2 + 5x - 2 = 0$에 $x = -2$ 대입: $3(-2)^2 + 5(-2) - 2 = 12 - 10 - 2 = 0$ (참)\n- $x^2 + 4x = 0$에 $x = 4$ 대입: $16 + 16 = 32 \\ne 0$\n따라서 해인 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대괄호 안의 수를 대입해 등식이 참이 되는 방정식을 찾는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 수를 $x$에 대입해 좌변이 $0$이 되는 것을 고른다.",
    "decisiveStep": "$3(-2)^2 + 5(-2) - 2 = 0$을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "해인 것 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개방정식과수"
          }
        ],
        "goal": [
          {
            "term": "해인것"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제곱근을 이용한 풀이",
    "category": "이차방정식의 풀이",
    "tags": [
      "제곱근 풀이",
      "완전제곱식"
    ],
    "content": "이차방정식 $2(x - 3)^2 = 36$을 풀면? [3점]",
    "choices": [
      "$x = -3 \\pm 3\\sqrt{2}$",
      "$x = 3 \\pm 2\\sqrt{3}$",
      "$x = 3 \\pm 6\\sqrt{2}$",
      "$x = -15$ 또는 $x = 21$",
      "$x = 3 \\pm 3\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "양변을 $2$로 나누면 $(x - 3)^2 = 18$\n$x - 3 = \\pm\\sqrt{18} = \\pm 3\\sqrt{2}$\n따라서 $x = 3 \\pm 3\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 $2$로 나눈 뒤 제곱근을 이용해 해를 구하고 근호를 간단히 하는 문항이다.",
    "level": "하",
    "primaryMethod": "양변을 $2$로 나누고 제곱근을 취해 $\\sqrt{18}=3\\sqrt{2}$로 정리한다.",
    "decisiveStep": "이항 부호와 $\\sqrt{18}=3\\sqrt{2}$의 정리를 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT",
      "templateKey": null,
      "why": "제곱근 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2(x-3)^2=36"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "전개식의 일차항 계수와 상수항",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의 곱셈",
      "계수 비교"
    ],
    "content": "$3(2x + 1)(x - a)$를 전개하였을 때 $x$의 계수가 $-9$이면, 상수항은? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "$-12$",
      "$-6$",
      "$-3$",
      "$-2$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$3(2x + 1)(x - a) = 3\\{2x^2 + (1 - 2a)x - a\\} = 6x^2 + 3(1 - 2a)x - 3a$\n$x$의 계수가 $-9$이므로 $3(1 - 2a) = -9 \\implies 1 - 2a = -3 \\implies 2a = 4 \\implies a = 2$\n따라서 상수항은 $-3a = -3 \\times 2 = -6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 $x$의 계수 조건으로 상수 $a$를 구한 뒤 상수항을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "전개식에서 $x$의 계수 $3(1-2a)=-9$를 풀어 $a$를 구하고 $-3a$를 계산한다.",
    "decisiveStep": "상수 $3$을 상수항에도 분배해 $-3a=-6$을 구하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "일차항 계수로 상수항 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3(2x+1)(x-a)"
          },
          {
            "term": "x계수-9"
          }
        ],
        "goal": [
          {
            "term": "상수항"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "일차항 계수와 상수항이 같을 조건",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의 곱셈",
      "계수 비교"
    ],
    "content": "$(2x + 3)(x - a)$의 전개식에서 $x$의 계수와 상수항이 같을 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$(2x + 3)(x - a) = 2x^2 + (3 - 2a)x - 3a$\n$x$의 계수와 상수항이 같으므로 $3 - 2a = -3a \\implies a = -3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개식의 일차항 계수와 상수항을 등식으로 놓아 상수 $a$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "식을 전개하여 $x$의 계수 $3-2a$와 상수항 $-3a$를 같다고 놓는다.",
    "decisiveStep": "이항 계산 $3-2a=-3a \\implies a=-3$을 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "계수 일치 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(2x+3)(x-a)"
          }
        ],
        "goal": [
          {
            "term": "a"
          }
        ],
        "method": [
          {
            "term": "전개·방정식"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "완전제곱식 항등식 계수 비교",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "계수 비교"
    ],
    "content": "$9x^2 + ax + 49 = (bx - 7)^2$이 모든 실수 $x$에 대하여 성립할 때, 상수 $a, b$ ($b > 0$)에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$-39$",
      "$-21$",
      "$-3$",
      "$39$",
      "$45$"
    ],
    "answer": "①",
    "solution": "$(bx - 7)^2 = b^2x^2 - 14bx + 49$\n$b^2 = 9$이고 $b > 0$이므로 $b = 3$이다.\n따라서 $a = -14b = -14 \\times 3 = -42$이고,\n$a + b = -42 + 3 = -39$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변의 완전제곱식을 전개해 계수를 비교하는 문항이다.",
    "level": "하",
    "primaryMethod": "$(bx-7)^2$을 전개해 $b^2=9$에서 양수 $b$를 구하고 $a=-14b$를 계산한다.",
    "decisiveStep": "중간항의 음수 부호 $-14b = -42$를 정확히 구해 $a+b=-39$를 얻는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "완전제곱식 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "9x^2+ax+49=(bx-7)^2"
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
        "condition": [
          {
            "term": "b>0"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해 판별",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "부호 판별"
    ],
    "content": "다음 중 다항식의 인수분해가 **옳은** 것은? [4점]",
    "choices": [
      "$9x^2 - 6x + 1 = (3x + 1)^2$",
      "$-2x^2 + 5x + 3 = -(2x + 1)(x - 3)$",
      "$x^2 - 9y^2 = (x - 9y)(x + 9y)$",
      "$x^2 - 2x - 15 = (x - 3)(x + 5)$",
      "$4x^2 + 7x - 2 = (2x - 1)(2x + 2)$"
    ],
    "answer": "②",
    "solution": "- $9x^2 - 6x + 1 = (3x - 1)^2$ (부호 오류)\n- $-2x^2 + 5x + 3 = -(2x^2 - 5x - 3) = -(2x + 1)(x - 3)$ (옳음)\n- $x^2 - 9y^2 = (x - 3y)(x + 3y)$ (제곱근 오류)\n- $x^2 - 2x - 15 = (x + 3)(x - 5)$ (부호 오류)\n- $(2x - 1)(2x + 2) = 4x^2 + 2x - 2$ (계수 오류)\n따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 최고차항 계수를 묶어 인수분해한 식을 여러 오류 선지 중에서 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "우변을 전개해 좌변과 부호·계수가 모두 일치하는 식을 찾는다.",
    "decisiveStep": "$-(2x+1)(x-3) = -(2x^2-5x-3) = -2x^2+5x+3$을 확인하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "옳은 인수분해 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개인수분해식"
          }
        ],
        "goal": [
          {
            "term": "옳은것"
          }
        ],
        "method": [
          {
            "term": "전개검산"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 인수분해 판별",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "보기형"
    ],
    "content": "다음 〈보기〉 중 완전제곱식으로 인수분해되는 것만을 있는 대로 고른 것은? [4점]\n\n〈보기〉\nㄱ. $9a^2 - 12ab + 4b^2$\nㄴ. $x^2 + 8x - 16$\nㄷ. $\\dfrac{1}{4}x^2 + x + 1$\nㄹ. $16x^2 + 8x + 4$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "- ㄱ. $(3a - 2b)^2$ (완전제곱식)\n- ㄴ. 상수항이 $-16 < 0$이므로 완전제곱식이 아니다.\n- ㄷ. $\\left(\\dfrac{1}{2}x + 1\\right)^2$ (완전제곱식)\n- ㄹ. $2 \\times 4x \\times 2 = 16x \\ne 8x$이므로 완전제곱식이 아니다.\n따라서 완전제곱식으로 인수분해되는 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수와 두 문자가 포함된 다항식 중 완전제곱식이 되는 것을 가려내는 보기형 문항이다.",
    "level": "중",
    "primaryMethod": "각 식이 $A^2 \\pm 2AB + B^2$ 꼴인지 확인한다.",
    "decisiveStep": "분수 계수 ㄷ이 $(\\frac{1}{2}x+1)^2$임을 확인하고 ㄹ의 계수 함정을 피하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "완전제곱식 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "네개다항식"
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
    "hold": ""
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "잘못 보고 인수분해한 이차식 복원",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "계수 복원"
    ],
    "content": "$x^2$의 계수가 $3$인 어떤 이차식을 인수분해하는데, 지민이는 $x$의 계수를 잘못 보아 $(3x - 1)(x + 10)$으로 인수분해하였고, 현우는 상수항을 잘못 보아 $(3x - 1)(x - 4)$로 인수분해하였다. 처음 이차식을 바르게 인수분해한 것은? [4점]",
    "choices": [
      "$(3x + 2)(x - 5)$",
      "$(3x - 2)(x + 5)$",
      "$(3x + 5)(x - 2)$",
      "$(3x - 5)(x + 2)$",
      "$(3x + 1)(x - 10)$"
    ],
    "answer": "①",
    "solution": "지민이는 $x$의 계수만 잘못 보았으므로 상수항은 바르게 구하였다.\n$(3x - 1)(x + 10) = 3x^2 + 29x - 10$에서 상수항은 $-10$이다.\n현우는 상수항만 잘못 보았으므로 $x$의 계수는 바르게 구하였다.\n$(3x - 1)(x - 4) = 3x^2 - 13x + 4$에서 $x$의 계수는 $-13$이다.\n따라서 처음 이차식은 $3x^2 - 13x - 10$이고, 이를 바르게 인수분해하면\n$3x^2 - 13x - 10 = (3x + 2)(x - 5)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$의 계수가 $3$인 이차식에서 바르게 본 상수항과 $x$의 계수를 복원해 바르게 인수분해하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "두 식을 전개해 상수항 $-10$과 $x$의 계수 $-13$을 추출하여 원래 식을 복원한다.",
    "decisiveStep": "$3x^2-13x-10 = (3x+2)(x-5)$로 대각선 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "계수 3 잘못 본 식 복원"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "지민(3x-1)(x+10)"
          },
          {
            "term": "현우(3x-1)(x-4)"
          }
        ],
        "goal": [
          {
            "term": "바른인수분해"
          }
        ],
        "method": [
          {
            "term": "전개·계수복원·인수분해"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "직사각형 넓이와 둘레 활용",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "직사각형의 둘레"
    ],
    "content": "넓이가 $3x^2 + 10x - 8$이고 세로의 길이가 $x + 4$인 직사각형의 **둘레의 길이**는? (단, $x > \\dfrac{2}{3}$이다.) [4점]",
    "choices": [
      "$8x + 4$",
      "$4x + 2$",
      "$3x - 2$",
      "$8x - 4$",
      "$6x + 4$"
    ],
    "answer": "①",
    "solution": "$3x^2 + 10x - 8 = (3x - 2)(x + 4)$이므로 직사각형의 가로의 길이는 $3x - 2$이다.\n따라서 직사각형의 둘레의 길이는\n$2\\{(3x - 2) + (x + 4)\\} = 2(4x + 2) = 8x + 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 넓이를 인수분해하여 가로를 구한 뒤 둘레의 길이를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "넓이 $3x^2+10x-8$을 $(3x-2)(x+4)$로 인수분해해 가로를 찾고 둘레 공식에 대입한다.",
    "decisiveStep": "가로와 세로의 합 $4x+2$에 $2$를 곱해 $8x+4$를 얻는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "직사각형 둘레 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "넓이3x^2+10x-8"
          },
          {
            "term": "세로x+4"
          }
        ],
        "goal": [
          {
            "term": "둘레길이"
          }
        ],
        "method": [
          {
            "term": "인수분해·둘레"
          }
        ],
        "condition": [
          {
            "term": "x>2/3"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근이 주어졌을 때 계수와 다른 한 근",
    "category": "이차방정식의 풀이",
    "tags": [
      "이차방정식의 해",
      "미정계수"
    ],
    "content": "이차방정식 $(x + 6)(x - 6) = ax$의 한 근이 $x = 4$일 때, 상수 $a$의 값과 다른 한 근의 합은? [4점]",
    "choices": [
      "$14$",
      "$4$",
      "$-4$",
      "$-12$",
      "$-14$"
    ],
    "answer": "⑤",
    "solution": "$x = 4$를 대입하면 $(4 + 6)(4 - 6) = 4a \\implies 10 \\times (-2) = 4a \\implies 4a = -20 \\implies a = -5$\n$a = -5$를 대입하여 정리하면 $x^2 - 36 = -5x \\implies x^2 + 5x - 36 = 0$\n$(x + 9)(x - 4) = 0$이므로 다른 한 근은 $x = -9$이다.\n따라서 $a$의 값과 다른 한 근의 합은 $-5 + (-9) = -14$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 꼴 좌변을 가진 방정식에 한 근을 대입해 $a$를 구하고 다른 근과의 합을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=4$를 대입해 $a=-5$를 구한 뒤 식을 정리해 인수분해한다.",
    "decisiveStep": "$a=-5$와 다른 한 근 $-9$를 더해 $-14$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "한 근 대입 후 다른 근 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(x+6)(x-6)=ax"
          },
          {
            "term": "한근4"
          }
        ],
        "goal": [
          {
            "term": "a+다른근"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근 조건과 미정계수",
    "category": "이차방정식의 풀이",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $9x^2 + 12x + 2m - 4 = 0$이 중근을 가질 때, 상수 $m$의 값은? [4점]",
    "choices": [
      "$-2$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$9x^2 + 12x + 2m - 4 = (3x + 2)^2 + (2m - 4 - 4) = 0$이므로\n중근을 가지려면 $2m - 4 = 4 \\implies 2m = 8 \\implies m = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $9$인 이차방정식이 완전제곱식 $=0$ 꼴이 될 상수 조건을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(3x+2)^2=9x^2+12x+4$의 상수항과 $2m-4$를 같다고 놓는다.",
    "decisiveStep": "$2m-4=4$에서 $m=4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 상수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "9x^2+12x+2m-4=0중근"
          }
        ],
        "goal": [
          {
            "term": "m"
          }
        ],
        "method": [
          {
            "term": "완전제곱식조건"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 꼴 변형",
    "category": "이차방정식의 풀이",
    "tags": [
      "완전제곱식",
      "제곱근 풀이"
    ],
    "content": "이차방정식 $2x^2 + 12x - 4 = 0$을 $(x + a)^2 = b$의 꼴로 나타낼 때, 상수 $a, b$에 대하여 $b - a$의 값은? [4점]",
    "choices": [
      "$8$",
      "$9$",
      "$11$",
      "$12$",
      "$14$"
    ],
    "answer": "①",
    "solution": "양변을 $2$로 나누면 $x^2 + 6x - 2 = 0 \\implies x^2 + 6x = 2$\n양변에 $9$를 더하면 $(x + 3)^2 = 11$\n따라서 $a = 3$, $b = 11$이므로 $b - a = 11 - 3 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수로 나눈 뒤 완전제곱식 $(x+a)^2=b$ 꼴로 고치는 문항이다.",
    "level": "하",
    "primaryMethod": "양변을 $2$로 나누고 상수항을 이항해 완전제곱식으로 고친다.",
    "decisiveStep": "$a=3, b=11$에서 $b-a=8$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_COMPLETING_SQUARE",
      "templateKey": null,
      "why": "완전제곱식 꼴 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+12x-4=0"
          }
        ],
        "goal": [
          {
            "term": "b-a"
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
    "hold": ""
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "짝수 근의 공식 유도 과정 추론",
    "category": "이차방정식의 풀이",
    "tags": [
      "근의 공식",
      "완전제곱식",
      "빈칸 추론"
    ],
    "content": "다음은 완전제곱식을 이용하여 이차방정식 $ax^2 + 2b'x + c = 0$ ($a\\ne0$, $b'^2-ac\\ge0$)을 푸는 과정이다. $[\\quad]$ 안에 알맞은 식이 **아닌** 것은? [4점]\n\n$$\\begin{aligned} ax^2 + 2b'x + c &= 0 \\quad (a \\ne 0) \\\\ x^2 + \\dfrac{2b'}{a}x + \\dfrac{c}{a} &= 0 \\\\ x^2 + \\dfrac{2b'}{a}x + \\text{[ (가) ]} &= -\\dfrac{c}{a} + \\text{[ (가) ]} \\\\ (x + \\text{[ (나) ]})^2 &= \\dfrac{b'^2 - ac}{a^2} \\\\ x + \\text{[ (나) ]} &= \\text{[ (다) ]} \\\\ x &= \\dfrac{-b' \\pm \\sqrt{b'^2 - ac}}{a} \\end{aligned}$$",
    "choices": [
      "(가) : $\\dfrac{b'^2}{a^2}$",
      "(가) : $\\left(\\dfrac{b'}{a}\\right)^2$",
      "(나) : $\\dfrac{b'}{a}$",
      "(다) : $\\pm\\dfrac{\\sqrt{b'^2 - 4ac}}{a}$",
      "(다) : $\\pm\\dfrac{\\sqrt{b'^2 - ac}}{a}$"
    ],
    "answer": "④",
    "solution": "- 일차항의 계수 $\\dfrac{2b'}{a}$의 반의 제곱은 $\\left(\\dfrac{b'}{a}\\right)^2 = \\dfrac{b'^2}{a^2}$이므로 (가)에 모두 알맞다.\n- $(x + \\text{[ (나) ]})^2$에서 (나)는 $\\dfrac{b'}{a}$이다.\n- 양변에 제곱근을 취하면 $x+\\dfrac{b'}a=\\pm\\dfrac{\\sqrt{b'^2-ac}}{|a|}$이다. $a<0$이면 두 부호의 순서만 바뀌므로 같은 두 값을 $\\pm\\dfrac{\\sqrt{b'^2-ac}}a$로 쓸 수 있다. (다)에 $\\pm\\dfrac{\\sqrt{b'^2-4ac}}a$는 알맞지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 근의 공식 유도 과정에서 완전제곱식 상수와 제곱근 단계의 잘못된 식을 찾아내는 문항이다.",
    "level": "중",
    "primaryMethod": "유도 과정의 각 빈칸에 들어갈 식을 직접 유도하여 선지와 비교한다.",
    "decisiveStep": "짝수 공식 근호 안은 $b'^2-ac$이지 $b'^2-4ac$가 아님을 가려내는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "짝수 근의 공식 유도 빈칸"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "ax^2+2b'x+c=0유도"
          }
        ],
        "goal": [
          {
            "term": "알맞지않은식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식유도"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "분수 계수 이차방정식의 근의 공식",
    "category": "이차방정식의 풀이",
    "tags": [
      "분수 계수",
      "근의 공식"
    ],
    "content": "이차방정식 $\\dfrac{1}{4}x^2 - \\dfrac{1}{3}x = \\dfrac{1}{6}$을 풀면? [4점]",
    "choices": [
      "$x = \\dfrac{-2 \\pm \\sqrt{10}}{3}$",
      "$x = \\dfrac{4 \\pm \\sqrt{10}}{3}$",
      "$x = \\dfrac{2 \\pm \\sqrt{2}}{3}$",
      "$x = \\dfrac{2 \\pm \\sqrt{22}}{3}$",
      "$x = \\dfrac{2 \\pm \\sqrt{10}}{3}$"
    ],
    "answer": "⑤",
    "solution": "양변에 분모의 최소공배수 $12$를 곱하고 이항하면\n$3x^2 - 4x - 2 = 0$\n근의 공식에 의해\n$x = \\dfrac{-(-2) \\pm \\sqrt{(-2)^2 - 3 \\times (-2)}}{3} = \\dfrac{2 \\pm \\sqrt{10}}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수를 정수로 정리한 뒤 근의 공식을 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "양변에 $12$를 곱해 $3x^2-4x-2=0$으로 고치고 짝수 근의 공식을 적용한다.",
    "decisiveStep": "근호 안 $(-2)^2 - 3(-2) = 10$을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "분수 계수 근의 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "1/4x^2-1/3x=1/6"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "정수화·근의공식"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICALS",
    "conceptClusterKey": "근호 안 완전제곱식의 부호 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의 성질",
      "완전제곱식"
    ],
    "content": "$\\dfrac{1}{3} < a < \\dfrac{4}{3}$일 때, $\\sqrt{a^2 - \\dfrac{2}{3}a + \\dfrac{1}{9}} + \\sqrt{a^2 - \\dfrac{8}{3}a + \\dfrac{16}{9}}$를 간단히 하면? [5점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2a - \\dfrac{5}{3}$",
      "$\\dfrac{5}{3} - 2a$",
      "$\\dfrac{5}{3}$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{a^2 - \\dfrac{2}{3}a + \\dfrac{1}{9}} + \\sqrt{a^2 - \\dfrac{8}{3}a + \\dfrac{16}{9}} = \\sqrt{\\left(a - \\dfrac{1}{3}\\right)^2} + \\sqrt{\\left(a - \\dfrac{4}{3}\\right)^2} = \\left|a - \\dfrac{1}{3}\\right| + \\left|a - \\dfrac{4}{3}\\right|$\n$\\dfrac{1}{3} < a < \\dfrac{4}{3}$이므로 $a - \\dfrac{1}{3} > 0$, $a - \\dfrac{4}{3} < 0$이다.\n따라서 $\\left(a - \\dfrac{1}{3}\\right) - \\left(a - \\dfrac{4}{3}\\right) = \\dfrac{4}{3} - \\dfrac{1}{3} = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 상수항이 포함된 근호 안 완전제곱식을 범위 조건에 따라 간단히 하는 문항이다.",
    "level": "중",
    "primaryMethod": "완전제곱식으로 고쳐 절댓값으로 바꾼 뒤 부호를 판별해 푼다.",
    "decisiveStep": "$a - \\frac{4}{3} < 0$이므로 부호를 바꾸어 꺼내는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "제곱근의 성질",
      "l4": "근호의 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_SIMPLIFICATION",
      "templateKey": null,
      "why": "분수 근호 안 완전제곱식"
    },
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE_SIGN"
    ],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "1/3<a<4/3"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·부호"
          }
        ],
        "condition": [
          {
            "term": "1/3<a<4/3"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해와 근호가 자연수가 될 확률",
    "category": "제곱근과 실수",
    "tags": [
      "인수분해",
      "제곱근",
      "확률"
    ],
    "content": "서로 다른 두 개의 주사위를 동시에 던져서 나온 눈의 수를 각각 $x, y$라 할 때, $\\sqrt{xy - 2x - 3y + 6}$이 **자연수**가 될 확률은? [5점]",
    "choices": [
      "$\\dfrac{1}{12}$",
      "$\\dfrac{1}{9}$",
      "$\\dfrac{5}{36}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{7}{36}$"
    ],
    "answer": "③",
    "solution": "근호 안의 식을 인수분해하면\n$xy - 2x - 3y + 6 = x(y - 2) - 3(y - 2) = (x - 3)(y - 2)$\n$\\sqrt{(x - 3)(y - 2)}$가 자연수가 되려면 $(x - 3)(y - 2)$가 $1$ 이상의 제곱수여야 한다.\n$x, y$는 $1$부터 $6$까지의 자연수이므로 $x - 3 \\in \\{-2, -1, 0, 1, 2, 3\\}$, $y - 2 \\in \\{-1, 0, 1, 2, 3, 4\\}$이다.\n- $(x - 3)(y - 2) = 1$일 때: $(x - 3, y - 2) = (1, 1), (-1, -1) \\implies (x, y) = (4, 3), (2, 1)$ ($2$가지)\n- $(x - 3)(y - 2) = 4$일 때: $(x - 3, y - 2) = (1, 4), (2, 2) \\implies (x, y) = (4, 6), (5, 4)$ ($2$가지)\n- $(x - 3)(y - 2) = 9$일 때: $(x - 3, y - 2) = (3, 3) \\implies (x, y) = (6, 5)$ ($1$가지)\n따라서 조건을 만족하는 순서쌍은 모두 $5$가지이고, 전체 경우의 수는 $36$이므로 구하는 확률은 $\\dfrac{5}{36}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 두 변수 다항식을 인수분해하여 곱이 양의 제곱수가 되는 주사위 눈의 순서쌍을 음수×음수 경우까지 포함해 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$xy-2x-3y+6 = (x-3)(y-2)$로 인수분해한 뒤 곱이 $1, 4, 9$가 되는 순서쌍을 센다.",
    "decisiveStep": "$(x-3, y-2) = (-1, -1)$인 $(2, 1)$을 빠뜨리지 않고 총 $5$가지를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "제곱근의 성질",
      "l4": "근호의 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_NATURAL_NUMBER",
      "templateKey": null,
      "why": "인수분해 제곱근 자연수 확률"
    },
    "crossConceptKeys": [
      "CC_PROBABILITY_CLASSICAL"
    ],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두주사위x,y"
          },
          {
            "term": "√(xy-2x-3y+6)자연수"
          }
        ],
        "goal": [
          {
            "term": "확률"
          }
        ],
        "method": [
          {
            "term": "인수분해·제곱수·확률"
          }
        ],
        "condition": [
          {
            "term": "1≤x,y≤6"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "두 정사각형의 넓이의 합 활용",
    "category": "이차방정식의 활용",
    "tags": [
      "이차방정식의 활용",
      "도형"
    ],
    "content": "다음 그림과 같이 길이가 $12\\text{ cm}$인 선분 $\\text{AB}$ 위에 점 $\\text{P}$를 잡아 $\\overline{\\text{AP}}$와 $\\overline{\\text{BP}}$를 각각 한 변으로 하는 두 정사각형을 만들었다. 두 정사각형의 넓이의 합이 $74\\text{ cm}^2$일 때, $\\overline{\\text{BP}}$의 길이는? (단, $\\overline{\\text{AP}} > \\overline{\\text{BP}}$이다.) [5점]",
    "choices": [
      "$2\\text{ cm}$",
      "$3\\text{ cm}$",
      "$4\\text{ cm}$",
      "$5\\text{ cm}$",
      "$7\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\text{BP}} = x\\text{ cm}$라 하면 $\\overline{\\text{AP}} = (12 - x)\\text{ cm}$이고, $\\overline{\\text{AP}} > \\overline{\\text{BP}}$이므로 $0 < x < 6$이다.\n두 정사각형의 넓이의 합이 $74\\text{ cm}^2$이므로\n$x^2 + (12 - x)^2 = 74$\n$2x^2 - 24x + 144 = 74 \\implies 2x^2 - 24x + 70 = 0 \\implies x^2 - 12x + 35 = 0$\n$(x - 5)(x - 7) = 0 \\implies x = 5$ 또는 $x = 7$\n$0 < x < 6$이므로 $\\overline{\\text{BP}} = 5\\text{ cm}$이다.",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "image": "assets/images/22_향림중_1학기_기말_중3_유사2/q19-problem.svg",
    "imageAlt": "선분 AB의 길이는 12 cm이고, P가 그 선분에 있다. AP를 한 변으로 하는 정사각형이 BP를 한 변으로 하는 정사각형보다 크다. 그림은 길이를 재는 용도가 아니다.",
    "imageCaption": "길이 12 cm인 선분 위의 두 정사각형",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_향림중_1학기_기말_중3_유사2/q19-problem.plan.json",
      "reason": "선분 AB의 길이는 12 cm이고, P가 그 선분에 있다. AP를 한 변으로 하는 정사각형이 BP를 한 변으로 하는 정사각형보다 크다. 그림은 길이를 재는 용도가 아니다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 분할로 만든 두 정사각형의 넓이 합 방정식을 세우고 대소 조건으로 짧은 변을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\text{BP}}=x$로 두고 $x^2+(12-x)^2=74$를 풀어 $0<x<6$인 해를 고른다.",
    "decisiveStep": "두 해 $5, 7$ 중 $\\overline{\\text{AP}}>\\overline{\\text{BP}}$ 조건에 맞는 $5\\text{ cm}$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "두 정사각형 넓이 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "AB=12"
          },
          {
            "term": "넓이합74"
          }
        ],
        "goal": [
          {
            "term": "BP길이"
          }
        ],
        "method": [
          {
            "term": "방정식작성·인수분해"
          }
        ],
        "condition": [
          {
            "term": "AP>BP"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "정사각형 변 위를 움직이는 두 동점",
    "category": "이차방정식의 활용",
    "tags": [
      "이차방정식의 활용",
      "동점"
    ],
    "content": "다음 그림과 같이 한 변의 길이가 $15\\text{ cm}$인 정사각형 $\\text{OABC}$에서 점 $\\text{P}$는 점 $\\text{O}$에서 출발하여 $\\overline{\\text{OA}}$ 위를 점 $\\text{A}$까지 매초 $3\\text{ cm}$의 속력으로 움직이고, 점 $\\text{Q}$는 점 $\\text{C}$에서 출발하여 $\\overline{\\text{CO}}$ 위를 점 $\\text{O}$까지 매초 $2\\text{ cm}$의 속력으로 움직인다. 두 점 $\\text{P}, \\text{Q}$가 동시에 출발할 때, 몇 초 후에 처음으로 $\\triangle\\text{OPQ}$의 넓이가 $27\\text{ cm}^2$가 되는가? [5점]",
    "choices": [
      "$6$초 후",
      "$3$초 후",
      "$\\dfrac{5}{2}$초 후",
      "$\\dfrac{3}{2}$초 후",
      "$1$초 후"
    ],
    "answer": "④",
    "solution": "출발한 지 $t$초 후 ($0 < t < 5$)라 하면 $\\overline{\\text{OP}} = 3t\\text{ cm}$, $\\overline{\\text{CQ}} = 2t\\text{ cm}$이므로 $\\overline{\\text{OQ}} = (15 - 2t)\\text{ cm}$이다.\n$\\triangle\\text{OPQ}$의 넓이가 $27\\text{ cm}^2$이므로\n$\\dfrac{1}{2} \\times 3t \\times (15 - 2t) = 27$\n$t(15 - 2t) = 18 \\implies 2t^2 - 15t + 18 = 0$\n$(2t - 3)(t - 6) = 0 \\implies t = \\dfrac{3}{2}$ 또는 $t = 6$\n점 $\\text{P}$가 $\\text{A}$까지 도착하는 데 걸리는 시간은 $\\dfrac{15}{3} = 5$초이므로 $0 < t < 5$에서 $t = \\dfrac{3}{2}$이다.\n따라서 $\\dfrac{3}{2}$초 후이다.",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "image": "assets/images/22_향림중_1학기_기말_중3_유사2/q20-problem.svg",
    "imageAlt": "한 변 15 cm인 정사각형 OABC에서 P는 O에서 A 쪽으로, Q는 C에서 O 쪽으로 동시에 움직인다. 삼각형 OPQ의 한 시각을 개략적으로 보였다.",
    "imageCaption": "정사각형 변을 따라 움직이는 두 점",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_향림중_1학기_기말_중3_유사2/q20-problem.plan.json",
      "reason": "한 변 15 cm인 정사각형 OABC에서 P는 O에서 A 쪽으로, Q는 C에서 O 쪽으로 동시에 움직인다. 삼각형 OPQ의 한 시각을 개략적으로 보였다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형의 두 변 위를 움직이는 점들의 위치 관계로 삼각형의 넓이 방정식을 세우고 시간 제한 범위 내의 해를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\text{OP}}=3t, \\overline{\\text{OQ}}=15-2t$로 넓이 방정식을 세우고 $0<t<5$ 범위를 확인한다.",
    "decisiveStep": "두 해 $\\frac{3}{2}, 6$ 중 $\text{P}$가 $\text{A}$에 도달하는 $5$초 이내인 $\\frac{3}{2}$초 후를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "동점 삼각형 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "한변15정사각형"
          },
          {
            "term": "P초속3,Q초속2"
          },
          {
            "term": "넓이27"
          }
        ],
        "goal": [
          {
            "term": "시간t"
          }
        ],
        "method": [
          {
            "term": "변표현·넓이방정식"
          }
        ],
        "condition": [
          {
            "term": "0<t<5"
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
    "conceptClusterKey": "정수 계수 인수분해와 가능한 일차항 계수",
    "category": "인수분해",
    "tags": [
      "서술형",
      "인수분해",
      "정수 조건"
    ],
    "content": "[서술형 1] 두 정수 $a, b$에 대하여 $x^2 + mx - 12 = (x + a)(x + b)$일 때, 정수 $m$의 값을 모두 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$-11,\\ -4,\\ -1,\\ 1,\\ 4,\\ 11$",
    "solution": "$x^2 + mx - 12 = (x + a)(x + b) = x^2 + (a + b)x + ab$이므로 $ab = -12$, $m = a + b$이다.\n곱이 $-12$인 두 정수 $a, b$의 순서쌍 $(a, b)$ (단, $a < b$)에 대하여 $m = a + b$의 값을 구하면\n- $(-1, 12) \\implies m = 11$, $(-12, 1) \\implies m = -11$\n- $(-2, 6) \\implies m = 4$, $(-6, 2) \\implies m = -4$\n- $(-3, 4) \\implies m = 1$, $(-4, 3) \\implies m = -1$\n따라서 정수 $m$의 값은 $-11, -4, -1, 1, 4, 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $-12$의 정수 약수 쌍을 모두 나열해 가능한 $m$의 값을 빠짐없이 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$ab=-12$가 되는 정수 쌍을 부호별로 모두 찾아 $a+b$를 계산한다.",
    "decisiveStep": "$6$쌍의 부호 조합에서 $\\pm 1, \\pm 4, \\pm 11$의 $6$개 값을 모두 적는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "가능한 정수 계수 모두 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "x^2+mx-12=(x+a)(x+b)"
          }
        ],
        "goal": [
          {
            "term": "정수m모두"
          }
        ],
        "method": [
          {
            "term": "약수쌍나열"
          }
        ],
        "condition": [
          {
            "term": "a,b,m정수"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "유리화와 인수분해를 이용한 식의 값",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "서술형",
      "분모의 유리화",
      "인수분해"
    ],
    "content": "[서술형 2] $x + y = \\sqrt{11} + 3$, $x - y = \\dfrac{2}{\\sqrt{11} + 3}$일 때, 분모의 유리화와 인수분해를 이용하여 $x^2 - y^2 + 6y - 9$의 값을 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$11$",
    "solution": "분모를 유리화하면\n$x - y = \\dfrac{2(\\sqrt{11} - 3)}{(\\sqrt{11} + 3)(\\sqrt{11} - 3)} = \\dfrac{2(\\sqrt{11} - 3)}{11 - 9} = \\sqrt{11} - 3$\n주어진 식을 인수분해하면\n$x^2 - y^2 + 6y - 9 = x^2 - (y^2 - 6y + 9) = x^2 - (y - 3)^2 = (x + y - 3)(x - y + 3)$\n여기에 $x + y = \\sqrt{11} + 3$, $x - y = \\sqrt{11} - 3$을 대입하면\n$(\\sqrt{11} + 3 - 3)(\\sqrt{11} - 3 + 3) = \\sqrt{11} \\times \\sqrt{11} = 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 유리화와 $1+3$항 묶기 인수분해를 결합해 무리수 식의 값을 간단히 계산하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$x-y$를 유리화한 뒤 식을 $x^2-(y-3)^2 = (x+y-3)(x-y+3)$으로 인수분해해 대입한다.",
    "decisiveStep": "인수분해된 두 괄호에 $x+y$와 $x-y$를 바로 대입해 $\\sqrt{11} \\times \\sqrt{11} = 11$을 얻는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_SUBSTITUTION",
      "templateKey": null,
      "why": "유리화와 인수분해 식의 값 서술형"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "x+y,x-y"
          },
          {
            "term": "x^2-y^2+6y-9"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "유리화·인수분해"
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
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "근의 공식과 미정계수 구하기",
    "category": "이차방정식의 풀이",
    "tags": [
      "서술형",
      "근의 공식"
    ],
    "content": "[서술형 3] 이차방정식 $4x^2 + mx - 3 = 0$의 해가 $x = \\dfrac{7 \\pm \\sqrt{n}}{8}$일 때, 상수 $m, n$의 값을 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$m = -7,\\ n = 97$",
    "solution": "이차방정식 $4x^2 + mx - 3 = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-m \\pm \\sqrt{m^2 - 4 \\times 4 \\times (-3)}}{2 \\times 4} = \\dfrac{-m \\pm \\sqrt{m^2 + 48}}{8}$\n이 해가 $x = \\dfrac{7 \\pm \\sqrt{n}}{8}$과 같으므로\n$-m = 7 \\implies m = -7$\n$n = m^2 + 48 = (-7)^2 + 48 = 49 + 48 = 97$\n따라서 $m = -7$, $n = 97$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식을 적용한 식과 주어진 해를 비교해 상수 $m, n$을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "근의 공식에 대입한 뒤 $-m=7$, $n=m^2+48$을 순서대로 구한다.",
    "decisiveStep": "$-4 \\times 4 \\times (-3) = +48$의 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "근의 공식 미정계수 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "4x^2+mx-3=0"
          },
          {
            "term": "해(7±√n)/8"
          }
        ],
        "goal": [
          {
            "term": "m,n"
          }
        ],
        "method": [
          {
            "term": "근의공식비교"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "상자 부피를 이용한 이차방정식 활용",
    "category": "이차방정식의 활용",
    "tags": [
      "서술형",
      "이차방정식의 활용",
      "부피"
    ],
    "content": "[서술형 4] 다음 그림과 같이 정사각형 모양의 종이의 네 귀퉁이에서 한 변의 길이가 $4\\text{ cm}$인 정사각형을 잘라 내어 뚜껑이 없는 직육면체 모양의 선물 상자를 만들었더니 부피가 $484\\text{ cm}^3$가 되었다. 처음 정사각형 모양의 종이의 한 변의 길이를 이차방정식을 세워서 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$19\\text{ cm}$",
    "solution": "처음 정사각형 모양의 종이의 한 변의 길이를 $x\\text{ cm}$ ($x > 8$)라 하면,\n선물 상자의 밑면은 한 변의 길이가 $(x - 8)\\text{ cm}$인 정사각형이고 높이는 $4\\text{ cm}$이다.\n상자의 부피가 $484\\text{ cm}^3$이므로\n$4(x - 8)^2 = 484$\n$(x - 8)^2 = 121 \\implies x - 8 = \\pm 11$\n$x = 19$ 또는 $x = -3$\n$x > 8$이므로 처음 정사각형 모양의 종이의 한 변의 길이는 $19\\text{ cm}$이다.",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "image": "assets/images/22_향림중_1학기_기말_중3_유사2/q24-problem.svg",
    "imageAlt": "종이의 네 귀퉁이에서 한 변 4 cm인 정사각형을 잘라 낸 모습이다. 점선으로 표시한 네 변에서 종이를 접는다. 그림은 길이를 재는 용도가 아니다.",
    "imageCaption": "네 모서리를 같은 크기로 잘라 낸 종이 전개도",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_향림중_1학기_기말_중3_유사2/q24-problem.plan.json",
      "reason": "종이의 네 귀퉁이에서 한 변 4 cm인 정사각형을 잘라 낸 모습이다. 점선으로 표시한 네 변에서 종이를 접는다. 그림은 길이를 재는 용도가 아니다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 귀퉁이를 잘라 만든 직육면체 상자의 부피 조건으로 이차방정식을 세워 푸는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "상자 밑면 한 변을 $(x-8)$로 두어 $4(x-8)^2=484$를 세우고 제곱근으로 푼다.",
    "decisiveStep": "길이 조건 $x>8$에 의해 $19\\text{ cm}$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "상자 부피 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_HR_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "네귀퉁이4cm절단"
          },
          {
            "term": "부피484"
          }
        ],
        "goal": [
          {
            "term": "처음한변길이"
          }
        ],
        "method": [
          {
            "term": "부피방정식·제곱근"
          }
        ],
        "condition": [
          {
            "term": "x>8"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
