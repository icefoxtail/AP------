/* 2024학년도 여수고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "24_여수고_1학기_중간_고1_유사2";
window.examDisplayTitle = "24_여수고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "24_여수고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/24_여수고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 99.9,
  "generatedAt": "2026-11-28"
};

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
    "content": "세 다항식 $A=2x^2-3x+1$, $B=x^2+2x-4$, $C=-x^2+x+5$에 대하여 $2A-(B-3C)=ax^2+bx+c$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [3.5점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "$2A-(B-3C)=2A-B+3C$\n$=2(2x^2-3x+1)-(x^2+2x-4)+3(-x^2+x+5)$\n$=(4-1-3)x^2+(-6-2+3)x+(2+4+15)$\n$=-5x+21$\n따라서 $a=0$, $b=-5$, $c=21$이므로 $a+b+c=0+(-5)+21=16$이다.",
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
    "difficultyReason": "세 다항식의 일차결합 $2A-(B-3C)$를 정리하여 각 항의 계수의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-B+3C$를 내림차순으로 정리해 $a=0, b=-5, c=21$을 구한다.",
    "decisiveStep": "$a+b+c=0-5+21=16$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2A-B+3C$를 내림차순으로 정리해 $a=0, b=-5, c=21$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q01",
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
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=2x^2-3x+1$",
            "evidenceType": "IMPLIED",
            "justification": "괄호를 풀고 동류항끼리 모아서 계수를 정리함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=2x^2-3x+1$"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "따라서 $a=0$, $b=-5$, $c=21$이므로",
            "evidenceType": "IMPLIED",
            "justification": "정리된 다항식의 각 항의 계수를 비교함"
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
    "points": 3.5,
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
    "content": "이차함수 $y=-x^2+4x-1$의 그래프와 직선 $y=k$가 서로 다른 두 점에서 만나도록 하는 정수 $k$의 최댓값은? [3.5점]",
    "choices": [
        "$2$",
        "$1$",
        "$0$",
        "$-1$",
        "$-2$"
    ],
    "answer": "①",
    "solution": "$y=-x^2+4x-1=-(x-2)^2+3$이므로 이 이차함수의 그래프는 위로 볼록하고 꼭짓점의 좌표는 $(2, 3)$이다.\n직선 $y=k$와 서로 다른 두 점에서 만나려면 $k<3$이어야 하므로 정수 $k$의 최댓값은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 수평선의 교점 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점 y좌표 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 그래프와 상수함수 $y=k$가 서로 다른 두 점에서 만나도록 하는 정수 $k$의 최댓값을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "표준형 $y=-(x-2)^2+3$의 꼭짓점 $y$좌표 $3$을 기준으로 $k<3$을 구한다.",
    "decisiveStep": "$k<3$을 만족시키는 정수 $k$의 최댓값 $2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "표준형 $y=-(x-2)^2+3$의 꼭짓점 $y$좌표 $3$을 기준으로 $k<3$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "정수 $k$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점의 좌표는 $(2, 3)$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+4x-1$의 그래프와 직선 $y=k$가"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 두 점에서 만나도록 하는",
            "evidenceType": "IMPLIED",
            "justification": "그래프와 직선의 교점이 2개인 조건"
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
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "$x=2+\\sqrt{3}$, $y=2-\\sqrt{3}$일 때, $\\dfrac{x^2}{y}+\\dfrac{y^2}{x}$의 값은? [3.6점]",
    "choices": [
      "$40$",
      "$44$",
      "$48$",
      "$52$",
      "$56$"
    ],
    "answer": "④",
    "solution": "$x+y=(2+\\sqrt{3})+(2-\\sqrt{3})=4$, $xy=(2+\\sqrt{3})(2-\\sqrt{3})=4-3=1$\n$\\dfrac{x^2}{y}+\\dfrac{y^2}{x}=\\dfrac{x^3+y^3}{xy}=\\dfrac{(x+y)^3-3xy(x+y)}{xy}=\\dfrac{4^3-3\\cdot 1\\cdot 4}{1}=64-12=52$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 식의 값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분 후 대칭식 변형만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 무리수 $x, y$에 대하여 대칭식 $\\frac{x^2}{y}+\\frac{y^2}{x}$의 값을 합과 곱으로 변형해 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x+y=4, xy=1$을 구한 뒤 $\\frac{x^3+y^3}{xy}$을 곱셈공식 변형으로 계산한다.",
    "decisiveStep": "$(4)^3-3(1)(4)=52$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x+y=4, xy=1$을 구한 뒤 $\\frac{x^3+y^3}{xy}$을 곱셈공식 변형으로 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{x^2}{y}+\\dfrac{y^2}{x}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "$x+y=(2+\\sqrt{3})+(2-\\sqrt{3})=4$, $xy=(2+\\sqrt{3})(2-\\sqrt{3})=4-3=1$",
            "evidenceType": "IMPLIED",
            "justification": "통분한 분자를 합과 곱의 대칭식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "무리수",
            "src": "stem",
            "quote": "$x=2+\\sqrt{3}$, $y=2-\\sqrt{3}$일 때",
            "evidenceType": "IMPLIED",
            "justification": "무리수가 포함된 두 수 x, y가 주어짐"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$x+y=(2+\\sqrt{3})+(2-\\sqrt{3})=4$"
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
    "points": 3.6,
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
    "content": "이차방정식 $x^2-8x+2k-1=0$의 두 근의 차가 $2$일 때, 상수 $k$의 값은? [3.6점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2-8x+2k-1=0$의 두 근을 $\\alpha, \\beta$라 하면 근과 계수의 관계에 의하여 $\\alpha+\\beta=8$, $\\alpha\\beta=2k-1$이다.\n두 근의 차가 $2$이므로\n$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=2^2$\n$8^2-4(2k-1)=4 \\implies 64-8k+4=4 \\implies 8k=64 \\implies k=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 차 제곱 공식만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 차 조건을 근과 계수의 관계와 곱셈공식 변형으로 연결해 미지수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 근 $\\alpha, \\beta$에 대해 $\\alpha+\\beta=8, \\alpha\\beta=2k-1$을 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta$에 대입한다.",
    "decisiveStep": "$64-4(2k-1)=4$에서 $8k=64$, $k=8$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "두 근 $\\alpha, \\beta$에 대해 $\\alpha+\\beta=8, \\alpha\\beta=2k-1$을 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "두 근의 차가 $2$일 때, 상수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=8$, $\\alpha\\beta=2k-1$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-8x+2k-1=0$의"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "stem",
            "quote": "두 근의 차가 $2$일 때"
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
    "points": 3.6,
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
    "content": "다항식 $P(x)=x^3+ax^2+bx+6$을 $x^2-x-2$로 나누었을 때의 나머지가 $4x+2$일 때, 상수 $a$, $b$에 대하여 $ab$의 값은? [3.6점]",
    "choices": [
      "$-15$",
      "$-12$",
      "$-7$",
      "$7$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$P(x)=(x-2)(x+1)Q(x)+4x+2$라 하면\n$P(2)=8+4a+2b+6=4(2)+2 \\implies 4a+2b=-4 \\implies 2a+b=-2$\n$P(-1)=-1+a-b+6=4(-1)+2 \\implies a-b=-7$\n두 식을 더하면 $3a=-9 \\implies a=-3$, $b=4$이다.\n따라서 $ab=(-3)\\cdot 4=-12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 미정계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 대입 및 연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 이차식으로 나눈 나머지가 주어질 때 나머지정리로 두 미정계수를 연립해 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-x-2=(x-2)(x+1)$이므로 $P(2)=10$, $P(-1)=-2$를 연립한다.",
    "decisiveStep": "$2a+b=-2$와 $a-b=-7$을 연립해 $a=-3, b=4$를 구하고 $ab=-12$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x^2-x-2=(x-2)(x+1)$이므로 $P(2)=10$, $P(-1)=-2$를 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값은?",
            "evidenceType": "IMPLIED",
            "justification": "두 상수 a, b의 곱을 구함"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$P(x)=(x-2)(x+1)Q(x)+4x+2$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식에 두 일차식의 근을 대입함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+ax^2+bx+6$을"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $4x+2$일 때"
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
    "content": "복소수 $\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^{22}+\\left(\\dfrac{1+i}{1-i}\\right)^{25}$을 간단히 하면? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$-2i$",
      "$-2$",
      "$0$",
      "$2i$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=\\dfrac{1-2i+i^2}{2}=-i$이므로\n$\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^{22}=(-i)^{11}=-i^{11}=-i^{4\\cdot 2+3}=-(-i)=i$\n또, $\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{(1-i)(1+i)}=\\dfrac{2i}{2}=i$이므로\n$\\left(\\dfrac{1+i}{1-i}\\right)^{25}=i^{25}=i^{4\\cdot 6+1}=i$\n따라서 주어진 식의 값은 $i+i=2i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 및 주기성 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 제곱 성질과 $i$의 주기성을 결합하여 고차 거듭제곱을 간단히 하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\left(\\frac{1-i}{\\sqrt{2}}\\right)^2=-i$와 $\\frac{1+i}{1-i}=i$를 이용해 지수를 줄인다.",
    "decisiveStep": "$(-i)^{11}+i^{25}=i+i=2i$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$\\left(\\frac{1-i}{\\sqrt{2}}\\right)^2=-i$와 $\\frac{1+i}{1-i}=i$를 이용해 지수를 줄인다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^{22}+\\left(\\dfrac{1+i}{1-i}\\right)^{25}$을 간단히 하면?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^{22}=(-i)^{11}=-i^{11}=-i^{4\\cdot 2+3}=-(-i)=i$",
            "evidenceType": "IMPLIED",
            "justification": "제곱하여 -i를 얻은 뒤 i의 4주기로 간단히 함"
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
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^{22}+\\left(\\dfrac{1+i}{1-i}\\right)^{25}$을"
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
    "points": 3.8,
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
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "이차식"
    ],
    "content": "다음 <보기>의 다항식 중 $x^4-3x^2-4$의 인수인 것만을 있는 대로 고른 것은? [3.8점]\n<보기>\nㄱ. $x-2$\nㄴ. $x+1$\nㄷ. $x^2+1$\nㄹ. $x^2-4$\nㅁ. $x^3+2x^2+x+2$",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄱ, ㄷ, ㄹ, ㅁ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㅁ"
    ],
    "answer": "③",
    "solution": "$x^4-3x^2-4=(x^2-4)(x^2+1)=(x-2)(x+2)(x^2+1)$\n따라서 ㄱ($x-2$), ㄷ($x^2+1$), ㄹ($x^2-4$)은 인수이고, ㄴ($x+1$)은 인수가 아니다.\n또한 ㅁ. $x^3+2x^2+x+2=x^2(x+2)+(x+2)=(x+2)(x^2+1)$이므로 인수이다.\n그러므로 인수인 것은 ㄱ, ㄷ, ㄹ, ㅁ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차식 인수분해 및 인수 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 각 보기 인수 확인만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식을 인수분해한 뒤 일차·이차·삼차 형태의 보기 다항식 중 인수인 것을 모두 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^4-3x^2-4=(x-2)(x+2)(x^2+1)$로 인수분해한다.",
    "decisiveStep": "ㅁ의 $x^3+2x^2+x+2=(x+2)(x^2+1)$이 인수임을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^4-3x^2-4=(x-2)(x+2)(x^2+1)$로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$x^4-3x^2-4$의 인수인 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$x^4-3x^2-4=(x^2-4)(x^2+1)=(x-2)(x+2)(x^2+1)$",
            "evidenceType": "IMPLIED",
            "justification": "복이차식을 합차 공식으로 인수분해함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "<보기>의 다항식 중"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$x^4-3x^2-4$의 인수인 것만을"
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
    "points": 3.8,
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
    "content": "다항식 $3x^3+4x^2-7x+6$을 $3x-2$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(2)+R$의 값은? [3.8점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "$3x^3+4x^2-7x+6$을 $3x-2$로 직접 나누면\n$3x^3+4x^2-7x+6=(3x-2)(x^2+2x-1)+4$\n따라서 $Q(x)=x^2+2x-1$, $R=4$이다.\n$Q(2)=2^2+2(2)-1=7$이므로 $Q(2)+R=7+4=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈의 몫과 나머지 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 항등식 작성 후 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 일차항 계수가 $1$이 아닌 일차식으로 나누어 몫 $Q(x)$와 나머지 $R$을 구한 뒤 식의 값을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "다항식 나눗셈으로 $3x^3+4x^2-7x+6=(3x-2)(x^2+2x-1)+4$를 구한다.",
    "decisiveStep": "$Q(2)=7$, $R=4$를 구해 $Q(2)+R=11$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "다항식 나눗셈으로 $3x^3+4x^2-7x+6=(3x-2)(x^2+2x-1)+4$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$Q(2)+R$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "solution",
            "quote": "$3x^3+4x^2-7x+6$을 $3x-2$로 직접 나누면",
            "evidenceType": "IMPLIED",
            "justification": "다항식 직접 나눗셈으로 몫과 나머지를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $3x^3+4x^2-7x+6$을"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫을 $Q(x)$, 나머지를 $R$이라 할 때"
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
    "content": "$k\\le x\\le 4$에서 이차함수 $y=-x^2+2x+5$의 최솟값이 $-10$일 때, 상수 $k$의 값은? (단, $k<1$) [3.8점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "$y=-x^2+2x+5=-(x-1)^2+6$\n$k<1$이므로 $x=1$은 구간 $[k, 4]$에 포함되고 최댓값은 $6$이다.\n최솟값은 양 끝점 $x=k$ 또는 $x=4$에서 나온다.\n$x=4$일 때 $y=-(4-1)^2+6=-3$이므로 최솟값 $-10$은 $x=k$에서 가진다.\n$-(k-1)^2+6=-10 \\implies (k-1)^2=16 \\implies k-1=\\pm 4$\n$k<1$이므로 $k=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수의 최솟값 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경계 함숫값 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간의 하한이 미지수 $k$로 주어졌을 때 위로 볼록한 이차함수의 최솟값 조건으로 $k$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형 $y=-(x-1)^2+6$에서 $x=4$일 때의 함숫값 $-3$과 최솟값 $-10$을 비교해 $x=k$에서 최솟값을 가짐을 확인한다.",
    "decisiveStep": "$-(k-1)^2+6=-10$에서 $k<1$ 조건으로 $k=-3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "표준형 $y=-(x-1)^2+6$에서 $x=4$일 때의 함숫값 $-3$과 최솟값 $-10$을 비교해 $x=k$에서 최솟값을 가짐을 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $-10$일 때, 상수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=-x^2+2x+5=-(x-1)^2+6$",
            "evidenceType": "IMPLIED",
            "justification": "표준형 변형 후 구간의 양 끝 함숫값을 비교함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+2x+5$의"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $-10$일 때"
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
    "points": 3.9,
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
    "content": "이차함수 $y=x^2-2(k+a)x+k^2+4k+b$의 그래프가 실수 $k$의 값에 관계없이 항상 $x$축에 접할 때, 상수 $a$, $b$에 대하여 $ab$의 값은? [3.9점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$16$"
    ],
    "answer": "②",
    "solution": "그래프가 $x$축에 접하므로 이차방정식 $x^2-2(k+a)x+k^2+4k+b=0$의 판별식 $D=0$이어야 한다.\n$\\dfrac{D}{4}=(k+a)^2-(k^2+4k+b)=(2a-4)k+(a^2-b)=0$\n이 식이 실수 $k$의 값에 관계없이 항상 성립하므로\n$2a-4=0$, $a^2-b=0$\n따라서 $a=2$, $b=4$이므로 $ab=2\\cdot 4=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 항등식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 정리 및 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 $k$의 값에 관계없이 항상 $x$축에 접하는 이차함수의 조건을 판별식과 항등식으로 결합해 미정계수의 곱을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "판별식 $\\frac{D}{4}=(k+a)^2-(k^2+4k+b)=0$을 $k$에 관해 정리한다.",
    "decisiveStep": "$(2a-4)k+(a^2-b)=0$이 $k$에 대한 항등식이므로 $a=2, b=4$를 구해 $ab=8$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "판별식 $\\frac{D}{4}=(k+a)^2-(k^2+4k+b)=0$을 $k$에 관해 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값은?",
            "evidenceType": "IMPLIED",
            "justification": "두 상수 a, b의 곱을 구함"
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
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2(k+a)x+k^2+4k+b$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "항상 $x$축에 접할 때"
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
    "points": 3.9,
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
    "content": "다항식 $P(x)$를 $(x+1)^2$으로 나누었을 때의 나머지가 $2x+5$이고, $x-1$로 나누었을 때의 나머지가 $11$이다. $P(x)$를 $(x+1)^2(x-1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(-2)$의 값은? [3.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$P(x)$를 $(x+1)^2(x-1)$로 나누었을 때의 몫을 $Q(x)$라 하면 $(x+1)^2$으로 나눈 나머지가 $2x+5$이므로\n$R(x)=a(x+1)^2+2x+5$ ($a$는 상수)\n로 놓을 수 있다.\n$P(1)=R(1)=11$이므로 $a(1+1)^2+2(1)+5=11 \\implies 4a+7=11 \\implies a=1$\n따라서 $R(x)=(x+1)^2+2x+5=x^2+4x+6$이므로\n$R(-2)=(-2)^2+4(-2)+6=4-8+6=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식으로 나눈 나머지정리 응용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 식 설정 및 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식의 제곱과 일차식의 곱으로 나눈 나머지를 $(x+1)^2$의 나머지 조건으로부터 설정해 특정 함숫값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "나머지를 $R(x)=a(x+1)^2+2x+5$로 두고 $P(1)=11$을 대입해 $a=1$을 구한다.",
    "decisiveStep": "$R(x)=x^2+4x+6$에서 $R(-2)=2$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "나머지를 $R(x)=a(x+1)^2+2x+5$로 두고 $P(1)=11$을 대입해 $a=1$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때, $R(-2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$P(1)=R(1)=11$이므로",
            "evidenceType": "IMPLIED",
            "justification": "일차식 나머지정리로 미정계수 a를 결정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $(x+1)^2$으로 나누었을 때의"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $2x+5$이고"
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
    "points": 4.0,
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
    "content": "$x-2y=1$을 만족시키는 모든 실수 $x$, $y$에 대하여 등식 $ax^2+bxy+cy^2=2$가 항상 성립할 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$x=2y+1$을 등식에 대입하면\n$a(2y+1)^2+b(2y+1)y+cy^2=2$\n$(4a+2b+c)y^2+(4a+b)y+a=2$\n이 식이 모든 실수 $y$에 대하여 성립하므로\n$a=2$, $4a+b=0 \\implies b=-8$, $4a+2b+c=0 \\implies 8-16+c=0 \\implies c=8$\n따라서 $a+b+c=2+(-8)+8=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부 이변수 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일변수 치환 후 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 문자 사이의 일차관계식이 주어진 항등식에서 한 문자를 소거하여 미정계수의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=2y+1$을 등식에 대입해 $y$에 대한 항등식으로 정리한다.",
    "decisiveStep": "$a=2$, $4a+b=0$, $4a+2b+c=0$에서 $a=2, b=-8, c=8$을 구해 합 $2$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x=2y+1$을 등식에 대입해 $y$에 대한 항등식으로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q12",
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
            "quote": "이 식이 모든 실수 $y$에 대하여 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "한 문자로 정리한 뒤 항등식 계수 비교를 적용함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $ax^2+bxy+cy^2=2$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$, $y$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "조건을 만족하는 모든 실수에 대해 성립하는 항등식 조건"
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
    "points": 4.1,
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
    "content": "다항식 $P(x)$를 $x^3-2x$로 나누었을 때의 몫은 $x+1$, 나머지는 $3x-4$이다. $P(x)$를 $x-1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(2)+R$의 값은? [4.1점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "주어진 조건에서 $P(x)=(x^3-2x)(x+1)+3x-4$이다.\n또한 $P(x)$를 $x-1$로 나누었을 때의 몫이 $Q(x)$, 나머지가 $R$이므로\n$P(x)=(x-1)Q(x)+R$\n양변에 $x=2$를 대입하면\n$P(2)=(2-1)Q(2)+R=Q(2)+R$\n따라서 $Q(2)+R=P(2)=(2^3-2\\cdot 2)(2+1)+3(2)-4=4\\cdot 3+2=14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 항등식과 수치대입 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식에 x=2 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 나눗셈 항등식을 세운 뒤 $x-1$로 나눈 몫 $Q(x)$와 나머지 $R$에 대해 $Q(2)+R=P(2)$의 구조를 활용하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(x)=(x^3-2x)(x+1)+3x-4$와 $P(x)=(x-1)Q(x)+R$을 비교해 $x=2$를 대입한다.",
    "decisiveStep": "$P(2)=(2-1)Q(2)+R=Q(2)+R$이므로 $P(2)=(8-4)(3)+2=14$를 바로 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(x)=(x^3-2x)(x+1)+3x-4$와 $P(x)=(x-1)Q(x)+R$을 비교해 $x=2$를 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$Q(2)+R$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=2$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "항등식에 x=2를 대입해 Q(2)+R을 P(2)로 바로 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x^3-2x$로 나누었을 때의"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫은 $x+1$, 나머지는 $3x-4$이다."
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
      "식의 값"
    ],
    "content": "다항식 $(x-1)(x+1)(x+3)(x+5)+k$가 $x$에 대한 이차식의 완전제곱식이 되도록 하는 상수 $k$의 값은? [4.1점]",
    "choices": [
      "$16$",
      "$15$",
      "$12$",
      "$9$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$(x-1)(x+5)=x^2+4x-5$, $(x+1)(x+3)=x^2+4x+3$이므로\n$t=x^2+4x$라 치환하면 주어진 식은\n$(t-5)(t+3)+k=t^2-2t-15+k=(t-1)^2-16+k$\n이 식이 $x$에 대한 이차식의 완전제곱식이 되려면 $-16+k=0$이어야 하므로 $k=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 완전제곱식 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝짓기 및 치환 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱을 적절히 짝지어 공통부분을 만든 뒤 완전제곱식이 되도록 상수를 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-1)(x+5)$와 $(x+1)(x+3)$을 짝지어 공통부분 $t=x^2+4x$로 치환한다.",
    "decisiveStep": "$t^2-2t-15+k$가 완전제곱식이 되도록 $1-(-15+k)=0$에서 $k=16$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$(x-1)(x+5)$와 $(x+1)(x+3)$을 짝지어 공통부분 $t=x^2+4x$로 치환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "완전제곱식",
            "src": "stem",
            "quote": "이차식의 완전제곱식이 되도록 하는 상수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=x^2+4x$라 치환하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x-1)(x+1)(x+3)(x+5)+k$가"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "stem",
            "quote": "이차식의 완전제곱식이 되도록 하는"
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
    "points": 4.1,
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
    "content": "$1\\le m\\le 4$, $1\\le n\\le 5$인 두 자연수 $m$, $n$에 대하여 이차방정식 $x^2-mx+n=0$이 허근을 갖도록 하는 순서쌍 $(m, n)$의 개수는? [4.1점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2-mx+n=0$이 허근을 가지려면 판별식 $D=m^2-4n<0$, 즉 $n>\\dfrac{m^2}{4}$이어야 한다.\n1) $m=1$일 때: $n>\\dfrac{1}{4}$이므로 $n=1, 2, 3, 4, 5$ ($5$개)\n2) $m=2$일 때: $n>1$이므로 $n=2, 3, 4, 5$ ($4$개)\n3) $m=3$일 때: $n>\\dfrac{9}{4}$이므로 $n=3, 4, 5$ ($3$개)\n4) $m=4$일 때: $n>4$이므로 $n=5$ ($1$개)\n따라서 구하는 순서쌍 $(m, n)$의 개수는 $5+4+3+1=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 허근 조건과 경우의 수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식의 자연수 해 계수만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 자연수 범위에서 계수가 결정되는 이차방정식이 허근을 갖도록 하는 순서쌍의 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "허근 조건 $D=m^2-4n<0$에서 $n>\\frac{m^2}{4}$을 만족하는 $n$의 개수를 $m=1, 2, 3, 4$별로 센다.",
    "decisiveStep": "$5+4+3+1=13$개의 순서쌍을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "허근 조건 $D=m^2-4n<0$에서 $n>\\frac{m^2}{4}$을 만족하는 $n$의 개수를 $m=1, 2, 3, 4$별로 센다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "순서쌍 $(m, n)$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=m^2-4n<0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-mx+n=0$이"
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
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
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
    "content": "사차다항식 $P(x)=x^4+ax^2+b$가 $x^2+2x+3$으로 나누어떨어질 때, 상수 $a$, $b$에 대하여 $a+b$의 값은? [4.3점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "$P(x)=x^4+ax^2+b$는 짝수 차수 항으로만 이루어져 있으므로 $P(-x)=P(x)$이다.\n$P(x)$가 $x^2+2x+3$으로 나누어떨어지므로 $x^2-2x+3$으로도 나누어떨어진다.\n$P(x)=(x^2+2x+3)(x^2-2x+3)=(x^2+3)^2-(2x)^2=x^4+2x^2+9$\n따라서 $a=2$, $b=9$이므로 $a+b=2+9=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차식의 인수정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝함수 대칭성과 곱셈공식 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수차항만 있는 사차다항식이 이차식으로 나누어떨어질 때 대칭 인수를 추론해 미정계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(x)=P(-x)$이므로 $x^2+2x+3$이 인수이면 $x^2-2x+3$도 인수임을 이용한다.",
    "decisiveStep": "$(x^2+2x+3)(x^2-2x+3)=x^4+2x^2+9$에서 $a=2, b=9$를 구해 $a+b=11$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(x)=P(-x)$이므로 $x^2+2x+3$이 인수이면 $x^2-2x+3$도 인수임을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q16",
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
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$P(x)=(x^2+2x+3)(x^2-2x+3)=(x^2+3)^2-(2x)^2=x^4+2x^2+9$",
            "evidenceType": "IMPLIED",
            "justification": "합차 공식을 이용해 사차식을 전개함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "사차다항식 $P(x)=x^4+ax^2+b$가"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$x^2+2x+3$으로 나누어떨어질 때",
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "다항식 $2x^3+3x^2-4x+5=a(x+2)^3+b(x+2)^2+c(x+2)+d$가 $x$에 대한 항등식일 때, 상수 $a$, $b$, $c$, $d$에 대하여 $a-b+c-d$의 값은? [4.3점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "주어진 항등식의 양변에 $x=-3$을 대입하면 $x+2=-1$이므로\n$2(-3)^3+3(-3)^2-4(-3)+5=a(-1)^3+b(-1)^2+c(-1)+d$\n$-54+27+12+5=-a+b-c+d$\n$-10=-(a-b+c-d)$\n따라서 $a-b+c-d=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱 항등식의 계수 교대합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x+2)$의 거듭제곱 전개 항등식에서 연조립제법 없이도 $x=-3$ 대입을 통해 계수의 교대합을 바로 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "항등식 양변에 $x=-3$을 대입하여 $-a+b-c+d$의 값을 얻는다.",
    "decisiveStep": "$2(-3)^3+3(-3)^2-4(-3)+5=-10$이므로 $a-b+c-d=10$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "항등식 양변에 $x=-3$을 대입하여 $-a+b-c+d$의 값을 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a-b+c-d$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "주어진 항등식의 양변에 $x=-3$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x+2=-1이 되는 x=-3을 대입해 계수의 교대합을 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^3+3x^2-4x+5=a(x+2)^3+b(x+2)^2+c(x+2)+d$가"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "두 복소수 $z_1=a+bi$, $z_2=c+di$ ($a, b, c, d$는 자연수이고 $a>b$, $c<d$)가 $z_1\\bar{z_1}=29$, $z_2\\bar{z_2}=10$을 만족시킬 때, 복소수 $z_1\\bar{z_2}$의 실수부분과 허수부분의 합은? (단, $\\bar{z_1}$, $\\bar{z_2}$는 각각 $z_1$, $z_2$의 켤레복소수이고 $i=\\sqrt{-1}$이다.) [4.6점]",
    "choices": [
      "$-24$",
      "$-13$",
      "$-6$",
      "$-2$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$z_1\\bar{z_1}=a^2+b^2=29$를 만족시키는 자연수 $a, b$ ($a>b$)는 $a=5, b=2$뿐이므로 $z_1=5+2i$이다.\n$z_2\\bar{z_2}=c^2+d^2=10$을 만족시키는 자연수 $c, d$ ($c<d$)는 $c=1, d=3$뿐이므로 $z_2=1+3i$, 즉 $\\bar{z_2}=1-3i$이다.\n따라서\n$z_1\\bar{z_2}=(5+2i)(1-3i)=5-15i+2i-6i^2=11-13i$\n실수부분은 $11$, 허수부분은 $-13$이므로 두 수의 합은 $11+(-13)=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 곱의 부정방정식 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 해 확정 후 복소수 곱셈만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수 대소 조건과 켤레복소수의 곱으로부터 두 복소수를 유일하게 결정한 뒤 $z_1\\bar{z_2}$의 실수부분과 허수부분의 합을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$a^2+b^2=29$ ($a>b$)에서 $(a,b)=(5,2)$, $c^2+d^2=10$ ($c<d$)에서 $(c,d)=(1,3)$을 확정한다.",
    "decisiveStep": "$z_1\\bar{z_2}=(5+2i)(1-3i)=11-13i$에서 $11+(-13)=-2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$a^2+b^2=29$ ($a>b$)에서 $(a,b)=(5,2)$, $c^2+d^2=10$ ($c<d$)에서 $(c,d)=(1,3)$을 확정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "실수부분과 허수부분의 합은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{z_1}$, $\\bar{z_2}$는 각각 $z_1$, $z_2$의 켤레복소수이고",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "두 복소수 $z_1=a+bi$, $z_2=c+di$"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$a, b, c, d$는 자연수이고 $a>b$, $c<d$"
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
    "points": 4.8,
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
      "인수 판정"
    ],
    "content": "최고차항의 계수가 $1$인 이차다항식 $P(x)$에 대하여 $P(1)\\ne 0$이고, 다항식 $P(x)P(x-3)$이 $(x-1)(x-4)$로 나누어떨어질 때, $P(5)$의 값은? [4.8점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$P(x)P(x-3)$이 $(x-1)(x-4)$로 나누어떨어지므로 인수정리에 의하여\n$x=1$일 때: $P(1)P(-2)=0$\n$x=4$일 때: $P(4)P(1)=0$\n$P(1)\\ne 0$이므로 $P(-2)=0$이고 $P(4)=0$이어야 한다.\n$P(x)$는 최고차항의 계수가 $1$인 이차다항식이므로\n$P(x)=(x+2)(x-4)$\n따라서 $P(5)=(5+2)(5-4)=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리를 이용한 이차다항식 추론 고난도 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 대입 및 비영 조건 추론만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 곱 $P(x)P(x-3)$이 $(x-1)(x-4)$로 나누어떨어지는 조건과 $P(1)\\ne 0$ 조건을 결합해 이차다항식을 유일하게 확정하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$x=1$과 $x=4$를 대입한 식에서 $P(1)\\ne 0$이므로 $P(-2)=0$과 $P(4)=0$임을 추론한다.",
    "decisiveStep": "$P(x)=(x+2)(x-4)$를 확정하고 $P(5)=7$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x=1$과 $x=4$를 대입한 식에서 $P(1)\\ne 0$이므로 $P(-2)=0$과 $P(4)=0$임을 추론한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$P(5)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 이차다항식 $P(x)$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "최고차항 계수가 1인 이차다항식이 주어짐"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$(x-1)(x-4)$로 나누어떨어질 때",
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "content": "이차함수 $f(x)=x^2-4x+t$의 그래프 위의 서로 다른 두 점 $A(a, k)$, $B(b, k)$ ($a<b<c$)에 대하여, 점 $B$를 지나고 기울기가 $4$인 직선이 이 그래프와 다시 만나는 점을 $C(c, d)$라 하자. 점 $C$를 지나고 기울기가 $2$인 직선이 점 $A$를 지날 때, 삼각형 $ABC$의 넓이는? [4.8점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$12$",
      "$16$"
    ],
    "answer": "①",
    "solution": "점 $A(a, k)$와 $B(b, k)$는 $y$좌표가 같으므로 이차함수 $f(x)=(x-2)^2+t-4$의 축 $x=2$에 대하여 대칭이다.\n따라서 $\\dfrac{a+b}{2}=2 \\implies a+b=4$\n직선 $BC$의 기울기가 $4$이므로\n$\\dfrac{f(c)-f(b)}{c-b}=\\dfrac{(c^2-4c+t)-(b^2-4b+t)}{c-b}=b+c-4=4 \\implies b+c=8$\n직선 $AC$의 기울기가 $2$이므로\n$\\dfrac{f(c)-f(a)}{c-a}=a+c-4=2 \\implies a+c=6$\n세 식을 더하면 $2(a+b+c)=18 \\implies a+b+c=9$이므로 $a=1$, $b=3$, $c=5$이다.\n따라서 $\\overline{AB}=b-a=2$, 높이는 $d-k=4(c-b)=8$이므로 삼각형 $ABC$의 넓이는 $\\dfrac{1}{2}\\times 2\\times 8=8$이다.",
    "questionPlan": {
      "status": "OK",
      "engine": "polynomial-spike-v1",
      "plotType": "2D_FUNCTION_PLOT",
      "domain": [
        -1,
        7
      ],
      "range": [
        0,
        12
      ],
      "curves": [
        {
          "id": "f",
          "expr": "x*x - 4*x + 5",
          "color": "#111111",
          "label": "y = f(x)"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 2,
          "label": "A(a,k)"
        },
        {
          "x": 3,
          "y": 2,
          "label": "B(b,k)"
        },
        {
          "x": 5,
          "y": 10,
          "label": "C(c,d)"
        }
      ]
    },
    "solutionPlan": {
      "status": "OK",
      "engine": "polynomial-spike-v1",
      "plotType": "2D_FUNCTION_PLOT",
      "domain": [
        -1,
        7
      ],
      "range": [
        0,
        12
      ],
      "curves": [
        {
          "id": "f",
          "expr": "x*x - 4*x + 5",
          "color": "#111111"
        },
        {
          "id": "l_bc",
          "expr": "4*x - 10",
          "color": "#2563eb",
          "style": "dashed",
          "label": "기울기 4"
        },
        {
          "id": "l_ac",
          "expr": "2*x",
          "color": "#dc2626",
          "style": "dashed",
          "label": "기울기 2"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 2,
          "label": "A(1,2)"
        },
        {
          "x": 3,
          "y": 2,
          "label": "B(3,2)"
        },
        {
          "x": 5,
          "y": 10,
          "label": "C(5,10)"
        }
      ]
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프 위의 세 점이 이루는 두 직선의 기울기와 대칭성을 연립해 세 점의 $x$좌표와 삼각형의 넓이를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "대칭성 $a+b=4$와 두 할선의 기울기 $b+c-4=4$, $a+c-4=2$를 연립한다.",
    "decisiveStep": "$a=1, b=3, c=5$를 구해 밑변 $b-a=2$, 높이 $4(c-b)=8$인 삼각형 넓이 $8$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "대칭성 $a+b=4$와 두 할선의 기울기 $b+c-4=4$, $a+c-4=2$를 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q20",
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
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 $4$인 직선이",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-4x+t$의 그래프 위의"
          }
        ],
        "condition": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "축 $x=2$에 대하여 대칭이다.",
            "evidenceType": "IMPLIED",
            "justification": "y좌표가 같은 두 점의 축 대칭성을 이용함"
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
    "questionType": "단답형",
    "layoutTag": "wide",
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
    "content": "등식 $(2x-1)^4=a_4x^4+a_3x^3+a_2x^2+a_1x+a_0$이 $x$에 대한 항등식일 때, $a_4+a_2+a_0$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$41$",
    "solution": "주어진 항등식에 $x=1$을 대입하면\n$a_4+a_3+a_2+a_1+a_0=(2-1)^4=1$\n$x=-1$을 대입하면\n$a_4-a_3+a_2-a_1+a_0=(-2-1)^4=81$\n두 식을 변끼리 더하면\n$2(a_4+a_2+a_0)=82 \\implies a_4+a_2+a_0=41$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식의 수치대입법 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=1, -1 대입 후 연립 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차식의 항등식 전개에서 수치대입법을 이용해 짝수 차수 항의 계수 합을 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1$과 $x=-1$을 각각 대입한 두 식을 더하여 홀수 차수 항을 소거한다.",
    "decisiveStep": "$2(a_4+a_2+a_0)=1+81=82$에서 $41$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$x=1$과 $x=-1$을 각각 대입한 두 식을 더하여 홀수 차수 항을 소거한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q21",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a_4+a_2+a_0$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "주어진 항등식에 $x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=1과 x=-1을 대입해 짝수 차수 계수의 합을 구함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(2x-1)^4=a_4x^4+a_3x^3+a_2x^2+a_1x+a_0$이"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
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
    "content": "다항식 $P(x)$를 $x^2-3x-4$로 나누었을 때의 몫이 $x^2+x-2$이고 나머지가 $5x-3$일 때, 다항식 $P(x)$를 $x-5$로 나누었을 때의 나머지를 구하는 과정과 정답을 서술하시오. [7점]",
    "choices": [],
    "answer": "$190$",
    "solution": "나눗셈의 관계식에 의하여\n$P(x)=(x^2-3x-4)(x^2+x-2)+5x-3$\n다항식 $P(x)$를 $x-5$로 나누었을 때의 나머지는 나머지정리에 의하여 $P(5)$와 같으므로\n$P(5)=(5^2-3\\cdot 5-4)(5^2+5-2)+5\\cdot 5-3=6\\cdot 28+22=168+22=190$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈과 나머지정리 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 식 작성 및 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 나눗셈 항등식을 세운 뒤 나머지정리를 적용하여 일차식으로 나눈 나머지를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$P(x)=(x^2-3x-4)(x^2+x-2)+5x-3$을 세우고 $P(5)$를 계산한다.",
    "decisiveStep": "$P(5)=6\\cdot 28+22=190$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$P(x)=(x^2-3x-4)(x^2+x-2)+5x-3$을 세우고 $P(5)$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-5$로 나누었을 때의 나머지를 구하는"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(5)$와 같으므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x^2-3x-4$로 나누었을 때의"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫이 $x^2+x-2$이고 나머지가 $5x-3$일 때"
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
    "points": 8.0,
    "questionType": "단답형",
    "layoutTag": "wide",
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
    "content": "실수 $a$, $b$에 대하여 이차함수 $f(x)=x^2-2ax+b$에서 $a=-\\dfrac{1}{2}$일 때, $0\\le x\\le 3$에서 $f(x)$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M=3m$일 때, $2a+b$의 값을 구하시오. [8점]",
    "choices": [],
    "answer": "$5$",
    "solution": "$a=-\\dfrac{1}{2}$을 대입하면 $f(x)=x^2+x+b=\\left(x+\\dfrac{1}{2}\\right)^2+b-\\dfrac{1}{4}$이다.\n축 $x=-\\dfrac{1}{2}$이 구간 $[0, 3]$의 왼쪽에 있으므로 $0\\le x\\le 3$에서 $f(x)$는 $x$의 값이 증가할수록 증가한다.\n따라서 $x=0$일 때 최솟값 $m=b$, $x=3$일 때 최댓값 $M=9+3+b=b+12$이다.\n$M=3m$이므로 $b+12=3b \\implies 2b=12 \\implies b=6$\n따라서 $2a+b=2\\left(-\\dfrac{1}{2}\\right)+6=-1+6=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "축이 구간 밖에 있는 이차함수의 최대·최소 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변형 후 양 끝값 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축이 제한된 구간의 바깥에 위치한 이차함수의 최댓값과 최솟값 관계식으로부터 미정계수를 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$a=-\\frac{1}{2}$일 때 구간 $[0, 3]$에서 최솟값 $m=f(0)=b$, 최댓값 $M=f(3)=b+12$를 구한다.",
    "decisiveStep": "$b+12=3b$에서 $b=6$을 구해 $2a+b=-1+6=5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$a=-\\frac{1}{2}$일 때 구간 $[0, 3]$에서 최솟값 $m=f(0)=b$, 최댓값 $M=f(3)=b+12$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_여수고_1학기_중간_고1_유사2_Q23",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$2a+b$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)=x^2+x+b=\\left(x+\\dfrac{1}{2}\\right)^2+b-\\dfrac{1}{4}$이다.",
            "evidenceType": "IMPLIED",
            "justification": "표준형 변형으로 축의 위치를 확인함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-2ax+b$에서"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$, 최솟값을 $m$이라 하자."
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
