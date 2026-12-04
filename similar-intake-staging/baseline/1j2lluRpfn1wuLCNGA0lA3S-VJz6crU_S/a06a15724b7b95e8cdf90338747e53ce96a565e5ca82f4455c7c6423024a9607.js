/* 2021학년도 강남여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "21_강남여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "21_강남여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "21_강남여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/21_강남여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 26,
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
    "points": 2.5,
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
    "content": "$x-y=2$, $xy=5$일 때, $x^3-y^3$의 값은? [2.5점]",
    "choices": [
      "$22$",
      "$30$",
      "$38$",
      "$44$",
      "$52$"
    ],
    "answer": "③",
    "solution": "$x^3-y^3=(x-y)^3+3xy(x-y)=2^3+3\\cdot 5\\cdot 2=8+30=38$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식의 변형을 적용하는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈공식의 변형으로 세제곱의 차 $x^3-y^3$을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x^3-y^3=(x-y)^3+3xy(x-y)$에 주어진 값을 대입한다.",
    "decisiveStep": "$2^3+3\\cdot 5\\cdot 2=8+30=38$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^3-y^3=(x-y)^3+3xy(x-y)$에 주어진 값을 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x-y=2$,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x^3-y^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^3-y^3=(x-y)^3+3xy(x-y)",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 차 변형 공식을 적용함"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$xy=5$일 때,"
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
    "points": 2.5,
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
    "content": "$(x^2+2x)^2-2x^2-4x-3$을 인수분해하면? [2.5점]",
    "choices": [
      "$(x-3)(x+1)(x-1)^2$",
      "$(x+3)(x-1)(x-1)^2$",
      "$(x+3)(x+1)(x^2+1)$",
      "$(x+3)(x-1)(x+1)^2$",
      "$(x-3)(x-1)(x+1)^2$"
    ],
    "answer": "④",
    "solution": "$t=x^2+2x$로 치환하면\n$t^2-2t-3=(t-3)(t+1)=(x^2+2x-3)(x^2+2x+1)=(x+3)(x-1)(x+1)^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 사차다항식 인수분해 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통부분 치환과 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분 $x^2+2x$를 치환해 인수분해한 뒤 각 이차 인수를 끝까지 인수분해하는 문항이다.",
    "level": "하",
    "primaryMethod": "$t=x^2+2x$로 치환해 $(t-3)(t+1)$로 분해하고 각 이차식을 일차식의 곱으로 마무리한다.",
    "decisiveStep": "$(x+3)(x-1)(x+1)^2$으로 완전 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$t=x^2+2x$로 치환해 $(t-3)(t+1)$로 분해하고 각 이차식을 일차식의 곱으로 마무리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$(x^2+2x)^2-2x^2-4x-3$을"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하면?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=x^2+2x$로 치환하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "=(x+3)(x-1)(x+1)^2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "치환 후 각 이차 인수를 끝까지 분해함"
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
    "points": 2.5,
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
    "content": "$0\\le x\\le 3$에서 이차함수 $y=-x^2+4x+1$의 최댓값과 최솟값의 곱은? [2.5점]",
    "choices": [
      "$5$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$y=-x^2+4x+1=-(x-2)^2+5$이다.\n$0\\le x\\le 3$에서 $x=2$일 때 최댓값은 $5$, 축에서 가장 먼 $x=0$일 때 최솟값은 $1$이다.\n따라서 최댓값과 최솟값의 곱은 $5\\times 1=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간의 이차함수 최대·최소 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 위로 볼록한 이차함수의 최댓값과 최솟값의 곱을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=-(x-2)^2+5$로 고쳐 $0\\le x\\le 3$에서 꼭짓점과 경계값을 비교한다.",
    "decisiveStep": "최댓값 $5$($x=2$)와 최솟값 $1$($x=0$)의 곱 $5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=-(x-2)^2+5$로 고쳐 $0\\le x\\le 3$에서 꼭짓점과 경계값을 비교한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+4x+1$의"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "최댓값과 최솟값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-(x-2)^2+5$이다.",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 꼭짓점과 경계값을 비교함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$0\\le x\\le 3$에서"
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
    "points": 2.5,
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
    "content": "삼차방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때, $\\omega^2+\\omega^4+\\omega^6+\\omega^8+\\omega^{10}$의 값은? [2.5점]",
    "choices": [
      "$1$",
      "$0$",
      "$-1$",
      "$\\omega$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$이므로 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$이다.\n따라서 $\\omega^2+\\omega^4+\\omega^6+\\omega^8+\\omega^{10}=\\omega^2-\\omega+1-\\omega^2+\\omega=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근의 거듭제곱 합 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 축소만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=-1$의 허근 $\\omega$의 주기 성질($\\omega^3=-1, \\omega^2-\\omega+1=0$)을 이용해 짝수 지수 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\omega^3=-1$을 이용해 각 항의 차수를 $2$ 이하로 낮추어 더한다.",
    "decisiveStep": "$\\omega^2-\\omega+1-\\omega^2+\\omega=1$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$\\omega^3=-1$을 이용해 각 항의 차수를 $2$ 이하로 낮추어 더한다."
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\omega^2+\\omega^4+\\omega^6+\\omega^8+\\omega^{10}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "이므로 $\\omega^3=-1$,",
            "evidenceType": "IMPLIED",
            "justification": "$\\omega^3=-1$을 이용해 거듭제곱의 차수를 낮춤"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.0,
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
    "content": "세 다항식 $A=x^2+2xy-y^2$, $B=2x^2-xy+y^2$, $C=-x^2+3xy+4y^2$에 대하여 $2(A-B)-(B-C)$를 계산하면? [3점]",
    "choices": [
      "$-5x^2+4xy-y^2$",
      "$5x^2+10xy-y^2$",
      "$-5x^2+10xy-y^2$",
      "$-5x^2+10xy+y^2$",
      "$-3x^2+10xy-y^2$"
    ],
    "answer": "③",
    "solution": "$2(A-B)-(B-C)=2A-3B+C$\n$=2(x^2+2xy-y^2)-3(2x^2-xy+y^2)+(-x^2+3xy+4y^2)$\n$=(2-6-1)x^2+(4+3+3)xy+(-2-3+4)y^2=-5x^2+10xy-y^2$이다.",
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
    "difficultyReason": "세 이변수 다항식의 뺄셈과 실수배를 동류항끼리 정리하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2(A-B)-(B-C)=2A-3B+C$로 간단히 한 뒤 대입한다.",
    "decisiveStep": "$-5x^2+10xy-y^2$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2(A-B)-(B-C)=2A-3B+C$로 간단히 한 뒤 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=x^2+2xy-y^2$,"
          }
        ],
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$2(A-B)-(B-C)$를 계산하면?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=x^2+2xy-y^2$,",
            "evidenceType": "IMPLIED",
            "justification": "문자식을 먼저 간단히 정리한 뒤 동류항을 계산함"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$=(2-6-1)x^2+(4+3+3)xy+(-2-3+4)y^2=-5x^2+10xy-y^2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "동류항의 계수를 각각 합산해 정리함"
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
    "points": 3.0,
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
    "content": "다항식 $f(x)=x^3+ax^2-2x+3$을 $x+1$로 나누었을 때의 나머지가 $6$일 때, $f(x)$를 $x-1$로 나누었을 때의 나머지는? (단, $a$는 상수이다.) [3점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "나머지정리에 의해 $f(-1)=-1+a+2+3=a+4=6 \\implies a=2$이다.\n따라서 $f(x)=x^3+2x^2-2x+3$이고, $x-1$로 나눈 나머지는 $f(1)=1+2-2+3=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 연속 적용 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리를 두 번 적용해 미정계수를 구하고 다른 일차식으로 나눈 나머지를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$f(-1)=6$으로 $a$를 구한 뒤 $f(1)$을 계산한다.",
    "decisiveStep": "$a=2$를 구해 $f(1)=1+2-2+3=4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(-1)=6$으로 $a$를 구한 뒤 $f(1)$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^3+ax^2-2x+3$을"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-1$로 나누었을 때의 나머지는?"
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.0,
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
    "content": "두 복소수 $\\alpha=1-i$, $\\beta=2+i$일 때, $\\alpha^2\\beta+\\overline{\\alpha}^2\\overline{\\beta}$의 값은? (단, $\\overline{\\alpha}$, $\\overline{\\beta}$는 각각 $\\alpha$, $\\beta$의 켤레복소수이고 $i=\\sqrt{-1}$이다.) [3점]",
    "choices": [
      "$4$",
      "$2$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$\\alpha^2=(1-i)^2=-2i$이므로 $\\alpha^2\\beta=(-2i)(2+i)=2-4i$이다.\n켤레복소수의 성질에 의해 $\\overline{\\alpha}^2\\overline{\\beta}=\\overline{\\alpha^2\\beta}=2+4i$이다.\n따라서 $\\alpha^2\\beta+\\overline{\\alpha}^2\\overline{\\beta}=(2-4i)+(2+4i)=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수와 켤레복소수의 연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈과 켤레 성질만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 곱의 켤레복소수 성질을 이용해 $\\alpha^2\\beta+\\overline{\\alpha^2\\beta}$를 간단히 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha^2\\beta=(-2i)(2+i)=2-4i$를 구하고 켤레복소수 $2+4i$와 더한다.",
    "decisiveStep": "$(2-4i)+(2+4i)=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$\\alpha^2\\beta=(-2i)(2+i)=2-4i$를 구하고 켤레복소수 $2+4i$와 더한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "두 복소수 $\\alpha=1-i$, $\\beta=2+i$일 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\alpha^2\\beta+\\overline{\\alpha}^2\\overline{\\beta}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "켤레복소수의 성질에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "$i=\\sqrt{-1}$이다.)"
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
    "points": 3.0,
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
      "교점 개수"
    ],
    "content": "이차함수 $y=x^2-2x$의 그래프와 직선 $y=3x+4$가 두 점 $(a, b)$, $(c, d)$에서 만날 때, $b+d$의 값은? [3점]",
    "choices": [
      "$5$",
      "$15$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "⑤",
    "solution": "$x^2-2x=3x+4 \\implies x^2-5x-4=0$의 두 실근($D=25+16>0$)이 $a, c$이므로 근과 계수의 관계로 $a+c=5$이다.\n두 점이 직선 $y=3x+4$ 위의 점이므로 $b=3a+4$, $d=3c+4$이다.\n따라서 $b+d=3(a+c)+8=3\\cdot 5+8=23$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 교점 좌표 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 직선 식 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 두 교점의 $x$좌표 합으로부터 $y$좌표의 합 $b+d$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-2x=3x+4$에서 $a+c=5$를 구하고 $b=3a+4, d=3c+4$에 대입한다.",
    "decisiveStep": "$b+d=3(a+c)+8=15+8=23$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-2x=3x+4$에서 $a+c=5$를 구하고 $b=3a+4, d=3c+4$에 대입한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2x$의 그래프와"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$b+d$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계로 $a+c=5$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 점 $(a, b)$, $(c, d)$에서 만날 때,"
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
    "points": 3.5,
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
    "content": "이차함수 $y=3x^2-6x+k$의 그래프가 $x$축과 만나지 않도록 하는 정수 $k$의 최솟값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$3x^2-6x+k=0$이 실근을 갖지 않아야 하므로 판별식 $\\dfrac{D}{4}=(-3)^2-3k=9-3k<0$이다.\n즉 $k>3$이므로 정수 $k$의 최솟값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 그래프와 $x$축의 위치 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프가 $x$축과 만나지 않을 조건을 판별식 $D<0$으로 풀어 정수 최솟값을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$3x^2-6x+k=0$의 판별식 $D/4<0$을 푼다.",
    "decisiveStep": "$9-3k<0$에서 $k>3$이므로 정수 $k$의 최솟값 $4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$3x^2-6x+k=0$의 판별식 $D/4<0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_INTEGER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=3x^2-6x+k$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "정수 $k$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-3)^2-3k=9-3k<0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$의 최솟값은?"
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
    "points": 3.5,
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
    "content": "다항식 $f(x)$를 $x^2-x-6$으로 나누었을 때의 나머지가 $3x-2$일 때, 다항식 $f(x)$를 $x+2$로 나누었을 때의 나머지는? [3.5점]",
    "choices": [
      "$-2$",
      "$-4$",
      "$-6$",
      "$7$",
      "$-8$"
    ],
    "answer": "⑤",
    "solution": "$x^2-x-6=(x-3)(x+2)$이므로 $f(x)=(x-3)(x+2)Q(x)+3x-2$이다.\n나머지정리에 의해 $x+2$로 나눈 나머지는 $f(-2)=3(-2)-2=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식으로 나눈 나머지로부터 일차 인수 $(x+2)$로 나눈 나머지를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$f(x)=(x-3)(x+2)Q(x)+3x-2$에 $x=-2$를 대입한다.",
    "decisiveStep": "$f(-2)=3(-2)-2=-8$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(x)=(x-3)(x+2)Q(x)+3x-2$에 $x=-2$를 대입한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x^2-x-6$으로 나누었을 때의 나머지가 $3x-2$일 때,"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+2$로 나누었을 때의 나머지는?"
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
            "term": "인수분해",
            "src": "solution",
            "quote": "$x^2-x-6=(x-3)(x+2)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차 제수를 인수분해해 일차 인수에 나머지정리를 적용함"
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
    "points": 3.5,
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
    "content": "$\\left(\\dfrac{1+i}{1-i}\\right)^{2023}-\\left(\\dfrac{1-i}{1+i}\\right)^{2022}$의 값은? (단, $i=\\sqrt{-1}$) [3.5점]",
    "choices": [
      "$-1-i$",
      "$-1+i$",
      "$1-i$",
      "$1+i$",
      "$2i$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{1+i}{1-i}=i$, $\\dfrac{1-i}{1+i}=-i$이다.\n$2023=4\\times 505+3$, $2022=4\\times 505+2$이므로\n$i^{2023}-(-i)^{2022}=i^3-(-i)^2=-i-(-1)=1-i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$i$의 거듭제곱 주기성 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분수 정리와 주기 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\dfrac{1+i}{1-i}=i$와 $\\dfrac{1-i}{1+i}=-i$로 간단히 한 뒤 주기 $4$를 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑을 $i$와 $-i$로 정리하고 지수를 $4$로 나눈 나머지를 구한다.",
    "decisiveStep": "$i^{2023}-(-i)^{2022}=-i-(-1)=1-i$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "밑을 $i$와 $-i$로 정리하고 지수를 $4$로 나눈 나머지를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$\\left(\\dfrac{1+i}{1-i}\\right)^{2023}-\\left(\\dfrac{1-i}{1+i}\\right)^{2022}$의"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "이므로",
            "evidenceType": "IMPLIED",
            "justification": "$i$의 거듭제곱 주기 4를 이용해 고차 거듭제곱을 계산함"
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
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.5,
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
    "content": "이차방정식 $x^2-5x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha+1}+\\dfrac{\\alpha}{\\beta+1}$의 값은? [3.5점]",
    "choices": [
      "$\\dfrac{11}{4}$",
      "$3$",
      "$\\dfrac{13}{4}$",
      "$\\dfrac{7}{2}$",
      "$\\dfrac{15}{4}$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의해 $\\alpha+\\beta=5$, $\\alpha\\beta=2$이다.\n$\\dfrac{\\beta}{\\alpha+1}+\\dfrac{\\alpha}{\\beta+1}=\\dfrac{(\\alpha^2+\\beta^2)+(\\alpha+\\beta)}{\\alpha\\beta+\\alpha+\\beta+1}$\n$=\\dfrac{(25-4)+5}{2+5+1}=\\dfrac{26}{8}=\\dfrac{13}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계를 이용한 대칭 분수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수식의 통분과 근과 계수의 관계를 결합해 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\dfrac{\\beta}{\\alpha+1}+\\dfrac{\\alpha}{\\beta+1}$을 통분해 $\\alpha+\\beta=5, \\alpha\\beta=2$를 대입한다.",
    "decisiveStep": "$\\dfrac{(25-4)+5}{2+5+1}=\\dfrac{26}{8}=\\dfrac{13}{4}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\dfrac{\\beta}{\\alpha+1}+\\dfrac{\\alpha}{\\beta+1}$을 통분해 $\\alpha+\\beta=5, \\alpha\\beta=2$를 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-5x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\dfrac{\\beta}{\\alpha+1}+\\dfrac{\\alpha}{\\beta+1}$의 값은?"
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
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
    "content": "다항식 $2x^3+3x^2-4x+5$를 $2x-1$로 나누었을 때의 몫과 나머지를 차례로 나열한 것은? [4점]",
    "choices": [
      "$2x^2+4x-2,\\; 4$",
      "$x^2+2x-1,\\; 4$",
      "$x^2+2x-1,\\; 2$",
      "$x^2-2x+1,\\; 4$",
      "$x^2+2x+1,\\; 4$"
    ],
    "answer": "②",
    "solution": "$2x^3+3x^2-4x+5=\\left(x-\\dfrac{1}{2}\\right)(2x^2+4x-2)+4=(2x-1)(x^2+2x-1)+4$이다.\n따라서 몫은 $x^2+2x-1$, 나머지는 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈 몫과 나머지 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 몫 보정만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항의 계수가 $2$인 일차식 $2x-1$로 나눈 몫과 나머지를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "조립제법으로 $x-\\dfrac{1}{2}$로 나눈 몫 $2x^2+4x-2$를 구한 뒤 $2$로 나누어 몫을 보정한다.",
    "decisiveStep": "몫 $x^2+2x-1$, 나머지 $4$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "조립제법으로 $x-\\dfrac{1}{2}$로 나눈 몫 $2x^2+4x-2$를 구한 뒤 $2$로 나누어 몫을 보정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^3+3x^2-4x+5$를"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지를 차례로 나열한 것은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "+4=(2x-1)(x^2+2x-1)+4$이다.",
            "evidenceType": "IMPLIED",
            "justification": "일차항 계수가 1이 아닌 제수에 대해 몫을 보정함"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^3+3x^2-4x+5$를"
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
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "이차식"
    ],
    "content": "다항식 $(x-2)(x+1)(x-4)(x+3)+24$를 인수분해하였더니 $(x+a)(x+b)(x^2-x+c)$가 되었다. 이때 정수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4점]",
    "choices": [
      "$-3$",
      "$-5$",
      "$-7$",
      "$-9$",
      "$-11$"
    ],
    "answer": "④",
    "solution": "$\\{(x-2)(x+1)\\}\\{(x-4)(x+3)\\}+24=(x^2-x-2)(x^2-x-12)+24$이다.\n$t=x^2-x$라 하면 $(t-2)(t-12)+24=t^2-14t+48=(t-6)(t-8)$\n$=(x^2-x-6)(x^2-x-8)=(x-3)(x+2)(x^2-x-8)$이다.\n따라서 $a, b$는 $-3, 2$이고 $c=-8$이므로 $a+b+c=-3+2-8=-9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "짝짓기와 치환을 이용한 사차식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱을 짝지어 치환한 뒤 인수분해 결과의 세 상수를 구해 더하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\{(x-2)(x+1)\\}\\{(x-4)(x+3)\\}+24$로 짝지어 $t=x^2-x$로 치환한다.",
    "decisiveStep": "$(t-6)(t-8)=(x-3)(x+2)(x^2-x-8)$에서 $a+b+c=-3+2-8=-9$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$\\{(x-2)(x+1)\\}\\{(x-4)(x+3)\\}+24$로 짝지어 $t=x^2-x$로 치환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x-2)(x+1)(x-4)(x+3)+24$를"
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
            "term": "치환",
            "src": "solution",
            "quote": "$t=x^2-x$라 하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a$, $b$, $c$에 대하여"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "$x$에 대한 이차방정식 $x^2-(2k-5)x+k^2-9=0$이 서로 다른 두 실근을 갖도록 하는 자연수 $k$의 최댓값은? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "서로 다른 두 실근을 가지므로 판별식 $D=(2k-5)^2-4(k^2-9)=-20k+61>0$이다.\n즉 $k<\\dfrac{61}{20}=3.05$이므로 자연수 $k$의 최댓값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 실근 판별식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 일차부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 서로 다른 두 실근을 가질 판별식 조건으로 자연수 $k$의 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "판별식 $D=(2k-5)^2-4(k^2-9)>0$을 풀어 부등식을 구한다.",
    "decisiveStep": "$-20k+61>0$에서 $k<\\dfrac{61}{20}$이므로 자연수 최댓값 $3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $D=(2k-5)^2-4(k^2-9)>0$을 풀어 부등식을 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $x^2-(2k-5)x+k^2-9=0$이"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "자연수 $k$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(2k-5)^2-4(k^2-9)=-20k+61>0$이다.",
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
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
      "조건식 활용"
    ],
    "content": "길이가 $24\\text{m}$인 철망을 이용하여 그림과 같이 벽면을 빗변으로 하는 직각삼각형 모양의 꽃밭을 만들려고 한다. 직각을 낀 두 변 중 한 변의 길이 $x\\text{m}$가 $4\\le x\\le 10$을 만족시킬 때, 꽃밭의 넓이의 최댓값은? [4점]",
    "choices": [
      "$40\\text{m}^2$",
      "$48\\text{m}^2$",
      "$64\\text{m}^2$",
      "$72\\text{m}^2$",
      "$70\\text{m}^2$"
    ],
    "answer": "⑤",
    "solution": "직각을 낀 두 변의 길이를 $x\\text{m}$, $(24-x)\\text{m}$라 하면 꽃밭의 넓이는\n$S=\\dfrac{1}{2}x(24-x)=-\\dfrac{1}{2}(x-12)^2+72$이다.\n$4\\le x\\le 10$에서 축 $x=12$가 구간 오른쪽에 있으므로 $x=10$일 때 최댓값을 갖는다.\n따라서 최댓값은 $\\dfrac{1}{2}\\times 10\\times 14=70\\text{m}^2$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "벽면을 빗변으로 하는 직각삼각형 꽃밭과 두 직각변 x, 24-x 표시 도형이 필요하다.",
      "constructionSpec": {
        "figureType": "right_triangle_against_wall",
        "wallLine": "horizontal hatched wall segment AB",
        "rightAngleVertex": "C below AB",
        "labels": [
          "x m",
          "(24-x) m",
          "wall"
        ],
        "marks": [
          "right angle mark at C",
          "wall hatching"
        ],
        "style": "clean line-art without fill inside triangle"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수 최댓값 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한 범위($4\\le x\\le 10$)가 주어진 직각삼각형 꽃밭 넓이의 최댓값을 구하는 도형 문항이다.",
    "level": "중",
    "primaryMethod": "철망 두 변의 길이를 $x, 24-x$ ($4\\le x\\le 10$)로 두고 넓이 이차함수의 꼭짓점과 범위 끝점을 비교한다.",
    "decisiveStep": "꼭짓점 $x=12$가 범위 밖이므로 $x=10$일 때 최댓값 $70\\text{m}^2$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "철망 두 변의 길이를 $x, 24-x$ ($4\\le x\\le 10$)로 두고 넓이 이차함수의 꼭짓점과 범위 끝점을 비교한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 모양의 꽃밭을 만들려고 한다."
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "꽃밭의 넓이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "S=\\dfrac{1}{2}x(24-x)=-\\dfrac{1}{2}(x-12)^2+72$이다.",
            "evidenceType": "IMPLIED",
            "justification": "넓이를 $x$의 이차함수로 세우고 제한 범위 끝점에서 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$4\\le x\\le 10$을 만족시킬 때,"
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
    "content": "두 다항식 $f(x)$, $g(x)$에 대하여 $f(x)+g(x)$는 $x-2$로 나누어떨어지고, $f(x)-g(x)$를 $x-2$로 나누었을 때의 나머지가 $6$이다. 다음 <보기>의 다항식 중 $x-2$로 나누어떨어지는 것만을 있는 대로 고른 것은? [4.5점]\n<보기>\nㄱ. $xf(x)+2g(x)$   ㄴ. $f(x)+g(x)+x$\nㄷ. $f(x)g(x)+9$   ㄹ. $f(x)+xg(x)+2$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "$f(2)+g(2)=0$, $f(2)-g(2)=6$이므로 $f(2)=3$, $g(2)=-3$이다.\n각 식에 $x=2$를 대입하면\nㄱ. $2f(2)+2g(2)=6-6=0$ (나누어떨어짐)\nㄴ. $f(2)+g(2)+2=0+2=2\\neq 0$\nㄷ. $f(2)g(2)+9=3(-3)+9=0$ (나누어떨어짐)\nㄹ. $f(2)+2g(2)+2=3-6+2=-1\\neq 0$\n따라서 $x-2$로 나누어떨어지는 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리를 이용한 다항식 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입 검증만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 $f(2)=3, g(2)=-3$을 구한 뒤 여러 결합 다항식의 $x-2$ 인수를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(2)+g(2)=0, f(2)-g(2)=6$을 연립해 $f(2)=3, g(2)=-3$을 구하고 각 보기에 $x=2$를 대입한다.",
    "decisiveStep": "ㄱ과 ㄷ만 $x=2$에서 $0$이 됨을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(2)+g(2)=0, f(2)-g(2)=6$을 연립해 $f(2)=3, g(2)=-3$을 구하고 각 보기에 $x=2$를 대입한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $f(x)$, $g(x)$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "stem",
            "quote": "$x-2$로 나누어떨어지는 것만을",
            "evidenceType": "IMPLIED",
            "justification": "인수정리에 따라 $x=2$를 대입해 0이 되는 식을 판별함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $6$이다."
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
    "points": 4.5,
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
    "content": "최고차항의 계수가 $1$인 두 이차식 $f(x)$, $g(x)$에 대하여 $(x-1)f(x)=(x+3)g(x)$가 항상 성립한다. $f(1)=-8$일 때, $g(-2)$의 값은? [4.5점]",
    "choices": [
      "$3$",
      "$5$",
      "$8$",
      "$12$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "주어진 항등식에 $x=1$을 대입하면 $0=4g(1) \\implies g(1)=0$,\n$x=-3$을 대입하면 $-4f(-3)=0 \\implies f(-3)=0$이다.\n최고차항의 계수가 $1$인 이차식이므로 $f(x)=(x+3)(x-k)$, $g(x)=(x-1)(x-k)$라 놓을 수 있다.\n$f(1)=4(1-k)=-8 \\implies 1-k=-2 \\implies k=3$이다.\n따라서 $g(x)=(x-1)(x-3)$이고 $g(-2)=(-3)(-5)=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식의 인수 배분을 이용한 이차식 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 수치 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 항등식 $(x-1)f(x)=(x+3)g(x)$의 인수를 양변에 배분해 미지의 이차식 $f, g$를 결정하는 문항이다.",
    "level": "상",
    "primaryMethod": "$g(1)=0, f(-3)=0$을 구하고 최고차항 계수가 $1$인 공통 일차 인수 $(x-k)$를 설정한다.",
    "decisiveStep": "$f(1)=4(1-k)=-8$에서 $k=3$을 구해 $g(-2)=(-3)(-5)=15$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$g(1)=0, f(-3)=0$을 구하고 최고차항 계수가 $1$인 공통 일차 인수 $(x-k)$를 설정한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 두 이차식 $f(x)$, $g(x)$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$g(-2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "주어진 항등식에 $x=1$을 대입하면 $0=4g(1) \\implies g(1)=0$,",
            "evidenceType": "IMPLIED",
            "justification": "인수정리로 각 이차식의 일차 인수를 결정함"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "가 항상 성립한다."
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
      "근의 합·곱"
    ],
    "content": "$0$이 아닌 세 실수 $p$, $q$, $r$에 대하여 이차방정식 $x^2+px+q=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $x^2+rx+p=0$은 두 근 $-2\\alpha$, $-2\\beta$를 갖는다. 이때 $\\dfrac{r}{q}$의 값은? [4.5점]",
    "choices": [
      "$-16$",
      "$-12$",
      "$-10$",
      "$-8$",
      "$8$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의해 $\\alpha+\\beta=-p$, $\\alpha\\beta=q$이다.\n둘째 방정식에서 $(-2\\alpha)+(-2\\beta)=-2(\\alpha+\\beta)=2p=-r \\implies r=-2p$,\n$(-2\\alpha)(-2\\beta)=4\\alpha\\beta=4q=p$이다.\n따라서 $r=-2(4q)=-8q$이므로 $\\dfrac{r}{q}=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 근과 계수의 관계 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱 연립만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 근과 계수의 관계를 연립해 세 계수의 비 $\\dfrac{r}{q}$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=-p, \\alpha\\beta=q$와 $-2(\\alpha+\\beta)=-r, 4\\alpha\\beta=p$를 연립한다.",
    "decisiveStep": "$p=4q, r=-2p=-8q$를 얻어 $\\dfrac{r}{q}=-8$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=-p, \\alpha\\beta=q$와 $-2(\\alpha+\\beta)=-r, 4\\alpha\\beta=p$를 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+px+q=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "비",
            "src": "stem",
            "quote": "$\\dfrac{r}{q}$의 값은?"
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
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 세 실수 $p$, $q$, $r$에 대하여"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "세 실수 $a$, $b$, $c$에 대하여 한 근이 $2+\\sqrt{2}i$인 삼차방정식 $x^3+ax^2+bx+c=0$과 이차방정식 $x^2+ax+12=0$이 공통인 근 $m$을 가질 때, $m$의 값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "계수가 실수이므로 $2+\\sqrt{2}i$와 $2-\\sqrt{2}i$가 삼차방정식의 두 허근이다.\n$(2+\\sqrt{2}i)(2-\\sqrt{2}i)=6\\neq 12$이므로 이차방정식 $x^2+ax+12=0$은 이 허근들을 근으로 갖지 않으며, 따라서 공통근 $m$은 실근이다.\n삼차방정식의 세 근이 $2+\\sqrt{2}i, 2-\\sqrt{2}i, m$이므로 세 근의 합은 $4+m=-a \\implies a=-m-4$이다.\n$m$은 $x^2+ax+12=0$의 근이므로 $m^2+(-m-4)m+12=0 \\implies -4m+12=0 \\implies m=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식과 이차방정식의 공통근 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 판별과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실계수 삼차방정식의 켤레근 성질과 이차방정식의 공통근 조건을 연립해 공통근 $m$을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "공통근 $m$이 실근임을 확인하고 세 근의 합 $4+m=-a$를 $m^2+am+12=0$에 대입한다.",
    "decisiveStep": "$-4m+12=0$에서 $m=3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "공통근 $m$이 실근임을 확인하고 세 근의 합 $4+m=-a$를 $m^2+am+12=0$에 대입한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3+ax^2+bx+c=0$과"
          }
        ],
        "goal": [
          {
            "term": "공통근",
            "src": "stem",
            "quote": "공통인 근 $m$을 가질 때, $m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "계수가 실수이므로 $2+\\sqrt{2}i$와 $2-\\sqrt{2}i$가 삼차방정식의 두 허근이다.",
            "evidenceType": "IMPLIED",
            "justification": "실계수 켤레근 성질과 세 근의 합을 공통근 방정식에 대입함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "세 실수 $a$, $b$, $c$에 대하여"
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
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
      "차수·계수 정리"
    ],
    "content": "그림과 같이 점 $\\mathrm{O}$를 중심으로 하는 반원에 내접하는 직사각형 $\\mathrm{ABCD}$가 다음 조건을 만족시킨다.\n(가) $\\overline{\\mathrm{OA}}+\\overline{\\mathrm{AB}}=2x+y+4$\n(나) $\\overline{\\mathrm{BC}}+\\overline{\\mathrm{CD}}+\\overline{\\mathrm{DO}}=4x+3y+8$\n직사각형 $\\mathrm{ABCD}$의 넓이를 $x$, $y$의 식으로 나타내면? [5점]",
    "choices": [
      "$(x+2)(x+y+2)$",
      "$2(x+1)(x+y+2)$",
      "$2(x+2)(x+y+1)$",
      "$(x+2)(2x+y+2)$",
      "$2(x+2)(x+y+2)$"
    ],
    "answer": "⑤",
    "solution": "반원의 대칭성에 의해 $\\overline{\\mathrm{OA}}=\\overline{\\mathrm{DO}}=r$, $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{CD}}=h$, $\\overline{\\mathrm{BC}}=2r$이라 하자.\n(가)에서 $r+h=2x+y+4$, (나)에서 $3r+h=4x+3y+8$이다.\n(나)에서 (가)를 빼면 $2r=2x+2y+4 \\implies r=x+y+2$이고, $h=(2x+y+4)-(x+y+2)=x+2$이다.\n따라서 직사각형 $\\mathrm{ABCD}$의 넓이는 $\\overline{\\mathrm{BC}}\\cdot\\overline{\\mathrm{AB}}=2rh=2(x+2)(x+y+2)$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "점 O를 중심으로 하는 반원에 내접하는 직사각형 ABCD 도형이 필요하다.",
      "constructionSpec": {
        "figureType": "semicircle_inscribed_rectangle",
        "center": "O(0, 0)",
        "diameter": "horizontal base with D on left, O at center, A on right (or A, D on diameter and B, C on arc)",
        "note": "Ensure A and D lie on the diameter with O between them, and B, C lie on the upper semicircle arc so BC is parallel to AD",
        "labels": [
          "O",
          "A",
          "B",
          "C",
          "D"
        ],
        "style": "clean line-art without fill"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "선분 길이 연립과 다항식 곱셈만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원에 내접하는 직사각형의 대칭성과 선분 길이 조건을 연립해 넓이를 다항식으로 나타내는 도형 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\mathrm{OA}}=\\overline{\\mathrm{DO}}=r$, $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{CD}}=h$, $\\overline{\\mathrm{BC}}=2r$로 놓고 두 식을 연립해 $r, h$를 구한다.",
    "decisiveStep": "$r=x+y+2$, $h=x+2$를 구해 넓이 $2rh=2(x+2)(x+y+2)$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "차수·계수 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$\\overline{\\mathrm{OA}}=\\overline{\\mathrm{DO}}=r$, $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{CD}}=h$, $\\overline{\\mathrm{BC}}=2r$로 놓고 두 식을 연립해 $r, h$를 구한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "반원에 내접하는 직사각형 $\\mathrm{ABCD}$가"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "직사각형 $\\mathrm{ABCD}$의 넓이를 $x$, $y$의 식으로 나타내면?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "반원의 대칭성에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x$, $y$의 식으로 나타내면?"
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
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "두 다항식 $P(x)=x^2+2ax+(a+1)^2$, $Q(x)=x^2+2(a-1)x+a^2$에 대하여 항상 옳은 것만을 <보기>에서 있는 대로 고른 것은? (단, $a$는 실수이다.) [5점]\n<보기>\nㄱ. $P(x)=0$이 실근을 가지면 $Q(x)=0$도 실근을 갖는다.\nㄴ. $P(x)=0$이 중근을 가지면 $Q(x)=0$은 서로 다른 두 실근을 갖는다.\nㄷ. $P(x)=0$이 서로 다른 두 허근을 가지면 $Q(x)=0$도 서로 다른 두 허근을 갖는다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$P(x)=0$의 판별식 $\\dfrac{D_P}{4}=a^2-(a+1)^2=-2a-1$,\n$Q(x)=0$의 판별식 $\\dfrac{D_Q}{4}=(a-1)^2-a^2=-2a+1=\\dfrac{D_P}{4}+2$이다.\nㄱ. $\\dfrac{D_P}{4}\\ge 0$이면 $\\dfrac{D_Q}{4}\\ge 2>0$이므로 실근을 갖는다. (참)\nㄴ. $\\dfrac{D_P}{4}=0$이면 $\\dfrac{D_Q}{4}=2>0$이므로 서로 다른 두 실근을 갖는다. (참)\nㄷ. $a=0$일 때 $\\dfrac{D_P}{4}=-1<0$이지만 $\\dfrac{D_Q}{4}=1>0$이므로 거짓이다.\n따라서 항상 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식 판별식의 부등 관계를 비교하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 비교와 반례 확인만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 판별식 사이의 대소 관계 $D_Q/4=D_P/4+2$를 이용해 명제의 참·거짓을 판별하는 <보기> 문항이다.",
    "level": "상",
    "primaryMethod": "$P(x)=0$과 $Q(x)=0$의 판별식을 각각 $a$로 나타내어 $D_Q/4=D_P/4+2$ 관계를 비교한다.",
    "decisiveStep": "ㄷ은 $a=0$일 때 $P$는 허근, $Q$는 실근을 가지므로 거짓임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$P(x)=0$과 $Q(x)=0$의 판별식을 각각 $a$로 나타내어 $D_Q/4=D_P/4+2$ 관계를 비교한다."
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q22",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $P(x)=x^2+2ax+(a+1)^2$,"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "항상 옳은 것만을 <보기>에서 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$P(x)=0$의 판별식 $\\dfrac{D_P}{4}=a^2-(a+1)^2=-2a-1$,",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 가지면"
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
    "points": 5.0,
    "questionType": "서술형",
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
    "content": "[서술형 1] 등식 $a(2x-y)+b(x+2y)+3=7x+4y+c$가 $x$, $y$의 값에 관계없이 항상 성립할 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오. (단, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$8$",
    "solution": "좌변을 $x, y$에 대하여 정리하면 $(2a+b)x+(-a+2b)y+3=7x+4y+c$이다.\n$x, y$에 대한 항등식이므로 $2a+b=7$, $-a+2b=4$, $c=3$이다.\n$2a+b=7$에 $2(-a+2b)=8$을 더하면 $5b=15 \\implies b=3$, $a=2$이다.\n따라서 $a+b+c=2+3+3=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이변수 항등식 계수비교 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리와 연립방정식만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 항등식을 $x, y$에 대해 정리해 계수비교법으로 세 상수의 합을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "좌변을 $(2a+b)x+(-a+2b)y+3$으로 정리해 우변과 비교한다.",
    "decisiveStep": "$a=2, b=3, c=3$을 구해 $a+b+c=8$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "좌변을 $(2a+b)x+(-a+2b)y+3$으로 정리해 우변과 비교한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "의 값에 관계없이 항상 성립할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "에 대한 항등식이므로 $2a+b=7$,",
            "evidenceType": "IMPLIED",
            "justification": "동류항 정리 후 양변 계수를 비교해 연립방정식을 품"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$, $b$, $c$에 대하여"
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "[서술형 2] 복소수 $z=a^2(1+i)-a(2+i)-(3+2i)$가 $0$이 아닌 실수가 되도록 하는 실수 $a$의 값을 $p$, 순허수가 되도록 하는 실수 $a$의 값을 $q$라 할 때, $p+q$의 값을 구하시오. (단, $i=\\sqrt{-1}$이고, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$5$",
    "solution": "$z=(a^2-2a-3)+(a^2-a-2)i=(a+1)(a-3)+(a+1)(a-2)i$이다.\n(i) $z$가 $0$이 아닌 실수이려면 허수부분은 $0$, 실수부분은 $0$이 아니어야 하므로 $a=2$, 즉 $p=2$이다.\n(ii) $z$가 순허수이려면 실수부분은 $0$, 허수부분은 $0$이 아니어야 하므로 $a=3$, 즉 $q=3$이다.\n따라서 $p+q=2+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 실수·순허수 조건 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분·허수부분 분리와 인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수가 $0$이 아닌 실수일 조건과 순허수일 조건에서 공통근 $a=-1$을 제외해 $p, q$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$z=(a+1)(a-3)+(a+1)(a-2)i$로 인수분해해 각 조건에 맞는 $p, q$를 찾는다.",
    "decisiveStep": "$p=2$, $q=3$을 구해 $p+q=5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$z=(a+1)(a-3)+(a+1)(a-2)i$로 인수분해해 각 조건에 맞는 $p, q$를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a^2(1+i)-a(2+i)-(3+2i)$가"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$p+q$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "순허수",
            "src": "stem",
            "quote": "순허수가 되도록 하는",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허수부분",
            "src": "solution",
            "quote": "허수부분은 $0$, 실수부분은 $0$이 아니어야 하므로",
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
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5.0,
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
    "content": "[서술형 3] 이차함수 $y=ax^2+bx+c$의 그래프는 꼭짓점의 좌표가 $(1, -4)$이고, $x$축과 두 점 $\\mathrm{P}$, $\\mathrm{Q}$에서 만난다. $\\overline{\\mathrm{PQ}}=4$일 때, 상수 $a$, $b$, $c$에 대하여 $a^2+b^2+c^2$의 값을 구하시오. (단, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$14$",
    "solution": "꼭짓점의 좌표가 $(1, -4)$이므로 $y=a(x-1)^2-4$ ($a\\neq 0$)라 하자.\n축 $x=1$에 대칭이고 $\\overline{\\mathrm{PQ}}=4$이므로 두 교점의 좌표는 $(-1, 0), (3, 0)$이다.\n$(3, 0)$을 대입하면 $a(3-1)^2-4=0 \\implies a=1$이다.\n전개하면 $y=(x-1)^2-4=x^2-2x-3$이므로 $a=1, b=-2, c=-3$이다.\n따라서 $a^2+b^2+c^2=1^2+(-2)^2+(-3)^2=14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 꼭짓점과 $x$절편 거리 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭성 활용과 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 좌표와 $x$축 두 교점 사이의 거리로 이차함수의 계수 $a, b, c$를 모두 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x-1)^2-4$를 세우고 $\\overline{\\mathrm{PQ}}=4$로부터 $x$절편 $(-1, 0), (3, 0)$을 구한다.",
    "decisiveStep": "$a=1, b=-2, c=-3$을 구해 $a^2+b^2+c^2=14$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$y=a(x-1)^2-4$를 세우고 $\\overline{\\mathrm{PQ}}=4$로부터 $x$절편 $(-1, 0), (3, 0)$을 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q25",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=ax^2+bx+c$의 그래프는"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$a^2+b^2+c^2$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "축 $x=1$에 대칭이고",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점의 대칭축과 선분 PQ의 길이로 두 x절편을 구함"
          }
        ],
        "condition": [
          {
            "term": "꼭짓점",
            "src": "stem",
            "quote": "꼭짓점의 좌표가 $(1, -4)$이고,"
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
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 5.0,
    "questionType": "서술형",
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
    "content": "[서술형 4] $x+y=5$, $x\\ge 0$, $y\\ge 0$일 때, $x^2+2y^2$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M-m$의 값을 구하시오. (단, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$\\dfrac{100}{3}$",
    "solution": "$x=5-y\\ge 0$이고 $y\\ge 0$이므로 $0\\le y\\le 5$이다.\n$x^2+2y^2=(5-y)^2+2y^2=3y^2-10y+25=3\\left(y-\\dfrac{5}{3}\\right)^2+\\dfrac{50}{3}$이다.\n$0\\le y\\le 5$에서 $y=\\dfrac{5}{3}$일 때 최솟값 $m=\\dfrac{50}{3}$,\n$y=5$일 때 최댓값 $M=50$이다.\n따라서 $M-m=50-\\dfrac{50}{3}=\\dfrac{100}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부 이변수 이차식의 제한 구간 최대·최소 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "한 문자 소거와 표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건 $x+y=5$ ($x\\ge 0, y\\ge 0$)에서 한 문자를 소거해 제한된 범위의 이차함수 최대·최소 차를 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$x=5-y$ ($0\\le y\\le 5$)를 대입해 $3y^2-10y+25$의 표준형을 구한다.",
    "decisiveStep": "최댓값 $M=50$ ($y=5$)과 최솟값 $m=\\dfrac{50}{3}$ ($y=\\dfrac{5}{3}$)의 차 $\\dfrac{100}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$x=5-y$ ($0\\le y\\le 5$)를 대입해 $3y^2-10y+25$의 표준형을 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_강남여고_1학기_중간_고1_유사2_Q26",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$x+y=5$,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$M-m$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=3\\left(y-\\dfrac{5}{3}\\right)^2+\\dfrac{50}{3}$이다.",
            "evidenceType": "IMPLIED",
            "justification": "한 문자를 소거해 제한 구간의 이차함수로 최대·최소를 구함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "이므로 $0\\le y\\le 5$이다.",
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
