/* 2023학년도 매산고 고1 1학기 기말고사 유사시험지 */
window.examTitle = "23_매산고_1학기_기말_고1_유사";
window.examDisplayTitle = "23_매산고_1학기_기말_고1_유사";
window.examMeta = {
  "stem": "23_매산고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/23_매산고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 20,
  "totalScore": 100.0,
  "generatedAt": "2026-12-04"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리",
      "좌표평면 위 두 점 사이의 거리"
    ],
    "content": "두 점 $A(-2,5)$, $B(4,-1)$을 이은 선분 $\\overline{AB}$의 길이는? [4점]",
    "choices": [
      "$5\\sqrt{2}$",
      "$8$",
      "$6\\sqrt{2}$",
      "$7\\sqrt{2}$",
      "$6\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "두 점 사이의 거리 공식에 의하여 $\\overline{AB}=\\sqrt{(4-(-2))^2+(-1-5)^2}=\\sqrt{6^2+(-6)^2}=\\sqrt{72}=6\\sqrt{2}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 사이의 거리 공식에 바로 대입해 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 점 사이의 거리 공식에 좌표를 대입하여 선분의 길이를 계산한다.",
    "decisiveStep": "$\\sqrt{6^2+(-6)^2}=6\\sqrt{2}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "좌표평면 위 두 점 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_POINTS_DISTANCE",
      "templateKey": "TPL_H1_DIST_FORMULA_2D",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "두 점 사이의 거리"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "solution",
            "quote": "6^2+(-6)^2"
          }
        ],
        "method": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "\\sqrt{6^2+(-6)^2}",
            "evidenceType": "IMPLIED",
            "justification": "피타고라스 거리 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "4-(-2)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-053"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선의 방정식",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "기울기와 한 점이 주어진 직선의 방정식"
    ],
    "content": "기울기가 $-2$이고 점 $(3,-1)$을 지나는 직선의 방정식을 $y=ax+b$라 할 때, $a+b$의 값은? (단, $a,b$는 상수) [4.1점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "기울기가 $-2$이므로 $a=-2$이다. 직선 $y=-2x+b$가 점 $(3,-1)$을 지나므로 $-1=-2\\times3+b \\implies b=5$이다. 따라서 $a+b=-2+5=3$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기와 한 점을 대입해 미정계수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "기울기를 $a$로 확정하고 지난 점의 좌표를 대입해 $y$절편 $b$를 구한다.",
    "decisiveStep": "$-1=-2\\times3+b$에서 $b=5$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "기울기와 한 점이 주어진 직선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_FROM_SLOPE_POINT",
      "templateKey": "TPL_H1_LINE_EQ_SLOPE_PT",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 $-2$"
          }
        ],
        "goal": [
          {
            "term": "직선의방정식",
            "src": "stem",
            "quote": "직선의 방정식을 $y=ax+b$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "점 $(3,-1)$을 지나므로",
            "evidenceType": "IMPLIED",
            "justification": "지나는 점의 좌표를 직선의 식에 대입"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a+b=-2+5=3"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE",
    "rpmPrimaryRecordId": "H1-RPM-059"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "이차부등식의 풀이"
    ],
    "content": "이차부등식 $x^2-9x+14\\le0$의 해가 $\\alpha\\le x\\le\\beta$일 때, $\\beta-\\alpha$의 값은? [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$x^2-9x+14=(x-2)(x-7)\\le0$이므로 해는 $2\\le x\\le7$이다. 따라서 $\\alpha=2$, $\\beta=7$이므로 $\\beta-\\alpha=7-2=5$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 후 사이 범위를 구하는 2단계 기본 이차부등식 문항이다.",
    "level": "중",
    "primaryMethod": "이차식을 인수분해하여 $0$ 이하인 구간을 구한다.",
    "decisiveStep": "$(x-2)(x-7)\\le0$에서 $2\\le x\\le7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "이차부등식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_INEQ_FACTOR",
      "templateKey": "TPL_H1_QUAD_INEQ_RANGE",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $x^2-9x+14\\le0$"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "2\\le x\\le7"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-2)(x-7)\\le0",
            "evidenceType": "IMPLIED",
            "justification": "이차식의 두 일차식 곱으로 분해"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "2\\le x\\le7"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-048"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 선분의 내분점과 외분점",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분점과 외분점",
      "삼각형의 무게중심 좌표"
    ],
    "content": "세 점 $A(1,8)$, $B(-2,1)$, $C(10,3)$을 꼭짓점으로 하는 삼각형 $ABC$의 무게중심의 좌표가 $G(a,b)$이다. 이때 상수 $ab$의 값은? (단, $a,b$는 실수) [4.3점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$15$"
    ],
    "answer": "④",
    "solution": "무게중심 $G(a,b)$의 좌표는 $a=\\dfrac{1+(-2)+10}{3}=3$, $b=\\dfrac{8+1+3}{3}=4$이다. 따라서 $ab=3\\times4=12$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분점과 외분점 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심 공식에 세 점의 좌표를 대입해 곱을 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "세 꼭짓점 좌표의 산술평균으로 삼각형의 무게중심 좌표를 구한다.",
    "decisiveStep": "$a=3, b=4$를 구해 $ab=12$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "삼각형의 무게중심 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TRIANGLE_CENTROID",
      "templateKey": "TPL_H1_CENTROID_AVG",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심의 좌표가 $G(a,b)$"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $ab$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "\\dfrac{1+(-2)+10}{3}=3",
            "evidenceType": "IMPLIED",
            "justification": "세 좌표의 평균 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "1+(-2)+10"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-057"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리",
      "거리의 제곱의 합의 최솟값"
    ],
    "content": "두 점 $A(1,-2)$, $B(5,2)$와 $x$축 위의 점 $P$에 대하여 $\\overline{AP}^2+\\overline{BP}^2$의 최솟값을 $a$라 하고, 그때의 점 $P$의 좌표를 $P(b,c)$라 할 때, $a^2+b^2+c^2$의 값은? [4.4점]",
    "choices": [
      "$245$",
      "$250$",
      "$255$",
      "$260$",
      "$265$"
    ],
    "answer": "⑤",
    "solution": "$x$축 위의 점을 $P(t,0)$이라 하면 $\\overline{AP}^2+\\overline{BP}^2=(t-1)^2+(0+2)^2+(t-5)^2+(0-2)^2$ $=2t^2-12t+34=2(t-3)^2+16$이다. 따라서 $t=3$일 때 최솟값 $a=16$을 갖고, $P(3,0)$이므로 $b=3, c=0$이다. 그러므로 $a^2+b^2+c^2=16^2+3^2+0^2=256+9=265$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표를 변수로 두고 이차식의 완전제곱식으로 최솟값과 좌표를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "$x$축 위의 점을 $P(t,0)$으로 두고 거리의 제곱의 합을 완전제곱식으로 변형해 최솟값을 구한다.",
    "decisiveStep": "$2(t-3)^2+16$에서 $a=16, b=3, c=0$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리의 제곱의 합의 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MIN_SUM_SQUARED_DIST",
      "templateKey": "TPL_H1_COMPLETE_SQUARE_AXIS_PT",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "\\overline{AP}^2+\\overline{BP}^2"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $a$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "2(t-3)^2+16",
            "evidenceType": "IMPLIED",
            "justification": "이차식을 완전제곱식으로 정리해 최솟값 판정"
          }
        ],
        "condition": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "a^2+b^2+c^2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
    "templateKey": "TPL_DISTANCE_SQSUM_MIN"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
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
      "원의 접선",
      "접선과 다른 원의 위치 관계"
    ],
    "content": "원 $x^2+y^2=100$ 위의 점 $P(a,b)$에서의 접선이 원 $(x-10)^2+y^2=9$와 서로 다른 두 점에서 만나도록 하는 가능한 모든 정수 $a$의 값을 곱하면? [4.5점]<br>※ 그림은 두 원과 접선의 위치 관계를 보여 주는 한 예이다.",
    "choices": [
      "$540$",
      "$720$",
      "$810$",
      "$900$",
      "$1080$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2=100$ 위의 점 $P(a,b)$에서의 접선의 방정식은 $ax+by=100$이고, $a^2+b^2=100$이다. 원 $(x-10)^2+y^2=9$의 중심 $(10,0)$에서 접선까지의 거리가 반지름 $3$보다 작아야 하므로 $\\dfrac{|10a-100|}{\\sqrt{a^2+b^2}}=\\dfrac{|10a-100|}{10}=|a-10|\\lt3$이다. 따라서 $7\\lt a\\lt13$이고, 점 $P(a,b)$가 원 $x^2+y^2=100$ 위에 있으므로 $-10\\le a\\le10$이다. 두 조건을 동시에 만족시키는 $a$의 범위는 $7\\lt a\\le10$이므로 정수 $a$는 $8,9,10$이다. 따라서 가능한 모든 정수 $a$의 곱은 $8\\times9\\times10=720$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고1_유사/q6-problem.plan.json"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 방정식, 작은 원 중심에서 접선까지의 거리 및 원 위 a의 범위를 원래 수식 풀이만으로 검증할 수 있다. 문제 그림은 별도 제공한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선의 방정식, 점과 직선 사이의 거리, 원 위 점의 좌표 제한 조건을 결합해야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "원 위의 점에서의 접선 공식과 다른 원의 중심-직선 거리 조건을 연립한다.",
    "decisiveStep": "$|a-10|\\lt3$과 $-10\\le a\\le10$의 교집합에서 정수 $a=8,9,10$을 찾는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접선과 다른 원의 위치 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TANGENT_INTERSECT_CIRCLE",
      "templateKey": "TPL_H1_TANGENT_DIST_LT_R",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-DISTANCE_ANGLE",
      "H15-SA-08-ABSOLUTE_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "점 $P(a,b)$에서의 접선"
          }
        ],
        "goal": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "7\\lt a\\le10"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|10a-100|}{\\sqrt{a^2+b^2}}",
            "evidenceType": "IMPLIED",
            "justification": "중심에서 접선까지의 거리 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "-10\\le a\\le10"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT",
    "rpmPrimaryRecordId": "H1-RPM-070",
    "image": "assets/images/23_매산고_1학기_기말_고1_유사/q6-problem.svg",
    "imageAlt": "원 위 점 P에서 큰 원에 접하는 직선과 작은 원의 위치 관계의 한 예를 보인다. P의 실제 좌표와 정수 조건은 표시하지 않는다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고1_유사/q6-problem.plan.json"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 평행과 수직",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 평행과 수직",
      "수직이등분선과 평행한 직선"
    ],
    "content": "직선 $l$은 두 점 $A(2,7)$, $B(-4,5)$를 이은 선분 $AB$의 수직이등분선이고, 직선 $ax+4y-7=0$과 평행하다. 이때, 상수 $a$의 값은? [4.6점]",
    "choices": [
      "$3$",
      "$12$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "②",
    "solution": "선분 $AB$의 기울기는 $\\dfrac{5-7}{-4-2}=\\dfrac{1}{3}$이므로 수직이등분선 $l$의 기울기는 $-3$이다. 직선 $ax+4y-7=0$은 $y=-\\dfrac{a}{4}x+\\dfrac{7}{4}$이므로 기울기는 $-\\dfrac{a}{4}$이다. 두 직선이 평행하므로 $-\\dfrac{a}{4}=-3$에서 $a=12$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 평행과 수직 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선의 수직 조건과 평행 조건을 연속으로 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "수직 조건으로 수직이등분선의 기울기를 구하고 평행 조건으로 미정계수 $a$를 결정한다.",
    "decisiveStep": "$-\\dfrac{a}{4}=-3$에서 $a=12$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "수직이등분선과 평행한 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERP_BISECTOR_PARALLEL",
      "templateKey": "TPL_H1_SLOPE_PERP_PAR",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "수직이등분선",
            "src": "stem",
            "quote": "선분 $AB$의 수직이등분선"
          }
        ],
        "goal": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행하다"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "수직이등분선 $l$의 기울기는 $-3$",
            "evidenceType": "NAMED",
            "justification": "수직 조건으로 기울기 곱이 -1임을 사용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-\\dfrac{a}{4}=-3"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PERP_COMBINED",
    "rpmPrimaryRecordId": "H1-RPM-062"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "긴 의자 과부족 문제"
    ],
    "content": "어느 고등학교 $1$학년 학생들을 강당의 긴 의자에 앉히려고 한다. 한 의자에 $4$명씩 앉히면 $18$명의 학생이 남고, 한 의자에 $6$명씩 앉히면 $2$개의 의자가 남는다. 긴 의자의 최소 개수를 $p$, 최대 개수를 $q$라 할 때, $p+q$의 값은? (단, $6$명씩 앞 의자부터 채우고, 마지막 사용 의자에는 $1$명부터 $6$명까지 앉을 수 있다.) [4.7점]",
    "choices": [
      "$28$",
      "$30$",
      "$32$",
      "$34$",
      "$36$"
    ],
    "answer": "③",
    "solution": "긴 의자의 개수를 $x$라 하면 학생 수는 $4x+18$명이다. 한 의자에 $6$명씩 앉히면 $2$개의 의자가 남으므로 학생들이 앉은 의자는 $x-2$개이고, 마지막으로 사용한 의자에는 $1$명 이상 $6$명 이하가 앉는다. 따라서 $6(x-3)+1\\le4x+18\\le6(x-2)$이다. 왼쪽 부등식에서 $6x-17\\le4x+18 \\implies 2x\\le35 \\implies x\\le\\dfrac{35}{2}$이고, 오른쪽 부등식에서 $4x+18\\le6x-12 \\implies 30\\le2x \\implies x\\ge15$이다. 자연수 $x$의 범위는 $15\\le x\\le17$이므로 $p=15, q=17$이고 $p+q=32$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남는 의자의 의미를 정확히 해석해 마지막 의자 인원수 경계를 세워야 하는 활용 문항이다.",
    "level": "상",
    "primaryMethod": "의자 개수를 $x$로 두고 마지막 사용 의자의 인원수 범위($1$명 이상 $6$명 이하)로 연립일차부등식을 세운다.",
    "decisiveStep": "$6(x-3)+1\\le4x+18\\le6(x-2)$를 풀어 $15\\le x\\le17$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "긴 의자 과부족 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_BENCH_INEQUALITY",
      "templateKey": "TPL_H1_BENCH_RANGE_MIN_MAX",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "6(x-3)+1\\le4x+18\\le6(x-2)"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최소 개수를 $p$"
          }
        ],
        "method": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "1$명 이상 $6$명 이하",
            "evidenceType": "IMPLIED",
            "justification": "마지막 사용 의자의 인원 상하한 설정"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "15\\le x\\le17"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
    "rpmPrimaryRecordId": "H1-RPM-051"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수와 이차방정식 > 복소수의 뜻과 사칙연산",
    "tags": [
      "방정식과 부등식",
      "복소수와 이차방정식",
      "복소수의 뜻과 사칙연산",
      "허근과 복소수의 거듭제곱 주기"
    ],
    "content": "방정식 $x^2+x+1=0$의 한 허근을 $w$라 할 때, 복소수 $z=\\dfrac{1+i}{\\sqrt{2}}$에 대하여 $f(n)=w^n+z^n$이라 하자. $f(n)=0$을 만족시키는 최소 자연수 $n$의 값은? (단, $i=\\sqrt{-1}$) [4.8점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$24$"
    ],
    "answer": "④",
    "solution": "$w$는 $x^2+x+1=0$의 허근이므로 $w^3=1$이고, $w^n$은 $3$을 주기로 $w, w^2, 1$이 반복된다. 또 $z=\\dfrac{1+i}{\\sqrt{2}}$에서 $z^2=i$, $z^4=-1$, $z^8=1$이므로 $z^n$은 $8$을 주기로 반복된다. $f(n)=0$은 $w^n=-z^n$을 뜻한다. 양변을 세제곱하면 $1=-z^{3n}$이므로 $3n\\equiv 4\\pmod 8$, 즉 $n\\equiv 4\\pmod 8$이다. 그러면 $z^n=-1$이므로 $w^n$은 실수 $1$이고, $3$의 배수인 $n$만 가능하다. 두 조건을 동시에 만족하는 최소 자연수는 $12$이다. $n=12$일 때 $w^{12}=(w^3)^4=1$, $z^{12}=z^8z^4=-1$이므로 $w^{12}+z^{12}=1+(-1)=0$이다. 따라서 최소 자연수 $n$은 $12$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 뜻과 사칙연산 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 주기($3$과 $8$)를 갖는 두 복소수의 거듭제곱을 비교해 최소 자연수를 찾는 상 문항이다.",
    "level": "상",
    "primaryMethod": "두 복소수 $w$와 $z$의 거듭제곱 주기를 각각 구하고 $w^n=-z^n$이 성립하는 최소 자연수 $n$을 찾는다.",
    "decisiveStep": "$w^3=1$과 $z^4=-1$로부터 $n=12$일 때 $w^{12}+z^{12}=0$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수와 이차방정식",
      "l3": "복소수의 뜻과 사칙연산",
      "l4": "허근과 복소수의 거듭제곱 주기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_PERIOD_SUM_ZERO",
      "templateKey": "TPL_H1_OMEGA_Z_POWER_CYCLE",
      "why": "high1.json(2015 수학(상) 복소수) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-07-HIGHER_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $w$"
          }
        ],
        "goal": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "w^{12}=(w^3)^4=1"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "3$을 주기로",
            "evidenceType": "NAMED",
            "justification": "거듭제곱의 주기성 비교"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "실수 $1$이고"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식과 사차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차방정식과 사차방정식",
      "삼차방정식의 켤레근과 근의 변환"
    ],
    "content": "계수가 유리수인 방정식 $x^3+ax^2+bx+c=0$의 서로 다른 세 실근 $7$, $3-\\sqrt{5}$, $p$가 존재할 때, 방정식 $(2x+1)^3+a(2x+1)^2+b(2x+1)+c=0$의 세 근의 합은? [4.9점]",
    "choices": [
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "계수가 유리수인 방정식에서 $3-\\sqrt{5}$가 근이므로 그 켤레무리근 $p=3+\\sqrt{5}$도 근이다. 새 방정식은 $2x+1$이 원래 방정식의 근 $r$과 같을 때 성립하므로 $x=\\dfrac{r-1}{2}$이다. 원래 방정식의 세 근의 합이 $7+(3-\\sqrt{5})+(3+\\sqrt{5})=13$이므로, 새 방정식의 세 근의 합은 $\\dfrac{7-1}{2}+\\dfrac{(3-\\sqrt{5})-1}{2}+\\dfrac{(3+\\sqrt{5})-1}{2}=\\dfrac{13-3}{2}=5$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식과 사차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 계수 조건의 켤레무리근과 합성 방정식의 근 변환을 결합한 문항이다.",
    "level": "상",
    "primaryMethod": "유리수 계수 방정식의 켤레무리근 성질로 $p$를 찾고 치환된 일차식 $2x+1=r$로 세 근의 합을 구한다.",
    "decisiveStep": "$p=3+\\sqrt{5}$를 구하고 세 근의 합 $\\dfrac{13-3}{2}=5$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식의 켤레근과 근의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_CONJUGATE_TRANSFORM",
      "templateKey": "TPL_H1_CONJUGATE_SURD_ROOT_SHIFT",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "계수가 유리수인 방정식"
          }
        ],
        "goal": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "세 근의 합"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "2x+1$이 원래 방정식의 근",
            "evidenceType": "IMPLIED",
            "justification": "방정식의 입력식을 원래 근과 같게 두어 해 변환"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "방정식 $(2x+1)^3"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_DEGREE_EQUATION_TRANSFORM",
    "rpmPrimaryRecordId": "H1-RPM-040"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절댓값 기호를 포함한 일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "절댓값 기호를 포함한 일차부등식",
      "절댓값 두 개가 포함된 부등식"
    ],
    "content": "부등식 $2|x-2|+\\sqrt{x^2+2x+1}\\ge9$의 해를 구하였더니 $x\\le\\alpha$, $x\\ge\\beta$가 나왔다. 이때, $3\\alpha+\\beta$의 값은? [4.9점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{x^2+2x+1}=|x+1|$이므로 부등식은 $2|x-2|+|x+1|\\ge9$이다. (i) $x\\lt-1$일 때: $-2(x-2)-(x+1)\\ge9 \\implies -3x+3\\ge9 \\implies x\\le-2$이다. (ii) $-1\\le x\\lt2$일 때: $-2(x-2)+(x+1)\\ge9 \\implies -x+5\\ge9 \\implies x\\le-4$이므로 해가 없다. (iii) $x\\ge2$일 때: $2(x-2)+(x+1)\\ge9 \\implies 3x-3\\ge9 \\implies x\\ge4$이다. 전체 해는 $x\\le-2$ 또는 $x\\ge4$이므로 $\\alpha=-2$, $\\beta=4$이다. 따라서 $3\\alpha+\\beta=3(-2)+4=-2$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 기호를 포함한 일차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{(x+1)^2}=|x+1|$ 변환과 3구간 경우 분류를 요구하는 문항이다.",
    "level": "상",
    "primaryMethod": "제곱근 완전제곱식을 절댓값으로 바꾼 뒤 기준점 $-1, 2$로 구간을 나누어 부등식을 푼다.",
    "decisiveStep": "구간별 풀이로 $x\\le-2$ 또는 $x\\ge4$를 얻어 $3\\alpha+\\beta=-2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 일차부등식",
      "l4": "절댓값 두 개가 포함된 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_ABS_INEQUALITY",
      "templateKey": "TPL_H1_ABS_CASE_SPLIT_3",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값부등식",
            "src": "solution",
            "quote": "2|x-2|+|x+1|\\ge9"
          }
        ],
        "goal": [
          {
            "term": "완전제곱식",
            "src": "stem",
            "quote": "\\sqrt{x^2+2x+1}"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "x\\lt-1$일 때",
            "evidenceType": "IMPLIED",
            "justification": "절댓값의 영점을 기준으로 구간 분할"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-2(x-2)-(x+1)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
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
      "원의 접선",
      "원 밖의 한 점에서 그은 두 접선과 넓이"
    ],
    "content": "원 밖의 한 점 $P(5,5)$에서 원 $x^2+y^2+4x-2y-11=0$에 그은 두 접선이 점 $\\left(\\dfrac{1}{2},3\\right)$을 지나고 $x$축에 수직인 직선과 두 점 $A$, $B$에서 만날 때, 두 점 $A$, $B$와 점 $P$를 이은 삼각형 $PAB$의 넓이 $S$에 대하여 $11S$의 값은? [5.1점]",
    "choices": [
      "$189$",
      "$192$",
      "$195$",
      "$198$",
      "$201$"
    ],
    "answer": "①",
    "solution": "원 $x^2+y^2+4x-2y-11=0$은 $(x+2)^2+(y-1)^2=16$이므로 중심은 $(-2,1)$, 반지름은 $4$이다. 점 $P(5,5)$를 지나고 기울기가 $a$인 직선 $ax-y+5-5a=0$이 이 원에 접하려면 $\\dfrac{|-2a-1+5-5a|}{\\sqrt{a^2+1}}=4 \\implies (4-7a)^2=16(a^2+1)$ $33a^2-56a=0 \\implies a=0$ 또는 $a=\\dfrac{56}{33}$이다. 두 접선은 $y=5$와 $y=\\dfrac{56}{33}(x-5)+5$이다. 직선 $x=\\dfrac{1}{2}$과의 교점의 $y$좌표는 각각 $5$와 $\\dfrac{56}{33}\\left(-\\dfrac{9}{2}\\right)+5=-\\dfrac{84}{11}+5=-\\dfrac{29}{11}$이다. 따라서 $\\overline{AB}=5-\\left(-\\dfrac{29}{11}\\right)=\\dfrac{84}{11}$이고, 점 $P(5,5)$에서 직선 $x=\\dfrac{1}{2}$까지의 거리는 $5-\\dfrac{1}{2}=\\dfrac{9}{2}$이다. 그러므로 $S=\\dfrac{1}{2}\\cdot\\dfrac{84}{11}\\cdot\\dfrac{9}{2}=\\dfrac{189}{11}$이고 $11S=189$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 변환, 접선 기울기 2개 도출, 수직선 교점과 삼각형 넓이 계산까지 다단계 연산이 필요한 상 문항이다.",
    "level": "상",
    "primaryMethod": "원 밖의 점에서 그은 두 접선의 기울기를 중심-직선 거리 공식으로 구한 뒤 세로직선과의 교점으로 삼각형 넓이를 구한다.",
    "decisiveStep": "$a=0, \\dfrac{56}{33}$을 구해 $x=\\dfrac{1}{2}$ 위 밑변 $\\dfrac{84}{11}$과 높이 $\\dfrac{9}{2}$로 넓이 $S=\\dfrac{189}{11}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "원 밖의 한 점에서 그은 두 접선과 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_TANGENTS_TRI_AREA",
      "templateKey": "TPL_H1_EXT_PT_TANGENTS_AREA",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-LINE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "solution",
            "quote": "(x+2)^2+(y-1)^2=16"
          }
        ],
        "goal": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "그은 두 접선"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|-2a-1+5-5a|}{\\sqrt{a^2+1}}=4",
            "evidenceType": "IMPLIED",
            "justification": "접선 조건을 중심에서 직선까지의 거리=반지름으로 식 세우기"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $PAB$의 넓이 $S$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_FROM_EXTERNAL_POINT",
    "rpmPrimaryRecordId": "H1-RPM-071"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "이차부등식의 해가 존재할 조건과 존재하지 않을 조건"
    ],
    "content": "다음 조건을 모두 만족시키는 모든 정수 $k$의 곱을 구하면? (가) 이차부등식 $kx^2-8x+(k-6)\\le0$의 해가 존재한다. (나) 이차부등식 $kx^2-2kx+2k-6\\le0$의 해가 존재하지 않는다. [5.2점]",
    "choices": [
      "$42$",
      "$48$",
      "$56$",
      "$63$",
      "$72$"
    ],
    "answer": "③",
    "solution": "(가)에서 $k\\le0$이면 식이 일차식이거나 위로 볼록한 이차식이므로 항상 해가 존재한다. $k\\gt0$일 때는 아래로 볼록하므로 $0$ 이하인 해가 존재하려면 판별식 $D_1/4=(-4)^2-k(k-6)\\ge0$이어야 한다. $-k^2+6k+16\\ge0 \\implies (k-8)(k+2)\\le0$이므로 $0\\lt k\\le8$이다. 즉 (가)의 범위는 $k\\le8$이다. (나)에서 $kx^2-2kx+2k-6\\le0$의 해가 존재하지 않으려면 모든 실수 $x$에 대하여 $kx^2-2kx+2k-6\\gt0$이어야 한다. 따라서 $k\\gt0$이고 판별식 $D_2/4=(-k)^2-k(2k-6)=k(6-k)\\lt0$이어야 하므로 $k\\gt6$이다. 두 조건을 동시에 만족시키는 $k$의 범위는 $6\\lt k\\le8$이므로 정수 $k$는 $7,8$이다. 따라서 모든 정수 $k$의 곱은 $7\\times8=56$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수 미지수 $k$의 부호 분기와 두 판별식 부등식의 교집합을 정확히 판단해야 하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "최고차항 계수 $k$의 부호를 먼저 분류하고 두 이차부등식의 해 존재·비존재 조건을 판별식으로 연립한다.",
    "decisiveStep": "$k\\le8$과 $k\\gt6$의 교집합에서 정수 $k=7,8$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "이차부등식의 해가 존재할 조건과 존재하지 않을 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_INEQ_EXIST_NONEXIST",
      "templateKey": "TPL_H1_PARAM_DISCRIMINANT_COMB",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $kx^2-8x+(k-6)\\le0$"
          }
        ],
        "goal": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "6\\lt k\\le8"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D_1/4=(-4)^2-k(k-6)\\ge0$",
            "evidenceType": "NAMED",
            "justification": "이차식의 x축 교점·부호 조건 판정"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "k\\le0$이면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-048"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "세 직선으로 둘러싸인 삼각형의 내접원"
    ],
    "content": "세 직선 $3x+4y-24=0$, $4x-3y-7=0$, $y$축으로 둘러싸인 삼각형 $ABC$의 내접원이 존재한다고 하자. 이때 내접원의 둘레의 길이는? [5.3점]",
    "choices": [
      "$\\dfrac{5}{3}\\pi$",
      "$\\dfrac{7}{3}\\pi$",
      "$3\\pi$",
      "$\\dfrac{10}{3}\\pi$",
      "$4\\pi$"
    ],
    "answer": "④",
    "solution": "$y$축($x=0$)과 두 직선의 교점은 각각 $A(0,6)$, $B\\left(0,-\\dfrac{7}{3}\\right)$이다. 두 직선 $3x+4y=24$, $4x-3y=7$을 연립하면 $x=4, y=3$이므로 $C(4,3)$이다. 두 직선의 기울기는 $-\\dfrac{3}{4}$, $\\dfrac{4}{3}$로 서로 수직이므로 $\\angle C=90^\\circ$인 직각삼각형이다. 세 변의 길이는 $\\overline{AB}=6-\\left(-\\dfrac{7}{3}\\right)=\\dfrac{25}{3}$, $\\overline{AC}=5$, $\\overline{BC}=\\dfrac{20}{3}$이다. 넓이 $S=\\dfrac{1}{2}\\cdot5\\cdot\\dfrac{20}{3}=\\dfrac{50}{3}$, 반둘레 $s=\\dfrac{1}{2}\\left(5+\\dfrac{20}{3}+\\dfrac{25}{3}\\right)=10$이므로 내접원의 반지름은 $r=\\dfrac{S}{s}=\\dfrac{5}{3}$이다. 따라서 내접원의 둘레의 길이는 $2\\pi r=\\dfrac{10}{3}\\pi$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고1_유사/q14-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고1_유사/q14-solution.plan.json"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 교점 연립, 수직 판정, 세 변의 길이, 내접원 반지름 공식이 결합된 상 문항이다.",
    "level": "상",
    "primaryMethod": "세 직선의 교점으로 삼각형의 꼭짓점과 수직 여부를 파악한 뒤 넓이와 반둘레 공식 $S=rs$로 내접원의 반지름을 구한다.",
    "decisiveStep": "$S=\\dfrac{50}{3}, s=10$으로부터 $r=\\dfrac{5}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "세 직선으로 둘러싸인 삼각형의 내접원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TRIANGLE_INCIRCLE_LINES",
      "templateKey": "TPL_H1_INCIRCLE_AREA_SEMIPERIM",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-PARALLEL_PERPENDICULAR",
      "H15-SA-09-COORDINATE_METRIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "내접원의 반지름은 $r=\\dfrac{S}{s}"
          }
        ],
        "goal": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형이다"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "넓이 $S=\\dfrac{1}{2}\\cdot5\\cdot\\dfrac{20}{3}",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형 넓이 $S=rs$ 관계식 활용"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "두 직선의 기울기는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_INCIRCLE",
    "image": "assets/images/23_매산고_1학기_기말_고1_유사/q14-problem.svg",
    "imageAlt": "두 직선과 y축으로 둘러싸인 삼각형 ABC 안의 원은 세 변에 모두 접한다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고1_유사/q14-problem.plan.json",
    "solutionImage": "assets/images/23_매산고_1학기_기말_고1_유사/q14-solution.svg",
    "solutionImageAlt": "C에서 두 직선이 직각을 이루고, 내접원의 중심 I와 y축 위 접점 T의 거리가 반지름이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 선분의 내분점과 외분점",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분점과 외분점",
      "선분의 내분점 좌표를 이용한 미정계수"
    ],
    "content": "두 점 $A(a,-3)$, $B(4,b)$를 이은 선분 $\\overline{AB}$를 $2:1$로 내분하는 점의 좌표가 $P(2,1)$일 때, $a-b$의 값을 구하시오. [3점]",
    "choices": [],
    "answer": "$-5$",
    "solution": "선분 $\\overline{AB}$를 $2:1$로 내분하는 점 $P$의 좌표는 $\\left(\\dfrac{1\\cdot a+2\\cdot4}{2+1},\\dfrac{1\\cdot(-3)+2\\cdot b}{2+1}\\right)=\\left(\\dfrac{a+8}{3},\\dfrac{-3+2b}{3}\\right)$이다. $\\dfrac{a+8}{3}=2$에서 $a=-2$, $\\dfrac{-3+2b}{3}=1$에서 $b=3$이다. 따라서 $a-b=-2-3=-5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분점과 외분점 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점 공식에 주어진 비율과 좌표를 대입해 미정계수를 구하는 기본 단답형이다.",
    "level": "중",
    "primaryMethod": "선분의 내분점 공식에 좌표를 대입해 미지수 $a, b$를 구한다.",
    "decisiveStep": "$\\dfrac{a+8}{3}=2, \\dfrac{-3+2b}{3}=1$에서 $a=-2, b=3$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "선분의 내분점 좌표를 이용한 미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_INTERNAL_DIV_UNKNOWN",
      "templateKey": "TPL_H1_INTERNAL_DIV_EQ",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q15",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$2:1$로 내분하는 점"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "a=-2"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "\\dfrac{1\\cdot a+2\\cdot4}{2+1}",
            "evidenceType": "IMPLIED",
            "justification": "내분점 좌표 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a-b=-2-3=-5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리",
      "점에서 선분까지의 거리"
    ],
    "content": "점 $(6,5)$에서 두 점 $A(-1,2)$, $B(5,-4)$를 이은 선분 $\\overline{AB}$까지의 거리를 $k$라고 할 때, $k^2$의 값을 구하시오. [3점]",
    "choices": [],
    "answer": "$50$",
    "solution": "두 점 $A(-1,2), B(5,-4)$를 지나는 직선의 기울기는 $\\dfrac{-4-2}{5-(-1)}=-1$이므로 직선 $AB$의 방정식은 $y-2=-(x+1)$, 즉 $x+y-1=0$이다. 점 $(6,5)$에서 직선 $x+y-1=0$까지의 거리는 $\\dfrac{|6+5-1|}{\\sqrt{1^2+1^2}}=\\dfrac{10}{\\sqrt{2}}=5\\sqrt{2}$이다. 점 $(6,5)$에서 직선 $AB$에 내린 수선의 발을 구하면 수선의 방정식은 $y-5=x-6$, 즉 $y=x-1$이고 이를 $x+y-1=0$에 대입하면 $(1,0)$이다. 수선의 발 $(1,0)$의 $x$좌표가 선분 $AB$의 $x$좌표 범위 $-1\\le x\\le5$ 안에 있으므로 점에서 선분 $AB$까지의 거리도 $k=5\\sqrt{2}$이다. 따라서 $k^2=(5\\sqrt{2})^2=50$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선 사이의 거리뿐 아니라 수선의 발이 선분 위에 놓이는지 확인해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "직선 $AB$의 방정식과 점-직선 거리를 구한 뒤 수선의 발이 선분 $AB$ 위에 있는지 검증한다.",
    "decisiveStep": "수선의 발 $(1,0)$이 선분 $AB$ 위에 있음을 확인해 $k=5\\sqrt{2}, k^2=50$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "점에서 선분까지의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POINT_TO_SEGMENT_DIST",
      "templateKey": "TPL_H1_FOOT_ON_SEGMENT_CHECK",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-DISTANCE_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q16",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|6+5-1|}{\\sqrt{1^2+1^2}}"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "-1\\le x\\le5"
          }
        ],
        "method": [
          {
            "term": "직선의방정식",
            "src": "solution",
            "quote": "직선 $AB$의 방정식은 $y-2=-(x+1)$",
            "evidenceType": "IMPLIED",
            "justification": "두 점을 지나는 직선의 방정식 구하기"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "직선의 기울기는 $\\dfrac{-4-2}{5-(-1)}=-1$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립이차부등식",
      "절댓값과 무리근 이차부등식의 연립"
    ],
    "content": "연립부등식 $\\begin{cases} |2x-3|\\le x+1\\\\ 3x^2-14x+10\\le0\\end{cases}$의 해가 $p\\le x\\le q$일 때, $p+q$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$\\dfrac{14}{3}$",
    "solution": "첫 번째 부등식 $|2x-3|\\le x+1$을 풀면 (i) $x\\lt\\dfrac{3}{2}$일 때: $-2x+3\\le x+1 \\implies x\\ge\\dfrac{2}{3}$, 즉 $\\dfrac{2}{3}\\le x\\lt\\dfrac{3}{2}$이다. (ii) $x\\ge\\dfrac{3}{2}$일 때: $2x-3\\le x+1 \\implies x\\le4$, 즉 $\\dfrac{3}{2}\\le x\\le4$이다. 따라서 첫 번째 부등식의 해는 $\\dfrac{2}{3}\\le x\\le4$이다. 두 번째 부등식 $3x^2-14x+10\\le0$의 해는 근의 공식에 의해 $\\dfrac{7-\\sqrt{19}}{3}\\le x\\le\\dfrac{7+\\sqrt{19}}{3}$이다. $4\\lt\\sqrt{19}\\lt5$이므로 $\\dfrac{2}{3}\\lt\\dfrac{7-\\sqrt{19}}{3}$이고 $\\dfrac{7+\\sqrt{19}}{3}\\lt4$이다. 따라서 연립부등식의 해는 $\\dfrac{7-\\sqrt{19}}{3}\\le x\\le\\dfrac{7+\\sqrt{19}}{3}$이므로 $p+q=\\dfrac{7-\\sqrt{19}}{3}+\\dfrac{7+\\sqrt{19}}{3}=\\dfrac{14}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 구간 분할, 근의 공식, 무리수의 크기 비교를 모두 수행해야 하는 중급 단답형이다.",
    "level": "중",
    "primaryMethod": "절댓값 부등식과 이차부등식을 각각 푼 뒤 무리수 경계의 대소 비교로 공통 해를 구한다.",
    "decisiveStep": "이차부등식의 해가 $\\left[\\dfrac{2}{3}, 4\\right]$에 포함됨을 확인해 $p+q=\\dfrac{14}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립이차부등식",
      "l4": "절댓값과 무리근 이차부등식의 연립"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_ABS_IRRATIONAL_QUAD",
      "templateKey": "TPL_H1_SYS_INEQ_BOUND_CMP",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q17",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식"
          }
        ],
        "goal": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "\\dfrac{7-\\sqrt{19}}{3}\\le x\\le\\dfrac{7+\\sqrt{19}}{3}"
          }
        ],
        "method": [
          {
            "term": "근의공식",
            "src": "solution",
            "quote": "근의 공식에 의해",
            "evidenceType": "NAMED",
            "justification": "인수분해되지 않는 이차부등식 경계 계산"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "4\\lt\\sqrt{19}\\lt5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 도형의 방정식 종합",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "도형의 방정식 종합",
      "대칭 삼각형에 내접하는 반원의 접점과 직사각형 넓이"
    ],
    "content": "좌표평면 위의 세 점 $A(0,2\\sqrt{6})$, $B(-2\\sqrt{2},0)$, $C(2\\sqrt{2},0)$을 꼭짓점으로 하는 삼각형 $ABC$가 있다. 변 $BC$ 위에 지름이 있고 삼각형 $ABC$ 내부에서 변 $AB$와 변 $AC$에 접하는 반원이 있다. 반원이 변 $AB$, $AC$와 접하는 점을 각각 $P$, $Q$라 하고, $P$와 $Q$에서 $x$축에 내린 수선의 발을 각각 $S$, $R$이라 할 때, 직사각형 $PQRS$의 넓이를 구하시오. [5점]",
    "choices": [],
    "answer": "$3\\sqrt{3}$",
    "solution": "삼각형 $ABC$가 $y$축에 대하여 대칭이므로 반원의 중심은 원점 $O(0,0)$이다. 직선 $AC$는 두 점 $A(0,2\\sqrt{6}), C(2\\sqrt{2},0)$을 지나므로 기울기가 $-\\sqrt{3}$이고 방정식은 $\\sqrt{3}x+y-2\\sqrt{6}=0$이다. 반원의 반지름 $r$은 원점에서 직선 $AC$까지의 거리이므로 $r=\\dfrac{|-2\\sqrt{6}|}{\\sqrt{3+1}}=\\sqrt{6}$이다. 접점 $Q$는 원점에서 직선 $AC$에 내린 수선의 발이므로 $y=\\dfrac{1}{\\sqrt{3}}x$와 $\\sqrt{3}x+y-2\\sqrt{6}=0$을 연립하면 $Q\\left(\\dfrac{3\\sqrt{2}}{2},\\dfrac{\\sqrt{6}}{2}\\right)$이다. 대칭성에 의해 $P\\left(-\\dfrac{3\\sqrt{2}}{2},\\dfrac{\\sqrt{6}}{2}\\right)$이므로 $\\overline{PQ}=3\\sqrt{2}$이고 직사각형 $PQRS$의 높이는 $\\dfrac{\\sqrt{6}}{2}$이다. 따라서 직사각형 $PQRS$의 넓이는 $3\\sqrt{2}\\cdot\\dfrac{\\sqrt{6}}{2}=3\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고1_유사/q18-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고1_유사/q18-solution.plan.json"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭성 파악, 점-직선 거리, 수선의 발 연립, 직사각형 넓이 계산을 종합해야 하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "$y$축 대칭성으로 반원의 중심을 원점으로 잡은 뒤 점-직선 거리와 수선의 발 좌표로 직사각형의 가로·세로를 구한다.",
    "decisiveStep": "$Q\\left(\\dfrac{3\\sqrt{2}}{2},\\dfrac{\\sqrt{6}}{2}\\right)$를 구해 넓이 $3\\sqrt{3}$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "도형의 방정식 종합",
      "l4": "대칭 삼각형에 내접하는 반원의 접점과 직사각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYM_TRI_SEMICIRCLE_RECT",
      "templateKey": "TPL_H1_ORIGIN_TANGENT_FOOT_RECT",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-DISTANCE_ANGLE",
      "H15-SA-11-TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q18",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "대칭성에 의해"
          }
        ],
        "goal": [
          {
            "term": "접점",
            "src": "solution",
            "quote": "접점 $Q$는"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "r=\\dfrac{|-2\\sqrt{6}|}{\\sqrt{3+1}}=\\sqrt{6}",
            "evidenceType": "IMPLIED",
            "justification": "중심에서 접선까지의 거리로 반지름 계산"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "직사각형 $PQRS$의 넓이"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "image": "assets/images/23_매산고_1학기_기말_고1_유사/q18-problem.svg",
    "imageAlt": "반원은 두 변 AB와 AC에 P, Q에서 접한다. PQ의 두 끝에서 x축으로 내린 발은 S, R이다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고1_유사/q18-problem.plan.json",
    "solutionImage": "assets/images/23_매산고_1학기_기말_고1_유사/q18-solution.svg",
    "solutionImageAlt": "중심 O에서 접점 Q로 이은 반지름은 AC에 수직이다. Q에서 x축에 내린 수선 QR이 직사각형의 높이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "이차함수의 근을 이용한 치환 이차부등식"
    ],
    "content": "이차방정식 $f(x)=0$의 서로 다른 두 실근이 $-3$, $5$이고, 이차함수 $y=f(x)$에 대하여 $f\\left(\\dfrac{x-2k}{2}\\right)\\le0$의 해가 $k^2-3k-12\\le x\\le k+9$를 만족시킬 때, $f(2x+2k)\\gt0$의 해는 $x\\lt\\alpha$ 또는 $x\\gt\\beta$이다. $2\\alpha+6\\beta$의 값을 구하는 과정을 서술하시오. [10점] (단, $k$는 상수)",
    "choices": [],
    "answer": "$20$",
    "solution": "$f\\left(\\dfrac{x-2k}{2}\\right)\\le0$의 해가 하나의 닫힌 구간이므로 $f(t)\\le0$의 해는 $-3\\le t\\le5$이다. $t=\\dfrac{x-2k}{2}$을 대입하면 $-3\\le\\dfrac{x-2k}{2}\\le5$, 즉 $-6+2k\\le x\\le10+2k$이다. 주어진 해 $k^2-3k-12\\le x\\le k+9$와 비교하면 $10+2k=k+9 \\implies k=-1$이다. 이를 왼쪽 끝값에 대입하면 $-6+2(-1)=-8$이고 $(-1)^2-3(-1)-12=-8$로 일치한다. 따라서 $k=-1$이므로 구하는 부등식은 $f(2x-2)\\gt0$이다. $f(t)\\gt0$은 $t\\lt-3$ 또는 $t\\gt5$에서 성립하므로 $2x-2\\lt-3$ 또는 $2x-2\\gt5 \\implies x\\lt-\\dfrac{1}{2}$ 또는 $x\\gt\\dfrac{7}{2}$이다. 따라서 $\\alpha=-\\dfrac{1}{2}$, $\\beta=\\dfrac{7}{2}$이므로 $2\\alpha+6\\beta=2\\left(-\\dfrac{1}{2}\\right)+6\\cdot\\dfrac{7}{2}=-1+21=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 해의 구간 일치 조건으로 미지수를 결정하고 다시 대입해 해를 구하는 서술형 상 문항이다.",
    "level": "상",
    "primaryMethod": "이차부등식 $f(t)\\le0$의 해 구간을 치환해 주어진 구간의 양 끝과 비교함으로써 $k$를 구하고 $f(2x+2k)\\gt0$을 푼다.",
    "decisiveStep": "$10+2k=k+9$에서 $k=-1$을 확정하고 $\\alpha=-\\dfrac{1}{2}, \\beta=\\dfrac{7}{2}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "이차함수의 근을 이용한 치환 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_INEQ_SUBSTITUTION_ENDPTS",
      "templateKey": "TPL_H1_FX_SUBST_RANGE_MATCH",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "-6+2k\\le x\\le10+2k"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=\\dfrac{x-2k}{2}$을 대입",
            "evidenceType": "IMPLIED",
            "justification": "내부 일차식을 매개변수 $t$로 치환해 부등식 해 범위 비교"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근이 $-3$, $5$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-048"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 선분의 내분점과 외분점",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분점과 외분점",
      "각의 이등분선과 내분점을 중심으로 하는 원의 방정식"
    ],
    "content": "세 점 $A(-2,-1)$, $B(-1,1)$, $C(3,4)$를 꼭짓점으로 하는 삼각형 $ABC$에서 $\\angle B$의 이등분선이 변 $AC$와 만나는 점을 $D$라 할 때, $D$를 중심으로 하고 변 $\\overline{AD}$를 반지름으로 하는 원의 방정식을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$\\left(x-\\dfrac{5\\sqrt{5}-13}{4}\\right)^2+\\left(y-\\dfrac{5\\sqrt{5}-9}{4}\\right)^2=\\dfrac{75-25\\sqrt{5}}{4}$",
    "solution": "두 점 사이의 거리 공식에 의하여 $\\overline{AB}=\\sqrt{(-1-(-2))^2+(1-(-1))^2}=\\sqrt{1+4}=\\sqrt{5}$, $\\overline{BC}=\\sqrt{(3-(-1))^2+(4-1)^2}=\\sqrt{16+9}=5$이다. 각의 이등분선의 성질에 의하여 $\\overline{AD}:\\overline{DC}=\\overline{AB}:\\overline{BC}=\\sqrt{5}:5$이다. 따라서 점 $D$는 선분 $AC$를 $\\sqrt{5}:5$로 내분하므로 내분점 공식에 의해 $D\\left(\\dfrac{5(-2)+\\sqrt{5}\\cdot3}{5+\\sqrt{5}},\\dfrac{5(-1)+\\sqrt{5}\\cdot4}{5+\\sqrt{5}}\\right)$이다. 분모를 유리화하면 $x_D=\\dfrac{(-10+3\\sqrt{5})(5-\\sqrt{5})}{20}=\\dfrac{-65+25\\sqrt{5}}{20}=\\dfrac{5\\sqrt{5}-13}{4}$, $y_D=\\dfrac{(-5+4\\sqrt{5})(5-\\sqrt{5})}{20}=\\dfrac{-45+25\\sqrt{5}}{20}=\\dfrac{5\\sqrt{5}-9}{4}$이다. 또한 반지름의 제곱 $\\overline{AD}^2$은 $\\overline{AD}^2=\\left(\\dfrac{5\\sqrt{5}-13}{4}-(-2)\\right)^2+\\left(\\dfrac{5\\sqrt{5}-9}{4}-(-1)\\right)^2=2\\left(\\dfrac{5\\sqrt{5}-5}{4}\\right)^2=\\dfrac{75-25\\sqrt{5}}{4}$이다. 따라서 구하는 원의 방정식은 $\\left(x-\\dfrac{5\\sqrt{5}-13}{4}\\right)^2+\\left(y-\\dfrac{5\\sqrt{5}-9}{4}\\right)^2=\\dfrac{75-25\\sqrt{5}}{4}$이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고1_유사/q20-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고1_유사/q20-solution.plan.json"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각의 이등분선 성질, 무리수 비 내분점 유리화, 거리 제곱 계산까지 결합된 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "각의 이등분선 정리로 내분비 $\\overline{AB}:\\overline{BC}$를 구한 뒤 내분점 $D$의 좌표와 반지름 제곱 $\\overline{AD}^2$을 계산한다.",
    "decisiveStep": "$D\\left(\\dfrac{5\\sqrt{5}-13}{4},\\dfrac{5\\sqrt{5}-9}{4}\\right)$와 $\\overline{AD}^2=\\dfrac{75-25\\sqrt{5}}{4}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "각의 이등분선과 내분점을 중심으로 하는 원의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ANGLE_BISECTOR_CIRCLE",
      "templateKey": "TPL_H1_BISECTOR_RATIO_CIRCLE_EQ",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-11-CIRCLE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고1_유사_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "각의이등분선정리",
            "src": "solution",
            "quote": "각의 이등분선의 성질"
          }
        ],
        "goal": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원의 방정식"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "\\sqrt{5}:5$로 내분",
            "evidenceType": "NAMED",
            "justification": "내분점 공식과 분모 유리화 적용"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름으로 하는 원"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_GEOMETRY_RATIO",
    "image": "assets/images/23_매산고_1학기_기말_고1_유사/q20-problem.svg",
    "imageAlt": "삼각형 ABC에서 각 B의 이등분선이 AC를 D에서 만난다. D의 좌표와 반지름 길이는 표시하지 않는다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고1_유사/q20-problem.plan.json",
    "solutionImage": "assets/images/23_매산고_1학기_기말_고1_유사/q20-solution.svg",
    "solutionImageAlt": "각의 이등분선이 AC를 나눈 점 D가 원의 중심이고, 선분 AD가 반지름이다.",
    "solutionImageSize": "full"
  }
];
