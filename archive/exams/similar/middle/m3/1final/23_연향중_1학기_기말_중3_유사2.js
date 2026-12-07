/* 2023학년도 연향중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "23_연향중_1학기_기말_중3_유사2";
window.examDisplayTitle = "23_연향중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "23_연향중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/23_연향중_1학기_기말_중3_수학.js",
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "판별",
      "동류항 정리"
    ],
    "content": "다음 중 $x$에 대한 이차방정식이 **아닌** 것은? [3점]",
    "choices": [
      "$(x - 2)(x + 3) = 2x$",
      "$3x^2 = x^2 - 4x + 7$",
      "$x^3 + 2x^2 = x^3 - 5x + 1$",
      "$2x^2 - 5x = x(2x + 3) - 1$",
      "$(x + 1)^2 = 9$"
    ],
    "answer": "④",
    "solution": "모든 항을 좌변으로 이항하여 정리하면 다음과 같다.\n- $(x - 2)(x + 3) = 2x \\implies x^2 - x - 6 = 0$ (이차방정식)\n- $2x^2 - 5x = x(2x + 3) - 1 \\implies 2x^2 - 5x = 2x^2 + 3x - 1 \\implies -8x + 1 = 0$ (일차방정식)\n- $3x^2 = x^2 - 4x + 7 \\implies 2x^2 + 4x - 7 = 0$ (이차방정식)\n- $x^3 + 2x^2 = x^3 - 5x + 1 \\implies 2x^2 + 5x - 1 = 0$ (이차방정식)\n- $(x + 1)^2 = 9 \\implies x^2 + 2x - 8 = 0$ (이차방정식)\n따라서 이차방정식이 아닌 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 식을 전개·이항하여 $x^2$항이 소거되는 일차방정식을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "우변을 전개한 뒤 좌변으로 이항하여 $x^2$의 계수가 $0$이 되는 식을 찾는다.",
    "decisiveStep": "$2x^2 - 5x = 2x^2 + 3x - 1$에서 $2x^2$항이 소거됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 아닌 것 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개방정식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식아닌것"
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
    "conceptClusterKey": "이차방정식이 되기 위한 계수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "계수 조건"
    ],
    "content": "등식 $2ax^2 - 3x + 1 = (x - 4)(3x + 2) + 5x^2$이 $x$에 대한 이차방정식이 되도록 하는 상수 $a$의 조건은? [4점]",
    "choices": [
      "$a \\ne 8$",
      "$a \\ne -4$",
      "$a \\ne 3$",
      "$a \\ne 4$",
      "$a \\ne \\dfrac{5}{2}$"
    ],
    "answer": "④",
    "solution": "우변을 전개하여 정리하면\n$(x - 4)(3x + 2) + 5x^2 = 3x^2 - 10x - 8 + 5x^2 = 8x^2 - 10x - 8$\n모든 항을 좌변으로 이항하면\n$(2a - 8)x^2 + 7x + 9 = 0$\n이 식이 $x$에 대한 이차방정식이 되려면 $x^2$의 계수가 $0$이 아니어야 하므로\n$2a - 8 \\ne 0 \\implies a \\ne 4$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변을 전개해 좌변으로 이항한 뒤 이차항 계수가 $0$이 아닐 조건을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "동류항을 모아 $(2a - 8)x^2 + 7x + 9 = 0$ 꼴로 정리한다.",
    "decisiveStep": "$2a - 8 \\ne 0$으로부터 $a \\ne 4$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차항 계수 0 아님 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2ax^2-3x+1=(x-4)(3x+2)+5x^2"
          }
        ],
        "goal": [
          {
            "term": "a조건"
          }
        ],
        "method": [
          {
            "term": "이차항계수비교"
          }
        ],
        "condition": [
          {
            "term": "a≠4"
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
    "conceptClusterKey": "해 대입 및 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "보기형"
    ],
    "content": "$x = -\\dfrac{1}{2}$을 해로 갖는 이차방정식만을 〈보기〉에서 있는 대로 고른 것은? [4점]\n\n〈보기〉\nㄱ. $2x^2 + 3x + 1 = 0$\nㄴ. $4x^2 - 4x - 3 = 0$\nㄷ. $2x^2 - 3x - 1 = 0$\nㄹ. $2x^2 + 5x + 2 = 0$",
    "choices": [
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "각 방정식에 $x = -\\dfrac{1}{2}$을 대입하면 다음과 같다.\n- ㄱ. $2\\left(-\\dfrac{1}{2}\\right)^2 + 3\\left(-\\dfrac{1}{2}\\right) + 1 = \\dfrac{1}{2} - \\dfrac{3}{2} + 1 = 0$ (참)\n- ㄴ. $4\\left(-\\dfrac{1}{2}\\right)^2 - 4\\left(-\\dfrac{1}{2}\\right) - 3 = 1 + 2 - 3 = 0$ (참)\n- ㄷ. $2\\left(-\\dfrac{1}{2}\\right)^2 - 3\\left(-\\dfrac{1}{2}\\right) - 1 = \\dfrac{1}{2} + \\dfrac{3}{2} - 1 = 1 \\ne 0$ (거짓)\n- ㄹ. $2\\left(-\\dfrac{1}{2}\\right)^2 + 5\\left(-\\dfrac{1}{2}\\right) + 2 = \\dfrac{1}{2} - \\dfrac{5}{2} + 2 = 0$ (참)\n따라서 $x = -\\dfrac{1}{2}$을 해로 갖는 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 해를 여러 이차방정식에 대입해 성립 여부를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 식의 $x$에 $-\\frac{1}{2}$을 대입해 등식이 참인지 확인한다.",
    "decisiveStep": "ㄷ의 식에 대입한 결과가 $1 \\ne 0$임을 가려내는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "해 대입 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=-1/2"
          }
        ],
        "goal": [
          {
            "term": "해당방정식"
          }
        ],
        "method": [
          {
            "term": "대입판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERIFY_ROOT_OF_QUADRATIC_EQUATION",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION"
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
    "conceptClusterKey": "인수분해를 이용한 풀이",
    "category": "이차방정식",
    "tags": [
      "인수분해",
      "두 근의 차"
    ],
    "content": "이차방정식 $(2x - 1)^2 - 3(x + 1) = x^2 + 4$의 두 근의 차는? [4점]",
    "choices": [
      "$\\dfrac{5}{3}$",
      "$\\dfrac{7}{3}$",
      "$3$",
      "$\\dfrac{11}{3}$",
      "$\\dfrac{13}{3}$"
    ],
    "answer": "④",
    "solution": "좌변을 전개하여 정리하면\n$4x^2 - 4x + 1 - 3x - 3 = x^2 + 4$\n$3x^2 - 7x - 6 = 0$\n$(3x + 2)(x - 3) = 0$\n$x = -\\dfrac{2}{3}$ 또는 $x = 3$\n따라서 두 근의 차는 $3 - \\left(-\\dfrac{2}{3}\\right) = \\dfrac{11}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식을 일반형으로 정리한 뒤 인수분해하여 두 근의 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "전개 후 $3x^2 - 7x - 6 = 0$으로 정리하고 인수분해한다.",
    "decisiveStep": "두 근 $-\\frac{2}{3}$과 $3$의 차를 계산할 때 부호 실수를 피하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "정리 후 인수분해와 두 근의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(2x-1)^2-3(x+1)=x^2+4"
          }
        ],
        "goal": [
          {
            "term": "두근의차"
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
    "problemTypeKey": "PT_M3_ROOT_FORMULA"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "중근 조건과 확률",
    "category": "이차방정식",
    "tags": [
      "중근",
      "주사위",
      "확률"
    ],
    "content": "서로 다른 두 개의 주사위 $\\text{A}, \\text{B}$를 동시에 던져서 주사위 $\\text{A}$에서 나온 눈의 수를 $a$, 주사위 $\\text{B}$에서 나온 눈의 수를 $b$라 할 때, 이차방정식 $x^2 - 2ax + 3b - 2 = 0$이 중근을 가질 확률은? [5점]",
    "choices": [
      "$\\dfrac{7}{36}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{5}{36}$",
      "$\\dfrac{1}{9}$",
      "$\\dfrac{1}{12}$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $x^2 - 2ax + 3b - 2 = 0$이 중근을 가지려면 좌변이 완전제곱식이어야 하므로\n$(-a)^2 = 3b - 2$, 즉 $a^2 = 3b - 2$\n$b$는 $1$부터 $6$까지의 자연수이므로 차례대로 대입하면\n- $b = 1$일 때, $a^2 = 1 \\implies a = 1$\n- $b = 2$일 때, $a^2 = 4 \\implies a = 2$\n- $b = 3$일 때, $a^2 = 7$ (자연수 $a$ 없음)\n- $b = 4$일 때, $a^2 = 10$ (자연수 $a$ 없음)\n- $b = 5$일 때, $a^2 = 13$ (자연수 $a$ 없음)\n- $b = 6$일 때, $a^2 = 16 \\implies a = 4$\n따라서 구하는 순서쌍 $(a, b)$는 $(1, 1), (2, 2), (4, 6)$의 $3$가지이고, 전체 경우의 수는 $6 \\times 6 = 36$이므로 확률은 $\\dfrac{3}{36} = \\dfrac{1}{12}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건으로 부정방정식 $a^2=3b-2$를 세우고 주사위 눈의 범위에서 순서쌍의 개수를 구해 확률을 계산하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "완전제곱식 조건 $a^2 = 3b - 2$를 세우고 $b=1, \\dots, 6$을 대입해 제곱수를 찾는다.",
    "decisiveStep": "$(1,1), (2,2), (4,6)$의 3가지를 빠짐없이 구해 $\\frac{3}{36}=\\frac{1}{12}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 조건과 주사위 확률 융합"
    },
    "crossConceptKeys": [
      "CC_PROBABILITY_CLASSICAL"
    ],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두주사위a,b"
          },
          {
            "term": "x^2-2ax+3b-2=0중근"
          }
        ],
        "goal": [
          {
            "term": "확률"
          }
        ],
        "method": [
          {
            "term": "중근조건·경우의수"
          }
        ],
        "condition": [
          {
            "term": "1≤a,b≤6"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DOUBLE_ROOT_COUNT",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT"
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
    "conceptClusterKey": "해가 주어진 이차방정식의 계수",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "역추적",
      "계수 구하기"
    ],
    "content": "이차방정식 $2x^2 + ax + b = 0$의 해가 $x = \\dfrac{-3 \\pm \\sqrt{15}}{2}$일 때, 상수 $a, b$에 대하여 $b - a$의 값은? [4점]",
    "choices": [
      "$-9$",
      "$-3$",
      "$3$",
      "$9$",
      "$12$"
    ],
    "answer": "①",
    "solution": "$x = \\dfrac{-3 \\pm \\sqrt{15}}{2}$에서 $2x + 3 = \\pm \\sqrt{15}$이므로 양변을 제곱하면\n$(2x + 3)^2 = 15$\n$4x^2 + 12x + 9 = 15$\n$4x^2 + 12x - 6 = 0$\n양변을 $2$로 나누면 $2x^2 + 6x - 3 = 0$이다.\n따라서 $a = 6$, $b = -3$이므로 $b - a = -3 - 6 = -9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 꼴의 무리수 해를 역으로 제곱해 $x^2$의 계수가 $2$인 이차방정식을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$2x + 3 = \\pm\\sqrt{15}$로 정리한 뒤 양변을 제곱하여 계수를 비교한다.",
    "decisiveStep": "$4x^2 + 12x - 6 = 0$의 양변을 $2$로 나누어 $a=6, b=-3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_CONSTRUCT_FROM_ROOTS",
      "templateKey": null,
      "why": "무리수 근에서 계수 역추적"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+ax+b=0"
          },
          {
            "term": "해=(-3±√15)/2"
          }
        ],
        "goal": [
          {
            "term": "b-a"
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
    "hold": "",
    "problemTypeKey": "PT_M3_ROOT_COEFFICIENT"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "근의 공식과 식의 값",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "식의 값"
    ],
    "content": "이차방정식 $3x^2 - 6x - 2 = 0$의 두 근 중 작은 근을 $p$, 큰 근을 $q$라 할 때, $3q - 3p$의 값은? [4점]",
    "choices": [
      "$2\\sqrt{3}$",
      "$\\sqrt{15}$",
      "$\\sqrt{30}$",
      "$6$",
      "$2\\sqrt{15}$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $3x^2 - 6x - 2 = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-(-3) \\pm \\sqrt{(-3)^2 - 3 \\times (-2)}}{3} = \\dfrac{3 \\pm \\sqrt{15}}{3}$\n따라서 $p = \\dfrac{3 - \\sqrt{15}}{3}$, $q = \\dfrac{3 + \\sqrt{15}}{3}$이므로\n$3q - 3p = (3 + \\sqrt{15}) - (3 - \\sqrt{15}) = 2\\sqrt{15}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식으로 두 근을 구한 뒤 두 근의 차에 계수를 곱한 식의 값을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "짝수 근의 공식을 이용해 $p, q$를 구하고 $3q - 3p$에 대입한다.",
    "decisiveStep": "$3q - 3p = (3 + \\sqrt{15}) - (3 - \\sqrt{15})$에서 상수항이 소거되어 $2\\sqrt{15}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "근의 공식과 두 근의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-6x-2=0"
          },
          {
            "term": "p<q"
          }
        ],
        "goal": [
          {
            "term": "3q-3p"
          }
        ],
        "method": [
          {
            "term": "근의공식"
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
    "conceptClusterKey": "두 근이 주어진 방정식과 새 방정식의 해",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "계수 구하기",
      "두 근의 합"
    ],
    "content": "이차방정식 $x^2 + ax + b = 0$의 두 근이 $-4$와 $6$일 때, 이차방정식 $x^2 + bx + a = 0$의 두 근의 합은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "$48$",
      "$24$",
      "$2$",
      "$-2$",
      "$-24$"
    ],
    "answer": "②",
    "solution": "두 근이 $-4, 6$이고 $x^2$의 계수가 $1$인 이차방정식은\n$(x + 4)(x - 6) = 0$\n$x^2 - 2x - 24 = 0$\n이므로 $a = -2$, $b = -24$이다.\n이를 $x^2 + bx + a = 0$에 대입하면 $x^2 - 24x - 2 = 0$이다.\n근의 공식으로 해를 구하면 $x = 12 \\pm \\sqrt{146}$이므로 두 근의 합은\n$(12 + \\sqrt{146}) + (12 - \\sqrt{146}) = 24$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근으로 $a, b$를 구한 뒤 계수의 위치를 바꾼 새 이차방정식의 두 근의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x+4)(x-6)=0$을 전개해 $a, b$를 구하고, $x^2+bx+a=0$을 근의 공식으로 푼다.",
    "decisiveStep": "두 근 $12 \\pm \\sqrt{146}$을 더하여 무리수 부분이 소거된 $24$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_CONSTRUCT_FROM_ROOTS",
      "templateKey": null,
      "why": "계수 교체 후 두 근의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두근-4,6"
          }
        ],
        "goal": [
          {
            "term": "x^2+bx+a=0두근합"
          }
        ],
        "method": [
          {
            "term": "방정식작성·근의공식"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION",
    "conceptClusterKey": "이차함수의 뜻",
    "category": "이차함수",
    "tags": [
      "이차함수의 뜻",
      "관계식 세우기"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수가 **아닌** 것은? [4점]",
    "choices": [
      "밑면의 반지름의 길이가 $2\\text{ cm}$이고 높이가 $x\\text{ cm}$인 원기둥의 겉넓이 $y\\text{ cm}^2$",
      "밑변의 길이가 $(x + 2)\\text{ cm}$, 높이가 $x\\text{ cm}$인 삼각형의 넓이 $y\\text{ cm}^2$",
      "한 변의 길이가 $x\\text{ cm}$인 정사각형의 가로를 $3\\text{ cm}$ 늘리고 세로를 $1\\text{ cm}$ 줄인 직사각형의 넓이 $y\\text{ cm}^2$",
      "반지름의 길이가 $x\\text{ cm}$인 원의 넓이 $y\\text{ cm}^2$",
      "연속하는 두 자연수 $x, x + 1$의 제곱의 합 $y$"
    ],
    "answer": "①",
    "solution": "각 상황을 $y$와 $x$의 관계식으로 나타내면 다음과 같다.\n- 밑면의 반지름의 길이가 $2\\text{ cm}$, 높이가 $x\\text{ cm}$인 원기둥의 겉넓이: $y = 2(\\pi \\times 2^2) + 2\\pi \\times 2 \\times x = 4\\pi x + 8\\pi$ (일차함수)\n- 삼각형의 넓이: $y = \\dfrac{1}{2}x(x + 2) = \\dfrac{1}{2}x^2 + x$ (이차함수)\n- 직사각형의 넓이: $y = (x + 3)(x - 1) = x^2 + 2x - 3$ (이차함수)\n- 원의 넓이: $y = \\pi x^2$ (이차함수)\n- 두 자연수의 제곱의 합: $y = x^2 + (x + 1)^2 = 2x^2 + 2x + 1$ (이차함수)\n따라서 이차함수가 아닌 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형과 수의 관계식을 세워 일차함수와 이차함수를 구별하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 문장의 양 사이의 관계를 식으로 정리하여 $x^2$항의 유무를 판별한다.",
    "decisiveStep": "반지름이 상수 $2$로 고정된 원기둥의 겉넓이가 $x$에 대한 일차함수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "이차함수 아닌 것 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개상황"
          }
        ],
        "goal": [
          {
            "term": "이차함수아닌것"
          }
        ],
        "method": [
          {
            "term": "관계식작성"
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
    "conceptClusterKey": "함숫값과 미정계수",
    "category": "이차함수",
    "tags": [
      "함숫값",
      "미정계수"
    ],
    "content": "이차함수 $f(x) = -2x^2 + ax + 5$에 대하여 $f(-1) = -3$일 때, $f(2)$의 값은? (단, $a$는 상수이다.) [3점]",
    "choices": [
      "$13$",
      "$9$",
      "$7$",
      "$5$",
      "$-7$"
    ],
    "answer": "②",
    "solution": "$f(-1) = -3$이므로\n$-2(-1)^2 + a(-1) + 5 = -3$\n$-2 - a + 5 = -3 \\implies 3 - a = -3 \\implies a = 6$\n따라서 $f(x) = -2x^2 + 6x + 5$이므로\n$f(2) = -2(2)^2 + 6(2) + 5 = -8 + 12 + 5 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 함숫값으로 상수 $a$를 먼저 구한 뒤 $f(2)$를 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-1$을 대입해 $a$를 구하고, 구한 식에 $x=2$를 대입한다.",
    "decisiveStep": "$a=6$을 구한 뒤 $f(2)=-8+12+5=9$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VALUE",
      "templateKey": null,
      "why": "미정계수 포함 함숫값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=-2x^2+ax+5"
          },
          {
            "term": "f(-1)=-3"
          }
        ],
        "goal": [
          {
            "term": "f(2)"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프의 폭 비교",
    "category": "이차함수",
    "tags": [
      "이차함수의 그래프",
      "그래프의 폭"
    ],
    "content": "다음 이차함수 중 그래프의 폭이 **가장 넓은** 것은? [3점]",
    "choices": [
      "$y = -4x^2$",
      "$y = 2(x - 1)^2 + 3$",
      "$y = -\\dfrac{3}{2}x^2 - 1$",
      "$y = \\dfrac{3}{4}x^2 + 2$",
      "$y = -\\dfrac{2}{5}(x + 3)^2$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = a(x - p)^2 + q$의 그래프의 폭은 $|a|$의 값이 작을수록 넓어진다.\n각 이차함수의 $|a|$의 값을 비교하면\n$|-4| = 4$, $|2| = 2$, $\\left|-\\dfrac{3}{2}\\right| = \\dfrac{3}{2}$, $\\left|\\dfrac{3}{4}\\right| = \\dfrac{3}{4}$, $\\left|-\\dfrac{2}{5}\\right| = \\dfrac{2}{5}$\n가장 작은 값은 $\\dfrac{2}{5}$이므로 그래프의 폭이 가장 넓은 것은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 식들에서 $x^2$의 계수의 절댓값이 가장 작은 것을 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "각 식에서 이차항 계수의 절댓값 $|a|$를 구해 가장 작은 것을 찾는다.",
    "decisiveStep": "$\\left|-\\frac{2}{5}\\right|$가 가장 작음을 비교하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_WIDTH",
      "templateKey": null,
      "why": "가장 넓은 폭 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개이차함수"
          }
        ],
        "goal": [
          {
            "term": "폭가장넓은것"
          }
        ],
        "method": [
          {
            "term": "절댓값비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_WIDTH",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax² 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수의 그래프",
      "그래프의 성질",
      "보기형"
    ],
    "content": "다음 〈보기〉 중에서 이차함수 $y = \\dfrac{1}{2}x^2$의 그래프에 대한 설명으로 옳은 것만을 있는 대로 고른 것은? [4점]\n\n〈보기〉\nㄱ. 아래로 볼록한 포물선이다.\nㄴ. $x > 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.\nㄷ. 이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프와 $y$축에 대하여 대칭이다.\nㄹ. 점 $(-4, 8)$을 지난다.\nㅁ. 이차함수 $y = x^2$의 그래프보다 폭이 좁다.",
    "choices": [
      "ㄱ, ㄹ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㅁ"
    ],
    "answer": "①",
    "solution": "- ㄱ. $x^2$의 계수 $\\dfrac{1}{2} > 0$이므로 아래로 볼록한 포물선이다. (참)\n- ㄴ. $x > 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다. (거짓)\n- ㄷ. $y = -\\dfrac{1}{2}x^2$의 그래프와는 $x$축에 대하여 대칭이다. (거짓)\n- ㄹ. $x = -4$일 때 $y = \\dfrac{1}{2}(-4)^2 = 8$이므로 점 $(-4, 8)$을 지난다. (참)\n- ㅁ. $\\left|\\dfrac{1}{2}\\right| < |1|$이므로 $y = x^2$의 그래프보다 폭이 넓다. (거짓)\n따라서 옳은 것은 ㄱ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=\\frac{1}{2}x^2$의 볼록성, 증가·감소, 대칭성, 지나는 점, 폭을 종합적으로 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 가지 성질을 하나씩 식에 적용해 참과 거짓을 가린다.",
    "decisiveStep": "증가·감소 구간(ㄴ)과 $x$축 대칭(ㄷ), 폭 비교(ㅁ)의 오류를 가려내는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": null,
      "why": "기본형 그래프 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=1/2x^2"
          }
        ],
        "goal": [
          {
            "term": "옳은설명"
          }
        ],
        "method": [
          {
            "term": "성질판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_EVALUATE_PARABOLA_PROPERTIES_STATEMENTS",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "conceptClusterKey": "x축 대칭과 지나는 점",
    "category": "이차함수",
    "tags": [
      "x축 대칭",
      "지나는 점"
    ],
    "content": "이차함수 $y = ax^2$의 그래프와 $x$축에 대하여 대칭인 그래프가 두 점 $(-2, -12)$와 $(3, k)$를 지날 때, $a + k$의 값은? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "$-30$",
      "$-24$",
      "$-18$",
      "$24$",
      "$30$"
    ],
    "answer": "②",
    "solution": "이차함수 $y = ax^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = -ax^2$이다.\n이 그래프가 점 $(-2, -12)$를 지나므로\n$-12 = -a(-2)^2 = -4a \\implies a = 3$\n따라서 대칭인 그래프의 식은 $y = -3x^2$이고, 점 $(3, k)$를 지나므로\n$k = -3(3)^2 = -27$\n그러므로 $a + k = 3 + (-27) = -24$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭 식 $y=-ax^2$에 두 점을 차례로 대입해 $a$와 $k$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x$축 대칭 식 $y = -ax^2$을 세우고 $(-2, -12)$를 대입해 $a$를 구한다.",
    "decisiveStep": "$a=3$을 구한 뒤 $y=-3x^2$에 $(3, k)$를 대입해 $k=-27$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_SYMMETRY",
      "templateKey": null,
      "why": "x축 대칭 미정계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2"
          },
          {
            "term": "x축대칭"
          },
          {
            "term": "(-2,-12),(3,k)"
          }
        ],
        "goal": [
          {
            "term": "a+k"
          }
        ],
        "method": [
          {
            "term": "대칭식대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_REFLECTION",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "conceptClusterKey": "평행이동과 꼭짓점 변화",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "표준형"
    ],
    "content": "이차함수 $y = -3(x - 2)^2 + 1$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 이차함수 $y = -3(x + 1)^2 - 4$의 그래프와 완전히 포개어졌다. 이때 $m - n$의 값은? [4점]",
    "choices": [
      "$-8$",
      "$-2$",
      "$2$",
      "$4$",
      "$8$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = -3(x - 2)^2 + 1$의 그래프의 꼭짓점은 $(2, 1)$이고,\n이차함수 $y = -3(x + 1)^2 - 4$의 그래프의 꼭짓점은 $(-1, -4)$이다.\n꼭짓점 $(2, 1)$이 $(-1, -4)$로 이동하였으므로\n$m = -1 - 2 = -3$, $n = -4 - 1 = -5$\n따라서 $m - n = -3 - (-5) = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이미 평행이동된 표준형 그래프를 추가로 평행이동할 때 꼭짓점 이동량으로 $m, n$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 포물선의 꼭짓점 좌표를 각각 구해 평행이동량 $m, n$을 계산한다.",
    "decisiveStep": "$m=-3, n=-5$를 구해 $m-n=-3-(-5)=2$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "표준형 간 평행이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-3(x-2)^2+1"
          },
          {
            "term": "y=-3(x+1)^2-4"
          }
        ],
        "goal": [
          {
            "term": "m-n"
          }
        ],
        "method": [
          {
            "term": "꼭짓점이동"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_DISPLACEMENT",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 그래프의 성질과 사분면",
    "category": "이차함수",
    "tags": [
      "표준형",
      "사분면",
      "그래프의 성질"
    ],
    "content": "이차함수 $y = 2(x + 3)^2 - 5$의 그래프에 대한 설명으로 **옳지 않은** 것은? [4점]",
    "choices": [
      "꼭짓점의 좌표는 $(-3, -5)$이다.",
      "축의 방정식은 $x = -3$이다.",
      "제$4$사분면을 지난다.",
      "$x < -3$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.",
      "$y = 2x^2$의 그래프를 평행이동하여 포갤 수 있다."
    ],
    "answer": "③",
    "solution": "이차함수 $y = 2(x + 3)^2 - 5$의 그래프는 아래로 볼록하고,\n꼭짓점의 좌표는 $(-3, -5)$, 축의 방정식은 $x = -3$이다.\n$x = 0$일 때 $y = 2(0 + 3)^2 - 5 = 13 > 0$이므로 $y$절편은 $(0, 13)$이다.\n꼭짓점 $(-3, -5)$는 제$3$사분면에 있고 $y$절편이 양수이며 아래로 볼록하므로 그래프는 제$1$, $2$, $3$사분면을 지나고 제$4$사분면은 지나지 않는다.\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 그래프의 꼭짓점·축·증감·평행이동·지나는 사분면을 종합 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "꼭짓점, 축, $y$절편을 구해 그래프의 개형을 파악하고 각 선지를 확인한다.",
    "decisiveStep": "$y$절편이 $13>0$이고 아래로 볼록하여 제4사분면을 지나지 않음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "표준형 그래프 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2(x+3)^2-5"
          }
        ],
        "goal": [
          {
            "term": "옳지않은설명"
          }
        ],
        "method": [
          {
            "term": "성질·사분면판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_IDENTIFY_FALSE_PROPERTY_OF_TRANSLATED_PARABOLA",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "conceptClusterKey": "일반형을 표준형으로 고치기",
    "category": "이차함수",
    "tags": [
      "일반형",
      "표준형",
      "꼭짓점"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{2}x^2 + 3x - 1$의 그래프의 꼭짓점의 좌표가 $(p, q)$일 때, $2p + q$의 값은? [4점]",
    "choices": [
      "$\\dfrac{11}{2}$",
      "$\\dfrac{13}{2}$",
      "$\\dfrac{17}{2}$",
      "$\\dfrac{19}{2}$",
      "$\\dfrac{21}{2}$"
    ],
    "answer": "④",
    "solution": "$y = -\\dfrac{1}{2}x^2 + 3x - 1$\n$= -\\dfrac{1}{2}(x^2 - 6x) - 1$\n$= -\\dfrac{1}{2}(x^2 - 6x + 9 - 9) - 1$\n$= -\\dfrac{1}{2}(x - 3)^2 + \\dfrac{9}{2} - 1$\n$= -\\dfrac{1}{2}(x - 3)^2 + \\dfrac{7}{2}$\n따라서 꼭짓점의 좌표는 $\\left(3, \\dfrac{7}{2}\\right)$이므로 $p = 3$, $q = \\dfrac{7}{2}$이고,\n$2p + q = 2(3) + \\dfrac{7}{2} = \\dfrac{19}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수 일반형을 표준형으로 변형하여 꼭짓점 좌표와 일차결합 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$-\\frac{1}{2}$로 묶어 완전제곱식으로 고친다.",
    "decisiveStep": "상수항 계산 $\\frac{9}{2} - 1 = \\frac{7}{2}$을 정확히 처리해 $2p+q=\\frac{19}{2}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GENERAL_FORM",
      "templateKey": null,
      "why": "일반형 꼭짓점 변환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-1/2x^2+3x-1"
          }
        ],
        "goal": [
          {
            "term": "2p+q"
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
    "templateKey": "TPL_M3_VERTEX_FORM_READ_VERTEX",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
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
    "conceptClusterKey": "그래프에서 이차함수의 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수의 식",
      "꼭짓점",
      "그래프"
    ],
    "content": "다음 그림과 같이 이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점의 좌표가 $(1, -4)$이고 점 $(3, 0)$을 지날 때, 상수 $a, b, c$에 대하여 $a - b + c$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "꼭짓점의 좌표가 $(1, -4)$이므로 이차함수의 식을\n$y = a(x - 1)^2 - 4$로 놓을 수 있다.\n이 그래프가 점 $(3, 0)$을 지나므로\n$0 = a(3 - 1)^2 - 4 = 4a - 4 \\implies a = 1$\n따라서 $y = (x - 1)^2 - 4 = x^2 - 2x - 3$이므로 $a = 1$, $b = -2$, $c = -3$이다.\n그러므로 $a - b + c = 1 - (-2) + (-3) = 0$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "좌표평면 위 아래로 볼록 포물선(꼭짓점 (1,-4), 점 (3,0), y절편 (0,-3) 표시) 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -3,
          5
        ],
        "yRange": [
          -5,
          4
        ]
      },
      "curves": [
        {
          "expr": "(x-1)**2 - 4",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            1,
            -4
          ],
          "label": "(1, -4)"
        },
        {
          "coord": [
            3,
            0
          ],
          "label": "3"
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
    "difficultyReason": "그래프의 꼭짓점과 $x$축 위 한 점을 이용해 식을 구한 뒤 계수 식 $a-b+c$를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형 $y = a(x-1)^2 - 4$에 $(3, 0)$을 대입해 $a$를 구하고 전개한다.",
    "decisiveStep": "$a=1, b=-2, c=-3$을 구한 뒤 $a-b+c=0$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "꼭짓점과 x절편으로 식 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(1,-4)"
          },
          {
            "term": "점(3,0)"
          }
        ],
        "goal": [
          {
            "term": "a-b+c"
          }
        ],
        "method": [
          {
            "term": "표준형작성·전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사2/q17-problem.plan.json",
    "image": "assets/images/23_연향중_1학기_기말_중3_유사2/q17-problem.svg",
    "templateKey": "TPL_M3_VERTEX_FORM_COEFFICIENT",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
    "imageSizeOverride": "full"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "계수의 부호와 일차함수 연결",
    "category": "이차함수",
    "tags": [
      "계수의 부호",
      "일차함수",
      "보기형"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 아래로 볼록하고, 꼭짓점이 제$3$사분면에 있으며, $y$축의 음의 부분과 만난다. 이때 옳은 것만을 〈보기〉에서 있는 대로 고른 것은? [4점]\n\n〈보기〉\nㄱ. $abc > 0$\nㄴ. $ab > 0$\nㄷ. $ac < 0$\nㄹ. 일차함수 $y = bx + c$의 그래프는 제$2$사분면을 지난다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "주어진 조건에서\n- 아래로 볼록하므로 $a > 0$\n- 축이 $y$축의 왼쪽에 있으므로 $a$와 $b$의 부호가 같아 $b > 0$\n- $y$축의 음의 부분과 만나므로 $c < 0$\n이제 〈보기〉를 판별하면\n- ㄱ. $a > 0, b > 0, c < 0$이므로 $abc < 0$ (거짓)\n- ㄴ. $a > 0, b > 0$이므로 $ab > 0$ (참)\n- ㄷ. $a > 0, c < 0$이므로 $ac < 0$ (참)\n- ㄹ. $y = bx + c$는 기울기 $b > 0$, $y$절편 $c < 0$이므로 제$1, 3, 4$사분면을 지나고 제$2$사분면은 지나지 않는다. (거짓)\n따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "아래로 볼록, 꼭짓점이 제3사분면, y절편이 음수인 y=ax^2+bx+c 개형 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -5,
          3
        ],
        "yRange": [
          -4,
          4
        ]
      },
      "curves": [
        {
          "expr": "0.5*(x+2)**2 - 3",
          "style": "solid"
        }
      ],
      "labels": [
        "y = ax^2 + bx + c"
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프에서 $a, b, c$의 부호를 판별한 뒤 일차함수의 사분면 통과 여부까지 연결하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "볼록성으로 $a$, 축의 위치로 $b$, $y$절편으로 $c$의 부호를 결정한다.",
    "decisiveStep": "구한 $b>0, c<0$을 일차함수 $y=bx+c$에 적용해 지나는 사분면을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "계수 부호와 일차함수 융합"
    },
    "crossConceptKeys": [
      "CC_LINEAR_FUNCTION_QUADRANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2+bx+c그래프"
          }
        ],
        "goal": [
          {
            "term": "옳은보기"
          }
        ],
        "method": [
          {
            "term": "부호판별·일차함수"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS_READ",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "대칭성과 x절편을 이용한 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수의 식",
      "대칭축",
      "x절편"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 두 점 $(-1, 7)$, $(5, 7)$을 지나고, $x$축과 두 점 $(-2, 0)$, $(p, 0)$에서 만날 때, $p + a + b + c$의 값은? (단, $p > -2$이고, $a, b, c$는 상수이다.) [5점]",
    "choices": [
      "$15$",
      "$17$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "③",
    "solution": "두 점 $(-1, 7)$, $(5, 7)$의 $y$좌표가 같으므로 축의 방정식은\n$x = \\dfrac{-1 + 5}{2} = 2$\n포물선의 대칭성에 의해 $x$축과의 두 교점 $(-2, 0)$, $(p, 0)$의 중점의 $x$좌표도 $2$이므로\n$\\dfrac{-2 + p}{2} = 2 \\implies p = 6$\n$x$축과 두 점 $(-2, 0)$, $(6, 0)$에서 만나므로 식을\n$y = a(x + 2)(x - 6)$으로 놓을 수 있다.\n이 그래프가 점 $(-1, 7)$을 지나므로\n$7 = a(-1 + 2)(-1 - 6) = -7a \\implies a = -1$\n따라서 $y = -(x + 2)(x - 6) = -x^2 + 4x + 12$이므로 $a = -1, b = 4, c = 12$이다.\n그러므로 $p + a + b + c = 6 + (-1) + 4 + 12 = 21$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 높이를 갖는 두 점으로 축을 구하고 $x$축 대칭 교점 $p$와 식을 연이어 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$(-1,7)$과 $(5,7)$의 중점으로 축 $x=2$를 구하고, $x$절편 대칭으로 $p=6$을 얻는다.",
    "decisiveStep": "$y = a(x+2)(x-6)$에 $(-1, 7)$을 대입해 $a=-1$을 구하고 전개하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "대칭축과 x절편 활용 식 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(-1,7),(5,7)"
          },
          {
            "term": "(-2,0),(p,0)"
          }
        ],
        "goal": [
          {
            "term": "p+a+b+c"
          }
        ],
        "method": [
          {
            "term": "대칭축·x절편식"
          }
        ],
        "condition": [
          {
            "term": "p>-2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_AXIS",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 두 포물선과 평행사변형의 넓이",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "도형의 넓이",
      "평행사변형"
    ],
    "content": "다음 그림과 같이 이차함수 $y = -\\dfrac{1}{3}(x + 3)^2 + 5$의 그래프를 $x$축의 방향으로 평행이동하여 얻은 이차함수의 그래프가 원래의 그래프와 $y$축 위의 점 $\\text{A}$에서 만난다. 두 이차함수의 그래프의 꼭짓점을 각각 $\\text{B}, \\text{C}$라 하고, 점 $\\text{A}$를 지나고 선분 $\\text{BC}$와 평행한 직선이 평행이동한 이차함수의 그래프와 만나는 점 중 $\\text{A}$가 아닌 점을 $\\text{D}$라 할 때, 사각형 $\\text{ABCD}$의 넓이는? [5점]",
    "choices": [
      "$9$",
      "$12$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "③",
    "solution": "원래 이차함수 $y = -\\dfrac{1}{3}(x + 3)^2 + 5$의 꼭짓점은 $\\text{B}(-3, 5)$이고,\n$y$축과의 교점 $\\text{A}$는 $x = 0$일 때 $y = -\\dfrac{1}{3}(3)^2 + 5 = 2$이므로 $\\text{A}(0, 2)$이다.\n평행이동한 이차함수의 식을 $y = -\\dfrac{1}{3}(x - p)^2 + 5$ ($p \\ne -3$)라 하면 점 $\\text{A}(0, 2)$를 지나므로\n$2 = -\\dfrac{1}{3}(0 - p)^2 + 5 \\implies \\dfrac{1}{3}p^2 = 3 \\implies p^2 = 9$\n$p \\ne -3$이므로 $p = 3$이고, 꼭짓점은 $\\text{C}(3, 5)$이다.\n선분 $\\text{BC}$의 길이는 $3 - (-3) = 6$이고, 직선 $\\text{AD}$는 $y = 2$이므로 $\\text{D}(6, 2)$이다.\n따라서 사각형 $\\text{ABCD}$는 밑변의 길이가 $\\overline{\\text{BC}} = 6$, 높이가 $5 - 2 = 3$인 평행사변형이므로 넓이는 $6 \\times 3 = 18$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola_quadrilateral",
      "engineNote": "두 위로 볼록 포물선 y=-1/3(x+3)^2+5, y=-1/3(x-3)^2+5와 교점 A(0,2), 꼭짓점 B(-3,5), C(3,5), 점 D(6,2) 및 사각형 ABCD(채움 없음, 테두리만) 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -6,
          8
        ],
        "yRange": [
          -1,
          6
        ]
      },
      "curves": [
        {
          "expr": "-1/3*(x+3)**2 + 5",
          "style": "solid"
        },
        {
          "expr": "-1/3*(x-3)**2 + 5",
          "style": "solid"
        }
      ],
      "polygon": {
        "points": [
          [
            0,
            2
          ],
          [
            -3,
            5
          ],
          [
            3,
            5
          ],
          [
            6,
            2
          ]
        ],
        "fill": "none"
      },
      "points": [
        {
          "coord": [
            0,
            2
          ],
          "label": "A"
        },
        {
          "coord": [
            -3,
            5
          ],
          "label": "B"
        },
        {
          "coord": [
            3,
            5
          ],
          "label": "C"
        },
        {
          "coord": [
            6,
            2
          ],
          "label": "D"
        }
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축 평행이동으로 y축에서 만나는 두 포물선의 꼭짓점과 교점으로 이루어진 평행사변형의 넓이를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "원래 식에서 $\\text{A}(0,2)$와 $\\text{B}(-3,5)$를 구하고, $(0,2)$ 대입으로 이동한 꼭짓점 $\\text{C}(3,5)$를 찾는다.",
    "decisiveStep": "밑변 $\\overline{\\text{BC}}=6$과 높이 $5-2=3$으로 평행사변형의 넓이 $18$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 두 포물선과 평행사변형 넓이"
    },
    "crossConceptKeys": [
      "CC_PARALLELOGRAM_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-1/3(x+3)^2+5"
          },
          {
            "term": "y축교점A"
          }
        ],
        "goal": [
          {
            "term": "사각형ABCD넓이"
          }
        ],
        "method": [
          {
            "term": "평행이동·대칭·넓이"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사2/q20-problem.plan.json",
    "image": "assets/images/23_연향중_1학기_기말_중3_유사2/q20-problem.svg",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사2/q20-solution.plan.json",
    "solutionImage": "assets/images/23_연향중_1학기_기말_중3_유사2/q20-solution.svg",
    "templateKey": "TPL_M3_TRANSLATION_AREA",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
    "imageSizeOverride": "full"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "분수 계수 이차방정식의 근의 공식",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "분수 계수",
      "근의 공식"
    ],
    "content": "[서술형 1] 이차방정식 $\\dfrac{1}{2}x^2 - \\dfrac{5}{3}x - \\dfrac{1}{3} = 0$의 해를 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$x = \\dfrac{5 \\pm \\sqrt{31}}{3}$",
    "solution": "양변에 분모의 최소공배수 $6$을 곱하여 계수를 정수로 고치면\n$3x^2 - 10x - 2 = 0$\n이차방정식의 근의 공식에 대입하면\n$x = \\dfrac{-(-5) \\pm \\sqrt{(-5)^2 - 3 \\times (-2)}}{3} = \\dfrac{5 \\pm \\sqrt{25 + 6}}{3} = \\dfrac{5 \\pm \\sqrt{31}}{3}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수를 정수로 정리한 뒤 근의 공식으로 해를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "양변에 $6$을 곱해 $3x^2 - 10x - 2 = 0$으로 고치고 근의 공식을 적용한다.",
    "decisiveStep": "짝수 근의 공식의 근호 안 $25 - (-6) = 31$을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "분수 계수 근의 공식 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "1/2x^2-5/3x-1/3=0"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "이차방정식의 활용(상자 밑넓이)",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "이차방정식의 활용",
      "도형"
    ],
    "content": "[서술형 2] 그림과 같이 가로의 길이가 $36\\text{ cm}$, 세로의 길이가 $24\\text{ cm}$인 직사각형 모양의 종이의 네 귀퉁이에서 한 변의 길이가 $x\\text{ cm}$인 정사각형을 각각 잘라 내어 뚜껑이 없는 직육면체 모양의 상자를 만들려고 한다. 이 상자의 밑면의 넓이가 $448\\text{ cm}^2$일 때, $x$의 값을 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$4$",
    "solution": "잘라 낸 뒤 상자 밑면의 가로의 길이는 $(36 - 2x)\\text{ cm}$, 세로의 길이는 $(24 - 2x)\\text{ cm}$이고, 길이 조건에서 $24 - 2x > 0$이므로 $0 < x < 12$이다.\n밑면의 넓이가 $448\\text{ cm}^2$이므로\n$(36 - 2x)(24 - 2x) = 448$\n양변을 $4$로 나누면\n$(18 - x)(12 - x) = 112$\n$x^2 - 30x + 216 = 112$\n$x^2 - 30x + 104 = 0$\n$(x - 4)(x - 26) = 0$\n$x = 4$ 또는 $x = 26$\n$0 < x < 12$이므로 구하는 $x$의 값은 $4$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "geometry_cutout_rectangle",
      "engineNote": "가로 36 cm, 세로 24 cm 직사각형 네 귀퉁이에 한 변 x cm 정사각형 절단선(점선) 표시 도형 렌더링은 엔진 연동 대기",
      "rect": {
        "width": 36,
        "height": 24,
        "cutout": "x"
      },
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 귀퉁이를 잘라 만든 상자의 밑넓이 조건으로 이차방정식을 세우고 범위 조건에 맞는 해를 선택하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "밑면의 가로·세로를 $x$로 표현하여 이차방정식을 세우고 인수분해한다.",
    "decisiveStep": "두 해 $4, 26$ 중 길이 조건 $0 < x < 12$를 만족하는 $4$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "상자 밑넓이 활용 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "가로36,세로24"
          },
          {
            "term": "밑넓이448"
          }
        ],
        "goal": [
          {
            "term": "x"
          }
        ],
        "method": [
          {
            "term": "이차방정식활용"
          }
        ],
        "condition": [
          {
            "term": "0<x<12"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사2/q22-problem.plan.json",
    "image": "assets/images/23_연향중_1학기_기말_중3_유사2/q22-problem.svg",
    "imageSizeOverride": "full"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 변환과 그래프 그리기",
    "category": "이차함수",
    "tags": [
      "서술형",
      "표준형",
      "그래프 그리기"
    ],
    "content": "[서술형 3] 이차함수 $y = -\\dfrac{1}{2}x^2 + 2x + \\dfrac{5}{2}$를 $y = a(x - p)^2 + q$의 꼴로 나타내어 꼭짓점의 좌표와 축의 방정식을 구하고, 좌표평면 위에 꼭짓점의 좌표, $y$절편, 그래프의 모양이 나타나도록 그래프를 그리시오. [5점]",
    "choices": [],
    "answer": "$y = -\\dfrac{1}{2}(x - 2)^2 + \\dfrac{9}{2}$, 꼭짓점: $\\left(2, \\dfrac{9}{2}\\right)$, 축의 방정식: $x = 2$, $y$절편: $\\left(0, \\dfrac{5}{2}\\right)$ (위로 볼록한 포물선)",
    "solution": "$y = -\\dfrac{1}{2}x^2 + 2x + \\dfrac{5}{2}$\n$= -\\dfrac{1}{2}(x^2 - 4x) + \\dfrac{5}{2}$\n$= -\\dfrac{1}{2}(x^2 - 4x + 4 - 4) + \\dfrac{5}{2}$\n$= -\\dfrac{1}{2}(x - 2)^2 + 2 + \\dfrac{5}{2}$\n$= -\\dfrac{1}{2}(x - 2)^2 + \\dfrac{9}{2}$\n따라서 꼭짓점의 좌표는 $\\left(2, \\dfrac{9}{2}\\right)$, 축의 방정식은 $x = 2$, $y$절편은 $\\left(0, \\dfrac{5}{2}\\right)$이며, $x^2$의 계수가 음수이므로 위로 볼록한 포물선을 좌표평면 위에 그린다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "꼭짓점 (2, 9/2), y절편 (0, 5/2), x절편 (-1, 0), (5, 0)을 지나고 위로 볼록한 포물선 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -3,
          7
        ],
        "yRange": [
          -2,
          6
        ]
      },
      "curves": [
        {
          "expr": "-0.5*(x-2)**2 + 4.5",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            2,
            4.5
          ],
          "label": "(2, 9/2)"
        },
        {
          "coord": [
            0,
            2.5
          ],
          "label": "(0, 5/2)"
        }
      ],
      "fill": "none"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형으로 고쳐 꼭짓점·축·y절편을 구하고 포물선을 그리는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$-\\frac{1}{2}$로 묶어 완전제곱식으로 변형한 뒤 꼭짓점, 축, $y$절편을 표시해 그래프를 그린다.",
    "decisiveStep": "상수항 $2 + \\frac{5}{2} = \\frac{9}{2}$와 위로 볼록한 개형을 정확히 나타내는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GENERAL_FORM",
      "templateKey": null,
      "why": "표준형 변환과 그래프 그리기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=-1/2x^2+2x+5/2"
          }
        ],
        "goal": [
          {
            "term": "표준형·꼭짓점·축·그래프"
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
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사2/q23-solution.plan.json",
    "solutionImage": "assets/images/23_연향중_1학기_기말_중3_유사2/q23-solution.svg",
    "templateKey": "TPL_M3_CONVERT_GENERAL_TO_VERTEX_FORM_DESCRIPTIVE",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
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
    "conceptClusterKey": "x절편과 꼭짓점이 이루는 삼각형의 넓이",
    "category": "이차함수",
    "tags": [
      "서술형",
      "x절편",
      "삼각형의 넓이"
    ],
    "content": "[서술형 4] 이차함수 $y = 2x^2 - 8x + 6$의 그래프가 $x$축과 만나는 두 점을 각각 $\\text{A}, \\text{B}$라 하고, 이 그래프의 꼭짓점을 $\\text{C}$라 할 때, $\\triangle\\text{ABC}$의 넓이를 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$2$",
    "solution": "$y = 0$을 대입하면 $2x^2 - 8x + 6 = 0 \\implies 2(x - 1)(x - 3) = 0$이므로\n$x = 1$ 또는 $x = 3$이다. 따라서 $x$축과의 두 교점 사이의 거리는 $\\overline{\\text{AB}} = 3 - 1 = 2$이다.\n또한 $y = 2x^2 - 8x + 6 = 2(x^2 - 4x + 4 - 4) + 6 = 2(x - 2)^2 - 2$이므로 꼭짓점의 좌표는 $\\text{C}(2, -2)$이다.\n$\\triangle\\text{ABC}$의 밑변을 $\\overline{\\text{AB}} = 2$, 높이를 꼭짓점 $\\text{C}$의 $y$좌표의 절댓값 $|-2| = 2$로 잡으면\n$\\triangle\\text{ABC} = \\dfrac{1}{2} \\times 2 \\times 2 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편 두 점과 꼭짓점의 좌표를 구해 삼각형의 넓이를 계산하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y=0$을 풀어 $\\text{A}, \\text{B}$를 구하고, 표준형으로 고쳐 꼭짓점 $\\text{C}$를 구한다.",
    "decisiveStep": "밑변 $\\overline{\\text{AB}}=2$와 높이 $|-2|=2$를 이용해 넓이를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_AREA",
      "templateKey": null,
      "why": "x절편과 꼭짓점 삼각형 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_YH_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=2x^2-8x+6"
          }
        ],
        "goal": [
          {
            "term": "△ABC넓이"
          }
        ],
        "method": [
          {
            "term": "x절편·꼭짓점·넓이"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사2/q24-solution.plan.json",
    "solutionImage": "assets/images/23_연향중_1학기_기말_중3_유사2/q24-solution.svg",
    "templateKey": "TPL_M3_GRAPH_GEOMETRY_TRIANGLE_AREA",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY"
  }
];
