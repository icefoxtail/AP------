/* 2021학년도 왕운중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "21_왕운중_1학기_중간_중3_유사2";
window.examDisplayTitle = "21_왕운중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "21_왕운중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/21_왕운중_1학기_중간_중3_기출.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 24,
  totalScore: 100,
  generatedAt: "2026-12-01"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근 성질과 나눗셈·덧셈 혼합 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "사칙연산"
    ],
    "content": "$(-\\sqrt{6})^2 \\div \\sqrt{\\frac{9}{16}} + (-\\sqrt{(-3)^2})$을 계산하면? [3점]",
    "choices": [
      "$11$",
      "$-5$",
      "$5$",
      "$1$",
      "$-11$"
    ],
    "answer": "③",
    "solution": "$(-\\sqrt{6})^2 = 6$, $\\sqrt{\\frac{9}{16}} = \\frac{3}{4}$, $-\\sqrt{(-3)^2} = -|-3| = -3$이다.\n따라서 $6 \\div \\frac{3}{4} + (-3) = 6 \\times \\frac{4}{3} - 3 = 8 - 3 = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 성질로 각 항을 유리수로 정리한 뒤 나눗셈과 덧셈을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 항을 먼저 계산하고 나눗셈을 역수 곱셈으로 고쳐 계산한다.",
    "decisiveStep": "$6 \\times \\frac{4}{3} - 3 = 5$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ARITH",
      "templateKey": null,
      "why": "제곱근 성질 사칙연산"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 항등식에서 미정계수 식 계산",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "미정계수"
    ],
    "content": "상수 $a, b$에 대하여 $x^2 + ax - 30 = (x + b)(x - 5)$일 때, $2a + b$의 값은? [3점]",
    "choices": [
      "$4$",
      "$8$",
      "$6$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$(x + b)(x - 5) = x^2 + (b - 5)x - 5b = x^2 + ax - 30$이므로\n$-5b = -30$에서 $b = 6$이고, $a = b - 5 = 1$이다.\n따라서 $2a + b = 2 \\times 1 + 6 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변을 전개해 상수항과 일차항 계수를 비교하여 $2a+b$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "우변을 전개한 뒤 상수항 $-5b=-30$부터 차례로 구한다.",
    "decisiveStep": "$a=1, b=6$에서 $2a+b=8$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_COEFF_MATCH",
      "templateKey": null,
      "why": "인수분해 항등식 계수"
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
            "term": "항등식"
          }
        ],
        "goal": [
          {
            "term": "식의값"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수로 묶인 다항식의 인수 판별",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "인수판별"
    ],
    "content": "$6x^2y - 18xy^2$의 인수가 아닌 것은? [3점]",
    "choices": [
      "$6$",
      "$xy$",
      "$x - 3y$",
      "$x - 3$",
      "$6x$"
    ],
    "answer": "④",
    "solution": "$6x^2y - 18xy^2 = 6xy(x - 3y)$이므로\n$6, xy, x - 3y, 6x$는 모두 인수이지만 $x - 3$은 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $6xy$로 묶어 인수가 아닌 식을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$6xy(x-3y)$로 인수분해한 뒤 각 선택지의 포함 여부를 확인한다.",
    "decisiveStep": "일차식 인수가 $x-3y$이므로 $x-3$이 인수가 아님을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NOT_A_FACTOR",
      "templateKey": null,
      "why": "공통인수 인수 판별"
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
            "term": "공통인수"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "분수 계수 완전제곱식의 동치식 찾기",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "동치식"
    ],
    "content": "$\\left(-\\frac{1}{2}x - 2\\right)^2$과 전개식이 같은 것은? [4점]",
    "choices": [
      "$\\frac{1}{4}(x - 4)^2$",
      "$-\\frac{1}{4}(x + 4)^2$",
      "$\\frac{1}{4}(x + 2)^2$",
      "$\\frac{1}{4}(x + 4)^2$",
      "$4(x + 1)^2$"
    ],
    "answer": "④",
    "solution": "$-\\frac{1}{2}x - 2 = -\\frac{1}{2}(x + 4)$이므로\n$\\left(-\\frac{1}{2}x - 2\\right)^2 = \\left\\{-\\frac{1}{2}(x + 4)\\right\\}^2 = \\frac{1}{4}(x + 4)^2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 공통인수 $-\\frac{1}{2}$을 묶어 제곱함으로써 동치인 완전제곱식을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$-\\frac{1}{2}$로 묶은 뒤 제곱하여 부호와 계수를 확인한다.",
    "decisiveStep": "$\\left(-\\frac{1}{2}\\right)^2 = \\frac{1}{4}$과 $(x+4)^2$을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EQUIV_FRAC_SQ",
      "templateKey": null,
      "why": "분수 완전제곱식 동치"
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
            "term": "동치식"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "다항식 전개 후 xy 계수 조건으로 상수 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의전개",
      "미정계수"
    ],
    "content": "$(x + 2y)^2 - (ax + y)(x + 4y)$를 전개하여 간단히 하면 $xy$의 계수가 $-5$일 때, 상수 $a$의 값은? [3점]",
    "choices": [
      "$2$",
      "$1$",
      "$3$",
      "$-2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$(x + 2y)^2 = x^2 + 4xy + 4y^2$이고 $(ax + y)(x + 4y) = ax^2 + (4a + 1)xy + 4y^2$이다.\n$xy$의 계수는 $4 - (4a + 1) = 3 - 4a$이므로 $3 - 4a = -5 \\implies 4a = 8 \\implies a = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개식에서 $xy$의 계수만 추출해 일차방정식으로 상수 $a$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "두 식의 $xy$ 항 계수를 각각 구해 뺀 값이 $-5$임을 이용한다.",
    "decisiveStep": "$3 - 4a = -5$에서 $a = 2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_XY_COEFF_SOLVE",
      "templateKey": null,
      "why": "xy 계수 조건 역산"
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
            "term": "상수"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈 공식 전개식 옳은 개수 판별",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt;의 전개식 중 옳은 것은 모두 몇 개인가? [4점]<div class='box'>ㄱ. $(-x + 2)(x + 2) = 4 - x^2$<br>ㄴ. $(-2x + y)^2 = 4x^2 + 4xy + y^2$<br>ㄷ. $(3x - 2y)^2 = 9x^2 - 4y^2$<br>ㄹ. $(x + 5)(x - 2) = x^2 + 3x - 10$<br>ㅁ. $(2x + 3)(3x - 1) = 6x^2 + 7x - 3$</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$4$개",
      "$5$개",
      "$3$개"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $(2 - x)(2 + x) = 4 - x^2$ (옳음)\nㄴ. $(-2x + y)^2 = 4x^2 - 4xy + y^2$ (거짓)\nㄷ. $(3x - 2y)^2 = 9x^2 - 12xy + 4y^2$ (거짓)\nㄹ. $(x + 5)(x - 2) = x^2 + 3x - 10$ (옳음)\nㅁ. $(2x + 3)(3x - 1) = 6x^2 + 7x - 3$ (옳음)\n따라서 옳은 것은 ㄱ, ㄹ, ㅁ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5개 곱셈 공식의 부호와 일차항·중간항 유무를 빠짐없이 검산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 식을 전개해 부호와 계수가 정확한지 확인한다.",
    "decisiveStep": "ㄱ, ㄹ, ㅁ의 $3$개가 옳음을 가려내는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_COUNT",
      "templateKey": null,
      "why": "곱셈 공식 정오 개수"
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
            "term": "개수"
          }
        ],
        "method": [
          {
            "term": "곱셈공식"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "유리수·무리수와 수직선 성질 옳지 않은 개수",
    "category": "제곱근과 실수",
    "tags": [
      "유리수",
      "무리수",
      "수직선"
    ],
    "content": "다음 &lt;보기&gt; 중 옳지 않은 것은 모두 몇 개인가? [4점]<div class='box'>ㄱ. 근호를 사용하여 나타낸 수는 모두 무리수이다.<br>ㄴ. 무한소수는 모두 무리수이다.<br>ㄷ. 순환하지 않는 무한소수는 무리수이다.<br>ㄹ. 수직선은 유리수와 무리수에 대응하는 점으로 완전히 메울 수 있다.</div>",
    "choices": [
      "$0$개",
      "$1$개",
      "$3$개",
      "$2$개",
      "$4$개"
    ],
    "answer": "④",
    "solution": "ㄱ. $\\sqrt{4} = 2$처럼 근호를 써도 유리수인 수가 있다. (거짓)\nㄴ. 무한소수 중 순환소수는 유리수이다. (거짓)\nㄷ. 순환하지 않는 무한소수는 무리수이다. (참)\nㄹ. 수직선은 실수(유리수+무리수)에 대응하는 점으로 완전히 메울 수 있다. (참)\n따라서 옳지 않은 것은 ㄱ, ㄴ의 $2$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수의 분류와 수직선 완비성에 관한 개념 진술 중 거짓인 개수를 세는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근호 기호와 무한소수에 대한 반례($\\sqrt{4}$, 순환소수)를 떠올려 판별한다.",
    "decisiveStep": "ㄱ, ㄴ의 $2$개가 옳지 않음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_PROP_FALSE_COUNT",
      "templateKey": null,
      "why": "실수 성질 거짓 개수"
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
            "term": "거짓개수"
          }
        ],
        "method": [
          {
            "term": "유리수무리수"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "유리수 개수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "유리수",
      "무리수",
      "개수판별"
    ],
    "content": "다음 중 유리수는 모두 몇 개인가? [4점]<div class='box'>$-5,\\quad \\frac{2}{7},\\quad \\sqrt{0.25},\\quad -3 + \\sqrt{0.09},\\quad -\\frac{1}{\\sqrt{5}},\\quad \\frac{\\pi}{3},\\quad \\sqrt{\\frac{16}{49}},\\quad 0.\\dot{9},\\quad \\sqrt{\\frac{12}{27}}$</div>",
    "choices": [
      "$4$개",
      "$5$개",
      "$6$개",
      "$8$개",
      "$7$개"
    ],
    "answer": "⑤",
    "solution": "$-5$, $\\frac{2}{7}$, $\\sqrt{0.25} = 0.5$, $-3 + \\sqrt{0.09} = -2.7$, $\\sqrt{\\frac{16}{49}} = \\frac{4}{7}$, $0.\\dot{9} = 1$, $\\sqrt{\\frac{12}{27}} = \\sqrt{\\frac{4}{9}} = \\frac{2}{3}$은 모두 유리수이다.\n반면 $-\\frac{1}{\\sqrt{5}}$, $\\frac{\\pi}{3}$는 무리수이다.\n따라서 유리수는 모두 $7$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "약분 후 제곱수가 되는 $\\sqrt{\\frac{12}{27}}$와 $0.\\dot{9}=1$을 포함해 유리수를 정확히 세는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근호 안 분수를 기약분수로 약분한 뒤 근호가 벗겨지는지 확인한다.",
    "decisiveStep": "$\\sqrt{\\frac{12}{27}} = \\frac{2}{3}$이 유리수임을 확인해 총 $7$개를 세는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_COUNT",
      "templateKey": null,
      "why": "유리수 개수 판별"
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
            "term": "유리수개수"
          }
        ],
        "method": [
          {
            "term": "유리수판별"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 근삿값의 소수점 이동 정오 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의값",
      "소수점이동"
    ],
    "content": "$\\sqrt{4.7} \\approx 2.168$, $\\sqrt{47} \\approx 6.856$일 때, 주어진 값으로 구한 근삿값 중 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{4700} \\approx 21.68$",
      "$\\sqrt{470} \\approx 68.56$",
      "$\\sqrt{0.47} \\approx 2.168$",
      "$\\sqrt{0.0047} \\approx 0.06856$",
      "$\\sqrt{0.047} \\approx 0.6856$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{4700} = 10\\sqrt{47} \\approx 68.56$, $\\sqrt{470} = 10\\sqrt{4.7} \\approx 21.68$,\n$\\sqrt{0.47} = \\frac{\\sqrt{47}}{10} \\approx 0.6856$, $\\sqrt{0.047} = \\frac{\\sqrt{4.7}}{10} \\approx 0.2168$,\n$\\sqrt{0.0047} = \\frac{\\sqrt{47}}{100} \\approx 0.06856$이다.\n따라서 옳은 것은 $\\sqrt{0.0047} \\approx 0.06856$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$10$의 짝수 거듭제곱을 분리하여 알맞은 기준 제곱근과 소수점 위치를 매칭하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 수의 소수점을 $2$칸씩 이동시켜 $4.7$ 또는 $47$ 중 어느 쪽으로 바뀌는지 확인한다.",
    "decisiveStep": "$0.0047 = \\frac{47}{10000}$이므로 $\\frac{6.856}{100} = 0.06856$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SHIFT_TF",
      "templateKey": null,
      "why": "소수점 이동 정오 판별"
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
            "term": "제곱근값"
          }
        ],
        "goal": [
          {
            "term": "옳은식"
          }
        ],
        "method": [
          {
            "term": "소수점이동"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "분수 제곱근 부등식을 만족하는 자연수 개수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근부등식",
      "자연수개수"
    ],
    "content": "부등식 $5 \\le \\frac{\\sqrt{3(n + 1)}}{2} < 6$을 만족시키는 자연수 $n$은 모두 몇 개인가? [4점]",
    "choices": [
      "$12$개",
      "$14$개",
      "$13$개",
      "$15$개",
      "$16$개"
    ],
    "answer": "②",
    "solution": "각 변에 $2$를 곱하면 $10 \\le \\sqrt{3(n + 1)} < 12$이다.\n각 변이 양수이므로 제곱하면 $100 \\le 3n + 3 < 144 \\implies 97 \\le 3n < 141$이다.\n$3$으로 나누면 $\\frac{97}{3} \\le n < 47$, 즉 $32.33\\cdots \\le n < 47$이므로\n자연수 $n$은 $33, 34, \\dots, 46$의 $46 - 33 + 1 = 14$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 $2$를 먼저 곱한 뒤 제곱하여 일차부등식의 자연수 해 개수를 세는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "양변에 $2$를 곱하고 제곱해 $n$의 부등식 범위를 구한다.",
    "decisiveStep": "$32.33\\cdots \\le n < 47$에서 등호 포함 여부에 주의해 $14$개를 세는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FRAC_SQRT_INEQ_CNT",
      "templateKey": null,
      "why": "분수 제곱근 부등식 개수"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부등식"
          }
        ],
        "goal": [
          {
            "term": "자연수개수"
          }
        ],
        "method": [
          {
            "term": "제곱근부등식"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "공통부분 치환을 이용한 삼항식 합차 전개",
    "category": "다항식의 곱셈",
    "tags": [
      "치환전개",
      "합차공식"
    ],
    "content": "$(2x - y - 3)(2x - y + 3)$을 전개하면? [4점]",
    "choices": [
      "$4x^2 + 4xy + y^2 - 9$",
      "$4x^2 - 4xy - y^2 - 9$",
      "$4x^2 - 4xy + y^2 + 9$",
      "$4x^2 - 2xy + y^2 - 9$",
      "$4x^2 - 4xy + y^2 - 9$"
    ],
    "answer": "⑤",
    "solution": "$(2x - y - 3)(2x - y + 3) = (2x - y)^2 - 3^2 = 4x^2 - 4xy + y^2 - 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2x-y$를 묶어 합차공식과 완전제곱식을 연달아 적용하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(2x-y)$를 한 덩어리로 보고 합차공식을 먼저 적용한다.",
    "decisiveStep": "$(2x-y)^2 - 9 = 4x^2 - 4xy + y^2 - 9$를 전개하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SUBST_DIFF_SQ",
      "templateKey": null,
      "why": "치환 합차공식 전개"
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
            "term": "삼항식"
          }
        ],
        "goal": [
          {
            "term": "전개"
          }
        ],
        "method": [
          {
            "term": "치환"
          },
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "도형의 길이와 넓이 중 무리수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "무리수",
      "도형활용",
      "보기조합"
    ],
    "content": "다음 &lt;보기&gt; 중 그 값이 무리수인 것만을 있는 대로 고른 것은? [4점]<div class='box'>ㄱ. 가로의 길이가 $5$, 세로의 길이가 $12$인 직사각형의 대각선의 길이<br>ㄴ. 반지름의 길이가 $\\sqrt{3}$인 원의 넓이<br>ㄷ. 넓이가 $\\frac{25}{36}$인 정사각형의 한 변의 길이<br>ㄹ. 한 변의 길이가 $8$인 정삼각형의 높이</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "ㄱ. $\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$ (유리수)\nㄴ. $\\pi \\times (\\sqrt{3})^2 = 3\\pi$ (무리수)\nㄷ. $\\sqrt{\\frac{25}{36}} = \\frac{5}{6}$ (유리수)\nㄹ. $\\frac{\\sqrt{3}}{2} \\times 8 = 4\\sqrt{3}$ (무리수)\n따라서 무리수인 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기하 공식(피타고라스 정리, 원의 넓이, 정삼각형 높이)으로 값을 구한 뒤 유리수·무리수를 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 도형의 길이 또는 넓이를 계산해 $\\pi$나 근호가 남는지 확인한다.",
    "decisiveStep": "ㄴ($3\\pi$)과 ㄹ($4\\sqrt{3}$)이 무리수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_GEOM_IRRATIONAL",
      "templateKey": null,
      "why": "도형 값 무리수 판별"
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
            "term": "도형"
          }
        ],
        "goal": [
          {
            "term": "무리수"
          }
        ],
        "method": [
          {
            "term": "피타고라스"
          },
          {
            "term": "유리수판별"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근 곱셈·나눗셈 혼합 계산 계수 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근곱셈나눗셈",
      "부호판별"
    ],
    "content": "$-\\frac{2}{\\sqrt{3}} \\times (-\\sqrt{45}) \\div \\frac{5\\sqrt{24}}{\\sqrt{72}} = k\\sqrt{a}$일 때, 유리수 $k$의 값은? (단, $a$는 소수이다.) [4점]",
    "choices": [
      "$\\frac{6}{5}$",
      "$\\frac{3}{5}$",
      "$\\frac{2}{5}$",
      "$-\\frac{6}{5}$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$\\frac{5\\sqrt{24}}{\\sqrt{72}} = 5\\sqrt{\\frac{24}{72}} = 5\\sqrt{\\frac{1}{3}} = \\frac{5}{\\sqrt{3}}$이다.\n따라서 주어진 식은\n$-\\frac{2}{\\sqrt{3}} \\times (-3\\sqrt{5}) \\times \\frac{\\sqrt{3}}{5} = \\frac{6\\sqrt{5}}{5}$이다.\n$a$가 소수이므로 $a = 5$이고 $k = \\frac{6}{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 부호의 곱셈과 분수 제곱근의 약분·역수 나눗셈을 정확히 처리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "나누는 식을 먼저 약분한 뒤 역수의 곱셈으로 바꾸어 약분한다.",
    "decisiveStep": "$-\\frac{2}{\\sqrt{3}} \\times (-3\\sqrt{5}) \\times \\frac{\\sqrt{3}}{5} = \\frac{6}{5}\\sqrt{5}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIX_COEFF",
      "templateKey": null,
      "why": "혼합연산 계수 구하기"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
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
            "term": "약분"
          },
          {
            "term": "곱셈나눗셈"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 조건을 만족하지 않는 계수 쌍 찾기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "$x^2 + mx + n$이 완전제곱식이 되도록 하는 $m, n$의 값이 아닌 것은? [4점]",
    "choices": [
      "$m = -6,\\; n = 9$",
      "$m = -\\frac{2}{5},\\; n = \\frac{4}{25}$",
      "$m = 12,\\; n = 36$",
      "$m = -1,\\; n = \\frac{1}{4}$",
      "$m = \\frac{4}{3},\\; n = \\frac{4}{9}$"
    ],
    "answer": "②",
    "solution": "$x^2 + mx + n$이 완전제곱식이 되려면 $n = \\left(\\frac{m}{2}\\right)^2$이어야 한다.\n$m = -\\frac{2}{5}$일 때 $\\left(\\frac{m}{2}\\right)^2 = \\left(-\\frac{1}{5}\\right)^2 = \\frac{1}{25} \\neq \\frac{4}{25}$이다.\n나머지 네 쌍은 모두 $n = \\left(\\frac{m}{2}\\right)^2$을 만족한다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수에서 절반의 제곱 공식을 정확히 적용해 성립하지 않는 쌍을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 보기에서 $\\left(\\frac{m}{2}\\right)^2 = n$이 성립하는지 확인한다.",
    "decisiveStep": "$m = -\\frac{2}{5}$일 때 $n = \\frac{1}{25}$이어야 함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_NOT_PAIR",
      "templateKey": null,
      "why": "완전제곱식 조건 판별"
    },
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_CONDITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "완전제곱식"
          }
        ],
        "goal": [
          {
            "term": "아닌쌍"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합과 차가 주어졌을 때 인수분해를 이용한 식의 값",
    "category": "인수분해",
    "tags": [
      "인수분해활용",
      "식의값"
    ],
    "content": "$x + y = 7$, $x - y = 3$일 때, $x^2 - y^2 - 6x + 6y$의 값은? [4점]",
    "choices": [
      "$6$",
      "$9$",
      "$3$",
      "$21$",
      "$39$"
    ],
    "answer": "③",
    "solution": "식을 인수분해하면\n$x^2 - y^2 - 6x + 6y = (x + y)(x - y) - 6(x - y) = (x - y)(x + y - 6)$이다.\n$x + y = 7$, $x - y = 3$을 대입하면 $3 \\times (7 - 6) = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식과 공통인수 묶기로 식을 인수분해한 뒤 주어진 합·차를 대입하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x+y)(x-y) - 6(x-y)$에서 $(x-y)$로 묶어 대입한다.",
    "decisiveStep": "$(x-y)(x+y-6) = 3 \\times 1 = 3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_SUB_EVAL",
      "templateKey": null,
      "why": "인수분해 후 대입"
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
            "term": "합과차"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          },
          {
            "term": "공통인수"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "제곱 비교를 이용한 두 제곱근 합의 대소 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "제곱비교"
    ],
    "content": "다음 중 두 수의 대소 관계가 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{5} + \\sqrt{7} > \\sqrt{24}$",
      "$\\sqrt{3} + \\sqrt{11} > \\sqrt{27}$",
      "$\\sqrt{8} + \\sqrt{2} < \\sqrt{17}$",
      "$\\sqrt{5} + \\sqrt{6} > \\sqrt{22}$",
      "$\\sqrt{6} + \\sqrt{7} > \\sqrt{25}$"
    ],
    "answer": "⑤",
    "solution": "양수인 두 수의 크기는 각각 제곱하여 비교한다.\n$(\\sqrt{6} + \\sqrt{7})^2 = 13 + 2\\sqrt{42} > 13 + 2 \\times 6 = 25 = (\\sqrt{25})^2$이므로 $\\sqrt{6} + \\sqrt{7} > \\sqrt{25}$이다. (옳음)\n나머지 보기는 각각 제곱하면 $12+2\\sqrt{35}<24$, $14+2\\sqrt{33}<27$, $18>17$, $11+2\\sqrt{30}<22$이므로 모두 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 양수의 합의 제곱 $(a+b)^2$과 우변의 제곱을 비교해 대소를 가리는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "각 부등식의 양변을 제곱한 뒤 근호 항을 비교한다.",
    "decisiveStep": "$(\\sqrt{6}+\\sqrt{7})^2 = 13+2\\sqrt{42} > 25$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SURD_SUM_SQ_CMP",
      "templateKey": null,
      "why": "제곱근 합 제곱 비교"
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
            "term": "무리수합"
          }
        ],
        "goal": [
          {
            "term": "대소비교"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "여섯 실수의 크기 비교와 제곱 차 계산",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "크기비교"
    ],
    "content": "다음 여섯 개의 수 중 두 번째로 큰 수를 $a$, 세 번째로 작은 수를 $b$라 할 때, $a^2 - b^2$의 값은? [4점]<div class='box'>$\\sqrt{7},\\quad -\\sqrt{\\frac{16}{9}},\\quad -\\sqrt{5},\\quad \\frac{5}{2},\\quad -\\sqrt{\\frac{7}{2}},\\quad \\sqrt{\\frac{15}{2}}$</div>",
    "choices": [
      "$\\frac{47}{9}$",
      "$\\frac{7}{2}$",
      "$2$",
      "$\\frac{17}{4}$",
      "$\\frac{79}{9}$"
    ],
    "answer": "①",
    "solution": "양수인 세 수를 비교하면 $\\frac{5}{2} = \\sqrt{\\frac{25}{4}} = \\sqrt{6.25} < \\sqrt{7} < \\sqrt{7.5} = \\sqrt{\\frac{15}{2}}$이므로\n두 번째로 큰 수는 $a = \\sqrt{7}$이다.\n음수인 세 수를 비교하면 $-\\sqrt{5} < -\\sqrt{\\frac{7}{2}} = -\\sqrt{3.5} < -\\sqrt{\\frac{16}{9}}$이므로\n세 번째로 작은 수는 $b = -\\sqrt{\\frac{16}{9}} = -\\frac{4}{3}$이다.\n따라서 $a^2 - b^2 = 7 - \\frac{16}{9} = \\frac{47}{9}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 3개와 음수 3개를 나누어 대소를 정밀 비교한 뒤 제곱 차를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "양수와 음수로 그룹을 나눈 뒤 모두 근호 안의 수로 고쳐 크기를 비교한다.",
    "decisiveStep": "$a=\\sqrt{7}$, $b=-\\frac{4}{3}$을 찾아 $7 - \\frac{16}{9} = \\frac{47}{9}$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SIX_REAL_ORDER_DIFF",
      "templateKey": null,
      "why": "여섯 실수 순서 제곱 차"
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
            "term": "제곱차"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "전개 후 완전제곱식이 되기 위한 상수 구하기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "$(3x - 1)(3x + 5) + k$가 완전제곱식이 되도록 하는 상수 $k$의 값은? [4점]",
    "choices": [
      "$9$",
      "$-9$",
      "$4$",
      "$-4$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$(3x - 1)(3x + 5) + k = 9x^2 + 12x - 5 + k$이다.\n$9x^2 + 12x + (-5 + k) = (3x)^2 + 2 \\cdot 3x \\cdot 2 + (-5 + k) = (3x + 2)^2$이어야 하므로\n$-5 + k = 2^2 = 4 \\implies k = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식을 전개한 뒤 $(3x+2)^2$의 상수항 조건과 비교해 $k$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "전개식의 이차항과 일차항으로 $(3x+2)^2$ 형태를 맞추어 상수항을 구한다.",
    "decisiveStep": "$-5 + k = 4$에서 $k = 9$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_PERFECT_SQ_K",
      "templateKey": null,
      "why": "전개식 완전제곱식 상수"
    },
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_CONDITION"
    ],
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
            "term": "상수"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "구간별 완전제곱식 제곱근의 절댓값 분류",
    "category": "제곱근과 실수",
    "tags": [
      "완전제곱식",
      "절댓값",
      "구간분류"
    ],
    "content": "$A = 2\\sqrt{x^2 - 6x + 9} + \\sqrt{x^2 + 2x + 1}$일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [5점]<div class='box'>ㄱ. $x < -1$이면 $A = -3x + 5$<br>ㄴ. $-1 < x < 3$이면 $A = 3x + 5$<br>ㄷ. $x > 3$이면 $A = 3x - 5$</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$A = 2\\sqrt{(x - 3)^2} + \\sqrt{(x + 1)^2} = 2|x - 3| + |x + 1|$이다.\nㄱ. $x < -1$이면 $x - 3 < 0$, $x + 1 < 0$이므로 $A = 2(3 - x) - (x + 1) = -3x + 5$이다. (옳음)\nㄴ. $-1 < x < 3$이면 $x - 3 < 0$, $x + 1 > 0$이므로 $A = 2(3 - x) + (x + 1) = -x + 7 \\neq 3x + 5$이다. (거짓)\nㄷ. $x > 3$이면 $x - 3 > 0$, $x + 1 > 0$이므로 $A = 2(x - 3) + (x + 1) = 3x - 5$이다. (옳음)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식을 완전제곱식으로 고친 뒤 $x=-1, 3$을 경계로 세 구간을 나누어 식을 정리하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$A = 2|x-3| + |x+1|$로 정리한 뒤 각 구간에서 절댓값 내부의 부호를 판정한다.",
    "decisiveStep": "세 구간을 각각 계산해 ㄴ이 $-x+7$임을 가려내는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PIECEWISE_RADICAL_ABS",
      "templateKey": null,
      "why": "구간별 제곱근 절댓값"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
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
            "term": "옳은보기"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          },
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "단답형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "원기둥의 부피와 겉넓이 비율 유리화 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "원기둥",
      "부피와겉넓이",
      "분모의유리화"
    ],
    "content": "[단답형 1] 밑면의 반지름의 길이가 $\\sqrt{6}\\,\\mathrm{cm}$, 높이가 $2\\sqrt{5}\\,\\mathrm{cm}$인 원기둥의 부피를 $A\\,\\mathrm{cm}^3$, 겉넓이를 $B\\,\\mathrm{cm}^2$라 할 때, $\\frac{B}{A} = a\\sqrt{6} + b\\sqrt{5}$이다. 이때 두 유리수 $a, b$에 대하여 $a + b$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$\\frac{8}{15}$",
    "solution": "원기둥의 부피는 $A = \\pi(\\sqrt{6})^2(2\\sqrt{5}) = 12\\sqrt{5}\\pi\\,(\\mathrm{cm}^3)$이고,\n겉넓이는 $B = 2\\pi(\\sqrt{6})^2 + 2\\pi(\\sqrt{6})(2\\sqrt{5}) = (12 + 4\\sqrt{30})\\pi\\,(\\mathrm{cm}^2)$이다.\n따라서 $\\frac{B}{A} = \\frac{12 + 4\\sqrt{30}}{12\\sqrt{5}} = \\frac{1}{\\sqrt{5}} + \\frac{\\sqrt{6}}{3} = \\frac{1}{3}\\sqrt{6} + \\frac{1}{5}\\sqrt{5}$이다.\n$a = \\frac{1}{3}$, $b = \\frac{1}{5}$이므로 $a + b = \\frac{1}{3} + \\frac{1}{5} = \\frac{8}{15}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "밑면 반지름 √6 cm, 높이 2√5 cm인 원기둥 겨냥도 작도",
      "spec": "원기둥 밑면 반지름 √6 cm, 높이 2√5 cm 치수 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "부피 A=12√5π, 겉넓이 B=(12+4√30)π 도식",
      "spec": "원기둥 전개도 또는 겉넓이 식 표기."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원기둥의 부피와 겉넓이를 $\\pi$와 근호로 구한 뒤 분수식을 유리화해 두 무리수 계수를 분리하는 발전 단답형이다.",
    "level": "상",
    "primaryMethod": "부피 $A$와 겉넓이 $B$를 식으로 나타낸 뒤 $\\pi$를 약분하고 각 항을 유리화한다.",
    "decisiveStep": "$\\frac{12 + 4\\sqrt{30}}{12\\sqrt{5}} = \\frac{1}{3}\\sqrt{6} + \\frac{1}{5}\\sqrt{5}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CYLINDER_VOL_SURF_RATIO",
      "templateKey": null,
      "why": "원기둥 겉넓이·부피 비"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_GEOMETRY",
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "원기둥"
          }
        ],
        "goal": [
          {
            "term": "계수합"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "단답형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "대소 비교 기호 연산과 제곱근 곱셈",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "새연산정의"
    ],
    "content": "[단답형 2] 두 실수 $a, b$에 대하여 $a \\odot b$는 $a, b$ 중 크지 않은 수가 아닌 큰 수($a>b$이면 $a$, $a<b$이면 $b$), $a * b$는 두 수 중 작은 수($a<b$이면 $a$, $a>b$이면 $b$)라 하자. $(4\\sqrt{5} \\odot 3\\sqrt{10}) \\times \\{(-5\\sqrt{6}) * (-6\\sqrt{3})\\}$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$-30\\sqrt{15}$",
    "solution": "$4\\sqrt{5} = \\sqrt{80} < \\sqrt{90} = 3\\sqrt{10}$이므로 $4\\sqrt{5} \\odot 3\\sqrt{10} = 3\\sqrt{10}$이다.\n또 $5\\sqrt{6} = \\sqrt{150} > \\sqrt{108} = 6\\sqrt{3}$이므로 $-5\\sqrt{6} < -6\\sqrt{3}$이고, $(-5\\sqrt{6}) * (-6\\sqrt{3}) = -5\\sqrt{6}$이다.\n따라서 $(3\\sqrt{10}) \\times (-5\\sqrt{6}) = -15\\sqrt{60} = -30\\sqrt{15}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수와 음수 무리수의 대소를 각각 비교해 정의된 연산 값을 구한 뒤 곱하는 중급 단답형이다.",
    "level": "중",
    "primaryMethod": "근호 안으로 계수를 넣어 대소를 비교한 뒤 두 값을 곱한다.",
    "decisiveStep": "$-5\\sqrt{6} < -6\\sqrt{3}$을 판별해 $(3\\sqrt{10})(-5\\sqrt{6}) = -30\\sqrt{15}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MIN_MAX_OP_RADICAL",
      "templateKey": null,
      "why": "대소 연산 제곱근 곱"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY",
      "CC_RADICAL_MULTIPLICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "곱"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 공식을 이용한 큰 수의 계산 합",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "공통인수",
      "수의계산"
    ],
    "content": "[서술형 1] 인수분해 공식을 이용하여 $A + B$의 값을 구하시오. [6점]<div class='box'>$A = \\frac{995 \\times 991 + 995 \\times 6}{996^2 - 1},\\qquad B = \\sqrt{2026 \\times 2024 + 1}$</div>",
    "choices": [],
    "answer": "$2026$",
    "solution": "$A = \\frac{995 \\times (991 + 6)}{(996 - 1)(996 + 1)} = \\frac{995 \\times 997}{995 \\times 997} = 1$이다.\n$B = \\sqrt{(2025 + 1)(2025 - 1) + 1} = \\sqrt{2025^2 - 1 + 1} = \\sqrt{2025^2} = 2025$이다.\n따라서 $A + B = 1 + 2025 = 2026$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 묶기와 합차공식으로 $A, B$를 각각 간단히 계산해 합산하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$A$는 분자 공통인수와 분모 합차공식으로 약분하고, $B$는 $2025$를 기준으로 합차공식을 쓴다.",
    "decisiveStep": "$A=1, B=2025$를 구해 $A+B=2026$을 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_FACTOR_TWO_PARTS",
      "templateKey": null,
      "why": "인수분해 수 계산 합"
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
            "term": "자연수식"
          }
        ],
        "goal": [
          {
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "공통인수"
          },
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "세 무리수 식의 대소 비교 서술형",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "차의부호"
    ],
    "content": "[서술형 2] 세 수 $A = 3\\sqrt{2} - 2$, $B = 5 - 2\\sqrt{2}$, $C = 5 - \\sqrt{11}$의 대소를 비교하시오. [7점]",
    "choices": [],
    "answer": "$C < B < A$",
    "solution": "먼저 $B$와 $C$를 비교하면 $2\\sqrt{2} = \\sqrt{8} < \\sqrt{11}$이므로 $-2\\sqrt{2} > -\\sqrt{11}$, 즉 $5 - 2\\sqrt{2} > 5 - \\sqrt{11}$에서 $C < B$이다.\n다음으로 $A$와 $B$의 차를 구하면 $A - B = (3\\sqrt{2} - 2) - (5 - 2\\sqrt{2}) = 5\\sqrt{2} - 7 = \\sqrt{50} - \\sqrt{49} > 0$이므로 $B < A$이다.\n따라서 $C < B < A$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통 항 소거와 두 수의 차의 부호를 결합해 세 수의 대소를 엄밀히 서술하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$B, C$는 공통 항 $5$를 빼서 비교하고, $A, B$는 $A-B$의 부호로 비교한다.",
    "decisiveStep": "$A - B = \\sqrt{50} - \\sqrt{49} > 0$을 보여 $C < B < A$를 확정하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_SURD_ESSAY",
      "templateKey": null,
      "why": "세 무리수 대소 서술형"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "대소비교"
          }
        ],
        "method": [
          {
            "term": "차의부호"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분모 유리화 후 인수분해를 이용한 식의 값",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "인수분해"
    ],
    "content": "[서술형 3] $x = \\frac{2}{\\sqrt{7} + \\sqrt{5}}$, $y = \\frac{4}{\\sqrt{7} - \\sqrt{5}}$일 때, $x^2y - xy^2$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "$-4\\sqrt{7} - 12\\sqrt{5}$",
    "solution": "분모를 각각 유리화하면\n$x = \\frac{2(\\sqrt{7} - \\sqrt{5})}{7 - 5} = \\sqrt{7} - \\sqrt{5}$,\n$y = \\frac{4(\\sqrt{7} + \\sqrt{5})}{7 - 5} = 2(\\sqrt{7} + \\sqrt{5}) = 2\\sqrt{7} + 2\\sqrt{5}$이다.\n그러므로 $xy = 2(\\sqrt{7} - \\sqrt{5})(\\sqrt{7} + \\sqrt{5}) = 2(7 - 5) = 4$이고,\n$x - y = (\\sqrt{7} - \\sqrt{5}) - (2\\sqrt{7} + 2\\sqrt{5}) = -\\sqrt{7} - 3\\sqrt{5}$이다.\n따라서 $x^2y - xy^2 = xy(x - y) = 4(-\\sqrt{7} - 3\\sqrt{5}) = -4\\sqrt{7} - 12\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 유리화 후 $xy(x-y)$로 인수분해하여 곱과 차를 대입하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$x, y$를 유리화한 뒤 $x^2y-xy^2 = xy(x-y)$로 인수분해해 대입한다.",
    "decisiveStep": "$xy = 4$와 $x - y = -\\sqrt{7} - 3\\sqrt{5}$를 곱해 $-4\\sqrt{7} - 12\\sqrt{5}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_FACTOR_VAL",
      "templateKey": null,
      "why": "유리화 후 인수분해 대입"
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
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "분모의유리화"
          },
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
