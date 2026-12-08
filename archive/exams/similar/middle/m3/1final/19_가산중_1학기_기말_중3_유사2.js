/* 2019학년도 가산중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "19_가산중_1학기_기말_중3_유사2";
window.examDisplayTitle = "19_가산중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "19_가산중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/19_가산중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해된 이차방정식의 두 근의 차",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "이차방정식 $(2x - 6)(x + 5) = 0$의 두 근을 $a, b$ ($a > b$)라 할 때, $a - b$의 값은? [5점]",
    "choices": [
      "$15$",
      "$8$",
      "$2$",
      "$-2$",
      "$-8$"
    ],
    "answer": "②",
    "solution": "$(2x - 6)(x + 5) = 0$에서 $2x - 6 = 0$ 또는 $x + 5 = 0$이므로\n$x = 3$ 또는 $x = -5$\n$a > b$이므로 $a = 3, \\; b = -5$이다.\n따라서 $a - b = 3 - (-5) = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 이차방정식의 두 근을 구한 뒤 대소 조건에 맞게 차를 계산한다.",
    "level": "하",
    "primaryMethod": "$AB=0$ 성질로 두 근 $3, -5$를 구하고 $a > b$ 조건에 따라 $a-b$를 구한다.",
    "decisiveStep": "$a=3, b=-5$의 부호에 주의해 $3-(-5)=8$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "두 근의 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "인수분해된 이차방정식의 두 근의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(2x-6)(x+5)=0"
          }
        ],
        "goal": [
          {
            "term": "a - b"
          }
        ],
        "method": [
          {
            "term": "AB=0 성질"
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
    "hold": "",
    "templateKey": "TPL_M3_ZERO_PRODUCT_ROOT_VALUE",
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근을 가지는 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "다음 중 중근을 가지는 이차방정식은? [5점]",
    "choices": [
      "$x(x + 3) = 10$",
      "$4x^2 - 12x = -9$",
      "$x^2 - 5x = 0$",
      "$(x + 2)^2 = 9$",
      "$(2x - 1)(x + 4) = 0$"
    ],
    "answer": "②",
    "solution": "각 방정식을 좌변으로 이항하여 정리하면 다음과 같다.\n① $x^2 + 3x - 10 = 0 \\implies (x + 5)(x - 2) = 0$ (서로 다른 두 근 $-5, 2$)\n② $4x^2 - 12x + 9 = 0 \\implies (2x - 3)^2 = 0$ (중근 $x = \\dfrac{3}{2}$)\n③ $x(x - 5) = 0$ (서로 다른 두 근 $0, 5$)\n④ $x + 2 = \\pm 3$ (서로 다른 두 근 $1, -5$)\n⑤ $(2x - 1)(x + 4) = 0$ (서로 다른 두 근 $\\dfrac{1}{2}, -4$)\n따라서 중근을 가지는 이차방정식은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌변으로 이항하여 $(\\text{일차식})^2 = 0$ 꼴의 완전제곱식이 되는 식을 찾는다.",
    "level": "하",
    "primaryMethod": "각 선지를 정리해 완전제곱식 $= 0$ 꼴이 되는 ②를 고른다.",
    "decisiveStep": "$4x^2-12x+9=(2x-3)^2=0$을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "중근 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "중근을 갖는 이차방정식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 이차방정식"
          }
        ],
        "goal": [
          {
            "term": "중근을 가지는 식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DOUBLE_ROOT_IDENTIFY",
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT"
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
    "conceptClusterKey": "일차방정식이 되기 위한 이차항 계수 조건",
    "category": "이차방정식",
    "tags": [
      "일차방정식 조건",
      "이차항 계수"
    ],
    "content": "등식 $(x - 2)(9x + 1) = (a + 1)^2 x^2 - 3x$가 $x$에 대한 일차방정식이 되도록 하는 모든 상수 $a$의 값의 합은? [4점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$",
      "$4$"
    ],
    "answer": "③",
    "solution": "좌변을 전개하여 모든 항을 좌변으로 이항하면\n$9x^2 - 17x - 2 = (a + 1)^2 x^2 - 3x$\n$\\{9 - (a + 1)^2\\}x^2 - 14x - 2 = 0$\n$x$에 대한 일차방정식이 되려면 $x^2$의 계수가 $0$이고 $x$의 계수가 $0$이 아니어야 한다.\n$x$의 계수가 $-14 \\neq 0$이므로\n$9 - (a + 1)^2 = 0 \\implies (a + 1)^2 = 9 \\implies a + 1 = \\pm 3$\n따라서 $a = 2$ 또는 $a = -4$이고, 모든 상수 $a$의 값의 합은 $2 + (-4) = -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 항을 이항해 $x^2$의 계수를 $0$으로 만드는 두 $a$의 값을 구해 합한다.",
    "level": "중",
    "primaryMethod": "좌변 전개 후 이항하여 $9-(a+1)^2=0$에서 $a$를 모두 구해 더한다.",
    "decisiveStep": "$(a+1)^2=9$에서 $a=2$와 $a=-4$ 두 값을 모두 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 정의",
      "l4": "차수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차방정식이 되기 위한 미지수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(x-2)(9x+1)=(a+1)^2x^2-3x"
          }
        ],
        "goal": [
          {
            "term": "모든 상수 a의 합"
          }
        ],
        "method": [
          {
            "term": "전개·이항 후 이차항 계수 0"
          }
        ],
        "condition": [
          {
            "term": "x에 대한 일차방정식"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근이 주어진 이차방정식의 계수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식 세우기",
      "계수 비교"
    ],
    "content": "이차방정식 $3x^2 + ax + b = 0$의 두 근이 $-4, 1$일 때, $a - b$의 값은? [4점]",
    "choices": [
      "$-21$",
      "$-3$",
      "$3$",
      "$12$",
      "$21$"
    ],
    "answer": "⑤",
    "solution": "두 근이 $-4, 1$이고 $x^2$의 계수가 $3$인 이차방정식은\n$3(x + 4)(x - 1) = 0 \\implies 3(x^2 + 3x - 4) = 0 \\implies 3x^2 + 9x - 12 = 0$\n$3x^2 + ax + b = 0$과 계수를 비교하면 $a = 9, \\; b = -12$이다.\n따라서 $a - b = 9 - (-12) = 21$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3(x+4)(x-1)=0$을 전개해 $a, b$를 구한 뒤 $a-b$를 계산한다.",
    "level": "하",
    "primaryMethod": "두 근과 이차항 계수로 식을 세워 전개한 뒤 계수를 비교한다.",
    "decisiveStep": "$a=9, b=-12$에서 $a-b=9-(-12)=21$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식 구하기",
      "l4": "계수 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 근이 주어진 이차방정식 계수 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2+ax+b=0, 두 근 -4, 1"
          }
        ],
        "goal": [
          {
            "term": "a - b"
          }
        ],
        "method": [
          {
            "term": "이차방정식 작성 후 전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION_RECIPROCAL",
    "rpmPrimaryRecordId": "M3-RPM-031",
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "분수 계수 이차방정식의 근의 공식",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "분수 계수"
    ],
    "content": "이차방정식 $\\dfrac{1}{3}x^2 - x - \\dfrac{1}{3} = 0$의 근이 $x = \\dfrac{a \\pm \\sqrt{b}}{2}$일 때, $b - 2a$의 값은? (단, $a, b$는 유리수) [4점]",
    "choices": [
      "$-7$",
      "$3$",
      "$5$",
      "$7$",
      "$19$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{1}{3}x^2 - x - \\dfrac{1}{3} = 0$의 양변에 $3$을 곱하면\n$x^2 - 3x - 1 = 0$\n근의 공식에 대입하면\n$x = \\dfrac{-(-3) \\pm \\sqrt{(-3)^2 - 4 \\cdot 1 \\cdot (-1)}}{2 \\cdot 1} = \\dfrac{3 \\pm \\sqrt{13}}{2}$\n따라서 $a = 3, \\; b = 13$이므로 $b - 2a = 13 - 2(3) = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변에 $3$을 곱해 정수 계수로 바꾼 뒤 근의 공식으로 $a, b$를 구한다.",
    "level": "중",
    "primaryMethod": "$3$을 곱해 $x^2-3x-1=0$을 얻고 근의 공식에 대입한다.",
    "decisiveStep": "$a=3, b=13$을 비교해 $b-2a=7$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "계수가 분수인 이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분수 계수 이차방정식 근의 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(1/3)x^2-x-1/3=0"
          }
        ],
        "goal": [
          {
            "term": "b - 2a"
          }
        ],
        "method": [
          {
            "term": "정수화 후 근의 공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_ROOT_PARAMETER",
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 변형 후 계수 차",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $3x^2 - 18x + 6 = 0$을 $(x + p)^2 = q$의 꼴로 고칠 때, $q - p$의 값은? (단, $p, q$는 상수) [4점]",
    "choices": [
      "$-10$",
      "$4$",
      "$7$",
      "$10$",
      "$21$"
    ],
    "answer": "④",
    "solution": "$3x^2 - 18x + 6 = 0$의 양변을 $3$으로 나누면\n$x^2 - 6x + 2 = 0 \\implies x^2 - 6x = -2$\n양변에 $\\left(\\dfrac{-6}{2}\\right)^2 = 9$를 더하면\n$x^2 - 6x + 9 = -2 + 9 \\implies (x - 3)^2 = 7$\n$(x + p)^2 = q$와 비교하면 $p = -3, \\; q = 7$이므로 $q - p = 7 - (-3) = 10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 $3$으로 나누고 완전제곱식 꼴로 고쳐 $p=-3, q=7$을 구한다.",
    "level": "중",
    "primaryMethod": "이차항 계수 $3$으로 나눈 뒤 상수항을 이항해 완전제곱식으로 변형한다.",
    "decisiveStep": "$p=-3$의 부호를 포함해 $q-p=7-(-3)=10$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "완전제곱식 변형 계수 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-18x+6=0"
          }
        ],
        "goal": [
          {
            "term": "q - p"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변형"
          }
        ],
        "condition": [
          {
            "term": "(x+p)^2=q 꼴"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_COMPLETION",
    "rpmPrimaryRecordId": "M3-RPM-034",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근 대입과 분수식 변형 계산",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "식의 값"
    ],
    "content": "이차방정식 $x^2 + 3x - 9 = 0$의 한 근을 $a$라고 할 때, $\\sqrt{a(a + 3)} + \\dfrac{a^2 - 9}{a}$의 값은? [3점]",
    "choices": [
      "$-6$",
      "$-3$",
      "$0$",
      "$3$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$a$가 $x^2 + 3x - 9 = 0$의 한 근이므로 $a^2 + 3a - 9 = 0$이다.\n상수항을 이항하면 $a^2 + 3a = 9$, 즉 $a(a + 3) = 9$이다.\n일차항을 이항하면 $a^2 - 9 = -3a$이고, $a = 0$이면 $-9 = 0$으로 모순이므로 $a \\neq 0$이다.\n따라서 구하는 식의 값은\n$\\sqrt{a(a + 3)} + \\dfrac{a^2 - 9}{a} = \\sqrt{9} + \\dfrac{-3a}{a} = 3 + (-3) = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2+3a=9$와 $a^2-9=-3a$를 동시에 이용해 식을 간단히 한다.",
    "level": "중",
    "primaryMethod": "등식 $a^2+3a-9=0$을 두 가지 형태로 이항해 근호와 분수식을 각각 정리한다.",
    "decisiveStep": "$a^2-9=-3a$를 대입해 $\\frac{a^2-9}{a}=-3$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "근을 이용한 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "근의 조건 이항 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+3x-9=0의 한 근 a"
          }
        ],
        "goal": [
          {
            "term": "√(a(a+3)) + (a^2-9)/a"
          }
        ],
        "method": [
          {
            "term": "이항 변형 대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION_RECIPROCAL",
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "직사각형 변 길이 증감과 넓이 변화 방정식 세우기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형의 넓이"
    ],
    "content": "가로와 세로의 길이가 각각 $8\\text{ m}, 4\\text{ m}$인 직사각형 모양의 텃밭이 있다. 가로는 $x\\text{ m}$만큼 늘이고, 세로는 $x\\text{ m}$만큼 줄였더니 텃밭의 넓이가 처음보다 $4\\text{ m}^2$만큼 작아졌다. $x$를 구하는 방정식으로 옳은 것은? (단, $0 < x < 4$) [5점]",
    "choices": [
      "$32 - (8 + x)(4 - x) = 4$",
      "$(8 + x)(4 - x) - 32 = 4$",
      "$(8 - x)(4 + x) - 32 = 4$",
      "$32 - (8 - x)(4 + x) = 4$",
      "$(8 + x)(4 + x) - 32 = 4$"
    ],
    "answer": "①",
    "solution": "처음 텃밭의 넓이는 $8 \\times 4 = 32\\text{ m}^2$이다.\n가로를 $x\\text{ m}$ 늘이고 세로를 $x\\text{ m}$ 줄인 후의 넓이는 $(8 + x)(4 - x)\\text{ m}^2$이다.\n새로운 넓이가 처음 넓이보다 $4\\text{ m}^2$만큼 작아졌으므로\n$32 - (8 + x)(4 - x) = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변화 후 넓이가 처음 넓이 $32$보다 $4$만큼 작음을 등식으로 세운다.",
    "level": "하",
    "primaryMethod": "변화된 가로 $(8+x)$와 세로 $(4-x)$의 곱을 처음 넓이 $32$에서 뺀 값이 $4$임을 식 세운다.",
    "decisiveStep": "넓이가 작아졌으므로 $(\\text{처음 넓이}) - (\\text{새 넓이}) = 4$로 세우는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "식 세우기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "도형 넓이 감소 이차방정식 입식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "가로 8m, 세로 4m"
          }
        ],
        "goal": [
          {
            "term": "x를 구하는 방정식"
          }
        ],
        "method": [
          {
            "term": "넓이 차 식 세우기"
          }
        ],
        "condition": [
          {
            "term": "가로 +x, 세로 -x, 넓이 -4"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "잘못 계산한 수의 곱에서 원래 곱 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "수 문제"
    ],
    "content": "어떤 자연수와 그 수보다 $5$만큼 더 큰 수의 곱을 구하려다 잘못하여 $3$만큼 더 작은 수와의 곱을 구하였더니 $54$가 되었다. 처음에 구하려고 했던 두 수의 곱은? [4점]",
    "choices": [
      "$126$",
      "$108$",
      "$90$",
      "$72$",
      "$54$"
    ],
    "answer": "①",
    "solution": "어떤 자연수를 $n$이라 하면 잘못 계산한 식은\n$n(n - 3) = 54 \\implies n^2 - 3n - 54 = 0 \\implies (n - 9)(n + 6) = 0$\n$n$은 자연수이므로 $n = 9$이다.\n따라서 처음 구하려고 했던 두 수는 $9$와 $9 + 5 = 14$이므로 두 수의 곱은 $9 \\times 14 = 126$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "잘못 구한 식 $n(n-3)=54$에서 자연수 $n=9$를 구한 뒤 $n(n+5)$를 계산한다.",
    "level": "중",
    "primaryMethod": "방정식을 풀어 자연수 $n$을 구하고 원래 구하려던 두 수 $n, n+5$를 곱한다.",
    "decisiveStep": "자연수 조건으로 $n=-6$을 버리고 $n=9$를 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "수 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "잘못 계산한 곱 역추적"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "잘못 구한 곱 54"
          }
        ],
        "goal": [
          {
            "term": "처음 두 수의 곱"
          }
        ],
        "method": [
          {
            "term": "이차방정식 풀이"
          }
        ],
        "condition": [
          {
            "term": "어떤 수는 자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_QUANTITY",
    "rpmPrimaryRecordId": "M3-RPM-038",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "끈을 잘라 만든 두 정사각형의 넓이의 비와 큰 변의 길이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "유리화",
      "넓이의 비"
    ],
    "content": "길이가 $20\\text{ cm}$인 끈을 두 도막으로 잘라서 정사각형 두 개를 만들었다. 만들어진 두 정사각형의 넓이의 비가 $1 : 2$일 때, 큰 정사각형의 한 변의 길이는? [3점]",
    "choices": [
      "$-5 + 5\\sqrt{2}$",
      "$5 - 5\\sqrt{2}$",
      "$5\\sqrt{2}$",
      "$10 - 5\\sqrt{2}$",
      "$10 + 5\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "작은 정사각형의 한 변의 길이를 $x\\text{ cm}$, 큰 정사각형의 한 변의 길이를 $y\\text{ cm}$라 하면\n둘레의 합이 $20\\text{ cm}$이므로 $4x + 4y = 20 \\implies x + y = 5$\n넓이의 비가 $x^2 : y^2 = 1 : 2$이고 $x > 0, \\; y > 0$이므로 $y = \\sqrt{2}x$, 즉 $x = \\dfrac{y}{\\sqrt{2}}$이다.\n이를 $x + y = 5$에 대입하면\n$\\left(\\dfrac{1}{\\sqrt{2}} + 1\\right)y = 5 \\implies \\dfrac{\\sqrt{2} + 1}{\\sqrt{2}}y = 5$\n따라서 $y = \\dfrac{5\\sqrt{2}}{\\sqrt{2} + 1} = \\dfrac{5\\sqrt{2}(\\sqrt{2} - 1)}{2 - 1} = 10 - 5\\sqrt{2}\\text{ (cm)}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레 합과 넓이비 $1:2$를 연립해 큰 정사각형의 한 변의 길이를 유리화로 구한다.",
    "level": "상",
    "primaryMethod": "$x+y=5$와 $y=\\sqrt{2}x$를 $y$에 관해 정리한 뒤 분모를 유리화한다.",
    "decisiveStep": "작은 변 $x$가 아닌 큰 변 $y$를 직접 구하고 분모 $(\\sqrt{2}+1)$을 유리화하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "넓이의 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 정사각형 넓이비 조건에서 큰 변 구하기"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZING_DENOMINATOR"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "끈 길이 20cm, 넓이의 비 1:2"
          }
        ],
        "goal": [
          {
            "term": "큰 정사각형의 한 변의 길이"
          }
        ],
        "method": [
          {
            "term": "연립식과 분모의 유리화"
          }
        ],
        "condition": [
          {
            "term": "x, y > 0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차방정식의 해를 계수로 하는 이차함수의 꼭짓점",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 꼭짓점",
      "이차방정식의 해"
    ],
    "content": "이차방정식 $x^2 - 14x + 24 = 0$의 두 해를 $a, b$ ($a < b$)라 할 때, 이차함수 $y = ax^2 + bx$의 그래프의 꼭짓점의 좌표는? [4점]",
    "choices": [
      "$(3, -18)$",
      "$(3, 18)$",
      "$(-3, 18)$",
      "$(-6, -18)$",
      "$(-3, -18)$"
    ],
    "answer": "⑤",
    "solution": "$x^2 - 14x + 24 = (x - 2)(x - 12) = 0$이므로 두 해는 $x = 2$ 또는 $x = 12$이다.\n$a < b$이므로 $a = 2, \\; b = 12$이고, 이차함수의 식은\n$y = 2x^2 + 12x = 2(x^2 + 6x + 9) - 18 = 2(x + 3)^2 - 18$\n따라서 꼭짓점의 좌표는 $(-3, -18)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 풀어 $a, b$를 정한 뒤 $y=ax^2+bx$를 표준형으로 고친다.",
    "level": "중",
    "primaryMethod": "인수분해로 $a=2, b=12$를 구하고 완전제곱식으로 표준형을 만든다.",
    "decisiveStep": "$2(x^2+6x+9)-18=2(x+3)^2-18$에서 꼭짓점 $(-3, -18)$을 읽는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "꼭짓점의 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 근과 이차함수 꼭짓점 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-14x+24=0의 두 해 a, b"
          }
        ],
        "goal": [
          {
            "term": "y=ax^2+bx의 꼭짓점"
          }
        ],
        "method": [
          {
            "term": "인수분해 후 표준형 변형"
          }
        ],
        "condition": [
          {
            "term": "a < b"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_READ_VERTEX",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2 그래프의 볼록 방향 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "아래로 볼록"
    ],
    "content": "다음 〈보기〉의 이차함수 중 그래프가 아래로 볼록한 것만을 있는 대로 고른 것은? [5점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $y = \\dfrac{3}{2}x^2$ &nbsp;&nbsp; ㄴ. $y = -2x^2$ &nbsp;&nbsp; ㄷ. $y = 7x^2$<br>\nㄹ. $y = -\\dfrac{1}{3}x^2$ &nbsp;&nbsp; ㅁ. $y = x^2$\n</div>",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄷ, ㅁ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㅁ",
      "ㄷ, ㄹ, ㅁ"
    ],
    "answer": "②",
    "solution": "이차함수 $y = ax^2$의 그래프는 $a > 0$일 때 아래로 볼록하고, $a < 0$일 때 위로 볼록하다.\n$x^2$의 계수가 양수인 것은 ㄱ($\\dfrac{3}{2} > 0$), ㄷ($7 > 0$), ㅁ($1 > 0$)이다.\n따라서 그래프가 아래로 볼록한 것은 ㄱ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=ax^2$에서 $a>0$인 식만을 〈보기〉에서 고른다.",
    "level": "하",
    "primaryMethod": "$x^2$의 계수 부호가 양수인지 확인한다.",
    "decisiveStep": "계수가 $1$인 ㅁ($y=x^2$)을 빠뜨리지 않고 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 모양"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "〈보기〉 조합형 볼록 방향 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 y=ax^2 식"
          }
        ],
        "goal": [
          {
            "term": "아래로 볼록한 것"
          }
        ],
        "method": [
          {
            "term": "a > 0 판별"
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
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭인 이차함수 그래프와 함숫값",
    "category": "이차함수와 그래프",
    "tags": [
      "x축 대칭",
      "이차함수의 그래프"
    ],
    "content": "이차함수 $y = -\\dfrac{3}{4}x^2$의 그래프와 $x$축에 대하여 대칭인 그래프가 점 $(-4, k)$를 지날 때, $k$의 값은? [5점]",
    "choices": [
      "$-12$",
      "$-3$",
      "$12$",
      "$16$",
      "$24$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = -\\dfrac{3}{4}x^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $x^2$의 계수의 부호를 바꾼\n$y = \\dfrac{3}{4}x^2$\n이 그래프가 점 $(-4, k)$를 지나므로 $x = -4, \\; y = k$를 대입하면\n$k = \\dfrac{3}{4} \\times (-4)^2 = \\dfrac{3}{4} \\times 16 = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭 식 $y=\\frac{3}{4}x^2$을 세운 뒤 점 $(-4, k)$를 대입해 $k$를 구한다.",
    "level": "중",
    "primaryMethod": "$x^2$ 계수의 부호를 반대로 바꾼 식에 주어진 점의 좌표를 대입한다.",
    "decisiveStep": "$x$축 대칭 시 $y$의 부호가 바뀌어 $y=\\frac{3}{4}x^2$이 됨을 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "x축 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 대칭 이차함수 식과 점 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-3/4 x^2, 점 (-4, k)"
          }
        ],
        "goal": [
          {
            "term": "k의 값"
          }
        ],
        "method": [
          {
            "term": "x축 대칭 식 대입"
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
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프의 폭 비교",
    "category": "이차함수와 그래프",
    "tags": [
      "그래프의 폭",
      "절댓값"
    ],
    "content": "다음 이차함수 중 그래프의 폭이 가장 넓은 것은? [5점]",
    "choices": [
      "$y = 3x^2$",
      "$y = -\\dfrac{1}{6}x^2$",
      "$y = -\\dfrac{2}{3}x^2$",
      "$y = 5x^2$",
      "$y = -\\dfrac{1}{2}x^2$"
    ],
    "answer": "②",
    "solution": "이차함수 $y = ax^2$의 그래프는 $|a|$의 값이 작을수록 폭이 넓어진다.\n각 보기의 $x^2$의 계수의 절댓값은\n① $|3| = 3$, ② $\\left|-\\dfrac{1}{6}\\right| = \\dfrac{1}{6}$, ③ $\\left|-\\dfrac{2}{3}\\right| = \\dfrac{2}{3}$, ④ $|5| = 5$, ⑤ $\\left|-\\dfrac{1}{2}\\right| = \\dfrac{1}{2}$\n절댓값이 가장 작은 것은 ②이므로 그래프의 폭이 가장 넓은 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$|a|$가 작을수록 폭이 넓어짐을 이용해 절댓값이 가장 작은 ②를 찾는다.",
    "level": "하",
    "primaryMethod": "다섯 식의 $x^2$ 계수의 절댓값을 비교해 최솟값을 고른다.",
    "decisiveStep": "부호와 무관하게 $|a|$의 크기가 가장 작은 $\\frac{1}{6}$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 폭이 가장 넓은 그래프 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 y=ax^2 식"
          }
        ],
        "goal": [
          {
            "term": "폭이 가장 넓은 그래프"
          }
        ],
        "method": [
          {
            "term": "|a| 크기 비교"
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
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "conceptClusterKey": "이차함수의 함숫값 차 계산",
    "category": "이차함수와 그래프",
    "tags": [
      "함숫값",
      "이차함수"
    ],
    "content": "이차함수 $f(x) = -2x^2 + 5x - 3$에 대하여 $f(2) - f(-1)$의 값은? [4점]",
    "choices": [
      "$-11$",
      "$-9$",
      "$1$",
      "$7$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$f(2) = -2(2)^2 + 5(2) - 3 = -8 + 10 - 3 = -1$\n$f(-1) = -2(-1)^2 + 5(-1) - 3 = -2 - 5 - 3 = -10$\n따라서 $f(2) - f(-1) = -1 - (-10) = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(2)$와 $f(-1)$을 각각 계산한 뒤 차를 구한다.",
    "level": "하",
    "primaryMethod": "주어진 $x$값을 대입하여 두 함숫값을 구하고 뺄셈 부호에 유의해 계산한다.",
    "decisiveStep": "$-1 - (-10) = 9$의 부호 처리를 정확히 하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수와 함숫값",
      "l4": "함숫값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 함숫값 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=-2x^2+5x-3"
          }
        ],
        "goal": [
          {
            "term": "f(2) - f(-1)"
          }
        ],
        "method": [
          {
            "term": "대입 계산"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-044"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "위로 볼록한 포물선의 x축 교점과 꼭짓점 삼각형 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "x절편",
      "꼭짓점",
      "삼각형의 넓이"
    ],
    "content": "이차함수 $y = -x^2 + 2x + 8$의 그래프가 $x$축과 만나는 두 점을 각각 $\\mathrm{A, B}$라 하고 꼭짓점을 $\\mathrm{C}$라 할 때, $\\triangle\\mathrm{ABC}$의 넓이는? [4점]",
    "choices": [
      "$27$",
      "$24$",
      "$18$",
      "$9$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$y = 0$을 대입하면\n$-x^2 + 2x + 8 = 0 \\implies x^2 - 2x - 8 = 0 \\implies (x - 4)(x + 2) = 0$\n$x = -2$ 또는 $x = 4$이므로 두 점은 $\\mathrm{A}(-2, 0), \\; \\mathrm{B}(4, 0)$이고, $\\overline{\\mathrm{AB}} = 4 - (-2) = 6$이다.\n식을 표준형으로 변형하면\n$y = -(x^2 - 2x + 1) + 1 + 8 = -(x - 1)^2 + 9$\n꼭짓점은 $\\mathrm{C}(1, 9)$이므로 삼각형의 높이는 $9$이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 6 \\times 9 = 27$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 교점 거리 $6$과 꼭짓점 $y$좌표 $9$를 각각 구해 삼각형 넓이를 계산한다.",
    "level": "상",
    "primaryMethod": "$y=0$ 방정식으로 밑변 길이를 구하고, 표준형 변형으로 높이를 구한다.",
    "decisiveStep": "음수 계수 식을 표준형 $-(x-1)^2+9$로 정확히 변형해 높이 $9$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선 절편과 꼭짓점 삼각형 넓이"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_ROOTS_INTERCEPTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+2x+8"
          }
        ],
        "goal": [
          {
            "term": "삼각형 ABC의 넓이"
          }
        ],
        "method": [
          {
            "term": "x절편 및 표준형 변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_GRAPH_GEOMETRY_TRIANGLE_AREA",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최댓값·축·y절편 조건에서 이차함수 계수 합 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "최댓값"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프는 $x = 3$일 때 최댓값 $5$를 가지고, $y$절편이 $-13$이다. 이때 $a + b + c$의 값은? [4점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$3$",
      "$5$",
      "$12$"
    ],
    "answer": "①",
    "solution": "$x = 3$일 때 최댓값 $5$를 가지므로 꼭짓점은 $(3, 5)$이고 $a < 0$이다.\n식을 $y = a(x - 3)^2 + 5$라 두고 $y$절편 $(0, -13)$을 대입하면\n$-13 = a(0 - 3)^2 + 5 \\implies 9a = -18 \\implies a = -2$\n이를 전개하면\n$y = -2(x - 3)^2 + 5 = -2(x^2 - 6x + 9) + 5 = -2x^2 + 12x - 13$\n따라서 $a = -2, \\; b = 12, \\; c = -13$이므로 $a + b + c = -2 + 12 - 13 = -3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $(3, 5)$와 $(0, -13)$으로 식을 구한 뒤 $a+b+c$를 계산한다.",
    "level": "중",
    "primaryMethod": "$y=a(x-3)^2+5$에 $(0, -13)$을 대입해 $a$를 구하고 전개한다.",
    "decisiveStep": "$a=-2, b=12, c=-13$을 구해 합산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 식 구하기",
      "l4": "최댓값 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점과 y절편으로 이차함수 계수 합 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=3 최댓값 5, y절편 -13"
          }
        ],
        "goal": [
          {
            "term": "a + b + c"
          }
        ],
        "method": [
          {
            "term": "표준형 작성 후 전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_COEFFICIENT",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "사분면 미통과 조건을 만족하는 이차항 계수 범위",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "사분면 조건"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$는 최댓값이 $5$이고, 대칭축이 $x = 2$이다. 이 그래프가 제2사분면을 지나지 않을 때, $a$의 값의 범위는? [4점]",
    "choices": [
      "$a \\ge -\\dfrac{5}{4}$",
      "$a > -\\dfrac{5}{4}$",
      "$a \\le -\\dfrac{5}{4}$",
      "$a < -\\dfrac{5}{4}$",
      "$a \\le -\\dfrac{4}{5}$"
    ],
    "answer": "③",
    "solution": "최댓값이 $5$이고 대칭축이 $x = 2$이므로 꼭짓점은 $(2, 5)$이고 그래프는 위로 볼록하여 $a < 0$이다.\n이차함수의 식은 $y = a(x - 2)^2 + 5$이다.\n꼭짓점 $(2, 5)$가 제1사분면에 있으므로 위로 볼록한 포물선이 제2사분면($x < 0, \\; y > 0$)을 지나지 않으려면 $y$절편이 $0$ 이하이어야 한다.\n$x = 0$일 때 $y = 4a + 5 \\le 0 \\implies a \\le -\\dfrac{5}{4}$\n이 범위는 $a < 0$ 조건을 자동으로 만족하므로 구하는 $a$의 범위는 $a \\le -\\dfrac{5}{4}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면에 꼭짓점이 있는 위로 볼록 포물선이 제2사분면을 피할 조건($y$절편 $\\le 0$)을 부등식으로 푼다.",
    "level": "상",
    "primaryMethod": "$y=a(x-2)^2+5$의 $y$절편 $4a+5$가 $0$ 이하(원점 포함)여야 함을 세운다.",
    "decisiveStep": "원점 $(0, 0)$을 지날 때도 제2사분면을 지나지 않으므로 등호($\\le$)가 포함됨을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프와 사분면"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제2사분면 미통과 조건 부등식"
    },
    "crossConceptKeys": [
      "CC_QUADRANT_Y_INTERCEPT"
    ],
    "conditionKeys": [
      "COND_NONPOSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "최댓값 5, 대칭축 x=2"
          }
        ],
        "goal": [
          {
            "term": "a의 범위"
          }
        ],
        "method": [
          {
            "term": "y절편 <= 0 조건"
          }
        ],
        "condition": [
          {
            "term": "제2사분면 미통과"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS_CONDITION",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "차가 일정한 두 수의 곱의 최솟값",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 최대·최소",
      "활용"
    ],
    "content": "차가 $10$인 두 수 중 그 곱이 최소가 되는 두 수를 $a, b$라 할 때, $|a| + |b|$의 값은? [4점]",
    "choices": [
      "$0$",
      "$5$",
      "$8$",
      "$10$",
      "$25$"
    ],
    "answer": "④",
    "solution": "두 수를 $x, \\; x + 10$이라 하면 두 수의 곱 $P(x)$는\n$P(x) = x(x + 10) = x^2 + 10x = (x + 5)^2 - 25$\n따라서 $x = -5$일 때 곱이 최소가 되며, 이때 두 수는 $-5$와 $5$이다.\n그러므로 $|a| + |b| = |-5| + |5| = 5 + 5 = 10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 곱을 이차함수 $x(x+10)$으로 놓고 표준형으로 변형해 최솟값일 때의 두 수를 찾는다.",
    "level": "중",
    "primaryMethod": "$x(x+10)=(x+5)^2-25$에서 $x=-5$일 때 두 수 $-5, 5$를 구한다.",
    "decisiveStep": "두 수의 절댓값의 합 $|-5|+|5|=10$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 최댓값과 최솟값",
      "l4": "수 문제 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "차가 일정한 두 수의 곱 최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두 수의 차 10"
          }
        ],
        "goal": [
          {
            "term": "|a| + |b|"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 최소"
          }
        ],
        "condition": [
          {
            "term": "곱이 최소"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_EXTREMA"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 20,
    "score": 20,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "위로 볼록한 이차함수의 그래프 해석·평행이동·등적변형 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "평행이동",
      "넓이",
      "서술형"
    ],
    "content": "[서술형 1번] 이차함수 $y=ax^2+bx+c$의 그래프가 $(-2,2)$, $(0,2)$, $(1,-4)$를 지난다. 다음 물음에 답하여라. [총 20점]\n\n(1) 꼭짓점의 좌표를 구하여라. (3점)\n(2) 축의 방정식을 구하여라. (3점)\n(3) 최댓값 또는 최솟값을 구하여라. (3점)\n(4) $a, b, c$의 값을 구하여라. (풀이과정을 쓰시오.) (6점)\n(5) 위에 주어진 이차함수 $y = ax^2 + bx + c$의 그래프를 $x$축 방향으로 $3$만큼, $y$축 방향으로 $-2$만큼 평행이동하면 점 $(4, k)$를 지난다. 이때 $k$의 값을 구하여라. (풀이과정을 쓰시오.) (3점)\n(6) 위에 주어진 이차함수 $y = ax^2 + bx + c$ 그래프의 $x \\ge -1$ 부분과 이 부분을 $x$축 방향으로 $4$만큼 평행이동한 그래프 및 $y = 2, \\; y = 4$로 둘러싸인 부분의 넓이를 구하여라. (풀이과정을 쓰시오.) (2점)",
    "choices": [],
    "answer": "(1) $(-1, 4)$, (2) $x = -1$, (3) $x = -1$일 때 최댓값 $4$, (4) $a = -2, b = -4, c = 2$, (5) $k = -6$, (6) $8$",
    "solution": "$(-2,2)$와 $(0,2)$의 높이가 같으므로 대칭축은 $x=-1$이다. $y=a(x+1)^2+d$에 $(0,2)$와 $(1,-4)$를 대입하면 $a+d=2$, $4a+d=-4$이므로 $a=-2$, $d=4$이다. 따라서 꼭짓점은 $(-1,4)$이다.\n(1) 꼭짓점의 좌표는 $(-1, 4)$이다.\n(2) 축의 방정식은 $x = -1$이다.\n(3) 위로 볼록하므로 $x = -1$일 때 최댓값 $4$를 가지며, 최솟값은 없다.\n(4) 꼭짓점이 $(-1, 4)$이므로 $y = a(x + 1)^2 + 4$라 두고 $y$절편 $(0, 2)$를 대입하면\n$2 = a(0 + 1)^2 + 4 \\implies a = -2$\n전개하면 $y = -2(x + 1)^2 + 4 = -2x^2 - 4x + 2$이므로 $a = -2, \\; b = -4, \\; c = 2$이다.\n(5) $y = -2(x + 1)^2 + 4$의 그래프를 $x$축 방향으로 $3$만큼, $y$축 방향으로 $-2$만큼 평행이동하면\n$y = -2(x - 3 + 1)^2 + 4 - 2 = -2(x - 2)^2 + 2$\n이 그래프가 점 $(4, k)$를 지나므로 $k = -2(4 - 2)^2 + 2 = -8 + 2 = -6$이다.\n(6) 그래프를 $x$축 방향으로 $4$만큼 평행이동하였으므로 $2 \\le y \\le 4$의 모든 $y$에 대하여 두 곡선 사이의 가로 거리는 항상 $4$로 일정하고, 세로 높이는 $4 - 2 = 2$이다.\n따라서 둘러싸인 부분의 넓이는 가로가 $4$, 세로가 $2$인 직사각형의 넓이와 같으므로 $4 \\times 2 = 8$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 수학 조건을 발문에 직접 제시하여 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 포물선 그래프에서 식 결정, 평행이동, 등적변형 넓이까지 단계적으로 서술한다.",
    "level": "상",
    "primaryMethod": "꼭짓점 $(-1, 4)$와 $y$절편 $(0, 2)$로 식을 구한 뒤 평행이동과 등적변형을 적용한다.",
    "decisiveStep": "곡선 영역을 $x$축 방향 평행이동 거리 $4$와 높이 $4-2=2$의 직사각형 넓이로 바꾸는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프 해석과 평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 그래프 종합 서술형"
    },
    "crossConceptKeys": [
      "CC_CAVALIERI_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_GS_1F_U2_20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (-1, 4), y절편 (0, 2)인 포물선"
          }
        ],
        "goal": [
          {
            "term": "(1)~(6) 소문항 풀이"
          }
        ],
        "method": [
          {
            "term": "표준형 결정·평행이동·등적변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_COEFFICIENT",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
  }
];
