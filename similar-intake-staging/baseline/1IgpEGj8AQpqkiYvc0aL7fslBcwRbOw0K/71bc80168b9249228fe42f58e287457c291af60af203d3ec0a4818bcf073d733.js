/* 2023학년도 순천고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "23_순천고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "23_순천고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "23_순천고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_순천고_2학기_중간_고2_수학II.js",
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_CONVERGENCE_CHOICE",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 수렴과 발산"
    ],
    "content": "다음 중 극한값이 존재하는 것은? [3.5점]",
    "choices": [
      "$\\displaystyle\\lim_{x\\to\\infty}\\dfrac{3x^2}{x+2}$",
      "$\\displaystyle\\lim_{x\\to3}\\dfrac{1}{(x-3)^2}$",
      "$\\displaystyle\\lim_{x\\to\\infty}(4x-1)$",
      "$\\displaystyle\\lim_{x\\to0}\\left(\\dfrac{1}{x^2}+3\\right)$",
      "$\\displaystyle\\lim_{x\\to-\\infty}\\left(\\dfrac{2}{x}-3\\right)$"
    ],
    "answer": "⑤",
    "solution": "① $\\dfrac{3x^2}{x+2}\\to+\\infty$, ② $\\dfrac{1}{(x-3)^2}\\to+\\infty$, ③ $4x-1\\to+\\infty$, ④ $\\dfrac{1}{x^2}+3\\to+\\infty$로 모두 발산한다. ⑤ $x\\to-\\infty$일 때 $\\dfrac{2}{x}\\to0$이므로 $\\displaystyle\\lim_{x\\to-\\infty}\\left(\\dfrac{2}{x}-3\\right) = -3$으로 수렴한다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 보기의 극한 형태를 보고 수렴·발산을 바로 판별하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 보기의 극한 중 발산하는 4개를 소거하고 x->-infty에서 2/x-3->-3으로 수렴하는 보기를 고른다.",
    "decisiveStep": "2/x->0을 이용해 lim(2/x - 3)=-3 수렴을 판정한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "함수의 수렴과 발산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "여러 극한식 중 유일하게 수렴하는 극한 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q01",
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
    "conceptClusterKey": "CC_LIMIT_FACTOR_CANCEL_00",
    "category": "함수의 극한 > 함수의 극한값의 계산",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한값의 계산",
      "0/0 꼴"
    ],
    "content": "$\\displaystyle\\lim_{x\\to3}\\dfrac{x^2-8x+15}{x-3}$의 값은? [3.5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "분자를 인수분해하여 $(x-3)$을 약분하면 $$\\lim_{x\\to3}\\dfrac{x^2-8x+15}{x-3} = \\lim_{x\\to3}\\dfrac{(x-3)(x-5)}{x-3} = \\lim_{x\\to3}(x-5) = 3 - 5 = -2$$ 이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한값의 계산 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식을 인수분해해 x-3을 약분하고 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분자 x^2-8x+15=(x-3)(x-5)를 인수분해해 x-3을 약분한 뒤 x=3을 대입한다.",
    "decisiveStep": "(x-3) 약분 후 x-5에 x=3을 대입해 -2를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한값의 계산",
      "l4": "0/0 꼴"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "0/0 부정형 다항식 인수분해 약분"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q02",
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_CONTINUITY_DIVIDE_FACTOR",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "(x-a)f(x)=g(x) 꼴의 연속"
    ],
    "content": "함수 $f(x)$가 $(x-3)f(x)=2x^2-4x-6$을 만족시킨다. 함수 $f(x)$가 $x=3$에서 연속일 때, $f(3)$의 값은? [3.6점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "$2x^2 - 4x - 6 = 2(x-3)(x+1)$이므로 $x \\ne 3$일 때 $f(x) = 2(x+1)$이다. $f(x)$가 $x=3$에서 연속이므로 $$f(3) = \\lim_{x\\to3}f(x) = \\lim_{x\\to3}2(x+1) = 8$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식을 인수분해해 x-3을 나누고 x=3을 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "우변 2(x-3)(x+1)에서 x-3을 약분한 뒤 연속 조건 f(3)=lim_{x->3} f(x)를 적용한다.",
    "decisiveStep": "f(3) = lim_{x->3} 2(x+1) = 8을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "(x-a)f(x)=g(x) 꼴의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "인수 약분 후 연속성을 이용해 함숫값 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q03",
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
    "conceptClusterKey": "CC_QUARTIC_SYNTHETIC_LIMIT",
    "category": "함수의 극한 > 함수의 극한값의 계산",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한값의 계산",
      "고차식 0/0 꼴"
    ],
    "content": "$\\displaystyle\\lim_{x\\to1}\\dfrac{x^4+4x^3+2x^2+4x-11}{4x-4}$의 값은? [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "분자 $P(x)=x^4+4x^3+2x^2+4x-11$에 $x=1$을 대입하면 $1+4+2+4-11=0$이므로 조립제법으로 인수분해하면 $$x^4+4x^3+2x^2+4x-11 = (x-1)(x^3+5x^2+7x+11)$$ 이다. 따라서 구하는 극한값은 $$\\lim_{x\\to1}\\dfrac{x^3+5x^2+7x+11}{4} = \\dfrac{1+5+7+11}{4} = \\dfrac{24}{4} = 6$$ 이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한값의 계산 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차 다항식을 조립제법으로 인수분해해 x-1을 약분해야 하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "사차식 분자를 x-1로 조립제법 인수분해하여 약분한 뒤 x=1을 대입한다.",
    "decisiveStep": "(x-1) 약분 후 (1+5+7+11)/4 = 6을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한값의 계산",
      "l4": "고차식 0/0 꼴"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "조립제법을 이용한 고차 유리식 0/0 극한"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q04",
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
    "points": 3.7,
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
    "content": "함수 $y=f(x)$의 그래프가 아래 그림과 같을 때, $A=\\dfrac{f(a)}{a}$, $B=\\dfrac{f(b)}{b}$, $C=\\dfrac{f(b)-f(a)}{b-a}$의 대소 관계를 바르게 나타낸 것은? [3.7점]",
    "choices": [
      "$A\\gt B\\gt C$",
      "$C\\gt B\\gt A$",
      "$B\\gt A\\gt C$",
      "$B\\gt C\\gt A$",
      "$C\\gt A\\gt B$"
    ],
    "answer": "②",
    "solution": "$A=\\dfrac{f(a)-0}{a-0}$과 $B=\\dfrac{f(b)-0}{b-0}$는 각각 원점 $O$에서 점 $(a, f(a))$, $(b, f(b))$를 잇는 직선의 기울기이고, $C=\\dfrac{f(b)-f(a)}{b-a}$는 두 점 $(a, f(a))$, $(b, f(b))$를 잇는 직선의 기울기이다. 그림의 곡선은 위로 볼록하게 증가하면서 $f(0)\\lt0$, $f(a)\\gt0$이므로 원점에서 그은 직선의 기울기는 $B \\gt A$이고, 두 점 사이 할선의 기울기 $C$는 직선 $OB$의 기울기 $B$보다 더 가파르다. (실제로 $f(x)$가 위로 볼록하므로 $f(0) \\lt 0$일 때 $\\dfrac{f(a)}{a} \\lt \\dfrac{f(b)}{b} \\lt \\dfrac{f(b)-f(a)}{b-a}$가 성립한다.) 따라서 $C \\gt B \\gt A$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "증가하는 곡선 y=f(x) 위 두 점 (a,f(a)), (b,f(b))의 원점 기울기와 평균변화율 비교 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q05"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q05"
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
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q05",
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
    "conceptClusterKey": "CC_PIECEWISE_AVERAGE_RATE",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "구간별 함수의 평균변화율"
    ],
    "content": "함수 $f(x)=\\begin{cases}x^2&(x\\ge3)\\\\ 2x-1&(x\\lt3)\\\\ end{cases}$에서 $x$의 값이 $3$에서 $3-h$까지 변할 때의 평균변화율이 $4$일 때, 상수 $h$의 값은? (단, $h\\gt0$) [3.8점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$3$"
    ],
    "answer": "④",
    "solution": "$h \\gt 0$이므로 $3 - h \\lt 3$이다. 따라서 $f(3) = 9$, $f(3-h) = 2(3-h) - 1 = 5 - 2h$이다. 평균변화율이 $4$이므로 $$\\dfrac{f(3-h)-f(3)}{(3-h)-3} = \\dfrac{(5-2h)-9}{-h} = \\dfrac{-4-2h}{-h} = 2 + \\dfrac{4}{h} = 4$$ 이다. 따라서 $\\dfrac{4}{h} = 2 \\implies h = 2$이다. 정답은 ④이다.",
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
    "difficultyReason": "3과 3-h가 서로 다른 구간 식에 속함을 확인하고 평균변화율 방정식을 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "h>0에서 3-h<3임을 이용해 f(3)=9와 f(3-h)=5-2h를 평균변화율 공식에 대입한다.",
    "decisiveStep": "평균변화율 2 + 4/h = 4에서 h=2를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "구간별 함수의 평균변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
      "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
      "why": "구간별 함수에서 서로 다른 식을 적용해 평균변화율 방정식 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q06",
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
    "conceptClusterKey": "CC_FLOOR_DIRECTIONAL_LIMITS",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "가우스 기호가 있는 함수의 극한"
    ],
    "content": "$a=\\displaystyle\\lim_{x\\to-2-}(x+[x])$, $b=\\displaystyle\\lim_{x\\to-2+}(x+[-x])$, $c=\\displaystyle\\lim_{x\\to-2-}(x-[-x])$라 할 때, $a+b-c$의 값은? (단, $[x]$는 $x$보다 크지 않은 최대의 정수이다.) [4.1점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "* $x\\to-2-$일 때 $[x] = -3$, $[-x] = 2$이므로 $a = -2 + (-3) = -5$, $c = -2 - 2 = -4$이다.\n* $x\\to-2+$일 때 $[-x] = 1$이므로 $b = -2 + 1 = -1$이다.\n\n\n따라서 $a + b - c = -5 + (-1) - (-4) = -2$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x->-2±일 때 -x->2∓로 방향이 뒤집히는 가우스 함수의 좌·우극한을 정확히 구분해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "x->-2-에서 [x]=-3, [-x]=2이고 x->-2+에서 [-x]=1임을 각각 판정해 a, b, c를 계산한다.",
    "decisiveStep": "음수 가우스 극한 [-x]의 접근 방향(2+ 대 2-)을 구분해 a=-5, b=-1, c=-4를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "가우스 기호가 있는 함수의 극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "가우스 함수 [x]와 [-x]의 좌·우극한 부호 방향 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q07",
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
    "conceptClusterKey": "CC_RATIONAL_GLOBAL_CONTINUITY",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "유리함수가 모든 실수에서 연속일 조건"
    ],
    "content": "함수 $f(x)=\\dfrac{x+2}{x^2+ax+5}$가 모든 실수 $x$에서 연속이 되도록 하는 자연수 $a$의 개수는? [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "유리함수 $f(x)$가 모든 실수에서 연속이려면 분모 $x^2+ax+5=0$이 실근을 갖지 않아야 한다. 판별식 $D = a^2 - 20 \\lt 0$에서 $a^2 \\lt 20$이므로 자연수 $a$는 $1, 2, 3, 4$의 $4$개이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 판별식 D<0을 만족하는 자연수 개수를 세는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "분모 x^2+ax+5=0이 실근을 갖지 않을 판별식 조건 a^2-20<0을 만족하는 자연수 a를 센다.",
    "decisiveStep": "a^2 < 20을 만족하는 자연수 1, 2, 3, 4의 4개를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "유리함수가 모든 실수에서 연속일 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "유리함수 분모가 0이 되지 않을 이차방정식 판별식 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q08",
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
    "conceptClusterKey": "CC_IVT_QUARTIC_DEGREE_EXCLUSION",
    "category": "함수의 연속 > 사잇값 정리",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "사잇값 정리",
      "사차방정식 실근 구간 판별"
    ],
    "content": "네 실수 $a, b, c, d$에 대하여 $a\\lt b\\lt c\\lt d$일 때, 방정식 $$(x-a)(x-b)(x-c)(x-d)+(x-a)(x-b)(x-c)+(x-a)(x-b)(x-d)+(x-a)(x-c)(x-d)+(x-b)(x-c)(x-d)=0$$ 의 실근이 존재하는 구간인 것만을 보기에서 있는 대로 고른 것은? [4.3점]\n\n\n<보기> ㄱ. $(-\\infty, a)$   ㄴ. $(a, b)$   ㄷ. $(c, d)$   ㄹ. $(d, \\infty)$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "$F(x)=(x-a)(x-b)(x-c)(x-d)$라 하면 좌변은 최고차항의 계수가 $1$인 사차식 $P(x)=F(x)+F'(x)$이다. 각 경계점에서의 함숫값의 부호는 다음과 같다.\n\n\n* $P(a) = F'(a) = (a-b)(a-c)(a-d) \\lt 0$\n* $P(b) = F'(b) = (b-a)(b-c)(b-d) \\gt 0$\n* $P(c) = F'(c) = (c-a)(c-b)(c-d) \\lt 0$\n* $P(d) = F'(d) = (d-a)(d-b)(d-c) \\gt 0$\n\n\n또한 $\\lim_{x\\to-\\infty}P(x) = +\\infty$이므로 사잇값 정리에 의하여 서로소인 네 구간 $(-\\infty, a)$, $(a, b)$, $(b, c)$, $(c, d)$에 각각 적어도 하나의 실근이 존재한다. 사차방정식 $P(x)=0$의 실근은 최대 $4$개이므로 $(d, \\infty)$에는 실근이 존재하지 않는다. 따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사잇값 정리 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사잇값 정리로 4개 구간의 근을 찾고 사차방정식의 최대 실근 개수(4개)로 나머지 구간 (d,∞)를 배제하는 문항이다.",
    "level": "상",
    "primaryMethod": "좌변을 F(x)+F'(x)로 인식하여 a, b, c, d에서의 부호 교대와 사잇값 정리로 4개 근의 구간을 확정한다.",
    "decisiveStep": "네 서로소 구간 (-infty,a), (a,b), (b,c), (c,d)에서 4실근이 모두 발견되어 (d,infty)는 근이 없음을 보인다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "사잇값 정리",
      "l4": "사차방정식 실근 구간 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "사잇값 정리 부호 교대와 다항식 차수 상한을 결합해 구간별 실근 존재 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q09",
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
    "conceptClusterKey": "CC_CONTINUITY_RATIONALIZE_PARAM",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "무리식 미정계수 결정"
    ],
    "content": "함수 $f(x)=\\begin{cases}\\dfrac{a\\sqrt{x+8}+b}{x-1}&(x\\ne1)\\\\ 2&(x=1)\\\\ end{cases}$이 $x=1$에서 연속이 되도록 하는 상수 $a, b$에 대하여 $a+b$의 값은? [4.2점]",
    "choices": [
      "$-24$",
      "$-18$",
      "$-12$",
      "$12$",
      "$24$"
    ],
    "answer": "①",
    "solution": "$x=1$에서 연속이려면 $\\displaystyle\\lim_{x\\to1}\\dfrac{a\\sqrt{x+8}+b}{x-1}=2$이어야 한다. 분모가 $0$으로 수렴하므로 분자도 $0$으로 수렴하여 $3a + b = 0$, 즉 $b = -3a$이다. 분자를 유리화하면 $$\\lim_{x\\to1}\\dfrac{a(\\sqrt{x+8}-3)}{x-1} = \\lim_{x\\to1}\\dfrac{a}{\\sqrt{x+8}+3} = \\dfrac{a}{6} = 2$$ 이므로 $a = 12$, $b = -36$이다. 따라서 $a + b = 12 - 36 = -24$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0/0 수렴 조건과 무리식 유리화를 거쳐 두 미정계수를 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "x=1 연속 조건에서 분자 0 수렴 b=-3a를 구한 뒤 유리화 극한 a/6=2를 푼다.",
    "decisiveStep": "유리화 후 극한 a/6=2에서 a=12, b=-36을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "무리식 미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "0/0 무리식 극한과 함숫값 일치 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q10",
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_RECIPROCAL_CONTINUITY_CUBIC",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "분수함수의 연속성과 삼차함수 결정"
    ],
    "content": "최고차항의 계수가 $1$인 삼차함수 $f(x)$가 다음 조건을 만족시킨다.\n\n\n(가) 유리함수 $\\dfrac{1}{f(x)}$은 $x\\ne-1$인 실수 전체의 집합에서 연속이다. (나) $\\displaystyle\\lim_{x\\to-1}\\dfrac{x+1}{f(x)}=1$\n\n\n$f(0)$이 자연수일 때, $f(2)$의 최댓값은? [4.9점]",
    "choices": [
      "$15$",
      "$21$",
      "$27$",
      "$33$",
      "$39$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에 의해 방정식 $f(x)=0$의 실근은 $x=-1$뿐이므로 $f(x) = (x+1)(x^2+px+q)$로 둘 수 있고, 이차방정식 $x^2+px+q=0$은 실근을 갖지 않아야 한다. 조건 (나)에서 $$\\lim_{x\\to-1}\\dfrac{x+1}{(x+1)(x^2+px+q)} = \\dfrac{1}{1-p+q} = 1 \\implies q = p$$ 이다. $x^2+px+p=0$이 허근을 가져야 하므로 판별식 $D = p^2 - 4p \\lt 0$, 즉 $0 \\lt p \\lt 4$이다. $f(0) = q = p$가 자연수이므로 가능한 $p$는 $1, 2, 3$이다. $f(2) = 3(4 + 2p + p) = 3(4 + 3p)$는 $p=3$일 때 최댓값 $3(4 + 9) = 39$를 갖는다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1/f(x) 연속 조건을 (x+1)×(허근 이차식)으로 해석하고 극한·판별식·자연수 조건을 결합하는 문항이다.",
    "level": "상",
    "primaryMethod": "1/f(x)가 x=-1 외 연속이므로 f(x)=(x+1)(x^2+px+q)로 두고 극한 조건(q=p), 판별식(0<p<4), 자연수 조건을 연립한다.",
    "decisiveStep": "0<p<4와 f(0)=p 자연수 조건에서 p=3일 때 f(2) 최댓값 39를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "분수함수의 연속성과 삼차함수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "분모 영점 제한·극한·판별식·자연수 조건을 결합해 삼차함수 최댓값 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q11",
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
    "conceptClusterKey": "CC_QUOTIENT_REMAINDER_BY_DERIV",
    "category": "도함수 > 미분법",
    "tags": [
      "미분",
      "도함수",
      "미분법",
      "항등식 미분과 나머지정리"
    ],
    "content": "다항식 $x^4$을 $2x-1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$라 할 때, $Q(x)$를 $x-\\dfrac{1}{2}$로 나누었을 때의 나머지는? [4.1점]",
    "choices": [
      "$-\\dfrac{1}{4}$",
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "나눗셈 항등식 $x^4 = (2x-1)Q(x) + R$의 양변을 $x$에 대하여 미분하면 $$4x^3 = 2Q(x) + (2x-1)Q'(x)$$ 이다. 구하는 나머지는 $Q\\left(\\dfrac{1}{2}\\right)$이므로 양변에 $x = \\dfrac{1}{2}$을 대입하면 $$4\\left(\\dfrac{1}{2}\\right)^3 = 2Q\\left(\\dfrac{1}{2}\\right) \\implies \\dfrac{1}{2} = 2Q\\left(\\dfrac{1}{2}\\right) \\implies Q\\left(\\dfrac{1}{2}\\right) = \\dfrac{1}{4}$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분법 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 양변을 곱의 미분법으로 미분하고 x=1/2을 대입하면 Q'(1/2) 항이 소거되는 문항이다.",
    "level": "중",
    "primaryMethod": "항등식 x^4=(2x-1)Q(x)+R의 양변을 미분한 뒤 x=1/2을 대입해 Q(1/2)을 구한다.",
    "decisiveStep": "미분식 4x^3=2Q(x)+(2x-1)Q'(x)에 x=1/2을 대입한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수",
      "l3": "미분법",
      "l4": "항등식 미분과 나머지정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "나눗셈 항등식 미분 후 근 대입으로 몫의 함숫값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q12",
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
    "conceptClusterKey": "CC_COMMON_TANGENT_PARAM_K",
    "category": "도함수의 활용 > 접선의 방정식",
    "tags": [
      "미분",
      "도함수의 활용",
      "접선의 방정식",
      "두 곡선의 공통접선"
    ],
    "content": "곡선 $y=-x^2-4x+1$ 위의 점 $(1,-4)$에서의 접선이 곡선 $y=-x^3+\\dfrac{3}{2}x^2+k$와 접하도록 하는 모든 실수 $k$의 곱은? [4.3점]",
    "choices": [
      "$-40$",
      "$-44$",
      "$-48$",
      "$-52$",
      "$-56$"
    ],
    "answer": "②",
    "solution": "$y = -x^2 - 4x + 1$에서 $y' = -2x - 4$이므로 점 $(1, -4)$에서의 접선의 기울기는 $-6$이고, 접선의 방정식은 $$y + 4 = -6(x - 1) \\implies y = -6x + 2$$ 이다. 이 직선이 곡선 $y = -x^3 + \\dfrac{3}{2}x^2 + k$에 접하는 점의 $x$좌표를 $t$라 하면 $$-3t^2 + 3t = -6 \\implies t^2 - t - 2 = 0 \\implies (t-2)(t+1) = 0$$ 이므로 $t = 2$ 또는 $t = -1$이다.\n\n\n* $t=2$일 때: $-8 + 6 + k = -12 + 2 \\implies k = -8$\n* $t=-1$일 때: $1 + \\dfrac{3}{2} + k = 6 + 2 \\implies k = \\dfrac{11}{2}$\n\n\n따라서 모든 실수 $k$의 곱은 $-8 \\times \\dfrac{11}{2} = -44$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선의 방정식 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 방정식을 구한 뒤 기울기가 같은 삼차곡선의 두 접점 후보별로 k를 계산해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "포물선 접선 y=-6x+2를 구한 뒤 삼차곡선의 기울기 -6인 접점 t=2, -1에서 y좌표를 일치시켜 k를 구한다.",
    "decisiveStep": "-3t^2+3t=-6에서 t=2, -1을 구해 각각의 k=-8, 11/2을 곱한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "접선의 방정식",
      "l4": "두 곡선의 공통접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
      "why": "한 곡선의 접선이 다른 곡선에 접할 조건으로 미지수 k 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q13",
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
    "conceptClusterKey": "CC_MVT_LOWER_BOUND",
    "category": "도함수의 활용 > 평균값 정리",
    "tags": [
      "미분",
      "도함수의 활용",
      "평균값 정리",
      "평균값 정리와 함숫값의 범위"
    ],
    "content": "실수 전체의 집합에서 미분가능하고 다음 조건을 만족시키는 함수 $f(x)$에 대하여 $f(3)$의 최솟값은? [4.2점]\n\n\n(가) $f(-1)=2$ (나) $-1\\lt x\\lt 3$인 모든 실수 $x$에 대하여 $f'(x)\\ge5$이다.",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "④",
    "solution": "평균값 정리에 의하여 $\\dfrac{f(3)-f(-1)}{3-(-1)} = f'(c)$를 만족하는 $c \\in (-1, 3)$이 존재한다. 조건 (나)에서 $f'(c) \\ge 5$이므로 $$\\dfrac{f(3)-2}{4} \\ge 5 \\implies f(3) \\ge 22$$ 이다. 실제로 $f(x) = 5x + 7$일 때 $f(-1)=2$, $f'(x)=5$를 만족하며 $f(3)=22$이므로 최솟값은 $22$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평균값 정리 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균값 정리 부등식에 구간 길이 4와 도함수 하한 5를 대입하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "구간 [-1, 3]에 평균값 정리 (f(3)-f(-1))/4=f'(c)>=5를 적용해 f(3)의 최솟값을 구한다.",
    "decisiveStep": "(f(3)-2)/4 >= 5에서 f(3) >= 22를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "평균값 정리",
      "l4": "평균값 정리와 함숫값의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_BOUND_LIMIT",
      "why": "도함수 하한과 평균값 정리를 이용해 끝점 함숫값 최솟값 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q14",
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_COMPOSITE_DIRECTIONAL_LIMIT",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "합성함수의 좌극한·우극한"
    ],
    "content": "두 함수 $f(x)=\\begin{cases}x+2&(x\\ge1)\\\\ -x-2&(x\\lt1)\\\\ end{cases}$, $g(x)=\\begin{cases}2|x|-3&(|x|\\ge3)\\\\ -x^2+2&(|x|\\lt3)\\\\ end{cases}$에 대하여 $\\displaystyle\\lim_{x\\to1+}g(f(x))+\\lim_{x\\to1-}g(f(x))$의 값은? [4.4점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "* $x\\to1+$일 때 $f(x) = x+2 \\to 3+$이므로 $|f(x)| \\ge 3$이다. 따라서 $\\lim_{x\\to1+}g(f(x)) = 2(3) - 3 = 3$이다.\n* $x\\to1-$일 때 $f(x) = -x-2 \\to -3+$이므로 $|f(x)| \\lt 3$이다. 따라서 $\\lim_{x\\to1-}g(f(x)) = -(-3)^2 + 2 = -7$이다.\n\n\n그러므로 두 극한의 합은 $3 + (-7) = -4$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "-3+ 접근 시 절댓값이 3보다 작아지는 방향성 판단이 핵심인 합성함수 극한 문항이다.",
    "level": "중",
    "primaryMethod": "x->1+에서 f(x)->3+, x->1-에서 f(x)->-3+로 접근 방향을 판별해 g(x)의 해당 구간 식을 대입한다.",
    "decisiveStep": "f(1+)=3+(|f|>=3)과 f(1-)=-3+(|f|<3)으로 g의 구간을 정확히 갈라 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "합성함수의 좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "내부 함수의 접근 방향(3+ 대 -3+)에 따라 외부 함수 구간 분기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q15",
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_RATIONAL_ABS_INTERSECT_CONT",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "교점 개수 함수와 곱의 연속"
    ],
    "content": "실수 $t$에 대하여 직선 $y=t$와 함수 $y=\\left|\\dfrac{-3x}{x+2}-3\\right|$의 그래프의 교점의 개수를 $f(t)$라 하자. 함수 $f(x)$와 함수 $g(x)=|-x+a|+b$에 대하여 함수 $f(x)g(x)$가 모든 실수 $x$에서 연속일 때, $g(a+2b)$의 값은? (단, $a, b$는 상수이다.) [5점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$h(x) = \\left|\\dfrac{-3x}{x+2}-3\\right| = \\left|-6 + \\dfrac{6}{x+2}\\right|$이므로 $y=h(x)$의 그래프와 직선 $y=t$의 교점 개수 $f(t)$를 구하면 다음과 같다.\n\n\n* $t \\lt 0$: $f(t) = 0$\n* $t = 0$: $f(0) = 1$\n* $0 \\lt t \\lt 6$ 또는 $t \\gt 6$: $-6+\\dfrac{6}{x+2}=\\pm t$가 각각 $1$개씩 해를 가져 $f(t) = 2$\n* $t = 6$: $-6+\\dfrac{6}{x+2}=-6$은 해가 없으므로 $f(6) = 1$\n\n\n따라서 $f(x)$는 $x=0$과 $x=6$에서 불연속이다. $g(x)=|x-a|+b$는 연속함수이므로 곱 $f(x)g(x)$가 모든 실수에서 연속이 되려면 $g(0)=0$이고 $g(6)=0$이어야 한다. 대칭축 $x=a$는 $0$과 $6$의 중점 $a=3$이고, $g(0) = 3 + b = 0 \\implies b = -3$이다. 따라서 $a+2b = 3 - 6 = -3$이므로 $g(-3) = |3 - (-3)| - 3 = 6 - 3 = 3$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 유리함수의 점근선 높이를 포함한 교점 수 함수 f(t)를 직접 구성하고 곱의 연속 조건으로 a, b를 결정하는 문항이다.",
    "level": "상",
    "primaryMethod": "y=|-6+6/(x+2)|와 y=t 교점 수 f(t)의 불연속점 t=0, 6에서 g(0)=g(6)=0이 되도록 a, b를 구한다.",
    "decisiveStep": "점근선 높이 t=6과 x축 접점 t=0에서 f(t)가 불연속임을 찾고 g(0)=g(6)=0을 푼다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "교점 개수 함수와 곱의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "수평선 교점 수 함수의 불연속점에서 곱 인수의 영점 조건 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q16",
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
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_COMPOSITE_FLOOR_DISCONTINUITY",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "가우스 합성함수의 불연속점"
    ],
    "content": "$x\\ge0$일 때, $\\sqrt{\\dfrac{1}{2}x+\\dfrac{1}{4}}$보다 크지 않은 최대의 정수를 $f(x)$라 하자. $0\\le x\\lt 200$에서 함수 $f(f(x))$가 불연속이 되는 $x$의 값을 $a$라 할 때, 모든 $a$의 값의 합은? [5.1점]",
    "choices": [
      "$135$",
      "$128$",
      "$140$",
      "$144$",
      "$152$"
    ],
    "answer": "①",
    "solution": "$n \\ge 0$인 정수에 대하여 $f(x) = n$일 조건은 $$n \\le \\sqrt{\\dfrac{1}{2}x+\\dfrac{1}{4}} \\lt n+1 \\iff 2n^2 - \\dfrac{1}{2} \\le x \\lt 2(n+1)^2 - \\dfrac{1}{2}$$ 이다. 특히\n\n\n* $f(0) = f(1) = 0$\n* $f(2) = f(3) = \\cdots = f(7) = 1$\n* $f(8) = f(9) = \\cdots = f(17) = 2$\n\n\n$0 \\le x \\lt 200$에서 $f(x)$는 $x = 2n^2 - \\dfrac{1}{2}$($n=1, 2, \\dots, 10$)에서 $n-1$에서 $n$으로 변한다. 이 중 $f(n-1) \\ne f(n)$이 되어 $f(f(x))$가 불연속이 되는 지점은 $n=2$일 때 $x = 2(2)^2 - \\dfrac{1}{2} = \\dfrac{15}{2}$와 $n=8$일 때 $x = 2(8)^2 - \\dfrac{1}{2} = \\dfrac{255}{2}$뿐이다. 따라서 모든 $a$의 값의 합은 $\\dfrac{15}{2} + \\dfrac{255}{2} = 135$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 구간 [0,200)에서 가우스 함수의 불연속점 중 자기합성 f(f(x))에서 상쇄되지 않는 지점만 골라 합산하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "f(x)=n의 구간 경계 x=2n^2-1/2을 구한 뒤 f(n)의 값이 달라지는 n=2, 8의 경계값을 합산한다.",
    "decisiveStep": "f(1)!=f(2)인 x=15/2와 f(7)!=f(8)인 x=255/2를 찾아 합산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "가우스 합성함수의 불연속점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
      "why": "가우스 제곱근 함수 f의 자기합성 f(f(x)) 불연속점 합 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q17",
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_CONTINUITY_DIFF_IMPLICATIONS",
    "category": "미분계수와 도함수 > 미분가능성과 연속성",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속성",
      "연속·미분가능성 명제 진위 판별"
    ],
    "content": "실수 전체의 집합에서 정의된 두 함수 $f(x)$와 $g(x)$에 대하여 $f(0)=2$이고 $\\displaystyle\\lim_{x\\to0}\\dfrac{f(x)-2}{x}=3$일 때, 옳은 것만을 보기에서 있는 대로 고른 것은? [4.7점]\n\n\n<보기> ㄱ. $f(x)+g(x)$가 $x=0$에서 연속이면 $g(x)$도 $x=0$에서 연속이다. ㄴ. $f(x)g(x)$가 $x=0$에서 연속이면 $g(x)$도 $x=0$에서 연속이다. ㄷ. $f(x)g(x)$가 $x=0$에서 미분가능하면 $\\displaystyle\\lim_{x\\to0}g(x)$의 값이 존재한다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "조건 $\\lim_{x\\to0}\\dfrac{f(x)-2}{x}=3$과 $f(0)=2$로부터 $f$는 $x=0$에서 미분가능($f'(0)=3$)이므로 $x=0$에서 연속이며 $f(0)=2\\ne0$이다.\n\n\n* ㄱ. $g(x) = {f(x)+g(x)} - f(x)$는 $x=0$에서 연속인 두 함수의 차이므로 $x=0$에서 연속이다. (참)\n* ㄴ. $f(0)=2\\ne0$이고 $f$가 $x=0$에서 연속이므로 $x=0$ 근방에서 $f(x)\\ne0$이다. 따라서 $g(x) = \\dfrac{f(x)g(x)}{f(x)}$도 $x=0$에서 연속이다. (참)\n* ㄷ. $f(x)g(x)$가 $x=0$에서 미분가능하면 $x=0$에서 연속이므로 ㄴ에 의해 $g(x)$도 $x=0$에서 연속이고, 따라서 $\\lim_{x\\to0}g(x)$가 존재한다. (참)\n\n\n그러므로 옳은 것은 ㄱ, ㄴ, ㄷ이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속성 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(0)!=0이 보장될 때 몫 fg/f의 연속성이 성립하고 미분가능성이 연속성을 함의함을 판정하는 문항이다.",
    "level": "중",
    "primaryMethod": "f'(0)=3 존재로부터 f의 연속성과 f(0)=2!=0을 도출한 뒤 합·몫의 연속 성질로 ㄱ, ㄴ, ㄷ을 판정한다.",
    "decisiveStep": "f(0)=2!=0이므로 x=0 근방에서 f(x)로 나눌 수 있음을 이용해 ㄴ, ㄷ을 증명한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속성",
      "l4": "연속·미분가능성 명제 진위 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "미분가능·0이 아닌 함숫값 조건을 이용한 연속성 추론"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q18",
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
    "conceptClusterKey": "CC_TWO_DERIVATIVE_LIMIT_SYSTEM",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "미분계수 극한 연립"
    ],
    "content": "두 다항함수 $f(x), g(x)$가 다음 조건을 만족시킨다.\n\n\n(가) $\\displaystyle\\lim_{x\\to0}\\dfrac{f(x)-g(x)}{x}=4$ (나) $\\displaystyle\\lim_{x\\to0}\\dfrac{f(x)+g(x)-2f(0)}{x}=8$\n\n\n두 실수 $a, b$에 대하여 $\\displaystyle\\lim_{x\\to0}\\dfrac{f(x)-a}{x}=b\\times g(0)$일 때, $ab$의 값은? [4.8점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 분모 $x\\to0$일 때 극한값이 존재하므로 $f(0) - g(0) = 0$, 즉 $f(0) = g(0)$이다. 두 극한을 미분계수로 나타내면 $$f'(0) - g'(0) = 4, \\quad f'(0) + g'(0) = 8$$ 이므로 연립하면 $f'(0) = 6$, $g'(0) = 2$이다. 세 번째 극한 $\\lim_{x\\to0}\\dfrac{f(x)-a}{x}$가 존재하려면 $a = f(0) = g(0)$이어야 하고, 그 극한값은 $f'(0) = 6$이다. 따라서 $b \\cdot g(0) = 6$에서 $ab = g(0)b = 6$이다. 정답은 ③이다.",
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
    "difficultyReason": "f(0)=g(0) 동치와 미분계수 합·차를 연립한 뒤 a=f(0) 대입으로 ab 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "(가),(나)에서 f(0)=g(0)과 f'(0)-g'(0)=4, f'(0)+g'(0)=8을 연립해 f'(0)=6을 구하고 a=g(0)을 대입한다.",
    "decisiveStep": "a=f(0)=g(0)과 b*g(0)=f'(0)=6에서 ab=6을 바로 도출한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "미분계수 극한 연립"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_INFORMATION_SYSTEM",
      "why": "두 극한 조건의 가감으로 f'(0)을 구해 세 번째 극한에 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q19",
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_COUNTEREXAMPLE_WRITING",
    "category": "함수의 극한 > 함수의 극한에 대한 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한에 대한 성질",
      "극한 명제의 반례 서술"
    ],
    "content": "[서술형 1] 다음 보기의 세 명제가 거짓이 되기 위한 상수 $a$와 두 함수 $f(x)$, $g(x)$의 반례를 각각 구하고, 거짓인 이유를 <예시>와 같은 형식으로 서술하시오. [부분점수 있음, 6점] (각 명제당 반례를 구하면 +1점, 이유를 설명하면 +1점)\n\n\nㄱ. $\\displaystyle\\lim_{x\\to a}f(x)=\\infty$, $\\displaystyle\\lim_{x\\to a}g(x)=\\infty$이면 $\\displaystyle\\lim_{x\\to a}{f(x)-g(x)}=0$이다. ㄴ. $a$가 아닌 모든 실수 $x$에 대하여 $f(x)\\lt g(x)$이면 $\\displaystyle\\lim_{x\\to a}f(x)\\lt\\lim_{x\\to a}g(x)$이다. ㄷ. $\\displaystyle\\lim_{x\\to1}\\dfrac{x-1}{f(x)}=0$이면 $\\displaystyle\\lim_{x\\to1}f(x)=0$이다.\n\n\n<예시> 명제) $\\displaystyle\\lim_{x\\to a}f(x)g(x)$와 $\\displaystyle\\lim_{x\\to a}g(x)$가 존재하면 $\\displaystyle\\lim_{x\\to a}f(x)$도 존재한다. 반례) $a=0$, $f(x)=\\dfrac{1}{x^2}$, $g(x)=x^2$ 이유) $\\displaystyle\\lim_{x\\to0}f(x)g(x)=\\lim_{x\\to0}\\dfrac{x^2}{x^2}=1$이고, $\\displaystyle\\lim_{x\\to0}g(x)=\\lim_{x\\to0}x^2=0$이지만, $\\displaystyle\\lim_{x\\to0}f(x)=\\lim_{x\\to0}\\dfrac{1}{x^2}=\\infty$이다.",
    "choices": [],
    "answer": "ㄱ $a=1$, $f(x)=\\dfrac{1}{(x-1)^2}$, $g(x)=\\dfrac{2}{(x-1)^2}$; ㄴ $a=1$, $f(x)=-(x-1)^2$, $g(x)=(x-1)^2$; ㄷ $f(x)=1$",
    "solution": "ㄱ. 반례) $a=1$, $f(x)=\\dfrac{1}{(x-1)^2}$, $g(x)=\\dfrac{2}{(x-1)^2}$ 이유) $\\lim_{x\\to1}f(x)=\\infty$이고 $\\lim_{x\\to1}g(x)=\\infty$이지만, $\\lim_{x\\to1}{f(x)-g(x)}=\\lim_{x\\to1}\\left(-\\dfrac{1}{(x-1)^2}\\right)=-\\infty\\ne0$이다.\n\n\nㄴ. 반례) $a=1$, $f(x)=-(x-1)^2$, $g(x)=(x-1)^2$ 이유) $x\\ne1$인 모든 실수 $x$에서 $f(x)\\lt g(x)$이지만, $\\lim_{x\\to1}f(x)=0$이고 $\\lim_{x\\to1}g(x)=0$이므로 $\\lim_{x\\to1}f(x)=\\lim_{x\\to1}g(x)$이다.\n\n\nㄷ. 반례) $f(x)=1$ 이유) $\\lim_{x\\to1}\\dfrac{x-1}{f(x)}=\\lim_{x\\to1}(x-1)=0$이지만, $\\lim_{x\\to1}f(x)=1\\ne0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한에 대한 성질 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 거짓 극한 명제에 대해 정확한 조건을 만족하는 반례와 수식 근거를 서술해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "x=1을 기준으로 ∞-∞ 부정형 발산, 극한 대소 등호 성립, 상수함수 반례를 각각 제시한다.",
    "decisiveStep": "각 명제의 가정은 만족하고 결론만 위배되는 구체적 함수 f, g를 구성한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한에 대한 성질",
      "l4": "극한 명제의 반례 서술"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "극한 명제의 거짓을 보이는 구체적 반례와 이유 서술"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q20",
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_DIFF_QUADRATIC_LIMIT_SYSTEM",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "두 다항함수의 차와 극한"
    ],
    "content": "[서술형 2] 두 이차함수 $f(x), g(x)$가 $\\displaystyle\\lim_{x\\to0}f(x)=4$, $\\displaystyle\\lim_{x\\to\\infty}\\dfrac{f(x)}{g(x)-3x^2}=1$, $\\displaystyle\\lim_{x\\to2}\\dfrac{g(x)-f(x)}{x-2}=9$를 만족시킬 때, $g(0)$의 값을 구하는 풀이 과정과 답을 서술하시오. [부분점수 있음, 7점]",
    "choices": [],
    "answer": "$-2$",
    "solution": "두 이차함수 $f(x), g(x)$의 최고차항의 계수를 각각 $A, B$라 하면 두 번째 조건 $\\lim_{x\\to\\infty}\\dfrac{f(x)}{g(x)-3x^2}=1$에서 $A = B - 3$, 즉 $B - A = 3$이다. 따라서 $g(x) - f(x) = 3x^2 + px + q$($p, q$는 상수)로 둘 수 있다.\n\n\n세 번째 조건 $\\lim_{x\\to2}\\dfrac{g(x)-f(x)}{x-2}=9$에서 극한값이 존재하므로 $g(2)-f(2)=0$이고, $(g-f)'(2)=9$이다.\n\n\n* $(g-f)'(x) = 6x + p$에서 $12 + p = 9 \\implies p = -3$\n* $(g-f)(2) = 12 + 2(-3) + q = 6 + q = 0 \\implies q = -6$\n\n\n다항함수 $f(x)$에 대하여 $f(0) = \\lim_{x\\to0}f(x) = 4$이므로 $$g(0) = f(0) + (g(0)-f(0)) = 4 + q = 4 - 6 = -2$$ 이다.",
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
    "difficultyReason": "개별 f, g가 아닌 차함수 g-f의 이차항 계수와 일차·상수항을 차례로 결정해 g(0)을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "무한대 극한으로 g(x)-f(x)=3x^2+px+q를 세우고 x=2 극한에서 (g-f)(2)=0, (g-f)'(2)=9를 연립한다.",
    "decisiveStep": "g-f의 이차항 계수 3을 구한 뒤 x=2 조건으로 p=-3, q=-6을 결정한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "두 다항함수의 차와 극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
      "templateKey": "TPL_LOCAL_DERIVATIVE_CONSTRAINT_FUNCTION_DETERMINE",
      "why": "차함수 g-f를 설정해 무한대 극한과 미분계수 극한으로 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q21",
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
    "conceptClusterKey": "CC_FUNCTIONAL_INEQ_SQUEEZE_DERIV",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "부등식 함수방정식과 도함수"
    ],
    "content": "[서술형 3] 함수 $f(x)$는 실수 전체에서 미분가능하고, 모든 실수 $a, b$에 대하여 $f(a+b)\\le f(a)+f(b)+(ab-2)^2$을 만족하며 $f(0)\\le-4$, $f'(0)=2$일 때, $f'(3)$의 값을 구하는 풀이 과정과 답을 서술하시오. [부분점수 있음, 7점]",
    "choices": [],
    "answer": "$-10$",
    "solution": "주어진 부등식에 $a=0, b=0$을 대입하면 $$f(0) \\le 2f(0) + 4 \\implies f(0) \\ge -4$$ 이고, 조건 $f(0) \\le -4$와 결합하면 $f(0) = -4$이다.\n\n\n임의의 실수 $x$와 양수 $h \\gt 0$에 대하여\n\n\n1. $a=x, b=h$를 대입하면 $f(x+h) - f(x) \\le f(h) + (xh-2)^2 = f(h) + 4 - 4xh + x^2h^2$이므로 $$\\dfrac{f(x+h)-f(x)}{h} \\le \\dfrac{f(h)+4}{h} - 4x + x^2h$$\n2. $a=x+h, b=-h$를 대입하면 $f(x) \\le f(x+h) + f(-h) + {-(x+h)h-2}^2$이므로 $$-\\dfrac{f(-h)+4}{h} - 4(x+h) - (x+h)^2h \\le \\dfrac{f(x+h)-f(x)}{h}$$\n\n\n$f(0)=-4$, $f'(0)=2$이므로 $h\\to0+$일 때 $\\dfrac{f(h)+4}{h} \\to f'(0) = 2$, $-\\dfrac{f(-h)+4}{h} = \\dfrac{f(-h)-f(0)}{-h} \\to f'(0) = 2$이다. 따라서 양쪽 부등식의 극한이 모두 $2 - 4x$로 수렴하므로 샌드위치 정리와 $f$의 미분가능성에 의해 $$f'(x) = 2 - 4x$$ 이다. 그러므로 $f'(3) = 2 - 12 = -10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(0)=-4 확정 후 (x,h), (x+h,-h) 대입으로 미분계수 차분몫의 양쪽 극한을 샌드위치 정리로 조여야 하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "a=b=0으로 f(0)=-4를 구한 뒤 (x,h)와 (x+h,-h)를 대입해 차분몫을 양쪽에서 조여 f'(x)=2-4x를 도출한다.",
    "decisiveStep": "(x,h)와 (x+h,-h) 두 대입으로 차분몫의 상·하한 극한 2-4x를 일치시킨다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "부등식 함수방정식과 도함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "함수부등식에 두 쌍을 대입하여 샌드위치 정리로 도함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_수학II_유사_Q22",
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
