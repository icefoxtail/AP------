window.examTitle = "22_금당고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2022학년도 금당고 1학년 1학기 기말고사 유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "대칭이동"
    ],
    "content": "점 $P(a, -4)$를 직선 $y=x$에 대하여 대칭이동한 후 $x$축에 대하여 대칭이동한 점의 좌표가 $(-4, -4)$일 때, $a$의 값은? [3.8점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "점 $P(a, -4)$를 직선 $y=x$에 대하여 대칭이동한 점은 $(-4, a)$이고,\n이 점을 $x$축에 대하여 대칭이동한 점은 $(-4, -a)$이다.\n따라서 $(-4, -a)=(-4, -4)$이므로 $-a=-4$, 즉 $a=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 대칭이동 후 좌표를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 규칙 순차 적용만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $y=x$ 대칭이동을 $y=x$ 대칭 후 $x$축 대칭으로 2단계 합성하고 원래 점의 좌표 $a$를 역산하도록 변형했다.",
    "level": "하",
    "primaryMethod": "$y=x$ 대칭과 $x$축 대칭을 차례로 적용해 얻은 $(-4, -a)$를 $(-4, 3)$과 비교한다.",
    "decisiveStep": "부호 변화 $-a=-4$에서 $a=4$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "합성 대칭이동 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_REFLECTION_POINT",
      "templateKey": "TPL_COMPOSITE_REFLECT_RECOVER",
      "why": "high1.json H1-RPM-070: 합성 대칭이동 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동한 점의 좌표"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_POINT",
    "rpmPrimaryRecordId": "H1-RPM-078",
    "subUnit": "합성 변환",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "일차부등식",
    "tags": [
      "객관식",
      "절댓값",
      "부등식",
      "자연수"
    ],
    "content": "부등식 $|x-3|\\le 2$를 만족시키는 모든 자연수 $x$의 값의 합은? [3.8점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "④",
    "solution": "부등식 $|x-3|\\le 2$는 $-2\\le x-3\\le 2$이므로 $1\\le x\\le 5$이다.\n만족시키는 자연수 $x$는 $1, 2, 3, 4, 5$이므로 그 합은 $1+2+3+4+5=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 일차부등식의 자연수 해 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 해 범위 및 자연수 합산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "개수 대신 등호 포함 부등호($\\le$)에서의 모든 자연수 합을 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "$-2\\le x-3\\le 2$를 풀어 $1\\le x\\le 5$의 자연수를 모두 더한다.",
    "decisiveStep": "등호 포함으로 $1$과 $5$가 모두 포함됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "절댓값 부등식 자연수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_INEQUALITY",
      "templateKey": "TPL_ABS_LE_NATURAL_SUM",
      "why": "high1.json H1-RPM-045: 자연수 해 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모든 자연수 $x$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|x-3|\\le 2$",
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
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
      "삼각형",
      "무게중심"
    ],
    "content": "세 점 $A(1, 6)$, $B(4, 2)$, $C(a, b)$를 꼭짓점으로 하는 삼각형 $ABC$의 무게중심의 좌표가 $(3, 4)$일 때, $a+b$의 값은? [3.8점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "삼각형 $ABC$의 무게중심의 좌표가 $(3, 4)$이므로\n$\\dfrac{1+4+a}{3}=3$, $\\dfrac{6+2+b}{3}=4$이다.\n따라서 $5+a=9$에서 $a=4$, $8+b=12$에서 $b=4$이므로 $a+b=4+4=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 좌표에서 미지 꼭짓점 좌표를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 공식 역산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심 직접 계산을 무게중심 좌표가 주어졌을 때 꼭짓점 $C(a, b)$를 역산하도록 전환했다.",
    "level": "하",
    "primaryMethod": "무게중심 공식 $\\dfrac{1+4+a}{3}=3$, $\\dfrac{6+2+b}{3}=4$를 푼다.",
    "decisiveStep": "두 식에 $3$을 곱해 $a=4, b=4$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "무게중심 꼭짓점 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIANGLE_CENTROID",
      "templateKey": "TPL_CENTROID_TO_VERTEX",
      "why": "high1.json H1-RPM-055: 무게중심 꼭짓점 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심의 좌표"
          }
        ],
        "method": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "거리"
    ],
    "content": "점 $(2, -1)$과 직선 $5x+12y+k=0$ 사이의 거리가 $2$일 때, 모든 양수 $k$의 값은? (단, $k>0$) [3.8점]",
    "choices": [
      "$24$",
      "$25$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "④",
    "solution": "점 $(2, -1)$과 직선 $5x+12y+k=0$ 사이의 거리가 $2$이므로\n$\\dfrac{|5\\cdot 2+12\\cdot(-1)+k|}{\\sqrt{5^2+12^2}}=2$, 즉 $\\dfrac{|k-2|}{13}=2$에서 $|k-2|=26$이다.\n따라서 $k-2=26$ 또는 $k-2=-26$이므로 $k=28$ 또는 $k=-24$이다.\n$k>0$이므로 $k=28$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리에서 양의 상수항 k를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점-직선 거리 공식과 절댓값 방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점-직선 거리를 일반 점 $(2, -1)$과 직선 사이의 거리가 주어졌을 때 양수 $k$를 역산하도록 전환했다.",
    "level": "하",
    "primaryMethod": "거리 공식 $\\dfrac{|k-2|}{13}=2$를 풀어 양수 $k=28$을 구한다.",
    "decisiveStep": "$k-2=\\pm 26$ 중 양수 조건 $k>0$을 만족하는 $28$을 택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리가 주어진 직선 상수 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DIST",
      "templateKey": "TPL_DIST_GIVEN_POS_CONST_K",
      "why": "high1.json H1-RPM-062: 점-직선 거리 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "모든 양수 $k$의 값"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $5x+12y+k=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_CONDITION_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-064",
    "subUnit": "직선 사이의 거리와 각",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "연립방정식",
    "tags": [
      "객관식",
      "연립방정식",
      "최댓값"
    ],
    "content": "연립방정식 $\\begin{cases}x^2-6x+8=0\\\\x^2+y^2=20\\end{cases}$을 만족시키는 실수 $x, y$에 대하여 $x+y$의 최댓값은? [4.0점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "첫 번째 방정식 $x^2-6x+8=0$에서 $(x-2)(x-4)=0$이므로 $x=2$ 또는 $x=4$이다.\n(i) $x=2$일 때: $4+y^2=20$에서 $y=\\pm 4$이므로 $x+y$는 $6$ 또는 $-2$이다.\n(ii) $x=4$일 때: $16+y^2=20$에서 $y=\\pm 2$이므로 $x+y$는 $6$ 또는 $2$이다.\n따라서 $x+y$의 최댓값은 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식의 네 해 중 x+y의 최댓값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=2, 4 대입 후 y값 계산 및 최댓값 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해가 아닌 순서쌍 고르기 대신 모든 해를 구해 $x+y$의 최댓값을 계산하도록 변형했다.",
    "level": "하",
    "primaryMethod": "$x=2, 4$를 $x^2+y^2=20$에 대입해 네 해를 모두 구한 뒤 $x+y$를 비교한다.",
    "decisiveStep": "$(2, 4)$와 $(4, 2)$ 모두에서 최댓값 $6$이 나옴을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "연립이차방정식 해의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_QUADRATIC",
      "templateKey": "TPL_FACTORED_X_CIRCLE_MAX_SUM",
      "why": "high1.json H1-RPM-041: 연립이차방정식 x+y 최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$x+y$의 최댓값"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x, y$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-041",
    "subUnit": "치환과 연립방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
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
      "넓이"
    ],
    "content": "원 $x^2+y^2=20$ 위의 점 $(2, 4)$에서의 접선과 $x$축 및 $y$축으로 둘러싸인 삼각형의 넓이는? [4.0점]",
    "choices": [
      "$25$",
      "$30$",
      "$35$",
      "$40$",
      "$45$"
    ],
    "answer": "①",
    "solution": "원 $x^2+y^2=20$ 위의 점 $(2, 4)$에서의 접선의 방정식은 $2x+4y=20$, 즉 $x+2y=10$이다.\n이 접선의 $x$절편은 $10$, $y$절편은 $5$이다.\n따라서 접선과 $x$축 및 $y$축으로 둘러싸인 삼각형의 넓이는 $\\dfrac{1}{2}\\times 10\\times 5=25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위의 점에서의 접선과 좌표축으로 둘러싸인 삼각형 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 공식과 절편 삼각형 넓이 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편만 묻던 문항을 접선과 두 좌표축이 이루는 삼각형의 넓이를 구하도록 한 단계 확장했다.",
    "level": "하",
    "primaryMethod": "접선 $2x+4y=20$의 $x, y$절편 $10, 5$를 구해 삼각형 넓이를 계산한다.",
    "decisiveStep": "$x+2y=10$에서 두 절편 $10, 5$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "원 위의 점에서의 접선과 좌표축 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TPL_TANGENT_AT_POINT_AXIS_AREA",
      "why": "high1.json H1-RPM-067: 접선과 좌표축 넓이"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형의 넓이"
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
            "quote": "원 $x^2+y^2=20$"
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
    "points": 4,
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
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "원",
      "대칭이동",
      "중심"
    ],
    "content": "원 $x^2+y^2+6x-2y+1=0$을 직선 $y=x$에 대하여 대칭이동한 원의 중심이 $(a, b)$일 때, $a-b$의 값은? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x+3)^2+(y-1)^2=9$이므로 중심은 $(-3, 1)$이다.\n이 원을 직선 $y=x$에 대하여 대칭이동한 원의 중심은 $(1, -3)$이다.\n따라서 $a=1$, $b=-3$이므로 $a-b=1-(-3)=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원을 직선 y=x에 대하여 대칭이동한 원의 중심 좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 중심 추출 및 y=x 대칭이동만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭이동을 직선 $y=x$ 대칭이동으로 바꾸고 중심 두 좌표의 차 $a-b$를 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "표준형으로 중심을 구한 뒤 $y=x$ 대칭이동으로 $x, y$좌표를 맞바꾼다.",
    "decisiveStep": "중심 좌표를 $y=x$ 대칭해 $a, b$를 결정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "원의 직선 y=x 대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_REFLECTION_CIRCLE",
      "templateKey": "TPL_CIRCLE_YX_REFLECT_CENTER",
      "why": "high1.json H1-RPM-070: 원의 y=x 대칭이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "중심",
            "src": "stem",
            "quote": "원의 중심"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2+6x-2y+1=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_MOVE_CIRCLE_REFLECTION",
    "templateKey": "TT_CIRCLE_REFLECTION_CENTER_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-076",
    "subUnit": "대칭이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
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
    "content": "두 점 $A(4, 3)$, $B(-2, 5)$에서 같은 거리에 있는 $y$축 위의 점 $P$의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [4.2점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "③",
    "solution": "점 $P$가 $y$축 위의 점이므로 $a=0$, 즉 $P(0, b)$라 하자.\n$\\overline{PA}^2=\\overline{PB}^2$이므로\n$(0-4)^2+(b-3)^2=(0-(-2))^2+(b-5)^2$\n$16+b^2-6b+9=4+b^2-10b+25$\n$4b=4$이므로 $b=1$이다.\n따라서 $a+b=0+1=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점에서 같은 거리에 있는 y축 위 점의 좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 제곱 등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 위의 점에서 $y$축 위의 점으로 축을 전환해 $(0, b)$ 설정을 확인하도록 변형했다.",
    "level": "하",
    "primaryMethod": "$P(0, b)$로 두고 $\\overline{PA}^2=\\overline{PB}^2$ 등식을 세워 $b$를 구한다.",
    "decisiveStep": "$y$축 위의 점이므로 $a=0$임을 바로 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "같은 거리에 있는 y축 위 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_EQUIDISTANT_ON_Y_AXIS",
      "why": "high1.json H1-RPM-053: y축 위 같은 거리 점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "같은 거리에 있는"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리에 있는 $y$축 위의 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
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
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "삼각형",
      "넓이",
      "중점"
    ],
    "content": "세 점 $A(0, 1)$, $B(2, 5)$, $C(6, 3)$을 꼭짓점으로 하는 삼각형 $ABC$의 넓이를 직선 $y=mx+1$이 이등분할 때, 상수 $m$의 값은? [4.2점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{5}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "직선 $y=mx+1$은 $m$의 값에 관계없이 꼭짓점 $A(0, 1)$을 지난다.\n삼각형 $ABC$의 꼭짓점 $A$를 지나는 직선이 삼각형 $ABC$의 넓이를 이등분하려면 대변 $BC$의 중점을 지나야 한다.\n선분 $BC$의 중점의 좌표는 $\\left(\\dfrac{2+6}{2}, \\dfrac{5+3}{2}\\right)=(4, 4)$이다.\n직선 $y=mx+1$이 점 $(4, 4)$를 지나므로 $4=4m+1$에서 $m=\\dfrac{3}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점을 지나는 직선이 삼각형 넓이를 이등분할 때 대변 중점 통과 조건으로 기울기를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대변 중점 계산 및 직선 대입만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기가 양수인 삼각형과 정점 $A(0, 1)$로 좌표를 재구성해 넓이 이등분 직선의 기울기를 구하게 했다.",
    "level": "중",
    "primaryMethod": "직선이 꼭짓점 $A$를 지남을 확인하고 대변 $BC$의 중점 $(4, 4)$를 대입한다.",
    "decisiveStep": "정점 $A(0, 1)$을 지나는 직선이 대변 $BC$의 중점을 지나야 넓이가 이등분됨을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식 활용",
      "l4": "삼각형의 넓이를 이등분하는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIANGLE_AREA_BISECT",
      "templateKey": "TPL_LINE_THROUGH_VERTEX_MIDPOINT",
      "why": "high1.json H1-RPM-059: 꼭짓점 통과 넓이 이등분 직선"
    },
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $m$의 값"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$의 넓이"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_TRIANGLE_AREA",
    "templateKey": "TPL_AREA_SECTION",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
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
      "거리",
      "최솟값"
    ],
    "content": "실수 $x, y$에 대하여 $\\sqrt{(x+1)^2+(y-2)^2}+\\sqrt{(x-5)^2+(y+6)^2}$의 최솟값을 $m$이라 할 때, $m$의 값은? [4.2점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "$P(x, y)$, $A(-1, 2)$, $B(5, -6)$이라 하면 주어진 식은 $\\overline{PA}+\\overline{PB}$이다.\n삼각부등식에 의하여 $\\overline{PA}+\\overline{PB}\\ge\\overline{AB}$이고 등호는 점 $P$가 선분 $AB$ 위에 있을 때 성립한다.\n따라서 최솟값 $m=\\overline{AB}=\\sqrt{(5-(-1))^2+(-6-2)^2}=\\sqrt{36+64}=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 제곱근 합을 두 정점으로부터 거리 합으로 해석해 최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 해석 및 두 점 사이의 거리 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 기준이던 첫 항을 $(-1, 2)$로 이동시켜 두 정점 모두 일반 좌표가 되도록 하고 $m$ 자체를 묻도록 변형했다.",
    "level": "중",
    "primaryMethod": "식을 $\\overline{PA}+\\overline{PB}$로 해석해 선분 $\\overline{AB}$의 길이를 최솟값으로 구한다.",
    "decisiveStep": "$P(x, y)$가 선분 $AB$ 위에 놓일 때 $\\overline{PA}+\\overline{PB}$가 최소임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "제곱근 합의 기하학적 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DIST_MIN",
      "templateKey": "TPL_SUM_TWO_SQRT_GEOMETRIC_MIN",
      "why": "high1.json H1-RPM-053: 두 일반 좌표 제곱근 합 최솟값"
    },
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $m$"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\overline{PA}+\\overline{PB}",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x, y$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
    "templateKey": "TPL_DISTANCE_SUM_MIN",
    "rpmPrimaryRecordId": "H1-RPM-053",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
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
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "직선",
      "넓이"
    ],
    "content": "원 $(x-2)^2+(y+1)^2=25$와 직선 $3x+4y=17$이 만나는 두 점을 $A, B$라 하고 원의 중심을 $C$라 할 때, 삼각형 $ABC$의 넓이는? [4.2점]",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "①",
    "solution": "원의 중심은 $C(2, -1)$이고 반지름의 길이는 $5$이다.\n중심 $C(2, -1)$에서 직선 $3x+4y-17=0$까지의 거리 $d$는\n$d=\\dfrac{|3\\cdot 2+4\\cdot(-1)-17|}{\\sqrt{3^2+4^2}}=\\dfrac{|-15|}{5}=3$이다.\n따라서 현 $AB$의 길이는 $\\overline{AB}=2\\sqrt{5^2-3^2}=2\\cdot 4=8$이다.\n그러므로 삼각형 $ABC$의 넓이는 $\\dfrac{1}{2}\\times 8\\times 3=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 중심과 현이 이루는 이등변삼각형 ABC의 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-직선 거리, 현의 길이, 삼각형 넓이 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심이 $(2, -1)$로 이동된 원과 직선 $3x+4y=17$의 교점 현으로 삼각형 $ABC$ 넓이를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "중심 $(2, -1)$에서 직선까지 거리 $d=3$을 구해 현 길이 $8$과 높이 $3$으로 넓이를 계산한다.",
    "decisiveStep": "$d=3$과 반지름 $5$에서 현의 절반이 $4$임을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "현과 중심이 이루는 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_CHORD",
      "templateKey": "TPL_CENTER_CHORD_TRIANGLE_AREA",
      "why": "high1.json H1-RPM-066: 중심-현 삼각형 넓이"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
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
            "quote": "삼각형 $ABC$의 넓이"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리 $d$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원의 중심"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH",
    "rpmPrimaryRecordId": "H1-RPM-069",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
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
      "원",
      "아폴로니오스의원",
      "넓이"
    ],
    "content": "두 점 $A(-2, 0)$, $B(4, 0)$으로부터 거리의 비가 $2:1$인 점 $P$가 나타내는 도형의 넓이는? [4.4점]",
    "choices": [
      "$16\\pi$",
      "$18\\pi$",
      "$20\\pi$",
      "$24\\pi$",
      "$36\\pi$"
    ],
    "answer": "①",
    "solution": "점 $P$의 좌표를 $(x,y)$라 하자.\n$PA:PB=2:1$이므로 $PA=2PB$이다.\n두 거리는 음이 아니므로 이 조건은 $PA^2=4PB^2$와 동치이다.\n두 점 사이의 거리 공식을 적용하면\n$(x+2)^2+y^2=4\\{(x-4)^2+y^2\\}$이다.\n전개하여 정리하면\n$3x^2-36x+3y^2+60=0$,\n$x^2-12x+y^2+20=0$이다.\n완전제곱으로 묶으면 $(x-6)^2+y^2=16$이다.\n따라서 자취는 중심 $(6,0)$, 반지름 $4$인 원이다.\n이 원 위에는 $B(4,0)$이 없으므로 거리의 비가 정의되지 않는 점도 생기지 않는다.\n원의 넓이는 $\\pi\\cdot4^2=16\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "아폴로니오스의 원의 내분점과 외분점을 지름 양 끝점으로 구해 넓이를 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내분점·외분점 계산과 원 넓이 공식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 비를 $1:2$에서 $2:1$로 반전시켜 내분점·외분점이 $B$ 쪽에 놓이도록 변형했다.",
    "level": "중",
    "primaryMethod": "선분 $AB$의 $2:1$ 내분점 $(2, 0)$과 외분점 $(10, 0)$을 지름의 양 끝점으로 하는 원의 넓이를 구한다.",
    "decisiveStep": "PA=2PB를 거리 제곱으로 써서 (x−6)²+y²=16을 얻고 반지름 4로 넓이를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "자취의 방정식",
      "l4": "아폴로니오스의 원의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_APOLLONIUS_CIRCLE",
      "templateKey": "TPL_APOLLONIUS_AREA_2_1",
      "why": "high1.json H1-RPM-064: 2:1 아폴로니오스 원 넓이"
    },
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION",
      "CC_EXTERNAL_DIVISION"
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
            "quote": "도형의 넓이"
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
            "term": "거리",
            "src": "stem",
            "quote": "거리의 비가 $2:1$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TPL_CIRCLE_EQUATION_LOCUS",
    "subUnit": "원의 방정식",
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
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "각의이등분선정리",
      "거리"
    ],
    "content": "좌표평면 위의 점 $P(3, 4)$에서 $y$축에 내린 수선의 발을 $H$라 하고, 선분 $OH$ 위의 점 $Q$에서 선분 $OP$에 내린 수선의 발을 $I$라 하자. $\\overline{QH}=\\overline{QI}$일 때, 직선 $PQ$의 방정식을 $y=mx+n$이라 하면 $m+n$의 값은? (단, $O$는 원점이고, $m, n$은 상수이다.) [4.4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "점 $P(3, 4)$에서 $y$축에 내린 수선의 발은 $H(0, 4)$이고, 선분 $OH$ 위의 점 $Q$의 좌표를 $(0, q)$ ($0<q<4$)라 하자.\n직선 $OP$의 방정식은 $4x-3y=0$이므로 점 $Q(0, q)$에서 선분 $OP$까지의 거리 $\\overline{QI}=\\dfrac{|4\\cdot 0-3q|}{\\sqrt{4^2+(-3)^2}}=\\dfrac{3q}{5}$이다.\n한편 $\\overline{QH}=4-q$이므로 $\\overline{QH}=\\overline{QI}$에서 $4-q=\\dfrac{3q}{5}$, $20-5q=3q$, $8q=20$에서 $q=\\dfrac{5}{2}$이다.\n두 점 $P(3, 4)$, $Q\\left(0, \\dfrac{5}{2}\\right)$를 지나는 직선 $PQ$의 기울기는 $m=\\dfrac{4-\\dfrac{5}{2}}{3-0}=\\dfrac{1}{2}$이고 $y$절편은 $n=\\dfrac{5}{2}$이다.\n따라서 $m+n=\\dfrac{1}{2}+\\dfrac{5}{2}=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y축 수선의 발 H와 선분 OP 수선의 발 I까지의 거리가 같은 점 Q로 직선 PQ를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점-직선 거리 등식과 직선 방정식 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선의 발 $H$를 $x$축에서 $y$축으로 옮기고 $m+n$을 묻도록 좌표와 직선을 재구성했다.",
    "level": "중상",
    "primaryMethod": "$Q(0, q)$에서 $H(0, 4)$까지의 거리 $4-q$와 직선 $OP: 4x-3y=0$까지의 거리 $\\dfrac{3q}{5}$를 같게 놓는다.",
    "decisiveStep": "$4-q=\\dfrac{3q}{5}$에서 $Q\\left(0, \\dfrac{5}{2}\\right)$를 구해 $y$절편 $n$과 기울기 $m$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "각의 이등분선 위 점과 직선 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BISECTOR_LINE_EQ",
      "templateKey": "TPL_Y_AXIS_PERP_EQUIDISTANT",
      "why": "high1.json H1-RPM-062: y축 수선의 발 전환 변형"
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
            "quote": "직선 $PQ$의 방정식"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "까지의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원점",
            "src": "stem",
            "quote": "원점"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_CONDITION_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-064",
    "subUnit": "직선 사이의 거리와 각",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "평행이동",
      "원",
      "접선"
    ],
    "content": "포물선 $y=x^2-4kx+4k^2$을 포물선 $y=x^2+2k$로 옮기는 평행이동에 의하여 원 $x^2+y^2-2x=0$을 평행이동한 원을 $C$라 하자. 점 $(1, 0)$에서 원 $C$에 그은 두 접선이 서로 수직이 되도록 하는 모든 실수 $k$의 값의 곱은? [4.4점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$-\\dfrac{3}{4}$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$"
    ],
    "answer": "⑤",
    "solution": "포물선 $y=(x-2k)^2$의 꼭짓점 $(2k, 0)$이 포물선 $y=x^2+2k$의 꼭짓점 $(0, 2k)$로 옮겨졌으므로 이 평행이동은 $x$축의 방향으로 $-2k$만큼, $y$축의 방향으로 $2k$만큼 평행이동한 것이다.\n원 $x^2+y^2-2x=0$, 즉 $(x-1)^2+y^2=1$의 중심 $(1, 0)$을 평행이동한 원 $C$의 중심은 $(1-2k, 2k)$이고 반지름의 길이는 $1$이다.\n점 $A(1, 0)$에서 원 $C$에 그은 두 접선이 서로 수직이려면 점 $A$와 원 $C$의 중심 사이의 거리가 $\\sqrt{2}\\cdot 1=\\sqrt{2}$이어야 한다.\n따라서 $(1-2k-1)^2+(2k-0)^2=2$, 즉 $8k^2=2$에서 $k^2=\\dfrac{1}{4}$이므로 $k=\\pm\\dfrac{1}{2}$이다.\n그러므로 모든 실수 $k$의 값의 곱은 $\\dfrac{1}{2}\\times\\left(-\\dfrac{1}{2}\\right)=-\\dfrac{1}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 꼭짓점 평행이동으로 원을 이동시킨 뒤 수직인 두 접선 조건으로 매개변수 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점 평행이동량 추출 및 중심-외부점 거리 $\\sqrt{2}r$ 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $k$의 이차방정식 $8k^2=2$에서 두 실수 $k=\\pm\\frac{1}{2}$이 모두 가능함을 확인하고 곱을 구하도록 변형했다.",
    "level": "상",
    "primaryMethod": "꼭짓점 이동으로 평행이동 $(-2k, 2k)$를 구한 뒤 원 $C$의 중심과 $(1, 0)$ 사이 거리가 $\\sqrt{2}r$임을 푼다.",
    "decisiveStep": "두 접선이 수직일 조건이 중심 거리 $=\\sqrt{2}r$임을 적용해 $8k^2=2$를 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "포물선 평행이동과 원의 수직 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRANSLATION_CIRCLE_TANGENT",
      "templateKey": "TPL_PARABOLA_SHIFT_ORTHO_TANGENTS",
      "why": "high1.json H1-RPM-069: 포물선 평행이동과 수직 접선 매개변수 곱"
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
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 곱"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동",
            "evidenceType": "DIRECT"
          },
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $C$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_MOVE_CIRCLE_TRANSLATION",
    "templateKey": "TT_CIRCLE_TRANSLATION_CENTER",
    "rpmPrimaryRecordId": "H1-RPM-075",
    "subUnit": "평행이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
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
      "연립부등식",
      "이차부등식",
      "자연수",
      "최댓값"
    ],
    "content": "연립부등식 $\\begin{cases}x^2+(a-3)x-3a<0\\\\2x^2+(11-2a^2)x-11a^2\\ge 0\\end{cases}$이 해를 갖지 않도록 하는 자연수 $a$의 최댓값은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 부등식 $(x+a)(x-3)<0$의 해는 자연수 $a$에 대하여 $-a<x<3$이다.\n두 번째 부등식 $(2x+11)(x-a^2)\\ge 0$의 해는 $x\\le -\\dfrac{11}{2}$ 또는 $x\\ge a^2$이다.\n이 연립부등식이 해를 갖지 않으려면 구간 $(-a, 3)$이 구간 $\\left(-\\dfrac{11}{2}, a^2\\right)$ 안에 포함되어야 하므로\n$-a\\ge -\\dfrac{11}{2}$이고 $3\\le a^2$이어야 한다.\n따라서 $\\sqrt{3}\\le a\\le\\dfrac{11}{2}$이므로 자연수 $a$는 $2, 3, 4, 5$이고 최댓값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 a가 포함된 연립이차부등식이 해를 갖지 않을 자연수 최댓값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차식 인수분해 및 구간 포함 조건 부등식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 경계를 $3$과 $-\\frac{11}{2}$로 바꾸어 자연수 $a$의 하한($a\\ge 2$)과 상한($a\\le 5$)을 모두 확인하게 했다.",
    "level": "중상",
    "primaryMethod": "두 부등식을 인수분해한 뒤 열린 구간 $(-a, 3)$이 $\\left(-\\dfrac{11}{2}, a^2\\right)$에 포함될 조건을 세운다.",
    "decisiveStep": "$-a\\ge -\\dfrac{11}{2}$과 $a^2\\ge 3$에 등호가 들어감을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "해를 갖지 않는 연립이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_QUAD_INEQ",
      "templateKey": "TPL_NO_SOLUTION_PARAM_MAX",
      "why": "high1.json H1-RPM-050: 해 비존재 자연수 매개변수 최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "자연수 $a$의 최댓값"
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
        "given": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해를 갖지 않도록"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "원",
      "평행이동",
      "대칭이동",
      "최솟값"
    ],
    "content": "자연수 $m, n$에 대하여 원 $C_1: x^2+y^2+2x-4y+4=0$을 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 후 $x$축에 대하여 대칭이동한 원을 $C_2$라 하자. 원 $C_1$ 위의 점 $P$에서 $x$축에 내린 수선의 발을 $H_1$, 원 $C_2$ 위의 점 $Q$에서 $x$축에 내린 수선의 발을 $H_2$라 하자. 선분 $H_1H_2$의 길이의 최솟값이 $1$, 선분 $QH_2$의 길이의 최댓값이 $5$일 때, 선분 $PQ$의 길이의 최솟값은 $a+b\\sqrt{5}$이다. $a^2+b^2$의 값은? (단, $a, b$는 유리수이다.) [4.6점]",
    "choices": [
      "$9$",
      "$10$",
      "$13$",
      "$17$",
      "$20$"
    ],
    "answer": "③",
    "solution": "원 $C_1$을 표준형으로 고치면 $(x+1)^2+(y-2)^2=1$이므로 중심은 $O_1(-1, 2)$, 반지름의 길이는 $1$이다.\n원 $C_1$을 $x$축 방향으로 $m$, $y$축 방향으로 $n$만큼 평행이동한 후 $x$축 대칭이동한 원 $C_2$의 중심은 $O_2(m-1, -n-2)$이고 반지름의 길이는 $1$이다.\n점 $H_1$의 $x$좌표 범위는 $-2\\le x\\le 0$이고, 점 $H_2$의 $x$좌표 범위는 $m-2\\le x\\le m$이다. 자연수 $m$에 대하여 $\\overline{H_1H_2}$의 최솟값이 $1$이므로 $(m-2)-0=1$에서 $m=3$이다.\n또한 $\\overline{QH_2}$는 점 $Q$의 $y$좌표의 절댓값이므로 최댓값은 $|-n-2|+1=n+3=5$에서 $n=2$이다.\n따라서 $O_2(2, -4)$이고 두 원의 중심 거리는 $\\overline{O_1O_2}=\\sqrt{(2-(-1))^2+(-4-2)^2}=\\sqrt{9+36}=3\\sqrt{5}$이다.\n그러므로 $\\overline{PQ}$의 최솟값은 $3\\sqrt{5}-2=-2+3\\sqrt{5}$이므로 $a=-2, b=3$이고 $a^2+b^2=(-2)^2+3^2=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 평행·대칭이동 후 투영 선분 길이 조건으로 이동량을 구해 두 원 사이 최단거리를 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수선의 발 x범위 및 y절댓값 최댓값으로 m, n을 구한 뒤 중심거리-2r 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 $C_1$ 중심 $(-1, 2)$와 투영 길이 최솟값 $1$, 최댓값 $5$로 $m=3, n=2$를 구해 두 원 중심 거리가 $3\\sqrt{5}$가 되도록 재설계했다.",
    "level": "최상",
    "primaryMethod": "$H_1, H_2$의 $x$좌표 범위로 $m=3$, $\\overline{QH_2}$ 최댓값으로 $n=2$를 구한 뒤 $\\overline{O_1O_2}-2$를 계산한다.",
    "decisiveStep": "자연수 $m, n$ 조건으로 $m-2=1$과 $n+3=5$를 차례로 확정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동과 대칭이동",
      "l4": "원의 이동과 투영 선분 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TRANSFORM_MIN_DIST",
      "templateKey": "TPL_PROJECTION_BOUNDS_TO_MIN_PQ",
      "why": "high1.json H1-RPM-071: 원 평행·대칭이동 투영 조건 최단거리"
    },
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "길이의 최솟값"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동",
            "evidenceType": "DIRECT"
          },
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $m, n$"
          },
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
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_CIRCLE",
    "rpmPrimaryRecordId": "H1-RPM-078",
    "subUnit": "합성 변환",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "절댓값",
      "정수"
    ],
    "content": "함수 $f(x)=x^2-3$에 대하여 부등식 $f(x)+\\dfrac{1}{2}|f(x)-x|\\le p(x-2)+2$를 만족시키는 정수 $x$의 개수가 $5$가 되도록 하는 음수 $p$의 최댓값은? [4.8점]",
    "choices": [
      "$-\\dfrac{1}{16}$",
      "$-\\dfrac{1}{8}$",
      "$-\\dfrac{3}{16}$",
      "$-\\dfrac{1}{4}$",
      "$-\\dfrac{5}{16}$"
    ],
    "answer": "②",
    "solution": "부등식의 좌변을 $g(x)=f(x)+\\dfrac{1}{2}|f(x)-x|$라 두고 정수 $x$에서의 함숫값을 구하면 다음과 같다.\n$x=2$: $g(2)=1+\\dfrac{1}{2}|1-2|=1.5$, $x=1$: $g(1)=-2+\\dfrac{1}{2}|-2-1|=-0.5$,\n$x=0$: $g(0)=-3+\\dfrac{1}{2}|-3|=-1.5$, $x=-1$: $g(-1)=-2+\\dfrac{1}{2}|-2+1|=-1.5$,\n$x=-2$: $g(-2)=1+\\dfrac{1}{2}|1+2|=2.5$, $x=-3$: $g(-3)=6+\\dfrac{1}{2}|6+3|=10.5$,\n$x=3$: $g(3)=6+\\dfrac{1}{2}|6-3|=7.5$.\n우변의 직선 $y=p(x-2)+2$ ($p<0$)는 점 $(2, 2)$를 지나고 기울기가 음수이므로 $x=-1, 0, 1, 2$일 때는 $p<0$에 대하여 항상 $g(x)\\le p(x-2)+2$를 만족시키고, $x\\ge 3$에서는 만족시키지 않는다.\n또 $t=-x\\ge3$일 때 $g(-t)\\le p(-t-2)+2$는 $-p\\ge\\dfrac{3t-5-3/(t+2)}{2}$와 같다. 우변은 $t$가 커질수록 증가하므로 $x=-3$이 해가 아니면 더 작은 정수도 해가 아니다.\n따라서 정수 $x$의 개수가 $5$가 되려면 $x=-2$는 포함되고 $x=-3$은 제외되어야 한다.\n즉 $2.5\\le -4p+2$이고 $10.5>-5p+2$이므로 $-\\dfrac{17}{10}<p\\le -\\dfrac{1}{8}$이다.\n그러므로 음수 $p$의 최댓값은 $-\\dfrac{1}{8}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 포함 이차함수와 정점 통과 직선의 부등식 정수 해 개수로 음수 기울기 최댓값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수점 함숫값 비교 및 경계 일차부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수 $f(x)=x^2-3$과 정점 $(2, 2)$를 기준으로 정수 해가 $5$개가 되는 기울기 $p$의 경계값 $-\\frac{1}{8}$을 구하도록 변형했다.",
    "level": "최상",
    "primaryMethod": "우변 직선이 $(2, 2)$를 지남을 이용해 $p<0$에서 항상 만족하는 $x=-1,0,1,2$ 외에 $x=-2$만 추가되는 $p$ 범위를 구한다.",
    "decisiveStep": "$g(-2)=2.5\\le -4p+2$와 $g(-3)=10.5>-5p+2$를 연립해 최댓값 $-\\dfrac{1}{8}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차부등식과 그래프",
      "l4": "절댓값 포함 부등식의 정수 해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_QUAD_LINE_INEQ",
      "templateKey": "TPL_PIVOT_LINE_EXACT_INT_COUNT",
      "why": "high1.json H1-RPM-047: 정점 (2,2) 직선과 절댓값 부등식 정수 5개"
    },
    "crossConceptKeys": [
      "CC_INEQUALITY_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "음수 $p$의 최댓값"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수"
          }
        ],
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-QUADRATIC_SOLVING",
    "category": "이차방정식",
    "tags": [
      "단답형",
      "이차방정식",
      "실근",
      "정수"
    ],
    "content": "<단답형 1>\n$x$에 대한 이차방정식 $x^2+2ax+3a-6=0$의 한 근은 절댓값이 $1$보다 크고 다른 한 근은 절댓값이 $1$보다 작을 때, 모든 정수 $a$의 값의 합을 구하시오. [4.0점]",
    "choices": [],
    "answer": "9",
    "solution": "$f(x)=x^2+2ax+3a-6$이라 하자.\n이차방정식 $f(x)=0$의 한 근은 $-1<x<1$에 있고 다른 한 근은 $|x|>1$이려면 아래로 볼록한 포물선 $y=f(x)$에 대하여 $f(-1)f(1)<0$이어야 한다.\n$f(1)=1+2a+3a-6=5a-5$, $f(-1)=1-2a+3a-6=a-5$이므로\n$(5a-5)(a-5)<0$, 즉 $(a-1)(a-5)<0$에서 $1<a<5$이다.\n따라서 정수 $a$는 $2, 3, 4$이므로 그 합은 $2+3+4=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 두 근의 절댓값 1 기준 분리 조건을 f(-1)f(1)<0으로 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 분리 부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $3a-6$으로 재구성해 정수 $a=2, 3, 4$가 나와 양의 정수 합 $9$를 구하도록 변형했다.",
    "level": "중상",
    "primaryMethod": "한 근이 $(-1, 1)$ 안에 있고 다른 한 근이 바깥에 있을 조건 $f(-1)f(1)<0$을 푼다.",
    "decisiveStep": "경계 $-1$과 $1$에서의 함숫값 곱이 음수임을 적용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차방정식의 근의 위치",
      "l4": "절댓값 1 기준 근의 분리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ROOT_SEPARATION",
      "templateKey": "TPL_ABS_LT_1_AND_GT_1",
      "why": "high1.json H1-RPM-033: 근의 분리 f(-1)f(1)<0"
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
            "quote": "모든 정수 $a$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "절댓값"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_INTERSECTION_ROOT_LOCATION",
    "rpmPrimaryRecordId": "H1-RPM-034",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식",
    "tags": [
      "단답형",
      "직선의 방정식",
      "삼각형",
      "거리"
    ],
    "content": "<단답형 2>\n세 직선 $y=0$, $3x-4y+6=0$, $4x+3y-24=0$으로 둘러싸인 삼각형의 내심의 좌표를 구하시오. [5.0점]",
    "choices": [],
    "answer": "$\\left(\\dfrac{14}{5}, \\dfrac{8}{5}\\right)$",
    "solution": "두 직선 $3x-4y+6=0$과 $4x+3y-24=0$은 기울기의 곱이 $\\dfrac{3}{4}\\cdot\\left(-\\dfrac{4}{3}\\right)=-1$이므로 서로 수직이다.\n세 직선의 교점은 각각 $B(-2, 0)$, $C(6, 0)$, $A\\left(\\dfrac{78}{25}, \\dfrac{96}{25}\\right)$이다.\n삼각형 $ABC$는 직각삼각형이므로 세 변의 길이는 $\\overline{BC}=8$, $\\overline{AB}=\\dfrac{32}{5}$, $\\overline{AC}=\\dfrac{24}{5}$이다.\n내접원의 반지름을 $r$이라 하면 직각삼각형의 내접원 반지름 공식에 의하여 $r=\\dfrac{\\dfrac{24}{5}+\\dfrac{32}{5}-8}{2}=\\dfrac{8}{5}$이다.\n내심은 $y=0$($x$축) 위쪽에 있으므로 $y$좌표는 $\\dfrac{8}{5}$이고, $x$좌표를 $a$라 하면 직선 $3x-4y+6=0$까지의 거리가 $\\dfrac{8}{5}$이므로\n$\\dfrac{\\left|3a-4\\cdot\\dfrac{8}{5}+6\\right|}{5}=\\dfrac{8}{5}$, $\\left|3a-\\dfrac{2}{5}\\right|=8$이다.\n내심은 삼각형 내부에 있으므로 $3a-\\dfrac{2}{5}=8$에서 $3a=\\dfrac{42}{5}$, 즉 $a=\\dfrac{14}{5}$이다.\n따라서 내심의 좌표는 $\\left(\\dfrac{14}{5}, \\dfrac{8}{5}\\right)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 직선으로 이루어진 직각삼각형의 내심 좌표를 내접원 반지름과 직선 거리로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직교 확인, 내접원 반지름 r 계산, 직선 거리 대입만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변을 $y=0$($x$축) 위에 두고 직각삼각형 내접원 반지름 공식으로 $y$좌표를 바로 구한 뒤 $x$좌표를 찾도록 재구성했다.",
    "level": "중상",
    "primaryMethod": "두 직선의 직교를 확인해 직각삼각형 내접원 반지름 $r=\\dfrac{8}{5}$을 구한 뒤 직선과의 거리로 $x$좌표를 구한다.",
    "decisiveStep": "내심이 삼각형 내부에 있어 $3x-4y+6>0$ 영역에 속하므로 절댓값 부호를 양수로 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "각의 이등분선과 내심",
      "l4": "세 직선 삼각형의 내심 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_THREE_LINES_INCENTER",
      "templateKey": "TPL_RIGHT_TRI_INCENTER_COORD",
      "why": "high1.json H1-RPM-062: 직각삼각형 내심 좌표"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형의 내심"
          }
        ],
        "method": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름",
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
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_CONDITION_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-064",
    "subUnit": "직선 사이의 거리와 각",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "직선의 방정식",
      "이등분선",
      "원"
    ],
    "content": "<서술형 1>\n두 직선 $l: 3x+4y+12=0$, $m: 4x+3y+5=0$이 있다.\n(1) 두 직선 $l, m$이 이루는 각을 이등분하고 기울기가 양수인 직선 $n$의 방정식을 구하는 과정을 서술하시오. [4점]\n(2) 직선 $n$ 위에 있고 $x$좌표가 음수인 점을 중심으로 하며 직선 $l$ 및 직선 $m$에 동시에 접하고 반지름의 길이가 $5$인 원의 방정식을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "(1) $x-y-7=0$ (2) $\\left(x+\\dfrac{9}{7}\\right)^2+\\left(y+\\dfrac{58}{7}\\right)^2=25$",
    "solution": "(1) 두 직선 $l, m$으로부터 같은 거리에 있는 점 $(x, y)$는 $\\dfrac{|3x+4y+12|}{5}=\\dfrac{|4x+3y+5|}{5}$를 만족시킨다.\n따라서 $3x+4y+12=4x+3y+5$ 또는 $3x+4y+12=-(4x+3y+5)$이다.\n이를 정리하면 $x-y-7=0$ 또는 $7x+7y+17=0$이다.\n기울기가 양수인 직선은 $x-y-7=0$ (기울기 $1$)이므로 직선 $n$의 방정식은 $x-y-7=0$이다.\n(2) 원의 중심이 직선 $y=x-7$ 위에 있으므로 중심을 $(a, a-7)$ ($a<0$)이라 하자.\n이 원이 직선 $l: 3x+4y+12=0$에 접하고 반지름의 길이가 $5$이므로\n$\\dfrac{|3a+4(a-7)+12|}{5}=5$, 즉 $|7a-16|=25$이다.\n따라서 $7a-16=25$ ($a=\\dfrac{41}{7}>0$) 또는 $7a-16=-25$ ($a=-\\dfrac{9}{7}<0$)이다.\n$a<0$이므로 중심은 $\\left(-\\dfrac{9}{7}, -\\dfrac{58}{7}\\right)$이고, 구하는 원의 방정식은 $\\left(x+\\dfrac{9}{7}\\right)^2+\\left(y+\\dfrac{58}{7}\\right)^2=25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 각의 이등분선을 구한 뒤 그 위에 중심을 두고 두 직선에 접하는 원의 방정식을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각의 이등분선 도출 및 점-직선 거리 방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(1)번 선택 기준을 $x$절편 양수에서 기울기 양수로 바꾸고 반지름 $5$인 접원의 중심을 음수 $x$좌표로 구하도록 재설계했다.",
    "level": "중상",
    "primaryMethod": "두 직선의 각의 이등분선 중 기울기가 양수인 직선 $n$을 구한 뒤 중심 $(a, a-7)$과 $l$ 사이 거리 $5$를 푼다.",
    "decisiveStep": "$|7a-16|=25$의 두 해 중 $a<0$인 $-\\dfrac{9}{7}$을 선택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "각의 이등분선의 방정식",
      "l4": "각의 이등분선 위 중심과 접원 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BISECTOR_AND_TANGENT_CIRCLE",
      "templateKey": "TPL_POS_SLOPE_BISECTOR_CIRCLE",
      "why": "high1.json H1-RPM-062: 기울기 양수 이등분선과 반지름 5 접원"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이등분선",
            "src": "stem",
            "quote": "각을 이등분하고",
            "evidenceType": "IMPLICIT"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "원의 방정식"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "같은 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 $5$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_ANGLE_BISECTOR",
    "templateKey": "TPL_ANGLE_BISECTOR_EQUAL_DISTANCE_POINT",
    "rpmPrimaryRecordId": "H1-RPM-064",
    "subUnit": "직선 사이의 거리와 각",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "원",
      "접선",
      "최댓값",
      "최솟값"
    ],
    "content": "<서술형 2>\n직선 $l: x-2y+12=0$과 반지름의 길이가 같은 두 원 $C_1, C_2$가 다음 조건을 만족시킨다.\n<div class='note-box'>(가) 원 $C_1$의 중심은 제2사분면 위의 직선 $l$ 위에 있다.<br>(나) 원 $C_1$은 $x$축과 $y$축에 동시에 접한다.<br>(다) 원 $C_2$는 직선 $l$과 $x$축에 동시에 접한다.</div>\n원 $C_2$의 중심의 $x$좌표의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "-24",
    "solution": "원 $C_1$의 반지름의 길이를 $r$ ($r>0$)이라 하면 제2사분면에서 $x$축과 $y$축에 동시에 접하므로 중심은 $(-r, r)$이다.\n이 점이 직선 $l: x-2y+12=0$ 위에 있으므로 $-r-2r+12=0$에서 $r=4$이다.\n원 $C_2$의 반지름도 $4$이고 $x$축에 접하므로 원 $C_2$의 중심의 좌표를 $(a, b)$라 하면 $|b|=4$, 즉 $b=4$ 또는 $b=-4$이다.\n또한 원 $C_2$가 직선 $l: x-2y+12=0$에 접하므로 중심 $(a, b)$에서 직선 $l$까지의 거리가 $4$이다.\n(i) $b=4$일 때: $\\dfrac{|a-8+12|}{\\sqrt{5}}=4$에서 $|a+4|=4\\sqrt{5}$, 즉 $a=-4\\pm 4\\sqrt{5}$이다.\n(ii) $b=-4$일 때: $\\dfrac{|a+8+12|}{\\sqrt{5}}=4$에서 $|a+20|=4\\sqrt{5}$, 즉 $a=-20\\pm 4\\sqrt{5}$이다.\n따라서 $a$의 최댓값은 $M=-4+4\\sqrt{5}$, 최솟값은 $m=-20-4\\sqrt{5}$이므로\n$M+m=(-4+4\\sqrt{5})+(-20-4\\sqrt{5})=-24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "축 동시 접원 C1으로 반지름을 구한 뒤 직선과 x축에 동시 접하는 원 C2 중심 x좌표의 최대·최소 합을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "r=4 도출 및 b=4, -4 두 경우의 직선 거리 방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름이 $4$가 되도록 직선 상수항을 $12$로 재설계하고 $b=4, -4$ 두 경우에서 최대·최소 $x$좌표를 모두 구해 합산하도록 했다.",
    "level": "최상",
    "primaryMethod": "제2사분면 $C_1(-r, r)$을 직선 $l$에 대입해 $r=4$를 구한 뒤 $C_2(a, \\pm 4)$에서 $l$까지의 거리 $4$를 푼다.",
    "decisiveStep": "$x$축에 접하는 원 $C_2$의 중심 $y$좌표가 $4$뿐 아니라 $-4$도 가능함을 빠뜨리지 않는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "축과 직선에 동시에 접하는 두 원 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_CIRCLES_TANGENT",
      "templateKey": "TPL_Q2_AXES_CIRCLE_AND_LINE_X_TANGENT",
      "why": "high1.json H1-RPM-067: 반지름 4 두 원 동시 접선 서술형"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $m$"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "까지의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $l: x-2y+12=0$"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "두 원 $C_1, C_2$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_MULTI_LINE_TANGENT",
    "subUnit": "원의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  }
];
