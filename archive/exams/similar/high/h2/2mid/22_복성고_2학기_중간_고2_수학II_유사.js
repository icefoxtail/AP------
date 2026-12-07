window.examTitle = "22_복성고_2학기_중간_고2_수학II_유사";

window.examDisplayTitle = "22_복성고_2학기_중간_고2_수학II_유사";

window.examMeta = {
  "stem": "22_복성고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/22_복성고_2학기_중간_고2_수학II.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "수학II",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-21"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_PIECEWISE_ONE_SIDED_LIMITS",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "함수 $$f(x)=\\begin{cases} x-4 & (x \\ge 2) \\\\ -x+5 & (x < 2) \\end{cases}$$ 에서 $\\lim_{x \\to 2-} f(x)=a$, $\\lim_{x \\to 2+} f(x)=b$라고 할 때, $10a+b$의 값을 구하시오. [3.5점]",
    "choices": [
      "$32$",
      "$28$",
      "$22$",
      "$-17$",
      "$-22$"
    ],
    "answer": "②",
    "solution": "$x \\to 2-$일 때는 $x<2$인 식을 따르므로 $a = \\lim_{x \\to 2-}(-x+5) = -2+5 = 3$이다. $x \\to 2+$일 때는 $x \\ge 2$인 식을 따르므로 $b = \\lim_{x \\to 2+}(x-4) = 2-4 = -2$이다. 따라서 $10a+b = 10(3) + (-2) = 28$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식으로 나뉜 함수의 좌극한과 우극한을 각각 대입으로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "구간별 함수의 x=2 좌극한과 우극한을 각각 해당 구간 식에 대입해 구한 뒤 10a+b를 계산한다.",
    "decisiveStep": "a=3, b=-2를 구해 10a+b=28을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "구간별 일차함수의 좌극한과 우극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": "구간",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
    "rpmPrimaryRecordId": "H2-M2-RPM-001"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_GRAPH_THREE_DIRECTIONAL_LIMITS",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "함수 $f(x)=\\begin{cases}x+2 & (x<0)\\\\ x-1 & (0\\le x<2)\\\\ 3-x & (x\\ge2)\\end{cases}$일 때, $\\lim_{x \\to 0-} f(x) - \\lim_{x \\to 0+} f(x) + \\lim_{x \\to 2+} f(x)$의 값을 구하시오. [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "구간별 식에서 각각 한쪽 극한을 계산하면 다음과 같다.\n\n\n* $\\lim_{x \\to 0-} f(x) = 2$\n* $\\lim_{x \\to 0+} f(x) = -1$\n* $\\lim_{x \\to 2+} f(x) = 1$ 따라서 구하는 값은 $2 - (-1) + 1 = 4$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 함수 y=f(x)의 좌극한·우극한 판독용 좌표평면 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q02"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q02"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 열린 점을 보고 세 극한값을 정확히 읽어 사칙연산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "그래프에서 x=0 좌·우극한과 x=2 우극한을 읽어 식에 대입한다.",
    "decisiveStep": "2 - (-1) + 1 = 4를 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "그래프에서 여러 점의 좌극한과 우극한 판독"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": "그래프",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
    "rpmPrimaryRecordId": "H2-M2-RPM-001"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_PIECEWISE_CONT_BOUNDARY_PARAM",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "함수 $$f(x)=\\begin{cases} x^3-ax & (x \\le 3) \\\\ x+a & (x > 3) \\end{cases}$$ 가 $x=3$에서 연속이 되도록 하는 상수 $a$의 값을 구하시오. [3.5점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$x=3$에서 연속이려면 $\\lim_{x \\to 3-} f(x) = \\lim_{x \\to 3+} f(x) = f(3)$이어야 한다. $$27 - 3a = 3 + a \\implies 4a = 24 \\implies a = 6$$ 이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 x=3에서 두 다항식의 값을 일치시키는 일차방정식을 푸는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "경계 x=3에서 좌극한(함숫값) 27-3a와 우극한 3+a를 같게 놓아 a를 구한다.",
    "decisiveStep": "27 - 3a = 3 + a에서 a=6을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "구간별 다항함수의 경계 연속 조건으로 미정계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": "미정계수",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
    "rpmPrimaryRecordId": "H2-M2-RPM-010"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_POINT_CONT_ZERO_OVER_ZERO_AB",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "함수 $$f(x)=\\begin{cases} \\frac{x^2-a}{x-2} & (x \\ne 2) \\\\ b & (x = 2) \\end{cases}$$ 가 $x=2$에서 연속일 때, 두 상수 $a, b$에 대하여 $a+b$의 값을 구하시오. [3.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$x=2$에서 연속이려면 $\\lim_{x \\to 2} f(x) = b$여야 한다. 분모 $x-2 \\to 0$이므로 분자도 $0$으로 수렴해야 하므로 $2^2 - a = 0$, 즉 $a=4$이다. $a=4$를 대입하면 $x \\ne 2$에서 $f(x) = \\frac{(x-2)(x+2)}{x-2} = x+2$이므로 $$b = \\lim_{x \\to 2}(x+2) = 4$$ 이다. 따라서 $a+b = 4+4 = 8$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0/0꼴 조건과 합차 공식 약분으로 두 상수 a, b를 구하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "x=2에서 분자 0 조건으로 a=4를 구하고 인수분해·약분으로 극한값 b=4를 구한다.",
    "decisiveStep": "4-a=0에서 a=4, (x+2)의 x->2 극한으로 b=4를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_FACTOR_CONDITION",
      "why": "0/0꼴 극한과 함숫값 일치를 이용한 연속 미정계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": "미정계수",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "templateKey": "TPL_CONTINUITY_FACTOR_CONDITION",
    "rpmPrimaryRecordId": "H2-M2-RPM-009"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_QUADRATIC_AVG_RATE_CALC",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "평균변화율·순간변화율"
    ],
    "content": "함수 $f(x)=3x^2-4x+2$에서 $x$의 값이 $1$에서 $3$까지 변할 때의 평균변화율을 구한 값은? [3.5점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$f(3) = 3(9)-4(3)+2 = 17$, $f(1) = 3(1)-4(1)+2 = 1$이므로 평균변화율은 $$\\frac{f(3)-f(1)}{3-1} = \\frac{17-1}{2} = 8$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균변화율 정의에 따라 두 함숫값의 차를 x 변화량으로 나누는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "구간 양 끝점 x=1, 3에서의 함숫값 차이를 구간 길이 2로 나눈다.",
    "decisiveStep": "(f(3)-f(1))/2 = (17-1)/2 = 8을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "평균변화율·순간변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
      "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
      "why": "이차함수의 주어진 구간에서의 평균변화율 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": "평균변화율",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
    "templateKey": "TPL_AVERAGE_RATE_ANALYSIS",
    "rpmPrimaryRecordId": "H2-M2-RPM-107"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_TANGENT_AT_GIVEN_POINT_CUBIC",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "곡선 $y=x^3+2x^2-1$ 위의 점 $(1, 2)$에서 접하는 접선의 방정식을 구한 것으로 옳은 것은? [3.5점]",
    "choices": [
      "$y=7x-3$",
      "$y=7x-5$",
      "$y=7x-7$",
      "$y=5x-3$",
      "$y=5x-5$"
    ],
    "answer": "②",
    "solution": "$f(x)=x^3+2x^2-1$이라 하면 $f'(x)=3x^2+4x$이므로 접점 $(1, 2)$에서의 접선의 기울기는 $f'(1) = 3+4 = 7$이다. 따라서 접선의 방정식은 $$y - 2 = 7(x-1) \\iff y = 7x - 5$$ 이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점 좌표가 주어져 미분계수 f'(1)만 구하면 바로 직선을 세우는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "도함수에 접점의 x좌표 1을 대입해 기울기를 구한 뒤 직선의 방정식을 세운다.",
    "decisiveStep": "f'(1)=7과 점 (1,2)로 y=7x-5를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "곡선 위의 점이 주어졌을 때 접선의 방정식 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": "접선의방정식",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_TANGENT_DERIVATIVE",
    "templateKey": "TPL_TANGENT_CONSTRUCTION",
    "rpmPrimaryRecordId": "H2-M2-RPM-019"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_0_OVER_0_QUAD_PARAM",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "$\\lim_{x \\to 1} \\frac{3x^2+ax+b}{x-1}=8$일 때, 상수 $a, b$에 대하여 $a-b$의 값을 구하시오. [4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$x \\to 1$일 때 분모가 $0$이고 극한값이 존재하므로 분자도 $0$이어야 한다. 즉 $3+a+b=0$에서 $b=-a-3$이다. 이를 분자에 대입하면 $3x^2+ax-a-3 = (x-1)(3x+a+3)$이므로 $$\\lim_{x \\to 1} \\frac{(x-1)(3x+a+3)}{x-1} = 6+a = 8 \\implies a=2$$ 이다. 따라서 $b=-5$이고 $a-b = 2 - (-5) = 7$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0/0꼴 수렴 조건으로 한 문자를 소거하고 인수분해로 약분해 두 계수를 구하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "분자 0 조건으로 b를 소거하고 (x-1)로 인수분해·약분해 극한값 8에서 a를 구한다.",
    "decisiveStep": "3+a+b=0 대입 후 약분하여 6+a=8에서 a=2, b=-5를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "0/0꼴 유리식 극한을 이용한 이차식 미정계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": "미정계수",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
    "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
    "rpmPrimaryRecordId": "H2-M2-RPM-004"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_SQUEEZE_THEOREM_SCALED_ARG",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "함수 $f(x)$가 모든 양의 실수 $x$에 대하여 $$3x^2-2 < f(x) < 3x^2+2$$ 을 만족시킬 때, 극한값 $\\lim_{x \\to \\infty} \\frac{f(2x)}{3x^2}$를 구하시오. [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$12$"
    ],
    "answer": "③",
    "solution": "주어진 부등식의 $x$에 $2x$($x>0$)를 대입하면\n\n$$3(2x)^2 - 2 < f(2x) < 3(2x)^2 + 2 \\iff 12x^2 - 2 < f(2x) < 12x^2 + 2$$\n\n이다. 각 변을 양수 $3x^2$으로 나누면\n\n$$4 - \\frac{2}{3x^2} < \\frac{f(2x)}{3x^2} < 4 + \\frac{2}{3x^2}$$\n\n이고 $x \\to \\infty$일 때 양 끝 식이 모두 $4$로 수렴하므로 극한의 대소 관계에 의해 $\\lim_{x \\to \\infty} \\frac{f(2x)}{3x^2} = 4$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x 대신 2x를 대입해 부등식을 변형하고 3x^2으로 나누어 조임 정리를 적용하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "부등식에 2x를 대입하고 3x^2으로 나눈 뒤 극한의 대소 관계(조임 정리)를 적용한다.",
    "decisiveStep": "4 - 2/(3x^2) < f(2x)/(3x^2) < 4 + 2/(3x^2)의 양 끝 극한 4를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "부등식 치환과 극한의 대소 관계를 이용한 극한값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": "부등식",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_SQUEEZE"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_IVT_LOCATE_UNIQUE_ROOT_INTERVAL",
    "category": "함수의 연속 > 연속함수의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속함수의 성질",
      "사잇값 정리"
    ],
    "content": "방정식 $x^3-4x^2+3x-2=0$이 오직 하나의 실근을 가질 때, 다음 중 이 방정식의 실근이 속하는 구간을 고르시오. [4점]",
    "choices": [
      "$(-1, 0)$",
      "$(0, 1)$",
      "$(1, 2)$",
      "$(2, 3)$",
      "$(3, 4)$"
    ],
    "answer": "⑤",
    "solution": "$P(x)=x^3-4x^2+3x-2$라 하면 $P(x)$는 실수 전체에서 연속이다. 각 정숫값을 대입하면\n\n\n* $P(-1) = -1 - 4 - 3 - 2 = -10 < 0$\n* $P(0) = -2 < 0$\n* $P(1) = 1 - 4 + 3 - 2 = -2 < 0$\n* $P(2) = 8 - 16 + 6 - 2 = -4 < 0$\n* $P(3) = 27 - 36 + 9 - 2 = -2 < 0$\n* $P(4) = 64 - 64 + 12 - 2 = 10 > 0$ 이므로 $P(3)P(4) < 0$이다. 사잇값정리에 의해 열린구간 $(3, 4)$에 실근이 존재한다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속함수의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "보기 구간의 끝점을 대입해 부호가 바뀌는 구간을 찾는 기초 사잇값정리 문항이다.",
    "level": "하",
    "primaryMethod": "각 구간 끝점의 함숫값 부호를 계산해 곱이 음수인 구간 (3, 4)를 사잇값정리로 찾는다.",
    "decisiveStep": "P(3)=-2 < 0, P(4)=10 > 0임을 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속함수의 성질",
      "l4": "사잇값 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "사잇값정리를 이용한 방정식 실근 존재 구간 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": "사잇값정리",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
    "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
    "rpmPrimaryRecordId": "H2-M2-RPM-012"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_PRODUCT_TWO_DISCONT_ZERO_CROSS",
    "category": "함수의 연속 > 연속의 뜻",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속의 뜻",
      "구간에서의 연속"
    ],
    "content": "두 함수 $$f(x)=\\begin{cases} ax-a-2 & (x \\ge 1) \\\\ 4 & (x < 1) \\end{cases}, \\quad g(x)=\\begin{cases} x^2+2x & (x \\ge 2) \\\\ 3x-b+1 & (x < 2) \\end{cases}$$ 에 대하여 함수 $f(x)g(x)$가 모든 실수 $x$에서 연속일 때, 상수 $a, b$에 대하여 $a+b$의 값을 구하시오. [4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "1. $x=1$에서 $f(x)$는 좌극한 $4$, 우극한 $-2$로 불연속이고 $g(x)$는 $3x-b+1$로 연속이다. 곱 $f(x)g(x)$가 $x=1$에서 연속이려면 $g(1)=0$이어야 하므로 $$3(1) - b + 1 = 0 \\implies b = 4$$ 이다.\n2. $x=2$에서 $g(x)$는 좌극한 $3(2)-4+1=3$, 우극한 $2^2+2(2)=8$로 불연속이고 $f(x)$는 $ax-a-2$로 연속이다. 곱 $f(x)g(x)$가 $x=2$에서 연속이려면 $f(2)=0$이어야 하므로 $$2a - a - 2 = 0 \\implies a = 2$$ 이다. 따라서 $a+b = 2+4 = 6$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속의 뜻 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 함수의 불연속점에서 상대 함수가 0이 되어야 곱함수가 연속임을 순차 적용하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "f의 불연속점 x=1에서 g(1)=0, g의 불연속점 x=2에서 f(2)=0이 되는 조건을 차례로 푼다.",
    "decisiveStep": "g(1)=4-b=0에서 b=4, f(2)=a-2=0에서 a=2를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속의 뜻",
      "l4": "구간에서의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUOUS_OPERATION_JUDGMENT",
      "why": "서로 다른 점에서 불연속인 두 함수의 곱의 연속 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": "구간",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "templateKey": "TPL_CONTINUITY_PRODUCT_ZERO_CANCELLATION"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_CUBIC_0_OVER_0_FACTOR_CANCEL",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "$\\lim_{x \\to -1} \\frac{x^3+3x^2+6x+4}{x+1}$의 값으로 옳은 것은? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$x=-1$일 때 분모와 분자가 모두 $0$이므로 분자를 조립제법 등으로 인수분해하면\n\n$$x^3+3x^2+6x+4 = (x+1)(x^2+2x+4)$$\n\n이다. 따라서 $x \\ne -1$에서 약분하면\n\n$$\\lim_{x \\to -1} (x^2+2x+4) = 1 - 2 + 4 = 3$$\n\n이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 조립제법으로 인수분해해 분모 인수를 소거하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "분자 삼차식을 (x+1)로 인수분해해 약분한 뒤 x=-1을 대입한다.",
    "decisiveStep": "(x+1)(x^2+2x+4)로 인수분해 후 x=-1을 대입해 3을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_FACTOR_CANCEL",
      "why": "삼차식 포함 0/0꼴 극한의 인수분해 및 약분"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": "약분",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_FACTOR_CANCEL",
    "rpmPrimaryRecordId": "H2-M2-RPM-002"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_CONT_BUT_NONDIFF_AT_ZERO",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "다음 중 $x=0$에서 연속이지만 미분가능하지 않은 함수는? [4점]",
    "choices": [
      "$f(x)=x^2|x|$",
      "$f(x)=\\frac{x}{|x|}$",
      "$f(x)=x|x|$",
      "$f(x)=|x|+x^2$",
      "$f(x)=3x^2-2$"
    ],
    "answer": "④",
    "solution": "* ① $x^2|x|$는 $x=0$에서 연속이고 좌·우미분계수가 모두 $0$으로 미분가능하다.\n* ② $\\frac{x}{|x|}$는 $x=0$에서 정의되지 않아 불연속이다.\n* ③ $x|x|$는 $x=0$에서 연속이고 좌·우미분계수가 모두 $0$으로 미분가능하다.\n* ④ $|x|+x^2$은 $\\lim_{x \\to 0}(|x|+x^2)=0=f(0)$으로 연속이지만, 우미분계수는 $\\lim_{h \\to 0+}\\frac{h+h^2}{h}=1$, 좌미분계수는 $\\lim_{h \\to 0-}\\frac{-h+h^2}{h}=-1$로 달라 미분가능하지 않다.\n* ⑤ 다항함수는 실수 전체에서 미분가능하다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값이 포함된 다섯 함수의 연속성과 좌·우미분계수를 구분해 판정하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "각 보기의 x=0 연속 여부와 좌·우미분계수 일치 여부를 확인해 |x|+x^2을 찾는다.",
    "decisiveStep": "|x|+x^2의 x=0 우미분계수 1과 좌미분계수 -1이 다름을 확인한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "x=0에서 연속성과 미분가능성의 포함 관계 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": "절댓값",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
    "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_POLY_DIVISIBLE_BY_SQUARED_FACTOR",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "다항식 $x^3+ax^2+b$가 $(x+2)^2$으로 나누어떨어질 때, 상수 $a-b$의 값으로 옳은 것은? [4점]",
    "choices": [
      "$7$",
      "$5$",
      "$3$",
      "$1$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "$f(x)=x^3+ax^2+b$라 하면 $f(x)$가 $(x+2)^2$으로 나누어떨어지므로 $f(-2)=0$이고 $f'(-2)=0$이다. $f'(x)=3x^2+2ax$이므로 $$f'(-2) = 12 - 4a = 0 \\implies a = 3$$ 이고, $f(-2) = -8 + 4a + b = 0$에 $a=3$을 대입하면 $$-8 + 12 + b = 0 \\implies b = -4$$ 이다. 따라서 $a-b = 3 - (-4) = 7$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱 인수로 나누어떨어질 조건을 f(-2)=0, f'(-2)=0으로 바꾸어 푸는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "인수 (x+2)^2을 가지므로 f(-2)=0과 f'(-2)=0을 연립해 a, b를 구한다.",
    "decisiveStep": "f'(-2)=12-4a=0에서 a=3, f(-2)=4+b=0에서 b=-4를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "완전제곱 인수를 갖는 삼차다항식의 미정계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": "인수",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
    "templateKey": "TPL_LOCAL_DERIVATIVE_CONSTRAINT_FUNCTION_DETERMINE",
    "rpmPrimaryRecordId": "H2-M2-RPM-108"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_SHIFTED_ARG_DERIV_LIMIT_PARAM",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "함수 $f(x)=x^3+ax^2+bx+2$가 $\\lim_{x \\to 4} \\frac{f(x-3)-4}{x^2-7x+12} = -3$을 만족시킬 때, $b-a$의 값으로 옳은 것은? [4점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "분모 $x^2-7x+12 = (x-3)(x-4)$가 $x \\to 4$일 때 $0$으로 수렴하므로 분자도 $0$으로 수렴해야 한다. 즉 $f(1)-4=0$이므로 $$1 + a + b + 2 = 4 \\implies a + b = 1$$ 이다. $4=f(1)$을 대입하고 $x-3=t$라 하면 $$\\lim_{x \\to 4} \\frac{f(x-3)-f(1)}{(x-4)(x-3)} = \\lim_{t \\to 1} \\frac{f(t)-f(1)}{t-1} \\cdot \\frac{1}{t} = f'(1) = -3$$ 이다. $f'(x)=3x^2+2ax+b$이므로 $f'(1) = 3 + 2a + b = -3 \\implies 2a + b = -6$이다. $a+b=1$과 연립하면 $a=-7$, $b=8$이므로 $b-a = 8 - (-7) = 15$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0/0꼴 수렴 조건과 미분계수 정의로의 극한 변형을 함께 적용해 연립방정식을 푸는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "0/0꼴 조건 f(1)=4와 x-3=t 치환에 의한 f'(1)=-3을 연립해 a, b를 구한다.",
    "decisiveStep": "a+b=1과 2a+b=-6을 연립해 a=-7, b=8을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "평행이동된 식의 0/0꼴 극한을 미분계수로 환원하여 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": "미분계수",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
    "templateKey": "TPL_DERIVATIVE_LIMIT_INFORMATION_SYSTEM",
    "rpmPrimaryRecordId": "H2-M2-RPM-109"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_F_TIMES_F_MINUS_X_CONT_AT_2",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "함수 $$f(x)=\\begin{cases} 3x+a & (x < 2) \\\\ -x+a^2 & (x \\ge 2) \\end{cases}$$ 에 대하여 함수 $f(x)f(-x)$가 $x=2$에서 연속이 되도록 하는 모든 실수 $a$의 값의 합을 구하시오. [4.5점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$x=2$ 근방에서 $-x < 2$이므로 $f(-x) = -3x+a$로 연속이고, $\\lim_{x \\to 2} f(-x) = f(-2) = a-6$이다. 한편 $f(x)$의 $x=2$에서의 좌극한은 $6+a$, 함숫값과 우극한은 $a^2-2$이다. 곱 $f(x)f(-x)$가 $x=2$에서 연속이 되려면 $$(6+a)(a-6) = (a^2-2)(a-6)$$ 이어야 한다. 정리하면 $(a-6)(a^2-a-8)=0$이다. $a^2-a-8=0$의 판별식 $D = 1+32 = 33 > 0$이고 $a=6$은 근이 아니므로 서로 다른 세 실근이 존재한다. 근과 계수의 관계에 의해 모든 실수 $a$의 합은 $6 + 1 = 7$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=2에서 f(-x)의 연속성을 파악하고 삼차방정식의 실근 판별 후 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "x=2에서 f(-x)가 연속임(값 a-6)을 이용해 좌우 극한 일치 방정식 (a-6)(a^2-a-8)=0을 세운다.",
    "decisiveStep": "(a-6)(a^2-a-8)=0에서 판별식 확인 후 근과 계수의 관계로 합 6+1=7을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "구간별 함수 f(x)와 f(-x)의 곱의 특정 점 연속 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": "이차방정식",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "templateKey": "TPL_CONTINUITY_PRODUCT_ZERO_CANCELLATION"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_PARABOLA_CHORD_Y_INTERCEPT_LIMIT",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "곡선 $y=\\frac{1}{2}x^2$ 위의 점 $\\mathrm{P}$에 대하여 $\\overline{\\mathrm{OP}}=\\overline{\\mathrm{OQ}}$인 점 $\\mathrm{Q}$를 $x$축의 양의 방향 위에 잡을 때, 두 점 $\\mathrm{P, Q}$를 지나는 직선이 $y$축과 만나는 점을 $\\mathrm{R}$이라 하자. 점 $\\mathrm{P}$가 곡선 $y=\\frac{1}{2}x^2$을 따라 원점 $\\mathrm{O}$에 한없이 가까워질 때, 점 $\\mathrm{R}$는 점 $(0, r)$에 한없이 가까워진다. 이때 $r$의 값을 구하시오. (단, 점 $\\mathrm{P}$는 제$1$사분면 위의 점이다.) [4.5점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "점 $\\mathrm{P}$의 좌표를 $\\left(t, \\frac{1}{2}t^2\\right)$ ($t > 0$)이라 하면 $\\overline{\\mathrm{OP}} = \\sqrt{t^2 + \\frac{1}{4}t^4} = t\\sqrt{1+\\frac{1}{4}t^2}$이므로 $\\mathrm{Q} = \\left(t\\sqrt{1+\\frac{1}{4}t^2}, 0\\right)$이다. 두 점 $\\mathrm{P, Q}$를 지나는 직선의 $y$절편 $r(t)$는\n\n$$r(t) = \\frac{\\frac{1}{2}t^2 \\cdot t\\sqrt{1+\\frac{1}{4}t^2}}{t\\sqrt{1+\\frac{1}{4}t^2} - t} = \\frac{\\frac{1}{2}t^2\\sqrt{1+\\frac{1}{4}t^2}}{\\sqrt{1+\\frac{1}{4}t^2} - 1}$$\n\n이다. 분모·분자에 $\\sqrt{1+\\frac{1}{4}t^2}+1$을 곱하여 유리화하면\n\n$$r(t) = \\frac{\\frac{1}{2}t^2\\sqrt{1+\\frac{1}{4}t^2}\\left(\\sqrt{1+\\frac{1}{4}t^2}+1\\right)}{\\frac{1}{4}t^2} = 2\\sqrt{1+\\frac{1}{4}t^2}\\left(\\sqrt{1+\\frac{1}{4}t^2}+1\\right)$$\n\n이다. 따라서 $t \\to 0+$일 때 $r = \\lim_{t \\to 0+} r(t) = 2 \\cdot 1 \\cdot (1+1) = 4$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 y=(1/2)x^2 위 점 P와 x축 위 점 Q(OP=OQ)의 극한 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "polynomial-spike-v1",
      "reason": "풀이에 필요한 관계를 현재 공식 엔진으로 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 좌표를 매개변수 t로 두고 직선의 y절편 식을 세운 뒤 무리식 유리화까지 수행하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "P(t, t^2/2)로 좌표를 설정하고 직선 PQ의 y절편을 t로 나타낸 뒤 유리화해 t->0+ 극한을 구한다.",
    "decisiveStep": "y절편 식을 유리화하여 2*sqrt(1+t^2/4)*(sqrt(1+t^2/4)+1)로 정리해 극한 4를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_RATIONALIZATION",
      "why": "도형 위의 동점에 의해 결정되는 직선의 절편 극한"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": "포물선",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_GEOMETRY_PARAMETERIZATION",
    "solutionImage": "assets/images/22_복성고_2학기_중간_고2_수학II_유사/q16-solution.svg",
    "solutionImageAlt": "점 P에서 원점까지의 거리만큼 x축에 Q를 잡는다. 곡선 위의 P와 Q를 지나는 점선이 y축과 R에서 만난다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "움직이는 점 P를 잡은 한 예.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_복성고_2학기_중간_고2_수학II_유사/q16-solution.plan.json"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_ABS_BOUNDARY_CONTINUITY_PM3",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "함수 $$f(x)=\\begin{cases} ax+b & (|x| \\ge 3) \\\\ \\frac{|x|-3}{|x^2-9|} & (|x| < 3) \\end{cases}$$ 가 모든 실수 $x$에서 연속일 때, $f(5)$의 값을 구하시오. [4.5점]",
    "choices": [
      "$-\\frac{1}{3}$",
      "$-\\frac{1}{4}$",
      "$-\\frac{1}{5}$",
      "$-\\frac{1}{6}$",
      "$\\frac{1}{6}$"
    ],
    "answer": "④",
    "solution": "$|x| < 3$일 때 $x^2-9 < 0$이므로 $|x^2-9| = 9-x^2 = (3-|x|)(3+|x|)$이다. 따라서 $|x| < 3$에서 $$f(x) = \\frac{|x|-3}{(3-|x|)(3+|x|)} = -\\frac{1}{3+|x|}$$ 이다. $x \\to 3-$와 $x \\to -3+$일 때의 극한값은 모두 $-\\frac{1}{6}$이므로 실수 전체에서 연속이 되려면 $$f(3) = 3a+b = -\\frac{1}{6}, \\qquad f(-3) = -3a+b = -\\frac{1}{6}$$ 이어야 한다. 두 식을 연립하면 $a=0$, $b=-\\frac{1}{6}$이므로 $f(5) = 5(0) - \\frac{1}{6} = -\\frac{1}{6}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 식의 부호를 벗겨 약분한 뒤 x=3과 x=-3 두 경계의 연속 조건을 연립하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "|x|<3에서 절댓값 분모 (3-|x|)(3+|x|)를 약분하고 x=±3 연속 조건을 연립한다.",
    "decisiveStep": "f(±3)=-1/6으로부터 3a+b=-1/6, -3a+b=-1/6을 풀어 a=0, b=-1/6을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "절댓값 구간별 함수의 양쪽 경계 연속 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": "구간",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
    "rpmPrimaryRecordId": "H2-M2-RPM-010"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_SIN_INTERSECTION_SUM_CUBIC_CONT",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "실수 $t$에 대하여 함수 $f(t)$는 다음과 같다.\n\n\n(가) $-1 \\le t < 1$일 때, 직선 $y=t$와 함수 $y=\\begin{cases} \\sin 2x & (0 \\le x \\le \\pi) \\\\ 1 & (x < 0 \\text{ 또는 } x > \\pi) \\end{cases}$의 그래프가 만나는 모든 점의 $x$좌표의 합이 $f(t)$이다. (나) $t < -1$ 또는 $t \\ge 1$일 때, $f(t)=f(-1)$이다.\n\n\n최고차항의 계수가 $1$인 삼차함수 $g(x)$에 대하여 함수 $f(x)g(x)$가 실수 전체의 집합에서 연속일 때, $g(3)$의 값은? [4.5점]",
    "choices": [
      "$24$",
      "$26$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "①",
    "solution": "$-1 \\le t < 1$에서 직선 $y=t$는 바깥 구간 $y=1$과 만나지 않으므로 $[0, \\pi]$에서 $y=\\sin 2x$와의 교점만 조사하면 된다.\n\n\n* $t=-1$: $\\sin 2x = -1$의 해는 $x = \\frac{3\\pi}{4}$뿐이므로 $f(-1) = \\frac{3\\pi}{4}$이다. 조건 (나)에 의해 $t < -1$과 $t \\ge 1$에서도 $f(t) = \\frac{3\\pi}{4}$이다.\n* $-1 < t < 0$: 두 교점의 $x$좌표는 $x = \\frac{3\\pi}{4}$에 대하여 대칭이므로 합은 $f(t) = \\frac{3\\pi}{2}$이다. $t=0$일 때도 교점이 $0, \\frac{\\pi}{2}, \\pi$이므로 $f(0) = \\frac{3\\pi}{2}$이다.\n* $0 < t < 1$: 두 교점의 $x$좌표는 $x = \\frac{\\pi}{4}$에 대하여 대칭이므로 합은 $f(t) = \\frac{\\pi}{2}$이다. 따라서 $f(x)$는 $x=-1, 0, 1$에서 불연속이다. 삼차함수 $g(x)$에 대해 $f(x)g(x)$가 실수 전체에서 연속이려면 $g(-1)=g(0)=g(1)=0$이어야 하므로 $g(x) = x(x+1)(x-1) = x^3-x$이다. 그러므로 $g(3) = 27 - 3 = 24$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "piecewise-discontinuous-spike-v1",
      "reason": "풀이에 필요한 관계를 현재 공식 엔진으로 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "t 범위에 따라 교점 x좌표 합 함수 f(t)를 직접 구성하고 3개의 불연속점을 찾아야 하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "y=t와 사인 그래프 교점의 x좌표 합 f(t)의 불연속점 {-1,0,1}을 구해 삼차함수 g(x)의 근으로 삼는다.",
    "decisiveStep": "f의 불연속점 t=-1,0,1을 찾아 g(x)=x(x+1)(x-1)을 확정한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUOUS_OPERATION_JUDGMENT",
      "why": "교점 좌표 합 함수의 불연속점을 삼차함수로 상쇄하는 연속 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": "삼차방정식",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "templateKey": "TPL_CONTINUITY_PRODUCT_ZERO_CANCELLATION",
    "solutionImage": "assets/images/22_복성고_2학기_중간_고2_수학II_유사/q18-solution.svg",
    "solutionImageAlt": "입력 t가 −1, 0, 1인 세 경계에서 닫힌 점과 열린 점을 구별한다. 왼쪽부터 높이는 3π/4, 3π/2, π/2, 3π/4이다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "왼쪽부터 높이는 3π/4, 3π/2, π/2, 3π/4이고 −1, 0, 1에서 점프한다.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_복성고_2학기_중간_고2_수학II_유사/q18-solution.plan.json"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_FUNCTIONAL_EQ_DERIV_4XY",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "미분가능한 함수 $f(x)$가 모든 실수 $x, y$에 대하여 $f(x+y)=f(x)+f(y)+4xy$를 만족시키고 $f'(3)=9$일 때, $f'(1)$의 값으로 옳은 것은? [4.5점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "주어진 식에 $x=y=0$을 대입하면 $f(0)=0$이다. 도함수의 정의에 의하여 $$f'(x) = \\lim_{h \\to 0} \\frac{f(x+h)-f(x)}{h} = \\lim_{h \\to 0} \\frac{f(h)+4xh}{h} = f'(0) + 4x$$ 이다. $f'(3) = f'(0) + 12 = 9$이므로 $f'(0) = -3$이다. 따라서 $f'(1) = -3 + 4(1) = 1$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수방정식을 도함수 정의에 대입해 f'(x)의 일차식 형태를 도출해야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "함수방정식 f(x+y)=f(x)+f(y)+4xy를 미분계수 정의에 대입해 f'(x)=4x+f'(0)을 유도한다.",
    "decisiveStep": "f'(x)=4x+f'(0)에 f'(3)=9를 대입해 f'(0)=-3, f'(1)=1을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분가능한 함수방정식에서 도함수 식 유도 후 함숫값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": "함수방정식",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
    "templateKey": "TPL_DERIVATIVE_RELATION_FUNCTION_DETERMINE"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_CUBIC_SMOOTH_SPLICE_CONSTANTS",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "삼차함수 $f(x)$에 대하여 실수 전체의 집합에서 미분가능한 함수 $g(x)$를 $$g(x)=\\begin{cases} 3 & (x \\ge 2) \\\\ f(x) & (-1 < x < 2) \\\\ -3 & (x \\le -1) \\end{cases}$$ 이라 할 때, $g(1)$의 값은 $\\frac{b}{a}$이다. $a+b$의 값으로 옳은 것은? (단, $a, b$는 서로소인 자연수이다.) [4.5점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "③",
    "solution": "$g(x)$가 $x=-1$과 $x=2$에서 미분가능하므로 연속성과 미분계수 일치 조건에 의하여 $$f(-1) = -3, \\quad f'(-1) = 0, \\quad f(2) = 3, \\quad f'(2) = 0$$ 이다. 삼차함수 $f(x)$의 도함수는 $x=-1, 2$를 근으로 갖는 이차식이므로 $f'(x) = 3A(x+1)(x-2) = 3A(x^2-x-2)$라 놓을 수 있다. 부정적분을 취하면 $f(x) = A\\left(x^3 - \\frac{3}{2}x^2 - 6x\\right) + D$이다.\n\n\n* $f(-1) = \\frac{7}{2}A + D = -3$\n* $f(2) = -10A + D = 3$ 두 식을 빼면 $\\frac{27}{2}A = -6$, 즉 $A = -\\frac{4}{9}$이고 $D = -3 - \\frac{7}{2}\\left(-\\frac{4}{9}\\right) = -\\frac{13}{9}$이다. 따라서 $g(1) = f(1) = -\\frac{4}{9}\\left(1 - \\frac{3}{2} - 6\\right) - \\frac{13}{9} = \\frac{26}{9} - \\frac{13}{9} = \\frac{13}{9}$이므로 $a=9, b=13$이고 $a+b = 22$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 경계의 연속과 미분가능 조건 4개를 모두 결합해 삼차함수의 계수를 유일하게 결정하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "x=-1, 2의 함숫값과 미분계수 0 조건으로 f'(x)=3A(x+1)(x-2)를 세워 계수를 결정한다.",
    "decisiveStep": "f(-1)=-3, f(2)=3 연립으로 A=-4/9, D=-13/9를 구해 f(1)=13/9를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "상수함수와 삼차함수를 매끄럽게 연결하는 미분가능 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": "미분가능",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
    "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
    "rpmPrimaryRecordId": "H2-M2-RPM-017"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_INF_AND_DERIV_LIMIT_CUBIC_DETERMINE",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "[서술형 1] 다항함수 $f(x)$가 $$\\lim_{x \\to \\infty}\\frac{f(x)-x^3}{x^2}=3, \\quad \\lim_{x \\to 1}\\frac{f(x)}{x-1}=4$$ 를 만족시킨다고 한다. $f(2)$의 값을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "11",
    "solution": "1. $\\lim_{x \\to \\infty}\\frac{f(x)-x^3}{x^2}=3$에서 $f(x)-x^3$은 최고차항이 $3x^2$인 이차식이어야 하므로 $$f(x) = x^3 + 3x^2 + ax + b$$ 로 놓을 수 있다.\n2. $\\lim_{x \\to 1}\\frac{f(x)}{x-1}=4$에서 분모가 $0$으로 수렴하므로 분자도 $0$으로 수렴해야 한다. 즉 $f(1)=0$이므로 $$1 + 3 + a + b = 0 \\implies a + b = -4$$ 이다.\n3. $f(1)=0$이므로 주어진 극한은 $f'(1) = 4$를 뜻한다. $f'(x) = 3x^2 + 6x + a$이므로 $$f'(1) = 3 + 6 + a = 4 \\implies a = -5$$ 이고, $b = -4 - (-5) = 1$이다. 따라서 $f(x) = x^3 + 3x^2 - 5x + 1$이므로 $f(2) = 8 + 12 - 10 + 1 = 11$이다. 정답은 $11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무한대 극한으로 차수·최고차 계수를 정하고 미분계수 정의로 나머지 두 계수를 구하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "무한대 극한으로 f(x)의 삼차·이차항을 정하고 x=1 극한에서 f(1)=0, f'(1)=4를 연립한다.",
    "decisiveStep": "f(x)=x^3+3x^2+ax+b에서 f(1)=0, f'(1)=4로 a=-5, b=1을 결정한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "무한대와 유한점 극한 조건을 결합한 다항함수 결정 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": "다항함수",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
    "templateKey": "TPL_DERIVATIVE_LIMIT_INFORMATION_SYSTEM",
    "rpmPrimaryRecordId": "H2-M2-RPM-109"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_DERIV_DEF_AND_COMMON_TANGENT_MULTI",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접점 조건"
    ],
    "content": "[서술형 2] 다음 물음에 답하시오. [총 10점] (1) 도함수의 정의를 식으로 나타내시오. [3점] (2) 도함수의 정의를 이용하여 $f(x)=x^2+5x$의 도함수를 구하시오. [3점] (3) 두 곡선 $y=x^2+ax-4$, $y=x^3+bx+c$가 점 $(1, -1)$에서 공통인 접선을 가질 때, 상수 $a, b, c$의 값과 그때의 접선의 방정식을 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $f'(x)=\\lim_{h \\to 0}\\frac{f(x+h)-f(x)}{h}$; (2) $2x+5$; (3) $a=2, b=1, c=-3, y=4x-5$",
    "solution": "(1) 함수 $y=f(x)$의 도함수 $f'(x)$의 정의는 $$f'(x) = \\lim_{h \\to 0} \\frac{f(x+h)-f(x)}{h}$$ 이다. (2) $f(x)=x^2+5x$에 대해 $$f'(x)=\\lim_{h\\to0}\\frac{(x+h)^2+5(x+h)-(x^2+5x)}{h}=\\lim_{h\\to0}(2x+h+5)=2x+5$$ 이다. (3) 두 곡선이 점 $(1, -1)$을 지나므로 $$1 + a - 4 = -1 \\implies a = 2, \\qquad 1 + b + c = -1 \\implies b + c = -2$$ 이다. 또한 $x=1$에서의 접선의 기울기가 같으므로 각 도함수 $2x+a$와 $3x^2+b$에 $x=1$을 대입하면 $$2 + a = 3 + b \\implies 4 = 3 + b \\implies b = 1$$ 이고, $c = -2 - 1 = -3$이다. 접선의 기울기는 $4$이고 점 $(1, -1)$을 지나므로 공통 접선의 방정식은 $$y + 1 = 4(x-1) \\iff y = 4x - 5$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도함수의 정의 유도부터 두 곡선의 공통접선 방정식까지 단계적으로 서술하는 중급 복합 문항이다.",
    "level": "중",
    "primaryMethod": "도함수 정의식과 이차식 극한 계산 후, 두 곡선의 교점 및 기울기 일치 조건으로 공통접선을 구한다.",
    "decisiveStep": "a=2, b+c=-2 및 x=1 기울기 2+a=3+b=4로부터 b=1, c=-3과 y=4x-5를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
      "why": "도함수 정의 서술과 한 점에서의 공통접선 조건 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_수학II_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": "공통접선",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_TANGENT_DERIVATIVE",
    "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
    "rpmPrimaryRecordId": "H2-M2-RPM-020"
  }
];
