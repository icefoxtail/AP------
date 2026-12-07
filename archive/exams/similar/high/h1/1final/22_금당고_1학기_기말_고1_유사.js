window.examTitle = "22_금당고_1학기_기말_고1_유사";
window.examDisplayTitle = "22_금당고_1학기_기말_고1_유사";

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
    "content": "점 $P(-3, 7)$을 직선 $y=x$에 대하여 대칭이동한 점의 좌표는? [3.8점]",
    "choices": [
      "$(7, -3)$",
      "$(3, 7)$",
      "$(-3, -7)$",
      "$(-7, 3)$",
      "$(-7, -3)$"
    ],
    "answer": "①",
    "solution": "점 $(x, y)$를 직선 $y=x$에 대하여 대칭이동한 점의 좌표는 $(y, x)$이다. 따라서 점 $P(-3, 7)$을 직선 $y=x$에 대하여 대칭이동한 점의 좌표는 $(7, -3)$이다.",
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
    "difficultyReason": "직선 $y=x$에 대한 점의 대칭이동 공식을 직접 적용하는 1단계 기본 문항이다.",
    "level": "하",
    "primaryMethod": "좌표 $(x, y)$를 직선 $y=x$에 대하여 대칭이동할 때 두 좌표를 맞바꾸는 변환을 적용하여 $(7, -3)$을 구한다.",
    "decisiveStep": "직선 $y=x$ 대칭이동 공식 $(x, y) \\to (y, x)$에 $(-3, 7)$을 대입한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q01",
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
            "term": "대칭이동",
            "quote": "직선 $y=x$에 대하여 대칭이동",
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
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_BASIC",
    "rpmPrimaryRecordId": "H1-RPM-076",
    "subUnit": "대칭이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "정수해"
    ],
    "content": "부등식 $|x-3|<3$을 만족시키는 자연수 $x$의 개수는? [3.8점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$|x-3|<3 \\iff -3 < x-3 < 3 \\iff 0 < x < 6$ 이를 만족시키는 자연수 $x$는 $1, 2, 3, 4, 5$의 $5$개이다.",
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
    "difficultyReason": "절댓값 일차부등식의 해의 범위를 구해 자연수 개수를 세는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "절댓값 부등식 $|x-3|<3$을 연립일차부등식 $-3<x-3<3$으로 풀어 자연수 해의 개수를 센다.",
    "decisiveStep": "$|x-3|<3$을 $0<x<6$으로 변환하여 범위 안의 자연수를 카운트한다.",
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
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "자연수 $x$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "quote": "$|x-3|<3$",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 기호를 포함한 부등식을 연립부등식으로 변형하여 푼다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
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
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 무게중심",
      "좌표로 무게중심"
    ],
    "content": "세 점 $A(2,7)$, $B(5,4)$, $C(5,1)$을 꼭짓점으로 하는 삼각형 $ABC$의 무게중심의 좌표가 $(a,b)$일 때, $a+b$의 값은? [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "삼각형 $ABC$의 무게중심의 좌표 $(a, b)$는 $a = \\dfrac{2+5+5}{3} = 4, \\quad b = \\dfrac{7+4+1}{3} = 4$ 따라서 $a+b = 4+4 = 8$",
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
    "difficultyReason": "세 점의 좌표가 주어졌을 때 무게중심 공식을 바로 대입하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "세 꼭짓점의 좌표의 산술평균으로 삼각형 $ABC$의 무게중심 $(4,4)$를 구한 뒤 합 $a+b$를 계산한다.",
    "decisiveStep": "무게중심 공식 $\\left(\\dfrac{x_1+x_2+x_3}{3}, \\dfrac{y_1+y_2+y_3}{3}\\right)$에 세 점의 좌표를 대입한다.",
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
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "quote": "삼각형 $ABC$의 무게중심의 좌표 $(a, b)$",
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
    "templateKey": "TPL_CENTROID_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-057",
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
    "points": 3.8,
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
      "거리 공식"
    ],
    "content": "원점에서 직선 $4x+3y-7=0$ 사이의 거리는? [3.8점]",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$",
      "$1$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{9}{5}$"
    ],
    "answer": "④",
    "solution": "원점 $(0,0)$과 직선 $4x+3y-7=0$ 사이의 거리 $d$는 $d = \\dfrac{|4\\cdot 0 + 3\\cdot 0 - 7|}{\\sqrt{4^2+3^2}} = \\dfrac{7}{5}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선 사이의 거리 공식을 원점에 직접 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "점과 직선 사이의 거리 공식을 이용하여 원점 $(0,0)$과 직선 $4x+3y-7=0$ 사이의 거리를 구한다.",
    "decisiveStep": "거리 공식 $\\dfrac{|-7|}{\\sqrt{4^2+3^2}}$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-DISTANCE_ANGLE에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "거리",
            "quote": "사이의 거리는?"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "원점 $(0,0)$과 직선 $4x+3y-7=0$ 사이의 거리 $d$",
            "evidenceType": "IMPLIED",
            "justification": "공식에 점 $(0,0)$과 직선의 계수를 대입하여 거리를 구한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-064",
    "subUnit": "직선 사이의 거리와 각",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식 > 연립방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "연립방정식",
      "이차식이 포함된 연립방정식"
    ],
    "content": "다음 중 연립방정식 $\\begin{cases} x^2-4x+3=0 \\\\ x^2+y^2=10 \\end{cases}$의 해가 아닌 것은? [4.0점]",
    "choices": [
      "$\\begin{cases} x=1 \\\\ y=3 \\end{cases}$",
      "$\\begin{cases} x=1 \\\\ y=-3 \\end{cases}$",
      "$\\begin{cases} x=3 \\\\ y=1 \\end{cases}$",
      "$\\begin{cases} x=3 \\\\ y=-1 \\end{cases}$",
      "$\\begin{cases} x=-1 \\\\ y=3 \\end{cases}$"
    ],
    "answer": "⑤",
    "solution": "$x^2-4x+3 = (x-1)(x-3) = 0$이므로 $x=1$ 또는 $x=3$ (i) $x=1$일 때, $1+y^2=10 \\implies y^2=9 \\implies y=\\pm 3$ (ii) $x=3$일 때, $9+y^2=10 \\implies y^2=1 \\implies y=\\pm 1$ 따라서 연립방정식의 해는 $(1, 3), (1, -3), (3, 1), (3, -1)$이므로 해가 아닌 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 후 경우를 나누어 대입해 4쌍의 해를 모두 구하고 선지와 대조하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "첫째 이차방정식을 인수분해하여 $x=1, 3$을 구한 뒤 둘째 식 $x^2+y^2=10$에 대입해 모든 순서쌍 해를 찾는다.",
    "decisiveStep": "$(x-1)(x-3)=0$에서 얻은 두 $x$값을 $x^2+y^2=10$에 각각 대입한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-07-SUBSTITUTION_SYSTEM에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "해",
            "quote": "해가 아닌 것은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$x^2-4x+3 = (x-1)(x-3) = 0$",
            "evidenceType": "IMPLIED",
            "justification": "첫째 식을 인수분해하여 $x$의 값을 구한 뒤 둘째 식에 대입한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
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
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선",
      "접점이 주어진 접선"
    ],
    "content": "원 $x^2+y^2=13$ 위의 점 $(2,3)$에서의 접선의 $x$절편은? [4.0점]",
    "choices": [
      "$\\dfrac{11}{2}$",
      "$6$",
      "$\\dfrac{13}{2}$",
      "$7$",
      "$\\dfrac{15}{2}$"
    ],
    "answer": "③",
    "solution": "원 $x^2+y^2=13$ 위의 점 $(2,3)$에서의 접선의 방정식은 $2x+3y=13$ $y=0$을 대입하면 $2x=13 \\implies x=\\dfrac{13}{2}$ 따라서 접선의 $x$절편은 $\\dfrac{13}{2}$이다.",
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
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "접선 공식을 적용한 뒤 $x$절편을 추가로 계산하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "원 위의 점 $(x_1, y_1)$에서의 접선 공식 $x_1x+y_1y=r^2$으로 접선 $2x+3y=13$을 구한 뒤 $y=0$을 대입해 $x$절편을 구한다.",
    "decisiveStep": "접선 방정식 $2x+3y=13$을 세우고 $y=0$을 대입한다.",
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
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "절편",
            "quote": "$x$절편은?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "quote": "접선의 방정식",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접점",
            "quote": "원 $x^2+y^2=13$ 위의 점 $(2,3)$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "x축·y축·원점 대칭"
    ],
    "content": "원 $x^2+y^2+4x-6y+9=0$을 원점에 대하여 대칭이동한 원의 중심이 $(a,-3)$일 때, $a$의 값은? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$x^2+y^2+4x-6y+9 = (x+2)^2+(y-3)^2-4 = 0$ 원래 원의 중심은 $(-2, 3)$이다. 이를 원점에 대하여 대칭이동한 원의 중심은 $(2, -3)$이므로 $a=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 일반형을 표준형으로 고쳐 중심을 구한 후 원점 대칭이동을 적용하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "일반형 원의 방정식을 표준형으로 변형해 중심 $(-2,3)$을 찾은 뒤 원점 대칭이동 $(x,y)\\to(-x,-y)$을 적용한다.",
    "decisiveStep": "완전제곱식으로 중심 $(-2,3)$을 구하고 부호를 모두 반전시킨다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "x축·y축·원점 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-12-REFLECTION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "좌표",
            "quote": "$a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "quote": "원점에 대하여 대칭이동",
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
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리",
      "거리 공식"
    ],
    "content": "두 점 $A(6,5)$, $B(0,1)$에서 같은 거리에 있는 $x$축 위의 점 $P$의 좌표를 $(a,b)$라 할 때, $a+b$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "점 $P$는 $x$축 위의 점이므로 $b=0$이고 $P(a, 0)$이다. $\\overline{PA} = \\overline{PB}$이므로 $\\overline{PA}^2 = \\overline{PB}^2$ $(a-6)^2 + (0-5)^2 = (a-0)^2 + (0-1)^2$ $a^2 - 12a + 36 + 25 = a^2 + 1$ $12a = 60 \\implies a = 5$ 따라서 $a+b = 5+0 = 5$",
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
    "difficultyReason": "$x$축 위 점 설정과 두 점 사이의 거리 등식을 결합해 미지수를 구하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "$x$축 위의 점 $P(a,0)$을 설정하고 두 점 사이의 거리 제곱 등식 $\\overline{PA}^2=\\overline{PB}^2$을 풀어 $a$를 구한다.",
    "decisiveStep": "$P(a,0)$에서 $(a-6)^2+25=a^2+1$을 세워 일차방정식으로 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-COORDINATE_METRIC에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "quote": "$\\overline{PA}^2 = \\overline{PB}^2$",
            "evidenceType": "IMPLIED",
            "justification": "거리 공식을 제곱해 등식을 세워 푼다."
          }
        ],
        "condition": [
          {
            "term": "축",
            "quote": "$x$축 위의 점 $P$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 무게중심",
      "좌표 도형 활용"
    ],
    "content": "세 점 $A(0,3)$, $B(-2,7)$, $C(4,3)$을 꼭짓점으로 하는 삼각형 $ABC$의 넓이를 직선 $y=mx+3$이 이등분할 때, 상수 $m$의 값은? [4.2점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "③",
    "solution": "직선 $y=mx+3$은 $y$절편이 $3$이므로 꼭짓점 $A(0,3)$을 지난다. 꼭짓점 $A$를 지나는 직선이 삼각형 $ABC$의 넓이를 이등분하려면 대변 $BC$의 중점 $M$을 지나야 한다. $M\\left(\\dfrac{-2+4}{2}, \\dfrac{7+3}{2}\\right) = (1, 5)$ $5 = m(1) + 3 \\implies m = 2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 무게중심 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "직선의 정점 $A(0,3)$을 확인하고 대변의 중점을 대입하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "직선 $y=mx+3$이 꼭짓점 $A(0,3)$을 지남을 파악하고, 넓이 이등분 조건에 따라 변 $BC$의 중점 $(1,5)$를 대입해 $m$을 구한다.",
    "decisiveStep": "직선이 $A(0,3)$을 지나므로 대변 $BC$의 중점 $(1,5)$를 지난다는 성질을 포착한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표 도형 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-TRIANGLE_CENTROID_AREA에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "상수",
            "quote": "상수 $m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "중점",
            "quote": "대변 $BC$의 중점 $M$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "이등분선",
            "quote": "넓이를 직선 $y=mx+3$이 이등분"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_COORD_TRIANGLE_AREA",
    "templateKey": "TPL_AREA_SECTION",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리",
      "거리 공식"
    ],
    "content": "실수 $x,y$에 대하여 $\\sqrt{x^2+(y-1)^2}+\\sqrt{(x-3)^2+(y+3)^2}$의 최솟값을 $m$이라 할 때, $m^2$의 값은? [4.2점]",
    "choices": [
      "$13$",
      "$17$",
      "$20$",
      "$23$",
      "$25$"
    ],
    "answer": "⑤",
    "solution": "점 $P(x,y)$, $A(0,1)$, $B(3,-3)$이라 하면 $\\sqrt{x^2+(y-1)^2}+\\sqrt{(x-3)^2+(y+3)^2} = \\overline{PA} + \\overline{PB}$ 삼각부등식에 의하여 $\\overline{PA} + \\overline{PB} \\ge \\overline{AB}$이므로 최솟값 $m$은 선분 $AB$의 길이와 같다. $m^2 = \\overline{AB}^2 = (3-0)^2 + (-3-1)^2 = 9 + 16 = 25$",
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
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "대수식을 좌표평면 위 두 점 사이의 거리 합으로 기하적 해석을 전환하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 두 근호식의 합을 점 $P(x,y)$에서 두 정점 $A(0,1), B(3,-3)$까지의 거리 합으로 해석하여 최솟값 $\\overline{AB}$의 제곱을 구한다.",
    "decisiveStep": "식을 $\\overline{PA}+\\overline{PB}$로 해석하고 최솟값이 $\\overline{AB}$임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-COORDINATE_METRIC에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최솟값",
            "quote": "$m^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "quote": "\\overline{AB}^2 = (3-0)^2 + (-3-1)^2",
            "evidenceType": "IMPLIED",
            "justification": "근호식을 좌표 간 거리로 해석하여 최솟값을 구한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식 > 원과 직선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원과 직선",
      "현의 길이"
    ],
    "content": "원 $(x-1)^2+y^2=25$와 직선 $3x+4y=18$이 만나는 두 점을 $A,B$라 하고 원의 중심을 $C$라 할 때, 삼각형 $ABC$의 넓이는? [4.2점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "①",
    "solution": "원 $(x-1)^2+y^2=25$의 중심은 $C(1,0)$, 반지름의 길이는 $r=5$이다. 중심 $C(1,0)$과 직선 $3x+4y-18=0$ 사이의 거리 $d$는 $d = \\dfrac{|3(1)+4(0)-18|}{\\sqrt{3^2+4^2}} = \\dfrac{15}{5} = 3$ 현 $AB$의 길이는 $\\overline{AB} = 2\\sqrt{r^2-d^2} = 2\\sqrt{25-9} = 8$ 따라서 삼각형 $ABC$의 넓이는 $\\dfrac{1}{2} \\times \\overline{AB} \\times d = \\dfrac{1}{2} \\times 8 \\times 3 = 12$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 (x-1)^2+y^2=25와 직선 3x+4y=18의 두 교점 A, B 및 중심 C로 이루어진 삼각형 ABC 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q11"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선 사이의 거리, 현의 길이, 삼각형 넓이 계산을 연속 수행하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "원의 중심 $C(1,0)$에서 직선까지의 거리 $d=3$과 피타고라스 정리로 현의 길이 $\\overline{AB}=8$을 구한 뒤 삼각형 $ABC$의 넓이를 계산한다.",
    "decisiveStep": "거리 $d=3$을 구해 반현 길이 $\\sqrt{5^2-3^2}=4$를 도출한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-INTERSECTION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "넓이",
            "quote": "삼각형 $ABC$의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "중심 $C(1,0)$과 직선 $3x+4y-18=0$ 사이의 거리 $d$",
            "evidenceType": "IMPLIED",
            "justification": "중심에서 직선까지의 거리로 현의 길이와 높이를 구한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "중심과 반지름"
    ],
    "content": "두 점 $A(2,0)$, $B(8,0)$으로부터 거리의 비가 $1:2$인 점 $P$의 자취가 둘러싸는 영역의 넓이는? [4.4점]",
    "choices": [
      "$8\\pi$",
      "$12\\pi$",
      "$16\\pi$",
      "$20\\pi$",
      "$24\\pi$"
    ],
    "answer": "③",
    "solution": "점 $P(x,y)$에 대하여 $\\overline{PA} : \\overline{PB} = 1 : 2$이므로 $2\\overline{PA} = \\overline{PB}$ 양변을 제곱하면 $4\\overline{PA}^2 = \\overline{PB}^2$ $4\\left((x-2)^2 + y^2\\right) = (x-8)^2 + y^2$ $4x^2 - 16x + 16 + 4y^2 = x^2 - 16x + 64 + y^2$ $3x^2 + 3y^2 = 48 \\implies x^2 + y^2 = 16$ 반지름의 길이가 $4$인 원이므로 넓이는 $\\pi \\cdot 4^2 = 16\\pi$",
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
    "difficultyReason": "거리의 비 조건에서 원의 방정식을 유도하고 넓이까지 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "아폴로니우스의 원 조건 $2\\overline{PA}=\\overline{PB}$을 제곱하여 자취의 방정식 $x^2+y^2=16$을 유도한 뒤 원의 넓이를 구한다.",
    "decisiveStep": "비례식을 $4\\{(x-2)^2+y^2\\}=(x-8)^2+y^2$으로 세워 원의 방정식으로 정리한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "중심과 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-CIRCLE_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "넓이",
            "quote": "도형의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "방정식",
            "quote": "x^2 + y^2 = 16",
            "evidenceType": "IMPLIED",
            "justification": "자취의 조건을 좌표 방정식으로 정리하여 반지름을 구한다."
          }
        ],
        "condition": [
          {
            "term": "거리",
            "quote": "거리의 비가 $1:2$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TPL_CIRCLE_EQUATION_LOCUS",
    "subUnit": "원의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "도형의 넓이·최소거리"
    ],
    "content": "좌표평면 위의 점 $P(8,6)$에서 $x$축에 내린 수선의 발을 $H$라 하고, 선분 $OH$ 위의 점 $Q$에서 선분 $OP$에 내린 수선의 발을 $I$라 하자. $\\overline{QH}=\\overline{QI}$일 때, 직선 $PQ$의 방정식이 $y=mx+n$이다. $m-n$의 값은? (단, $O$는 원점이고, $m,n$은 상수이다.) [4.4점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "②",
    "solution": "점 $H$의 좌표는 $(8,0)$이고, 선분 $OH$ 위의 점 $Q$를 $(k,0)$ ($0<k<8$)이라 하자. 직선 $OP$의 방정식은 $6x-8y=0$, 즉 $3x-4y=0$이다. 점 $Q(k,0)$에서 직선 $OP$까지의 거리 $\\overline{QI}$는 $\\overline{QI} = \\dfrac{|3k|}{\\sqrt{3^2+(-4)^2}} = \\dfrac{3k}{5}$ 또 $\\overline{QH} = 8-k$이므로 $\\overline{QH}=\\overline{QI}$에서 $8-k = \\dfrac{3k}{5} \\implies \\dfrac{8k}{5} = 8 \\implies k = 5$ 따라서 $Q(5,0)$이고, 두 점 $P(8,6), Q(5,0)$을 지나는 직선 $PQ$의 방정식은 $y = \\dfrac{6-0}{8-5}(x-5) = 2x-10$ 따라서 $m=2, n=-10$이므로 $m-n = 2-(-10) = 12$",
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
    "difficultyReason": "매개점 설정, 점과 직선 사이의 거리, 직선의 방정식 작성을 결합한 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "선분 $OH$ 위의 점 $Q(k,0)$을 잡고 직선 $OP:3x-4y=0$까지의 거리 $\\overline{QI}=\\dfrac{3k}{5}$와 $\\overline{QH}=8-k$를 같게 두어 $Q$를 구한 뒤 직선 $PQ$를 구한다.",
    "decisiveStep": "$\\overline{QI}=\\dfrac{3k}{5}=8-k$ 등식으로 $k=5$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "도형의 넓이·최소거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-DISTANCE_ANGLE에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$m-n$의 값은?"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "점 $Q(k,0)$에서 직선 $OP$까지의 거리 $\\overline{QI}$",
            "evidenceType": "IMPLIED",
            "justification": "수선의 발까지의 길이를 점과 직선 사이의 거리 공식으로 구한다."
          }
        ],
        "condition": [
          {
            "term": "거리",
            "quote": "$\\overline{QH}=\\overline{QI}$"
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동 > 평행이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "평행이동",
      "원의 이동"
    ],
    "content": "포물선 $y=x^2-2kx+k^2$을 포물선 $y=x^2+k$로 옮기는 평행이동에 의하여 원 $x^2+y^2-6x=0$을 평행이동한 원을 $C$라 하자. 점 $(-3,0)$에서 원 $C$에 그은 두 접선이 서로 수직이 되도록 하는 실수 $k$의 값은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$y=x^2-2kx+k^2 = (x-k)^2$의 꼭짓점은 $(k,0)$이고, $y=x^2+k$의 꼭짓점은 $(0,k)$이므로 이 평행이동은 $x$축의 방향으로 $-k$만큼, $y$축의 방향으로 $k$만큼 평행이동하는 것이다. 원 $x^2+y^2-6x=0$, 즉 $(x-3)^2+y^2=9$의 중심은 $(3,0)$, 반지름의 길이는 $3$이다. 평행이동한 원 $C$의 중심은 $(3-k, k)$, 반지름의 길이는 $3$이다. 점 $A(-3,0)$에서 원 $C$에 그은 두 접선이 서로 수직이려면 중심 $C'$와 점 $A$ 사이의 거리가 $3\\sqrt{2}$이어야 한다. $(3-k-(-3))^2 + k^2 = (3\\sqrt{2})^2$ $(6-k)^2 + k^2 = 18$ $2k^2 - 12k + 18 = 0 \\implies 2(k-3)^2 = 0 \\implies k = 3$",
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
    "difficultyBoundaryFlag": "B34",
    "difficultyReason": "포물선 평행이동 해석, 원의 이동, 두 접선의 수직 조건을 결합한 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "포물선의 꼭짓점 이동으로 평행이동 $(-k, k)$를 파악해 원 $C$의 중심 $(3-k,k)$를 구하고, 두 접선의 수직 조건(중심거리 $=r\\sqrt{2}$)으로 $k$를 구한다.",
    "decisiveStep": "두 접선이 수직이므로 중심 $(3-k,k)$와 $(-3,0)$ 사이의 거리 제곱이 $18$임을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "원의 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-12-TRANSLATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "실수",
            "quote": "실수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "quote": "평행이동에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "quote": "두 접선이 서로 수직"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "근의 위치와 해"
    ],
    "content": "연립부등식 $\\begin{cases} x^2+(a-5)x-5a<0 \\\\ 2x^2+(9-2a^2)x-9a^2\\ge 0 \\end{cases}$이 해를 갖지 않도록 하는 자연수 $a$의 최댓값은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "첫째 부등식: $(x+a)(x-5)<0$. $a$가 자연수이므로 $-a < 5$이고 해는 $-a < x < 5$이다. 둘째 부등식: $(2x+9)(x-a^2)\\ge 0$. $a$가 자연수이므로 $-\\dfrac{9}{2} < a^2$이고 해는 $x \\le -\\dfrac{9}{2}$ 또는 $x \\ge a^2$이다. 연립부등식이 해를 갖지 않으려면 두 범위가 겹치지 않아야 하므로 $-a \\ge -\\dfrac{9}{2}$ 이고 $5 \\le a^2$ 즉, $\\sqrt{5} \\le a \\le \\dfrac{9}{2}$이므로 자연수 $a$는 $3, 4$이다. 따라서 자연수 $a$의 최댓값은 $4$이다.",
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
    "difficultyReason": "문자 계수 이차부등식 두 개를 인수분해해 연립부등식이 해를 갖지 않을 경계 조건을 구하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "두 이차부등식을 각각 인수분해해 해의 범위를 구한 뒤, 두 해집합이 서로소가 되는 $a$의 부등식 조건을 세워 자연수 최댓값을 구한다.",
    "decisiveStep": "$-a < x < 5$와 $x \\le -\\frac{9}{2}$ 또는 $x \\ge a^2$이 겹치지 않을 조건 $-a \\ge -\\frac{9}{2},\\; 5 \\le a^2$을 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최댓값",
            "quote": "자연수 $a$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$(x+a)(x-5)<0$",
            "evidenceType": "IMPLIED",
            "justification": "두 이차식을 인수분해하여 수직선 위 해의 범위를 비교한다."
          }
        ],
        "condition": [
          {
            "term": "해",
            "quote": "해를 갖지 않도록"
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
    "category": "도형의 이동 > 이동의 합성",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "이동의 합성",
      "연속 이동"
    ],
    "content": "자연수 $m,n$에 대하여 원 $C_1:x^2+y^2+6x-4y+12=0$을 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 후 $x$축에 대칭이동한 원을 $C_2$라 하자. 원 $C_1$ 위의 점 $P$에서 $x$축에 내린 수선의 발을 $H_1$, 원 $C_2$ 위의 점 $Q$에서 $x$축에 내린 수선의 발을 $H_2$라 하자. 선분 $H_1H_2$의 길이의 최솟값이 $2$, 선분 $QH_2$의 길이의 최댓값이 $5$일 때, 선분 $PQ$의 길이의 최솟값은 $a+b\\sqrt{13}$이다. $a^2+b^2$의 값은? (단, $a,b$는 유리수이다.) [4.6점]",
    "choices": [
      "$5$",
      "$6$",
      "$8$",
      "$10$",
      "$13$"
    ],
    "answer": "③",
    "solution": "원 $C_1: (x+3)^2+(y-2)^2=1$의 중심은 $(-3,2)$, 반지름의 길이는 $1$이다. 원 $C_1$을 $x$축으로 $m$, $y$축으로 $n$만큼 평행이동한 후 $x$축에 대칭이동한 원 $C_2$의 중심은 $(-3+m, -(2+n))$, 반지름의 길이는 $1$이다. 선분 $QH_2$의 길이의 최댓값은 원 $C_2$의 중심의 $y$좌표의 절댓값에 반지름 $1$을 더한 값이므로 $(2+n)+1 = 5 \\implies n = 2$ 선분 $H_1H_2$의 길이의 최솟값은 두 원의 중심의 $x$좌표 차 $|(-3+m)-(-3)|=m$에서 두 반지름의 합 $2$를 뺀 값과 같으므로($m>2$) $m - 2 = 2 \\implies m = 4$ 따라서 원 $C_2$의 중심은 $(1, -4)$이다. 두 원의 중심 $(-3,2)$와 $(1,-4)$ 사이의 거리는 $\\sqrt{(1-(-3))^2+(-4-2)^2} = \\sqrt{16+36} = 2\\sqrt{13}$ 선분 $PQ$의 길이의 최솟값은 중심거리에서 두 반지름을 뺀 $-2+2\\sqrt{13}$이므로 $a=-2, b=2$ 따라서 $a^2+b^2 = (-2)^2+2^2 = 8$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "평행·대칭이동된 두 원과 x축 수선의 발 및 최단거리 구조 도형이 필요하다.",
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
    "difficultyReason": "연속 도형 이동, 수선의 발 거리 극값 해석, 두 원 위 점 사이의 최단 거리를 종합하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "원 $C_2$의 중심 좌표를 $(m,n)$으로 나타낸 뒤, $QH_2$ 최댓값과 $H_1H_2$ 최솟값 조건으로 $m=4, n=2$를 확정하고 두 원의 중심거리에서 반지름 합을 빼 $\\overline{PQ}$의 최솟값을 구한다.",
    "decisiveStep": "$QH_2$ 최댓값 $= n+3 = 5$와 $H_1H_2$ 최솟값 $= m-2 = 2$로 이동량 $(m,n)$을 역산한다.",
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
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a^2+b^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "quote": "평행이동한 후",
            "evidenceType": "NAMED"
          },
          {
            "term": "대칭이동",
            "quote": "$x$축에 대칭이동",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "quote": "길이의 최솟값이 $2$"
          },
          {
            "term": "최댓값",
            "quote": "길이의 최댓값이 $5$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "여러 가지 부등식 > 부등식의 활용",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "부등식의 활용",
      "계수 조건"
    ],
    "content": "함수 $f(x)=x^2-2$에 대하여 부등식 $f(x)+\\dfrac{1}{2}|f(x)-x|\\le p(x-2)+2$를 만족시키는 정수 $x$의 개수가 $6$이 되도록 하는 음수 $p$의 최댓값은? [4.8점]",
    "choices": [
      "$-2$",
      "$-\\dfrac{5}{2}$",
      "$-3$",
      "$-\\dfrac{7}{2}$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "$f(x)-x = x^2-x-2 = (x-2)(x+1)$이고, $g(x) = f(x)+\\dfrac{1}{2}|f(x)-x|$라 하자. (i) $x \\le -1$ 또는 $x \\ge 2$일 때, $g(x) = \\dfrac{3}{2}(x^2-2)-\\dfrac{1}{2}x = \\dfrac{3}{2}x^2-\\dfrac{1}{2}x-3$ (ii) $-1 < x < 2$일 때, $g(x) = \\dfrac{1}{2}(x^2-2)+\\dfrac{1}{2}x = \\dfrac{1}{2}x^2+\\dfrac{1}{2}x-1$ 우변의 직선 $h(x)=p(x-2)+2$는 정점 $(2,2)$를 지나며, $g(2)=2$이다. $p<0$이므로 $x>2$에서 $h(x)<2<g(x)$가 되어 정수해는 $x \\le 2$에서만 나타난다. 정수별 $g(x)$의 값은 $g(2)=2,; g(1)=0,; g(0)=-1,; g(-1)=-1,; g(-2)=4,; g(-3)=12,; g(-4)=23$이다. $p<0$일 때 $x=-1,0,1,2$는 항상 $g(x)\\le 2 \\le h(x)$로 해가 되므로, 또 $x\\le -1$에서 $g(x)-2=(x-2)\\dfrac{3x+5}{2}$이므로 $g(x)\\le h(x)$는 $p\\le\\dfrac{3x+5}{2}$와 같다. 이 상한은 $x$가 작을수록 작아진다. 따라서 정수해가 $6$개가 되려면 $x=-3, -2$는 만족하고 $x=-4$는 만족하지 않아야 한다. $g(-3)=12 \\le h(-3) = -5p+2 \\implies -5p \\ge 10 \\implies p \\le -2$ $g(-4)=23 > h(-4) = -6p+2 \\implies p > -\\dfrac{7}{2}$ 따라서 $-\\dfrac{7}{2} < p \\le -2$이므로 음수 $p$의 최댓값은 $-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부등식의 활용 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 이차함수와 정점을 지나는 직선의 위치 관계를 정수 격자점에서 판정하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "절댓값 안의 식 $f(x)-x=(x-2)(x+1)$의 부호로 구간별 함수 $g(x)$를 구하고, 정점 $(2,2)$를 지나는 직선 $h(x)$와의 교차 관계로 정수해 $6$개가 되는 $p$의 범위를 구한다.",
    "decisiveStep": "정점 $(2,2)$를 지나는 직선 아래에 정수 $x=-3,-2,-1,0,1,2$가 포함될 조건 $12 \\le -5p+2$를 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "부등식의 활용",
      "l4": "계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-INEQUALITY_APPLICATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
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
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최댓값",
            "quote": "음수 $p$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "quote": "|f(x)-x|",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 안의 이차식 부호에 따라 구간을 나누어 함수식을 구한다."
          }
        ],
        "condition": [
          {
            "term": "개수",
            "quote": "정수 $x$의 개수가 $6$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
    "rpmPrimaryRecordId": "H1-RPM-046",
    "subUnit": "부등식의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "<단답형 1> $x$에 대한 이차방정식 $x^2+2ax+3a-4=0$의 한 근은 절댓값이 $1$보다 크고 다른 한 근은 절댓값이 $1$보다 작을 때, 모든 정수 $a$의 합을 구하시오. [4.0점]",
    "choices": [],
    "answer": "$3$",
    "solution": "$g(x)=x^2+2ax+3a-4$라 하면 아래로 볼록한 포물선이므로 한 근은 $-1$과 $1$ 사이에, 다른 한 근은 그 바깥쪽에 존재할 조건은 $g(-1)g(1) < 0$이다. $g(-1) = 1 - 2a + 3a - 4 = a - 3$ $g(1) = 1 + 2a + 3a - 4 = 5a - 3$ $(a-3)(5a-3) < 0 \\implies \\dfrac{3}{5} < a < 3$ 이를 만족시키는 정수 $a$는 $1, 2$이므로 합은 $1+2 = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "그래프와 근 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 $1$ 기준 근의 위치를 $g(-1)g(1)<0$으로 변환해 부등식을 푸는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "이차함수 $g(x)=x^2+2ax+3a-4$의 그래프를 이용하여 한 근만 $(-1,1)$에 있을 조건 $g(-1)g(1)<0$을 풀어 정수 $a$를 구한다.",
    "decisiveStep": "근의 분리 조건을 $g(-1)g(1)<0$으로 환원하여 이차부등식을 푼다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-05-EQUATION_FUNCTION_RELATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_INEQUALITY_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "모든 정수 $a$의 합을 구하시오."
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "quote": "$g(x)=x^2+2ax+3a-4$",
            "evidenceType": "IMPLIED",
            "justification": "이차함수의 함숫값 부호 곱 $g(-1)g(1)<0$을 이용한다."
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "quote": "절댓값이 $1$보다 크고"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "거리 공식"
    ],
    "content": "<단답형 2> 세 직선 $y-1=0$, $3x-4y+4=0$, $4x+3y-22=0$으로 둘러싸인 삼각형의 내심의 좌표를 구하시오. [5.0점]",
    "choices": [],
    "answer": "$\\left(\\dfrac{57}{20},\\dfrac{39}{20}\\right)$",
    "solution": "세 직선의 교점은 $A(0,1)$, $B\\left(\\dfrac{19}{4}, 1\\right)$, $C\\left(\\dfrac{76}{25},\\dfrac{82}{25}\\right)$이다. 내심 $I(a,b)$는 삼각형 내부에 있으므로 $b-1>0$, $3a-4b+4>0$, $4a+3b-22<0$이다. 세 직선까지의 거리가 같으므로 $b-1 = \\dfrac{3a-4b+4}{5} = \\dfrac{-(4a+3b-22)}{5}$ 첫째 등식: $5b-5 = 3a-4b+4 \\implies a = 3b-3$ 둘째 등식: $5b-5 = -4a-3b+22 \\implies 4a+8b = 27$ $a=3b-3$을 대입하면 $4(3b-3)+8b=27 \\implies 20b=39 \\implies b=\\dfrac{39}{20}$ $a = 3\\cdot\\dfrac{39}{20}-3 = \\dfrac{57}{20}$ 따라서 내심의 좌표는 $\\left(\\dfrac{57}{20}, \\dfrac{39}{20}\\right)$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 직선 y-1=0, 3x-4y+4=0, 4x+3y-22=0으로 둘러싸인 삼각형과 내심 도형이 필요하다.",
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
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 내부 부호 판정과 세 직선 등거리 연립방정식을 풀어야 하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "삼각형 내부에서 세 직선의 부호를 판정한 뒤, 내심 $(a,b)$에서 세 직선까지의 거리가 같다는 연립일차방정식을 푼다.",
    "decisiveStep": "삼각형 내부 영역의 부호 조건으로 절댓값을 벗겨 $a=3b-3,\\; 4a+8b=27$을 연립한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-DISTANCE_ANGLE에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "좌표",
            "quote": "내심의 좌표를 구하시오."
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "세 직선까지의 거리가 같으므로",
            "evidenceType": "IMPLIED",
            "justification": "내심에서 세 변까지의 거리가 같음을 거리 공식으로 세운다."
          }
        ],
        "condition": []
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "거리 공식"
    ],
    "content": "<서술형 1> 두 직선 $l:3x+4y+5=0$, $m:4x+3y-2=0$이 있다. (1) 두 직선 $l,m$이 이루는 각을 이등분하고, $x$절편이 양수인 직선 $n$의 방정식을 구하시오. [4점] (2) 직선 $n$ 위에 있고 $x$좌표가 음수인 점을 중심으로 하며, 직선 $l$ 및 직선 $m$에 접하고 반지름이 $7$인 원의 방정식을 구하시오. [6점]",
    "choices": [],
    "answer": "(1) $x-y-7=0$ (또는 $y=x-7$) / (2) $\\left(x+\\dfrac{12}{7}\\right)^2+\\left(y+\\dfrac{61}{7}\\right)^2=49$",
    "solution": "(1) 각의 이등분선 위의 점 $(x,y)$는 두 직선 $l, m$까지의 거리가 같으므로 $\\dfrac{|3x+4y+5|}{5} = \\dfrac{|4x+3y-2|}{5}$ (i) $3x+4y+5 = 4x+3y-2 \\implies x-y-7=0$ ($x$절편: $7>0$) (ii) $3x+4y+5 = -(4x+3y-2) \\implies 7x+7y+3=0$ ($x$절편: $-\\dfrac{3}{7}<0$) 따라서 구하는 직선 $n$의 방정식은 $x-y-7=0$이다. (2) 원의 중심을 $(a, a-7)$ ($a<0$)이라 하면 직선 $l$까지의 거리가 반지름 $7$이므로 $\\dfrac{|3a+4(a-7)+5|}{5} = 7 \\implies |7a-23| = 35$ $7a-23 = 35 \\implies a=\\dfrac{58}{7}$ ($a<0$에 모순) $7a-23 = -35 \\implies a=-\\dfrac{12}{7}$ 중심의 $y$좌표는 $-\\dfrac{12}{7}-7 = -\\dfrac{61}{7}$이므로 구하는 원의 방정식은 $\\left(x+\\dfrac{12}{7}\\right)^2+\\left(y+\\dfrac{61}{7}\\right)^2=49$",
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
    "difficultyReason": "각의 이등분선 도출과 직선 위 중심을 갖는 접원의 방정식 작성을 단계적으로 수행하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "(1) 각의 이등분선 자취식에서 $x$절편이 양수인 직선 $n$을 고르고, (2) 직선 $n$ 위의 점 $(a, a-7)$과 직선 $l$ 사이의 거리가 $7$인 $a<0$을 구해 원의 방정식을 세운다.",
    "decisiveStep": "$|3x+4y+5|=|4x+3y-2|$에서 $x-y-7=0$을 선택하고 $|7a-23|=35$에서 음수 해 $a=-\\frac{12}{7}$을 택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-DISTANCE_ANGLE에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "방정식",
            "quote": "직선 $n$의 방정식을 구하시오."
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "두 직선 $l, m$까지의 거리가 같으므로",
            "evidenceType": "IMPLIED",
            "justification": "각의 이등분선과 접선 조건 모두 점과 직선 사이의 거리 공식을 이용한다."
          }
        ],
        "condition": [
          {
            "term": "이등분선",
            "quote": "각을 이등분"
          },
          {
            "term": "접선",
            "quote": "직선 $l$ 및 직선 $m$에 접하고"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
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
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선",
      "기울기가 주어진 접선"
    ],
    "content": "<서술형 2> 직선 $l:x-2y+9=0$과 반지름의 길이가 같은 두 원 $C_1$, $C_2$가 다음 조건을 만족시킨다. (가) 원 $C_1$의 중심은 제2사분면 위의 직선 $l$ 위에 있다. (나) 원 $C_1$은 $x$축과 $y$축에 동시에 접한다. (다) 원 $C_2$는 직선 $l$과 $x$축에 동시에 접한다. 원 $C_2$의 중심의 $x$좌표의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값을 구하시오. [10점]",
    "choices": [],
    "answer": "$-18$",
    "solution": "조건 (가), (나)에 의해 원 $C_1$의 반지름의 길이를 $r$ ($r>0$)이라 하면 제2사분면에서 $x$축과 $y$축에 동시에 접하므로 중심은 $(-r, r)$이다. 중심이 직선 $l: x-2y+9=0$ 위에 있으므로 $-r - 2r + 9 = 0 \\implies r = 3$ 조건 (다)에 의해 원 $C_2$의 반지름도 $3$이고 $x$축에 접하므로 중심을 $(a, b)$라 하면 $|b|=3$, 즉 $b=3$ 또는 $b=-3$이다. 원 $C_2$가 직선 $l$에도 접하므로 $\\dfrac{|a-2b+9|}{\\sqrt{1^2+(-2)^2}} = 3 \\implies |a-2b+9| = 3\\sqrt{5}$ (i) $b=3$일 때, $|a+3|=3\\sqrt{5} \\implies a = -3 \\pm 3\\sqrt{5}$ (ii) $b=-3$일 때, $|a+15|=3\\sqrt{5} \\implies a = -15 \\pm 3\\sqrt{5}$ 따라서 최댓값 $M = -3+3\\sqrt{5}$, 최솟값 $m = -15-3\\sqrt{5}$이므로 $M+m = (-3+3\\sqrt{5})+(-15-3\\sqrt{5}) = -18$",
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
    "difficultyReason": "좌표축 동시접원의 중심 설정, $x$축 접원의 $y$좌표 부호 분기($b=\\pm 3$), 직선 접선 조건을 모두 다루는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "제2사분면 축 동시접원 $C_1(-r,r)$이 직선 $l$ 위임을 이용해 반지름 $r=3$을 구하고, $x$축과 직선 $l$에 동시 접하는 $C_2$의 중심 $(a, \\pm 3)$을 모두 구해 $M+m$을 계산한다.",
    "decisiveStep": "$C_1$ 중심 $(-r,r)$로 $r=3$을 구한 뒤, $b=\\pm 3$ 두 경우에 대해 $|a-2b+9|=3\\sqrt{5}$를 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "기울기가 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-TANGENT에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$M+m$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "$\\dfrac{|a-2b+9|}{\\sqrt{1^2+(-2)^2}} = 3",
            "evidenceType": "IMPLIED",
            "justification": "원 $C_2$가 직선 $l$에 접하므로 중심과 직선 사이의 거리가 반지름과 같음을 이용한다."
          }
        ],
        "condition": [
          {
            "term": "접선",
            "quote": "$x$축과 $y$축에 동시에 접한다"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_MULTI_LINE_TANGENT",
    "subUnit": "원의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  }
];
