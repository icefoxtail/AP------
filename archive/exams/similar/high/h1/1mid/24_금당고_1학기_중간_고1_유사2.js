/* 2024학년도 금당고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "24_금당고_1학기_중간_고1_유사2";
window.examDisplayTitle = "24_금당고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "24_금당고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/24_금당고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 19,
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
    "points": 4,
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
    "content": "두 다항식 $A=2x^2-3xy+y^2$, $B=x^2+5xy-4y^2$에 대하여 $2A-3B$를 간단히 하였을 때, $xy$의 계수와 $y^2$의 계수의 합은? [4.0점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$2A-3B=2(2x^2-3xy+y^2)-3(x^2+5xy-4y^2)$\n$=(4x^2-6xy+2y^2)-(3x^2+15xy-12y^2)=x^2-21xy+14y^2$\n따라서 $xy$의 계수는 $-21$, $y^2$의 계수는 $14$이므로 그 합은 $-21+14=-7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리와 계수 합산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차다항식의 일차결합 $2A-3B$를 계산한 뒤 특정 항들의 계수의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-3B$를 동류항 정리해 $x^2-21xy+14y^2$을 얻고 $xy, y^2$ 계수를 더한다.",
    "decisiveStep": "$-21+14=-7$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2A-3B$를 동류항 정리해 $x^2-21xy+14y^2$을 얻고 $xy, y^2$ 계수를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$xy$의 계수와 $y^2$의 계수의 합은?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "따라서 $xy$의 계수는 $-21$, $y^2$의 계수는 $14$이므로",
            "evidenceType": "IMPLIED",
            "justification": "동류항끼리 정리해 두 항의 계수를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^2-3xy+y^2$, $B=x^2+5xy-4y^2$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$xy$의 계수와 $y^2$의 계수의"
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
    "content": "다항식 $P(x)=2x^3-3x^2+ax+1$을 $x-2$로 나누었을 때의 나머지가 $9$일 때, $P(x)$를 $x+1$로 나누었을 때의 나머지는? (단, $a$는 상수) [4.0점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "②",
    "solution": "나머지정리에 의하여 $P(2)=2\\cdot 2^3-3\\cdot 2^2+2a+1=16-12+2a+1=2a+5=9$\n따라서 $2a=4\\implies a=2$이다.\n$P(x)=2x^3-3x^2+2x+1$을 $x+1$로 나누었을 때의 나머지는\n$P(-1)=2(-1)^3-3(-1)^2+2(-1)+1=-2-3-2+1=-6$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 2단계 적용 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 두 번만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 미정계수 $a$를 먼저 결정한 뒤 다른 일차식 $x+1$로 나눈 나머지를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$P(2)=9$에서 $a=2$를 구한 뒤 $P(-1)$을 계산한다.",
    "decisiveStep": "$P(-1)=-2-3-2+1=-6$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(2)=9$에서 $a=2$를 구한 뒤 $P(-1)$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q02",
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
            "quote": "나머지정리에 의하여 $P(2)=2\\cdot 2^3-3\\cdot 2^2+2a+1=16-12+2a+1=2a+5=9$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=2x^3-3x^2+ax+1$을"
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
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "content": "이차방정식 $x^2-6x+7=0$의 두 근을 $\\alpha, \\beta$ ($\\alpha < \\beta$)라 할 때, $\\beta-\\alpha+\\alpha\\beta$의 값은? [4.0점]",
    "choices": [
      "$7-2\\sqrt{2}$",
      "$7-\\sqrt{2}$",
      "$7$",
      "$7+\\sqrt{2}$",
      "$7+2\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=6$, $\\alpha\\beta=7$이다.\n$(\\beta-\\alpha)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=6^2-4\\cdot 7=36-28=8$\n$\\alpha < \\beta$이므로 $\\beta-\\alpha=\\sqrt{8}=2\\sqrt{2}$이다.\n따라서 $\\beta-\\alpha+\\alpha\\beta=2\\sqrt{2}+7=7+2\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 두 근의 차 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 변형과 부호 판정만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 크기 조건 $\\alpha<\\beta$가 주어졌을 때 근과 계수의 관계로 $\\beta-\\alpha+\\alpha\\beta$를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\alpha+\\beta=6, \\alpha\\beta=7$을 구하고 $(\\beta-\\alpha)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=8$에서 $\\beta-\\alpha=2\\sqrt{2}$를 얻는다.",
    "decisiveStep": "$\\beta-\\alpha+\\alpha\\beta=7+2\\sqrt{2}$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=6, \\alpha\\beta=7$을 구하고 $(\\beta-\\alpha)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=8$에서 $\\beta-\\alpha=2\\sqrt{2}$를 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\beta-\\alpha+\\alpha\\beta$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=6$, $\\alpha\\beta=7$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-6x+7=0$의 두 근을 $\\alpha, \\beta$ ($\\alpha < \\beta$)라 할 때"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "$\\alpha < \\beta$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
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
    "content": "이차함수 $y=-2x^2+8x-3$의 최댓값은? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$y=-2x^2+8x-3=-2(x^2-4x+4)+8-3=-2(x-2)^2+5$\n이차항의 계수가 음수이므로 $x=2$일 때 최댓값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 최댓값 기본 문항이다."
    },
    "solutionPlan": {
      "kind": "polynomial-spike-v1",
      "title": "이차함수 y = -2(x-2)² + 5의 최댓값",
      "width": 360,
      "height": 230,
      "domain": [
        -1,
        5
      ],
      "range": [
        -4,
        7
      ],
      "functions": [
        {
          "expr": "-2*(x-2)^2 + 5",
          "label": "y=-2x²+8x-3",
          "color": "#2563eb"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 5,
          "label": "(2, 5) 최대"
        }
      ],
      "axes": true,
      "grid": true
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 이차함수를 완전제곱식으로 변형해 꼭짓점의 $y$좌표로 최댓값을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=-2x^2+8x-3=-2(x-2)^2+5$로 표준형 변형한다.",
    "decisiveStep": "위로 볼록한 포물선의 꼭짓점에서 최댓값 $5$를 읽는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=-2x^2+8x-3=-2(x-2)^2+5$로 표준형 변형한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=-2x^2+8x-3=-2(x^2-4x+4)+8-3=-2(x-2)^2+5$",
            "evidenceType": "IMPLIED",
            "justification": "일반형 이차함수를 표준형으로 변형해 꼭짓점을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-2x^2+8x-3$의"
          }
        ],
        "condition": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-2x^2+8x-3$의"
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
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/24_금당고_1학기_중간_고1_유사2/q4-solution.plan.json",
    "solutionImage": "assets/images/24_금당고_1학기_중간_고1_유사2/q4-solution.svg",
    "solutionImageSize": "full"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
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
      "실수부·허수부"
    ],
    "content": "다음 중 옳지 않은 것은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$5-3i$의 허수부분은 $-3$이다.",
      "실수 $0$의 켤레복소수는 $0$이다.",
      "$\\sqrt{-4}\\times\\sqrt{-9}= -\\dfrac{12}{2}$이다.",
      "$\\dfrac{\\sqrt{12}}{\\sqrt{-3}}=2i$이다.",
      "$i+i^2+i^3+i^4=0$이다."
    ],
    "answer": "④",
    "solution": "① $5-3i$의 실수부분은 $5$, 허수부분은 $-3$이다. (옳다)\n② $0=0+0i$의 켤레복소수는 $0-0i=0$이다. (옳다)\n③ $\\sqrt{-4}\\times\\sqrt{-9}=2i\\times 3i=6i^2=-6$이다. (옳다)\n④ $\\dfrac{\\sqrt{12}}{\\sqrt{-3}}=\\dfrac{2\\sqrt{3}}{\\sqrt{3}i}=\\dfrac{2}{i}=-2i$이므로 $2i$가 아니다. (옳지 않다)\n⑤ $i+i^2+i^3+i^4=i-1-i+1=0$이다. (옳다)\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수와 음수의 제곱근 기본 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 보기 계산 검증만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 실수·허수부분, 켤레복소수, 음수의 제곱근의 곱셈·나눗셈 부호 규칙을 종합 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 보기를 복소수 정의와 음수 제곱근 계산 규칙으로 검증한다.",
    "decisiveStep": "④에서 $\\frac{\\sqrt{12}}{\\sqrt{-3}}=-\\sqrt{\\frac{12}{-3}}=-2i$이므로 부호가 틀렸음을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "다섯 보기를 복소수 정의와 음수 제곱근 계산 규칙으로 검증한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "허수단위",
            "src": "solution",
            "quote": "$\\dfrac{\\sqrt{12}}{\\sqrt{-3}}=\\dfrac{2\\sqrt{3}}{\\sqrt{3}i}=\\dfrac{2}{i}=-2i$이므로",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근을 허수단위 i로 고쳐 나눗셈 부호를 판별함"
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
            "term": "허수단위",
            "src": "stem",
            "quote": "단, $i=\\sqrt{-1}$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_OPERATION_AUDIT"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "이차방정식",
      "복소수 근",
      "허근"
    ],
    "content": "계수가 실수인 이차방정식 $x^2+ax+b=0$의 한 근이 $2+\\sqrt{5}i$일 때, $b-a$의 값은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$5$",
      "$9$",
      "$13$",
      "$17$",
      "$21$"
    ],
    "answer": "③",
    "solution": "계수가 실수인 이차방정식의 한 근이 $2+\\sqrt{5}i$이므로 다른 한 근은 켤레복소수인 $2-\\sqrt{5}i$이다.\n근과 계수의 관계에 의하여\n$-a=(2+\\sqrt{5}i)+(2-\\sqrt{5}i)=4\\implies a=-4$\n$b=(2+\\sqrt{5}i)(2-\\sqrt{5}i)=2^2-(\\sqrt{5}i)^2=4+5=9$\n따라서 $b-a=9-(-4)=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실계수 이차방정식 켤레근 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 설정 후 근과 계수의 관계 적용으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실계수 이차방정식의 한 허근으로부터 켤레근을 구해 두 미정계수 $a, b$를 모두 결정하고 $b-a$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "다른 한 근 $2-\\sqrt{5}i$를 이용해 $-a=4, b=4+5=9$를 구한다.",
    "decisiveStep": "$b-a=9-(-4)=13$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "다른 한 근 $2-\\sqrt{5}i$를 이용해 $-a=4, b=4+5=9$를 구한다."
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
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$b-a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "다른 한 근은 켤레복소수인 $2-\\sqrt{5}i$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "계수가 실수인 이차방정식 $x^2+ax+b=0$의 한 근이 $2+\\sqrt{5}i$일 때"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "계수가 실수인"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "임의의 실수 $x$에 대하여 등식 $x^3+ax^2+bx-12=(x+3)(x^2-2x-4)$가 성립할 때, 두 상수 $a, b$에 대하여 $ab$의 값은? [4.2점]",
    "choices": [
      "$-16$",
      "$-14$",
      "$-12$",
      "$-10$",
      "$-8$"
    ],
    "answer": "④",
    "solution": "우변을 전개하면\n$(x+3)(x^2-2x-4)=x^3-2x^2-4x+3x^2-6x-12=x^3+x^2-10x-12$\n임의의 실수 $x$에 대하여 성립하므로 양변의 계수를 비교하면 $a=1$, $b=-10$이다.\n따라서 $ab=1\\cdot (-10)=-10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차항등식 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "우변 전개 후 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식의 우변을 전개해 좌변과 계수를 비교하여 $a, b$의 곱 $ab$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x+3)(x^2-2x-4)$를 전개해 $x^3+x^2-10x-12$를 얻는다.",
    "decisiveStep": "$a=1, b=-10$에서 $ab=-10$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$(x+3)(x^2-2x-4)$를 전개해 $x^3+x^2-10x-12$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "양변의 계수를 비교하면 $a=1$, $b=-10$이다.",
            "evidenceType": "IMPLIED",
            "justification": "우변 전개 후 동류항의 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $x^3+ax^2+bx-12=(x+3)(x^2-2x-4)$가 성립할 때"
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
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "rpmPrimaryRecordId": "H1-RPM-007"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "다항식 $f(x)$를 $x^2-3x+2$로 나누었을 때의 나머지가 $2x+2$이고, $x^2-x-6$으로 나누었을 때의 나머지가 $-x+5$이다. $f(x)$를 $x^2-4x+3$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(-2)$의 값은? [4.4점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$x^2-3x+2=(x-1)(x-2)$이므로 $f(x)=(x-1)(x-2)Q_1(x)+2x+2$에서 $f(1)=4$이다.\n$x^2-x-6=(x-3)(x+2)$이므로 $f(x)=(x-3)(x+2)Q_2(x)-x+5$에서 $f(3)=2$이다.\n$f(x)$를 $x^2-4x+3=(x-1)(x-3)$으로 나누었을 때의 나머지를 $R(x)=ax+b$라 하면\n$f(1)=a+b=4$, $f(3)=3a+b=2$\n두 식을 빼면 $2a=-2\\implies a=-1$, $b=5$이므로 $R(x)=-x+5$이다.\n따라서 $R(-2)=-(-2)+5=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 나눗셈과 나머지정리 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 수치대입 연립방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식으로 나눈 나머지 조건에서 각각 필요한 일차식 인수 근 $x=1$과 $x=3$의 함숫값을 뽑아낸 뒤 새 이차식으로 나눈 나머지의 함숫값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-3x+2=(x-1)(x-2)$와 $x^2-x-6=(x-3)(x+2)$에서 $f(1)=4, f(3)=2$를 추출한다.",
    "decisiveStep": "$R(x)=ax+b$에서 $a=-1, b=5$를 구해 $R(-2)=7$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$x^2-3x+2=(x-1)(x-2)$와 $x^2-x-6=(x-3)(x+2)$에서 $f(1)=4, f(3)=2$를 추출한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(-2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$f(1)=a+b=4$, $f(3)=3a+b=2$",
            "evidenceType": "IMPLIED",
            "justification": "인수분해된 이차식의 근을 대입해 일차나머지 계수를 연립함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x^2-3x+2$로 나누었을 때의 나머지가 $2x+2$이고"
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
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "사칙연산"
    ],
    "content": "$\\sqrt{-3}\\sqrt{-12}+\\dfrac{\\sqrt{-27}}{\\sqrt{-3}}+\\dfrac{\\sqrt{18}}{\\sqrt{-2}}-\\sqrt{(-3)^2}$의 값은? (단, $i=\\sqrt{-1}$) [4.4점]",
    "choices": [
      "$-6-3i$",
      "$-6+3i$",
      "$-3i$",
      "$3i$",
      "$6-3i$"
    ],
    "answer": "①",
    "solution": "각 항을 허수단위 $i$를 이용하여 정리하면\n$\\sqrt{-3}\\sqrt{-12}=\\sqrt{3}i\\cdot 2\\sqrt{3}i=6i^2=-6$\n$\\dfrac{\\sqrt{-27}}{\\sqrt{-3}}=\\dfrac{3\\sqrt{3}i}{\\sqrt{3}i}=3$\n$\\dfrac{\\sqrt{18}}{\\sqrt{-2}}=\\dfrac{3\\sqrt{2}}{\\sqrt{2}i}=\\dfrac{3}{i}=-3i$\n$\\sqrt{(-3)^2}=\\sqrt{9}=3$\n따라서 구하는 값은 $-6+3-3i-3=-6-3i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 사칙연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 항을 $i$로 변환해 계산하는 것으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근의 곱셈·나눗셈 부호 예외 조건과 $\\sqrt{(-3)^2}=3$을 함께 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{-3}\\sqrt{-12}=-6$, $\\frac{\\sqrt{-27}}{\\sqrt{-3}}=3$, $\\frac{\\sqrt{18}}{\\sqrt{-2}}=-3i$, $\\sqrt{(-3)^2}=3$을 각각 계산한다.",
    "decisiveStep": "$-6+3-3i-3=-6-3i$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$\\sqrt{-3}\\sqrt{-12}=-6$, $\\frac{\\sqrt{-27}}{\\sqrt{-3}}=3$, $\\frac{\\sqrt{18}}{\\sqrt{-2}}=-3i$, $\\sqrt{(-3)^2}=3$을 각각 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\sqrt{-3}\\sqrt{-12}+\\dfrac{\\sqrt{-27}}{\\sqrt{-3}}+\\dfrac{\\sqrt{18}}{\\sqrt{-2}}-\\sqrt{(-3)^2}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "허수단위",
            "src": "solution",
            "quote": "각 항을 허수단위 $i$를 이용하여 정리하면",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근을 허수단위 i로 고쳐 계산함"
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
            "term": "제곱근",
            "src": "stem",
            "quote": "$\\sqrt{-3}\\sqrt{-12}+\\dfrac{\\sqrt{-27}}{\\sqrt{-3}}+\\dfrac{\\sqrt{18}}{\\sqrt{-2}}-\\sqrt{(-3)^2}$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_OPERATION_NEGATIVE_ROOT"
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
    "content": "$2x-3y=1$을 만족시키는 모든 실수 $x, y$에 대하여 등식 $ax+by=4$가 항상 성립할 때, 두 상수 $a, b$에 대하여 $a+b$의 값은? [4.4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$2x-3y=1$에서 $x=\\dfrac{3y+1}{2}$이다.\n이를 $ax+by=4$에 대입하여 $y$에 대하여 정리하면\n$a\\cdot\\dfrac{3y+1}{2}+by=4\\implies \\left(\\dfrac{3}{2}a+b\\right)y+\\left(\\dfrac{1}{2}a-4\\right)=0$\n이 등식이 모든 실수 $y$에 대하여 성립하므로\n$\\dfrac{1}{2}a-4=0\\implies a=8$\n$\\dfrac{3}{2}(8)+b=0\\implies b=-12$\n따라서 $a+b=8+(-12)=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부 일차항등식 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "한 문자 소거 후 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차 관계식 $2x-3y=1$을 소거 대입해 한 문자 $y$에 대한 항등식으로 바꾼 뒤 미정계수 $a, b$를 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=\\frac{3y+1}{2}$를 $ax+by=4$에 대입해 $y$에 대한 항등식으로 정리한다.",
    "decisiveStep": "$\\frac{a}{2}=4\\implies a=8$과 $\\frac{3}{2}a+b=0\\implies b=-12$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$x=\\frac{3y+1}{2}$를 $ax+by=4$에 대입해 $y$에 대한 항등식으로 정리한다."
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
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q10",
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
            "term": "계수비교",
            "src": "solution",
            "quote": "이 등식이 모든 실수 $y$에 대하여 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "한 문자로 정리한 뒤 일차항 계수와 상수항을 0으로 놓음"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $ax+by=4$가 항상 성립할 때"
          }
        ],
        "condition": [
          {
            "term": "관계",
            "src": "stem",
            "quote": "$2x-3y=1$을 만족시키는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.4,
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
    "content": "모든 실수 $x$에 대하여 등식 $x^6=a_0+a_1(x-2)+a_2(x-2)^2+\\cdots+a_6(x-2)^6$이 성립할 때, $a_0+a_2+a_4+a_6$의 값은? (단, $a_0, a_1, \\dots, a_6$은 상수이다.) [4.4점]",
    "choices": [
      "$361$",
      "$362$",
      "$363$",
      "$364$",
      "$365$"
    ],
    "answer": "⑤",
    "solution": "주어진 항등식의 양변에 $x=3$을 대입하면\n$3^6=a_0+a_1+a_2+a_3+a_4+a_5+a_6=729$\n양변에 $x=1$을 대입하면\n$1^6=a_0-a_1+a_2-a_3+a_4-a_5+a_6=1$\n두 식을 변끼리 더하면\n$2(a_0+a_2+a_4+a_6)=729+1=730$\n따라서 $a_0+a_2+a_4+a_6=365$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 수치대입 계수 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=3, 1$ 대입 후 연립 덧셈만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-2)$의 거듭제곱으로 전개된 항등식에서 짝수 번째 계수의 합을 구하기 위해 $x=3$과 $x=1$을 대입하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x-2=1$이 되는 $x=3$과 $x-2=-1$이 되는 $x=1$을 항등식에 대입한다.",
    "decisiveStep": "두 식 $(3^6)+(1^6)=2(a_0+a_2+a_4+a_6)$에서 합 $\\frac{729+1}{2}=365$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x-2=1$이 되는 $x=3$과 $x-2=-1$이 되는 $x=1$을 항등식에 대입한다."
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
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a_0+a_2+a_4+a_6$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "주어진 항등식의 양변에 $x=3$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x-2=1과 x-2=-1이 되는 값을 대입해 짝수항 계수 합을 구함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 등식 $x^6=a_0+a_1(x-2)+a_2(x-2)^2+\\cdots+a_6(x-2)^6$이 성립할 때"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a_0, a_1, \\dots, a_6$은 상수이다."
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "content": "두 실수 $a, b$에 대하여 등식 $(i-2i^2)+(i^3-2i^4)+(i^5-2i^6)+\\cdots+(i^{17}-2i^{18})=a+bi$가 성립할 때, $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$i^2=-1, i^3=-i, i^4=1$이므로\n$(i-2i^2)+(i^3-2i^4)=(i+2)+(-i-2)=0$\n$i^4=1$이므로 연속한 두 괄호씩 묶으면 처음 $8$개의 괄호는 모두 합이 $0$이 된다.\n따라서 남는 마지막 괄호는 $i^{17}-2i^{18}=i-2(-1)=2+i=a+bi$이다.\n$a, b$가 실수이므로 $a=2, b=1$이고 $a+b=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 $i$의 주기성 급수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2괄호 주기 상쇄와 남은 항 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수·짝수 거듭제곱 $i$의 차에 대한 주기성을 이용해 인접한 두 괄호의 합이 $0$으로 상쇄됨을 파악해 마지막 항만 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(i-2i^2)+(i^3-2i^4)=0$임을 확인해 처음 $8$개 괄호의 합을 소거한다.",
    "decisiveStep": "남은 $9$번째 괄호 $i^{17}-2i^{18}=2+i$에서 $a+b=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$(i-2i^2)+(i^3-2i^4)=0$임을 확인해 처음 $8$개 괄호의 합을 소거한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q12",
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
            "term": "주기",
            "src": "solution",
            "quote": "$i^4=1$이므로 연속한 두 괄호씩 묶으면",
            "evidenceType": "IMPLIED",
            "justification": "i^4=1 주기를 이용해 두 괄호씩 0으로 상쇄함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(i-2i^2)+(i^3-2i^4)+(i^5-2i^6)+\\cdots+(i^{17}-2i^{18})=a+bi$가 성립할 때"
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
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "오른쪽 그림과 같이 최고차항의 계수가 $-2$인 이차함수 $y=f(x)$의 그래프와 직선 $y=g(x)$가 만나는 두 점의 $x$좌표는 $-a+1$과 $a+5$이다. $h(x)=f(x)-g(x)$라 할 때, 함수 $y=h(x)$의 최댓값을 $P(a)$라 하자. $P(2)$의 값은? (단, $a > -2$) [4.6점]",
    "choices": [
      "$32$",
      "$34$",
      "$36$",
      "$38$",
      "$40$"
    ],
    "answer": "①",
    "solution": "$h(x)=f(x)-g(x)$는 최고차항의 계수가 $-2$인 이차함수이고, $h(x)=0$의 두 근이 $-a+1$과 $a+5$이므로\n$h(x)=-2(x+a-1)(x-a-5)$이다.\n대칭축은 두 근의 중점인 $x=\\dfrac{(-a+1)+(a+5)}{2}=3$이므로 $x=3$에서 최댓값 $P(a)$를 갖는다.\n$P(a)=h(3)=-2(3+a-1)(3-a-5)=-2(a+2)(-a-2)=2(a+2)^2$\n따라서 $P(2)=2(2+2)^2=32$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "기호 교점 x좌표(-a+1, a+5)를 갖는 위로 볼록 포물선과 직선의 교점 도형은 기호 축 눈금 라벨링이 필요하므로 작도 명세를 기술한다.",
      "spec": "위로 볼록한 포물선 y=f(x)(파란색)와 직선 y=g(x)(검정색)가 서로 다른 두 점에서 만나고, 두 교점에서 x축에 내린 점선의 x좌표를 각각 -a+1과 a+5로 표기한다. 면 채움은 하지 않는다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차함수 식 설정과 대칭축 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 포물선과 직선의 교점 $x$좌표로부터 차함수 $h(x)=f(x)-g(x)$를 인수분해 형태로 세우고 중점에서 최댓값 $P(a)$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$h(x)=-2(x+a-1)(x-a-5)$의 축 $x=3$에서 $P(a)=h(3)=2(a+2)^2$을 구한다.",
    "decisiveStep": "$P(2)=2(2+2)^2=32$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$h(x)=-2(x+a-1)(x-a-5)$의 축 $x=3$에서 $P(a)=h(3)=2(a+2)^2$을 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$P(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "대칭축은 두 근의 중점인 $x=\\dfrac{(-a+1)+(a+5)}{2}=3$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차함수의 두 x절편 중점에서 최댓값을 가짐을 이용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "최고차항의 계수가 $-2$인 이차함수 $y=f(x)$의 그래프와 직선 $y=g(x)$가"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "만나는 두 점의 $x$좌표는 $-a+1$과 $a+5$이다."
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
    "image": "assets/images/24_금당고_1학기_중간_고1_유사2/q13-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/24_금당고_1학기_중간_고1_유사2/q13-problem.plan.json"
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
    "content": "세 실수 $a, b, c$가 $a+b+c=3\\sqrt{3}$, $a^2+b^2+c^2=9$를 만족시킬 때, $abc$의 값은? [4.8점]",
    "choices": [
      "$2\\sqrt{3}$",
      "$3\\sqrt{3}$",
      "$4\\sqrt{3}$",
      "$5\\sqrt{3}$",
      "$6\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$에서\n$(3\\sqrt{3})^2=9+2(ab+bc+ca)\\implies 27=9+2(ab+bc+ca)\\implies ab+bc+ca=9$\n따라서 $a^2+b^2+c^2-ab-bc-ca=9-9=0$이다.\n$\\dfrac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$이고 $a, b, c$가 실수이므로 $a=b=c$이다.\n$3a=3\\sqrt{3}\\implies a=b=c=\\sqrt{3}$이므로 $abc=(\\sqrt{3})^3=3\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형과 실수 완전제곱식 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 변형과 실수 조건 적용만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 실수의 합과 제곱합으로부터 $ab+bc+ca=a^2+b^2+c^2$임을 도출해 세 수가 모두 같음을 보이고 $abc$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$ab+bc+ca=9$를 구해 $a^2+b^2+c^2-ab-bc-ca=0\\implies a=b=c$를 도출한다.",
    "decisiveStep": "$a=b=c=\\sqrt{3}$에서 $abc=3\\sqrt{3}$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$ab+bc+ca=9$를 구해 $a^2+b^2+c^2-ab-bc-ca=0\\implies a=b=c$를 도출한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$abc$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$\\dfrac{1}{2}\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$",
            "evidenceType": "IMPLIED",
            "justification": "세 완전제곱식의 합이 0임을 이용해 a=b=c를 도출함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "세 실수 $a, b, c$가"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$a+b+c=3\\sqrt{3}$, $a^2+b^2+c^2=9$를 만족시킬 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "$a, b$가 서로 다른 실수일 때, 두 이차함수 $f(x)=x^2+2ax+b^2$과 $g(x)=x^2+2bx+a^2$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.8점]<br><div class='box'><br><보기><br>ㄱ. 방정식 $f(x)=g(x)$는 실근 $x=\\dfrac{a+b}{2}$를 갖는다.<br>ㄴ. $a>0, b>0$일 때, 두 방정식 $f(x)=0, g(x)=0$ 중 적어도 하나는 서로 다른 두 실근을 갖는다.<br>ㄷ. 방정식 $f(x)+g(x)=0$은 항상 실근을 갖는다.<br></div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. $f(x)=g(x)$에서 $2(a-b)x+(b^2-a^2)=0$, 즉 $2(a-b)x=(a-b)(a+b)$이다. $a\\ne b$이므로 $x=\\dfrac{a+b}{2}$이다. (참)\nㄴ. $f(x)=0$의 판별식 $\\dfrac{D_1}{4}=a^2-b^2$, $g(x)=0$의 판별식 $\\dfrac{D_2}{4}=b^2-a^2$이다. $a>0, b>0$이고 $a\\ne b$이므로 $a^2\\ne b^2$이고, 따라서 $a^2-b^2$과 $b^2-a^2$ 중 하나는 반드시 양수이므로 적어도 하나는 서로 다른 두 실근을 갖는다. (참)\nㄷ. $f(x)+g(x)=2x^2+2(a+b)x+(a^2+b^2)=0$의 판별식 $\\dfrac{D_3}{4}=(a+b)^2-2(a^2+b^2)=-(a-b)^2<0$ ($a\\ne b$)이므로 항상 서로 다른 두 허근을 갖는다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 판별식 합답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 보기별 방정식과 판별식 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수 $f(x), g(x)$의 교점, 적어도 하나의 실근 존재, 합의 방정식 판별식 부호를 보기에서 모두 판정하는 문항이다.",
    "level": "중",
    "primaryMethod": "ㄱ은 $f(x)=g(x)$ 인수분해, ㄴ은 $D_f+D_g=0$ 부호 대칭성, ㄷ은 $f(x)+g(x)=0$의 판별식 $-(a-b)^2<0$을 검증한다.",
    "decisiveStep": "ㄷ의 판별식이 $-(a-b)^2<0$으로 항상 허근임을 확인해 ㄱ, ㄴ만 참임을 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "ㄱ은 $f(x)=g(x)$ 인수분해, ㄴ은 $D_f+D_g=0$ 부호 대칭성, ㄷ은 $f(x)+g(x)=0$의 판별식 $-(a-b)^2<0$을 검증한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "판별식",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D_3}{4}=(a+b)^2-2(a^2+b^2)=-(a-b)^2<0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $f(x)=x^2+2ax+b^2$과 $g(x)=x^2+2bx+a^2$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$a, b$가 서로 다른 실수일 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_INTERSECTION_ROOT_LOCATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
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
    "content": "이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(2)$의 값은? [5.0점]<br><div class='box'><br>(가) $f(5)=0$<br>(나) 모든 실수 $x$에 대하여 $f(x) \\ge f(2)$이다.<br>(다) 실수 $p$에 대하여 $p \\le x \\le p+2$에서 함수 $f(x)$의 최댓값을 $g(p)$라 할 때, 함수 $g(p)$의 최솟값은 $-4$이다.<br></div>",
    "choices": [
      "$-\\dfrac{15}{2}$",
      "$-\\dfrac{13}{2}$",
      "$-\\dfrac{11}{2}$",
      "$-\\dfrac{9}{2}$",
      "$-\\dfrac{7}{2}$"
    ],
    "answer": "④",
    "solution": "조건 (나)에서 모든 실수 $x$에 대하여 $f(x)\\ge f(2)$이므로 $f(x)$는 아래로 볼록하고 $x=2$에서 최솟값을 갖는다.\n따라서 $f(x)=a(x-2)^2+q$ ($a>0$)라 할 수 있다.\n구간 $[p, p+2]$의 길이가 $2$이고 $f(x)$가 $x=2$에 대하여 대칭이며 아래로 볼록하므로, 구간 $[p, p+2]$에서의 최댓값 $g(p)$는 축 $x=2$가 구간의 한가운데에 위치할 때 즉 $p=1$ ($1\\le x\\le 3$)일 때 최소가 된다.\n조건 (다)에 의하여 $g(1)=f(1)=a(1-2)^2+q=a+q=-4$이다.\n조건 (가)에 의하여 $f(5)=a(5-2)^2+q=9a+q=0$이다.\n두 식을 연립하여 빼면 $8a=4\\implies a=\\dfrac{1}{2}$, $q=-4-\\dfrac{1}{2}=-\\dfrac{9}{2}$이다.\n따라서 $f(2)=q=-\\dfrac{9}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동적 구간 최댓값 함수의 최솟값 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 기준 구간 배치 추론 후 연립일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정 폭 구간 $[p, p+2]$에서의 최댓값 함수 $g(p)$의 최솟값이 대칭축 $x=2$가 구간의 정중앙에 올 때 발생함을 추론해 이차함수의 최솟값을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=a(x-2)^2+q$ ($a>0$)로 놓고 $g(p)$의 최솟값이 $p=1$일 때의 $f(1)=f(3)=a+q=-4$임을 도출한다.",
    "decisiveStep": "$f(5)=9a+q=0$과 $a+q=-4$를 연립해 $a=\\frac{1}{2}, q=-\\frac{9}{2}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=a(x-2)^2+q$ ($a>0$)로 놓고 $g(p)$의 최솟값이 $p=1$일 때의 $f(1)=f(3)=a+q=-4$임을 도출한다."
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q16",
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
            "term": "축",
            "src": "solution",
            "quote": "축 $x=2$가 구간의 한가운데에 위치할 때 즉 $p=1$ ($1\\le x\\le 3$)일 때 최소가 된다.",
            "evidenceType": "IMPLIED",
            "justification": "아래로 볼록 포물선의 대칭성을 이용해 구간 최댓값의 최솟값 위치를 결정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$가 다음 조건을 만족시킬 때"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "함수 $f(x)$의 최댓값을 $g(p)$라 할 때"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 6,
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
    "content": "[서술형 1] 다항식 $f(x)$를 $x^2+3$으로 나누었을 때의 나머지가 $2x+1$이고, $x-1$로 나누었을 때의 나머지가 $11$이다. $f(x)$를 $(x^2+3)(x-1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(2)$의 값을 구하는 과정을 서술하시오. [6.0점]",
    "choices": [],
    "answer": "$19$",
    "solution": "$f(x)$를 삼차식 $(x^2+3)(x-1)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 이차 이하의 다항식 $R(x)$라 하면\n$f(x)=(x^2+3)(x-1)Q(x)+R(x)$\n$f(x)$를 $x^2+3$으로 나누었을 때의 나머지가 $2x+1$이므로 $R(x)$를 $x^2+3$으로 나누었을 때의 나머지도 $2x+1$이다.\n따라서 $R(x)=a(x^2+3)+2x+1$ ($a$는 상수)로 놓을 수 있다.\n한편 $f(x)$를 $x-1$로 나누었을 때의 나머지가 $11$이므로 나머지정리에 의하여 $f(1)=11$이다.\n$f(1)=R(1)=a(1^2+3)+2(1)+1=4a+3=11\\implies 4a=8\\implies a=2$\n따라서 $R(x)=2(x^2+3)+2x+1=2x^2+2x+7$이므로 $R(2)=2\\cdot 2^2+2\\cdot 2+7=19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 나눗셈 나머지 결정 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 나머지 조건식 설정과 $x=1$ 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식 $(x^2+3)(x-1)$로 나눈 나머지 $R(x)$를 이차식 나눗셈 나머지 조건을 이용해 $a(x^2+3)+2x+1$ 형태로 설정하고 $R(2)$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$R(x)=a(x^2+3)+2x+1$로 놓고 $f(1)=R(1)=11$을 대입해 $a=2$를 구한다.",
    "decisiveStep": "$R(x)=2x^2+2x+7$을 구해 $R(2)=19$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(x)=a(x^2+3)+2x+1$로 놓고 $f(1)=R(1)=11$을 대입해 $a=2$를 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q17",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(2)$의 값을 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $f(1)=11$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x^2+3$으로 나누었을 때의 나머지가 $2x+1$이고"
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
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 12,
    "questionType": "서술형",
    "layoutTag": "wide",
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
    "content": "[서술형 2] 모든 자연수 $n$에 대하여 다항식 $x^n(x^2+ax+b)$를 $(x-2)^2$으로 나누었을 때의 나머지가 $2^n(x-2)$일 때, $a^2+b^2$의 값을 구하는 과정을 서술하시오. (단, $a, b$는 상수) [12.0점]",
    "choices": [],
    "answer": "$13$",
    "solution": "몫을 $Q(x)$라 하면 나눗셈 항등식은\n$x^n(x^2+ax+b)=(x-2)^2Q(x)+2^n(x-2)$\n양변에 $x=2$를 대입하면 $2^n(4+2a+b)=0$이므로 $b=-2a-4$이다.\n따라서 $x^2+ax+b=x^2+ax-2a-4=(x-2)(x+a+2)$이다.\n이를 항등식에 대입하고 우변의 $2^n(x-2)$를 이항하면\n$(x-2)\\{x^n(x+a+2)-2^n\\}=(x-2)^2Q(x)$\n양변을 $x-2$로 나누면\n$x^n(x+a+2)-2^n=(x-2)Q(x)$\n다시 양변에 $x=2$를 대입하면\n$2^n(2+a+2)-2^n=0\\implies 2^n(a+3)=0$\n$2^n\\ne 0$이므로 $a=-3$이고, $b=-2(-3)-4=2$이다.\n따라서 $a^2+b^2=(-3)^2+2^2=9+4=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 나눗셈 인수 소거 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2단계 $x=2$ 대입과 $(x-2)$ 약분으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱 인수 $(x-2)^2$으로 나눈 나머지 조건에서 $x=2$를 1차 대입해 $b=-2a-4$로 소거한 뒤 $(x-2)$를 약분하고 다시 $x=2$를 대입해 $a, b$를 확정하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$x=2$ 대입으로 $x^2+ax+b=(x-2)(x+a+2)$를 얻고, 양변을 $x-2$로 약분한 식에 다시 $x=2$를 대입한다.",
    "decisiveStep": "$2^n(a+3)=0\\implies a=-3$, $b=2$를 구해 $a^2+b^2=13$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$x=2$ 대입으로 $x^2+ax+b=(x-2)(x+a+2)$를 얻고, 양변을 $x-2$로 약분한 식에 다시 $x=2$를 대입한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q18",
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
            "term": "인수정리",
            "src": "solution",
            "quote": "양변에 $x=2$를 대입하면 $2^n(4+2a+b)=0$이므로 $b=-2a-4$이다.",
            "evidenceType": "IMPLIED",
            "justification": "x=2를 대입해 인수 (x-2)를 분리하고 약분 후 다시 x=2를 대입함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^n(x^2+ax+b)$를 $(x-2)^2$으로 나누었을 때의"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모든 자연수 $n$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_REPEATED"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 12,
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
    "content": "[서술형 3] 두 이차함수 $y=f(x)$, $y=g(x)$와 일차함수 $y=h(x)$에 대하여 두 함수 $y=f(x), y=h(x)$의 그래프가 접하는 점의 $x$좌표를 $\\alpha$, 두 함수 $y=g(x), y=h(x)$의 그래프가 접하는 점의 $x$좌표를 $\\beta$라 할 때, 다음 조건을 만족시킨다. [12.0점]<br><br>(가) 두 함수 $y=f(x)$와 $y=g(x)$의 최고차항의 계수는 각각 $4$와 $1$이다.<br>(나) 두 양수 $\\alpha, \\beta$에 대하여 $\\alpha : \\beta = 1 : 3$이다.<br><br>두 이차함수 $y=f(x)$와 $y=g(x)$의 그래프가 만나는 점의 $x$좌표를 $p, q$라 할 때, $\\dfrac{|p-q|}{\\alpha}$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{8}{3}$",
    "solution": "$y=f(x)$와 $y=h(x)$가 $x=\\alpha$에서 접하고 $f(x)$의 최고차항의 계수가 $4$이므로\n$f(x)-h(x)=4(x-\\alpha)^2$\n$y=g(x)$와 $y=h(x)$가 $x=\\beta$에서 접하고 $g(x)$의 최고차항의 계수가 $1$이며 $\\beta=3\\alpha$이므로\n$g(x)-h(x)=(x-3\\alpha)^2$\n두 식을 변끼리 빼면\n$f(x)-g(x)=4(x-\\alpha)^2-(x-3\\alpha)^2$\n$=\\{2(x-\\alpha)-(x-3\\alpha)\\}\\{2(x-\\alpha)+(x-3\\alpha)\\}=(x+\\alpha)(3x-5\\alpha)$\n두 이차함수의 그래프가 만나는 점의 $x$좌표 $p, q$는 $f(x)-g(x)=0$의 두 근이므로\n$\\{p, q\\}=\\left\\{-\\alpha, \\dfrac{5}{3}\\alpha\\right\\}$\n따라서 $|p-q|=\\left|-\\alpha-\\dfrac{5}{3}\\alpha\\right|=\\dfrac{8}{3}\\alpha$이므로 $\\dfrac{|p-q|}{\\alpha}=\\dfrac{8}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 포물선의 공통접선 차함수 추론 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 완전제곱식 작성 후 합차 공식 인수분해로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수와 직선의 접선 조건을 각각 완전제곱식 $f(x)-h(x)=4(x-\\alpha)^2, g(x)-h(x)=(x-3\\alpha)^2$으로 모델링한 뒤 두 식을 빼어 $h(x)$를 소거하고 교점 거리의 비를 구하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)-h(x)=4(x-\\alpha)^2$, $g(x)-h(x)=(x-3\\alpha)^2$을 세워 빼서 $f(x)-g(x)=(x+\\alpha)(3x-5\\alpha)$를 얻는다.",
    "decisiveStep": "두 교점 $p=-\\alpha, q=\\frac{5}{3}\\alpha$에서 $\\frac{|p-q|}{\\alpha}=\\frac{8}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$f(x)-h(x)=4(x-\\alpha)^2$, $g(x)-h(x)=(x-3\\alpha)^2$을 세워 빼서 $f(x)-g(x)=(x+\\alpha)(3x-5\\alpha)$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_금당고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{|p-q|}{\\alpha}$의 값을 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)-h(x)=4(x-\\alpha)^2$",
            "evidenceType": "IMPLIED",
            "justification": "접선 조건을 이용해 차함수를 완전제곱식으로 작성하고 합차 공식으로 교점을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $y=f(x)$, $y=g(x)$와 일차함수 $y=h(x)$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "그래프가 접하는 점의 $x$좌표를 $\\alpha$"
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
  }
];
