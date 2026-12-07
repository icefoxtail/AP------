window.examTitle = "22_매산고_1학기_기말_고1_유사";
window.examDisplayTitle = "22_매산고_1학기_기말_고1_유사";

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
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "그래프를 이용한 해"
    ],
    "content": "이차부등식 $x^2+ax+b<0$의 해가 $-3<x<5$일 때, 두 상수 $a,b$의 합 $a+b$의 값은? [3.6점]",
    "choices": [
      "$-9$",
      "$-11$",
      "$-13$",
      "$-15$",
      "$-17$"
    ],
    "answer": "⑤",
    "solution": "해가 $-3<x<5$이고 $x^2$의 계수가 $1$인 이차부등식은 $(x+3)(x-5) < 0 \\iff x^2 - 2x - 15 < 0$ 따라서 $a=-2,; b=-15$이므로 $a+b = -2 + (-15) = -17$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 해의 범위로 이차부등식을 역작성해 계수를 구하는 1단계 기본 문항이다.",
    "level": "하",
    "primaryMethod": "해가 $-3<x<5$인 이차부등식을 $(x+3)(x-5)<0$으로 전개해 계수 $a,b$를 비교한다.",
    "decisiveStep": "$(x+3)(x-5)$를 전개하여 $a=-2,\\; b=-15$를 결정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "합 $a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "전개",
            "quote": "$(x+3)(x-5) < 0 \\iff x^2 - 2x - 15 < 0$",
            "evidenceType": "IMPLIED",
            "justification": "두 근을 인수로 갖는 이차식을 전개하여 계수를 비교한다."
          }
        ],
        "condition": [
          {
            "term": "해",
            "quote": "해가 $-3<x<5$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동 > 평행이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "평행이동",
      "점·직선의 이동"
    ],
    "content": "직선 $ax-y-5=0$을 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $4$만큼 평행이동하면 직선 $2x-3y+6=0$과 $y$축 위의 점에서 만난다. 상수 $a$의 값은? [3.7점]",
    "choices": [
      "$3$",
      "$1$",
      "$-1$",
      "$-3$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "직선 $ax-y-5=0$을 $x$축으로 $-1$, $y$축으로 $4$만큼 평행이동한 직선의 방정식은 $a(x+1)-(y-4)-5=0 \\iff ax-y+a-1=0$ 직선 $2x-3y+6=0$의 $y$절편은 $x=0$일 때 $y=2$이므로 교점은 $(0,2)$이다. $(0,2)$를 $ax-y+a-1=0$에 대입하면 $0 - 2 + a - 1 = 0 \\implies a = 3$",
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
    "difficultyReason": "직선의 평행이동과 $y$축 위 교점 대입을 차례로 수행하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "직선을 평행이동한 방정식을 구한 뒤, 다른 직선의 $y$절편 $(0,2)$를 대입하여 상수 $a$를 구한다.",
    "decisiveStep": "평행이동된 직선 $ax-y+a-1=0$에 교점 $(0,2)$를 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "점·직선의 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-12-TRANSLATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "상수",
            "quote": "상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "quote": "평행이동하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "절편",
            "quote": "$y$축 위의 점에서 만난다"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_MOVE_LINE_TRANSLATION",
    "templateKey": "TT_LINE_TRANSLATION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-074",
    "subUnit": "평행이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절대부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "절대부등식",
      "코시형 기본"
    ],
    "content": "모든 실수 $x,y,z$에 대하여 항상 성립하는 부등식을 <보기>에서 있는 대로 고른 것은? [3.8점] ㄱ. $x^2+2x+3>0$ ㄴ. $x^2+xy+y^2>0$ ㄷ. $x^2+2xy+y^2\\le 0$ ㄹ. $x^2+y^2+z^2+xy+yz+zx\\ge 0$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ. $x^2+2x+3 = (x+1)^2+2 \\ge 2 > 0$ (참) ㄴ. $x=y=0$일 때 $0>0$이 되어 거짓 ㄷ. $x^2+2xy+y^2 = (x+y)^2 \\ge 0$이므로 $x+y\\ne 0$일 때 거짓 ㄹ. $x^2+y^2+z^2+xy+yz+zx = \\dfrac{1}{2}\\{(x+y)^2+(y+z)^2+(z+x)^2\\} \\ge 0$ (참) 따라서 옳은 것은 ㄱ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절대부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절대부등식의 완전제곱식 변형과 $0$이 되는 반례 확인을 병행하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "각 보기의 이차식을 완전제곱식의 합으로 변형하여 모든 실수에서 항상 성립하는 절대부등식을 판별한다.",
    "decisiveStep": "ㄹ을 $\\dfrac{1}{2}\\{(x+y)^2+(y+z)^2+(z+x)^2\\}$으로 변형하고, ㄴ의 등호 반례 $x=y=0$을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절대부등식",
      "l4": "코시형 기본"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-ABSOLUTE_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "부등식",
            "quote": "항상 성립하는 부등식을 <보기>에서 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "(x+1)^2+2 \\ge 2 > 0",
            "evidenceType": "IMPLIED",
            "justification": "각 다항식을 완전제곱식으로 묶어 부호를 판정한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": "TPL_ABSOLUTE_INEQUALITY_TRUTH_PROOF",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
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
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 무게중심",
      "좌표로 무게중심"
    ],
    "content": "삼각형 $ABC$에서 $A(4,-2)$, $B(-1,5)$이고 무게중심이 $G(3,4)$일 때, 점 $C$의 좌표는? [3.9점]",
    "choices": [
      "$(9, 6)$",
      "$(6, 9)$",
      "$(6, 8)$",
      "$(5, 9)$",
      "$(5, 8)$"
    ],
    "answer": "②",
    "solution": "점 $C$의 좌표를 $(x,y)$라 하면 무게중심 $G(3,4)$에 대하여 $\\dfrac{4+(-1)+x}{3} = 3 \\implies 3+x = 9 \\implies x = 6$ $\\dfrac{-2+5+y}{3} = 4 \\implies 3+y = 12 \\implies y = 9$ 따라서 점 $C$의 좌표는 $(6,9)$이다.",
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
    "difficultyReason": "무게중심 공식을 역으로 적용해 한 꼭짓점의 좌표를 바로 구하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "무게중심 공식에 $A, B$와 $G$의 좌표를 대입하여 나머지 꼭짓점 $C$의 좌표를 역산한다.",
    "decisiveStep": "$\\dfrac{4-1+x}{3}=3,\\; \\dfrac{-2+5+y}{3}=4$를 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표로 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-TRIANGLE_CENTROID_AREA에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "좌표",
            "quote": "점 $C$의 좌표는?"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "quote": "무게중심 $G(3,4)$에 대하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_REVERSE",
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
      "일반형에서 원 찾기"
    ],
    "content": "방정식 $x^2+y^2-2x-3y+2k=0$이 원을 나타내도록 하는 실수 $k$의 값의 범위는? [4.0점]",
    "choices": [
      "$k<\\dfrac{11}{8}$",
      "$k<\\dfrac{3}{2}$",
      "$k<\\dfrac{13}{8}$",
      "$k<\\dfrac{7}{4}$",
      "$k<2$"
    ],
    "answer": "③",
    "solution": "주어진 방정식을 표준형으로 변형하면 $(x-1)^2 + \\left(y-\\dfrac{3}{2}\\right)^2 = 1 + \\dfrac{9}{4} - 2k = \\dfrac{13}{4} - 2k$ 이 방정식이 원을 나타내려면 우변이 양수이어야 하므로 $\\dfrac{13}{4} - 2k > 0 \\implies k < \\dfrac{13}{8}$",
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
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "분수 계수가 포함된 일반형을 완전제곱식으로 변형하고 양수 조건을 푸는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "일반형 원의 방정식을 표준형으로 고친 뒤, 반지름의 제곱에 해당하는 우변이 양수라는 조건을 푼다.",
    "decisiveStep": "우변 $\\dfrac{13}{4}-2k > 0$을 세워 $k$의 범위를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "일반형에서 원 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-CIRCLE_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "범위",
            "quote": "실수 $k$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "표준형으로 변형하면",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식으로 정리하여 우변($r^2$)이 양수인 조건을 구한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-067",
    "subUnit": "원의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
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
      "수직"
    ],
    "content": "두 직선 $kx+2y+1=0$, $(k+3)x+ky-2=0$이 서로 수직일 때, 모든 실수 $k$의 값의 합은? [4.1점]",
    "choices": [
      "$-3$",
      "$-4$",
      "$-5$",
      "$-6$",
      "$-7$"
    ],
    "answer": "③",
    "solution": "두 직선 $kx+2y+1=0$, $(k+3)x+ky-2=0$이 서로 수직이므로 $k(k+3) + 2k = 0$ $k^2 + 5k = k(k+5) = 0 \\implies k = 0$ 또는 $k = -5$ 따라서 모든 실수 $k$의 값의 합은 $0 + (-5) = -5$이다.",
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
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "일반형 직선의 수직 조건을 적용하고 이차방정식의 해의 합을 구하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "일반형 두 직선의 수직 조건 $a_1a_2+b_1b_2=0$을 적용해 $k$에 대한 이차방정식을 푼다.",
    "decisiveStep": "$k(k+3)+2k=0$을 풀어 $k=0, -5$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-PARALLEL_PERPENDICULAR에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "값의 합은?"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "quote": "k(k+3) + 2k = 0",
            "evidenceType": "IMPLIED",
            "justification": "두 직선의 수직 조건을 k에 대한 이차방정식으로 푼다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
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
    "points": 4.2,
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
    "category": "도형의 이동 > 이동의 합성",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "이동의 합성",
      "연속 이동"
    ],
    "content": "포물선 $y=-2(x-3)^2+2$를 직선 $x=1$에 대하여 대칭이동한 다음 직선 $y=4$에 대하여 대칭이동한 도형의 방정식은? [4.2점]",
    "choices": [
      "$y=-2(x+1)^2+6$",
      "$y=2(x-1)^2+6$",
      "$y=2(x+1)^2-6$",
      "$y=-2(x-1)^2-6$",
      "$y=2(x+1)^2+6$"
    ],
    "answer": "⑤",
    "solution": "직선 $x=1$에 대하여 대칭이동하면 $x$ 대신 $2-x$를 대입하므로 $y = -2(2-x-3)^2 + 2 = -2(x+1)^2 + 2$ 다시 직선 $y=4$에 대하여 대칭이동하면 $y$ 대신 $8-y$를 대입하므로 $8-y = -2(x+1)^2 + 2 \\implies y = 2(x+1)^2 + 6$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이동의 합성 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축에 평행한 두 직선에 대한 연속 대칭이동을 식에 대입해 정리하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "직선 $x=1$ 대칭($x\\to 2-x$)과 직선 $y=4$ 대칭($y\\to 8-y$)을 차례로 대입해 포물선의 방정식을 구한다.",
    "decisiveStep": "$x\\to 2-x$와 $y\\to 8-y$를 순서대로 대입하여 $y$에 관해 정리한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "이동의 합성",
      "l4": "연속 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-12-COMPOSITE_TRANSFORMATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "방정식",
            "quote": "도형의 방정식은?"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "quote": "대칭이동한 다음",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_GRAPH",
    "rpmPrimaryRecordId": "H1-RPM-078",
    "subUnit": "합성 변환",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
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
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분·외분",
      "내분점"
    ],
    "content": "두 점 $A(-2,1)$, $B(4,10)$을 잇는 직선 $AB$ 위에 있고 $2\\overline{AB}=3\\overline{BC}$를 만족시키는 점 $C$ 중 $y$축 위에 있는 점의 좌표는? [4.4점]",
    "choices": [
      "$(0,2)$",
      "$(0,3)$",
      "$\\left(0,\\dfrac{7}{2}\\right)$",
      "$(0,4)$",
      "$\\left(0,\\dfrac{9}{2}\\right)$"
    ],
    "answer": "④",
    "solution": "$2\\overline{AB}=3\\overline{BC}$이므로 $\\overline{AB}:\\overline{BC} = 3:2$이다. (i) 점 $C$가 선분 $AB$ 위의 내분점일 때, $\\overline{AC}:\\overline{CB} = 1:2$이므로 $C\\left(\\dfrac{1\\cdot 4 + 2(-2)}{1+2},; \\dfrac{1\\cdot 10 + 2\\cdot 1}{1+2}\\right) = (0, 4)$ (ii) 점 $C$가 선분 $AB$의 연장선 위의 외분점일 때, $\\overline{AC}:\\overline{BC} = 5:2$이므로 $x$좌표는 $\\dfrac{5\\cdot 4 - 2(-2)}{5-2} = 8 \\ne 0$이다. 따라서 $y$축 위의 점 $C$의 좌표는 $(0,4)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분·외분 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "길이 비 조건을 내분점·외분점 두 경우로 분기하여 $y$축 위 조건에 맞는 좌표를 가려내는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "선분 길이 비 $2\\overline{AB}=3\\overline{BC}$를 내분점($1:2$)과 외분점($5:2$)으로 나누어 구하고 $x$좌표가 $0$인 점을 고른다.",
    "decisiveStep": "$\\overline{AB}:\\overline{BC}=3:2$에서 내분점 $1:2$와 외분점 $5:2$의 두 경우를 모두 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-GEOMETRY_APPLICATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "좌표",
            "quote": "점의 좌표는?"
          }
        ],
        "method": [
          {
            "term": "내분",
            "quote": "선분 $AB$ 위의 내분점",
            "evidenceType": "NAMED"
          },
          {
            "term": "외분",
            "quote": "선분 $AB$의 연장선 위의 외분점",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "축",
            "quote": "$y$축 위에 있는 점"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_BOTH",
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선의 방정식",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "한 점과 기울기"
    ],
    "content": "함수 $y=|2x|$의 그래프와 직선 $y=m(x+2)-3$이 서로 다른 두 점에서 만날 때, 실수 $m$의 값의 범위는 $a<m<b$이다. $a+b$의 값은? [4.6점]",
    "choices": [
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$"
    ],
    "answer": "②",
    "solution": "직선 $y=m(x+2)-3$은 $m$의 값에 관계없이 항상 점 $P(-2,-3)$을 지난다. 그래프 $y=|2x|$는 원점 $O(0,0)$을 꼭짓점으로 하고, $x\\ge 0$일 때 기울기가 $2$, $x<0$일 때 기울기가 $-2$인 두 반직선이다. 직선이 원점 $O(0,0)$을 지날 때의 기울기는 $\\dfrac{0-(-3)}{0-(-2)} = \\dfrac{3}{2}$이다. $m=\\dfrac{3}{2}$보다 크고 오른쪽 반직선의 기울기 $2$보다 작을 때 두 반직선과 각각 한 점씩 총 두 점에서 만나므로 $\\dfrac{3}{2} < m < 2$ 따라서 $a=\\dfrac{3}{2},; b=2$이므로 $a+b = \\dfrac{3}{2}+2 = \\dfrac{7}{2}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "함수 y=|2x|의 그래프와 직선 y=m(x+2)-3의 두 교점 위치 관계 그래프가 필요하다.",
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
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정점을 지나는 직선의 기울기 변화에 따라 절댓값 V자 그래프와의 교점 개수를 판정하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "직선이 지나는 정점 $P(-2,-3)$을 찾고, 꺾인 그래프 $y=|2x|$의 꼭짓점 통과 기울기 $\\dfrac{3}{2}$과 오른쪽 반직선 기울기 $2$ 사이의 범위를 구한다.",
    "decisiveStep": "정점 $P(-2,-3)$과 원점 $O(0,0)$을 잇는 기울기 $\\dfrac{3}{2}$과 평행 경계 $m=2$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "한 점과 기울기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-LINE_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "quote": "원점 $O(0,0)$을 지날 때의 기울기",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "quote": "서로 다른 두 점에서 만날 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_LINE_INTERSECTION_CONDITION",
    "templateKey": "TPL_INTERSECTION_GRAPH_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-063",
    "subUnit": "방정식과 부등식의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.7,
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
    "category": "원의 방정식 > 두 원",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "두 원",
      "공통현·공통접선 조건"
    ],
    "content": "두 원 $C_1:(x+2)^2+(y-1)^2=10$, $C_2:(x-2)^2+(y-4)^2=15$의 두 교점을 $A,B$라 하자. 원 $C_2$의 중심을 $O$라 할 때, 삼각형 $ABO$의 넓이는? [4.7점]",
    "choices": [
      "$2\\sqrt{6}$",
      "$\\dfrac{5\\sqrt{6}}{2}$",
      "$\\dfrac{11\\sqrt{6}}{4}$",
      "$3\\sqrt{6}$",
      "$\\dfrac{7\\sqrt{6}}{2}$"
    ],
    "answer": "④",
    "solution": "원 $C_1$의 중심은 $C_1(-2,1)$, 반지름은 $r_1=\\sqrt{10}$이고, 원 $C_2$의 중심은 $O(2,4)$, 반지름은 $r_2=\\sqrt{15}$이다. 중심거리 $\\overline{C_1O} = \\sqrt{(2-(-2))^2+(4-1)^2} = 5$이다. $r_1^2 + r_2^2 = 10 + 15 = 25 = \\overline{C_1O}^2$이므로 $\\triangle C_1AO$는 $\\angle C_1AO=90^\\circ$인 직각삼각형이다. 빗변 $C_1O$에 내린 수선의 발을 $H$라 하면 $\\overline{AH} = \\dfrac{r_1 r_2}{\\overline{C_1O}} = \\dfrac{\\sqrt{150}}{5} = \\sqrt{6}$이므로 $\\overline{AB} = 2\\sqrt{6}$이다. 또한 $\\overline{OH} = \\sqrt{r_2^2 - \\overline{AH}^2} = \\sqrt{15-6} = 3$이다. 따라서 삼각형 $ABO$의 넓이는 $\\dfrac{1}{2} \\times \\overline{AB} \\times \\overline{OH} = \\dfrac{1}{2} \\times 2\\sqrt{6} \\times 3 = 3\\sqrt{6}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 원 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 직교 성질을 이용해 공통현의 길이와 중심에서 현까지의 거리를 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 원의 중심거리 $5$와 반지름 제곱 합 $10+15=25$로 직교 조건을 확인한 뒤, 직각삼각형 넓이·피타고라스 정리로 공통현 길이와 높이를 구한다.",
    "decisiveStep": "$r_1^2+r_2^2=\\overline{C_1O}^2$으로 $\\angle C_1AO=90^\\circ$임을 파악해 $\\overline{AH}$와 $\\overline{OH}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "두 원",
      "l4": "공통현·공통접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-INTERSECTION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "넓이",
            "quote": "삼각형 $ABO$의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리",
            "quote": "$r_1^2 + r_2^2 = 10 + 15 = 25 = \\overline{C_1O}^2$",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형의 빗변과 높이 관계를 이용해 공통현의 길이를 구한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_TWO_CIRCLES",
    "templateKey": "TM_TWO_CIRCLES_COMMON_CHORD_LENGTH",
    "rpmPrimaryRecordId": "H1-RPM-073",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "그래프를 이용한 해"
    ],
    "content": "함수 $y=-2x^2+2ax-3$의 그래프가 이차함수 $y=ax^2-4x+5$의 그래프보다 항상 아래쪽에 있을 때, 정수 $a$의 값의 합은? [4.7점]",
    "choices": [
      "$18$",
      "$16$",
      "$14$",
      "$12$",
      "$10$"
    ],
    "answer": "④",
    "solution": "모든 실수 $x$에 대하여 $-2x^2+2ax-3 < ax^2-4x+5$가 성립해야 하므로 $(a+2)x^2 - 2(a+2)x + 8 > 0$ (i) $a=-2$일 때, $8 > 0$이므로 항상 성립한다. (ii) $a\\ne -2$일 때, 최고차항의 계수 $a+2 > 0$이고 판별식 $D/4 < 0$이어야 한다. $D/4 = (a+2)^2 - 8(a+2) = (a+2)(a-6) < 0 \\implies -2 < a < 6$ (i), (ii)에 의해 $-2 \\le a < 6$이므로 정수 $a$는 $-2,-1,1,2,3,4,5$이다. $a=0$이면 비교하는 그래프가 이차함수가 아니므로 제외한다. 따라서 정수 $a$의 값의 합은 $-2-1+1+2+3+4+5 = 12$이다.",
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
    "difficultyReason": "항상 성립하는 부등식에서 최고차항 계수가 $0$인 경우를 분리하여 판별식을 적용하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 식의 차 $(a+2)x^2-2(a+2)x+8>0$이 항상 성립할 조건을 $a=-2$인 경우와 $a>-2$인 경우로 나누어 판별식으로 푼다.",
    "decisiveStep": "최고차항 계수가 $0$이 되는 $a=-2$를 빠뜨리지 않고 따로 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "값의 합은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식 $D/4 < 0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "그래프",
            "quote": "항상 아래쪽에 있을 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-052",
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
    "points": 4.8,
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
    "category": "도형의 이동 > 이동의 합성",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "이동의 합성",
      "연속 이동"
    ],
    "content": "구간 $[0,4]$에서 정의된 연속함수 $y=f(x)$의 그래프 $C$는 $0\\le y\\le 4$에 놓여 있다. 곡선 $C$를 $x$축에 대하여 대칭이동한 도형을 $C_1$이라 하고, 곡선 $C$를 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $-8$만큼 평행이동한 도형을 $C_2$, 곡선 $C$를 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $4$만큼 평행이동한 도형을 $C_3$라 하자. $0\\le x\\le4$에서 $C$와 $C_1$ 사이의 넓이와 $4\\le x\\le8$에서 $C_2$와 $C_3$ 사이의 넓이의 합은? (단, 곡선 $C$는 두 점 $(0,4)$, $(4,4)$를 지나고, 곡선 $C$와 $x$축 및 두 직선 $x=0, x=4$로 둘러싸인 부분의 넓이는 $6$이다.) [4.8점]",
    "choices": [
      "$48$",
      "$54$",
      "$60$",
      "$64$",
      "$72$"
    ],
    "answer": "③",
    "solution": "$0 \\le x \\le 4$에서 곡선 $C$와 $x$축 사이의 넓이가 $6$이고 $C_1$은 $C$의 $x$축 대칭이동이므로, $0 \\le x \\le 4$에서 $C$와 $C_1$으로 둘러싸인 부분의 넓이는 $2 \\times 6 = 12$이다. $4 \\le x \\le 8$에서 곡선 $C_3$은 $C$를 $y$축 방향으로 $+4$, 곡선 $C_2$는 $C$를 $y$축 방향으로 $-8$만큼 평행이동한 것이므로, 임의의 $x \\in [4,8]$에서 $C_3$과 $C_2$ 사이의 연직 거리는 $4 - (-8) = 12$로 일정하다. 따라서 $4 \\le x \\le 8$에서 $C_3$과 $C_2$로 둘러싸인 부분의 넓이는 가로 길이 $4$와 높이 $12$의 직사각형의 넓이와 같은 $4 \\times 12 = 48$이다. 그러므로 구하는 두 부분의 넓이의 합은 $12 + 48 = 60$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "곡선 C와 대칭·평행이동된 곡선들(C1, C2, C3)로 둘러싸인 영역 넓이 도형이 필요하다.",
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
    "difficultyReason": "대칭이동과 평행이동을 조합해 곡선으로 둘러싸인 영역을 직사각형으로 등적변형하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "$0\\le x\\le 4$에서는 $x$축 대칭으로 넓이가 $2$배($12$)가 됨을 이용하고, $4\\le x\\le 8$에서는 평행이동된 두 곡선의 연직 차가 $12$로 일정함을 이용해 직사각형 넓이($48$)로 환산한다.",
    "decisiveStep": "두 곡선 $C_3$과 $C_2$ 사이의 연직 거리가 $4-(-8)=12$로 일정함을 파악해 등적변형한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "이동의 합성",
      "l4": "연속 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-12-COMPOSITE_TRANSFORMATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "넓이의 합은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "quote": "평행이동한 도형을 $C_2$",
            "evidenceType": "NAMED"
          },
          {
            "term": "대칭이동",
            "quote": "$x$축에 대하여 대칭이동",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "quote": "둘러싸인 부분의 넓이는 $6$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_GRAPH",
    "rpmPrimaryRecordId": "H1-RPM-078",
    "subUnit": "합성 변환",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "직선에 대한 대칭"
    ],
    "content": "원 $(x-5)^2+(y-5)^2=16$ 위를 움직이는 점 $P(x,y)$를 직선 $y=x$에 대하여 대칭이동한 점을 $Q$라 하자. 점 $P$에서 $x$축에 내린 수선의 발을 $P'$, 점 $Q$에서 $x$축에 내린 수선의 발을 $Q'$라 할 때, $|\\overline{PP'}-\\overline{QQ'}|$의 최댓값은? [4.8점]",
    "choices": [
      "$2\\sqrt{2}$",
      "$\\dfrac{5\\sqrt{2}}{2}$",
      "$3\\sqrt{2}$",
      "$\\dfrac{7\\sqrt{2}}{2}$",
      "$4\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "원 $(x-5)^2+(y-5)^2=16$ 위의 점 $P(x,y)$는 $x>0,; y>0$이므로 $\\overline{PP'} = y$이다. 점 $P(x,y)$를 직선 $y=x$에 대하여 대칭이동한 점은 $Q(y,x)$이므로 $\\overline{QQ'} = x$이다. 따라서 $|\\overline{PP'}-\\overline{QQ'}| = |y-x|$이다. $|x-y|=k$라 하면 직선 $x-y=\\pm k$가 원 $(x-5)^2+(y-5)^2=16$과 만나야 하므로 중심 $(5,5)$에서 직선까지의 거리가 반지름 $4$ 이하이어야 한다. $\\dfrac{|5-5\\mp k|}{\\sqrt{1^2+(-1)^2}} \\le 4 \\implies \\dfrac{k}{\\sqrt{2}} \\le 4 \\implies k \\le 4\\sqrt{2}$ 따라서 최댓값은 $4\\sqrt{2}$이다.",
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
    "difficultyBoundaryFlag": "B34",
    "difficultyReason": "$y=x$ 대칭을 좌표 차 $|x-y|$로 환원한 뒤 원과 직선의 위치 관계로 최댓값을 구하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "원 위의 점 $P(x,y)$와 $y=x$ 대칭점 $Q(y,x)$에서 $|\\overline{PP'}-\\overline{QQ'}|=|x-y|$임을 유도한 뒤, 원과 직선 $x-y=\\pm k$가 만날 조건으로 최댓값을 구한다.",
    "decisiveStep": "$|x-y|=k$가 원과 만나도록 중심 $(5,5)$까지의 거리 $\\dfrac{k}{\\sqrt{2}}\\le 4$를 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "직선에 대한 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-12-REFLECTION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최댓값",
            "quote": "최댓값은?"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "quote": "직선 $y=x$에 대하여 대칭이동",
            "evidenceType": "NAMED"
          },
          {
            "term": "점과직선사이의거리",
            "quote": "중심 $(5,5)$에서 직선까지의 거리",
            "evidenceType": "IMPLIED",
            "justification": "직선이 원과 만나는 조건을 중심과 직선 사이의 거리가 반지름 이하임으로 판정한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_DISTANCE",
    "rpmPrimaryRecordId": "H1-RPM-077",
    "subUnit": "대칭이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.8,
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
      "접점이 주어진 접선"
    ],
    "content": "원 $x^2+y^2=16$ 밖의 한 점 $P\\left(4,\\dfrac{16}{3}\\right)$에서 이 원에 그은 두 접선의 두 접점을 $Q,R$이라 할 때, 두 점 $Q,R$을 지나는 직선의 방정식이 $ax+by+c=0$이다. $a+b+c$의 값은? (단, $a,b,c$는 최대공약수가 $1$인 정수이고 $a>0$이다.) [4.8점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "두 접점 $Q(x_1,y_1),; R(x_2,y_2)$에서의 접선의 방정식은 각각 $x_1x+y_1y=16$, $x_2x+y_2y=16$이다. 두 접선 모두 점 $P\\left(4,\\dfrac{16}{3}\\right)$을 지나므로 $4x_1+\\dfrac{16}{3}y_1=16,\\quad 4x_2+\\dfrac{16}{3}y_2=16$ 따라서 두 점 $Q,R$을 지나는 직선(극선)의 방정식은 $4x+\\dfrac{16}{3}y=16 \\iff 12x+16y-48=0 \\iff 3x+4y-12=0$ $a=3,; b=4,; c=-12$이므로 $a+b+c = 3+4-12 = -5$",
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
    "difficultyReason": "원 밖의 점에서 그은 두 접선의 접점을 잇는 극선의 방정식을 유도하여 정수 계수를 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 접점에서의 접선 방정식에 외부 점 $P$의 좌표를 대입해 극선의 방정식 $4x+\\dfrac{16}{3}y=16$을 유도하고 정수 계수로 정리한다.",
    "decisiveStep": "두 접점이 모두 $4x+\\dfrac{16}{3}y=16$을 만족시킴을 이용해 직선의 방정식을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-TANGENT에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "quote": "접선의 방정식",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_CONTACT_CHORD_LINE",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 위치 관계",
      "수직"
    ],
    "content": "직선 $x+y=4$ 위의 점 $P(a,b)$ $(ab\\ne 0)$에서 $x$축, $y$축에 내린 수선의 발을 각각 $Q,R$이라 하고, 점 $P$를 지나고 직선 $QR$에 수직인 직선을 $l$이라 하자. 직선 $l$이 점 $P$의 위치에 관계없이 항상 일정한 점 $(\\alpha,\\beta)$를 지날 때, $\\alpha^2+\\beta^2$의 값은? [4.9점]",
    "choices": [
      "$18$",
      "$24$",
      "$28$",
      "$32$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$Q(a,0),; R(0,b)$이므로 직선 $QR$의 기울기는 $\\dfrac{b-0}{0-a} = -\\dfrac{b}{a}$이다. 직선 $l$은 직선 $QR$에 수직이므로 기울기가 $\\dfrac{a}{b}$이고 점 $P(a,b)$를 지난다. $y - b = \\dfrac{a}{b}(x - a) \\iff ax - by - a^2 + b^2 = 0$ 점 $P(a,b)$가 직선 $x+y=4$ 위의 점이므로 $b=4-a$를 대입하면 $ax - (4-a)y - a^2 + (4-a)^2 = 0$ $a(x+y-8) + (-4y+16) = 0$ $a$의 값에 관계없이 항상 성립하므로 $-4y+16=0,; x+y-8=0$ 따라서 $y=4,; x=4$이므로 정점은 $(4,4)$이고, $\\alpha^2+\\beta^2 = 4^2+4^2 = 32$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선 위 동점과 좌표축 수선의 발 및 수직 직선 도형이 필요하다.",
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
    "difficultyReason": "수선의 발 좌표화, 수직 직선 방정식 작성, 매개변수 항등식 정점 도출을 결합한 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "수선의 발 $Q(a,0), R(0,b)$로 직선 $l$의 방정식을 세운 뒤, $b=4-a$를 대입하여 $a$에 대한 항등식으로 정점 $(4,4)$를 구한다.",
    "decisiveStep": "$ax-by-a^2+b^2=0$에 $b=4-a$를 대입해 $a(x+y-8)+(-4y+16)=0$으로 정리한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-PARALLEL_PERPENDICULAR에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$\\alpha^2+\\beta^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "quote": "$a$의 값에 관계없이 항상 성립",
            "evidenceType": "IMPLIED",
            "justification": "관계식 $b=4-a$를 대입한 뒤 $a$에 대한 항등식으로 정점을 구한다."
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "quote": "직선 $QR$에 수직이므로 기울기가"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_LINE_FAMILY_COMMON_POINT",
    "templateKey": "TPL_LINE_FAMILY_COMMON_POINT_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-063",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "정수해"
    ],
    "content": "연립부등식 $\\begin{cases} x^2-12x+27<0 \\\\ x^2-(a+2)x+2a\\le 0 \\end{cases}$의 정수인 해가 $4$개일 때, 실수 $a$의 값의 범위를 구하시오. [4점]",
    "choices": [],
    "answer": "$7\\le a<8$",
    "solution": "첫째 부등식: $(x-3)(x-9)<0 \\implies 3 < x < 9$ (범위 안의 정수: $4, 5, 6, 7, 8$) 둘째 부등식: $(x-2)(x-a)\\le 0$ (i) $a<2$이면 $a\\le x\\le 2$가 되어 $3<x<9$와 겹치는 해가 없다. (ii) $a\\ge 2$이면 $2\\le x\\le a$이므로 연립부등식의 해는 $3 < x \\le a$ (단, $a<9$일 때)이다. 정수인 해가 $4$개가 되려면 정수 $4, 5, 6, 7$만 포함되고 $8$은 포함되지 않아야 하므로 $7 \\le a < 8$",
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
    "difficultyReason": "문자 경계가 포함된 연립이차부등식의 정수해 개수 조건으로 등호 포함 여부를 가리는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 이차부등식을 인수분해한 뒤, $3<x<9$와 $2\\le x\\le a$의 교집합에 정수가 $4$개만 들어가도록 $a$의 경계를 정한다.",
    "decisiveStep": "정수해 $4,5,6,7$이 포함되고 $8$이 제외되는 경계 조건 $7\\le a<8$을 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-SYSTEM_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q16",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "범위",
            "quote": "실수 $a$의 값의 범위를 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$(x-3)(x-9)<0",
            "evidenceType": "IMPLIED",
            "justification": "두 이차식을 인수분해하여 수직선 위에서 정수해 개수를 센다."
          }
        ],
        "condition": [
          {
            "term": "개수",
            "quote": "정수인 해가 $4$개"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리",
      "도형의 변 길이"
    ],
    "content": "$\\overline{AB}=6$, $\\overline{BC}=4$인 직사각형 $ABCD$가 있다. 선분 $CD$의 중점을 $M$이라 하고, 대각선 $AC$ 위의 한 점 $P$에서 세 직선 $BC$, $DC$, $AM$에 내린 수선의 발을 각각 $Q,R,S$라 하자. 점 $P$가 $\\overline{PQ}=\\overline{PS}$를 만족시킬 때, 선분 $PR$의 길이를 구하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{8}{7}$",
    "solution": "점 $B$를 원점 $(0,0)$, 직선 $BC$를 $x$축, 직선 $BA$를 $y$축으로 하는 좌표평면 위에 놓으면 $B(0,0),; C(4,0),; D(4,6),; A(0,6),; M(4,3)$이다. 대각선 $AC$ 위의 점 $P$는 선분 $AC$를 $t:(1-t)$ ($0<t<1$)로 내분하므로 $P(4t,; 6-6t)$로 놓을 수 있다. 점 $P$에서 직선 $BC$($y=0$), 직선 $DC$($x=4$)에 내린 수선의 발까지의 길이는 각각 $\\overline{PQ}=6-6t$, $\\overline{PR}=4-4t$이다. 직선 $AM$의 방정식은 두 점 $A(0,6), M(4,3)$을 지나므로 $y-6 = -\\dfrac{3}{4}x \\iff 3x+4y-24=0$이다. 따라서 점 $P(4t, 6-6t)$에서 직선 $AM$까지의 거리 $\\overline{PS}$는 $\\overline{PS} = \\dfrac{|3(4t)+4(6-6t)-24|}{\\sqrt{3^2+4^2}} = \\dfrac{|-12t|}{5} = \\dfrac{12t}{5}$ $\\overline{PQ}=\\overline{PS}$에서 $6-6t = \\dfrac{12t}{5} \\implies 30-30t = 12t \\implies 42t = 30 \\implies t = \\dfrac{5}{7}$ 따라서 $\\overline{PR} = 4\\left(1-\\dfrac{5}{7}\\right) = \\dfrac{8}{7}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직사각형 ABCD(AB=6, BC=4) 내 대각선 위 동점과 세 직선에 내린 수선의 발 도형이 필요하다.",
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
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형의 좌표평면 도입, 매개변수 점 설정, 점과 직선 사이의 거리 방정식 풀이를 종합한 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "직사각형을 좌표평면에 배치해 대각선 위 점 $P(4t, 6-6t)$를 매개변수화하고, $\\overline{PQ}=6-6t$와 직선 $AM$까지의 거리 $\\overline{PS}=\\dfrac{12t}{5}$를 같게 두어 $t$와 $\\overline{PR}$을 구한다.",
    "decisiveStep": "좌표화 후 $P(4t,6-6t)$에서 직선 $AM:3x+4y-24=0$까지의 거리 $\\dfrac{12t}{5}=6-6t$를 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "도형의 변 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-COORDINATE_METRIC에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q17",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "길이",
            "quote": "선분 $PR$의 길이를 구하시오."
          }
        ],
        "method": [
          {
            "term": "좌표",
            "quote": "좌표평면 위에 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "직사각형을 좌표평면에 배치해 점과 직선 사이의 거리를 계산한다."
          }
        ],
        "condition": [
          {
            "term": "거리",
            "quote": "$\\overline{PQ}=\\overline{PS}$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_CONDITION_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-064",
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
    "points": 6,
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
    "category": "원의 방정식 > 두 원",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "두 원",
      "공통현·공통접선 조건"
    ],
    "content": "원 $x^2+y^2=1$ 위의 한 점 $P$와 원 $(x-5)^2+(y-1)^2=1$ 위의 한 점 $Q$에 대하여 두 점 $P,Q$를 지나는 직선의 기울기를 $k$라 할 때, $k$의 최댓값과 최솟값의 곱을 구하시오. [6점]",
    "choices": [],
    "answer": "$-\\dfrac{1}{7}$",
    "solution": "두 원 $x^2+y^2=1$과 $(x-5)^2+(y-1)^2=1$은 반지름의 길이가 $1$로 서로 같고 중심이 각각 $(0,0)$, $(5,1)$이다. 두 점 $P,Q$를 지나는 직선의 기울기 $k$가 최대 또는 최소가 될 때는 이 직선이 두 원에 동시에 접하는 공통내접선일 때이다. 두 원의 반지름이 같으므로 두 공통내접선은 두 중심의 중점 $M\\left(\\dfrac{5}{2}, \\dfrac{1}{2}\\right)$을 지난다. 기울기가 $k$이고 점 $M\\left(\\dfrac{5}{2}, \\dfrac{1}{2}\\right)$을 지나는 직선의 방정식은 $y - \\dfrac{1}{2} = k\\left(x - \\dfrac{5}{2}\\right) \\iff 2kx - 2y + (1 - 5k) = 0$ 원 $x^2+y^2=1$의 중심 $(0,0)$과 이 직선 사이의 거리가 반지름 $1$과 같으므로 $\\dfrac{|1-5k|}{\\sqrt{4k^2+4}} = 1 \\implies (5k-1)^2 = 4k^2+4$ $21k^2 - 10k - 3 = 0$ 근과 계수의 관계에 의하여 $k$의 최댓값과 최솟값의 곱은 $-\\dfrac{3}{21} = -\\dfrac{1}{7}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 원 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원 위 점들을 잇는 직선 기울기의 극값을 공통내접선과 대칭성으로 해석해 근과 계수의 관계로 마무리하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "두 합동인 원 위 두 점을 잇는 직선 기울기의 극값이 두 중심의 중점 $M\\left(\\dfrac{5}{2},\\dfrac{1}{2}\\right)$을 지나는 공통내접선에서 발생함을 파악해 이차방정식 $21k^2-10k-3=0$의 두 근의 곱을 구한다.",
    "decisiveStep": "공통내접선이 중심 중점 $M\\left(\\dfrac{5}{2},\\dfrac{1}{2}\\right)$을 지남을 이용해 접선 조건 $(5k-1)^2=4k^2+4$를 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "두 원",
      "l4": "공통현·공통접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-INTERSECTION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "곱",
            "quote": "최댓값과 최솟값의 곱을 구하시오."
          }
        ],
        "method": [
          {
            "term": "공통접선",
            "quote": "공통내접선",
            "evidenceType": "IMPLIED",
            "justification": "기울기의 최댓값과 최솟값이 두 원의 공통내접선에서 나타남을 이용한다."
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "quote": "기울기를 $k$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_TWO_CIRCLES",
    "templateKey": "TM_TWO_CIRCLES_COMMON_TANGENT",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식 > 원과 직선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원과 직선",
      "교점 개수"
    ],
    "content": "좌표평면 위에 세 원 $x^2+y^2=144$, $(x-6)^2+y^2=36$, $(x-3)^2+y^2=9$가 있다. 직선 $y=mx-12$가 세 원과 만나는 점을 모두 합쳐 서로 다른 점이 정확히 네 개가 되도록 하는 실수 $m$의 값의 범위를 모두 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$\\dfrac{3}{4}<m<1$ 또는 $1<m<\\dfrac{15}{8}$",
    "solution": "세 원을 각각 $C_1: x^2+y^2=144$ (중심 $(0,0)$, 반지름 $12$), $C_2: (x-6)^2+y^2=36$ (중심 $(6,0)$, 반지름 $6$), $C_3: (x-3)^2+y^2=9$ (중심 $(3,0)$, 반지름 $3$)이라 하자. 직선 $l: mx-y-12=0$은 $m$의 값에 관계없이 원 $C_1$ 위의 점 $(0,-12)$를 지난다. (1) 직선 $l$과 원 $C_1$: $m\\ne 0$이면 항상 서로 다른 두 점에서 만난다. ($m=0$이면 $y=-12$로 접한다.) (2) 직선 $l$과 원 $C_2$: 중심 $(6,0)$에서 직선 $l$까지의 거리 $\\dfrac{|6m-12|}{\\sqrt{m^2+1}} = 6$일 때 접하므로 $(m-2)^2 = m^2+1 \\implies -4m+4=1 \\implies m=\\dfrac{3}{4}$ 따라서 $m>\\dfrac{3}{4}$일 때 원 $C_2$와 서로 다른 두 점에서 만난다. (3) 직선 $l$과 원 $C_3$: 중심 $(3,0)$에서 직선 $l$까지의 거리 $\\dfrac{|3m-12|}{\\sqrt{m^2+1}} = 3$일 때 접하므로 $(m-4)^2 = m^2+1 \\implies -8m+16=1 \\implies m=\\dfrac{15}{8}$ 따라서 $m<\\dfrac{15}{8}$일 때 원 $C_3$과 만나지 않는다. (4) 두 원 $C_1, C_2$는 점 $(12,0)$에서 내접하므로 직선 $l$이 점 $(12,0)$을 지날 때, 즉 $12m-12=0 \\implies m=1$일 때는 $C_1, C_2$와의 교점이 $(12,0)$에서 겹쳐 서로 다른 교점이 $3$개가 된다. 두 원 $C_2,C_3$은 $(0,0)$에서 내접하지만 $l$은 이 점을 지나지 않고, $C_1,C_3$은 공통점이 없다. 따라서 $m=15/8$이면 교점이 $5$개, $m>15/8$이면 $6$개이다. $m\\le3/4$이면 교점은 최대 $3$개이다. 이상에서 직선 $l$이 세 원과 서로 다른 네 점에서 만나는 $m$의 값의 범위는 $\\dfrac{3}{4}<m<1$ 또는 $1<m<\\dfrac{15}{8}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 원 각각의 교점 개수 경계와 내접점 공유로 인한 중복 교점 제외까지 판정하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "세 원과 정점 $(0,-12)$를 지나는 직선의 접선 기울기 $\\dfrac{3}{4},\\; \\dfrac{15}{8}$를 구하고, $C_1, C_2$의 내접점 $(12,0)$을 지나는 $m=1$을 제외한다.",
    "decisiveStep": "내접점 $(12,0)$을 지날 때 교점이 중복되어 $3$개가 되는 $m=1$을 제외한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-INTERSECTION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "범위",
            "quote": "실수 $m$의 값의 범위를 모두 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "중심 $(6,0)$에서 직선 $l$까지의 거리",
            "evidenceType": "IMPLIED",
            "justification": "원과 직선이 접하는 기울기 경계를 점과 직선 사이의 거리로 구한다."
          }
        ],
        "condition": [
          {
            "term": "교점",
            "quote": "서로 다른 네 점에서 만나도록"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분·외분",
      "외분점"
    ],
    "content": "좌표평면 위의 한 직선 위에 있지 않은 서로 다른 세 점 $A,B,C$에 대하여 두 선분 $AB$, $CA$를 $1:k$로 내분하는 점을 각각 $P,Q$라 하고, 두 선분 $AB$, $CA$를 $1:k$로 외분하는 점을 각각 $P',Q'$이라 하자. 두 삼각형 $APQ$, $AP'Q'$의 넓이를 각각 $S_1,S_2$라 할 때, $5S_1=2S_2$가 되도록 하는 $1$보다 큰 실수 $k$의 값을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$\\dfrac{7+2\\sqrt{10}}{3}$",
    "solution": "삼각형 $ABC$의 넓이를 $S$라 하자. 점 $P$는 선분 $AB$를 $1:k$로 내분하므로 $\\overline{AP} = \\dfrac{1}{k+1}\\overline{AB}$이고, 점 $Q$는 선분 $CA$를 $1:k$로 내분하므로 $\\overline{AQ} = \\dfrac{k}{k+1}\\overline{AC}$이다. 따라서 $S_1 = \\dfrac{1}{k+1} \\cdot \\dfrac{k}{k+1} S = \\dfrac{k}{(k+1)^2}S$이다. 한편 $k>1$이므로 점 $P'$은 선분 $AB$를 $1:k$로 외분하여 $\\overline{AP'} = \\dfrac{1}{k-1}\\overline{AB}$이고, 점 $Q'$은 선분 $CA$를 $1:k$로 외분하여 $\\overline{AQ'} = \\dfrac{k}{k-1}\\overline{AC}$이다. 따라서 $S_2 = \\dfrac{1}{k-1} \\cdot \\dfrac{k}{k-1} S = \\dfrac{k}{(k-1)^2}S$이다. $5S_1 = 2S_2$에서 $\\dfrac{5k}{(k+1)^2}S = \\dfrac{2k}{(k-1)^2}S$ ($k>1, S>0$) $5(k-1)^2 = 2(k+1)^2 \\implies 5(k^2-2k+1) = 2(k^2+2k+1)$ $3k^2 - 14k + 3 = 0$ 근의 공식에 의하여 $k = \\dfrac{7\\pm\\sqrt{49-9}}{3} = \\dfrac{7\\pm 2\\sqrt{10}}{3}$ $k>1$이므로 구하는 값은 $k = \\dfrac{7+2\\sqrt{10}}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분·외분 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점·외분점의 방향($AB$ vs $CA$)을 구분해 두 삼각형 넓이 비를 식으로 세우고 $k>1$ 조건으로 해를 고르는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "선분 $AB, CA$의 내분·외분 비율로 $\\overline{AP}, \\overline{AQ}, \\overline{AP'}, \\overline{AQ'}$의 길이 비를 구해 넓이 비 식 $5S_1=2S_2$를 이차방정식으로 푼다.",
    "decisiveStep": "$Q, Q'$이 선분 $CA$의 $1:k$ 내분점·외분점이므로 $\\overline{AQ}=\\dfrac{k}{k+1}\\overline{AC},\\; \\overline{AQ'}=\\dfrac{k}{k-1}\\overline{AC}$임을 정확히 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "외분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-COORDINATE_METRIC에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_LOWER_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "실수 $k$의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "근의공식",
            "quote": "근의 공식에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "내분",
            "quote": "$1:k$로 내분하는 점"
          },
          {
            "term": "외분",
            "quote": "$1:k$로 외분하는 점"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_APPLICATION",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  }
];
