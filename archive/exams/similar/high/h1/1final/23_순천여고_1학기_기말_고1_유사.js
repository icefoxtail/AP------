/* 2023학년도 순천여고 고1 1학기 기말고사 유사시험지 */
window.examTitle = "23_순천여고_1학기_기말_고1_유사";
window.examDisplayTitle = "23_순천여고_1학기_기말_고1_유사";
window.examMeta = {
  "stem": "23_순천여고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/23_순천여고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100.0,
  "generatedAt": "2026-12-04"
};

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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리",
      "수직선 위 두 점 사이의 거리"
    ],
    "content": "수직선 위의 두 점 $A(a)$, $B(-2)$에 대하여 두 점 사이의 거리가 $5$일 때, 모든 $a$값의 합은? [3.6점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "②",
    "solution": "수직선 위의 두 점 $A(a)$, $B(-2)$ 사이의 거리가 $5$이므로 $|a-(-2)|=|a+2|=5$이다. 따라서 $a+2=5$ 또는 $a+2=-5$이므로 $a=3$ 또는 $a=-7$이다. 그러므로 모든 $a$의 값의 합은 $3+(-7)=-4$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "수직선 거리 공식 $|a-b|$를 바로 적용해 일차방정식 두 개를 푸는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "수직선 위 두 점 사이의 거리를 절댓값 방정식 $|a+2|=5$로 세워 두 해의 합을 구한다.",
    "decisiveStep": "$a+2=\\pm5$에서 $a=3, -7$을 구해 합 $-4$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "수직선 위 두 점 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_1D_DISTANCE_SUM",
      "templateKey": "TPL_H1_ABS_EQ_DIST_1D",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "두 점 사이의 거리"
          }
        ],
        "goal": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a+2=5$ 또는 $a+2=-5"
          }
        ],
        "method": [
          {
            "term": "수직선",
            "src": "stem",
            "quote": "수직선 위의 두 점",
            "evidenceType": "IMPLIED",
            "justification": "1차원 거리 공식 $|a-(-2)|=5$ 적용"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "모든 $a$값의 합"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선의 방정식",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 점을 지나는 직선의 방정식"
    ],
    "content": "두 점 $A(8,7)$, $B(-4,1)$을 지나는 직선이 점 $(a,5)$를 지날 때, $a$의 값은? [3.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "두 점 $A(8,7)$, $B(-4,1)$을 지나는 직선의 기울기는 $\\dfrac{1-7}{-4-8}=\\dfrac{-6}{-12}=\\dfrac{1}{2}$이다. 따라서 직선의 방정식은 $y-7=\\dfrac{1}{2}(x-8)$이다. 이 직선이 점 $(a,5)$를 지나므로 $5-7=\\dfrac{1}{2}(a-8) \\implies -4=a-8 \\implies a=4$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "두 점 기울기 공식과 한 점 대입만으로 바로 풀리는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "두 점을 지나는 직선의 기울기를 구해 직선의 방정식을 세운 뒤 점 $(a,5)$를 대입한다.",
    "decisiveStep": "기울기 $\\dfrac{1}{2}$을 구해 $5-7=\\dfrac{1}{2}(a-8)$에서 $a=4$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 점을 지나는 직선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_PTS_LINE_FIND_X",
      "templateKey": "TPL_H1_TWO_PT_SLOPE_SUB",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "직선의 기울기는 $\\dfrac{1-7}{-4-8}"
          }
        ],
        "goal": [
          {
            "term": "직선의방정식",
            "src": "solution",
            "quote": "직선의 방정식은 $y-7=\\dfrac{1}{2}(x-8)$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "점 $(a,5)$를 지나므로",
            "evidenceType": "IMPLIED",
            "justification": "직선 방정식에 지나는 점의 좌표 대입"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-4=a-8"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "축과 원점 대칭이동으로 만든 삼각형의 넓이"
    ],
    "content": "점 $(4,-3)$을 $x$축, $y$축, 원점에 대하여 대칭이동한 점을 각각 $P, Q, R$이라 할 때, 삼각형 $PQR$의 넓이는? [3.6점]",
    "choices": [
      "$18$",
      "$24$",
      "$28$",
      "$32$",
      "$36$"
    ],
    "answer": "②",
    "solution": "점 $(4,-3)$을 $x$축에 대하여 대칭이동하면 $P(4,3)$, $y$축에 대하여 대칭이동하면 $Q(-4,-3)$, 원점에 대하여 대칭이동하면 $R(-4,3)$이다. 선분 $QR$의 길이는 $3-(-3)=6$, 선분 $RP$의 길이는 $4-(-4)=8$이고 $\\angle R=90^\\circ$이므로 삼각형 $PQR$의 넓이는 $\\dfrac{1}{2}\\times6\\times8=24$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점의 대칭이동 공식에 좌표를 넣고 직각삼각형 넓이를 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "$x$축, $y$축, 원점 대칭이동 좌표를 각각 구해 직각삼각형 $PQR$의 밑변과 높이를 계산한다.",
    "decisiveStep": "$P(4,3), Q(-4,-3), R(-4,3)$에서 두 직각변 $6, 8$로 넓이 $24$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "축과 원점 대칭이동으로 만든 삼각형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REFLECT_3PTS_TRI_AREA",
      "templateKey": "TPL_H1_SYM_RECT_HALF_AREA",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q03",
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
            "term": "직각삼각형",
            "src": "solution",
            "quote": "\\angle R=90^\\circ"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "넓이는 $\\dfrac{1}{2}\\times6\\times8=24$",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형 밑변·높이 곱으로 넓이 계산"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "3-(-3)=6"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 평행과 수직",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 평행과 수직",
      "두 직선이 평행할 조건(일치 제외)"
    ],
    "content": "두 직선 $y=(a-5)x+a+2$, $y=\\dfrac{6}{a}x+a^2$이 만나는 점이 없게 하도록 하는 상수 $a$의 값들의 합은? [3.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "두 직선이 만나지 않으려면 기울기가 같고 $y$절편이 달라야 한다. $a-5=\\dfrac{6}{a}$ ($a\\ne0$)에서 $a^2-5a-6=0 \\implies (a-6)(a+1)=0$이므로 $a=6$ 또는 $a=-1$이다. $a=6$일 때 두 직선은 $y=x+8$, $y=x+36$으로 평행하여 만나지 않는다. $a=-1$일 때 두 직선은 모두 $y=-6x+1$이 되어 일치하므로 무수히 많은 점에서 만난다. 따라서 조건을 만족시키는 $a$는 $6$뿐이므로 합은 $6$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "기울기 일치 방정식의 두 근 중 두 직선이 완전히 겹치는 근을 걸러내야 하는 함정 문항이다.",
    "level": "중",
    "primaryMethod": "두 직선의 기울기가 같다는 이차방정식을 푼 뒤 $y$절편이 달라 일치하지 않는 $a$만 선별한다.",
    "decisiveStep": "$a=-1$일 때 두 직선이 일치함을 확인해 제외하고 $a=6$만 채택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "두 직선이 평행할 조건(일치 제외)"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_LINES_DISJOINT_PARAM",
      "templateKey": "TPL_H1_PARALLEL_NOT_IDENTICAL",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기가 같고"
          }
        ],
        "goal": [
          {
            "term": "평행",
            "src": "solution",
            "quote": "평행하여"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(a-6)(a+1)=0",
            "evidenceType": "IMPLIED",
            "justification": "기울기 등식을 이차방정식으로 변환해 풀이"
          }
        ],
        "condition": [
          {
            "term": "절편",
            "src": "solution",
            "quote": "y$절편이 달라야 한다"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 일반형을 표준형으로 변형"
    ],
    "content": "원 $x^2+y^2-8x+6y=0$의 중심을 $(a,b)$라 하고 반지름을 $r$이라 할 때, $a+b+r$의 값은? [3.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$x^2-8x+y^2+6y=0$을 완전제곱식으로 변형하면 $(x-4)^2-16+(y+3)^2-9=0 \\implies (x-4)^2+(y+3)^2=25$이다. 따라서 중심은 $(4,-3)$, 반지름은 $r=5$이므로 $a=4, b=-3, r=5$이다. 그러므로 $a+b+r=4+(-3)+5=6$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 일반형을 완전제곱식으로 변형해 중심과 반지름을 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "원의 일반형을 완전제곱식으로 고쳐 표준형에서 중심 $(a,b)$와 반지름 $r$을 읽는다.",
    "decisiveStep": "$(x-4)^2+(y+3)^2=25$에서 $a=4, b=-3, r=5$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "원의 일반형을 표준형으로 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_GENERAL_TO_STD",
      "templateKey": "TPL_H1_COMPLETE_SQ_CENTER_R",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $x^2+y^2-8x+6y=0$"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름을 $r$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "완전제곱식으로 변형하면",
            "evidenceType": "NAMED",
            "justification": "표준형 변환을 위한 완전제곱식 정리"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "b=-3"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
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
      "x축과 y축에 동시에 접하는 원"
    ],
    "content": "점 $(3,1)$을 지나고 $x$축과 $y$축에 동시에 접하는 두 원이 있다. 이 두 원의 반지름의 길이의 합은? [4점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "점 $(3,1)$은 제1사분면의 점이므로 $x$축과 $y$축에 동시에 접하는 원의 중심은 $(r,r)$ ($r\\gt0$)이다. 이 원이 점 $(3,1)$을 지나므로 $(3-r)^2+(1-r)^2=r^2$이다. 전개하면 $r^2-8r+10=0$이고 판별식 $D/4=16-10=6\\gt0$이며 두 근의 합과 곱이 모두 양수이므로 두 양수 근이 존재한다. 근과 계수의 관계에 의하여 두 원의 반지름의 길이의 합은 $8$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "사분면 조건으로 중심 $(r,r)$을 설정하고 이차방정식의 두 근의 합을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "제1사분면 위 두 축에 동시 접하는 원의 중심을 $(r,r)$로 두고 지난 점 대입 방정식에서 두 반지름의 합을 구한다.",
    "decisiveStep": "$r^2-8r+10=0$이 두 양의 실근을 가짐을 확인해 합 $8$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "x축과 y축에 동시에 접하는 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_TANGENT_BOTH_AXES",
      "templateKey": "TPL_H1_QUADRANT_R_R_TWO_SUM",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "접하는 두 원"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이의 합"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED",
            "justification": "r에 대한 이차방정식 두 근의 합 계산"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D/4=16-10=6\\gt0$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.0,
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
      "항상 성립하는 이차부등식"
    ],
    "content": "부등식 $x^2+2ax-a+12\\ge0$이 모든 실수 $x$에서 성립하도록 하는 실수 $a$의 최댓값은? [4점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "아래로 볼록한 이차함수 $y=x^2+2ax-a+12$가 모든 실수 $x$에서 $0$ 이상이려면 판별식 $D/4\\le0$이어야 한다. $D/4=a^2-(-a+12)=a^2+a-12\\le0 \\implies (a+4)(a-3)\\le0$이다. 따라서 $-4\\le a\\le3$이므로 실수 $a$의 최댓값은 $3$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "절대부등식 조건 $D\\le0$을 세우고 $a$에 대한 이차부등식을 푸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "모든 실수에서 이차부등식이 $0$ 이상일 조건을 판별식 $D\\le0$으로 바꾸어 $a$의 범위를 구한다.",
    "decisiveStep": "$(a+4)(a-3)\\le0$에서 $-4\\le a\\le3$을 얻어 최댓값 $3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "항상 성립하는 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_ALWAYS_NONNEG",
      "templateKey": "TPL_H1_DISC_LE_ZERO_PARAM",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "부등식 $x^2+2ax-a+12\\ge0$"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(a+4)(a-3)\\le0"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D/4\\le0$",
            "evidenceType": "NAMED",
            "justification": "이차식의 x축 접함·위쪽 위치 조건 판정"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-4\\le a\\le3"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
      "직선 위에서 두 정점과 같은 거리에 있는 점"
    ],
    "content": "두 점 $A(1,-1)$, $B(2,3)$에서 같은 거리에 있고 직선 $y=x+2$ 위에 있는 점 $P(\\alpha,\\beta)$일 때, $\\alpha+\\beta$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "점 $P(\\alpha,\\beta)$가 직선 $y=x+2$ 위에 있으므로 $\\beta=\\alpha+2$이다. $\\overline{PA}^2=\\overline{PB}^2$이므로 $(\\alpha-1)^2+(\\alpha+3)^2=(\\alpha-2)^2+(\\alpha-1)^2$이다. 양변에서 $(\\alpha-1)^2$을 소거하면 $(\\alpha+3)^2=(\\alpha-2)^2$이므로 $\\alpha^2+6\\alpha+9=\\alpha^2-4\\alpha+4 \\implies 10\\alpha=-5 \\implies \\alpha=-\\dfrac{1}{2}$이다. 따라서 $\\beta=-\\dfrac{1}{2}+2=\\dfrac{3}{2}$이므로 $\\alpha+\\beta=1$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "직선식을 대입해 문자를 하나로 줄인 뒤 거리 제곱 등식을 푸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "직선 위 점의 좌표를 $(\\alpha, \\alpha+2)$로 두고 두 점까지의 거리 제곱 등식을 풀어 $\\alpha, \\beta$를 구한다.",
    "decisiveStep": "$(\\alpha+3)^2=(\\alpha-2)^2$에서 $\\alpha=-\\dfrac{1}{2}, \\beta=\\dfrac{3}{2}$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "직선 위에서 두 정점과 같은 거리에 있는 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_EQUIDISTANT_ON_LINE",
      "templateKey": "TPL_H1_DIST_SQ_EQ_LINE_SUB",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "같은 거리에 있고"
          }
        ],
        "goal": [
          {
            "term": "직선의방정식",
            "src": "stem",
            "quote": "직선 $y=x+2$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "\\beta=\\alpha+2",
            "evidenceType": "IMPLIED",
            "justification": "직선 위 점의 좌표를 한 문자로 표현"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "10\\alpha=-5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.0,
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
      "대칭이동한 직선이 원의 지름이 될 조건"
    ],
    "content": "직선 $y=3x+2$를 $y$축에 대하여 대칭이동한 직선이 원 $(x-a)^2+(y-5)^2=16$과 만나는 두 점을 $A, B$라 하자. $\\overline{AB}=8$일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$"
    ],
    "answer": "④",
    "solution": "직선 $y=3x+2$를 $y$축에 대하여 대칭이동하면 $y=-3x+2$이다. 원 $(x-a)^2+(y-5)^2=16$의 반지름은 $4$이므로 지름은 $8$이다. $\\overline{AB}=8$이므로 선분 $AB$는 원의 지름이고 중심 $(a,5)$는 직선 $y=-3x+2$ 위에 있다. 따라서 $5=-3a+2 \\implies -3a=3 \\implies a=-1$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선의 위치 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 길이가 지름과 같을 때 직선이 원의 중심을 지난다는 성질을 활용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "$y$축 대칭이동한 직선이 원의 지름($\\overline{AB}=2r$)을 이룸을 파악해 중심 $(a,5)$를 직선식에 대입한다.",
    "decisiveStep": "$\\overline{AB}=8=2r$이므로 중심 $(a,5)$가 $y=-3x+2$ 위에 있어 $a=-1$임을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "대칭이동한 직선이 원의 지름이 될 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REFLECT_LINE_CHORD_DIAM",
      "templateKey": "TPL_H1_CHORD_EQ_2R_CENTER_ON",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-12-REFLECTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "$y$축에 대하여 대칭이동"
          }
        ],
        "goal": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "5=-3a+2"
          }
        ],
        "method": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름은 $4$이므로 지름은 $8$",
            "evidenceType": "IMPLIED",
            "justification": "현의 길이와 지름 비교로 중심 통과 판정"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "y=-3x+2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식과 사차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차방정식과 사차방정식",
      "삼차방정식의 두 허근과 켤레복소수 식의 값"
    ],
    "content": "삼차방정식 $x^3-2x^2+2x+5=0$의 서로 다른 두 허근을 $\\alpha, \\beta$라 할 때, $\\alpha\\overline{\\beta}+\\overline{\\alpha}\\beta$의 값은? (단, $\\overline{\\alpha}, \\overline{\\beta}$는 각각 $\\alpha, \\beta$의 켤레복소수이다.) [4점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$x=-1$을 대입하면 $-1-2-2+5=0$이므로 $x^3-2x^2+2x+5=(x+1)(x^2-3x+5)=0$이다. 두 허근 $\\alpha, \\beta$는 이차방정식 $x^2-3x+5=0$의 두 근이므로 $\\alpha+\\beta=3$, $\\alpha\\beta=5$이다. 실계수 방정식의 두 허근은 서로 켤레복소수이므로 $\\overline{\\alpha}=\\beta, \\overline{\\beta}=\\alpha$이다. 따라서 $\\alpha\\overline{\\beta}+\\overline{\\alpha}\\beta=\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=3^2-2\\cdot5=-1$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "인수분해, 실계수 켤레근 성질, 곱셈공식 변형을 결합해야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "조립제법으로 삼차방정식을 인수분해해 이차방정식에서 두 허근의 합·곱을 구하고 켤레복소수 성질로 대칭식을 계산한다.",
    "decisiveStep": "$\\overline{\\alpha}=\\beta, \\overline{\\beta}=\\alpha$를 이용해 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=-1$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식의 두 허근과 켤레복소수 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_IMAG_ROOTS_CONJ_SYM",
      "templateKey": "TPL_H1_FACTOR_CONJ_VIETA_SQ",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-06-ROOT_COEFFICIENT_RELATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "켤레복소수"
          }
        ],
        "goal": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "\\alpha+\\beta=3$, $\\alpha\\beta=5$"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x+1)(x^2-3x+5)=0",
            "evidenceType": "IMPLIED",
            "justification": "인수정리로 삼차식을 일차식과 이차식 곱으로 분해"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "서로 다른 두 허근"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.0,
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
      "내분점을 지나고 수직인 직선의 방정식"
    ],
    "content": "두 점 $A(-1,5)$, $B(5,-1)$을 이은 선분 $AB$를 $2:1$로 내분하는 점을 $C$라 하자. 직선 $ax+by-2=0$이 직선 $AB$에 수직이고 점 $C$를 지날 때, 상수 $a, b$에 대하여 $a+b$의 값은? [4점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "선분 $AB$를 $2:1$로 내분하는 점 $C$는 $\\left(\\dfrac{1\\cdot(-1)+2\\cdot5}{3},\\dfrac{1\\cdot5+2\\cdot(-1)}{3}\\right)=(3,1)$이다. 직선 $AB$의 기울기는 $\\dfrac{-1-5}{5-(-1)}=-1$이므로 이에 수직인 직선의 기울기는 $1$이다. 점 $C(3,1)$을 지나고 기울기가 $1$인 직선은 $y-1=x-3$, 즉 $x-y-2=0$이다. 직선 $ax+by-2=0$과 계수를 비교하면 $a=1, b=-1$이므로 $a+b=0$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "내분점 공식과 수직 기울기 조건으로 직선 일반형을 세우는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "내분점 $C$의 좌표와 직선 $AB$에 수직인 기울기를 구해 직선 일반형 계수를 비교한다.",
    "decisiveStep": "$C(3,1)$을 지나고 기울기가 $1$인 직선 $x-y-2=0$을 구해 $a=1, b=-1$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "내분점을 지나고 수직인 직선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERP_AT_DIV_PT_COEFF",
      "templateKey": "TPL_H1_INT_DIV_PERP_GEN_FORM",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-09-COORDINATE_METRIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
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
            "term": "직선의방정식",
            "src": "solution",
            "quote": "x-y-2=0"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "직선 $AB$의 기울기는",
            "evidenceType": "IMPLIED",
            "justification": "수직 조건으로 기울기 곱 -1 적용"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "계수를 비교하면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.0,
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
      "평행이동한 직선과 원이 만날 조건"
    ],
    "content": "직선 $x+3y-4=0$을 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $k$만큼 평행이동한 직선이 원 $(x-2)^2+(y-1)^2=10$과 만나도록 하는 정수 $k$의 개수는? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "직선 $x+3y-4=0$을 $x$축 방향으로 $1$, $y$축 방향으로 $k$만큼 평행이동하면 $(x-1)+3(y-k)-4=0 \\implies x+3y-5-3k=0$이다. 원 $(x-2)^2+(y-1)^2=10$의 중심 $(2,1)$에서 이 직선까지의 거리가 반지름 $\\sqrt{10}$ 이하이어야 하므로 $\\dfrac{|2+3-5-3k|}{\\sqrt{1^2+3^2}}=\\dfrac{|-3k|}{\\sqrt{10}}\\le\\sqrt{10} \\implies |3k|\\le10$이다. 따라서 $-\\dfrac{10}{3}\\le k\\le\\dfrac{10}{3}$이므로 정수 $k$는 $-3,-2,-1,0,1,2,3$의 $7$개이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "직선 평행이동 부호 처리와 원-직선 교차 조건($d\\le r$)을 결합해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동한 직선의 방정식을 세운 뒤 원의 중심에서 직선까지의 거리가 반지름 이하라는 부등식을 푼다.",
    "decisiveStep": "$\\dfrac{|-3k|}{\\sqrt{10}}\\le\\sqrt{10}$에서 $|3k|\\le10$을 풀어 정수 $7$개를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "평행이동한 직선과 원이 만날 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TRANS_LINE_MEET_CIRCLE",
      "templateKey": "TPL_H1_LINE_SHIFT_DIST_LE_R",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-12-TRANSLATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동한 직선"
          }
        ],
        "goal": [
          {
            "term": "절댓값부등식",
            "src": "solution",
            "quote": "|3k|\\le10"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|2+3-5-3k|}{\\sqrt{1^2+3^2}}",
            "evidenceType": "IMPLIED",
            "justification": "중심에서 직선까지의 거리가 반지름 이하인 조건 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "(x-1)+3(y-k)-4=0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.0,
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
      "정점을 지나는 직선과 원점 사이 거리의 최댓값"
    ],
    "content": "원점 $O(0,0)$과 직선 $k(x+y)-2x+6y+4=0$ 사이의 거리는 $k=a$일 때 최댓값 $b$를 갖는다. 두 상수 $a, b$에 대하여 $\\dfrac{a^2}{b^2}$의 값은? (단, $k$는 실수이다.) [4점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "직선을 정리하면 $(k-2)x+(k+6)y+4=0$이다. 원점 $O(0,0)$에서 이 직선까지의 거리는 $\\dfrac{4}{\\sqrt{(k-2)^2+(k+6)^2}}$이다. 분모의 근호 안을 정리하면 $(k-2)^2+(k+6)^2=2k^2+8k+40=2(k+2)^2+32$이다. 분자가 일정하므로 $k=-2$일 때 거리가 최대이고, 이때 $a=-2$, $b=\\dfrac{4}{\\sqrt{32}}=\\dfrac{1}{\\sqrt{2}}$이다. 따라서 $\\dfrac{a^2}{b^2}=\\dfrac{(-2)^2}{(1/\\sqrt{2})^2}=\\dfrac{4}{1/2}=8$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "점과 직선 사이 거리 식의 분모가 이차식임을 파악하고 완전제곱식으로 최대 거리를 구하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "원점과 직선 사이 거리 공식에서 분모의 $k$에 대한 이차식을 완전제곱식으로 정리해 최솟값을 찾는다.",
    "decisiveStep": "$2(k+2)^2+32$에서 $k=a=-2$, 최댓값 $b=\\dfrac{1}{\\sqrt{2}}$를 구한다.",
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
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{4}{\\sqrt{(k-2)^2+(k+6)^2}}"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값 $b$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "2(k+2)^2+32",
            "evidenceType": "IMPLIED",
            "justification": "분모 근호 안 이차식의 최솟값 판정"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "(k-2)x+(k+6)y+4=0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "평행선 닮음과 넓이의 비를 이용한 좌표 구하기"
    ],
    "content": "좌표평면 위에 세 점 $A(-3,0)$, $B(5,0)$, $C(1,4)$가 있다. 직선 $AB$ 위의 점 $D$에 대하여 점 $D$를 지나고 직선 $BC$에 평행한 직선이 직선 $AC$와 만나는 점을 $E$라 하자. 삼각형 $ABC$와 삼각형 $ADE$의 넓이의 비가 $16:1$이 되도록 하는 모든 점 $D$의 $x$좌표의 곱은? (단, 점 $D$는 점 $A$도 아니고 점 $B$도 아니다.) [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "점 $D$는 $x$축 위의 점이므로 $D(d,0)$이라 하자. $BC$와 $DE$가 평행하므로 $\\triangle ABC$와 $\\triangle ADE$는 닮음이고, 넓이의 비가 $16:1$이므로 닮음비는 $4:1$이다. $\\overline{AB}=5-(-3)=8$이므로 $\\overline{AD}=\\dfrac{1}{4}\\overline{AB}=2$이다. 즉 $|d-(-3)|=|d+3|=2$이므로 $d+3=2$ 또는 $d+3=-2$, 즉 $d=-1$ 또는 $d=-5$이다. 따라서 모든 점 $D$의 $x$좌표의 곱은 $(-1)\\times(-5)=5$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형의 방정식 종합 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 비에서 닮음비를 추론하고 직선 $AB$ 연장선 위 반대 방향 점까지 빠짐없이 구해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "평행선 조건으로 $\\triangle ABC\\sim\\triangle ADE$ 닮음비($4:1$)를 얻어 선분 $AD$ 길이의 두 위치(내부·연장선)를 구한다.",
    "decisiveStep": "$|d+3|=2$에서 $d=-1, -5$를 구해 곱 $5$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "도형의 방정식 종합",
      "l4": "평행선 닮음과 넓이의 비를 이용한 좌표 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARALLEL_SIMILAR_AREA_RATIO",
      "templateKey": "TPL_H1_SIMILAR_RATIO_1D_TWO_PTS",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "직선 $BC$에 평행한 직선"
          }
        ],
        "goal": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "|d+3|=2"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이의 비가 $16:1$",
            "evidenceType": "IMPLIED",
            "justification": "닮음 도형의 넓이 비는 닮음비의 제곱임을 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "(-1)\\times(-5)=5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.0,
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
      "원 위 삼각형의 넓이 최대가 되는 접선"
    ],
    "content": "원 $x^2+y^2=25$와 두 점 $A(0,-5)$, $B(4,3)$이 있다. 삼각형 $ABC$의 넓이가 최대가 되도록 원 위에 점 $C$를 잡을 때, 점 $C$에서의 접선의 방정식은 $ax-y+b=0$이다. $ab$의 값은? [4점]",
    "choices": [
      "$4\\sqrt{5}$",
      "$6\\sqrt{5}$",
      "$8\\sqrt{5}$",
      "$9\\sqrt{5}$",
      "$10\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "두 점 $A(0,-5)$, $B(4,3)$을 지나는 직선 $AB$의 기울기는 $\\dfrac{3-(-5)}{4-0}=2$이므로 방정식은 $2x-y-5=0$이다. 밑변 $AB$가 고정되어 있으므로 삼각형 $ABC$의 넓이가 최대이려면 점 $C$가 직선 $AB$와 평행하고 더 멀리 있는 접선의 접점이어야 한다. 기울기가 $2$인 접선을 $2x-y+k=0$이라 하면 원점에서의 거리가 반지름 $5$이므로 $\\dfrac{|k|}{\\sqrt{2^2+(-1)^2}}=5 \\implies |k|=5\\sqrt{5}$이다. 직선 $2x-y-5=0$에서 더 멀리 있는 접선은 $2x-y+5\\sqrt{5}=0$이므로 $a=2, b=5\\sqrt{5}$이다. 따라서 $ab=2\\cdot5\\sqrt{5}=10\\sqrt{5}$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 두 점의 좌표가 발문에 명시되어 있다. 넓이를 최대로 만드는 점과 접선은 풀이에서 구한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 최대 조건을 평행 접선 조건으로 전환하고 두 접선 중 더 먼 쪽을 골라야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "고정된 현 $AB$와 평행한 두 접선 중 직선 $AB$로부터 더 먼 접선을 점-직선 거리 공식으로 구한다.",
    "decisiveStep": "$2x-y+k=0$의 원점 거리 $5$에서 $k=\\pm5\\sqrt{5}$ 중 $2x-y+5\\sqrt{5}=0$을 선택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "원 위 삼각형의 넓이 최대가 되는 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MAX_TRI_AREA_CIRCLE_TANGENT",
      "templateKey": "TPL_H1_PARALLEL_TANGENT_FARTHER",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q15",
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
            "term": "최댓값",
            "src": "stem",
            "quote": "넓이가 최대"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|k|}{\\sqrt{2^2+(-1)^2}}=5",
            "evidenceType": "IMPLIED",
            "justification": "기울기 고정 접선의 원점-직선 거리=반지름 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "2x-y+5\\sqrt{5}=0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.4,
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
      "선분 OP를 지름으로 하는 원의 최소 넓이"
    ],
    "content": "직선 $y=mx$ $(m\\gt0)$이 직선 $3x+4y+25=0$과 만나는 점을 $P$라 할 때, 원점 $O$와 점 $P$를 지름의 양 끝점으로 하는 원을 $C$라 하자. 원 $C$의 넓이가 최소가 되도록 하는 $m$의 값을 $m$, 이때 원 $C$의 넓이의 최솟값을 $S$라 할 때, $mS$의 값은? [4.4점]",
    "choices": [
      "$\\dfrac{25}{3}\\pi$",
      "$\\dfrac{26}{3}\\pi$",
      "$9\\pi$",
      "$\\dfrac{28}{3}\\pi$",
      "$10\\pi$"
    ],
    "answer": "①",
    "solution": "원 $C$의 넓이가 최소이려면 지름 $\\overline{OP}$가 최소여야 하므로 점 $P$는 원점 $O$에서 직선 $3x+4y+25=0$에 내린 수선의 발이다. 직선 $3x+4y+25=0$의 기울기가 $-\\dfrac{3}{4}$이므로 수선 $OP$의 기울기는 $m=\\dfrac{4}{3}$이다. 이때 $\\overline{OP}=\\dfrac{|25|}{\\sqrt{3^2+4^2}}=5$이므로 원 $C$의 반지름은 $\\dfrac{5}{2}$이고 넓이의 최솟값은 $S=\\pi\\left(\\dfrac{5}{2}\\right)^2=\\dfrac{25}{4}\\pi$이다. 따라서 $mS=\\dfrac{4}{3}\\cdot\\dfrac{25}{4}\\pi=\\dfrac{25}{3}\\pi$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "원의 넓이 최소 조건을 수선의 발 최단 거리로 해석해 기울기와 넓이를 함께 구하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "지름 $\\overline{OP}$가 최소일 때가 원점에서 직선에 내린 수선의 발임을 이용해 기울기 $m$과 최솟값 $S$를 구한다.",
    "decisiveStep": "$m=\\dfrac{4}{3}$과 $\\overline{OP}=5$로부터 $S=\\dfrac{25}{4}\\pi$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "선분 OP를 지름으로 하는 원의 최소 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DIAMETER_OP_MIN_AREA",
      "templateKey": "TPL_H1_PERP_FOOT_MIN_DIAM",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-DISTANCE_ANGLE",
      "H15-SA-10-PARALLEL_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|25|}{\\sqrt{3^2+4^2}}=5"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름은 $\\dfrac{5}{2}$"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "수선 $OP$의 기울기는 $m=\\dfrac{4}{3}$",
            "evidenceType": "IMPLIED",
            "justification": "수직 조건으로 수선의 기울기 도출"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이의 최솟값"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
      "수직 조건과 대칭이동을 이용한 최단거리"
    ],
    "content": "좌표평면 위에 세 점 $A(2,3)$, $B(4,-3)$, $C(8,0)$이 있다. $x$축 위의 점 $P$와 $y$축 위의 점 $Q$에 대하여 $BP\\perp CP$일 때, $\\overline{AQ}+\\overline{QP}$의 최솟값은? [4.4점]",
    "choices": [
      "$2\\sqrt{5}$",
      "$3\\sqrt{5}$",
      "$4\\sqrt{5}$",
      "$5\\sqrt{5}$",
      "$6\\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "$C(8,0)$과 $P$가 모두 $x$축 위의 점이므로 $BP\\perp CP$이려면 $BP$가 $x$축에 수직이어야 한다. 따라서 $P(4,0)$이다. 점 $Q$는 $y$축 위의 점이므로 점 $A(2,3)$을 $y$축에 대하여 대칭이동한 점을 $A'(-2,3)$이라 하면 $\\overline{AQ}=\\overline{A'Q}$이다. 따라서 $\\overline{AQ}+\\overline{QP}=\\overline{A'Q}+\\overline{QP}$의 최솟값은 $\\overline{A'P}=\\sqrt{(4-(-2))^2+(0-3)^2}=\\sqrt{36+9}=\\sqrt{45}=3\\sqrt{5}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 점 A(2,3), B(4,-3), C(8,0)과 x축 위 P, y축 위 Q의 최단경로 꺾인 선분 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$BP\\perp CP$ 조건에서 $P$의 좌표를 확정하고 대칭이동으로 꺾인 선분 합 최솟값을 구하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "수직 조건으로 $x$축 위 점 $P$의 좌표를 먼저 확정한 뒤 $y$축 대칭이동으로 최단 경로 거리를 구한다.",
    "decisiveStep": "$P(4,0)$과 $A'(-2,3)$ 사이의 거리 $3\\sqrt{5}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "수직 조건과 대칭이동을 이용한 최단거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERP_PT_AND_REFLECT_MIN",
      "templateKey": "TPL_H1_FIX_P_THEN_Y_REFLECT",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-12-REFLECTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "대칭이동한 점을 $A'(-2,3)$"
          }
        ],
        "goal": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\sqrt{(4-(-2))^2+(0-3)^2}"
          }
        ],
        "method": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "\\overline{AQ}+\\overline{QP}$의 최솟값",
            "evidenceType": "IMPLIED",
            "justification": "대칭이동 후 두 점 사이 직선거리로 최단경로 계산"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "A'(-2,3)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.4,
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
      "서로 수직인 두 접선의 교점과 기울기의 합"
    ],
    "content": "점 $P(t,2t)$에서 원 $x^2+y^2=10$에 그은 접선이 서로 수직일 때, 접선의 기울기의 합은? (단, 점 $P$는 제1사분면에 위치하고 원 밖의 점이다.) [4.4점]",
    "choices": [
      "$-2$",
      "$-\\dfrac{7}{3}$",
      "$-\\dfrac{8}{3}$",
      "$-3$",
      "$-\\dfrac{10}{3}$"
    ],
    "answer": "③",
    "solution": "원 $x^2+y^2=10$의 중심은 $O(0,0)$, 반지름은 $\\sqrt{10}$이다. 두 접선이 서로 수직이므로 원점과 두 접점, 점 $P$는 한 변의 길이가 $\\sqrt{10}$인 정사각형을 이룬다. 따라서 $\\overline{OP}=\\sqrt{10}\\cdot\\sqrt{2}=\\sqrt{20}$이므로 $t^2+(2t)^2=20 \\implies 5t^2=20 \\implies t=2$ ($t\\gt0$)이다. 즉 $P(2,4)$이고 기울기가 $m$인 접선 $mx-y+4-2m=0$이 원에 접하므로 $\\dfrac{|4-2m|}{\\sqrt{m^2+1}}=\\sqrt{10} \\implies (4-2m)^2=10(m^2+1) \\implies 6m^2+16m-6=0 \\implies 3m^2+8m-3=0$이다. 근과 계수의 관계에 의하여 접선의 기울기의 합은 $-\\dfrac{8}{3}$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "수직 접선 조건으로 정사각형 대각선 길이를 구해 $P$를 확정하고 접선 기울기 합까지 구하는 상 문항이다.",
    "level": "중",
    "primaryMethod": "두 접선이 수직일 때 중심-접점-점 $P$가 정사각형을 이룸을 이용해 $P$의 좌표를 구한 뒤 접선 기울기 방정식에 근과 계수의 관계를 적용한다.",
    "decisiveStep": "$t=2$, $P(2,4)$를 구해 $3m^2+8m-3=0$에서 기울기 합 $-\\dfrac{8}{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "서로 수직인 두 접선의 교점과 기울기의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ORTHO_TANGENTS_SLOPE_SUM",
      "templateKey": "TPL_H1_SQUARE_OP_DIST_TANG_M",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정사각형",
            "src": "solution",
            "quote": "정사각형을 이룬다"
          }
        ],
        "goal": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|4-2m|}{\\sqrt{m^2+1}}=\\sqrt{10}",
            "evidenceType": "IMPLIED",
            "justification": "접선 조건을 원점-직선 거리=반지름으로 방정식 수립"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-\\dfrac{8}{3}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.4,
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
      "직선의 평행이동과 이동량의 제곱합 최솟값"
    ],
    "content": "실수 $a, b$에 대하여 직선 $y=3x$를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하면 $y=3x+10$과 일치한다. $a^2+b^2$의 최솟값은? [4.4점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "직선 $y=3x$를 $x$축 방향으로 $a$, $y$축 방향으로 $b$만큼 평행이동하면 $y-b=3(x-a) \\implies y=3x-3a+b$이다. 이 직선이 $y=3x+10$과 일치하므로 $-3a+b=10$이다. $a^2+b^2$은 원점에서 직선 $-3a+b-10=0$ 위의 점 $(a,b)$까지의 거리의 제곱이므로 최솟값은 $\\left(\\dfrac{|-10|}{\\sqrt{(-3)^2+1^2}}\\right)^2=\\left(\\dfrac{10}{\\sqrt{10}}\\right)^2=10$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 평행이동 식에서 얻은 $a, b$의 관계식을 원점-직선 거리 기하 문제로 전환하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동 일치 조건으로 $a, b$의 일차 관계식을 세우고 원점에서 해당 직선까지의 최단 거리 제곱을 구한다.",
    "decisiveStep": "$-3a+b=10$에서 원점-직선 거리 제곱 $\\dfrac{100}{10}=10$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "직선의 평행이동과 이동량의 제곱합 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_SHIFT_MIN_SQ_SUM",
      "templateKey": "TPL_H1_SHIFT_REL_ORIGIN_DIST_SQ",
      "why": "high1.json(2015 수학(상) 도형의 이동) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-DISTANCE_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동하면"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값은"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|-10|}{\\sqrt{(-3)^2+1^2}}",
            "evidenceType": "IMPLIED",
            "justification": "a^2+b^2을 원점과 직선 위 점 거리 제곱으로 해석"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-3a+b=10"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차방정식과 이차함수의 관계",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "이차방정식과 이차함수의 관계",
      "포물선과 직선의 교점이 만드는 삼각형의 넓이"
    ],
    "content": "아래 그림과 같이 이차함수 $y=ax^2$ $(a\\gt0)$의 그래프와 직선 $y=2x+8$이 만나는 두 점 $A, B$의 $x$좌표를 각각 $\\alpha, \\beta$라 하자. 점 $B$에서 $x$축에 내린 수선의 발을 $H$, 점 $A$에서 선분 $BH$에 내린 수선의 발을 $C$라 하자. 삼각형 $ACB$의 넓이가 $36$일 때, $\\alpha^3+\\beta^3$의 값은? (단, $\\alpha\\lt\\beta$) [4.4점]",
    "choices": [
      "$44$",
      "$48$",
      "$50$",
      "$52$",
      "$56$"
    ],
    "answer": "⑤",
    "solution": "$ax^2=2x+8$, 즉 $ax^2-2x-8=0$의 두 근이 $\\alpha, \\beta$이므로 $s=\\alpha+\\beta=\\dfrac{2}{a}$, $p=\\alpha\\beta=-\\dfrac{8}{a}=-4s$이다. $A(\\alpha, 2\\alpha+8)$, $B(\\beta, 2\\beta+8)$, $C(\\beta, 2\\alpha+8)$이므로 $\\overline{AC}=\\beta-\\alpha$, $\\overline{BC}=2(\\beta-\\alpha)$이다. 삼각형 $ACB$의 넓이는 $\\dfrac{1}{2}(\\beta-\\alpha)\\cdot2(\\beta-\\alpha)=(\\beta-\\alpha)^2=36$이므로 $\\beta-\\alpha=6$이다. $(\\beta-\\alpha)^2=s^2-4p=s^2+16s=36 \\implies (s+18)(s-2)=0$이다. $a\\gt0$에서 $s=\\dfrac{2}{a}\\gt0$이므로 $s=2$, $p=-8$이다. 따라서 $\\alpha^3+\\beta^3=s^3-3ps=2^3-3(-8)\\cdot2=8+48=56$이다. 따라서 정답은 ⑤이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계에서 미지수 $a$를 소거해 $s, p$ 관계식을 세우고 삼차 대칭식까지 구하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "포물선과 직선 연립방정식에서 근의 합과 곱의 비율($p=-4s$)을 구하고 직각삼각형 $ACB$의 넓이 식과 연립한다.",
    "decisiveStep": "$(\\beta-\\alpha)^2=36$과 $p=-4s$를 연립해 $s=2, p=-8$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차방정식과 이차함수의 관계",
      "l4": "포물선과 직선의 교점이 만드는 삼각형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARABOLA_LINE_TRI_AREA_CUBES",
      "templateKey": "TPL_H1_INTERSECT_DIFF_VIETA_CUBE",
      "why": "high1.json(2015 수학(상) 이차방정식과 이차함수) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-06-ROOT_COEFFICIENT_RELATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "s=\\alpha+\\beta=\\dfrac{2}{a}"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(s+18)(s-2)=0"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ACB$의 넓이가 $36$",
            "evidenceType": "IMPLIED",
            "justification": "두 교점 좌표차로 직각삼각형 넓이 표현"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "s=\\dfrac{2}{a}\\gt0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함",
    "image": "assets/images/23_순천여고_1학기_기말_고1_유사/q20-problem.svg",
    "imageAlt": "위로 열린 포물선과 직선의 교점 A, B, 점 B에서 x축에 내린 수선의 발 H, A에서 BH에 내린 수선의 발 C를 나타낸 그림.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_기말_고1_유사/q20-problem.plan.json"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
      "원점을 지나고 정점에서 일정 거리에 있는 직선"
    ],
    "content": "[서술형1] 원점을 지나고 점 $(5,4)$에서 거리가 $4$인 직선의 방정식을 모두 구하시오. [6점]",
    "choices": [],
    "answer": "$y=0$, $y=\\dfrac{40}{9}x$",
    "solution": "원점을 지나는 직선 중 $y$축($x=0$)은 점 $(5,4)$에서의 거리가 $5\\ne4$이므로 조건을 만족하지 않는다. 따라서 구하는 직선을 $y=ax$, 즉 $ax-y=0$이라 두면 점 $(5,4)$에서 이 직선까지의 거리가 $4$이므로 $\\dfrac{|5a-4|}{\\sqrt{a^2+1}}=4$이다. 양변을 제곱하면 $(5a-4)^2=16(a^2+1) \\implies 25a^2-40a+16=16a^2+16$이다. 정리하면 $9a^2-40a=a(9a-40)=0$이므로 $a=0$ 또는 $a=\\dfrac{40}{9}$이다. 따라서 구하는 직선의 방정식은 $y=0$, $y=\\dfrac{40}{9}x$이다.",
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
    "difficultyReason": "수직선 $x=0$ 확인 후 $y=ax$에 거리 공식을 적용하는 표준 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y$축($x=0$) 제외 여부를 먼저 확인하고 $y=ax$에 점과 직선 사이 거리 공식을 적용해 기울기를 구한다.",
    "decisiveStep": "$\\dfrac{|5a-4|}{\\sqrt{a^2+1}}=4$에서 $a(9a-40)=0$을 풀어 두 직선을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "원점을 지나고 정점에서 일정 거리에 있는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ORIGIN_LINE_DIST_GIVEN",
      "templateKey": "TPL_H1_LINE_Y_AX_DIST_SQ",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|5a-4|}{\\sqrt{a^2+1}}=4"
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
            "term": "인수분해",
            "src": "solution",
            "quote": "a(9a-40)=0",
            "evidenceType": "IMPLIED",
            "justification": "제곱해 정리한 이차방정식 풀이"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리가 $4$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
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
      "무게중심과 대칭이동을 이용한 꺾인 최단거리"
    ],
    "content": "[서술형2] 그림과 같이 좌표평면 위에 세 점 $O(0,0)$, $A(6,0)$, $B(0,6)$을 꼭짓점으로 하는 삼각형 $OAB$가 있다. (1) 삼각형 $OAB$의 무게중심 $G$의 좌표를 구하는 방법을 서술하시오. (2) 선분 $AB$ 위의 점 $D$와 선분 $OA$ 위의 점 $E$에 대하여 $\\overline{GD}+\\overline{DE}+\\overline{EG}$의 최솟값을 구하는 방법을 서술하시오. [7점]",
    "choices": [],
    "answer": "(1) $G(2,2)$, (2) $2\\sqrt{10}$",
    "solution": "(1) 무게중심의 좌표는 세 꼭짓점 좌표의 평균이므로 $G\\left(\\dfrac{0+6+0}{3},\\dfrac{0+0+6}{3}\\right)=G(2,2)$이다. (2) 점 $G(2,2)$를 직선 $AB: x+y=6$에 대하여 대칭이동한 점을 $G_1$, 직선 $OA$($x$축)에 대하여 대칭이동한 점을 $G_2$라 하자. $G_1$은 $x+y=6$에 대한 대칭이므로 $G_1(6-2, 6-2)=(4,4)$이고, $G_2$는 $x$축 대칭이므로 $G_2(2,-2)$이다. $\\overline{GD}=\\overline{G_1D}$, $\\overline{EG}=\\overline{EG_2}$이므로 $\\overline{GD}+\\overline{DE}+\\overline{EG}=\\overline{G_1D}+\\overline{DE}+\\overline{EG_2}\\ge\\overline{G_1G_2}$이다. 선분 $G_1G_2$의 방정식 $y=3x-8$은 $AB$와 $\\left(\\dfrac{7}{2},\\dfrac{5}{2}\\right)$, $OA$와 $\\left(\\dfrac{8}{3},0\\right)$에서 만나므로 등호가 성립한다. 따라서 최솟값은 $\\overline{G_1G_2}=\\sqrt{(4-2)^2+(4-(-2))^2}=\\sqrt{4+36}=2\\sqrt{10}$이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q22"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $x+y=6$ 대칭과 $x$축 대칭을 모두 수행하고 선분 위 교점 존재까지 확인해야 하는 상 서술형이다.",
    "level": "상",
    "primaryMethod": "무게중심 공식으로 $G$를 구한 뒤 직선 $AB$와 $x$축 각각에 대한 대칭이동으로 꺾인 삼각형 둘레를 직선거리로 바꾼다.",
    "decisiveStep": "$G(2,2)$의 대칭점 $G_1(4,4), G_2(2,-2)$ 사이 거리 $2\\sqrt{10}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "도형의 방정식 종합",
      "l4": "무게중심과 대칭이동을 이용한 꺾인 최단거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CENTROID_DOUBLE_REFLECT_MIN",
      "templateKey": "TPL_H1_SYM_AB_AND_X_AXIS_DIST",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-12-REFLECTION",
      "H15-SA-09-TRIANGLE_CENTROID_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q22",
      "format": "서술형",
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
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 구하는"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "대칭이동한 점을 $G_1$",
            "evidenceType": "NAMED",
            "justification": "선분 경로를 직선 경로로 펴기 위한 대칭이동 적용"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\sqrt{(4-2)^2+(4-(-2))^2}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함",
    "image": "assets/images/23_순천여고_1학기_기말_고1_유사/q22-problem.svg",
    "imageAlt": "좌표평면의 직각삼각형 OAB에서 무게중심 G와 변 AB, OA 위의 예시점 D, E 및 꺾인 선분 GD, DE, EG를 나타낸 그림.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_기말_고1_유사/q22-problem.plan.json"
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "이차함수의 최대·최소",
      "두 포물선 사이 사각형 넓이의 최댓값"
    ],
    "content": "[서술형3] 아래 그림과 같이 직선 $x=t$ $(0\\lt t\\lt3)$이 두 이차함수 $y=\\dfrac{2}{3}x^2+1$, $y=-2(x-2)^2+9$의 그래프와 만나는 점을 각각 $Q, P$라 하자. 두 점 $A(0,1)$, $B(3,7)$에 대하여 사각형 $PAQB$의 넓이가 $t=a$일 때 최댓값 $b$를 가질 때, $a, b$의 값을 각각 구하시오. [7점]",
    "choices": [],
    "answer": "$a=\\dfrac{3}{2}$, $b=9$",
    "solution": "$0\\lt t\\lt3$에서 $P(t, -2t^2+8t+1)$, $Q\\left(t, \\dfrac{2}{3}t^2+1\\right)$이므로 $\\overline{PQ}=(-2t^2+8t+1)-\\left(\\dfrac{2}{3}t^2+1\\right)=-\\dfrac{8}{3}t^2+8t$이다. 사각형 $PAQB$의 넓이 $S$는 $\\triangle APQ+\\triangle PBQ$이므로 $S=\\dfrac{1}{2}\\overline{PQ}\\cdot t+\\dfrac{1}{2}\\overline{PQ}\\cdot(3-t)=\\dfrac{3}{2}\\overline{PQ}=\\dfrac{3}{2}\\left(-\\dfrac{8}{3}t^2+8t\\right)=-4t^2+12t$이다. 완전제곱식으로 정리하면 $S=-4\\left(t-\\dfrac{3}{2}\\right)^2+9$이므로 $t=\\dfrac{3}{2}$일 때 최댓값 $9$를 갖는다. 따라서 $a=\\dfrac{3}{2}$, $b=9$이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q23"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사각형을 세로 대각선 $PQ$로 분할해 밑변 합을 정리하고 완전제곱식으로 최댓값을 구하는 상 서술형이다.",
    "level": "상",
    "primaryMethod": "두 포물선의 $y$좌표 차로 세로 대각선 $\\overline{PQ}$를 구하고 사각형 $PAQB$를 두 삼각형으로 분할해 넓이의 이차함수 최댓값을 구한다.",
    "decisiveStep": "$S=\\dfrac{3}{2}\\overline{PQ}=-4\\left(t-\\dfrac{3}{2}\\right)^2+9$에서 $a=\\dfrac{3}{2}, b=9$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "두 포물선 사이 사각형 넓이의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_PARABOLAS_QUAD_MAX_AREA",
      "templateKey": "TPL_H1_VERT_SEG_SPLIT_TRI_MAX",
      "why": "high1.json(2015 수학(상) 이차방정식과 이차함수) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_1학기_기말_고1_유사_Q23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 $PAQB$의 넓이"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "완전제곱식으로 정리하면",
            "evidenceType": "NAMED",
            "justification": "이차식의 최댓값 판정을 위한 완전제곱식 변형"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값 $b$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없고 원본 Q01~Q22 배점이 미기재되어 총점 100점 기준으로 배분함",
    "image": "assets/images/23_순천여고_1학기_기말_고1_유사/q23-problem.svg",
    "imageAlt": "파란색 실선과 주황색 점선으로 그린 두 포물선이 녹색 점선 x=t와 만나는 점 Q, P 및 사각형 PAQB를 나타낸 그림.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_기말_고1_유사/q23-problem.plan.json"
  }
];
