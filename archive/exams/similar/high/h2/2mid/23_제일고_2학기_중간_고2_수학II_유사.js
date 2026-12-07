/* 2023학년도 제일고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "23_제일고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "23_제일고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "23_제일고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_제일고_2학기_중간_고2_수학II.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "수학II",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100.0,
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
    "conceptClusterKey": "CC_GRAPH_ONE_SIDED_LIMIT_SUM6",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "함수 $f$의 그래프는 점 $(-1,1)$을 지나고, $x$가 $-1$보다 큰 쪽에서 $-1$에 가까워질 때 $( -1,3)$에, $x$가 $1$보다 작은 쪽에서 $1$에 가까워질 때 $(1,2)$에 가까워진다. 이때 $\\lim_{x\\to -1+}f(x)+f(-1)+\\lim_{x\\to 1-}f(x)$의 값은? [3.5점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "주어진 조건에서\n\n\n* $x \\to -1+$일 때 $f(x) \\to 3$이므로 $\\lim_{x\\to -1+}f(x) = 3$\n* 그래프가 점 $(-1,1)$을 지나므로 $f(-1) = 1$\n* $x \\to 1-$일 때 $f(x) \\to 2$이므로 $\\lim_{x\\to 1-}f(x) = 2$ 따라서 구하는 합은 $3 + 1 + 2 = 6$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 함수 y=f(x)의 좌극한·우극한·함숫값 판독용 좌표평면 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q01"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q01"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 그래프에서 좌극한, 우극한, 함숫값을 직접 읽고 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 조건에서 x=-1의 우극한 3, 함숫값 1, x=1의 좌극한 2를 각각 읽어 더한다.",
    "decisiveStep": "3 + 1 + 2 = 6을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "그래프에서 좌극한·우극한과 함숫값 읽기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_SQUEEZE_INF_6",
    "category": "함수의 극한 > 무한대에서의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "무한대에서의 극한",
      "다항·유리함수"
    ],
    "content": "함수 $f(x)$가 모든 양의 실수 $x$에 대하여 $\\dfrac{6x-5}{x} < f(x) < \\dfrac{6x^2+2x+7}{x^2}$을 만족시킬 때, 극한값 $\\lim_{x\\to\\infty}f(x)$는? [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$x \\to \\infty$일 때 $$\\lim_{x\\to\\infty}\\dfrac{6x-5}{x} = \\lim_{x\\to\\infty}\\left(6-\\dfrac{5}{x}\\right) = 6$$ $$\\lim_{x\\to\\infty}\\dfrac{6x^2+2x+7}{x^2} = \\lim_{x\\to\\infty}\\left(6+\\dfrac{2}{x}+\\dfrac{7}{x^2}\\right) = 6$$ 함수의 극한의 대소 관계에 의하여 $\\lim_{x\\to\\infty}f(x) = 6$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무한대에서의 극한 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝 유리식의 최고차항 계수비만 읽으면 바로 답이 나오는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "부등식 양 끝 유리식의 무한대 극한이 모두 6임을 확인해 샌드위치 정리를 적용한다.",
    "decisiveStep": "양 끝 극한이 6으로 같으므로 lim f(x) = 6이다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "무한대에서의 극한",
      "l4": "다항·유리함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "부등식 양 끝 식의 극한으로 끼인 함수 극한 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_LIMIT_SQUEEZE",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_0_OVER_0_PARAM_3",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "$\\lim_{x\\to 1}\\dfrac{x^2+ax+b}{x^3-1}=3$일 때, $a+b$의 값은? (단, $a, b$는 상수이다.) [3.7점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$x \\to 1$일 때 분모 $x^3-1 \\to 0$이고 극한값이 존재하므로 분자도 $0$으로 수렴해야 한다. $$1 + a + b = 0 \\implies a + b = -1$$ (참고: $b = -1-a$를 대입하면 $\\lim_{x\\to 1}\\dfrac{x+1+a}{x^2+x+1} = \\dfrac{2+a}{3} = 3$에서 $a=7,\\ b=-8$이므로 $a+b=-1$이다.) 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0/0 꼴 수렴 조건 1+a+b=0만으로도 합을 구할 수 있는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분모가 0으로 수렴하므로 분자에 x=1을 대입해 1+a+b=0을 얻고 인수분해로 a, b를 확인한다.",
    "decisiveStep": "1+a+b=0에서 a+b=-1을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "0/0꼴 극한값 조건에서 미정계수 합 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
    "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_CUBIC_TANGENT_SLOPE_AT_M1",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "삼차함수 $f(x)=x^3+2x^2-5x+1$의 그래프 위의 점 $(-1, 7)$에서의 접선의 기울기는? [3.8점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "③",
    "solution": "$f'(x) = 3x^2 + 4x - 5$이므로 점 $(-1, 7)$에서의 접선의 기울기는 $$f'(-1) = 3(-1)^2 + 4(-1) - 5 = 3 - 4 - 5 = -6$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차함수를 미분해 x=-1을 바로 대입하는 기초 연산 문항이다.",
    "level": "하",
    "primaryMethod": "다항함수 f(x)의 도함수 f'(x)=3x^2+4x-5를 구한 뒤 x=-1을 대입한다.",
    "decisiveStep": "f'(-1) = -6을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "삼차함수의 도함수를 구해 특정 점에서의 미분계수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
    "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_INCREMENT_TO_DERIV_3",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "평균변화율·순간변화율"
    ],
    "content": "함수 $f(x)$에 대하여 $x$의 값이 $3$에서 $3+h$까지 변할 때의 $y$의 증분 $\\Delta y$는 $\\Delta y = 2h^3 - 3h^2 + 4h$이다. $f'(3)$의 값은? [3.9점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "평균변화율은 $\\dfrac{\\Delta y}{h} = \\dfrac{2h^3 - 3h^2 + 4h}{h} = 2h^2 - 3h + 4$ ($h \\ne 0$)이므로 $$f'(3) = \\lim_{h\\to 0}\\dfrac{\\Delta y}{h} = \\lim_{h\\to 0}(2h^2 - 3h + 4) = 4$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증분 식을 h로 약분한 뒤 h=0을 대입하는 기초 미분계수 정의 문항이다.",
    "level": "하",
    "primaryMethod": "증분 Δy를 h로 나눈 평균변화율 2h^2-3h+4의 h->0 극한을 구한다.",
    "decisiveStep": "lim_{h->0} (2h^2-3h+4) = 4를 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "평균변화율·순간변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
      "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
      "why": "증분 식으로 주어진 평균변화율의 극한으로 미분계수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PROD_RULE_LIMIT_M3F1",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "미분법"
    ],
    "content": "함수 $f(x)=(2x^2+3)(x-4)$에 대하여 $\\lim_{h\\to 0}\\dfrac{f(1-3h)-f(1)}{h}$의 값은? [4점]",
    "choices": [
      "$24$",
      "$21$",
      "$14$",
      "$-7$",
      "$-21$"
    ],
    "answer": "②",
    "solution": "곱의 미분법에 의하여 $$f'(x) = 4x(x-4) + (2x^2+3)$$ 이므로 $f'(1) = 4(1-4) + (2+3) = -12 + 5 = -7$이다. 한편 주어진 극한은 $$\\lim_{h\\to 0}\\dfrac{f(1-3h)-f(1)}{h} = -3\\lim_{h\\to 0}\\dfrac{f(1-3h)-f(1)}{-3h} = -3f'(1) = -3 \\times (-7) = 21$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극한식을 -3f'(1)로 정리하고 곱의 미분법으로 함숫값을 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "미분계수의 정의로 극한을 -3f'(1)로 변형한 뒤 곱의 미분법으로 f'(1)=-7을 계산한다.",
    "decisiveStep": "-3f'(1) = -3×(-7) = 21을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "미분계수 변형과 곱의 미분법의 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION"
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_CONT_RATIONALIZE_FACTOR_9",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "$x > 0$인 모든 실수에서 연속인 함수 $f(x)$가 $(\\sqrt{x}-3)f(x)=x^2-7x-18$을 만족시킬 때, $f(9)$의 값은? [4점]",
    "choices": [
      "$44$",
      "$55$",
      "$60$",
      "$66$",
      "$72$"
    ],
    "answer": "④",
    "solution": "$x^2-7x-18 = (x-9)(x+2) = (\\sqrt{x}-3)(\\sqrt{x}+3)(x+2)$이므로 $x \\ne 9$인 $x > 0$에서 $$f(x) = (\\sqrt{x}+3)(x+2)$$ 함수 $f(x)$가 $x=9$에서 연속이므로 $$f(9) = \\lim_{x\\to 9}(\\sqrt{x}+3)(x+2) = (3+3)(9+2) = 66$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x-9를 (√x-3)(√x+3)으로 인수분해하여 약분한 뒤 극한으로 f(9)를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "우변을 (√x-3)(√x+3)(x+2)로 인수분해해 약분한 뒤 x=9에서의 연속성으로 극한값을 구한다.",
    "decisiveStep": "f(9) = lim_{x->9} (√x+3)(x+2) = 66을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": null,
      "why": "인수분해 약분 후 연속성을 이용한 함숫값 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_CONTINUITY_FACTOR_CONDITION",
    "problemTypeKey": "PT_CONTINUITY_CONDITION"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_SUBST_LIMIT_DERIV_2",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "다항함수 $f(x)=x^3+ax^2+bx+1$에 대하여 $\\lim_{x\\to 4}\\dfrac{f(x-2)-9}{x-4}=10$일 때, $ab$의 값은? (단, $a, b$는 상수이다.) [4.1점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$t = x - 2$로 치환하면 $x \\to 4$일 때 $t \\to 2$이고 $x - 4 = t - 2$이므로 $$\\lim_{t\\to 2}\\dfrac{f(t)-9}{t-2} = 10$$ 분모가 $0$으로 수렴하므로 $f(2) = 9$이어야 하고 $f'(2) = 10$이다.\n\n\n* $f(2) = 8 + 4a + 2b + 1 = 9 \\implies 2a + b = 0$\n* $f'(x) = 3x^2 + 2ax + b$에서 $f'(2) = 12 + 4a + b = 10 \\implies 4a + b = -2$ 두 식을 연립하면 $2a = -2$에서 $a = -1$, $b = 2$이므로 $ab = -2$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극한을 치환해 f(2)와 f'(2) 조건 두 개를 얻고 연립일차방정식을 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "t=x-2 치환으로 f(2)=9와 f'(2)=10을 도출하여 미정계수 a, b를 연립해 푼다.",
    "decisiveStep": "2a+b=0, 4a+b=-2를 연립해 a=-1, b=2를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "치환을 통한 미분계수 해석 및 다항식 미정계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_DERIVATIVE_LIMIT_INFORMATION_SYSTEM",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_RATIO_G_OVER_F_2",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "두 함수 $f(x)$, $g(x)$가 $\\lim_{x\\to\\infty}f(x)=\\infty$, $\\lim_{x\\to\\infty}{2f(x)-g(x)}=7$을 만족시킬 때, $\\lim_{x\\to\\infty}\\dfrac{f(x)+4g(x)}{3g(x)-3f(x)}$의 값은? [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$2f(x) - g(x) = h(x)$라 두면 $\\lim_{x\\to\\infty}h(x) = 7$이고 $g(x) = 2f(x) - h(x)$이다. $\\lim_{x\\to\\infty}f(x) = \\infty$이므로 $\\lim_{x\\to\\infty}\\dfrac{h(x)}{f(x)} = 0$, 즉 $\\lim_{x\\to\\infty}\\dfrac{g(x)}{f(x)} = 2$이다. 따라서 분모·분자를 $f(x)$로 나누면 $$\\lim_{x\\to\\infty}\\dfrac{1 + 4\\cdot\\dfrac{g(x)}{f(x)}}{3\\cdot\\dfrac{g(x)}{f(x)} - 3} = \\dfrac{1 + 4 \\times 2}{3 \\times 2 - 3} = \\dfrac{9}{3} = 3$$ 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수렴하는 식을 치환해 g(x)/f(x)의 극한을 구한 뒤 대입하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "2f(x)-g(x) 수렴 조건에서 g(x)/f(x)->2를 구하고 분모·분자를 f(x)로 나눈다.",
    "decisiveStep": "lim g(x)/f(x) = 2를 대입해 9/3 = 3을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "발산 함수와 수렴 차이를 이용한 극한식 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_LIMIT_ASYMPTOTIC_RELATION",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC"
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_PIECEWISE_CONT_EXTREMUM_3",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "함수 $f(x)=\\begin{cases}x^2+k&(x<3)\\\\ 4k-x&(x\\ge 3)\\end{cases}$가 $x=3$에서 연속일 때, 닫힌구간 $[0, 5]$에서 함수 $f(x)$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M+m$의 값은? (단, $k$는 상수이다.) [4.2점]",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "④",
    "solution": "$x=3$에서 연속이므로 좌극한과 함숫값이 같아야 한다. $$3^2 + k = 4k - 3 \\implies 3k = 12 \\implies k = 4$$ 따라서 $f(x) = \\begin{cases} x^2 + 4 & (x < 3) \\\\ 16 - x & (x \\ge 3)\\end{cases}$이다. 닫힌구간 $[0, 5]$에서 $[0, 3)$ 구간에서는 증가하여 $f(0)=4$에서 $13$으로 다가가고, $[3, 5]$ 구간에서는 감소하여 $f(3)=13$에서 $f(5)=11$이 된다. 그러므로 최댓값 $M = 13$, 최솟값 $m = 4$이고 $M + m = 17$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계에서 연속 조건으로 미지수를 구하고 닫힌구간 내 양 끝과 경계 함숫값을 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "x=3에서의 연속 조건으로 k=4를 결정한 뒤 [0,3)과 [3,5]의 증감을 조사해 M과 m을 구한다.",
    "decisiveStep": "k=4 결정 후 M=f(3)=13, m=f(0)=4를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "구간별 함수의 경계 연속 조건 및 닫힌구간 최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
    "problemTypeKey": "PT_CONTINUITY_CONDITION"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_IVT_ROOT_COUNT_2",
    "category": "함수의 연속 > 연속함수의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속함수의 성질",
      "사잇값 정리"
    ],
    "content": "모든 실수 $x$에서 연속인 함수 $f(x)$에 대하여 $f(-2)=-1$, $f(-1)=-2$, $f(0)=-2$, $f(1)=0$, $f(2)=4$, $f(3)=4$일 때, 방정식 $f(x)=x$는 열린구간 $(-2, 3)$에서 반드시 갖는 서로 다른 실근의 최소 개수는? [4.2점]",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "②",
    "solution": "연속함수 $h(x) = f(x) - x$를 정의하면 각 정수점에서의 함숫값은 다음과 같다.\n\n\n* $h(-2) = -1 - (-2) = 1 > 0$\n* $h(-1) = -2 - (-1) = -1 < 0$\n* $h(0) = -2 - 0 = -2 < 0$\n* $h(1) = 0 - 1 = -1 < 0$\n* $h(2) = 4 - 2 = 2 > 0$\n* $h(3) = 4 - 3 = 1 > 0$ 부호가 바뀌는 구간은 $(-2, -1)$과 $(1, 2)$의 $2$개이므로 사잇값 정리에 의하여 방정식 $f(x)=x$는 열린구간 $(-2, 3)$에서 적어도 $2$개의 실근을 갖는다. 정답은 ②이다. 실제로 주어진 여섯 점을 순서대로 선분으로 잇고 구간 밖으로 연속적으로 연장하면, $(-2,3)$에서 교점이 정확히 두 개이므로 보장되는 최소 개수는 두 개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속함수의 성질 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "h(x)=f(x)-x의 부호 변화 구간을 찾아 사잇값 정리를 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "보조함수 h(x)=f(x)-x의 부호가 바뀌는 인접 구간 개수를 사잇값 정리로 센다.",
    "decisiveStep": "(-2,-1)과 (1,2)에서 부호가 바뀌므로 최소 2개이다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속함수의 성질",
      "l4": "사잇값 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "사잇값 정리를 이용한 방정식 f(x)=x의 최소 실근 개수 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_IVT_MINIMUM_ROOT_COUNT",
    "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_GRAPH_LIMIT_CONT_DIFF_SET12",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "그래프에서 판정"
    ],
    "content": "함수 $f$는 $x=0,4,5$의 각 근방에서 미분가능하다. $x=1$에서는 좌극한과 우극한이 서로 다르고, $x=2$에서는 양쪽 극한이 같은 유한한 값이지만 함숫값이 그 값과 다르다. $x=3$에서는 연속이지만 좌미분계수와 우미분계수가 서로 다르다. 정수 전체의 집합의 세 부분집합 $A, B, C$를 $A={a\\mid \\lim_{x\\to a}f(x)\\text{의 값이 존재},\\ -1<a<6}$, $B={b\\mid \\lim_{x\\to b}{f(x)-f(b)}=0,\\ -1<b<6}$, $C={c\\mid \\lim_{x\\to c}\\dfrac{f(x)-f(c)}{x-c}\\text{의 값 존재},\\ -1<c<6}$ 이라 하자. 집합 $A$의 원소의 개수를 $m$, 집합 $B$의 원소의 개수를 $n$, 집합 $C$의 원소의 개수를 $l$이라 할 때, $m+n+l$의 값은? [4.3점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "④",
    "solution": "$-1 < x < 6$인 정수는 $0, 1, 2, 3, 4, 5$의 $6$개이다. 주어진 조건에서\n\n\n* $x=1$: 좌극한과 우극한이 다르므로 극한값이 존재하지 않는다.\n* $x=2$: 극한값은 존재하지만 함숫값과 다르므로 불연속이다.\n* $x=3$: 연속이지만 좌미분계수와 우미분계수가 서로 다르므로 미분가능하지 않다.\n* $x=0, 4, 5$: 각 근방에서 미분가능하므로 극한 존재, 연속, 미분가능을 모두 만족한다. 따라서 $A =\\{0, 2, 3, 4, 5\\}$ ($m=5$), $B =\\{0, 3, 4, 5\\}$ ($n=4$), $C =\\{0, 4, 5\\}$ ($l=3$)이므로 $m + n + l = 5 + 4 + 3 = 12$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 함수 y=f(x)의 극한 존재·연속성 판독용 좌표평면 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q12"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점프불연속, 제거가능불연속, 뾰족점을 그래프에서 구별해 세 조건 집합의 크기를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 조건의 정수점 0~5마다 극한 존재(A), 연속(B), 미분가능(C) 여부를 차례로 판정한다.",
    "decisiveStep": "m=5, n=4, l=3으로부터 5+4+3=12를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "그래프에서 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
      "why": "그래프에서 극한·연속·미분가능 집합의 원소 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "CC_COMP_DERIV_LIMIT_F2_2",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "미분법"
    ],
    "content": "다항함수 $f(x)$에 대하여 $f(2)=2$, $f'(2)=3$일 때, $\\lim_{x\\to 2}\\dfrac{{f(x)}^2-x^2}{x-2}$의 값은? [4.5점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$F(x) = {f(x)}^2 - x^2$이라 하면 $F(2) = {f(2)}^2 - 2^2 = 4 - 4 = 0$이므로 $$\\lim_{x\\to 2}\\dfrac{{f(x)}^2-x^2}{x-2} = \\lim_{x\\to 2}\\dfrac{F(x)-F(2)}{x-2} = F'(2)$$ $F'(x) = 2f(x)f'(x) - 2x$이므로 $$F'(2) = 2f(2)f'(2) - 4 = 2 \\times 2 \\times 3 - 4 = 8$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자를 새 함수 F(x)로 놓아 F'(2)를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "분자 {f(x)}^2-x^2을 F(x)로 치환해 F'(2)로 바꾸고 곱의 미분법으로 계산한다.",
    "decisiveStep": "2f(2)f'(2) - 4 = 12 - 4 = 8을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "미분계수 정의와 합성/곱의 미분법을 결합한 극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "CC_QUOTIENT_CONT_DOUBLE_ROOT_2",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "두 함수 $f(x)=\\begin{cases}-x+2&(x<2)\\\\ 4&(x\\ge 2)\\end{cases}$, $g(x)=x^2-ax+b$에 대하여 $\\dfrac{g(x)}{f(x)}$가 구간 $(-\\infty, \\infty)$에서 연속일 때, 두 상수 $a, b$에 대하여 $a+b$의 값은? [4.5점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "$x < 2$에서 $f(x) = 2-x > 0$이고 $x \\ge 2$에서 $f(x) = 4 \\ne 0$이므로 $\\dfrac{g(x)}{f(x)}$가 전 구간에서 연속이려면 $x=2$에서 연속이어야 한다. $x \\to 2-$일 때 분모 $f(x) \\to 0$이므로 $g(2) = 0$이어야 한다. $g(x) = (x-2)(x-c)$라 하면 $$\\lim_{x\\to 2-}\\dfrac{g(x)}{f(x)} = \\lim_{x\\to 2-}\\dfrac{(x-2)(x-c)}{2-x} = c - 2$$ 한편 함숫값은 $\\dfrac{g(2)}{f(2)} = \\dfrac{0}{4} = 0$이므로 $c - 2 = 0$, 즉 $c = 2$이다. 따라서 $g(x) = (x-2)^2 = x^2 - 4x + 4$이므로 $a=4,\\ b=4$이고 $a+b = 8$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 좌극한이 0이 되는 점에서 분자가 중근을 가져야 함을 유도하는 문항이다.",
    "level": "중",
    "primaryMethod": "x->2-에서 분모가 0이므로 g(2)=0을 얻고, 좌극한 c-2가 함숫값 0과 같아 중근 (x-2)^2임을 도출한다.",
    "decisiveStep": "g(x)=(x-2)^2에서 a=4, b=4를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "분모가 0으로 가는 경계를 포함한 유리식 함수의 전구간 연속"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_CONTINUITY_FACTOR_CONDITION",
    "problemTypeKey": "PT_CONTINUITY_CONDITION"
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_PIECEWISE_PROD_LIMIT_QUAD_G",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "함수 $f(x)=\\begin{cases}x^2+x&(x\\ge 2)\\\\ 5&(x=1)\\\\ x^2-x&(x<2, x\\ne 1)\\end{cases}$와 이차함수 $g(x)$가 다음 조건을 만족시킬 때, $g(1)$의 값은? [4.5점]\n\n\n(가) $\\lim_{x\\to 0}\\dfrac{g(x)}{f(x+1)}=4$ (나) $\\lim_{x\\to 1+}f(x+1)g(x)=\\lim_{x\\to -1+}f(1-x)g(x)$",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "(가)에서 $x \\to 0$일 때 $x+1 \\to 1$ ($x+1 \\ne 1$)이므로 $f(x+1) = (x+1)^2 - (x+1) = x(x+1)$이다. $\\lim_{x\\to 0}\\dfrac{g(x)}{x(x+1)} = 4$가 수렴하므로 $g(0)=0$이고, $g(x) = Ax^2 + Bx$라 두면 $B=4$, 즉 $g(x) = Ax^2 + 4x$이다. (나)에서\n\n\n* 좌변: $x \\to 1+$이면 $x+1 \\to 2+$이므로 $f(x+1) \\to 2^2+2 = 6$, $g(x) \\to A+4$ (좌변 $= 6(A+4)$)\n* 우변: $x \\to -1+$이면 $1-x \\to 2-$이므로 $f(1-x) \\to 2^2-2 = 2$, $g(x) \\to A-4$ (우변 $= 2(A-4)$) 따라서 $6(A+4) = 2(A-4) \\implies 4A = -32 \\implies A = -8$이다. 그러므로 $g(1) = -8 + 4 = -4$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성된 변수의 좌극한·우극한 방향을 정확히 추적하여 이차함수의 최고차항 계수를 구해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (가)로 g(x)=Ax^2+4x를 세운 뒤 조건 (나)의 좌·우극한 방향을 판별해 A=-8을 구한다.",
    "decisiveStep": "6(A+4) = 2(A-4)에서 A=-8을 구해 g(1)=-4를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "구간별 함수의 합성 극한을 이용한 이차함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
    "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_ODD_CUBIC_TANGENT_AT_2",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "삼차함수 $f(x)$가 다음 조건을 만족시킨다.\n\n\n(가) 모든 실수 $x$에 대하여 $f(x)+f(-x)=0$이다. (나) 곡선 $y=f(x)$ 위의 점 $(1, 4)$에서의 접선의 기울기는 $2$이다.\n\n\n곡선 $y=f(x)$ 위의 점 $(2, f(2))$에서의 접선의 방정식이 $y=mx+n$일 때, $n-m$의 값은? [4.6점]",
    "choices": [
      "$21$",
      "$23$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "②",
    "solution": "(가)에 의하여 $f(x)$는 기함수이므로 $f(x) = px^3 + qx$로 놓을 수 있다. (나)에서 $f(1) = p + q = 4$이고, $f'(x) = 3px^2 + q$에서 $f'(1) = 3p + q = 2$이다. 두 식을 빼면 $2p = -2$이므로 $p = -1,\\ q = 5$, 즉 $f(x) = -x^3 + 5x$이다. 점 $(2, f(2)) = (2, 2)$에서의 접선의 기울기는 $f'(2) = -12 + 5 = -7$이므로 접선의 방정식은 $$y = -7(x-2) + 2 = -7x + 16$$ 따라서 $m = -7,\\ n = 16$이고 $n - m = 16 - (-7) = 23$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기함수 조건으로 차수를 줄인 뒤 접선 기울기와 함숫값 조건을 연립해 새 접선을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "기함수 조건으로 f(x)=px^3+qx를 세우고 f(1)=4, f'(1)=2를 연립해 (2,2)에서의 접선을 구한다.",
    "decisiveStep": "f(x)=-x^3+5x를 구해 접선 y=-7x+16을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "기함수 대칭성과 접선 조건으로 삼차함수 결정 후 접선 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_TANGENT_CONSTRUCTION",
    "problemTypeKey": "PT_TANGENT_DERIVATIVE"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_MVT_BOUND_DIFF_M1_4",
    "category": "도함수의 활용(1) > 평균값 정리 기초",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "평균값 정리 기초",
      "변화율"
    ],
    "content": "닫힌구간 $[-1, 4]$에서 연속이고, 열린구간 $(-1, 4)$에서 미분가능하며 다음 조건을 만족시키는 모든 함수 $f(x)$에 대하여 $f(4)$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M-m$의 값은? [4.7점]\n\n\n(가) $f(-1)=3$ (나) $-1 < c < 4$인 모든 실수 $c$에 대하여 $1 \\le f'(c) \\le 5$이다.",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "④",
    "solution": "평균값 정리에 의하여 $\\dfrac{f(4)-f(-1)}{4-(-1)} = f'(c)$를 만족시키는 $c \\in (-1, 4)$가 존재한다. $1 \\le f'(c) \\le 5$이고 $f(-1) = 3$이므로 $$1 \\le \\dfrac{f(4)-3}{5} \\le 5 \\implies 5 \\le f(4) - 3 \\le 25 \\implies 8 \\le f(4) \\le 28$$ $f(x)=x+4$일 때 $f(4)=8$, $f(x)=5x+8$일 때 $f(4)=28$이 각각 성립하므로 $M = 28,\\ m = 8$이고 $M - m = 20$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평균값 정리 기초 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균값 정리 부등식으로 f(4)의 최댓값과 최솟값을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "구간 [-1,4]에 평균값 정리를 적용해 f(4)-f(-1)=5f'(c)의 상하한을 구한다.",
    "decisiveStep": "5 <= f(4)-3 <= 25에서 M-m = 28-8 = 20을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "평균값 정리 기초",
      "l4": "변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "도함수의 유계 조건에 평균값 정리를 적용한 함숫값 범위 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_MVT_BOUND_LIMIT",
    "problemTypeKey": "PT_MEAN_VALUE_THEOREM"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_MIN_SLOPE_CUBIC_3_45",
    "category": "도함수의 활용(2) > 최대·최소",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "최대·최소",
      "도형 활용"
    ],
    "content": "그림과 같이 곡선 $y=x^3-2x^2+36$ 위의 점 중에서 제$1$사분면에 있는 점의 좌표를 $(a, b)$라 하자. $\\dfrac{b}{a}$가 최솟값을 가질 때, 상수 $a, b$에 대하여 $b-a$의 값은? [4.8점]",
    "choices": [
      "$42$",
      "$44$",
      "$46$",
      "$48$",
      "$50$"
    ],
    "answer": "①",
    "solution": "$a > 0$이고 $b = a^3 - 2a^2 + 36$이므로 $$k(a) = \\dfrac{b}{a} = a^2 - 2a + \\dfrac{36}{a}$$ 이를 $a$에 대하여 미분하면 $$k'(a) = 2a - 2 - \\dfrac{36}{a^2} = \\dfrac{2(a^3 - a^2 - 18)}{a^2} = \\dfrac{2(a-3)(a^2+2a+6)}{a^2}$$ $a^2+2a+6 = (a+1)^2 + 5 > 0$이므로 $0 < a < 3$에서 $k'(a) < 0$, $a > 3$에서 $k'(a) > 0$이다. 따라서 $k(a)$는 $a = 3$에서 최솟값을 가지며, 이때 $b = 27 - 18 + 36 = 45$이므로 $b - a = 45 - 3 = 42$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼차곡선 y=x^3-2x^2+36의 제1사분면 위 점 (a,b)와 원점을 잇는 직선 기울기 최솟값 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q18"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수함수 b/a를 미분하여 삼차식 인수분해와 이차식 판별식으로 유일한 극솟점을 판정해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "b/a = a^2-2a+36/a를 미분해 도함수 부호가 바뀌는 극소점 a=3을 구한다.",
    "decisiveStep": "a^3-a^2-18=(a-3)(a^2+2a+6)=0에서 a=3, b=45를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "최대·최소",
      "l4": "도형 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MAX_MIN",
      "templateKey": "TPL_MODELED_QUANTITY_OPTIMIZATION",
      "why": "삼차곡선 위의 점과 원점을 잇는 직선 기울기의 최솟값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_제일고_2학기_중간_고2_수학II_유사/q18-problem.plan.json",
    "imageSizeOverride": "full",
    "image": "assets/images/23_제일고_2학기_중간_고2_수학II_유사/q18-problem.svg",
    "templateKey": "TPL_MODELED_QUANTITY_OPTIMIZATION",
    "problemTypeKey": "PT_DERIVATIVE_MAX_MIN"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_ABS_PROD_NONDIFF_COUNT_GT",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "실수 $t$에 대하여 함수 $f(x)=|x(x-3)|(x-t)$가 $x=a$에서 미분가능하지 않은 모든 실수 $a$의 개수를 $g(t)$라 하자. <보기>에서 옳은 것만을 있는 대로 고른 것은? [5점]\n\n\n<보기> ㄱ. $g(0)=1$ ㄴ. $\\lim_{t\\to 3}g(t)=2$ ㄷ. 함수 $g(t)$가 불연속인 점은 $3$개이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$f(x) = |x(x-3)|(x-t)$가 미분가능하지 않을 수 있는 후보는 $x=0$과 $x=3$뿐이다.\n\n\n* $x=0$에서 미분가능하려면 $(x-t)$가 $x=0$을 인수로 가져야 하므로 $t=0$일 때만 $x=0$에서 미분가능하다.\n* $x=3$에서 미분가능하려면 $(x-t)$가 $x=3$을 인수로 가져야 하므로 $t=3$일 때만 $x=3$에서 미분가능하다. 따라서 $g(0) = 1$, $g(3) = 1$이고, $t \\ne 0, 3$인 모든 실수 $t$에 대하여 $g(t) = 2$이다.\n* ㄱ. $g(0)=1$이므로 참이다.\n* ㄴ. $t \\to 3$ ($t \\ne 3$)일 때 $g(t)=2$이므로 $\\lim_{t\\to 3}g(t) = 2$이다. 참이다.\n* ㄷ. $g(t)$가 불연속인 점은 $t=0, 3$의 $2$개이므로 거짓이다. 따라서 옳은 것은 ㄱ, ㄴ이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값의 첨점이 다른 인수로 상쇄되는 조건을 분석해 g(t)의 극한과 불연속점 개수를 판정하는 고난도 합답형 문항이다.",
    "level": "상",
    "primaryMethod": "절댓값 인수의 영점 x=0, 3에서 (x-t)가 0이 되는 t=0, 3을 기준으로 g(t)를 구간별 상수로 구한다.",
    "decisiveStep": "g(0)=g(3)=1, 그 외 g(t)=2임을 구해 ㄱ, ㄴ만 참임을 판정한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "절댓값이 포함된 곱함수의 미분불가능점 개수 함수 g(t) 해석"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_POLY_DET_INF_AND_DERIV1",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "[서술형 1] 다항함수 $f(x)$가 $\\lim_{x\\to\\infty}\\dfrac{x^2}{f(x)-x^3}=\\dfrac{1}{5}$, $\\lim_{x\\to 1}\\dfrac{f(x)}{x-1}=9$를 만족시킬 때, 함수 $f(x)$와 $f(-1)$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$f(x)=x^3+5x^2-4x-2$, $f(-1)=6$",
    "solution": "첫 번째 극한 조건에서 $\\lim_{x\\to\\infty}\\dfrac{f(x)-x^3}{x^2} = 5$이므로 $f(x) = x^3 + 5x^2 + cx + d$로 놓을 수 있다. 두 번째 극한 조건에서 분모 $x-1 \\to 0$이므로 $f(1) = 0$이고, $f'(1) = 9$이다.\n\n\n* $f(1) = 1 + 5 + c + d = 0 \\implies c + d = -6$\n* $f'(x) = 3x^2 + 10x + c$에서 $f'(1) = 3 + 10 + c = 9 \\implies c = -4$ 따라서 $d = -2$이므로 $f(x) = x^3 + 5x^2 - 4x - 2$이고 $$f(-1) = -1 + 5 + 4 - 2 = 6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 종류의 극한 조건을 각각 다항식 차수 결정과 미분계수 조건으로 해석해 연립하는 문항이다.",
    "level": "중",
    "primaryMethod": "무한대 극한으로 차수·계수 f(x)=x^3+5x^2+cx+d를 정하고 x=1 극한에서 f(1)=0, f'(1)=9를 연립한다.",
    "decisiveStep": "c=-4, d=-2를 구해 f(-1)=6을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "무한대 극한과 미분계수 극한을 결합한 다항함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_DERIVATIVE_LIMIT_INFORMATION_SYSTEM",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PROD_RULE_AT_1_VAL_14",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "미분법"
    ],
    "content": "[서술형 2] 두 다항함수 $f(x)$, $g(x)$가 $\\lim_{x\\to 1}\\dfrac{f(x)-2}{x-1}=4$, $\\lim_{x\\to 1}\\dfrac{g(x)+1}{x-1}=3$을 만족시킬 때, 함수 $y=f(x)(f(x)-g(x))$의 $x=1$에서의 미분계수를 구하시오. [5점]",
    "choices": [],
    "answer": "14",
    "solution": "주어진 극한 조건에서 $$f(1) = 2,\\quad f'(1) = 4,\\quad g(1) = -1,\\quad g'(1) = 3$$ $y = f(x){f(x) - g(x)}$를 곱의 미분법으로 미분하면 $$y' = f'(x){f(x) - g(x)} + f(x){f'(x) - g'(x)}$$ $x = 1$을 대입하면 $$y'(1) = 4{2 - (-1)} + 2(4 - 3) = 12 + 2 = 14$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 함수의 함숫값과 미분계수를 읽어 곱의 미분법에 대입하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 극한에서 f(1)=2, f'(1)=4, g(1)=-1, g'(1)=3을 읽은 뒤 곱의 미분법으로 y'(1)을 계산한다.",
    "decisiveStep": "4×3 + 2×1 = 14를 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "미분계수 극한 해석과 곱의 미분법 결합 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
    "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_CONT_AND_DIFF_DEF_X_ABS_3",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "[서술형 3] 함수 $f(x)=|x-3|$에 대하여 함수 $xf(x)$의 $x=3$에서의 연속성과 미분가능성을 조사하시오. (연속의 정의와 미분계수의 정의를 이용하여 서술하시오.) [5점]",
    "choices": [],
    "answer": "연속이지만 미분가능하지 않다.",
    "solution": "$h(x) = xf(x) = x|x-3|$이라 하면 $h(3) = 0$이다. (1) 연속성 조사: $$\\lim_{x\\to 3-}h(x) = \\lim_{x\\to 3-}x(3-x) = 0,\\quad \\lim_{x\\to 3+}h(x) = \\lim_{x\\to 3+}x(x-3) = 0$$ $\\lim_{x\\to 3}h(x) = h(3) = 0$이므로 $x=3$에서 연속이다. (2) 미분가능성 조사:\n\n\n* 좌미분계수: $\\lim_{t\\to 0-}\\dfrac{h(3+t)-h(3)}{t} = \\lim_{t\\to 0-}\\dfrac{(3+t)(-t)}{t} = -3$\n* 우미분계수: $\\lim_{t\\to 0+}\\dfrac{h(3+t)-h(3)}{t} = \\lim_{t\\to 0+}\\dfrac{(3+t)t}{t} = 3$ 좌미분계수와 우미분계수가 다르므로 $x=3$에서 미분가능하지 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속의 정의와 미분계수의 정의를 모두 직접 전개하여 좌·우 값을 비교해야 하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "x=3에서 좌·우극한과 함숫값 일치로 연속성을 보이고 좌·우미분계수(-3, 3) 불일치로 미분불가능을 보인다.",
    "decisiveStep": "좌미분계수 -3과 우미분계수 3이 다름을 보인다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "정의에 의한 연속성 및 미분가능성 판정 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION"
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_HYPERBOLA_AREA_DERIV_AT_5",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "[서술형 4] 그림과 같이 함수 $f(x)=\\dfrac{4x-8}{x-4}$에 대하여 함수 $y=f(x)$의 그래프가 $y$축, $x$축과 만나는 두 점을 각각 $A, B$라 하자. 함수 $y=f(x)$의 그래프 위의 점 $P(a, f(a))$ $(a > 4)$에 대하여 삼각형 $PAB$의 넓이를 $S(a)$라 할 때, $\\lim_{a\\to 5}\\dfrac{15-S(a)}{a-5}$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "7",
    "solution": "$f(0) = \\dfrac{-8}{-4} = 2$이므로 $A(0, 2)$이고, $4x-8=0$에서 $B(2, 0)$이다. 직선 $AB$의 방정식은 $x + y - 2 = 0$이고 $\\overline{AB} = 2\\sqrt{2}$이다. $a > 4$에서 $f(a) = 4 + \\dfrac{8}{a-4} > 4$이므로 $a + f(a) - 2 > 0$이고, 점 $P$에서 직선 $AB$까지의 거리는 $\\dfrac{a + f(a) - 2}{\\sqrt{2}}$이다. 따라서 삼각형 $PAB$의 넓이 $S(a)$는 $$S(a) = \\dfrac{1}{2} \\times 2\\sqrt{2} \\times \\dfrac{a + f(a) - 2}{\\sqrt{2}} = a + f(a) - 2 = a + 2 + \\dfrac{8}{a-4}$$ $S(5) = 5 + 2 + 8 = 15$이므로 구하는 극한은 $$\\lim_{a\\to 5}\\dfrac{15 - S(a)}{a - 5} = -\\lim_{a\\to 5}\\dfrac{S(a) - S(5)}{a - 5} = -S'(5)$$ $S'(a) = 1 - \\dfrac{8}{(a-4)^2}$이므로 $S'(5) = 1 - 8 = -7$이고, 구하는 값은 $-(-7) = 7$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "유리함수 y=(4x-8)/(x-4)의 x축·y축 교점 A, B와 삼각형 넓이 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q23"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q23"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선 사이 거리로 넓이 함수 S(a)를 세우고 극한식을 -S'(5)로 해석해 미분해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "점과 직선 사이 거리로 넓이 S(a)=a+2+8/(a-4)를 세우고 극한을 -S'(5)로 계산한다.",
    "decisiveStep": "S'(5) = 1 - 8 = -7로부터 -S'(5) = 7을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "유리함수 위 점의 삼각형 넓이 함수를 세워 미분계수로 극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_수학II_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_제일고_2학기_중간_고2_수학II_유사/q23-problem.plan.json",
    "imageSizeOverride": "full",
    "image": "assets/images/23_제일고_2학기_중간_고2_수학II_유사/q23-problem.svg",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_제일고_2학기_중간_고2_수학II_유사/q23-solution.plan.json",
    "solutionImage": "assets/images/23_제일고_2학기_중간_고2_수학II_유사/q23-solution.svg",
    "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION"
  }
];
