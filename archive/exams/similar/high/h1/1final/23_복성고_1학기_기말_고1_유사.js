/* 2023학년도 복성고 고1 1학기 기말고사 유사시험지 */
window.examTitle = "23_복성고_1학기_기말_고1_유사";
window.examDisplayTitle = "23_복성고_1학기_기말_고1_유사";
window.examMeta = {
  "stem": "23_복성고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/23_복성고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-12-04"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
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
      "삼차방정식의 한 근이 주어진 경우"
    ],
    "content": "삼차방정식 $x^3-3x^2-5x+a=0$이 서로 다른 세 실근 $-1, \\alpha, \\beta$를 가질 때, $a+\\alpha+\\beta$의 값은? [3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$x=-1$이 방정식의 근이므로 대입하면 $(-1)^3-3(-1)^2-5(-1)+a=0 \\implies 1+a=0 \\implies a=-1$이다. $x^3-3x^2-5x-1=(x+1)(x^2-4x-1)=0$이므로 나머지 두 근 $\\alpha, \\beta$는 $x^2-4x-1=0$의 두 근이다. 근과 계수의 관계에 의하여 $\\alpha+\\beta=4$이므로 $a+\\alpha+\\beta=-1+4=3$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식과 사차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근 대입, 인수분해, 근과 계수의 관계를 차례로 적용하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 한 근 $-1$을 대입해 상수 $a$를 구하고 조립제법으로 얻은 이차방정식에서 근과 계수의 관계로 두 근의 합을 구한다.",
    "decisiveStep": "$x^3-3x^2-5x-1=(x+1)(x^2-4x-1)$로 인수분해해 $\\alpha+\\beta=4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식의 한 근이 주어진 경우"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_GIVEN_ROOT_SUM",
      "templateKey": "TPL_H1_CUBIC_FACTOR_VIETA",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-06-ROOT_COEFFICIENT_RELATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계"
          }
        ],
        "goal": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-3x^2-5x+a=0$"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x+1)(x^2-4x-1)=0",
            "evidenceType": "IMPLIED",
            "justification": "알려진 일차인수로 삼차식 분해"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a=-1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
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
      "절댓값 부등식의 정수해 개수"
    ],
    "content": "부등식 $|x-2|\\lt5$를 만족시키는 모든 정수 $x$의 값의 개수는? [3점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$|x-2|\\lt5$에서 $-5\\lt x-2\\lt5$이므로 $-3\\lt x\\lt7$이다. 이를 만족시키는 정수 $x$는 $-2,-1,0,1,2,3,4,5,6$으로 총 $9$개이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 기호를 포함한 일차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 기본 성질을 바로 적용해 정수 개수를 세는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "절댓값 부등식 $|x-2|\\lt5$를 연립부등식 $-5\\lt x-2\\lt5$로 바꾸어 정수해를 센다.",
    "decisiveStep": "$-3\\lt x\\lt7$에서 정수 $9$개를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 일차부등식",
      "l4": "절댓값 부등식의 정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABS_INEQ_INT_COUNT",
      "templateKey": "TPL_H1_ABS_LT_INT_ENUM",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값부등식",
            "src": "stem",
            "quote": "부등식 $|x-2|\\lt5$"
          }
        ],
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
          }
        ],
        "method": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "-3\\lt x\\lt7",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 기호 해제로 개구간 도출"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-5\\lt x-2\\lt5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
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
    "content": "두 점 $A(5,-2)$, $B(-7,3)$ 사이의 거리는? [3점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "③",
    "solution": "두 점 사이의 거리 공식에 의하여 $\\overline{AB}=\\sqrt{(-7-5)^2+(3-(-2))^2}=\\sqrt{(-12)^2+5^2}=\\sqrt{169}=13$이다. 따라서 정답은 ③이다.",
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
    "primaryMethod": "좌표평면 위의 두 점 사이의 거리 공식에 좌표를 직접 대입해 계산한다.",
    "decisiveStep": "$\\sqrt{(-12)^2+5^2}=13$을 구한다.",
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
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q03",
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
            "quote": "(-12)^2+5^2"
          }
        ],
        "method": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "\\sqrt{(-12)^2+5^2}",
            "evidenceType": "IMPLIED",
            "justification": "피타고라스 거리 공식 적용"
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
    "rpmPrimaryRecordId": "H1-RPM-053"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3,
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
      "x축의 양의 방향과 이루는 각이 주어진 직선"
    ],
    "content": "점 $(1,3)$을 지나고, $x$축의 양의 방향과 $45^\\circ$의 각을 이루는 직선이 점 $(6,a)$를 지날 때, $a$의 값으로 옳은 것은? [3점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$x$축의 양의 방향과 $45^\\circ$의 각을 이루는 직선의 기울기는 $\\tan 45^\\circ=1$이다. 두 점 $(1,3)$, $(6,a)$를 지나는 직선의 기울기가 $1$이므로 $\\dfrac{a-3}{6-1}=1 \\implies a-3=5 \\implies a=8$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "$\\tan 45^\\circ=1$을 기울기로 사용해 두 점 기울기 식을 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x$축의 양의 방향과 이루는 각 $45^\\circ$로부터 기울기 $1$을 구하고 두 점의 기울기 식과 같게 둔다.",
    "decisiveStep": "$\\dfrac{a-3}{6-1}=1$에서 $a=8$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "x축의 양의 방향과 이루는 각이 주어진 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_ANGLE_POINT",
      "templateKey": "TPL_H1_TAN_SLOPE_TWO_PTS",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "직선의 기울기는 $\\tan 45^\\circ=1$"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "a$의 값"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "\\dfrac{a-3}{6-1}=1",
            "evidenceType": "IMPLIED",
            "justification": "두 점을 지나는 직선의 기울기 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a-3=5"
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
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 두 직선의 평행과 수직",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 평행과 수직",
      "수직인 직선의 방정식"
    ],
    "content": "직선 $y=-\\dfrac{1}{3}x$와 수직이고 점 $(2,5)$를 지나는 직선의 방정식으로 옳은 것은? [3점]",
    "choices": [
      "$y=-3x+11$",
      "$y=-3x+1$",
      "$y=3x-1$",
      "$y=3x-5$",
      "$y=3x+1$"
    ],
    "answer": "③",
    "solution": "직선 $y=-\\dfrac{1}{3}x$에 수직인 직선의 기울기를 $m$이라 하면 $-\\dfrac{1}{3}m=-1$이므로 $m=3$이다. 기울기가 $3$이고 점 $(2,5)$를 지나는 직선의 방정식은 $y-5=3(x-2)$, 즉 $y=3x-1$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 평행과 수직 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건으로 기울기를 구해 한 점을 대입하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "수직 조건 $m_1m_2=-1$로 기울기 $3$을 구한 뒤 점 $(2,5)$를 지나는 직선의 방정식을 세운다.",
    "decisiveStep": "$m=3$과 점 $(2,5)$로 $y=3x-1$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "수직인 직선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERP_LINE_THROUGH_PT",
      "templateKey": "TPL_H1_PERP_SLOPE_PT_EQ",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "수직인 직선의 기울기를 $m$"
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
            "term": "대입",
            "src": "solution",
            "quote": "y-5=3(x-2)",
            "evidenceType": "IMPLIED",
            "justification": "기울기와 한 점을 이용한 직선의 방정식 작성"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-\\dfrac{1}{3}m=-1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_PERPENDICULAR"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3,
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
      "점의 평행이동과 역추적"
    ],
    "content": "점 $(x,y)$를 점 $(x+4,y-b)$로 이동시키는 평행이동에 의하여 점 $(2,-3)$이 점 $(a,5)$로 옮겨질 때, 이 평행이동에 의하여 점 $(a,b)$로 옮겨지는 점의 좌표로 옳은 것은? [3점]",
    "choices": [
      "$(2,-16)$",
      "$(10,-16)$",
      "$(2,0)$",
      "$(-2,-16)$",
      "$(10,0)$"
    ],
    "answer": "①",
    "solution": "점 $(2,-3)$이 평행이동에 의해 $(2+4,-3-b)=(6,-3-b)$로 옮겨지므로 $a=6$, $-3-b=5$에서 $b=-8$이다. 즉 $(a,b)=(6,-8)$이고 평행이동은 $(x,y)\\to(x+4,y+8)$이다. 점 $(u,v)$가 $(6,-8)$로 옮겨진다고 하면 $u+4=6, v+8=-8$이므로 $u=2, v=-16$이다. 따라서 구하는 점의 좌표는 $(2,-16)$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "이동 방향 미지수를 구한 뒤 이동 전 점의 좌표를 역산해야 하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동 식에서 $a, b$를 먼저 확정한 뒤 점 $(a,b)$로 옮겨지는 이동 전 좌표를 역산한다.",
    "decisiveStep": "$a=6, b=-8$을 구하고 $(u+4, v+8)=(6,-8)$에서 $(2,-16)$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "점의 평행이동과 역추적"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POINT_TRANSLATION_REVERSE",
      "templateKey": "TPL_H1_TRANS_FIND_PARAM_REV",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동에 의하여"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "a=6"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "u+4=6, v+8=-8",
            "evidenceType": "IMPLIED",
            "justification": "이동 후 좌표에 역으로 평행이동식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-3-b=5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_POINT_TRANSLATION",
    "templateKey": "TT_POINT_TRANSLATION_COORD"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "해를 갖기 위한 미정계수의 조건"
    ],
    "content": "연립부등식 $4x+a\\le3x-2\\le6x+10$이 해를 갖도록 하는 실수 $a$의 최댓값은? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$4x+a\\le3x-2$에서 $x\\le-a-2$이고, $3x-2\\le6x+10$에서 $-12\\le3x$, 즉 $x\\ge-4$이다. 연립부등식이 해를 가지려면 $-4\\le-a-2$이어야 하므로 $a\\le2$이다. 따라서 실수 $a$의 최댓값은 $2$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립일차부등식을 풀어 두 경계값의 대소 관계로 미정계수 최댓값을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "$A\\le B\\le C$ 꼴을 두 일차부등식으로 분리한 뒤 공통 해가 존재할 경계 조건을 세운다.",
    "decisiveStep": "$-4\\le x\\le-a-2$가 공집합이 아니도록 $-4\\le-a-2$를 풀어 $a\\le2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해를 갖기 위한 미정계수의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CHAIN_INEQ_HAS_SOL",
      "templateKey": "TPL_H1_SYS_LINEAR_NONEMPTY",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $4x+a\\le3x-2\\le6x+10$"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은"
          }
        ],
        "method": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "x\\le-a-2$이고",
            "evidenceType": "IMPLIED",
            "justification": "두 부등식의 해 범위 도출 및 겹침 조건 적용"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-4\\le-a-2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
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
      "인수분해 가능한 연립이차방정식"
    ],
    "content": "연립방정식 $\\begin{cases} 9x^2-y^2=0\\\\ 15x^2-xy-y^2=12\\end{cases}$를 만족시키는 실수 $x,y$에 대하여 $x+2y$의 최댓값은? [4점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "$9x^2-y^2=(3x-y)(3x+y)=0$이므로 $y=3x$ 또는 $y=-3x$이다. (i) $y=3x$일 때: $15x^2-3x^2-9x^2=3x^2=12 \\implies x^2=4$이므로 $(x,y)=(2,6)$ 또는 $(-2,-6)$이다. 이때 $x+2y=\\pm14$이다. (ii) $y=-3x$일 때: $15x^2+3x^2-9x^2=9x^2=12 \\implies x^2=\\dfrac{4}{3}$이므로 $x+2y=x-6x=-5x=\\pm\\dfrac{10\\sqrt{3}}{3}$이다. $\\dfrac{10\\sqrt{3}}{3}\\lt14$이므로 $x+2y$의 최댓값은 $14$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "두 경우로 분기해 각각 실근을 구한 뒤 목적식 최댓값을 비교하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "인수분해되는 이차식 $9x^2-y^2=0$에서 두 일차식을 얻어 각각 두 번째 식에 대입한다.",
    "decisiveStep": "$y=3x$에서 $x+2y=14$, $y=-3x$에서 $\\dfrac{10\\sqrt{3}}{3}$을 구해 최댓값 $14$를 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "인수분해 가능한 연립이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_QUAD_FACTOR_MAX",
      "templateKey": "TPL_H1_HOMOG_ZERO_SUBST",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립이차방정식",
            "src": "stem",
            "quote": "연립방정식"
          }
        ],
        "goal": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "y=3x$일 때"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(3x-y)(3x+y)=0",
            "evidenceType": "IMPLIED",
            "justification": "동차 이차식을 두 일차식의 곱으로 분해"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
      "모든 실수에 대해 항상 성립하는 부등식"
    ],
    "content": "부등식 $(m-2)x^2-2(m-2)x+9\\gt0$이 모든 실수 $x$에 대하여 항상 성립할 때, 실수 $m$의 값의 범위는? [4점]",
    "choices": [
      "$2\\lt m\\lt11$",
      "$2\\le m\\lt11$",
      "$2\\lt m\\le11$",
      "$3\\le m\\lt11$",
      "$2\\le m\\le11$"
    ],
    "answer": "②",
    "solution": "(i) $m=2$일 때: $0\\cdot x^2-0\\cdot x+9=9\\gt0$이므로 모든 실수 $x$에 대하여 항상 성립한다. (ii) $m\\ne2$일 때: 이차부등식이 항상 성립하려면 $m-2\\gt0$이고 판별식 $D/4=(m-2)^2-9(m-2)\\lt0$이어야 한다. $(m-2)(m-11)\\lt0$에서 $2\\lt m\\lt11$이다. (i), (ii)에 의하여 실수 $m$의 값의 범위는 $2\\le m\\lt11$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "부등식 앞에 '이차' 조건이 없어 $m=2$인 경우를 빠뜨리지 않고 포함해야 하는 함정 문항이다.",
    "level": "중",
    "primaryMethod": "최고차항 계수가 $0$인 경우($m=2$)와 $m\\ne2$인 경우를 나누고 아래로 볼록 및 $D\\lt0$ 조건을 적용한다.",
    "decisiveStep": "$m=2$ 성립 여부와 $(m-2)(m-11)\\lt0$을 결합해 $2\\le m\\lt11$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "모든 실수에 대해 항상 성립하는 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ALWAYS_POSITIVE_PARAM",
      "templateKey": "TPL_H1_LEAD_COEFF_ZERO_AND_DISC",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D/4=(m-2)^2-9(m-2)\\lt0$"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "m-2\\gt0"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "m=2$일 때",
            "evidenceType": "IMPLIED",
            "justification": "최고차항 계수가 0인 경우와 0이 아닌 경우 분리"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "2\\le m\\lt11"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_PARAMETER_IDENTITY"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "category": "평면좌표 > 선분의 내분점과 외분점",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분점과 외분점",
      "중점과 내분점을 이용한 선분의 길이"
    ],
    "content": "좌표평면 위의 두 점 $A,B$에 대하여 선분 $AB$의 중점의 좌표가 $(3,-2)$이고 선분 $AB$를 $3:1$로 내분하는 점의 좌표가 $(5,-5)$일 때, $\\overline{AB}$의 값은? [4점]",
    "choices": [
      "$2\\sqrt{13}$",
      "$6\\sqrt{3}$",
      "$3\\sqrt{13}$",
      "$12$",
      "$4\\sqrt{13}$"
    ],
    "answer": "⑤",
    "solution": "$A(x_1,y_1), B(x_2,y_2)$라 하면 중점이 $(3,-2)$이므로 $\\dfrac{x_1+x_2}{2}=3, \\dfrac{y_1+y_2}{2}=-2$, 즉 $x_1+x_2=6, y_1+y_2=-4$이다. $3:1$ 내분점이 $(5,-5)$이므로 $\\dfrac{x_1+3x_2}{4}=5, \\dfrac{y_1+3y_2}{4}=-5$, 즉 $x_1+3x_2=20, y_1+3y_2=-20$이다. 두 식을 빼면 $2x_2=14 \\implies x_2=7, x_1=-1$이고, $2y_2=-16 \\implies y_2=-8, y_1=4$이다. 따라서 $\\overline{AB}=\\sqrt{(7-(-1))^2+(-8-4)^2}=\\sqrt{8^2+(-12)^2}=\\sqrt{208}=4\\sqrt{13}$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "중점과 내분점 두 연립일차방정식을 풀어 좌표를 구한 뒤 거리 공식에 대입하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "중점 공식과 $3:1$ 내분점 공식을 연립해 두 점 $A, B$의 좌표를 구한 뒤 거리를 계산한다.",
    "decisiveStep": "$A(-1,4), B(7,-8)$을 구해 $\\overline{AB}=4\\sqrt{13}$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "중점과 내분점을 이용한 선분의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MIDPOINT_DIV_FIND_LEN",
      "templateKey": "TPL_H1_MID_INT_DIV_SYS",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$3:1$로 내분하는 점"
          }
        ],
        "goal": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "중점의 좌표"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\sqrt{(7-(-1))^2+(-8-4)^2}",
            "evidenceType": "IMPLIED",
            "justification": "구한 두 점 좌표에 거리 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "7-(-1)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_CONDITION_REVERSE"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 평행과 수직",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 평행과 수직",
      "세 직선이 삼각형을 이루지 않을 조건"
    ],
    "content": "세 직선 $x+y-4=0$, $ax+y+2=0$, $x-y-4=0$이 삼각형을 이루지 않도록 하는 모든 실수 $a$의 값의 합은? [4점]",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "②",
    "solution": "세 직선의 기울기는 각각 $-1, -a, 1$이다. (i) 두 직선이 평행한 경우: $-a=-1$에서 $a=1$, 또는 $-a=1$에서 $a=-1$이다. (ii) 세 직선이 한 점에서 만나는 경우: $x+y-4=0$과 $x-y-4=0$을 연립하면 교점은 $(4,0)$이다. 이 점이 $ax+y+2=0$ 위에 있어야 하므로 $4a+2=0 \\implies a=-\\dfrac{1}{2}$이다. 따라서 모든 $a$의 값의 합은 $1+(-1)+\\left(-\\dfrac{1}{2}\\right)=-\\dfrac{1}{2}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 평행과 수직 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 조건 2가지와 세 직선의 공점 조건 1가지를 모두 빠짐없이 찾아야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "세 직선이 삼각형을 이루지 않을 조건을 평행(기울기 같음)과 한 점 교차(교점 대입)로 나누어 구한다.",
    "decisiveStep": "$a=1, -1$과 교점 $(4,0)$ 대입 결과 $a=-\\dfrac{1}{2}$을 모두 합한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "세 직선이 삼각형을 이루지 않을 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_THREE_LINES_NO_TRIANGLE",
      "templateKey": "TPL_H1_PAR_OR_CONCURRENT_SUM",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행",
            "src": "solution",
            "quote": "두 직선이 평행한 경우"
          }
        ],
        "goal": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "교점은 $(4,0)$"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "세 직선의 기울기는 각각 $-1, -a, 1$",
            "evidenceType": "IMPLIED",
            "justification": "기울기 비교로 평행 조건 판정"
          }
        ],
        "condition": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "4a+2=0"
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
    "rpmPrimaryRecordId": "H1-RPM-063"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식 > 원과 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원과 직선의 위치 관계",
      "동심원들과 직선의 교점 개수"
    ],
    "content": "좌표평면에 $20$개의 원 $x^2+y^2=R$ $(R=1,2,3,\\cdots,20)$이 있다. 이 $20$개의 원과 직선 $3x+4y-20=0$이 만나는 점의 개수로 옳은 것은? [4점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "원점 $(0,0)$에서 직선 $3x+4y-20=0$까지의 거리는 $d=\\dfrac{|-20|}{\\sqrt{3^2+4^2}}=\\dfrac{20}{5}=4$이다. 원 $x^2+y^2=R$의 반지름은 $\\sqrt{R}$이므로 $R\\lt16$이면 $\\sqrt{R}\\lt4$로 만나지 않고 ($0$개), $R=16$이면 $\\sqrt{R}=4$로 접하므로 교점이 $1$개이며, $R=17,18,19,20$이면 $\\sqrt{R}\\gt4$로 각각 서로 다른 두 점에서 만난다 ($4\\times2=8$개). 따라서 전체 교점의 개수는 $1+8=9$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선의 위치 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심-직선 거리 $d$와 반지름 $\\sqrt{R}$의 경계($R=16$)를 기준으로 교점 수를 분류해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "원점에서 직선까지의 거리 $d$를 구하고 각 원의 반지름 $\\sqrt{R}$과의 대소 비교로 교점 개수를 합산한다.",
    "decisiveStep": "$d=4$를 구해 $R=16$에서 $1$개, $R=17\\sim20$에서 각 $2$개씩 총 $9$개를 센다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "동심원들과 직선의 교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CONCENTRIC_CIRCLES_LINE_PTS",
      "templateKey": "TPL_H1_DIST_VS_SQRT_R_COUNT",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-DISTANCE_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|-20|}{\\sqrt{3^2+4^2}}"
          }
        ],
        "goal": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "교점이 $1$개이며"
          }
        ],
        "method": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름은 $\\sqrt{R}$",
            "evidenceType": "IMPLIED",
            "justification": "거리 $d$와 반지름 비교로 위치 관계 판정"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "R=17,18,19,20"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-068"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선",
      "원 위의 점에서의 접선과 좌표축이 이루는 넓이"
    ],
    "content": "원 $(x-2)^2+y^2=10$ 위의 점 $P(3,3)$에서의 접선과 $x$축 및 $y$축으로 둘러싸인 도형의 넓이로 옳은 것은? [4점]",
    "choices": [
      "$18$",
      "$20$",
      "$24$",
      "$28$",
      "$32$"
    ],
    "answer": "③",
    "solution": "원의 중심을 $C(2,0)$이라 하면 직선 $CP$의 기울기는 $\\dfrac{3-0}{3-2}=3$이다. 접선은 반지름 $CP$와 수직이므로 접선의 기울기는 $-\\dfrac{1}{3}$이다. 점 $P(3,3)$을 지나고 기울기가 $-\\dfrac{1}{3}$인 접선의 방정식은 $y-3=-\\dfrac{1}{3}(x-3)$, 즉 $y=-\\dfrac{1}{3}x+4$이다. 이 직선의 $x$절편은 $12$, $y$절편은 $4$이므로 구하는 도형의 넓이는 $\\dfrac{1}{2}\\times12\\times4=24$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 (x-2)^2+y^2=10 위 점 P(3,3)에서의 접선과 x축, y축으로 둘러싸인 삼각형 넓이 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q13"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q13"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 위 점에서의 접선 방정식을 구한 뒤 절편으로 직각삼각형 넓이를 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "중심과 접점을 잇는 반지름의 기울기에 수직인 기울기를 이용해 접선의 방정식을 세우고 좌표축 절편으로 삼각형 넓이를 구한다.",
    "decisiveStep": "접선 $y=-\\dfrac{1}{3}x+4$의 두 절편 $12, 4$로 넓이 $24$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "원 위의 점에서의 접선과 좌표축이 이루는 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TANGENT_AXES_TRI_AREA",
      "templateKey": "TPL_H1_RADIAL_PERP_TANGENT_AREA",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "점 $P(3,3)$에서의 접선"
          }
        ],
        "goal": [
          {
            "term": "절편",
            "src": "solution",
            "quote": "x$절편은 $12$"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "접선의 기울기는 $-\\dfrac{1}{3}$",
            "evidenceType": "IMPLIED",
            "justification": "반지름과 접선의 수직 조건 이용"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "도형의 넓이"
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
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_복성고_1학기_기말_고1_유사/q13-solution.plan.json",
    "solutionImage": "assets/images/23_복성고_1학기_기말_고1_유사/q13-solution.svg",
    "solutionImageSize": "full"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "평행이동과 대칭이동을 합성한 직선"
    ],
    "content": "직선 $l:y=ax+4$를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $2$만큼 평행이동한 후, 직선 $y=x$에 대하여 대칭이동한 직선을 $l'$이라 하자. 두 직선 $l,l'$의 교점이 $y$축 위에 있을 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-\\dfrac{7}{6}$",
      "$-1$",
      "$-\\dfrac{6}{7}$",
      "$\\dfrac{6}{7}$",
      "$\\dfrac{7}{6}$"
    ],
    "answer": "③",
    "solution": "직선 $l:y=ax+4$를 $x$축 방향으로 $-3$, $y$축 방향으로 $2$만큼 평행이동하면 $y-2=a(x+3)+4 \\implies y=ax+3a+6$이다. 이를 직선 $y=x$에 대하여 대칭이동하면 $x=ay+3a+6$이다. $a=0$이면 $x=6$이 되어 $y=4$와의 교점 $(6,4)$가 $y$축 위에 있지 않으므로 $a\\ne0$이다. 따라서 $l':y=\\dfrac{1}{a}x-3-\\dfrac{6}{a}$이다. 두 직선의 교점이 $y$축($x=0$) 위에 있으므로 $y$절편이 같아야 한다. $-3-\\dfrac{6}{a}=4 \\implies -\\dfrac{6}{a}=7 \\implies a=-\\dfrac{6}{7}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 부호 처리와 $y=x$ 대칭이동, $y$축 위 교점 조건을 연속 적용해야 하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "평행이동과 직선 $y=x$ 대칭이동을 순차 적용해 $l'$의 방정식을 구한 뒤 $y$절편 일치 조건을 세운다.",
    "decisiveStep": "$-3-\\dfrac{6}{a}=4$에서 $a=-\\dfrac{6}{7}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "평행이동과 대칭이동을 합성한 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_TRANS_SYM_Y_INT",
      "templateKey": "TPL_H1_COMP_TRANS_Y_INTERCEPT",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "직선 $y=x$에 대하여 대칭이동"
          }
        ],
        "goal": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 직선 $l,l'$의 교점"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동한 후",
            "evidenceType": "NAMED",
            "justification": "도형의 평행이동 변환식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "y-2=a(x+3)+4"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_LINE"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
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
      "직사각형 접기와 겹친 부분의 넓이"
    ],
    "content": "가로와 세로의 길이가 각각 $6, a$인 직사각형 모양의 종이를 대각선을 따라 접었을 때 겹쳐진 부분의 넓이가 $\\dfrac{45}{8}$일 때, $a$의 값은? (단, $0\\lt a\\lt6$) [5점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "겹쳐진 삼각형은 이등변삼각형이므로 겹쳐진 부분의 밑변 길이를 $d$라 하면 접히고 남은 직각삼각형의 세 변은 $a, 6-d, d$이다. 피타고라스 정리에 의하여 $d^2=a^2+(6-d)^2 \\implies 12d=a^2+36 \\implies d=\\dfrac{a^2+36}{12}$이다. 겹쳐진 삼각형의 높이가 $a$이므로 넓이는 $\\dfrac{1}{2}ad=\\dfrac{45}{8}$, 즉 $ad=\\dfrac{45}{4}$이다. 대입하면 $a\\cdot\\dfrac{a^2+36}{12}=\\dfrac{45}{4} \\implies a^3+36a-135=0$이다. 인수분해하면 $(a-3)(a^2+3a+45)=0$이고 $a^2+3a+45\\gt0$이므로 실수해는 $a=3$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "가로 6, 세로 a인 직사각형 종이를 대각선으로 접었을 때 겹쳐진 삼각형 영역 음영 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 접기에서 이등변삼각형을 도출해 피타고라스 정리와 삼차방정식 인수분해까지 연결해야 하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "종이 접기의 합동 성질로 겹친 이등변삼각형의 밑변 $d$를 두고 피타고라스 정리와 넓이 식을 연립해 삼차방정식을 푼다.",
    "decisiveStep": "$d=\\dfrac{a^2+36}{12}$와 $\\dfrac{1}{2}ad=\\dfrac{45}{8}$를 연립해 $(a-3)(a^2+3a+45)=0$에서 $a=3$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "직사각형 접기와 겹친 부분의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_RECT_FOLD_OVERLAP_AREA",
      "templateKey": "TPL_H1_FOLD_PYTHAGORAS_CUBIC",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-07-HIGHER_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이등변삼각형",
            "src": "solution",
            "quote": "겹쳐진 삼각형은 이등변삼각형"
          }
        ],
        "goal": [
          {
            "term": "삼차방정식",
            "src": "solution",
            "quote": "a^3+36a-135=0"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "피타고라스 정리에 의하여",
            "evidenceType": "NAMED",
            "justification": "남은 직각삼각형의 세 변 관계식 수립"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "겹쳐진 부분의 넓이"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_FOLDING_REFLECTION",
    "templateKey": "TT_FOLDING_REFLECTION",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_복성고_1학기_기말_고1_유사/q15-solution.plan.json",
    "solutionImage": "assets/images/23_복성고_1학기_기말_고1_유사/q15-solution.svg",
    "solutionImageSize": "full"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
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
    "category": "여러 가지 부등식 > 연립이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립이차부등식",
      "정수해의 개수가 주어진 연립이차부등식"
    ],
    "content": "$x$에 대한 연립이차부등식 $\\begin{cases} x^2-7x+6\\le0\\\\ x^2-2(n-1)x+n^2-2n\\ge0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $5$가 되도록 하는 모든 자연수 $n$의 값의 합은? [5점]",
    "choices": [
      "$27$",
      "$25$",
      "$21$",
      "$20$",
      "$18$"
    ],
    "answer": "①",
    "solution": "첫 번째 부등식 $(x-1)(x-6)\\le0$의 해는 $1\\le x\\le6$이므로 가능한 정수 $x$는 $1,2,3,4,5,6$의 $6$개이다. 두 번째 부등식은 $(x-n)(x-(n-2))\\ge0$이므로 해는 $x\\le n-2$ 또는 $x\\ge n$이다. 즉 $n-2\\lt x\\lt n$ 안의 유일한 정수 $n-1$만 제외된다. 연립부등식을 만족시키는 정수 $x$가 $5$개가 되려면 $n-1$이 $1,2,3,4,5,6$ 중 하나이어야 하므로 $n=2,3,4,5,6,7$이다. 따라서 모든 자연수 $n$의 값의 합은 $2+3+4+5+6+7=27$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "매개변수가 포함된 이차식을 인수분해해 제외되는 정수 하나를 역추적해야 하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "두 이차부등식을 모두 인수분해해 첫째 범위의 정수 $6$개 중 둘째 부등식이 제외하는 정수 $n-1$의 위치를 결정한다.",
    "decisiveStep": "제외되는 정수 $n-1\\in\\{1,2,3,4,5,6\\}$ 조건으로 $n=2\\sim7$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립이차부등식",
      "l4": "정수해의 개수가 주어진 연립이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYS_QUAD_INT_COUNT_N",
      "templateKey": "TPL_H1_PARAM_GAP_EXCLUDE_ONE",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q16",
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
            "quote": "정수 $x$의 개수"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-n)(x-(n-2))\\ge0",
            "evidenceType": "IMPLIED",
            "justification": "매개변수 이차식을 두 일차식 곱으로 분해"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "n-2\\lt x\\lt n"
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
    "points": 5,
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
      "각의 이등분선 정리와 좌표 거리"
    ],
    "content": "좌표평면 위의 세 점 $A(0,a)$, $B(4,0)$, $C(-1,0)$을 꼭짓점으로 하는 삼각형 $ABC$가 있다. $\\angle ABC$의 이등분선이 선분 $AC$의 중점을 지날 때, 양수 $a$의 값은? [5점]",
    "choices": [
      "$5$",
      "$4$",
      "$\\dfrac{7}{2}$",
      "$3$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$\\angle ABC$의 이등분선이 선분 $AC$의 중점 $M$을 지나므로 각의 이등분선 정리에 의하여 $\\overline{AB}:\\overline{BC}=\\overline{AM}:\\overline{MC}=1:1$, 즉 $\\overline{AB}=\\overline{BC}$이다. $\\overline{BC}=|4-(-1)|=5$이고 $\\overline{AB}=\\sqrt{4^2+a^2}=\\sqrt{16+a^2}$이므로 $\\sqrt{16+a^2}=5 \\implies 16+a^2=25 \\implies a^2=9$이다. $a\\gt0$이므로 $a=3$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 점 A(0,a), B(4,0), C(-1,0)의 삼각형 ABC에서 각 B의 이등분선과 변 AC의 교점 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각의 이등분선 정리와 중점 조건을 결합해 $\\overline{AB}=\\overline{BC}$를 이끌어 내는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "각의 이등분선이 대변의 중점을 지나므로 이등변삼각형($\\overline{AB}=\\overline{BC}$)임을 도출해 거리 식을 세운다.",
    "decisiveStep": "$\\overline{AB}=\\overline{BC}=5$로부터 $\\sqrt{16+a^2}=5$를 풀어 $a=3$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "각의 이등분선 정리와 좌표 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ANGLE_BISECTOR_MIDPOINT",
      "templateKey": "TPL_H1_ISOSCELES_FROM_BISECTOR",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "각의이등분선정리",
            "src": "solution",
            "quote": "각의 이등분선 정리에 의하여"
          }
        ],
        "goal": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "선분 $AC$의 중점"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\sqrt{4^2+a^2}",
            "evidenceType": "IMPLIED",
            "justification": "두 점 사이의 거리 공식으로 변의 길이 표현"
          }
        ],
        "condition": [
          {
            "term": "부호",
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
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_복성고_1학기_기말_고1_유사/q17-solution.plan.json",
    "solutionImage": "assets/images/23_복성고_1학기_기말_고1_유사/q17-solution.svg",
    "solutionImageSize": "full"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "내분점의 축 대칭이동과 무게중심"
    ],
    "content": "직선 $3x+2y-18=0$이 $x$축, $y$축과 만나는 점을 각각 $A,B$라 하자. $\\overline{AB}$를 $1:2$로 내분하는 점을 $P$라 할 때, 점 $P$를 $x$축, $y$축에 대하여 대칭이동한 점을 각각 $Q,R$이라 하자. 삼각형 $RQP$의 무게중심의 좌표를 $(a,b)$라 할 때, $a+b$의 값으로 옳은 것은? [5점]",
    "choices": [
      "$\\dfrac{5}{3}$",
      "$2$",
      "$\\dfrac{7}{3}$",
      "$\\dfrac{8}{3}$",
      "$3$"
    ],
    "answer": "③",
    "solution": "직선 $3x+2y-18=0$의 $x$절편과 $y$절편은 각각 $A(6,0)$, $B(0,9)$이다. 선분 $\\overline{AB}$를 $1:2$로 내분하는 점 $P$는 $P\\left(\\dfrac{2\\cdot6+1\\cdot0}{3},\\dfrac{2\\cdot0+1\\cdot9}{3}\\right)=(4,3)$이다. $P$를 $x$축, $y$축에 대하여 대칭이동한 점은 각각 $Q(4,-3)$, $R(-4,3)$이다. 삼각형 $RQP$의 무게중심은 $\\left(\\dfrac{-4+4+4}{3},\\dfrac{3-3+3}{3}\\right)=\\left(\\dfrac{4}{3},1\\right)$이므로 $a+b=\\dfrac{4}{3}+1=\\dfrac{7}{3}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절편, 내분점, 축 대칭이동, 무게중심 공식을 순차적으로 결합하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "직선의 절편 $A, B$와 $1:2$ 내분점 $P$를 구한 뒤 축 대칭점 $Q, R$을 찾아 무게중심을 계산한다.",
    "decisiveStep": "$P(4,3), Q(4,-3), R(-4,3)$의 무게중심 $\\left(\\dfrac{4}{3},1\\right)$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "내분점의 축 대칭이동과 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DIV_PT_REFLECT_CENTROID",
      "templateKey": "TPL_H1_INT_DIV_AXIS_SYM_CENTROID",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-09-TRIANGLE_CENTROID_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동한 점"
          }
        ],
        "goal": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심의 좌표"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$1:2$로 내분하는 점",
            "evidenceType": "IMPLIED",
            "justification": "내분점 좌표 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "절편",
            "src": "solution",
            "quote": "x$절편과 $y$절편"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-058"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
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
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "직선 위 중심과 축 평행 접선 조건의 원"
    ],
    "content": "중심이 직선 $y=x-1$ 위에 있고 직선 $x=2$에 접하는 원이 점 $(-1,-5)$를 지날 때, 이 원의 중심의 $y$좌표는 $p$ 또는 $q$이다. $p+q$의 값으로 옳은 것은? [5점]",
    "choices": [
      "$-12$",
      "$-14$",
      "$-15$",
      "$-16$",
      "$-18$"
    ],
    "answer": "④",
    "solution": "원의 중심을 $(h,h-1)$이라 하면 직선 $x=2$에 접하므로 반지름은 $|h-2|$이다. 원이 점 $(-1,-5)$를 지나므로 $(h+1)^2+(h-1+5)^2=(h-2)^2$이다. 전개하면 $(h+1)^2+(h+4)^2=(h-2)^2 \\implies 2h^2+10h+17=h^2-4h+4$이므로 $h^2+14h+13=(h+1)(h+13)=0$이다. 따라서 $h=-1$ 또는 $h=-13$이고, 중심의 $y$좌표는 각각 $-2$ 또는 $-14$이다. 그러므로 $p+q=-2+(-14)=-16$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 위 중심 표현, $x=2$ 접선 반지름 설정, 지난 점 대입 및 $y$좌표 변환까지 요구하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "중심을 $(h,h-1)$, 반지름을 $|h-2|$로 두고 지난 점 $(-1,-5)$까지의 거리 방정식을 푼다.",
    "decisiveStep": "$h^2+14h+13=0$에서 $h=-1,-13$을 구해 $y$좌표의 합 $-16$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "직선 위 중심과 축 평행 접선 조건의 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_LINE_CENTER_TANGENT",
      "templateKey": "TPL_H1_CENTER_ON_LINE_TANG_XEQ",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "접하는 원"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(h+1)(h+13)=0"
          }
        ],
        "method": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름은 $|h-2|$",
            "evidenceType": "IMPLIED",
            "justification": "수직선에 접하는 원의 반지름을 중심 x좌표 차로 표현"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "p+q=-2+(-14)=-16"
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
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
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
      "원주각 조건으로 정해지는 외심과 원점 거리 최댓값"
    ],
    "content": "좌표평면 위의 두 점 $A(2,-13)$, $B(8,-5)$에 대하여 $\\angle APB=45^\\circ$를 만족시키는 점 $P$가 있다. 서로 다른 세 점 $A,B,P$를 지나는 원의 중심을 $C$라 하자. 선분 $OC$의 길이를 $k$라 할 때, $k$의 최댓값으로 옳은 것은? [5점]",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$13$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "현 $AB$에 대한 원주각 $\\angle APB=45^\\circ$이므로 중심각 $\\angle ACB=90^\\circ$이다. 선분 $AB$의 중점은 $M\\left(\\dfrac{2+8}{2},\\dfrac{-13-5}{2}\\right)=(5,-9)$이고, $\\overline{AB}=\\sqrt{(8-2)^2+(-5-(-13))^2}=\\sqrt{6^2+8^2}=10$이다. 직각이등변삼각형 $CAB$에서 중심 $C$는 선분 $AB$의 수직이등분선 위에 있고 $\\overline{CM}=\\dfrac{1}{2}\\overline{AB}=5$이다. 점 $A$에서 $B$로의 변화량이 $(6,8)$이므로 이에 수직인 방향의 절반 벡터는 $\\pm(-4,3)$이다. 따라서 가능한 중심은 $C_1=(5-4,-9+3)=(1,-6)$ 또는 $C_2=(5+4,-9-3)=(9,-12)$이다. 원점 $O$에서의 거리는 각각 $\\overline{OC_1}=\\sqrt{1+36}=\\sqrt{37}$, $\\overline{OC_2}=\\sqrt{9^2+(-12)^2}=15$이므로 $k$의 최댓값은 $15$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "원주각-중심각 성질, 수직 벡터를 이용한 두 중심 좌표 계산, 원점 거리 비교까지 결합된 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "원주각 $45^\\circ$로부터 중심각 $90^\\circ$와 직각이등변삼각형을 도출해 중점 $M$에서 수직 방향으로 $\\overline{CM}$만큼 이동한 두 중심의 원점 거리를 비교한다.",
    "decisiveStep": "$C_1(1,-6), C_2(9,-12)$를 구해 $\\overline{OC_2}=15$가 최댓값임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "원주각 조건으로 정해지는 외심과 원점 거리 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_INSCRIBED_ANGLE_45_CENTER_DIST",
      "templateKey": "TPL_H1_CHORD_PERP_TWO_CENTERS",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-09-COORDINATE_METRIC",
      "H15-SA-10-PARALLEL_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "원주각 $\\angle APB=45^\\circ$"
          }
        ],
        "goal": [
          {
            "term": "직각이등변삼각형",
            "src": "solution",
            "quote": "직각이등변삼각형 $CAB$"
          }
        ],
        "method": [
          {
            "term": "중심각",
            "src": "solution",
            "quote": "중심각 $\\angle ACB=90^\\circ$",
            "evidenceType": "NAMED",
            "justification": "원주각과 중심각의 2배 관계 적용"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값으로 옳은 것"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_INSCRIBED_ANGLE_CENTER"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 연립이차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "연립이차방정식",
      "직사각형의 둘레와 대각선 길이를 이용한 연립이차방정식"
    ],
    "content": "둘레의 길이가 $46\\text{cm}$이고 대각선의 길이가 $17\\text{cm}$인 직사각형에서 이웃하는 두 변의 길이를 구하여라. [10점] (연립이차방정식을 활용하여 서술하시오.)",
    "choices": [],
    "answer": "8cm, 15cm",
    "solution": "이웃하는 두 변의 길이를 $x\\text{cm}, y\\text{cm}$라 하면 둘레 조건에서 $2(x+y)=46 \\implies x+y=23$이고, 피타고라스 정리에 의해 $x^2+y^2=17^2=289$이다. $(x+y)^2=x^2+2xy+y^2$에서 $23^2=289+2xy \\implies 529-289=2xy \\implies xy=120$이다. 따라서 $x,y$는 $t^2-23t+120=0$의 두 근이므로 $(t-8)(t-15)=0$에서 두 변의 길이는 $8\\text{cm}, 15\\text{cm}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레와 피타고라스 정리를 연립해 곱 $xy$를 도출하고 이차방정식으로 두 변을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "두 변 $x,y$의 합과 제곱합으로 대칭식 $xy$를 구한 뒤 이차방정식을 작성해 두 변의 길이를 구한다.",
    "decisiveStep": "$x+y=23, xy=120$으로부터 $(t-8)(t-15)=0$을 풀어 $8\\text{cm}, 15\\text{cm}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "직사각형의 둘레와 대각선 길이를 이용한 연립이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_RECT_PERIM_DIAG_SYSTEM",
      "templateKey": "TPL_H1_SYM_SUM_SQ_TO_QUAD",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q21",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "연립이차방정식",
            "src": "stem",
            "quote": "연립이차방정식을 활용하여"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(t-8)(t-15)=0"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "피타고라스 정리에 의해",
            "evidenceType": "NAMED",
            "justification": "직사각형 대각선 조건 식 수립"
          }
        ],
        "condition": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형에서"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10,
    "questionType": "단답형",
    "layoutTag": "essay",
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
      "두 원과 만나지 않는 직선의 기울기 개수 조건"
    ],
    "content": "직선 $y=mx$가 두 원 $(x-4)^2+y^2=3$, $x^2+(y-k)^2=9$와 모두 만나지 않도록 하는 양의 정수 $m$의 개수가 $2$가 되도록 하는 모든 자연수 $k$의 값의 합을 구하여라. [10점]",
    "choices": [],
    "answer": "$24$",
    "solution": "첫 번째 원 $(x-4)^2+y^2=3$의 중심 $(4,0)$에서 직선 $mx-y=0$까지의 거리가 반지름 $\\sqrt{3}$보다 커야 하므로 $\\dfrac{|4m|}{\\sqrt{m^2+1}}\\gt\\sqrt{3} \\implies 16m^2\\gt3m^2+3 \\implies 13m^2\\gt3$이다. 양의 정수 $m\\ge1$에 대하여 이 부등식은 항상 성립한다. 두 번째 원 $x^2+(y-k)^2=9$의 중심 $(0,k)$에서 직선까지의 거리가 반지름 $3$보다 커야 하므로 $\\dfrac{|-k|}{\\sqrt{m^2+1}}\\gt3 \\implies k^2\\gt9(m^2+1) \\implies m^2\\lt\\dfrac{k^2}{9}-1$이다. 이를 만족시키는 양의 정수 $m$이 $1, 2$의 $2$개뿐이려면 $2^2\\lt\\dfrac{k^2}{9}-1\\le3^2 \\implies 5\\lt\\dfrac{k^2}{9}\\le10 \\implies 45\\lt k^2\\le90$이어야 한다. 자연수 $k$는 $7, 8, 9$이므로 합은 $7+8+9=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선의 위치 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원 각각의 비교차 조건, 정수해 개수 경계 부등식, 자연수 $k$ 판정까지 결합된 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "두 원의 중심에서 직선 $mx-y=0$까지의 거리가 각각 반지름보다 큰 부등식을 세워 양의 정수 $m$이 $2$개뿐일 $k^2$ 범위를 구한다.",
    "decisiveStep": "$4\\lt\\dfrac{k^2}{9}-1\\le9$에서 $45\\lt k^2\\le90$을 얻어 자연수 $k=7,8,9$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "두 원과 만나지 않는 직선의 기울기 개수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_CIRCLES_DISJOINT_LINE_M_CNT",
      "templateKey": "TPL_H1_DIST_GT_R_INT_SLOPE_CNT",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-DISTANCE_ANGLE",
      "H15-SA-08-SYSTEM_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고1_유사_Q22",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|-k|}{\\sqrt{m^2+1}}\\gt3"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $3$보다"
          }
        ],
        "method": [
          {
            "term": "경계조건",
            "src": "solution",
            "quote": "2^2\\lt\\dfrac{k^2}{9}-1\\le3^2",
            "evidenceType": "IMPLIED",
            "justification": "정수해 2개 포함 조건의 등호 포함 여부 판정"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "45\\lt k^2\\le90"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_LINE_POSITION"
  }
];
