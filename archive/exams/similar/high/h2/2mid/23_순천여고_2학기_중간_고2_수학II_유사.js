/* 2023학년도 순천여고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "23_순천여고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "23_순천여고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "23_순천여고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_순천여고_2학기_중간_고2_수학II.js",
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
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": null,
    "category": "함수의 극한 > 함수의 극한",
    "tags": [],
    "content": "함수 $f$의 그래프는 $x$가 $1$의 왼쪽에서 가까워질 때 $(1,3)$에, $4$의 오른쪽에서 가까워질 때 $(4,4)$에 가까워진다. 이때 $\\displaystyle\\lim_{x\\to1-}f(x)+\\lim_{x\\to4+}f(x)$의 값은? [3.4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "그래프에서 $x\\to1-$일 때의 좌극한은 $3$이고, $x\\to4+$일 때의 우극한은 $4$이다. 따라서 $\\displaystyle\\lim_{x\\to1-}f(x) + \\lim_{x\\to4+}f(x) = 3 + 4 = 7$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 함수 y=f(x)의 좌극한·우극한 판독용 좌표평면 그래프가 필요하다.",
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
    "decisiveStep": "x가 1에 왼쪽에서, 4에 오른쪽에서 접근할 때의 함숫값 3과 4를 읽어 더한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "rpmPrimaryRecordId": "H2-M2-RPM-001",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "접근 방향이 알려 주는 좌극한 3과 우극한 4를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q01",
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_QUADRATIC_DERIVATIVE_AT_1",
    "category": "도함수 > 도함수",
    "tags": [
      "미분",
      "도함수",
      "미분법"
    ],
    "content": "함수 $f(x)=x^2-5x$에 대하여 $f'(1)$의 값은? [3.5점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$f'(x) = 2x - 5$이므로 $f'(1) = 2(1) - 5 = -3$이다. 정답은 ②이다.",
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
    "difficultyReason": "이차함수를 미분해 x=1을 대입하는 단순 계산 문항이다.",
    "level": "하",
    "primaryMethod": "도함수 f'(x)=2x-5를 구해 x=1을 대입한다.",
    "decisiveStep": "f'(1) = 2(1) - 5 = -3을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수",
      "l3": "도함수",
      "l4": "미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "다항함수 미분 후 x=1 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q02",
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
    "conceptClusterKey": "CC_REMOVABLE_DISCONT_CONTINUITY",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "제거가능 불연속점의 연속 조건"
    ],
    "content": "함수 $f(x)=\\begin{cases}\\dfrac{x^2+2x-8}{x-2}&(x\\ne2)\\\\ a&(x=2)\\end{cases}$가 실수 전체의 집합에서 연속일 때, 상수 $a$의 값은? [3.5점]",
    "choices": [
      "$-4$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$x\\ne2$일 때 $f(x) = \\dfrac{(x-2)(x+4)}{x-2} = x+4$이다. $x=2$에서 연속이므로 $a = f(2) = \\lim_{x\\to2}f(x) = 2 + 4 = 6$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "이차식을 인수분해해 약분한 뒤 x=2를 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분자를 (x-2)(x+4)로 인수분해해 약분한 뒤 x=2 극한값 6을 a와 같게 둔다.",
    "decisiveStep": "lim_{x->2}(x+4)=6=a를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "제거가능 불연속점의 연속 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "유리식 약분 후 극한값과 함숫값 일치"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q03",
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
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_CALC_FIVE_CHECKS",
    "category": "함수의 극한 > 함수의 극한값의 계산",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한값의 계산",
      "여러 가지 극한 계산"
    ],
    "content": "다음 중에서 옳지 않은 것은? [3.6점]",
    "choices": [
      "$\\displaystyle\\lim_{x\\to3}(2x-1)=5$",
      "$\\displaystyle\\lim_{x\\to2}\\dfrac{x^2-4}{x-2}=4$",
      "$\\displaystyle\\lim_{x\\to\\infty}\\dfrac{8x^2-3x+1}{2x^2+5x}=4$",
      "$\\displaystyle\\lim_{x\\to0}\\dfrac{3-\\sqrt{9-x^2}}{x^2}=3$",
      "$\\displaystyle\\lim_{x\\to\\infty}(\\sqrt{x^2-4x}-x)=-2$"
    ],
    "answer": "④",
    "solution": "① $2(3)-1=5$, ② $\\lim_{x\\to2}(x+2)=4$, ③ $\\dfrac{8}{2}=4$, ⑤ $\\lim_{x\\to\\infty}\\dfrac{-4x}{\\sqrt{x^2-4x}+x}=-2$로 모두 옳다. ④ 분자를 유리화하면 $$\\lim_{x\\to0}\\dfrac{3-\\sqrt{9-x^2}}{x^2} = \\lim_{x\\to0}\\dfrac{x^2}{x^2(3+\\sqrt{9-x^2})} = \\dfrac{1}{6} \\ne 3$$ 이므로 옳지 않다. 정답은 ④이다.",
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
    "difficultyReason": "0/0 꼴과 ∞/∞ 꼴, ∞-∞ 꼴 극한 5개를 직접 계산해 틀린 식을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 보기에 대해 직접 대입, 인수분해, 최고차항 계수비, 분자 유리화를 적용해 오답을 찾는다.",
    "decisiveStep": "④의 분자 유리화 극한이 1/6임을 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한값의 계산",
      "l4": "여러 가지 극한 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "5가지 극한 유형 검산 중 유리화 극한 오류 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q04",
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_IVT_SIGN_CHANGE_INTERVAL",
    "category": "함수의 연속 > 사잇값 정리",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "사잇값 정리",
      "실근이 존재하는 구간 찾기"
    ],
    "content": "방정식 $-x^3+3x^2+2=0$의 실근이 반드시 존재하는 구간은? [3.6점]",
    "choices": [
      "$(3,4)$",
      "$(-1,0)$",
      "$(0,1)$",
      "$(1,2)$",
      "$(2,3)$"
    ],
    "answer": "①",
    "solution": "$h(x) = -x^3 + 3x^2 + 2$라 하면 $h(x)$는 실수 전체에서 연속이다. 각 구간 양 끝점의 함숫값은 $h(-1)=6\\gt0$, $h(0)=2\\gt0$, $h(1)=4\\gt0$, $h(2)=6\\gt0$, $h(3)=2\\gt0$, $h(4)=-14\\lt0$이다. $h(3)h(4)\\lt0$이므로 사잇값 정리에 의하여 열린구간 $(3, 4)$에서 실근이 반드시 존재한다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사잇값 정리 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "보기 구간 끝점의 함숫값을 대입해 부호가 다른 구간을 찾는 기초 사잇값 정리 문항이다.",
    "level": "하",
    "primaryMethod": "h(x)=-x^3+3x^2+2의 정수점 부호를 비교하여 h(3)=2>0, h(4)=-14<0인 구간 (3,4)를 찾는다.",
    "decisiveStep": "h(3)>0과 h(4)<0의 부호 변화로 (3,4)를 확정한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "사잇값 정리",
      "l4": "실근이 존재하는 구간 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "양 끝점 함숫값의 부호 변화로 실근 존재 구간 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q05",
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
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_DERIV_DEF_VALUE_PRODUCT",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "미분계수의 정의"
    ],
    "content": "다항함수 $g(x)$가 $\\displaystyle\\lim_{h\\to0}\\dfrac{g(1+h)-6}{h}=\\dfrac{2}{3}$를 만족할 때, $g(1)g'(1)$의 값은? [3.7점]",
    "choices": [
      "$-4$",
      "$\\dfrac{2}{3}$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "④",
    "solution": "분모 $h\\to0$일 때 극한값이 존재하므로 분자도 $0$으로 수렴하여 $g(1) - 6 = 0 \\implies g(1) = 6$이다. 따라서 $\\displaystyle\\lim_{h\\to0}\\dfrac{g(1+h)-g(1)}{h} = g'(1) = \\dfrac{2}{3}$이므로 $$g(1)g'(1) = 6 \\times \\dfrac{2}{3} = 4$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "극한 수렴으로 g(1)=6을, 극한값으로 g'(1)=2/3을 바로 읽는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "0/0 수렴 조건으로 g(1)=6을 구하고 미분계수 정의로 g'(1)=2/3을 읽어 곱한다.",
    "decisiveStep": "g(1)=6과 g'(1)=2/3을 곱해 4를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "미분계수의 정의"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "0/0 극한에서 g(1)과 g'(1)을 동시에 추출"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q06",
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
    "conceptClusterKey": "CC_ABS_QUOTIENT_LIMIT_EXIST",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "절댓값을 포함한 극한의 존재"
    ],
    "content": "다음 중 극한값이 존재하는 것만을 보기에서 있는 대로 고른 것은? [3.8점]\n\n\n<보기> ㄱ. $\\displaystyle\\lim_{x\\to-2}\\dfrac{x^2+4x+4}{|x+2|}$ ㄴ. $\\displaystyle\\lim_{x\\to2}\\dfrac{1}{|x-2|}$ ㄷ. $\\displaystyle\\lim_{x\\to2}\\dfrac{x^3-8}{|x-2|}$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "* ㄱ. $\\dfrac{(x+2)^2}{|x+2|} = |x+2|$이므로 $x\\to-2$일 때 극한값은 $0$으로 존재한다.\n* ㄴ. $x\\to2$일 때 $\\dfrac{1}{|x-2|}\\to+\\infty$로 발산하므로 극한값이 존재하지 않는다.\n* ㄷ. $\\dfrac{x^3-8}{|x-2|} = \\dfrac{x-2}{|x-2|}(x^2+2x+4)$이므로 우극한은 $12$, 좌극한은 $-12$로 서로 달라 극한값이 존재하지 않는다.\n\n\n따라서 극한값이 존재하는 것은 ㄱ뿐이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 분모의 약분 후 좌·우극한이 같아지는지(ㄱ)와 부호가 갈리는지(ㄷ)를 구분하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "절댓값 유리식의 인수분해 후 좌·우극한 일치 여부와 발산 여부를 각각 판별한다.",
    "decisiveStep": "ㄱ은 |x+2|->0으로 수렴, ㄷ은 좌우 부호 반전(±12)으로 비존재함을 판정한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "절댓값을 포함한 극한의 존재"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "절댓값 분모 극한식의 수렴·발산·좌우불일치 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q07",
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
    "conceptClusterKey": "CC_ROLLE_THEOREM_SUM_ROOTS",
    "category": "도함수의 활용 > 롤의 정리",
    "tags": [
      "미분",
      "도함수의 활용",
      "롤의 정리",
      "롤의 정리를 만족시키는 상수"
    ],
    "content": "함수 $f(x)=(x-1)^4-4(x-1)^3+4(x-1)^2-9$에 대하여 닫힌구간 $[0,4]$에서 롤의 정리를 만족시키는 모든 실수의 합은? [3.8점]",
    "choices": [
      "$8$",
      "$6$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$f(0) = 1 + 4 + 4 - 9 = 0$, $f(4) = 81 - 108 + 36 - 9 = 0$이고 다항함수이므로 닫힌구간 $[0, 4]$에서 연속, 열린구간 $(0, 4)$에서 미분가능하다. 도함수 $f'(x)$를 구하면 $$f'(x) = 4(x-1)^3 - 12(x-1)^2 + 8(x-1) = 4(x-1)(x-2)(x-3)$$ 이므로 $f'(c) = 0$을 만족하는 $c \\in (0, 4)$는 $1, 2, 3$이다. 따라서 모든 실수의 합은 $1 + 2 + 3 = 6$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "롤의 정리 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f'(x)를 인수분해해 열린구간 (0,4) 안의 근 1, 2, 3을 모두 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "f(0)=f(4)=0을 확인한 뒤 f'(x)=4(x-1)(x-2)(x-3)=0의 (0,4) 내 근 1, 2, 3을 합산한다.",
    "decisiveStep": "f'(x)=0의 해 1, 2, 3이 모두 (0,4)에 속함을 확인해 합 6을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "롤의 정리",
      "l4": "롤의 정리를 만족시키는 상수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "롤의 정리 방정식 f'(c)=0의 구간 내 모든 해 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q08",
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_SQUEEZE_SCALED_ARG_2X",
    "category": "함수의 극한 > 함수의 극한에 대한 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한에 대한 성질",
      "치환형 극한의 대소 관계"
    ],
    "content": "함수 $f(x)$가 모든 실수 $x$에서 $3x^2+2x\\lt f(x)\\lt 3x^2+2x+7$을 만족시킬 때, $\\displaystyle\\lim_{x\\to\\infty}\\dfrac{f(2x)}{x^2}$의 값은? [3.9점]",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$9$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "주어진 부등식에 $2x$를 대입하면 $$12x^2 + 4x \\lt f(2x) \\lt 12x^2 + 4x + 7$$ 이다. $x \\gt 0$일 때 각 변을 $x^2$으로 나누면 $$12 + \\dfrac{4}{x} \\lt \\dfrac{f(2x)}{x^2} \\lt 12 + \\dfrac{4}{x} + \\dfrac{7}{x^2}$$ 이고 $x\\to\\infty$일 때 양 끝이 모두 $12$로 수렴하므로 샌드위치 정리에 의하여 구하는 극한값은 $12$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한에 대한 성질 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x 자리에 2x를 대입해 3(2x)^2=12x^2이 됨을 확인하고 x^2으로 나누는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "부등식에 2x를 대입한 뒤 x^2으로 나누어 양 끝이 12로 수렴함을 샌드위치 정리로 보인다.",
    "decisiveStep": "3(2x)^2 = 12x^2에서 x^2 나눗셈 극한 12를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한에 대한 성질",
      "l4": "치환형 극한의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "f(2x) 부등식 양변을 x^2으로 나누어 샌드위치 정리 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q09",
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
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_MVT_CUBIC_EXACT_A",
    "category": "도함수의 활용 > 평균값 정리",
    "tags": [
      "미분",
      "도함수의 활용",
      "평균값 정리",
      "평균변화율과 미분계수"
    ],
    "content": "함수 $f(x)=-x^3+3x^2+2x-1$에 대하여 $x$의 값이 $0$에서 $3$으로 변할 때 평균변화율이 $f'(a)$의 값과 같게 하는 양수 $a$의 값은? [3.9점]",
    "choices": [
      "$3$",
      "$2$",
      "$\\dfrac{3}{2}$",
      "$1$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "②",
    "solution": "$f(0) = -1$, $f(3) = -27 + 27 + 6 - 1 = 5$이므로 $0$에서 $3$까지의 평균변화율은 $$\\dfrac{f(3)-f(0)}{3-0} = \\dfrac{5-(-1)}{3} = 2$$ 이다. $f'(x) = -3x^2 + 6x + 2$이므로 $f'(a) = 2$에서 $$-3a^2 + 6a + 2 = 2 \\implies -3a(a-2) = 0$$ 이고 양수 $a$의 값은 $2$이다. 정답은 ②이다.",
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
    "difficultyReason": "평균변화율 2와 도함수를 같게 두고 이차방정식의 양수 해를 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "[0,3] 평균변화율 2를 구해 f'(a)=-3a^2+6a+2=2의 양수 해 a=2를 구한다.",
    "decisiveStep": "-3a(a-2)=0에서 양수 a=2를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "평균값 정리",
      "l4": "평균변화율과 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "구간 평균변화율과 도함수 f'(a) 일치 방정식 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q10",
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
    "conceptClusterKey": "CC_PIECEWISE_DIFF_NEG1",
    "category": "미분계수와 도함수 > 미분가능성과 연속성",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속성",
      "경계점 미분가능 조건"
    ],
    "content": "함수 $f(x)=\\begin{cases}-6x&(x\\lt-1)\\\\ x^2+ax+b&(x\\ge-1)\\end{cases}$가 실수 전체의 집합에서 미분가능할 때, $a^2-b^2$의 값은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "③",
    "solution": "$x=-1$에서 미분가능하려면 연속이고 좌미분계수와 우미분계수가 같아야 한다.\n\n\n1. 미분계수 일치: $-6 = (2x+a)\\big|_{x=-1} = -2 + a \\implies a = -4$\n2. 연속: $-6(-1) = (-1)^2 + a(-1) + b \\implies 6 = 1 - (-4) + b \\implies b = 1$\n\n\n따라서 $a^2 - b^2 = (-4)^2 - 1^2 = 16 - 1 = 15$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속성 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=-1에서 도함수 값 일치와 함숫값 일치를 차례로 연립하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "경계 x=-1에서 좌·우미분계수 -2+a=-6과 연속 1-a+b=6을 연립한다.",
    "decisiveStep": "a=-4, b=1을 구해 16-1=15를 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속성",
      "l4": "경계점 미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "x=-1 경계에서 연속 및 좌·우미분계수 일치 조건 연립"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q11",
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
    "variationType": "CONDITION",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_PIECEWISE_SQUARE_PRODUCT_CONT",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "제곱·곱함수의 연속성"
    ],
    "content": "함수 $f(x)=\\begin{cases}x^2&(|x|\\le1)\\\\ -x&(|x|\\gt1)\\end{cases}$에 대하여 보기에서 옳은 것만을 있는 대로 고른 것은? [4.1점]\n\n\n<보기> ㄱ. 함수 $f(x)$의 불연속인 점은 $1$개이다. ㄴ. 함수 ${f(x)}^2$은 실수 전체의 집합에서 연속이다. ㄷ. 함수 $g(x)=(x+1)f(x)$는 실수 전체의 집합에서 연속이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "경계점 $x=-1$과 $x=1$에서 연속성을 조사한다.\n\n\n* $x=-1$: 좌극한 $-(-1)=1$, 우극한 $(-1)^2=1$, 함숫값 $f(-1)=1$이므로 연속이다.\n* $x=1$: 좌극한 $1^2=1$, 우극한 $-1$이므로 불연속이다.\n\n\n따라서 ㄱ은 참이다. ㄴ. ${f(x)}^2 = x^4,(|x|\\le1),\\ x^2,(|x|\\gt1)$이므로 $x=\\pm1$에서 좌극한·우극한·함숫값이 모두 $1$이어서 실수 전체에서 연속이다. (참) ㄷ. $x=1$에서 $g(x)=(x+1)f(x)$의 좌극한은 $2 \\times 1 = 2$, 우극한은 $2 \\times (-1) = -2$로 다르므로 불연속이다. (거짓)\n\n\n따라서 옳은 것은 ㄱ, ㄴ이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계점 부호 반전으로 f(x)의 불연속 위치를 판별하고 제곱 및 (x+1) 곱에서의 소거 여부를 검증하는 문항이다.",
    "level": "중",
    "primaryMethod": "경계 x=±1에서 f, f^2, (x+1)f의 좌·우극한과 함숫값을 비교해 연속 여부를 판별한다.",
    "decisiveStep": "f(x)가 x=1에서만 불연속(1 대 -1)이고 f^2은 전 구간 연속, (x+1)f는 x=1에서 여전히 불연속임을 보인다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "제곱·곱함수의 연속성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
      "why": "조각함수의 불연속점과 제곱·일차식 곱의 연속성 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q12",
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_COMPOSITE_GLOBAL_CONT_NO_ROOT",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "합성함수가 모든 실수에서 연속일 조건"
    ],
    "content": "두 함수 $f(x)=\\begin{cases}x+2&(x\\gt0)\\\\ x-2&(x\\le0)\\end{cases}$, $g(x)=x^2-ax+2a$에 대하여 합성함수 $f(g(x))$가 모든 실수 $x$에서 연속이 되도록 하는 정수 $a$의 개수는? [4.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "외부 함수 $f(t)$는 $t=0$에서만 불연속($\\lim_{t\\to0+}f(t)=2$, $\\lim_{t\\to0-}f(t)=-2$, $f(0)=-2$)이다. 만약 $g(x_0) = 0$인 실수 $x_0$가 존재하면, 단순근일 때는 $f(g(x))$의 좌·우극한이 $-2$와 $2$로 달라 불연속이고, 중근일 때는 $g(x)\\ge0$이므로 극한은 $2$인 반면 함숫값은 $f(0)=-2$여서 역시 불연속이다. 따라서 $f(g(x))$가 실수 전체에서 연속이 되려면 모든 실수 $x$에 대하여 $g(x) \\ne 0$, 즉 이차방정식 $x^2-ax+2a=0$이 실근을 갖지 않아야 한다. $$D = a^2 - 8a \\lt 0 \\implies 0 \\lt a \\lt 8$$ 이 범위의 정수 $a$는 $1, 2, 3, 4, 5, 6, 7$의 $7$개이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순근뿐 아니라 중근일 때도 합성함수가 불연속이 됨을 논증해 판별식 D<0을 도출하는 문항이다.",
    "level": "중",
    "primaryMethod": "f의 불연속점 t=0에서 g(x0)=0이면 단순근·중근 모두 불연속임을 보이고 g(x)=0의 판별식 D<0을 푼다.",
    "decisiveStep": "중근이어도 극한 2 != 함숫값 -2로 불연속이므로 D=a^2-8a<0을 도출한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "합성함수가 모든 실수에서 연속일 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "외부 함수 불연속점을 피하는 내부 이차함수 허근 판별식 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q13",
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
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_POLY_POWER_N_BY_DERIV",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "미분계수를 이용한 미정지수 결정"
    ],
    "content": "$\\displaystyle\\lim_{x\\to1}\\dfrac{x^n+4x^2-3x-2}{x-1}=18$을 만족시키는 자연수 $n$의 값은? [4.2점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "$F(x) = x^n + 4x^2 - 3x - 2$라 하면 $F(1) = 1 + 4 - 3 - 2 = 0$이므로 $$\\lim_{x\\to1}\\dfrac{F(x)-F(1)}{x-1} = F'(1)$$ 이다. $F'(x) = nx^{n-1} + 8x - 3$이므로 $F'(1) = n + 8 - 3 = n + 5 = 18$에서 $n = 13$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "분자를 F(x)로 치환하면 미분계수 F'(1)=n+5로 바로 계산되는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "분자 F(x)에 대해 F(1)=0을 확인하고 F'(1)=n+5=18로 n을 구한다.",
    "decisiveStep": "F'(1) = n + 5 = 18에서 n=13을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "미분계수를 이용한 미정지수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "고차 다항식 극한을 미분계수 F'(1)로 환원해 차수 n 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q14",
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_MVT_INF_LIMIT_SHIFT",
    "category": "도함수의 활용 > 평균값 정리",
    "tags": [
      "미분",
      "도함수의 활용",
      "평균값 정리",
      "평균값 정리와 무한대 극한"
    ],
    "content": "함수 $f(x)$가 모든 실수 $x$에 대하여 미분가능하고, $\\displaystyle\\lim_{x\\to\\infty}f'(x)=-3$일 때, $\\displaystyle\\lim_{x\\to\\infty}{f(x-4)-f(x+2)}$의 값은? [4.3점]",
    "choices": [
      "$18$",
      "$12$",
      "$6$",
      "$-6$",
      "$-18$"
    ],
    "answer": "①",
    "solution": "평균값 정리에 의하여 구간 $[x-4, x+2]$에서 $$\\dfrac{f(x+2)-f(x-4)}{(x+2)-(x-4)} = f'(c_x) \\implies f(x-4)-f(x+2) = -6f'(c_x)$$ 를 만족하는 $c_x \\in (x-4, x+2)$가 존재한다. $x\\to\\infty$이면 $c_x \\gt x - 4 \\to \\infty$이므로 $f'(c_x) \\to -3$이고, 따라서 구하는 극한값은 $$\\lim_{x\\to\\infty}{-6f'(c_x)} = -6 \\times (-3) = 18$$ 이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평균값 정리 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균값 정리로 차분을 도함수로 바꾸고 c_x>x-4에 의해 c_x->∞임을 연결하는 문항이다.",
    "level": "중",
    "primaryMethod": "구간 [x-4, x+2]에 평균값 정리를 적용해 f(x-4)-f(x+2)=-6f'(c_x)로 바꾸고 x->infty 극한을 취한다.",
    "decisiveStep": "-6 f'(c_x) -> -6(-3) = 18을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "평균값 정리",
      "l4": "평균값 정리와 무한대 극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_BOUND_LIMIT",
      "why": "차분의 평균값 정리 표현을 통해 무한대 극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q15",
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_SUM_QUADRATIC_LIMIT_SYSTEM",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "합함수의 극한과 미정계수"
    ],
    "content": "두 이차함수 $f(x), g(x)$가 $\\displaystyle\\lim_{x\\to\\infty}\\dfrac{f(x)-3x^2}{g(x)}=-1$, $\\displaystyle\\lim_{x\\to-2}\\dfrac{f(x)+g(x)}{x+2}=8$을 만족시킬 때, $f(1)+g(1)$의 값은? [4.3점]",
    "choices": [
      "$39$",
      "$43$",
      "$47$",
      "$51$",
      "$55$"
    ],
    "answer": "④",
    "solution": "$f(x), g(x)$의 이차항의 계수를 각각 $A, B$($B \\ne 0$)라 하면 첫 번째 극한에서 $\\dfrac{A-3}{B} = -1 \\implies A + B = 3$이다. 따라서 $h(x) = f(x) + g(x) = 3x^2 + px + q$라 둘 수 있다. 두 번째 극한에서 분모 $x+2\\to0$이므로 $h(-2) = 0$이고 $h'(-2) = 8$이다.\n\n\n* $h'(x) = 6x + p$에서 $h'(-2) = -12 + p = 8 \\implies p = 20$\n* $h(-2) = 3(4) + 20(-2) + q = 12 - 40 + q = 0 \\implies q = 28$\n\n\n따라서 $f(1)+g(1) = h(1) = 3 + 20 + 28 = 51$이다. 정답은 ④이다.",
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
    "difficultyReason": "개별 이차함수가 아닌 합함수 h=f+g의 최고차항 계수 A+B=3을 추출하고 x=-2 조건을 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "무한대 극한으로 f+g의 이차항 계수 3을 구하고 x=-2 극한에서 h(-2)=0, h'(-2)=8을 연립한다.",
    "decisiveStep": "(A-3)/B=-1에서 A+B=3을 도출해 h(x)=3x^2+px+q를 결정한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "합함수의 극한과 미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
      "templateKey": "TPL_LOCAL_DERIVATIVE_CONSTRAINT_FUNCTION_DETERMINE",
      "why": "무한대·유한 극한 조건으로 합함수 f+g 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q16",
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_EVEN_FUNC_LIMIT_DERIVATIVE",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "우함수 대칭과 미분계수 극한"
    ],
    "content": "다항함수 $f(x)$가 다음을 만족할 때, $\\displaystyle\\lim_{n\\to\\infty}n\\left\\{f\\left(\\dfrac{3-2n}{n}\\right)-f\\left(\\dfrac{4+2n}{n}\\right)\\right\\}$의 값은? [4.4점]\n\n\n(가) $f(x)-f(-x)=0$ (나) $\\displaystyle\\lim_{x\\to2}\\dfrac{f(-2)-f(-x)}{x^3-8}=2$",
    "choices": [
      "$192$",
      "$168$",
      "$144$",
      "$-144$",
      "$-168$"
    ],
    "answer": "②",
    "solution": "조건 (가)에 의해 $f(-x) = f(x)$인 우함수이므로 조건 (나)는 $$\\lim_{x\\to2}\\dfrac{f(2)-f(x)}{(x-2)(x^2+2x+4)} = -\\dfrac{f'(2)}{12} = 2 \\implies f'(2) = -24$$ 이다. 또한 $\\dfrac{3-2n}{n} = -2 + \\dfrac{3}{n}$이므로 $f\\left(-2+\\dfrac{3}{n}\\right) = f\\left(2-\\dfrac{3}{n}\\right)$이다. $h = \\dfrac{1}{n}$로 두면 $n\\to\\infty$일 때 $h\\to0+$이므로 구하는 극한은 $$\\begin{aligned} \\lim_{h\\to0+}\\dfrac{f(2-3h)-f(2+4h)}{h} &= \\lim_{h\\to0+}\\left(\\dfrac{f(2-3h)-f(2)}{h} - \\dfrac{f(2+4h)-f(2)}{h}\\right) \\\\ &= -3f'(2) - 4f'(2) = -7f'(2) = -7 \\times (-24) = 168 \\end{aligned}$$ 이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우함수 대칭성을 두 번 적용하고 h=1/n 치환으로 두 증분 극한을 분리해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "우함수 성질로 (나)에서 f'(2)=-24를 구하고 목표 수열 극한을 -7f'(2)로 변형한다.",
    "decisiveStep": "f(-2+3/n)=f(2-3/n) 대칭 변환 후 -3f'(2)-4f'(2)=-7f'(2)를 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "우함수 대칭과 미분계수 극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "우함수 대칭성으로 함숫값을 x=2 근방으로 통일한 뒤 미분계수 극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q17",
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
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_FUNC_EQ_TO_CONTINUITY",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "함수방정식과 연속"
    ],
    "content": "미분가능한 함수 $f(x)$가 모든 실수 $x, y$에 대하여 $f(x+y)=f(x)+f(y)+2xy$를 만족시키고 $f'(0)=-2$를 만족시킨다. 함수 $g(x)=\\begin{cases}\\dfrac{f(x)-3kx}{x-2}&(x\\ne2)\\\\ -k+2&(x=2)\\end{cases}$가 모든 실수에서 연속일 때, 실수 $k$의 값은? [4.5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$x=y=0$을 대입하면 $f(0)=0$이다. 주어진 등식의 양변을 $y$에 대하여 미분하고 $y=0$을 대입하면 $f'(x) = f'(0) + 2x = 2x - 2$이다. 또는 도함수 정의로 $f'(x) = \\lim_{h\\to0}\\dfrac{f(x+h)-f(x)}{h} = \\lim_{h\\to0}\\left(\\dfrac{f(h)}{h}+2x\\right) = 2x - 2$이므로 $f(x) = x^2 - 2x$($f(0)=0$)이다. $g(x)$가 $x=2$에서 연속이려면 극한이 유한해야 하므로 $f(2) - 6k = 0$이고, $f(2) = 4 - 4 = 0$이므로 $k = 0$이다. 실제로 $k=0$일 때 $\\lim_{x\\to2}\\dfrac{x^2-2x}{x-2} = 2$이고 $g(2) = -0 + 2 = 2$이므로 연속이다. 정답은 ③이다.",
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
    "difficultyReason": "함수방정식 미분으로 f(x)를 확정하고 분수식 극한과 함숫값 일치로 k를 구하는 복합 문항이다.",
    "level": "상",
    "primaryMethod": "함수방정식에서 f(x)=x^2-2x를 구한 뒤 x=2에서의 연속 조건 f(2)-6k=0으로 k=0을 구한다.",
    "decisiveStep": "f(2)=0에서 k=0을 구하고 극한값과 g(2)=2 일치를 확인한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "함수방정식과 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
      "templateKey": "TPL_LOCAL_DERIVATIVE_CONSTRAINT_FUNCTION_DETERMINE",
      "why": "함수방정식으로 f(x)를 결정한 뒤 분수형 함수의 연속 조건 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q18",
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
    "conceptClusterKey": "CC_PIECEWISE_INEQ_TANGENT_MIN_K",
    "category": "도함수의 활용 > 방정식과 부등식에의 활용",
    "tags": [
      "미분",
      "도함수의 활용",
      "방정식과 부등식에의 활용",
      "접선과 부등식의 성립"
    ],
    "content": "두 함수 $f(x)=\\begin{cases}(x-3)^2&(x\\gt a)\\\\ 0&(x\\le a)\\end{cases}$, $g(x)=\\begin{cases}0&(x\\le k)\\\\ 6(x-k)&(x\\gt k)\\end{cases}$가 다음을 만족한다.\n\n\n(가) $f(x)$는 실수 전체에서 미분가능하다. (나) 모든 실수 $x$에 대하여 $f(x)\\ge g(x)$이다.\n\n\n실수 $k$의 최솟값을 $\\dfrac{q}{p}$라고 할 때, $p+q$의 값은? (단, $p, q$는 서로소인 자연수이다.) [4.6점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에 의해 $f(x)$가 $x=a$에서 연속이고 미분가능하려면 $(a-3)^2 = 0$이고 $2(a-3) = 0$이어야 하므로 $a = 3$이다. 조건 (나)에서 만약 $k \\lt 3$이면 $k \\lt x \\le 3$에서 $f(x)=0 \\lt 6(x-k)=g(x)$가 되어 모순이므로 $k \\ge 3$이다. $x \\gt k$일 때 $(x-3)^2 \\ge 6(x-k) \\iff (x-6)^2 + 6k - 27 \\ge 0$이어야 한다.\n\n\n* $3 \\le k \\lt 6$이면 꼭짓점 $x=6$이 범위 $x \\gt k$에 포함되므로 $6k - 27 \\ge 0 \\implies k \\ge \\dfrac{9}{2}$이다.\n* $k \\ge 6$이면 항상 성립한다.\n\n\n따라서 $k$의 최솟값은 $\\dfrac{9}{2}$이므로 $p=2, q=9$이고 $p + q = 11$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "방정식과 부등식에의 활용 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f의 미분가능성(a=3), k<3 배제, 이차부등식 꼭짓점 판별을 모두 거쳐 k 최솟값을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "f의 미분가능 조건으로 a=3을 확정한 뒤 x>k에서 (x-3)^2>=6(x-k)의 완전제곱식 최솟값 조건으로 k>=9/2를 구한다.",
    "decisiveStep": "(x-6)^2+6k-27>=0에서 꼭짓점 x=6이 x>k에 포함될 때 6k-27>=0을 푼다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "방정식과 부등식에의 활용",
      "l4": "접선과 부등식의 성립"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_EQUATION_INEQUALITY",
      "templateKey": "TPL_GLOBAL_INEQUALITY_BY_DERIVATIVE",
      "why": "미분가능 경계 결정 후 구간별 부등식 성립을 위한 직선 평행이동 최솟값 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q19",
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_ABS_CONT_PREIMAGE_COUNT",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "절댓값 연속과 교점 개수 극한"
    ],
    "content": "함수 $f(x)=\\begin{cases}-|2x+8|&(x\\lt0)\\\\ x^2+ax+b&(x\\ge0)\\end{cases}$가 다음을 만족할 때, $a+b$의 값은? (단, $a, b$는 상수이다.) [4.7점]\n\n\n(가) $y=|f(x)|$는 실수 전체에서 연속이다. (나) 실수 $t$에 대하여 $g(t)$를 $f(x)=t$인 $x$의 개수라 할 때, $\\displaystyle\\lim_{t\\to-8-}g(t)=1$, $\\displaystyle\\lim_{t\\to-8+}g(t)=4$이다.",
    "choices": [
      "$0$",
      "$4$",
      "$8$",
      "$12$",
      "$16$"
    ],
    "answer": "①",
    "solution": "조건 (가)에서 $x=0$의 좌극한은 $|f(0-)| = |-8| = 8$이므로 $|b| = 8$이다. $x \\lt 0$에서 $f(x) = -|2x+8|$은 $t \\lt -8$에서 $y=t$와 $1$번, $-8 \\lt t \\lt 0$에서 $2$번 만난다. 조건 (나)에서 전체 교점 수 $g(t)$가 $t\\to-8-$일 때 $1$개, $t\\to-8+$일 때 $4$개이므로, 오른쪽 이차함수 $y=x^2+ax+b$($x\\ge0$)는 $t=-8$ 바로 아래에서는 교점이 $0$개, 바로 위에서는 교점이 $2$개여야 한다. 따라서 $y=x^2+ax+b$의 꼭짓점의 $x$좌표는 양수($-\\dfrac{a}{2} \\gt 0$)이고 최솟값이 $-8$이어야 한다. ($b=-8$이면 꼭짓점이 $x\\le0$이거나 $t\\to-8-$에서 교점이 생겨 모순이다.) 그러므로 $b = 8$이고 최솟값 $8 - \\dfrac{a^2}{4} = -8 \\implies a^2 = 64$, $-\\dfrac{a}{2} \\gt 0$에서 $a = -8$이다. 따라서 $a + b = -8 + 8 = 0$이다. 정답은 ①이다.",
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
    "difficultyReason": "절댓값 연속 조건(|b|=8)과 t=-8 좌·우측 교점 수 변화(1개->4개)를 결합해 이차함수의 꼭짓점 위치를 추론하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "|f(x)| 연속으로 |b|=8을 정하고 t=-8 좌·우 교점 개수 변화(1->4)로 이차함수 꼭짓점 최솟값 -8을 도출한다.",
    "decisiveStep": "오른쪽 이차함수가 t=-8에서 0개->2개 교점으로 변하므로 b=8과 최솟값 -8을 확정한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "절댓값 연속과 교점 개수 극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "|f| 연속 조건과 원상 개수 함수의 극한 조건으로 이차함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q20",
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
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_EXTERNAL_POINT_TWO_TANGENTS",
    "category": "도함수의 활용 > 접선의 방정식",
    "tags": [
      "미분",
      "도함수의 활용",
      "접선의 방정식",
      "곡선 밖의 점에서 그은 접선"
    ],
    "content": "[서술형 1] 점 $(1,-3)$에서 곡선 $y=x^2-x+6$에 그은 접선의 방정식을 구하시오. [6점]",
    "choices": [],
    "answer": "$y=7x-10$, $y=-5x+2$",
    "solution": "곡선 위의 접점을 $(u, u^2-u+6)$이라 하면 $y'=2x-1$이므로 접선의 방정식은 $$y - (u^2-u+6) = (2u-1)(x-u) \\implies y = (2u-1)x - u^2 + 6$$ 이다. 이 직선이 점 $(1, -3)$을 지나므로 $$-3 = 2u - 1 - u^2 + 6 \\implies u^2 - 2u - 8 = 0 \\implies (u-4)(u+2) = 0$$ 이다. 따라서 $u=4$ 또는 $u=-2$이다.\n\n\n* $u=4$일 때: $y = 7x - 10$\n* $u=-2$일 때: $y = -5x + 2$\n\n\n그러므로 구하는 접선의 방정식은 $y=7x-10$, $y=-5x+2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선의 방정식 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점을 매개변수 u로 두고 외부 점을 대입해 이차방정식을 푸는 표준 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "접점 (u, u^2-u+6)에서의 접선 식에 점 (1,-3)을 대입해 이차방정식 u^2-2u-8=0을 푼다.",
    "decisiveStep": "u=4, -2를 구해 두 접선 y=7x-10, y=-5x+2를 작성한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "접선의 방정식",
      "l4": "곡선 밖의 점에서 그은 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "곡선 외부 점 (1,-3)에서 그은 두 접선 방정식 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q21",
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PRODUCT_RULE_SYSTEM_AT_NEG1",
    "category": "미분계수와 도함수 > 미분법",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분법",
      "곱의 미분법과 극한 연립"
    ],
    "content": "[서술형 2] 두 다항함수 $f(x), g(x)$가 다음 조건을 만족시킨다.\n\n\n(가) $g(x)=(x^2-3x)f(x)+9$ (나) $\\displaystyle\\lim_{x\\to-1}\\dfrac{f(x)-g(x)}{x+1}=3$\n\n\n이때, $g'(-1)$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$-9$",
    "solution": "조건 (나)에서 분모 $x+1\\to0$이고 극한값이 존재하므로 $f(-1) - g(-1) = 0$, 즉 $f(-1) = g(-1)$이고 $$f'(-1) - g'(-1) = 3$$ 이다. 조건 (가)에 $x=-1$을 대입하면 $$g(-1) = (1+3)f(-1) + 9 = 4f(-1) + 9$$ 이므로 $f(-1) = 4f(-1) + 9 \\implies 3f(-1) = -9 \\implies f(-1) = g(-1) = -3$이다.\n\n\n한편 조건 (가)의 양변을 곱의 미분법으로 미분하면 $$g'(x) = (2x-3)f(x) + (x^2-3x)f'(x)$$ 이므로 $x=-1$을 대입하면 $$g'(-1) = (-5)(-3) + 4f'(-1) = 15 + 4f'(-1)$$ 이다. 이를 $f'(-1) - g'(-1) = 3$에 대입하면 $$f'(-1) - (15 + 4f'(-1)) = 3 \\implies -3f'(-1) = 18 \\implies f'(-1) = -6$$ 이다. 따라서 $g'(-1) = 15 + 4(-6) = -9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분법 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 연립으로 f(-1)=-3을 구한 뒤 곱의 미분법과 극한 미분계수 차를 다시 연립하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "극한에서 f(-1)=g(-1)=-3과 f'(-1)-g'(-1)=3을 구하고 곱의 미분법 식과 연립한다.",
    "decisiveStep": "g'(-1)=15+4f'(-1)과 f'(-1)-g'(-1)=3을 연립해 f'(-1)=-6, g'(-1)=-9를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분법",
      "l4": "곱의 미분법과 극한 연립"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "극한 조건과 곱의 미분법을 연립해 도함수 값 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q22",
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_PARABOLA_CIRCUMDIAMETER_INF_LIMIT",
    "category": "함수의 극한 > 함수의 극한의 활용",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한의 활용",
      "도형 외접원 지름의 극한"
    ],
    "content": "[서술형 3] 그림과 같이 곡선 $y=3x^2$ 위의 점 $P(t,3t^2)$ $(t\\gt0)$에 대하여 $\\overline{OQ}=\\overline{PQ}$가 되도록 점 $Q$를 $y$축의 양의 방향에 잡는다. 삼각형 $POQ$의 외접원의 지름의 길이를 $A(t)$라 할 때, 다음 물음에 답하시오. (단, $O$는 원점이다.) [7점]\n\n\n(1) $\\angle POQ=\\theta$라고 할 때, $\\sin\\theta$를 $t$에 대한 식으로 나타내시오. [2점] (2) $A(t)$를 구하시오. [3점] (3) $\\displaystyle\\lim_{t\\to\\infty}\\dfrac{A(t)}{t^3}$의 값을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $\\dfrac{1}{\\sqrt{9t^2+1}}$, (2) $\\dfrac{(9t^2+1)^{\\frac{3}{2}}}{6}$, (3) $\\dfrac{9}{2}$",
    "solution": "점 $Q$의 좌표를 $(0, q)$($q \\gt 0$)라 하면 $\\overline{OQ} = \\overline{PQ}$이므로 $$q^2 = t^2 + (3t^2 - q)^2 = t^2 + 9t^4 - 6t^2q + q^2 \\implies 6t^2q = t^2(9t^2+1) \\implies q = \\dfrac{9t^2+1}{6}$$ 이다. (1) $\\overline{OP} = \\sqrt{t^2 + 9t^4} = t\\sqrt{9t^2+1}$이고 $\\theta$는 $\\overline{OP}$가 $y$축 양의 방향과 이루는 각이므로 $$\\sin\\theta = \\dfrac{t}{\\overline{OP}} = \\dfrac{1}{\\sqrt{9t^2+1}}$$ 이다.\n\n\n(2) 사인법칙에 의하여 삼각형 $POQ$의 외접원의 지름의 길이 $A(t)$는 $$A(t) = \\dfrac{\\overline{PQ}}{\\sin\\theta} = \\dfrac{q}{\\sin\\theta} = \\dfrac{9t^2+1}{6} \\cdot \\sqrt{9t^2+1} = \\dfrac{(9t^2+1)^{\\frac{3}{2}}}{6}$$ 이다.\n\n\n(3) $$\\lim_{t\\to\\infty}\\dfrac{A(t)}{t^3} = \\lim_{t\\to\\infty}\\dfrac{(9t^2+1)^{\\frac{3}{2}}}{6t^3} = \\lim_{t\\to\\infty}\\dfrac{\\left(9+\\dfrac{1}{t^2}\\right)^{\\frac{3}{2}}}{6} = \\dfrac{9^{\\frac{3}{2}}}{6} = \\dfrac{27}{6} = \\dfrac{9}{2}$$ 이다.",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "image": "assets/images/23_순천여고_2학기_중간_고2_수학II_유사/q23-problem.svg",
    "imageAlt": "포물선 위 점 P, 양의 y축 위 점 Q, 원점 O를 연결한 그림이다. 선분 OQ와 PQ의 길이는 서로 같다.",
    "imageCaption": "점 P를 잡은 한 예",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "ellipse-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_순천여고_2학기_중간_고2_수학II_유사/q23-problem.plan.json",
      "reason": "포물선 위 점 P, 양의 y축 위 점 Q, 원점 O를 연결한 그림이다. 선분 OQ와 PQ의 길이는 서로 같다."
    },
    "solutionImage": "assets/images/23_순천여고_2학기_중간_고2_수학II_유사/q23-solution.svg",
    "solutionImageAlt": "점 P, Q, O를 지나는 외접원 위에서 각 POQ의 대변은 PQ이다. 점 P에서 y축에 내린 수선 PH의 길이는 t이다.",
    "solutionImageCaption": "수선 PH의 길이는 t이며, 각 POQ의 맞은편 변은 PQ이다.",
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "ellipse-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_순천여고_2학기_중간_고2_수학II_유사/q23-solution.plan.json",
      "reason": "점 P, Q, O를 지나는 외접원 위에서 각 POQ의 대변은 PQ이다. 점 P에서 y축에 내린 수선 PH의 길이는 t이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등변삼각형 조건으로 Q의 좌표를 t로 나타내고 사인법칙으로 외접원 지름을 구한 뒤 무리식 극한을 계산하는 단계형 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "OQ=PQ 조건으로 q=(9t^2+1)/6을 구하고 사인법칙 A(t)=PQ/sin(theta)를 세워 t->infty 극한을 계산한다.",
    "decisiveStep": "A(t)=(9t^2+1)^(3/2)/6을 도출해 t^3 나눗셈 극한 27/6=9/2를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한의 활용",
      "l4": "도형 외접원 지름의 극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "도형 조건으로 외접원 지름 A(t)를 매개화해 무한대 극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고2_수학II_유사_Q23",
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
