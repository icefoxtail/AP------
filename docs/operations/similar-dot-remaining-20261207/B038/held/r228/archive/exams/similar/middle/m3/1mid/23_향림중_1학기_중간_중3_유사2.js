/* 2023학년도 향림중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "23_향림중_1학기_중간_중3_유사2";
window.examDisplayTitle = "23_향림중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "23_향림중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/23_향림중_1학기_중간_중3_기출.js",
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
    "conceptClusterKey": "제곱근의 뜻과 근호 기호 구분",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "기호"
    ],
    "content": "다음 중 옳지 않은 것은? [3점]",
    "choices": [
      "$64$의 제곱근은 $\\pm 8$이다.",
      "$\\sqrt{100}$은 $10$이다.",
      "$0$의 제곱근은 $0$ 하나뿐이다.",
      "$\\sqrt{81}$의 제곱근은 $\\pm 9$이다.",
      "음수의 제곱근은 실수 범위에서 없다."
    ],
    "answer": "④",
    "solution": "① $64$의 제곱근은 $\\pm 8$로 옳다.\n② $\\sqrt{100} = 10$으로 옳다.\n③ $0$의 제곱근은 $0$ 하나뿐이다.\n④ $\\sqrt{81} = 9$이므로 $\\sqrt{81}$의 제곱근은 $9$의 제곱근인 $\\pm 3$이다. 따라서 $\\pm 9$는 옳지 않다.\n⑤ 음수의 제곱근은 실수 범위에서 존재하지 않는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 개념 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{81}=9$의 제곱근과 $81$의 제곱근을 구분한다.",
    "level": "하",
    "primaryMethod": "근호가 포함된 수를 먼저 유리수로 고친 뒤 제곱근을 구한다.",
    "decisiveStep": "④에서 $\\sqrt{81}=9$의 제곱근이 $\\pm 3$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_WORDING",
      "templateKey": null,
      "why": "제곱근 오답 판별"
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
            "term": "옳지 않은 것"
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
    "conceptClusterKey": "무리수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "무리수",
      "유리수"
    ],
    "content": "다음 중 무리수인 것은? [3점]",
    "choices": [
      "$\\sqrt{0.009}$",
      "$\\sqrt{0.25}$",
      "$\\sqrt{\\frac{49}{64}}$",
      "$0.\\dot{7}$",
      "$\\sqrt{1.\\dot{7}}$"
    ],
    "answer": "①",
    "solution": "① $\\sqrt{0.009} = \\sqrt{\\frac{9}{1000}} = \\frac{3}{10\\sqrt{10}}$이므로 무리수이다.\n② $\\sqrt{0.25}=\\sqrt{\\frac{1}{4}}=\\frac{1}{2}$은 유리수이다.\n③ $\\sqrt{\\frac{49}{64}} = \\frac{7}{8}$은 유리수이다.\n④ $0.\\dot{7} = \\frac{7}{9}$은 유리수이다.\n⑤ $\\sqrt{1.\\dot{7}} = \\sqrt{\\frac{16}{9}} = \\frac{4}{3}$은 유리수이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리수 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분수 변환과 제곱수 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수 제곱근 $\\sqrt{0.009}$와 순환소수 제곱근 $\\sqrt{1.\\dot{7}}$을 구분한다.",
    "level": "하",
    "primaryMethod": "소수와 순환소수를 분수로 고쳐 제곱근이 유리수인지 확인한다.",
    "decisiveStep": "①에서 분모 $1000$이 제곱수가 아니므로 무리수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_SELECT",
      "templateKey": null,
      "why": "무리수 1개 고르기"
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
            "term": "무리수"
          }
        ],
        "method": [
          {
            "term": "분수변환"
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
    "conceptClusterKey": "제곱근의 성질과 사칙계산 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "사칙연산"
    ],
    "content": "다음 중 계산이 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{25} - \\sqrt{(-4)^2} = 9$",
      "$\\sqrt{\\left(-\\frac{5}{2}\\right)^2} \\times \\sqrt{4^2} = 10$",
      "$\\sqrt{100} \\div \\left(-\\sqrt{\\left(\\frac{5}{2}\\right)^2}\\right) = 4$",
      "$(-\\sqrt{3})^2 + \\sqrt{(-2)^2} = 1$",
      "$-(\\sqrt{8})^2 \\div \\sqrt{16} = 2$"
    ],
    "answer": "②",
    "solution": "① $\\sqrt{25} - \\sqrt{(-4)^2} = 5 - 4 = 1$이다.\n② $\\sqrt{\\left(-\\frac{5}{2}\\right)^2} \\times \\sqrt{4^2} = \\frac{5}{2} \\times 4 = 10$으로 옳다.\n③ $\\sqrt{100} \\div \\left(-\\sqrt{\\left(\\frac{5}{2}\\right)^2}\\right)=10\\div\\left(-\\frac{5}{2}\\right)=-4$이다.\n④ $(-\\sqrt{3})^2 + \\sqrt{(-2)^2} = 3 + 2 = 5$이다.\n⑤ $-(\\sqrt{8})^2 \\div \\sqrt{16} = -8 \\div 4 = -2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 계산 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 규칙 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{a^2}=|a|$를 적용해 옳은 등식을 찾는다.",
    "level": "중",
    "primaryMethod": "각 선지의 근호를 양수로 고친 뒤 사칙연산을 수행한다.",
    "decisiveStep": "②에서 $\\frac{5}{2}\\times 4 = 10$이 옳음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_ARITH",
      "templateKey": null,
      "why": "제곱근 사칙계산 옳은 것 판별"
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
            "term": "옳은 계산"
          }
        ],
        "method": [
          {
            "term": "제곱근성질"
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
    "conceptClusterKey": "근호 수의 제곱근과 제곱의 차",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "계산"
    ],
    "content": "$\\sqrt{81}$의 양의 제곱근을 $a$, $\\sqrt{(-7)^2}$의 음의 제곱근을 $b$라 할 때, $a^2 - b^2$의 값은? [4점]",
    "choices": [
      "$2$",
      "$4$",
      "$9$",
      "$16$",
      "$74$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{81} = 9$이고 $9$의 양의 제곱근은 $a = 3$이다.\n$\\sqrt{(-7)^2} = 7$이고 $7$의 음의 제곱근은 $b = -\\sqrt{7}$이다.\n따라서 $a^2 - b^2 = 3^2 - (-\\sqrt{7})^2 = 9 - 7 = 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 구하기와 제곱 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{81}=9$, $\\sqrt{(-7)^2}=7$의 제곱근을 구해 제곱의 차를 계산한다.",
    "level": "중",
    "primaryMethod": "$a=3, b=-\\sqrt{7}$을 각각 구한 뒤 $a^2-b^2$에 대입한다.",
    "decisiveStep": "$b^2=(-\\sqrt{7})^2=7$을 계산해 $9-7=2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_AB_EXPR",
      "templateKey": null,
      "why": "제곱근 두 값 제곱 차"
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
            "term": "제곱의차"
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
    "conceptClusterKey": "분수 제곱근 자연수 조건 최댓값·최솟값",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "자연수조건",
      "소인수분해"
    ],
    "content": "$\\sqrt{\\frac{147}{x}}$이 자연수가 되도록 하는 가장 큰 자연수 $x$와 가장 작은 자연수 $x$의 차는? [4점]",
    "choices": [
      "$120$",
      "$138$",
      "$140$",
      "$144$",
      "$147$"
    ],
    "answer": "④",
    "solution": "$147 = 3 \\times 7^2$이므로 $\\sqrt{\\frac{147}{x}}$이 자연수가 되려면 $x$는 $3 \\times k^2$ ($k$는 $7$의 약수) 꼴이어야 한다.\n$k = 1$일 때 가장 작은 자연수 $x = 3$이고, $k = 7$일 때 가장 큰 자연수 $x = 147$이다.\n따라서 두 수의 차는 $147 - 3 = 144$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 자연수 조건 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$147=3\\times 7^2$에서 가능한 $x$의 최댓값과 최솟값의 차를 구한다.",
    "level": "중",
    "primaryMethod": "$147$을 소인수분해해 $\\frac{147}{x}$이 제곱수가 되는 가장 큰 $x$와 가장 작은 $x$를 구한다.",
    "decisiveStep": "$x_{\\max}=147, x_{\\min}=3$을 구해 $147-3=144$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_NAT_DIV_DIFF",
      "templateKey": null,
      "why": "분수 제곱근 자연수 최댓값 최솟값 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "조건형",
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
            "term": "차"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 부등식과 자연수 해의 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근부등식",
      "자연수"
    ],
    "content": "부등식 $2 < \\sqrt{3x - 2} \\le 4$를 만족시키는 모든 자연수 $x$의 값의 합은? [4점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$20$",
      "$21$"
    ],
    "answer": "③",
    "solution": "각 변이 양수이므로 제곱하면 $4 < 3x - 2 \\le 16$이다.\n각 변에 $2$를 더하면 $6 < 3x \\le 18$, $3$으로 나누면 $2 < x \\le 6$이다.\n만족하는 자연수 $x$는 $3, 4, 5, 6$이므로 합은 $3 + 4 + 5 + 6 = 18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 부등식 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등호 포함 여부를 구분해 $2 < x \\le 6$의 자연수를 모두 더한다.",
    "level": "중",
    "primaryMethod": "양변을 제곱해 $x$의 범위를 구한다.",
    "decisiveStep": "$x=3,4,5,6$의 합 $18$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_INEQ_SUM",
      "templateKey": null,
      "why": "제곱근 부등식 자연수 해 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "부등식",
      "slots": {
        "given": [
          {
            "term": "부등식"
          }
        ],
        "goal": [
          {
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "제곱비교"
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
    "conceptClusterKey": "제곱근표 어림값 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근어림값",
      "소수점이동"
    ],
    "content": "제곱근표에서 $\\sqrt{7}$의 값이 $2.646$, $\\sqrt{70}$의 값이 $8.367$일 때, 다음 중 어림한 값이 옳지 않은 것은? [4점]",
    "choices": [
      "$\\sqrt{0.7} = 0.2646$",
      "$\\sqrt{0.07} = 0.2646$",
      "$\\sqrt{0.007} = 0.08367$",
      "$\\sqrt{700} = 26.46$",
      "$\\sqrt{7000} = 83.67$"
    ],
    "answer": "①",
    "solution": "① $\\sqrt{0.7} = \\sqrt{\\frac{70}{100}} = \\frac{\\sqrt{70}}{10} = 0.8367$이므로 $0.2646$은 옳지 않다.\n② $\\sqrt{0.07} = \\frac{\\sqrt{7}}{10} = 0.2646$으로 옳다.\n③ $\\sqrt{0.007} = \\frac{\\sqrt{70}}{100} = 0.08367$로 옳다.\n④ $\\sqrt{700} = 10\\sqrt{7} = 26.46$으로 옳다.\n⑤ $\\sqrt{7000} = 10\\sqrt{70} = 83.67$로 옳다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 어림값 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$10^2$ 배수 이동 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{0.7}$이 $\\frac{\\sqrt{70}}{10}$임을 확인한다.",
    "level": "중",
    "primaryMethod": "근호 안을 $7$ 또는 $70$과 $10^{2k}$의 곱·나눗셈으로 나타낸다.",
    "decisiveStep": "①에서 $\\sqrt{0.7}=0.8367\\ne 0.2646$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_APPROX_CHECK",
      "templateKey": null,
      "why": "제곱근 어림값 오답 판별"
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
            "term": "옳지 않은 값"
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
    "conceptClusterKey": "근호 변형과 나눗셈 계수 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "근호변형",
      "나눗셈"
    ],
    "content": "$\\frac{\\sqrt{108}}{3\\sqrt{2}} = \\frac{a\\sqrt{3}}{3\\sqrt{2}} = \\sqrt{b}$일 때, 두 유리수 $a$, $b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$18$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{108} = \\sqrt{36 \\times 3} = 6\\sqrt{3}$이므로 $a = 6$이다.\n또 $\\frac{6\\sqrt{3}}{3\\sqrt{2}} = \\frac{2\\sqrt{3}}{\\sqrt{2}} = \\sqrt{\\frac{12}{2}} = \\sqrt{6}$이므로 $b = 6$이다.\n따라서 $a + b = 6 + 6 = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 변형과 나눗셈 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "약분과 제곱수 변환만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{108}=6\\sqrt{3}$으로 $a$를 구한 뒤 약분해 $b$를 구한다.",
    "level": "중",
    "primaryMethod": "$a=6$을 구하고 $\\frac{2\\sqrt{3}}{\\sqrt{2}}$를 하나의 근호로 합친다.",
    "decisiveStep": "$a=6, b=6$을 구해 $a+b=12$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_COEFF_AB",
      "templateKey": null,
      "why": "근호 분수 변형 계수 합"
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
            "term": "합"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 등식에서 미지수 크기 비교",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "근호변형",
      "유리화"
    ],
    "content": "다음 중 $a$의 값이 가장 큰 것은? [4점]",
    "choices": [
      "$\\frac{\\sqrt{5}}{\\sqrt{3}} = \\frac{\\sqrt{a}}{3}$",
      "$\\sqrt{72} = a\\sqrt{2}$",
      "$\\frac{15}{\\sqrt{5}} = a\\sqrt{5}$",
      "$\\sqrt{18} \\times \\sqrt{2} = a$",
      "$3\\sqrt{14} \\div (-\\sqrt{2}) = -3\\sqrt{a}$"
    ],
    "answer": "①",
    "solution": "① $\\frac{\\sqrt{5}}{\\sqrt{3}} = \\frac{\\sqrt{15}}{3}$이므로 $a = 15$이다.\n② $\\sqrt{72} = 6\\sqrt{2}$이므로 $a = 6$이다.\n③ $\\frac{15}{\\sqrt{5}} = 3\\sqrt{5}$이므로 $a = 3$이다.\n④ $\\sqrt{18} \\times \\sqrt{2} = \\sqrt{36} = 6$이므로 $a = 6$이다.\n⑤ $3\\sqrt{14} \\div (-\\sqrt{2}) = -3\\sqrt{7}$이므로 $a = 7$이다.\n따라서 $a$의 값이 가장 큰 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 등식 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화와 곱셈·나눗셈 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 등식에서 각각 $a$의 값을 구해 최댓값을 고른다.",
    "level": "중",
    "primaryMethod": "유리화와 근호 연산으로 각 선지의 $a$를 구한다.",
    "decisiveStep": "①에서 $a=15$가 가장 큼을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MAX_A",
      "templateKey": null,
      "why": "근호 등식 미지수 최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "비교형",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "최댓값"
          }
        ],
        "method": [
          {
            "term": "유리화"
          },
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "두 실수의 대소 관계 판별",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "실수"
    ],
    "content": "다음 중 두 수의 대소 관계가 옳지 않은 것은? [4점]",
    "choices": [
      "$-2 > -\\sqrt{5}$",
      "$0.4 < \\sqrt{0.4}$",
      "$\\sqrt{6} + 3 < \\sqrt{6} + \\sqrt{10}$",
      "$6 - \\sqrt{5} < 6 - \\sqrt{7}$",
      "$3 + \\sqrt{2} > \\sqrt{2} + \\sqrt{8}$"
    ],
    "answer": "④",
    "solution": "① $4 < 5$에서 $2 < \\sqrt{5}$이므로 $-2 > -\\sqrt{5}$는 옳다.\n② $0.16 < 0.4$이므로 $0.4 < \\sqrt{0.4}$는 옳다.\n③ $3 = \\sqrt{9} < \\sqrt{10}$이므로 $\\sqrt{6} + 3 < \\sqrt{6} + \\sqrt{10}$은 옳다.\n④ $\\sqrt{5} < \\sqrt{7}$에서 $-\\sqrt{5} > -\\sqrt{7}$이므로 $6 - \\sqrt{5} > 6 - \\sqrt{7}$이다. 따라서 ④는 옳지 않다.\n⑤ $3 = \\sqrt{9} > \\sqrt{8}$이므로 $3 + \\sqrt{2} > \\sqrt{2} + \\sqrt{8}$은 옳다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 대소 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 성질 판별만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 부호가 붙은 무리수의 대소 관계에서 부등호 방향을 확인한다.",
    "level": "중",
    "primaryMethod": "공통항을 소거하거나 제곱 비교로 각 부등식의 참·거짓을 판별한다.",
    "decisiveStep": "④에서 $-\\sqrt{5} > -\\sqrt{7}$이므로 부등호 방향이 반대임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_INEQ_ERROR",
      "templateKey": null,
      "why": "실수 대소 관계 오답 판별"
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
            "term": "옳지 않은 부등식"
          }
        ],
        "method": [
          {
            "term": "대소관계"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "유리화·나눗셈·덧셈 혼합 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리화",
      "나눗셈",
      "제곱근덧셈뺄셈"
    ],
    "content": "$\\frac{5}{2\\sqrt{5}} + \\sqrt{10} \\div \\frac{2\\sqrt{2}}{3} - \\frac{\\sqrt{20}}{2}$을 간단히 하면? [4점]",
    "choices": [
      "$\\frac{\\sqrt{5}}{2}$",
      "$\\sqrt{5}$",
      "$\\frac{3\\sqrt{5}}{2}$",
      "$2\\sqrt{5}$",
      "$3\\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "$\\frac{5}{2\\sqrt{5}} = \\frac{5\\sqrt{5}}{10} = \\frac{\\sqrt{5}}{2}$,\n$\\sqrt{10} \\div \\frac{2\\sqrt{2}}{3} = \\sqrt{10} \\times \\frac{3}{2\\sqrt{2}} = \\frac{3\\sqrt{5}}{2}$,\n$\\frac{\\sqrt{20}}{2} = \\frac{2\\sqrt{5}}{2} = \\sqrt{5}$이다.\n따라서 주어진 식 $= \\frac{\\sqrt{5}}{2} + \\frac{3\\sqrt{5}}{2} - \\sqrt{5} = 2\\sqrt{5} - \\sqrt{5} = \\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 혼합 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화와 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 항을 모두 $\\sqrt{5}$ 꼴로 고쳐 계수를 더하고 뺀다.",
    "level": "중",
    "primaryMethod": "유리화, 역수 곱셈, 근호 밖 추출을 순서대로 적용한다.",
    "decisiveStep": "$\\frac{1}{2}+\\frac{3}{2}-1=1$로 $\\sqrt{5}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIX_SIMP",
      "templateKey": null,
      "why": "유리화 나눗셈 덧셈 혼합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "제곱근식"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "다섯 실수의 크기 순서 배열",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "실수"
    ],
    "content": "다음 <보기>의 수 중에서 두 번째로 작은 수는? [4점]\n\n<b><보기></b>\n$$-2,\\quad \\sqrt{11} - \\sqrt{5},\\quad 4 - \\sqrt{17},\\quad 1,\\quad -1 + \\sqrt{6}$$",
    "choices": [
      "$-2$",
      "$1$",
      "$\\sqrt{11} - \\sqrt{5}$",
      "$-1 + \\sqrt{6}$",
      "$4 - \\sqrt{17}$"
    ],
    "answer": "⑤",
    "solution": "각 수의 범위를 비교하면\n$-2$는 $-2$이고, $4 < \\sqrt{17} < 5$이므로 $-1 < 4 - \\sqrt{17} < 0$이다.\n또 $(\\sqrt{11} - \\sqrt{5}) - 1 = \\sqrt{11} - (1 + \\sqrt{5})$에서 $(1 + \\sqrt{5})^2 = 6 + 2\\sqrt{5} = 6 + \\sqrt{20} < 6 + 5 = 11$이므로 $\\sqrt{11} - \\sqrt{5} > 1$이다.\n따라서 작은 수부터 차례로 나열하면 $-2 < 4 - \\sqrt{17} < 1 < \\sqrt{11} - \\sqrt{5} < -1 + \\sqrt{6}$이므로\n두 번째로 작은 수는 $4 - \\sqrt{17}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 크기 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수 범위 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 두 수 $-2$와 $4-\\sqrt{17}$을 구분해 두 번째로 작은 수를 찾는다.",
    "level": "중",
    "primaryMethod": "음수와 양수로 나눈 뒤 음수 두 수의 크기를 비교한다.",
    "decisiveStep": "$-2 < 4-\\sqrt{17} < 0 < 1$에서 두 번째로 작은 수가 $4-\\sqrt{17}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_ORDER_KTH",
      "templateKey": null,
      "why": "다섯 실수 두 번째로 작은 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "비교형",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "두번째작은수"
          }
        ],
        "method": [
          {
            "term": "대소관계"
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
    "conceptClusterKey": "부호 조건과 제곱근의 성질",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "부호판별",
      "절댓값"
    ],
    "content": "$a < 0 < b$일 때, $\\sqrt{(b - a)^2} + \\sqrt{(-2a)^2} - \\sqrt{(3b)^2}$을 간단히 하면? [5점]",
    "choices": [
      "$a - 2b$",
      "$-a + 4b$",
      "$3a - 2b$",
      "$-3a + 4b$",
      "$-3a - 2b$"
    ],
    "answer": "⑤",
    "solution": "$a < 0 < b$이므로 $b - a > 0$, $-2a > 0$, $3b > 0$이다.\n따라서 $\\sqrt{(b - a)^2} = b - a$, $\\sqrt{(-2a)^2} = -2a$, $\\sqrt{(3b)^2} = 3b$이므로\n주어진 식 $= (b - a) + (-2a) - 3b = -3a - 2b$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "문자 부호 정리 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 부호 변환만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 식의 부호가 모두 양수임을 확인해 동류항을 정리한다.",
    "level": "중",
    "primaryMethod": "$b-a, -2a, 3b$의 부호를 판별해 근호를 벗긴다.",
    "decisiveStep": "$(b-a)+(-2a)-3b=-3a-2b$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SIGN_RADICAL_SIMP",
      "templateKey": null,
      "why": "부호 조건 제곱근 식 정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SIGN"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "부호조건"
          },
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
          }
        ],
        "method": [
          {
            "term": "절댓값"
          }
        ],
        "condition": [
          {
            "term": "부호"
          }
        ]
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "list",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "소수 범위 문자의 제곱근과 역수 대소",
    "category": "제곱근과 실수",
    "tags": [
      "부등식",
      "제곱근성질",
      "역수"
    ],
    "content": "$0 < a < b < 1$일 때, 다음 중 옳은 것은? [5점]",
    "choices": [
      "$\\frac{1}{a} < \\frac{1}{b}$",
      "$\\frac{1}{\\sqrt{a^2}} > \\frac{1}{\\sqrt{b^2}}$",
      "$\\sqrt{(a - 1)^2} = a - 1$",
      "$a^2 > b^2$",
      "$\\sqrt{a} > 1$"
    ],
    "answer": "②",
    "solution": "$0 < a < b < 1$이므로 $\\sqrt{a^2} = a$, $\\sqrt{b^2} = b$이다.\n①, ② 양수 $a < b$의 역수를 취하면 부등호 방향이 바뀌어 $\\frac{1}{a} > \\frac{1}{b}$, 즉 $\\frac{1}{\\sqrt{a^2}} > \\frac{1}{\\sqrt{b^2}}$이므로 ②가 옳다.\n③ $a - 1 < 0$이므로 $\\sqrt{(a - 1)^2} = 1 - a$이다.\n④ $0 < a < b$이므로 $a^2 < b^2$이다.\n⑤ $0 < a < 1$이므로 $\\sqrt{a} < 1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "문자 범위 대소 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양수 역수 부등호 성질만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0<a<b<1$에서 양수의 역수 부등호 반전과 $\\sqrt{a^2}=a$를 결합해 판별한다.",
    "level": "중",
    "primaryMethod": "각 식의 부호를 판별해 $\\sqrt{a^2}=a, \\sqrt{b^2}=b$로 고친 뒤 역수를 비교한다.",
    "decisiveStep": "②에서 $\\frac{1}{a} > \\frac{1}{b}$이 성립함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_UNIT_INTERVAL_INEQ",
      "templateKey": null,
      "why": "0과 1 사이 문자 제곱근·역수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "범위"
          }
        ],
        "goal": [
          {
            "term": "옳은 식"
          }
        ],
        "method": [
          {
            "term": "절댓값"
          },
          {
            "term": "역수"
          }
        ],
        "condition": [
          {
            "term": "부등식범위"
          }
        ]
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
    "conceptClusterKey": "길을 제외한 직사각형의 넓이",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의곱셈",
      "도형넓이"
    ],
    "content": "다음 그림과 같이 가로의 길이가 $3x + 4$, 세로의 길이가 $2x + 5$인 직사각형 모양의 땅에 폭이 $2$인 직선 모양의 길을 가로와 세로로 각각 하나씩 내었을 때, 길을 제외한 나머지 부분의 넓이는? [3점]",
    "choices": [
      "$6x^2 + 5x + 6$",
      "$6x^2 + 19x + 20$",
      "$6x^2 + 11x + 6$",
      "$6x^2 + 13x + 12$",
      "$6x^2 + 13x + 6$"
    ],
    "answer": "⑤",
    "solution": "길을 한쪽으로 밀어 붙이면 길을 제외한 나머지 부분은 하나의 직사각형이 된다.\n나머지 직사각형의 가로의 길이는 $(3x + 4) - 2 = 3x + 2$, 세로의 길이는 $(2x + 5) - 2 = 2x + 3$이다.\n따라서 구하는 넓이는 $(3x + 2)(2x + 3) = 6x^2 + 13x + 6$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "가로 3x+4, 세로 2x+5인 직사각형 내부에 폭이 2인 가로·세로 길이 교차하는 도형 작도",
      "spec": "직사각형 바깥 치수 3x+4, 2x+5와 교차하는 길의 폭 2 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "길을 제외한 직사각형 가로 3x+2, 세로 2x+3 표기",
      "spec": "폭 2를 뺀 남은 가로 3x+2, 세로 2x+3 치수 표기. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "폭 $2$를 가로·세로에서 각각 빼서 만든 직사각형의 넓이를 전개한다.",
    "level": "중",
    "primaryMethod": "남은 가로 $3x+2$와 세로 $2x+3$을 곱해 전개한다.",
    "decisiveStep": "$(3x+2)(2x+3)=6x^2+13x+6$을 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RECT_PATH_AREA",
      "templateKey": null,
      "why": "길 제외 직사각형 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형결합",
      "slots": {
        "given": [
          {
            "term": "직사각형"
          }
        ],
        "goal": [
          {
            "term": "넓이"
          }
        ],
        "method": [
          {
            "term": "다항식곱셈"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/23_향림중_1학기_중간_중3_유사2/q15-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "곱셈공식을 이용한 수의 제곱 계산",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "수의계산"
    ],
    "content": "$104^2$을 계산하는 데 가장 편리한 곱셈 공식과 그 계산 결과로 바르게 짝지어진 것은? [3점]",
    "choices": [
      "$(a - b)^2 = a^2 - 2ab + b^2$, $10816$",
      "$(a + b)^2 = a^2 + 2ab + b^2$, $10416$",
      "$(a + b)^2 = a^2 + 2ab + b^2$, $10816$",
      "$(a + b)(a - b) = a^2 - b^2$, $10816$",
      "$(a + b)^2 = a^2 + 2ab + b^2$, $10016$"
    ],
    "answer": "③",
    "solution": "$104^2 = (100 + 4)^2$이므로 공식 $(a + b)^2 = a^2 + 2ab + b^2$을 이용하는 것이 가장 편리하다.\n$100^2 + 2 \\times 100 \\times 4 + 4^2 = 10000 + 800 + 16 = 10816$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 수 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 전개만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$104=100+4$에 적용할 공식과 중간항 $800$을 확인한다.",
    "level": "하",
    "primaryMethod": "$a=100, b=4$로 두어 $(a+b)^2$ 공식을 적용한다.",
    "decisiveStep": "$10000+800+16=10816$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_SQ_FORMULA",
      "templateKey": null,
      "why": "곱셈공식 수의 제곱 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "수의제곱"
          }
        ],
        "goal": [
          {
            "term": "공식과값"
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
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈공식 전개 정오 판별",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "전개"
    ],
    "content": "다음 중 식의 전개가 옳은 것은? [4점]",
    "choices": [
      "$(x + 3y)(2a - b) = 2ax - bx + 6ay + 3by$",
      "$(2x - 5y)^2 = 4x^2 - 10xy + 25y^2$",
      "$\\left(\\frac{1}{3}x + 6\\right)^2 = \\frac{1}{9}x^2 + 2x + 36$",
      "$(-3x + 2y)(-3x - 2y) = 9x^2 - 4y^2$",
      "$(-4x - y)(4x - y) = 16x^2 - y^2$"
    ],
    "answer": "④",
    "solution": "① $(x + 3y)(2a - b) = 2ax - bx + 6ay - 3by$이다.\n② $(2x - 5y)^2 = 4x^2 - 20xy + 25y^2$이다.\n③ $\\left(\\frac{1}{3}x + 6\\right)^2 = \\frac{1}{9}x^2 + 4x + 36$이다.\n④ $(-3x + 2y)(-3x - 2y) = (-3x)^2 - (2y)^2 = 9x^2 - 4y^2$로 옳다.\n⑤ $(-4x - y)(4x - y) = (-y - 4x)(-y + 4x) = y^2 - 16x^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 전개 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 공식 확인만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식과 완전제곱식의 부호·계수를 정확히 비교한다.",
    "level": "중",
    "primaryMethod": "각 선지의 좌변을 전개해 우변과 일치하는 것을 찾는다.",
    "decisiveStep": "④에서 $(-3x)^2 - (2y)^2 = 9x^2 - 4y^2$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_CHECK",
      "templateKey": null,
      "why": "곱셈공식 옳은 전개 판별"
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
            "term": "옳은 전개"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "켤레 무리수 분수식의 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "합"
    ],
    "content": "$\\frac{\\sqrt{5} - 2}{\\sqrt{5} + 2} + \\frac{\\sqrt{5} + 2}{\\sqrt{5} - 2}$의 값은? [4점]",
    "choices": [
      "$8\\sqrt{5}$",
      "$14$",
      "$18$",
      "$18 + 8\\sqrt{5}$",
      "$-8\\sqrt{5}$"
    ],
    "answer": "③",
    "solution": "분모를 각각 유리화하면\n$\\frac{\\sqrt{5} - 2}{\\sqrt{5} + 2} = \\frac{(\\sqrt{5} - 2)^2}{5 - 4} = 9 - 4\\sqrt{5}$,\n$\\frac{\\sqrt{5} + 2}{\\sqrt{5} - 2} = \\frac{(\\sqrt{5} + 2)^2}{5 - 4} = 9 + 4\\sqrt{5}$이다.\n따라서 두 식의 합은 $(9 - 4\\sqrt{5}) + (9 + 4\\sqrt{5}) = 18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리화와 덧셈 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차공식 유리화만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 분수를 각각 유리화한 뒤 무리수 항이 소거됨을 확인한다.",
    "level": "중",
    "primaryMethod": "분모와 분자에 각각 $\\sqrt{5}-2$, $\\sqrt{5}+2$를 곱해 유리화한다.",
    "decisiveStep": "$-4\\sqrt{5}+4\\sqrt{5}=0$으로 소거되어 $18$을 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CONJUGATE_FRAC_SUM",
      "templateKey": null,
      "why": "켤레 무리수 분수 합"
    },
    "crossConceptKeys": [
      "CC_POLY_EXPAND"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "분수식"
          }
        ],
        "goal": [
          {
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "유리화"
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
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "완전제곱식 계수와 직각삼각형 넓이",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "피타고라스정리",
      "직각삼각형",
      "넓이"
    ],
    "content": "$(x - a)^2 = x^2 - 6x + b$일 때, 다음 그림과 같이 빗변의 길이가 $a + b$, 밑변의 길이가 $b - a$인 직각삼각형의 넓이는? (단, $a$, $b$는 상수) [5점]",
    "choices": [
      "$12\\sqrt{3}$",
      "$18\\sqrt{3}$",
      "$18\\sqrt{5}$",
      "$24\\sqrt{3}$",
      "$36\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "$(x - a)^2 = x^2 - 2ax + a^2 = x^2 - 6x + b$이므로 $-2a = -6$에서 $a = 3$, $b = a^2 = 9$이다.\n따라서 직각삼각형의 빗변의 길이는 $a + b = 12$, 밑변의 길이는 $b - a = 6$이다.\n높이를 $h$라 하면 피타고라스 정리에 의해\n$h = \\sqrt{12^2 - 6^2} = \\sqrt{108} = 6\\sqrt{3}$이다.\n그러므로 직각삼각형의 넓이는 $\\frac{1}{2} \\times 6 \\times 6\\sqrt{3} = 18\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "빗변 a+b, 밑변 b-a 및 직각 기호가 표시된 직각삼각형 작도",
      "spec": "직각삼각형에 직각 기호와 빗변 a+b, 밑변 b-a 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "빗변 12, 밑변 6, 높이 6√3 치수 표기",
      "spec": "변 길이 12, 6, 6√3 표기. 면 채움 없음."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 계수 비교로 $a, b$를 구한 뒤 피타고라스 정리로 넓이를 구한다.",
    "level": "상",
    "primaryMethod": "$a=3, b=9$를 구해 빗변 $12$, 밑변 $6$인 직각삼각형의 높이를 계산한다.",
    "decisiveStep": "$h=\\sqrt{12^2-6^2}=6\\sqrt{3}$을 구해 넓이 $18\\sqrt{3}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMPLETE_SQ_PYTH_AREA",
      "templateKey": null,
      "why": "완전제곱식 계수·직각삼각형 넓이"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형결합",
      "slots": {
        "given": [
          {
            "term": "완전제곱식"
          },
          {
            "term": "직각삼각형"
          }
        ],
        "goal": [
          {
            "term": "넓이"
          }
        ],
        "method": [
          {
            "term": "계수비교"
          },
          {
            "term": "피타고라스정리"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "다항식 전개 정리와 곱 대입",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "식의값"
    ],
    "content": "$xy = 5$일 때, $x(2x + 3y) - 2(x - y)^2 + 2y^2$의 값은? [5점]",
    "choices": [
      "$-35$",
      "$-5$",
      "$5$",
      "$15$",
      "$35$"
    ],
    "answer": "⑤",
    "solution": "$x(2x + 3y) - 2(x - y)^2 + 2y^2 = 2x^2 + 3xy - 2(x^2 - 2xy + y^2) + 2y^2$\n$= 2x^2 + 3xy - 2x^2 + 4xy - 2y^2 + 2y^2 = 7xy$이다.\n따라서 $xy = 5$를 대입하면 $7 \\times 5 = 35$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 정리 후 대입 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 동류항 소거만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항이 모두 소거되어 $7xy$만 남음을 확인한다.",
    "level": "중",
    "primaryMethod": "괄호를 전개해 $x^2$항과 $y^2$항을 소거한 뒤 $xy=5$를 대입한다.",
    "decisiveStep": "$3xy + 4xy = 7xy = 35$를 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_CANCEL_XY",
      "templateKey": null,
      "why": "다항식 전개 소거 후 xy 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "다항식"
          },
          {
            "term": "곱"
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
    "conceptClusterKey": "제곱근의 덧셈·뺄셈과 유리화",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근덧셈뺄셈",
      "유리화"
    ],
    "content": "[서술형 1]\n$5\\sqrt{3} - \\sqrt{108} + \\frac{12}{\\sqrt{3}}$을 가장 간단히 나타내시오. [4점]",
    "choices": [],
    "answer": "$3\\sqrt{3}$",
    "solution": "$\\sqrt{108} = \\sqrt{36 \\times 3} = 6\\sqrt{3}$이고,\n$\\frac{12}{\\sqrt{3}} = \\frac{12\\sqrt{3}}{3} = 4\\sqrt{3}$이다.\n따라서 주어진 식 $= 5\\sqrt{3} - 6\\sqrt{3} + 4\\sqrt{3} = (5 - 6 + 4)\\sqrt{3} = 3\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 덧셈·뺄셈 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 항을 $\\sqrt{3}$ 꼴로 고쳐 계수를 계산한다.",
    "level": "하",
    "primaryMethod": "근호 밖으로 제곱수를 꺼내고 분모를 유리화한 뒤 동류항을 모은다.",
    "decisiveStep": "$(5-6+4)\\sqrt{3}=3\\sqrt{3}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ADD_SIMPLE",
      "templateKey": null,
      "why": "제곱근 덧셈뺄셈 서술"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "제곱근식"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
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
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "모눈종이 직사각형 대각선과 수직선 거리",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "피타고라스정리",
      "모눈종이"
    ],
    "content": "[서술형 2]\n모눈 한 칸이 한 변의 길이가 $1$인 정사각형인 모눈종이 위의 수직선에 가로가 $2$, 세로가 $1$인 직사각형 $ABCD$가 놓여 있다. 점 $B$가 $-1$에, 점 $C$가 $1$에 대응하고 $\\overline{BD} = \\overline{BP}$, $\\overline{AC} = \\overline{CQ}$가 되도록 수직선 위에 두 점 $P$와 $Q$를 각각 $B$의 오른쪽, $C$의 왼쪽에 잡을 때, 두 점 $P$, $Q$에 대응하는 수를 각각 구하고 선분 $PQ$의 길이를 구하시오. [5점]",
    "choices": [],
    "answer": "$P : -1 + \\sqrt{5}$, $Q : 1 - \\sqrt{5}$, $\\overline{PQ} = 2\\sqrt{5} - 2$",
    "solution": "직사각형 $ABCD$의 대각선의 길이는 $\\overline{BD} = \\overline{AC} = \\sqrt{2^2 + 1^2} = \\sqrt{5}$이다.\n점 $P$는 $B(-1)$에서 오른쪽으로 $\\sqrt{5}$만큼 이동한 점이므로 대응하는 수는 $-1 + \\sqrt{5}$이다.\n점 $Q$는 $C(1)$에서 왼쪽으로 $\\sqrt{5}$만큼 이동한 점이므로 대응하는 수는 $1 - \\sqrt{5}$이다.\n$-1 + \\sqrt{5} > 0 > 1 - \\sqrt{5}$이므로\n$\\overline{PQ} = (-1 + \\sqrt{5}) - (1 - \\sqrt{5}) = 2\\sqrt{5} - 2$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "모눈종이 위 수직선, B(-1,0), C(1,0), D(1,1), A(-1,1) 직사각형과 대각선 BD, AC 및 원호 교점 P, Q 작도",
      "spec": "단위 모눈 위 수직선(-3~3), 직사각형 ABCD, B에서 오른쪽 원호 P, C에서 왼쪽 원호 Q 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "대각선 √5 및 P(-1+√5), Q(1-√5) 표기",
      "spec": "대각선 √5, 좌표 P(-1+√5), Q(1-√5) 표기. 면 채움 없음."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 대각선 $\\sqrt{5}$를 구해 $P, Q$의 좌표를 각각 구하고 큰 수에서 작은 수를 빼서 거리를 구한다.",
    "level": "상",
    "primaryMethod": "피타고라스 정리로 대각선 $\\sqrt{5}$를 구한 뒤 두 점의 좌표 차를 계산한다.",
    "decisiveStep": "$(-1+\\sqrt{5})-(1-\\sqrt{5})=2\\sqrt{5}-2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUMLINE_RECT_DIST",
      "templateKey": null,
      "why": "모눈 위 직사각형 수직선 두 점 거리"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "직사각형"
          },
          {
            "term": "수직선"
          }
        ],
        "goal": [
          {
            "term": "점의좌표"
          },
          {
            "term": "선분길이"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리"
          },
          {
            "term": "좌표차"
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
    "conceptClusterKey": "정수·소수 부분과 역수 유리화",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "소수부분",
      "유리화"
    ],
    "content": "[서술형 3]\n$\\sqrt{27}$의 정수 부분을 $a$, $\\sqrt{3} + 2$의 소수 부분을 $b$라 할 때, $a$, $b$의 값을 각각 구하고 $a + \\frac{2}{b}$의 값을 구하시오. (단, $0 \\le b < 1$) [6점]",
    "choices": [],
    "answer": "$a = 5$, $b = \\sqrt{3} - 1$, $a + \\frac{2}{b} = 6 + \\sqrt{3}$",
    "solution": "$5^2 = 25 < 27 < 36 = 6^2$이므로 $5 < \\sqrt{27} < 6$에서 $\\sqrt{27}$의 정수 부분은 $a = 5$이다.\n$1 < \\sqrt{3} < 2$이므로 $3 < \\sqrt{3} + 2 < 4$에서 $\\sqrt{3} + 2$의 정수 부분은 $3$, 소수 부분은 $b = (\\sqrt{3} + 2) - 3 = \\sqrt{3} - 1$이다.\n$\\frac{2}{b} = \\frac{2}{\\sqrt{3} - 1} = \\frac{2(\\sqrt{3} + 1)}{3 - 1} = \\sqrt{3} + 1$이므로\n$a + \\frac{2}{b} = 5 + (\\sqrt{3} + 1) = 6 + \\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수·소수 부분과 유리화 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "범위 추정과 유리화 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a=5, b=\\sqrt{3}-1$을 구한 뒤 $\\frac{2}{b}$를 합차공식으로 유리화한다.",
    "level": "중",
    "primaryMethod": "두 무리수의 정수 부분을 구해 $a, b$를 정한 뒤 $\\frac{2}{\\sqrt{3}-1}$을 유리화한다.",
    "decisiveStep": "$\\frac{2}{\\sqrt{3}-1}=\\sqrt{3}+1$을 구해 $5+(\\sqrt{3}+1)=6+\\sqrt{3}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_FRAC_RAT",
      "templateKey": null,
      "why": "정수·소수 부분 역수 유리화"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZE"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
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
          },
          {
            "term": "유리화"
          }
        ],
        "condition": [
          {
            "term": "소수부분범위"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈공식 혼합 전개와 계수 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "합차공식",
      "완전제곱식",
      "계수비교"
    ],
    "content": "[서술형 4]\n$\\left(2x + \\frac{1}{2}y\\right)\\left(2x - \\frac{1}{2}y\\right) + 4\\left(x - \\frac{3}{4}y\\right)^2 = Ax^2 + Bxy + Cy^2$일 때, 상수 $A$, $B$, $C$의 값을 각각 구하시오. [5점]",
    "choices": [],
    "answer": "$A = 8$, $B = -6$, $C = 2$",
    "solution": "$\\left(2x + \\frac{1}{2}y\\right)\\left(2x - \\frac{1}{2}y\\right) = 4x^2 - \\frac{1}{4}y^2$이고,\n$4\\left(x - \\frac{3}{4}y\\right)^2 = 4\\left(x^2 - \\frac{3}{2}xy + \\frac{9}{16}y^2\\right) = 4x^2 - 6xy + \\frac{9}{4}y^2$이다.\n두 식을 더하면 $8x^2 - 6xy + 2y^2$이므로 $A = 8$, $B = -6$, $C = 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 비교 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분수 계수 전개와 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식과 완전제곱식을 전개해 분수 $y^2$항을 정수로 정리한다.",
    "level": "중",
    "primaryMethod": "괄호 안을 먼저 전개한 뒤 $4$를 분배해 동류항을 정리한다.",
    "decisiveStep": "$-\\frac{1}{4}y^2 + \\frac{9}{4}y^2 = 2y^2$에서 $C=2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MIXED_EXPAND_ABC",
      "templateKey": null,
      "why": "분수 계수 곱셈공식 전개"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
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
            "term": "계수"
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
      "steps": []
    },
    "hold": ""
  }
];
