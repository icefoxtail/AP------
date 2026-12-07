/* 2025학년도 순천여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "25_순천여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "25_순천여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "25_순천여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/25_순천여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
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
    "points": 4.0,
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
    "content": "등식 $(a+1)x+(b-2)=5x+3$이 $x$에 대한 항등식이 되도록 하는 상수 $a, b$에 대하여 $a^2+b^2$의 값은? (4.0점)",
    "choices": [
      "$37$",
      "$39$",
      "$41$",
      "$43$",
      "$45$"
    ],
    "answer": "③",
    "solution": "$x$에 대한 항등식이므로 $a+1=5\\implies a=4$, $b-2=3\\implies b=5$\n따라서 $a^2+b^2=4^2+5^2=41$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 계수 비교 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교와 제곱합 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식의 계수 비교로 $a, b$를 구한 뒤 제곱합 $a^2+b^2$을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "일차항 계수 $a+1=5$와 상수항 $b-2=3$을 비교해 $a=4, b=5$를 구한다.",
    "decisiveStep": "$a^2+b^2=16+25=41$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "일차항 계수 $a+1=5$와 상수항 $b-2=3$을 비교해 $a=4, b=5$를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q01",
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
            "term": "계수비교",
            "src": "solution",
            "quote": "$x$에 대한 항등식이므로 $a+1=5\\implies a=4$, $b-2=3\\implies b=5$",
            "evidenceType": "IMPLIED",
            "justification": "양변의 동류항 계수를 비교해 a, b를 구함"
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
            "quote": "상수 $a, b$에 대하여"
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
    "points": 4.0,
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
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "제곱식"
    ],
    "content": "다항식 $27x^3-54x^2+36x-8$을 인수분해하면 $(ax+b)^3$일 때, 상수 $a, b$에 대하여 $a-b$의 값은? (4.0점)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$27x^3-54x^2+36x-8=(3x)^3-3(3x)^2(2)+3(3x)(2)^2-2^3=(3x-2)^3$\n따라서 $a=3, b=-2$이므로 $a-b=3-(-2)=5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전세제곱식 인수분해 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 완전세제곱식 $(3x-2)^3$으로 인수분해해 부호에 유의하여 $a-b$를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$27x^3-54x^2+36x-8=(3x-2)^3$으로 인수분해해 $a=3, b=-2$를 얻는다.",
    "decisiveStep": "$a-b=3-(-2)=5$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "제곱식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$27x^3-54x^2+36x-8=(3x-2)^3$으로 인수분해해 $a=3, b=-2$를 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q02",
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
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하면 $(ax+b)^3$일 때"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $27x^3-54x^2+36x-8$"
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
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.1,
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
    "content": "세 다항식 $A=2x^2-xy+y^2$, $B=x^2+2xy-y^2$, $C=x^2-3xy+2y^2$에 대하여 $2A-(B+C)$를 계산한 식에서 $xy$의 계수와 $y^2$의 계수의 합은? (4.1점)",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "⑤",
    "solution": "$B+C=(x^2+2xy-y^2)+(x^2-3xy+2y^2)=2x^2-xy+y^2$\n$2A-(B+C)=2(2x^2-xy+y^2)-(2x^2-xy+y^2)=2x^2-xy+y^2$\n따라서 $xy$의 계수 $-1$과 $y^2$의 계수 $1$의 합은 $-1+1=0$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈·뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리 후 계수 합산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 다항식의 덧셈·뺄셈 식 $2A-(B+C)$를 계산한 뒤 두 항의 계수 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$B+C=2x^2-xy+y^2$을 먼저 구하고 $2A-(B+C)$를 동류항끼리 정리한다.",
    "decisiveStep": "$xy$의 계수 $-1$과 $y^2$의 계수 $1$의 합 $0$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$B+C=2x^2-xy+y^2$을 먼저 구하고 $2A-(B+C)$를 동류항끼리 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$xy$의 계수와 $y^2$의 계수의 합은?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=2x^2-xy+y^2$, $B=x^2+2xy-y^2$, $C=x^2-3xy+2y^2$"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$2A-(B+C)$를 계산한 식에서"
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
    "points": 4.2,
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
    "content": "다항식 $P(x)=x^6-15x^5+2x+k$를 $x+1$로 나누었을 때의 나머지가 $9$일 때, $P(x)$를 $x-1$로 나누었을 때의 나머지는? (단, $k$는 상수) (4.2점)",
    "choices": [
      "$-19$",
      "$-17$",
      "$-15$",
      "$-13$",
      "$-11$"
    ],
    "answer": "②",
    "solution": "나머지정리에 의하여 $P(-1)=1+15-2+k=14+k=9\\implies k=-5$\n따라서 $P(x)=x^6-15x^5+2x-5$이므로 $x-1$로 나눈 나머지는 $P(1)=1-15+2-5=-17$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고차식 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 두 번만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 상수항 $k$를 역산한 뒤 다른 일차식 $x-1$로 나눈 나머지를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(-1)=9$에서 $k=-5$를 구하고 $P(1)$을 계산한다.",
    "decisiveStep": "$P(1)=1-15+2-5=-17$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(-1)=9$에서 $k=-5$를 구하고 $P(1)$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q04",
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
            "quote": "나머지정리에 의하여 $P(-1)=1+15-2+k=14+k=9\\implies k=-5$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^6-15x^5+2x+k$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$k$는 상수"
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
    "content": "$-1 \\le x \\le 2$에서 이차함수 $y=x^2-4x+1$의 최댓값과 최솟값의 차는? (4.3점)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$y=x^2-4x+1=(x-2)^2-3$\n$-1\\le x\\le 2$에서 축 $x=2$가 오른쪽 끝점이므로 감소한다.\n$x=-1$일 때 최댓값은 $1+4+1=6$, $x=2$일 때 최솟값은 $-3$\n따라서 최댓값과 최솟값의 차는 $6-(-3)=9$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수 최대·최소 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "1",
          "-4",
          "1"
        ],
        "domain": [
          -1,
          2
        ],
        "viewport": [
          -2,
          3,
          -4,
          8
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            -1,
            2
          ]
        },
        "requiredPoints": [
          {
            "id": "A",
            "x": -1,
            "y": 6
          },
          {
            "id": "V",
            "x": 2,
            "y": -3
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "구간 [-1, 2]에서 x=-1일 때 최댓값 6, x=2일 때 최솟값 -3을 갖는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간 $[-1, 2]$의 끝점이 꼭짓점일 때 아래로 볼록한 이차함수의 최댓값과 최솟값의 차를 구한다.",
    "level": "중",
    "primaryMethod": "$y=(x-2)^2-3$으로 변형하여 $x=-1$에서 최댓값 $6$, $x=2$에서 최솟값 $-3$을 구한다.",
    "decisiveStep": "최댓값과 최솟값의 차 $6-(-3)=9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=(x-2)^2-3$으로 변형하여 $x=-1$에서 최댓값 $6$, $x=2$에서 최솟값 $-3$을 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 차는?"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 차는?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=x^2-4x+1=(x-2)^2-3$",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 좌표를 구하기 위해 완전제곱식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+1$"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$-1 \\le x \\le 2$에서"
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
    "points": 4.3,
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
      "다항식을 일차식으로 나누기"
    ],
    "content": "다음은 다항식 $4x^2-9x+7$을 $x-2$로 나누는 과정을 나타낸 것이다. 이때 상수 $a, b, c$에 대하여 $a+b+c$의 값은? (4.3점)<br><div class=\"question-table-wrap\"><table class=\"question-table\"><tr><td></td><td>$ax+c$</td></tr><tr><td>$x-2)$</td><td>$4x^2-9x+7$</td></tr><tr><td></td><td>$4x^2-8x$</td></tr><tr><td></td><td>$-x+7$</td></tr><tr><td></td><td>$-x+2$</td></tr><tr><td></td><td>$b$</td></tr></table></div>",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "②",
    "solution": "나눗셈 과정에서 $ax=4x\\implies a=4$, $c(x-2)=-x+2\\implies c=-1$, 나머지 $b=7-2=5$\n따라서 $a+b+c=4+5+(-1)=8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직접 나눗셈 표 빈칸 채우기 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 각 단계 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 직접 나눗셈 표에서 몫과 나머지의 미정계수 $a, b, c$를 모두 채워 합산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$4x^2-9x+7=(x-2)(4x-1)+5$로부터 $a=4, c=-1, b=5$를 읽는다.",
    "decisiveStep": "$a+b+c=4+5-1=8$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$4x^2-9x+7=(x-2)(4x-1)+5$로부터 $a=4, c=-1, b=5$를 읽는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q06",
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
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$x-2$로 나누는 과정을 나타낸 것이다."
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $4x^2-9x+7$"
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
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)$를 $x-1$로 나누었을 때의 나머지는 $5$, $x+2$로 나누었을 때의 나머지는 $-7$이다. $P(x)$를 $x^2+x-2$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(4)$의 값은? (4.4점)",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의하여 $P(1)=5$, $P(-2)=-7$\n$x^2+x-2=(x-1)(x+2)$이므로 나머지 $R(x)=ax+b$에 대하여\n$a+b=5$, $-2a+b=-7$\n두 식을 빼면 $3a=12\\implies a=4, b=1$\n따라서 $R(x)=4x+1$이므로 $R(4)=4(4)+1=17$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식으로 나눈 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식으로 나눈 나머지로 이차식 나눗셈의 일차식 나머지 $R(x)$를 구한 뒤 $R(4)$를 계산한다.",
    "level": "중",
    "primaryMethod": "$R(x)=ax+b$에 $x=1, -2$를 대입해 $a=4, b=1$을 구한다.",
    "decisiveStep": "$R(4)=4(4)+1=17$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$R(x)=ax+b$에 $x=1, -2$를 대입해 $a=4, b=1$을 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(4)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(1)=5$, $P(-2)=-7$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-1$로 나누었을 때의 나머지는 $5$"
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
    "content": "실수 $x, y$에 대하여 $x+y=5$, $x^2+y^2=13$일 때, $x^3+y^3$의 값은? (4.4점)",
    "choices": [
      "$25$",
      "$30$",
      "$35$",
      "$40$",
      "$45$"
    ],
    "answer": "③",
    "solution": "$2xy=(x+y)^2-(x^2+y^2)=25-13=12\\implies xy=6$\n따라서 $x^3+y^3=(x+y)^3-3xy(x+y)=5^3-3(6)(5)=125-90=35$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 다단계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+y$와 $x^2+y^2$에서 $xy$를 먼저 구한 뒤 세제곱의 합 $x^3+y^3$까지 구하는 다단계 곱셈공식 변형 문항이다.",
    "level": "중",
    "primaryMethod": "$2xy=(x+y)^2-(x^2+y^2)$으로 $xy=6$을 구해 $(x+y)^3-3xy(x+y)$에 대입한다.",
    "decisiveStep": "$5^3-3(6)(5)=35$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$2xy=(x+y)^2-(x^2+y^2)$으로 $xy=6$을 구해 $(x+y)^3-3xy(x+y)$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^3+y^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$2xy=(x+y)^2-(x^2+y^2)=25-13=12\\implies xy=6$",
            "evidenceType": "IMPLIED",
            "justification": "제곱합 공식으로 xy를 구한 뒤 세제곱 합 공식에 대입함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x, y$에 대하여 $x+y=5$, $x^2+y^2=13$일 때"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "행렬 > 행렬의 뜻",
    "tags": [
      "행렬",
      "행렬의 뜻",
      "행·열·성분"
    ],
    "content": "이차 정사각행렬 $A$의 $(i, j)$ 성분 $a_{ij}$가 $a_{ij}=\\begin{cases} 2i+j & (i=j) \\\\ i-2j & (i\\ne j) \\end{cases}$일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (4.5점)<br>&lt;보기&gt;<br>ㄱ. 제$1$행의 모든 성분의 합은 $0$이다.<br>ㄴ. 제$2$열의 모든 성분의 합은 $4$이다.<br>ㄷ. $a_{12}+a_{11}=a_{21}$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$a_{11}=2(1)+1=3$, $a_{12}=1-2(2)=-3$, $a_{21}=2-2(1)=0$, $a_{22}=2(2)+2=6$이므로 $A=\\begin{pmatrix} 3 & -3 \\\\ 0 & 6 \\end{pmatrix}$\nㄱ. 제$1$행의 모든 성분의 합은 $3+(-3)=0$ (참)\nㄴ. 제$2$열의 모든 성분의 합은 $-3+6=3\\ne 4$ (거짓)\nㄷ. $a_{12}+a_{11}=-3+3=0=a_{21}$ (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 성분 정의와 진위 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4개 성분 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "성분 정의식에 따라 이차 정사각행렬 $A$의 각 성분을 구하고 행·열·성분 관계 명제를 판별한다.",
    "level": "중",
    "primaryMethod": "$a_{11}=3, a_{12}=-3, a_{21}=0, a_{22}=6$을 구하여 ㄱ, ㄴ, ㄷ의 참·거짓을 확인한다.",
    "decisiveStep": "제$2$열의 합이 $3\\ne 4$이므로 ㄴ은 거짓이고 ㄱ, ㄷ만 옳음을 밝힌다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 뜻",
      "l4": "행·열·성분"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT",
      "why": "$a_{11}=3, a_{12}=-3, a_{21}=0, a_{22}=6$을 구하여 ㄱ, ㄴ, ㄷ의 참·거짓을 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "이차 정사각행렬 $A$의 $(i, j)$ 성분"
          }
        ],
        "method": [
          {
            "term": "성분",
            "src": "stem",
            "quote": "$(i, j)$ 성분 $a_{ij}$가"
          }
        ],
        "given": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "이차 정사각행렬 $A$의"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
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
    "content": "이차방정식 $x^2-2(k-1)x+k^2-17=0$이 서로 다른 두 실근을 갖도록 하는 양의 정수 $k$의 개수는? (4.5점)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "서로 다른 두 실근을 가지므로 $\\dfrac{D}{4}=(k-1)^2-(k^2-17)=-2k+18>0\\implies k<9$\n따라서 양의 정수 $k$는 $1, 2, \\dots, 8$의 $8$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 판별식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 서로 다른 두 실근을 가질 조건($D>0$)을 만족하는 양의 정수 $k$의 개수를 구한다.",
    "level": "중",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=(k-1)^2-(k^2-17)>0$을 풀어 $k<9$를 얻는다.",
    "decisiveStep": "$k<9$인 양의 정수 $k=1, 2, \\dots, 8$의 개수 $8$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "짝수 판별식 $\\frac{D}{4}=(k-1)^2-(k^2-17)>0$을 풀어 $k<9$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "양의 정수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D}{4}=(k-1)^2-(k^2-17)=-2k+18>0\\implies k<9$",
            "evidenceType": "IMPLIED",
            "justification": "서로 다른 두 실근 조건으로 판별식>0을 세움"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2(k-1)x+k^2-17=0$"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 갖도록"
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
    "points": 4.5,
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
    "content": "실수 $a, b$에 대하여 등식 $\\dfrac{1}{i}+\\dfrac{2}{i^2}+\\dfrac{3}{i^3}+\\dfrac{4}{i^4}+\\dfrac{5}{i^5}=a+bi$가 성립할 때, $a+b$의 값은? (단, $i=\\sqrt{-1}$) (4.5점)",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{1}{i}=-i$, $\\dfrac{2}{i^2}=-2$, $\\dfrac{3}{i^3}=3i$, $\\dfrac{4}{i^4}=4$, $\\dfrac{5}{i^5}=-5i$\n모두 더하면 $(-2+4)+(-1+3-5)i=2-3i=a+bi$\n따라서 $a=2, b=-3$이므로 $a+b=-1$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 역수 거듭제곱 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱 주기 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수단위 역수 거듭제곱을 $4$주기성으로 정리해 $a+bi$ 꼴로 나타낸 뒤 $a+b$를 구한다.",
    "level": "중",
    "primaryMethod": "$\\frac{1}{i}=-i, \\frac{1}{i^2}=-1, \\frac{1}{i^3}=i, \\frac{1}{i^4}=1, \\frac{1}{i^5}=-i$를 대입해 정리한다.",
    "decisiveStep": "$2-3i$에서 $a=2, b=-3$을 구해 $a+b=-1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$\\frac{1}{i}=-i, \\frac{1}{i^2}=-1, \\frac{1}{i^3}=i, \\frac{1}{i^4}=1, \\frac{1}{i^5}=-i$를 대입해 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$\\dfrac{1}{i}=-i$, $\\dfrac{2}{i^2}=-2$, $\\dfrac{3}{i^3}=3i$, $\\dfrac{4}{i^4}=4$, $\\dfrac{5}{i^5}=-5i$",
            "evidenceType": "IMPLIED",
            "justification": "i의 거듭제곱 주기를 이용해 각 분수항을 정리함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "=a+bi$가 성립할 때"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a, b$에 대하여"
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
    "points": 4.5,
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
      "켤레복소수"
    ],
    "content": "복소수 $z=\\dfrac{2-i}{1+i}$에 대하여 $z\\overline{z}+(z+\\overline{z})$의 값은? (단, $\\overline{z}$는 $z$의 켤레복소수이고, $i=\\sqrt{-1}$이다.) (4.5점)",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "⑤",
    "solution": "$z=\\dfrac{(2-i)(1-i)}{(1+i)(1-i)}=\\dfrac{1-3i}{2}$이므로 $\\overline{z}=\\dfrac{1+3i}{2}$\n$z+\\overline{z}=1$, $z\\overline{z}=\\left(\\dfrac{1}{2}\\right)^2+\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{10}{4}=\\dfrac{5}{2}$\n따라서 $z\\overline{z}+(z+\\overline{z})=\\dfrac{5}{2}+1=\\dfrac{7}{2}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수의 합과 곱 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화 후 합·곱 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 나눗셈 후 켤레복소수와의 합 $z+\\overline{z}$와 곱 $z\\overline{z}$를 함께 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z=\\frac{1-3i}{2}$로 정리한 뒤 $z+\\overline{z}=1$과 $z\\overline{z}=\\frac{5}{2}$를 더한다.",
    "decisiveStep": "$1+\\frac{5}{2}=\\frac{7}{2}$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z=\\frac{1-3i}{2}$로 정리한 뒤 $z+\\overline{z}=1$과 $z\\overline{z}=\\frac{5}{2}$를 더한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$z\\overline{z}+(z+\\overline{z})$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{z}$는 $z$의 켤레복소수이고"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{2-i}{1+i}$에 대하여"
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
    "points": 4.6,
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
    "content": "다항식 $(x-3)(x-2)(x+1)(x+4)$를 전개한 식에서 $x^3$의 계수를 $a$, $x^2$의 계수를 $b$라 할 때, $a+b$의 값은? (4.6점)",
    "choices": [
      "$-21$",
      "$-19$",
      "$-17$",
      "$-15$",
      "$-13$"
    ],
    "answer": "④",
    "solution": "$(x-3)(x+4)=x^2+x-12$, $(x-2)(x+1)=x^2-x-2$\n$(x^2+x-12)(x^2-x-2)$의 전개식에서\n$x^3$의 계수 $a=-1+1=0$\n$x^2$의 계수 $b=-2-1-12=-15$\n따라서 $a+b=0+(-15)=-15$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차 다항식 전개 계수 추출 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부분 전개 후 계수 합산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱을 상수항의 합이 같아지도록 짝지어 전개한 뒤 $x^3$과 $x^2$의 계수 합을 구한다.",
    "level": "중",
    "primaryMethod": "$(x-3)(x+4)=x^2+x-12$와 $(x-2)(x+1)=x^2-x-2$로 짝지어 $x^3, x^2$의 계수를 추출한다.",
    "decisiveStep": "$a=0, b=-15$로부터 $a+b=-15$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$(x-3)(x+4)=x^2+x-12$와 $(x-2)(x+1)=x^2-x-2$로 짝지어 $x^3, x^2$의 계수를 추출한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "stem",
            "quote": "전개한 식에서"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x-3)(x-2)(x+1)(x+4)$"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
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
    "content": "이차방정식 $x^2-5x+2=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\dfrac{\\alpha+1}{2}, \\dfrac{\\beta+1}{2}$을 두 근으로 하는 이차방정식 $x^2+ax+b=0$에 대하여 $a+b$의 값은? (단, $a, b$는 상수) (4.6점)",
    "choices": [
      "$-3$",
      "$-\\dfrac{5}{2}$",
      "$-2$",
      "$-\\dfrac{3}{2}$",
      "$-1$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=2$\n두 근의 합은 $\\dfrac{\\alpha+1}{2}+\\dfrac{\\beta+1}{2}=\\dfrac{\\alpha+\\beta+2}{2}=\\dfrac{7}{2}\\implies a=-\\dfrac{7}{2}$\n두 근의 곱은 $\\dfrac{\\alpha+1}{2}\\cdot\\dfrac{\\beta+1}{2}=\\dfrac{\\alpha\\beta+(\\alpha+\\beta)+1}{4}=\\dfrac{2+5+1}{4}=2\\implies b=2$\n따라서 $a+b=-\\dfrac{7}{2}+2=-\\dfrac{3}{2}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 이차방정식 구성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합·곱 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계를 이용해 일차변환된 두 근을 갖는 이차방정식의 계수 합 $a+b$를 구한다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=5, \\alpha\\beta=2$에서 새로운 두 근의 합 $\\frac{7}{2}$과 곱 $2$를 구한다.",
    "decisiveStep": "$a=-\\frac{7}{2}, b=2$로부터 $a+b=-\\frac{3}{2}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha+\\beta=5, \\alpha\\beta=2$에서 새로운 두 근의 합 $\\frac{7}{2}$과 곱 $2$를 구한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=2$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-5x+2=0$의 두 근"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "$x^2-3x+1=0$일 때, $x^4-3x^3+2x^2-3x+8$의 값은? (4.7점)",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$x^4-3x^3+2x^2-3x+8=x^2(x^2-3x+1)+(x^2-3x+1)+7=(x^2+1)(x^2-3x+1)+7$\n$x^2-3x+1=0$이므로 구하는 값은 $7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 차수 낮추기 및 대입 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 묶기 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건식 $x^2-3x+1=0$을 이용해 사차다항식을 $(x^2+1)(x^2-3x+1)+7$ 꼴로 변형해 값을 구한다.",
    "level": "중",
    "primaryMethod": "주어진 사차식을 $x^2-3x+1$로 나누어 몫이 $x^2+1$, 나머지가 $7$임을 확인한다.",
    "decisiveStep": "$x^2-3x+1=0$을 대입해 식의 값 $7$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "주어진 사차식을 $x^2-3x+1$로 나누어 몫이 $x^2+1$, 나머지가 $7$임을 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^4-3x^3+2x^2-3x+8$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "solution",
            "quote": "$x^4-3x^3+2x^2-3x+8=x^2(x^2-3x+1)+(x^2-3x+1)+7=(x^2+1)(x^2-3x+1)+7$",
            "evidenceType": "IMPLIED",
            "justification": "조건식 x^2-3x+1으로 묶어 나머지만 남김"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x^2-3x+1=0$일 때"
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
    "points": 4.7,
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
    "content": "$x>2$인 실수 $x$에 대하여 세 모서리의 길이가 각각 $x-2$, $x+1$, $x+4$인 직육면체의 겉넓이를 $S$라 할 때, $S$의 값이 될 수 없는 가장 큰 자연수는? (4.7점)",
    "choices": [
      "$28$",
      "$30$",
      "$32$",
      "$34$",
      "$36$"
    ],
    "answer": "⑤",
    "solution": "$S=2\\{(x-2)(x+1)+(x+1)(x+4)+(x+4)(x-2)\\}=2(3x^2+6x-6)=6(x+1)^2-18$\n$x>2$에서 $S$는 $x$의 값이 커질수록 증가하므로 $S>6(2+1)^2-18=36$이다.\n따라서 $S$는 $36$보다 큰 모든 실수 값을 가질 수 있으므로 $S$의 값이 될 수 없는 가장 큰 자연수는 $36$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직육면체 겉넓이 이차함수 치역 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단조증가 구간 경계값 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x>2$에서 직육면체의 겉넓이 $S$를 이차함수로 나타낸 뒤 정의역 하한에 따른 치역 경계 자연수를 구한다.",
    "level": "상",
    "primaryMethod": "$S=2\\{(x-2)(x+1)+(x+1)(x+4)+(x+4)(x-2)\\}=6x^2+12x-12$가 $x>2$에서 증가함을 이용한다.",
    "decisiveStep": "$x>2$에서 $S>36$이므로 $S$가 될 수 없는 가장 큰 자연수 $36$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$S=2\\{(x-2)(x+1)+(x+1)(x+4)+(x+4)(x-2)\\}=6x^2+12x-12$가 $x>2$에서 증가함을 이용한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_NATURAL_NUMBER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$S$의 값이 될 수 없는 가장 큰 자연수는?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$S=2\\{(x-2)(x+1)+(x+1)(x+4)+(x+4)(x-2)\\}=2(3x^2+6x-6)=6(x+1)^2-18$",
            "evidenceType": "IMPLIED",
            "justification": "겉넓이 이차식을 완전제곱식으로 정리해 치역을 구함"
          }
        ],
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "직육면체의 겉넓이를 $S$라 할 때"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$x>2$인 실수 $x$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고1_유사2/q16-solution.svg",
    "solutionImageCaption": "겉넓이는 x=2일 때의 경계 높이 36을 제외하고 그보다 커진다."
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "행렬 > 행렬의 뜻",
    "tags": [
      "행렬",
      "행렬의 뜻",
      "같은 행렬"
    ],
    "content": "소수 $p$와 $40$ 이하의 자연수 $x, y$에 대하여 두 행렬 $A=\\begin{pmatrix} xy-p & 0 \\\\ 0 & x-y \\end{pmatrix}$, $B=\\begin{pmatrix} x+y-1 & 0 \\\\ 0 & p-1 \\end{pmatrix}$이 $A=B$일 때, 가능한 소수 $p$의 최댓값과 최솟값의 합은? (4.8점)",
    "choices": [
      "$37$",
      "$39$",
      "$41$",
      "$43$",
      "$45$"
    ],
    "answer": "②",
    "solution": "두 행렬이 서로 같으므로 $xy-p=x+y-1$, $x-y=p-1$\n$p=x-y+1$을 첫 번째 식에 대입하면 $xy-(x-y+1)=x+y-1\\implies x(y-2)=0$\n$x$는 자연수이므로 $y=2$이고, $p=x-1$이다.\n$1\\le x\\le 40$이므로 $0\\le p\\le 39$인 소수 $p$의 최솟값은 $2$ ($x=3$), 최댓값은 $37$ ($x=38$)이다.\n따라서 최댓값과 최솟값의 합은 $37+2=39$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 행렬의 상등과 정수 부정방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성분 등치 연립과 소수 판별만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 행렬이 서로 같을 조건을 연립해 $x, y$와 소수 $p$의 관계식 $p=x-1$을 도출한 뒤 소수 $p$의 최댓값과 최솟값을 구한다.",
    "level": "상",
    "primaryMethod": "$xy-p=x+y-1$과 $p=x-y+1$을 연립해 $x(y-2)=0$에서 $y=2, p=x-1$을 얻는다.",
    "decisiveStep": "$1\\le x\\le 40$에서 가능한 소수 $p$의 최솟값 $2$와 최댓값 $37$의 합 $39$를 구한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 뜻",
      "l4": "같은 행렬"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_EQUALITY",
      "why": "$xy-p=x+y-1$과 $p=x-y+1$을 연립해 $x(y-2)=0$에서 $y=2, p=x-1$을 얻는다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "가능한 소수 $p$의 최댓값과 최솟값의 합은?"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "가능한 소수 $p$의 최댓값과 최솟값의 합은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$xy-(x-y+1)=x+y-1\\implies x(y-2)=0$",
            "evidenceType": "IMPLIED",
            "justification": "두 성분 방정식을 연립해 x(y-2)=0으로 인수분해함"
          }
        ],
        "given": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "두 행렬 $A=\\begin{pmatrix} xy-p & 0 \\\\ 0 & x-y \\end{pmatrix}$"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$40$ 이하의 자연수 $x, y$에 대하여"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "합과 차"
    ],
    "content": "모든 실수 $x$에 대하여 최고차항의 계수가 $1$인 두 이차다항식 $P(x), Q(x)$가 다음 조건을 만족시킨다.<div class=\"question-table-wrap\"><table class=\"question-table\"><tr><td style=\"text-align:left;\">(가) $P(x)-Q(x)=2$</td></tr><tr><td style=\"text-align:left;\">(나) $28-Q(x)$는 $x+2$로 나누어떨어진다.</td></tr><tr><td style=\"text-align:left;\">(다) $P(x)Q(x)=0$의 근은 연속하는 네 자연수이다.</td></tr></table></div>다항식 $P(x)Q(x)+k$가 실수 $a, b$에 대하여 $(x^2+ax+b)^2$으로 인수분해될 때, 상수 $k, a, b$에 대하여 $k+a+b$의 값은? (4.9점)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "연속하는 네 자연수를 $n, n+1, n+2, n+3$이라 하면 조건 (가)에서 $P(x)-Q(x)=2$이므로\n$Q(x)=(x-n)(x-n-3)$, $P(x)=(x-n-1)(x-n-2)$이다.\n조건 (나)에서 $Q(-2)=28$이므로 $(-2-n)(-5-n)=(n+2)(n+5)=28\\implies n^2+7n-18=(n+9)(n-2)=0$\n$n$은 자연수이므로 $n=2$이고, $Q(x)=x^2-7x+10$, $P(x)=x^2-7x+12$이다.\n$P(x)Q(x)+k=(x^2-7x+10)(x^2-7x+12)+k=(x^2-7x+11)^2-1+k$\n완전제곱식이 되려면 $k=1$, $a=-7, b=11$이므로 $k+a+b=1+(-7)+11=5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 자연수 근과 다항식 완전제곱 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 완전제곱 변형만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속하는 네 자연수를 근으로 갖는 두 이차다항식 $P(x), Q(x)$를 결정하고 $P(x)Q(x)+k$가 완전제곱식이 되는 조건을 구한다.",
    "level": "상",
    "primaryMethod": "$P(x)-Q(x)=2$로부터 $Q(x)=(x-n)(x-n-3), P(x)=(x-n-1)(x-n-2)$를 세우고 $Q(-2)=28$에서 $n=2$를 구한다.",
    "decisiveStep": "$(x^2-7x+10)(x^2-7x+12)+k=(x^2-7x+11)^2$에서 $k=1, a=-7, b=11$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "합과 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$P(x)-Q(x)=2$로부터 $Q(x)=(x-n)(x-n-3), P(x)=(x-n-1)(x-n-2)$를 세우고 $Q(-2)=28$에서 $n=2$를 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_NATURAL_NUMBER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$k+a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "$(x^2+ax+b)^2$으로 인수분해될 때"
          },
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "조건 (나)에서 $Q(-2)=28$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x+2로 나누어떨어진다는 조건을 Q(-2)=28로 해석함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 두 이차다항식 $P(x), Q(x)$가"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "연속하는 네 자연수이다."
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
    "points": 6.0,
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
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "[서술형 1] $x$에 대한 이차방정식 $x^2-2(k-2)x+k^2-(a+1)k+b+2=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, 상수 $a, b$에 대하여 다항식 $x^3-2x^2+ax-b$를 복소수 범위에서 인수분해하고 그 풀이 과정을 서술하시오. (6.0점)",
    "choices": [],
    "answer": "$a=3, b=2$, $(x-1)\\left(x-\\dfrac{1+\\sqrt{7}i}{2}\\right)\\left(x-\\dfrac{1-\\sqrt{7}i}{2}\\right)$",
    "solution": "항상 중근을 가지므로 판별식 $\\dfrac{D}{4}=(k-2)^2-\\{k^2-(a+1)k+b+2\\}=(a-3)k+(2-b)=0$\n실수 $k$의 값에 관계없이 성립해야 하므로 $a-3=0, 2-b=0\\implies a=3, b=2$\n따라서 $P(x)=x^3-2x^2+3x-2$에서 $P(1)=1-2+3-2=0$이므로 조립제법을 이용하면 $P(x)=(x-1)(x^2-x+2)$\n$x^2-x+2=0$의 근은 $x=\\dfrac{1\\pm\\sqrt{7}i}{2}$이므로 복소수 범위에서 인수분해하면\n$(x-1)\\left(x-\\dfrac{1+\\sqrt{7}i}{2}\\right)\\left(x-\\dfrac{1-\\sqrt{7}i}{2}\\right)$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중근 항등식과 복소수 범위 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 비교와 근의 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항상 중근 조건으로 $a, b$를 구한 뒤 삼차다항식을 조립제법과 근의 공식을 이용해 복소수 범위에서 인수분해한다.",
    "level": "상",
    "primaryMethod": "$\\frac{D}{4}=(a-3)k+(2-b)=0$에서 $a=3, b=2$를 구하고 $x^3-2x^2+3x-2$를 $(x-1)$로 나눈 뒤 허근을 구한다.",
    "decisiveStep": "$x^2-x+2=0$의 두 허근 $\\frac{1\\pm\\sqrt{7}i}{2}$를 구해 일차식의 곱으로 인수분해한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$\\frac{D}{4}=(a-3)k+(2-b)=0$에서 $a=3, b=2$를 구하고 $x^3-2x^2+3x-2$를 $(x-1)$로 나눈 뒤 허근을 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "복소수 범위에서 인수분해하고"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(k-2)^2-\\{k^2-(a+1)k+b+2\\}=(a-3)k+(2-b)=0$",
            "evidenceType": "NAMED"
          },
          {
            "term": "근의공식",
            "src": "solution",
            "quote": "$x^2-x+2=0$의 근은 $x=\\dfrac{1\\pm\\sqrt{7}i}{2}$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차식 인수의 허근을 근의 공식으로 구해 인수분해함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2(k-2)x+k^2-(a+1)k+b+2=0$"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "항상 중근을 가질 때"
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
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "[서술형 2] 아래의 그림과 같이 반지름의 길이가 $8$인 원 $O$의 지름 $AB$와 현 $CD$가 만나는 점 $P$에 대하여 $\\overline{CP}=7, \\overline{DP}=4$이다. 선분 $AP$와 선분 $BP$의 길이를 두 근으로 하고, $x^2$의 계수가 $1$인 이차방정식을 구하고 그 풀이 과정을 서술하시오. (6.0점)",
    "choices": [],
    "answer": "$x^2-16x+28=0$",
    "solution": "원 $O$의 반지름의 길이가 $8$이므로 지름의 길이 $\\overline{AP}+\\overline{BP}=\\overline{AB}=16$\n두 현 $AB, CD$가 점 $P$에서 만나므로 $\\triangle APC \\sim \\triangle DPB$ (원주각에 의한 $AA$ 닮음)에 의하여\n$\\overline{AP}:\\overline{DP}=\\overline{CP}:\\overline{BP}\\implies \\overline{AP}\\cdot\\overline{BP}=\\overline{CP}\\cdot\\overline{DP}=7\\times 4=28$\n따라서 $\\overline{AP}, \\overline{BP}$를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은 $x^2-16x+28=0$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "spec": "반지름이 8인 원 O 위에 지름 AB와 지름과 점 P에서 교차하는 현 CD를 그리고, CP=7, DP=4 라벨을 표시한다(면 채움 없음)."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "spec": "발문 도형에 현 AC와 BD를 잇는 보조선을 추가하여 삼각형 APC와 DPB의 AA 닮음(동일 원주각 표시)을 나타낸다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 지름과 현이 만나는 기하 성질($\\overline{AP}\\cdot\\overline{BP}=\\overline{CP}\\cdot\\overline{DP}$)을 이용해 두 선분 길이를 근으로 갖는 이차방정식을 세운다.",
    "level": "상",
    "primaryMethod": "$\\overline{AP}+\\overline{BP}=16$과 삼각형 닮음에서 얻은 $\\overline{AP}\\cdot\\overline{BP}=28$을 이차방정식 계수로 연결한다.",
    "decisiveStep": "두 근의 합 $16$, 곱 $28$로부터 $x^2-16x+28=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\overline{AP}+\\overline{BP}=16$과 삼각형 닮음에서 얻은 $\\overline{AP}\\cdot\\overline{BP}=28$을 이차방정식 계수로 연결한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x^2$의 계수가 $1$인 이차방정식을 구하고"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "$\\overline{AP}, \\overline{BP}$를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은 $x^2-16x+28=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 근의 합과 곱으로 이차방정식을 구성함"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "반지름의 길이가 $8$인 원 $O$의 지름 $AB$와 현 $CD$"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/25_순천여고_1학기_중간_고1_유사2/q20-problem.svg",
    "imageAlt": "반지름은 8이다. 지름 AB와 현 CD의 교점은 P이고, 현의 두 부분 CP와 DP에 7과 4가 표시되어 있다. AP와 BP의 길이는 표시하지 않는다.",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고1_유사2/q20-solution.svg",
    "solutionImageCaption": "같은 원주각과 P의 맞꼭지각으로 두 삼각형이 닮는다. AP와 BP의 합은 지름이다."
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 8.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "[서술형 3] $0 \\le x \\le 3$에서 함수 $y=(x^2-2x+4)^2-2a(x^2-2x+4)+a^2+3$의 최솟값이 $7$일 때, 모든 실수 $a$의 값을 구하는 풀이 과정을 서술하시오. (8.0점)",
    "choices": [],
    "answer": "$1, 9$",
    "solution": "$t=x^2-2x+4=(x-1)^2+3$이라 하면 $0\\le x\\le 3$에서 $x=1$일 때 최솟값 $3$, $x=3$일 때 최댓값 $7$이므로 $3\\le t\\le 7$이다.\n주어진 함수는 $y=t^2-2at+a^2+3=(t-a)^2+3$이다.\n(i) $a<3$일 때: $t=3$에서 최솟값 $(3-a)^2+3=7\\implies (3-a)^2=4\\implies 3-a=2\\implies a=1$ ($a<3$ 성립)\n(ii) $3\\le a\\le 7$일 때: 최솟값은 $3\\ne 7$이므로 모순이다.\n(iii) $a>7$일 때: $t=7$에서 최솟값 $(7-a)^2+3=7\\implies (a-7)^2=4\\implies a-7=2\\implies a=9$ ($a>7$ 성립)\n따라서 모든 실수 $a$의 값은 $1, 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환 이차함수 최대·최소 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "1",
          "-2",
          "4"
        ],
        "domain": [
          0,
          3
        ],
        "viewport": [
          -1,
          4,
          1,
          9
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            0,
            3
          ]
        },
        "requiredPoints": [
          {
            "id": "V",
            "x": 1,
            "y": 3
          },
          {
            "id": "A",
            "x": 0,
            "y": 4
          },
          {
            "id": "B",
            "x": 3,
            "y": 7
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "0<=x<=3에서 치환 변수 t=x^2-2x+4의 범위는 [3, 7]이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차함수를 이차식 치환 $t=x^2-2x+4$로 이차함수로 바꾼 뒤 치환 범위 $[3, 7]$과 동적 축 $t=a$의 위치 관계를 분류해 $a$를 구한다.",
    "level": "상",
    "primaryMethod": "$0\\le x\\le 3$에서 $t=(x-1)^2+3$의 범위 $3\\le t\\le 7$을 먼저 구하고 $y=(t-a)^2+3$의 최솟값 $7$ 조건을 푼다.",
    "decisiveStep": "$a<3$일 때 $a=1$, $a>7$일 때 $a=9$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$0\\le x\\le 3$에서 $t=(x-1)^2+3$의 범위 $3\\le t\\le 7$을 먼저 구하고 $y=(t-a)^2+3$의 최솟값 $7$ 조건을 푼다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_순천여고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $a$의 값을 구하는 풀이 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=x^2-2x+4=(x-1)^2+3$이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통 이차식을 t로 치환하고 t의 범위를 구함"
          }
        ],
        "given": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $7$일 때"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$0 \\le x \\le 3$에서"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_중간_고1_유사2/q21-solution.svg",
    "solutionImageCaption": "첫 그림은 치환 변수 t의 범위, 둘째 그림은 a에 따라 달라지는 최솟값이다. 최솟값 그래프는 양쪽에서만 높이 7을 지난다."
  }
];
