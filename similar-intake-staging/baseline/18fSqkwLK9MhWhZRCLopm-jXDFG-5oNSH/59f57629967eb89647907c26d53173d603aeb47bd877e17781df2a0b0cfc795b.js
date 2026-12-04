/* 2026학년도 연향중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "26_연향중_1학기_중간_중3_유사2";
window.examDisplayTitle = "26_연향중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "26_연향중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/26_연향중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 23,
  totalScore: 100,
  generatedAt: "2026-11-27"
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
    "conceptClusterKey": "제곱근의 뜻과 성질",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "양의제곱근",
      "음의제곱근"
    ],
    "content": "다음 중 옳은 것은?",
    "choices": [
      "$\\sqrt{49}$의 제곱근은 $\\pm 7$이다.",
      "$-9$는 $81$의 음의 제곱근이다.",
      "$\\sqrt{(-5)^2} = -5$이다.",
      "$-4$의 제곱근은 $-2$이다.",
      "$0$의 제곱근은 $2$개이다."
    ],
    "answer": "②",
    "solution": "① $\\sqrt{49} = 7$이므로 $\\sqrt{49}$의 제곱근은 $7$의 제곱근인 $\\pm\\sqrt{7}$이다.\n② $(-9)^2 = 81$이고 $-9 < 0$이므로 $-9$는 $81$의 음의 제곱근이다.\n③ $\\sqrt{(-5)^2} = \\sqrt{25} = 5$이다.\n④ 음수의 제곱근은 실수 범위에서 존재하지 않는다.\n⑤ $0$의 제곱근은 $0$ 하나뿐이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "개념 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 정의와 기호 $\\sqrt{a}$의 의미를 직접 확인한다.",
    "level": "하",
    "primaryMethod": "제곱근의 정의에 따라 각 명제의 참과 거짓을 판별한다.",
    "decisiveStep": "$-9$를 제곱하면 $81$이고 음수이므로 $81$의 음의 제곱근임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF",
      "templateKey": null,
      "why": "제곱근의 뜻과 성질 판별"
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
    "conceptClusterKey": "제곱근의 성질을 이용한 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "혼합계산"
    ],
    "content": "다음 식을 계산한 값은?\n$$\\sqrt{(-7)^2} - (-\\sqrt{15})^2 \\div \\sqrt{\\frac{25}{9}}$$",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{(-7)^2} = 7$\n$(-\\sqrt{15})^2 = 15$\n$\\sqrt{\\frac{25}{9}} = \\frac{5}{3}$\n따라서 주어진 식은\n$7 - 15 \\div \\frac{5}{3} = 7 - 15 \\times \\frac{3}{5} = 7 - 9 = -2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 성질로 각 항을 유리수로 바꾼 뒤 나눗셈과 뺄셈을 순서대로 계산한다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{a^2}=|a|$와 $(\\sqrt{a})^2=a$를 적용해 혼합계산을 수행한다.",
    "decisiveStep": "$15 \\div \\frac{5}{3} = 9$를 먼저 계산해 $7 - 9 = -2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_CALC",
      "templateKey": null,
      "why": "제곱근의 성질 혼합계산"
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
            "term": "혼합계산"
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
    "conceptClusterKey": "제곱근이 자연수가 될 조건",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "자연수",
      "소인수분해",
      "완전제곱수"
    ],
    "content": "$\\sqrt{72x}$가 자연수가 되도록 하는 두 자리 자연수 $x$의 개수는?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$72 = 2^3 \\times 3^2 = 6^2 \\times 2$이므로\n$\\sqrt{72x} = \\sqrt{6^2 \\times 2x}$가 자연수가 되려면 $x = 2k^2$ ($k$는 자연수) 꼴이어야 한다.\n$x$가 두 자리 자연수이므로 $10 \\le 2k^2 \\le 99$, 즉 $5 \\le k^2 \\le 49.5$이다.\n이를 만족하는 자연수 $k$는 $3, 4, 5, 6, 7$이므로\n$x = 18, 32, 50, 72, 98$로 모두 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 조건 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 범위 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소인수분해 후 두 자리 자연수 범위 $10 \\le x \\le 99$에 맞는 제곱수 개수를 센다.",
    "level": "중",
    "primaryMethod": "$72=6^2\\times 2$에서 $x=2k^2$ 꼴을 세우고 $10\\le 2k^2\\le 99$의 해를 구한다.",
    "decisiveStep": "$k=3,4,5,6,7$에 대응하는 두 자리 자연수 $5$개를 정확히 세는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_NATURAL",
      "templateKey": null,
      "why": "근호 안이 제곱수가 되는 두 자리 자연수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TWO_DIGIT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수형",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          },
          {
            "term": "자연수"
          }
        ],
        "goal": [
          {
            "term": "개수"
          }
        ],
        "method": [
          {
            "term": "소인수분해"
          }
        ],
        "condition": [
          {
            "term": "두자리수"
          }
        ]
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
    "conceptClusterKey": "제곱근의 대소비교",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "대소비교",
      "부등호"
    ],
    "content": "다음 <보기> 중 대소 관계가 옳은 것을 있는 대로 고른 것은?\n\n<b><보기></b>\nㄱ. $\\sqrt{11} > 3.3$\nㄴ. $\\sqrt{0.5} < 0.5$\nㄷ. $-4 > -\\sqrt{19}$\nㄹ. $-\\frac{\\sqrt{5}}{3} < -\\frac{\\sqrt{6}}{3}$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ. $3.3 = \\sqrt{3.3^2} = \\sqrt{10.89}$이고 $11 > 10.89$이므로 $\\sqrt{11} > 3.3$이다. (참)\nㄴ. $0.5 = \\sqrt{0.25}$이고 $0.5 > 0.25$이므로 $\\sqrt{0.5} > 0.5$이다. (거짓)\nㄷ. $4 = \\sqrt{16} < \\sqrt{19}$이므로 $-4 > -\\sqrt{19}$이다. (참)\nㄹ. $\\sqrt{5} < \\sqrt{6}$이므로 $\\frac{\\sqrt{5}}{3} < \\frac{\\sqrt{6}}{3}$, 즉 $-\\frac{\\sqrt{5}}{3} > -\\frac{\\sqrt{6}}{3}$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수 크기 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근호 안의 수 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수를 근호 안으로 넣거나 음수의 부호 방향을 반전해 대소를 비교한다.",
    "level": "중",
    "primaryMethod": "양변을 제곱하거나 근호 안의 수를 비교해 부등식의 참·거짓을 판정한다.",
    "decisiveStep": "음수 비교에서 절댓값이 클수록 작아지는 성질과 $3.3^2=10.89$ 계산을 적용하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_INEQ",
      "templateKey": null,
      "why": "제곱근 대소비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "보기 선택",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "대소비교"
          }
        ],
        "method": [
          {
            "term": "부등호"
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
    "conceptClusterKey": "유리수와 무리수의 구분",
    "category": "제곱근과 실수",
    "tags": [
      "무리수",
      "유리수",
      "순환소수"
    ],
    "content": "다음 <보기> 중 무리수인 것의 개수는?\n\n<b><보기></b>\n$$\\sqrt{0.04},\\quad \\sqrt{\\frac{16}{49}},\\quad 2\\pi,\\quad 0.\\dot{3}\\dot{6},\\quad \\sqrt{12}-2,\\quad -\\sqrt{25},\\quad 3.14159$$",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{0.04} = 0.2$ (유리수)\n$\\sqrt{\\frac{16}{49}} = \\frac{4}{7}$ (유리수)\n$2\\pi$ (무리수)\n$0.\\dot{3}\\dot{6} = \\frac{36}{99} = \\frac{4}{11}$ (유리수)\n$\\sqrt{12}-2 = 2\\sqrt{3}-2$ (무리수)\n$-\\sqrt{25} = -5$ (유리수)\n$3.14159$ (유한소수이므로 유리수)\n따라서 무리수는 $2\\pi$, $\\sqrt{12}-2$의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수의 분류 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 수의 형태 판별로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호가 벗겨지는 수와 순환소수·유한소수를 가려내어 무리수를 찾는다.",
    "level": "하",
    "primaryMethod": "근호를 간단히 하고 소수의 종류를 구분하여 무리수의 개수를 센다.",
    "decisiveStep": "$\\sqrt{0.04}=0.2$와 $3.14159$가 유리수임을 구분하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_COUNT",
      "templateKey": null,
      "why": "유리수와 무리수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수형",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "무리수"
          }
        ],
        "method": [
          {
            "term": "분류"
          }
        ],
        "condition": []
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
    "conceptClusterKey": "실수와 수직선의 성질",
    "category": "제곱근과 실수",
    "tags": [
      "실수",
      "수직선",
      "유리수",
      "무리수"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "모든 유리수는 수직선 위의 점에 대응한다.",
      "서로 다른 두 유리수 사이에는 유한개의 유리수만 존재한다.",
      "수직선은 유리수와 무리수에 대응하는 점들로 완전히 메울 수 있다.",
      "순환하지 않는 무한소수는 모두 무리수이다.",
      "$3-\\sqrt{5}$에 대응하는 점은 수직선 위에 나타낼 수 있다."
    ],
    "answer": "②",
    "solution": "① 모든 유리수는 실수이므로 수직선 위의 한 점에 대응한다. (참)\n② 서로 다른 두 유리수 사이에는 무수히 많은 유리수가 존재한다. (거짓)\n③ 실수는 유리수와 무리수로 이루어지며, 실수 전체는 수직선을 완전히 메운다. (참)\n④ 순환하지 않는 무한소수는 무리수의 정의에 해당한다. (참)\n⑤ $3-\\sqrt{5}$는 실수이므로 수직선 위에 나타낼 수 있다. (참)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수의 성질 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "명제 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수의 조밀성과 수직선 완비성에 대한 기본 개념을 확인한다.",
    "level": "하",
    "primaryMethod": "유리수와 무리수, 수직선의 대응 관계 명제를 하나씩 점검한다.",
    "decisiveStep": "두 유리수 사이에 무수히 많은 유리수가 존재함을 근거로 ②가 거짓임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_LINE",
      "templateKey": null,
      "why": "실수와 수직선 개념 판별"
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
    "conceptClusterKey": "세 무리수의 대소비교",
    "category": "제곱근과 실수",
    "tags": [
      "무리수",
      "대소비교",
      "뺄셈"
    ],
    "content": "세 수 $A = 4 + \\sqrt{5}$, $B = 9 - \\sqrt{5}$, $C = 3\\sqrt{5}$의 대소 관계로 옳은 것은?",
    "choices": [
      "$A < C < B$",
      "$A < B < C$",
      "$C < A < B$",
      "$B < C < A$",
      "$C < B < A$"
    ],
    "answer": "①",
    "solution": "두 수의 차를 이용해 비교하면\n$A - C = (4 + \\sqrt{5}) - 3\\sqrt{5} = 4 - 2\\sqrt{5} = \\sqrt{16} - \\sqrt{20} < 0$\n이므로 $A < C$이다.\n$B - C = (9 - \\sqrt{5}) - 3\\sqrt{5} = 9 - 4\\sqrt{5} = \\sqrt{81} - \\sqrt{80} > 0$\n이므로 $C < B$이다.\n따라서 $A < C < B$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 수의 대소 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 수의 차 부호 판정으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 차를 계산해 근호 안의 수를 비교함으로써 대소 순서를 결정한다.",
    "level": "중",
    "primaryMethod": "$A-C$와 $B-C$의 부호를 근호 비교로 판정한다.",
    "decisiveStep": "$9 - 4\\sqrt{5} = \\sqrt{81} - \\sqrt{80} > 0$을 통해 $C < B$를 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_REAL_COMPARE",
      "templateKey": null,
      "why": "세 무리수의 대소비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "대소 판정",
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
            "term": "뺄셈"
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 어림한 값",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "근사값",
      "소수점"
    ],
    "content": "$\\sqrt{3.25} = 1.803$, $\\sqrt{32.5} = 5.701$일 때, $\\sqrt{3250} = a$, $\\sqrt{0.0325} = b$라 하자. $a - 10b$의 값은?",
    "choices": [
      "$53.407$",
      "$54.207$",
      "$55.207$",
      "$56.827$",
      "$58.813$"
    ],
    "answer": "③",
    "solution": "$a = \\sqrt{3250} = \\sqrt{32.5 \\times 10^2} = 10\\sqrt{32.5} = 10 \\times 5.701 = 57.01$\n$b = \\sqrt{0.0325} = \\sqrt{3.25 \\times \\frac{1}{10^2}} = \\frac{1}{10}\\sqrt{3.25} = 0.1 \\times 1.803 = 0.1803$\n따라서 $10b = 1.803$이므로\n$a - 10b = 57.01 - 1.803 = 55.207$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근의 어림한 값 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소수점 이동 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "10의 짝수 거듭제곱으로 분리해 근사값을 구하고 $a-10b$를 계산한다.",
    "level": "중",
    "primaryMethod": "$100$과 $0.01$을 근호 밖으로 꺼내어 $a, b$를 구한다.",
    "decisiveStep": "$\\sqrt{3250}=10\\sqrt{32.5}$와 $\\sqrt{0.0325}=0.1\\sqrt{3.25}$로 정확히 연결하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_APPROX",
      "templateKey": null,
      "why": "제곱근 어림한 값 계산"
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
            "term": "거듭제곱"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호를 포함한 식의 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "사칙계산",
      "동류항"
    ],
    "content": "다음 계산 중 옳은 것은?",
    "choices": [
      "$\\frac{\\sqrt{49}}{7} = \\sqrt{7}$",
      "$-3\\sqrt{6} = \\sqrt{54}$",
      "$\\sqrt{11} + \\sqrt{6} = \\sqrt{17}$",
      "$\\sqrt{27} - \\sqrt{12} = \\sqrt{15}$",
      "$8\\sqrt{7} - 3\\sqrt{7} = 5\\sqrt{7}$"
    ],
    "answer": "⑤",
    "solution": "① $\\frac{\\sqrt{49}}{7} = \\frac{7}{7} = 1$\n② $-3\\sqrt{6} = -\\sqrt{54}$\n③ $\\sqrt{11}$과 $\\sqrt{6}$은 근호 안의 수가 달라 하나로 합칠 수 없다.\n④ $\\sqrt{27} - \\sqrt{12} = 3\\sqrt{3} - 2\\sqrt{3} = \\sqrt{3}$\n⑤ $8\\sqrt{7} - 3\\sqrt{7} = (8-3)\\sqrt{7} = 5\\sqrt{7}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "단순 근호 계산 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선지의 계산 확인으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호를 포함한 사칙연산의 기본 규칙과 흔한 오답 유형을 판별한다.",
    "level": "하",
    "primaryMethod": "각 선지의 근호 계산을 직접 수행하여 옳은 식을 찾는다.",
    "decisiveStep": "근호 안의 수가 같은 동류항끼리만 덧셈·뺄셈이 가능함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_OP_CHECK",
      "templateKey": null,
      "why": "근호 포함 식 계산 판별"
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
            "term": "사칙계산"
          }
        ],
        "condition": []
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
    "conceptClusterKey": "도형 넓이와 제곱근의 곱셈·나눗셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "삼각형",
      "직사각형",
      "넓이",
      "제곱근"
    ],
    "content": "다음 그림과 같이 밑변의 길이가 $\\sqrt{54}$, 높이가 $\\sqrt{20}$인 삼각형과 가로의 길이가 $\\sqrt{15}$인 직사각형의 넓이가 서로 같을 때, 이 직사각형의 세로의 길이 $x$의 값은?",
    "choices": [
      "$\\sqrt{14}$",
      "$\\sqrt{15}$",
      "$4$",
      "$\\sqrt{17}$",
      "$3\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "삼각형의 넓이는 $\\frac{1}{2} \\times \\sqrt{54} \\times \\sqrt{20} = \\frac{1}{2} \\times 3\\sqrt{6} \\times 2\\sqrt{5} = 3\\sqrt{30}$이다.\n직사각형의 넓이는 $\\sqrt{15} \\times x$이고 두 도형의 넓이가 같으므로\n$\\sqrt{15}\\,x = 3\\sqrt{30}$\n$x = \\frac{3\\sqrt{30}}{\\sqrt{15}} = 3\\sqrt{\\frac{30}{15}} = 3\\sqrt{2}$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "삼각형(밑변 √54, 높이 √20)과 직사각형(가로 √15, 세로 x)의 나란한 도형 작도",
      "spec": "왼쪽에 밑변 √54, 높이 √20(점선 수선 및 직각 기호)인 삼각형, 오른쪽에 가로 √15, 세로 x인 직사각형을 나란히 배치. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "도형 변 길이 치수선 및 넓이 등식 보조 표기",
      "spec": "문제 도형에 밑변 3√6, 높이 2√5 변환 표기 추가. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이를 근호 곱셈으로 구한 뒤 직사각형 가로 길이로 나누어 세로 $x$를 구한다.",
    "level": "중",
    "primaryMethod": "삼각형 넓이 $\\frac{1}{2}\\sqrt{54}\\sqrt{20}$을 직사각형 가로 $\\sqrt{15}$로 나눈다.",
    "decisiveStep": "$\\frac{3\\sqrt{30}}{\\sqrt{15}} = 3\\sqrt{2}$로 약분하여 $x$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_AREA",
      "templateKey": null,
      "why": "도형 넓이를 이용한 제곱근 곱셈·나눗셈"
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
            "term": "세로"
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
    "conceptClusterKey": "근호 안과 밖의 문자 변형",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "문자의변형",
      "근호"
    ],
    "content": "$a > 0$, $b > 0$, $c > 0$이고 $\\sqrt{abc} = 4$일 때,\n$$\\frac{a}{2}\\sqrt{\\frac{48bc}{a}} - \\frac{b}{3}\\sqrt{\\frac{27ac}{b}} + c\\sqrt{\\frac{12ab}{c}}$$\n의 값은?",
    "choices": [
      "$4\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$8\\sqrt{3}$",
      "$12\\sqrt{3}$",
      "$16\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "$a > 0, b > 0, c > 0$이므로 $a\\sqrt{\\frac{bc}{a}} = \\sqrt{a^2 \\cdot \\frac{bc}{a}} = \\sqrt{abc} = 4$이다.\n마찬가지로 $b\\sqrt{\\frac{ac}{b}} = \\sqrt{abc} = 4$, $c\\sqrt{\\frac{ab}{c}} = \\sqrt{abc} = 4$이다.\n각 항의 숫자를 근호 밖으로 꺼내면\n$\\frac{a}{2}\\sqrt{\\frac{48bc}{a}} = \\frac{4\\sqrt{3}}{2}\\sqrt{abc} = 2\\sqrt{3} \\times 4 = 8\\sqrt{3}$\n$\\frac{b}{3}\\sqrt{\\frac{27ac}{b}} = \\frac{3\\sqrt{3}}{3}\\sqrt{abc} = \\sqrt{3} \\times 4 = 4\\sqrt{3}$\n$c\\sqrt{\\frac{12ab}{c}} = 2\\sqrt{3}\\sqrt{abc} = 2\\sqrt{3} \\times 4 = 8\\sqrt{3}$\n따라서 구하는 값은 $8\\sqrt{3} - 4\\sqrt{3} + 8\\sqrt{3} = 12\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 식 변형 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 밖의 양수 문자를 근호 안으로 넣어 모든 항을 $\\sqrt{abc}$의 배수로 통일한다.",
    "level": "상",
    "primaryMethod": "양수 조건을 이용해 근호 밖 문자를 제곱해 안으로 넣고 $\\sqrt{abc}=4$를 대입한다.",
    "decisiveStep": "세 항이 모두 $\\sqrt{abc}$와 $\\sqrt{3}$의 곱으로 정리됨을 포착하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_VAR_IN",
      "templateKey": null,
      "why": "근호 안팎 문자 이동과 식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "식의 값",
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
            "term": "대입"
          }
        ],
        "condition": [
          {
            "term": "양수"
          }
        ]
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
    "conceptClusterKey": "분모의 유리화와 계수 비교",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리화",
      "계수",
      "무리수"
    ],
    "content": "유리수 $a, b$에 대하여\n$$\\frac{12-\\sqrt{3}}{\\sqrt{6}} - \\frac{3\\sqrt{3}-8}{\\sqrt{2}} = a\\sqrt{6} + b\\sqrt{2}$$\n가 성립할 때, $b - a$의 값은?",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "각 분수의 분모를 유리화하면\n$\\frac{12-\\sqrt{3}}{\\sqrt{6}} = \\frac{(12-\\sqrt{3})\\sqrt{6}}{6} = \\frac{12\\sqrt{6}-3\\sqrt{2}}{6} = 2\\sqrt{6} - \\frac{1}{2}\\sqrt{2}$\n$\\frac{3\\sqrt{3}-8}{\\sqrt{2}} = \\frac{(3\\sqrt{3}-8)\\sqrt{2}}{2} = \\frac{3\\sqrt{6}-8\\sqrt{2}}{2} = \\frac{3}{2}\\sqrt{6} - 4\\sqrt{2}$\n따라서 좌변은\n$\\left(2\\sqrt{6} - \\frac{1}{2}\\sqrt{2}\\right) - \\left(\\frac{3}{2}\\sqrt{6} - 4\\sqrt{2}\\right) = \\frac{1}{2}\\sqrt{6} + \\frac{7}{2}\\sqrt{2}$\n$a, b$가 유리수이므로 $a = \\frac{1}{2}$, $b = \\frac{7}{2}$이다.\n따라서 $b - a = \\frac{7}{2} - \\frac{1}{2} = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "분모의 유리화 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 유리화하고 동류항끼리 정리한 뒤 유리수 $a, b$를 구한다.",
    "level": "중",
    "primaryMethod": "분모의 유리화를 수행해 $\\sqrt{6}$과 $\\sqrt{2}$의 계수를 각각 구한다.",
    "decisiveStep": "뺄셈 시 괄호 분배 부호 실수를 피하고 $a=\\frac{1}{2}, b=\\frac{7}{2}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_COEFF",
      "templateKey": null,
      "why": "유리화와 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계수 구하기",
      "slots": {
        "given": [
          {
            "term": "유리화"
          }
        ],
        "goal": [
          {
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "유리화"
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
    "conceptClusterKey": "사다리꼴 넓이와 근호 방정식",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "사다리꼴",
      "넓이",
      "높이",
      "제곱근"
    ],
    "content": "다음 그림과 같이 윗변의 길이가 $\\sqrt{45}\\text{ cm}$, 아랫변의 길이가 $\\sqrt{80}\\text{ cm}$이고 넓이가 $21\\sqrt{10}\\text{ cm}^2$인 사다리꼴 $ABCD$의 높이 $h\\text{ (cm)}$의 값은?",
    "choices": [
      "$5\\sqrt{2}$",
      "$6\\sqrt{2}$",
      "$7\\sqrt{2}$",
      "$8\\sqrt{2}$",
      "$9\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{45} = 3\\sqrt{5}$, $\\sqrt{80} = 4\\sqrt{5}$이므로 윗변과 아랫변의 길이의 합은\n$3\\sqrt{5} + 4\\sqrt{5} = 7\\sqrt{5}\\text{ (cm)}$이다.\n사다리꼴의 넓이 공식에서\n$\\frac{1}{2} \\times 7\\sqrt{5} \\times h = 21\\sqrt{10}$\n$h = \\frac{42\\sqrt{10}}{7\\sqrt{5}} = 6\\sqrt{2}$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "윗변 √45, 아랫변 √80, 높이 h 수선이 표시된 사다리꼴 ABCD 작도",
      "spec": "사다리꼴 ABCD에 윗변 AD=√45 cm, 아랫변 BC=√80 cm, 점 A에서 BC에 내린 수선 AH=h(직각 기호) 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "윗변 3√5, 아랫변 4√5 변환 치수 표기",
      "spec": "사다리꼴 도형에 √45=3√5, √80=4√5 보조 치수 표기. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이와 윗변·아랫변을 이용해 역으로 사다리꼴의 높이 $h$를 구한다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{45}$와 $\\sqrt{80}$을 간단히 한 뒤 사다리꼴 넓이 식에서 $h$를 푼다.",
    "decisiveStep": "$(3\\sqrt{5}+4\\sqrt{5})=7\\sqrt{5}$로 묶어 $42\\sqrt{10} \\div 7\\sqrt{5} = 6\\sqrt{2}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TRAPEZOID_HEIGHT",
      "templateKey": null,
      "why": "사다리꼴 넓이 역산을 통한 제곱근 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "역산형",
      "slots": {
        "given": [
          {
            "term": "사다리꼴"
          },
          {
            "term": "넓이"
          }
        ],
        "goal": [
          {
            "term": "높이"
          }
        ],
        "method": [
          {
            "term": "덧셈"
          },
          {
            "term": "나눗셈"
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
      "전개",
      "다항식"
    ],
    "content": "다음 다항식을 전개한 것으로 옳은 것은?",
    "choices": [
      "$(3x-2)(x+4) = 3x^2+10x-8$",
      "$(a+5)^2 = a^2+25$",
      "$(a-6)^2 = a^2-12a-36$",
      "$(2a+3)(2a-3) = 4a^2+9$",
      "$(x+2)(x-5) = x^2+3x-10$"
    ],
    "answer": "①",
    "solution": "① $(3x-2)(x+4) = 3x^2 + (12-2)x - 8 = 3x^2 + 10x - 8$ (참)\n② $(a+5)^2 = a^2 + 10a + 25$\n③ $(a-6)^2 = a^2 - 12a + 36$\n④ $(2a+3)(2a-3) = 4a^2 - 9$\n⑤ $(x+2)(x-5) = x^2 - 3x - 10$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개식 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본 곱셈공식 4가지를 적용해 올바르게 전개된 식을 찾는다.",
    "level": "하",
    "primaryMethod": "각 선지의 곱셈공식 전개 결과를 직접 확인한다.",
    "decisiveStep": "$(3x-2)(x+4)$의 일차항 계수 $12-2=10$을 정확히 계산하는 단계.",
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
            "term": "전개"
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
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈공식을 이용한 수의 계산",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "수의계산"
    ],
    "content": "다음 중 곱셈공식 $(a-b)^2 = a^2 - 2ab + b^2$을 이용하여 계산하면 가장 편리한 수의 계산은?",
    "choices": [
      "$103^2$",
      "$204 \\times 196$",
      "$97^2$",
      "$102 \\times 105$",
      "$(\\sqrt{5}+\\sqrt{2})(\\sqrt{5}-\\sqrt{2})$"
    ],
    "answer": "③",
    "solution": "① $103^2 = (100+3)^2$이므로 $(a+b)^2$을 이용하는 것이 편리하다.\n② $204 \\times 196 = (200+4)(200-4)$이므로 $(a+b)(a-b)$를 이용하는 것이 편리하다.\n③ $97^2 = (100-3)^2$이므로 $(a-b)^2 = a^2-2ab+b^2$을 이용하는 것이 가장 편리하다.\n④ $102 \\times 105 = (100+2)(100+5)$이므로 $(x+a)(x+b)$를 이용하는 것이 편리하다.\n⑤ $(\\sqrt{5}+\\sqrt{2})(\\sqrt{5}-\\sqrt{2})$는 $(a+b)(a-b)$를 이용하는 것이 편리하다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 선택 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수의 구조 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 수식을 $100$이나 $200$ 기준의 합·차로 변형해 알맞은 곱셈공식을 연결한다.",
    "level": "하",
    "primaryMethod": "각 보기를 기준수 $\\pm$ 작은 수의 꼴로 나타내어 $(a-b)^2$에 해당하는 식을 고른다.",
    "decisiveStep": "$97^2=(100-3)^2$을 $(a-b)^2$과 연결하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_CALC_FORMULA",
      "templateKey": null,
      "why": "곱셈공식과 수의 계산 연결"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선택형",
      "slots": {
        "given": [
          {
            "term": "곱셈공식"
          }
        ],
        "goal": [
          {
            "term": "수의계산"
          }
        ],
        "method": [
          {
            "term": "식변형"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈공식의 변형과 유리화",
    "category": "다항식의 곱셈",
    "tags": [
      "유리화",
      "곱셈공식의변형",
      "식의값"
    ],
    "content": "$x = \\frac{1}{\\sqrt{13}+2\\sqrt{3}}$, $y = \\frac{1}{\\sqrt{13}-2\\sqrt{3}}$일 때, $x^2 - xy + y^2$의 값은?",
    "choices": [
      "$41$",
      "$43$",
      "$45$",
      "$47$",
      "$49$"
    ],
    "answer": "⑤",
    "solution": "$(\\sqrt{13})^2 - (2\\sqrt{3})^2 = 13 - 12 = 1$이므로\n$x = \\frac{\\sqrt{13}-2\\sqrt{3}}{13-12} = \\sqrt{13}-2\\sqrt{3}$\n$y = \\frac{\\sqrt{13}+2\\sqrt{3}}{13-12} = \\sqrt{13}+2\\sqrt{3}$\n따라서 $x + y = 2\\sqrt{13}$, $xy = 13 - 12 = 1$이다.\n곱셈공식의 변형에 의해\n$x^2 - xy + y^2 = (x+y)^2 - 3xy = (2\\sqrt{13})^2 - 3 \\times 1 = 52 - 3 = 49$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리화와 곱셈공식 변형 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 유리화한 뒤 $x+y$와 $xy$를 이용해 $x^2-xy+y^2$을 구한다.",
    "level": "중",
    "primaryMethod": "$x, y$를 유리화하여 $x+y$와 $xy$를 구하고 $(x+y)^2-3xy$에 대입한다.",
    "decisiveStep": "$x^2-xy+y^2 = (x+y)^2 - 3xy$로 변형하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SYM_EXPR_VALUE",
      "templateKey": null,
      "why": "유리화와 곱셈공식 변형"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "식의 값",
      "slots": {
        "given": [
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
            "term": "유리화"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 무리수 점의 대응과 곱",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "피타고라스정리",
      "무리수"
    ],
    "content": "다음 그림은 한 눈금의 길이가 $1$인 모눈종이 위에 두 선분 $AB$와 $CD$를 그린 후, $\\overline{AB}=\\overline{AP}$, $\\overline{CD}=\\overline{CQ}$가 되도록 수직선 위에 두 점 $P$와 $Q$를 정한 것이다. 점 $A$가 나타내는 수는 $1$, 점 $C$가 나타내는 수는 $6$이고 선분 $AB$는 가로 $1$, 세로 $2$인 직사각형의 대각선, 선분 $CD$는 가로 $2$, 세로 $4$인 직사각형의 대각선이다. 두 점 $P$와 $Q$가 나타내는 수를 각각 $a$와 $b$라 할 때, $ab$의 값은?",
    "choices": [
      "$-6+2\\sqrt{5}$",
      "$-4+2\\sqrt{5}$",
      "$-2+2\\sqrt{5}$",
      "$-4+3\\sqrt{5}$",
      "$-4+4\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "피타고라스 정리에 의해\n$\\overline{AB} = \\sqrt{1^2+2^2} = \\sqrt{5}$, $\\overline{CD} = \\sqrt{2^2+4^2} = \\sqrt{20} = 2\\sqrt{5}$이다.\n점 $P$는 기준점 $A(1)$에서 오른쪽으로 $\\overline{AP}=\\sqrt{5}$만큼 떨어져 있으므로 $a = 1 + \\sqrt{5}$이고,\n점 $Q$는 기준점 $C(6)$에서 왼쪽으로 $\\overline{CQ}=2\\sqrt{5}$만큼 떨어져 있으므로 $b = 6 - 2\\sqrt{5}$이다.\n따라서\n$ab = (1 + \\sqrt{5})(6 - 2\\sqrt{5}) = 6 - 2\\sqrt{5} + 6\\sqrt{5} - 10 = -4 + 4\\sqrt{5}$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "모눈종이 위 두 직각삼각형 대각선 AB, CD와 수직선 위 회전 호 AP, CQ 작도",
      "spec": "한 눈금 1인 모눈종이 위 수직선에서 A(1)을 기준으로 오른쪽 위 (2, 2)에 점 B를 잡아 대각선 AB를 그리고 오른쪽으로 호를 그려 P(a) 표시. C(6)을 기준으로 왼쪽 위 (4, 4)에 점 D를 잡아 대각선 CD를 그리고 왼쪽으로 호를 그려 Q(b) 표시. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "빗변 길이 √5, 2√5 및 점 P, Q 좌표 표기",
      "spec": "모눈종이 그림에 AB=√5, CD=2√5와 P(1+√5), Q(6-2√5) 치수 표기. 면 채움 없음."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "크기가 다른 두 직각삼각형의 빗변 길이를 구하고 동류항 $\\sqrt{5}$로 통일해 곱 $ab$를 계산한다.",
    "level": "상",
    "primaryMethod": "피타고라스 정리로 $\\overline{AB}=\\sqrt{5}, \\overline{CD}=2\\sqrt{5}$를 구해 $a, b$의 좌표를 세우고 전개한다.",
    "decisiveStep": "$\\sqrt{20}=2\\sqrt{5}$를 추출해 $b=6-2\\sqrt{5}$로 표현하고 $(1+\\sqrt{5})(6-2\\sqrt{5})$를 전개하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUMBER_LINE_ARC",
      "templateKey": null,
      "why": "모눈종이 수직선 무리수 대응과 곱"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN",
      "CC_POLY_MULT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형 대응",
      "slots": {
        "given": [
          {
            "term": "수직선"
          },
          {
            "term": "피타고라스정리"
          }
        ],
        "goal": [
          {
            "term": "곱"
          }
        ],
        "method": [
          {
            "term": "좌표"
          },
          {
            "term": "전개"
          }
        ],
        "condition": []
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
    "conceptClusterKey": "적당한 항끼리 묶어 인수분해",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "합차공식",
      "완전제곱식"
    ],
    "content": "다항식 $4x^2 - 25 + 10y - y^2$을 인수분해한 것으로 옳은 것은?",
    "choices": [
      "$(2x+y+5)(2x-y-5)$",
      "$(2x+y-5)(2x-y-5)$",
      "$(2x-y+5)(2x-y-5)$",
      "$(2x+y-5)(2x-y+5)$",
      "$(4x+y-5)(x-y+5)$"
    ],
    "answer": "④",
    "solution": "뒤의 세 항을 $-1$로 묶어 완전제곱식을 만들면\n$4x^2 - 25 + 10y - y^2 = (2x)^2 - (y^2 - 10y + 25)$\n$= (2x)^2 - (y - 5)^2$\n$= \\{2x + (y - 5)\\}\\{2x - (y - 5)\\}$\n$= (2x + y - 5)(2x - y + 5)$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3개 항을 완전제곱식으로 묶은 뒤 $A^2-B^2$ 합차공식을 적용한다.",
    "level": "중",
    "primaryMethod": "$y$에 대한 세 항을 묶어 $(y-5)^2$으로 만든 뒤 합차공식으로 인수분해한다.",
    "decisiveStep": "$-(y^2-10y+25)=-(y-5)^2$으로 부호를 정확히 처리해 $(2x-y+5)$를 얻는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FAC_GROUP_3_1",
      "templateKey": null,
      "why": "3항+1항 묶기 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "인수분해형",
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
    "conceptClusterKey": "도형 넓이와 인수분해의 활용",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "직사각형",
      "둘레"
    ],
    "content": "다음 그림과 같이 넓이가 $x^2$인 정사각형 $2$개, 넓이가 $x$인 직사각형 $7$개, 넓이가 $1$인 정사각형 $6$개를 겹치지 않게 이어 붙여 하나의 큰 직사각형을 만들 때, 이 새로운 직사각형의 둘레의 길이는? (단, $x > 0$)",
    "choices": [
      "$3x+5$",
      "$4x+8$",
      "$5x+8$",
      "$6x+10$",
      "$2x^2+7x+6$"
    ],
    "answer": "④",
    "solution": "이어 붙여 만든 큰 직사각형의 넓이는\n$2x^2 + 7x + 6 = (2x + 3)(x + 2)$이다.\n따라서 새로운 직사각형의 가로와 세로의 길이는 각각 $2x+3$, $x+2$이므로 둘레의 길이는\n$2\\{(2x+3) + (x+2)\\} = 2(3x+5) = 6x + 10$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "넓이 x^2 정사각형 2개, 넓이 x 직사각형 7개, 넓이 1 정사각형 6개의 타일 도형 작도",
      "spec": "x×x 정사각형 2개, x×1 직사각형 7개, 1×1 정사각형 6개가 각각 넓이 표기와 함께 제시된 타일 묶음 그림. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "(2x+3)×(x+2) 직사각형 조립도 및 둘레 치수 표기",
      "spec": "가로 2x+3, 세로 x+2로 배열된 큰 직사각형 분할도. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타일의 총 넓이를 이차식으로 세워 인수분해하고 가로·세로 길이로 둘레를 구한다.",
    "level": "중",
    "primaryMethod": "넓이의 합 $2x^2+7x+6$을 인수분해하여 가로·세로 길이를 구한 뒤 둘레를 계산한다.",
    "decisiveStep": "$2x^2+7x+6=(2x+3)(x+2)$에서 둘레 $2(3x+5)=6x+10$을 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FAC_TILE_AREA",
      "templateKey": null,
      "why": "대수 막대 넓이 합과 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형 인수분해",
      "slots": {
        "given": [
          {
            "term": "넓이"
          }
        ],
        "goal": [
          {
            "term": "둘레"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": [
          {
            "term": "양수"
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
      "상수항",
      "전개"
    ],
    "content": "다항식 $(2x-3)(2x+5) + k$가 완전제곱식이 되도록 하는 상수 $k$의 값은?",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$64$"
    ],
    "answer": "②",
    "solution": "주어진 식을 전개하면\n$(2x-3)(2x+5) + k = 4x^2 + 4x - 15 + k$\n$= (2x)^2 + 2 \\cdot (2x) \\cdot 1 + (-15 + k)$\n이 식이 완전제곱식이 되려면 $-15 + k = 1^2 = 1$이어야 하므로\n$k = 16$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식의 완전제곱식 조건 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 $2$가 아닌 $(2x-3)(2x+5)+k$를 전개해 완전제곱식 상수항을 구한다.",
    "level": "중",
    "primaryMethod": "식을 전개해 $(2x+1)^2$과 비교하거나 판별 조건으로 $k$를 구한다.",
    "decisiveStep": "$4x^2+4x+(-15+k)=(2x+1)^2$에서 $-15+k=1$을 세우는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQUARE_COND",
      "templateKey": null,
      "why": "완전제곱식이 되는 상수 구하기"
    },
    "crossConceptKeys": [
      "CC_POLY_MULT"
    ],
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
            "term": "상수"
          }
        ],
        "method": [
          {
            "term": "전개"
          },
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "부호 조건과 제곱근의 성질",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "부호판별",
      "식의간단히"
    ],
    "content": "[서술형 1]\n$a < 0 < b$일 때, $\\sqrt{(3a)^2} - \\sqrt{(-2b)^2} + \\sqrt{(a-b)^2}$를 간단히 하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$-4a-b$",
    "solution": "$a < 0 < b$이므로\n$3a < 0$, $-2b < 0$, $a - b < 0$이다.\n따라서 제곱근의 성질 $\\sqrt{A^2} = |A|$에 의해\n$\\sqrt{(3a)^2} = -3a$\n$\\sqrt{(-2b)^2} = -(-2b) = 2b$\n$\\sqrt{(a-b)^2} = -(a-b) = -a + b$\n이므로 주어진 식은\n$(-3a) - (2b) + (-a + b) = -4a - b$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판별 식 정리 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 확인 및 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a<0<b$에서 각 식의 부호를 판정해 근호를 벗기고 동류항을 정리한다.",
    "level": "중",
    "primaryMethod": "근호 안 제곱식의 밑의 부호를 조사해 음수이면 $-$를 붙여 근호를 벗긴다.",
    "decisiveStep": "$-2b < 0$과 $a-b < 0$의 부호를 정확히 판정해 괄호를 푸는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SIGN_SIMPLIFY",
      "templateKey": null,
      "why": "부호 조건을 이용한 근호 식 간단히 하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해와 곱셈공식의 변형 결합",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "곱셈공식의변형",
      "식의값"
    ],
    "content": "[서술형 2]\n$a + b = 7$, $ab = 5$일 때, $\\frac{a^3 - a^2b + ab^2 - b^3}{a - b}$의 값을 인수분해와 곱셈공식을 이용하여 구하는 과정을 서술하시오. (단, $a \\neq b$) [7점]",
    "choices": [],
    "answer": "$39$",
    "solution": "분자를 앞의 두 항과 뒤의 두 항으로 묶어 인수분해하면\n$a^3 - a^2b + ab^2 - b^3 = a^2(a - b) + b^2(a - b) = (a - b)(a^2 + b^2)$\n$a \\neq b$이므로 $a - b \\neq 0$이고, 분모와 $(a-b)$를 약분하면\n$\\frac{a^3 - a^2b + ab^2 - b^3}{a - b} = \\frac{(a - b)(a^2 + b^2)}{a - b} = a^2 + b^2$\n곱셈공식의 변형을 이용하면\n$a^2 + b^2 = (a + b)^2 - 2ab = 7^2 - 2 \\times 5 = 49 - 10 = 39$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해와 곱셈공식 변형 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4항 분자를 $(a-b)(a^2+b^2)$로 인수분해하여 약분한 뒤 $a+b, ab$로 값을 구한다.",
    "level": "상",
    "primaryMethod": "분자를 공통인수 $(a-b)$로 묶어 약분하고 $a^2+b^2=(a+b)^2-2ab$에 대입한다.",
    "decisiveStep": "$a^3-a^2b+ab^2-b^3=(a-b)(a^2+b^2)$로 인수분해해 $(a-b)$를 소거하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FAC_FRACTION_VAL",
      "templateKey": null,
      "why": "인수분해 약분과 곱셈공식 변형"
    },
    "crossConceptKeys": [
      "CC_POLY_MULT"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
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
        "condition": [
          {
            "term": "분모영아님"
          }
        ]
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
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "list",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해와 완전제곱식을 이용한 식의 값",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "완전제곱식",
      "식의값"
    ],
    "content": "[서술형 3]\n$x = 5 - \\sqrt{7}$일 때, $x^2 - 10x + 21$의 값을 구하려고 한다. 다음 물음에 답하시오. [7점]\n(1) 인수분해를 이용하여 위의 식의 값을 구하는 과정을 서술하시오. [4점]\n(2) 완전제곱식을 이용하여 위의 식의 값을 구하는 과정을 서술하시오. [3점]",
    "choices": [],
    "answer": "(1) 3, (2) 3",
    "solution": "(1) $x^2 - 10x + 21 = (x - 3)(x - 7)$\n$x = 5 - \\sqrt{7}$을 대입하면\n$(5 - \\sqrt{7} - 3)(5 - \\sqrt{7} - 7) = (2 - \\sqrt{7})(-2 - \\sqrt{7}) = (-\\sqrt{7})^2 - 2^2 = 7 - 4 = 3$\n\n(2) $x^2 - 10x + 21 = (x^2 - 10x + 25) - 4 = (x - 5)^2 - 4$\n$x = 5 - \\sqrt{7}$에서 $x - 5 = -\\sqrt{7}$이므로\n$(-\\sqrt{7})^2 - 4 = 7 - 4 = 3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 가지 대수 풀이 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동일한 이차식의 값을 인수분해(합차공식 연결)와 완전제곱식 변형 두 가지 경로로 각각 서술한다.",
    "level": "상",
    "primaryMethod": "(1)은 $(x-3)(x-7)$로 인수분해 후 합차공식을 적용하고, (2)는 $(x-5)^2-4$로 변형해 대입한다.",
    "decisiveStep": "(1)에서 $(2-\\sqrt{7})(-2-\\sqrt{7})$을 합차공식으로, (2)에서 $x-5=-\\sqrt{7}$을 제곱으로 처리하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DUAL_METHOD_VAL",
      "templateKey": null,
      "why": "인수분해와 완전제곱식 두 가지 풀이 서술"
    },
    "crossConceptKeys": [
      "CC_RADICAL_OP"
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
            "term": "인수분해"
          },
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
