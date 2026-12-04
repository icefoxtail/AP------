/* 2024학년도 제일고 고1 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "24_제일고_1학기_기말_고1_유사2";
window.examDisplayTitle = "24_제일고_1학기_기말_고1_유사2";
window.examMeta = {
  stem: "24_제일고_1학기_기말_고1_유사2",
  sourceArchiveFile: "original/high/h1/1final/24_제일고_1학기_기말_고1_기출.js",
  examFolder: "1final",
  grade: "고1",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 22,
  totalScore: 100,
  generatedAt: "2026-12-04"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "category": "이차방정식과 이차함수",
    "tags": [
      "객관식",
      "이차함수",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-2kx+3k-2$의 그래프가 $x$축에 접하도록 하는 모든 실수 $k$의 값의 합은? [4.0점]",
    "choices": [
      "$3$",
      "$1$",
      "$2$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "이차함수 $y=x^2-2kx+3k-2$의 그래프가 $x$축에 접하려면 이차방정식 $x^2-2kx+3k-2=0$이 중근을 가져야 한다.\n따라서 판별식 $\\dfrac{D}{4}=(-k)^2-(3k-2)=k^2-3k+2=0$이다.\n인수분해하면 $(k-1)(k-2)=0$이므로 $k=1$ 또는 $k=2$이다.\n그러므로 모든 실수 $k$의 값의 합은 $1+2=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차항과 상수항에 미지수 k가 포함된 포물선이 x축에 접할 조건을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 D=0 이차방정식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수 $k$를 일차항 계수에도 배치해 판별식 $D=0$ 자체가 이차방정식이 되도록 변형했다.",
    "level": "하",
    "primaryMethod": "$x$축 접함 조건 $D=0$을 세워 $k$에 대한 이차방정식 $k^2-3k+2=0$을 풀어 합을 구한다.",
    "decisiveStep": "일차항 계수에도 $k$가 있어 판별식이 $k$의 이차식이 됨을 파악해 두 해 $1, 2$를 모두 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-033: 상수항만 미지수인 식을 일차항·상수항 모두에 k가 들어간 이차판별식 구조로 변형"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-k)^2-(3k-2)=k^2-3k+2=0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2kx+3k-2$"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "중근을 가져야 한다"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "category": "이차방정식과 이차함수",
    "tags": [
      "객관식",
      "이차함수",
      "판별식"
    ],
    "content": "이차함수 $y=x^2+2x+3$의 그래프와 직선 $y=kx-1$이 한 점에서 만나도록 하는 모든 실수 $k$의 값의 곱은? [4.1점]",
    "choices": [
      "$-16$",
      "$-8$",
      "$8$",
      "$12$",
      "$-12$"
    ],
    "answer": "⑤",
    "solution": "포물선 $y=x^2+2x+3$과 직선 $y=kx-1$이 한 점에서 만나려면 연립방정식 $x^2+2x+3=kx-1$, 즉 $x^2+(2-k)x+4=0$이 중근을 가져야 한다.\n판별식 $D=(2-k)^2-16=0$에서 $(2-k)^2=16$이므로 $2-k=\\pm 4$이다.\n따라서 $k=-2$ 또는 $k=6$이므로 모든 실수 $k$의 값의 곱은 $(-2)\\times 6=-12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 기울기 미지수 k인 직선이 접할 때 모든 k의 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립 이차방정식의 판별식 D=0 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 $y$절편 대신 기울기를 미지수 $k$로 두어 두 개의 접선 기울기가 나오도록 변형했다.",
    "level": "하",
    "primaryMethod": "포물선과 직선 $y=kx-1$을 연립한 뒤 판별식 $D=(2-k)^2-16=0$을 풀어 두 기울기의 곱을 구한다.",
    "decisiveStep": "미지수 $k$를 직선의 기울기에 두어 두 접선 기울기 $-2, 6$의 곱 $-12$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-036: y절편 미지수 k를 직선의 기울기 k로 역할 전환"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 곱"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(2-k)^2-16=0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+2x+3$"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "중근을 가져야 한다"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.2,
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
    "category": "이차방정식",
    "tags": [
      "객관식",
      "근과계수의관계",
      "곱셈공식"
    ],
    "content": "$x^2-4x+7=(x-\\alpha)(x-\\beta)$일 때, $\\alpha^3+\\beta^3$의 값은? [4.2점]",
    "choices": [
      "$-28$",
      "$-24$",
      "$-16$",
      "$-20$",
      "$-12$"
    ],
    "answer": "④",
    "solution": "$(x-\\alpha)(x-\\beta)=x^2-(\\alpha+\\beta)x+\\alpha\\beta$와 $x^2-4x+7$의 계수를 비교하면 $\\alpha+\\beta=4$, $\\alpha\\beta=7$이다.\n곱셈공식의 변형에 의하여\n$\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=4^3-3\\times 7\\times 4=64-84=-20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식의 인수분해 항등식에서 세제곱의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수비교와 세제곱합 곱셈공식 변형만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱의 합 대신 세제곱의 합을 묻도록 곱셈공식 변형 차수를 높였다.",
    "level": "하",
    "primaryMethod": "계수비교로 $\\alpha+\\beta=4, \\alpha\\beta=7$을 구한 뒤 세제곱합 변형 공식 $(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)$에 대입한다.",
    "decisiveStep": "허근이더라도 실수인 합과 곱을 그대로 세제곱합 공식에 대입해 $-20$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029: 제곱합 alpha^2+beta^2을 세제곱합 alpha^3+beta^3으로 목표 전환"
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\alpha^3+\\beta^3$의 값"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "곱셈공식의 변형에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.4,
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
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "삼차방정식",
      "켤레복소수"
    ],
    "content": "삼차방정식 $x^3+ax^2+bx-15=0$의 한 근이 $2+i$일 때, 실수 $a, b$에 대하여 $b-a$의 값은? [4.4점]",
    "choices": [
      "$10$",
      "$17$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "④",
    "solution": "방정식의 계수가 모두 실수이므로 $2+i$가 근이면 그 켤레복소수 $2-i$도 근이다.\n나머지 한 실근을 $t$라 하면 삼차방정식의 근과 계수의 관계에 의하여 세 근의 곱은 $(2+i)(2-i)t=15$이다.\n$(2+i)(2-i)=4+1=5$이므로 $5t=15$에서 $t=3$이다.\n세 근이 $2+i, 2-i, 3$이므로\n$a=-\\{(2+i)+(2-i)+3\\}=-7$,\n$b=(2+i)(2-i)+(2+i)\\cdot 3+(2-i)\\cdot 3=5+12=17$이다.\n따라서 $b-a=17-(-7)=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수계수 삼차방정식의 한 허근이 주어졌을 때 나머지 계수 차 b-a를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 성질과 삼차방정식 근과 계수의 관계 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근을 $2+i$로 바꾸고 계수 합 $a+b$ 대신 차 $b-a$를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "실수계수 조건으로 켤레근 $2-i$를 찾고 세 근의 곱 $5t=15$에서 나머지 한 근 $t=3$을 구해 $a, b$를 계산한다.",
    "decisiveStep": "$a=-7, b=17$을 구해 부호에 유의하여 $b-a=24$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039: 한 근을 2+i로, 목표를 b-a로 변형"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "방정식의 계수가 모두 실수"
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
            "term": "켤레복소수",
            "src": "solution",
            "quote": "켤레복소수 $2-i$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a, b$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.4,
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
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "사차방정식",
      "인수분해"
    ],
    "content": "사차방정식 $x^4-x^3+x^2+9x-10=0$의 두 허근을 $\\alpha, \\beta$라 할 때, $\\alpha^2+\\beta^2$의 값은? [4.4점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$f(x)=x^4-x^3+x^2+9x-10$이라 하면 $f(1)=1-1+1+9-10=0$, $f(-2)=16+8+4-18-10=0$이므로 $x-1$과 $x+2$를 인수로 가진다.\n조립제법을 연속 적용하여 인수분해하면 $(x-1)(x+2)(x^2-2x+5)=0$이다.\n이차방정식 $x^2-2x+5=0$의 판별식 $\\dfrac{D}{4}=1-5=-4<0$이므로 두 허근 $\\alpha, \\beta$는 $x^2-2x+5=0$의 두 근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=2, \\alpha\\beta=5$이므로 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4-10=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식을 인수정리로 인수분해한 뒤 두 허근의 제곱합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 인수분해 후 허근 이차식의 근과 계수의 관계 적용만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 허근의 단순 합 대신 제곱합 $\\alpha^2+\\beta^2$을 구하도록 구조를 확장했다.",
    "level": "중",
    "primaryMethod": "인수정리로 두 실근 $1, -2$를 찾아 인수분해한 뒤 이차식 $x^2-2x+5=0$에서 두 허근의 제곱합을 구한다.",
    "decisiveStep": "두 허근의 합 $\\alpha+\\beta=2$와 곱 $\\alpha\\beta=5$를 이용해 $\\alpha^2+\\beta^2=-6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039: 사차방정식을 (x-1)(x+2)(x^2-2x+5)=0으로 재설계하고 목표를 제곱합으로 전환"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\alpha^2+\\beta^2$의 값"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "조립제법을 연속 적용하여 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $x^4-x^3+x^2+9x-10=0$"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "두 허근을 $\\alpha, \\beta$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "부정방정식",
      "자연수"
    ],
    "content": "방정식 $xy-3x-2y+1=0$을 만족시키는 자연수 $x, y$에 대하여 $xy$의 최댓값은? [4.5점]",
    "choices": [
      "$28$",
      "$20$",
      "$24$",
      "$32$",
      "$36$"
    ],
    "answer": "①",
    "solution": "주어진 식을 일차식의 곱 꼴로 변형하면 $x(y-3)-2(y-3)-6+1=0$, 즉 $(x-2)(y-3)=5$이다.\n$x, y$가 자연수이므로 $x-2\\ge -1$, $y-3\\ge -2$인 정수이다.\n곱이 $5$가 되는 두 정수의 순서쌍 $(x-2, y-3)$ 중 조건을 만족하는 것은 $(1, 5)$와 $(5, 1)$뿐이다.\n(참고로 $(-1, -5)$는 $y=-2$, $(-5, -1)$은 $x=-3$이 되어 자연수가 아니다.)\n따라서 $(x, y)$는 $(3, 8)$ 또는 $(7, 4)$이므로 $xy$의 값은 $24$ 또는 $28$이다.\n그러므로 $xy$의 최댓값은 $28$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 조건의 이차 부정방정식을 인수분해해 xy의 최댓값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "강제 인수분해 (x-2)(y-3)=5와 자연수 약수 쌍 비교만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 해 $(3, 8), (7, 4)$가 나오도록 소수 $5$를 우변에 배치하고 곱의 최댓값을 비교하게 했다.",
    "level": "중",
    "primaryMethod": "식을 $(x-2)(y-3)=5$로 강제 인수분해해 자연수 해 $(3, 8), (7, 4)$를 찾고 $xy$의 최댓값을 고른다.",
    "decisiveStep": "두 쌍 $(3, 8)$과 $(7, 4)$의 곱 $24, 28$을 비교해 최댓값 $28$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-043: 비대칭 계수로 두 쌍이 나오게 하고 목표를 x+y에서 xy의 최댓값으로 전환"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$xy$의 최댓값"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$(x-2)(y-3)=5$",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $x, y$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "허근",
      "켤레복소수"
    ],
    "content": "이차방정식 $x^2+x+1=0$의 한 허근을 $\\omega$라 할 때, $\\omega^7+\\overline{\\omega}^7+2(\\omega^5+\\overline{\\omega}^5)+4$의 값은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.6점]",
    "choices": [
      "$-2$",
      "$1$",
      "$-1$",
      "$2$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$\\omega$는 $x^2+x+1=0$의 근이므로 $\\omega^2+\\omega+1=0$이고 $\\omega^3=1$이다.\n또한 실수계수 이차방정식의 두 근이 $\\omega$와 $\\overline{\\omega}$이므로 $\\omega+\\overline{\\omega}=-1$, $\\overline{\\omega}=\\omega^2$이다.\n$\\omega^7=\\omega^6\\cdot\\omega=\\omega$, $\\overline{\\omega}^7=\\overline{\\omega}$이므로 $\\omega^7+\\overline{\\omega}^7=\\omega+\\overline{\\omega}=-1$이다.\n$\\omega^5=\\omega^3\\cdot\\omega^2=\\omega^2=\\overline{\\omega}$, $\\overline{\\omega}^5=\\omega$이므로 $\\omega^5+\\overline{\\omega}^5=\\overline{\\omega}+\\omega=-1$이다.\n따라서 주어진 식의 값은 $(-1)+2(-1)+4=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^2+x+1=0의 허근과 켤레복소수 거듭제곱 대칭식의 값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "omega^3=1 축약과 근과 계수의 관계 omega+bar_omega=-1 대입만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 $x^2+x+1=0$으로 바꾸고 켤레복소수와의 대칭 거듭제곱 합을 계산하도록 변형했다.",
    "level": "중",
    "primaryMethod": "$\\omega^3=1$로 차수를 낮춘 뒤 $\\omega+\\overline{\\omega}=-1$을 대입해 식의 값을 계산한다.",
    "decisiveStep": "켤레쌍 합 $\\omega^7+\\overline{\\omega}^7=-1$, $\\omega^5+\\overline{\\omega}^5=-1$을 한꺼번에 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-043: x^2-x+1=0을 x^2+x+1=0과 켤레쌍 대칭식 합으로 변형"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "solution",
            "quote": "주어진 식의 값은 $(-1)+2(-1)+4=1$"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "켤레복소수"
          }
        ],
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$"
          }
        ],
        "condition": [
          {
            "term": "단위근",
            "src": "solution",
            "quote": "\\omega^3=1"
          }
        ]
      }
    },
    "hold": ""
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "연립방정식",
      "대칭식"
    ],
    "content": "연립방정식 $\\begin{cases} xy+2(x+y)=14 \\\\ x^2+y^2=17 \\end{cases}$의 실근 $x=\\alpha, y=\\beta$에 대하여 $|\\alpha-\\beta|$의 값은? [4.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$5$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$x+y=u, xy=v$라 하면 첫 번째 식에서 $v=14-2u$이다.\n두 번째 식 $x^2+y^2=(x+y)^2-2xy=17$에 대입하면 $u^2-2(14-2u)=17$, 즉 $u^2+4u-45=0$이다.\n인수분해하면 $(u+9)(u-5)=0$이므로 $u=-9$ 또는 $u=5$이다.\n(i) $u=-9$일 때: $v=14-2(-9)=32$이므로 $x, y$는 $t^2+9t+32=0$의 두 근이다. 판별식 $D=81-128<0$이므로 실근이 없다.\n(ii) $u=5$일 때: $v=14-2(5)=4$이므로 $x, y$는 $t^2-5t+4=0$의 두 근이다. $(t-1)(t-4)=0$에서 $\\{x, y\\}=\\{1, 4\\}$이다.\n따라서 $|\\alpha-\\beta|=|1-4|=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭형 연립이차방정식의 실근 조건을 판별해 두 근의 차를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "u=x+y, v=xy 치환 후 t 이차방정식의 실근 판별식 검사만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 후 나오는 두 후보 중 하나가 허근이 되도록 설계해 실근 판별 과정을 거치게 했다.",
    "level": "중",
    "primaryMethod": "$x+y=u, xy=v$로 치환해 $u=-9, 5$를 구한 뒤 실근 조건($D\\ge 0$)으로 $u=5$만 남긴다.",
    "decisiveStep": "$u=-9, v=32$에서 $D=81-128<0$이므로 실근이 아님을 걸러낸다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "대칭식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
      "why": "high1.json H1-RPM-042: 계수를 2(x+y)로 바꾸고 실근 판별식 검사가 필요한 구조로 재설계"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION",
      "CC_SYMMETRIC_POLYNOMIAL_REDUCTION",
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근 $x=\\alpha, y=\\beta$"
          }
        ],
        "method": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "$x+y=u, xy=v$라 하면",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=81-128<0$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "사차방정식",
      "중근"
    ],
    "content": "사차방정식 $x^4-4x^3+(5-k)x^2+(3k-2)x-2k=0$이 중근을 갖도록 하는 모든 실수 $k$의 값의 합은? [4.8점]",
    "choices": [
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{7}{4}$",
      "$2$",
      "$\\dfrac{9}{4}$"
    ],
    "answer": "③",
    "solution": "주어진 사차식에 $x=1$을 대입하면 $1-4+(5-k)+(3k-2)-2k=0$, $x=2$를 대입하면 $16-32+4(5-k)+2(3k-2)-2k=0$이다.\n조립제법으로 인수분해하면 $(x-1)(x-2)(x^2-x-k)=0$이다.\n이 사차방정식이 중근을 가지는 경우는 다음과 같이 세 가지이다.\n(i) $x^2-x-k=0$이 $x=1$을 근으로 가질 때: $1-1-k=0 \\implies k=0$\n(ii) $x^2-x-k=0$이 $x=2$를 근으로 가질 때: $4-2-k=0 \\implies k=2$\n(iii) $x^2-x-k=0$ 자체가 중근을 가질 때: 판별식 $D=1+4k=0 \\implies k=-\\dfrac{1}{4}$\n따라서 모든 실수 $k$의 값의 합은 $0+2+\\left(-\\dfrac{1}{4}\\right)=\\dfrac{7}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미정계수 k가 포함된 사차방정식을 인수정리로 분해해 중근을 가질 모든 k의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 공통근 2개 경우와 이차식 자체 중근 1개 경우 분류만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 후 세 가지 중근 조건이 모두 실수로 나오도록 계수를 재설계했다.",
    "level": "상",
    "primaryMethod": "인수정리로 $(x-1)(x-2)(x^2-x-k)=0$으로 분해한 뒤 공통근($x=1, 2$)과 자체 중근($D=0$)의 $3$가지 경우를 합산한다.",
    "decisiveStep": "$k=0, 2$뿐 아니라 $x^2-x-k=0$ 자체의 중근 $k=-\\frac{1}{4}$까지 $3$가지를 빠짐없이 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "high1.json H1-RPM-040: 두 실근 x=1, 2가 인수로 나오도록 재설계해 k=0, 2, -1/4의 3분할 유도"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "세 가지이다",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $x^4-4x^3+(5-k)x^2+(3k-2)x-2k=0$"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 갖도록"
          }
        ]
      }
    },
    "hold": ""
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원의방정식",
      "반지름"
    ],
    "content": "원 $x^2+y^2-2x+6y-6=0$의 중심의 좌표가 $(a, b)$이고 반지름의 길이가 $c$일 때, $a+b+c$의 값은? [4.1점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x-1)^2+(y+3)^2=6+1+9=16=4^2$이다.\n따라서 중심의 좌표는 $(1, -3)$이고 반지름의 길이는 $4$이므로 $a=1, b=-3, c=4$이다.\n그러므로 $a+b+c=1+(-3)+4=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 원의 방정식을 표준형으로 변형해 중심과 반지름의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형만으로 중심과 반지름이 바로 나오는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심이 $(1, -3)$이 되도록 일반형 계수를 새로 구성했다.",
    "level": "하",
    "primaryMethod": "일반형을 완전제곱식으로 변형해 중심 $(1, -3)$과 반지름 $4$를 읽는다.",
    "decisiveStep": "상수항 이항 후 $1+9+6=16=4^2$을 정확히 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "일반형에서 원 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_EQUATION",
      "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION",
      "why": "high1.json H1-RPM-067: 중심이 제4사분면에 있는 일반형 원으로 계수 부호 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "표준형으로 변형하면",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이"
          }
        ]
      }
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "평행이동",
      "점"
    ],
    "content": "점 $(-2, 3)$을 점 $(2, 0)$으로 옮기는 평행이동에 의하여 점 $(1, 3)$으로 옮겨지는 점의 좌표는? [4.2점]",
    "choices": [
      "$(-3, 6)$",
      "$(1, 0)$",
      "$(5, 0)$",
      "$(-3, 0)$",
      "$(5, 6)$"
    ],
    "answer": "①",
    "solution": "점 $(-2, 3)$이 점 $(2, 0)$으로 옮겨지므로 이 평행이동은 $x$축의 방향으로 $2-(-2)=4$만큼, $y$축의 방향으로 $0-3=-3$만큼 이동하는 평행이동이다.\n즉 $(x, y)\\to (x+4, y-3)$이다.\n옮겨지기 전의 점의 좌표를 $(a, b)$라 하면 $(a+4, b-3)=(1, 3)$이므로 $a=-3, b=6$이다.\n따라서 구하는 점의 좌표는 $(-3, 6)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점의 대응으로 평행이동 규칙을 먼저 찾고 역으로 원점을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이동량 계산과 역산 덧셈·뺄셈만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 식을 직접 주지 않고 두 점의 대응 관계로부터 이동량을 먼저 구한 뒤 역산하도록 변형했다.",
    "level": "하",
    "primaryMethod": "점 $(-2, 3)\\to (2, 0)$에서 평행이동 $(x+4, y-3)$을 먼저 찾은 뒤 $(1, 3)$의 원점을 역산한다.",
    "decisiveStep": "이동 규칙이 직접 주어지지 않아 두 점의 차로 먼저 이동량을 구한 뒤 역산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "점·직선의 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-074: 평행이동 규칙 직접 제시를 두 점 대응을 통한 규칙 추론 + 역산으로 확장"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "점",
            "src": "stem",
            "quote": "옮겨지는 점의 좌표"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "점 $(-2, 3)$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원의방정식",
      "교점"
    ],
    "content": "두 원 $x^2+y^2-4x-4y-8=0$, $x^2+y^2-8=0$의 교점과 점 $(4, 2)$를 지나는 원의 넓이는? [4.3점]",
    "choices": [
      "$5\\pi$",
      "$8\\pi$",
      "$12\\pi$",
      "$10\\pi$",
      "$16\\pi$"
    ],
    "answer": "④",
    "solution": "두 원의 교점을 지나는 원의 방정식을 $(x^2+y^2-4x-4y-8)+k(x^2+y^2-8)=0$ ($k\\ne -1$)이라 하자.\n이 원이 점 $(4, 2)$를 지나므로 대입하면\n$(16+4-16-8-8)+k(16+4-8)=0 \\implies -12+12k=0 \\implies k=1$이다.\n$k=1$을 대입하여 정리하면 $2x^2+2y^2-4x-4y-16=0$, 즉 $x^2+y^2-2x-2y-8=0$이다.\n표준형으로 고치면 $(x-1)^2+(y-1)^2=10$이므로 반지름의 제곱은 $r^2=10$이다.\n따라서 구하는 원의 넓이는 $10\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 원의 교점과 한 정점을 지나는 원의 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "k-방정식 정점 대입과 표준형 변환만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 $x^2+y^2-8=0$과 중심 $(2, 2)$인 원의 교점과 점 $(4, 2)$로 $k=1$이 깔끔히 나오도록 구성했다.",
    "level": "중",
    "primaryMethod": "두 원의 교점을 지나는 원의 방정식 $C_1+kC_2=0$에 점 $(4, 2)$를 대입해 $k=1$을 구한 뒤 표준형으로 반지름 제곱을 찾는다.",
    "decisiveStep": "점 $(4, 2)$ 대입에서 $-12+12k=0$, 즉 $k=1$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "두 원",
      "l4": "두 원의 위치 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-072: 두 원과 지나는 점을 재설계해 k=1 및 넓이 10pi 유도"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "원의 넓이"
          }
        ],
        "method": [
          {
            "term": "원의방정식",
            "src": "solution",
            "quote": "두 원의 교점을 지나는 원의 방정식"
          }
        ],
        "given": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "교점과 점 $(4, 2)$"
          }
        ],
        "condition": []
      }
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "접선",
      "근과계수의관계"
    ],
    "content": "점 $(1, -4)$를 지나는 직선이 중심이 $(3, 2)$이고 점 $(1, 0)$을 지나는 원에 접할 때, 모든 접선의 기울기의 합은? [4.4점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$6$",
      "$8$"
    ],
    "answer": "③",
    "solution": "원의 중심이 $(3, 2)$이고 점 $(1, 0)$을 지나므로 반지름의 길이는 $r=\\sqrt{(3-1)^2+(2-0)^2}=\\sqrt{8}$이다.\n점 $(1, -4)$를 지나고 기울기가 $m$인 접선의 방정식은 $y+4=m(x-1)$, 즉 $mx-y-m-4=0$이다.\n원의 중심 $(3, 2)$에서 이 직선까지의 거리가 반지름 $\\sqrt{8}$과 같으므로\n$\\dfrac{|3m-2-m-4|}{\\sqrt{m^2+1}}=\\sqrt{8} \\implies |2m-6|=\\sqrt{8(m^2+1)}$\n양변을 제곱하여 정리하면 $4m^2-24m+36=8m^2+8 \\implies 4m^2+24m-28=0$, 즉 $m^2+6m-7=0$이다.\n판별식 $\\dfrac{D}{4}=9+7=16>0$이므로 서로 다른 두 실근이 존재하며, 근과 계수의 관계에 의하여 기울기의 합은 $-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중심과 원 위 한 점이 주어진 원에 외부 점에서 그은 두 접선의 기울기 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "반지름 계산 후 중심-직선 거리=반지름 이차방정식 및 근과 계수의 관계 적용만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 중심과 지나는 점을 $(3, 2), (1, 0)$으로 바꾸어 정수 기울기 합 $-6$이 나오게 구성했다.",
    "level": "중",
    "primaryMethod": "두 점으로 반지름 $\\sqrt{8}$을 구한 뒤 중심에서 기울기 $m$인 직선까지의 거리 식을 $m^2+6m-7=0$으로 정리한다.",
    "decisiveStep": "$m^2+6m-7=0$에서 두 실근 존재를 확인하고 합 $-6$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "기울기가 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TM_TANGENT_GIVEN_SLOPE",
      "why": "high1.json H1-RPM-071: 정수 계수 이차방정식 m^2+6m-7=0이 나오도록 점과 원 좌표를 재설계"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "기울기의 합"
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
            "term": "접선",
            "src": "stem",
            "quote": "접선의 기울기"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름의 길이는 $r=\\sqrt{(3-1)^2+(2-0)^2}=\\sqrt{8}$"
          }
        ]
      }
    },
    "hold": ""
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "대칭이동",
      "넓이"
    ],
    "content": "직선 $2x-5y+10=0$과 이 직선을 $x$축, $y$축, 원점에 대하여 각각 대칭이동한 직선들로 둘러싸인 도형의 넓이는? [4.5점]",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "③",
    "solution": "직선 $2x-5y+10=0$의 $x$절편은 $(-5, 0)$, $y$절편은 $(0, 2)$이다.\n이 직선을 $x$축, $y$축, 원점에 대하여 각각 대칭이동한 직선들은 네 점 $(-5, 0), (5, 0), (0, 2), (0, -2)$를 꼭짓점으로 하는 마름모를 이룬다.\n따라서 둘러싸인 도형의 넓이는 제$1$사분면 삼각형 넓이의 $4$배이므로\n$4\\times \\left(\\dfrac{1}{2}\\times 5\\times 2\\right)=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 x축·y축·원점 대칭이동된 네 직선으로 둘러싸인 마름모의 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x절편·y절편 확인과 마름모 대각선 곱 넓이 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 방정식의 계수를 바꾸어 마름모 대각선 길이가 $10, 4$인 새 넓이 $20$을 계산하게 했다.",
    "level": "중",
    "primaryMethod": "원래 직선의 $x$절편 $-5$와 $y$절편 $2$를 구한 뒤 $4$개의 대칭 직선이 만드는 마름모의 넓이 $4\\times \\frac{1}{2}\\cdot 5\\cdot 2$를 구한다.",
    "decisiveStep": "네 직선이 두 대각선 길이 $10, 4$인 마름모를 이룸을 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "x축·y축·원점 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
      "templateKey": "TT_POINT_REFLECTION_BASIC",
      "why": "high1.json H1-RPM-076: 직선 2x-5y+10=0으로 절편을 (-5, 0), (0, 2)로 바꾸어 넓이 20 도출"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "도형의 넓이"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동한 직선"
          }
        ],
        "given": [
          {
            "term": "절편",
            "src": "solution",
            "quote": "$x$절편은 $(-5, 0)$, $y$절편은 $(0, 2)$"
          }
        ],
        "condition": []
      }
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "평행이동",
      "원의방정식"
    ],
    "content": "직선 $y=2x$를 $y$축의 방향으로 $m$만큼 평행이동한 직선이 두 원 $(x-3)^2+(y-1)^2=5$, $(x-5)^2+(y-4)^2=5$와 모두 만나도록 하는 실수 $m$의 값의 범위가 $a\\le m\\le b$일 때, $a+b$의 값은? [4.6점]",
    "choices": [
      "$-11$",
      "$-13$",
      "$-9$",
      "$-7$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "직선 $y=2x$를 $y$축의 방향으로 $m$만큼 평행이동한 직선의 방정식은 $y=2x+m$, 즉 $2x-y+m=0$이다.\n(i) 첫 번째 원의 중심 $(3, 1)$과 직선 사이의 거리가 반지름 $\\sqrt{5}$ 이하이어야 하므로\n$\\dfrac{|6-1+m|}{\\sqrt{5}}\\le\\sqrt{5} \\implies |m+5|\\le 5 \\implies -10\\le m\\le 0$\n(ii) 두 번째 원의 중심 $(5, 4)$와 직선 사이의 거리가 반지름 $\\sqrt{5}$ 이하이어야 하므로\n$\\dfrac{|10-4+m|}{\\sqrt{5}}\\le\\sqrt{5} \\implies |m+6|\\le 5 \\implies -11\\le m\\le -1$\n(i), (ii)를 모두 만족시키는 범위는 $-10\\le m\\le -1$이므로 $a=-10, b=-1$이다.\n따라서 $a+b=-10+(-1)=-11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y축 방향으로 m만큼 평행이동한 직선이 두 원과 모두 만날 매개변수 범위 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 원 중심에서의 거리 <= 반지름 절댓값 부등식 연립만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 방향을 $x$축에서 $y$축으로 바꾸고 두 원과의 교집합 범위가 정수로 떨어지게 구성했다.",
    "level": "중",
    "primaryMethod": "평행이동한 직선 $2x-y+m=0$과 두 원 중심 사이의 거리가 각각 $\\sqrt{5}$ 이하인 연립부등식을 푼다.",
    "decisiveStep": "$-10\\le m\\le 0$과 $-11\\le m\\le -1$의 교집합 $-10\\le m\\le -1$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "점·직선의 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-074: x축 평행이동을 y축 평행이동으로 전환하고 두 원 표준형으로 재설계"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "중심 $(3, 1)$과 직선 사이의 거리"
          }
        ],
        "given": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "$y$축의 방향으로 $m$만큼 평행이동"
          }
        ],
        "condition": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "두 원 $(x-3)^2+(y-1)^2=5$, $(x-5)^2+(y-4)^2=5$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "평행이동",
      "대칭이동"
    ],
    "content": "원 $C: x^2+y^2-4x+2y=0$을 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $10$만큼 평행이동한 원을 $C_1$, 원 $C$를 원점에 대하여 대칭이동한 원을 $C_2$라 하자. 원 $C_1$ 위의 점 $P$와 원 $C_2$ 위의 점 $Q$에 대하여 선분 $PQ$의 길이의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $Mm$의 값은? [4.7점]",
    "choices": [
      "$64$",
      "$72$",
      "$88$",
      "$80$",
      "$96$"
    ],
    "answer": "④",
    "solution": "원 $C$를 표준형으로 고치면 $(x-2)^2+(y+1)^2=5$이므로 중심은 $(2, -1)$, 반지름의 길이는 $r=\\sqrt{5}$이다.\n원 $C_1$의 중심은 $(2+2, -1+10)=(4, 9)$이고, 원점에 대하여 대칭이동한 원 $C_2$의 중심은 $(-2, 1)$이다.\n두 원의 중심 사이의 거리는 $d=\\sqrt{(4-(-2))^2+(9-1)^2}=\\sqrt{6^2+8^2}=10$이다.\n두 원의 반지름이 모두 $\\sqrt{5}$이고 $d=10>2\\sqrt{5}$이므로 두 원은 서로 외부에 있다.\n따라서 $M=d+2r=10+2\\sqrt{5}$, $m=d-2r=10-2\\sqrt{5}$이므로\n$Mm=(10+2\\sqrt{5})(10-2\\sqrt{5})=100-20=80$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 원과 원점 대칭이동한 원 위의 두 점 사이 거리의 최대·최소 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 중심 거리 d=10 계산과 합차공식 (d+2r)(d-2r)=d^2-4r^2 적용만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=x$ 대칭 대신 원점 대칭을 적용하고 중심 거리가 정수 $10$이 되도록 평행이동을 설계했다.",
    "level": "중",
    "primaryMethod": "두 원의 중심 거리 $d=10$과 반지름 $r=\\sqrt{5}$를 구한 뒤 $Mm=(d+2r)(d-2r)=d^2-4r^2$을 계산한다.",
    "decisiveStep": "두 중심 $(4, 9)$와 $(-2, 1)$ 사이의 거리가 $10$인 $3:4:5$ 직각삼각형 비를 활용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "x축·y축·원점 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
      "templateKey": "TT_POINT_REFLECTION_BASIC",
      "why": "high1.json H1-RPM-076: y=x 대칭을 원점 대칭으로 전환하고 중심 거리 10이 되도록 평행이동량 재설계"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$Mm$의 값"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "원점에 대하여 대칭이동한 원"
          }
        ],
        "given": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동한 원"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$"
          }
        ]
      }
    },
    "hold": ""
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "공통현",
      "넓이"
    ],
    "content": "두 원 $x^2+y^2-6x-8y+15=0$, $x^2+y^2=25$의 두 교점을 $A, B$라 하자. 원 $x^2+y^2=25$ 위의 점 $P$에 대하여 삼각형 $ABP$의 넓이의 최댓값은? [4.7점]",
    "choices": [
      "$18$",
      "$21$",
      "$27$",
      "$24$",
      "$30$"
    ],
    "answer": "③",
    "solution": "두 원의 교점 $A, B$를 지나는 공통현의 방정식은 두 식을 변끼리 빼서 얻는다.\n$(x^2+y^2-6x-8y+15)-(x^2+y^2-25)=0 \\implies 6x+8y-40=0$, 즉 $3x+4y-20=0$이다.\n원 $x^2+y^2=25$의 중심 $O(0, 0)$에서 직선 $AB$까지의 거리는 $d=\\dfrac{|-20|}{\\sqrt{3^2+4^2}}=4$이다.\n원의 반지름의 길이가 $r=5$이므로 현 $AB$의 길이는 $\\overline{AB}=2\\sqrt{r^2-d^2}=2\\sqrt{25-16}=6$이다.\n원 $x^2+y^2=25$ 위의 점 $P$에서 직선 $AB$까지의 거리의 최댓값은 $d+r=4+5=9$이다.\n따라서 삼각형 $ABP$의 넓이의 최댓값은 $\\dfrac{1}{2}\\times 6\\times 9=27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 원의 공통현 AB와 한 원 위의 점 P로 이루어진 삼각형 넓이의 최댓값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통현 방정식, 중심 거리 d=4, 현 길이 6, 최대 높이 d+r=9 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심 원 $x^2+y^2=25$와 이동 원의 공통현 길이가 정수 $6$이 되도록 두 원을 새로 구성했다.",
    "level": "상",
    "primaryMethod": "두 원의 차로 공통현 $3x+4y-20=0$을 구하고, 원 $x^2+y^2=25$의 중심에서 거리 $d=4$를 이용해 현 길이와 최대 높이를 구한다.",
    "decisiveStep": "점 $P$에서 직선 $AB$까지의 최대 높이가 $d+r=4+5=9$임을 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "두 원",
      "l4": "공통현·공통접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_CIRCLES",
      "templateKey": null,
      "why": "high1.json H1-RPM-073: 공통현 길이 6과 최대 높이 9로 정수 넓이 27이 나오도록 두 원 재설계"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "넓이의 최댓값"
          }
        ],
        "method": [
          {
            "term": "공통현",
            "src": "solution",
            "quote": "공통현의 방정식"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "두 원 $x^2+y^2-6x-8y+15=0$, $x^2+y^2=25$"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ABP$의 넓이"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "대칭이동",
      "최솟값"
    ],
    "content": "좌표평면 위의 두 점 $A(-4, 4)$, $B(-2, -2)$와 $y$축 위를 움직이는 두 점 $P, Q$, 그리고 직선 $x=-1$ 위를 움직이는 점 $R$에 대하여 $\\overline{AP}+\\overline{PR}+\\overline{RQ}+\\overline{QB}$의 최솟값은? [4.8점]",
    "choices": [
      "$8$",
      "$10$",
      "$2\\sqrt{17}$",
      "$2\\sqrt{29}$",
      "$12$"
    ],
    "answer": "②",
    "solution": "점 $A(-4, 4)$를 $y$축($x=0$)에 대하여 대칭이동한 점을 $A_1(4, 4)$라 하면 $\\overline{AP}=\\overline{A_1P}$이므로 $\\overline{AP}+\\overline{PR}=\\overline{A_1P}+\\overline{PR}\\ge \\overline{A_1R}$이다. (선분 $A_1R$이 $y$축과 만나는 점을 $P$로 잡을 수 있다.)\n점 $B(-2, -2)$를 $y$축($x=0$)에 대하여 대칭이동한 점을 $B_1(2, -2)$라 하면 $\\overline{QB}=\\overline{QB_1}$이므로 $\\overline{RQ}+\\overline{QB}=\\overline{RQ}+\\overline{QB_1}\\ge \\overline{RB_1}$이다.\n이제 직선 $x=-1$ 위의 점 $R$에 대하여 $\\overline{A_1R}+\\overline{RB_1}$의 최솟값을 구하기 위해 점 $B_1(2, -2)$를 직선 $x=-1$에 대하여 대칭이동한 점을 $B_2$라 하면 $B_2(-4, -2)$이고 $\\overline{RB_1}=\\overline{RB_2}$이다.\n따라서 $\\overline{AP}+\\overline{PR}+\\overline{RQ}+\\overline{QB}\\ge \\overline{A_1R}+\\overline{RB_2}\\ge \\overline{A_1B_2}$이며,\n$\\overline{A_1B_2}=\\sqrt{(4-(-4))^2+(4-(-2))^2}=\\sqrt{8^2+6^2}=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y축과 직선 x=-1을 번갈아 거치는 4구간 꺾은선 길이 합의 최솟값을 3단 대칭이동으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y축 대칭 2회 및 x=-1 대칭 1회 후 두 점 사이 피타고라스 거리 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표 $A(-4, 4), B(-2, -2)$를 도입해 대칭이동 후 $6:8:10$ 직각삼각형으로 최솟값 $10$이 나오게 구성했다.",
    "level": "상",
    "primaryMethod": "$A, B$를 각각 $y$축 대칭한 $A_1, B_1$을 구하고, $B_1$을 직선 $x=-1$에 대칭한 $B_2$까지의 거리 $\\overline{A_1B_2}$를 계산한다.",
    "decisiveStep": "두 점 $A_1(4, 4)$와 $B_2(-4, -2)$가 $y$축($x=0$)과 $x=-1$의 양쪽에 놓여 세 선분이 일직선으로 연결됨을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "이동의 합성",
      "l4": "연속 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_COMPOSITE",
      "templateKey": null,
      "why": "high1.json H1-RPM-078: 그림 없이 좌표 조건 완결 및 A(-4,4), B(-2,-2)로 정수 최솟값 10이 나오도록 재설계"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "의 최솟값"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "$y$축($x=0$)에 대하여 대칭이동한 점"
          }
        ],
        "given": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\overline{A_1B_2}=\\sqrt{(4-(-4))^2+(4-(-2))^2}=\\sqrt{8^2+6^2}=10",
            "evidenceType": "IMPLIED"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "서술형",
      "연립부등식",
      "정수"
    ],
    "content": "<서술형 1> 연립부등식 $5-x \\lt 3x-3 \\le 2x+1$을 풀고, 이를 만족시키는 모든 정수 $x$의 값의 합을 구하는 과정을 서술하시오. [4.0점]",
    "choices": [],
    "answer": "$7$",
    "solution": "주어진 연립부등식을 두 부등식으로 나누어 각각 푼다.\n(i) $5-x<3x-3$에서 $8<4x$, 즉 $x>2$이다.\n(ii) $3x-3\\le 2x+1$에서 $x\\le 4$이다.\n두 해의 공통부분을 구하면 $2<x\\le 4$이다.\n이 범위에 속하는 정수 $x$는 $3, 4$이므로 구하는 모든 정수 $x$의 값의 합은 $3+4=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "A<B<=C 꼴의 연립일차부등식을 풀어 정수 해의 합을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 일차부등식 풀이와 공통 범위 내 정수 합산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 해의 범위 쓰기에 그치지 않고 한쪽 등호 포함 조건을 가려 정수 해의 합을 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "$A<B\\le C$ 꼴을 $A<B$와 $B\\le C$로 분리해 공통 구간 $2<x\\le 4$를 구한 뒤 정수를 더한다.",
    "decisiveStep": "공통 범위 $2<x\\le 4$에서 정수 $3, 4$를 구해 합 $7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-046: 한쪽 등호 포함 연립부등식 풀이 후 정수 해의 합을 묻도록 확장"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 정수 $x$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "두 부등식으로 나누어"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "2<x\\le 4"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수",
    "tags": [
      "서술형",
      "이차함수",
      "최댓값"
    ],
    "content": "<서술형 2> 이차함수 $f(x)=x^2-4kx+2k^2+6k-1$의 최솟값을 $g(k)$라 하자. 함수 $g(k)$는 $k=t$에서 최댓값 $M$을 가질 때, $t+M$의 값을 구하는 과정을 서술하시오. [5.0점]",
    "choices": [],
    "answer": "$5$",
    "solution": "$f(x)=x^2-4kx+2k^2+6k-1=(x-2k)^2-4k^2+2k^2+6k-1=(x-2k)^2-2k^2+6k-1$이다.\n$x$는 모든 실수이므로 $x=2k$일 때 $f(x)$의 최솟값은 $g(k)=-2k^2+6k-1$이다.\n이제 $g(k)$를 완전제곱식으로 변형하면\n$g(k)=-2\\left(k-\\dfrac{3}{2}\\right)^2+\\dfrac{9}{2}-1=-2\\left(k-\\dfrac{3}{2}\\right)^2+\\dfrac{7}{2}$이다.\n따라서 $k=\\dfrac{3}{2}$일 때 최댓값 $M=\\dfrac{7}{2}$을 가지므로 $t=\\dfrac{3}{2}, M=\\dfrac{7}{2}$이다.\n그러므로 $t+M=\\dfrac{3}{2}+\\dfrac{7}{2}=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 k가 포함된 이차함수의 최솟값 g(k)를 다시 k의 이차함수로 최대화하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이중 완전제곱식 변형만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$g(k)$의 최고차항 계수를 $-2$로 바꾸어 분수 형태 꼭짓점에서 $t+M=5$를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "$f(x)$를 $x$에 대해 완전제곱식으로 고쳐 $g(k)=-2k^2+6k-1$을 구한 뒤 다시 $k$에 대해 완전제곱식으로 최댓값을 구한다.",
    "decisiveStep": "두 번의 완전제곱식에서 계수 $2$로 묶을 때 $-2(\\frac{3}{2})^2$의 부호와 분수 계산을 정확히 처리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037: g(k) 최고차항 계수를 -2로 바꾸어 분수 꼭짓점 계산을 유도"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값 $M$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "완전제곱식으로 변형하면"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-4kx+2k^2+6k-1$"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $g(k)$"
          }
        ]
      }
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
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "접선",
      "원의방정식"
    ],
    "content": "<서술형 3> 점 $(0, -1)$에서 원 $x^2+y^2-2x-4y=0$에 그은 두 접선의 방정식을 구하는 과정을 서술하시오. [5.0점]",
    "choices": [],
    "answer": "$y=\\dfrac{1}{2}x-1,\\ y=-2x-1$",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x-1)^2+(y-2)^2=5$이므로 중심은 $(1, 2)$, 반지름의 길이는 $\\sqrt{5}$이다.\n점 $(0, -1)$을 지나는 직선이 $y$축($x=0$)이면 중심 $(1, 2)$에서의 거리가 $1\\ne\\sqrt{5}$이므로 접선이 아니다.\n접선의 기울기를 $m$이라 하면 방정식은 $y=mx-1$, 즉 $mx-y-1=0$이다.\n중심 $(1, 2)$에서 이 직선까지의 거리가 반지름 $\\sqrt{5}$와 같아야 하므로\n$\\dfrac{|m-2-1|}{\\sqrt{m^2+1}}=\\sqrt{5} \\implies (m-3)^2=5(m^2+1)$이다.\n전개하여 정리하면 $m^2-6m+9=5m^2+5 \\implies 4m^2+6m-4=0 \\implies 2m^2+3m-2=0$이다.\n$(2m-1)(m+2)=0$에서 $m=\\dfrac{1}{2}$ 또는 $m=-2$이므로 구하는 접선의 방정식은 $y=\\dfrac{1}{2}x-1$, $y=-2x-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 밖의 점 (0, -1)에서 원에 그은 두 접선의 방정식을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-접선 거리=반지름 이차방정식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 중심 $(1, 2)$와 외부 점 $(0, -1)$ 사이의 거리가 $\\sqrt{10}$이 되도록 해 서로 수직인 두 접선을 구하게 했다.",
    "level": "중",
    "primaryMethod": "중심 $(1, 2)$, 반지름 $\\sqrt{5}$인 원에 대해 점 $(0, -1)$을 지나는 접선 $mx-y-1=0$의 거리 조건을 세운다.",
    "decisiveStep": "$4m^2+6m-4=0$을 인수분해해 기울기 $\\frac{1}{2}, -2$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "기울기가 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TM_TANGENT_GIVEN_SLOPE",
      "why": "high1.json H1-RPM-071: 원 중심 (1, 2)와 점 (0, -1)의 수직 접선 구도로 재설계"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "두 접선의 방정식"
          }
        ],
        "method": [
          {
            "term": "원의방정식",
            "src": "solution",
            "quote": "표준형으로 변형하면 $(x-1)^2+(y-2)^2=5$",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "접선의 기울기를 $m$"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "이 직선까지의 거리"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "원의방정식",
      "넓이"
    ],
    "content": "<서술형 4> 원 $x^2+y^2-8x-8y+7=0$이 직선 $y=1$과 만나는 두 점을 각각 $A, B$라 할 때, 원 위의 점 $C$에 대하여 삼각형 $ABC$의 넓이가 $8$이 되도록 하는 점 $C$가 $3$개 있다. 이 $3$개의 점을 $C_1, C_2, C_3$이라 할 때, 삼각형 $C_1C_2C_3$의 넓이를 구하는 과정을 서술하시오. [6.0점]",
    "choices": [],
    "answer": "$8\\sqrt{6}$",
    "solution": "원의 방정식을 표준형으로 고치면 $(x-4)^2+(y-4)^2=25$이므로 중심은 $(4, 4)$, 반지름의 길이는 $r=5$이다.\n직선 $y=1$과 만나는 두 점 $A, B$는 $(x-4)^2+(1-4)^2=25 \\implies (x-4)^2=16$에서 $x=0$ 또는 $x=8$이므로 $\\overline{AB}=8$이다.\n삼각형 $ABC$의 넓이가 $8$이 되려면 점 $C$에서 직선 $y=1$까지의 거리(높이) $h$가 $\\dfrac{1}{2}\\times 8\\times h=8$, 즉 $h=2$이어야 한다.\n따라서 점 $C$는 원과 두 직선 $y=1-2=-1$, $y=1+2=3$의 교점이다.\n(i) 직선 $y=-1$은 중심 $(4, 4)$에서의 거리가 $4-(-1)=5=r$이므로 원과 한 점 $C_1(4, -1)$에서 접한다.\n(ii) 직선 $y=3$은 중심 $(4, 4)$에서의 거리가 $4-3=1<5$이므로 $(x-4)^2+(3-4)^2=25 \\implies x=4\\pm 2\\sqrt{6}$에서 두 점 $C_2(4-2\\sqrt{6}, 3)$, $C_3(4+2\\sqrt{6}, 3)$과 만난다.\n삼각형 $C_1C_2C_3$의 밑변 $\\overline{C_2C_3}=4\\sqrt{6}$이고, 높이는 $3-(-1)=4$이므로 구하는 넓이는 $\\dfrac{1}{2}\\times 4\\sqrt{6}\\times 4=8\\sqrt{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 수평선의 두 교점 AB에 대해 넓이 8인 삼각형을 만드는 원 위 3점 C1, C2, C3의 삼각형 넓이를 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "현 AB 길이 계산, 높이 h=2 두 평행선 교점(접점 1개+할선 2개) 판별, 삼각형 넓이 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 $(x-4)^2+(y-4)^2=25$와 직선 $y=1$의 대칭 구도로 $\\overline{AB}=8$과 넓이 $8\\sqrt{6}$을 유도했다.",
    "level": "최상",
    "primaryMethod": "$\\overline{AB}=8$에서 높이 $h=2$인 두 직선 $y=-1$(접선, $1$개)과 $y=3$(할선, $2$개)의 교점 $3$개를 구해 삼각형 $C_1C_2C_3$ 넓이를 계산한다.",
    "decisiveStep": "점 $C$가 $3$개 존재하려면 한쪽 직선 $y=-1$이 원에 접해야 함을 확인해 $C_1, C_2, C_3$의 좌표를 정확히 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": "TM_CIRCLE_CHORD_LENGTH",
      "why": "high1.json H1-RPM-069: 반지름 5, 중심 (4,4), 직선 y=1로 재설계해 |AB|=8과 삼각형 C1C2C3 넓이 8sqrt(6) 도출"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $C_1C_2C_3$의 넓이"
          }
        ],
        "method": [
          {
            "term": "현",
            "src": "solution",
            "quote": "\\overline{AB}=8",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $x^2+y^2-8x-8y+7=0$"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "solution",
            "quote": "접한다",
            "evidenceType": "IMPLIED"
          }
        ]
      }
    },
    "hold": ""
  }
];
