/* 2022학년도 동산중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "22_동산중_1학기_기말_중3_유사2";
window.examDisplayTitle = "22_동산중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "22_동산중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/22_동산중_1학기_기말_중3_기출c.js",
  examFolder: "1final",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 25,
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
    "conceptClusterKey": "인수분해와 미정계수",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "계수 비교"
    ],
    "content": "$x^2 + ax - 36$을 $(x + b)(x - 4)$로 인수분해하였을 때, 상수 $a, b$에 대하여 $a - b$의 값은? [3점]",
    "choices": [
      "$4$",
      "$14$",
      "$-14$",
      "$-4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$(x + b)(x - 4) = x^2 + (b - 4)x - 4b$이므로\n$-4b = -36 \\implies b = 9$\n$a = b - 4 = 9 - 4 = 5$\n따라서 $a - b = 5 - 9 = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 식을 전개하여 상수항과 일차항 계수를 순서대로 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "상수항 비교로 $b$를 구한 뒤 일차항 계수 $a=b-4$를 계산한다.",
    "decisiveStep": "$a=5, b=9$를 구해 $a-b=-4$를 계산하는 단계.",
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
      "questionUid": "PENDING_22_DS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+ax-36=(x+b)(x-4)"
          }
        ],
        "goal": [
          {
            "term": "a-b"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "정수 계수 인수분해와 일차항 계수 범위",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "정수 조건",
      "최댓값과 최솟값"
    ],
    "content": "다항식 $x^2 + Ax + 18$을 $(x + a)(x + b)$로 인수분해할 때, 정수 $A$의 최댓값을 $M$, 최솟값을 $m$이라 하면 $M - m$의 값은? (단, $a, b$는 정수이다.) [3점]",
    "choices": [
      "$19$",
      "$22$",
      "$38$",
      "$20$",
      "$18$"
    ],
    "answer": "③",
    "solution": "$ab = 18$, $A = a + b$이므로 곱이 $18$이 되는 두 정수 $(a, b)$의 순서쌍을 조사하면\n- 두 수가 모두 양수일 때: $(1, 18), (2, 9), (3, 6)$에서 $A$는 각각 $19, 11, 9$\n- 두 수가 모두 음수일 때: $(-1, -18), (-2, -9), (-3, -6)$에서 $A$는 각각 $-19, -11, -9$\n따라서 $M = 19$, $m = -19$이므로 $M - m = 19 - (-19) = 38$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $18$의 정수 약수 쌍에서 음수 쌍까지 모두 고려해 일차항 계수의 최댓값과 최솟값의 차를 구하는 심화 문항이다.",
    "level": "중",
    "primaryMethod": "$ab=18$인 정수 쌍을 양수·음수 모두 나열하여 $A=a+b$의 최댓값과 최솟값을 찾는다.",
    "decisiveStep": "음수 쌍 $(-1, -18)$에서 $m=-19$가 나옴을 놓치지 않고 $19-(-19)=38$을 구하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "인수분해 가능한 계수 최댓값 최솟값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+Ax+18=(x+a)(x+b)"
          }
        ],
        "goal": [
          {
            "term": "M-m"
          }
        ],
        "method": [
          {
            "term": "약수쌍나열"
          }
        ],
        "condition": [
          {
            "term": "a,b정수"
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
    "conceptClusterKey": "치환을 이용한 인수분해",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "치환",
      "인수분해"
    ],
    "content": "다항식 $(2x + 1)^2 - 4(2x + 1) - 12$가 $(2x + a)(2x + b)$로 인수분해될 때, 상수 $a, b$에 대하여 $ab$의 값은? [4점]",
    "choices": [
      "$-12$",
      "$15$",
      "$-8$",
      "$-15$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$2x + 1 = t$로 놓으면\n$t^2 - 4t - 12 = (t - 6)(t + 2)$\n$t$ 자리에 $2x + 1$을 다시 대입하면\n$(2x + 1 - 6)(2x + 1 + 2) = (2x - 5)(2x + 3)$\n따라서 $a, b$는 $-5, 3$이므로 $ab = (-5) \\times 3 = -15$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분 $2x+1$을 치환해 인수분해한 뒤 상수항을 정리하여 두 상수의 곱을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$2x+1=t$로 치환하여 $t$에 대한 이차식을 인수분해하고 되돌린다.",
    "decisiveStep": "되돌린 후 상수항 $1-6=-5$와 $1+2=3$을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "치환 인수분해 계수 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(2x+1)^2-4(2x+1)-12"
          }
        ],
        "goal": [
          {
            "term": "ab"
          }
        ],
        "method": [
          {
            "term": "치환·인수분해"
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
    "conceptClusterKey": "인수분해의 도형 넓이와 둘레 활용",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "직사각형의 둘레"
    ],
    "content": "넓이가 $6a^2 - a - 15$이고 가로의 길이가 $2a + 3$인 직사각형의 **둘레의 길이**는? (단, $a > \\dfrac{5}{3}$이다.) [4점]",
    "choices": [
      "$5a - 2$",
      "$3a - 5$",
      "$10a - 16$",
      "$10a - 4$",
      "$6a - 10$"
    ],
    "answer": "④",
    "solution": "$6a^2 - a - 15 = (2a + 3)(3a - 5)$이므로 직사각형의 세로의 길이는 $3a - 5$이다.\n따라서 직사각형의 둘레의 길이는\n$2\\{(2a + 3) + (3a - 5)\\} = 2(5a - 2) = 10a - 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 식을 인수분해하여 세로의 길이를 구한 뒤 직사각형의 둘레의 길이를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "넓이 $6a^2-a-15$를 $(2a+3)$으로 인수분해해 세로를 찾고 둘레 공식에 대입한다.",
    "decisiveStep": "세로 길이 $3a-5$에서 멈추지 않고 $2(\text{가로}+\text{세로})$를 끝까지 계산하는 단계.",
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
      "questionUid": "PENDING_22_DS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "넓이6a^2-a-15"
          },
          {
            "term": "가로2a+3"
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
            "term": "a>5/3"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "부호 변형을 포함한 다항식의 치환 인수분해",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "치환",
      "인수분해",
      "부호 변형"
    ],
    "content": "다항식 $4(x - 3y)^2 - 7x + 21y - 2$가 $(4x - 12y + a)(x - 3y + b)$로 인수분해될 때, 정수 $a, b$에 대하여 $a - b$의 값은? [4점]",
    "choices": [
      "$-3$",
      "$3$",
      "$1$",
      "$-1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$-7x + 21y = -7(x - 3y)$이므로 $x - 3y = t$로 놓으면\n$4t^2 - 7t - 2 = (4t + 1)(t - 2)$\n$t = x - 3y$를 다시 대입하면\n$(4(x - 3y) + 1)(x - 3y - 2) = (4x - 12y + 1)(x - 3y - 2)$\n따라서 $a = 1$, $b = -2$이므로 $a - b = 1 - (-2) = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$-7x+21y$를 $-7(x-3y)$로 묶어 공통인수를 만든 뒤 대각선 인수분해를 적용하는 심화 문항이다.",
    "level": "중",
    "primaryMethod": "$-7$로 묶어 공통부분 $x-3y$를 찾고 치환하여 인수분해한다.",
    "decisiveStep": "$a=1, b=-2$를 구해 $a-b=3$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "부호 묶기 치환 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4(x-3y)^2-7x+21y-2"
          }
        ],
        "goal": [
          {
            "term": "a-b"
          }
        ],
        "method": [
          {
            "term": "공통부분묶기·치환"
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
    "conceptClusterKey": "일차방정식이 되기 위한 계수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "계수 조건"
    ],
    "content": "등식 $(a - 2)x^2 + 5x = 3x(x - 1) - 4$가 $x$에 대한 **일차방정식**이 되도록 하는 상수 $a$의 값은? [3점]",
    "choices": [
      "$2$",
      "$5$",
      "$3$",
      "$0$",
      "$-5$"
    ],
    "answer": "②",
    "solution": "우변을 전개하여 좌변으로 이항하면\n$(a - 2)x^2 + 5x = 3x^2 - 3x - 4$\n$(a - 5)x^2 + 8x + 4 = 0$\n이 식이 $x$에 대한 일차방정식이 되려면 $x^2$의 계수가 $0$이어야 하므로\n$a - 5 = 0 \\implies a = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 정리한 뒤 이차항이 소거되어 일차방정식이 되도록 하는 상수 조건을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "우변을 전개해 좌변으로 이항하고 $x^2$의 계수를 $0$으로 놓는다.",
    "decisiveStep": "$(a-2)-3 = a-5 = 0$에서 $a=5$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "일차방정식이 될 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(a-2)x^2+5x=3x(x-1)-4"
          }
        ],
        "goal": [
          {
            "term": "a"
          }
        ],
        "method": [
          {
            "term": "전개·이항·계수0"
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
    "conceptClusterKey": "이차방정식의 해와 식의 값",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "식의 값"
    ],
    "content": "이차방정식 $x^2 - 4x - 1 = 0$의 한 근을 $p$, 이차방정식 $3x^2 + 6x - 2 = 0$의 한 근을 $q$라 할 때, $(p^2 - 4p + 5)(3q^2 + 6q - 4)$의 값은? [3점]",
    "choices": [
      "$12$",
      "$-6$",
      "$-12$",
      "$6$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$p$는 $x^2 - 4x - 1 = 0$의 근이므로 $p^2 - 4p - 1 = 0 \\implies p^2 - 4p = 1$\n$q$는 $3x^2 + 6x - 2 = 0$의 근이므로 $3q^2 + 6q - 2 = 0 \\implies 3q^2 + 6q = 2$\n따라서 $(p^2 - 4p + 5)(3q^2 + 6q - 4) = (1 + 5)(2 - 4) = 6 \\times (-2) = -12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 방정식에 근을 대입해 얻은 이차식의 값을 구하는 식에 대입하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 방정식에 $p, q$를 대입하여 $p^2-4p=1$, $3q^2+6q=2$를 구한 뒤 식에 대입한다.",
    "decisiveStep": "두 괄호의 값을 각각 $6$과 $-2$로 구해 곱하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "근 대입 식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "근p,q"
          }
        ],
        "goal": [
          {
            "term": "(p^2-4p+5)(3q^2+6q-4)"
          }
        ],
        "method": [
          {
            "term": "대입변형"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "공통근을 이용한 미정계수",
    "category": "이차방정식",
    "tags": [
      "공통근",
      "인수분해"
    ],
    "content": "두 이차방정식 $x^2 - 3x - 10 = 0$과 $2x^2 + ax - 6 = 0$이 **음수인 공통근**을 가질 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$1$",
      "$-1$",
      "$2$",
      "$-2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$x^2 - 3x - 10 = (x - 5)(x + 2) = 0$이므로 $x = 5$ 또는 $x = -2$이다.\n두 방정식의 공통근이 음수이므로 공통근은 $x = -2$이다.\n이를 $2x^2 + ax - 6 = 0$에 대입하면\n$2(-2)^2 + a(-2) - 6 = 0 \\implies 8 - 2a - 6 = 0 \\implies 2a = 2 \\implies a = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 번째 방정식의 두 근 중 음수인 근을 찾아 두 번째 방정식에 대입하는 문항이다.",
    "level": "중",
    "primaryMethod": "완전히 주어진 방정식을 인수분해해 음수 근 $x=-2$를 구하고 다른 방정식에 대입한다.",
    "decisiveStep": "공통근 $x=-2$를 대입해 $a=1$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_COMMON_ROOT",
      "templateKey": null,
      "why": "음수 공통근 미정계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-3x-10=0"
          },
          {
            "term": "2x^2+ax-6=0"
          }
        ],
        "goal": [
          {
            "term": "a"
          }
        ],
        "method": [
          {
            "term": "인수분해·음수근대입"
          }
        ],
        "condition": [
          {
            "term": "공통근<0"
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
    "conceptClusterKey": "인수분해를 이용한 두 근과 식의 값",
    "category": "이차방정식",
    "tags": [
      "인수분해",
      "식의 값"
    ],
    "content": "이차방정식 $5x^2 - 8x - 4 = 0$의 두 근 중 큰 근을 $a$, 작은 근을 $b$라 할 때, $a - 5b$의 값은? [4점]",
    "choices": [
      "$4$",
      "$0$",
      "$-4$",
      "$2$",
      "$\\dfrac{12}{5}$"
    ],
    "answer": "①",
    "solution": "$5x^2 - 8x - 4 = (5x + 2)(x - 2) = 0$이므로 $x = -\\dfrac{2}{5}$ 또는 $x = 2$이다.\n따라서 큰 근은 $a = 2$, 작은 근은 $b = -\\dfrac{2}{5}$이므로\n$a - 5b = 2 - 5 \\times \\left(-\\dfrac{2}{5}\\right) = 2 + 2 = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $5$인 이차방정식을 인수분해하여 두 근의 대소를 가리고 식의 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "대각선 인수분해로 두 근을 구하고 대소 비교 후 $a-5b$를 계산한다.",
    "decisiveStep": "음수 부호 $-5 \\times (-\\frac{2}{5}) = +2$를 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "두 근 대소 비교 식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5x^2-8x-4=0"
          }
        ],
        "goal": [
          {
            "term": "a-5b"
          }
        ],
        "method": [
          {
            "term": "인수분해·대입"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근 조건과 미정계수",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2 - (2k + 2)x + k^2 + 5 = 0$이 중근을 가질 때, 상수 $k$의 값과 그때의 중근이 바르게 짝지어진 것은? [4점]",
    "choices": [
      "$k = 2,\\ x = -3$",
      "$k = -2,\\ x = 3$",
      "$k = 4,\\ x = 3$",
      "$k = 2,\\ x = 3$",
      "$k = 2,\\ x = 6$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2 - (2k + 2)x + k^2 + 5 = 0$이 중근을 가지려면 상수항이 $x$의 계수의 반의 제곱과 같아야 하므로\n$(k + 1)^2 = k^2 + 5$\n$k^2 + 2k + 1 = k^2 + 5 \\implies 2k = 4 \\implies k = 2$\n$k = 2$를 원래 식에 대입하면 $x^2 - 6x + 9 = 0 \\implies (x - 3)^2 = 0$이므로 중근은 $x = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항과 상수항에 모두 미지수 $k$가 포함된 방정식에서 중근 조건을 이용해 $k$와 중근을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(k+1)^2 = k^2+5$를 풀어 $k=2$를 구하고 대입하여 중근을 찾는다.",
    "decisiveStep": "$k^2$항이 소거되어 유일한 $k=2$가 결정됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 조건 k와 중근 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-(2k+2)x+k^2+5=0중근"
          }
        ],
        "goal": [
          {
            "term": "k와중근"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근이 주어진 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식 작성",
      "계수 비교"
    ],
    "content": "$x$에 대한 이차방정식 $4x^2 + ax + b = 0$의 두 근이 $-\\dfrac{3}{2}$과 $\\dfrac{1}{2}$일 때, 상수 $a, b$에 대하여 $a - b$의 값은? [4점]",
    "choices": [
      "$7$",
      "$1$",
      "$-7$",
      "$-1$",
      "$4$"
    ],
    "answer": "①",
    "solution": "두 근이 $-\\dfrac{3}{2}, \\dfrac{1}{2}$이고 $x^2$의 계수가 $4$인 이차방정식은\n$4\\left(x + \\dfrac{3}{2}\\right)\\left(x - \\dfrac{1}{2}\\right) = 0$\n$(2x + 3)(2x - 1) = 0$\n$4x^2 + 4x - 3 = 0$\n따라서 $a = 4$, $b = -3$이므로 $a - b = 4 - (-3) = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 분수 근과 이차항 계수 $4$를 이용해 이차방정식을 세우고 계수 차 $a-b$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$4(x+\\frac{3}{2})(x-\\frac{1}{2})=0$을 전개해 $a, b$를 구한다.",
    "decisiveStep": "이차항 계수 $4$를 두 일차식에 $2$씩 분배하여 $(2x+3)(2x-1)$로 전개하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_CONSTRUCT_FROM_ROOTS",
      "templateKey": null,
      "why": "두 분수 근에서 계수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2+ax+b=0"
          },
          {
            "term": "두근-3/2,1/2"
          }
        ],
        "goal": [
          {
            "term": "a-b"
          }
        ],
        "method": [
          {
            "term": "방정식작성"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 꼴로 고치기",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "제곱근 풀이"
    ],
    "content": "이차방정식 $2x^2 + 8x - 6 = 0$을 $(x + p)^2 = q$의 꼴로 고쳐서 풀 때, 상수 $p, q$에 대하여 $pq$의 값은? [3점]",
    "choices": [
      "$10$",
      "$7$",
      "$14$",
      "$-14$",
      "$9$"
    ],
    "answer": "③",
    "solution": "양변을 $2$로 나누면 $x^2 + 4x - 3 = 0$\n상수항을 이항하면 $x^2 + 4x = 3$\n양변에 $4$를 더하면 $(x + 2)^2 = 7$\n따라서 $p = 2$, $q = 7$이므로 $pq = 2 \\times 7 = 14$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $2$로 먼저 나눈 뒤 완전제곱식 $(x+p)^2=q$ 꼴로 변형하는 문항이다.",
    "level": "하",
    "primaryMethod": "양변을 $2$로 나누고 상수항을 이항한 뒤 일차항 계수 반의 제곱을 더한다.",
    "decisiveStep": "양변을 $2$로 나눈 후 $3+4=7$을 계산해 $p=2, q=7$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_COMPLETING_SQUARE",
      "templateKey": null,
      "why": "완전제곱식 변형 계수 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+8x-6=0"
          }
        ],
        "goal": [
          {
            "term": "pq"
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
    "conceptClusterKey": "무리수 해에서 계수 구하기",
    "category": "이차방정식",
    "tags": [
      "무리수 근",
      "역추적"
    ],
    "content": "이차방정식 $x^2 + ax + b = 0$의 해가 $x = -4 \\pm \\sqrt{11}$일 때, 상수 $a, b$에 대하여 $a - b$의 값은? [4점]",
    "choices": [
      "$-3$",
      "$13$",
      "$-13$",
      "$5$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$x = -4 \\pm \\sqrt{11}$에서 $x + 4 = \\pm\\sqrt{11}$이므로 양변을 제곱하면\n$(x + 4)^2 = 11$\n$x^2 + 8x + 16 = 11$\n$x^2 + 8x + 5 = 0$\n따라서 $a = 8$, $b = 5$이므로 $a - b = 8 - 5 = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수 근에서 근호를 없애는 제곱 과정을 역추적해 방정식의 계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x+4=\\pm\\sqrt{11}$의 양변을 제곱해 일반형으로 정리한다.",
    "decisiveStep": "$a=8, b=5$를 구해 $a-b=3$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_CONSTRUCT_FROM_ROOTS",
      "templateKey": null,
      "why": "무리수 해 역추적"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=-4±√11"
          }
        ],
        "goal": [
          {
            "term": "a-b"
          }
        ],
        "method": [
          {
            "term": "역제곱정리"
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
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "분수·소수 계수 이차방정식의 근의 공식",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "유리수 계수"
    ],
    "content": "이차방정식 $0.5x^2 - \\dfrac{5}{3}x + \\dfrac{1}{3} = 0$의 해가 $x = \\dfrac{b \\pm \\sqrt{c}}{a}$일 때, 자연수 $a, b, c$에 대하여 $a + b + c$의 값은? (단, $\\sqrt{c}$는 더 이상 간단히 할 수 없는 꼴이고, $a, b$는 서로소이다.) [4점]",
    "choices": [
      "$24$",
      "$21$",
      "$27$",
      "$30$",
      "$17$"
    ],
    "answer": "③",
    "solution": "양변에 $6$을 곱하여 계수를 정수로 고치면\n$3x^2 - 10x + 2 = 0$\n근의 공식에 대입하면\n$x = \\dfrac{-(-5) \\pm \\sqrt{(-5)^2 - 3 \\times 2}}{3} = \\dfrac{5 \\pm \\sqrt{19}}{3}$\n따라서 $a = 3$, $b = 5$, $c = 19$이므로 $a + b + c = 3 + 5 + 19 = 27$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수와 분수가 섞인 계수를 정수 계수로 바꾼 뒤 근의 공식으로 해를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "양변에 $6$을 곱해 $3x^2 - 10x + 2 = 0$으로 고치고 짝수 근의 공식을 적용한다.",
    "decisiveStep": "$a=3, b=5, c=19$를 구해 합 $27$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "소수분수 계수 근의 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "0.5x^2-5/3x+1/3=0"
          }
        ],
        "goal": [
          {
            "term": "a+b+c"
          }
        ],
        "method": [
          {
            "term": "정수화·근의공식"
          }
        ],
        "condition": [
          {
            "term": "a,b,c자연수"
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
    "conceptClusterKey": "근을 갖지 않을 조건과 자연수 최솟값",
    "category": "이차방정식",
    "tags": [
      "근의 개수",
      "부등식"
    ],
    "content": "이차방정식 $x^2 - 6x + 2k - 1 = 0$이 근을 갖지 않도록 하는 가장 작은 자연수 $k$의 값은? [4점]",
    "choices": [
      "$5$",
      "$4$",
      "$7$",
      "$3$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $x^2 - 6x + 2k - 1 = 0$이 근을 갖지 않으려면 근의 공식에서 근호 안의 식이 음수여야 하므로\n$(-3)^2 - (2k - 1) < 0$\n$9 - 2k + 1 < 0 \\implies 10 < 2k \\implies k > 5$\n따라서 이를 만족하는 가장 작은 자연수 $k$의 값은 $6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근이 없을 조건으로 일차부등식을 세워 가장 작은 자연수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(-3)^2 - (2k - 1) < 0$을 풀어 $k$의 범위를 구한다.",
    "decisiveStep": "$k > 5$에서 등호가 포함되지 않으므로 최소 자연수가 $6$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DISCRIMINANT",
      "templateKey": null,
      "why": "근 없을 조건 자연수 최솟값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-6x+2k-1=0근없음"
          }
        ],
        "goal": [
          {
            "term": "최소자연수k"
          }
        ],
        "method": [
          {
            "term": "근호안부호·부등식"
          }
        ],
        "condition": [
          {
            "term": "k자연수"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "연속하는 수에 대한 이차방정식의 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "연속하는 자연수"
    ],
    "content": "연속하는 세 자연수가 있다. 가장 큰 수의 제곱은 나머지 두 수의 합의 $4$배보다 $4$만큼 작을 때, 세 자연수의 합은? [4점]",
    "choices": [
      "$6$",
      "$12$",
      "$15$",
      "$18$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "연속하는 세 자연수를 $x - 1, x, x + 1$ ($x \\ge 2$)이라 하면\n$(x + 1)^2 = 4\\{(x - 1) + x\\} - 4$\n$x^2 + 2x + 1 = 8x - 8$\n$x^2 - 6x + 9 = 0 \\implies (x - 3)^2 = 0 \\implies x = 3$\n따라서 세 자연수는 $2, 3, 4$이고, 그 합은 $2 + 3 + 4 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속하는 세 자연수의 관계식을 세워 이차방정식을 푸는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "가운데 수를 $x$로 놓고 조건을 방정식으로 세운다.",
    "decisiveStep": "$(x-3)^2=0$에서 $x=3$을 구하고 세 수의 합 $9$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_NUMBER",
      "templateKey": null,
      "why": "연속하는 세 자연수 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연속세자연수"
          }
        ],
        "goal": [
          {
            "term": "세수의합"
          }
        ],
        "method": [
          {
            "term": "방정식작성"
          }
        ],
        "condition": [
          {
            "term": "자연수"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "줄과 의자 개수 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "문장제"
    ],
    "content": "강당에 의자를 놓으려고 한다. 한 줄에 놓는 의자의 개수는 전체 줄 수보다 $5$개만큼 많고, 전체 의자의 개수가 $150$개일 때, 한 줄에 놓는 의자의 개수는? [4점]",
    "choices": [
      "$10$개",
      "$15$개",
      "$12$개",
      "$18$개",
      "$20$개"
    ],
    "answer": "②",
    "solution": "전체 줄 수를 $x$줄이라 하면 한 줄에 놓는 의자의 개수는 $(x + 5)$개이다.\n$x(x + 5) = 150$\n$x^2 + 5x - 150 = 0 \\implies (x + 15)(x - 10) = 0$\n$x > 0$이므로 $x = 10$이다.\n따라서 한 줄에 놓는 의자의 개수는 $10 + 5 = 15$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 줄 수와 한 줄 의자 수의 곱으로 이차방정식을 세워 한 줄 의자 수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "줄 수를 $x$로 두어 $x(x+5)=150$을 풀고 $x+5$를 구한다.",
    "decisiveStep": "$x=10$을 구한 뒤 문제에서 묻는 한 줄 의자 수 $15$개를 답하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_NUMBER",
      "templateKey": null,
      "why": "줄과 의자 개수 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "전체150개"
          },
          {
            "term": "한줄=줄수+5"
          }
        ],
        "goal": [
          {
            "term": "한줄의자수"
          }
        ],
        "method": [
          {
            "term": "방정식작성·인수분해"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "담장과 출입구 울타리 넓이 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형",
      "넓이"
    ],
    "content": "한쪽 벽면을 이용하여 넓이가 $54\\text{ m}^2$인 직사각형 모양의 텃밭을 만들려고 한다. 벽과 마주 보는 변에는 폭이 $2\\text{ m}$인 출입구 부분을 비워 두고, 벽에 붙은 변을 제외한 세 변의 나머지 부분에만 전체 길이가 $22\\text{ m}$인 울타리를 칠 때, 벽에 수직인 변의 길이 $x$의 값으로 가능한 모든 수의 합은? (단, $x > 0$이고, 벽과 마주 보는 변의 길이는 $2\\text{ m}$보다 크다.) [4점]",
    "choices": [
      "$12$",
      "$9$",
      "$6$",
      "$10$",
      "$15$"
    ],
    "answer": "①",
    "solution": "벽에 수직인 변의 길이를 $x\\text{ m}$라 하면 벽과 마주 보는 변의 길이는 울타리 길이 $22 - 2x$에 출입구 폭 $2\\text{ m}$를 더한 $(24 - 2x)\\text{ m}$이다.\n텃밭의 넓이가 $54\\text{ m}^2$이므로\n$x(24 - 2x) = 54$\n$2x^2 - 24x + 54 = 0 \\implies x^2 - 12x + 27 = 0$\n$(x - 3)(x - 9) = 0 \\implies x = 3$ 또는 $x = 9$\n$x = 3$일 때 가로는 $18\\text{ m} > 2\\text{ m}$, $x = 9$일 때 가로는 $6\\text{ m} > 2\\text{ m}$이므로 두 값 모두 가능하다.\n따라서 가능한 모든 $x$의 값의 합은 $3 + 9 = 12$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "geometry_fence_with_gate",
      "engineNote": "위쪽 벽면에 붙여 세로 x m, 아래쪽 변에 폭 2 m 출입구가 비워진 직사각형 울타리 도형(채움 없음) 렌더링은 엔진 연동 대기",
      "rect": {
        "width": 18,
        "height": 3,
        "wallTop": true,
        "gateBottom": 2,
        "sideLabel": "x m"
      },
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "출입구 폭 $2\\text{ m}$가 비워진 울타리 조건을 직사각형 변의 길이에 반영해 가능한 두 해의 합을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "마주 보는 변의 길이를 $(22-2x)+2 = 24-2x$로 세워 넓이 방정식을 푼다.",
    "decisiveStep": "두 해 $x=3, 9$가 모두 조건($24-2x>2$)을 만족함을 확인하고 합 $12$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "출입구 울타리 텃밭 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "울타리22m"
          },
          {
            "term": "출입구2m"
          },
          {
            "term": "넓이54"
          }
        ],
        "goal": [
          {
            "term": "가능한x합"
          }
        ],
        "method": [
          {
            "term": "방정식작성·조건검증"
          }
        ],
        "condition": [
          {
            "term": "x>0,가로>2"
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION",
    "conceptClusterKey": "이차함수 판별",
    "category": "이차함수",
    "tags": [
      "이차함수의 뜻",
      "식 정리"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수인 것은? [3점]",
    "choices": [
      "$y = (x + 2)^2 - x^2$",
      "$y = \\dfrac{3}{x^2} + 2x$",
      "$y = 2x^3 - x(2x^2 - 3)$",
      "$y = x(3 - 2x) + 5$",
      "$y = 4x - 7$"
    ],
    "answer": "④",
    "solution": "각 식을 전개하여 정리하면 다음과 같다.\n- $y = (x + 2)^2 - x^2 = 4x + 4$ (일차함수)\n- $y = \\dfrac{3}{x^2} + 2x$: 분모에 $x$가 있으므로 다항함수가 아니다.\n- $y = 2x^3 - x(2x^2 - 3) = 3x$ (일차함수)\n- $y = 4x - 7$ (일차함수)\n- $y = x(3 - 2x) + 5 = -2x^2 + 3x + 5$ (이차함수)\n따라서 이차함수인 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 시 최고차항이 소거되는 식과 분수식을 제외해 이차함수를 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 전개해 $y = ax^2 + bx + c\\ (a \\ne 0)$ 꼴이 되는 식을 찾는다.",
    "decisiveStep": "$y = x(3-2x)+5 = -2x^2+3x+5$를 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "전개 후 이차함수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개함수식"
          }
        ],
        "goal": [
          {
            "term": "이차함수"
          }
        ],
        "method": [
          {
            "term": "전개판별"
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION",
    "conceptClusterKey": "함숫값의 계산",
    "category": "이차함수",
    "tags": [
      "함숫값"
    ],
    "content": "이차함수 $f(x) = -x^2 + 5x - 3$에 대하여 $2f(1) - f(-2)$의 값은? [3점]",
    "choices": [
      "$15$",
      "$-15$",
      "$17$",
      "$-19$",
      "$19$"
    ],
    "answer": "⑤",
    "solution": "$f(1) = -1^2 + 5(1) - 3 = -1 + 5 - 3 = 1$\n$f(-2) = -(-2)^2 + 5(-2) - 3 = -4 - 10 - 3 = -17$\n따라서 $2f(1) - f(-2) = 2(1) - (-17) = 19$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수와 양수를 대입해 각각의 함숫값을 구한 뒤 일차결합을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x=1$과 $x=-2$를 대입해 $f(1), f(-2)$를 각각 구한다.",
    "decisiveStep": "$-(-2)^2 = -4$와 $-f(-2) = +17$의 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VALUE",
      "templateKey": null,
      "why": "함숫값 일차결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=-x^2+5x-3"
          }
        ],
        "goal": [
          {
            "term": "2f(1)-f(-2)"
          }
        ],
        "method": [
          {
            "term": "대입계산"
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
    "conceptClusterKey": "y=ax² 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수의 그래프",
      "그래프의 폭"
    ],
    "content": "이차함수 $y = \\dfrac{1}{3}x^2$의 그래프에 대한 설명으로 **옳지 않은** 것은? [3점]",
    "choices": [
      "아래로 볼록한 포물선이다.",
      "$y$축에 대하여 대칭이다.",
      "$y = -\\dfrac{1}{3}x^2$의 그래프와 $x$축에 대하여 대칭이다.",
      "$x < 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.",
      "$y = \\dfrac{1}{4}x^2$의 그래프보다 폭이 넓다."
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = \\dfrac{1}{3}x^2$은 $a = \\dfrac{1}{3} > 0$이므로 아래로 볼록하고, $y$축에 대하여 대칭이며,\n$x < 0$일 때 $x$의 값이 증가하면 $y$의 값은 감소한다. 또한 $y = -\\dfrac{1}{3}x^2$과 $x$축 대칭이다.\n한편 $\\left|\\dfrac{1}{3}\\right| > \\left|\\dfrac{1}{4}\\right|$이므로 $y = \\dfrac{1}{4}x^2$의 그래프보다 폭이 **좁다**.\n따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양의 분수 계수를 갖는 기본형 포물선의 성질 중 폭 비교 오류를 가려내는 문항이다.",
    "level": "하",
    "primaryMethod": "볼록성, 대칭성, 증감, 폭의 대소를 각각 확인한다.",
    "decisiveStep": "$\\frac{1}{3} > \\frac{1}{4}$이므로 폭이 더 좁음을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": null,
      "why": "기본형 그래프 옳지 않은 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=1/3x^2"
          }
        ],
        "goal": [
          {
            "term": "옳지않은설명"
          }
        ],
        "method": [
          {
            "term": "성질·폭비교"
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
    "conceptClusterKey": "원점을 꼭짓점으로 하는 포물선과 지나는 점",
    "category": "이차함수",
    "tags": [
      "이차함수의 식",
      "원점 꼭짓점"
    ],
    "content": "원점을 꼭짓점으로 하고 점 $(-2, -6)$을 지나는 이차함수의 그래프가 점 $(k, -24)$를 지날 때, 양수 $k$의 값은? [4점]",
    "choices": [
      "$2$",
      "$4$",
      "$3$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "원점을 꼭짓점으로 하는 이차함수의 식은 $y = ax^2$이다.\n이 그래프가 점 $(-2, -6)$을 지나므로\n$-6 = a(-2)^2 = 4a \\implies a = -\\dfrac{3}{2}$\n따라서 $y = -\\dfrac{3}{2}x^2$이고, 이 그래프가 점 $(k, -24)$를 지나므로\n$-24 = -\\dfrac{3}{2}k^2 \\implies k^2 = 16$\n$k > 0$이므로 구하는 $k$의 값은 $4$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "원점이 꼭짓점이고 (-2,-6)을 지나는 위로 볼록 포물선 y=-1.5x^2 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -5,
          5
        ],
        "yRange": [
          -10,
          2
        ]
      },
      "curves": [
        {
          "expr": "-1.5*x**2",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            -2,
            -6
          ],
          "label": "(-2, -6)"
        }
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점이 꼭짓점인 포물선의 식을 구한 뒤 함숫값이 $-24$가 되는 양의 $x$좌표를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=ax^2$에 $(-2, -6)$을 대입해 $a=-\\frac{3}{2}$을 구하고 $(k, -24)$를 대입한다.",
    "decisiveStep": "$k^2=16$에서 양수 조건 $k>0$에 의해 $k=4$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "원점 꼭짓점 식과 역방향 점 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_22",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원점꼭짓점"
          },
          {
            "term": "(-2,-6),(k,-24)"
          }
        ],
        "goal": [
          {
            "term": "양수k"
          }
        ],
        "method": [
          {
            "term": "대입·방정식풀이"
          }
        ],
        "condition": [
          {
            "term": "k>0"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "잘못 보고 인수분해한 이차식 복원",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "서술형",
      "인수분해",
      "계수 복원"
    ],
    "content": "[서답형 1] $x^2$의 계수가 $2$인 이차식을 인수분해하는데 민재는 $x$의 계수를 잘못 보고 $(2x + 1)(x - 12)$로, 지우는 상수항을 잘못 보고 $(2x - 1)(x + 3)$으로 인수분해하였다. 처음 이차식을 구하고, 이를 바르게 인수분해하는 풀이 과정과 답을 쓰시오. [7점]",
    "choices": [],
    "answer": "처음 이차식: $2x^2 + 5x - 12$, 바르게 인수분해한 식: $(2x - 3)(x + 4)$",
    "solution": "민재는 $x$의 계수만 잘못 보았으므로 상수항은 바르게 구하였다.\n$(2x + 1)(x - 12) = 2x^2 - 23x - 12$에서 상수항은 $-12$이다.\n지우는 상수항만 잘못 보았으므로 $x$의 계수는 바르게 구하였다.\n$(2x - 1)(x + 3) = 2x^2 + 5x - 3$에서 $x$의 계수는 $5$이다.\n따라서 처음 이차식은 $2x^2 + 5x - 12$이고, 이를 바르게 인수분해하면\n$2x^2 + 5x - 12 = (2x - 3)(x + 4)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$의 계수가 $2$인 이차식에서 바르게 본 상수항과 일차항 계수를 각각 추출해 원래 식을 복원하고 인수분해하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "두 식을 각각 전개해 바르게 본 계수들($-12$, $5$)을 모아 원래 식을 세우고 인수분해한다.",
    "decisiveStep": "복원한 $2x^2+5x-12$를 $(2x-3)(x+4)$로 바르게 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "잘못 본 계수 복원 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "민재(2x+1)(x-12)"
          },
          {
            "term": "지우(2x-1)(x+3)"
          }
        ],
        "goal": [
          {
            "term": "처음식·바른인수분해"
          }
        ],
        "method": [
          {
            "term": "전개·계수추출·인수분해"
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
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근을 공유하는 두 이차방정식",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "이차방정식의 해",
      "미정계수"
    ],
    "content": "[서답형 2] 이차방정식 $x^2 + ax - 12 = 0$의 한 근이 $x = 6$이고, 다른 한 근이 이차방정식 $2x^2 + 5x + b = 0$의 근이 될 때, 상수 $a, b$에 대하여 $a - b$의 값을 구하는 풀이 과정과 답을 쓰시오. [7점]",
    "choices": [],
    "answer": "$-6$",
    "solution": "$x = 6$을 $x^2 + ax - 12 = 0$에 대입하면\n$6^2 + 6a - 12 = 0 \\implies 6a = -24 \\implies a = -4$\n$x^2 - 4x - 12 = 0$을 인수분해하면 $(x - 6)(x + 2) = 0$이므로 다른 한 근은 $x = -2$이다.\n$x = -2$를 $2x^2 + 5x + b = 0$에 대입하면\n$2(-2)^2 + 5(-2) + b = 0 \\implies 8 - 10 + b = 0 \\implies b = 2$\n따라서 $a - b = -4 - 2 = -6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 번째 방정식의 $a$와 나머지 한 근을 구한 뒤 두 번째 방정식에 대입해 $b$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x=6$을 대입해 $a$를 구하고 인수분해로 다른 근 $-2$를 찾아 두 번째 식에 대입한다.",
    "decisiveStep": "$a=-4, b=2$에서 $a-b=-6$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_COMMON_ROOT",
      "templateKey": null,
      "why": "연쇄 근 대입 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "x^2+ax-12=0한근6"
          },
          {
            "term": "2x^2+5x+b=0"
          }
        ],
        "goal": [
          {
            "term": "a-b"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭과 지나는 점의 좌표",
    "category": "이차함수",
    "tags": [
      "서술형",
      "x축 대칭",
      "지나는 점"
    ],
    "content": "[서답형 3] 이차함수 $y = ax^2$의 그래프가 이차함수 $y = -\\dfrac{3}{4}x^2$의 그래프와 $x$축에 대하여 대칭이고, 두 점 $(-2, b)$, $(c, 12)$를 지날 때, $a + b + c$의 값을 구하는 풀이 과정과 답을 쓰시오. (단, $c > 0$이다.) [6점]",
    "choices": [],
    "answer": "$\\dfrac{31}{4}$",
    "solution": "이차함수 $y = ax^2$의 그래프가 $y = -\\dfrac{3}{4}x^2$의 그래프와 $x$축에 대하여 대칭이므로 $a = \\dfrac{3}{4}$이다.\n따라서 $y = \\dfrac{3}{4}x^2$의 그래프가 점 $(-2, b)$를 지나므로\n$b = \\dfrac{3}{4}(-2)^2 = 3$\n또한 점 $(c, 12)$를 지나므로\n$12 = \\dfrac{3}{4}c^2 \\implies c^2 = 16$\n$c > 0$이므로 $c = 4$이다.\n그러므로 $a + b + c = \\dfrac{3}{4} + 3 + 4 = \\dfrac{31}{4}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭으로 $a$를 결정한 뒤 두 점을 대입하여 $b, c$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$a=\\frac{3}{4}$을 구한 뒤 두 점의 좌표를 차례로 대입해 $b$와 양수 $c$를 구한다.",
    "decisiveStep": "$a+b+c = \\frac{3}{4} + 3 + 4 = \\frac{31}{4}$로 통분 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_SYMMETRY",
      "templateKey": null,
      "why": "x축 대칭과 두 점 대입 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_DS_1F_U2_25",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=ax^2"
          },
          {
            "term": "y=-3/4x^2대칭"
          },
          {
            "term": "(-2,b),(c,12)"
          }
        ],
        "goal": [
          {
            "term": "a+b+c"
          }
        ],
        "method": [
          {
            "term": "대칭·대입"
          }
        ],
        "condition": [
          {
            "term": "c>0"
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
