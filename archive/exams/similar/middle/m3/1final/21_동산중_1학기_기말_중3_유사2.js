/* 2021학년도 동산중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "21_동산중_1학기_기말_중3_유사2";
window.examDisplayTitle = "21_동산중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "21_동산중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/21_동산중_1학기_기말_중3_기출c.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100,
  "generatedAt": "2026-12-03"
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
    "conceptClusterKey": "전개 후 이차식 인수분해와 제곱합",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "전개"
    ],
    "content": "등식 $(x - 1)(x + 7) - 9 = (x + a)(x + b)$가 $x$에 대한 항등식일 때, 두 상수 $a, b$에 대하여 $a^2 + b^2$의 값은? [3점]",
    "choices": [
      "$36$",
      "$60$",
      "$64$",
      "$68$",
      "$100$"
    ],
    "answer": "④",
    "solution": "좌변을 전개하여 정리한 뒤 다시 인수분해하면\n$(x - 1)(x + 7) - 9 = x^2 + 6x - 7 - 9 = x^2 + 6x - 16 = (x + 8)(x - 2)$\n따라서 $a, b$는 $8, -2$이므로 $a^2 + b^2 = 8^2 + (-2)^2 = 64 + 4 = 68$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "좌변을 전개·정리해 인수분해한 뒤 두 상수의 제곱합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "좌변을 전개하여 정리한 뒤 $(x+a)(x+b)$ 꼴로 인수분해해 $a^2+b^2$을 구한다.",
    "decisiveStep": "상수항 $-7-9=-16$을 정확히 계산해 $(x+8)(x-2)$로 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": "TPL_M3_QUADRATIC_FACTORIZATION_SUM",
      "why": "전개 후 인수분해하여 계수의 제곱합을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(x-1)(x+7)-9=(x+a)(x+b)"
          }
        ],
        "goal": [
          {
            "term": "a^2+b^2"
          }
        ],
        "method": [
          {
            "term": "전개·인수분해"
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
    "templateKey": "TPL_M3_FACTORIZATION_VALUE"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차항 계수가 1이 아닌 이차식의 인수분해",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "이차식"
    ],
    "content": "다항식 $6x^2 + 7x - 3$을 인수분해하면 $(ax + b)(cx + d)$가 될 때, $ad - bc$의 값은? (단, $a, b, c, d$는 정수이고 $a > c > 0$이다.) [3점]",
    "choices": [
      "$-11$",
      "$-7$",
      "$5$",
      "$7$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "$6x^2 + 7x - 3 = (3x - 1)(2x + 3)$이다.\n$a, c$는 양의 정수이고 $a > c > 0$이므로 $a = 3$, $b = -1$, $c = 2$, $d = 3$이다.\n따라서 $ad - bc = 3 \\cdot 3 - (-1) \\cdot 2 = 9 + 2 = 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식을 인수분해한 뒤 $a>c>0$ 조건에 맞게 계수를 대응해 $ad-bc$를 계산한다.",
    "level": "하",
    "primaryMethod": "$6x^2+7x-3$을 $(3x-1)(2x+3)$으로 인수분해하고 $a>c>0$ 조건으로 계수를 확정한다.",
    "decisiveStep": "$b=-1, c=2$의 부호에 주의해 $ad-bc=9-(-2)=11$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차항 계수가 1이 아닌 이차식 인수분해와 계수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "6x^2+7x-3"
          }
        ],
        "goal": [
          {
            "term": "ad-bc"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": [
          {
            "term": "정수, a>c>0"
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
    "conceptClusterKey": "인수분해된 두 일차식의 차",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "일차식"
    ],
    "content": "계수가 모두 정수이고 $x$의 계수가 양수인 두 일차식의 곱이 $4x^2 - 11x + 6$이다. 두 일차식 중 $x$의 계수가 더 큰 일차식에서 나머지 일차식을 뺀 식은? [4점]",
    "choices": [
      "$3x - 5$",
      "$5x - 5$",
      "$3x + 1$",
      "$5x - 1$",
      "$3x - 1$"
    ],
    "answer": "⑤",
    "solution": "$4x^2 - 11x + 6 = (4x - 3)(x - 2)$이다.\n두 일차식 중 $x$의 계수가 더 큰 식은 $4x - 3$이고, 나머지 식은 $x - 2$이므로\n$(4x - 3) - (x - 2) = 4x - 3 - x + 2 = 3x - 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식을 인수분해해 두 일차식을 찾고, 크기 조건에 따라 뺄셈의 순서를 정해 계산한다.",
    "level": "중",
    "primaryMethod": "$4x^2-11x+6=(4x-3)(x-2)$로 인수분해한 뒤 $(4x-3)-(x-2)$를 계산한다.",
    "decisiveStep": "두 식을 뺄 때 $-(-2)=+2$ 부호 처리를 정확히 하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": "TPL_M3_QUADRATIC_FACTORIZATION_SUM",
      "why": "인수분해 후 두 일차식의 차 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2-11x+6"
          }
        ],
        "goal": [
          {
            "term": "두 일차식의 차"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": [
          {
            "term": "정수 계수, x 계수 양수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_FACTOR_FORM"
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
    "conceptClusterKey": "인수분해가 가능한 일차항 계수의 개수",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "정수 조건"
    ],
    "content": "두 정수 $a, b$에 대하여 $x^2 + kx + 24 = (x + a)(x + b)$가 성립할 때, 양의 정수 $k$의 값이 될 수 있는 것의 개수는? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$(x + a)(x + b) = x^2 + (a + b)x + ab$이므로 $ab = 24$, $k = a + b$이다.\n$k > 0$이고 $ab = 24 > 0$이므로 $a, b$는 모두 양의 정수여야 한다.\n순서를 구별하지 않은 양의 정수 쌍 $(a, b)$는 $(1, 24), (2, 12), (3, 8), (4, 6)$이므로\n가능한 $k$의 값은 $25, 14, 11, 10$으로 모두 $4$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$ab=24$인 정수 쌍 중 합 $k=a+b$가 양수가 되는 쌍을 빠짐없이 세어야 한다.",
    "level": "중",
    "primaryMethod": "$ab=24$와 $a+b=k>0$ 조건을 이용해 두 양의 약수 쌍의 개수를 센다.",
    "decisiveStep": "$ab=24>0$이고 $a+b>0$이므로 $a, b$가 모두 양의 정수인 경우만 해당함을 판단하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상수항이 주어진 이차식의 인수분해 가능 계수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+kx+24=(x+a)(x+b)"
          }
        ],
        "goal": [
          {
            "term": "양의 정수 k의 개수"
          }
        ],
        "method": [
          {
            "term": "약수 쌍 나열"
          }
        ],
        "condition": [
          {
            "term": "a, b 정수, k>0"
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
    "conceptClusterKey": "인수분해를 이용한 직사각형의 둘레",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "도형의 활용"
    ],
    "content": "넓이가 $6x^2 + 11x - 10$이고 세로의 길이가 $2x + 5$인 직사각형의 둘레의 길이는? (단, $x > \\dfrac{2}{3}$) [4점]",
    "choices": [
      "$10x + 6$",
      "$3x - 2$",
      "$5x + 3$",
      "$10x - 6$",
      "$10x + 14$"
    ],
    "answer": "①",
    "solution": "직사각형의 넓이를 인수분해하면\n$6x^2 + 11x - 10 = (2x + 5)(3x - 2)$\n세로의 길이가 $2x + 5$이므로 가로의 길이는 $3x - 2$이다.\n따라서 직사각형의 둘레의 길이는\n$2\\{(3x - 2) + (2x + 5)\\} = 2(5x + 3) = 10x + 6$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "도형(직사각형과 다항식 치수 라벨) 정밀 작도 엔진 연동 대기",
      "diagramType": "rectangle_dimensions",
      "elements": [
        "직사각형",
        "가로 길이 미지수 표시",
        "세로 길이 2x+5 라벨",
        "내부 넓이 6x^2+11x-10 라벨"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이를 인수분해하여 가로의 길이를 구한 뒤 직사각형의 둘레를 구하는 2단계 활용 문항이다.",
    "level": "중",
    "primaryMethod": "넓이 $6x^2+11x-10$을 인수분해하여 가로의 길이를 구한 뒤 둘레를 계산한다.",
    "decisiveStep": "가로 길이 $3x-2$만 구하고 멈추지 않고 $2(\\text{가로}+\\text{세로})$까지 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "인수분해를 이용한 직사각형 둘레 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "넓이 6x^2+11x-10, 세로 2x+5"
          }
        ],
        "goal": [
          {
            "term": "직사각형 둘레"
          }
        ],
        "method": [
          {
            "term": "인수분해"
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
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_동산중_1학기_기말_중3_유사2/q05-problem.plan.json",
    "image": "assets/images/21_동산중_1학기_기말_중3_유사2/q05-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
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
    "conceptClusterKey": "이차방정식이 되기 위한 계수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "계수 조건"
    ],
    "content": "등식 $(a - 1)x^2 + 5x - 2 = 3x(x - 2) + x^2$이 $x$에 대한 이차방정식이 되기 위한 상수 $a$의 조건은? [3점]",
    "choices": [
      "$a \\ne 4$",
      "$a = 5$",
      "$a \\ne 5$",
      "$a \\ne 3$",
      "$a \\ne -5$"
    ],
    "answer": "③",
    "solution": "우변을 전개하여 모든 항을 좌변으로 이항하면\n$(a - 1)x^2 + 5x - 2 = 3x^2 - 6x + x^2 = 4x^2 - 6x$\n$(a - 5)x^2 + 11x - 2 = 0$\n$x$에 대한 이차방정식이 되려면 $x^2$의 계수가 $0$이 아니어야 하므로 $a - 5 \\ne 0$, 즉 $a \\ne 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "우변에 두 개의 이차항이 분산되어 있어 동류항을 정확히 묶어 이항해야 한다.",
    "level": "하",
    "primaryMethod": "우변을 전개한 뒤 모든 항을 좌변으로 이항해 $x^2$의 계수가 $0$이 아니라고 놓는다.",
    "decisiveStep": "우변의 $3x^2+x^2=4x^2$을 합쳐 좌변의 $(a-1)x^2$에서 빼는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식이 되기 위한 이차항 계수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(a-1)x^2+5x-2=3x(x-2)+x^2"
          }
        ],
        "goal": [
          {
            "term": "상수 a의 조건"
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
    "conceptClusterKey": "한 근이 주어진 이차방정식의 다른 한 근",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "이차방정식 $3x^2 + (a - 1)x - 6 = 0$의 한 근이 $x = 2$일 때, 다른 한 근은? (단, $a$는 상수이다.) [3점]",
    "choices": [
      "$x = 1$",
      "$x = -1$",
      "$x = -2$",
      "$x = -3$",
      "$x = \\dfrac{1}{3}$"
    ],
    "answer": "②",
    "solution": "주어진 방정식에 $x = 2$를 대입하면\n$3 \\cdot 2^2 + 2(a - 1) - 6 = 0 \\implies 12 + 2a - 2 - 6 = 0 \\implies 2a + 4 = 0 \\implies a = -2$\n$a = -2$를 원래 방정식에 대입하면 $3x^2 - 3x - 6 = 0$, 양변을 $3$으로 나누면\n$x^2 - x - 2 = (x - 2)(x + 1) = 0$\n따라서 다른 한 근은 $x = -1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근을 대입해 상수 $a$를 구한 뒤 인수분해로 나머지 한 근을 구하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "$x=2$를 대입해 $a=-2$를 구하고, 완성된 이차방정식을 인수분해해 다른 근을 구한다.",
    "decisiveStep": "구한 $a=-2$를 다시 식에 대입해 $(x-2)(x+1)=0$으로 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해가 주어진 이차방정식의 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "한 근이 주어졌을 때 계수 결정 후 다른 한 근 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2+(a-1)x-6=0, 한 근 x=2"
          }
        ],
        "goal": [
          {
            "term": "다른 한 근"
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
    "conceptClusterKey": "AB=0 꼴 방정식의 서로 다른 해의 합",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "중복 해 제외"
    ],
    "content": "두 이차식 $A = x^2 - 5x + 6$, $B = 2x^2 - 5x - 3$에 대하여 방정식 $AB = 0$의 모든 해의 합은? [4점]",
    "choices": [
      "$\\dfrac{7}{2}$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$",
      "$\\dfrac{15}{2}$"
    ],
    "answer": "②",
    "solution": "$AB = 0$이면 $A = 0$ 또는 $B = 0$이다.\n$A = x^2 - 5x + 6 = (x - 2)(x - 3) = 0$에서 $x = 2$ 또는 $x = 3$\n$B = 2x^2 - 5x - 3 = (2x + 1)(x - 3) = 0$에서 $x = -\\dfrac{1}{2}$ 또는 $x = 3$\n따라서 방정식 $AB = 0$의 서로 다른 해는 $-\\dfrac{1}{2}, 2, 3$이므로 모든 해의 합은\n$-\\dfrac{1}{2} + 2 + 3 = \\dfrac{9}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "두 이차식의 인수분해로 얻은 근 중 공통근 $x=3$을 중복하여 더하지 않도록 주의해야 한다.",
    "level": "중",
    "primaryMethod": "$A=0$과 $B=0$을 각각 풀어 해를 구한 뒤 중복을 제외한 모든 해를 더한다.",
    "decisiveStep": "공통근 $x=3$을 한 번만 포함하여 합산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "기본 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
      "templateKey": null,
      "why": "$AB=0$ 방정식의 중복 근을 제외한 모든 해의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "A=x^2-5x+6, B=2x^2-5x-3, AB=0"
          }
        ],
        "goal": [
          {
            "term": "모든 해의 합"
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
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
    "templateKey": "TPL_M3_ZERO_PRODUCT_ROOT_VALUE"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근을 이용한 식의 변형과 대입",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "식의 값"
    ],
    "content": "이차방정식 $x^2 - 4x - 8 = 0$의 한 근이 $x = \\alpha$일 때, $\\left(\\alpha - \\dfrac{8}{\\alpha}\\right)^2 - 3\\alpha^2 + 12\\alpha$의 값은? [4점]",
    "choices": [
      "$-8$",
      "$-4$",
      "$8$",
      "$16$",
      "$40$"
    ],
    "answer": "①",
    "solution": "$x = \\alpha$가 $x^2 - 4x - 8 = 0$의 근이므로 $\\alpha^2 - 4\\alpha - 8 = 0$이다.\n$0^2 - 4 \\cdot 0 - 8 \\ne 0$이므로 $\\alpha \\ne 0$이고, 양변을 $\\alpha$로 나누면\n$\\alpha - 4 - \\dfrac{8}{\\alpha} = 0 \\implies \\alpha - \\dfrac{8}{\\alpha} = 4$\n또한 $\\alpha^2 - 4\\alpha = 8$이므로 $-3\\alpha^2 + 12\\alpha = -3(\\alpha^2 - 4\\alpha) = -3 \\cdot 8 = -24$이다.\n따라서 구하는 식의 값은 $4^2 - 24 = 16 - 24 = -8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 등식에서 $\\alpha-\\frac{8}{\\alpha}$와 $\\alpha^2-4\\alpha$의 값을 동시에 뽑아 대입하는 심화 변형 문항이다.",
    "level": "상",
    "primaryMethod": "근의 식 $\\alpha^2-4\\alpha-8=0$에서 $\\alpha-\\frac{8}{\\alpha}=4$와 $\\alpha^2-4\\alpha=8$을 각각 얻어 대입한다.",
    "decisiveStep": "$\\alpha \\ne 0$임을 확인하고 양변을 $\\alpha$로 나눈 식과 이차식 변형을 결합하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해의 확인"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식의 근을 대입한 관계식으로 다항식과 분수식 결합 값 구하기"
    },
    "crossConceptKeys": [
      "M3-02-MULT_FORMULA"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-4x-8=0, 한 근 α"
          }
        ],
        "goal": [
          {
            "term": "(α-8/α)^2-3α^2+12α"
          }
        ],
        "method": [
          {
            "term": "관계식 변형"
          }
        ],
        "condition": [
          {
            "term": "α≠0"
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
    "conceptClusterKey": "주어진 두 근으로 계수를 구해 새 방정식 풀기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "계수 비교"
    ],
    "content": "이차방정식 $2x^2 + px + q = 0$의 두 근이 $x = -\\dfrac{1}{2}$과 $x = 3$일 때, 이차방정식 $qx^2 + px + 2 = 0$의 두 근의 곱은? (단, $p, q$는 상수이다.) [4점]",
    "choices": [
      "$-\\dfrac{5}{3}$",
      "$-\\dfrac{3}{2}$",
      "$-\\dfrac{2}{3}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "③",
    "solution": "두 근이 $-\\dfrac{1}{2}, 3$이고 $x^2$의 계수가 $2$인 이차방정식은\n$2\\left(x + \\dfrac{1}{2}\\right)(x - 3) = (2x + 1)(x - 3) = 2x^2 - 5x - 3 = 0$\n계수를 비교하면 $p = -5$, $q = -3$이다.\n이를 $qx^2 + px + 2 = 0$에 대입하면 $-3x^2 - 5x + 2 = 0$, 즉 $3x^2 + 5x - 2 = 0$이다.\n$(3x - 1)(x + 2) = 0$에서 두 근은 $x = \\dfrac{1}{3}$ 또는 $x = -2$이므로 두 근의 곱은\n$\\dfrac{1}{3} \\cdot (-2) = -\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 근으로 계수 $p, q$를 복원한 뒤 계수 순서가 바뀐 방정식을 풀어 두 근의 곱을 구한다.",
    "level": "중",
    "primaryMethod": "인수분해 꼴을 전개해 $p=-5, q=-3$을 구하고 새 방정식 $3x^2+5x-2=0$을 풀어 두 근을 곱한다.",
    "decisiveStep": "새 방정식 $-3x^2-5x+2=0$의 부호를 정리해 $(3x-1)(x+2)=0$으로 푸는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해가 주어진 이차방정식의 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "근으로 계수 복원 후 계수 반전 방정식 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+px+q=0의 두 근 -1/2, 3"
          }
        ],
        "goal": [
          {
            "term": "qx^2+px+2=0의 두 근의 곱"
          }
        ],
        "method": [
          {
            "term": "방정식 복원·인수분해"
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
    "conceptClusterKey": "정리 후 이차방정식의 두 근 대소 비교",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "인수분해"
    ],
    "content": "이차방정식 $2x(x - 3) = 5 - 3x$의 큰 근을 $\\alpha$, 작은 근을 $\\beta$라고 할 때, $2\\alpha - 3\\beta$의 값은? [4점]",
    "choices": [
      "$-8$",
      "$-2$",
      "$2$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "좌변을 전개하여 모든 항을 좌변으로 이항하면\n$2x^2 - 6x = 5 - 3x \\implies 2x^2 - 3x - 5 = 0$\n$(2x - 5)(x + 1) = 0$이므로 $x = \\dfrac{5}{2}$ 또는 $x = -1$이다.\n$\\alpha > \\beta$이므로 $\\alpha = \\dfrac{5}{2}$, $\\beta = -1$이고\n$2\\alpha - 3\\beta = 2 \\cdot \\dfrac{5}{2} - 3(-1) = 5 + 3 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 일반형으로 정리한 뒤 인수분해로 두 근의 대소를 가려 $2\\alpha-3\\beta$를 구한다.",
    "level": "중",
    "primaryMethod": "$2x^2-3x-5=0$을 인수분해하여 $\\alpha=\\frac{5}{2}, \\beta=-1$을 구한 뒤 대입한다.",
    "decisiveStep": "$-3\\beta = -3(-1) = +3$의 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "기본 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "전개·이항 후 인수분해와 두 근의 일차결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x(x-3)=5-3x"
          }
        ],
        "goal": [
          {
            "term": "2α-3β"
          }
        ],
        "method": [
          {
            "term": "전개·인수분해"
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
    "conceptClusterKey": "두 근의 차가 주어진 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "두 근의 차"
    ],
    "content": "이차방정식 $x^2 - 8x + k = 0$의 두 근의 차가 $4$일 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$7$",
      "$12$",
      "$15$",
      "$16$",
      "$20$"
    ],
    "answer": "②",
    "solution": "작은 근을 $m$이라 하면 두 근의 차가 $4$이므로 큰 근은 $m + 4$이다.\n두 근이 $m, m + 4$이고 $x^2$의 계수가 $1$인 이차방정식은\n$(x - m)\\{x - (m + 4)\\} = x^2 - (2m + 4)x + m(m + 4) = 0$\n$x^2 - 8x + k = 0$과 계수를 비교하면 $2m + 4 = 8$이므로 $m = 2$이다.\n따라서 두 근은 $2, 6$이고 $k = 2 \\cdot 6 = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근을 $m, m+4$로 두고 식을 전개해 계수를 비교하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 근을 $m, m+4$로 놓고 $(x-m)(x-m-4)=0$을 전개해 $2m+4=8$을 푼다.",
    "decisiveStep": "$m=2$를 구한 뒤 상수항 $k=m(m+4)=12$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "근의 조건과 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 근의 차 조건을 이용한 상수항 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-8x+k=0"
          }
        ],
        "goal": [
          {
            "term": "상수 k"
          }
        ],
        "method": [
          {
            "term": "미지수 설정·계수 비교"
          }
        ],
        "condition": [
          {
            "term": "두 근의 차 4"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_ROOT_PARAMETER"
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
    "conceptClusterKey": "중근을 가질 조건과 중근의 값",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 + 6x + 9 = 2(x + k)$가 중근 $x = m$을 가질 때, $k + m$의 값은? (단, $k$는 상수이다.) [4점]",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{9}{2}$"
    ],
    "answer": "②",
    "solution": "주어진 식을 정리하면\n$x^2 + 6x + 9 = 2x + 2k \\implies x^2 + 4x + 9 - 2k = 0$\n완전제곱식 꼴로 변형하면 $(x + 2)^2 - 4 + 9 - 2k = 0$, 즉\n$(x + 2)^2 = 2k - 5$\n중근을 가지려면 우변이 $0$이어야 하므로 $2k - 5 = 0 \\implies k = \\dfrac{5}{2}$이고, 이때 중근은 $m = -2$이다.\n따라서 $k + m = \\dfrac{5}{2} + (-2) = \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식 정리 후 완전제곱식으로 변형해 중근 조건과 중근의 값을 함께 구한다.",
    "level": "중",
    "primaryMethod": "식을 $(x+2)^2=2k-5$로 변형한 뒤 우변이 $0$이 되는 $k$와 중근 $m$을 구한다.",
    "decisiveStep": "중근이 $m=2$가 아니라 $x+2=0$에서 $m=-2$임을 정확히 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 개수·판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 조건으로 미지수와 중근의 합 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+6x+9=2(x+k)"
          }
        ],
        "goal": [
          {
            "term": "k+m"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변형"
          }
        ],
        "condition": [
          {
            "term": "중근 x=m"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
    "templateKey": "TPL_M3_CALCULATE_PARAMETER_DIFFERENCE_FROM_DOUBLE_ROOT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "제곱근 꼴 이차방정식이 해를 갖지 않을 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "해의 조건"
    ],
    "content": "이차방정식 $a(x - p)^2 = q$가 해를 갖지 않기 위한 조건으로 옳은 것은? (단, $a, p, q$는 상수이고 $a \\ne 0$이다.) [3점]",
    "choices": [
      "$aq > 0$",
      "$aq = 0$",
      "$q < 0$",
      "$aq < 0$",
      "$p < 0$"
    ],
    "answer": "④",
    "solution": "$a \\ne 0$이므로 양변을 $a$로 나누면 $(x - p)^2 = \\dfrac{q}{a}$이다.\n실수 $x$에 대하여 $(x - p)^2 \\ge 0$이므로 이 방정식이 해를 갖지 않으려면 우변이 음수여야 한다.\n즉, $\\dfrac{q}{a} < 0$이어야 하므로 $a$와 $q$의 부호가 서로 달라야 하고, 이는 $aq < 0$과 같다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "$a$의 부호가 주어지지 않아 $q<0$이 아니라 $a$와 $q$의 부호가 반대($aq<0$)여야 함을 판별해야 한다.",
    "level": "하",
    "primaryMethod": "양변을 $a$로 나눈 $(x-p)^2=\\frac{q}{a}$에서 우변이 음수일 조건을 $aq<0$으로 변환한다.",
    "decisiveStep": "$a$의 부호에 따라 $q$만의 부호가 달라지므로 곱의 부호 $aq<0$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "제곱근 이용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "완전제곱식 형태에서 해가 없을 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "a(x-p)^2=q"
          }
        ],
        "goal": [
          {
            "term": "해가 없을 조건"
          }
        ],
        "method": [
          {
            "term": "제곱근 성질"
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
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_COUNT",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_COUNT_AUDIT"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 변형을 이용한 이차방정식 정리",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $2x^2 - 12x + 7 = 0$을 $(x + p)^2 = q$의 꼴로 나타낼 때, 두 상수 $p, q$에 대하여 $p + q$의 값은? [3점]",
    "choices": [
      "$-\\dfrac{5}{2}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{11}{2}$",
      "$\\dfrac{17}{2}$"
    ],
    "answer": "③",
    "solution": "양변을 $2$로 나누어 상수항을 우변으로 이항하면\n$x^2 - 6x = -\\dfrac{7}{2}$\n양변에 $\\left(\\dfrac{-6}{2}\\right)^2 = 9$를 더하면\n$x^2 - 6x + 9 = -\\dfrac{7}{2} + 9 \\implies (x - 3)^2 = \\dfrac{11}{2}$\n따라서 $p = -3$, $q = \\dfrac{11}{2}$이므로 $p + q = -3 + \\dfrac{11}{2} = \\dfrac{5}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "이차항 계수 $2$로 먼저 나눈 뒤 완전제곱식 변형으로 $p, q$를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "양변을 $2$로 나누고 $x$ 계수의 반의 제곱 $9$를 양변에 더해 $(x-3)^2=\\frac{11}{2}$로 변형한다.",
    "decisiveStep": "$p=3$이 아니라 $(x+p)^2$ 꼴이므로 $p=-3$임을 확인하고 더하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "이차항 계수가 1이 아닌 식의 완전제곱식 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-12x+7=0"
          }
        ],
        "goal": [
          {
            "term": "p+q"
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
    "conceptClusterKey": "근의 형태로부터 이차방정식 계수 역추적",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "계수 결정"
    ],
    "content": "이차방정식 $3x^2 + ax - b = 0$의 두 근이 $x = \\dfrac{2 \\pm \\sqrt{19}}{3}$일 때, 두 상수 $a, b$에 대하여 $b - a$의 값은? [4점]",
    "choices": [
      "$-9$",
      "$-1$",
      "$1$",
      "$9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$x = \\dfrac{2 \\pm \\sqrt{19}}{3}$의 양변에 $3$을 곱하고 $2$를 이항하면\n$3x - 2 = \\pm\\sqrt{19}$\n양변을 제곱하면 $9x^2 - 12x + 4 = 19 \\implies 9x^2 - 12x - 15 = 0$\n양변을 $3$으로 나누면 $3x^2 - 4x - 5 = 0$이다.\n$3x^2 + ax - b = 0$과 비교하면 $a = -4$, $b = 5$이므로 $b - a = 5 - (-4) = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식 역산 또는 양변 제곱을 통해 이차방정식의 계수 $a, b$를 복원하는 문항이다.",
    "level": "중",
    "primaryMethod": "$3x-2=\\pm\\sqrt{19}$를 제곱하고 $3$으로 나누어 $3x^2-4x-5=0$을 얻어 계수를 비교한다.",
    "decisiveStep": "상수항 부호 $-b=-5$에서 $b=5$로 정확히 읽고 $b-a=5-(-4)=9$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 공식 적용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "무리근이 주어진 이차방정식의 계수 복원"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2+ax-b=0, 근 (2±√19)/3"
          }
        ],
        "goal": [
          {
            "term": "b-a"
          }
        ],
        "method": [
          {
            "term": "제곱 역산·계수 비교"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식 근의 포함 관계와 정수 개수",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "부등식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2 - 2ax + a^2 - 4 = 0$의 두 근이 모두 이차방정식 $x^2 - 3x - 18 = 0$의 두 근 사이에 있도록 하는 정수 $a$의 개수는? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$x^2 - 3x - 18 = (x - 6)(x + 3) = 0$이므로 두 근은 $-3$과 $6$이다.\n한편 $x^2 - 2ax + a^2 - 4 = (x - a)^2 - 4 = 0$에서 $(x - a)^2 = 4$이므로\n$x - a = \\pm 2$, 즉 두 근은 $a - 2$와 $a + 2$이다.\n두 근이 모두 $-3$과 $6$ 사이에 있으려면\n$-3 < a - 2$이고 $a + 2 < 6$\n따라서 $-1 < a < 4$이므로 이를 만족하는 정수 $a$는 $0, 1, 2, 3$의 $4$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 방정식의 근을 각각 문자로 표현한 뒤 부등식 연립과 경계 등호 제외까지 처리해야 한다.",
    "level": "상",
    "primaryMethod": "$(x-a)^2=4$에서 두 근 $a-2, a+2$를 구하고 $-3<a-2$, $a+2<6$을 연립한다.",
    "decisiveStep": "'사이에 있다' 조건에서 경계 $-3, 6$을 제외하여 $-1<a<4$ 안의 정수를 세는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "제곱근 이용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 이차방정식 근의 포함 범위 내 정수 개수"
    },
    "crossConceptKeys": [
      "M2-02-INEQ_LINEAR"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-2ax+a^2-4=0, x^2-3x-18=0"
          }
        ],
        "goal": [
          {
            "term": "정수 a의 개수"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·부등식"
          }
        ],
        "condition": [
          {
            "term": "두 근 사이, 정수 a"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_ISOLATION",
    "templateKey": "TPL_M3_FIND_PARAMETER_RANGE_FOR_ROOTS_BETWEEN_GIVEN_ROOTS_DESCRIPTIVE"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이차방정식의 활용 (의자 배치)",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "실생활"
    ],
    "content": "어느 학교 강당의 한 줄에 놓인 의자 수는 전체 줄 수보다 $4$만큼 많다. 강당에 놓인 전체 의자의 개수가 $192$일 때, 전체 줄 수는? [4점]",
    "choices": [
      "$10$줄",
      "$12$줄",
      "$14$줄",
      "$16$줄",
      "$18$줄"
    ],
    "answer": "②",
    "solution": "전체 줄 수를 $x$줄이라 하면 한 줄에 놓인 의자 수는 $(x + 4)$개이다.\n전체 의자 수가 $192$개이므로\n$x(x + 4) = 192 \\implies x^2 + 4x - 192 = 0$\n$(x + 16)(x - 12) = 0$에서 $x = -16$ 또는 $x = 12$이다.\n줄 수는 자연수이므로 전체 줄 수는 $12$줄이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "줄 수와 한 줄당 의자 수의 곱으로 이차방정식을 세워 양수 해를 고르는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "전체 줄 수를 $x$로 놓고 $x(x+4)=192$를 세워 인수분해한다.",
    "decisiveStep": "한 줄의 의자 수($16$개)가 아니라 전체 줄 수($x=12$)를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "배열·개수 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식을 이용한 배열 개수 활용 문제"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "전체 의자 192개, 한 줄 의자=줄 수+4"
          }
        ],
        "goal": [
          {
            "term": "전체 줄 수"
          }
        ],
        "method": [
          {
            "term": "이차방정식 세우기"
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
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_QUANTITY"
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "높이가 일정 값 이상인 시간 간격",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "속력·높이"
    ],
    "content": "지면으로부터 $2\\text{ m}$ 높이에서 쏘아 올린 물로켓의 $t$초 후의 높이를 $(-5t^2 + 30t + 2)\\text{ m}$라 하자. 이 물로켓이 지상으로부터 높이가 $27\\text{ m}$ 이상인 곳에 머무르는 시간은 몇 초 동안인가? [4점]",
    "choices": [
      "$1$초",
      "$2$초",
      "$3$초",
      "$4$초",
      "$5$초"
    ],
    "answer": "④",
    "solution": "물로켓의 높이가 $27\\text{ m}$가 되는 시각을 구하면\n$-5t^2 + 30t + 2 = 27 \\implies -5t^2 + 30t - 25 = 0 \\implies t^2 - 6t + 5 = 0$\n$(t - 1)(t - 5) = 0$이므로 $t = 1$ 또는 $t = 5$이다.\n즉, 발사 후 $1$초부터 $5$초까지 높이가 $27\\text{ m}$ 이상이므로 머무르는 시간은\n$5 - 1 = 4$초 동안이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "높이가 $27\\text{ m}$가 되는 두 시각을 구한 뒤 그 차이로 체공 시간을 구해야 한다.",
    "level": "중",
    "primaryMethod": "$-5t^2+30t+2=27$의 두 해 $t=1, 5$를 구해 두 시각의 차를 구한다.",
    "decisiveStep": "처음 지나는 시각 $t=1$이 아니라 두 시각의 차 $5-1=4$초를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "높이·낙하 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 높이 활용에서 특정 높이 이상 체공 시간"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "높이 -5t^2+30t+2, 기준 높이 27m"
          }
        ],
        "goal": [
          {
            "term": "27m 이상 머무르는 시간"
          }
        ],
        "method": [
          {
            "term": "이차방정식 풀이·시각 차"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_WORD_PROBLEM_INTERVAL"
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 판별 (보기 조합형)",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "다음 〈보기〉에서 $y$가 $x$에 대한 이차함수인 것만을 있는 대로 고른 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 한 변의 길이가 $(x+2)\\text{ cm}$인 정사각형의 넓이 $y\\text{ cm}^2$<br>\nㄴ. 넓이가 $24\\text{ cm}^2$이고 밑변의 길이가 $x\\text{ cm}$인 삼각형의 높이 $y\\text{ cm}$<br>\nㄷ. $y = 3x^2 - (x+1)(3x-2)$<br>\nㄹ. 밑면의 반지름의 길이가 $x\\text{ cm}$이고 높이가 $4\\text{ cm}$인 원뿔의 부피 $y\\text{ cm}^3$\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄹ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "④",
    "solution": "각 조건을 식으로 나타내면 다음과 같다.\nㄱ. $y = (x + 2)^2 = x^2 + 4x + 4$이므로 $x$에 대한 이차함수이다.\nㄴ. $\\dfrac{1}{2}xy = 24 \\implies y = \\dfrac{48}{x}$이므로 분모에 $x$가 있어 이차함수가 아니다.\nㄷ. $y = 3x^2 - (3x^2 + x - 2) = -x + 2$이므로 일차함수이다.\nㄹ. $y = \\dfrac{1}{3}\\pi x^2 \\cdot 4 = \\dfrac{4}{3}\\pi x^2$이므로 $x$에 대한 이차함수이다.\n따라서 이차함수인 것은 ㄱ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "실생활·도형 식과 다항식 전개를 통해 이차함수 여부를 모두 정확히 가려내야 한다.",
    "level": "하",
    "primaryMethod": "네 보기를 $y$에 대한 식으로 정리하여 $y=ax^2+bx+c\\ (a\\ne 0)$ 꼴인 것을 고른다.",
    "decisiveStep": "ㄷ에서 $3x^2$이 소거되어 일차함수가 됨을 확인하고 ㄱ, ㄹ만 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "〈보기〉 조합형 이차함수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4가지 관계식"
          }
        ],
        "goal": [
          {
            "term": "이차함수인 것"
          }
        ],
        "method": [
          {
            "term": "식 세우기·전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_DEFINITION_POLYNOMIAL"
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
    "conceptClusterKey": "y=ax^2 그래프의 성질 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프 성질"
    ],
    "content": "이차함수 $y = \\dfrac{2}{5}x^2$의 그래프에 대한 설명으로 옳은 것은? [3점]",
    "choices": [
      "위로 볼록한 포물선이다.",
      "$x < 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.",
      "$y = -\\dfrac{1}{3}x^2$의 그래프보다 폭이 넓다.",
      "점 $(-5, -10)$을 지난다.",
      "축의 방정식은 $y = 0$이다."
    ],
    "answer": "②",
    "solution": "① $\\dfrac{2}{5} > 0$이므로 아래로 볼록한 포물선이다. (거짓)\n② 아래로 볼록하고 축이 $y$축($x = 0$)이므로 $x < 0$일 때 $x$가 증가하면 $y$는 감소한다. (참)\n③ $\\left|\\dfrac{2}{5}\\right| = \\dfrac{6}{15} > \\left|-\\dfrac{1}{3}\\right| = \\dfrac{5}{15}$이므로 $y = -\\dfrac{1}{3}x^2$의 그래프보다 폭이 좁다. (거짓)\n④ $x = -5$일 때 $y = \\dfrac{2}{5}(-5)^2 = 10$이므로 점 $(-5, 10)$을 지난다. (거짓)\n⑤ 축은 $y$축이므로 축의 방정식은 $x = 0$이다. (거짓)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "볼록 방향, $x<0$에서의 증감, 폭 비교, 지나는 점, 축의 방정식을 모두 점검해야 한다.",
    "level": "하",
    "primaryMethod": "$a=\\frac{2}{5}>0$의 부호와 절댓값 크기를 이용해 각 선지의 참·거짓을 판별한다.",
    "decisiveStep": "$\\frac{2}{5}$와 $\\frac{1}{3}$의 절댓값 비교 및 $x<0$ 구간 증감 방향을 정확히 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 $y=ax^2$의 그래프 성질 종합 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(2/5)x^2"
          }
        ],
        "goal": [
          {
            "term": "옳은 설명"
          }
        ],
        "method": [
          {
            "term": "성질 판별"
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
    "conceptClusterKey": "x축 대칭 그래프와 지나는 점",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "대칭이동"
    ],
    "content": "이차함수 $y = ax^2$의 그래프가 점 $(-3, -18)$을 지나고, 이 그래프와 $x$축에 대하여 대칭인 그래프가 점 $(2, k)$를 지날 때, $a + k$의 값은? (단, $a, k$는 상수이다.) [4점]",
    "choices": [
      "$-10$",
      "$-6$",
      "$6$",
      "$10$",
      "$14$"
    ],
    "answer": "③",
    "solution": "$y = ax^2$의 그래프가 점 $(-3, -18)$을 지나므로\n$-18 = a(-3)^2 = 9a \\implies a = -2$\n이차함수 $y = -2x^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = 2x^2$이다.\n이 그래프가 점 $(2, k)$를 지나므로 $k = 2 \\cdot 2^2 = 8$이다.\n따라서 $a + k = -2 + 8 = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 대입으로 $a$를 구하고 $x$축 대칭 식 $y=-ax^2$에 두 번째 점을 대입해 $k$를 구한다.",
    "level": "중",
    "primaryMethod": "$(-3, -18)$을 대입해 $a=-2$를 구한 뒤 $x$축 대칭 그래프 $y=2x^2$에 $(2, k)$를 대입한다.",
    "decisiveStep": "$x$축 대칭일 때 $a$의 부호가 반대로 바뀐다는 점을 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프 위의 점과 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지나는 점과 $x$축 대칭 성질을 결합한 미정계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_22",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2, 점 (-3,-18), x축 대칭 그래프 위 점 (2,k)"
          }
        ],
        "goal": [
          {
            "term": "a+k"
          }
        ],
        "method": [
          {
            "term": "대입·대칭성"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 8,
    "score": 8,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "잘못 본 계수에서 이차항 계수가 1이 아닌 식 복원",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "서술형"
    ],
    "content": "[서답형 1] $x^2$의 계수가 $2$인 어떤 이차식을 민재는 $x$의 계수를 잘못 보고 $(2x + 1)(x - 12)$로 인수분해하였고, 서연이는 상수항을 잘못 보고 $(2x + 3)(x + 1)$로 인수분해하였다. 처음의 이차식을 구하고, 이를 바르게 인수분해하여라. [8점]",
    "choices": [],
    "answer": "$2x^2 + 5x - 12 = (2x - 3)(x + 4)$",
    "solution": "민재는 $x$의 계수만 잘못 보았으므로 $(2x + 1)(x - 12) = 2x^2 - 23x - 12$에서 $x^2$의 계수 $2$와 상수항 $-12$는 옳다.\n서연이는 상수항만 잘못 보았으므로 $(2x + 3)(x + 1) = 2x^2 + 5x + 3$에서 $x^2$의 계수 $2$와 $x$의 계수 $5$는 옳다.\n따라서 처음의 이차식은 $2x^2 + 5x - 12$이고,\n이를 바르게 인수분해하면 $(2x - 3)(x + 4)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$의 계수가 $2$인 식을 전개해 올바른 계수를 추출한 뒤 대각선 곱셈으로 인수분해하는 서술형이다.",
    "level": "상",
    "primaryMethod": "두 학생이 인수분해한 식을 각각 전개해 옳게 본 상수항과 $x$의 계수를 결합하여 처음 식을 복원한다.",
    "decisiveStep": "복원한 이차식 $2x^2+5x-12$를 $(2x-3)(x+4)$로 바르게 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "잘못 보고 인수분해한 식에서 $x^2$ 계수 2인 원식 복원"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "x^2 계수 2, 민재 (2x+1)(x-12), 서연 (2x+3)(x+1)"
          }
        ],
        "goal": [
          {
            "term": "처음 이차식 및 바른 인수분해"
          }
        ],
        "method": [
          {
            "term": "전개·계수 추출·인수분해"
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "합과 제곱의 합이 주어진 두 자연수",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "서술형"
    ],
    "content": "[서답형 2] 두 자연수의 합은 $15$이고, 두 수의 제곱의 합은 $117$이다. 이 두 자연수를 구하여라. [6점]",
    "choices": [],
    "answer": "$6, 9$",
    "solution": "작은 자연수를 $x$라 하면 큰 자연수는 $15 - x$이다.\n두 수의 제곱의 합이 $117$이므로\n$x^2 + (15 - x)^2 = 117$\n$x^2 + 225 - 30x + x^2 = 117 \\implies 2x^2 - 30x + 108 = 0$\n양변을 $2$로 나누면 $x^2 - 15x + 54 = 0$, 즉 $(x - 6)(x - 9) = 0$이므로 $x = 6$ 또는 $x = 9$이다.\n$x$는 작은 자연수이므로 $x = 6$이고, 큰 자연수는 $15 - 6 = 9$이다.\n따라서 구하는 두 자연수는 $6, 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합이 주어진 두 자연수를 $x, 15-x$로 놓고 제곱의 합 이차방정식을 풀어 구하는 서술형이다.",
    "level": "중",
    "primaryMethod": "두 자연수를 $x, 15-x$로 두고 $x^2+(15-x)^2=117$을 세워 인수분해로 푼다.",
    "decisiveStep": "양변을 $2$로 약분해 $x^2-15x+54=0$으로 정리한 뒤 $(x-6)(x-9)=0$을 푸는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "수 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "합과 제곱의 합 조건을 이용한 두 자연수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "두 자연수의 합 15, 제곱의 합 117"
          }
        ],
        "goal": [
          {
            "term": "두 자연수"
          }
        ],
        "method": [
          {
            "term": "이차방정식 세우기·인수분해"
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
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_QUANTITY"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "일차함수 그래프 위 점과 직사각형 넓이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "일차함수",
      "서술형"
    ],
    "content": "[서답형 3] 일차함수 $y = -2x + 12$의 그래프가 $x$축, $y$축과 만나는 점을 각각 $B, A$라 하자. 선분 $AB$ 위의 점 $Q$에서 $x$축, $y$축에 내린 수선의 발을 각각 $P, R$이라 할 때, 직사각형 $OPQR$의 넓이가 $16$이 되도록 하는 점 $P(a, 0)$의 좌표를 모두 구하여라. (단, $O$는 원점이고, $0 < a < 6$이다.) [6점]",
    "choices": [],
    "answer": "$(2, 0), (4, 0)$",
    "solution": "점 $P$의 좌표가 $(a, 0)$이고 점 $Q$는 선분 $AB$ 위의 점이므로 점 $Q$의 좌표는 $(a, -2a + 12)$이다.\n$0 < a < 6$에서 $-2a + 12 > 0$이므로 직사각형 $OPQR$의 가로의 길이는 $a$, 세로의 길이는 $-2a + 12$이다.\n넓이가 $16$이므로\n$a(-2a + 12) = 16 \\implies -2a^2 + 12a - 16 = 0 \\implies a^2 - 6a + 8 = 0$\n$(a - 2)(a - 4) = 0$이므로 $a = 2$ 또는 $a = 4$이다.\n두 값 모두 $0 < a < 6$을 만족하므로 구하는 점 $P$의 좌표는 $(2, 0), (4, 0)$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "좌표평면 위 일차함수 y=-2x+12와 내접 직사각형 OPQR 정밀 작도 엔진 연동 대기",
      "diagramType": "coordinate_linear_rectangle",
      "elements": [
        "x축, y축, 원점 O",
        "직선 y=-2x+12 (A(0,12), B(6,0))",
        "선분 AB 위 점 Q",
        "수선의 발 P(a,0), R",
        "직사각형 OPQR"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수 위의 점 $Q$의 좌표를 $a$로 나타낸 뒤 넓이 조건으로 이차방정식을 세우고 범위 조건을 확인한다.",
    "level": "상",
    "primaryMethod": "$Q(a, -2a+12)$로 두고 $a(-2a+12)=16$을 풀어 $0<a<6$ 범위의 해를 모두 구한다.",
    "decisiveStep": "방정식의 두 해 $a=2, 4$가 모두 $0<a<6$ 조건을 만족하므로 좌표 2개를 모두 답하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "좌표평면·함수 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차함수 그래프 위 점이 만드는 직사각형 넓이"
    },
    "crossConceptKeys": [
      "M2-03-LINEAR_FUNC"
    ],
    "conditionKeys": [
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_DS_1F_U2_25",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-2x+12, 선분 AB 위 점 Q, 직사각형 OPQR 넓이 16"
          }
        ],
        "goal": [
          {
            "term": "점 P(a, 0)의 좌표"
          }
        ],
        "method": [
          {
            "term": "좌표 표현·이차방정식"
          }
        ],
        "condition": [
          {
            "term": "0<a<6"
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
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_동산중_1학기_기말_중3_유사2/q25-problem.plan.json",
    "image": "assets/images/21_동산중_1학기_기말_중3_유사2/q25-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
  }
];
