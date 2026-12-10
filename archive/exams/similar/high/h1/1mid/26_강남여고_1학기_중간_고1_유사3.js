window.examTitle = "26_강남여고_1학기_중간_고1_유사3";
window.examDisplayTitle = "26_강남여고_1학기_중간_고1_유사2";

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
    "content": "두 다항식 $A=x^2+2xy-3y^2$, $X=-4x^2+xy-3y^2$에 대하여 $2A-X=3B$를 만족시키는 다항식 $B$를 $ax^2+bxy+cy^2$라 하자. $a+2b-c$의 값은? (단, $a,b,c$는 상수) (3.8점)",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$3B=2A-X$이므로\n$3B=2(x^2+2xy-3y^2)-(-4x^2+xy-3y^2)$\n$=2x^2+4xy-6y^2+4x^2-xy+3y^2$\n$=6x^2+3xy-3y^2$\n양변을 $3$으로 나누면\n$B=2x^2+xy-y^2$\n따라서 $a=2$, $b=1$, $c=-1$이므로\n$a+2b-c=2+2(1)-(-1)=5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 사칙연산으로만 풀리는 순수 식 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결되어 별도 시각 자료가 불필요하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 실수배와 뺄셈을 전개해 동류항 계수를 비교하는 기본 연산 문항이다.",
    "level": "중",
    "primaryMethod": "$3B=2A-X$로 다항식 $B$를 정리한 뒤 동류항의 계수를 비교한다.",
    "decisiveStep": "$2A-X=6x^2+3xy-3y^2$에서 $3$으로 나누어 $B$의 각 계수를 구한다.",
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
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q1",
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
            "term": "다항식",
            "src": "solution",
            "quote": "양변을 $3$으로 나누면",
            "evidenceType": "NAMED"
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "따라서 $a=2$, $b=1$, $c=-1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "정리한 다항식 B와 ax²+bxy+cy²의 계수를 비교하여 a, b, c를 결정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=x^2+2xy-3y^2$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$3B=2A-X$로 다항식 $B$를 정리한 뒤 동류항의 계수를 비교한다."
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
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "객관식",
      "복소수",
      "CONFIRMATION"
    ],
    "content": "복소수 $z=(x^2+2x-3)+(x^2-1)i$에 대하여 $z^2$이 음의 실수가 되도록 하는 실수 $x$의 값은? (단, $i=\\sqrt{-1}$) (3.8점)",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$z^2$이 음의 실수이려면 $z$는 순허수이어야 한다.\n따라서 실수부분은 $0$이고 허수부분은 $0$이 아니어야 하므로\n$x^2+2x-3=0$이고 $x^2-1\\neq 0$\n$(x+3)(x-1)=0$에서 $x=-3$ 또는 $x=1$\n이때 $x=1$이면 $x^2-1=0$이므로 제외한다.\n따라서 $x=-3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 성질과 이차방정식 풀이로만 구성된 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분과 허수부분의 조건 판별만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2<0$이 순허수 조건과 동치임을 해석하고 허수부분이 $0$이 아닌 근을 가려내야 한다.",
    "level": "중",
    "primaryMethod": "$z^2$이 음의 실수일 조건인 실수부분 $0$, 허수부분 $\\neq 0$을 연립한다.",
    "decisiveStep": "$x^2+2x-3=0$의 두 근 $1, -3$ 중 $x^2-1\\neq 0$을 만족시키는 $x=-3$을 선택한다.",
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
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q2",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$의 값은?"
          }
        ],
        "method": [
          {
            "term": "순허수",
            "src": "solution",
            "quote": "$z$는 순허수이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(x^2+2x-3)+(x^2-1)i$"
          }
        ],
        "condition": [
          {
            "term": "음수",
            "src": "stem",
            "quote": "$z^2$이 음의 실수가 되도록"
          }
        ]
      },
      "reasons": {
        "method": "$z^2$이 음의 실수일 조건인 실수부분 $0$, 허수부분 $\\neq 0$을 연립한다."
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
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "객관식",
      "인수분해",
      "CONFIRMATION"
    ],
    "content": "다항식 $(x^2+3x-1)(x^2+3x-3)-3$의 인수가 아닌 것은? (3.8점)",
    "choices": [
      "$x$",
      "$x-1$",
      "$x-3$",
      "$x+3$",
      "$x+4$"
    ],
    "answer": "③",
    "solution": "$x^2+3x=t$로 놓으면\n$(\\text{주어진 식})=(t-1)(t-3)-3$\n$=t^2-4t+3-3=t(t-4)$\n$t=x^2+3x$를 대입하면\n$(x^2+3x)(x^2+3x-4)=x(x+3)(x-1)(x+4)$\n따라서 인수가 아닌 것은 ③ $x-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용한 다항식 인수분해 문항으로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 변형 단계만으로 풀이가 명료하여 그림이 불필요하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분 $x^2+3x$를 치환해 상수항을 정리한 뒤 두 이차식을 다시 일차식으로 분해해야 한다.",
    "level": "중",
    "primaryMethod": "$x^2+3x=t$로 치환하여 $t(t-4)$로 인수분해한 뒤 다시 인수분해한다.",
    "decisiveStep": "$(x^2+3x)(x^2+3x-4)=x(x+3)(x-1)(x+4)$로 완전 인수분해한다.",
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
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q3",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "인수가 아닌 것은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x^2+3x=t$로 놓으면",
            "evidenceType": "NAMED"
          },
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "x(x+3)(x-1)(x+4)$",
            "evidenceType": "IMPLIED",
            "justification": "t에 대한 식을 정리한 뒤 각 이차식을 일차식의 곱으로 분해함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x^2+3x-1)(x^2+3x-3)-3$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$x^2+3x=t$로 치환하여 $t(t-4)$로 인수분해한 뒤 다시 인수분해한다."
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
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리",
    "tags": [
      "객관식",
      "항등식과 나머지정리",
      "CONFIRMATION"
    ],
    "content": "다항식 $P(x)=x^3+ax^2-2x+b$가 $x-1$로 나누어떨어지고, $x+2$로 나누었을 때의 나머지가 $6$일 때, $a-b$의 값은? (단, $a,b$는 상수) (3.8점)",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여\n$P(1)=1+a-2+b=0$이므로 $a+b=1$  $\\cdots\\text{①}$\n$P(-2)=-8+4a+4+b=6$이므로 $4a+b=10$  $\\cdots\\text{②}$\n②$-\\text{①}$을 하면 $3a=9$이므로 $a=3$\n①에 대입하면 $b=-2$\n따라서 $a-b=3-(-2)=5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 연립일차방정식 풀이로만 이루어진 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입과 연립 계산만으로 완결되어 그림이 불필요하다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리를 두 번 적용해 $a, b$의 연립일차방정식을 세우는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$P(1)=0$과 $P(-2)=6$을 나머지정리로 세워 $a, b$를 연립한다.",
    "decisiveStep": "$a+b=1$과 $4a+b=10$을 연립하여 $a=3, b=-2$를 구한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q4",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$a-b$의 값은?"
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
            "quote": "다항식 $P(x)=x^3+ax^2-2x+b$"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $6$일 때"
          }
        ]
      },
      "reasons": {
        "method": "$P(1)=0$과 $P(-2)=6$을 나머지정리로 세워 $a, b$를 연립한다."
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
    "points": 3.8,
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
    "content": "이차함수 $y=x^2-2kx+k^2-4k+1$의 그래프와 직선 $y=2x-7$이 서로 다른 두 점에서 만나도록 하는 정수 $k$의 최솟값은? (3.8점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "이차함수와 직선의 방정식을 연립하면\n$x^2-2kx+k^2-4k+1=2x-7$\n$x^2-2(k+1)x+k^2-4k+8=0$\n서로 다른 두 점에서 만나므로 판별식 $D>0$이어야 한다.\n$\\frac{D}{4}=(k+1)^2-(k^2-4k+8)=6k-7>0$\n$k>\\frac{7}{6}$\n따라서 정수 $k$의 최솟값은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 $k$에 따른 교점 조건을 묻는 대수 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "4",
          "-6",
          "1"
        ],
        "domain": [
          -1,
          7
        ],
        "viewport": [
          -1,
          7,
          -6,
          6
        ],
        "requiredPoints": [
          {
            "id": "V",
            "x": 3,
            "y": -5
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "k=2일 때 차의 이차식 y=x^2-6x+4의 그래프가 x축과 서로 다른 두 점에서 만난다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 교점 개수를 연립방정식의 판별식 $D>0$으로 전환해 정수 최솟값을 구한다.",
    "level": "중",
    "primaryMethod": "$x^2-2kx+k^2-4k+1=2x-7$의 판별식 $D/4>0$을 푼다.",
    "decisiveStep": "$D/4=(k+1)^2-(k^2-4k+8)=6k-7>0$에서 $k>\\frac{7}{6}$을 얻는다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q5",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D>0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2kx+k^2-4k+1$"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x-7$"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 두 점에서 만나도록"
          }
        ]
      },
      "reasons": {
        "method": "$x^2-2kx+k^2-4k+1=2x-7$의 판별식 $D/4>0$을 푼다."
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고1_유사3/q05-solution.svg",
    "solutionImageAlt": "k=2일 때 두 식을 빼 얻은 이차식의 그래프이다. x축과 서로 다른 두 점에서 만난다.",
    "solutionImageCaption": "k=2일 때 차의 이차식 y=x^2-6x+4의 그래프가 x축과 서로 다른 두 점에서 만난다."
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "category": "복소수",
    "tags": [
      "객관식",
      "복소수",
      "CONFIRMATION"
    ],
    "content": "두 실수 $a$, $b$가 $\\dfrac{a+bi}{1-i}+(2+i)(1-2i)=5+3i$를 만족시킬 때, $a+b$의 값은? (단, $i=\\sqrt{-1}$) (4점)",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "$(2+i)(1-2i)=2-4i+i-2i^2=4-3i$이므로\n$\\frac{a+bi}{1-i}=(5+3i)-(4-3i)=1+6i$\n양변에 $1-i$를 곱하면\n$a+bi=(1+6i)(1-i)=1-i+6i-6i^2=7+5i$\n$a,b$는 실수이므로 $a=7$, $b=5$\n따라서 $a+b=12$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 사칙연산과 상등 조건으로 풀리는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 정리만으로 풀이가 완결되어 그림이 불필요하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 등식에서 켤레를 이용한 나눗셈 대신 양변에 $(1-i)$를 곱해 미지수를 역산한다.",
    "level": "중",
    "primaryMethod": "주어진 식을 정리해 $\\frac{a+bi}{1-i}=1+6i$를 얻은 뒤 양변에 $1-i$를 곱한다.",
    "decisiveStep": "$(a+bi)=(1+6i)(1-i)=7+5i$로 실수 $a, b$를 구한다.",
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
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q6",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a$, $b$"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "a+bi=(1+6i)(1-i)=1-i+6i-6i^2=7+5i$",
            "evidenceType": "IMPLIED",
            "justification": "복소수의 곱셈과 상등 성질로 실수부분과 허수부분을 비교함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$\\dfrac{a+bi}{1-i}+(2+i)(1-2i)=5+3i$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "주어진 식을 정리해 $\\frac{a+bi}{1-i}=1+6i$를 얻은 뒤 양변에 $1-i$를 곱한다."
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
    "points": 4,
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
    "content": "다음 그림과 같이 이차함수 $y=x^2-2x$의 그래프와 직선 $y=ax+b$가 서로 다른 두 점 $P$, $Q$에서 만난다. 점 $P$의 $x$좌표가 $2-\\sqrt{3}$일 때, 두 유리수 $a$, $b$에 대하여 $a-b$의 값은? (4점)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "교점의 $x$좌표는 $x^2-2x=ax+b$를 만족한다.\n$x^2-(a+2)x-b=0$이다.\n$\\alpha=2-\\sqrt3$라 하면 $\\alpha-2=-\\sqrt3$이다.\n양변을 제곱하면 $(\\alpha-2)^2=3$이다.\n$\\alpha^2-4\\alpha+1=0$이다.\n또한 $\\alpha$는 교점의 $x$좌표이므로 $\\alpha^2-(a+2)\\alpha-b=0$이다.\n이 식에서 $\\alpha^2-4\\alpha+1=0$을 빼면\n$(2-a)\\alpha-(b+1)=0$이다.\n만약 $a\\ne2$이면 $\\alpha=\\dfrac{b+1}{2-a}$가 유리수가 되어 모순이다.\n따라서 $a=2$이고, 이를 대입하면 $b=-1$이다.\n그러므로 $a-b=2-(-1)=3$이므로 정답은 ①이다.",
    "questionPlan": {
      "capability": "piecewise-polynomial-spike-v1",
      "graphPlan": {
        "family": "piecewise-polynomial",
        "pieces": [
          {
            "coefficients": [
              "0",
              "-2",
              "1"
            ]
          }
        ],
        "sourceDomain": {
          "kind": "ALL_REALS"
        },
        "referenceLines": [
          {
            "id": "l",
            "slope": "2",
            "intercept": "-1",
            "label": "y=ax+b",
            "intersectionX": [
              "2-sqrt(3)",
              "2+sqrt(3)"
            ]
          }
        ],
        "requiredPoints": [
          {
            "id": "P",
            "x": "2-sqrt(3)",
            "y": "3-2*sqrt(3)"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "y=x^2-2x와 직선 y=ax+b가 두 점 P, Q에서 만난다."
    },
    "solutionPlan": {
      "capability": "piecewise-polynomial-spike-v1",
      "graphPlan": {
        "family": "piecewise-polynomial",
        "pieces": [
          {
            "coefficients": [
              "0",
              "-2",
              "1"
            ]
          }
        ],
        "sourceDomain": {
          "kind": "ALL_REALS"
        },
        "referenceLines": [
          {
            "id": "l",
            "slope": "2",
            "intercept": "-1",
            "intersectionX": [
              "2-sqrt(3)",
              "2+sqrt(3)"
            ]
          }
        ],
        "requiredPoints": [
          {
            "id": "P",
            "x": "2-sqrt(3)",
            "y": "3-2*sqrt(3)"
          },
          {
            "id": "Q",
            "x": "2+sqrt(3)",
            "y": "3+2*sqrt(3)"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "두 교점의 x좌표가 2-√3, 2+√3일 때 직선 y=2x-1을 얻는다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 교점의 무리수 $x$좌표로부터 유리수 계수 방정식의 켤레근과 근과 계수의 관계를 연결한다.",
    "level": "중",
    "primaryMethod": "유리수 계수 이차방정식 $x^2-(a+2)x-b=0$의 다른 근이 $2+\\sqrt{3}$임을 이용한다.",
    "decisiveStep": "두 근의 합 $4=a+2$와 곱 $1=-b$에서 $a=2, b=-1$을 구한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q7",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "두 유리수 $a$, $b$에 대하여 $a-b$의 값은?"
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
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2x$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=ax+b$"
          }
        ],
        "condition": [
          {
            "term": "유리수",
            "src": "solution",
            "quote": "$a,b$가 유리수이고"
          }
        ]
      },
      "reasons": {
        "method": "유리수 계수 이차방정식 $x^2-(a+2)x-b=0$의 다른 근이 $2+\\sqrt{3}$임을 이용한다."
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고1_유사3/q07-solution.svg",
    "solutionImageAlt": "두 교점의 x좌표가 2-√3, 2+√3일 때 직선 y=2x-1을 얻는다.",
    "solutionImageCaption": "두 교점의 x좌표가 2-√3, 2+√3일 때 직선 y=2x-1을 얻는다.",
    "image": "assets/images/26_강남여고_1학기_중간_고1_유사3/q07-problem.svg",
    "imageAlt": "포물선과 직선이 두 점에서 만난다. 왼쪽 교점은 P, 오른쪽 교점은 Q이다."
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
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "객관식",
      "다항식의 연산",
      "CONFIRMATION"
    ],
    "content": "$x+y=4$, $x^2+y^2=10$이고 $x>y$일 때, $x^3-y^3+x^2y-xy^2$의 값은? (4점)",
    "choices": [
      "$16$",
      "$24$",
      "$32$",
      "$40$",
      "$48$"
    ],
    "answer": "③",
    "solution": "$(x+y)^2=x^2+2xy+y^2$에서 $16=10+2xy$이므로 $xy=3$\n$(x-y)^2=(x+y)^2-4xy=16-12=4$\n$x>y$이므로 $x-y=2$\n$x^3-y^3+x^2y-xy^2=(x-y)(x^2+xy+y^2)+xy(x-y)$\n$=(x-y)(x^2+2xy+y^2)=(x-y)(x+y)^2$\n$=2\\times 4^2=32$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형과 인수분해로 풀리는 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 과정만으로 충분히 이해되어 그림이 불필요하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 대칭식 조건에서 $xy$와 $x-y$를 구한 뒤 4항 식을 공통인수로 묶어 변형한다.",
    "level": "중",
    "primaryMethod": "$x+y=4, x^2+y^2=10$에서 $xy=3, x-y=2$를 구하고 식을 인수분해한다.",
    "decisiveStep": "$(x^3-y^3)+(x^2y-xy^2)=(x-y)(x+y)^2$으로 변형해 계산한다.",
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
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q8",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^3-y^3+x^2y-xy^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$(x+y)^2=x^2+2xy+y^2$에서",
            "evidenceType": "IMPLIED",
            "justification": "곱셈공식 변형을 이용해 xy와 x-y의 값을 도출함"
          },
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(x-y)(x+y)^2$",
            "evidenceType": "IMPLIED",
            "justification": "주어진 사차항 식을 공통인수 (x-y)로 묶어 정리함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x+y=4$, $x^2+y^2=10$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$x+y=4, x^2+y^2=10$에서 $xy=3, x-y=2$를 구하고 식을 인수분해한다."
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
    "category": "이차방정식과 이차함수",
    "tags": [
      "객관식",
      "이차방정식과 이차함수",
      "CONFIRMATION"
    ],
    "content": "두 실수 $a$, $b$에 대하여 이차방정식 $x^2+ax+b=0$의 한 근이 $\\dfrac{1+3i}{1+i}$일 때, $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$) (4점)",
    "choices": [
      "$29$",
      "$33$",
      "$36$",
      "$39$",
      "$41$"
    ],
    "answer": "⑤",
    "solution": "$\\frac{1+3i}{1+i}=\\frac{(1+3i)(1-i)}{(1+i)(1-i)}=\\frac{1-i+3i+3}{2}=2+i$\n$a,b$가 실수이므로 다른 한 근은 $2-i$이다.\n근과 계수의 관계에 의하여\n$(2+i)+(2-i)=-a$에서 $a=-4$\n$(2+i)(2-i)=b$에서 $b=4+1=5$\n따라서 $a^2+b^2=(-4)^2+5^2=16+25=41$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 나눗셈과 이차방정식 켤레근 성질 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 풀이가 완결되어 그림이 불필요하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 분수식을 실수화해 한 근을 구하고 켤레근 성질로 계수의 제곱합을 구한다.",
    "level": "중",
    "primaryMethod": "$\\frac{1+3i}{1+i}=2+i$로 정리한 뒤 켤레근 $2-i$와 근과 계수의 관계를 쓴다.",
    "decisiveStep": "$a=-4, b=5$를 구하여 $a^2+b^2=41$을 계산한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q9",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$a^2+b^2$의 값은?"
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
            "term": "켤레복소수",
            "src": "solution",
            "quote": "다른 한 근은 $2-i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "실수 계수 방정식의 켤레근 성질을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+ax+b=0$"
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
        "method": "$\\frac{1+3i}{1+i}=2+i$로 정리한 뒤 켤레근 $2-i$와 근과 계수의 관계를 쓴다."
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
    "category": "이차방정식과 이차함수",
    "tags": [
      "객관식",
      "이차방정식과 이차함수",
      "CONFIRMATION"
    ],
    "content": "이차방정식 $x^2-2(k+1)x+k^2+3=0$의 두 근 $\\alpha$, $\\beta$에 대하여 $\\alpha^2+\\beta^2=88$일 때, 양수 $k$의 값은? (4점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여\n$\\alpha+\\beta=2(k+1)$, $\\alpha\\beta=k^2+3$\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$\n$=4(k+1)^2-2(k^2+3)=2k^2+8k-2$\n$2k^2+8k-2=88$에서 $k^2+4k-45=0$\n$(k+9)(k-5)=0$\n$k>0$이므로 $k=5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 곱셈공식 변형으로 풀리는 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수적 식 전개만으로 완결되어 그림이 불필요하다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 $\\alpha^2+\\beta^2$을 $k$의 이차방정식으로 세우고 양수 조건으로 해를 택한다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=2(k+1)$, $\\alpha\\beta=k^2+3$을 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$에 대입한다.",
    "decisiveStep": "$2k^2+8k-2=88$을 정리해 $(k+9)(k-5)=0$에서 $k=5$를 구한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q10",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $k$의 값은?"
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
            "quote": "$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$",
            "evidenceType": "IMPLIED",
            "justification": "대칭식 제곱합을 합과 곱으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2(k+1)x+k^2+3=0$"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "solution",
            "quote": "$k>0$이므로"
          }
        ]
      },
      "reasons": {
        "method": "$\\alpha+\\beta=2(k+1)$, $\\alpha\\beta=k^2+3$을 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$에 대입한다."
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
    "points": 4,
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
    "category": "복소수",
    "tags": [
      "객관식",
      "복소수",
      "ADVANCED"
    ],
    "content": "$i+2i^2+3i^3+\\cdots+ni^n=12-12i$를 만족시키는 자연수 $n$의 값은? (단, $i=\\sqrt{-1}$) (4점)",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "④",
    "solution": "$i$의 거듭제곱은 주기가 $4$이므로\n$i+2i^2+3i^3+4i^4=i-2-3i+4=2-2i$\n$5i^5+6i^6+7i^7+8i^8=5i-6-7i+8=2-2i$\n이와 같이 첫째 항부터 $4$개씩 묶으면 각 묶음의 합이 $2-2i$이다.\n$n=4m$ ($m$은 자연수)이면 합은 $m(2-2i)=2m-2mi$이다.\n$2m-2mi=12-12i$에서 $m=6$, 즉 $n=24$이다.\n한편 $n=4m+1$ ($m\\ge0$)이면 합의 허수부가 $-2m+(4m+1)=2m+1>0$이므로 주어진 합과 다르다. $n=4m+2$ 또는 $n=4m+3$이면 합의 실수부가 $2m-(4m+2)=-2m-2<0$이므로 역시 주어진 합과 다르다. 따라서 유일한 해는 $n=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 $i$의 주기성과 수열 합 역산 문항으로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4개 항 묶음 규칙성으로 풀이가 명료해 그림이 불필요하다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "규칙적 복소수 거듭제곱의 합이 주어졌을 때 항의 개수 $n$을 역산하여 나머지 경우를 배제해야 한다.",
    "level": "상",
    "primaryMethod": "연속한 $4$개 항의 합이 $2-2i$로 일정함을 이용해 $n=4m$ 형태와 나머지 항을 판별한다.",
    "decisiveStep": "$4$개씩 $6$묶음의 합이 $12-12i$가 되어 $n=24$임을 확정한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q11",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$i$의 거듭제곱은 주기가 $4$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$i+2i^2+3i^3+\\cdots+ni^n=12-12i$"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "solution",
            "quote": "$m$은 자연수"
          }
        ]
      },
      "reasons": {
        "method": "연속한 $4$개 항의 합이 $2-2i$로 일정함을 이용해 $n=4m$ 형태와 나머지 항을 판별한다."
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
    "points": 4,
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
    "content": "다항식 $f(x)$를 $x-\\dfrac{2}{3}$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $xf(x)$를 $3x-2$로 나누었을 때의 몫과 나머지를 $Q(x)$, $R$로 바르게 나타낸 것은? (4점)",
    "choices": [
      "몫: $\\dfrac{x}{3}Q(x)$, 나머지: $\\dfrac{2}{3}R$",
      "몫: $\\dfrac{x}{3}Q(x)+\\dfrac{R}{3}$, 나머지: $\\dfrac{1}{3}R$",
      "몫: $\\dfrac{x}{3}Q(x)+\\dfrac{R}{2}$, 나머지: $\\dfrac{2}{3}R$",
      "몫: $\\dfrac{x}{3}Q(x)+\\dfrac{R}{3}$, 나머지: $\\dfrac{2}{3}R$",
      "몫: $3xQ(x)+R$, 나머지: $\\dfrac{2}{3}R$"
    ],
    "answer": "④",
    "solution": "$f(x)=\\left(x-\\frac{2}{3}\\right)Q(x)+R=\\frac{1}{3}(3x-2)Q(x)+R$\n양변에 $x$를 곱하면\n$xf(x)=(3x-2)\\cdot\\frac{x}{3}Q(x)+xR$\n이때 $xR=\\frac{R}{3}(3x-2)+\\frac{2}{3}R$이므로\n$xf(x)=(3x-2)\\left(\\frac{x}{3}Q(x)+\\frac{R}{3}\\right)+\\frac{2}{3}R$\n따라서 몫은 $\\frac{x}{3}Q(x)+\\frac{R}{3}$, 나머지는 $\\frac{2}{3}R$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈의 항등식 변형 문항으로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 식 변형만으로 몫과 나머지가 명확히 드러난다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식에 $x$를 곱한 뒤 일차식 $3x-2$로 나눈 나머지 $xR$을 한 번 더 나누어 몫과 나머지를 분리해야 한다.",
    "level": "중",
    "primaryMethod": "$f(x)=\\frac{1}{3}(3x-2)Q(x)+R$의 양변에 $x$를 곱하고 $xR$을 $3x-2$로 다시 나눈다.",
    "decisiveStep": "$xR=\\frac{R}{3}(3x-2)+\\frac{2}{3}R$로 분해하여 몫에 $\\frac{R}{3}$을 더한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q12",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "몫과 나머지를 $Q(x)$, $R$로 바르게 나타낸 것은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$xf(x)=(3x-2)\\left(\\frac{x}{3}Q(x)+\\frac{R}{3}\\right)+\\frac{2}{3}R$",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식에서 xR을 3x-2로 나누어 차수를 낮춤"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x-\\dfrac{2}{3}$로 나누었을 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$f(x)=\\frac{1}{3}(3x-2)Q(x)+R$의 양변에 $x$를 곱하고 $xR$을 $3x-2$로 다시 나눈다."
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
    "category": "복소수",
    "tags": [
      "객관식",
      "복소수",
      "CONFIRMATION"
    ],
    "content": "$z=2+i$일 때, $\\dfrac{z}{\\bar{z}}+\\dfrac{\\bar{z}}{z}$의 값은? (단, $\\bar{z}$는 $z$의 켤레복소수이고, $i=\\sqrt{-1}$이다.) (4점)",
    "choices": [
      "$\\dfrac{4}{5}$",
      "$\\dfrac{6}{5}$",
      "$\\dfrac{8}{5}$",
      "$2$",
      "$\\dfrac{12}{5}$"
    ],
    "answer": "②",
    "solution": "$z=2+i$, $\\bar{z}=2-i$이므로\n$z+\\bar{z}=4$, $z\\bar{z}=(2+i)(2-i)=5$\n$\\frac{z}{\\bar{z}}+\\frac{\\bar{z}}{z}=\\frac{z^2+\\bar{z}^2}{z\\bar{z}}=\\frac{(z+\\bar{z})^2-2z\\bar{z}}{z\\bar{z}}$\n$=\\frac{4^2-2\\cdot 5}{5}=\\frac{6}{5}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수와 켤레복소수의 대칭식 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 곱셈공식 변형만으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 분수식을 통분하여 $z+\\bar{z}$와 $z\\bar{z}$의 값으로 대칭 계산한다.",
    "level": "중",
    "primaryMethod": "주어진 식을 $\\frac{z^2+\\bar{z}^2}{z\\bar{z}}$로 통분한 뒤 $z+\\bar{z}=4$, $z\\bar{z}=5$를 대입한다.",
    "decisiveStep": "$z^2+\\bar{z}^2=(z+\\bar{z})^2-2z\\bar{z}=16-10=6$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-158 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q13",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{z}{\\bar{z}}+\\dfrac{\\bar{z}}{z}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{z}$는 $z$의 켤레복소수"
          },
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "\\frac{(z+\\bar{z})^2-2z\\bar{z}}{z\\bar{z}}$",
            "evidenceType": "IMPLIED",
            "justification": "분자를 합과 곱으로 변형하여 대입함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$z=2+i$일 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "주어진 식을 $\\frac{z^2+\\bar{z}^2}{z\\bar{z}}$로 통분한 뒤 $z+\\bar{z}=4$, $z\\bar{z}=5$를 대입한다."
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
    "category": "이차방정식과 이차함수",
    "tags": [
      "객관식",
      "이차방정식과 이차함수",
      "CONFIRMATION"
    ],
    "content": "이차방정식 $x^2-5x+k=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 두 수 $\\alpha+1$, $\\beta+1$을 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식이 $x^2+ax+10=0$이다. $k+a$의 값은? (단, $k,a$는 상수) (4점)",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-5x+k=0$에서 근과 계수의 관계에 의하여\n$\\alpha+\\beta=5$, $\\alpha\\beta=k$\n두 수 $\\alpha+1$, $\\beta+1$이 $x^2+ax+10=0$의 두 근이므로\n$(\\alpha+1)+(\\beta+1)=\\alpha+\\beta+2=7=-a$에서 $a=-7$\n$(\\alpha+1)(\\beta+1)=\\alpha\\beta+\\alpha+\\beta+1=k+5+1=10$에서 $k=4$\n따라서 $k+a=4+(-7)=-3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근과 계수의 관계로만 푸는 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 합과 곱 계산만으로 완결되어 그림이 불필요하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근이 $\\alpha+1, \\beta+1$인 이차방정식의 계수와 원래 방정식의 근과 계수의 관계를 연결해 미지수를 역산한다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=5, \\alpha\\beta=k$를 새 방정식의 합과 곱 식에 대입해 $a, k$를 구한다.",
    "decisiveStep": "$(\\alpha+1)(\\beta+1)=k+5+1=10$에서 $k=4$를 구하고 $a=-7$과 더한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q14",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$k+a$의 값은?"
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
            "quote": "이차방정식 $x^2-5x+k=0$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$\\alpha+\\beta=5, \\alpha\\beta=k$를 새 방정식의 합과 곱 식에 대입해 $a, k$를 구한다."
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
    "category": "이차방정식과 이차함수",
    "tags": [
      "객관식",
      "이차방정식과 이차함수",
      "CONFIRMATION"
    ],
    "content": "이차방정식 $x^2-2mx+2m+3=0$의 한 근은 $0$과 $2$ 사이에 있고, 다른 한 근은 $2$보다 크도록 하는 정수 $m$의 최솟값은? (4점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$f(x)=x^2-2mx+2m+3$이라 하면\n한 근이 $0$과 $2$ 사이에 있고 다른 한 근이 $2$보다 크려면\n$f(0)>0$이고 $f(2)<0$이어야 한다.\n$f(0)=2m+3>0$에서 $m>-\\frac{3}{2}$\n$f(2)=4-4m+2m+3=7-2m<0$에서 $m>\\frac{7}{2}$\n공통 범위는 $m>\\frac{7}{2}$이므로 정수 $m$의 최솟값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 $m$의 조건을 묻는 근의 분리 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "11",
          "-8",
          "1"
        ],
        "domain": [
          -1,
          8
        ],
        "viewport": [
          -1,
          8,
          -6,
          14
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": 0,
            "y": 11
          },
          {
            "id": "B",
            "x": 2,
            "y": -1
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "m=4일 때 f(0)=11>0, f(2)=-1<0으로 조건을 만족한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 분리 조건을 경곗값 부호 $f(0)>0, f(2)<0$으로 변환해 공통 범위의 최소 정수를 찾는다.",
    "level": "중",
    "primaryMethod": "$f(x)=x^2-2mx+2m+3$에 대해 $f(0)>0$과 $f(2)<0$을 동시에 푼다.",
    "decisiveStep": "$f(2)=7-2m<0$에서 $m>\\frac{7}{2}$을 얻어 최소 정수 $m=4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-170 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q15",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $m$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "근의분리",
            "src": "solution",
            "quote": "$f(0)>0$이고 $f(2)<0$이어야 한다.",
            "evidenceType": "IMPLIED",
            "justification": "이차함수의 경곗값 부호로 두 근의 위치를 분리함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2mx+2m+3=0$"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "한 근은 $0$과 $2$ 사이에 있고"
          }
        ]
      },
      "reasons": {
        "method": "$f(x)=x^2-2mx+2m+3$에 대해 $f(0)>0$과 $f(2)<0$을 동시에 푼다."
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고1_유사3/q15-solution.svg",
    "solutionImageAlt": "m=4일 때 f(0)=11>0, f(2)=-1<0으로 조건을 만족한다.",
    "solutionImageCaption": "m=4일 때 f(0)=11>0, f(2)=-1<0으로 조건을 만족한다."
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.2,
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
    "content": "$a\\le x\\le a+2$에서 이차함수 $f(x)=x^2-4x+7$의 최솟값이 $4$일 때, 모든 실수 $a$의 값의 합은? (4.2점)",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=(x-2)^2+3$이므로 꼭짓점은 $(2,3)$이다.\n최솟값이 $4$이므로 $x=2$는 구간 $a\\le x\\le a+2$에 포함되지 않는다.\n(i) $a+2<2$, 즉 $a<0$일 때:\n$x=a+2$에서 최솟값 $f(a+2)=(a+2-2)^2+3=a^2+3=4$\n$a^2=1$이고 $a<0$이므로 $a=-1$\n(ii) $a>2$일 때:\n$x=a$에서 최솟값 $f(a)=a^2-4a+7=4$\n$a^2-4a+3=(a-1)(a-3)=0$이고 $a>2$이므로 $a=3$\n따라서 모든 실수 $a$의 값의 합은 $-1+3=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "움직이는 구간에 대한 이차함수의 최솟값 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "7",
          "-4",
          "1"
        ],
        "domain": [
          -2,
          6
        ],
        "viewport": [
          -2,
          6,
          0,
          12
        ],
        "requiredPoints": [
          {
            "id": "V",
            "x": 2,
            "y": 3
          },
          {
            "id": "P",
            "x": 1,
            "y": 4
          },
          {
            "id": "Q",
            "x": 3,
            "y": 4
          }
        ],
        "referenceLines": [
          {
            "id": "l",
            "y": 4
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "f(x)=(x-2)^2+3의 꼭짓점 (2,3)과 y=4의 교점 x=1, 3에서 구간 경계를 판정한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정된 축 $x=2$와 움직이는 구간 $[a, a+2]$의 위치 관계에 따라 경우를 나누어 $a$를 구해야 한다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $x=2$가 구간 $[a, a+2]$ 밖에 있음을 파악해 $a+2<2$와 $a>2$로 나눈다.",
    "decisiveStep": "두 경우에서 각각 $a=-1$과 $a=3$을 얻어 합 $2$를 구한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q16",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $4$일 때"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)=(x-2)^2+3$",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식으로 꼭짓점과 축을 구해 구간과 비교함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-4x+7$"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$a\\le x\\le a+2$에서"
          }
        ]
      },
      "reasons": {
        "method": "꼭짓점 $x=2$가 구간 $[a, a+2]$ 밖에 있음을 파악해 $a+2<2$와 $a>2$로 나눈다."
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고1_유사3/q16-solution.svg",
    "solutionImageAlt": "f(x)=(x-2)^2+3의 꼭짓점 (2,3)과 y=4의 교점 x=1, 3에서 구간 경계를 판정한다.",
    "solutionImageCaption": "f(x)=(x-2)^2+3의 꼭짓점 (2,3)과 y=4의 교점 x=1, 3에서 구간 경계를 판정한다."
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.2,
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
    "content": "이차항의 계수가 $-1$인 이차함수 $y=f(x)$의 그래프와 직선 $y=g(x)$가 만나는 두 점의 $x$좌표가 $-1$과 $5$이다. $h(x)=f(x)-g(x)$라 할 때, 함수 $h(x)$는 $x=p$에서 최댓값 $M$을 갖는다. $p+M$의 값은? (4.2점)",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "$h(x)=f(x)-g(x)$는 최고차항의 계수가 $-1$인 이차함수이고\n방정식 $h(x)=0$의 두 근이 $-1$, $5$이므로\n$h(x)=-(x+1)(x-5)=-x^2+4x+5=-(x-2)^2+9$\n따라서 $x=2$에서 최댓값 $9$를 가지므로 $p=2$, $M=9$\n$p+M=2+9=11$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 함수의 교점 조건만으로 식을 세우는 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "5",
          "4",
          "-1"
        ],
        "domain": [
          -2,
          6
        ],
        "viewport": [
          -2,
          6,
          -3,
          11
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": -1,
            "y": 0
          },
          {
            "id": "B",
            "x": 5,
            "y": 0
          },
          {
            "id": "V",
            "x": 2,
            "y": 9
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "차의 함수 h(x)=-(x+1)(x-5)는 x=2에서 최댓값 9를 갖는다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 그래프의 교점 $x$좌표로부터 차의 함수 $h(x)$의 인수를 세우고 완전제곱식으로 최댓값을 구한다.",
    "level": "중",
    "primaryMethod": "$h(x)=-(x+1)(x-5)$로 식을 세운 뒤 완전제곱식으로 최댓값을 찾는다.",
    "decisiveStep": "$h(x)=-(x-2)^2+9$에서 $p=2, M=9$를 구해 $p+M=11$을 계산한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q17",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값 $M$을 갖는다."
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "$h(x)=-(x+1)(x-5)=-x^2+4x+5=-(x-2)^2+9$",
            "evidenceType": "IMPLIED",
            "justification": "교점의 x좌표를 근으로 하여 차의 이차함수를 인수형으로 작성함"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=g(x)$"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "만나는 두 점의 $x$좌표가 $-1$과 $5$"
          }
        ]
      },
      "reasons": {
        "method": "$h(x)=-(x+1)(x-5)$로 식을 세운 뒤 완전제곱식으로 최댓값을 찾는다."
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고1_유사3/q17-solution.svg",
    "solutionImageAlt": "차의 함수 h(x)=-(x+1)(x-5)는 x=2에서 최댓값 9를 갖는다.",
    "solutionImageCaption": "차의 함수 h(x)=-(x+1)(x-5)는 x=2에서 최댓값 9를 갖는다."
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
      "ADVANCED"
    ],
    "content": "최고차항의 계수가 $1$인 사차식 $P(x)$가 $P(1)=1$, $P(2)=4$, $P(3)=9$, $P(4)=16$을 만족시킬 때, $P(5)$의 값은? (4.2점)",
    "choices": [
      "$37$",
      "$41$",
      "$45$",
      "$49$",
      "$53$"
    ],
    "answer": "④",
    "solution": "$P(k)=k^2$ ($k=1,2,3,4$)이므로 다항식 $P(x)-x^2$은\n$x-1$, $x-2$, $x-3$, $x-4$를 모두 인수로 갖는다.\n$P(x)$의 최고차항의 계수가 $1$인 사차식이므로\n$P(x)-x^2=(x-1)(x-2)(x-3)(x-4)$\n$x=5$를 대입하면\n$P(5)-25=4\\times 3\\times 2\\times 1=24$\n따라서 $P(5)=49$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차다항식의 함숫값 규칙과 인수정리 문항으로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리를 이용한 식 세우기만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차식 $P(x)$에 대해 $P(x)-x^2=0$의 네 근을 인수정리로 한 번에 구성해야 한다.",
    "level": "상",
    "primaryMethod": "$P(x)-x^2=(x-1)(x-2)(x-3)(x-4)$로 항등식을 세워 $P(5)$를 계산한다.",
    "decisiveStep": "$x=5$를 대입해 $P(5)-25=24$에서 $P(5)=49$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-144 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q18",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$P(5)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$x-1$, $x-2$, $x-3$, $x-4$를 모두 인수로 갖는다.",
            "evidenceType": "IMPLIED",
            "justification": "P(k)-k²=0의 네 근에 인수정리를 적용해 다항식을 작성함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 사차식 $P(x)$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$P(x)-x^2=(x-1)(x-2)(x-3)(x-4)$로 항등식을 세워 $P(5)$를 계산한다."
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
      "ADVANCED"
    ],
    "content": "다항식 $f(x)$는 다음 조건을 만족시킨다.<br>(가) 다항식 $f(x)$를 $x-4$로 나누었을 때의 나머지는 $27$이다.<br>(나) 다항식 $f(x)$를 $(x-1)(x-2)$로 나누었을 때의 나머지는 $2x+1$이다.<br>다항식 $(x^2+1)f(x)$를 $(x-1)(x-2)$로 나누었을 때의 몫을 $Q(x)$라 할 때, $Q(4)$의 값은? (4.2점)",
    "choices": [
      "$58$",
      "$60$",
      "$63$",
      "$66$",
      "$69$"
    ],
    "answer": "④",
    "solution": "조건 (나)에서 $f(x)$를 $(x-1)(x-2)$로 나누었을 때의 몫을 $q(x)$라 하면\n$f(x)=(x-1)(x-2)q(x)+2x+1$\n조건 (가)에서 $f(4)=27$이므로\n$3\\cdot 2\\cdot q(4)+9=27\\implies 6q(4)=18\\implies q(4)=3$\n한편 $(x^2+1)f(x)=(x^2+1)(x-1)(x-2)q(x)+(x^2+1)(2x+1)$\n여기서 $(x^2+1)(2x+1)=2x^3+x^2+2x+1$을 $x^2-3x+2$로 나누면\n$2x^3+x^2+2x+1=(x^2-3x+2)(2x+7)+(19x-13)$\n따라서 $Q(x)=(x^2+1)q(x)+2x+7$이므로\n$Q(4)=17q(4)+15=17\\times 3+15=66$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈과 항등식 추론 문항으로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식의 몫 분리 과정만으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지 식에 $(x^2+1)$을 곱한 삼차식을 다시 이차식으로 나누어 몫의 증가분을 분리해야 한다.",
    "level": "상",
    "primaryMethod": "$f(x)=(x-1)(x-2)q(x)+2x+1$에 $x^2+1$을 곱한 뒤 $(x^2+1)(2x+1)$을 $(x-1)(x-2)$로 나눈다.",
    "decisiveStep": "$q(4)=3$과 나눗셈 몫 $2x+7$을 결합해 $Q(4)=17\\cdot 3+15=66$을 구한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q19",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "몫을 $Q(x)$라 할 때, $Q(4)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "조건 (가)에서 $f(4)=27$이므로",
            "evidenceType": "IMPLIED",
            "justification": "나머지정리로 q(4)의 값을 구함"
          },
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$(x^2+1)f(x)=(x^2+1)(x-1)(x-2)q(x)+(x^2+1)(2x+1)$",
            "evidenceType": "IMPLIED",
            "justification": "곱해진 나머지 항을 나누는 식으로 재분해해 Q(x)를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지는 $2x+1$이다."
          }
        ]
      },
      "reasons": {
        "method": "$f(x)=(x-1)(x-2)q(x)+2x+1$에 $x^2+1$을 곱한 뒤 $(x^2+1)(2x+1)$을 $(x-1)(x-2)$로 나눈다."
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
    "points": 4.2,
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
    "content": "한 켤레에 원가가 $20000$원인 운동화를 한 켤레당 $30000$원에 판매하면 하루에 $40$켤레가 팔린다. 가격을 $1000$원 올릴 때마다 판매량이 $2$켤레씩 줄어들고 $1000$원 내릴 때마다 $2$켤레씩 늘어난다고 할 때, 하루 이익의 최댓값은? (4.2점)",
    "choices": [
      "$440000$원",
      "$450000$원",
      "$460000$원",
      "$470000$원",
      "$480000$원"
    ],
    "answer": "②",
    "solution": "가격을 $1000x$원 올렸을 때 한 켤레당 이익은 $(10000+1000x)$원, 판매량은 $(40-2x)$켤레이다.\n하루 이익을 $P(x)$라 하면\n$P(x)=(10000+1000x)(40-2x)$\n$=2000(10+x)(20-x)=2000(-x^2+10x+200)$\n$=-2000(x-5)^2+450000$\n$-10<x<20$에서 $x=5$일 때 최댓값은 $450000$원이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실생활 이차함수 최대·최소 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "400000",
          "20000",
          "-2000"
        ],
        "domain": [
          -10,
          20
        ],
        "viewport": [
          -10,
          20,
          0,
          500000
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            -10,
            20
          ]
        },
        "requiredPoints": [
          {
            "id": "V",
            "x": 5,
            "y": 450000
          }
        ],
        "applicationAxes": true,
        "axisVariable": "x",
        "axisTickValues": {
          "x": [
            -10,
            0,
            5,
            10,
            20
          ],
          "y": [
            100000,
            200000,
            300000,
            400000
          ]
        }
      },
      "coordinatePlacement": "PANEL",
      "caption": "가격 조정 변수 x=5일 때 하루 이익이 450000원으로 최대이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원가·판매가·판매량 변화로부터 하루 이익의 이차함수를 세우고 최댓값을 구한다.",
    "level": "중",
    "primaryMethod": "인상 횟수 $x$에 대해 이익 $P(x)=(10000+1000x)(40-2x)$를 완전제곱식으로 정리한다.",
    "decisiveStep": "$P(x)=-2000(x-5)^2+450000$에서 최댓값 $450000$원을 얻는다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q20",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "하루 이익의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "$P(x)=(10000+1000x)(40-2x)$",
            "evidenceType": "IMPLIED",
            "justification": "가격과 판매량의 곱으로 이익 이차함수를 세워 꼭짓점을 구함"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "solution",
            "quote": "$=-2000(x-5)^2+450000$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "인상 횟수 $x$에 대해 이익 $P(x)=(10000+1000x)(40-2x)$를 완전제곱식으로 정리한다."
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고1_유사3/q20-solution.svg",
    "solutionImageAlt": "이익 단위는 천 원이다. x는 천 원 단위 가격 조정 횟수인 정수이다. 그래프는 일부 구간에서 연속 곡선으로 모양을 보여 주며, x가 −10인 지점은 이익이 0일 뿐 정의역의 시작점이 아니다. x가 5일 때 이익은 천 원 단위로 450이다.",
    "solutionImageCaption": "가격 조정값 x는 정수. 일부 구간의 이익과 최대점 (5,450)"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수",
    "tags": [
      "서술형",
      "이차방정식과 이차함수",
      "CONFIRMATION"
    ],
    "content": "[서술형1] 이차방정식 $x^2-4x+7=0$의 두 근을 $\\alpha$와 $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$의 값을 구하는 풀이 과정과 답을 쓰시오. (4점)",
    "choices": [],
    "answer": "$\\dfrac{2}{7}$",
    "solution": "근과 계수의 관계에 의하여\n$\\alpha+\\beta=4$, $\\alpha\\beta=7$\n$\\frac{\\beta}{\\alpha}+\\frac{\\alpha}{\\beta}=\\frac{\\alpha^2+\\beta^2}{\\alpha\\beta}=\\frac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}$\n$=\\frac{4^2-2\\cdot 7}{7}=\\frac{2}{7}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대칭식 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 대입 과정만으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 합과 곱을 구한 뒤 분수형 대칭식을 변형해 계산한다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=4, \\alpha\\beta=7$을 $\\frac{\\alpha^2+\\beta^2}{\\alpha\\beta}$에 대입한다.",
    "decisiveStep": "$\\frac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}=\\frac{16-14}{7}=\\frac{2}{7}$을 구한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q21",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$의 값을 구하는"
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
            "quote": "이차방정식 $x^2-4x+7=0$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$\\alpha+\\beta=4, \\alpha\\beta=7$을 $\\frac{\\alpha^2+\\beta^2}{\\alpha\\beta}$에 대입한다."
      },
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
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "서술형",
      "여러 가지 부등식",
      "CONFIRMATION"
    ],
    "content": "[서술형2] 이차함수 $y=x^2-2(k+a)x+k^2+4k+b$의 그래프가 실수 $k$의 값에 관계없이 항상 $x$축에 접할 때, 실수 $a$, $b$의 값을 구하는 풀이 과정과 답을 쓰시오. (5점)",
    "choices": [],
    "answer": "a=2, b=4",
    "solution": "$x$축에 접하므로 이차방정식 $x^2-2(k+a)x+k^2+4k+b=0$의 판별식 $D=0$이어야 한다.\n$\\frac{D}{4}=(k+a)^2-(k^2+4k+b)=0$\n$k^2+2ak+a^2-k^2-4k-b=0$\n$(2a-4)k+(a^2-b)=0$\n실수 $k$의 값에 관계없이 성립하므로\n$2a-4=0$, $a^2-b=0$\n따라서 $a=2$, $b=4$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 $k$에 무관한 접함 조건 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "4",
          "-4",
          "1"
        ],
        "domain": [
          -1,
          5
        ],
        "viewport": [
          -1,
          5,
          -2,
          6
        ],
        "requiredPoints": [
          {
            "id": "T",
            "x": 2,
            "y": 0
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "a=2, b=4이고 k=0일 때 y=(x-2)^2의 그래프가 x축에 접한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항상 $x$축에 접하는 조건에서 판별식 $D=0$을 먼저 쓰고, 그 식을 $k$에 대한 항등식으로 해석해야 한다.",
    "level": "상",
    "primaryMethod": "판별식 $D/4=0$을 $k$에 대하여 내림차순 정리해 항등식 계수비교를 적용한다.",
    "decisiveStep": "$(2a-4)k+(a^2-b)=0$에서 $a=2, b=4$를 차례로 구한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q22",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$, $b$의 값을 구하는"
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
            "justification": "k에 대한 항등식의 계수비교법으로 a, b를 결정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2(k+a)x+k^2+4k+b$"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "항상 $x$축에 접할 때"
          }
        ]
      },
      "reasons": {
        "method": "판별식 $D/4=0$을 $k$에 대하여 내림차순 정리해 항등식 계수비교를 적용한다."
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고1_유사3/q22-solution.svg",
    "solutionImageAlt": "해를 넣고 매개변수 0과 2를 비교하면 이동한 두 포물선이 각각 x축에 접한다.",
    "solutionImageCaption": "매개변수가 달라져도 완전제곱 포물선의 꼭짓점은 x축 위에 있다."
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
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
      "ADVANCED"
    ],
    "content": "[서술형3] 실수 $a_0$, $a_1$, $\\ldots$, $a_8$에 대하여 $x^9+3$을 $x-1$로 나누었을 때의 몫이 $a_0+a_1x+a_2x^2+\\cdots+a_8x^8$이다. $a_0+a_2+a_4+a_6+a_8$의 값을 구하는 풀이 과정과 답을 쓰시오. (5점)",
    "choices": [],
    "answer": "5",
    "solution": "$Q(x)=a_0+a_1x+\\cdots+a_8x^8$이라 하면 나머지정리에 의해 나머지는 $1^9+3=4$이므로\n$x^9+3=(x-1)Q(x)+4$\n$x=-1$을 대입하면 $(-1)^9+3=-2Q(-1)+4\\implies 2=-2Q(-1)+4\\implies Q(-1)=1$\n한편 $x^9-1=(x-1)Q(x)$이고\n$x^9-1=(x-1)(x^8+x^7+\\cdots+x+1)$이므로\n$Q(x)=x^8+x^7+\\cdots+x+1$, 따라서 $Q(1)=9$\n$Q(1)=a_0+a_1+a_2+\\cdots+a_8=9$\n$Q(-1)=a_0-a_1+a_2-\\cdots+a_8=1$\n두 식을 더하여 $2$로 나누면\n$a_0+a_2+a_4+a_6+a_8=\\frac{9+1}{2}=5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈의 몫과 계수의 합을 구하는 대수 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 수치대입만으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x-1$로 나눈 몫 $Q(1)$을 단순 대입으로 구할 수 없어 $x^9-1$ 인수분해를 통해 $Q(1)=9$를 별도 도출해야 한다.",
    "level": "상",
    "primaryMethod": "$x^9+3=(x-1)Q(x)+4$에서 $Q(-1)=1$을 구하고 $x^9-1=(x-1)(x^8+\\cdots+1)$로 $Q(1)=9$를 구한다.",
    "decisiveStep": "$\\frac{Q(1)+Q(-1)}{2}=\\frac{9+1}{2}=5$를 계산한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q23",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$a_0+a_2+a_4+a_6+a_8$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "$x=-1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=1, -1에서의 함숫값으로 짝수 차수 계수의 합을 구함"
          },
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$x^9-1=(x-1)(x^8+x^7+\\cdots+x+1)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x^9-1의 인수분해로 Q(1)의 값을 도출함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x^9+3$을 $x-1$로 나누었을 때의 몫"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$x^9+3=(x-1)Q(x)+4$에서 $Q(-1)=1$을 구하고 $x^9-1=(x-1)(x^8+\\cdots+1)$로 $Q(1)=9$를 구한다."
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "서술형",
      "인수분해",
      "CONFIRMATION"
    ],
    "content": "[서술형4] 삼각형 $ABC$의 세 변의 길이 $a$, $b$, $c$가 다음 조건을 만족시킨다.<br>(가) $a+b=14$, $a-b=2$<br>(나) $a^3-b^3-a^2b+ab^2-(a-b)c^2=0$<br>삼각형 $ABC$의 넓이를 구하는 풀이 과정과 답을 쓰시오. (6점)",
    "choices": [],
    "answer": "24",
    "solution": "조건 (나)의 좌변을 인수분해하면\n$a^2(a-b)+b^2(a-b)-(a-b)c^2=0$\n$(a-b)(a^2+b^2-c^2)=0$\n조건 (가)에서 $a-b=2\\neq 0$이므로\n$a^2+b^2=c^2$\n즉 삼각형 $ABC$는 빗변의 길이가 $c$인 직각삼각형이다.\n또한 $a+b=14$, $a-b=2$를 연립하면 $a=8$, $b=6$\n따라서 삼각형 $ABC$의 넓이는 $\\frac{1}{2}ab=\\frac{1}{2}\\times 8\\times 6=24$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 세 변 관계식의 인수분해 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해로 직각삼각형을 판별해 넓이를 구하는 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차 다항식 조건을 공통인수 $(a-b)$로 인수분해해 직각삼각형임을 밝힌 뒤 두 변의 길이로 넓이를 구한다.",
    "level": "상",
    "primaryMethod": "조건 (나)를 $(a-b)(a^2+b^2-c^2)=0$으로 인수분해하고 $a-b=2\\neq 0$을 적용한다.",
    "decisiveStep": "$a=8, b=6$이 직각을 낀 두 변임을 확인해 넓이 $\\frac{1}{2}\\times 8\\times 6=24$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-152 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_강남여고_1학기_중간_고1_유사2#q24",
      "format": "단일 정답",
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
            "quote": "조건 (나)의 좌변을 인수분해하면",
            "evidenceType": "NAMED"
          },
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "$a^2+b^2=c^2$",
            "evidenceType": "IMPLIED",
            "justification": "빗변이 c인 직각삼각형임을 판정해 넓이를 구함"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$의 세 변의 길이 $a$, $b$, $c$"
          }
        ],
        "condition": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "빗변의 길이가 $c$인 직각삼각형이다."
          }
        ]
      },
      "reasons": {
        "method": "조건 (나)를 $(a-b)(a^2+b^2-c^2)=0$으로 인수분해하고 $a-b=2\\neq 0$을 적용한다."
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_강남여고_1학기_중간_고1_유사3/q24-solution.svg",
    "solutionImageAlt": "빗변이 AB이므로 C에서 만나는 길이 6과 8의 두 변이 밑변과 높이가 된다.",
    "solutionImageCaption": "역 피타고라스 정리로 얻은 직각과 서로 수직인 두 변을 표시한다."
  }
];
