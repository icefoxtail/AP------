/* 2022학년도 순천여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "22_순천여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "22_순천여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "22_순천여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/22_순천여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "generatedAt": "2026-12-02"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "다항식의 덧셈과 뺄셈",
      "다항식의 덧셈·뺄셈"
    ],
    "content": "두 다항식 $A=x^2+3xy-2y^2$, $B=3x^2-3xy+3y^2$에 대하여 $3A-2X=B+X$를 만족시키는 다항식 $X=ax^2+bxy+cy^2$일 때, $a-b+c$의 값은? (단, $a$, $b$, $c$는 상수이다.) [3.6점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$-3$",
      "$-5$",
      "$-7$"
    ],
    "answer": "⑤",
    "solution": "$3A-2X=B+X$를 정리하면 $3X=3A-B$이다.\n$3A-B=(3x^2+9xy-6y^2)-(3x^2-3xy+3y^2)=12xy-9y^2$이므로 $X=4xy-3y^2$이다.\n따라서 $a=0, b=4, c=-3$이므로 $a-b+c=0-4-3=-7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 일차방정식에서 $X$를 구하고 각 항의 계수를 부호에 맞게 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$3A-2X=B+X$를 $3X=3A-B$로 정리해 $X$를 구한다.",
    "decisiveStep": "$X=4xy-3y^2$에서 $a=0, b=4, c=-3$을 구해 $a-b+c=-7$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$3A-2X=B+X$를 $3X=3A-B$로 정리해 $X$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=x^2+3xy-2y^2$,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a-b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "다항식 $X=ax^2+bxy+cy^2$일 때,",
            "evidenceType": "IMPLIED",
            "justification": "등식을 $X$에 대해 정리한 뒤 동류항의 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "(단, $a$, $b$, $c$는 상수이다.)"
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
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "다항식 $P(x)=x^3+ax^2-5x+6$이 $x-2$로 나누어떨어질 때, $P(x)$를 $x+1$로 나누었을 때의 나머지는? (단, $a$는 상수이다.) [3.6점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$P(x)$가 $x-2$로 나누어떨어지므로 인수정리에 의해 $P(2)=8+4a-10+6=4a+4=0 \\implies a=-1$이다.\n따라서 $P(x)=x^3-x^2-5x+6$이고, $x+1$로 나누었을 때의 나머지는\n$P(-1)=(-1)^3-(-1)^2-5(-1)+6=-1-1+5+6=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 나머지정리를 연속 적용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 상수 $a$를 먼저 결정한 뒤 다른 일차식으로 나눈 나머지를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$P(2)=0$으로 $a$를 구한 뒤 나머지정리로 $P(-1)$을 계산한다.",
    "decisiveStep": "$a=-1$을 구해 $P(-1)=-1-1+5+6=9$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$P(2)=0$으로 $a$를 구한 뒤 나머지정리로 $P(-1)$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+ax^2-5x+6$이"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+1$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "(단, $a$는 상수이다.)"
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "등식 $a(x-1)+b(x+2)=4x+5$가 $x$에 대한 항등식이 되도록 하는 상수 $a$, $b$에 대하여 $ab$의 값은? [3.7점]",
    "choices": [
      "$-3$",
      "$0$",
      "$1$",
      "$3$",
      "$6$"
    ],
    "answer": "④",
    "solution": "좌변을 $x$에 대하여 내림차순으로 정리하면 $(a+b)x+(-a+2b)=4x+5$이다.\n양변의 계수를 비교하면 $a+b=4$, $-a+2b=5$이다.\n두 식을 더하면 $3b=9 \\implies b=3$, $a=1$이므로 $ab=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식의 미정계수법 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수비교와 연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식의 좌변을 $x$에 대해 정리한 뒤 계수비교법으로 연립방정식을 푸는 문항이다.",
    "level": "하",
    "primaryMethod": "$(a+b)x+(-a+2b)=4x+5$에서 계수를 비교해 $a, b$를 구한다.",
    "decisiveStep": "$a=1, b=3$을 구해 $ab=3$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$(a+b)x+(-a+2b)=4x+5$에서 계수를 비교해 $a, b$를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식이 되도록 하는"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "양변의 계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "내림차순 정리 후 동류항의 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$, $b$에 대하여"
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "등식 $\\dfrac{x}{1+i}+\\dfrac{y}{1-i}=3+i$를 만족시키는 실수 $x$, $y$에 대하여 $xy$의 값은? (단, $i=\\sqrt{-1}$) [3.7점]",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "좌변을 통분하여 정리하면\n$\\dfrac{x(1-i)+y(1+i)}{(1+i)(1-i)}=\\dfrac{x+y}{2}+\\dfrac{y-x}{2}i=3+i$이다.\n$x, y$가 실수이므로 $\\dfrac{x+y}{2}=3 \\implies x+y=6$, $\\dfrac{y-x}{2}=1 \\implies y-x=2$이다.\n두 식을 연립하면 $x=2$, $y=4$이므로 $xy=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 나눗셈과 서로 같을 조건을 적용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 분수식 복소수를 통분해 실수부분과 허수부분을 분리하고 복소수 상등 조건을 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "좌변을 통분해 $\\dfrac{x+y}{2}+\\dfrac{y-x}{2}i=3+i$로 정리한다.",
    "decisiveStep": "$x+y=6, y-x=2$에서 $x=2, y=4$를 구해 $xy=8$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "좌변을 통분해 $\\dfrac{x+y}{2}+\\dfrac{y-x}{2}i=3+i$로 정리한다."
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $\\dfrac{x}{1+i}+\\dfrac{y}{1-i}=3+i$를 만족시키는"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$xy$의 값은?"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "등식 $\\dfrac{x}{1+i}+\\dfrac{y}{1-i}=3+i$를 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "분모를 실수화·통분해 실수부분과 허수부분을 비교함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$, $y$에 대하여"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
      "근의 합·곱"
    ],
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha-1}+\\dfrac{\\alpha}{\\beta-1}$의 값은? [3.8점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의해 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n통분하면 $\\dfrac{\\beta(\\beta-1)+\\alpha(\\alpha-1)}{(\\alpha-1)(\\beta-1)}=\\dfrac{(\\alpha^2+\\beta^2)-(\\alpha+\\beta)}{\\alpha\\beta-(\\alpha+\\beta)+1}$이다.\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=16-4=12$이므로 구하는 값은 $\\dfrac{12-4}{2-4+1}=\\dfrac{8}{-1}=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계를 이용한 대칭식 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계를 이용해 대칭 분수식의 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 식을 통분해 $\\alpha+\\beta=4$, $\\alpha\\beta=2$로 표현한다.",
    "decisiveStep": "$\\dfrac{(\\alpha^2+\\beta^2)-(\\alpha+\\beta)}{\\alpha\\beta-(\\alpha+\\beta)+1}=\\dfrac{12-4}{-1}=-8$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "주어진 식을 통분해 $\\alpha+\\beta=4$, $\\alpha\\beta=2$로 표현한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\dfrac{\\beta}{\\alpha-1}+\\dfrac{\\alpha}{\\beta-1}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 근을 $\\alpha$, $\\beta$라 할 때,"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "다항식 $(x-2)(x-1)(x+2)(x+3)+k$가 $x$에 대한 이차식의 제곱으로 인수분해되도록 하는 상수 $k$의 값은? [3.8점]",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": "①",
    "solution": "$\\{(x-2)(x+3)\\}\\{(x-1)(x+2)\\}+k=(x^2+x-6)(x^2+x-2)+k$이다.\n$t=x^2+x$라 놓으면 $(t-6)(t-2)+k=t^2-8t+12+k=(t-4)^2-4+k$이다.\n이 식이 이차식 $(x^2+x-4)^2$으로 인수분해되려면 $-4+k=0$, 즉 $k=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용해 완전제곱식 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝짓기와 치환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱을 일차항 계수가 같도록 짝지어 치환한 뒤 완전제곱식 조건을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\{(x-2)(x+3)\\}\\{(x-1)(x+2)\\}+k$로 묶어 $t=x^2+x$로 치환한다.",
    "decisiveStep": "$(t-6)(t-2)+k=(t-4)^2-4+k$에서 $k=4$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$\\{(x-2)(x+3)\\}\\{(x-1)(x+2)\\}+k$로 묶어 $t=x^2+x$로 치환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x-2)(x-1)(x+2)(x+3)+k$가"
          }
        ],
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "라 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "공통부분 $x^2+x$를 치환해 완전제곱식으로 정리함"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "이차식의 제곱으로 인수분해되도록 하는"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "켤레복소수"
    ],
    "content": "$0$이 아닌 복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? [3.9점]\n<보기>\nㄱ. $z\\overline{z}$는 항상 양의 실수이다.\nㄴ. $z^2+\\overline{z}^2=0$이면 $z$는 순허수이다.\nㄷ. $\\dfrac{z}{\\overline{z}}+\\dfrac{\\overline{z}}{z}$는 실수이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$z=a+bi$ ($a, b$는 실수, $a^2+b^2\\neq 0$)라 하자.\nㄱ. $z\\overline{z}=a^2+b^2>0$이므로 항상 양의 실수이다. (참)\nㄴ. $z=1+i$일 때 $z^2=2i, \\overline{z}^2=-2i$이므로 $z^2+\\overline{z}^2=0$이지만 $z$는 순허수가 아니다. (거짓)\nㄷ. $\\overline{\\left(\\dfrac{z}{\\overline{z}}+\\dfrac{\\overline{z}}{z}\\right)}=\\dfrac{\\overline{z}}{z}+\\dfrac{z}{\\overline{z}}$로 자기 자신과 같으므로 실수이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수와 켤레복소수의 성질을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레 성질과 반례 제시만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수와 켤레복소수의 대칭식 실수 여부 및 $z=1+i$ 반례를 판별하는 <보기> 문항이다.",
    "level": "중",
    "primaryMethod": "켤레복소수를 취했을 때 자기 자신이 되는 성질과 $z=1+i$ 반례로 참·거짓을 가린다.",
    "decisiveStep": "ㄱ과 ㄷ은 실수이고 ㄴ은 $z=1+i$일 때 반례가 됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "켤레복소수를 취했을 때 자기 자신이 되는 성질과 $z=1+i$ 반례로 참·거짓을 가린다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$0$이 아닌 복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "반례",
            "src": "solution",
            "quote": "이지만 $z$는 순허수가 아니다.",
            "evidenceType": "IMPLIED",
            "justification": "$z=1+i$ 반례와 켤레복소수의 실수 판정 성질을 적용함"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "그 켤레복소수 $\\overline{z}$에 대하여"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "이차함수 $y=x^2+kx+6$의 그래프와 직선 $y=3x-3$의 그래프가 접하도록 하는 모든 실수 $k$의 값의 곱은? [3.9점]",
    "choices": [
      "$-27$",
      "$-9$",
      "$6$",
      "$9$",
      "$27$"
    ],
    "answer": "①",
    "solution": "$x^2+kx+6=3x-3$에서 $x^2+(k-3)x+9=0$이다.\n두 그래프가 접하므로 판별식 $D=(k-3)^2-36=k^2-6k-27=0$이다.\n$(k-9)(k+3)=0$에서 두 실수 $k=9, -3$이므로 곱은 $-27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 접선 조건을 판별식으로 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선이 접할 조건을 판별식 $D=0$으로 세워 가능한 $k$의 곱을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2+(k-3)x+9=0$의 판별식 $D=0$을 풀어 모든 실수 $k$의 곱을 구한다.",
    "decisiveStep": "$k^2-6k-27=0$에서 근과 계수의 관계로 곱 $-27$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2+(k-3)x+9=0$의 판별식 $D=0$을 풀어 모든 실수 $k$의 곱을 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+kx+6$의 그래프와"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(k-3)^2-36=k^2-6k-27=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "그래프가 접하도록 하는"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "여러 가지 부등식",
      "연립일차부등식",
      "해의 범위"
    ],
    "content": "연립부등식 $\\begin{cases} 2x-3<4x+2 \\\\ x-a\\le 0 \\end{cases}$을 만족시키는 모든 정수 $x$의 합이 $3$이 되도록 하는 실수 $a$의 값의 범위가 $m\\le a<n$일 때, $m+n$의 값은? [4점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "첫째 부등식에서 $2x>-5 \\implies x>-\\dfrac{5}{2}$이고 둘째 부등식에서 $x\\le a$이므로 $-2.5<x\\le a$이다.\n$-2.5$보다 큰 정수 $-2, -1, 0, 1, 2, 3$의 합이 $3$이므로 부등식을 만족시키는 가장 큰 정수가 $3$이어야 한다.\n따라서 $3\\le a<4$이고 $m=3, n=4$이므로 $m+n=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식의 정수 해 합 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 해와 정수 나열만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립일차부등식을 만족시키는 정수 해의 합 조건으로부터 미지수 $a$의 경계 범위를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$-2.5<x\\le a$에서 정수를 $-2$부터 차례로 더해 합이 $3$이 되는 마지막 정수를 찾는다.",
    "decisiveStep": "$-2+(-1)+0+1+2+3=3$이므로 $3\\le a<4$, $m+n=7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "$-2.5<x\\le a$에서 정수를 $-2$부터 차례로 더해 합이 $3$이 되는 마지막 정수를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $\\begin{cases} 2x-3<4x+2 \\\\ x-a\\le 0 \\end{cases}$을 만족시키는"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$m+n$의 값은?"
          }
        ],
        "method": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $x$의 합이 $3$이 되도록 하는",
            "evidenceType": "IMPLIED",
            "justification": "하한 $-2.5$부터 정수를 차례로 더해 경계 $3\\le a<4$를 결정함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 $a$의 값의 범위가 $m\\le a<n$일 때,"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "삼각형 $\\mathrm{ABC}$의 세 변의 길이 $a$, $b$, $c$ 사이에 등식 $b^3+b^2c+bc^2+c^3-a^2b-a^2c=0$이 성립할 때, 삼각형 $\\mathrm{ABC}$는 어떤 삼각형인가? [4점]",
    "choices": [
      "$a=b$인 이등변삼각형",
      "빗변의 길이가 $a$인 직각삼각형",
      "빗변의 길이가 $c$인 직각삼각형",
      "$b=c$인 이등변삼각형",
      "정삼각형"
    ],
    "answer": "②",
    "solution": "주어진 식을 인수분해하면\n$b^2(b+c)+c^2(b+c)-a^2(b+c)=(b+c)(b^2+c^2-a^2)=0$이다.\n삼각형의 세 변의 길이는 양수이므로 $b+c>0$이고, 따라서 $b^2+c^2-a^2=0$, 즉 $a^2=b^2+c^2$이다.\n그러므로 빗변의 길이가 $a$인 직각삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 변 길이 다항식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통인수 묶기와 피타고라스 정리 판별만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 세 변의 길이 관계식을 공통인수 $(b+c)$로 묶어 직각삼각형을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$b^2(b+c)+c^2(b+c)-a^2(b+c)=0$을 $(b+c)(b^2+c^2-a^2)=0$으로 인수분해한다.",
    "decisiveStep": "$b+c>0$이므로 $a^2=b^2+c^2$, 즉 빗변이 $a$인 직각삼각형임을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$b^2(b+c)+c^2(b+c)-a^2(b+c)=0$을 $(b+c)(b^2+c^2-a^2)=0$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $\\mathrm{ABC}$의 세 변의 길이 $a$, $b$, $c$ 사이에"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "삼각형 $\\mathrm{ABC}$는 어떤 삼각형인가?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "주어진 식을 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "빗변의 길이가 $a$인 직각삼각형이다.",
            "evidenceType": "NAMED"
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
    "wide": true,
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
    "content": "$0\\le x\\le 3$에서 이차함수 $y=x^2-4x+k$의 최댓값이 $7$일 때, 이 구간에서의 최솟값은? (단, $k$는 상수이다.) [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$y=x^2-4x+k=(x-2)^2+k-4$이다.\n구간 $0\\le x\\le 3$에서 축 $x=2$로부터 가장 먼 점은 $x=0$이므로 최댓값은 $x=0$일 때 $k=7$이다.\n따라서 최솟값은 꼭짓점 $x=2$일 때 $k-4=7-4=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간에서 이차함수 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 대칭성 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 아래로 볼록한 이차함수의 최댓값으로 $k$를 구한 뒤 최솟값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=(x-2)^2+k-4$에서 축 $x=2$와 경계 $x=0, 3$의 거리를 비교한다.",
    "decisiveStep": "$x=0$에서 최댓값 $k=7$을 구해 꼭짓점 최솟값 $k-4=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=(x-2)^2+k-4$에서 축 $x=2$와 경계 $x=0, 3$의 거리를 비교한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+k$의"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "이 구간에서의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=(x-2)^2+k-4$이다.",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 고쳐 축과의 거리를 비교함"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값이 $7$일 때,"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "인수분해형"
    ],
    "content": "삼차방정식 $x^3+ax^2+bx-15=0$의 한 근이 $2-i$일 때, 실수 $a$, $b$에 대하여 $b-a$의 값은? (단, $i=\\sqrt{-1}$) [4점]",
    "choices": [
      "$28$",
      "$24$",
      "$20$",
      "$14$",
      "$10$"
    ],
    "answer": "②",
    "solution": "계수가 실수이므로 $2-i$가 근이면 $2+i$도 근이고, 나머지 한 실근을 $\\gamma$라 하자.\n세 근의 곱은 $(2-i)(2+i)\\gamma=5\\gamma=15$이므로 $\\gamma=3$이다.\n따라서 $(x-3)(x^2-4x+5)=x^3-7x^2+17x-15=0$이므로 $a=-7$, $b=17$이다.\n그러므로 $b-a=17-(-7)=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 켤레근과 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 근의 곱과 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실계수 삼차방정식의 켤레근 성질과 세 근의 곱을 이용해 나머지 실근을 찾고 계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "한 근이 $2-i$이므로 다른 한 근 $2+i$와 실근 $\\gamma$의 곱이 $15$임을 이용해 $\\gamma=3$을 구한다.",
    "decisiveStep": "$(x-3)(x^2-4x+5)=x^3-7x^2+17x-15$에서 $a=-7, b=17$, $b-a=24$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "한 근이 $2-i$이므로 다른 한 근 $2+i$와 실근 $\\gamma$의 곱이 $15$임을 이용해 $\\gamma=3$을 구한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3+ax^2+bx-15=0$의 한 근이 $2-i$일 때,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$b-a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "세 근의 곱은 $(2-i)(2+i)\\gamma=5\\gamma=15$이므로",
            "evidenceType": "IMPLIED",
            "justification": "삼차방정식의 근과 계수의 관계로 나머지 실근을 구함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$, $b$에 대하여"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "자연수 $n$에 대하여 $f(n)=i^n-\\dfrac{1}{i^{n+1}}$이라 할 때, $f(1)+f(2)+f(3)+\\cdots+f(53)$의 값은? (단, $i=\\sqrt{-1}$) [4.1점]",
    "choices": [
      "$-1-i$",
      "$-1+i$",
      "$0$",
      "$1-i$",
      "$1+i$"
    ],
    "answer": "⑤",
    "solution": "$f(1)=i-\\dfrac{1}{i^2}=1+i$, $f(2)=i^2-\\dfrac{1}{i^3}=-1-i$,\n$f(3)=i^3-\\dfrac{1}{i^4}=-1-i$, $f(4)=i^4-\\dfrac{1}{i^5}=1+i$이다.\n$f(1)+f(2)+f(3)+f(4)=0$이고 주기 $4$로 반복되므로 $53=4\\times 13+1$에서 구하는 합은 $f(1)=1+i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 $i$의 주기성을 이용한 합 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4항 주기 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 수열 $f(n)=i^n-\\dfrac{1}{i^{n+1}}$의 주기 $4$ 합이 $0$임을 이용해 $53$항까지의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(1)=1+i, f(2)=-1-i, f(3)=-1-i, f(4)=1+i$로 주기 $4$의 합이 $0$임을 보인다.",
    "decisiveStep": "$53=4\\times 13+1$이므로 합은 $f(1)=1+i$임을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$f(1)=1+i, f(2)=-1-i, f(3)=-1-i, f(4)=1+i$로 주기 $4$의 합이 $0$임을 보인다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$f(n)=i^n-\\dfrac{1}{i^{n+1}}$이라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$f(1)+f(2)+f(3)+\\cdots+f(53)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "이고 주기 $4$로 반복되므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$에 대하여"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "인수분해형"
    ],
    "content": "삼차방정식 $x^3+2x+3=0$의 한 허근을 $\\omega$라 할 때, $(\\omega^3+3\\omega+2)(\\overline{\\omega}^3+3\\overline{\\omega}+2)$의 값은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$\\omega^3+2\\omega+3=0$이므로 $\\omega^3+3\\omega+2=\\omega-1$이고, 마찬가지로 $\\overline{\\omega}^3+3\\overline{\\omega}+2=\\overline{\\omega}-1$이다.\n한편 $x^3+2x+3=(x+1)(x^2-x+3)=0$이므로 $\\omega, \\overline{\\omega}$는 $x^2-x+3=0$의 두 허근이다.\n근과 계수의 관계로 $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=3$이므로\n$(\\omega-1)(\\overline{\\omega}-1)=\\omega\\overline{\\omega}-(\\omega+\\overline{\\omega})+1=3-1+1=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근의 차수 축소와 켤레근 곱 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식 허근의 차수를 $\\omega^3=-2\\omega-3$으로 낮춘 뒤 이차방정식 근과 계수의 관계를 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\omega^3+2\\omega+3=0$으로 식을 일차식으로 낮추고 $x^2-x+3=0$의 근과 계수의 관계를 쓴다.",
    "decisiveStep": "$(\\omega-1)(\\overline{\\omega}-1)=\\omega\\overline{\\omega}-(\\omega+\\overline{\\omega})+1=3-1+1=3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$\\omega^3+2\\omega+3=0$으로 식을 일차식으로 낮추고 $x^2-x+3=0$의 근과 계수의 관계를 쓴다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3+2x+3=0$의 한 허근을 $\\omega$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$(\\omega^3+3\\omega+2)(\\overline{\\omega}^3+3\\overline{\\omega}+2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$라 할 때,"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "이차방정식",
      "복소수 근",
      "허근"
    ],
    "content": "이차방정식 $x^2+7x+9=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $(\\sqrt{\\alpha}+\\sqrt{\\beta})^2$의 값은? [4.2점]",
    "choices": [
      "$13$",
      "$-1$",
      "$-7$",
      "$-13$",
      "$-19$"
    ],
    "answer": "④",
    "solution": "판별식 $D=49-36=13>0$이고 근과 계수의 관계에 의해 $\\alpha+\\beta=-7<0$, $\\alpha\\beta=9>0$이므로 $\\alpha<0$, $\\beta<0$이다.\n따라서 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}=-3$이다.\n그러므로 $(\\sqrt{\\alpha}+\\sqrt{\\beta})^2=\\alpha+\\beta+2\\sqrt{\\alpha}\\sqrt{\\beta}=-7+2(-3)=-13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 성질과 근과 계수의 관계를 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정과 곱셈공식 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 음수 실근에 대해 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}$ 부호 성질을 정확히 적용해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=-7<0$, $\\alpha\\beta=9>0$으로부터 $\\alpha<0, \\beta<0$임을 판별해 음수 제곱근 곱 성질을 적용한다.",
    "decisiveStep": "$\\alpha+\\beta-2\\sqrt{\\alpha\\beta}=-7-2\\cdot 3=-13$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$\\alpha+\\beta=-7<0$, $\\alpha\\beta=9>0$으로부터 $\\alpha<0, \\beta<0$임을 판별해 음수 제곱근 곱 성질을 적용한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+7x+9=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$(\\sqrt{\\alpha}+\\sqrt{\\beta})^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "$\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}=-3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 근이 모두 음수이므로 음수의 제곱근 곱 성질을 적용함"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 방정식의 활용",
    "tags": [
      "여러 가지 방정식",
      "방정식의 활용",
      "도형·함수 결합"
    ],
    "content": "그림과 같이 반지름의 길이가 $\\dfrac{13}{2}$인 원에 둘레의 길이가 $34$인 직사각형이 내접할 때, 이 직사각형의 넓이는? [4.2점]",
    "choices": [
      "$48$",
      "$54$",
      "$60$",
      "$66$",
      "$72$"
    ],
    "answer": "③",
    "solution": "직사각형의 가로와 세로의 길이를 각각 $x, y$라 하면 둘레의 길이가 $34$이므로 $x+y=17$이다.\n원에 내접하는 직사각형의 대각선은 원의 지름이므로 $x^2+y^2=13^2=169$이다.\n따라서 $2xy=(x+y)^2-(x^2+y^2)=289-169=120$이므로 직사각형의 넓이 $xy=60$이다.",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "image": "assets/images/22_순천여고_1학기_중간_고1_유사2/q16-problem.svg",
    "imageAlt": "네 꼭짓점 모두 원 위에 있으며 원의 반지름은 13/2이다.",
    "imageCaption": "둘레가 34인 내접 직사각형",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_순천여고_1학기_중간_고1_유사2/q16-problem.plan.json",
      "reason": "네 꼭짓점 모두 원 위에 있으며 원의 반지름은 13/2이다."
    },
    "solutionImage": "assets/images/22_순천여고_1학기_중간_고1_유사2/q16-solution.svg",
    "solutionImageAlt": "직사각형의 두 변이 x, y이고, 원의 중심을 지나는 직사각형의 대각선 길이는 13이다.",
    "solutionImageCaption": "직사각형의 대각선이 원의 지름이다.",
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_순천여고_1학기_중간_고1_유사2/q16-solution.plan.json",
      "reason": "직사각형의 두 변이 x, y이고, 원의 중심을 지나는 직사각형의 대각선 길이는 13이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원에 내접하는 직사각형의 대각선 길이가 지름과 같음을 이용해 직사각형의 넓이를 구하는 도형 문항이다.",
    "level": "중",
    "primaryMethod": "가로 $x$, 세로 $y$에 대해 $x+y=17$, $x^2+y^2=13^2$을 연립해 $xy$를 구한다.",
    "decisiveStep": "$2xy=17^2-13^2=120$에서 넓이 $xy=60$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "도형·함수 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "가로 $x$, 세로 $y$에 대해 $x+y=17$, $x^2+y^2=13^2$을 연립해 $xy$를 구한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "반지름의 길이가 $\\dfrac{13}{2}$인 원에"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "이 직사각형의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "=(x+y)^2-(x^2+y^2)=289-169=120$이므로",
            "evidenceType": "IMPLIED",
            "justification": "대각선 길이와 둘레 조건에 곱셈공식을 적용해 넓이를 구함"
          }
        ],
        "condition": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "둘레의 길이가 $34$인 직사각형이 내접할 때,"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "다항식 $f(x)=x^3-ax^2+2x+a-1$에 대하여 다항식 $f(x+1)f(x-1)$이 $x-2$로 나누어떨어질 때, 다항식 $f(x)$를 $x+1$로 나누었을 때의 나머지는? (단, $a$는 상수이다.) [4.3점]",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "$f(x+1)f(x-1)$이 $x-2$로 나누어떨어지므로 인수정리에 의해 $f(3)f(1)=0$이다.\n$f(1)=1-a+2+a-1=2\\neq 0$이므로 반드시 $f(3)=0$이어야 한다.\n$f(3)=27-9a+6+a-1=32-8a=0 \\implies a=4$이다.\n따라서 $f(x)=x^3-4x^2+2x+3$이고, $x+1$로 나누었을 때의 나머지는\n$f(-1)=-1-4-2+3=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 곱 다항식의 인수정리와 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 계산과 경우 확인만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱 다항식의 인수정리 $f(3)f(1)=0$에서 $f(1)\\neq 0$을 확인해 $f(3)=0$을 특정하는 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x+1)f(x-1)$이 $x-2$로 나누어떨어지므로 $f(3)f(1)=0$임을 쓰고 $f(1)=2\\neq 0$을 확인한다.",
    "decisiveStep": "$f(3)=32-8a=0$에서 $a=4$를 구해 $f(-1)=-4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(x+1)f(x-1)$이 $x-2$로 나누어떨어지므로 $f(3)f(1)=0$임을 쓰고 $f(1)=2\\neq 0$을 확인한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^3-ax^2+2x+a-1$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+1$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의해 $f(3)f(1)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "(단, $a$는 상수이다.)"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
      "조건식 활용"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{A}=90^\\circ$, $\\angle\\mathrm{B}=45^\\circ$이고 $\\overline{\\mathrm{AB}}=6$인 직각삼각형 $\\mathrm{ABC}$가 있다. 변 $\\mathrm{AB}$ 위의 한 점 $\\mathrm{P}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{Q}$라 하고, 점 $\\mathrm{P}$를 지나고 변 $\\mathrm{BC}$와 평행한 직선이 변 $\\mathrm{AC}$와 만나는 점을 $\\mathrm{R}$라 하자. 사각형 $\\mathrm{PQCR}$의 넓이의 최댓값은? (단, 점 $\\mathrm{P}$는 꼭짓점 $\\mathrm{A}, \\mathrm{B}$가 아니다.) [4.3점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$18$"
    ],
    "answer": "①",
    "solution": "$\\angle\\mathrm{A}=90^\\circ$, $\\angle\\mathrm{B}=45^\\circ$이므로 $\\overline{\\mathrm{AC}}=6$, $\\overline{\\mathrm{BC}}=6\\sqrt{2}$이다.\n$\\overline{\\mathrm{BP}}=x$ ($0<x<6$)라 하면 $\\triangle\\mathrm{BPQ}$도 직각이등변삼각형이므로 $\\overline{\\mathrm{BQ}}=\\overline{\\mathrm{PQ}}=\\dfrac{x}{\\sqrt{2}}$이고 $\\overline{\\mathrm{QC}}=6\\sqrt{2}-\\dfrac{x}{\\sqrt{2}}$이다.\n또한 $\\mathrm{PR}\\parallel\\mathrm{BC}$이므로 $\\overline{\\mathrm{PR}}=6\\sqrt{2}\\cdot\\dfrac{6-x}{6}=\\sqrt{2}(6-x)$이다.\n사다리꼴 $\\mathrm{PQCR}$의 넓이는\n$\\dfrac{1}{2}\\left\\{\\sqrt{2}(6-x)+6\\sqrt{2}-\\dfrac{x}{\\sqrt{2}}\\right\\}\\cdot\\dfrac{x}{\\sqrt{2}}=\\dfrac{3}{4}x(8-x)=-\\dfrac{3}{4}(x-4)^2+12$이다.\n$0<x<6$에서 $x=4$일 때 최댓값은 $12$이다.",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "image": "assets/images/22_순천여고_1학기_중간_고1_유사2/q18-problem.svg",
    "imageAlt": "A에서 두 변이 직각이고 B의 내각은 45도이다. P에서 BC에 내린 수선의 발은 Q이며, P에서 BC와 평행한 선분을 그려 AC와 만나는 점을 R로 둔다.",
    "imageCaption": "직각삼각형 안의 사다리꼴 PQCR",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_순천여고_1학기_중간_고1_유사2/q18-problem.plan.json",
      "reason": "A에서 두 변이 직각이고 B의 내각은 45도이다. P에서 BC에 내린 수선의 발은 Q이며, P에서 BC와 평행한 선분을 그려 AC와 만나는 점을 R로 둔다."
    },
    "solutionImage": "assets/images/22_순천여고_1학기_중간_고1_유사2/q18-solution.svg",
    "solutionImageAlt": "위의 사다리꼴에서 PR과 QC는 평행한 두 밑변이다. PQ는 두 밑변에 수직인 높이다.",
    "solutionImageCaption": "평행한 두 밑변은 PR과 QC, 높이는 PQ이다.",
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_순천여고_1학기_중간_고1_유사2/q18-solution.plan.json",
      "reason": "위의 사다리꼴에서 PR과 QC는 평행한 두 밑변이다. PQ는 두 밑변에 수직인 높이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각이등변삼각형 내부 사다리꼴의 세 변을 $x$로 표현해 넓이의 최댓값을 구하는 고난도 도형 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\mathrm{BP}}=x$로 두고 직각이등변삼각형의 비와 닮음비를 이용해 $\\overline{\\mathrm{PQ}}, \\overline{\\mathrm{QC}}, \\overline{\\mathrm{PR}}$을 $x$로 나타낸다.",
    "decisiveStep": "$S(x)=\\dfrac{3}{4}x(8-x)$에서 $x=4$일 때 최댓값 $12$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$\\overline{\\mathrm{BP}}=x$로 두고 직각이등변삼각형의 비와 닮음비를 이용해 $\\overline{\\mathrm{PQ}}, \\overline{\\mathrm{QC}}, \\overline{\\mathrm{PR}}$을 $x$로 나타낸다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "$\\overline{\\mathrm{AB}}=6$인 직각삼각형 $\\mathrm{ABC}$가 있다."
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "사각형 $\\mathrm{PQCR}$의 넓이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "=-\\dfrac{3}{4}(x-4)^2+12$이다.",
            "evidenceType": "IMPLIED",
            "justification": "사다리꼴 넓이를 $x$의 이차함수로 나타내어 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "변 $\\mathrm{BC}$와 평행한 직선이"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "이차함수 $y=x^2$의 그래프와 직선 $y=ax+12$가 만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 점 $\\mathrm{A}$와 $\\mathrm{B}$에서 $x$축에 내린 수선의 발을 각각 $\\mathrm{C}$, $\\mathrm{D}$라 하자. 삼각형 $\\mathrm{AOC}$의 넓이를 $S_1$, 삼각형 $\\mathrm{DOB}$의 넓이를 $S_2$라 할 때, $S_1:S_2=27:1$을 만족시키는 양수 $a$의 값은? (단, $\\mathrm{O}$는 원점이고, 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 각각 제1사분면과 제2사분면 위에 있다.) [4.4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$8$",
      "$12$"
    ],
    "answer": "①",
    "solution": "두 점 $\\mathrm{A}, \\mathrm{B}$의 $x$좌표를 각각 $\\alpha$ ($\\alpha>0$), $-\\beta$ ($\\beta>0$)라 하면 $S_1=\\dfrac12\\alpha\\cdot\\alpha^2=\\dfrac12\\alpha^3$, $S_2=\\dfrac12\\beta\\cdot\\beta^2=\\dfrac12\\beta^3$이다. 따라서 $\\alpha^3:\\beta^3=27:1$이므로 $\\alpha=3\\beta$이다.\n한편 $\\alpha, -\\beta$는 $x^2-ax-12=0$의 두 근이므로 곱은 $(3\\beta)(-\\beta)=-3\\beta^2=-12 \\implies \\beta=2$ ($\\beta>0$)이고 $\\alpha=6$이다.\n따라서 두 근의 합 $a=\\alpha+(-\\beta)=6-2=4$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 y=x^2과 직선 y=ax+12의 교점 A, B 및 x축 수선의 발 C, D로 만든 두 삼각형 AOC, DOB 그래프가 필요하다.",
      "constructionSpec": {
        "figureType": "parabola_line_similar_triangles",
        "parabola": "y = x^2",
        "line": "y = 4x + 12",
        "points": {
          "A": [
            6,
            36
          ],
          "B": [
            -2,
            4
          ],
          "C": [
            6,
            0
          ],
          "D": [
            -2,
            0
          ],
          "O": [
            0,
            0
          ]
        },
        "rightAngles": [
          "C",
          "D"
        ],
        "style": "coordinate plane with parabola, secant line, dashed vertical drops AC and BD"
      }
    },
    "solutionImage": "assets/images/22_순천여고_1학기_중간_고1_유사2/q19-solution.svg",
    "solutionImageAlt": "파란 포물선과 주황 점선의 교점 A와 B에서 x축에 내린 수선의 발이 C와 D이다. 두 삼각형의 밑변과 높이를 비교한다.",
    "solutionImageCaption": "두 교점에서 x축까지 내려 만든 두 삼각형",
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_순천여고_1학기_중간_고1_유사2/q19-solution.plan.json",
      "reason": "파란 포물선과 주황 점선의 교점 A와 B에서 x축에 내린 수선의 발이 C와 D이다. 두 삼각형의 밑변과 높이를 비교한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 교점에서 내린 두 직각삼각형의 닮음비($9:1 \\implies 3:1$)를 근과 계수의 관계에 연결하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$\\triangle\\mathrm{AOC}\\sim\\triangle\\mathrm{DOB}$의 넓이 비 $9:1$에서 $\\alpha:\\beta=3:1$을 얻고 $x^2-ax-12=0$에 적용한다.",
    "decisiveStep": "$-3\\beta^2=-12$에서 $\\beta=2, \\alpha=6$을 구해 $a=\\alpha-\\beta=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$\\triangle\\mathrm{AOC}\\sim\\triangle\\mathrm{DOB}$의 넓이 비 $9:1$에서 $\\alpha:\\beta=3:1$을 얻고 $x^2-ax-12=0$에 적용한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2$의 그래프와"
          }
        ],
        "goal": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "solution",
            "quote": "이므로 닮음비 $\\alpha:\\beta=3:1$,",
            "evidenceType": "IMPLIED",
            "justification": "원점 대칭 맞꼭지각 직각삼각형의 닮음비와 근과 계수의 관계를 결합함"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고,"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "원가가 $300$원인 어느 간식의 가격과 예상 판매량은 다음 표와 같다. 가격이 $20$원 오를 때마다 판매량이 $50$개씩 감소할 때, 이 간식을 팔아 얻을 수 있는 이익이 최대가 되도록 하는 판매 가격은? [4.4점]\n| 가격(원) | $500$ | $520$ | $540$ | $560$ |\n|---|---|---|---|---|\n| 예상 판매량(개) | $1000$ | $950$ | $900$ | $850$ |",
    "choices": [
      "$540$원",
      "$560$원",
      "$580$원",
      "$600$원",
      "$620$원"
    ],
    "answer": "④",
    "solution": "가격을 $500+20x$원 ($x\\ge 0$)이라 하면 개당 이익은 $(500+20x)-300=20(10+x)$원이고, 예상 판매량은 $1000-50x=50(20-x)$개이다.\n총 이익을 $y$원이라 하면 $y=20(10+x)\\cdot 50(20-x)=1000(10+x)(20-x)=-1000(x-5)^2+225000$이다.\n따라서 $x=5$일 때 이익이 최대이므로 그때의 판매 가격은 $500+20\\cdot 5=600$원이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "가격-판매량 표가 텍스트 표로 주어진 이차함수 활용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상품의 가격 인상분과 판매량 감소분을 미지수 $x$로 설정해 최대 이익이 되는 판매 가격을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "가격을 $20x$원 올렸을 때의 개당 이익과 판매량의 곱으로 이차함수를 세운다.",
    "decisiveStep": "$1000(10+x)(20-x)$가 $x=5$일 때 최대이므로 판매 가격 $500+20\\cdot 5=600$원을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "가격을 $20x$원 올렸을 때의 개당 이익과 판매량의 곱으로 이차함수를 세운다."
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "총 이익을 $y$원이라 하면 $y=20(10+x)\\cdot 50(20-x)",
            "evidenceType": "IMPLIED",
            "justification": "판매 가격과 판매량의 곱을 이차함수로 모델링함"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "이익이 최대가 되도록 하는 판매 가격은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-1000(x-5)^2+225000$이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차식을 완전제곱식으로 변형해 최댓값 조건을 구함"
          }
        ],
        "condition": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "판매량이 $50$개씩 감소할 때,"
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
    "layoutTag": "grid",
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
    "content": "이차함수 $y=f(x)$의 그래프가 그림과 같이 $x$축과 두 점 $(-1, 0)$, $(5, 0)$에서 만나고 이 이차함수의 최댓값이 $9$일 때, $f(-2)$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "$-7$",
    "solution": "$x$축과 두 점 $(-1, 0), (5, 0)$에서 만나므로 $f(x)=a(x+1)(x-5)$ ($a<0$)라 놓을 수 있다.\n대칭축은 $x=\\dfrac{-1+5}{2}=2$이므로 최댓값은 $f(2)=a(3)(-3)=-9a=9 \\implies a=-1$이다.\n따라서 $f(x)=-(x+1)(x-5)$이고 $f(-2)=-(-2+1)(-2-5)=-7$이다.",
    "imageSize": "large",
    "imageSizeOverride": "tall",
    "imageScale": 100,
    "image": "assets/images/22_순천여고_1학기_중간_고1_유사2/q21-problem.svg",
    "imageAlt": "x축을 (−1,0)과 (5,0)에서 만나며, 최댓값은 9이다.",
    "imageCaption": "두 x절편과 최댓값이 주어진 포물선",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_순천여고_1학기_중간_고1_유사2/q21-problem.plan.json",
      "reason": "x축을 (−1,0)과 (5,0)에서 만나며, 최댓값은 9이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해형 이차함수 식 설정만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 $x$절편과 최댓값 조건으로 위로 볼록한 이차함수를 결정하고 함숫값을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=a(x+1)(x-5)$를 세우고 대칭축 $x=2$에서 최댓값 $f(2)=9$를 이용해 $a$를 구한다.",
    "decisiveStep": "$a=-1$을 구해 $f(-2)=-(-1)(-7)=-7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$f(x)=a(x+1)(x-5)$를 세우고 대칭축 $x=2$에서 최댓값 $f(2)=9$를 이용해 $a$를 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(-2)$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "대칭축은 $x=\\dfrac{-1+5}{2}=2$이므로",
            "evidenceType": "IMPLIED",
            "justification": "두 $x$절편의 중점으로 대칭축을 구해 최댓값을 대입함"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "이 이차함수의 최댓값이 $9$일 때,"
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
    "layoutTag": "grid",
    "wide": true,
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
      "교점 개수"
    ],
    "content": "이차함수 $y=x^2-4a$의 그래프와 직선 $y=2ax+a^2$의 서로 다른 두 교점의 $x$좌표의 곱이 $-5$일 때, 양수 $a$의 값을 구하고 이 두 교점의 $x$좌표의 합을 $b$라 할 때, $b$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$a=1$, $b=2$",
    "solution": "$x^2-4a=2ax+a^2$을 정리하면 $x^2-2ax-(a^2+4a)=0$이다.\n근과 계수의 관계에 의해 두 교점의 $x$좌표의 곱은 $-(a^2+4a)=-5 \\implies a^2+4a-5=(a+5)(a-1)=0$이다.\n$a>0$이므로 $a=1$이다. (이때 판별식 $\\frac{D}{4}=1^2+(1+4)=6>0$으로 서로 다른 두 교점이 존재한다.)\n두 교점의 $x$좌표의 합은 $b=2a=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 교점 좌표 합·곱 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 판별식 확인만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 두 교점의 곱 조건과 양수 조건, 서로 다른 두 실근 조건을 함께 확인하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-2ax-(a^2+4a)=0$의 두 근의 곱이 $-5$임을 이용해 $a$를 구하고 판별식을 확인한다.",
    "decisiveStep": "$a=1$일 때 $D/4=6>0$임을 확인하고 두 근의 합 $b=2a=2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-2ax-(a^2+4a)=0$의 두 근의 곱이 $-5$임을 이용해 $a$를 구하고 판별식을 확인한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4a$의 그래프와"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "두 교점의 $x$좌표의 합을 $b$라 할 때, $b$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 두 교점의 $x$좌표의 곱이 $-5$일 때,"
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
    "layoutTag": "grid",
    "wide": true,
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
    "content": "최고차항의 계수가 양수인 두 다항식 $f(x)$, $g(x)$가 다음 조건을 만족시킬 때, $f(-1)$의 값을 구하시오. (단, $f(x)$와 $g(x)$의 계수는 모두 실수이다.) [7점]\n(가) $f(x)$를 $16x^2+g(x)$로 나눈 몫은 $x-1$이고 나머지는 $16x^2-\\{g(x)\\}^2$이다.\n(나) $f(x)$를 $g(x)$로 나눈 나머지는 $\\dfrac{1}{4}$이다.",
    "choices": [],
    "answer": "$-31$",
    "solution": "(가)에서 $f(x)=\\{16x^2+g(x)\\}(x-1)+16x^2-\\{g(x)\\}^2$이고, 나머지 $16x^2-\\{g(x)\\}^2$의 차수는 제수 $16x^2+g(x)$의 차수보다 작아야 한다.\n$g(x)$가 상수이거나 $2$차 이상이면 차수 조건에 모순이므로 $g(x)$는 일차식이고, $16x^2$항이 소거되어야 하므로 최고차항의 계수가 양수인 $g(x)=4x+k$ ($k$는 실수)이다.\n(나)에 의해 $f\\left(-\\dfrac{k}{4}\\right)=\\dfrac{1}{4}$이므로 $g\\left(-\\dfrac{k}{4}\\right)=0$을 (가)에 대입하면\n$f\\left(-\\dfrac{k}{4}\\right)=16\\left(-\\dfrac{k}{4}\\right)^2\\left(-\\dfrac{k}{4}-1\\right)+16\\left(-\\dfrac{k}{4}\\right)^2=-\\dfrac{k^3}{4}=\\dfrac{1}{4}$이다.\n실수 $k=-1$이므로 $g(x)=4x-1$이고,\n$f(x)=(16x^2+4x-1)(x-1)+16x^2-(4x-1)^2=(16x^2+4x-1)(x-1)+8x-1$이다.\n따라서 $f(-1)=(16-4-1)(-2)-8-1=-22-9=-31$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈의 차수 조건과 나머지정리 최고난도 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 추론과 나머지정리 대입만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈의 나머지 차수 조건으로부터 $g(x)$가 일차식 $4x+k$임을 추론하고 나머지정리로 유일하게 결정하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$16x^2-\\{g(x)\\}^2$의 차수가 $16x^2+g(x)$보다 작아야 함을 이용해 $g(x)=4x+k$로 두고 $f\\left(-\\dfrac{k}{4}\\right)=\\dfrac{1}{4}$을 푼다.",
    "decisiveStep": "$-\\dfrac{k^3}{4}=\\dfrac{1}{4}$에서 $k=-1$, $g(x)=4x-1$을 확정해 $f(-1)=-31$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$16x^2-\\{g(x)\\}^2$의 차수가 $16x^2+g(x)$보다 작아야 함을 이용해 $g(x)=4x+k$로 두고 $f\\left(-\\dfrac{k}{4}\\right)=\\dfrac{1}{4}$을 푼다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 양수인 두 다항식 $f(x)$, $g(x)$가"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(-1)$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "에 의해 $f\\left(-\\dfrac{k}{4}\\right)=\\dfrac{1}{4}$이므로",
            "evidenceType": "IMPLIED",
            "justification": "차수 조건으로 $g(x)=4x+k$를 결정한 뒤 나머지정리를 적용함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지는 $16x^2-\\{g(x)\\}^2$이다."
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
