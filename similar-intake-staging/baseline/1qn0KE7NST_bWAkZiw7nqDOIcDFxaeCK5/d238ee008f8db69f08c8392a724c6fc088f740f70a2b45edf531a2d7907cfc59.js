/* 2024학년도 순천여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "24_순천여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "24_순천여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "24_순천여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/24_순천여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "generatedAt": "2026-11-28"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "다항식 $(2x+ay-3z)^2$의 전개식에서 $yz$의 계수가 $24$일 때, 상수 $a$의 값은? [3.2점]",
    "choices": [
      "$-12$",
      "$-8$",
      "$-4$",
      "$4$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$(2x+ay-3z)^2$의 전개식에서 $yz$항은 $ay$와 $-3z$를 곱한 항의 $2$배이므로\n$2\\cdot(ay)\\cdot(-3z)=-6ayz$\n$yz$의 계수가 $24$이므로 $-6a=24$에서 $a=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식을 이용한 계수 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 항의 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 제곱 전개식에서 특정 항의 계수가 주어졌을 때 미정계수를 역산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(2x+ay-3z)^2$의 전개식에서 $yz$항인 $2(ay)(-3z)=-6ayz$의 계수를 $24$와 비교한다.",
    "decisiveStep": "$-6a=24$에서 $a=-4$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$(2x+ay-3z)^2$의 전개식에서 $yz$항인 $2(ay)(-3z)=-6ayz$의 계수를 $24$와 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$yz$의 계수가 $24$일 때, 상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$2\\cdot(ay)\\cdot(-3z)=-6ayz$",
            "evidenceType": "IMPLIED",
            "justification": "세 항의 합의 제곱 공식을 적용해 yz항의 계수를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(2x+ay-3z)^2$의 전개식에서"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$yz$의 계수가 $24$일 때"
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
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "이차함수 $y=x^2+2ax+5$가 $x=3$에서 최솟값 $b$를 가질 때, 상수 $a$, $b$에 대하여 $a+b$의 값은? [3.3점]",
    "choices": [
      "$-1$",
      "$-3$",
      "$-4$",
      "$-5$",
      "$-7$"
    ],
    "answer": "⑤",
    "solution": "$y=x^2+2ax+5=(x+a)^2+5-a^2$\n$x=-a$일 때 최솟값 $5-a^2$을 가지므로\n$-a=3 \\implies a=-3$\n$b=5-(-3)^2=5-9=-4$\n따라서 $a+b=-3+(-4)=-7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 표준형 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 최솟값을 갖는 $x$의 값과 최솟값으로부터 일차항의 계수와 상수의 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "표준형 $y=(x+a)^2+5-a^2$에서 꼭짓점의 $x$좌표 $-a=3$과 최솟값 $b=5-a^2$을 구한다.",
    "decisiveStep": "$a=-3$, $b=-4$를 구해 $a+b=-7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "표준형 $y=(x+a)^2+5-a^2$에서 꼭짓점의 $x$좌표 $-a=3$과 최솟값 $b=5-a^2$을 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=x^2+2ax+5=(x+a)^2+5-a^2$",
            "evidenceType": "IMPLIED",
            "justification": "이차식을 완전제곱식으로 변형해 꼭짓점을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+2ax+5$가"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$x=3$에서 최솟값 $b$를 가질 때"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "접선 조건"
    ],
    "content": "이차함수 $y=-x^2+3x+1$의 그래프와 직선 $y=mx+5$가 접하도록 하는 모든 실수 $m$의 값의 합은? [3.4점]",
    "choices": [
      "$3$",
      "$6$",
      "$7$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "이차함수의 그래프와 직선이 접하므로 방정식\n$-x^2+3x+1=mx+5 \\implies x^2+(m-3)x+4=0$\n이 중근을 가져야 한다. 판별식 $D=0$에서\n$D=(m-3)^2-16=0 \\implies m-3=\\pm 4$\n따라서 $m=7$ 또는 $m=-1$이므로 모든 실수 $m$의 값의 합은 $7+(-1)=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 접선 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프와 직선이 접할 조건을 판별식으로 세워 가능한 모든 기울기의 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$-x^2+3x+1=mx+5$를 정리한 $x^2+(m-3)x+4=0$의 판별식 $D=0$을 푼다.",
    "decisiveStep": "$(m-3)^2-16=0$에서 $m=7$ 또는 $m=-1$을 구해 합 $6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$-x^2+3x+1=mx+5$를 정리한 $x^2+(m-3)x+4=0$의 판별식 $D=0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $m$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$에서",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+3x+1$의 그래프와 직선 $y=mx+5$가"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "접하도록 하는"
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
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "임의의 실수 $x$에 대하여 등식 $a(x-1)^2+b(x-1)+c=2x^2-3x+4$가 항상 성립할 때, 상수 $a$, $b$, $c$에 대하여 $a-b+c$의 값은? [3.4점]",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "④",
    "solution": "등식의 좌변을 $x$에 대하여 내림차순으로 정리하면\n$a(x^2-2x+1)+b(x-1)+c=ax^2+(-2a+b)x+(a-b+c)$\n우변 $2x^2-3x+4$와 계수를 비교하면\n$a=2$\n$-2a+b=-3 \\implies -4+b=-3 \\implies b=1$\n$a-b+c=4$\n따라서 $a-b+c=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식의 미정계수법 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱 $(x-1)^2$ 형태로 주어진 항등식에서 미정계수를 구해 선형결합의 값을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "좌변 $a(x-1)^2+b(x-1)+c$를 전개하거나 $x=1$ 대입 및 계수 비교로 $a, b, c$를 구한다.",
    "decisiveStep": "$a=2, b=1, c=3$을 구해 $a-b+c=4$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "좌변 $a(x-1)^2+b(x-1)+c$를 전개하거나 $x=1$ 대입 및 계수 비교로 $a, b, c$를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a-b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "우변 $2x^2-3x+4$와 계수를 비교하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $a(x-1)^2+b(x-1)+c=2x^2-3x+4$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "임의의 실수 $x$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 x에 대해 항상 성립하는 항등식 조건"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "사칙연산"
    ],
    "content": "다음 보기 중 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [3.5점]\n<보기>\nㄱ. $\\sqrt{-2}\\times\\sqrt{-8}=-4$\nㄴ. $\\dfrac{\\sqrt{-18}}{\\sqrt{-2}}=-3$\nㄷ. $\\dfrac{\\sqrt{27}}{\\sqrt{-3}}=3i$\nㄹ. $(\\sqrt{-6})^2+\\sqrt{(-6)^2}=0$",
    "choices": [
      "ㄱ, ㄹ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "ㄱ. $\\sqrt{-2}\\times\\sqrt{-8}=(\\sqrt{2}i)(\\sqrt{8}i)=\\sqrt{16}i^2=-4$ (참)\nㄴ. $\\dfrac{\\sqrt{-18}}{\\sqrt{-2}}=\\dfrac{3\\sqrt{2}i}{\\sqrt{2}i}=3\\ne -3$ (거짓)\nㄷ. $\\dfrac{\\sqrt{27}}{\\sqrt{-3}}=\\dfrac{3\\sqrt{3}}{\\sqrt{3}i}=\\dfrac{3}{i}=-3i\\ne 3i$ (거짓)\nㄹ. $(\\sqrt{-6})^2+\\sqrt{(-6)^2}=(-6)+6=0$ (참)\n따라서 옳은 것은 ㄱ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 연산 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 변형 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근의 곱셈과 나눗셈, 제곱의 성질에 대한 참·거짓을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "음수의 제곱근을 $i$를 사용하여 $\\sqrt{-a}=\\sqrt{a}i$ ($a>0$) 꼴로 고쳐 각 보기를 계산한다.",
    "decisiveStep": "ㄱ은 $-4$, ㄹ은 $0$으로 참이고 ㄴ과 ㄷ은 부호가 반대임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "음수의 제곱근을 $i$를 사용하여 $\\sqrt{-a}=\\sqrt{a}i$ ($a>0$) 꼴로 고쳐 각 보기를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "다음 보기 중 옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "$\\sqrt{-2}\\times\\sqrt{-8}=(\\sqrt{2}i)(\\sqrt{8}i)=\\sqrt{16}i^2=-4$",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근을 허수단위 i로 고쳐 계산함"
          }
        ],
        "given": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "$i=\\sqrt{-1}$"
          }
        ],
        "condition": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "$(\\sqrt{-6})^2+\\sqrt{(-6)^2}=0$"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "이차식"
    ],
    "content": "다항식 $P(x)=x^4-6x^3+7x^2+6x-8$을 인수분해하였을 때, 다음 중 $P(x)$의 인수가 아닌 것은? [3.6점]",
    "choices": [
      "$x+1$",
      "$x-2$",
      "$x-4$",
      "$x^2-1$",
      "$x+2$"
    ],
    "answer": "⑤",
    "solution": "$P(1)=1-6+7+6-8=0$, $P(-1)=1+6+7-6-8=0$이므로 $P(x)$는 $(x-1)(x+1)=x^2-1$을 인수로 갖는다.\n$P(x)$를 $x^2-1$로 나누면\n$P(x)=(x^2-1)(x^2-6x+8)=(x+1)(x-1)(x-2)(x-4)$\n따라서 $x+1, x-2, x-4, x^2-1$은 모두 $P(x)$의 인수이고, $P(-2)=16+48+28-12-8=72\\ne 0$이므로 $x+2$는 인수가 아니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차식의 인수정리 및 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 인수 대조만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식을 인수정리와 조립제법으로 인수분해한 뒤 인수가 아닌 다항식을 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(\\pm 1)=0$, $P(2)=0$을 이용해 $P(x)=(x+1)(x-1)(x-2)(x-4)$로 인수분해한다.",
    "decisiveStep": "선지 중 $P(-2)=72\\ne 0$인 $x+2$가 인수가 아님을 판별한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$P(\\pm 1)=0$, $P(2)=0$을 이용해 $P(x)=(x+1)(x-1)(x-2)(x-4)$로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$P(x)$의 인수가 아닌 것은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "$P(x)=x^4-6x^3+7x^2+6x-8$을 인수분해하였을 때",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^4-6x^3+7x^2+6x-8$을"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$P(x)$의 인수가 아닌 것은?"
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $x^2-5x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha}$과 $\\dfrac{1}{\\beta}$을 두 근으로 하고 $x^2$의 계수가 $2$인 이차방정식은 $2x^2+ax+b=0$이다. 상수 $a$, $b$에 대하여 $a+b$의 값은? [3.7점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-5x+2=0$에서 근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=2$이다.\n두 근 $\\dfrac{1}{\\alpha}$, $\\dfrac{1}{\\beta}$의 합과 곱은 각각\n$\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}=\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=\\dfrac{5}{2}$, $\\quad \\dfrac{1}{\\alpha}\\cdot\\dfrac{1}{\\beta}=\\dfrac{1}{\\alpha\\beta}=\\dfrac{1}{2}$\n따라서 $x^2$의 계수가 $2$인 이차방정식은\n$2\\left(x^2-\\dfrac{5}{2}x+\\dfrac{1}{2}\\right)=0 \\implies 2x^2-5x+1=0$\n그러므로 $a=-5$, $b=1$이고 $a+b=-5+1=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 역수를 근으로 하는 이차방정식 구성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 역수를 두 근으로 하고 최고차항 계수가 $2$인 이차방정식의 계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 $\\alpha+\\beta=5, \\alpha\\beta=2$를 구한 뒤 역수의 합과 곱을 계산한다.",
    "decisiveStep": "$2\\left(x^2-\\frac{5}{2}x+\\frac{1}{2}\\right)=2x^2-5x+1$에서 $a=-5, b=1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "근과 계수의 관계로 $\\alpha+\\beta=5, \\alpha\\beta=2$를 구한 뒤 역수의 합과 곱을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-5x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수가 $2$인 이차방정식은"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=-x^2+6x+7$에 대한 다음 <보기>의 설명 중 옳은 것만을 있는 대로 고른 것은? [3.7점]\n<보기>\nㄱ. 그래프는 위로 볼록하며 직선 $x=3$에 대하여 대칭이다.\nㄴ. $x=3$일 때 최댓값 $7$을 가지고, 최솟값은 없다.\nㄷ. 그래프의 꼭짓점을 $A$, $x$축과의 두 교점을 각각 $B$, $C$라 할 때, 삼각형 $ABC$의 넓이는 $64$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$y=-x^2+6x+7=-(x-3)^2+16$\nㄱ. $x^2$의 계수가 $-1<0$이므로 위로 볼록하고, 축의 방정식은 $x=3$이다. (참)\nㄴ. $x=3$일 때 최댓값은 $16$이다. (거짓)\nㄷ. 꼭짓점은 $A(3, 16)$이고, $-x^2+6x+7=0 \\implies (x-7)(x+1)=0$에서 $x$축과의 교점은 $(-1, 0)$, $(7, 0)$이다.\n따라서 $\\overline{BC}=7-(-1)=8$이고 높이가 $16$이므로 삼각형 $ABC$의 넓이는 $\\dfrac{1}{2}\\times 8\\times 16=64$이다. (참)\n그러므로 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 그래프의 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형과 절편 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 축, 최댓값, $x$축과의 교점으로 이루어진 삼각형의 넓이를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=-(x-3)^2+16$과 $x$축 교점 $B(-1,0), C(7,0)$을 구해 각 보기의 참·거짓을 판별한다.",
    "decisiveStep": "꼭짓점 $y$좌표 $16$과 밑변 길이 $8$을 이용해 삼각형 넓이가 $\\frac{1}{2}\\times 8\\times 16=64$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$y=-(x-3)^2+16$과 $x$축 교점 $B(-1,0), C(7,0)$을 구해 각 보기의 참·거짓을 판별한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ABC$의 넓이는 $64$이다."
          }
        ],
        "method": [
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점은 $A(3, 16)$이고",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+6x+7$에 대한"
          }
        ],
        "condition": [
          {
            "term": "대칭성",
            "src": "stem",
            "quote": "직선 $x=3$에 대하여 대칭이다."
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "복소수",
      "복소수의 뜻",
      "서로 같은 복소수"
    ],
    "content": "$0$이 아닌 두 실수 $x$, $y$가 $\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$를 만족시키고, 등식 $(x^2-3x)+(y+4)i=10-2i$가 성립할 때, $x-y$의 값은? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$-8$",
      "$-4$",
      "$0$",
      "$4$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$x, y$가 $0$이 아닌 실수이고 $\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$이므로 $x<0$, $y<0$이다.\n복소수가 서로 같을 조건에 의하여\n$x^2-3x=10 \\implies x^2-3x-10=(x-5)(x+2)=0$\n$x<0$이므로 $x=-2$이다.\n또한 $y+4=-2$에서 $y=-6$ ($y<0$ 만족)이다.\n따라서 $x-y=-2-(-6)=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 부호 조건과 복소수 상등 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정과 이차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근의 곱셈 성질로부터 두 미지수의 부호를 결정한 뒤 복소수 상등으로 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$에서 $x<0, y<0$을 얻고 실수부분과 허수부분을 각각 비교한다.",
    "decisiveStep": "$x^2-3x=10$에서 음수 근 $x=-2$를 택하고 $y=-6$과 결합해 $x-y=4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$에서 $x<0, y<0$을 얻고 실수부분과 허수부분을 각각 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x-y$의 값은?"
          }
        ],
        "method": [
          {
            "term": "실수부분",
            "src": "solution",
            "quote": "복소수가 서로 같을 조건에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "복소수 상등으로 실수부분과 허수부분을 각각 비교함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "복소수가 서로 같을 조건에 의하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 두 실수 $x$, $y$가 $\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$를 만족시키고"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "켤레복소수"
    ],
    "content": "복소수 $z=\\dfrac{a+bi}{2}$ (단, $a$, $b$는 실수, $i=\\sqrt{-1}$)에 대하여 $z+\\bar{z}=6$, $z\\bar{z}=13$이고 $b>0$일 때, $\\dfrac{z}{\\bar{z}}$의 값은? (단, $\\bar{z}$는 $z$의 켤레복소수이다.) [3.9점]",
    "choices": [
      "$\\dfrac{5-12i}{13}$",
      "$\\dfrac{13+12i}{13}$",
      "$\\dfrac{5+6i}{13}$",
      "$\\dfrac{-5+12i}{13}$",
      "$\\dfrac{5+12i}{13}$"
    ],
    "answer": "⑤",
    "solution": "$\\bar{z}=\\dfrac{a-bi}{2}$이므로\n$z+\\bar{z}=a=6$\n$z\\bar{z}=\\dfrac{a^2+b^2}{4}=\\dfrac{36+b^2}{4}=13 \\implies b^2=16$\n$b>0$이므로 $b=4$이다.\n따라서 $z=3+2i$, $\\bar{z}=3-2i$이므로\n$\\dfrac{z}{\\bar{z}}=\\dfrac{3+2i}{3-2i}=\\dfrac{(3+2i)^2}{(3-2i)(3+2i)}=\\dfrac{9+12i-4}{9+4}=\\dfrac{5+12i}{13}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 합·곱 조건과 복소수 나눗셈 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수화 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수와 켤레복소수의 합과 곱 조건에서 복소수를 결정한 뒤 나눗셈의 결과를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z+\\bar{z}=a=6$, $z\\bar{z}=\\frac{a^2+b^2}{4}=13$에서 $z=3+2i$를 구하고 분모를 실수화한다.",
    "decisiveStep": "$\\dfrac{3+2i}{3-2i}=\\dfrac{(3+2i)^2}{13}=\\dfrac{5+12i}{13}$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z+\\bar{z}=a=6$, $z\\bar{z}=\\frac{a^2+b^2}{4}=13$에서 $z=3+2i$를 구하고 분모를 실수화한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$\\dfrac{z}{\\bar{z}}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{z}$는 $z$의 켤레복소수이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{a+bi}{2}$"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$z+\\bar{z}=6$, $z\\bar{z}=13$이고 $b>0$일 때"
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "자연수 $n$에 대하여 $z_n=i^n+2i^{n+1}$ (단, $i=\\sqrt{-1}$)이라 할 때, $z_1+z_2+z_3+\\cdots+z_{50}$의 값은? [4점]",
    "choices": [
      "$-1+i$",
      "$-1-i$",
      "$-3+i$",
      "$-3-i$",
      "$3-i$"
    ],
    "answer": "④",
    "solution": "$i^1+i^2+i^3+i^4=i-1-i+1=0$이므로 임의의 자연수 $k$에 대하여\n$z_{4k-3}+z_{4k-2}+z_{4k-1}+z_{4k}=(i^1+i^2+i^3+i^4)+2(i^2+i^3+i^4+i^5)=0$\n$50=4\\times 12+2$이므로\n$z_1+z_2+\\cdots+z_{50}=z_{49}+z_{50}=z_1+z_2$\n여기서 $z_1=i+2i^2=-2+i$, $z_2=i^2+2i^3=-1-2i$이므로\n$z_1+z_2=(-2+i)+(-1-2i)=-3-i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 거듭제곱의 주기성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4개 단위 소거 후 나머지 항 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수단위 $i$의 거듭제곱의 주기성($4$주기)을 이용해 계수가 붙은 복소수열의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "연속한 $4$개 항의 합이 $0$임을 이용해 $50=4\\times 12+2$에서 앞의 $2$개 항만 남긴다.",
    "decisiveStep": "$z_1+z_2=(-2+i)+(-1-2i)=-3-i$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "연속한 $4$개 항의 합이 $0$임을 이용해 $50=4\\times 12+2$에서 앞의 $2$개 항만 남긴다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$z_1+z_2+z_3+\\cdots+z_{50}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$z_{4k-3}+z_{4k-2}+z_{4k-1}+z_{4k}=(i^1+i^2+i^3+i^4)+2(i^2+i^3+i^4+i^5)=0$",
            "evidenceType": "IMPLIED",
            "justification": "i의 거듭제곱의 4주기를 이용해 연속 4항의 합이 0임을 보임"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$에 대하여 $z_n=i^n+2i^{n+1}$"
          }
        ],
        "condition": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "$i=\\sqrt{-1}$"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "실수 $k$에 대하여 $x$에 대한 이차함수 $y=x^2-4kx+2k^2+8k-3$의 최솟값을 $f(k)$라 할 때, $f(k)$의 최댓값은? [4.1점]",
    "choices": [
      "$-3$",
      "$1$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$y=x^2-4kx+2k^2+8k-3=(x-2k)^2-2k^2+8k-3$\n$x$는 모든 실수에서 변하므로 최솟값 $f(k)$는\n$f(k)=-2k^2+8k-3=-2(k-2)^2+5$\n실수 $k$에 대하여 $(k-2)^2\\ge 0$이므로 $k=2$일 때 $f(k)$의 최댓값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 이차함수의 최솟값의 최댓값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이중 완전제곱식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $k$를 포함한 이차함수의 최솟값을 $f(k)$로 정의하고 다시 $f(k)$의 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x$에 대한 표준형에서 $f(k)=-2k^2+8k-3$을 구한 뒤 $k$에 대한 표준형으로 바꾼다.",
    "decisiveStep": "$f(k)=-2(k-2)^2+5$에서 최댓값 $5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$x$에 대한 표준형에서 $f(k)=-2k^2+8k-3$을 구한 뒤 $k$에 대한 표준형으로 바꾼다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$f(k)$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=x^2-4kx+2k^2+8k-3=(x-2k)^2-2k^2+8k-3$",
            "evidenceType": "IMPLIED",
            "justification": "x와 k에 대해 차례로 완전제곱식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4kx+2k^2+8k-3$의"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $f(k)$라 할 때"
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "두 다항식 $f(x)$, $g(x)$가 다음 조건을 만족시킨다.\n(가) 모든 실수 $x$에 대하여 $f(2x-1)=(x-2)g(x)+12$이다.\n(나) 다항식 $f(x-1)g(x-2)$를 $x-4$로 나누었을 때의 나머지가 $60$이다.\n다항식 $g(x)-x^2+3x$를 $x-2$로 나누었을 때의 나머지는? [4.2점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "③",
    "solution": "조건 (가)의 등식에 $x=2$를 대입하면\n$f(3)=0\\cdot g(2)+12=12$\n조건 (나)에서 나머지정리에 의하여 $x=4$를 대입하면\n$f(3)g(2)=60 \\implies 12g(2)=60 \\implies g(2)=5$\n따라서 $g(x)-x^2+3x$를 $x-2$로 나누었을 때의 나머지는\n$g(2)-2^2+3\\cdot 2=5-4+6=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 응용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입과 나머지정리만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식과 나머지정리를 연립해 두 다항식의 특정 함숫값을 차례로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "조건 (가)에 $x=2$를 대입해 $f(3)=12$를 구하고, 조건 (나)에 $x=4$를 대입해 $g(2)$를 구한다.",
    "decisiveStep": "$f(3)g(2)=60$에서 $g(2)=5$를 구해 $g(2)-2^2+3(2)=7$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "조건 (가)에 $x=2$를 대입해 $f(3)=12$를 구하고, 조건 (나)에 $x=4$를 대입해 $g(2)$를 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-2$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "조건 (나)에서 나머지정리에 의하여 $x=4$를 대입하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $f(x)$, $g(x)$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 $f(2x-1)=(x-2)g(x)+12$이다.",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 x에 대해 성립하는 항등식 조건"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "두 실수 $x$, $y$ ($x>y>0$)에 대하여 $x^3-y^3=98$, $x-y=2$일 때, $x^3+y^3$의 값은? [4.3점]",
    "choices": [
      "$152$",
      "$148$",
      "$144$",
      "$136$",
      "$128$"
    ],
    "answer": "①",
    "solution": "$x^3-y^3=(x-y)^3+3xy(x-y)$이므로\n$98=2^3+3xy\\cdot 2 \\implies 6xy=90 \\implies xy=15$\n$(x+y)^2=(x-y)^2+4xy=2^2+4\\cdot 15=64$\n$x>y>0$이므로 $x+y=8$이다.\n따라서 $x^3+y^3=(x+y)^3-3xy(x+y)=8^3-3\\cdot 15\\cdot 8=512-360=152$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형을 이용한 식의 값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 차와 두 수의 차로부터 곱과 합을 역산하여 세제곱의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^3-y^3=(x-y)^3+3xy(x-y)$에서 $xy=15$를 구한 뒤 $(x+y)^2=(x-y)^2+4xy$로 $x+y=8$을 구한다.",
    "decisiveStep": "$x^3+y^3=8^3-3\\cdot 15\\cdot 8=152$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^3-y^3=(x-y)^3+3xy(x-y)$에서 $xy=15$를 구한 뒤 $(x+y)^2=(x-y)^2+4xy$로 $x+y=8$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x^3+y^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^3-y^3=(x-y)^3+3xy(x-y)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차와 합 공식을 단계적으로 변형함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $x$, $y$ ($x>y>0$)에 대하여"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x^3-y^3=98$, $x-y=2$일 때"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$0\\le x\\le 3$에서 함수 $y=(x^2-2x)^2-4(x^2-2x)+5$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.4점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$t=x^2-2x=(x-1)^2-1$이라 하면 $0\\le x\\le 3$에서\n$x=1$일 때 최솟값 $-1$, $x=3$일 때 최댓값 $3^2-2\\cdot 3=3$을 가지므로 $-1\\le t\\le 3$이다.\n주어진 함수는 $y=t^2-4t+5=(t-2)^2+1$이다.\n$-1\\le t\\le 3$에서 $t=2$일 때 최솟값 $m=1$, $t=-1$일 때 최댓값 $M=(-1-2)^2+1=10$이다.\n따라서 $M-m=10-1=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 제한 구간 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 범위 산정 후 이차함수 최대·최소 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분을 치환하여 제한된 범위에서의 사차함수의 최댓값과 최솟값의 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=x^2-2x$로 치환하여 $0\\le x\\le 3$에서 $-1\\le t\\le 3$임을 구하고 $y=(t-2)^2+1$의 최대·최소를 구한다.",
    "decisiveStep": "$M=10$, $m=1$을 구해 $M-m=9$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$t=x^2-2x$로 치환하여 $0\\le x\\le 3$에서 $-1\\le t\\le 3$임을 구하고 $y=(t-2)^2+1$의 최대·최소를 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$M-m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=x^2-2x=(x-1)^2-1$이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통 이차식을 t로 치환하여 범위를 구함"
          }
        ],
        "given": [
          {
            "term": "함수",
            "src": "stem",
            "quote": "함수 $y=(x^2-2x)^2-4(x^2-2x)+5$의"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$, 최솟값을 $m$이라 할 때"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "그림과 같이 밑변의 길이가 $12$이고 높이가 $8$인 이등변삼각형 $ABC$에 내접하는 직사각형 $PQRS$에서 변 $QR$이 밑변 $BC$ 위에 놓여 있다. 직사각형 $PQRS$의 넓이가 최대일 때, 이 직사각형의 둘레의 길이는? [4.5점]",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$18$",
      "$16$"
    ],
    "answer": "①",
    "solution": "직사각형 $PQRS$의 가로 길이를 $QR=x$, 세로 길이를 $PQ=y$ ($0<x<12, 0<y<8$)라 하자.\n삼각형 $APS$와 삼각형 $ABC$는 닮음이므로\n$(8-y):8=x:12 \\implies 8-y=\\dfrac{2}{3}x \\implies y=8-\\dfrac{2}{3}x$\n직사각형의 넓이는\n$S=xy=x\\left(8-\\dfrac{2}{3}x\\right)=-\\dfrac{2}{3}x^2+8x=-\\dfrac{2}{3}(x-6)^2+24$\n따라서 $x=6$일 때 넓이가 최대이고, 이때 $y=8-\\dfrac{2}{3}\\cdot 6=4$이다.\n그러므로 직사각형의 둘레의 길이는 $2(6+4)=20$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "이등변삼각형 내부에 내접하는 직사각형 도형은 2D 함수 플롯 엔진 미지원 영역이므로 작도 명세를 기술한다.",
      "spec": "밑변 BC의 길이가 12, 높이 AH의 길이가 8인 이등변삼각형 ABC(검정 실선, 면 채움 없음) 내부에, 변 QR이 밑변 BC 위에 놓이도록 내접 직사각형 PQRS(파란색 실선, 면 채움 없음)를 그린다. 꼭짓점 라벨 A, B, C, P, Q, R, S와 밑변 길이 '12', 높이 점선 보조선 및 '8' 라벨을 표기한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 닮음비와 이차함수 표준형 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등변삼각형에 내접하는 직사각형의 넓이가 최대일 때의 둘레의 길이를 닮음과 이차함수로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "닮음비 $(8-y):8=x:12$로 세로 $y=8-\\frac{2}{3}x$를 나타내고 넓이 $S=-\\frac{2}{3}(x-6)^2+24$가 최대인 $x=6, y=4$를 구한다.",
    "decisiveStep": "넓이가 최대일 때 $x=6, y=4$이므로 둘레 $2(6+4)=20$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "닮음비 $(8-y):8=x:12$로 세로 $y=8-\\frac{2}{3}x$를 나타내고 넓이 $S=-\\frac{2}{3}(x-6)^2+24$가 최대인 $x=6, y=4$를 구한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "둘레",
            "src": "stem",
            "quote": "이 직사각형의 둘레의 길이는?"
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "solution",
            "quote": "삼각형 $APS$와 삼각형 $ABC$는 닮음이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이등변삼각형",
            "src": "stem",
            "quote": "밑변의 길이가 $12$이고 높이가 $8$인 이등변삼각형 $ABC$에"
          }
        ],
        "condition": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "내접하는 직사각형 $PQRS$에서"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "다항식 $f(x)$를 $(x-2)^2$으로 나누었을 때의 나머지가 $3x-1$이고, $x-1$로 나누었을 때의 나머지가 $5$이다. 다항식 $(x+1)f(x)$를 $(x-2)^2(x-1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(3)$의 값은? [4.6점]",
    "choices": [
      "$32$",
      "$35$",
      "$38$",
      "$41$",
      "$44$"
    ],
    "answer": "③",
    "solution": "$f(x)$를 $(x-2)^2(x-1)$로 나누었을 때의 몫을 $Q(x)$라 하면 $(x-2)^2$으로 나눈 나머지가 $3x-1$이므로\n$f(x)=(x-2)^2(x-1)Q(x)+a(x-2)^2+3x-1$\n$f(1)=5$이므로 $a(1-2)^2+3(1)-1=5 \\implies a=3$\n따라서 $f(x)=(x-2)^2(x-1)Q(x)+3x^2-9x+11$이다.\n양변에 $x+1$을 곱하면\n$(x+1)f(x)=(x+1)(x-2)^2(x-1)Q(x)+(x+1)(3x^2-9x+11)$\n여기서 $(x+1)(3x^2-9x+11)=3x^3-6x^2+2x+11$이고 $(x-2)^2(x-1)=x^3-5x^2+8x-4$이므로\n$3x^3-6x^2+2x+11=3(x^3-5x^2+8x-4)+(9x^2-22x+23)$\n따라서 $R(x)=9x^2-22x+23$이므로 $R(3)=81-66+23=38$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식으로 나눈 나머지정리 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 식 설정 및 다항식 나눗셈만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식 제곱과 일차식의 곱으로 나눈 나머지를 $(x-2)^2$에 대한 나머지 조건과 $f(1)$ 조건을 결합해 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)$의 $(x-2)^2(x-1)$로 나눈 나머지를 $a(x-2)^2+3x-1$로 두고 $f(1)=5$로 $a=3$을 구한 뒤 $(x+1)f(x)$를 나눈다.",
    "decisiveStep": "$(x+1)(3x^2-9x+11)$을 $x^3-5x^2+8x-4$로 나눈 나머지 $R(x)=9x^2-22x+23$에서 $R(3)=38$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(x)$의 $(x-2)^2(x-1)$로 나눈 나머지를 $a(x-2)^2+3x-1$로 두고 $f(1)=5$로 $a=3$을 구한 뒤 $(x+1)f(x)$를 나눈다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때, $R(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "stem",
            "quote": "$x-1$로 나누었을 때의 나머지가 $5$이다.",
            "evidenceType": "IMPLIED",
            "justification": "나머지정리와 삼차식 나눗셈의 항등식을 결합함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $(x-2)^2$으로 나누었을 때의"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $3x-1$이고"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "함수 $f(x)=|x^2-2x-8|$의 그래프와 직선 $y=-x+k$가 서로 다른 네 점에서 만나도록 하는 모든 정수 $k$의 값의 합은? [4.7점]",
    "choices": [
      "$39$",
      "$45$",
      "$48$",
      "$52$",
      "$55$"
    ],
    "answer": "②",
    "solution": "$x^2-2x-8=(x-4)(x+2)=0$이므로\n1) $x<-2$ 또는 $x>4$일 때: $f(x)=x^2-2x-8$\n$x^2-2x-8=-x+k \\implies x^2-x-(8+k)=0$\n$k>-2$이면 $x<-2$에서 실근 $1$개를 갖고, $k>4$이면 $x>4$에서도 실근 $1$개를 갖는다.\n2) $-2\\le x\\le 4$일 때: $f(x)=-x^2+2x+8$\n$-x^2+2x+8=-x+k \\implies x^2-3x+(k-8)=0$\n직선 $y=-x+k$가 점 $(4, 0)$을 지날 때 $k=4$이고, 포물선 $y=-x^2+2x+8$에 접할 때 $D=9-4(k-8)=41-4k=0 \\implies k=\\dfrac{41}{4}$이다.\n따라서 서로 다른 네 점에서 만나려면 $4<k<\\dfrac{41}{4}$이어야 하므로 정수 $k$는 $5, 6, 7, 8, 9, 10$이다.\n모든 정수 $k$의 값의 합은 $5+6+7+8+9+10=45$이다.",
    "questionPlan": {
      "status": "OK",
      "engine": "polynomial-spike-v1",
      "plotType": "2D_FUNCTION_PLOT",
      "domain": [
        -4,
        6
      ],
      "range": [
        -2,
        12
      ],
      "curves": [
        {
          "id": "f",
          "expr": "Math.abs(x*x - 2*x - 8)",
          "color": "#111111",
          "label": "y = |x^2-2x-8|"
        },
        {
          "id": "l",
          "expr": "-x + 7",
          "color": "#2563eb",
          "style": "dashed",
          "label": "y = -x+k"
        }
      ],
      "points": [
        {
          "x": -2,
          "y": 0,
          "label": "-2"
        },
        {
          "x": 4,
          "y": 0,
          "label": "4"
        }
      ]
    },
    "solutionPlan": {
      "status": "OK",
      "engine": "piecewise-polynomial-spike-v1",
      "plotType": "2D_FUNCTION_PLOT",
      "domain": [
        -4,
        6
      ],
      "range": [
        -2,
        12
      ],
      "curves": [
        {
          "id": "f_out1",
          "expr": "x*x - 2*x - 8",
          "domain": [
            -4,
            -2
          ],
          "color": "#111111"
        },
        {
          "id": "f_in",
          "expr": "-x*x + 2*x + 8",
          "domain": [
            -2,
            4
          ],
          "color": "#111111"
        },
        {
          "id": "f_out2",
          "expr": "x*x - 2*x - 8",
          "domain": [
            4,
            6
          ],
          "color": "#111111"
        },
        {
          "id": "l_low",
          "expr": "-x + 4",
          "color": "#dc2626",
          "style": "dashed",
          "label": "k=4"
        },
        {
          "id": "l_high",
          "expr": "-x + 10.25",
          "color": "#2563eb",
          "style": "dashed",
          "label": "k=41/4"
        }
      ],
      "points": [
        {
          "x": -2,
          "y": 0,
          "label": "(-2,0)"
        },
        {
          "x": 4,
          "y": 0,
          "label": "(4,0)"
        },
        {
          "x": 1.5,
          "y": 8.75,
          "label": "접점"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값이 포함된 이차함수와 기울기가 $-1$인 직선의 교점이 $4$개가 되는 경계를 구간별로 정밀 판정하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "직선이 $(4, 0)$을 지날 때($k=4$)와 위로 볼록한 구간 $y=-x^2+2x+8$에 접할 때($k=\\frac{41}{4}$) 사이를 구한다.",
    "decisiveStep": "$4<k<\\frac{41}{4}$를 만족하는 정수 $k=5, 6, 7, 8, 9, 10$의 합 $45$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "직선이 $(4, 0)$을 지날 때($k=4$)와 위로 볼록한 구간 $y=-x^2+2x+8$에 접할 때($k=\\frac{41}{4}$) 사이를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 정수 $k$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "포물선 $y=-x^2+2x+8$에 접할 때",
            "evidenceType": "IMPLIED",
            "justification": "접선 조건을 판별식 D=0으로 구해 경계를 설정함"
          }
        ],
        "given": [
          {
            "term": "함수",
            "src": "stem",
            "quote": "함수 $f(x)=|x^2-2x-8|$의 그래프와 직선 $y=-x+k$가"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 네 점에서 만나도록 하는",
            "evidenceType": "IMPLIED",
            "justification": "그래프와 직선의 교점이 4개인 조건"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$1\\le x\\le 4$에서 이차함수 $y=(x-a)^2+b$의 최솟값이 $3$일 때, 두 실수 $a$, $b$에 대하여 $b-a$의 최댓값은? [4.8점]",
    "choices": [
      "$2$",
      "$\\dfrac{17}{8}$",
      "$\\dfrac{9}{4}$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "③",
    "solution": "1) $a<1$일 때: 구간 $[1, 4]$에서 $x=1$일 때 최솟값을 가지므로\n$(1-a)^2+b=3 \\implies b=3-(a-1)^2$\n$b-a=-a^2+2a+2-a=-a^2+a+2=-\\left(a-\\dfrac{1}{2}\\right)^2+\\dfrac{9}{4}$\n$a=\\dfrac{1}{2}<1$에서 최댓값은 $\\dfrac{9}{4}$이다.\n2) $1\\le a\\le 4$일 때: $x=a$에서 최솟값 $b=3$을 가지므로\n$b-a=3-a \\le 3-1=2$\n3) $a>4$일 때: $x=4$에서 최솟값을 가지므로 $(4-a)^2+b=3 \\implies b=3-(a-4)^2$\n$b-a=-a^2+7a-13=-\\left(a-\\dfrac{7}{2}\\right)^2-\\dfrac{3}{4}<0$\n따라서 $b-a$의 최댓값은 $\\dfrac{9}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "축의 위치 분류를 통한 이차함수 최솟값 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 구간 경우 나누기 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간 $[1, 4]$와 축 $x=a$의 위치 관계를 $3$개 구간으로 나누어 최솟값 조건을 식으로 세운 뒤 $b-a$의 최댓값을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$a<1$, $1\\le a\\le 4$, $a>4$로 나누어 $b-a$를 $a$의 함수로 표현하고 최댓값을 비교한다.",
    "decisiveStep": "$a<1$일 때 $b-a=-\\left(a-\\frac{1}{2}\\right)^2+\\frac{9}{4}$에서 전체 최댓값 $\\frac{9}{4}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$a<1$, $1\\le a\\le 4$, $a>4$로 나누어 $b-a$를 $a$의 함수로 표현하고 최댓값을 비교한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$b-a$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "1) $a<1$일 때",
            "evidenceType": "IMPLIED",
            "justification": "축 x=a와 구간 [1, 4]의 위치 관계로 경우를 나눔"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=(x-a)^2+b$의"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $3$일 때"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "인수 판정"
    ],
    "content": "삼차다항식 $P(x)$와 일차다항식 $Q(x)$가 다음 조건을 만족시킬 때, $P(2)-Q(3)$의 값은? (단, $Q(0)>0$) [4.9점]\n<조건>\n(가) $P(x)Q(x)$는 $(x^2-3x+3)(x-1)$로 나누어떨어진다.\n(나) 모든 실수 $x$에 대하여 $P(x)+\\{Q(x)\\}^2=x^3-3x^2+10x+1$이다.",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "조건 (나)에서 $P(x)$의 최고차항은 $x^3$이다.\n$x^2-3x+3$은 실수 계수 일차식의 곱으로 인수분해되지 않으므로 조건 (가)에서 $P(x)$는 $x^2-3x+3$으로 나누어떨어진다.\n만약 $Q(x)$가 $x-1$로 나누어떨어진다면 $Q(x)=c(x-1)$ ($c\\ne 0$), $P(x)=(x^2-3x+3)(x+k)$라 둘 수 있다.\n$P(x)+\\{Q(x)\\}^2=x^3+(k-3+c^2)x^2+(3-3k-2c^2)x+(3k+c^2)=x^3-3x^2+10x+1$\n계수 비교에서 $k=-c^2$, $3+3c^2-2c^2=10 \\implies c^2=7, k=-7$인데 상수항이 $3(-7)+7=-14\\ne 1$로 모순이다.\n따라서 $P(x)$가 $(x^2-3x+3)(x-1)$로 나누어떨어져야 하므로\n$P(x)=(x^2-3x+3)(x-1)=x^3-4x^2+6x-3$\n조건 (나)에서 $\\{Q(x)\\}^2=(x^3-3x^2+10x+1)-(x^3-4x^2+6x-3)=x^2+4x+4=(x+2)^2$\n$Q(0)>0$이므로 $Q(x)=x+2$이다.\n따라서 $P(2)-Q(3)=(4-6+3)(2-1)-(3+2)=1-5=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈과 항등식 추론 고난도 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "모순 배제와 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기약이차식의 인수정리와 다항식의 항등식을 결합해 삼차다항식 $P(x)$와 일차다항식 $Q(x)$를 유일하게 결정하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$Q(x)$가 $x-1$을 인수로 가질 수 없음을 상수항 모순으로 배제해 $P(x)=(x^2-3x+3)(x-1)$임을 확정한다.",
    "decisiveStep": "$\\{Q(x)\\}^2=(x+2)^2$과 $Q(0)>0$에서 $Q(x)=x+2$를 얻어 $P(2)-Q(3)=-4$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$Q(x)$가 $x-1$을 인수로 가질 수 없음을 상수항 모순으로 배제해 $P(x)=(x^2-3x+3)(x-1)$임을 확정한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$P(2)-Q(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$P(x)$가 $(x^2-3x+3)(x-1)$로 나누어떨어져야 하므로",
            "evidenceType": "IMPLIED",
            "justification": "인수 배분 경우를 따져 유일한 다항식 인수를 확정함"
          }
        ],
        "given": [
          {
            "term": "삼차식",
            "src": "stem",
            "quote": "삼차다항식 $P(x)$와 일차다항식 $Q(x)$가"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$(x^2-3x+3)(x-1)$로 나누어떨어진다."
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "$x$에 대한 이차방정식 $(m-1)x^2+2(m+1)x+m+4=0$이 중근을 갖도록 하는 실수 $m$의 값과 그때의 중근을 구하는 과정 및 정답을 바르게 서술하시오. [6점]",
    "choices": [],
    "answer": "$m=5$, 중근 $-\\dfrac{3}{2}$",
    "solution": "$x$에 대한 이차방정식이므로 $x^2$의 계수 $m-1\\ne 0$, 즉 $m\\ne 1$이다.\n중근을 가지려면 판별식 $D=0$이어야 하므로\n$\\dfrac{D}{4}=(m+1)^2-(m-1)(m+4)=0$\n$(m^2+2m+1)-(m^2+3m-4)=-m+5=0 \\implies m=5$ ($m\\ne 1$ 만족)\n$m=5$를 주어진 방정식에 대입하면\n$4x^2+12x+9=0 \\implies (2x+3)^2=0$\n따라서 실수 $m$의 값은 $5$이고, 그때의 중근은 $-\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 중근 조건 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차항 계수 조건과 판별식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항의 계수에 미지수가 포함된 이차방정식이 중근을 가질 조건을 판별하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "이차항의 계수 $m-1\\ne 0$ 조건 하에 짝수 판별식 $\\frac{D}{4}=0$을 풀어 $m=5$를 구한다.",
    "decisiveStep": "$m=5$를 대입한 $4x^2+12x+9=(2x+3)^2=0$에서 중근 $-\\frac{3}{2}$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "이차항의 계수 $m-1\\ne 0$ 조건 하에 짝수 판별식 $\\frac{D}{4}=0$을 풀어 $m=5$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "실수 $m$의 값과 그때의 중근을 구하는"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 하므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $(m-1)x^2+2(m+1)x+m+4=0$이"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 갖도록 하는"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=x^2-kx+2$의 그래프와 직선 $y=2x-k$가 서로 다른 두 점에서 만나고, 두 교점의 $x$좌표의 차가 $2\\sqrt{3}$일 때, 모든 실수 $k$의 값을 구하는 과정과 정답을 바르게 서술하시오. [7점]",
    "choices": [],
    "answer": "$k=\\pm 4$",
    "solution": "두 교점의 $x$좌표를 $\\alpha, \\beta$라 하면 $\\alpha, \\beta$는 이차방정식\n$x^2-kx+2=2x-k \\implies x^2-(k+2)x+(k+2)=0$\n의 서로 다른 두 실근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=k+2$, $\\alpha\\beta=k+2$이다.\n두 교점의 $x$좌표의 차가 $2\\sqrt{3}$이므로\n$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=(k+2)^2-4(k+2)=12$\n$(k+2)^2-4(k+2)-12=0 \\implies (k+2-6)(k+2+2)=0$\n$(k-4)(k+4)=0 \\implies k=4$ 또는 $k=-4$\n두 값 모두 $D=(k+2)^2-4(k+2)=12>0$을 만족시키므로 구하는 모든 실수 $k$의 값은 $\\pm 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 교점 거리 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 두 교점의 $x$좌표의 차가 주어졌을 때 근과 계수의 관계로 미지수를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "연립방정식 $x^2-(k+2)x+(k+2)=0$의 두 근 $\\alpha, \\beta$에 대해 $(\\alpha-\\beta)^2=12$를 푼다.",
    "decisiveStep": "$(k+2)^2-4(k+2)-12=0$을 인수분해하여 $k=\\pm 4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "연립방정식 $x^2-(k+2)x+(k+2)=0$의 두 근 $\\alpha, \\beta$에 대해 $(\\alpha-\\beta)^2=12$를 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "모든 실수 $k$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=k+2$, $\\alpha\\beta=k+2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-kx+2$의 그래프와 직선 $y=2x-k$가"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "stem",
            "quote": "두 교점의 $x$좌표의 차가 $2\\sqrt{3}$일 때"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "이차함수 $f(x)$가 다음 조건을 만족시킨다.\n(가) $f(4)=0$\n(나) 모든 실수 $x$에 대하여 $f(x)\\ge f(1)$이다.\n$f(2)=k$라 할 때, $x$에 대한 방정식 $f(x)=kx-2$의 두 실근의 곱이 $-5$일 때, 실수 $k$의 값을 구하는 과정과 정답을 바르게 서술하시오. [7점]",
    "choices": [],
    "answer": "$-\\dfrac{16}{3}$",
    "solution": "조건 (나)에서 이차함수 $f(x)$는 $x=1$에서 최솟값을 가지므로 그래프는 아래로 볼록하고 축의 방정식은 $x=1$이다.\n조건 (가)에서 $f(4)=0$이므로 축 $x=1$에 대한 대칭성에 의하여 $f(-2)=0$이다.\n따라서 $f(x)=a(x-4)(x+2)=a(x^2-2x-8)$ ($a>0$)라 둘 수 있다.\n$f(2)=k$이므로 $k=a(2-4)(2+2)=-8a$이다.\n방정식 $f(x)=kx-2$에 대입하면\n$a(x^2-2x-8)=-8ax-2 \\implies ax^2+6ax-8a+2=0$\n이 이차방정식의 두 실근의 곱이 $-5$이므로 근과 계수의 관계에 의하여\n$\\dfrac{-8a+2}{a}=-5 \\implies -8a+2=-5a \\implies 3a=2 \\implies a=\\dfrac{2}{3}$\n$a=\\dfrac{2}{3}>0$일 때 판별식 $\\dfrac{D}{4}=9a^2-a(-8a+2)=17a^2-2a=\\dfrac{68}{9}-\\dfrac{4}{3}>0$이므로 서로 다른 두 실근을 갖는다.\n따라서 $k=-8\\cdot\\dfrac{2}{3}=-\\dfrac{16}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 대칭성과 이차방정식 근과 계수의 관계 결합 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 식 작성 및 근과 계수의 관계 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 최솟값 조건과 대칭성을 이용해 식을 세운 뒤 직선과의 방정식의 두 실근의 곱으로 계수를 결정하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "축 $x=1$과 $f(4)=0$에서 $f(x)=a(x-4)(x+2)$ ($a>0$)를 세우고 $k=-8a$로 방정식 $f(x)=kx-2$의 근의 곱을 적용한다.",
    "decisiveStep": "$\\dfrac{-8a+2}{a}=-5$에서 $a=\\dfrac{2}{3}$를 구해 $k=-\\dfrac{16}{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "축 $x=1$과 $f(4)=0$에서 $f(x)=a(x-4)(x+2)$ ($a>0$)를 세우고 $k=-8a$로 방정식 $f(x)=kx-2$의 근의 곱을 적용한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "24_순천여고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "축 $x=1$에 대한 대칭성에 의하여 $f(-2)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차함수의 축 대칭성으로 나머지 x절편을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$가"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 실근의 곱이 $-5$일 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
