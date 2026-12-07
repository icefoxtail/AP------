window.examTitle = "24_팔마고_1학기_중간_고1_유사2";
window.examDisplayTitle = "24_팔마고_1학기_중간_고1_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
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
    "content": "두 다항식 $A=2x^2+ax-1$, $B=-x^2+5x+3$에 대하여 $A-2B$의 $x$의 계수가 $-7$일 때, 상수 $a$의 값은? [3.5점]",
    "choices": [
      "$-3$",
      "$1$",
      "$3$",
      "$7$",
      "$17$"
    ],
    "answer": "③",
    "solution": "$A-2B=(2x^2+ax-1)-2(-x^2+5x+3)=4x^2+(a-10)x-7$\n$x$의 계수가 $-7$이므로 $a-10=-7 \\implies a=3$이다.",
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
    "difficultyReason": "두 다항식의 일차결합 $A-2B$에서 $x$의 계수가 주어졌을 때 미정계수를 역산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$A-2B=4x^2+(a-10)x-7$을 정리해 $x$의 계수 $a-10=-7$을 푼다.",
    "decisiveStep": "$a-10=-7$에서 $a=3$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$A-2B=4x^2+(a-10)x-7$을 정리해 $x$의 계수 $a-10=-7$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x$의 계수가 $-7$일 때, 상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^2+ax-1$",
            "evidenceType": "IMPLIED",
            "justification": "동류항끼리 모아서 x의 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^2+ax-1$"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x$의 계수가 $-7$일 때"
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
    "rpmPrimaryRecordId": "H1-RPM-002",
    "subUnit": "다항식의 기본 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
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
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "다음 중 이차함수 $y=x^2-6x+9$의 그래프와 $x$축의 위치 관계와 직선 $y=-2x+5$와의 위치 관계가 바르게 짝지어진 것은? [3.5점]",
    "choices": [
      "접한다. / 접한다.",
      "접한다. / 서로 다른 두 점에서 만난다.",
      "접한다. / 만나지 않는다.",
      "서로 다른 두 점에서 만난다. / 접한다.",
      "만나지 않는다. / 서로 다른 두 점에서 만난다."
    ],
    "answer": "①",
    "solution": "$x^2-6x+9=(x-3)^2=0$은 중근을 가지므로 이차함수의 그래프는 $x$축에 접한다.\n또, $x^2-6x+9=-2x+5 \\implies x^2-4x+4=(x-2)^2=0$도 중근을 가지므로 직선 $y=-2x+5$와 접한다.\n따라서 바르게 짝지어진 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 x축·직선의 위치 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중근 판정만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프와 $x$축 및 직선과의 위치 관계를 판별식과 완전제곱식으로 동시에 판정하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2-6x+9=0$과 $x^2-6x+9=-2x+5$의 판별식 또는 완전제곱식을 확인한다.",
    "decisiveStep": "두 식 모두 중근을 가지므로 $x$축 및 직선과 각각 접함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-6x+9=0$과 $x^2-6x+9=-2x+5$의 판별식 또는 완전제곱식을 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "접함",
            "src": "solution",
            "quote": "직선 $y=-2x+5$와 접한다.",
            "evidenceType": "IMPLIED",
            "justification": "x축과 직선에 각각 접하는지 판별함"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$x^2-6x+9=(x-3)^2=0$",
            "evidenceType": "IMPLIED",
            "justification": "이차식을 완전제곱식으로 변형해 중근 여부를 판정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-6x+9$의 그래프와"
          }
        ],
        "condition": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=-2x+5$와의 위치 관계가"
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
    "rpmPrimaryRecordId": "H1-RPM-035",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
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
    "content": "임의의 실수 $x$, $y$에 대하여 등식 $a(2x-y)+b(x+3y)=5x+8y$가 항상 성립할 때, 실수 $a$, $b$에 대하여 $a+2b$의 값은? [3.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "좌변을 $x, y$에 대하여 정리하면\n$(2a+b)x+(-a+3b)y=5x+8y$\n$x, y$에 대한 항등식이므로 $2a+b=5$, $-a+3b=8$\n두 식을 연립하여 풀면 $7b=21 \\implies b=3$, $a=1$이다.\n따라서 $a+2b=1+2\\cdot 3=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이변수 항등식 계수 비교 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 변수 $x, y$에 대한 항등식에서 동류항의 계수를 비교하여 연립방정식으로 미정계수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "좌변을 $(2a+b)x+(-a+3b)y$로 정리해 우변 $5x+8y$와 계수 비교한다.",
    "decisiveStep": "$2a+b=5$와 $-a+3b=8$을 연립해 $a=1, b=3$을 구하고 $a+2b=7$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "좌변을 $(2a+b)x+(-a+3b)y$로 정리해 우변 $5x+8y$와 계수 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+2b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$x, y$에 대한 항등식이므로 $2a+b=5$, $-a+3b=8$",
            "evidenceType": "IMPLIED",
            "justification": "x와 y의 계수를 각각 비교해 연립방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $a(2x-y)+b(x+3y)=5x+8y$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "임의의 실수 $x$, $y$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "임의의 실수에 대해 항상 성립하는 항등식 조건"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "rpmPrimaryRecordId": "H1-RPM-007",
    "subUnit": "항등식과 계수비교",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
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
      "계수 조건"
    ],
    "content": "복소수 $\\dfrac{2}{1-i}$을 한 근으로 하고 $x^2$의 계수가 $1$인 이차방정식이 $x^2+ax+b=0$일 때, 실수 $a$, $b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [3.7점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$-1$",
      "$0$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{2}{1-i}=\\dfrac{2(1+i)}{(1-i)(1+i)}=1+i$\n이차방정식의 계수가 모두 실수이므로 다른 한 근은 $1-i$이다.\n근과 계수의 관계에 의하여\n$-a=(1+i)+(1-i)=2 \\implies a=-2$\n$b=(1+i)(1-i)=2$\n따라서 $a+b=-2+2=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 성질과 실계수 이차방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수화 후 근과 계수의 관계 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 형태의 복소수를 실수화해 한 근으로 갖는 실계수 이차방정식의 계수 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{2}{1-i}=1+i$를 구하고 켤레근 $1-i$와 함께 근과 계수의 관계를 적용한다.",
    "decisiveStep": "합 $2=-a$, 곱 $2=b$에서 $a=-2, b=2$를 구해 $a+b=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": null,
      "why": "$\\frac{2}{1-i}=1+i$를 구하고 켤레근 $1-i$와 함께 근과 계수의 관계를 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q04",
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
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $\\dfrac{2}{1-i}$을 한 근으로 하고"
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
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-032",
    "subUnit": "복소수와 이차방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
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
    "content": "$\\dfrac{\\sqrt{12}}{\\sqrt{-3}}+\\sqrt{-3}\\times\\sqrt{-12}+\\dfrac{\\sqrt{-8}}{\\sqrt{-2}}=a+bi$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [3.7점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-2$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{\\sqrt{12}}{\\sqrt{-3}}=\\dfrac{2\\sqrt{3}}{\\sqrt{3}i}=\\dfrac{2}{i}=-2i$\n$\\sqrt{-3}\\times\\sqrt{-12}=(\\sqrt{3}i)(2\\sqrt{3}i)=6i^2=-6$\n$\\dfrac{\\sqrt{-8}}{\\sqrt{-2}}=\\dfrac{2\\sqrt{2}i}{\\sqrt{2}i}=2$\n따라서 주어진 식은 $-2i-6+2=-4-2i=a+bi$이므로 $a=-4, b=-2$이다.\n그러므로 $a+b=-4+(-2)=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 변환 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근의 곱셈과 나눗셈을 허수단위 $i$로 변환하여 복소수 상등으로 실수부분과 허수부분의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 항을 $i$를 이용해 계산해 $-2i+(-6)+2=-4-2i$로 정리한다.",
    "decisiveStep": "$a=-4, b=-2$를 구해 $a+b=-6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "각 항을 $i$를 이용해 계산해 $-2i+(-6)+2=-4-2i$로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q05",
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
            "term": "복소수",
            "src": "solution",
            "quote": "$-2i-6+2=-4-2i=a+bi$",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근을 i로 고쳐 복소수 상등을 적용함"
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
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_OPERATION_NEGATIVE_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-023",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "고차식 전개"
    ],
    "content": "다항식 $(x+1)^3(3x-a)$의 전개식에서 $x^2$의 계수가 $15$일 때, 상수 $a$의 값은? [3.7점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$(x+1)^3=x^3+3x^2+3x+1$이므로 $(x+1)^3(3x-a)$의 전개식에서 $x^2$항은\n$3x^2\\cdot(-a)+3x\\cdot 3x=(-3a+9)x^2$\n$x^2$의 계수가 $15$이므로 $-3a+9=15 \\implies -3a=6 \\implies a=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "필요한 항만 선택 전개해 계수 비교로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱식과 일차식의 곱 전개식에서 $x^2$항의 계수 조건을 이용해 일차식의 미정계수를 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x+1)^3=x^3+3x^2+3x+1$과 $(3x-a)$의 곱에서 $x^2$항을 추출한다.",
    "decisiveStep": "$-3a+9=15$에서 $a=-2$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$(x+1)^3=x^3+3x^2+3x+1$과 $(3x-a)$의 곱에서 $x^2$항을 추출한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수가 $15$일 때, 상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$(x+1)^3=x^3+3x^2+3x+1$",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 공식을 전개한 뒤 x^2항만 추출함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x+1)^3(3x-a)$의 전개식에서"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수가 $15$일 때"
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
    "rpmPrimaryRecordId": "H1-RPM-004",
    "subUnit": "다항식의 기본 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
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
    "content": "이차방정식 $x^2-2x+3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\alpha^2}{\\beta}+\\dfrac{\\beta^2}{\\alpha}$의 값은? [4점]",
    "choices": [
      "$-\\dfrac{14}{3}$",
      "$-\\dfrac{10}{3}$",
      "$-2$",
      "$\\dfrac{10}{3}$",
      "$\\dfrac{14}{3}$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=3$이다.\n$\\dfrac{\\alpha^2}{\\beta}+\\dfrac{\\beta^2}{\\alpha}=\\dfrac{\\alpha^3+\\beta^3}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)}{\\alpha\\beta}=\\dfrac{2^3-3\\cdot 3\\cdot 2}{3}=\\dfrac{8-18}{3}=-\\dfrac{10}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 분수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분 후 세제곱 합 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근에 대한 대칭 분수식 $\\frac{\\alpha^2}{\\beta}+\\frac{\\beta^2}{\\alpha}$의 값을 근과 계수의 관계로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=2, \\alpha\\beta=3$을 구하고 $\\frac{\\alpha^3+\\beta^3}{\\alpha\\beta}$를 곱셈공식 변형으로 계산한다.",
    "decisiveStep": "$\\dfrac{2^3-3\\cdot 3\\cdot 2}{3}=-\\dfrac{10}{3}$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=2, \\alpha\\beta=3$을 구하고 $\\frac{\\alpha^3+\\beta^3}{\\alpha\\beta}$를 곱셈공식 변형으로 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{\\alpha^2}{\\beta}+\\dfrac{\\beta^2}{\\alpha}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=3$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2x+3=0$의"
          }
        ],
        "condition": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "통분한 식을 두 근의 합과 곱의 대칭식으로 변형함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-029",
    "subUnit": "근과 계수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식의 근과 계수",
    "standardUnitOrder": 6
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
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
      "일차식으로 나눈 나머지"
    ],
    "content": "다음 설명 중 항상 옳은 것을 고르시오. (단, $i=\\sqrt{-1}$) [4점]\n① 다항식 $P(x)$를 $x^2+1$로 나눈 몫이 $x-2$, 나머지가 $x+3$이면 $P(x)$를 $x-2$로 나눈 나머지는 $x+3$이다.\n② 다항식 $P(x)$를 $(x+2)^2$으로 나눈 나머지가 $3x-1$이면 $P(x)$를 $x+2$로 나눈 나머지는 $-7$이다.\n③ 허수단위 $i$에 대하여 $i^{2026}=1$이다.\n④ $0$이 아닌 복소수 $z$와 그 켤레복소수 $\\bar{z}$에 대하여 $z=\\bar{z}$이면 $z$는 순허수이다.\n⑤ 이차함수 $y=a(x-2)^2+5$는 $x=2$에서 항상 최솟값 $5$를 가진다.",
    "choices": [
      "첫 번째 설명",
      "두 번째 설명",
      "세 번째 설명",
      "네 번째 설명",
      "다섯 번째 설명"
    ],
    "answer": "②",
    "solution": "① 일차식 $x-2$로 나눈 나머지는 상수이어야 하므로 거짓이다.\n② $P(x)=(x+2)^2Q(x)+3x-1$이므로 $x+2$로 나눈 나머지는 $P(-2)=3(-2)-1=-7$이다. (참)\n③ $2026=4\\cdot 506+2$이므로 $i^{2026}=i^2=-1$이다. (거짓)\n④ $z=\\bar{z}$이면 $z$는 실수이다. (거짓)\n⑤ $a<0$이면 $x=2$에서 최댓값 $5$를 가진다. (거짓)\n따라서 항상 옳은 것은 두 번째 설명이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "핵심 개념 정오 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 보기 개념 검증만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리, 허수단위 $i$, 복소수 상등, 이차함수의 최대·최소에 관한 개념 명제 중 항상 옳은 것을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "다항식의 나눗셈 차수 조건, $i^{2026}$의 주기, 실수 조건, 최고차항 부호 조건을 각각 점검한다.",
    "decisiveStep": "두 번째 설명에서 $P(-2)=3(-2)-1=-7$이 항상 성립함을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "다항식의 나눗셈 차수 조건, $i^{2026}$의 주기, 실수 조건, 최고차항 부호 조건을 각각 점검한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "solution",
            "quote": "② $P(x)=(x+2)^2Q(x)+3x-1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "항상 옳은 나머지정리 명제를 고름"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$P(x)=(x+2)^2Q(x)+3x-1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식에 x=-2를 대입해 나머지를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $(x+2)^2$으로 나눈"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $3x-1$이면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
    "rpmPrimaryRecordId": "H1-RPM-009",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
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
    "content": "다항식 $(x-1)P(x)+3$을 $3x-6$으로 나누었을 때의 나머지가 $7$일 때, 다항식 $P(x)$를 $x-2$로 나누었을 때의 나머지는? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "나머지정리에 의하여 다항식 $(x-1)P(x)+3$을 $3x-6=3(x-2)$로 나누었을 때의 나머지는 $x=2$를 대입한 값과 같다.\n$(2-1)P(2)+3=7 \\implies P(2)=4$\n따라서 $P(x)$를 $x-2$로 나누었을 때의 나머지는 $P(2)=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=2 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성된 다항식 $(x-1)P(x)+3$을 $3x-6$으로 나눈 나머지 조건으로부터 $P(x)$를 $x-2$로 나눈 나머지를 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$3x-6=0$인 $x=2$를 $(x-1)P(x)+3$에 대입해 $P(2)=4$를 구한다.",
    "decisiveStep": "$(2-1)P(2)+3=7$에서 $P(2)=4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$3x-6=0$인 $x=2$를 $(x-1)P(x)+3$에 대입해 $P(2)=4$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q09",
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
            "quote": "나머지정리에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x-1)P(x)+3$을"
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
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
    "rpmPrimaryRecordId": "H1-RPM-009",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.3,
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
    "content": "$\\dfrac{1}{i}+\\dfrac{2}{i^2}+\\dfrac{3}{i^3}+\\cdots+\\dfrac{22}{i^{22}}$의 값은? (단, $i=\\sqrt{-1}$) [4.3점]",
    "choices": [
      "$12-11i$",
      "$12+11i$",
      "$-10-11i$",
      "$-12+11i$",
      "$-12-11i$"
    ],
    "answer": "⑤",
    "solution": "$\\dfrac{1}{i}=-i$, $\\dfrac{1}{i^2}=-1$, $\\dfrac{1}{i^3}=i$, $\\dfrac{1}{i^4}=1$이므로 연속한 $4$개 항의 합은\n$\\dfrac{1}{i}+\\dfrac{2}{i^2}+\\dfrac{3}{i^3}+\\dfrac{4}{i^4}=-i-2+3i+4=2+2i$\n마찬가지로 $4$개씩 묶은 $5$개 묶음의 합은 모두 $2+2i$이다.\n$22=4\\cdot 5+2$이므로\n$5(2+2i)+\\dfrac{21}{i^{21}}+\\dfrac{22}{i^{22}}=(10+10i)+(-21i-22)=-12-11i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 역수 거듭제곱 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4주기 묶음 합산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수단위 $i$의 역수 거듭제곱이 포함된 수열의 합을 4개 주기 단위로 묶어 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{1}{i}=-i, \\frac{1}{i^2}=-1, \\frac{1}{i^3}=i, \\frac{1}{i^4}=1$로 연속 4항의 합 $2+2i$를 구한다.",
    "decisiveStep": "$5(2+2i)+(-21i-22)=-12-11i$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$\\frac{1}{i}=-i, \\frac{1}{i^2}=-1, \\frac{1}{i^3}=i, \\frac{1}{i^4}=1$로 연속 4항의 합 $2+2i$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$\\dfrac{1}{i}+\\dfrac{2}{i^2}+\\dfrac{3}{i^3}+\\cdots+\\dfrac{22}{i^{22}}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$4$개씩 묶은 $5$개 묶음의 합은 모두 $2+2i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "i의 역수 거듭제곱의 4주기를 이용해 합산함"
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
            "term": "합",
            "src": "solution",
            "quote": "연속한 $4$개 항의 합은"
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
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 방정식의 활용",
    "tags": [
      "여러 가지 방정식",
      "방정식의 활용",
      "근의 조건"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, $\\dfrac{\\omega^2}{1+\\omega}+\\dfrac{\\bar{\\omega}^2}{1+\\bar{\\omega}}+(\\omega+1)(\\bar{\\omega}+1)$의 값은? (단, $\\bar{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.3점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$-3$",
      "$-4$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "$x^3-1=(x-1)(x^2+x+1)=0$의 허근이므로 $\\omega^2+\\omega+1=0$, $\\bar{\\omega}^2+\\bar{\\omega}+1=0$이고 근과 계수의 관계에 의하여 $\\omega\\bar{\\omega}=1$이다.\n따라서 $1+\\omega=-\\omega^2$, $1+\\bar{\\omega}=-\\bar{\\omega}^2$이므로\n$\\dfrac{\\omega^2}{1+\\omega}+\\dfrac{\\bar{\\omega}^2}{1+\\bar{\\omega}}+(\\omega+1)(\\bar{\\omega}+1)=\\dfrac{\\omega^2}{-\\omega^2}+\\dfrac{\\bar{\\omega}^2}{-\\bar{\\omega}^2}+(-\\omega^2)(-\\bar{\\omega}^2)=-1-1+(\\omega\\bar{\\omega})^2=-2+1=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근 성질 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허근 관계식 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식 $x^3=1$의 허근 $\\omega$와 켤레근 $\\bar{\\omega}$의 관계식을 이용해 분수식과 곱의 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\omega^2+\\omega+1=0$에서 $1+\\omega=-\\omega^2$, $1+\\bar{\\omega}=-\\bar{\\omega}^2$과 $\\omega\\bar{\\omega}=1$을 대입한다.",
    "decisiveStep": "$(-1)+(-1)+(\\omega\\bar{\\omega})^2=-1$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$\\omega^2+\\omega+1=0$에서 $1+\\omega=-\\omega^2$, $1+\\bar{\\omega}=-\\bar{\\omega}^2$과 $\\omega\\bar{\\omega}=1$을 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{\\omega^2}{1+\\omega}+\\dfrac{\\bar{\\omega}^2}{1+\\bar{\\omega}}+(\\omega+1)(\\bar{\\omega}+1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3=1$의"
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
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "이차방정식",
      "복소수 근",
      "허근"
    ],
    "content": "이차방정식 $x^2-2ax+(18-2b^2)=0$이 허근을 갖도록 하는 자연수 $a$, $b$의 순서쌍 $(a, b)$의 개수는? [4.3점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "허근을 가지려면 판별식 $\\dfrac{D}{4}=a^2-(18-2b^2)<0$, 즉 $a^2+2b^2<18$이어야 한다.\n1) $b=1$일 때: $a^2<16 \\implies a=1, 2, 3$ ($3$개)\n2) $b=2$일 때: $a^2<10 \\implies a=1, 2, 3$ ($3$개)\n3) $b\\ge 3$일 때: $2b^2\\ge 18$이므로 만족하는 자연수 $a$가 없다.\n따라서 구하는 순서쌍 $(a, b)$의 개수는 $3+3=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허근 조건과 자연수 순서쌍 개수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 경우 분류만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 허근 조건을 판별식 부등식으로 세운 뒤 이를 만족시키는 자연수 순서쌍의 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=a^2-(18-2b^2)<0$에서 $a^2+2b^2<18$을 만족하는 자연수 $a, b$를 찾는다.",
    "decisiveStep": "$b=1$일 때 $3$개, $b=2$일 때 $3$개로 총 $6$개를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "짝수 판별식 $\\frac{D}{4}=a^2-(18-2b^2)<0$에서 $a^2+2b^2<18$을 만족하는 자연수 $a, b$를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "순서쌍 $(a, b)$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=a^2-(18-2b^2)<0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2ax+(18-2b^2)=0$이"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "허근을 갖도록 하는"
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
    "rpmPrimaryRecordId": "H1-RPM-028",
    "subUnit": "판별식과 근의 조건",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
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
    "content": "모든 항의 계수가 정수이고 최고차항의 계수가 양수인 두 이차다항식 $A(x)$, $B(x)$에 대하여 $(x-2)^4+3(x-2)^2+4=A(x)B(x)$일 때, $A(3)+B(3)$의 값은? [4.5점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$t=x-2$라 하면\n$t^4+3t^2+4=(t^4+4t^2+4)-t^2=(t^2+2)^2-t^2=(t^2+t+2)(t^2-t+2)$\n두 이차다항식 $A(x), B(x)$는 $(x-2)^2+(x-2)+2$와 $(x-2)^2-(x-2)+2$이다.\n$x=3$일 때 $t=3-2=1$이므로\n$A(3)+B(3)=(1^2+1+2)+(1^2-1+2)=4+2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환 복이차식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 변형 후 x=3 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환된 복이차식을 두 정수 계수 이차다항식의 곱으로 인수분해한 뒤 함숫값의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=x-2$로 치환하여 $t^4+3t^2+4=(t^2+t+2)(t^2-t+2)$로 인수분해한다.",
    "decisiveStep": "$x=3$일 때 $t=1$이므로 $A(3)+B(3)=4+2=6$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$t=x-2$로 치환하여 $t^4+3t^2+4=(t^2+t+2)(t^2-t+2)$로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$A(3)+B(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$t=x-2$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "치환한 복이차식을 완전제곱식의 차로 인수분해함"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "solution",
            "quote": "두 이차다항식 $A(x), B(x)$는"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 항의 계수가 정수이고"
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
    "rpmPrimaryRecordId": "H1-RPM-017",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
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
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "세 변의 길이가 각각 $a$, $b$, $c$인 삼각형 $ABC$가 다음 조건을 만족시킬 때, 삼각형 $ABC$의 넓이는? [4.5점]\n(가) $a^4-b^4+c^4-2a^2c^2=0$\n(나) $a+c=16$, $b=8$",
    "choices": [
      "$20$",
      "$24$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "②",
    "solution": "조건 (가)의 좌변을 인수분해하면\n$(a^2-c^2)^2-b^4=(a^2-c^2-b^2)(a^2-c^2+b^2)=0$\n따라서 $a^2=b^2+c^2$ 또는 $c^2=a^2+b^2$이므로 삼각형 $ABC$는 두 변 중 긴 변이 빗변이고 나머지 두 변이 $b$와 다른 한 변인 직각삼각형이다.\n어느 경우든 $|a^2-c^2|=b^2=64$이고 $a+c=16$이므로 $|a-c|=\\dfrac{64}{16}=4$이다.\n따라서 두 직각변의 길이는 $6$과 $8$이므로 삼각형 $ABC$의 넓이는 $\\dfrac{1}{2}\\times 6\\times 8=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 조건식을 이용한 삼각형 넓이 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 및 피타고라스 정리 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 세 변의 길이에 관한 사차 조건식을 인수분해하여 직각삼각형임을 밝히고 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(a^2-c^2)^2-b^4=0$을 인수분해하여 $|a^2-c^2|=b^2$인 직각삼각형임을 확인한다.",
    "decisiveStep": "$(a-c)(a+c)=64$와 $a+c=16$에서 두 직각변 $6, 8$을 구해 넓이 $24$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$(a^2-c^2)^2-b^4=0$을 인수분해하여 $|a^2-c^2|=b^2$인 직각삼각형임을 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ABC$의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "조건 (가)의 좌변을 인수분해하면",
            "evidenceType": "IMPLIED",
            "justification": "사차 조건식을 합차 공식으로 인수분해해 직각삼각형임을 밝힘"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$가"
          }
        ],
        "condition": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-020",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "content": "밑변의 길이가 $10\\text{cm}$, 높이가 $16\\text{cm}$인 직각삼각형 모양의 종이에서 직사각형 모양을 잘라내려고 한다. 직사각형의 이웃한 두 변은 직각삼각형에서 직각을 이루는 두 변 위에 각각 놓인다. 잘라낸 직사각형의 넓이의 최댓값은? [4.5점]",
    "choices": [
      "$24\\text{cm}^2$",
      "$28\\text{cm}^2$",
      "$32\\text{cm}^2$",
      "$36\\text{cm}^2$",
      "$40\\text{cm}^2$"
    ],
    "answer": "⑤",
    "solution": "직사각형의 가로 길이를 $x$, 세로 길이를 $y$ ($0<x<10, 0<y<16$)라 하자. 넓이가 최대이면 직각삼각형의 빗변에 직사각형의 한 꼭짓점이 닿는다. 이때 삼각형의 닮음에 의하여\n$(16-y):16=x:10 \\implies 16-y=\\dfrac{8}{5}x \\implies y=16-\\dfrac{8}{5}x$\n직사각형의 넓이는\n$S=xy=x\\left(16-\\dfrac{8}{5}x\\right)=-\\dfrac{8}{5}x^2+16x=-\\dfrac{8}{5}(x-5)^2+40$\n따라서 $x=5$일 때 넓이의 최댓값은 $40\\text{cm}^2$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직각삼각형 내부에 내접하는 직사각형 도형은 2D 함수 플롯 엔진 미지원 영역이므로 작도 명세를 기술한다.",
      "spec": "밑변 길이가 10cm, 높이가 16cm이고 직각 표식이 있는 직각삼각형(검정 실선, 면 채움 없음) 내부에 직각을 낀 두 변을 공유하는 내접 직사각형(파란색 실선, 면 채움 없음)을 그린다. 치수 '10cm', '16cm' 라벨을 표기한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "닮음비와 이차함수 표준형 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형에 내접하는 직사각형의 넓이를 닮음비와 이차함수로 나타내어 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "닮음비 $(16-y):16=x:10$으로 세로 $y=16-\\frac{8}{5}x$를 나타내고 넓이 $S(x)$의 최댓값을 구한다.",
    "decisiveStep": "$S=-\\frac{8}{5}(x-5)^2+40$에서 최댓값 $40$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "닮음비 $(16-y):16=x:10$으로 세로 $y=16-\\frac{8}{5}x$를 나타내고 넓이 $S(x)$의 최댓값을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "잘라낸 직사각형의 넓이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "solution",
            "quote": "삼각형의 닮음에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 모양의 종이에서"
          }
        ],
        "condition": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 모양을 잘라내려고 한다."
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
    "rpmPrimaryRecordId": "H1-RPM-038",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "이차식"
    ],
    "content": "$x$, $y$에 대한 이차식 $x^2+xy-2y^2+4x+ky+3$이 $x$, $y$에 대한 두 일차식의 곱으로 인수분해되도록 하는 모든 실수 $k$의 값의 합은? [4.8점]",
    "choices": [
      "$-4$",
      "$-1$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 $x$에 대하여 내림차순으로 정리하면\n$x^2+(y+4)x-(2y^2-ky-3)$\n이 식이 두 일차식의 곱으로 인수분해되려면 $x$에 대한 이차방정식의 판별식 $D_x$가 $y$에 대한 완전제곱식이어야 한다.\n$D_x=(y+4)^2+4(2y^2-ky-3)=9y^2+(8-4k)y+4$\n$D_x=0$의 판별식 $\\dfrac{D_y}{4}=(4-2k)^2-9\\cdot 4=0$\n$(4-2k)^2=36 \\implies 4-2k=\\pm 6 \\implies k=-1$ 또는 $k=5$\n따라서 모든 실수 $k$의 값의 합은 $-1+5=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이변수 이차식의 두 일차식 인수분해 조건 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이중 판별식 D_y=0 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x, y$에 대한 이차식이 두 일차식의 곱으로 인수분해되기 위한 조건 $D_y=0$을 적용해 가능한 모든 상수의 합을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x$에 관해 내림차순 정리한 식의 판별식 $D_x=9y^2+(8-4k)y+4$가 완전제곱식이 되도록 판별식 $D_y=0$을 푼다.",
    "decisiveStep": "$(8-4k)^2=144$에서 $k=-1$ 또는 $k=5$를 구해 합 $4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x$에 관해 내림차순 정리한 식의 판별식 $D_x=9y^2+(8-4k)y+4$가 완전제곱식이 되도록 판별식 $D_y=0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D_x$가 $y$에 대한 완전제곱식이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "$x$, $y$에 대한 이차식 $x^2+xy-2y^2+4x+ky+3$이"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "두 일차식의 곱으로 인수분해되도록 하는",
            "evidenceType": "IMPLIED",
            "justification": "이변수 이차식이 일차식의 곱으로 분해되는 조건"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_POLY_FACTORIZATION_COEFFICIENT",
    "rpmPrimaryRecordId": "H1-RPM-017",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "두 실수 $a$, $b$에 대하여 이차방정식 $x^2+ax+b=0$이 서로 다른 두 허근 $\\alpha$, $\\beta$를 갖는다. $\\alpha^2+3\\beta=2$가 성립할 때, $a+b$의 값은? [4.8점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "계수가 모두 실수이므로 두 허근 $\\alpha, \\beta$는 서로 켤레복소수이다.\n$\\alpha=p+qi$, $\\beta=p-qi$ ($p, q$는 실수, $q\\ne 0$)라 하면\n$\\alpha^2+3\\beta=(p^2-q^2+2pqi)+(3p-3qi)=(p^2-q^2+3p)+(2p-3)qi=2$\n$q\\ne 0$이므로 $2p-3=0 \\implies p=\\dfrac{3}{2}$\n실수부분에서 $\\dfrac{9}{4}-q^2+\\dfrac{9}{2}=2 \\implies q^2=\\dfrac{19}{4}$\n근과 계수의 관계에 의하여 $a=-(\\alpha+\\beta)=-2p=-3$, $b=\\alpha\\beta=p^2+q^2=\\dfrac{9}{4}+\\dfrac{19}{4}=7$이다.\n따라서 $a+b=-3+7=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실계수 이차방정식 허근 조건 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실계수 이차방정식의 두 허근이 서로 켤레복소수임을 이용해 복소수 등식 $\\alpha^2+3\\beta=2$로부터 방정식의 두 계수를 모두 결정하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\alpha=p+qi, \\beta=p-qi$ ($q\\ne 0$)를 $\\alpha^2+3\\beta=2$에 대입해 허수부분 $2p-3=0$과 실수부분에서 $p, q^2$을 구한다.",
    "decisiveStep": "$p=\\frac{3}{2}, q^2=\\frac{19}{4}$에서 $a=-2p=-3, b=p^2+q^2=7$을 구해 $a+b=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$\\alpha=p+qi, \\beta=p-qi$ ($q\\ne 0$)를 $\\alpha^2+3\\beta=2$에 대입해 허수부분 $2p-3=0$과 실수부분에서 $p, q^2$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q17",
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
            "src": "solution",
            "quote": "두 허근 $\\alpha, \\beta$는 서로 켤레복소수이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+ax+b=0$이"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "서로 다른 두 허근 $\\alpha$, $\\beta$를 갖는다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-031",
    "subUnit": "복소수와 이차방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "content": "실수 $k$에 대하여 $k-1\\le x\\le k+1$에서 이차함수 $y=-x^2+6x-4$의 최댓값과 최솟값의 합이 $3$일 때, 모든 실수 $k$의 값의 합은? [5.2점]",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$y=-x^2+6x-4=-(x-3)^2+5$이므로 축은 $x=3$이다.\n1) $k+1<3$, 즉 $k<2$일 때: 구간에서 증가하므로 최댓값 $-(k-2)^2+5$, 최솟값 $-(k-4)^2+5$이다.\n합이 $3$이므로 $10-\\{(k-2)^2+(k-4)^2\\}=3 \\implies 2k^2-12k+13=0$\n$k<2$인 근은 $k=3-\\sqrt{\\dfrac{5}{2}}$이다.\n2) $2\\le k\\le 4$일 때: 최댓값은 $5$이다.\n$2\\le k\\le 3$이면 최솟값 $-(k-4)^2+5$에서 $10-(k-4)^2=3 \\implies k=4-\\sqrt{7}<2$ (부적합).\n대칭성에 의해 $3<k\\le 4$에서도 해가 없다.\n3) $k-1>3$, 즉 $k>4$일 때: 대칭성에 의해 $k=3+\\sqrt{\\dfrac{5}{2}}$이다.\n따라서 모든 실수 $k$의 값의 합은 $\\left(3-\\sqrt{\\dfrac{5}{2}}\\right)+\\left(3+\\sqrt{\\dfrac{5}{2}}\\right)=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동적 구간 이차함수 최대·최소 합 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 구간 경우 분류 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "움직이는 구간 $[k-1, k+1]$과 고정된 축 $x=3$의 위치 관계를 분류하여 최댓값과 최솟값의 합이 $3$이 되는 모든 $k$의 합을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$k<2$, $2\\le k\\le 4$, $k>4$로 구간을 나누어 $M+m=3$ 방정식을 풀고 범위 적합성을 검증한다.",
    "decisiveStep": "$k<2$와 $k>4$에서 각각 $k=3\\mp\\sqrt{\\frac{5}{2}}$가 유일하게 성립함을 확인해 합 $6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$k<2$, $2\\le k\\le 4$, $k>4$로 구간을 나누어 $M+m=3$ 방정식을 풀고 범위 적합성을 검증한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "1) $k+1<3$, 즉 $k<2$일 때",
            "evidenceType": "IMPLIED",
            "justification": "축 x=3과 동적 구간의 위치 관계로 경우를 분류함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+6x-4$의"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합이 $3$일 때"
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
    "rpmPrimaryRecordId": "H1-RPM-037",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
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
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "이차방정식 $x^2+x+1=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 이차함수 $f(x)=x^2+px+q$가 $f(\\alpha^2)=2\\alpha+1$과 $f(\\beta^2)=2\\beta+1$을 만족시킨다. 이차함수 $f(x)$의 최솟값은? (단, $p$, $q$는 실수이다.) [5.2점]",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{3}$",
      "$-\\dfrac{1}{4}$",
      "$0$"
    ],
    "answer": "④",
    "solution": "$x^2+x+1=0$의 두 근 $\\alpha, \\beta$에 대하여 $\\alpha+\\beta=-1$, $\\alpha^2=-\\alpha-1=\\beta$, $\\beta^2=\\alpha$이다.\n따라서\n$f(\\alpha^2)=f(\\beta)=2\\alpha+1=2(-1-\\beta)+1=-2\\beta-1$\n$f(\\beta^2)=f(\\alpha)=2\\beta+1=2(-1-\\alpha)+1=-2\\alpha-1$\n즉 방정식 $f(x)+2x+1=0$의 두 근이 $\\alpha, \\beta$이고 최고차항의 계수가 $1$이므로\n$f(x)+2x+1=x^2+x+1 \\implies f(x)=x^2-x=\\left(x-\\dfrac{1}{2}\\right)^2-\\dfrac{1}{4}$\n따라서 이차함수 $f(x)$의 최솟값은 $-\\dfrac{1}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근과 이차함수 식 구성 고난도 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 내림 및 인수정리 식 구성만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 $x^2+x+1=0$의 두 근의 성질 $\\alpha^2=\\beta$와 $\\alpha+\\beta=-1$을 결합해 이차함수 $f(x)$를 유일하게 결정하고 최솟값을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$\\alpha^2=\\beta, \\alpha=-1-\\beta$를 대입해 $f(\\alpha)+2\\alpha+1=0$, $f(\\beta)+2\\beta+1=0$을 도출한다.",
    "decisiveStep": "$f(x)+2x+1=x^2+x+1$에서 $f(x)=x^2-x$를 구해 최솟값 $-\\frac{1}{4}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha^2=\\beta, \\alpha=-1-\\beta$를 대입해 $f(\\alpha)+2\\alpha+1=0$, $f(\\beta)+2\\beta+1=0$을 도출한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "이차함수 $f(x)$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "즉 방정식 $f(x)+2x+1=0$의 두 근이 $\\alpha, \\beta$이고",
            "evidenceType": "IMPLIED",
            "justification": "두 근이 같은 이차방정식을 인수정리로 구성함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+x+1=0$의 두 근을 $\\alpha$, $\\beta$라 할 때"
          }
        ],
        "condition": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2+px+q$가"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-030",
    "subUnit": "근과 계수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식의 근과 계수",
    "standardUnitOrder": 6
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "wide",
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
    "content": "$x$, $y$가 실수일 때, $(2-i)x+(1+i)y=\\dfrac{4-6i}{1-i}$를 만족시키는 $x$, $y$의 값을 각각 구하고 풀이 과정을 서술하시오. (단, $i=\\sqrt{-1}$) [총 4점]",
    "choices": [],
    "answer": "$x=2$, $y=1$",
    "solution": "우변의 분모를 실수화하면\n$\\dfrac{4-6i}{1-i}=\\dfrac{(4-6i)(1+i)}{(1-i)(1+i)}=\\dfrac{4+4i-6i+6}{2}=\\dfrac{10-2i}{2}=5-i$\n좌변을 정리하면 $(2x+y)+(-x+y)i=5-i$이다.\n$x, y$가 실수이므로 복소수가 서로 같을 조건에 의하여\n$2x+y=5$, $-x+y=-1$\n두 식을 빼면 $3x=6 \\implies x=2$, $y=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화 및 연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수가 포함된 일차방정식에서 우변의 분모를 실수화한 뒤 복소수 상등 조건으로 두 실수 미지수를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "우변 $\\frac{4-6i}{1-i}=5-i$로 실수화하고 좌변의 실수부분·허수부분과 연립한다.",
    "decisiveStep": "$2x+y=5$와 $-x+y=-1$을 연립해 $x=2, y=1$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "우변 $\\frac{4-6i}{1-i}=5-i$로 실수화하고 좌변의 실수부분·허수부분과 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$x$, $y$의 값을 각각 구하고"
          }
        ],
        "method": [
          {
            "term": "실수부분",
            "src": "solution",
            "quote": "복소수가 서로 같을 조건에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "복소수 상등으로 실수부분과 허수부분을 비교함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "solution",
            "quote": "좌변을 정리하면"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$x$, $y$가 실수일 때"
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
    "rpmPrimaryRecordId": "H1-RPM-022",
    "subUnit": "복소수의 뜻과 표현",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "서술형",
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
    "content": "다항식 $P(x)=x^3+3x^2+5x+k$가 $x+1$로 나누어떨어질 때, 다음 물음에 대하여 풀이 과정과 정답을 서술하시오.\n(1) 실수 $k$의 값을 구하시오. (1점)\n(2) 다항식 $P(x)$를 인수분해하시오. (2점)\n(3) 삼차방정식 $P(x)=0$을 푸시오. (2점) [총 5점]",
    "choices": [],
    "answer": "(1) $k=3$ (2) $(x+1)(x^2+2x+3)$ (3) $x=-1,\\ -1\\pm\\sqrt{2}i$",
    "solution": "(1) $P(x)$가 $x+1$로 나누어떨어지므로 인수정리에 의하여 $P(-1)=0$이다.\n$(-1)^3+3(-1)^2+5(-1)+k=k-3=0 \\implies k=3$\n(2) $P(x)=x^3+3x^2+5x+3$을 $x+1$로 조립제법하면 몫이 $x^2+2x+3$이므로\n$P(x)=(x+1)(x^2+2x+3)$\n(3) $(x+1)(x^2+2x+3)=0$에서 $x=-1$ 또는 $x^2+2x+3=0$\n근의 공식에 의하여 $x=-1\\pm\\sqrt{1-3}=-1\\pm\\sqrt{2}i$\n따라서 해는 $x=-1$, $x=-1\\pm\\sqrt{2}i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 인수정리 및 풀이 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 근의 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 삼차다항식의 미정계수를 구한 뒤 조립제법으로 인수분해하고 삼차방정식의 허근까지 구하는 단계형 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$P(-1)=0$에서 $k=3$을 구하고 조립제법으로 $(x+1)(x^2+2x+3)$을 얻은 뒤 근의 공식을 적용한다.",
    "decisiveStep": "$x^2+2x+3=0$에서 허근 $x=-1\\pm\\sqrt{2}i$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$P(-1)=0$에서 $k=3$을 구하고 조립제법으로 $(x+1)(x^2+2x+3)$을 얻은 뒤 근의 공식을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $P(x)=0$을 푸시오."
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의하여 $P(-1)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+3x^2+5x+k$가"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "다항식 $P(x)$를 인수분해하시오."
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
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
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
      "일차식으로 나눈 나머지"
    ],
    "content": "이차식 $f(x)$가 다음 <조건>을 만족시킬 때, 물음에 대하여 풀이 과정과 정답을 서술하시오.\n(가) $f(2)=5$\n(나) 모든 실수 $x$에 대하여 $f(x+2)=f(x)+2x-1$이다.\n(1) $a=f(0)$, $b=f(-2)$의 값을 각각 구하시오. (2점)\n(2) (1)을 이용하여 $f(x)$를 $x^2+2x$로 나누었을 때의 나머지를 구하시오. (3점) [총 5점]",
    "choices": [],
    "answer": "(1) $a=6$, $b=11$ (2) $-\\dfrac{5}{2}x+6$",
    "solution": "(1) 조건 (나)에 $x=0$을 대입하면 $f(2)=f(0)-1 \\implies 5=a-1 \\implies a=6$\n조건 (나)에 $x=-2$를 대입하면 $f(0)=f(-2)+2(-2)-1 \\implies 6=b-5 \\implies b=11$\n(2) $f(x)$를 $x^2+2x=x(x+2)$로 나누었을 때의 나머지를 $px+q$라 하면\n$f(0)=q=6$, $f(-2)=-2p+q=11$\n$-2p+6=11 \\implies -2p=5 \\implies p=-\\dfrac{5}{2}$\n따라서 구하는 나머지는 $-\\dfrac{5}{2}x+6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 관계식과 이차식 나머지정리 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입과 나머지 식 연립만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 함수 방정식 $f(x+2)=f(x)+2x-1$로부터 두 함숫값을 역추적한 뒤 이차식으로 나눈 나머지를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x=0, -2$를 차례로 대입해 $f(0)=6, f(-2)=11$을 구하고 나머지 $px+q$를 연립한다.",
    "decisiveStep": "$q=6$, $-2p+q=11$에서 $p=-\\frac{5}{2}$를 구해 $-\\frac{5}{2}x+6$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x=0, -2$를 차례로 대입해 $f(0)=6, f(-2)=11$을 구하고 나머지 $px+q$를 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x^2+2x$로 나누었을 때의 나머지를 구하시오."
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "조건 (나)에 $x=0$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "관계식에 x=0, -2를 차례로 대입해 함숫값을 구함"
          }
        ],
        "given": [
          {
            "term": "삼차식",
            "src": "stem",
            "quote": "삼차식 $f(x)$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 $f(x+2)=f(x)+2x-1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 x에 대해 성립하는 항등식 조건"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-009",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 방정식의 활용",
    "tags": [
      "여러 가지 방정식",
      "방정식의 활용",
      "도형·함수 결합"
    ],
    "content": "$\\overline{AC}=12$, $\\angle C=90^\\circ$인 직각삼각형 $ABC$가 있다. 변 $BC$ 위의 한 점 $D$에 대하여 선분 $CD$를 지름으로 하는 반원이 변 $AB$ 위의 한 점 $E$에서 변 $AB$와 접한다. $\\overline{BD}=1$일 때, 다음 물음에 대하여 풀이 과정과 정답을 서술하시오. (단, $r$은 양의 실수)\n(1) 반원의 반지름의 길이를 $r$이라 할 때, $\\overline{BE}^2$을 $r$에 관한 다항식으로 나타내시오. (2점)\n(2) (1)을 이용하여 반지름의 길이 $r$의 값을 구하시오. (4점) [총 6점]",
    "choices": [],
    "answer": "(1) $2r+1$ (2) $r=4$",
    "solution": "(1) 반원의 중심을 $O$라 하면 $\\overline{OC}=\\overline{OD}=\\overline{OE}=r$, $\\overline{OB}=r+1$이고 $\\angle OEB=90^\\circ$이다.\n직각삼각형 $OEB$에서 피타고라스 정리에 의하여\n$\\overline{BE}^2=\\overline{OB}^2-\\overline{OE}^2=(r+1)^2-r^2=2r+1$\n(2) $\\triangle OEB$와 $\\triangle ACB$는 $\\angle B$가 공통이고 직각이 같으므로 닮음이다.\n따라서 $\\overline{OE}:\\overline{AC}=\\overline{BE}:\\overline{BC}$, 즉 $r:12=\\overline{BE}:(2r+1)$이므로\n$\\overline{BE}=\\dfrac{r(2r+1)}{12}$\n양변을 제곱하여 (1)의 결과를 대입하면\n$\\dfrac{r^2(2r+1)^2}{144}=2r+1$\n$r>0$이므로 $2r+1>0$으로 양변을 나누면 $r^2(2r+1)=144$, 즉 $2r^3+r^2-144=0$이다.\n$(r-4)(2r^2+9r+36)=0$에서 $2r^2+9r+36=0$은 판별식 $9^2-4\\cdot 2\\cdot 36=-207<0$이므로 실근이 없다.\n따라서 구하는 반지름의 길이는 $r=4$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직각삼각형 ABC 내부에 변 BC 위의 지름 CD를 갖는 반원이 빗변 AB와 점 E에서 접하는 도형은 2D 함수 플롯 엔진 미지원 영역이므로 작도 명세를 기술한다.",
      "spec": "꼭짓점 C에 직각 표식이 있는 직각삼각형 ABC(검정 실선, 면 채움 없음)에서 AC=12, BD=1 라벨을 표기한다. 변 BC 위의 선분 CD를 지름으로 하는 반원(파란색 실선, 면 채움 없음)이 빗변 AB와 점 E에서 접하도록 그리고 중심 O와 반지름 OE 수선(점선, 직각 표식)을 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "피타고라스 정리와 닮음비, 삼차방정식 인수분해만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형과 내접 반원의 접선·닮음 성질로부터 삼차방정식을 세워 반지름의 길이를 구하는 도형·방정식 결합 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "직각삼각형 $OEB$에서 피타고라스 정리로 $\\overline{BE}^2=2r+1$을 구하고, $\\triangle OEB\\sim\\triangle ACB$를 이용해 삼차방정식을 푼다.",
    "decisiveStep": "$r^2(2r+1)=144$를 $(r-4)(2r^2+9r+36)=0$으로 인수분해해 유일한 양의 실근 $r=4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "도형·함수 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직각삼각형 $OEB$에서 피타고라스 정리로 $\\overline{BE}^2=2r+1$을 구하고, $\\triangle OEB\\sim\\triangle ACB$를 이용해 삼차방정식을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이 $r$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "solution",
            "quote": "직각이 같으므로 닮음이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $ABC$가 있다."
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "변 $AB$와 접한다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TPL_CIRCLE_TANGENT_RIGHT_TRIANGLE",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  }
];
