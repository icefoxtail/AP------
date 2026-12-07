window.examTitle = "22_팔마고_1학기_중간_고1_유사2";

window.examDisplayTitle = "22_팔마고_1학기_중간_고1_유사2";

window.examMeta = {
  "stem": "22_팔마고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/22_팔마고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "실수 $x$, $y$에 대하여 등식 $(2x-y)+(x+2y)i=4+7i$가 성립할 때, $xy$의 값은? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$x, y$가 실수이므로 복소수가 서로 같을 조건에 의해 $2x-y=4$, $x+2y=7$이다.\n첫째 식의 $2$배와 둘째 식을 더하면 $5x=15 \\implies x=3$이고 $y=2$이다.\n따라서 $xy=3\\cdot 2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수가 서로 같을 조건을 적용하는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수가 서로 같을 조건을 적용해 일차연립방정식을 풀고 $xy$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "실수부분끼리, 허수부분끼리 비교해 $2x-y=4, x+2y=7$을 연립한다.",
    "decisiveStep": "$x=3, y=2$를 구해 $xy=6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "실수부분끼리, 허수부분끼리 비교해 $2x-y=4, x+2y=7$을 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "복소수가 서로 같을 조건에 의해",
            "evidenceType": "NAMED"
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
            "term": "연립방정식",
            "src": "solution",
            "quote": "복소수가 서로 같을 조건에 의해 $2x-y=4$,",
            "evidenceType": "IMPLIED",
            "justification": "실수부분과 허수부분을 비교해 일차연립방정식을 품"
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
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "두 다항식 $A=2x^3-x^2+3x-2$, $B=2x^3+2x^2-2x-4$에 대하여 $2A-X=B+X$를 만족시키는 다항식 $X$는? [3.8점]",
    "choices": [
      "$x^3+2x^2+4x$",
      "$x^3-2x^2+4x$",
      "$x^3-2x^2-4x$",
      "$2x^3-4x^2+8x$",
      "$x^3-4x^2+4x$"
    ],
    "answer": "②",
    "solution": "$2A-X=B+X$에서 $2X=2A-B$이다.\n$2A-B=(4x^3-2x^2+6x-4)-(2x^3+2x^2-2x-4)=2x^3-4x^2+8x$이므로\n$X=x^3-2x^2+4x$이다.",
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
    "difficultyReason": "다항식의 일차방정식을 $X$에 대해 정리한 뒤 동류항을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-X=B+X$를 $2X=2A-B$로 정리해 $X$를 구한다.",
    "decisiveStep": "$2X=2x^3-4x^2+8x$를 $2$로 나누어 $X=x^3-2x^2+4x$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2A-X=B+X$를 $2X=2A-B$로 정리해 $X$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^3-x^2+3x-2$,"
          }
        ],
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $X$는?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^3-x^2+3x-2$,",
            "evidenceType": "IMPLIED",
            "justification": "등식을 $X$에 대해 정리한 뒤 동류항을 계산함"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$2A-X=B+X$를 만족시키는"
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
    "wide": true,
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
      "고차식 조건"
    ],
    "content": "최고차항의 계수가 $1$인 $x$에 대한 삼차다항식 $f(x)$가 $f(1)=f(2)=f(3)=2$를 만족시킬 때, $f(4)$의 값은? [3.8점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "$f(1)=f(2)=f(3)=2$이므로 다항식 $f(x)-2$는 $x-1, x-2, x-3$을 인수로 갖는다.\n최고차항의 계수가 $1$인 삼차다항식이므로 $f(x)-2=(x-1)(x-2)(x-3)$이다.\n따라서 $f(4)=3\\cdot 2\\cdot 1+2=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리를 이용한 삼차다항식 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 식 설정과 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(1)=f(2)=f(3)=2$ 조건을 $f(x)-2=(x-1)(x-2)(x-3)$으로 해석해 함숫값을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$f(x)-2$가 $x-1, x-2, x-3$을 인수로 가짐을 이용해 식을 세운다.",
    "decisiveStep": "$f(4)=(4-1)(4-2)(4-3)+2=8$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_FACTOR_THEOREM",
      "templateKey": "TPL_H1_FACTOR_THEOREM_ROOT_RECONSTRUCT",
      "why": "$f(x)-2$가 $x-1, x-2, x-3$을 인수로 가짐을 이용해 식을 세운다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차다항식 $f(x)$가"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(4)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "을 인수로 갖는다.",
            "evidenceType": "IMPLIED",
            "justification": "$f(x)-2=0$의 세 근으로 인수정리를 적용함"
          }
        ],
        "condition": [
          {
            "term": "계수",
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
      "수치대입법"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $(2-x+x^2)^3=a_0+a_1x+a_2x^2+\\cdots+a_6x^6$이 성립할 때, $a_2+a_4+a_6$의 값은? (단, $a_0, a_1, \\cdots, a_6$은 상수이다.) [3.8점]",
    "choices": [
      "$20$",
      "$24$",
      "$26$",
      "$28$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$x=1$을 대입하면 $2^3=8=a_0+a_1+a_2+\\cdots+a_6$이고,\n$x=-1$을 대입하면 $4^3=64=a_0-a_1+a_2-\\cdots+a_6$이다.\n두 식을 더하여 $2$로 나누면 $a_0+a_2+a_4+a_6=\\dfrac{8+64}{2}=36$이다.\n한편 $x=0$을 대입하면 $a_0=2^3=8$이므로 $a_2+a_4+a_6=36-8=28$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식의 수치대입법을 이용한 계수의 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=1, -1, 0$ 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 $x=1, -1, 0$을 대입해 상수항을 제외한 짝수 차수 계수의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1$과 $x=-1$을 대입해 $a_0+a_2+a_4+a_6=36$을 구한 뒤 $a_0=8$을 뺀다.",
    "decisiveStep": "$36-8=28$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x=1$과 $x=-1$을 대입해 $a_0+a_2+a_4+a_6=36$을 구한 뒤 $a_0=8$을 뺀다."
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
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 등식 $(2-x+x^2)^3=a_0+a_1x+a_2x^2+\\cdots+a_6x^6$이 성립할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a_2+a_4+a_6$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "$x=1, -1, 0$을 대입해 $a_2+a_4+a_6$을 분리함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "은 상수이다.)"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "$1$보다 큰 실수 $x$에 대하여 $\\left(x+\\dfrac{2}{x}\\right)^2+\\left(2x-\\dfrac{1}{x}\\right)^2=30$일 때, $x-\\dfrac{1}{x}$의 값은? [4.1점]",
    "choices": [
      "$1$",
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$2$",
      "$\\sqrt{6}$"
    ],
    "answer": "④",
    "solution": "좌변을 전개하면 $\\left(x^2+4+\\dfrac{4}{x^2}\\right)+\\left(4x^2-4+\\dfrac{1}{x^2}\\right)=5\\left(x^2+\\dfrac{1}{x^2}\\right)=30$이므로 $x^2+\\dfrac{1}{x^2}=6$이다.\n따라서 $\\left(x-\\dfrac{1}{x}\\right)^2=x^2+\\dfrac{1}{x^2}-2=6-2=4$이고, $x>1$이므로 $x-\\dfrac{1}{x}=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식의 변형을 이용한 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 제곱근 부호 판정만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 식을 전개해 교차항을 소거하고 $x^2+\\dfrac{1}{x^2}$을 구한 뒤 $x-\\dfrac{1}{x}$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 식을 전개해 $5\\left(x^2+\\dfrac{1}{x^2}\\right)=30$을 얻고 $\\left(x-\\dfrac{1}{x}\\right)^2=x^2+\\dfrac{1}{x^2}-2$를 쓴다.",
    "decisiveStep": "$\\left(x-\\dfrac{1}{x}\\right)^2=4$에서 $x>1$이므로 $x-\\dfrac{1}{x}=2$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "주어진 식을 전개해 $5\\left(x^2+\\dfrac{1}{x^2}\\right)=30$을 얻고 $\\left(x-\\dfrac{1}{x}\\right)^2=x^2+\\dfrac{1}{x^2}-2$를 쓴다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$\\left(x+\\dfrac{2}{x}\\right)^2+\\left(2x-\\dfrac{1}{x}\\right)^2=30$일 때,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x-\\dfrac{1}{x}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "좌변을 전개하면",
            "evidenceType": "IMPLIED",
            "justification": "제곱식 전개로 상수항을 소거하고 곱셈공식의 변형을 적용함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$1$보다 큰 실수 $x$에 대하여"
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
    "content": "방정식 $ax^2+2(a+1)x+a-1=0$이 실근을 갖도록 하는 $3$ 이하의 정수 $a$의 개수는? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "(i) $a=0$일 때, $2x-1=0$에서 실근 $x=\\dfrac{1}{2}$을 갖는다.\n(ii) $a\\neq 0$일 때, 이차방정식이 실근을 가지므로 판별식 $\\dfrac{D}{4}=(a+1)^2-a(a-1)=3a+1\\ge 0$에서 $a\\ge -\\dfrac{1}{3}$이다.\n따라서 $3$ 이하의 정수 $a$는 $0, 1, 2, 3$으로 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차방정식 경우를 포함한 실근 판별식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a=0$ 분기와 판별식 부등식만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 아니라 '방정식' 조건이므로 $a=0$인 일차방정식 경우와 $a\\neq 0$인 판별식을 모두 확인하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a=0$일 때 $2x-1=0$이 실근을 가짐을 확인하고, $a\\neq 0$일 때 $D/4=3a+1\\ge 0$을 푼다.",
    "decisiveStep": "$a\\ge -\\dfrac{1}{3}$인 $3$ 이하 정수 $a$는 $0, 1, 2, 3$으로 $4$개임을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$a=0$일 때 $2x-1=0$이 실근을 가짐을 확인하고, $a\\neq 0$일 때 $D/4=3a+1\\ge 0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "방정식 $ax^2+2(a+1)x+a-1=0$이"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "$3$ 이하의 정수 $a$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $a=0$일 때,",
            "evidenceType": "IMPLIED",
            "justification": "$a=0$인 일차방정식과 $a\\neq 0$인 이차방정식으로 나누어 판별함"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을 갖도록 하는"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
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
    "content": "다음 중 옳은 것은? (단, $i=\\sqrt{-1}$) [4.1점]",
    "choices": [
      "$\\sqrt{-2}\\sqrt{-8}=4$",
      "$\\dfrac{\\sqrt{12}}{\\sqrt{-3}}=2i$",
      "$\\dfrac{\\sqrt{-12}}{\\sqrt{3}}=-2i$",
      "$\\sqrt{-3}\\sqrt{12}=-6i$",
      "$\\dfrac{\\sqrt{18}}{\\sqrt{-2}}=-3i$"
    ],
    "answer": "⑤",
    "solution": "① $\\sqrt{-2}\\sqrt{-8}=-\\sqrt{16}=-4$ (거짓)\n② $\\dfrac{\\sqrt{12}}{\\sqrt{-3}}=-\\sqrt{\\dfrac{12}{3}}i=-2i$ (거짓)\n③ $\\dfrac{\\sqrt{-12}}{\\sqrt{3}}=\\dfrac{2\\sqrt{3}i}{\\sqrt{3}}=2i$ (거짓)\n④ $\\sqrt{-3}\\sqrt{12}=\\sqrt{36}i=6i$ (거짓)\n⑤ $\\dfrac{\\sqrt{18}}{\\sqrt{-2}}=\\dfrac{3\\sqrt{2}}{\\sqrt{2}i}=-3i$ (참)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 계산 규칙 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$i$ 변환 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근의 곱셈과 나눗셈에서 $-1$이 튀어나오는 부호 규칙을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 식을 $i$를 꺼내어 계산한 뒤 부호를 대조한다.",
    "decisiveStep": "$\\dfrac{\\sqrt{18}}{\\sqrt{-2}}=\\dfrac{3\\sqrt{2}}{\\sqrt{2}i}=-3i$만 참임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "각 식을 $i$를 꺼내어 계산한 뒤 부호를 대조한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "=-\\sqrt{16}=-4",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근 곱셈과 나눗셈의 부호 규칙을 판별함"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "다음 중 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "=-3i",
            "evidenceType": "IMPLIED",
            "justification": "분모가 음수의 제곱근일 때 실수화 부호를 확인함"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "이차방정식 $x^2-3x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha^2-2\\alpha+2}+\\dfrac{1}{\\beta^2-2\\beta+2}$의 값은? [4.2점]",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$\\alpha^2-3\\alpha+4=0$, $\\beta^2-3\\beta+4=0$이고 근과 계수의 관계로 $\\alpha+\\beta=3$, $\\alpha\\beta=4$이다.\n따라서 $\\alpha^2-2\\alpha+2=(\\alpha^2-3\\alpha+4)+\\alpha-2=\\alpha-2$, 마찬가지로 $\\beta^2-2\\beta+2=\\beta-2$이다.\n그러므로 $\\dfrac{1}{\\alpha-2}+\\dfrac{1}{\\beta-2}=\\dfrac{(\\alpha+\\beta)-4}{\\alpha\\beta-2(\\alpha+\\beta)+4}=\\dfrac{3-4}{4-6+4}=-\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "차수 축소와 근과 계수의 관계를 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 낮추기와 통분만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근을 대입해 이차 분모를 일차식으로 낮춘 뒤 통분해 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha^2-3\\alpha+4=0$으로 $\\alpha^2-2\\alpha+2=\\alpha-2$를 얻어 $\\dfrac{1}{\\alpha-2}+\\dfrac{1}{\\beta-2}$를 계산한다.",
    "decisiveStep": "$\\dfrac{(\\alpha+\\beta)-4}{\\alpha\\beta-2(\\alpha+\\beta)+4}=\\dfrac{3-4}{4-6+4}=-\\dfrac{1}{2}$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha^2-3\\alpha+4=0$으로 $\\alpha^2-2\\alpha+2=\\alpha-2$를 얻어 $\\dfrac{1}{\\alpha-2}+\\dfrac{1}{\\beta-2}$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\dfrac{1}{\\alpha^2-2\\alpha+2}+\\dfrac{1}{\\beta^2-2\\beta+2}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계로 $\\alpha+\\beta=3$,",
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "다음 중 다항식 $(x^2+2x+3)(x^2+4x+3)-3x^2$의 인수인 것은? [4.2점]",
    "choices": [
      "$x^2+2x+3$",
      "$x^2+3x+3$",
      "$x^2+5x+3$",
      "$x^2-x+3$",
      "$x^2+4x+3$"
    ],
    "answer": "③",
    "solution": "$t=x^2+3$으로 치환하면 주어진 식은\n$(t+2x)(t+4x)-3x^2=t^2+6xt+5x^2=(t+x)(t+5x)=(x^2+x+3)(x^2+5x+3)$이다.\n따라서 인수인 것은 ③ $x^2+5x+3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 사차다항식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통부분 치환과 인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식의 곱에서 공통부분 $x^2+3$을 치환해 인수분해하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=x^2+3$으로 치환해 $(t+2x)(t+4x)-3x^2=(t+x)(t+5x)$로 인수분해한다.",
    "decisiveStep": "$(x^2+x+3)(x^2+5x+3)$에서 ③ $x^2+5x+3$을 찾는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$t=x^2+3$으로 치환해 $(t+2x)(t+4x)-3x^2=(t+x)(t+5x)$로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x^2+2x+3)(x^2+4x+3)-3x^2$의"
          }
        ],
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "인수인 것은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=x^2+3$으로 치환하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(x^2+x+3)(x^2+5x+3)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "치환 후 $x$에 대한 이차식으로 보고 인수분해함"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
      "고차식 조건"
    ],
    "content": "다항식 $f(x)-3$을 $x-1$로 나누었을 때의 나머지가 $1$이고, $2f(x)+1$을 $2x+1$로 나누었을 때의 나머지가 $-3$이다. $f(x)$를 $(x-1)(2x+1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(2)$의 값은? [4.1점]",
    "choices": [
      "$8$",
      "$6$",
      "$4$",
      "$2$",
      "$0$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의해 $f(1)-3=1 \\implies f(1)=4$이고, $2f\\left(-\\dfrac{1}{2}\\right)+1=-3 \\implies f\\left(-\\dfrac{1}{2}\\right)=-2$이다.\n$R(x)=ax+b$ ($a, b$는 상수)라 하면 $a+b=4$, $-\\dfrac{1}{2}a+b=-2$이다.\n두 식을 빼면 $\\dfrac{3}{2}a=6 \\implies a=4$, $b=0$이므로 $R(x)=4x$이다.\n따라서 $R(2)=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리를 연속 적용해 이차식으로 나눈 나머지를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 $f(1)$과 $f\\left(-\\dfrac{1}{2}\\right)$을 먼저 구한 뒤 이차식으로 나눈 나머지 $R(x)$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(1)=4$, $f\\left(-\\dfrac{1}{2}\\right)=-2$를 $R(x)=ax+b$에 대입해 연립한다.",
    "decisiveStep": "$R(x)=4x$를 구해 $R(2)=8$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
      "why": "$f(1)=4$, $f\\left(-\\dfrac{1}{2}\\right)=-2$를 $R(x)=ax+b$에 대입해 연립한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)-3$을 $x-1$로 나누었을 때의 나머지가 $1$이고,"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때,"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
      "x축과의 교점"
    ],
    "content": "이차함수 $y=-x^2+3x+a-2$의 그래프가 $x$축과 서로 다른 두 점에서 만날 때, 실수 $a$의 값의 범위는? [3.8점]",
    "choices": [
      "$a<-\\dfrac{1}{4}$",
      "$a>-\\dfrac{1}{4}$",
      "$a\\ge -\\dfrac{1}{4}$",
      "$a>\\dfrac{1}{4}$",
      "$a<\\dfrac{1}{4}$"
    ],
    "answer": "②",
    "solution": "이차방정식 $-x^2+3x+a-2=0$이 서로 다른 두 실근을 가져야 하므로\n판별식 $D=3^2-4(-1)(a-2)=4a+1>0 \\implies a>-\\dfrac{1}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 그래프와 $x$축 교점 판별식 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프가 $x$축과 서로 다른 두 점에서 만나는 조건을 판별식으로 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$-x^2+3x+a-2=0$의 판별식 $D>0$을 푼다.",
    "decisiveStep": "$9+4(a-2)=4a+1>0$에서 $a>-\\dfrac{1}{4}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$-x^2+3x+a-2=0$의 판별식 $D>0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+3x+a-2$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 $a$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=3^2-4(-1)(a-2)=4a+1>0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 두 점에서 만날 때,"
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
    "wide": true,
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
    "content": "$x$에 대한 이차방정식 $x^2+(k+3)x+(2k-1)p+q-4=0$이 $k$의 값에 관계없이 항상 $x=-1$을 근으로 가질 때, 상수 $p$, $q$에 대하여 $p+q$의 값은? [4.1점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$x=-1$을 대입하면 $1-(k+3)+(2k-1)p+q-4=0$이다.\n$k$에 대하여 정리하면 $(2p-1)k+(-p+q-6)=0$이다.\n$k$의 값에 관계없이 성립하므로 $2p-1=0 \\implies p=\\dfrac{1}{2}$, $-\\dfrac{1}{2}+q-6=0 \\implies q=\\dfrac{13}{2}$이다.\n따라서 $p+q=\\dfrac{1}{2}+\\dfrac{13}{2}=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근과 $k$에 대한 항등식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=-1$ 대입과 항등식 계수비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근을 대입한 뒤 $k$에 대한 항등식으로 정리해 두 상수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=-1$을 대입하고 $k$에 대하여 내림차순으로 정리해 계수를 $0$으로 둔다.",
    "decisiveStep": "$2p-1=0$, $-p+q-6=0$에서 $p=\\dfrac{1}{2}, q=\\dfrac{13}{2}$를 구해 $p+q=7$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$x=-1$을 대입하고 $k$에 대하여 내림차순으로 정리해 계수를 $0$으로 둔다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $x^2+(k+3)x+(2k-1)p+q-4=0$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$p+q$의 값은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$k$의 값에 관계없이 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "$x=-1$ 대입 후 $k$에 대한 항등식으로 정리함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $p$, $q$에 대하여"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "$x^4+5x^2-36$이 $(x-1)(x-2)$의 배수가 되도록 하는 $3$ 이상의 자연수 $x$의 개수는? [4.7점]",
    "choices": [
      "$7$",
      "$6$",
      "$5$",
      "$4$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$x^4+5x^2-36=(x^2+9)(x^2-4)=(x^2+9)(x-2)(x+2)$이다.\n$(x-2)$가 이미 인수이므로 이 수가 $(x-1)(x-2)$의 배수가 되려면 $(x^2+9)(x+2)$가 $x-1$로 나누어떨어져야 한다.\n$f(x)=(x^2+9)(x+2)$를 $x-1$로 나눈 나머지는 $f(1)=10\\times 3=30$이므로 $x-1$은 $30$의 약수이어야 한다.\n$x\\ge 3$에서 $x-1\\ge 2$이므로 $x-1$은 $2, 3, 5, 6, 10, 15, 30$이 가능하여 자연수 $x$의 개수는 $7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해와 약수·배수 조건을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 나머지정리 약수 판별만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 인수분해 후 $(x-2)$를 약분하고 $(x-1)$이 상수 $30$의 약수임을 이용해 자연수 $x$를 세는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$x^4+5x^2-36=(x^2+9)(x-2)(x+2)$에서 $(x^2+9)(x+2)$가 $x-1$의 배수일 조건을 나머지정리로 구한다.",
    "decisiveStep": "$x-1$이 $f(1)=30$의 약수이고 $x\\ge 3$이므로 $x-1\\in\\{2,3,5,6,10,15,30\\}$으로 $7$개를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^4+5x^2-36=(x^2+9)(x-2)(x+2)$에서 $(x^2+9)(x+2)$가 $x-1$의 배수일 조건을 나머지정리로 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x^4+5x^2-36$이"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "$3$ 이상의 자연수 $x$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(x^2+9)(x-2)(x+2)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "인수분해 후 $(x^2+9)(x+2)$를 $x-1$로 나눈 나머지 $30$의 약수를 셈"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$3$ 이상의 자연수 $x$의 개수는?"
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
    "content": "이차함수 $y=x^2+ax+b$의 그래프가 $x$축에 접하고 직선 $y=-6x$와 만나지 않을 때, 정수 $a$의 최댓값은? [4.1점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$x$축에 접하므로 $a^2-4b=0 \\implies b=\\dfrac{a^2}{4}$이다.\n직선 $y=-6x$와 만나지 않으므로 $x^2+(a+6)x+\\dfrac{a^2}{4}=0$의 판별식 $D=(a+6)^2-a^2=12a+36<0$이다.\n따라서 $a<-3$이므로 정수 $a$의 최댓값은 $-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선의 접선·비교점 판별식 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 연립만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 접선 조건으로 $b$를 소거한 뒤 직선 $y=-6x$와 만나지 않는 조건으로 정수 $a$의 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a^2-4b=0$에서 $b=\\dfrac{a^2}{4}$를 구하고 $x^2+(a+6)x+\\dfrac{a^2}{4}=0$의 판별식 $D<0$을 푼다.",
    "decisiveStep": "$12a+36<0$에서 $a<-3$이므로 정수 최댓값 $-4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$a^2-4b=0$에서 $b=\\dfrac{a^2}{4}$를 구하고 $x^2+(a+6)x+\\dfrac{a^2}{4}=0$의 판별식 $D<0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+ax+b$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "정수 $a$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "의 판별식 $D=(a+6)^2-a^2=12a+36<0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "$x$축에 접하고"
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
    "variationType": "ADVANCED",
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
    "content": "양수 $a$에 대하여 $0\\le x\\le a$에서 이차함수 $y=(x-4)^2+a$의 최솟값이 $5$가 되도록 하는 모든 $a$의 값의 합은? [4.2점]",
    "choices": [
      "$5$",
      "$\\dfrac{15-\\sqrt{5}}{2}$",
      "$\\dfrac{17-\\sqrt{5}}{2}$",
      "$\\dfrac{15+\\sqrt{5}}{2}$",
      "$\\dfrac{17+\\sqrt{5}}{2}$"
    ],
    "answer": "③",
    "solution": "(i) $0<a<4$일 때, 최솟값은 $x=a$에서 $(a-4)^2+a=5 \\implies a^2-7a+11=0$이다.\n근의 공식으로 $a=\\dfrac{7\\pm\\sqrt{5}}{2}$이고, $0<a<4$를 만족시키는 값은 $a=\\dfrac{7-\\sqrt{5}}{2}$이다.\n(ii) $a\\ge 4$일 때, 최솟값은 꼭짓점 $x=4$에서 $a=5$이다.\n따라서 모든 $a$의 값의 합은 $\\dfrac{7-\\sqrt{5}}{2}+5=\\dfrac{17-\\sqrt{5}}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 구간 끝점과 축의 위치 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2구간 경우분류와 근의 공식만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간의 오른쪽 끝 $a$의 위치가 축 $4$보다 왼쪽인지 오른쪽인지에 따라 최솟값을 분류하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$0<a<4$일 때 $x=a$에서의 최솟값, $a\\ge 4$일 때 꼭짓점 $x=4$에서의 최솟값을 나누어 푼다.",
    "decisiveStep": "$a=\\dfrac{7-\\sqrt{5}}{2}$와 $a=5$가 각각 조건을 만족시켜 합 $\\dfrac{17-\\sqrt{5}}{2}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$0<a<4$일 때 $x=a$에서의 최솟값, $a\\ge 4$일 때 꼭짓점 $x=4$에서의 최솟값을 나누어 푼다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=(x-4)^2+a$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 $a$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "일 때, 최솟값은 $x=a$에서",
            "evidenceType": "IMPLIED",
            "justification": "$a<4$와 $a\\ge 4$로 나누어 최솟값을 구함"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $5$가 되도록 하는"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
      "고차식 조건"
    ],
    "content": "자연수 $n$에 대하여 등식 $x^n-1=(x-1)(x^{n-1}+x^{n-2}+\\cdots+x+1)$이 성립할 때, 다항식 $x^{12}+x^6-2$를 $(x-1)^2$으로 나누었을 때의 나머지를 $R(x)$라 하자. $R(3)$의 값은? [4.7점]",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$30$",
      "$36$"
    ],
    "answer": "⑤",
    "solution": "$x^{12}+x^6-2=(x^{12}-1)+(x^6-1)=(x-1)(x^{11}+\\cdots+1+x^5+\\cdots+1)$이다.\n한편 $x^{12}+x^6-2=(x-1)^2Q(x)+ax+b$에서 $x=1$을 대입하면 $0=a+b \\implies b=-a$이므로 $R(x)=a(x-1)$이다.\n양변을 $x-1$로 나누면 $(x^{11}+\\cdots+1)+(x^5+\\cdots+1)=(x-1)Q(x)+a$이다.\n여기에 $x=1$을 대입하면 $a=12+6=18$이므로 $R(x)=18(x-1)$이고 $R(3)=36$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 항등식과 완전제곱식 나눗셈을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 약분과 $x=1$ 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 $x^n-1=(x-1)(x^{n-1}+\\cdots+1)$을 이용해 $(x-1)^2$으로 나눈 나머지를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^{12}+x^6-2=(x^{12}-1)+(x^6-1)$로 묶어 $x-1$을 약분한 뒤 $x=1$을 대입한다.",
    "decisiveStep": "$a=12+6=18$에서 $R(x)=18(x-1)$, $R(3)=36$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
      "why": "$x^{12}+x^6-2=(x^{12}-1)+(x^6-1)$로 묶어 $x-1$을 약분한 뒤 $x=1$을 대입한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^{12}+x^6-2$를"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$x-1$로 나누면",
            "evidenceType": "IMPLIED",
            "justification": "$(x-1)$로 묶어 약분한 뒤 $x=1$을 대입해 나머지를 구함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 하자."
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "이차함수 $y=f(x)$가 다음 조건을 만족시킨다.\n(가) $f(0)=0$\n(나) 모든 실수 $x$에 대하여 $f(x)\\ge f(2)$\n<보기>에서 옳은 것만을 있는 대로 고른 것은? [4.7점]\n<보기>\nㄱ. $f(1)<f\\left(\\dfrac{5}{2}\\right)<f(5)$\nㄴ. $-1<a<1$, $3<b<5$인 실수 $a$, $b$에 대하여 $\\dfrac{f(a)+f(b)}{2}>f\\left(\\dfrac{a+b}{2}\\right)$\nㄷ. 실수 $p$에 대하여 $p\\le x\\le p+2$에서 함수 $y=f(x)$의 최댓값을 $g(p)$라 할 때, 함수 $g(p)$의 최솟값이 $-1$이면 $f(2)=-\\dfrac{4}{3}$이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "(나)에서 대칭축은 $x=2$이고 아래로 볼록하므로 $f(x)=a(x-2)^2+q$ ($a>0$)이며, (가)에서 $4a+q=0 \\implies q=-4a$이다.\nㄱ. 축 $x=2$로부터의 거리가 $\\left|\\dfrac{5}{2}-2\\right|=\\dfrac{1}{2}<|1-2|=1<|5-2|=3$이므로 $f\\left(\\dfrac{5}{2}\\right)<f(1)<f(5)$이다. (거짓)\nㄴ. $a\\neq b$이고 아래로 볼록한 이차함수이므로 $\\dfrac{f(a)+f(b)}{2}>f\\left(\\dfrac{a+b}{2}\\right)$가 항상 성립한다. (참)\nㄷ. 구간 $[p, p+2]$의 중점이 축 $x=2$와 일치할 때($p=1$) $g(p)$가 최소이므로 최솟값은 $g(1)=f(1)=a-4a=-3a=-1 \\implies a=\\dfrac{1}{3}$이다. 따라서 $f(2)=q=-4a=-\\dfrac{4}{3}$이다. (참)\n그러므로 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 대칭성·볼록성·이동 구간 최댓값을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "축 거리 비교와 식 대입만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 대칭성, 볼록성 부등식, 이동 구간 최댓값 함수 $g(p)$의 최솟값을 종합 판별하는 최고난도 <보기> 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=a(x-2)^2-4a$ ($a>0$)를 세워 대칭축 거리 비교(ㄱ), 아래로 볼록성(ㄴ), 구간 $[1, 3]$ 최댓값(ㄷ)을 판정한다.",
    "decisiveStep": "ㄱ은 $\\left|\\dfrac{5}{2}-2\\right|<|1-2|$이므로 거짓이고 ㄴ, ㄷ만 참임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=a(x-2)^2-4a$ ($a>0$)를 세워 대칭축 거리 비교(ㄱ), 아래로 볼록성(ㄴ), 구간 $[1, 3]$ 최댓값(ㄷ)을 판정한다."
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$가 다음 조건을 만족시킨다."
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
            "term": "대칭성",
            "src": "solution",
            "quote": "에서 대칭축은 $x=2$이고",
            "evidenceType": "IMPLIED",
            "justification": "대칭축 $x=2$로부터의 거리와 이동 구간 중점을 비교함"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "함수 $y=f(x)$의 최댓값을 $g(p)$라 할 때,"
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
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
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
      "주기성"
    ],
    "content": "실수 $a$, $b$에 대하여 $\\dfrac{1}{i^2}+\\dfrac{1}{i^7}+\\dfrac{1}{i^{12}}+\\dfrac{1}{i^{17}}+\\cdots+\\dfrac{1}{i^{2017}}+\\dfrac{1}{i^{2022}}=a+bi$일 때, $a-b$의 값을 구하시오. (단, $i=\\sqrt{-1}$) [5점]",
    "choices": [],
    "answer": "$-1$",
    "solution": "지수는 첫째항이 $2$, 공차가 $5$인 등차수열이므로 항의 개수는 $\\dfrac{2022-2}{5}+1=405$개이다.\n연속한 $4$개 항은 $\\dfrac{1}{i^2}+\\dfrac{1}{i^3}+\\dfrac{1}{i^4}+\\dfrac{1}{i^5}=-1+i+1-i=0$을 주기로 반복된다.\n$405=4\\times 101+1$이므로 남는 한 항은 $\\dfrac{1}{i^2}=-1$이다.\n따라서 $a=-1, b=0$이므로 $a-b=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 거듭제곱 역수의 주기 합을 구하는 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항수 계산과 4항 주기 소거만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공차가 $5$인 지수 수열 $\\dfrac{1}{i^{5k+2}}$의 4개 항 합이 $0$임을 이용해 $405$개 항의 합을 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "항의 개수가 $405$개이고 연속한 $4$개 항의 합이 $-1+i+1-i=0$임을 이용한다.",
    "decisiveStep": "$405=4\\times 101+1$이므로 첫 항 $\\dfrac{1}{i^2}=-1$만 남는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "항의 개수가 $405$개이고 연속한 $4$개 항의 합이 $-1+i+1-i=0$임을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q18",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$\\dfrac{1}{i^2}+\\dfrac{1}{i^7}+\\dfrac{1}{i^{12}}+\\dfrac{1}{i^{17}}+\\cdots+\\dfrac{1}{i^{2017}}+\\dfrac{1}{i^{2022}}=a+bi$일 때,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a-b$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "을 주기로 반복된다.",
            "evidenceType": "NAMED"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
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
      "구간 최대·최소"
    ],
    "content": "이차함수 $f(x)$가 다음 조건을 만족시킨다.\n(가) $f(0)=1$\n(나) 모든 실수 $x$에 대하여 $f(x+1)-f(x)=4x-2$이다.\n$-1\\le x\\le 2$에서 함수 $f(x)$의 최댓값과 최솟값의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$6$",
    "solution": "(가)에서 $f(x)=ax^2+bx+1$ ($a\\neq 0$)이라 하자.\n(나)에서 $f(x+1)-f(x)=2ax+a+b=4x-2$이므로 $2a=4 \\implies a=2$, $a+b=-2 \\implies b=-4$이다.\n따라서 $f(x)=2x^2-4x+1=2(x-1)^2-1$이다.\n$-1\\le x\\le 2$에서 최솟값은 $f(1)=-1$, 최댓값은 $f(-1)=7$이므로 합은 $7+(-1)=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "차분 항등식을 이용한 이차함수 결정과 구간 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수비교와 표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 $f(x+1)-f(x)=4x-2$로 이차함수의 계수를 구한 뒤 제한된 구간에서의 최대·최소 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=ax^2+bx+1$을 $f(x+1)-f(x)=4x-2$에 대입해 $a, b$를 결정한다.",
    "decisiveStep": "$f(x)=2(x-1)^2-1$의 $[-1, 2]$에서의 최댓값 $7$, 최솟값 $-1$의 합 $6$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=ax^2+bx+1$을 $f(x+1)-f(x)=4x-2$에 대입해 $a, b$를 결정한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q19",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$가 다음 조건을 만족시킨다."
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합을 구하시오."
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "이므로 $2a=4 \\implies a=2$,",
            "evidenceType": "IMPLIED",
            "justification": "차분 항등식의 양변 계수를 비교해 이차함수를 결정함"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 $f(x+1)-f(x)=4x-2$이다."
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
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "실수 $a$, $b$에 대하여 이차방정식 $2x^2+ax+b=0$의 한 근이 $\\dfrac{5}{2-i}$일 때, $b-a$의 값을 구하는 과정을 서술하시오. (단, $i=\\sqrt{-1}$) [6점]",
    "choices": [],
    "answer": "$18$",
    "solution": "$\\dfrac{5}{2-i}=\\dfrac{5(2+i)}{(2-i)(2+i)}=2+i$이다.\n$a, b$가 실수이므로 다른 한 근은 켤레복소수 $2-i$이다.\n근과 계수의 관계에 의해 $-\\dfrac{a}{2}=(2+i)+(2-i)=4 \\implies a=-8$,\n$\\dfrac{b}{2}=(2+i)(2-i)=5 \\implies b=10$이다.\n따라서 $b-a=10-(-8)=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근과 근과 계수의 관계를 적용하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수화와 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 근의 분모를 실수화한 뒤 실계수 이차방정식의 켤레근과 근과 계수의 관계를 적용하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\dfrac{5}{2-i}=2+i$를 구하고 다른 한 근 $2-i$와 근과 계수의 관계를 쓴다.",
    "decisiveStep": "$-\\dfrac{a}{2}=4, \\dfrac{b}{2}=5$에서 $a=-8, b=10$을 구해 $b-a=18$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$\\dfrac{5}{2-i}=2+i$를 구하고 다른 한 근 $2-i$와 근과 계수의 관계를 쓴다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2+ax+b=0$의 한 근이 $\\dfrac{5}{2-i}$일 때,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$b-a$의 값을 구하는 과정을 서술하시오."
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
            "term": "켤레복소수",
            "src": "solution",
            "quote": "다른 한 근은 켤레복소수 $2-i$이다.",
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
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
      "조건식"
    ],
    "content": "삼각형 $\\mathrm{ABC}$의 세 변의 길이 $a$, $b$, $c$에 대하여 $a^3+a^2b+ab^2+b^3-ac^2-bc^2=0$이 성립할 때, $a=8$, $c=17$이면 삼각형 $\\mathrm{ABC}$의 넓이를 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$60$",
    "solution": "주어진 식을 인수분해하면\n$a^2(a+b)+b^2(a+b)-c^2(a+b)=(a+b)(a^2+b^2-c^2)=0$이다.\n$a+b>0$이므로 $a^2+b^2=c^2$인 직각삼각형이다.\n$a=8, c=17$이므로 $b=\\sqrt{17^2-8^2}=\\sqrt{289-64}=15$이다.\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2}\\times 8\\times 15=60$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 변 길이 다항식 인수분해 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 직각삼각형 넓이 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 변 길이의 삼차 다항식을 인수분해해 직각삼각형을 판별하고 넓이를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$(a+b)(a^2+b^2-c^2)=0$으로 인수분해해 $c^2=a^2+b^2$을 얻고 $b$를 구한다.",
    "decisiveStep": "$b=\\sqrt{17^2-8^2}=15$에서 넓이 $\\dfrac{1}{2}\\cdot 8\\cdot 15=60$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$(a+b)(a^2+b^2-c^2)=0$으로 인수분해해 $c^2=a^2+b^2$을 얻고 $b$를 구한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $\\mathrm{ABC}$의 세 변의 길이 $a$, $b$, $c$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $\\mathrm{ABC}$의 넓이를 구하는 과정을 서술하시오."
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
            "quote": "인 직각삼각형이다.",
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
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
      "교점 개수"
    ],
    "content": "이차함수 $y=x^2+2mx-4$의 그래프와 직선 $y=2x-m^2$의 그래프가 서로 다른 두 점에서 만난다. 두 교점의 $x$좌표를 각각 $\\alpha$, $\\beta$라 할 때, $(\\alpha-2)(\\beta-2)$의 최솟값을 구하는 과정을 서술하시오. (단, $m$은 실수이다.) [7점]",
    "choices": [],
    "answer": "$-8$",
    "solution": "$x^2+2mx-4=2x-m^2 \\implies x^2+2(m-1)x+m^2-4=0$이 서로 다른 두 실근 $\\alpha, \\beta$를 가지므로\n판별식 $\\dfrac{D}{4}=(m-1)^2-(m^2-4)=-2m+5>0 \\implies m<\\dfrac{5}{2}$이다.\n근과 계수의 관계에 의해 $\\alpha+\\beta=-2m+2$, $\\alpha\\beta=m^2-4$이므로\n$(\\alpha-2)(\\beta-2)=\\alpha\\beta-2(\\alpha+\\beta)+4=(m^2-4)-2(-2m+2)+4=m^2+4m-4=(m+2)^2-8$이다.\n$m=-2<\\dfrac{5}{2}$이므로 구하는 최솟값은 $-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 교점 조건 및 이차식 최솟값 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 범위 확인과 표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 교점이 존재할 판별식 범위 $m<\\dfrac{5}{2}$를 먼저 구한 뒤 $(\\alpha-2)(\\beta-2)$의 최솟값을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$D/4=-2m+5>0$으로 $m<\\dfrac{5}{2}$를 확인하고 $(\\alpha-2)(\\beta-2)=(m+2)^2-8$을 구한다.",
    "decisiveStep": "꼭짓점 $m=-2$가 $m<\\dfrac{5}{2}$에 포함되므로 최솟값 $-8$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$D/4=-2m+5>0$으로 $m<\\dfrac{5}{2}$를 확인하고 $(\\alpha-2)(\\beta-2)=(m+2)^2-8$을 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+2mx-4$의 그래프와"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$(\\alpha-2)(\\beta-2)$의 최솟값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(m-1)^2-(m^2-4)=-2m+5>0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 교점의 $x$좌표를 각각 $\\alpha$, $\\beta$라 할 때,"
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
