/* 2023학년도 매산고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "23_매산고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "23_매산고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "23_매산고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_매산고_2학기_중간_고2_수학II.js",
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
    "conceptClusterKey": "CC_LIMIT_DIRECT_SUBSTITUTION",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한값"
    ],
    "content": "$\\displaystyle\\lim_{x\\to4}(3x-5)$의 극한값을 구하면? [3.9점]",
    "choices": [
      "5",
      "7",
      "9",
      "11",
      "13"
    ],
    "answer": "②",
    "solution": "다항함수 $3x-5$는 실수 전체에서 연속이므로 극한값은 함숫값과 같다. $$\\begin{aligned} \\\\ lim_{x\\to4}(3x-5) &= 3 \\times 4 - 5 \\\\ &= 12 - 5 \\\\ &= 7 \\end{aligned}$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "일차함수에 x=4를 직접 대입하면 즉시 7이 나오는 기초 극한 문항이다.",
    "level": "하",
    "primaryMethod": "일차식 3x-5의 x->4 극한에 x=4를 직접 대입하여 계산한다.",
    "decisiveStep": "3(4)-5=7을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "함수의 극한값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "다항함수의 극한 성질을 이용한 직접 대입 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q01",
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
    "conceptClusterKey": "CC_DERIVATIVE_POWER_RULE",
    "category": "도함수 > 도함수",
    "tags": [
      "미분",
      "도함수",
      "미분법"
    ],
    "content": "함수 $f(x)=4x^2-3x$의 $x=1$에서의 미분계수를 구하면? [3.9점]",
    "choices": [
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": "③",
    "solution": "주어진 함수 $f(x)=4x^2-3x$의 도함수는 $$f'(x) = 8x - 3$$ 이므로 $x=1$에서의 미분계수는 $$f'(1) = 8 \\times 1 - 3 = 5$$ 이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차다항식을 한 번 미분하고 x=1을 대입하는 단순 계산 문항이다.",
    "level": "하",
    "primaryMethod": "이차함수 4x^2-3x의 도함수 8x-3을 구한 뒤 x=1을 대입한다.",
    "decisiveStep": "f'(1)=8(1)-3=5를 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수",
      "l3": "도함수",
      "l4": "미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "다항함수의 미분법을 이용해 특정 점의 미분계수를 구함"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q02",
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
    "conceptClusterKey": "CC_LIMIT_INFINITY_RATIO",
    "category": "함수의 극한 > 함수의 극한값의 계산",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한값의 계산",
      "∞/∞ 꼴"
    ],
    "content": "$\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{4x^3-5x^2+7}{2x^3+x-5}$의 극한값을 구하면? [4.0점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "분모와 분자를 $x^3$으로 나누면 $$\\begin{aligned} \\\\ lim_{x\\to+\\infty}\\dfrac{4x^3-5x^2+7}{2x^3+x-5} &= \\\\ lim_{x\\to+\\infty}\\dfrac{4-\\dfrac{5}{x}+\\dfrac{7}{x^3}}{2+\\dfrac{1}{x^2}-\\dfrac{5}{x^3}} \\\\ &= \\dfrac{4-0+0}{2+0-0} \\\\ &= 2 \\end{aligned}$$ 이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한값의 계산 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모와 분자의 차수가 같은 무한대 극한에서 최고차항 계수 비만 읽으면 되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "삼차 유리식의 분모·분자를 최고차항 x^3으로 나누어 최고차항 계수비 4/2를 구한다.",
    "decisiveStep": "1/x, 1/x^2, 1/x^3 항이 0으로 수렴하므로 4/2=2를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한값의 계산",
      "l4": "∞/∞ 꼴"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "동차 무한대 분수식의 최고차항 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q03",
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
    "conceptClusterKey": "CC_LIMIT_SQUEEZE",
    "category": "함수의 극한 > 함수의 극한에 대한 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한에 대한 성질",
      "극한의 대소 관계"
    ],
    "content": "함수 $f(x)$가 모든 실수 $x$에 대하여 $-x^2+4x-1 \\le f(x) \\le x^2-4x+7$을 만족시킬 때, $\\displaystyle\\lim_{x\\to2}f(x)$의 값을 구하면? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$x\\to2$일 때 양쪽 다항함수의 극한값을 각각 구하면 $$\\begin{aligned} \\\\ lim_{x\\to2}(-x^2+4x-1) &= -4 + 8 - 1 = 3 \\\\ \\\\ lim_{x\\to2}(x^2-4x+7) &= 4 - 8 + 7 = 3 \\end{aligned}$$ 이다. 함수의 극한의 대소 관계(샌드위치 정리)에 의하여 $$3 \\le \\lim_{x\\to2}f(x) \\le 3 \\implies \\lim_{x\\to2}f(x) = 3$$ 이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한에 대한 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양쪽 다항함수에 x=2를 대입해 같은 극한값 3을 확인하는 기본 샌드위치 정리 문항이다.",
    "level": "하",
    "primaryMethod": "양쪽 이차식 -x^2+4x-1과 x^2-4x+7의 x->2 극한을 비교하여 샌드위치 정리를 적용한다.",
    "decisiveStep": "양변 극한이 모두 3으로 일치하므로 f(x)의 극한도 3이다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한에 대한 성질",
      "l4": "극한의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "부등식 양변의 극한 일치를 이용한 대소 관계 극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q04",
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
    "conceptClusterKey": "CC_CONTINUITY_BOUNDARY_PARAM",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "구간별 함수의 연속"
    ],
    "content": "함수 $f(x)=\\begin{cases}4x-3&(x\\ge3) \\\\ x^2+2x+a&(x\\lt3)\\end{cases}$가 모든 실수 $x$에서 연속이 되도록 하는 상수 $a$의 값을 구하면? [4.1점]",
    "choices": [
      "$-6$",
      "$-7$",
      "$-8$",
      "$-5$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "$x \\ne 3$인 구간에서는 다항함수이므로 연속이다. $x=3$에서 연속이 되려면 $$\\lim_{x\\to3-}f(x) = \\lim_{x\\to3+}f(x) = f(3)$$ 이어야 한다. $$\\begin{aligned} f(3) &= \\\\ lim_{x\\to3+}(4x-3) = 4 \\times 3 - 3 = 9 \\\\ \\\\ lim_{x\\to3-}(x^2+2x+a) &= 3^2 + 2 \\times 3 + a = 15 + a \\end{aligned}$$ 따라서 $15 + a = 9$이므로 $a = -6$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=3 경계에서 좌극한과 함숫값을 일치시키는 1단계 방정식 풀이 문항이다.",
    "level": "하",
    "primaryMethod": "구간 경계 x=3에서 좌극한 15+a와 함숫값 9를 같게 두어 상수 a를 구한다.",
    "decisiveStep": "15+a=9에서 a=-6을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "구간별 함수의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "구간별 다항함수의 경계점 좌·우극한 일치 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q05",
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
    "conceptClusterKey": "CC_DERIVATIVE_DEF_COEFF",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "미분계수의 정의 변형"
    ],
    "content": "함수 $f(x)=2x^2+5$에 대하여 $\\displaystyle\\lim_{h\\to0}\\dfrac{f(4-h)-f(4)}{8h}$의 값을 구하면? [4.1점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "미분계수의 정의를 이용하기 위해 분모의 $8h$를 증분 $-h$에 맞추어 변형하면 $$\\begin{aligned} \\\\ lim_{h\\to0}\\dfrac{f(4-h)-f(4)}{8h} &= -\\dfrac{1}{8}\\lim_{h\\to0}\\dfrac{f(4-h)-f(4)}{-h} \\\\ &= -\\dfrac{1}{8}f'(4) \\end{aligned}$$ 이다. $f'(x) = 4x$이므로 $f'(4) = 16$이고, 구하는 값은 $$-\\dfrac{1}{8} \\times 16 = -2$$ 이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "음의 증분 -h와 분모 계수 8의 비율 -1/8을 정확히 처리해야 하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "증분 -h에 맞추어 극한식을 -1/8 f'(4)로 변형한 뒤 f'(4)=16을 대입한다.",
    "decisiveStep": "분모 8h의 부호와 계수를 -h로 맞추어 -1/8 f'(4)를 도출한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "미분계수의 정의 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분계수 정의식의 증분 계수 맞추기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q06",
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
    "points": 4.2,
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
    "content": "함수 $f$의 그래프는 $x$가 $2$의 왼쪽에서 가까워질 때 $(2,3)$에, $0$의 왼쪽에서 가까워질 때 $(0,-2)$에 가까워진다. 이때 $\\displaystyle\\lim_{x\\to2-}f(x)f(x-2)$의 값을 구하면? [4.2점]",
    "choices": [
      "$-6$",
      "$-3$",
      "$0$",
      "$3$",
      "$6$"
    ],
    "answer": "①",
    "solution": "그래프에서 $x\\to2-$일 때의 좌극한을 읽으면 $$\\lim_{x\\to2-}f(x) = 3$$ 이다. 한편 $x\\to2-$이면 $t = x-2 \\to 0-$이므로 그래프에서 $t\\to0-$일 때의 좌극한을 읽으면 $$\\lim_{x\\to2-}f(x-2) = \\lim_{t\\to0-}f(t) = -2$$ 이다. 따라서 구하는 극한값은 $$\\lim_{x\\to2-}f(x)f(x-2) = 3 \\times (-2) = -6$$ 이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 함수 y=f(x)의 좌극한과 평행이동 극한 판독용 좌표평면 그래프가 필요하다.",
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
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q07",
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_GRAPH_SLOPE_COMPARISON",
    "category": "도함수의 활용 > 함수의 그래프",
    "tags": [
      "미분",
      "도함수의 활용",
      "함수의 그래프",
      "그래프와 미분계수"
    ],
    "content": "양수 $k$와 함수 $g$에 대하여 $b<c<e$이다. $x=b$와 $x=e$에서의 접선 기울기는 모두 양수이고, $x=c$는 미분가능한 극댓점이며 $g(c)>k$이다. 이때 보기에서 옳은 것만을 있는 대로 고른 것은? (단, $g(a)=g(d)=g(e)=0$, $g(b)=g(f)=k$이다.) [4.4점]\n\n\n<보기> ㄱ. $g'(b) \\gt g'(c)$ ㄴ. $g(e)-g(c) \\gt e-c$ ㄷ. $\\dfrac{g(e)-g(a)}{e-a} \\lt g'(e)$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "그래프의 개형으로부터 각 명제의 참·거짓을 판별한다. ㄱ. $x=b$에서 그래프는 증가하므로 $g'(b) \\gt 0$이고, $x=c$는 극댓점이므로 $g'(c) = 0$이다. 따라서 $g'(b) \\gt g'(c)$는 참이다.\n\n\nㄴ. $g(e) = 0$이고 $g(c) \\gt k \\gt 0$이므로 $g(e) - g(c) \\lt 0$이다. 반면 $e \\gt c$이므로 $e - c \\gt 0$이다. 따라서 $g(e) - g(c) \\gt e - c$는 거짓이다.\n\n\nㄷ. $g(a) = g(e) = 0$이므로 평균변화율은 $\\dfrac{g(e)-g(a)}{e-a} = 0$이다. 한편 $x=e$에서 그래프는 증가하므로 $g'(e) \\gt 0$이다. 따라서 $\\dfrac{g(e)-g(a)}{e-a} \\lt g'(e)$는 참이다.\n\n\n이상에서 옳은 것은 ㄱ, ㄷ이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "함수 y=g(x)와 직선 y=k의 교점·극댓점 도함수 부호 비교 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q08"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선의 기울기(0, 양수, 음수)와 평균변화율의 기하적 의미를 종합적으로 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "그래프의 접선 기울기 부호와 두 점 (a,0), (e,0) 사이의 평균변화율 0을 비교하여 ㄱ, ㄴ, ㄷ을 판정한다.",
    "decisiveStep": "g'(c)=0, g'(b)>0, g'(e)>0 및 평균변화율 0의 부호 비교",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "함수의 그래프",
      "l4": "그래프와 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_GRAPH_ANALYSIS",
      "templateKey": "TPL_DERIVATIVE_GRAPH_QUALITATIVE_ANALYSIS",
      "why": "그래프에서 접선의 기울기와 평균변화율의 부호를 정성적으로 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q08",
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
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_IVT_MONOTONIC_ROOT",
    "category": "함수의 연속 > 사잇값 정리",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "사잇값 정리",
      "방정식의 실근의 존재성"
    ],
    "content": "방정식 $x^3-2x^2+7x+2=0$이 열린구간 $(-2,m)$에서 적어도 하나의 실근을 가질 때, 정수 $m$의 최솟값을 구하면? (단, $m\\gt-2$이다.) [4.3점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$F(x) = x^3-2x^2+7x+2$라 하면 $$F'(x) = 3x^2-4x+7$$ 이다. 이차방정식 $3x^2-4x+7=0$의 판별식은 $\\dfrac{D}{4} = (-2)^2 - 3 \\times 7 = -17 \\lt 0$이므로 모든 실수 $x$에 대하여 $F'(x) \\gt 0$이다. 따라서 $F(x)$는 실수 전체에서 증가하며 방정식 $F(x)=0$은 오직 하나의 실근을 갖는다.\n\n\n정수점에서 함숫값의 부호를 계산하면 $$\\begin{aligned} F(-1) &= -1 - 2 - 7 + 2 = -8 \\lt 0 \\\\ F(0) &= 2 \\gt 0 \\end{aligned}$$ 이므로 사잇값 정리에 의해 유일한 실근은 열린구간 $(-1, 0)$에 존재한다. 따라서 열린구간 $(-2, m)$이 이 실근을 포함하려면 $m \\ge 0$이어야 하므로 정수 $m$의 최솟값은 $0$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사잇값 정리 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사잇값 정리뿐만 아니라 도함수의 판별식으로 실근이 (-1,0)에 유일함을 보여야 m=-1을 배제할 수 있다.",
    "level": "중",
    "primaryMethod": "F'(x)=3x^2-4x+7>0으로 단조증가를 보인 뒤 F(-1)<0, F(0)>0으로 유일한 실근 구간 (-1,0)을 찾는다.",
    "decisiveStep": "유일한 실근이 (-1,0)에 있으므로 (-2,m)이 이를 포함할 최소 정수 m=0을 결정한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "사잇값 정리",
      "l4": "방정식의 실근의 존재성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "단조증가 확인과 사잇값 정리를 결합해 실근 구간을 특정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q09",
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_PRODUCT_CONTINUITY_CHECK",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "곱함수의 연속 판정"
    ],
    "content": "두 함수 $f(x)=\\begin{cases}2x&(x\\lt1) \\\\ 3&(1\\le x\\le3) \\\\ x+1&(x\\gt3)\\end{cases}$, $g(x)=\\begin{cases}x+2&(x\\lt1\\text{ 또는 }x\\gt3) \\\\ x^2-x&(1\\le x\\le3)\\end{cases}$에 대하여 함수 $f(x)g(x)$의 불연속인 점의 개수를 구하면? [4.3점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$x \\ne 1, 3$인 구간에서는 두 함수가 각각 다항식이므로 곱 $f(x)g(x)$도 연속이다. 경계점 $x=1$과 $x=3$에서 좌극한, 우극한, 함숫값을 조사한다.\n\n\n(1) $x=1$일 때: $$\\begin{aligned} \\\\ lim_{x\\to1-}f(x)g(x) &= (2 \\times 1)(1 + 2) = 6 \\\\ \\\\ lim_{x\\to1+}f(x)g(x) &= f(1)g(1) = 3 \\times (1^2 - 1) = 0 \\end{aligned}$$ 좌극한과 우극한이 다르므로 $x=1$에서 불연속이다.\n\n\n(2) $x=3$일 때: $$\\begin{aligned} \\\\ lim_{x\\to3-}f(x)g(x) &= f(3)g(3) = 3 \\times (3^2 - 3) = 18 \\\\ \\\\ lim_{x\\to3+}f(x)g(x) &= (3 + 1)(3 + 2) = 20 \\end{aligned}$$ 좌극한과 우극한이 다르므로 $x=3$에서 불연속이다.\n\n\n따라서 불연속인 점의 개수는 $2$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계점 x=1, x=3 두 곳에서 좌극한과 우극한을 각각 대입해 불연속 여부를 판정하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 구간별 함수의 경계점 x=1, x=3에서 곱 f(x)g(x)의 좌극한과 우극한을 직접 비교한다.",
    "decisiveStep": "x=1에서 6!=0, x=3에서 18!=20임을 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "곱함수의 연속 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
      "why": "두 구간별 함수의 곱의 경계점 연속성 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q10",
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
    "conceptClusterKey": "CC_MVT_RANGE_COUNT",
    "category": "도함수의 활용 > 평균값 정리",
    "tags": [
      "미분",
      "도함수의 활용",
      "평균값 정리",
      "평균변화율의 치역"
    ],
    "content": "함수 $f(x)=x^3-2x^2-5x$와 닫힌구간 $[1,4]$에 속하는 임의의 두 실수 $x_1, x_2,(x_1\\lt x_2)$에 대하여 $\\dfrac{f(x_2)-f(x_1)}{x_2-x_1}=k$를 만족시키는 모든 정수 $k$의 개수를 구하면? [4.5점]",
    "choices": [
      "$30$",
      "$31$",
      "$33$",
      "$32$",
      "$34$"
    ],
    "answer": "④",
    "solution": "평균값 정리에 의하여 $\\dfrac{f(x_2)-f(x_1)}{x_2-x_1} = f'(c)$를 만족하는 $c \\in (x_1, x_2) \\subset (1, 4)$가 존재한다. $f'(x) = 3x^2 - 4x - 5 = 3\\left(x-\\dfrac{2}{3}\\right)^2 - \\dfrac{19}{3}$이므로 구간 $[1, 4]$에서 $f'(x)$는 연속이고 순증가한다. $$f'(1) = 3 - 4 - 5 = -6, \\quad f'(4) = 48 - 16 - 5 = 27$$ 이므로 $-6 \\lt f'(c) \\lt 27$, 즉 $-6 \\lt k \\lt 27$이다.\n\n\n반대로, 충분히 작은 양수 $\\varepsilon$에 대하여 $x_1 = t$, $x_2 = t + \\varepsilon$ ($1 \\le t \\le 4 - \\varepsilon$)로 잡으면 평균변화율 $S(t) = \\dfrac{f(t+\\varepsilon)-f(t)}{\\varepsilon}$은 $[1, 4-\\varepsilon]$에서 연속이며 $\\varepsilon \\to 0+$일 때 $S(1) \\to -6$, $S(4-\\varepsilon) \\to 27$이므로 사잇값 정리에 의해 $-5$부터 $26$까지의 모든 정수를 값으로 갖는다.\n\n\n따라서 구하는 정수 $k$의 개수는 $26 - (-5) + 1 = 32$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평균값 정리 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균값 정리로 열린구간 (-6,27)을 도출하고 경계값 제외(-5~26)를 정확히 판정해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "평균값 정리로 k=f'(c)의 범위 (-6, 27)을 구하고, 도함수의 단조성과 사잇값 정리로 내부 정수 개수를 센다.",
    "decisiveStep": "f'(1)=-6, f'(4)=27에서 -6 < k < 27인 정수 32개를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "평균값 정리",
      "l4": "평균변화율의 치역"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "평균값 정리로 평균변화율의 범위를 도함수의 치역으로 환원"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q11",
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PIECEWISE_DIFF_BOUNDARY",
    "category": "미분계수와 도함수 > 미분가능성과 연속성",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속성",
      "경계점 미분가능 조건"
    ],
    "content": "함수 $f(x)=x^3-3x^2+ax+8$에 대하여 함수 $g(x)=\\begin{cases}b-f(x)&(x\\lt2)\\\\ f(x)&(x\\ge2)\\end{cases}$가 실수 전체의 집합에서 미분가능할 때, $2a+3b$의 값은? (단, $a, b$는 상수이다.) [4.6점]",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "④",
    "solution": "$g(x)$가 $x=2$에서 미분가능하려면 먼저 좌미분계수와 우미분계수가 같아야 하므로 $$-f'(2) = f'(2) \\implies f'(2) = 0$$ 이다. $f'(x) = 3x^2 - 6x + a$이므로 $$f'(2) = 12 - 12 + a = 0 \\implies a = 0$$ 이다. 이때 $f(2) = 2^3 - 3 \\times 2^2 + 0 + 8 = 4$이다.\n\n\n또한 $x=2$에서 연속이어야 하므로 $$b - f(2) = f(2) \\implies b = 2f(2) = 8$$ 이다. 따라서 $2a + 3b = 2 \\times 0 + 3 \\times 8 = 24$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속성 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계점 x=2에서 미분계수 조건과 연속 조건을 차례로 연립해 두 미정계수를 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "경계점 x=2에서 좌·우미분계수 일치 조건 f'(2)=0과 연속 조건 b=2f(2)를 연립한다.",
    "decisiveStep": "-f'(2)=f'(2)에서 f'(2)=0을 얻어 a=0, b=8을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속성",
      "l4": "경계점 미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "구간별 함수의 경계점 연속 및 좌우미분계수 일치 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q12",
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_TANGENT_PERPENDICULAR_VIETA",
    "category": "도함수의 활용 > 접선의 방정식",
    "tags": [
      "미분",
      "도함수의 활용",
      "접선의 방정식",
      "곡선 밖의 점에서 그은 접선"
    ],
    "content": "원점 $(0,0)$에서 삼차함수 $f(x)=x^3-4x^2+3x$에 그은 접선 중 기울기가 음수인 직선을 $l_1$이라 하자. $l_1$과 수직이면서 곡선 $y=f(x)$에 접하는 두 직선을 $l_2$, $l_3$이라 하자. 두 직선 $l_2$, $l_3$과 곡선 $y=f(x)$의 접점의 $x$좌표를 각각 $a, b$라 할 때, $ab$의 값은? [4.8점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "⑤",
    "solution": "접점의 $x$좌표를 $t$라 하면 접선의 방정식은 $y = f'(t)(x-t) + f(t)$이다. 이 직선이 원점 $(0,0)$을 지나므로 $$f(t) = tf'(t)$$ 이다. $f'(x) = 3x^2 - 8x + 3$을 대입하면 $$t^3 - 4t^2 + 3t = t(3t^2 - 8t + 3) \\implies 2t^2(t - 2) = 0$$ 이므로 $t = 0$ 또는 $t = 2$이다. 각 접점에서의 기울기는 $f'(0) = 3$, $f'(2) = 12 - 16 + 3 = -1$이므로 기울기가 음수인 직선 $l_1$의 기울기는 $-1$이다.\n\n\n$l_1$과 수직인 직선 $l_2, l_3$의 기울기는 $1$이므로 접점의 $x$좌표 $a, b$는 방정식 $f'(x) = 1$의 두 실근이다. $$3x^2 - 8x + 3 = 1 \\implies 3x^2 - 8x + 2 = 0$$ 이차방정식의 근과 계수의 관계에 의하여 $ab = \\dfrac{2}{3}$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "외부 점 접선 구하기, 수직 조건(기울기 곱 -1), 이차방정식 근과 계수의 관계를 순차 결합한 문항이다.",
    "level": "중",
    "primaryMethod": "원점을 지나는 접선 조건 f(t)=tf'(t)로 l_1의 기울기 -1을 구한 뒤, f'(x)=1에 근과 계수의 관계를 적용한다.",
    "decisiveStep": "f'(2)=-1에서 수직 기울기 1을 얻고 3x^2-8x+2=0의 두 근의 곱을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "접선의 방정식",
      "l4": "곡선 밖의 점에서 그은 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "외부 점에서의 접선 기울기 결정 후 수직 접선의 접점 곱 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q13",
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_TANGENT_DISTANCE_LIMIT",
    "category": "도함수의 활용 > 접선의 방정식",
    "tags": [
      "미분",
      "도함수의 활용",
      "접선의 방정식",
      "기하량 극한과 평행 접선"
    ],
    "content": "그림과 같이 실수 $t,(0\\lt t\\lt\\dfrac{1}{3})$에 대하여 곡선 $y=x^2$ 위의 점 중에서 직선 $y=6tx-1$과의 거리가 최소인 점을 $P$라 하고, 직선 $OP$가 직선 $y=6tx-1$과 만나는 점을 $Q$라 할 때, $\\displaystyle\\lim_{t\\to\\frac{1}{3}-}\\dfrac{\\overline{PQ}}{\\frac{1}{3}-t}$의 값은? (단, $O$는 원점이다.) [4.9점]",
    "choices": [
      "$6\\sqrt{2}$",
      "$5\\sqrt{2}$",
      "$7\\sqrt{2}$",
      "$8\\sqrt{2}$",
      "$9\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "곡선 $y=x^2$ 위의 점 $P$에서 직선 $y=6tx-1$까지의 거리가 최소가 되려면 점 $P$에서의 접선의 기울기가 $6t$이어야 한다. $y' = 2x$이므로 $2x_P = 6t \\implies x_P = 3t$이고 $P(3t, 9t^2)$이다. 직선 $OP$의 방정식은 $y = 3tx$이므로 직선 $y = 6tx - 1$과 연립하면 $$3tx = 6tx - 1 \\implies x_Q = \\dfrac{1}{3t}, \\quad y_Q = 1$$ 즉, $Q\\left(\\dfrac{1}{3t}, 1\\right)$이다. $0 \\lt t \\lt \\dfrac{1}{3}$에서 $1 - 9t^2 \\gt 0$이므로 $$\\begin{aligned} \\overline{PQ} &= \\sqrt{\\left(\\dfrac{1}{3t} - 3t\\right)^2 + (1 - 9t^2)^2} \\\\ &= \\sqrt{\\dfrac{(1-9t^2)^2}{9t^2} + (1-9t^2)^2} \\\\ &= \\dfrac{(1-9t^2)\\sqrt{1+9t^2}}{3t} \\end{aligned}$$ 이다. $1 - 9t^2 = 3\\left(\\dfrac{1}{3} - t\\right)(1 + 3t)$이므로 $$\\lim_{t\\to\\frac{1}{3}-}\\dfrac{\\overline{PQ}}{\\frac{1}{3}-t} = \\lim_{t\\to\\frac{1}{3}-}\\dfrac{(1+3t)\\sqrt{1+9t^2}}{t} = \\dfrac{2\\sqrt{2}}{\\frac{1}{3}} = 6\\sqrt{2}$$ 이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 y=x^2 위 점 P와 직선 y=6tx-1 교점 Q의 거리 극한 도형이 필요하다.",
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
    "difficultyReason": "평행 접선의 접점 P와 직선 교점 Q를 t로 매개화하고 무리식 거리의 부정형 극한을 인수분해로 처리하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "포물선 y=x^2의 접선 기울기 2x=6t로 점 P(3t, 9t^2)와 교점 Q(1/(3t), 1)을 구해 거리 극한을 계산한다.",
    "decisiveStep": "1-9t^2=3(1/3-t)(1+3t)로 인수를 약분해 6sqrt(2)를 도출한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "접선의 방정식",
      "l4": "기하량 극한과 평행 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
      "why": "최소 거리 접점과 교점 좌표를 매개변수 t로 표현해 극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q14",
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
    "conceptClusterKey": "CC_PRODUCT_RULE_LIMIT_SYSTEM",
    "category": "미분계수와 도함수 > 미분법",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분법",
      "곱의 미분법과 극한 조건"
    ],
    "content": "두 다항함수 $f(x), g(x)$가 $\\displaystyle\\lim_{x\\to0}\\dfrac{f(x)+g(x)}{x}=5$, $\\displaystyle\\lim_{x\\to0}\\dfrac{f(x)+4}{xg(x)}=3$을 만족시킨다. 함수 $h(x)=f(x)g(x)$에 대하여 $h'(0)$의 값을 구하면? [5.0점]",
    "choices": [
      "$70$",
      "$72$",
      "$74$",
      "$78$",
      "$76$"
    ],
    "answer": "⑤",
    "solution": "두 극한에서 $x\\to0$일 때 분모가 $0$으로 수렴하고 극한값이 존재하므로 분자도 $0$으로 수렴해야 한다. 첫 번째 극한에서 $f(0) + g(0) = 0$이고, 두 번째 극한에서 $f(0) + 4 = 0$이므로 $$f(0) = -4, \\quad g(0) = 4$$ 이다.\n\n\n두 번째 극한을 미분계수의 정의로 정리하면 $$\\lim_{x\\to0}\\dfrac{f(x)-f(0)}{x} \\cdot \\dfrac{1}{g(x)} = \\dfrac{f'(0)}{g(0)} = 3 \\implies f'(0) = 3 \\times 4 = 12$$ 이다. 첫 번째 극한에서 $$\\lim_{x\\to0}\\dfrac{f(x)+g(x)-{f(0)+g(0)}}{x} = f'(0) + g'(0) = 5 \\implies g'(0) = 5 - 12 = -7$$ 이다. 따라서 곱의 미분법에 의하여 $$h'(0) = f'(0)g(0) + f(0)g'(0) = 12 \\times 4 + (-4) \\times (-7) = 48 + 28 = 76$$ 이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분법 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 개의 0/0 극한 조건에서 함숫값과 미분계수 4개를 연쇄적으로 구해 곱의 미분법에 대입하는 문항이다.",
    "level": "중",
    "primaryMethod": "0/0 꼴 극한에서 f(0)=-4, g(0)=4와 f'(0)=12, g'(0)=-7을 구한 뒤 곱의 미분법으로 h'(0)을 구한다.",
    "decisiveStep": "f'(0)/g(0)=3과 f'(0)+g'(0)=5를 연립해 도함수 값을 모두 결정한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분법",
      "l4": "곱의 미분법과 극한 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "극한 조건에서 함숫값과 미분계수를 추출한 뒤 곱의 미분법 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q15",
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
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_CUBIC_FACTOR_MULTIPLICITY",
    "category": "함수의 극한 > 미정계수의 결정",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "미정계수의 결정",
      "삼차함수의 인수와 극한"
    ],
    "content": "[단답형 1] 두 삼차함수 $f(x), g(x)$가 다음 조건을 만족시킨다.\n\n\n(가) $\\displaystyle\\lim_{x\\to2}\\dfrac{f(x)}{g(x)}$의 값은 존재하지 않는다. (나) $\\displaystyle\\lim_{x\\to-1}\\dfrac{f(x)}{g(x)}=0$ (다) $\\{x\\mid f(x)-g(x)=0\\}=\\{-1,2\\}$\n\n\n$g(0)=8$일 때, $g(-2)$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$-32$",
    "solution": "조건 (나)에서 $\\lim_{x\\to-1}\\dfrac{f(x)}{g(x)} = 0$이므로 $f(x)$는 $g(x)$보다 $(x+1)$을 인수로 더 많이 가져야 한다. 조건 (가)에서 $\\lim_{x\\to2}\\dfrac{f(x)}{g(x)}$의 값이 존재하지 않으므로 $g(x)$는 $f(x)$보다 $(x-2)$를 인수로 더 많이 가져야 한다. 두 함수 $f(x), g(x)$가 모두 삼차함수이므로 $$f(x) = A(x+1)^2(x-2), \\quad g(x) = B(x+1)(x-2)^2 \\quad (A \\ne 0, B \\ne 0)$$ 으로 둘 수 있다.\n\n\n조건 (다)에서 방정식 $f(x) - g(x) = 0$을 정리하면 $$f(x) - g(x) = (x+1)(x-2){A(x+1) - B(x-2)} = 0$$ 이고 실근이 $-1, 2$뿐이어야 하므로 일차식 $(A-B)x + (A+2B)$가 $-1, 2$ 이외의 새로운 근을 만들지 않아야 한다. 즉 $A = B$이다. $g(0) = B(1)(-2)^2 = 4B = 8$이므로 $B = 2$이고 $g(x) = 2(x+1)(x-2)^2$이다.\n\n\n따라서 $g(-2) = 2(-1)(-4)^2 = -32$이다.",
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
    "difficultyReason": "극한 존재·비존재 조건을 인수의 중복도 비교로 해석하고 집합 근 조건으로 최고차항 계수 일치를 이끌어내는 문항이다.",
    "level": "상",
    "primaryMethod": "두 극한 조건으로 f(x), g(x)의 (x+1), (x-2) 인수 차수를 결정하고 f-g=0의 근 조건으로 최고차항 계수 A=B를 도출한다.",
    "decisiveStep": "f(x)=A(x+1)^2(x-2), g(x)=B(x+1)(x-2)^2에서 A=B를 추론한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "미정계수의 결정",
      "l4": "삼차함수의 인수와 극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "유리식 극한 존재 여부로 다항함수의 인수 중복도를 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q16",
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_SHIFTED_PRODUCT_CONTINUITY",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "평행이동 곱함수의 연속"
    ],
    "content": "[단답형 2] 함수 $f(x)=\\begin{cases}x+3&(x\\le1) \\\\ \\dfrac{3}{4}x-\\dfrac{3}{4}&(x\\gt1)\\end{cases}$에 대하여 함수 $g(x)=f(x-a)\\bigl(f(x)-b\\bigr)$로 정의하자. 함수 $g(x)$가 모든 실수 $x$에서 연속이 되도록 하는 두 실수 $a, b$에 대하여 $10a+b$의 값을 구하시오. (단, $a\\ne0$) [5.0점]",
    "choices": [],
    "answer": "$43$",
    "solution": "$f(x)$는 $x=1$에서 함숫값과 좌극한이 $4$, 우극한이 $0$이므로 $x=1$에서 불연속이고, $f(y)=0$을 만족하는 유일한 실수는 $y=-3$이다. $a \\ne 0$이므로 $f(x-a)$의 불연속점 $x=a+1$과 $f(x)-b$의 불연속점 $x=1$은 서로 다르다.\n\n\n(1) $x=1$에서 $g(x)$가 연속이 되려면 불연속점 $x=1$에서 다른 인수 $f(x-a)$가 $0$이어야 하므로 $$f(1-a) = 0 \\implies 1-a = -3 \\implies a = 4$$\n\n\n(2) $x = a+1 = 5$에서 $g(x)$가 연속이 되려면 다른 인수 $f(x)-b$가 $0$이어야 하므로 $$f(5) - b = 0 \\implies b = f(5) = \\dfrac{3}{4} \\times 5 - \\dfrac{3}{4} = 3$$\n\n\n따라서 $10a + b = 10 \\times 4 + 3 = 43$이다.",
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
    "difficultyReason": "평행이동된 불연속 함수와 상수이동 함수의 곱이 전 구간 연속이 되는 영점 상쇄 구조를 분석하는 문항이다.",
    "level": "상",
    "primaryMethod": "불연속점 x=1과 x=a+1에서 각각 상대 인수가 0이 되도록 f(1-a)=0과 f(a+1)=b를 연립한다.",
    "decisiveStep": "f(y)=0의 유일한 해 y=-3에서 a=4를 먼저 구하고 b=f(5)=3을 결정한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "평행이동 곱함수의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "점프 불연속 인수의 영점 보완 조건을 이용한 미정계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q17",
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
    "conceptClusterKey": "CC_ABS_LIMIT_FACTOR_QUADRATIC",
    "category": "함수의 극한 > 미정계수의 결정",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "미정계수의 결정",
      "절댓값 극한과 이차부등식"
    ],
    "content": "[단답형 3] 최고차항의 계수가 $1$이고 다음 조건을 만족시키는 모든 삼차함수 $f(x)$에 대하여 $f(3)$의 최댓값을 구하시오. [5.0점]\n\n\n(가) $\\displaystyle\\lim_{x\\to0}\\dfrac{|f(x)-3|}{x}$의 값이 존재한다. (나) 모든 실수 $x$에 대하여 $xf(x)-3x\\ge-4x^2$이다.",
    "choices": [],
    "answer": "$66$",
    "solution": "조건 (가)에서 극한값이 존재하므로 $f(0) - 3 = 0$, 즉 $f(0) = 3$이다. $f(x) - 3 = x q(x)$($q(x)$는 최고차항의 계수가 $1$인 이차식)로 놓으면 $$\\lim_{x\\to0+}\\dfrac{|f(x)-3|}{x} = |q(0)|, \\quad \\lim_{x\\to0-}\\dfrac{|f(x)-3|}{x} = -|q(0)|$$ 이므로 좌극한과 우극한이 같으려면 $|q(0)| = -|q(0)|$, 즉 $q(0) = 0$이어야 한다. 따라서 $f(x) - 3$은 $x^2$을 인수로 가지므로 $f(x) = x^3 + ax^2 + 3$($a$는 상수)으로 둘 수 있다.\n\n\n조건 (나)에 대입하면 모든 실수 $x$에 대하여 $$x(x^3 + ax^2) \\ge -4x^2 \\implies x^2(x^2 + ax + 4) \\ge 0$$ 이 성립해야 한다. $x^2 \\ge 0$이므로 모든 실수 $x$에 대하여 $x^2 + ax + 4 \\ge 0$이어야 하며, 판별식 $D = a^2 - 16 \\le 0$에서 $-4 \\le a \\le 4$이다.\n\n\n따라서 $f(3) = 27 + 9a + 3 = 30 + 9a$이므로 $a = 4$일 때 최댓값은 $30 + 36 = 66$이다.",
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
    "difficultyReason": "절댓값 극한 존재로부터 x^2 인수를 추출하고 절대부등식 판별식으로 계수 범위를 제한하는 문항이다.",
    "level": "상",
    "primaryMethod": "절댓값 극한 존재 조건으로 f(x)=x^3+ax^2+3을 결정하고, 부등식 x^2(x^2+ax+4)>=0에 판별식을 적용한다.",
    "decisiveStep": "|x|/x 부호 반전 때문에 x^2 인수를 도출하고 a^2-16<=0에서 a<=4를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "미정계수의 결정",
      "l4": "절댓값 극한과 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "절댓값 극한 수렴 조건을 통한 다항식 인수 결정 및 부등식 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q18",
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
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_PIECEWISE_BRANCH_INTERSECTION",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "방정식 선택 연속함수와 직선의 교점"
    ],
    "content": "[서술형 1] 실수 전체의 집합에서 연속인 함수 $f(x)$가 모든 실수 $x$에 대하여 $\\bigl([f(x)]^2-x^4\\bigr)\\bigl(f(x)-x\\bigr)=0$을 만족시킨다. 이를 만족시키는 모든 함수 $f(x)$ 중에서 $\\left|f\\left(-\\dfrac{3}{2}\\right)\\right|+\\left|f\\left(-\\dfrac{1}{2}\\right)\\right|+\\left|f\\left(\\dfrac{1}{2}\\right)\\right|+\\left|f\\left(\\dfrac{3}{2}\\right)\\right|$의 최솟값을 가지는 함수 $f(x)$를 함수 $g(x)$라 하자. 함수 $y=g(x)$의 그래프와 직선 $y=k(x-1)+1$의 교점이 $2$개가 되도록 하는 실수 $k$의 최솟값을 구하는 과정을 서술하시오. [10.0점]",
    "choices": [],
    "answer": "$-2+2\\sqrt{2}$",
    "solution": "모든 실수 $x$에서 $f(x)$는 $x^2$, $-x^2$, $x$ 중 하나의 값을 가지며 연속이므로 세 곡선의 교점 $x = -1, 0, 1$에서만 다른 식으로 전환할 수 있다. $x = \\pm\\dfrac{3}{2}$에서는 $|x| = \\dfrac{3}{2} \\lt \\dfrac{9}{4} = x^2$이고, $x = \\pm\\dfrac{1}{2}$에서는 $x^2 = \\dfrac{1}{4} \\lt \\dfrac{1}{2} = |x|$이므로 절댓값의 합을 최소로 만드는 연속함수 $g(x)$는 $$g(x) = \\begin{cases} x & (x \\le -1) \\\\ -x^2 & (-1 \\lt x \\lt 0) \\\\ x^2 & (0 \\le x \\lt 1) \\\\ x & (x \\ge 1) \\end{cases}$$ 이다.\n\n\n직선 $y = k(x-1)+1$은 $k$의 값에 관계없이 항상 점 $(1, 1)$을 지나므로 $x=1$은 언제나 교점이다. (1) $k = 1$이면 직선 $y = x$가 되어 $x \\le -1$과 $x \\ge 1$에서 교점이 무수히 많다. (2) $k \\ne 1$이면 바깥 구간 $x \\le -1$ 또는 $x \\ge 1$에서 $x = k(x-1)+1$의 해는 $x = 1$뿐이다. (3) 구간 $0 \\le x \\lt 1$에서 $x^2 = k(x-1)+1 \\iff (x-1)(x+1-k)=0$이므로 $x = k-1$이 $(0, 1)$에 속할 조건은 $1 \\lt k \\lt 2$이다. (4) 구간 $-1 \\lt x \\lt 0$에서 $-x^2 = k(x-1)+1 \\iff p(x) = x^2 + kx - k + 1 = 0$이라 하자.\n\n\n* $k \\le 0$이면 $p'(x) = 2x + k \\le 0$이고 $p(0) = 1 - k \\gt 0$이므로 근이 없다.\n* $0 \\lt k \\lt 1$이면 축 $x = -\\dfrac{k}{2} \\in (-1, 0)$이고 $p(-1) = 2 - 2k \\gt 0$, $p(0) = 1 - k \\gt 0$이므로 판별식 $D = k^2 + 4k - 4$의 부호에 따라 근의 개수가 결정된다. $D = 0$인 양수는 $k_0 = -2 + 2\\sqrt{2}$이므로 $0 \\lt k \\lt k_0$일 때 $0$개, $k = k_0$일 때 $1$개(중근), $k_0 \\lt k \\lt 1$일 때 $2$개이다.\n* $k \\gt 1$이면 $p(0) = 1 - k \\lt 0$, $p(-1) = 2 - 2k \\lt 0$이고 양의 근은 $0$보다 크므로 $(-1, 0)$에 근이 없다.\n\n\n종합하면 전체 교점이 $2$개인 $k$의 범위는 $k = -2 + 2\\sqrt{2}$ 또는 $1 \\lt k \\lt 2$이므로 $k$의 최솟값은 $-2 + 2\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 연속 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 후보 곡선에서 연속성과 최솟값 조건으로 g(x)를 합성한 뒤 모든 k 범위에 대해 구간별 근의 개수를 완전 분류해야 하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "연속성과 절댓값 최소 조건으로 구간별 함수 g(x)를 확정한 뒤, 정점 (1,1)을 지나는 직선과의 구간별 교점 수를 판별식으로 분류한다.",
    "decisiveStep": "(-1,0)에서 x^2+kx-k+1=0의 판별식 k^2+4k-4=0에서 k=-2+2sqrt(2)를 찾는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "방정식 선택 연속함수와 직선의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "방정식으로 정의된 연속함수 가지 선택 후 직선과의 교점 개수 분석"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q19",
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
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_ABS_EXTREMA_NONDIFF_COUNT",
    "category": "미분계수와 도함수 > 미분가능성과 연속성",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속성",
      "절댓값 함수의 첨점과 극한 조건"
    ],
    "content": "[서술형 2] 함수 $f(x)=(x-2)(x+2)+|x+2|$와 실수 $k$에 대하여 함수 $g(x)=|f(x)+k|$이고 다음 조건을 만족시키는 실수 $a$의 개수를 $A(k)$, 실수 $b$의 개수를 $B(k)$라 하자. $A(k)\\times B(k)$이 최댓값 $m$을 가질 때, $k$값의 범위를 구하는 과정을 서술하시오. [10.0점]\n\n\n(가) $\\displaystyle\\lim_{h\\to0+}\\dfrac{g(a+h)\\times g(a-h)}{h^2}=l$ ($l$은 양의 실수) (나) $\\displaystyle\\lim_{h\\to0+}\\dfrac{g(b+h)-g(b)}{h}+\\lim_{h\\to0+}\\dfrac{g(b-h)-g(b)}{h}\\ne0$",
    "choices": [],
    "answer": "$k\\lt0$ 또는 $0\\lt k\\lt\\dfrac{9}{4}$",
    "solution": "$f(x)$를 $x = -2$를 기준으로 구간별로 나누어 정리하면 $$f(x) = \\begin{cases} (x+2)(x-3) & (x \\lt -2) \\\\ (x+2)(x-1) = x^2+x-2 & (x \\ge -2) \\end{cases}$$ 이다. $x \\lt -2$에서 $f(x) \\gt 0$이고 감소하며, $x \\ge -2$에서 꼭짓점 $\\left(-\\dfrac{1}{2}, -\\dfrac{9}{4}\\right)$을 갖는 아래로 볼록한 포물선이다. 또한 $x=-2$에서 좌미분계수는 $-5$, 우미분계수는 $-3$으로 서로 다르다.\n\n\n(1) 조건 (가)에서 $g(a) \\ne 0$이면 극한이 양의 무한대로 발산하므로 $g(a) = 0$, 즉 $f(a) = -k$이어야 한다. 이때 $y=f(x)$와 $y=-k$가 접하지 않고 단순 교차하면 좌우 $g(a\\pm h)$가 각각 $h$에 비례하므로 극한이 양의 실수 $l$이 되고, $x=-\\dfrac{1}{2}$에서 접하면 $h^2$에 비례하여 극한이 $0$이 되므로 제외된다. 따라서 $A(k)$는 접점을 제외한 $f(x)=-k$의 교점 수이다.\n\n\n(2) 조건 (나)의 식은 $g'+(b) - g'-(b) \\ne 0$과 같으므로 $B(k)$는 $g(x)$가 미분가능하지 않은(첨점인) 점의 개수이다. $x=-2$는 모든 $k$에 대해 첨점이고, 그 외에는 $f(x)+k=0$의 단순 영점에서 절댓값에 의해 첨점이 생긴다.\n\n\n$k$의 범위에 따라 $A(k), B(k)$를 구하면 다음과 같다.\n\n\n* $k \\lt 0$ ($-k \\gt 0$): 단순 교점 $2$개 $\\implies A(k)=2, B(k)=3 \\implies A(k)B(k)=6$\n* $k = 0$ ($-k = 0$): $x=-2$ 포함 교점 $2$개 ($x=-2, 1$) $\\implies A(k)=2, B(k)=2 \\implies A(k)B(k)=4$\n* $0 \\lt k \\lt \\dfrac{9}{4}$ ($-\\dfrac{9}{4} \\lt -k \\lt 0$): 오른쪽 포물선과의 단순 교점 $2$개 $\\implies A(k)=2, B(k)=3 \\implies A(k)B(k)=6$\n* $k = \\dfrac{9}{4}$: 접점 $1$개 $\\implies A(k)=0, B(k)=1 \\implies A(k)B(k)=0$\n* $k \\gt \\dfrac{9}{4}$: 교점 없음 $\\implies A(k)=0, B(k)=1 \\implies A(k)B(k)=0$\n\n\n따라서 $A(k) \\times B(k)$의 최댓값은 $m=6$이며, 그때의 $k$값의 범위는 $k \\lt 0$ 또는 $0 \\lt k \\lt \\dfrac{9}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속성 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 극한 조건의 기하적 의미를 파악하고 경계 k=0, k=9/4에서의 퇴화 현상까지 모두 구분해야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (가)를 단순 영점 개수, (나)를 좌우미분계수 불일치 점 개수로 해석하고 y=f(x)와 y=-k의 교점을 k의 범위별로 분류한다.",
    "decisiveStep": "k=0일 때 x=-2가 꺾이는 점과 겹쳐 B(0)=2로 줄어들고 k<0 또는 0<k<9/4에서 AB=6이 됨을 판별한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속성",
      "l4": "절댓값 함수의 첨점과 극한 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
      "why": "극한식 두 개를 단순 영점 및 첨점 개수로 번역하여 매개변수 k별 곱 최댓값 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_수학II_유사_Q20",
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
