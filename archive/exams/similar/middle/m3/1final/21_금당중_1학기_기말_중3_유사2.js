/* 2021학년도 금당중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "21_금당중_1학기_기말_중3_유사2";
window.examDisplayTitle = "21_금당중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "21_금당중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/21_금당중_1학기_기말_중3_기출c.js",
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
    "conceptClusterKey": "일차방정식이 되기 위한 계수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "계수 조건"
    ],
    "content": "다음 등식이 $x$에 대한 **일차방정식**이 되기 위한 조건으로 알맞은 것은? (단, $a, b$는 상수이다.) [3점]\n\n$$3ax^2 - 5x + 2 = 6x^2 + bx - 1$$",
    "choices": [
      "$a \\ne 2,\\ b = -5$",
      "$a = 2$",
      "$b \\ne -5$",
      "$a = -2,\\ b \\ne 5$",
      "$a = 2,\\ b \\ne -5$"
    ],
    "answer": "⑤",
    "solution": "모든 항을 좌변으로 이항하여 정리하면\n$(3a - 6)x^2 - (b + 5)x + 3 = 0$\n이 식이 $x$에 대한 일차방정식이 되려면 $x^2$의 계수는 $0$이고 $x$의 계수는 $0$이 아니어야 하므로\n$3a - 6 = 0 \\implies a = 2$, $-(b + 5) \\ne 0 \\implies b \\ne -5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등식이 일차방정식이 되기 위해 이차항 계수는 $0$, 일차항 계수는 $0$이 아닐 조건을 동시에 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "좌변으로 이항하여 $x^2$의 계수를 $0$, $x$의 계수를 $0$이 아니라고 놓는다.",
    "decisiveStep": "일차항까지 소거되지 않도록 $b \\ne -5$ 조건을 함께 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "일차방정식 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3ax^2-5x+2=6x^2+bx-1"
          }
        ],
        "goal": [
          {
            "term": "일차방정식조건"
          }
        ],
        "method": [
          {
            "term": "이항·계수조건"
          }
        ],
        "condition": [
          {
            "term": "b≠-5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION"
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
    "conceptClusterKey": "인수분해된 방정식의 두 근의 합",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "두 근의 합"
    ],
    "content": "이차방정식 $(3x + 2)(2x - 5) = 0$의 두 근의 합은? [3점]",
    "choices": [
      "$-\\dfrac{11}{6}$",
      "$-\\dfrac{5}{3}$",
      "$\\dfrac{7}{6}$",
      "$\\dfrac{11}{6}$",
      "$\\dfrac{19}{6}$"
    ],
    "answer": "④",
    "solution": "$(3x + 2)(2x - 5) = 0$에서 $3x + 2 = 0$ 또는 $2x - 5 = 0$이므로\n$x = -\\dfrac{2}{3}$ 또는 $x = \\dfrac{5}{2}$이다.\n따라서 두 근의 합은 $-\\dfrac{2}{3} + \\dfrac{5}{2} = \\dfrac{-4 + 15}{6} = \\dfrac{11}{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 방정식의 두 분수 근을 구해 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "각 일차식을 $0$으로 놓아 두 근을 구하고 통분하여 더한다.",
    "decisiveStep": "$-\\frac{2}{3}$의 부호에 주의해 $\\frac{-4+15}{6}=\\frac{11}{6}$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
      "templateKey": null,
      "why": "인수분해형 두 근 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(3x+2)(2x-5)=0"
          }
        ],
        "goal": [
          {
            "term": "두근합"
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
    "templateKey": "TPL_M3_ZERO_PRODUCT_SOLVE"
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
    "conceptClusterKey": "제곱근 풀이와 양수 근 선택",
    "category": "이차방정식",
    "tags": [
      "제곱근 풀이",
      "양수 근"
    ],
    "content": "이차방정식 $4(x + 1)^2 - 20 = 0$의 두 근 중 **양수**인 근은? [4점]",
    "choices": [
      "$-1 - \\sqrt{5}$",
      "$-1 + \\sqrt{5}$",
      "$1 + \\sqrt{5}$",
      "$-1 + 2\\sqrt{5}$",
      "$1 + 2\\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "$4(x + 1)^2 = 20 \\implies (x + 1)^2 = 5$\n$x + 1 = \\pm\\sqrt{5} \\implies x = -1 \\pm \\sqrt{5}$\n$2 < \\sqrt{5} < 3$이므로 두 근 중 양수인 근은 $-1 + \\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근을 이용해 두 무리수 근을 구한 뒤 부호를 판별해 양수 근을 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "양변을 $4$로 나눈 뒤 제곱근을 취해 $-1 + \\sqrt{5}$가 양수임을 확인한다.",
    "decisiveStep": "$\\sqrt{5} > 1$이므로 $-1+\\sqrt{5} > 0$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT",
      "templateKey": null,
      "why": "제곱근 풀이 양수 근"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4(x+1)^2-20=0"
          }
        ],
        "goal": [
          {
            "term": "양수근"
          }
        ],
        "method": [
          {
            "term": "제곱근풀이·부호판별"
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
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
    "templateKey": "TPL_M3_SOLVE_QUADRATIC_VIA_COMPLETED_SQUARE_ROOT"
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
    "conceptClusterKey": "한 근 대입 후 상수와 다른 근의 합",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "미정계수"
    ],
    "content": "이차방정식 $2x^2 + 5x + k = 0$의 한 근이 $2$일 때, 상수 $k$의 값과 다른 한 근의 합은? [4점]",
    "choices": [
      "$-\\dfrac{45}{2}$",
      "$-18$",
      "$-\\dfrac{27}{2}$",
      "$-\\dfrac{9}{2}$",
      "$\\dfrac{45}{2}$"
    ],
    "answer": "①",
    "solution": "$x = 2$를 대입하면 $2(2)^2 + 5(2) + k = 0 \\implies 8 + 10 + k = 0 \\implies k = -18$\n$2x^2 + 5x - 18 = (2x + 9)(x - 2) = 0$이므로 다른 한 근은 $x = -\\dfrac{9}{2}$이다.\n따라서 $k$의 값과 다른 한 근의 합은 $-18 + \\left(-\\dfrac{9}{2}\\right) = -\\dfrac{45}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근을 대입해 상수항 $k$를 구하고 인수분해로 다른 근을 찾아 더하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=2$를 대입해 $k=-18$을 구하고 인수분해한다.",
    "decisiveStep": "$-18 - \\frac{9}{2} = -\\frac{45}{2}$를 통분 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "한 근 대입 후 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+5x+k=0"
          },
          {
            "term": "한근2"
          }
        ],
        "goal": [
          {
            "term": "k+다른근"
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
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION"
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
    "conceptClusterKey": "완전제곱식 풀이 과정 빈칸 추론",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "빈칸 추론"
    ],
    "content": "다음은 완전제곱식을 이용하여 이차방정식 $x^2 + 8x - 3 = 0$의 해를 구하는 과정이다. 빈칸에 들어갈 수 $a, b, c, d$에 대하여 $a + b + c + d$의 값은? [4점]\n\n1. 상수항을 우변으로 이항한다: $x^2 + 8x = \\boxed{a}$\n2. 양변에 $\\left(\\dfrac{x\\text{의 계수}}{2}\\right)^2$을 더한다: $x^2 + 8x + \\boxed{b} = \\boxed{c}$\n3. 좌변을 완전제곱식으로 고친다: $(x + \\boxed{d})^2 = \\boxed{c}$\n4. 제곱근을 구하여 해를 얻는다: $x = -\\boxed{d} \\pm \\sqrt{\\boxed{c}}$",
    "choices": [
      "$34$",
      "$38$",
      "$40$",
      "$42$",
      "$46$"
    ],
    "answer": "④",
    "solution": "- $x^2 + 8x = 3$이므로 $a = 3$\n- 양변에 $\\left(\\dfrac{8}{2}\\right)^2 = 16$을 더하면 $x^2 + 8x + 16 = 19$이므로 $b = 16$, $c = 19$\n- $(x + 4)^2 = 19$이므로 $d = 4$\n따라서 $a + b + c + d = 3 + 16 + 19 + 4 = 42$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식을 이용한 이차방정식의 풀이 과정에서 각 단계의 수를 추론하는 문항이다.",
    "level": "중",
    "primaryMethod": "이항, 양변에 더할 수, 우변의 합, 완전제곱식 안의 상수를 차례로 구한다.",
    "decisiveStep": "$c = 3 + 16 = 19$와 $d = 4$를 구해 네 수의 합 $42$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_COMPLETING_SQUARE",
      "templateKey": null,
      "why": "완전제곱식 과정 빈칸"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+8x-3=0"
          }
        ],
        "goal": [
          {
            "term": "a+b+c+d"
          }
        ],
        "method": [
          {
            "term": "완전제곱식유도"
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
    "conceptClusterKey": "근의 공식을 이용한 풀이",
    "category": "이차방정식",
    "tags": [
      "근의 공식"
    ],
    "content": "이차방정식 $4x^2 + 3x - 2 = 0$의 해로 알맞은 것은? [3점]",
    "choices": [
      "$x = \\dfrac{3 \\pm \\sqrt{41}}{8}$",
      "$x = \\dfrac{-3 \\pm \\sqrt{41}}{8}$",
      "$x = \\dfrac{-3 \\pm \\sqrt{41}}{4}$",
      "$x = \\dfrac{-3 \\pm \\sqrt{23}}{8}$",
      "$x = \\dfrac{3 \\pm \\sqrt{23}}{8}$"
    ],
    "answer": "②",
    "solution": "근의 공식에 대입하면\n$x = \\dfrac{-3 \\pm \\sqrt{3^2 - 4 \\times 4 \\times (-2)}}{2 \\times 4} = \\dfrac{-3 \\pm \\sqrt{9 + 32}}{8} = \\dfrac{-3 \\pm \\sqrt{41}}{8}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식에 계수를 정확히 대입해 해를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$에 $a=4, b=3, c=-2$를 대입한다.",
    "decisiveStep": "근호 안 $9 - 4(4)(-2) = 41$의 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "기본 근의 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2+3x-2=0"
          }
        ],
        "goal": [
          {
            "term": "해"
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
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_FORMULA"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식 결과 비교",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "계수 비교"
    ],
    "content": "이차방정식 $3x^2 - 7x + 1 = 0$의 해가 $x = \\dfrac{a \\pm \\sqrt{b}}{6}$일 때, 두 유리수 $a, b$에 대하여 $b - a$의 값은? [4점]",
    "choices": [
      "$19$",
      "$23$",
      "$30$",
      "$37$",
      "$44$"
    ],
    "answer": "③",
    "solution": "근의 공식에 대입하면\n$x = \\dfrac{-(-7) \\pm \\sqrt{(-7)^2 - 4 \\times 3 \\times 1}}{2 \\times 3} = \\dfrac{7 \\pm \\sqrt{37}}{6}$\n따라서 $a = 7$, $b = 37$이므로 $b - a = 37 - 7 = 30$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식으로 해를 구한 뒤 유리수 부분과 근호 안의 수의 차를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "근의 공식을 적용해 $a=7, b=37$을 구한다.",
    "decisiveStep": "$b-a = 37-7 = 30$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "근의 공식 결과 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-7x+1=0"
          }
        ],
        "goal": [
          {
            "term": "b-a"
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
    "conceptClusterKey": "두 근이 자연수일 조건과 상수 합",
    "category": "이차방정식",
    "tags": [
      "자연수 근",
      "근의 공식"
    ],
    "content": "이차방정식 $x^2 - 7x + a + 2 = 0$의 두 근이 모두 **자연수**가 되도록 하는 모든 자연수 $a$의 값의 합은? [5점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "④",
    "solution": "근의 공식에 대입하면\n$x = \\dfrac{7 \\pm \\sqrt{49 - 4(a + 2)}}{2} = \\dfrac{7 \\pm \\sqrt{41 - 4a}}{2}$\n두 근이 모두 자연수가 되려면 $41 - 4a$가 $0$ 이상의 홀수의 제곱수여야 하고, 두 근이 모두 양수여야 한다.\n$a$가 자연수이므로 $41 - 4a < 41$이고 가능한 홀수의 제곱수는 $1, 9, 25$이다.\n- $41 - 4a = 1 \\implies 4a = 40 \\implies a = 10$ (두 근: $3, 4$)\n- $41 - 4a = 9 \\implies 4a = 32 \\implies a = 8$ (두 근: $2, 5$)\n- $41 - 4a = 25 \\implies 4a = 16 \\implies a = 4$ (두 근: $1, 6$)\n따라서 가능한 자연수 $a$는 $4, 8, 10$이므로 그 합은 $4 + 8 + 10 = 22$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근이 모두 자연수가 되도록 하는 자연수 상수 $a$를 모두 찾아 합을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "근의 공식에서 $41-4a$가 홀수의 제곱수 $1, 9, 25$가 되는 자연수 $a$를 찾는다.",
    "decisiveStep": "세 경우 모두 두 근이 양의 정수임을 확인하고 $4+8+10=22$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_INTEGER_ROOTS",
      "templateKey": null,
      "why": "자연수 근 조건 자연수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-7x+a+2=0자연수근"
          }
        ],
        "goal": [
          {
            "term": "자연수a합"
          }
        ],
        "method": [
          {
            "term": "근의공식·제곱수"
          }
        ],
        "condition": [
          {
            "term": "a,근자연수"
          }
        ]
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "달력 대각선 날짜의 곱 방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "달력"
    ],
    "content": "달력에서 왼쪽 위와 오른쪽 아래로 대각선 방향으로 바로 이웃하는 두 날짜를 곱한 값이 $180$일 때, 두 날짜 중 **작은 날짜**를 $x$라 하면 $x$를 구하기 위한 방정식으로 알맞은 것은? [4점]",
    "choices": [
      "$x(x + 7) = 180$",
      "$x(x + 8) = 180$",
      "$x(x - 8) = 180$",
      "$x(x + 6) = 180$",
      "$(x + 1)(x + 7) = 180$"
    ],
    "answer": "②",
    "solution": "달력에서 일주일은 $7$일이므로 어떤 날짜 $x$의 바로 아래 날짜는 $x + 7$이고,\n오른쪽 아래로 대각선 방향에 있는 날짜는 $(x + 7) + 1 = x + 8$이다.\n두 날짜의 곱이 $180$이므로 구하는 방정식은 $x(x + 8) = 180$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "달력의 주기를 이용해 대각선으로 이웃한 두 날짜 사이의 차가 $8$임을 파악해 방정식을 세우는 문항이다.",
    "level": "중",
    "primaryMethod": "아래로 한 칸은 $+7$, 오른쪽으로 한 칸은 $+1$이므로 대각선 차가 $8$임을 이용한다.",
    "decisiveStep": "작은 날짜가 $x$이므로 큰 날짜를 $x+8$로 놓는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_NUMBER",
      "templateKey": null,
      "why": "달력 대각선 날짜 방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대각선이웃두날짜"
          },
          {
            "term": "곱180"
          }
        ],
        "goal": [
          {
            "term": "방정식"
          }
        ],
        "method": [
          {
            "term": "달력규칙"
          }
        ],
        "condition": [
          {
            "term": "x작은날짜"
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
    "conceptClusterKey": "정사각형 차의 넓이를 이차함수로 표현하기",
    "category": "이차함수의 뜻",
    "tags": [
      "이차함수의 뜻",
      "도형의 넓이"
    ],
    "content": "다음 한 변의 길이가 $2x + 3$인 정사각형에서 한 변의 길이가 $x + 1$인 정사각형을 잘라 내었다. 남은 부분의 넓이를 $y$라 할 때, $y$를 $x$에 대한 식으로 바르게 나타낸 것은? (단, $x > 0$이다.) [4점]",
    "choices": [
      "$y = 3x^2 + 14x + 10$",
      "$y = x^2 + 2x + 2$",
      "$y = 3x^2 + 10x + 10$",
      "$y = 3x^2 + 10x + 8$",
      "$y = 4x^2 + 12x + 9$"
    ],
    "answer": "④",
    "solution": "$y = (2x + 3)^2 - (x + 1)^2$\n$= (4x^2 + 12x + 9) - (x^2 + 2x + 1)$\n$= 3x^2 + 10x + 8$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "geometry_square_cutout_corner",
      "engineNote": "한 변 2x+3 정사각형 모서리에서 한 변 x+1 정사각형을 잘라낸 L자형 도형(L자 내부 연한 음영 가능) 렌더링은 엔진 연동 대기",
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 정사각형의 넓이에서 작은 정사각형의 넓이를 빼어 이차함수의 식을 세우는 문항이다.",
    "level": "중",
    "primaryMethod": "$(2x+3)^2 - (x+1)^2$을 전개하여 동류항을 정리한다.",
    "decisiveStep": "$-(x^2+2x+1)$의 부호를 모두 바꾸어 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "정사각형 차 넓이 식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "큰정사각형2x+3"
          },
          {
            "term": "작은정사각형x+1"
          }
        ],
        "goal": [
          {
            "term": "넓이y식"
          }
        ],
        "method": [
          {
            "term": "넓이차·전개"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax² 그래프의 성질",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "보기형"
    ],
    "content": "다음 〈보기〉 중 이차함수 $y = -5x^2$의 그래프에 대한 설명으로 **옳은** 것만을 있는 대로 고른 것은? [4점]\n\n〈보기〉\nㄱ. $y$축을 축으로 한다.\nㄴ. 꼭짓점의 좌표는 $(0, 0)$이다.\nㄷ. 아래로 볼록하다.\nㄹ. 이차함수 $y = \\dfrac{9}{2}x^2$의 그래프보다 폭이 좁다.\nㅁ. 이차함수 $y = -\\dfrac{1}{5}x^2$의 그래프와 $x$축에 대하여 대칭이다.",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄹ, ㅁ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "- ㄱ. 축의 방정식은 $x = 0$, 즉 $y$축이다. (참)\n- ㄴ. 꼭짓점의 좌표는 $(0, 0)$이다. (참)\n- ㄷ. $a = -5 < 0$이므로 위로 볼록하다. 따라서 ㄷ은 거짓이다.\n- ㄹ. $|-5| > \\left|\\dfrac{9}{2}\\right|$이므로 $y = \\dfrac{9}{2}x^2$의 그래프보다 폭이 좁다. (참)\n- ㅁ. $y=5x^2$의 그래프와 $x$축에 대하여 대칭이므로 ㅁ은 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=-5x^2$의 축, 꼭짓점, 볼록성, 폭 비교, 대칭성을 종합 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 가지 보기의 성질을 하나씩 확인해 참인 것만 고른다.",
    "decisiveStep": "절댓값 $|-5|=5 > \\frac{9}{2}=4.5$를 비교하여 ㄹ이 참임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": null,
      "why": "기본형 성질 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-5x^2"
          }
        ],
        "goal": [
          {
            "term": "옳은보기"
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
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_STATEMENTS"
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
    "conceptClusterKey": "네 이차함수의 계수 대소 비교",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "계수의 대소"
    ],
    "content": "네 이차함수 $y = ax^2$, $y = bx^2$, $y = cx^2$, $y = dx^2$의 그래프가 다음 그림과 같고, 네 수 $a, b, c, d$는 각각 $-\\dfrac{3}{2}, -\\dfrac{1}{4}, 2, \\dfrac{1}{2}$ 중 하나일 때, $a, b, c, d$의 대소 관계로 옳은 것은? (단, $y = ax^2$과 $y = bx^2$은 아래로 볼록하고 $y = ax^2$의 폭이 더 좁으며, $y = cx^2$과 $y = dx^2$은 위로 볼록하고 $y = cx^2$의 폭이 더 좁다.) [4점]",
    "choices": [
      "$a > b > d > c$",
      "$a > b > c > d$",
      "$b > a > d > c$",
      "$c > d > b > a$",
      "$d > c > b > a$"
    ],
    "answer": "①",
    "solution": "아래로 볼록한 두 그래프의 계수는 양수이고 폭이 좁을수록 계수가 크므로 $a = 2$, $b = \\dfrac{1}{2}$이다.\n위로 볼록한 두 그래프의 계수는 음수이고 폭이 좁을수록 절댓값이 크므로(즉 값이 작으므로) $c = -\\dfrac{3}{2}$, $d = -\\dfrac{1}{4}$이다.\n따라서 $a > b > d > c$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_four_parabolas",
      "engineNote": "y=2x^2, y=0.5x^2 (아래로 볼록) 및 y=-1.5x^2, y=-0.25x^2 (위로 볼록) 네 포물선 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -3,
          3
        ],
        "yRange": [
          -5,
          5
        ]
      },
      "curves": [
        {
          "expr": "2*x**2",
          "style": "solid"
        },
        {
          "expr": "0.5*x**2",
          "style": "solid"
        },
        {
          "expr": "-1.5*x**2",
          "style": "solid"
        },
        {
          "expr": "-0.25*x**2",
          "style": "solid"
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
    "difficultyReason": "그래프의 볼록성과 폭의 좁고 넓음을 통해 네 이차항 계수의 대소를 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "양수 계수는 폭이 좁을수록 크고, 음수 계수는 폭이 좁을수록 작음을 이용한다.",
    "decisiveStep": "음수 계수 $-\\frac{3}{2} < -\\frac{1}{4}$의 대소 방향을 정확히 판단하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_WIDTH",
      "templateKey": null,
      "why": "네 포물선 계수 대소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "네포물선그래프"
          }
        ],
        "goal": [
          {
            "term": "계수대소관계"
          }
        ],
        "method": [
          {
            "term": "볼록성·폭비교"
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
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_WIDTH",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사2/q12-problem.plan.json",
    "imageSizeOverride": "tall",
    "imageScale": 100,
    "layoutForce": "subjective-2up",
    "image": "assets/images/21_금당중_1학기_기말_중3_유사2/q12-problem.svg"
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
    "conceptClusterKey": "그래프의 절편으로 이차함수의 식 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식",
      "절편"
    ],
    "content": "다음 꼭짓점이 $(0, 6)$이고 $x$축과 두 점 $(-2, 0)$, $(2, 0)$에서 만나는 포물선을 그래프로 하는 이차함수의 식은? [4점]",
    "choices": [
      "$y = -\\dfrac{3}{2}x^2 + 6$",
      "$y = -\\dfrac{2}{3}x^2 + 6$",
      "$y = -3x^2 + 6$",
      "$y = \\dfrac{3}{2}x^2 + 6$",
      "$y = -\\dfrac{3}{2}(x - 2)^2$"
    ],
    "answer": "①",
    "solution": "꼭짓점이 $(0, 6)$이므로 식을 $y = ax^2 + 6$으로 놓을 수 있다.\n점 $(2, 0)$을 지나므로 $0 = a(2)^2 + 6 = 4a + 6 \\implies a = -\\dfrac{3}{2}$\n따라서 구하는 이차함수의 식은 $y = -\\dfrac{3}{2}x^2 + 6$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "꼭짓점 (0, 6), x절편 (-2, 0), (2, 0)을 지나는 위로 볼록 포물선 y=-1.5x^2+6 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -4,
          4
        ],
        "yRange": [
          -2,
          8
        ]
      },
      "curves": [
        {
          "expr": "-1.5*x**2 + 6",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            0,
            6
          ],
          "label": "6"
        },
        {
          "coord": [
            -2,
            0
          ],
          "label": "-2"
        },
        {
          "coord": [
            2,
            0
          ],
          "label": "2"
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
    "difficultyReason": "$y$축 위 꼭짓점과 $x$절편을 이용해 이차함수의 식을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=ax^2+6$에 $(2, 0)$을 대입해 $a$를 구한다.",
    "decisiveStep": "$4a=-6$에서 $a=-\\frac{3}{2}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "꼭짓점 y축 위 식 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(0,6)"
          },
          {
            "term": "x절편±2"
          }
        ],
        "goal": [
          {
            "term": "이차함수식"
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
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
    "templateKey": "TPL_M3_DETERMINE_EQUATION_FROM_THREE_GIVEN_POINTS"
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
    "conceptClusterKey": "y=a(x-p)² 그래프의 성질",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "그래프의 폭"
    ],
    "content": "이차함수 $y = -4(x + 3)^2$의 그래프에 대한 설명으로 **옳은** 것은? [4점]",
    "choices": [
      "제$1$, $2$사분면을 지난다.",
      "축의 방정식은 $y = -3$이다.",
      "꼭짓점의 좌표는 $(3, 0)$이다.",
      "$y = -4x^2$의 그래프를 $x$축의 방향으로 $3$만큼 평행이동한 것이다.",
      "$y = 4x^2$의 그래프와 폭이 같다."
    ],
    "answer": "⑤",
    "solution": "$y=-4(x+3)^2$의 그래프는 제3·4사분면을 지나며, 축은 $x=-3$이고 꼭짓점은 $(-3,0)$이다. 또한 $y=-4x^2$의 그래프를 $x$축 방향으로 $-3$만큼 평행이동한 것이다. 따라서 ①~④는 모두 옳지 않다. ⑤는 두 그래프의 이차항 계수 절댓값이 같으므로 옳다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=-4(x+3)^2$의 폭, 사분면, 축, 꼭짓점, 평행이동 방향을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "꼭짓점 $(-3, 0)$과 절댓값 $|-4|=4$를 확인해 옳은 선지를 고른다.",
    "decisiveStep": "부호가 반대여도 절댓값이 같으면 그래프의 폭이 같음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "y=a(x-p)^2 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-4(x+3)^2"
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
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_STATEMENTS"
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
    "conceptClusterKey": "평행이동량 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동"
    ],
    "content": "이차함수 $y = \\dfrac{1}{2}(x - 5)^2 - 3$의 그래프는 $y = \\dfrac{1}{2}x^2$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 것과 같다. 이때 $a + b$의 값은? [3점]",
    "choices": [
      "$-8$",
      "$-2$",
      "$2$",
      "$5$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$y = \\dfrac{1}{2}(x - 5)^2 - 3$의 그래프는 $y = \\dfrac{1}{2}x^2$의 그래프를 $x$축의 방향으로 $5$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 것이므로\n$a = 5$, $b = -3$이다.\n따라서 $a + b = 5 + (-3) = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에서 $x$축·$y$축 평행이동량을 읽어 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$y=a(x-p)^2+q$에서 $p=5, q=-3$을 읽는다.",
    "decisiveStep": "$a=5$의 부호에 유의하여 $5+(-3)=2$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동량 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=1/2(x-5)^2-3"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "평행이동읽기"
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
    "templateKey": "TPL_M3_CALCULATE_SUM_OF_TRANSLATION_PARAMETERS"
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
    "conceptClusterKey": "평행이동된 포물선의 식 찾기",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "표준형"
    ],
    "content": "$y=-x^2$의 그래프를 평행이동하여 얻은 그래프 중 꼭짓점이 $(-3, 4)$인 그래프의 식으로 바르게 짝지은 것은? [4점]",
    "choices": [
      "$y = -(x - 3)^2$",
      "$y = -(x + 3)^2 + 4$",
      "$y = -x^2 - 4$",
      "$y = -(x + 3)^2$",
      "$y = -(x - 3)^2 - 4$"
    ],
    "answer": "②",
    "solution": "$y = -x^2$의 그래프를 평행이동하여 꼭짓점이 $(-3, 4)$가 되도록 하면 식은 $y = -(x + 3)^2 + 4$이다.\n따라서 바르게 짝지은 것은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_five_parabolas",
      "engineNote": "y=-x^2을 평행이동한 5개의 위로 볼록 포물선 중 꼭짓점이 (-3, 4)인 포물선 (4) 포함 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -6,
          6
        ],
        "yRange": [
          -6,
          6
        ]
      },
      "curves": [
        {
          "expr": "-(x+3)**2 + 4",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            -3,
            4
          ],
          "label": "(4) (-3, 4)"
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
    "difficultyReason": "평행이동된 그래프의 꼭짓점 좌표를 보고 알맞은 표준형 식을 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=-(x-p)^2+q$에 꼭짓점 $(-3, 4)$를 대입한다.",
    "decisiveStep": "$(x - (-3))^2 = (x + 3)^2$으로 부호를 정확히 쓰는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 그래프 식 짝짓기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-x^2평행이동"
          },
          {
            "term": "꼭짓점(-3,4)"
          }
        ],
        "goal": [
          {
            "term": "식"
          }
        ],
        "method": [
          {
            "term": "표준형대입"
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
    "templateKey": "TPL_M3_TRANSLATION_FORMULA"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "축과 x축 접점 조건으로 꼭짓점 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "축의 방정식",
      "꼭짓점"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$ ($a \\ne 0$)의 그래프의 축의 방정식이 $x = -2$이고, 꼭짓점이 $x$축 위에 있을 때, 이 그래프의 꼭짓점의 좌표는? [3점]",
    "choices": [
      "$(0, -2)$",
      "$(2, 0)$",
      "$(0, 2)$",
      "$(-2, 0)$",
      "$(-2, -2)$"
    ],
    "answer": "④",
    "solution": "축의 방정식이 $x = -2$이므로 꼭짓점의 $x$좌표는 $-2$이다.\n또한 꼭짓점이 $x$축 위에 있으므로 꼭짓점의 $y$좌표는 $0$이다.\n따라서 꼭짓점의 좌표는 $(-2, 0)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축의 방정식과 $x$축 위 점 조건을 결합해 꼭짓점 좌표를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "축에서 $x$좌표를, $x$축 위 조건에서 $y$좌표가 $0$임을 읽는다.",
    "decisiveStep": "꼭짓점 좌표 $(-2, 0)$을 정확히 짝짓는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "축과 x축 위 꼭짓점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "축x=-2"
          },
          {
            "term": "꼭짓점x축위"
          }
        ],
        "goal": [
          {
            "term": "꼭짓점좌표"
          }
        ],
        "method": [
          {
            "term": "좌표해석"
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
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
    "templateKey": "TPL_M3_VERTEX_FORM_READ_VERTEX"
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
    "conceptClusterKey": "특정 사분면을 지나지 않는 이차함수",
    "category": "이차함수와 그래프",
    "tags": [
      "사분면",
      "이차함수의 그래프"
    ],
    "content": "다음 이차함수 중에서 그 그래프가 **제$2$사분면**을 지나지 **않는** 것은? [4점]",
    "choices": [
      "$y = (x - 1)^2 + 2$",
      "$y = 2(x + 2)^2 - 3$",
      "$y = -(x + 1)^2 + 4$",
      "$y = -(x - 2)^2 - 1$",
      "$y = x^2 - 4x + 3$"
    ],
    "answer": "④",
    "solution": "- $y = -(x - 2)^2 - 1$: 위로 볼록하고 꼭짓점이 $(2, -1)$이며 $y$절편이 $-5 < 0$이므로 제$3$, $4$사분면만 지나고 제$2$사분면을 지나지 않는다.\n- 나머지 식은 모두 $x < 0$인 구간에서 $y > 0$인 점을 가지므로 제$2$사분면을 지난다.\n따라서 제$2$사분면을 지나지 않는 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프의 볼록성과 꼭짓점·$y$절편의 부호로 제2사분면 통과 여부를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 식의 꼭짓점과 $y$절편, 볼록성을 파악해 $x<0, y>0$ 영역을 지나는지 확인한다.",
    "decisiveStep": "위로 볼록하고 꼭짓점의 $y$좌표가 음수인 $y=-(x-2)^2-1$이 항상 $y<0$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": null,
      "why": "제2사분면 안 지나는 식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개이차함수"
          }
        ],
        "goal": [
          {
            "term": "제2사분면안지남"
          }
        ],
        "method": [
          {
            "term": "개형·부호판별"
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
    "conceptClusterKey": "표준형 그래프의 x축 대칭",
    "category": "이차함수와 그래프",
    "tags": [
      "x축 대칭",
      "표준형"
    ],
    "content": "다음 이차함수의 그래프 중 이차함수 $y = -\\dfrac{1}{2}(x + 4)^2 - 3$의 그래프와 $x$축에 대하여 대칭인 것은? [4점]",
    "choices": [
      "$y = \\dfrac{1}{2}(x - 4)^2 + 3$",
      "$y = \\dfrac{1}{2}(x + 4)^2 - 3$",
      "$y = \\dfrac{1}{2}(x + 4)^2 + 3$",
      "$y = -\\dfrac{1}{2}(x - 4)^2 - 3$",
      "$y = -\\dfrac{1}{2}(x + 4)^2 + 3$"
    ],
    "answer": "③",
    "solution": "$x$축에 대하여 대칭이동하면 $y$ 대신 $-y$를 대입하므로\n$-y = -\\dfrac{1}{2}(x + 4)^2 - 3 \\implies y = \\dfrac{1}{2}(x + 4)^2 + 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 식을 $x$축 대칭이동할 때 이차항 계수와 상수항의 부호가 모두 바뀜을 확인하는 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 식의 우변 전체에 마이너스 부호를 붙인다.",
    "decisiveStep": "상수항 $-3$도 $+3$으로 바뀜을 놓치지 않는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_SYMMETRY",
      "templateKey": null,
      "why": "표준형 x축 대칭"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-1/2(x+4)^2-3"
          }
        ],
        "goal": [
          {
            "term": "x축대칭식"
          }
        ],
        "method": [
          {
            "term": "y->-y대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_MOVE_GRAPH_REFLECTION",
    "templateKey": "TPL_MOVE_GRAPH_REFLECTION_X_REFLECT"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프를 보고 계수 식의 부호 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "계수의 부호",
      "함숫값"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$ ($a \\ne 0$)의 그래프가 위로 볼록하고 $x$축과 두 점 $(-1, 0)$, $(2, 0)$에서 만날 때, 옳지 **않은** 것은? [4점]",
    "choices": [
      "$a < 0$",
      "$c > 0$",
      "$a + b + c > 0$",
      "$a - b + c = 0$",
      "$4a + 2b + c < 0$"
    ],
    "answer": "⑤",
    "solution": "주어진 그래프에서\n- 위로 볼록하므로 $a < 0$ (참)\n- $y$축과 $x$축 위쪽에서 만나므로 $c > 0$ (참)\n- $x = 1$일 때의 함숫값 $y = a + b + c$는 $x$축 위쪽에 있으므로 $a + b + c > 0$ (참)\n- $x = -1$일 때 $y = 0$이므로 $a - b + c = 0$ (참)\n- $x = 2$일 때 $y = 0$이므로 $4a + 2b + c = 0$이다. 따라서 $4a + 2b + c < 0$은 옳지 않다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "x절편 (-1, 0), (2, 0), y절편 (0, 2)인 위로 볼록 포물선 y=-(x+1)(x-2) 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -3,
          4
        ],
        "yRange": [
          -3,
          4
        ]
      },
      "curves": [
        {
          "expr": "-(x+1)*(x-2)",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            -1,
            0
          ],
          "label": "-1"
        },
        {
          "coord": [
            2,
            0
          ],
          "label": "2"
        }
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 $x$절편과 특정 $x$값에서의 함숫값 부호를 연결하여 $a, b, c$ 관계식을 판별하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x=1, -1, 2$를 대입한 식이 각각 $a+b+c$, $a-b+c$, $4a+2b+c$임을 이용한다.",
    "decisiveStep": "$(2, 0)$을 지나므로 $4a+2b+c=0$임을 확인해 부등호 오류를 가려내는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "계수 조합 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x절편-1,2그래프"
          }
        ],
        "goal": [
          {
            "term": "옳지않은식"
          }
        ],
        "method": [
          {
            "term": "x=1,-1,2대입"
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
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
    "templateKey": "TPL_M3_IDENTIFY_FALSE_PROPERTY_FROM_PARABOLA_GRAPH"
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
    "conceptClusterKey": "모든 사분면을 지날 계수 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "사분면",
      "계수의 범위"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$ ($a \\ne 0$)의 그래프가 **모든 사분면**을 지나고, 꼭짓점의 좌표가 $(2, -5)$일 때, 상수 $a$의 값의 범위로 알맞은 것은? [4점]",
    "choices": [
      "$a > \\dfrac{5}{4}$",
      "$0 < a < \\dfrac{5}{4}$",
      "$a < -\\dfrac{5}{4}$",
      "$-\\dfrac{5}{4} < a < 0$",
      "$0 < a < \\dfrac{4}{5}$"
    ],
    "answer": "②",
    "solution": "꼭짓점의 좌표가 $(2, -5)$이므로 $y = a(x - 2)^2 - 5$이다.\n꼭짓점이 제$4$사분면에 있으므로 그래프가 제$1$, $2$사분면을 지나려면 아래로 볼록해야 한다. 즉, $a > 0$이다.\n또한 $a > 0$일 때 제$3$사분면을 지나려면 $y$절편이 음수여야 하므로 $x = 0$일 때\n$y = 4a - 5 < 0 \\implies a < \\dfrac{5}{4}$\n따라서 구하는 상수 $a$의 값의 범위는 $0 < a < \\dfrac{5}{4}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면에 꼭짓점을 둔 포물선이 모든 사분면을 지나기 위한 볼록성 조건과 $y$절편 부호 조건을 연립하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$y=a(x-2)^2-5$에서 $a>0$ 조건과 $y$절편 $4a-5<0$ 조건을 함께 구한다.",
    "decisiveStep": "제3사분면을 지나기 위해 $y$절편이 음수여야 함을 파악하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": null,
      "why": "모든 사분면 통과 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(2,-5)"
          },
          {
            "term": "모든사분면통과"
          }
        ],
        "goal": [
          {
            "term": "a범위"
          }
        ],
        "method": [
          {
            "term": "볼록성·y절편부호"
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
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION_ALL_QUADRANTS"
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
    "conceptClusterKey": "중근 조건과 두 경우의 중근",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "중근",
      "완전제곱식"
    ],
    "content": "[서술형 1] 이차방정식 $16x^2 + px + 9 = 0$이 중근을 가질 때, 가능한 상수 $p$의 값과 그때의 이차방정식의 중근을 모두 구하는 풀이 과정과 답을 쓰시오. [4점]",
    "choices": [],
    "answer": "$p = 24$일 때 중근 $x = -\\dfrac{3}{4}$, $p = -24$일 때 중근 $x = \\dfrac{3}{4}$",
    "solution": "$16x^2 + px + 9 = (4x)^2 + px + (\\pm 3)^2 = 0$이 중근을 가지려면 좌변이 완전제곱식이어야 하므로\n$p = \\pm 2 \\times 4 \\times 3 = \\pm 24$이다.\n- $p = 24$일 때: $(4x + 3)^2 = 0$이므로 중근은 $x = -\\dfrac{3}{4}$이다.\n- $p = -24$일 때: $(4x - 3)^2 = 0$이므로 중근은 $x = \\dfrac{3}{4}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근을 갖는 두 가지 $p$의 부호를 모두 고려해 각각의 중근을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$(4x \\pm 3)^2 = 0$ 꼴에서 $p = \\pm 24$를 구하고 각각 중근을 구한다.",
    "decisiveStep": "양수 $p$와 음수 $p$의 두 경우를 모두 빠짐없이 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 두 경우 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "16x^2+px+9=0중근"
          }
        ],
        "goal": [
          {
            "term": "p와중근모두"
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
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DOUBLE_ROOT_COEFFICIENT"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x절편과 꼭짓점 삼각형의 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "서술형",
      "x절편",
      "꼭짓점",
      "삼각형의 넓이"
    ],
    "content": "[서술형 2] 이차함수 $y = 3(x + 1)(x - 3)$의 그래프에서 점 $\\text{A}$는 포물선의 꼭짓점이고, 두 점 $\\text{B},\\text{C}$는 포물선의 $x$축 교점을 왼쪽부터 순서대로 나타낸다. 이때 $\\triangle\\text{ABC}$의 넓이를 구하려고 한다. 물음에 답하시오. [8점]\n\n(1) 두 점 $\\text{B}, \\text{C}$의 좌표를 각각 구하고, $\\overline{\\text{BC}}$의 길이를 구하시오. (3점)\n(2) 꼭짓점 $\\text{A}$의 좌표를 구하는 풀이 과정과 답을 쓰시오. (4점)\n(3) $\\triangle\\text{ABC}$의 넓이를 구하시오. (1점)",
    "choices": [],
    "answer": "(1) $\\text{B}(-1, 0), \\text{C}(3, 0)$, $\\overline{\\text{BC}} = 4$ / (2) $\\text{A}(1, -12)$ / (3) $24$",
    "solution": "(1) $y = 0$을 대입하면 $3(x + 1)(x - 3) = 0$이므로 $x = -1$ 또는 $x = 3$이다.\n따라서 $\\text{B}(-1, 0)$, $\\text{C}(3, 0)$이고, $\\overline{\\text{BC}} = 3 - (-1) = 4$이다.\n(2) $y = 3(x + 1)(x - 3) = 3(x^2 - 2x - 3) = 3(x - 1)^2 - 12$이므로 꼭짓점의 좌표는 $\\text{A}(1, -12)$이다.\n(3) $\\triangle\\text{ABC}$의 넓이는 $\\dfrac{1}{2} \\times \\overline{\\text{BC}} \\times |-12| = \\dfrac{1}{2} \\times 4 \\times 12 = 24$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola_triangle",
      "engineNote": "y=3(x+1)(x-3)의 꼭짓점 A(1,-12), x절편 B(-1,0), C(3,0) 및 삼각형 ABC(채움 없음) 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -3,
          5
        ],
        "yRange": [
          -14,
          4
        ]
      },
      "curves": [
        {
          "expr": "3*(x+1)*(x-3)",
          "style": "solid"
        }
      ],
      "polygon": {
        "points": [
          [
            1,
            -12
          ],
          [
            -1,
            0
          ],
          [
            3,
            0
          ]
        ],
        "fill": "none"
      },
      "points": [
        {
          "coord": [
            1,
            -12
          ],
          "label": "A"
        },
        {
          "coord": [
            -1,
            0
          ],
          "label": "B"
        },
        {
          "coord": [
            3,
            0
          ],
          "label": "C"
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
    "difficultyReason": "$x$절편형 이차함수에서 $x$축 교점과 꼭짓점을 구해 삼각형의 넓이를 단계별로 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y=0$으로 $\\text{B}, \\text{C}$를 구하고 표준형으로 변형해 꼭짓점 $\\text{A}$를 찾아 넓이를 계산한다.",
    "decisiveStep": "밑변 $\\overline{\\text{BC}}=4$와 높이 $|-12|=12$로 넓이 $24$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_AREA",
      "templateKey": null,
      "why": "x절편·꼭짓점 삼각형 넓이 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=3(x+1)(x-3)"
          }
        ],
        "goal": [
          {
            "term": "B,C,BC,A,넓이"
          }
        ],
        "method": [
          {
            "term": "절편·표준형·넓이"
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
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사2/q23-solution.plan.json",
    "solutionImage": "assets/images/21_금당중_1학기_기말_중3_유사2/q23-solution.svg"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 8,
    "score": 8,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프 작도와 지나지 않는 사분면 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "서술형",
      "표준형",
      "그래프 그리기",
      "사분면"
    ],
    "content": "[서술형 3] 이차함수 $y = 2x^2 - 8x + 5$의 그래프가 지나지 않는 사분면을 알아보고자 한다. 다음 물음에 답하시오. [8점]\n\n(1) $y = 2x^2 - 8x + 5$를 $y = a(x - p)^2 + q$의 꼴로 나타내시오. (3점)\n(2) 꼭짓점의 좌표와 $y$절편을 이용하여 이차함수 $y = 2x^2 - 8x + 5$의 그래프를 좌표평면 위에 그리시오. (4점)\n(3) $y = 2x^2 - 8x + 5$의 그래프가 지나지 않는 사분면을 구하시오. (1점)",
    "choices": [],
    "answer": "(1) $y = 2(x - 2)^2 - 3$, (2) 꼭짓점 $(2, -3)$, $y$절편 $(0, 5)$를 지나는 아래로 볼록한 포물선, (3) 제$3$사분면",
    "solution": "(1) $y = 2x^2 - 8x + 5 = 2(x^2 - 4x + 4 - 4) + 5 = 2(x - 2)^2 - 8 + 5 = 2(x - 2)^2 - 3$\n(2) 꼭짓점 $(2, -3)$과 $y$절편 $(0, 5)$, 대칭점 $(4, 5)$를 좌표평면 위에 찍고 아래로 볼록한 포물선을 매끄럽게 그린다.\n(3) 아래로 볼록하고 $y$절편이 양수이며 꼭짓점이 제$4$사분면에 있으므로 그래프는 제$1, 2, 4$사분면을 지나고 제$3$사분면은 지나지 않는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "꼭짓점 (2,-3), y절편 (0,5), 대칭점 (4,5)를 지나는 아래로 볼록 포물선 y=2(x-2)^2-3 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -2,
          6
        ],
        "yRange": [
          -4,
          7
        ]
      },
      "curves": [
        {
          "expr": "2*(x-2)**2 - 3",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            2,
            -3
          ],
          "label": "(2, -3)"
        },
        {
          "coord": [
            0,
            5
          ],
          "label": "(0, 5)"
        }
      ],
      "fill": "none"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형으로 고쳐 그래프를 그린 뒤 지나지 않는 사분면을 판별하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "완전제곱식으로 고쳐 꼭짓점과 $y$절편을 구한 뒤 개형을 그려 사분면을 판별한다.",
    "decisiveStep": "꼭짓점이 제4사분면이고 $y$절편이 $5>0$이므로 제3사분면을 지나지 않음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GENERAL_FORM",
      "templateKey": null,
      "why": "표준형·작도·사분면 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_GD_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=2x^2-8x+5"
          }
        ],
        "goal": [
          {
            "term": "표준형·그래프·사분면"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·작도"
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
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION_AVOID_EXISTING",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사2/q24-solution.plan.json",
    "solutionImage": "assets/images/21_금당중_1학기_기말_중3_유사2/q24-solution.svg"
  }
];
