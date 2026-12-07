window.examTitle = "24_매산고_1학기_기말_고1_유사";
window.examDisplayTitle = "24_매산고_1학기_기말_고1_유사";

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
      "연립일차부등식의 풀이"
    ],
    "content": "연립부등식 $\\begin{cases}x+4\\le 3x\\\\ 15-x\\gt x+5\\end{cases}$을 만족시키는 모든 정수 $x$의 개수는? [3.6점]",
    "choices": [
      "$7$",
      "$6$",
      "$5$",
      "$4$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "1. $x+4\\le 3x \\implies 4\\le 2x \\implies x\\ge 2$\n2. $15-x>x+5 \\implies 10>2x \\implies x<5$ 두 해의 공통 범위는 $2\\le x<5$이므로 이를 만족시키는 정수 $x$는 $2, 3, 4$의 $3$개이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차부등식을 풀어 공통 구간 내 정수를 세는 1단계 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 일차부등식을 각각 풀어 공통 구간의 정수 해를 센다.",
    "decisiveStep": "$2\\le x<5$에서 정수 $2, 3, 4$의 개수 $3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "연립일차부등식의 풀이"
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
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q01",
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
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수"
          }
        ],
        "method": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "공통 범위는 $2\\le x<5$",
            "evidenceType": "IMPLIED",
            "justification": "두 부등식 해의 공통범위 산출"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "2\\le x<5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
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
    "points": 3.7,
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
      "해가 주어진 이차부등식"
    ],
    "content": "이차부등식 $x^2+ax+b\\lt 0$의 해가 $-3\\lt x\\lt 5$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? [3.7점]",
    "choices": [
      "$-15$",
      "$-17$",
      "$-19$",
      "$-21$",
      "$-23$"
    ],
    "answer": "②",
    "solution": "이차부등식 $x^2+ax+b<0$의 해가 $-3<x<5$이므로 $x^2+ax+b=(x+3)(x-5)=x^2-2x-15$이다. 계수를 비교하면 $a=-2, b=-15$이므로 $a+b=-2+(-15)=-17$이다. 정답은 ②이다.",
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
    "difficultyReason": "해 구간의 두 경계를 근으로 하여 전개·계수비교하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "해 구간의 양 끝값 $-3, 5$를 두 근으로 하는 이차식을 세워 계수를 비교한다.",
    "decisiveStep": "$(x+3)(x-5)=x^2-2x-15$에서 $a=-2, b=-15$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "해가 주어진 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_INEQ_GIVEN_SOL_COEFF",
      "templateKey": "TPL_H1_BUILD_QUAD_FROM_INTERVAL",
      "why": "high1.json(2015 수학(상) 이차부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q02",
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
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면",
            "evidenceType": "NAMED",
            "justification": "전개식과 계수비교"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "(x+3)(x-5)"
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
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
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
    "content": "좌표평면 위의 두 점 $A(-2,4), B(3,1)$ 사이의 거리는? [3.8점]",
    "choices": [
      "$\\sqrt{26}$",
      "$\\sqrt{30}$",
      "$\\sqrt{34}$",
      "$\\sqrt{38}$",
      "$\\sqrt{42}$"
    ],
    "answer": "③",
    "solution": "두 점 사이의 거리 공식에 의해 $\\overline{AB}=\\sqrt{{3-(-2)}^2+(1-4)^2}=\\sqrt{5^2+(-3)^2}=\\sqrt{25+9}=\\sqrt{34}$이다. 정답은 ③이다.",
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
    "difficultyReason": "두 점 사이의 거리 공식에 좌표를 바로 대입하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "좌표평면 위의 두 점 사이의 거리 공식을 직접 적용한다.",
    "decisiveStep": "$\\sqrt{(3-(-2))^2+(1-4)^2}=\\sqrt{34}$를 계산한다.",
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
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q03",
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
            "term": "제곱합",
            "src": "solution",
            "quote": "25+9"
          }
        ],
        "method": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "\\sqrt{5^2+(-3)^2}",
            "evidenceType": "IMPLIED",
            "justification": "거리 공식 제곱합 제곱근"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "3-(-2)"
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
    "rpmPrimaryRecordId": "H1-RPM-053",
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
    "points": 3.9,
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
      "수직선 위 내분점과 외분점"
    ],
    "content": "수직선 위의 두 점 $A(-3), B(9)$에 대하여 선분 $AB$를 $3:1$로 내분하는 점을 $P(a)$, $3:1$로 외분하는 점을 $Q(b)$라 할 때, 상수 $a, b$에 대하여 $a+b$의 값은? [3.9점]",
    "choices": [
      "$19$",
      "$21$",
      "$23$",
      "$25$",
      "$27$"
    ],
    "answer": "②",
    "solution": "내분점 $P(a)$의 좌표는 $a=\\dfrac{3\\times 9+1\\times(-3)}{3+1}=\\dfrac{24}{4}=6$이다. 외분점 $Q(b)$의 좌표는 $b=\\dfrac{3\\times 9-1\\times(-3)}{3-1}=\\dfrac{30}{2}=15$이다. 따라서 $a+b=6+15=21$이다. 정답은 ②이다.",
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
    "difficultyReason": "내분점·외분점 공식을 순서대로 적용하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "수직선 위 선분의 내분점 공식과 외분점 공식을 각각 적용해 두 좌표를 더한다.",
    "decisiveStep": "$a=\\frac{27-3}{4}=6, b=\\frac{27+3}{2}=15$를 구해 합 $21$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "수직선 위 내분점과 외분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_1D_INTERNAL_EXTERNAL_SUM",
      "templateKey": "TPL_H1_RATIO_MN_INT_EXT_SUM",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "내분점 $P(a)$"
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
            "term": "외분",
            "src": "solution",
            "quote": "외분점 $Q(b)$",
            "evidenceType": "NAMED",
            "justification": "외분점 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "3\\times 9-1\\times(-3)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-055",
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
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선의 방정식",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 점을 지나는 직선의 방정식"
    ],
    "content": "좌표평면 위의 두 점 $(-2,5), (4,1)$을 지나는 직선의 $y$절편은? [4.0점]",
    "choices": [
      "$\\dfrac{8}{3}$",
      "$3$",
      "$\\dfrac{10}{3}$",
      "$\\dfrac{11}{3}$",
      "$4$"
    ],
    "answer": "④",
    "solution": "두 점을 지나는 직선의 기울기는 $\\dfrac{1-5}{4-(-2)}=\\dfrac{-4}{6}=-\\dfrac{2}{3}$이다. 점 $(4,1)$을 지나므로 직선의 방정식은 $y-1=-\\dfrac{2}{3}(x-4)$, 즉 $y=-\\dfrac{2}{3}x+\\dfrac{11}{3}$이다. 따라서 $y$절편은 $\\dfrac{11}{3}$이다. 정답은 ④이다.",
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
    "difficultyReason": "기울기 계산 후 표준형으로 정리해 $y$절편을 읽는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "두 점의 좌표로 기울기를 구한 뒤 한 점을 이용해 직선의 방정식을 세워 $y$절편을 읽는다.",
    "decisiveStep": "기울기 $-\\frac{2}{3}$와 점 $(4,1)$로 $y=-\\frac{2}{3}x+\\frac{11}{3}$을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 점을 지나는 직선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_TWO_POINTS_YINT",
      "templateKey": "TPL_H1_SLOPE_FROM_2PTS_YINT",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선의방정식",
            "src": "solution",
            "quote": "직선의 방정식"
          }
        ],
        "goal": [
          {
            "term": "절편",
            "src": "stem",
            "quote": "$y$절편"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "직선의 기울기는",
            "evidenceType": "NAMED",
            "justification": "두 점으로 기울기 산출"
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
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS",
    "rpmPrimaryRecordId": "H1-RPM-060",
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
    "points": 4.1,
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
      "직선의 평행과 수직 조건"
    ],
    "content": "직선 $(a-2)x+y-3=0$이 직선 $2x-y+1=0$과 수직이고, 직선 $3x+(b-1)y+2=0$과 평행할 때, 상수 $a, b$에 대하여 $ab$의 값은? [4.1점]",
    "choices": [
      "$\\dfrac{39}{2}$",
      "$19$",
      "$\\dfrac{37}{2}$",
      "$18$",
      "$\\dfrac{35}{2}$"
    ],
    "answer": "⑤",
    "solution": "직선 $(a-2)x+y-3=0$의 기울기는 $2-a$이고, 직선 $2x-y+1=0$의 기울기는 $2$이다. 수직 조건에 의해 $2(2-a)=-1 \\implies 2-a=-\\dfrac{1}{2} \\implies a=\\dfrac{5}{2}$이다. 또한 직선 $3x+(b-1)y+2=0$의 기울기 $-\\dfrac{3}{b-1}$이 $2-a=-\\dfrac{1}{2}$과 같아야 하므로 $b-1=6 \\implies b=7$이다. 따라서 $ab=\\dfrac{5}{2}\\times 7=\\dfrac{35}{2}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 위치 관계 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건과 평행 조건을 순차적으로 적용해 계수를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "직선의 수직 조건과 평행 조건을 차례로 적용해 두 미정계수 $a, b$를 구한다.",
    "decisiveStep": "$2(2-a)=-1$에서 $a=\\frac{5}{2}$, $-\\frac{3}{b-1}=-\\frac{1}{2}$에서 $b=7$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "직선의 평행과 수직 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_PERP_AND_PAR_PARAMS",
      "templateKey": "TPL_H1_SLOPE_PERP_THEN_PAR",
      "why": "high1.json(2015 수학(상) 두 직선의 위치 관계) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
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
            "term": "곱",
            "src": "solution",
            "quote": "\\dfrac{5}{2}\\times 7=\\dfrac{35}{2}"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는 $2-a$",
            "evidenceType": "IMPLIED",
            "justification": "기울기 비교 수직·평행 판정"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-\\dfrac{3}{b-1}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_MULTIPLE_POSITION",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "두 직선의 평행과 수직",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
      "지름의 양 끝점이 주어진 원과 좌표축의 교점"
    ],
    "content": "좌표평면 위의 두 점 $A(6,0), B(-2,6)$에 대하여 선분 $AB$를 지름으로 하는 원이 $x$축과 만나는 두 점 사이의 거리는? [4.3점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "원의 중심은 $AB$의 중점 $M\\left(\\dfrac{6-2}{2},\\dfrac{0+6}{2}\\right)=(2,3)$이고, 지름 $AB=\\sqrt{(6+2)^2+(0-6)^2}=10$이므로 반지름은 $5$이다. 원의 방정식 $(x-2)^2+(y-3)^2=25$에 $y=0$을 대입하면 $(x-2)^2=16$이므로 $x=-2$ 또는 $x=6$이다. 따라서 두 교점 $(-2,0), (6,0)$ 사이의 거리는 $6-(-2)=8$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선의 위치 관계 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심·반지름 도출 후 $x$축 절편 두 점 사이 거리를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "지름의 양 끝점으로 원의 방정식을 세운 뒤 $y=0$을 대입해 $x$축과의 교점 사이 거리를 구한다.",
    "decisiveStep": "중심 $(2,3)$, 반지름 $5$인 원에 $y=0$을 대입해 $x=-2, 6$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "지름의 양 끝점이 주어진 원과 좌표축의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_DIAMETER_X_AXIS_CHORD",
      "templateKey": "TPL_H1_MIDPOINT_RAD_THEN_Y0",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q07",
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
            "term": "거리",
            "src": "stem",
            "quote": "두 점 사이의 거리"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "AB$의 중점",
            "evidenceType": "IMPLIED",
            "justification": "지름 양 끝점 중점으로 중심 계산"
          }
        ],
        "condition": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "y=0$을 대입"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH",
    "rpmPrimaryRecordId": "H1-RPM-069",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
      "축 위 동점에 대한 거리 제곱합의 최소"
    ],
    "content": "두 점 $A(3,2), B(-5,6)$과 $x$축 위의 점 $P$에 대하여 $\\overline{AP}^2+\\overline{BP}^2$의 최솟값은? [4.4점]",
    "choices": [
      "$64$",
      "$66$",
      "$68$",
      "$70$",
      "$72$"
    ],
    "answer": "⑤",
    "solution": "점 $P(t,0)$이라 하면 $\\overline{AP}^2+\\overline{BP}^2=(t-3)^2+(0-2)^2+(t+5)^2+(0-6)^2=2t^2+4t+74=2(t+1)^2+72$이다. 따라서 $t=-1$일 때 최솟값은 $72$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표 변수 $t$로 식을 세우고 완전제곱식으로 최솟값을 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$x$축 위의 동점을 $(t,0)$으로 두고 거리 제곱의 합을 완전제곱식으로 변형해 최솟값을 구한다.",
    "decisiveStep": "$2t^2+4t+74=2(t+1)^2+72$에서 최솟값 $72$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "축 위 동점에 대한 거리 제곱합의 최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_AXIS_POINT_DIST_SQ_MIN",
      "templateKey": "TPL_H1_T_PARAM_COMPLETE_SQUARE",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "2t^2+4t+74"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "2(t+1)^2+72",
            "evidenceType": "IMPLIED",
            "justification": "이차식 완전제곱 변형"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "(t+5)^2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
    "templateKey": "TPL_DISTANCE_SQSUM_MIN",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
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
      "원 밖의 점에서 그은 두 접선의 기울기"
    ],
    "content": "좌표평면 위의 원 밖의 한 점 $P(3,2)$에서 원 $x^2+y^2=1$에 두 접선을 그었을 때, 두 접선의 기울기의 곱은? [4.5점]",
    "choices": [
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{8}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{7}{8}$"
    ],
    "answer": "①",
    "solution": "점 $P(3,2)$를 지나고 기울기가 $m$인 직선 $mx-y+2-3m=0$이 원 $x^2+y^2=1$에 접하려면 원점에서 직선까지의 거리가 반지름 $1$과 같아야 한다. $\\dfrac{|2-3m|}{\\sqrt{m^2+1}}=1 \\implies (2-3m)^2=m^2+1 \\implies 8m^2-12m+3=0$이다. 근과 계수의 관계에 의해 두 접선의 기울기의 곱은 $\\dfrac{3}{8}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 밖의 점 P(3,2)에서 원 x^2+y^2=1에 그은 두 접선을 나타낸 좌표평면 도형이 필요하다.",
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
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점-직선 거리 공식을 정리한 $m$의 이차방정식에 근과 계수의 관계를 결합하는 문항이다.",
    "level": "상",
    "primaryMethod": "원 밖의 점을 지나는 직선의 기울기 $m$에 대해 중심-직선 거리=반지름 조건으로 $m$의 이차방정식을 세운다.",
    "decisiveStep": "$8m^2-12m+3=0$에서 근과 계수의 관계로 두 기울기의 곱 $\\frac{3}{8}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "원 밖의 점에서 그은 두 접선의 기울기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_EXT_PT_TANGENT_SLOPE_PROD",
      "templateKey": "TPL_H1_DIST_EQ_R_QUAD_VIETA",
      "why": "high1.json(2015 수학(상) 원과 접선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_VIETAS_FORMULAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q09",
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
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "원점에서 직선까지의 거리"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계",
            "evidenceType": "NAMED",
            "justification": "기울기 이차방정식 근과 계수의 관계"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "8m^2-12m+3=0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_TWO_SLOPES",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "포물선의 대칭이동과 직선과의 교점"
    ],
    "content": "포물선 $y=-x^2+ax-9$를 $x$축에 대하여 대칭이동한 포물선이 직선 $y=x$와 적어도 한 점에서 만나도록 하는 양수 $a$의 최솟값은? [4.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$x$축에 대하여 대칭이동하면 $y$ 대신 $-y$를 대입하므로 $-y=-x^2+ax-9$, 즉 $y=x^2-ax+9$이다. 이 포물선이 직선 $y=x$와 만나려면 $x^2-ax+9=x$, 즉 $x^2-(a+1)x+9=0$의 판별식 $D\\ge 0$이어야 한다. $D=(a+1)^2-36\\ge 0$이고 $a>0$이므로 $a+1\\ge 6 \\implies a\\ge 5$이다. 따라서 양수 $a$의 최솟값은 $5$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭이동 부호 변환과 판별식 $D\\ge 0$을 순차 적용하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$x$축 대칭이동 후 직선 $y=x$와 연립한 이차방정식의 판별식 $D\\ge 0$ 조건을 푼다.",
    "decisiveStep": "$x^2-(a+1)x+9=0$에서 $(a+1)^2\\ge 36$과 양수 조건으로 $a\\ge 5$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "포물선의 대칭이동과 직선과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARABOLA_REFLECT_MEETS_LINE",
      "templateKey": "TPL_H1_X_REFLECT_DISCR_GE0",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D\\ge 0$",
            "evidenceType": "NAMED",
            "justification": "실근 존재 판별식 적용"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_GRAPH_REFLECTION",
    "templateKey": "TT_GRAPH_REFLECTION_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-076",
    "subUnit": "대칭이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선과 이차함수의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "직선과 이차함수의 위치 관계",
      "교점 선분의 내분점 조건"
    ],
    "content": "곡선 $y=x^2-4x$와 직선 $y=2x+k\\ (k\\gt 0)$이 두 점 $P, Q$에서 만난다. 선분 $PQ$를 $1:3$으로 내분하는 점이 $y$축 위에 있을 때, 상수 $k$의 값은? (단, 점 $P$의 $x$좌표는 점 $Q$의 $x$좌표보다 작다.) [4.7점]",
    "choices": [
      "$23$",
      "$25$",
      "$27$",
      "$29$",
      "$31$"
    ],
    "answer": "③",
    "solution": "두 교점의 $x$좌표는 방정식 $x^2-4x=2x+k$, 즉 $x^2-6x-k=0$의 두 근이므로 $x_P=3-\\sqrt{9+k},\\quad x_Q=3+\\sqrt{9+k}$이다. 선분 $PQ$를 $1:3$으로 내분하는 점이 $y$축 위에 있으므로 내분점의 $x$좌표가 $0$이다. $\\dfrac{3(3-\\sqrt{9+k})+1(3+\\sqrt{9+k})}{1+3}=0 \\implies 12-2\\sqrt{9+k}=0 \\implies \\sqrt{9+k}=6$ 따라서 $9+k=36$이므로 $k=27$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 이차함수의 위치 관계 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 방정식의 무리근 표현과 내분점 $x=0$ 조건을 결합한 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "연립이차방정식의 두 근을 근의 공식으로 표현한 뒤 $1:3$ 내분점의 $x$좌표가 $0$인 방정식을 푼다.",
    "decisiveStep": "$\\frac{3(3-\\sqrt{9+k})+(3+\\sqrt{9+k})}{4}=0$에서 $\\sqrt{9+k}=6$, 즉 $k=27$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선과 이차함수의 위치 관계",
      "l4": "교점 선분의 내분점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARABOLA_LINE_DIV_ON_AXIS",
      "templateKey": "TPL_H1_QUAD_ROOTS_INTERNAL_ZERO",
      "why": "high1.json(2015 수학(상) 직선의 방정식·평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_ROOTS_COEFFICIENTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "내분점의 $x$좌표"
          }
        ],
        "goal": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "두 교점의 $x$좌표"
          }
        ],
        "method": [
          {
            "term": "근의공식",
            "src": "solution",
            "quote": "3-\\sqrt{9+k}",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식 근의 공식으로 교점 표현"
          }
        ],
        "condition": [
          {
            "term": "순서",
            "src": "stem",
            "quote": "점 $P$의 $x$좌표는 점 $Q$의 $x$좌표보다 작다"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-055",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.8,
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
    "category": "평면좌표 > 삼각형의 넓이",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 넓이",
      "넓이가 같은 축 위 동점 찾기"
    ],
    "content": "좌표평면 위의 세 점 $A(4,4), B(1,2), C(2,0)$을 꼭짓점으로 하는 삼각형이 있다. $x$축 위의 서로 다른 두 점 $D_1, D_2$에 대하여 세 삼각형 $ABC, AD_1C, AD_2C$의 넓이가 모두 같을 때, 선분 $D_1D_2$의 길이는? [4.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "세 점 $A(4,4), B(1,2), C(2,0)$으로 이루어진 $\\triangle ABC$의 넓이는 $\\dfrac{1}{2}|(1-4)(0-4)-(2-4)(2-4)|=\\dfrac{1}{2}|12-4|=4$이다. $D(t,0)$이라 하면 $\\triangle ADC$의 넓이는 밑변 $CD=|t-2|$, 높이 $4$이므로 $\\dfrac{1}{2}|t-2|\\times 4=2|t-2|$이다. $2|t-2|=4 \\implies |t-2|=2 \\implies t=0$ 또는 $t=4$이다. 따라서 $D_1D_2=4-0=4$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 점 A(4,4), B(1,2), C(2,0)과 x축 위 두 점 D1, D2로 이루어진 삼각형 넓이 비교 도형이 필요하다.",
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
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사선 공식 넓이 계산 후 절댓값 방정식으로 두 점 사이의 거리를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "세 꼭짓점 좌표로 $\\triangle ABC$의 넓이를 구한 뒤 $x$축 위 점 $D(t,0)$에 대한 넓이 등식을 푼다.",
    "decisiveStep": "$\\triangle ABC=4$와 $\\triangle ADC=2|t-2|=4$에서 $t=0, 4$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 넓이",
      "l4": "넓이가 같은 축 위 동점 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_EQUAL_TRI_AREA_ON_AXIS",
      "templateKey": "TPL_H1_SHOELACE_THEN_ABS_T",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 모두 같을 때"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "선분 $D_1D_2$의 길이"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "2|t-2|=4",
            "evidenceType": "IMPLIED",
            "justification": "밑변 길이 절댓값 방정식"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "src": "solution",
            "quote": "t=0$ 또는 $t=4"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_TRIANGLE_AREA",
    "templateKey": "TPL_AREA_POINT",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.8,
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
      "양변에 절댓값이 있는 연립부등식"
    ],
    "content": "$x$에 대한 부등식 $|x-6|\\lt |x-2|\\lt |x-8|$의 해가 $a\\lt x\\lt b$일 때, 상수 $a, b$에 대하여 $ab$의 값은? [4.8점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "②",
    "solution": "1. $|x-6|<|x-2|$의 양변을 제곱하면 $(x-6)^2<(x-2)^2 \\implies -12x+36<-4x+4 \\implies 8x>32 \\implies x>4$이다.\n2. $|x-2|<|x-8|$의 양변을 제곱하면 $(x-2)^2<(x-8)^2 \\implies -4x+4<-16x+64 \\implies 12x<60 \\implies x<5$이다. 공통 범위는 $4<x<5$이므로 $a=4, b=5$이고 $ab=20$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 기호를 포함한 부등식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 연쇄 부등식을 양변 제곱 또는 수직선 거리로 푸는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "연립 절댓값 부등식을 두 개로 나누어 양변을 제곱한 뒤 공통 범위를 구한다.",
    "decisiveStep": "$|x-6|<|x-2|$에서 $x>4$, $|x-2|<|x-8|$에서 $x<5$를 얻어 $ab=20$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "양변에 절댓값이 있는 연립부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CHAIN_ABS_DIST_INEQ",
      "templateKey": "TPL_H1_SQUARE_BOTH_SIDES_CHAIN",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값부등식",
            "src": "stem",
            "quote": "부등식 $|x-6|\\lt |x-2|\\lt |x-8|$"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "ab=20"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "양변을 제곱하면",
            "evidenceType": "IMPLIED",
            "justification": "연쇄 부등식 분리 및 제곱 풀이"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "4<x<5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 직선의 방정식 활용",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "직선의 방정식 활용",
      "삼각형 넓이를 이등분하는 평행선"
    ],
    "content": "좌표평면 위의 세 점 $O(0,0), A(6,0), B(4,6)$을 꼭짓점으로 하는 삼각형 $OAB$의 넓이를 이등분하는 직선이 $y=x$와 평행할 때, 이 직선의 $y$절편은? [4.9점]",
    "choices": [
      "$6-2\\sqrt{6}$",
      "$2\\sqrt{6}-6$",
      "$\\sqrt{6}-6$",
      "$2\\sqrt{6}-3$",
      "$-3$"
    ],
    "answer": "②",
    "solution": "$\\triangle OAB$의 넓이는 $\\dfrac{1}{2}\\times 6\\times 6=18$이므로 이등분된 넓이는 $9$이다. 구하는 직선을 $y=x+c$라 하면 변 $OA$($y=0$)와 만나는 점 $(-c,0)$이 선분 $OA$ 위에 있어야 하므로 $-6<c<0$이다. 변 $AB$의 방정식은 $y=-3x+18$이므로 $y=x+c$와의 교점은 $x=\\dfrac{18-c}{4}, y=\\dfrac{18+3c}{4}=\\dfrac{3(6+c)}{4}$이다. 점 $A(6,0)$을 포함한 작은 삼각형의 넓이가 $\\dfrac{1}{2}(6+c)\\cdot\\dfrac{3(6+c)}{4}=\\dfrac{3(6+c)^2}{8}=9$이므로 $(6+c)^2=24$이다. $0<6+c<6$이므로 $6+c=2\\sqrt{6}$, 즉 $c=2\\sqrt{6}-6$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 점 O(0,0), A(6,0), B(4,6)의 삼각형 OAB 넓이를 이등분하며 y=x에 평행한 직선 도형이 필요하다.",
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
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선-변 교점 좌표 설정, 넓이 절반 방정식, 부호 범위 선택을 요하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "평행 직선 $y=x+c$가 두 변 $OA, AB$를 자를 때 생기는 삼각형의 넓이가 전체의 절반 $9$임을 세운다.",
    "decisiveStep": "교점 좌표를 $c$로 나타내 $\\frac{3(6+c)^2}{8}=9$와 $-6<c<0$에서 $c=2\\sqrt{6}-6$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식 활용",
      "l4": "삼각형 넓이를 이등분하는 평행선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TRI_AREA_BISECT_PAR_LINE",
      "templateKey": "TPL_H1_CUT_OA_AB_HALF_AREA",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "$y=x$와 평행할 때"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "작은 삼각형의 넓이"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "교점은",
            "evidenceType": "IMPLIED",
            "justification": "두 변과의 교점 좌표 산출"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "0<6+c<6"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_AREA_BISECTING_LINE",
    "templateKey": "TPL_AREA_BISECT_TRIANGLE",
    "rpmPrimaryRecordId": "H1-RPM-065",
    "subUnit": "방정식과 부등식의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
      "원 위의 점과 직선 사이 거리의 최대·최소"
    ],
    "content": "좌표평면 위의 점 $(3,1)$을 지나는 직선 중에서 원점과의 거리가 최대인 직선을 $l$이라 하자. 원 $(x+7)^2+(y-1)^2=64$ 위의 점 $P$와 직선 $l$ 사이의 거리의 최솟값을 $m$, 최댓값을 $M$이라 할 때, $mM$의 값은? [4.9점]",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$26$",
      "$28$"
    ],
    "answer": "④",
    "solution": "점 $H(3,1)$을 지나는 직선 중 원점 $O(0,0)$과의 거리가 최대인 직선 $l$은 $OH$에 수직인 직선이다. 직선 $OH$의 기울기가 $\\dfrac{1}{3}$이므로 $l$의 기울기는 $-3$이고, 방정식은 $y-1=-3(x-3)$, 즉 $3x+y-10=0$이다. 원의 중심 $C(-7,1)$에서 직선 $l$까지의 거리는 $d=\\dfrac{|3(-7)+1-10|}{\\sqrt{3^2+1^2}}=\\dfrac{30}{\\sqrt{10}}=3\\sqrt{10}$이고 반지름은 $r=8$이다. $d=3\\sqrt{10}>8$이므로 $m=3\\sqrt{10}-8, M=3\\sqrt{10}+8$이고 $mM=90-64=26$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "점 (3,1)을 지나고 원점과의 거리가 최대인 직선 l과 원 (x+7)^2+(y-1)^2=64 사이의 거리 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 최대 거리 직선의 기하적 성질과 원 위 점의 거리 최대·최소를 결합한 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "한 정점을 지나는 직선 중 원점과의 거리가 최대인 직선이 수직선임을 구하고 원 중심-직선 거리 $d\\pm r$을 곱한다.",
    "decisiveStep": "$l: 3x+y-10=0$과 중심 $C(-7,1)$ 사이 거리 $d=3\\sqrt{10}$에서 $mM=d^2-r^2=26$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "원 위의 점과 직선 사이 거리의 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MAX_ORIGIN_DIST_LINE_CIRCLE",
      "templateKey": "TPL_H1_PERP_OH_THEN_D2_MINUS_R2",
      "why": "high1.json(2015 수학(상) 원과 직선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_PERPENDICULAR_SLOPE",
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "중심 $C(-7,1)$에서 직선 $l$까지의 거리"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$"
          }
        ],
        "method": [
          {
            "term": "합차공식",
            "src": "solution",
            "quote": "mM=90-64=26",
            "evidenceType": "IMPLIED",
            "justification": "(d-r)(d+r)=d^2-r^2 합차 전개"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "d=3\\sqrt{10}>8"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_POINT_LINE_DISTANCE",
    "subUnit": "원과 직선·원의 교점",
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
    "questionType": "단답형",
    "layoutTag": "essay",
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
      "직선의 평행이동"
    ],
    "content": "직선 $3x-y+2=0$을 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $k$만큼 평행이동한 직선의 방정식이 $3x-y+11=0$이다. 상수 $k$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$3$",
    "solution": "$x$ 대신 $x+2$, $y$ 대신 $y-k$를 대입하면 $3(x+2)-(y-k)+2=0$, 즉 $3x-y+k+8=0$이다. 이 직선이 $3x-y+11=0$과 같으므로 $k+8=11 \\implies k=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 부호 반전 대입 후 상수항 비교로 $k$를 구하는 기본 단답형이다.",
    "level": "중",
    "primaryMethod": "도형의 평행이동 대입 규칙에 따라 $x\\to x+2, y\\to y-k$를 대입해 상수항을 비교한다.",
    "decisiveStep": "$3(x+2)-(y-k)+2=3x-y+k+8$에서 $k+8=11$, 즉 $k=3$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "직선의 평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_TRANSLATION_PARAM",
      "templateKey": "TPL_H1_SUBST_SHIFT_MATCH_CONST",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q16",
      "format": "단답형",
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
            "term": "계수비교",
            "src": "solution",
            "quote": "k+8=11"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "y-k$를 대입하면",
            "evidenceType": "NAMED",
            "justification": "도형의 평행이동 치환 대입"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "x+2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_LINE_TRANSLATION",
    "templateKey": "TT_LINE_TRANSLATION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-074",
    "subUnit": "평행이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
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
      "축과 직선에 동시에 접하는 원"
    ],
    "content": "좌표평면 위의 점 $(a,b)$를 중심으로 하는 원이 $y$축과 직선 $y=x$에 동시에 접할 때, $\\dfrac{b}{a}$의 값을 모두 구하시오. (단, $a\\neq 0$) [5점]",
    "choices": [],
    "answer": "$1+\\sqrt{2}$, $1-\\sqrt{2}$",
    "solution": "$y$축에 접하므로 반지름은 $|a|$이고, 직선 $x-y=0$에 접하므로 반지름은 $\\dfrac{|a-b|}{\\sqrt{2}}$이다. $|a|=\\dfrac{|a-b|}{\\sqrt{2}}$의 양변을 제곱하면 $2a^2=(a-b)^2 \\implies b^2-2ab-a^2=0$이다. $t=\\dfrac{b}{a}$라 두고 양변을 $a^2$으로 나누면 $t^2-2t-1=0$이므로 $t=1\\pm\\sqrt{2}$이다. 따라서 구하는 값은 $1+\\sqrt{2}, 1-\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선의 방정식 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선 조건의 반지름 등식을 동차 이차방정식으로 바꾸어 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "$y$축 접선 반지름 $|a|$와 $y=x$ 접선 거리가 같다는 등식을 제곱해 $\\frac{b}{a}$의 이차방정식을 푼다.",
    "decisiveStep": "$2a^2=(a-b)^2$을 $t=\\frac{b}{a}$의 식 $t^2-2t-1=0$으로 정리해 $1\\pm\\sqrt{2}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "축과 직선에 동시에 접하는 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_AXIS_AND_YX_TANGENT",
      "templateKey": "TPL_H1_RADIUS_RATIO_QUAD_SOLVE",
      "why": "high1.json(2015 수학(상) 원과 접선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q17",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름은 $|a|$"
          }
        ],
        "goal": [
          {
            "term": "근의공식",
            "src": "solution",
            "quote": "1\\pm\\sqrt{2}"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=\\dfrac{b}{a}$라 두고",
            "evidenceType": "IMPLIED",
            "justification": "동차식 비율 치환"
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "|a|=\\dfrac{|a-b|}{\\sqrt{2}}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-071",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "원의 대칭이동과 두 원의 외접"
    ],
    "content": "중심이 제$1$사분면에 있고 반지름의 길이가 $3$인 원 $C$에 대하여 $C$를 $x$축에 대하여 대칭이동한 원을 $C_1$, 직선 $y=x$에 대하여 대칭이동한 원을 $C_2$라 하자. 원 $C$가 $C_1, C_2$와 각각 한 점에서 만날 때, 원 $C$의 방정식을 구하시오. [6점]",
    "choices": [],
    "answer": "$(x-3-3\\sqrt{2})^2+(y-3)^2=9$",
    "solution": "원 $C$의 중심을 $(a,b)$ ($a>0, b>0$)라 하면 $C_1$의 중심은 $(a,-b)$, $C_2$의 중심은 $(b,a)$이다. $C$가 $C_1$과 외접하므로 중심 거리는 $2b=6 \\implies b=3$이다. $C$가 $C_2$와 외접하므로 $\\sqrt{(a-b)^2+(b-a)^2}=6 \\implies \\sqrt{2}|a-3|=6 \\implies |a-3|=3\\sqrt{2}$이다. $a>0$이므로 $a=3+3\\sqrt{2}$이다. 따라서 원 $C$의 방정식은 $(x-3-3\\sqrt{2})^2+(y-3)^2=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭이동 중심 변환과 두 원 외접 조건, 사분면 부호 필터를 결합한 문항이다.",
    "level": "상",
    "primaryMethod": "대칭이동된 두 원의 중심과 원래 중심 사이의 거리가 각각 $2r=6$임을 연립해 중심 좌표를 구한다.",
    "decisiveStep": "$2b=6$에서 $b=3$, $\\sqrt{2}|a-3|=6$과 $a>0$에서 $a=3+3\\sqrt{2}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "원의 대칭이동과 두 원의 외접"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_REFLECT_TANGENT_EQ",
      "templateKey": "TPL_H1_Q1_CIRCLE_X_AND_YX_EXT_TANGENT",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_POSITION_RELATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q18",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동한 원"
          }
        ],
        "goal": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $C$의 방정식"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "중심 거리는 $2b=6",
            "evidenceType": "IMPLIED",
            "justification": "두 원 외접 중심거리 조건"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "solution",
            "quote": "a>0$이므로"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_CIRCLE_REFLECTION",
    "templateKey": "TT_CIRCLE_REFLECTION_CENTER_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-076",
    "subUnit": "대칭이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "원의 평행이동과 지나는 두 점"
    ],
    "content": "방정식 $x^2+y^2-4x+2y-8=0$이 나타내는 도형을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하였더니 두 점 $(1,0)$과 $(0,1)$을 지난다. 양수 $a, b$의 값과 평행이동한 도형의 방정식을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$a=1$, $b=4$, $(x-3)^2+(y-3)^2=13$",
    "solution": "주어진 식을 정리하면 $(x-2)^2+(y+1)^2=13$이므로 중심은 $(2,-1)$, 반지름의 제곱은 $13$이다. 평행이동한 원의 중심을 $(h,k)=(2+a,-1+b)$라 하면 방정식은 $(x-h)^2+(y-k)^2=13$이다. 두 점 $(1,0), (0,1)$을 대입하면 $(1-h)^2+k^2=13$이고 $h^2+(1-k)^2=13$이다. 두 식을 빼면 $-2h+2k=0 \\implies h=k$이다. $(1-h)^2+h^2=13 \\implies 2h^2-2h-12=0 \\implies (h-3)(h+2)=0$이므로 $h=3$ 또는 $h=-2$이다. $h=3$이면 $a=1, b=4$로 모두 양수이고, $h=-2$이면 $a=-4$로 양수가 아니다. 따라서 $a=1, b=4$이고 평행이동한 원의 방정식은 $(x-3)^2+(y-3)^2=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 변환, 두 점 대입 연립방정식, 양수 조건 판별까지 포함한 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "평행이동 후 중심 $(h,k)$에 두 점 대입 식을 세워 차로 $h=k$를 구한 뒤 양수 이동량을 택한다.",
    "decisiveStep": "$(1-h)^2+h^2=13$에서 $h=3$을 택해 $a=1, b=4$와 원 $(x-3)^2+(y-3)^2=13$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "원의 평행이동과 지나는 두 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_TRANSLATE_TWO_PTS",
      "templateKey": "TPL_H1_CENTER_HK_SYMM_PTS",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q19",
      "format": "서답형",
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
            "term": "표준형",
            "src": "solution",
            "quote": "(x-2)^2+(y+1)^2=13"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "두 식을 빼면",
            "evidenceType": "IMPLIED",
            "justification": "두 원 방정식 연립 감산"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a, b$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_CIRCLE_TRANSLATION",
    "templateKey": "TT_CIRCLE_TRANSLATION_CENTER",
    "rpmPrimaryRecordId": "H1-RPM-075",
    "subUnit": "평행이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 삼각형의 중선정리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 중선정리",
      "중선정리 증명과 자취의 넓이"
    ],
    "content": "두 정점 $A, B$와 움직이는 점 $P$가 있다. 아래 물음에 답하시오. \n (1) 선분 $AB$의 중점을 $M$이라 할 때, $\\overline{AP}^2+\\overline{BP}^2=2(\\overline{PM}^2+\\overline{AM}^2)$임을 보이시오. [6.0점] \n\n\n (2) $\\overline{AB}=10$, $\\overline{PA}^2+\\overline{PB}^2=122$를 만족시킬 때, 점 $P$의 자취가 둘러싸는 영역의 넓이를 구하는 과정을 서술하시오. [4.0점]",
    "choices": [],
    "answer": "(1) 증명, (2) $36\\pi$",
    "solution": "(1) $M$을 원점으로 두고 직선 $AB$를 $x$축으로 잡으면 $A(-c,0), B(c,0)$ ($c=\\overline{AM}$), $P(x,y)$로 놓을 수 있다. $\\overline{AP}^2+\\overline{BP}^2=(x+c)^2+y^2+(x-c)^2+y^2=2(x^2+y^2+c^2)=2(\\overline{PM}^2+\\overline{AM}^2)$이 성립한다. (2) $\\overline{AB}=10$이므로 $\\overline{AM}=5$이다. (1)의 중선정리에 의해 $122=2(\\overline{PM}^2+5^2) \\implies 61=\\overline{PM}^2+25 \\implies \\overline{PM}^2=36$이다. 따라서 점 $P$는 중심이 $M$이고 반지름이 $6$인 원 위를 움직이므로 도형의 넓이는 $\\pi\\times 6^2=36\\pi$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 정점 A, B와 직선 AB 밖의 점 P, 중점 M에 대한 중선정리 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표 설정을 통한 중선정리 증명과 자취 원의 넓이 도출을 잇는 2단계 서술형이다.",
    "level": "상",
    "primaryMethod": "중점 $M$을 원점으로 좌표를 잡아 파푸스 중선정리를 증명하고 이를 거리 합 자취의 원 넓이에 적용한다.",
    "decisiveStep": "$122=2(\\overline{PM}^2+25)$에서 $\\overline{PM}=6$인 원의 넓이 $36\\pi$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 중선정리",
      "l4": "중선정리 증명과 자취의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PAPPUS_MEDIAN_PROOF_LOCUS",
      "templateKey": "TPL_H1_MIDPOINT_ORIGIN_PROOF_CIRCLE",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산고_1학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "중점을 $M$"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "도형의 넓이"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "A(-c,0), B(c,0)",
            "evidenceType": "IMPLIED",
            "justification": "중점 원점 대칭 좌표 설정"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름이 $6$인 원"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_MIDPOINT",
    "templateKey": "TPL_MIDPOINT_DISTANCE_RELATION",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  }
];
