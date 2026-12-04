/* 2024학년도 삼산중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "24_삼산중_1학기_중간_중3_유사2";
window.examDisplayTitle = "24_삼산중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "24_삼산중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/24_삼산중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 24,
  totalScore: 100,
  generatedAt: "2026-11-28"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 뜻과 개수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "양의제곱근",
      "음의제곱근"
    ],
    "content": "다음 중 옳은 것은?",
    "choices": [
      "$\\sqrt{49} = -7$이다.",
      "$81$의 제곱근은 $\\pm 9$이다.",
      "$0$의 제곱근은 없다.",
      "$121$의 제곱근은 $11$이다.",
      "음수의 제곱근은 $2$개이다."
    ],
    "answer": "②",
    "solution": "① $\\sqrt{49} = 7$이다.\n② $9^2 = 81$, $(-9)^2 = 81$이므로 $81$의 제곱근은 $\\pm 9$이다. (참)\n③ $0$의 제곱근은 $0$으로 $1$개 있다.\n④ $121$의 제곱근은 $\\pm 11$이다.\n⑤ 음수의 제곱근은 실수 범위에서 존재하지 않는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 정의 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "명제 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수·0·음수의 제곱근 개수와 기호의 의미를 판별한다.",
    "level": "하",
    "primaryMethod": "각 선지의 제곱근 표현이 정의에 맞는지 확인한다.",
    "decisiveStep": "$81$의 제곱근이 양수와 음수 $\\pm 9$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF",
      "templateKey": null,
      "why": "제곱근 뜻 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "참"
          }
        ],
        "method": [
          {
            "term": "정의"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 근삿값 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "근사값",
      "반올림"
    ],
    "content": "다음 중 제곱근의 근삿값을 소수 넷째 자리에서 반올림하여 소수 셋째 자리까지 나타낸 것으로 옳지 않은 것은?",
    "choices": [
      "$\\sqrt{7.1} = 2.665$",
      "$\\sqrt{7.2} = 2.689$",
      "$\\sqrt{7.3} = 2.702$",
      "$\\sqrt{7.4} = 2.720$",
      "$\\sqrt{7.5} = 2.739$"
    ],
    "answer": "②",
    "solution": "① $2.6645^2 < 7.1 < 2.6655^2$이므로 $\\sqrt{7.1} \\approx 2.665$ (참)\n② $2.683^2 = 7.198489$, $2.684^2 = 7.203856$이므로 $\\sqrt{7.2} \\approx 2.683$이다. ($2.689^2 = 7.230721$이므로 거짓)\n③ $2.7015^2 < 7.3 < 2.7025^2$이므로 $\\sqrt{7.3} \\approx 2.702$ (참)\n④ $2.7195^2 < 7.4 < 2.7205^2$이므로 $\\sqrt{7.4} \\approx 2.720$ (참)\n⑤ $2.7385^2 < 7.5 < 2.7395^2$이므로 $\\sqrt{7.5} \\approx 2.739$ (참)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 근사값 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 소수를 제곱하여 근호 안의 수와 일치하는지 확인한다.",
    "level": "하",
    "primaryMethod": "각 보기의 근사값을 제곱해 근호 안의 수와의 오차를 점검한다.",
    "decisiveStep": "$2.689^2 = 7.230721$로 $7.2$와 큰 차이가 남을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_ERR",
      "templateKey": null,
      "why": "제곱근 근사값 오류 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "거짓"
          }
        ],
        "method": [
          {
            "term": "근사값"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈공식 전개",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "전개"
    ],
    "content": "다음 중 옳게 전개된 식은?",
    "choices": [
      "$(x + 5)^2 = x^2 + 5x + 25$",
      "$(5x + 2)(5x - 2) = 5x^2 - 4$",
      "$(x + 6)(x + 2) = x^2 + 6x + 12$",
      "$(4x - 3)^2 = 16x^2 - 24x + 9$",
      "$-4y(2x^2 + 3y) = -8x^2y - 7y^2$"
    ],
    "answer": "④",
    "solution": "① $(x + 5)^2 = x^2 + 10x + 25$\n② $(5x + 2)(5x - 2) = 25x^2 - 4$\n③ $(x + 6)(x + 2) = x^2 + 8x + 12$\n④ $(4x - 3)^2 = 16x^2 - 24x + 9$ (참)\n⑤ $-4y(2x^2 + 3y) = -8x^2y - 12y^2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "전개식 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본 곱셈공식과 분배법칙을 적용해 옳게 전개된 식을 찾는다.",
    "level": "하",
    "primaryMethod": "다섯 식을 각각 전개하여 계수를 비교한다.",
    "decisiveStep": "$(4x-3)^2 = 16x^2 - 24x + 9$의 일차항 계수 $-24$를 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_EXPAND",
      "templateKey": null,
      "why": "곱셈공식 전개 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "참"
          }
        ],
        "method": [
          {
            "term": "곱셈공식"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "완전제곱식 변형과 식의 값",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "식의값"
    ],
    "content": "$x + y = -4$일 때, $x^2 + 2xy + y^2 - 7$의 값은?",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "①",
    "solution": "$x^2 + 2xy + y^2 - 7 = (x + y)^2 - 7$\n$x + y = -4$를 대입하면 $(-4)^2 - 7 = 16 - 7 = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "식의 값 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2+2xy+y^2=(x+y)^2$으로 묶어 $-4$를 대입한다.",
    "level": "하",
    "primaryMethod": "완전제곱식으로 정리한 뒤 $x+y=-4$를 대입한다.",
    "decisiveStep": "$(-4)^2 = 16$에서 $7$을 빼어 $9$를 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQ_SUM_SUB",
      "templateKey": null,
      "why": "완전제곱식 대입 식의 값"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "식의 값",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
          },
          {
            "term": "대입"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "부호 조건과 제곱근 식 정리",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "부호판별",
      "식의간단히"
    ],
    "content": "$\\sqrt{a^2} = a$, $\\sqrt{b^2} = -b$ ($a > 0, b < 0$)일 때, $\\sqrt{(-4a)^2} - \\sqrt{49a^2} + \\sqrt{25b^2}$을 간단히 하면?",
    "choices": [
      "$3a - 5b$",
      "$3a + 5b$",
      "$-11a + 5b$",
      "$-3a + 5b$",
      "$-3a - 5b$"
    ],
    "answer": "⑤",
    "solution": "$a > 0, b < 0$이므로 $-4a < 0$, $7a > 0$, $5b < 0$이다.\n따라서 $\\sqrt{(-4a)^2} = -(-4a) = 4a$, $\\sqrt{49a^2} = 7a$, $\\sqrt{25b^2} = -5b$이다.\n구하는 식은 $4a - 7a + (-5b) = -3a - 5b$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판별 근호 정리 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 확인만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a>0, b<0$에서 각 근호 안 밑의 부호를 판정해 동류항을 정리한다.",
    "level": "중",
    "primaryMethod": "$-4a<0, 7a>0, 5b<0$의 부호에 맞게 근호를 벗긴다.",
    "decisiveStep": "$\\sqrt{25b^2} = -5b$로 음수 부호를 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SIGN_THREE",
      "templateKey": null,
      "why": "부호 조건 근호 세 항 정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "식 간단히",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "식"
          }
        ],
        "method": [
          {
            "term": "부호판별"
          }
        ],
        "condition": [
          {
            "term": "부등식"
          }
        ]
      },
      "steps": []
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수의 조밀성과 수직선",
    "category": "제곱근과 실수",
    "tags": [
      "실수",
      "수직선",
      "무리수",
      "유리수"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$\\frac{1}{5}$과 $1$ 사이에는 무수히 많은 무리수가 있다.",
      "$\\sqrt{2}$와 $\\sqrt{3}$ 사이에는 무수히 많은 유리수가 있다.",
      "수직선은 유리수와 무리수에 대응하는 점들로 완전히 메워진다.",
      "$\\frac{3}{4}$과 $\\frac{4}{5}$ 사이에는 유한개의 무리수만 존재한다.",
      "모든 무리수는 각각 수직선 위의 한 점에 대응시킬 수 있다."
    ],
    "answer": "④",
    "solution": "서로 다른 두 실수 사이에는 무수히 많은 유리수와 무수히 많은 무리수가 존재한다.\n따라서 ④ '$\\frac{3}{4}$과 $\\frac{4}{5}$ 사이에는 유한개의 무리수만 존재한다.'는 거짓이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수의 성질 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "명제 판별만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 실수 사이에 무수히 많은 유리수·무리수가 존재한다는 성질을 확인한다.",
    "level": "중",
    "primaryMethod": "실수의 조밀성과 수직선 대응 명제를 점검한다.",
    "decisiveStep": "유한개만 존재한다는 ④가 거짓임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_DENSE",
      "templateKey": null,
      "why": "실수 조밀성 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "실수"
          },
          {
            "term": "수직선"
          }
        ],
        "goal": [
          {
            "term": "거짓"
          }
        ],
        "method": [
          {
            "term": "성질"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 변형과 유리화 계수 곱",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "유리화",
      "근호변형"
    ],
    "content": "$4\\sqrt{3} = \\sqrt{a}$, $\\frac{\\sqrt{3}}{4\\sqrt{2}} = b\\sqrt{6}$일 때, $\\sqrt{ab}$의 값은?",
    "choices": [
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$2$",
      "$\\sqrt{5}$",
      "$\\sqrt{6}$"
    ],
    "answer": "⑤",
    "solution": "$4\\sqrt{3} = \\sqrt{16 \\times 3} = \\sqrt{48}$이므로 $a = 48$이다.\n$\\frac{\\sqrt{3}}{4\\sqrt{2}} = \\frac{\\sqrt{6}}{8} = \\frac{1}{8}\\sqrt{6}$이므로 $b = \\frac{1}{8}$이다.\n따라서 $\\sqrt{ab} = \\sqrt{48 \\times \\frac{1}{8}} = \\sqrt{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 변형과 유리화 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a=48$, $b=\\frac{1}{8}$을 구한 뒤 $\\sqrt{ab}$를 계산한다.",
    "level": "중",
    "primaryMethod": "근호 안으로 넣기와 분모의 유리화로 $a, b$를 구한다.",
    "decisiveStep": "$48 \\times \\frac{1}{8} = 6$에서 $\\sqrt{6}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_AB_SQRT",
      "templateKey": null,
      "why": "근호 변형·유리화 후 제곱근 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "근호변형"
          },
          {
            "term": "유리화"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 분배법칙 전개 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "분배법칙",
      "동류항"
    ],
    "content": "$\\sqrt{5}(\\sqrt{3} + 6) - \\sqrt{3}(\\sqrt{15} - 2\\sqrt{5})$를 계산하면?",
    "choices": [
      "$-3\\sqrt{15} - 3\\sqrt{5}$",
      "$3\\sqrt{15} - 3\\sqrt{5}$",
      "$\\sqrt{15} + 3\\sqrt{5}$",
      "$3\\sqrt{15} + 3\\sqrt{5}$",
      "$3\\sqrt{15} + 9\\sqrt{5}$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{5}(\\sqrt{3} + 6) - \\sqrt{3}(\\sqrt{15} - 2\\sqrt{5})$\n$= \\sqrt{15} + 6\\sqrt{5} - \\sqrt{45} + 2\\sqrt{15}$\n$= \\sqrt{15} + 6\\sqrt{5} - 3\\sqrt{5} + 2\\sqrt{15}$\n$= 3\\sqrt{15} + 3\\sqrt{5}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "분배법칙 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "괄호를 전개하고 $\\sqrt{45}=3\\sqrt{5}$로 고쳐 동류항을 모은다.",
    "level": "중",
    "primaryMethod": "분배법칙 후 $\\sqrt{15}$와 $\\sqrt{5}$ 동류항을 정리한다.",
    "decisiveStep": "$-\\sqrt{3}\\times(-2\\sqrt{5})=+2\\sqrt{15}$의 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_DIST_SUM",
      "templateKey": null,
      "why": "근호 분배법칙 전개"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "식"
          }
        ],
        "method": [
          {
            "term": "분배법칙"
          },
          {
            "term": "동류항"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 식이 유리수가 될 조건",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리수조건",
      "제곱근",
      "분배법칙"
    ],
    "content": "$(6\\sqrt{2} - 5)x + \\sqrt{2}(4 - \\sqrt{2})$를 계산한 결과가 유리수가 되도록 하는 유리수 $x$의 값은?",
    "choices": [
      "$-\\frac{3}{2}$",
      "$-1$",
      "$-\\frac{2}{3}$",
      "$-\\frac{1}{3}$",
      "$\\frac{2}{3}$"
    ],
    "answer": "③",
    "solution": "주어진 식을 전개하여 유리수 부분과 무리수 부분으로 묶으면\n$(6\\sqrt{2} - 5)x + \\sqrt{2}(4 - \\sqrt{2}) = 6x\\sqrt{2} - 5x + 4\\sqrt{2} - 2$\n$= (-5x - 2) + (6x + 4)\\sqrt{2}$\n이 식이 유리수가 되려면 $x$가 유리수이므로 $\\sqrt{2}$의 계수가 $0$이어야 한다.\n따라서 $6x + 4 = 0 \\implies x = -\\frac{2}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 조건 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{2}$가 있는 항끼리 묶어 계수 $6x+4=0$을 푼다.",
    "level": "중",
    "primaryMethod": "식을 $(-5x-2)+(6x+4)\\sqrt{2}$로 정리해 $6x+4=0$을 푼다.",
    "decisiveStep": "$x$가 유리수일 때 무리수 계수가 $0$이어야 함을 적용해 $-\\frac{2}{3}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_COND_X",
      "templateKey": null,
      "why": "근호 식이 유리수가 될 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "미정계수",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "유리수"
          }
        ],
        "method": [
          {
            "term": "분배법칙"
          },
          {
            "term": "계수비교"
          }
        ],
        "condition": [
          {
            "term": "유리수"
          }
        ]
      },
      "steps": []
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "도형 넓이 등식과 제곱근 나눗셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "삼각형",
      "직사각형",
      "넓이",
      "제곱근"
    ],
    "content": "다음 그림과 같이 밑변의 길이가 $10\\sqrt{2}\\text{ cm}$이고 높이가 $6\\text{ cm}$인 삼각형이 있다. 세로의 길이가 $5\\text{ cm}$인 직사각형과 이 삼각형의 넓이가 서로 같을 때, 직사각형의 가로의 길이는?",
    "choices": [
      "$2\\sqrt{2}\\text{ cm}$",
      "$3\\sqrt{2}\\text{ cm}$",
      "$4\\sqrt{2}\\text{ cm}$",
      "$5\\sqrt{2}\\text{ cm}$",
      "$6\\sqrt{2}\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "삼각형의 넓이는 $\\frac{1}{2} \\times 10\\sqrt{2} \\times 6 = 30\\sqrt{2}\\text{ (cm}^2)$이다.\n직사각형의 가로의 길이를 $x\\text{ cm}$라 하면 $5x = 30\\sqrt{2}$이므로\n$x = 6\\sqrt{2}\\text{ cm}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "밑변 10√2 cm, 높이 6 cm 삼각형과 세로 5 cm인 직사각형 나란히 작도",
      "spec": "왼쪽에 밑변 10√2 cm, 높이 6 cm(수선 및 직각 기호)인 삼각형, 오른쪽에 세로 5 cm인 직사각형을 나란히 배치. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "직사각형 가로 6√2 cm 치수 표기",
      "spec": "직사각형 가로 변에 6√2 cm 표기. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 $30\\sqrt{2}$를 구해 직사각형 세로 $5$로 나눈다.",
    "level": "중",
    "primaryMethod": "두 도형의 넓이 등식 $\\frac{1}{2}\\times 10\\sqrt{2}\\times 6 = 5x$를 푼다.",
    "decisiveStep": "삼각형 넓이 공식의 $\\frac{1}{2}$을 빠뜨리지 않고 $30\\sqrt{2}\\div 5=6\\sqrt{2}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TRI_RECT_AREA",
      "templateKey": null,
      "why": "삼각형과 직사각형 넓이 등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형 계산",
      "slots": {
        "given": [
          {
            "term": "삼각형"
          },
          {
            "term": "직사각형"
          }
        ],
        "goal": [
          {
            "term": "가로"
          }
        ],
        "method": [
          {
            "term": "넓이"
          },
          {
            "term": "나눗셈"
          }
        ],
        "condition": [
          {
            "term": "넓이등식"
          }
        ]
      },
      "steps": []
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "다항식 인수분해 판별",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "합차공식",
      "완전제곱식"
    ],
    "content": "다음 중 옳게 인수분해가 된 식은?",
    "choices": [
      "$x^2 + 6xy + 9y^2 = (-x + 3y)^2$",
      "$x^2 + 2x - 15 = (x - 3)(x + 5)$",
      "$16x^2 - 9y^2 = (4x - 3y)^2$",
      "$x^2 + 9 = (x + 3)(x - 3)$",
      "$6x^2 - 5x - 1 = (2x - 1)(3x + 1)$"
    ],
    "answer": "②",
    "solution": "① $x^2 + 6xy + 9y^2 = (x + 3y)^2$\n② $x^2 + 2x - 15 = (x - 3)(x + 5)$ (참)\n③ $16x^2 - 9y^2 = (4x + 3y)(4x - 3y)$\n④ $x^2 + 9$는 실수 범위에서 인수분해되지 않는다.\n⑤ $(2x - 1)(3x + 1) = 6x^2 - x - 1$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 식의 우변을 전개해 좌변과 일치하는 바른 인수분해를 찾는다.",
    "level": "중",
    "primaryMethod": "다섯 선지의 인수분해 결과를 검산한다.",
    "decisiveStep": "$(x-3)(x+5)=x^2+2x-15$가 정확함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FAC_CHECK",
      "templateKey": null,
      "why": "바른 인수분해 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "참"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "유리화와 두 수의 차",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리화",
      "뺄셈"
    ],
    "content": "$x = \\frac{1}{\\sqrt{11} + \\sqrt{10}}$, $y = \\frac{1}{\\sqrt{11} - \\sqrt{10}}$일 때, $x - y$의 값은?",
    "choices": [
      "$-2\\sqrt{11}$",
      "$-2\\sqrt{10}$",
      "$0$",
      "$2\\sqrt{10}$",
      "$2\\sqrt{11}$"
    ],
    "answer": "②",
    "solution": "분모를 유리화하면\n$x = \\frac{\\sqrt{11} - \\sqrt{10}}{11 - 10} = \\sqrt{11} - \\sqrt{10}$\n$y = \\frac{\\sqrt{11} + \\sqrt{10}}{11 - 10} = \\sqrt{11} + \\sqrt{10}$\n따라서 $x - y = (\\sqrt{11} - \\sqrt{10}) - (\\sqrt{11} + \\sqrt{10}) = -2\\sqrt{10}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 뺄셈 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 유리화한 뒤 괄호 부호에 주의해 $x-y$를 계산한다.",
    "level": "중",
    "primaryMethod": "$x=\\sqrt{11}-\\sqrt{10}, y=\\sqrt{11}+\\sqrt{10}$을 구해 뺀다.",
    "decisiveStep": "$\\sqrt{11}$이 소거되고 $-2\\sqrt{10}$이 남는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RAT_DIFF",
      "templateKey": null,
      "why": "유리화 후 두 수의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "차"
          }
        ],
        "method": [
          {
            "term": "유리화"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "합차공식 부호 변형 동치식",
    "category": "다항식의 곱셈",
    "tags": [
      "합차공식",
      "전개"
    ],
    "content": "다음 중 $(2a + b)(2a - b)$와 전개식이 같은 것은?",
    "choices": [
      "$(-2a + b)(-2a - b)$",
      "$(2a + b)(b - 2a)$",
      "$(2a + b)(-2a - b)$",
      "$(2a - b)(-2a - b)$",
      "$(-2a + b)(2a + b)$"
    ],
    "answer": "①",
    "solution": "$(2a + b)(2a - b) = 4a^2 - b^2$이다.\n① $(-2a + b)(-2a - b) = (-2a)^2 - b^2 = 4a^2 - b^2$ (같음)\n② $(2a + b)(b - 2a) = b^2 - 4a^2$\n③ $(2a + b)(-2a - b) = -(2a + b)^2 = -4a^2 - 4ab - b^2$\n④ $(2a - b)(-2a - b) = (-b + 2a)(-b - 2a) = b^2 - 4a^2$\n⑤ $(-2a + b)(2a + b) = b^2 - 4a^2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합차공식 부호 변형 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호가 같은 항과 반대인 항을 구분해 $4a^2-b^2$이 되는 식을 찾는다.",
    "level": "중",
    "primaryMethod": "$(-2a)^2 - b^2 = 4a^2 - b^2$ 구조를 가지는 식을 고른다.",
    "decisiveStep": "$-2a$의 부호가 같고 $b$의 부호가 반대인 ①이 동치식임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIFF_SQ_EQUIV",
      "templateKey": null,
      "why": "합차공식 부호 변형 동치 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "동치 판별",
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
            "term": "합차공식"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "전개식 계수 비교",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "계수"
    ],
    "content": "$(5x - a)(2x + 3)$을 전개한 식이 $10x^2 + bx - 6$일 때, $a - b$의 값은? (단, $a, b$는 수)",
    "choices": [
      "$-13$",
      "$-11$",
      "$-9$",
      "$-7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$(5x - a)(2x + 3) = 10x^2 + (15 - 2a)x - 3a = 10x^2 + bx - 6$이므로\n$-3a = -6 \\implies a = 2$\n$b = 15 - 2a = 15 - 4 = 11$\n따라서 $a - b = 2 - 11 = -9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $-3a=-6$에서 $a=2$를 구하고 $b$를 계산해 $a-b$를 구한다.",
    "level": "중",
    "primaryMethod": "전개식의 상수항과 일차항 계수를 차례로 비교한다.",
    "decisiveStep": "$a=2, b=11$을 구해 $a-b=-9$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_AB_DIFF",
      "templateKey": null,
      "why": "전개 계수 비교 후 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "미정계수",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "차"
          }
        ],
        "method": [
          {
            "term": "전개"
          },
          {
            "term": "계수비교"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "conceptClusterKey": "완전제곱식이 될 조건",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "$x^2 + (2p - 3)x + 36$이 완전제곱식이 될 때, 수 $p$의 값을 모두 구한 것은?",
    "choices": [
      "$\\pm\\frac{9}{2}$",
      "$\\pm\\frac{15}{2}$",
      "$-\\frac{15}{2}, \\; \\frac{9}{2}$",
      "$\\frac{9}{2}, \\; \\frac{15}{2}$",
      "$-\\frac{9}{2}, \\; \\frac{15}{2}$"
    ],
    "answer": "⑤",
    "solution": "$x^2 + (2p - 3)x + 6^2$이 완전제곱식이 되려면\n$2p - 3 = \\pm 2 \\times 6 = \\pm 12$이어야 한다.\n① $2p - 3 = 12 \\implies 2p = 15 \\implies p = \\frac{15}{2}$\n② $2p - 3 = -12 \\implies 2p = -9 \\implies p = -\\frac{9}{2}$\n따라서 구하는 수 $p$의 값은 $-\\frac{9}{2}, \\; \\frac{15}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 조건 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2p-3 = \\pm 12$의 두 경우를 모두 풀어 $p$의 두 값을 구한다.",
    "level": "중",
    "primaryMethod": "$2p-3=12$와 $2p-3=-12$를 각각 푼다.",
    "decisiveStep": "부호가 $+$와 $-$ 두 가지임을 반영해 $-\\frac{9}{2}, \\frac{15}{2}$를 모두 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_BOTH",
      "templateKey": null,
      "why": "완전제곱식 조건 모든 미지수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "미정계수",
      "slots": {
        "given": [
          {
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "4항 인수분해와 곱셈공식의 변형",
    "category": "다항식의 곱셈",
    "tags": [
      "인수분해",
      "곱셈공식의변형",
      "식의값"
    ],
    "content": "$a - b = 4$, $ab = 3$, $x - y = 5$, $xy = -2$일 때, $a^2x^2 + b^2x^2 + a^2y^2 + b^2y^2$의 값은?",
    "choices": [
      "$420$",
      "$440$",
      "$451$",
      "$462$",
      "$484$"
    ],
    "answer": "④",
    "solution": "주어진 식을 공통인수로 묶어 인수분해하면\n$a^2x^2 + b^2x^2 + a^2y^2 + b^2y^2 = x^2(a^2 + b^2) + y^2(a^2 + b^2) = (a^2 + b^2)(x^2 + y^2)$\n곱셈공식의 변형에 의해\n$a^2 + b^2 = (a - b)^2 + 2ab = 4^2 + 2 \\times 3 = 16 + 6 = 22$\n$x^2 + y^2 = (x - y)^2 + 2xy = 5^2 + 2 \\times (-2) = 25 - 4 = 21$\n따라서 구하는 값은 $22 \\times 21 = 462$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 곱셈공식 변형 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4항 식을 $(a^2+b^2)(x^2+y^2)$로 인수분해한 뒤 차와 곱 조건을 대입한다.",
    "level": "상",
    "primaryMethod": "공통인수로 묶어 $(a^2+b^2)(x^2+y^2)$를 만들고 각각 제곱합을 구해 곱한다.",
    "decisiveStep": "$a^2+b^2=22, x^2+y^2=21$을 도출해 $22\\times 21=462$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FOUR_TERM_SYM_VAL",
      "templateKey": null,
      "why": "4항 인수분해와 곱셈공식 변형"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "식의 값",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          },
          {
            "term": "곱셈공식의변형"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 정수부분 조건 자연수 개수",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "자연수개수",
      "제곱근"
    ],
    "content": "자연수 $a$에 대하여 $\\sqrt{a}$의 정수 부분을 $f(a)$라 할 때, $f(x) = 9$를 만족하는 자연수 $x$의 개수는?",
    "choices": [
      "$19$개",
      "$20$개",
      "$21$개",
      "$22$개",
      "$23$개"
    ],
    "answer": "①",
    "solution": "$f(x) = 9$이므로 $9 \\le \\sqrt{x} < 10$이다.\n각 변을 제곱하면 $81 \\le x < 100$이다.\n따라서 만족하는 자연수 $x$의 개수는 $100 - 81 = 19$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수부분 범위 개수 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$9 \\le \\sqrt{x} < 10$을 제곱해 $81 \\le x < 100$의 자연수 개수를 구한다.",
    "level": "중",
    "primaryMethod": "$81 \\le x < 100$에 속하는 자연수 개수를 계산한다.",
    "decisiveStep": "$100 - 81 = 19$개로 경계를 정확히 세는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FLOOR_COUNT",
      "templateKey": null,
      "why": "정수부분이 9인 자연수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수형",
      "slots": {
        "given": [
          {
            "term": "정수부분"
          }
        ],
        "goal": [
          {
            "term": "개수"
          }
        ],
        "method": [
          {
            "term": "부등식"
          }
        ],
        "condition": [
          {
            "term": "자연수"
          }
        ]
      },
      "steps": []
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "정사각형 넓이와 한 변의 길이 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정사각형",
      "넓이",
      "제곱근",
      "덧셈"
    ],
    "content": "넓이가 각각 $20\\text{ cm}^2$, $45\\text{ cm}^2$, $80\\text{ cm}^2$인 정사각형 세 개가 있다. 각 정사각형의 한 변의 길이의 합을 구하면?",
    "choices": [
      "$9\\sqrt{5}\\text{ cm}$",
      "$10\\sqrt{5}\\text{ cm}$",
      "$11\\sqrt{5}\\text{ cm}$",
      "$12\\sqrt{5}\\text{ cm}$",
      "$13\\sqrt{5}\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "세 정사각형의 한 변의 길이는 각각\n$\\sqrt{20} = 2\\sqrt{5}\\text{ cm}$, $\\sqrt{45} = 3\\sqrt{5}\\text{ cm}$, $\\sqrt{80} = 4\\sqrt{5}\\text{ cm}$이다.\n따라서 한 변의 길이의 합은 $2\\sqrt{5} + 3\\sqrt{5} + 4\\sqrt{5} = 9\\sqrt{5}\\text{ cm}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "넓이가 각각 20, 45, 80인 정사각형 3개가 나란히 놓인 그림 작도",
      "spec": "크기가 점점 커지는 정사각형 3개를 나란히 배치하고 내부에 각각 20 cm², 45 cm², 80 cm² 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "각 정사각형 한 변 길이 2√5, 3√5, 4√5 표기",
      "spec": "정사각형 아래 변에 2√5 cm, 3√5 cm, 4√5 cm 치수 표기. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 넓이에 제곱근을 취해 기약 근호로 바꾼 뒤 더한다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{20}, \\sqrt{45}, \\sqrt{80}$을 모두 $k\\sqrt{5}$ 꼴로 바꾸어 합산한다.",
    "decisiveStep": "$2+3+4=9$로 $9\\sqrt{5}\\text{ cm}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_SQ_SIDE_SUM",
      "templateKey": null,
      "why": "세 정사각형 한 변 길이의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형 계산",
      "slots": {
        "given": [
          {
            "term": "정사각형"
          },
          {
            "term": "넓이"
          }
        ],
        "goal": [
          {
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "덧셈"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "도형 남은 넓이의 인수분해",
    "category": "인수분해",
    "tags": [
      "직사각형",
      "정사각형",
      "넓이",
      "인수분해"
    ],
    "content": "$x > y > 0$인 두 수 $x, y$에 대하여, 가로의 길이가 $2x$, 세로의 길이가 $x + y$인 직사각형에서 한 변의 길이가 $y$인 정사각형 $4$개를 겹치지 않게 잘라낸다. 남은 부분의 넓이를 인수분해한 식은?",
    "choices": [
      "$(x + 2y)(x - y)$",
      "$2(x - 2y)(x + y)$",
      "$2(x + 2y)(x - y)$",
      "$2(x - 2y)(x - y)$",
      "$x(2x + y)$"
    ],
    "answer": "③",
    "solution": "처음 직사각형의 넓이는 $2x(x + y) = 2x^2 + 2xy$이고,\n잘라낸 정사각형 $4$개의 넓이의 합은 $4y^2$이다.\n따라서 남은 부분의 넓이는\n$2x^2 + 2xy - 4y^2 = 2(x^2 + xy - 2y^2) = 2(x + 2y)(x - y)$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "가로 2x, 세로 x+y인 직사각형 내부에서 한 변 y인 정사각형 4개를 잘라낸 도형 작도",
      "spec": "가로 2x, 세로 x+y인 직사각형 안에 한 변이 y인 정사각형 4개가 겹치지 않게 표시된 도형. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "치수선 2x, x+y, y 표기",
      "spec": "도형 변에 2x, x+y, y 치수 표기. 면 채움 없음."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이의 차 $2x(x+y)-4y^2$에서 공통인수 $2$를 먼저 묶은 뒤 이차식을 인수분해한다.",
    "level": "상",
    "primaryMethod": "$2x^2+2xy-4y^2$에서 $2$를 묶어 $2(x^2+xy-2y^2)$로 만든 후 인수분해한다.",
    "decisiveStep": "공통인수 $2$를 빠뜨리지 않고 $2(x+2y)(x-y)$로 완전히 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CUT_AREA_FAC",
      "templateKey": null,
      "why": "도형 남은 넓이 식 인수분해"
    },
    "crossConceptKeys": [
      "CC_POLY_MULT"
    ],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형 인수분해",
      "slots": {
        "given": [
          {
            "term": "직사각형"
          },
          {
            "term": "정사각형"
          }
        ],
        "goal": [
          {
            "term": "인수분해"
          }
        ],
        "method": [
          {
            "term": "넓이"
          },
          {
            "term": "공통인수"
          }
        ],
        "condition": [
          {
            "term": "부등식"
          }
        ]
      },
      "steps": []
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "역수 합의 제곱근과 부호 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "부호판별",
      "곱셈공식의변형"
    ],
    "content": "$0 < a < 1$일 때,\n$$\\sqrt{(-5a)^2} - \\sqrt{\\left(a + \\frac{1}{a}\\right)^2 - 4} + \\sqrt{\\left(a - \\frac{1}{a}\\right)^2 + 4}$$\n의 값은?",
    "choices": [
      "$3a$",
      "$5a$",
      "$7a$",
      "$5a - \\frac{2}{a}$",
      "$7a + \\frac{2}{a}$"
    ],
    "answer": "③",
    "solution": "$0 < a < 1$이므로 $a > 0$, $a - \\frac{1}{a} < 0$, $a + \\frac{1}{a} > 0$이다.\n① $\\sqrt{(-5a)^2} = 5a$\n② $\\left(a + \\frac{1}{a}\\right)^2 - 4 = \\left(a - \\frac{1}{a}\\right)^2$이므로 $\\sqrt{\\left(a - \\frac{1}{a}\\right)^2} = -\\left(a - \\frac{1}{a}\\right) = \\frac{1}{a} - a$\n③ $\\left(a - \\frac{1}{a}\\right)^2 + 4 = \\left(a + \\frac{1}{a}\\right)^2$이므로 $\\sqrt{\\left(a + \\frac{1}{a}\\right)^2} = a + \\frac{1}{a}$\n따라서 구하는 값은 $5a - \\left(\\frac{1}{a} - a\\right) + \\left(a + \\frac{1}{a}\\right) = 7a$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역수 제곱근 정리 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형과 부호 판별만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(a\\pm\\frac{1}{a})^2 \\mp 4 = (a\\mp\\frac{1}{a})^2$ 변형 후 $0<a<1$에서 $a-\\frac{1}{a}<0$을 판별한다.",
    "level": "상",
    "primaryMethod": "근호 안을 완전제곱식으로 고치고 $0<a<1$의 부호 조건에 따라 근호를 벗긴다.",
    "decisiveStep": "$0<a<1$일 때 $a < \\frac{1}{a}$이므로 $a-\\frac{1}{a}<0$임을 적용해 $7a$를 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RECIPROCAL_SQRT_SIGN",
      "templateKey": null,
      "why": "역수 포함 완전제곱식 제곱근 정리"
    },
    "crossConceptKeys": [
      "CC_POLY_MULT"
    ],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "식 간단히",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "곱셈공식의변형"
          },
          {
            "term": "부호판별"
          }
        ],
        "condition": [
          {
            "term": "부등식"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 대응점과 분모의 유리화",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "정사각형",
      "유리화"
    ],
    "content": "[서술형 1]\n수직선 위의 점 $A$는 수 $4$에 대응한다. 넓이가 $18$인 정사각형의 한 변의 길이만큼 점 $A$에서 오른쪽으로 이동한 점을 $P$, 왼쪽으로 이동한 점을 $Q$라 하자. 두 점 $P, Q$에 대응하는 수를 각각 $a, b$라 할 때, $\\frac{b}{a}$의 값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$12\\sqrt{2} - 17$",
    "solution": "넓이가 $18$인 정사각형의 한 변의 길이는 $\\sqrt{18} = 3\\sqrt{2}$이다.\n점 $A(4)$에서 오른쪽으로 $3\\sqrt{2}$만큼 이동한 점 $P$의 좌표는 $a = 4 + 3\\sqrt{2}$이고,\n왼쪽으로 $3\\sqrt{2}$만큼 이동한 점 $Q$의 좌표는 $b = 4 - 3\\sqrt{2}$이다.\n따라서 분모를 유리화하면\n$\\frac{b}{a} = \\frac{4 - 3\\sqrt{2}}{4 + 3\\sqrt{2}} = \\frac{(4 - 3\\sqrt{2})^2}{4^2 - (3\\sqrt{2})^2} = \\frac{16 - 24\\sqrt{2} + 18}{16 - 18} = \\frac{34 - 24\\sqrt{2}}{-2} = 12\\sqrt{2} - 17$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "수직선 위 A(4)와 양쪽으로 3√2만큼 이동한 점 P, Q 표기",
      "spec": "수직선 위에 기준점 A(4)를 두고 오른쪽 P, 왼쪽 Q까지 각각 길이 √18인 정사각형 변 회전 화살표 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "P(4+3√2), Q(4-3√2) 좌표 표기",
      "spec": "점 P, Q 아래에 좌표 값 표기. 면 채움 없음."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 $18$에서 한 변 $3\\sqrt{2}$를 구하고 $P, Q$의 좌표를 세워 분모를 유리화한다.",
    "level": "상",
    "primaryMethod": "$a=4+3\\sqrt{2}, b=4-3\\sqrt{2}$를 구해 $\\frac{b}{a}$의 분모를 유리화한다.",
    "decisiveStep": "음의 분모 $-2$로 나눌 때 부호를 정확히 반전해 $12\\sqrt{2}-17$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_LINE_RATIO_RAT",
      "templateKey": null,
      "why": "수직선 무리수 좌표 비율 유리화"
    },
    "crossConceptKeys": [
      "CC_POLY_MULT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "수직선"
          },
          {
            "term": "정사각형"
          }
        ],
        "goal": [
          {
            "term": "비율"
          }
        ],
        "method": [
          {
            "term": "유리화"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "questionType": "서술형",
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "직육면체의 부피와 겉넓이 근호 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "직육면체",
      "부피",
      "겉넓이",
      "제곱근"
    ],
    "content": "[서술형 2]\n세 모서리의 길이가 각각 $(\\sqrt{5} + \\sqrt{10})\\text{ cm}$, $\\sqrt{5}\\text{ cm}$, $\\sqrt{10}\\text{ cm}$인 직육면체의 다음 값을 각각 구하시오. [4점]\n(1) 부피 [2점]\n(2) 겉넓이 [2점]",
    "choices": [],
    "answer": "(1) 10\\sqrt{5} + 5\\sqrt{10} cm^3, (2) 30 + 30\\sqrt{2} cm^2",
    "solution": "(1) 부피는 세 모서리의 길이의 곱이므로\n$(\\sqrt{5} + \\sqrt{10}) \\times \\sqrt{5} \\times \\sqrt{10} = (\\sqrt{5} + \\sqrt{10}) \\times 5\\sqrt{2} = 5\\sqrt{10} + 5\\sqrt{20} = 10\\sqrt{5} + 5\\sqrt{10}\\text{ (cm}^3)$\n\n(2) 겉넓이는\n$2\\{(\\sqrt{5} + \\sqrt{10})\\sqrt{5} + (\\sqrt{5} + \\sqrt{10})\\sqrt{10} + \\sqrt{5}\\sqrt{10}\\}$\n$= 2\\{(5 + 5\\sqrt{2}) + (5\\sqrt{2} + 10) + 5\\sqrt{2}\\} = 2(15 + 15\\sqrt{2}) = 30 + 30\\sqrt{2}\\text{ (cm}^2)$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "세 모서리 길이 √5+√10, √5, √10이 표기된 직육면체 겨냥도 작도",
      "spec": "직육면체 겨냥도에 가로 √5+√10 cm, 세로 √5 cm, 높이 √10 cm 치수 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "직육면체 부피·겉넓이 보조 치수 표기",
      "spec": "직육면체 세 면의 넓이 표기. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 분배법칙을 적용해 직육면체의 부피와 겉넓이를 각각 간단히 정리한다.",
    "level": "중",
    "primaryMethod": "세 모서리 곱으로 부피를, 세 쌍의 면 넓이 합으로 겉넓이를 계산한다.",
    "decisiveStep": "$\\sqrt{20}=2\\sqrt{5}$와 $\\sqrt{50}=5\\sqrt{2}$를 추출해 동류항을 정리하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CUBOID_RADICAL",
      "templateKey": null,
      "why": "직육면체 부피와 겉넓이 근호 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "소문항 묶음",
      "slots": {
        "given": [
          {
            "term": "직육면체"
          }
        ],
        "goal": [
          {
            "term": "부피"
          },
          {
            "term": "겉넓이"
          }
        ],
        "method": [
          {
            "term": "분배법칙"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈공식 $(a-b)^2$의 두 가지 증명",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "분배법칙",
      "넓이"
    ],
    "content": "[서술형 3]\n곱셈 공식 $(a - b)^2 = \\square$의 빈칸을 채우고, 이 공식이 성립함을 다음 두 가지 방법으로 설명하시오. (단, $a > b > 0$) [5점]\n(1) $\\square$에 들어갈 식을 쓰시오. [1점]\n(2) 분배법칙을 이용하여 설명하시오. [2점]\n(3) 도형의 넓이를 이용하여 설명하시오. [2점]",
    "choices": [],
    "answer": "(1) a^2 - 2ab + b^2",
    "solution": "(1) $a^2 - 2ab + b^2$\n\n(2) $(a - b)^2 = (a - b)(a - b) = a^2 - ab - ba + b^2 = a^2 - 2ab + b^2$\n\n(3) 한 변의 길이가 $a$인 정사각형에서 가로가 $a$, 세로가 $b$인 직사각형과 가로가 $b$, 세로가 $a$인 직사각형을 각각 빼면 한 변의 길이가 $b$인 정사각형이 두 번 빠지게 되므로, 한 변의 길이가 $b$인 정사각형의 넓이 $b^2$을 한 번 더해 주면 한 변의 길이가 $a - b$인 정사각형의 넓이 $(a - b)^2 = a^2 - 2ab + b^2$이 된다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대수 및 기하 설명 서술 문항으로 발문 내 그림 없이 설명을 요구한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식과 문장 설명만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(a-b)^2$의 전개를 분배법칙과 정사각형 넓이 차로 각각 설명한다.",
    "level": "중",
    "primaryMethod": "분배법칙 전개와 한 변 $a$ 정사각형에서의 넓이 분할로 공식을 유도한다.",
    "decisiveStep": "두 직사각형 $ab$를 뺄 때 겹치는 $b^2$을 한 번 더해야 함을 설명하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FORMULA_PROOF",
      "templateKey": null,
      "why": "곱셈공식 두 가지 방법 설명"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "소문항 묶음",
      "slots": {
        "given": [
          {
            "term": "곱셈공식"
          }
        ],
        "goal": [
          {
            "term": "설명"
          }
        ],
        "method": [
          {
            "term": "분배법칙"
          },
          {
            "term": "넓이"
          }
        ],
        "condition": [
          {
            "term": "부등식"
          }
        ]
      },
      "steps": []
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "무리수 대입 이차식 두 가지 풀이",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "식의값",
      "무리수"
    ],
    "content": "[서술형 4]\n$x = 3 + \\sqrt{7}$일 때, $x^2 - 6x - 2$의 값을 다음 두 가지 방법으로 구하고 과정을 서술하시오. [5점]\n(1) 완전제곱식을 이용하는 방법 [2점]\n(2) $x - 3 = \\sqrt{7}$의 양변을 제곱하여 식을 변형하는 방법 [3점]",
    "choices": [],
    "answer": "$-4$",
    "solution": "(1) $x^2 - 6x - 2 = (x^2 - 6x + 9) - 11 = (x - 3)^2 - 11$\n$x = 3 + \\sqrt{7}$에서 $x - 3 = \\sqrt{7}$이므로\n$(\\sqrt{7})^2 - 11 = 7 - 11 = -4$\n\n(2) $x - 3 = \\sqrt{7}$의 양변을 제곱하면\n$(x - 3)^2 = 7 \\implies x^2 - 6x + 9 = 7 \\implies x^2 - 6x = -2$\n따라서 $x^2 - 6x - 2 = -2 - 2 = -4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 가지 대수 풀이 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동일한 이차식의 값을 완전제곱식 변형과 근호 소거 방정식 두 경로로 각각 구한다.",
    "level": "중",
    "primaryMethod": "(1)은 $(x-3)^2-11$에 대입하고, (2)는 $x-3=\\sqrt{7}$을 제곱해 $x^2-6x$ 값을 구해 대입한다.",
    "decisiveStep": "두 방법 모두 $-4$가 됨을 정확히 서술하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DUAL_VAL_SUB",
      "templateKey": null,
      "why": "무리수 대입 이차식 두 가지 풀이"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "소문항 묶음",
      "slots": {
        "given": [
          {
            "term": "이차식"
          },
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  }
];
