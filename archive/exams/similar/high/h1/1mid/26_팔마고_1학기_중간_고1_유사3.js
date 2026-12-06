window.examTitle = "26_팔마고_1학기_중간_고1_유사3";
window.examDisplayTitle = "26_팔마고_1학기_중간_고1_유사2";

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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "다항식의 덧셈과 뺄셈",
      "다항식의 덧셈·뺄셈"
    ],
    "content": "$(3x^2+kx-4)-(2x^2-3x+1)=ax^2+7x+b$가 $x$에 대한 항등식일 때, $a+b+k$의 값은? (단, $a, b, k$는 실수) (3.5점)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "좌변을 정리하면 $(3-2)x^2+(k+3)x+(-4-1)=x^2+(k+3)x-5$\n우변 $ax^2+7x+b$와 계수를 비교하면 $a=1$, $k+3=7\\implies k=4$, $b=-5$\n따라서 $a+b+k=1+(-5)+4=0$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 뺄셈과 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리 후 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 뺄셈 결과와 우변의 계수를 비교하여 미정계수 $a, b, k$를 동시에 구하는 기본 연산 문항이다.",
    "level": "하",
    "primaryMethod": "좌변을 전개해 $x^2+(k+3)x-5$로 정리한 뒤 우변 $ax^2+7x+b$와 계수를 비교한다.",
    "decisiveStep": "$a=1, k=4, b=-5$를 구하여 $a+b+k=0$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "좌변을 전개해 $x^2+(k+3)x-5$로 정리한 뒤 우변 $ax^2+7x+b$와 계수를 비교한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b+k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "우변 $ax^2+7x+b$와 계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "동류항 정리 후 양변의 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$a, b, k$는 실수"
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "사칙연산"
    ],
    "content": "$(\\sqrt{-4}\\times\\sqrt{9})-\\left(\\dfrac{\\sqrt{75}}{\\sqrt{-3}}\\right)+(\\sqrt{-2}\\times\\sqrt{-8})\\times i$의 값은? (단, $i=\\sqrt{-1}$) (4.0점)",
    "choices": [
      "$7i$",
      "$9i$",
      "$11i$",
      "$13i$",
      "$15i$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{-4}\\times\\sqrt{9}=2i\\times 3=6i$\n$\\dfrac{\\sqrt{75}}{\\sqrt{-3}}=-\\sqrt{\\dfrac{75}{-3}}=-\\sqrt{-25}=-5i$\n$\\sqrt{-2}\\times\\sqrt{-8}=-\\sqrt{16}=-4$\n따라서 준 식$=6i-(-5i)+(-4)\\times i=7i$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 사칙연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 변환 및 부호 규칙 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근의 곱셈과 나눗셈 부호 규칙을 정확히 적용해 복소수를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 근호 안의 음수를 $i$로 꺼내어 $\\sqrt{-4}\\sqrt{9}=6i$, $\\frac{\\sqrt{75}}{\\sqrt{-3}}=-5i$, $\\sqrt{-2}\\sqrt{-8}=-4$를 계산한다.",
    "decisiveStep": "$6i-(-5i)+(-4i)=7i$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "각 근호 안의 음수를 $i$로 꺼내어 $\\sqrt{-4}\\sqrt{9}=6i$, $\\frac{\\sqrt{75}}{\\sqrt{-3}}=-5i$, $\\sqrt{-2}\\sqrt{-8}=-4$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "의 값은?"
          }
        ],
        "method": [
          {
            "term": "허수",
            "src": "solution",
            "quote": "$\\sqrt{-4}\\times\\sqrt{9}=2i\\times 3=6i$",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근을 허수단위 i로 표현해 계산함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$(\\sqrt{-4}\\times\\sqrt{9})-\\left(\\dfrac{\\sqrt{75}}{\\sqrt{-3}}\\right)+(\\sqrt{-2}\\times\\sqrt{-8})\\times i$"
          }
        ],
        "condition": []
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "이차방정식 $2x^2-6x+k=0$의 두 근을 $\\alpha, \\beta$라 할 때, $(\\alpha-\\beta)^2=17$을 만족시키는 상수 $k$의 값은? (3.8점)",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=\\dfrac{k}{2}$\n$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=3^2-4\\cdot\\dfrac{k}{2}=9-2k$\n$9-2k=17$이므로 $-2k=8\\implies k=-4$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 변형 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 차의 제곱 $(\\alpha-\\beta)^2$ 값이 주어졌을 때 근과 계수의 관계로 상수항 계수를 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=3$, $\\alpha\\beta=\\frac{k}{2}$를 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=17$에 대입한다.",
    "decisiveStep": "$9-2k=17$에서 $k=-4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=3$, $\\alpha\\beta=\\frac{k}{2}$를 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=17$에 대입한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "만족시키는 상수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=\\dfrac{k}{2}$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2-6x+k=0$의 두 근"
          }
        ],
        "condition": []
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "$x$에 대한 이차함수 $y=x^2-6x+2k-3$의 그래프가 $x$축과 서로 다른 두 점에서 만나도록 하는 자연수 $k$의 최댓값은? (3.8점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "그래프가 $x$축과 서로 다른 두 점에서 만나므로 이차방정식 $x^2-6x+2k-3=0$의 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(-3)^2-(2k-3)=12-2k>0\\implies k<6$\n따라서 자연수 $k$의 최댓값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 x축의 교점 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프가 $x$축과 서로 다른 두 점에서 만날 조건($D>0$)으로부터 자연수 $k$의 최댓값을 구한다.",
    "level": "중",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=9-(2k-3)>0$을 풀어 $k<6$을 구한다.",
    "decisiveStep": "$k<6$을 만족하는 자연수 $k$의 최댓값 $5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "짝수 판별식 $\\frac{D}{4}=9-(2k-3)>0$을 풀어 $k<6$을 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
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
            "quote": "판별식 $D$에 대하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-6x+2k-3$의 그래프"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $k$의 최댓값은?"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_중간_고1_유사3/q04-solution.svg",
    "solutionImageAlt": "k=5일 때 꼭짓점이 x축 아래라 포물선은 축과 두 점에서 만난다. k=6일 때 꼭짓점이 축 위에 놓여 접점 하나만 생긴다.",
    "solutionImageCaption": "두 교점에서 접점 하나로 바뀌는 경계"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "접선 조건"
    ],
    "content": "이차함수 $y=x^2-2x+1$의 그래프와 직선 $y=mx-3$이 한 점에서 만나도록 하는 모든 실수 $m$의 값의 곱은? (4.0점)",
    "choices": [
      "$-20$",
      "$-18$",
      "$-16$",
      "$-14$",
      "$-12$"
    ],
    "answer": "⑤",
    "solution": "$x^2-2x+1=mx-3\\implies x^2-(m+2)x+4=0$\n한 점에서 만나므로 판별식 $D=(m+2)^2-16=0$\n$m+2=\\pm 4$이므로 $m=2$ 또는 $m=-6$\n따라서 모든 실수 $m$의 값의 곱은 $2\\times(-6)=-12$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 접선 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 $D=0$ 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선 $y=mx-3$이 접할 조건으로부터 기울기 $m$에 대한 이차방정식을 세워 모든 $m$의 곱을 구한다.",
    "level": "중",
    "primaryMethod": "$x^2-2x+1=mx-3$의 판별식 $D=(m+2)^2-16=0$을 푼다.",
    "decisiveStep": "$m=2$ 또는 $m=-6$을 구하여 곱 $-12$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-2x+1=mx-3$의 판별식 $D=(m+2)^2-16=0$을 푼다."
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
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $m$의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(m+2)^2-16=0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2x+1$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=mx-3$"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "한 점에서 만나도록"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_중간_고1_유사3/q05-solution.svg",
    "solutionImageAlt": "두 접선 y=2x−3과 y=−6x−3은 (0,−3)을 공통으로 지나고 포물선에 각각 (2,1), (−2,9)에서 접한다.",
    "solutionImageCaption": "같은 점을 지나 서로 다른 곳에서 닿는 두 접선"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "다항식 $2x^4-x^3-8x^2+x+6$을 인수분해하면 $2(x+a)(x+b)(x+c)(x+d)$이다. 이때, $a^2+b^2+c^2+d^2$의 값은? (단, $a, b, c, d$는 실수이다.) (4.2점)",
    "choices": [
      "$\\dfrac{27}{4}$",
      "$\\dfrac{29}{4}$",
      "$\\dfrac{31}{4}$",
      "$\\dfrac{33}{4}$",
      "$\\dfrac{35}{4}$"
    ],
    "answer": "④",
    "solution": "$P(x)=2x^4-x^3-8x^2+x+6$이라 하면 $P(1)=2-1-8+1+6=0$, $P(-1)=2+1-8-1+6=0$\n조립제법을 이용하면 $P(x)=(x-1)(x+1)(2x^2-x-6)=(x-1)(x+1)(x-2)(2x+3)$\n$=2(x-1)(x+1)(x-2)\\left(x+\\dfrac{3}{2}\\right)$\n따라서 $a^2+b^2+c^2+d^2=(-1)^2+1^2+(-2)^2+\\left(\\dfrac{3}{2}\\right)^2=6+\\dfrac{9}{4}=\\dfrac{33}{4}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고차다항식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 조립제법만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식을 인수정리와 조립제법으로 완전히 인수분해한 뒤 각 인수의 상수항 제곱합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1, x=-1$을 대입해 $0$이 됨을 확인하고 조립제법으로 $2(x-1)(x+1)(x-2)\\left(x+\\frac{3}{2}\\right)$로 인수분해한다.",
    "decisiveStep": "$a, b, c, d$가 $-1, 1, -2, \\frac{3}{2}$이므로 제곱합 $\\frac{33}{4}$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x=1, x=-1$을 대입해 $0$이 됨을 확인하고 조립제법으로 $2(x-1)(x+1)(x-2)\\left(x+\\frac{3}{2}\\right)$로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$a^2+b^2+c^2+d^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하면 $2(x+a)(x+b)(x+c)(x+d)$이다."
          },
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 이용하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^4-x^3-8x^2+x+6$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$a, b, c, d$는 실수이다."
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $x^2-4x+1=0$의 두 근을 $\\alpha, \\beta$라 할 때, $x^2$의 계수가 $1$이고 두 수 $\\dfrac{\\beta-1}{\\alpha}, \\dfrac{\\alpha-1}{\\beta}$을 두 근으로 하는 이차방정식을 $x^2+px+q=0$이라 하자. 이때, $p-q$의 값은? (단, $p, q$는 실수이다.) (4.4점)",
    "choices": [
      "$-16$",
      "$-14$",
      "$-12$",
      "$-10$",
      "$-8$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=1$\n두 근의 합은 $\\dfrac{\\beta-1}{\\alpha}+\\dfrac{\\alpha-1}{\\beta}=\\dfrac{\\alpha^2+\\beta^2-(\\alpha+\\beta)}{\\alpha\\beta}=\\dfrac{(4^2-2)-4}{1}=10$\n두 근의 곱은 $\\dfrac{(\\alpha-1)(\\beta-1)}{\\alpha\\beta}=\\dfrac{\\alpha\\beta-(\\alpha+\\beta)+1}{\\alpha\\beta}=\\dfrac{1-4+1}{1}=-2$\n따라서 $p=-10$, $q=-2$이므로 $p-q=-10-(-2)=-8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 이차방정식 구성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분수식 통분과 대칭식 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계를 이용해 분수 형태의 변형된 두 근을 갖는 이차방정식의 계수 차 $p-q$를 구한다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=4, \\alpha\\beta=1$로부터 $\\frac{\\beta-1}{\\alpha}+\\frac{\\alpha-1}{\\beta}=10$과 곱 $-2$를 구해 $p=-10, q=-2$를 얻는다.",
    "decisiveStep": "$p-q=-10-(-2)=-8$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha+\\beta=4, \\alpha\\beta=1$로부터 $\\frac{\\beta-1}{\\alpha}+\\frac{\\alpha-1}{\\beta}=10$과 곱 $-2$를 구해 $p=-10, q=-2$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$p-q$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=1$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+1=0$의 두 근"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$p, q$는 실수이다."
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "최고차항의 계수가 양수인 다항식 $P(x)$가 모든 실수 $x$에 대하여 $4\\{P(x)\\}^2=4P(x)+9x^4-12x^3+10x^2-4x$를 만족시킬 때, $P(2)$의 값은? (4.5점)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$4\\{P(x)\\}^2-4P(x)+1=9x^4-12x^3+10x^2-4x+1$\n좌변은 $\\{2P(x)-1\\}^2$이고, 우변을 인수분해하면 $(3x^2-2x+1)^2$이다.\n$P(x)$의 최고차항의 계수가 양수이므로 $2P(x)-1=3x^2-2x+1\\implies P(x)=\\dfrac{3}{2}x^2-x+1$\n따라서 $P(2)=\\dfrac{3}{2}(4)-2+1=5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 완전제곱 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 완전제곱식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 $P(x)$에 관한 이차 항등식을 완전제곱식 $(2P(x)-1)^2=(3x^2-2x+1)^2$으로 변형해 $P(x)$를 결정한다.",
    "level": "중",
    "primaryMethod": "양변에 $1$을 더해 $(2P(x)-1)^2=(3x^2-2x+1)^2$을 만들고 최고차항 계수 양수 조건을 적용한다.",
    "decisiveStep": "$P(x)=\\frac{3}{2}x^2-x+1$을 얻어 $P(2)=5$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "양변에 $1$을 더해 $(2P(x)-1)^2=(3x^2-2x+1)^2$을 만들고 최고차항 계수 양수 조건을 적용한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$P(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "좌변은 $\\{2P(x)-1\\}^2$이고, 우변을 인수분해하면 $(3x^2-2x+1)^2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "양변에 1을 더해 완전제곱식 등식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 양수인 다항식 $P(x)$"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "최고차항의 계수가 양수인"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "아래의 그림과 같이 직사각형 $ABCD$의 두 꼭짓점 $A, B$는 이차함수 $y=-x^2+6$의 그래프 위에 있고, 두 꼭짓점 $C, D$는 이차함수 $y=\\dfrac{1}{2}x^2-6$의 그래프 위에 있다. 이때 직사각형 $ABCD$의 둘레의 길이의 최댓값은? (단, 점 $A$는 제$1$사분면, 점 $D$는 제$4$사분면 위의 점이고, 변 $AB$는 $x$축과 평행하다.) (4.5점)",
    "choices": [
      "$\\dfrac{70}{3}$",
      "$\\dfrac{73}{3}$",
      "$\\dfrac{76}{3}$",
      "$\\dfrac{79}{3}$",
      "$\\dfrac{82}{3}$"
    ],
    "answer": "③",
    "solution": "점 $A$의 $x$좌표를 $t$ ($t>0$)라 하면 $A(t,-t^2+6)$이고 $D\\left(t,\\dfrac12t^2-6\\right)$이다.\n$A$가 제1사분면에 있으므로 $-t^2+6>0$, 즉 $0<t<\\sqrt6$이다. 이 범위에서는 $D$도 제4사분면에 있다.\n직사각형의 가로 길이는 $2t$, 세로 길이는 $(-t^2+6)-\\left(\\dfrac{1}{2}t^2-6\\right)=-\\dfrac{3}{2}t^2+12$이므로\n둘레의 길이 $L(t)=2\\left(2t-\\dfrac{3}{2}t^2+12\\right)=-3t^2+4t+24=-3\\left(t-\\dfrac{2}{3}\\right)^2+\\dfrac{76}{3}$\n$t=\\dfrac{2}{3}$은 $0<t<\\sqrt6$에 속하므로 둘레의 길이의 최댓값은 $\\dfrac{76}{3}$이다.\n그림의 가로축은 $r=t/\\sqrt6$이고 열린 구간 $0<r<1$을 나타낸다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "spec": "좌표평면에 위로 볼록한 y=-x^2+6과 아래로 볼록한 y=0.5x^2-6의 두 포물선을 그리고, 1사분면 A, 2사분면 B, 3사분면 C, 4사분면 D를 꼭짓점으로 하는 내접 직사각형 ABCD를 실선으로 작도한다(면 채움 없음)."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-1",
          "0",
          "6"
        ],
        "domain": [
          -3,
          3
        ],
        "viewport": [
          -4,
          4,
          -7,
          7
        ],
        "requiredPoints": [
          {
            "id": "V1",
            "x": 0,
            "y": 6
          },
          {
            "id": "V2",
            "x": 0,
            "y": -6
          }
        ],
        "overlays": [
          {
            "kind": "polynomial",
            "coefficients": [
              "0.5",
              "0",
              "-6"
            ]
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "두 포물선 y=-x^2+6과 y=0.5x^2-6 사이에 내접하는 직사각형의 둘레는 t=2/3일 때 최대이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수 사이에 내접하는 직사각형의 둘레 길이를 한 변의 좌표 $t$에 대한 이차함수로 나타내 최댓값을 구한다.",
    "level": "중",
    "primaryMethod": "점 $A(t, -t^2+6)$과 $D(t, \\frac{1}{2}t^2-6)$으로 둘레 $L(t)=-3t^2+4t+24$를 세워 꼭짓점 값을 구한다.",
    "decisiveStep": "$t=\\frac{2}{3}$일 때 최댓값 $\\frac{76}{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "점 $A(t, -t^2+6)$과 $D(t, \\frac{1}{2}t^2-6)$으로 둘레 $L(t)=-3t^2+4t+24$를 세워 꼭짓점 값을 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "둘레의 길이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$L(t)=2\\left(2t-\\dfrac{3}{2}t^2+12\\right)=-3t^2+4t+24=-3\\left(t-\\dfrac{2}{3}\\right)^2+\\dfrac{76}{3}$",
            "evidenceType": "IMPLIED",
            "justification": "둘레 함수를 완전제곱식으로 변형해 최댓값을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+6$의 그래프"
          },
          {
            "term": "사각형",
            "src": "stem",
            "quote": "직사각형 $ABCD$의"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_팔마고_1학기_중간_고1_유사3/q09-problem.svg",
    "imageAlt": "위쪽 포물선에 A, B가 놓이고 아래쪽 포물선에 C, D가 놓인다. 오른쪽 위가 A, 오른쪽 아래가 D이다. 직사각형 크기와 좌표는 표시하지 않은 예시이다.",
    "solutionImage": "assets/images/26_팔마고_1학기_중간_고1_유사3/q09-solution.svg",
    "solutionImageAlt": "A의 x좌표 t는 0과 √6 사이이다. 이를 가로축 r=t/√6, 즉 0<r<1로 표시했다. 꼭짓점 r=√6/9는 t=2/3에 해당하고 둘레 L은 여기서 최대이다.",
    "solutionImageCaption": "직사각형의 둘레 함수와 꼭짓점"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "치환형"
    ],
    "content": "사차방정식 $(x^2-2x)(x^2-2x-5)-24=0$의 서로 다른 두 실근을 $\\alpha, \\beta$라 할 때, $\\alpha^2+\\beta^2$의 값은? (4.4점)",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "④",
    "solution": "$t=x^2-2x$라 하면 $t(t-5)-24=t^2-5t-24=(t-8)(t+3)=0\\implies t=8$ 또는 $t=-3$\n(i) $x^2-2x=8\\implies x^2-2x-8=(x-4)(x+2)=0$에서 $x=-2$ 또는 $x=4$ (서로 다른 두 실근)\n(ii) $x^2-2x=-3\\implies x^2-2x+3=0$에서 $\\dfrac{D}{4}=1-3=-2<0$ (허근)\n따라서 $\\alpha^2+\\beta^2=(-2)^2+4^2=20$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환형 사차방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 인수분해와 판별식 확인만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통 부분 $x^2-2x$를 치환해 사차방정식을 푼 뒤 실근 판별식으로 실근만 골라 제곱합을 구한다.",
    "level": "중",
    "primaryMethod": "$t=x^2-2x$로 치환하여 $t=8, -3$을 얻고, 실근을 갖는 $x^2-2x-8=0$의 두 근 $-2, 4$를 구한다.",
    "decisiveStep": "$(-2)^2+4^2=20$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "$t=x^2-2x$로 치환하여 $t=8, -3$을 얻고, 실근을 갖는 $x^2-2x-8=0$의 두 근 $-2, 4$를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q10",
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
            "quote": "$t=x^2-2x$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통 부분을 치환하여 이차방정식으로 변환함"
          }
        ],
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $(x^2-2x)(x^2-2x-5)-24=0$"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 $\\alpha, \\beta$라 할 때"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈",
      "몫과 나머지"
    ],
    "content": "다항식 $f(x)$를 $x^4-x^3+2x+5$로 나누었을 때의 나머지는 $2x^3-x^2+3x-1$이고, $x^2-2x+1$로 나누었을 때의 몫은 $x^3+3x^2+5x+8$이다. 이때, $f(1)$의 값은? (4.7점)",
    "choices": [
      "$21$",
      "$24$",
      "$27$",
      "$30$",
      "$33$"
    ],
    "answer": "②",
    "solution": "$f(x)$를 이차식 $x^2-2x+1$로 나눈 몫이 삼차식 $x^3+3x^2+5x+8$이므로 $f(x)$는 최고차항의 계수가 $1$인 오차다항식이고, $x^4$항의 계수는 $3-2=1$이다.\n따라서 $f(x)$를 $x^4-x^3+2x+5$로 나눈 몫은 $x+b$ 꼴이므로\n$f(x)=(x^4-x^3+2x+5)(x+b)+2x^3-x^2+3x-1$\n$x^4$항의 계수를 비교하면 $b-1=1\\implies b=2$\n그러므로 $f(1)=(1-1+2+5)(1+2)+(2-1+3-1)=7\\times 3+3=24$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈 차수와 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 및 차하위항 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차식으로 나눈 나머지와 이차식으로 나눈 몫의 차수·계수 비교를 통해 $5$차 다항식 $f(x)$의 일차식 몫을 결정한다.",
    "level": "중",
    "primaryMethod": "두 나눗셈 식에서 $f(x)$가 $5$차식임을 파악해 $x^4-x^3+2x+5$로 나눈 몫 $x+b$의 $b$를 $x^4$항 계수 비교로 구한다.",
    "decisiveStep": "$b-1=1$에서 $b=2$를 구하여 $f(1)=24$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "두 나눗셈 식에서 $f(x)$가 $5$차식임을 파악해 $x^4-x^3+2x+5$로 나눈 몫 $x+b$의 $b$를 $x^4$항 계수 비교로 구한다."
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "나누었을 때의 몫은 $x^3+3x^2+5x+8$이다."
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$x^4$항의 계수를 비교하면 $b-1=1\\implies b=2$",
            "evidenceType": "IMPLIED",
            "justification": "두 항등식의 x^4항 계수를 비교해 몫을 결정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x^4-x^3+2x+5$로 나누었을 때의 나머지"
          }
        ],
        "condition": []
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
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "두 다항식 $f(x), g(x)$가 다음 조건을 만족시킨다.<div class=\"question-table-wrap\"><table class=\"question-table\"><tr><td style=\"text-align:left;\">(가) 모든 실수 $x$에 대하여 $f(x)=(x+2)g(x)$이다.</td></tr><tr><td style=\"text-align:left;\">(나) 다항식 $f(x)g(x)$를 $2x+3$으로 나누었을 때의 나머지는 $8$이다.</td></tr></table></div>다항식 $(4x^2+1)f(2x-1)$을 $4x+1$로 나누었을 때의 나머지의 최댓값은? (4.7점)",
    "choices": [
      "$\\dfrac{5}{2}$",
      "$\\dfrac{7}{2}$",
      "$\\dfrac{9}{2}$",
      "$\\dfrac{11}{2}$",
      "$\\dfrac{13}{2}$"
    ],
    "answer": "①",
    "solution": "조건 (나)에서 $f\\left(-\\dfrac{3}{2}\\right)g\\left(-\\dfrac{3}{2}\\right)=8$\n조건 (가)에 $x=-\\dfrac{3}{2}$을 대입하면 $f\\left(-\\dfrac{3}{2}\\right)=\\dfrac{1}{2}g\\left(-\\dfrac{3}{2}\\right)$이므로\n$\\dfrac{1}{2}\\left\\{g\\left(-\\dfrac{3}{2}\\right)\\right\\}^2=8\\implies g\\left(-\\dfrac{3}{2}\\right)=\\pm 4$\n따라서 $f\\left(-\\dfrac{3}{2}\\right)=\\pm 2$\n$(4x^2+1)f(2x-1)$을 $4x+1$로 나눈 나머지는 $x=-\\dfrac{1}{4}$을 대입한 값과 같으므로\n$\\left(4\\cdot\\dfrac{1}{16}+1\\right)f\\left(-\\dfrac{3}{2}\\right)=\\dfrac{5}{4}f\\left(-\\dfrac{3}{2}\\right)=\\pm\\dfrac{5}{2}$\n그러므로 구하는 나머지의 최댓값은 $\\dfrac{5}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성된 다항식의 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 수치대입 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 $f(x)=(x+2)g(x)$와 나머지정리를 결합해 부호가 두 가지 가능한 $f\\left(-\\frac{3}{2}\\right)$의 최댓값을 구한다.",
    "level": "상",
    "primaryMethod": "$2x+3=0$의 근 $x=-\\frac{3}{2}$에서 $g\\left(-\\frac{3}{2}\\right)=\\pm 4$임을 구하고 $4x+1=0$의 근 $x=-\\frac{1}{4}$을 대입한다.",
    "decisiveStep": "$f\\left(-\\frac{3}{2}\\right)=\\pm 2$로부터 구하는 나머지의 최댓값 $\\frac{5}{2}$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$2x+3=0$의 근 $x=-\\frac{3}{2}$에서 $g\\left(-\\frac{3}{2}\\right)=\\pm 4$임을 구하고 $4x+1=0$의 근 $x=-\\frac{1}{4}$을 대입한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "나머지의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$x=-\\dfrac{1}{4}$을 대입한 값과 같으므로",
            "evidenceType": "IMPLIED",
            "justification": "일차식으로 나눈 나머지를 수치대입으로 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $f(x), g(x)$가"
          }
        ],
        "condition": []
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "여러 가지 방정식 > 연립방정식",
    "tags": [
      "여러 가지 방정식",
      "연립방정식",
      "이차식이 포함된 연립방정식"
    ],
    "content": "길이가 $60\\text{cm}$인 철사를 남김없이 잘라서 한 변의 길이가 각각 $a\\text{cm}$, $b\\text{cm}$ ($a>b$)인 두 개의 정사각형을 만들었다. 이 두 정사각형의 넓이의 합이 $125\\text{cm}^2$일 때, 두 정사각형의 넓이의 차는 몇 $\\text{cm}^2$인가? (단, 철사의 굵기는 무시한다.) (4.7점)",
    "choices": [
      "$75$",
      "$80$",
      "$85$",
      "$90$",
      "$95$"
    ],
    "answer": "①",
    "solution": "$4a+4b=60\\implies a+b=15$이고 $a^2+b^2=125$\n$2ab=(a+b)^2-(a^2+b^2)=225-125=100\\implies ab=50$\n$a>b$이므로 $a, b$는 $t^2-15t+50=(t-10)(t-5)=0$의 두 근에서 $a=10, b=5$\n따라서 두 정사각형의 넓이의 차는 $a^2-b^2=10^2-5^2=75$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정사각형 둘레·넓이 문장제 연립방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레 합과 넓이 합으로 연립방정식을 세워 두 정사각형의 한 변의 길이를 구한 뒤 넓이의 차를 계산한다.",
    "level": "중",
    "primaryMethod": "$a+b=15$, $a^2+b^2=125$에서 $ab=50$을 구해 $a=10, b=5$를 얻는다.",
    "decisiveStep": "$a^2-b^2=100-25=75$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "$a+b=15$, $a^2+b^2=125$에서 $ab=50$을 구해 $a=10, b=5$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "두 정사각형의 넓이의 차는"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "$a, b$는 $t^2-15t+50=(t-10)(t-5)=0$의 두 근",
            "evidenceType": "IMPLIED",
            "justification": "합과 곱으로부터 이차방정식을 세워 두 변을 구함"
          }
        ],
        "given": [
          {
            "term": "정사각형",
            "src": "stem",
            "quote": "두 개의 정사각형을 만들었다."
          }
        ],
        "condition": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "길이가 $60\\text{cm}$인 철사를"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_중간_고1_유사3/q13-solution.svg",
    "solutionImageAlt": "한 변 10인 정사각형의 모서리에 한 변 5인 작은 정사각형을 놓았다. ㄴ 모양으로 남은 부분이 두 정사각형 넓이의 차이다.",
    "solutionImageCaption": "큰 정사각형에서 작은 정사각형을 뺀 넓이"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "이차방정식",
      "복소수 근",
      "허근"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, $\\omega+2\\omega^2+3\\omega^3+4\\omega^4+\\cdots+12\\omega^{12}=a+b\\omega$를 만족시키는 두 실수 $a, b$에 대하여 $a-b$의 값은? (4.7점)",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": "②",
    "solution": "$\\omega^3=1$이고 $\\omega^2+\\omega+1=0$이므로 $\\omega^2=-\\omega-1$이다.\n$k=0, 1, 2, 3$에 대하여 연속한 세 항의 합은\n$(3k+1)\\omega+(3k+2)\\omega^2+(3k+3)=(3k+1)\\omega+(3k+2)(-\\omega-1)+(3k+3)=1-\\omega$\n따라서 전체 $12$개 항의 합은 $4(1-\\omega)=4-4\\omega$\n$a, b$가 실수이고 $\\omega$가 허수이므로 $a=4, b=-4$\n그러므로 $a-b=4-(-4)=8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허근 $\\omega$의 주기성과 수열 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3개 항 묶음 합 규칙 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=1$의 허근 $\\omega$의 주기 $3$과 $\\omega^2+\\omega+1=0$을 이용해 $12$개 항의 규칙적인 묶음 합을 계산한다.",
    "level": "상",
    "primaryMethod": "$\\omega^3=1$과 $\\omega^2=-\\omega-1$을 대입해 연속한 $3$개 항의 합이 모두 $1-\\omega$로 같음을 보인다.",
    "decisiveStep": "$4(1-\\omega)=4-4\\omega$에서 $a=4, b=-4$를 얻어 $a-b=8$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$\\omega^3=1$과 $\\omega^2=-\\omega-1$을 대입해 연속한 $3$개 항의 합이 모두 $1-\\omega$로 같음을 보인다."
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q14",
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
            "term": "허근",
            "src": "stem",
            "quote": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "연속한 세 항의 합은",
            "evidenceType": "IMPLIED",
            "justification": "w^3=1의 3주기성을 이용해 3항씩 묶음"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3=1$"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "최고차항의 계수가 음수인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(4)$의 값은? (4.6점)<div class=\"question-table-wrap\"><table class=\"question-table\"><tr><td style=\"text-align:left;\">(가) 함수 $y=f(x)$의 그래프와 직선 $y=5$가 만나는 두 점의 $x$좌표는 각각 $-1, 3$이다.</td></tr><tr><td style=\"text-align:left;\">(나) $-2 \\le x \\le 2$에서 이차함수 $f(x)$의 최솟값은 $-10$이다.</td></tr></table></div>",
    "choices": [
      "$-14$",
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$"
    ],
    "answer": "③",
    "solution": "조건 (가)에 의하여 $f(x)-5=a(x+1)(x-3)$ ($a<0$)이라 둘 수 있다.\n축의 방정식이 $x=1$이고 $a<0$이므로 $-2\\le x\\le 2$에서 최솟값은 축에서 가장 먼 $x=-2$일 때 갖는다.\n$f(-2)=a(-1)(-5)+5=5a+5=-10\\implies a=-3$ ($a<0$ 성립)\n따라서 $f(x)=-3(x+1)(x-3)+5$이므로 $f(4)=-3(5)(1)+5=-10$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 대칭성과 구간 최솟값 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-3",
          "6",
          "14"
        ],
        "domain": [
          -2,
          4
        ],
        "viewport": [
          -3,
          5,
          -14,
          20
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            -2,
            2
          ]
        },
        "requiredPoints": [
          {
            "id": "A",
            "x": -1,
            "y": 5
          },
          {
            "id": "B",
            "x": 3,
            "y": 5
          },
          {
            "id": "M",
            "x": -2,
            "y": -10
          }
        ],
        "overlays": [
          {
            "kind": "line",
            "coefficients": [
              "0",
              "5"
            ],
            "label": "y=5"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "f(x)=-3(x+1)(x-3)+5일 때 [-2, 2]에서 x=-2일 때 최솟값 -10을 갖는다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=5$와의 교점으로 위로 볼록한 이차함수를 인수분해 형태로 세우고 구간 최솟값으로 계수 $a$를 결정한다.",
    "level": "상",
    "primaryMethod": "$f(x)=a(x+1)(x-3)+5$ ($a<0$)로 두고 구간 $[-2, 2]$에서 최솟값 $f(-2)=-10$을 대입한다.",
    "decisiveStep": "$5a+5=-10$에서 $a=-3$을 구해 $f(4)=-10$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=a(x+1)(x-3)+5$ ($a<0$)로 두고 구간 $[-2, 2]$에서 최솟값 $f(-2)=-10$을 대입한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NEGATIVE",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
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
            "quote": "$f(x)-5=a(x+1)(x-3)$ ($a<0$)이라 둘 수 있다.",
            "evidenceType": "IMPLIED",
            "justification": "직선 y=5와의 교점 좌표를 인수로 표현함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "최고차항의 계수가 음수인 이차함수 $f(x)$"
          }
        ],
        "condition": [
          {
            "term": "음수",
            "src": "stem",
            "quote": "최고차항의 계수가 음수인"
          },
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$-2 \\le x \\le 2$에서"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_중간_고1_유사3/q15-solution.svg",
    "solutionImageAlt": "y=5와의 교점은 x=−1,3이며 그 중점 x=1이 대칭축이다. 제한 구간에서 축에서 더 먼 왼쪽 끝 x=−2와 축의 반대쪽에 있는 x=4의 높이는 같다.",
    "solutionImageCaption": "제한 구간의 최솟값과 좌우 대칭"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "$\\left\\{\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^m+i^n\\right\\}^2=-2i$를 만족시키는 $90$ 이하의 두 자연수 $m, n$에 대하여 $m+n$의 최댓값은? (단, $i=\\sqrt{-1}$) (4.8점)",
    "choices": [
      "$178$",
      "$180$",
      "$182$",
      "$184$",
      "$186$"
    ],
    "answer": "②",
    "solution": "$w=\\dfrac{1+i}{\\sqrt{2}}$라 하면 $w^2=i, w^8=1$이고, $(1-i)^2=-2i$이므로\n$w^m+i^n=1-i$ 또는 $w^m+i^n=-1+i$이다.\n$i^n\\in\\{1, i, -1, -i\\}$이므로 $w^m\\in\\{1, i, -1, -i\\}$여야 하고, 이를 만족시키는 경우를 분류하면\n(i) $w^m+i^n=1-i$: $(w^m, i^n)=(1, -i)$ 또는 $(-i, 1)$이므로 $m=88, n=87$ ($m+n=175$) 또는 $m=86, n=88$ ($m+n=174$)\n(ii) $w^m+i^n=-1+i$: $(w^m, i^n)=(-1, i)$ 또는 $(i, -1)$이므로 $m=84, n=89$ ($m+n=173$) 또는 $m=90, n=90$ ($m+n=180$)\n따라서 $m+n$의 최댓값은 $180$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱 주기 조합 최대화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "가능한 4가지 주기 조합 전수 비교만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱이 $-2i$인 두 복소수 합의 조건을 만족하는 $m, n$의 주기 조합을 모두 찾아 $m+n$의 최댓값을 구한다.",
    "level": "상",
    "primaryMethod": "$\\left(\\frac{1+i}{\\sqrt{2}}\\right)^m+i^n=\\pm(1-i)$임을 밝히고 $m\\equiv 2\\pmod 8, n\\equiv 2\\pmod 4$일 때 최대임을 확인한다.",
    "decisiveStep": "$90$ 이하에서 $m=90, n=90$이 가능하므로 최댓값 $180$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$\\left(\\frac{1+i}{\\sqrt{2}}\\right)^m+i^n=\\pm(1-i)$임을 밝히고 $m\\equiv 2\\pmod 8, n\\equiv 2\\pmod 4$일 때 최대임을 확인한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$m+n$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$w^2=i, w^8=1$이고",
            "evidenceType": "IMPLIED",
            "justification": "8주기와 4주기의 조합으로 m, n의 최댓값을 찾음"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$\\left\\{\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^m+i^n\\right\\}^2=-2i$"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$90$ 이하의 두 자연수 $m, n$에 대하여"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "계수가 각각 실수인 삼차다항식 $P(x)$와 일차다항식 $Q(x)$가 다음 조건을 만족시킬 때, $\\dfrac{P(0)\\times Q(2)}{a}$의 값은? (4.9점)<br>(가) $P(x)Q(x)$는 $(x^2-2x+2)(x-1)$로 나누어떨어진다.<br>(나) 모든 실수 $x$에 대하여 $x^3+x^2+ax-a+7=P(x)+\\{Q(x)\\}^2$이다.<br>(다) $Q(0)>0, Q(3)>0, P(0)<0, P(1)=0$",
    "choices": [
      "$-\\dfrac{9}{4}$",
      "$-\\dfrac{7}{4}$",
      "$-\\dfrac{3}{2}$",
      "$-\\dfrac{11}{8}$",
      "$-\\dfrac{5}{4}$"
    ],
    "answer": "⑤",
    "solution": "조건 (나)에서 $P(x)$는 삼차항의 계수가 $1$인 삼차다항식이고, 조건 (가), (다)에서 $P(1)=0$이며 $Q(x)$는 일차식이므로 $x^2-2x+2$의 인수는 $P(x)$가 가져야 한다.\n따라서 $P(x)=(x-1)(x^2-2x+2)=x^3-3x^2+4x-2$ ($P(0)=-2<0$ 성립)\n조건 (나)에 대입하면 $\\{Q(x)\\}^2=(x^3+x^2+ax-a+7)-(x^3-3x^2+4x-2)=4x^2+(a-4)x+(9-a)$\n우변이 완전제곱식이므로 판별식 $D=(a-4)^2-16(9-a)=a^2+8a-128=(a-8)(a+16)=0$\n(i) $a=-16$이면 $\\{Q(x)\\}^2=(2x-5)^2$이고 $Q(0)>0$에서 $Q(x)=-2x+5$인데, $Q(3)=-1<0$이므로 모순이다.\n(ii) $a=8$이면 $\\{Q(x)\\}^2=(2x+1)^2$이고 $Q(0)>0$에서 $Q(x)=2x+1$이며 $Q(3)=7>0$으로 성립한다.\n따라서 $\\dfrac{P(0)\\times Q(2)}{a}=\\dfrac{(-2)\\times 5}{8}=-\\dfrac{5}{4}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 항등식과 인수 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 판별식과 부호 판별만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 인수 조건과 완전제곱식 항등식, 부호 조건을 연쇄적으로 결합해 $P(x), Q(x), a$를 유일하게 결정한다.",
    "level": "상",
    "primaryMethod": "$P(x)=(x-1)(x^2-2x+2)$를 확정한 뒤 $\\{Q(x)\\}^2=4x^2+(a-4)x+(9-a)$의 판별식 조건과 부호 조건을 적용한다.",
    "decisiveStep": "$a=8$, $Q(x)=2x+1$만 조건 (다)를 모두 만족하므로 $\\frac{-2\\times 5}{8}=-\\frac{5}{4}$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$P(x)=(x-1)(x^2-2x+2)$를 확정한 뒤 $\\{Q(x)\\}^2=4x^2+(a-4)x+(9-a)$의 판별식 조건과 부호 조건을 적용한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLETE_SQUARE",
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{P(0)\\times Q(2)}{a}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$P(x)=(x-1)(x^2-2x+2)=x^3-3x^2+4x-2$",
            "evidenceType": "IMPLIED",
            "justification": "나누어떨어지는 조건과 P(1)=0으로 P(x)를 결정함"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(a-4)^2-16(9-a)=a^2+8a-128=(a-8)(a+16)=0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차다항식 $P(x)$와 일차다항식 $Q(x)$가"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "계수가 각각 실수인"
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
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "치환형"
    ],
    "content": "$x$에 대한 사차방정식 $x^4-(2m+5)x^2+m^2+11=0$이 서로 다른 네 실근 $a, b, c, d$ ($a<b<c<d$)를 갖고 $ac+bd=-12$가 성립할 때, 양수 $m$의 값은? (5.0점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$x^2=t$로 치환한 이차방정식 $t^2-(2m+5)t+m^2+11=0$이 서로 다른 두 양의 실근 $\\alpha, \\beta$ ($0<\\alpha<\\beta$)를 가져야 하므로 네 실근은\n$a=-\\sqrt{\\beta}$, $b=-\\sqrt{\\alpha}$, $c=\\sqrt{\\alpha}$, $d=\\sqrt{\\beta}$이다.\n$ac+bd=-\\sqrt{\\alpha\\beta}-\\sqrt{\\alpha\\beta}=-2\\sqrt{\\alpha\\beta}=-12\\implies\\sqrt{\\alpha\\beta}=6\\implies\\alpha\\beta=36$\n근과 계수의 관계에서 $\\alpha\\beta=m^2+11=36\\implies m^2=25$\n$m>0$이므로 $m=5$이고, 이때 $t^2-15t+36=(t-3)(t-12)=0$은 서로 다른 두 양의 실근 $3, 12$를 가지므로 성립한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차 방정식의 네 실근 대칭성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 대칭 표현과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차 방정식의 네 실근의 대칭 구조($-\\sqrt{\\beta}<-\\sqrt{\\alpha}<\\sqrt{\\alpha}<\\sqrt{\\beta}$)와 $ac+bd=-12$ 조건으로 양수 $m$을 구한다.",
    "level": "상",
    "primaryMethod": "$t=x^2$으로 둔 이차방정식의 두 양의 실근 $\\alpha<\\beta$로 $ac+bd=-2\\sqrt{\\alpha\\beta}=-12$를 세워 $m^2+11=36$을 푼다.",
    "decisiveStep": "$m=5$일 때 $x^4-15x^2+36=0$이 서로 다른 네 실근을 가짐을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "$t=x^2$으로 둔 이차방정식의 두 양의 실근 $\\alpha<\\beta$로 $ac+bd=-2\\sqrt{\\alpha\\beta}=-12$를 세워 $m^2+11=36$을 푼다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서 $\\alpha\\beta=m^2+11=36\\implies m^2=25$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $x^4-(2m+5)x^2+m^2+11=0$"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 네 실근 $a, b, c, d$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_중간_고1_유사3/q18-solution.svg",
    "solutionImageAlt": "m=5에서 네 근은 왼쪽부터 −2√3, −√3, √3, 2√3이다. A와 D, B와 C가 원점 기준 대칭으로 놓인다.",
    "solutionImageCaption": "작은 양의 근과 큰 양의 근의 대칭 배치"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.8,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "[서술형 1] 삼각형 $ABC$의 세 변의 길이 $a, b, c$가 등식 $a^3+a^2b-ab^2-b^3+ac^2+bc^2=0$을 만족시킬 때, 삼각형 $ABC$는 어떤 삼각형인지 풀이과정과 함께 정확하게 쓰시오. (4.8점, 부분점수 있음)",
    "choices": [],
    "answer": "빗변의 길이가 $b$인 직각삼각형($\\angle B=90^\\circ$)",
    "solution": "주어진 식을 인수분해하면\n$a^2(a+b)-b^2(a+b)+c^2(a+b)=(a+b)(a^2-b^2+c^2)=0$\n$a, b, c$는 삼각형의 세 변의 길이이므로 $a+b>0$\n따라서 $a^2-b^2+c^2=0$, 즉 $b^2=a^2+c^2$이므로\n삼각형 $ABC$는 빗변의 길이가 $b$인 직각삼각형($\\angle B=90^\\circ$)이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 활용 삼각형 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 피타고라스 정리 판정만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차 다항식 조건식을 공통인수 $(a+b)$로 묶어 인수분해한 뒤 삼각형의 변 길이 조건으로 삼각형의 종류를 판정한다.",
    "level": "중",
    "primaryMethod": "공통인수 $(a+b)$를 묶어 $(a+b)(a^2-b^2+c^2)=0$으로 인수분해하고 $a+b>0$을 적용한다.",
    "decisiveStep": "$b^2=a^2+c^2$에서 $\\angle B=90^\\circ$인 직각삼각형임을 밝힌다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "공통인수 $(a+b)$를 묶어 $(a+b)(a^2-b^2+c^2)=0$으로 인수분해하고 $a+b>0$을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "삼각형 $ABC$는 빗변의 길이가 $b$인 직각삼각형($\\angle B=90^\\circ$)이다.",
            "evidenceType": "IMPLIED",
            "justification": "인수분해 결과 b^2=a^2+c^2로부터 직각삼각형임을 판정함"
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
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$의 세 변의 길이 $a, b, c$가"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_중간_고1_유사3/q19-solution.svg",
    "solutionImageAlt": "AB는 c, BC는 a, AC는 b이다. B에서 직각이고 AC가 빗변인 대표 직각삼각형이다. 숫자 길이는 표시하지 않았다.",
    "solutionImageCaption": "길이 b가 직각 맞은편에 놓이는 삼각형"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "[서술형 2] 실수 $x, y$에 대하여 $x>y$이고 $x+y=5, xy=2$일 때, 다음 물음에 답하시오. (5.0점, 부분점수 있음)<br>(1) $x-y$의 값을 구하시오.<br>(2) $x^3-y^3$의 값을 구하시오.<br>(3) $x^6-y^6$의 값을 구하시오.",
    "choices": [],
    "answer": "(1) $\\sqrt{17}$ (2) $23\\sqrt{17}$ (3) $2185\\sqrt{17}$",
    "solution": "(1) $(x-y)^2=(x+y)^2-4xy=5^2-4(2)=17$\n$x>y$이므로 $x-y=\\sqrt{17}$\n(2) $x^3-y^3=(x-y)^3+3xy(x-y)=17\\sqrt{17}+6\\sqrt{17}=23\\sqrt{17}$\n(3) $x^3+y^3=(x+y)^3-3xy(x+y)=125-30=95$\n따라서 $x^6-y^6=(x^3-y^3)(x^3+y^3)=23\\sqrt{17}\\times 95=2185\\sqrt{17}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 단계형 서술 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 공식의 순차 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈공식 변형을 단계별로 적용하여 $x-y$, $x^3-y^3$, $x^6-y^6$을 순차적으로 계산하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-y)^2=(x+y)^2-4xy$로 $x-y=\\sqrt{17}$을 구하고 합차공식과 세제곱 공식을 차례로 적용한다.",
    "decisiveStep": "$x^3-y^3=23\\sqrt{17}$, $x^3+y^3=95$를 곱해 $x^6-y^6=2185\\sqrt{17}$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$(x-y)^2=(x+y)^2-4xy$로 $x-y=\\sqrt{17}$을 구하고 합차공식과 세제곱 공식을 차례로 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^6-y^6$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$(x-y)^2=(x+y)^2-4xy=5^2-4(2)=17$",
            "evidenceType": "IMPLIED",
            "justification": "합과 곱에서 차를 구하고 세제곱·여섯제곱 식을 전개함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x, y$에 대하여 $x>y$이고 $x+y=5, xy=2$일 때"
          }
        ],
        "condition": []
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
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "여러 가지 방정식 > 연립방정식",
    "tags": [
      "여러 가지 방정식",
      "연립방정식",
      "이차식이 포함된 연립방정식"
    ],
    "content": "[서술형 3] 연립방정식 $\\begin{cases} x+2y=5 \\\\ x^2+y^2=10 \\end{cases}$의 해를 $x=\\alpha, y=\\beta$라 할 때, 다음 물음에 답하시오. [총 5.0점, 부분점수 있음]<br>(1) $\\alpha, \\beta$의 값을 모두 구하시오. (단, 한 쌍씩 정확하게 쓰시오.) (4.0점)<br>(2) $\\alpha+\\beta$의 최댓값을 구하시오. (1.0점)",
    "choices": [],
    "answer": "(1) $(3, 1)$, $(-1, 3)$ (2) $4$",
    "solution": "(1) $x=5-2y$를 $x^2+y^2=10$에 대입하면\n$(5-2y)^2+y^2=10\\implies 5y^2-20y+15=0\\implies y^2-4y+3=0$\n$(y-1)(y-3)=0$이므로 $y=1$ 또는 $y=3$\n$y=1$일 때 $x=3$, $y=3$일 때 $x=-1$이므로 구하는 해는 $(3, 1)$ 또는 $(-1, 3)$이다.\n(2) $3+1=4$, $-1+3=2$이므로 $\\alpha+\\beta$의 최댓값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차·이차 연립방정식 대입법 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 후 이차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식과 이차식의 연립방정식을 대입법으로 풀어 모든 순서쌍 해를 구한 뒤 합의 최댓값을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x=5-2y$를 $x^2+y^2=10$에 대입해 $y=1, 3$을 구하고 대응하는 $x$값을 찾는다.",
    "decisiveStep": "해 $(3, 1), (-1, 3)$으로부터 $\\alpha+\\beta$의 최댓값 $4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "$x=5-2y$를 $x^2+y^2=10$에 대입해 $y=1, 3$을 구하고 대응하는 $x$값을 찾는다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$\\alpha+\\beta$의 최댓값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases} x+2y=5 \\\\ x^2+y^2=10 \\end{cases}$의 해"
          }
        ],
        "given": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해를 $x=\\alpha, y=\\beta$라 할 때"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_중간_고1_유사3/q21-solution.svg",
    "solutionImageAlt": "원점 중심 반지름 √10인 원과 직선 x+2y=5는 (3,1), (−1,3)에서 만난다.",
    "solutionImageCaption": "직선과 원이 만나는 두 점"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "[서술형 4] 두 이차함수 $f(x)=(x-1)^2$, $g(x)=-(x-1)^2+2$에 대하여 함수 $h(x)$를<br>$h(x)=\\begin{cases} f(x) & (x\\le 0 \\text{ 또는 } x\\ge 2) \\\\ g(x) & (0<x<2) \\end{cases}$<br>라 하자. 직선 $y=mx+2$와 함수 $y=h(x)$의 그래프가 서로 다른 세 점에서 만나도록 하는 실수 $m$의 값의 합을 $S$라 할 때, $100S^2$의 값을 구하시오. (6.0점, 부분점수 있음)",
    "choices": [],
    "answer": "$25$",
    "solution": "직선 $y=mx+2$와 바깥 구간의 그래프가 만나는 점의 $x$좌표는 $F(x)=x^2-(m+2)x-1=0$의 근이다.\n두 근의 곱이 $-1$이므로 음근은 항상 $x\\le0$에 하나 있다.\n양근이 $x\\ge2$에 있으려면 $F(2)=-2m-1\\le0$이어야 하므로 $m\\ge-\\dfrac12$이다.\n안쪽 구간에서는 $G(x)=x^2+(m-2)x+1=0$의 근 가운데 $0<x<2$에 속하는 것을 센다.\n$m<0$이면 서로 다른 두 양근의 곱이 $1$이므로 작은 근은 $(0,1)$에 있다. 큰 근은 $G(2)=2m+1>0$일 때만 $2$보다 작다.\n$m=0$이면 $x=1$에서 접하므로 안쪽 교점은 하나이다. $m>0$에서는 두 양근이 존재할 수 없다. 두 양근의 곱이 $1$이면 합이 $2$ 이상인데, 합 $2-m$이 $2$보다 작기 때문이다.\n따라서 교점이 정확히 세 점인 경우는 양근이 경계 $x=2$에 놓이는 $m=-\\dfrac12$와 안쪽에서 접하는 $m=0$뿐이다.\n따라서 조건을 만족하는 $m$은 $0, -\\dfrac{1}{2}$이고 $S=-\\dfrac12$이므로 $100S^2=25$이다.",
    "questionPlan": {
      "capability": "piecewise-polynomial-spike-v1",
      "graphPlan": {
        "pieces": [
          {
            "domain": [
              -2,
              0
            ],
            "coefficients": [
              "1",
              "-2",
              "1"
            ]
          },
          {
            "domain": [
              0,
              2
            ],
            "coefficients": [
              "-1",
              "2",
              "1"
            ]
          },
          {
            "domain": [
              2,
              4
            ],
            "coefficients": [
              "1",
              "-2",
              "1"
            ]
          }
        ],
        "viewport": [
          -2,
          4,
          -1,
          6
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": 0,
            "y": 1
          },
          {
            "id": "B",
            "x": 2,
            "y": 1
          },
          {
            "id": "V",
            "x": 1,
            "y": 2
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "구간별 이차함수 y=h(x)의 그래프"
    },
    "solutionPlan": {
      "capability": "piecewise-polynomial-spike-v1",
      "graphPlan": {
        "pieces": [
          {
            "domain": [
              -2,
              0
            ],
            "coefficients": [
              "1",
              "-2",
              "1"
            ]
          },
          {
            "domain": [
              0,
              2
            ],
            "coefficients": [
              "-1",
              "2",
              "1"
            ]
          },
          {
            "domain": [
              2,
              4
            ],
            "coefficients": [
              "1",
              "-2",
              "1"
            ]
          }
        ],
        "viewport": [
          -2,
          4,
          -1,
          6
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": 0,
            "y": 1
          },
          {
            "id": "B",
            "x": 2,
            "y": 1
          },
          {
            "id": "V",
            "x": 1,
            "y": 2
          }
        ],
        "overlays": [
          {
            "kind": "line",
            "coefficients": [
              "0",
              "2"
            ],
            "label": "m=0"
          },
          {
            "kind": "line",
            "coefficients": [
              "-0.5",
              "2"
            ],
            "label": "m=-1/2"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "m=0(접선)과 m=-1/2(경계점 통과)일 때 교점이 서로 다른 3개가 된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 이차함수 $h(x)$와 회전하는 직선 $y=mx+2$가 서로 다른 세 점에서 만나는 모든 기울기 $m$(접선과 경계점 통과)을 찾는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "직선 $y=mx+2$가 $g(x)$에 접할 때($m=0, 4$)와 경계점 $(2, 1)$을 지날 때($m=-\\frac{1}{2}$)의 각 구간 교점 개수를 엄밀히 확인한다.",
    "decisiveStep": "$m=0$과 $m=-\\frac{1}{2}$일 때만 교점이 $3$개이므로 $S=-\\frac{1}{2}$, $100S^2=25$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "직선 $y=mx+2$가 $g(x)$에 접할 때($m=0, 4$)와 경계점 $(2, 1)$을 지날 때($m=-\\frac{1}{2}$)의 각 구간 교점 개수를 엄밀히 확인한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_팔마고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$100S^2$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$D=(m-2)^2-4=0$에서 $m=0$ 또는 $m=4$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $f(x)=(x-1)^2$, $g(x)=-(x-1)^2+2$"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=mx+2$와"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "두 이차함수의 교점은 $(0, 1)$과 $(2, 1)$이고",
            "evidenceType": "IMPLIED",
            "justification": "경계점에서의 연속 교점을 확인해 구간별 교점 수를 셈"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_팔마고_1학기_중간_고1_유사3/q22-problem.svg",
    "imageAlt": "x=0과 x=2 바깥은 위로 열린 곡선의 두 갈래이고, 그 사이에서는 아래로 열린 곡선 조각이다. 움직이는 직선과 교점 수는 표시하지 않았다.",
    "solutionImage": "assets/images/26_팔마고_1학기_중간_고1_유사3/q22-solution.svg",
    "solutionImageAlt": "첫 그림은 수평선이 가운데 호의 꼭대기에 접하며 양쪽에서 한 번씩 만난다. 둘째 그림은 경사진 직선이 오른쪽 x=2 경계에서 한 번, 가운데와 왼쪽에서 각각 한 번 만난다.",
    "solutionImageCaption": "교점 3개가 되는 접선과 경계 통과"
  }
];
