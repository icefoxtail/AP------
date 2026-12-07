window.examTitle = "23_강남여고_1학기_기말_고1_유사";
window.examDisplayTitle = "23_강남여고_1학기_기말_고1_유사";

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "연립일차부등식의 정수해"
    ],
    "content": "연립부등식 $\\begin{cases}3x-9\\gt 0\\\\ -2+x\\le 3\\end{cases}$을 만족시키는 정수해의 개수는? [3.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "1. $3x-9>0 \\implies x>3$\n2. $-2+x\\le 3 \\implies x\\le 5$ 공통 범위는 $3<x\\le 5$이므로 정수 $x$는 $4, 5$의 $2$개이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차부등식의 해의 교집합에서 정수를 세는 1단계 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 일차부등식을 각각 풀어 공통 구간 내 정수의 개수를 센다.",
    "decisiveStep": "$3<x\\le 5$에서 정수 $4, 5$의 개수 $2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "연립일차부등식의 정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_LINEAR_INT_COUNT",
      "templateKey": "TPL_H1_TWO_LINEAR_INEQ_INT",
      "why": "high1.json(2015 수학(상) 연립부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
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
            "term": "정수해",
            "src": "stem",
            "quote": "정수해의 개수"
          }
        ],
        "method": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "공통 범위는 $3<x\\le 5$",
            "evidenceType": "IMPLIED",
            "justification": "두 일차부등식 공통범위 산출"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "3<x\\le 5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-046",
    "subUnit": "연립부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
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
      "두 점 사이의 거리가 주어진 미지수"
    ],
    "content": "두 점 $A(3,2), B(a,-2)$ 사이의 거리가 $5$일 때, 양수 $a$의 값은? [3.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$(a-3)^2+(-2-2)^2=5^2 \\implies (a-3)^2+16=25 \\implies (a-3)^2=9$이다. 따라서 $a-3=\\pm 3$이므로 $a=6$ 또는 $a=0$이며, $a>0$이므로 $a=6$이다. 정답은 ③이다.",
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
    "difficultyReason": "거리 공식에 대입해 제곱근 방정식을 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 점 사이의 거리 공식으로 이차방정식을 세워 양수 $a$를 구한다.",
    "decisiveStep": "$(a-3)^2=9$에서 $a>0$인 해 $a=6$을 택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "두 점 사이의 거리가 주어진 미지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DIST_GIVEN_FIND_COORD",
      "templateKey": "TPL_H1_DIST_SQ_EQ_R2_POS",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리"
          }
        ],
        "goal": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a$"
          }
        ],
        "method": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "(a-3)^2=9",
            "evidenceType": "IMPLIED",
            "justification": "거리 제곱 등식 제곱근 풀이"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a=6$ 또는 $a=0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_DISTANCE_UNKNOWN",
    "rpmPrimaryRecordId": "H1-RPM-053",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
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
    "category": "평면좌표 > 선분의 내분점과 외분점",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분점과 외분점",
      "내분점과 외분점 사이의 거리"
    ],
    "content": "두 점 $A(-4,1), B(2,4)$를 이은 선분 $AB$를 $2:1$로 내분하는 점을 $P$, 외분하는 점을 $Q$라 할 때, 두 점 $P, Q$ 사이의 거리는? [3.6점]",
    "choices": [
      "$\\sqrt{5}$",
      "$2\\sqrt{5}$",
      "$3\\sqrt{5}$",
      "$\\dfrac{7\\sqrt{5}}{2}$",
      "$4\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "내분점 $P\\left(\\dfrac{2\\cdot 2+1(-4)}{3},\\dfrac{2\\cdot 4+1\\cdot 1}{3}\\right)=(0,3)$, 외분점 $Q\\left(\\dfrac{2\\cdot 2-1(-4)}{1},\\dfrac{2\\cdot 4-1\\cdot 1}{1}\\right)=(8,7)$이다. 따라서 $\\overline{PQ}=\\sqrt{(8-0)^2+(7-3)^2}=\\sqrt{64+16}=\\sqrt{80}=4\\sqrt{5}$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "내분점·외분점 공식 적용 후 거리 공식까지 연결하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "내분점 $P와 외분점 $Q의 좌표를 각각 구한 뒤 두 점 사이의 거리 공식에 대입한다.",
    "decisiveStep": "$P(0,3)$과 $Q(8,7)$ 사이의 거리 $\\sqrt{8^2+4^2}=4\\sqrt{5}$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "내분점과 외분점 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_INT_EXT_POINT_DISTANCE",
      "templateKey": "TPL_H1_2D_DIV_2_1_DIST",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "내분점 $P"
          }
        ],
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "solution",
            "quote": "외분점 $Q",
            "evidenceType": "NAMED",
            "justification": "외분점 좌표 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "2\\cdot 2-1(-4)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_BOTH",
    "rpmPrimaryRecordId": "H1-RPM-056",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 무게중심",
      "삼각형 무게중심의 좌표"
    ],
    "content": "세 점 $A(4,3), B(1,5), C(-2,-2)$를 꼭짓점으로 하는 삼각형 $ABC$의 무게중심 $G$의 좌표가 $(a,b)$일 때, $a+b$의 값은? [3.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "무게중심 $G$의 좌표는 $\\left(\\dfrac{4+1+(-2)}{3},\\dfrac{3+5+(-2)}{3}\\right)=(1,2)$이다. 따라서 $a=1, b=2$이므로 $a+b=3$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 무게중심 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심 공식에 세 점의 좌표를 바로 대입하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "삼각형의 무게중심 좌표 공식을 이용해 세 꼭짓점 좌표의 평균을 구한다.",
    "decisiveStep": "$G(1,2)$를 구해 $a+b=3$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "삼각형 무게중심의 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CENTROID_COORD_SUM",
      "templateKey": "TPL_H1_AVG_3_VERTICES_SUM",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심 $G$"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "\\dfrac{4+1+(-2)}{3}",
            "evidenceType": "IMPLIED",
            "justification": "세 꼭짓점 좌표 평균 대입"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "4+1+(-2)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-057",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 위치 관계",
      "평행한 직선의 방정식"
    ],
    "content": "점 $(4,2)$를 지나고 직선 $3x+y-5=0$에 평행한 직선의 방정식은? [3.6점]",
    "choices": [
      "$y=-3x+14$",
      "$y=-3x-14$",
      "$y=3x-14$",
      "$y=3x+14$",
      "$y=-3x+10$"
    ],
    "answer": "①",
    "solution": "직선 $3x+y-5=0$, 즉 $y=-3x+5$와 평행하므로 기울기는 $-3$이다. 점 $(4,2)$를 지나므로 $y-2=-3(x-4) \\implies y=-3x+14$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 위치 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 직선의 기울기를 읽어 한 점과 기울기 공식에 대입하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "평행한 두 직선의 기울기가 같음을 이용해 한 점과 기울기로 직선을 세운다.",
    "decisiveStep": "기울기 $-3$과 점 $(4,2)$로 $y-2=-3(x-4)$를 정리한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "평행한 직선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARALLEL_LINE_THROUGH_PT",
      "templateKey": "TPL_H1_SAME_SLOPE_POINT_SLOPE",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행한 직선"
          }
        ],
        "goal": [
          {
            "term": "직선의방정식",
            "src": "stem",
            "quote": "직선의 방정식"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는 $-3$",
            "evidenceType": "NAMED",
            "justification": "평행 직선 동일 기울기 적용"
          }
        ],
        "condition": [
          {
            "term": "이항",
            "src": "solution",
            "quote": "y=-3x+14"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_PARALLEL",
    "rpmPrimaryRecordId": "H1-RPM-061",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.6,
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
    "category": "원의 방정식 > 원과 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원과 직선의 위치 관계",
      "원점 중심 원과 직선이 접할 조건"
    ],
    "content": "원점을 중심으로 하고 반지름의 길이가 $r$인 원과 직선 $2x-y-10=0$이 접할 때, 상수 $r$의 값은? [3.6점]",
    "choices": [
      "$2\\sqrt{5}$",
      "$3\\sqrt{2}$",
      "$4$",
      "$3$",
      "$\\sqrt{5}$"
    ],
    "answer": "①",
    "solution": "원의 중심 $(0,0)$에서 직선 $2x-y-10=0$까지의 거리가 반지름 $r$과 같으므로 $r=\\dfrac{|2\\cdot 0-0-10|}{\\sqrt{2^2+(-1)^2}}=\\dfrac{10}{\\sqrt{5}}=2\\sqrt{5}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선의 위치 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선 사이의 거리 공식으로 반지름을 바로 구하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "원점 중심에서 직선까지의 거리가 반지름 $r$과 같다는 접선 조건을 적용한다.",
    "decisiveStep": "$\\frac{|-10|}{\\sqrt{2^2+(-1)^2}}=2\\sqrt{5}$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "원점 중심 원과 직선이 접할 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ORIGIN_CIRCLE_TANGENT_RAD",
      "templateKey": "TPL_H1_DIST_EQ_R_DIRECT",
      "why": "high1.json(2015 수학(상) 원과 접선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 $r$"
          }
        ],
        "goal": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리가 반지름 $r$"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|2\\cdot 0-0-10|}{\\sqrt{2^2+(-1)^2}}",
            "evidenceType": "IMPLIED",
            "justification": "중심-직선 거리=반지름 공식"
          }
        ],
        "condition": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "\\sqrt{5}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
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
      "평행이동",
      "직선의 평행이동과 지나는 점"
    ],
    "content": "직선 $3x-2y+1=0$을 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $a$만큼 평행이동한 도형이 점 $(3,4)$를 지날 때, 상수 $a$의 값은? [3.6점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "평행이동한 직선의 방정식은 $3(x-2)-2(y-a)+1=0$이다. 점 $(3,4)$를 대입하면 $3(3-2)-2(4-a)+1=0 \\implies 3-8+2a+1=0 \\implies 2a=4 \\implies a=2$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형 평행이동 부호 반전 대입 후 점 좌표를 대입해 푸는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동한 직선 식에 지나는 점의 좌표를 대입해 이동량 $a$를 구한다.",
    "decisiveStep": "$3(x-2)-2(y-a)+1=0$에 $(3,4)$를 대입해 $a=2$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "직선의 평행이동과 지나는 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_SHIFT_THROUGH_PT",
      "templateKey": "TPL_H1_SUBST_SHIFT_THEN_PT",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동"
          }
        ],
        "goal": [
          {
            "term": "이항",
            "src": "solution",
            "quote": "2a=4"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "점 $(3,4)$를 대입",
            "evidenceType": "NAMED",
            "justification": "이동 후 직선에 점 대입"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "x-2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_MOVE_LINE_TRANSLATION",
    "templateKey": "TT_LINE_TRANSLATION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-074",
    "subUnit": "평행이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.6,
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
      "삼차방정식의 풀이"
    ],
    "content": "삼차방정식 $x^3-2x^2-11x+12=0$의 세 실근을 $\\alpha, \\beta, \\gamma$라 할 때, $\\alpha\\lt \\beta\\lt \\gamma$를 만족시키는 $\\gamma$의 값은? [3.6점]",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$1$",
      "$-3$"
    ],
    "answer": "①",
    "solution": "$x=1$을 대입하면 $1-2-11+12=0$이므로 조립제법으로 인수분해하면 $(x-1)(x^2-x-12)=(x-1)(x-4)(x+3)=0$이다. 세 근은 $-3, 1, 4$이므로 가장 큰 근 $\\gamma=4$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식과 사차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=1$ 인수를 바로 찾아 인수분해한 뒤 최댓값을 읽는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "인수정리와 조립제법으로 삼차식을 인수분해해 세 근을 크기순으로 비교한다.",
    "decisiveStep": "$(x-1)(x-4)(x+3)=0$에서 가장 큰 근 $\\gamma=4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_3REAL_MAX_ROOT",
      "templateKey": "TPL_H1_FACTOR_CUBIC_ORDER_ROOTS",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식"
          }
        ],
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "세 실근"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "인수분해하면",
            "evidenceType": "NAMED",
            "justification": "인수정리·조립제법 인수분해"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "(x-4)(x+3)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식 > 연립이차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "연립이차방정식",
      "일차식과 이차식의 연립방정식"
    ],
    "content": "연립방정식 $\\begin{cases}x-y=5\\\\ xy+x+4=0\\end{cases}$의 해를 $x=a, y=b$라 할 때, $a+b$의 값은? [3.6점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "$x=y+5$를 두 번째 식에 대입하면 $(y+5)y+(y+5)+4=0 \\implies y^2+6y+9=(y+3)^2=0$이다. 따라서 $y=-3$, $x=2$이므로 $a=2, b=-3$이고 $a+b=-1$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대입법 소거 후 완전제곱식 인수분해로 유일한 해를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "일차식을 이차식에 대입해 완전제곱식 중근을 풀고 두 변수의 합을 구한다.",
    "decisiveStep": "$x=y+5$ 대입 후 $(y+3)^2=0$에서 $y=-3, x=2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "일차식과 이차식의 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LIN_QUAD_SYSTEM_SUM",
      "templateKey": "TPL_H1_SUBST_PERFECT_SQ_SOL",
      "why": "high1.json(2015 수학(상) 연립이차방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(y+3)^2=0"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값"
          }
        ],
        "method": [
          {
            "term": "대입법",
            "src": "solution",
            "quote": "두 번째 식에 대입",
            "evidenceType": "IMPLIED",
            "justification": "일차식 소거 대입"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "y=-3"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-041",
    "subUnit": "치환과 연립방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.6,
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
    "category": "여러 가지 부등식 > 절댓값 기호를 포함한 부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "절댓값 기호를 포함한 부등식",
      "절댓값 기호가 두 개인 일차부등식"
    ],
    "content": "부등식 $|x+2|+|x-1|\\lt 5$를 만족시키는 정수 $x$의 개수는? [3.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "경계값 $x=-2, 1$로 구간을 나눈다. (i) $x<-2$: $-(x+2)-(x-1)=-2x-1<5 \\implies x>-3$, 즉 $-3<x<-2$ (ii) $-2\\le x<1$: $(x+2)-(x-1)=3<5$이므로 항상 성립 ($-2\\le x<1$) (iii) $x\\ge 1$: $(x+2)+(x-1)=2x+1<5 \\implies x<2$, 즉 $1\\le x<2$ 전체 해는 $-3<x<2$이므로 정수 $x$는 $-2, -1, 0, 1$의 $4$개이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 기호를 포함한 부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 구간 분할 후 각 구간 해를 합쳐 정수를 세는 표준 절댓값 부등식 문항이다.",
    "level": "중",
    "primaryMethod": "두 절댓값의 경계값 $x=-2, 1$로 세 구간을 나누어 부등식을 풀고 정수를 센다.",
    "decisiveStep": "세 구간 해의 합집합 $-3<x<2$에서 정수 $-2, -1, 0, 1$의 개수 $4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "절댓값 기호가 두 개인 일차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_ABS_SUM_LT_INT_COUNT",
      "templateKey": "TPL_H1_3CASE_SPLIT_UNION_INT",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값부등식",
            "src": "stem",
            "quote": "부등식 $|x+2|+|x-1|\\lt 5$"
          }
        ],
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "구간을 나눈다",
            "evidenceType": "NAMED",
            "justification": "절댓값 경계 기준 3구간 분할"
          }
        ],
        "condition": [
          {
            "term": "합집합",
            "src": "solution",
            "quote": "전체 해는 $-3<x<2$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
    "rpmPrimaryRecordId": "H1-RPM-046",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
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
      "항상 성립하는 부등식(최고차항 미지수)"
    ],
    "content": "두 함수 $f(x)=mx^2-6x+5, g(x)=-3x^2+2mx+1$에 대하여 모든 실수 $x$에 대하여 $g(x)\\lt f(x)$를 만족시키는 실수 $m$의 값의 범위는? [4.0점]",
    "choices": [
      "$-1\\le m\\lt 3$",
      "$-3\\lt m\\le 1$",
      "$-3\\lt m\\lt 1$",
      "$-3\\le m\\lt 1$",
      "$-3\\le m\\le 1$"
    ],
    "answer": "④",
    "solution": "$f(x)-g(x)=(m+3)x^2-(2m+6)x+4>0$이 모든 실수 $x$에 대해 성립해야 한다. (i) $m=-3$이면 $4>0$으로 항상 성립한다. (ii) $m\\neq -3$이면 $m+3>0$이고 $\\dfrac{D}{4}=(m+3)^2-4(m+3)=(m+3)(m-1)<0$이어야 하므로 $-3<m<1$이다. (i), (ii)에서 구하는 범위는 $-3\\le m<1$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $0$인 경계 $m=-3$을 빠뜨리지 않고 포함해야 하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "차 함수 $f(x)-g(x)>0$이 항상 성립하도록 최고차항 계수 $0$인 경우와 이차부등식 절대부등식 조건을 나눈다.",
    "decisiveStep": "$m=-3$일 때 $4>0$ 성립을 확인하고 $m+3>0, D<0$에서 $-3<m<1$을 합친다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "항상 성립하는 부등식(최고차항 미지수)"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ALWAYS_POS_PARAM_LEADING",
      "templateKey": "TPL_H1_LEADING_ZERO_PLUS_DISCR_LT0",
      "why": "high1.json(2015 수학(상) 이차부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절대부등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "m=-3$이면"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\dfrac{D}{4}=(m+3)^2-4(m+3)",
            "evidenceType": "IMPLIED",
            "justification": "이차식 항상 양수 판별식 음수 조건"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-3\\le m<1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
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
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 위치 관계",
      "세 직선이 이루는 직각삼각형"
    ],
    "content": "세 직선 $x+3y=4$, $2x-5y=1$, $ax+y=2$의 세 교점을 꼭짓점으로 하는 삼각형이 직각삼각형일 때, 모든 상수 $a$의 값의 곱은? [4.0점]",
    "choices": [
      "$-\\dfrac{21}{2}$",
      "$-9$",
      "$-\\dfrac{15}{2}$",
      "$-6$",
      "$-\\dfrac{9}{2}$"
    ],
    "answer": "③",
    "solution": "세 직선의 기울기는 각각 $-\\dfrac{1}{3}, \\dfrac{2}{5}, -a$이고 앞의 두 직선은 수직이 아니다. 따라서 세 번째 직선이 앞의 두 직선 중 하나와 수직이어야 한다. (i) $\\left(-\\dfrac{1}{3}\\right)(-a)=-1 \\implies a=-3$ (ii) $\\left(\\dfrac{2}{5}\\right)(-a)=-1 \\implies a=\\dfrac{5}{2}$ 두 값의 곱은 $(-3)\\times\\dfrac{5}{2}=-\\dfrac{15}{2}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 위치 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 직선 중 수직 쌍이 되는 두 경우를 나누어 곱을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "직각삼각형 조건을 두 직선의 수직 조건으로 해석해 가능한 $a$의 값을 모두 구한다.",
    "decisiveStep": "$-a$와 $-\\frac{1}{3}, \\frac{2}{5}$의 수직 조건에서 $a=-3, \\frac{5}{2}$를 구해 곱한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "세 직선이 이루는 직각삼각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_THREE_LINES_RIGHT_TRIANGLE",
      "templateKey": "TPL_H1_PERP_PAIR_TWO_CASES_PROD",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "세 직선의 기울기"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "값의 곱"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "앞의 두 직선 중 하나와 수직",
            "evidenceType": "IMPLIED",
            "justification": "수직이 되는 직선 쌍 2가지 분류"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-\\dfrac{15}{2}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "두 직선의 평행과 수직",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "정점과 직선 사이의 거리"
    ],
    "content": "직선 $3x+y+5+k(x+2y)=0$이 실수 $k$의 값에 관계없이 항상 점 $P$를 지날 때, 점 $P$와 직선 $x-2y+14=0$ 사이의 거리는? [4.0점]",
    "choices": [
      "$\\sqrt{5}$",
      "$3$",
      "$2\\sqrt{3}$",
      "$4$",
      "$2\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "$3x+y+5=0$과 $x+2y=0$을 연립하면 $x=-2y$를 대입해 $-5y+5=0 \\implies y=1, x=-2$이므로 $P(-2,1)$이다. 점 $P(-2,1)$과 직선 $x-2y+14=0$ 사이의 거리는 $\\dfrac{|-2-2+14|}{\\sqrt{1^2+(-2)^2}}=\\dfrac{10}{\\sqrt{5}}=2\\sqrt{5}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정점 연립방정식 풀이와 점-직선 거리 공식을 결합한 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$k$에 대한 항등식으로 정점 $P$를 구한 뒤 점과 직선 사이의 거리 공식을 적용한다.",
    "decisiveStep": "$P(-2,1)$을 구하고 $x-2y+14=0$까지의 거리 $\\frac{10}{\\sqrt{5}}=2\\sqrt{5}$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "정점과 직선 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_FIXED_POINT_TO_LINE_DIST",
      "templateKey": "TPL_H1_K_ID_POINT_THEN_DIST",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "사이의 거리"
          }
        ],
        "goal": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$k$의 값에 관계없이"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "연립하면",
            "evidenceType": "IMPLIED",
            "justification": "k 항등식 정점 연립풀이"
          }
        ],
        "condition": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "\\dfrac{10}{\\sqrt{5}}=2\\sqrt{5}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_LINE_FAMILY_COMMON_POINT",
    "templateKey": "TPL_LINE_FAMILY_COMMON_POINT_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-063",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식 > 원과 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원과 직선의 위치 관계",
      "원과 직선이 만나지 않을 조건"
    ],
    "content": "원 $x^2+y^2=8$과 직선 $y=-x+k$가 만나지 않도록 하는 실수 $k$의 값의 범위는? [4.0점]",
    "choices": [
      "$-4\\lt k\\lt 4$",
      "$k\\lt -4$ 또는 $k\\gt 4$",
      "$-2\\sqrt{2}\\lt k\\lt 2\\sqrt{2}$",
      "$k\\lt -2\\sqrt{2}$ 또는 $k\\gt 2\\sqrt{2}$",
      "$k\\le -4$ 또는 $k\\ge 4$"
    ],
    "answer": "②",
    "solution": "원의 중심 $(0,0)$에서 직선 $x+y-k=0$까지의 거리가 반지름 $2\\sqrt{2}$보다 커야 하므로 $\\dfrac{|-k|}{\\sqrt{1^2+1^2}}>2\\sqrt{2} \\implies |k|>4 \\implies k<-4$ 또는 $k>4$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선의 위치 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 $d>r$ 부등식을 한 번 풀어 $k$의 바깥 구간을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "원의 중심과 직선 사이의 거리가 반지름보다 크다는 조건으로 절댓값 부등식을 푼다.",
    "decisiveStep": "$\\frac{|k|}{\\sqrt{2}}>2\\sqrt{2}$에서 $|k|>4$를 도출한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "원과 직선이 만나지 않을 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_LINE_NO_INTERSECT",
      "templateKey": "TPL_H1_DIST_GT_R_OUTER_RANGE",
      "why": "high1.json(2015 수학(상) 원과 직선) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "거리가 반지름"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $2\\sqrt{2}$"
          }
        ],
        "method": [
          {
            "term": "절댓값부등식",
            "src": "solution",
            "quote": "|k|>4",
            "evidenceType": "IMPLIED",
            "justification": "d>r 절댓값 부등식 풀이"
          }
        ],
        "condition": [
          {
            "term": "경계조건",
            "src": "solution",
            "quote": "k<-4$ 또는 $k>4"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-068",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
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
    "category": "원의 방정식 > 원의 접선의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선의 방정식",
      "원 밖의 점에서 그은 접선의 길이"
    ],
    "content": "점 $A(-3,3)$에서 원 $x^2+y^2-4x+6y=0$에 그은 접선의 길이는? [4.0점]",
    "choices": [
      "$2\\sqrt{3}$",
      "$4$",
      "$6$",
      "$4\\sqrt{3}$",
      "$5\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "원의 방정식은 $(x-2)^2+(y+3)^2=13$이므로 중심은 $C(2,-3)$, 반지름은 $\\sqrt{13}$이다. $\\overline{AC}^2=(2+3)^2+(-3-3)^2=25+36=61$이므로 접선의 길이는 $\\sqrt{\\overline{AC}^2-r^2}=\\sqrt{61-13}=\\sqrt{48}=4\\sqrt{3}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 변환 후 피타고라스 정리로 접선 길이를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "원의 중심과 반지름을 구한 뒤 중심-외부점 거리와 반지름의 직각삼각형 피타고라스 정리로 접선 길이를 구한다.",
    "decisiveStep": "$\\overline{AC}^2=61, r^2=13$에서 $\\sqrt{61-13}=4\\sqrt{3}$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "원 밖의 점에서 그은 접선의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TANGENT_SEGMENT_LENGTH",
      "templateKey": "TPL_H1_PYTHAGORAS_AC2_MINUS_R2",
      "why": "high1.json(2015 수학(상) 원과 접선) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선의길이",
            "src": "stem",
            "quote": "접선의 길이"
          }
        ],
        "goal": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "\\sqrt{48}=4\\sqrt{3}"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(x-2)^2+(y+3)^2=13",
            "evidenceType": "IMPLIED",
            "justification": "일반형 표준형 변환 및 피타고라스 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "(2+3)^2+(-3-3)^2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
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
      "평행이동과 대칭이동",
      "도형 방정식 변환에서 대응점 찾기"
    ],
    "content": "방정식 $f(x,y)=0$이 나타내는 도형 $F$를 방정식 $f(-y+1, x+3)=0$이 나타내는 도형 $F'$으로 옮기는 이동에 의하여 도형 $F$ 위의 점 $P(2,4)$는 도형 $F'$ 위의 점 $(a,b)$로 옮겨진다. 점 $(a,b)$의 좌표는? [4.0점]",
    "choices": [
      "$(2,-1)$",
      "$(-1,1)$",
      "$(1,1)$",
      "$(-1,-1)$",
      "$(1,-1)$"
    ],
    "answer": "⑤",
    "solution": "원래 도형의 점 $(2,4)$가 새 도형의 점 $(a,b)$에 대응하므로 $-b+1=2$, $a+3=4$이다. 따라서 $a=1, b=-1$이므로 옮겨진 점은 $(1,-1)$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동과 대칭이동 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음함수 표기 변환의 인수 대응을 헷갈리지 않고 푸는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "도형의 방정식 $f(-y+1, x+3)=0$의 대입 변수 대응 관계로부터 점의 상을 역산한다.",
    "decisiveStep": "$-b+1=2, a+3=4$를 풀어 $(1,-1)$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동과 대칭이동",
      "l4": "도형 방정식 변환에서 대응점 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_IMPLICIT_CURVE_MAP_POINT",
      "templateKey": "TPL_H1_MATCH_ARGS_TO_XY",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "새 도형의 점"
          }
        ],
        "goal": [
          {
            "term": "이항",
            "src": "solution",
            "quote": "a=1, b=-1"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "-b+1=2$, $a+3=4$",
            "evidenceType": "IMPLIED",
            "justification": "도형 방정식 인수 대응 방정식"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-b+1=2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_POINT",
    "rpmPrimaryRecordId": "H1-RPM-078",
    "subUnit": "합성 변환",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 대칭이동을 이용한 최단거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "대칭이동을 이용한 최단거리",
      "직사각형 경계 반사 최단거리"
    ],
    "content": "꼭짓점이 반시계 방향 순서로 $A, B, C, D$이고 $\\overline{AB}=12, \\overline{AD}=8$인 직사각형 $ABCD$에서 변 $AD$의 중점 $M$에서 출발하여 변 $AB$, 변 $BC$를 차례로 거쳐 변 $CD$를 $1:2$로 내분하는 점 $N$($\\overline{CN}:\\overline{ND}=1:2$)에 이르는 최단거리는? [4.0점]",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "④",
    "solution": "$B(0,0), C(8,0), D(8,12), A(0,12)$로 두면 $M(4,12)$이고 $\\overline{CN}:\\overline{ND}=1:2$이므로 $N(8,4)$이다. 점 $N(8,4)$를 변 $AB$($x=0$)에 대칭이동하면 $N_1(-8,4)$, 이를 변 $BC$($y=0$)에 대칭이동하면 $N_2(-8,-4)$이다. 따라서 최단거리는 $\\overline{MN_2}=\\sqrt{(4-(-8))^2+(12-(-4))^2}=\\sqrt{12^2+16^2}=20$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직사각형 ABCD(AB=12, AD=8)에서 두 변 위 동점을 거쳐 가는 최단거리 꺾인 경로 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표 설정, 내분점 계산, 2회 반사 최단거리 직선화를 결합한 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "직사각형을 좌표축 위에 배치하고 거치는 두 변에 대해 도착점을 연속 대칭이동해 직선거리로 구한다.",
    "decisiveStep": "$M(4,12)$와 이중 대칭점 $N_2(-8,-4)$ 사이의 거리 $\\sqrt{12^2+16^2}=20$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "대칭이동을 이용한 최단거리",
      "l4": "직사각형 경계 반사 최단거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_RECT_BOUNCE_SHORTEST_PATH",
      "templateKey": "TPL_H1_COORDS_DOUBLE_REFLECT_DIST",
      "why": "high1.json(2015 수학(상) 평면좌표·도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "최단거리",
            "src": "stem",
            "quote": "최단거리"
          }
        ],
        "goal": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "내분하는 점 $N$"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "대칭이동하면",
            "evidenceType": "NAMED",
            "justification": "두 변 기준 연속 대칭이동"
          }
        ],
        "condition": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "중점 $M$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_DISTANCE",
    "rpmPrimaryRecordId": "H1-RPM-077",
    "subUnit": "대칭이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "정수해 개수가 주어진 연립이차부등식"
    ],
    "content": "연립이차부등식 $\\begin{cases}x^2-2x-8\\le 0\\\\ x^2-(a+1)x+a\\gt 0\\end{cases}$을 만족시키는 정수 $x$가 $4$개가 되도록 하는 실수 $a$의 값의 범위는? (단, $a<1$이다.) [4.0점]",
    "choices": [
      "$-2\\le a\\lt -1$",
      "$-2\\lt a\\le -1$",
      "$-2\\le a\\le -1$",
      "$1\\lt a\\le 2$",
      "$-2\\lt a\\lt -1$"
    ],
    "answer": "②",
    "solution": "첫 번째 부등식 $(x-4)(x+2)\\le 0$에서 $-2\\le x\\le 4$이다. 두 번째 부등식은 $(x-a)(x-1)>0$이다. $x>1$에서 가능한 정수 $x$는 $2, 3, 4$로 이미 $3$개이므로, $a<1$이고 $x<a$에 해당하는 정수가 $-2$ 하나뿐이어야 한다. 따라서 $-2<a\\le -1$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정 구간과 미지수 경계 구간에서 정수 4개를 맞추는 등호 판정이 까다로운 문항이다.",
    "level": "상",
    "primaryMethod": "첫 번째 이차부등식의 정수 후보 중 두 번째 부등식을 만족하는 정수가 $4$개가 되도록 경계 $a$의 등호를 판정한다.",
    "decisiveStep": "$x>1$의 $2, 3, 4$ 외에 $-2$만 포함되도록 $-2<a\\le -1$을 정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립이차부등식",
      "l4": "정수해 개수가 주어진 연립이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_QUAD_K_INTS_PARAM",
      "templateKey": "TPL_H1_FIXED_AND_PARAM_EXACT_COUNT",
      "why": "high1.json(2015 수학(상) 연립이차부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립이차부등식"
          }
        ],
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$가 $4$개"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-a)(x-1)>0",
            "evidenceType": "IMPLIED",
            "justification": "문자계수 이차식 인수분해"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-2<a\\le -1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "연립부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "복소수 > 허근의 성질",
    "tags": [
      "방정식과 부등식",
      "복소수",
      "허근의 성질",
      "x^3=1 허근 분수식의 주기 합"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 하고, 자연수 $n$에 대하여 $f(n)=\\dfrac{\\omega^n}{1+\\omega^{2n}}$이라 정의할 때, $f(1)+f(2)+\\cdots+f(16)$의 값은? [4.0점]",
    "choices": [
      "$-\\dfrac{21}{2}$",
      "$-\\dfrac{19}{2}$",
      "$-\\dfrac{17}{2}$",
      "$-\\dfrac{15}{2}$",
      "$-\\dfrac{13}{2}$"
    ],
    "answer": "③",
    "solution": "$\\omega^3=1, 1+\\omega+\\omega^2=0$이므로 $f(1)=\\dfrac{\\omega}{1+\\omega^2}=-1,\\quad f(2)=\\dfrac{\\omega^2}{1+\\omega}=-1,\\quad f(3)=\\dfrac{1}{1+1}=\\dfrac{1}{2}$이고 주기 $3$으로 반복된다. 한 주기의 합은 $-1-1+\\dfrac{1}{2}=-\\dfrac{3}{2}$이다. $16=3\\times 5+1$이므로 $f(1)+\\cdots+f(16)=5\\left(-\\dfrac{3}{2}\\right)+f(1)=-\\dfrac{15}{2}-1=-\\dfrac{17}{2}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허근의 성질 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 $3$ 분수식 값을 구해 나눗셈 나머지로 합산하는 중위 문항이다.",
    "level": "중",
    "primaryMethod": "$\\omega^3=1, 1+\\omega+\\omega^2=0$으로 $f(1), f(2), f(3)$의 주기 $3$ 값을 구해 $16$항을 합산한다.",
    "decisiveStep": "한 주기 합 $-\\frac{3}{2}$을 $5$번 더하고 $f(16)=f(1)=-1$을 더해 $-\\frac{17}{2}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "허근의 성질",
      "l4": "x^3=1 허근 분수식의 주기 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_OMEGA_FRAC_SERIES_SUM",
      "templateKey": "TPL_H1_PERIOD3_5CYCLES_PLUS1",
      "why": "high1.json(2015 수학(상) 복소수·여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "solution",
            "quote": "한 주기의 합"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "주기 $3$으로 반복",
            "evidenceType": "NAMED",
            "justification": "세제곱근 순환 주기 합산"
          }
        ],
        "condition": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "\\omega^3=1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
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
    "category": "평면좌표 > 선분의 내분점과 삼각형의 넓이",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분점과 삼각형의 넓이",
      "좌표 설정을 이용한 도형 넓이 비"
    ],
    "content": "꼭짓점이 반시계 방향 순서로 $A, B, C, D$인 정사각형 $ABCD$에서 변 $AD$의 중점을 $M$이라 하자. 선분 $MB$를 $2:1$로 내분하는 점 $P$($\\overline{MP}:\\overline{PB}=2:1$), 변 $BC$를 $3:1$로 내분하는 점 $Q$($\\overline{BQ}:\\overline{QC}=3:1$)와 점 $D$를 세 꼭짓점으로 하는 삼각형 $PQD$의 넓이를 $S$, 정사각형 $ABCD$의 넓이를 $T$라 할 때, $S=kT$를 만족시키는 실수 $k$의 값은? [4.0점]",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{5}{12}$"
    ],
    "answer": "③",
    "solution": "한 변의 길이를 $a$라 두고 $B(0,0), C(a,0), D(a,a), A(0,a)$로 놓으면 $M\\left(\\dfrac{a}{2},a\\right)$이다. $P=\\left(\\dfrac{1\\cdot \\frac{a}{2}+2\\cdot 0}{3},\\dfrac{1\\cdot a+2\\cdot 0}{3}\\right)=\\left(\\dfrac{a}{6},\\dfrac{a}{3}\\right)$, $Q\\left(\\dfrac{3a}{4},0\\right)$이다. $\\triangle PQD$의 넓이 $S=\\dfrac{1}{2}\\left|\\left(\\dfrac{3a}{4}-\\dfrac{a}{6}\\right)\\left(a-\\dfrac{a}{3}\\right)-\\left(0-\\dfrac{a}{3}\\right)\\left(a-\\dfrac{a}{6}\\right)\\right|=\\dfrac{1}{2}\\left(\\dfrac{7}{12}\\cdot\\dfrac{2}{3}+\\dfrac{1}{3}\\cdot\\dfrac{5}{6}\\right)a^2=\\dfrac{1}{3}a^2$이다. 따라서 $k=\\dfrac{1}{3}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "정사각형 ABCD 내부의 중점 M과 내분점을 잇는 삼각형 넓이 비 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표축 배치, 분수 내분점 계산, 사선 공식 넓이 산출이 결합된 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "정사각형을 좌표평면에 배치하고 내분점 좌표 공식으로 $P, Q$를 구한 뒤 삼각형 넓이 비를 계산한다.",
    "decisiveStep": "$P(\\frac{a}{6},\\frac{a}{3}), Q(\\frac{3a}{4},0), D(a,a)$의 넓이 $S=\\frac{1}{3}a^2$를 구해 $k=\\frac{1}{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 삼각형의 넓이",
      "l4": "좌표 설정을 이용한 도형 넓이 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SQUARE_DIV_TRI_AREA_RATIO",
      "templateKey": "TPL_H1_COORD_PLACE_SHOELACE_RATIO",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "내분하는 점"
          }
        ],
        "goal": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "중점을 $M$"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "\\triangle PQD$의 넓이",
            "evidenceType": "IMPLIED",
            "justification": "세 꼭짓점 좌표 사선 공식 넓이"
          }
        ],
        "condition": [
          {
            "term": "순서",
            "src": "stem",
            "quote": "반시계 방향 순서"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_COORD_TRIANGLE_AREA",
    "templateKey": "TPL_AREA_SECTION",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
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
      "원주각 조건과 외접원의 중심"
    ],
    "content": "좌표평면 위의 두 점 $A(-2,-8), B(4,4)$에 대하여 $\\angle APB=45^\\circ$를 만족시키는 점 $P$가 있다. 서로 다른 세 점 $A, B, P$를 지나는 원의 중심을 $C$라 하고 선분 $OC$의 길이를 $k$라 할 때, $k$의 최댓값은? (단, $O$는 원점이다.) [4.0점]",
    "choices": [
      "$8$",
      "$\\sqrt{74}$",
      "$9$",
      "$\\sqrt{86}$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$\\overline{AB}=\\sqrt{6^2+12^2}=6\\sqrt{5}$이고 원주각 $\\angle APB=45^\\circ$에 대한 중심각 $\\angle ACB=90^\\circ$이므로 반지름 $R=\\dfrac{6\\sqrt{5}}{\\sqrt{2}}=3\\sqrt{10}$이다. $AB$의 중점 $M(1,-2)$에서 수직이등분선 $y+2=-\\dfrac{1}{2}(x-1)$ 위에 중심 $C(x,y)$가 있고 $\\overline{CM}^2=R^2-\\left(\\dfrac{\\overline{AB}}{2}\\right)^2=90-45=45$이다. $(x-1)^2+\\dfrac{1}{4}(x-1)^2=45 \\implies (x-1)^2=36 \\implies x-1=\\pm 6$이므로 $C=(-5,1)$ 또는 $(7,-5)$이다. 원점과의 거리는 각각 $\\sqrt{26}, \\sqrt{74}$이므로 최댓값은 $\\sqrt{74}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각-중심각 성질, 수직이등분선 방정식, 두 중심 후보 비교를 결합한 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "원주각 $45^\\circ$에서 중심각 $90^\\circ$와 반지름을 구한 뒤 현 $AB$의 수직이등분선 위 두 중심 후보의 원점 거리를 비교한다.",
    "decisiveStep": "$C=(-5,1)$과 $(7,-5)$를 구해 원점 거리 최댓값 $\\sqrt{74}$를 찾는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "원주각 조건과 외접원의 중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_INSCRIBED_ANGLE_45_CENTER_DIST",
      "templateKey": "TPL_H1_CHORD_PERP_BISECT_2CENTERS",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_PERPENDICULAR_SLOPE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "수직이등분선",
            "src": "solution",
            "quote": "수직이등분선"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $R="
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점 $M(1,-2)$",
            "evidenceType": "IMPLIED",
            "justification": "현의 수직이등분선과 중심 거리 연립"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$k$의 최댓값"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_INSCRIBED_ANGLE_CENTER",
    "subUnit": "원의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4.5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 위치 관계",
      "수직인 직선의 방정식"
    ],
    "content": "점 $(-3,2)$를 지나고 직선 $2x-8y+5=0$에 수직인 직선의 방정식을 구하는 풀이 과정을 쓰시오. [4.5점]",
    "choices": [],
    "answer": "$y=-4x-10$",
    "solution": "직선 $2x-8y+5=0$, 즉 $y=\\dfrac{1}{4}x+\\dfrac{5}{8}$의 기울기가 $\\dfrac{1}{4}$이므로 수직인 직선의 기울기는 $-4$이다. 점 $(-3,2)$를 지나므로 $y-2=-4(x+3)$, 즉 $y=-4x-10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 위치 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 기울기 변환 후 점-기울기 공식에 대입하는 기본 단답형이다.",
    "level": "상",
    "primaryMethod": "주어진 직선의 기울기에 음의 역수를 취해 수직 직선의 기울기를 구하고 한 점을 대입한다.",
    "decisiveStep": "기울기 $-4$와 점 $(-3,2)$로 $y=-4x-10$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직인 직선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERP_LINE_THROUGH_PT",
      "templateKey": "TPL_H1_NEG_RECIP_POINT_SLOPE",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q22",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "직선의방정식",
            "src": "stem",
            "quote": "직선의 방정식"
          }
        ],
        "goal": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "y=-4x-10"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는 $-4$",
            "evidenceType": "NAMED",
            "justification": "수직 기울기 곱 -1 적용"
          }
        ],
        "condition": [
          {
            "term": "이항",
            "src": "solution",
            "quote": "y-2=-4(x+3)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_PERPENDICULAR",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4.5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식 > 연립이차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "연립이차방정식",
      "공통해를 갖는 연립방정식"
    ],
    "content": "연립방정식 $\\begin{cases}5x-y=a\\\\ x+y=2\\end{cases}$의 해가 연립방정식 $\\begin{cases}x-by=7\\\\ x^2+y^2=2\\end{cases}$를 만족시킬 때, 상수 $a, b$를 구하는 풀이 과정을 쓰시오. [4.5점]",
    "choices": [],
    "answer": "$a=4,\\ b=-6$",
    "solution": "두 연립방정식의 공통해는 $x+y=2$와 $x^2+y^2=2$를 동시에 만족해야 한다. $y=2-x$를 대입하면 $x^2+(2-x)^2=2 \\implies 2x^2-4x+2=0 \\implies (x-1)^2=0$이므로 $x=1, y=1$이다. 이를 $5x-y=a$와 $x-by=7$에 대입하면 $a=5(1)-1=4$, $1-b(1)=7 \\implies b=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 식 두 개로 해를 먼저 구해 파라미터 식에 대입하는 2단계 단답형이다.",
    "level": "상",
    "primaryMethod": "미정계수가 없는 두 식을 먼저 연립해 공통해를 구한 뒤 나머지 두 식에 대입한다.",
    "decisiveStep": "$x+y=2, x^2+y^2=2$에서 $(1,1)$을 구해 $a=4, b=-6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "공통해를 갖는 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SHARED_SOL_TWO_SYSTEMS",
      "templateKey": "TPL_H1_SOLVE_NONPARAM_FIRST",
      "why": "high1.json(2015 수학(상) 연립이차방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q23",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식"
          }
        ],
        "goal": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "(x-1)^2=0"
          }
        ],
        "method": [
          {
            "term": "대입법",
            "src": "solution",
            "quote": "y=2-x$를 대입",
            "evidenceType": "IMPLIED",
            "justification": "비모수 식 선행 연립풀이"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "b=-6"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-041",
    "subUnit": "치환과 연립방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 위치 관계",
      "평행과 수직 조건을 이용한 제곱합"
    ],
    "content": "세 직선 $l: x-ay+3=0$, $m: 9x+by+1=0$, $n: x-(b-8)y-5=0$에 대하여 두 직선 $l, m$은 수직이고 두 직선 $l, n$은 평행할 때, $a^2+b^2$의 값을 구하는 풀이 과정을 쓰시오. (단, $a, b$는 상수이다.) [5.0점]",
    "choices": [],
    "answer": "$82$",
    "solution": "세 직선 $l, m, n$의 기울기는 각각 $\\dfrac{1}{a}, -\\dfrac{9}{b}, \\dfrac{1}{b-8}$이다. $l\\perp m$이므로 $\\dfrac{1}{a}\\cdot\\left(-\\dfrac{9}{b}\\right)=-1 \\implies ab=9$이다. $l\\parallel n$이므로 $\\dfrac{1}{a}=\\dfrac{1}{b-8} \\implies b=a+8$이다. $a(a+8)=9 \\implies a^2+8a-9=(a-1)(a+9)=0$이므로 $(a,b)=(1,9)$ 또는 $(-9,-1)$이다. 따라서 어느 경우나 $a^2+b^2=1^2+9^2=82$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 위치 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직·평행 조건을 연립해 두 쌍의 $(a,b)$를 구하고 제곱합을 확인하는 문항이다.",
    "level": "상",
    "primaryMethod": "수직 조건으로 $ab=9$, 평행 조건으로 $b=a+8$을 얻어 연립이차방정식을 푼다.",
    "decisiveStep": "$a(a+8)=9$에서 $(a,b)=(1,9), (-9,-1)$을 구해 $a^2+b^2=82$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "평행과 수직 조건을 이용한 제곱합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERP_PAR_THREE_LINES_SQ_SUM",
      "templateKey": "TPL_H1_AB_PROD_DIFF_QUAD",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q24",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행할 때"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$a^2+b^2$의 값"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "a(a+8)=9",
            "evidenceType": "IMPLIED",
            "justification": "수직·평행 기울기 조건 연립"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는 각각"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PERP_COMBINED",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "두 직선의 평행과 수직",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 25,
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 무게중심과 수직이등분선",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "무게중심과 수직이등분선",
      "도형 접기(대칭)와 삼각형 넓이"
    ],
    "content": "$\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$의 꼭짓점 $A$를 삼각형 $ABC$의 무게중심 $G$와 일치하도록 접었을 때 생기는 접는 선이 두 변 $AB, AC$와 만나는 점을 각각 $D, E$라 하고 삼각형 $EDG$의 넓이를 $S$라 하자. 좌표평면 위에서 $B(0,0), C(3,9), G(k,k+1)$일 때, $k+S$의 값을 구하는 풀이 과정을 쓰시오. [6.0점]",
    "choices": [],
    "answer": "$\\dfrac{11}{2}$",
    "solution": "$BC$의 중점은 $\\left(\\dfrac{3}{2},\\dfrac{9}{2}\\right)$, 기울기는 $3$이므로 $BC$의 수직이등분선은 $y-\\dfrac{9}{2}=-\\dfrac{1}{3}\\left(x-\\dfrac{3}{2}\\right)$, 즉 $y=-\\dfrac{1}{3}x+5$이다. $A(3t, -t+5)$라 하면 무게중심 $G\\left(\\dfrac{3t+3}{3},\\dfrac{-t+14}{3}\\right)=\\left(t+1,\\dfrac{-t+14}{3}\\right)=(k,k+1)$이므로 $\\dfrac{-t+14}{3}=t+2 \\implies t=2$이다. 따라서 $k=3, A(6,3), G(3,4)$이다. 접는 선 $DE$는 $\\overline{AG}$의 수직이등분선이므로 중점 $\\left(\\dfrac{9}{2},\\dfrac{7}{2}\\right)$을 지나고 기울기가 $3$인 직선 $y=3x-10$이다. 직선 $AB: y=\\dfrac{1}{2}x$와의 교점 $D(4,2)$, 직선 $AC: y=-2x+15$와의 교점 $E(5,5)$를 얻는다. 세 점 $E(5,5), D(4,2), G(3,4)$로 이루어진 $\\triangle EDG$의 넓이 $S=\\dfrac{1}{2}|5(2-4)+4(4-5)+3(5-2)|=\\dfrac{5}{2}$이므로 $k+S=3+\\dfrac{5}{2}=\\dfrac{11}{2}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "이등변삼각형 ABC의 꼭짓점 A를 무게중심 G에 일치하도록 접었을 때 생기는 삼각형 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q25"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q25"
      }
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등변삼각형 수직이등분선, 무게중심 방정식, 접선 수직이등분선 교점, 넓이를 모두 결합한 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "이등변삼각형 꼭짓점 $A$가 $BC$의 수직이등분선 위에 있음과 접는 선이 $\\overline{AG}$의 수직이등분선임을 순차 적용한다.",
    "decisiveStep": "$A(6,3), G(3,4), k=3$을 구한 뒤 접는 선 $y=3x-10$과의 교점 $D(4,2), E(5,5)$로 $S=\\frac{5}{2}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "무게중심과 수직이등분선",
      "l4": "도형 접기(대칭)와 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_FOLD_ISOSCELES_TO_CENTROID",
      "templateKey": "TPL_H1_PERP_BISECT_BC_AND_AG_AREA",
      "why": "high1.json(2015 수학(상) 평면좌표·직선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_CENTROID",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_기말_고1_유사_Q25",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심 $G$"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이를 $S$"
          }
        ],
        "method": [
          {
            "term": "수직이등분선",
            "src": "solution",
            "quote": "수직이등분선",
            "evidenceType": "NAMED",
            "justification": "이등변삼각형·접는선 수직이등분선 활용"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "교점 $D(4,2)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_PERP_BISECTOR",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  }
];
