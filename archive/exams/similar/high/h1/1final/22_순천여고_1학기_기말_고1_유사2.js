/* 2022학년도 순천여고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "22_순천여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2022학년도 순천여고 1학년 1학기 기말고사 유사2";
window.examMeta = {
  "stem": "22_순천여고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/22_순천여고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "generatedAt": "2026-12-05"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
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
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리"
    ],
    "content": "두 점 $A(-1, 2)$, $B(3, 4)$에서 같은 거리에 있는 $y$축 위의 점의 좌표를 $(0, k)$라 할 때, $k$의 값은? [3.5점]",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$y$축 위의 점 $P(0, k)$에 대하여 $\\overline{PA}^2=\\overline{PB}^2$이므로\n$(0-(-1))^2+(k-2)^2=(0-3)^2+(k-4)^2$\n$1+k^2-4k+4=9+k^2-8k+16$\n$4k=20$이므로 $k=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 정점에서 같은 거리에 있는 y축 위 점의 좌표를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 제곱 등식 전개만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 두 점 거리 계산 대신 두 정점에서 같은 거리에 있는 좌표축 위 점을 구하도록 구조를 전환했다.",
    "level": "하",
    "primaryMethod": "등식 $\\overline{PA}^2=\\overline{PB}^2$을 세워 $k^2$항을 소거하고 $k$를 구한다.",
    "decisiveStep": "양변을 제곱해 근호를 없애고 $k^2$을 소거하여 일차방정식 $4k=20$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "같은 거리에 있는 축 위의 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EQUIDISTANT_AXIS_PT",
      "templateKey": "TPL_Y_AXIS_EQUIDISTANT",
      "why": "두 점에서 같은 거리에 있는 y축 위의 점"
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
            "quote": "좌표를"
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
            "quote": "두 점 $A(-1, 2)$, $B(3, 4)$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "절댓값",
      "일차부등식"
    ],
    "content": "일차부등식 $|ax-3|\\le b$의 해가 $-1\\le x\\le 4$일 때, 두 양수 $a, b$에 대하여 $a+b$의 값은? [3.6점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$a>0, b>0$이므로 $|ax-3|\\le b \\iff -b\\le ax-3\\le b \\iff \\dfrac{3-b}{a}\\le x\\le \\dfrac{3+b}{a}$이다.\n해가 $-1\\le x\\le 4$이므로 $\\dfrac{3-b}{a}=-1$, $\\dfrac{3+b}{a}=4$이다.\n두 식을 변끼리 더하면 $\\dfrac{6}{a}=3$이므로 $a=2$이고, $3+b=4a=8$에서 $b=5$이다.\n따라서 $a+b=2+5=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 부등식의 해로부터 미정계수를 역산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간 양 끝값 연립방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식을 풀어 해를 구하던 것에서 해로부터 절댓값 부등식의 계수 $a, b$를 역산하도록 역할을 전환했다.",
    "level": "하",
    "primaryMethod": "$\\dfrac{3-b}{a}=-1$과 $\\dfrac{3+b}{a}=4$를 연립해 $a=2, b=5$를 구한다.",
    "decisiveStep": "두 식을 더해 $b$를 바로 소거하여 $a=2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "일차부등식",
      "l3": "절댓값을 포함한 부등식",
      "l4": "해가 주어진 절댓값 부등식 계수 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_INEQ_REVERSE",
      "templateKey": "TPL_REVERSE_AB_FROM_INTERVAL",
      "why": "해로부터 절댓값 부등식 계수 역산"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "$|ax-3|\\le b$",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "일차부등식",
            "src": "stem",
            "quote": "일차부등식 $|ax-3|\\le b$"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a, b$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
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
    "content": "두 점 $(2, a)$, $(-1, 4)$를 지나는 직선이 직선 $3x-2y+5=0$과 수직일 때, 상수 $a$의 값은? [3.6점]",
    "choices": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$",
      "$6$"
    ],
    "answer": "④",
    "solution": "직선 $3x-2y+5=0$, 즉 $y=\\dfrac{3}{2}x+\\dfrac{5}{2}$의 기울기는 $\\dfrac{3}{2}$이다.\n두 직선이 서로 수직이므로 두 점 $(2, a)$, $(-1, 4)$를 지나는 직선의 기울기는 $-\\dfrac{2}{3}$이다.\n따라서 $\\dfrac{4-a}{-1-2}=-\\dfrac{2}{3}$에서 $\\dfrac{4-a}{-3}=-\\dfrac{2}{3}$, 즉 $4-a=2$이므로 $a=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 수직 조건을 이용해 미지 좌표를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 곱이 -1인 조건 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 조건을 일반형 직선과의 수직 조건으로 전환해 기울기 곱 $-1$을 적용하도록 변형했다.",
    "level": "하",
    "primaryMethod": "기울기 $\\dfrac{3}{2}$에 수직인 기울기 $-\\dfrac{2}{3}$와 두 점의 기울기를 같다고 둔다.",
    "decisiveStep": "분모 $-1-2=-3$을 정확히 계산해 $4-a=2$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PERP_SLOPE_PARAM",
      "templateKey": "TPL_TWO_PTS_PERP_LINE",
      "why": "두 점을 지나는 직선과 일반형 직선 수직"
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
            "quote": "직선 $3x-2y+5=0$"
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
            "quote": "두 점 $(2, a)$, $(-1, 4)$"
          }
        ],
        "condition": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "수직일 때"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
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
      "접선"
    ],
    "content": "원 $(x-1)^2+(y+2)^2=5$에 접하고 기울기가 $2$인 두 직선의 $y$절편의 합은? [3.7점]",
    "choices": [
      "$-8$",
      "$-4$",
      "$0$",
      "$4$",
      "$8$"
    ],
    "answer": "①",
    "solution": "기울기가 $2$인 직선을 $y=2x+n$, 즉 $2x-y+n=0$이라 하자.\n원의 중심 $(1, -2)$에서 이 직선까지의 거리가 반지름 $\\sqrt{5}$와 같으므로\n$\\dfrac{|2(1)-(-2)+n|}{\\sqrt{2^2+(-1)^2}}=\\sqrt{5} \\implies |n+4|=5$\n따라서 $n+4=5$ 또는 $n+4=-5$이므로 $n=1$ 또는 $n=-9$이다.\n구하는 $y$절편의 합은 $1+(-9)=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 원에 접하는 기울기 주어진 두 접선의 y절편 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-직선 거리 공식 적용만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 중심 원의 공식을 평행이동된 원의 중심-직선 거리 조건과 두 접선의 $y$절편 합으로 확장했다.",
    "level": "하",
    "primaryMethod": "접선을 $2x-y+n=0$으로 두고 중심 $(1, -2)$까지의 거리가 $\\sqrt{5}$인 두 $n$을 구해 더한다.",
    "decisiveStep": "$|n+4|=5$에서 두 $y$절편 $1, -9$를 모두 구해 더한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "평행이동된 원의 기울기 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SHIFTED_CIRCLE_TANGENT",
      "templateKey": "TPL_SLOPE_TANGENT_Y_INT_SUM",
      "why": "평행이동된 원의 접선 y절편 합"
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
            "term": "합",
            "src": "stem",
            "quote": "합은?"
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
            "quote": "원 $(x-1)^2+(y+2)^2=5$"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 $2$인"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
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
      "정수"
    ],
    "content": "방정식 $x^2+y^2-6x+2ay+10=0$이 나타내는 도형이 반지름의 길이가 $3$ 이하인 원이 되도록 하는 모든 정수 $a$의 개수는? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "④",
    "solution": "주어진 방정식을 표준형으로 변형하면 $(x-3)^2+(y+a)^2=a^2-1$이다.\n이 도형이 반지름의 길이가 $3$ 이하인 원이 되려면 $0<\\sqrt{a^2-1}\\le 3$, 즉 $0<a^2-1\\le 9$이어야 한다.\n따라서 $1<a^2\\le 10$이고, 이를 만족시키는 정수 $a$는 $-3, -2, 2, 3$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식이 특정 반지름 이하의 원이 될 조건을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변형과 부등식 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 원의 존재 조건에 반지름 $3$ 이하 상한 조건을 결합해 양쪽 부등식을 만족하는 정수 개수를 묻도록 변형했다.",
    "level": "하",
    "primaryMethod": "표준형 $(x-3)^2+(y+a)^2=a^2-1$에서 $0<a^2-1\\le 9$를 만족하는 정수 $a$를 센다.",
    "decisiveStep": "원이 되려면 $a^2-1>0$이어야 하므로 $a=\\pm 1, 0$이 제외됨을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 일반형",
      "l4": "반지름 범위 조건 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_RADIUS_BOUND",
      "templateKey": "TPL_GENERAL_CIRCLE_INT_COUNT",
      "why": "반지름 범위 제한 원의 방정식 정수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT"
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
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "도형의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "점과 직선 사이의 거리",
      "각의 이등분선"
    ],
    "content": "직선 $y=x+1$ 위의 점 $P$에서 두 직선 $x-2y+4=0$, $2x+y-5=0$까지의 거리가 같을 때, 가능한 모든 점 $P$의 $x$좌표의 합은? [3.8점]",
    "choices": [
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "점 $P$의 좌표를 $(a, a+1)$이라 하자.\n점 $P$에서 두 직선까지의 거리가 같으므로\n$\\dfrac{|a-2(a+1)+4|}{\\sqrt{1^2+(-2)^2}}=\\dfrac{|2a+(a+1)-5|}{\\sqrt{2^2+1^2}} \\implies |-a+2|=|3a-4|$\n(i) $-a+2=3a-4$일 때: $4a=6$이므로 $a=\\dfrac{3}{2}$이다.\n(ii) $-a+2=-(3a-4)$일 때: $2a=2$이므로 $a=1$이다.\n따라서 구하는 $x$좌표의 합은 $\\dfrac{3}{2}+1=\\dfrac{5}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선 위의 동점에서 두 직선까지의 거리가 같을 조건을 계산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 등식 및 절댓값 방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 직선 $y=1$ 위의 점을 기울기가 있는 직선 $y=x+1$ 위의 점 $(a, a+1)$로 확장했다.",
    "level": "하",
    "primaryMethod": "점 $P(a, a+1)$과 두 직선 사이의 거리 등식 $|-a+2|=|3a-4|$를 푼다.",
    "decisiveStep": "절댓값이 같을 때 부호가 같은 경우와 반대인 경우 두 일차방정식을 모두 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "직선 위 점의 각의 이등분선 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EQUIDISTANT_TWO_LINES",
      "templateKey": "TPL_POINT_ON_LINE_BISECTOR",
      "why": "직선 위의 점에서 두 직선까지 거리 같음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "합은?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리가 같을 때",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=x+1$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.9,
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
      "원과 직선"
    ],
    "content": "원 $x^2+y^2=5$ 위의 점 $(1, 2)$에서의 접선이 원 $(x-a)^2+(y+1)^2=5$에 접할 때, 모든 상수 $a$의 값의 합은? [3.9점]",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2=5$ 위의 점 $(1, 2)$에서의 접선의 방정식은 $x+2y=5$, 즉 $x+2y-5=0$이다.\n이 직선이 원 $(x-a)^2+(y+1)^2=5$에 접하므로 원의 중심 $(a, -1)$에서 직선까지의 거리가 반지름 $\\sqrt{5}$와 같다.\n$\\dfrac{|a+2(-1)-5|}{\\sqrt{1^2+2^2}}=\\sqrt{5} \\implies |a-7|=5$\n따라서 $a=12$ 또는 $a=2$이므로 구하는 합은 $12+2=14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "한 원 위의 접점이 주어진 접선이 다른 원에도 접할 조건을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 방정식과 중심-직선 거리 공식만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다른 원의 넓이를 이등분(중심 통과)하던 조건을 다른 원에 접할 조건으로 전환해 $a$가 $2$개 나오도록 변형했다.",
    "level": "하",
    "primaryMethod": "접선 $x+2y-5=0$과 중심 $(a, -1)$ 사이의 거리가 $\\sqrt{5}$임을 이용해 $a$를 구한다.",
    "decisiveStep": "$|a-7|=5$에서 두 값 $12$와 $2$를 모두 구해 합을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "공통접선 조건 미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMMON_TANGENT_PARAM",
      "templateKey": "TPL_TANGENT_TO_SECOND_CIRCLE",
      "why": "한 원의 접선이 다른 원에 접할 조건"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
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
            "term": "합",
            "src": "stem",
            "quote": "값의 합은?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선이",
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
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2=5$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동 > 대칭이동과 평행이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "평행이동",
      "원"
    ],
    "content": "원 $x^2+y^2-4x+2ay+1=0$을 직선 $y=x$에 대하여 대칭이동한 후, $x$축의 방향으로 $2$만큼 평행이동하였더니 원 $(x-1)^2+(y-2)^2=r^2$ ($r>0$)과 일치하였다. 상수 $a, r$에 대하여 $a+r$의 값은? [3.9점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "원 $x^2+y^2-4x+2ay+1=0$을 표준형으로 고치면 $(x-2)^2+(y+a)^2=a^2+3$이다.\n중심 $(2, -a)$를 직선 $y=x$에 대하여 대칭이동하면 $(-a, 2)$이고,\n이를 $x$축의 방향으로 $2$만큼 평행이동하면 $(-a+2, 2)$이다.\n이 점이 $(1, 2)$와 일치하므로 $-a+2=1$에서 $a=1$이다.\n반지름은 변하지 않으므로 $r^2=a^2+3=1+3=4$이고 $r>0$에서 $r=2$이다.\n따라서 $a+r=1+2=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 일반형을 표준형으로 고쳐 대칭이동 및 평행이동을 적용하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심 좌표 변환과 반지름 불변성 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 $y=x$ 대칭이동에 $x$축 평행이동을 추가 합성하여 이동 경로를 2단계로 확장했다.",
    "level": "하",
    "primaryMethod": "원 중심 $(2, -a)$를 $y=x$ 대칭 후 $(2, 0)$ 평행이동해 $(1, 2)$와 비교하고 반지름 $r$을 구한다.",
    "decisiveStep": "표준형 우변 $a^2+3$을 정확히 구해 $r=\\sqrt{1^2+3}=2$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동과 대칭이동",
      "l4": "원의 대칭·평행이동 합성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_SYM_SHIFT",
      "templateKey": "TPL_YX_SYM_PLUS_X_SHIFT",
      "why": "원의 y=x 대칭 후 평행이동 일치"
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
            "quote": "원 $(x-1)^2+(y-2)^2=r^2$"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동한 후",
            "evidenceType": "DIRECT"
          },
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동하였더니",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2-4x+2ay+1=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "평행사변형",
      "무게중심"
    ],
    "content": "네 점 $A(-1, a)$, $B(2, 1)$, $C(5, 4)$, $D(b, 6)$을 꼭짓점으로 하는 사각형 $ABCD$가 평행사변형일 때, 삼각형 $BCD$의 무게중심의 좌표를 $(p, q)$라 하자. $p+q$의 값은? [4.0점]",
    "choices": [
      "$\\frac{17}{3}$",
      "$6$",
      "$\\frac{19}{3}$",
      "$\\frac{13}{2}$",
      "$\\frac{20}{3}$"
    ],
    "answer": "⑤",
    "solution": "평행사변형 $ABCD$에서 두 대각선 $AC$와 $BD$의 중점이 서로 일치하므로\n$\\left(\\dfrac{-1+5}{2}, \\dfrac{a+4}{2}\\right)=\\left(\\dfrac{2+b}{2}, \\dfrac{1+6}{2}\\right)$\n따라서 $4=2+b$, $a+4=7$이므로 $b=2$, $a=3$이다.\n세 점 $B(2, 1)$, $C(5, 4)$, $D(2, 6)$을 꼭짓점으로 하는 삼각형 $BCD$의 무게중심의 좌표는\n$(p, q)=\\left(\\dfrac{2+5+2}{3}, \\dfrac{1+4+6}{3}\\right)=\\left(3, \\dfrac{11}{3}\\right)$이다.\n따라서 $p+q=3+\\dfrac{11}{3}=\\dfrac{20}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행사변형의 대각선 중점 성질과 삼각형 무게중심 공식을 결합한 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점 등식과 무게중심 좌표 평균 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수를 $A$와 $D$에 분산 배치하고 무게중심 대상을 삼각형 $ABC$에서 $BCD$로 전환했다.",
    "level": "중",
    "primaryMethod": "대각선 $AC, BD$의 중점 일치로 $b=2$를 구한 뒤 $B, C, D$의 무게중심을 계산한다.",
    "decisiveStep": "삼각형 $BCD$의 무게중심에 $A$가 아닌 $B, C, D$의 좌표를 정확히 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "평행사변형 중점과 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARALLELOGRAM_CENTROID",
      "templateKey": "TPL_BCD_CENTROID_SUM",
      "why": "평행사변형 대각선 중점과 삼각형 BCD 무게중심"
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
            "term": "좌표",
            "src": "stem",
            "quote": "좌표를"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심의",
            "evidenceType": "DIRECT"
          },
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "내분점",
      "넓이비",
      "기울기"
    ],
    "content": "세 점 $A(2, 5)$, $B(-1, -1)$, $C(7, 3)$을 꼭짓점으로 하는 삼각형 $ABC$에서 점 $A$를 지나는 직선이 선분 $BC$와 만나는 점을 $D$라 하자. $\\triangle ABD : \\triangle ACD = 1 : 3$일 때, 직선 $AD$의 기울기는? [4.0점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "두 삼각형 $ABD$와 $ACD$는 높이가 같으므로 넓이의 비는 밑변의 길이의 비 $\\overline{BD}:\\overline{DC}=1:3$과 같다.\n즉, 점 $D$는 선분 $BC$를 $1:3$으로 내분하는 점이므로\n$D\\left(\\dfrac{1\\cdot 7+3\\cdot(-1)}{1+3}, \\dfrac{1\\cdot 3+3\\cdot(-1)}{1+3}\\right)=D(1, 0)$이다.\n따라서 두 점 $A(2, 5)$와 $D(1, 0)$을 지나는 직선 $AD$의 기울기는 $\\dfrac{5-0}{2-1}=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 넓이 비를 내분비로 환산해 직선의 기울기를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1:3 내분점 공식과 두 점 사이의 기울기 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점 $D$의 좌표 차 대신 점 $A$와 $D$를 잇는 직선 $AD$의 기울기를 구하도록 목표를 전환했다.",
    "level": "중",
    "primaryMethod": "넓이 비 $1:3$에서 $BC$의 $1:3$ 내분점 $D(1, 0)$을 구한 뒤 직선 $AD$의 기울기를 계산한다.",
    "decisiveStep": "내분 공식에서 $B(-1,-1)$에 $3$, $C(7,3)$에 $1$을 엇갈려 곱한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "내분점",
      "l4": "삼각형 넓이 비와 내분점 직선 기울기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_AREA_RATIO_DIV_LINE",
      "templateKey": "TPL_DIV_POINT_AD_SLOPE",
      "why": "넓이 비 내분점과 직선 AD 기울기"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기는?"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "내분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$에서"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "방정식과 부등식 > 이차함수와 이차부등식",
    "tags": [
      "방정식과 부등식",
      "이차함수",
      "이차부등식"
    ],
    "content": "아래로 볼록하고 $x$축과 두 점 $(-2, 0)$, $(3, 0)$에서 만나는 이차함수 $y=ax^2+bx+c$의 그래프에 대하여, 이차부등식 $cx^2+bx+a\\ge 0$의 해는? (단, $a, b, c$는 상수이다.) [4.0점]",
    "choices": [
      "$x\\le -\\dfrac{1}{2}$ 또는 $x\\ge \\dfrac{1}{3}$",
      "$-\\dfrac{1}{3}\\le x\\le \\dfrac{1}{2}$",
      "$-\\dfrac{1}{2}\\le x\\le \\dfrac{1}{3}$",
      "$x\\le -3$ 또는 $x\\ge 2$",
      "$-3\\le x\\le 2$"
    ],
    "answer": "③",
    "solution": "그래프가 아래로 볼록하므로 $a>0$이고 $x$절편이 $-2, 3$이므로\n$ax^2+bx+c=a(x+2)(x-3)=a(x^2-x-6)=ax^2-ax-6a$이다.\n따라서 $b=-a$, $c=-6a$이다.\n이를 $cx^2+bx+a\\ge 0$에 대입하면 $-6ax^2-ax+a\\ge 0$이다.\n$a>0$이므로 양변을 $-a$로 나누면 $6x^2+x-1\\le 0$, 즉 $(3x-1)(2x+1)\\le 0$이다.\n따라서 구하는 해는 $-\\dfrac{1}{2}\\le x\\le \\dfrac{1}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 개형과 x절편 조건이 문장으로 완결되어 별도 도형 없이 풀 수 있는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비 결정과 부호 반전 인수분해만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $a$와 상수항 $c$의 자리를 뒤바꾼 부등식 $cx^2+bx+a\\ge 0$을 풀도록 구조를 발전시켰다.",
    "level": "중",
    "primaryMethod": "$b=-a, c=-6a$ ($a>0$)를 대입해 $-a$로 나눌 때 부등호 방향을 뒤집어 $6x^2+x-1\\le 0$을 푼다.",
    "decisiveStep": "$a>0$이므로 $-a<0$으로 나눌 때 부등호가 $\\ge$에서 $\\le$로 바뀜을 정확히 처리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차함수와 이차부등식",
      "l4": "계수 역순 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_REVERSE_COEFF_QUAD_INEQ",
      "templateKey": "TPL_SWAP_AC_INEQ_SIGN",
      "why": "계수 역순 이차부등식 부호 반전"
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
            "quote": "해는?"
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $cx^2+bx+a\\ge 0$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=ax^2+bx+c$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.0,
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
      "축에 접하는 원"
    ],
    "content": "중심이 직선 $y=2x-1$ 위에 있고 $y$축에 접하는 원이 점 $(2, 1)$을 지날 때, 가능한 모든 원의 반지름의 길이의 합은? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "원의 중심의 좌표를 $(a, 2a-1)$이라 하면 $y$축에 접하므로 반지름의 길이는 $|a|$이다.\n원의 방정식은 $(x-a)^2+(y-2a+1)^2=a^2$이다.\n이 원이 점 $(2, 1)$을 지나므로 $(2-a)^2+(2-2a)^2=a^2$이다.\n전개하여 정리하면 $4a^2-12a+8=0$, 즉 $a^2-3a+2=(a-1)(a-2)=0$이므로 $a=1$ 또는 $a=2$이다.\n따라서 가능한 두 원의 반지름의 길이는 $1$과 $2$이므로 그 합은 $1+2=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y축에 접하고 중심이 직선 위에 있는 원의 방정식을 세우는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지나는 점 대입 및 이차방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 접함에서 $y$축 접함으로 바꾸고 두 원의 반지름 합을 묻도록 목표를 전환했다.",
    "level": "중",
    "primaryMethod": "중심을 $(a, 2a-1)$, 반지름을 $|a|$로 두고 점 $(2, 1)$을 대입해 $a$에 대한 이차방정식을 푼다.",
    "decisiveStep": "중심 $(a, 2a-1)$의 $x$좌표의 절댓값이 반지름임을 적용해 $(x-a)^2+(y-2a+1)^2=a^2$을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "축에 접하는 원",
      "l4": "직선 위 중심이고 y축에 접하는 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT_AXIS",
      "templateKey": "TPL_TANGENT_Y_AXIS_TWO_RADII",
      "why": "y축에 접하는 두 원의 반지름 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "합은?"
          }
        ],
        "method": [
          {
            "term": "원",
            "src": "solution",
            "quote": "원의 방정식은",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원이 점 $(2, 1)$을"
          }
        ],
        "condition": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x-1$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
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
    "category": "여러 가지 부등식 > 연립이차부등식",
    "tags": [
      "방정식과 부등식",
      "연립부등식",
      "이차부등식",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases} 2x+3\\ge x-1 \\\\ x^2+x-6<0 \\end{cases}$을 만족시키는 모든 실수 $x$가 부등식 $x^2+(4-m)x-4m<0$을 만족시키도록 하는 정수 $m$의 최솟값은? [4.1점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "첫째 부등식에서 $x\\ge -4$이고, 둘째 부등식 $(x+3)(x-2)<0$에서 $-3<x<2$이다.\n따라서 연립부등식의 해는 $-3<x<2$이다.\n한편 $x^2+(4-m)x-4m=(x+4)(x-m)<0$이 $-3<x<2$인 모든 실수 $x$에 대하여 성립하려면 $m>-4$이고 해 $-4<x<m$이 구간 $-3<x<2$를 포함해야 한다.\n따라서 $m\\ge 2$이므로 정수 $m$의 최솟값은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립부등식의 해가 매개변수 이차부등식의 해에 포함될 조건을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 수직선 포함 관계 판별만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식의 방향과 경계 인수 $x+4$를 새로 설계해 포함 관계 경계 등호 $m\\ge 2$를 판정하도록 변형했다.",
    "level": "중",
    "primaryMethod": "연립부등식의 해 $-3<x<2$가 $(x+4)(x-m)<0$의 해 $-4<x<m$에 포함되도록 $m\\ge 2$를 세운다.",
    "decisiveStep": "둘 다 열린 구간이므로 $m=2$일 때도 $-4<x<2$가 $-3<x<2$를 포함함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "부등식 해의 포함 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INEQ_INCLUSION_PARAM",
      "templateKey": "TPL_OPEN_SUBSET_BOUND",
      "why": "연립부등식 해 포함 조건 최솟값"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x+4)(x-m)<0",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $x^2+(4-m)x-4m<0$"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $m$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "이차부등식",
      "판별식"
    ],
    "content": "이차부등식 $(a-2)x^2-2(a-2)x+3\\le 0$의 해가 오직 하나 존재하도록 하는 실수 $a$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "이차부등식이므로 $a-2\\ne 0$이다.\n$(a-2)x^2-2(a-2)x+3\\le 0$의 해가 오직 하나 존재하려면 이차항의 계수가 양수($a-2>0$)이고 판별식 $\\dfrac{D}{4}=0$이어야 한다.\n$\\dfrac{D}{4}=(a-2)^2-3(a-2)=(a-2)(a-5)=0$\n$a>2$이므로 $a=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식의 해가 오직 하나일 조건(아래로 볼록, 중근)을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 부호 조건과 판별식 등식만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호 방향을 $\\ge 0$에서 $\\le 0$으로 바꾸고 계수를 $a-2$로 단순화하여 아래로 볼록+접함 조건을 묻도록 변형했다.",
    "level": "중",
    "primaryMethod": "이차항 계수 $a-2>0$과 판별식 $\\dfrac{D}{4}=(a-2)^2-3(a-2)=0$을 연립해 $a=5$를 구한다.",
    "decisiveStep": "부등호가 $\\le 0$이므로 위로 볼록이 아니라 아래로 볼록($a>2$)이어야 해가 1개임을 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차부등식의 해의 조건",
      "l4": "해가 오직 하나인 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_INEQ_UNIQUE_SOL",
      "templateKey": "TPL_LE_ZERO_UNIQUE_SOL",
      "why": "le 0 해가 오직 하나인 이차부등식"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가"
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
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $(a-2)x^2-2(a-2)x+3\\le 0$"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 연립이차부등식",
    "tags": [
      "방정식과 부등식",
      "연립이차부등식",
      "정수",
      "자연수"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases} x^2-(a^2-2)x-2a^2>0 \\\\ x^2+(a-5)x-5a<0 \\end{cases}$을 만족시키는 정수 $x$가 존재하지 않도록 하는 모든 자연수 $a$의 값의 합은? [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$5$",
      "$6$",
      "$9$"
    ],
    "answer": "③",
    "solution": "첫째 부등식은 $(x-a^2)(x+2)>0$이므로 $x<-2$ 또는 $x>a^2$이다.\n둘째 부등식은 $(x+a)(x-5)<0$이고 $a$가 자연수이므로 $-a<5$, 즉 $-a<x<5$이다.\n두 부등식의 공통 범위는 $-a<x<-2$ 또는 $a^2<x<5$이다.\n만족시키는 정수 $x$가 존재하지 않으려면:\n(1) $-a<x<-2$에 정수가 없어야 하므로 $-a\\ge -3$, 즉 $a\\le 3$이다.\n(2) $a^2<x<5$에 정수가 없어야 하므로 $a^2\\ge 4$, 즉 자연수 $a\\ge 2$이다.\n(1), (2)에서 $a=2, 3$이므로 모든 자연수 $a$의 값의 합은 $2+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수가 포함된 두 이차부등식의 교집합에 정수가 없을 조건을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 양쪽 구간 정수 부재 경계 부등식만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양쪽 갈래 구간 $-a<x<-2$와 $a^2<x<5$ 모두에서 정수 부재 조건을 동시에 따져 $a=2, 3$을 좁히도록 변형했다.",
    "level": "상",
    "primaryMethod": "첫째 부등식 $x<-2$ 또는 $x>a^2$과 둘째 부등식 $-a<x<5$의 교집합 양쪽 구간에서 정수 부재 조건을 세운다.",
    "decisiveStep": "$-a\\ge -3$($a\\le 3$)과 $a^2\\ge 4$($a\\ge 2$)를 동시에 만족하는 자연수가 $2, 3$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "정수 해 부재 자연수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_NO_INT_SOL",
      "templateKey": "TPL_BILATERAL_NO_INT_NAT",
      "why": "양쪽 구간 정수 해 없음 자연수 합"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL_NUMBER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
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
            "term": "인수분해",
            "src": "solution",
            "quote": "$(x-a^2)(x+2)>0$",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
          },
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $a$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "도형의 방정식 > 평면좌표와 직선",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "직선의 방정식",
      "수직이등분선"
    ],
    "content": "세 점 $A(1, 1)$, $B(5, -2)$, $C(1, 11)$을 꼭짓점으로 하는 삼각형 $ABC$에 대하여 선분 $BA$의 $A$ 쪽 연장선 위에 $\\overline{AC}=\\overline{AD}$가 되도록 점 $D$를 잡는다. 선분 $CD$의 수직이등분선과 직선 $BC$의 교점의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [4.2점]",
    "choices": [
      "$-12$",
      "$-9$",
      "$-6$",
      "$3$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$\\overline{AB}=\\sqrt{(5-1)^2+(-2-1)^2}=5$, $\\overline{AC}=\\sqrt{(1-1)^2+(11-1)^2}=10$이다.\n선분 $BA$의 $A$ 쪽 연장선 위에 $\\overline{AD}=\\overline{AC}=10=2\\overline{AB}$가 되도록 점 $D$를 잡으면,\n$D=A+2(A-B)=(1, 1)+2(-4, 3)=(-7, 7)$이다.\n선분 $CD$의 중점은 $M\\left(\\dfrac{1-7}{2}, \\dfrac{11+7}{2}\\right)=M(-3, 9)$이고, $\\overline{AC}=\\overline{AD}$이므로 선분 $CD$의 수직이등분선은 두 점 $A(1, 1)$과 $M(-3, 9)$를 지난다.\n직선 $AM$의 방정식은 $y-1=\\dfrac{9-1}{-3-1}(x-1)$, 즉 $y=-2x+3$이다.\n한편 직선 $BC$의 방정식은 $y+2=\\dfrac{11-(-2)}{1-5}(x-5)$, 즉 $13x+4y=57$이다.\n두 직선을 연립하면 $13x+4(-2x+3)=57 \\implies 5x=45 \\implies x=9$, $y=-15$이다.\n따라서 $(a, b)=(9, -15)$이므로 $a+b=9+(-15)=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 꼭짓점 좌표가 모두 주어져 연장선과 수직이등분선의 교점을 대수적으로 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "길이 비를 이용한 점 D 좌표 및 두 직선 연립만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표가 정수 교점 $(9, -15)$로 떨어지도록 삼각형 좌표를 전면 재구성하고 $\\overline{AD}=2\\overline{AB}$ 비율을 활용하도록 변형했다.",
    "level": "중",
    "primaryMethod": "$\\overline{AC}=10, \\overline{AB}=5$로부터 $D(-7, 7)$을 구하고 $CD$ 중점 $M$과 $A$를 잇는 직선 $AM$과 직선 $BC$를 연립한다.",
    "decisiveStep": "$\\overline{AC}=\\overline{AD}$이므로 $CD$의 수직이등분선이 점 $A$를 지남을 이용해 기울기를 바로 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 교점",
      "l4": "수직이등분선과 직선의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PERP_BISECTOR_INTERSECT",
      "templateKey": "TPL_ISOSCELES_BISECTOR_LINE",
      "why": "선분 연장선 수직이등분선과 변의 교점"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLETE_SQUARE",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "교점의 좌표를"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점은",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$에"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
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
      "현의 수직이등분선"
    ],
    "content": "직선 $y=2x-1$이 원 $(x-3)^2+(y-2)^2=10$과 만나는 두 점을 $A, B$라 할 때, 두 점 $A, B$에서 같은 거리에 있는 $x$축 위의 점을 $P(a, 0)$이라 하자. $a$의 값은? [4.3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "두 점 $A, B$에서 같은 거리에 있는 점들의 자취는 현 $AB$의 수직이등분선이며, 이는 원의 중심 $(3, 2)$를 지나고 직선 $y=2x-1$에 수직인 직선이다.\n기울기가 $-\\dfrac{1}{2}$이고 점 $(3, 2)$를 지나는 직선의 방정식은 $y-2=-\\dfrac{1}{2}(x-3)$이다.\n이 직선이 $x$축 위의 점 $P(a, 0)$을 지나므로 $-2=-\\dfrac{1}{2}(a-3)$, 즉 $a-3=4$에서 $a=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 현의 수직이등분선이 원의 중심을 지난다는 성질을 이용하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 직선 방정식과 x절편 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축 위의 점 대신 $x$축 위의 점 $P(a, 0)$을 구하도록 좌표를 전환하고 원의 중심과 반지름을 새로 설계했다.",
    "level": "중",
    "primaryMethod": "현 $AB$의 수직이등분선이 원 중심 $(3, 2)$를 지남을 이용해 $x$절편 $a$를 구한다.",
    "decisiveStep": "교점 $A, B$를 직접 구하지 않고 원 중심 $(3, 2)$를 지나는 수직선 $y-2=-\\dfrac{1}{2}(x-3)$을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "현의 성질",
      "l4": "현의 수직이등분선 축 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CHORD_PERP_BISECTOR",
      "templateKey": "TPL_X_AXIS_INTERCEPT_CENTER",
      "why": "현의 수직이등분선과 x축 교점"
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
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x-1$"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기가",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-3)^2+(y-2)^2=10$"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "같은 거리에"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동 > 대칭이동과 최단거리",
    "tags": [
      "도형의 방정식",
      "대칭이동",
      "최단거리",
      "수선의 발"
    ],
    "content": "좌표평면 위에 점 $A(t, 0)$ ($0<t<4$)과 직선 $l: y=-2x+8$이 있다. 점 $A$를 고정하고, 점 $B$는 직선 $l$의 제1사분면 부분 위에서, 점 $C$는 $y$축 위에서 움직인다. $\\overline{AC}+\\overline{BC}$의 최솟값이 $2\\sqrt{5}$일 때, 이 최솟값을 만드는 점 $B$의 좌표를 $(a,b)$라 하면 $t+a+b$의 값은? [4.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "점 $A(t, 0)$을 $y$축에 대하여 대칭이동한 점은 $A'(-t, 0)$이다.\n$\\overline{AC}+\\overline{BC}=\\overline{A'C}+\\overline{BC}\\ge \\overline{A'B}$이다. $0<t<4$에서 직선 $l$에 내린 수선의 발은 제1사분면에 있고, 그 점과 $A'$을 잇는 선분은 $y$축과 만난다. 따라서 최솟값은 점 $A'(-t, 0)$에서 직선 $l: 2x+y-8=0$까지의 거리와 같다.\n$0<t<4$이므로 $\\dfrac{|-2t-8|}{\\sqrt{5}}=\\dfrac{2t+8}{\\sqrt{5}}=2\\sqrt{5}$에서 $2t+8=10$, 즉 $t=1$이다.\n이때 점 $B(a, b)$는 $A'(-1, 0)$에서 직선 $l$에 내린 수선의 발이다.\n직선 $A'B$의 기울기는 $\\dfrac{1}{2}$이므로 방정식은 $y=\\dfrac{1}{2}(x+1)$이다.\n$y=-2x+8$과 연립하면 $\\dfrac{1}{2}(x+1)=-2x+8 \\implies \\dfrac{5}{2}x=\\dfrac{15}{2} \\implies x=3$, $y=2$이다.\n따라서 $B(3, 2)$이므로 $t+a+b=1+3+2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y축 대칭이동과 점-직선 최단거리 및 수선의 발 좌표를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 공식으로 t를 구한 뒤 수직 직선 연립으로 수선의 발을 구해 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 위 반사 점을 $y$축 위 반사 점으로 바꾸고 직선 $l$의 기울기를 $-2$로 전환해 제1사분면 수선의 발을 역산하도록 심화했다.",
    "level": "상",
    "primaryMethod": "점 $A(t, 0)$을 $y$축 대칭한 $A'(-t, 0)$에서 직선 $l$까지의 거리로 $t=1$을 구한 뒤 수선의 발 $B$를 찾는다.",
    "decisiveStep": "최솟값이 수선의 발 $B$에서 발생하므로 직선 $A'B$가 $l$에 수직임($m=\\dfrac{1}{2}$)을 이용해 $B$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동을 이용한 최단거리",
      "l4": "반사 최단거리 역산과 수선의 발"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_REFLECT_SHORTEST_FOOT",
      "templateKey": "TPL_Y_AXIS_REFLECT_FOOT",
      "why": "y축 반사 최단거리와 수선의 발 좌표"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $2\\sqrt{5}$"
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
            "term": "거리",
            "src": "solution",
            "quote": "거리와",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $l: y=-2x+8$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "도형의 방정식 > 정점을 지나는 직선",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "정점",
      "최대 거리"
    ],
    "content": "점 $P(4, 3)$과 직선 $(k+2)x+(2k-1)y-5k=0$ 사이의 거리가 최대가 될 때, 실수 $k$의 값은? [4.4점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "주어진 직선을 $k$에 대하여 정리하면 $k(x+2y-5)+(2x-y)=0$이다.\n$x+2y-5=0$과 $2x-y=0$을 연립하면 $x=1, y=2$이므로 이 직선은 $k$의 값에 관계없이 항상 점 $Q(1, 2)$를 지난다.\n점 $P(4, 3)$과 직선 사이의 거리가 최대가 되려면 직선이 선분 $PQ$와 수직이어야 한다.\n직선 $PQ$의 기울기가 $\\dfrac{3-2}{4-1}=\\dfrac{1}{3}$이므로 구하는 직선의 기울기는 $-3$이다.\n따라서 $-\\dfrac{k+2}{2k-1}=-3$에서 $k+2=6k-3$, 즉 $5k=5$이므로 $k=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 직선이 지나는 정점을 찾고 점과의 거리가 최대가 되는 수직 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정점 도출 및 기울기 곱 -1 방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 $k$ 항등식 계수와 기준점 $P$를 모두 새로 구성해 정점 $Q(1, 2)$와의 수직 조건으로 $k$를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "직선을 $k$로 묶어 정점 $Q(1, 2)$를 찾은 뒤 직선 $PQ$와 수직이 되는 기울기 $-3$ 조건으로 $k$를 구한다.",
    "decisiveStep": "점 $P$에서 정점 $Q$를 지나는 직선까지의 거리의 최댓값은 직선이 $PQ$와 수직일 때임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "정점을 지나는 직선",
      "l4": "점과 정점 직선 거리의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FIXED_PT_MAX_DIST",
      "templateKey": "TPL_PERP_TO_PQ_K_VALUE",
      "why": "정점 직선 거리 최대일 때 k값"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리가 최대가"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기가",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $(k+2)x+(2k-1)y-5k=0$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "도형의 방정식 > 원과 평면좌표",
    "tags": [
      "도형의 방정식",
      "각의 이등분선",
      "아폴로니우스의 원",
      "삼각형 넓이"
    ],
    "content": "좌표평면 위의 세 점 $A(-3, 0)$, $B(6, 0)$, $C(a, b)$를 꼭짓점으로 하는 삼각형 $ABC$에서 $\\angle ACB$의 이등분선이 원점 $O$를 지날 때, 삼각형 $ABC$의 넓이의 최댓값은? [4.5점]",
    "choices": [
      "$15$",
      "$18$",
      "$21$",
      "$24$",
      "$27$"
    ],
    "answer": "⑤",
    "solution": "원점 $O$는 선분 $AB$의 내부에 있고 $AO:OB=3:6=1:2$이다.\n각의 이등분선 정리에서 $CA:CB=1:2$이므로 $2CA=CB$이다.\n$C=(a,b)$라 하고 거리의 제곱을 비교하면\n$4\\{(a+3)^2+b^2\\}=(a-6)^2+b^2$이다.\n전개하면 $3a^2+36a+3b^2=0$이고,\n완전제곱으로 묶으면 $(a+6)^2+b^2=36$이다.\n따라서 $|b|\\le6$이다.\n밑변 $AB=9$이므로 삼각형의 넓이는 $\\dfrac12\\times9\\times|b|\\le27$이다.\n실제로 $C=(-6,6)$ 또는 $(-6,-6)$이면 거리비 $CA:CB=1:2$이고 세 점이 일직선 위에 있지 않다.\n각의 이등분선 정리의 역에 따라 $CO$는 $\\angle ACB$의 이등분선이며 두 점 모두 높이 $6$을 만든다.\n따라서 넓이의 최댓값은 $27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 각의 이등분선 성질과 아폴로니우스의 원을 결합한 순수 수식·논증 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1:2 내·외분점 원의 반지름과 밑변×높이 최댓값 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$1:2$ 비율의 아폴로니우스의 원을 좌표축 위의 정점 $A(-3, 0), B(6, 0)$으로 재구성해 정수 최대 넓이를 구하도록 심화했다.",
    "level": "상",
    "primaryMethod": "각의 이등분선 정리로 $\\overline{AC}:\\overline{BC}=1:2$임을 밝히고 아폴로니우스의 원 반지름 $6$을 높이 최댓값으로 사용한다.",
    "decisiveStep": "2CA=CB를 거리 제곱으로 써 (a+6)²+b²=36을 얻는다. |b|≤6이고 C=(−6,±6)에서 각의 이등분선 조건과 최대 높이가 모두 성립한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "아폴로니우스의 원",
      "l4": "각의 이등분선과 삼각형 최대 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_APOLLONIUS_MAX_AREA",
      "templateKey": "TPL_ANGLE_BISECTOR_1_TO_2",
      "why": "각의 이등분선 아폴로니우스의 원 최대 넓이"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_VARIABLE_SIGN",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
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
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$에서"
          }
        ],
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
    "points": 6.0,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동 > 이차함수의 평행이동",
    "tags": [
      "서답형",
      "이차함수",
      "평행이동",
      "최솟값"
    ],
    "content": "이차함수 $y=x^2+2ax+6$의 그래프를 $x$축의 방향으로 $b$만큼, $y$축의 방향으로 $-3$만큼 평행이동하였더니 $x=4$에서 최솟값 $-1$을 가질 때, 양수 $a$와 상수 $b$에 대하여 $a+b$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "$8$",
    "solution": "$y=x^2+2ax+6=(x+a)^2-a^2+6$의 꼭짓점의 좌표는 $(-a, -a^2+6)$이다.\n이를 $x$축의 방향으로 $b$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 그래프의 꼭짓점의 좌표는 $(-a+b, -a^2+3)$이다.\n평행이동한 그래프가 $x=4$에서 최솟값 $-1$을 가지므로\n$-a+b=4$, $-a^2+3=-1$이다.\n$a^2=4$이고 $a>0$이므로 $a=2$이다.\n따라서 $-2+b=4$에서 $b=6$이므로 $a+b=2+6=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 꼭짓점 평행이동과 최솟값 조건을 연립하는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점 좌표 이동과 양수 a 결정만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수에 미지수 $a$를 배치해 완전제곱식으로 꼭짓점을 구한 뒤 양수 조건으로 $a$를 결정하도록 변형했다.",
    "level": "하",
    "primaryMethod": "표준형 꼭짓점 $(-a, -a^2+6)$을 $(b, -3)$만큼 이동한 좌표가 $(4, -1)$임을 연립한다.",
    "decisiveStep": "$-a^2+3=-1$에서 $a>0$ 조건으로 $a=2$를 선택해 $b=6$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "이차함수 꼭짓점 평행이동 서답형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARABOLA_SHIFT_VERTEX",
      "templateKey": "TPL_FIND_AB_SUM_POS_A",
      "why": "이차함수 평행이동 미지 일차항 계수"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값 $-1$을"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동하였더니",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+2ax+6$"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "방정식과 부등식 > 이차다항식과 부등식",
    "tags": [
      "서답형",
      "이차다항식",
      "이차부등식",
      "판별식"
    ],
    "content": "이차다항식 $P(x)$가 다음 조건을 만족시킬 때, $P(5)$의 값을 구하시오. [7점]<br><div class='note-box'>(가) 부등식 $P(x)\\le 2x+1$의 해는 $-1\\le x\\le 3$이다.<br>(나) 모든 실수 $x$에 대하여 $P(x)\\ge -1$이다.</div>",
    "choices": [],
    "answer": "$17$",
    "solution": "조건 (가)에 의하여 $P(x)-(2x+1)=a(x+1)(x-3)$ ($a>0$)이라 할 수 있다.\n따라서 $P(x)=ax^2+2(1-a)x+(1-3a)$이다.\n조건 (나)에서 모든 실수 $x$에 대하여 $P(x)\\ge -1$, 즉 $ax^2+2(1-a)x+(2-3a)\\ge 0$이 성립해야 한다.\n$a>0$이므로 이차방정식 $ax^2+2(1-a)x+(2-3a)=0$의 판별식 $\\dfrac{D}{4}\\le 0$이어야 한다.\n$\\dfrac{D}{4}=(1-a)^2-a(2-3a)=4a^2-4a+1=(2a-1)^2\\le 0$\n실수 $a$에 대하여 $(2a-1)^2\\ge 0$이므로 $2a-1=0$, 즉 $a=\\dfrac{1}{2}$이다.\n그러므로 $P(x)=\\dfrac{1}{2}(x+1)(x-3)+2x+1$이고, $P(5)=\\dfrac{1}{2}(6)(2)+11=17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식의 해와 절대부등식 조건으로 이차다항식을 유일 결정하는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식의 완전제곱식 (2a-1)^2<=0 도출만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 경계 $x$를 $2x+1$로 일반화하고 판별식이 $(2a-1)^2\\le 0$으로 완결되도록 역설계해 심화했다.",
    "level": "최상",
    "primaryMethod": "$P(x)-(2x+1)=a(x+1)(x-3)$ ($a>0$)을 세운 뒤 $P(x)+1\\ge 0$의 판별식이 완전제곱식임을 이용한다.",
    "decisiveStep": "$(2a-1)^2\\le 0$에서 유일한 실수 $a=\\dfrac{1}{2}$이 결정됨을 보인다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차부등식과 판별식",
      "l4": "직선 부등식과 최솟값으로 다항식 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POLY_INEQ_UNIQUE_A",
      "templateKey": "TPL_LINE_BOUND_MIN_DISC_ZERO",
      "why": "직선 부등식 해와 최소값 판별식 유일 결정"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "이차다항식 $P(x)$"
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
            "term": "해",
            "src": "stem",
            "quote": "해는 $-1\\le x\\le 3$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "도형의 방정식 > 원과 직선의 교점과 외분점",
    "tags": [
      "서답형",
      "원의 방정식",
      "직선",
      "외분점"
    ],
    "content": "원 $(x-2)^2+(y-1)^2=k$와 직선 $y=x+1$이 서로 다른 두 점 $P, Q$에서 만난다. 선분 $PQ$를 $2:1$로 외분하는 점의 $x$좌표가 $7$일 때, 상수 $k$의 값을 구하시오. (단, 점 $P$의 $x$좌표는 점 $Q$의 $x$좌표보다 작다.) [7점]",
    "choices": [],
    "answer": "$10$",
    "solution": "$y=x+1$을 원의 방정식에 대입하면 $(x-2)^2+x^2=k$, 즉 $2x^2-4x+4-k=0$이다.\n두 점 $P, Q$의 $x$좌표를 각각 $\\alpha, \\beta$ ($\\alpha<\\beta$)라 하면 근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=\\dfrac{4-k}{2}$이다.\n선분 $PQ$를 $2:1$로 외분하는 점의 $x$좌표는 $\\dfrac{2\\beta-\\alpha}{2-1}=2\\beta-\\alpha=7$이다.\n$\\alpha+\\beta=2$와 $2\\beta-\\alpha=7$을 연립하면 $3\\beta=9$이므로 $\\beta=3$, $\\alpha=-1$이다.\n따라서 $\\alpha\\beta=-3=\\dfrac{4-k}{2}$에서 $4-k=-6$, 즉 $k=10$이다. (판별식 $\\dfrac{D}{4}=4-2(-6)=16>0$이므로 서로 다른 두 점에서 만난다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선의 두 교점의 x좌표에 외분점 공식을 적용해 k를 구하는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 2:1 외분점 식 연립만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점 대신 $2:1$ 외분점 조건을 주어 $\\alpha, \\beta$의 차연립으로 두 교점의 $x$좌표를 먼저 결정한 뒤 $k$를 역산하도록 심화했다.",
    "level": "최상",
    "primaryMethod": "연립방정식 $2x^2-4x+4-k=0$의 두 근 $\\alpha, \\beta$에 대해 $\\alpha+\\beta=2$와 외분 조건 $2\\beta-\\alpha=7$을 연립한다.",
    "decisiveStep": "외분점 공식 $\\dfrac{2\\beta-\\alpha}{2-1}=7$의 부호를 정확히 세워 $\\beta=3, \\alpha=-1$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "원과 직선 교점 외분점 역산 서답형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_EXT_DIV",
      "templateKey": "TPL_TWO_TO_ONE_EXT_DIV_K",
      "why": "원과 직선 교점 2:1 외분점 k 역산"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-2)^2+(y-1)^2=k$"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "외분하는 점",
            "evidenceType": "DIRECT"
          },
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=x+1$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
