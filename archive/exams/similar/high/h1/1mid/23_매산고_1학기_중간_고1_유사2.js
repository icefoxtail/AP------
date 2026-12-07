window.examTitle = "23_매산고_1학기_중간_고1_유사2";

window.examDisplayTitle = "23_매산고_1학기_중간_고1_유사2";

window.examMeta = {
  "stem": "23_매산고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/23_매산고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
  "totalScore": 100,
  "generatedAt": "2026-12-02"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "두 다항식 $A=x^2-2x+2$, $B=x^2-x-2$에 대하여 $2A-3B=ax^2+bx+c$일 때, 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4.0점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "$2A-3B=2(x^2-2x+2)-3(x^2-x-2)=(2-3)x^2+(-4+3)x+(4+6)=-x^2-x+10$\n따라서 $a=-1$, $b=-1$, $c=10$이므로 $a+b+c=-1+(-1)+10=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 일차결합 $2A-3B$를 정리하여 각 항의 계수의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-3B=-x^2-x+10$을 정리해 계수 $-1, -1, 10$을 더한다.",
    "decisiveStep": "$a+b+c=-1+(-1)+10=8$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2A-3B=-x^2-x+10$을 정리해 계수 $-1, -1, 10$을 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=x^2-2x+2$",
            "evidenceType": "IMPLIED",
            "justification": "동류항끼리 모아서 계수를 정리함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=x^2-2x+2$"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "따라서 $a=-1$, $b=-1$, $c=10$이므로",
            "evidenceType": "IMPLIED",
            "justification": "정리된 다항식의 각 항의 계수를 비교함"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "등식 $\\overline{(3+4i)-(5-2i)}=a+bi$를 만족시키는 두 실수 $a$, $b$에 대하여 $ab$의 값은? (단, $i=\\sqrt{-1}$이고, $\\bar{z}$는 $z$의 켤레복소수이다.) [4.1점]",
    "choices": [
      "$-12$",
      "$-8$",
      "$4$",
      "$8$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$(3+4i)-(5-2i)=-2+6i$이므로 $\\overline{-2+6i}=-2-6i=a+bi$이다.\n복소수가 서로 같을 조건에 의하여 $a=-2$, $b=-6$이다.\n따라서 $ab=(-2)\\cdot(-6)=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 사칙연산과 켤레복소수 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분과 허수부분 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 뺄셈과 켤레복소수 조건이 결합된 등식에서 실수부분과 허수부분의 곱을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "좌변 $(3+4i)-(5-2i)=-2+6i$의 켤레복소수 $-2-6i$와 비교한다.",
    "decisiveStep": "$a=-2, b=-6$을 구해 $ab=12$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "좌변 $(3+4i)-(5-2i)=-2+6i$의 켤레복소수 $-2-6i$와 비교한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값은?",
            "evidenceType": "IMPLIED",
            "justification": "두 실수 a, b의 곱을 구함"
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
            "term": "등식",
            "src": "stem",
            "quote": "등식 $\\overline{(3+4i)-(5-2i)}=a+bi$를 만족시키는"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a$, $b$에 대하여"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "모든 실수 $x$에 대하여 등식 $(3x-2)(x+4)=3x^2+ax+b$가 항상 성립할 때, 두 실수 $a$, $b$에 대하여 $ab$의 값은? [4.2점]",
    "choices": [
      "$-80$",
      "$-40$",
      "$2$",
      "$40$",
      "$80$"
    ],
    "answer": "①",
    "solution": "좌변을 전개하면 $(3x-2)(x+4)=3x^2+10x-8$이다.\n$x$에 대한 항등식이므로 $a=10$, $b=-8$이다.\n따라서 $ab=10\\cdot(-8)=-80$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 계수 비교 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 후 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 항등식에서 미정계수 $a, b$를 구한 뒤 두 상수의 곱을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "좌변 $(3x-2)(x+4)=3x^2+10x-8$을 전개해 $a=10, b=-8$을 구한다.",
    "decisiveStep": "$ab=10\\cdot(-8)=-80$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "좌변 $(3x-2)(x+4)=3x^2+10x-8$을 전개해 $a=10, b=-8$을 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값은?",
            "evidenceType": "IMPLIED",
            "justification": "두 상수 a, b의 곱을 구함"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$x$에 대한 항등식이므로 $a=10$, $b=-8$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(3x-2)(x+4)=3x^2+ax+b$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여",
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)=x^2-4x+k$를 $x+3$으로 나누었을 때의 나머지가 $7$일 때, 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$-2$",
      "$-5$",
      "$-8$",
      "$-11$",
      "$-14$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의하여 $P(-3)=7$이므로\n$(-3)^2-4(-3)+k=7 \\implies 9+12+k=7 \\implies k=-14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차다항식을 일차식으로 나눈 나머지가 주어졌을 때 나머지정리로 미정계수를 역산하는 문항이다.",
    "level": "하",
    "primaryMethod": "나머지정리 $P(-3)=7$을 이용해 $(-3)^2-4(-3)+k=7$을 푼다.",
    "decisiveStep": "$21+k=7$에서 $k=-14$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
      "why": "나머지정리 $P(-3)=7$을 이용해 $(-3)^2-4(-3)+k=7$을 푼다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $k$의 값은?",
            "evidenceType": "IMPLIED",
            "justification": "나머지 조건을 만족하는 상수항 k를 구함"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(-3)=7$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^2-4x+k$를"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $7$일 때"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "이차방정식 $9x^2-10x+k-2=0$이 중근 $\\alpha$를 가질 때, 실수 $k$에 대하여 $k+\\alpha$의 값은? [4.4점]",
    "choices": [
      "$4$",
      "$\\dfrac{14}{3}$",
      "$\\dfrac{16}{3}$",
      "$6$",
      "$\\dfrac{19}{3}$"
    ],
    "answer": "③",
    "solution": "중근을 가지므로 판별식 $\\dfrac{D}{4}=(-5)^2-9(k-2)=0$이다.\n$25-9k+18=0 \\implies 9k=43 \\implies k=\\dfrac{43}{9}$\n이때의 중근은 $\\alpha=-\\dfrac{-10}{2\\cdot 9}=\\dfrac{5}{9}$이다.\n따라서 $k+\\alpha=\\dfrac{43}{9}+\\dfrac{5}{9}=\\dfrac{48}{9}=\\dfrac{16}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 중근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 중근 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 중근을 가질 조건으로 상수 $k$를 구한 뒤 그때의 중근까지 함께 더하는 문항이다.",
    "level": "중",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=(-5)^2-9(k-2)=0$에서 $k$를 구하고 중근 $x=\\frac{5}{9}$와 합산한다.",
    "decisiveStep": "$k=\\dfrac{43}{9}$와 중근 $\\dfrac{5}{9}$를 더해 $\\dfrac{48}{9}=\\dfrac{16}{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "짝수 판별식 $\\frac{D}{4}=(-5)^2-9(k-2)=0$에서 $k$를 구하고 중근 $x=\\frac{5}{9}$와 합산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$k+\\alpha$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-5)^2-9(k-2)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $9x^2-10x+k-2=0$이"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근 $\\alpha$를 가질 때"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "다항식 $x^4-7x^2-18$이 $(x^2+a)(x+b)(x-b)$로 인수분해될 때, 두 양수 $a$, $b$에 대하여 $a^2+b^2$의 값은? [4.5점]",
    "choices": [
      "$5$",
      "$10$",
      "$13$",
      "$17$",
      "$20$"
    ],
    "answer": "③",
    "solution": "$x^4-7x^2-18=(x^2+2)(x^2-9)=(x^2+2)(x+3)(x-3)$\n$a>0, b>0$이므로 $a=2$, $b=3$이다.\n따라서 $a^2+b^2=2^2+3^2=4+9=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 공식 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차식을 실수 계수 범위에서 인수분해하여 각 인수의 상수를 구한 뒤 식의 값을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^4-7x^2-18=(x^2+2)(x^2-9)=(x^2+2)(x+3)(x-3)$으로 인수분해한다.",
    "decisiveStep": "$a=2, b=3$을 구해 $a^2+b^2=13$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^4-7x^2-18=(x^2+2)(x^2-9)=(x^2+2)(x+3)(x-3)$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$a^2+b^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "$(x^2+a)(x+b)(x-b)$로 인수분해될 때",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^4-7x^2-18$이"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "$(x^2+a)(x+b)(x-b)$로 인수분해될 때"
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "$x^2-5x-1=0$일 때, $x^3+2x-\\dfrac{2}{x}-\\dfrac{1}{x^3}$의 값은? [4.6점]",
    "choices": [
      "$140$",
      "$150$",
      "$155$",
      "$160$",
      "$170$"
    ],
    "answer": "②",
    "solution": "$x=0$은 방정식의 해가 아니므로 양변을 $x$로 나누면 $x-5-\\dfrac{1}{x}=0 \\implies x-\\dfrac{1}{x}=5$이다.\n$x^3-\\dfrac{1}{x^3}=\\left(x-\\dfrac{1}{x}\\right)^3+3\\left(x-\\dfrac{1}{x}\\right)=5^3+3\\cdot 5=125+15=140$\n따라서 $x^3+2x-\\dfrac{2}{x}-\\dfrac{1}{x^3}=\\left(x^3-\\dfrac{1}{x^3}\\right)+2\\left(x-\\dfrac{1}{x}\\right)=140+2\\cdot 5=150$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형과 역수 식의 값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역수 치환 및 세제곱 공식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 $x^2-5x-1=0$에서 $x-\\frac{1}{x}=5$를 도출해 세제곱의 차와 일차항 조합의 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "양변을 $x$로 나누어 $x-\\frac{1}{x}=5$를 얻고 $x^3-\\frac{1}{x^3}=(x-\\frac{1}{x})^3+3(x-\\frac{1}{x})$을 계산한다.",
    "decisiveStep": "$140+2(5)=150$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "양변을 $x$로 나누어 $x-\\frac{1}{x}=5$를 얻고 $x^3-\\frac{1}{x^3}=(x-\\frac{1}{x})^3+3(x-\\frac{1}{x})$을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^3+2x-\\dfrac{2}{x}-\\dfrac{1}{x^3}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "양변을 $x$로 나누면",
            "evidenceType": "IMPLIED",
            "justification": "역수의 차 세제곱 공식을 변형해 식의 값을 구함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "방정식의 해가 아니므로"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "solution",
            "quote": "$x-5-\\dfrac{1}{x}=0 \\implies x-\\dfrac{1}{x}=5$이다."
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "다항식 $x^3+ax+b$가 $(x-2)^2$으로 나누어떨어질 때, 몫을 $Q(x)$라 하자. 두 상수 $a$, $b$에 대하여 $a+b+Q(6)$의 값은? [4.7점]",
    "choices": [
      "$-4$",
      "$4$",
      "$8$",
      "$10$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "$x^3+ax+b=(x-2)^2Q(x)$에서 최고차항의 계수가 $1$인 일차식 몫을 $Q(x)=x+k$라 하자.\n$(x^2-4x+4)(x+k)=x^3+(k-4)x^2+(4-4k)x+4k$\n$x^2$의 계수가 $0$이므로 $k-4=0 \\implies k=4$이다.\n따라서 $a=4-4(4)=-12$, $b=4(4)=16$, $Q(x)=x+4$이므로\n$Q(6)=10$이고 $a+b+Q(6)=-12+16+10=14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 인수정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "몫 설정 후 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식이 완전제곱식 $(x-2)^2$으로 나누어떨어질 때 몫과 두 미정계수를 동시에 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^3+ax+b=(x-2)^2(x+k)$로 두고 $x^2$의 계수가 $0$임을 이용해 $k=4$를 구한다.",
    "decisiveStep": "$a=-12, b=16$, $Q(x)=x+4$를 구해 $a+b+Q(6)=14$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
      "why": "$x^3+ax+b=(x-2)^2(x+k)$로 두고 $x^2$의 계수가 $0$임을 이용해 $k=4$를 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+Q(6)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$x^2$의 계수가 $0$이므로 $k-4=0 \\implies k=4$이다.",
            "evidenceType": "IMPLIED",
            "justification": "전개식의 이차항 계수가 0임을 비교해 몫을 결정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^3+ax+b$가"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$(x-2)^2$으로 나누어떨어질 때",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식으로 나누어떨어지는 인수 조건"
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "다항식 $f(x)=x^3+11x^2+4x-10$에 대하여 등식 $f(x+k)=x^3+2kx^2+ax+b$가 $x$의 값에 관계없이 항상 성립할 때, 세 상수 $k$, $a$, $b$에 대하여 $k+a+b$의 값은? [4.8점]",
    "choices": [
      "$48$",
      "$52$",
      "$56$",
      "$60$",
      "$64$"
    ],
    "answer": "④",
    "solution": "$f(x+k)=(x+k)^3+11(x+k)^2+4(x+k)-10$의 $x^2$의 계수는 $3k+11$이다.\n우변의 $x^2$의 계수 $2k$와 같으므로 $3k+11=2k \\implies k=-11$이다.\n등식 $f(x-11)=x^3-22x^2+ax+b$의 양변에 $x=1$을 대입하면\n$f(-10)=1-22+a+b \\implies a+b=f(-10)+21$\n$f(-10)=(-10)^3+11(-10)^2+4(-10)-10=-1000+1100-40-10=50$\n따라서 $a+b=50+21=71$이므로 $k+a+b=-11+71=60$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 평행이동 항등식 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차항 계수 비교 및 수치대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 평행이동 항등식 $f(x+k)=x^3+2kx^2+ax+b$에서 $x^2$의 계수 비교로 이동량 $k$를 먼저 결정하고 $x=1$ 대입으로 $k+a+b$를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x+k)$의 $x^2$ 계수 $3k+11=2k$에서 $k=-11$을 구한 뒤 양변에 $x=1$을 대입한다.",
    "decisiveStep": "$k=-11$이고 $f(-10)=1+2k+a+b$이므로 $a+b=f(-10)-1-2k=71$이다. 따라서 $k+a+b=60$이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$f(x+k)$의 $x^2$ 계수 $3k+11=2k$에서 $k=-11$을 구한 뒤 양변에 $x=1$을 대입한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$k+a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "k를 구한 뒤 x=1을 대입해 a+b를 바로 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^3+11x^2+4x-10$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$의 값에 관계없이 항상 성립할 때",
            "evidenceType": "IMPLIED",
            "justification": "x값에 관계없이 성립하는 항등식 조건"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "길이가 $120\\text{m}$인 울타리를 모두 사용하여 직사각형 농장의 바깥 둘레를 두르고, 농장 안에서는 서로 맞은편인 두 변을 잇는 울타리 한 줄을 더 설치한다. 이 울타리로 농장을 한 변 전체를 공유하는 정사각형과 직사각형으로 나눌 때, 전체 농장의 넓이의 최댓값은? (단, 울타리의 두께는 생각하지 않는다.) [4.9점]",
    "choices": [
      "$450\\text{m}^2$",
      "$500\\text{m}^2$",
      "$550\\text{m}^2$",
      "$600\\text{m}^2$",
      "$650\\text{m}^2$"
    ],
    "answer": "④",
    "solution": "정사각형 영역의 한 변의 길이를 $x\\text{m}$, 전체 직사각형 농장의 가로의 길이를 $y\\text{m}$라 하자.\n세로 울타리가 $3$개, 가로 울타리가 $2$개이므로\n$3x+2y=120 \\implies y=60-\\dfrac{3}{2}x$\n전체 농장의 넓이는\n$S=xy=x\\left(60-\\dfrac{3}{2}x\\right)=-\\dfrac{3}{2}x^2+60x=-\\dfrac{3}{2}(x-20)^2+600$\n두 영역이 모두 존재하려면 $y>x$, 즉 $0<x<24$이어야 한다. 이 범위에서 $x=20$일 때 전체 농장의 넓이의 최댓값은 $600\\text{m}^2$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "path": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_중간_고1_유사2/q10-problem.plan.json",
      "capability": "construction-spike-v1",
      "reason": "Current 2D construction capability supports split rectangle; diagram has no metric answer information."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "둘레 조건식 대입 및 이차함수 표준형 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 길이의 끈으로 정사각형과 직사각형 영역을 분할해 전체 넓이를 이차함수로 최대화하고 그때의 최대 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "정사각형 한 변을 $x$라 두고 세로 변 $3$개와 가로 변 $2$개의 합 조건으로 전체 가로 길이를 나타낸다.",
    "decisiveStep": "전체 울타리 길이에서 $3x+2y=120$이므로 $y=60-\\frac32x$. $0<x<24$에서 $S=-\\frac32(x-20)^2+600$의 최대는 $600\\text{m}^2$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "정사각형 한 변을 $x$라 두고 세로 변 $3$개와 가로 변 $2$개의 합 조건으로 전체 가로 길이를 나타낸다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "전체 농장의 넓이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-\\dfrac{3}{2}(x-20)^2+600$",
            "evidenceType": "IMPLIED",
            "justification": "넓이 이차식을 완전제곱식으로 변형해 최댓값을 구함"
          }
        ],
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 농장의 바깥 둘레를"
          }
        ],
        "condition": [
          {
            "term": "정사각형",
            "src": "stem",
            "quote": "한 변 전체를 공유하는 정사각형과 직사각형으로 나눌 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/23_매산고_1학기_중간_고1_유사2/q10-problem.svg",
    "imageAlt": "바깥 직사각형의 위와 아래를 잇는 안쪽 울타리 한 줄로 농장을 나눈다. 왼쪽은 정사각형이고 오른쪽은 직사각형이다. 변의 수치 길이는 표시하지 않는다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_중간_고1_유사2/q10-problem.plan.json"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "이차함수 $y=x^2-2kx+k^2-3k+15$의 그래프는 $x$축과 서로 다른 두 점에서 만나고, 이차함수 $y=2x^2-2kx+k^2-8k+24$의 그래프는 $x$축에 접할 때, $4k$의 값은? [4.9점]",
    "choices": [
      "$56$",
      "$48$",
      "$40$",
      "$32$",
      "$16$"
    ],
    "answer": "②",
    "solution": "첫 번째 이차함수의 그래프가 $x$축과 서로 다른 두 점에서 만나므로\n$\\dfrac{D_1}{4}=k^2-(k^2-3k+15)=3k-15>0 \\implies k>5$\n두 번째 이차함수의 그래프가 $x$축에 접하므로\n$\\dfrac{D_2}{4}=k^2-2(k^2-8k+24)=-k^2+16k-48=0$\n$k^2-16k+48=(k-4)(k-12)=0 \\implies k=4$ 또는 $k=12$\n$k>5$이므로 $k=12$이고 $4k=48$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수의 x축 교점 판별식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 판별식 연립만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수가 각각 $x$축과 서로 다른 두 점에서 만날 조건과 접할 조건을 연립하여 실수 $k$를 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "접선 조건 $D_2=0$에서 $k$의 후보를 구한 뒤 $D_1>0$ 부등식에 대입해 검증한다.",
    "decisiveStep": "$k^2-16k+48=0$의 근 $k=4, 12$ 중 $3k-15>0$을 만족하는 $k=12$를 택해 $4k=48$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "접선 조건 $D_2=0$에서 $k$의 후보를 구한 뒤 $D_1>0$ 부등식에 대입해 검증한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "$k>5$이므로 $k=12$이고 $4k=48$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 판별식 조건을 만족하는 실수 k를 구함"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "첫 번째 이차함수의 그래프가 $x$축과 서로 다른 두 점에서 만나므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2kx+k^2-3k+15$의 그래프는"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "그래프는 $x$축에 접할 때"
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
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "$-1\\le x\\le 3$일 때, 함수 $y=(x^2-2x+1)(x^2-2x-3)+7$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $Mm$의 값은? [5.1점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$28$"
    ],
    "answer": "④",
    "solution": "$t=x^2-2x+1=(x-1)^2$이라 하면 $-1\\le x\\le 3$에서\n$x=1$일 때 최솟값 $0$, $x=-1$ 또는 $x=3$일 때 최댓값 $4$를 가지므로 $0\\le t\\le 4$이다.\n주어진 함수는 $y=t(t-4)+7=t^2-4t+7=(t-2)^2+3$이다.\n$0\\le t\\le 4$에서 $t=2$일 때 최솟값 $m=3$, $t=0$ 또는 $t=4$일 때 최댓값 $M=7$이다.\n따라서 $Mm=7\\cdot 3=21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 사차함수 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 범위 산정 후 이차함수 최대·최소 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분을 치환한 사차함수의 제한 구간 $[-1, 3]$에서의 최댓값과 최솟값의 곱을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=x^2-2x+1=(x-1)^2$으로 치환해 $0\\le t\\le 4$를 구하고 $y=(t-2)^2+3$의 최대·최소를 구한다.",
    "decisiveStep": "$M=7$, $m=3$을 구해 $Mm=21$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$t=x^2-2x+1=(x-1)^2$으로 치환해 $0\\le t\\le 4$를 구하고 $y=(t-2)^2+3$의 최대·최소를 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$Mm$의 값은?",
            "evidenceType": "IMPLIED",
            "justification": "최댓값과 최솟값의 곱을 구함"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=x^2-2x+1=(x-1)^2$이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통부분을 t로 치환해 범위를 구함"
          }
        ],
        "given": [
          {
            "term": "함수",
            "src": "stem",
            "quote": "함수 $y=(x^2-2x+1)(x^2-2x-3)+7$의"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$, 최솟값을 $m$이라 하자."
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
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "이차방정식 $ax^2+bx+c=0$ ($a\\ne 0$)에 대하여, 민수는 $b$를 잘못 보고 풀어 두 근 $1\\pm 2i$를 얻었고, 지수는 $c$를 잘못 보고 풀어 두 근 $\\dfrac{2\\pm\\sqrt{7}}{3}$을 얻었다. 원래 이차방정식의 두 근을 $\\alpha$, $\\beta$라 할 때, $9(\\alpha^2+\\beta^2)$의 값은? (단, $a, b, c$는 실수이고 $i=\\sqrt{-1}$이다.) [5.2점]",
    "choices": [
      "$-82$",
      "$-74$",
      "$-68$",
      "$74$",
      "$82$"
    ],
    "answer": "②",
    "solution": "민수는 $a, c$를 바르게 보았으므로 원래 방정식의 두 근의 곱은\n$\\alpha\\beta=\\dfrac{c}{a}=(1+2i)(1-2i)=1+4=5$\n지수는 $a, b$를 바르게 보았으므로 원래 방정식의 두 근의 합은\n$\\alpha+\\beta=-\\dfrac{b}{a}=\\dfrac{2+\\sqrt{7}}{3}+\\dfrac{2-\\sqrt{7}}{3}=\\dfrac{4}{3}$\n따라서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=\\left(\\dfrac{4}{3}\\right)^2-2\\cdot 5=\\dfrac{16}{9}-10=-\\dfrac{74}{9}$이므로\n$9(\\alpha^2+\\beta^2)=-74$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계수 오독 복원 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱 복원 및 제곱합 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 학생이 계수를 각각 잘못 보고 구한 근으로부터 원래 이차방정식의 근과 계수의 관계를 복원해 대칭식의 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "올바른 두 근의 곱 $\\frac{c}{a}=5$와 올바른 두 근의 합 $-\\frac{b}{a}=\\frac{4}{3}$를 각각 구한다.",
    "decisiveStep": "$\\alpha^2+\\beta^2=\\left(\\frac{4}{3}\\right)^2-2(5)=-\\frac{74}{9}$에서 $9(\\alpha^2+\\beta^2)=-74$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "올바른 두 근의 곱 $\\frac{c}{a}=5$와 올바른 두 근의 합 $-\\frac{b}{a}=\\frac{4}{3}$를 각각 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$9(\\alpha^2+\\beta^2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "원래 방정식의 두 근의 곱은",
            "evidenceType": "IMPLIED",
            "justification": "잘못 보지 않은 계수들로부터 근과 계수의 관계를 복원함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $ax^2+bx+c=0$ ($a\\ne 0$)에 대하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$a, b, c$는 실수이고"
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
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "복소수 $z=a+bi$ ($a, b$는 실수, $b>0$)에 대하여 $\\dfrac{z}{z^2+3}$이 실수이고 $z+\\bar{z}=2$일 때, $3a^2+2b^2$의 값은? (단, $\\bar{z}$는 $z$의 켤레복소수이고 $i=\\sqrt{-1}$이다.) [5.3점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{z}{z^2+3}$이 실수이므로 그 켤레복소수와 같다.\n$\\dfrac{z}{z^2+3}=\\dfrac{\\bar{z}}{\\bar{z}^2+3} \\implies z(\\bar{z}^2+3)=\\bar{z}(z^2+3)$\n$z\\bar{z}(\\bar{z}-z)+3(z-\\bar{z})=0 \\implies (z-\\bar{z})(3-z\\bar{z})=0$\n$b>0$이므로 $z\\ne\\bar{z}$이고, 따라서 $z\\bar{z}=a^2+b^2=3$이다.\n또한 $z+\\bar{z}=2a=2$이므로 $a=1$, $b^2=3-1^2=2$이다.\n그러므로 $3a^2+2b^2=3(1)+2(2)=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 실수 조건 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 등식 인수분해만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수식 $\\frac{z}{z^2+3}$이 실수라는 조건과 켤레복소수 항등식을 결합해 허수 $z$의 절댓값 제곱 $z\\bar{z}=3$을 도출하고 대칭식의 값을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\frac{z}{z^2+3}=\\frac{\\bar{z}}{\\bar{z}^2+3}$을 정리한 $(z-\\bar{z})(z\\bar{z}-3)=0$에서 $z\\bar{z}=3$을 얻는다.",
    "decisiveStep": "$z+\\bar{z}=2$와 $z\\bar{z}=3$을 이용해 $a^2+b^2=3$, $a=1$, $b^2=2$에서 $3a^2+2b^2=7$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$\\frac{z}{z^2+3}=\\frac{\\bar{z}}{\\bar{z}^2+3}$을 정리한 $(z-\\bar{z})(z\\bar{z}-3)=0$에서 $z\\bar{z}=3$을 얻는다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$3a^2+2b^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "그 켤레복소수와 같다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a+bi$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$\\dfrac{z}{z^2+3}$이 실수이고"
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
    "points": 2,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "다항식 $(2x^2-3x+1)^2$의 전개식에서 $x^2$의 계수를 구하시오. [2점]",
    "choices": [],
    "answer": "$13$",
    "solution": "$(2x^2-3x+1)(2x^2-3x+1)$의 전개식에서 $x^2$항은\n$2x^2\\cdot 1+(-3x)\\cdot(-3x)+1\\cdot 2x^2=(4+9)x^2=13x^2$\n따라서 $x^2$의 계수는 $13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 구하기 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x^2항 선택 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식의 제곱 전개식에서 $x^2$의 계수를 구하는 단답형 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(2x^2-3x+1)^2$에서 $x^2$항이 나오는 곱의 조합을 모두 더한다.",
    "decisiveStep": "$2(2x^2)(1)+(-3x)^2=13x^2$에서 계수 $13$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_COEFFICIENT_EXTRACTION",
      "why": "$2(2x^2)(1)+(-3x)^2=13x^2$에서 계수 $13$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q15",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$(2x^2-3x+1)(2x^2-3x+1)$의 전개식에서",
            "evidenceType": "IMPLIED",
            "justification": "제곱 전개식에서 x^2항이 만들어지는 조합만 계산함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(2x^2-3x+1)^2$의 전개식에서"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수를 구하시오."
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
    "points": 3,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "이차함수 $y=x^2-3x+10$의 그래프가 직선 $y=2x+a-2$보다 항상 위쪽에 있도록 하는 정수 $a$의 최댓값을 구하시오. [3점]",
    "choices": [],
    "answer": "$5$",
    "solution": "이차함수의 그래프가 직선보다 항상 위쪽에 있으므로 모든 실수 $x$에 대하여\n$x^2-3x+10>2x+a-2 \\implies x^2-5x+(12-a)>0$\n판별식 $D=(-5)^2-4(12-a)<0$이어야 하므로\n$25-48+4a<0 \\implies 4a<23 \\implies a<\\dfrac{23}{4}$\n따라서 정수 $a$의 최댓값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 위치 관계 부등식 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프가 직선보다 항상 위쪽에 있을 조건을 판별식 부등식으로 세워 정수 매개변수의 최댓값을 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-3x+10>2x+a-2$가 모든 실수에 대해 성립하므로 판별식 $D<0$을 푼다.",
    "decisiveStep": "$25-4(12-a)<0$에서 $a<\\frac{23}{4}$를 구해 정수 최댓값 $5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-3x+10>2x+a-2$가 모든 실수에 대해 성립하므로 판별식 $D<0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_INTEGER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q16",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "정수 $a$의 최댓값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(-5)^2-4(12-a)<0$이어야 하므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-3x+10$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x+a-2$보다 항상 위쪽에 있도록 하는"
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
    "points": 4.5,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "수의 계산"
    ],
    "content": "$A=48^3+6\\times 48^2+12\\times 48+108$일 때, $A$의 값을 구하시오. [4.5점]",
    "choices": [],
    "answer": "$125100$",
    "solution": "$x=48$이라 하면\n$A=x^3+6x^2+12x+8+100=(x+2)^3+100$\n여기에 $x=48$을 대입하면\n$A=(48+2)^3+100=50^3+100=125000+100=125100$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식을 이용한 수의 계산 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 후 세제곱 식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 수의 거듭제곱 식을 문자로 치환하여 세제곱의 합 공식으로 간단히 계산하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$x=48$로 치환하여 $x^3+6x^2+12x+8+100=(x+2)^3+100$으로 변형한다.",
    "decisiveStep": "$(48+2)^3+100=50^3+100=125100$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$x=48$로 치환하여 $x^3+6x^2+12x+8+100=(x+2)^3+100$으로 변형한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q17",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$A$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x=48$이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "거듭제곱의 밑을 문자로 치환해 세제곱 공식을 적용함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$A=(48+2)^3+100=50^3+100=125000+100=125100$이다."
          }
        ],
        "condition": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$A=x^3+6x^2+12x+8+100=(x+2)^3+100$",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 전개 공식 구조로 분해함"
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
    "points": 5.5,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈",
      "몫과 나머지"
    ],
    "content": "최고차항의 계수가 $1$인 사차다항식 $P(x)=x^4+ax^3+bx^2+cx-12$를 $x^2-2x-3$으로 나누었을 때의 몫이 $x^2+3x+4$이고 나머지가 $0$일 때, $a-b+c$의 값을 구하는 과정을 서술하시오. [5.5점]",
    "choices": [],
    "answer": "$-11$",
    "solution": "나눗셈의 관계식에 의하여\n$P(x)=(x^2-2x-3)(x^2+3x+4)$\n우변을 전개하면\n$x^4+(3-2)x^3+(4-6-3)x^2+(-8-9)x-12=x^4+x^3-5x^2-17x-12$\n계수를 비교하면 $a=1$, $b=-5$, $c=-17$이다.\n따라서 $a-b+c=1-(-5)+(-17)=-11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 항등식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 후 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식의 나눗셈 항등식을 전개해 미정계수를 구한 뒤 계수의 선형결합을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$(x^2-2x-3)(x^2+3x+4)$를 전개하여 $a, b, c$를 비교한다.",
    "decisiveStep": "$a=1, b=-5, c=-17$을 구해 $a-b+c=-11$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
      "why": "$(x^2-2x-3)(x^2+3x+4)$를 전개하여 $a, b, c$를 비교한다."
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q18",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a-b+c$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면 $a=1$, $b=-5$, $c=-17$이다.",
            "evidenceType": "IMPLIED",
            "justification": "전개식과 원래 다항식의 동류항 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "사차다항식 $P(x)=x^4+ax^3+bx^2+cx-12$를"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $0$일 때"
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
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "복소수 조건"
    ],
    "content": "$16$ 이하의 자연수 $n$과 $18$ 이하의 자연수 $m$에 대하여 $n=2p$, $m=3q$ ($p, q$는 자연수)이고,\n$f(n, m)=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^n+\\left(\\dfrac{\\sqrt{3}+i}{2}\\right)^m=-1+i$\n를 만족시키는 순서쌍 $(n, m)$의 개수를 구하는 과정을 서술하시오. (단, $i=\\sqrt{-1}$) [10점]",
    "choices": [],
    "answer": "$8$",
    "solution": "$\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=-i$이므로 $n=2p$ ($1\\le p\\le 8$)에서 $\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^n=(-i)^p$이다.\n또한 $\\left(\\dfrac{\\sqrt{3}+i}{2}\\right)^3=i$이므로 $m=3q$ ($1\\le q\\le 6$)에서 $\\left(\\dfrac{\\sqrt{3}+i}{2}\\right)^m=i^q$이다.\n$(-i)^p+i^q=-1+i$가 성립하려면 다음 두 경우 중 하나여야 한다.\n1) $(-i)^p=-1$이고 $i^q=i$인 경우: $p\\in\\{2, 6\\}$, $q\\in\\{1, 5\\}$이므로 $2\\times 2=4$개\n2) $(-i)^p=i$이고 $i^q=-1$인 경우: $p\\in\\{3, 7\\}$, $q\\in\\{2, 6\\}$이므로 $2\\times 2=4$개\n따라서 구하는 순서쌍 $(n, m)$의 개수는 $4+4=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱 주기 결합 고난도 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기표 작성 및 순서쌍 계수만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기가 $8$인 복소수와 주기가 $12$인 복소수의 거듭제곱 합이 $-1+i$가 되는 조건을 만족하는 자연수 순서쌍을 체계적으로 세는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$\\left(\\frac{1-i}{\\sqrt{2}}\\right)^n$ ($n=2p$)의 $4$주기($-i, -1, i, 1$)와 $\\left(\\frac{\\sqrt{3}+i}{2}\\right)^m$ ($m=3q$)의 $4$주기($i, -1, -i, 1$)를 조합해 $-1+i$가 되는 경우를 찾는다.",
    "decisiveStep": "두 거듭제곱의 주기는 각각 $(-i)^p$와 $i^q$로 환원되고, 두 허용 나머지쌍은 각각 $2\\times2=4$순서쌍을 주므로 전체는 $4+4=8$개다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "$\\left(\\frac{1-i}{\\sqrt{2}}\\right)^n$ ($n=2p$)의 $4$주기($-i, -1, i, 1$)와 $\\left(\\frac{\\sqrt{3}+i}{2}\\right)^m$ ($m=3q$)의 $4$주기($i, -1, -i, 1$)를 조합해 $-1+i$가 되는 경우를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "순서쌍 $(n, m)$의 개수를 구하는"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=-i$이므로",
            "evidenceType": "IMPLIED",
            "justification": "복소수의 제곱과 세제곱의 주기성을 이용해 경우를 나눔"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$16$ 이하의 자연수 $n$과 $18$ 이하의 자연수 $m$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$f(n, m)=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^n+\\left(\\dfrac{\\sqrt{3}+i}{2}\\right)^m=-1+i$"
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
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "이차함수 $y=-x^2+8x$의 그래프가 직선 $y=ax+b$와 한 점 $C$에서 접할 때, 점 $C$에서 $x$축에 내린 수선의 발을 $D$라 하고 직선 $y=ax+b$의 $x$절편과 $y$절편을 각각 $A$, $B$라 하자. 두 삼각형 $ABO$와 $ACD$에서 큰 삼각형의 넓이가 작은 삼각형의 넓이의 $9$배가 되도록 하는 실수 $a$, $b$에 대하여 $|b|$의 값을 구하는 과정을 서술하시오. (단, $0<a<8$, $b\\ne 0$이고 $O$는 원점이다.) [10점]",
    "choices": [],
    "answer": "$4$",
    "solution": "접점 $C$의 $x$좌표를 $t$라 하면 방정식 $-x^2+8x=ax+b$, 즉 $x^2-(8-a)x+b=0$이 중근 $x=t$를 가지므로\n$t=\\dfrac{8-a}{2} \\implies a=8-2t$, $b=t^2>0$이다.\n$0<a<8$이므로 $0<8-2t<8 \\implies 0<t<4$이다.\n직선 $y=(8-2t)x+t^2$의 $x$절편은 $A\\left(-\\dfrac{t^2}{8-2t}, 0\\right)$, $y$절편은 $B(0, t^2)$이다.\n두 직각삼각형 $ABO$와 $ACD$는 $\\angle BAO$가 공통이므로 닮음이고, 넓이의 비가 $1:9$ 또는 $9:1$이므로 닮음비는 $1:3$ 또는 $3:1$이다.\n$\\overline{OA}=\\dfrac{t^2}{8-2t}$, $\\overline{OD}=t$이고 $A$는 $x$축 음의 부분, $D$는 $x$축 양의 부분에 있으므로 $\\overline{DA}=\\overline{OA}+t>\\overline{OA}$이다.\n따라서 $\\triangle ACD$가 큰 삼각형이므로 $\\overline{OA}:\\overline{DA}=1:3$, 즉 $\\overline{DA}=3\\overline{OA} \\implies t=2\\overline{OA}$이다.\n$t=2\\cdot\\dfrac{t^2}{8-2t} \\implies 8-2t=2t \\implies 4t=8 \\implies t=2$ ($0<t<4$ 만족)\n따라서 $b=t^2=4$이므로 $|b|=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 접선과 닮음 삼각형 넓이 비 고난도 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중근 조건과 닮음비 방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 $y=-x^2+8x$의 접선과 좌표축·수선의 발이 만드는 두 닮음 직각삼각형의 넓이 비로부터 접선의 방정식을 역산하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "접점 $C(t, -t^2+8t)$에서의 접선 $y=(8-2t)x+t^2$와 닮음비 $\\overline{OA}:\\overline{DA}=1:3$ 또는 $3:1$을 적용한다.",
    "decisiveStep": "$b=t^2>0$이고 $a=8-2t$ ($0<a<8$)일 때 닮음비에서 $t=2$만 조건을 만족함을 확인해 $|b|=4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "접점 $C(t, -t^2+8t)$에서의 접선 $y=(8-2t)x+t^2$와 닮음비 $\\overline{OA}:\\overline{DA}=1:3$ 또는 $3:1$을 적용한다."
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "$|b|$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "solution",
            "quote": "닮음이고",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+8x$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "직선 $y=ax+b$와 한 점 $C$에서 접할 때"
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
