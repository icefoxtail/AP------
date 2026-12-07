window.examTitle = "23_매산고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2023학년도 매산고 1학년 1학기 기말고사 유사2";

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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "평면좌표",
      "거리"
    ],
    "content": "두 점 $A(a, -2)$, $B(3, 4)$ 사이의 거리가 $2\\sqrt{13}$일 때, 모든 실수 $a$의 값의 합은? [4점]",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "두 점 사이의 거리 공식에 의하여 $\\overline{AB}=\\sqrt{(3-a)^2+(4-(-2))^2}=2\\sqrt{13}$이다.\n양변을 제곱하면 $(a-3)^2+36=52$이므로 $(a-3)^2=16$이다.\n따라서 $a-3=\\pm 4$에서 $a=7$ 또는 $a=-1$이다.\n그러므로 모든 실수 $a$의 값의 합은 $7+(-1)=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리가 주어졌을 때 미지 좌표의 합을 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 공식 양변 제곱과 이차방정식 두 근의 합산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표에서 거리를 직접 구하는 원본 문항을 거리가 주어졌을 때 미지 좌표의 합을 역산하는 문제로 전환했다.",
    "level": "하",
    "primaryMethod": "거리 공식 $(a-3)^2+6^2=(2\\sqrt{13})^2$에서 두 실수 $a=-1, 7$을 구해 합산한다.",
    "decisiveStep": "$(a-3)^2=16$에서 양수·음수 제곱근 두 해를 모두 추출한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-053: 거리가 주어진 상태에서 미지 x좌표의 모든 실수 값 합을 구하는 역산 구조"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "두 점 사이의 거리 공식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_DISTANCE_UNKNOWN",
    "rpmPrimaryRecordId": "H1-RPM-053",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "절편"
    ],
    "content": "$x$절편이 $y$절편의 $2$배이고 점 $(4, 3)$을 지나는 직선의 방정식이 $ax+by-10=0$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? (단, $ab\\ne 0$) [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$y$절편을 $k$ ($k\\ne 0$)라 하면 $x$절편은 $2k$이므로 직선의 방정식은 $\\dfrac{x}{2k}+\\dfrac{y}{k}=1$이다.\n이 직선이 점 $(4, 3)$을 지나므로 $\\dfrac{4}{2k}+\\dfrac{3}{k}=1$, 즉 $\\dfrac{5}{k}=1$에서 $k=5$이다.\n따라서 직선의 방정식은 $\\dfrac{x}{10}+\\dfrac{y}{5}=1$이므로 양변에 $10$을 곱하면 $x+2y-10=0$이다.\n그러므로 $a=1$, $b=2$에서 $a+b=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x절편과 y절편의 비율 및 지나는 한 점으로 직선의 방정식을 결정하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절편형 직선 방정식에 점 좌표를 대입하여 계수를 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기와 한 점이 주어진 직선 구하기를 x·y절편의 배수 조건과 일반형 계수 비교로 전환했다.",
    "level": "하",
    "primaryMethod": "절편형 직선 $\\dfrac{x}{2k}+\\dfrac{y}{k}=1$에 $(4, 3)$을 대입해 $k=5$를 구한 뒤 일반형으로 정리한다.",
    "decisiveStep": "$\\dfrac{2}{k}+\\dfrac{3}{k}=1$에서 $y$절편 $k=5$를 결정하고 상수항 $-10$에 맞추어 계수를 비교한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "x절편과 y절편이 주어진 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_INTERCEPT_RATIO",
      "why": "high1.json H1-RPM-059: 절편 비와 한 점 조건을 결합해 일반형 계수 합을 묻는 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선의 방정식"
          }
        ],
        "method": [
          {
            "term": "절편",
            "src": "stem",
            "quote": "$x$절편이 $y$절편의 $2$배",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_MULTI_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-060",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_BASIC",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "해"
    ],
    "content": "이차부등식 $ax^2+bx+6\\ge 0$의 해가 $-1\\le x\\le 3$일 때, 상수 $a, b$에 대하여 $a-b$의 값은? [4.2점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "이차부등식 $ax^2+bx+6\\ge 0$의 해가 $-1\\le x\\le 3$이므로 이차항의 계수 $a$는 $a<0$이다.\n해가 $-1\\le x\\le 3$이고 최고차항의 계수가 $a$인 이차부등식은 $a(x+1)(x-3)\\ge 0$, 즉 $ax^2-2ax-3a\\ge 0$이다.\n계수를 비교하면 $-3a=6$이므로 $a=-2$이고, $b=-2a=4$이다.\n따라서 $a-b=-2-4=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "해의 범위가 주어진 이차부등식의 미정계수를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등호 방향에 따른 최고차항 부호 판정과 계수 비교만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식을 직접 푸는 순방향 문항을 해가 주어졌을 때 부등호 방향에서 최고차항 부호를 판별해 계수를 역산하는 문항으로 발전시켰다.",
    "level": "중하",
    "primaryMethod": "부등호 방향과 닫힌 해 구간에서 $a<0$을 확인하고 $a(x+1)(x-3)\\ge 0$의 계수를 비교한다.",
    "decisiveStep": "$-3a=6$에서 $a=-2$를 결정해 $b=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차부등식의 해",
      "l4": "해가 주어진 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_INEQ_INVERSE",
      "templateKey": "TPL_QUAD_INEQ_FROM_ROOTS",
      "why": "high1.json H1-RPM-047: 해가 주어진 이차부등식의 부호 판별 및 계수 비교 역산"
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
            "term": "해",
            "src": "stem",
            "quote": "해가 $-1\\le x\\le 3$"
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $ax^2+bx+6\\ge 0$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 4,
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "평면좌표",
      "무게중심",
      "거리"
    ],
    "content": "삼각형 $ABC$의 두 꼭짓점이 $A(-2, 5)$, $B(4, -1)$이고 무게중심이 $G(2, 3)$일 때, 선분 $CG$의 길이는? [4.3점]",
    "choices": [
      "$\\sqrt{5}$",
      "$\\sqrt{6}$",
      "$\\sqrt{7}$",
      "$2\\sqrt{2}$",
      "$3$"
    ],
    "answer": "④",
    "solution": "점 $C$의 좌표를 $(x, y)$라 하면 삼각형 $ABC$의 무게중심이 $G(2, 3)$이므로\n$\\dfrac{-2+4+x}{3}=2$, $\\dfrac{5+(-1)+y}{3}=3$이다.\n이를 풀면 $x=4$, $y=5$이므로 $C(4, 5)$이다.\n따라서 선분 $CG$의 길이는 $\\overline{CG}=\\sqrt{(4-2)^2+(5-3)^2}=\\sqrt{4+4}=2\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 꼭짓점과 무게중심 좌표로부터 나머지 꼭짓점과 선분 길이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 좌표 공식과 거리 공식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 꼭짓점에서 무게중심을 구하는 문항을 무게중심으로 미지 꼭짓점 $C$를 역산한 뒤 $\\overline{CG}$의 거리까지 결합한 2단계 구조로 전환했다.",
    "level": "하",
    "primaryMethod": "무게중심 공식으로 $C(4, 5)$를 역산한 뒤 $\\overline{CG}$의 길이를 계산한다.",
    "decisiveStep": "$\\frac{2+x}{3}=2$, $\\frac{4+y}{3}=3$에서 $C(4, 5)$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "삼각형의 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIANGLE_CENTROID",
      "templateKey": "TPL_CENTROID_VERTEX_RECOVERY",
      "why": "high1.json H1-RPM-055: 무게중심에서 꼭짓점 역산 후 거리 결합"
    },
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "선분 $CG$의 길이"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심이 $G(2, 3)$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_REVERSE",
    "rpmPrimaryRecordId": "H1-RPM-057",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "평면좌표",
      "최솟값"
    ],
    "content": "두 점 $A(1, 5)$, $B(3, -1)$과 직선 $y=x$ 위의 점 $P$에 대하여 $\\overline{AP}^2+\\overline{BP}^2$이 최소가 될 때, 점 $P$의 좌표 $(a, a)$와 최솟값 $m$에 대하여 $a+m$의 값은? [4.4점]",
    "choices": [
      "$22$",
      "$24$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "①",
    "solution": "점 $P$가 직선 $y=x$ 위의 점이므로 $P(t, t)$라 하면\n$\\overline{AP}^2+\\overline{BP}^2=(t-1)^2+(t-5)^2+(t-3)^2+(t+1)^2$\n$=4t^2-16t+36=4(t-2)^2+20$이다.\n따라서 $t=2$일 때 최솟값 $m=20$을 가지며, 이때 점 $P$의 좌표는 $(2, 2)$이므로 $a=2$이다.\n그러므로 $a+m=2+20=22$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선 $y=x$ 위의 동점에 대한 거리 제곱 합의 최솟값을 완전제곱식으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 $t$에 대한 이차식 전개 및 완전제곱식 변형만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $P$의 자취를 $x$축에서 직선 $y=x$ 위로 확장하여 두 좌표 모두에 매개변수 $t$가 들어가도록 진화시켰다.",
    "level": "중하",
    "primaryMethod": "$P(t, t)$로 두고 $\\overline{AP}^2+\\overline{BP}^2$을 $t$에 대한 이차식으로 정리해 완전제곱식으로 최솟값을 구한다.",
    "decisiveStep": "$4t^2-16t+36=4(t-2)^2+20$으로 변형하여 $a=2, m=20$을 동시에 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리의 제곱의 합의 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_DIST_SQ_SUM_ON_LINE",
      "why": "high1.json H1-RPM-053: x축 위 점에서 직선 y=x 위 점으로 조건 확장"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값 $m$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "4(t-2)^2+20",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=x$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
    "templateKey": "TPL_DISTANCE_SQSUM_MIN",
    "rpmPrimaryRecordId": "H1-RPM-053",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "접선",
      "정수"
    ],
    "content": "원 $x^2+y^2=25$ 위의 점 $P(a, b)$에서의 접선이 원 $x^2+(y-6)^2=9$와 만나지 않도록 하는 모든 정수 $b$의 값의 합은? [4.5점]",
    "choices": [
      "$-16$",
      "$-14$",
      "$-12$",
      "$-10$",
      "$-8$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2=25$ 위의 점 $P(a, b)$에서의 접선의 방정식은 $ax+by-25=0$이다.\n단, 점 $P$는 원 위의 점이므로 $a^2+b^2=25$이고 $-5\\le b\\le 5$이다.\n이 접선이 중심이 $(0, 6)$이고 반지름의 길이가 $3$인 원과 만나지 않으려면 중심 $(0, 6)$과 접선 사이의 거리 $d$가 $3$보다 커야 한다.\n$d=\\dfrac{|6b-25|}{\\sqrt{a^2+b^2}}=\\dfrac{|6b-25|}{5}>3$에서 $|6b-25|>15$이다.\n$6b-25>15$이면 $b>\\dfrac{20}{3}$이므로 $-5\\le b\\le 5$에 모순이고,\n$6b-25<-15$이면 $b<\\dfrac{5}{3}$이다.\n따라서 가능한 정수 $b$는 $-5, -4, -3, -2, -1, 0, 1$이므로 그 합은 $-14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 방정식과 다른 원 중심 사이의 거리 조건으로 정수 좌표를 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원 위 점 접선 공식과 점과 직선 사이의 거리 부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점에서 만나는 조건($d<r$)을 만나지 않는 조건($d>r$)으로 반전시키고 $y$좌표 $b$의 범위 제한($|b|\\le 5$)과 결합해 합을 묻도록 변형했다.",
    "level": "중",
    "primaryMethod": "접선 $ax+by=25$와 중심 $(0, 6)$ 사이의 거리 $\\dfrac{|6b-25|}{5}>3$ 및 $-5\\le b\\le 5$를 연립한다.",
    "decisiveStep": "$|6b-25|>15$와 원 위의 점 조건 $-5\\le b\\le 5$를 함께 만족하는 정수 $b$를 선별한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "원 위의 점에서의 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TPL_TANGENT_DISTANCE_TO_SECOND_CIRCLE",
      "why": "high1.json H1-RPM-067: 만나지 않는 조건(d>r)과 y좌표 범위 결합 변형"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $b$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2=25$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT",
    "rpmPrimaryRecordId": "H1-RPM-070",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "수직이등분선",
      "기울기"
    ],
    "content": "두 점 $A(-2, 1)$, $B(4, 5)$를 이은 선분 $AB$의 수직이등분선이 직선 $2x+ay-1=0$과 수직일 때, 상수 $a$와 이 수직이등분선의 $y$절편 $k$에 대하여 $a+k$의 값은? [4.6점]",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "①",
    "solution": "선분 $AB$의 중점의 좌표는 $\\left(\\dfrac{-2+4}{2}, \\dfrac{1+5}{2}\\right)=(1, 3)$이고, 직선 $AB$의 기울기는 $\\dfrac{5-1}{4-(-2)}=\\dfrac{2}{3}$이다.\n따라서 수직이등분선의 기울기는 $-\\dfrac{3}{2}$이므로 방정식은 $y=-\\dfrac{3}{2}(x-1)+3=-\\dfrac{3}{2}x+\\dfrac{9}{2}$이다.\n여기서 $y$절편은 $k=\\dfrac{9}{2}$이다.\n한편 이 수직이등분선이 직선 $2x+ay-1=0$, 즉 $y=-\\dfrac{2}{a}x+\\dfrac{1}{a}$과 수직이므로 $\\left(-\\dfrac{3}{2}\\right)\\left(-\\dfrac{2}{a}\\right)=-1$에서 $a=-3$이다.\n그러므로 $a+k=-3+\\dfrac{9}{2}=\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직이등분선의 방정식과 다른 직선과의 수직 조건을 결합한 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점·기울기 계산 및 수직 기울기 곱 $-1$ 조건만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 조건에서 수직 조건으로 바꾸고 수직이등분선의 $y$절편 $k$까지 함께 구해 합산하도록 2단계를 추가했다.",
    "level": "중",
    "primaryMethod": "선분 $AB$의 중점과 수직 기울기로 수직이등분선을 구한 뒤 $2x+ay-1=0$과의 수직 조건을 적용한다.",
    "decisiveStep": "$\\left(-\\dfrac{3}{2}\\right)\\left(-\\dfrac{2}{a}\\right)=-1$에서 $a=-3$을 구하고 $y$절편 $k=\\dfrac{9}{2}$와 더한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "선분의 수직이등분선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_PERP_BISECTOR",
      "templateKey": "TPL_PERP_BISECTOR_AND_ORTHOGONAL",
      "why": "high1.json H1-RPM-061: 평행 대신 수직 조건과 y절편 합산 결합"
    },
    "crossConceptKeys": [
      "CC_PERPENDICULAR_SLOPE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "절편",
            "src": "stem",
            "quote": "$y$절편 $k$"
          }
        ],
        "method": [
          {
            "term": "수직이등분선",
            "src": "stem",
            "quote": "수직이등분선",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_PERP_BISECTOR",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_BASIC",
    "category": "일차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "활용"
    ],
    "content": "수련회에 참가한 학생들이 텐트에 나누어 자려고 한다. 한 텐트에 $4$명씩 배정하면 $11$명이 남고, 한 텐트에 $6$명씩 배정하면 마지막 텐트에는 $1$명 이상 $5$명 이하가 배정되고 빈 텐트가 $2$개 남는다. 가능한 텐트 개수의 최솟값과 최댓값의 합은? [4.7점]",
    "choices": [
      "$22$",
      "$23$",
      "$24$",
      "$25$",
      "$26$"
    ],
    "answer": "⑤",
    "solution": "텐트의 개수를 $x$개라 하면 전체 학생 수는 $4x+11$명이다.\n한 텐트에 $6$명씩 배정할 때 빈 텐트가 $2$개 남고 마지막 텐트에는 $1$명 이상 $5$명 이하가 배정되므로,\n$6(x-3)+1\\le 4x+11\\le 6(x-3)+5$\n즉 $6x-17\\le 4x+11\\le 6x-13$이 성립한다.\n왼쪽 부등식 $6x-17\\le 4x+11$에서 $2x\\le 28$이므로 $x\\le 14$이고,\n오른쪽 부등식 $4x+11\\le 6x-13$에서 $24\\le 2x$이므로 $x\\ge 12$이다.\n따라서 $12\\le x\\le 14$이므로 최솟값은 $12$, 최댓값은 $14$이고 그 합은 $12+14=26$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "문장제 텐트 배정 조건을 연립일차부등식으로 세우는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 해 범위 계산과 최솟값·최댓값 합산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 빈 의자 개수 조건에 마지막 텐트 인원 범위($1$명 이상 $5$명 이하)를 명시해 부등호의 등호 경계를 명확히 세우도록 변형했다.",
    "level": "중",
    "primaryMethod": "학생 수 $4x+11$을 $6(x-3)+1$과 $6(x-3)+5$ 사이로 두어 연립일차부등식을 푼다.",
    "decisiveStep": "빈 텐트 $2$개와 마지막 텐트 $1$개를 제외한 $x-3$개에 $6$명씩 채워 부등식을 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "의자·텐트 배정 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINEAR_INEQ_WORD",
      "templateKey": "TPL_TENT_ASSIGNMENT_INEQUALITY",
      "why": "high1.json H1-RPM-044: 마지막 텐트 인원 범위가 명시된 연립일차부등식 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값"
          },
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "왼쪽 부등식",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
    "rpmPrimaryRecordId": "H1-RPM-046",
    "subUnit": "연립부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_NUMBER_OPERATION",
    "category": "복소수",
    "tags": [
      "객관식",
      "복소수",
      "허근",
      "주기"
    ],
    "content": "방정식 $x^2+x+1=0$의 한 허근을 $\\omega$라 하고, 복소수 $z=\\dfrac{1-i}{\\sqrt{2}}$이라 하자. $100$ 이하의 자연수 $n$ 중에서 $\\omega^n+z^n=0$을 만족시키는 모든 자연수 $n$의 개수는? (단, $i=\\sqrt{-1}$) [4.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$\\omega^2+\\omega+1=0$의 양변에 $\\omega-1$을 곱하면 $\\omega^3=1$이므로 $\\omega^n$은 주기 $3$으로 $\\omega, \\omega^2, 1$을 반복한다.\n한편 $z^2=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=-i$이므로 $z^4=-1$, $z^8=1$이다. 즉 $z^n$은 주기 $8$을 가진다.\n$\\omega^n=-z^n$이 성립하려면 두 복소수의 거듭제곱 값이 모두 실수이거나 절댓값이 같은 허수여야 하는데, $\\omega^n$의 허수부는 $0$ 또는 $\\pm\\dfrac{\\sqrt{3}}{2}$이고 $z^n$의 허수부는 $0, \\pm\\dfrac{1}{\\sqrt{2}}, \\pm 1$이므로 허수일 때는 $\\omega^n+z^n=0$이 될 수 없다.\n따라서 $\\omega^n$과 $z^n$이 모두 실수이면서 부호가 반대여야 한다.\n$\\omega^n$이 실수인 경우는 $n$이 $3$의 배수일 때 $\\omega^n=1$뿐이므로 $z^n=-1$이어야 한다.\n$z^n=-1$은 $n=8k+4$ ($k$는 $0$ 이상의 정수)일 때 성립한다.\n$3$의 배수이면서 $8$로 나눈 나머지가 $4$인 자연수 $n$은 $n=24m+12$ ($m=0, 1, 2, \\cdots$) 꼴이다.\n$100$ 이하의 자연수 중 해당하는 $n$은 $12, 36, 60, 84$로 모두 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 복소수의 주기성을 비교하여 합이 0이 되는 자연수 개수를 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 3과 주기 8의 성질 및 실수/허수부 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최소 자연수 $n$ 하나만 찾던 문항을 실수부·허수부 분리 논증 후 $100$ 이하 전체 개수(주기 $24$의 합동 조건)를 구하는 문항으로 발전시켰다.",
    "level": "중상",
    "primaryMethod": "$\\omega^3=1$(주기 3)과 $z^4=-1, z^8=1$(주기 8)을 구해 $\\omega^n=1, z^n=-1$이 동시에 성립하는 $n\\equiv 12\\pmod{24}$를 찾는다.",
    "decisiveStep": "$\\omega^n$은 실수값이 $1$뿐이므로 $z^n=-1$, 즉 $3\\mid n$과 $n\\equiv 4\\pmod 8$을 동시에 만족해야 함을 보인다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 거듭제곱",
      "l4": "허근과 복소수의 주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPLEX_POWER_CYCLE",
      "templateKey": "TPL_OMEGA_Z_LCM_PERIOD",
      "why": "high1.json H1-RPM-022: 최소 자연수에서 100 이하 만족 개수(주기 LCM 24)로 확장"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_UPPER_BOUND"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모든 자연수 $n$의 개수"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "주기 $3$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z="
          },
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.9,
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
    "category": "고차방정식",
    "tags": [
      "객관식",
      "삼차방정식",
      "유리수"
    ],
    "content": "계수가 유리수인 삼차방정식 $f(x)=x^3+ax^2+bx+c=0$의 한 근이 $1-\\sqrt{3}$이고, 나머지 한 근이 $2$일 때, 방정식 $f(2x+1)=0$의 세 근의 곱은? [4.9점]",
    "choices": [
      "$-\\dfrac{3}{4}$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{3}{8}$",
      "$-\\dfrac{1}{4}$",
      "$-\\dfrac{1}{8}$"
    ],
    "answer": "③",
    "solution": "방정식 $f(x)=0$의 계수가 모두 유리수이고 한 근이 $1-\\sqrt{3}$이므로 켤레근 $1+\\sqrt{3}$도 근이다.\n따라서 $f(x)=0$의 세 근은 $2$, $1-\\sqrt{3}$, $1+\\sqrt{3}$이다.\n방정식 $f(2x+1)=0$의 세 근을 $\\alpha, \\beta, \\gamma$라 하면\n$2\\alpha+1=2$, $2\\beta+1=1-\\sqrt{3}$, $2\\gamma+1=1+\\sqrt{3}$이다.\n따라서 $\\alpha=\\dfrac{1}{2}$, $\\beta=-\\dfrac{\\sqrt{3}}{2}$, $\\gamma=\\dfrac{\\sqrt{3}}{2}$이다.\n그러므로 세 근의 곱은 $\\alpha\\beta\\gamma=\\dfrac{1}{2}\\cdot\\left(-\\dfrac{\\sqrt{3}}{2}\\right)\\cdot\\dfrac{\\sqrt{3}}{2}=-\\dfrac{3}{8}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리계수 켤레무리근과 치환 방정식의 세 근의 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 판별 및 일차식 치환 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 근의 합을 묻던 원본과 달리 $f(2x+1)=0$의 세 근을 각각 구해 곱을 계산하도록 변형했다.",
    "level": "중",
    "primaryMethod": "유리계수 조건으로 켤레근 $1+\\sqrt{3}$을 찾고 $2x+1$이 각 근과 같아지는 $x$의 곱을 계산한다.",
    "decisiveStep": "$2x+1$에 세 근을 대입해 $\\frac{1}{2}, -\\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{3}}{2}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 근과 계수의 관계",
      "l4": "유리계수 켤레근과 f(ax+b)=0"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CUBIC_SUBSTITUTION_ROOTS",
      "templateKey": "TPL_CUBIC_CONJUGATE_PRODUCT",
      "why": "high1.json H1-RPM-039: 세 근의 합 대신 세 근의 곱으로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL_COEFFICIENTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식"
          }
        ],
        "method": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "유리수"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_DEGREE_EQUATION_TRANSFORM",
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.9,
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
    "category": "일차부등식",
    "tags": [
      "객관식",
      "절댓값",
      "부등식",
      "정수"
    ],
    "content": "부등식 $|x-2|+\\sqrt{x^2+4x+4}\\le 6$을 만족시키는 모든 정수 $x$의 개수는? [4.9점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{x^2+4x+4}=\\sqrt{(x+2)^2}=|x+2|$이므로 주어진 부등식은 $|x-2|+|x+2|\\le 6$이다.\n(i) $x<-2$일 때: $-(x-2)-(x+2)\\le 6$에서 $-2x\\le 6$, 즉 $x\\ge -3$이므로 $-3\\le x<-2$이다.\n(ii) $-2\\le x<2$일 때: $-(x-2)+(x+2)\\le 6$에서 $4\\le 6$은 항상 성립하므로 $-2\\le x<2$이다.\n(iii) $x\\ge 2$일 때: $(x-2)+(x+2)\\le 6$에서 $2x\\le 6$, 즉 $x\\le 3$이므로 $2\\le x\\le 3$이다.\n(i)~(iii)을 종합하면 해는 $-3\\le x\\le 3$이다.\n따라서 만족시키는 정수 $x$는 $-3, -2, -1, 0, 1, 2, 3$으로 모두 $7$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근을 절댓값으로 고친 뒤 구간을 나누어 부등식의 정수 해 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3개 구간 분리 및 공통 해 도출만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "바깥 범위($\\ge$) 해 구하기를 닫힌 구간($\\le$)으로 전환하고 중간 구간에서 항등적으로 성립함을 확인해 정수 해 개수를 세도록 했다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{(x+2)^2}=|x+2|$로 고친 뒤 $x=-2, 2$를 경계로 3구간으로 나누어 해를 구한다.",
    "decisiveStep": "$-2\\le x<2$ 구간에서 $4\\le 6$이 항상 성립함을 놓치지 않고 전체 해 $-3\\le x\\le 3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "두 절댓값의 합 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_INEQUALITY",
      "templateKey": "TPL_DOUBLE_ABS_LE_COUNT",
      "why": "high1.json H1-RPM-045: 제곱근 절댓값 변환 후 닫힌 구간 정수 개수"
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
            "quote": "모든 정수 $x$의 개수"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "$|x-2|+|x+2|\\le 6$",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
    "rpmPrimaryRecordId": "H1-RPM-046",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "접선",
      "넓이"
    ],
    "content": "원 밖의 한 점 $P(3, 4)$에서 원 $x^2+y^2-6x+2y+1=0$에 그은 두 접선이 $x$축과 만나는 두 점을 각각 $A, B$라 할 때, 삼각형 $PAB$의 넓이는? [5.1점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x-3)^2+(y+1)^2=9$이므로 중심은 $C(3, -1)$이고 반지름의 길이는 $3$이다.\n점 $P(3, 4)$를 지나는 접선의 기울기를 $m$이라 하면 접선의 방정식은 $y=m(x-3)+4$, 즉 $mx-y-3m+4=0$이다.\n중심 $C(3, -1)$과 이 접선 사이의 거리가 반지름 $3$과 같으므로\n$\\dfrac{|3m-(-1)-3m+4|}{\\sqrt{m^2+1}}=3$, 즉 $\\dfrac{5}{\\sqrt{m^2+1}}=3$이다.\n양변을 제곱하여 정리하면 $m^2+1=\\dfrac{25}{9}$에서 $m^2=\\dfrac{16}{9}$이므로 $m=\\pm\\dfrac{4}{3}$이다.\n두 접선의 방정식 $y=\\pm\\dfrac{4}{3}(x-3)+4$에 $y=0$을 대입하면 $x=0$ 또는 $x=6$이다.\n따라서 $A(0, 0)$, $B(6, 0)$ (또는 그 반대)이고 선분 $AB$의 길이는 $6$이다.\n점 $P(3, 4)$에서 $x$축까지의 높이가 $4$이므로 삼각형 $PAB$의 넓이는 $\\dfrac{1}{2}\\times 6\\times 4=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 밖의 점에서 그은 두 접선과 x축으로 둘러싸인 삼각형의 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원 표준형 변환, 접선 기울기 결정, x절편과 넓이 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "임의의 수직 직선 대신 $x$축과의 교점으로 삼각형을 구성해 대칭성과 유리수 기울기를 활용하는 심화 계산 문항으로 진화시켰다.",
    "level": "중상",
    "primaryMethod": "기울기 $m$을 둔 접선과 중심 $(3, -1)$ 사이의 거리가 $3$임을 이용해 두 $x$절편을 구한다.",
    "decisiveStep": "$\\dfrac{5}{\\sqrt{m^2+1}}=3$에서 $m=\\pm\\dfrac{4}{3}$을 얻어 $\\overline{AB}=6$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "원 밖의 점에서 그은 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TPL_TANGENT_FROM_EXTERNAL_TRIANGLE",
      "why": "high1.json H1-RPM-068: 원 밖 점 두 접선과 x축 삼각형 넓이"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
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
            "quote": "삼각형 $PAB$의 넓이"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "두 접선",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2-6x+2y+1=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_FROM_EXTERNAL_POINT",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "판별식",
      "정수"
    ],
    "content": "다음 조건을 모두 만족시키는 모든 정수 $k$의 값의 합은?\n<div class='note-box'>(가) 부등식 $(k-1)x^2-2(k-1)x+5>0$이 모든 실수 $x$에 대하여 성립한다.<br>(나) 부등식 $kx^2-6x+k\\le 0$의 해가 존재한다.</div> [5.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 $(k-1)x^2-2(k-1)x+5>0$이 모든 실수 $x$에 대하여 성립해야 한다.\n(i) $k=1$일 때: $5>0$이므로 모든 실수 $x$에 대하여 성립한다.\n(ii) $k\\ne 1$일 때: 이차항의 계수 $k-1>0$이고 판별식 $\\dfrac{D}{4}=(k-1)^2-5(k-1)<0$이어야 한다.\n$(k-1)(k-6)<0$에서 $1<k<6$이다.\n따라서 조건 (가)를 만족시키는 범위는 $1\\le k<6$이다.\n조건 (나)에서 $1\\le k<6$이므로 $k>0$인 경우만 확인하면 된다.\n이차부등식 $kx^2-6x+k\\le 0$ ($k>0$)의 해가 존재하려면 판별식 $\\dfrac{D}{4}=9-k^2\\ge 0$이어야 한다.\n따라서 $k^2\\le 9$에서 $-3\\le k\\le 3$이다.\n두 조건을 동시에 만족시키는 범위는 $1\\le k\\le 3$이므로 정수 $k$는 $1, 2, 3$이다.\n그러므로 모든 정수 $k$의 값의 합은 $1+2+3=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 계수가 미지수인 두 부등식의 항등 성립 및 해 존재 조건을 연립하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "k=1 경계 분류와 판별식 부등식 연립만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식 조건을 일반 부등식으로 바꾸어 $k=1$일 때 일차·상수 부등식이 성립하는 경계 케이스를 직접 판별하도록 심화했다.",
    "level": "상",
    "primaryMethod": "(가)에서 $k=1$ 경우와 $k>1$일 때 판별식 조건을 합쳐 $1\\le k<6$을 구한 뒤 (나)의 판별식과 교집합을 구한다.",
    "decisiveStep": "(가)가 '부등식'이므로 $k=1$일 때 $5>0$이 참이 되어 $k=1$이 포함됨을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "항상 성립하는 이차부등식",
      "l4": "최고차항 계수 경계 분류"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_INEQ_ALWAYS",
      "templateKey": "TPL_LEADING_COEFF_ZERO_BOUNDARY",
      "why": "high1.json H1-RPM-048: k=1 경계 판별과 해 존재 조건 결합"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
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
            "quote": "모든 정수 $k$의 값의 합"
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
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5.3,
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
      "삼각형",
      "넓이",
      "원"
    ],
    "content": "세 직선 $3x+4y-12=0$, $4x-3y+9=0$, $y=0$으로 둘러싸인 삼각형의 내접원의 넓이는? [5.3점]",
    "choices": [
      "$\\dfrac{9}{16}\\pi$",
      "$\\pi$",
      "$\\dfrac{19}{16}\\pi$",
      "$\\dfrac{5}{4}\\pi$",
      "$\\dfrac{25}{16}\\pi$"
    ],
    "answer": "⑤",
    "solution": "두 직선 $3x+4y-12=0$과 $4x-3y+9=0$의 기울기의 곱이 $\\left(-\\dfrac{3}{4}\\right)\\cdot\\dfrac{4}{3}=-1$이므로 두 직선은 서로 수직이다.\n두 직선의 교점을 $A$라 하면 연립방정식의 해는 $x=0, y=3$이므로 $A(0, 3)$이다.\n또한 $y=0$과의 교점을 각각 $B, C$라 하면 $B(4, 0)$, $C\\left(-\\dfrac{9}{4}, 0\\right)$이다.\n삼각형 $ABC$는 $\\angle A=90^\\circ$인 직각삼각형이므로 세 변의 길이는\n$\\overline{AB}=\\sqrt{4^2+3^2}=5$, $\\overline{AC}=\\sqrt{\\left(-\\dfrac{9}{4}\\right)^2+3^2}=\\dfrac{15}{4}$, $\\overline{BC}=4-\\left(-\\dfrac{9}{4}\\right)=\\dfrac{25}{4}$이다.\n내접원의 반지름의 길이를 $r$이라 하면 직각삼각형에서 $r=\\dfrac{\\overline{AB}+\\overline{AC}-\\overline{BC}}{2}=\\dfrac{5+\\dfrac{15}{4}-\\dfrac{25}{4}}{2}=\\dfrac{5}{4}$이다.\n따라서 내접원의 넓이는 $\\pi r^2=\\dfrac{25}{16}\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 직선으로 둘러싸인 직각삼각형의 내접원 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직교 판별, 세 꼭짓점 좌표, 직각삼각형 내접원 반지름 공식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축 대신 $x$축($y=0$)을 경계로 하고 둘레 대신 내접원의 넓이를 구하도록 변형했다.",
    "level": "중상",
    "primaryMethod": "두 직선의 수직성과 세 교점을 구해 직각삼각형의 내접원 반지름 $r=\\dfrac{a+b-c}{2}$를 적용한다.",
    "decisiveStep": "기울기 곱 $-1$에서 직각삼각형을 확인해 분수 변 길이에서도 내접원 반지름 $r=\\dfrac{5}{4}$를 빠르게 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "삼각형의 내접원",
      "l4": "세 직선으로 둘러싸인 삼각형의 내접원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_INCIRCLE",
      "templateKey": "TPL_THREE_LINES_INCIRCLE_AREA",
      "why": "high1.json H1-RPM-064: 직각삼각형 내접원의 둘레 대신 넓이 계산"
    },
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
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
            "quote": "넓이"
          }
        ],
        "method": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "내접원의 반지름",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "세 직선"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_INCIRCLE",
    "subUnit": "원의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "단답형",
      "평면좌표",
      "외분",
      "내분"
    ],
    "content": "두 점 $A(a, 2)$, $B(4, b)$에 대하여 선분 $AB$를 $2:1$로 외분하는 점의 좌표가 $(10, 8)$일 때, 선분 $AB$를 $1:2$로 내분하는 점의 좌표를 $(p, q)$라 하자. $p+q$의 값을 구하시오. [3점]",
    "choices": [],
    "answer": "3",
    "solution": "선분 $AB$를 $2:1$로 외분하는 점의 좌표는 $\\left(\\dfrac{2\\cdot 4-1\\cdot a}{2-1}, \\dfrac{2\\cdot b-1\\cdot 2}{2-1}\\right)=(8-a, 2b-2)$이다.\n이 점이 $(10, 8)$이므로 $8-a=10$에서 $a=-2$, $2b-2=8$에서 $b=5$이다.\n따라서 $A(-2, 2)$, $B(4, 5)$이고 선분 $AB$를 $1:2$로 내분하는 점은\n$p=\\dfrac{1\\cdot 4+2\\cdot(-2)}{1+2}=0$, $q=\\dfrac{1\\cdot 5+2\\cdot 2}{1+2}=3$이다.\n그러므로 $p+q=0+3=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외분점 좌표에서 미지 끝점을 역산한 뒤 내분점을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "외분점 공식 역산과 내분점 공식 적용만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 내분점 역산을 외분점 역산 후 다른 비율의 내분점을 다시 구하는 2단계 구조로 발전시켰다.",
    "level": "하",
    "primaryMethod": "외분점 공식으로 $a=-2, b=5$를 구한 뒤 $A, B$의 $1:2$ 내분점 좌표를 계산한다.",
    "decisiveStep": "$(8-a, 2b-2)=(10, 8)$에서 $A(-2, 2), B(4, 5)$를 먼저 확정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "외분점 역산 및 내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DIVIDE",
      "templateKey": "TPL_EXT_DIV_THEN_INT_DIV",
      "why": "high1.json H1-RPM-054: 외분점 역산과 내분점 계산 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$1:2$로 내분하는 점"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "$2:1$로 외분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_BOTH",
    "rpmPrimaryRecordId": "H1-RPM-056",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "단답형",
      "직선의 방정식",
      "거리",
      "최댓값",
      "최솟값"
    ],
    "content": "두 점 $A(-1, 2)$, $B(3, -2)$를 이은 선분 $AB$ 위의 점 $P$와 점 $C(4, 5)$ 사이의 거리 $\\overline{CP}$의 최솟값을 $m$, 최댓값을 $M$이라 할 때, $m^2+M^2$의 값을 구하시오. [3점]",
    "choices": [],
    "answer": "82",
    "solution": "두 점 $A(-1, 2)$, $B(3, -2)$를 지나는 직선 $AB$의 기울기는 $\\dfrac{-2-2}{3-(-1)}=-1$이므로 직선 $AB$의 방정식은 $x+y-1=0$이다.\n점 $C(4, 5)$에서 직선 $AB$에 내린 수선의 발을 $H$라 하면 직선 $CH$의 방정식은 $y=x+1$이다.\n두 직선의 교점 $H$의 좌표는 $(0, 1)$이며, $-1\\le 0\\le 3$이므로 점 $H$는 선분 $AB$ 위에 존재한다.\n따라서 최솟값 $m$은 점 $C$와 직선 $AB$ 사이의 거리이므로 $m=\\dfrac{|4+5-1|}{\\sqrt{1^2+1^2}}=4\\sqrt{2}$, 즉 $m^2=32$이다.\n한편 선분 $AB$의 양 끝점까지의 거리의 제곱은 $\\overline{CA}^2=(4+1)^2+(5-2)^2=34$, $\\overline{CB}^2=(4-3)^2+(5+2)^2=50$이다.\n따라서 최댓값의 제곱은 $M^2=50$이므로 $m^2+M^2=32+50=82$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점에서 선분까지의 거리의 최솟값과 최댓값 제곱 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수선의 발 위치 확인 및 양 끝점 거리 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점에서 선분까지의 최단 거리만 묻던 문항에 최장 거리(양 끝점 중 먼 점)까지 함께 구해 $m^2+M^2$을 계산하도록 확장했다.",
    "level": "중",
    "primaryMethod": "수선의 발 $H(0, 1)$이 선분 $AB$ 위에 있음을 확인해 $m^2$을 구하고, $\\overline{CA}^2, \\overline{CB}^2$ 중 큰 값을 $M^2$으로 택한다.",
    "decisiveStep": "수선의 발 $H(0, 1)$이 선분 $AB$ 내부에 속하는지 확인한 뒤 $m^2=32$, $M^2=50$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "점에서 선분까지의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_TO_SEGMENT",
      "templateKey": "TPL_POINT_TO_SEG_MIN_MAX",
      "why": "high1.json H1-RPM-062: 선분까지 최단거리와 최장거리 제곱 합 결합"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $m$"
          },
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리 $\\overline{CP}$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
    "templateKey": "TPL_COORD_DISTANCE_OPTIMIZATION_POLYGON_DISTANCE",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "단답형",
      "연립부등식",
      "절댓값",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases}|3x-2|\\le x+4\\\\2x^2-7x-4<0\\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합을 구하시오. [4점]",
    "choices": [],
    "answer": "6",
    "solution": "첫 번째 부등식 $|3x-2|\\le x+4$는 $-(x+4)\\le 3x-2\\le x+4$와 같다.\n왼쪽 부등식 $-x-4\\le 3x-2$에서 $x\\ge -\\dfrac{1}{2}$이고, 오른쪽 부등식 $3x-2\\le x+4$에서 $x\\le 3$이므로 $-\\dfrac{1}{2}\\le x\\le 3$이다.\n두 번째 부등식 $2x^2-7x-4<0$은 $(2x+1)(x-4)<0$이므로 $-\\dfrac{1}{2}<x<4$이다.\n두 부등식의 공통 범위는 $-\\dfrac{1}{2}<x\\le 3$이다.\n따라서 만족시키는 정수 $x$는 $0, 1, 2, 3$이므로 그 합은 $0+1+2+3=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 일차부등식과 이차부등식의 연립해에서 정수 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 부등식의 해 범위 교집합과 정수 추출만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 해의 양 끝점 합 대신 정수 해를 추출해 합산하고 경계 $-\\frac{1}{2}$의 등호 포함 여부를 따지도록 변형했다.",
    "level": "중",
    "primaryMethod": "$-(x+4)\\le 3x-2\\le x+4$와 $(2x+1)(x-4)<0$의 공통 범위를 구해 정수 해를 더한다.",
    "decisiveStep": "공통 범위 $-\\dfrac{1}{2}<x\\le 3$에서 정수 $0, 1, 2, 3$을 모두 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "절댓값 포함 연립부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_INEQ",
      "templateKey": "TPL_ABS_AND_QUAD_SYSTEM_INT_SUM",
      "why": "high1.json H1-RPM-050: 절댓값+이차 연립부등식 정수 해의 합"
    },
    "crossConceptKeys": [
      "CC_INEQUALITY_QUADRATIC"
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
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $x$의 값의 합"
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
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-046",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_EQUATION",
    "category": "도형의 방정식",
    "tags": [
      "단답형",
      "삼각형",
      "반원",
      "접선",
      "넓이"
    ],
    "content": "좌표평면 위의 세 점 $A(0, 4)$, $B(-3, 0)$, $C(3, 0)$을 꼭짓점으로 하는 삼각형 $ABC$가 있다. 변 $BC$ 위에 지름이 있고 삼각형 $ABC$ 내부에서 두 변 $AB$, $AC$에 접하는 반원의 두 접점을 각각 $P$, $Q$라 하고, 점 $P$, $Q$에서 $x$축에 내린 수선의 발을 각각 $S$, $R$이라 하자. 사각형 $PQRS$의 넓이가 $\\dfrac{q}{p}$일 때, $p+q$의 값을 구하시오. (단, $p, q$는 서로소인 자연수) [5점]",
    "choices": [],
    "answer": "4081",
    "solution": "삼각형 $ABC$는 $y$축에 대하여 대칭인 이등변삼각형이므로 반원의 중심은 원점 $O(0, 0)$이다.\n직각삼각형 $OAB$에서 $\\overline{OB}=3$, $\\overline{OA}=4$이므로 $\\overline{AB}=5$이다.\n원점 $O$에서 변 $AB$에 내린 수선의 발이 접점 $P$이므로 반원의 반지름의 길이 $r=\\overline{OP}$는\n$\\triangle OAB$의 넓이 관계에서 $\\dfrac{1}{2}\\cdot 3\\cdot 4=\\dfrac{1}{2}\\cdot 5\\cdot r$이므로 $r=\\dfrac{12}{5}$이다.\n직각삼각형 $OPB$에서 $\\overline{PB}=\\sqrt{3^2-\\left(\\dfrac{12}{5}\\right)^2}=\\dfrac{9}{5}$이고, $\\triangle PSB\\sim\\triangle OAB$이다.\n따라서 $\\overline{PS}=\\overline{PB}\\cdot\\dfrac{\\overline{OA}}{\\overline{AB}}=\\dfrac{9}{5}\\cdot\\dfrac{4}{5}=\\dfrac{36}{25}$이고,\n$\\overline{SB}=\\overline{PB}\\cdot\\dfrac{\\overline{OB}}{\\overline{AB}}=\\dfrac{9}{5}\\cdot\\dfrac{3}{5}=\\dfrac{27}{25}$이다.\n그러므로 $\\overline{OS}=3-\\dfrac{27}{25}=\\dfrac{48}{25}$이므로 $P\\left(-\\dfrac{48}{25}, \\dfrac{36}{25}\\right)$, 대칭성에 의해 $Q\\left(\\dfrac{48}{25}, \\dfrac{36}{25}\\right)$이다.\n직사각형 $PQRS$의 가로 길이는 $\\overline{PQ}=\\dfrac{96}{25}$, 세로 길이는 $\\overline{PS}=\\dfrac{36}{25}$이므로 넓이는 $\\dfrac{96}{25}\\times\\dfrac{36}{25}=\\dfrac{3456}{625}$이다.\n$3456$과 $625$는 서로소이므로 $p+q=625+3456=4081$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "이등변삼각형에 내접하는 반원과 접점에서의 수선의 발로 이루어진 직사각형 PQRS 도형이 필요함",
      "constructionSpec": {
        "type": "coordinate_geometry",
        "points": {
          "A": [
            0,
            4
          ],
          "B": [
            -3,
            0
          ],
          "C": [
            3,
            0
          ],
          "O": [
            0,
            0
          ],
          "P": [
            -1.92,
            1.44
          ],
          "Q": [
            1.92,
            1.44
          ],
          "S": [
            -1.92,
            0
          ],
          "R": [
            1.92,
            0
          ]
        },
        "semicircle": {
          "center": [
            0,
            0
          ],
          "radius": 2.4,
          "upperHalf": true
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "A",
            "C"
          ],
          [
            "B",
            "C"
          ],
          [
            "P",
            "Q"
          ],
          [
            "P",
            "S"
          ],
          [
            "Q",
            "R"
          ]
        ]
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 수선 OP와 닮음 삼각형 PSB 구조를 시각적으로 보여주는 보조선이 포함되어야 함",
      "constructionSpec": {
        "type": "coordinate_geometry",
        "auxiliarySegments": [
          [
            "O",
            "A"
          ],
          [
            "O",
            "P"
          ],
          [
            "O",
            "Q"
          ]
        ]
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표값을 유리수 피타고라스 삼각형($3:4:5$)으로 재구성하여 기약분수 $\\frac{q}{p}$의 $p+q$를 정확히 구하도록 고난도 계산력을 유지했다.",
    "level": "상",
    "primaryMethod": "$\\triangle OAB$ 넓이로 반원 반지름 $r=\\dfrac{12}{5}$를 구한 뒤 닮음비로 $P, Q$ 좌표를 계산해 직사각형 넓이를 구한다.",
    "decisiveStep": "$\\overline{PB}=\\dfrac{9}{5}$와 $\\triangle PSB\\sim\\triangle OAB$에서 $P$의 좌표를 $\\left(-\\dfrac{48}{25}, \\dfrac{36}{25}\\right)$로 도출한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "도형의 성질과 좌표",
      "l4": "삼각형에 내접하는 반원과 직사각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_GEOMETRY_COMBINED",
      "templateKey": "TPL_ISOSCELES_SEMICIRCLE_RECT_AREA",
      "why": "high1.json H1-RPM-063: 이등변삼각형 내접 반원 접점 직사각형 넓이"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 $PQRS$의 넓이"
          }
        ],
        "method": [
          {
            "term": "반원",
            "src": "stem",
            "quote": "접하는 반원",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$"
          },
          {
            "term": "서로소",
            "src": "stem",
            "quote": "서로소인 자연수"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TPL_CIRCLE_TANGENT_RIGHT_TRIANGLE",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "서술형",
      "이차부등식",
      "이차방정식",
      "해"
    ],
    "content": "이차방정식 $f(x)=0$의 서로 다른 두 실근이 $-1$, $5$이고, 이차부등식 $f\\left(\\dfrac{x+2k}{3}\\right)\\le 0$의 해가 $k^2-5k-1\\le x\\le 3k+5$를 만족시킬 때, 이차부등식 $f(3x-k)>0$의 해는 $x<\\alpha$ 또는 $x>\\beta$이다. $3(\\alpha+\\beta)$의 값을 구하는 과정을 서술하시오. (단, $k$는 상수) [10점]",
    "choices": [],
    "answer": "8",
    "solution": "이차방정식 $f(x)=0$의 서로 다른 두 실근이 $-1, 5$이므로 $f(x)=a(x+1)(x-5)$ ($a\\ne 0$)라 둘 수 있다.\n이차부등식 $f\\left(\\dfrac{x+2k}{3}\\right)\\le 0$의 해가 닫힌 구간 $k^2-5k-1\\le x\\le 3k+5$이므로 $f(t)\\le 0$의 해는 $-1\\le t\\le 5$이다. (따라서 $a>0$)\n$t=\\dfrac{x+2k}{3}$을 대입하면 $-1\\le\\dfrac{x+2k}{3}\\le 5$에서 $-2k-3\\le x\\le -2k+15$이다.\n주어진 해와 비교하면 $\\begin{cases}k^2-5k-1=-2k-3\\\\3k+5=-2k+15\\end{cases}$이다.\n둘째 식에서 $5k=10$이므로 $k=2$이고, 첫째 식에 대입하면 $4-10-1=-7=-2(2)-3$으로 성립한다.\n이제 $f(3x-2)>0$을 풀면 $a>0$이므로 $3x-2<-1$ 또는 $3x-2>5$이다.\n따라서 $x<\\dfrac{1}{3}$ 또는 $x>\\dfrac{7}{3}$이므로 $\\alpha=\\dfrac{1}{3}$, $\\beta=\\dfrac{7}{3}$이다.\n그러므로 $3(\\alpha+\\beta)=3\\left(\\dfrac{1}{3}+\\dfrac{7}{3}\\right)=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환된 이차부등식의 해 비교로 상수 k를 구한 뒤 새로운 치환 부등식을 푸는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 부호 판별 및 일차식 치환 부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 치환식의 계수를 바꾸고 두 경계 연립방정식에서 $k$의 유일성을 검증하는 서술형 구조를 유지했다.",
    "level": "중상",
    "primaryMethod": "$-1\\le \\dfrac{x+2k}{3}\\le 5$의 해를 주어진 구간과 비교해 $k=2$를 구한 뒤 $f(3x-2)>0$을 푼다.",
    "decisiveStep": "해가 닫힌 구간이므로 $a>0$임을 먼저 밝히고 두 경계식의 공통 해 $k=2$를 검증한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차부등식의 해",
      "l4": "f(ax+b) 꼴 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_INEQ_SUBSTITUTION",
      "templateKey": "TPL_QUAD_INEQ_F_AX_PLUS_B",
      "why": "high1.json H1-RPM-047: 치환 이차부등식 구간 비교 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $f(3x-k)>0$의 해"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $f(x)=0$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 방정식",
    "tags": [
      "서술형",
      "평면좌표",
      "각의이등분선정리",
      "내분",
      "원"
    ],
    "content": "세 점 $A(-1, 2)$, $B(2, 6)$, $C(8, -2)$를 꼭짓점으로 하는 삼각형 $ABC$에서 $\\angle B$의 이등분선이 변 $AC$와 만나는 점을 $D$라 할 때, 점 $D$를 중심으로 하고 점 $B$를 지나는 원의 방정식을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "(x-2)^2+(y-\\frac{2}{3})^2=\\frac{256}{9}",
    "solution": "두 변 $AB$와 $BC$의 길이를 각각 구하면\n$\\overline{AB}=\\sqrt{(2-(-1))^2+(6-2)^2}=\\sqrt{9+16}=5$,\n$\\overline{BC}=\\sqrt{(8-2)^2+(-2-6)^2}=\\sqrt{36+64}=10$이다.\n삼각형의 내각의 이등분선의 성질에 의하여 $\\overline{AD}:\\overline{DC}=\\overline{AB}:\\overline{BC}=5:10=1:2$이다.\n따라서 점 $D$는 선분 $AC$를 $1:2$로 내분하는 점이므로\n$D\\left(\\dfrac{1\\cdot 8+2\\cdot(-1)}{1+2}, \\dfrac{1\\cdot(-2)+2\\cdot 2}{1+2}\\right)=\\left(2, \\dfrac{2}{3}\\right)$이다.\n구하는 원의 중심은 $D\\left(2, \\dfrac{2}{3}\\right)$이고 점 $B(2, 6)$을 지나므로 반지름의 길이 $r$은\n$r=\\overline{BD}=\\sqrt{(2-2)^2+\\left(6-\\dfrac{2}{3}\\right)^2}=\\dfrac{16}{3}$이다.\n그러므로 구하는 원의 방정식은 $(x-2)^2+\\left(y-\\dfrac{2}{3}\\right)^2=\\dfrac{256}{9}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼각형 ABC에서 각 B의 내각의 이등분선이 변 AC와 만나는 점 D를 중심으로 하고 B를 지나는 원의 도형이 필요함",
      "constructionSpec": {
        "type": "coordinate_geometry",
        "points": {
          "A": [
            -1,
            2
          ],
          "B": [
            2,
            6
          ],
          "C": [
            8,
            -2
          ],
          "D": [
            2,
            0.6667
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "A"
          ],
          [
            "B",
            "D"
          ]
        ],
        "circle": {
          "center": [
            2,
            0.6667
          ],
          "radius": 5.3333
        }
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "각의 이등분선 정리에 의한 내분비 1:2와 반지름 BD를 나타내는 보조선이 필요함",
      "constructionSpec": {
        "type": "coordinate_geometry",
        "auxiliarySegments": [
          [
            "B",
            "D"
          ]
        ],
        "labels": {
          "AB": "5",
          "BC": "10",
          "ratio": "1:2"
        }
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 $\\overline{AD}$ 대신 $\\overline{BD}$(점 $B$를 지나는 원)로 바꾸어 중심 $D$의 좌표를 구한 뒤 두 점 $B, D$ 사이의 거리를 정확히 계산하도록 진화시켰다.",
    "level": "상",
    "primaryMethod": "각의 이등분선 정리로 $D$가 $AC$의 $1:2$ 내분점임을 구한 뒤 반지름 $\\overline{BD}$를 계산해 원의 방정식을 세운다.",
    "decisiveStep": "$\\overline{AB}:\\overline{BC}=1:2$에서 $D\\left(2, \\dfrac{2}{3}\\right)$를 구하고 $B(2, 6)$과의 거리 $\\dfrac{16}{3}$을 반지름으로 둔다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "내각의 이등분선과 원",
      "l4": "각의 이등분선 정리와 원의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_BISECTOR",
      "templateKey": "TPL_ANGLE_BISECTOR_CENTER_PASSING_B",
      "why": "high1.json H1-RPM-064: 각의 이등분선 교점 중심 및 꼭짓점 B 통과 원"
    },
    "crossConceptKeys": [
      "CC_ANGLE_BISECTOR",
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원의 방정식"
          }
        ],
        "method": [
          {
            "term": "각의이등분선정리",
            "src": "solution",
            "quote": "내각의 이등분선의 성질",
            "evidenceType": "NAMED"
          },
          {
            "term": "내분",
            "src": "solution",
            "quote": "$1:2$로 내분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "이등분선",
            "src": "stem",
            "quote": "이등분선"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_GEOMETRY_RATIO",
    "rpmPrimaryRecordId": "H1-RPM-055",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  }
];
