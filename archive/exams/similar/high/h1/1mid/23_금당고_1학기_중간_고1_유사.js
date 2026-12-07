/* 2023학년도 금당고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "23_금당고_1학기_중간_고1_유사2";
window.examDisplayTitle = "23_금당고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "23_금당고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/23_금당고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "generatedAt": "2026-12-01"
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
    "content": "두 다항식 $A=2x^2-3x+4$, $B=x^2+ax-2$에 대하여 $2A-B$의 $x$의 계수가 $-11$일 때, 상수 $a$의 값은? [3.8점]",
    "choices": [
      "$-5$",
      "$1$",
      "$5$",
      "$6$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$2A-B=2(2x^2-3x+4)-(x^2+ax-2)=3x^2+(-6-a)x+10$\n$x$의 계수가 $-11$이므로 $-6-a=-11 \\implies a=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리 및 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 차 $2A-B$에서 $x$의 계수가 주어졌을 때 미정계수를 역산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-B=3x^2+(-6-a)x+10$을 정리해 $-6-a=-11$을 푼다.",
    "decisiveStep": "$-6-a=-11$에서 $a=5$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2A-B=3x^2+(-6-a)x+10$을 정리해 $-6-a=-11$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x$의 계수가 $-11$일 때, 상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^2-3x+4$",
            "evidenceType": "IMPLIED",
            "justification": "동류항끼리 정리해 x의 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^2-3x+4$"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x$의 계수가 $-11$일 때"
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
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "등식 $(a+2)x^2+(b-3)x+(a+b+c)=0$이 $x$의 값에 관계없이 항상 성립할 때, 세 상수 $a$, $b$, $c$에 대하여 $a+b+2c$의 값은? [3.8점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$x$에 대한 항등식이므로 $a+2=0$, $b-3=0$, $a+b+c=0$이다.\n따라서 $a=-2$, $b=3$, $c=-1$이므로\n$a+b+2c=-2+3+2(-1)=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 성질 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항이 포함된 항등식에서 모든 항의 계수가 $0$임을 이용해 세 미정계수의 식의 값을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "항등식 성질에 의해 $a+2=0, b-3=0, a+b+c=0$을 차례로 푼다.",
    "decisiveStep": "$a=-2, b=3, c=-1$을 구해 $a+b+2c=-1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "항등식 성질에 의해 $a+2=0, b-3=0, a+b+c=0$을 차례로 푼다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b+2c$의 값은?"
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
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(a+2)x^2+(b-3)x+(a+b+c)=0$이"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$의 값에 관계없이 항상 성립할 때",
            "evidenceType": "IMPLIED",
            "justification": "x값에 관계없이 항상 성립하는 항등식 조건"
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "$x-y=4$, $xy=2$일 때, $x^3-y^3$의 값은? [3.8점]",
    "choices": [
      "$40$",
      "$64$",
      "$76$",
      "$88$",
      "$96$"
    ],
    "answer": "④",
    "solution": "$x^3-y^3=(x-y)^3+3xy(x-y)=4^3+3\\cdot 2\\cdot 4=64+24=88$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 차와 곱이 주어졌을 때 세제곱의 차를 곱셈공식 변형으로 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x^3-y^3=(x-y)^3+3xy(x-y)$에 $x-y=4, xy=2$를 대입한다.",
    "decisiveStep": "$4^3+3\\cdot 2\\cdot 4=64+24=88$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^3-y^3=(x-y)^3+3xy(x-y)$에 $x-y=4, xy=2$를 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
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
            "quote": "$x^3-y^3=(x-y)^3+3xy(x-y)=4^3+3\\cdot 2\\cdot 4=64+24=88$이다.",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 공식을 변형해 값을 구함"
          }
        ],
        "given": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x-y=4$, $xy=2$일 때"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$x-y=4$, $xy=2$일 때",
            "evidenceType": "IMPLIED",
            "justification": "두 수의 곱 xy=2 조건이 주어짐"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "복소수",
      "복소수의 뜻",
      "서로 같은 복소수"
    ],
    "content": "등식 $(a-2)+5i=\\overline{3-bi}$를 만족시키는 두 실수 $a$, $b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$이고, $\\overline{3-bi}$는 $3-bi$의 켤레복소수이다.) [3.8점]",
    "choices": [
      "$10$",
      "$8$",
      "$5$",
      "$0$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "$\\overline{3-bi}=3+bi$이므로 $(a-2)+5i=3+bi$이다.\n복소수가 서로 같을 조건에 의하여 $a-2=3 \\implies a=5$, $b=5$이다.\n따라서 $a+b=5+5=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 상등 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분과 허수부분 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수가 포함된 등식에서 복소수 상등 조건을 이용해 두 실수의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\overline{3-bi}=3+bi$를 구해 실수부분과 허수부분을 각각 비교한다.",
    "decisiveStep": "$a-2=3$에서 $a=5$, $b=5$를 구해 $a+b=10$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$\\overline{3-bi}=3+bi$를 구해 실수부분과 허수부분을 각각 비교한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q04",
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
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{3-bi}$는 $3-bi$의 켤레복소수이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(a-2)+5i=\\overline{3-bi}$를 만족시키는"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=x^2-4x+k$의 그래프가 $x$축과 만나는 두 점의 $x$좌표를 $\\alpha$, $\\beta$라 할 때, $\\alpha^2+\\beta^2=10$이다. 상수 $k$의 값은? [4.0점]",
    "choices": [
      "$3$",
      "$2$",
      "$1$",
      "$-3$",
      "$-6$"
    ],
    "answer": "①",
    "solution": "$\\alpha, \\beta$는 이차방정식 $x^2-4x+k=0$의 두 실근이므로 근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=k$이다.\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4^2-2k=10 \\implies 2k=6 \\implies k=3$\n($k=3$일 때 판별식 $\\dfrac{D}{4}=4-3=1>0$으로 서로 다른 두 점에서 만난다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 x축 교점과 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱합 공식 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프와 $x$축의 두 교점의 $x$좌표 제곱합 조건으로 상수항을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\alpha+\\beta=4, \\alpha\\beta=k$를 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$에 대입한다.",
    "decisiveStep": "$16-2k=10$에서 $k=3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$\\alpha+\\beta=4, \\alpha\\beta=k$를 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$에 대입한다."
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
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $k$의 값은?",
            "evidenceType": "IMPLIED",
            "justification": "제곱합 조건을 만족하는 상수항 k를 구함"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=k$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+k$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$\\alpha^2+\\beta^2=10$이다."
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
    "points": 4.0,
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
    "content": "이차함수 $y=-2x^2+8x+k$의 최댓값이 $11$일 때, 상수 $k$의 값은? [4.0점]",
    "choices": [
      "$-3$",
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$y=-2x^2+8x+k=-2(x-2)^2+k+8$\n$x=2$일 때 최댓값 $k+8$을 가지므로 $k+8=11 \\implies k=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 최댓값 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변형만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 최댓값이 주어졌을 때 표준형 변형으로 상수항을 역산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$y=-2(x-2)^2+k+8$의 꼭짓점 $y$좌표 $k+8$을 $11$과 비교한다.",
    "decisiveStep": "$k+8=11$에서 $k=3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=-2(x-2)^2+k+8$의 꼭짓점 $y$좌표 $k+8$을 $11$과 비교한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $k$의 값은?",
            "evidenceType": "IMPLIED",
            "justification": "최댓값 조건을 만족하는 상수항 k를 구함"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=-2x^2+8x+k=-2(x-2)^2+k+8$",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 최댓값을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-2x^2+8x+k$의"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값이 $11$일 때"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "wide",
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
    "content": "다음 식의 전개가 옳지 않은 것은? [4.0점]",
    "choices": [
      "$(a-b)^3=a^3-3a^2b+3ab^2-b^3$",
      "$(x+2)(x^2-2x+4)=x^3+8$",
      "$(x+1)(x-1)(x^2+1)=x^4-1$",
      "$(x^2+xy+y^2)(x^2-xy+y^2)=x^4+x^2y^2+y^4$",
      "$(x+1)(x-2)(x+3)=x^3+2x^2+5x-6$"
    ],
    "answer": "⑤",
    "solution": "①, ②, ③, ④는 모두 곱셈공식에 의해 옳은 전개이다.\n⑤ $(x+1)(x-2)(x+3)=(x^2-x-2)(x+3)=x^3+2x^2-5x-6\\ne x^3+2x^2+5x-6$\n따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 전개 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 검산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여러 곱셈공식의 전개 결과 중 일차항의 부호가 잘못된 보기를 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "각 선지의 곱셈공식 전개를 검산하여 ⑤의 $x$항 계수를 확인한다.",
    "decisiveStep": "$(x+1)(x-2)(x+3)=x^3+2x^2-5x-6$이므로 $+5x$가 틀렸음을 판별한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "각 선지의 곱셈공식 전개를 검산하여 ⑤의 $x$항 계수를 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "곱셈공식에 의해 옳은 전개이다.",
            "evidenceType": "NAMED"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다음 식의 전개가",
            "evidenceType": "IMPLIED",
            "justification": "각 다항식을 전개하여 옳지 않은 것을 가려냄"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다음 식의 전개가"
          }
        ],
        "condition": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "곱셈공식에 의해 옳은 전개이다."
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
      "수치대입법"
    ],
    "content": "등식 $(x^2-3x+1)^8=a_0+a_1x+a_2x^2+\\cdots+a_{16}x^{16}$이 $x$에 대한 항등식일 때, $a_2+a_4+a_6+\\cdots+a_{16}$의 값은? [4.2점]",
    "choices": [
      "$\\dfrac{5^8-3}{2}$",
      "$\\dfrac{5^8}{2}$",
      "$\\dfrac{5^8-1}{2}$",
      "$\\dfrac{5^8+1}{2}$",
      "$5^8-1$"
    ],
    "answer": "③",
    "solution": "주어진 항등식에 $x=1$을 대입하면 $a_0+a_1+a_2+\\cdots+a_{16}=(1-3+1)^8=1$\n$x=-1$을 대입하면 $a_0-a_1+a_2-\\cdots+a_{16}=(1+3+1)^8=5^8$\n두 식을 더하여 $2$로 나누면 $a_0+a_2+a_4+\\cdots+a_{16}=\\dfrac{5^8+1}{2}$이다.\n$x=0$을 대입하면 $a_0=1^8=1$이므로\n$a_2+a_4+a_6+\\cdots+a_{16}=\\dfrac{5^8+1}{2}-1=\\dfrac{5^8-1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 수치대입 계수 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=1, -1, 0 대입 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 $x=1, -1, 0$을 차례로 대입해 상수항 $a_0$을 제외한 짝수 차수 계수 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1, -1$ 대입으로 $a_0+a_2+\\cdots+a_{16}=\\frac{5^8+1}{2}$을 구하고 $x=0$ 대입으로 $a_0=1$을 뺀다.",
    "decisiveStep": "$\\dfrac{5^8+1}{2}-1=\\dfrac{5^8-1}{2}$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x=1, -1$ 대입으로 $a_0+a_2+\\cdots+a_{16}=\\frac{5^8+1}{2}$을 구하고 $x=0$ 대입으로 $a_0=1$을 뺀다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a_2+a_4+a_6+\\cdots+a_{16}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "주어진 항등식에 $x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=1, -1, 0을 대입해 상수항 제외한 짝수차 계수 합을 구함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(x^2-3x+1)^8=a_0+a_1x+a_2x^2+\\cdots+a_{16}x^{16}$이"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때"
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
    "content": "삼차식 $p(x)$에 대하여 $p(x)-2$는 $(x-1)^2$으로 나누어떨어지고, $p(x)+7$은 $x^2-4$로 나누어떨어질 때, 다항식 $p(x)$를 $x-3$으로 나눈 나머지는? [4.2점]",
    "choices": [
      "$-42$",
      "$-38$",
      "$-34$",
      "$-30$",
      "$-26$"
    ],
    "answer": "①",
    "solution": "$p(x)-2$가 $(x-1)^2$으로 나누어떨어지므로 $p(x)=(x-1)^2(ax+b)+2$ ($a\\ne 0$)라 둘 수 있다.\n$p(x)+7$이 $x^2-4=(x-2)(x+2)$로 나누어떨어지므로 $p(2)=-7$, $p(-2)=-7$이다.\n$p(2)=2a+b+2=-7 \\implies 2a+b=-9$\n$p(-2)=9(-2a+b)+2=-7 \\implies -2a+b=-1$\n두 식을 연립하면 $2b=-10 \\implies b=-5$, $a=-2$이다.\n따라서 $p(x)=(x-1)^2(-2x-5)+2$이므로 $x-3$으로 나눈 나머지는\n$p(3)=(3-1)^2(-6-5)+2=4(-11)+2=-42$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식 인수정리 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 조건 연립만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 인수정리 조건을 결합하여 삼차다항식 $p(x)$를 결정한 뒤 일차식으로 나눈 나머지를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$p(x)=(x-1)^2(ax+b)+2$로 두고 $p(2)=-7, p(-2)=-7$을 연립해 $a=-2, b=-5$를 구한다.",
    "decisiveStep": "$p(3)=4(-11)+2=-42$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$p(x)=(x-1)^2(ax+b)+2$로 두고 $p(2)=-7, p(-2)=-7$을 연립해 $a=-2, b=-5$를 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-3$으로 나눈 나머지는?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$p(2)=-7$, $p(-2)=-7$이다.",
            "evidenceType": "IMPLIED",
            "justification": "나누어떨어지는 조건으로 식을 세우고 연립함"
          }
        ],
        "given": [
          {
            "term": "삼차식",
            "src": "stem",
            "quote": "삼차식 $p(x)$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$(x-1)^2$으로 나누어떨어지고",
            "evidenceType": "IMPLIED",
            "justification": "이차식으로 나누어떨어지는 인수 조건"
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
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "사칙연산"
    ],
    "content": "$0$이 아닌 세 실수 $a$, $b$, $c$에 대하여 $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$, $\\sqrt{b}\\sqrt{c}=-\\sqrt{bc}$일 때, $\\sqrt{(a-b)^2}+|b+c|-\\sqrt{c^2}$을 간단히 하면? [4.2점]",
    "choices": [
      "$a$",
      "$a-2c$",
      "$-a-2b$",
      "$a-2b$",
      "$a+2b-2c$"
    ],
    "answer": "④",
    "solution": "$a, b, c$가 $0$이 아닌 실수이므로\n$\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$에서 $a>0$, $b<0$이고,\n$\\sqrt{b}\\sqrt{c}=-\\sqrt{bc}$에서 $b<0$, $c<0$이다.\n따라서 $a-b>0$, $b+c<0$, $c<0$이므로\n$\\sqrt{(a-b)^2}+|b+c|-\\sqrt{c^2}=|a-b|+|b+c|-|c|=(a-b)-(b+c)-(-c)=a-2b$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 부호 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정 후 절댓값 해제만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근의 나눗셈과 곱셈 성질로 세 실수의 부호를 판정한 뒤 절댓값 식을 간단히 하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\frac{a}{b}}$에서 $a>0, b<0$을, $\\sqrt{b}\\sqrt{c}=-\\sqrt{bc}$에서 $b<0, c<0$을 얻는다.",
    "decisiveStep": "$a-b>0, b+c<0, c<0$을 적용해 $(a-b)+(-b-c)-(-c)=a-2b$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$\\frac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\frac{a}{b}}$에서 $a>0, b<0$을, $\\sqrt{b}\\sqrt{c}=-\\sqrt{bc}$에서 $b<0, c<0$을 얻는다."
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "$a-b>0$, $b+c<0$, $c<0$이므로"
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "$a>0$, $b<0$이고",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근 성질로 각 문자의 부호를 판정함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 세 실수 $a$, $b$, $c$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$"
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
    "content": "복소수 $z=\\dfrac{1-i}{\\sqrt{2}}$에 대하여 $z^{2n}=-1$이 되도록 하는 $15$ 이하의 모든 자연수 $n$의 값의 합은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$24$",
      "$28$",
      "$32$",
      "$36$",
      "$40$"
    ],
    "answer": "③",
    "solution": "$z^2=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=\\dfrac{1-2i+i^2}{2}=-i$이므로 $z^{2n}=(-i)^n$이다.\n$(-i)^1=-i, (-i)^2=-1, (-i)^3=i, (-i)^4=1$이므로\n$z^{2n}=-1$이 되려면 $n=4k-2$ ($k$는 자연수) 꼴이어야 한다.\n$15$ 이하의 자연수 $n$은 $2, 6, 10, 14$이므로 그 합은 $2+6+10+14=32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱 주기성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 후 4주기 판정만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z=\\frac{1-i}{\\sqrt{2}}$에 대하여 $z^{2n}=-1$이 되는 $15$ 이하의 자연수의 합을 주기성으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z^2=-i$를 구하고 $(-i)^n=-1$이 되는 $n\\equiv 2\\pmod 4$를 찾는다.",
    "decisiveStep": "$2+6+10+14=32$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z^2=-i$를 구하고 $(-i)^n=-1$이 되는 $n\\equiv 2\\pmod 4$를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 $n$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$z^2=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=\\dfrac{1-2i+i^2}{2}=-i$이므로",
            "evidenceType": "IMPLIED",
            "justification": "z^2=-i를 구해 i의 4주기를 적용함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{1-i}{\\sqrt{2}}$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$15$ 이하의 모든 자연수 $n$의"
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
    "points": 4.4,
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
    "content": "이차함수 $y=x^2$의 그래프와 직선 $y=4x+k$가 만나는 두 점을 각각 $A$, $B$라 하고, 점 $A$와 $B$에서 $x$축에 내린 수선의 발을 각각 $D$, $C$라 하자. 사각형 $ABCD$의 넓이가 $78$일 때, 자연수 $k$의 값은? (단, 두 점 $A$, $B$는 각각 제$1$사분면과 제$2$사분면 위에 있다.) [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "두 점 $A, B$의 $x$좌표를 각각 $\\alpha, \\beta$ ($\\alpha>0>\\beta$)라 하면 $\\alpha, \\beta$는 $x^2-4x-k=0$의 두 근이므로\n$\\alpha+\\beta=4$, $\\alpha\\beta=-k$\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=16+2k$, $\\alpha-\\beta=\\sqrt{(\\alpha+\\beta)^2-4\\alpha\\beta}=2\\sqrt{k+4}$\n사다리꼴 $ABCD$의 넓이는 $\\dfrac{1}{2}(\\alpha^2+\\beta^2)(\\alpha-\\beta)=2(k+8)\\sqrt{k+4}=78$\n$(k+8)\\sqrt{k+4}=39$에서 $\\sqrt{k+4}=t$ ($t>2$)라 하면 $(t^2+4)t=39$, 즉 $(t-3)(t^2+3t+13)=0$이다.\n$t^2+3t+13>0$이므로 $t=3$, 즉 $\\sqrt{k+4}=3 \\implies k=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모든 조건이 발문에 있으며 정확한 도형은 미지수 값을 드러내므로 해설에만 둔다."
    },
    "solutionPlan": {
      "status": "OK",
      "engine": "polynomial-spike-v1",
      "plotType": "2D_FUNCTION_PLOT",
      "domain": [
        -3,
        6
      ],
      "range": [
        -2,
        28
      ],
      "curves": [
        {
          "id": "f",
          "expr": "x*x",
          "color": "#111111",
          "label": "y = x^2"
        },
        {
          "id": "l",
          "expr": "4*x + 5",
          "color": "#2563eb",
          "label": "y = 4x+5"
        }
      ],
      "points": [
        {
          "x": 5,
          "y": 25,
          "label": "A"
        },
        {
          "x": -1,
          "y": 1,
          "label": "B"
        },
        {
          "x": -1,
          "y": 0,
          "label": "C"
        },
        {
          "x": 5,
          "y": 0,
          "label": "D"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 $y=x^2$과 직선 $y=4x+k$의 두 교점이 만드는 사다리꼴의 넓이를 근과 계수의 관계로 $k$의 식으로 나타내어 방정식을 푸는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x^2-4x-k=0$의 두 근 $\\alpha, \\beta$에 대해 사다리꼴 넓이 $\\frac{1}{2}(\\alpha^2+\\beta^2)(\\alpha-\\beta)=(k+8)\\sqrt{k+4}\\cdot 2$를 세운다.",
    "decisiveStep": "$(k+8)\\sqrt{k+4}=39$에서 $t=\\sqrt{k+4}=3$을 구해 $k=5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-4x-k=0$의 두 근 $\\alpha, \\beta$에 대해 사다리꼴 넓이 $\\frac{1}{2}(\\alpha^2+\\beta^2)(\\alpha-\\beta)=(k+8)\\sqrt{k+4}\\cdot 2$를 세운다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "$\\alpha+\\beta=4$, $\\alpha\\beta=-k$",
            "evidenceType": "IMPLIED",
            "justification": "두 교점의 x좌표에 근과 계수의 관계를 적용해 사다리꼴 넓이를 표현함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2$의 그래프와 직선 $y=4x+k$가"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 $ABCD$의 넓이가 $78$일 때"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "wide",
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
    "content": "다항식 $p(x)$를 $2x-1$로 나누었을 때의 몫이 $Q(x)$이고 나머지가 $4$일 때, 다항식 $xp(x)$를 $x-\\dfrac{1}{2}$로 나누었을 때의 몫과 나머지를 차례로 나열한 것은? [4.4점]",
    "choices": [
      "$2Q(x),\\ 2$",
      "$2xQ(x),\\ 2$",
      "$2xQ(x),\\ 4$",
      "$2xQ(x)+2,\\ 4$",
      "$2xQ(x)+4,\\ 2$"
    ],
    "answer": "⑤",
    "solution": "$p(x)=(2x-1)Q(x)+4$의 양변에 $x$를 곱하면\n$xp(x)=x(2x-1)Q(x)+4x=\\left(x-\\dfrac{1}{2}\\right)\\cdot 2xQ(x)+4\\left(x-\\dfrac{1}{2}\\right)+2$\n$=\\left(x-\\dfrac{1}{2}\\right)\\{2xQ(x)+4\\}+2$\n따라서 몫은 $2xQ(x)+4$, 나머지는 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 몫과 나머지 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 나눗셈 관계식 $p(x)=(2x-1)Q(x)+4$의 양변에 $x$를 곱한 뒤 나누는 식을 $x-\\frac{1}{2}$로 변형해 몫과 나머지를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$xp(x)=(x-\\frac{1}{2})\\cdot 2xQ(x)+4x$에서 $4x=4(x-\\frac{1}{2})+2$로 변형한다.",
    "decisiveStep": "$xp(x)=(x-\\frac{1}{2})\\{2xQ(x)+4\\}+2$에서 몫과 나머지를 분리한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$xp(x)=(x-\\frac{1}{2})\\cdot 2xQ(x)+4x$에서 $4x=4(x-\\frac{1}{2})+2$로 변형한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지를 차례로 나열한 것은?"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "solution",
            "quote": "따라서 몫은 $2xQ(x)+4$, 나머지는 $2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식에 x를 곱하고 나누는 식을 변형해 몫과 나머지를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $p(x)$를 $2x-1$로 나누었을 때의"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $4$일 때"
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
    "points": 4.4,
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
    "content": "이차함수 $y=x^2-2kx+2ak$의 그래프와 직선 $y=bx-k^2-4$가 실수 $k$의 값에 관계없이 항상 접할 때, 상수 $a$, $b$에 대하여 $a+b$의 값은? (단, $a>0$) [4.4점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "이차함수의 그래프와 직선이 접하므로 방정식\n$x^2-(2k+b)x+(k^2+2ak+4)=0$\n의 판별식 $D=(2k+b)^2-4(k^2+2ak+4)=(4b-8a)k+(b^2-16)=0$\n실수 $k$의 값에 관계없이 항상 성립하므로 $4b-8a=0$, $b^2-16=0$이다.\n$a>0$이고 $b=2a$이므로 $b=4$, $a=2$이다.\n따라서 $a+b=2+4=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식과 접선 조건 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 정리 및 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 $k$의 값에 관계없이 이차함수와 직선이 항상 접하도록 하는 조건을 판별식과 항등식으로 결합해 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "접선 방정식의 판별식 $D=(4b-8a)k+(b^2-16)=0$을 $k$에 대한 항등식으로 푼다.",
    "decisiveStep": "$b^2=16, b=2a$와 $a>0$에서 $a=2, b=4$를 구해 $a+b=6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "접선 방정식의 판별식 $D=(4b-8a)k+(b^2-16)=0$을 $k$에 대한 항등식으로 푼다."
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
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q14",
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
            "term": "판별식",
            "src": "solution",
            "quote": "의 판별식 $D=(2k+b)^2-4(k^2+2ak+4)=(4b-8a)k+(b^2-16)=0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2kx+2ak$의 그래프와 직선 $y=bx-k^2-4$가"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "항상 접할 때"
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
    "content": "실수 $t$에 대하여 $t\\le x\\le t+2$에서 이차함수 $y=-x^2+4x+1$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m=5$가 되도록 하는 모든 실수 $t$의 값의 합은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$y=-x^2+4x+1=-(x-2)^2+5$이므로 축은 $x=2$이다.\n1) $t+2<2$, 즉 $t<0$일 때: $M=-(t)^2+5$, $m=-(t-2)^2+5$이므로 $M-m=(t-2)^2-t^2=-4t+4=5 \\implies t=-\\dfrac{1}{4}$ (적합)\n2) $0\\le t\\le 1$일 때: $M=5$, $m=-(t-2)^2+5$이므로 $M-m=(t-2)^2=5 \\implies t=2-\\sqrt{5}<0$ (부적합)\n대칭성에 의해 $1<t\\le 2$에서도 해가 없다.\n3) $t>2$일 때: $M=-(t-2)^2+5$, $m=-t^2+5$이므로 $M-m=4t-4=5 \\implies t=\\dfrac{9}{4}$ (적합)\n따라서 모든 실수 $t$의 값의 합은 $-\\dfrac{1}{4}+\\dfrac{9}{4}=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동적 구간 이차함수 최대·최소 차 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우 분류 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동적 구간 $[t, t+2]$에서 위로 볼록한 이차함수의 최댓값과 최솟값의 차가 $5$가 되는 모든 $t$의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t<0$, $0\\le t\\le 2$, $t>2$로 경우를 나누어 $M-m=5$를 푼다.",
    "decisiveStep": "$t<0$에서 $t=-\\frac{1}{4}$, $t>2$에서 $t=\\frac{9}{4}$가 성립함을 확인해 합 $2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$t<0$, $0\\le t\\le 2$, $t>2$로 경우를 나누어 $M-m=5$를 푼다."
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
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $t$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "1) $t+2<2$, 즉 $t<0$일 때",
            "evidenceType": "IMPLIED",
            "justification": "축 x=2와 동적 구간 [t, t+2]의 위치 관계로 경우를 분류함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+4x+1$의"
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
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "최고차항의 계수가 $1$인 삼차다항식 $p(x)$가 다음 조건을 모두 만족시킬 때, $p(x)$를 $x$로 나눈 나머지는? [4.6점]\n(가) $p(x)-5$는 $x+1$로 나누어떨어진다.\n(나) $p(x)-3$은 $x-1$로 나누어떨어진다.\n(다) $p(x)-11$은 $x-2$로 나누어떨어진다.",
    "choices": [
      "$3$",
      "$1$",
      "$-1$",
      "$-3$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "조건에서 $p(-1)=5$, $p(1)=3$, $p(2)=11$이다.\n이차식 $q(x)=ax^2+bx+c$가 $q(-1)=5$, $q(1)=3$, $q(2)=11$을 만족시키면\n$a-b+c=5$, $a+b+c=3$, $4a+2b+c=11$\n연립하여 풀면 $b=-1$, $a=3$, $c=1$이므로 $q(x)=3x^2-x+1$이다.\n$p(x)-q(x)$는 최고차항의 계수가 $1$인 삼차식이고 $x+1, x-1, x-2$를 인수로 가지므로\n$p(x)=(x+1)(x-1)(x-2)+3x^2-x+1$\n따라서 $p(x)$를 $x$로 나눈 나머지는 $p(0)=(1)(-1)(-2)+1=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식 보간 및 인수정리 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차보정식 결정 후 p(0) 대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 세 일차식에 대한 나머지 조건 $p(-1)=5, p(1)=3, p(2)=11$을 만족하는 이차보정식 $q(x)$를 역산해 삼차다항식 $p(x)$를 결정하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$-1, 1, 2$에서 같은 값을 갖는 이차식 $q(x)=3x^2-x+1$을 구해 $p(x)=(x+1)(x-1)(x-2)+q(x)$를 세운다.",
    "decisiveStep": "$p(0)=(1)(-1)(-2)+1=3$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$-1, 1, 2$에서 같은 값을 갖는 이차식 $q(x)=3x^2-x+1$을 구해 $p(x)=(x+1)(x-1)(x-2)+q(x)$를 세운다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$p(x)$를 $x$로 나눈 나머지는?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$x+1, x-1, x-2$를 인수로 가지므로",
            "evidenceType": "IMPLIED",
            "justification": "세 점 함숫값이 같은 이차식을 빼서 인수정리를 적용함"
          }
        ],
        "given": [
          {
            "term": "삼차식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 삼차다항식 $p(x)$가"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$x+1$로 나누어떨어진다.",
            "evidenceType": "IMPLIED",
            "justification": "일차식으로 나누어떨어지는 인수 조건"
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
    "points": 4.8,
    "questionType": "객관식",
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
    "content": "이차함수 $f(x)$가 다음 조건을 만족시킨다. [4.8점]\n(가) 모든 실수 $x$에 대하여 $f(x)\\le f(2)$이다.\n(나) 모든 실수 $x$에 대하여 $|f(x)|\\ge |f(0)|$이다.\n$f(1)=3$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은?\n<보기>\nㄱ. $f(4)=0$이다.\nㄴ. $0\\le x\\le 4$에서 함수 $|f(x)|$의 최댓값은 $4$이다.\nㄷ. 실수 $t$에 대하여 직선 $y=x+t$의 그래프와 함수 $y=|f(x)|$의 그래프가 만나는 점의 개수가 $3$인 모든 실수 $t$의 값의 합은 $\\dfrac{9}{4}$이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 $f(x)$는 위로 볼록하고 축이 $x=2$이다.\n조건 (나)에서 $|f(x)|\\ge 0$의 최솟값은 $0$이므로 $f(0)=0$이고 대칭성에 의해 $f(4)=0$이다. (ㄱ 참)\n$f(x)=ax(x-4)$ ($a<0$)라 하면 $f(1)=-3a=3 \\implies a=-1$, 즉 $f(x)=-x^2+4x$이다.\n$0\\le x\\le 4$에서 $|f(x)|=-x^2+4x=-(x-2)^2+4$이므로 최댓값은 $4$이다. (ㄴ 참)\n직선 $y=x+t$가 $y=|{-x^2+4x}|$와 $3$점에서 만나는 경우는\n1) 점 $(0, 0)$을 지날 때: $t=0$ (교점 $x=0, 3, 5$)\n2) $y=-x^2+4x$ ($0<x<4$)에 접할 때: $x^2-3x+t=0$의 $D=9-4t=0 \\implies t=\\dfrac{9}{4}$ (접점 $x=\\dfrac{3}{2}$)\n따라서 모든 $t$의 값의 합은 $0+\\dfrac{9}{4}=\\dfrac{9}{4}$이다. (ㄷ 참)\n그러므로 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건으로부터 절댓값 이차함수 식을 추론하는 고난도 문항이다."
    },
    "solutionPlan": {
      "status": "OK",
      "engine": "piecewise-polynomial-spike-v1",
      "plotType": "2D_FUNCTION_PLOT",
      "domain": [
        -2,
        6
      ],
      "range": [
        -1,
        6
      ],
      "curves": [
        {
          "id": "f_out1",
          "expr": "x*x - 4*x",
          "domain": [
            -2,
            0
          ],
          "color": "#111111"
        },
        {
          "id": "f_in",
          "expr": "-x*x + 4*x",
          "domain": [
            0,
            4
          ],
          "color": "#111111"
        },
        {
          "id": "f_out2",
          "expr": "x*x - 4*x",
          "domain": [
            4,
            6
          ],
          "color": "#111111"
        },
        {
          "id": "l1",
          "expr": "x",
          "color": "#dc2626",
          "style": "dashed",
          "label": "t=0"
        },
        {
          "id": "l2",
          "expr": "x + 2.25",
          "color": "#2563eb",
          "style": "dashed",
          "label": "t=9/4"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 0,
          "label": "(0,0)"
        },
        {
          "x": 4,
          "y": 0,
          "label": "(4,0)"
        },
        {
          "x": 1.5,
          "y": 3.75,
          "label": "접점"
        }
      ]
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 이차함수 $|f(x)|$의 대칭성과 최솟값 조건으로 $f(x)$를 확정한 뒤 직선 $y=x+t$와 3점에서 만나는 모든 $t$의 합을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "축 $x=2$와 $|f(x)|\\ge|f(0)|$에서 $f(0)=f(4)=0$, $f(1)=3$으로 $f(x)=-x^2+4x$를 확정한다.",
    "decisiveStep": "$(0, 0)$을 지날 때 $t=0$과 포물선 $-x^2+4x$에 접할 때 $t=\\frac{9}{4}$에서 교점이 $3$개임을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "축 $x=2$와 $|f(x)|\\ge|f(0)|$에서 $f(0)=f(4)=0$, $f(1)=3$으로 $f(x)=-x^2+4x$를 확정한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VARIABLE_SIGN",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $t$의 값의 합은 $\\dfrac{9}{4}$이다."
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "$|f(x)|\\ge |f(0)|$이다.",
            "evidenceType": "NAMED"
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
            "term": "접함",
            "src": "solution",
            "quote": "$y=-x^2+4x$ ($0<x<4$)에 접할 때:",
            "evidenceType": "IMPLIED",
            "justification": "포물선과 직선이 접할 때 교점이 3개가 되는 조건"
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
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "wide",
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
    "content": "다음 다항식을 인수분해하시오. [4.0점]\n$3x^4+2x^3+x^2-2x-4$",
    "choices": [],
    "answer": "$(x-1)(x+1)(3x^2+2x+4)$",
    "solution": "$P(x)=3x^4+2x^3+x^2-2x-4$라 하면 $P(1)=3+2+1-2-4=0$, $P(-1)=3-2+1+2-4=0$이다.\n$P(x)$는 $(x-1)(x+1)=x^2-1$을 인수로 가지므로 나누면\n$3x^4+2x^3+x^2-2x-4=(x-1)(x+1)(3x^2+2x+4)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차식 인수분해 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 및 다항식 나눗셈만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식을 인수정리와 조립제법으로 두 일차식과 기약이차식의 곱으로 인수분해하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1, x=-1$에서 $0$임을 이용해 $x^2-1$로 나누어 $3x^2+2x+4$를 얻는다.",
    "decisiveStep": "$(x-1)(x+1)(3x^2+2x+4)$로 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x=1, x=-1$에서 $0$임을 이용해 $x^2-1$로 나누어 $3x^2+2x+4$를 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q18",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "다음 다항식을 인수분해하시오."
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$P(x)$는 $(x-1)(x+1)=x^2-1$을 인수로 가지므로",
            "evidenceType": "IMPLIED",
            "justification": "x=1, -1을 대입해 일차인수를 찾고 나눗셈으로 인수분해함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다음 다항식을"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "다음 다항식을 인수분해하시오."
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
    "points": 5.0,
    "questionType": "단답형",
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
      "켤레복소수"
    ],
    "content": "두 실수 $a$, $b$에 대하여 복소수 $z=a+2bi$가 $z^2+(\\bar{z})^2=0$을 만족시킬 때, $8a+8b^2+5$의 최솟값을 구하시오. (단, $i=\\sqrt{-1}$이고, $\\bar{z}$는 $z$의 켤레복소수이다.) [5.0점]",
    "choices": [],
    "answer": "$-3$",
    "solution": "$z^2+(\\bar{z})^2=(a+2bi)^2+(a-2bi)^2=2(a^2-4b^2)=0$이므로 $a^2=4b^2$, 즉 $8b^2=2a^2$이다.\n따라서\n$8a+8b^2+5=2a^2+8a+5=2(a+2)^2-3$\n$a$는 실수이므로 구하는 최솟값은 $-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 조건식과 이차식 최솟값 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 제곱합 정리 및 완전제곱식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 제곱의 합 조건 $z^2+(\\bar{z})^2=0$으로부터 두 실수의 관계식을 구해 이차식의 최솟값을 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$z^2+(\\bar{z})^2=2(a^2-4b^2)=0$에서 $8b^2=2a^2$을 대입해 $a$의 이차식을 만든다.",
    "decisiveStep": "$2a^2+8a+5=2(a+2)^2-3$에서 최솟값 $-3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z^2+(\\bar{z})^2=2(a^2-4b^2)=0$에서 $8b^2=2a^2$을 대입해 $a$의 이차식을 만든다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q19",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$8a+8b^2+5$의 최솟값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$8a+8b^2+5=2a^2+8a+5=2(a+2)^2-3$",
            "evidenceType": "IMPLIED",
            "justification": "관계식으로 b^2을 소거한 뒤 완전제곱식으로 최솟값을 구함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a+2bi$가"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{z}$는 $z$의 켤레복소수이다."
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
    "content": "삼각형 $ABC$의 세 변의 길이 $a$, $b$, $c$가 다음 조건을 모두 만족시킬 때, 삼각형 $ABC$의 넓이를 구하는 과정을 서술하시오. [10점]\n(가) $a^3-216=0$\n(나) $a^2+b^2=c^2$\n(다) $b+c=18$",
    "choices": [],
    "answer": "$24$",
    "solution": "조건 (가)에서 $a^3-6^3=(a-6)(a^2+6a+36)=0$이고 $a$는 실수이므로 $a=6$이다.\n조건 (나)에서 $c^2-b^2=a^2=36$, 즉 $(c-b)(c+b)=36$이다.\n조건 (다)에서 $b+c=18$이므로 $c-b=2$이다.\n두 식을 연립하여 풀면 $c=10$, $b=8$이다.\n빗변의 길이가 $c=10$인 직각삼각형이므로 삼각형 $ABC$의 넓이는 $\\dfrac{1}{2}\\times 6\\times 8=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 피타고라스 정리 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 공식 및 연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식과 피타고라스 정리, 합차 공식 인수분해를 결합해 직각삼각형의 세 변의 길이와 넓이를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$a^3-216=0$에서 $a=6$을 구하고 $(c-b)(c+b)=36$과 $b+c=18$을 연립한다.",
    "decisiveStep": "$b=8, c=10$을 구해 직각삼각형 넓이 $\\frac{1}{2}\\times 6\\times 8=24$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$a^3-216=0$에서 $a=6$을 구하고 $(c-b)(c+b)=36$과 $b+c=18$을 연립한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ABC$의 넓이를 구하는"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$a^3-6^3=(a-6)(a^2+6a+36)=0$",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차와 제곱의 차를 인수분해해 변의 길이를 구함"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$의 세 변의 길이 $a$, $b$, $c$가"
          }
        ],
        "condition": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "빗변의 길이가 $c=10$인 직각삼각형이므로"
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
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "wide",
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
      "구간 최대·최소"
    ],
    "content": "실수 $t$에 대하여 $t\\le x\\le t+2$에서 이차함수 $f(x)$의 최댓값을 $g(t)$, 최솟값을 $h(t)$라 할 때, 두 함수 $g(t)$, $h(t)$는 다음 조건을 만족시킨다. [10점]\n(가) 함수 $g(t)$는 $t=1$에서 최솟값 $4$를 갖는다.\n(나) 함수 $y=h(t)$의 그래프와 직선 $y=1$은 무수히 많은 점에서 만난다.\n$f(4)$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$13$",
    "solution": "조건 (나)에서 최솟값 함수 $h(t)$가 일정한 값 $1$을 갖는 구간이 존재하므로, 이차함수 $f(x)$는 아래로 볼록하고 최솟값(꼭짓점의 $y$좌표)이 $1$이다.\n구간 $[t, t+2]$의 중점은 $t+1$이고, 아래로 볼록한 이차함수의 구간 최댓값 $g(t)$는 구간의 중점 $t+1$이 축과 일치할 때 최소가 된다.\n조건 (가)에서 $g(t)$가 $t=1$에서 최솟값을 가지므로 축의 방정식은 $x=1+1=2$이다.\n따라서 $f(x)=a(x-2)^2+1$ ($a>0$)라 둘 수 있다.\n$g(1)=f(1)=f(3)=a(1-2)^2+1=4 \\implies a=3$\n그러므로 $f(x)=3(x-2)^2+1$이고, $f(4)=3(4-2)^2+1=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동적 구간 최대·최소 함수 역추적 고난도 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "아래로 볼록 판정 및 대칭축 추론만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동적 구간 $[t, t+2]$에서의 최댓값 함수 $g(t)$와 최솟값 함수 $h(t)$의 성질로부터 미지의 이차함수 $f(x)$를 역추적하여 함숫값을 구하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$h(t)$가 상수 $1$인 구간이 존재함에서 $f(x)$가 아래로 볼록하고 최솟값이 $1$임을 도출하고, $g(1)=4$에서 축 $x=2$와 최고차항 계수를 확정한다.",
    "decisiveStep": "$f(x)=3(x-2)^2+1$을 구해 $f(4)=13$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$h(t)$가 상수 $1$인 구간이 존재함에서 $f(x)$가 아래로 볼록하고 최솟값이 $1$임을 도출하고, $g(1)=4$에서 축 $x=2$와 최고차항 계수를 확정한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_금당고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$f(4)$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "최솟값(꼭짓점의 $y$좌표)이 $1$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$의"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "함수 $g(t)$는 $t=1$에서 최솟값 $4$를 갖는다."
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
