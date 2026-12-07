/* 2019학년도 금당중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "19_금당중_1학기_중간_중3_유사2";
window.examDisplayTitle = "19_금당중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "19_금당중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/19_금당중_1학기_중간_중3_기출.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2009",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 25,
  totalScore: 100,
  generatedAt: "2026-12-02"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 2,
    "score": 2,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 정의 옳지 않은 것 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "오류판별"
    ],
    "content": "$x$가 $13$의 제곱근일 때, 다음 중 옳지 않은 것은? [2점]",
    "choices": [
      "$x^2 = 13$이다.",
      "$x$의 값은 $\\pm\\sqrt{13}$이다.",
      "가능한 두 $x$의 값의 합은 $0$이다.",
      "가능한 두 $x$의 값의 곱은 $-13$이다.",
      "$x = \\sqrt{13}$뿐이다."
    ],
    "answer": "⑤",
    "solution": "$x$가 $13$의 제곱근이면 $x^2 = 13$이므로 $x = \\pm\\sqrt{13}$ 두 개이다.\n따라서 두 값의 합은 $\\sqrt{13} + (-\\sqrt{13}) = 0$, 곱은 $\\sqrt{13} \\times (-\\sqrt{13}) = -13$이다.\n$x = \\sqrt{13}$뿐이라는 설명은 음의 제곱근 $-\\sqrt{13}$을 빠뜨렸으므로 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$가 양수 $13$의 제곱근일 때 양·음 두 개가 존재함을 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "제곱근의 정의 $x^2 = 13$으로부터 각 명제의 참·거짓을 판별한다.",
    "decisiveStep": "양수 $13$의 제곱근은 $\\pm\\sqrt{13}$ 두 개임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF_FALSE",
      "templateKey": null,
      "why": "제곱근 정의 오류 판별"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_NEGATIVE_SQUARE_ROOT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "오류명제"
          }
        ],
        "method": [
          {
            "term": "제곱근의뜻"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근으로 주어진 수의 양·음의 제곱근 차",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "양의제곱근",
      "음의제곱근"
    ],
    "content": "$\\sqrt{16}$의 음의 제곱근을 $A$, $(-7)^2$의 양의 제곱근을 $B$라 할 때, $A - B$의 값은? [3점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$5$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{16} = 4$의 음의 제곱근은 $A = -2$이고,\n$(-7)^2 = 49$의 양의 제곱근은 $B = 7$이다.\n따라서 $A - B = -2 - 7 = -9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{16}=4$와 $(-7)^2=49$를 먼저 정리한 뒤 제곱근을 구해 빼는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 두 수를 먼저 자연수로 고친 뒤 각각 음·양의 제곱근을 구한다.",
    "decisiveStep": "$A=-2, B=7$을 구해 $A-B=-9$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DIFF_PM",
      "templateKey": null,
      "why": "양·음의 제곱근 차"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_NEGATIVE_SQUARE_ROOT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "차"
          }
        ],
        "method": [
          {
            "term": "제곱근의뜻"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 제곱과 정수의 제곱 혼합 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "사칙연산"
    ],
    "content": "$\\sqrt{(-6)^2} + (-\\sqrt{5})^2 - (-3)^2$을 간단히 하면? [3점]",
    "choices": [
      "$-2$",
      "$2$",
      "$8$",
      "$11$",
      "$20$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{(-6)^2} = |-6| = 6$, $(-\\sqrt{5})^2 = 5$, $(-3)^2 = 9$이므로\n$\\sqrt{(-6)^2} + (-\\sqrt{5})^2 - (-3)^2 = 6 + 5 - 9 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호와 음수의 거듭제곱을 부호 실수 없이 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 항의 값을 양수·음수 부호에 유의하여 계산한다.",
    "decisiveStep": "$6 + 5 - 9 = 2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SQ_ARITH",
      "templateKey": null,
      "why": "제곱근 제곱 혼합 계산"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거듭제곱"
          }
        ],
        "goal": [
          {
            "term": "계산"
          }
        ],
        "method": [
          {
            "term": "제곱근의성질"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "음수 부호 조건에서 제곱근과 절댓값 복합식 간단히 하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "부호판별"
    ],
    "content": "$a < b < 0$일 때, $\\sqrt{(-2a)^2} + (\\sqrt{-b})^2 - \\sqrt{(a - b)^2} - \\sqrt{(3b)^2}$을 간단히 하면? [5점]",
    "choices": [
      "$a - b$",
      "$-a + b$",
      "$-3a + b$",
      "$-a - 5b$",
      "$-3a - 3b$"
    ],
    "answer": "②",
    "solution": "$a < b < 0$이므로 $-2a > 0$, $-b > 0$, $a - b < 0$, $3b < 0$이다.\n따라서 $\\sqrt{(-2a)^2} = |-2a| = -2a$,\n$(\\sqrt{-b})^2 = -b$,\n$\\sqrt{(a - b)^2} = |a - b| = -(a - b) = b - a$,\n$\\sqrt{(3b)^2} = |3b| = -3b$이다.\n그러므로 주어진 식은 $(-2a) + (-b) - (b - a) - (-3b) = -2a - b - b + a + 3b = -a + b$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a<b<0$ 조건에서 네 항의 부호를 모두 반전·구분해 절댓값을 푸는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "각 근호 안 식의 부호를 판별하여 양수면 그대로, 음수면 $-$를 붙여 꺼낸다.",
    "decisiveStep": "$(-2a) + (-b) - (b - a) - (-3b) = -a + b$로 동류항을 정리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMPLEX_RADICAL_ABS",
      "templateKey": null,
      "why": "음수 조건 복합 절댓값"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_SIGN_DETERMINATION"
    ],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부호조건"
          }
        ],
        "goal": [
          {
            "term": "식간단히"
          }
        ],
        "method": [
          {
            "term": "절댓값"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "두 실수의 대소 관계 옳지 않은 것 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "오류판별"
    ],
    "content": "다음 중 두 실수의 대소 관계가 옳지 않은 것은? [4점]",
    "choices": [
      "$\\sqrt{0.5} > 0.5$",
      "$4 < \\sqrt{17}$",
      "$3 - \\sqrt{10} > 0$",
      "$2 + \\sqrt{6} < 5$",
      "$-3 > -\\sqrt{11}$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{0.5} > \\sqrt{0.25} = 0.5$ (옳음)\n$4 = \\sqrt{16} < \\sqrt{17}$ (옳음)\n$\\sqrt{6} < \\sqrt{9} = 3$이므로 $2 + \\sqrt{6} < 2 + 3 = 5$ (옳음)\n$3 = \\sqrt{9} < \\sqrt{11}$이므로 $-3 > -\\sqrt{11}$ (옳음)\n$3 = \\sqrt{9} < \\sqrt{10}$이므로 $3 - \\sqrt{10} < 0$이다. (옳지 않음)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수, 음수, 합·차 형태 실수의 대소 비교 중 거짓인 것을 가려내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "유리수를 근호 안으로 넣거나 양변에서 같은 수를 빼어 비교한다.",
    "decisiveStep": "$3 = \\sqrt{9} < \\sqrt{10}$이므로 $3 - \\sqrt{10} < 0$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_INEQ_FALSE",
      "templateKey": null,
      "why": "실수 대소 오류 판별"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "오류부등식"
          }
        ],
        "method": [
          {
            "term": "대소비교"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "주어진 두 무리수로 소수의 제곱근 나타내기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근변형",
      "문자표현"
    ],
    "content": "$a = \\sqrt{2}$, $b = \\sqrt{3}$일 때, $\\sqrt{0.54}$를 $a, b$를 사용하여 바르게 나타낸 것은? [4점]",
    "choices": [
      "$\\frac{3}{100}ab$",
      "$\\frac{27}{100}ab$",
      "$\\frac{3}{10}ab$",
      "$\\frac{27}{50}ab$",
      "$\\frac{9}{10}ab$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{0.54} = \\sqrt{\\frac{54}{100}} = \\frac{\\sqrt{9 \\times 6}}{10} = \\frac{3\\sqrt{6}}{10} = \\frac{3}{10}\\sqrt{2}\\sqrt{3} = \\frac{3}{10}ab$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수 $\\sqrt{0.54}$를 분수로 고친 뒤 제곱인 수를 근호 밖으로 꺼내 $a, b$로 나타내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$0.54 = \\frac{54}{100}$으로 고치고 $54 = 3^2 \\times 2 \\times 3$을 이용한다.",
    "decisiveStep": "$\\frac{3\\sqrt{6}}{10} = \\frac{3}{10}ab$로 정리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPRESS_SURD_AB",
      "templateKey": null,
      "why": "소수 제곱근 문자 표현"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "문자식"
          }
        ],
        "method": [
          {
            "term": "소인수분해"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "분수 제곱근의 곱셈과 나눗셈 혼합 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "곱셈나눗셈"
    ],
    "content": "$\\sqrt{\\frac{25}{36}} \\div \\left(-\\sqrt{\\frac{1}{6}}\\right)^2 \\times \\sqrt{(-3)^2}$을 계산하면? [3점]",
    "choices": [
      "$-15$",
      "$-5$",
      "$5$",
      "$15$",
      "$30$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{\\frac{25}{36}} = \\frac{5}{6}$, $\\left(-\\sqrt{\\frac{1}{6}}\\right)^2 = \\frac{1}{6}$, $\\sqrt{(-3)^2} = 3$이므로\n주어진 식은 $\\frac{5}{6} \\div \\frac{1}{6} \\times 3 = \\frac{5}{6} \\times 6 \\times 3 = 15$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈과 제곱 연산의 순서를 지켜 정확히 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 제곱근과 거듭제곱을 먼저 정리한 뒤 왼쪽부터 곱셈·나눗셈을 계산한다.",
    "decisiveStep": "$\\frac{5}{6} \\times 6 \\times 3 = 15$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_MUL_DIV",
      "templateKey": null,
      "why": "제곱근 곱셈 나눗셈"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "계산"
          }
        ],
        "method": [
          {
            "term": "사칙연산"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "소수·순환소수·나눗셈식 중 무리수 개수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "무리수판별",
      "개수세"
    ],
    "content": "다음 &lt;보기&gt; 중에서 무리수인 것은 모두 몇 개인가? [4점]<div class='box'>ㄱ. $\\sqrt{0.9}$ &nbsp;&nbsp; ㄴ. $\\sqrt{1.44}$ &nbsp;&nbsp; ㄷ. $3 - \\sqrt{16}$<br>ㄹ. $\\frac{\\sqrt{8}}{\\sqrt{2}}$ &nbsp;&nbsp; ㅁ. $\\pi - 1$ &nbsp;&nbsp; ㅂ. $\\sqrt{0.\\dot{4}}$</div>",
    "choices": [
      "$6$개",
      "$5$개",
      "$4$개",
      "$3$개",
      "$2$개"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $\\sqrt{0.9} = \\sqrt{\\frac{9}{10}} = \\frac{3}{\\sqrt{10}}$이므로 무리수이다.\nㄴ. $\\sqrt{1.44} = 1.2$이므로 유리수이다.\nㄷ. $3 - \\sqrt{16} = 3 - 4 = -1$이므로 유리수이다.\nㄹ. $\\frac{\\sqrt{8}}{\\sqrt{2}} = \\sqrt{4} = 2$이므로 유리수이다.\nㅁ. $\\pi - 1$은 무리수이다.\nㅂ. $\\sqrt{0.\\dot{4}} = \\sqrt{\\frac{4}{9}} = \\frac{2}{3}$이므로 유리수이다.\n따라서 무리수는 ㄱ, ㅁ의 $2$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{0.9}$와 $\\sqrt{0.\\dot{4}}$, $\\frac{\\sqrt{8}}{\\sqrt{2}}$의 유리수·무리수 여부를 정확히 가려내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 수를 기약분수 제곱근 또는 정수·소수로 고쳐 근호가 남는지 확인한다.",
    "decisiveStep": "ㄱ, ㅁ만 근호 또는 $\\pi$가 남아 무리수가 $2$개임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_COUNT",
      "templateKey": null,
      "why": "무리수 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "무리수개수"
          }
        ],
        "method": [
          {
            "term": "무리수판별"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 정리와 분모 유리화를 결합한 동류항 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근덧셈뺄셈",
      "분모의유리화"
    ],
    "content": "$\\sqrt{147} - \\frac{12}{\\sqrt{3}} + 2\\sqrt{48} = a\\sqrt{3}$을 만족시키는 유리수 $a$의 값은? [4점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$15$",
      "$19$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{147} = 7\\sqrt{3}$, $\\frac{12}{\\sqrt{3}} = \\frac{12\\sqrt{3}}{3} = 4\\sqrt{3}$, $2\\sqrt{48} = 2 \\times 4\\sqrt{3} = 8\\sqrt{3}$이다.\n따라서 좌변은 $7\\sqrt{3} - 4\\sqrt{3} + 8\\sqrt{3} = 11\\sqrt{3}$이므로 $a = 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 밖으로 꺼내기와 분모 유리화를 동시에 수행해 $\\sqrt{3}$의 계수를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "세 항을 모두 $k\\sqrt{3}$ 꼴로 바꾼 뒤 계수를 더하고 뺀다.",
    "decisiveStep": "$7 - 4 + 8 = 11$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_COMBINE_K",
      "templateKey": null,
      "why": "무리수 동류항 계수"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수식"
          }
        ],
        "goal": [
          {
            "term": "유리수계수"
          }
        ],
        "method": [
          {
            "term": "유리화"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "자유낙하 시간 공식에서 역으로 높이 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근활용",
      "공식대입"
    ],
    "content": "지면으로부터 $h\\,\\mathrm{m}$의 높이에서 물체를 떨어뜨렸을 때, 물체가 땅에 닿을 때까지 걸리는 시간은 $\\sqrt{\\frac{h}{4.9}}$초라고 한다. 물체가 땅에 닿는 데 $3\\sqrt{2}$초가 걸렸을 때, 물체를 떨어뜨린 높이 $h$는? [4점]",
    "choices": [
      "$44.1$",
      "$58.8$",
      "$88.2$",
      "$93.1$",
      "$98$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{\\frac{h}{4.9}} = 3\\sqrt{2}$의 양변을 제곱하면 $\\frac{h}{4.9} = 18$이다.\n따라서 $h = 4.9 \\times 18 = 88.2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시간을 대입한 뒤 양변을 제곱해 높이 $h$를 역으로 구하는 문장제 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{\\frac{h}{4.9}} = 3\\sqrt{2}$의 양변을 제곱한다.",
    "decisiveStep": "$h = 4.9 \\times 18 = 88.2$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FORMULA_SQRT_INV",
      "templateKey": null,
      "why": "실생활 공식 역추적"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "공식"
          },
          {
            "term": "시간"
          }
        ],
        "goal": [
          {
            "term": "높이"
          }
        ],
        "method": [
          {
            "term": "양변제곱"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "약분과 분모 유리화를 결합한 분수식 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "뺄셈"
    ],
    "content": "$\\frac{9\\sqrt{5}}{\\sqrt{15}} - \\frac{4}{\\sqrt{3}}$을 간단히 하여 분모를 유리화한 것은? [3점]",
    "choices": [
      "$\\frac{\\sqrt{3}}{3}$",
      "$\\sqrt{3}$",
      "$\\frac{4\\sqrt{3}}{3}$",
      "$\\frac{5\\sqrt{3}}{3}$",
      "$5\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "$\\frac{9\\sqrt{5}}{\\sqrt{15}} = \\frac{9}{\\sqrt{3}} = \\frac{9\\sqrt{3}}{3} = 3\\sqrt{3}$이고,\n$\\frac{4}{\\sqrt{3}} = \\frac{4\\sqrt{3}}{3}$이다.\n따라서 $3\\sqrt{3} - \\frac{4\\sqrt{3}}{3} = \\frac{9\\sqrt{3} - 4\\sqrt{3}}{3} = \\frac{5\\sqrt{3}}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안 약분과 분모 유리화를 차례로 적용해 통분하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{\\sqrt{5}}{\\sqrt{15}} = \\frac{1}{\\sqrt{3}}$으로 약분한 뒤 두 항의 분모를 유리화한다.",
    "decisiveStep": "$3\\sqrt{3} - \\frac{4\\sqrt{3}}{3} = \\frac{5\\sqrt{3}}{3}$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_SUB",
      "templateKey": null,
      "why": "약분 후 유리화 뺄셈"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수분수"
          }
        ],
        "goal": [
          {
            "term": "유리화결과"
          }
        ],
        "method": [
          {
            "term": "분모의유리화"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호를 포함한 곱셈 공식 전개 옳지 않은 것 판별",
    "category": "다항식의 곱셈",
    "tags": [
      "근호전개",
      "오류판별"
    ],
    "content": "다음 중 계산이 옳지 않은 것은? [4점]",
    "choices": [
      "$(\\sqrt{6} + \\sqrt{2})(\\sqrt{6} - \\sqrt{2}) = 4$",
      "$(\\sqrt{3} + 4)(\\sqrt{3} - 1) = -1 + 3\\sqrt{3}$",
      "$\\sqrt{5}(\\sqrt{15} - \\sqrt{5}) = 5\\sqrt{3} - 5$",
      "$(\\sqrt{7} - 2)^2 = 11 - 2\\sqrt{7}$",
      "$(2\\sqrt{2} + 1)^2 = 9 + 4\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "$(\\sqrt{6} + \\sqrt{2})(\\sqrt{6} - \\sqrt{2}) = 6 - 2 = 4$ (옳음)\n$(\\sqrt{3} + 4)(\\sqrt{3} - 1) = 3 + 3\\sqrt{3} - 4 = -1 + 3\\sqrt{3}$ (옳음)\n$\\sqrt{5}(\\sqrt{15} - \\sqrt{5}) = \\sqrt{75} - 5 = 5\\sqrt{3} - 5$ (옳음)\n$(2\\sqrt{2} + 1)^2 = 8 + 4\\sqrt{2} + 1 = 9 + 4\\sqrt{2}$ (옳음)\n$(\\sqrt{7} - 2)^2 = 7 - 4\\sqrt{7} + 4 = 11 - 4\\sqrt{7} \\neq 11 - 2\\sqrt{7}$ (옳지 않음)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 전개 시 가운데 항 $2ab$의 계수 $2$를 빠뜨린 오류를 찾아내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 식을 곱셈 공식으로 전개해 우변과 비교한다.",
    "decisiveStep": "$(\\sqrt{7}-2)^2 = 11 - 4\\sqrt{7}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SURD_EXPAND_FALSE",
      "templateKey": null,
      "why": "근호 전개 오류 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수식"
          }
        ],
        "goal": [
          {
            "term": "오류식"
          }
        ],
        "method": [
          {
            "term": "전개"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "차 꼴 무리수의 정수·소수 부분 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "소수부분"
    ],
    "content": "$7 - \\sqrt{10}$의 정수 부분을 $a$, 소수 부분을 $b$라 할 때, $a - b$의 값은? [4점]",
    "choices": [
      "$\\sqrt{10} + 1$",
      "$7 - \\sqrt{10}$",
      "$\\sqrt{10}$",
      "$6 - \\sqrt{10}$",
      "$\\sqrt{10} - 1$"
    ],
    "answer": "⑤",
    "solution": "$3 < \\sqrt{10} < 4$이므로 $-4 < -\\sqrt{10} < -3$이고 $3 < 7 - \\sqrt{10} < 4$이다.\n따라서 정수 부분은 $a = 3$이고,\n소수 부분은 $b = (7 - \\sqrt{10}) - 3 = 4 - \\sqrt{10}$이다.\n그러므로 $a - b = 3 - (4 - \\sqrt{10}) = \\sqrt{10} - 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$7 - \\sqrt{10}$의 부등식 범위로부터 정수 부분과 소수 부분을 구해 차를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$-4 < -\\sqrt{10} < -3$의 각 변에 $7$을 더해 정수 부분 $3$을 구한다.",
    "decisiveStep": "$b = 4 - \\sqrt{10}$에서 $a - b = \\sqrt{10} - 1$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_FRAC_DIFF",
      "templateKey": null,
      "why": "차 꼴 무리수 소수부분"
    },
    "crossConceptKeys": [
      "CC_INT_PART_FRAC_PART"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "정수소수부분차"
          }
        ],
        "method": [
          {
            "term": "범위추정"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "외접 정사각형을 이용한 정팔각형의 넓이 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정팔각형",
      "도형넓이"
    ],
    "content": "한 변의 길이가 $3\\sqrt{2}$인 정팔각형의 넓이는? [5점]",
    "choices": [
      "$36 + 18\\sqrt{2}$",
      "$18 + 36\\sqrt{2}$",
      "$36 + 24\\sqrt{2}$",
      "$36 + 36\\sqrt{2}$",
      "$54 + 36\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "정팔각형을 둘러싸는 정사각형을 그리면 네 모퉁이에 빗변의 길이가 $3\\sqrt{2}$인 합동인 직각이등변삼각형 $4$개가 생긴다.\n각 직각이등변삼각형의 직각을 낀 한 변의 길이는 $\\frac{3\\sqrt{2}}{\\sqrt{2}} = 3$이므로\n바깥 정사각형의 한 변의 길이는 $3 + 3\\sqrt{2} + 3 = 6 + 3\\sqrt{2}$이다.\n따라서 정팔각형의 넓이는\n$(6 + 3\\sqrt{2})^2 - 4 \\times \\left(\\frac{1}{2} \\times 3 \\times 3\\right) = (36 + 36\\sqrt{2} + 18) - 18 = 36 + 36\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "COMPOSED",
      "capability": "construction-spike-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/19_금당중_1학기_중간_중3_유사2/q14-problem.plan.json"
    },
    "image": "assets/images/19_금당중_1학기_중간_중3_유사2/q14-problem.svg",
    "imageAlt": "한 변의 길이가 주어진 정팔각형을 나타낸 그림.",
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "capability": "construction-spike-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/19_금당중_1학기_중간_중3_유사2/q14-solution.plan.json"
    },
    "solutionImage": "assets/images/19_금당중_1학기_중간_중3_유사2/q14-solution.svg",
    "solutionImageAlt": "점선 정사각형의 네 모서리에 직각이등변삼각형이 하나씩 생긴다.",
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변이 $3\\sqrt{2}$인 정팔각형에 외접하는 정사각형을 그려 모퉁이 삼각형을 빼는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "모퉁이 직각이등변삼각형의 변 길이 $3$을 구해 외접 정사각형에서 삼각형 $4$개의 넓이를 뺀다.",
    "decisiveStep": "$(6 + 3\\sqrt{2})^2 - 18 = 36 + 36\\sqrt{2}$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REG_OCTAGON_AREA",
      "templateKey": null,
      "why": "정팔각형 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정팔각형"
          }
        ],
        "goal": [
          {
            "term": "넓이"
          }
        ],
        "method": [
          {
            "term": "외접정사각형"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해된 다항식의 인수가 아닌 것 판별",
    "category": "인수분해",
    "tags": [
      "인수의뜻",
      "판별"
    ],
    "content": "다음 중 다항식 $2x(x - 1)(x + 4)$의 인수가 아닌 것은? [3점]",
    "choices": [
      "$x^2 + 4$",
      "$2x$",
      "$x - 1$",
      "$x(x + 4)$",
      "$(x - 1)(x + 4)$"
    ],
    "answer": "①",
    "solution": "다항식 $2x(x - 1)(x + 4)$의 인수는 상수 $2$와 일차식 $x$, $x - 1$, $x + 4$ 중 하나 또는 이들의 곱으로 이루어진 식이다.\n따라서 $2x$, $x - 1$, $x(x + 4)$, $(x - 1)(x + 4)$는 모두 인수이지만 $x^2 + 4$는 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 식의 인수와 인수가 아닌 이차식을 구별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "소인수처럼 각 인수의 곱으로 만들 수 있는 다항식인지 확인한다.",
    "decisiveStep": "$x^2 + 4$가 인수의 곱으로 나타나지 않음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NOT_A_FACTOR",
      "templateKey": null,
      "why": "인수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "인수아닌것"
          }
        ],
        "method": [
          {
            "term": "인수의뜻"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식으로 인수분해되는 식 모두 고르기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "모두고르기"
    ],
    "content": "다음 &lt;보기&gt; 중 완전제곱식으로 인수분해할 수 있는 것을 모두 고른 것은? [4점]<div class='box'>ㄱ. $x^2 + 12x + 36$ &nbsp;&nbsp; ㄴ. $4x^2 - 12x + 9$<br>ㄷ. $9x^2 - 18x + 4$ &nbsp;&nbsp; ㄹ. $25a^2 + 20ab + 4b^2$</div>",
    "choices": [
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "ㄱ. $x^2 + 12x + 36 = (x + 6)^2$ (완전제곱식)\nㄴ. $4x^2 - 12x + 9 = (2x - 3)^2$ (완전제곱식)\nㄷ. $(3x - 2)^2 = 9x^2 - 12x + 4 \\neq 9x^2 - 18x + 4$ (아님)\nㄹ. $25a^2 + 20ab + 4b^2 = (5a + 2b)^2$ (완전제곱식)\n따라서 완전제곱식으로 인수분해할 수 있는 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $1$이 아닌 식들을 포함해 완전제곱식 조건을 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$A^2 \\pm 2AB + B^2$에서 가운데 항이 $\\pm 2AB$인지 확인한다.",
    "decisiveStep": "ㄷ의 일차항 계수가 $-12$가 아니라 $-18$이므로 제외하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_SELECT",
      "templateKey": null,
      "why": "완전제곱식 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "완전제곱식"
          }
        ],
        "method": [
          {
            "term": "인수분해공식"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 식이 완전제곱식이 되기 위한 상수와 일차항 계수 구하기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "두 식 $9x^2 - x + A$와 $4a^2 + Ba + 49$가 모두 완전제곱식이 되도록 하는 상수 $A, B$에 대해 가능한 값을 각각 빠짐없이 나타낸 것은? [4점]",
    "choices": [
      "$\\frac{1}{12},\\; \\pm 28$",
      "$\\frac{1}{36},\\; \\pm 14$",
      "$\\frac{1}{18},\\; \\pm 28$",
      "$\\frac{1}{36},\\; 28$",
      "$\\frac{1}{36},\\; \\pm 28$"
    ],
    "answer": "⑤",
    "solution": "$9x^2 - x + A = (3x - k)^2 = 9x^2 - 6kx + k^2$이라 하면 $6k = 1 \\implies k = \\frac{1}{6}$이므로 $A = k^2 = \\frac{1}{36}$이다.\n$4a^2 + Ba + 49 = (2a \\pm 7)^2 = 4a^2 \\pm 28a + 49$이므로 $B = \\pm 28$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $A$는 한 가지, 일차항 계수 $B$는 $\\pm$ 두 가지가 나옴을 구별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(3x - k)^2$의 일차항 계수 비교로 $A$를 구하고, $(2a \\pm 7)^2$으로 $B$를 구한다.",
    "decisiveStep": "$A = \\frac{1}{36}$, $B = \\pm 28$을 확정하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_AB",
      "templateKey": null,
      "why": "완전제곱식 조건"
    },
    "crossConceptKeys": [
      "CC_LOGICAL_OR_CASE_SPLIT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "미정계수"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "네 귀퉁이를 잘라낸 정사각형 넓이에 합차공식 적용",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "수의계산",
      "도형넓이"
    ],
    "content": "한 변의 길이가 $415\\,\\mathrm{cm}$인 정사각형 모양의 색종이에서 네 귀퉁이에 한 변의 길이가 $42.5\\,\\mathrm{cm}$인 정사각형 $4$개를 잘라낸 나머지 부분의 넓이는? [4점]",
    "choices": [
      "$16500\\,\\mathrm{cm}^2$",
      "$165000\\,\\mathrm{cm}^2$",
      "$168625\\,\\mathrm{cm}^2$",
      "$172225\\,\\mathrm{cm}^2$",
      "$180000\\,\\mathrm{cm}^2$"
    ],
    "answer": "②",
    "solution": "잘라낸 $4$개의 정사각형 넓이의 합은 $4 \\times 42.5^2 = (2 \\times 42.5)^2 = 85^2$이다.\n따라서 나머지 부분의 넓이는\n$415^2 - 85^2 = (415 + 85)(415 - 85) = 500 \\times 330 = 165000\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4 \\times 42.5^2 = 85^2$으로 묶어 합차공식을 적용하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$4 \\times 42.5^2$을 $(2 \\times 42.5)^2$으로 변형해 $a^2 - b^2$ 꼴로 만든다.",
    "decisiveStep": "$(415 + 85)(415 - 85) = 500 \\times 330 = 165000$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CUT_SQUARE_DIFF_SQ",
      "templateKey": null,
      "why": "도형 넓이 합차공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정사각형"
          }
        ],
        "goal": [
          {
            "term": "나머지넓이"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차항 계수가 1이 아닌 이차식 인수분해와 계수 차",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "미정계수"
    ],
    "content": "$5x^2 + 17x - 12 = (5x + a)(x + b)$일 때, 두 정수 $a, b$에 대하여 $a - b$의 값은? [4점]",
    "choices": [
      "$-12$",
      "$-7$",
      "$-1$",
      "$1$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$5x^2 + 17x - 12 = (5x - 3)(x + 4)$이므로 $a = -3$, $b = 4$이다.\n따라서 $a - b = -3 - 4 = -7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 곱 인수분해로 음수·양수 상수항 $a, b$를 찾아 차를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$5x^2 + 17x - 12$를 대각선 곱으로 인수분해한다.",
    "decisiveStep": "$a=-3, b=4$에서 $a-b=-7$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUAD_FACTOR_AB_DIFF",
      "templateKey": null,
      "why": "이차식 인수분해 계수 차"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "계수차"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "분수 계수 포함 인수분해 옳지 않은 것 판별",
    "category": "인수분해",
    "tags": [
      "인수분해공식",
      "오류판별"
    ],
    "content": "다음 중 인수분해가 옳지 않은 것은? [4점]",
    "choices": [
      "$4x^2 + 20xy = 4x(x + 5y)$",
      "$x^2 - 2x - 15 = (x - 5)(x + 3)$",
      "$16x^2 - \\frac{1}{4}y^2 = \\left(4x + \\frac{1}{4}y\\right)\\left(4x - \\frac{1}{4}y\\right)$",
      "$a^2 + 11a + 28 = (a + 4)(a + 7)$",
      "$6x^2 - 11x - 10 = 2\\left(x - \\frac{5}{2}\\right)(3x + 2)$"
    ],
    "answer": "③",
    "solution": "$4x^2 + 20xy = 4x(x + 5y)$ (옳음)\n$x^2 - 2x - 15 = (x - 5)(x + 3)$ (옳음)\n$a^2 + 11a + 28 = (a + 4)(a + 7)$ (옳음)\n$6x^2 - 11x - 10 = 2\\left(x - \\frac{5}{2}\\right)(3x + 2)$ (옳음)\n$16x^2 - \\frac{1}{4}y^2 = (4x)^2 - \\left(\\frac{1}{2}y\\right)^2 = \\left(4x + \\frac{1}{2}y\\right)\\left(4x - \\frac{1}{2}y\\right)$이므로 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수, 이차식, 분수 합차공식 중 제곱근 분수 오류를 가려내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{1}{4}y^2 = \\left(\\frac{1}{2}y\\right)^2$임을 확인해 각 선지를 검산한다.",
    "decisiveStep": "분수 계수가 $\\frac{1}{4}$이 아니라 $\\frac{1}{2}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_FALSE",
      "templateKey": null,
      "why": "인수분해 오류 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "오류식"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "항이 4개인 식의 완전제곱·합차 묶기 인수분해와 식의 값",
    "category": "인수분해",
    "tags": [
      "항이4개인식",
      "합차공식",
      "식의값"
    ],
    "content": "$a - b = 7$, $a^2 - b^2 + 4b - 4 = 63$일 때, $a^2 - 4a + 4 - b^2$의 값은? [5점]",
    "choices": [
      "$25$",
      "$35$",
      "$40$",
      "$42$",
      "$45$"
    ],
    "answer": "②",
    "solution": "$a^2 - b^2 + 4b - 4 = a^2 - (b^2 - 4b + 4) = a^2 - (b - 2)^2 = (a - b + 2)(a + b - 2)$이다.\n$a - b = 7$을 대입하면 $(7 + 2)(a + b - 2) = 63 \\implies 9(a + b - 2) = 63 \\implies a + b - 2 = 7$, 즉 $a + b = 9$이다.\n구하는 식을 인수분해하면\n$a^2 - 4a + 4 - b^2 = (a - 2)^2 - b^2 = (a - 2 - b)(a - 2 + b) = (7 - 2)(9 - 2) = 5 \\times 7 = 35$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 식 모두 3+1항 완전제곱식 묶기와 합차공식을 연속 적용해야 풀리는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "조건식에서 $-b^2+4b-4 = -(b-2)^2$으로 묶어 $a+b=9$를 구한 뒤 구하는 식에 대입한다.",
    "decisiveStep": "$(a - 2 - b)(a - 2 + b) = 5 \\times 7 = 35$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FOUR_TERM_EVAL",
      "templateKey": null,
      "why": "항4개 인수분해 식의 값"
    },
    "crossConceptKeys": [
      "CC_GROUPING_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식조건"
          }
        ],
        "goal": [
          {
            "term": "식의값"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 정사각형 대각선 작도와 켤레 무리수 나눗셈",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "분모의유리화"
    ],
    "content": "[서술형 1] 수직선 위의 점 $P,R$에서 시작하는 선분 $PQ,RS$는 각각 한 변이 $2$인 두 정사각형의 대각선이다. 점 $A,B$도 수직선 위에 있다. $\\overline{PA} = \\overline{PQ}$, $\\overline{RB} = \\overline{RS}$이고, 점 $P$의 좌표가 $1$, 점 $R$의 좌표가 $3$일 때, 두 점 $A, B$가 나타내는 수 $a, b$와 $\\frac{a}{b}$의 값을 구하시오. (단, $A$는 $P$의 왼쪽, $B$는 $R$의 오른쪽에 있다.) [6점]",
    "choices": [],
    "answer": "$a = 1 - 2\\sqrt{2}$, $b = 3 + 2\\sqrt{2}$, $\\frac{a}{b} = 11 - 8\\sqrt{2}$",
    "solution": "한 변의 길이가 $2$인 정사각형의 대각선의 길이는 $\\sqrt{2^2 + 2^2} = 2\\sqrt{2}$이다.\n점 $A$는 $P(1)$의 왼쪽에 있으므로 $a = 1 - 2\\sqrt{2}$이고,\n점 $B$는 $R(3)$의 오른쪽에 있으므로 $b = 3 + 2\\sqrt{2}$이다.\n따라서 $\\frac{a}{b}$의 분모를 유리화하면\n$\\frac{a}{b} = \\frac{1 - 2\\sqrt{2}}{3 + 2\\sqrt{2}} = \\frac{(1 - 2\\sqrt{2})(3 - 2\\sqrt{2})}{(3 + 2\\sqrt{2})(3 - 2\\sqrt{2})} = \\frac{3 - 8\\sqrt{2} + 8}{9 - 8} = 11 - 8\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "COMPOSED",
      "capability": "construction-spike-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/19_금당중_1학기_중간_중3_유사2/q22-problem.plan.json"
    },
    "image": "assets/images/19_금당중_1학기_중간_중3_유사2/q22-problem.svg",
    "imageAlt": "수직선 위에서 A는 P 왼쪽, B는 R 오른쪽에 있고, 각 점까지의 거리는 대응하는 정사각형의 대각선 길이와 같다.",
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "capability": "construction-spike-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/19_금당중_1학기_중간_중3_유사2/q22-solution.plan.json"
    },
    "solutionImage": "assets/images/19_금당중_1학기_중간_중3_유사2/q22-solution.svg",
    "solutionImageAlt": "각 대각선이 한 변의 길이 2인 정사각형에서 만들어지고, 그 길이를 왼쪽과 오른쪽으로 각각 옮긴다.",
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변이 $2$인 정사각형의 대각선 $2\\sqrt{2}$로 좌표를 정한 뒤 분모를 유리화하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "대각선 길이 $2\\sqrt{2}$로 $a, b$를 구한 뒤 켤레 수 $3 - 2\\sqrt{2}$를 분모·분자에 곱한다.",
    "decisiveStep": "$\\frac{11 - 8\\sqrt{2}}{9 - 8} = 11 - 8\\sqrt{2}$로 정리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQ_DIAG_NUM_LINE_DIV",
      "templateKey": null,
      "why": "수직선 정사각형 좌표 나눗셈"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "정사각형"
          },
          {
            "term": "수직선"
          }
        ],
        "goal": [
          {
            "term": "좌표비"
          }
        ],
        "method": [
          {
            "term": "분모의유리화"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분모의 유리화와 분배법칙을 이용한 무리수 식 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "혼합계산"
    ],
    "content": "[서술형 2] 다음 식을 간단히 하시오. (각 2점) [총 4점]<br>(1) $\\frac{6}{\\sqrt{6}} - \\frac{\\sqrt{6} - 2}{\\sqrt{6} + 2}$<br>(2) $\\frac{8 - 2\\sqrt{5}}{\\sqrt{2}} + \\sqrt{5}(\\sqrt{18} - \\sqrt{2})$",
    "choices": [],
    "answer": "(1) $3\\sqrt{6} - 5$, (2) $4\\sqrt{2} + \\sqrt{10}$",
    "solution": "(1) $\\frac{6}{\\sqrt{6}} = \\sqrt{6}$이고, $\\frac{\\sqrt{6} - 2}{\\sqrt{6} + 2} = \\frac{(\\sqrt{6} - 2)^2}{6 - 4} = \\frac{10 - 4\\sqrt{6}}{2} = 5 - 2\\sqrt{6}$이다.\n따라서 주어진 식은 $\\sqrt{6} - (5 - 2\\sqrt{6}) = 3\\sqrt{6} - 5$이다.\n(2) $\\frac{8 - 2\\sqrt{5}}{\\sqrt{2}} = \\frac{8\\sqrt{2} - 2\\sqrt{10}}{2} = 4\\sqrt{2} - \\sqrt{10}$이고,\n$\\sqrt{5}(\\sqrt{18} - \\sqrt{2}) = \\sqrt{5}(3\\sqrt{2} - \\sqrt{2}) = 2\\sqrt{10}$이다.\n따라서 주어진 식은 $(4\\sqrt{2} - \\sqrt{10}) + 2\\sqrt{10} = 4\\sqrt{2} + \\sqrt{10}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단항·이항 분모의 유리화와 근호 분배법칙을 정확히 처리하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "각 분수의 분모를 유리화하고 근호 안을 정리한 뒤 동류항끼리 계산한다.",
    "decisiveStep": "(1) $3\\sqrt{6} - 5$, (2) $4\\sqrt{2} + \\sqrt{10}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MIXED_SURD_TWO_PARTS",
      "templateKey": null,
      "why": "유리화 혼합 계산"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "무리수식"
          }
        ],
        "goal": [
          {
            "term": "식간단히"
          }
        ],
        "method": [
          {
            "term": "분모의유리화"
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
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "넓이가 주어진 두 정사각형으로 만든 직사각형 둘레와 넓이",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정사각형",
      "직사각형둘레넓이"
    ],
    "content": "[서술형 3] 직사각형 $ABCD$의 두 이웃한 변 $AB$, $AD$를 각각 한 변으로 하는 두 정사각형의 넓이는 각각 $18$, $45$이다. 직사각형 $ABCD$의 둘레의 길이와 넓이를 구하시오. [6점]",
    "choices": [],
    "answer": "둘레: $6\\sqrt{2} + 6\\sqrt{5}$, 넓이: $9\\sqrt{10}$",
    "solution": "넓이가 $18$인 정사각형의 한 변의 길이는 $\\overline{AB} = \\sqrt{18} = 3\\sqrt{2}$이고,\n넓이가 $45$인 정사각형의 한 변의 길이는 $\\overline{AD} = \\sqrt{45} = 3\\sqrt{5}$이다.\n따라서 직사각형 $ABCD$의 둘레의 길이는 $2(3\\sqrt{2} + 3\\sqrt{5}) = 6\\sqrt{2} + 6\\sqrt{5}$이고,\n넓이는 $3\\sqrt{2} \\times 3\\sqrt{5} = 9\\sqrt{10}$이다.",
    "questionPlan": {
      "status": "COMPOSED",
      "capability": "construction-spike-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/19_금당중_1학기_중간_중3_유사2/q24-problem.plan.json"
    },
    "image": "assets/images/19_금당중_1학기_중간_중3_유사2/q24-problem.svg",
    "imageAlt": "직사각형의 이웃한 두 변 AB와 AD에 대응하는 두 정사각형을 나타낸 그림.",
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "capability": "construction-spike-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/19_금당중_1학기_중간_중3_유사2/q24-solution.plan.json"
    },
    "solutionImage": "assets/images/19_금당중_1학기_중간_중3_유사2/q24-solution.svg",
    "solutionImageAlt": "주어진 두 정사각형의 넓이의 제곱근으로 직사각형의 이웃한 두 변의 길이를 얻는다.",
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정사각형 넓이로부터 무리수 변의 길이를 꺼내 직사각형의 둘레와 넓이를 함께 구하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "각 정사각형 넓이에 근호를 씌워 한 변의 길이를 $a\\sqrt{b}$ 꼴로 정리한다.",
    "decisiveStep": "둘레 $6\\sqrt{2} + 6\\sqrt{5}$, 넓이 $9\\sqrt{10}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TWO_SQ_RECT_PERIM_AREA",
      "templateKey": null,
      "why": "두 정사각형 직사각형"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "정사각형"
          },
          {
            "term": "직사각형"
          }
        ],
        "goal": [
          {
            "term": "둘레와넓이"
          }
        ],
        "method": [
          {
            "term": "근호계산"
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
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "세 다항식의 공통 일차 인수 구하기",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "인수분해"
    ],
    "content": "[서술형 4] 세 다항식 $x^2y - xy^2$, $4x^2 - 4y^2$, $x^2 - 2xy + y^2$에 공통으로 들어 있는 일차 인수 중 $x$의 계수가 $1$인 것을 구하시오. [4점]",
    "choices": [],
    "answer": "$x - y$",
    "solution": "$x^2y - xy^2 = xy(x - y)$,\n$4x^2 - 4y^2 = 4(x + y)(x - y)$,\n$x^2 - 2xy + y^2 = (x - y)^2$이다.\n따라서 세 다항식에 공통으로 들어 있는 일차 인수는 $x - y$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 다항식을 각각 공통인수 묶기, 합차공식, 완전제곱식으로 인수분해해 공통 인수를 찾는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "세 식을 모두 인수분해한 뒤 공통으로 포함된 일차식을 찾는다.",
    "decisiveStep": "세 식 모두 $x - y$를 인수로 가짐을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR_THREE",
      "templateKey": null,
      "why": "세 다항식 공통 인수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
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
  }
];
