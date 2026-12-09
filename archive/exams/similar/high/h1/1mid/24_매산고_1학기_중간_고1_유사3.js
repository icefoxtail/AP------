/* 2024학년도 매산고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "24_매산고_1학기_중간_고1_유사3";
window.examDisplayTitle = "24_매산고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "24_매산고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/24_매산고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
  "totalScore": 100,
  "generatedAt": "2026-11-28"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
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
    "content": "두 다항식 $A=3x^2+2xy-y^2$, $B=2x^2-xy+3y^2$에 대하여 등식 $2A-3X=B-2X$를 만족시키는 다항식 $X$는? [3.7점]",
    "choices": [
      "$4x^2+3xy-5y^2$",
      "$4x^2+5xy-y^2$",
      "$4x^2+5xy-5y^2$",
      "$2x^2+5xy-5y^2$",
      "$4x^2-5xy+5y^2$"
    ],
    "answer": "③",
    "solution": "등식을 $X$에 대하여 정리하면 $X=2A-B$이다.\n$2A-B=2(3x^2+2xy-y^2)-(2x^2-xy+3y^2)$\n$=(6x^2+4xy-2y^2)-(2x^2-xy+3y^2)=4x^2+5xy-5y^2$",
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
    "difficultyReason": "일차관계식 $2A-3X=B-2X$를 먼저 $X$에 대해 정리한 뒤 두 이차다항식을 대입해 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "등식을 $X=2A-B$로 정리하고 동류항끼리 계산한다.",
    "decisiveStep": "$2A-B=(6x^2+4xy-2y^2)-(2x^2-xy+3y^2)=4x^2+5xy-5y^2$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "등식을 $X=2A-B$로 정리하고 동류항끼리 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "만족시키는 다항식 $X$는?"
          }
        ],
        "method": [
          {
            "term": "등식",
            "src": "solution",
            "quote": "등식을 $X$에 대하여 정리하면 $X=2A-B$이다.",
            "evidenceType": "IMPLIED",
            "justification": "등식을 X에 대해 정리한 뒤 동류항을 계산함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=3x^2+2xy-y^2$, $B=2x^2-xy+3y^2$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $2A-3X=B-2X$를"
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
    "wide": false,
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
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)=x^2+kx-3$을 $x-2$로 나누었을 때의 나머지와 $x+3$으로 나누었을 때의 나머지의 합이 $12$일 때, 상수 $k$의 값은? [3.8점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$"
    ],
    "answer": "②",
    "solution": "나머지정리에 의하여 두 나머지는 각각 $P(2)$와 $P(-3)$이다.\n$P(2)=2^2+2k-3=2k+1$\n$P(-3)=(-3)^2-3k-3=6-3k$\n두 나머지의 합이 $12$이므로\n$(2k+1)+(6-3k)=7-k=12\\implies k=-5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식으로 나눈 나머지의 합 조건을 이용해 다항식의 일차항 미정계수 $k$를 역산하는 문항이다.",
    "level": "하",
    "primaryMethod": "나머지정리로 $P(2)+P(-3)=12$를 세워 $k$에 대한 일차방정식을 푼다.",
    "decisiveStep": "$(2k+1)+(6-3k)=7-k=12$에서 $k=-5$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "나머지정리로 $P(2)+P(-3)=12$를 세워 $k$에 대한 일차방정식을 푼다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 두 나머지는 각각 $P(2)$와 $P(-3)$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^2+kx-3$을"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지의 합이 $12$일 때"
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
      "사칙연산"
    ],
    "content": "복소수 $z=\\dfrac{5-5i}{1+2i}$의 실수부분을 $a$, 허수부분을 $b$라 할 때, $a-b$의 값은? (단, $i=\\sqrt{-1}$) [3.9점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "분모와 분자에 $1-2i$를 곱하여 실수화하면\n$z=\\dfrac{(5-5i)(1-2i)}{(1+2i)(1-2i)}=\\dfrac{5(1-i)(1-2i)}{1+4}=(1-i)(1-2i)=1-3i+2i^2=-1-3i$\n따라서 $a=-1$, $b=-3$이므로 $a-b=-1-(-3)=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 분모 실수화 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 곱셈만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 꼴 복소수의 분모를 실수화하여 실수부분 $a$와 허수부분 $b$를 구한 뒤 $a-b$를 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "분모·분자에 $1-2i$를 곱해 $z=-1-3i$로 정리한다.",
    "decisiveStep": "$a=-1, b=-3$에서 $a-b=2$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "분모·분자에 $1-2i$를 곱해 $z=-1-3i$로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a-b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "분모와 분자에 $1-2i$를 곱하여 실수화하면",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수를 곱해 실수부분과 허수부분을 분리함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{5-5i}{1+2i}$의"
          }
        ],
        "condition": [
          {
            "term": "실수부분",
            "src": "stem",
            "quote": "실수부분을 $a$, 허수부분을 $b$라 할 때"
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
    "content": "이차방정식 $x^2-4x+2=0$의 서로 다른 두 근을 $\\alpha, \\beta$라 할 때, $\\alpha^3+\\beta^3$의 값은? [4.0점]",
    "choices": [
      "$36$",
      "$40$",
      "$44$",
      "$48$",
      "$52$"
    ],
    "answer": "②",
    "solution": "이차방정식의 근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n따라서 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=4^3-3\\cdot 2\\cdot 4=64-24=40$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 세제곱 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 합과 곱을 구해 세제곱의 합 $\\alpha^3+\\beta^3$을 곱셈 공식 변형으로 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\alpha+\\beta=4, \\alpha\\beta=2$를 구하고 $(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)$에 대입한다.",
    "decisiveStep": "$4^3-3\\cdot 2\\cdot 4=64-24=40$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=4, \\alpha\\beta=2$를 구하고 $(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\alpha^3+\\beta^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "이차방정식의 근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+2=0$의 서로 다른 두 근을 $\\alpha, \\beta$라 할 때"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 근을 $\\alpha, \\beta$라 할 때"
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
      "치환형"
    ],
    "content": "사차방정식 $x^4-5x^3+8x^2-5x+1=0$의 가장 큰 근을 $\\alpha$, 가장 작은 근을 $\\beta$라 할 때, $\\alpha^2+\\beta^2$의 값은? [4.1점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$x=0$은 해가 아니므로 양변을 $x^2$으로 나누면\n$x^2+\\dfrac{1}{x^2}-5\\left(x+\\dfrac{1}{x}\\right)+8=0$\n$x+\\dfrac{1}{x}=t$라 하면 $(t^2-2)-5t+8=0\\implies t^2-5t+6=0\\implies (t-2)(t-3)=0$\n(i) $x+\\dfrac{1}{x}=2$에서 $x^2-2x+1=0\\implies x=1$ (중근)\n(ii) $x+\\dfrac{1}{x}=3$에서 $x^2-3x+1=0\\implies x=\\dfrac{3\\pm\\sqrt{5}}{2}$\n$\\dfrac{3-\\sqrt{5}}{2} < 1 < \\dfrac{3+\\sqrt{5}}{2}$이므로 $\\alpha=\\dfrac{3+\\sqrt{5}}{2}$, $\\beta=\\dfrac{3-\\sqrt{5}}{2}$이다.\n$\n\\alpha+\\beta=3$, $\\alpha\\beta=1$이므로 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=3^2-2\\cdot 1=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상반방정식 치환 풀이 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x+\\frac{1}{x}=t$ 치환과 근의 대소 비교로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상반방정식을 $t=x+\\frac{1}{x}$로 치환하여 네 실근을 구한 뒤 최대 근 $\\alpha$와 최소 근 $\\beta$의 제곱합을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "양변을 $x^2$으로 나누고 $t=x+\\frac{1}{x}$로 치환해 $(t-2)(t-3)=0$을 푼다.",
    "decisiveStep": "가장 큰 근 $\\frac{3+\\sqrt{5}}{2}$와 가장 작은 근 $\\frac{3-\\sqrt{5}}{2}$의 제곱합 $7$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "양변을 $x^2$으로 나누고 $t=x+\\frac{1}{x}$로 치환해 $(t-2)(t-3)=0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$\\alpha^2+\\beta^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x+\\dfrac{1}{x}=t$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "상반방정식을 x+1/x=t로 치환하여 이차방정식으로 환원함"
          }
        ],
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $x^4-5x^3+8x^2-5x+1=0$의"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "가장 큰 근을 $\\alpha$, 가장 작은 근을 $\\beta$라 할 때"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "이차방정식 $x^2+2(p-1)x+3p-2=0$이 중근을 갖도록 하는 모든 실수 $p$의 값의 곱은? [4.2점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "이차방정식이 중근을 가지므로 판별식 $\\dfrac{D}{4}=0$이다.\n$\\dfrac{D}{4}=(p-1)^2-(3p-2)=p^2-2p+1-3p+2=p^2-5p+3=0$\n$p$에 대한 이차방정식의 판별식이 $(-5)^2-4\\cdot 1\\cdot 3=13>0$이므로 서로 다른 두 실근을 갖는다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $p$의 값의 곱은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 중근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 근과 계수의 관계 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 중근을 가질 조건을 판별식 $D=0$으로 세워 얻은 $p$에 대한 이차방정식의 두 근의 곱을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=(p-1)^2-(3p-2)=0$을 $p^2-5p+3=0$으로 정리한다.",
    "decisiveStep": "판별식 $25-12=13>0$을 확인하고 근과 계수의 관계로 모든 실수 $p$의 곱 $3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "짝수 판별식 $\\frac{D}{4}=(p-1)^2-(3p-2)=0$을 $p^2-5p+3=0$으로 정리한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "모든 실수 $p$의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "이차방정식이 중근을 가지므로 판별식 $\\dfrac{D}{4}=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+2(p-1)x+3p-2=0$이"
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.3,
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
    "content": "모든 실수 $x$에 대하여 등식 $ax^2+2bx+6=(a-2)(x-1)^2+2(x+1)^2+3$이 항상 성립할 때, 두 상수 $a, b$에 대하여 $a^2+b^2$의 값은? [4.3점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "우변을 전개하여 $x$에 대하여 정리하면\n$(a-2)(x^2-2x+1)+2(x^2+2x+1)+3$\n$=ax^2+(-2a+4+4)x+(a-2+2+3)=ax^2+(-2a+8)x+(a+3)$\n항등식이므로 양변의 계수를 비교하면\n$a+3=6\\implies a=3$\n$2b=-2a+8=-2(3)+8=2\\implies b=1$\n따라서 $a^2+b^2=3^2+1^2=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차항등식 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 후 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식의 우변을 전개하여 상수항 비교로 $a$를 먼저 결정하고 $x$항 계수 비교로 $b$를 구해 $a^2+b^2$을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "우변을 $ax^2+(-2a+8)x+(a+3)$으로 전개해 좌변과 계수 비교한다.",
    "decisiveStep": "$a+3=6\\implies a=3$, $2b=-2(3)+8=2\\implies b=1$에서 $a^2+b^2=10$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "우변을 $ax^2+(-2a+8)x+(a+3)$으로 전개해 좌변과 계수 비교한다."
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
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q07",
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
            "term": "계수비교",
            "src": "solution",
            "quote": "항등식이므로 양변의 계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "우변 전개 후 동류항의 계수를 비교해 a, b를 구함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $ax^2+2bx+6=(a-2)(x-1)^2+2(x+1)^2+3$이 항상 성립할 때"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "두 상수 $a, b$에 대하여"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식 > 연립방정식",
    "tags": [
      "여러 가지 방정식",
      "연립방정식",
      "이차식이 포함된 연립방정식"
    ],
    "content": "$x, y$에 대한 연립방정식 $\\begin{cases} x+y=4 \\\\ ax^2-(a-2)xy+y^2=21 \\end{cases}$과 연립방정식 $\\begin{cases} x-y=b \\\\ x^2+y^2=26 \\end{cases}$의 공통해가 존재할 때, 두 실수 $a, b$에 대하여 $a+b$의 값은? (단, $b>0$) [4.3점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$x+y=4$와 $x^2+y^2=26$에서\n$2xy=(x+y)^2-(x^2+y^2)=16-26=-10\\implies xy=-5$\n$(x-y)^2=(x+y)^2-4xy=16-4(-5)=36$\n$x-y=b>0$이므로 $b=6$이다.\n$x+y=4$, $x-y=6$을 연립하면 $x=5$, $y=-1$이다.\n이를 $ax^2-(a-2)xy+y^2=21$에 대입하면\n$25a-(a-2)(-5)+1=21\\implies 30a-9=21\\implies 30a=30\\implies a=1$\n따라서 $a+b=1+6=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식 공통해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 변형 후 공통해 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 연립방정식의 공통해를 대칭식과 부호 조건 $b>0$으로 먼저 확정한 뒤 나머지 미정계수 $a$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x+y=4$와 $x^2+y^2=26$에서 $xy=-5$를 구하고 $x-y=b>0$으로 $(x, y)=(5, -1)$을 확정한다.",
    "decisiveStep": "$ax^2-(a-2)xy+y^2=21$에 $(5, -1)$을 대입해 $30a-9=21\\implies a=1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "$x+y=4$와 $x^2+y^2=26$에서 $xy=-5$를 구하고 $x-y=b>0$으로 $(x, y)=(5, -1)$을 확정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q08",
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
            "term": "대칭식",
            "src": "solution",
            "quote": "$2xy=(x+y)^2-(x^2+y^2)=16-26=-10\\implies xy=-5$",
            "evidenceType": "IMPLIED",
            "justification": "x+y와 x^2+y^2으로 xy와 x-y를 구해 해를 확정함"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases} x+y=4 \\\\ ax^2-(a-2)xy+y^2=21 \\end{cases}$의 해가"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a, b$에 대하여"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "다항식 $x^3+ax^2-4x+b$가 $x^2+x-6$으로 나누어떨어질 때, 두 실수 $a, b$에 대하여 $a+b$의 값은? [4.4점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "$f(x)=x^3+ax^2-4x+b$라 하자. $x^2+x-6=(x+3)(x-2)$로 나누어떨어지므로 인수정리에 의하여 $f(2)=0$, $f(-3)=0$이다.\n$f(2)=8+4a-8+b=4a+b=0$\n$f(-3)=-27+9a+12+b=9a+b-15=0\\implies 9a+b=15$\n두 식을 빼면 $5a=15\\implies a=3$, $b=-12$이다.\n따라서 $a+b=3+(-12)=-9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 인수정리 미정계수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 연립일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식이 인수분해되는 이차식 $x^2+x-6$으로 나누어떨어질 조건을 인수정리로 연립해 $a, b$를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2+x-6=(x+3)(x-2)$이므로 $f(2)=0$, $f(-3)=0$을 연립한다.",
    "decisiveStep": "$4a+b=0$, $9a+b=15$에서 $a=3, b=-12$를 구해 $a+b=-9$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x^2+x-6=(x+3)(x-2)$이므로 $f(2)=0$, $f(-3)=0$을 연립한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q09",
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
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의하여 $f(2)=0$, $f(-3)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^3+ax^2-4x+b$가 $x^2+x-6$으로 나누어떨어질 때"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a, b$에 대하여"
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
    "points": 4.5,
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
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "삼차방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\bar{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.5점]<br><div class='box'><br><보기><br>ㄱ. $\\omega^2-\\omega+1=0$<br>ㄴ. $\\omega^{10}+\\bar{\\omega}^{10}=-1$<br>ㄷ. $(\\omega x-\\omega^2 y)(\\omega^2 x-\\omega y)=x^2+xy+y^2$<br></div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$의 한 허근이 $\\omega$이므로 $\\omega$와 $\\bar{\\omega}$는 $x^2-x+1=0$의 두 근이다.\nㄱ. $\\omega^2-\\omega+1=0$이다. (참)\nㄴ. $\\omega^3=-1$, $\\bar{\\omega}^3=-1$이므로 $\\omega^{10}+\\bar{\\omega}^{10}=-\\omega-\\bar{\\omega}=-(\\omega+\\bar{\\omega})=-1$이다. (참)\nㄷ. $(\\omega x-\\omega^2 y)(\\omega^2 x-\\omega y)=\\omega^3 x^2-(\\omega^2+\\omega^4)xy+\\omega^3 y^2=-x^2-(\\omega^2-\\omega)xy-y^2=-x^2+xy-y^2$이므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근 $\\omega$의 성질 합답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 축약과 켤레근 성질 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=-1$의 한 허근 $\\omega$의 성질($\\omega^2-\\omega+1=0, \\omega^3=-1, \\omega+\\bar{\\omega}=1$)을 이용해 보기 세 개의 참·거짓을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "ㄱ은 인수분해식, ㄴ은 $\\omega^3=-1$ 주기 축약, ㄷ은 직접 전개해 $\\omega^3=-1$을 대입한다.",
    "decisiveStep": "ㄷ의 전개 결과가 $-x^2+xy-y^2$이므로 $x^2+xy+y^2$과 다름을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "ㄱ은 인수분해식, ㄴ은 $\\omega^3=-1$ 주기 축약, ㄷ은 직접 전개해 $\\omega^3=-1$을 대입한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$\\omega$와 $\\bar{\\omega}$는 $x^2-x+1=0$의 두 근이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식의 켤레근 성질과 ω^3=-1을 이용해 보기를 판별함"
          }
        ],
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "삼차방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{\\omega}$는 $\\omega$의 켤레복소수이다."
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=x^2+(a^2-4a-5)x+3a-6$의 그래프가 $x$축과 서로 다른 두 점에서 만나고, 그 두 교점의 $x$좌표의 합이 $0$일 때, 상수 $a$의 값은? [4.6점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$5$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2+(a^2-4a-5)x+3a-6=0$의 서로 다른 두 실근을 $\\alpha, \\beta$라 하자.\n두 교점의 $x$좌표의 합이 $0$이므로 $\\alpha+\\beta=-(a^2-4a-5)=0$\n$a^2-4a-5=(a-5)(a+1)=0\\implies a=5$ 또는 $a=-1$\n한편 두 실근의 합이 $0$이면서 서로 다른 두 실근이 존재하려면 두 근의 곱이 음수여야 하므로\n$\\alpha\\beta=3a-6<0\\implies a<2$\n따라서 구하는 상수 $a$의 값은 $-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 $x$축 교점 대칭과 부호 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 부호 경계 판정만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수가 $x$축과 만나는 두 교점의 $x$좌표 합이 $0$이라는 대칭 조건과 서로 다른 두 점 조건(두 근의 곱 $<0$)을 동시에 만족하는 $a$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 근의 합 $-(a^2-4a-5)=0$에서 $a=5, -1$을 구하고 두 근의 곱 $3a-6<0$으로 거른다.",
    "decisiveStep": "$a<2$ 조건에 의해 $a=5$를 제외하고 $a=-1$을 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "두 근의 합 $-(a^2-4a-5)=0$에서 $a=5, -1$을 구하고 두 근의 곱 $3a-6<0$으로 거른다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "$\\alpha+\\beta=-(a^2-4a-5)=0$",
            "evidenceType": "IMPLIED",
            "justification": "두 교점 x좌표의 합=0과 곱<0 조건을 근과 계수의 관계로 적용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+(a^2-4a-5)x+3a-6$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 교점의 $x$좌표의 합이 $0$일 때"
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
    "points": 4.7,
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "자연수 $m$에 대하여 이차함수 $y=x^2+2(m+k)x+9(m-k)^2$의 그래프가 $x$축과 한 점에서 만나도록 하는 양의 실수 $k$의 최솟값은? [4.7점]",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "이차함수의 그래프가 $x$축과 한 점에서 만나려면 이차방정식 $x^2+2(m+k)x+9(m-k)^2=0$의 판별식 $D=0$이어야 한다.\n$\\dfrac{D}{4}=(m+k)^2-9(m-k)^2=0$\n$(m+k)^2=\\{3(m-k)\\}^2$이므로\n(i) $m+k=3(m-k)\\implies 4k=2m\\implies k=\\dfrac{m}{2}$\n(ii) $m+k=-3(m-k)\\implies 2k=4m\\implies k=2m$\n$m$이 자연수이므로 $m \\ge 1$이고, 양의 실수 $k$의 최솟값은 $m=1$일 때 $\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 접선 조건과 자연수 매개변수 최솟값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 제곱근 분해와 $m=1$ 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수 $m$을 포함한 이차함수가 $x$축과 접할 조건 $D=0$을 합차 형태로 정리해 두 경우의 $k$를 구한 뒤 양의 실수 $k$의 최솟값을 판정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{D}{4}=(m+k)^2-9(m-k)^2=0$을 두 일차방정식 $m+k=\\pm 3(m-k)$로 분해한다.",
    "decisiveStep": "$k=\\frac{m}{2}$ 또는 $k=2m$에서 자연수 $m\\ge 1$일 때 최솟값 $\\frac{1}{2}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$\\frac{D}{4}=(m+k)^2-9(m-k)^2=0$을 두 일차방정식 $m+k=\\pm 3(m-k)$로 분해한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "양의 실수 $k$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $m$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "$x$축과 한 점에서 만나도록 하는"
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
    "wide": false,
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
    "content": "삼차다항식 $f(x)$가 다음 조건을 모두 만족시킬 때, $f(2)$의 값은? [4.8점]<br><div class='box'><br>(가) 다항식 $f(x)$를 $(x-1)(x+2)$로 나누었을 때의 몫과 나머지가 서로 같다.<br>(나) 다항식 $f(2x-1)$을 $(x-1)^2$으로 나누었을 때의 나머지는 $8$이다.<br></div>",
    "choices": [
      "$-100$",
      "$-90$",
      "$-80$",
      "$-70$",
      "$-60$"
    ],
    "answer": "③",
    "solution": "$f(x)$가 삼차다항식이므로 $(x-1)(x+2)$로 나누었을 때의 몫과 나머지는 일차식 $ax+b$ ($a\\ne 0$)이다.\n$f(x)=(x-1)(x+2)(ax+b)+(ax+b)=(ax+b)(x^2+x-1)$\n조건 (나)에서 $f(2x-1)=(x-1)^2 Q(x)+8$이므로 $2x-1=t$로 놓으면 $f(t)-8$은 $(t-1)^2$으로 나누어떨어진다.\n따라서 $f(1)=8$이므로 $a+b=8\\implies b=8-a$이다.\n$f(x)-8=\\{a(x-1)+8\\}\\{(x-1)(x+2)+1\\}-8=(x-1)\\{a(x^2+x-1)+8(x+2)\\}$\n이 식이 $(x-1)^2$으로 나누어떨어지므로 $a(x^2+x-1)+8(x+2)$에 $x=1$을 대입한 값이 $0$이어야 한다.\n$a(1)+8(3)=0\\implies a=-24$, $b=8-(-24)=32$\n따라서 $f(x)=(-24x+32)(x^2+x-1)$이므로 $f(2)=(-48+32)(4+2-1)=-80$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식 나눗셈 조건 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "몫과 나머지 일치 설정 후 $(x-1)^2$ 인수정리 적용으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식의 몫과 나머지가 같다는 조건에서 $f(x)=(ax+b)(x^2+x-1)$을 세우고 치환된 완전제곱식 나눗셈 조건을 이용해 $a, b$를 결정하는 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=(ax+b)(x^2+x-1)$을 세우고 조건 (나)에서 $f(x)-8$이 $(x-1)^2$으로 나누어떨어짐을 이용한다.",
    "decisiveStep": "$f(1)=a+b=8$로 $b=8-a$를 대입해 $(x-1)$을 묶은 뒤 $a+24=0\\implies a=-24, b=32$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(x)=(ax+b)(x^2+x-1)$을 세우고 조건 (나)에서 $f(x)-8$이 $(x-1)^2$으로 나누어떨어짐을 이용한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$f(t)-8$은 $(t-1)^2$으로 나누어떨어진다.",
            "evidenceType": "IMPLIED",
            "justification": "치환을 통해 f(x)-8이 (x-1)^2으로 나누어떨어짐을 도출함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차다항식 $f(x)$가 다음 조건을 모두 만족시킬 때"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지가 서로 같다."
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "서로 다른 세 실수 $\\alpha, \\beta, \\gamma$가 다음 조건을 모두 만족시킬 때, $\\alpha^2+\\beta^2+\\gamma^2+|(\\alpha-\\beta)(\\beta-\\gamma)(\\gamma-\\alpha)|$의 값은? [4.8점]<br><div class='box'><br>(가) $\\alpha+\\beta+\\gamma-(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)=3$<br>(나) $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha-\\alpha\\beta\\gamma=1$<br>(다) $\\alpha+\\beta+\\gamma+\\alpha\\beta\\gamma=0$<br></div>",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "$u=\\alpha+\\beta+\\gamma$, $v=\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha$, $w=\\alpha\\beta\\gamma$라 하면\n(가) $u-v=3$, (나) $v-w=1$, (다) $u+w=0$\n(가)+(나)에서 $u-w=4$이고, (다)와 더하면 $2u=4\\implies u=2$, $w=-2$, $v=-1$이다.\n따라서 $\\alpha, \\beta, \\gamma$는 삼차방정식 $t^3-2t^2-t+2=0$의 세 근이다.\n$t^2(t-2)-(t-2)=(t-2)(t-1)(t+1)=0$이므로 세 근은 $-1, 1, 2$이다.\n$\\alpha^2+\\beta^2+\\gamma^2=(-1)^2+1^2+2^2=6$\n$|(\\alpha-\\beta)(\\beta-\\gamma)(\\gamma-\\alpha)|=|(-1-1)(1-2)(2-(-1))|=|(-2)(-1)(3)|=6$\n따라서 구하는 값은 $6+6=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 세 근의 대칭식 연립 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 풀이 후 삼차방정식 인수분해만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 실수의 기본 대칭식 $u, v, w$에 대한 선형 연립방정식을 풀어 삼차방정식을 세우고 세 근 $\\alpha, \\beta, \\gamma$를 모두 구한 뒤 제곱합과 차의 곱을 계산하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$u=\\alpha+\\beta+\\gamma, v=\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha, w=\\alpha\\beta\\gamma$를 연립해 삼차방정식 $t^3-2t^2-t+2=0$을 세운다.",
    "decisiveStep": "세 근 $-1, 1, 2$를 구해 $\\alpha^2+\\beta^2+\\gamma^2=6$, $|(\\alpha-\\beta)(\\beta-\\gamma)(\\gamma-\\alpha)|=6$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$u=\\alpha+\\beta+\\gamma, v=\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha, w=\\alpha\\beta\\gamma$를 연립해 삼차방정식 $t^3-2t^2-t+2=0$을 세운다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\alpha^2+\\beta^2+\\gamma^2+|(\\alpha-\\beta)(\\beta-\\gamma)(\\gamma-\\alpha)|$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "삼차방정식 $t^3-2t^2-t+2=0$의 세 근이다.",
            "evidenceType": "IMPLIED",
            "justification": "세 근의 합, 둘씩 곱의 합, 곱을 구해 삼차방정식을 작성함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "서로 다른 세 실수 $\\alpha, \\beta, \\gamma$가"
          }
        ],
        "condition": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "다음 조건을 모두 만족시킬 때"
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
    "points": 4.9,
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
    "content": "양수 $a$에 대하여 꼭짓점이 $A(-2, -a)$이고 점 $B(2, 0)$을 지나는 이차함수 $y=f(x)$의 그래프와 꼭짓점이 $C(2, 2a)$인 이차함수 $y=g(x)$의 그래프가 있다. 점 $A$에서 $x$축에 내린 수선의 발을 $D$라 할 때, 사각형 $ABCD$의 넓이는 $24$이다. 이차함수 $y=g(x)$의 그래프가 $y$축과 만나는 점이 선분 $CD$ 위에 있을 때, $-1 \\le t \\le 3$을 만족시키는 실수 $t$에 대하여 $4f(t)-g(t)$의 최댓값과 최솟값의 합은? [4.9점]",
    "choices": [
      "$-18$",
      "$-16$",
      "$-14$",
      "$-12$",
      "$-10$"
    ],
    "answer": "③",
    "solution": "점 $D$의 좌표는 $(-2, 0)$이므로 $\\overline{AD}=a$, $\\overline{BC}=2a$이고 두 선분 $AD, BC$ 사이의 거리는 $2-(-2)=4$이다.\n사다리꼴 $ABCD$의 넓이는 $\\dfrac{1}{2}(a+2a)\\times 4=6a=24\\implies a=4$이다.\n따라서 $A(-2, -4)$, $B(2, 0)$, $C(2, 8)$, $D(-2, 0)$이다.\n$f(x)=p(x+2)^2-4$가 $B(2, 0)$을 지나므로 $16p-4=0\\implies p=\\dfrac{1}{4}$이고,\n$4f(x)=(x+2)^2-16=x^2+4x-12$이다.\n한편 선분 $CD$는 두 점 $(-2, 0), (2, 8)$을 잇는 선분이므로 $y$축과 만나는 점은 $(0, 4)$이다.\n$g(x)=q(x-2)^2+8$이 $(0, 4)$를 지나므로 $4q+8=4\\implies q=-1$이고,\n$g(x)=-(x-2)^2+8=-x^2+4x+4$이다.\n따라서 $4f(t)-g(t)=(t^2+4t-12)-(-t^2+4t+4)=2t^2-16$이다.\n$-1 \\le t \\le 3$에서 $t=0$일 때 최솟값 $-16$, $t=3$일 때 최댓값 $2(3)^2-16=2$를 가지므로 합은 $-16+2=-14$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 포물선 f(x), g(x)와 사다리꼴 ABCD 및 선분 CD의 y절편 교점을 동시에 나타내는 기하·함수 복합 도형이므로 작도 명세를 기술한다.",
      "spec": "꼭짓점이 A(-2, -a)이고 점 B(2, 0)을 지나는 아래로 볼록 포물선 y=f(x)와 꼭짓점이 C(2, 2a)이고 선분 CD와 y축의 교점을 지나는 위로 볼록 포물선 y=g(x)를 그린다. 점 A에서 x축에 내린 수선의 발 D(-2, 0)과 사다리꼴 ABCD의 네 변을 점선 및 실선으로 연결하고 면 채움은 하지 않는다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사다리꼴 넓이 역산 후 두 이차함수 식 결정 및 구간 최대·최소 계산으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사다리꼴 $ABCD$의 넓이로 매개변수 $a=4$를 구한 뒤 두 포물선 $f(x), g(x)$를 완전히 결정하고 일차결합 $4f(t)-g(t)$의 제한 구간 최대·최소 합을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "사다리꼴 $ABCD$ 넓이 $6a=24$에서 $a=4$를 구하고 $f(x)=\\frac{1}{4}(x+2)^2-4$, $g(x)=-(x-2)^2+8$을 결정한다.",
    "decisiveStep": "$4f(t)-g(t)=2t^2-16$을 얻어 구간 $[-1, 3]$에서 최댓값 $2$, 최솟값 $-16$의 합 $-14$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "사다리꼴 $ABCD$ 넓이 $6a=24$에서 $a=4$를 구하고 $f(x)=\\frac{1}{4}(x+2)^2-4$, $g(x)=-(x-2)^2+8$을 결정한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)=p(x+2)^2-4$가 $B(2, 0)$을 지나므로",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 좌표를 이용해 두 이차함수식을 표준형으로 설정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$의 그래프와 꼭짓점이 $C(2, 2a)$인 이차함수 $y=g(x)$의 그래프가 있다."
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 $ABCD$의 넓이는 $24$이다."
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
    "points": 4.0,
    "questionType": "단답형",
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
    "content": "[단답형 1] $x$에 대한 이차방정식 $x^2-2(k-2)x+k^2-2k-7=0$이 실근을 갖도록 하는 모든 자연수 $k$의 값의 합을 구하시오. [4.0점]",
    "choices": [],
    "answer": "$15$",
    "solution": "이차방정식이 실근을 가지므로 판별식 $\\dfrac{D}{4}\\ge 0$이다.\n$\\dfrac{D}{4}=(k-2)^2-(k^2-2k-7)=(k^2-4k+4)-(k^2-2k-7)=11-2k\\ge 0$\n$k\\le\\dfrac{11}{2}=5.5$\n이를 만족시키는 자연수 $k$는 $1, 2, 3, 4, 5$이므로 그 합은 $1+2+3+4+5=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 실근 조건 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 실근을 가질 조건 $D\\ge 0$에서 이차항 $k^2$이 소거되어 얻는 일차부등식을 만족하는 모든 자연수 $k$의 합을 구하는 단답형 문항이다.",
    "level": "하",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=(k-2)^2-(k^2-2k-7)\\ge 0$을 풀어 $k\\le\\frac{11}{2}$를 얻는다.",
    "decisiveStep": "자연수 $k=1, 2, 3, 4, 5$의 합 $15$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "짝수 판별식 $\\frac{D}{4}=(k-2)^2-(k^2-2k-7)\\ge 0$을 풀어 $k\\le\\frac{11}{2}$를 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q16",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 $k$의 값의 합을 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}\\ge 0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $x^2-2(k-2)x+k^2-2k-7=0$이"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "wide",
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
    "content": "[단답형 2] 삼차방정식 $x^3+(a-4)x-2a=0$의 서로 다른 실근의 개수가 $2$가 되도록 하는 실수 $a$의 값을 모두 구하시오. [5.0점]",
    "choices": [],
    "answer": "$-8, 1$",
    "solution": "주어진 삼차방정식에 $x=2$를 대입하면 $8+2a-8-2a=0$이므로 조립제법으로 인수분해하면\n$(x-2)(x^2+2x+a)=0$\n서로 다른 실근의 개수가 $2$가 되려면 다음 두 가지 경우가 가능하다.\n(i) $x^2+2x+a=0$이 $x\\ne 2$인 중근을 가질 때:\n$\\dfrac{D}{4}=1-a=0\\implies a=1$ (이때 중근은 $x=-1\\ne 2$로 성립)\n(ii) $x^2+2x+a=0$이 $x=2$와 다른 한 실근을 가질 때:\n$2^2+2(2)+a=0\\implies a=-8$ (이때 $x^2+2x-8=(x-2)(x+4)=0$이므로 실근 $-4, 2$로 성립)\n따라서 구하는 실수 $a$의 값은 $-8, 1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 중근 조건 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 경우 분류와 판별식 적용으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 인수정리로 $(x-2)(x^2+2x+a)=0$으로 인수분해한 뒤, 이차식이 중근을 갖는 경우와 $x=2$를 근으로 갖는 경우를 모두 찾아 서로 다른 실근 개수가 $2$가 되는 $a$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-2)(x^2+2x+a)=0$으로 인수분해하고 두 경우($D=0$ 또는 $x=2$ 대입)로 나누어 판별한다.",
    "decisiveStep": "$1-a=0\\implies a=1$과 $4+4+a=0\\implies a=-8$을 모두 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$(x-2)(x^2+2x+a)=0$으로 인수분해하고 두 경우($D=0$ 또는 $x=2$ 대입)로 나누어 판별한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q17",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 값을 모두 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "조립제법으로 인수분해하면",
            "evidenceType": "IMPLIED",
            "justification": "x=2를 근으로 찾아 (x-2)(x^2+2x+a)=0으로 인수분해함"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3+(a-4)x-2a=0$의"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근의 개수가 $2$가 되도록 하는"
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
    "points": 6.0,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "[단답형 3] 복소수 $z=a+bi$ ($a\\ne 0, b>0$)에 대하여 $z^2-\\bar{z}=0$일 때, $\\dfrac{z^{18}}{z^{18}+1}+\\dfrac{z^{17}}{z^{17}+1}+\\cdots+\\dfrac{z}{z+1}+\\dfrac{\\bar{z}}{\\bar{z}+1}+\\cdots+\\dfrac{\\bar{z}^{17}}{\\bar{z}^{17}+1}+\\dfrac{\\bar{z}^{18}}{\\bar{z}^{18}+1}$의 값을 구하시오. (단, $i=\\sqrt{-1}$이고, $\\bar{z}$는 $z$의 켤레복소수이다.) [6.0점]",
    "choices": [],
    "answer": "$18$",
    "solution": "$z^2=\\bar{z}$의 양변에 켤레복소수를 취하면 $\\bar{z}^2=z$이다.\n따라서 $z=\\bar{z}^2=(z^2)^2=z^4\\implies z(z^3-1)=0$이고, $b>0$이므로 $z\\ne 0$에서 $z^3=1$이다.\n$z^3-1=(z-1)(z^2+z+1)=0$이다. $b>0$이므로 $z\\ne1$이고 $z^2+z+1=0$이다. 또한 $z^2=\\bar z$와 $z^3=1$에서 $z\\bar{z}=1$, 즉 $\\bar{z}=\\dfrac{1}{z}$이다.\n임의의 자연수 $k$에 대하여 $z^k\\ne -1$이고 $\\bar{z}^k=\\dfrac{1}{z^k}$이므로\n$\\dfrac{z^k}{z^k+1}+\\dfrac{\\bar{z}^k}{\\bar{z}^k+1}=\\dfrac{z^k}{z^k+1}+\\dfrac{\\frac{1}{z^k}}{\\frac{1}{z^k}+1}=\\dfrac{z^k}{z^k+1}+\\dfrac{1}{1+z^k}=1$\n$k=1, 2, \\dots, 18$까지 $18$개 쌍의 합이므로 구하는 값은 $18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허근 $z$와 켤레복소수 역수 대칭 합 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$z\\bar{z}=1$을 이용한 대칭 쌍 합산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2-\\bar{z}=0$으로부터 $z^3=1$과 $z\\bar{z}=1$을 도출하고, 켤레 역수 대칭 $\\frac{z^k}{z^k+1}+\\frac{\\bar{z}^k}{\\bar{z}^k+1}=1$을 이용해 $18$개 쌍의 합을 구하는 고난도 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "$z^2=\\bar{z}$에서 $z^3=z\\bar{z}=1$을 보이고 $\\bar{z}^k=\\frac{1}{z^k}$을 대입해 각 쌍의 합이 $1$임을 도출한다.",
    "decisiveStep": "$k=1$부터 $18$까지 모든 쌍의 합이 $1$이므로 총합 $18$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$z^2=\\bar{z}$에서 $z^3=z\\bar{z}=1$을 보이고 $\\bar{z}^k=\\frac{1}{z^k}$을 대입해 각 쌍의 합이 $1$임을 도출한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q18",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "양변에 켤레복소수를 취하면 $\\bar{z}^2=z$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a+bi$ ($a\\ne 0, b>0$)에 대하여"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$z^2-\\bar{z}=0$일 때"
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
    "points": 10.0,
    "questionType": "서술형",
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
    "content": "[서술형 1] 다항식 $f(x)$를 $x^2-x+1$로 나누었을 때의 몫을 $g(x)$라 하면 $f(x)$와 $g(x)$는 다음 조건을 만족시킨다. 아래 물음에 답하시오. [총 10.0점]<br><br>(가) 다항식 $f(x)$를 $x^2-x+1$로 나누었을 때의 나머지는 $2x+3$이고, $f(x)$를 $x-1$로 나누었을 때의 나머지는 $10$이다.<br>(나) $g(-1)=3$<br><br>(1) $f(x)$를 $x^3+1$로 나누었을 때의 나머지를 구하는 과정을 서술하시오. [4.0점]<br>(2) $f(x)$를 $(x^2-x+1)(x^2-1)$로 나누었을 때의 나머지를 구하는 과정을 서술하시오. [6.0점]",
    "choices": [],
    "answer": "(1) $3x^2-x+6$ (2) $x^3+3x^2-x+7$",
    "solution": "(1) $f(x)=(x^2-x+1)g(x)+2x+3$이고, $g(-1)=3$이므로 $g(x)=(x+1)Q(x)+3$이라 할 수 있다.\n따라서\n$f(x)=(x^2-x+1)\\{(x+1)Q(x)+3\\}+2x+3=(x^3+1)Q(x)+3(x^2-x+1)+2x+3$\n$=(x^3+1)Q(x)+3x^2-x+6$\n그러므로 $x^3+1$로 나누었을 때의 나머지는 $3x^2-x+6$이다.\n(2) $(x^2-x+1)(x^2-1)=(x^3+1)(x-1)$이므로 $f(x)$를 이로 나눈 몫을 $Q_1(x)$, 나머지를 $R(x)$라 하자.\n$R(x)$는 삼차 이하이고 $x^3+1$로 나눈 나머지가 $3x^2-x+6$이므로 $R(x)=a(x^3+1)+3x^2-x+6$ ($a$는 상수)라 놓을 수 있다.\n$f(1)=10$이므로 $R(1)=2a+3-1+6=2a+8=10\\implies a=1$\n따라서 구하는 나머지는 $(x^3+1)+3x^2-x+6=x^3+3x^2-x+7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차·사차식 나눗셈 나머지 단계 확장 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "몫 식 대입과 나머지 형태 설정만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식 나눗셈의 몫 $g(x)$ 조건을 $x^3+1$ 나눗셈과 $(x^2-x+1)(x^2-1)$ 나눗셈으로 순차 확장하여 2차·3차 나머지를 단계별로 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$g(x)=(x+1)Q(x)+3$을 대입해 $x^3+1$ 나머지를 먼저 구한 뒤 $(x^3+1)(x-1)$ 나머지를 $a(x^3+1)+3x^2-x+6$으로 세운다.",
    "decisiveStep": "$f(1)=2a+8=10\\implies a=1$을 구해 $x^3+3x^2-x+7$을 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$g(x)=(x+1)Q(x)+3$을 대입해 $x^3+1$ 나머지를 먼저 구한 뒤 $(x^3+1)(x-1)$ 나머지를 $a(x^3+1)+3x^2-x+6$으로 세운다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$f(1)=10$이므로 $R(1)=2a+3-1+6=2a+8=10\\implies a=1$",
            "evidenceType": "IMPLIED",
            "justification": "x^3+1 나눗셈 나머지를 이용해 3차 나머지 형태를 설정하고 f(1)=10을 대입함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x^2-x+1$로 나누었을 때의 몫을 $g(x)$라 하면"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지는 $2x+3$이고"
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
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "wide",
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
    "content": "[서술형 2] 이차함수 $f(x)=x^2+ax+b$의 그래프가 두 점 $A(1, 2)$, $B(3, 4)$를 지난다. 아래 물음에 답하시오. [총 10.0점]<br><br>(1) 두 상수 $a, b$의 값을 구하는 과정을 서술하시오. [4.0점]<br>(2) $1 \\le x \\le 3$에서 이차함수 $y=f(x)$의 그래프가 실수 $n$의 값에 관계없이 점 $(0, 1)$을 지나는 직선 $y=nx+1$과 서로 다른 두 점에서 만나도록 하는 실수 $n$의 값의 범위를 구하는 과정을 서술하시오. [6.0점]",
    "choices": [],
    "answer": "(1) $a=-3, b=4$ (2) $-3+2\\sqrt{3} < n \\le 1$",
    "solution": "(1) $f(1)=1+a+b=2\\implies a+b=1$, $f(3)=9+3a+b=4\\implies 3a+b=-5$\n두 식을 빼면 $2a=-6\\implies a=-3$, $b=4$이다. 따라서 $f(x)=x^2-3x+4$이다.\n(2) $1 \\le x \\le 3$에서 $y=x^2-3x+4$와 $y=nx+1$이 서로 다른 두 점에서 만나려면 방정식\n$h(x)=x^2-(n+3)x+3=0$이 구간 $[1, 3]$에서 서로 다른 두 실근을 가져야 한다.\n(i) 판별식 $D=(n+3)^2-12>0\\implies n < -3-2\\sqrt{3}$ 또는 $n > -3+2\\sqrt{3}$\n(ii) 대칭축의 위치: $1 < \\dfrac{n+3}{2} < 3\\implies -1 < n < 3$\n(iii) 구간의 양 끝점에서의 함숫값:\n$h(1)=1-(n+3)+3=1-n \\ge 0\\implies n \\le 1$\n$h(3)=9-3(n+3)+3=3-3n \\ge 0\\implies n \\le 1$\n(i), (ii), (iii)을 모두 만족시키는 실수 $n$의 값의 범위는 $-3+2\\sqrt{3} < n \\le 1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수와 직선의 두 교점 조건 서술형 문항이다."
    },
    "solutionPlan": {
      "kind": "polynomial-spike-v1",
      "title": "구간 [1, 3]에서 y=x²-3x+4와 y=nx+1의 두 교점",
      "width": 380,
      "height": 260,
      "domain": [
        0,
        4
      ],
      "range": [
        0,
        6
      ],
      "functions": [
        {
          "expr": "x^2 - 3*x + 4",
          "label": "y=x²-3x+4",
          "color": "#2563eb"
        },
        {
          "expr": "x + 1",
          "label": "y=x+1 (n=1)",
          "color": "#dc2626"
        },
        {
          "expr": "(-3+2*sqrt(3))*x + 1",
          "label": "접선 경계",
          "color": "#16a34a"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 2,
          "label": "A(1, 2)"
        },
        {
          "x": 3,
          "y": 4,
          "label": "B(3, 4)"
        }
      ],
      "axes": true,
      "grid": true
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수를 두 점으로 결정한 뒤 제한된 구간 $[1, 3]$에서 정점 $(0, 1)$을 지나는 직선과 서로 다른 두 점에서 만날 조건을 판별식, 대칭축, 경계 함숫값의 근의 분리로 풀어내는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$h(x)=x^2-(n+3)x+3=0$이 $[1, 3]$에서 서로 다른 두 실근을 갖도록 판별식 $D>0$, 축 위치, $h(1)\\ge 0, h(3)\\ge 0$을 연립한다.",
    "decisiveStep": "접선 경계 $n=-3+2\\sqrt{3}$과 끝점 경계 $n=1$을 구해 $-3+2\\sqrt{3}<n\\le 1$을 도출한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$h(x)=x^2-(n+3)x+3=0$이 $[1, 3]$에서 서로 다른 두 실근을 갖도록 판별식 $D>0$, 축 위치, $h(1)\\ge 0, h(3)\\ge 0$을 연립한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 $n$의 값의 범위를 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "근의분리",
            "src": "solution",
            "quote": "구간 $[1, 3]$에서 서로 다른 두 실근을 가져야 한다.",
            "evidenceType": "IMPLIED",
            "justification": "판별식, 축의 위치, 경계 함숫값 부호의 근의 분리 조건을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$1 \\le x \\le 3$에서"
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
