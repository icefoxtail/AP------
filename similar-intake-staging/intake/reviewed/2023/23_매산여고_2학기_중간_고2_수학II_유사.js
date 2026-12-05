/* 2023학년도 매산여고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "23_매산여고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "23_매산여고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "23_매산여고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_매산여고_2학기_중간_고2_수학II.js",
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
    "courseKey": "수학II",
    "curriculum": "2015",
    "standardUnitKey": null,
    "subUnitKey": null,
    "conceptClusterKey": null,
    "category": "수학II",
    "tags": [],
    "content": "함수 $f$의 그래프는 $(1,3)$을 지나고, $x$가 $2$의 왼쪽에서 가까워질 때 $(2,2)$에 가까워진다. 이때 $f(1)+\\displaystyle\\lim_{x\\to2-}f(x)$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "그래프에서 $x=1$에서의 함숫값은 채워진 점의 $y$좌표이므로 $f(1)=3$이다. 또한 $x\\to2-$일 때 곡선은 $(2, 2)$에 한없이 가까워지므로 $\\displaystyle\\lim_{x\\to2-}f(x)=2$이다. 따라서 $f(1) + \\displaystyle\\lim_{x\\to2-}f(x) = 3 + 2 = 5$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 함수 y=f(x)의 함숫값과 좌극한 판독용 좌표평면 그래프가 필요하다.",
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
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q01",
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
    "hold": ""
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
    "conceptClusterKey": "CC_LIMIT_EXISTENCE_PARAM",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값이 존재할 조건"
    ],
    "content": "함수 $f(x)=\\begin{cases}x^2-4x+15&(x\\ge4) \\\\ 3x+k&(x\\lt4)\\end{cases}$에서 $\\displaystyle\\lim_{x\\to4}f(x)$가 존재할 때, 상수 $k$의 값은? [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$x=4$에서 극한값이 존재하려면 좌극한과 우극한이 같아야 한다. $$\\begin{aligned} \\\\ lim_{x\\to4+}f(x) &= 4^2 - 4 \\times 4 + 15 = 15 \\\\ \\\\ lim_{x\\to4-}f(x) &= 3 \\times 4 + k = 12 + k \\end{aligned}$$ 이므로 $12 + k = 15$에서 $k = 3$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=4에서의 좌극한과 우극한을 직접 대입해 일차방정식으로 k를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "경계 x=4에서 우극한 15와 좌극한 12+k를 같게 두어 상수 k를 구한다.",
    "decisiveStep": "12+k=15에서 k=3을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값이 존재할 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "구간별 함수 경계에서 좌극한과 우극한의 일치 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q02",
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
    "hold": ""
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "CC_NEG_INF_ABS_LIMIT",
    "category": "함수의 극한 > 함수의 극한값의 계산",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한값의 계산",
      "x→-∞ 꼴"
    ],
    "content": "$\\displaystyle\\lim_{x\\to-\\infty}\\dfrac{6x+5}{|3x|-4}$의 극한값은? [3.6점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$x\\to-\\infty$일 때 $x\\lt0$이므로 $|3x| = -3x$이다. 따라서 $$\\lim_{x\\to-\\infty}\\dfrac{6x+5}{|3x|-4} = \\lim_{x\\to-\\infty}\\dfrac{6x+5}{-3x-4} = \\lim_{x\\to-\\infty}\\dfrac{6+\\dfrac{5}{x}}{-3-\\dfrac{4}{x}} = \\dfrac{6}{-3} = -2$$ 이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한값의 계산 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x->-infty 조건에서 절댓값 |3x|=-3x 부호 처리를 놓치기 쉬운 기본 문항이다.",
    "level": "하",
    "primaryMethod": "x->-infty에서 |3x|=-3x로 부호를 풀어 분모·분자를 x로 나눈다.",
    "decisiveStep": "|3x|=-3x로 치환하여 최고차항 계수비 6/(-3)=-2를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한값의 계산",
      "l4": "x→-∞ 꼴"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "음의 무한대 극한에서 절댓값 부호 처리 및 계수비 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q03",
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
    "hold": ""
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PRODUCT_RULE_EVAL",
    "category": "도함수 > 미분법",
    "tags": [
      "미분",
      "도함수",
      "미분법",
      "곱의 미분법"
    ],
    "content": "함수 $f(x)=(2x^2+1)(x+4)$일 때, $f'(1)$의 값은? [3.5점]",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "③",
    "solution": "곱의 미분법에 의하여 $$f'(x) = 4x(x+4) + (2x^2+1) \\cdot 1$$ 이므로 $x=1$을 대입하면 $$f'(1) = 4 \\times 1 \\times 5 + (2 + 1) = 20 + 3 = 23$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분법 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 곱에 곱의 미분법을 적용하고 x=1을 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "곱의 미분법으로 f'(x)=4x(x+4)+(2x^2+1)을 구한 뒤 x=1을 대입한다.",
    "decisiveStep": "f'(1)=20+3=23을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수",
      "l3": "미분법",
      "l4": "곱의 미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "곱의 미분법을 적용해 특정 점의 미분계수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q04",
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
    "hold": ""
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_TANGENT_AT_POINT_INTERCEPT",
    "category": "도함수의 활용 > 접선의 방정식",
    "tags": [
      "미분",
      "도함수의 활용",
      "접선의 방정식",
      "곡선 위의 점에서의 접선"
    ],
    "content": "곡선 $y=x^3-2x-5$ 위의 점 $(1,-6)$에서 접하는 접선의 $x$절편은? [3.6점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$y' = 3x^2 - 2$이므로 점 $(1, -6)$에서의 접선의 기울기는 $3(1)^2 - 2 = 1$이다. 접선의 방정식은 $$y - (-6) = 1(x - 1) \\implies y = x - 7$$ 이므로 $y=0$을 대입하면 $x$절편은 $7$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선의 방정식 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점 좌표가 주어져 도함수로 기울기만 구하면 직선과 x절편이 바로 나오는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "도함수 y'=3x^2-2에 x=1을 대입해 접선 y=x-7을 세우고 y=0을 대입해 x절편을 구한다.",
    "decisiveStep": "접선 y=x-7의 x절편 7을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "접선의 방정식",
      "l4": "곡선 위의 점에서의 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "곡선 위 한 점에서의 접선 방정식 작성 및 절편 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q05",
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
    "hold": ""
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_GLOBAL_MONOTONE_DISCRIMINANT",
    "category": "도함수의 활용 > 함수의 증가와 감소",
    "tags": [
      "미분",
      "도함수의 활용",
      "함수의 증가와 감소",
      "실수 전체에서 감소할 조건"
    ],
    "content": "함수 $f(x)=-x^3+3ax^2-12ax+7$이 임의의 두 실수 $x_1\\lt x_2$에 대하여 $f(x_1)\\gt f(x_2)$를 만족시키도록 하는 상수 $a$의 범위에 속하는 모든 정수의 합은? [3.7점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "임의의 $x_1 \\lt x_2$에 대하여 $f(x_1) \\gt f(x_2)$이므로 $f(x)$는 실수 전체에서 감소해야 하고, 모든 실수 $x$에 대하여 $f'(x) \\le 0$이어야 한다. $$f'(x) = -3x^2 + 6ax - 12a \\le 0$$ 최고차항의 계수가 $-3 \\lt 0$이므로 이차부등식이 항상 성립하려면 판별식 $D \\le 0$이어야 한다. $$\\dfrac{D}{4} = (3a)^2 - (-3)(-12a) = 9a^2 - 36a = 9a(a-4) \\le 0$$ 따라서 $0 \\le a \\le 4$이고, 이 범위의 정수는 $0, 1, 2, 3, 4$이므로 그 합은 $10$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 증가와 감소 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소 조건을 f'(x)<=0으로 해석하고 이차식의 판별식 부등식을 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "전 구간 감소 조건 f'(x)=-3x^2+6ax-12a<=0에 판별식 D/4=9a(a-4)<=0을 적용한다.",
    "decisiveStep": "0<=a<=4의 정수 0,1,2,3,4를 모두 더해 10을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "함수의 증가와 감소",
      "l4": "실수 전체에서 감소할 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY",
      "templateKey": "TPL_MONOTONICITY_CONDITION",
      "why": "삼차함수의 전 구간 감소 조건을 도함수 판별식으로 변환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q06",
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
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_RATIONALIZE_PARAM",
    "category": "함수의 극한 > 미정계수의 결정",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "미정계수의 결정",
      "무리식 0/0 꼴 미정계수"
    ],
    "content": "$\\displaystyle\\lim_{x\\to1}\\dfrac{(x-1)(x^3+b)}{\\sqrt{x+a}-2}=12$일 때, 상수 $ab$의 값은? (단, $a, b$는 상수이다.) [3.8점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$x\\to1$일 때 분자가 $0$으로 수렴하고 전체 극한값이 $12 \\ne 0$이므로 분모도 $0$으로 수렴해야 한다. $$\\sqrt{1+a} - 2 = 0 \\implies 1 + a = 4 \\implies a = 3$$ 분모를 유리화하면 $$\\begin{aligned} \\\\ lim_{x\\to1}\\dfrac{(x-1)(x^3+b)}{\\sqrt{x+3}-2} &= \\\\ lim_{x\\to1}\\dfrac{(x-1)(x^3+b)(\\sqrt{x+3}+2)}{(x+3)-4} \\\\ &= \\\\ lim_{x\\to1}(x^3+b)(\\sqrt{x+3}+2) \\\\ &= (1+b) \\times 4 = 12 \\end{aligned}$$ 이므로 $1 + b = 3 \\implies b = 2$이다. 따라서 $ab = 3 \\times 2 = 6$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미정계수의 결정 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0이 아닌 극한값으로부터 0/0 꼴을 추론하고 무리식 유리화 후 약분하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "분자 0 수렴과 0이 아닌 극한값 조건으로 분모 sqrt(1+a)-2=0에서 a=3을 구한 뒤 유리화해 b=2를 구한다.",
    "decisiveStep": "유리화 약분 후 4(1+b)=12에서 b=2를 도출한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "미정계수의 결정",
      "l4": "무리식 0/0 꼴 미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "0/0 부정형 조건으로 a를 정하고 유리화 극한으로 b를 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q07",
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
    "hold": ""
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PIECEWISE_DIFF_AT_1",
    "category": "미분계수와 도함수 > 미분가능성과 연속성",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속성",
      "경계점 미분가능 조건"
    ],
    "content": "함수 $f(x)=\\begin{cases}ax^2-8x&(x\\ge1) \\\\ 3x^2-b&(x\\lt1)\\end{cases}$가 $x=1$에서 미분가능할 때, 상수 $ab$의 값은? [3.9점]",
    "choices": [
      "$14$",
      "$21$",
      "$28$",
      "$35$",
      "$42$"
    ],
    "answer": "③",
    "solution": "$x=1$에서 미분가능하므로 좌미분계수와 우미분계수가 같아야 한다. $$2a(1) - 8 = 6(1) \\implies 2a = 14 \\implies a = 7$$ 또한 $x=1$에서 연속이어야 하므로 $f(1) = \\lim_{x\\to1-}f(x)$에서 $$a - 8 = 3 - b \\implies 7 - 8 = 3 - b \\implies b = 4$$ 이다. 따라서 $ab = 7 \\times 4 = 28$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속성 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=1에서 도함수 값 일치와 함숫값 일치를 차례로 연립하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "x=1에서 좌·우미분계수 일치 2a-8=6과 연속 조건 a-8=3-b를 연립한다.",
    "decisiveStep": "미분계수 일치에서 a=7, 연속에서 b=4를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속성",
      "l4": "경계점 미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "x=1에서 연속 및 좌·우미분계수 일치 조건 연립"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q08",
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
    "hold": ""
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
    "conceptClusterKey": "CC_IVT_ROOT_COUNT_TABLE",
    "category": "함수의 연속 > 사잇값 정리",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "사잇값 정리",
      "방정식 f(x)=x의 실근 개수"
    ],
    "content": "모든 실수에서 연속인 함수 $f(x)$에 대하여 $f(-2)=-4$, $f(-1)=1$, $f(0)=-2$, $f(1)=2$, $f(2)=2$일 때, 방정식 $f(x)=x$는 열린구간 $(-2,2)$에서 적어도 몇 개의 실근을 갖는가? [4.0점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$h(x) = f(x) - x$라 하면 $h(x)$는 실수 전체에서 연속이다. 각 정수점에서 $h(x)$의 값을 계산하면 $$\\begin{aligned} h(-2) &= -4 - (-2) = -2 \\lt 0 \\\\ h(-1) &= 1 - (-1) = 2 \\gt 0 \\\\ h(0) &= -2 - 0 = -2 \\lt 0 \\\\ h(1) &= 2 - 1 = 1 \\gt 0 \\\\ h(2) &= 2 - 2 = 0 \\end{aligned}$$ 이다. 사잇값 정리에 의하여 열린구간 $(-2, -1)$, $(-1, 0)$, $(0, 1)$에서 각각 적어도 하나의 실근이 존재하고, $x=2$는 열린구간 $(-2, 2)$에 포함되지 않는다. 따라서 열린구간 $(-2, 2)$에서 실근은 적어도 $3$개이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사잇값 정리 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "h(x)=f(x)-x의 부호 변화 횟수를 세고 끝점 x=2 제외를 확인하는 기본 사잇값 정리 문항이다.",
    "level": "중",
    "primaryMethod": "보조함수 h(x)=f(x)-x의 부호가 바뀌는 인접 구간 (-2,-1), (-1,0), (0,1)을 세어 최소 실근 개수를 구한다.",
    "decisiveStep": "h(2)=0이 열린구간 (-2,2)에 포함되지 않음을 확인하고 부호 변화 3회를 센다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "사잇값 정리",
      "l4": "방정식 f(x)=x의 실근 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "보조함수 f(x)-x의 부호 변화 구간을 세어 최소 실근 개수 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q09",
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
    "hold": ""
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "CC_DERIVATIVE_DEF_SQUARE_FACTOR",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "미분계수 정의식 변형"
    ],
    "content": "함수 $f(x)=x^2-4x-3$일 때, $\\displaystyle\\lim_{x\\to2}\\dfrac{f(x^2)-f(4)}{x-2}$의 값은? [3.9점]",
    "choices": [
      "$8$",
      "$16$",
      "$24$",
      "$32$",
      "$40$"
    ],
    "answer": "②",
    "solution": "분모와 분자에 $x+2$를 곱하여 미분계수의 정의 꼴로 변형하면 $$\\begin{aligned} \\\\ lim_{x\\to2}\\dfrac{f(x^2)-f(4)}{x-2} &= \\\\ lim_{x\\to2}\\left(\\dfrac{f(x^2)-f(4)}{x^2-4} \\cdot (x+2)\\right) \\\\ &= f'(4) \\times 4 \\end{aligned}$$ 이다. $f'(x) = 2x - 4$이므로 $f'(4) = 8 - 4 = 4$이고, 구하는 값은 $4 \\times 4 = 16$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자 x^2-4에 맞추어 분모에 (x+2)를 보정하고 f'(4)를 곱하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "분모 x-2를 (x^2-4)/(x+2)로 변형하여 f'(4)*4를 구한다.",
    "decisiveStep": "x+2 인수를 보정해 4 f'(4) = 16을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "미분계수 정의식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "x^2-4 인수를 맞추어 미분계수 f'(4)로 환원"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q10",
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
    "hold": ""
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_EXTREMA_CUBIC_COEFF",
    "category": "도함수의 활용 > 함수의 극대와 극소",
    "tags": [
      "미분",
      "도함수의 활용",
      "함수의 극대와 극소",
      "극값을 이용한 미정계수 결정"
    ],
    "content": "함수 $f(x)=2x^3+ax^2+bx+5$가 $x=1$에서 극대이고 $x=3$에서 극솟값 $c$를 가질 때, $a+b+c$의 값은? [4.1점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$f'(x) = 6x^2 + 2ax + b$가 $x=1, 3$에서 $0$이므로 $$f'(x) = 6(x-1)(x-3) = 6x^2 - 24x + 18$$ 이다. 계수를 비교하면 $2a = -24 \\implies a = -12$, $b = 18$이다. 따라서 $f(x) = 2x^3 - 12x^2 + 18x + 5$이므로 극솟값은 $$c = f(3) = 2(27) - 12(9) + 18(3) + 5 = 54 - 108 + 54 + 5 = 5$$ 이다. 그러므로 $a + b + c = -12 + 18 + 5 = 11$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극대와 극소 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 극점 x=1, 3이 주어져 도함수 계수 비교와 극솟값 대입으로 바로 해결되는 문항이다.",
    "level": "중",
    "primaryMethod": "극점 x=1, 3에서 f'(x)=6(x-1)(x-3)으로 a, b를 구하고 c=f(3)을 계산한다.",
    "decisiveStep": "f'(x)=6x^2-24x+18에서 a=-12, b=18, c=5를 도출한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "함수의 극대와 극소",
      "l4": "극값을 이용한 미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
      "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
      "why": "두 극점 위치로부터 도함수를 인수분해 형태로 세워 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q11",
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
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_EXTERNAL_TANGENT_SLOPE_SUM",
    "category": "도함수의 활용 > 접선의 방정식",
    "tags": [
      "미분",
      "도함수의 활용",
      "접선의 방정식",
      "곡선 밖의 점에서 그은 접선"
    ],
    "content": "점 $(1,-4)$에서 곡선 $y=3x^2-2x+5$에 그은 두 접선의 기울기의 합은? [4.1점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "접점을 $(t, 3t^2-2t+5)$라 하면 $y' = 6x - 2$이므로 접선의 방정식은 $$y - (3t^2 - 2t + 5) = (6t - 2)(x - t)$$ 이다. 이 직선이 점 $(1, -4)$를 지나므로 $$-4 - (3t^2 - 2t + 5) = (6t - 2)(1 - t)$$ 정리하면 $-3t^2 + 2t - 9 = -6t^2 + 8t - 2$, 즉 $$3t^2 - 6t - 7 = 0$$ 이다. 판별식 $\\frac{D}{4} = 9 + 21 = 30 \\gt 0$이므로 서로 다른 두 실근 $t_1, t_2$를 가지며 $t_1 + t_2 = 2$이다. 따라서 두 접선의 기울기의 합은 $$(6t_1 - 2) + (6t_2 - 2) = 6(t_1 + t_2) - 4 = 6 \\times 2 - 4 = 8$$ 이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선의 방정식 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점을 매개변수 t로 두고 이차방정식의 근과 계수의 관계를 기울기의 합에 대입하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "접점 t에 대한 접선이 (1,-4)를 지나는 이차방정식 3t^2-6t-7=0에서 근과 계수의 관계로 t1+t2=2를 구한다.",
    "decisiveStep": "6(t1+t2)-4 = 6(2)-4 = 8을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "접선의 방정식",
      "l4": "곡선 밖의 점에서 그은 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "외부 점 조건을 접점 t의 이차방정식으로 세워 근과 계수의 관계 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q12",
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
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_POLY_DEGREE_LIMIT_SYSTEM",
    "category": "함수의 극한 > 미정계수의 결정",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "미정계수의 결정",
      "합성·역수 극한을 이용한 다항식 결정"
    ],
    "content": "다항함수 $f(x)$가 다음을 만족시킬 때, $f(2)$의 값은? [4.2점]\n\n\n(가) $\\displaystyle\\lim_{x\\to\\infty}\\dfrac{(f\\circ f)(x)}{{f(x)}^2}=3$ (나) $\\displaystyle\\lim_{x\\to0+}\\dfrac{x^2-3x}{x^2f\\left(\\frac{1}{x}\\right)-3}=1$ (다) $\\displaystyle\\lim_{x\\to0}\\dfrac{f(x)}{x}$가 존재한다.",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 $f(x)$를 $n$차 다항식($n \\ge 0$)이라 하면 $(f\\circ f)(x)$는 $n^2$차, ${f(x)}^2$은 $2n$차이므로 극한값이 $3 \\ne 0$이 되려면 $n^2 = 2n$, 즉 $n=0$ 또는 $n=2$이다. $n=0$인 상수함수이면 (나)의 극한값이 $0$이 되어 모순이므로 $f(x)$는 이차함수이다. 최고차항의 계수를 $k$라 하면 (가)의 극한값은 $\\dfrac{k \\cdot k^2}{k^2} = k = 3$이므로 $f(x) = 3x^2 + bx + c$이다.\n\n\n조건 (다)에서 $\\lim_{x\\to0}\\dfrac{f(x)}{x}$가 존재하므로 $f(0) = c = 0$이다. 조건 (나)에서 $x^2 f\\left(\\dfrac{1}{x}\\right) - 3 = x^2\\left(\\dfrac{3}{x^2} + \\dfrac{b}{x}\\right) - 3 = bx$이므로 $$\\lim_{x\\to0+}\\dfrac{x^2-3x}{bx} = \\lim_{x\\to0+}\\dfrac{x-3}{b} = -\\dfrac{3}{b} = 1 \\implies b = -3$$ 이다. 따라서 $f(x) = 3x^2 - 3x$이고 $f(2) = 12 - 6 = 6$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미정계수의 결정 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수 차수 비교(n^2=2n), 상수함수 배제, x^2 f(1/x) 변환을 모두 거쳐 이차식을 완성하는 문항이다.",
    "level": "상",
    "primaryMethod": "(가)에서 차수 n^2=2n과 최고차항 계수 k=3을, (다)에서 상수항 c=0을, (나)에서 일차항 계수 b=-3을 결정한다.",
    "decisiveStep": "n^2=2n에서 이차식을 확정하고 x^2 f(1/x)-3=bx로 정리한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "미정계수의 결정",
      "l4": "합성·역수 극한을 이용한 다항식 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "다항식의 차수·최고차항·나머지 계수를 세 극한 조건으로 순차 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q13",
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
    "hold": ""
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_GRAPH_PRODUCT_COMPOSITE_CONT",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "그래프를 이용한 곱·합성함수의 연속성"
    ],
    "content": "두 함수 $f,g$를 다음과 같이 정의한다.\n$$f(x)=\\begin{cases}2&(x<0)\\\\2x&(0\\le x<1)\\\\0&(x\\ge1)\\end{cases},\\qquad g(x)=\\begin{cases}2&(x<0)\\\\x-1&(x\\ge0)\\end{cases}$$\n보기에서 옳은 것만을 있는 대로 고른 것은? [4.3점]\n\n\n<보기> ㄱ. 함수 $f(x)g(x)$는 $x=0$에서 연속이다. ㄴ. 함수 $f(x)g(x)$는 닫힌구간 $[0,2]$에서 최솟값을 갖는다. ㄷ. $\\displaystyle\\lim_{x\\to2}f(g(x))$의 값이 존재한다.\n",
    "choices": [
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "그래프에서 $f(x)$는 $x=0, 1$에서 불연속이며 $f(0)=0$, $\\lim_{x\\to0-}f(x)=2$, $\\lim_{x\\to0+}f(x)=0$, $f(1)=0$, $\\lim_{x\\to1-}f(x)=2$, $\\lim_{x\\to1+}f(x)=0$이다. $g(x)$는 $x=0$에서 불연속($g(0)=-1$, $\\lim_{x\\to0-}g(x)=2$, $\\lim_{x\\to0+}g(x)=-1$)이고 $x\\ge0$에서 연속이며 $g(1)=0, g(2)=1$이다. ㄱ. $\\lim_{x\\to0-}f(x)g(x) = 2 \\times 2 = 4$이고 $f(0)g(0) = 0 \\times (-1) = 0$이므로 $x=0$에서 불연속이다. (거짓)\n\n\nㄴ. $x=0$에서 우극한 $\\lim_{x\\to0+}f(x)g(x) = 0 \\times (-1) = 0 = f(0)g(0)$이다. $x=1$에서도 좌극한 $2 \\times 0 = 0$, 우극한 $0 \\times 0 = 0$, 함숫값 $0$이 모두 같으므로 $f(x)g(x)$는 닫힌구간 $[0, 2]$에서 연속이다. 따라서 최대·최소 정리에 의해 최솟값을 갖는다. (참)\n\n\nㄷ. $x\\to2-$이면 $g(x)\\to1-$이므로 $\\lim_{x\\to2-}f(g(x)) = \\lim_{t\\to1-}f(t) = 2$이고, $x\\to2+$이면 $g(x)\\to1+$이므로 $\\lim_{x\\to2+}f(g(x)) = \\lim_{t\\to1+}f(t) = 0$이다. 좌극한과 우극한이 다르므로 극한값은 존재하지 않는다. (거짓)\n\n\n따라서 옳은 것은 ㄴ뿐이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 구간별 함수 y=f(x), y=g(x)의 곱·합성함수 연속성 판별용 좌표평면 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱의 연속성, 닫힌구간 연속과 최대·최소 정리, 합성함수의 좌·우극한 방향 판별을 모두 검사하는 문항이다.",
    "level": "상",
    "primaryMethod": "그래프에서 f, g의 좌·우극한을 읽어 곱함수의 구간 연속성과 합성함수 극한 존재 여부를 판정한다.",
    "decisiveStep": "[0,2]에서 g(1)=0과 f(0+)=0이 경계 불연속을 상쇄함을 확인하고 x->2에서 합성 극한의 방향성을 구분한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "그래프를 이용한 곱·합성함수의 연속성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
      "why": "두 그래프의 곱 연속성, 최대·최소 정리, 합성극한 진위 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q14",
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
    "hold": ""
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "CC_GEOMETRIC_DISTANCE_INF_LIMIT",
    "category": "함수의 극한 > 함수의 극한의 활용",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한의 활용",
      "도형 선분 길이의 극한"
    ],
    "content": "원점 $O$를 지나고 기울기가 $m,(m\\gt0)$인 직선 $l$과 곡선 $y=\\dfrac{3}{x},(x\\gt0)$가 만나는 점을 $P$라 하자. $l$에 수직이고 이 곡선에 접하는 직선이 $x$축, $y$축과 만나는 점을 각각 $Q, R$이라 할 때, $\\displaystyle\\lim_{m\\to\\infty}\\dfrac{\\overline{OQ}^2+\\overline{QR}^2}{\\overline{OP}^2}$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "직선 $l: y=mx$와 곡선 $y=\\dfrac{3}{x}$의 교점 $P$는 $mx=\\dfrac{3}{x}$에서 $x=\\sqrt{\\dfrac{3}{m}},\\ y=\\sqrt{3m}$이므로 $$\\overline{OP}^2 = \\dfrac{3}{m} + 3m$$ 이다. $l$에 수직이고 기울기가 $-\\dfrac{1}{m}$인 접선을 $y = -\\dfrac{1}{m}x + n$이라 하면 $y=\\dfrac{3}{x}$와 접하므로 $$-\\dfrac{1}{m}x + n = \\dfrac{3}{x} \\implies x^2 - mnx + 3m = 0$$ 이 중근을 가져야 한다. 판별식 $D = m^2n^2 - 12m = 0$에서 $n^2 = \\dfrac{12}{m}$($n \\gt 0$)이다. 접선의 $y$절편은 $R(0, n)$, $x$절편은 $Q(mn, 0)$이므로 $$\\overline{OR}^2 = n^2 = \\dfrac{12}{m}, \\quad \\overline{OQ}^2 = m^2n^2 = 12m, \\quad \\overline{QR}^2 = \\overline{OQ}^2 + \\overline{OR}^2 = 12m + \\dfrac{12}{m}$$ 이다. 따라서 구하는 극한값은 $$\\lim_{m\\to\\infty}\\dfrac{12m + \\left(12m + \\dfrac{12}{m}\\right)}{3m + \\dfrac{3}{m}} = \\lim_{m\\to\\infty}\\dfrac{24m + \\dfrac{12}{m}}{3m + \\dfrac{3}{m}} = \\dfrac{24}{3} = 8$$ 이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "곡선 y=3/x 위 점 P와 수직 접선의 절편 R, Q가 이루는 좌표평면 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수와 수직 접선 조건을 연립해 선분 길이의 제곱을 m에 대한 유리식으로 세운 뒤 극한을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "교점 P와 수직 접선의 절편 Q, R을 m으로 매개화하여 피타고라스 정리로 거리 제곱을 구한 뒤 m->infty 극한을 계산한다.",
    "decisiveStep": "판별식 m^2n^2=12m에서 OQ^2+QR^2=24m+12/m과 OP^2=3m+3/m의 최고차항 계수비 24/3=8을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한의 활용",
      "l4": "도형 선분 길이의 극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "도형의 교점 및 접선 절편을 매개변수 m으로 표현한 무한대 극한"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q15",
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
    "hold": ""
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_EXTREMA_INTERVAL_ROOTS",
    "category": "도함수의 활용 > 함수의 극대와 극소",
    "tags": [
      "미분",
      "도함수의 활용",
      "함수의 극대와 극소",
      "열린구간에서 극값을 가질 조건"
    ],
    "content": "함수 $f(x)=2x^3+3(a-3)x^2-18ax+2$가 열린구간 $(-2,4)$에서 극댓값과 극솟값을 모두 갖도록 하는 정수 $a$의 개수는? [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "도함수 $f'(x)$를 인수분해하면 $$f'(x) = 6x^2 + 6(a-3)x - 18a = 6{x^2 + (a-3)x - 3a} = 6(x-3)(x+a)$$ 이므로 $f'(x)=0$의 두 근은 $x=3$과 $x=-a$이다. 열린구간 $(-2, 4)$에서 극댓값과 극솟값을 모두 가지려면 두 근이 서로 다르고 모두 $(-2, 4)$에 속해야 한다. $x=3$은 이미 $(-2, 4)$에 있으므로 $-2 \\lt -a \\lt 4$이고 $-a \\ne 3$이어야 한다. $$-4 \\lt a \\lt 2, \\quad a \\ne -3$$ 이 범위의 정수는 $-2, -1, 0, 1$의 $4$개이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극대와 극소 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 도함수에서 구간 조건(-2<-a<4)뿐 아니라 서로 다른 두 근 조건(a!=-3)을 챙겨야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "f'(x)=6(x-3)(x+a)의 두 근 3과 -a가 서로 다르며 모두 (-2,4)에 속하는 정수 a를 센다.",
    "decisiveStep": "-4<a<2에서 중근 조건 a=-3을 반드시 제외하여 4개를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "함수의 극대와 극소",
      "l4": "열린구간에서 극값을 가질 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
      "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
      "why": "인수분해되는 도함수의 두 근이 열린구간에 서로 다르게 존재할 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q16",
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
    "hold": ""
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_CUBIC_TANGENT_COUNT_DISCRIMINANT",
    "category": "도함수의 활용 > 접선의 방정식",
    "tags": [
      "미분",
      "도함수의 활용",
      "접선의 방정식",
      "곡선 밖에서 그은 접선의 개수"
    ],
    "content": "자연수 $n$에 대하여 점 $(n,0)$에서 곡선 $y=x^3-3x^2$에 그은 서로 다른 접선의 개수를 $a_n$이라 할 때, $\\displaystyle\\sum_{n=1}^{8}a_n$의 값은? [4.3점]",
    "choices": [
      "$19$",
      "$17$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "①",
    "solution": "$f(x) = x^3 - 3x^2$이라 하면 $f'(x) = 3x^2 - 6x$이다. 접점 $(t, t^3-3t^2)$에서의 접선이 점 $(n, 0)$을 지나므로 $$-(t^3 - 3t^2) = (3t^2 - 6t)(n - t) \\implies 2t^3 - 3(n+1)t^2 + 6nt = 0$$ $$t{2t^2 - 3(n+1)t + 6n} = 0$$ 이다. $t=0$은 항상 해이고, 이차식 $2t^2 - 3(n+1)t + 6n = 0$은 $t=0$을 근으로 갖지 않는다($6n \\ne 0$). 판별식을 $D$라 하면 $$D = 9(n+1)^2 - 48n = 9n^2 - 30n + 9 = 3(3n-1)(n-3)$$ 이다.\n\n\n* $n=1, 2$일 때 $D \\lt 0$이므로 이차식은 실근이 없어 $a_1 = 1, a_2 = 1$이다.\n* $n=3$일 때 $D = 0$이므로 중근 $1$개가 추가되어 $a_3 = 2$이다.\n* $n=4, 5, 6, 7, 8$일 때 $D \\gt 0$이므로 서로 다른 두 실근이 추가되어 $a_n = 3$이다.\n\n\n삼차함수 위의 서로 다른 접점은 서로 다른 접선을 결정하므로 $$\\sum_{n=1}^{8}a_n = 1 + 1 + 2 + 3 \\times 5 = 19$$ 이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선의 방정식 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 개수를 접점 방정식의 실근 개수로 환원하고 n에 따른 판별식 부호 변화를 합산하는 문항이다.",
    "level": "상",
    "primaryMethod": "접점 방정식 t{2t^2-3(n+1)t+6n}=0을 세우고 이차인수의 판별식 D=3(3n-1)(n-3)의 부호로 n별 접선 개수를 센다.",
    "decisiveStep": "t=0 외 이차방정식의 판별식 D=3(3n-1)(n-3) 부호를 n=1..8에 대해 분류한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "접선의 방정식",
      "l4": "곡선 밖에서 그은 접선의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "접점 삼차방정식의 실근 개수를 판별식으로 분류하여 수열 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q17",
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
    "hold": ""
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
    "conceptClusterKey": "CC_ABS_EQUATION_ROOT_COUNT_DISCONT",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "방정식 실근 개수 함수의 불연속점"
    ],
    "content": "함수 $f(x)=\\begin{cases}(x+2)^2&(x\\lt0)\\\\ (x-1)^2&(x\\ge0)\\end{cases}$일 때, $|f(x)-5|=t$인 서로 다른 실근의 개수를 $g(t)$라 하자. $g(t)$의 불연속점의 개수는? [4.5점]",
    "choices": [
      "$3$",
      "$2$",
      "$5$",
      "$1$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "방정식 $f(x) = w$의 서로 다른 실근의 개수를 $N(w)$라 하자.\n\n\n* $x \\lt 0$에서 $(x+2)^2 = w$의 실근 수는 $w \\lt 0$일 때 $0$개, $w = 0$일 때 $1$개, $0 \\lt w \\lt 4$일 때 $2$개, $w \\ge 4$일 때 $1$개이다.\n* $x \\ge 0$에서 $(x-1)^2 = w$의 실근 수는 $w \\lt 0$일 때 $0$개, $w = 0$일 때 $1$개, $0 \\lt w \\le 1$일 때 $2$개, $w \\gt 1$일 때 $1$개이다.\n\n\n따라서 $N(w)$는 $w\\lt0$일 때 $0$, $w=0$일 때 $2$, $0\\lt w\\le1$일 때 $4$, $1\\lt w\\lt4$일 때 $3$, $w\\ge4$일 때 $2$이다. 이제 $|f(x)-5|=t$의 실근 개수 $g(t)$를 구하면 다음과 같다.\n\n\n* $t \\lt 0$: 해가 없으므로 $g(t) = 0$\n* $t = 0$: $f(x)=5$이므로 $g(0) = N(5) = 2$\n* $0 \\lt t \\le 1$: $g(t) = N(5+t) + N(5-t) = 2 + 2 = 4$\n* $1 \\lt t \\lt 4$: $g(t) = N(5+t) + N(5-t) = 2 + 3 = 5$\n* $4 \\le t \\lt 5$: $g(t) = N(5+t) + N(5-t) = 2 + 4 = 6$\n* $t = 5$: $g(5) = N(10) + N(0) = 2 + 2 = 4$\n* $t \\gt 5$: $5-t \\lt 0$이므로 $g(t) = N(5+t) = 2$\n\n\n따라서 $g(t)$는 $t = 0, 1, 4, 5$의 $4$개 지점에서 불연속이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 조각 그래프 교점 수 N(w)를 정확히 세고 g(t)=N(5+t)+N(5-t)의 모든 경계 t=0,1,4,5를 검증해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "f(x)=w의 교점 수 N(w)를 먼저 구한 뒤 g(t)=N(5+t)+N(5-t)의 구간별 값 변화로 불연속점을 찾는다.",
    "decisiveStep": "5-t가 경계값 4, 1, 0을 지나는 t=1, 4, 5와 절댓값 경계 t=0을 모두 판별한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "방정식 실근 개수 함수의 불연속점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
      "why": "조각 포물선과 수평선 교점 수 함수의 불연속점 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q18",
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
    "hold": ""
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_SQUEEZE_QUOTIENT_SUB",
    "category": "함수의 극한 > 함수의 극한에 대한 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한에 대한 성질",
      "극한의 대소 관계 응용"
    ],
    "content": "[주관식1 (단답형)] [4점] (부분점수 없음) 함수 $f(x)$가 모든 실수 $x$에 대하여 $-x^2+3x\\le f(x)\\le x^2+3x$를 만족시킬 때, $\\displaystyle\\lim_{x\\to0+}\\dfrac{{f(x)}^2}{x{2x+f(x)}}$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\dfrac{9}{5}$",
    "solution": "$x \\gt 0$일 때 주어진 부등식의 각 변을 $x$로 나누면 $$-x + 3 \\le \\dfrac{f(x)}{x} \\le x + 3$$ 이다. $x\\to0+$일 때 양쪽 식이 모두 $3$으로 수렴하므로 샌드위치 정리에 의하여 $$\\lim_{x\\to0+}\\dfrac{f(x)}{x} = 3$$ 이다. 주어진 식의 분모·분자를 $x^2$으로 나누면 $$\\lim_{x\\to0+}\\dfrac{{f(x)}^2}{x{2x+f(x)}} = \\lim_{x\\to0+}\\dfrac{\\left(\\dfrac{f(x)}{x}\\right)^2}{2+\\dfrac{f(x)}{x}} = \\dfrac{3^2}{2+3} = \\dfrac{9}{5}$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한에 대한 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 x로 나눈 뒤 샌드위치 정리를 적용하고 구한 극한값을 식 변형에 대입하는 표준 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "부등식 양변을 x>0으로 나누어 lim_{x->0+} f(x)/x=3을 구한 뒤 분수식을 f(x)/x 꼴로 변형해 대입한다.",
    "decisiveStep": "분모·분자를 x^2으로 나누어 (f(x)/x)^2 / (2 + f(x)/x)로 정리한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한에 대한 성질",
      "l4": "극한의 대소 관계 응용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "부등식 나눗셈과 샌드위치 정리로 f(x)/x 극한을 구해 유리식에 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q19",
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
    "hold": ""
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
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_MVT_DIRECT_VALUE",
    "category": "도함수의 활용 > 평균값 정리",
    "tags": [
      "미분",
      "도함수의 활용",
      "평균값 정리",
      "평균값 정리를 만족시키는 상수"
    ],
    "content": "[주관식2 (단답형)] [4점] (부분점수 없음) 함수 $f(x)=x^3+3x+1$에 대하여 닫힌구간 $[-3,0]$에서 평균값 정리를 만족시키는 상수 $c$의 값을 구하시오.",
    "choices": [],
    "answer": "$-\\sqrt{3}$",
    "solution": "닫힌구간 $[-3, 0]$에서 함수 $f(x)=x^3+3x+1$은 연속이고 열린구간 $(-3, 0)$에서 미분가능하다. $f(0) = 1$, $f(-3) = -27 - 9 + 1 = -35$이므로 평균변화율은 $$\\dfrac{f(0)-f(-3)}{0-(-3)} = \\dfrac{1-(-35)}{3} = 12$$ 이다. $f'(x) = 3x^2 + 3$이므로 평균값 정리에 의하여 $$3c^2 + 3 = 12 \\implies c^2 = 3 \\implies c = \\pm\\sqrt{3}$$ 이다. $c \\in (-3, 0)$이어야 하므로 $c = -\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평균값 정리 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균변화율을 구하고 f'(c)와 같게 놓은 뒤 열린구간 조건으로 음수 해만 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "[-3,0]에서의 평균변화율 12와 도함수 f'(c)=3c^2+3을 같게 두고 (-3,0) 범위의 해를 택한다.",
    "decisiveStep": "c=+-sqrt(3) 중 열린구간 (-3,0)에 속하는 -sqrt(3)만 선택한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "평균값 정리",
      "l4": "평균값 정리를 만족시키는 상수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "평균값 정리 방정식 f'(c)=평균변화율의 열린구간 해 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q20",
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
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_ABS_PIECEWISE_TWO_BOUNDARIES",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "절댓값 구간함수의 연속"
    ],
    "content": "[주관식3 (서술형)] [7점] (부분점수 있음) 함수 $f(x)=\\begin{cases}2ax+\\dfrac{1}{8}b&(|x|\\ge4) \\\\ \\dfrac{|x|-4}{16-x^2}&(|x|\\lt4)\\end{cases}$가 모든 실수 $x$에서 연속일 때, 상수 $a, b$의 값을 각각 구하시오.",
    "choices": [],
    "answer": "$a=0,\\ b=-1$",
    "solution": "$|x| \\lt 4$일 때 $16 - x^2 = (4 - |x|)(4 + |x|)$이므로 $$f(x) = \\dfrac{|x|-4}{(4-|x|)(4+|x|)} = -\\dfrac{1}{4+|x|}$$ 이다. 따라서 경계 $x=4$와 $x=-4$에서의 안쪽 극한은 $$\\lim_{x\\to4-}f(x) = -\\dfrac{1}{8}, \\quad \\lim_{x\\to-4+}f(x) = -\\dfrac{1}{8}$$ 이다. $|x| \\ge 4$에서 $f(4) = 8a + \\dfrac{1}{8}b$, $f(-4) = -8a + \\dfrac{1}{8}b$이므로 모든 실수에서 연속이 되려면 $$8a + \\dfrac{1}{8}b = -\\dfrac{1}{8}, \\quad -8a + \\dfrac{1}{8}b = -\\dfrac{1}{8}$$ 이어야 한다. 두 식을 빼면 $16a = 0 \\implies a = 0$이고, 대입하면 $\\dfrac{1}{8}b = -\\dfrac{1}{8} \\implies b = -1$이다.\n\n\n따라서 $a = 0$, $b = -1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "16-x^2을 |x|로 인수분해해 약분하고 두 경계점 x=±4에서 연립방정식을 세우는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "|x|<4 식을 -1/(4+|x|)로 약분한 뒤 x=4, -4 두 경계에서 연속 조건을 연립한다.",
    "decisiveStep": "16-x^2=(4-|x|)(4+|x|) 약분 후 x=+-4 대칭 연속식으로 a=0, b=-1을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "절댓값 구간함수의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "절댓값 유리식 약분 후 두 경계 x=±4 연속 조건 연립"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q21",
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
    "hold": ""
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_ODD_CUBIC_EXTREMA_DETERMINE",
    "category": "도함수의 활용 > 함수의 극대와 극소",
    "tags": [
      "미분",
      "도함수의 활용",
      "함수의 극대와 극소",
      "대칭성과 극값 조건"
    ],
    "content": "[주관식4 (서술형)] [7점] (부분점수 있음) 다항함수 $f(x)$가 다음 조건을 만족시킬 때, $f(x)$를 구하고, $f(2)$를 구하시오.\n\n\n(가) $\\displaystyle\\lim_{x\\to\\infty}\\dfrac{f(x)}{x^3}=3$ (나) 모든 실수 $x$에 대하여 $f(x)=-f(-x)$이다. (다) 곡선 $y=f(x)$는 $x=-2$에서 극값을 갖는다.",
    "choices": [],
    "answer": "$f(x)=3x^3-36x,\\ f(2)=-48$",
    "solution": "조건 (가)에서 $\\lim_{x\\to\\infty}\\dfrac{f(x)}{x^3} = 3$이므로 $f(x)$는 최고차항의 계수가 $3$인 삼차함수이다. 조건 (나)에서 $f(-x) = -f(x)$이므로 $f(x)$는 기함수이며 짝수 차수 항과 상수항이 없다. 따라서 $$f(x) = 3x^3 + ax \\quad (a\\text{는 상수})$$ 로 둘 수 있다. 조건 (다)에서 $x=-2$에서 극값을 가지므로 $f'(-2) = 0$이다. $f'(x) = 9x^2 + a$이므로 $$f'(-2) = 9(-2)^2 + a = 36 + a = 0 \\implies a = -36$$ 이다. 따라서 $f(x) = 3x^3 - 36x$이고, $$f(2) = 3(8) - 36(2) = 24 - 72 = -48$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극대와 극소 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극한 차수 판정, 기함수 성질, 극점 미분계수 0 조건을 차례로 결합해 삼차함수를 결정하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "무한대 극한으로 3x^3 차수와 계수를, 기함수 대칭성으로 f(x)=3x^3+ax를 정하고 f'(-2)=0으로 a=-36을 구한다.",
    "decisiveStep": "f(-x)=-f(x)로 짝수항 소거 후 f'(-2)=36+a=0을 푼다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "함수의 극대와 극소",
      "l4": "대칭성과 극값 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
      "templateKey": "TPL_LOCAL_DERIVATIVE_CONSTRAINT_FUNCTION_DETERMINE",
      "why": "극한·기함수 대칭성·극값 조건으로 삼차함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q22",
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
    "hold": ""
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_SLIDING_INTERVAL_MAX_NONDIFF",
    "category": "도함수의 활용 > 함수의 최대와 최소",
    "tags": [
      "미분",
      "도함수의 활용",
      "함수의 최대와 최소",
      "이동 구간 최댓값 함수의 미분불가능점"
    ],
    "content": "[주관식5 (서술형)] [7점] (부분점수 있음) 실수 전체의 집합에서 연속인 함수 $f(x)$가 $$f(x)=\\begin{cases}x+8&(x\\le0)\\ax^2+bx+8&(x\\gt0)\\end{cases}$$ 일 때, 실수 $t$에 대하여 닫힌구간 $[t-1,t]$에서 함수 $f(x)$의 최댓값을 $g(t)$라 하자. 함수 $g(t)$가 다음 조건을 만족시킬 때, $f(3)$의 값을 구하시오. (단, $a, b$는 상수이고 $a\\gt0$이다.)\n\n\n(가) $\\left\\{k \\,\\middle|\\, \\displaystyle\\lim_{h\\to0+}\\dfrac{g(k+h)-g(k)}{h}\\ne\\lim_{h\\to0-}\\dfrac{g(k+h)-g(k)}{h}\\right\\}=\\{0,1,4\\}$ (나) $g(5)=0$",
    "choices": [],
    "answer": "$-\\dfrac{8}{5}$",
    "solution": "$q(x) = ax^2 + bx + 8$($a \\gt 0$)이라 하자. $t \\lt 0$이면 $[t-1, t] \\subset (-\\infty, 0]$이므로 $g(t) = t + 8$이다. $0 \\lt t \\lt 1$이면 구간이 $0$을 포함하므로 $g(t) = \\max{8, q(t)}$이다.\n\n\n만약 $b \\ge 0$이면 모든 $t \\gt 0$에서 $q(t) \\gt 8$이고 $t=1$ 좌우에서 모두 오른쪽 끝점 $q(t)$가 최댓값이 되어 $g(t)$가 $t=1$에서 미분가능하므로 조건 (가)에 모순이다. 따라서 $b \\lt 0$이다. $q(x) = 8$의 양의 해를 $r = -\\dfrac{b}{a} \\gt 0$이라 하자. $r \\le 1$이면 $t=1$에서 전환 후 $t \\gt 1$에서 새로운 미분불가능점이 $t=4$에 생길 수 없으므로 $r \\gt 1$이다.\n\n\n따라서 $0 \\le t \\le 1$에서는 $g(t) = 8$이고, $t \\gt 1$에서는 아래로 볼록한 이차함수 $q(x)$의 최댓값이 구간 양 끝점 $q(t-1)$과 $q(t)$ 중 큰 값으로 결정된다. 두 끝점의 값이 같아지는 시점은 $$q(t) - q(t-1) = a(2t - 1) + b = 0 \\implies t = \\dfrac{a - b}{2a} = \\dfrac{1 + r}{2}$$ 이며, 이 점에서 $g(t)$의 좌·우미분계수가 달라진다. 조건 (가)에 의해 이 전환점이 $4$이므로 $$\\dfrac{1 + r}{2} = 4 \\implies r = 7 \\implies b = -7a$$ 이다. $t = 5 \\gt 4$에서는 오른쪽 끝점이 최댓값을 주므로 조건 (나)에서 $$g(5) = q(5) = 25a + 5(-7a) + 8 = -10a + 8 = 0 \\implies a = \\dfrac{4}{5}, \\quad b = -\\dfrac{28}{5}$$ 이다. 따라서 $$f(3) = 9a + 3b + 8 = 9 \\times \\dfrac{4}{5} + 3 \\times \\left(-\\dfrac{28}{5}\\right) + 8 = \\dfrac{36 - 84 + 40}{5} = -\\dfrac{8}{5}$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 최대와 최소 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이동 구간 최댓값 함수 g(t)의 구간별 구조를 역추적해 세 첨점 {0,1,4}의 기원을 밝히고 미정계수를 결정하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "구간 [t-1,t] 최댓값 g(t)의 전환점 q(t)=q(t-1) 시점 (1+r)/2=4와 g(5)=q(5)=0을 연립해 a, b를 구한다.",
    "decisiveStep": "t=1 미분불가능 조건에서 r>1을 추론하고 전환점 (1+r)/2=4로 b=-7a를 결정한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "함수의 최대와 최소",
      "l4": "이동 구간 최댓값 함수의 미분불가능점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MAX_MIN",
      "templateKey": "TPL_FUNCTION_DOMAIN_OPTIMIZATION",
      "why": "이동하는 닫힌구간에서의 최댓값 함수 g(t)의 첨점 위치 조건 해석"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_수학II_유사_Q23",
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
    "hold": ""
  }
];
