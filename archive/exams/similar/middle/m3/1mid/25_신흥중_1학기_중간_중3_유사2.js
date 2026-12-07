/* 2025학년도 신흥중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "25_신흥중_1학기_중간_중3_유사2";
window.examDisplayTitle = "25_신흥중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "25_신흥중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/25_신흥중_1학기_중간_중3_기출.js",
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
    "conceptClusterKey": "제곱근의 값 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "양의제곱근",
      "음의제곱근"
    ],
    "content": "$(-12)^2$의 양의 제곱근을 $a$, $\\sqrt{81}$의 음의 제곱근을 $b$라 할 때, $a - b$의 값은?",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$(-12)^2 = 144$이므로 $144$의 양의 제곱근은 $a = 12$이다.\n$\\sqrt{81} = 9$이므로 $9$의 음의 제곱근은 $b = -3$이다.\n따라서 $a - b = 12 - (-3) = 15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(-12)^2$과 $\\sqrt{81}$을 먼저 자연수로 바꾼 뒤 각각의 제곱근을 구해 차를 계산한다.",
    "level": "하",
    "primaryMethod": "$a=12$, $b=-3$을 구해 $a-b$를 계산한다.",
    "decisiveStep": "$\\sqrt{81}=9$의 음의 제곱근이 $-9$가 아니라 $-3$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_AB_DIFF",
      "templateKey": null,
      "why": "제곱근의 양·음의 제곱근 계산"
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
            "term": "차"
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
    "conceptClusterKey": "제곱근의 성질 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "성질",
      "부호"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$(\\sqrt{11})^2 = 11$",
      "$-\\sqrt{9^2} = -9$",
      "$\\sqrt{\\left(-\\frac{5}{4}\\right)^2} = \\frac{5}{4}$",
      "$-\\sqrt{(-14)^2} = 14$",
      "$(-\\sqrt{7})^2 = 7$"
    ],
    "answer": "④",
    "solution": "① $(\\sqrt{11})^2 = 11$ (참)\n② $-\\sqrt{9^2} = -9$ (참)\n③ $\\sqrt{\\left(-\\frac{5}{4}\\right)^2} = \\frac{5}{4}$ (참)\n④ $-\\sqrt{(-14)^2} = -14 \\neq 14$ (거짓)\n⑤ $(-\\sqrt{7})^2 = 7$ (참)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 성질 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 앞의 음수 부호와 근호 안의 제곱을 구분한다.",
    "level": "하",
    "primaryMethod": "각 식의 부호 처리를 점검해 옳지 않은 식을 찾는다.",
    "decisiveStep": "$-\\sqrt{(-14)^2} = -|-14| = -14$임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SIGN_ERR",
      "templateKey": null,
      "why": "제곱근 부호 성질 판별"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "무리수 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "무리수",
      "유리수",
      "순환소수"
    ],
    "content": "다음 <보기>의 수 중에서 무리수만을 있는 대로 고른 것은?\n\n<b><보기></b>\nㄱ. $\\sqrt{27}$   ㄴ. $0.\\dot{1}\\dot{8}$   ㄷ. $(-\\sqrt{6})^2$   ㄹ. $\\sqrt{121}$   ㅁ. $1 - \\pi$",
    "choices": [
      "ㄱ, ㅁ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㅁ",
      "ㄷ, ㄹ, ㅁ"
    ],
    "answer": "①",
    "solution": "ㄱ. $\\sqrt{27} = 3\\sqrt{3}$ (무리수)\nㄴ. $0.\\dot{1}\\dot{8} = \\frac{18}{99} = \\frac{2}{11}$ (유리수)\nㄷ. $(-\\sqrt{6})^2 = 6$ (유리수)\nㄹ. $\\sqrt{121} = 11$ (유리수)\nㅁ. $1 - \\pi$ (무리수)\n따라서 무리수는 ㄱ, ㅁ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리수 분류 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수 분류만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호를 없앨 수 있는 수와 순환소수를 제외하여 무리수를 고른다.",
    "level": "하",
    "primaryMethod": "각 수를 간단히 한 뒤 유리수와 무리수로 분류한다.",
    "decisiveStep": "$(-\\sqrt{6})^2=6$과 $\\sqrt{121}=11$이 유리수임을 구분하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_SET",
      "templateKey": null,
      "why": "무리수 골라내기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "보기 선택",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "부호 조건과 제곱근 식의 정리",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "부호판별",
      "식의간단히"
    ],
    "content": "$0$이 아닌 두 실수 $x, y$에 대하여 $\\sqrt{x^2} = -x$, $\\sqrt{(-y)^2} = y$일 때, $\\sqrt{9y^2} - \\sqrt{(y - x)^2} + \\sqrt{(-3x)^2}$을 간단히 하면?",
    "choices": [
      "$-4x + 2y$",
      "$-2x - 2y$",
      "$-2x + 2y$",
      "$2x + 2y$",
      "$4x - 2y$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{x^2} = -x$ ($x \\neq 0$)이므로 $x < 0$이고,\n$\\sqrt{(-y)^2} = y$ ($y \\neq 0$)이므로 $y > 0$이다.\n따라서 $3y > 0$, $y - x > 0$, $-3x > 0$이므로\n$\\sqrt{9y^2} = 3y$, $\\sqrt{(y - x)^2} = y - x$, $\\sqrt{(-3x)^2} = -3x$\n이다. 구하는 식은\n$3y - (y - x) + (-3x) = 3y - y + x - 3x = -2x + 2y$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판별 근호 정리 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판별만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 등식에서 $x<0, y>0$을 이끌어낸 뒤 세 제곱근을 벗겨 동류항을 정리한다.",
    "level": "중",
    "primaryMethod": "$x<0, y>0$에서 $3y, y-x, -3x$의 부호를 모두 양수로 판정한다.",
    "decisiveStep": "$-\\sqrt{(y-x)^2} = -(y-x)$에서 괄호 분배 부호를 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SIGN_EXPR",
      "templateKey": null,
      "why": "부호 조건 근호 식 간단히 하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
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
            "term": "영아님"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_신흥중_1학기_중간_중3_유사2/q04-solution.svg",
    "solutionImageCaption": "0의 반대편에 놓인 x와 y"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "부등호 방향 비교",
    "category": "제곱근과 실수",
    "tags": [
      "대소비교",
      "부등호",
      "제곱근"
    ],
    "content": "다음 $\\Box$ 안에 알맞은 부등호를 써넣을 때, 나머지 넷과 다른 하나는?",
    "choices": [
      "$\\sqrt{7} - \\sqrt{5} \\;\\Box\\; \\sqrt{7} - 3$",
      "$6 - \\sqrt{5} \\;\\Box\\; 3$",
      "$4 \\;\\Box\\; \\sqrt{15} - 1$",
      "$2 + \\sqrt{8} \\;\\Box\\; 5$",
      "$\\sqrt{6} + 2 \\;\\Box\\; 4$"
    ],
    "answer": "④",
    "solution": "① $\\sqrt{5} < 3$이므로 $-\\sqrt{5} > -3$, 즉 $\\sqrt{7} - \\sqrt{5} > \\sqrt{7} - 3$\n② $6 - 3 = 3 > \\sqrt{5}$이므로 $6 - \\sqrt{5} > 3$\n③ $\\sqrt{15} < 4$이므로 $\\sqrt{15} - 1 < 3 < 4$, 즉 $4 > \\sqrt{15} - 1$\n④ $\\sqrt{8} < 3$이므로 $2 + \\sqrt{8} < 5$\n⑤ $\\sqrt{6} > 2$이므로 $\\sqrt{6} + 2 > 4$\n따라서 부등호 방향이 나머지 넷과 다른 하나는 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부등호 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 식에서 공통 항을 정리해 부등호 방향이 다른 하나를 판별한다.",
    "level": "중",
    "primaryMethod": "양변에서 유리수를 이항한 뒤 제곱근의 정수 범위를 이용해 대소를 비교한다.",
    "decisiveStep": "④만 좌변이 작아지는 $<$ 방향임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INEQ_DIR_DIFF",
      "templateKey": null,
      "why": "부등호 방향이 다른 식 찾기"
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
          }
        ],
        "goal": [
          {
            "term": "부등호"
          }
        ],
        "method": [
          {
            "term": "대소비교"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "유리수와 무리수의 연산 판별",
    "category": "제곱근과 실수",
    "tags": [
      "유리수",
      "무리수",
      "반례"
    ],
    "content": "$a$는 유리수이고 $b$는 무리수일 때, 다음 <보기> 중 항상 무리수인 것의 개수는?\n\n<b><보기></b>\nㄱ. $2a - b$   ㄴ. $ab$   ㄷ. $a^2 + 3b$   ㄹ. $a \\div b$   ㅁ. $a - b^2$   ㅂ. $b^2 - b$",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "ㄱ. $2a$는 유리수, $b$는 무리수이므로 $2a - b$는 항상 무리수이다.\nㄴ. $a = 0$이면 $ab = 0$으로 유리수가 될 수 있다.\nㄷ. $a^2$은 유리수, $3b$는 무리수이므로 $a^2 + 3b$는 항상 무리수이다.\nㄹ. $a = 0$이면 $a \\div b = 0$으로 유리수가 될 수 있다.\nㅁ. $b = \\sqrt{2}$이면 $a - b^2 = a - 2$로 유리수가 될 수 있다.\nㅂ. $b = \\frac{1 + \\sqrt{5}}{2}$이면 $b^2 - b = \\frac{6+2\\sqrt{5}}{4} - \\frac{1+\\sqrt{5}}{2} = 1$로 유리수가 될 수 있다.\n따라서 항상 무리수인 것은 ㄱ, ㄷ의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수·무리수 연산 반례 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "반례 판별만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a=0$ 반례와 $b^2$이 유리수 또는 $b^2-b$가 유리수가 되는 무리수 반례를 구분한다.",
    "level": "상",
    "primaryMethod": "덧셈·뺄셈으로 유리수와 무리수가 결합된 식만 항상 무리수임을 판별한다.",
    "decisiveStep": "$b=\\frac{1+\\sqrt{5}}{2}$일 때 $b^2-b=1$이 되는 반례를 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_ALWAYS_IRRATIONAL",
      "templateKey": null,
      "why": "항상 무리수인 식의 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수형",
      "slots": {
        "given": [
          {
            "term": "유리수"
          },
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "개수"
          }
        ],
        "method": [
          {
            "term": "반례"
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
      "유리수",
      "무리수",
      "수직선"
    ],
    "content": "다음 중에서 옳은 것을 고르면?",
    "choices": [
      "순환소수는 무리수이다.",
      "서로 다른 두 유리수 사이에는 무수히 많은 무리수가 있다.",
      "수직선은 유리수에 대응하는 점만으로 완전히 메울 수 있다.",
      "$-9$는 $\\sqrt{81}$의 음의 제곱근이다.",
      "근호를 사용하여 나타낸 수는 모두 무리수이다."
    ],
    "answer": "②",
    "solution": "① 순환소수는 분수로 나타낼 수 있으므로 유리수이다.\n② 서로 다른 두 실수 사이에는 무수히 많은 유리수와 무리수가 존재한다. (참)\n③ 수직선은 유리수와 무리수를 합한 실수 전체의 점으로 메울 수 있다.\n④ $\\sqrt{81} = 9$이므로 $\\sqrt{81}$의 음의 제곱근은 $-3$이다.\n⑤ $\\sqrt{4} = 2$처럼 근호를 써도 유리수인 경우가 있다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 성질 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "명제 판별만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수의 조밀성과 수직선 완비성 명제를 점검한다.",
    "level": "중",
    "primaryMethod": "유리수, 무리수, 제곱근의 개념을 바탕으로 옳은 명제를 찾는다.",
    "decisiveStep": "서로 다른 두 유리수 사이에 무수히 많은 무리수가 있음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_PROP_CHECK",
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
          }
        ],
        "goal": [
          {
            "term": "참"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 안팎 변형 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "근호변형"
    ],
    "content": "$\\sqrt{147} = a\\sqrt{3}$, $5\\sqrt{2} = \\sqrt{b}$일 때, $b - a$의 값은?",
    "choices": [
      "$39$",
      "$41$",
      "$43$",
      "$45$",
      "$47$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{147} = \\sqrt{49 \\times 3} = 7\\sqrt{3}$이므로 $a = 7$이다.\n$5\\sqrt{2} = \\sqrt{25 \\times 2} = \\sqrt{50}$이므로 $b = 50$이다.\n따라서 $b - a = 50 - 7 = 43$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 변형 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$147=7^2\\times 3$과 $5^2\\times 2=50$으로 $a, b$를 구해 차를 계산한다.",
    "level": "하",
    "primaryMethod": "근호 밖으로 꺼내기와 근호 안으로 넣기를 각각 적용한다.",
    "decisiveStep": "$a=7, b=50$에서 $b-a=43$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_AB_DIFF",
      "templateKey": null,
      "why": "근호 변형 후 계수 차"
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
            "term": "차"
          }
        ],
        "method": [
          {
            "term": "근호변형"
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
    "conceptClusterKey": "근호 혼합식 정리와 계수 연산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "유리화",
      "계수"
    ],
    "content": "$\\sqrt{98} - 3\\sqrt{12} - \\sqrt{3}\\left(4 + \\frac{12}{\\sqrt{24}}\\right) = a\\sqrt{2} + b\\sqrt{3}$이 성립할 때, $2a + b$의 값은? (단, $a, b$는 유리수)",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{98} = 7\\sqrt{2}$, $3\\sqrt{12} = 6\\sqrt{3}$이고\n$\\frac{12}{\\sqrt{24}} = \\frac{12}{2\\sqrt{6}} = \\frac{6}{\\sqrt{6}} = \\sqrt{6}$이므로\n$-\\sqrt{3}\\left(4 + \\frac{12}{\\sqrt{24}}\\right) = -\\sqrt{3}(4 + \\sqrt{6}) = -4\\sqrt{3} - \\sqrt{18} = -4\\sqrt{3} - 3\\sqrt{2}$이다.\n따라서 좌변은 $(7\\sqrt{2} - 6\\sqrt{3}) + (-4\\sqrt{3} - 3\\sqrt{2}) = 4\\sqrt{2} - 10\\sqrt{3}$이므로\n$a = 4$, $b = -10$이다. 그러므로 $2a + b = 8 + (-10) = -2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 혼합식 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{12}{\\sqrt{24}}=\\sqrt{6}$으로 유리화한 뒤 분배하여 $a, b$를 구한다.",
    "level": "중",
    "primaryMethod": "유리화와 분배법칙으로 식을 $a\\sqrt{2}+b\\sqrt{3}$ 꼴로 정리한다.",
    "decisiveStep": "$a=4, b=-10$을 구해 $2a+b=-2$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_COEFF_LIN",
      "templateKey": null,
      "why": "근호 혼합식 계수 계산"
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
            "term": "유리화"
          },
          {
            "term": "분배법칙"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근의 어림한 값 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근표",
      "근사값",
      "소수점"
    ],
    "content": "$\\sqrt{5} \\approx 2.236$, $\\sqrt{50} \\approx 7.071$를 이용하여 구한 근삿값으로 옳지 않은 것은?",
    "choices": [
      "$\\sqrt{500} \\approx 22.36$",
      "$\\sqrt{0.5} \\approx 0.7071$",
      "$\\sqrt{0.05} \\approx 0.2236$",
      "$\\sqrt{2000} \\approx 4.472$",
      "$\\sqrt{45} \\approx 6.708$"
    ],
    "answer": "④",
    "solution": "① $\\sqrt{500} = 10\\sqrt{5} \\approx 22.36$ (참)\n② $\\sqrt{0.5} = \\frac{\\sqrt{50}}{10} \\approx 0.7071$ (참)\n③ $\\sqrt{0.05} = \\frac{\\sqrt{5}}{10} \\approx 0.2236$ (참)\n④ $\\sqrt{2000} = \\sqrt{400 \\times 5} = 20\\sqrt{5} \\approx 44.72 \\neq 4.472$ (거짓)\n⑤ $\\sqrt{45} = 3\\sqrt{5} \\approx 6.708$ (참)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 근사값 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소수점 자리 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$100$배·$1/100$배 이동과 $4\\times 5, 9\\times 5$ 변형을 구분해 자릿수 오류를 찾는다.",
    "level": "중",
    "primaryMethod": "각 근호 안의 수를 $5$ 또는 $50$과 $10^{2k}$의 곱으로 분해한다.",
    "decisiveStep": "$\\sqrt{2000} = 20\\sqrt{5} = 44.72$에서 소수점 자리 오류를 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_APPROX_ERR",
      "templateKey": null,
      "why": "제곱근 근사값 오류 찾기"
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "정육각형 분할 조각 재배치 도형의 둘레",
    "category": "제곱근과 실수",
    "tags": [
      "정육각형",
      "둘레",
      "피타고라스정리",
      "도형"
    ],
    "content": "한 변의 길이가 $4\\text{ cm}$인 정육각형을 꼭짓점에서 그은 세 대각선을 따라 직각삼각형 두 조각과 이등변삼각형 두 조각으로 자른 뒤, 이 네 조각을 겹치지 않게 이어 붙여 새로운 도형을 만들었다. 새 도형의 바깥 둘레는 정육각형의 한 변과 길이가 같은 변 $4$개와 정육각형의 짧은 대각선과 길이가 같은 변 $2$개로 이루어져 있다. 새 도형의 둘레의 길이는?",
    "choices": [
      "$(8 + 4\\sqrt{3})\\text{ cm}$",
      "$(12 + 4\\sqrt{3})\\text{ cm}$",
      "$(12 + 8\\sqrt{3})\\text{ cm}$",
      "$(16 + 4\\sqrt{3})\\text{ cm}$",
      "$(16 + 8\\sqrt{3})\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "한 변의 길이가 $b = 4\\text{ cm}$인 정육각형에서 두 변과 짧은 대각선으로 이루어진 이등변삼각형의 꼭지각은 $120^\\circ$이므로,\n짧은 대각선의 길이 $a$는 $a = 4\\sqrt{3}\\text{ cm}$이다.\n주어진 조건에서 새로 만든 도형의 바깥 둘레는 길이 $b$인 변 $4$개와 길이 $a$인 변 $2$개로 이루어져 있으므로\n둘레의 길이는 $4b + 2a = 4(4) + 2(4\\sqrt{3}) = (16 + 8\\sqrt{3})\\text{ cm}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "한 변 4 cm 정육각형의 4조각 분할도(변 b, 대각선 a 표기)와 재배치 후 새 도형(둘레 4b+2a) 작도",
      "spec": "왼쪽에 정육각형(한 변 b=4 cm)을 위 꼭짓점에서 대각선 3개(짧은 대각선 a 2개, 지름 1개)로 4조각 분할해 표시하고, 오른쪽 화살표 뒤에 4조각을 이어 붙여 바깥 테두리가 b 4개와 a 2개로 이루어진 새 도형을 작도. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "b=4, a=4√3 치수 및 바깥 둘레 변 강조 표기",
      "spec": "새 도형 테두리에 b=4, a=4√3 길이 표기. 면 채움 없음."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육각형의 짧은 대각선 길이가 $4\\sqrt{3}$임을 구하고 재배치된 도형의 바깥 테두리 변 개수를 센다.",
    "level": "상",
    "primaryMethod": "정육각형의 짧은 대각선 $a=4\\sqrt{3}$을 구한 뒤 새 도형 둘레의 $a, b$ 개수를 합산한다.",
    "decisiveStep": "새 도형의 바깥 둘레가 $b$ $4$개와 $a$ $2$개임을 정확히 세어 $(16+8\\sqrt{3})\\text{ cm}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_HEXAGON_REARRANGE",
      "templateKey": null,
      "why": "정육각형 분할 재배치 둘레"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형 둘레",
      "slots": {
        "given": [
          {
            "term": "정육각형"
          }
        ],
        "goal": [
          {
            "term": "둘레"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_신흥중_1학기_중간_중3_유사2/q11-solution.svg",
    "solutionImageCaption": "두 변 사이에 생기는 정육각형의 짧은 대각선"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈공식 빈칸 계수 비교",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "전개",
      "계수"
    ],
    "content": "다음 $\\Box$ 안에 알맞은 수가 가장 작은 것은?",
    "choices": [
      "$(2 + 5x)(2 - 5x) = 4 + \\Box x^2$",
      "$(x + 4)^2 = x^2 + 8x + \\Box$",
      "$(a - 3)(a - 4) = a^2 + \\Box a + 12$",
      "$(4x - 1)(x + 3) = 4x^2 + \\Box x - 3$",
      "$(x + 3y)(3x + y) = 3x^2 + 10xy + \\Box y^2$"
    ],
    "answer": "①",
    "solution": "① $(2 + 5x)(2 - 5x) = 4 - 25x^2 \\implies \\Box = -25$\n② $(x + 4)^2 = x^2 + 8x + 16 \\implies \\Box = 16$\n③ $(a - 3)(a - 4) = a^2 - 7a + 12 \\implies \\Box = -7$\n④ $(4x - 1)(x + 3) = 4x^2 + 11x - 3 \\implies \\Box = 11$\n⑤ $(x + 3y)(3x + y) = 3x^2 + 10xy + 3y^2 \\implies \\Box = 3$\n따라서 $\\Box$ 안에 알맞은 수가 가장 작은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 빈칸 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 곱셈공식을 전개해 빈칸의 부호 포함 수치를 비교한다.",
    "level": "하",
    "primaryMethod": "다섯 식의 빈칸 계수를 각각 구해 최솟값을 찾는다.",
    "decisiveStep": "합차공식 $(2+5x)(2-5x)=4-25x^2$에서 $-25$가 가장 작음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_BOX_MIN",
      "templateKey": null,
      "why": "전개 계수 빈칸 최솟값"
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
            "term": "최솟값"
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
    "conceptClusterKey": "분모의 유리화와 뺄셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리화",
      "곱셈공식",
      "뺄셈"
    ],
    "content": "$\\frac{\\sqrt{10} + \\sqrt{2}}{\\sqrt{10} - \\sqrt{2}} - \\frac{\\sqrt{10} - \\sqrt{2}}{\\sqrt{10} + \\sqrt{2}}$을 계산하면?",
    "choices": [
      "$-2\\sqrt{5}$",
      "$-\\sqrt{5}$",
      "$0$",
      "$\\frac{\\sqrt{5}}{2}$",
      "$\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "각 항의 분모를 유리화하면\n$\\frac{\\sqrt{10} + \\sqrt{2}}{\\sqrt{10} - \\sqrt{2}} = \\frac{(\\sqrt{10} + \\sqrt{2})^2}{10 - 2} = \\frac{12 + 4\\sqrt{5}}{8} = \\frac{3 + \\sqrt{5}}{2}$\n$\\frac{\\sqrt{10} - \\sqrt{2}}{\\sqrt{10} + \\sqrt{2}} = \\frac{(\\sqrt{10} - \\sqrt{2})^2}{10 - 2} = \\frac{12 - 4\\sqrt{5}}{8} = \\frac{3 - \\sqrt{5}}{2}$\n따라서 두 식의 차는 $\\frac{3 + \\sqrt{5}}{2} - \\frac{3 - \\sqrt{5}}{2} = \\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "분수 무리식 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식으로 두 분수의 분모를 유리화해 간단히 한 뒤 뺀다.",
    "level": "중",
    "primaryMethod": "각 항을 유리화하여 $\\frac{3\\pm\\sqrt{5}}{2}$로 만든 뒤 차를 구한다.",
    "decisiveStep": "$2\\sqrt{20}=4\\sqrt{5}$를 정확히 약분해 $\\sqrt{5}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CONJUGATE_DIFF",
      "templateKey": null,
      "why": "켤레 무리수 분수식 뺄셈"
    },
    "crossConceptKeys": [
      "CC_POLY_MULT"
    ],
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
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "유리화"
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
    "conceptClusterKey": "곱셈공식의 변형 식의 값",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식의변형",
      "식의값"
    ],
    "content": "$x + y = 2\\sqrt{7}$, $xy = 5$일 때, $x^2 + y^2$의 값은?",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "곱셈공식의 변형에 의해\n$x^2 + y^2 = (x + y)^2 - 2xy = (2\\sqrt{7})^2 - 2 \\times 5 = 28 - 10 = 18$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+y$와 $xy$가 주어졌을 때 $(x+y)^2-2xy$를 계산한다.",
    "level": "하",
    "primaryMethod": "$(x+y)^2-2xy$에 주어진 값을 대입한다.",
    "decisiveStep": "$(2\\sqrt{7})^2 = 28$에서 $10$을 빼어 $18$을 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SYM_SQ_SUM",
      "templateKey": null,
      "why": "곱셈공식 변형 제곱합"
    },
    "crossConceptKeys": [],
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "수의 계산과 곱셈공식 연결",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "수의계산"
    ],
    "content": "곱셈공식을 이용하여 $102 \\times 105$를 계산하는 데 이용되는 가장 편리한 곱셈공식은?",
    "choices": [
      "$(a + b)(a - b) = a^2 - b^2$",
      "$(a + b)^2 = a^2 + 2ab + b^2$",
      "$(x + a)(x + b) = x^2 + (a + b)x + ab$",
      "$(a - b)^2 = a^2 - 2ab + b^2$",
      "$(ax + b)(cx + d) = acx^2 + (ad + bc)x + bd$"
    ],
    "answer": "③",
    "solution": "$102 \\times 105 = (100 + 2)(100 + 5)$이므로\n$x = 100$, $a = 2$, $b = 5$로 두면 $(x + a)(x + b) = x^2 + (a + b)x + ab$를 이용하는 것이 가장 편리하다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 연결 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 구조 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$102\\times 105$를 $(100+2)(100+5)$로 보고 알맞은 곱셈공식을 선택한다.",
    "level": "하",
    "primaryMethod": "$100$을 공통 수 $x$로 두는 곱셈공식을 찾는다.",
    "decisiveStep": "$(100+2)(100+5)$가 $(x+a)(x+b)$ 꼴임을 연결하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_FORMULA_SELECT",
      "templateKey": null,
      "why": "수 계산에 적합한 곱셈공식 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선택형",
      "slots": {
        "given": [
          {
            "term": "수의계산"
          }
        ],
        "goal": [
          {
            "term": "곱셈공식"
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
    "conceptClusterKey": "잘못 곱한 식과 바른 전개식",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식",
      "전개",
      "계수"
    ],
    "content": "$3x + a$에 $2x - 5$를 곱해야 할 것을 잘못하여 $5x - 2$를 곱했더니 $15x^2 + 14x - 8$이 되었다. 이때 바르게 계산한 식에서 $x$의 계수와 상수항의 합은?",
    "choices": [
      "$-33$",
      "$-31$",
      "$-29$",
      "$-27$",
      "$-25$"
    ],
    "answer": "④",
    "solution": "$(3x + a)(5x - 2) = 15x^2 + (5a - 6)x - 2a = 15x^2 + 14x - 8$이므로\n$-2a = -8 \\implies a = 4$이다.\n따라서 바르게 계산한 식은\n$(3x + 4)(2x - 5) = 6x^2 + (8 - 15)x - 20 = 6x^2 - 7x - 20$\n이므로 $x$의 계수 $-7$과 상수항 $-20$의 합은 $-7 + (-20) = -27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 곱셈 역추적 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "잘못 곱한 결과에서 $a=4$를 구한 뒤 원래의 곱셈을 바르게 전개해 계수 합을 구한다.",
    "level": "중",
    "primaryMethod": "$(3x+a)(5x-2)=15x^2+14x-8$에서 $a=4$를 구하고 $(3x+4)(2x-5)$를 전개한다.",
    "decisiveStep": "바르게 계산한 식 $6x^2-7x-20$에서 $-7+(-20)=-27$을 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_WRONG_MULT_FIX",
      "templateKey": null,
      "why": "잘못 곱한 다항식 바로잡기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "역추적",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "합"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "공통인수로 묶기와 인수 판별",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "인수"
    ],
    "content": "다음 중 $x^3 - 9x^2$을 정수 계수인 두 다항식의 곱으로 나타낼 때, 인수가 될 수 없는 것은?",
    "choices": [
      "$1$",
      "$9x$",
      "$x$",
      "$x - 9$",
      "$x^2 - 9x$"
    ],
    "answer": "②",
    "solution": "$x^3 - 9x^2 = x^2(x - 9)$이다.\n① $1$은 모든 다항식의 인수이다.\n② $9x$는 계수 $9$가 $x^3-9x^2$의 공통인수가 아니므로 인수가 될 수 없다.\n③ $x$, ④ $x - 9$, ⑤ $x^2 - 9x = x(x - 9)$는 모두 인수이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2(x-9)$의 인수가 될 수 없는 식을 찾는다.",
    "level": "하",
    "primaryMethod": "$x^3-9x^2=x^2(x-9)$로 인수분해해 각 선지가 약수인지 확인한다.",
    "decisiveStep": "상수배 $9$가 전체 식의 인수가 아니므로 $9x$가 인수가 아님을 판별하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CUBIC_FACTOR_CHECK",
      "templateKey": null,
      "why": "삼차식 인수 판별"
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
            "term": "인수"
          }
        ],
        "method": [
          {
            "term": "공통인수"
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
    "conceptClusterKey": "다항식의 합과 완전제곱식 자연수 순서쌍",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "자연수",
      "최댓값"
    ],
    "content": "다항식 $x^2 + 4ax + 7b$에 다항식 $2ax + 2b$를 더한 후 인수분해하면 완전제곱식이 될 때, 이를 만족시키는 순서쌍 $(a, b)$에 대하여 $a + b$의 최댓값은? (단, $a, b$는 $100$ 이하의 자연수)",
    "choices": [
      "$72$",
      "$90$",
      "$110$",
      "$120$",
      "$132$"
    ],
    "answer": "③",
    "solution": "두 다항식을 더하면 $(x^2 + 4ax + 7b) + (2ax + 2b) = x^2 + 6ax + 9b$이다.\n이 식이 완전제곱식이 되려면 $\\left(\\frac{6a}{2}\\right)^2 = 9b$, 즉 $9a^2 = 9b$이므로 $b = a^2$이어야 한다.\n$a, b$가 $100$ 이하의 자연수이므로 $b = a^2 \\le 100 \\implies a \\le 10$이다.\n$a + b = a + a^2$은 $a$가 최대일 때 최대이므로 $a = 10$, $b = 100$일 때 최댓값은 $10 + 100 = 110$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 자연수 최댓값 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "관계식 유도만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 식의 합 $x^2+6ax+9b$가 완전제곱식일 조건 $b=a^2$을 구해 $100$ 이하 범위에서 $a+b$의 최댓값을 찾는다.",
    "level": "상",
    "primaryMethod": "완전제곱식 조건에서 $b=a^2$을 도출하고 $a^2\\le 100$의 최대 $a=10$을 대입한다.",
    "decisiveStep": "$9a^2=9b$에서 $b=a^2$이 됨을 확인하고 $a=10, b=100$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_MAX",
      "templateKey": null,
      "why": "완전제곱식 자연수 순서쌍 최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "최대최소",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "최댓값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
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
    "hold": "",
    "solutionImage": "assets/images/25_신흥중_1학기_중간_중3_유사2/q18-solution.svg",
    "solutionImageCaption": "제곱이 100 이하가 되는 자연수"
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
    "conceptClusterKey": "두 다항식의 공통인수",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "합차공식",
      "공통인수"
    ],
    "content": "두 다항식 $x^2 + 3xy - 4y^2$, $(x + 2)^2 - (y + 2)^2$을 각각 정수 계수인 다항식의 곱으로 인수분해할 때, 공통으로 들어 있는 인수는?",
    "choices": [
      "$x - y$",
      "$x + y$",
      "$x + 4y$",
      "$x + y + 4$",
      "$2x - 2y$"
    ],
    "answer": "①",
    "solution": "$x^2 + 3xy - 4y^2 = (x + 4y)(x - y)$\n$(x + 2)^2 - (y + 2)^2 = \\{(x + 2) + (y + 2)\\}\\{(x + 2) - (y + 2)\\} = (x + y + 4)(x - y)$\n따라서 두 다항식의 공통인수는 $x - y$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 공통인수 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식과 합차공식 꼴을 각각 인수분해하여 공통인수를 찾는다.",
    "level": "중",
    "primaryMethod": "두 식을 모두 인수분해한 뒤 겹치는 인수를 고른다.",
    "decisiveStep": "$(x+2)^2-(y+2)^2$에 합차공식을 적용해 $(x-y)$를 도출하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR_ADV",
      "templateKey": null,
      "why": "두 다항식의 공통인수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "공통인수",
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
            "term": "인수분해"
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
    "conceptClusterKey": "이차식의 다른 한 인수 구하기",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "인수"
    ],
    "content": "$4x - 3$이 다항식 $8x^2 + 14x - 15$의 인수일 때, 이 다항식의 다른 한 인수는?",
    "choices": [
      "$2x - 5$",
      "$2x + 5$",
      "$x + 5$",
      "$2x + 3$",
      "$4x + 5$"
    ],
    "answer": "②",
    "solution": "$8x^2 + 2x - 15 = (4x - 3)(2x + 5)$이므로 다른 한 인수는 $2x + 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 인수분해 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항과 상수항을 맞추어 $8x^2+14x-15$를 인수분해한다.",
    "level": "하",
    "primaryMethod": "주어진 인수 $4x-3$을 바탕으로 나머지 일차인수를 구한다.",
    "decisiveStep": "$(4x-3)(2x+5)=8x^2+(20-6)x-15=8x^2+14x-15$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_OTHER_FACTOR",
      "templateKey": null,
      "why": "이차식의 다른 인수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "인수 찾기",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "인수"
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
    "conceptClusterKey": "분수 제곱근이 자연수가 될 조건",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "소인수분해",
      "약수"
    ],
    "content": "[서술형 1]\n$\\sqrt{\\frac{180}{x}}$가 자연수가 되도록 하는 자연수 $x$의 값을 모두 구하는 과정과 답을 쓰시오. [6점]",
    "choices": [],
    "answer": "$5, 20, 45, 180$",
    "solution": "$180 = 2^2 \\times 3^2 \\times 5 = 6^2 \\times 5$이다.\n$\\sqrt{\\frac{180}{x}}$가 자연수가 되려면 $\\frac{180}{x}$은 $180$의 약수인 제곱수 $k^2$이어야 한다.\n따라서 $x$는 $5$를 인수로 가지며 $180$의 약수인 형태이므로 $\\frac{180}{x} \\in \\{1, 4, 9, 36\\}$이다.\n① $\\frac{180}{x} = 36 \\implies x = 5$\n② $\\frac{180}{x} = 9 \\implies x = 20$\n③ $\\frac{180}{x} = 4 \\implies x = 45$\n④ $\\frac{180}{x} = 1 \\implies x = 180$\n따라서 구하는 자연수 $x$의 값은 $5, 20, 45, 180$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "분수 제곱근 자연수 조건 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 나열만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$180$을 소인수분해해 $\\frac{180}{x}$가 제곱수가 되도록 하는 모든 $x$를 구한다.",
    "level": "중",
    "primaryMethod": "$180=2^2\\times 3^2\\times 5$에서 $x=5m^2$이 $180$의 약수가 되는 경우를 모두 나열한다.",
    "decisiveStep": "$\frac{180}{x}$가 $1, 4, 9, 36$인 $4$가지 경우를 빠짐없이 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DIV_NATURAL",
      "templateKey": null,
      "why": "나눗셈 제곱근이 자연수가 되는 모든 자연수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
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
            "term": "자연수"
          }
        ],
        "method": [
          {
            "term": "소인수분해"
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
    "hold": "",
    "solutionImage": "assets/images/25_신흥중_1학기_중간_중3_유사2/q21-solution.svg",
    "solutionImageCaption": "180을 나눌 정사각수와 x의 대응"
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
      "무리수",
      "유리화"
    ],
    "content": "[서술형 2]\n$a(5 - \\sqrt{2}) + \\frac{12 - \\sqrt{72}}{\\sqrt{2}}$가 유리수일 때, 유리수 $a$의 값을 구하는 과정과 답을 쓰시오. [4점]",
    "choices": [],
    "answer": "$6$",
    "solution": "$\\frac{12 - \\sqrt{72}}{\\sqrt{2}} = \\frac{12 - 6\\sqrt{2}}{\\sqrt{2}} = \\frac{(12 - 6\\sqrt{2})\\sqrt{2}}{2} = 6\\sqrt{2} - 6$\n이므로 주어진 식을 유리수 부분과 무리수 부분으로 정리하면\n$a(5 - \\sqrt{2}) + 6\\sqrt{2} - 6 = (5a - 6) + (6 - a)\\sqrt{2}$\n이 식이 유리수가 되려면 $a$가 유리수이므로 $\\sqrt{2}$의 계수가 $0$이어야 한다.\n따라서 $6 - a = 0$이므로 $a = 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 조건 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 유리화한 뒤 무리수 계수가 $0$이 되는 조건으로 $a$를 구한다.",
    "level": "중",
    "primaryMethod": "식을 $(5a-6)+(6-a)\\sqrt{2}$로 정리해 $6-a=0$을 푼다.",
    "decisiveStep": "$\\sqrt{72}=6\\sqrt{2}$와 유리화를 통해 $\\sqrt{2}$의 계수 $6-a$를 도출하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_COND_VAR",
      "templateKey": null,
      "why": "무리식이 유리수가 될 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "유리수"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "전개와 인수분해 계수로 비밀번호 구하기",
    "category": "인수분해",
    "tags": [
      "전개",
      "인수분해",
      "계수"
    ],
    "content": "[서술형 3]\n다음 두 힌트를 이용하여 네 자리 비밀번호 $ABCD$를 구하는 과정과 답을 쓰시오. (단, $A, B, C, D$는 한 자리 자연수이다.) [4점]\n\n- 힌트 1: $(x + A)(x - 3)$을 전개하면 $x^2 + Bx - 27$이다.\n- 힌트 2: $2x^2 + 3x - 20$을 인수분해하면 $(2x - C)(x + D)$이다.",
    "choices": [],
    "answer": "$9654$",
    "solution": "힌트 1에서 $(x + A)(x - 3) = x^2 + (A - 3)x - 3A = x^2 + Bx - 27$이므로\n$-3A = -27 \\implies A = 9$, $B = A - 3 = 9 - 3 = 6$이다.\n힌트 2에서 $2x^2 + 3x - 20 = (2x - 5)(x + 4)$이므로\n$C = 5$, $D = 4$이다.\n따라서 구하는 네 자리 비밀번호 $ABCD$는 $9654$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "전개·인수분해 계수 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개식 계수 비교와 이차식 인수분해를 차례로 수행해 $A, B, C, D$를 구한다.",
    "level": "중",
    "primaryMethod": "$(x+A)(x-3)$에서 $A, B$를, $2x^2+3x-20$ 인수분해에서 $C, D$를 구한다.",
    "decisiveStep": "$2x^2+3x-20=(2x-5)(x+4)$로 부호를 정확히 맞추어 $C=5, D=4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PASSWORD_FACTOR",
      "templateKey": null,
      "why": "전개와 인수분해를 이용한 비밀번호 구하기"
    },
    "crossConceptKeys": [
      "CC_POLY_MULT"
    ],
    "conditionKeys": [
      "COND_NATURAL"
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
            "term": "비밀번호"
          }
        ],
        "method": [
          {
            "term": "전개"
          },
          {
            "term": "인수분해"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "자연수 계수 전개식 일차항 계수 경우의 수",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "자연수",
      "인수분해",
      "경우의수"
    ],
    "content": "[서술형 4]\n네 자연수 $a, b, c, d$에 대하여 $(ax + b)(cx + d) = 6x^2 + Ax + 5$일 때, $A$의 값이 될 수 있는 수를 모두 구하는 과정과 답을 쓰시오. [6점]",
    "choices": [],
    "answer": "$11, 13, 17, 31$",
    "solution": "$(ax + b)(cx + d) = acx^2 + (ad + bc)x + bd = 6x^2 + Ax + 5$이므로\n$ac = 6$, $bd = 5$, $A = ad + bc$이다.\n$a, b, c, d$가 자연수이므로\n$(a, c)$는 $(1, 6), (2, 3), (3, 2), (6, 1)$ 중 하나이고, $(b, d)$는 $(1, 5), (5, 1)$ 중 하나이다.\n두 식의 순서를 바꾸어도 $ad + bc$의 집합은 같으므로 $(a, c) = (1, 6)$ 또는 $(2, 3)$인 경우를 조사하면\n① $(a, c) = (1, 6)$, $(b, d) = (1, 5)$일 때: $A = 1 \\times 5 + 1 \\times 6 = 11$\n② $(a, c) = (1, 6)$, $(b, d) = (5, 1)$일 때: $A = 1 \\times 1 + 5 \\times 6 = 31$\n③ $(a, c) = (2, 3)$, $(b, d) = (1, 5)$일 때: $A = 2 \\times 5 + 1 \\times 3 = 13$\n④ $(a, c) = (2, 3)$, $(b, d) = (5, 1)$일 때: $A = 2 \\times 1 + 5 \\times 3 = 17$\n따라서 $A$의 값이 될 수 있는 수는 $11, 13, 17, 31$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 계수 경우의 수 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 대입과 경우 분류만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$ac=6, bd=5$를 만족하는 자연수 순서쌍을 빠짐없이 조합해 가능한 모든 $A=ad+bc$를 구한다.",
    "level": "상",
    "primaryMethod": "$ac=6, bd=5$의 자연수 약수 쌍을 나누어 $A=ad+bc$를 모두 계산한다.",
    "decisiveStep": "$(1,6)$과 $(2,3)$ 두 분해에 $(1,5),(5,1)$을 각각 짝지어 $4$가지 값 $11,13,17,31$을 모두 찾는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NAT_COEFF_ALL_A",
      "templateKey": null,
      "why": "자연수 계수 전개 일차항 계수 경우의 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식"
          },
          {
            "term": "자연수"
          }
        ],
        "goal": [
          {
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "전개"
          },
          {
            "term": "경우의수"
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
    "hold": "",
    "solutionImage": "assets/images/25_신흥중_1학기_중간_중3_유사2/q24-solution.svg",
    "solutionImageCaption": "두 인수의 계수를 정한 뒤 두 상수 배치 비교"
  }
];
