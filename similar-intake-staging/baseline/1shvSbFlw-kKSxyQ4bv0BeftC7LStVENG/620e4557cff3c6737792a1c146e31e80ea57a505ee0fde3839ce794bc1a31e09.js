/* 2026학년도 금당고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "26_금당고_1학기_중간_고1_유사2";
window.examDisplayTitle = "26_금당고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "26_금당고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/26_금당고_1학기_중간_고1_기출_c.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
  "totalScore": 100.0,
  "generatedAt": "2026-11-27"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.6,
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
    "category": "다항식의 연산",
    "tags": [
      "객관식",
      "다항식의 연산",
      "CONFIRMATION"
    ],
    "content": "두 다항식 $A=x^2+3x-2$, $2A+B=5x^2+4x-1$에 대하여 다항식 $B$를 간단히 하면? (3.6점)",
    "choices": [
      "$3x^2-2x+1$",
      "$3x^2-2x+3$",
      "$3x^2-2x+5$",
      "$3x^2+2x+3$",
      "$3x^2+10x-5$"
    ],
    "answer": "②",
    "solution": "$B=(2A+B)-2A$\n$=(5x^2+4x-1)-2(x^2+3x-2)$\n$=5x^2+4x-1-2x^2-6x+4$\n$=3x^2-2x+3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈으로만 푸는 순수 식 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리 과정만으로 완결되어 그림이 불필요하다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 다항식 $A$와 $2A+B$의 식에서 이항과 뺄셈으로 $B$를 바로 구하는 기본 연산 문항이다.",
    "level": "하",
    "primaryMethod": "$B=(2A+B)-2A$로 식을 변형해 동류항을 정리한다.",
    "decisiveStep": "$(5x^2+4x-1)-2(x^2+3x-2)=3x^2-2x+3$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-135 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q1",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $B$를 간단히 하면?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "$B=(2A+B)-2A$",
            "evidenceType": "IMPLIED",
            "justification": "등식 이항과 다항식의 뺄셈으로 B를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=x^2+3x-2$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$B=(2A+B)-2A$로 식을 변형해 동류항을 정리한다."
      },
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "객관식",
      "다항식의 연산",
      "CONFIRMATION"
    ],
    "content": "$x+y=3$, $x^3+y^3=18$일 때, $x^2+y^2$의 값은? (3.8점)",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "①",
    "solution": "$x^3+y^3=(x+y)^3-3xy(x+y)$이므로\n$18=3^3-3xy\\cdot 3=27-9xy$\n$9xy=9$에서 $xy=1$\n따라서 $x^2+y^2=(x+y)^2-2xy=3^2-2\\cdot 1=7$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형으로 푸는 순수 대수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대입만으로 풀이가 완결되어 그림이 불필요하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 합과 일차합에서 $xy$를 먼저 역산한 뒤 제곱합을 구하는 대칭식 변형 문항이다.",
    "level": "중",
    "primaryMethod": "$x^3+y^3=(x+y)^3-3xy(x+y)$에서 $xy=1$을 구한 뒤 $x^2+y^2=(x+y)^2-2xy$에 대입한다.",
    "decisiveStep": "$18=27-9xy$에서 $xy=1$을 구해 $x^2+y^2=9-2=7$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-137 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q2",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$x^2+y^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^3+y^3=(x+y)^3-3xy(x+y)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 합 변형식으로 xy를 역산한 뒤 제곱합을 계산함"
          }
        ],
        "given": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x+y=3$, $x^3+y^3=18$일 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$x^3+y^3=(x+y)^3-3xy(x+y)$에서 $xy=1$을 구한 뒤 $x^2+y^2=(x+y)^2-2xy$에 대입한다."
      },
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
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "객관식",
      "다항식의 연산",
      "CONFIRMATION"
    ],
    "content": "다항식 $(x+ay-3)^2$의 전개식에서 $y^2$의 계수와 $y$의 계수가 같을 때, $0$이 아닌 상수 $a$의 값은? (3.8점)",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$(x+ay-3)^2=x^2+a^2y^2+9+2axy-6ay-6x$\n여기서 $y^2$의 계수는 $a^2$, $y$의 계수는 $-6a$이다.\n$a^2=-6a$에서 $a(a+6)=0$\n$a\\neq 0$이므로 $a=-6$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 비교 문항으로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개식 계수 비교만으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼항 제곱 전개식에서 $y^2$과 $y$ 항의 계수를 추출해 $0$이 아닌 상수 $a$를 구한다.",
    "level": "중",
    "primaryMethod": "$(x+ay-3)^2$에서 $y^2$의 계수 $a^2$과 $y$의 계수 $-6a$를 등치시킨다.",
    "decisiveStep": "$a^2=-6a$와 $a\\neq 0$ 조건에서 $a=-6$을 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-136 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q3",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$y^2$의 계수는 $a^2$, $y$의 계수는 $-6a$이다.",
            "evidenceType": "IMPLIED",
            "justification": "전개식에서 두 항의 계수를 뽑아 등식을 세움"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x+ay-3)^2$의 전개식"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$(x+ay-3)^2$에서 $y^2$의 계수 $a^2$과 $y$의 계수 $-6a$를 등치시킨다."
      },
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
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식",
    "tags": [
      "객관식",
      "이차방정식",
      "CONFIRMATION"
    ],
    "content": "다음 이차방정식 중에서 서로 다른 두 실근을 갖는 것은? (3.8점)",
    "choices": [
      "$x^2-4x+5=0$",
      "$2x^2-5x+3=0$",
      "$x^2-6x+9=0$",
      "$3x^2+2x+1=0$",
      "$4x^2-4x+1=0$"
    ],
    "answer": "②",
    "solution": "① $\\frac{D}{4}=(-2)^2-5=-1<0$ (서로 다른 두 허근)\n② $D=(-5)^2-4\\cdot 2\\cdot 3=25-24=1>0$ (서로 다른 두 실근)\n③ $\\frac{D}{4}=(-3)^2-9=0$ (중근)\n④ $\\frac{D}{4}=1^2-3=-2<0$ (서로 다른 두 허근)\n⑤ $\\frac{D}{4}=(-2)^2-4=0$ (중근)\n따라서 서로 다른 두 실근을 갖는 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근의 판별 문항으로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부호 계산만으로 답이 결정된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 이차방정식 각각에 판별식 $D$의 부호를 판정하여 $D>0$인 식을 가려낸다.",
    "level": "중",
    "primaryMethod": "각 선지의 이차방정식에 대해 판별식 $D=b^2-4ac$의 부호를 계산한다.",
    "decisiveStep": "$2x^2-5x+3=0$의 판별식 $D=(-5)^2-4\\cdot 2\\cdot 3=1>0$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-163 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q4",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 갖는 것은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$D=(-5)^2-4\\cdot 2\\cdot 3=25-24=1>0$",
            "evidenceType": "IMPLIED",
            "justification": "각 방정식의 판별식 부호를 계산하여 실근 개수를 판별함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "다음 이차방정식 중에서"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "각 선지의 이차방정식에 대해 판별식 $D=b^2-4ac$의 부호를 계산한다."
      },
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수",
    "tags": [
      "객관식",
      "이차방정식과 이차함수",
      "CONFIRMATION"
    ],
    "content": "이차방정식 $x^2+ax+b=0$의 두 근의 합이 $4$이고 두 근의 곱이 $-5$일 때, $b-a$의 값은? (단, $a,b$는 상수) (3.6점)",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여\n$-a=4$이므로 $a=-4$\n$b=-5$\n따라서 $b-a=-5-(-4)=-1$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 기본 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차 계산만으로 풀이가 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 합과 곱 조건에서 이차방정식의 계수 $a, b$를 역으로 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근과 계수의 관계 $-a=4$, $b=-5$로 계수를 구해 $b-a$를 계산한다.",
    "decisiveStep": "$a=-4, b=-5$를 구하여 $b-a=-1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-168 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q5",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$b-a$의 값은?"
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
            "quote": "이차방정식 $x^2+ax+b=0$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "근과 계수의 관계 $-a=4$, $b=-5$로 계수를 구해 $b-a$를 계산한다."
      },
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "여러 가지 부등식",
      "CONFIRMATION"
    ],
    "content": "$-2\\le x\\le 3$에서 이차함수 $y=-x^2+2x+5$의 최댓값과 최솟값의 합은? (4점)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$y=-x^2+2x+5=-(x-1)^2+6$\n꼭짓점의 $x$좌표 $1$이 구간 $-2\\le x\\le 3$에 포함되므로\n$x=1$일 때 최댓값은 $6$\n구간의 양 끝에서 함숫값을 비교하면\n$x=-2$일 때 $y=-4-4+5=-3$\n$x=3$일 때 $y=-9+6+5=2$\n따라서 최솟값은 $-3$이므로 최댓값과 최솟값의 합은 $6+(-3)=3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고정 구간에서 이차함수의 최대·최소를 묻는 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "5",
          "2",
          "-1"
        ],
        "domain": [
          -2,
          3
        ],
        "viewport": [
          -3,
          4,
          -5,
          8
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            -2,
            3
          ]
        },
        "requiredPoints": [
          {
            "id": "V",
            "x": 1,
            "y": 6
          },
          {
            "id": "A",
            "x": -2,
            "y": -3
          },
          {
            "id": "B",
            "x": 3,
            "y": 2
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "구간 [-2, 3]에서 x=1일 때 최댓값 6, x=-2일 때 최솟값 -3을 갖는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간 $[-2, 3]$ 안에 꼭짓점 $x=1$이 포함됨을 확인해 최댓값과 최솟값을 모두 구한다.",
    "level": "중",
    "primaryMethod": "$y=-(x-1)^2+6$으로 표준형 변형한 뒤 꼭짓점과 구간 양 끝 함숫값을 비교한다.",
    "decisiveStep": "최댓값 $6$과 최솟값 $f(-2)=-3$을 구해 합 $3$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절대부등식",
      "l4": "산술·기하평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
      "templateKey": "TPL_AMGM_MINIMUM",
      "why": "high1.json H1-RPM-182 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q6",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합은?"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=-x^2+2x+5=-(x-1)^2+6$",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 꼭짓점과 구간 끝점의 함숫값을 비교함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+2x+5$"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$-2\\le x\\le 3$에서"
          }
        ]
      },
      "reasons": {
        "method": "$y=-(x-1)^2+6$으로 표준형 변형한 뒤 꼭짓점과 구간 양 끝 함숫값을 비교한다."
      },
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "객관식",
      "다항식의 연산",
      "CONFIRMATION"
    ],
    "content": "등식 $(x+1)^2+2(x-1)=a(x-1)^2+b(x-1)+c$가 $x$에 대한 항등식일 때, $a+2b-c$의 값은? (단, $a,b,c$는 상수이다.) (4점)",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$x-1=t$로 놓으면 $x+1=t+2$이므로\n$(\\text{좌변})=(t+2)^2+2t=t^2+4t+4+2t=t^2+6t+4$\n우변은 $at^2+bt+c$이므로 항등식의 성질에 의해\n$a=1$, $b=6$, $c=4$\n따라서 $a+2b-c=1+12-4=9$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 항등식의 미정계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 계수비교만으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x-1=t$로 치환하거나 계수비교·수치대입을 결합해 $(x-1)$의 내림차순 계수를 결정한다.",
    "level": "중",
    "primaryMethod": "$x-1=t$로 치환하여 좌변을 $(t+2)^2+2t$로 정리한 뒤 계수를 비교한다.",
    "decisiveStep": "$t^2+6t+4=at^2+bt+c$에서 $a=1, b=6, c=4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-139 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q7",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$a+2b-c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x-1=t$로 놓으면",
            "evidenceType": "NAMED"
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$a=1$, $b=6$, $c=4$",
            "evidenceType": "IMPLIED",
            "justification": "t에 대한 다항식의 동류항 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$x-1=t$로 치환하여 좌변을 $(t+2)^2+2t$로 정리한 뒤 계수를 비교한다."
      },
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
    "points": 3.6,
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
    "category": "복소수",
    "tags": [
      "객관식",
      "복소수",
      "CONFIRMATION"
    ],
    "content": "등식 $(2a-b)+(a+2b)i=5+5i$를 만족시키는 두 실수 $a$, $b$에 대하여 $ab$의 값은? (단, $i=\\sqrt{-1}$이다.) (3.6점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$a,b$가 실수이므로 복소수가 서로 같을 조건에 의하여\n$2a-b=5$, $a+2b=5$\n첫째 식의 양변에 $2$를 곱하면 $4a-2b=10$\n둘째 식과 더하면 $5a=15$이므로 $a=3$\n이를 $a+2b=5$에 대입하면 $b=1$\n따라서 $ab=3\\cdot 1=3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 조건의 연립방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차 연립 계산만으로 완결되어 그림이 불필요하다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 상등 조건으로 실수 $a, b$의 연립일차방정식을 세워 곱을 구한다.",
    "level": "하",
    "primaryMethod": "복소수가 서로 같을 조건으로 $2a-b=5$, $a+2b=5$를 연립한다.",
    "decisiveStep": "$5a=15$에서 $a=3, b=1$을 구해 $ab=3$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "high1.json H1-RPM-157 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q8",
      "format": "단일 정답",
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
            "term": "복소수",
            "src": "solution",
            "quote": "복소수가 서로 같을 조건에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "등식 $(2a-b)+(a+2b)i=5+5i$"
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
      "reasons": {
        "method": "복소수가 서로 같을 조건으로 $2a-b=5$, $a+2b=5$를 연립한다."
      },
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "여러 가지 부등식",
      "CONFIRMATION"
    ],
    "content": "이차함수 $y=3x^2-6x+k$의 그래프가 직선 $y=2x-1$에 접할 때, 실수 $k$의 값은? (4점)",
    "choices": [
      "$\\dfrac{11}{3}$",
      "$4$",
      "$\\dfrac{13}{3}$",
      "$\\dfrac{14}{3}$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$3x^2-6x+k=2x-1$에서\n$3x^2-8x+k+1=0$\n그래프와 직선이 접하므로 판별식 $D=0$이어야 한다.\n$\\frac{D}{4}=(-4)^2-3(k+1)=0$\n$16-3k-3=0$이므로 $k=\\frac{13}{3}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접하는 조건을 구하는 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "13/3",
          "-6",
          "3"
        ],
        "domain": [
          -1,
          3
        ],
        "viewport": [
          -1,
          3,
          -1,
          7
        ],
        "referenceLines": [
          {
            "id": "l",
            "slope": "2",
            "intercept": "-1",
            "intersectionX": [
              "4/3"
            ]
          }
        ],
        "requiredPoints": [
          {
            "id": "T",
            "x": "4/3",
            "y": "5/3"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "k=13/3일 때 포물선과 직선 y=2x-1이 점 (4/3, 5/3)에서 접한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 일차함수를 연립해 접할 조건 $D=0$으로 미정계수 $k$를 구한다.",
    "level": "중",
    "primaryMethod": "$3x^2-6x+k=2x-1$에서 판별식 $D/4=0$을 푼다.",
    "decisiveStep": "$16-3(k+1)=0$에서 $k=\\frac{13}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-178 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q9",
      "format": "단일 정답",
      "slots": {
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
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=3x^2-6x+k$"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x-1$"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "직선 $y=2x-1$에 접할 때"
          }
        ]
      },
      "reasons": {
        "method": "$3x^2-6x+k=2x-1$에서 판별식 $D/4=0$을 푼다."
      },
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수",
    "tags": [
      "객관식",
      "이차방정식과 이차함수",
      "CONFIRMATION"
    ],
    "content": "이차방정식 $x^2-3x+1=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 두 수 $\\dfrac{1}{\\alpha^2}$, $\\dfrac{1}{\\beta^2}$을 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은? (4.2점)",
    "choices": [
      "$x^2-9x+1=0$",
      "$x^2+7x+1=0$",
      "$x^2-7x-1=0$",
      "$x^2-7x+1=0$",
      "$x^2+9x-1=0$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=1$\n새로운 두 근의 합은\n$\\frac{1}{\\alpha^2}+\\frac{1}{\\beta^2}=\\frac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2}=\\frac{(\\alpha+\\beta)^2-2\\alpha\\beta}{1^2}=9-2=7$\n새로운 두 근의 곱은 $\\frac{1}{(\\alpha\\beta)^2}=1$\n따라서 구하는 이차방정식은 $x^2-7x+1=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 작성과 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수적 합·곱 계산만으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 역수 제곱 $\\frac{1}{\\alpha^2}, \\frac{1}{\\beta^2}$의 합과 곱을 근과 계수의 관계로 구해 새 방정식을 세운다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=3, \\alpha\\beta=1$로부터 $\\frac{1}{\\alpha^2}+\\frac{1}{\\beta^2}=7$과 $\\frac{1}{\\alpha^2\\beta^2}=1$을 구한다.",
    "decisiveStep": "합이 $7$, 곱이 $1$인 이차방정식 $x^2-7x+1=0$을 작성한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-169 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q10",
      "format": "단일 정답",
      "slots": {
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
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+1=0$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$\\alpha+\\beta=3, \\alpha\\beta=1$로부터 $\\frac{1}{\\alpha^2}+\\frac{1}{\\beta^2}=7$과 $\\frac{1}{\\alpha^2\\beta^2}=1$을 구한다."
      },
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
    "points": 4.4,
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
    "category": "인수분해",
    "tags": [
      "객관식",
      "인수분해",
      "CONFIRMATION"
    ],
    "content": "일차식 $f(x)$에 대하여 다항식 $x^3-8-f(x)$가 $(x-2)(x+a)^2$으로 인수분해될 때, $f(-3)$의 값은? (단, $a$는 상수이다.) (4.4점)",
    "choices": [
      "$-21$",
      "$-18$",
      "$-15$",
      "$-12$",
      "$-9$"
    ],
    "answer": "③",
    "solution": "$x^3-8-f(x)=(x-2)(x+a)^2$에 $x=2$를 대입하면\n$8-8-f(2)=0$이므로 $f(2)=0$\n$f(x)$가 일차식이므로 $f(x)=m(x-2)$ ($m\\neq 0$)로 놓으면\n$x^3-8-m(x-2)=(x-2)(x^2+2x+4-m)$\n이 식이 $(x-2)(x+a)^2$과 같으므로 $x^2+2x+4-m=(x+a)^2$\n따라서 $a=1$, $4-m=1$에서 $m=3$\n$f(x)=3(x-2)$이므로 $f(-3)=3(-5)=-15$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 항등식과 완전제곱식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 변형과 계수비교만으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 $f(2)=0$을 먼저 구한 뒤 $x-2$로 묶인 이차식이 완전제곱식이 되는 $m$을 결정한다.",
    "level": "중",
    "primaryMethod": "$x=2$ 대입으로 $f(x)=m(x-2)$를 얻고 $x^2+2x+4-m=(x+a)^2$ 조건을 쓴다.",
    "decisiveStep": "$4-m=1$에서 $m=3$을 구해 $f(-3)=-15$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-151 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q11",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(-3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$f(2)=0$",
            "evidenceType": "IMPLIED",
            "justification": "x=2를 대입하여 일차식 f(x)의 인수를 결정함"
          },
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$x^2+2x+4-m=(x+a)^2$",
            "evidenceType": "IMPLIED",
            "justification": "몫에 해당하는 이차식이 완전제곱식임을 이용해 m을 구함"
          }
        ],
        "given": [
          {
            "term": "일차식",
            "src": "stem",
            "quote": "일차식 $f(x)$에 대하여"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$x=2$ 대입으로 $f(x)=m(x-2)$를 얻고 $x^2+2x+4-m=(x+a)^2$ 조건을 쓴다."
      },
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리",
    "tags": [
      "객관식",
      "항등식과 나머지정리",
      "CONFIRMATION"
    ],
    "content": "다항식 $f(x)$를 $x-1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $3$이라 하자. $f(x)$를 $(x-1)(x+2)$로 나누었을 때의 나머지가 $5x-2$일 때, $Q(-2)$의 값은? (4.4점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$f(x)$를 $x-1$로 나눈 몫이 $Q(x)$, 나머지가 $3$이므로\n$f(x)=(x-1)Q(x)+3$\n또한 $f(x)$를 $(x-1)(x+2)$로 나눈 몫을 $q(x)$라 하면\n$f(x)=(x-1)(x+2)q(x)+5x-2$\n$x=-2$를 대입하면 $f(-2)=5(-2)-2=-12$\n첫째 식에 $x=-2$를 대입하면\n$-3Q(-2)+3=-12\\implies -3Q(-2)=-15$\n따라서 $Q(-2)=5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 나눗셈 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 나눗셈 식에 x=-2를 대입하는 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식으로 나눈 나머지를 통해 $f(-2)$를 먼저 구하고 일차 나눗셈 식 $f(x)=(x-1)Q(x)+3$에 대입한다.",
    "level": "중",
    "primaryMethod": "나머지정리로 $f(-2)=-12$를 구한 뒤 $f(-2)=-3Q(-2)+3$에서 $Q(-2)$를 계산한다.",
    "decisiveStep": "$-3Q(-2)+3=-12$에서 $Q(-2)=5$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-142 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q12",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$Q(-2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$x=-2$를 대입하면 $f(-2)=5(-2)-2=-12$",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식에 x=-2를 대입하여 f(-2)와 Q(-2)를 연결함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x-1$로 나누었을 때"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $5x-2$일 때"
          }
        ]
      },
      "reasons": {
        "method": "나머지정리로 $f(-2)=-12$를 구한 뒤 $f(-2)=-3Q(-2)+3$에서 $Q(-2)$를 계산한다."
      },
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "여러 가지 부등식",
      "CONFIRMATION"
    ],
    "content": "이차함수 $y=kx^2-2(k-1)x+k+2$의 그래프와 직선 $y=ax+b$가 실수 $k$ ($k\\neq 0$)의 값에 관계없이 항상 접할 때, $ab$의 값은? (단, $a,b$는 상수이다.) (4.6점)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$kx^2-2(k-1)x+k+2=ax+b$에서\n$kx^2-(2k+a-2)x+(k+2-b)=0$\n항상 접하므로 판별식 $D=0$이어야 한다.\n$D=(2k+a-2)^2-4k(k+2-b)=0$\n$4k^2+4(a-2)k+(a-2)^2-4k^2-4(2-b)k=0$\n$4(a+b-4)k+(a-2)^2=0$\n실수 $k$의 값에 관계없이 성립하므로\n$a-2=0$, $a+b-4=0$\n따라서 $a=2$, $b=2$이므로 $ab=4$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 $k$에 관계없이 접하는 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 $k$에 대한 항등식 계수비교만으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과의 접함 조건 $D=0$을 세운 뒤 $k$에 대한 항등식으로 $a, b$를 연립해 구한다.",
    "level": "상",
    "primaryMethod": "$kx^2-(2k-2+a)x+(k+2-b)=0$의 판별식 $D=0$을 $k$에 관해 정리한다.",
    "decisiveStep": "$4(a+b-4)k+(a-2)^2=0$에서 $a=2, b=2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-179 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q13",
      "format": "단일 정답",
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
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "항등식",
            "src": "solution",
            "quote": "실수 $k$의 값에 관계없이 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "k에 대한 항등식의 계수비교로 a, b를 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=kx^2-2(k-1)x+k+2$"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=ax+b$"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "항상 접할 때"
          }
        ]
      },
      "reasons": {
        "method": "$kx^2-(2k-2+a)x+(k+2-b)=0$의 판별식 $D=0$을 $k$에 관해 정리한다."
      },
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "여러 가지 부등식",
      "CONFIRMATION"
    ],
    "content": "아래 그림과 같이 폭이 $8$이고 높이가 $8$인 포물선 모양의 도형 안에, 한 변이 포물선의 밑변 위에 있고 윗변의 두 꼭짓점이 포물선 위에 있는 직사각형을 그리려고 한다. 이 직사각형의 둘레의 길이가 최대일 때, 이 직사각형의 넓이는? (4.8점)",
    "choices": [
      "$24$",
      "$26$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "①",
    "solution": "포물선의 밑변의 중점을 원점 $O$로 잡으면 폭이 $8$, 높이가 $8$이므로\n포물선의 방정식은 $y=-\\frac{1}{2}x^2+8$ ($-4\\le x\\le 4$)이다.\n직사각형의 오른쪽 아래 꼭짓점을 $(t,0)$ ($0<t<4$)이라 하면\n윗변의 오른쪽 꼭짓점은 $\\left(t, -\\frac{1}{2}t^2+8\\right)$이다.\n둘레의 길이 $L(t)$는\n$L(t)=2\\left(2t-\\frac{1}{2}t^2+8\\right)=-t^2+4t+16=-(t-2)^2+20$\n따라서 $t=2$일 때 둘레가 최대이고, 이때 가로의 길이는 $4$, 세로의 길이는 $-\\frac{1}{2}\\cdot 4+8=6$이므로\n직사각형의 넓이는 $4\\times 6=24$",
    "questionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "8",
          "0",
          "-1/2"
        ],
        "domain": [
          -4,
          4
        ],
        "viewport": [
          -5,
          5,
          -1,
          10
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            -4,
            4
          ]
        },
        "requiredPoints": [
          {
            "id": "V",
            "x": 0,
            "y": 8
          }
        ],
        "overlays": {
          "polygons": [
            {
              "id": "R",
              "points": [
                [
                  -2,
                  0
                ],
                [
                  2,
                  0
                ],
                [
                  2,
                  6
                ],
                [
                  -2,
                  6
                ]
              ]
            }
          ]
        }
      },
      "coordinatePlacement": "PANEL",
      "caption": "폭 8, 높이 8인 포물선 안에 밑변을 공유하는 직사각형이 내접한다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "8",
          "0",
          "-1/2"
        ],
        "domain": [
          -4,
          4
        ],
        "viewport": [
          -5,
          5,
          -1,
          10
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            -4,
            4
          ]
        },
        "requiredPoints": [
          {
            "id": "V",
            "x": 0,
            "y": 8
          },
          {
            "id": "P",
            "x": 2,
            "y": 6
          }
        ],
        "overlays": {
          "polygons": [
            {
              "id": "R",
              "points": [
                [
                  -2,
                  0
                ],
                [
                  2,
                  0
                ],
                [
                  2,
                  6
                ],
                [
                  -2,
                  6
                ]
              ]
            }
          ]
        }
      },
      "coordinatePlacement": "PANEL",
      "caption": "t=2일 때 가로 4, 세로 6인 직사각형의 둘레가 20으로 최대이고 넓이는 24이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 식을 좌표평면에 세운 뒤 내접 직사각형 둘레의 최댓값 지점 $t=2$에서 넓이를 계산한다.",
    "level": "상",
    "primaryMethod": "포물선 $y=-\\frac{1}{2}x^2+8$ 위의 점 $(t, -\\frac{1}{2}t^2+8)$로 둘레 $L(t)$의 최댓값 시점 $t=2$를 찾는다.",
    "decisiveStep": "$L(t)=-(t-2)^2+20$에서 $t=2$일 때 가로 $4$, 세로 $6$으로 넓이 $24$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절대부등식",
      "l4": "코시형 기본"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
      "templateKey": "TPL_CAUCHY_MINIMUM",
      "why": "high1.json H1-RPM-183 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q14",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "이 직사각형의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "=-(t-2)^2+20$",
            "evidenceType": "IMPLIED",
            "justification": "포물선 위의 점으로 둘레 이차함수를 세워 최대 시점 t=2를 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "포물선의 방정식은 $y=-\\frac{1}{2}x^2+8$"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "둘레의 길이가 최대일 때"
          }
        ]
      },
      "reasons": {
        "method": "포물선 $y=-\\frac{1}{2}x^2+8$ 위의 점 $(t, -\\frac{1}{2}t^2+8)$로 둘레 $L(t)$의 최댓값 시점 $t=2$를 찾는다."
      },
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
    "points": 5.0,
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
    "category": "복소수",
    "tags": [
      "객관식",
      "복소수",
      "CONFIRMATION"
    ],
    "content": "실수 $a$에 대하여 복소수 $z=(a^2-9)+(a+3)i$라 하자. $z^2$이 음의 실수일 때, $\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^n=\\dfrac{(\\bar{z}-z)i}{12}$가 되도록 하는 $200$ 이하의 자연수 $n$의 개수는? (단, $\\bar{z}$는 $z$의 켤레복소수이고, $i=\\sqrt{-1}$이다.) (5점)",
    "choices": [
      "$24$",
      "$25$",
      "$26$",
      "$27$",
      "$28$"
    ],
    "answer": "②",
    "solution": "$z^2$이 음의 실수이려면 $z$가 순허수이어야 하므로\n$a^2-9=0$이고 $a+3\\neq 0$\n따라서 $a=3$이고 $z=6i$, $\\bar{z}=-6i$이다.\n$\\frac{(\\bar{z}-z)i}{12}=\\frac{(-12i)i}{12}=1$\n한편 $\\omega=\\frac{1+i}{\\sqrt{2}}$라 하면 $\\omega^2=i$, $\\omega^4=-1$, $\\omega^8=1$이다.\n따라서 $\\omega^n=1$이 되려면 $n$은 $8$의 배수이어야 하므로\n$200$ 이하의 $8$의 배수의 개수는 $\\frac{200}{8}=25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순허수 조건과 복소수 거듭제곱 주기성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱 주기 계산만으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2<0$에서 $a=3$을 먼저 확정한 뒤 복소수 $\\frac{1+i}{\\sqrt{2}}$의 거듭제곱 주기 $8$을 이용해 자연수 개수를 센다.",
    "level": "상",
    "primaryMethod": "$z^2<0$ 조건으로 $a=3, z=6i$를 확정하고 $\\left(\\frac{1+i}{\\sqrt{2}}\\right)^n=1$의 주기를 적용한다.",
    "decisiveStep": "$\\left(\\frac{1+i}{\\sqrt{2}}\\right)^8=1$이므로 $200$ 이하의 $8$의 배수 $25$개를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-159 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q15",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "순허수",
            "src": "solution",
            "quote": "$z$가 순허수이어야 하므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "$\\omega^2=i$, $\\omega^4=-1$, $\\omega^8=1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "복소수 거듭제곱의 주기 8을 이용해 n의 배수 조건을 찾음"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(a^2-9)+(a+3)i$"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{z}$는 $z$의 켤레복소수"
          }
        ]
      },
      "reasons": {
        "method": "$z^2<0$ 조건으로 $a=3, z=6i$를 확정하고 $\\left(\\frac{1+i}{\\sqrt{2}}\\right)^n=1$의 주기를 적용한다."
      },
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
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "여러 가지 부등식",
      "ADVANCED"
    ],
    "content": "$x^2$의 계수가 $1$인 이차함수 $y=f(x)$의 그래프와 직선 $y=3x+k$가 서로 다른 두 점에서 만난다. 두 교점의 $x$좌표를 각각 $\\alpha$, $\\beta$ ($\\alpha<0<\\beta$)라 할 때, $|\\alpha|:|\\beta|=1:2$를 만족시킨다. $f(-2)=5$일 때, $k$의 최솟값은? (단, $k$는 상수이다.) (5.2점)",
    "choices": [
      "$\\dfrac{11}{2}$",
      "$6$",
      "$\\dfrac{25}{4}$",
      "$\\dfrac{13}{2}$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$\\alpha<0<\\beta$이고 $|\\alpha|:|\\beta|=1:2$이므로 $\\alpha=-t$, $\\beta=2t$ ($t>0$)로 놓을 수 있다.\n방정식 $f(x)-(3x+k)=0$의 두 근이 $-t$, $2t$이고 $f(x)$의 최고차항의 계수가 $1$이므로\n$f(x)-(3x+k)=(x+t)(x-2t)=x^2-tx-2t^2$\n$f(x)=x^2+(3-t)x+k-2t^2$\n$f(-2)=5$이므로 $4-2(3-t)+k-2t^2=5$\n$k=2t^2-2t+7=2\\left(t-\\frac{1}{2}\\right)^2+\\frac{13}{2}$\n$t>0$이므로 $t=\\frac{1}{2}$일 때 $k$의 최솟값은 $\\frac{13}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 $k$의 최솟값을 묻는 추론 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "13/2",
          "-2",
          "2"
        ],
        "domain": [
          -1,
          2
        ],
        "viewport": [
          -1,
          2,
          5,
          11
        ],
        "requiredPoints": [
          {
            "id": "V",
            "x": "1/2",
            "y": "13/2"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "k=2t^2-2t+7은 t=1/2일 때 최솟값 13/2를 갖는다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호가 반대인 두 교점 $x$좌표 비에서 $f(x)$를 $t$의 매개변수 식으로 세운 뒤 $f(-2)=5$ 조건으로 $k$의 최솟값을 구한다.",
    "level": "상",
    "primaryMethod": "$\\alpha=-t, \\beta=2t$ ($t>0$)로 두고 $f(x)-(3x+k)=(x+t)(x-2t)$를 세운 뒤 $f(-2)=5$를 대입한다.",
    "decisiveStep": "$k=2t^2-2t+7=2\\left(t-\\frac{1}{2}\\right)^2+\\frac{13}{2}$에서 최솟값 $\\frac{13}{2}$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-178 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q16",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$k$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "$f(x)-(3x+k)=(x+t)(x-2t)=x^2-tx-2t^2$",
            "evidenceType": "IMPLIED",
            "justification": "교점의 x좌표를 매개변수 t로 두고 차의 이차식을 작성함"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=3x+k$"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 교점의 $x$좌표를 각각 $\\alpha$, $\\beta$"
          }
        ]
      },
      "reasons": {
        "method": "$\\alpha=-t, \\beta=2t$ ($t>0$)로 두고 $f(x)-(3x+k)=(x+t)(x-2t)$를 세운 뒤 $f(-2)=5$를 대입한다."
      },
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
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "여러 가지 부등식",
      "ADVANCED"
    ],
    "content": "함수 $f(x)=\\begin{cases} -x^2 & (x<0) \\\\ x^2-4x & (x\\ge 0) \\end{cases}$이고, 양수 $a$에 대하여 함수 $g(x)=\\begin{cases} a(x+2) & (x<-2) \\\\ 0 & (-2\\le x<2) \\\\ a(x-2) & (x\\ge 2) \\end{cases}$이라 하자. 함수 $y=f(x)$의 그래프와 함수 $y=g(x)$의 그래프가 서로 다른 세 점에서 만나도록 하는 실수 $a$의 값은? (5.2점)",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "①",
    "solution": "(i) $-2\\le x<2$일 때: $g(x)=0$이고, 이 구간에서 $f(x)=0$의 해는 $x=0$뿐이므로 교점은 $1$개이다.\n(ii) $x\\ge 2$일 때: $x^2-4x=a(x-2)$, 즉 $h_2(x)=x^2-(4+a)x+2a=0$에서 $h_2(2)=-4<0$이므로 $x>2$에서 교점은 항상 $1$개이다.\n(iii) $x<-2$일 때: $-x^2=a(x+2)$, 즉 $h_1(x)=x^2+ax+2a=0$에서 $h_1(-2)=4>0$이다.\n세 점에서 만나려면 $x<-2$에서 교점이 정확히 $1$개이어야 하므로 $h_1(x)=0$이 $x<-2$에서 중근을 가져야 한다.\n$D=a^2-8a=0$에서 $a>0$이므로 $a=8$ (축 $x=-4<-2$ 성립)\n따라서 구하는 실수 $a$의 값은 $8$이다.",
    "questionPlan": {
      "capability": "piecewise-polynomial-spike-v1",
      "graphPlan": {
        "family": "piecewise-polynomial",
        "functionName": "f",
        "pieces": [
          {
            "coefficients": [
              "0",
              "0",
              "-1"
            ]
          },
          {
            "coefficients": [
              "0",
              "-4",
              "1"
            ]
          }
        ],
        "breakpoints": [
          {
            "x": "0",
            "y": "0"
          }
        ],
        "sourceDomain": {
          "kind": "ALL_REALS"
        }
      },
      "coordinatePlacement": "PANEL",
      "caption": "구간별 이차함수 y=f(x)의 그래프이다."
    },
    "solutionPlan": {
      "capability": "piecewise-polynomial-spike-v1",
      "graphPlan": {
        "family": "piecewise-polynomial",
        "functionName": "f",
        "pieces": [
          {
            "coefficients": [
              "0",
              "0",
              "-1"
            ]
          },
          {
            "coefficients": [
              "0",
              "-4",
              "1"
            ]
          }
        ],
        "breakpoints": [
          {
            "x": "0",
            "y": "0"
          }
        ],
        "sourceDomain": {
          "kind": "ALL_REALS"
        },
        "referenceCurves": [
          {
            "id": "g",
            "name": "g",
            "pieces": [
              {
                "coefficients": [
                  "16",
                  "8"
                ]
              },
              {
                "coefficients": [
                  "0"
                ]
              },
              {
                "coefficients": [
                  "-16",
                  "8"
                ]
              }
            ],
            "breakpoints": [
              {
                "x": "-2",
                "y": "0"
              },
              {
                "x": "2",
                "y": "0"
              }
            ]
          }
        ],
        "requiredPoints": [
          {
            "id": "T",
            "x": "-4",
            "y": "-16"
          },
          {
            "id": "O",
            "x": "0",
            "y": "0"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "a=8일 때 x<-2에서 (-4,-16)에서 접하고 x=0 및 x>2에서 각 1점씩 만나 총 3점에서 만난다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 이차함수와 꺾인 직선의 교점 개수를 세 구간으로 나누어 판별식과 경곗값 부호를 모두 따져야 한다.",
    "level": "상",
    "primaryMethod": "구간 $x<-2$, $-2\\le x<2$, $x\\ge 2$로 나누어 각 구간의 교점 개수를 $a$에 따라 판별한다.",
    "decisiveStep": "$-2\\le x<2$에서 $1$개, $x\\ge 2$에서 항상 $1$개 만나므로 $x<-2$에서 접할 때($D=0, a=8$)만 총 $3$개임을 보인다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-181 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q17",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 세 점에서 만나도록 하는 실수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$D=a^2-8a=0$에서 $a>0$이므로 $a=8$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "함수 $f(x)=\\begin{cases} -x^2 & (x<0) \\\\ x^2-4x & (x\\ge 0) \\end{cases}$"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a$에 대하여"
          }
        ]
      },
      "reasons": {
        "method": "구간 $x<-2$, $-2\\le x<2$, $x\\ge 2$로 나누어 각 구간의 교점 개수를 $a$에 따라 판별한다."
      },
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
    "points": 8.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리",
    "tags": [
      "서술형",
      "항등식과 나머지정리",
      "CONFIRMATION"
    ],
    "content": "[서·논술형 1] 다음은 삼차다항식 $P(x)=ax^3+bx^2+cx+5$를 $x-2$로 나누었을 때의 몫과 나머지를 조립제법을 이용하여 구하는 과정의 일부를 나타낸 것이다. <div class=\"question-table-wrap\"><table class=\"question-table\" style=\"width:230px; max-width:230px; margin:8px auto; border-collapse:collapse; table-layout:fixed; font-size:9pt; text-align:center;\"><tr><td style=\"border:none; border-right:1px solid #000; width:34px; padding:3px 5px;\">2</td><td style=\"border:none; padding:3px 5px;\">$a$</td><td style=\"border:none; padding:3px 5px;\">$b$</td><td style=\"border:none; padding:3px 5px;\">$c$</td><td style=\"border:none; padding:3px 5px;\">5</td></tr><tr><td style=\"border:none; border-right:1px solid #000; padding:3px 5px;\"></td><td style=\"border:none; padding:3px 5px;\"></td><td style=\"border:none; padding:3px 5px;\">4</td><td style=\"border:none; padding:3px 5px;\">6</td><td style=\"border:none; padding:3px 5px;\">$-2$</td></tr><tr><td style=\"border:none; border-right:1px solid #000; border-top:1px solid #000; padding:3px 5px;\"></td><td style=\"border:none; border-top:1px solid #000; padding:3px 5px;\">2</td><td style=\"border:none; border-top:1px solid #000; padding:3px 5px;\">3</td><td style=\"border:none; border-top:1px solid #000; padding:3px 5px;\">$-1$</td><td style=\"border:none; border-top:1px solid #000; padding:3px 5px;\">3</td></tr></table></div> $P(x)$를 $x+1$로 나누었을 때의 나머지를 구하는 과정을 풀이와 함께 상세하게 서술하시오. (8점)",
    "choices": [],
    "answer": "9",
    "solution": "조립제법의 각 열에서 위 두 수의 합이 아래 수가 되므로\n$a=2$\n$b+4=3\\implies b=-1$\n$c+6=-1\\implies c=-7$\n따라서 $P(x)=2x^3-x^2-7x+5$\n나머지정리에 의하여 $P(x)$를 $x+1$로 나누었을 때의 나머지는\n$P(-1)=2(-1)^3-(-1)^2-7(-1)+5=-2-1+7+5=9$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 표가 본문 HTML에 포함되어 별도 SVG 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 역산과 나머지정리 대입만으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조립제법 표의 빈칸을 거꾸로 추론해 원래 다항식 $P(x)$의 계수를 복원한 뒤 $P(-1)$을 구한다.",
    "level": "중",
    "primaryMethod": "조립제법의 덧셈·곱셈 규칙으로 $a, b, c$를 역산하고 $x=-1$에서의 나머지를 구한다.",
    "decisiveStep": "$P(x)=2x^3-x^2-7x+5$를 복원해 $P(-1)=9$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "high1.json H1-RPM-140 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q18",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "stem",
            "quote": "조립제법을 이용하여"
          },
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
            "quote": "삼차다항식 $P(x)=ax^3+bx^2+cx+5$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "조립제법의 덧셈·곱셈 규칙으로 $a, b, c$를 역산하고 $x=-1$에서의 나머지를 구한다."
      },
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
    "points": 8.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "서술형",
      "다항식의 연산",
      "CONFIRMATION"
    ],
    "content": "[서·논술형 2] 서로 외접하는 두 구의 중심 사이의 거리가 $5$이고, 두 구의 부피의 합이 $\\dfrac{140}{3}\\pi$일 때, 두 구의 겉넓이의 합을 $k\\pi$라 하자. $k$의 값을 구하는 과정을 풀이와 함께 상세하게 서술하시오. (8점)",
    "choices": [],
    "answer": "52",
    "solution": "두 구의 반지름의 길이를 각각 $r_1$, $r_2$라 하면 서로 외접하므로\n$r_1+r_2=5$\n부피의 합이 $\\frac{140}{3}\\pi$이므로\n$\\frac{4}{3}\\pi(r_1^3+r_2^3)=\\frac{140}{3}\\pi\\implies r_1^3+r_2^3=35$\n$r_1^3+r_2^3=(r_1+r_2)^3-3r_1r_2(r_1+r_2)$에서\n$35=5^3-3r_1r_2\\cdot 5=125-15r_1r_2\\implies r_1r_2=6$\n따라서 $r_1^2+r_2^2=(r_1+r_2)^2-2r_1r_2=25-12=13$\n두 구의 겉넓이의 합은 $4\\pi(r_1^2+r_2^2)=4\\pi\\cdot 13=52\\pi$\n그러므로 $k=52$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 구의 반지름 합과 부피 합 조건이 문장으로 명확히 주어져 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 계산만으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외접 조건과 부피의 합에서 반지름의 합·곱을 구한 뒤 제곱합으로 겉넓이의 합을 계산한다.",
    "level": "중",
    "primaryMethod": "$r_1+r_2=5$, $r_1^3+r_2^3=35$에서 $r_1r_2=6$을 구해 $4\\pi(r_1^2+r_2^2)$를 계산한다.",
    "decisiveStep": "$r_1^3+r_2^3=(r_1+r_2)^3-3r_1r_2(r_1+r_2)$로 $r_1r_2=6$을 얻고 $r_1^2+r_2^2=13$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-137 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q19",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "두 구의 겉넓이의 합을 $k\\pi$라 하자."
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$r_1^3+r_2^3=(r_1+r_2)^3-3r_1r_2(r_1+r_2)$에서",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 합 변형식으로 반지름의 곱을 구한 뒤 제곱합을 계산함"
          }
        ],
        "given": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "부피의 합이 $\\dfrac{140}{3}\\pi$일 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$r_1+r_2=5$, $r_1^3+r_2^3=35$에서 $r_1r_2=6$을 구해 $4\\pi(r_1^2+r_2^2)$를 계산한다."
      },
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
    "points": 12.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "서술형",
      "여러 가지 부등식",
      "ADVANCED"
    ],
    "content": "[서·논술형 3] 실수 $t$에 대하여 $t\\le x\\le t+2$에서 이차함수 $f(x)=x^2-6x+11$의 최댓값과 최솟값의 차를 $g(t)$라 하자. $t$에 대한 방정식 $g(t)=1$, $g(t)=4$, $g(t)=6$의 서로 다른 실근의 개수를 각각 $a$, $b$, $c$라 할 때, $a+b+c$의 값을 풀이 과정과 함께 상세하게 서술하시오. (12점)",
    "choices": [],
    "answer": "5",
    "solution": "$f(x)=(x-3)^2+2$의 축은 $x=3$이다.\n(i) $t\\le 1$일 때: 구간 $[t,t+2]$가 $3$ 이하이므로\n$g(t)=f(t)-f(t+2)=(t-3)^2-(t-1)^2=-4t+8$\n(ii) $1<t\\le 2$일 때: $3\\in[t,t+2]$이고 $t+1\\le 3$이므로 최솟값 $f(3)=2$, 최댓값 $f(t)=(t-3)^2+2$\n$g(t)=(t-3)^2=t^2-6t+9$\n(iii) $2<t<3$일 때: $3\\in[t,t+2]$이고 $t+1>3$이므로 최솟값 $f(3)=2$, 최댓값 $f(t+2)=(t-1)^2+2$\n$g(t)=(t-1)^2=t^2-2t+1$\n(iv) $t\\ge 3$일 때: 구간 $[t,t+2]$가 $3$ 이상이므로\n$g(t)=f(t+2)-f(t)=4t-8$\n따라서 $g(t)$는 $t\\le 2$에서 감소하고 $t\\ge 2$에서 증가하며 $t=2$에서 최솟값 $1$을 갖고 $g(1)=g(3)=4$이다.\n그러므로 $g(t)=1$의 실근은 $t=2$ ($a=1$),\n$g(t)=4$의 실근은 $t=1, 3$ ($b=2$),\n$g(t)=6$의 실근은 $t=\\frac{1}{2}, \\frac{7}{2}$ ($c=2$)\n따라서 $a+b+c=1+2+2=5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 $t$에 따른 최대·최소 차 함수의 실근 개수 추론 문항이다."
    },
    "solutionPlan": {
      "capability": "piecewise-polynomial-spike-v1",
      "graphPlan": {
        "family": "piecewise-polynomial",
        "functionName": "g",
        "pieces": [
          {
            "coefficients": [
              "8",
              "-4"
            ]
          },
          {
            "coefficients": [
              "9",
              "-6",
              "1"
            ]
          },
          {
            "coefficients": [
              "1",
              "-2",
              "1"
            ]
          },
          {
            "coefficients": [
              "-8",
              "4"
            ]
          }
        ],
        "breakpoints": [
          {
            "x": "1",
            "y": "4"
          },
          {
            "x": "2",
            "y": "1"
          },
          {
            "x": "3",
            "y": "4"
          }
        ],
        "sourceDomain": {
          "kind": "ALL_REALS"
        },
        "referenceLines": [
          {
            "id": "l1",
            "y": 1
          },
          {
            "id": "l2",
            "y": 4
          },
          {
            "id": "l3",
            "y": 6
          }
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": 1,
            "y": 4
          },
          {
            "id": "B",
            "x": 2,
            "y": 1
          },
          {
            "id": "C",
            "x": 3,
            "y": 4
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "y=g(t)와 수평선 y=1, y=4, y=6의 교점 개수는 각각 1, 2, 2이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "움직이는 구간과 대칭축의 상대 위치에 따라 $g(t)$를 $4$개 구간으로 분할한 뒤 각 상수 방정식의 실근 개수를 세어야 한다.",
    "level": "상",
    "primaryMethod": "구간 $[t, t+2]$의 중점 $t+1$과 축 $x=3$의 대소를 기준으로 $g(t)$를 구간별 함수로 작성한다.",
    "decisiveStep": "$g(t)$가 $t=2$에서 최솟값 $1$을 갖고 감소 후 증가함을 확인해 실근 개수 $1, 2, 2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절대부등식",
      "l4": "산술·기하평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
      "templateKey": "TPL_AMGM_MINIMUM",
      "why": "high1.json H1-RPM-182 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_금당고_1학기_중간_고1_유사2#q20",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근의 개수를"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-6x+11$"
          },
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 차를 $g(t)$라 하자."
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 차를 $g(t)$라 하자."
          }
        ],
        "given": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$t\\le x\\le t+2$에서"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "구간 $[t, t+2]$의 중점 $t+1$과 축 $x=3$의 대소를 기준으로 $g(t)$를 구간별 함수로 작성한다."
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
