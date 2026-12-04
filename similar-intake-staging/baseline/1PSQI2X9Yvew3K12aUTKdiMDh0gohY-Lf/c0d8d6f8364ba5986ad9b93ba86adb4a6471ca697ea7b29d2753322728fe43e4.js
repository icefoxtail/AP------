/* 2023학년도 강남여고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "23_강남여고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "23_강남여고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "23_강남여고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_강남여고_2학기_중간_고2_수학II.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "수학II",
  "curriculum": "2015",
  "questionCount": 25,
  "totalScore": 100.0,
  "generatedAt": "2026-11-21"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_FACTOR_CANCEL_LIMIT_BASIC",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "$\\displaystyle\\lim_{x \\to 2} \\dfrac{(x-2)(x+5)}{x-2}$의 값은?",
    "choices": [
      "$7$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$x\\ne 2$에서 공통인수 $x-2$를 약분하면\n\n\n$$\\begin{aligned} \\\\ lim_{x \\\\ to 2} \\\\ frac{(x-2)(x+5)}{x-2} &= \\\\ lim_{x \\\\ to 2} (x+5) = 2 + 5 = 7 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "이미 인수분해된 식에서 $x-2$만 약분하면 바로 극한값이 구해진다.",
    "level": "하",
    "primaryMethod": "$x\ne 2$에서 공통인수 $x-2$를 약분한 뒤 남은 일차식 $x+5$에 $x=2$를 대입해 $7$을 구한다.",
    "decisiveStep": "분모·분자의 $x-2$를 약분하고 $x=2$를 대입한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": null,
      "why": "인수 약분으로 $0/0$ 꼴 극한을 계산하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q01",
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
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_POLY_DERIVATIVE_EVAL",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "함수 $f(x)=3x^2-4x+1$에 대하여 $f'(2)$의 값은?",
    "choices": [
      "$6$",
      "$8$",
      "$7$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$f(x)=3x^2-4x+1$을 미분하면 $f'(x)=6x-4$이므로\n\n\n$$\\begin{aligned} f'(2) &= 6\\times 2 - 4 = 8 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "단순 다항식 미분과 대입으로 해결되는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "다항함수 $f(x)=3x^2-4x+1$을 미분해 $f'(x)=6x-4$를 구한 뒤 $x=2$를 대입한다.",
    "decisiveStep": "도함수 $f'(x)=6x-4$에 $x=2$를 대입해 $8$을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "이차함수의 도함수를 구해 미분계수를 계산하는 기초 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q02",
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
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_INFINITY_LEADING_RATIO",
    "category": "함수의 극한 > 무한대에서의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "무한대에서의 극한",
      "다항·유리함수"
    ],
    "content": "$\\displaystyle\\lim_{x \\to \\infty} \\dfrac{5x^3+3x+1}{6x^3+2x^2}$의 값은?",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{6}{5}$",
      "$2$"
    ],
    "answer": "③",
    "solution": "분자와 분모의 최고차항이 모두 $x^3$이므로 분자·분모를 $x^3$으로 나누면\n\n\n$$\\begin{aligned} \\\\ lim_{x \\\\ to \\\\ infty} \\\\ frac{5 + \\\\ frac{3}{x^2} + \\\\ frac{1}{x^3}}{6 + \\\\ frac{2}{x}} &= \\\\ frac{5}{6} \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무한대에서의 극한 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동차수 무한대 극한의 최고차항 계수비를 바로 읽으면 된다.",
    "level": "하",
    "primaryMethod": "분자·분모가 같은 $3$차식이므로 최고차항 계수의 비 $\\frac{5}{6}$로 극한값을 구한다.",
    "decisiveStep": "분자·분모를 $x^3$으로 나누어 최고차항 계수비 $\\frac{5}{6}$를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "무한대에서의 극한",
      "l4": "다항·유리함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "무한대 극한에서 분자·분모의 최고차항 계수비를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q03",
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
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_TANGENT_SLOPE_AT_POINT",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "곡선 $y=2x^2+x$ 위의 점 $(1, 3)$에서 접하는 접선의 기울기는?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$y=2x^2+x$를 미분하면 $y'=4x+1$이므로 점 $(1, 3)$에서의 접선의 기울기는\n\n\n$$\\begin{aligned} 4\\times 1 + 1 &= 5 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도함수를 구해 $x=1$을 대입하면 즉시 기울기가 구해진다.",
    "level": "하",
    "primaryMethod": "곡선 $y=2x^2+x$의 도함수 $y'=4x+1$에 접점의 $x$좌표 $1$을 대입한다.",
    "decisiveStep": "$x=1$에서의 미분계수 $4(1)+1=5$를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "곡선 위의 주어진 점에서의 접선 기울기를 구하는 기초 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q04",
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
    "conceptClusterKey": "CC_AVERAGE_RATE_OF_CHANGE",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "평균변화율·순간변화율"
    ],
    "content": "함수 $f(x)=3x^2+ax+2$에서 $x$의 값이 $-1$에서 $1$까지 변할 때, 평균변화율이 $4$이다. 이때 상수 $a$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$x$의 값이 $-1$에서 $1$까지 변할 때의 평균변화율은\n\n\n$$\\begin{aligned} \\\\ frac{f(1)-f(-1)}{1-(-1)} &= \\\\ frac{(5+a)-(5-a)}{2} = a = 4 \\end{aligned}$$\n\n\n따라서 $a=4$이다. 그러므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균변화율 정의식에 함숫값을 대입하면 $a$가 바로 구해진다.",
    "level": "하",
    "primaryMethod": "구간 $[-1,1]$에서의 평균변화율 공식 $\\frac{f(1)-f(-1)}{2}=a$를 $4$와 같게 놓는다.",
    "decisiveStep": "짝수차항과 상수항이 소거되어 $\\frac{2a}{2}=a=4$임을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "평균변화율·순간변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
      "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
      "why": "주어진 구간에서의 평균변화율로 미정계수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q05",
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
    "conceptClusterKey": "CC_LIMIT_LINEARITY",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "두 함수 $f(x)$, $g(x)$가 $\\lim_{x \\to 2} f(x)=3$, $\\lim_{x \\to 2} g(x)=4$를 만족시킬 때, 극한값 $\\lim_{x \\to 2} {3f(x)-2g(x)}$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "두 극한이 모두 수렴하므로 극한의 성질을 적용하면\n\n\n$$\\begin{aligned} \\\\ lim_{x \\\\ to 2} {3f(x)-2g(x)} &= 3\\lim_{x \\\\ to 2} f(x) - 2\\lim_{x \\\\ to 2} g(x) \\ &= 3\\times 3 - 2\\times 4 = 9 - 8 = 1 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수렴 극한의 선형 결합을 직접 계산하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "수렴하는 두 극한에 선형 연산 성질을 적용해 $3\\times 3 - 2\\times 4 = 1$을 계산한다.",
    "decisiveStep": "각 극한값 $3, 4$를 계수 $3, -2$와 곱해 뺀다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "극한의 기본 성질을 이용해 일차결합의 극한을 구하는 기초 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q06",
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
    "conceptClusterKey": "CC_SQUEEZE_QUADRATIC_BOUNDS",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "함수 $f(x)$가 모든 실수 $x$에 대하여\n\n\n$$-x^2+4x-7 \\le f(x) \\le x^2-4x+1$$\n\n\n을 만족시킬 때, 극한값 $\\lim_{x \\to 2} f(x)$의 값은?",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "②",
    "solution": "양 끝 식을 완전제곱식으로 정리하면 $-(x-2)^2-3 \\le f(x) \\le (x-2)^2-3$이다. $x\\to 2$일 때 양 끝 식이 모두 $-3$으로 수렴하므로 극한의 대소 관계에 의하여 $\\lim_{x\\to 2}f(x) = -3$이다.\n\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝 이차식의 극한이 같음을 확인해 샌드위치 정리를 적용하면 된다.",
    "level": "중",
    "primaryMethod": "부등식 양쪽 이차식의 $x\\to 2$ 극한이 모두 $-3$으로 같음을 확인해 샌드위치 정리를 적용한다.",
    "decisiveStep": "양 끝 이차식에 $x=2$를 대입한 극한값이 모두 $-3$으로 일치함을 보인다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "부등식으로 둘러싸인 함수의 극한값을 샌드위치 정리로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q07",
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
    "conceptClusterKey": "CC_H_SCALE_DERIVATIVE",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "미분가능한 함수 $f(x)$에 대하여 $\\lim_{h \\to 0} \\dfrac{f(2+5h)-f(2)}{h}=15$일 때, $f'(2)$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$u=5h$로 치환하면 $\\lim_{h\\to 0}\\frac{f(2+5h)-f(2)}{h} = 5\\lim_{u\\to 0}\\frac{f(2+u)-f(2)}{u} = 5f'(2)$이다. $5f'(2)=15$이므로 $f'(2)=3$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "증분 $5h$에 맞춰 계수 $5$를 빼내면 바로 답이 나온다.",
    "level": "중",
    "primaryMethod": "분모와 증분을 $5h$로 맞추어 $5f'(2)=15$로부터 $f'(2)=3$을 구한다.",
    "decisiveStep": "주어진 극한이 $f'(2)$가 아니라 $5f'(2)$임을 파악해 $5$로 나눈다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분계수 정의의 증분 배수를 맞추어 $f'(a)$를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q08",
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
    "conceptClusterKey": "CC_ONE_SIDED_CONTINUITY_SUM",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "함수 $f(x)$가 $x=2$에서 연속이고 $\\lim_{x \\to 2-} f(x)=a+4$, $\\lim_{x \\to 2+} f(x)=10-2a$일 때, $a+f(2)$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$x=2$에서 연속이므로 좌극한, 우극한, 함숫값 $f(2)$가 모두 같다.\n\n\n$$\\begin{aligned} a+4 &= 10-2a \\\\ implies 3a = 6 \\\\ implies a = 2 \\ f(2) &= a + 4 = 2 + 4 = 6 \\ \\\\ therefore; a + f(2) &= 2 + 6 = 8 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌우 극한 일차방정식을 풀어 $a$와 $f(2)$를 차례로 구하면 된다.",
    "level": "중",
    "primaryMethod": "좌극한 $a+4$와 우극한 $10-2a$가 같음을 이용해 $a=2$와 $f(2)=6$을 구해 합한다.",
    "decisiveStep": "연속 조건으로 $a=2$를 찾은 뒤 $f(2)=6$까지 더해 $8$을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "한 점에서의 연속 조건으로 미정계수와 함숫값의 합을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q09",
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
    "conceptClusterKey": "CC_RATIONAL_COMMON_FACTOR_PARAM",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "$\\displaystyle\\lim_{x \\to -2} \\dfrac{a}{x+2} \\left( \\dfrac{1}{3} - \\dfrac{1}{x+5} \\right) = 2$일 때, 상수 $a$의 값은?",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "괄호 안을 통분하면 $\\frac{1}{3}-\\frac{1}{x+5} = \\frac{x+2}{3(x+5)}$이므로 $x\\ne -2$에서 $x+2$를 약분하면\n\n\n$$\\begin{aligned} \\\\ lim_{x \\\\ to -2} \\\\ frac{a}{x+2}\\cdot\\frac{x+2}{3(x+5)} &= \\\\ lim_{x \\\\ to -2} \\\\ frac{a}{3(x+5)} = \\\\ frac{a}{9} = 2 \\ \\\\ therefore; a &= 18 \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "통분 후 약분하여 $x=-2$를 대입하면 일차방정식 $\\frac{a}{9}=2$가 된다.",
    "level": "중",
    "primaryMethod": "괄호 안 분수식을 통분하여 공통인수 $x+2$를 약분한 뒤 극한값 $\\frac{a}{9}=2$에서 $a=18$을 구한다.",
    "decisiveStep": "통분 결과 $\\frac{x+2}{3(x+5)}$에서 $x+2$를 약분하고 $x=-2$를 대입한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "분수식 통분과 약분을 통해 미정계수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q10",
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
    "conceptClusterKey": "CC_PRODUCT_RULE_EVAL",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "미분가능한 두 함수 $f(x)$, $g(x)$에 대하여 $g(x)=(x^2+4x)f(x)$이고 $f(1)=5$, $f'(1)=3$일 때, $g'(1)$의 값은?",
    "choices": [
      "$45$",
      "$41$",
      "$42$",
      "$43$",
      "$44$"
    ],
    "answer": "①",
    "solution": "곱의 미분법을 적용하면 $g'(x) = (2x+4)f(x) + (x^2+4x)f'(x)$이므로 $x=1$을 대입하면\n\n\n$$\\begin{aligned} g'(1) &= 6f(1) + 5f'(1) = 6\\times 5 + 5\\times 3 = 30 + 15 = 45 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱의 미분법을 한 번 적용해 주어진 값을 대입하면 된다.",
    "level": "중",
    "primaryMethod": "곱의 미분법으로 $g'(x)=(2x+4)f(x)+(x^2+4x)f'(x)$를 구하고 $x=1$을 대입한다.",
    "decisiveStep": "$x=1$에서 $6f(1)+5f'(1)=30+15=45$를 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "곱의 미분법을 이용해 미분계수를 계산하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q11",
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
    "conceptClusterKey": "CC_IVT_INTEGER_PARAM_COUNT",
    "category": "함수의 연속 > 연속함수의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속함수의 성질",
      "사잇값 정리"
    ],
    "content": "구간 $[1,3]$에서 연속인 함수 $f(x)$가 $f(1)=a$, $f(3)=a-9$를 만족한다. 이 조건을 만족하는 모든 연속함수 $f$에 대하여 방정식 $f(x)=3$이 열린구간 $(1,3)$에서 반드시 실근을 갖도록 하는 정수 $a$의 개수는?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "②",
    "solution": "사잇값 정리에 의해 열린구간 $(1,3)$에서 방정식 $f(x)=3$의 실근이 항상 존재하려면 양 끝값이 $3$의 서로 반대쪽에 있어야 한다. 즉 $a-9 < 3 < a$이므로\n\n\n$$\\begin{aligned} 3 < a < 12 \\end{aligned}$$\n\n\n따라서 정수 $a$는 $4, 5, 6, 7, 8, 9, 10, 11$의 $8$개이다. 그러므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속함수의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사잇값 정리의 부등식 $a-9<3<a$를 세워 정수를 세면 된다.",
    "level": "중",
    "primaryMethod": "사잇값 정리 조건 $f(3)<3<f(1)$, 즉 $a-9<3<a$를 풀어 정수 $a$의 개수를 센다.",
    "decisiveStep": "열린구간 실근 보장을 위해 등호를 제외한 $3<a<12$에서 정수 $8$개를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속함수의 성질",
      "l4": "사잇값 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "사잇값 정리를 이용해 열린구간 내 실근 존재 조건의 정수 개수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q12",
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
    "conceptClusterKey": "CC_INF_AND_FINITE_LIMIT_POLY",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "다항함수 $f(x)$가 다음 조건을 만족시킬 때, $a+f(2)$의 값은? (단, $a$는 상수이다.)\n\n\n(가) $\\lim_{x \\to \\infty} \\dfrac{f(x)-ax^2}{x+1} = 3$ (나) $\\lim_{x \\to -1} \\dfrac{f(x)}{x+1} = 3$",
    "choices": [
      "$6$",
      "$8$",
      "$9$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "(가)에서 $f(x)=ax^2+3x+c$ 꼴이어야 한다. (나)에서 분모 $x+1\\to 0$이므로 $f(-1)=a-3+c=0$이고 $f'(-1)=3$이다. $f'(x)=2ax+3$이므로 $f'(-1)=-2a+3=3 \\implies a=0$이고 $c=3$이다. 따라서 $f(x)=3x+3$이므로 $a+f(2) = 0 + 9 = 9$이다. 그러므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 극한 조건에서 차수와 계수, 인수정리를 결합해 다항식을 구해야 한다.",
    "level": "상",
    "primaryMethod": "무한대 극한으로 $f(x)=ax^2+3x+c$를 세우고 $x\\to -1$ 극한에서 $f(-1)=0, f'(-1)=3$을 연립해 $f(x)=3x+3$을 구한다.",
    "decisiveStep": "미분계수 $f'(-1)=-2a+3=3$에서 $a=0$임을 바로 구해 $f(2)=9$를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "무한대 극한과 유한점 극한으로 다항식을 결정하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q13",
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
    "conceptClusterKey": "CC_ABS_RATIONAL_CONTINUITY",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "두 함수 $f(x)=x^2-2x-3$, $g(x)=x-|2x|+3$에 대하여 함수\n\n\n$$h(x) = \\begin{cases} \\\\ dfrac{f(x)}{g(x)} & (x \\\\ ne -1, \\ x \\\\ ne 3) \\ a & (x = -1) \\ b & (x = 3) \\end{cases}$$\n\n\n가 실수 전체의 집합에서 연속일 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은?",
    "choices": [
      "$-\\dfrac{13}{3}$",
      "$-\\dfrac{14}{3}$",
      "$-5$",
      "$-\\dfrac{16}{3}$",
      "$-\\dfrac{17}{3}$"
    ],
    "answer": "④",
    "solution": "$f(x)=(x-3)(x+1)$이다. $x<0$일 때 $g(x)=x+2x+3=3(x+1)$이므로 $h(x)=\\frac{x-3}{3}$ ($x\\ne -1$)이고, 연속 조건에 의해 $a = \\frac{-1-3}{3} = -\\frac{4}{3}$이다. $x\\ge 0$일 때 $g(x)=x-2x+3=-(x-3)$이므로 $h(x)=-(x+1)$ ($x\\ne 3$)이고, 연속 조건에 의해 $b = -(3+1) = -4$이다. ($x=0$에서의 좌극한 $-1$, 우극한 $-1$, 함숫값 $h(0)=-1$로 연속이다.)\n\n\n$$\\begin{aligned} a + b &= -\\frac{4}{3} - 4 = -\\frac{16}{3} \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 구간 분기와 두 불연속점에서의 약분 극한을 각각 계산해야 한다.",
    "level": "상",
    "primaryMethod": "$x=0$을 경계로 절댓값 $|2x|$를 풀어 $x=-1$과 $x=3$에서의 극한값 $a=-\\frac{4}{3}$, $b=-4$를 각각 구한다.",
    "decisiveStep": "$x<0$과 $x\\ge 0$에서 서로 다른 약분 식을 구해 $a, b$를 얻고 $x=0$ 연속성까지 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "절댓값이 포함된 유리함수의 연속 조건으로 함숫값 $a, b$를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q14",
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
    "conceptClusterKey": "CC_FACTORED_PRODUCT_DERIV_LIMIT",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "다항함수 $f(x)$가 다음 조건을 만족시킬 때, $f'(2)$의 값은?\n\n\n(가) $\\lim_{x \\to 2} f(x) = 3$ (나) $\\lim_{h \\to 0} \\dfrac{f(2+3h)f\\left(2+\\frac{h}{3}\\right) - 3f(2+3h)}{h} = 5$",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$8$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "다항함수는 연속이므로 (가)에서 $f(2)=3$이다. (나)의 분자를 $f(2+3h)$로 묶으면\n\n\n$$\\begin{aligned} \\\\ lim_{h \\\\ to 0} f(2+3h)\\cdot\\frac{f\\left(2+\\frac{h}{3}\\right)-f(2)}{h} &= f(2)\\cdot\\frac{1}{3}f'(2) \\ &= 3\\cdot\\frac{1}{3}f'(2) = f'(2) = 5 \\end{aligned}$$\n\n\n따라서 $f'(2)=5$이다. 그러므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수로 묶는 변형과 증분 계수 $\\frac{1}{3}$ 처리를 정확히 결합해야 한다.",
    "level": "상",
    "primaryMethod": "$f(2)=3$을 이용해 분자를 $f(2+3h)\\{f(2+h/3)-f(2)\\}$로 묶어 $3\\cdot\\frac{1}{3}f'(2)=5$를 얻는다.",
    "decisiveStep": "공통인수 $f(2+3h)$를 묶어 내어 미분계수 극한을 분리한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "곱의 차를 공통인수로 묶어 미분계수의 정의로 환원하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q15",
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
    "conceptClusterKey": "CC_DISCRIMINANT_ROOT_COUNT_FUNC",
    "category": "함수의 연속 > 연속의 뜻",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속의 뜻",
      "한 점에서의 연속"
    ],
    "content": "이차방정식 $x^2-6ax+9a=0$의 서로 다른 실근의 개수를 $f(a)$라 할 때, 다음 보기 중 옳은 것만을 있는 대로 고른 것은? (단, $a$는 실수이다.)\n\n\n(가) $\\lim_{a \\to 1+} {f(a)+f(a-2)} = 4$ (나) 연속함수 $g(a)$에 대하여 함수 $f(a)g(a)$가 $a=1$에서 연속이면 $g(1)=1$이다. (다) 방정식 $f(a)-2a=0$의 서로 다른 실근의 개수는 $0$이다.",
    "choices": [
      "(가), (다)",
      "(가)",
      "(다)",
      "(나), (다)",
      "(가), (나), (다)"
    ],
    "answer": "①",
    "solution": "판별식 $\\frac{D}{4}=9a^2-9a=9a(a-1)$에서 $a<0$ 또는 $a>1$일 때 $f(a)=2$, $a=0, 1$일 때 $f(a)=1$, $0<a<1$일 때 $f(a)=0$이다.\n\n\n* (가) $a\\to 1+$이면 $a>1$이므로 $f(a)=2$, $a-2\\to -1+$이므로 $a-2<0$에서 $f(a-2)=2$이다. 합은 $4$이다. (참)\n* (나) $a=1$에서 $f(a)$의 좌극한 $0$, 우극한 $2$, 함숫값 $1$이 다르므로 $f(a)g(a)$가 연속이려면 $g(1)=0$이어야 한다. (거짓)\n* (다) $f(a)=2a$를 각 구간($a<0, a=0, 0<a<1, a=1, a>1$)에서 확인하면 해가 모두 구간 밖이거나 등식이 성립하지 않아 실근은 $0$개이다. (참)\n\n\n따라서 옳은 것은 (가), (다)이다. 그러므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속의 뜻 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 개수 함수를 스스로 구성하고 세 개의 복합 성질을 모두 검증해야 하는 상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "판별식 $9a(a-1)$의 부호로 구간별 실근 개수 함수 $f(a)$를 구한 뒤 극한, 곱의 연속, 방정식 해를 판별한다.",
    "decisiveStep": "(다)에서 $2=2a\\implies a=1$이 열린구간 $a>1$에 속하지 않아 실근이 없음을 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속의 뜻",
      "l4": "한 점에서의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
      "why": "이차방정식의 실근 개수 함수를 구해 극한·연속·방정식 성질을 판별하는 고난도 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q16",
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
    "conceptClusterKey": "CC_FUNCTIONAL_EQ_EXP_DERIV",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "함수 $f(x)$의 함숫값이 항상 양수이고 모든 실수 $x, y$에 대하여 $f(x+y)=5f(x)f(y)$가 성립한다. $f'(0)=6$일 때, $\\dfrac{f'(x)}{f(x)}$의 값은?",
    "choices": [
      "$15$",
      "$30$",
      "$20$",
      "$25$",
      "$35$"
    ],
    "answer": "②",
    "solution": "$x=y=0$을 대입하면 $f(0)=5{f(0)}^2$이고 $f(0)>0$이므로 $f(0)=\\frac{1}{5}$이다. 도함수의 정의에 의해\n\n\n$$\\begin{aligned} f'(x) &= \\\\ lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h} = \\\\ lim_{h\\to 0}\\frac{5f(x)f(h)-5f(x)f(0)}{h} \\ &= 5f(x)\\lim_{h\\to 0}\\frac{f(h)-f(0)}{h} = 5f(x)f'(0) = 30f(x) \\ \\\\ therefore; \\\\ frac{f'(x)}{f(x)} &= 30 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(0)$의 값을 구하고 도함수 정의식에 함수방정식을 대입해 극한을 변환해야 한다.",
    "level": "상",
    "primaryMethod": "$f(0)=\\frac{1}{5}$을 구한 뒤 도함수 정의에 $f(x+h)=5f(x)f(h)$를 대입해 $f'(x)=30f(x)$를 유도한다.",
    "decisiveStep": "$f(x)=5f(x)f(0)$임을 이용해 차분몫을 $5f(x)\\frac{f(h)-f(0)}{h}$로 묶는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "지수형 함수방정식에서 도함수 정의를 이용해 도함수와 원함수의 비를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q17",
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_POLY_DIVISION_LIMIT",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "두 다항함수 $f(x)$, $g(x)$가 다음 조건을 만족시킬 때, $f(1)$의 값은?\n\n\n(가) 다항식 $f(x)$를 $(x-1)^2$으로 나누었을 때의 몫은 $g(x)$이다. (나) 다항식 $g(x)$를 $(x-2)$로 나누었을 때의 나머지는 $5$이다. (다) $\\lim_{x \\to 2} \\dfrac{f(x)-g(x)}{x-2} = 4$",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "(가)에서 $f(x)=(x-1)^2g(x)+px+q$, (나)에서 $g(2)=5$이다. $f(x)-g(x) = x(x-2)g(x) + px+q$이므로 (다)의 극한이 유한하려면 $2p+q=0$이고,\n\n\n$$\\begin{aligned} \\\\ lim_{x\\to 2}\\frac{x(x-2)g(x)+p(x-2)}{x-2} &= 2g(2)+p = 10+p = 4 \\\\ implies p = -6,; q = 12 \\end{aligned}$$\n\n\n따라서 $f(1) = 0 + p + q = -6 + 12 = 6$이다. 그러므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식을 세우고 $(x-1)^2-1=x(x-2)$ 변형을 통해 나머지 계수를 연립해야 한다.",
    "level": "상",
    "primaryMethod": "$f(x)=(x-1)^2g(x)+px+q$로 두고 $f(x)-g(x)$를 $(x-2)$로 묶어 $2p+q=0$, $2g(2)+p=4$를 연립한다.",
    "decisiveStep": "$(x-1)^2-1 = x(x-2)$로 인수분해됨을 이용해 극한식에서 $(x-2)$를 약분한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "다항식의 나눗셈과 극한의 미정계수 결정을 결합한 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q18",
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
    "conceptClusterKey": "CC_SQUARE_HYPERBOLA_CROSS_LIMIT",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "좌표평면 위에 원점 $\\mathrm{O}$와 세 점 $\\mathrm{A}(4, 0)$, $\\mathrm{B}(4, 4)$, $\\mathrm{C}(0, 4)$가 있다. 양수 $a$에 대하여 유리함수 $y=\\dfrac{1}{x-a}+a$의 그래프가 정사각형 $\\mathrm{OABC}$의 둘레와 만나는 점의 개수를 $f(a)$라 하자. $\\lim_{a \\to 1+} f(a) + \\lim_{a \\to 5-} f(a)$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$7$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "곡선 $y=\\frac{1}{x-a}+a$는 직선 $y=x$에 대해 대칭이다. $x=0$을 대입하면 $y=s(a)=a-\\frac{1}{a}$, $x=4$를 대입하면 $y=t(a)=a+\\frac{1}{4-a}$이며, 대칭성에 의해 $y=0, 4$와의 교점도 각각 $x=s(a), t(a)$이다.\n\n\n* $a\\to 1+$일 때: $s(a)\\to 0+$이므로 $0<s(a)<4$이고 $t(1)=\\frac{4}{3}\\in(0,4)$이므로 네 변과 모두 만나 $f(a)=4$이다.\n* $a\\to 5-$일 때: $s(5)=\\frac{24}{5}>4$이므로 $s(a)$는 둘레 밖이고, $t(a)\\to 4-$ ($t'(a)>0$)이므로 $0<t(a)<4$가 되어 오른쪽·위쪽 두 변과 만나 $f(a)=2$이다.\n\n\n$$\\begin{aligned} \\\\ lim_{a\\to 1+}f(a) + \\\\ lim_{a\\to 5-}f(a) &= 4 + 2 = 6 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계값 $0, 4$ 부근에서 교점 좌표의 단조성과 방향성을 추적해 개수의 편측극한을 구해야 한다.",
    "level": "상",
    "primaryMethod": "유리함수와 정사각형 네 변의 교점 좌표 $s(a)=a-\\frac{1}{a}$, $t(a)=a+\\frac{1}{4-a}$가 구간 $(0,4)$에 들어오는지 $a\\to 1+$와 $a\\to 5-$에서 판정한다.",
    "decisiveStep": "$a\\to 1+$에서는 $s(a)\\to 0+$로 교점 $4$개, $a\\to 5-$에서는 $t(a)\\to 4-$로 교점 $2$개임을 증가성으로 판별한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "매개변수에 따른 도형 교점 개수 함수의 우극한과 좌극한을 구하는 고난도 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q19",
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
    "conceptClusterKey": "CC_PERP_LINE_DISTANCE_RATIO_INF",
    "category": "함수의 극한 > 무한대에서의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "무한대에서의 극한",
      "다항·유리함수"
    ],
    "content": "직선 $y=3x+6$ 위에 두 점 $\\mathrm{A}(-2, 0)$과 $\\mathrm{P}(t, 3t+6)$이 있다. 점 $\\mathrm{P}$를 지나고 직선 $y=3x+6$에 수직인 직선이 $y$축과 만나는 점을 $\\mathrm{Q}$라 할 때, $\\lim_{t \\to \\infty} \\dfrac{\\overline{\\mathrm{AP}}^2}{\\overline{\\mathrm{AQ}}^2}$의 값은?",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{7}{10}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{9}{5}$",
      "$\\dfrac{9}{10}$"
    ],
    "answer": "⑤",
    "solution": "직선 $y=3x+6$에 수직인 직선의 기울기는 $-\\frac{1}{3}$이므로 점 $\\mathrm{P}(t, 3t+6)$을 지나는 수직선은 $y-(3t+6)=-\\frac{1}{3}(x-t)$이다. $x=0$을 대입하면 $\\mathrm{Q}\\left(0, \\frac{10}{3}t+6\\right)$이므로\n\n\n$$\\begin{aligned} \\\\ overline{\\mathrm{AP}}^2 &= (t+2)^2 + (3t+6)^2 = 10(t+2)^2 \\ \\\\ overline{\\mathrm{AQ}}^2 &= 4 + \\\\ left(\\frac{10}{3}t+6\\right)^2 \\ \\\\ lim_{t\\to\\infty}\\frac{\\overline{\\mathrm{AP}}^2}{\\overline{\\mathrm{AQ}}^2} &= \\\\ frac{10}{\\left(\\frac{10}{3}\\right)^2} = \\\\ frac{10}{\\frac{100}{9}} = \\\\ frac{9}{10} \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무한대에서의 극한 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직선의 $y$절편과 두 선분 길이 제곱의 식을 세워 최고차항 계수비를 구해야 한다.",
    "level": "중",
    "primaryMethod": "수직선의 $y$절편 $\\mathrm{Q}(0, \\frac{10}{3}t+6)$을 구한 뒤 $\\overline{\\mathrm{AP}}^2$과 $\\overline{\\mathrm{AQ}}^2$의 최고차항 계수비 $\\frac{9}{10}$을 구한다.",
    "decisiveStep": "수직선의 $y$절편 일차계수 $\\frac{10}{3}$을 정확히 구해 최고차항 비 $\\frac{10}{(10/3)^2}=\\frac{9}{10}$을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "무한대에서의 극한",
      "l4": "다항·유리함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "도형에서 선분 길이 제곱을 매개변수 $t$로 표현하여 무한대 극한을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q20",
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
    "conceptClusterKey": "CC_ABS_DERIVATIVE_SIGN_PRODUCT",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "$k$가 양의 상수일 때, 함수 $f(x)=(x-9)(x+k)$에 대하여 집합 $A$가 다음과 같다. $2 \\in A$일 때, 집합 $A$의 모든 원소의 합은? (단, $a$는 실수)\n\n\n$$A = \\left{ a ;\\middle|; \\lim_{h \\to 0+} \\frac{|f(a+h)|-|f(a)|}{h} \\times \\lim_{h \\to 0-} \\frac{|f(a+h)|-|f(a)|}{h} \\le 0 \\right}$$",
    "choices": [
      "$6$",
      "$4$",
      "$5$",
      "$9$",
      "$11$"
    ],
    "answer": "①",
    "solution": "주어진 두 극한은 $|f(x)|$의 $x=a$에서의 우미분계수와 좌미분계수이다.\n\n\n* $f(a)\\ne 0$인 점에서는 $|f|$가 미분가능하므로 좌우 미분계수의 곱이 ${|f|'(a)}^2\\ge 0$이 되어 $f'(a)=0$일 때만 성립한다. 즉 $a=\\frac{9-k}{2}$이다.\n* $f(a)=0$인 두 단순근 $a=9, -k$에서는 좌우 미분계수의 부호가 반대이므로 곱이 음수가 되어 항상 $A$에 속한다. 따라서 $A = \\left{-k,; \\frac{9-k}{2},; 9\\right}$이고, $2\\in A$이며 $k>0$이므로 $\\frac{9-k}{2}=2 \\implies k=5$이다. 그러므로 $A = {-5, 2, 9}$이고 모든 원소의 합은 $-5 + 2 + 9 = 6$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미분가능점의 극값 조건과 미분불가능점의 부호 반전 조건을 모두 집합 $A$로 분류해야 한다.",
    "level": "상",
    "primaryMethod": "$|f(x)|$의 좌우 미분계수 곱이 $0$ 이하인 집합 $A$가 두 단순근 $9, -k$와 극점 $\\frac{9-k}{2}$로 이루어짐을 파악해 $k=5$를 구한다.",
    "decisiveStep": "$2\\in A$이고 $k>0$이므로 $-k<0$이 $2$일 수 없어 $\\frac{9-k}{2}=2$임을 확정한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
      "why": "절댓값 이차함수의 좌우 미분계수 곱 조건을 만족하는 집합의 원소를 구하는 고난도 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q21",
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
    "conceptClusterKey": "CC_QUADRATIC_COEFF_FROM_DERIV",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "[서술형 1] 함수 $f(x)=ax^2+bx+3$에서 $f(1)=9$, $f'(-1)=0$일 때, 상수 $a, b$에 대하여 $3a+b$의 값을 구하여라.",
    "choices": [],
    "answer": "10",
    "solution": "$f(1)=a+b+3=9$에서 $a+b=6$이고, $f'(x)=2ax+b$에서 $f'(-1)=-2a+b=0 \\implies b=2a$이다. 두 식을 연립하면 $3a=6 \\implies a=2$, $b=4$이므로 $3a+b = 3\\times 2 + 4 = 10$이다.",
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
    "difficultyReason": "미분 후 일차 연립방정식을 풀면 바로 답이 구해진다.",
    "level": "하",
    "primaryMethod": "$f(1)=9$와 $f'(-1)=0$을 연립해 $a=2, b=4$를 구한 뒤 $3a+b=10$을 계산한다.",
    "decisiveStep": "연립방정식 $a+b=6$, $b=2a$에서 $a=2, b=4$를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "함숫값과 미분계수 조건을 연립해 이차함수의 계수를 구하는 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q22",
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
    "conceptClusterKey": "CC_CONTINUOUS_FACTOR_EQ",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "[서술형 2] 모든 실수 $x$에서 연속인 함수 $f(x)$가\n\n\n$$(x+3)f(x)=ax^2-bx, \\quad f(-3)=3$$\n\n\n일 때, 상수 $a, b$에 대하여 $a+b$의 값을 구하여라.",
    "choices": [],
    "answer": "2",
    "solution": "등식에 $x=-3$을 대입하면 $0 = 9a+3b \\implies b=-3a$이다. 따라서 $(x+3)f(x)=ax^2+3ax=ax(x+3)$이고, $x\\ne -3$에서 $f(x)=ax$이다. $f(x)$가 $x=-3$에서 연속이므로 $f(-3)=\\lim_{x\\to -3}ax=-3a=3 \\implies a=-1$, $b=3$이다. 따라서 $a+b = -1+3 = 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 대입, 약분, 극한 일치의 세 단계를 순서대로 밟으면 된다.",
    "level": "중",
    "primaryMethod": "$x=-3$ 대입으로 $b=-3a$를 얻고 $x+3$을 약분한 뒤 연속 조건 $\\lim_{x\\to -3}ax=3$으로 $a=-1, b=3$을 구한다.",
    "decisiveStep": "약분 후 극한값 $-3a$를 함숫값 $f(-3)=3$과 같게 놓는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": null,
      "why": "인수 소거와 연속 조건을 결합해 미정계수를 구하는 FAMILY_ACTIVE 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q23",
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
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_ORIGIN_DERIV_AND_RATIO_LIMIT",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "[서술형 3] 다항함수 $f(x), g(x)$에 대하여 $\\lim_{x \\to 0} \\dfrac{f(x)}{x}=6$, $\\lim_{x \\to 0} \\dfrac{g(x)}{x}=3$일 때, $f(0)=A$, $f'(0)=B$, $\\lim_{x \\to 0} \\dfrac{g(x)}{f(x)}=C$라 한다. $A+B+C$의 값을 구하여라.",
    "choices": [],
    "answer": "$\\dfrac{13}{2}$",
    "solution": "$\\lim_{x\\to 0}\\frac{f(x)}{x}=6$이 수렴하고 분모가 $0$이므로 $f(0)=0=A$이다. 따라서 $f'(0)=\\lim_{x\\to 0}\\frac{f(x)-f(0)}{x-0}=\\lim_{x\\to 0}\\frac{f(x)}{x}=6=B$이다. 또한 $C=\\lim_{x\\to 0}\\frac{g(x)/x}{f(x)/x}=\\frac{3}{6}=\\frac{1}{2}$이므로 $A+B+C = 0 + 6 + \\frac{1}{2} = \\frac{13}{2}$이다.",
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
    "difficultyReason": "세 값을 미분계수 정의와 극한의 몫 법칙으로 각각 구해 더하면 된다.",
    "level": "중",
    "primaryMethod": "극한 수렴 조건에서 $f(0)=0, f'(0)=6$을 구하고 분자·분모를 $x$로 나누어 $C=\\frac{1}{2}$을 계산한다.",
    "decisiveStep": "$\\frac{g(x)}{f(x)}=\\frac{g(x)/x}{f(x)/x}$로 변형해 $C=\\frac{3}{6}=\\frac{1}{2}$을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "원점에서의 미분계수 극한과 두 함수의 비의 극한을 구하는 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q24",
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
    "id": 25,
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_PRODUCT_TANGENT_SLOPE",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "[서술형 4] 다항함수 $f(x)$에 대하여 곡선 $g(x)=(4x-1)f(x)$ 위의 점 $(1, 12)$에서의 접선의 기울기가 $10$일 때, 곡선 $y=f(x)$ 위의 점 $(1, a)$에서의 접선의 기울기는 $b$이다. $a^2+b^2$의 값을 구하여라.",
    "choices": [],
    "answer": "20",
    "solution": "$g(1)=(4-1)f(1)=3f(1)=12$이므로 $f(1)=4$, 즉 $a=4$이다. 곱의 미분법에 의해 $g'(x)=4f(x)+(4x-1)f'(x)$이므로 $g'(1)=4f(1)+3f'(1)=16+3f'(1)=10$에서 $f'(1)=-2$, 즉 $b=-2$이다. 따라서 $a^2+b^2 = 4^2+(-2)^2 = 16+4 = 20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 조건과 곱의 미분법 접선 기울기 조건을 연립해 $a, b$를 구해야 한다.",
    "level": "중",
    "primaryMethod": "$g(1)=12$에서 $a=f(1)=4$를 구하고 곱의 미분법으로 $g'(1)=10$에서 $b=f'(1)=-2$를 구해 $a^2+b^2=20$을 계산한다.",
    "decisiveStep": "$g'(1)=4f(1)+3f'(1)=10$에 $f(1)=4$를 대입해 $f'(1)=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "곱으로 정의된 함수의 접선 정보로부터 원함수의 함숫값과 접선 기울기를 역산하는 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_수학II_유사_Q25",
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
