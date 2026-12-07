window.examTitle = "22_복성고_1학기_기말_고1_유사";

window.examDisplayTitle = "22_복성고_1학기_기말_고1_유사";

window.examMeta = {
  "stem": "22_복성고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/22_복성고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.1,
  "generatedAt": "2026-11-22"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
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
    "content": "점 $(2,-3)$을 $x$축의 방향으로 $-3$, $y$축의 방향으로 $4$만큼 평행이동한 점의 좌표는? [3.5점]",
    "choices": [
      "$(-1,-1)$",
      "$(-1,1)$",
      "$(1,-1)$",
      "$(5,-7)$",
      "$(-5,7)$"
    ],
    "answer": "②",
    "solution": "점 $(2,-3)$을 $x$축의 방향으로 $-3$, $y$축의 방향으로 $4$만큼 평행이동한 점의 좌표는 $(2-3,; -3+4) = (-1, 1)$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점의 평행이동 공식을 바로 적용하는 1단계 기본 문항이다.",
    "primaryMethod": "점의 평행이동 $(x,y)\\to(x+a,y+b)$을 적용하여 $(2-3, -3+4)$를 계산한다.",
    "decisiveStep": "$x$좌표에 $-3$, $y$좌표에 $+4$를 더한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "점·직선의 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_POINT_TRANSLATION",
      "templateKey": "TT_POINT_TRANSLATION_COORD",
      "why": "$x$좌표에 $-3$, $y$좌표에 $+4$를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q01",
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
            "term": "평행이동",
            "quote": "평행이동한 점의 좌표",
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
    "problemTypeKey": "PT_MOVE_POINT_TRANSLATION",
    "templateKey": "TT_POINT_TRANSLATION_COORD"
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
    "content": "다음 중 사차방정식 $x^4-x^3-7x^2+x+6=0$의 근이 아닌 것은? [3.7점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "④",
    "solution": "$P(x)=x^4-x^3-7x^2+x+6$이라 하면 $P(1)=0,; P(-1)=0$이므로 인수정리와 조립제법에 의하여 $x^4-x^3-7x^2+x+6 = (x-1)(x+1)(x^2-x-6) = (x-1)(x+1)(x+2)(x-3) = 0$ 따라서 사차방정식의 근은 $-2, -1, 1, 3$이므로 근이 아닌 것은 $2$이다.",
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
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "인수정리와 조립제법을 두 번 적용해 사차방정식을 완전 인수분해하는 2단계 문항이다.",
    "primaryMethod": "인수정리와 조립제법으로 사차다항식을 네 일차식의 곱으로 인수분해하여 모든 근을 구한다.",
    "decisiveStep": "$P(1)=0,\\; P(-1)=0$을 찾아 $(x-1)(x+1)(x+2)(x-3)=0$으로 인수분해한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$P(1)=0,\\; P(-1)=0$을 찾아 $(x-1)(x+1)(x+2)(x-3)=0$으로 인수분해한다."
    },
    "crossConceptKeys": [
      "H15-SA-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "실근",
            "quote": "근이 아닌 것은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "quote": "인수정리와 조립제법에 의하여",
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
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.7,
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
    "content": "원 $x^2+y^2=5$ 위의 점 $(2,1)$에서의 접선의 방정식을 $y=mx+n$이라 할 때, $m\\times n$의 값은? [3.7점]",
    "choices": [
      "$-10$",
      "$-5$",
      "$0$",
      "$5$",
      "$10$"
    ],
    "answer": "①",
    "solution": "원 $x^2+y^2=5$ 위의 점 $(2,1)$에서의 접선의 방정식은 $2x+y=5 \\iff y=-2x+5$ 따라서 $m=-2,; n=5$이므로 $m\\times n = (-2)\\times 5 = -10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 위의 접점 공식을 바로 적용하여 기울기와 절편의 곱을 구하는 1단계 문항이다.",
    "primaryMethod": "원 위의 점에서의 접선 공식 $x_1x+y_1y=r^2$으로 접선 $2x+y=5$를 구해 기울기 $m$과 $y$절편 $n$을 곱한다.",
    "decisiveStep": "$2x+y=5$를 $y=-2x+5$로 정리해 $m=-2, n=5$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TM_TANGENT_AT_POINT",
      "why": "$2x+y=5$를 $y=-2x+5$로 정리해 $m=-2, n=5$를 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "곱",
            "quote": "$m\\times n$의 값은?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "quote": "접선의 방정식은",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접점",
            "quote": "위의 점 $(2,1)$에서의"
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
    "rpmPrimaryRecordId": "H1-RPM-070"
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
    "content": "이차부등식 $x^2-2x-15<0$의 해가 $\\alpha<x<\\beta$일 때, $\\alpha-\\beta$의 값은? (단, $\\alpha,\\beta$는 상수이다.) [3.7점]",
    "choices": [
      "$8$",
      "$2$",
      "$-2$",
      "$-5$",
      "$-8$"
    ],
    "answer": "⑤",
    "solution": "$x^2-2x-15 = (x+3)(x-5) < 0 \\implies -3 < x < 5$ 따라서 $\\alpha=-3,; \\beta=5$이므로 $\\alpha-\\beta = -3-5 = -8$이다.",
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
    "difficultyReason": "인수분해되는 기본 이차부등식의 해를 구하는 1단계 문항이다.",
    "primaryMethod": "이차식을 $(x+3)(x-5)<0$으로 인수분해하여 해 $-3<x<5$를 구하고 $\\alpha-\\beta$를 계산한다.",
    "decisiveStep": "$(x+3)(x-5)<0$에서 $\\alpha=-3,\\; \\beta=5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "$(x+3)(x-5)<0$에서 $\\alpha=-3,\\; \\beta=5$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$\\alpha-\\beta$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "(x+3)(x-5) < 0",
            "evidenceType": "IMPLIED",
            "justification": "좌변을 인수분해하여 이차부등식의 해의 범위를 구한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-047"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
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
    "category": "여러 가지 부등식 > 절댓값 부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "해의 범위"
    ],
    "content": "부등식 $|x-2|\\le 5$의 해는? [3.7점]",
    "choices": [
      "$x\\ge 7$",
      "$-5\\le x\\le 5$",
      "$x\\le -3$ 또는 $x\\ge 7$",
      "$-7\\le x\\le 3$",
      "$-3\\le x\\le 7$"
    ],
    "answer": "⑤",
    "solution": "$|x-2|\\le 5 \\iff -5 \\le x-2 \\le 5 \\iff -3 \\le x \\le 7$",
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
    "difficultyReason": "일차절댓값 부등식의 기본 성질을 직접 적용하는 1단계 문항이다.",
    "primaryMethod": "절댓값 부등식 $|x-2|\\le 5$를 $-5\\le x-2\\le 5$로 변형해 $x$의 범위를 구한다.",
    "decisiveStep": "양변에 $2$를 더해 $-3\\le x\\le 7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
      "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL",
      "why": "양변에 $2$를 더해 $-3\\le x\\le 7$을 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "해",
            "quote": "해는?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "quote": "$|x-2|\\le 5$",
            "evidenceType": "IMPLIED",
            "justification": "절댓값이 상수 이하인 부등식을 사잇값 범위로 푼다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "standardUnit": "여러 가지 부등식",
    "subUnit": "절댓값 부등식",
    "standardUnitOrder": 8,
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.9,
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
      "정수해"
    ],
    "content": "다음 조건을 모두 만족시키는 정수 $x$의 값은? [3.9점] (가) $x$의 $4$배에서 $5$를 빼면 $11$보다 크다. (나) $x$의 $3$배에서 $4$를 빼면 $11$보다 크지 않다.",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "조건 (가)에서 $4x-5 > 11 \\implies 4x > 16 \\implies x > 4$ 조건 (나)에서 $3x-4 \\le 11 \\implies 3x \\le 15 \\implies x \\le 5$ 따라서 $4 < x \\le 5$이므로 정수 $x$의 값은 $5$이다.",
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
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "두 일차부등식을 세워 연립하고 범위 내 정수를 구하는 1단계 문항이다.",
    "primaryMethod": "두 문장 조건을 연립일차부등식 $4x-5>11,\\; 3x-4\\le 11$로 세워 공통 범위의 정수를 구한다.",
    "decisiveStep": "$4<x\\le 5$에서 유일한 정수 $5$를 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "$4<x\\le 5$에서 유일한 정수 $5$를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$x$의 값은?"
          }
        ],
        "method": [
          {
            "term": "연립일차부등식",
            "quote": "4x-5 > 11",
            "evidenceType": "IMPLIED",
            "justification": "두 조건을 각각 일차부등식으로 세워 연립한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-045"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.9,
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
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$0\\le x\\le 4$일 때, 이차함수 $y=-x^2+4x+1$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M-m$의 값은? [3.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$y = -x^2+4x+1 = -(x-2)^2 + 5$ $0\\le x\\le 4$에서 꼭짓점의 $x$좌표 $2$가 구간에 포함되므로 $x=2$일 때 최댓값 $M = 5$, $x=0$ 또는 $x=4$일 때 최솟값 $m = 1$ 따라서 $M-m = 5-1 = 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최대·최소 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 이차함수의 최대·최소를 표준형으로 구하는 2단계 문항이다.",
    "primaryMethod": "이차함수를 표준형 $-(x-2)^2+5$로 고친 뒤, 축 $x=2$가 구간 $[0,4]$에 포함됨을 확인하여 최댓값과 최솟값의 차를 구한다.",
    "decisiveStep": "표준형에서 꼭짓점 $x=2$와 구간의 양 끝 $x=0,4$의 함숫값을 비교한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "표준형에서 꼭짓점 $x=2$와 구간의 양 끝 $x=0,4$의 함숫값을 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$M-m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "-(x-2)^2 + 5",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식 표준형으로 변형해 꼭짓점과 양 끝점을 비교한다."
          }
        ],
        "condition": [
          {
            "term": "범위",
            "quote": "$0\\le x\\le 4$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "이차함수 $y=x^2-3x+1$의 그래프와 직선 $y=x-k$가 서로 다른 두 점에서 만나도록 하는 자연수 $k$의 개수는? [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$x^2-3x+1 = x-k \\iff x^2-4x+k+1 = 0$ 서로 다른 두 점에서 만나려면 판별식 $D > 0$이어야 하므로 $\\dfrac{D}{4} = (-2)^2 - (k+1) = 3-k > 0 \\implies k < 3$ 따라서 자연수 $k$는 $1, 2$의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 포물선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선의 교점 조건을 연립방정식의 판별식 부등식으로 푸는 2단계 문항이다.",
    "primaryMethod": "이차함수와 직선의 식을 연립한 이차방정식 $x^2-4x+k+1=0$의 판별식 $D/4>0$을 풀어 자연수 $k$를 센다.",
    "decisiveStep": "교점 방정식의 판별식 $3-k>0$에서 $k<3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "교점 방정식의 판별식 $3-k>0$에서 $k<3$을 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "자연수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식 $D > 0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "quote": "서로 다른 두 점에서 만나도록"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.1,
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
    "content": "원 $(x+3)^2+(y-2)^2=5$를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 후, 원점에 대하여 대칭이동한 도형이 처음 주어진 원과 일치할 때, $a+b$의 값은? [4.1점]",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "원래 원의 중심은 $(-3, 2)$이다. 이를 $x$축으로 $a$, $y$축으로 $b$만큼 평행이동한 원의 중심은 $(-3+a,; 2+b)$이고, 다시 원점에 대하여 대칭이동한 원의 중심은 $(3-a,; -2-b)$이다. 이 원이 원래 원과 일치하므로 중심이 같아야 한다. $3-a = -3 \\implies a = 6,\\qquad -2-b = 2 \\implies b = -4$ 따라서 $a+b = 6+(-4) = 2$이다.",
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
    "difficultyReason": "원의 평행이동과 원점 대칭이동 후 자기 자신과 일치할 조건을 중심 좌표로 푸는 2단계 문항이다.",
    "primaryMethod": "원의 중심 $(-3,2)$를 평행이동 후 원점 대칭이동한 좌표 $(3-a, -2-b)$가 원래 중심과 같음을 이용해 $a,b$를 구한다.",
    "decisiveStep": "중심의 이동 결과 $(3-a,-2-b)=(-3,2)$를 등치시킨다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "이동의 합성",
      "l4": "연속 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_COMPOSITE",
      "templateKey": "TT_COMPOSITE_CIRCLE",
      "why": "중심의 이동 결과 $(3-a,-2-b)=(-3,2)$를 등치시킨다."
    },
    "crossConceptKeys": [
      "H15-SA-11"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q09",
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
            "term": "평행이동",
            "quote": "평행이동한 후",
            "evidenceType": "NAMED"
          },
          {
            "term": "대칭이동",
            "quote": "대칭이동한 도형",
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
    "templateKey": "TT_COMPOSITE_CIRCLE",
    "rpmPrimaryRecordId": "H1-RPM-078"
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절댓값 부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "정수해"
    ],
    "content": "부등식 $2|x-2|\\le 6-|x+2|$를 만족시키는 정수 $x$의 개수는? [4.2점]",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$1$",
      "$0$"
    ],
    "answer": "②",
    "solution": "절댓값 안이 $0$이 되는 $x=-2,; 2$를 기준으로 구간을 나눈다. (i) $x < -2$일 때: $-2(x-2) \\le 6+(x+2) \\implies -3x \\le 4 \\implies x \\ge -\\dfrac{4}{3}$ (해 없음) (ii) $-2 \\le x < 2$일 때: $-2(x-2) \\le 6-(x+2) \\implies -2x+4 \\le 4-x \\implies x \\ge 0$. 따라서 $0 \\le x < 2$ (iii) $x \\ge 2$일 때: $2(x-2) \\le 6-(x+2) \\implies 3x \\le 8 \\implies x \\le \\dfrac{8}{3}$. 따라서 $2 \\le x \\le \\dfrac{8}{3}$ (i)~(iii)을 합하면 $0 \\le x \\le \\dfrac{8}{3}$이므로 정수 $x$는 $0, 1, 2$의 $3$개이다.",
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
    "difficultyReason": "두 개의 절댓값이 포함된 일차부등식을 3구간으로 나누어 푸는 3단계 문항이다.",
    "primaryMethod": "두 절댓값의 경계 $x=-2, 2$로 세 구간을 나누어 각 구간의 해를 구하고 합집합 안의 정수를 센다.",
    "decisiveStep": "$-2\\le x<2$와 $x\\ge 2$ 구간의 해를 합쳐 $0\\le x\\le \\dfrac{8}{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
      "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
      "why": "$-2\\le x<2$와 $x\\ge 2$ 구간의 해를 합쳐 $0\\le x\\le \\dfrac{8}{3}$을 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "정수 $x$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "quote": "절댓값 안이 $0$이 되는 $x=-2,\\; 2$",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 안이 0이 되는 경계로 구간을 나누어 푼다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "standardUnit": "여러 가지 부등식",
    "subUnit": "절댓값 부등식",
    "standardUnitOrder": 8,
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE"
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "밑변 $BC$의 길이가 $12$, 높이가 $6$인 이등변삼각형 $ABC$에 내접하고 한 변이 밑변 $BC$ 위에 있는 직사각형 $DEFG$의 넓이의 최댓값은? [4.2점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "④",
    "solution": "직사각형 $DEFG$의 밑변의 길이를 $x$, 높이를 $y$ ($0<x<12,\\quad 0<y<6$)라 하자.\n\n삼각형의 닮음에 의하여 $(6-y) : 6 = x : 12 \\implies x = 12-2y$.\n\n직사각형의 넓이 $S$는 $S = xy = (12-2y)y = -2y^2+12y = -2(y-3)^2 + 18$.\n\n$y=3$일 때 최댓값 $18$을 갖는다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "문제에 주어진 점과 도형의 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "풀이의 중요한 도형 관계를 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "도형의 닮음 조건에서 일차관계식을 세우고 이차함수 최댓값을 구하는 3단계 문항이다.",
    "primaryMethod": "삼각형의 닮음비 $(6-y):6 = x:12$로 가로 $x$를 세로 $y$로 표현한 뒤, 넓이 이차함수의 최댓값을 구한다.",
    "decisiveStep": "닮음 관계 $x=12-2y$를 대입해 $S=-2(y-3)^2+18$을 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "닮음 관계 $x=12-2y$를 대입해 $S=-2(y-3)^2+18$을 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최댓값",
            "quote": "넓이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "닮음",
            "quote": "삼각형의 닮음에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "높이",
            "quote": "높이가 $6$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "H1-RPM-038",
    "image": "assets/images/22_복성고_1학기_기말_고1_유사/q11-problem.svg",
    "imageAlt": "밑변 길이가 12, 높이가 6인 이등변삼각형에서 직사각형은 두 윗꼭짓점이 양 빗변 위에 있고 한 변이 밑변 위에 있다. 최댓값을 만드는 치수는 표시하지 않는다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_복성고_1학기_기말_고1_유사/q11-problem.plan.json",
    "solutionImage": "assets/images/22_복성고_1학기_기말_고1_유사/q11-solution.svg",
    "solutionImageAlt": "삼각형 전체의 높이 6 및 밑변 12와, 직사각형의 밑변 x와 높이 y를 표시하여 닮음비가 들어가는 위치를 비교한다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "직사각형의 높이와 밑변을 비교한다.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_복성고_1학기_기말_고1_유사/q11-solution.plan.json"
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
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선",
      "기울기가 주어진 접선"
    ],
    "content": "점 $(3,-3)$에서 원 $x^2+y^2=9$에 그은 접선의 방정식을 구하는 다음 과정 중 처음으로 틀린 곳은? [4.4점] ㄱ. 접선은 직선이므로 접선의 방정식을 $y=m(x-3)-3$으로 둔다. (단, $m$은 기울기) ㄴ. 이 식을 $x^2+y^2=9$에 대입하여 정리하면 $(1+m^2)x^2-6m(m+1)x+9m^2+18m=0$이다. ㄷ. 판별식 $\\dfrac{D}{4}=9m^2(m+1)^2-(1+m^2)(9m^2+18m)=0$이므로 ㄹ. $m=0$이다. ㅁ. 따라서 접선의 방정식은 $y=-3$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄹ",
      "ㅁ"
    ],
    "answer": "①",
    "solution": "원 $x^2+y^2=9$ 밖의 점 $(3,-3)$에서 그은 접선은 $x$축에 수직인 직선 $x=3$과 $y=-3$의 $2$개이다. 직선 $x=3$은 기울기 $m$이 존재하지 않으므로 $y=m(x-3)-3$ 꼴로 나타낼 수 없다. 따라서 처음으로 틀린 곳은 ㄱ이다.",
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
    "difficultyReason": "접선 풀이 과정에서 기울기 존재 가정(ㄱ)으로 수직 접선 $x=3$이 빠지는 오류를 찾아내는 3단계 문항이다.",
    "primaryMethod": "원 밖의 점 $(3,-3)$에서 그은 접선 중 $y$축에 평행한 직선 $x=3$은 기울기 $m$을 이용한 식 $y=m(x-3)-3$으로 표현할 수 없음을 판별한다.",
    "decisiveStep": "ㄱ에서 기울기 $m$을 가정함으로써 수직 접선 $x=3$이 누락됨을 포착한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "기울기가 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TM_TANGENT_FROM_EXTERNAL_POINT",
      "why": "ㄱ에서 기울기 $m$을 가정함으로써 수직 접선 $x=3$이 누락됨을 포착한다."
    },
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "방정식",
            "quote": "접선의 방정식을 구하는"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식 $\\dfrac{D}{4}=9m^2(m+1)^2-(1+m^2)(9m^2+18m)=0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "quote": "단, $m$은 기울기"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_FROM_EXTERNAL_POINT"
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절대부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "절대부등식",
      "산술·기하평균"
    ],
    "content": "<보기>에서 옳은 것만을 있는 대로 고른 것은? [4.4점] ㄱ. 부등식 $|x+2|<-3$의 해는 없다. ㄴ. 한 평면 위의 원과 직선은 서로 다른 세 점에서 만날 수 없다. ㄷ. 직선 $y=3x-1$을 평행이동하여 직선 $y=2x+1$과 겹치게 할 수 있다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. 모든 실수 $x$에 대하여 $|x+2|\\ge 0$이므로 $|x+2|<-3$을 만족시키는 $x$는 없다. (참) ㄴ. 원과 직선의 교점은 최대 $2$개이므로 서로 다른 세 점에서 만날 수 없다. (참) ㄷ. 직선을 평행이동해도 기울기는 변하지 않으므로 기울기가 $3$인 직선을 평행이동해 기울기가 $2$인 직선과 겹치게 할 수 없다. (거짓) 따라서 옳은 것은 ㄱ, ㄴ이다.",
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
    "difficultyReason": "절댓값·원·직선 평행이동의 기본 개념 참·거짓을 판별하는 2단계 문항이다.",
    "primaryMethod": "절댓값의 비음수성, 원과 직선의 최대 교점 개수($2$개), 평행이동 시 기울기 불변 성질을 이용해 참·거짓을 판별한다.",
    "decisiveStep": "세 명제 각각에 대해 $|x+2|\\ge 0$, 원-직선 교점 $\\le 2$, 평행이동 시 기울기 보존을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절대부등식",
      "l4": "산술·기하평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-ABSOLUTE_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-11",
      "H15-SA-12"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "해",
            "quote": "해는 없다."
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "quote": "평행이동하여",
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
    "courseKey": "수학(상)",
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
    "content": "삼차방정식 $x^3=27$의 한 허근을 $\\omega$라 할 때, $\\dfrac{\\omega^4}{27}+\\dfrac{9}{\\omega}$의 값은? [4.6점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "$x^3-27 = (x-3)(x^2+3x+9)=0$의 한 허근이 $\\omega$이므로 $\\omega^3=27,; \\omega^2+3\\omega+9=0$이다. $\\dfrac{\\omega^4}{27} = \\dfrac{\\omega\\cdot \\omega^3}{27} = \\omega$ $\\dfrac{9}{\\omega} = \\dfrac{9\\omega^2}{\\omega^3} = \\dfrac{9\\omega^2}{27} = \\dfrac{\\omega^2}{3}$ 따라서 $\\dfrac{\\omega^4}{27}+\\dfrac{9}{\\omega} = \\omega + \\dfrac{\\omega^2}{3} = \\dfrac{\\omega^2+3\\omega}{3} = \\dfrac{-9}{3} = -3$이다.",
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
    "difficultyReason": "$x^3=a^3$ 꼴의 허근 관계식 두 가지를 모두 연결해 식을 간단히 하는 3단계 문항이다.",
    "primaryMethod": "$x^3=27$의 허근 $\\omega$가 만족하는 $\\omega^3=27$과 $\\omega^2+3\\omega+9=0$을 이용해 분수식의 차수를 낮추어 값을 구한다.",
    "decisiveStep": "$\\dfrac{\\omega^4}{27}=\\omega$와 $\\dfrac{9}{\\omega}=\\dfrac{\\omega^2}{3}$으로 변형해 $\\omega^2+3\\omega=-9$를 대입한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
      "why": "$\\dfrac{\\omega^4}{27}=\\omega$와 $\\dfrac{9}{\\omega}=\\dfrac{\\omega^2}{3}$으로 변형해 $\\omega^2+3\\omega=-9$를 대입한다."
    },
    "crossConceptKeys": [
      "H15-SA-07"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$x^3-27 = (x-3)(x^2+3x+9)=0$",
            "evidenceType": "IMPLIED",
            "justification": "방정식을 인수분해하여 허근의 이차 관계식을 얻는다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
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
    "category": "원의 방정식 > 원과 직선·원의 교점",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "두 원",
      "두 원의 위치 관계"
    ],
    "content": "원 $C:(x+2)^2+(y-4)^2=2$를 직선 $y=x$에 대하여 대칭이동한 원을 $C'$이라 하자. 두 원 $C, C'$에 동시에 접하는 원 중 가장 작은 원의 넓이는? [4.6점]",
    "choices": [
      "$2\\pi$",
      "$4\\pi$",
      "$6\\pi$",
      "$8\\pi$",
      "$10\\pi$"
    ],
    "answer": "④",
    "solution": "원 $C$의 중심은 $(-2,4)$, 반지름의 길이는 $\\sqrt{2}$이다. 직선 $y=x$에 대하여 대칭이동한 원 $C'$의 중심은 $(4,-2)$, 반지름의 길이는 $\\sqrt{2}$이다. 두 원의 중심 사이의 거리는 $\\sqrt{(4-(-2))^2+(-2-4)^2} = \\sqrt{36+36} = 6\\sqrt{2}$이다.\n\n반지름이 $r$인 원이 두 원에 모두 접하면, 그 중심에서 두 중심까지의 거리는 각각 $r+\\sqrt{2}$ 이하이다. 삼각부등식에서 $6\\sqrt{2}\\le 2(r+\\sqrt{2})$, 즉 $r\\ge 2\\sqrt{2}$이다. 이 값은 세 중심이 한 직선에 있고 양쪽과 외접할 때 달성된다.\n\n두 원 $C, C'$에 동시에 외접하는 가장 작은 원은 두 원의 중심을 잇는 선분 위에 중심이 있고 지름이 두 원 사이의 최단 거리와 같으므로, 지름 $= 6\\sqrt{2} - 2\\sqrt{2} = 4\\sqrt{2} \\implies$ 반지름 $= 2\\sqrt{2}$.\n\n따라서 가장 작은 원의 넓이는 $\\pi(2\\sqrt{2})^2 = 8\\pi$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "문제에 주어진 점과 도형의 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "풀이의 중요한 도형 관계를 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=x$ 대칭이동과 두 원 사이의 최단 거리를 이용한 최소 접원의 넓이 계산을 결합한 3단계 문항이다.",
    "primaryMethod": "$y=x$ 대칭이동으로 $C'$의 중심 $(4,-2)$를 구한 뒤, 두 원의 중심거리 $6\\sqrt{2}$에서 두 반지름의 합 $2\\sqrt{2}$를 빼 최소 동시외접원의 지름을 구한다.",
    "decisiveStep": "두 원 사이의 최단 거리 $6\\sqrt{2}-2\\sqrt{2}=4\\sqrt{2}$가 최소 접원의 지름임을 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "두 원",
      "l4": "두 원의 위치 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_CIRCLES",
      "templateKey": "TM_TWO_CIRCLES_TANGENT_CIRCLE",
      "why": "두 원 사이의 최단 거리 $6\\sqrt{2}-2\\sqrt{2}=4\\sqrt{2}$가 최소 접원의 지름임을 파악한다."
    },
    "crossConceptKeys": [
      "H15-SA-12"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "넓이",
            "quote": "가장 작은 원의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "quote": "직선 $y=x$에 대하여 대칭이동",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "quote": "동시에 접하는 원"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "standardUnit": "원의 방정식",
    "subUnit": "원과 직선·원의 교점",
    "standardUnitOrder": 11,
    "problemTypeKey": "PT_TWO_CIRCLES",
    "templateKey": "TM_TWO_CIRCLES_TANGENT_CIRCLE",
    "image": "assets/images/22_복성고_1학기_기말_고1_유사/q15-problem.svg",
    "imageAlt": "원 C와 대칭이동한 원 C 프라임을 직선 y=x의 서로 반대쪽에 표시하며, 두 원에 접하는 다른 원은 그리지 않는다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_복성고_1학기_기말_고1_유사/q15-problem.plan.json",
    "solutionImage": "assets/images/22_복성고_1학기_기말_고1_유사/q15-solution.svg",
    "solutionImageAlt": "두 원의 중심을 잇는 선분에서 가운데 원의 중심 M과 두 접점을 보인다. 두 바깥 원이 한 직선 위에서 가운데 원과 각각 외접한다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "두 원에 닿는 최솟값의 원.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_복성고_1학기_기말_고1_유사/q15-solution.plan.json"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 좌표와 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분·외분",
      "외분점"
    ],
    "content": "좌표평면 위의 원점이 아닌 임의의 점 $A$를 원점에 대하여 대칭이동한 점을 $B$라 하자. 선분 $AB$를 $2:1$로 내분하는 점을 $P$, $2:1$로 외분하는 점을 $Q$라 할 때, 선분 $PQ$를 $1:9$로 외분하는 점의 좌표를 $(a,b)$라 하자. $a+b$의 값은? [4.6점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "알 수 없다"
    ],
    "answer": "②",
    "solution": "점 $A$의 좌표를 $(x_0, y_0)$이라 하면 원점 대칭인 점 $B$의 좌표는 $(-x_0, -y_0)$이다. 선분 $AB$를 $2:1$로 내분하는 점 $P$의 좌표는 $P = \\dfrac{2B+A}{2+1} = \\left(-\\dfrac{1}{3}x_0,\\,-\\dfrac{1}{3}y_0\\right)$.\n\n선분 $AB$를 $2:1$로 외분하는 점 $Q$의 좌표는 $Q = \\dfrac{2B-A}{2-1} = (-3x_0,\\,-3y_0)$.\n\n선분 $PQ$를 $1:9$로 외분하는 점의 좌표 $(a,b)$는 $(a,b) = \\dfrac{1\\cdot Q - 9\\cdot P}{1-9} = \\dfrac{(-3x_0, -3y_0) - (-3x_0, -3y_0)}{-8} = (0, 0)$.\n\n따라서 $a+b = 0+0 = 0$이다.",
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
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지 좌표를 문자로 두고 원점 대칭·내분·외분을 연속 계산하여 항상 원점이 됨을 보이는 3단계 문항이다.",
    "primaryMethod": "임의의 점 $A(x_0,y_0)$과 원점 대칭점 $B(-x_0,-y_0)$에 대해 $P, Q$를 좌표로 표현하고 $1:9$ 외분점 공식을 적용해 원점 $(0,0)$임을 보인다.",
    "decisiveStep": "$P=-\\dfrac{1}{3}A,\\; Q=-3A$를 $1:9$ 외분 공식에 대입해 $(x_0,y_0)$이 소거됨을 보인다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "외분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_BOTH",
      "why": "$P=-\\dfrac{1}{3}A,\\; Q=-3A$를 $1:9$ 외분 공식에 대입해 $(x_0,y_0)$이 소거됨을 보인다."
    },
    "crossConceptKeys": [
      "H15-SA-12"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q16",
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
            "term": "대칭이동",
            "quote": "원점에 대하여 대칭이동",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "내분",
            "quote": "$2:1$로 내분하는 점"
          },
          {
            "term": "외분",
            "quote": "$2:1$로 외분하는 점"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "standardUnit": "평면좌표",
    "subUnit": "좌표와 거리",
    "standardUnitOrder": 9,
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_BOTH"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=x^2-2(a+k)x+k^2+6k+b$의 그래프가 실수 $k$의 값에 관계없이 항상 $x$축에 접할 때, 실수 $a,b$에 대하여 $a+b$의 값은? [4.8점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$12$",
      "$15$"
    ],
    "answer": "④",
    "solution": "이차함수의 그래프가 $x$축에 접하므로 이차방정식 $x^2-2(a+k)x+k^2+6k+b=0$의 판별식 $D=0$이다. $\\dfrac{D}{4} = (a+k)^2 - (k^2+6k+b) = (2a-6)k + (a^2-b) = 0$ 이 식이 실수 $k$의 값에 관계없이 항상 성립하므로 $2a-6=0,\\quad a^2-b=0 \\implies a=3,; b=9$ 따라서 $a+b = 3+9 = 12$이다.",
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
    "difficultyReason": "이차함수의 $x$축 접조건($D=0$)과 항등식 계수 비교를 결합한 3단계 문항이다.",
    "primaryMethod": "$x$축 접선 조건 $D/4=0$을 세운 뒤 $k$에 대한 항등식 $(2a-6)k+(a^2-b)=0$으로 $a,b$를 결정한다.",
    "decisiveStep": "판별식을 $k$에 관해 내림차순 정리해 계수가 모두 $0$임을 적용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_PARAMETER_IDENTITY",
      "why": "판별식을 $k$에 관해 내림차순 정리해 계수가 모두 $0$임을 적용한다."
    },
    "crossConceptKeys": [
      "H15-SA-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q17",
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
            "term": "판별식",
            "quote": "판별식 $D=0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "quote": "실수 $k$의 값에 관계없이"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_PARAMETER_IDENTITY"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.9,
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
    "content": "연립부등식 $\\begin{cases} x^2-3x>0 \\\\ x^2-(a+1)x+a<0 \\end{cases}$을 만족시키는 정수 $x$가 $4$뿐일 때, 실수 $a$의 값의 범위는? [4.9점]",
    "choices": [
      "$4<a\\le 5$",
      "$4<a<5$",
      "$4\\le a<5$",
      "$5\\le a<6$",
      "$5<a\\le 6$"
    ],
    "answer": "①",
    "solution": "첫째 부등식: $x(x-3)>0 \\implies x<0$ 또는 $x>3$ 둘째 부등식: $(x-1)(x-a)<0$ 만약 $a\\le 1$이면 $a<x<1$ 또는 해가 없어 $x=4$를 포함하지 않는다. 따라서 $a>1$이고 둘째 부등식의 해는 $1<x<a$이다. 연립부등식의 해 $3<x<a$에 속하는 정수가 $4$뿐이려면 $4$는 포함되고 $5$는 포함되지 않아야 하므로 $4 < a \\le 5$",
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
    "difficultyReason": "연립이차부등식의 유일 정수해 조건에서 양 끝 등호 포함 여부를 가려내는 3단계 문항이다.",
    "primaryMethod": "두 이차부등식을 인수분해하여 교집합 $3<x<a$를 구하고 정수해가 $4$뿐인 경계 등호 여부를 판정한다.",
    "decisiveStep": "$3<x<a$에서 $4$만 포함되도록 $4<a\\le 5$를 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "$3<x<a$에서 $4$만 포함되도록 $4<a\\le 5$를 판정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "범위",
            "quote": "실수 $a$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "x(x-3)>0",
            "evidenceType": "IMPLIED",
            "justification": "두 이차식을 인수분해하여 수직선 위 공통 범위의 정수를 찾는다."
          }
        ],
        "condition": [
          {
            "term": "해",
            "quote": "정수 $x$가 $4$뿐"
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
    "rpmPrimaryRecordId": "H1-RPM-048"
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
    "content": "이차방정식 $x^2+2mx+3m+4=0$이 실근을 갖고, 모든 실수 $x$에 대하여 부등식 $(m+2)x^2-2(m+2)x+6>0$이 성립하도록 하는 모든 정수 $m$의 값의 합은? [5.1점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "①",
    "solution": "(1) 이차방정식 $x^2+2mx+3m+4=0$이 실근을 가지므로 $\\dfrac{D_1}{4} = m^2 - (3m+4) = (m-4)(m+1) \\ge 0 \\implies m \\le -1$ 또는 $m \\ge 4$.\n\n(2) 모든 실수 $x$에 대하여 $(m+2)x^2-2(m+2)x+6>0$이 성립하려면\n\n\n* $m=-2$일 때: $6>0$ (성립)\n* $m\\ne -2$일 때: $m+2>0$이고 $\\dfrac{D_2}{4} = (m+2)^2-6(m+2) = (m+2)(m-4) < 0 \\implies -2 < m < 4$.\n\n따라서 (2)의 범위는 $-2 \\le m < 4$이다. (1), (2)의 공통 범위는 $-2 \\le m \\le -1$이므로 정수 $m$은 $-2, -1$이고 합은 $-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 판별식과 최고차항 계수가 미지수인 절대부등식 조건을 교집합으로 결합한 4단계 문항이다.",
    "primaryMethod": "실근 조건 $D_1\\ge 0$과 절대이차부등식 성립 조건($m=-2$ 포함 및 $m+2>0, D_2<0$)의 공통 정수 해를 구한다.",
    "decisiveStep": "두 번째 부등식에서 최고차항 계수가 $0$이 되는 $m=-2$를 빠뜨리지 않고 포함한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
      "why": "두 번째 부등식에서 최고차항 계수가 $0$이 되는 $m=-2$를 빠뜨리지 않고 포함한다."
    },
    "crossConceptKeys": [
      "H15-SA-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "정수 $m$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "quote": "(m-4)(m+1) \\ge 0",
            "evidenceType": "IMPLIED",
            "justification": "실근 조건과 항상 양수 조건을 각각 판별식으로 푼다."
          }
        ],
        "condition": [
          {
            "term": "실근",
            "quote": "실근을 갖고"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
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
    "content": "<서술형 1> 연립방정식 $\\begin{cases} x^2-xy-2y^2=0 \\\\ x^2+y^2=20 \\end{cases}$을 만족시키는 순서쌍 $(x,y)$를 모두 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$(4,2),\\ (-4,-2),\\ (-\\sqrt{10},\\sqrt{10}),\\ (\\sqrt{10},-\\sqrt{10})$",
    "solution": "첫째 식을 인수분해하면 $(x-2y)(x+y)=0$이므로 $x=2y$ 또는 $x=-y$이다. (i) $x=2y$일 때: $(2y)^2+y^2=20 \\implies 5y^2=20 \\implies y=\\pm 2$. 따라서 $(4,2),; (-4,-2)$ (ii) $x=-y$일 때: $(-y)^2+y^2=20 \\implies 2y^2=20 \\implies y=\\pm\\sqrt{10}$. 따라서 $(-\\sqrt{10},\\sqrt{10}),; (\\sqrt{10},-\\sqrt{10})$",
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
    "difficultyReason": "이차·이차 연립방정식의 기본 인수분해·대입 해법을 서술하는 2단계 문항이다.",
    "primaryMethod": "동차 이차식 $x^2-xy-2y^2=0$을 인수분해해 얻은 $x=2y,\\; x=-y$를 $x^2+y^2=20$에 각각 대입하여 네 쌍의 해를 구한다.",
    "decisiveStep": "첫째 식을 $(x-2y)(x+y)=0$으로 인수분해해 두 일차식으로 분해한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "첫째 식을 $(x-2y)(x+y)=0$으로 인수분해해 두 일차식으로 분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "순서쌍",
            "quote": "순서쌍 $(x,y)$를 모두 구하는"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$(x-2y)(x+y)=0$",
            "evidenceType": "IMPLIED",
            "justification": "첫째 식을 인수분해해 얻은 두 일차식을 둘째 식에 대입한다."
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
    "rpmPrimaryRecordId": "H1-RPM-041"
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
    "content": "<서술형 2> 이차방정식 $ax^2-bx+2c=0$이 다음 조건을 모두 만족시킬 때, $a,b,c$의 값을 각각 구하는 과정을 서술하시오. [7점] (가) $a,b,c$는 한 자리 자연수이다. (나) 주어진 이차방정식의 두 근을 $\\alpha,\\beta$라 할 때, $1<\\alpha<2$, $3<\\beta<4$이다.",
    "choices": [],
    "answer": "$a=2,\\ b=9,\\ c=4$",
    "solution": "$f(x)=ax^2-bx+2c$ ($a>0$)라 하면 조건 (나)에 의해 $f(1)=a-b+2c>0,\\quad f(2)=4a-2b+2c<0,\\quad f(3)=9a-3b+2c<0,\\quad f(4)=16a-4b+2c>0$ 또한 두 근의 합 $\\alpha+\\beta=\\dfrac{b}{a}$는 $4<\\dfrac{b}{a}<6$을 만족시켜야 하므로 $4a<b<6a$이다. $a,b,c$는 $1$ 이상 $9$ 이하의 자연수이므로 $4a<b\\le 9$에서 가능한 $a$는 $1$ 또는 $2$뿐이다. (i) $a=1$일 때: $4<b<6 \\implies b=5$. 이때 $f(1)=2c-4>0$이고 $f(2)=2c-6<0$이므로 $2<c<3$이 되어 자연수 $c$가 없다. (ii) $a=2$일 때: $8<b<12$인 한 자리 자연수는 $b=9$뿐이다. $f(1)=2c-7>0 \\implies c\\ge 4$, $; f(2)=2c-10<0 \\implies c\\le 4$, $; f(3)=2c-9<0$, $; f(4)=2c-4>0$ 따라서 $c=4$이고, 이때 $2x^2-9x+8=0$의 두 근은 $\\dfrac{9\\pm\\sqrt{17}}{4}$로 $1<\\alpha<2,; 3<\\beta<4$를 만족시킨다. 그러므로 $a=2,; b=9,; c=4$이다.",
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
    "difficultyReason": "근의 분리와 정수 부정방정식(한 자리 자연수 제한)을 결합해 유일해를 찾는 4단계 문항이다.",
    "primaryMethod": "근의 분리 함숫값 부호와 두 근의 합 범위 $4a<b<6a$를 이용해 한 자리 자연수 $a\\in\\{1,2\\}$로 후보를 좁힌 뒤 부등식을 만족시키는 $b,c$를 찾는다.",
    "decisiveStep": "두 근의 합 $4<\\dfrac{b}{a}<6$과 한 자리 자연수 조건으로 $a\\le 2$임을 좁힌다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_QUADRATIC_DISCRIMINANT_INTERVAL_ROOT",
      "why": "두 근의 합 $4<\\dfrac{b}{a}<6$과 한 자리 자연수 조건으로 $a\\le 2$임을 좁힌다."
    },
    "crossConceptKeys": [
      "H15-SA-08"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a,b,c$의 값을 각각 구하는"
          }
        ],
        "method": [
          {
            "term": "근의분리",
            "quote": "f(1)=a-b+2c>0",
            "evidenceType": "IMPLIED",
            "justification": "근의 위치 조건을 경계 함숫값의 부호와 근과 계수의 관계로 해석한다."
          }
        ],
        "condition": [
          {
            "term": "실근",
            "quote": "$1<\\alpha<2$, $3<\\beta<4$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_QUADRATIC_DISCRIMINANT_INTERVAL_ROOT"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 9,
    "questionType": "서답형",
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
      "x축과의 교점"
    ],
    "content": "<서술형 3> $f(x)=x^2-6x+k$의 그래프를 $x$축에 대하여 대칭이동한 곡선을 그래프로 하는 함수 $y=g(x)$에 대하여, 두 함수 $y=f(x)$, $y=g(x)$의 그래프의 교점의 개수를 $h(k)$라 하자. [총 9점] (1) $h(5)$의 값을 구하시오. [2점] (2) 함수 $y=h(k)$의 식을 구하시오. [3점] (3) 함수 $y=h(x)$의 그래프와 이차함수 $y=x^2-4x-4$의 그래프의 교점의 개수를 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $2$ / (2) $h(k)=\\begin{cases} 2 & (k<9) \\\\ 1 & (k=9) \\\\ 0 & (k>9) \\end{cases}$ / (3) $2$",
    "solution": "$g(x) = -f(x)$이므로 두 그래프의 교점은 $f(x)=-f(x) \\iff f(x)=0$, 즉 $x^2-6x+k=0$의 실근의 개수와 같다. 판별식 $\\dfrac{D}{4} = 9-k$의 부호에 따라\n\n\n* $k<9$이면 $D>0$이므로 교점은 $2$개\n* $k=9$이면 $D=0$이므로 교점은 $1$개\n* $k>9$이면 $D<0$이므로 교점은 $0$개.\n\n(1) $k=5<9$이므로 $h(5)=2$.\n\n(2) $h(k)=\\begin{cases} 2 & (k<9) \\\\ 1 & (k=9) \\\\ 0 & (k>9) \\end{cases}$.\n\n(3) $y=h(x)$와 $y=x^2-4x-4$의 교점을 각 구간에서 구하면\n* $x<9$일 때: $x^2-4x-4=2 \\iff x^2-4x-6=0 \\implies x=2\\pm\\sqrt{10}$. 두 근 모두 $9$보다 작으므로 교점 $2$개\n* $x=9$일 때: $9^2-4(9)-4 = 41 \\ne 1$ (교점 없음)\n* $x>9$일 때: $x^2-4x-4=0 \\implies x=2\\pm 2\\sqrt{2}$. 두 근 모두 $9$보다 작으므로 교점 없음.\n\n따라서 구하는 교점의 개수는 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "k가 정해지지 않은 가변 그래프를 미리 표시하면 일부 케이스의 교점 수를 노출할 수 있다. 세 소문항의 발문과 배점을 원래대로 둔다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "reason": "풀이의 중요한 도형 관계를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭이동 후 교점 개수 함수를 정의하고 이를 다시 이차함수와 연립하는 4단계 문항이다.",
    "primaryMethod": "$x$축 대칭 그래프와의 교점이 $f(x)=0$의 실근과 같음을 이용해 계단함수 $h(k)$를 세우고, $y=x^2-4x-4$와의 구간별 교점 개수를 구한다.",
    "decisiveStep": "$f(x)=-f(x)\\iff f(x)=0$으로 교점 개수 함수 $h(k)$를 판별식으로 정의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_INTERSECTION_ROOT_LOCATION",
      "why": "$f(x)=-f(x)\\iff f(x)=0$으로 교점 개수 함수 $h(k)$를 판별식으로 정의한다."
    },
    "crossConceptKeys": [
      "H15-SA-12"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_복성고_1학기_기말_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "교점의 개수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식 $\\dfrac{D}{4} = 9-k$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "대칭이동",
            "quote": "$x$축에 대하여 대칭이동"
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
    "solutionImage": "assets/images/22_복성고_1학기_기말_고1_유사/q22-solution.svg",
    "solutionImageAlt": "파란 그래프에는 경계 x가 9일 때 높이 1인 점만 포함된다. 주황 이차함수 그래프는 왼쪽 높이 2인 구간에서만 파란 그래프와 두 번 만난다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "구간에 따라 달라지는 그래프와 두 교점.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_복성고_1학기_기말_고1_유사/q22-solution.plan.json"
  }
];
