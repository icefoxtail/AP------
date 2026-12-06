window.examTitle = "26_복성고_1학기_중간_고1_유사3";
window.examDisplayTitle = "26_복성고_1학기_중간_고1_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.2,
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
      "교점 개수"
    ],
    "content": "이차함수 $y=x^2-2x+3$의 그래프와 만나는 직선만 &lt;보기&gt;에서 있는 대로 고른 것은? (3.2점)<br>&lt;보기&gt;<br>(가) $y=2x-2$ &nbsp;&nbsp; (나) $y=4x-6$ &nbsp;&nbsp; (다) $y=-2x+3$",
    "choices": [
      "(가)",
      "(나)",
      "(나), (다)",
      "(가), (나)",
      "(가), (다)"
    ],
    "answer": "③",
    "solution": "(가) $x^2-2x+3=2x-2\\implies x^2-4x+5=0$에서 $\\dfrac{D}{4}=4-5=-1<0$이므로 만나지 않는다.\n(나) $x^2-2x+3=4x-6\\implies x^2-6x+9=0$에서 $\\dfrac{D}{4}=9-9=0$이므로 한 점에서 만난다.\n(다) $x^2-2x+3=-2x+3\\implies x^2=0$에서 $x=0$으로 한 점에서 만난다.\n따라서 만나는 직선은 (나), (다)이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 위치 관계 판별식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 직선과의 연립 판별식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 세 직선의 교점 존재 여부를 판별식으로 판정해 만나는 직선만 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 직선의 식을 $y=x^2-2x+3$과 연립하여 판별식 $D\\ge 0$인지 확인한다.",
    "decisiveStep": "(가)는 $D/4=-1<0$, (나)는 $D/4=0$, (다)는 $D/4=0$이므로 (나), (다)만 만난다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "각 직선의 식을 $y=x^2-2x+3$과 연립하여 판별식 $D\\ge 0$인지 확인한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "그래프와 만나는 직선만"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D}{4}=4-5=-1<0$",
            "evidenceType": "IMPLIED",
            "justification": "연립한 이차방정식의 판별식으로 교점 유무를 판정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2x+3$의 그래프"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_복성고_1학기_중간_고1_유사3/q01-solution.svg",
    "solutionImageAlt": "(가)는 포물선과 만나지 않고, (나)는 (3,6), (다)는 (0,3)에서 각각 접한다.",
    "solutionImageCaption": "(가)는 포물선과 만나지 않고, (나)는 (3,6), (다)는 (0,3)에서 각각 접한다."
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.3,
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
    "content": "두 다항식 $A=2x^2-3x+4$, $B=x^2+2x-5$에 대하여 $2A-B+C=3x^2-x+1$을 만족시키는 다항식 $C$는? (3.3점)",
    "choices": [
      "$7x-12$",
      "$7x+12$",
      "$-7x-12$",
      "$9x-12$",
      "$7x-14$"
    ],
    "answer": "①",
    "solution": "$2A-B=2(2x^2-3x+4)-(x^2+2x-5)=3x^2-8x+13$\n$C=(3x^2-x+1)-(3x^2-8x+13)=7x-12$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈·뺄셈 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이항 후 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 덧셈·뺄셈 등식 $2A-B+C=3x^2-x+1$에서 미지의 다항식 $C$를 역산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-B=3x^2-8x+13$을 먼저 계산한 뒤 $(3x^2-x+1)-(2A-B)$로 $C$를 구한다.",
    "decisiveStep": "$C=(3x^2-x+1)-(3x^2-8x+13)=7x-12$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2A-B=3x^2-8x+13$을 먼저 계산한 뒤 $(3x^2-x+1)-(2A-B)$로 $C$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "만족시키는 다항식 $C$는?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "$2A-B=2(2x^2-3x+4)-(x^2+2x-5)=3x^2-8x+13$",
            "evidenceType": "IMPLIED",
            "justification": "이항하여 동류항끼리 정리함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^2-3x+4$, $B=x^2+2x-5$"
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
    "points": 3.3,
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
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "고차식 전개"
    ],
    "content": "다항식 $(2x-1)(x+a)+(x^2+3)(x+b)$의 전개식에서 $x$의 계수가 $4$, 상수항이 $8$일 때, $a+2b$의 값은? (단, $a, b$는 상수) (3.3점)",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "전개식에서 $x$항은 $(2a-1)x+3x=(2a+2)x$이므로 $2a+2=4\\implies a=1$\n상수항은 $-a+3b=8$이므로 $-1+3b=8\\implies b=3$\n따라서 $a+2b=1+2(3)=7$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차항 계수와 상수항 추출만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 전개에서 $x$의 계수와 상수항만 추출해 미정계수 $a, b$를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x$의 계수 $2a+2=4$와 상수항 $-a+3b=8$을 차례로 풀어 $a, b$를 구한다.",
    "decisiveStep": "$a=1, b=3$을 구해 $a+2b=7$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$x$의 계수 $2a+2=4$와 상수항 $-a+3b=8$을 차례로 풀어 $a, b$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q03",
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
            "term": "전개",
            "src": "stem",
            "quote": "전개식에서"
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$2a+2=4\\implies a=1$",
            "evidenceType": "IMPLIED",
            "justification": "x의 계수와 상수항을 각각 비교해 a, b를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(2x-1)(x+a)+(x^2+3)(x+b)$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a, b$는 상수"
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
    "points": 3.5,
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
    "content": "$(1+i)^4+\\left(\\dfrac{2}{1-i}\\right)^3+\\left(\\dfrac{1-i}{1+i}\\right)^6=a+bi$일 때, $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$이고 $a, b$는 실수) (3.5점)",
    "choices": [
      "$45$",
      "$49$",
      "$51$",
      "$53$",
      "$57$"
    ],
    "answer": "④",
    "solution": "$(1+i)^4=\\{(1+i)^2\\}^2=(2i)^2=-4$\n$\\dfrac{2}{1-i}=\\dfrac{2(1+i)}{2}=1+i$이므로 $\\left(\\dfrac{2}{1-i}\\right)^3=(1+i)^3=(2i)(1+i)=-2+2i$\n$\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{2}=-i$이므로 $\\left(\\dfrac{1-i}{1+i}\\right)^6=(-i)^6=i^6=-1$\n따라서 준 식$=-4+(-2+2i)+(-1)=-7+2i$이므로 $a=-7, b=2$\n$a^2+b^2=(-7)^2+2^2=53$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화와 제곱 성질 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 거듭제곱과 분모의 실수화를 조합해 $a+bi$ 꼴로 정리한 뒤 $a^2+b^2$을 구한다.",
    "level": "중",
    "primaryMethod": "$(1+i)^2=2i$, $\\frac{2}{1-i}=1+i$, $\\frac{1-i}{1+i}=-i$로 각각 간단히 한 뒤 거듭제곱을 계산한다.",
    "decisiveStep": "$-4+(-2+2i)+(-1)=-7+2i$에서 $a^2+b^2=53$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$(1+i)^2=2i$, $\\frac{2}{1-i}=1+i$, $\\frac{1-i}{1+i}=-i$로 각각 간단히 한 뒤 거듭제곱을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q04",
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
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$(1+i)^4=\\{(1+i)^2\\}^2=(2i)^2=-4$",
            "evidenceType": "IMPLIED",
            "justification": "복소수의 거듭제곱을 간단히 정리함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$(1+i)^4+\\left(\\dfrac{2}{1-i}\\right)^3+\\left(\\dfrac{1-i}{1+i}\\right)^6=a+bi$"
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
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "모든 모서리의 길이의 합이 $48$이고, 대각선의 길이가 $8$인 직육면체의 겉넓이는? (3.5점)",
    "choices": [
      "$72$",
      "$76$",
      "$78$",
      "$80$",
      "$84$"
    ],
    "answer": "④",
    "solution": "직육면체의 가로, 세로, 높이의 길이를 각각 $a, b, c$라 하면\n$4(a+b+c)=48\\implies a+b+c=12$\n대각선의 길이가 $8$이므로 $\\sqrt{a^2+b^2+c^2}=8\\implies a^2+b^2+c^2=64$\n따라서 직육면체의 겉넓이는\n$2(ab+bc+ca)=(a+b+c)^2-(a^2+b^2+c^2)=12^2-64=80$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "문장제 직육면체 곱셈공식 문항으로 발문 그림 없이도 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체의 모서리 합과 대각선 길이 조건을 곱셈공식 $(a+b+c)^2$에 연결해 겉넓이를 구한다.",
    "level": "중",
    "primaryMethod": "가로, 세로, 높이를 $a, b, c$라 두고 $a+b+c=12$, $a^2+b^2+c^2=64$에서 $2(ab+bc+ca)$를 계산한다.",
    "decisiveStep": "$2(ab+bc+ca)=12^2-64=80$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "가로, 세로, 높이를 $a, b, c$라 두고 $a+b+c=12$, $a^2+b^2+c^2=64$에서 $2(ab+bc+ca)$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "직육면체의 겉넓이는?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$2(ab+bc+ca)=(a+b+c)^2-(a^2+b^2+c^2)=12^2-64=80$",
            "evidenceType": "IMPLIED",
            "justification": "세 수의 합의 제곱 공식을 변형해 겉넓이를 구함"
          }
        ],
        "given": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "모든 모서리의 길이의 합이 $48$이고"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_복성고_1학기_중간_고1_유사3/q05-solution.svg",
    "solutionImageAlt": "서로 수직인 a,b,c 방향의 모서리와 직육면체 내부를 지나는 길이 8의 공간대각선이다. 세 모서리 길이의 합이 12이고 세 제곱의 합이 64이다.",
    "solutionImageCaption": "서로 수직인 a,b,c 방향의 모서리와 직육면체 내부를 지나는 길이 8의 공간대각선이다. 세 모서리 길이의 합이 12이고 세 제곱의 합이 64이다."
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
    "content": "등식 $a(x-3)+b(x+2)(x-3)=cx(x+2)+2x-21$이 $x$에 대한 항등식이 되도록 하는 실수 $a, b, c$에 대하여 $a+b+c$의 값은? (3.5점)",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로\n$x=3$을 대입하면 $0=15c+6-21\\implies 15c=15\\implies c=1$\n$x=-2$를 대입하면 $-5a=-4-21=-25\\implies a=5$\n양변의 $x^2$의 계수를 비교하면 $b=c=1$\n따라서 $a+b+c=5+1+1=7$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 수치대입·계수비교 병행 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 이차항 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 수치대입법($x=3, x=-2$)과 최고차항 계수 비교법을 병행해 미정계수를 구한다.",
    "level": "중",
    "primaryMethod": "$x=3$과 $x=-2$를 대입해 $c, a$를 구한 뒤 양변의 $x^2$ 계수를 비교해 $b$를 얻는다.",
    "decisiveStep": "$c=1, a=5, b=1$에서 $a+b+c=7$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$x=3$과 $x=-2$를 대입해 $c, a$를 구한 뒤 양변의 $x^2$ 계수를 비교해 $b$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "$x=3$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "인수가 0이 되는 x=3, x=-2를 대입함"
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "양변의 $x^2$의 계수를 비교하면 $b=c=1$",
            "evidenceType": "IMPLIED",
            "justification": "이차항 계수를 비교해 b를 구함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식이 되도록"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a, b, c$에 대하여"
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
      "교점 개수"
    ],
    "content": "직선 $y=x+k$가 이차함수 $y=x^2-3x+8$의 그래프와 만나지 않고, 이차함수 $y=-x^2+3x-3$의 그래프와도 만나지 않도록 하는 모든 정수 $k$의 개수는? (3.8점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$x^2-3x+8=x+k\\implies x^2-4x+8-k=0$이 실근을 갖지 않으므로\n$\\dfrac{D_1}{4}=4-(8-k)=k-4<0\\implies k<4$\n$-x^2+3x-3=x+k\\implies x^2-2x+k+3=0$도 실근을 갖지 않으므로\n$\\dfrac{D_2}{4}=1-(k+3)=-k-2<0\\implies k>-2$\n따라서 $-2<k<4$이므로 정수 $k$는 $-1, 0, 1, 2, 3$의 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 두 이차함수의 위치 관계 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "1",
          "-3",
          "8"
        ],
        "domain": [
          -1,
          5
        ],
        "viewport": [
          -1,
          5,
          -6,
          14
        ],
        "requiredPoints": [
          {
            "id": "V1",
            "x": 1.5,
            "y": 5.75
          }
        ],
        "overlays": [
          {
            "kind": "polynomial",
            "coefficients": [
              "-1",
              "3",
              "-3"
            ]
          },
          {
            "kind": "line",
            "coefficients": [
              "1",
              "1"
            ],
            "label": "y=x+k"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "직선 y=x+k가 두 포물선 사이에 위치할 때(-2<k<4) 두 그래프 모두와 만나지 않는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 직선이 두 포물선 모두와 만나지 않을 조건을 연립판별식 부등식으로 풀어 정수 $k$의 개수를 센다.",
    "level": "중",
    "primaryMethod": "$x^2-3x+8=x+k$와 $-x^2+3x-3=x+k$의 판별식이 모두 $0$보다 작도록 하는 $k$의 범위를 구한다.",
    "decisiveStep": "$-2<k<4$에서 정수 $k=-1, 0, 1, 2, 3$의 개수 $5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-3x+8=x+k$와 $-x^2+3x-3=x+k$의 판별식이 모두 $0$보다 작도록 하는 $k$의 범위를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D_1}{4}=4-(8-k)=k-4<0\\implies k<4$",
            "evidenceType": "IMPLIED",
            "justification": "두 연립방정식의 판별식이 모두 음수임을 이용함"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=x+k$가"
          },
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-3x+8$의 그래프"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_복성고_1학기_중간_고1_유사3/q07-solution.svg",
    "solutionImageAlt": "점선 y=x−2와 y=x+4는 각각 한 포물선에 접하는 경계이다. 그 사이의 한 예 y=x+1은 두 포물선 모두와 만나지 않는다.",
    "solutionImageCaption": "점선 y=x−2와 y=x+4는 각각 한 포물선에 접하는 경계이다. 그 사이의 한 예 y=x+1은 두 포물선 모두와 만나지 않는다."
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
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
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "오늘이 수요일일 때, 오늘로부터 $15^9+22$일 후는 무슨 요일인가? (4.0점)",
    "choices": [
      "금요일",
      "토요일",
      "일요일",
      "월요일",
      "화요일"
    ],
    "answer": "①",
    "solution": "$15=2\\times 7+1$이므로 다항식 $(x+1)^9$을 $x$로 나눈 나머지가 $1$인 것과 같이 $15^9$을 $7$로 나눈 나머지는 $1$이다.\n또한 $22=3\\times 7+1$이므로 $22$를 $7$로 나눈 나머지도 $1$이다.\n따라서 $15^9+22$를 $7$로 나눈 나머지는 $1+1=2$이므로 수요일로부터 $2$일 후는 금요일이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리를 활용한 요일 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "7로 나눈 나머지 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 나눗셈의 원리($15=2\\times 7+1$)를 이용해 큰 수의 거듭제곱을 $7$로 나눈 나머지로 요일을 판정한다.",
    "level": "중",
    "primaryMethod": "$15=14+1$에서 $15^9$을 $7$로 나눈 나머지가 $1$임을 구해 $(15^9+22)$를 $7$로 나눈 나머지를 계산한다.",
    "decisiveStep": "$15^9+22$를 $7$로 나눈 나머지가 $2$이므로 수요일에서 $2$일 후인 금요일을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$15=14+1$에서 $15^9$을 $7$로 나눈 나머지가 $1$임을 구해 $(15^9+22)$를 $7$로 나눈 나머지를 계산한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "solution",
            "quote": "$15^9+22$를 $7$로 나눈 나머지는 $1+1=2$이므로",
            "evidenceType": "IMPLIED",
            "justification": "7로 나눈 나머지를 구해 요일을 결정함"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "solution",
            "quote": "다항식 $(x+1)^9$을 $x$로 나눈 나머지가 $1$인 것과 같이",
            "evidenceType": "IMPLIED",
            "justification": "다항식 나눗셈 나머지 구조를 수의 나눗셈에 적용함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$15^9+22$일 후는"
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
    "content": "두 이차함수 $f(x)=x^2-2x+2$, $g(x)=-2x^2+4x+11$의 그래프의 두 교점의 $x$좌표를 $\\alpha, \\beta$ ($\\alpha<\\beta$)라 하자. $\\alpha \\le x \\le \\beta$에서 함수 $h(x)=g(x)-f(x)$의 최댓값은? (4.0점)",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$h(x)=g(x)-f(x)=(-2x^2+4x+11)-(x^2-2x+2)=-3x^2+6x+9$\n$h(x)=0$에서 $-3(x+1)(x-3)=0$이므로 $\\alpha=-1, \\beta=3$\n한편 $h(x)=-3(x-1)^2+12$이고 꼭짓점의 $x$좌표 $1$이 $-1\\le x\\le 3$에 속하므로\n구하는 최댓값은 $h(1)=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수의 차 함수 최댓값 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-3",
          "6",
          "9"
        ],
        "domain": [
          -1,
          3
        ],
        "viewport": [
          -2,
          4,
          -2,
          14
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            -1,
            3
          ]
        },
        "requiredPoints": [
          {
            "id": "A",
            "x": -1,
            "y": 0
          },
          {
            "id": "V",
            "x": 1,
            "y": 12
          },
          {
            "id": "B",
            "x": 3,
            "y": 0
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "구간 [-1, 3]에서 h(x)=g(x)-f(x)는 x=1일 때 최댓값 12를 갖는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 차 $h(x)=g(x)-f(x)$가 두 교점 $\\alpha, \\beta$를 $x$절편으로 가짐을 이용해 최댓값을 구한다.",
    "level": "중",
    "primaryMethod": "$h(x)=-3x^2+6x+9=-3(x-1)^2+12$로 변형하고 $\\alpha=-1, \\beta=3$ 사이에 꼭짓점 $x=1$이 있음을 확인한다.",
    "decisiveStep": "구간 $[-1, 3]$에서 $x=1$일 때 최댓값 $12$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$h(x)=-3x^2+6x+9=-3(x-1)^2+12$로 변형하고 $\\alpha=-1, \\beta=3$ 사이에 꼭짓점 $x=1$이 있음을 확인한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "함수 $h(x)=g(x)-f(x)$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$h(x)=-3(x-1)^2+12$",
            "evidenceType": "IMPLIED",
            "justification": "차 함수의 꼭짓점을 구하기 위해 완전제곱식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $f(x)=x^2-2x+2$, $g(x)=-2x^2+4x+11$"
          },
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 교점의 $x$좌표를 $\\alpha, \\beta$"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_복성고_1학기_중간_고1_유사3/q09-solution.svg",
    "solutionImageAlt": "두 곡선 사이 거리를 나타내는 h는 교점 x=−1,3에서 0이고, 그 사이 꼭짓점 (1,12)에서 최대이다.",
    "solutionImageCaption": "두 곡선 사이 거리를 나타내는 h는 교점 x=−1,3에서 0이고, 그 사이 꼭짓점 (1,12)에서 최대이다."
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
    "wide": false,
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
    "content": "다항식 $f(x)$를 $x+1$로 나누었을 때의 몫은 $Q(x)$, 나머지는 $3$이다. $Q(x)$를 $x^2-3x+2$로 나누었을 때의 나머지가 $4x-1$이고, $f(x)$를 $x^2-x-2$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(5)$의 값은? (4.1점)",
    "choices": [
      "$38$",
      "$41$",
      "$45$",
      "$48$",
      "$52$"
    ],
    "answer": "③",
    "solution": "$f(x)=(x+1)Q(x)+3$이므로 $f(-1)=3$\n또 $Q(x)=(x-1)(x-2)Q_1(x)+4x-1$이므로 $Q(2)=4(2)-1=7$\n따라서 $f(2)=(2+1)Q(2)+3=3\\times 7+3=24$\n$f(x)$를 $x^2-x-2=(x+1)(x-2)$로 나눈 나머지 $R(x)=ax+b$에 대하여\n$R(-1)=-a+b=3$, $R(2)=2a+b=24$\n두 식을 빼면 $3a=21\\implies a=7$, $b=10$\n그러므로 $R(x)=7x+10$이고 $R(5)=7(5)+10=45$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "몫의 나눗셈과 나머지정리 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 일차식 연립만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연쇄적인 다항식 나눗셈 관계식에서 $f(-1)$과 $f(2)$를 구해 이차식으로 나눈 나머지 $R(x)$를 결정한다.",
    "level": "중",
    "primaryMethod": "$f(x)=(x+1)Q(x)+3$과 $Q(2)=7$로부터 $f(-1)=3, f(2)=24$를 구해 $R(x)=ax+b$를 연립한다.",
    "decisiveStep": "$R(x)=7x+10$을 구하여 $R(5)=45$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$f(x)=(x+1)Q(x)+3$과 $Q(2)=7$로부터 $f(-1)=3, f(2)=24$를 구해 $R(x)=ax+b$를 연립한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(5)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$R(-1)=-a+b=3$, $R(2)=2a+b=24$",
            "evidenceType": "IMPLIED",
            "justification": "인수 x+1, x-2의 근을 대입해 R(x)를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x+1$로 나누었을 때의 몫은 $Q(x)$"
          },
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $4x-1$이고"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "이차방정식 $x^2-2(2k-a)x+4k^2-16k+b=0$이 모든 실수 $k$에 대하여 실근을 갖도록 하는 두 정수 $a, b$에 대하여 $a+b$의 최댓값은? (4.1점)",
    "choices": [
      "$20$",
      "$21$",
      "$22$",
      "$23$",
      "$24$"
    ],
    "answer": "①",
    "solution": "실근을 가지므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(2k-a)^2-(4k^2-16k+b)=(16-4a)k+(a^2-b)\\ge 0$\n이 부등식이 모든 실수 $k$에 대하여 성립해야 하므로 $k$의 계수가 $0$이어야 한다.\n$16-4a=0\\implies a=4$, 그리고 $a^2-b\\ge 0\\implies 16-b\\ge 0\\implies b\\le 16$\n따라서 $a+b\\le 4+16=20$이므로 최댓값은 $20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모든 실수 $k$에 대한 실근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식 항등 조건 판별만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 실수 $k$에 대하여 판별식 $D\\ge 0$이 성립할 조건을 일차항 소거와 상수항 부등식으로 풀어낸다.",
    "level": "중",
    "primaryMethod": "$\\frac{D}{4}=(16-4a)k+(a^2-b)\\ge 0$이 모든 실수 $k$에 성립하려면 $16-4a=0$이고 $a^2-b\\ge 0$이어야 한다.",
    "decisiveStep": "$a=4$, $b\\le 16$을 구해 $a+b$의 최댓값 $20$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$\\frac{D}{4}=(16-4a)k+(a^2-b)\\ge 0$이 모든 실수 $k$에 성립하려면 $16-4a=0$이고 $a^2-b\\ge 0$이어야 한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_ROOTS",
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$a+b$의 최댓값은?"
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
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2(2k-a)x+4k^2-16k+b=0$"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "모든 실수 $k$에 대하여 실근을 갖도록"
          },
          {
            "term": "정수",
            "src": "stem",
            "quote": "두 정수 $a, b$에 대하여"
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
    "points": 4.2,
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
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "$100$ 이하의 자연수 $n$에 대하여 $\\left(\\dfrac{1-i}{1+i}\\right)^n+\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{2n}=2$를 만족시키는 $n$의 개수는? (단, $i=\\sqrt{-1}$) (4.2점)",
    "choices": [
      "$15$",
      "$20$",
      "$25$",
      "$30$",
      "$35$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{1-i}{1+i}=-i$, $\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=i$이므로 주어진 식은 $(-i)^n+i^n=2$\n(i) $n=4k$일 때: $(-i)^{4k}+i^{4k}=1+1=2$ (성립)\n(ii) $n=4k+1$일 때: $-i+i=0$ (거짓)\n(iii) $n=4k+2$일 때: $-1-1=-2$ (거짓)\n(iv) $n=4k+3$일 때: $i-i=0$ (거짓)\n따라서 $n$은 $4$의 배수이므로 $100$ 이하의 자연수 $n$의 개수는 $25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱 주기성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4주기 분류만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 거듭제곱을 $-i$와 $i$로 단순화한 뒤 합이 $2$가 되는 주기 $4$의 배수 $n$을 센다.",
    "level": "중",
    "primaryMethod": "$\\frac{1-i}{1+i}=-i$, $\\left(\\frac{1+i}{\\sqrt{2}}\\right)^2=i$로 바꾸어 $(-i)^n+i^n=2$를 $n$을 $4$로 나눈 나머지로 분류한다.",
    "decisiveStep": "$n$이 $4$의 배수일 때만 $1+1=2$가 성립하므로 $100$ 이하에서 $25$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$\\frac{1-i}{1+i}=-i$, $\\left(\\frac{1+i}{\\sqrt{2}}\\right)^2=i$로 바꾸어 $(-i)^n+i^n=2$를 $n$을 $4$로 나눈 나머지로 분류한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "만족시키는 $n$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "주어진 식은 $(-i)^n+i^n=2$",
            "evidenceType": "IMPLIED",
            "justification": "4주기성을 이용해 나머지별로 식의 값을 분류함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$\\left(\\dfrac{1-i}{1+i}\\right)^n+\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{2n}=2$"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$100$ 이하의 자연수 $n$에 대하여"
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
    "points": 4.2,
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
    "content": "최고차항의 계수가 $1$인 이차함수 $f(x)$의 그래프와 $x$축의 두 교점의 $x$좌표를 각각 $\\alpha, \\beta$ ($0<\\alpha<\\beta$)라 하자. $f\\left(\\dfrac{\\alpha+\\beta}{2}\\right)=-4$이고 $f(4)=5$를 만족시킬 때, $f(6)$의 값은? (4.2점)",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $f(x)$의 그래프의 축은 $x=\\dfrac{\\alpha+\\beta}{2}$이므로 $p=\\dfrac{\\alpha+\\beta}{2}$라 하면 $f(x)=(x-p)^2-4$\n$f(4)=(4-p)^2-4=5\\implies (4-p)^2=9\\implies p=1$ 또는 $p=7$\n만약 $p=1$이면 $f(x)=(x-1)^2-4=0$에서 $\\alpha=-1<0$이므로 $0<\\alpha$에 모순이다.\n$p=7$이면 $\\alpha=5, \\beta=9$로 $0<\\alpha<\\beta$를 만족시킨다.\n따라서 $f(x)=(x-7)^2-4$이므로 $f(6)=(6-7)^2-4=-3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 대칭축과 절편 조건 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "1",
          "-14",
          "45"
        ],
        "domain": [
          3,
          11
        ],
        "viewport": [
          2,
          12,
          -5,
          7
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": 5,
            "y": 0
          },
          {
            "id": "V",
            "x": 7,
            "y": -4
          },
          {
            "id": "B",
            "x": 9,
            "y": 0
          },
          {
            "id": "P",
            "x": 4,
            "y": 5
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "축이 x=7일 때 두 x절편은 5, 9로 양수 조건 0<alpha<beta를 만족한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 함숫값으로 꼭짓점 $y$좌표 $-4$를 파악하고 $0<\\alpha<\\beta$ 부호 조건으로 두 후보 중 하나를 걸러낸다.",
    "level": "중",
    "primaryMethod": "$p=\\frac{\\alpha+\\beta}{2}$로 두어 $f(x)=(x-p)^2-4$라 놓고 $f(4)=5$에서 나온 $p=1, 7$ 중 $0<\\alpha$를 만족하는 $p=7$을 택한다.",
    "decisiveStep": "$f(x)=(x-7)^2-4$에서 $f(6)=-3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$p=\\frac{\\alpha+\\beta}{2}$로 두어 $f(x)=(x-p)^2-4$라 놓고 $f(4)=5$에서 나온 $p=1, 7$ 중 $0<\\alpha$를 만족하는 $p=7$을 택한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(6)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "이차함수 $f(x)$의 그래프의 축은 $x=\\dfrac{\\alpha+\\beta}{2}$이므로",
            "evidenceType": "IMPLIED",
            "justification": "두 절편의 중점이 대칭축임을 이용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 이차함수 $f(x)$의 그래프"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "$0<\\alpha<\\beta$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_복성고_1학기_중간_고1_유사3/q13-solution.svg",
    "solutionImageAlt": "두 후보는 모두 (4,5)를 지나지만, 축이 x=1인 후보는 음의 영점 −1을 가지므로 제외한다. 두 영점이 모두 양수인 축 x=7의 포물선을 사용한다.",
    "solutionImageCaption": "두 후보는 모두 (4,5)를 지나지만, 축이 x=1인 후보는 음의 영점 −1을 가지므로 제외한다. 두 영점이 모두 양수인 축 x=7의 포물선을 사용한다."
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수와 순열",
      "합·곱의 법칙",
      "경우를 나누어 세기"
    ],
    "content": "$-3$부터 $3$까지의 정수가 각각 하나씩 적혀 있는 $7$장의 카드가 있다. 이 중 서로 다른 $3$장의 카드를 한 장씩 뽑아 카드에 적힌 숫자를 차례로 $a, b, c$라 할 때, 다음 &lt;조건&gt;을 만족시키는 순서쌍 $(a, b, c)$의 개수는? (단, $i=\\sqrt{-1}$)<br>&lt;조건&gt;<br>가. $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$ ($a\\ne 0, b\\ne 0$) &nbsp;&nbsp; 나. $a<b<c$ (4.2점)",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "③",
    "solution": "조건 가에서 $a\\ne 0, b\\ne 0$이고 $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$이므로 $a<0$이고 $b<0$이다.\n조건 나에서 $a<b<c$이므로 $a, b\\in\\{-3, -2, -1\\}$이다.\n(i) $b=-2$일 때: $a=-3$ ($1$가지), $c\\in\\{-1, 0, 1, 2, 3\\}$ ($5$가지) $\\implies 1\\times 5=5$개\n(ii) $b=-1$일 때: $a\\in\\{-3, -2\\}$ ($2$가지), $c\\in\\{0, 1, 2, 3\\}$ ($4$가지) $\\implies 2\\times 4=8$개\n따라서 구하는 순서쌍의 개수는 $5+8=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 부호 조건과 경우의 수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기준값 $b$에 따른 케이스 분류 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 성질과 대소 부등식을 결합하여 조건을 만족하는 카드 뽑기 순서쌍 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "조건 가에서 $a<0, b<0$임을 파악하고, 조건 나 $a<b<c$에 맞추어 $(a, b)$를 분류해 $c$의 개수를 곱한다.",
    "decisiveStep": "$b=-2$일 때 $5$가지, $b=-1$일 때 $2\\times 4=8$가지로 총 $13$개를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "합·곱의 법칙",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "조건 가에서 $a<0, b<0$임을 파악하고, 조건 나 $a<b<c$에 맞추어 $(a, b)$를 분류해 $c$의 개수를 곱한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "순서쌍 $(a, b, c)$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "구하는 순서쌍의 개수는 $5+8=13$이다.",
            "evidenceType": "IMPLIED",
            "justification": "b=-2와 b=-1의 배반 사건을 나누어 더함"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "$-3$부터 $3$까지의 정수가 각각 하나씩 적혀 있는"
          }
        ],
        "condition": [
          {
            "term": "음수",
            "src": "solution",
            "quote": "$a<0$이고 $b<0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근 곱의 부호 성질로부터 도출함"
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
    "wide": false,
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
      "수의 계산"
    ],
    "content": "두 자리의 자연수 $a, b, c$에 대하여 $15^4+2\\times 15^2+9=a\\times b\\times c$ ($a<b<c$)를 만족시키는 모든 순서쌍 $(a, b, c)$의 개수는? (4.2점)",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "$x=15$라 하면 $x^4+2x^2+9=(x^2+3)^2-(2x)^2=(x^2-2x+3)(x^2+2x+3)$\n$x=15$를 대입하면 $(225-30+3)(225+30+3)=198\\times 258=(2\\cdot 3^2\\cdot 11)(2\\cdot 3\\cdot 43)=2^2\\cdot 3^3\\cdot 11\\cdot 43$\n(i) $43$이 가장 큰 수 $c$인 경우: $ab=2^2\\cdot 3^3\\cdot 11=1188$에서 $a<b<43$인 두 자리 수는 $(33, 36, 43)$ ($1$개)\n(ii) $c=86$인 경우: $ab=2\\cdot 3^3\\cdot 11=594$에서 $a<b<86$인 두 자리 수는 $(11, 54, 86), (18, 33, 86), (22, 27, 86)$ ($3$개)\n(iii) $43$이 $a$ 또는 $b$이고 $c>43$인 두 자리 약수인 경우:\n$c=44$일 때 $(27, 43, 44)$, $c=54$일 때 $(22, 43, 54)$, $c=66$일 때 $(18, 43, 66)$, $c=99$일 때 $(12, 43, 99)$ ($4$개)\n따라서 모두 $1+3+4=8$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차식 인수분해와 소인수분해 활용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 약수 분해 나열만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차식 인수분해 공식으로 $15^4+2\\times 15^2+9$를 소인수분해한 뒤 두 자리 세 자연수 곱으로 분해하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^4+2x^2+9=(x^2+3)^2-(2x)^2=(x^2-2x+3)(x^2+2x+3)$을 이용해 $198\\times 258=2^2\\cdot 3^3\\cdot 11\\cdot 43$으로 소인수분해한다.",
    "decisiveStep": "가장 큰 두 자리 수 $c$의 후보($43, 44, 54, 66, 86, 99$)별로 $a<b<c$를 만족하는 쌍을 세어 $8$개를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$x^4+2x^2+9=(x^2+3)^2-(2x)^2=(x^2-2x+3)(x^2+2x+3)$을 이용해 $198\\times 258=2^2\\cdot 3^3\\cdot 11\\cdot 43$으로 소인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "모든 순서쌍 $(a, b, c)$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$x^4+2x^2+9=(x^2+3)^2-(2x)^2=(x^2-2x+3)(x^2+2x+3)$",
            "evidenceType": "IMPLIED",
            "justification": "복이차식을 제곱의 차로 변형해 인수분해함"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "두 자리의 자연수 $a, b, c$에 대하여"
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
    "content": "이차방정식 $x^2-6x+4=0$의 두 실근을 $\\alpha, \\beta$ ($\\alpha<\\beta$)라 하자. 아래의 그림과 같이 $\\angle B=90^\\circ$이고 $\\overline{AB}=\\alpha$, $\\overline{BC}=\\beta$인 직각삼각형 $ABC$ 안에 두 변이 각각 선분 $AB$, 선분 $BC$ 위에 있고 한 꼭짓점 $D$가 선분 $AC$ 위에 있는 직사각형을 내접시킬 때, 이 직사각형의 넓이의 최댓값은? (4.3점)",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{7}{8}$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "직사각형에서 선분 $AB$ 위의 변의 길이를 $x$ ($0<x<\\alpha$), 선분 $BC$ 위의 변의 길이를 $y$ ($0<y<\\beta$)라 하면 닮음에 의하여\n$\\dfrac{\\alpha-x}{\\alpha}=\\dfrac{y}{\\beta}\\implies y=\\beta\\left(1-\\dfrac{x}{\\alpha}\\right)$\n따라서 직사각형의 넓이 $S=xy=\\dfrac{\\beta}{\\alpha}x(\\alpha-x)=-\\dfrac{\\beta}{\\alpha}\\left(x-\\dfrac{\\alpha}{2}\\right)^2+\\dfrac{\\alpha\\beta}{4}$\n근과 계수의 관계에 의하여 $\\alpha\\beta=4$이므로 넓이의 최댓값은 $\\dfrac{4}{4}=1$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "spec": "직각삼각형 ABC(∠B=90° 직각 표식, AB=alpha, BC=beta 라벨) 내부에 두 변이 AB, BC에 놓이고 꼭짓점 D가 빗변 AC 위에 있는 직사각형을 실선으로 작도한다(면 채움 없음)."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "닮음비와 이차함수 꼭짓점 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근으로 두 변의 길이가 주어진 직각삼각형에 내접하는 직사각형 넓이의 최댓값을 구한다.",
    "level": "상",
    "primaryMethod": "닮음비를 이용해 직사각형의 넓이를 $x$에 대한 이차함수로 나타낸 뒤 최댓값 $\\frac{1}{4}\\alpha\\beta$를 구한다.",
    "decisiveStep": "$\\alpha\\beta=4$로부터 넓이의 최댓값 $\\frac{1}{4}(4)=1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "닮음비를 이용해 직사각형의 넓이를 $x$에 대한 이차함수로 나타낸 뒤 최댓값 $\\frac{1}{4}\\alpha\\beta$를 구한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "직사각형의 넓이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha\\beta=4$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-6x+4=0$의 두 실근"
          },
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $ABC$ 안에"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_복성고_1학기_중간_고1_유사3/q16-problem.svg",
    "solutionImage": "assets/images/26_복성고_1학기_중간_고1_유사3/q16-solution.svg"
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
    "content": "이차방정식 $x^2+mx+n=0$ ($m, n$은 실수)의 한 근인 복소수 $z$가 다음 &lt;조건&gt;을 만족시킬 때, $m^2+n^2$의 값은? (단, $\\overline{z}$는 $z$의 켤레복소수이다.)<br>&lt;조건&gt;<br>가. $z^2-z\\overline{z}+\\overline{z}^2=0$ &nbsp;&nbsp; 나. $z$의 실수부분과 허수부분을 각각 $a, b$라 할 때, $a^2+b^2=4$이다. (4.3점)",
    "choices": [
      "$24$",
      "$28$",
      "$32$",
      "$36$",
      "$40$"
    ],
    "answer": "②",
    "solution": "이차방정식의 계수가 실수이고 한 근이 $z$이므로 다른 한 근은 $\\overline{z}$이다.\n(단, $z$가 실수이면 조건 가에서 $z^2=0\\implies z=0$이 되어 $a^2+b^2=4$에 모순이다.)\n근과 계수의 관계에 의하여 $z+\\overline{z}=-m$, $z\\overline{z}=n$\n조건 나에서 $z\\overline{z}=a^2+b^2=4$이므로 $n=4$\n조건 가에서 $(z+\\overline{z})^2-3z\\overline{z}=0\\implies (-m)^2-3n=0\\implies m^2=3(4)=12$\n따라서 $m^2+n^2=12+4^2=28$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근과 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형과 대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실계수 이차방정식의 켤레복소수 근 성질과 켤레식 변형을 결합해 계수의 제곱합 $m^2+n^2$을 구한다.",
    "level": "상",
    "primaryMethod": "근과 계수의 관계 $z+\\overline{z}=-m, z\\overline{z}=n$을 이용해 $(z+\\overline{z})^2-3z\\overline{z}=0$에 대입한다.",
    "decisiveStep": "$n=a^2+b^2=4$와 $m^2=3n=12$를 구해 $m^2+n^2=28$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "근과 계수의 관계 $z+\\overline{z}=-m, z\\overline{z}=n$을 이용해 $(z+\\overline{z})^2-3z\\overline{z}=0$에 대입한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$m^2+n^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $z+\\overline{z}=-m$, $z\\overline{z}=n$",
            "evidenceType": "NAMED"
          },
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{z}$는 $z$의 켤레복소수이다."
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+mx+n=0$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$m, n$은 실수"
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
    "layoutTag": "grid",
    "wide": false,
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
    "content": "양수 $a, b$에 대하여 이차함수 $y=x^2+(1-a)x-a$의 그래프와 직선 $y=-x+b$가 서로 다른 두 점 $A(a, 0)$, $C$에서 만난다. 이차함수의 그래프의 다른 $x$절편을 $B$, 직선의 $y$절편을 $D$, 원점을 $O$라 하자. 삼각형 $AOD$의 넓이를 $S_1$, 사각형 $BODC$의 넓이를 $S_2$라 할 때, $S_1:S_2=1:2$가 되도록 하는 상수 $a$의 값은? (4.6점)",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "④",
    "solution": "직선 $y=-x+b$가 점 $A(a, 0)$을 지나므로 $0=-a+b\\implies b=a$\n$y=x^2+(1-a)x-a=(x-a)(x+1)$이므로 $B(-1, 0)$이고, $D(0, a)$이다.\n교점 $C$는 $x^2+(1-a)x-a=-x+a\\implies (x-a)(x+2)=0$에서 $C(-2, a+2)$이다.\n$S_1=\\triangle AOD=\\dfrac{1}{2}\\cdot a\\cdot a=\\dfrac{a^2}{2}$\n사각형 $BODC$의 넓이는 $\\triangle BOC+\\triangle OCD=\\dfrac{1}{2}\\cdot 1\\cdot(a+2)+\\dfrac{1}{2}\\cdot a\\cdot 2=\\dfrac{3a+2}{2}$\n$S_1:S_2=1:2$이므로 $2S_1=S_2\\implies a^2=\\dfrac{3a+2}{2}\\implies 2a^2-3a-2=0$\n$(2a+1)(a-2)=0$이고 $a>0$이므로 $a=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선, 도형 넓이 비 문항으로 좌표 해석만으로 풀이가 가능하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "1",
          "-1",
          "-2"
        ],
        "domain": [
          -3,
          3
        ],
        "viewport": [
          -3,
          3,
          -3,
          5
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": 2,
            "y": 0
          },
          {
            "id": "B",
            "x": -1,
            "y": 0
          },
          {
            "id": "C",
            "x": -2,
            "y": 4
          },
          {
            "id": "D",
            "x": 0,
            "y": 2
          }
        ],
        "overlays": [
          {
            "kind": "line",
            "coefficients": [
              "-1",
              "2"
            ],
            "label": "y=-x+2"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "a=2일 때 A(2,0), B(-1,0), C(-2,4), D(0,2)이며 넓이 비 S1:S2=1:2가 된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 포물선의 교점 $A, C$ 및 축 절편 $B, D$가 만드는 삼각형과 사각형의 넓이 비로부터 미지수 $a$를 결정한다.",
    "level": "상",
    "primaryMethod": "점 $A(a,0)$을 직선에 대입해 $b=a$를 얻고 교점 $C(-2, a+2)$를 구한 뒤 $S_1, S_2$를 $a$의 식으로 표현한다.",
    "decisiveStep": "$2S_1=S_2$에서 $2a^2-3a-2=0$을 풀어 양수 $a=2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "점 $A(a,0)$을 직선에 대입해 $b=a$를 얻고 교점 $C(-2, a+2)$를 구한 뒤 $S_1, S_2$를 $a$의 식으로 표현한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q18",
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
            "term": "이차방정식",
            "src": "solution",
            "quote": "$x^2+(1-a)x-a=-x+a\\implies (x-a)(x+2)=0$",
            "evidenceType": "IMPLIED",
            "justification": "두 그래프를 연립해 교점 C의 좌표를 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+(1-a)x-a$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=-x+b$"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a, b$에 대하여"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-EQUATION_APPLICATION",
    "conceptClusterKey": "H22-C-06-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 방정식의 활용",
    "tags": [
      "여러 가지 방정식",
      "방정식의 활용",
      "도형·함수 결합"
    ],
    "content": "한 변의 길이가 $5$인 정사각형 $ABCD$에서 원 $O$는 변 $AB$, 변 $AD$에 접하고 변 $BC$, 변 $DC$와 각각 서로 다른 두 점에서 만난다. 원 $O$와 변 $BC$의 두 교점을 $P, Q$ ($\\overline{BP}<\\overline{BQ}$)라 하고 $\\overline{BP}=1$, 원 $O$의 반지름의 길이를 $x$라 하자. $x^3-11x^2+15x+40=p+q\\sqrt{10}$일 때, $p+q$의 값은? (단, 원 $O$의 중심은 정사각형 $ABCD$의 내부에 있고, $p, q$는 정수이다.) (4.8점)",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "⑤",
    "solution": "점 $B$를 원점, 변 $BC$를 $x$축, 변 $BA$를 $y$축 위에 놓으면 $A(0, 5), C(5, 0), P(1, 0)$이고, 두 변 $AB, AD$에 접하는 원 $O$의 중심은 $(x, 5-x)$이다.\n원 $O$가 점 $P(1, 0)$을 지나므로 $(1-x)^2+(5-x)^2=x^2\\implies x^2-12x+26=0$\n$0<x<5$이므로 $x=6-\\sqrt{10}$\n한편 $x^2=12x-26$이므로 $x^3=12x^2-26x=12(12x-26)-26x=118x-312$\n따라서 $x^3-11x^2+15x+40=(118x-312)-11(12x-26)+15x+40=x+14=20-\\sqrt{10}$\n$p=20, q=-1$이므로 $p+q=19$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "spec": "한 변의 길이가 5인 정사각형 ABCD 내부에 변 AB, AD에 접하고 변 BC, CD와 각각 두 점에서 만나는 원 O를 작도하며, BC와의 두 교점 P, Q(BP=1)와 반지름 x를 표시한다(면 채움 없음)."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "spec": "발문 도형에 중심 O(x, 5-x)와 점 P(1, 0)을 잇는 반지름 x 보조선 및 수선의 발을 추가한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형에 두 변이 접하는 원의 방정식 조건으로부터 반지름 $x$의 이차방정식을 유도하고 차수 낮추기로 삼차식 값을 구한다.",
    "level": "상",
    "primaryMethod": "원 중심과 점 $P$의 거리 식 $(1-x)^2+(5-x)^2=x^2$에서 $x^2=12x-26$을 얻어 $x^3-11x^2+15x+40$의 차수를 낮춘다.",
    "decisiveStep": "$x^3-11x^2+15x+40=x+14=20-\\sqrt{10}$에서 $p+q=19$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "도형·함수 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "원 중심과 점 $P$의 거리 식 $(1-x)^2+(5-x)^2=x^2$에서 $x^2=12x-26$을 얻어 $x^3-11x^2+15x+40$의 차수를 낮춘다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$p+q$의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "$(1-x)^2+(5-x)^2=x^2\\implies x^2-12x+26=0$",
            "evidenceType": "IMPLIED",
            "justification": "중심과 교점 사이의 거리가 반지름임을 이용해 이차방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "정사각형",
            "src": "stem",
            "quote": "정사각형 $ABCD$에서"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $O$는 변 $AB$, 변 $AD$에 접하고"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "$p, q$는 정수이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_복성고_1학기_중간_고1_유사3/q19-solution.svg",
    "solutionImageAlt": "P에서 O까지의 반지름 OP=x와 두 직각변 PH=x−1, OH=5−x를 표시한다. 이 직각삼각형의 피타고라스 식이 반지름을 구하는 핵심이다.",
    "solutionImageCaption": "P에서 O까지의 반지름 OP=x와 두 직각변 PH=x−1, OH=5−x를 표시한다. 이 직각삼각형의 피타고라스 식이 반지름을 구하는 핵심이다.",
    "image": "assets/images/26_복성고_1학기_중간_고1_유사3/q19-problem.svg",
    "imageAlt": "한 변이 5인 정사각형과 두 변 AB, AD에 접하는 원 O이다. 변 BC에서 P가 Q보다 B에 가깝고 BP=1이다. 반지름은 문자 x로만 표시했다."
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "최고차항의 계수가 정수인 두 이차다항식 $P(x), Q(x)$에 대하여 $P(x)Q(x)=-x(x-1)^2(x-2)+6$이고, 방정식 $P(x)=Q(x+k)$는 중근을 갖는다. $P(2)<Q(2)$일 때, 모든 실수 $k$의 값의 곱은? (단, $P(x), Q(x)$의 모든 계수는 정수이다.) (4.9점)",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$t=x(x-2)=x^2-2x$라 하면 $(x-1)^2=t+1$이므로\n$P(x)Q(x)=-t(t+1)+6=-(t^2+t-6)=-(t+3)(t-2)=-(x^2-2x+3)(x^2-2x-2)$\n두 이차인수는 판별식이 각각 $-8$, $12$이므로 정수 계수의 일차인수로 더 분해되지 않는다. $A=x^2-2x+3=(x-1)^2+2$, $B=x^2-2x-2=(x-1)^2-3$이라 하면 $A(2)=3$, $B(2)=-2$이다. 곱이 $-AB$이고 $P(2)<Q(2)$인 배치는 $(P,Q)=(-B,A)$ 또는 $(-A,B)$이다.\n$X=x-1$이라 두면 첫 번째 배치에서는 $-X^2+3=(X+k)^2+2$, 두 번째 배치에서는 $-X^2-2=(X+k)^2-3$이다. 두 경우 모두 $X^2+(X+k)^2=1$, 즉 $2X^2+2kX+k^2-1=0$이 된다.\n중근을 가지므로 $\\dfrac{D}{4}=k^2-2(k^2-1)=2-k^2=0\\implies k=\\pm\\sqrt{2}$\n따라서 모든 실수 $k$의 값의 곱은 $\\sqrt{2}\\times(-\\sqrt{2})=-2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환 인수분해와 이차방정식 중근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환식 변형과 판별식 계산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차식을 $x(x-2)$로 치환해 인수분해한 뒤 $P(2)<Q(2)$와 $P(x)=Q(x+k)$의 중근 조건을 동시에 만족하는 부호 쌍을 찾아낸다.",
    "level": "상",
    "primaryMethod": "$t=x^2-2x$로 치환해 $P(x)Q(x)=-(x^2-2x+3)(x^2-2x-2)$로 인수분해하고 $P(2)<Q(2)$와 반대 부호 조건을 적용한다.",
    "decisiveStep": "$P(x)=-x^2+2x+2$, $Q(x)=x^2-2x+3$에서 $2(x-1)^2+2k(x-1)+k^2-1=0$의 판별식 $2-k^2=0$을 풀어 $k=\\pm\\sqrt{2}$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$t=x^2-2x$로 치환해 $P(x)Q(x)=-(x^2-2x+3)(x^2-2x-2)$로 인수분해하고 $P(2)<Q(2)$와 반대 부호 조건을 적용한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=x(x-2)=x^2-2x$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통 부분 x^2-2x를 치환해 사차식을 인수분해함"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D}{4}=k^2-2(k^2-1)=2-k^2=0\\implies k=\\pm\\sqrt{2}$",
            "evidenceType": "IMPLIED",
            "justification": "중근 조건으로 판별식=0을 세움"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 이차다항식 $P(x), Q(x)$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 갖는다."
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
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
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
    "content": "[서술형 1] 이차방정식 $2x^2-6x+3=0$의 두 근을 $\\alpha, \\beta$라 할 때, $x^2$의 계수가 $8$이고 두 수 $\\alpha^3, \\beta^3$을 근으로 하는 이차방정식을 풀이과정과 함께 구하시오. (4.0점, 부분점수 있음)",
    "choices": [],
    "answer": "$8x^2-108x+27=0$",
    "solution": "이차방정식 $2x^2-6x+3=0$의 근과 계수의 관계에 의하여\n$\\alpha+\\beta=3$, $\\alpha\\beta=\\dfrac{3}{2}$\n$\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=3^3-3\\cdot\\dfrac{3}{2}\\cdot 3=27-\\dfrac{27}{2}=\\dfrac{27}{2}$\n$\\alpha^3\\beta^3=(\\alpha\\beta)^3=\\left(\\dfrac{3}{2}\\right)^3=\\dfrac{27}{8}$\n따라서 $x^2$의 계수가 $8$이고 두 수 $\\alpha^3, \\beta^3$을 근으로 하는 이차방정식은\n$8\\left(x^2-\\dfrac{27}{2}x+\\dfrac{27}{8}\\right)=0$, 즉 $8x^2-108x+27=0$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 이차방정식 구성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱 합·곱 대칭식 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 얻은 합과 곱을 세제곱 공식에 적용해 $\\alpha^3, \\beta^3$을 근으로 하는 이차방정식을 구성한다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=3, \\alpha\\beta=\\frac{3}{2}$을 구한 뒤 $\\alpha^3+\\beta^3$과 $\\alpha^3\\beta^3$을 계산해 계수가 $8$인 이차방정식을 세운다.",
    "decisiveStep": "$\\alpha^3+\\beta^3=\\frac{27}{2}$, $\\alpha^3\\beta^3=\\frac{27}{8}$로부터 $8x^2-108x+27=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha+\\beta=3, \\alpha\\beta=\\frac{3}{2}$을 구한 뒤 $\\alpha^3+\\beta^3$과 $\\alpha^3\\beta^3$을 계산해 계수가 $8$인 이차방정식을 세운다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식을 풀이과정과 함께 구하시오."
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=3^3-3\\cdot\\dfrac{3}{2}\\cdot 3=27-\\dfrac{27}{2}=\\dfrac{27}{2}$",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 합 공식을 변형해 계산함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2-6x+3=0$의 두 근을 $\\alpha, \\beta$라 할 때"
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
    "content": "[서술형 2] $1 \\le x \\le 4$에서 $f(x)=-x^2+6ax$의 최댓값이 $32$일 때, 이 구간에서 $f(x)$의 최솟값을 풀이과정과 함께 구하시오. (단, $a>1$) (5.0점, 부분점수 있음)",
    "choices": [],
    "answer": "$11$",
    "solution": "$f(x)=-x^2+6ax=-(x-3a)^2+9a^2$\n$a>1$이므로 축의 방정식 $x=3a>3$이다.\n(i) $1<a<\\dfrac{4}{3}$, 즉 $3<3a<4$일 때: 최댓값은 $f(3a)=9a^2=32\\implies a=\\dfrac{4\\sqrt{2}}{3}>\\dfrac{4}{3}$이므로 모순이다.\n(ii) $a\\ge\\dfrac{4}{3}$, 즉 $3a\\ge 4$일 때: $1\\le x\\le 4$에서 $f(x)$는 증가하므로 최댓값은 $f(4)=-16+24a=32\\implies 24a=48\\implies a=2$ ($a\\ge\\dfrac{4}{3}$ 성립)\n따라서 $a=2$이고 최솟값은 $f(1)=-1+6(2)=11$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 축의 위치 분류 최대·최소 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-1",
          "12",
          "0"
        ],
        "domain": [
          1,
          4
        ],
        "viewport": [
          0,
          7,
          5,
          40
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            1,
            4
          ]
        },
        "requiredPoints": [
          {
            "id": "A",
            "x": 1,
            "y": 11
          },
          {
            "id": "B",
            "x": 4,
            "y": 32
          },
          {
            "id": "V",
            "x": 6,
            "y": 36
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "a=2일 때 축은 x=6이고 구간 [1, 4]에서 최댓값 f(4)=32, 최솟값 f(1)=11을 갖는다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 $x=3a$의 구간 $[1, 4]$ 포함 여부에 따라 케이스 분류해 최댓값 조건으로부터 $a$를 결정하고 최솟값을 구한다.",
    "level": "중",
    "primaryMethod": "$1<a<\\frac{4}{3}$와 $a\\ge\\frac{4}{3}$로 나누어 최댓값이 $32$인 $a=2$를 확정한 뒤 $f(1)$을 계산한다.",
    "decisiveStep": "$a=2$일 때 구간 $[1, 4]$에서 증가하므로 최솟값 $f(1)=11$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$1<a<\\frac{4}{3}$와 $a\\ge\\frac{4}{3}$로 나누어 최댓값이 $32$인 $a=2$를 확정한 뒤 $f(1)$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$f(x)$의 최솟값을 풀이과정과 함께 구하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)=-x^2+6ax=-(x-3a)^2+9a^2$",
            "evidenceType": "IMPLIED",
            "justification": "축의 위치를 비교하기 위해 완전제곱식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "$f(x)=-x^2+6ax$의 최댓값이 $32$일 때"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$1 \\le x \\le 4$에서"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_복성고_1학기_중간_고1_유사3/q22-solution.svg",
    "solutionImageAlt": "굵은 실선 1≤x≤4에서 (1,11)은 최소, (4,32)는 최대이다. 점선 부분의 꼭짓점 (6,36)은 범위 밖이다.",
    "solutionImageCaption": "굵은 실선 1≤x≤4에서 (1,11)은 최소, (4,32)는 최대이다. 점선 부분의 꼭짓점 (6,36)은 범위 밖이다."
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
    "content": "[서술형 3] 이차함수 $f(x)=-(x-p)^2+q$ (단, $p, q$는 양수이고 $m$은 실수)가 다음 &lt;조건&gt;을 만족시킬 때, $f(5)$의 값을 풀이과정과 함께 구하시오.<br>&lt;조건&gt;<br>가. $0\\le x\\le 2$에서 함수 $f(x)$의 최솟값은 $m+1$이고, 최댓값은 $m+5$이다.<br>나. $0\\le x\\le 4$에서 함수 $f(x)$의 최솟값은 $-3m$이고, 최댓값은 $m+5$이다. (5.0점, 부분점수 있음)",
    "choices": [],
    "answer": "$-\\dfrac{17}{4}$",
    "solution": "$0\\le x\\le 2$에서의 최댓값과 $0\\le x\\le 4$에서의 최댓값이 모두 $m+5$로 같고 $p>0$이므로, 꼭짓점의 $x$좌표 $p$는 $0<p\\le 2$이고 $q=f(p)=m+5$이다.\n(i) $0<p\\le 1$이면 $0\\le x\\le 2$에서의 최솟값은 $f(2)=-(2-p)^2+m+5=m+1\\implies (2-p)^2=4\\implies p=0$ ($p>0$에 모순)\n(ii) $1<p\\le 2$이면 $0\\le x\\le 2$에서의 최솟값은 $f(0)=-p^2+m+5=m+1\\implies p^2=4\\implies p=2$\n따라서 $p=2$이고, $0\\le x\\le 4$에서 최솟값은 $f(0)=f(4)=-4+m+5=m+1$이다.\n조건 나에 의하여 $m+1=-3m\\implies m=-\\dfrac{1}{4}$, $q=m+5=\\dfrac{19}{4}$\n그러므로 $f(x)=-(x-2)^2+\\dfrac{19}{4}$이고 $f(5)=-9+\\dfrac{19}{4}=-\\dfrac{17}{4}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이중 구간 최대·최소 조건 추론 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-1",
          "4",
          "0.75"
        ],
        "domain": [
          0,
          4
        ],
        "viewport": [
          -1,
          6,
          -5,
          6
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            0,
            4
          ]
        },
        "requiredPoints": [
          {
            "id": "A",
            "x": 0,
            "y": 0.75
          },
          {
            "id": "V",
            "x": 2,
            "y": 4.75
          },
          {
            "id": "B",
            "x": 4,
            "y": 0.75
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "p=2일 때 [0, 2]와 [0, 4]의 최댓값이 모두 19/4(=m+5)로 같고, [0, 4]의 최솟값은 3/4이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포함 관계에 있는 두 구간 $[0, 2]$와 $[0, 4]$의 최댓값 일치 조건으로부터 축 $p=2$와 상수 $m$을 연립해 결정한다.",
    "level": "상",
    "primaryMethod": "두 구간 최댓값이 같으므로 $0<p\\le 2$이고 $q=m+5$임을 구한 뒤, $[0, 2]$의 최솟값으로 $p=2$를 확정한다.",
    "decisiveStep": "$[0, 4]$의 최솟값 $m+1=-3m$에서 $m=-\\frac{1}{4}$을 구해 $f(5)=-\\frac{17}{4}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "두 구간 최댓값이 같으므로 $0<p\\le 2$이고 $q=m+5$임을 구한 뒤, $[0, 2]$의 최솟값으로 $p=2$를 확정한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(5)$의 값을 풀이과정과 함께 구하시오."
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-(x-p)^2+q$"
          }
        ],
        "given": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은 $m+5$이다."
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값은 $m+1$이고"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "$p, q$는 양수이고"
          },
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$0\\le x\\le 2$에서"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_복성고_1학기_중간_고1_유사3/q23-solution.svg",
    "solutionImageAlt": "꼭짓점 x=2가 두 구간에 모두 포함되어 최대는 같다. x=0과 x=4의 높이가 서로 같으며, x=5에서는 −17/4이다.",
    "solutionImageCaption": "꼭짓점 x=2가 두 구간에 모두 포함되어 최대는 같다. x=0과 x=4의 높이가 서로 같으며, x=5에서는 −17/4이다."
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
    "content": "[서술형 4] 두 실수 계수 다항식 $f(x)$와 $g(x)$가 다음 &lt;조건&gt;을 만족시킨다.<br>&lt;조건&gt;<br>가. $\\{f(x)\\}^2$을 $x^2g(x)-8$로 나누었을 때의 몫은 $Q(x)$이고, 나머지는 $-7\\{g(x)-x\\}^2$이다.<br>나. $g(x)Q(x)$는 $(x-1)(x-2)$로 나누어떨어진다.<br>다. $|g(1)|<|g(2)|$이다.<br>$f(x)$는 최고차항의 계수가 $2$인 이차다항식일 때, $\\{f(-1)\\}^2$의 값을 풀이과정과 함께 구하시오. (6.0점, 부분점수 있음)",
    "choices": [],
    "answer": "$9$",
    "solution": "$f(x)$가 최고차항의 계수가 $2$인 이차다항식이므로 $\\{f(x)\\}^2$은 최고차항의 계수가 $4$인 사차다항식이다.\n조건 가에서 $\\{f(x)\\}^2=(x^2g(x)-8)Q(x)-7\\{g(x)-x\\}^2$이고, 나머지 $-7\\{g(x)-x\\}^2$의 차수는 $x^2g(x)-8$의 차수보다 작아야 한다.\n(i) $g(x)$가 상수이면 조건 다에 의하여 $|g(1)|=|g(2)|$이므로 모순이다.\n(ii) $\\deg g(x)\\ge 2$이면 $\\deg(-7\\{g(x)-x\\}^2)=2\\deg g(x)\\ge \\deg g(x)+2=\\deg(x^2g(x)-8)$이므로 나머지 차수 조건에 모순이다.\n따라서 $\\deg g(x)=1$이고, $\\deg(x^2g(x)-8)=3$이므로 $\\deg Q(x)=1$이다.\n조건 나, 다에서 $g(1)=0, Q(2)=0$ 또는 $g(2)=0, Q(1)=0$ 중 후자는 $|g(1)|>|g(2)|=0$이 되어 모순이므로 $g(1)=0, Q(2)=0$이다.\n$g(x)=a(x-1)$ ($a\\ne0$)라 하면 최고차항 계수의 곱이 $4$이므로 $Q(x)=\\dfrac4a(x-2)$이다. $f(x)=2x^2+ux+v$라 두고 계수를 비교한다.\n$x^3$의 계수는 $4u=-12$이므로 $u=-3$이다. $x^2$과 $x$의 계수는 각각\n$$9+4v=8-7(a-1)^2,\\qquad -6v=-\\dfrac{32}{a}+14a(a-1)$$\n이다. 첫째 식으로 $v$를 없애면\n$$7a^3+14a^2-24a-64=(a-2)(7a^2+28a+32)=0$$\n을 얻는다. $7a^2+28a+32=7(a+2)^2+4>0$이므로 $a=2$, $v=-2$이다. 실제로 $g(x)=2x-2$, $Q(x)=2(x-2)$를 넣으면 우변은 $(2x^2-3x-2)^2$이 되므로 조건을 만족한다.\n따라서 최고차항 계수가 $2$인 $f(x)$는 $2x^2-3x-2$이고, $\\{f(-1)\\}^2=(2+3-2)^2=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 항등식과 차수 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 비교와 완전제곱식 계수 등치만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 나눗셈의 차수 조건과 완전제곱식 항등식 비교를 결합해 $f(x)$와 $g(x)$를 유일하게 결정하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "차수 비교로 $\\deg g=1$, $\\deg Q=1$을 밝히고 $|g(1)|<|g(2)|$로부터 $g(1)=0, Q(2)=0$을 확정한 뒤 완전제곱식 계수를 비교한다.",
    "decisiveStep": "$g(x)=2x-2$, $Q(x)=2(x-2)$로부터 $f(x)=2x^2-3x-2$를 구해 $\\{f(-1)\\}^2=9$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "차수 비교로 $\\deg g=1$, $\\deg Q=1$을 밝히고 $|g(1)|<|g(2)|$로부터 $g(1)=0, Q(2)=0$을 확정한 뒤 완전제곱식 계수를 비교한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_복성고_1학기_중간_고1_유사2_Q24",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\{f(-1)\\}^2$의 값을 풀이과정과 함께 구하시오."
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$\\{f(x)\\}^2$을 $x^2g(x)-8$로 나누었을 때의 몫은 $Q(x)$"
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$\\{f(x)\\}^2$의 최고차항 계수가 $4$이므로 $ab=4$",
            "evidenceType": "IMPLIED",
            "justification": "사차항 계수를 비교하여 g(x), Q(x)의 계수를 결정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 $2$인 이차다항식일 때"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 계수 다항식 $f(x)$와 $g(x)$가"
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
