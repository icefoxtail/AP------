window.examTitle = "23_금당고_1학기_기말_고1_유사";
window.examDisplayTitle = "23_금당고_1학기_기말_고1_유사";

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "content": "평면 위의 두 점 $A(2,1), B(7,13)$ 사이의 거리는? [3.8점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "②",
    "solution": "두 점 사이의 거리 공식에 의해 $\\overline{AB}=\\sqrt{(7-2)^2+(13-1)^2}=\\sqrt{5^2+12^2}=\\sqrt{169}=13$이다. 정답은 ②이다.",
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
    "difficultyReason": "두 점 사이의 거리 공식에 바로 대입하는 1단계 기본 문항이다.",
    "level": "하",
    "primaryMethod": "좌표평면 위의 두 점 사이의 거리 공식에 좌표를 직접 대입해 계산한다.",
    "decisiveStep": "$\\sqrt{5^2+12^2}=\\sqrt{169}=13$을 구한다.",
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
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q01",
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
            "quote": "7-2"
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
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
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
      "사차방정식의 풀이"
    ],
    "content": "다음 중 사차방정식 $x^4-81=0$의 근이 아닌 것은? [3.8점]",
    "choices": [
      "$3$",
      "$-3$",
      "$3i$",
      "$1$",
      "$-3i$"
    ],
    "answer": "④",
    "solution": "$x^4-81=(x^2-9)(x^2+9)=(x-3)(x+3)(x^2+9)=0$이므로 네 근은 $3, -3, 3i, -3i$이다. 따라서 근이 아닌 것은 $1$이다. 정답은 ④이다.",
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
    "difficultyReason": "합차공식 2회 적용으로 4개의 근을 바로 읽는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "합차공식으로 사차식을 인수분해해 실근과 허근을 모두 구한다.",
    "decisiveStep": "$(x-3)(x+3)(x^2+9)=0$에서 $3, -3, \\pm 3i$를 구해 보기와 대조한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "사차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUARTIC_BINOMIAL_ROOTS",
      "templateKey": "TPL_H1_DIFF_SQ_TWICE_4ROOTS",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합차공식",
            "src": "solution",
            "quote": "(x^2-9)(x^2+9)"
          }
        ],
        "goal": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "3, -3"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-3)(x+3)(x^2+9)=0",
            "evidenceType": "IMPLIED",
            "justification": "이중 합차 인수분해"
          }
        ],
        "condition": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "3i, -3i"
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
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선의 방정식",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "한 점과 기울기가 주어진 직선"
    ],
    "content": "점 $(2,5)$를 지나고 기울기가 $2$인 직선의 방정식이 $y=mx+n$일 때, $m+n$의 값은? [3.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$y-5=2(x-2) \\implies y=2x+1$이므로 $m=2, n=1$이고 $m+n=3$이다. 정답은 ①이다.",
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
    "difficultyReason": "점-기울기 공식에 대입해 정리하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "한 점과 기울기가 주어진 직선의 방정식 공식으로 $m, n$을 구한다.",
    "decisiveStep": "$y-5=2(x-2)$를 $y=2x+1$로 정리해 $m+n=3$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "한 점과 기울기가 주어진 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_PT_SLOPE_SUM",
      "templateKey": "TPL_H1_Y_MINUS_Y1_M_X_MINUS_X1",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q03",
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
            "quote": "기울기가 $2$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "y-5=2(x-2)",
            "evidenceType": "IMPLIED",
            "justification": "점-기울기 공식 대입"
          }
        ],
        "condition": [
          {
            "term": "이항",
            "src": "solution",
            "quote": "y=2x+1"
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
    "rpmPrimaryRecordId": "H1-RPM-059",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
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
      "절댓값 일차부등식의 정수해"
    ],
    "content": "부등식 $|x-2|\\lt 3$을 만족시키는 정수 $x$의 개수는? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$-3<x-2<3 \\implies -1<x<5$이므로 이를 만족시키는 정수 $x$는 $0, 1, 2, 3, 4$의 $5$개이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 기호를 포함한 부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값을 풀어 사잇값 구간의 정수를 세는 1단계 기본 문항이다.",
    "level": "하",
    "primaryMethod": "절댓값 부등식 $|x-a|<b$를 사잇값 연립부등식으로 풀어 정수를 센다.",
    "decisiveStep": "$-1<x<5$에서 정수 $0, 1, 2, 3, 4$의 개수 $5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "절댓값 일차부등식의 정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABS_LT_INT_COUNT",
      "templateKey": "TPL_H1_MINUS_B_LT_X_MINUS_A_LT_B",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값부등식",
            "src": "stem",
            "quote": "부등식 $|x-2|\\lt 3$"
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
            "term": "범위",
            "src": "solution",
            "quote": "-1<x<5",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 사잇값 범위 변환"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "0, 1, 2, 3, 4"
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
    "rpmPrimaryRecordId": "H1-RPM-046",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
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
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 위치 관계",
      "평행한 직선의 방정식"
    ],
    "content": "직선 $y=3x-5$에 평행하고 점 $(2,4)$를 지나는 직선의 방정식은? [4.0점]",
    "choices": [
      "$y=3x-2$",
      "$y=3x+2$",
      "$y=3x$",
      "$y=3x-4$",
      "$y=-\\dfrac{1}{3}x+\\dfrac{14}{3}$"
    ],
    "answer": "①",
    "solution": "평행하므로 기울기가 $3$이고 점 $(2,4)$를 지나므로 $y-4=3(x-2) \\implies y=3x-2$이다. 정답은 ①이다.",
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
    "difficultyReason": "평행 기울기 적용 후 점-기울기 공식에 대입하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "평행 조건으로 같은 기울기 $3$을 취해 한 점을 지나는 직선의 방정식을 세운다.",
    "decisiveStep": "$y-4=3(x-2)$를 정리해 $y=3x-2$를 구한다.",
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
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행하고"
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
            "quote": "기울기가 $3$",
            "evidenceType": "NAMED",
            "justification": "평행 직선 동일 기울기 적용"
          }
        ],
        "condition": [
          {
            "term": "이항",
            "src": "solution",
            "quote": "y=3x-2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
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
      "일반형에서 중심과 반지름"
    ],
    "content": "원 $x^2+y^2-8x+4y+11=0$의 중심의 좌표가 $(a,b)$이고 반지름이 $r$일 때, $a+b^2+r^2$의 값은? [4.0점]",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "①",
    "solution": "$(x-4)^2+(y+2)^2=9$이므로 중심은 $(4,-2)$, 반지름은 $3$이다. 따라서 $a=4, b=-2, r=3$이므로 $a+b^2+r^2=4+(-2)^2+3^2=17$이다. 정답은 ①이다.",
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
    "difficultyReason": "일반형 완전제곱 변환 후 중심과 반지름을 읽어 대입하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "원의 일반형을 완전제곱식 표준형으로 고쳐 중심 좌표와 반지름을 읽는다.",
    "decisiveStep": "$(x-4)^2+(y+2)^2=9$에서 $a=4, b=-2, r=3$을 구해 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "일반형에서 중심과 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_GEN_TO_STD_VAL",
      "templateKey": "TPL_H1_COMPLETE_SQ_A_B2_R2",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $x^2+y^2-8x+4y+11=0$"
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
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(x-4)^2+(y+2)^2=9",
            "evidenceType": "IMPLIED",
            "justification": "원 표준형 완전제곱 변형"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a=4, b=-2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS",
    "rpmPrimaryRecordId": "H1-RPM-067",
    "subUnit": "원의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 위치 관계",
      "수직이등분선의 방정식"
    ],
    "content": "두 점 $A(-2,1), B(2,5)$를 잇는 선분 $AB$의 수직이등분선의 $x$절편은? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$AB$의 중점은 $(0,3)$, $AB$의 기울기는 $\\dfrac{5-1}{2-(-2)}=1$이므로 수직이등분선의 기울기는 $-1$이다. 수직이등분선은 $y=-x+3$이므로 $y=0$을 대입하면 $x$절편은 $3$이다. 정답은 ③이다.",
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
    "difficultyReason": "중점·수직 기울기·$x$절편을 순차적으로 구하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "선분 $AB$의 중점과 수직 기울기로 수직이등분선의 방정식을 세우고 $y=0$을 대입한다.",
    "decisiveStep": "중점 $(0,3)$과 기울기 $-1$로 $y=-x+3$을 구해 $x$절편 $3$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직이등분선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERP_BISECTOR_X_INT",
      "templateKey": "TPL_H1_MIDPOINT_NEG_RECIP_XINT",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "수직이등분선",
            "src": "stem",
            "quote": "수직이등분선"
          }
        ],
        "goal": [
          {
            "term": "절편",
            "src": "stem",
            "quote": "$x$절편"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "$AB$의 중점은 $(0,3)$",
            "evidenceType": "IMPLIED",
            "justification": "중점과 수직 기울기 직선식"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는 $-1$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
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
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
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
      "삼각형 내각의 이등분선과 내분점"
    ],
    "content": "세 점 $A(2,6), B(-1,2), C(8,-2)$를 꼭짓점으로 하는 삼각형 $ABC$에서 $\\angle A$의 이등분선이 변 $BC$와 만나는 점을 $D(a,b)$라 할 때, $a+b$의 값은? (단, $a, b$는 상수이다.) [4.2점]",
    "choices": [
      "$\\dfrac{5}{3}$",
      "$2$",
      "$\\dfrac{7}{3}$",
      "$\\dfrac{8}{3}$",
      "$3$"
    ],
    "answer": "④",
    "solution": "$\\overline{AB}=\\sqrt{(2+1)^2+(6-2)^2}=5$, $\\overline{AC}=\\sqrt{(8-2)^2+(-2-6)^2}=10$이므로 내각의 이등분선 정리에 의해 $\\overline{BD}:\\overline{DC}=\\overline{AB}:\\overline{AC}=1:2$이다. 따라서 $D=\\left(\\dfrac{2(-1)+1(8)}{3},\\dfrac{2(2)+1(-2)}{3}\\right)=\\left(2,\\dfrac{2}{3}\\right)$이므로 $a+b=2+\\dfrac{2}{3}=\\dfrac{8}{3}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 점 A(2,6), B(-1,2), C(8,-2)의 삼각형 ABC에서 각 A의 이등분선과 변 BC의 교점 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q08"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 변 길이 산출 후 각의 이등분선 내분점 공식에 대입하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 변 $\\overline{AB}, \\overline{AC}$의 길이 비를 구해 내각의 이등분선 정리로 내분점 $D$의 좌표를 구한다.",
    "decisiveStep": "$\\overline{AB}=5, \\overline{AC}=10$에서 $1:2$ 내분점 $D(2,\\frac{2}{3})$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "삼각형 내각의 이등분선과 내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ANGLE_BISECTOR_INTERNAL_DIV",
      "templateKey": "TPL_H1_LEN_RATIO_AB_AC_DIV_BC",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\overline{AB}=\\sqrt{(2+1)^2+(6-2)^2}=5"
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
            "term": "비",
            "src": "solution",
            "quote": "1:2",
            "evidenceType": "IMPLIED",
            "justification": "내각의 이등분선 변의 비 내분 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "2(-1)+1(8)"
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
    "rpmPrimaryRecordId": "H1-RPM-055",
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
    "points": 4.2,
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
      "현의 길이와 점과 직선 사이의 거리"
    ],
    "content": "원 $x^2+y^2=100$과 직선 $3x-4y+k=0$의 두 교점을 $A, B$라 하자. 삼각형 $OAB$의 둘레의 길이가 $32$일 때, 양수 $k$의 값은? (단, $O$는 원점이다.) [4.2점]",
    "choices": [
      "$30$",
      "$35$",
      "$40$",
      "$45$",
      "$50$"
    ],
    "answer": "③",
    "solution": "$\\overline{OA}=\\overline{OB}=10$이므로 $\\overline{AB}=32-20=12$이다. 중심 $O$에서 현 $AB$까지의 거리 $d=\\sqrt{10^2-6^2}=8$이므로 $\\dfrac{|k|}{\\sqrt{3^2+(-4)^2}}=\\dfrac{|k|}{5}=8 \\implies |k|=40$이다. $k>0$이므로 $k=40$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 x^2+y^2=100과 직선 3x-4y+k=0의 두 교점 A, B로 이루어진 삼각형 OAB 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q09"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레로 현 길이를 구하고 수선 피타고라스·점-직선 거리를 연결하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "삼각형 둘레에서 현의 길이를 구하고 직각삼각형 피타고라스 정리로 중심-직선 거리를 구한다.",
    "decisiveStep": "$\\overline{AB}=12$에서 $d=\\sqrt{10^2-6^2}=8$을 얻어 $\\frac{|k|}{5}=8$을 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "현의 길이와 점과 직선 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CHORD_PERIMETER_LINE_K",
      "templateKey": "TPL_H1_RADIUS_CHORD_PYTHAG_DIST",
      "why": "high1.json(2015 수학(상) 원과 직선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|k|}{\\sqrt{3^2+(-4)^2}}"
          }
        ],
        "goal": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $k$"
          }
        ],
        "method": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "\\overline{OA}=\\overline{OB}=10",
            "evidenceType": "IMPLIED",
            "justification": "반지름과 현 절반 직각삼각형"
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "|k|=40"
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
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 허근의 성질",
    "tags": [
      "방정식과 부등식",
      "복소수",
      "허근의 성질",
      "x^3=1의 한 허근의 성질 합답형"
    ],
    "content": "방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, 보기 중 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.2점] \n <보기> ㄱ. $\\omega+\\dfrac{1}{\\omega}=1$ \n ㄴ. $\\dfrac{1}{1-\\omega}+\\dfrac{1}{1-\\overline{\\omega}}=1$ \n\n\n ㄷ. $1+\\omega+\\omega^2+\\cdots+\\omega^{13}=-\\omega^2$",
    "choices": [
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$\\omega^3=1, 1+\\omega+\\omega^2=0, \\overline{\\omega}=\\omega^2=\\dfrac{1}{\\omega}$이다. ㄱ. $\\omega+\\dfrac{1}{\\omega}=\\omega+\\omega^2=-1\\neq 1$ (거짓) ㄴ. $\\dfrac{1}{1-\\omega}+\\dfrac{1}{1-\\omega^2}=\\dfrac{2-(\\omega+\\omega^2)}{1-(\\omega+\\omega^2)+\\omega^3}=\\dfrac{3}{3}=1$ (참) ㄷ. $1+\\omega+\\cdots+\\omega^{11}=0$이므로 좌변은 $\\omega^{12}+\\omega^{13}=1+\\omega=-\\omega^2$ (참) 옳은 것은 ㄴ, ㄷ이다. 정답은 ⑤이다.",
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
    "difficultyReason": "허근의 역수·켤레·순환합 성질을 모두 점검하는 합답형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\omega^3=1, 1+\\omega+\\omega^2=0, \\overline{\\omega}=\\omega^2$의 성질로 세 보기의 참거짓을 판별한다.",
    "decisiveStep": "ㄱ은 $-1$, ㄴ은 통분해 $1$, ㄷ은 $12$항 소거 후 $1+\\omega=-\\omega^2$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "허근의 성질",
      "l4": "x^3=1의 한 허근의 성질 합답형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_OMEGA_PROPERTIES_TF",
      "templateKey": "TPL_H1_CUBE_ROOT_IDENTITY_TF",
      "why": "high1.json(2015 수학(상) 복소수) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q10",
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
            "term": "복소수",
            "src": "stem",
            "quote": "켤레복소수"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "1+\\omega+\\cdots+\\omega^{11}=0",
            "evidenceType": "IMPLIED",
            "justification": "3주기 합 0 소거 및 통분 계산"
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
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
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
    "content": "연립부등식 $\\begin{cases}2x+10\\ge -x-5\\\\ x^2+(4-2a)x-8a\\le 0\\end{cases}$을 만족시키는 양의 정수 $x$가 $2$개일 때, 실수 $a$의 값의 범위는? [4.2점]",
    "choices": [
      "$1\\lt a\\le \\dfrac{3}{2}$",
      "$1\\le a\\lt \\dfrac{3}{2}$",
      "$1\\le a\\le \\dfrac{3}{2}$",
      "$2\\le a\\lt 3$",
      "$\\dfrac{1}{2}\\le a\\lt 1$"
    ],
    "answer": "②",
    "solution": "첫 번째 부등식 $3x\\ge -15 \\implies x\\ge -5$는 모든 양의 정수가 만족시킨다. 두 번째 부등식 $(x+4)(x-2a)\\le 0$에서 양의 정수 $x$에 대해 $x+4>0$이므로 $x\\le 2a$여야 한다. 양의 정수 $x$가 $1, 2$로 $2$개가 되려면 $2\\le 2a<3 \\implies 1\\le a<\\dfrac{3}{2}$이다. 정답은 ②이다.",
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
    "difficultyReason": "인수분해 후 양의 정수 2개($1,2$) 경계의 등호 포함 여부를 가리는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "문자계수 이차부등식을 인수분해한 뒤 양의 정수가 $2$개만 포함되도록 경계 $2a$의 등호를 정한다.",
    "decisiveStep": "$(x+4)(x-2a)\\le 0$에서 $x=1, 2$만 포함할 조건 $2\\le 2a<3$을 푼다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립이차부등식",
      "l4": "정수해 개수가 주어진 연립이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_POS_INT_COUNT_PARAM",
      "templateKey": "TPL_H1_FIXED_X_GE_NEG_FACTOR_2A",
      "why": "high1.json(2015 수학(상) 연립이차부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q11",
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
            "quote": "양의 정수 $x$가 $2$개"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x+4)(x-2a)\\le 0",
            "evidenceType": "IMPLIED",
            "justification": "문자계수 이차식 인수분해"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "2\\le 2a<3"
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
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "연립부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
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
      "평행한 두 직선 사이의 거리와 도형"
    ],
    "content": "평행한 두 직선 $x+(a-4)y+3=0$, $ax-3y+a^2=0$ 위에 네 꼭짓점이 놓이도록 정사각형 $ABCD$를 만들 때(두 평행선은 정사각형의 마주 보는 두 변을 포함한다), 이 정사각형의 넓이는? (단, $a$는 상수이다.) [4.4점]",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": "③",
    "solution": "두 직선의 기울기가 같아야 하므로 $-\\dfrac{1}{a-4}=\\dfrac{a}{3} \\implies a^2-4a+3=(a-1)(a-3)=0$이다. $a=3$이면 두 직선이 $x-y+3=0$으로 일치하므로 $a=1$이다. $a=1$일 때 두 직선은 $x-3y+3=0$, $x-3y+1=0$이고, 두 평행선 사이의 거리는 $\\dfrac{|3-1|}{\\sqrt{1^2+(-3)^2}}=\\dfrac{2}{\\sqrt{10}}$이다. 따라서 정사각형의 넓이는 $\\left(\\dfrac{2}{\\sqrt{10}}\\right)^2=\\dfrac{4}{10}=\\dfrac{2}{5}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "평행한 두 직선 사이에 네 꼭짓점이 놓인 정사각형 ABCD 배치 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q12"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 조건에서 일치 직선($a=3$)을 배제하고 평행선 거리 제곱을 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 직선의 평행 조건에서 일치하는 $a$를 제외하고 평행선 사이의 거리 제곱으로 정사각형 넓이를 구한다.",
    "decisiveStep": "$a=1$일 때 $x-3y+3=0, x-3y+1=0$ 사이 거리 $\\frac{2}{\\sqrt{10}}$의 제곱 $\\frac{2}{5}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "평행한 두 직선 사이의 거리와 도형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARALLEL_LINES_SQUARE_AREA",
      "templateKey": "TPL_H1_SLOPE_EQ_EXCL_COINCIDENT",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_PERPENDICULAR_SLOPE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행한 두 직선"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "정사각형의 넓이"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "평행선 사이의 거리",
            "evidenceType": "IMPLIED",
            "justification": "평행선 거리 공식으로 한 변 산출"
          }
        ],
        "condition": [
          {
            "term": "조건",
            "src": "solution",
            "quote": "일치하므로 $a=1$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_PARALLEL_LINES",
    "rpmPrimaryRecordId": "H1-RPM-064",
    "subUnit": "직선 사이의 거리와 각",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 선분의 내분점과 외분점",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분점과 외분점",
      "중점·외분점과 삼각형 넓이의 비"
    ],
    "content": "삼각형 $ABC$에서 변 $BC$의 중점을 $M$, 선분 $AM$의 중점을 $N$, 선분 $MC$를 $2:1$로 외분하는 점을 $P$라 하자. 삼각형 $ABC$의 넓이가 삼각형 $NCP$의 넓이의 $k$배일 때, 상수 $k$의 값은? [4.4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$B(0,0), C(2,0)$으로 두고 $A$의 높이를 $h$라 하면 $\\triangle ABC=\\dfrac{1}{2}\\cdot 2\\cdot h=h$이다. $M(1,0)$이고 $N$은 $AM$의 중점이므로 $N$의 높이는 $\\dfrac{h}{2}$이다. $P$는 $MC$를 $2:1$로 외분하는 점이므로 $P(3,0)$이고 밑변 $\\overline{CP}=1$이다. 따라서 $\\triangle NCP=\\dfrac{1}{2}\\cdot 1\\cdot\\dfrac{h}{2}=\\dfrac{h}{4}$이므로 $k=4$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼각형 ABC에서 중점 M, N과 외분점 P의 넓이 비율을 나타낸 평면기하 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q13"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q13"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점과 $2:1$ 외분점의 밑변·높이 비를 곱해 넓이 배수를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "좌표축을 잡거나 밑변·높이 비를 이용해 중점과 외분점으로 만든 삼각형 넓이 비를 구한다.",
    "decisiveStep": "$N$의 높이 $\\frac{h}{2}$와 외분점 길이 $\\overline{CP}=1$로 $\\triangle NCP=\\frac{h}{4}$임을 보인다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "중점·외분점과 삼각형 넓이의 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TRI_MIDPOINT_EXT_AREA_RATIO",
      "templateKey": "TPL_H1_BASE_HEIGHT_RATIO_DIV",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "외분하는 점"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ABC$의 넓이"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "중점을 $M$",
            "evidenceType": "IMPLIED",
            "justification": "중점·외분점 좌표 및 밑변·높이 비 비교"
          }
        ],
        "condition": [
          {
            "term": "비",
            "src": "solution",
            "quote": "2:1$로 외분"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_TRIANGLE_AREA",
    "templateKey": "TPL_AREA_SECTION",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "제한된 범위에서 항상 성립하는 이차부등식"
    ],
    "content": "$-1\\le x\\le 1$에서 부등식 $2x+2a\\le x^2\\le 4x+b$가 항상 성립할 때, 상수 $a, b$에 대하여 $b-2a$의 최솟값은? [4.4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "1. $-1\\le x\\le 1$에서 $2a\\le x^2-2x=(x-1)^2-1$의 최솟값은 $x=1$일 때 $-1$이므로 $2a\\le -1$이다.\n2. $-1\\le x\\le 1$에서 $b\\ge x^2-4x=(x-2)^2-4$의 최댓값은 $x=-1$일 때 $5$이므로 $b\\ge 5$이다. 따라서 $b-2a$의 최솟값은 $5-(-1)=6$이다. 정답은 ③이다.",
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
    "difficultyReason": "닫힌구간 내 두 이차함수의 최솟값·최댓값을 각각 구해 부등식 경계를 결합하는 문항이다.",
    "level": "중",
    "primaryMethod": "제한된 범위에서 연쇄 부등식을 상수항 부등식으로 분리해 이차함수의 최댓값·최솟값으로 범위를 정한다.",
    "decisiveStep": "$2a\\le \\min(x^2-2x)=-1$과 $b\\ge \\max(x^2-4x)=5$에서 $b-2a\\ge 6$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "제한된 범위에서 항상 성립하는 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_BOUNDED_INTERVAL_CHAIN_MIN",
      "templateKey": "TPL_H1_SEPARATE_CONST_EXTREMA",
      "why": "high1.json(2015 수학(상) 이차부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$-1\\le x\\le 1$에서"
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
            "quote": "(x-1)^2-1",
            "evidenceType": "IMPLIED",
            "justification": "제한 구간 이차식 최대·최소 판정"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "5-(-1)=6"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 접선의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선의 방정식",
      "축과 직선에 동시에 접하는 원의 접점"
    ],
    "content": "$y$축과 직선 $l: y=\\dfrac{\\sqrt{3}}{3}x$에 동시에 접하고 중심이 제$1$사분면 위이면서 직선 $l$의 위쪽에 있는 반지름의 길이가 $r$인 원이 있다. $y$축과 원이 만나는 점을 $P$, 직선 $l$과 만나는 점을 $Q$, 두 점 $P, Q$를 지나는 직선이 $x$축과 만나는 점을 $R$이라 하자. 삼각형 $QOR$의 넓이가 $6\\sqrt{3}$일 때, $9r^2$의 값은? (단, $O$는 원점이다.) [4.4점]",
    "choices": [
      "$36$",
      "$48$",
      "$54$",
      "$64$",
      "$72$"
    ],
    "answer": "⑤",
    "solution": "원의 중심을 $(r,c)$라 하면 $x-\\sqrt{3}y=0$까지의 거리가 $r$이고 중심이 $l$ 위쪽이므로 $\\dfrac{\\sqrt{3}c-r}{2}=r \\implies c=\\sqrt{3}r$, 즉 중심은 $(r,\\sqrt{3}r)$이다. 접점은 $P(0,\\sqrt{3}r)$, $Q\\left(\\dfrac{3r}{2},\\dfrac{\\sqrt{3}r}{2}\\right)$이므로 직선 $PQ$는 $y=-\\dfrac{\\sqrt{3}}{3}x+\\sqrt{3}r$이고 $x$절편은 $R(3r,0)$이다. $\\triangle QOR$의 넓이는 $\\dfrac{1}{2}\\cdot 3r\\cdot\\dfrac{\\sqrt{3}r}{2}=\\dfrac{3\\sqrt{3}}{4}r^2=6\\sqrt{3}$이므로 $r^2=8$이고 $9r^2=72$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "y축과 직선 y=(sqrt(3)/3)x에 동시에 접하는 원과 접점 삼각형 도형이 필요하다.",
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
    "difficultyReason": "원 중심의 매개변수화, 수선의 발 $Q$ 좌표, 직선 $PQ$의 $x$절편, 넓이 방정식을 잇는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$y$축과 직선 $l$ 접선 조건으로 중심을 $(r,\\sqrt{3}r)$로 표현한 뒤 접점 $P, Q$와 절편 $R$의 좌표를 $r$로 나타낸다.",
    "decisiveStep": "$\\triangle QOR=\\frac{3\\sqrt{3}}{4}r^2=6\\sqrt{3}$에서 $r^2=8$, $9r^2=72$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "축과 직선에 동시에 접하는 원의 접점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_YAXIS_LINE_TANGENT_AREA",
      "templateKey": "TPL_H1_PARAM_R_CENTER_QOR_AREA",
      "why": "high1.json(2015 수학(상) 원과 접선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "동시에 접하고"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $QOR$의 넓이"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{\\sqrt{3}c-r}{2}=r",
            "evidenceType": "IMPLIED",
            "justification": "접선 거리 공식으로 중심 좌표 결정"
          }
        ],
        "condition": [
          {
            "term": "절편",
            "src": "solution",
            "quote": "R(3r,0)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_MULTI_LINE_TANGENT",
    "subUnit": "원의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-QUADRATIC_SOLVING",
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 부등식",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "이차함수의 그래프와 부등식",
      "다조건 이차함수 식 추론"
    ],
    "content": "두 이차함수 $f(x), g(x)$가 다음 조건을 만족시킨다. \n (가) 방정식 $f(x)=0$이 $x=0$을 중근으로 갖는다. \n (나) 함수 $y=f(x)$의 그래프가 함수 $y=-g(x)$의 그래프보다 위쪽에 있도록 하는 $x$의 범위는 $x\\lt 8$이다. \n (다) 모든 실수 $x$에 대하여 $f(x)-g(x)\\ge f(-1)-g(-1)$이다. \n\n\n 부등식 $g(x)\\gt 0$을 만족시키는 정수 $x$의 개수는? [4.6점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "①",
    "solution": "(가)에서 $f(x)=ax^2$ ($a\\neq 0$)이다. (나)에서 $f(x)+g(x)>0$의 해가 $x<8$이므로 이차항이 소거되어 $g(x)=-ax^2+bx+c$이고 $bx+c>0$의 해가 $x<8$이므로 $b<0, c=-8b$이다. (다)에서 $f(x)-g(x)=2ax^2-bx-c$가 $x=-1$에서 최솟값을 가지므로 $a>0$이고 축 $\\dfrac{b}{4a}=-1 \\implies b=-4a$, $c=32a$이다. 따라서 $g(x)=-a(x^2+4x-32)=-a(x+8)(x-4)>0$에서 $(x+8)(x-4)<0$, 즉 $-8<x<4$이다. 이를 만족시키는 정수는 $-7, -6, \\dots, 3$의 $11$개이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 그래프와 부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근, 일차부등식 해, 꼭짓점 최솟값 세 조건을 연쇄 추론하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "(가)~(다) 조건을 차례로 해석해 $f(x), g(x)$의 계수 관계를 구하고 이차부등식 $g(x)>0$을 푼다.",
    "decisiveStep": "$f(x)+g(x)$가 일차식이고 $f(x)-g(x)$의 축이 $x=-1$임을 이용해 $g(x)=-a(x+8)(x-4)$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 부등식",
      "l4": "다조건 이차함수 식 추론"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_QUAD_CONDITIONS_INEQ",
      "templateKey": "TPL_H1_CANCEL_X2_AXIS_MIN_SOLVE",
      "why": "high1.json(2015 수학(상) 이차방정식과 이차함수) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_INEQUALITY_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근으로 갖는다"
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
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $g(x)\\gt 0$",
            "evidenceType": "IMPLIED",
            "justification": "이차항 소거 및 꼭짓점 조건 연립"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a>0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_MULTI_CONDITION",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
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
      "두 정점에서 직선까지 거리의 합의 최댓값"
    ],
    "content": "두 점 $(1,5), (4,4)$와 직선 $(k+1)x-ky-1=0$ ($k\\gt 0$) 사이의 거리의 합을 $f(k)$라 할 때, 함수 $f(k)$는 $k=\\alpha$에서 최댓값 $M$을 갖는다. 이때 $\\alpha M^2$의 값은? [4.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "두 점에서 직선까지의 거리는 각각 $\\dfrac{|(k+1)-5k-1|}{\\sqrt{2k^2+2k+1}}=\\dfrac{4k}{\\sqrt{2k^2+2k+1}}$과 $\\dfrac{|4(k+1)-4k-1|}{\\sqrt{2k^2+2k+1}}=\\dfrac{3}{\\sqrt{2k^2+2k+1}}$이므로 $f(k)=\\dfrac{4k+3}{\\sqrt{2k^2+2k+1}}$이다. $10-{f(k)}^2=\\dfrac{10(2k^2+2k+1)-(4k+3)^2}{2k^2+2k+1}=\\dfrac{(2k-1)^2}{2k^2+2k+1}\\ge 0$이므로 ${f(k)}^2\\le 10$이고 등호는 $k=\\dfrac{1}{2}$일 때 성립한다. 따라서 $\\alpha=\\dfrac{1}{2}, M^2=10$이므로 $\\alpha M^2=\\dfrac{1}{2}\\times 10=5$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 합을 분수식으로 표현하고 제곱 차의 완전제곱 부등식으로 최댓값을 증명하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 점과 직선 사이의 거리 합을 분수식으로 세운 뒤 제곱식의 완전제곱 비교로 최댓값을 구한다.",
    "decisiveStep": "$10-\\{f(k)\\}^2=\\frac{(2k-1)^2}{2k^2+2k+1}\\ge 0$에서 $\\alpha=\\frac{1}{2}, M^2=10$을 도출한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "두 정점에서 직선까지 거리의 합의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_PTS_LINE_DIST_SUM_MAX",
      "templateKey": "TPL_H1_FRAC_SQ_BOUND_COMPLETE_SQ",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "직선까지의 거리"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값 $M$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(2k-1)^2",
            "evidenceType": "IMPLIED",
            "justification": "분수 제곱식 상한 완전제곱 판정"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "k=\\dfrac{1}{2}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_DISTANCE_EXTREMUM",
    "templateKey": "TPL_DISTANCE_EXTREMUM_SUM",
    "rpmPrimaryRecordId": "H1-RPM-065",
    "subUnit": "직선 사이의 거리와 각",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차방정식",
      "삼차방정식의 실근과 허근 조건"
    ],
    "content": "실수 $a$에 대하여 다항식 $P(x)=(x+a)(x^2+2(a-2)x-a+6)$이 다음 조건을 만족시킨다. \n (가) 방정식 $P(x)=0$은 한 개의 실근과 서로 다른 두 개의 허근을 갖는다. \n (나) 방정식 $P(x-1)=0$은 $x=0$을 근으로 갖는다. \n\n\n 이때 방정식 $P(x)=0$의 세 근의 곱을 구하시오. [4.0점]",
    "choices": [],
    "answer": "$-5$",
    "solution": "(나)에서 $P(-1)=0$이므로 $(-1+a)\\{1-2(a-2)-a+6\\}=(a-1)(11-3a)=0 \\implies a=1$ 또는 $a=\\dfrac{11}{3}$이다. (가)에서 이차방정식 $x^2+2(a-2)x-a+6=0$의 판별식 $\\dfrac{D}{4}=(a-2)^2-(-a+6)=a^2-3a-2<0$이어야 한다. $a=1$이면 $\\dfrac{D}{4}=-4<0$으로 성립하고, $a=\\dfrac{11}{3}$이면 $\\dfrac{D}{4}=\\dfrac{4}{9}>0$으로 성립하지 않는다. 따라서 $a=1$이고 $P(x)=(x+1)(x^2-2x+5)=0$이므로 세 근의 곱은 $(-1)\\times 5=-5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 근 대입과 판별식 음수 조건 필터링이 결합된 3단계 단답형이다.",
    "level": "중",
    "primaryMethod": "평행이동 근 조건으로 $a$ 후보를 구하고 허근 판별식 $D<0$으로 유일한 $a$를 택해 세 근의 곱을 구한다.",
    "decisiveStep": "$P(-1)=0$에서 $a=1, \\frac{11}{3}$을 얻고 $D<0$을 만족하는 $a=1$에서 곱 $-5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식",
      "l4": "삼차방정식의 실근과 허근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_1REAL_2IMAG_ROOT_PROD",
      "templateKey": "TPL_H1_FACTOR_ROOT_COND_DISCR_LT0",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q18",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "두 개의 허근"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "세 근의 곱"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\dfrac{D}{4}=(a-2)^2-(-a+6)",
            "evidenceType": "IMPLIED",
            "justification": "서로 다른 두 허근 판별식 D<0"
          }
        ],
        "condition": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "P(-1)=0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_DEGREE_EQUATION_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-043",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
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
      "원과 좌표축의 교점 개수"
    ],
    "content": "양의 실수 $k$에 대하여 원 $(x-4)^2+(y-3)^2=k^2$과 $x$축 또는 $y$축과의 교점의 개수를 $f(k)$라 하자. 이때 $f(k)=4$를 만족시키는 모든 양의 실수 $k$의 값의 범위를 구하시오. [5.0점]",
    "choices": [],
    "answer": "$k\\gt 4,\\ k\\neq 5$",
    "solution": "$x$축($y=0$)과의 교점은 $(x-4)^2=k^2-9$이므로 $k>3$일 때 $2$개, $y$축($x=0$)과의 교점은 $(y-3)^2=k^2-16$이므로 $k>4$일 때 $2$개이다. 단, 원이 원점 $(0,0)$을 지날 때, 즉 $(0-4)^2+(0-3)^2=k^2 \\implies k=5$일 때는 두 축의 교점이 원점에서 $1$개 겹쳐 총 교점이 $3$개가 된다. 따라서 $f(k)=4$가 되도록 하는 범위는 $k>4, k\\neq 5$이다.",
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
    "difficultyReason": "각 축과의 2교점 조건에 원점 중복 교점 예외를 제외해야 하는 3단계 단답형이다.",
    "level": "중",
    "primaryMethod": "원 중심에서 $x$축·$y$축까지의 거리와 반지름 $k$를 비교하되 원점 중복 교점 $k=5$를 제외한다.",
    "decisiveStep": "$k>3$과 $k>4$의 교집합 $k>4$에서 원점을 지나는 $k=5$를 제외한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "원과 좌표축의 교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_AXES_4_INTERSECTIONS",
      "templateKey": "TPL_H1_BOTH_AXES_2PTS_EXCL_ORIGIN",
      "why": "high1.json(2015 수학(상) 원과 직선) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q19",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "교점의 개수"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "값의 범위"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "x$축($y=0$)과의 교점",
            "evidenceType": "IMPLIED",
            "justification": "좌표축 방정식 대입 교점 수 판정"
          }
        ],
        "condition": [
          {
            "term": "경계조건",
            "src": "solution",
            "quote": "k>4, k\\neq 5"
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
    "rpmPrimaryRecordId": "H1-RPM-068",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차방정식",
      "삼차방정식의 실근의 위치"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3-(2k+1)x^2+(k+10)x+3k+12=0$이 $1$보다 큰 서로 다른 두 근과 $1$보다 작은 한 근을 갖도록 하는 실수 $k$의 값의 범위를 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$k>\\dfrac{1+3\\sqrt{5}}2$",
    "solution": "주어진 식에 $x=-1$을 대입하면 $-1-(2k+1)-(k+10)+3k+12=0$이므로 조립제법으로 인수분해하면 $(x+1)(x^2-(2k+2)x+3k+12)=0$이다. $x=-1<1$이므로 이차방정식 $x^2-(2k+2)x+3k+12=0$이 $1$보다 큰 서로 다른 두 실근을 가져야 한다. $x=y+1$로 치환하면 $y^2-2ky+k+11=0$이 서로 다른 두 양의 실근을 가져야 한다.\n\n두 근의 합은 $2k$, 곱은 $k+11$이므로 $k>0$ 및 $k+11>0$이어야 한다. 또한 서로 다른 두 실근이 존재하려면 $\\dfrac{D}{4}=k^2-k-11>0$이어야 한다. 이 이차부등식의 경계는 $\\dfrac{1-3\\sqrt{5}}2$, $\\dfrac{1+3\\sqrt{5}}2$이다. 따라서 공통 범위는 $k>\\dfrac{1+3\\sqrt{5}}2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리 분리, 평행 치환, 이차방정식 양의 두 근 조건(합·곱·판별식)을 결합한 고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "인수정리로 $1$보다 작은 실근 $x=-1$을 분리한 뒤 평행 치환 $x=y+1$로 양의 두 실근 조건을 푼다.",
    "decisiveStep": "$y^2-2ky+k+11=0$의 판별식 $k^2-k-11>0$과 두 근의 합·곱이 양수인 조건을 함께 적용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식",
      "l4": "삼차방정식의 실근의 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_ROOT_SEPARATION_AT_1",
      "templateKey": "TPL_H1_FACTOR_ROOT_NEG1_SHIFT_Y",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "두 근의 합"
          }
        ],
        "goal": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "k^2-k-11>0"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "x=y+1$로 치환",
            "evidenceType": "NAMED",
            "justification": "근의 위치 이동 치환 및 판별식"
          }
        ],
        "condition": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "공통 범위는 $k>\\dfrac{1+3\\sqrt{5}}2$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_DEGREE_EQUATION_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-043",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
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
    "category": "원의 방정식 > 원과 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원과 직선의 위치 관계",
      "계단함수 교점 개수를 이용한 원의 넓이 문제"
    ],
    "content": "원 $x^2+y^2-2tx-t^2=0$ ($t\\gt 0$)과 직선 $y=x$가 만나는 두 점을 각각 $A, B$라 하자. 삼각형 $ABP$의 넓이가 $24\\sqrt{3}$이 되도록 하는 원 위의 점 $P$의 개수를 $f(t)$라 할 때, $t$에 대한 방정식 $f(t)=mt$가 서로 다른 $3$개의 실근을 갖도록 하는 실수 $m$의 값을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$\\dfrac{\\sqrt{3}}{4}$",
    "solution": "$(x-t)^2+y^2=2t^2$이므로 중심 $(t,0)$, 반지름 $\\sqrt{2}t$이고 직선 $y=x$까지의 거리는 $\\dfrac{t}{\\sqrt{2}}$이다. 따라서 $\\overline{AB}=2\\sqrt{2t^2-\\dfrac{t^2}{2}}=\\sqrt{6}t$이다. $\\triangle ABP$의 넓이 $\\dfrac{1}{2}\\cdot\\sqrt{6}t\\cdot h=24\\sqrt{3}$에서 높이 $h=\\dfrac{24\\sqrt{2}}{t}$이므로 $P$는 $y=x$와 거리가 $h$인 두 평행선 위에 있다. 가까운 평행선은 중심에서의 거리 $\\left|\\dfrac{24\\sqrt{2}}{t}-\\dfrac{t}{\\sqrt{2}}\\right|$가 반지름과 같은 $t=4$에서 접하고, 먼 평행선은 $\\dfrac{t}{\\sqrt{2}}+\\dfrac{24\\sqrt{2}}{t}=\\sqrt{2}t \\implies t=4\\sqrt{3}$에서 접한다. 따라서 $f(t)=\\begin{cases}0 & (0<t<4)\\\\ 1 & (t=4)\\\\ 2 & (4<t<4\\sqrt{3})\\\\ 3 & (t=4\\sqrt{3})\\\\ 4 & (t>4\\sqrt{3})\\end{cases}$이다. $m\\le0$이면 해가 없거나 무수히 많다. $m>0$이면 두 수평 구간 $f(t)=2,4$에서 각각 많아야 한 점씩 만난다. 경계점 $(4,1)$을 지나면 $m=1/4$라서 $f(t)=2$의 후보 $t=8$이 그 구간을 벗어나고 $(4\\sqrt{3},3)$도 지나지 않는다. 따라서 서로 다른 $3$점에서 만나려면 $(4\\sqrt{3}, 3)$을 지나야 하므로 $3=4\\sqrt{3}m \\implies m=\\dfrac{\\sqrt{3}}{4}$이다. (이때 $t=\\frac{8}{\\sqrt{3}}, 4\\sqrt{3}, \\frac{16}{\\sqrt{3}}$에서 $3$개의 실근을 갖는다.)",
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
    "difficultyReason": "동적 원의 현 길이, 평행선 접선 경계, 불연속 계단함수와 직선의 교점 개수 분석을 요하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "현 길이와 높이 조건으로 원 위 점의 개수 $f(t)$를 구간별로 구하고 $f(t)=mt$의 교점 개수 조건을 판정한다.",
    "decisiveStep": "접하는 경계 $t=4, 4\\sqrt{3}$을 찾아 계단함수 $f(t)$를 세우고 $3$실근 조건 $m=\\frac{\\sqrt{3}}{4}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "계단함수 교점 개수를 이용한 원의 넓이 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_STEP_FUNC_CIRCLE_AREA_3ROOTS",
      "templateKey": "TPL_H1_CHORD_PARALLEL_LINES_MT",
      "why": "high1.json(2015 수학(상) 원과 직선) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_1학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ABP$의 넓이"
          }
        ],
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 $3$개의 실근"
          }
        ],
        "method": [
          {
            "term": "경계조건",
            "src": "solution",
            "quote": "t=4$에서 접하고",
            "evidenceType": "IMPLIED",
            "justification": "평행선-원 접선 경계별 교점 수 분류"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $\\sqrt{2}t$"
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
    "rpmPrimaryRecordId": "H1-RPM-068",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  }
];
