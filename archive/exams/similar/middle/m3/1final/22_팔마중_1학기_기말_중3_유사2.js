/* 2022학년도 팔마중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "22_팔마중_1학기_기말_중3_유사2";
window.examDisplayTitle = "22_팔마중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "22_팔마중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/22_팔마중_1학기_기말_중3_기출c.js",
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "판별"
    ],
    "content": "다음 중 $x$에 대한 <b>이차방정식</b>인 것은? [3점]",
    "choices": [
      "$x^2 - 4x = (x - 2)^2$",
      "$\\dfrac{2}{x} + x^2 = 3$",
      "$x^3 + 2x^2 = x^3 - 3x + 1$",
      "$3(x^2 + 1) = 3x^2 + 5x$",
      "$y = 2x^2 - 3x + 1$"
    ],
    "answer": "③",
    "solution": "각 식을 정리하면 다음과 같다.\n- $x^2 - 4x = (x - 2)^2 \\implies x^2 - 4x = x^2 - 4x + 4 \\implies -4 = 0$ (거짓 등식)\n- $\\dfrac{2}{x} + x^2 = 3$: 분모에 $x$가 있으므로 이차방정식이 아니다.\n- $x^3 + 2x^2 = x^3 - 3x + 1 \\implies 2x^2 + 3x - 1 = 0$ (이차방정식)\n- $3(x^2 + 1) = 3x^2 + 5x \\implies -5x + 3 = 0$ (일차방정식)\n- $y = 2x^2 - 3x + 1$: $y$를 포함한 이차함수이다.\n따라서 이차방정식인 것은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차항 소거, 일차식, 분수식, 이차함수를 구별해 이차방정식을 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 전개·이항하여 $x^2$항이 남는 방정식을 찾는다.",
    "decisiveStep": "$x^3+2x^2=x^3-3x+1$에서 $x^3$이 소거되고 이차방정식이 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식"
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
    "conceptClusterKey": "공통근과 식의 값",
    "category": "이차방정식",
    "tags": [
      "공통근",
      "식의 값"
    ],
    "content": "두 이차방정식 $x^2 + 2x - 15 = 0$, $3x^2 - 27 = 0$의 공통근을 $x = A$라 할 때, $A^2 - \\dfrac{9}{A}$의 값은? [4점]",
    "choices": [
      "$-12$",
      "$-6$",
      "$3$",
      "$6$",
      "$12$"
    ],
    "answer": "④",
    "solution": "- $x^2 + 2x - 15 = (x + 5)(x - 3) = 0 \\implies x = -5$ 또는 $x = 3$\n- $3x^2 - 27 = 3(x + 3)(x - 3) = 0 \\implies x = -3$ 또는 $x = 3$\n따라서 두 방정식의 공통근은 $A = 3$이므로\n$A^2 - \\dfrac{9}{A} = 3^2 - \\dfrac{9}{3} = 9 - 3 = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 공통근을 구해 분수식에 대입하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 방정식을 인수분해하여 공통근 $A=3$을 찾고 식에 대입한다.",
    "decisiveStep": "$9 - 3 = 6$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_COMMON_ROOT",
      "templateKey": null,
      "why": "공통근 식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+2x-15=0"
          },
          {
            "term": "3x^2-27=0"
          }
        ],
        "goal": [
          {
            "term": "A^2-9/A"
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
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
    "templateKey": "TPL_M3_ZERO_PRODUCT_COMMON_ROOT"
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
    "conceptClusterKey": "제곱근 풀이와 계수 비교",
    "category": "이차방정식",
    "tags": [
      "제곱근 풀이",
      "계수 비교"
    ],
    "content": "이차방정식 $2(x + p)^2 = q$의 해가 $x = 3 \\pm \\sqrt{7}$일 때, 두 유리수 $p, q$에 대하여 $q - p$의 값은? [4점]",
    "choices": [
      "$10$",
      "$11$",
      "$13$",
      "$17$",
      "$20$"
    ],
    "answer": "④",
    "solution": "$2(x + p)^2 = q$에서 $(x + p)^2 = \\dfrac{q}{2}$이므로\n$x = -p \\pm \\sqrt{\\dfrac{q}{2}}$이다.\n이 해가 $x = 3 \\pm \\sqrt{7}$과 같으므로\n$-p = 3 \\implies p = -3$, $\\dfrac{q}{2} = 7 \\implies q = 14$\n따라서 $q - p = 14 - (-3) = 17$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 형태의 방정식을 제곱근으로 풀어 주어진 무리수 해와 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x = -p \\pm \\sqrt{\\frac{q}{2}}$와 $3 \\pm \\sqrt{7}$을 비교해 $p, q$를 구한다.",
    "decisiveStep": "$p=-3$의 부호에 주의해 $q-p = 14 - (-3) = 17$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT",
      "templateKey": null,
      "why": "제곱근 해 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2(x+p)^2=q"
          },
          {
            "term": "해3±√7"
          }
        ],
        "goal": [
          {
            "term": "q-p"
          }
        ],
        "method": [
          {
            "term": "제곱근풀이·비교"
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
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_ROOT_PARAMETER"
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
    "conceptClusterKey": "한 근 대입 후 다른 근 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "미정계수"
    ],
    "content": "이차방정식 $2x^2 + 3x + a = 0$의 한 근이 $-3$일 때, 상수 $a$의 값과 다른 한 근의 곱은? [4점]",
    "choices": [
      "$-18$",
      "$-\\dfrac{27}{2}$",
      "$-9$",
      "$-\\dfrac{15}{2}$",
      "$\\dfrac{27}{2}$"
    ],
    "answer": "②",
    "solution": "$x = -3$을 대입하면 $2(-3)^2 + 3(-3) + a = 0 \\implies 18 - 9 + a = 0 \\implies a = -9$이다.\n$2x^2 + 3x - 9 = (2x - 3)(x + 3) = 0$이므로 다른 한 근은 $x = \\dfrac{3}{2}$이다.\n따라서 $a$와 다른 한 근의 곱은 $(-9) \\times \\dfrac{3}{2} = -\\dfrac{27}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근을 대입해 상수항을 구하고 인수분해로 다른 근을 찾아 곱하는 문항이다.",
    "level": "중",
    "primaryMethod": "$-3$을 대입해 $a=-9$를 구한 뒤 방정식을 인수분해한다.",
    "decisiveStep": "두 값 $-9$와 $\\frac{3}{2}$을 곱해 $-\\frac{27}{2}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "한 근 대입 후 다른 근 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+3x+a=0"
          },
          {
            "term": "한근-3"
          }
        ],
        "goal": [
          {
            "term": "a×다른근"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "인수분해 풀이와 두 근의 차",
    "category": "이차방정식",
    "tags": [
      "인수분해",
      "두 근의 차"
    ],
    "content": "이차방정식 $x^2 - 3x - 10 = 0$의 큰 근에서 작은 근을 뺀 값은? [3점]",
    "choices": [
      "$10$",
      "$7$",
      "$5$",
      "$3$",
      "$-7$"
    ],
    "answer": "②",
    "solution": "$x^2 - 3x - 10 = (x - 5)(x + 2) = 0$이므로 $x = 5$ 또는 $x = -2$이다.\n따라서 두 근의 차는 $5 - (-2) = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식을 인수분해하여 두 근의 차를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$(x-5)(x+2)=0$으로 인수분해해 두 근을 구하고 큰 근에서 작은 근을 뺀다.",
    "decisiveStep": "$5 - (-2) = 7$을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "인수분해 두 근의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-3x-10=0"
          }
        ],
        "goal": [
          {
            "term": "두근의차"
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
    "conceptClusterKey": "두 근이 주어진 이차방정식 계수 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식 작성",
      "계수 비교"
    ],
    "content": "이차방정식 $4x^2 + ax + b = 0$의 해가 $x = -\\dfrac{1}{2}$ 또는 $x = \\dfrac{3}{2}$일 때, 상수 $a, b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-1$",
      "$1$",
      "$7$"
    ],
    "answer": "①",
    "solution": "두 근이 $-\\dfrac{1}{2}, \\dfrac{3}{2}$이고 $x^2$의 계수가 $4$인 이차방정식은\n$4\\left(x + \\dfrac{1}{2}\\right)\\left(x - \\dfrac{3}{2}\\right) = (2x + 1)(2x - 3) = 4x^2 - 4x - 3 = 0$\n따라서 $a = -4$, $b = -3$이므로 $a + b = -4 + (-3) = -7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 분수 근과 최고차항 계수로 방정식을 세워 계수 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$4(x+\\frac{1}{2})(x-\\frac{3}{2})=0$을 전개해 $a, b$를 구한다.",
    "decisiveStep": "$(2x+1)(2x-3) = 4x^2-4x-3$으로 전개하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_CONSTRUCT_FROM_ROOTS",
      "templateKey": null,
      "why": "두 분수 근 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2+ax+b=0"
          },
          {
            "term": "두근-1/2,3/2"
          }
        ],
        "goal": [
          {
            "term": "a+b"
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
    "conceptClusterKey": "중근 조건과 중근의 곱",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $(x + 5)(x - 1) = a$가 중근을 가질 때, 상수 $a$의 값과 그때의 중근의 곱은? [4점]",
    "choices": [
      "$18$",
      "$11$",
      "$9$",
      "$-11$",
      "$-18$"
    ],
    "answer": "①",
    "solution": "좌변을 전개하여 $a$를 이항하면\n$x^2 + 4x - 5 - a = 0$\n이 방정식이 중근을 가지려면 $-5 - a = \\left(\\dfrac{4}{2}\\right)^2 = 4$이어야 하므로 $a = -9$이다.\n이때 방정식은 $x^2 + 4x + 4 = (x + 2)^2 = 0$이므로 중근은 $x = -2$이다.\n따라서 $a$와 중근의 곱은 $(-9) \\times (-2) = 18$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 후 중근 조건을 만족하는 상수 $a$와 그때의 중근을 구해 곱하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2+4x-5-a=0$에서 상수항이 $4$가 되도록 $a$를 구한다.",
    "decisiveStep": "$(-9) \\times (-2) = 18$의 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 상수와 중근의 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(x+5)(x-1)=a중근"
          }
        ],
        "goal": [
          {
            "term": "a×중근"
          }
        ],
        "method": [
          {
            "term": "전개·완전제곱식"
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
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "근의 공식과 미정계수",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "계수 비교"
    ],
    "content": "이차방정식 $3x^2 - 6x - A = 0$의 해가 $x = \\dfrac{B \\pm \\sqrt{15}}{3}$일 때, 상수 $A, B$에 대하여 $A - B$의 값은? [4점]",
    "choices": [
      "$5$",
      "$2$",
      "$1$",
      "$-1$",
      "$-5$"
    ],
    "answer": "④",
    "solution": "이차방정식 $3x^2 - 6x - A = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-(-3) \\pm \\sqrt{(-3)^2 - 3 \\times (-A)}}{3} = \\dfrac{3 \\pm \\sqrt{9 + 3A}}{3}$\n이 해가 $\\dfrac{B \\pm \\sqrt{15}}{3}$과 같으므로 $B = 3$이고,\n$9 + 3A = 15 \\implies 3A = 6 \\implies A = 2$\n따라서 $A - B = 2 - 3 = -1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식 결과와 주어진 무리수 해를 비교해 미지수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "짝수 근의 공식을 적용해 유리수 부분과 근호 안을 비교한다.",
    "decisiveStep": "$9 + 3A = 15$에서 $A=2$를 구하고 $A-B=-1$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "근의 공식 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-6x-A=0"
          },
          {
            "term": "해(B±√15)/3"
          }
        ],
        "goal": [
          {
            "term": "A-B"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "conceptClusterKey": "M3-03-QUADRATIC_EQUATION",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "유리수 근"
    ],
    "content": "이차방정식 $3x^2 - 7x + a - 1 = 0$의 두 근이 모두 <b>유리수</b>가 되도록 하는 모든 자연수 $a$의 값의 합은? [5점]",
    "choices": [
      "$6$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "이차방정식 $3x^2 - 7x + a - 1 = 0$에 근의 공식을 적용하면\n$x = \\dfrac{7 \\pm \\sqrt{(-7)^2 - 4 \\times 3 \\times (a - 1)}}{6} = \\dfrac{7 \\pm \\sqrt{61 - 12a}}{6}$\n두 근이 모두 유리수가 되려면 근호 안의 식 $61 - 12a$가 $0$ 이상의 제곱수여야 한다.\n$a$가 자연수이므로 $61 - 12a < 61$이고, 가능한 제곱수 $0, 1, 4, 9, 16, 25, 36, 49$ 중 $a$가 자연수가 되는 경우를 찾으면\n- $61 - 12a = 1 \\implies 12a = 60 \\implies a = 5$\n- $61 - 12a = 25 \\implies 12a = 36 \\implies a = 3$\n- $61 - 12a = 49 \\implies 12a = 12 \\implies a = 1$\n따라서 가능한 자연수 $a$는 $1, 3, 5$이므로 그 합은 $1 + 3 + 5 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식의 근호 안 식이 $0$ 이상의 제곱수가 되도록 하는 자연수 $a$를 모두 찾는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "근의 공식에서 $61-12a$가 제곱수가 되는 자연수 $a$를 빠짐없이 구한다.",
    "decisiveStep": "가능한 제곱수 중 $61-k^2$이 $12$의 배수가 되는 $1, 25, 49$를 골라 합 $9$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "유리수 근 자연수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-7x+a-1=0유리수근"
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
            "term": "a자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DISCRIMINANT",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DISCRIMINANT_RATIONAL_ROOT"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형"
    ],
    "content": "가로, 세로의 길이가 각각 $12\\text{ m}$, $8\\text{ m}$인 직사각형 모양의 화단이 있다. 이 화단의 둘레 밖으로 폭이 일정한 길을 만들어서 화단과 길을 합한 전체 직사각형의 넓이가 $165\\text{ m}^2$가 되게 하려고 할 때, 길의 폭은? [4점]",
    "choices": [
      "$1\\text{ m}$",
      "$\\dfrac{3}{2}\\text{ m}$",
      "$2\\text{ m}$",
      "$\\dfrac{5}{2}\\text{ m}$",
      "$3\\text{ m}$"
    ],
    "answer": "②",
    "solution": "길의 폭을 $x\\text{ m}$ ($x > 0$)라 하면 전체 직사각형의 가로의 길이는 $(12 + 2x)\\text{ m}$, 세로의 길이는 $(8 + 2x)\\text{ m}$이다.\n$(12 + 2x)(8 + 2x) = 165$\n$4x^2 + 40x + 96 = 165 \\implies 4x^2 + 40x - 69 = 0$\n$(2x - 3)(2x + 23) = 0$\n$x > 0$이므로 길의 폭은 $\\dfrac{3}{2}\\text{ m}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "화단 둘레 밖으로 길을 낸 전체 넓이를 이차방정식으로 세워 길의 폭을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "양쪽에 $x$씩 늘어나므로 $(12+2x)(8+2x)=165$를 세워 푼다.",
    "decisiveStep": "$(2x-3)(2x+23)=0$에서 양수 해 $\\frac{3}{2}$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "화단 둘레 길 폭"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "12×8화단"
          },
          {
            "term": "전체넓이165"
          }
        ],
        "goal": [
          {
            "term": "길의폭"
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
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY"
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
    "conceptClusterKey": "그래프의 볼록성과 폭 비교",
    "category": "이차함수",
    "tags": [
      "이차함수의 그래프",
      "그래프의 폭"
    ],
    "content": "다음 이차함수 중 그래프가 <b>아래로 볼록</b>하면서 폭이 <b>가장 좁은</b> 것은? [3점]",
    "choices": [
      "$y = \\dfrac{7}{2}x^2$",
      "$y = 2x^2$",
      "$y = \\dfrac{1}{3}x^2$",
      "$y = -5x^2$",
      "$y = -4x^2$"
    ],
    "answer": "①",
    "solution": "아래로 볼록하려면 $x^2$의 계수 $a > 0$이어야 하고, 폭이 가장 좁으려면 $|a|$의 값이 가장 커야 한다.\n주어진 식 중 $a > 0$인 것은 $y = \\dfrac{7}{2}x^2$, $y = 2x^2$, $y = \\dfrac{1}{3}x^2$이고,\n이 중 $x^2$의 계수가 가장 큰 것은 $\\dfrac{7}{2}$이므로 구하는 식은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록($a>0$)이면서 폭이 가장 좁은($|a|$ 최대) 그래프의 식을 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "$a>0$인 식 중에서 계수의 절댓값이 가장 큰 것을 고른다.",
    "decisiveStep": "음수 계수 $-5, -4$를 먼저 제외하고 양수 중에서 $\\frac{7}{2}$을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_WIDTH",
      "templateKey": null,
      "why": "아래로 볼록 가장 좁은 폭"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개이차함수"
          }
        ],
        "goal": [
          {
            "term": "아래볼록·가장좁음"
          }
        ],
        "method": [
          {
            "term": "부호·절댓값"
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
    "conceptClusterKey": "y=ax² 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수의 그래프",
      "증가와 감소"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프에 대한 설명으로 <b>옳은</b> 것은? [3점]",
    "choices": [
      "$x > 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.",
      "점 $(-2, 2)$를 지난다.",
      "아래로 볼록한 포물선이다.",
      "제$1$, $2$사분면을 지난다.",
      "$y = 2x^2$의 그래프와 $x$축에 대하여 대칭이다."
    ],
    "answer": "①",
    "solution": "- $a = -\\dfrac{1}{2} < 0$이므로 위로 볼록한 포물선이고 제$3$, $4$사분면을 지난다.\n- $x = -2$일 때 $y = -\\dfrac{1}{2}(-2)^2 = -2$이므로 점 $(-2, -2)$를 지난다.\n- $y = \\dfrac{1}{2}x^2$의 그래프와 $x$축에 대하여 대칭이다.\n- 축이 $x = 0$이고 위로 볼록하므로 $x > 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다. (참)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=-\\frac{1}{2}x^2$의 볼록성, 사분면, 지나는 점, 대칭성, 증감을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "위로 볼록한 개형을 떠올리며 각 선지의 참·거짓을 확인한다.",
    "decisiveStep": "$x>0$ 구간에서 위로 볼록한 그래프가 감소함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": null,
      "why": "기본형 그래프 옳은 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-1/2x^2"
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
    "templateKey": "TPL_M3_EVALUATE_PARABOLA_PROPERTIES_STATEMENTS"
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
    "content": "이차함수 $y = -\\dfrac{2}{3}x^2$의 그래프와 $x$축에 대하여 대칭인 그래프가 점 $(-3, k)$를 지날 때, $k$의 값은? [4점]",
    "choices": [
      "$-6$",
      "$-3$",
      "$3$",
      "$6$",
      "$12$"
    ],
    "answer": "④",
    "solution": "이차함수 $y = -\\dfrac{2}{3}x^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = \\dfrac{2}{3}x^2$이다.\n이 그래프가 점 $(-3, k)$를 지나므로 $k = \\dfrac{2}{3}(-3)^2 = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭 이동한 이차함수의 식에 주어진 점을 대입해 $y$좌표를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "부호를 바꾼 식 $y=\\frac{2}{3}x^2$에 $(-3, k)$를 대입한다.",
    "decisiveStep": "$(-3)^2=9$를 곱해 $k=6$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_SYMMETRY",
      "templateKey": null,
      "why": "x축 대칭 점 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2/3x^2x축대칭"
          },
          {
            "term": "점(-3,k)"
          }
        ],
        "goal": [
          {
            "term": "k"
          }
        ],
        "method": [
          {
            "term": "대칭식·대입"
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
    "conceptClusterKey": "꼭짓점이 y축 위에 있는 이차함수",
    "category": "이차함수",
    "tags": [
      "꼭짓점",
      "y축 위",
      "보기형"
    ],
    "content": "다음 〈보기〉의 이차함수 중 그래프의 꼭짓점이 <b>$y$축 위</b>에 있는 것만을 있는 대로 고른 것은? [4점]\n\n〈보기〉\nㄱ. $y = 2x^2 - 3$\nㄴ. $y = -(x + 2)^2$\nㄷ. $y = \\dfrac{1}{2}x^2 + 5$\nㄹ. $y = 3(x - 1)^2 + 2$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "꼭짓점이 $y$축 위에 있으려면 꼭짓점의 $x$좌표가 $0$이어야 하므로 $y = ax^2 + q$ 꼴이어야 한다.\n- ㄱ. 꼭짓점 $(0, -3)$ ($y$축 위)\n- ㄴ. 꼭짓점 $(-2, 0)$ ($x$축 위)\n- ㄷ. 꼭짓점 $(0, 5)$ ($y$축 위)\n- ㄹ. 꼭짓점 $(1, 2)$ (제$1$사분면)\n따라서 꼭짓점이 $y$축 위에 있는 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 표준형 식의 꼭짓점 좌표를 읽어 $y$축 위에 놓인 것을 모두 고르는 보기형 문항이다.",
    "level": "중",
    "primaryMethod": "각 이차함수의 꼭짓점 좌표를 구해 $x$좌표가 $0$인 것을 찾는다.",
    "decisiveStep": "$x$축 위에 있는 ㄴ과 구별하여 ㄱ, ㄷ을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "꼭짓점 y축 위 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "네개이차함수"
          }
        ],
        "goal": [
          {
            "term": "꼭짓점y축위"
          }
        ],
        "method": [
          {
            "term": "꼭짓점좌표판별"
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
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_AXIS"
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
    "conceptClusterKey": "평행이동으로 포개어지는 그래프",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "이차항 계수"
    ],
    "content": "다음 이차함수의 그래프 중 이차함수 $y = \\dfrac{2}{3}x^2$의 그래프를 평행이동하여 완전히 포갤 수 있는 것은? [3점]",
    "choices": [
      "$y = -\\dfrac{2}{3}x^2 + 1$",
      "$y = \\dfrac{3}{2}(x - 1)^2$",
      "$y = \\dfrac{2}{3}(x + 4)^2 - 1$",
      "$y = \\dfrac{2}{3}(x^2 + 1) - \\dfrac{1}{3}x^2$",
      "$y = -\\dfrac{2}{3}(x - 2)^2$"
    ],
    "answer": "③",
    "solution": "평행이동하여 완전히 포개어지려면 $x^2$의 계수가 $\\dfrac{2}{3}$로 같아야 한다.\n$y = \\dfrac{2}{3}(x + 4)^2 - 1$은 $y = \\dfrac{2}{3}x^2$의 그래프를 $x$축의 방향으로 $-4$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 것이므로 완전히 포개어진다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 시 $x^2$의 계수가 보존됨을 이용해 포개어지는 그래프를 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "전개했을 때 $x^2$의 계수가 $\\frac{2}{3}$인 식을 찾는다.",
    "decisiveStep": "부호가 반대이거나 동류항 정리 시 계수가 달라지는 선지를 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 포개짐"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2/3x^2"
          }
        ],
        "goal": [
          {
            "term": "포개어지는식"
          }
        ],
        "method": [
          {
            "term": "계수비교"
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
    "templateKey": "TPL_M3_TRANSLATION_SAME_SHAPE"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "수평선과 두 포물선의 교점 거리",
    "category": "이차함수",
    "tags": [
      "이차함수의 그래프",
      "교점 사이의 거리"
    ],
    "content": "두 이차함수 $y = (x + 3)^2$, $y = (x - 5)^2$의 그래프와 직선 $y = 4$가 만나는 네 점을 왼쪽부터 차례로 $\\text{P}, \\text{Q}, \\text{R}, \\text{S}$라 할 때, 선분 $\\text{PS}$의 길이는? [4점]",
    "choices": [
      "$14$",
      "$12$",
      "$10$",
      "$8$",
      "$6$"
    ],
    "answer": "②",
    "solution": "- $(x + 3)^2 = 4$에서 $x + 3 = \\pm 2 \\implies x = -5$ 또는 $x = -1$\n- $(x - 5)^2 = 4$에서 $x - 5 = \\pm 2 \\implies x = 3$ 또는 $x = 7$\n따라서 왼쪽부터 $\\text{P}(-5, 4), \\text{Q}(-1, 4), \\text{R}(3, 4), \\text{S}(7, 4)$이므로\n선분 $\\text{PS}$의 길이는 $7 - (-5) = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=4$와 두 포물선이 만나는 네 교점의 $x$좌표를 구해 가장 바깥쪽 두 점 사이의 거리를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "각 식에 $y=4$를 대입해 네 교점의 $x$좌표를 구하고 최댓값에서 최솟값을 뺀다.",
    "decisiveStep": "가장 왼쪽 점 $\\text{P}(-5, 4)$와 가장 오른쪽 점 $\\text{S}(7, 4)$의 거리를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_DISTANCE",
      "templateKey": null,
      "why": "수평선 교점 거리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두포물선"
          },
          {
            "term": "직선y=4"
          }
        ],
        "goal": [
          {
            "term": "선분PS길이"
          }
        ],
        "method": [
          {
            "term": "교점좌표·거리"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사2/q16-solution.plan.json",
    "solutionImage": "assets/images/22_팔마중_1학기_기말_중3_유사2/q16-solution.svg",
    "solutionImageSize": "full"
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
    "category": "이차함수",
    "tags": [
      "평행이동",
      "표준형"
    ],
    "content": "이차함수 $y = ax^2$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 이차함수 $y = 3x^2 - 12x + 7$의 그래프와 일치하였다. 이때 상수 $a, m, n$에 대하여 $a - m + n$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$y = 3x^2 - 12x + 7 = 3(x^2 - 4x + 4 - 4) + 7 = 3(x - 2)^2 - 5$\n이 그래프는 $y = 3x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이므로\n$a = 3$, $m = 2$, $n = -5$이다.\n따라서 $a - m + n = 3 - 2 + (-5) = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형으로 변형하여 기본형 계수와 $x$축·$y$축 평행이동량을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "완전제곱식으로 고쳐 $a, m, n$을 찾고 $a-m+n$을 계산한다.",
    "decisiveStep": "상수항 $-12+7=-5$를 정확히 구해 $a-m+n=-4$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GENERAL_FORM",
      "templateKey": null,
      "why": "일반형 평행이동량 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=3x^2-12x+7"
          }
        ],
        "goal": [
          {
            "term": "a-m+n"
          }
        ],
        "method": [
          {
            "term": "표준형변형"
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
    "templateKey": "TPL_M3_TRANSLATION_DISPLACEMENT"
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
    "conceptClusterKey": "일반형 그래프의 성질 판별",
    "category": "이차함수",
    "tags": [
      "일반형",
      "보기형"
    ],
    "content": "이차함수 $y = x^2 - 4x - 5$의 그래프에 대한 설명으로 <b>옳은</b> 것만을 〈보기〉에서 있는 대로 고른 것은? [4점]\n\n〈보기〉\nㄱ. 꼭짓점의 좌표는 $(2, -9)$이다.\nㄴ. $y$축과 점 $(0, 5)$에서 만난다.\nㄷ. $x$축과 두 점 $(-1, 0), (5, 0)$에서 만난다.\nㄹ. $y = x^2$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $-9$만큼 평행이동한 것이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄹ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "$y = x^2 - 4x - 5 = (x - 2)^2 - 9 = (x + 1)(x - 5)$이므로\n- ㄱ. 꼭짓점의 좌표는 $(2, -9)$이다. (참)\n- ㄴ. $y$축과의 교점은 $(0,-5)$이므로 보기의 $(0,5)$가 아니다. (거짓)\n- ㄷ. $x$축과의 교점은 $(-1, 0), (5, 0)$이다. (참)\n- ㄹ. $y = x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-9$만큼 평행이동한다. 보기의 $x$축 방향 $-2$는 틀렸다. (거짓)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 이차함수의 꼭짓점, 절편, 평행이동에 대한 설명의 참·거짓을 가리는 보기형 문항이다.",
    "level": "중",
    "primaryMethod": "표준형과 인수분해형으로 고쳐 각 보기의 참·거짓을 판별한다.",
    "decisiveStep": "ㄴ의 $y$절편 부호 오류와 ㄹ의 $x$축 평행이동 부호 오류를 가려내는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GENERAL_FORM",
      "templateKey": null,
      "why": "일반형 성질 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=x^2-4x-5"
          }
        ],
        "goal": [
          {
            "term": "옳은보기"
          }
        ],
        "method": [
          {
            "term": "표준형·인수분해"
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
    "conceptClusterKey": "일반형 그래프에서 계수의 부호",
    "category": "이차함수",
    "tags": [
      "계수의 부호",
      "이차함수의 그래프"
    ],
    "content": "이차함수 $y=ax^2+bx+c$의 그래프의 꼭짓점이 $(2,-4)$이고 그래프가 점 $(0,-2)$를 지날 때, 상수 $a,b,c$의 부호는? [4점]",
    "choices": [
      "$a > 0,\\ b > 0,\\ c < 0$",
      "$a > 0,\\ b < 0,\\ c > 0$",
      "$a < 0,\\ b < 0,\\ c < 0$",
      "$a > 0,\\ b < 0,\\ c < 0$",
      "$a < 0,\\ b > 0,\\ c < 0$"
    ],
    "answer": "④",
    "solution": "꼭짓점에서 $y=a(x-2)^2-4$이고, $(0,-2)$를 대입하면 $-2=4a-4$이므로 $a=\\dfrac12>0$이다. 전개하면 $y=\\dfrac12x^2-2x-2$이므로 $b=-2<0$, $c=-2<0$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "아래로 볼록, 꼭짓점이 제4사분면, y절편이 음수인 y=ax^2+bx+c 개형 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -2,
          6
        ],
        "yRange": [
          -5,
          3
        ]
      },
      "curves": [
        {
          "expr": "0.5*(x-2)**2 - 3",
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
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록, 축의 위치, $y$절편 위치를 보고 $a, b, c$의 부호를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "볼록성으로 $a$, 축과 $y$축의 위치 관계로 $b$, $y$절편으로 $c$의 부호를 정한다.",
    "decisiveStep": "축이 $y$축 오른쪽에 있을 때 $a$와 $b$의 부호가 다름을 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "일반형 계수 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2+bx+c그래프"
          }
        ],
        "goal": [
          {
            "term": "a,b,c부호"
          }
        ],
        "method": [
          {
            "term": "볼록성·축·y절편"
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
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS_CONDITION"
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
    "conceptClusterKey": "축과 x축 교점 거리로 일반형 계수 구하기",
    "category": "이차함수",
    "tags": [
      "축의 방정식",
      "x절편",
      "대칭성"
    ],
    "content": "이차함수 $y = \\dfrac{1}{2}x^2 - ax + b$의 그래프의 축의 방정식이 $x = 3$이고, 이 그래프가 $x$축과 만나는 두 점 사이의 거리가 $8$일 때, $a + b$의 값은? (단, $a, b$는 상수이다.) [5점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{5}{2}$",
      "$-\\dfrac{7}{2}$",
      "$-\\dfrac{13}{2}$"
    ],
    "answer": "②",
    "solution": "축의 방정식이 $x = 3$이고 $x$축과 만나는 두 점 사이의 거리가 $8$이므로,\n두 교점의 좌표는 $(3 - 4, 0) = (-1, 0)$과 $(3 + 4, 0) = (7, 0)$이다.\n$x^2$의 계수가 $\\dfrac{1}{2}$이므로 이차함수의 식은\n$y = \\dfrac{1}{2}(x + 1)(x - 7) = \\dfrac{1}{2}(x^2 - 6x - 7) = \\dfrac{1}{2}x^2 - 3x - \\dfrac{7}{2}$\n따라서 $-a = -3 \\implies a = 3$, $b = -\\dfrac{7}{2}$이므로\n$a + b = 3 + \\left(-\\dfrac{7}{2}\\right) = -\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축의 위치와 두 $x$절편 사이의 거리를 결합해 두 $x$절편을 구하고 일반형 계수를 찾는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "축 $x=3$에서 좌우로 $4$씩 떨어진 두 $x$절편 $-1, 7$을 구해 식을 세운다.",
    "decisiveStep": "전개 후 $-a=-3$의 부호에 유의해 $a=3, b=-\\frac{7}{2}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "축과 x절편 거리 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=1/2x^2-ax+b"
          },
          {
            "term": "축x=3"
          },
          {
            "term": "x절편거리8"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "대칭성·x절편식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_X_INTERCEPTS_DISTANCE",
    "templateKey": "TPL_M3_FIND_CONSTANT_FROM_CHORD_LENGTH_ON_X_AXIS"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 x절편 삼각형의 넓이",
    "category": "이차함수",
    "tags": [
      "x절편",
      "꼭짓점",
      "삼각형의 넓이"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{6}x^2 + ax$의 그래프의 꼭짓점을 $\\text{P}$라 하고, 이 그래프가 $x$축과 만나는 두 점을 각각 $\\text{O}(0, 0)$, $\\text{A}(6, 0)$이라 할 때, $\\triangle\\text{OPA}$의 넓이는? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "$3$",
      "$\\dfrac{9}{2}$",
      "$6$",
      "$\\dfrac{15}{2}$",
      "$9$"
    ],
    "answer": "②",
    "solution": "그래프가 점 $\\text{A}(6, 0)$을 지나므로\n$0 = -\\dfrac{1}{6}(6)^2 + 6a \\implies 6a = 6 \\implies a = 1$\n따라서 $y = -\\dfrac{1}{6}x^2 + x$이고, 축의 방정식은 $x = \\dfrac{0 + 6}{2} = 3$이다.\n$x = 3$일 때 $y = -\\dfrac{1}{6}(9) + 3 = -\\dfrac{3}{2} + 3 = \\dfrac{3}{2}$이므로 꼭짓점의 좌표는 $\\text{P}\\left(3, \\dfrac{3}{2}\\right)$이다.\n그러므로 $\\triangle\\text{OPA}$의 넓이는 $\\dfrac{1}{2} \\times 6 \\times \\dfrac{3}{2} = \\dfrac{9}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편을 대입해 계수를 구하고 꼭짓점의 높이를 이용해 삼각형의 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(6, 0)$을 대입해 $a=1$을 구하고 축 $x=3$에서 꼭짓점의 $y$좌표를 찾는다.",
    "decisiveStep": "밑변 $6$, 높이 $\\frac{3}{2}$로 삼각형 넓이 $\\frac{9}{2}$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_AREA",
      "templateKey": null,
      "why": "꼭짓점과 원점 삼각형 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-1/6x^2+ax"
          },
          {
            "term": "A(6,0),O(0,0)"
          }
        ],
        "goal": [
          {
            "term": "△OPA넓이"
          }
        ],
        "method": [
          {
            "term": "대입·꼭짓점·넓이"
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
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사2/q21-solution.plan.json",
    "solutionImage": "assets/images/22_팔마중_1학기_기말_중3_유사2/q21-solution.svg",
    "solutionImageSize": "full"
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
    "conceptClusterKey": "제곱근과 완전제곱식을 이용한 풀이",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "제곱근 풀이",
      "완전제곱식"
    ],
    "content": "[서술형 1] 다음 이차방정식을 주어진 조건에 맞게 풀이 과정을 쓰고 해를 구하시오. [4점]\n(1) $2x^2 - 14 = 0$ (조건: 제곱근을 이용할 것)\n(2) $x^2 - 6x + 4 = 0$ (조건: 완전제곱식을 이용할 것)",
    "choices": [],
    "answer": "(1) $x = \\pm\\sqrt{7}$, (2) $x = 3 \\pm \\sqrt{5}$",
    "solution": "(1) $2x^2 - 14 = 0 \\implies 2x^2 = 14 \\implies x^2 = 7$\n제곱근의 뜻에 의해 $x = \\pm\\sqrt{7}$이다.\n\n(2) $x^2 - 6x + 4 = 0 \\implies x^2 - 6x = -4$\n양변에 $9$를 더하면 $x^2 - 6x + 9 = 5 \\implies (x - 3)^2 = 5$\n$x - 3 = \\pm\\sqrt{5} \\implies x = 3 \\pm \\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 뜻과 완전제곱식 변형을 이용해 두 이차방정식을 각각 푸는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "(1)은 $x^2=k$ 꼴로 고쳐 제곱근을 구하고, (2)는 상수항 이항 후 완전제곱식으로 고친다.",
    "decisiveStep": "두 문항 모두 주어진 풀이 조건에 맞추어 단계별로 전개하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT",
      "templateKey": null,
      "why": "제곱근·완전제곱식 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "2x^2-14=0"
          },
          {
            "term": "x^2-6x+4=0"
          }
        ],
        "goal": [
          {
            "term": "두방정식의해"
          }
        ],
        "method": [
          {
            "term": "제곱근·완전제곱식"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "직접 구한 두 근의 합·곱으로 새 방정식 세우기",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "근의 공식",
      "이차방정식 작성"
    ],
    "content": "[서술형 2] 이차방정식 $x^2 - 4x - 2 = 0$의 두 근을 근의 공식을 이용하여 직접 구한 뒤 두 근의 합을 $M$, 두 근의 곱을 $N$이라 하자. 이때 $M - 1$과 $N - 1$을 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식을 구하는 풀이 과정과 답을 쓰시오. (단, 근과 계수의 관계 공식을 사용하지 말고 직접 두 근을 구하여 계산하시오.) [5점]",
    "choices": [],
    "answer": "$M = 4,\\ N = -2$, 이차방정식: $x^2 - 9 = 0$",
    "solution": "이차방정식 $x^2 - 4x - 2 = 0$에 근의 공식을 적용하면\n$x = 2 \\pm \\sqrt{(-2)^2 - (-2)} = 2 \\pm \\sqrt{6}$\n두 근을 $2 + \\sqrt{6}$, $2 - \\sqrt{6}$이라 하면\n$M = (2 + \\sqrt{6}) + (2 - \\sqrt{6}) = 4$\n$N = (2 + \\sqrt{6})(2 - \\sqrt{6}) = 4 - 6 = -2$\n따라서 새로운 두 근은 $M - 1 = 3$, $N - 1 = -3$이고, $x^2$의 계수가 $1$인 이차방정식은\n$(x - 3)(x + 3) = 0 \\implies x^2 - 9 = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식으로 두 무리수 근을 직접 구해 합과 곱을 계산한 뒤 변환된 두 수를 근으로 하는 방정식을 세우는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "근의 공식으로 $2 \\pm \\sqrt{6}$을 구해 $M, N$을 계산하고 $(x-(M-1))(x-(N-1))=0$을 전개한다.",
    "decisiveStep": "$(x-3)(x+3)=x^2-9=0$으로 이차방정식을 완성하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_CONSTRUCT_FROM_ROOTS",
      "templateKey": null,
      "why": "두 근 합곱과 새 방정식 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "x^2-4x-2=0"
          }
        ],
        "goal": [
          {
            "term": "M,N,새방정식"
          }
        ],
        "method": [
          {
            "term": "근의공식·방정식작성"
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
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "축과 지나는 점으로 표준형 상수 구하기",
    "category": "이차함수",
    "tags": [
      "서술형",
      "표준형",
      "축의 방정식"
    ],
    "content": "[서술형 3] 이차함수 $y = \\dfrac{3}{2}(x - p)^2 + q$의 그래프가 직선 $x = -2$를 축으로 하고 점 $(0, 1)$을 지날 때, 상수 $p, q$의 값을 구하는 풀이 과정과 답을 쓰시오. [4점]",
    "choices": [],
    "answer": "$p = -2,\\ q = -5$",
    "solution": "이차함수 $y = \\dfrac{3}{2}(x - p)^2 + q$의 그래프의 축의 방정식은 $x = p$이므로 $p = -2$이다.\n따라서 식은 $y = \\dfrac{3}{2}(x + 2)^2 + q$이고, 이 그래프가 점 $(0, 1)$을 지나므로\n$1 = \\dfrac{3}{2}(0 + 2)^2 + q = \\dfrac{3}{2} \\times 4 + q = 6 + q \\implies q = -5$\n그러므로 $p = -2$, $q = -5$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "축이 x=-2이고 y절편 (0, 1)을 지나는 아래로 볼록 포물선 y=1.5(x+2)^2-5 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -6,
          2
        ],
        "yRange": [
          -6,
          4
        ]
      },
      "curves": [
        {
          "expr": "1.5*(x+2)**2 - 5",
          "style": "solid"
        }
      ],
      "verticalLines": [
        {
          "x": -2,
          "style": "dashed"
        }
      ],
      "points": [
        {
          "coord": [
            0,
            1
          ],
          "label": "1"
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
    "difficultyReason": "축의 방정식과 $y$절편을 이용해 표준형의 상수 $p, q$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "축 $x=p=-2$를 먼저 구한 뒤 $(0, 1)$을 대입해 $q$를 구한다.",
    "decisiveStep": "$\\frac{3}{2}(2)^2 = 6$을 계산해 $q = -5$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "축과 점으로 표준형 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "축x=-2"
          },
          {
            "term": "점(0,1)"
          }
        ],
        "goal": [
          {
            "term": "p,q"
          }
        ],
        "method": [
          {
            "term": "축·대입"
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
    "templateKey": "TPL_M3_VERTEX_FORM_COEFFICIENT"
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
    "conceptClusterKey": "조건을 만족하는 포물선 그리기와 일반형 식",
    "category": "이차함수",
    "tags": [
      "서술형",
      "그래프 그리기",
      "이차함수의 식"
    ],
    "content": "[서술형 4] 다음 (가)~(다)의 조건을 모두 만족시키는 이차함수에 대하여 물음에 답하시오. [6점]\n\n(가) $x$축에 접한다.\n(나) 축의 방정식은 $x = -3$이다.\n(다) $y$축과 점 $(0, 18)$에서 만난다.\n\n(1) (가), (나), (다) 세 조건을 모두 만족시키는 그래프를 좌표평면 위에 그리고, 꼭짓점의 좌표와 $y$축과의 교점의 좌표를 나타내시오. (2점)\n(2) 꼭짓점의 좌표를 구하시오. (2점)\n(3) 그래프가 나타내는 이차함수의 식을 구하는 과정을 자세히 쓰고 $y = ax^2 + bx + c$의 꼴로 나타내시오. (2점)",
    "choices": [],
    "answer": "(1) 꼭짓점 $(-3, 0)$, $y$절편 $(0, 18)$을 지나는 아래로 볼록한 포물선 / (2) $(-3, 0)$ / (3) $y = 2x^2 + 12x + 18$",
    "solution": "(1) 꼭짓점 $(-3, 0)$에서 $x$축에 접하고 점 $(0, 18)$을 지나도록 아래로 볼록한 포물선을 좌표평면 위에 그린다.\n(2) 축의 방정식이 $x = -3$이고 $x$축에 접하므로 꼭짓점의 $y$좌표는 $0$이다. 따라서 꼭짓점의 좌표는 $(-3, 0)$이다.\n(3) 꼭짓점이 $(-3, 0)$이므로 이차함수의 식을 $y = a(x + 3)^2$으로 놓을 수 있다.\n이 그래프가 점 $(0, 18)$을 지나므로\n$18 = a(0 + 3)^2 = 9a \\implies a = 2$\n따라서 $y = 2(x + 3)^2 = 2(x^2 + 6x + 9) = 2x^2 + 12x + 18$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "꼭짓점 (-3, 0)에서 x축에 접하고 y절편 (0, 18)을 지나는 아래로 볼록 포물선 y=2(x+3)^2 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -7,
          2
        ],
        "yRange": [
          -2,
          20
        ]
      },
      "curves": [
        {
          "expr": "2*(x+3)**2",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            -3,
            0
          ],
          "label": "(-3, 0)"
        },
        {
          "coord": [
            0,
            18
          ],
          "label": "(0, 18)"
        }
      ],
      "fill": "none"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축에 접하는 조건과 축·$y$절편 조건을 결합해 그래프를 그리고 일반형 식을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x$축에 접하고 축이 $x=-3$이므로 꼭짓점을 $(-3, 0)$으로 잡은 뒤 $(0, 18)$을 대입해 $a$를 구한다.",
    "decisiveStep": "$y=2(x+3)^2$을 일반형 $y=2x^2+12x+18$로 전개하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "접선·축·y절편 조건 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PM_1F_U2_25",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "x축접함"
          },
          {
            "term": "축x=-3"
          },
          {
            "term": "(0,18)"
          }
        ],
        "goal": [
          {
            "term": "그래프·꼭짓점·일반형식"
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
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
    "templateKey": "TPL_M3_DETERMINE_COEFFICIENTS_FROM_VERTEX_AND_Y_INTERCEPT",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사2/q25-solution.plan.json",
    "solutionImage": "assets/images/22_팔마중_1학기_기말_중3_유사2/q25-solution.svg",
    "solutionImageSize": "full",
    "solutionImageScale": 90
  }
];
