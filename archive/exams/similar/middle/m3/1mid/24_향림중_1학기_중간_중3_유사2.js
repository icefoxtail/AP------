/* 2024학년도 향림중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "24_향림중_1학기_중간_중3_유사2";
window.examDisplayTitle = "24_향림중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "24_향림중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/24_향림중_1학기_중간_중3_기출.js",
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
    "conceptClusterKey": "제곱근의 뜻과 옳지 않은 설명",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "기호"
    ],
    "content": "다음 중 제곱근에 대한 설명으로 옳지 않은 것은? [3점]",
    "choices": [
      "$25$의 제곱근은 $\\pm\\sqrt{25}$이다.",
      "$(-3)^2$의 음의 제곱근은 $-\\sqrt{(-3)^2}$이다.",
      "제곱근 $100$은 $\\sqrt{100}=10$이다.",
      "$0$의 제곱근은 $\\sqrt{0}=0$뿐이다.",
      "$\\sqrt{36}$의 제곱근은 $\\pm 6$이다."
    ],
    "answer": "⑤",
    "solution": "① $25$의 제곱근은 $\\pm 5$이므로 옳다.\n② $(-3)^2 = 9$의 음의 제곱근은 $-3$이므로 옳다.\n③ 제곱근 $100$은 $\\sqrt{100} = 10$을 뜻하므로 옳다.\n④ $0$의 제곱근은 $0$ 하나뿐이므로 옳다.\n⑤ $\\sqrt{36} = 6$이므로 $\\sqrt{36}$의 제곱근은 $6$의 제곱근인 $\\pm\\sqrt{6}$이다. 따라서 옳지 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 개념 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "개념 정의 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{36}=6$의 제곱근과 $36$의 제곱근을 구분한다.",
    "level": "하",
    "primaryMethod": "각 선지에서 제곱근의 대상 수를 먼저 계산한 뒤 제곱근을 구한다.",
    "decisiveStep": "⑤에서 $\\sqrt{36}=6$의 제곱근이 $\\pm\\sqrt{6}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_WORDING",
      "templateKey": null,
      "why": "제곱근 개념 오답 판별"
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
            "term": "옳지 않은 설명"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 성질과 사칙연산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "사칙연산"
    ],
    "content": "$(-\\sqrt{6})^2 - \\sqrt{(-5)^2} + \\sqrt{81} \\div (-\\sqrt{3^2})$을 계산하면? [3점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$(-\\sqrt{6})^2 = 6$, $\\sqrt{(-5)^2} = |-5| = 5$, $\\sqrt{81} = 9$, $-\\sqrt{3^2} = -3$이다.\n나눗셈을 먼저 계산하면 $9 \\div (-3) = -3$이므로\n주어진 식 $= 6 - 5 + (-3) = -2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 혼합 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사칙연산 순서 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 성질로 각 수를 유리수로 고친 뒤 나눗셈부터 계산한다.",
    "level": "하",
    "primaryMethod": "각 항을 유리수로 바꾼 후 나눗셈, 덧셈·뺄셈 순서로 계산한다.",
    "decisiveStep": "$9 \\div (-3) = -3$을 먼저 계산해 $6 - 5 - 3 = -2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_ARITH",
      "templateKey": null,
      "why": "제곱근 성질 사칙혼합 계산"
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
            "term": "제곱근성질"
          },
          {
            "term": "사칙연산"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 조건 역추론과 식의 값",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "역추론"
    ],
    "content": "어떤 양수 $x$의 음의 제곱근이 $-8$이고, $\\sqrt{625}$의 양의 제곱근이 $y$일 때, $x - y^2$의 값은? [4점]",
    "choices": [
      "$14$",
      "$24$",
      "$34$",
      "$39$",
      "$59$"
    ],
    "answer": "④",
    "solution": "양수 $x$의 음의 제곱근이 $-8$이므로 $x = (-8)^2 = 64$이다.\n$\\sqrt{625} = 25$이고 $25$의 양의 제곱근이 $y$이므로 $y = 5$이다.\n따라서 $x - y^2 = 64 - 5^2 = 64 - 25 = 39$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 역추론 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 제곱근에서 원래 수 $x$를 역산하고 $\\sqrt{625}=25$의 양의 제곱근 $y$를 구한다.",
    "level": "하",
    "primaryMethod": "$x=(-8)^2$과 $y=\\sqrt{25}$를 구해 $x-y^2$을 계산한다.",
    "decisiveStep": "$x=64, y=5$를 대입해 $64-25=39$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_REVERSE_XY",
      "templateKey": null,
      "why": "제곱근 역산 차 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "역추론형",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "제곱"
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
    "conceptClusterKey": "분수 제곱근이 자연수가 되는 조건",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "자연수조건",
      "소인수분해"
    ],
    "content": "$\\sqrt{\\frac{180}{n}}$이 자연수가 되도록 하는 모든 자연수 $n$의 값의 합은? [4점]",
    "choices": [
      "$185$",
      "$205$",
      "$230$",
      "$250$",
      "$260$"
    ],
    "answer": "④",
    "solution": "$180 = 2^2 \\times 3^2 \\times 5$이므로 $\\sqrt{\\frac{180}{n}} = \\sqrt{\\frac{2^2 \\times 3^2 \\times 5}{n}}$이 자연수가 되려면\n$\\frac{180}{n}$이 $1$ 이상의 자연수의 제곱이어야 한다.\n따라서 $n$은 $5$를 인수로 가지면서 $180$의 약수인 $5 \\times k^2$($k$는 $6$의 약수) 꼴이다.\n$k = 1, 2, 3, 6$일 때 $n = 5, 20, 45, 180$이므로\n모든 자연수 $n$의 값의 합은 $5 + 20 + 45 + 180 = 250$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 자연수 조건 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "약수 나열과 합산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$180$을 소인수분해해 $\\frac{180}{n}$이 제곱수가 되는 모든 $n$을 구한다.",
    "level": "중",
    "primaryMethod": "$180=2^2\\times 3^2\\times 5$에서 $n=5\\times k^2$ 꼴의 약수를 모두 찾는다.",
    "decisiveStep": "$k=1, 2, 3, 6$에 해당하는 $n=5, 20, 45, 180$을 모두 더해 $250$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_NAT_DIV_SUM",
      "templateKey": null,
      "why": "분수 제곱근 자연수 조건 n의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합계형",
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
            "term": "합"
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
    "conceptClusterKey": "음수 제곱근 부등식과 자연수 해의 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근부등식",
      "자연수"
    ],
    "content": "부등식 $-4 < -\\sqrt{2x - 1} \\le -2$를 만족시키는 모든 자연수 $x$의 값의 합은? [4점]",
    "choices": [
      "$30$",
      "$33$",
      "$35$",
      "$36$",
      "$41$"
    ],
    "answer": "②",
    "solution": "부등식의 각 변에 $-1$을 곱하면 부등호의 방향이 바뀌어\n$2 \\le \\sqrt{2x - 1} < 4$이다.\n각 변이 양수이므로 제곱하면 $4 \\le 2x - 1 < 16$, $5 \\le 2x < 17$에서 $\\frac{5}{2} \\le x < \\frac{17}{2}$이다.\n만족하는 자연수 $x$는 $3, 4, 5, 6, 7, 8$이므로\n구하는 합은 $3 + 4 + 5 + 6 + 7 + 8 = 33$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 부등식 풀이 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 변형과 자연수 합산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 부호 전환 후 양변을 제곱해 자연수 해를 모두 더한다.",
    "level": "중",
    "primaryMethod": "$-1$을 곱해 양수 부등식으로 바꾼 뒤 제곱하여 $x$의 범위를 구한다.",
    "decisiveStep": "등호 유무를 구분해 $x=3,4,5,6,7,8$의 합 $33$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_INEQ_SUM",
      "templateKey": null,
      "why": "음수 제곱근 부등식 자연수 해 합"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "부호 조건 추론과 세 제곱근 식의 정리",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "부호판별",
      "절댓값"
    ],
    "content": "$a < b$이고 $ab < 0$일 때, $\\sqrt{4a^2} + \\sqrt{(a - b)^2} - \\sqrt{(b - 2a)^2}$을 간단히 하면? [5점]",
    "choices": [
      "$-3a$",
      "$-a + 2b$",
      "$a - 2b$",
      "$-a$",
      "$3a - 2b$"
    ],
    "answer": "④",
    "solution": "$ab < 0$이므로 $a, b$는 서로 다른 부호이고, $a < b$이므로 $a < 0 < b$이다.\n따라서 $2a < 0$, $a - b < 0$, $b - 2a > 0$이므로\n$\\sqrt{4a^2} = |2a| = -2a$, $\\sqrt{(a - b)^2} = |a - b| = b - a$, $\\sqrt{(b - 2a)^2} = |b - 2a| = b - 2a$이다.\n그러므로 주어진 식 $= (-2a) + (b - a) - (b - 2a) = -2a + b - a - b + 2a = -a$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "문자 부호 조건 식 정리 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 추론과 절댓값 소거만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a<b, ab<0$에서 $a<0<b$를 추론해 세 절댓값의 부호를 모두 판별한다.",
    "level": "상",
    "primaryMethod": "$a<0<b$를 확인한 뒤 $2a, a-b, b-2a$의 부호에 따라 절댓값을 푼다.",
    "decisiveStep": "$-(b-2a)$의 부호를 정리해 $b$가 소거되고 $-a$만 남음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SIGN_INFER_RADICAL",
      "templateKey": null,
      "why": "부호 추론 세 제곱근 식 정리"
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
    "conceptClusterKey": "유리수와 무리수의 판별",
    "category": "제곱근과 실수",
    "tags": [
      "유리수",
      "무리수",
      "순환소수"
    ],
    "content": "다음 중 유리수인 것은? [4점]",
    "choices": [
      "$\\sqrt{0.9}$",
      "$2 - \\sqrt{5}$",
      "$\\sqrt{1.\\dot{7}} \\times \\sqrt{4}$",
      "$\\frac{\\pi}{2}$",
      "$\\sqrt{12} \\div 2$"
    ],
    "answer": "③",
    "solution": "① $\\sqrt{0.9} = \\frac{3}{\\sqrt{10}}$은 무리수이다.\n② $2 - \\sqrt{5}$는 유리수와 무리수의 차로 무리수이다.\n③ $1.\\dot{7} = \\frac{16}{9}$이므로 $\\sqrt{1.\\dot{7}} \\times \\sqrt{4} = \\frac{4}{3} \\times 2 = \\frac{8}{3}$은 유리수이다.\n④ $\\frac{\\pi}{2}$는 무리수이다.\n⑤ $\\sqrt{12} \\div 2 = 2\\sqrt{3} \\div 2 = \\sqrt{3}$은 무리수이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순환소수 분수 변환만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순환소수의 제곱근 $\\sqrt{1.\\dot{7}}$이 분수로 유리화됨을 확인한다.",
    "level": "중",
    "primaryMethod": "각 선지를 가장 간단한 꼴로 고쳐 근호나 $\\pi$가 사라지는지 확인한다.",
    "decisiveStep": "③에서 $1.\\dot{7}=\\frac{16}{9}$의 제곱근이 $\\frac{4}{3}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_SELECT",
      "templateKey": null,
      "why": "순환소수 제곱근 포함 유리수 선택"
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
            "term": "유리수"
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
    "conceptClusterKey": "근호 변형과 미지수의 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "근호변형",
      "미지수"
    ],
    "content": "$\\frac{\\sqrt{54}}{3} = \\sqrt{a}$, $\\frac{2}{3}\\sqrt{18} = \\sqrt{b}$일 때, $a + b$의 값은? [3점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "$\\frac{\\sqrt{54}}{3} = \\sqrt{\\frac{54}{9}} = \\sqrt{6}$이므로 $a = 6$이다.\n$\\frac{2}{3}\\sqrt{18} = \\sqrt{\\frac{4}{9} \\times 18} = \\sqrt{8}$이므로 $b = 8$이다.\n따라서 $a + b = 6 + 8 = 14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 변형 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱수 입출력 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 밖의 유리수를 근호 안으로 넣어 $a, b$를 구한다.",
    "level": "하",
    "primaryMethod": "분모·분자의 유리수를 제곱해 근호 안으로 넣어 약분한다.",
    "decisiveStep": "$a=6, b=8$을 구해 $a+b=14$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_COEFF_AB",
      "templateKey": null,
      "why": "유리수 근호 안 넣기 합"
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
    "conceptClusterKey": "근호 식에서 미지수 값 비교",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "근호계산",
      "유리화"
    ],
    "content": "다음 중 $a$의 값이 나머지 넷과 다른 하나는? [4점]",
    "choices": [
      "$\\sqrt{75} = a\\sqrt{3}$",
      "$\\sqrt{20} \\times \\frac{\\sqrt{5}}{2} = a$",
      "$5\\sqrt{\\frac{2}{5}} = \\sqrt{a}$",
      "$\\frac{10}{\\sqrt{20}} = \\sqrt{a}$",
      "$2\\sqrt{15} \\div \\sqrt{3} \\times \\frac{\\sqrt{5}}{2} = a$"
    ],
    "answer": "③",
    "solution": "① $\\sqrt{75} = 5\\sqrt{3}$이므로 $a = 5$이다.\n② $2\\sqrt{5} \\times \\frac{\\sqrt{5}}{2} = 5$이므로 $a = 5$이다.\n③ $5\\sqrt{\\frac{2}{5}} = \\sqrt{25 \\times \\frac{2}{5}} = \\sqrt{10}$이므로 $a = 10$이다.\n④ $\\frac{10}{\\sqrt{20}} = \\frac{10}{2\\sqrt{5}} = \\frac{5}{\\sqrt{5}} = \\sqrt{5}$이므로 $a = 5$이다.\n⑤ $2\\sqrt{5} \\times \\frac{\\sqrt{5}}{2} = 5$이므로 $a = 5$이다.\n따라서 값이 다른 하나는 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 연산 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈·나눗셈·유리화 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 식을 정리해 $a=5$와 $a=10$을 구분한다.",
    "level": "중",
    "primaryMethod": "다섯 식에서 각각 $a$의 값을 계산해 비교한다.",
    "decisiveStep": "③의 좌변이 $\\sqrt{10}$이어서 $a=10$이 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_DIFF_ONE",
      "templateKey": null,
      "why": "미지수 a 다른 하나 찾기"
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
            "term": "다른값"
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
    "conceptClusterKey": "모눈종이 대각선과 수직선 위의 점",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "피타고라스정리",
      "무리수"
    ],
    "content": "모눈 한 칸은 한 변의 길이가 $1$인 정사각형이다. 점 $P(-1, 0)$을 중심으로 하고 $\\overline{PQ}$를 반지름으로 하는 원을 그려 수직선과 만나는 두 점을 각각 $A$, $B$라고 할 때, 다음 중 옳은 것은? (단, 점 $Q$는 모눈 위의 점 $(2, 2)$이고, 점 $A$는 $P$의 왼쪽, 점 $B$는 $P$의 오른쪽에 있다.) [4점]",
    "choices": [
      "$A : -1 - \\sqrt{10}$",
      "$B : -1 + \\sqrt{13}$",
      "$A : 1 - \\sqrt{13}$",
      "$B : 2 + \\sqrt{13}$",
      "$\\overline{AB} = \\sqrt{13}$"
    ],
    "answer": "②",
    "solution": "모눈 한 칸의 길이가 $1$이므로 $P(-1, 0)$과 $Q(2, 2)$ 사이의 거리는\n$\\overline{PQ} = \\sqrt{(2 - (-1))^2 + (2 - 0)^2} = \\sqrt{3^2 + 2^2} = \\sqrt{13}$이다.\n점 $P(-1)$을 중심으로 반지름이 $\\sqrt{13}$인 원을 그렸으므로\n왼쪽 교점 $A$의 좌표는 $-1 - \\sqrt{13}$, 오른쪽 교점 $B$의 좌표는 $-1 + \\sqrt{13}$이다.\n또한 $\\overline{AB} = 2\\sqrt{13}$이므로 옳은 것은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "모눈종이 위 수직선과 P(-1,0), Q(2,2) 선분 및 P 중심 반지름 PQ 원과 수직선의 교점 A, B 작도",
      "spec": "단위 모눈 격자 위에 수직선, P(-1,0), Q(2,2), 선분 PQ, P를 중심으로 하는 원호와 교점 A(왼쪽), B(오른쪽) 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "가로 3, 세로 2 직각삼각형과 빗변 PQ=√13 및 A(-1-√13), B(-1+√13) 표기",
      "spec": "직각삼각형 가로 3, 세로 2, 빗변 √13 및 A, B 좌표 표기. 면 채움 없음."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모눈 격자에서 가로 $3$, 세로 $2$인 직각삼각형의 빗변 $\\sqrt{13}$을 구해 원 중심 $-1$에서 더하고 뺀다.",
    "level": "중",
    "primaryMethod": "피타고라스 정리로 $\\overline{PQ}=\\sqrt{13}$을 구한 뒤 중심 좌표 $-1$에 $\\pm\\sqrt{13}$을 적용한다.",
    "decisiveStep": "$B$의 좌표가 $-1+\\sqrt{13}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_GRID_CIRCLE_NUMLINE",
      "templateKey": null,
      "why": "모눈 위 대각선 원과 수직선 교점"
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
            "term": "모눈종이"
          },
          {
            "term": "원"
          }
        ],
        "goal": [
          {
            "term": "점의좌표"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 어림값의 활용과 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근어림값",
      "소수점이동"
    ],
    "content": "$\\sqrt{2} = 1.414$, $\\sqrt{20} = 4.472$일 때, 다음 중 어림한 값이 옳지 않은 것은? [4점]",
    "choices": [
      "$\\sqrt{0.2} = 0.1414$",
      "$\\sqrt{200} = 14.14$",
      "$\\sqrt{0.02} = 0.1414$",
      "$\\sqrt{2000} = 44.72$",
      "$\\frac{1}{\\sqrt{2}} = 0.707$"
    ],
    "answer": "①",
    "solution": "① $\\sqrt{0.2} = \\sqrt{\\frac{20}{100}} = \\frac{\\sqrt{20}}{10} = 0.4472$이므로 $0.1414$는 옳지 않다.\n② $\\sqrt{200} = 10\\sqrt{2} = 14.14$로 옳다.\n③ $\\sqrt{0.02} = \\frac{\\sqrt{2}}{10} = 0.1414$로 옳다.\n④ $\\sqrt{2000} = 10\\sqrt{20} = 44.72$로 옳다.\n⑤ $\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2} = \\frac{1.414}{2} = 0.707$로 옳다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 어림값 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$10^2$ 단위 이동 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{0.2}$는 $\\sqrt{2}$가 아니라 $\\sqrt{20}$을 $10$으로 나누어야 함을 판별한다.",
    "level": "중",
    "primaryMethod": "근호 안의 수에 $10^2$ 또는 $\\frac{1}{10^2}$을 곱해 $\\sqrt{2}$ 또는 $\\sqrt{20}$으로 고친다.",
    "decisiveStep": "①에서 $\\sqrt{0.2}=\\frac{\\sqrt{20}}{10}=0.4472$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_APPROX_CHECK",
      "templateKey": null,
      "why": "제곱근 어림값 소수점 오답 판별"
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
    "conceptClusterKey": "근호 분배법칙과 유리수·무리수 계수 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분배법칙",
      "유리화",
      "제곱근혼합계산"
    ],
    "content": "$\\sqrt{50} - \\frac{\\sqrt{2}}{\\sqrt{5}}\\left(\\sqrt{45} - \\frac{\\sqrt{10}}{\\sqrt{2}}\\right) + \\frac{6}{\\sqrt{12}} \\times \\sqrt{3} = a + b\\sqrt{2}$일 때, 두 유리수 $a$, $b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{50} = 5\\sqrt{2}$이고, 괄호 안은 $\\sqrt{45} - \\frac{\\sqrt{10}}{\\sqrt{2}} = 3\\sqrt{5} - \\sqrt{5} = 2\\sqrt{5}$이다.\n따라서 $\\frac{\\sqrt{2}}{\\sqrt{5}} \\times 2\\sqrt{5} = 2\\sqrt{2}$이다.\n또 $\\frac{6}{\\sqrt{12}} \\times \\sqrt{3} = \\frac{6}{2\\sqrt{3}} \\times \\sqrt{3} = 3$이다.\n그러므로 주어진 식 $= 5\\sqrt{2} - 2\\sqrt{2} + 3 = 3 + 3\\sqrt{2}$이므로 $a = 3$, $b = 3$이고 $a + b = 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 혼합 식 정리 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "괄호 정리와 약분 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "괄호 안을 먼저 동류항 정리한 뒤 곱셈과 덧셈을 수행해 $a+b\\sqrt{2}$ 꼴로 나타낸다.",
    "level": "중",
    "primaryMethod": "괄호 안을 $\\sqrt{5}$로 통일해 계산한 뒤 각 항을 간단히 한다.",
    "decisiveStep": "$a=3, b=3$을 구해 $a+b=6$을 도출하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIX_AB",
      "templateKey": null,
      "why": "근호 분배법칙 혼합 계산 계수 합"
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
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "분배법칙"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "두 실수의 대소 관계 판별",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "실수"
    ],
    "content": "다음 중 두 실수의 대소 관계가 옳지 않은 것은? [4점]",
    "choices": [
      "$\\sqrt{7} + 1 < 4$",
      "$3 - \\sqrt{5} > \\sqrt{6} - \\sqrt{5}$",
      "$\\sqrt{18} - 2 > 2$",
      "$2\\sqrt{3} - \\sqrt{7} < \\sqrt{13} - \\sqrt{7}$",
      "$\\sqrt{24} - 2 < \\sqrt{12} - 1$"
    ],
    "answer": "⑤",
    "solution": "① $\\sqrt{7} < \\sqrt{9} = 3$이므로 $\\sqrt{7} + 1 < 4$는 옳다.\n② 양변에 $\\sqrt{5}$를 더하면 $3 > \\sqrt{6}$, 즉 $\\sqrt{9} > \\sqrt{6}$이므로 옳다.\n③ $\\sqrt{18} > \\sqrt{16} = 4$이므로 $\\sqrt{18} - 2 > 2$는 옳다.\n④ $2\\sqrt{3} = \\sqrt{12} < \\sqrt{13}$이므로 양변에서 $\\sqrt{7}$을 빼면 옳다.\n⑤ $(\\sqrt{24} - 2) - (\\sqrt{12} - 1) = \\sqrt{24} - (\\sqrt{12} + 1)$에서 $(\\sqrt{12} + 1)^2 = 13 + 2\\sqrt{12} = 13 + \\sqrt{48} < 13 + 7 = 20 < 24$이므로 $\\sqrt{24} > \\sqrt{12} + 1$이다. 따라서 $\\sqrt{24} - 2 > \\sqrt{12} - 1$이므로 ⑤는 옳지 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 대소 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이항과 제곱 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통항 소거 또는 두 수의 차를 제곱 비교해 옳지 않은 부등식을 찾는다.",
    "level": "중",
    "primaryMethod": "공통항을 지운 뒤 남는 두 양수를 제곱해 크기를 비교한다.",
    "decisiveStep": "⑤에서 $(\\sqrt{12}+1)^2 < 24$임을 보여 $\\sqrt{24}-2 > \\sqrt{12}-1$을 판별하는 단계.",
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
            "term": "제곱비교"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수의 크기 순서와 최댓값·최솟값의 합",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "실수"
    ],
    "content": "다음 $5$개의 수 중에서 가장 큰 수를 $M$, 가장 작은 수를 $m$이라 할 때, $M + m$의 값은? [4점]\n\n$$2 - \\sqrt{5},\\quad \\sqrt{6} - 1,\\quad 1 + \\sqrt{3},\\quad -\\sqrt{7},\\quad 2\\sqrt{2} - 3$$",
    "choices": [
      "$1 + \\sqrt{3} - \\sqrt{7}$",
      "$3 + \\sqrt{3} - \\sqrt{5}$",
      "$\\sqrt{6} - 1 - \\sqrt{7}$",
      "$2\\sqrt{2} - 2 + \\sqrt{3}$",
      "$1 + \\sqrt{3} - \\sqrt{5}$"
    ],
    "answer": "①",
    "solution": "$-\\sqrt{7} < -2$이고, $2 - \\sqrt{5}$와 $2\\sqrt{2} - 3 = \\sqrt{8} - 3$은 모두 $-1$과 $0$ 사이의 음수이므로 가장 작은 수는 $m = -\\sqrt{7}$이다.\n양수 중에서는 $1 < \\sqrt{6} - 1 < 2$이고 $2 < 1 + \\sqrt{3} < 3$이므로 가장 큰 수는 $M = 1 + \\sqrt{3}$이다.\n따라서 $M + m = 1 + \\sqrt{3} - \\sqrt{7}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 대소 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수 범위 추정만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 3개와 양수 2개의 정수 범위를 나누어 최댓값과 최솟값을 구한다.",
    "level": "중",
    "primaryMethod": "각 무리수의 정수 범위를 구해 최솟값과 최댓값을 찾는다.",
    "decisiveStep": "$m=-\\sqrt{7}, M=1+\\sqrt{3}$을 찾아 더하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_MAX_MIN_SUM",
      "templateKey": null,
      "why": "다섯 실수 최댓값 최솟값 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "합"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "제곱근 이하의 자연수 개수 함수의 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "자연수개수",
      "규칙성"
    ],
    "content": "자연수 $n$에 대하여 $\\sqrt{n}$ 이하의 자연수의 개수를 $f(n)$이라 할 때, $f(1) + f(2) + f(3) + \\cdots + f(15)$의 값은? [5점]",
    "choices": [
      "$28$",
      "$31$",
      "$34$",
      "$36$",
      "$38$"
    ],
    "answer": "③",
    "solution": "$k^2 \\le n < (k + 1)^2$인 자연수 $n$에 대하여 $k \\le \\sqrt{n} < k + 1$이므로 $f(n) = k$이다.\n① $1 \\le n \\le 3$일 때: $f(n) = 1$ ($3$개) $\\implies 1 \\times 3 = 3$\n② $4 \\le n \\le 8$일 때: $f(n) = 2$ ($5$개) $\\implies 2 \\times 5 = 10$\n③ $9 \\le n \\le 15$일 때: $f(n) = 3$ ($7$개) $\\implies 3 \\times 7 = 21$\n따라서 구하는 합은 $3 + 10 + 21 = 34$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱수 구간별 합산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간 개수 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$1\\sim 3$, $4\\sim 8$, $9\\sim 15$ 세 구간으로 나누어 $f(n)$의 합을 구한다.",
    "level": "상",
    "primaryMethod": "$f(n)$의 값이 바뀌는 제곱수 $1, 4, 9$를 경계로 구간을 나눈다.",
    "decisiveStep": "각 구간의 항의 개수가 $3, 5, 7$개임을 세어 $3+10+21=34$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FN_SQRT_COUNT_SUM",
      "templateKey": null,
      "why": "제곱근 이하 자연수 개수 함수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합계형",
      "slots": {
        "given": [
          {
            "term": "자연수"
          },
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
            "term": "구간나누기"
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
    "conceptClusterKey": "다항식 전개와 계수 비교 차",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "계수비교"
    ],
    "content": "$(Ax - 5y)(2x + By) = 8x^2 + 2xy - 15y^2$일 때, 상수 $A$, $B$에 대하여 $A - B$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$7$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$(Ax - 5y)(2x + By) = 2Ax^2 + (AB - 10)xy - 5By^2$이다.\n우변과 계수를 비교하면 $2A = 8$에서 $A = 4$, $-5B = -15$에서 $B = 3$이다.\n($xy$항의 계수도 $AB - 10 = 12 - 10 = 2$로 일치한다.)\n따라서 $A - B = 4 - 3 = 1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교 방정식만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$항과 $y^2$항의 계수를 비교해 $A, B$를 구한 뒤 차를 계산한다.",
    "level": "하",
    "primaryMethod": "좌변을 전개해 $2A=8, -5B=-15$를 푼다.",
    "decisiveStep": "$A=4, B=3$을 구하고 $xy$항 계수 일치 확인 후 $A-B=1$을 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_EXPAND_AB",
      "templateKey": null,
      "why": "다항식 전개 두 미지계수 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계수비교",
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "완전제곱식 계수 조건과 최댓값",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "계수비교"
    ],
    "content": "$(3x - A)^2 = 9x^2 + Bx + 16$을 만족시키는 두 상수 $A$, $B$에 대하여 $A - B$의 최댓값은? [4점]",
    "choices": [
      "$12$",
      "$20$",
      "$28$",
      "$32$",
      "$40$"
    ],
    "answer": "③",
    "solution": "$(3x - A)^2 = 9x^2 - 6Ax + A^2 = 9x^2 + Bx + 16$이므로 $A^2 = 16$, $B = -6A$이다.\n① $A = 4$일 때: $B = -24$이므로 $A - B = 4 - (-24) = 28$이다.\n② $A = -4$일 때: $B = 24$이므로 $A - B = -4 - 24 = -28$이다.\n따라서 $A - B$의 최댓값은 $28$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 계수 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 경우 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A=\\pm 4$의 두 경우를 모두 구해 $A-B$의 최댓값을 선택한다.",
    "level": "하",
    "primaryMethod": "$A^2=16$에서 $A=4$와 $A=-4$일 때의 $B$를 각각 구한다.",
    "decisiveStep": "$A=4, B=-24$일 때 $A-B=28$이 최댓값임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMPLETE_SQ_MAX",
      "templateKey": null,
      "why": "완전제곱식 두 상수 차 최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "경우나누기",
      "slots": {
        "given": [
          {
            "term": "완전제곱식"
          }
        ],
        "goal": [
          {
            "term": "최댓값"
          }
        ],
        "method": [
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "완전제곱식 전개 오류 판별",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "전개"
    ],
    "content": "다음 중 완전제곱식의 전개가 옳지 않은 것은? [3점]",
    "choices": [
      "$(x + 5)^2 = x^2 + 10x + 25$",
      "$(3a - 2b)^2 = 9a^2 - 12ab + 4b^2$",
      "$(-x + 4y)^2 = x^2 - 8xy + 16y^2$",
      "$(-2a - 3b)^2 = 4a^2 - 12ab + 9b^2$",
      "$\\left(x - \\frac{1}{2}\\right)^2 = x^2 - x + \\frac{1}{4}$"
    ],
    "answer": "④",
    "solution": "① $(x + 5)^2 = x^2 + 10x + 25$로 옳다.\n② $(3a - 2b)^2 = 9a^2 - 12ab + 4b^2$로 옳다.\n③ $(-x + 4y)^2 = x^2 - 8xy + 16y^2$로 옳다.\n④ $(-2a - 3b)^2 = (2a + 3b)^2 = 4a^2 + 12ab + 9b^2$이므로 일차항의 부호 $-12ab$가 옳지 않다.\n⑤ $\\left(x - \\frac{1}{2}\\right)^2 = x^2 - x + \\frac{1}{4}$로 옳다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 전개 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차항 부호 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(-A-B)^2 = (A+B)^2$에서 중간항 부호가 양수임을 확인한다.",
    "level": "하",
    "primaryMethod": "각 완전제곱식의 중간항 $2\\times(\\text{앞})\\times(\\text{뒤})$의 부호를 확인한다.",
    "decisiveStep": "④에서 $2(-2a)(-3b) = +12ab$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMPLETE_SQ_SIGN",
      "templateKey": null,
      "why": "완전제곱식 부호 오류 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "완전제곱식"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 전개"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "유리화와 곱셈공식 변형",
    "category": "다항식의 곱셈",
    "tags": [
      "유리화",
      "곱셈공식변형"
    ],
    "content": "$x = \\frac{2}{\\sqrt{7} - \\sqrt{5}}$, $y = \\frac{2}{\\sqrt{7} + \\sqrt{5}}$일 때, $x^2 + y^2$의 값은? [5점]",
    "choices": [
      "$20$",
      "$24$",
      "$28$",
      "$32$",
      "$48$"
    ],
    "answer": "②",
    "solution": "분모를 각각 유리화하면\n$x = \\frac{2(\\sqrt{7} + \\sqrt{5})}{7 - 5} = \\sqrt{7} + \\sqrt{5}$, $y = \\frac{2(\\sqrt{7} - \\sqrt{5})}{7 - 5} = \\sqrt{7} - \\sqrt{5}$이다.\n따라서 $x + y = 2\\sqrt{7}$, $xy = (\\sqrt{7})^2 - (\\sqrt{5})^2 = 2$이므로\n$x^2 + y^2 = (x + y)^2 - 2xy = (2\\sqrt{7})^2 - 2 \\times 2 = 28 - 4 = 24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리화와 대칭식 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x, y$를 유리화해 $x+y, xy$를 구한 뒤 $x^2+y^2$을 계산한다.",
    "level": "중",
    "primaryMethod": "합차공식으로 유리화한 후 $(x+y)^2-2xy$에 대입한다.",
    "decisiveStep": "$x+y=2\\sqrt{7}, xy=2$를 대입해 $28-4=24$를 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RAT_SYM_SQ_SUM",
      "templateKey": null,
      "why": "유리화 후 제곱의 합"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZE"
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
            "term": "제곱의합"
          }
        ],
        "method": [
          {
            "term": "유리화"
          },
          {
            "term": "곱셈공식변형"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈공식 변형과 분수식의 값",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식변형",
      "대칭식"
    ],
    "content": "$x - y = 4$, $x^2 + y^2 = 22$일 때, $\\frac{x}{y} + \\frac{y}{x}$의 값은? [5점]",
    "choices": [
      "$\\frac{22}{3}$",
      "$6$",
      "$\\frac{16}{3}$",
      "$\\frac{11}{3}$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$(x - y)^2 = x^2 - 2xy + y^2$에 주어진 값을 대입하면\n$4^2 = 22 - 2xy \\implies 2xy = 22 - 16 = 6 \\implies xy = 3$이다.\n따라서 $\\frac{x}{y} + \\frac{y}{x} = \\frac{x^2 + y^2}{xy} = \\frac{22}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 대입 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x-y$와 $x^2+y^2$으로부터 $xy$를 먼저 역산해 통분한 식에 대입한다.",
    "level": "상",
    "primaryMethod": "$(x-y)^2=x^2+y^2-2xy$에서 $xy$를 구한 뒤 통분한다.",
    "decisiveStep": "$xy=3$을 구해 $\\frac{x^2+y^2}{xy}=\\frac{22}{3}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SYM_FRAC_SUM",
      "templateKey": null,
      "why": "차와 제곱합으로 분수합 구하기"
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
          }
        ],
        "goal": [
          {
            "term": "분수식의값"
          }
        ],
        "method": [
          {
            "term": "곱셈공식변형"
          },
          {
            "term": "통분"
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
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근의 분배법칙과 유리화",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분배법칙",
      "유리화",
      "제곱근덧셈"
    ],
    "content": "[서술형 1]\n$\\sqrt{10}(\\sqrt{2} - 2\\sqrt{5}) + \\frac{12}{\\sqrt{2}} - \\sqrt{20}$을 간단히 하시오. [5점]",
    "choices": [],
    "answer": "$-4\\sqrt{2}$",
    "solution": "분배법칙과 분모의 유리화를 이용하면\n$\\sqrt{10} \\times \\sqrt{2} = \\sqrt{20} = 2\\sqrt{5}$,\n$\\sqrt{10} \\times (-2\\sqrt{5}) = -2\\sqrt{50} = -10\\sqrt{2}$,\n$\\frac{12}{\\sqrt{2}} = \\frac{12\\sqrt{2}}{2} = 6\\sqrt{2}$,\n$-\\sqrt{20} = -2\\sqrt{5}$이다.\n따라서 주어진 식 $= 2\\sqrt{5} - 10\\sqrt{2} + 6\\sqrt{2} - 2\\sqrt{5} = -4\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 혼합 계산 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분배법칙과 유리화를 모두 적용해 동류항을 정리한다.",
    "level": "하",
    "primaryMethod": "각 항을 $a\\sqrt{b}$ 꼴로 고친 뒤 $\\sqrt{5}$ 항과 $\\sqrt{2}$ 항을 따로 모은다.",
    "decisiveStep": "$2\\sqrt{5}-2\\sqrt{5}=0$으로 소거되고 $-4\\sqrt{2}$만 남는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIX_SIMP",
      "templateKey": null,
      "why": "제곱근 분배법칙과 유리화 서술"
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
            "term": "분배법칙"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "원기둥과 원뿔의 부피와 제곱근 나눗셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "원기둥",
      "원뿔",
      "부피",
      "제곱근나눗셈"
    ],
    "content": "[서술형 2]\n밑면의 반지름의 길이가 $3\\sqrt{2}\\,\\mathrm{cm}$, 높이가 $h\\,\\mathrm{cm}$인 원기둥과 밑면의 반지름의 길이가 $2\\sqrt{6}\\,\\mathrm{cm}$, 높이가 $\\sqrt{27}\\,\\mathrm{cm}$인 원뿔의 부피가 서로 같을 때, $h$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\frac{4\\sqrt{3}}{3}\\,\\mathrm{cm}$",
    "solution": "원기둥의 부피는 $\\pi \\times (3\\sqrt{2})^2 \\times h = 18\\pi h\\,(\\mathrm{cm}^3)$이다.\n원뿔의 높이는 $\\sqrt{27} = 3\\sqrt{3}\\,\\mathrm{cm}$이므로 부피는\n$\\frac{1}{3} \\times \\pi \\times (2\\sqrt{6})^2 \\times 3\\sqrt{3} = \\frac{1}{3}\\pi \\times 24 \\times 3\\sqrt{3} = 24\\sqrt{3}\\pi\\,(\\mathrm{cm}^3)$이다.\n두 입체도형의 부피가 서로 같으므로 $18\\pi h = 24\\sqrt{3}\\pi$이고,\n양변을 $18\\pi$로 나누면 $h = \\frac{24\\sqrt{3}}{18} = \\frac{4\\sqrt{3}}{3}$이다.\n따라서 구하는 높이는 $\\frac{4\\sqrt{3}}{3}\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "밑면 반지름 3√2cm, 높이 h cm인 원기둥과 반지름 2√6cm, 높이 √27cm인 원뿔 도형 작도",
      "spec": "원기둥과 원뿔을 나란히 배치하고 각 밑면 반지름과 높이를 치수선으로 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "원뿔 높이 3√3 및 등식 18πh=24√3π 표기",
      "spec": "원뿔 높이 √27=3√3 환산 표기. 면 채움 없음."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원뿔 부피의 $\\frac{1}{3}$ 계수와 제곱근 곱셈을 정확히 처리해 높이 $h$를 구한다.",
    "level": "중",
    "primaryMethod": "원기둥과 원뿔의 부피 식을 각각 세워 같다고 놓은 뒤 $h$에 대해 푼다.",
    "decisiveStep": "$18\\pi h = 24\\sqrt{3}\\pi$에서 약분해 $h=\\frac{4\\sqrt{3}}{3}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CYLINDER_CONE_H",
      "templateKey": null,
      "why": "원기둥 원뿔 부피 등식 높이 구하기"
    },
    "crossConceptKeys": [
      "CC_SOLID_VOLUME"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "원기둥"
          },
          {
            "term": "원뿔"
          }
        ],
        "goal": [
          {
            "term": "높이"
          }
        ],
        "method": [
          {
            "term": "부피공식"
          },
          {
            "term": "제곱근나눗셈"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "차의 부호를 이용한 세 실수의 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "차의부호"
    ],
    "content": "[서술형 3]\n$a = 3 - \\sqrt{2}$, $b = \\sqrt{7} - \\sqrt{2}$, $c = 3 - \\sqrt{5}$일 때, 두 실수의 차의 부호를 조사하여 $a$, $b$, $c$의 대소 관계를 부등호를 사용하여 나타내시오. [5점]",
    "choices": [],
    "answer": "$c < b < a$",
    "solution": "$a - b = (3 - \\sqrt{2}) - (\\sqrt{7} - \\sqrt{2}) = 3 - \\sqrt{7} = \\sqrt{9} - \\sqrt{7} > 0$이므로 $a > b$이다.\n$a - c = (3 - \\sqrt{2}) - (3 - \\sqrt{5}) = \\sqrt{5} - \\sqrt{2} > 0$이므로 $a > c$이다.\n이제 $b$와 $c$를 비교하면 $b - c = (\\sqrt{7} - \\sqrt{2}) - (3 - \\sqrt{5}) = (\\sqrt{7} + \\sqrt{5}) - (3 + \\sqrt{2})$이다.\n$(\\sqrt{7} + \\sqrt{5})^2 = 12 + 2\\sqrt{35} = 12 + \\sqrt{140} > 12 + 11 = 23$이고,\n$(3 + \\sqrt{2})^2 = 11 + 6\\sqrt{2} = 11 + \\sqrt{72} < 11 + 9 = 20$이므로\n$\\sqrt{7} + \\sqrt{5} > 3 + \\sqrt{2}$, 즉 $b - c > 0$이므로 $b > c$이다.\n따라서 세 수의 대소 관계는 $c < b < a$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 수의 차를 이용한 대소 판별 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차의 부호 판별과 제곱 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a-b, a-c$에 이어 $b-c$까지 차의 부호를 제곱 비교로 엄밀히 판별한다.",
    "level": "중",
    "primaryMethod": "세 쌍의 차를 계산해 공통항을 소거하고, $b-c$는 두 양수의 제곱을 비교한다.",
    "decisiveStep": "$(\\sqrt{7}+\\sqrt{5})^2 > 23 > 20 > (3+\\sqrt{2})^2$로 $b > c$를 보이는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_REAL_DIFF_ORDER",
      "templateKey": null,
      "why": "차의 부호 세 실수 대소 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "대소관계"
          }
        ],
        "method": [
          {
            "term": "차의부호"
          },
          {
            "term": "제곱비교"
          }
        ],
        "condition": []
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "소수 부분과 절댓값 기호의 결합",
    "category": "제곱근과 실수",
    "tags": [
      "소수부분",
      "절댓값",
      "기호정의"
    ],
    "content": "[서술형 4]\n실수 $x$에 대하여 $\\langle x \\rangle$를 $x$의 소수 부분이라 하고, $[x] = \\sqrt{x^2}$이라 정의할 때, $[\\langle \\sqrt{7} \\rangle - 2] + [\\langle 2\\sqrt{3} \\rangle - 1]$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$8 - \\sqrt{7} - 2\\sqrt{3}$",
    "solution": "$2 < \\sqrt{7} < 3$이므로 $\\sqrt{7}$의 정수 부분은 $2$, 소수 부분은 $\\langle \\sqrt{7} \\rangle = \\sqrt{7} - 2$이다.\n따라서 $\\langle \\sqrt{7} \\rangle - 2 = \\sqrt{7} - 4 < 0$이므로\n$[\\langle \\sqrt{7} \\rangle - 2] = |\\sqrt{7} - 4| = 4 - \\sqrt{7}$이다.\n또 $2\\sqrt{3} = \\sqrt{12}$이고 $3 < \\sqrt{12} < 4$이므로 $\\langle 2\\sqrt{3} \\rangle = 2\\sqrt{3} - 3$이다.\n따라서 $\\langle 2\\sqrt{3} \\rangle - 1 = 2\\sqrt{3} - 4 = \\sqrt{12} - \\sqrt{16} < 0$이므로\n$[\\langle 2\\sqrt{3} \\rangle - 1] = |2\\sqrt{3} - 4| = 4 - 2\\sqrt{3}$이다.\n그러므로 구하는 식의 값은 $(4 - \\sqrt{7}) + (4 - 2\\sqrt{3}) = 8 - \\sqrt{7} - 2\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기호 정의 해석 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소수 부분과 절댓값 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2\\sqrt{3}=\\sqrt{12}$의 정수 부분을 정확히 구한 뒤 두 절댓값의 부호를 모두 판별한다.",
    "level": "상",
    "primaryMethod": "$\\langle \\sqrt{7} \\rangle$과 $\\langle 2\\sqrt{3} \\rangle$을 구한 뒤 $[x]=|x|$에 대입해 음수 부호를 반전한다.",
    "decisiveStep": "$2\\sqrt{3}=\\sqrt{12}$의 소수 부분이 $2\\sqrt{3}-3$이고, $2\\sqrt{3}-4 < 0$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FRAC_ABS_SYMBOL",
      "templateKey": null,
      "why": "소수부분과 절댓값 기호 결합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "소수부분"
          },
          {
            "term": "절댓값"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "정의해석"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  }
];
