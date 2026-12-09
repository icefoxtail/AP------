window.examTitle = "22_팔마고_1학기_기말_고1_유사";

window.examDisplayTitle = "22_팔마고_1학기_기말_고1_유사";

window.examMeta = {
  "stem": "22_팔마고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/22_팔마고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-22"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "해의 범위"
    ],
    "content": "연립부등식 $x-4\\le -x+4\\le 3x-4$의 해가 $a\\le x\\le b$일 때, $a+b$의 값은? [3.7]",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "주어진 연립부등식은 $\\begin{cases} x-4\\le -x+4 \\\\ -x+4\\le 3x-4 \\end{cases}$ 첫째 부등식: $2x\\le 8 \\implies x\\le 4$ 둘째 부등식: $8\\le 4x \\implies x\\ge 2$ 따라서 해는 $2\\le x\\le 4$이므로 $a=2,; b=4$이고 $a+b = 2+4 = 6$이다.",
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
    "difficultyReason": "기본 연립일차부등식을 두 부등식으로 나누어 푸는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "$A\\le B\\le C$ 꼴의 연립부등식을 $A\\le B$와 $B\\le C$ 두 일차부등식으로 분리해 공통 범위를 구한다.",
    "decisiveStep": "$x-4\\le -x+4$와 $-x+4\\le 3x-4$를 각각 풀어 연립한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "연쇄부등식 양쪽에서 선형 해구간을 교집합한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q01",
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
            "term": "연립일차부등식",
            "quote": "주어진 연립부등식은",
            "evidenceType": "IMPLIED",
            "justification": "A<=B<=C 꼴을 두 일차부등식의 연립으로 풀어낸다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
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
    "courseKey": "H15-SA",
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
    "content": "두 점 $A(-2,4)$, $B(5,3)$에서 같은 거리에 있는 $x$축 위의 점 $P$의 좌표는? [3.7]",
    "choices": [
      "$(1,0)$",
      "$(2,0)$",
      "$(3,0)$",
      "$(4,0)$",
      "$(5,0)$"
    ],
    "answer": "①",
    "solution": "$x$축 위의 점 $P$의 좌표를 $(a,0)$이라 하면 $\\overline{PA}=\\overline{PB}$에서 $\\overline{PA}^2=\\overline{PB}^2$이므로 $(a+2)^2+(0-4)^2 = (a-5)^2+(0-3)^2$ $a^2+4a+20 = a^2-10a+34 \\implies 14a = 14 \\implies a = 1$ 따라서 점 $P$의 좌표는 $(1,0)$이다.",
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
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "축 위 점 설정과 거리 제곱 등식을 세워 일차방정식을 푸는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "$x$축 위의 점 $P(a,0)$을 잡고 두 점까지의 거리 제곱 등식 $\\overline{PA}^2=\\overline{PB}^2$을 푼다.",
    "decisiveStep": "$(a+2)^2+16=(a-5)^2+9$를 전개하여 $a^2$을 소거한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_EQUIDISTANT",
      "templateKey": "TPL_EQUIDISTANT_AXIS",
      "why": "x축 위 점이 두 좌표점과 같은 거리에 있다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "좌표",
            "quote": "점 $P$의 좌표는?"
          }
        ],
        "method": [
          {
            "term": "등거리",
            "quote": "$\\overline{PA}=\\overline{PB}$",
            "evidenceType": "IMPLIED",
            "justification": "두 점까지의 거리가 같음을 거리 제곱 등식으로 세운다."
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
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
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
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 무게중심",
      "좌표로 무게중심"
    ],
    "content": "세 점 $A(7,-5)$, $B(1,2)$, $C(4,6)$을 꼭짓점으로 하는 삼각형 $ABC$의 세 변 $AB$, $BC$, $CA$를 $1:3$으로 내분하는 점을 각각 $D,E,F$라 할 때, 삼각형 $DEF$의 무게중심의 좌표는? [4.0]",
    "choices": [
      "$(1,4)$",
      "$(3,1)$",
      "$(4,-1)$",
      "$(4,1)$",
      "$(5,1)$"
    ],
    "answer": "④",
    "solution": "세 변을 모두 같은 비 $1:3$으로 내분한 세 점 $D,E,F$로 이루어진 삼각형 $DEF$의 무게중심은 삼각형 $ABC$의 무게중심과 같다. 따라서 구하는 무게중심의 좌표는 $\\left(\\dfrac{7+1+4}{3},; \\dfrac{-5+2+6}{3}\\right) = (4, 1)$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "필요한 조건은 발문에 모두 밝혀져 있다. 구하는 점이나 극값·접선 관계는 P에서 노출하지 않는다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "path": "archive/tools/geometry-equation/production/plans/22_팔마고_1학기_기말_고1_유사/q03-solution.plan.json",
      "capability": "construction-spike-v1",
      "reason": "내분점 삼각형과 공통 무게중심"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동일 비율 내분점 삼각형의 무게중심 불변 성질을 적용하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "세 변을 동일한 비율 $1:3$으로 내분한 삼각형 $DEF$의 무게중심이 $\\triangle ABC$의 무게중심과 같음을 이용해 좌표를 구한다.",
    "decisiveStep": "삼각형 $DEF$와 $ABC$의 무게중심 일치 성질을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표로 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_CENTROID",
      "templateKey": "TPL_CENTROID_APPLICATION",
      "why": "세 내분비가 같을 때 내분점 삼각형의 무게중심 불변을 사용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "좌표",
            "quote": "무게중심의 좌표는?"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "quote": "삼각형 $ABC$의 무게중심과 같다",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "내분",
            "quote": "$1:3$으로 내분하는 점"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "solutionImage": "assets/images/22_팔마고_1학기_기말_고1_유사/q03-solution.svg",
    "solutionImageAlt": "세 변을 같은 방향으로 1:3 내분한 D, E, F의 삼각형과 바깥 삼각형이 무게중심 G를 공유한다."
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "두 점 $(1,2)$, $(-3,a)$를 지나는 직선이 직선 $2x+ay=3$과 수직일 때, 상수 $a$의 값은? [3.7]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$",
      "$2$"
    ],
    "answer": "②",
    "solution": "두 점 $(1,2),; (-3,a)$를 지나는 직선의 기울기는 $\\dfrac{a-2}{-3-1} = \\dfrac{a-2}{-4}$이다. 직선 $2x+ay=3$의 기울기는 $-\\dfrac{2}{a}$ ($a\\ne 0$)이고 두 직선이 수직이므로 $\\dfrac{a-2}{-4} \\cdot \\left(-\\dfrac{2}{a}\\right) = -1 \\implies \\dfrac{a-2}{2a} = -1 \\implies a-2 = -2a \\implies 3a = 2 \\implies a = \\dfrac{2}{3}$",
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
    "difficultyReason": "두 직선의 기울기를 각각 구해 수직 조건(곱 $=-1$)을 푸는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "두 점을 지나는 직선의 기울기와 직선 $2x+ay=3$의 기울기 $-\\dfrac{2}{a}$의 곱이 $-1$임을 세워 $a$를 구한다.",
    "decisiveStep": "두 기울기의 곱 $\\dfrac{a-2}{2a}=-1$을 일차방정식으로 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "한 직선의 좌표·다른 직선의 식에서 수직 조건의 매개변수를 정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "quote": "직선의 기울기는",
            "evidenceType": "IMPLIED",
            "justification": "두 직선의 기울기 곱이 -1인 수직 조건을 이용한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 위치 관계",
      "평행"
    ],
    "content": "두 직선 $(1-m)x+4y-5=0$, $3x-my+5=0$이 서로 평행할 때, 상수 $m$의 값은? [3.8]",
    "choices": [
      "$4$",
      "$1$",
      "$-1$",
      "$-2$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "두 직선이 서로 평행하므로 $\\dfrac{1-m}{3} = \\dfrac{4}{-m} \\ne \\dfrac{-5}{5}$ $\\dfrac{1-m}{3} = \\dfrac{4}{-m}$에서 $-m(1-m) = 12 \\implies m^2-m-12 = (m-4)(m+3) = 0$ $m=4$일 때 $\\dfrac{1-4}{3}=-1=\\dfrac{-5}{5}$이므로 두 직선이 일치한다. $m=-3$일 때 $\\dfrac{4}{3}=\\dfrac{4}{3}\\ne -1$이므로 두 직선이 평행하다. 따라서 $m=-3$이다.",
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
    "difficultyReason": "일반형 직선의 평행 조건을 풀고 일치하는 해를 제외해야 하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "일반형 두 직선의 평행 조건 $\\dfrac{1-m}{3}=\\dfrac{4}{-m}\\ne\\dfrac{-5}{5}$을 풀어 일치하는 $m=4$를 제외한다.",
    "decisiveStep": "$m=4, -3$ 중 상수항 비까지 같아 일치하는 $m=4$를 탈락시킨다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "평행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PARALLEL_PARAMETER",
      "why": "평행 조건의 계수비를 비교하되 일치를 제외한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "상수 $m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수",
            "quote": "$\\dfrac{1-m}{3} = \\dfrac{4}{-m} \\ne \\dfrac{-5}{5}$",
            "evidenceType": "IMPLIED",
            "justification": "일반형 직선의 계수 비로 평행과 일치를 구분한다."
          }
        ],
        "condition": [
          {
            "term": "평행",
            "quote": "서로 평행할 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "원 $x^2+y^2-4x+6y-3=0$의 중심의 좌표를 $(a,b)$, 반지름의 길이를 $r$이라 할 때, $a+b+r$의 값은? [3.8]",
    "choices": [
      "$3$",
      "$2$",
      "$1$",
      "$0$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "$x^2+y^2-4x+6y-3 = (x-2)^2+(y+3)^2 - 4 - 9 - 3 = 0$ $(x-2)^2+(y+3)^2 = 16 = 4^2$ 따라서 $a=2,; b=-3,; r=4$이므로 $a+b+r = 2+(-3)+4 = 3$이다.",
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
    "difficultyReason": "원의 일반형을 표준형으로 고쳐 중심과 반지름을 바로 구하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "일반형 원의 방정식을 표준형 $(x-2)^2+(y+3)^2=16$으로 변형해 중심과 반지름을 구한다.",
    "decisiveStep": "완전제곱식으로 정리해 $a=2, b=-3, r=4$를 읽는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "중심과 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_EQUATION",
      "templateKey": "TPL_CIRCLE_EQUATION_STANDARD",
      "why": "완전제곱으로 표준형과 중심·반지름을 판독한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a+b+r$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "(x-2)^2+(y+3)^2 = 16",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식으로 묶어 중심과 반지름을 찾는다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "두 점 $A(-4,-3)$, $B(8,13)$을 지름의 양 끝점으로 하는 원의 넓이는? [3.8]",
    "choices": [
      "$25\\pi$",
      "$50\\pi$",
      "$100\\pi$",
      "$144\\pi$",
      "$400\\pi$"
    ],
    "answer": "③",
    "solution": "원의 지름의 길이는 $\\overline{AB} = \\sqrt{(8-(-4))^2+(13-(-3))^2} = \\sqrt{12^2+16^2} = 20$ 따라서 반지름의 길이는 $10$이므로 원의 넓이는 $\\pi\\cdot 10^2 = 100\\pi$이다.",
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
    "difficultyReason": "두 점 사이의 거리로 지름을 구한 뒤 반지름과 넓이를 계산하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "지름의 양 끝점 사이의 거리 $\\overline{AB}=20$으로 반지름 $10$을 구해 원의 넓이를 계산한다.",
    "decisiveStep": "지름 $\\overline{AB}=20$을 반으로 나누어 반지름 $10$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "중심과 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_EQUATION",
      "templateKey": "TM_CIRCLE_DIAMETER_ENDPOINTS",
      "why": "지름의 두 끝점으로 반지름을 결정한다."
    },
    "crossConceptKeys": [
      "H15-SA-09"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "넓이",
            "quote": "원의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "quote": "\\overline{AB} = \\sqrt{(8-(-4))^2+(13-(-3))^2}",
            "evidenceType": "IMPLIED",
            "justification": "두 끝점 사이의 거리로 지름을 구해 반지름을 얻는다."
          }
        ],
        "condition": [
          {
            "term": "지름",
            "quote": "지름의 양 끝점"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차·사차방정식",
      "인수분해형"
    ],
    "content": "삼차방정식 $2x^3+3x^2-5x+4=0$의 세 근을 $\\alpha,\\beta,\\gamma$라 할 때, $(2-\\alpha)(2-\\beta)(2-\\gamma)$의 값은? [4.1]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$22$"
    ],
    "answer": "②",
    "solution": "인수정리에 의하여 $2x^3+3x^2-5x+4 = 2(x-\\alpha)(x-\\beta)(x-\\gamma)$이다. 양변에 $x=2$를 대입하면 $2(2)^3+3(2)^2-5(2)+4 = 2(2-\\alpha)(2-\\beta)(2-\\gamma)$ $16+12-10+4 = 22 = 2(2-\\alpha)(2-\\beta)(2-\\gamma)$ 따라서 $(2-\\alpha)(2-\\beta)(2-\\gamma) = 11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차·사차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 인수분해 항등식에 수치대입($x=2$)을 적용하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "삼차다항식의 인수분해 항등식 $2x^3+3x^2-5x+4=2(x-\\alpha)(x-\\beta)(x-\\gamma)$에 $x=2$를 대입해 식의 값을 구한다.",
    "decisiveStep": "최고차항 계수 $2$를 빠뜨리지 않고 양변에 $x=2$를 대입한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-07-HIGHER_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$(2-\\alpha)(2-\\beta)(2-\\gamma)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "quote": "인수정리에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "두 연립방정식 $\\begin{cases} x^2+ay=-2 \\\\ x+y=4 \\end{cases}$, $\\begin{cases} 2x+y^2=8 \\\\ bx^2+y=18 \\end{cases}$이 공통인 실수해를 가질 때, 정수 $a,b$에 대하여 $a+b$의 값은? [4.3]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "공통해는 네 식을 모두 만족시키므로 미지수 $a,b$가 없는 두 식 $x+y=4,; 2x+y^2=8$을 연립한다. $y=4-x$를 $2x+y^2=8$에 대입하면 $2x+(4-x)^2=8 \\implies x^2-6x+8 = (x-2)(x-4)=0$ 따라서 $(x,y)=(2,2)$ 또는 $(4,0)$이다. (i) $(4,0)$을 $x^2+ay=-2$에 대입하면 $16=-2$ (모순) (ii) $(2,2)$를 대입하면 $4+2a=-2 \\implies a=-3$, $; 4b+2=18 \\implies b=4$ 따라서 $a+b = -3+4 = 1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 연립방정식의 공통해를 계수가 확정된 식들로부터 먼저 구하고 모순되는 해를 거르는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "상수 계수로만 이루어진 두 식 $x+y=4,\\; 2x+y^2=8$을 먼저 연립해 공통해 $(2,2)$를 구한 뒤 나머지 두 식에 대입해 $a,b$를 찾는다.",
    "decisiveStep": "미지 계수 $a,b$가 없는 두 식을 먼저 연립해 $(2,2)$와 $(4,0)$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
      "why": "두 연립식의 공통해를 찾기 위해 대입 분기와 모순을 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q09",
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
            "term": "대입",
            "quote": "$y=4-x$를 $2x+y^2=8$에 대입",
            "evidenceType": "IMPLIED",
            "justification": "일차식을 이차식에 대입해 공통해를 먼저 구한다."
          }
        ],
        "condition": [
          {
            "term": "해",
            "quote": "공통인 실수해를 가질 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "해의 범위"
    ],
    "content": "부등식 $|ax-5|\\le b$의 해가 $-2\\le x\\le 7$일 때, 상수 $a,b$에 대하여 $a+b$의 값은? (단, $b>0$) [4.1]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "$|ax-5|\\le b \\iff -b\\le ax-5\\le b \\iff 5-b \\le ax \\le 5+b$ (i) $a>0$일 때: $\\dfrac{5-b}{a} \\le x \\le \\dfrac{5+b}{a}$이므로 $\\dfrac{5-b}{a}=-2,; \\dfrac{5+b}{a}=7$ 두 식을 더하면 $\\dfrac{10}{a}=5 \\implies a=2$, 대입하면 $5+b=14 \\implies b=9$ (ii) $a<0$일 때: $\\dfrac{5+b}{a} \\le x \\le \\dfrac{5-b}{a}$이므로 두 식을 더하면 $\\dfrac{10}{a}=5 \\implies a=2$ ($a<0$에 모순) 따라서 $a=2,; b=9$이므로 $a+b = 2+9 = 11$이다.",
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
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "문자 계수 절댓값 부등식의 해로부터 계수의 부호를 판별해 미지수를 역산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "절댓값 부등식을 $5-b\\le ax\\le 5+b$로 정리한 뒤 $a>0$과 $a<0$으로 나누어 해의 양 끝점을 비교한다.",
    "decisiveStep": "$a$의 부호 두 경우 모두 $\\dfrac{10}{a}=5$가 되어 $a=2$만 가능함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "절댓값을 연쇄 일차부등식으로 풀어 두 끝점을 대조한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q10",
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
            "term": "절댓값",
            "quote": "-b\\le ax-5\\le b",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 부등식을 연립부등식으로 변형해 양 끝값을 비교한다."
          }
        ],
        "condition": [
          {
            "term": "해",
            "quote": "해가 $-2\\le x\\le 7$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "어느 편의점에서 도시락의 가격을 작년보다 $x\\%$ 인상하였다. 이로 인해 판매량이 $\\dfrac{1}{2}x\\%$ 감소하였지만 매출이 작년 대비 $12\\%$ 이상 증가하였다. $x$의 값의 범위가 $a\\le x\\le b$일 때, $a+b$의 값은? [4.3]",
    "choices": [
      "$60$",
      "$70$",
      "$80$",
      "$90$",
      "$100$"
    ],
    "answer": "⑤",
    "solution": "작년의 가격을 $P$, 판매량을 $Q$라 하면 올해 매출은 $P\\left(1+\\dfrac{x}{100}\\right)\\cdot Q\\left(1-\\dfrac{x}{200}\\right)$이므로 $\\left(1+\\dfrac{x}{100}\\right)\\left(1-\\dfrac{x}{200}\\right) \\ge 1+\\dfrac{12}{100}$ 양변에 $20000$을 곱하면 $(100+x)(200-x) \\ge 22400$ $20000+100x-x^2 \\ge 22400 \\implies x^2-100x+2400 \\le 0 \\implies (x-40)(x-60) \\le 0$ 따라서 $40\\le x\\le 60$이므로 $a+b = 40+60 = 100$이다.",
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
    "difficultyReason": "비율 증감 문장제를 이차부등식으로 모델링해 인수분해로 해를 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "가격 인상률과 판매량 감소율을 곱한 매출 부등식 $\\left(1+\\dfrac{x}{100}\\right)\\left(1-\\dfrac{x}{200}\\right)\\ge 1.12$를 세워 이차부등식으로 푼다.",
    "decisiveStep": "양변에 $20000$을 곱해 정수 계수 이차부등식 $(x-40)(x-60)\\le 0$으로 정리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "매출 조건 이차식을 인수분해해 부호 구간을 읽는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q11",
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
            "term": "인수분해",
            "quote": "(x-40)(x-60) \\le 0",
            "evidenceType": "IMPLIED",
            "justification": "매출 조건에서 얻은 이차부등식을 인수분해하여 범위를 구한다."
          }
        ],
        "condition": [
          {
            "term": "비율",
            "quote": "$12\\%$ 이상 증가"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "연립부등식 $\\begin{cases} x^2-5x+4>0 \\\\ x^2-(a+3)x+3a<0 \\end{cases}$을 만족시키는 정수 $x$가 오직 한 개뿐일 때, 상수 $a$의 최댓값은? [4.1]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "첫째 부등식: $(x-1)(x-4)>0 \\implies x<1$ 또는 $x>4$ 둘째 부등식: $(x-3)(x-a)<0$ 연립부등식을 만족시키는 정수 $x$가 오직 한 개뿐이면서 $a$가 최대가 되려면 $a>4$이고 $3<x<a$와 $x>4$의 공통부분 $4<x<a$에 속하는 정수가 $5$ 하나뿐이어야 한다. 따라서 $5 < a \\le 6$이므로 상수 $a$의 최댓값은 $6$이다.",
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
    "difficultyBoundaryFlag": "B34",
    "difficultyReason": "연립이차부등식의 유일 정수해 조건에서 상한의 등호 포함 여부를 판별하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 이차부등식을 인수분해해 $4<x<a$에 정수 $5$만 포함되는 조건 $5<a\\le 6$에서 $a$의 최댓값을 구한다.",
    "decisiveStep": "공통 범위 $4<x<a$에 정수 $5$만 들어가도록 $5<a\\le 6$을 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "두 인수분해 해구간을 교차시키고 정수 하나만 남는 끝을 제한한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최댓값",
            "quote": "상수 $a$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$(x-1)(x-4)>0",
            "evidenceType": "IMPLIED",
            "justification": "두 이차식을 인수분해해 수직선 위 공통 정수해를 찾는다."
          }
        ],
        "condition": [
          {
            "term": "해",
            "quote": "정수 $x$가 오직 한 개뿐"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "세 직선 $x-3y+4=0$, $3x+2y-5=0$, $ax+y-2=0$으로 둘러싸인 삼각형이 직각삼각형일 때, 모든 상수 $a$의 값의 곱은? [4.2]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$2$",
      "$3$"
    ],
    "answer": "②",
    "solution": "두 직선 $x-3y+4=0$과 $3x+2y-5=0$은 $1\\cdot 3 + (-3)\\cdot 2 = -3 \\ne 0$이므로 수직이 아니다. 따라서 직선 $ax+y-2=0$이 나머지 두 직선 중 하나와 수직이어야 한다. (i) $x-3y+4=0$과 수직일 때: $1\\cdot a + (-3)\\cdot 1 = 0 \\implies a = 3$ (ii) $3x+2y-5=0$과 수직일 때: $3\\cdot a + 2\\cdot 1 = 0 \\implies a = -\\dfrac{2}{3}$ (두 경우 모두 세 직선이 한 점에서 만나지 않으므로 삼각형을 이룬다.) 따라서 모든 상수 $a$의 값의 곱은 $3 \\times \\left(-\\dfrac{2}{3}\\right) = -2$이다.",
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
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "세 직선이 직각삼각형을 이룰 조건을 두 쌍의 수직 조건으로 나누어 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "고정된 두 직선이 수직이 아님을 확인한 뒤, $ax+y-2=0$이 각각과 수직일 조건 $a_1a_2+b_1b_2=0$을 풀어 $a$의 곱을 구한다.",
    "decisiveStep": "두 수직 조건 $a-3=0,\\; 3a+2=0$을 각각 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "세 직선 중 가능한 수직 쌍 두 가지를 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "곱",
            "quote": "모든 상수 $a$의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "계수",
            "quote": "$1\\cdot a + (-3)\\cdot 1 = 0",
            "evidenceType": "IMPLIED",
            "justification": "일반형 직선의 수직 조건 $a_1a_2+b_1b_2=0$을 적용한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "원점과 직선 $(k+3)x+(k+4)y-3=0$ 사이의 거리를 $f(k)$라 할 때, $f(k)$의 최댓값은? (단, $k$는 실수이다.) [4.6]",
    "choices": [
      "$\\sqrt{2}$",
      "$\\dfrac{3\\sqrt{2}}{2}$",
      "$2\\sqrt{2}$",
      "$3\\sqrt{2}$",
      "$4\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "직선의 방정식은 $k(x+y)+(3x+4y-3)=0$이다.\n$x+y=0$과 $3x+4y-3=0$을 연립하면 $P=(-3,3)$이다.\n모든 직선이 $P$를 지나므로 원점에서 각 직선까지의 수선 거리는 $OP$ 이하이다.\n따라서 $f(k)\\le OP=\\sqrt{(-3)^2+3^2}=3\\sqrt2$이다.\n이 상한을 실제로 얻는 $k$를 확인한다.\n$k=-7/2$를 대입하면 $-x/2+y/2-3=0$, 즉 $y=x+6$이다.\n이 직선에서 원점까지의 거리는 $6/\\sqrt2=3\\sqrt2$이다.\n따라서 $k=-7/2$에서 상한을 달성하므로 최댓값은 $3\\sqrt2$이다.",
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
    "difficultyReason": "매개변수 직선의 정점을 구하고 원점과 정점 사이의 거리가 최댓값임을 이용하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "직선을 $k$에 대한 항등식으로 묶어 정점 $P(-3,3)$을 찾고, 원점에서의 최대 거리가 $\\overline{OP}=3\\sqrt{2}$임을 이용한다.",
    "decisiveStep": "정점 $P(-3,3)$을 구해 거리 최댓값이 $\\overline{OP}$임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "도형의 넓이·최소거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_DISTANCE_EXTREMUM",
      "templateKey": "TPL_DISTANCE_EXTREMUM_SINGLE_POINT",
      "why": "고정점을 지나는 직선과 원점의 거리 최댓값을 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최댓값",
            "quote": "$f(k)$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "quote": "$k(x+y) + (3x+4y-3) = 0$",
            "evidenceType": "IMPLIED",
            "justification": "$k$에 관한 항등식으로 직선이 항상 지나는 정점을 구한다."
          }
        ],
        "condition": [
          {
            "term": "거리",
            "quote": "사이의 거리를 $f(k)$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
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
    "courseKey": "H15-SA",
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
    "content": "원 $x^2+y^2=10$과 직선 $y=3x+k$가 만나도록 하는 정수 $k$의 개수는? [4.4]",
    "choices": [
      "$21$",
      "$20$",
      "$19$",
      "$18$",
      "$17$"
    ],
    "answer": "①",
    "solution": "원의 중심 $(0,0)$에서 직선 $3x-y+k=0$까지의 거리가 반지름 $\\sqrt{10}$ 이하이어야 하므로 $\\dfrac{|k|}{\\sqrt{3^2+(-1)^2}} \\le \\sqrt{10} \\implies \\dfrac{|k|}{\\sqrt{10}} \\le \\sqrt{10} \\implies |k| \\le 10$ 따라서 $-10\\le k\\le 10$이므로 정수 $k$의 개수는 $21$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원과 직선이 만날 조건($d\\le r$)을 거리 공식으로 풀어 정수 개수를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "원의 중심 $(0,0)$에서 직선 $3x-y+k=0$까지의 거리가 반지름 $\\sqrt{10}$ 이하일 부등식 $|k|\\le 10$을 풀어 정수 $k$를 센다.",
    "decisiveStep": "거리 부등식 $\\dfrac{|k|}{\\sqrt{10}}\\le \\sqrt{10}$에서 $-10\\le k\\le 10$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": "TM_CIRCLE_LINE_POSITION",
      "why": "중심에서 직선까지 거리와 반지름을 비교하여 만남 여부를 판정한다."
    },
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "정수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "원의 중심 $(0,0)$에서 직선 $3x-y+k=0$까지의 거리",
            "evidenceType": "IMPLIED",
            "justification": "원과 직선이 만나는 조건 $d\\le r$을 적용한다."
          }
        ],
        "condition": [
          {
            "term": "교점",
            "quote": "만나도록"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "복소수 근",
      "허근"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.7] ㄱ. $\\omega^2=-\\omega$ ㄴ. $\\dfrac{1}{\\omega}+\\left(\\dfrac{1}{\\omega}\\right)^2=\\dfrac{1}{\\overline{\\omega}}+\\left(\\dfrac{1}{\\overline{\\omega}}\\right)^2$ ㄷ. 모든 자연수 $n$에 대하여 $(1+\\omega)^{6n}=1$ ㄹ. $(-\\overline{\\omega}-1)^n=\\left(\\dfrac{\\omega}{\\omega+\\overline{\\omega}}\\right)^n$을 만족시키는 $100$ 이하의 자연수 $n$의 개수는 $33$이다.",
    "choices": [
      "ㄴ",
      "ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$x^3-1=(x-1)(x^2+x+1)=0$의 허근 $\\omega$에 대하여 $\\omega^3=1,; \\omega^2+\\omega+1=0,; \\omega+\\overline{\\omega}=-1,; \\omega\\overline{\\omega}=1$이다. ㄱ. $\\omega^2 = -\\omega-1 \\ne -\\omega$ (거짓) ㄴ. $\\dfrac{1}{\\omega}=\\omega^2,; \\left(\\dfrac{1}{\\omega}\\right)^2=\\omega$이므로 좌변은 $\\omega^2+\\omega=-1$이고, 우변도 마찬가지로 $\\overline{\\omega}^2+\\overline{\\omega}=-1$이므로 참이다. ㄷ. $1+\\omega = -\\omega^2$이므로 $(1+\\omega)^{6n} = (-\\omega^2)^{6n} = \\omega^{12n} = (\\omega^3)^{4n} = 1$ (참) ㄹ. $-\\overline{\\omega}-1 = \\overline{\\omega}^2 = \\omega$이고 $\\dfrac{\\omega}{\\omega+\\overline{\\omega}} = \\dfrac{\\omega}{-1} = -\\omega$이므로 $\\omega^n = (-\\omega)^n$이 되려면 $n$은 짝수이어야 한다. $100$ 이하의 짝수는 $50$개이다. (거짓) 따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 근 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=1$ 허근의 기본 관계식과 켤레·거듭제곱 주기성을 종합적으로 확인하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$x^3=1$의 허근 성질 $\\omega^3=1,\\; \\omega^2+\\omega+1=0,\\; \\omega+\\overline{\\omega}=-1$로 네 보기의 참·거짓을 판별한다.",
    "decisiveStep": "ㄷ의 $1+\\omega=-\\omega^2$ 치환과 ㄹ의 $\\omega^n=(-\\omega)^n$ 짝수 조건을 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
      "why": "삼차 단위근과 켤레의 주기를 이용하여 보기들을 판정한다."
    },
    "crossConceptKeys": [
      "H15-SA-07"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "자연수 $n$의 개수는 $33$이다."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$x^3-1=(x-1)(x^2+x+1)=0$",
            "evidenceType": "IMPLIED",
            "justification": "삼차방정식을 인수분해하여 허근의 관계식을 유도한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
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
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "두 점 $A(5,1)$, $B(9,5)$와 함수 $y=x^2+6$ ($-2\\le x\\le 5$)의 그래프 위의 점 $P$에 대하여 삼각형 $PAB$의 넓이의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-2m$의 값은? [4.7]",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "③",
    "solution": "그림의 가로축 $x$는 풀이의 $t$에 해당한다. 세로축 $s(x)=2(x^2-x+10)$은 삼각형 $PAB$의 넓이이다.<br>두 점 $A(5,1),; B(9,5)$를 잇는 선분의 길이는 $\\overline{AB} = \\sqrt{4^2+4^2} = 4\\sqrt{2}$이고, 직선 $AB$의 방정식은 $x-y-4=0$이다. 포물선 위의 점 $P(t, t^2+6)$ ($-2\\le t\\le 5$)에서 직선 $AB$까지의 거리 $d$는 $d = \\dfrac{|t-(t^2+6)-4|}{\\sqrt{2}} = \\dfrac{t^2-t+10}{\\sqrt{2}} = \\dfrac{\\left(t-\\dfrac{1}{2}\\right)^2+\\dfrac{39}{4}}{\\sqrt{2}}$ $-2\\le t\\le 5$에서\n\n\n* 최솟값: $t=\\dfrac{1}{2}$일 때 $d_{\\min} = \\dfrac{39}{4\\sqrt{2}}$이므로 $m = \\dfrac{1}{2}\\cdot 4\\sqrt{2}\\cdot\\dfrac{39}{4\\sqrt{2}} = \\dfrac{39}{2}$\n* 최댓값: $t=5$일 때 $d_{\\max} = \\dfrac{25-5+10}{\\sqrt{2}} = \\dfrac{30}{\\sqrt{2}}$이므로 $M = \\dfrac{1}{2}\\cdot 4\\sqrt{2}\\cdot\\dfrac{30}{\\sqrt{2}} = 60$ 따라서 $M-2m = 60 - 2\\left(\\dfrac{39}{2}\\right) = 60 - 39 = 21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "필요한 조건은 발문에 모두 밝혀져 있다. 구하는 점이나 극값·접선 관계는 P에서 노출하지 않는다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "path": "archive/tools/geometry-equation/production/plans/22_팔마고_1학기_기말_고1_유사/q17-solution.plan.json",
      "capability": "piecewise-polynomial-spike-v1",
      "reason": "삼각형 PAB의 넓이 함수"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 포물선 위 점 사이의 거리를 제한된 구간 내 이차함수의 최대·최소로 환원해 넓이를 구하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "포물선 위의 점 $P(t, t^2+6)$에서 직선 $AB:x-y-4=0$까지의 거리를 $t$에 대한 이차함수로 표현해 구간 $[-2,5]$에서 최대·최소를 구한다.",
    "decisiveStep": "거리 식 $\\dfrac{t^2-t+10}{\\sqrt{2}}$의 축 $t=\\dfrac{1}{2}$과 양 끝점 $t=-2, 5$를 비교한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "고정 밑변의 삼각형 넓이를 좌표점 t의 이차식으로 만든다."
    },
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$M-2m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "점 $P(t, t^2+6)$ ($-2\\le t\\le 5$)에서 직선 $AB$까지의 거리",
            "evidenceType": "IMPLIED",
            "justification": "점과 직선 사이의 거리를 매개변수 t의 이차함수로 나타내 극값을 구한다."
          }
        ],
        "condition": [
          {
            "term": "범위",
            "quote": "$-2\\le x\\le 5$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "solutionImage": "assets/images/22_팔마고_1학기_기말_고1_유사/q17-solution.svg",
    "solutionImageAlt": "가로축 x는 점 P의 x좌표로, 풀이에서는 t라고 쓴다. 세로축 s(x)는 삼각형 PAB의 넓이다. 두 끝점과 꼭짓점을 나타낸다."
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "실수 $x,y$에 대하여 $\\sqrt{(x-2)^2+(y-1)^2}+\\sqrt{(x+3)^2+(y-4)^2}$의 최솟값을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\sqrt{34}$",
    "solution": "세 점 $P(x,y),; A(2,1),; B(-3,4)$라 하면 $\\sqrt{(x-2)^2+(y-1)^2}+\\sqrt{(x+3)^2+(y-4)^2} = \\overline{PA}+\\overline{PB} \\ge \\overline{AB}$ 따라서 구하는 최솟값은 $\\overline{AB} = \\sqrt{(-3-2)^2+(4-1)^2} = \\sqrt{25+9} = \\sqrt{34}$이다.",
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
    "difficultyReason": "대수적 근호식을 두 정점 사이의 거리 합으로 기하적 해석을 전환하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 근호의 합을 점 $P(x,y)$에서 두 정점 $A(2,1), B(-3,4)$까지의 거리 합으로 해석하여 최솟값 $\\overline{AB}$를 구한다.",
    "decisiveStep": "주어진 식을 $\\overline{PA}+\\overline{PB}$로 보고 $\\overline{AB}$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
      "templateKey": "TPL_DISTANCE_SUM_MIN",
      "why": "두 길이 합의 최솟값을 선분 위 등호에서 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최솟값",
            "quote": "최솟값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "거리",
            "quote": "\\overline{PA}+\\overline{PB} \\ge \\overline{AB}",
            "evidenceType": "IMPLIED",
            "justification": "근호의 합을 두 점 사이의 거리 합으로 해석한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "중심이 원점이고 반지름의 길이가 $\\sqrt{10}$인 원 위의 점 $(1,3)$에서의 접선이 원 $x^2+y^2+2x-4y+k=0$과 만나지 않도록 하는 정수 $k$의 개수를 구하시오. [5점]",
    "choices": [],
    "answer": "$2$",
    "solution": "그림은 $k=3$인 경우를 나타낸 예이다.<br>원 $x^2+y^2=10$ 위의 점 $(1,3)$에서의 접선의 방정식은 $x+3y-10=0$이다. 원 $x^2+y^2+2x-4y+k=0$을 표준형으로 고치면 $(x+1)^2+(y-2)^2 = 5-k$이므로 원이 되려면 $5-k > 0 \\implies k < 5$이어야 한다. 이 원의 중심 $(-1,2)$에서 접선 $x+3y-10=0$까지의 거리가 반지름 $\\sqrt{5-k}$보다 커야 만나지 않으므로 $\\dfrac{|-1+3(2)-10|}{\\sqrt{1^2+3^2}} = \\dfrac{5}{\\sqrt{10}} > \\sqrt{5-k}$ 양변을 제곱하면 $\\dfrac{25}{10} > 5-k \\implies 5-k < \\dfrac{5}{2} \\implies k > \\dfrac{5}{2}$ 따라서 $\\dfrac{5}{2} < k < 5$이므로 정수 $k$는 $3, 4$의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "필요한 조건은 발문에 모두 밝혀져 있다. 구하는 점이나 극값·접선 관계는 P에서 노출하지 않는다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "path": "archive/tools/geometry-equation/production/plans/22_팔마고_1학기_기말_고1_유사/q19-solution.plan.json",
      "capability": "ellipse-figure-v1",
      "reason": "접선과 다른 원 중심까지의 수선"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 작성, 원의 성립 조건, 원과 직선의 비접촉 조건을 모두 확인해야 하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "원 위의 점 $(1,3)$에서의 접선 $x+3y-10=0$을 구한 뒤, 두 번째 원의 성립 조건($5-k>0$)과 만나지 않을 조건($d>r$)을 연립해 정수를 센다.",
    "decisiveStep": "원의 존재 조건 $k<5$와 비접촉 조건 $k>\\dfrac{5}{2}$를 동시에 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TM_TANGENCY_CONDITION",
      "why": "접선을 구하고 다른 원 중심 거리와 반지름을 비교한다."
    },
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "정수 $k$의 개수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "중심 $(-1,2)$에서 접선 $x+3y-10=0$까지의 거리",
            "evidenceType": "IMPLIED",
            "justification": "중심과 직선 사이의 거리가 반지름보다 크다는 조건을 세운다."
          }
        ],
        "condition": [
          {
            "term": "교점",
            "quote": "만나지 않도록"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "solutionImage": "assets/images/22_팔마고_1학기_기말_고1_유사/q19-solution.svg",
    "solutionImageAlt": "원점 중심 원에 접하는 직선 l과, k가 3인 경우의 두 번째 원을 비교한다. 두 번째 원의 중심 C에서 l에 내린 수선의 발은 H이다."
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "연립방정식 $\\begin{cases} -x+y=2 \\\\ x^2-xy+y^2=19 \\end{cases}$의 해를 $x=\\alpha,; y=\\beta$라 할 때, $\\alpha+\\beta$의 최댓값을 구하시오. [6점]",
    "choices": [],
    "answer": "$8$",
    "solution": "첫째 식에서 $y=x+2$를 둘째 식에 대입하면 $x^2 - x(x+2) + (x+2)^2 = 19 \\implies x^2 + 2x - 15 = 0 \\implies (x+5)(x-3) = 0$ (i) $x=3$일 때: $y=5 \\implies \\alpha+\\beta = 8$ (ii) $x=-5$일 때: $y=-3 \\implies \\alpha+\\beta = -8$ 따라서 $\\alpha+\\beta$의 최댓값은 $8$이다.",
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
    "difficultyReason": "일차·이차 연립방정식을 대입법으로 풀어 두 해의 합을 비교하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "일차식 $y=x+2$를 이차식 $x^2-xy+y^2=19$에 대입해 두 해 $(3,5), (-5,-3)$을 구하고 합의 최댓값을 찾는다.",
    "decisiveStep": "$y=x+2$ 대입으로 얻은 $x^2+2x-15=0$을 푼다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "첫 식을 둘째 연립식에 대입해 두 후보를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최댓값",
            "quote": "$\\alpha+\\beta$의 최댓값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "$y=x+2$를 둘째 식에 대입하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "이차방정식 $x^2+2kx+k-1=0$의 두 근 중 한 근만이 이차방정식 $x^2-7x+6=0$의 두 근 사이에 있도록 하는 정수 $k$의 개수를 구하시오. [7점]",
    "choices": [],
    "answer": "$2$",
    "solution": "$x^2-7x+6 = (x-1)(x-6) = 0$의 두 근은 $1$과 $6$이다. $f(x)=x^2+2kx+k-1$이라 하면 방정식 $f(x)=0$의 두 근 중 한 근만이 $1$과 $6$ 사이에 있을 조건은(경계 확인 포함) (i) $f(1)f(6) < 0$일 때: $f(1)=3k,; f(6)=13k+35$이므로 $3k(13k+35) < 0 \\implies -\\dfrac{35}{13} < k < 0$ 이 범위의 정수 $k$는 $-2, -1$이다. (ii) $f(1)=0$이면 $k=0$이고 $f(x)=x^2-1=0$의 다른 근은 $-1$이므로 $(1,6)$ 사이에 근이 없다. $f(6)=0$이면 $k=-\\dfrac{35}{13}$로 정수가 아니다. 따라서 정수 $k$는 $-2, -1$의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "그래프와 근 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 근의 사이 조건을 $f(1)f(6)<0$과 경계 함숫값 $0$ 판별로 풀어내는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "$x^2-7x+6=0$의 두 근 $1,6$을 구한 뒤, 한 근만 $(1,6)$에 속할 조건 $f(1)f(6)<0$과 경계 $f(1)=0$ 경우를 확인해 정수 $k$를 센다.",
    "decisiveStep": "$f(1)f(6)<0$에서 $-\\dfrac{35}{13}<k<0$을 구하고 $k=0$ 경계를 검증한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_QUADRATIC_DISCRIMINANT_INTERVAL_ROOT",
      "why": "끝값 부호 및 경계에서 열린 구간의 근 개수를 확인한다."
    },
    "crossConceptKeys": [
      "H15-SA-08"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "정수 $k$의 개수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "근의분리",
            "quote": "$f(1)f(6) < 0$",
            "evidenceType": "IMPLIED",
            "justification": "두 근 사이에 한 근만 존재할 조건을 양 끝 함숫값의 부호 곱으로 푼다."
          }
        ],
        "condition": [
          {
            "term": "실근",
            "quote": "두 근 중 한 근만이"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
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
    "content": "두 직선 $x-y+5=0$, $y=-x+3$에 대하여 다음 물음에 답하시오. (1) 두 직선의 교점과 점 $(1,2)$를 지나는 직선의 방정식을 구하시오. [3점] (2) 두 직선의 교점을 지나고 기울기가 $3$인 직선을 $l$이라 할 때, 원점과 직선 $l$ 사이의 거리를 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $y=-x+3$ / (2) $\\dfrac{7\\sqrt{10}}{10}$",
    "solution": "두 직선 $x-y+5=0,; y=-x+3$을 연립하면 $x-(-x+3)+5=0 \\implies 2x=-2 \\implies x=-1,; y=4$이므로 교점은 $(-1,4)$이다. (1) 두 점 $(-1,4),; (1,2)$를 지나는 직선의 기울기는 $\\dfrac{2-4}{1-(-1)}=-1$이므로 직선의 방정식은 $y-2=-(x-1) \\iff y=-x+3$이다. (2) 점 $(-1,4)$를 지나고 기울기가 $3$인 직선 $l$의 방정식은 $y-4=3(x+1) \\iff 3x-y+7=0$이다. 원점 $(0,0)$과 직선 $l$ 사이의 거리는 $\\dfrac{|7|}{\\sqrt{3^2+(-1)^2}} = \\dfrac{7}{\\sqrt{10}} = \\dfrac{7\\sqrt{10}}{10}$이다.",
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
    "difficultyReason": "두 직선의 교점을 구해 직선의 방정식과 점과 직선 사이의 거리를 차례로 적용하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 직선의 교점 $(-1,4)$를 구한 뒤 (1) 두 점 직선 식과 (2) 기울기 $3$인 직선과 원점 사이의 거리를 각각 구한다.",
    "decisiveStep": "두 직선을 연립해 교점 $(-1,4)$를 먼저 확정한 뒤 소문항 (1), (2)를 순서대로 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "교점을 지나는 직선을 만든 뒤 원점에서 직선까지 거리를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "거리",
            "quote": "사이의 거리를 구하시오."
          }
        ],
        "method": [
          {
            "term": "교점",
            "quote": "두 직선의 교점",
            "evidenceType": "NAMED"
          },
          {
            "term": "점과직선사이의거리",
            "quote": "원점 $(0,0)$과 직선 $l$ 사이의 거리",
            "evidenceType": "IMPLIED",
            "justification": "점과 직선 사이의 거리 공식을 적용한다."
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "quote": "기울기가 $3$인 직선"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  }
];
