/* 2021학년도 순천고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "21_순천고_1학기_중간_고1_유사2";
window.examDisplayTitle = "21_순천고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "21_순천고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/21_순천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-12-03"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "content": "$x=1+2i$, $y=1-2i$일 때, $\\dfrac{y^2}{x}+\\dfrac{x^2}{y}$의 값은? (단, $i=\\sqrt{-1}$) [3.9점]",
    "choices": [
      "$-6$",
      "$-\\dfrac{26}{5}$",
      "$-5$",
      "$-\\dfrac{24}{5}$",
      "$-\\dfrac{22}{5}$"
    ],
    "answer": "⑤",
    "solution": "$x+y=(1+2i)+(1-2i)=2$, $xy=(1+2i)(1-2i)=1+4=5$이다.\n따라서 $\\dfrac{y^2}{x}+\\dfrac{x^2}{y}=\\dfrac{x^3+y^3}{xy}=\\dfrac{(x+y)^3-3xy(x+y)}{xy}=\\dfrac{2^3-3\\cdot 5\\cdot 2}{5}=\\dfrac{8-30}{5}=-\\dfrac{22}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수와 곱셈공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 곱셈공식 변형으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 $x, y$의 합과 곱을 구해 분수식 $\\dfrac{y^2}{x}+\\dfrac{x^2}{y}$의 값을 계산하는 문항이다.",
    "primaryMethod": "통분한 $\\dfrac{x^3+y^3}{xy}$에 $x+y=2$, $xy=5$와 세제곱의 합 변형 공식을 적용한다.",
    "decisiveStep": "$\\dfrac{(x+y)^3-3xy(x+y)}{xy}=\\dfrac{8-30}{5}=-\\dfrac{22}{5}$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "통분한 $\\dfrac{x^3+y^3}{xy}$에 $x+y=2$, $xy=5$와 세제곱의 합 변형 공식을 적용한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$x=1+2i$, $y=1-2i$일 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\dfrac{y^2}{x}+\\dfrac{x^2}{y}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "=\\dfrac{(x+y)^3-3xy(x+y)}{xy}",
            "evidenceType": "IMPLIED",
            "justification": "분자를 세제곱 합의 곱셈공식 변형으로 전개함"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "$xy=(1+2i)(1-2i)=1+4=5$이다.",
            "evidenceType": "IMPLIED",
            "justification": "켤레복소수의 합과 곱을 먼저 구함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
    "rpmPrimaryRecordId": "H1-RPM-024"
  },
  {
    "id": 2,
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_FACTOR",
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.3,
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
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "다항식 $x^3-4x^2+kx+6$이 $x-2$를 인수로 가질 때, 이 다항식을 바르게 인수분해한 것은? (단, $k$는 상수이다.) [3.3점]",
    "choices": [
      "$(x-1)(x-2)(x+3)$",
      "$(x+1)(x-2)(x+3)$",
      "$(x+1)(x-2)(x-3)$",
      "$(x-1)(x-2)(x-3)$",
      "$(x+1)(x+2)(x-3)$"
    ],
    "answer": "③",
    "solution": "$P(x)=x^3-4x^2+kx+6$이라 하면 $P(2)=8-16+2k+6=2k-2=0$이므로 $k=1$이다.\n조립제법을 이용해 $x^3-4x^2+x+6$을 $x-2$로 나누면\n$x^3-4x^2+x+6=(x-2)(x^2-2x-3)=(x+1)(x-2)(x-3)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 고차식 인수분해 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 이차식 분해로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식이 특정 일차식을 인수로 가질 조건으로 미정계수를 정한 뒤 완전히 인수분해하는 문항이다.",
    "primaryMethod": "$x=2$를 대입해 $k=1$을 구하고 조립제법으로 이차 인수를 분해한다.",
    "decisiveStep": "$x^3-4x^2+x+6=(x+1)(x-2)(x-3)$으로 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x=2$를 대입해 $k=1$을 구하고 조립제법으로 이차 인수를 분해한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^3-4x^2+kx+6$이 $x-2$를"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "바르게 인수분해한 것은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 이용해 $x^3-4x^2+x+6$을 $x-2$로 나누면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$x-2$를 인수로 가질 때,"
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
    "content": "두 다항식 $A=2x^3-x^2+3x-1$, $B=x^3+2x^2-x+4$에 대하여 $2(A-B)-(A-3B)$는? [3.4점]",
    "choices": [
      "$3x^3-x^2+2x+3$",
      "$3x^3+x^2-2x+3$",
      "$3x^3+x^2+2x-3$",
      "$3x^3+x^2+2x+3$",
      "$x^3+x^2+2x+3$"
    ],
    "answer": "④",
    "solution": "$2(A-B)-(A-3B)=2A-2B-A+3B=A+B$이다.\n$A+B=(2x^3-x^2+3x-1)+(x^3+2x^2-x+4)=3x^3+x^2+2x+3$이다.",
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
    "difficultyReason": "다항식의 일차결합식을 먼저 간단히 정리한 뒤 동류항끼리 합산하는 문항이다.",
    "primaryMethod": "$2(A-B)-(A-3B)=A+B$로 정리한 뒤 $A, B$를 더한다.",
    "decisiveStep": "$A+B=3x^3+x^2+2x+3$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2(A-B)-(A-3B)=A+B$로 정리한 뒤 $A, B$를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^3-x^2+3x-1$, $B=x^3+2x^2-x+4$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$2(A-B)-(A-3B)$는?"
          }
        ],
        "method": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$2(A-B)-(A-3B)=2A-2B-A+3B=A+B$이다.",
            "evidenceType": "IMPLIED",
            "justification": "문자식을 간단히 A+B로 정리한 뒤 대입함"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "$A+B=(2x^3-x^2+3x-1)+(x^3+2x^2-x+4)=3x^3+x^2+2x+3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 다항식의 동류항 계수를 합산함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-002"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.5,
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
      "제곱식"
    ],
    "content": "$x$에 대한 이차식 $x^2-2(k+1)x+k^2+3k-1$이 완전제곱식이 되도록 하는 실수 $k$의 값은? [3.5점]",
    "choices": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "④",
    "solution": "주어진 이차식이 완전제곱식이므로 판별식 $\\dfrac{D}{4}=(k+1)^2-(k^2+3k-1)=0$이다.\n$k^2+2k+1-k^2-3k+1=-k+2=0$이므로 $k=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식의 완전제곱식 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식이 완전제곱식이 되기 위한 상수 조건을 판별식 $D=0$으로 구하는 문항이다.",
    "primaryMethod": "판별식 $D/4=(k+1)^2-(k^2+3k-1)=0$을 푼다.",
    "decisiveStep": "$-k+2=0 \\implies k=2$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "제곱식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "판별식 $D/4=(k+1)^2-(k^2+3k-1)=0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "$x$에 대한 이차식 $x^2-2(k+1)x+k^2+3k-1$이"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(k+1)^2-(k^2+3k-1)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "stem",
            "quote": "완전제곱식이 되도록 하는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "rpmPrimaryRecordId": "H1-RPM-015"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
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
    "content": "이차방정식 $3x^2-4x+k+1=0$이 서로 다른 두 실근을 갖도록 하는 가장 큰 정수 $k$의 값은? [3.6점]",
    "choices": [
      "$0$",
      "$-1$",
      "$-2$",
      "$-3$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "서로 다른 두 실근을 가지므로 판별식 $\\dfrac{D}{4}=(-2)^2-3(k+1)=1-3k>0 \\implies k<\\dfrac{1}{3}$이다.\n따라서 가장 큰 정수 $k$의 값은 $0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 판별식 부등식 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 서로 다른 두 실근을 갖도록 하는 최대 정수를 구하는 문항이다.",
    "primaryMethod": "판별식 $D/4=(-2)^2-3(k+1)>0$을 풀어 정수 최댓값을 찾는다.",
    "decisiveStep": "$1-3k>0 \\implies k<\\dfrac{1}{3}$이므로 가장 큰 정수 $k$는 $0$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $D/4=(-2)^2-3(k+1)>0$을 풀어 정수 최댓값을 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $3x^2-4x+k+1=0$이"
          }
        ],
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "가장 큰 정수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-2)^2-3(k+1)=1-3k>0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 갖도록 하는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "rpmPrimaryRecordId": "H1-RPM-028"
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
    "content": "연립부등식 $3x-4<5x+2\\le 2x+11$을 만족시키는 모든 정수 $x$의 개수는? [3.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$3x-4<5x+2$에서 $-2x<6 \\implies x>-3$이다.\n$5x+2\\le 2x+11$에서 $3x\\le 9 \\implies x\\le 3$이다.\n공통 범위는 $-3<x\\le 3$이므로 정수 $x$는 $-2, -1, 0, 1, 2, 3$의 $6$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 일차부등식 풀이로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A<B\\le C$ 꼴 연립일차부등식을 풀어 해의 정수 개수를 세는 문항이다.",
    "primaryMethod": "$3x-4<5x+2$와 $5x+2\\le 2x+11$의 공통 범위를 구한다.",
    "decisiveStep": "$-3<x\\le 3$을 만족하는 정수는 $-2, -1, 0, 1, 2, 3$의 $6$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "$3x-4<5x+2$와 $5x+2\\le 2x+11$의 공통 범위를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "연립부등식 $3x-4<5x+2\\le 2x+11$을"
          }
        ],
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $x$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "공통 범위는 $-3<x\\le 3$이므로",
            "evidenceType": "IMPLIED",
            "justification": "두 부등식의 해를 구해 공통 범위를 찾음"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "solution",
            "quote": "정수 $x$는 $-2, -1, 0, 1, 2, 3$의 $6$개이다.",
            "evidenceType": "NAMED"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-045"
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "인수분해형"
    ],
    "content": "사차방정식 $x^4-2x^3-7x^2+8x+12=0$의 가장 큰 근을 $\\alpha$, 가장 작은 근을 $\\beta$라 할 때, $\\alpha\\beta$의 값은? [3.7점]",
    "choices": [
      "$-12$",
      "$-10$",
      "$-9$",
      "$-8$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "$P(x)=x^4-2x^3-7x^2+8x+12$라 하면 $P(-1)=1+2-7-8+12=0$, $P(2)=16-16-28+16+12=0$이다.\n조립제법으로 인수분해하면 $(x+1)(x-2)(x^2-x-6)=(x+2)(x+1)(x-2)(x-3)=0$이다.\n네 근은 $-2, -1, 2, 3$이므로 $\\alpha=3$, $\\beta=-2$이고 $\\alpha\\beta=3\\cdot(-2)=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식의 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 이차식 분해로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차방정식을 인수정리와 조립제법으로 인수분해해 최대 근과 최소 근의 곱을 구하는 문항이다.",
    "primaryMethod": "$x=-1, 2$를 대입해 인수를 찾고 조립제법으로 네 근을 모두 구한다.",
    "decisiveStep": "$(x+2)(x+1)(x-2)(x-3)=0$에서 $\\alpha=3$, $\\beta=-2$이므로 $\\alpha\\beta=-6$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$x=-1, 2$를 대입해 인수를 찾고 조립제법으로 네 근을 모두 구한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $x^4-2x^3-7x^2+8x+12=0$의"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$\\alpha\\beta$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법으로 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$P(-1)=1+2-7-8+12=0$,",
            "evidenceType": "IMPLIED",
            "justification": "P(-1)=0, P(2)=0으로 일차 인수를 찾음"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039"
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
    "wide": true,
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
    "content": "세 수 $x$, $y$, $z$에 대하여 $x+y+z=2$, $xy+yz+zx=-3$, $xyz=4$일 때, $(x+y)(y+z)(z+x)$의 값은? [4.7점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "$x+y=2-z$, $y+z=2-x$, $z+x=2-y$이므로\n$(x+y)(y+z)(z+x)=(2-x)(2-y)(2-z)$\n$=2^3-2^2(x+y+z)+2(xy+yz+zx)-xyz$\n$=8-4\\cdot 2+2\\cdot(-3)-4=-10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼변수 곱셈공식 활용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 전개와 대입으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼변수 대칭식의 합·둘씩 곱·세 수의 곱으로부터 $(x+y)(y+z)(z+x)$를 계산하는 문항이다.",
    "primaryMethod": "$x+y=2-z$ 등을 대입해 $(2-x)(2-y)(2-z)$의 전개 공식으로 계산한다.",
    "decisiveStep": "$8-4(x+y+z)+2(xy+yz+zx)-xyz=8-8-6-4=-10$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x+y=2-z$ 등을 대입해 $(2-x)(2-y)(2-z)$의 전개 공식으로 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y+z=2$,"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$(x+y)(y+z)(z+x)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$(x+y)(y+z)(z+x)=(2-x)(2-y)(2-z)$",
            "evidenceType": "IMPLIED",
            "justification": "삼차 전개 공식을 적용하기 위해 각 인수를 2-변수로 바꿈"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$xyz=4$일 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "$2500$개의 이차식 $2500x^2-4x-1$, $2499x^2-4x-1$, $\\cdots$, $x^2-4x-1$ 중에서 $x$의 계수와 상수항이 정수인 두 일차식의 곱으로 인수분해되는 것의 개수는? [4.9점]",
    "choices": [
      "$48$",
      "$49$",
      "$50$",
      "$51$",
      "$52$"
    ],
    "answer": "①",
    "solution": "$kx^2-4x-1$ ($1\\le k\\le 2500$, $k$는 자연수)이 정수 계수 일차식의 곱으로 인수분해되려면\n$(ax+1)(bx-1)=abx^2+(b-a)x-1$ (단, $a$, $b$는 자연수) 꼴이어야 한다.\n계수를 비교하면 $ab=k$, $b-a=-4 \\implies a=b+4$이다.\n따라서 $k=b(b+4)\\le 2500$을 만족시키는 자연수 $b$의 개수를 세면 된다.\n$48\\times 52=2496\\le 2500$이고 $49\\times 53=2597>2500$이므로 가능한 자연수 $b$는 $1$부터 $48$까지 $48$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수 계수 이차식의 인수분해 가능 개수를 세는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 형태 설정과 부등식 범위 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $1$부터 $2500$까지 변할 때 정수 계수 두 일차식으로 인수분해되는 식의 개수를 세는 문항이다.",
    "primaryMethod": "$(ax+1)(bx-1)=abx^2+(b-a)x-1$로 놓고 $a-b=4$, $ab\\le 2500$인 자연수 $b$의 개수를 센다.",
    "decisiveStep": "$b(b+4)\\le 2500$에서 $48\\times 52=2496\\le 2500<49\\times 53$이므로 $48$개이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$(ax+1)(bx-1)=abx^2+(b-a)x-1$로 놓고 $a-b=4$, $ab\\le 2500$인 자연수 $b$의 개수를 센다."
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "$2500$개의 이차식 $2500x^2-4x-1$,"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해되는 것의 개수는?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면 $ab=k$, $b-a=-4",
            "evidenceType": "IMPLIED",
            "justification": "인수분해 꼴을 전개하여 일차항과 이차항 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "solution",
            "quote": "가능한 자연수 $b$는 $1$부터 $48$까지 $48$개이다.",
            "evidenceType": "NAMED"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "rpmPrimaryRecordId": "H1-RPM-017"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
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
    "content": "복소수 $z=\\dfrac{1-i}{\\sqrt{2}}$일 때, $z^{2022}+z^{2024}$의 값은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$1-i$",
      "$1+i$",
      "$-1+i$",
      "$-1-i$",
      "$2i$"
    ],
    "answer": "②",
    "solution": "$z^2=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=\\dfrac{-2i}{2}=-i$이므로 $z^4=(-i)^2=-1$, $z^8=1$이다.\n$2022=8\\times 252+6$, $2024=8\\times 253$이므로\n$z^{2022}=z^6=z^4\\cdot z^2=(-1)(-i)=i$, $z^{2024}=1$이다.\n따라서 $z^{2022}+z^{2024}=1+i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱의 8주기 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 계산과 주기 적용으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z=\\dfrac{1-i}{\\sqrt{2}}$의 거듭제곱 주기를 이용해 고차 거듭제곱 두 항의 합을 구하는 문항이다.",
    "primaryMethod": "$z^2=-i$, $z^4=-1$, $z^8=1$의 $8$주기 성질을 이용해 $z^{2022}$과 $z^{2024}$의 값을 구한다.",
    "decisiveStep": "$2022=8\\times 252+6$에서 $z^6=i$, $z^{2024}=1$이므로 합은 $1+i$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z^2=-i$, $z^4=-1$, $z^8=1$의 $8$주기 성질을 이용해 $z^{2022}$과 $z^{2024}$의 값을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{1-i}{\\sqrt{2}}$일 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$z^{2022}+z^{2024}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$z^4=(-i)^2=-1$, $z^8=1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "z^8=1인 8주기 성질을 이용함"
          }
        ],
        "condition": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 11,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.1,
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
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)$를 $x-2$로 나누었을 때의 나머지는 $7$이고, $x+3$으로 나누었을 때의 나머지는 $-3$이다. $P(x)$를 $x^2+x-6$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(1)$의 값은? [4.1점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$x^2+x-6=(x-2)(x+3)$이므로 나머지 $R(x)=ax+b$라 하자.\n나머지정리에 의해 $P(2)=R(2)=2a+b=7$, $P(-3)=R(-3)=-3a+b=-3$이다.\n두 식을 빼면 $5a=10 \\implies a=2$, $b=3$이므로 $R(x)=2x+3$이다.\n따라서 $R(1)=2\\cdot 1+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 나눗셈의 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식으로 나눈 나머지로 이차식 나눗셈의 나머지 $R(x)$를 구한 뒤 함숫값 $R(1)$을 계산하는 문항이다.",
    "primaryMethod": "$R(x)=ax+b$로 놓고 $R(2)=7$, $R(-3)=-3$을 연립한다.",
    "decisiveStep": "$a=2$, $b=3$을 구해 $R(1)=2+3=5$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$R(x)=ax+b$로 놓고 $R(2)=7$, $R(-3)=-3$을 연립한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-2$로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의해 $P(2)=R(2)=2a+b=7$,",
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
    "id": 12,
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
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
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $x^2+2x-4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha^2+\\beta^2$과 $\\alpha\\beta$를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은? [4.5점]",
    "choices": [
      "$x^2+8x-48=0$",
      "$x^2-8x+48=0$",
      "$x^2-8x-48=0$",
      "$x^2-16x-48=0$",
      "$x^2+16x+48=0$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에서 $\\alpha+\\beta=-2$, $\\alpha\\beta=-4$이다.\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=(-2)^2-2(-4)=12$이다.\n새로운 두 근 $12$와 $-4$의 합은 $12+(-4)=8$, 곱은 $12\\cdot(-4)=-48$이다.\n따라서 $x^2$의 계수가 $1$인 이차방정식은 $x^2-8x-48=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계로 이차방정식을 작성하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 이차방정식의 두 근으로부터 $\\alpha^2+\\beta^2$과 $\\alpha\\beta$를 새 두 근으로 하는 이차방정식을 작성하는 문항이다.",
    "primaryMethod": "$\\alpha+\\beta=-2$, $\\alpha\\beta=-4$에서 $\\alpha^2+\\beta^2=12$를 구해 새 두 근의 합과 곱으로 방정식을 세운다.",
    "decisiveStep": "새 두 근 $12$, $-4$의 합 $8$, 곱 $-48$에서 $x^2-8x-48=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha+\\beta=-2$, $\\alpha\\beta=-4$에서 $\\alpha^2+\\beta^2=12$를 구해 새 두 근의 합과 곱으로 방정식을 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+2x-4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x^2$의 계수가 $1$인 이차방정식은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서 $\\alpha+\\beta=-2$, $\\alpha\\beta=-4$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$\\alpha^2+\\beta^2$과 $\\alpha\\beta$를 두 근으로 하고"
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
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.8,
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
    "content": "함수 $f(x)=x^2-4x+7$에 대하여 $f(\\alpha)=4$, $f(\\beta)=4$를 만족시키는 서로 다른 두 실수 $\\alpha$, $\\beta$에 대하여 $\\alpha^3+\\beta^3$의 값은? [4.8점]",
    "choices": [
      "$16$",
      "$20$",
      "$24$",
      "$26$",
      "$28$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=4$에서 $x^2-4x+7=4 \\implies x^2-4x+3=0$의 서로 다른 두 근이 $\\alpha$, $\\beta$이다.\n근과 계수의 관계에 의해 $\\alpha+\\beta=4$, $\\alpha\\beta=3$이다.\n따라서 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=4^3-3\\cdot 3\\cdot 4=64-36=28$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근과 곱셈공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 세제곱의 합 공식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 두 같은 함숫값 조건을 이차방정식의 두 근으로 해석해 세제곱의 합을 구하는 문항이다.",
    "primaryMethod": "$f(x)=4$에서 얻은 $x^2-4x+3=0$의 두 근 $\\alpha, \\beta$에 근과 계수의 관계를 적용한다.",
    "decisiveStep": "$\\alpha+\\beta=4$, $\\alpha\\beta=3$을 이용해 $\\alpha^3+\\beta^3=4^3-3\\cdot 3\\cdot 4=28$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$f(x)=4$에서 얻은 $x^2-4x+3=0$의 두 근 $\\alpha, \\beta$에 근과 계수의 관계를 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "함수 $f(x)=x^2-4x+7$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\alpha^3+\\beta^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의해 $\\alpha+\\beta=4$, $\\alpha\\beta=3$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=4^3-3\\cdot 3\\cdot 4=64-36=28$이다.",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합 변형 공식을 적용함"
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
    "points": 4,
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=x^2-4x+k$의 그래프가 $x$축과 서로 다른 두 점에서 만나고, 그 두 점 사이의 거리가 $6$일 때, 실수 $k$의 값은? [4.0점]",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "③",
    "solution": "$x^2-4x+k=0$의 두 실근을 $\\alpha$, $\\beta$라 하면 $\\alpha+\\beta=4$, $\\alpha\\beta=k$이고 $|\\alpha-\\beta|=6$이다.\n$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta$에서 $6^2=4^2-4k \\implies 36=16-4k \\implies k=-5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 $x$절편 사이의 거리와 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 차 제곱 공식으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프와 $x$축의 두 교점 사이의 거리를 근과 계수의 관계로 해석해 상수를 구하는 문항이다.",
    "primaryMethod": "$x^2-4x+k=0$의 두 근 $\\alpha, \\beta$에 대해 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=36$을 푼다.",
    "decisiveStep": "$16-4k=36 \\implies k=-5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$x^2-4x+k=0$의 두 근 $\\alpha, \\beta$에 대해 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=36$을 푼다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+k$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "$\\alpha+\\beta=4$, $\\alpha\\beta=k$이고",
            "evidenceType": "IMPLIED",
            "justification": "x축 교점의 x좌표를 이차방정식의 두 근으로 두고 합과 곱을 구함"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "solution",
            "quote": "$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta$에서",
            "evidenceType": "IMPLIED",
            "justification": "두 교점 사이의 거리 |α-β|=6을 제곱 관계식에 대입함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
    "rpmPrimaryRecordId": "H1-RPM-033"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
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
    "content": "이차함수 $y=x^2+2ax+a^2-2a$의 그래프가 실수 $a$의 값에 관계없이 항상 직선 $y=mx+n$에 접할 때, 두 실수 $m$, $n$에 대하여 $m+n$의 값은? [4.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$x^2+2ax+a^2-2a=mx+n$에서 $x^2+(2a-m)x+a^2-2a-n=0$이다.\n항상 접하므로 판별식 $D=(2a-m)^2-4(a^2-2a-n)=0$이다.\n전개하여 $a$에 대해 정리하면 $(-4m+8)a+m^2+4n=0$이다.\n$a$의 값에 관계없이 항상 성립하므로 $-4m+8=0 \\implies m=2$, $m^2+4n=4+4n=0 \\implies n=-1$이다.\n따라서 $m+n=2+(-1)=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 접선 조건을 항등식으로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 전개와 항등식 계수 비교로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 $a$의 값에 관계없이 포물선이 항상 접하는 직선의 방정식을 판별식 항등식으로 구하는 문항이다.",
    "primaryMethod": "연립방정식의 판별식 $D=0$을 $a$에 대한 항등식으로 정리한다.",
    "decisiveStep": "$(-4m+8)a+m^2+4n=0$에서 $m=2$, $n=-1$을 구해 $m+n=1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "연립방정식의 판별식 $D=0$을 $a$에 대한 항등식으로 정리한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+2ax+a^2-2a$의 그래프가"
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
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(2a-m)^2-4(a^2-2a-n)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "실수 $a$의 값에 관계없이 항상",
            "evidenceType": "IMPLIED",
            "justification": "a에 대한 항등식 조건으로 m, n을 결정함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "rpmPrimaryRecordId": "H1-RPM-036"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
      "구간 최대·최소"
    ],
    "content": "$-2\\le x\\le 3$일 때, 이차함수 $y=-x^2+2x+k$의 최솟값이 $-5$일 때, 이 이차함수의 최댓값은? (단, $k$는 상수이다.) [4.4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$y=-(x-1)^2+k+1$이고 대칭축 $x=1$이 구간 $-2\\le x\\le 3$에 포함된다.\n축에서 가장 먼 경계는 $x=-2$이므로 최솟값은 $-(-2-1)^2+k+1=k-8=-5 \\implies k=3$이다.\n따라서 $x=1$일 때 최댓값은 $k+1=3+1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수의 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 정리와 경계 비교로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 범위에서 위로 볼록한 이차함수의 최솟값 조건으로 상수를 정한 뒤 최댓값을 구하는 문항이다.",
    "primaryMethod": "$y=-(x-1)^2+k+1$에서 축 $x=1$로부터 가장 먼 $x=-2$의 최솟값 $-5$로 $k$를 구한다.",
    "decisiveStep": "$k-8=-5 \\implies k=3$을 구해 최댓값 $k+1=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=-(x-1)^2+k+1$에서 축 $x=1$로부터 가장 먼 $x=-2$의 최솟값 $-5$로 $k$를 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+2x+k$의"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "이 이차함수의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=-(x-1)^2+k+1$이고",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 꼭짓점과 양 끝점의 거리를 비교함"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $-5$일 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037"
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
    "content": "연립방정식 $\\begin{cases}x-y=4\\\\x^2+y^2=a-2\\end{cases}$의 해가 오직 한 쌍 $x=b$, $y=c$뿐일 때, $a+b+c$의 값은? (단, $a$는 상수이다.) [4.3점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$x=y+4$를 $x^2+y^2=a-2$에 대입하면 $(y+4)^2+y^2=a-2 \\implies 2y^2+8y+18-a=0$이다.\n오직 한 쌍의 해를 가지므로 이차방정식이 중근을 가져야 한다.\n판별식 $\\dfrac{D}{4}=4^2-2(18-a)=2a-20=0 \\implies a=10$이다.\n$a=10$을 대입하면 $2(y+2)^2=0$에서 $c=y=-2$, $b=x=-2+4=2$이다.\n따라서 $a+b+c=10+2+(-2)=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식의 중근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 소거와 판별식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식과 이차식의 연립방정식이 오직 한 쌍의 해를 갖도록 하는 상수와 그때의 해를 구하는 문항이다.",
    "primaryMethod": "$x=y+4$를 대입한 이차방정식의 판별식 $D/4=0$으로 $a$를 구하고 중근 $y$를 구한다.",
    "decisiveStep": "$2y^2+8y+18-a=0$의 판별식 $2a-20=0$에서 $a=10$, $c=-2$, $b=2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "$x=y+4$를 대입한 이차방정식의 판별식 $D/4=0$으로 $a$를 구하고 중근 $y$를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases}x-y=4\\\\x^2+y^2=a-2\\end{cases}$의 해가"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=4^2-2(18-a)=2a-20=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "이차방정식이 중근을 가져야 한다.",
            "evidenceType": "NAMED"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-041"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
      "수치대입법"
    ],
    "content": "$x$에 대한 등식 $(x^3+x^2-2x)^4=a_0+a_1x+a_2x^2+\\cdots+a_{12}x^{12}$이 모든 실수 $x$에 대하여 성립할 때, $a_5+a_7+a_9+a_{11}$의 값은? (단, $a_0$, $a_1$, $\\cdots$, $a_{12}$는 상수이다.) [5.1점]",
    "choices": [
      "$-16$",
      "$-12$",
      "$-8$",
      "$8$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$(x^3+x^2-2x)^4=x^4(x^2+x-2)^4$이므로 $x^3$ 이하의 항이 존재하지 않아 $a_0=a_1=a_2=a_3=0$이다.\n양변에 $x=1$을 대입하면 $(1+1-2)^4=0=a_4+a_5+a_6+\\cdots+a_{12}$이고,\n$x=-1$을 대입하면 $(-1+1+2)^4=16=a_4-a_5+a_6-\\cdots+a_{12}$이다.\n두 식을 빼면 $2(a_5+a_7+a_9+a_{11})=-16$이므로 $a_5+a_7+a_9+a_{11}=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 수치대입법과 최저차수 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 분리와 x=1, -1 대입으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 거듭제곱 전개식에서 최저차항 차수를 먼저 판정한 뒤 수치대입법으로 홀수차 계수 합을 구하는 문항이다.",
    "primaryMethod": "$x^4$ 인수로 $a_0=a_1=a_2=a_3=0$임을 밝히고 $x=1$, $x=-1$을 대입해 홀수차 계수만 남긴다.",
    "decisiveStep": "$x=1$일 때 $0$, $x=-1$일 때 $16$이므로 $a_5+a_7+a_9+a_{11}=\\dfrac{0-16}{2}=-8$이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x^4$ 인수로 $a_0=a_1=a_2=a_3=0$임을 밝히고 $x=1$, $x=-1$을 대입해 홀수차 계수만 남긴다."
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
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 성립할 때,",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 x에 성립하는 항등식 조건이 주어짐"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a_5+a_7+a_9+a_{11}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=1과 x=-1을 대입해 홀수차 계수 합을 분리함"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "=x^4(x^2+x-2)^4$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x^4 인수를 묶어내 a_1=a_3=0임을 확인함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-008"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.2,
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
    "content": "한 개당 $1200$원의 이익을 남기고 팔면 하루에 $40$개를 팔 수 있는 빵이 있다. 한 개당 이익금을 $100$원씩 내릴 때마다 하루 판매량이 $5$개씩 늘어난다고 할 때, 하루의 총 이익금이 최대가 되도록 하는 빵 한 개당 이익금은? [5.2점]",
    "choices": [
      "$900$원",
      "$1000$원",
      "$1100$원",
      "$1200$원",
      "$1300$원"
    ],
    "answer": "②",
    "solution": "한 개당 이익금을 $100x$원 내리면 하루 판매량은 $40+5x$개가 된다.\n하루의 총 이익금 $P(x)$는\n$P(x)=(1200-100x)(40+5x)=500(12-x)(8+x)=-500(x^2-4x-96)=-500(x-2)^2+50000$이다.\n따라서 $x=2$일 때 총 이익금이 최대이고, 이때 빵 한 개당 이익금은 $1200-100\\cdot 2=1000$원이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 최댓값을 활용한 실생활 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 작성과 완전제곱식 정리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이익금 인하 횟수를 변수로 두고 총 이익금을 이차함수로 세워 최대 이익 시점의 개당 이익금을 구하는 문항이다.",
    "primaryMethod": "이익금 인하 횟수를 $x$로 두어 총 이익금 $500(12-x)(8+x)$의 최댓값 위치 $x=2$를 찾는다.",
    "decisiveStep": "$x=2$일 때 최대 이익이므로 그때의 한 개당 이익금은 $1200-200=1000$원이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "이익금 인하 횟수를 $x$로 두어 총 이익금 $500(12-x)(8+x)$의 최댓값 위치 $x=2$를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "=-500(x-2)^2+50000$이다.",
            "evidenceType": "IMPLIED",
            "justification": "총 이익금을 x에 대한 이차함수로 나타냄"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "총 이익금이 최대가 되도록 하는"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-500(x-2)^2+50000$이다.",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식으로 변형해 최대 이익 시점 x=2를 구함"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "$P(x)=(1200-100x)(40+5x)",
            "evidenceType": "IMPLIED",
            "justification": "개당 이익금과 판매량의 곱으로 총 이익금을 세움"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "H1-RPM-038"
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
    "content": "이차함수 $y=f(x)$의 그래프가 $x$축과 만나는 두 점의 $x$좌표가 $-3$, $5$이고 $y$축과 만나는 점의 $y$좌표가 $30$일 때, 이 이차함수의 최댓값을 구하는 풀이 과정과 답을 서술하시오. [6점]",
    "choices": [],
    "answer": "$32$",
    "solution": "$x$축과 만나는 점의 $x$좌표가 $-3$, $5$이므로 $f(x)=a(x+3)(x-5)$ ($a\\ne 0$)라 놓을 수 있다.\n$y$축과 만나는 점의 $y$좌표가 $30$이므로 $f(0)=-15a=30 \\implies a=-2$이다.\n따라서 $f(x)=-2(x+3)(x-5)=-2(x^2-2x-15)=-2(x-1)^2+32$이다.\n그러므로 이 이차함수의 최댓값은 $32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절편 조건을 이용한 이차함수 결정 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 꼴 설정과 완전제곱식 정리로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편과 $y$절편 조건으로 이차함수를 결정하고 최댓값을 구하는 서술형 문항이다.",
    "primaryMethod": "$f(x)=a(x+3)(x-5)$로 놓고 $f(0)=30$으로 $a$를 결정한 뒤 표준형으로 고친다.",
    "decisiveStep": "$a=-2$에서 $f(x)=-2(x-1)^2+32$를 얻어 최댓값 $32$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=a(x+3)(x-5)$로 놓고 $f(0)=30$으로 $a$를 결정한 뒤 표준형으로 고친다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q20",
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
            "term": "최댓값",
            "src": "stem",
            "quote": "이 이차함수의 최댓값을 구하는"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$f(x)=a(x+3)(x-5)$",
            "evidenceType": "IMPLIED",
            "justification": "x절편을 이용해 이차함수를 인수분해 꼴로 세움"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-2(x-1)^2+32$이다.",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식으로 변형해 최댓값을 구함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "복소수 $z=x^2+(2+i)x-8-2i$에 대하여 $z$가 실수가 되도록 하는 실수 $x$의 값을 $a$, $z^2$이 음의 실수가 되도록 하는 실수 $x$의 값을 $b$라 할 때, $a+b$의 값을 구하는 풀이 과정과 답을 서술하시오. (단, $i=\\sqrt{-1}$) [7점]",
    "choices": [],
    "answer": "$-2$",
    "solution": "$z=(x^2+2x-8)+(x-2)i$이다.\n$z$가 실수가 되려면 허수부분이 $0$이어야 하므로 $x-2=0 \\implies a=2$이다.\n$z^2$이 음의 실수가 되려면 $z$가 순허수여야 하므로 실수부분이 $0$이고 허수부분은 $0$이 아니어야 한다.\n$x^2+2x-8=(x+4)(x-2)=0$에서 $x=-4$ 또는 $x=2$인데, $x-2\\ne 0$이어야 하므로 $b=-4$이다.\n따라서 $a+b=2+(-4)=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 실수·순허수 조건을 다루는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분·허수부분 분리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z$가 실수가 될 조건과 $z^2$이 음의 실수가 될 조건을 각각 풀어 실수 $x$를 구하는 서술형 문항이다.",
    "primaryMethod": "$z=(x^2+2x-8)+(x-2)i$로 정리한 뒤 허수부분 $0$ 조건과 순허수 조건을 적용한다.",
    "decisiveStep": "$z$가 실수일 때 $a=2$, $z^2<0$일 때 $x=-4$($x\\ne 2$)이므로 $a+b=-2$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$z=(x^2+2x-8)+(x-2)i$로 정리한 뒤 허수부분 $0$ 조건과 순허수 조건을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=x^2+(2+i)x-8-2i$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "순허수",
            "src": "solution",
            "quote": "$z$가 순허수여야 하므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허수부분",
            "src": "solution",
            "quote": "허수부분이 $0$이어야 하므로",
            "evidenceType": "NAMED"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-022"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "ADVANCED",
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
      "근의 조건"
    ],
    "content": "$x$에 대한 방정식 $x^3-27=m(x-3)$이 중근을 갖도록 하는 모든 실수 $m$의 값의 합을 구하는 풀이 과정과 답을 서술하시오. [7점]",
    "choices": [],
    "answer": "$\\dfrac{135}{4}$",
    "solution": "$x^3-27=(x-3)(x^2+3x+9)$이므로 주어진 방정식은\n$(x-3)(x^2+3x+9-m)=0$이다.\n이 삼차방정식이 중근을 가지려면 다음 두 가지 경우가 있다.\n(i) $x^2+3x+9-m=0$이 $x=3$을 근으로 갖는 경우:\n$3^2+3\\cdot 3+9-m=0 \\implies m=27$이다. (이때 $(x-3)^2(x+6)=0$으로 중근 $x=3$을 갖는다.)\n(ii) $x^2+3x+9-m=0$이 $3$이 아닌 중근을 갖는 경우:\n판별식 $D=3^2-4(9-m)=4m-27=0 \\implies m=\\dfrac{27}{4}$이다. (이때 중근은 $x=-\\dfrac{3}{2}\\ne 3$이다.)\n따라서 모든 실수 $m$의 값의 합은 $27+\\dfrac{27}{4}=\\dfrac{135}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 중근 조건을 경우 나누기로 푸는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 판별식 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식이 중근을 가질 조건을 일차 근과 이차식의 근 공유 및 이차식의 중근 두 경우로 나누어 푸는 서술형 문항이다.",
    "primaryMethod": "$(x-3)(x^2+3x+9-m)=0$으로 인수분해한 뒤 (i) $x=3$이 이차식의 근일 때와 (ii) 이차식이 중근을 가질 때로 나눈다.",
    "decisiveStep": "$m=27$과 $m=\\dfrac{27}{4}$를 구해 합 $\\dfrac{135}{4}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$(x-3)(x^2+3x+9-m)=0$으로 인수분해한 뒤 (i) $x=3$이 이차식의 근일 때와 (ii) 이차식이 중근을 가질 때로 나눈다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "21_순천고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "solution",
            "quote": "이 삼차방정식이 중근을 가지려면",
            "evidenceType": "NAMED"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $m$의 값의 합을 구하는"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$x^3-27=(x-3)(x^2+3x+9)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x-3을 공통인수로 묶어 삼차식을 일차식과 이차식의 곱으로 분해함"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=3^2-4(9-m)=4m-27=0",
            "evidenceType": "NAMED"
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
