/* 2023학년도 한영고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "23_한영고_1학기_중간_고1_유사2";
window.examDisplayTitle = "23_한영고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "23_한영고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/23_한영고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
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
    "wide": false,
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
    "content": "두 다항식 $A=2x^2+3x-1$, $B=x^2-2x+5$에 대하여 $2A-B=3x^2+ax+b$일 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [3.6점]",
    "choices": [
      "$-1$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$2A-B=2(2x^2+3x-1)-(x^2-2x+5)=4x^2+6x-2-x^2+2x-5=3x^2+8x-7$이다.\n따라서 $a=8$, $b=-7$이므로 $a+b=8+(-7)=1$이다.",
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
    "difficultyReason": "두 이차다항식의 일차결합 $2A-B$를 계산해 일차항 계수와 상수항의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-B=2(2x^2+3x-1)-(x^2-2x+5)$의 동류항을 정리한다.",
    "decisiveStep": "$3x^2+8x-7$에서 $a=8, b=-7$을 구해 $a+b=1$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2A-B=2(2x^2+3x-1)-(x^2-2x+5)$의 동류항을 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^2+3x-1$, $B=x^2-2x+5$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "따라서 $a=8$, $b=-7$이므로",
            "evidenceType": "IMPLIED",
            "justification": "전개 정리한 식과 우변의 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "두 상수 $a$, $b$에 대하여"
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
    "content": "등식 $(x-y)+(x+y)i=4+2i$를 만족시키는 실수 $x$, $y$에 대하여 $x^2-y^2$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "복소수가 서로 같을 조건에 의하여 $x-y=4$, $x+y=2$이다.\n따라서 $x^2-y^2=(x-y)(x+y)=4\\cdot 2=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등과 합차 공식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 곱셈만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수가 서로 같을 조건으로 $x-y$와 $x+y$의 값을 얻은 뒤 합차 공식을 적용해 $x^2-y^2$을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x-y=4$, $x+y=2$를 구해 $x^2-y^2=(x-y)(x+y)$를 계산한다.",
    "decisiveStep": "$4\\cdot 2=8$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$x-y=4$, $x+y=2$를 구해 $x^2-y^2=(x-y)(x+y)$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(x-y)+(x+y)i=4+2i$를"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x^2-y^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^2-y^2=(x-y)(x+y)=4\\cdot 2=8$이다.",
            "evidenceType": "IMPLIED",
            "justification": "실수부·허수부 비교 후 합차 공식을 적용함"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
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
    "content": "이차함수 $y=-3x^2+12x-5$가 $x=a$에서 최댓값 $b$를 가질 때, $a+b$의 값은? [3.8점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$y=-3x^2+12x-5=-3(x-2)^2+7$이므로 $x=2$에서 최댓값 $7$을 갖는다.\n따라서 $a=2$, $b=7$이므로 $a+b=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 표준형 최댓값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변환만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수를 표준형으로 변형해 최댓값 위치와 최댓값의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=-3(x-2)^2+7$로 변형하여 $a=2, b=7$을 구한다.",
    "decisiveStep": "$a+b=2+7=9$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=-3(x-2)^2+7$로 변형하여 $a=2, b=7$을 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-3x^2+12x-5$가"
          }
        ],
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
            "quote": "=-3(x-2)^2+7$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차함수를 표준형으로 변형해 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값 $b$를 가질 때"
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
    "points": 3.8,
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
    "content": "$a^2+b^2+c^2=14$, $ab+bc+ca=-5$일 때, 양수 $a+b+c$의 값은? [3.8점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)=14+2(-5)=4$이다.\n$a+b+c$가 양수이므로 $a+b+c=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 문자 곱셈 공식 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 수의 제곱의 합과 두 수씩 곱한 합으로부터 세 수의 합을 역산하는 곱셈공식 문항이다.",
    "level": "하",
    "primaryMethod": "$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$에 값을 대입해 양수 제곱근을 취한다.",
    "decisiveStep": "$(a+b+c)^2=14+2(-5)=4$에서 양수 조건으로 $a+b+c=2$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$에 값을 대입해 양수 제곱근을 취한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭식",
            "src": "stem",
            "quote": "$a^2+b^2+c^2=14$, $ab+bc+ca=-5$일 때"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "양수 $a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)=14+2(-5)=4$이다.",
            "evidenceType": "IMPLIED",
            "justification": "세 수의 합의 제곱 공식을 적용함"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a+b+c$의 값은?"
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
    "points": 4.0,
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
      "근의 합·곱"
    ],
    "content": "이차방정식 $2x^2-5x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $(\\alpha-2)(\\beta-2)$의 값은? [4.0점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=\\dfrac{5}{2}$, $\\alpha\\beta=2$이다.\n따라서 $(\\alpha-2)(\\beta-2)=\\alpha\\beta-2(\\alpha+\\beta)+4=2-2\\cdot\\dfrac{5}{2}+4=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 전개 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $2$인 이차방정식에서 근과 계수의 관계로 합과 곱을 구한 뒤 $(\\alpha-2)(\\beta-2)$를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=\\frac{5}{2}$, $\\alpha\\beta=2$를 전개식 $\\alpha\\beta-2(\\alpha+\\beta)+4$에 대입한다.",
    "decisiveStep": "$2-2\\cdot\\frac{5}{2}+4=1$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=\\frac{5}{2}$, $\\alpha\\beta=2$를 전개식 $\\alpha\\beta-2(\\alpha+\\beta)+4$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2-5x+4=0$의 두 근을"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$(\\alpha-2)(\\beta-2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "$\\alpha\\beta=2$이다."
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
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
      "미정계수 결정"
    ],
    "content": "다항식 $P(x)=x^3+ax^2+bx-4$를 $x-1$로 나누었을 때의 나머지가 $-6$이고, $x+2$로 나누었을 때의 나머지가 $6$이다. 두 상수 $a$, $b$에 대하여 $a-b$의 값은? [4.2점]",
    "choices": [
      "$7$",
      "$5$",
      "$3$",
      "$-3$",
      "$-7$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의하여 $P(1)=1+a+b-4=-6 \\implies a+b=-3$이고,\n$P(-2)=-8+4a-2b-4=6 \\implies 4a-2b=18 \\implies 2a-b=9$이다.\n두 식을 더하면 $3a=6 \\implies a=2$, $b=-5$이므로 $a-b=2-(-5)=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 연립만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 두 미정계수 $a, b$에 관한 연립일차방정식을 세워 풀고 $a-b$를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(1)=-6$, $P(-2)=6$을 연립해 $a=2, b=-5$를 구한다.",
    "decisiveStep": "$a+b=-3$, $2a-b=9$에서 $3a=6 \\implies a=2, b=-5$를 구해 $a-b=7$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(1)=-6$, $P(-2)=6$을 연립해 $a=2, b=-5$를 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+ax^2+bx-4$를"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a-b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "두 식을 더하면 $3a=6",
            "evidenceType": "IMPLIED",
            "justification": "나머지정리로 얻은 두 식을 연립해 a, b를 구함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "두 상수 $a$, $b$에 대하여"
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
    "points": 4.2,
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
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "$f(x)=x^3-x^2-8x+12$일 때, 인수분해를 이용하여 $f(22)$의 값을 구하면? [4.2점]",
    "choices": [
      "$8000$",
      "$8500$",
      "$9000$",
      "$9500$",
      "$10000$"
    ],
    "answer": "⑤",
    "solution": "$f(2)=8-4-16+12=0$이므로 조립제법으로 인수분해하면\n$f(x)=(x-2)(x^2+x-6)=(x-2)^2(x+3)$이다.\n따라서 $f(22)=(22-2)^2(22+3)=20^2\\cdot 25=10000$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해를 이용한 수의 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 인수분해와 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 인수분해하여 $(x-2)^2(x+3)$ 꼴로 바꾼 뒤 $x=22$에서의 함숫값을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "조립제법으로 $f(x)=(x-2)^2(x+3)$을 구하고 $x=22$를 대입한다.",
    "decisiveStep": "$f(22)=(22-2)^2(22+3)=400\\cdot 25=10000$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "조립제법으로 $f(x)=(x-2)^2(x+3)$을 구하고 $x=22$를 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$f(x)=x^3-x^2-8x+12$일 때"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$f(22)$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해를 이용하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법으로 인수분해하면"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "이차방정식 $2x^2+ax+b=0$의 한 근이 $1-3i$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4.4점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "$a, b$가 실수이므로 한 근이 $1-3i$이면 다른 한 근은 $1+3i$이다.\n근과 계수의 관계에 의하여 $-\\dfrac{a}{2}=(1-3i)+(1+3i)=2 \\implies a=-4$,\n$\\dfrac{b}{2}=(1-3i)(1+3i)=1+9=10 \\implies b=20$이다.\n따라서 $a+b=-4+20=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실계수 이차방정식 켤레근 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $2$인 실계수 이차방정식의 켤레근 성질로 다른 근 $1+3i$를 찾아 $a+b$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "켤레근 $1+3i$와 근과 계수의 관계로 $-\\frac{a}{2}=2$, $\\frac{b}{2}=10$을 구한다.",
    "decisiveStep": "$a=-4, b=20$을 구해 $a+b=16$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "켤레근 $1+3i$와 근과 계수의 관계로 $-\\frac{a}{2}=2$, $\\frac{b}{2}=10$을 구한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2+ax+b=0$의 한 근이 $1-3i$일 때"
          }
        ],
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
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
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
    "content": "$a-b=3$, $ab=4$일 때, $(a^3-a^2+a)-(b^3-b^2+b)$의 값은? (단, $a>0$, $b>0$) [4.4점]",
    "choices": [
      "$51$",
      "$54$",
      "$57$",
      "$60$",
      "$63$"
    ],
    "answer": "①",
    "solution": "$(a+b)^2=(a-b)^2+4ab=9+16=25$이고 $a>0, b>0$이므로 $a+b=5$이다.\n$a^3-b^3=(a-b)^3+3ab(a-b)=27+3\\cdot 4\\cdot 3=63$, $a^2-b^2=(a+b)(a-b)=5\\cdot 3=15$이다.\n따라서 $(a^3-b^3)-(a^2-b^2)+(a-b)=63-15+3=51$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형 복합 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a-b$와 $ab$가 주어졌을 때 먼저 양수 $a+b$를 구한 뒤 $(a^3-b^3)-(a^2-b^2)+(a-b)$를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(a+b)^2=(a-b)^2+4ab=25$에서 $a+b=5$를 구하고 각 차수별 대칭식 값을 합산한다.",
    "decisiveStep": "$a^3-b^3=63$, $a^2-b^2=15$, $a-b=3$으로 $63-15+3=51$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$(a+b)^2=(a-b)^2+4ab=25$에서 $a+b=5$를 구하고 각 차수별 대칭식 값을 합산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭식",
            "src": "stem",
            "quote": "$a-b=3$, $ab=4$일 때"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$(a^3-a^2+a)-(b^3-b^2+b)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$a^3-b^3=(a-b)^3+3ab(a-b)=27+3\\cdot 4\\cdot 3=63$",
            "evidenceType": "IMPLIED",
            "justification": "곱셈공식 변형으로 각 차수의 차를 계산함"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "$a>0$, $b>0$"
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
    "points": 4.6,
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
    "content": "등식 $\\dfrac{x+yi}{2+i}=\\dfrac{1}{i^{10}}+\\dfrac{1}{i^{11}}+\\dfrac{1}{i^{12}}$를 만족시키는 실수 $x$, $y$에 대하여 $x-y$의 값은? (단, $i=\\sqrt{-1}$) [4.6점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{1}{i^{10}}=\\dfrac{1}{i^2}=-1$, $\\dfrac{1}{i^{11}}=\\dfrac{1}{-i}=i$, $\\dfrac{1}{i^{12}}=1$이므로 우변은 $-1+i+1=i$이다.\n양변에 $2+i$를 곱하면 $x+yi=i(2+i)=-1+2i$이므로 $x=-1$, $y=2$이고 $x-y=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 나눗셈과 거듭제곱 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기성 정리와 복소수 곱셈만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 형태 허수단위 거듭제곱 합을 먼저 간단히 한 뒤 양변에 $2+i$를 곱해 $x, y$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "우변을 $-1+i+1=i$로 정리하고 $x+yi=i(2+i)=-1+2i$를 계산한다.",
    "decisiveStep": "$x=-1, y=2$를 구해 $x-y=-3$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "우변을 $-1+i+1=i$로 정리하고 $x+yi=i(2+i)=-1+2i$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $\\dfrac{x+yi}{2+i}=\\dfrac{1}{i^{10}}+\\dfrac{1}{i^{11}}+\\dfrac{1}{i^{12}}$를"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x-y$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "우변은 $-1+i+1=i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "i^4=1 주기성으로 각 역수 거듭제곱을 간단히 함"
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "부등식 $|2x-5|\\le 7$을 만족시키는 모든 정수 $x$의 값의 합을 $M$이라 할 때, $M$의 값은? [4.6점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "⑤",
    "solution": "$-7\\le 2x-5\\le 7 \\implies -2\\le 2x\\le 12 \\implies -1\\le x\\le 6$이다.\n만족시키는 정수 $x$는 $-1, 0, 1, 2, 3, 4, 5, 6$이므로 $M=-1+0+1+2+3+4+5+6=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 일차부등식 정수해 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 풀이와 정수 합산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$의 계수가 $2$인 절댓값 일차부등식 $|2x-5| \\le 7$의 해 범위 속 정수 해를 모두 구해 더하는 문항이다.",
    "level": "중",
    "primaryMethod": "$-7 \\le 2x-5 \\le 7$을 풀어 $-1 \\le x \\le 6$을 얻고 정수를 합산한다.",
    "decisiveStep": "$-1+0+1+2+3+4+5+6=20$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "$-7 \\le 2x-5 \\le 7$을 풀어 $-1 \\le x \\le 6$을 얻고 정수를 합산한다."
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "부등식 $|2x-5|\\le 7$을"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 정수 $x$의 값의 합을 $M$이라 할 때,"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|2x-5|\\le 7$을",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $x$의 값의 합을"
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "부피가 $\\pi(x^3+5x^2+8x+4)$인 원기둥이 있다. 이 원기둥의 밑면의 반지름의 길이와 높이가 모두 $x$의 계수가 $1$인 일차식으로 나타내어질 때, 이 원기둥의 겉넓이를 $\\pi f(x)$라 하자. 이때 $f(3)$의 값은? (단, $x>0$) [4.8점]",
    "choices": [
      "$72$",
      "$78$",
      "$84$",
      "$90$",
      "$96$"
    ],
    "answer": "④",
    "solution": "$x^3+5x^2+8x+4=(x+2)(x^2+3x+2)=(x+2)^2(x+1)$이다.\n원기둥의 부피가 $\\pi r^2 h$이므로 반지름의 길이는 $x+2$, 높이는 $x+1$이다.\n겉넓이는 $2\\pi r^2+2\\pi rh=2\\pi(x+2)^2+2\\pi(x+2)(x+1)=2\\pi(x+2)(2x+3)$이므로 $f(x)=2(x+2)(2x+3)$이다.\n따라서 $f(3)=2\\cdot 5\\cdot 9=90$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 인수분해 원기둥 활용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 겉넓이 공식만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 $(x+2)^2(x+1)$로 인수분해해 원기둥의 반지름과 높이를 식별한 뒤 겉넓이 식을 세워 함숫값을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$x^3+5x^2+8x+4=(x+2)^2(x+1)$에서 $r=x+2, h=x+1$을 얻고 겉넓이 $2\\pi r(r+h)$를 계산한다.",
    "decisiveStep": "$f(x)=2(x+2)(2x+3)$을 구해 $f(3)=2\\cdot 5\\cdot 9=90$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^3+5x^2+8x+4=(x+2)^2(x+1)$에서 $r=x+2, h=x+1$을 얻고 겉넓이 $2\\pi r(r+h)$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "부피가 $\\pi(x^3+5x^2+8x+4)$인 원기둥이 있다."
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$f(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(x+2)^2(x+1)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "부피 다항식을 (반지름)^2*(높이) 꼴로 인수분해함"
          }
        ],
        "condition": [
          {
            "term": "부피",
            "src": "stem",
            "quote": "부피가 $\\pi(x^3+5x^2+8x+4)$인"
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "임의의 자연수 $n$에 대하여 $a_n=\\left(\\dfrac{1+i}{1-i}\\right)^n-\\left(\\dfrac{1-i}{1+i}\\right)^n$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [4.8점]\n<보기>\nㄱ. $a_{10}=0$\nㄴ. $a_{2n+1}=a_{2n+5}$\nㄷ. $a_1+a_2+a_3+\\cdots+a_{50}=2i$\nㄹ. $a_1-a_2+a_3-a_4+\\cdots+a_{49}-a_{50}=0$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "$\\dfrac{1+i}{1-i}=i$, $\\dfrac{1-i}{1+i}=-i$이므로 $a_n=i^n-(-i)^n$이다.\n$a_1=2i, a_2=0, a_3=-2i, a_4=0$으로 주기 $4$를 반복한다.\nㄱ. $a_{10}=a_2=0$ (참)\nㄴ. 주기가 $4$이므로 $a_{2n+5}=a_{2n+1}$ (참)\nㄷ. 연속된 $4$항의 합이 $0$이므로 $a_1+\\cdots+a_{50}=a_{49}+a_{50}=a_1+a_2=2i$ (참)\nㄹ. 짝수 번째 항이 모두 $0$이므로 교대합도 $2i\\neq 0$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 수열 주기성 보기 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4주기 분석만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수열 $a_n=i^n-(-i)^n$의 홀짝성과 $4$주기를 파악해 교대합과 일반합의 차이를 판정하는 문항이다.",
    "level": "상",
    "primaryMethod": "$a_n=i^n-(-i)^n$이 짝수항에서 $0$, 홀수항에서 $\\pm 2i$임을 이용해 네 보기를 검증한다.",
    "decisiveStep": "짝수항이 모두 $0$이므로 교대합과 일반합이 모두 $2i$로 같음을 밝혀 ㄹ이 거짓임을 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$a_n=i^n-(-i)^n$이 짝수항에서 $0$, 홀수항에서 $\\pm 2i$임을 이용해 네 보기를 검증한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$a_n=\\left(\\dfrac{1+i}{1-i}\\right)^n-\\left(\\dfrac{1-i}{1+i}\\right)^n$일 때"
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
            "term": "주기",
            "src": "solution",
            "quote": "주기 $4$를 반복한다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "임의의 자연수 $n$에 대하여"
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
    "points": 5.0,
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
    "content": "최고차항의 계수가 $1$인 사차식 $f(x)$를 $(x-1)^3$으로 나누었을 때의 몫 $Q(x)$, 나머지 $R(x)$가 다음 조건을 만족시킨다. [5.0점]\n(가) $R(x)$의 차수는 $Q(x)$의 차수보다 크지 않다.\n(나) $R(2)=R(4)$\n다항식 $f(x)$를 $x-1$로 나누었을 때의 몫 $g(x)$를 $x-2$로 나누었을 때의 나머지가 $5$일 때, $f(0)-R(0)$의 값은?",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$"
    ],
    "answer": "④",
    "solution": "$f(x)$가 최고차항 계수 $1$인 사차식이므로 $(x-1)^3$으로 나눈 몫은 $Q(x)=x+k$ (일차식)이다.\n(가)에서 $R(x)$는 일차 이하이고 (나)에서 $R(2)=R(4)$이므로 $R(x)=c$ (상수)이다.\n따라서 $f(x)=(x-1)^3(x+k)+c=(x-1)\\{(x-1)^2(x+k)\\}+c$이므로 $g(x)=(x-1)^2(x+k)$이다.\n$g(2)=(2-1)^2(2+k)=5 \\implies k=3$이므로 $f(0)-R(0)=(-1)^3\\cdot 3+c-c=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고차식 나눗셈 차수 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 추론과 나머지정리만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지의 차수 제한과 $R(2)=R(4)$로부터 $R(x)$가 상수임을 추론하고, 몫 $g(x)$의 나머지 조건으로 $f(x)$를 결정하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$\\deg R \\le 1$이고 $R(2)=R(4)$이므로 $R(x)=c$라 두고, $g(x)=(x-1)^2(x+k)$에 $g(2)=5$를 대입한다.",
    "decisiveStep": "$k=3$을 구해 $f(0)-R(0)=(-1)^3(3)=-3$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$\\deg R \\le 1$이고 $R(2)=R(4)$이므로 $R(x)=c$라 두고, $g(x)=(x-1)^2(x+k)$에 $g(2)=5$를 대입한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "사차식 $f(x)$를 $(x-1)^3$으로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$f(0)-R(0)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$g(2)=(2-1)^2(2+k)=5",
            "evidenceType": "IMPLIED",
            "justification": "x-2로 나눈 나머지를 g(2)=5로 해석함"
          }
        ],
        "condition": [
          {
            "term": "최고차항",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인"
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
    "points": 5.2,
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
    "content": "$0\\le x\\le 2$에서 이차함수 $y=-x^2+2ax$의 최댓값이 $8$일 때, 실수 $a$의 값은? [5.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$y=-(x-a)^2+a^2$의 축은 $x=a$이다.\n(i) $a<0$일 때: 최댓값은 $x=0$일 때 $0\\neq 8$ (불가)\n(ii) $0\\le a\\le 2$일 때: 최댓값은 $a^2\\le 4<8$ (불가)\n(iii) $a>2$일 때: 최댓값은 $x=2$일 때 $-4+4a=8 \\implies a=3$ ($a>2$ 만족)\n따라서 $a=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 이차함수 최댓값 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "축 위치 분류만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한 범위 $0 \\le x \\le 2$에서 축 $x=a$의 위치별로 최댓값이 $8$이 되는지 검증하여 유효한 $a$를 결정하는 문항이다.",
    "level": "상",
    "primaryMethod": "$a<0$, $0 \\le a \\le 2$, $a>2$로 나누어 최댓값이 $8$인 경우를 찾는다.",
    "decisiveStep": "$0 \\le a \\le 2$에서는 최댓값 $a^2 \\le 4<8$로 불가능하고 $a>2$에서 $4a-4=8 \\implies a=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$a<0$, $0 \\le a \\le 2$, $a>2$로 나누어 최댓값이 $8$인 경우를 찾는다."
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
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+2ax$의 최댓값이 $8$일 때"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $a<0$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "대칭축 x=a의 위치에 따라 최댓값 지점을 분류함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$0\\le x\\le 2$에서"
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
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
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
    "content": "[단답형 1] 등식 $(2a-4)x+ab+6=0$이 $x$의 값에 관계없이 항상 성립할 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$-1$",
    "solution": "$x$에 대한 항등식이므로 $2a-4=0 \\implies a=2$이고 $ab+6=2b+6=0 \\implies b=-3$이다.\n따라서 $a+b=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 계수비교 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차항과 상수항을 0으로 두면 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$에 대한 항등식 계수 비교로 두 미정계수를 구해 합을 계산하는 단답형 문항이다.",
    "level": "하",
    "primaryMethod": "$2a-4=0$, $ab+6=0$에서 $a=2, b=-3$을 구한다.",
    "decisiveStep": "$a+b=2+(-3)=-1$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$2a-4=0$, $ab+6=0$에서 $a=2, b=-3$을 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q16",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(2a-4)x+ab+6=0$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$x$에 대한 항등식이므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "항상성립",
            "src": "stem",
            "quote": "$x$의 값에 관계없이 항상 성립할 때"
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
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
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
    "content": "[단답형 2] 이차방정식 $2x^2-6x+k=0$이 실근을 가지지 않도록 하는 최소의 정수 $k$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$5$",
    "solution": "실근을 가지지 않으므로 판별식 $\\dfrac{D}{4}=(-3)^2-2k=9-2k<0 \\implies k>\\dfrac{9}{2}$이다.\n따라서 최소의 정수 $k$는 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 허근 조건 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 실근을 갖지 않을 판별식 조건 $D/4<0$을 풀어 최소 정수를 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$D/4=(-3)^2-2k<0$에서 $k>\\frac{9}{2}$를 구한다.",
    "decisiveStep": "$k>4.5$를 만족하는 최소 정수 $5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$D/4=(-3)^2-2k<0$에서 $k>\\frac{9}{2}$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q17",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2-6x+k=0$이"
          }
        ],
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "최소의 정수 $k$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-3)^2-2k=9-2k<0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을 가지지 않도록 하는"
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
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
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
    "content": "[단답형 3] 삼차방정식 $x^3-4x^2-9x+36=0$의 모든 양의 실근의 합을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$7$",
    "solution": "$x^2(x-4)-9(x-4)=(x-4)(x^2-9)=(x-4)(x-3)(x+3)=0$이므로 $x=4, 3, -3$이다.\n따라서 모든 양의 실근의 합은 $4+3=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 인수분해 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 인수분해해 세 실근을 구한 뒤 양의 실근만 골라 합을 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-4)(x^2-9)=0$으로 인수분해해 양의 실근 $4, 3$을 더한다.",
    "decisiveStep": "$x=4, 3, -3$ 중 양의 실근 $4+3=7$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$(x-4)(x^2-9)=0$으로 인수분해해 양의 실근 $4, 3$을 더한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q18",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-4x^2-9x+36=0$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 양의 실근의 합을 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(x-4)(x-3)(x+3)=0$이므로",
            "evidenceType": "IMPLIED",
            "justification": "공통인수 x-4로 묶어 세 일차식의 곱으로 인수분해함"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "모든 양의 실근의 합을",
            "evidenceType": "IMPLIED",
            "justification": "양수인 실근만 선별해 합함"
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
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "[서술형 1] 다항식 $(x^2-x)(x^2-5x+6)+k$가 어떤 이차식 $f(x)$의 완전제곱식으로 인수분해될 때, 상수 $k$와 $f(4)$의 합 $k+f(4)$를 구하시오. (단, $f(x)$의 최고차항의 계수는 양수이다.) [7.0점]",
    "choices": [],
    "answer": "$6$",
    "solution": "$(x^2-x)(x^2-5x+6)+k=x(x-1)(x-2)(x-3)+k=(x^2-3x)(x^2-3x+2)+k$이다.\n$x^2-3x=t$라 하면 $t^2+2t+k$가 완전제곱식이 되어야 하므로 $k=1$이고, $(t+1)^2=(x^2-3x+1)^2$이다.\n$f(x)=x^2-3x+1$이므로 $f(4)=4^2-3\\cdot 4+1=5$이고 $k+f(4)=1+5=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환 완전제곱식 인수분해 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 완전제곱식 조건만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱 $x(x-1)(x-2)(x-3)+k$를 치환해 완전제곱식이 되도록 $k$와 $f(x)$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-3x=t$로 치환하여 $t^2+2t+k=(t+1)^2$에서 $k=1, f(x)=x^2-3x+1$을 구한다.",
    "decisiveStep": "$f(4)=5$를 구해 $k+f(4)=6$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^2-3x=t$로 치환하여 $t^2+2t+k=(t+1)^2$에서 $k=1, f(x)=x^2-3x+1$을 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x^2-x)(x^2-5x+6)+k$가"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$k+f(4)$를 구하시오."
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x^2-3x=t$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통부분 x^2-3x를 t로 치환함"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "stem",
            "quote": "완전제곱식으로 인수분해될 때"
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
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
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
    "content": "[서술형 2] 이차함수 $f(x)=x^2-6x+k$에 대하여 이차함수 $y=f(x)+2$의 그래프는 $x$축에 접한다. 이차함수 $y=f(x)$의 그래프와 $x$축의 두 교점의 $x$좌표를 각각 $\\alpha$, $\\beta$라 할 때, $\\alpha\\beta+k$의 값을 구하시오. [7.0점]",
    "choices": [],
    "answer": "$14$",
    "solution": "$y=f(x)+2=x^2-6x+k+2$의 그래프가 $x$축에 접하므로 판별식 $\\dfrac{D}{4}=(-3)^2-(k+2)=7-k=0 \\implies k=7$이다.\n$f(x)=x^2-6x+7=0$의 두 근이 $\\alpha, \\beta$이므로 근과 계수의 관계에 의하여 $\\alpha\\beta=7$이다.\n따라서 $\\alpha\\beta+k=7+7=14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 접선과 근과 계수 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 이차함수의 $x$축 접선 조건으로 $k$를 구하고 원래 이차함수의 $x$절편 곱을 결합하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-6x+k+2=0$의 판별식 $D/4=0$으로 $k=7$을 구하고 근과 계수의 관계로 $\\alpha\\beta=7$을 구한다.",
    "decisiveStep": "$k=7$, $\\alpha\\beta=7$에서 $\\alpha\\beta+k=14$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$x^2-6x+k+2=0$의 판별식 $D/4=0$으로 $k=7$을 구하고 근과 계수의 관계로 $\\alpha\\beta=7$을 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-6x+k$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\alpha\\beta+k$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-3)^2-(k+2)=7-k=0",
            "evidenceType": "NAMED"
          },
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha\\beta=7$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "$x$축에 접한다."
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
    "layoutTag": "essay",
    "wide": false,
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
    "content": "[서술형 3] 연립일차부등식 $\\begin{cases} 4x-a<5x+a \\\\ 5x-a\\le 2x+3b \\end{cases}$의 해가 $-6<x\\le 4$일 때, 두 상수 $a$, $b$에 대하여 $ab$의 값을 구하시오. [6.0점]",
    "choices": [],
    "answer": "$9$",
    "solution": "첫째 부등식에서 $x>-2a$, 둘째 부등식에서 $3x\\le a+3b \\implies x\\le\\dfrac{a+3b}{3}$이다.\n해가 $-6<x\\le 4$이므로 $-2a=-6 \\implies a=3$이고 $\\dfrac{3+3b}{3}=1+b=4 \\implies b=3$이다.\n따라서 $ab=3\\cdot 3=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 해 경계 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 경계 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립일차부등식의 해가 $-6<x\\le 4$가 되도록 각 부등식의 경계를 비교해 $a, b$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x>-2a$와 $x\\le\\frac{a+3b}{3}$의 양 끝값을 $-6, 4$와 비교해 $a=3, b=3$을 구한다.",
    "decisiveStep": "$-2a=-6 \\implies a=3$, $1+b=4 \\implies b=3$을 구해 $ab=9$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "$x>-2a$와 $x\\le\\frac{a+3b}{3}$의 양 끝값을 $-6, 4$와 비교해 $a=3, b=3$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_한영고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "연립일차부등식 $\\begin{cases} 4x-a<5x+a \\\\ 5x-a\\le 2x+3b \\end{cases}$의 해가"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "첫째 부등식에서 $x>-2a$,",
            "evidenceType": "IMPLIED",
            "justification": "각 일차부등식을 풀어 해의 양 끝값을 비교함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$-6<x\\le 4$일 때"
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
