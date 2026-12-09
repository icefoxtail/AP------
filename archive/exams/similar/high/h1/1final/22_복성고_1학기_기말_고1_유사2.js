window.examTitle = "22_복성고_1학기_기말_고1_유사2";

window.examDisplayTitle = "2022학년도 복성고 1학년 1학기 기말고사 유사2";

window.examMeta = {
  "stem": "22_복성고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/22_복성고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.1,
  "generatedAt": "2026-12-05"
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동 > 평행이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "평행이동"
    ],
    "content": "점 $(a, b)$를 $x$축의 방향으로 $-4$, $y$축의 방향으로 $5$만큼 평행이동한 점의 좌표가 $(-1, 3)$일 때, $a-b$의 값은? [3.5점]",
    "choices": [
      "$-1$",
      "$1$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "점 $(a, b)$를 $x$축의 방향으로 $-4$, $y$축의 방향으로 $5$만큼 평행이동한 점의 좌표는 $(a-4, b+5)$이다.\n따라서 $a-4=-1$, $b+5=3$이므로 $a=3$, $b=-2$이다.\n구하는 값은 $a-b=3-(-2)=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점의 평행이동 역산 문항으로 별도 도형 없이 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동한 결과 좌표로부터 원래 점의 좌표를 역산하여 $a-b$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "평행이동 식 $(a-4, b+5)=(-1, 3)$에서 $a=3, b=-2$를 구한 뒤 차를 계산한다.",
    "decisiveStep": "$b+5=3$에서 $b=-2$를 정확히 구해 $a-b$의 부호 실수를 피한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "점의 평행이동 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_TRANSLATION",
      "templateKey": "TPL_REVERSE_TRANSLATION",
      "why": "평행이동 후 좌표로부터 원래 좌표 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "점의 좌표가"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동한 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "점 $(a, b)$"
          }
        ],
        "condition": []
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_BASIC",
    "conceptClusterKey": "H15-SA-07-EQUATION_BASIC",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "사차방정식",
      "인수정리"
    ],
    "content": "사차방정식 $x^4-2x^3-7x^2+8x+12=0$의 네 근 중 가장 큰 근과 가장 작은 근의 합은? [3.7점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$0$",
      "$1$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$P(x)=x^4-2x^3-7x^2+8x+12$라 하면 $P(-1)=1+2-7-8+12=0$, $P(2)=16-16-28+16+12=0$이다.\n인수정리와 조립제법에 의하여\n$P(x)=(x+1)(x-2)(x^2-x-6)=(x+1)(x-2)(x+2)(x-3)=0$\n따라서 네 근은 $-2, -1, 2, 3$이므로 가장 큰 근은 $3$, 가장 작은 근은 $-2$이다.\n구하는 합은 $3+(-2)=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식의 인수분해 및 근의 합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 이차식 인수분해만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차방정식을 완전 인수분해한 뒤 가장 큰 근과 가장 작은 근을 판별하여 더하도록 변형했다.",
    "level": "하",
    "primaryMethod": "인수정리로 $-1$과 $2$를 찾아 조립제법으로 인수분해해 네 근 $-2, -1, 2, 3$을 구한다.",
    "decisiveStep": "네 근 중 최댓값 $3$과 최솟값 $-2$를 정확히 뽑아 합을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "사차방정식 근 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUARTIC_ROOTS",
      "templateKey": "TPL_FACTOR_QUARTIC_EXTREME_SUM",
      "why": "사차방정식 네 근 중 최대·최소 근의 합"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "가장 작은 근의 합은"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리와",
            "evidenceType": "NAMED"
          },
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법에",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식"
          }
        ],
        "condition": []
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
    "points": 3.7,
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
    "category": "원의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "접선",
      "삼각형 넓이"
    ],
    "content": "원 $x^2+y^2=13$ 위의 점 $(-2, 3)$에서의 접선이 $x$축, $y$축과 만나는 점을 각각 $A$, $B$라 할 때, 삼각형 $OAB$의 넓이는? (단, $O$는 원점이다.) [3.7점]",
    "choices": [
      "$\\dfrac{13}{6}$",
      "$\\dfrac{13}{3}$",
      "$\\dfrac{169}{24}$",
      "$\\dfrac{169}{12}$",
      "$\\dfrac{169}{6}$"
    ],
    "answer": "④",
    "solution": "원 $x^2+y^2=13$ 위의 점 $(-2, 3)$에서의 접선의 방정식은 $-2x+3y=13$이다.\n$y=0$을 대입하면 $x=-\\dfrac{13}{2}$이므로 $A\\left(-\\dfrac{13}{2}, 0\\right)$이고,\n$x=0$을 대입하면 $y=\\dfrac{13}{3}$이므로 $B\\left(0, \\dfrac{13}{3}\\right)$이다.\n따라서 삼각형 $OAB$의 넓이는 $\\dfrac{1}{2}\\times \\left|-\\dfrac{13}{2}\\right|\\times \\dfrac{13}{3}=\\dfrac{169}{12}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위 접점에서의 접선과 좌표축이 이루는 삼각형 넓이를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 공식과 x, y절편 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선의 기울기와 절편 곱 대신 좌표축과 이루는 삼각형의 넓이를 구하도록 목표를 전환했다.",
    "level": "중",
    "primaryMethod": "접선 공식 $x_1x+y_1y=r^2$으로 $-2x+3y=13$을 구한 뒤 두 절편의 절댓값 곱의 절반을 계산한다.",
    "decisiveStep": "$x$절편 $-\\dfrac{13}{2}$의 절댓값을 취해 양의 길이로 넓이를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접선과 좌표축 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT_AREA",
      "templateKey": "TPL_TANGENT_AXES_TRIANGLE",
      "why": "원 위의 점 접선과 좌표축 넓이"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이는?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선이",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2=13$"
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "이차부등식",
      "정수"
    ],
    "content": "이차부등식 $x^2+ax+b<0$의 해가 $-2<x<5$일 때, 이차부등식 $bx^2+ax+1>0$을 만족시키는 정수 $x$의 개수는? (단, $a, b$는 상수이다.) [3.7점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "해가 $-2<x<5$이고 $x^2$의 계수가 $1$인 이차부등식은 $(x+2)(x-5)<0$, 즉 $x^2-3x-10<0$이다.\n따라서 $a=-3$, $b=-10$이다.\n이를 $bx^2+ax+1>0$에 대입하면 $-10x^2-3x+1>0$, 즉 $10x^2+3x-1<0$이다.\n$(5x-1)(2x+1)<0$이므로 $-\\dfrac{1}{2}<x<\\dfrac{1}{5}$이다.\n이 범위에 속하는 정수 $x$는 $0$뿐이므로 구하는 개수는 $1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식의 해로부터 계수를 역산해 새로운 이차부등식을 푸는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교와 부호 반전 인수분해만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해의 경계로부터 계수 $a, b$를 역산한 뒤 계수를 뒤집은 이차부등식의 정수 해 개수를 묻는 2단계 변형이다.",
    "level": "하",
    "primaryMethod": "$(x+2)(x-5)<0$ 전개로 $a=-3, b=-10$을 구하고 $-10x^2-3x+1>0$의 부호를 정리해 푼다.",
    "decisiveStep": "양변에 $-1$을 곱해 $10x^2+3x-1<0$으로 바꿀 때 부등호 방향을 반전한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차부등식의 작성",
      "l4": "계수 역산 후 이차부등식 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_INEQ_REVERSE",
      "templateKey": "TPL_COEFF_SWAP_INT_COUNT",
      "why": "이차부등식 계수 역산 및 계수 교체 부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "개수는?"
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 $-2<x<5$"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절댓값 부등식",
    "tags": [
      "방정식과 부등식",
      "절댓값",
      "연립부등식",
      "정수"
    ],
    "content": "부등식 $3\\le |2x-1|<7$을 만족시키는 모든 정수 $x$의 값의 합은? [3.7점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$|2x-1|<7$에서 $-7<2x-1<7$이므로 $-6<2x<8$, 즉 $-3<x<4$이다.\n$|2x-1|\\ge 3$에서 $2x-1\\le -3$ 또는 $2x-1\\ge 3$이므로 $x\\le -1$ 또는 $x\\ge 2$이다.\n두 부등식을 동시에 만족시키는 $x$의 범위는 $-3<x\\le -1$ 또는 $2\\le x<4$이다.\n따라서 정수 $x$는 $-2, -1, 2, 3$이고 그 합은 $(-2)+(-1)+2+3=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양쪽에 경계가 있는 절댓값 부등식의 정수 해를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 두 부등식의 교집합 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 절댓값 부등식에서 양쪽 부등호가 모두 있는 부등식으로 바꾸고 정수 해의 합을 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "$3\\le |2x-1|$과 $|2x-1|<7$을 각각 푼 뒤 공통 범위의 정수 $-2, -1, 2, 3$을 더한다.",
    "decisiveStep": "등호 포함 여부($\\le$ vs $<$)를 구분해 $-3$과 $4$를 제외하고 $-1, 2$를 포함한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "일차부등식",
      "l3": "절댓값을 포함한 부등식",
      "l4": "이중 절댓값 부등식 정수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_DOUBLE_BOUND",
      "templateKey": "TPL_ABS_SANDWICH_INT_SUM",
      "why": "이중 범위 절댓값 부등식 정수 합"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "값의 합은?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "$3\\le |2x-1|<7$",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $3\\le |2x-1|<7$"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_BASIC",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_BASIC",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "연립부등식",
      "문장제",
      "정수"
    ],
    "content": "다음 조건을 모두 만족시키는 모든 정수 $x$의 값의 합은? [3.9점]<br><div class='note-box'>(가) $x$에 $2$를 더한 값의 $3$배는 $x$의 $5$배보다 작다.<br>(나) $x$의 $4$배에서 $3$을 뺀 값은 $2x+11$보다 크지 않다.</div>",
    "choices": [
      "$15$",
      "$18$",
      "$20$",
      "$22$",
      "$25$"
    ],
    "answer": "④",
    "solution": "조건 (가)에서 $3(x+2)<5x$이므로 $3x+6<5x$, 즉 $2x>6$에서 $x>3$이다.\n조건 (나)에서 $4x-3\\le 2x+11$이므로 $2x\\le 14$, 즉 $x\\le 7$이다.\n따라서 $3<x\\le 7$이고 이를 만족시키는 정수 $x$는 $4, 5, 6, 7$이다.\n구하는 합은 $4+5+6+7=22$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "문장 조건을 연립일차부등식으로 세워 푸는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 일차부등식의 공통 범위 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유일한 정수 하나를 찾던 원본과 달리 구간 내 모든 정수 $4, 5, 6, 7$의 합을 구하도록 목표를 전환했다.",
    "level": "하",
    "primaryMethod": "조건 (가), (나)를 $3(x+2)<5x$와 $4x-3\\le 2x+11$로 세워 $3<x\\le 7$을 얻는다.",
    "decisiveStep": "'작다($<$)'와 '크지 않다($\\le$)'의 등호 유무를 정확히 구분한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "일차부등식",
      "l3": "연립일차부등식",
      "l4": "문장제 연립일차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINEAR_SYSTEM_WORD",
      "templateKey": "TPL_WORD_INEQ_INT_SUM",
      "why": "문장제 연립일차부등식 정수 합"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "값의 합은?"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "조건 (가)에서",
            "evidenceType": "NONE"
          }
        ],
        "given": [],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
          }
        ]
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_BASIC",
    "conceptClusterKey": "H15-SA-05-EQUATION_BASIC",
    "category": "방정식과 부등식 > 이차함수의 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$-1\\le x\\le 3$일 때, 이차함수 $f(x)=x^2-2ax+4a-5$의 최솟값이 $-1$이다. 이 범위에서 $f(x)$의 최댓값은? (단, $-1\\le a\\le 3$인 상수이다.) [3.9점]",
    "choices": [
      "$0$",
      "$3$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$f(x)=(x-a)^2-a^2+4a-5$의 축은 $x=a$이고 $-1\\le a\\le 3$이므로 최솟값은 $f(a)=-a^2+4a-5$이다.\n$-a^2+4a-5=-1$에서 $a^2-4a+4=(a-2)^2=0$이므로 $a=2$이다.\n따라서 $f(x)=(x-2)^2-1$이고, $-1\\le x\\le 3$에서 축 $x=2$로부터 더 먼 경계는 $x=-1$이다.\n구하는 최댓값은 $f(-1)=(-1-2)^2-1=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "축의 위치 조건이 주어진 이차함수의 최솟값으로부터 계수를 역산해 최댓값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형과 양 끝 경계값 비교만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 최솟값 $-1$로부터 미정계수 $a=2$를 역산한 뒤 같은 구간에서 최댓값을 구하도록 구조를 전환했다.",
    "level": "중",
    "primaryMethod": "표준형 $f(x)=(x-a)^2-a^2+4a-5$의 꼭짓점 $y$좌표가 $-1$임을 이용해 $a=2$를 구한다.",
    "decisiveStep": "축 $x=2$가 구간 $[-1, 3]$의 중심보다 오른쪽에 있으므로 $x=-1$에서 최댓값을 가짐을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "최솟값 조건으로 계수 역산 후 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_MIN_TO_MAX",
      "templateKey": "TPL_REVERSE_PARAM_VERTEX",
      "why": "최솟값에서 미정계수 역산 후 최댓값"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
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
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $-1$"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "이 범위에서"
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
    "category": "방정식과 부등식 > 이차함수와 직선의 위치 관계",
    "tags": [
      "방정식과 부등식",
      "이차함수",
      "직선",
      "근과 계수의 관계"
    ],
    "content": "이차함수 $y=x^2-4x+k$의 그래프와 직선 $y=2x-5$가 서로 다른 두 점 $A$, $B$에서 만난다. 선분 $AB$의 중점의 $x$좌표를 $p$라 하고, 두 점 $A$, $B$의 $x$좌표의 차가 $4$일 때, $p+k$의 값은? (단, $k$는 상수이다.) [4.1점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$x^2-4x+k=2x-5$를 정리하면 $x^2-6x+(k+5)=0$이다.\n두 교점 $A$, $B$의 $x$좌표를 $\\alpha, \\beta$라 하면 근과 계수의 관계에 의하여 $\\alpha+\\beta=6$, $\\alpha\\beta=k+5$이다.\n선분 $AB$의 중점의 $x$좌표는 $p=\\dfrac{\\alpha+\\beta}{2}=3$이다.\n또한 $|\\alpha-\\beta|=4$이므로 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=36-4(k+5)=16$이다.\n$4(k+5)=20$에서 $k=0$이다. (판별식 $\\dfrac{D}{4}=9-5=4>0$으로 서로 다른 두 실근을 갖는다.)\n따라서 $p+k=3+0=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 두 교점의 중점 및 x좌표 차를 이용하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 곱셈 공식 변형만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 판별식 부등식 대신 교점 중점 $x$좌표와 두 교점 $x$좌표의 차를 결합해 상수 $k$를 역산하도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "연립한 이차방정식 $x^2-6x+k+5=0$에 근과 계수의 관계를 적용해 $p$와 $k$를 구한다.",
    "decisiveStep": "$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=16$으로 $k=0$을 구하고 판별식 양수 여부를 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수와 직선",
      "l4": "교점의 중점과 거리 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARABOLA_LINE_CHORD",
      "templateKey": "TPL_VIETA_X_DIFF",
      "why": "이차함수와 직선 교점 x좌표 차와 중점"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$p+k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선"
          }
        ],
        "condition": []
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동 > 평행이동과 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "평행이동"
    ],
    "content": "원 $(x-1)^2+(y+4)^2=7$을 직선 $y=x$에 대하여 대칭이동한 후, $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하였더니 처음 원과 일치하였다. 이때 $a-b$의 값은? [4.1점]",
    "choices": [
      "$10$",
      "$5$",
      "$0$",
      "$-5$",
      "$-10$"
    ],
    "answer": "①",
    "solution": "처음 원의 중심은 $(1, -4)$이다.\n이 점을 직선 $y=x$에 대하여 대칭이동한 점의 좌표는 $(-4, 1)$이다.\n다시 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하면 중심의 좌표는 $(-4+a, 1+b)$이다.\n이 원이 처음 원과 일치하므로 $(-4+a, 1+b)=(1, -4)$에서 $a=5$, $b=-5$이다.\n따라서 $a-b=5-(-5)=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 중심에 대한 대칭이동과 평행이동의 합성을 계산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심 좌표의 이동 추적만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭을 직선 $y=x$ 대칭으로 바꾸고 평행이동과의 순서를 뒤집어 중심 일치 조건을 묻도록 변형했다.",
    "level": "중",
    "primaryMethod": "원의 중심 $(1, -4)$를 $y=x$에 대칭이동한 $(-4, 1)$에 $(a, b)$를 더해 $(1, -4)$와 같다고 둔다.",
    "decisiveStep": "$y=x$ 대칭 시 $x$좌표와 $y$좌표가 바뀜을 적용해 $(-4, 1)$을 먼저 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동과 대칭이동",
      "l4": "원의 중심 이동 일치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_COMPOSITE_MOVE",
      "templateKey": "TPL_YX_SYM_THEN_SHIFT",
      "why": "y=x 대칭 후 평행이동으로 자기 자신"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "좌표",
            "src": "solution",
            "quote": "좌표는",
            "evidenceType": "NONE"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동한",
            "evidenceType": "DIRECT"
          },
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동하였더니",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-1)^2+(y+4)^2=7$"
          }
        ],
        "condition": []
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절댓값 부등식",
    "tags": [
      "방정식과 부등식",
      "절댓값",
      "부등식",
      "정수"
    ],
    "content": "부등식 $|x-2|+2|x+1|\\le 7$을 만족시키는 모든 정수 $x$의 개수는? [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "(i) $x<-1$일 때: $-(x-2)-2(x+1)\\le 7$에서 $-3x\\le 7$, 즉 $x\\ge -\\dfrac{7}{3}$이므로 $-\\dfrac{7}{3}\\le x<-1$이다.\n(ii) $-1\\le x<2$일 때: $-(x-2)+2(x+1)\\le 7$에서 $x+4\\le 7$, 즉 $x\\le 3$이므로 $-1\\le x<2$이다.\n(iii) $x\\ge 2$일 때: $(x-2)+2(x+1)\\le 7$에서 $3x\\le 7$, 즉 $x\\le \\dfrac{7}{3}$이므로 $2\\le x\\le \\dfrac{7}{3}$이다.\n(i)~(iii)을 합치면 $-\\dfrac{7}{3}\\le x\\le \\dfrac{7}{3}$이므로 정수 $x$는 $-2, -1, 0, 1, 2$의 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 개의 절댓값 기호를 포함한 일차부등식을 구간별로 나누어 푸는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3개 구간 분류 및 부등식 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌우변에 나뉘어 있던 절댓값을 한쪽 변에 모으고 계수와 부호를 바꾸어 세 구간을 모두 꼼꼼히 따지도록 변형했다.",
    "level": "중",
    "primaryMethod": "$x=-1, 2$를 기준으로 세 구간으로 나누어 절댓값을 벗긴 뒤 합집합을 구한다.",
    "decisiveStep": "각 구간에서 구한 해와 해당 구간 조건의 교집합을 정확히 취한 뒤 합친다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "일차부등식",
      "l3": "절댓값을 포함한 부등식",
      "l4": "절댓값 2개 구간 분류"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_ABS_INEQ",
      "templateKey": "TPL_THREE_INTERVAL_INT_COUNT",
      "why": "절댓값 2개 부등식 정수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "개수는?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "$|x-2|+2|x+1|\\le 7$",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|x-2|+2|x+1|\\le 7$"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 도형의 활용",
    "tags": [
      "도형의 방정식",
      "이등변삼각형",
      "직사각형",
      "이차함수",
      "최댓값"
    ],
    "content": "밑변 $BC$의 길이가 $10$, 높이가 $6$인 이등변삼각형 $ABC$에 내접하고 한 변이 밑변 $BC$ 위에 있는 직사각형 $DEFG$의 넓이가 최대일 때, 이 직사각형 $DEFG$의 둘레의 길이는? [4.2점]",
    "choices": [
      "$15$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "②",
    "solution": "직사각형 $DEFG$에서 밑변 $BC$ 위에 놓인 변의 길이를 $x$ ($0<x<10$), 높이를 $y$ ($0<y<6$)라 하자.\n삼각형의 닮음에 의하여 $x:10=(6-y):6$이므로 $6x=60-10y$, 즉 $y=6-\\dfrac{3}{5}x$이다.\n직사각형의 넓이는 $S=xy=x\\left(6-\\dfrac{3}{5}x\\right)=-\\dfrac{3}{5}(x-5)^2+15$이다.\n따라서 넓이가 최대일 때는 $x=5$, $y=6-3=3$일 때이다.\n구하는 둘레의 길이는 $2(x+y)=2(5+3)=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이등변삼각형에 내접하는 직사각형의 치수가 발문에 완전히 주어져 별도 도형 없이 풀 수 있는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "닮음비 식과 이차함수 표준형 최댓값 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최대 넓이 자체를 묻던 것에서 넓이가 최대가 되는 순간의 직사각형 둘레의 길이를 구하도록 목표를 전환했다.",
    "level": "중",
    "primaryMethod": "닮음비 $x:10=(6-y):6$으로 넓이 $S(x)$의 이차함수를 세워 최대가 되는 $x=5, y=3$을 찾는다.",
    "decisiveStep": "넓이의 최댓값 $15$가 아니라 그때의 $x=5, y=3$으로 둘레 $2(x+y)=16$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "도형의 성질 활용",
      "l4": "삼각형 내접 직사각형 최대 둘레"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INSCRIBED_RECT_MAX",
      "templateKey": "TPL_MAX_AREA_PERIMETER",
      "why": "내접 직사각형 넓이 최대일 때 둘레"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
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
            "quote": "넓이가 최대일 때"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "직사각형의 넓이는",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "이등변삼각형",
            "src": "stem",
            "quote": "이등변삼각형 $ABC$"
          },
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $DEFG$"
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
    "category": "원의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "접선",
      "오류 찾기"
    ],
    "content": "점 $(4, 3)$에서 원 $(x-1)^2+(y+2)^2=9$에 그은 접선의 방정식을 구하는 다음 과정 중 처음으로 틀린 곳은? [4.4점]<br><div class='note-box'>ㄱ. 접선은 직선이므로 접선의 방정식을 $y=m(x-4)+3$으로 둔다. (단, $m$은 기울기)<br>ㄴ. 직선 $mx-y-4m+3=0$과 원의 중심 $(1, -2)$ 사이의 거리가 반지름 $3$과 같으므로 $|-3m+5|=3\\sqrt{m^2+1}$이다.<br>ㄷ. 양변을 제곱하여 정리하면 $9m^2-30m+25=9m^2+9$이므로 $m=\\dfrac{8}{15}$이다.<br>ㄹ. 따라서 접선의 방정식은 $y=\\dfrac{8}{15}(x-4)+3$ 하나뿐이다.<br>ㅁ. 이를 정리하면 $8x-15y+13=0$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄹ",
      "ㅁ"
    ],
    "answer": "①",
    "solution": "점 $(4, 3)$은 원 $(x-1)^2+(y+2)^2=9$ 밖의 점이고, 중심 $(1, -2)$에서 직선 $x=4$까지의 거리는 $|4-1|=3$으로 반지름과 같으므로 직선 $x=4$도 접선이다.\nㄱ에서 접선의 방정식을 기울기 $m$이 존재하는 $y=m(x-4)+3$ 꼴로만 두면 $x$축에 수직인 접선 $x=4$를 놓치게 되므로 처음으로 틀린 곳은 ㄱ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 밖의 점에서 그은 접선 풀이 과정의 오류를 찾는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 접선 x=4의 존재 확인만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 중심의 원과 판별식 풀이 대신 평행이동된 원과 중심-직선 거리 공식 풀이로 오류 찾기 구조를 전면 재설계했다.",
    "level": "중",
    "primaryMethod": "원 중심 $(1, -2)$와 반지름 $3$에서 수직선 $x=4$가 접선임을 확인해 기울기 가정 단계 ㄱ의 누락을 찾는다.",
    "decisiveStep": "$m^2$항이 소거되어 $m$이 하나만 나왔을 때 직선 $x=4$가 또 다른 접선임을 알아챈다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "원 밖 점 접선 수직선 누락 오류"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_ERROR_FIND",
      "templateKey": "TPL_MISSING_VERTICAL_TANGENT",
      "why": "원 밖 점 접선 풀이 오류 찾기"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선의 방정식을"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리는",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-1)^2+(y+2)^2=9$"
          },
          {
            "term": "점",
            "src": "stem",
            "quote": "점 $(4, 3)$"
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 부등식과 도형의 성질",
    "tags": [
      "방정식과 부등식",
      "절댓값",
      "이차부등식",
      "대칭이동"
    ],
    "content": "<보기>에서 옳은 것만을 있는 대로 고른 것은? [4.4점]<br><div class='note-box'>ㄱ. 부등식 $|x-3|\\ge -2$의 해는 모든 실수이다.<br>ㄴ. 이차부등식 $x^2-4x+5\\le 0$의 해는 없다.<br>ㄷ. 원 $(x-1)^2+(y+2)^2=4$를 $x$축에 대하여 대칭이동한 원은 원점을 지난다.</div>",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. 모든 실수 $x$에 대하여 $|x-3|\\ge 0>-2$이므로 부등식 $|x-3|\\ge -2$의 해는 모든 실수이다. (참)\nㄴ. $x^2-4x+5=(x-2)^2+1\\ge 1>0$이므로 $x^2-4x+5\\le 0$을 만족시키는 실수 $x$는 없다. (참)\nㄷ. 원 $(x-1)^2+(y+2)^2=4$를 $x$축에 대하여 대칭이동한 원의 방정식은 $(x-1)^2+(-y+2)^2=4$, 즉 $(x-1)^2+(y-2)^2=4$이다. $(0, 0)$을 대입하면 $(0-1)^2+(0-2)^2=5\\ne 4$이므로 원점을 지나지 않는다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 부등식, 이차부등식, 원의 대칭이동에 대한 참·거짓 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 보기의 대수적 검증만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 보기의 부등호 방향과 도형 성질을 모두 새로 구성하여 완전제곱식 판정과 대칭이동 원점 통과 여부를 묻도록 변형했다.",
    "level": "중",
    "primaryMethod": "ㄱ은 절댓값의 비음수성, ㄴ은 완전제곱식 $(x-2)^2+1>0$, ㄷ은 $y\\to -y$ 대입 후 $(0,0)$ 확인으로 판별한다.",
    "decisiveStep": "ㄷ에서 $x$축 대칭 후 $(0,0)$을 대입해 좌변 $5\\ne 4$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "부등식의 해의 존재",
      "l4": "부등식·도형 참거짓 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INEQ_TF_SET",
      "templateKey": "TPL_THREE_STATEMENTS_MIXED",
      "why": "부등식과 원 대칭이동 참거짓"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해는"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동한",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|x-3|\\ge -2$"
          },
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $x^2-4x+5\\le 0$"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-1)^2+(y+2)^2=4$"
          }
        ],
        "condition": []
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
    "points": 4.6,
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
    "category": "방정식과 부등식 > 삼차방정식의 허근",
    "tags": [
      "방정식과 부등식",
      "삼차방정식",
      "허근",
      "오메가"
    ],
    "content": "삼차방정식 $x^3=-8$의 한 허근을 $\\omega$라 할 때, $\\omega^2-2\\omega+\\dfrac{16}{\\omega^2}-\\dfrac{8}{\\omega}$의 값은? [4.6점]",
    "choices": [
      "$-2$",
      "$-4$",
      "$-6$",
      "$-8$",
      "$-10$"
    ],
    "answer": "④",
    "solution": "$x^3+8=(x+2)(x^2-2x+4)=0$에서 $\\omega$는 허근이므로 $\\omega^3=-8$이고 $\\omega^2-2\\omega+4=0$, 즉 $\\omega^2-2\\omega=-4$이다.\n또한 $\\omega^3=-8$이므로 $\\dfrac{16}{\\omega^2}=\\dfrac{16\\omega}{\\omega^3}=-2\\omega$, $-\\dfrac{8}{\\omega}=\\dfrac{\\omega^3}{\\omega}=\\omega^2$이다.\n따라서 $\\omega^2-2\\omega+\\dfrac{16}{\\omega^2}-\\dfrac{8}{\\omega}=(\\omega^2-2\\omega)+(-2\\omega+\\omega^2)=2(\\omega^2-2\\omega)=2(-4)=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 허근 성질을 이용한 식의 값 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 차수 낮추기 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=a^3$ 형태를 $x^3=-8$로 부호를 바꾸고 역수항이 포함된 4항식의 값을 구하도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "$\\omega^3=-8$을 이용해 분모의 $\\omega, \\omega^2$을 분자로 올리고 $\\omega^2-2\\omega=-4$를 대입한다.",
    "decisiveStep": "$-\\dfrac{8}{\\omega}=\\dfrac{\\omega^3}{\\omega}=\\omega^2$으로 부호를 정확히 처리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 허근",
      "l4": "x^3=-8의 허근 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CUBIC_OMEGA_NEG",
      "templateKey": "TPL_OMEGA_NEG8_EXPR",
      "why": "x^3=-8 허근 식 계산"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$x^3+8=(x+2)(x^2-2x+4)=0$",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3=-8$"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "도형의 방정식 > 원의 이동과 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "대칭이동",
      "동시에 접하는 원"
    ],
    "content": "원 $C:(x-2)^2+(y-4)^2=2$를 직선 $y=-x$에 대하여 대칭이동한 원을 $C'$이라 하자. 두 원 $C$, $C'$에 동시에 접하는 원 중 넓이가 가장 작은 원의 넓이는? [4.6점]",
    "choices": [
      "$2\\pi$",
      "$4\\pi$",
      "$5\\pi$",
      "$6\\pi$",
      "$8\\pi$"
    ],
    "answer": "⑤",
    "solution": "원 $C$의 중심은 $O_1(2,4)$, 반지름은 $\\sqrt2$이다.\n직선 $y=-x$에 대하여 대칭이동하면 중심은 $O_2(-4,-2)$이고 반지름은 그대로 $\\sqrt2$이다.\n따라서 $O_1O_2=\\sqrt{6^2+6^2}=6\\sqrt2$이다.\n\n두 원에 동시에 접하는 임의의 원의 중심을 $X$, 반지름을 $R$이라 하자.\n외접하면 중심 거리는 $R+\\sqrt2$이고, 내접하면 $|R-\\sqrt2|$이다.\n어느 경우든 $XO_1\\le R+\\sqrt2$, $XO_2\\le R+\\sqrt2$이다.\n삼각부등식에서\n$6\\sqrt2=O_1O_2\\le XO_1+XO_2\\le2(R+\\sqrt2)$이므로 $R\\ge2\\sqrt2$이다.\n이제 중심을 $O_1O_2$의 중점 $X=(-1,1)$, 반지름을 $R=2\\sqrt2$로 잡는다.\n$XO_1=XO_2=3\\sqrt2=R+\\sqrt2$이므로 이 원은 두 원에 모두 외접한다.\n따라서 최소 반지름 $2\\sqrt2$가 달성되고, 최소 넓이는 $\\pi(2\\sqrt2)^2=8\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 원의 중심 거리와 반지름을 이용해 동시에 접하는 최소 원의 넓이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리와 지름 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축을 직선 $y=x$에서 $y=-x$로 바꾸고 중심 사분면을 이동시켜 부호 처리까지 확인하도록 변형했다.",
    "level": "중",
    "primaryMethod": "원 $C$의 중심 $(2, 4)$를 $y=-x$에 대칭이동한 $(-4, -2)$와의 거리 $6\\sqrt{2}$에서 $2\\sqrt{2}$를 빼 최소 지름을 구한다.",
    "decisiveStep": "지름 $4\\sqrt{2}$를 반으로 나눈 반지름 $2\\sqrt{2}$로 넓이 $8\\pi$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "직선 대칭이동",
      "l4": "두 원에 동시에 접하는 최소 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_CIRCLES_MIN_TANGENT",
      "templateKey": "TPL_Y_NEG_X_SYM_MIN_CIRCLE",
      "why": "y=-x 대칭이동 두 원 최소 동시 접원"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "원의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동한",
            "evidenceType": "DIRECT"
          },
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리는",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $C:(x-2)^2+(y-4)^2=2$"
          }
        ],
        "condition": []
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "내분점",
      "외분점",
      "대칭이동"
    ],
    "content": "좌표평면 위의 점 $M(2, -1)$이 아닌 임의의 점 $A$를 점 $M$에 대하여 대칭이동한 점을 $B$라 하자. 선분 $AB$를 $2:1$로 내분하는 점을 $P$, $2:1$로 외분하는 점을 $Q$라 할 때, 선분 $PQ$를 $1:9$로 외분하는 점의 좌표를 $(a, b)$라 하자. $a+b$의 값은? [4.6점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "알 수 없다"
    ],
    "answer": "②",
    "solution": "점 $A$의 좌표를 $(x_1, y_1)$이라 하면 점 $M(2, -1)$이 선분 $AB$의 중점이므로 $B(4-x_1, -2-y_1)$이다.\n선분 $AB$를 $2:1$로 내분하는 점 $P$의 좌표는 $\\left(\\dfrac{2(4-x_1)+x_1}{3}, \\dfrac{2(-2-y_1)+y_1}{3}\\right)=\\left(\\dfrac{8-x_1}{3}, \\dfrac{-4-y_1}{3}\\right)$이다.\n선분 $AB$를 $2:1$로 외분하는 점 $Q$의 좌표는 $(2(4-x_1)-x_1, 2(-2-y_1)-y_1)=(8-3x_1, -4-3y_1)$이다.\n선분 $PQ$를 $1:9$로 외분하는 점의 좌표 $(a, b)$는\n$a=\\dfrac{1\\cdot(8-3x_1)-9\\cdot\\dfrac{8-x_1}{3}}{1-9}=\\dfrac{8-3x_1-24+3x_1}{-8}=\\dfrac{-16}{-8}=2$,\n$b=\\dfrac{1\\cdot(-4-3y_1)-9\\cdot\\dfrac{-4-y_1}{3}}{1-9}=\\dfrac{-4-3y_1+12+3y_1}{-8}=\\dfrac{8}{-8}=-1$이다.\n따라서 임의의 점 $A$에 관계없이 $(a, b)=(2, -1)$이므로 $a+b=2+(-1)=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "임의의 점 A에 대한 점대칭과 내분·외분점 연산으로 상수 좌표를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 대입 및 문자 소거 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭이 아닌 일반 점 $M(2, -1)$ 대칭으로 확장하여 내분·외분 후에도 $A$가 소거되어 $M$으로 수렴함을 보이도록 심화했다.",
    "level": "상",
    "primaryMethod": "$A(x_1, y_1)$과 대칭점 $B(4-x_1, -2-y_1)$로 $P, Q$를 표현한 뒤 $1:9$ 외분 공식에서 $x_1, y_1$이 소거됨을 확인한다.",
    "decisiveStep": "외분 분자에서 $-3x_1+3x_1=0$으로 미지수가 완전히 소거되어 $(2, -1)$이 됨을 보인다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "내분점과 외분점",
      "l4": "점대칭과 내분·외분점 불변량"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INDEPENDENT_DIV_POINT",
      "templateKey": "TPL_POINT_SYM_INVARIANT",
      "why": "일반 점 M 대칭 내분·외분 불변점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "점의 좌표를"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "내분하는 점",
            "evidenceType": "DIRECT"
          },
          {
            "term": "외분",
            "src": "stem",
            "quote": "외분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "점 $M(2, -1)$"
          }
        ],
        "condition": []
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
    "points": 4.8,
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
    "category": "방정식과 부등식 > 이차함수와 직선",
    "tags": [
      "방정식과 부등식",
      "이차함수",
      "접선",
      "항등식"
    ],
    "content": "이차함수 $y=x^2-2(a+k-1)x+k^2+2k+b-3$의 그래프가 실수 $k$의 값에 관계없이 직선 $y=2x-1$에 항상 접할 때, 실수 $a, b$에 대하여 $a+b$의 값은? [4.8점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "이차함수와 직선 $y=2x-1$이 접하므로 방정식 $x^2-2(a+k-1)x+k^2+2k+b-3=2x-1$,\n즉 $x^2-2(a+k)x+k^2+2k+b-2=0$이 중근을 갖는다.\n판별식 $\\dfrac{D}{4}=(a+k)^2-(k^2+2k+b-2)=0$을 $k$에 대하여 정리하면\n$2(a-1)k+(a^2-b+2)=0$이다.\n이 식이 실수 $k$의 값에 관계없이 항상 성립하므로 $a-1=0$, $a^2-b+2=0$이다.\n따라서 $a=1$, $b=3$이므로 $a+b=1+3=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 k에 대한 항등식 조건과 이차함수-직선의 접선 조건을 결합한 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 k에 대한 항등식 계수 비교만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축에 접하는 조건을 기울기가 있는 직선 $y=2x-1$에 항상 접하는 조건으로 확장했다.",
    "level": "중",
    "primaryMethod": "두 식을 연립한 방정식의 판별식 $D/4=0$을 $k$에 대한 항등식으로 정리해 $a, b$를 구한다.",
    "decisiveStep": "$2x-1$을 이항해 일차항 계수를 $-2(a+k)$로 깔끔히 정리한 뒤 판별식을 적용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수와 직선",
      "l4": "k에 관계없이 직선에 접할 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_IDENTITY_TANGENT_LINE",
      "templateKey": "TPL_TANGENT_LINE_ALL_K",
      "why": "k에 관계없이 직선에 접하는 이차함수"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "solution",
            "quote": "a+b",
            "evidenceType": "NONE"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x-1$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_BASIC",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_BASIC",
    "category": "여러 가지 부등식 > 연립이차부등식",
    "tags": [
      "방정식과 부등식",
      "연립이차부등식",
      "매개변수",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases} x^2-2x-3>0 \\\\ x^2-(a+1)x+a\\le 0 \\end{cases}$을 만족시키는 정수 $x$의 개수가 $2$가 되도록 하는 모든 실수 $a$의 값의 범위는? [4.9점]",
    "choices": [
      "$-4<a\\le -3$ 또는 $5\\le a<6$",
      "$-4\\le a<-3$ 또는 $5<a\\le 6$",
      "$-3<a\\le -2$ 또는 $4\\le a<5$",
      "$5\\le a<6$",
      "$5<a\\le 6$"
    ],
    "answer": "①",
    "solution": "첫째 부등식 $x^2-2x-3>0$에서 $(x-3)(x+1)>0$이므로 $x<-1$ 또는 $x>3$이다.\n둘째 부등식은 $(x-1)(x-a)\\le 0$이다.\n(i) $a\\ge 1$일 때: $1\\le x\\le a$이므로 첫째 부등식과의 공통 범위는 $3<x\\le a$이다.\n이 안에 정수 $x$가 $2$개($4, 5$)가 되려면 $5\\le a<6$이다.\n(ii) $a<1$일 때: $a\\le x\\le 1$이므로 첫째 부등식과의 공통 범위는 $a\\le x<-1$이다.\n이 안에 정수 $x$가 $2$개($-3, -2$)가 되려면 $-4<a\\le -3$이다.\n(i), (ii)에 의하여 실수 $a$의 값의 범위는 $-4<a\\le -3$ 또는 $5\\le a<6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 부등식의 대소 관계에 따라 경우를 나누어 정수 해 2개 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a>=1과 a<1 두 경우 분류 및 경계 등호 판별만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 해가 $1$개이던 원본과 달리 정수 해가 $2$개일 때 $a\\ge 1$과 $a<1$ 두 방향 모두 가능한 범위를 구하도록 심화했다.",
    "level": "상",
    "primaryMethod": "둘째 부등식 $(x-1)(x-a)\\le 0$의 해를 $a\\ge 1$과 $a<1$로 나누어 $3<x\\le a$와 $a\\le x<-1$에서 각각 정수 2개 조건을 세운다.",
    "decisiveStep": "등호 포함 부등식 $\\le 0$에서 경계 $5\\le a<6$과 $-4<a\\le -3$의 등호 유무를 정확히 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "양방향 경계 정수 2개 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_QUAD_TWO_INTS",
      "templateKey": "TPL_BILATERAL_PARAM_BOUND",
      "why": "연립이차부등식 정수 2개 양방향 범위"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_EXACT_INT_COUNT",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "개수가 $2$가"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
          }
        ]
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
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 절대부등식",
    "tags": [
      "방정식과 부등식",
      "이차부등식",
      "항상 성립",
      "판별식"
    ],
    "content": "이차방정식 $x^2+2mx+4m+5=0$이 실근을 갖고, 모든 실수 $x$에 대하여 부등식 $(m+4)x^2-2(m+4)x+9>0$이 성립하도록 하는 모든 정수 $m$의 값의 합은? [5.1점]",
    "choices": [
      "$-12$",
      "$-11$",
      "$-10$",
      "$-8$",
      "$-6$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2+2mx+4m+5=0$이 실근을 가지므로 $\\dfrac{D_1}{4}=m^2-(4m+5)\\ge 0$, 즉 $(m-5)(m+1)\\ge 0$에서 $m\\le -1$ 또는 $m\\ge 5$이다.\n또한 모든 실수 $x$에 대하여 $(m+4)x^2-2(m+4)x+9>0$이 성립하려면:\n(i) $m=-4$일 때: $0\\cdot x^2-0\\cdot x+9=9>0$이므로 항상 성립한다.\n(ii) $m\\ne -4$일 때: $m+4>0$이고 $\\dfrac{D_2}{4}=(m+4)^2-9(m+4)=(m+4)(m-5)<0$이어야 하므로 $-4<m<5$이다.\n(i), (ii)에서 $-4\\le m<5$이다.\n두 조건의 공통 범위는 $-4\\le m\\le -1$이므로 정수 $m$은 $-4, -3, -2, -1$이고 그 합은 $-10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실근 조건과 최고차항 계수 0 포함 절대부등식 조건을 연립하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 m=-4 경계 확인만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차계수가 $0$이 되는 $m=-4$의 성립 여부를 반드시 포함해야 정답이 나오도록 음수 정수 범위로 재설계했다.",
    "level": "상",
    "primaryMethod": "실근 판별식 $D_1/4\\ge 0$과 부등식의 $m=-4$ 경우 및 $D_2/4<0$의 공통 범위를 구한다.",
    "decisiveStep": "문제에서 '이차부등식'이 아니라 '부등식'이라 했으므로 $m=-4$일 때 $9>0$이 성립함을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "모든 실수에 대해 성립하는 부등식",
      "l4": "최고차항 계수 0 포함 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ALWAYS_POS_WITH_ZERO_COEFF",
      "templateKey": "TPL_INCLUDE_ZERO_LEADING_COEFF",
      "why": "부등식 최고차항 0 포함 절대부등식"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_ROOTS",
      "COND_INTEGER",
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
            "quote": "값의 합은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D_1}{4}=m^2-(4m+5)\\ge 0$",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식"
          },
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을"
          },
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x$"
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
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식 > 연립이차방정식",
    "tags": [
      "서술형",
      "연립방정식",
      "인수분해",
      "순서쌍"
    ],
    "content": "[서술형 1] 연립방정식 $\\begin{cases} x^2-xy-2y^2=0 \\\\ 2x^2+xy+y^2=22 \\end{cases}$을 만족시키는 순서쌍 $(x, y)$를 모두 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$(2\\sqrt{2},\\sqrt{2}),\\ (-2\\sqrt{2},-\\sqrt{2}),\\ (-\\sqrt{11},\\sqrt{11}),\\ (\\sqrt{11},-\\sqrt{11})$",
    "solution": "첫째 식을 인수분해하면 $(x-2y)(x+y)=0$이므로 $x=2y$ 또는 $x=-y$이다.\n(i) $x=2y$를 둘째 식에 대입하면 $2(2y)^2+(2y)y+y^2=11y^2=22$, 즉 $y^2=2$이므로 $y=\\pm\\sqrt{2}$이다.\n따라서 $(x, y)=(2\\sqrt{2}, \\sqrt{2})$ 또는 $(-2\\sqrt{2}, -\\sqrt{2})$이다.\n(ii) $x=-y$를 둘째 식에 대입하면 $2(-y)^2+(-y)y+y^2=2y^2=22$, 즉 $y^2=11$이므로 $y=\\pm\\sqrt{11}$이다.\n따라서 $(x, y)=(-\\sqrt{11}, \\sqrt{11})$ 또는 $(\\sqrt{11}, -\\sqrt{11})$이다.\n그러므로 구하는 순서쌍 $(x, y)$는 $(2\\sqrt{2}, \\sqrt{2})$, $(-2\\sqrt{2}, -\\sqrt{2})$, $(-\\sqrt{11}, \\sqrt{11})$, $(\\sqrt{11}, -\\sqrt{11})$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동차 일차식 인수분해와 비대칭 이차식을 연립하는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=2y, x=-y 두 경우 대입 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘째 식을 단순 원 $x^2+y^2=k$ 대신 $2x^2+xy+y^2=22$ 형태로 바꾸어 대입 계산 능력을 점검하도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "첫째 식을 $(x-2y)(x+y)=0$으로 인수분해한 뒤 $x=2y$, $x=-y$를 둘째 식에 각각 대입한다.",
    "decisiveStep": "$x=-y$일 때 $(x, y)$의 부호가 서로 반대임을 주의해 순서쌍을 빠짐없이 적는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "인수분해형 연립이차방정식 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_FACTOR_SUB",
      "templateKey": "TPL_ASYM_SECOND_EQ_PAIRS",
      "why": "인수분해형 연립이차방정식 비대칭 대입"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [],
        "condition": []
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
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-QUADRATIC_SOLVING",
    "conceptClusterKey": "H15-SA-05-QUADRATIC_SOLVING",
    "category": "방정식과 부등식 > 이차방정식의 근의 위치",
    "tags": [
      "서술형",
      "이차방정식",
      "근의 분리",
      "자연수"
    ],
    "content": "[서술형 2] 이차방정식 $ax^2-bx+3c=0$이 다음 조건을 모두 만족시킬 때, $a, b, c$의 값을 각각 구하는 과정을 서술하시오. [7점]<br><div class='note-box'>(가) $a, b, c$는 한 자리 자연수이다.<br>(나) 주어진 이차방정식의 두 근을 $\\alpha, \\beta$라 할 때, $1<\\alpha<2$, $4<\\beta<5$이다.</div>",
    "choices": [],
    "answer": "$a=1,\\ b=6,\\ c=2$",
    "solution": "$f(x)=ax^2-bx+3c$라 하자. $a>0$이고 $1<\\alpha<2$, $4<\\beta<5$이므로 $f(1)>0$, $f(2)<0$, $f(4)<0$, $f(5)>0$이어야 한다.\n각 식에 대입하면\n$f(1)=a-b+3c>0 \\implies b<a+3c$,\n$f(2)=4a-2b+3c<0 \\implies 2b>4a+3c$,\n$f(4)=16a-4b+3c<0 \\implies 4b>16a+3c$,\n$f(5)=25a-5b+3c>0 \\implies 5b<25a+3c$이다.\n따라서 $4a+\\dfrac{3}{4}c<b<5a+\\dfrac{3}{5}c$이고 동시에 $b<a+3c$이다.\n$a, b, c$가 한 자리 자연수($1\\le a, b, c\\le 9$)이므로:\n(i) $a\\ge 3$이면 $b>12+\\dfrac{3}{4}c>9$이므로 불가능하다.\n(ii) $a=2$이면 $8+\\dfrac{3}{4}c<b<10+\\dfrac{3}{5}c$에서 $c=1$일 때 $8.75<b<10.6$이므로 $b=9$이나, $b<2+3(1)=5$에 모순이다. ($c\\ge 2$이면 $b>9.5$로 불가)\n(iii) $a=1$이면 $4+\\dfrac{3}{4}c<b<5+\\dfrac{3}{5}c$이고 $b<1+3c$이다.\n$c=1$이면 $4.75<b<5.6$에서 $b=5$이나 $b<4$에 모순이다.\n$c=2$이면 $5.5<b<6.2$이고 $b<7$이므로 $b=6$이 유일하게 성립한다. ($f(x)=x^2-6x+6=0$의 두 근 $3\\pm\\sqrt{3}$은 $1<3-\\sqrt{3}<2$, $4<3+\\sqrt{3}<5$를 만족한다.)\n$c=3$이면 $6.25<b<6.8$, $c=4$이면 $7<b<7.4$, $c=5$이면 $7.75<b<8$, $c=6$이면 $8.5<b<8.6$, $c\\ge 7$이면 $b>9.25$로 모두 자연수 $b$가 존재하지 않는다.\n따라서 $a=1$, $b=6$, $c=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근의 위치 부등식과 자연수 제한 조건을 연립하는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경계 함숫값 부호 판별과 한 자리 자연수 대입 검증만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항을 $3c$로 변경하여 $a\\ge 2$와 $c\\ne 2$의 모든 모순 케이스를 논증해야 유일 해 $a=1, b=6, c=2$가 결정되도록 심화했다.",
    "level": "최상",
    "primaryMethod": "경계값 $f(1)>0, f(2)<0, f(4)<0, f(5)>0$을 연립해 $b$의 부등식을 세운 뒤 한 자리 자연수 조건으로 $a, c$를 좁힌다.",
    "decisiveStep": "$4a+\\dfrac{3}{4}c<b<5a+\\dfrac{3}{5}c$에서 $a\\le 2$임을 보이고, $b<a+3c$와 결합해 $a=1, c=2, b=6$만 남김을 서술한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차방정식의 근의 위치",
      "l4": "부등식 연립 자연수 계수 결정 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ROOT_LOC_INT_COEFF",
      "templateKey": "TPL_BOUNDARY_SIGN_UNIQUE_NAT",
      "why": "근의 위치 경계 함숫값 부호와 자연수 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수이다."
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "한 자리 자연수"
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
    "points": 9,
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
    "category": "방정식과 부등식 > 이차함수와 대칭이동",
    "tags": [
      "서술형",
      "이차함수",
      "대칭이동",
      "교점의 개수",
      "불연속함수"
    ],
    "content": "[서술형 3] $f(x)=x^2-2x+k$의 그래프를 점 $(1, 2)$에 대하여 대칭이동한 곡선을 그래프로 하는 함수 $y=g(x)$에 대하여, 두 함수 $y=f(x)$, $y=g(x)$의 그래프의 교점의 개수를 $h(k)$라 하자. [총 9점]<br>(1) $h(1)$의 값을 구하시오. [2점]<br>(2) 함수 $y=h(k)$의 식을 구하시오. [3점]<br>(3) 함수 $y=h(x)$의 그래프와 이차함수 $y=x^2-4x+3$의 그래프의 교점의 개수를 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $2$ / (2) $h(k)=\\begin{cases} 2 & (k<3) \\\\ 1 & (k=3) \\\\ 0 & (k>3) \\end{cases}$ / (3) $1$",
    "solution": "$f(x)=x^2-2x+k=(x-1)^2+k-1$의 그래프를 점 $(1, 2)$에 대하여 대칭이동하면 $(x, y)\\to(2-x, 4-y)$이므로\n$4-y=(2-x)^2-2(2-x)+k=(x-1)^2+k-1$, 즉 $g(x)=-(x-1)^2-k+5$이다.\n두 그래프의 교점의 $x$좌표는 방정식 $(x-1)^2+k-1=-(x-1)^2-k+5$, 즉 $(x-1)^2=3-k$의 실근이다.\n(1) $k=1$일 때 $(x-1)^2=2$는 서로 다른 두 실근을 가지므로 $h(1)=2$이다.\n(2) $3-k>0$이면 $2$개, $3-k=0$이면 $1$개, $3-k<0$이면 $0$개이므로\n$h(k)=\\begin{cases} 2 & (k<3) \\\\ 1 & (k=3) \\\\ 0 & (k>3) \\end{cases}$이다.\n(3) $y=x^2-4x+3=(x-2)^2-1$과 $y=h(x)$의 교점을 구간별로 구하면:\n- $x<3$일 때: $x^2-4x+3=2 \\implies x^2-4x+1=0$에서 $x=2\\pm\\sqrt{3}$이다. $2-\\sqrt{3}<3$만 조건을 만족하므로 $1$개이다.\n- $x=3$일 때: $3^2-4(3)+3=0\\ne 1=h(3)$이므로 교점이 없다.\n- $x>3$일 때: $x^2-4x+3=0$에서 $x=1$ 또는 $x=3$이므로 $x>3$을 만족하는 실근이 없다.\n따라서 구하는 교점의 개수는 $1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점대칭 이동된 이차함수와의 교점 개수로 정의된 구간함수와 이차함수의 교점을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 식 유도, k 기준 분류 및 구간별 방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭 대신 일반 점 $(1, 2)$에 대한 대칭이동으로 $g(x)$를 구하게 하고, (3)에서 경계 $x=3$과 $x>3$ 구간이 모두 탈락해 교점이 $1$개만 남도록 심화했다.",
    "level": "최상",
    "primaryMethod": "점 $(1, 2)$ 대칭이동으로 $g(x)=-(x-1)^2-k+5$를 구해 $(x-1)^2=3-k$에서 $h(k)$를 결정한 뒤 $y=x^2-4x+3$과 구간별로 연립한다.",
    "decisiveStep": "(3)에서 $x<3$의 두 근 $2\\pm\\sqrt{3}$ 중 $2+\\sqrt{3}>3$이 탈락하고, $x=3$과 $x>3$에서도 교점이 없음을 정확히 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수와 대칭이동",
      "l4": "점대칭 교점 개수 함수와 이차함수 교점 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYM_PARABOLA_COUNT_FN",
      "templateKey": "TPL_POINT_SYM_PIECEWISE_INTERSECT",
      "why": "점대칭 이차함수 교점 개수 함수 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "교점의 개수를"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동한",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
