/* 2023학년도 충무고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "23_충무고_1학기_중간_고1_유사2";
window.examDisplayTitle = "23_충무고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "23_충무고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/23_충무고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "generatedAt": "2026-12-02"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.4,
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
    "content": "이차함수 $y=-2x^2+8x-3$의 최댓값을 $M$, 이차함수 $y=2x^2+4x+5$의 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$y=-2x^2+8x-3=-2(x-2)^2+5$이므로 $x=2$에서 최댓값 $M=5$이다.\n$y=2x^2+4x+5=2(x+1)^2+3$이므로 $x=-1$에서 최솟값 $m=3$이다.\n따라서 $M-m=5-3=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 최대·최소 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항의 계수가 $\\pm 2$인 두 이차함수를 표준형으로 변형하여 최댓값과 최솟값의 차를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 이차함수를 각각 완전제곱식으로 고쳐 $M=5$, $m=3$을 구한다.",
    "decisiveStep": "$M-m=5-3=2$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "두 이차함수를 각각 완전제곱식으로 고쳐 $M=5$, $m=3$을 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-2x^2+8x-3$의 최댓값을 $M$,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$M-m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-2(x-2)^2+5$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차함수를 표준형으로 변형해 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$,"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $m$이라 할 때"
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
    "points": 4.4,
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
    "content": "이차함수 $y=2x^2+ax+b$의 그래프와 $x$축이 만나는 두 점의 $x$좌표가 $-2$, $5$일 때, 두 상수 $a$, $b$에 대하여 $a-b$의 값은? [4.4점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "④",
    "solution": "$x$축과 만나는 두 점의 $x$좌표가 $-2, 5$이고 $x^2$의 계수가 $2$이므로\n$y=2(x+2)(x-5)=2(x^2-3x-10)=2x^2-6x-20$\n따라서 $a=-6$, $b=-20$이므로 $a-b=-6-(-20)=14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 x절편 계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수형 전개만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $2$인 이차함수의 $x$축 교점이 주어졌을 때 인수형 식을 전개해 $a-b$를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$y=2(x+2)(x-5)$를 전개하여 $a=-6, b=-20$을 구한다.",
    "decisiveStep": "$a-b=-6-(-20)=14$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$y=2(x+2)(x-5)$를 전개하여 $a=-6, b=-20$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=2x^2+ax+b$의 그래프와"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a-b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "solution",
            "quote": "=2x^2-6x-20",
            "evidenceType": "IMPLIED",
            "justification": "x절편을 이용한 인수형을 전개해 계수를 구함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "두 상수 $a$, $b$에 대하여"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "$x$에 대한 이차방정식 $x^2-2(k-4)x+k^2-12=0$이 서로 다른 두 실근을 갖도록 하는 모든 자연수 $k$의 개수는? [4.4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "서로 다른 두 실근을 가지므로 판별식 $\\dfrac{D}{4}=(k-4)^2-(k^2-12)=-8k+28>0$이다.\n따라서 $k<\\dfrac{7}{2}$이므로 자연수 $k$는 $1, 2, 3$의 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 판별식 자연수 개수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 서로 다른 두 실근을 가질 판별식 조건 $D/4>0$을 풀어 자연수 $k$의 개수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$D/4=(k-4)^2-(k^2-12)=-8k+28>0$에서 $k<\\frac{7}{2}$을 구한다.",
    "decisiveStep": "$k<3.5$를 만족하는 자연수 $k=1, 2, 3$의 개수 $3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$D/4=(k-4)^2-(k^2-12)=-8k+28>0$에서 $k<\\frac{7}{2}$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2(k-4)x+k^2-12=0$이"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "모든 자연수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(k-4)^2-(k^2-12)=-8k+28>0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 갖도록 하는"
          },
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모든 자연수 $k$의 개수는?"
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
    "points": 4.4,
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
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "다항식 $2x^3-5x^2+4x-1$을 인수분해하면 $(x+a)^2(bx+c)$일 때, 세 상수 $a$, $b$, $c$에 대하여 $a+2b+c$의 값은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$P(x)=2x^3-5x^2+4x-1$이라 하면 $P(1)=2-5+4-1=0$이므로 $x-1$을 인수로 갖는다.\n조립제법을 이용하면 $P(x)=(x-1)(2x^2-3x+1)=(x-1)^2(2x-1)$이다.\n따라서 $a=-1, b=2, c=-1$이므로 $a+2b+c=-1+4-1=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식 완전 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 조립제법만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 인수정리와 조립제법으로 $(x-1)^2(2x-1)$로 인수분해한 뒤 계수의 선형결합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1$을 대입해 인수를 찾고 조립제법으로 $2x^2-3x+1=(x-1)(2x-1)$을 얻는다.",
    "decisiveStep": "$a=-1, b=2, c=-1$을 구해 $a+2b+c=2$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x=1$을 대입해 인수를 찾고 조립제법으로 $2x^2-3x+1=(x-1)(2x-1)$을 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^3-5x^2+4x-1$을"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+2b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 이용하면",
            "evidenceType": "NAMED"
          },
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "세 상수 $a$, $b$, $c$에 대하여"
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
    "points": 4.4,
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
    "content": "$x+y=5$, $x^2+y^2=19$일 때, $x^3+y^3$의 값은? [4.4점]",
    "choices": [
      "$65$",
      "$70$",
      "$75$",
      "$80$",
      "$85$"
    ],
    "answer": "④",
    "solution": "$x^2+y^2=(x+y)^2-2xy$이므로 $19=25-2xy \\implies xy=3$이다.\n따라서 $x^3+y^3=(x+y)(x^2-xy+y^2)=5(19-3)=80$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+y$와 $x^2+y^2$에서 $xy$를 먼저 구한 뒤 세제곱 합 $x^3+y^3$을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2+y^2=(x+y)^2-2xy$에서 $xy=3$을 구하고 $x^3+y^3=(x+y)(x^2-xy+y^2)$을 계산한다.",
    "decisiveStep": "$5\\cdot(19-3)=80$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^2+y^2=(x+y)^2-2xy$에서 $xy=3$을 구하고 $x^3+y^3=(x+y)(x^2-xy+y^2)$을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭식",
            "src": "stem",
            "quote": "$x+y=5$, $x^2+y^2=19$일 때"
          }
        ],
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
            "quote": "$x^2+y^2=(x+y)^2-2xy$이므로",
            "evidenceType": "IMPLIED",
            "justification": "대칭식 곱셈공식 변형으로 xy를 구한 뒤 세제곱 합을 계산함"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y=5$"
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
    "content": "모든 실수 $x$에 대하여 $(x^2-2x+3)^3=a_6x^6+a_5x^5+a_4x^4+\\cdots+a_1x+a_0$이 성립할 때, $a_1+a_3+a_5$의 값은? [4.4점]",
    "choices": [
      "$-104$",
      "$-108$",
      "$-112$",
      "$104$",
      "$112$"
    ],
    "answer": "①",
    "solution": "주어진 항등식에 $x=1$을 대입하면 $a_6+a_5+a_4+a_3+a_2+a_1+a_0=(1-2+3)^3=8$이다.\n$x=-1$을 대입하면 $a_6-a_5+a_4-a_3+a_2-a_1+a_0=(1+2+3)^3=216$이다.\n두 식을 빼면 $2(a_1+a_3+a_5)=8-216=-208$이므로 $a_1+a_3+a_5=-104$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 홀수항 계수 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 $x=1$과 $x=-1$을 대입해 두 식을 빼서 홀수 차수 계수의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1$ 대입값 $8$과 $x=-1$ 대입값 $216$의 차를 $2$로 나눈다.",
    "decisiveStep": "$2(a_1+a_3+a_5)=8-216=-208$에서 $-104$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$x=1$ 대입값 $8$과 $x=-1$ 대입값 $216$의 차를 $2$로 나눈다."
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
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$(x^2-2x+3)^3=a_6x^6+a_5x^5+a_4x^4+\\cdots+a_1x+a_0$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a_1+a_3+a_5$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "$x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=1과 x=-1을 대입하여 홀수 차수 계수만 남김"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "주어진 항등식에",
            "evidenceType": "NAMED"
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
    "points": 4.2,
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
    "content": "다항식 $(x^2-x+1)(x+a)(x+b)$의 전개식에서 $x^3$의 계수가 $2$이고, $x^2$의 계수가 $-7$일 때, $a^3+b^3$의 값은? (단, $a$, $b$는 상수이다.) [4.2점]",
    "choices": [
      "$72$",
      "$64$",
      "$54$",
      "$36$",
      "$18$"
    ],
    "answer": "①",
    "solution": "$(x^2-x+1)\\{x^2+(a+b)x+ab\\}$에서 $x^3$의 계수는 $(a+b)-1=2 \\implies a+b=3$이고,\n$x^2$의 계수는 $ab-(a+b)+1=-7 \\implies ab-3+1=-7 \\implies ab=-5$이다.\n따라서 $a^3+b^3=(a+b)^3-3ab(a+b)=3^3-3(-5)\\cdot 3=27+45=72$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수와 대칭식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 추출과 곱셈공식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개식의 $x^3$과 $x^2$ 계수로부터 $a+b$와 $ab$를 먼저 구한 뒤 $a^3+b^3$을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^3$ 계수 $(a+b)-1=2$와 $x^2$ 계수 $ab-(a+b)+1=-7$에서 $a+b=3, ab=-5$를 구한다.",
    "decisiveStep": "$a^3+b^3=3^3-3(-5)(3)=72$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^3$ 계수 $(a+b)-1=2$와 $x^2$ 계수 $ab-(a+b)+1=-7$에서 $a+b=3, ab=-5$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x^2-x+1)(x+a)(x+b)$의 전개식에서"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a^3+b^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^3$의 계수가 $2$이고,",
            "evidenceType": "NAMED"
          },
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "=(a+b)^3-3ab(a+b)",
            "evidenceType": "IMPLIED",
            "justification": "a+b와 ab를 이용해 세제곱 합을 구함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a$, $b$는 상수이다."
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
    "content": "다항식 $f(x)$를 $x+1$로 나누었을 때의 나머지가 $3$이고, $(x-1)^2$으로 나누었을 때의 나머지는 $3x-2$이다. $f(x)$를 $(x+1)(x-1)^2$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(3)$의 값은? [4.4점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$R(x)=a(x-1)^2+3x-2$ ($a$는 상수)라 놓을 수 있다.\n나머지정리에 의하여 $f(-1)=R(-1)=4a-5=3$이므로 $4a=8 \\implies a=2$이다.\n따라서 $R(x)=2(x-1)^2+3x-2$이므로 $R(3)=2(3-1)^2+3\\cdot 3-2=8+7=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 제수 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 설정과 수치대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식으로 나눈 나머지 $R(x)$를 $a(x-1)^2+3x-2$로 설정하고 $R(-1)=3$을 대입해 $R(3)$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$R(x)=a(x-1)^2+3x-2$에 $x=-1$을 대입해 $a=2$를 구하고 $R(3)$을 계산한다.",
    "decisiveStep": "$4a-5=3 \\implies a=2$를 구해 $R(3)=2(2)^2+9-2=15$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(x)=a(x-1)^2+3x-2$에 $x=-1$을 대입해 $a=2$를 구하고 $R(3)$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x+1$로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$R(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $f(-1)=R(-1)=4a-5=3$이므로",
            "evidenceType": "NAMED"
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
    "hold": ""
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "다음 중 $a^2+b^2+8c^2-2ab+6bc-6ca$의 인수인 것은? [4.4점]",
    "choices": [
      "$a+b-2c$",
      "$a-b+2c$",
      "$a-b-4c$",
      "$a+b+4c$",
      "$a-b+4c$"
    ],
    "answer": "③",
    "solution": "$a^2+b^2+8c^2-2ab+6bc-6ca=(a-b)^2-6(a-b)c+8c^2=(a-b-2c)(a-b-4c)$이다.\n따라서 인수인 것은 $a-b-4c$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 문자 다항식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 묶기와 인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 문자 이차식을 $(a-b)^2-6(a-b)c+8c^2$ 꼴로 변형해 공통부분 $a-b$에 대해 인수분해하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a^2-2ab+b^2=(a-b)^2$으로 묶은 뒤 $c$에 대한 이차식으로 인수분해한다.",
    "decisiveStep": "$(a-b)^2-6(a-b)c+8c^2=(a-b-2c)(a-b-4c)$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$a^2-2ab+b^2=(a-b)^2$으로 묶은 뒤 $c$에 대한 이차식으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$a^2+b^2+8c^2-2ab+6bc-6ca$의"
          }
        ],
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "인수인 것은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(a-b-2c)(a-b-4c)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "a-b를 한 덩어리로 묶어 이차식 형태로 인수분해함"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=(a-b)^2-6(a-b)c+8c^2"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "이차방정식 $x^2-(2ak+b)x+k^2+2ck+25=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, $a+b+c$의 값은? (단, $a$, $b$, $c$는 양의 실수이다.) [4.4점]",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "④",
    "solution": "중근을 가지므로 판별식 $D=(2ak+b)^2-4(k^2+2ck+25)=(4a^2-4)k^2+(4ab-8c)k+(b^2-100)=0$이다.\n$k$의 값에 관계없이 항상 성립하므로 $4a^2-4=0$, $b^2-100=0$, $4ab-8c=0$이다.\n$a, b, c$가 양의 실수이므로 $a=1, b=10, c=5$이고 $a+b+c=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중근 판별식과 이차 항등식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 전개와 계수비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 판별식 $D=0$을 $k$에 관한 항등식으로 정리해 양의 실수 $a, b, c$를 차례로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(4a^2-4)k^2+(4ab-8c)k+(b^2-100)=0$의 각 계수를 $0$으로 둔다.",
    "decisiveStep": "양수 조건으로 $a=1, b=10, c=5$를 구해 $a+b+c=16$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$(4a^2-4)k^2+(4ab-8c)k+(b^2-100)=0$의 각 계수를 $0$으로 둔다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-(2ak+b)x+k^2+2ck+25=0$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(2ak+b)^2-4(k^2+2ck+25)",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "항상 중근을 가질 때"
          },
          {
            "term": "양수",
            "src": "stem",
            "quote": "$a$, $b$, $c$는 양의 실수이다."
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
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{1-i}{1+i}$에 대하여 $f(n)=z^n$이라 할 때, $f(1)+f(2)+f(3)+\\cdots+f(n)=-1$을 만족시키는 $100$ 이하의 자연수 $n$의 개수는? (단, $i=\\sqrt{-1}$) [4.4점]",
    "choices": [
      "$23$",
      "$24$",
      "$25$",
      "$26$",
      "$27$"
    ],
    "answer": "③",
    "solution": "$z=\\dfrac{(1-i)^2}{(1+i)(1-i)}=\\dfrac{-2i}{2}=-i$이다.\n$f(1)=-i$, $f(2)=-1$, $f(3)=i$, $f(4)=1$이므로 $f(1)+f(2)+f(3)+f(4)=0$이다.\n부분합이 $-1$이 되려면 $n$을 $4$로 나눈 나머지가 $3$이어야 하므로 $n=3, 7, 11, \\dots, 99$로 모두 $25$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 주기성과 부분합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화와 4주기 부분합 분석만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z=\\frac{1-i}{1+i}=-i$의 4주기 거듭제곱 부분합이 $-1$이 되는 조건 $n \\equiv 3 \\pmod 4$를 찾아 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$z=-i$임을 구하고 $f(1)+f(2)+f(3)=-1$, $f(1)+\\cdots+f(4)=0$의 4주기를 적용한다.",
    "decisiveStep": "$n=4k-1$ ($1 \\le n \\le 100$)의 개수가 $25$개임을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z=-i$임을 구하고 $f(1)+f(2)+f(3)=-1$, $f(1)+\\cdots+f(4)=0$의 4주기를 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{1-i}{1+i}$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 $n$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "유리화",
            "src": "solution",
            "quote": "$z=\\dfrac{(1-i)^2}{(1+i)(1-i)}=\\dfrac{-2i}{2}=-i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "분모에 켤레복소수를 곱해 z=-i로 간단히 함"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "나머지가 $3$이어야 하므로",
            "evidenceType": "IMPLIED",
            "justification": "4주기 부분합이 0인 성질로 n mod 4 = 3을 찾음"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$의 개수는?"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "$0$이 아닌 두 실수 $a$, $b$에 대하여 $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$가 성립할 때, <보기>에서 항상 서로 다른 두 실근을 갖는 이차방정식만을 있는 대로 고른 것은? [4.4점]\n<보기>\nㄱ. $x^2+ax+b=0$\nㄴ. $ax^2+bx+1=0$\nㄷ. $ax^2+x+b=0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$이고 $a, b$가 $0$이 아니므로 $a<0$, $b<0$이다.\nㄱ. $D=a^2-4b>0$ (참)\nㄴ. $D=b^2-4a>0$ (참)\nㄷ. $D=1-4ab$는 $ab>0$이므로 $a=-1, b=-1$일 때 $D=-3<0$이 되어 거짓이다.\n따라서 항상 서로 다른 두 실근을 갖는 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수 제곱근 부호와 판별식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정과 판별식 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 제곱근 곱셈 성질로 $a<0, b<0$을 판정한 뒤 세 이차방정식의 판별식 부호를 따지는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$에서 $a<0, b<0$임을 확인하고 각 방정식의 판별식을 계산한다.",
    "decisiveStep": "ㄱ($a^2-4b>0$)과 ㄴ($b^2-4a>0$)은 항상 양수이고 ㄷ($1-4ab$)은 음수일 수 있음을 보인다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$에서 $a<0, b<0$임을 확인하고 각 방정식의 판별식을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식만을 있는 대로 고른 것은?"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "$a<0$, $b<0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근 곱셈 성질로 두 문자의 부호를 판정함"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$D=a^2-4b>0$",
            "evidenceType": "IMPLIED",
            "justification": "각 방정식의 판별식 부호를 조사함"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "항상 서로 다른 두 실근을 갖는"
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
    "points": 4.6,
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
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $3x^2-6x+1=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha}$, $\\dfrac{1}{\\beta}$을 두 근으로 하고 $x^2$의 계수가 $-1$인 이차방정식을 $f(x)=0$이라 하자. 이때 이차함수 $y=f(x)$의 최댓값은? [4.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=\\dfrac{1}{3}$이다.\n$\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}=\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=6$, $\\dfrac{1}{\\alpha\\beta}=3$이므로 $f(x)=-(x^2-6x+3)=-(x-3)^2+6$이다.\n따라서 이차함수 $y=f(x)$의 최댓값은 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역수근 이차방정식 작성과 최댓값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수를 두 근으로 하는 이차함수를 작성하고 표준형 변환으로 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "역수근을 갖는 방정식 $x^2-6x+3=0$을 세워 $f(x)=-(x-3)^2+6$을 구한다.",
    "decisiveStep": "$f(x)=-(x^2-6x+3)=-(x-3)^2+6$에서 최댓값 $6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "역수근을 갖는 방정식 $x^2-6x+3=0$을 세워 $f(x)=-(x-3)^2+6$을 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $3x^2-6x+1=0$의 두 근을"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$의 최댓값은?"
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
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-(x-3)^2+6$이다.",
            "evidenceType": "IMPLIED",
            "justification": "작성한 이차함수를 표준형으로 바꾸어 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수가 $-1$인"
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
    "points": 4.6,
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
    "content": "모든 실수 $x$에 대하여 등식 $8x^3-4x^2+2x+1=a\\left(x-\\dfrac{1}{2}\\right)^3+b\\left(x-\\dfrac{1}{2}\\right)^2+c\\left(x-\\dfrac{1}{2}\\right)+d$가 성립할 때, 상수 $a$, $b$, $c$, $d$에 대하여 $ab+cd$의 값은? [4.6점]",
    "choices": [
      "$64$",
      "$68$",
      "$72$",
      "$76$",
      "$80$"
    ],
    "answer": "③",
    "solution": "$x-\\dfrac{1}{2}=t$라 하면 $2x=2t+1$이므로\n$8x^3-4x^2+2x+1=(2t+1)^3-(2t+1)^2+(2t+1)+1$\n$=(8t^3+12t^2+6t+1)-(4t^2+4t+1)+(2t+1)+1=8t^3+8t^2+4t+2$\n따라서 $a=8, b=8, c=4, d=2$이므로 $ab+cd=8\\cdot 8+4\\cdot 2=72$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 평행이동 전개 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x-\\frac{1}{2}=t$ 치환(또는 연조립제법)을 이용해 삼차식을 $\\left(x-\\frac{1}{2}\\right)$의 거듭제곱 꼴로 전개해 계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$2x=2t+1$을 $8x^3-4x^2+2x+1=(2x)^3-(2x)^2+(2x)+1$에 대입해 전개한다.",
    "decisiveStep": "$8t^3+8t^2+4t+2$에서 $a=8, b=8, c=4, d=2$를 구해 $ab+cd=72$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$2x=2t+1$을 $8x^3-4x^2+2x+1=(2x)^3-(2x)^2+(2x)+1$에 대입해 전개한다."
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
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $8x^3-4x^2+2x+1=a\\left(x-\\dfrac{1}{2}\\right)^3+b\\left(x-\\dfrac{1}{2}\\right)^2+c\\left(x-\\dfrac{1}{2}\\right)+d$가"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$ab+cd$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x-\\dfrac{1}{2}=t$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "x-1/2를 t로 치환하여 다항식을 전개함"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 x에 대해 성립하는 항등식 조건"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "좌표평면에서 두 이차함수 $y=x^2$, $y=-\\dfrac{1}{3}x^2+2x$의 그래프가 $x$축에 수직인 직선과 만나는 두 점을 각각 $A$, $B$라 하자. 점 $C(k, 0)$에 대하여 삼각형 $ABC$가 정삼각형이 되도록 하는 양수 $k$의 값이 $a+b\\sqrt{3}$일 때, $a+b$의 값은? (단, $a$, $b$는 유리수이다.) [4.6점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "①",
    "solution": "선분 $AB$가 $x$축에 수직이고 점 $C(k, 0)$이 $x$축 위에 있으므로 삼각형 $ABC$가 정삼각형이 되려면 선분 $AB$의 중점이 $x$축 위에 있어야 한다.\n직선 $x=t$ ($t\\neq 0$)에 대하여 $t^2+\\left(-\\dfrac{1}{3}t^2+2t\\right)=\\dfrac{2}{3}t^2+2t=0 \\implies t=-3$이다.\n따라서 $A(-3, 9), B(-3, -9)$이므로 $\\overline{AB}=18$이고 정삼각형의 높이는 $\\dfrac{\\sqrt{3}}{2}\\cdot 18=9\\sqrt{3}$이다.\n$k>0$이므로 $k=-3+9\\sqrt{3}$이고 $a=-3, b=9$이므로 $a+b=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 포물선 교점 정삼각형 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점 조건과 정삼각형 높이 공식만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축에 수직인 선분 $AB$와 $x$축 위 점 $C(k, 0)$이 정삼각형을 이루기 위해 중점이 $x$축 위에 있어야 함을 포착해 $k$를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$A, B$의 $y$좌표의 합이 $0$인 $x=-3$을 구하고 정삼각형 높이 $9\\sqrt{3}$을 더해 $k=-3+9\\sqrt{3}$을 얻는다.",
    "decisiveStep": "$x^2+(-\\frac{1}{3}x^2+2x)=0$에서 $x=-3$을 찾고 $a=-3, b=9$의 합 $6$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$A, B$의 $y$좌표의 합이 $0$인 $x=-3$을 구하고 정삼각형 높이 $9\\sqrt{3}$을 더해 $k=-3+9\\sqrt{3}$을 얻는다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $y=x^2$, $y=-\\dfrac{1}{3}x^2+2x$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "정삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$가 정삼각형이 되도록 하는",
            "evidenceType": "NAMED"
          },
          {
            "term": "중점",
            "src": "solution",
            "quote": "선분 $AB$의 중점이 $x$축 위에 있어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "$a$, $b$는 유리수이다."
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
      "구간 최대·최소"
    ],
    "content": "$0\\le x\\le 1$에서 이차함수 $f(x)=-(x-a)^2+b$의 최댓값이 $3$이다. 두 실수 $a$, $b$에 대하여 $a+b$의 최솟값을 $k$라 할 때, $4k$의 값은? [4.6점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "(i) $a<0$일 때: 최댓값 $f(0)=-a^2+b=3 \\implies b=a^2+3$이므로 $a+b=a^2+a+3=\\left(a+\\dfrac{1}{2}\\right)^2+\\dfrac{11}{4}\\ge\\dfrac{11}{4}$이다.\n(ii) $0\\le a\\le 1$일 때: 최댓값 $b=3$이므로 $a+b=a+3\\ge 3$이다.\n(iii) $a>1$일 때: 최댓값 $f(1)=-(1-a)^2+b=3 \\implies b=(a-1)^2+3$이므로 $a+b=a^2-a+4>4$이다.\n따라서 $a+b$의 최솟값은 $k=\\dfrac{11}{4}$이므로 $4k=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 이차함수 최댓값 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "축 위치 분류와 완전제곱식만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 제한 구간 최댓값 $3$ 조건을 축 $a$의 위치별로 분류해 $a+b$의 최솟값을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$a<0$, $0 \\le a \\le 1$, $a>1$ 세 구간으로 나누어 각 구간에서의 $a+b$ 최솟값을 비교한다.",
    "decisiveStep": "$a<0$일 때 $a+b=a^2+a+3$의 최솟값 $\\frac{11}{4}$가 전체 최솟값임을 확인해 $4k=11$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$a<0$, $0 \\le a \\le 1$, $a>1$ 세 구간으로 나누어 각 구간에서의 $a+b$ 최솟값을 비교한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-(x-a)^2+b$의 최댓값이 $3$이다."
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$a+b$의 최솟값을 $k$라 할 때,"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $a<0$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "대칭축 a의 위치에 따라 최댓값 조건을 세 구간으로 나눔"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$0\\le x\\le 1$에서"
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
      "조건식 활용"
    ],
    "content": "삼각형 $ABC$의 내심 $I$를 지나고 선분 $BC$에 평행한 직선이 두 선분 $AB$, $AC$와 만나는 점을 각각 $D$, $E$라 하자. $\\overline{AI}=4$이고 삼각형 $ABC$의 내접원의 반지름의 길이가 $2$이다. 변 $BC$, $CA$, $AB$의 길이를 각각 $x$, $y$, $z$라 하고 삼각형 $ABC$의 넓이가 $12\\sqrt{3}$일 때, $\\triangle ADE$의 넓이는 $\\dfrac{b}{a}\\sqrt{3}$이다. $a+b$의 값은? (단, $a$와 $b$는 서로소인 자연수이다.) [4.6점]",
    "choices": [
      "$19$",
      "$20$",
      "$21$",
      "$22$",
      "$23$"
    ],
    "answer": "①",
    "solution": "삼각형 $ABC$의 반둘레 $s=\\dfrac{x+y+z}{2}$라 하면 넓이 $12\\sqrt{3}=\\dfrac{1}{2}\\cdot 2(x+y+z)=2s$에서 $s=6\\sqrt{3}$이다.\n내접원이 변 $AB$와 만나는 접점 $T$에 대하여 $\\overline{AT}=s-x=\\sqrt{\\overline{AI}^2-2^2}=\\sqrt{16-4}=2\\sqrt{3}$이므로 $x=6\\sqrt{3}-2\\sqrt{3}=4\\sqrt{3}$이다.\n$DE\\parallel BC$이고 $I$가 내심이므로 $\\overline{BD}=\\overline{DI}, \\overline{CE}=\\overline{EI}$가 되어 $\\triangle ADE$의 둘레는 $y+z=2s-x=8\\sqrt{3}$이다.\n$\\triangle ADE \\sim \\triangle ABC$의 닮음비는 $\\dfrac{8\\sqrt{3}}{12\\sqrt{3}}=\\dfrac{2}{3}$이므로 넓이는 $\\left(\\dfrac{2}{3}\\right)^2\\cdot 12\\sqrt{3}=\\dfrac{16}{3}\\sqrt{3}$이다.\n따라서 $a=3, b=16$이므로 $a+b=19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "그림 지시가 없는 내심·닮음 텍스트 기하 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내접원 공식과 닮음비 계산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 내심을 지나는 평행선의 닮음 성질($\\triangle ADE$ 둘레 $=\\overline{AB}+\\overline{AC}$)과 내접원 반지름·접선 길이 공식을 결합해 넓이를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$S=rs$로 반둘레 $s=6\\sqrt{3}$을 구하고 접선 길이 $s-x=\\sqrt{4^2-2^2}=2\\sqrt{3}$으로 $x=4\\sqrt{3}$을 구해 닮음비 $\\frac{2}{3}$를 얻는다.",
    "decisiveStep": "$\\triangle ADE$와 $\\triangle ABC$의 닮음비 $\\frac{y+z}{x+y+z}=\\frac{2}{3}$에서 넓이 비 $\\frac{4}{9}$를 적용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$S=rs$로 반둘레 $s=6\\sqrt{3}$을 구하고 접선 길이 $s-x=\\sqrt{4^2-2^2}=2\\sqrt{3}$으로 $x=4\\sqrt{3}$을 구해 닮음비 $\\frac{2}{3}$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$의 내심 $I$를 지나고"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "solution",
            "quote": "$\\triangle ADE \\sim \\triangle ABC$의 닮음비는",
            "evidenceType": "IMPLIED",
            "justification": "평행선 닮음비와 둘레 비로 넓이 비를 구함"
          },
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ABC$의 넓이가 $12\\sqrt{3}$일 때",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "선분 $BC$에 평행한 직선이"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
      "다항식을 일차식으로 나누기"
    ],
    "content": "$x$에 대한 이차다항식 $f(x)$가 다음 조건을 만족시킬 때, $g(x)$를 $x+1$로 나누었을 때의 나머지는? [4.4점]\n(가) $x^3-3x-2$를 $f(x)$로 나누었을 때의 나머지는 $g(x)$이다.\n(나) $x^3-3x-2$를 $g(x)$로 나누었을 때의 나머지는 $f(x)-x^2-2x$이다.",
    "choices": [
      "$3$",
      "$1$",
      "$-1$",
      "$-3$",
      "$-5$"
    ],
    "answer": "④",
    "solution": "$f(x)$가 이차다항식이므로 (가)에서 $g(x)$는 일차 이하의 다항식이고, (나)에서 나누는 식 $g(x)$보다 나머지 $f(x)-x^2-2x$의 차수가 작아야 하므로 $g(x)$는 일차식, $f(x)-x^2-2x=c$ ($c$는 상수)이다.\n$f(x)=x^2+2x+c$로 $x^3-3x-2$를 나누면 몫이 $x-2$, 나머지가 $g(x)=(1-c)(x-2)$ ($c\\neq 1$)이다.\n(나)에서 $x^3-3x-2$를 $(1-c)(x-2)$로 나눈 나머지는 $x=2$를 대입한 $2^3-3\\cdot 2-2=0$이므로 $c=0$이다.\n따라서 $g(x)=x-2$이고, $x+1$로 나눈 나머지는 $g(-1)=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 차수 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 추론과 나눗셈 항등식만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식과 차수 조건을 결합해 $f(x)=x^2+2x+c$의 상수항 $c$와 $g(x)$를 역추적하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "(나)의 나머지 $f(x)-x^2-2x$의 차수가 $1$ 미만인 상수 $c$임을 이용해 $f(x)=x^2+2x+c$로 두고 나눗셈을 수행한다.",
    "decisiveStep": "$g(x)=(1-c)(x-2)$임을 밝히고 (나)에 의해 $P(2)=0=c$를 얻어 $g(x)=x-2$를 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "(나)의 나머지 $f(x)-x^2-2x$의 차수가 $1$ 미만인 상수 $c$임을 이용해 $f(x)=x^2+2x+c$로 두고 나눗셈을 수행한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "이차다항식 $f(x)$가 다음 조건을 만족시킬 때"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$x=2$를 대입한 $2^3-3\\cdot 2-2=0$이므로",
            "evidenceType": "IMPLIED",
            "justification": "일차식 g(x)로 나눈 나머지를 나머지정리로 구함"
          }
        ],
        "condition": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$x^3-3x-2$를 $f(x)$로 나누었을 때의"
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
    "layoutTag": "essay",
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
    "content": "등식 $(2x-y)+(x+3y)i=5+6i$를 만족시키는 두 실수 $x$, $y$에 대하여 $x^2+y^2$의 값을 구하는 과정을 서술하시오. (단, $i=\\sqrt{-1}$) [6.0점]",
    "choices": [],
    "answer": "$10$",
    "solution": "$x, y$가 실수이므로 복소수가 서로 같을 조건에 의하여 $2x-y=5$, $x+3y=6$이다.\n앞 식에 $3$을 곱해 더하면 $7x=21 \\implies x=3$, $y=1$이다.\n따라서 $x^2+y^2=3^2+1^2=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수가 서로 같을 조건을 이용해 실수 $x, y$를 연립으로 구하고 제곱의 합을 계산하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "실수부분과 허수부분을 각각 비교하여 $2x-y=5$, $x+3y=6$을 연립한다.",
    "decisiveStep": "$x=3, y=1$을 구해 $x^2+y^2=10$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "실수부분과 허수부분을 각각 비교하여 $2x-y=5$, $x+3y=6$을 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(2x-y)+(x+3y)i=5+6i$를"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^2+y^2$의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "앞 식에 $3$을 곱해 더하면 $7x=21",
            "evidenceType": "IMPLIED",
            "justification": "두 일차식을 연립하여 x, y를 구함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $x$, $y$에 대하여"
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
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "이차방정식 $x^2-x+1=0$의 두 근 $\\alpha$, $\\beta$에 대하여 이차함수 $f(x)=x^2+px+q$가 $f(1-\\alpha)=3\\alpha$와 $f(-\\beta^2)=3\\beta$를 만족시킬 때, $f(3)$의 값을 구하는 과정을 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$1$",
    "solution": "$x^2-x+1=0$의 두 근이 $\\alpha, \\beta$이므로 $\\alpha+\\beta=1$, $\\beta^2-\\beta+1=0$에서 $1-\\alpha=\\beta$, $-\\beta^2=1-\\beta=\\alpha$이다.\n주어진 식에 대입하면 $f(\\beta)=3(1-\\beta)=-3\\beta+3$, $f(\\alpha)=3(1-\\alpha)=-3\\alpha+3$이다.\n즉, 이차방정식 $f(x)+3x-3=0$의 두 근이 $\\alpha, \\beta$이고 $f(x)$의 $x^2$ 계수가 $1$이므로 $f(x)+3x-3=x^2-x+1$이다.\n따라서 $f(x)=x^2-4x+4$이므로 $f(3)=3^2-4\\cdot 3+4=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 허근과 이차함수 작성 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 관계 변환만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2-x+1=0$의 두 근 관계를 이용해 $f(1-\\alpha)=3\\alpha$, $f(-\\beta^2)=3\\beta$를 $f(x)+3x-3=0$의 근 조건으로 바꾸어 푸는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$1-\\alpha=\\beta$, $-\\beta^2=\\alpha$를 대입해 $f(\\alpha)+3\\alpha-3=0$, $f(\\beta)+3\\beta-3=0$을 이끌어낸다.",
    "decisiveStep": "$f(x)+3x-3=x^2-x+1$을 구해 $f(x)=x^2-4x+4$를 얻고 $f(3)=1$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$1-\\alpha=\\beta$, $-\\beta^2=\\alpha$를 대입해 $f(\\alpha)+3\\alpha-3=0$, $f(\\beta)+3\\beta-3=0$을 이끌어낸다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-x+1=0$의 두 근 $\\alpha$, $\\beta$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$f(3)$의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "$\\alpha+\\beta=1$,",
            "evidenceType": "IMPLIED",
            "justification": "두 근의 합과 이차방정식 대입식으로 문자를 통일함"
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
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "세 실수 $a, b, k$에 대하여 $k\\le x\\le k+2$에서 이차함수 $f(x)=x^2+ax+b$의 최댓값을 $M(k)$, 최솟값을 $m(k)$라 하자. $M(k)=\\begin{cases} f(k) & (k\\le 1) \\\\ f(k+2) & (k>1) \\end{cases}$이고 $m(k)$의 최솟값이 $3$일 때, 직선 $y=2k+t$가 곡선 $y=m(k)$와 서로 다른 두 점에서 만나도록 하는 실수 $t$의 최솟값을 구하는 과정을 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$-2$",
    "solution": "$M(k)$가 $k=1$을 경계로 $f(k)$와 $f(k+2)$로 나뉘므로 $f(x)$의 축은 $x=\\dfrac{1+3}{2}=2$이고, $m(k)$의 최솟값이 $3$이므로 $f(x)=(x-2)^2+3$이다.\n구간 $k\\le x\\le k+2$에서 최솟값 함수는 $m(k)=\\begin{cases} k^2+3 & (k<0) \\\\ 3 & (0\\le k\\le 2) \\\\ (k-2)^2+3 & (k>2) \\end{cases}$이다.\n직선 $y=2k+t$는 기울기가 $2>0$이므로 $k\\le 2$인 부분과 항상 $1$개의 교점을 갖는다. 따라서 $y=m(k)$와 서로 다른 두 점에서 만나려면 $k>2$인 부분과 적어도 한 점(접할 때 $1$개)을 만나야 하므로 $(k-2)^2+3=2k+t \\implies k^2-6k+7-t=0$이 $k>2$에서 실근을 가져야 한다.\n판별식 $\\dfrac{D}{4}=9-(7-t)=t+2\\ge 0$ (접점 $k=3>2$)에서 $t\\ge -2$이므로 실수 $t$의 최솟값은 $-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 구간 최대·최소 함수와 직선 교점 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 복원과 구간별 이차함수 판별식만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 최댓값 함수 $M(k)$의 분기점으로부터 이차함수의 축을 복원하고, 구간 최솟값 함수 $m(k)$의 그래프와 직선의 교점이 2개가 되는 경계 $t$를 구하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$M(k)$의 분기점 $k=1$로 축 $x=2$를 구하고, $m(k)$의 세 구간 식을 세운 뒤 $k>2$에서 직선 $y=2k+t$가 접할 때를 구한다.",
    "decisiveStep": "$(k-2)^2+3=2k+t$의 판별식 $D=0$에서 $t=-2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$M(k)$의 분기점 $k=1$로 축 $x=2$를 구하고, $m(k)$의 세 구간 식을 세운 뒤 $k>2$에서 직선 $y=2k+t$가 접할 때를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_충무고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2+ax+b$의"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "실수 $t$의 최솟값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "구간 $k\\le x\\le k+2$에서 최솟값 함수는",
            "evidenceType": "IMPLIED",
            "justification": "대칭축 x=2와 구간의 위치 관계로 m(k)를 세 구간으로 나눔"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=9-(7-t)=t+2\\ge 0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "solution",
            "quote": "(접점 $k=3>2$)에서",
            "evidenceType": "IMPLIED",
            "justification": "k>2 구간 곡선과 직선이 접하는 경계 조건"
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
