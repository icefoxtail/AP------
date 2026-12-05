/* 2022학년도 금당고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "22_금당고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "22_금당고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "22_금당고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/22_금당고_2학기_중간_고2_수학II.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "수학II",
  "curriculum": "2015",
  "questionCount": 20,
  "totalScore": 100.0,
  "generatedAt": "2026-11-21"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "conceptClusterKey": "CC_POLY_LIMIT_DIRECT_7",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "$\\lim_{x\\to 3}(4x-5)$의 값은? [4.0점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "다항식은 연속이므로 직접 대입하면 $\\lim_{x\\to 3}(4x-5) = 4(3) - 5 = 7$이다. 정답은 ②이다.",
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
    "difficultyReason": "일차식에 x=3을 바로 대입하는 가장 기초적인 극한 문항이다.",
    "level": "하",
    "primaryMethod": "일차식의 x->3 극한을 연속성을 이용해 직접 대입으로 계산한다.",
    "decisiveStep": "4×3 - 5 = 7을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": null,
      "why": "일차다항식의 극한 직접 대입 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q01",
      "format": "객관식",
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
    "hold": ""
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "conceptClusterKey": "CC_GRAPH_LIMIT_AND_RIGHT_SUM6",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "함수 $f$는 $xle 2$일 때 $f(x)=x+3$, $x>2$일 때 $f(x)=2x$이다. 이때 $\\lim_{x\\to -1}f(x) + \\lim_{x\\to 2+}f(x)$의 값은? [4.0점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$x$가 $-1$에 가까우면 $f(x)=x+3$이므로 $\\lim_{x\\to -1}f(x)=2$이다. $x>2$에서는 $f(x)=2x$이므로 $\\lim_{x\\to 2+}f(x)=4$이다. 따라서 합은 $2+4=6$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 함수 y=f(x)의 극한값·우극한 판독용 좌표평면 그래프가 필요하다.",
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
    "difficultyReason": "그래프의 열린 점과 채워진 점을 구별해 극한과 우극한을 읽는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "그래프에서 x=-1의 극한값 2와 x=2의 우극한값 4를 읽어 합산한다.",
    "decisiveStep": "2 + 4 = 6을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "그래프에서 극한값과 우극한값 읽기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q02",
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
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_RATIONAL_DIRECT_LIMIT_0",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "$\\lim_{x\\to -3}\\dfrac{x^2+x-6}{x-1}$의 값은? [4.0점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$x=-3$에서 분모가 $-4 \\ne 0$이므로 직접 대입하면 $\\dfrac{9-3-6}{-3-1} = \\dfrac{0}{-4} = 0$이다. 정답은 ①이다.",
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
    "difficultyReason": "분모가 0이 아니므로 바로 대입해 극한값을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분모가 0이 아닌 유리식 극한이므로 x=-3을 직접 대입해 계산한다.",
    "decisiveStep": "(9-3-6)/(-4) = 0을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": null,
      "why": "분모가 0이 아닌 점에서의 유리함수 극한"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": "대입",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "CC_QUAD_DERIV_PARAM_A3",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "함수 $f(x)=ax^2+6x-1$에서 $f'(1)=12$일 때, 상수 $a$의 값을 구하면? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$f'(x) = 2ax + 6$이므로 $f'(1) = 2a + 6 = 12 \\implies 2a = 6 \\implies a = 3$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수를 미분하고 x=1을 대입해 일차방정식을 푸는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "이차함수의 도함수 f'(x)=2ax+6에 x=1을 대입해 2a+6=12를 푼다.",
    "decisiveStep": "2a + 6 = 12에서 a = 3을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "이차함수의 미분계수 조건으로 계수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q04",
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
    "hold": ""
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_TWO_BOUNDARY_CONT_SUM_M5",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "함수 $f(x) = \\begin{cases} ax-1 & (x \\le -1 \\text{ 또는 } x \\ge 2) \\\\ x^2-3x+b & (-1 < x < 2) \\end{cases}$가 실수 전체의 집합에서 연속이 되도록 하는 상수 $a, b$에 대하여 $a+b$의 값은? [4.2점]",
    "choices": [
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$"
    ],
    "answer": "⑤",
    "solution": "$x=-1$에서 연속이므로 $-a-1 = 1+3+b \\implies b = -a-5$이다. $x=2$에서 연속이므로 $4-6+b = 2a-1 \\implies b = 2a+1$이다. 두 식을 연립하면 $-a-5 = 2a+1 \\implies 3a = -6 \\implies a = -2,\\ b = -3$이다. 따라서 $a+b = -5$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "x=-1과 x=2 두 경계에서 연속 방정식을 세워 연립하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "두 경계 x=-1과 x=2에서의 좌·우극한 일치 조건을 연립해 a=-2, b=-3을 구한다.",
    "decisiveStep": "b=-a-5와 b=2a+1을 연립해 a+b=-5를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "두 경계점을 갖는 구간별 함수의 연속 조건 연립"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q05",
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
    "hold": ""
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_DERIV_DEF_3F3_12",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "다항함수 $f(x)$에 대하여 $f'(3)=4$일 때, $\\lim_{h\\to 0}\\dfrac{f(3+3h)-f(3)}{h}$의 값을 구하면? [4.2점]",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$20$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$\\lim_{h\\to 0}\\dfrac{f(3+3h)-f(3)}{h} = 3\\lim_{h\\to 0}\\dfrac{f(3+3h)-f(3)}{3h} = 3f'(3) = 3 \\times 4 = 12$이다. 정답은 ②이다.",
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
    "difficultyReason": "3h 증분에 맞춰 3을 곱해 3f'(3)을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분모·분자에 3을 맞추어 미분계수의 정의 3f'(3)으로 변형해 계산한다.",
    "decisiveStep": "3f'(3) = 3 × 4 = 12를 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분계수의 정의식 계수 맞춤 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": "극한",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_SUBST_FACTOR_3",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "함수 $f(x)$에 대하여 $\\lim_{x\\to 0}\\dfrac{f(x)}{x} = 18$일 때, $\\lim_{x\\to 2}\\dfrac{f(x-2)}{x^2+2x-8}$의 값은? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$2.5$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$t = x - 2$로 치환하고 분모를 인수분해하면 $x^2+2x-8 = (x-2)(x+4)$이므로 $$\\lim_{x\\to 2}\\dfrac{f(x-2)}{(x-2)(x+4)} = \\lim_{t\\to 0}\\dfrac{f(t)}{t}\\cdot\\dfrac{1}{t+6} = 18 \\times \\dfrac{1}{6} = 3$$ 정답은 ④이다.",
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
    "difficultyReason": "분모를 인수분해해 f(x-2)/(x-2) 꼴을 분리한 뒤 극한값을 대입하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "분모를 (x-2)(x+4)로 인수분해하고 t=x-2 치환으로 주어진 극한 18을 대입한다.",
    "decisiveStep": "18 × (1/6) = 3을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "치환과 인수분해를 결합한 극한값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": "치환",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_TANGENT_AT_1_1_SUM1",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "곡선 $y=x^3+4x^2-9x+5$ 위의 점 $(1, 1)$에서의 접선의 방정식을 $y=mx+n$이라 할 때, 상수 $m, n$에 대하여 $m+n$의 값을 구하면? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$y' = 3x^2 + 8x - 9$이므로 $x=1$에서의 접선의 기울기는 $m = 3 + 8 - 9 = 2$이다. 접선의 방정식은 $y - 1 = 2(x - 1) \\implies y = 2x - 1$이므로 $n = -1$이고 $m + n = 2 + (-1) = 1$이다. 정답은 ①이다.",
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
    "difficultyReason": "곡선 위의 점이 주어져 미분계수와 직선 방정식을 바로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "도함수 y'(1)=2를 기울기로 하여 점 (1,1)을 지나는 접선의 방정식을 구한다.",
    "decisiveStep": "y=2x-1에서 m+n = 2-1 = 1을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "곡선 위의 점에서의 접선의 방정식 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": "기울기",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_TANGENT_YINT_55_A27",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접점 조건"
    ],
    "content": "직선 $y=ax+55$가 곡선 $y=x^3+1$에 접할 때, 상수 $a$의 값을 구하면? [4.2점]",
    "choices": [
      "$9$",
      "$18$",
      "$27$",
      "$36$",
      "$45$"
    ],
    "answer": "③",
    "solution": "접점의 $x$좌표를 $t$라 하면 접선의 기울기는 $3t^2$이므로 접선의 방정식은 $$y - (t^3 + 1) = 3t^2(x - t) \\implies y = 3t^2 x - 2t^3 + 1$$ $y$절편이 $55$이므로 $-2t^3 + 1 = 55 \\implies t^3 = -27 \\implies t = -3$이다. 따라서 $a = 3t^2 = 3(-3)^2 = 27$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점을 t로 놓고 y절편 조건에서 삼차방정식 t^3=-27을 풀어 기울기를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "접점 (t, t^3+1)에서의 접선 식 y=3t^2 x - 2t^3 + 1의 y절편을 55로 두어 t=-3을 구한다.",
    "decisiveStep": "-2t^3+1=55에서 t=-3, a=3t^2=27을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
      "why": "접선의 y절편 조건으로 접점과 기울기 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": "접점",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_SQUEEZE_SUM_DIFF_5",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "세 함수 $f(x), g(x), h(x)$가 임의의 실수 $x$에 대하여 다음 조건을 만족시킬 때, $\\lim_{x\\to a}g(x)$의 값을 구하면? [4.2점]\n\n\n(가) $f(x) \\le g(x) \\le h(x)$ (나) $\\lim_{x\\to a}(f(x)-h(x)) = 0$, $\\lim_{x\\to a}(f(x)+h(x)) = 10$",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "(나)의 두 식을 더하고 빼면 $\\lim_{x\\to a}f(x) = \\lim_{x\\to a}h(x) = 5$이다. (가)에 의하여 함수의 극한의 대소 관계로 $\\lim_{x\\to a}g(x) = 5$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "두 극한식을 연립해 양 끝 함수의 극한을 구한 뒤 대소 관계를 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "f-h와 f+h의 극한을 연립해 lim f = lim h = 5를 구한 뒤 샌드위치 정리를 적용한다.",
    "decisiveStep": "lim f = lim h = 5로부터 lim g = 5를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "합·차 극한 조건과 극한의 대소 관계 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q10",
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
    "hold": ""
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_IVT_MIN_ROOTS_2",
    "category": "함수의 연속 > 연속함수의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속함수의 성질",
      "사잇값 정리"
    ],
    "content": "연속함수 $f(x)$에 대하여 $f(-1)=1$, $f(0)=-3$, $f(1)=2$, $f(2)=3$을 만족시킬 때, 방정식 $f(x)=x$는 열린구간 $(-1, 2)$에서 $n$개의 실근을 갖는다. $n$의 최솟값은? [4.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$F(x) = f(x) - x$라 하면 $F(-1) = 2 > 0,\\ F(0) = -3 < 0,\\ F(1) = 1 > 0,\\ F(2) = 1 > 0$이다. 부호가 바뀌는 구간은 $(-1, 0)$과 $(0, 1)$의 $2$개이므로 사잇값 정리에 의해 $n\\ge 2$이다. 실제로 $F(x)$를 $x\\le 0$에서 $-5x-3$, $0<x<1$에서 $4x-3$, $x\\ge 1$에서 $1$로 두면 연속이고 주어진 네 점의 값을 만족한다. $f(x)=F(x)+x$일 때 열린구간 $(-1,2)$에서 $F(x)=0$의 해가 정확히 두 개이므로 최솟값은 $2$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속함수의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "F(x)=f(x)-x의 부호 변화 횟수로 최소 실근 개수를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "F(x)=f(x)-x의 부호가 바뀌는 구간 (-1,0), (0,1)을 사잇값 정리로 찾아 최솟값 2를 구한다.",
    "decisiveStep": "부호 변화가 2회이므로 최소 실근 개수는 2이다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속함수의 성질",
      "l4": "사잇값 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "사잇값 정리를 이용한 방정식 f(x)=x의 최소 실근 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": "실근",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_PROD_CONT_SHIFT_A_SUM10",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "함수 $f(x) = \\begin{cases} x+2 & (x \\le 0) \\\\ -\\dfrac{1}{2}x+6 & (x > 0) \\end{cases}$에 대하여 함수 $f(x)f(x-a)$가 $x=a$에서 연속이 되도록 하는 모든 실수 $a$의 값의 합은? [4.8점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$f(x)$는 $x=0$에서만 불연속이다($f(0)=2,\\ \\lim_{x\\to 0+}f(x)=6$).\n\n\n* $a=0$일 때: $f(x)^2$의 $x=0$ 좌·우극한이 $4 \\ne 36$이므로 불연속이다.\n* $a \\ne 0$일 때: $f(x)$는 $x=a$에서 연속이므로 $f(x)f(x-a)$가 $x=a$에서 연속이려면 $f(a)=0$이어야 한다. $a < 0$이면 $a+2=0 \\implies a=-2$, $a > 0$이면 $-\\dfrac{1}{2}a+6=0 \\implies a=12$이다. 따라서 모든 $a$의 합은 $-2 + 12 = 10$이다. 정답은 ④이다.",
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
    "difficultyReason": "a=0일 때 두 인수가 동시에 불연속이 되는 경우를 배제하고 f(a)=0을 풀어야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "f(x-a)가 불연속인 x=a에서 앞 인수 f(a)=0이 되어야 함과 a=0 예외를 확인해 해를 구한다.",
    "decisiveStep": "a=-2와 a=12를 구해 합 10을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "평행이동된 불연속 함수와의 곱이 이동점에서 연속일 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": "경우분류",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_PIECEWISE_LIM_CONT_F4_69",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "다항함수 $f(x)$에 대하여 함수 $g(x)$를 $$g(x) = \\begin{cases} \\dfrac{f(x)-x^3}{x-3} & (x > 3) \\\\ 4 & (x \\le 3) \\end{cases}$$ 라고 하자. 함수 $g(x)$는 실수 전체의 집합에서 연속이고, $\\lim_{x\\to\\infty}\\dfrac{g(x)}{x} = 1$일 때, $f(4)$의 값은? [4.8점]",
    "choices": [
      "$69$",
      "$71$",
      "$73$",
      "$75$",
      "$77$"
    ],
    "answer": "①",
    "solution": "$\\lim_{x\\to\\infty}\\dfrac{g(x)}{x}=1$이므로 $f(x) = x^3 + x^2 + ax + b$이다. $x=3$에서 연속이므로 분자 $f(3)-27=0 \\implies 9 + 3a + b = 0$이고, 약분 후 극한이 $4$이므로 $$\\lim_{x\\to 3+}\\dfrac{x^2+ax+b}{x-3} = 6 + a = 4 \\implies a = -2,\\ b = -3$$ 따라서 $f(x) = x^3 + x^2 - 2x - 3$이므로 $f(4) = 64 + 16 - 8 - 3 = 69$이다. 정답은 ①이다.",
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
    "difficultyReason": "무한대 극한과 x=3에서의 0/0 연속 조건을 순차 적용해 다항식을 확정하는 문항이다.",
    "level": "중",
    "primaryMethod": "무한대 극한으로 f(x)-x^3을 이차식으로 정하고 x=3 연속 조건으로 미정계수 a, b를 구한다.",
    "decisiveStep": "9+3a+b=0과 6+a=4에서 f(4)=69를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "무한대 성장률과 경계 연속 조건을 결합한 삼차함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q13",
      "format": "객관식",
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
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_POLY_ID_DERIV_EQ_M15",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "다항함수 $f(x)$가 모든 실수 $x$에 대하여 $$f(x) = 2xf'(x) + 6x^2 + 2x - 3$$ 을 만족시킬 때, $f(2)$의 값을 구하면? [4.8점]",
    "choices": [
      "$-19$",
      "$-17$",
      "$-15$",
      "$-13$",
      "$-11$"
    ],
    "answer": "③",
    "solution": "최고차항 비교에 의해 $f(x) = ax^2 + bx + c$로 놓으면 $f'(x) = 2ax + b$이므로 $$ax^2 + bx + c = (4a+6)x^2 + (2b+2)x - 3$$ 계수를 비교하면 $a = -2,\\ b = -2,\\ c = -3$이므로 $f(2) = -8 - 4 - 3 = -15$이다. 정답은 ③이다.",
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
    "difficultyReason": "다항식의 차수를 판별하고 계수비교법으로 모든 계수를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "항등식의 최고차항 차수를 비교해 f(x)를 이차식으로 놓고 계수비교로 결정한다.",
    "decisiveStep": "a=-2, b=-2, c=-3에서 f(2)=-15를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "도함수가 포함된 다항식 항등식의 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": "계수비교",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_GEOM_LIMIT_CD_AT_5",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "직선 $y=\\sqrt{2}x$ 위의 점 $\\mathrm{A}(t, \\sqrt{2}t)\\ (t>0)$과 $x$축 위의 점 $\\mathrm{B}(2t, 0)$이 있다. 선분 $\\mathrm{AB}$의 중점을 $\\mathrm{C}$라 하고, 점 $\\mathrm{C}$를 지나고 선분 $\\mathrm{AB}$에 수직인 직선이 직선 $x=2t$와 만나는 점을 $\\mathrm{D}$라 하자. 선분 $\\mathrm{CD}$의 길이를 $f(t)$라 할 때, $$\\lim_{t\\to 5}\\dfrac{t^2-25}{f(t)-\\dfrac{5\\sqrt{6}}{4}} = \\dfrac{m}{n}\\sqrt{6}$$ 이다. $m+n$의 값을 구하면? (단, $m, n$은 서로소인 자연수이다.) [4.8점]",
    "choices": [
      "$19$",
      "$20$",
      "$21$",
      "$22$",
      "$23$"
    ],
    "answer": "⑤",
    "solution": "중점 $\\mathrm{C}\\left(\\dfrac{3t}{2}, \\dfrac{\\sqrt{2}t}{2}\\right)$에서 $\\mathrm{AB}$의 기울기 $-\\sqrt{2}$에 수직인 직선 $\\mathrm{CD}$의 기울기는 $\\dfrac{1}{\\sqrt{2}}$이다. $x$좌표 증가량 $\\dfrac{t}{2}$에 대해 $y$좌표 증가량은 $\\dfrac{t}{2\\sqrt{2}}$이므로 $$f(t) = \\overline{\\mathrm{CD}} = \\sqrt{\\left(\\dfrac{t}{2}\\right)^2 + \\left(\\dfrac{t}{2\\sqrt{2}}\\right)^2} = \\dfrac{\\sqrt{6}}{4}t$$ 따라서 $$\\lim_{t\\to 5}\\dfrac{(t-5)(t+5)}{\\dfrac{\\sqrt{6}}{4}(t-5)} = \\dfrac{40}{\\sqrt{6}} = \\dfrac{20}{3}\\sqrt{6}$$ $m=20,\\ n=3$이므로 $m+n = 23$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선 y=sqrt(2)x 위 점 A와 x축 위 점 B, 수직이등분선 좌표평면 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건으로 선분 CD의 길이를 t의 일차식으로 구한 뒤 0/0 극한과 유리화를 수행해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "중점 C와 수직선분 CD의 길이 f(t)=(sqrt(6)/4)t를 구해 t->5 극한을 계산한다.",
    "decisiveStep": "40/sqrt(6) = (20/3)sqrt(6)에서 m+n=23을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": null,
      "why": "도형의 길이 함수를 세워 0/0 극한값 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": "거리",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_FUNC_EQ_DERIV_DEF_3",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "미분가능한 함수 $f(x)$가 다음 조건을 만족시킬 때, $f'(0)$의 값을 구하면? [4.8점]\n\n\n(가) 모든 실수 $x, y$에 대하여 $f(x+y)-f(x)-f(y)-2xy+3=0$ (나) $\\lim_{x\\to 1}\\dfrac{f(x)-f(1)}{x-1}=5$",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "(가)에 $x=y=0$을 대입하면 $f(0) = 3$이다. 도함수의 정의에 의하여 $$f'(x) = \\lim_{h\\to 0}\\dfrac{f(x+h)-f(x)}{h} = \\lim_{h\\to 0}\\dfrac{f(h)+2xh-3}{h} = f'(0) + 2x$$ (나)에서 $f'(1) = 5$이므로 $f'(0) + 2 = 5 \\implies f'(0) = 3$이다. 정답은 ②이다.",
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
    "difficultyReason": "f(0)=3을 구한 뒤 도함수의 정의식에 대입해 f'(x)=f'(0)+2x를 유도해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "도함수의 정의에 함수방정식을 대입해 f'(x)=f'(0)+2x를 구한 뒤 f'(1)=5로 f'(0)을 계산한다.",
    "decisiveStep": "f'(1) = f'(0) + 2 = 5에서 f'(0) = 3을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "함수방정식에 도함수의 정의를 적용해 미분계수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": "도함수",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_FLOOR_LIMIT_SUM_10",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "[단답형 1] $\\lim_{x\\to 0}[4-|x|] + \\lim_{x\\to -2+}\\dfrac{x^2-4[x]}{x-2[x-1]} + \\lim_{x\\to 1}[-x^2+2x+4]$의 값을 구하시오. (단, $[x]$는 $x$보다 크지 않은 최대의 정수이다.) [5.0점]",
    "choices": [],
    "answer": "10",
    "solution": "* $\\lim_{x\\to 0}[4-|x|] = 3$ ($4-|x|$가 $4$보다 작은 쪽에서 $4$로 수렴)\n* $x\\to -2+$일 때 $-2 < x < -1$이므로 $[x]=-2,\\ [x-1]=-3$이고 $\\dfrac{(-2)^2 - 4(-2)}{-2 - 2(-3)} = \\dfrac{12}{4} = 3$\n* $-x^2+2x+4 = 5 - (x-1)^2$이 $5$보다 작은 쪽에서 $5$로 수렴하므로 $\\lim_{x\\to 1}[-x^2+2x+4] = 4$ 따라서 구하는 합은 $3 + 3 + 4 = 10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가우스 기호 내부 식의 수렴 방향을 모두 정확히 판정해야 하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "가우스 기호 안의 식이 정수에 접근하는 방향(작은 쪽/큰 쪽)을 판별해 각 극한값을 계산한다.",
    "decisiveStep": "3 + 3 + 4 = 10을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "가우스 기호가 포함된 세 극한값의 합 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q17",
      "format": "서답형",
      "slots": {
        "given": "극한",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_TWO_CUBIC_RATIO_F5_12",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "[단답형 2] 최고차항의 계수가 $1$인 두 삼차함수 $f(x), g(x)$가 다음 조건을 만족시킨다.\n\n\n(가) $f(1)=0$ (나) $\\lim_{x\\to n}\\dfrac{g(x)}{f(x)} = (n-1)(n-2)\\ (n=1, 2, 3, 4)$\n\n\n$f(5)$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "12",
    "solution": "$f(1)=0$이고 $\\lim_{x\\to 1}\\dfrac{g(x)}{f(x)}=0$이므로 $g(x)$는 $(x-1)^2$을 인수로 가지며, $n=2$에서도 극한이 $0$이므로 $g(2)=0$이다($f(2)=0$이면 $g$가 $4$차 이상이 되어 모순). 즉 $g(x)=(x-1)^2(x-2)$이다.\n\n\n* $n=3$: $\\dfrac{g(3)}{f(3)} = 2 \\implies f(3) = \\dfrac{4}{2} = 2$\n* $n=4$: $\\dfrac{g(4)}{f(4)} = 6 \\implies f(4) = \\dfrac{18}{6} = 3$ $f(x)=x^3+ax^2+bx+c$에 $f(1)=0,\\ f(3)=2,\\ f(4)=3$을 대입하면 $a=-8,\\ b=20,\\ c=-13$이므로 $$f(5) = 125 - 200 + 100 - 13 = 12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차수 제한으로 g(x)의 인수를 유일하게 확정하고 나머지 함숫값 조건으로 f(x) 계수를 연립해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "n=1,2 극한이 0임을 이용해 g(x)=(x-1)^2(x-2)를 확정하고 n=3,4 함숫값으로 f(x)를 연립한다.",
    "decisiveStep": "f(1)=0, f(3)=2, f(4)=3으로 f(x)를 구해 f(5)=12를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "네 점의 극한 조건으로 두 삼차다항식 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": "삼차함수",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_POLY_DERIV_SQ_EQ_F2_4",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "[서술형 1] 다항함수 $f(x)$가 다음 조건을 모두 만족시킬 때, $f(2)$의 값을 구하시오. [10.0점]\n\n\n(가) 모든 실수 $x$에 대하여 ${f'(x)}^2 = f(x)$이다. (나) $f'(0) = -3$",
    "choices": [],
    "answer": "4",
    "solution": "$f'(0)=-3 \\ne 0$이므로 $f(x)$는 상수함수가 아니다. $f$가 $n$차 다항식이면 $2(n-1)=n \\implies n=2$이다. $f(x) = ax^2 + bx + c$ ($a \\ne 0$)라 하면 $(2ax+b)^2 = ax^2 + bx + c$이므로 $4a^2 = a \\implies a = \\dfrac{1}{4}$이다. $f'(0) = b = -3$이므로 $f'(x) = \\dfrac{1}{2}x - 3$이고, $f(x) = {f'(x)}^2 = \\left(\\dfrac{1}{2}x - 3\\right)^2$이다. 따라서 $f(2) = (1 - 3)^2 = 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에서 다항식 차수를 먼저 결정하고 계수비교로 함수를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "{f'(x)}^2=f(x)에서 차수 n=2를 구하고 최고차항 계수비교로 a=1/4, f'(0)=-3으로 f(x)를 확정한다.",
    "decisiveStep": "f(x) = (x/2 - 3)^2에서 f(2) = 4를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "도함수의 제곱이 원함수와 같은 다항식 결정 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": "계수비교",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_COMMON_TANGENT_CONT_G8_15",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "[서술형 2] 두 원 $x^2+y^2=1$, $(x-4)^2+y^2=r^2\\ (r>0)$에 동시에 접하는 직선의 개수를 $f(r)$이라 하자. [총 10.0점]\n\n\n(1) 함수 $f(r)$을 구하시오. [5.0점] (2) 최고차항의 계수가 $1$인 이차함수 $g(r)$에 대하여 함수 $f(r)g(r)$가 양의 실수 전체의 집합에서 연속일 때, $g(8)$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "(1) 0<r<3: 4, r=3: 3, 3<r<5: 2, r=5: 1, r>5: 0  (2) 15",
    "solution": "(1) 두 원의 중심거리는 $4$이고 반지름은 $1$과 $r$이다.\n\n\n* $0 < r < 3$ ($1+r < 4$): 서로 외부 $\\implies f(r) = 4$\n* $r = 3$ ($1+r = 4$): 외접 $\\implies f(r) = 3$\n* $3 < r < 5$ ($|r-1| < 4 < r+1$): 두 점에서 만남 $\\implies f(r) = 2$\n* $r = 5$ ($r-1 = 4$): 내접 $\\implies f(r) = 1$\n* $r > 5$ ($r-1 > 4$): 포함 $\\implies f(r) = 0$\n\n\n(2) $f(r)$은 $r=3$과 $r=5$에서 불연속이므로 $f(r)g(r)$가 연속이려면 $g(3)=0,\\ g(5)=0$이어야 한다. 따라서 $g(r) = (r-3)(r-5)$이므로 $g(8) = 5 \\times 3 = 15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 중심거리와 반지름 합·차로 구간별 불연속 함수 f(r)을 직접 구성하고 연속 조건으로 g(r)을 정하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "두 원의 위치 관계에 따른 공통접선 개수 함수 f(r)의 불연속점 r=3, 5를 g(r)의 근으로 정한다.",
    "decisiveStep": "g(r)=(r-3)(r-5)에서 g(8)=15를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "두 원의 공통접선 개수 함수와 곱함수의 연속 조건 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_수학II_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": "이차함수",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
