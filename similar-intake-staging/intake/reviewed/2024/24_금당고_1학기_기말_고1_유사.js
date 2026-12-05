/* 2024학년도 금당고 고1 1학기 기말고사 유사시험지 */
window.examTitle = "24_금당고_1학기_기말_고1_유사";
window.examDisplayTitle = "24_금당고_1학기_기말_고1_유사";
window.examMeta = {
  "stem": "24_금당고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/24_금당고_1학기_기말_고1_기출.js",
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
    "points": 4.5,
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
    "content": "$x$에 대한 이차부등식 $x^2-7x+10\\lt 0$의 해가 $a\\lt x\\lt b$일 때, $ab$의 값은? (단, $a, b$는 상수이다.) [4.5점]",
    "choices": [
      "$7$",
      "$10$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$x^2-7x+10=(x-2)(x-5)<0$이므로 해는 $2<x<5$이다. 따라서 $a=2, b=5$이므로 $ab=2\\times 5=10$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 후 바로 두 근 사이 구간을 읽는 1단계 기본 문항이다.",
    "level": "중",
    "primaryMethod": "이차식을 인수분해하여 부등식 $(x-2)(x-5)<0$의 해를 구한다.",
    "decisiveStep": "$2<x<5$에서 경계값 $a=2, b=5$를 읽어 곱 $10$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "이차부등식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_INEQ_ENDPOINTS_PROD",
      "templateKey": "TPL_H1_FACTOR_LT0_PROD",
      "why": "high1.json(2015 수학(상) 이차부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "2\\times 5=10"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-2)(x-5)<0",
            "evidenceType": "IMPLIED",
            "justification": "이차식 인수분해"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "2<x<5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.5,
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
      "원점과 점 사이의 거리"
    ],
    "content": "두 점 $O(0,0), A(5,12)$ 사이의 거리는? [4.5점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "④",
    "solution": "두 점 사이의 거리 공식에 의해 $\\overline{OA}=\\sqrt{5^2+12^2}=\\sqrt{25+144}=\\sqrt{169}=13$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 공식에 좌표를 바로 대입하는 1단계 계산 문항이다.",
    "level": "중",
    "primaryMethod": "좌표평면에서 두 점 사이의 거리 공식 $\\sqrt{x^2+y^2}$을 직접 적용한다.",
    "decisiveStep": "$\\sqrt{5^2+12^2}=\\sqrt{169}=13$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "원점과 점 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ORIGIN_POINT_DISTANCE",
      "templateKey": "TPL_H1_PYTHAGORAS_TRIPLE_DIST",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q02",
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
            "quote": "5^2+12^2"
          }
        ],
        "method": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "\\sqrt{5^2+12^2}",
            "evidenceType": "IMPLIED",
            "justification": "피타고라스 거리 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "\\sqrt{169}=13"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.5,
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
      "선분의 중점의 좌표"
    ],
    "content": "두 점 $A(-1,4), B(7,2)$에 대하여 선분 $AB$의 중점의 좌표가 $(p,q)$일 때, $p+q$의 값은? (단, $p, q$는 상수이다.) [4.5점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "선분 $AB$의 중점의 좌표는 $p=\\dfrac{-1+7}{2}=3,\\quad q=\\dfrac{4+2}{2}=3$ 따라서 $p+q=3+3=6$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분점과 외분점 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 좌표 공식에 두 점의 좌표를 바로 대입하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "선분의 중점 공식을 이용해 두 끝점의 $x, y$좌표를 각각 평균낸다.",
    "decisiveStep": "$p=\\frac{-1+7}{2}=3, q=\\frac{4+2}{2}=3$을 구해 합 $6$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "선분의 중점의 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MIDPOINT_COORD_SUM",
      "templateKey": "TPL_H1_MIDPOINT_AVG_SUM",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "중점의 좌표"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$p+q$의 값"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "\\dfrac{-1+7}{2}=3",
            "evidenceType": "IMPLIED",
            "justification": "중점 공식 직접 대입"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-1+7"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.5,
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
      "한 점과 기울기가 주어진 직선"
    ],
    "content": "점 $(2,-3)$을 지나고 기울기가 $5$인 직선의 방정식이 $y=5x+k$일 때, 상수 $k$의 값은? [4.5점]",
    "choices": [
      "$-9$",
      "$-11$",
      "$-13$",
      "$-15$",
      "$-17$"
    ],
    "answer": "③",
    "solution": "직선 $y=5x+k$가 점 $(2,-3)$을 지나므로 $x=2, y=-3$을 대입하면 $-3=5\\times 2+k=10+k \\implies k=-13$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선의 방정식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기와 지나는 한 점을 대입해 상수를 구하는 1단계 문항이다.",
    "level": "중",
    "primaryMethod": "직선 위의 점의 좌표를 직선의 방정식에 대입해 $y$절편 $k$를 구한다.",
    "decisiveStep": "$-3=5(2)+k$를 풀어 $k=-13$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "한 점과 기울기가 주어진 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_POINT_SLOPE_YINT",
      "templateKey": "TPL_H1_SUBST_POINT_FIND_K",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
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
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 $5$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "x=2, y=-3$을 대입",
            "evidenceType": "NAMED",
            "justification": "지나는 점 좌표 대입"
          }
        ],
        "condition": [
          {
            "term": "이항",
            "src": "solution",
            "quote": "k=-13"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리"
    ],
    "content": "점 $(3,2)$와 직선 $5x+12y-13=0$ 사이의 거리는? [4.5점]",
    "choices": [
      "$\\dfrac{1}{13}$",
      "$\\dfrac{5}{13}$",
      "$1$",
      "$\\dfrac{18}{13}$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "점 $(3,2)$와 직선 $5x+12y-13=0$ 사이의 거리는 $\\dfrac{|5\\times 3+12\\times 2-13|}{\\sqrt{5^2+12^2}}=\\dfrac{|15+24-13|}{\\sqrt{169}}=\\dfrac{26}{13}=2$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선 사이의 거리 공식에 바로 대입해 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "점과 직선 사이의 거리 공식 $\\frac{|Ax_1+By_1+C|}{\\sqrt{A^2+B^2}}$에 값을 대입한다.",
    "decisiveStep": "$\\frac{|15+24-13|}{\\sqrt{5^2+12^2}}=\\frac{26}{13}=2$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "점과 직선 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POINT_LINE_DISTANCE",
      "templateKey": "TPL_H1_DIST_FORMULA_DIRECT",
      "why": "high1.json(2015 수학(상) 점과 직선 사이의 거리) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "거리"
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
            "term": "절댓값",
            "src": "solution",
            "quote": "|5\\times 3+12\\times 2-13|",
            "evidenceType": "IMPLIED",
            "justification": "거리 공식 분자 절댓값 계산"
          }
        ],
        "condition": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "\\sqrt{169}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 위치 관계",
      "두 직선의 수직 조건"
    ],
    "content": "직선 $y=-2x+7$에 수직인 직선의 기울기는? [4.5점]",
    "choices": [
      "$-2$",
      "$\\dfrac{1}{2}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$",
      "$2$"
    ],
    "answer": "②",
    "solution": "주어진 직선의 기울기가 $-2$이므로 수직인 직선의 기울기를 $m$이라 하면 $-2m=-1$이다. 따라서 $m=\\dfrac{1}{2}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 위치 관계 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건 $m_1m_2=-1$을 즉시 적용하는 1단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 직선이 수직일 조건(기울기의 곱이 $-1$)을 이용한다.",
    "decisiveStep": "$-2m=-1$에서 $m=\\frac{1}{2}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "두 직선의 수직 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERPENDICULAR_SLOPE",
      "templateKey": "TPL_H1_NEG_RECIPROCAL_SLOPE",
      "why": "high1.json(2015 수학(상) 두 직선의 수직) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선의방정식",
            "src": "solution",
            "quote": "수직인 직선"
          }
        ],
        "goal": [
          {
            "term": "역수",
            "src": "solution",
            "quote": "\\dfrac{1}{2}"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "-2m=-1",
            "evidenceType": "IMPLIED",
            "justification": "수직 기울기 곱 -1 공식"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "기울기가 $-2$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.5,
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
      "표준형에서 중심과 반지름"
    ],
    "content": "원 $(x-3)^2+(y+5)^2=9$의 중심 좌표가 $(a,b)$이고 반지름이 $r$일 때, $a+b+r$의 값은? (단, $a, b, r$은 상수이다.) [4.5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "원의 방정식 $(x-3)^2+(y+5)^2=3^2$에서 중심은 $(3,-5)$이고 반지름은 $r=3$이다. 따라서 $a=3, b=-5, r=3$이므로 $a+b+r=3+(-5)+3=1$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에서 중심 좌표와 반지름을 바로 읽어 더하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "원의 표준형 $(x-a)^2+(y-b)^2=r^2$에서 중심과 반지름을 읽는다.",
    "decisiveStep": "$a=3, b=-5, r=3$을 읽어 합 $1$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "표준형에서 중심과 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_STD_CENTER_RAD_SUM",
      "templateKey": "TPL_H1_READ_A_B_R_SUM",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "solution",
            "quote": "원의 방정식"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름이 $r$"
          }
        ],
        "method": [
          {
            "term": "표준형",
            "src": "solution",
            "quote": "(x-3)^2+(y+5)^2=3^2",
            "evidenceType": "IMPLIED",
            "justification": "원의 표준형 비교 판독"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a=3, b=-5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.5,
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
    "category": "여러 가지 방정식 > 삼차방정식의 근과 계수의 관계",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차방정식의 근과 계수의 관계",
      "삼차방정식 세 근의 합과 곱"
    ],
    "content": "삼차방정식 $x^3+4x-8=0$의 세 근을 $\\alpha, \\beta, \\gamma$라 할 때, $\\alpha\\beta\\gamma$의 값은? [4.5점]",
    "choices": [
      "$8$",
      "$4$",
      "$0$",
      "$-4$",
      "$-8$"
    ],
    "answer": "①",
    "solution": "삼차방정식 $ax^3+bx^2+cx+d=0$의 세 근의 곱은 $-\\dfrac{d}{a}$이다. 주어진 방정식 $x^3+4x-8=0$에서 $\\alpha\\beta\\gamma=-\\dfrac{-8}{1}=8$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 근과 계수의 관계 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계 공식을 한 번 적용해 세 근의 곱을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "삼차방정식의 근과 계수의 관계에서 세 근의 곱 공식을 적용한다.",
    "decisiveStep": "$\\alpha\\beta\\gamma=-\\frac{-8}{1}=8$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 근과 계수의 관계",
      "l4": "삼차방정식 세 근의 합과 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_ROOTS_PRODUCT",
      "templateKey": "TPL_H1_VIETA_MINUS_D_OVER_A",
      "why": "high1.json(2015 수학(상) 삼차방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q08",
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
            "term": "곱",
            "src": "solution",
            "quote": "세 근의 곱"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "세 근의 곱은 $-\\dfrac{d}{a}$",
            "evidenceType": "IMPLIED",
            "justification": "삼차방정식 근과 계수의 관계"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-\\dfrac{-8}{1}=8"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "category": "원의 방정식 > 원의 접선의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선의 방정식",
      "원 밖의 점에서 그은 두 접점의 현(극선)"
    ],
    "content": "점 $(5,-2)$에서 원 $x^2+y^2=7$에 그은 두 접선이 원과 만나는 점을 각각 $P, Q$라 할 때, 직선 $PQ$의 방정식을 $ax+by+c=0$이라 하자. $a+b+c$의 값은? (단, $a, b, c$는 최대공약수가 $1$인 정수이고 $a\\gt 0$이다.) [4.5점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "③",
    "solution": "두 접점 $P(x_1,y_1), Q(x_2,y_2)$에서의 접선의 방정식은 각각 $x_1x+y_1y=7$, $x_2x+y_2y=7$이다. 두 접선이 모두 점 $(5,-2)$를 지나므로 $5x_1-2y_1=7$, $5x_2-2y_2=7$이 성립한다. 따라서 두 점 $P, Q$는 모두 직선 $5x-2y=7$ 위의 점이므로 직선 $PQ$의 방정식은 $5x-2y-7=0$이다. $a=5, b=-2, c=-7$이므로 $a+b+c=5-2-7=-4$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "점 (5,-2)에서 원 x^2+y^2=7에 그은 두 접선의 접점 P, Q와 극선 PQ를 나타낸 좌표평면 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q09"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접점의 접선 식과 지나는 점 조건을 결합해 극선의 방정식을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "원 위의 접점에서의 접선 식에 원 밖의 점 $(5,-2)$를 대입해 극선의 방정식을 구한다.",
    "decisiveStep": "$5x_1-2y_1=7$과 $5x_2-2y_2=7$로부터 직선 $PQ$가 $5x-2y-7=0$임을 도출한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "원 밖의 점에서 그은 두 접점의 현(극선)"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CHORD_OF_CONTACT_COEFF_SUM",
      "templateKey": "TPL_H1_POLAR_LINE_X1X_Y1Y_R2",
      "why": "high1.json(2015 수학(상) 원과 접선) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "두 접선"
          }
        ],
        "goal": [
          {
            "term": "직선의방정식",
            "src": "solution",
            "quote": "직선 $PQ$의 방정식"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "점 $(5,-2)$를 지나므로",
            "evidenceType": "IMPLIED",
            "justification": "접선 방정식에 외부 점 대입"
          }
        ],
        "condition": [
          {
            "term": "이항",
            "src": "solution",
            "quote": "5x-2y-7=0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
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
    "category": "여러 가지 방정식 > 방정식 x^3=1의 허근의 성질",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "방정식 x^3=1의 허근의 성질",
      "x^3=1의 허근 거듭제곱 합"
    ],
    "content": "방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, 자연수 $n$에 대하여 $f(n)$을 $f(n)=\\dfrac{1}{\\omega^n}$으로 정의한다. 이때 $f(1)+f(2)+\\cdots+f(29)$의 값은? [4.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$0$",
      "$-2$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "$x^3-1=(x-1)(x^2+x+1)=0$의 한 허근 $\\omega$는 $\\omega^3=1, \\omega^2+\\omega+1=0$을 만족한다. 따라서 $f(1)+f(2)+f(3)=\\dfrac{1}{\\omega}+\\dfrac{1}{\\omega^2}+1=\\omega^2+\\omega+1=0$이 주기 $3$으로 반복된다. $29=3\\times 9+2$이므로 $9$주기의 합은 $0$이고 남는 항은 $f(28)+f(29)=f(1)+f(2)=\\omega^2+\\omega=-1$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "방정식 x^3=1의 허근의 성질 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 $3$ 소거 후 남는 항 $2$개를 $\\omega^2+\\omega=-1$로 정리하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\omega^3=1, \\omega^2+\\omega+1=0$을 이용해 연속한 $3$항의 합이 $0$임을 쓰고 나머지 $2$항을 계산한다.",
    "decisiveStep": "$29=3\\times 9+2$에서 앞 $27$항 합이 $0$이고 $f(1)+f(2)=\\omega^2+\\omega=-1$임을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식 x^3=1의 허근의 성질",
      "l4": "x^3=1의 허근 거듭제곱 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_OMEGA_INV_SERIES_SUM",
      "templateKey": "TPL_H1_OMEGA_PERIOD3_REM2",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q10",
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
            "quote": "9$주기의 합은 $0$"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "주기 $3$으로 반복",
            "evidenceType": "NAMED",
            "justification": "세제곱근 순환 주기 활용"
          }
        ],
        "condition": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "\\omega^2+\\omega=-1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 5.0,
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
    "category": "직선의 방정식 > 정점을 지나는 직선",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "정점을 지나는 직선",
      "항등식을 이용한 정점과 도형의 넓이"
    ],
    "content": "직선 $(k+1)x+(-k+2)y-2k-8=0$이 실수 $k$의 값에 관계없이 항상 점 $P$를 지날 때, 두 점 $P$와 $(2,6)$을 지나는 직선과 $x$축 및 $y$축으로 둘러싸인 부분의 넓이는? [5.0점]",
    "choices": [
      "$20$",
      "$25$",
      "$30$",
      "$35$",
      "$40$"
    ],
    "answer": "②",
    "solution": "주어진 식을 $k$에 대하여 정리하면 $k(x-y-2)+(x+2y-8)=0$이다. $k$의 값에 관계없이 성립하려면 $x-y-2=0$과 $x+2y-8=0$을 동시에 만족해야 하므로 연립해 풀면 $x=4, y=2$, 즉 $P(4,2)$이다. 두 점 $P(4,2)$와 $(2,6)$을 지나는 직선의 기울기는 $\\dfrac{6-2}{2-4}=-2$이므로 직선의 방정식은 $y-2=-2(x-4)$, 즉 $y=-2x+10$이다. 이 직선의 $x$절편은 $5$, $y$절편은 $10$이므로 좌표축과 둘러싸인 삼각형의 넓이는 $\\dfrac{1}{2}\\times 5\\times 10=25$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점을 지나는 직선 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정점 찾기, 두 점 직선 구하기, 절편 삼각형 넓이 계산을 잇는 복합 문항이다.",
    "level": "중",
    "primaryMethod": "$k$에 대한 항등식으로 정점 $P$를 구한 뒤 두 점을 지나는 직선의 절편으로 넓이를 계산한다.",
    "decisiveStep": "$k(x-y-2)+(x+2y-8)=0$에서 $P(4,2)$를 얻고 직선 $y=-2x+10$의 넓이 $25$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "정점을 지나는 직선",
      "l4": "항등식을 이용한 정점과 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_FIXED_POINT_LINE_AREA",
      "templateKey": "TPL_H1_K_IDENTITY_THEN_INTERCEPT_AREA",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "k$의 값에 관계없이"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "부분의 넓이"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "연립해 풀면",
            "evidenceType": "IMPLIED",
            "justification": "정점 좌표 연립풀이"
          }
        ],
        "condition": [
          {
            "term": "절편",
            "src": "solution",
            "quote": "x$절편은 $5$, $y$절편은 $10$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5.0,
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
    "category": "여러 가지 부등식 > 이차부등식과 그래프",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식과 그래프",
      "그래프의 위치 관계를 이용한 부등식"
    ],
    "content": "세 함수 $y=f(x), y=g(x), y=h(x)$의 그래프에서 $h(x)\\gt f(x)$를 만족시키는 $x$의 범위는 $-3\\lt x\\lt 5$이고, $f(x)\\gt g(x)$를 만족시키는 $x$의 범위는 $x\\lt 1$ 또는 $x\\gt 5$이다. 이때 연립부등식 $h(x)\\gt f(x)\\gt g(x)$의 해는? [5.0점]",
    "choices": [
      "$1\\lt x\\lt 5$",
      "$-3\\lt x\\lt 5$",
      "$x\\lt -3$",
      "$-3\\lt x\\lt 1$",
      "$x\\gt 5$"
    ],
    "answer": "④",
    "solution": "연립부등식 $h(x)>f(x)>g(x)$는 $h(x)>f(x)$와 $f(x)>g(x)$를 동시에 만족해야 한다. $-3<x<5$와 $x<1$ 또는 $x>5$의 공통범위는 $-3<x<1$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 함수 y=f(x), y=g(x), y=h(x)의 교점과 상하 위치 관계를 나타낸 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q12"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 구간 조건의 교집합을 정확히 판독하는 중위 문항이다.",
    "level": "중",
    "primaryMethod": "연립부등식 $h(x)>f(x)>g(x)$를 두 부등식의 교집합으로 해석해 공통 구간을 구한다.",
    "decisiveStep": "$-3<x<5$와 $x<1$ 또는 $x>5$의 교집합 $-3<x<1$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식과 그래프",
      "l4": "그래프의 위치 관계를 이용한 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_GRAPH_CHAIN_INEQUALITY",
      "templateKey": "TPL_H1_THREE_FUNC_OVERLAP_INTERVAL",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $h(x)\\gt f(x)\\gt g(x)$"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$x$의 범위"
          }
        ],
        "method": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "동시에 만족",
            "evidenceType": "IMPLIED",
            "justification": "두 해집합의 공통범위 산출"
          }
        ],
        "condition": [
          {
            "term": "경계조건",
            "src": "solution",
            "quote": "-3<x<1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5.0,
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
      "서로 다른 두 실근을 갖는 연립이차방정식"
    ],
    "content": "$x, y$에 대한 연립방정식 $\\begin{cases}x-y=2\\\\ x^2-xy-y^2=2k\\end{cases}$의 해를 $\\begin{cases}x=\\alpha\\\\ y=\\alpha-2\\end{cases}$ 또는 $\\begin{cases}x=\\beta\\\\ y=\\beta-2\\end{cases}$라 하자. $\\alpha, \\beta$가 서로 다른 실수가 되도록 하는 자연수 $k$의 최댓값은? [5.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$x=y+2$를 두 번째 식에 대입하면 $(y+2)^2-(y+2)y-y^2=2k$이므로 $-y^2+2y+4=2k$, 즉 $y^2-2y+(2k-4)=0$이다. $lpha, \\beta$가 서로 다른 실수이려면 $y$에 대한 이차방정식이 서로 다른 두 실근을 가져야 하므로 $\\dfrac{D}{4}=(-1)^2-(2k-4)=5-2k>0 \\implies k<\\dfrac{5}{2}$이다. 따라서 자연수 $k$의 최댓값은 $2$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대입 소거 후 판별식 $D>0$으로 자연수 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "일차식을 이차식에 대입해 한 문자의 이차방정식으로 만든 뒤 판별식 $D>0$을 적용한다.",
    "decisiveStep": "$y^2-2y+(2k-4)=0$의 판별식 $5-2k>0$에서 $k<\\frac{5}{2}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "서로 다른 두 실근을 갖는 연립이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_DISTINCT_REAL_MAX_K",
      "templateKey": "TPL_H1_SUBST_LIN_QUAD_DISCR_GT0",
      "why": "high1.json(2015 수학(상) 연립이차방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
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
            "term": "판별식",
            "src": "solution",
            "quote": "5-2k>0"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "두 번째 식에 대입",
            "evidenceType": "NAMED",
            "justification": "일차식 소거 대입"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $k$의 최댓값"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "두 직선이 이루는 각의 이등분선"
    ],
    "content": "좌표평면 위의 두 직선 $2x+y-5=0$, $x-2y+4=0$이 이루는 각을 이등분하는 직선 중에서 기울기가 양수인 직선의 방정식은? [5.0점]",
    "choices": [
      "$x+3y-9=0$",
      "$2x-y-1=0$",
      "$3x-y-1=0$",
      "$x-3y+1=0$",
      "$3x+y-9=0$"
    ],
    "answer": "③",
    "solution": "두 직선까지의 거리가 같으므로 $\\dfrac{|2x+y-5|}{\\sqrt{2^2+1^2}}=\\dfrac{|x-2y+4|}{\\sqrt{1^2+(-2)^2}}$, 즉 $|2x+y-5|=|x-2y+4|$이다. (i) $2x+y-5=x-2y+4 \\implies x+3y-9=0$ (기울기 $-\\dfrac{1}{3}$) (ii) $2x+y-5=-(x-2y+4) \\implies 3x-y-1=0$ (기울기 $3$) 기울기가 양수인 직선은 $3x-y-1=0$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 직선 2x+y-5=0, x-2y+4=0이 이루는 각의 이등분선을 나타낸 좌표평면 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 상등 식에서 두 이등분선을 구하고 기울기 부호로 택일하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "각의 이등분선 위의 임의의 점에서 두 직선까지의 거리가 같음을 이용해 두 직선을 구한다.",
    "decisiveStep": "$|2x+y-5|=|x-2y+4|$에서 기울기가 양수인 $3x-y-1=0$을 선택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "두 직선이 이루는 각의 이등분선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ANGLE_BISECTOR_POS_SLOPE",
      "templateKey": "TPL_H1_EQUAL_NORM_PM_BISECTOR",
      "why": "high1.json(2015 수학(상) 점과 직선 사이의 거리) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "두 직선까지의 거리가 같으므로"
          }
        ],
        "goal": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 양수인 직선"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "|2x+y-5|=|x-2y+4|",
            "evidenceType": "IMPLIED",
            "justification": "등거리 자취 절댓값 방정식"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "기울기 $3$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.0,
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
      "좌표 설정을 이용한 선분 제곱합의 최소"
    ],
    "content": "한 변의 길이가 $4$인 정삼각형 $ABC$의 변 $BC$ 위를 움직이는 점 $P$에 대하여 $\\overline{AP}^2+\\overline{CP}^2$의 최솟값은? [5.0점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "$B(0,0), C(4,0), A(2,2\\sqrt{3})$으로 놓고 $P(t,0)$ ($0\\le t\\le 4$)라 하자. $\\overline{AP}^2+\\overline{CP}^2=(t-2)^2+(2\\sqrt{3})^2+(t-4)^2=2t^2-12t+32=2(t-3)^2+14$이다. $0\\le t\\le 4$에서 $t=3$일 때 최솟값 $14$를 갖는다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "한 변의 길이가 4인 정삼각형 ABC와 변 BC 위 점 P에 대한 거리 제곱합 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표축 설정과 제한된 범위 내 이차식 완전제곱 최솟값을 결합한 문항이다.",
    "level": "중",
    "primaryMethod": "정삼각형을 좌표평면에 배치하고 동점 $P(t,0)$으로 두어 거리 제곱합의 이차함수 최솟값을 구한다.",
    "decisiveStep": "$2t^2-12t+32=2(t-3)^2+14$의 꼭짓점 $t=3\\in[0,4]$에서 최솟값 $14$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "좌표 설정을 이용한 선분 제곱합의 최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_EQUILATERAL_MOVING_P_MIN",
      "templateKey": "TPL_H1_COORD_PLACE_QUAD_MIN",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-05-EQUATION_FUNCTION_RELATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "(t-2)^2+(2\\sqrt{3})^2+(t-4)^2"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "최솟값 $14$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "2(t-3)^2+14",
            "evidenceType": "IMPLIED",
            "justification": "이차함수 꼭짓점 최솟값"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "0\\le t\\le 4"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.0,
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
      "좌표축에 접하는 원"
    ],
    "content": "원 $C: x^2+y^2+ax+by+c=0$이 다음 조건을 만족시킨다. \n (가) 원 $C$의 중심은 직선 $y=2x+4$ 위에 있다. \n (나) 원 $C$의 반지름의 길이는 $2$이다. \n (다) 원 $C$는 $x$축 또는 $y$축과 접한다. \n\n\n $a+b+c$의 최댓값과 최솟값을 각각 $M, m$이라 할 때, $M-m$의 값은? (단, $a, b, c$는 상수이다.) [5.0점]",
    "choices": [
      "$40$",
      "$45$",
      "$48$",
      "$52$",
      "$56$"
    ],
    "answer": "②",
    "solution": "중심을 $(h,k)$라 하면 $(x-h)^2+(y-k)^2=4$를 전개해 $a=-2h, b=-2k, c=h^2+k^2-4$이므로 $a+b+c=h^2+k^2-2h-2k-4$이다. (가), (나), (다)에 의해 $k=2h+4$이고 $|h|=2$ 또는 $|k|=2$이다. 가능한 중심 $(h,k)$와 $a+b+c$의 값은:\n\n\n* $h=2 \\implies (2,8)$: $4+64-4-16-4=44$\n* $h=-2 \\implies (-2,0)$: $4+0+4-0-4=4$\n* $k=2 \\implies (-1,2)$: $1+4+2-4-4=-1$\n* $k=-2 \\implies (-3,-2)$: $9+4+6+4-4=19$ 따라서 $M=44, m=-1$이므로 $M-m=45$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 위 중심과 축 접선 4개 경우를 빠짐없이 조사해 최댓값·최솟값을 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "중심 $(h,k)$에 대해 일반형 계수합을 표현한 뒤 축 접선 조건 $|h|=2$ 또는 $|k|=2$인 후보를 모두 대입한다.",
    "decisiveStep": "네 중심 후보 $(2,8), (-2,0), (-1,2), (-3,-2)$에서 $M=44, m=-1$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "좌표축에 접하는 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_AXIS_TANGENT_MAX_MIN",
      "templateKey": "TPL_H1_CENTER_ON_LINE_4CASES",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "solution",
            "quote": "(x-h)^2+(y-k)^2=4"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "a=-2h, b=-2k, c=h^2+k^2-4"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "|h|=2$ 또는 $|k|=2$",
            "evidenceType": "IMPLIED",
            "justification": "x축·y축 접선 4가지 중심 분류"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "m=-1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.0,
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
    "category": "평면좌표 > 삼각형의 넓이",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 넓이",
      "동점 조건과 삼각형 넓이의 범위"
    ],
    "content": "좌표평면에서 $-1\\lt a\\lt 1$인 실수 $a$에 대하여 세 점 $A, B, C$는 다음을 만족시킨다. \n (가) 점 $A(a,0)$이고 점 $B$는 직선 $x=1$ 위의 점이다. \n (나) 직선 $AB$의 기울기는 $2$이다. \n (다) 점 $C$는 직선 $3x-4y+12=0$ 위에 있고 제$2$사분면에 있는 점이다. \n\n\n 위의 조건을 만족시키는 임의의 점 $C$에 대하여 삼각형 $ABC$의 넓이가 항상 $\\dfrac{1}{2}$보다 크고 $\\dfrac{9}{4}$보다 작도록 하는 실수 $a$의 최댓값과 최솟값을 각각 $M, m$이라 할 때, $M+m=\\dfrac{q+\\sqrt{17}}{p}$이다. $p+q$의 값은? (단, $p, q$는 자연수이다.) [5.0점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "①",
    "solution": "직선 $AB$는 $y=2(x-a)$, 즉 $2x-y-2a=0$이고 $B(1,2-2a)$이므로 $\\overline{AB}=\\sqrt{5}(1-a)$이다. 제$2$사분면 위 선분 $3x-4y+12=0$의 양 끝점은 $(-4,0)$과 $(0,3)$이다. $-1<a<1$에서 두 끝점의 직선 $AB$까지의 거리는 각각 $\\dfrac{2a+8}{\\sqrt{5}}$와 $\\dfrac{2a+3}{\\sqrt{5}}$이므로 삼각형 $ABC$의 넓이는 열린구간 $\\left(\\dfrac{1}{2}(1-a)(2a+3),\\ (1-a)(a+4)\\right)$의 값을 갖는다. 따라서 $\\dfrac{1}{2}(1-a)(2a+3)\\ge \\dfrac{1}{2}$이고 $(1-a)(a+4)\\le \\dfrac{9}{4}$이어야 한다.\n\n\n1. $2a^2+a-2\\le 0$과 $-1<a<1$에서 $a\\le \\dfrac{-1+\\sqrt{17}}{4}$\n2. $4a^2+12a-7=(2a-1)(2a+7)\\ge 0$과 $-1<a<1$에서 $a\\ge \\dfrac{1}{2}$ 따라서 $M=\\dfrac{-1+\\sqrt{17}}{4}, m=\\dfrac{1}{2}$이므로 $M+m=\\dfrac{1+\\sqrt{17}}{4}$이고 $p+q=4+1=5$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "좌표평면 위 세 점 A(a,0), B(1, ...), C(...)로 이루어진 삼각형 ABC의 넓이 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선-선분 거리, 열린 끝점 등호 판정, 연립이차부등식을 결합한 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "제2사분면 열린 선분 위 동점 $C$에 대한 넓이의 양 극한값을 구해 연립이차부등식을 세운다.",
    "decisiveStep": "열린 끝점 $(-4,0), (0,3)$에서의 넓이 경계 부등식 $\\frac{1}{2}(1-a)(2a+3)\\ge \\frac{1}{2}, (1-a)(a+4)\\le \\frac{9}{4}$를 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 넓이",
      "l4": "동점 조건과 삼각형 넓이의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TRIANGLE_AREA_Q2_SEGMENT_PARAM",
      "templateKey": "TPL_H1_AB_FIXED_C_OPEN_SEG_BOUND",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-DISTANCE_ANGLE",
      "H15-SA-08-QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "직선 $AB$까지의 거리"
          }
        ],
        "goal": [
          {
            "term": "근의공식",
            "src": "solution",
            "quote": "\\dfrac{-1+\\sqrt{17}}{4}"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "(1-a)(a+4)\\le \\dfrac{9}{4}",
            "evidenceType": "IMPLIED",
            "justification": "넓이 상하한 연립이차부등식 풀이"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "열린구간"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6.0,
    "questionType": "서답형",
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
      "미정계수가 포함된 연립이차부등식의 해"
    ],
    "content": "[서술형1] 연립부등식 $\\begin{cases}(x+a)(x-5)\\lt 0\\\\ (x-a)(x-4)\\gt 0\\end{cases}$의 해가 $4\\lt x\\lt 5$일 때, 실수 $a$의 값의 최댓값과 최솟값의 합을 풀이 과정과 함께 상세하게 서술하시오. [6.0점]",
    "choices": [],
    "answer": "$-4$",
    "solution": "해가 $4<x<5$가 되려면 첫 번째 부등식의 해는 $-a<x<5$이고 $-a\\le 4$, 즉 $a\\ge -4$여야 한다. 두 번째 부등식 $(x-a)(x-4)>0$에서 $a>4$이면 $4<x<5$가 포함될 수 없고, $a=4$이면 $x\\neq 4$인 모든 실수가 되어 공통해에 $(-a,4)$가 추가되므로 불가능하다. 따라서 $a<4$이고 해는 $x<a$ 또는 $x>4$이다. 이때 $-a<x<5$와 $x<a$가 겹치는 해가 없어야 하므로 $a\\le -a$, 즉 $a\\le 0$이어야 한다. 그러므로 $-4\\le a\\le 0$이고 최댓값 $0$과 최솟값 $-4$의 합은 $-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차부등식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a$의 위치에 따른 3가지 경우 분류와 여분 해 제거 조건이 필요한 고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "연립부등식의 해가 $4<x<5$가 되도록 두 이차부등식의 경계 순서를 $a$의 부호·크기별로 분류한다.",
    "decisiveStep": "$a<4$임을 밝히고 불필요한 교집합 $-a<x<a$가 없기 위한 조건 $a\\le 0$과 $-a\\le 4$를 연립한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립이차부등식",
      "l4": "미정계수가 포함된 연립이차부등식의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARAM_SYSTEM_EXACT_INTERVAL",
      "templateKey": "TPL_H1_INNER_OUTER_NO_EXTRA_SOL",
      "why": "high1.json(2015 수학(상) 연립부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q18",
      "format": "서답형",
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
            "quote": "공통해"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "a>4$이면",
            "evidenceType": "IMPLIED",
            "justification": "경계 파라미터 대소 분류"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "a\\le 0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 무게중심",
      "좌표를 이용한 무게중심 거리 항등식"
    ],
    "content": "[서술형2] 삼각형 $ABC$의 무게중심을 $G$라 하면 $2(\\overline{CA}^2+\\overline{CB}^2)+a\\overline{AB}^2=b(\\overline{AG}^2+\\overline{BG}^2)$이 항상 성립한다. 양수 $a, b$에 대하여 $a+b$의 값을 풀이 과정과 함께 상세하게 서술하시오. (단, $a, b$는 실수이다.) [7.0점]",
    "choices": [],
    "answer": "$26$",
    "solution": "$A(-t,0), B(t,0), C(u,v)$로 놓으면 $G\\left(\\dfrac{u}{3},\\dfrac{v}{3}\\right)$이고 $\\overline{AB}^2=4t^2$이다. $\\overline{CA}^2+\\overline{CB}^2=(u+t)^2+v^2+(u-t)^2+v^2=2(u^2+v^2)+2t^2$이므로 $(\\text{좌변})=4(u^2+v^2)+(4+4a)t^2$이다. 또한 $\\overline{AG}^2+\\overline{BG}^2=\\left(\\dfrac{u}{3}+t\\right)^2+\\dfrac{v^2}{9}+\\left(\\dfrac{u}{3}-t\\right)^2+\\dfrac{v^2}{9}=\\dfrac{2}{9}(u^2+v^2)+2t^2$이므로 $(\\text{우변})=\\dfrac{2b}{9}(u^2+v^2)+2bt^2$이다. 모든 $u, v, t$에 대해 항등식이므로 $\\dfrac{2b}{9}=4 \\implies b=18$, $4+4a=2b=36 \\implies a=8$이다. 따라서 $a+b=8+18=26$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼각형 ABC와 무게중심 G에 대한 거리 제곱합 관계식 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q19"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 좌표 설정, 무게중심 계산, 다변수 계수비교를 요하는 서술형 증명·계산 문항이다.",
    "level": "상",
    "primaryMethod": "좌표축을 대칭적으로 잡아 세 꼭짓점과 무게중심의 좌표를 두고 항등식 계수비교를 수행한다.",
    "decisiveStep": "$A(-t,0), B(t,0), C(u,v)$에서 $u^2+v^2$과 $t^2$의 계수를 비교해 $b=18, a=8$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표를 이용한 무게중심 거리 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CENTROID_DIST_IDENTITY_COEFF",
      "templateKey": "TPL_H1_SYMMETRIC_AXIS_COEFF_COMP",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심을 $G$"
          }
        ],
        "goal": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "항등식"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "\\dfrac{2b}{9}=4",
            "evidenceType": "IMPLIED",
            "justification": "다변수 항등식 계수비교"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "4+4a=2b=36"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원과 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원과 직선의 위치 관계",
      "원의 둘레를 이등분하는 현과 지름"
    ],
    "content": "[서술형3] 직선 $y=x$ 위의 점 $P$에 대하여 점 $P$를 중심으로 하는 원 $C$가 다음 조건을 만족시킨다. \n (가) 이차함수 $y=x^2$의 그래프는 원 $C$와 서로 다른 두 점 $A, B$에서 만나고 원 $C$의 둘레를 이등분한다. \n (나) 선분 $AB$에 수직이고 원의 중심 $P$를 지나는 직선 $l$의 $y$절편은 $\\dfrac{3}{4}$이다. \n\n\n 원 $C$의 반지름의 길이가 $r$일 때, $64r^2$의 값을 풀이 과정과 함께 상세하게 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$15$",
    "solution": "두 교점을 $A(a,a^2), B(b,b^2)$ ($a\\neq b$)라 하자. 포물선이 원의 둘레를 이등분하므로 선분 $AB$는 원 $C$의 지름이고 중심 $P\\left(\\dfrac{a+b}{2},\\dfrac{a^2+b^2}{2}\\right)$는 직선 $y=x$ 위에 있으므로 $a+b=a^2+b^2$이다. 직선 $AB$의 기울기가 $\\dfrac{b^2-a^2}{b-a}=a+b$이므로 수직인 직선 $l$의 방정식은 $y-\\dfrac{a^2+b^2}{2}=-\\dfrac{1}{a+b}\\left(x-\\dfrac{a+b}{2}\\right)$ 이다. $x=0$을 대입한 $y$절편이 $\\dfrac{a^2+b^2}{2}+\\dfrac{1}{2}=\\dfrac{3}{4}$이므로 $a^2+b^2=\\dfrac{1}{2}$, 즉 $a+b=\\dfrac{1}{2}$이다. $a^2+b^2=(a+b)^2-2ab$에서 $\\dfrac{1}{2}=\\dfrac{1}{4}-2ab \\implies ab=-\\dfrac{1}{8}$이다. 지름의 제곱은 $\\overline{AB}^2=(a-b)^2+(a^2-b^2)^2=(a-b)^2{1+(a+b)^2}$이고, $(a-b)^2=(a+b)^2-4ab=\\dfrac{1}{4}+\\dfrac{1}{2}=\\dfrac{3}{4}$, $1+(a+b)^2=1+\\dfrac{1}{4}=\\dfrac{5}{4}$이므로 $\\overline{AB}^2=\\dfrac{3}{4}\\cdot\\dfrac{5}{4}=\\dfrac{15}{16}$이다. 따라서 $r^2=\\dfrac{\\overline{AB}^2}{4}=\\dfrac{15}{64}$이므로 $64r^2=15$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선 y=x 위 점 P를 중심으로 하는 원 C와 이차함수 y=x^2의 접점 관계를 나타낸 좌표평면 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기하 성질(둘레 이등분=지름), 수직 직선 절편, 대칭식 변형을 종합하는 7점 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "원 둘레 이등분 조건으로 $AB$가 지름임을 파악한 뒤 수직이등분선 $l$의 $y$절편과 대칭식으로 $AB^2$을 구한다.",
    "decisiveStep": "$a+b=a^2+b^2=\\frac{1}{2}$과 $ab=-\\frac{1}{8}$을 구해 $\\overline{AB}^2=(a-b)^2\\{1+(a+b)^2\\}=\\frac{15}{16}$을 도출한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "원의 둘레를 이등분하는 현과 지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARABOLA_BISECT_CIRCLE_RAD",
      "templateKey": "TPL_H1_DIAMETER_CHORD_PERP_BISECT",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-PARALLEL_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_금당고_1학기_기말_고1_유사_Q20",
      "format": "서답형",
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
            "term": "기울기",
            "src": "solution",
            "quote": "직선 $AB$의 기울기"
          }
        ],
        "method": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "a^2+b^2=(a+b)^2-2ab",
            "evidenceType": "IMPLIED",
            "justification": "교점 x좌표 합·곱 대칭식 계산"
          }
        ],
        "condition": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "반지름의 길이가 $r$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 배점이 미기재되어 표준 100점 배점으로 설정함"
  }
];
