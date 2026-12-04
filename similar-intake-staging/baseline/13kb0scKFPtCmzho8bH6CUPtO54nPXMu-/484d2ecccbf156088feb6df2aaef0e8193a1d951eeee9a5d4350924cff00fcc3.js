/* 2022학년도 강남여고 고1 1학기 기말고사 유사시험지 */
window.examTitle = "22_강남여고_1학기_기말_고1_유사";
window.examDisplayTitle = "22_강남여고_1학기_기말_고1_유사";
window.examMeta = {
  "stem": "22_강남여고_1학기_기말_고1_유사",
  "sourceArchiveFile": "22_강남여고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 24,
  "totalScore": 100.0,
  "generatedAt": "2026-12-04"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 2.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 이차방정식과 이차함수의 관계",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "이차방정식과 이차함수의 관계",
      "이차함수의 그래프와 x축이 접할 조건"
    ],
    "content": "이차함수 $y=-x^2+5x+k$의 그래프가 $x$축과 한 점에서 만날 때, 실수 $k$의 값은? [2.6점]",
    "choices": [
      "$-\\dfrac{25}{4}$",
      "$-6$",
      "$-\\dfrac{23}{4}$",
      "$-\\dfrac{11}{2}$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "이차함수 $y=-x^2+5x+k$의 그래프가 $x$축과 한 점에서 만나므로 이차방정식 $-x^2+5x+k=0$, 즉 $x^2-5x-k=0$의 판별식 $D=0$이다. $D=(-5)^2-4(1)(-k)=25+4k=0 \\implies k=-\\dfrac{25}{4}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식과 이차함수의 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 $D=0$에 계수를 바로 대입해 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "이차함수의 그래프가 $x$축과 한 점에서 만날 조건을 판별식 $D=0$으로 세워 $k$를 구한다.",
    "decisiveStep": "$25+4k=0$에서 $k=-\\dfrac{25}{4}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차방정식과 이차함수의 관계",
      "l4": "이차함수의 그래프와 x축이 접할 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_GRAPH_TANGENT_X",
      "templateKey": "TPL_H1_DISC_EQ_ZERO_PARAM",
      "why": "high1.json(2015 수학(상) 이차함수) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+5x+k$"
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "이차방정식 $-x^2+5x+k=0$"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$",
            "evidenceType": "NAMED",
            "justification": "x축과 한 점에서 만날 조건으로 판별식 0 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "x^2-5x-k=0"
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
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 2.8,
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
    "content": "부등식 $|x-4|\\lt5$를 만족시키는 정수해의 개수는? [2.8점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$|x-4|\\lt5$에서 $-5\\lt x-4\\lt5$이므로 $-1\\lt x\\lt9$이다. 이를 만족시키는 정수 $x$는 $0,1,2,3,4,5,6,7,8$의 $9$개이다. 따라서 정답은 ②이다.",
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
    "primaryMethod": "절댓값 부등식을 $-5\\lt x-4\\lt5$로 풀어 정수해의 개수를 센다.",
    "decisiveStep": "$-1\\lt x\\lt9$에서 정수 $9$개를 구한다.",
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
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값부등식",
            "src": "stem",
            "quote": "부등식 $|x-4|\\lt5$"
          }
        ],
        "goal": [
          {
            "term": "정수",
            "src": "solution",
            "quote": "정수 $x$는"
          }
        ],
        "method": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "-1\\lt x\\lt9",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 기호 해제로 개구간 도출"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-5\\lt x-4\\lt5"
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
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.0,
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
    "content": "두 점 $A(2,-1)$, $B(2,4)$ 사이의 거리를 구하면? [3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "두 점 $A(2,-1)$, $B(2,4)$ 사이의 거리는 $\\overline{AB}=\\sqrt{(2-2)^2+(4-(-1))^2}=\\sqrt{0+25}=5$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "두 점의 $x$좌표가 같아 $y$좌표 차로 바로 거리를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 점 사이의 거리 공식에 좌표를 대입해 세로 거리를 구한다.",
    "decisiveStep": "$\\sqrt{(2-2)^2+(4-(-1))^2}=5$를 계산한다.",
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
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q03",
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
            "quote": "0+25"
          }
        ],
        "method": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "\\sqrt{(2-2)^2+(4-(-1))^2}",
            "evidenceType": "IMPLIED",
            "justification": "두 점 사이 거리 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "4-(-1)"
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
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.3,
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
      "기울기가 주어진 원의 접선의 방정식"
    ],
    "content": "원 $x^2+y^2=16$에 접하고 기울기가 $-1$인 접선의 방정식을 구하면? [3.3점]",
    "choices": [
      "$y=-x\\pm2\\sqrt{2}$",
      "$y=-x\\pm3\\sqrt{2}$",
      "$y=-x\\pm4$",
      "$y=-x\\pm4\\sqrt{2}$",
      "$y=-x\\pm5\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "기울기가 $-1$인 접선을 $y=-x+c$, 즉 $x+y-c=0$이라 하면 원점에서의 거리가 반지름 $4$이므로 $\\dfrac{|-c|}{\\sqrt{1^2+1^2}}=4 \\implies |c|=4\\sqrt{2} \\implies c=\\pm4\\sqrt{2}$이다. 따라서 구하는 접선의 방정식은 $y=-x\\pm4\\sqrt{2}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기가 주어진 접선의 방정식을 점과 직선 사이 거리 공식으로 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "기울기가 $-1$인 직선 $x+y-c=0$과 원점 사이의 거리가 반지름 $4$와 같다는 식으로 $c$를 구한다.",
    "decisiveStep": "$\\dfrac{|-c|}{\\sqrt{2}}=4$에서 $c=\\pm4\\sqrt{2}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "기울기가 주어진 원의 접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TANGENT_GIVEN_SLOPE",
      "templateKey": "TPL_H1_DIST_EQ_R_SLOPE",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선의 방정식"
          }
        ],
        "goal": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 $-1$"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|-c|}{\\sqrt{1^2+1^2}}=4",
            "evidenceType": "IMPLIED",
            "justification": "중심-직선 거리=반지름 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $4$"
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
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리 > 나머지정리",
    "tags": [
      "다항식",
      "나머지정리",
      "나머지정리를 이용한 식의 값"
    ],
    "content": "다항식 $P(x)=x^3+x^2+3$을 $x-a$, $x+a$로 나누었을 때의 나머지를 각각 $R_1, R_2$라 하면 $R_1+R_2=12$이다. $P(x)$를 $x-a^2$으로 나누었을 때의 나머지는? (단, $a$는 상수) [3.4점]",
    "choices": [
      "$27$",
      "$31$",
      "$35$",
      "$37$",
      "$39$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의하여 $R_1=P(a)=a^3+a^2+3$, $R_2=P(-a)=-a^3+a^2+3$이다. $R_1+R_2=2a^2+6=12$이므로 $2a^2=6$, 즉 $a^2=3$이다. 따라서 $P(x)$를 $x-a^2$으로 나눈 나머지는 $P(a^2)=P(3)=3^3+3^2+3=27+9+3=39$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리를 두 번 적용해 $a^2$을 구한 뒤 다시 대입하는 표준 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "나머지정리로 $R_1=P(a), R_2=P(-a)$를 구해 홀수 차항을 소거함으로써 $a^2$의 값을 먼저 구한 뒤 $P(a^2)$을 계산한다.",
    "decisiveStep": "$2a^2+6=12$에서 $a^2=3$을 얻어 $P(3)=39$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "나머지정리",
      "l3": "나머지정리",
      "l4": "나머지정리를 이용한 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_SYM_A_SQ",
      "templateKey": "TPL_H1_PA_PLUS_PMA_FIND_ASQ",
      "why": "high1.json(2015 수학(상) 항등식과 나머지정리) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여"
          }
        ],
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+x^2+3$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "P(a^2)=P(3)=3^3+3^2+3",
            "evidenceType": "IMPLIED",
            "justification": "나머지정리로 1차식 나눗셈 나머지 계산"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "2a^2+6=12"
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
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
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
    "content": "세 점 $A(6,3)$, $B(1,5)$, $C(-1,-2)$를 꼭짓점으로 하는 삼각형 $ABC$의 무게중심 $G$의 좌표가 $(a,b)$일 때, 상수 $a+b$의 값은? [3.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "무게중심 $G$의 좌표는 $G\\left(\\dfrac{6+1+(-1)}{3},\\dfrac{3+5+(-2)}{3}\\right)=(2,2)$이다. 따라서 $a=2, b=2$이므로 $a+b=4$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분점과 외분점 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 꼭짓점 좌표의 산술평균으로 무게중심을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "삼각형의 무게중심 공식에 세 꼭짓점 좌표를 대입해 평균을 구한다.",
    "decisiveStep": "$G(2,2)$를 구해 $a+b=4$를 계산한다.",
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
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q06",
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
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "\\dfrac{6+1+(-1)}{3}",
            "evidenceType": "IMPLIED",
            "justification": "무게중심 좌표 평균 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "3+5+(-2)"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 평행과 수직",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 평행과 수직",
      "수직이등분선 조건을 이용한 미정계수"
    ],
    "content": "두 점 $A(-5,a)$, $B(b,-3)$을 이은 선분 $AB$의 수직이등분선의 방정식이 $y=2x+1$일 때, $a-b$의 값은? (단, $a, b$는 상수) [3.6점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "②",
    "solution": "수직이등분선의 기울기가 $2$이므로 선분 $AB$의 기울기는 $-\\dfrac{1}{2}$이다. $\\dfrac{-3-a}{b+5}=-\\dfrac{1}{2} \\implies 2(a+3)=b+5 \\implies b=2a+1$이다. 선분 $AB$의 중점 $M\\left(\\dfrac{b-5}{2},\\dfrac{a-3}{2}\\right)$이 직선 $y=2x+1$ 위에 있으므로 $\\dfrac{a-3}{2}=2\\cdot\\dfrac{b-5}{2}+1=b-4 \\implies a-3=2b-8 \\implies a=2b-5$이다. $b=2a+1$을 대입하면 $a=2(2a+1)-5=4a-3 \\implies 3a=3 \\implies a=1, b=3$이다. 따라서 $a-b=1-3=-2$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "수직 조건과 중점 대입 조건 두 식을 연립해 두 미지수를 구해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "수직이등분선의 수직 기울기 조건과 중점 통과 조건을 연립방정식으로 풀어 $a, b$를 구한다.",
    "decisiveStep": "$b=2a+1$과 $a=2b-5$를 연립해 $a=1, b=3$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "수직이등분선 조건을 이용한 미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERP_BISECTOR_FIND_PTS",
      "templateKey": "TPL_H1_PERP_SLOPE_AND_MID_ON",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "수직이등분선",
            "src": "stem",
            "quote": "수직이등분선의 방정식"
          }
        ],
        "goal": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "선분 $AB$의 중점"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "선분 $AB$의 기울기는 $-\\dfrac{1}{2}$",
            "evidenceType": "IMPLIED",
            "justification": "수직 조건 $m_1m_2=-1$ 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a-b=1-3=-2"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "평행한 두 직선 사이의 거리"
    ],
    "content": "평행한 두 직선 $y=-3x+2$, $y=-3x+k$ 사이의 거리가 $\\sqrt{10}$일 때, 상수 $k$의 값을 모두 더하면? [3.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "두 직선 $3x+y-2=0$, $3x+y-k=0$ 사이의 거리가 $\\sqrt{10}$이므로 $\\dfrac{|-k-(-2)|}{\\sqrt{3^2+1^2}}=\\dfrac{|k-2|}{\\sqrt{10}}=\\sqrt{10} \\implies |k-2|=10$이다. 따라서 $k=12$ 또는 $k=-8$이므로 모든 $k$의 값의 합은 $12+(-8)=4$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "평행선 사이 거리 공식으로 절댓값 방정식의 두 해의 합을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "평행한 두 직선을 일반형으로 정리해 평행선 사이 거리 공식으로 $|k-2|=10$을 푼다.",
    "decisiveStep": "$|k-2|=10$에서 $k=12, -8$을 구해 합 $4$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "평행한 두 직선 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARALLEL_LINES_DIST_SUM",
      "templateKey": "TPL_H1_PAR_DIST_ABS_EQ_SUM",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리가 $\\sqrt{10}$"
          }
        ],
        "goal": [
          {
            "term": "직선의방정식",
            "src": "solution",
            "quote": "두 직선 $3x+y-2=0$"
          }
        ],
        "method": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행한 두 직선",
            "evidenceType": "IMPLIED",
            "justification": "평행선 사이 거리 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "12+(-8)=4"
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
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 곱셈공식의 변형",
    "tags": [
      "다항식",
      "다항식의 연산",
      "곱셈공식의 변형",
      "두 수의 합과 세제곱의 합이 주어진 경우"
    ],
    "content": "$x+y=4$, $x^3+y^3=28$일 때, $x^2+y^2$의 값은? [3.8점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$x^3+y^3=(x+y)^3-3xy(x+y)$에 대입하면 $28=4^3-3xy(4) \\implies 28=64-12xy \\implies 12xy=36 \\implies xy=3$이다. 따라서 $x^2+y^2=(x+y)^2-2xy=4^2-2\\cdot3=10$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식의 변형 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈공식 변형 두 개를 연쇄적으로 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "곱셈공식 변형을 이용해 $x^3+y^3$과 $x+y$로부터 $xy$를 구한 뒤 $x^2+y^2$을 계산한다.",
    "decisiveStep": "$xy=3$을 구해 $x^2+y^2=4^2-2\\cdot3=10$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "곱셈공식의 변형",
      "l4": "두 수의 합과 세제곱의 합이 주어진 경우"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_CUBIC_SUM_TO_SQ_SUM",
      "templateKey": "TPL_H1_VIETA_SYM_CUBIC_SQ",
      "why": "high1.json(2015 수학(상) 다항식의 연산) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "x^3+y^3=(x+y)^3-3xy(x+y)"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "x^2+y^2$의 값"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "대입하면",
            "evidenceType": "IMPLIED",
            "justification": "대칭식 항등식에 합 조건 대입"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "12xy=36"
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
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 이차방정식과 이차함수의 관계",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "이차방정식과 이차함수의 관계",
      "직선과 두 포물선의 위치 관계"
    ],
    "content": "직선 $y=x+k$가 이차함수 $y=x^2-3x+5$의 그래프와 만나고, 이차함수 $y=x^2-5x+14$의 그래프와 만나지 않도록 하는 모든 정수 $k$의 합은? [4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 이차함수와 만나므로 $x^2-3x+5=x+k \\implies x^2-4x+5-k=0$의 판별식 $D_1/4=4-(5-k)=k-1\\ge0 \\implies k\\ge1$이다. 두 번째 이차함수와 만나지 않으므로 $x^2-5x+14=x+k \\implies x^2-6x+14-k=0$의 판별식 $D_2/4=9-(14-k)=k-5\\lt0 \\implies k\\lt5$이다. 따라서 $1\\le k\\lt5$이므로 정수 $k$는 $1,2,3,4$이고 합은 $10$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식과 이차함수의 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 판별식 부등호 방향($\\ge0$과 $\\lt0$)을 정확히 구분해 교집합 정수를 구해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "직선과 두 포물선의 연립방정식 각각에 판별식 $D_1\\ge0$과 $D_2\\lt0$을 적용해 정수 $k$의 합을 구한다.",
    "decisiveStep": "$1\\le k\\lt5$에서 정수 $1,2,3,4$를 구해 합 $10$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차방정식과 이차함수의 관계",
      "l4": "직선과 두 포물선의 위치 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_MEET_MISS_TWO_PARAB",
      "templateKey": "TPL_H1_TWO_DISC_GE_LT_INT_SUM",
      "why": "high1.json(2015 수학(상) 이차함수) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-05-EQUATION_FUNCTION_RELATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-3x+5$"
          }
        ],
        "goal": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "1\\le k\\lt5"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D_1/4=4-(5-k)=k-1\\ge0",
            "evidenceType": "NAMED",
            "justification": "직선과 포물선의 교점 존재 여부 판별"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "k-5\\lt0"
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
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.1,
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
      "지름의 양 끝점이 주어진 원의 일반형"
    ],
    "content": "두 점 $A(2,6)$, $B(4,2)$를 지름의 양 끝점으로 하는 원의 방정식이 $x^2+y^2+ax+by+c=0$일 때, $a+b+c$의 값은? (단, $a, b, c$는 상수이다.) [4.1점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "①",
    "solution": "지름의 중점은 원의 중심 $(3,4)$이고, 반지름의 제곱은 $(4-3)^2+(2-4)^2=5$이다. 따라서 원의 방정식은 $(x-3)^2+(y-4)^2=5$, 즉 $x^2+y^2-6x-8y+20=0$이다. $a=-6, b=-8, c=20$이므로 $a+b+c=-6-8+20=6$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형을 구한 뒤 일반형으로 전개해 계수를 비교하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "지름 양 끝점의 중점으로 중심을, 중심-끝점 거리로 반지름을 구한 뒤 전개해 일반형 계수를 합산한다.",
    "decisiveStep": "$(x-3)^2+(y-4)^2=5$를 전개해 $a=-6, b=-8, c=20$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "지름의 양 끝점이 주어진 원의 일반형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_DIAMETER_GENERAL_SUM",
      "templateKey": "TPL_H1_MID_RAD_EXPAND_COEFF",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원의 방정식"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "a=-6, b=-8, c=20"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "지름의 중점은 원의 중심 $(3,4)$",
            "evidenceType": "IMPLIED",
            "justification": "지름 중점이 원의 중심임을 이용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-6-8+20=6"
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
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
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
      "대칭이동한 직선이 대칭이동한 원의 넓이를 이등분할 조건"
    ],
    "content": "직선 $2x+y=3$을 $x$축에 대하여 대칭이동한 직선을 $l$, 원 $(x-4)^2+(y+k)^2=3$을 원점에 대하여 대칭이동한 원을 $C$라 하자. 직선 $l$이 원 $C$의 넓이를 이등분할 때, 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$-13$",
      "$-11$",
      "$-9$",
      "$-7$",
      "$-5$"
    ],
    "answer": "②",
    "solution": "직선 $2x+y=3$을 $x$축에 대하여 대칭이동하면 $l: 2x-y=3$이다. 원 $(x-4)^2+(y+k)^2=3$의 중심 $(4,-k)$를 원점에 대하여 대칭이동한 원 $C$의 중심은 $(-4,k)$이다. 직선 $l$이 원 $C$의 넓이를 이등분하므로 중심 $(-4,k)$를 지나야 한다. 따라서 $2(-4)-k=3 \\implies k=-11$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "$x$축 대칭과 원점 대칭의 부호 변환을 혼동하지 않고 중심 통과 조건까지 연결해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "직선의 $x$축 대칭이동과 원 중심의 원점 대칭이동을 각각 적용한 뒤 원의 중심 통과 조건으로 $k$를 구한다.",
    "decisiveStep": "대칭이동한 중심 $(-4,k)$를 직선 $2x-y=3$에 대입해 $k=-11$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "대칭이동한 직선이 대칭이동한 원의 넓이를 이등분할 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REFLECT_LINE_BISECT_CIRCLE",
      "templateKey": "TPL_H1_SYM_LINE_PASS_SYM_CENTER",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-11-CIRCLE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동한 직선"
          }
        ],
        "goal": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $(x-4)^2+(y+k)^2=3$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "2(-4)-k=3",
            "evidenceType": "IMPLIED",
            "justification": "넓이 이등분 직선에 원의 중심 대입"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "(-4,k)"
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
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 이차함수의 그래프",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "이차함수의 그래프",
      "포물선의 대칭성을 이용한 |f(x)|=c의 실근의 합"
    ],
    "content": "이차함수 $y=f(x)$의 그래프가 두 점 $(-1,0), (5,0)$에서 $x$축과 만나고 꼭짓점의 $y$좌표가 $-9$일 때, 방정식 $|f(x)|=4$의 서로 다른 실근의 합은? [4.4점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "이차함수 $y=f(x)$의 대칭축은 $x=\\dfrac{-1+5}{2}=2$이고, 꼭짓점의 $y$좌표가 $-9$인 아래로 볼록한 포물선이다. $|f(x)|=4$는 $f(x)=4$ 또는 $f(x)=-4$이다. 두 직선 $y=4$, $y=-4$는 모두 꼭짓점 $y=-9$보다 위에 있으므로 포물선과 각각 서로 다른 두 점에서 만난다. 각 교점 쌍은 대칭축 $x=2$에 대하여 대칭이므로 두 근의 합은 각각 $2\\times2=4$이다. 따라서 서로 다른 네 실근의 합은 $4+4=8$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "이차함수 포물선과 절댓값 방정식(|f(x)|=c) 수평선 교점 그래프가 필요하다.",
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
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직접 식을 구해 근을 풀지 않고도 대칭축과 꼭짓점 높이 비교로 네 실근의 합을 구해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "포물선의 대칭축 $x=2$와 꼭짓점 위치를 이용해 $f(x)=\\pm4$ 각각의 두 근의 합이 대칭축의 $2$배임을 활용한다.",
    "decisiveStep": "$f(x)=4$와 $f(x)=-4$의 두 근의 합이 각각 $4$임을 이용해 총합 $8$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프",
      "l4": "포물선의 대칭성을 이용한 |f(x)|=c의 실근의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABS_QUAD_EQ_ROOT_SUM",
      "templateKey": "TPL_H1_SYMMETRY_AXIS_4_ROOTS_SUM",
      "why": "high1.json(2015 수학(상) 이차함수) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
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
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근의 합"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "대칭축 $x=2$에 대하여 대칭",
            "evidenceType": "IMPLIED",
            "justification": "이차함수 그래프의 축 대칭성을 이용한 근의 합 계산"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "꼭짓점 $y=-9$보다 위에"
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
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "category": "직선의 방정식 > 두 직선의 평행과 수직",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 평행과 수직",
      "한 점을 지나고 주어진 직선에 수직인 직선"
    ],
    "content": "점 $(2,-3)$을 지나고 $x-3y+4=0$에 수직인 직선의 방정식이 $ax+y+c=0$일 때, $ac$의 값은? [4.5점]",
    "choices": [
      "$-3$",
      "$-6$",
      "$-8$",
      "$-9$",
      "$-12$"
    ],
    "answer": "④",
    "solution": "직선 $x-3y+4=0$의 기울기는 $\\dfrac{1}{3}$이므로 이에 수직인 직선의 기울기는 $-3$이다. 점 $(2,-3)$을 지나므로 $y+3=-3(x-2) \\implies 3x+y-3=0$이다. 따라서 $a=3, c=-3$이므로 $ac=3\\cdot(-3)=-9$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "수직 기울기 조건과 한 점을 이용해 일반형 계수를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 직선의 기울기 $\\dfrac{1}{3}$에 수직인 기울기 $-3$을 구해 점 $(2,-3)$을 지나는 직선의 일반형 계수를 구한다.",
    "decisiveStep": "$3x+y-3=0$에서 $a=3, c=-3$을 구해 $ac=-9$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "한 점을 지나고 주어진 직선에 수직인 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERP_LINE_GEN_COEFF",
      "templateKey": "TPL_H1_PERP_SLOPE_PT_GEN_EQ",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "수직인 직선의 기울기는 $-3$"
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
            "quote": "y+3=-3(x-2)",
            "evidenceType": "IMPLIED",
            "justification": "점-기울기 방정식에 좌표와 수직 기울기 대입"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "ac=3\\cdot(-3)=-9"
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
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "category": "평면좌표 > 도형의 방정식 종합",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "도형의 방정식 종합",
      "수선의 발을 이용한 두 직각삼각형의 넓이 비"
    ],
    "content": "직선 $y=x-1$ 위에 있지 않은 두 점 $A(a,a+2)$, $B(a+1,a-1)$에 대하여 선분 $\\overline{AB}$와 직선 $y=x-1$의 교점을 $P$라 하자. 두 점 $A, B$에서 직선 $y=x-1$에 내린 수선의 발을 각각 $C, D$라 할 때, $\\dfrac{\\triangle ACP}{\\triangle BDP}$의 값은? [4.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "점 $A(a,a+2)$에서 직선 $x-y-1=0$까지의 거리는 $\\overline{AC}=\\dfrac{|a-(a+2)-1|}{\\sqrt{2}}=\\dfrac{3}{\\sqrt{2}}$이다. 점 $B(a+1,a-1)$에서 직선 $x-y-1=0$까지의 거리는 $\\overline{BD}=\\dfrac{|(a+1)-(a-1)-1|}{\\sqrt{2}}=\\dfrac{1}{\\sqrt{2}}$이다. 두 직각삼각형 $\\triangle ACP$와 $\\triangle BDP$는 $\\angle APC=\\angle BPD$로 맞꼭지각이 같으므로 닮음이고 닮음비는 $\\overline{AC}:\\overline{BD}=3:1$이다. 따라서 넓이의 비 $\\dfrac{\\triangle ACP}{\\triangle BDP}=3^2=9$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선과 교차하는 선분 AB 및 두 수선의 발 C, D로 만든 닮은 직각삼각형 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직접 교점과 수선의 발 좌표를 모두 구하지 않고 점-직선 거리 비와 닮음비를 활용해야 간결히 풀리는 상 문항이다.",
    "level": "상",
    "primaryMethod": "두 점 $A, B$에서 직선까지의 거리를 각각 구해 $\\triangle ACP\\sim\\triangle BDP$의 닮음비 제곱으로 넓이비를 계산한다.",
    "decisiveStep": "$\\overline{AC}=\\dfrac{3}{\\sqrt{2}}, \\overline{BD}=\\dfrac{1}{\\sqrt{2}}$로부터 닮음비 $3:1$, 넓이비 $9$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "도형의 방정식 종합",
      "l4": "수선의 발을 이용한 두 직각삼각형의 넓이 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERP_FEET_SIMILAR_AREA_RATIO",
      "templateKey": "TPL_H1_PT_LINE_DIST_RATIO_SQ",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-DISTANCE_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|a-(a+2)-1|}{\\sqrt{2}}"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "넓이의 비"
          }
        ],
        "method": [
          {
            "term": "맞꼭지각",
            "src": "solution",
            "quote": "맞꼭지각이 같으므로",
            "evidenceType": "NAMED",
            "justification": "AA 닮음을 통한 닮음비 도출"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "직선 $x-y-1=0$까지의 거리"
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
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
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
      "대칭이동한 두 원 위의 점 사이의 거리 최댓값"
    ],
    "content": "원 $(x-2)^2+(y+1)^2=5$ 위를 움직이는 두 점 $P, Q$에 대하여 점 $P$를 $y$축에 대하여 대칭이동시킨 점을 $P'$, 점 $Q$를 직선 $y=x$에 대하여 대칭이동시킨 점을 $Q'$이라 하자. 선분 $\\overline{P'Q'}$의 길이의 최댓값은? [4.6점]",
    "choices": [
      "$\\sqrt{10}+2\\sqrt{5}$",
      "$\\sqrt{10}+\\sqrt{5}$",
      "$2\\sqrt{10}+\\sqrt{5}$",
      "$2\\sqrt{10}+2\\sqrt{5}$",
      "$3\\sqrt{5}$"
    ],
    "answer": "①",
    "solution": "$P'$이 그리는 원은 $(x+2)^2+(y+1)^2=5$이므로 중심은 $C_1(-2,-1)$, 반지름은 $\\sqrt{5}$이다. $Q'$이 그리는 원은 $(x+1)^2+(y-2)^2=5$이므로 중심은 $C_2(-1,2)$, 반지름은 $\\sqrt{5}$이다. 두 중심 사이의 거리는 $\\overline{C_1C_2}=\\sqrt{(-1-(-2))^2+(2-(-1))^2}=\\sqrt{1+9}=\\sqrt{10}$이다. 따라서 선분 $\\overline{P'Q'}$의 길이의 최댓값은 $\\overline{C_1C_2}+\\sqrt{5}+\\sqrt{5}=\\sqrt{10}+2\\sqrt{5}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "대칭이동된 두 원 위의 동점 사이 최대 거리 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각기 다른 대칭변환($y$축, $y=x$)으로 두 원의 중심을 옮기고 두 원 위 점 거리 최댓값 공식을 적용해야 하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "원 위의 점을 대칭이동한 자취를 두 원으로 구한 뒤 중심거리와 두 반지름의 합으로 최대 거리를 구한다.",
    "decisiveStep": "$C_1(-2,-1), C_2(-1,2)$ 사이 거리 $\\sqrt{10}$에 두 반지름 $2\\sqrt{5}$를 더한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "대칭이동한 두 원 위의 점 사이의 거리 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_REFLECTED_CIRCLES_MAX",
      "templateKey": "TPL_H1_CENTER_DIST_PLUS_R1_R2",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-11-CIRCLE_EQUATION",
      "H15-SA-09-COORDINATE_METRIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동시킨 점"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "길이의 최댓값"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\sqrt{(-1-(-2))^2+(2-(-1))^2}",
            "evidenceType": "IMPLIED",
            "justification": "두 원의 중심 거리 + 두 반지름 합 계산"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름은 $\\sqrt{5}$"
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
    "points": 4.7,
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
      "각의 이등분선 성질과 점과 직선 사이의 거리"
    ],
    "content": "좌표평면 위의 세 점 $A(0,a)$, $B(-4,0)$, $C(2,0)$을 꼭짓점으로 하는 삼각형 $ABC$가 있다. $\\angle ABC$의 이등분선이 선분 $\\overline{AC}$의 중점을 지날 때, 양수 $a$의 값은? [4.7점]",
    "choices": [
      "$\\sqrt{15}$",
      "$2\\sqrt{5}$",
      "$\\sqrt{21}$",
      "$2\\sqrt{6}$",
      "$5$"
    ],
    "answer": "②",
    "solution": "선분 $AC$의 중점은 $M\\left(1,\\dfrac{a}{2}\\right)$이다. $\\angle ABC$의 이등분선 위의 점 $M$에서 두 변 $AB, BC$까지의 거리가 같으므로 직선 $BC$($x$축)까지의 거리는 $\\dfrac{a}{2}$이고, 직선 $AB: ax-4y+4a=0$까지의 거리는 $\\dfrac{|a-2a+4a|}{\\sqrt{a^2+16}}=\\dfrac{3a}{\\sqrt{a^2+16}}$이다. 따라서 $\\dfrac{3a}{\\sqrt{a^2+16}}=\\dfrac{a}{2}$이고 $a\\gt0$이므로 $\\sqrt{a^2+16}=6 \\implies a^2=20 \\implies a=2\\sqrt{5}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼각형 ABC의 각 이등분선이 대변 중점을 지나는 수선 거리 비교 도형이 필요하다.",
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
    "difficultyReason": "각의 이등분선 위의 점에서 두 변까지의 거리가 같다는 기하 성질을 좌표 방정식으로 세우는 문항이다.",
    "level": "중",
    "primaryMethod": "각의 이등분선 위 점 $M$에서 두 변 $AB, BC$까지의 거리가 같음을 점과 직선 사이 거리 공식으로 세운다.",
    "decisiveStep": "$\\dfrac{3a}{\\sqrt{a^2+16}}=\\dfrac{a}{2}$에서 $a=2\\sqrt{5}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "각의 이등분선 성질과 점과 직선 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_BISECTOR_MIDPOINT_DIST_EQ",
      "templateKey": "TPL_H1_ANGLE_BISECTOR_EQUIDIST",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|a-2a+4a|}{\\sqrt{a^2+16}}"
          }
        ],
        "goal": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리가 같으므로"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "선분 $\\overline{AC}$의 중점",
            "evidenceType": "IMPLIED",
            "justification": "중점 좌표를 구해 두 직선까지의 거리 등식 수립"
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
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "category": "평면좌표 > 선분의 내분점과 외분점",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분점과 외분점",
      "직선과 직교하는 선분의 내분점"
    ],
    "content": "두 점 $A(1,4)$, $B(a,b)$를 잇는 선분 $\\overline{AB}$와 직선 $l: x+3y-3=0$이 점 $C$에서 직교하고, 점 $C$가 선분 $\\overline{AB}$를 $1:2$로 내분할 때, $ab$의 값은? [5점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$15$"
    ],
    "answer": "③",
    "solution": "직선 $l: x+3y-3=0$의 기울기가 $-\\dfrac{1}{3}$이고 $AB\\perp l$이므로 선분 $AB$의 기울기는 $3$이다. $B(1+t, 4+3t)$로 두면 $AB$를 $1:2$로 내분하는 점 $C$는 $\\left(1+\\dfrac{t}{3}, 4+t\\right)$이다. 점 $C$가 직선 $l$ 위에 있으므로 $\\left(1+\\dfrac{t}{3}\\right)+3(4+t)-3=0 \\implies 10+\\dfrac{10}{3}t=0 \\implies t=-3$이다. 따라서 $B(-2,-5)$이므로 $a=-2, b=-5$이고 $ab=10$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분점과 외분점 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 기울기로 점 $B$를 한 매개변수 $t$로 표현하고 내분점 대입으로 $t$를 결정해야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "직교 조건에서 $AB$의 기울기 $3$을 구해 $B(1+t, 4+3t)$로 두고 $1:2$ 내분점 $C$를 직선 $l$에 대입해 $t$를 구한다.",
    "decisiveStep": "$C\\left(1+\\dfrac{t}{3}, 4+t\\right)$를 $l$에 대입해 $t=-3$, $B(-2,-5)$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "직선과 직교하는 선분의 내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERP_SEG_DIV_PT_ON_LINE",
      "templateKey": "TPL_H1_PARAM_B_T_INT_DIV_SUB",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-PARALLEL_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$1:2$로 내분할 때"
          }
        ],
        "goal": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "점 $C$가 직선 $l$ 위에 있으므로"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "선분 $AB$의 기울기는 $3$",
            "evidenceType": "IMPLIED",
            "justification": "수직 조건으로 기울기 설정 후 매개변수 좌표화"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "t=-3"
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
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.1,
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
      "현의 길이가 주어진 직선과 좌표축이 이루는 넓이"
    ],
    "content": "직선 $y=m(x+3)$과 원 $(x-3)^2+y^2=9$의 두 교점 $A, B$에 대하여 $\\overline{AB}=2\\sqrt{5}$일 때, 이 직선과 $x$축, $y$축으로 둘러싸인 부분의 넓이는? [5.1점]",
    "choices": [
      "$\\dfrac{3\\sqrt{2}}{4}$",
      "$\\sqrt{2}$",
      "$\\dfrac{5\\sqrt{2}}{4}$",
      "$\\dfrac{9\\sqrt{2}}{8}$",
      "$\\dfrac{3\\sqrt{2}}{2}$"
    ],
    "answer": "④",
    "solution": "원의 중심 $(3,0)$, 반지름 $3$이고 현의 반길이가 $\\sqrt{5}$이므로 중심에서 직선까지의 거리 $d$는 $d=\\sqrt{3^2-(\\sqrt{5})^2}=2$이다. 직선 $mx-y+3m=0$과 중심 $(3,0)$ 사이의 거리가 $2$이므로 $\\dfrac{|6m|}{\\sqrt{m^2+1}}=2 \\implies 36m^2=4(m^2+1) \\implies 32m^2=4 \\implies |m|=\\dfrac{\\sqrt{2}}{4}$이다. 직선의 $x$절편은 $-3$, $y$절편은 $3m$이므로 넓이는 $\\dfrac{1}{2}\\cdot3\\cdot|3m|=\\dfrac{9}{2}\\cdot\\dfrac{\\sqrt{2}}{4}=\\dfrac{9\\sqrt{2}}{8}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선 y=m(x+3)과 원 (x-3)^2+y^2=9의 두 교점 A, B의 현 AB 길이 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q19"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 길이 피타고라스, 중심-직선 거리 방정식, 축 절편 넓이 계산까지 결합된 상 문항이다.",
    "level": "상",
    "primaryMethod": "현의 길이로 중심-직선 거리 $d$를 구한 뒤 거리 공식으로 $|m|$을 구해 좌표축 절편 삼각형의 넓이를 계산한다.",
    "decisiveStep": "$d=2$로부터 $|m|=\\dfrac{\\sqrt{2}}{4}$를 구해 넓이 $\\dfrac{9\\sqrt{2}}{8}$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "현의 길이가 주어진 직선과 좌표축이 이루는 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CHORD_LEN_LINE_AXES_AREA",
      "templateKey": "TPL_H1_PYTH_D_FIND_M_AREA",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-DISTANCE_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|6m|}{\\sqrt{m^2+1}}=2"
          }
        ],
        "goal": [
          {
            "term": "절편",
            "src": "solution",
            "quote": "x$절편은 $-3$"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "d=\\sqrt{3^2-(\\sqrt{5})^2}=2",
            "evidenceType": "IMPLIED",
            "justification": "반지름과 반현 길이로 중심-현 거리 계산"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "부분의 넓이"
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
    "points": 5.2,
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
      "직선에 대한 직선의 대칭이동"
    ],
    "content": "직선 $l: x-y-2=0$을 직선 $y=2x-2$에 대하여 대칭이동한 직선을 $l'$이라 할 때, 직선 $l'$의 방정식은? [5.2점]",
    "choices": [
      "$y=5x-2$",
      "$y=\\dfrac{11}{2}x-2$",
      "$y=6x-2$",
      "$y=\\dfrac{13}{2}x-2$",
      "$y=7x-2$"
    ],
    "answer": "⑤",
    "solution": "두 직선 $y=x-2$와 $y=2x-2$의 교점은 $E(0,-2)$이다. 직선 $l$ 위의 점 $T(2,0)$에서 대칭축 $y=2x-2$에 내린 수선은 $y=-\\dfrac{1}{2}(x-2)$이고, 대칭축과의 교점 $H$는 $-\\dfrac{1}{2}x+1=2x-2 \\implies x=\\dfrac{6}{5}, y=\\dfrac{2}{5}$이다. $H$가 $TT'$의 중점이므로 대칭이동한 점은 $T'\\left(2\\cdot\\dfrac{6}{5}-2, 2\\cdot\\dfrac{2}{5}-0\\right)=\\left(\\dfrac{2}{5},\\dfrac{4}{5}\\right)$이다. 직선 $l'$은 $E(0,-2)$와 $T'\\left(\\dfrac{2}{5},\\dfrac{4}{5}\\right)$를 지나므로 기울기는 $\\dfrac{4/5-(-2)}{2/5-0}=7$이고 방정식은 $y=7x-2$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반 직선에 대한 점의 대칭이동을 수직·중점 조건으로 구하고 교점과 연결해야 하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "두 직선의 고정 교점 $E$를 구하고 직선 $l$ 위 한 점 $T$를 대칭축에 대해 대칭이동한 점 $T'$을 구해 직선 $l'$을 세운다.",
    "decisiveStep": "중점과 수직 조건으로 $T'\\left(\\dfrac{2}{5},\\dfrac{4}{5}\\right)$를 구해 $E(0,-2)$와 이어 $y=7x-2$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "직선에 대한 직선의 대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_REFLECT_OVER_LINE",
      "templateKey": "TPL_H1_FIXED_INTERSECT_AND_SYM_PT",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동한 직선"
          }
        ],
        "goal": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "교점은 $E(0,-2)$"
          }
        ],
        "method": [
          {
            "term": "수직이등분선",
            "src": "solution",
            "quote": "H$가 $TT'$의 중점",
            "evidenceType": "IMPLIED",
            "justification": "대칭축이 선분 TT'의 수직이등분선임을 이용"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는 $\\dfrac{4/5-(-2)}{2/5-0}=7$"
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
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "x축과 이루는 각이 주어진 원의 접선"
    ],
    "content": "서술형 1. $x$축의 양의 방향과 이루는 각의 크기가 $30^\\circ$이고, 원 $x^2+y^2=12$에 접하는 직선의 방정식을 구하시오. [4점]",
    "choices": [],
    "answer": "$y=\\dfrac{\\sqrt{3}}{3}x+4$ 또는 $y=\\dfrac{\\sqrt{3}}{3}x-4$",
    "solution": "직선의 기울기가 $\\tan30^\\circ=\\dfrac{\\sqrt{3}}{3}$이므로 접선을 $y=\\dfrac{\\sqrt{3}}{3}x+c$, 즉 $x-\\sqrt{3}y+\\sqrt{3}c=0$이라 하자. 원점 $(0,0)$에서 직선까지의 거리가 반지름 $2\\sqrt{3}$과 같으므로 $\\dfrac{|\\sqrt{3}c|}{\\sqrt{1^2+(-\\sqrt{3})^2}}=2\\sqrt{3} \\implies \\dfrac{\\sqrt{3}|c|}{2}=2\\sqrt{3} \\implies |c|=4$이다. 따라서 구하는 직선의 방정식은 $y=\\dfrac{\\sqrt{3}}{3}x+4$ 또는 $y=\\dfrac{\\sqrt{3}}{3}x-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각비 $\\tan30^\\circ$로 기울기를 구하고 거리 공식으로 두 접선을 모두 찾는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\tan30^\\circ$으로 접선의 기울기를 구한 뒤 원점-직선 거리=반지름 공식으로 $y$절편을 구한다.",
    "decisiveStep": "$\\dfrac{\\sqrt{3}|c|}{2}=2\\sqrt{3}$에서 $c=\\pm4$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "x축과 이루는 각이 주어진 원의 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TANGENT_GIVEN_ANGLE",
      "templateKey": "TPL_H1_TAN_SLOPE_DIST_EQ_R",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접하는 직선"
          }
        ],
        "goal": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "직선의 기울기가 $\\tan30^\\circ"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|\\sqrt{3}c|}{\\sqrt{1^2+(-\\sqrt{3})^2}}=2\\sqrt{3}",
            "evidenceType": "IMPLIED",
            "justification": "중심-직선 거리=반지름 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $2\\sqrt{3}$"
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
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "두 원이 직선에 대하여 대칭일 조건"
    ],
    "content": "서술형 2. 두 원 $x^2-4x+y^2-6y+12=0$, $x^2-8x+y^2-2y+16=0$이 직선 $y=ax+b$에 대하여 대칭이 될 때, $ab$의 값을 구하시오. (단, $a, b$는 상수) [5점]",
    "choices": [],
    "answer": "$ab=-1$",
    "solution": "두 원을 표준형으로 고치면 $(x-2)^2+(y-3)^2=1$, $(x-4)^2+(y-1)^2=1$이다. 두 원의 반지름이 $1$로 같으므로 대칭축은 두 중심 $(2,3)$, $(4,1)$을 잇는 선분의 수직이등분선이다. 중점은 $(3,2)$이고 두 중심을 잇는 직선의 기울기는 $\\dfrac{1-3}{4-2}=-1$이므로 대칭축의 기울기는 $1$이다. 따라서 직선은 $y-2=1\\cdot(x-3)$, 즉 $y=x-1$이므로 $a=1, b=-1$이고 $ab=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형으로 반지름 일치를 확인하고 두 중심의 수직이등분선을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "반지름이 같은 두 원의 대칭축이 두 중심을 잇는 선분의 수직이등분선임을 이용해 직선의 방정식을 구한다.",
    "decisiveStep": "중심 $(2,3), (4,1)$의 수직이등분선 $y=x-1$을 구해 $ab=-1$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "두 원이 직선에 대하여 대칭일 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_CIRCLES_SYMMETRY_AXIS",
      "templateKey": "TPL_H1_PERP_BISECTOR_OF_CENTERS",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-PARALLEL_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "수직이등분선",
            "src": "solution",
            "quote": "선분의 수직이등분선"
          }
        ],
        "goal": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점은 $(3,2)$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(x-2)^2+(y-3)^2=1",
            "evidenceType": "IMPLIED",
            "justification": "원의 중심과 반지름을 찾기 위한 표준형 변환"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "ab=-1"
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
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5.0,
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
      "외분점과 내분점을 연쇄 적용한 좌표 구하기"
    ],
    "content": "서술형 3. 세 점 $A(a+2,0)$, $B(12,b-3)$, $C(-2a,b+4)$에 대하여 선분 $\\overline{AB}$를 $4:1$로 외분하는 점의 좌표가 $(15,-4)$이고 선분 $\\overline{BC}$를 $4:3$으로 내분하는 점의 좌표가 $(x,y)$이다. $x+y$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$5$",
    "solution": "선분 $AB$를 $4:1$로 외분하는 점의 좌표는 $\\left(\\dfrac{4\\cdot12-(a+2)}{4-1},\\dfrac{4(b-3)-0}{4-1}\\right)=(15,-4)$이다. $\\dfrac{46-a}{3}=15 \\implies a=1$, $\\dfrac{4(b-3)}{3}=-4 \\implies b=0$이다. 따라서 $B(12,-3)$, $C(-2,4)$이므로 선분 $BC$를 $4:3$으로 내분하는 점은 $(x,y)=\\left(\\dfrac{3\\cdot12+4\\cdot(-2)}{7},\\dfrac{3\\cdot(-3)+4\\cdot4}{7}\\right)=\\left(\\dfrac{28}{7},\\dfrac{7}{7}\\right)=(4,1)$이다. 그러므로 $x+y=4+1=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분점과 외분점 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분점 공식과 내분점 공식의 부호 및 비율 순서를 정확히 구분해 연쇄 계산하는 서술형이다.",
    "level": "상",
    "primaryMethod": "외분점 공식으로 미정계수 $a, b$를 먼저 구한 뒤 확정된 두 점 $B, C$에 내분점 공식을 적용한다.",
    "decisiveStep": "$a=1, b=0$을 구해 $B(12,-3), C(-2,4)$의 $4:3$ 내분점 $(4,1)$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "외분점과 내분점을 연쇄 적용한 좌표 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_EXT_DIV_THEN_INT_DIV",
      "templateKey": "TPL_H1_FIND_AB_BY_EXT_THEN_INT",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "$4:1$로 외분하는 점"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "a=1"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$4:3$으로 내분하는 점",
            "evidenceType": "IMPLIED",
            "justification": "내분점 좌표 공식 순차 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "4\\cdot12-(a+2)"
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
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "정점을 지나는 직선과 원점 사이 거리의 최댓값"
    ],
    "content": "서술형 4. 원점과 직선 $x+5y-5+k(x-y)=0$ 사이의 거리를 $f(k)$라 할 때, $f(k)$의 최댓값을 구하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{5\\sqrt{2}}{6}$",
    "solution": "직선을 정리하면 $(1+k)x+(5-k)y-5=0$이다. 원점과 이 직선 사이의 거리는 $f(k)=\\dfrac{5}{\\sqrt{(1+k)^2+(5-k)^2}}$이다. 분모의 근호 안은 $(1+k)^2+(5-k)^2=2k^2-8k+26=2(k-2)^2+18$이므로 $k=2$일 때 최솟값 $18$을 갖는다. 따라서 $f(k)$의 최댓값은 $\\dfrac{5}{\\sqrt{18}}=\\dfrac{5\\sqrt{2}}{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 직선의 원점 거리 식 분모를 완전제곱식으로 최소화하여 거리의 최댓값을 구하는 서술형이다.",
    "level": "중",
    "primaryMethod": "원점과 직선 사이 거리 공식에서 분모의 $k$에 대한 이차식을 완전제곱식으로 정리해 최솟값을 찾는다.",
    "decisiveStep": "$2(k-2)^2+18$의 최솟값 $18$로부터 거리 최댓값 $\\dfrac{5\\sqrt{2}}{6}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "정점을 지나는 직선과 원점 사이 거리의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARAM_LINE_MAX_DIST_ORIGIN",
      "templateKey": "TPL_H1_COMPLETE_SQ_DENOM_MIN",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_기말_고1_유사_Q24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "f(k)=\\dfrac{5}{\\sqrt{(1+k)^2+(5-k)^2}}"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 구하시오"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "2(k-2)^2+18",
            "evidenceType": "IMPLIED",
            "justification": "분모 이차식의 최솟값 판정을 위한 완전제곱식 변형"
          }
        ],
        "condition": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "\\dfrac{5}{\\sqrt{18}}=\\dfrac{5\\sqrt{2}}{6}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  }
];
