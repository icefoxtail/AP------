/* 2021학년도 고흥고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "21_고흥고_1학기_기말_고1_유사";
window.examDisplayTitle = "2021학년도 고흥고 1학년 1학기 기말고사 유사";
window.examMeta = {
  "stem": "21_고흥고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/21_고흥고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-12-05"
};
window.questionBank = [
  {
    "id": 1,
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-048",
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "이차부등식",
      "계수 역산"
    ],
    "content": "이차부등식 $x^2+ax+b\\le 0$의 해가 $-2\\le x\\le 5$일 때, $a-b$의 값은? (단, $a, b$는 상수이다.) [4.0점]",
    "choices": [
      "$13$",
      "$7$",
      "$3$",
      "$-7$",
      "$-13$"
    ],
    "answer": "②",
    "solution": "해가 $-2\\le x\\le 5$이고 $x^2$의 계수가 $1$인 이차부등식은 $(x+2)(x-5)\\le 0$, 즉 $x^2-3x-10\\le 0$이다.\n따라서 $a=-3$, $b=-10$이므로 $a-b=-3-(-10)=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식의 해로부터 계수를 역산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차식 인수 곱 전개 및 계수 비교만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식을 푸는 것에서 해의 구간을 주고 계수 $a, b$를 역산해 $a-b$를 구하도록 역할을 전환했다.",
    "primaryMethod": "$(x+2)(x-5)\\le 0$을 전개해 $a=-3, b=-10$을 구한 뒤 차를 계산한다.",
    "decisiveStep": "$b=-10$을 뺄 때 부호 실수 없이 $-3-(-10)=7$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차부등식의 작성",
      "l4": "해로부터 계수 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_INEQ_MAKE",
      "templateKey": "TPL_REVERSE_COEFF_DIFF",
      "why": "이차부등식 해로부터 계수 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL",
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
            "quote": "해가 $-2\\le x\\le 5$"
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $x^2+ax+b\\le 0$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수이다"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 2,
    "problemTypeKey": "PT_COORD_EQUIDISTANT",
    "templateKey": "TPL_EQUIDISTANT_AXIS",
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리"
    ],
    "content": "두 점 $A(2, -1)$, $B(-4, 5)$에서 같은 거리에 있는 $y$축 위의 점 $P$의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "점 $P$가 $y$축 위의 점이므로 $a=0$, 즉 $P(0, b)$이다.\n$\\overline{PA}^2=\\overline{PB}^2$이므로 $(0-2)^2+(b+1)^2=(0+4)^2+(b-5)^2$\n$4+b^2+2b+1=16+b^2-10b+25 \\implies 12b=36 \\implies b=3$\n따라서 $a+b=0+3=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 정점에서 같은 거리에 있는 y축 위 점의 좌표를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 제곱 등식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 위의 점을 $y$축 위의 점 $P(0, b)$로 전환하고 두 정점 좌표를 새로 구성했다.",
    "primaryMethod": "$P(0, b)$로 두고 $\\overline{PA}^2=\\overline{PB}^2$을 전개해 $b^2$을 소거한다.",
    "decisiveStep": "$y$축 위의 점이므로 $x$좌표 $a=0$임을 정확히 놓는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "y축 위 같은 거리의 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EQUIDISTANT_Y_AXIS",
      "templateKey": "TPL_FIND_P_ON_Y_AXIS",
      "why": "y축 위 같은 거리 점 좌표 합"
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
            "quote": "좌표를 $(a, b)$"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "같은 거리에",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "두 점 $A(2, -1)$, $B(-4, 5)$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 3,
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS",
    "rpmPrimaryRecordId": "H1-RPM-060",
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "도형의 방정식 > 직선의 방정식",
    "tags": [
      "도형의 방정식",
      "직선의 방정식"
    ],
    "content": "두 점 $(-1, 4)$, $(2, -5)$를 지나는 직선의 방정식을 $y=ax+b$라 할 때, $a+b$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "두 점 $(-1, 4)$, $(2, -5)$를 지나는 직선의 기울기는 $a=\\dfrac{-5-4}{2-(-1)}=-3$이다.\n점 $(-1, 4)$를 지나므로 $y-4=-3(x+1)$, 즉 $y=-3x+1$이다.\n따라서 $a=-3$, $b=1$이므로 $a+b=-3+1=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점을 지나는 직선의 방정식 계수 합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 계산 및 한 점 대입만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 점과 기울기 조건 대신 두 점을 지나는 직선의 방정식을 세워 $a+b$를 구하도록 변형했다.",
    "primaryMethod": "두 점의 기울기 $-3$을 구한 뒤 직선 $y=-3x+1$의 계수 $a, b$를 더한다.",
    "decisiveStep": "분모 $2-(-1)=3$을 계산해 기울기 $a=-3$을 정확히 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 점을 지나는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_POINTS_LINE",
      "templateKey": "TPL_SLOPE_INTERCEPT_SUM",
      "why": "두 점 지나는 직선 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선의 방정식을"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "두 점 $(-1, 4)$, $(2, -5)$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 4,
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "도형의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "수직"
    ],
    "content": "두 직선 $(a-1)x-2y+3=0$, $3x+(a+1)y-2=0$이 서로 수직일 때, 상수 $a$의 값은? [4.3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "두 직선 $(a-1)x-2y+3=0$, $3x+(a+1)y-2=0$이 서로 수직이므로\n$3(a-1)+(-2)(a+1)=0 \\implies 3a-3-2a-2=0 \\implies a=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수가 두 직선 모두에 포함된 일반형 두 직선의 수직 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 수직 조건식 AA'+BB'=0 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $a$를 두 직선의 $x$계수와 $y$계수에 각각 배치하여 일반형 수직 공식 $AA'+BB'=0$을 쓰도록 발전시켰다.",
    "primaryMethod": "일반형 두 직선의 수직 조건 $3(a-1)-2(a+1)=0$을 풀어 $a=5$를 구한다.",
    "decisiveStep": "계수 곱의 합 $3(a-1)+(-2)(a+1)=0$의 부호를 정확히 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "일반형 수직 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_GENERAL_PERP_BOTH_PARAM",
      "templateKey": "TPL_AA_PRIME_BB_PRIME_ZERO",
      "why": "일반형 두 직선 수직 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선"
          }
        ],
        "method": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "서로 수직일 때",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 5,
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT",
    "rpmPrimaryRecordId": "H1-RPM-070",
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.3,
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
    "category": "도형의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "접선",
      "삼각형 넓이"
    ],
    "content": "원 $x^2+y^2=4$ 위의 점 $P(-\\sqrt{3}, 1)$에서의 접선이 $x$축, $y$축과 만나는 점을 각각 $A, B$라 할 때, 삼각형 $OAB$의 넓이는? (단, $O$는 원점이다.) [4.3점]",
    "choices": [
      "$2\\sqrt{3}$",
      "$\\dfrac{8\\sqrt{3}}{3}$",
      "$\\dfrac{10\\sqrt{3}}{3}$",
      "$4\\sqrt{3}$",
      "$\\dfrac{16\\sqrt{3}}{3}$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2=4$ 위의 점 $P(-\\sqrt{3}, 1)$에서의 접선의 방정식은 $-\\sqrt{3}x+y=4$이다.\n$y=0$을 대입하면 $x=-\\dfrac{4}{\\sqrt{3}}$이고, $x=0$을 대입하면 $y=4$이다.\n따라서 삼각형 $OAB$의 넓이는 $\\dfrac{1}{2}\\times \\left|-\\dfrac{4}{\\sqrt{3}}\\right|\\times 4=\\dfrac{8}{\\sqrt{3}}=\\dfrac{8\\sqrt{3}}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위 접점에서의 접선과 좌표축이 이루는 삼각형의 넓이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 공식과 절편 길이 곱 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선의 기울기와 절편 제곱합 대신 좌표축과 이루는 삼각형의 넓이를 구하도록 목표를 전환했다.",
    "primaryMethod": "접선 $-\\sqrt{3}x+y=4$의 $x$절편과 $y$절편을 구해 삼각형 넓이를 계산한다.",
    "decisiveStep": "$x$절편 $-\\dfrac{4}{\\sqrt{3}}$의 절댓값을 취한 뒤 유리화해 $\\dfrac{8\\sqrt{3}}{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접선과 좌표축 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_AXES_AREA",
      "templateKey": "TPL_QUADRANT2_PT_TRI_AREA",
      "why": "원 접선과 좌표축 삼각형 넓이"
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
            "quote": "원 $x^2+y^2=4$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 6,
    "problemTypeKey": "PT_MOVE_LINE_TRANSLATION",
    "templateKey": "TT_LINE_TRANSLATION_EQUATION",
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동 > 직선의 평행이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "평행이동",
      "직선"
    ],
    "content": "직선 $3x-4y+2=0$을 $x$축의 방향으로 $k$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 직선이 점 $(1, 3)$을 지날 때, 상수 $k$의 값은? [4.4점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "직선 $3x-4y+2=0$을 $x$축의 방향으로 $k$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 직선의 방정식은\n$3(x-k)-4(y+2)+2=0$, 즉 $3x-4y-3k-6=0$이다.\n이 직선이 점 $(1, 3)$을 지나므로 $3(1)-4(3)-3k-6=0 \\implies 3k=-15 \\implies k=-5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선을 평행이동한 후 특정 점을 지날 조건으로 이동량을 역산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "도형의 평행이동 대입 및 점 좌표 대입만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "결과 직선식을 직접 주던 것에서 이동 후 직선이 점 $(1, 3)$을 지난다는 조건으로 $k$를 역산하도록 변형했다.",
    "primaryMethod": "평행이동 식 $3(x-k)-4(y+2)+2=0$에 $(1, 3)$을 대입해 $k$를 구한다.",
    "decisiveStep": "$y$축 방향으로 $-2$만큼 평행이동할 때 $y$ 대신 $y+2$를 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "평행이동 직선의 점 통과 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_SHIFT_PASS_PT",
      "templateKey": "TPL_FIND_X_SHIFT_K",
      "why": "직선 평행이동 후 점 통과 k"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $3x-4y+2=0$"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동한",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "점 $(1, 3)$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $k$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 7,
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_BOTH",
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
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
      "외분점"
    ],
    "content": "두 점 $A(-4, a)$, $B(b, 6)$에 대하여 선분 $AB$를 $3:2$로 내분하는 점 $P$는 $x$축 위에 있고, $3:2$로 외분하는 점 $Q$는 $y$축 위에 있을 때, $a\\times b$의 값은? (단, $a, b$는 상수이다.) [4.4점]",
    "choices": [
      "$18$",
      "$21$",
      "$24$",
      "$27$",
      "$30$"
    ],
    "answer": "③",
    "solution": "선분 $AB$를 $3:2$로 내분하는 점 $P$의 $y$좌표가 $0$이므로\n$\\dfrac{3\\cdot 6+2a}{3+2}=0 \\implies 18+2a=0 \\implies a=-9$이다.\n선분 $AB$를 $3:2$로 외분하는 점 $Q$의 $x$좌표가 $0$이므로\n$\\dfrac{3b-2(-4)}{3-2}=0 \\implies 3b+8=0 \\implies b=-\\dfrac{8}{3}$이다.\n따라서 $a\\times b=(-9)\\times\\left(-\\dfrac{8}{3}\\right)=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "내분점이 x축 위, 외분점이 y축 위에 있을 조건으로 미지 좌표를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 축 위의 점 좌표 0 조건 방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2:1$ 비율을 $3:2$ 비율로 바꾸어 분수 좌표 $b=-\\dfrac{8}{3}$를 거쳐 정수 곱 $24$가 나오도록 설계했다.",
    "primaryMethod": "$3:2$ 내분점의 $y$좌표 $=0$에서 $a=-9$, $3:2$ 외분점의 $x$좌표 $=0$에서 $b=-\\dfrac{8}{3}$을 구한다.",
    "decisiveStep": "외분점의 $x$좌표 식에서 $-2(-4)=+8$의 부호를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "내분점과 외분점",
      "l4": "내분점·외분점 축 위 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIV_ON_AXES",
      "templateKey": "TPL_3_TO_2_P_X_Q_Y",
      "why": "3:2 내분점 x축 외분점 y축 조건"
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
            "quote": "두 점 $A(-4, a)$, $B(b, 6)$"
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
        "given": [],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수이다"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 8,
    "problemTypeKey": "PT_COORD_FIGURE_PROPERTIES",
    "templateKey": "TPL_FIGURE_PARALLELOGRAM",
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "평행사변형",
      "중점"
    ],
    "content": "네 점 $A(2, 5)$, $B(a, b)$, $C(8, -1)$, $D(3, 4)$를 꼭짓점으로 하는 사각형 $ABCD$가 평행사변형일 때, $a+b$의 값은? [4.4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "평행사변형 $ABCD$에서 두 대각선 $AC$와 $BD$의 중점이 서로 일치하므로\n$\\left(\\dfrac{2+8}{2}, \\dfrac{5+(-1)}{2}\\right)=\\left(\\dfrac{a+3}{2}, \\dfrac{b+4}{2}\\right)$\n따라서 $a+3=10$, $b+4=4$이므로 $a=7$, $b=0$이고 $a+b=7+0=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행사변형의 대각선 중점 일치 성질로 꼭짓점 B의 좌표를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점 좌표 등식 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지 꼭짓점을 $D$에서 $B(a, b)$로 옮기고 네 점의 좌표를 새로 구성했다.",
    "primaryMethod": "대각선 $AC$와 $BD$의 중점이 일치함을 이용해 $a=7, b=0$을 구한다.",
    "decisiveStep": "사각형 $ABCD$의 대각선이 $AC$와 $BD$임을 순서대로 짝짓는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "평행사변형의 성질",
      "l4": "대각선 중점 일치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARALLELOGRAM_MISSING_B",
      "templateKey": "TPL_AC_BD_MIDPOINT_SUM",
      "why": "평행사변형 꼭짓점 B 좌표 합"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "사각형",
            "src": "stem",
            "quote": "사각형 $ABCD$가"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점이",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "평행사변형",
            "src": "stem",
            "quote": "평행사변형일 때"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 9,
    "problemTypeKey": "PT_LINE_EQUATION",
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "도형의 방정식 > 직선의 방정식",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "절편",
      "삼각형 넓이"
    ],
    "content": "일차방정식 $2x+ky-4k=0$이 나타내는 직선과 $x$축 및 $y$축으로 둘러싸인 도형의 넓이가 $16$일 때, 양수 $k$의 값은? [4.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$8$"
    ],
    "answer": "④",
    "solution": "직선 $2x+ky-4k=0$의 $x$절편은 $y=0$일 때 $2x=4k$, 즉 $x=2k$이고,\n$y$절편은 $x=0$일 때 $ky=4k$, 즉 $y=4$ ($k>0$)이다.\n직선과 $x$축, $y$축으로 둘러싸인 직각삼각형의 넓이가 $16$이므로\n$\\dfrac{1}{2}\\times 2k\\times 4=16 \\implies 4k=16 \\implies k=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 두 좌표축이 이루는 삼각형의 넓이로부터 미정계수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x절편, y절편 계산과 삼각형 넓이 등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항을 $-4k$로 바꾸어 $y$절편이 상수 $4$, $x$절편이 $2k$가 되도록 구조를 전환했다.",
    "primaryMethod": "$x$절편 $2k$와 $y$절편 $4$를 구한 뒤 삼각형 넓이 $\\dfrac{1}{2}\\cdot 2k\\cdot 4=16$을 푼다.",
    "decisiveStep": "$x=0$을 대입해 $y$절편이 $k$에 무관한 $4$임을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선과 좌표축 넓이",
      "l4": "좌표축 둘러싸인 도형 넓이 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_AXES_AREA_K",
      "templateKey": "TPL_POS_K_TRI_AREA",
      "why": "직선과 좌표축 넓이 양수 k"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 $16$일 때"
          }
        ],
        "method": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선과",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $k$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 10,
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-068",
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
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
    "category": "도형의 방정식 > 원과 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "직선",
      "정수"
    ],
    "content": "원 $(x-1)^2+(y+2)^2=9$와 직선 $3x+4y+k=0$이 만나도록 하는 정수 $k$의 개수는? [4.5점]",
    "choices": [
      "$31$",
      "$32$",
      "$33$",
      "$34$",
      "$35$"
    ],
    "answer": "①",
    "solution": "원의 중심 $(1, -2)$에서 직선 $3x+4y+k=0$까지의 거리가 반지름 $3$ 이하이어야 하므로\n$\\dfrac{|3(1)+4(-2)+k|}{\\sqrt{3^2+4^2}}\\le 3 \\implies |k-5|\\le 15$\n따라서 $-15\\le k-5\\le 15$, 즉 $-10\\le k\\le 20$이다.\n만족시키는 정수 $k$의 개수는 $20-(-10)+1=31$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 원과 직선이 만날 조건(d<=r)을 만족하는 정수 개수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-직선 거리 부등식과 정수 개수 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 중심 원과 '서로 다른 두 점($d<r$)' 조건을 평행이동된 원과 '만난다($d\\le r$)' 조건으로 바꾸어 경계 등호를 포함시켰다.",
    "primaryMethod": "원 중심 $(1, -2)$에서 직선 $3x+4y+k=0$까지의 거리가 $3$ 이하인 부등식을 푼다.",
    "decisiveStep": "만난다는 것은 한 점(접함)도 포함하므로 $d\\le 3$으로 등호를 넣어 $-10\\le k\\le 20$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "평행이동 원과 직선 만남 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SHIFTED_CIRCLE_MEET_LINE",
      "templateKey": "TPL_D_LE_R_INT_COUNT",
      "why": "평행이동 원과 직선 만남 정수 개수"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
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
            "term": "거리",
            "src": "solution",
            "quote": "거리가",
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
            "term": "직선",
            "src": "stem",
            "quote": "직선 $3x+4y+k=0$"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 11,
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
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
    "content": "부등식 $|x-1|+|2x+4|\\le 9$를 만족시키는 모든 정수 $x$의 값의 합은? [4.5점]",
    "choices": [
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$"
    ],
    "answer": "③",
    "solution": "(i) $x<-2$일 때: $-(x-1)-(2x+4)\\le 9 \\implies -3x-3\\le 9 \\implies x\\ge -4$이므로 $-4\\le x<-2$이다.\n(ii) $-2\\le x<1$일 때: $-(x-1)+(2x+4)\\le 9 \\implies x+5\\le 9 \\implies x\\le 4$이므로 $-2\\le x<1$이다.\n(iii) $x\\ge 1$일 때: $(x-1)+(2x+4)\\le 9 \\implies 3x+3\\le 9 \\implies x\\le 2$이므로 $1\\le x\\le 2$이다.\n(i)~(iii)을 합치면 $-4\\le x\\le 2$이므로 정수 $x$는 $-4, -3, -2, -1, 0, 1, 2$이고 그 합은 $-7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계수가 다른 두 절댓값 항의 합 부등식에서 정수 해의 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3개 구간 분류 및 정수 합 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 개수 대신 정수들의 합을 묻도록 목표를 전환하고 음수 구간이 길어지도록 식을 새로 설계했다.",
    "primaryMethod": "$x=-2, 1$을 기준으로 세 구간으로 나누어 해 $-4\\le x\\le 2$를 구한 뒤 정수들의 합을 계산한다.",
    "decisiveStep": "가운데 구간 $-2\\le x<1$에서 $x\\le 4$가 나와 구간 전체가 포함됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "일차부등식",
      "l3": "절댓값을 포함한 부등식",
      "l4": "비대칭 절댓값 부등식 정수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ASYM_ABS_INT_SUM",
      "templateKey": "TPL_THREE_INTERVAL_SUM_NEG7",
      "why": "비대칭 절댓값 부등식 정수 합"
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
            "quote": "값의 합은?"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|x-1|+|2x+4|\\le 9$",
            "evidenceType": "DIRECT"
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
    "id": 12,
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-042",
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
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
    "category": "방정식과 부등식 > 연립방정식",
    "tags": [
      "방정식과 부등식",
      "연립방정식",
      "공통해"
    ],
    "content": "두 연립방정식 $\\begin{cases} x^2+y^2=a \\\\ x+y=2 \\end{cases}$, $\\begin{cases} ax+by=2 \\\\ xy=-3 \\end{cases}$의 공통인 해가 존재할 때, 실수 $a, b$에 대하여 $a+b+x+y$의 값은? (단, $a>b$) [4.5점]",
    "choices": [
      "$16$",
      "$17$",
      "$18$",
      "$19$",
      "$20$"
    ],
    "answer": "①",
    "solution": "공통인 해가 존재하므로 $x+y=2$, $xy=-3$을 만족시키는 $(x, y)$는 이차방정식 $t^2-2t-3=(t-3)(t+1)=0$의 두 근에서 $(3, -1)$ 또는 $(-1, 3)$이다.\n따라서 $a=x^2+y^2=3^2+(-1)^2=10$이다.\n(i) $(x, y)=(3, -1)$일 때: $10(3)+b(-1)=2 \\implies b=28$이므로 $a>b$에 모순이다.\n(ii) $(x, y)=(-1, 3)$일 때: $10(-1)+3b=2 \\implies 3b=12 \\implies b=4$이므로 $a=10>b=4$를 만족한다.\n따라서 $a+b+x+y=10+4+2=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 연립방정식의 공통해 조건과 대소 조건 a>b로 매개변수를 특정하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 연립 풀이 및 a>b 조건 분기만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 해 두 쌍 중 $a>b$ 조건을 만족시키는 한 쌍 $(-1, 3)$만 살아남도록 상수식을 새로 설계했다.",
    "primaryMethod": "$x+y=2, xy=-3$으로 두 후보 해를 구하고 $a=10$과 $a>b$를 만족하는 $(-1, 3)$을 선택한다.",
    "decisiveStep": "$(3, -1)$일 때 $b=28>a$가 되어 탈락함을 정확히 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "공통해와 부등호 조건 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMMON_SOL_INEQ_COND",
      "templateKey": "TPL_A_GT_B_SELECT_PAIR",
      "why": "공통해와 a>b 조건 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "두 연립방정식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 존재할 때"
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
    "id": 13,
    "problemTypeKey": "PT_MOVE_LINE_TRANSLATION",
    "templateKey": "TT_LINE_TRANSLATION_EQUATION",
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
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
    "category": "도형의 이동 > 평행이동과 거리",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "평행이동",
      "두 직선 사이의 거리"
    ],
    "content": "포물선 $y=x^2-4x+1$을 포물선 $y=x^2+2x-3$으로 옮기는 평행이동에 의하여 직선 $l: 3x+4y-1=0$은 직선 $l'$으로 옮겨진다. 이때 두 직선 $l$과 $l'$ 사이의 거리는? [4.5점]",
    "choices": [
      "$\\frac{22}{10}$",
      "$\\frac{24}{10}$",
      "$\\frac{25}{10}$",
      "$\\dfrac{13}{5}$",
      "$\\frac{28}{10}$"
    ],
    "answer": "④",
    "solution": "$y=x^2-4x+1=(x-2)^2-3$의 꼭짓점은 $(2, -3)$이고,\n$y=x^2+2x-3=(x+1)^2-4$의 꼭짓점은 $(-1, -4)$이다.\n따라서 이 평행이동은 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 것이다.\n직선 $l: 3x+4y-1=0$을 평행이동한 직선 $l'$의 방정식은 $3(x+3)+4(y+1)-1=0$, 즉 $3x+4y+12=0$이다.\n두 평행한 직선 $3x+4y-1=0$과 $3x+4y+12=0$ 사이의 거리는 $\\dfrac{|12-(-1)|}{\\sqrt{3^2+4^2}}=\\dfrac{13}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 꼭짓점 이동으로 평행이동량을 구해 평행한 두 직선 사이의 거리를 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점 비교, 직선 평행이동 및 평행 두 직선 거리 공식만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 두 식과 직선 계수를 새로 구성해 두 평행 직선 사이 거리 공식을 적용하도록 변형했다.",
    "primaryMethod": "두 포물선 꼭짓점 $(2, -3)\\to(-1, -4)$에서 이동량 $(-3, -1)$을 구해 직선 $l'$과 $l$의 거리를 계산한다.",
    "decisiveStep": "직선의 평행이동 시 $(x+3, y+1)$을 대입해 부호가 반대로 들어감을 주의한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "포물선 평행이동과 두 직선 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARABOLA_TO_LINE_DIST",
      "templateKey": "TPL_VERTEX_SHIFT_PARALLEL_DIST",
      "why": "포물선 평행이동 두 직선 거리"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리는?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동에",
            "evidenceType": "DIRECT"
          },
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점은",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $l: 3x+4y-1=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 14,
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-042",
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "방정식과 부등식 > 연립이차방정식",
    "tags": [
      "방정식과 부등식",
      "연립방정식",
      "상수항 소거",
      "정수해"
    ],
    "content": "연립방정식 $\\begin{cases} x^2-xy+y^2=3 \\\\ x^2-3xy+8y^2=6 \\end{cases}$의 정수해를 $x=\\alpha$, $y=\\beta$라 할 때, $\\alpha^2+\\beta^2$의 값은? [4.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$5$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "첫째 식의 양변에 $2$를 곱한 식 $2x^2-2xy+2y^2=6$에서 둘째 식을 변끼리 빼서 상수항을 소거하면\n$x^2+xy-6y^2=(x-2y)(x+3y)=0$이므로 $x=2y$ 또는 $x=-3y$이다.\n(i) $x=2y$를 첫째 식에 대입하면 $4y^2-2y^2+y^2=3y^2=3 \\implies y=\\pm 1$이다. 이때 $(x, y)=(2, 1)$ 또는 $(-2, -1)$로 정수해이다.\n(ii) $x=-3y$를 첫째 식에 대입하면 $9y^2+3y^2+y^2=13y^2=3 \\implies y^2=\\dfrac{3}{13}$이므로 정수해가 아니다.\n따라서 정수해에서 $\\alpha^2+\\beta^2=2^2+1^2=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상수항 소거 후 동차식을 인수분해해 정수해만 가려내는 연립이차방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상수항 소거, 인수분해 및 정수해 판별만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항을 $1:2$ 비율로 맞추고 한쪽 갈래가 $y^2=\\dfrac{3}{13}$으로 정수가 되지 않게 설계해 정수해만 유일하게 남도록 심화했다.",
    "primaryMethod": "첫째 식의 $2$배에서 둘째 식을 빼 상수항을 소거한 뒤 $(x-2y)(x+3y)=0$으로 나누어 정수해를 찾는다.",
    "decisiveStep": "$x=-3y$일 때 $13y^2=3$으로 정수해가 나오지 않음을 확인해 $(2, 1), (-2, -1)$만 남긴다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "상수항 소거 정수해 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONST_ELIM_INT_SOL",
      "templateKey": "TPL_NON_INT_BRANCH_FILTER",
      "why": "상수항 소거 연립이차방정식 정수해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수해를"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 15,
    "problemTypeKey": "PT_LINE_FAMILY_COMMON_POINT",
    "templateKey": "TPL_LINE_FAMILY_COMMON_POINT_APPLICATION",
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "도형의 방정식 > 정점을 지나는 직선",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "정점",
      "점과 직선 사이의 거리"
    ],
    "content": "직선 $(a+2)x+(a-1)y-4a+1=0$이 실수 $a$의 값에 관계없이 항상 지나는 점을 $P$라 하자. 점 $P$에서 직선 $3x+4y+k=0$까지의 거리가 $3$일 때, 모든 실수 $k$의 값의 합은? [4.7점]",
    "choices": [
      "$-45$",
      "$-30$",
      "$-15$",
      "$0$",
      "$15$"
    ],
    "answer": "②",
    "solution": "직선의 방정식을 $a$에 대하여 정리하면 $a(x+y-4)+(2x-y+1)=0$이다.\n$x+y-4=0$과 $2x-y+1=0$을 연립하면 $3x-3=0$에서 $x=1, y=3$이므로 정점은 $P(1, 3)$이다.\n점 $P(1, 3)$에서 직선 $3x+4y+k=0$까지의 거리가 $3$이므로\n$\\dfrac{|3(1)+4(3)+k|}{\\sqrt{3^2+4^2}}=3 \\implies |k+15|=15$\n따라서 $k=0$ 또는 $k=-30$이므로 모든 실수 $k$의 값의 합은 $0+(-30)=-30$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 직선이 지나는 정점과 다른 직선 사이의 거리 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정점 도출 및 점-직선 거리 절댓값 방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정점과 직선 식을 모두 새로 구성해 한 근이 $k=0$으로 나오는 거리 방정식의 합을 묻도록 변형했다.",
    "primaryMethod": "$a$에 대한 항등식으로 정점 $P(1, 3)$을 찾고 거리 공식 $\\dfrac{|k+15|}{5}=3$을 푼다.",
    "decisiveStep": "$|k+15|=15$에서 $k=0$도 실수 $k$에 포함됨을 확인해 합 $-30$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "정점을 지나는 직선",
      "l4": "정점과 직선 거리 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FIXED_PT_TO_LINE_DIST",
      "templateKey": "TPL_ZERO_INCLUDED_K_SUM",
      "why": "정점과 직선 거리 k의 합"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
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
            "term": "거리",
            "src": "stem",
            "quote": "거리가 $3$일 때",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $(a+2)x+(a-1)y-4a+1=0$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 16,
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-067",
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "도형의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "반지름",
      "자연수"
    ],
    "content": "방정식 $x^2+y^2-8x+6y+3k=0$이 나타내는 도형이 반지름의 길이가 $2$ 초과 $4$ 이하인 원이 되도록 하는 모든 자연수 $k$의 개수는? [4.7점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "주어진 방정식을 표준형으로 변형하면 $(x-4)^2+(y+3)^2=16+9-3k=25-3k$이다.\n반지름의 길이가 $2$ 초과 $4$ 이하이므로 $2<\\sqrt{25-3k}\\le 4$, 즉 $4<25-3k\\le 16$이다.\n각 변에서 $25$를 빼면 $-21<-3k\\le -9$이므로 $3\\le k<7$이다.\n따라서 만족시키는 자연수 $k$는 $3, 4, 5, 6$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 일반형이 주어진 반지름 범위의 원이 될 자연수 k의 개수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변형과 이중 부등식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 $3$ 이상 조건에서 $2$ 초과 $4$ 이하의 양쪽 경계 조건으로 확장하고 등호 포함 여부를 구분하도록 변형했다.",
    "primaryMethod": "표준형 우변 $25-3k$에 대해 $4<25-3k\\le 16$을 풀어 자연수 $k$를 센다.",
    "decisiveStep": "'$2$ 초과 $4$ 이하'에 맞게 $4<25-3k\\le 16$으로 부등호 등호를 정확히 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 일반형",
      "l4": "반지름 양쪽 범위 자연수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_RADIUS_SANDWICH",
      "templateKey": "TPL_HALF_OPEN_NAT_COUNT",
      "why": "원 반지름 범위 자연수 k 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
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
            "term": "표준형",
            "src": "solution",
            "quote": "표준형으로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원이 되도록"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $k$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 17,
    "problemTypeKey": "PT_TWO_CIRCLES",
    "templateKey": "TM_TWO_CIRCLES_COMMON_TANGENT",
    "rpmPrimaryRecordId": "H1-RPM-073",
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
    "category": "도형의 방정식 > 두 원의 공통접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "공통접선",
      "외분점"
    ],
    "content": "직선 $y=ax+b$가 두 원 $x^2+y^2=9$, $(x-4)^2+y^2=1$에 동시에 접할 때, 두 실수 $a, b$에 대하여 $ab$의 값은? [4.7점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "두 원의 중심은 $C_1(0, 0)$ (반지름 $3$), $C_2(4, 0)$ (반지름 $1$)이고 $\\overline{C_1C_2}=4=3+1$이므로 두 원은 외접한다.\n직선 $y=ax+b$는 기울기가 존재하므로 공통내접선 $x=3$이 아니며, 두 원의 중심을 $3:1$로 외분하는 점 $\\left(\\dfrac{3\\cdot 4-1\\cdot 0}{3-1}, 0\\right)=(6, 0)$을 지난다.\n따라서 $6a+b=0$, 즉 $b=-6a$이다.\n원점 $C_1(0, 0)$에서 직선 $ax-y+b=0$까지의 거리가 $3$이므로\n$\\dfrac{|b|}{\\sqrt{a^2+1}}=3 \\implies \\dfrac{|-6a|}{\\sqrt{a^2+1}}=3 \\implies 36a^2=9(a^2+1) \\implies 27a^2=9 \\implies a^2=\\dfrac{1}{3}$\n그러므로 $ab=a(-6a)=-6a^2=-6\\cdot\\dfrac{1}{3}=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외접하는 두 원의 공통외접선 조건을 중심 외분점과 거리 공식으로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3:1 외분점 통과 및 원점-직선 거리 식 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름이 $3$과 $1$인 두 외접원으로 바꾸어 $3:1$ 외분점 $(6, 0)$을 이용해 $a$ 부호에 무관한 불변값 $ab=-2$를 구하도록 심화했다.",
    "primaryMethod": "두 중심 $(0, 0), (4, 0)$의 $3:1$ 외분점 $(6, 0)$을 지남으로부터 $b=-6a$를 얻어 거리 공식에 대입한다.",
    "decisiveStep": "공통내접선 $x=3$은 $y=ax+b$ 꼴이 아니므로 공통외접선만 해당하며, $ab=-6a^2$이 $a$의 부호와 무관함을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "두 원의 위치 관계와 공통접선",
      "l4": "외접 두 원 공통외접선 계수 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_CIRCLES_COMMON_TANGENT",
      "templateKey": "TPL_3_TO_1_EXT_AB_INVARIANT",
      "why": "두 원 공통외접선 ab 불변값"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "원",
            "src": "stem",
            "quote": "두 원"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "solution",
            "quote": "외분하는 점",
            "evidenceType": "DIRECT"
          },
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리가",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=ax+b$"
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
    "id": 18,
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
    "templateKey": "TPL_COORD_DISTANCE_OPTIMIZATION_CIRCLE_DISTANCE",
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 방정식 > 원과 중선 정리",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "중선 정리",
      "최댓값"
    ],
    "content": "좌표평면 위에 원 $x^2+y^2-6x-8y+21=0$과 두 점 $A(-2, 0)$, $B(2, 0)$이 있다. 점 $P$가 이 원 위를 움직일 때, $\\overline{PA}^2+\\overline{PB}^2$의 최댓값은? [4.7점]",
    "choices": [
      "$96$",
      "$100$",
      "$102$",
      "$106$",
      "$110$"
    ],
    "answer": "④",
    "solution": "원을 표준형으로 고치면 $(x-3)^2+(y-4)^2=4$이므로 중심은 $C(3, 4)$, 반지름의 길이는 $r=2$이다.\n선분 $AB$의 중점이 원점 $O(0, 0)$이므로 파푸스의 중선 정리에 의하여\n$\\overline{PA}^2+\\overline{PB}^2=2(\\overline{PO}^2+\\overline{OA}^2)=2(\\overline{PO}^2+4)$이다.\n원 위 점 $P$에 대하여 $\\overline{PO}$의 최댓값은 $\\overline{OC}+r=\\sqrt{3^2+4^2}+2=5+2=7$이다.\n따라서 $\\overline{PA}^2+\\overline{PB}^2$의 최댓값은 $2(7^2+4)=2\\times 53=106$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위 동점과 두 정점에 대해 중선 정리로 거리 제곱 합의 최댓값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중선 정리 변형 및 원점-중심 거리+반지름 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{PA}^2+\\overline{PB}^2$의 최솟값 대신 최댓값을 구하도록 목표를 전환하고 정점 좌표를 $(-2, 0), (2, 0)$으로 변경했다.",
    "primaryMethod": "중선 정리로 $\\overline{PA}^2+\\overline{PB}^2=2(\\overline{PO}^2+4)$를 세우고 $\\overline{PO}$의 최댓값 $\\overline{OC}+r=7$을 대입한다.",
    "decisiveStep": "최댓값이므로 $\\overline{OC}-r$이 아니라 $\\overline{OC}+r$을 사용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원 위 점의 거리 제곱 합",
      "l4": "중선 정리와 원 위 점 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_PA2_PB2_MAX",
      "templateKey": "TPL_PAPPUS_OC_PLUS_R",
      "why": "중선 정리 원 위 점 제곱합 최댓값"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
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
            "term": "중점",
            "src": "solution",
            "quote": "중점이",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2-6x-8y+21=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 19,
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_DIAMETER_ENDPOINTS",
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "주관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "도형의 방정식 > 원의 방정식",
    "tags": [
      "서술형",
      "원의 방정식",
      "지름"
    ],
    "content": "[서술형 1] 두 점 $A(4, -1)$, $B(-2, 5)$를 지름의 양 끝점으로 하는 원의 방정식을 $x^2+y^2+Ax+By+C=0$이라 할 때, 상수 $A, B, C$에 대하여 $A+B+C$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$-19$",
    "solution": "원의 중심은 선분 $AB$의 중점이므로 $\\left(\\dfrac{4-2}{2}, \\dfrac{-1+5}{2}\\right)=(1, 2)$이다.\n반지름의 길이 $r$에 대하여 $r^2=(4-1)^2+(-1-2)^2=9+9=18$이다.\n따라서 원의 방정식은 $(x-1)^2+(y-2)^2=18$, 즉 $x^2+y^2-2x-4y-13=0$이다.\n그러므로 $A=-2, B=-4, C=-13$이고 $A+B+C=-2-4-13=-19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지름의 양 끝점이 주어진 원의 일반형 계수 합을 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점과 반지름 제곱 계산 후 일반형 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 $a+b+r$ 대신 일반형 $x^2+y^2+Ax+By+C=0$으로 전개해 $A+B+C$를 구하도록 변형했다.",
    "primaryMethod": "중심 $(1, 2)$와 $r^2=18$로 $(x-1)^2+(y-2)^2=18$을 세운 뒤 전개해 계수를 더한다.",
    "decisiveStep": "상수항 $1+4-18=-13$의 부호를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "지름 양 끝 원의 일반형 계수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIAMETER_GENERAL_CIRCLE",
      "templateKey": "TPL_ABC_SUM_FROM_DIAMETER",
      "why": "지름 양 끝 원 일반형 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원의 방정식을"
          }
        ],
        "method": [
          {
            "term": "지름",
            "src": "stem",
            "quote": "지름의",
            "evidenceType": "DIRECT"
          },
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점이므로",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "두 점 $A(4, -1)$, $B(-2, 5)$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $A, B, C$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 20,
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_DISTANCE_RATIO_LOCUS",
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "주관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "도형의 방정식 > 아폴로니우스의 원",
    "tags": [
      "서술형",
      "원의 방정식",
      "아폴로니우스의 원",
      "넓이"
    ],
    "content": "[서술형 2] 직선 도로 위에서 $8\\text{ km}$ 떨어진 두 지점 $A, B$에 각각 물류창고가 있다. $1\\text{ km}$당 운송 비용은 $B$창고가 $A$창고의 $3$배이다. 운송 거리는 각 창고와 지점 사이의 직선 거리로 계산한다. 두 창고로부터의 운송 비용이 동일한 점들의 자취가 둘러싸는 영역의 넓이를 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$9\\pi\\text{ km}^2$",
    "solution": "두 지점 $A, B$를 좌표평면 위의 점 $A(0, 0)$, $B(8, 0)$으로 놓고, 운송 비용이 동일한 지점을 $P(x, y)$라 하자.\n$1\\text{ km}$당 비용이 $B$창고가 $A$창고의 $3$배이므로 $\\overline{PA}=3\\overline{PB}$, 즉 $\\overline{PA}:\\overline{PB}=3:1$이다.\n따라서 점 $P$가 이루는 도형은 선분 $AB$를 $3:1$로 내분하는 점 $(6, 0)$과 $3:1$로 외분하는 점 $(12, 0)$을 지름의 양 끝으로 하는 원이다.\n이 원의 지름의 길이가 $12-6=6\\text{ km}$이므로 반지름의 길이는 $3\\text{ km}$이다.\n그러므로 구하는 도형의 넓이는 $\\pi\\times 3^2=9\\pi\\text{ km}^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실생활 거리 비 조건을 좌표평면 아폴로니우스의 원으로 모델링해 넓이를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 설정 및 3:1 내·외분점 지름 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 $8\\text{ km}$와 비용 비 $3:1$로 바꾸고 원의 방정식 대신 그 도형의 넓이까지 구하도록 목표를 확장했다.",
    "primaryMethod": "$A(0, 0), B(8, 0)$을 설정하고 $\\overline{PA}:\\overline{PB}=3:1$인 아폴로니우스의 원의 반지름 $3$을 구해 넓이를 계산한다.",
    "decisiveStep": "비용이 $B$가 $A$의 $3$배이므로 같은 비용이 되려면 거리는 $\\overline{PA}=3\\overline{PB}$($3:1$)임을 정확히 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "아폴로니우스의 원",
      "l4": "실생활 아폴로니우스 원 넓이 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_APOLLONIUS_WORD_AREA",
      "templateKey": "TPL_3_TO_1_DELIVERY_AREA",
      "why": "운송 비용 3:1 아폴로니우스의 원 넓이"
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
            "quote": "넓이를"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "내분하는 점",
            "evidenceType": "DIRECT"
          },
          {
            "term": "외분",
            "src": "solution",
            "quote": "외분하는 점",
            "evidenceType": "DIRECT"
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
    "points": 5,
    "questionType": "주관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "도형의 방정식 > 원과 직각삼각형의 무게중심",
    "tags": [
      "서술형",
      "직각삼각형",
      "무게중심",
      "원의 방정식"
    ],
    "content": "[서술형 3] 세 점 $A(1, 0)$, $B(7, 6)$, $C(x, y)$를 꼭짓점으로 하고 선분 $AB$가 빗변인 직각삼각형 $ABC$의 넓이가 최대일 때, 삼각형 $ABC$의 무게중심 $G$의 좌표를 구하시오. (단, $x>0$, $y>0$) [5점]",
    "choices": [],
    "answer": "$(3, 4)$",
    "solution": "선분 $AB$가 빗변인 직각삼각형 $ABC$의 꼭짓점 $C$는 선분 $AB$를 지름으로 하는 원 위의 점이다.\n선분 $AB$의 중점은 $M(4, 3)$이고 반지름의 길이는 $\\overline{AM}=\\sqrt{(4-1)^2+(3-0)^2}=3\\sqrt{2}$이다.\n넓이가 최대가 되려면 선분 $MC$가 직선 $AB$와 수직이어야 한다.\n직선 $AB$의 기울기가 $\\dfrac{6-0}{7-1}=1$이므로 직선 $MC$의 기울기는 $-1$이고 $\\overline{MC}=3\\sqrt{2}$이다.\n따라서 점 $C$의 후보는 $(4-3, 3+3)=(1, 6)$ 또는 $(4+3, 3-3)=(7, 0)$이다.\n조건 $x>0, y>0$을 만족시키는 점은 $C(1, 6)$뿐이다.\n그러므로 삼각형 $ABC$의 무게중심 $G$의 좌표는 $\\left(\\dfrac{1+7+1}{3}, \\dfrac{0+6+6}{3}\\right)=(3, 4)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기울어진 빗변 AB를 지름으로 하는 원 위의 직각삼각형 최대 넓이 조건을 푸는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 기울기 -1과 반지름 거리, 사분면 조건 필터링만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수평이던 빗변 $AB$를 기울기 $1$인 사선 $A(1, 0), B(7, 6)$으로 기울여 수직 반지름 이동과 $y>0$ 조건 필터링을 결합해 심화했다.",
    "primaryMethod": "$AB$ 중점 $M(4, 3)$에서 직선 $AB$에 수직이고 길이 $3\\sqrt{2}$만큼 떨어진 점 중 $y>0$인 $C(1, 6)$을 찾아 무게중심을 구한다.",
    "decisiveStep": "후보 $(7, 0)$이 $y>0$ 조건에 위배되므로 $C(1, 6)$만 선택됨을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "지름의 원주각과 직각삼각형",
      "l4": "사선 빗변 직각삼각형 최대 넓이 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_HYPOTENUSE_MAX_CENTROID",
      "templateKey": "TPL_SLANTED_AB_Q1_CENTROID",
      "why": "사선 빗변 직각삼각형 최대 넓이 무게중심"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "좌표를 구하시오"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심 $G$",
            "evidenceType": "DIRECT"
          },
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점은",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $ABC$의"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 22,
    "problemTypeKey": "PT_MOVE_REFLECTION_SHORTEST",
    "templateKey": "TT_SHORTEST_MULTI_LINE",
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "주관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동 > 대칭이동을 이용한 최단거리",
    "tags": [
      "서술형",
      "대칭이동",
      "최단거리",
      "직각이등변삼각형"
    ],
    "content": "[서술형 4] $\\angle A=90^\\circ$이고 $\\overline{AB}=\\overline{AC}=10\\text{ m}$인 직각이등변삼각형 $ABC$가 있다. 변 $AB$를 $2:3$으로 내분하는 점 $P$에서 출발하여 변 $CA$ 위의 한 점과 변 $BC$ 위의 한 점을 차례로 지나 다시 $P$ 지점으로 돌아올 때, 이 경로의 최단 거리를 구하시오. [6점]",
    "choices": [],
    "answer": "$2\\sqrt{58}\\text{ m}$",
    "solution": "좌표평면 위에 $A(0, 0)$, $B(10, 0)$, $C(0, 10)$을 놓으면 변 $CA$는 $x=0$, 변 $BC$는 직선 $x+y=10$ 위에 있고, 변 $AB$를 $2:3$으로 내분하는 점은 $P(4, 0)$이다.\n점 $P(4, 0)$을 변 $CA$ ($x=0$)에 대하여 대칭이동한 점을 $P_1(-4, 0)$이라 하고,\n점 $P(4, 0)$을 직선 $BC$ ($x+y=10$)에 대하여 대칭이동한 점을 $P_2(10-0, 10-4)=(10, 6)$이라 하자.\n경로의 길이는 $\\overline{P_1P_2}$ 이상이며 선분 $P_1P_2$는 변 $CA$와 변 $BC$의 내부를 각각 지나므로 최단 거리는\n$\\overline{P_1P_2}=\\sqrt{(10-(-4))^2+(6-0)^2}=\\sqrt{196+36}=\\sqrt{232}=2\\sqrt{58}\\text{ m}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직각이등변삼각형의 각과 변의 길이, 내분점 조건이 발문에 완결 기술된 대칭이동 최단거리 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표축 설정, x=0 및 x+y=10 대칭이동과 두 점 거리 계산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "출발점 $P$를 중점에서 변 $AB$의 $2:3$ 내분점으로 바꾸어 좌표 설정과 $x+y=10$ 대칭이동을 적용하도록 심화했다.",
    "primaryMethod": "$A(0,0), B(10,0), C(0,10)$으로 놓고 $P(4, 0)$을 $x=0$과 $x+y=10$에 대칭이동한 $P_1, P_2$의 거리를 구한다.",
    "decisiveStep": "직선 $x+y=10$에 대한 대칭이동 공식 $(x, y)\\to(10-y, 10-x)$를 적용해 $P_2(10, 6)$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동을 이용한 최단거리",
      "l4": "직각삼각형 내분점 출발 반사 최단거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRI_REFLECT_MIN_PATH",
      "templateKey": "TPL_2_TO_3_DIV_PT_REFLECT",
      "why": "직각이등변삼각형 내분점 반사 최단거리"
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
            "term": "거리",
            "src": "stem",
            "quote": "최단 거리를"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "대칭이동한",
            "evidenceType": "DIRECT"
          },
          {
            "term": "내분",
            "src": "stem",
            "quote": "내분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직각이등변삼각형",
            "src": "stem",
            "quote": "직각이등변삼각형 $ABC$가"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
