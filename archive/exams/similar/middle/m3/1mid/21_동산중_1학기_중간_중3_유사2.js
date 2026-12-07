/* 2021학년도 동산중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "21_동산중_1학기_중간_중3_유사2";
window.examDisplayTitle = "21_동산중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "21_동산중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/21_동산중_1학기_중간_중3_기출.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 25,
  totalScore: 100,
  generatedAt: "2026-11-29"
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 정의와 성질 조합 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "보기조합"
    ],
    "content": "다음 &lt;보기&gt; 중 옳은 것만을 있는 대로 고른 것은? [3점]<div class='box'>ㄱ. $\\sqrt{144}$의 제곱근은 $\\pm 12$이다.<br>ㄴ. 제곱근 $36$은 $6$이다.<br>ㄷ. $(-11)^2$의 음의 제곱근은 $-11$이다.<br>ㄹ. $0$의 제곱근은 없다.</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. $\\sqrt{144} = 12$이므로 $12$의 제곱근은 $\\pm\\sqrt{12} = \\pm 2\\sqrt{3}$이므로, 보기 ㄱ은 거짓이다.\nㄴ. 제곱근 $36$은 $\\sqrt{36} = 6$이다. (옳음)\nㄷ. $(-11)^2 = 121$의 음의 제곱근은 $-11$이다. (옳음)\nㄹ. $0$의 제곱근은 $0$ 하나이므로, 제곱근이 없다는 보기 ㄹ은 거짓이다.\n따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 정의와 근호 표현의 차이를 4개 보기로 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 보기의 수를 먼저 정리한 뒤 제곱근의 개수와 부호를 판별한다.",
    "decisiveStep": "$\\sqrt{144}=12$의 제곱근이 $\\pm 2\\sqrt{3}$임을 구분하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF_COMBO",
      "templateKey": null,
      "why": "제곱근 정의 조합"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT"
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
            "term": "옳은보기"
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
    "conceptClusterKey": "무리수 일차식 부등식을 만족하는 자연수 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근부등식",
      "자연수합"
    ],
    "content": "부등식 $3 \\le \\sqrt{4n - 1} < 5$를 만족시키는 모든 자연수 $n$의 값의 합은? [4점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$25$"
    ],
    "answer": "③",
    "solution": "각 변이 양수이므로 제곱하면 $9 \\le 4n - 1 < 25$이다.\n각 변에 $1$을 더하면 $10 \\le 4n < 26$이고, $4$로 나누면 $\\frac{5}{2} \\le n < \\frac{13}{2}$, 즉 $2.5 \\le n < 6.5$이다.\n따라서 자연수 $n$은 $3, 4, 5, 6$이므로 합은 $3 + 4 + 5 + 6 = 18$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안이 일차식 $4n-1$인 부등식을 풀어 자연수 해를 합산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "세 변을 제곱해 $n$의 부등식 범위를 구한다.",
    "decisiveStep": "$2.5 \\le n < 6.5$에서 자연수 $3, 4, 5, 6$을 찾는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_INEQ_LIN",
      "templateKey": null,
      "why": "일차식 제곱근 부등식"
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
            "term": "자연수합"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "거듭제곱 값을 이용한 제곱근 소수점 이동 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "소수점이동",
      "제곱수"
    ],
    "content": "$31^2 = 961$임을 이용하여 $\\sqrt{96100} - \\sqrt{9.61} + \\sqrt{0.0961}$을 계산한 값은? [4점]",
    "choices": [
      "$306.59$",
      "$307.21$",
      "$307.83$",
      "$312.79$",
      "$313.41$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{961} = 31$이므로\n$\\sqrt{96100} = 10\\sqrt{961} = 310$,\n$\\sqrt{9.61} = \\frac{\\sqrt{961}}{10} = 3.1$,\n$\\sqrt{0.0961} = \\frac{\\sqrt{961}}{100} = 0.31$이다.\n따라서 $310 - 3.1 + 0.31 = 307.21$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$10$의 짝수 거듭제곱 배율을 이용해 세 제곱근의 값을 구하고 더하고 빼는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "소수점을 짝수 칸 이동시켜 $\\sqrt{961}=31$을 적용한다.",
    "decisiveStep": "$310 - 3.1 + 0.31 = 307.21$을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SHIFT_CALC",
      "templateKey": null,
      "why": "소수점 이동 제곱근 계산"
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
            "term": "제곱수"
          }
        ],
        "goal": [
          {
            "term": "소수계산"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근의 $a\\sqrt{b}$ 변형과 두 계수의 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근변형",
      "소인수분해"
    ],
    "content": "$\\sqrt{162} = a\\sqrt{2}$이고 $\\sqrt{192} = b\\sqrt{3}$일 때, 두 자연수 $a, b$에 대하여 $a + b$의 값은? [3점]",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{162} = \\sqrt{9^2 \\times 2} = 9\\sqrt{2}$이므로 $a = 9$이고,\n$\\sqrt{192} = \\sqrt{8^2 \\times 3} = 8\\sqrt{3}$이므로 $b = 8$이다.\n따라서 $a + b = 9 + 8 = 17$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱인수를 근호 밖으로 꺼내어 두 자연수 계수의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$162$와 $192$를 제곱수와 소수의 곱으로 분해한다.",
    "decisiveStep": "$a=9, b=8$에서 $a+b=17$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_COEFF_SUM",
      "templateKey": null,
      "why": "근호 변형 계수 합"
    },
    "crossConceptKeys": [],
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
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "자연수합"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근의 곱셈과 나눗셈 혼합 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근곱셈나눗셈"
    ],
    "content": "$4\\sqrt{12} \\div \\sqrt{3} \\times \\sqrt{5}$를 간단히 하면? [3점]",
    "choices": [
      "$4\\sqrt{5}$",
      "$6\\sqrt{5}$",
      "$8\\sqrt{5}$",
      "$12\\sqrt{5}$",
      "$8\\sqrt{15}$"
    ],
    "answer": "③",
    "solution": "$4\\sqrt{12} \\div \\sqrt{3} \\times \\sqrt{5} = 4\\sqrt{\\frac{12}{3}} \\times \\sqrt{5} = 4 \\times 2 \\times \\sqrt{5} = 8\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "앞에서부터 순서대로 제곱근의 나눗셈과 곱셈을 수행하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{12} \\div \\sqrt{3} = \\sqrt{4} = 2$부터 계산한 뒤 $\\sqrt{5}$를 곱한다.",
    "decisiveStep": "$4 \\times 2 \\times \\sqrt{5} = 8\\sqrt{5}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_CHAIN_OP",
      "templateKey": null,
      "why": "제곱근 곱·나눗셈"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "근호 정리와 분모 유리화의 덧셈·뺄셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "동류항정리"
    ],
    "content": "$6\\sqrt{7} - \\sqrt{175} + \\frac{21}{\\sqrt{7}}$을 간단히 하면? [3점]",
    "choices": [
      "$2\\sqrt{7}$",
      "$3\\sqrt{7}$",
      "$4\\sqrt{7}$",
      "$5\\sqrt{7}$",
      "$6\\sqrt{7}$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{175} = \\sqrt{25 \\times 7} = 5\\sqrt{7}$이고 $\\frac{21}{\\sqrt{7}} = \\frac{21\\sqrt{7}}{7} = 3\\sqrt{7}$이다.\n따라서 $6\\sqrt{7} - 5\\sqrt{7} + 3\\sqrt{7} = 4\\sqrt{7}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 밖 빼기와 분모의 유리화를 거쳐 동류항을 정리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 항을 $\\sqrt{7}$ 꼴로 고쳐 계수를 더하고 뺀다.",
    "decisiveStep": "$(6 - 5 + 3)\\sqrt{7} = 4\\sqrt{7}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ADD_SUB",
      "templateKey": null,
      "why": "근호 덧셈·뺄셈"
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
            "term": "간단히"
          }
        ],
        "method": [
          {
            "term": "유리화"
          },
          {
            "term": "동류항정리"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "나눗셈이 포함된 제곱근 혼합 덧셈·뺄셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근사칙연산",
      "분모의유리화"
    ],
    "content": "$\\sqrt{98} - 14 \\div \\sqrt{2} + 3\\sqrt{2}$를 간단히 하면? [4점]",
    "choices": [
      "$-3\\sqrt{2}$",
      "$3\\sqrt{2}$",
      "$4\\sqrt{2}$",
      "$5\\sqrt{2}$",
      "$7\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{98} = 7\\sqrt{2}$이고 $14 \\div \\sqrt{2} = \\frac{14}{\\sqrt{2}} = 7\\sqrt{2}$이다.\n따라서 $7\\sqrt{2} - 7\\sqrt{2} + 3\\sqrt{2} = 3\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈을 먼저 유리화해 정리한 뒤 동류항을 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "사칙연산 순서에 따라 $14 \\div \\sqrt{2}$를 먼저 유리화한다.",
    "decisiveStep": "$7\\sqrt{2} - 7\\sqrt{2} + 3\\sqrt{2} = 3\\sqrt{2}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIX_OP",
      "templateKey": null,
      "why": "나눗셈·덧셈 혼합연산"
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
            "term": "간단히"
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
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "실수의 대소 관계 옳은 것 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "참거짓판별"
    ],
    "content": "다음 중 두 실수의 대소 관계가 옳은 것은? [3점]",
    "choices": [
      "$\\sqrt{0.09} < 0.03$",
      "$\\sqrt{5} + 1 < 3$",
      "$2 - \\sqrt{3} < 1$",
      "$\\sqrt{11} + \\sqrt{5} < \\sqrt{11} + 2$",
      "$3\\sqrt{2} < 4$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{0.09} = 0.3 > 0.03$이므로 거짓이다.\n$\\sqrt{5} > 2$이므로 $\\sqrt{5} + 1 > 3$이다. (거짓)\n$\\sqrt{5} > 2$이므로 $\\sqrt{11} + \\sqrt{5} > \\sqrt{11} + 2$이다. (거짓)\n$\\sqrt{3} > 1$이므로 $-\\sqrt{3} < -1$, 즉 $2 - \\sqrt{3} < 1$이다. (옳음)\n$3\\sqrt{2} = \\sqrt{18} > \\sqrt{16} = 4$이므로 거짓이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수 제곱근과 무리수 덧셈·뺄셈의 대소 관계를 정확히 판정하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "양변에서 같은 수를 빼거나 정수를 근호 안으로 넣어 비교한다.",
    "decisiveStep": "$\\sqrt{3} > 1$에서 $2 - \\sqrt{3} < 1$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_CMP_TRUE",
      "templateKey": null,
      "why": "실수 대소 참 판별"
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
            "term": "대소비교"
          }
        ],
        "method": [
          {
            "term": "제곱근"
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
    "conceptClusterKey": "일차식 곱셈 전개식에서 계수와 상수항의 합",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의전개",
      "계수합"
    ],
    "content": "$(3x - 4)(2x + 5)$를 전개한 식에서 $x$의 계수와 상수항의 합은? [3점]",
    "choices": [
      "$-27$",
      "$-13$",
      "$-7$",
      "$7$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$(3x - 4)(2x + 5) = 6x^2 + (15 - 8)x - 20 = 6x^2 + 7x - 20$이다.\n$x$의 계수는 $7$, 상수항은 $-20$이므로 그 합은 $7 + (-20) = -13$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식을 전개해 일차항 계수와 상수항을 읽어 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "분배법칙으로 전개한 뒤 $x$의 계수와 상수항을 더한다.",
    "decisiveStep": "$6x^2 + 7x - 20$에서 $7 + (-20) = -13$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_COEFF_SUM",
      "templateKey": null,
      "why": "전개식 계수와 상수항 합"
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
            "term": "계수합"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "삼항식과 이항식의 곱 전개식 계수 차",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의전개",
      "계수차"
    ],
    "content": "$(2x - y)(x + 3y - 2)$를 전개하여 간단히 하였을 때, $xy$의 계수와 $y$의 계수의 차는? (단, $xy$의 계수에서 $y$의 계수를 뺀다.) [3점]",
    "choices": [
      "$-7$",
      "$3$",
      "$4$",
      "$5$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$(2x - y)(x + 3y - 2) = 2x^2 + 6xy - 4x - xy - 3y^2 + 2y = 2x^2 + 5xy - 3y^2 - 4x + 2y$이다.\n$xy$의 계수는 $5$, $y$의 계수는 $2$이므로 구하는 차는 $5 - 2 = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 전개에서 $xy$ 항과 $y$ 항의 부호에 유의하여 계수를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "필요한 항만 골라 전개하거나 전체를 전개해 동류항을 정리한다.",
    "decisiveStep": "$xy$ 계수 $5$와 $y$ 계수 $2$의 차 $3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TRINOMIAL_COEFF_DIFF",
      "templateKey": null,
      "why": "다항식 전개 계수 차"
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
            "term": "계수차"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "켤레 무리수 유리화와 제곱의 합 대칭식 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "곱셈공식변형"
    ],
    "content": "$a = \\frac{\\sqrt{7} + \\sqrt{6}}{\\sqrt{7} - \\sqrt{6}}$, $b = \\frac{\\sqrt{7} - \\sqrt{6}}{\\sqrt{7} + \\sqrt{6}}$일 때, $a^2 + b^2$의 값은? [4점]",
    "choices": [
      "$26$",
      "$169$",
      "$672$",
      "$674$",
      "$676$"
    ],
    "answer": "④",
    "solution": "분모를 각각 유리화하면\n$a = (\\sqrt{7} + \\sqrt{6})^2 = 13 + 2\\sqrt{42}$, $b = (\\sqrt{7} - \\sqrt{6})^2 = 13 - 2\\sqrt{42}$이다.\n그러므로 $a + b = 26$, $ab = 1$이다.\n따라서 $a^2 + b^2 = (a + b)^2 - 2ab = 26^2 - 2 = 676 - 2 = 674$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 유리화 후 합 $a+b$와 곱 $ab$를 이용해 제곱의 합을 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a, b$를 유리화하여 $a+b=26, ab=1$을 구한 뒤 $(a+b)^2 - 2ab$를 계산한다.",
    "decisiveStep": "$26^2 - 2 = 674$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CONJ_SQ_SUM",
      "templateKey": null,
      "why": "유리화 및 제곱합 변형"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION",
      "CC_SYMMETRIC_POLYNOMIAL"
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
            "term": "제곱의합"
          }
        ],
        "method": [
          {
            "term": "분모의유리화"
          },
          {
            "term": "곱셈공식변형"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "나눗셈 항등식으로 이차식 복원 후 인수분해",
    "category": "인수분해",
    "tags": [
      "다항식나눗셈",
      "인수분해"
    ],
    "content": "$x$에 대한 어떤 이차식을 $x - 4$로 나누었을 때 몫이 $2x + 3$이고 나머지가 $9$이다. 이 이차식을 바르게 인수분해한 것은? [4점]",
    "choices": [
      "$(2x + 1)(x - 3)$",
      "$(2x - 1)(x + 3)$",
      "$(2x + 3)(x - 1)$",
      "$(2x - 3)(x + 1)$",
      "$(2x + 3)(x - 4)$"
    ],
    "answer": "①",
    "solution": "구하는 이차식은 $(x - 4)(2x + 3) + 9$이다.\n전개하여 정리하면 $2x^2 - 5x - 12 + 9 = 2x^2 - 5x - 3$이다.\n이를 인수분해하면 $(2x + 1)(x - 3)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 관계식으로 이차식을 전개해 구한 뒤 다시 인수분해하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-4)(2x+3)+9$를 전개해 동류항을 정리하고 인수분해한다.",
    "decisiveStep": "$2x^2 - 5x - 3 = (2x + 1)(x - 3)$으로 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIV_RESTORE_FACTOR",
      "templateKey": null,
      "why": "이차식 복원 후 인수분해"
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
            "term": "몫"
          },
          {
            "term": "나머지"
          }
        ],
        "goal": [
          {
            "term": "인수분해"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "전개 후 소거를 이용한 켤레 무리수 식의 값",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의전개",
      "켤레무리수"
    ],
    "content": "$x = 3 + 2\\sqrt{6}$, $y = 3 - 2\\sqrt{6}$일 때, $(x - 2)(y - 2) - xy$의 값은? [4점]",
    "choices": [
      "$-16$",
      "$-8$",
      "$-4$",
      "$8$",
      "$16$"
    ],
    "answer": "②",
    "solution": "주어진 식을 전개하여 정리하면\n$(x - 2)(y - 2) - xy = xy - 2x - 2y + 4 - xy = -2(x + y) + 4$이다.\n$x + y = (3 + 2\\sqrt{6}) + (3 - 2\\sqrt{6}) = 6$이므로\n$-2 \\times 6 + 4 = -8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식을 전개해 $xy$를 소거한 뒤 $x+y$만 대입하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 식을 전개해 $-2(x+y)+4$로 간단히 만든다.",
    "decisiveStep": "$x+y=6$을 대입해 $-12+4=-8$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SIMPLIFY_CONJ_EVAL",
      "templateKey": null,
      "why": "식 전개 소거 대입"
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
    "conceptClusterKey": "곱셈 공식 변형을 이용한 차의 제곱 계산",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식변형"
    ],
    "content": "$a + b = 5$, $a^2 + b^2 = 17$일 때, $(a - b)^2$의 값은? [4점]",
    "choices": [
      "$4$",
      "$8$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$a^2 + b^2 = (a + b)^2 - 2ab$에서 $17 = 5^2 - 2ab$이므로 $2ab = 25 - 17 = 8$이다.\n따라서 $(a - b)^2 = a^2 + b^2 - 2ab = 17 - 8 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a+b$와 $a^2+b^2$으로부터 $2ab$를 구하고 $(a-b)^2$을 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(a+b)^2 - (a^2+b^2) = 2ab$를 먼저 구한 뒤 $a^2+b^2 - 2ab$에 대입한다.",
    "decisiveStep": "$2ab=8$에서 $(a-b)^2 = 17 - 8 = 9$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SYM_DIFF_SQ",
      "templateKey": null,
      "why": "곱셈공식 변형 차의 제곱"
    },
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭식"
          }
        ],
        "goal": [
          {
            "term": "차의제곱"
          }
        ],
        "method": [
          {
            "term": "곱셈공식변형"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "분모 유리화 후 이항·제곱을 이용한 이차식 값",
    "category": "다항식의 곱셈",
    "tags": [
      "분모의유리화",
      "식의값"
    ],
    "content": "$x = \\frac{2}{3 - \\sqrt{5}}$일 때, $2x^2 - 6x + 9$의 값은? [4점]",
    "choices": [
      "$13$",
      "$11$",
      "$9$",
      "$7$",
      "$5$"
    ],
    "answer": "④",
    "solution": "분모를 유리화하면 $x = \\frac{2(3 + \\sqrt{5})}{9 - 5} = \\frac{3 + \\sqrt{5}}{2}$이다.\n$2x - 3 = \\sqrt{5}$의 양변을 제곱하면 $4x^2 - 12x + 9 = 5 \\implies 4x^2 - 12x = -4 \\implies 2x^2 - 6x = -2$이다.\n따라서 $2x^2 - 6x + 9 = -2 + 9 = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 유리화 후 근호만 남기고 제곱해 이차식의 값을 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$x$를 유리화하고 $2x-3=\\sqrt{5}$를 제곱해 $2x^2-6x$의 값을 구한다.",
    "decisiveStep": "$2x^2 - 6x = -2$에서 $2x^2 - 6x + 9 = 7$을 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_QUAD_EVAL",
      "templateKey": null,
      "why": "유리화 후 이차식 계산"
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
            "term": "이항제곱"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "완전제곱식 공식을 이용한 수의 계산",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "수의계산"
    ],
    "content": "곱셈 공식을 이용하여 $2025^2 - 2 \\times 2025 \\times 2019 + 2019^2$을 계산한 값은? [4점]",
    "choices": [
      "$6$",
      "$12$",
      "$25$",
      "$36$",
      "$2025$"
    ],
    "answer": "④",
    "solution": "$a = 2025$, $b = 2019$라 하면 주어진 식은 $a^2 - 2ab + b^2 = (a - b)^2$이다.\n따라서 $(2025 - 2019)^2 = 6^2 = 36$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2-2ab+b^2=(a-b)^2$ 구조를 인식해 큰 수의 계산을 간단히 처리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2025$와 $2019$를 각각 $a, b$로 치환하여 완전제곱식으로 묶는다.",
    "decisiveStep": "$(2025-2019)^2 = 6^2 = 36$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_PERFECT_SQ",
      "templateKey": null,
      "why": "완전제곱식 수 계산"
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
            "term": "자연수"
          }
        ],
        "goal": [
          {
            "term": "계산"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "일차식 곱셈 전개식에서 세 미정계수의 합",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의전개",
      "미정계수"
    ],
    "content": "식 $(ax + 5)(3x - b)$를 전개하면 $15x^2 + cx - 20$이 된다. 이때 $a + b + c$의 값은? [4점]",
    "choices": [
      "$4$",
      "$5$",
      "$9$",
      "$14$",
      "$24$"
    ],
    "answer": "①",
    "solution": "$(ax + 5)(3x - b) = 3ax^2 + (15 - ab)x - 5b = 15x^2 + cx - 20$이다.\n$3a = 15$에서 $a = 5$, $-5b = -20$에서 $b = 4$이다.\n따라서 $c = 15 - ab = 15 - 20 = -5$이므로 $a + b + c = 5 + 4 + (-5) = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항과 상수항 계수를 먼저 구한 뒤 일차항 계수의 부호를 정확히 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "전개식과 주어진 식의 각 차수 계수를 비교한다.",
    "decisiveStep": "$a=5, b=4, c=-5$를 합산해 $4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_THREE_COEFF",
      "templateKey": null,
      "why": "세 미정계수의 합"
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
            "term": "계수합"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "content": "다음 중 다항식 $3x^2y - 15xy^2$의 인수가 아닌 것은? [3점]",
    "choices": [
      "$3$",
      "$x - 5$",
      "$xy$",
      "$x - 5y$",
      "$3x$"
    ],
    "answer": "②",
    "solution": "$3x^2y - 15xy^2 = 3xy(x - 5y)$이다.\n따라서 $3$, $xy$, $x - 5y$, $3x$는 모두 인수이지만 $x - 5$는 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $3xy$로 묶어 각 인수를 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "공통인수로 묶은 뒤 곱으로 연결된 인수의 조합을 확인한다.",
    "decisiveStep": "괄호 안의 인수가 $x - 5y$이므로 $x - 5$가 인수가 아님을 가리는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NOT_A_FACTOR",
      "templateKey": null,
      "why": "다항식 인수 판별"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 되기 위한 일차항 계수 조건",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "식 $9x^2 + \\square x + \\frac{1}{4}$이 완전제곱식이 되도록 하는 $\\square$ 안에 알맞은 수는? [4점]",
    "choices": [
      "$\\pm\\frac{3}{2}$",
      "$\\pm 6$",
      "$\\pm\\frac{1}{2}$",
      "$\\pm 3$",
      "$\\pm 9$"
    ],
    "answer": "④",
    "solution": "$9x^2 + \\square x + \\frac{1}{4} = (3x)^2 + \\square x + \\left(\\frac{1}{2}\\right)^2$이므로\n$\\square = \\pm 2 \\times 3 \\times \\frac{1}{2} = \\pm 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양·음의 부호 두 가지가 모두 가능함을 확인하는 완전제곱식 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(3x \\pm \\frac{1}{2})^2$의 전개식에서 일차항 계수를 구한다.",
    "decisiveStep": "$\\pm 2 \\cdot 3 \\cdot \\frac{1}{2} = \\pm 3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_MID",
      "templateKey": null,
      "why": "완전제곱식 일차항 계수"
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
            "term": "일차항계수"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "인수분해와 절댓값 성질을 결합한 식 간단히 하기",
    "category": "제곱근과 실수",
    "tags": [
      "완전제곱식",
      "제곱근의성질"
    ],
    "content": "$1 < x < 4$일 때, $\\sqrt{x^2 - 2x + 1} - \\sqrt{x^2 - 8x + 16}$을 간단히 하면? [4점]",
    "choices": [
      "$2x - 5$",
      "$3$",
      "$-3$",
      "$5 - 2x$",
      "$2x + 3$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{x^2 - 2x + 1} - \\sqrt{x^2 - 8x + 16} = \\sqrt{(x - 1)^2} - \\sqrt{(x - 4)^2} = |x - 1| - |x - 4|$이다.\n$1 < x < 4$이므로 $x - 1 > 0$, $x - 4 < 0$이다.\n따라서 $(x - 1) - \\{-(x - 4)\\} = x - 1 + x - 4 = 2x - 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 이차식을 완전제곱식으로 인수분해한 뒤 부호에 따라 절댓값을 푸는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 근호 안을 $(x-1)^2, (x-4)^2$으로 인수분해하고 부호를 판별한다.",
    "decisiveStep": "$(x-1) - (4-x) = 2x - 5$로 뺄셈 부호를 정확히 정리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_RADICAL_ABS",
      "templateKey": null,
      "why": "완전제곱식·절댓값 결합"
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
            "term": "범위"
          }
        ],
        "goal": [
          {
            "term": "식간단히"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식으로 묶은 뒤 합차공식으로 인수분해",
    "category": "인수분해",
    "tags": [
      "항이4개인인수분해",
      "합차공식"
    ],
    "content": "식 $x^2 - 4y^2 - 9z^2 + 12yz$를 바르게 인수분해한 것은? [4점]",
    "choices": [
      "$(x + 2y + 3z)(x - 2y - 3z)$",
      "$(x + 2y - 3z)(x + 2y + 3z)$",
      "$(x + 2y - 3z)(x - 2y + 3z)$",
      "$(x - 2y - 3z)(x - 2y + 3z)$",
      "$(x + 4y - 9z)(x - 4y + 9z)$"
    ],
    "answer": "③",
    "solution": "뒤의 세 항을 음의 부호로 묶으면\n$x^2 - 4y^2 - 9z^2 + 12yz = x^2 - (4y^2 - 12yz + 9z^2) = x^2 - (2y - 3z)^2$이다.\n합차공식을 적용하면 $\\{x + (2y - 3z)\\}\\{x - (2y - 3z)\\} = (x + 2y - 3z)(x - 2y + 3z)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "뒤 세 항을 음수로 묶어 완전제곱식을 만든 뒤 합차공식을 적용하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$-(4y^2 - 12yz + 9z^2) = -(2y - 3z)^2$으로 묶어 $A^2 - B^2$ 꼴을 만든다.",
    "decisiveStep": "$x^2 - (2y - 3z)^2 = (x + 2y - 3z)(x - 2y + 3z)$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FOUR_TERM_GROUP_FACTOR",
      "templateKey": null,
      "why": "4항 묶기 합차공식"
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
            "term": "인수분해"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "연속 합차공식을 이용한 거듭제곱 수의 약수 판별",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "약수판별"
    ],
    "content": "인수분해 공식을 이용하여 $3^8 - 1$의 약수를 구할 때, 다음 두 자리 자연수 중 $3^8 - 1$의 약수가 아닌 것은? [4점]",
    "choices": [
      "$82$",
      "$41$",
      "$20$",
      "$16$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "합차공식을 연속으로 적용하면\n$3^8 - 1 = (3^4 - 1)(3^4 + 1) = (3^2 - 1)(3^2 + 1)(3^4 + 1)$\n$= 8 \\times 10 \\times 82 = 2^3 \\times (2 \\times 5) \\times (2 \\times 41) = 2^5 \\times 5 \\times 41$이다.\n따라서 $16, 20, 41, 82$는 모두 약수이지만 $3$을 소인수로 가지지 않으므로 $15$는 약수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식을 2회 연속 적용해 소인수분해하고 두 자리 약수 여부를 가리는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$3^8 - 1$을 인수분해해 모든 소인수($2, 5, 41$)를 구한다.",
    "decisiveStep": "$3^8 - 1 = 2^5 \\times 5 \\times 41$에 소인수 $3$이 없어 $15$가 약수가 아님을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POW_DIFF_DIVISOR",
      "templateKey": null,
      "why": "합차공식 약수 판별"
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
            "term": "거듭제곱"
          }
        ],
        "goal": [
          {
            "term": "약수아닌것"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          },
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수의 정수 부분과 소수 부분 계산 서술형",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "소수부분"
    ],
    "content": "[서술형 1] $3\\sqrt{5}$의 정수 부분을 $a$, 소수 부분을 $b$라 할 때, $a, b$의 값과 $\\sqrt{5}a - 5b$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$a = 6$, $b = 3\\sqrt{5} - 6$, 값: $30 - 9\\sqrt{5}$",
    "solution": "$3\\sqrt{5} = \\sqrt{45}$이고 $36 < 45 < 49$이므로 $6 < 3\\sqrt{5} < 7$이다.\n따라서 정수 부분은 $a = 6$, 소수 부분은 $b = 3\\sqrt{5} - 6$이다.\n그러므로 $\\sqrt{5}a - 5b = 6\\sqrt{5} - 5(3\\sqrt{5} - 6) = 6\\sqrt{5} - 15\\sqrt{5} + 30 = 30 - 9\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안으로 수를 넣어 정수·소수 부분을 구하고 무리수 식에 대입하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$3\\sqrt{5} = \\sqrt{45}$의 제곱수 범위를 찾아 $a, b$를 구한 뒤 대입한다.",
    "decisiveStep": "$6\\sqrt{5} - 5(3\\sqrt{5} - 6) = 30 - 9\\sqrt{5}$를 정리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_FRAC_ESSAY",
      "templateKey": null,
      "why": "정수·소수 부분 서술형"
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
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "정수부분"
          },
          {
            "term": "소수부분"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "모눈종이 두 직각삼각형 작도와 수직선 거리 계산",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "피타고라스",
      "거리"
    ],
    "content": "[서술형 2] 모눈 한 칸의 길이가 $1$인 모눈종이 위의 수직선에서 $\\overline{AB} = \\overline{PB}$, $\\overline{CD} = \\overline{CQ}$가 되도록 두 점 $P, Q$를 정하였다. (단, $B$는 $-3$, $C$는 $2$에 대응하고, $P$는 $B$의 왼쪽, $Q$는 $C$의 오른쪽에 있으며, $AB$는 가로 $2$, 세로 $3$, $CD$는 가로 $4$, 세로 $1$인 직각삼각형의 빗변이다.) 점 $P$에 대응하는 수, 점 $Q$에 대응하는 수, 그리고 선분 $PQ$의 길이를 각각 구하시오. [7점]",
    "choices": [],
    "answer": "$P: -3 - \\sqrt{13}$, $Q: 2 + \\sqrt{17}$, $\\overline{PQ} = 5 + \\sqrt{13} + \\sqrt{17}$",
    "solution": "피타고라스 정리에 의해 $\\overline{AB} = \\sqrt{2^2 + 3^2} = \\sqrt{13}$, $\\overline{CD} = \\sqrt{4^2 + 1^2} = \\sqrt{17}$이다.\n$P$는 $B(-3)$의 왼쪽에 있으므로 $P$에 대응하는 수는 $-3 - \\sqrt{13}$이고,\n$Q$는 $C(2)$의 오른쪽에 있으므로 $Q$에 대응하는 수는 $2 + \\sqrt{17}$이다.\n따라서 선분 $PQ$의 길이는 $\\overline{PQ} = (2 + \\sqrt{17}) - (-3 - \\sqrt{13}) = 5 + \\sqrt{13} + \\sqrt{17}$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "number-line-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/21_동산중_1학기_중간_중3_유사2/q24-problem.plan.json",
      "reason": "가로 두 칸과 세로 세 칸의 빗변 AB를 B 왼쪽으로 옮겨 P, 가로 네 칸과 세로 한 칸의 빗변 CD를 C 오른쪽으로 옮겨 Q를 표시했다. B는 -3, C는 2에 대응한다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "number-line-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/21_동산중_1학기_중간_중3_유사2/q24-solution.plan.json",
      "reason": "P는 -3에서 루트 13만큼 왼쪽, Q는 2에서 루트 17만큼 오른쪽에 있다. 두 점 사이의 거리는 5 더하기 루트 13 더하기 루트 17이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모눈 위의 두 직각삼각형 빗변 길이를 구하고 수직선 위 좌우 이동 좌표를 이용해 두 점 사이의 거리를 구하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "각 빗변 길이를 피타고라스 정리로 구한 뒤 기준점의 좌우 방향에 맞게 좌표를 정한다.",
    "decisiveStep": "$(2+\\sqrt{17}) - (-3-\\sqrt{13}) = 5 + \\sqrt{13} + \\sqrt{17}$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_GRID_DIST_ESSAY",
      "templateKey": null,
      "why": "모눈 직각삼각형 거리 서술형"
    },
    "crossConceptKeys": [],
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
            "term": "모눈"
          },
          {
            "term": "수직선"
          }
        ],
        "goal": [
          {
            "term": "좌표와거리"
          }
        ],
        "method": [
          {
            "term": "피타고라스"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/21_동산중_1학기_중간_중3_유사2/q24-problem.svg",
    "imageAlt": "가로 두 칸과 세로 세 칸의 빗변 AB를 B 왼쪽으로 옮겨 P, 가로 네 칸과 세로 한 칸의 빗변 CD를 C 오른쪽으로 옮겨 Q를 표시했다. B는 -3, C는 2에 대응한다.",
    "imageCaption": "두 빗변의 길이를 옮긴 수직선",
    "imageScale": 100,
    "imageSize": "large",
    "imageSizeOverride": "full",
    "layoutForce": "subjective-2up",
    "solutionImage": "assets/images/21_동산중_1학기_중간_중3_유사2/q24-solution.svg",
    "solutionImageAlt": "P는 -3에서 루트 13만큼 왼쪽, Q는 2에서 루트 17만큼 오른쪽에 있다. 두 점 사이의 거리는 5 더하기 루트 13 더하기 루트 17이다.",
    "solutionImageCaption": "두 좌표의 차로 구한 거리",
    "solutionImageScale": 100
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 이차식의 인수분해와 공통인수 구하기",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "완전제곱식",
      "공통인수"
    ],
    "content": "[서술형 3] 다음 두 다항식을 각각 인수분해하고, 두 다항식의 공통인수를 구하시오. [6점]<div class='box'>$4x^2 - 9y^2,\\qquad 4x^2 - 12xy + 9y^2$</div>",
    "choices": [],
    "answer": "$(2x + 3y)(2x - 3y)$, $(2x - 3y)^2$, 공통인수: $2x - 3y$",
    "solution": "$4x^2 - 9y^2 = (2x)^2 - (3y)^2 = (2x + 3y)(2x - 3y)$이고,\n$4x^2 - 12xy + 9y^2 = (2x - 3y)^2$이다.\n따라서 두 다항식의 공통인수는 $2x - 3y$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식과 완전제곱식으로 두 다항식을 인수분해하여 공통인수를 찾는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "두 식을 각각 인수분해 공식으로 분해한 뒤 공통된 일차인수를 적는다.",
    "decisiveStep": "$(2x+3y)(2x-3y)$와 $(2x-3y)^2$에서 공통인수 $2x-3y$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TWO_POLY_COMMON_ESSAY",
      "templateKey": null,
      "why": "인수분해 및 공통인수 서술형"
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
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "공통인수"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          },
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
  }
];
