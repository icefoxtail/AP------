/* 2023학년도 팔마고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "23_팔마고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "23_팔마고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "23_팔마고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_팔마고_2학기_중간_고2_수학II.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "수학II",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-21"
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
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_CUBIC_DERIV_PARAM_5",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "$f(x)=x^3-ax-10$에 대하여 $f'(2)=7$을 만족시키는 상수 $a$의 값은? [3.7점]",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$f'(x) = 3x^2 - a$이므로 $f'(2) = 12 - a = 7$에서 $a = 5$이다. 정답은 ②이다.",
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
    "difficultyReason": "삼차함수를 미분하고 x=2를 대입해 일차방정식을 푸는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "도함수 f'(x)=3x^2-a에 x=2를 대입해 12-a=7을 풀어 a를 구한다.",
    "decisiveStep": "12 - a = 7에서 a = 5를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "도함수에 미분계수 조건을 대입해 미정계수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q01",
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
    "conceptClusterKey": "CC_GRAPH_COMP_LIMIT_SUM5",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "함수 $f$에 대하여 $\\lim_{t\\to0^+}f(t)=3$이고 $\\lim_{t\\to-1^-}f(t)=2$이다. $\\lim_{x\\to -1+}f(x+1)+\\lim_{x\\to 1+}f(-x)$의 값은? [3.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "* $x \\to -1+$이면 $x+1 \\to 0+$이므로 $\\lim_{x\\to -1+}f(x+1) = \\lim_{t\\to 0+}f(t) = 3$\n* $x \\to 1+$이면 $-x \\to -1-$이므로 $\\lim_{x\\to 1+}f(-x) = \\lim_{u\\to -1-}f(u) = 2$ 따라서 구하는 값은 $3 + 2 = 5$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 함수 y=f(x)의 극한 판독용 좌표평면 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q02"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q02"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "-x의 접근 방향이 반대로 바뀜을 파악해 그래프에서 극한값을 읽어야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "합성된 변수의 접근 방향(0+, -1-)을 판별한 뒤 그래프에서 해당 우극한과 좌극한을 읽어 더한다.",
    "decisiveStep": "lim_{t->0+} f(t)=3과 lim_{u->-1-} f(u)=2를 더해 5를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "합성함수의 방향성 극한을 그래프에서 읽기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q02",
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_ROLLE_QUARTIC_SQRT3",
    "category": "도함수의 활용(1) > 평균값 정리 기초",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "평균값 정리 기초",
      "기울기 조건"
    ],
    "content": "함수 $f(x)=x^4-6x^2+10$에 대하여 닫힌구간 $[-1, \\sqrt{5}]$에서 롤의 정리를 만족하는 실수 $c$가 될 수 있는 모든 값의 합은? [3.8점]",
    "choices": [
      "$0$",
      "$\\sqrt{3}$",
      "$2$",
      "$\\sqrt{5}$",
      "$2\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "$f(-1) = 1 - 6 + 10 = 5$, $f(\\sqrt{5}) = 25 - 30 + 10 = 5$이므로 롤의 정리를 만족시키는 $c \\in (-1, \\sqrt{5})$는 $f'(c)=0$의 근이다. $f'(x) = 4x^3 - 12x = 4x(x^2 - 3) = 0$에서 $x = 0,\\ \\pm\\sqrt{3}$이고, 이 중 $-1 < x < \\sqrt{5}$에 속하는 값은 $0$과 $\\sqrt{3}$뿐이다. 따라서 합은 $0 + \\sqrt{3} = \\sqrt{3}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평균값 정리 기초 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도함수의 근 중 주어진 열린구간에 속하는 것만 걸러내어 합을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "f'(x)=4x(x^2-3)=0의 세 근 중 열린구간 (-1, sqrt(5))에 속하는 0, sqrt(3)을 골라 합산한다.",
    "decisiveStep": "-sqrt(3) < -1이므로 0과 sqrt(3)만 선택한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "평균값 정리 기초",
      "l4": "기울기 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "사차함수에서 롤의 정리를 만족하는 c 값 선별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q03",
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_DERIV_DEF_RATIO_5F2",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "미분가능한 함수 $f(x)$에 대하여 $\\lim_{x\\to 2}\\dfrac{f(x)-f(2)}{x^2-4}=2$일 때, $\\lim_{h\\to 0}\\dfrac{f(2+5h)-f(2)}{h}$의 값은? [3.8점]",
    "choices": [
      "$10$",
      "$20$",
      "$40$",
      "$50$",
      "$80$"
    ],
    "answer": "③",
    "solution": "$\\lim_{x\\to 2}\\dfrac{f(x)-f(2)}{x^2-4} = \\lim_{x\\to 2}\\dfrac{f(x)-f(2)}{x-2}\\cdot\\dfrac{1}{x+2} = \\dfrac{f'(2)}{4} = 2$이므로 $f'(2) = 8$이다. 따라서 $$\\lim_{h\\to 0}\\dfrac{f(2+5h)-f(2)}{h} = 5f'(2) = 5 \\times 8 = 40$$ 정답은 ③이다.",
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
    "difficultyReason": "미분계수의 정의를 두 번 연속으로 적용해 값을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "첫째 극한을 f'(2)/4=2로 해석해 f'(2)=8을 구하고 둘째 극한 5f'(2)를 계산한다.",
    "decisiveStep": "f'(2)=8로부터 5f'(2)=40을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분계수 정의의 변형 두 개를 연결해 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q04",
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
    "conceptClusterKey": "CC_POLY_DET_QUAD_2_26",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "다항함수 $f(x)$가 $\\lim_{x\\to\\infty}\\dfrac{f(x)}{x^2-4}=1$, $\\lim_{x\\to 2}\\dfrac{f(x)}{x^2-4}=3$을 만족시킬 때, $2f(3)$의 값은? [3.8점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 조건에서 $f(x)$는 최고차항의 계수가 $1$인 이차함수이고, 두 번째 조건에서 $f(2)=0$이므로 $f(x)=(x-2)(x-r)$로 놓을 수 있다. $$\\lim_{x\\to 2}\\dfrac{(x-2)(x-r)}{(x-2)(x+2)} = \\dfrac{2-r}{4} = 3 \\implies r = -10$$ 따라서 $f(x)=(x-2)(x+10)$이므로 $2f(3) = 2(1)(13) = 26$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "최고차항 계수와 인수정리를 결합해 이차함수를 결정하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "무한대 극한으로 최고차항 계수 1, x=2 극한으로 인수 (x-2)를 정한 뒤 극한값 3으로 r=-10을 구한다.",
    "decisiveStep": "(2-r)/4 = 3에서 r=-10을 구해 2f(3)=26을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "무한대·유한점 극한으로 이차다항식 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q05",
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_EXT_TANGENT_QUAD_SLOPE_PROD",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "점 $(0, -2)$에서 곡선 $y=x^2-2x+2$에 그은 두 접선의 기울기의 곱은? [4.0점]",
    "choices": [
      "$-16$",
      "$-12$",
      "$-8$",
      "$-4$",
      "$12$"
    ],
    "answer": "②",
    "solution": "접점을 $(t, t^2-2t+2)$라 하면 접선의 기울기는 $y'|_{x=t} = 2t-2$이고, 접선이 $(0, -2)$를 지나므로 $$-2 - (t^2-2t+2) = (2t-2)(-t) \\implies -t^2 + 2t - 4 = -2t^2 + 2t \\implies t^2 = 4$$ 따라서 $t = \\pm 2$이며, 두 접선의 기울기는 $t=2$일 때 $2$, $t=-2$일 때 $-6$이므로 곱은 $2 \\times (-6) = -12$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외부점을 지나는 접선 방정식에서 이차방정식으로 두 접점 t를 구해 기울기 곱을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "접점 (t, t^2-2t+2)에서의 접선이 (0,-2)를 지난다는 방정식으로 t=±2를 구해 두 기울기를 곱한다.",
    "decisiveStep": "t^2=4에서 기울기 2와 -6을 구해 곱 -12를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "이차곡선 외부점에서 그은 두 접선의 기울기 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q06",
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_ABS_CONT_GRAPH_SUM8",
    "category": "함수의 연속 > 연속의 뜻",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속의 뜻",
      "한 점에서의 연속"
    ],
    "content": "함수 $f$는 $x=1,4$에서 연속이다. 아래 표는 나머지 정수에서의 좌극한, 우극한 및 함숫값이다.\n \n| $x$ | 좌극한 | 우극한 | 함숫값 |\n| --- | --- | --- | --- |\n| $0$ | $1$ | $-1$ | $-1$ |\n| $2$ | $2$ | $1$ | $1$ |\n| $3$ | $1$ | $-1$ | $1$ |\n| $5$ | $1$ | $1$ | $0$ |\n\n 정수 $a$ $(-1 < a < 6)$에 대하여 함수 $|f(x)|$가 $x=a$에서 연속이 되도록 하는 모든 $a$의 합은? [4.0점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$-1 < a < 6$인 정수 $a = 0, 1, 2, 3, 4, 5$에서 $|f(x)|$의 좌극한·우극한·함숫값을 비교하면\n\n\n* $a=0$: $|\\lim_{x\\to 0-}f(x)|=|1|=1$, $|\\lim_{x\\to 0+}f(x)|=|-1|=1$, $|f(0)|=|-1|=1$ (연속)\n* $a=1, 4$: $f(x)$가 연속이므로 $|f(x)|$도 연속\n* $a=2$: 좌극한 절댓값 $2$, 우극한 절댓값 $1$ (불연속)\n* $a=3$: 좌극한·우극한·함숫값의 절댓값이 모두 $1$ (연속)\n* $a=5$: 극한 절댓값 $1$, $|f(5)|=0$ (불연속) 따라서 조건을 만족하는 정수는 $0, 1, 3, 4$이고 합은 $8$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 함수 y=f(x)의 |f(x)| 연속성 판독용 좌표평면 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q07"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(x)가 부호만 바뀌어 불연속인 점에서도 |f(x)|는 연속이 됨을 그래프에서 가려내야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "정수점 a=0~5에서 좌극한·우극한·함숫값의 절댓값이 모두 일치하는 점을 그래프에서 찾는다.",
    "decisiveStep": "a=0, 1, 3, 4에서 |f(x)|가 연속임을 찾아 합 8을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속의 뜻",
      "l4": "한 점에서의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
      "why": "그래프에서 절댓값 함수 |f(x)|의 연속점 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q07",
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_RATIONAL_CONT_DISC_11",
    "category": "함수의 연속 > 연속의 뜻",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속의 뜻",
      "구간에서의 연속"
    ],
    "content": "함수 $f(x)=\\dfrac{3x-1}{x^2+ax+9}$가 모든 실수 $x$에서 연속일 때, 정수 $a$의 값의 개수는? [4.1점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "①",
    "solution": "유리함수가 모든 실수 $x$에서 연속이려면 분모 $x^2+ax+9 \\ne 0$이어야 하므로 이차방정식 $x^2+ax+9=0$의 판별식 $D < 0$이어야 한다. $$D = a^2 - 36 < 0 \\implies -6 < a < 6$$ 따라서 정수 $a$는 $-5, -4, \\dots, 5$의 $11$개이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속의 뜻 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모가 0이 되지 않을 조건을 판별식 D<0으로 바꾸어 정수 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "분모 x^2+ax+9=0이 실근을 갖지 않도록 판별식 D=a^2-36<0의 정수해 개수를 센다.",
    "decisiveStep": "-6 < a < 6에서 정수 11개를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속의 뜻",
      "l4": "구간에서의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": null,
      "why": "유리함수의 전실수 연속 조건과 이차식 판별식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q08",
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
    "conceptClusterKey": "CC_DIFF_QUOTIENT_QUAD_G7",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "$f(2)=3$, $f'(2)=2$인 다항함수 $f(x)$와 최고차항의 계수가 $1$인 이차함수 $g(x)$가 $\\lim_{x\\to 2}\\dfrac{f(x)-g(x)}{x-2}=5$를 만족시킬 때, $g(1)$의 값은? [4.1점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$x\\to 2$일 때 분모가 $0$이므로 $g(2) = f(2) = 3$이고, 극한값은 $f'(2) - g'(2) = 5$이므로 $g'(2) = 2 - 5 = -3$이다. $g(x) = x^2 + px + q$라 하면 $g'(2) = 4 + p = -3 \\implies p = -7$이고, $g(2) = 4 - 14 + q = 3 \\implies q = 13$이다. 따라서 $g(x) = x^2 - 7x + 13$이므로 $g(1) = 1 - 7 + 13 = 7$이다. 정답은 ③이다.",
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
    "difficultyReason": "0/0 꼴과 미분계수 정의를 이용해 g(2)와 g'(2)를 추출하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "극한 수렴 조건으로 g(2)=3, g'(2)=-3을 구해 이차함수 g(x)를 결정한다.",
    "decisiveStep": "g(x)=x^2-7x+13을 구해 g(1)=7을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "두 함수의 차의 미분계수 극한으로 이차함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q09",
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PROD_RULE_AT_3_18",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "미분법"
    ],
    "content": "미분가능한 두 함수 $f(x)$, $g(x)$가 $\\lim_{x\\to 3}\\dfrac{f(x)-4}{x-3}=2$, $\\lim_{x\\to 3}\\dfrac{g(x)+1}{x-3}=5$를 만족시킬 때, 함수 $f(x)g(x)$의 $x=3$에서의 미분계수는? [4.1점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "주어진 극한에서 $f(3)=4,\\ f'(3)=2,\\ g(3)=-1,\\ g'(3)=5$이다. 곱의 미분법에 의하여 $$(fg)'(3) = f'(3)g(3) + f(3)g'(3) = 2 \\times (-1) + 4 \\times 5 = 18$$ 정답은 ⑤이다.",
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
    "difficultyReason": "두 극한에서 네 값을 읽어 곱의 미분법 공식에 바로 대입하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 극한에서 f(3)=4, f'(3)=2, g(3)=-1, g'(3)=5를 읽고 곱의 미분법으로 (fg)'(3)을 계산한다.",
    "decisiveStep": "2×(-1) + 4×5 = 18을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "극한 조건으로 함숫값과 미분계수를 읽어 곱의 미분법 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q10",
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
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_EVEN_FUNC_DERIV_RATIO_M2",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "미분가능한 함수 $y=f(x)$의 그래프는 $y$축에 대하여 대칭이고 $f'(-1)=2$, $f'(-2)=8$일 때, $\\lim_{x\\to -1}\\dfrac{f(x+3)-f(2)}{f(x^2)-f(1)}$의 값은? [4.1점]",
    "choices": [
      "$8$",
      "$4$",
      "$2$",
      "$-2$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "$f(-x)=f(x)$의 양변을 미분하면 $-f'(-x)=f'(x)$이므로 $f'(1)=-2,\\ f'(2)=-8$이다. 분모·분자를 $x+1$로 나누면 $$\\lim_{x\\to -1}\\dfrac{f(x+3)-f(2)}{x+1} = f'(2) = -8$$ $$\\lim_{x\\to -1}\\dfrac{f(x^2)-f(1)}{x+1} = \\lim_{x\\to -1}\\dfrac{f(x^2)-f(1)}{x^2-1}\\cdot(x-1) = f'(1)\\cdot(-2) = 4$$ 따라서 구하는 극한값은 $\\dfrac{-8}{4} = -2$이다. 정답은 ④이다.",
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
    "difficultyReason": "우함수의 도함수 부호 반전과 분모의 x^2-1 인수분해를 결합해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "우함수의 도함수가 기함수임을 이용해 f'(1), f'(2)를 구하고 분모·분자를 x+1로 나누어 계산한다.",
    "decisiveStep": "f'(2) / {f'(1)·(-2)} = -8/4 = -2를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "우함수의 도함수 대칭성과 미분계수 극한 비율"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q11",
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PIECEWISE_DIFF_AT_1_M4",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "함수 $f(x)=\\begin{cases}x^3-ax+2b&(x<1)\\\\ 5x-b&(x\\ge 1)\\end{cases}$가 실수 전체의 집합에서 미분가능할 때, $3ab$의 값은? (단, $a, b$는 상수이다.) [4.1점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-2$"
    ],
    "answer": "④",
    "solution": "$x=1$에서 미분가능하므로 좌·우미분계수가 같아야 한다: $3 - a = 5 \\implies a = -2$. 또한 $x=1$에서 연속이므로 $1 - a + 2b = 5 - b \\implies 3 + 2b = 5 - b \\implies 3b = 2 \\implies b = \\dfrac{2}{3}$. 따라서 $3ab = 3 \\times (-2) \\times \\dfrac{2}{3} = -4$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 x=1에서 연속성과 좌·우미분계수 일치 두 조건을 연립하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "경계 x=1에서 좌·우미분계수 일치(3-a=5)와 연속 조건(1-a+2b=5-b)을 연립한다.",
    "decisiveStep": "a=-2, b=2/3를 구해 3ab=-4를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "구간별 함수의 실수 전체 미분가능 조건으로 미정계수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q12",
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_MIN_DIST_PARALLEL_TANGENT_12",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접점 조건"
    ],
    "content": "곡선 $y=x^3+2$ $(x>0)$ 위를 움직이는 점 $P$와 직선 $y=12x-14$ 사이의 거리를 최소가 되게 하는 곡선 위의 점 $P$의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [4.5점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "①",
    "solution": "곡선 위 점의 $y$좌표와 같은 $x$에서의 직선의 $y$좌표의 차는 $x^3+2-(12x-14)=x^3-12x+16=(x-2)^2(x+4)$이다. $x>0$에서 이 차는 $x=2$에서만 $0$이므로, 직선과의 거리는 그 점에서만 최솟값 $0$을 갖는다. $P=(2,10)$이므로 $a+b=12$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionImage": "assets/images/23_팔마고_2학기_중간_고2_수학II_유사/q13-solution.svg",
    "solutionImageAlt": "곡선 y=x³+2와 직선 y=12x−14는 점 P(2,10)에서 접한다. 따라서 이 점에서 직선까지의 거리는 0이다.",
    "solutionImageCaption": "파란 곡선과 주황 점선의 유일한 접점",
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_팔마고_2학기_중간_고2_수학II_유사/q13-solution.plan.json",
      "reason": "곡선 y=x³+2와 직선 y=12x−14는 점 P(2,10)에서 접한다. 따라서 이 점에서 직선까지의 거리는 0이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행한 접선의 기울기 조건 3a^2=12로 최단거리 접점을 찾는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "곡선 위 점과 직선 사이 거리가 최소일 때 접선이 직선과 평행함을 이용해 3a^2=12를 푼다.",
    "decisiveStep": "a=2, b=10을 구해 a+b=12를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
      "why": "직선과 곡선 사이 최단 거리를 평행 접선 조건으로 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q13",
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
    "conceptClusterKey": "CC_PROD_CONT_SHIFTED_0_M8",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "함수 $f(x)=\\begin{cases}x+4&(x\\le 0)\\\\ 2x+k&(x>0)\\end{cases}$에 대하여 $f(x)f(x+1)$이 $x=0$에서 연속이 되도록 하는 모든 상수 $k$의 값의 곱은? [4.5점]",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$8$",
      "$12$"
    ],
    "answer": "③",
    "solution": "$x\\to 0-$일 때 $f(x)\\to 4,\\ f(x+1)\\to 2+k$이고, $x\\to 0+$일 때 $f(x)\\to k,\\ f(x+1)\\to 2+k$이며 $f(0)f(1)=4(2+k)$이다. 연속이려면 $4(2+k) = k(2+k)$이어야 하므로 $$(2+k)(4-k) = 0 \\implies k = -2 \\text{ 또는 } k = 4$$ 따라서 모든 $k$의 곱은 $(-2) \\times 4 = -8$이다. 정답은 ③이다.",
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
    "difficultyReason": "x=0에서 f(x+1)은 x=1 부근의 연속 조각을 따름을 파악해 곱함수의 좌·우극한을 일치시키는 문항이다.",
    "level": "중",
    "primaryMethod": "x=0에서 f(x)f(x+1)의 좌극한 4(2+k)와 우극한 k(2+k)를 같게 두어 k의 이차방정식을 푼다.",
    "decisiveStep": "(2+k)(4-k)=0에서 k=-2, 4를 구해 곱 -8을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "평행이동된 불연속 함수와의 곱이 x=0에서 연속일 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q14",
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_AVG_RATE_FUNC_INTERSECT_6",
    "category": "도함수의 활용(2) > 최대·최소",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "양수 $t$와 함수 $f(x)=\\begin{cases}15x&(x\\le 1)\\\\ x^3+ax^2+bx&(x>1)\\end{cases}$에 대하여 닫힌구간 $[0, t]$에서 함수 $f(x)$의 평균변화율을 $g(t)$라 하자. 함수 $g(t)$가 $t>0$에서 미분가능할 때, 함수 $y=g(t)$의 그래프와 직선 $y=mt$의 교점이 존재하도록 하는 실수 $m$의 최솟값은? (단, $a$와 $b$는 상수이다.) [4.5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$f(0)=0$이므로 $g(t)=\\dfrac{f(t)}{t}$이다. 즉 $0 < t \\le 1$에서 $g(t)=15$, $t>1$에서 $g(t)=t^2+at+b$이다. $t=1$에서 미분가능하므로 $1+a+b=15$이고 $2+a=0$에서 $a=-2,\\ b=16$이다.\n\n\n* $0 < t \\le 1$: $mt=15 \\implies m \\ge 15$\n* $t > 1$: $mt = t^2-2t+16 \\implies m = t + \\dfrac{16}{t} - 2$ $\\varphi(t) = t + \\dfrac{16}{t} - 2$ ($t>1$)는 $\\varphi'(t) = 1 - \\dfrac{16}{t^2} = 0$인 $t=4$에서 최솟값 $\\varphi(4) = 4 + 4 - 2 = 6$을 갖는다. 따라서 $m$의 최솟값은 $6$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최대·최소 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균변화율 함수 g(t)를 구해 미분가능 조건을 풀고, t>1 구간에서 직선 기울기 m의 최솟값을 다시 최적화해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "g(t)=f(t)/t의 t=1 미분가능 조건으로 a=-2, b=16을 구한 뒤 m=t+16/t-2의 최솟값을 미분으로 구한다.",
    "decisiveStep": "t=4에서 t+16/t-2의 최솟값 6을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MAX_MIN",
      "templateKey": "TPL_FUNCTION_DOMAIN_OPTIMIZATION",
      "why": "평균변화율 함수의 미분가능 조건과 직선과의 교점 조건 최적화"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q15",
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_INVERSE_EXISTS_QUAD_MIN8",
    "category": "도함수의 활용(2) > 증가·감소와 극값",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "증가·감소와 극값",
      "증감표"
    ],
    "content": "최고차항의 계수가 $1$인 이차함수 $f(x)$에 대하여 함수 $g(x)=\\begin{cases}3x+1&(x<1)\\\\ f(x)&(x\\ge 1)\\end{cases}$이라 하자. 함수 $g(x)$는 실수 전체의 집합에서 연속이고, 함수 $g(x)$의 역함수가 존재하도록 하는 모든 함수 $f(x)$에 대하여 $f(3)$의 최솟값은? [4.6점]",
    "choices": [
      "$6$",
      "$8$",
      "$9$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$g(x)$가 연속이고 역함수가 존재하며 $x<1$에서 증가하므로 실수 전체에서 증가해야 한다. 연속 조건에서 $f(1) = 3(1)+1 = 4$이므로 $f(x) = x^2 + px + q$라 하면 $1+p+q=4$, 즉 $q = 3-p$이다. 또한 $[1, \\infty)$에서 증가하려면 축 $-\\dfrac{p}{2} \\le 1$, 즉 $p \\ge -2$이어야 한다. 따라서 $f(3) = 9 + 3p + (3-p) = 12 + 2p \\ge 12 - 4 = 8$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증가·감소와 극값 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 존재 조건을 단조증가로 해석하고 포물선 축의 위치 조건으로 f(3)의 최솟값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "연속 조건 f(1)=4와 역함수 존재를 위한 [1,∞) 증가 조건(-p/2<=1)으로 f(3)=12+2p를 최소화한다.",
    "decisiveStep": "p >= -2에서 f(3) >= 8을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "증가·감소와 극값",
      "l4": "증감표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY",
      "templateKey": "TPL_MONOTONICITY_DIRECT",
      "why": "구간별 함수의 역함수 존재 조건과 이차함숫값 최솟값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q16",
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
    "conceptClusterKey": "CC_PARALLEL_TANGENT_VIETA_1",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접점 조건"
    ],
    "content": "곡선 $y=x^3+ax^2-2x+5$ 위의 서로 다른 두 점 $A, B$에서의 접선이 서로 평행하다. 두 점 $A, B$의 $x$좌표의 합과 곱은 각각 $-8$, $3$이고, 점 $A$에서의 접선의 기울기는 $m$이다. $a+m$의 값은? (단, $a, m$은 상수이다.) [4.6점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": "④",
    "solution": "두 점의 $x$좌표를 $\\alpha, \\beta$ ($\\alpha \\ne \\beta$)라 하면 $y'(\\alpha) = y'(\\beta)$에서 $$3(\\alpha^2-\\beta^2) + 2a(\\alpha-\\beta) = 0 \\implies 3(\\alpha+\\beta) + 2a = 0$$ $\\alpha+\\beta=-8$이므로 $-24 + 2a = 0 \\implies a = 12$이다. 또한 $\\alpha$는 $x^2 + 8x + 3 = 0$의 근이므로 $\\alpha^2 = -8\\alpha - 3$이다. 따라서 $m = 3\\alpha^2 + 24\\alpha - 2 = 3(-8\\alpha - 3) + 24\\alpha - 2 = -11$이므로 $a + m = 12 + (-11) = 1$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 조건에서 대칭식을 약분해 a를 구하고, 이차방정식 차수 낮추기로 m을 소거해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "y'(α)=y'(β)에서 a=12를 구하고 근과 계수의 관계 이차식 α^2=-8α-3으로 차수를 낮춰 m=-11을 구한다.",
    "decisiveStep": "a=12와 m=-11을 더해 1을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
      "why": "평행한 두 접선의 접점 근과 계수의 관계를 이용한 기울기 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q17",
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
    "conceptClusterKey": "CC_RATIO_ZERO_POLY_DET_50",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "[서답형 1(단답형 1)] 삼차함수 $f(x)=x^3+ax^2+bx+12$와 최고차항의 계수가 $1$인 이차함수 $g(x)$가 다음 조건을 만족시킨다.\n\n\n(가) $\\lim_{x\\to 2}\\dfrac{f(x)}{g(x)}=0$, $\\lim_{x\\to 3}\\dfrac{g(x)}{f(x)}=4$ (나) $g(2)=0$\n\n\n$g(4)$의 값을 구하시오. (단, $a$와 $b$는 상수이다.) [5점]",
    "choices": [],
    "answer": "50",
    "solution": "$g(x) = (x-2)(x-k)$로 놓으면 $\\lim_{x\\to 2}\\dfrac{f(x)}{g(x)}=0$이고 $f$의 상수항이 $12$이므로 $f(x) = (x-2)^2(x-c)$에서 $4(-c)=12 \\implies c=-3$이다. 즉 $f(x) = (x-2)^2(x+3)$이므로 $f(3) = 1 \\times 6 = 6$이다. 두 번째 극한에서 $\\dfrac{g(3)}{f(3)} = \\dfrac{3-k}{6} = 4 \\implies 3-k=24 \\implies k = -21$이다. 따라서 $g(x) = (x-2)(x+21)$이므로 $g(4) = 2 \\times 25 = 50$이다.",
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
    "difficultyReason": "극한값이 0이 되는 조건에서 (x-2)^2 인수를 추론하고 상수항과 다른 점의 극한을 연결해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "f(x)/g(x)->0에서 f가 (x-2)^2을 인수로 가짐을 도출하고 상수항 12와 x=3 극한으로 f, g를 확정한다.",
    "decisiveStep": "(3-k)/6 = 4에서 k=-21을 구해 g(4)=50을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "두 다항식의 극한 조건으로 인수 차수 비교 및 함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q18",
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
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "CC_SYMM_DERIV_AT_2_M7",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "[서답형 2(단답형 2)] 최고차항의 계수가 $1$인 삼차함수 $f(x)$가 모든 실수 $x$에 대하여 $f'(2+x)=f'(2-x)$를 만족시키고 $f(0)=f'(0)=0$일 때, $f(-1)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "-7",
    "solution": "$f'(2+x)=f'(2-x)$이므로 최고차항의 계수가 $3$인 이차함수 $f'(x)$의 축은 $x=2$이다. $f'(x) = 3(x-2)^2 + C$에서 $f'(0) = 12 + C = 0 \\implies C = -12$이므로 $$f'(x) = 3(x-2)^2 - 12 = 3x^2 - 12x$$ $f(0)=0$이므로 $f(x) = x^3 - 6x^2$이고, 따라서 $f(-1) = -1 - 6 = -7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도함수의 대칭식 f'(2+x)=f'(2-x)를 이차함수의 축으로 해석해 원함수를 복원하는 문항이다.",
    "level": "중",
    "primaryMethod": "f'(2+x)=f'(2-x)에서 도함수 대칭축 x=2를 세우고 f'(0)=f(0)=0으로 f(x)를 결정한다.",
    "decisiveStep": "f(x) = x^3 - 6x^2을 구해 f(-1) = -7을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "도함수의 선대칭성과 초기 조건으로 삼차함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q19",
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
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_DISC_PROD_CONT_AT_M2",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "[서답형 3(서술형 1)] 함수 $f(x)=\\begin{cases}\\dfrac{x-1}{x+2}&(x\\ne -2)\\\\ 3&(x=-2)\\end{cases}$에 대하여 함수 $g(x)=(x^2+ax+b)f(x)$가 $x\\le 0$인 모든 $x$에 대하여 연속일 때, $g(3)$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "10",
    "solution": "$x=-2$에서 연속이려면 극한값이 존재해야 하므로 $x^2+ax+b$는 $x+2$를 인수로 가져야 한다. $x^2+ax+b = (x+2)(x+s)$라 하면 $g(-2) = 0 \\times 3 = 0$이고 $$\\lim_{x\\to -2}g(x) = \\lim_{x\\to -2}(x+s)(x-1) = (-2+s)(-3) = 0 \\implies s = 2$$ 따라서 $x \\ne -2$에서 $g(x) = (x+2)^2\\cdot\\dfrac{x-1}{x+2} = (x+2)(x-1)$이므로 $g(3) = 5 \\times 2 = 10$이다.",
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
    "difficultyReason": "분모가 0인 점에서 극한값이 함숫값 0과 같으려면 중근 (x+2)^2을 가져야 함을 보이는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "x=-2에서 극한 존재와 함숫값 0 일치 조건으로 x^2+ax+b=(x+2)^2임을 구해 g(3)을 계산한다.",
    "decisiveStep": "s=2에서 g(x)=(x+2)(x-1), g(3)=10을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": null,
      "why": "불연속인 분수함수에 이차식을 곱해 연속이 되도록 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q20",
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
    "conceptClusterKey": "CC_IVT_DERIV_SIGN_3_ROOTS",
    "category": "함수의 연속 > 연속함수의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속함수의 성질",
      "사잇값 정리"
    ],
    "content": "[서답형 4(서술형 2)] 다항함수 $f(x)$에 대하여 $\\lim_{x\\to 1}\\dfrac{f(x)}{x-1}=4$, $\\lim_{x\\to 6}\\dfrac{f(x)}{x-6}=8$이고, 닫힌구간 $[1, 6]$에서 방정식 $f(x)=0$이 반드시 갖는 서로 다른 실근의 최소 개수를 구하시오. [7점]",
    "choices": [],
    "answer": "3",
    "solution": "주어진 극한에서 $f(1)=0,\\ f'(1)=4>0$이고 $f(6)=0,\\ f'(6)=8>0$이다. $f'(1)>0$이므로 $x=1$의 오른쪽 근방에 $f(x_1)>0$인 $x_1 \\in (1, 6)$이 존재하고, $f'(6)>0$이므로 $x=6$의 왼쪽 근방에 $f(x_2)<0$인 $x_2 \\in (1, 6)$이 존재한다. $f(x)$는 연속이므로 사잇값 정리에 의하여 $(x_1, x_2) \\subset (1, 6)$에 $f(x)=0$인 실근이 적어도 $1$개 존재한다. 여기에 $x=1, x=6$을 포함하면 $[1, 6]$에서 실근은 적어도 $3$개이므로 $n=3$이다. 실제로 $f(x)=\\dfrac{12}{25}(x-1)(x-\\dfrac83)(x-6)$은 주어진 두 극한이 각각 $4,8$이고 근은 정확히 세 개이다. 따라서 보장되는 최소 개수는 세 개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속함수의 성질 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝점 미분계수의 부호가 모두 양수임을 이용해 구간 내부에서 부호가 바뀜을 논증해야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "양 끝 미분계수 f'(1)>0, f'(6)>0으로부터 구간 내부 부호 반전을 보여 사잇값 정리로 추가 실근을 증명한다.",
    "decisiveStep": "f'(1)>0, f'(6)>0으로 (1,6) 내부 부호 변화를 보여 총 3개를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속함수의 성질",
      "l4": "사잇값 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "양 끝점의 미분계수 부호와 사잇값 정리를 결합한 실근 개수 증명"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q21",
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
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_DERIV_DEF_AT_2_M7",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "[서답형 5(서술형 3)] 다항함수 $f(x)$는 모든 실수 $x, y$에 대하여 $f(x+y)=f(x)+f(y)-3xy$를 만족시킨다. $\\lim_{x\\to 2}\\dfrac{f(x)-f(2)}{x-2}=-7$일 때, 도함수의 정의를 이용하여 $f'(2)$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "-7",
    "solution": "다항함수는 모든 실수에서 미분가능하고 미분계수의 정의에 의하여 $$f'(2) = \\lim_{x\\to 2}\\dfrac{f(x)-f(2)}{x-2}$$ 주어진 극한값이 $-7$이므로 $f'(2) = -7$이다.",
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
    "difficultyReason": "주어진 극한식이 f'(2)의 정의 그 자체임을 바로 서술하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "x=2에서의 미분계수 정의식과 주어진 극한식을 직접 대조하여 f'(2)=-7을 구한다.",
    "decisiveStep": "lim_{x->2} {f(x)-f(2)}/(x-2) = f'(2) = -7이다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분계수의 정의를 직접 적용하는 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고2_수학II_유사_Q22",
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
