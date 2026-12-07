window.examTitle = "24_강남여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "24_강남여고_1학기_중간_고1_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 2.7,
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
    "content": "두 다항식 $A=2x^2+xy-3y^2$, $B=2x^2-4xy+2y^2$에 대하여 등식 $2A-3X=B-X$를 만족시키는 다항식 $X$는? [2.7점]",
    "choices": [
      "$x^2-xy-4y^2$",
      "$x^2+3xy-2y^2$",
      "$2x^2+3xy-4y^2$",
      "$x^2+3xy-4y^2$",
      "$x^2-3xy+4y^2$"
    ],
    "answer": "④",
    "solution": "주어진 등식을 $X$에 대하여 정리하면 $2X=2A-B$이다.\n$2A-B=2(2x^2+xy-3y^2)-(2x^2-4xy+2y^2)$\n$=(4x^2+2xy-6y^2)-(2x^2-4xy+2y^2)=2x^2+6xy-8y^2$\n따라서 $X=x^2+3xy-4y^2$이다.",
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
    "difficultyReason": "일차관계식 $2A-3X=B-X$를 먼저 $X$에 대해 정리한 뒤 두 이차다항식을 대입해 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "식 $2A-3X=B-X$를 $X=A-\\frac{1}{2}B$로 정리하고 동류항을 계산한다.",
    "decisiveStep": "$2X=2A-B=2x^2+6xy-8y^2$에서 양변을 $2$로 나누어 $X$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "식 $2A-3X=B-X$를 $X=A-\\frac{1}{2}B$로 정리하고 동류항을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q01",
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
            "quote": "주어진 등식을 $X$에 대하여 정리하면 $2X=2A-B$이다.",
            "evidenceType": "IMPLIED",
            "justification": "등식을 X에 대해 정리한 뒤 동류항끼리 계산함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^2+xy-3y^2$, $B=2x^2-4xy+2y^2$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $2A-3X=B-X$를"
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
    "points": 2.8,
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
    "content": "등식 $(ax+2)(x-b)=3x^2+cx-10$이 $x$에 대한 항등식이 되도록 하는 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [2.8점]",
    "choices": [
      "$-13$",
      "$-11$",
      "$-9$",
      "$-7$",
      "$-5$"
    ],
    "answer": "⑤",
    "solution": "좌변을 전개하면 $(ax+2)(x-b)=ax^2+(2-ab)x-2b$이다.\n이 식이 $3x^2+cx-10$과 $x$에 대한 항등식이므로 계수를 비교하면\n$a=3$, $-2b=-10\\implies b=5$, $c=2-ab=2-3\\cdot 5=-13$\n따라서 $a+b+c=3+5+(-13)=-5$이다.",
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
    "difficultyReason": "항등식의 우변을 전개해 좌변과 계수를 비교하여 세 미정계수 $a, b, c$의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(ax+2)(x-b)=ax^2+(2-ab)x-2b$를 $3x^2+cx-10$과 계수 비교한다.",
    "decisiveStep": "$a=3, b=5$에서 $c=2-15=-13$을 구해 $a+b+c=-5$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$(ax+2)(x-b)=ax^2+(2-ab)x-2b$를 $3x^2+cx-10$과 계수 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q02",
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
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "전개 후 동류항의 계수를 비교해 미정계수를 구함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식이 되도록 하는"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b, c$에 대하여"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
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
    "content": "이차방정식 $x^2-5x+2=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\dfrac{1}{\\alpha+1}+\\dfrac{1}{\\beta+1}$의 값은? [3.0점]",
    "choices": [
      "$\\dfrac{7}{8}$",
      "$1$",
      "$\\dfrac{9}{8}$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{11}{8}$"
    ],
    "answer": "①",
    "solution": "이차방정식의 근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=2$이다.\n주어진 식을 통분하면\n$\\dfrac{1}{\\alpha+1}+\\dfrac{1}{\\beta+1}=\\dfrac{(\\beta+1)+(\\alpha+1)}{(\\alpha+1)(\\beta+1)}=\\dfrac{\\alpha+\\beta+2}{\\alpha\\beta+(\\alpha+\\beta)+1}=\\dfrac{5+2}{2+5+1}=\\dfrac{7}{8}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 분수식 통분 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분 후 합과 곱 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근 $\\alpha, \\beta$에 평행이동된 분수 대칭식 $\\frac{1}{\\alpha+1}+\\frac{1}{\\beta+1}$을 통분해 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "통분식 $\\frac{\\alpha+\\beta+2}{\\alpha\\beta+(\\alpha+\\beta)+1}$에 $\\alpha+\\beta=5, \\alpha\\beta=2$를 대입한다.",
    "decisiveStep": "$\\frac{5+2}{2+5+1}=\\frac{7}{8}$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "통분식 $\\frac{\\alpha+\\beta+2}{\\alpha\\beta+(\\alpha+\\beta)+1}$에 $\\alpha+\\beta=5, \\alpha\\beta=2$를 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{1}{\\alpha+1}+\\dfrac{1}{\\beta+1}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "이차방정식의 근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-5x+2=0$의 두 근을 $\\alpha, \\beta$라 할 때"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 근을 $\\alpha, \\beta$라 할 때"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.2,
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
    "content": "$-1 \\le x \\le 3$에서 이차함수 $y=-x^2+4x+k$의 최댓값이 $7$일 때, 이 함수의 최솟값은? (단, $k$는 상수) [3.2점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$y=-x^2+4x+k=-(x-2)^2+k+4$\n주어진 구간 $-1 \\le x \\le 3$에 꼭짓점의 $x$좌표 $2$가 포함되므로, $x=2$일 때 최댓값은 $k+4=7\\implies k=3$이다.\n축 $x=2$에서 가장 먼 구간의 끝점은 $x=-1$이므로 최솟값은\n$-(-1-2)^2+3+4=-9+7=-2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수 최대·최소 문항이다."
    },
    "solutionPlan": {
      "kind": "polynomial-spike-v1",
      "title": "구간 [-1, 3]에서 y = -(x-2)² + 7의 최대·최소",
      "width": 360,
      "height": 240,
      "domain": [
        -2,
        4
      ],
      "range": [
        -4,
        9
      ],
      "functions": [
        {
          "expr": "-(x-2)^2 + 7",
          "label": "y=-x²+4x+3",
          "color": "#2563eb"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 7,
          "label": "(2, 7) 최대"
        },
        {
          "x": -1,
          "y": -2,
          "label": "(-1, -2) 최소"
        }
      ],
      "axes": true,
      "grid": true
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 위로 볼록한 이차함수의 최댓값이 주어졌을 때 미정 상수 $k$를 역산한 뒤 최솟값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=-(x-2)^2+k+4$에서 꼭짓점 $x=2$가 구간 $[-1, 3]$에 속하므로 $k+4=7\\implies k=3$을 구한다.",
    "decisiveStep": "축에서 가장 먼 끝점 $x=-1$에서 최솟값 $-9+7=-2$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=-(x-2)^2+k+4$에서 꼭짓점 $x=2$가 구간 $[-1, 3]$에 속하므로 $k+4=7\\implies k=3$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "이 함수의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=-x^2+4x+k=-(x-2)^2+k+4$",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 좌표를 찾기 위해 표준형으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+4x+k$의 최댓값이 $7$일 때"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$-1 \\le x \\le 3$에서"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "다항식 $P(x)$를 $x-2$로 나누었을 때의 몫이 $2x^2+x-3$이고 나머지가 $5$일 때, $P(x)$를 $x+1$로 나누었을 때의 나머지는? [3.4점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "나눗셈의 관계식에 의하여 $P(x)=(x-2)(2x^2+x-3)+5$이다.\n$P(x)$를 $x+1$로 나누었을 때의 나머지는 $P(-1)$이므로\n$P(-1)=(-1-2)(2(-1)^2+(-1)-3)+5=(-3)(-2)+5=11$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 항등식과 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 작성 후 수치대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식으로 다항식 $P(x)$를 표현한 뒤 전개 없이 $x=-1$을 대입해 다른 일차식으로 나눈 나머지를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(x)=(x-2)(2x^2+x-3)+5$에 $x=-1$을 대입해 $P(-1)$을 계산한다.",
    "decisiveStep": "$P(-1)=(-3)(-2)+5=11$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$P(x)=(x-2)(2x^2+x-3)+5$에 $x=-1$을 대입해 $P(-1)$을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+1$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$P(x)$를 $x+1$로 나누었을 때의 나머지는 $P(-1)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "일차식으로 나눈 나머지를 P(-1)로 계산함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-2$로 나누었을 때의 몫이 $2x^2+x-3$이고 나머지가 $5$일 때"
          }
        ],
        "condition": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$x-2$로 나누었을 때의"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
    "rpmPrimaryRecordId": "H1-RPM-006",
    "subUnit": "다항식의 나눗셈",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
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
    "content": "다항식 $P(x)=4x^3+ax^2-5x+3$을 $2x+1$로 나누었을 때의 나머지가 $4$일 때, $P(x)$를 $x-1$로 나누었을 때의 나머지는? (단, $a$는 상수) [3.5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의하여 $P\\left(-\\dfrac{1}{2}\\right)=4$이므로\n$4\\left(-\\dfrac{1}{8}\\right)+a\\left(\\dfrac{1}{4}\\right)-5\\left(-\\dfrac{1}{2}\\right)+3=-\\dfrac{1}{2}+\\dfrac{a}{4}+\\dfrac{5}{2}+3=\\dfrac{a}{4}+5=4$\n$\\dfrac{a}{4}=-1\\implies a=-4$\n따라서 $P(x)=4x^3-4x^2-5x+3$이므로 $x-1$로 나누었을 때의 나머지는\n$P(1)=4-4-5+3=-2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 2단계 적용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 두 번만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2x+1$로 나눈 나머지로 미정계수 $a$를 먼저 결정한 뒤 $x-1$로 나눈 나머지를 연쇄적으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(-\\frac{1}{2})=4$에서 $a=-4$를 구한 뒤 $P(1)$을 계산한다.",
    "decisiveStep": "$P(1)=4-4-5+3=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(-\\frac{1}{2})=4$에서 $a=-4$를 구한 뒤 $P(1)$을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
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
            "quote": "나머지정리에 의하여 $P\\left(-\\dfrac{1}{2}\\right)=4$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=4x^3+ax^2-5x+3$을"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a$는 상수"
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "content": "두 실수 $a, b$ ($a>0$)에 대하여 복소수 $z=a+bi$가 $z^2=-7+24i$를 만족시킬 때, $a+b$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$z^2=(a+bi)^2=(a^2-b^2)+2abi=-7+24i$\n$a, b$가 실수이므로 복소수가 서로 같을 조건에 의하여 $a^2-b^2=-7$, $2ab=24$\n$(a^2+b^2)^2=(a^2-b^2)^2+(2ab)^2=(-7)^2+24^2=49+576=625$\n$a^2+b^2>0$이므로 $a^2+b^2=25$\n$a^2-b^2=-7$과 연립하면 $2a^2=18\\implies a^2=9$\n$a>0$이므로 $a=3$이고, $2(3)b=24\\implies b=4$\n따라서 $a+b=3+4=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 제곱과 상등 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 분리 및 제곱합 항등식 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 제곱 등식 $z^2=-7+24i$에서 실수부·허수부 비교와 $a^2+b^2=\\sqrt{(-7)^2+24^2}$을 결합해 $a, b$를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$a^2-b^2=-7$, $2ab=24$와 $(a^2+b^2)^2=(a^2-b^2)^2+(2ab)^2=625$를 연립한다.",
    "decisiveStep": "$a^2+b^2=25$와 $a^2-b^2=-7$에서 $a=3, b=4$를 구해 $a+b=7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$a^2-b^2=-7$, $2ab=24$와 $(a^2+b^2)^2=(a^2-b^2)^2+(2ab)^2=625$를 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q07",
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
            "term": "상등",
            "src": "solution",
            "quote": "복소수가 서로 같을 조건에 의하여 $a^2-b^2=-7$, $2ab=24$",
            "evidenceType": "IMPLIED",
            "justification": "복소수 상등 조건으로 실수부분과 허수부분을 비교함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a+bi$가 $z^2=-7+24i$를 만족시킬 때"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a, b$ ($a>0$)에 대하여"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.6,
    "questionType": "객관식",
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
    "content": "두 실수 $a, b$에 대하여 이차방정식 $x^2-2ax+b+3=0$이 중근을 가질 때, $x$에 대한 이차방정식 $x^2+2ax+b^2+6b+10=0$의 근을 판별하면? [3.6점]",
    "choices": [
      "서로 다른 두 실근을 갖는다.",
      "서로 다른 두 허근을 갖는다.",
      "중근을 갖는다.",
      "실근을 갖는다.",
      "판별할 수 없다."
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-2ax+b+3=0$이 중근을 가지므로 판별식 $\\dfrac{D_1}{4}=a^2-(b+3)=0\\implies a^2=b+3$이다.\n이차방정식 $x^2+2ax+b^2+6b+10=0$의 판별식을 $D_2$라 하면\n$\\dfrac{D_2}{4}=a^2-(b^2+6b+10)=(b+3)-(b^2+6b+10)=-b^2-5b-7$\n$=-\\left(b+\\dfrac{5}{2}\\right)^2-\\dfrac{3}{4}<0$\n따라서 항상 서로 다른 두 허근을 갖는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 중근 조건과 판별식 부호 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형으로 부호 판정이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 번째 이차방정식의 중근 조건 $a^2=b+3$을 두 번째 이차방정식의 판별식에 대입해 완전제곱꼴로 부호를 판정하는 문항이다.",
    "level": "상",
    "primaryMethod": "$a^2=b+3$을 $\\frac{D_2}{4}=a^2-(b^2+6b+10)$에 대입해 $-b^2-5b-7$을 얻는다.",
    "decisiveStep": "$-(b+\\frac{5}{2})^2-\\frac{3}{4}<0$이므로 항상 서로 다른 두 허근을 가짐을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$a^2=b+3$을 $\\frac{D_2}{4}=a^2-(b^2+6b+10)$에 대입해 $-b^2-5b-7$을 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "판별식",
            "src": "stem",
            "quote": "근을 판별하면?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$=-\\left(b+\\dfrac{5}{2}\\right)^2-\\dfrac{3}{4}<0$",
            "evidenceType": "IMPLIED",
            "justification": "판별식을 완전제곱식으로 변형해 항상 음수임을 보임"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2ax+b+3=0$이 중근을 가질 때"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 가질 때"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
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
    "content": "다항식 $(x-2)x(x+2)(x+4)+k$가 $x$에 대한 이차식의 완전제곱식이 되도록 하는 상수 $k$의 값은? [3.8점]",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$20$",
      "$24$"
    ],
    "answer": "③",
    "solution": "주어진 식을 두 개씩 짝지어 전개하면\n$\\{x(x+2)\\}\\{(x-2)(x+4)\\}+k=(x^2+2x)(x^2+2x-8)+k$\n$x^2+2x=t$로 놓으면 $t(t-8)+k=t^2-8t+k$이다.\n이 식이 완전제곱식이 되려면 $k=\\left(\\dfrac{-8}{2}\\right)^2=16$이어야 한다.\n($k=16$일 때 $(x^2+2x-4)^2$으로 인수분해된다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 완전제곱식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝지어 전개 및 치환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱을 상수항의 합이 같도록 짝지어 전개하고 치환한 뒤 완전제곱식이 되는 상수 $k$를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$x(x+2)=t$로 치환해 $t(t-8)+k=t^2-8t+k$가 완전제곱식이 되도록 한다.",
    "decisiveStep": "일차항 계수 절반의 제곱 $(-4)^2=16$으로 $k=16$을 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x(x+2)=t$로 치환해 $t(t-8)+k=t^2-8t+k$가 완전제곱식이 되도록 한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q09",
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
            "term": "치환",
            "src": "solution",
            "quote": "$x^2+2x=t$로 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "공통부분 x^2+2x를 t로 치환하여 완전제곱식 조건을 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x-2)x(x+2)(x+4)+k$가"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "stem",
            "quote": "$x$에 대한 이차식의 완전제곱식이 되도록 하는"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "$x=\\dfrac{-1+\\sqrt{7}i}{2}$일 때, $x^3+2x^2+3x+1$의 값은? (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$-3$",
      "$-4$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "$2x=-1+\\sqrt{7}i$에서 $2x+1=\\sqrt{7}i$이다.\n양변을 제곱하면 $4x^2+4x+1=-7\\implies 4x^2+4x+8=0\\implies x^2+x+2=0$\n따라서 $x^2+x=-2$이므로\n$x^3+2x^2+3x+1=x(x^2+x+2)+(x^2+x+1)=x\\cdot 0+(-2+1)=-1$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 대입과 식의 차수 낮추기 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 도출 후 다항식 나눗셈 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $x$가 만족하는 이차방정식 $x^2+x+2=0$을 먼저 도출해 삼차식의 차수를 낮추어 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$2x+1=\\sqrt{7}i$를 제곱해 $x^2+x+2=0$을 얻고 $x^3+2x^2+3x+1=x(x^2+x+2)+(x^2+x+1)$로 변형한다.",
    "decisiveStep": "$x^2+x=-2$를 대입해 $0+(-2+1)=-1$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$2x+1=\\sqrt{7}i$를 제곱해 $x^2+x+2=0$을 얻고 $x^3+2x^2+3x+1=x(x^2+x+2)+(x^2+x+1)$로 변형한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^3+2x^2+3x+1$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "solution",
            "quote": "$x^3+2x^2+3x+1=x(x^2+x+2)+(x^2+x+1)=x\\cdot 0+(-2+1)=-1$",
            "evidenceType": "IMPLIED",
            "justification": "x^2+x+2=0을 이용해 삼차식을 나눗셈 꼴로 변형해 차수를 낮춤"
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
            "term": "등식",
            "src": "stem",
            "quote": "$x=\\dfrac{-1+\\sqrt{7}i}{2}$일 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_REDUCTION",
    "rpmPrimaryRecordId": "H1-RPM-006",
    "subUnit": "다항식의 나눗셈",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.1,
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
    "content": "최고차항의 계수가 $1$인 두 이차함수 $y=f(x)$, $y=g(x)$의 그래프가 오른쪽 그림과 같이 $x$축과 각각 두 점 $(\\alpha, 0), (\\beta, 0)$ 및 $(\\alpha, 0), (\\gamma, 0)$에서 만난다. 방정식 $2f(x)+3g(x)=0$의 두 근 중 $\\alpha$가 아닌 다른 한 근은? (단, $\\alpha < \\beta < \\gamma$) [4.1점]",
    "choices": [
      "$\\dfrac{\\beta+\\gamma}{2}$",
      "$\\dfrac{\\beta+2\\gamma}{3}$",
      "$\\dfrac{3\\beta+2\\gamma}{5}$",
      "$\\dfrac{\\beta+3\\gamma}{4}$",
      "$\\dfrac{2\\beta+3\\gamma}{5}$"
    ],
    "answer": "⑤",
    "solution": "최고차항의 계수가 $1$이고 $x$축과의 교점이 주어졌으므로\n$f(x)=(x-\\alpha)(x-\\beta)$, $g(x)=(x-\\alpha)(x-\\gamma)$이다.\n이를 방정식 $2f(x)+3g(x)=0$에 대입하면\n$2(x-\\alpha)(x-\\beta)+3(x-\\alpha)(x-\\gamma)=0$\n$(x-\\alpha)\\{2(x-\\beta)+3(x-\\gamma)\\}=0$\n$(x-\\alpha)(5x-2\\beta-3\\gamma)=0$\n따라서 $\\alpha$가 아닌 다른 한 근은 $x=\\dfrac{2\\beta+3\\gamma}{5}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "기호 절편(α, β, γ)을 갖는 두 포물선의 개형 비교 도형은 기호 축 눈금 라벨링이 필요하므로 작도 명세를 기술한다.",
      "spec": "x축 위에 왼쪽부터 순서대로 α, β, γ를 표시한다. 점 (α, 0)과 (β, 0)을 지나는 아래로 볼록한 포물선 y=f(x)와 점 (α, 0)과 (γ, 0)을 지나는 아래로 볼록한 포물선 y=g(x)를 서로 다른 색상(예: 파란색, 빨간색)으로 그리며 면 채움은 하지 않는다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 식 설정 후 공통인수 $(x-\\alpha)$ 묶기로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 $x$절편으로부터 두 이차함수식을 $(x-\\alpha)(x-\\beta), (x-\\alpha)(x-\\gamma)$로 세워 선형결합 방정식 $2f(x)+3g(x)=0$의 나머지 근을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=(x-\\alpha)(x-\\beta), g(x)=(x-\\alpha)(x-\\gamma)$를 대입해 $(x-\\alpha)(5x-2\\beta-3\\gamma)=0$을 푼다.",
    "decisiveStep": "$5x=2\\beta+3\\gamma$에서 $\\alpha$가 아닌 근 $\\frac{2\\beta+3\\gamma}{5}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$f(x)=(x-\\alpha)(x-\\beta), g(x)=(x-\\alpha)(x-\\gamma)$를 대입해 $(x-\\alpha)(5x-2\\beta-3\\gamma)=0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "$\\alpha$가 아닌 다른 한 근은?"
          }
        ],
        "method": [
          {
            "term": "공통인수",
            "src": "solution",
            "quote": "$(x-\\alpha)\\{2(x-\\beta)+3(x-\\gamma)\\}=0$",
            "evidenceType": "IMPLIED",
            "justification": "두 함수식의 공통인수 (x-α)로 묶어 다른 한 근을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 두 이차함수 $y=f(x)$, $y=g(x)$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "$x$축과 각각 두 점 $(\\alpha, 0), (\\beta, 0)$ 및 $(\\alpha, 0), (\\gamma, 0)$에서 만난다."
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
    "rpmPrimaryRecordId": "H1-RPM-033",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈",
      "몫과 나머지"
    ],
    "content": "다항식 $x^4-2x^3+4x^2-6x+4$를 다항식 $f(x)$로 나누었을 때의 몫이 $x^2-x+2$이고 나머지가 $-3x+2$일 때, $f(2)$의 값은? [4.3점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "나눗셈 관계식에 의하여\n$x^4-2x^3+4x^2-6x+4=f(x)(x^2-x+2)+(-3x+2)$\n나머지를 좌변으로 이항하면\n$f(x)(x^2-x+2)=x^4-2x^3+4x^2-3x+2$\n좌변과 우변을 $x^2-x+2$로 직접 나누면\n$x^4-2x^3+4x^2-3x+2=(x^2-x+2)(x^2-x+1)$\n따라서 $f(x)=x^2-x+1$이므로 $f(2)=2^2-2+1=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이항 후 다항식 직접 나눗셈만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차식을 미지 다항식 $f(x)$로 나눈 몫과 나머지가 주어졌을 때, 나머지를 이항해 몫으로 직접 나누어 $f(x)$를 역산하는 문항이다.",
    "level": "상",
    "primaryMethod": "$(x^4-2x^3+4x^2-6x+4)-(-3x+2)$를 $x^2-x+2$로 나누어 $f(x)=x^2-x+1$을 구한다.",
    "decisiveStep": "$f(2)=4-2+1=3$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$(x^4-2x^3+4x^2-6x+4)-(-3x+2)$를 $x^2-x+2$로 나누어 $f(x)=x^2-x+1$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q12",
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
            "term": "다항식의나눗셈",
            "src": "solution",
            "quote": "좌변과 우변을 $x^2-x+2$로 직접 나누면",
            "evidenceType": "IMPLIED",
            "justification": "나머지를 이항한 뒤 몫으로 나누어 나누는 식 f(x)를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^4-2x^3+4x^2-6x+4$를 다항식 $f(x)$로 나누었을 때의"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $-3x+2$일 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
    "rpmPrimaryRecordId": "H1-RPM-006",
    "subUnit": "다항식의 나눗셈",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "삼각형의 세 변의 길이 $a, b, c$ 사이에 $b^4-a^2b^2-c^4+a^2c^2=0$인 관계가 성립할 때, 이 삼각형은 어떤 삼각형인가? [4.4점]",
    "choices": [
      "정삼각형",
      "$a=b$인 이등변삼각형 또는 빗변의 길이가 $c$인 직각삼각형",
      "$b=c$인 이등변삼각형 또는 빗변의 길이가 $a$인 직각삼각형",
      "$c=a$인 이등변삼각형 또는 빗변의 길이가 $b$인 직각삼각형",
      "빗변의 길이가 $a$인 직각이등변삼각형"
    ],
    "answer": "③",
    "solution": "주어진 식을 인수분해하면\n$(b^4-c^4)-a^2(b^2-c^2)=(b^2-c^2)(b^2+c^2)-a^2(b^2-c^2)$\n$=(b^2-c^2)(b^2+c^2-a^2)=(b-c)(b+c)(b^2+c^2-a^2)=0$\n삼각형의 세 변의 길이 $a, b, c$는 양수이므로 $b+c>0$이다.\n따라서 $b=c$ 또는 $b^2+c^2=a^2$이므로, $b=c$인 이등변삼각형 또는 빗변의 길이가 $a$인 직각삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 세 변 조건식 인수분해 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통인수 묶기 및 합차 공식 인수분해로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 세 변 사이의 4차 대칭 조건식을 공통인수 $(b^2-c^2)$로 인수분해해 이등변삼각형 또는 직각삼각형임을 판별하는 문항이다.",
    "level": "상",
    "primaryMethod": "$b^4-c^4-a^2(b^2-c^2)=(b^2-c^2)(b^2+c^2-a^2)=0$으로 인수분해한다.",
    "decisiveStep": "$b+c>0$이므로 $b=c$ 또는 $b^2+c^2=a^2$임을 도출한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$b^4-c^4-a^2(b^2-c^2)=(b^2-c^2)(b^2+c^2-a^2)=0$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "이 삼각형은 어떤 삼각형인가?"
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
            "quote": "삼각형의 세 변의 길이 $a, b, c$ 사이에"
          }
        ],
        "condition": [
          {
            "term": "관계",
            "src": "stem",
            "quote": "$b^4-a^2b^2-c^4+a^2c^2=0$인 관계가 성립할 때"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "켤레복소수"
    ],
    "content": "$0$이 아닌 복소수 $z$와 그 켤레복소수 $\\bar{z}$에 대하여 다음 중 옳지 않은 것은? [4.5점]",
    "choices": [
      "$z+\\bar{z}$는 항상 실수이다.",
      "$z^2+(\\bar{z})^2=0$이면 $z=0$이다.",
      "$(z-1)(\\bar{z}-1)$은 항상 $0$ 이상의 실수이다.",
      "$z=-\\bar{z}$이면 $z$는 순허수이다.",
      "$z\\bar{z}$는 항상 양의 실수이다."
    ],
    "answer": "②",
    "solution": "$z=a+bi$ ($a, b$는 실수, $a, b$가 동시에 $0$은 아님)라 하자.\n① $z+\\bar{z}=2a$이므로 항상 실수이다. (옳다)\n② $z=1+i$일 때 $z^2+(\\bar{z})^2=(1+i)^2+(1-i)^2=2i+(-2i)=0$이지만 $z\\ne 0$이다. (옳지 않다)\n③ $(z-1)(\\bar{z}-1)=(a-1)^2+b^2 \\ge 0$이므로 항상 $0$ 이상의 실수이다. (옳다)\n④ $a+bi=-a+bi\\implies 2a=0\\implies a=0$이고 $z\\ne 0$이므로 $b\\ne 0$, 즉 순허수이다. (옳다)\n⑤ $z\\bar{z}=a^2+b^2>0$이므로 항상 양의 실수이다. (옳다)\n따라서 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 성질 진위 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 설정과 반례 제시만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 성질의 참·거짓을 판별하고 $z=1+i$ 같은 반례를 통해 $z^2+(\\bar{z})^2=0$의 오류를 찾아내는 문항이다.",
    "level": "중",
    "primaryMethod": "$z=a+bi$ ($a, b$는 실수)로 놓고 각 보기의 실수 여부 및 반례를 검증한다.",
    "decisiveStep": "②에서 $z=1+i$일 때 $z^2+(\\bar{z})^2=2i-2i=0$이지만 $z\\ne 0$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z=a+bi$ ($a, b$는 실수)로 놓고 각 보기의 실수 여부 및 반례를 검증한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "반례",
            "src": "solution",
            "quote": "$z=1+i$일 때 $z^2+(\\bar{z})^2=(1+i)^2+(1-i)^2=2i+(-2i)=0$이지만 $z\\ne 0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "z=1+i라는 구체적 반례를 들어 거짓임을 보임"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$0$이 아닌 복소수 $z$와 그 켤레복소수 $\\bar{z}$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "그 켤레복소수 $\\bar{z}$에 대하여"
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
    "rpmPrimaryRecordId": "H1-RPM-024",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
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
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-5(k-1)x+6k=0$의 두 근의 비가 $2:3$일 때, 모든 실수 $k$의 값의 합은? [4.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "두 근의 비가 $2:3$이므로 두 근을 $2\\alpha, 3\\alpha$ ($\\alpha\\ne 0$)라 하자.\n근과 계수의 관계에 의하여\n$2\\alpha+3\\alpha=5\\alpha=5(k-1)\\implies \\alpha=k-1$\n$2\\alpha\\cdot 3\\alpha=6\\alpha^2=6k\\implies \\alpha^2=k$\n따라서 $(k-1)^2=k\\implies k^2-3k+1=0$\n이 방정식의 판별식이 $(-3)^2-4\\cdot 1\\cdot 1=5>0$이고 $k=1$ ($\\alpha=0$)은 근이 아니므로 두 실수 $k$ 모두 조건을 만족한다.\n근과 계수의 관계에 의하여 모든 실수 $k$의 값의 합은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 비 조건과 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "비례 상수 설정 후 연립방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 비가 $2:3$인 조건을 $2\\alpha, 3\\alpha$로 놓고 근과 계수의 관계를 연립해 $k$의 이차방정식을 푸는 문항이다.",
    "level": "상",
    "primaryMethod": "두 근을 $2\\alpha, 3\\alpha$로 놓고 $5\\alpha=5(k-1), 6\\alpha^2=6k$를 연립해 $k^2-3k+1=0$을 얻는다.",
    "decisiveStep": "판별식 $9-4=5>0$과 $\\alpha\\ne 0$을 확인한 뒤 모든 실수 $k$의 합 $3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "두 근을 $2\\alpha, 3\\alpha$로 놓고 $5\\alpha=5(k-1), 6\\alpha^2=6k$를 연립해 $k^2-3k+1=0$을 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q15",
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $x^2-5(k-1)x+6k=0$의"
          }
        ],
        "condition": [
          {
            "term": "비",
            "src": "stem",
            "quote": "두 근의 비가 $2:3$일 때"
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
    "rpmPrimaryRecordId": "H1-RPM-029",
    "subUnit": "근과 계수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식의 근과 계수",
    "standardUnitOrder": 6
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
    "content": "$2x-y=2$를 만족시키는 두 실수 $x, y$에 대하여 $-5x^2+y^2$의 최댓값은? [4.6점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "③",
    "solution": "$2x-y=2$에서 $y=2x-2$이므로 이를 $-5x^2+y^2$에 대입하면\n$-5x^2+(2x-2)^2=-5x^2+4x^2-8x+4=-x^2-8x+4$\n$=-(x+4)^2+20$\n$x$가 실수이므로 $x=-4$ ($y=-10$)일 때 최댓값은 $20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건식 대입 후 이차함수 최댓값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "한 문자 소거 및 완전제곱식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차 관계식 $2x-y=2$를 대입해 한 문자의 이차식으로 바꾼 뒤 완전제곱식 변형으로 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=2x-2$를 $-5x^2+y^2$에 대입해 $-x^2-8x+4=-(x+4)^2+20$으로 변형한다.",
    "decisiveStep": "실수 $x=-4$일 때 최댓값 $20$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$y=2x-2$를 $-5x^2+y^2$에 대입해 $-x^2-8x+4=-(x+4)^2+20$으로 변형한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$-5x^2+y^2$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$=-(x+4)^2+20$",
            "evidenceType": "IMPLIED",
            "justification": "한 문자로 정리한 이차식을 완전제곱식으로 변형해 최댓값을 구함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $x, y$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "관계",
            "src": "stem",
            "quote": "$2x-y=2$를 만족시키는"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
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
    "content": "사차다항식 $x^4+ax^2+b$가 $(x-1)(x+3)$을 인수로 가질 때, 사차방정식 $x^4+ax^2+b=0$의 네 근의 제곱의 합은? (단, $a, b$는 상수) [4.7점]",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "④",
    "solution": "$x^4+ax^2+b=0$은 $x$에 $1$과 $-3$을 대입할 때 성립하므로, $x^2=1$과 $x^2=9$가 $t^2+at+b=0$ ($t=x^2$)의 두 근이다.\n따라서 $x^4+ax^2+b=(x^2-1)(x^2-9)=(x-1)(x+1)(x-3)(x+3)$이다.\n사차방정식의 네 근은 $1, -1, 3, -3$이므로 네 근의 제곱의 합은\n$1^2+(-1)^2+3^2+(-3)^2=1+1+9+9=20$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차방정식 인수정리와 네 근의 제곱합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복이차식 치환 인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차식 $x^4+ax^2+b$의 대칭성을 이용해 $(x-1)(x+3)$을 인수로 가질 때 나머지 두 근 $-1, 3$을 즉시 확정하고 네 근의 제곱합을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "복이차식의 대칭성 또는 $x^2=t$ 치환으로 네 근이 $\\pm 1, \\pm 3$임을 구한다.",
    "decisiveStep": "$1^2+(-1)^2+3^2+(-3)^2=20$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "복이차식의 대칭성 또는 $x^2=t$ 치환으로 네 근이 $\\pm 1, \\pm 3$임을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "네 근의 제곱의 합은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$x^4+ax^2+b=(x^2-1)(x^2-9)=(x-1)(x+1)(x-3)(x+3)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "복이차식이 (x-1)(x+3)을 인수로 가지므로 x^2=1, 9를 근으로 가짐을 이용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "사차다항식 $x^4+ax^2+b$가"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$(x-1)(x+3)$을 인수로 가질 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
    "rpmPrimaryRecordId": "H1-RPM-040",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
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
    "content": "다항식 $f(x)$를 $x+2$로 나누었을 때의 나머지가 $-5$이고, 다항식 $f(2x-1)$을 $x-2$로 나누었을 때의 나머지가 $10$이다. $f(x)$를 $(x+2)(x-3)$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(1)$의 값은? [5.0점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "나머지정리에 의하여 $f(-2)=-5$이고, $f(2\\cdot 2-1)=f(3)=10$이다.\n$f(x)$를 이차식 $(x+2)(x-3)$으로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a, b$는 상수)라 하면\n$f(x)=(x+2)(x-3)Q(x)+ax+b$\n$f(-2)=-2a+b=-5$, $f(3)=3a+b=10$\n두 식을 빼면 $5a=15\\implies a=3$, $b=10-9=1$\n따라서 $R(x)=3x+1$이므로 $R(1)=3\\cdot 1+1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 연립방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 후 연립일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성된 일차식 $f(2x-1)$의 나머지 조건으로부터 $f(3)$의 값을 정확히 읽어낸 뒤 이차식으로 나눈 나머지 $R(x)$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(-2)=-5$, $f(3)=10$을 구하고 $R(x)=ax+b$에 대입해 연립한다.",
    "decisiveStep": "$a=3, b=1$에서 $R(1)=3(1)+1=4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(-2)=-5$, $f(3)=10$을 구하고 $R(x)=ax+b$에 대입해 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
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
            "quote": "나머지정리에 의하여 $f(-2)=-5$이고, $f(2\\cdot 2-1)=f(3)=10$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x+2$로 나누었을 때의 나머지가 $-5$이고"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때"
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
    "rpmPrimaryRecordId": "H1-RPM-010",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "$x$에 대한 이차방정식 $x^2+(a+2)x+a^2-5a+4=0$의 두 근이 모두 정수가 되도록 하는 모든 실수 $a$의 값의 합은? [5.1점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "두 정수근을 $\\alpha, \\beta$라 하면 근과 계수의 관계에 의하여 $\\alpha+\\beta=-(a+2)$이므로 $a=-(\\alpha+\\beta)-2$는 정수이다.\n또한 실근을 가지므로 판별식 $D \\ge 0$이어야 한다.\n$D=(a+2)^2-4(a^2-5a+4)=-3a^2+24a-12=-3(a^2-8a+4)\\ge 0$\n$a^2-8a+4\\le 0\\implies 4-2\\sqrt{3}\\le a\\le 4+2\\sqrt{3}$\n$3<2\\sqrt{3}<4$이므로 가능한 정수 $a$의 후보는 $1, 2, 3, 4, 5, 6, 7$이다.\n근의 공식에서 두 근이 정수가 되려면 $D$가 제곱수여야 하므로 각 값을 대입하면\n$a=1$: $D=9$ ($x^2+3x=0$, 근 $0, -3$)\n$a=2$: $D=24$ (제곱수 아님)\n$a=3$: $D=33$ (제곱수 아님)\n$a=4$: $D=36$ ($x^2+6x=0$, 근 $0, -6$)\n$a=5$: $D=33$ (제곱수 아님)\n$a=6$: $D=24$ (제곱수 아님)\n$a=7$: $D=9$ ($x^2+9x+18=0$, 근 $-3, -6$)\n따라서 조건을 만족시키는 모든 실수 $a$는 $1, 4, 7$이고 그 합은 $1+4+7=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수근 조건과 판별식 제곱수 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 범위 제한 후 완전제곱수 검증으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근이 모두 정수일 조건으로부터 $a$의 정수성, 판별식 $D\\ge 0$의 범위 제한, $D$가 완전제곱수일 조건을 3단계로 결합하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 정수근의 합 $-(a+2)$로 $a$가 정수임을 보이고 $D=-3(a^2-8a+4)\\ge 0$에서 정수 $a$ 후보를 좁혀 $D$가 제곱수인 경우를 찾는다.",
    "decisiveStep": "$1\\le a\\le 7$ 중 $D$가 제곱수인 $a=1, 4, 7$만 정수근을 가짐을 확인해 합 $12$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "두 정수근의 합 $-(a+2)$로 $a$가 정수임을 보이고 $D=-3(a^2-8a+4)\\ge 0$에서 정수 $a$ 후보를 좁혀 $D$가 제곱수인 경우를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D \\ge 0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $x^2+(a+2)x+a^2-5a+4=0$의"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "두 근이 모두 정수가 되도록 하는"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.2,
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
    "content": "이차함수 $f(x)=4x^2+px+q$의 그래프와 일차함수 $y=g(x)$의 그래프가 오른쪽 그림과 같이 서로 다른 두 점 $A(\\alpha, f(\\alpha))$, $B(\\beta, f(\\beta))$에서 만나고, 직선 $x=\\dfrac{\\alpha+\\beta}{2}$가 두 그래프 $y=f(x)$, $y=g(x)$와 만나는 점을 각각 $P, Q$라 하자. 두 점 $C(\\alpha, 0)$, $D(\\beta, 0)$에 대하여 $\\overline{CD}=3$일 때, 선분 $PQ$의 길이는? [5.2점]",
    "choices": [
      "$3$",
      "$\\dfrac{9}{2}$",
      "$6$",
      "$\\dfrac{15}{2}$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y=f(x)$와 직선 $y=g(x)$의 교점의 $x$좌표가 $\\alpha, \\beta$이고 $f(x)$의 최고차항의 계수가 $4$, $g(x)$는 일차식이므로\n$f(x)-g(x)=4(x-\\alpha)(x-\\beta)$이다.\n직선 $x=\\dfrac{\\alpha+\\beta}{2}$와 두 그래프의 교점 $P, Q$의 $y$좌표는 각각 $f\\left(\\dfrac{\\alpha+\\beta}{2}\\right)$, $g\\left(\\dfrac{\\alpha+\\beta}{2}\\right)$이므로\n$\\overline{PQ}=\\left|f\\left(\\dfrac{\\alpha+\\beta}{2}\\right)-g\\left(\\dfrac{\\alpha+\\beta}{2}\\right)\\right|=\\left|4\\left(\\dfrac{\\alpha-\\beta}{2}\\right)\\left(\\dfrac{\\beta-\\alpha}{2}\\right)\\right|=(\\beta-\\alpha)^2$\n한편 $\\overline{CD}=|\\beta-\\alpha|=3$이므로 $\\overline{PQ}=3^2=9$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "기호 교점 A(α, f(α)), B(β, f(β))와 중점 수직선 x=(α+β)/2 위의 두 점 P, Q 사이의 선분 PQ를 표시하는 기하 도형이므로 작도 명세를 기술한다.",
      "spec": "아래로 볼록한 포물선 y=f(x)(파란색)와 우상향 직선 y=g(x)(검정색)가 두 점 A, B에서 만난다. x축 위에 수선의 발 C(α, 0), D(β, 0)을 점선으로 내리고, 중점 x=(α+β)/2의 수직 점선이 포물선과 만나는 점 P, 직선과 만나는 점 Q를 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차함수 인수정리와 중점 대입만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 두 교점의 중점 $x=\\frac{\\alpha+\\beta}{2}$에서의 함숫값 차 $\\overline{PQ}$를 인수정리 $f(x)-g(x)=4(x-\\alpha)(x-\\beta)$로 해석해 $\\overline{CD}^2$과 연결하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)-g(x)=4(x-\\alpha)(x-\\beta)$를 세우고 $x=\\frac{\\alpha+\\beta}{2}$를 대입해 $\\overline{PQ}=(\\beta-\\alpha)^2$을 도출한다.",
    "decisiveStep": "$\\overline{CD}=|\\beta-\\alpha|=3$을 대입해 $\\overline{PQ}=3^2=9$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$f(x)-g(x)=4(x-\\alpha)(x-\\beta)$를 세우고 $x=\\frac{\\alpha+\\beta}{2}$를 대입해 $\\overline{PQ}=(\\beta-\\alpha)^2$을 도출한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "선분 $PQ$의 길이는?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$f(x)-g(x)=4(x-\\alpha)(x-\\beta)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 함수의 교점 x좌표 α, β를 이용해 f(x)-g(x)를 인수분해 형태로 작성함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=4x^2+px+q$의 그래프와 일차함수 $y=g(x)$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 두 점 $A(\\alpha, f(\\alpha))$, $B(\\beta, f(\\beta))$에서 만나고"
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
    "rpmPrimaryRecordId": "H1-RPM-033",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "wide",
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
    "content": "[서·논술형 1] 다항식 $f(x)$에 대하여 등식 $(x-1)(x^2-3)f(x)=x^8+ax^4+b$가 $x$의 값에 관계없이 항상 성립할 때, 상수 $a, b$에 대하여 $a^2+b^2$의 값을 구하는 과정을 서술하시오. [4.0점]",
    "choices": [],
    "answer": "$181$",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로 양변에 $x=1$을 대입하면\n$0=1+a+b\\implies a+b=-1$\n또한 $x^2=3$ (즉 $x=\\sqrt{3}$ 또는 $x=-\\sqrt{3}$)을 대입하면\n$0=(x^2)^4+a(x^2)^2+b=3^4+3^2a+b=81+9a+b\\implies 9a+b=-81$\n두 식을 빼면 $8a=-80\\implies a=-10$, $b=-1-(-10)=9$이다.\n따라서 $a^2+b^2=(-10)^2+9^2=100+81=181$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 항등식 수치대입 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 연립일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무명 다항식 $f(x)$를 소거하기 위해 $x=1$과 $x^2=3$을 항등식에 수치대입하여 $a, b$를 연립해 구하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "좌변이 $0$이 되는 $x=1$과 $x^2=3$을 대입해 $a+b=-1$, $9a+b=-81$을 연립한다.",
    "decisiveStep": "$8a=-80\\implies a=-10, b=9$를 구해 $a^2+b^2=181$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "좌변이 $0$이 되는 $x=1$과 $x^2=3$을 대입해 $a+b=-1$, $9a+b=-81$을 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$a^2+b^2$의 값을 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "주어진 등식이 $x$에 대한 항등식이므로 양변에 $x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "인수 x-1과 x^2-3이 0이 되는 값을 대입해 f(x)를 소거함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$의 값에 관계없이 항상 성립할 때"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b$에 대하여"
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
    "rpmPrimaryRecordId": "H1-RPM-008",
    "subUnit": "항등식과 계수비교",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "켤레복소수"
    ],
    "content": "[서·논술형 2] $0$이 아닌 복소수 $x+yi$ ($x, y$는 실수)에 대하여 $\\dfrac{2}{x+yi}=a+bi$ ($a, b$는 실수)라 하자. $a^2+b^2=12$일 때, $x^2+y^2$의 값을 구하는 과정을 서술하시오. (단, $i=\\sqrt{-1}$) [5.0점]",
    "choices": [],
    "answer": "$\\dfrac{1}{3}$",
    "solution": "분모와 분자에 $x-yi$를 곱하여 실수화하면\n$\\dfrac{2}{x+yi}=\\dfrac{2(x-yi)}{(x+yi)(x-yi)}=\\dfrac{2x}{x^2+y^2}-\\dfrac{2y}{x^2+y^2}i=a+bi$\n$x, y, a, b$가 실수이므로 $a=\\dfrac{2x}{x^2+y^2}$, $b=-\\dfrac{2y}{x^2+y^2}$이다.\n따라서\n$a^2+b^2=\\dfrac{4x^2+4y^2}{(x^2+y^2)^2}=\\dfrac{4(x^2+y^2)}{(x^2+y^2)^2}=\\dfrac{4}{x^2+y^2}=12$\n그러므로 $x^2+y^2=\\dfrac{4}{12}=\\dfrac{1}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 역수의 실수화와 노름 계산 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화와 제곱합 정리만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $\\frac{2}{x+yi}$의 분모를 실수화해 실수부·허수부 제곱합이 $\\frac{4}{x^2+y^2}$임을 보인 뒤 $x^2+y^2$을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{2}{x+yi}=\\frac{2x-2yi}{x^2+y^2}$에서 $a^2+b^2=\\frac{4(x^2+y^2)}{(x^2+y^2)^2}=\\frac{4}{x^2+y^2}$을 도출한다.",
    "decisiveStep": "$\\frac{4}{x^2+y^2}=12$에서 $x^2+y^2=\\frac{1}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$\\frac{2}{x+yi}=\\frac{2x-2yi}{x^2+y^2}$에서 $a^2+b^2=\\frac{4(x^2+y^2)}{(x^2+y^2)^2}=\\frac{4}{x^2+y^2}$을 도출한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$x^2+y^2$의 값을 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "분모와 분자에 $x-yi$를 곱하여 실수화하면",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수를 곱해 실수부분과 허수부분을 구함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$0$이 아닌 복소수 $x+yi$ ($x, y$는 실수)에 대하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$a, b$는 실수"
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
    "rpmPrimaryRecordId": "H1-RPM-024",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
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
      "접선 조건"
    ],
    "content": "[서·논술형 3] 이차함수 $y=x^2+2ax+a^2-4a+3$의 그래프가 실수 $a$의 값에 관계없이 직선 $y=mx+n$과 항상 접할 때, 상수 $m, n$에 대하여 $m+n$의 값을 구하는 과정을 서술하시오. [5.0점]",
    "choices": [],
    "answer": "$3$",
    "solution": "이차함수와 직선이 접하므로 방정식 $x^2+2ax+a^2-4a+3=mx+n$, 즉\n$x^2+(2a-m)x+(a^2-4a+3-n)=0$이 중근을 가져야 한다.\n판별식 $D=0$에서\n$D=(2a-m)^2-4(a^2-4a+3-n)$\n$=4a^2-4ma+m^2-4a^2+16a-12+4n$\n$=(16-4m)a+(m^2+4n-12)=0$\n이 등식이 실수 $a$의 값에 관계없이 항상 성립하므로 $a$에 대한 항등식이다.\n따라서 $16-4m=0\\implies m=4$\n$4^2+4n-12=0\\implies 4n=-4\\implies n=-1$\n그러므로 $m+n=4+(-1)=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 접선 조건 및 항등식 결합 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 $D=0$ 정리 후 $a$에 대한 항등식 계수 비교로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 접선 조건 $D=0$을 먼저 세운 뒤 그 식이 임의의 실수 $a$에 대한 항등식임을 이용해 직선의 기울기 $m$과 절편 $n$을 동시에 결정하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$x^2+(2a-m)x+(a^2-4a+3-n)=0$의 판별식 $D=0$을 $a$에 대해 정리한다.",
    "decisiveStep": "$(16-4m)a+(m^2+4n-12)=0$에서 $m=4, n=-1$을 구해 $m+n=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2+(2a-m)x+(a^2-4a+3-n)=0$의 판별식 $D=0$을 $a$에 대해 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$m+n$의 값을 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$에서",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+2ax+a^2-4a+3$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "직선 $y=mx+n$과 항상 접할 때"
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
    "rpmPrimaryRecordId": "H1-RPM-036",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "wide",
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
    "content": "[서·논술형 4] 어떤 직육면체의 가로의 길이, 세로의 길이, 높이를 세 근으로 하는 삼차방정식이 $x^3-4\\sqrt{3}x^2+14x+k=0$일 때, 이 직육면체의 서로 다른 두 꼭짓점 사이의 거리의 최댓값을 구하는 과정을 서술하시오. (단, $k$는 상수이다.) [6.0점]",
    "choices": [],
    "answer": "$2\\sqrt{5}$",
    "solution": "직육면체의 가로의 길이, 세로의 길이, 높이를 각각 $\\alpha, \\beta, \\gamma$라 하면 $\\alpha, \\beta, \\gamma$는 삼차방정식 $x^3-4\\sqrt{3}x^2+14x+k=0$의 세 근이다.\n삼차방정식의 근과 계수의 관계에 의하여\n$\\alpha+\\beta+\\gamma=4\\sqrt{3}$, $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=14$\n직육면체의 서로 다른 두 꼭짓점 사이의 거리의 최댓값은 직육면체의 대각선의 길이 $\\sqrt{\\alpha^2+\\beta^2+\\gamma^2}$이다.\n$\\alpha^2+\\beta^2+\\gamma^2=(\\alpha+\\beta+\\gamma)^2-2(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)$\n$=(4\\sqrt{3})^2-2\\cdot 14=48-28=20$\n따라서 구하는 거리의 최댓값은 $\\sqrt{20}=2\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 근과 계수의 관계 및 직육면체 대각선 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 제곱합 변형만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체 세 모서리를 삼차방정식의 세 근으로 놓고 삼차방정식의 근과 계수의 관계와 곱셈 공식 변형으로 대각선 길이(두 꼭짓점 사이 거리의 최댓값)를 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "세 근 $\\alpha, \\beta, \\gamma$에 대하여 $\\alpha+\\beta+\\gamma=4\\sqrt{3}$, $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=14$를 이용한다.",
    "decisiveStep": "대각선 길이 $\\sqrt{(\\alpha+\\beta+\\gamma)^2-2(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)}=\\sqrt{48-28}=2\\sqrt{5}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "도형·함수 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "세 근 $\\alpha, \\beta, \\gamma$에 대하여 $\\alpha+\\beta+\\gamma=4\\sqrt{3}$, $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=14$를 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_중간_고1_유사2_Q24",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "거리의 최댓값을 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "삼차방정식의 근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "세 근으로 하는 삼차방정식이 $x^3-4\\sqrt{3}x^2+14x+k=0$일 때"
          }
        ],
        "condition": [
          {
            "term": "직육면체",
            "src": "stem",
            "quote": "어떤 직육면체의 가로의 길이, 세로의 길이, 높이를"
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
    "rpmPrimaryRecordId": "H1-RPM-044",
    "subUnit": "방정식과 부등식의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  }
];
