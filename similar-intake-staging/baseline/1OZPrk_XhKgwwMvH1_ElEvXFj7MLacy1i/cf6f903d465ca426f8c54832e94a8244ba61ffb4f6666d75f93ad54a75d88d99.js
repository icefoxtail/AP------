/* 2024학년도 매산여고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "24_매산여고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "24_매산여고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "24_매산여고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/24_매산여고_2학기_중간_고2_수학II.js",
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
    "conceptClusterKey": "CC_LIMIT_DIRECT_SUBSTITUTION",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "다음 극한 $\\lim_{x\\to 2}\\dfrac{4x-2}{x+1}$의 값을 구하면?",
    "choices": [
      "$2$",
      "$1$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "분모가 $0$이 아니므로 $x=2$를 분자와 분모에 각각 대입하여 극한값을 구한다.\n\n\n$$\\begin{aligned} \\lim_{x\\to 2}\\frac{4x-2}{x+1} &= \\frac{4\\times 2 - 2}{2 + 1} \\\\ &= \\frac{6}{3} = 2 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 대입 한 번으로 극한값이 바로 구해지는 1단계 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$x\\to 2$일 때 분모 $x+1\\to 3\\ne 0$이므로 유리식 $\\frac{4x-2}{x+1}$에 $x=2$를 직접 대입해 극한값 $2$를 구한다.",
    "decisiveStep": "분모가 $0$이 아님을 확인하고 $\\frac{4(2)-2}{2+1}=2$를 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": null,
      "why": "부정형이 아닌 유리함수의 극한값을 직접 대입으로 계산하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q01",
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
    "conceptClusterKey": "CC_ONE_SIDED_LIMIT_EQUALITY",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "함수 $f(x)=\\begin{cases}x^2-3x+6&(x\\ge 2)\\\\ -2x+k&(x\\lt 2)\\\\ end{cases}$에서 극한값 $\\lim_{x\\to 2}f(x)$가 존재할 때, 상수 $k$의 값을 구하면?",
    "choices": [
      "$6$",
      "$8$",
      "$7$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$\\lim_{x\\to 2}f(x)$가 존재하려면 $x=2$에서의 우극한과 좌극한이 서로 같아야 한다.\n\n\n$$\\begin{aligned} \\lim_{x\\to 2+}f(x) &= \\lim_{x\\to 2+}(x^2-3x+6) = 4 - 6 + 6 = 4 \\\\ \\lim_{x\\to 2-}f(x) &= \\lim_{x\\to 2-}(-2x+k) = -4 + k \\\\ -4 + k &= 4 \\implies k = 8 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 구간의 식에 각각 $x=2$를 대입하여 일차방정식 $-4+k=4$를 풀면 된다.",
    "level": "하",
    "primaryMethod": "$x=2$에서의 우극한 $4$와 좌극한 $-4+k$를 각각 구해 같다고 놓아 $k=8$을 결정한다.",
    "decisiveStep": "우극한과 좌극한이 일치할 조건 $-4+k=4$를 세운다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "구간별 함수의 극한 존재 조건으로 좌극한과 우극한을 비교하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q02",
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
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_DERIVATIVE_DEFINITION_LIMIT",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "다항함수 $f(x)$에 대하여 $f(3)=6$, $f'(3)=5$일 때, $\\lim_{x\\to 3}\\dfrac{f(x)-2x}{x-3}$의 값을 구하면?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$f(3)=6$이므로 분자를 ${f(x)-f(3)} - 2(x-3)$으로 변형하여 미분계수의 정의를 적용한다.\n\n\n$$\\begin{aligned} \\lim_{x\\to 3}\\frac{f(x)-2x}{x-3} &= \\lim_{x\\to 3}\\frac{{f(x)-f(3)} - 2(x-3)}{x-3} \\\\ &= \\lim_{x\\to 3}\\frac{f(x)-f(3)}{x-3} - 2 \\\\ &= f'(3) - 2 = 5 - 2 = 3 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 $f(3)=6$을 대입해 식을 한 번 변형하면 미분계수 $f'(3)$이 바로 나타난다.",
    "level": "하",
    "primaryMethod": "분자 $f(x)-2x$를 $\\{f(x)-f(3)\\}-2(x-3)$으로 분리하여 미분계수 $f'(3)-2=3$을 구한다.",
    "decisiveStep": "$2\\times 3 = 6 = f(3)$임을 이용해 분자를 미분계수 꼴로 쪼갠다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "극한식을 변형해 미분계수의 정의로 환원하는 기본 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q03",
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PERIODIC_POLYNOMIAL_DERIVATIVE",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "미분법"
    ],
    "content": "다항함수 $f(x)$가 모든 실수 $x$에 대하여 $f(x+2)-f(x)=f(x)-f(x-2)$를 만족시키고 $f'(2)=4$일 때, $f'(-2)$의 값을 구하면?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$D(x) = f(x+2)-f(x)$라 두면 주어진 조건은 모든 실수 $x$에 대하여 $D(x)=D(x-2)$이므로 다항식 $D(x)$는 주기 $2$를 갖는다. 주기함수인 다항함수는 상수함수뿐이므로 $D(x)$는 상수이고, 따라서 $f(x)$의 차수는 $1$ 이하이다. 즉 $f(x)$는 일차 이하의 다항함수이므로 도함수 $f'(x)$는 상수함수이다.\n\n\n$$\\begin{aligned} f'(-2) = f'(2) = 4 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 주기성 논리만 파악하면 $f'(x)$가 상수임을 즉시 알 수 있다.",
    "level": "중",
    "primaryMethod": "차분 다항식 $D(x)=f(x+2)-f(x)$가 주기 $2$인 다항함수이므로 상수함수여야 함을 이용해 $f(x)$가 일차 이하임을 유도한다.",
    "decisiveStep": "다항함수이면서 주기성을 갖는 함수는 상수함수뿐이므로 $f'(x)$가 상수임을 파악해 $f'(-2)=f'(2)=4$를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
      "templateKey": "TPL_LOCAL_DERIVATIVE_CONSTRAINT_FUNCTION_DETERMINE",
      "why": "함수방정식 조건으로부터 다항함수의 차수와 도함수의 성질을 결정하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q04",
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
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_EXTERNAL_POINT_TANGENT",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "점 $(0,6)$에서 곡선 $y=x^3-2x+4$에 그은 접선의 $y$절편을 구하면?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$y=x^3-2x+4$에서 $y'=3x^2-2$이므로 접점을 $(t,, t^3-2t+4)$라 하면 접선의 방정식은 다음과 같다.\n\n\n$$\\begin{aligned} y &= (3t^2-2)(x-t) + t^3 - 2t + 4 \\end{aligned}$$\n\n\n이 직선이 점 $(0, 6)$을 지나므로 $x=0, y=6$을 대입하면\n\n\n$$\\begin{aligned} 6 &= -(3t^2-2)t + t^3 - 2t + 4 \\\\ 6 &= -2t^3 + 4 \\implies t^3 = -1 \\implies t = -1 \\end{aligned}$$\n\n\n접선이 점 $(0,6)$을 지나므로 구하는 $y$절편은 $-2(-1)^3+4 = 6$이다.\n\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 방정식 공식에 $(0,6)$을 대입하면 삼차방정식 $-2t^3+4=6$이 바로 풀린다.",
    "level": "하",
    "primaryMethod": "곡선 위의 접점 $(t, t^3-2t+4)$에서의 접선의 방정식에 $(0,6)$을 대입해 $t=-1$과 $y$절편 $6$을 구한다.",
    "decisiveStep": "점 $(0,6)$이 $y$축 위의 점이므로 조건식을 만족하는 접선의 $y$절편 자체가 $6$임을 확인한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "곡선 밖의 점에서 그은 접선의 방정식을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q05",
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
    "conceptClusterKey": "CC_MONOTONIC_CUBIC_DISCRIMINANT",
    "category": "도함수의 활용(2) > 증가·감소와 극값",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "증가·감소와 극값",
      "증감표"
    ],
    "content": "함수 $f(x)=x^3+ax^2+3ax+2$가 모든 실수 $x$에서 증가하도록 하는 모든 자연수 $a$의 개수를 구하면?",
    "choices": [
      "$9$",
      "$6$",
      "$7$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "삼차함수 $f(x)$가 모든 실수 $x$에서 증가하려면 모든 실수 $x$에 대하여 $f'(x) \\ge 0$이어야 한다.\n\n\n$$\\begin{aligned} f'(x) &= 3x^2 + 2ax + 3a \\ge 0 \\end{aligned}$$\n\n\n이차항의 계수가 양수이므로 이차방정식 $3x^2+2ax+3a=0$의 판별식 $D$가 $D \\le 0$이어야 한다.\n\n\n$$\\begin{aligned} \\frac{D}{4} &= a^2 - 9a \\le 0 \\\\ a(a-9) &\\le 0 \\implies 0 \\le a \\le 9 \\end{aligned}$$\n\n\n따라서 조건을 만족하는 자연수 $a$는 $1, 2, \\dots, 9$의 $9$개이다.\n\n\n그러므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증가·감소와 극값 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도함수의 판별식 $D\\le 0$을 적용하는 전형적인 단조성 조건 문항이다.",
    "level": "중",
    "primaryMethod": "도함수 $f'(x)=3x^2+2ax+3a\\ge 0$이 모든 실수에서 성립할 판별식 조건 $a^2-9a\\le 0$을 풀어 자연수 $a$의 개수를 센다.",
    "decisiveStep": "이차부등식 $a(a-9)\\le 0$의 해 $0\\le a\\le 9$에서 자연수가 $9$개임을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "증가·감소와 극값",
      "l4": "증감표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY",
      "templateKey": "TPL_MONOTONICITY_CONDITION",
      "why": "삼차함수가 실수 전체에서 증가하기 위한 미정계수 조건을 판별식으로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q06",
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
    "conceptClusterKey": "CC_CUBIC_LOCAL_EXTREMA_VALUES",
    "category": "도함수의 활용(2) > 증가·감소와 극값",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "증가·감소와 극값",
      "극대·극소"
    ],
    "content": "함수 $f(x)=x^3-6x^2+9x+2$의 극댓값과 극솟값을 각각 $M$, $m$이라 할 때, $3M+m$의 값을 구하면?",
    "choices": [
      "$16$",
      "$20$",
      "$18$",
      "$22$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$f(x)=x^3-6x^2+9x+2$의 도함수를 구하면\n\n\n$$\\begin{aligned} f'(x) &= 3x^2 - 12x + 9 \\\\ &= 3(x-1)(x-3)\\\\ end{aligned}$$\n\n\n$f'(x)$의 부호는 $x=1$에서 양에서 음으로, $x=3$에서 음에서 양으로 바뀌므로 $x=1$에서 극대, $x=3$에서 극소이다.\n\n\n$$\\begin{aligned} M &= f(1) = 1 - 6 + 9 + 2 = 6 \\\\ m &= f(3) = 27 - 54 + 27 + 2 = 2 \\\\ \\therefore; 3M + m &= 3\\times 6 + 2 = 20 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증가·감소와 극값 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도함수를 인수분해해 두 극값을 구하고 대입하면 되는 표준 중 난도 문항이다.",
    "level": "중",
    "primaryMethod": "$f'(x)=3(x-1)(x-3)=0$에서 극대점 $x=1$과 극소점 $x=3$을 찾고 함숫값 $M=6, m=2$를 계산해 $3M+m=20$을 구한다.",
    "decisiveStep": "$f'(x)$의 부호 변화로 $M=f(1)=6, m=f(3)=2$를 정확히 구분해 대입한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "증가·감소와 극값",
      "l4": "극대·극소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
      "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
      "why": "삼차함수의 극댓값과 극솟값을 구하여 선형결합 값을 계산하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q07",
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_SQUEEZE_THEOREM_INFINITY",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "함수 $f(x)$가 모든 양의 실수 $x$에 대하여 $4x+1\\lt f(x)\\lt 4x+7$을 만족시킬 때, 극한값 $\\lim_{x\\to\\infty}\\dfrac{f(x)}{x}$를 구하면?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$x > 0$이므로 부등식의 각 변을 $x$로 나누면 다음과 같다.\n\n\n$$\\begin{aligned} 4 + \\frac{1}{x} < \\frac{f(x)}{x} < 4 + \\frac{7}{x} \\end{aligned}$$\n\n\n$x \\to \\infty$일 때 $\\lim_{x\\to\\infty}\\left(4+\\frac{1}{x}\\right)=4$이고 $\\lim_{x\\to\\infty}\\left(4+\\frac{7}{x}\\right)=4$이므로, 함수의 극한의 대소 관계에 의하여\n\n\n$$\\begin{aligned} \\lim_{x\\to\\infty}\\frac{f(x)}{x} = 4 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수로 나누어 샌드위치 정리를 한 번 적용하면 바로 극한값 $4$를 얻는다.",
    "level": "하",
    "primaryMethod": "부등식 $4x+1<f(x)<4x+7$의 각 변을 $x>0$으로 나눈 뒤 $x\\to\\infty$에서의 샌드위치 정리를 적용한다.",
    "decisiveStep": "양 끝 식 $4+\\frac{1}{x}$과 $4+\\frac{7}{x}$의 극한이 모두 $4$로 수렴함을 보인다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "부등식과 극한의 대소 관계(샌드위치 정리)를 적용해 극한값을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q08",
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
    "conceptClusterKey": "CC_RATIO_LIMIT_TRANSFORMATION",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "두 함수 $f(x)$, $g(x)$가 $\\lim_{x\\to\\infty}g(x)=\\infty$, $\\lim_{x\\to\\infty}{f(x)-3g(x)}=4$를 만족시킬 때, 극한값 $\\lim_{x\\to\\infty}\\dfrac{2f(x)+g(x)}{-f(x)+6g(x)}$를 구하면?",
    "choices": [
      "$1$",
      "$\\frac{5}{3}$",
      "$2$",
      "$\\frac{7}{3}$",
      "$\\frac{8}{3}$"
    ],
    "answer": "④",
    "solution": "$h(x)=f(x)-3g(x)$라 두면 $\\lim_{x\\to\\infty}h(x)=4$이고 $f(x)=3g(x)+h(x)$이다. $\\lim_{x\\to\\infty}g(x)=\\infty$이므로 $\\lim_{x\\to\\infty}\\frac{h(x)}{g(x)}=0$이고, 따라서 $\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=3$이다.\n\n\n$$\\begin{aligned} \\lim_{x\\to\\infty}\\frac{2f(x)+g(x)}{-f(x)+6g(x)} &= \\lim_{x\\to\\infty}\\frac{2\\cdot\\frac{f(x)}{g(x)} + 1}{-\\frac{f(x)}{g(x)} + 6} \\\\ &= \\frac{2\\times 3 + 1}{-3 + 6} = \\frac{7}{3} \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f/g$의 극한을 유도한 뒤 분자·분모를 $g(x)$로 나누는 두 단계 치환이 필요하다.",
    "level": "중",
    "primaryMethod": "조건식으로부터 $\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=3$을 도출하고 분자·분모를 $g(x)$로 나누어 극한값 $\\frac{7}{3}$을 계산한다.",
    "decisiveStep": "$\\frac{f(x)-3g(x)}{g(x)}\\to 0$에서 $\\frac{f(x)}{g(x)}\\to 3$을 얻어 분수식에 대입한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "발산하는 함수 $g(x)$로 나누어 비율의 극한을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q09",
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
    "conceptClusterKey": "CC_RADICAL_INDETERMINATE_PARAM",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "등식 $\\lim_{x\\to 8}\\dfrac{a\\sqrt{x+1}+b}{x-8}=\\dfrac{1}{3}$을 만족시키는 상수 $a$, $b$에 대하여 $ab$의 값을 구하면?",
    "choices": [
      "$-6$",
      "$-8$",
      "$-9$",
      "$-10$",
      "$-12$"
    ],
    "answer": "⑤",
    "solution": "$x\\to 8$일 때 분모 $x-8\\to 0$이고 극한값이 유한하므로 분자도 $0$으로 수렴해야 한다.\n\n\n$$\\begin{aligned} a\\sqrt{8+1} + b &= 3a + b = 0 \\implies b = -3a \\end{aligned}$$\n\n\n$b=-3a$를 대입하고 분자를 유리화하여 약분한다.\n\n\n$$\\begin{aligned} \\lim_{x\\to 8}\\frac{a(\\sqrt{x+1}-3)}{x-8} &= \\lim_{x\\to 8}\\frac{a(x+1-9)}{(x-8)(\\sqrt{x+1}+3)} \\\\ &= \\lim_{x\\to 8}\\frac{a}{\\sqrt{x+1}+3} = \\frac{a}{6} = \\frac{1}{3} \\end{aligned}$$\n\n\n따라서 $a=2$, $b=-6$이므로 $ab = 2\\times(-6) = -12$이다.\n\n\n그러므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수렴 조건으로 문자를 줄이고 유리화 및 약분을 거치는 표준 중 난도 문항이다.",
    "level": "중",
    "primaryMethod": "$0/0$ 꼴 조건으로 $b=-3a$를 얻은 뒤 분자를 유리화하여 $\\frac{a}{6}=\\frac{1}{3}$에서 $a=2, b=-6$을 구한다.",
    "decisiveStep": "유리화 후 약분된 식 $\\frac{a}{\\sqrt{x+1}+3}$에 $x=8$을 대입해 $\\frac{a}{6}=\\frac{1}{3}$을 푼다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "무리식이 포함된 $0/0$ 극한의 미정계수를 유리화로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q10",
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_RATIONAL_GLOBAL_CONTINUITY",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "두 함수 $f(x)=x+2$, $g(x)=x^2-ax+3a$에 대하여 함수 $\\dfrac{f(x)}{g(x)}$가 모든 실수 $x$에서 연속일 때, 상수 $a$의 값의 범위를 구하면?",
    "choices": [
      "$0\\lt a\\lt 12$",
      "$a\\gt 0$",
      "$-12\\lt a\\lt 0$",
      "$0\\lt a\\lt 3$",
      "$a\\lt 0$"
    ],
    "answer": "①",
    "solution": "두 다항함수 $f(x), g(x)$는 모든 실수에서 연속이므로 유리함수 $\\frac{f(x)}{g(x)}$가 모든 실수 $x$에서 연속이려면 모든 실수 $x$에 대하여 $g(x) \\ne 0$이어야 한다. 즉 이차방정식 $x^2-ax+3a=0$이 실근을 갖지 않아야 하므로 판별식 $D < 0$이다.\n\n\n$$\\begin{aligned} D &= (-a)^2 - 4\\times 1\\times 3a < 0 \\\\ a^2 - 12a &= a(a-12) < 0 \\\\ \\therefore; 0 &< a < 12 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모가 항상 $0$이 아님을 판별식 부등식으로 연결하면 바로 풀린다.",
    "level": "중",
    "primaryMethod": "유리함수 $\\frac{f(x)}{g(x)}$의 분모 $g(x)=x^2-ax+3a$가 실근을 갖지 않을 조건 $D=a^2-12a<0$을 푼다.",
    "decisiveStep": "분모가 $0$이 되지 않을 조건을 판별식 $D<0$으로 변환해 $0<a<12$를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": null,
      "why": "유리함수의 전 실수 연속 조건을 이차식의 판별식으로 푸는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q11",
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
    "conceptClusterKey": "CC_CONTINUITY_ALGEBRA_TRUTH",
    "category": "함수의 연속 > 연속의 뜻",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속의 뜻",
      "구간에서의 연속"
    ],
    "content": "두 함수 $f(x)$, $g(x)$에 대하여 다음 보기 중 옳은 것을 모두 고르면?\n\n\nㄱ. $f(x)$와 $g(x)$가 연속함수이면 $f(x)+g(x)$도 연속함수이다. ㄴ. $f(x)$와 $f(x)+g(x)$가 연속함수이면 $g(x)$도 연속함수이다. ㄷ. $f(x)$와 $f(x)g(x)$가 연속함수이면 $g(x)$도 연속함수이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. 두 연속함수의 합 $f(x)+g(x)$는 연속함수이다. (참) ㄴ. $g(x) = {f(x)+g(x)} - f(x)$이므로 두 연속함수의 차로서 $g(x)$도 연속함수이다. (참) ㄷ. 모든 실수 $x$에서 $f(x)=0$이면 $f(x)$와 $f(x)g(x)$는 모두 상수함수 $0$으로 연속이지만, $g(x)$는 불연속함수일 수 있다. (거짓)\n\n\n따라서 옳은 것은 ㄱ, ㄴ이다. 그러므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속의 뜻 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속함수의 기본 연산 성질과 $0$으로 나눌 수 없는 반례를 정확히 구분해야 한다.",
    "level": "중",
    "primaryMethod": "연속함수의 합·차 성질로 ㄱ, ㄴ의 참을 보이고, $f(x)=0$인 반례로 ㄷ이 거짓임을 판별한다.",
    "decisiveStep": "ㄷ에서 $f(x)=0$일 때 나눗셈으로 $g(x)$의 연속성을 보장할 수 없음을 반례로 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속의 뜻",
      "l4": "구간에서의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": null,
      "why": "연속함수의 연산 성질 진위를 판별하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q12",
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PRODUCT_RULE_WITH_LIMIT_INFO",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "두 다항함수 $f(x)$, $g(x)$가 $\\lim_{x\\to 3}\\dfrac{f(x)-2}{x-3}=4$, $\\lim_{x\\to 3}\\dfrac{g(x)+1}{x-3}=3$을 만족시킬 때, 함수 $y=\\dfrac{1}{2}f(x){f(x)-2g(x)}$의 $x=3$에서 미분계수는?",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "분모가 $0$으로 수렴하므로 분자도 $0$이어야 하며 극한값은 미분계수이다. 따라서 $f(3)=2$, $f'(3)=4$, $g(3)=-1$, $g'(3)=3$이다. 곱의 미분법을 적용하여 $y'$을 구하고 $x=3$을 대입한다.\n\n\n$$\\begin{aligned} y' &= \\frac{1}{2}\\left[f'(x){f(x)-2g(x)} + f(x){f'(x)-2g'(x)}\\right] \\\\ y'(3) &= \\frac{1}{2}\\left[4\\times{2 - 2\\times(-1)} + 2\\times(4 - 2\\times 3)\\\\ right] \\\\ &= \\frac{1}{2}\\left[4\\times 4 + 2\\times(-2)\\\\ right] = \\frac{12}{2} = 6 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극한 정보 추출과 곱의 미분법 대입 두 단계를 거치는 중 난도 문항이다.",
    "level": "중",
    "primaryMethod": "두 극한식에서 $f(3)=2, f'(3)=4, g(3)=-1, g'(3)=3$을 추출한 뒤 곱의 미분법으로 $y'(3)=6$을 계산한다.",
    "decisiveStep": "곱의 미분법 전개식에 네 개의 함숫값과 미분계수를 대입해 $\\frac{1}{2}(16-4)=6$을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "극한 조건으로 미분계수 정보를 구한 뒤 곱의 미분법을 적용하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q13",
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
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_GRAPH_CONTINUITY_DIFFERENTIABILITY",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "그래프에서 판정"
    ],
    "content": "구간 $(-2, 5)$에서 정의된 함수 $y=f(x)$의 그래프가 다음 그림과 같을 때, 함수 $f(x)$에 대한 설명 중 옳지 않은 것은?",
    "choices": [
      "$f(x)$의 불연속점은 $2$개이다.",
      "$\\displaystyle\\lim_{x\\to 4}f(x)$의 값은 존재한다.",
      "$f(x)$의 미분가능하지 않은 점은 $4$개이다.",
      "$f'(x)=0$인 점은 $2$개이다.",
      "$f'(x)$의 값이 $0$이 아닌 상수가 되는 구간이 존재한다."
    ],
    "answer": "④",
    "solution": "정의역 $(-2, 5)$에서 그래프를 읽으면 $x=1$에서는 좌극한 $1$과 우극한 $0$이 다르고, $x=4$에서는 $\\lim_{x\\to 4}f(x)=1$이지만 함숫값 $f(4)=2$와 다르다.\n\n\n* ① 불연속점은 $x=1, x=4$의 $2$개이다. (참)\n* ② $\\lim_{x\\to 4}f(x)=1$로 극한값이 존재한다. (참)\n* ③ 미분가능하지 않은 점은 불연속점 $x=1, 4$와 꺾인 점 $x=2, 3$의 $4$개이다. (참)\n* ④ 구간 $(2, 3)$에서 그래프가 $y=2$로 수평이므로 이 구간의 모든 점에서 $f'(x)=0$이다. 따라서 $f'(x)=0$인 점은 무수히 많다. (거짓)\n* ⑤ 구간 $(1, 2)$에서 기울기가 $2$인 선분이므로 $f'(x)$가 $0$이 아닌 상수인 구간이 존재한다. (참)\n\n\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간 (-2, 5)에서 정의된 불연속·극한 포함 함수 y=f(x)의 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14",
        "legacyPlan": {
          "capability": "piecewise-polynomial-spike-v1",
          "graphPlan": {
            "family": "piecewise-polynomial",
            "pieces": [
              {
                "fromX": "-2",
                "toX": "1",
                "leftClosed": false,
                "rightClosed": true,
                "coefficients": [
                  "0",
                  "1"
                ]
              },
              {
                "fromX": "1",
                "toX": "2",
                "leftClosed": false,
                "rightClosed": true,
                "coefficients": [
                  "-2",
                  "2"
                ]
              },
              {
                "fromX": "2",
                "toX": "3",
                "leftClosed": false,
                "rightClosed": true,
                "coefficients": [
                  "2"
                ]
              },
              {
                "fromX": "3",
                "toX": "4",
                "leftClosed": false,
                "rightClosed": false,
                "coefficients": [
                  "5",
                  "-1"
                ]
              },
              {
                "fromX": "4",
                "toX": "5",
                "leftClosed": false,
                "rightClosed": false,
                "coefficients": [
                  "5",
                  "-1"
                ]
              }
            ],
            "breakpoints": [
              {
                "x": "1",
                "y": "1"
              },
              {
                "x": "2",
                "y": "2"
              },
              {
                "x": "3",
                "y": "2"
              },
              {
                "x": "4",
                "y": "2"
              }
            ],
            "sourceDomain": {
              "kind": "INTERVAL",
              "range": [
                "-2",
                "5"
              ],
              "states": [
                "OPEN",
                "OPEN"
              ]
            },
            "functionName": "f",
            "domain": [
              -2,
              5
            ],
            "viewport": [
              -2.5,
              5.5,
              -2.5,
              3
            ]
          },
          "caption": "열린구간 (-2,5)에서 x=1, 4에서 불연속이고 x=2, 3에서 꺾이며 (2,3)에서 상수인 함수 y=f(x)의 그래프",
          "sourceConditions": [
            "정의역 (-2, 5)",
            "x=1에서 도약 불연속",
            "x=4에서 제거 가능 불연속(f(4)=2)",
            "구간 (2,3)에서 상수함수 y=2"
          ],
          "newVisualInformation": [
            "구간별 선분의 기울기와 끝점의 열린/닫힌 상태"
          ]
        }
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·기하 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14",
        "legacyPlan": {
          "capability": "piecewise-polynomial-spike-v1",
          "graphPlan": {
            "family": "piecewise-polynomial",
            "pieces": [
              {
                "fromX": "-2",
                "toX": "1",
                "leftClosed": false,
                "rightClosed": true,
                "coefficients": [
                  "0",
                  "1"
                ]
              },
              {
                "fromX": "1",
                "toX": "2",
                "leftClosed": false,
                "rightClosed": true,
                "coefficients": [
                  "-2",
                  "2"
                ]
              },
              {
                "fromX": "2",
                "toX": "3",
                "leftClosed": false,
                "rightClosed": true,
                "coefficients": [
                  "2"
                ]
              },
              {
                "fromX": "3",
                "toX": "4",
                "leftClosed": false,
                "rightClosed": false,
                "coefficients": [
                  "5",
                  "-1"
                ]
              },
              {
                "fromX": "4",
                "toX": "5",
                "leftClosed": false,
                "rightClosed": false,
                "coefficients": [
                  "5",
                  "-1"
                ]
              }
            ],
            "breakpoints": [
              {
                "x": "1",
                "y": "1"
              },
              {
                "x": "2",
                "y": "2"
              },
              {
                "x": "3",
                "y": "2"
              },
              {
                "x": "4",
                "y": "2"
              }
            ],
            "sourceDomain": {
              "kind": "INTERVAL",
              "range": [
                "-2",
                "5"
              ],
              "states": [
                "OPEN",
                "OPEN"
              ]
            },
            "functionName": "f",
            "domain": [
              -2,
              5
            ],
            "viewport": [
              -2.5,
              5.5,
              -2.5,
              3
            ]
          },
          "caption": "열린구간 (-2,5)에서 x=1, 4에서 불연속이고 x=2, 3에서 꺾이며 (2,3)에서 상수인 함수 y=f(x)의 그래프",
          "sourceConditions": [
            "정의역 (-2, 5)",
            "x=1에서 도약 불연속",
            "x=4에서 제거 가능 불연속(f(4)=2)",
            "구간 (2,3)에서 상수함수 y=2"
          ],
          "newVisualInformation": [
            "구간별 선분의 기울기와 끝점의 열린/닫힌 상태"
          ]
        }
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극한, 연속, 미분가능, 도함수의 개념을 하나의 그래프에서 동시에 판별해야 한다.",
    "level": "상",
    "primaryMethod": "구간별 그래프에서 불연속점($x=1,4$), 첨점($x=2,3$), 상수 구간 $(2,3)$을 판독해 옳지 않은 선지 ④를 찾는다.",
    "decisiveStep": "상수함수 구간 $(2,3)$ 내의 모든 점에서 $f'(x)=0$이므로 $f'(x)=0$인 점이 $2$개가 아니라 무수히 많음을 파악한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "그래프에서 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
      "why": "그래프를 보고 불연속점과 미분불가능점, 도함수의 성질을 판정하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q14",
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
    "conceptClusterKey": "CC_MVT_ENDPOINT_DETERMINATION",
    "category": "도함수의 활용(1) > 평균값 정리 기초",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "평균값 정리 기초",
      "변화율"
    ],
    "content": "$a\\gt 0$인 실수 $a$와 함수 $f(x)=x^3-6x^2+5$에 대하여 닫힌구간 $[0,a]$에서 평균값 정리를 만족시키는 상수 $c$의 값이 $4$일 때, $f'(a)$의 값을 구하면?",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$30$",
      "$36$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=x^3-6x^2+5$에서 $f'(x)=3x^2-12x$이고 $f(0)=5$이다. 닫힌구간 $[0, a]$에서 평균값 정리를 만족시키는 $c=4$에 대하여\n\n\n$$\\begin{aligned} \\frac{f(a)-f(0)}{a-0} &= f'(4) = 3\\times 4^2 - 12\\times 4 = 0 \\\\ f(a) &= f(0)\\\\ implies a^3 - 6a^2 + 5 = 5 \\\\ a^2(a-6) &= 0 \\end{aligned}$$\n\n\n$a > 0$이므로 $a = 6$이고, 실제로 $4 \\in (0, 6)$이다. 따라서\n\n\n$$\\begin{aligned} f'(a) = f'(6) &= 3\\times 6^2 - 12\\times 6 = 108 - 72 = 36 \\end{aligned}$$\n\n\n그러므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평균값 정리 기초 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균값 정리의 역산으로 $a$를 구하고 다시 $f'(a)$를 계산하는 2단계 활용 문항이다.",
    "level": "상",
    "primaryMethod": "평균값 정리 식 $\\frac{f(a)-f(0)}{a}=f'(4)=0$으로부터 구간의 오른쪽 끝점 $a=6$을 구하고 $f'(6)=36$을 계산한다.",
    "decisiveStep": "$f'(4)=0$임을 확인해 $f(a)=f(0)$에서 $a=6$을 결정하고 $4\\in(0,6)$을 검증한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "평균값 정리 기초",
      "l4": "변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "평균값 정리를 만족하는 $c$가 주어졌을 때 구간 끝점과 미분계수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q15",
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
    "variationType": "CONTEXT",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_DIFFERENCE_DERIVATIVE_GRAPH",
    "category": "도함수의 활용(2) > 증가·감소와 극값",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "증가·감소와 극값",
      "증감표"
    ],
    "content": "삼차함수 $f(x)$의 도함수 $y=f'(x)$의 그래프와 이차함수 $g(x)$의 도함수 $y=g'(x)$의 그래프가 그림과 같다. 함수 $h(x)$를 $h(x)=f(x)-g(x)$라 할 때, 보기에서 옳은 것만을 있는 대로 고르면?\n\n\nㄱ. $f(0)\\gt f(3)$ ㄴ. 함수 $h(x)$는 $x=0$에서 극소이다. ㄷ. $h(3)\\lt h(4)$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "그래프에서 $y=f'(x)$는 $x=0, 3$에서 $x$축과 만나는 아래로 볼록한 포물선이고, $y=g'(x)$는 원점을 지나는 기울기가 양수인 직선이며 두 그래프는 $x=0, 4$에서 만난다.\n\n\n* ㄱ. $0 < x < 3$에서 $f'(x) < 0$이므로 $f(x)$는 이 구간에서 감소한다. 따라서 $f(0) > f(3)$이다. (참)\n* ㄴ. $h'(x) = f'(x)-g'(x)$에서 $x<0$이면 $f'(x)>g'(x)$이므로 $h'(x)>0$, $0<x<4$이면 $f'(x)<g'(x)$이므로 $h'(x)<0$이다. 즉 $h(x)$는 $x=0$에서 극대이다. (거짓)\n* ㄷ. $3 < x < 4$에서 $h'(x) < 0$이므로 $h(x)$는 이 구간에서 감소하여 $h(3) > h(4)$이다. (거짓)\n\n\n따라서 옳은 것은 ㄱ뿐이다. 그러므로 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼차함수 도함수 y=f'(x)와 이차함수 도함수 y=g'(x)의 교점 및 부호 변화 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16",
        "legacyPlan": {
          "capability": "piecewise-polynomial-spike-v1",
          "graphPlan": {
            "family": "piecewise-polynomial",
            "pieces": [
              {
                "coefficients": [
                  "0",
                  "-3",
                  "1"
                ]
              }
            ],
            "breakpoints": [],
            "sourceDomain": {
              "kind": "ALL_REALS"
            },
            "formula": "x^2-3x",
            "functionName": "f'",
            "referenceLines": [
              {
                "id": "g'",
                "slope": "1",
                "intercept": "0",
                "intersectionX": [
                  "0",
                  "4"
                ]
              }
            ],
            "requiredPoints": [
              {
                "id": "A",
                "x": 3,
                "y": 0
              }
            ],
            "domain": [
              -1,
              5
            ],
            "viewport": [
              -1.5,
              5,
              -3,
              6
            ]
          },
          "caption": "x=0, 3을 지나는 포물선 y=f'(x)와 원점을 지나고 x=0, 4에서 만나는 직선 y=g'(x)",
          "sourceConditions": [
            "포물선 y=f'(x)의 x절편 0, 3",
            "직선 y=g'(x)와 y=f'(x)의 교점 x=0, 4"
          ],
          "newVisualInformation": [
            "두 도함수 그래프의 상하 위치 관계"
          ]
        }
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·기하 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16",
        "legacyPlan": {
          "capability": "piecewise-polynomial-spike-v1",
          "graphPlan": {
            "family": "piecewise-polynomial",
            "pieces": [
              {
                "coefficients": [
                  "0",
                  "-3",
                  "1"
                ]
              }
            ],
            "breakpoints": [],
            "sourceDomain": {
              "kind": "ALL_REALS"
            },
            "formula": "x^2-3x",
            "functionName": "f'",
            "referenceLines": [
              {
                "id": "g'",
                "slope": "1",
                "intercept": "0",
                "intersectionX": [
                  "0",
                  "4"
                ]
              }
            ],
            "requiredPoints": [
              {
                "id": "A",
                "x": 3,
                "y": 0
              }
            ],
            "domain": [
              -1,
              5
            ],
            "viewport": [
              -1.5,
              5,
              -3,
              6
            ]
          },
          "caption": "x=0, 3을 지나는 포물선 y=f'(x)와 원점을 지나고 x=0, 4에서 만나는 직선 y=g'(x)",
          "sourceConditions": [
            "포물선 y=f'(x)의 x절편 0, 3",
            "직선 y=g'(x)와 y=f'(x)의 교점 x=0, 4"
          ],
          "newVisualInformation": [
            "두 도함수 그래프의 상하 위치 관계"
          ]
        }
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 도함수의 교점과 상하 관계를 차함수의 증감·극값으로 전환해 참·거짓을 판별하는 상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "차함수 도함수 $h'(x)=f'(x)-g'(x)$의 부호를 두 도함수 그래프의 상하 관계로 판독해 극대·감소 구간을 결정한다.",
    "decisiveStep": "$x=0$ 좌우에서 $f'(x)-g'(x)$의 부호가 양에서 음으로 바뀌므로 $h(x)$가 $x=0$에서 극대임을 판정한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "증가·감소와 극값",
      "l4": "증감표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_GRAPH_ANALYSIS",
      "templateKey": "TPL_DERIVATIVE_GRAPH_QUALITATIVE_ANALYSIS",
      "why": "두 도함수 그래프의 위치 관계를 통해 차함수의 극값과 증감을 해석하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q16",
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
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_MULTI_LIMIT_EVALUATION",
    "category": "함수의 극한 > 무한대에서의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "무한대에서의 극한",
      "다항·유리함수"
    ],
    "content": "다음 중 극한값을 바르게 구한 것을 모두 고르시오. (복수 정답)",
    "choices": [
      "$\\lim_{x\\to -\\infty}\\dfrac{3x-4}{|x|+2}=-3$",
      "$\\lim_{x\\to 1}\\dfrac{x^2+2x-3}{x^3-1}=4$",
      "$\\lim_{x\\to -3}\\dfrac{6}{x+3}\\left(\\dfrac{2}{x+1}-\\dfrac{1}{x+2}\\right)=3$",
      "$\\lim_{x\\to\\infty}\\dfrac{2x+1}{x^2-3x+1}=2$",
      "$\\lim_{x\\to\\infty}\\left(x-\\sqrt{x^2-6x+5}\\right)=3$"
    ],
    "answer": "①, ③, ⑤",
    "solution": "각 선지의 극한값을 계산하면 다음과 같다.\n\n\n$$\\begin{aligned} \\text{① } &\\lim_{x\\to -\\infty}\\frac{3x-4}{-x+2} = \\frac{3}{-1} = -3 \\quad(\\text{참}) \\\\ \\text{② } &\\lim_{x\\to 1}\\frac{(x-1)(x+3)}{(x-1)(x^2+x+1)} = \\frac{4}{3} \\ne 4 \\quad(\\text{거짓}) \\\\ \\text{③ } &\\lim_{x\\to -3}\\frac{6}{x+3}\\cdot\\frac{x+3}{(x+1)(x+2)} = \\frac{6}{(-2)(-1)} = 3 \\quad(\\text{참}) \\\\ \\text{④ } &\\lim_{x\\to\\infty}\\frac{2x+1}{x^2-3x+1} = 0 \\ne 2 \\quad(\\text{거짓}) \\\\ \\text{⑤ } &\\lim_{x\\to\\infty}\\frac{6x-5}{x+\\sqrt{x^2-6x+5}} = \\frac{6}{1+1} = 3 \\quad(\\text{참})\\\\ end{aligned}$$\n\n\n따라서 정답은 ①, ③, ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무한대에서의 극한 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 서로 다른 극한 계산을 모두 정확히 수행해야 정답 조합을 맞힐 수 있다.",
    "level": "상",
    "primaryMethod": "음의 무한대 절댓값 처리, 인수분해, 통분 후 약분, 최고차항 차수 비교, 무리식 유리화를 각 선지에 적용해 옳은 극한을 모두 찾는다.",
    "decisiveStep": "다섯 가지 서로 다른 부정형 극한 유형을 각각 오류 없이 끝까지 계산해 ①, ③, ⑤를 판별한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "무한대에서의 극한",
      "l4": "다항·유리함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "다양한 부정형 극한을 한꺼번에 계산하여 참·거짓을 판별하는 복수 정답 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q17",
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
    "conceptClusterKey": "CC_DERIVATIVE_LIMIT_LINEAR_COMB",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "곡선 $y=f(x)$ 위의 점 $(a,f(a))$에서의 접선과 $x$축의 양의 방향이 이루는 각의 크기가 $\\dfrac{\\pi}{3}$일 때, $\\lim_{h\\to 0}\\dfrac{2f(a)-3f(a+h)+f(a-3h)}{h}$의 값을 구하면?",
    "choices": [
      "$-7\\sqrt{3}$",
      "$-6\\sqrt{3}$",
      "$-5\\sqrt{3}$",
      "$5\\sqrt{3}$",
      "$6\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "접선의 기울기가 $f'(a)=\\tan\\frac{\\pi}{3}=\\sqrt{3}$이다. 분자를 $-3{f(a+h)-f(a)} + {f(a-3h)-f(a)}$로 변형하면\n\n\n$$\\begin{aligned} \\lim_{h\\to 0}\\frac{2f(a)-3f(a+h)+f(a-3h)}{h} &= -3\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h} - 3\\lim_{h\\to 0}\\frac{f(a-3h)-f(a)}{-3h} \\\\ &= -3f'(a) - 3f'(a) = -6f'(a) \\\\ &= -6\\sqrt{3} \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각비 기울기와 세 항의 차분 극한 변형을 함께 처리해야 한다.",
    "level": "상",
    "primaryMethod": "$f'(a)=\\tan\\frac{\\pi}{3}=\\sqrt{3}$을 구한 뒤 분자를 $f(a)$ 기준 차분으로 쪼개어 $-6f'(a)=-6\\sqrt{3}$을 계산한다.",
    "decisiveStep": "$2f(a)$를 $3f(a)-f(a)$로 나누어 두 미분계수 극한의 합 $-3f'(a)-3f'(a)$로 정리한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "접선의 각도 조건과 미분계수 정의의 선형결합 극한을 결합한 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q18",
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
    "conceptClusterKey": "CC_COMPOSITE_ONE_SIDED_LIMIT",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "두 함수 $f(x)=\\begin{cases}x^2&(x\\ge 2)\\\\ x&(-1\\le x\\lt 2)\\\\ -x&(x\\lt -1)\\\\ end{cases}$, $g(x)=\\begin{cases}-x^2+4x-3&(x\\gt 2)\\\\ -x+2&(-1\\lt x\\le 2)\\\\ -2&(x\\le -1)\\\\ end{cases}$일 때, $\\lim_{x\\to -2-}f(|x|)+\\lim_{x\\to -1+}f(g(x))+\\lim_{x\\to\\infty}g\\left(\\dfrac{2x-5}{x-2}\\right)$의 값을 구하면?",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "③",
    "solution": "각 합성함수의 극한에서 안쪽 식의 극한값과 접근 방향을 따져 해당 구간의 식을 적용한다.\n\n\n$$\\begin{aligned} \\text{(i) } x\\to -2- &\\implies |x| \\to 2+ \\implies \\lim_{x\\to -2-}f(|x|) = \\lim_{t\\to 2+}t^2 = 4 \\\\ \\text{(ii) } x\\to -1+ &\\implies g(x)=-x+2 \\to 3- \\implies \\lim_{x\\to -1+}f(g(x)) = \\lim_{t\\to 3-}t^2 = 9 \\\\ \\text{(iii) } x\\to\\infty &\\implies \\frac{2x-5}{x-2} = 2 - \\frac{1}{x-2} \\to 2- \\implies \\lim_{t\\to 2-}g(t) = -2+2 = 0 \\\\ \\therefore; 4 + 9 + 0 &= 13 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 개의 서로 다른 합성극한에서 속함수의 접근 방향을 모두 정확히 판단해야 한다.",
    "level": "상",
    "primaryMethod": "세 합성극한에서 안쪽 함수의 수렴 방향($2+$, $3-$, $2-$)을 각각 판별한 뒤 구간별 정의식을 대입해 $4+9+0=13$을 구한다.",
    "decisiveStep": "$x\\to\\infty$일 때 유리식 $2-\\frac{1}{x-2}$가 $2$보다 작은 쪽에서 $2$로 감($2-$)을 정확히 읽어 $g(2-)=0$을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "합성함수의 좌극한·우극한과 무한대 극한에서의 방향성을 결합한 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q19",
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
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_INTEGER_COEFF_CUBIC_OPT",
    "category": "도함수의 활용(2) > 증가·감소와 극값",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "증가·감소와 극값",
      "극대·극소"
    ],
    "content": "다음 조건을 만족시키는 모든 함수 $f(x)$에 대하여 $f(5)-f(2)$의 최댓값을 구하면?\n\n\n(가) 함수 $f(x)$는 최고차항의 계수가 $1$이고, 모든 항의 계수가 정수인 삼차함수이다. (나) 함수 $f(x)$는 열린구간 $(-3, 1)$에서 증가한다. (다) 함수 $f(x)$는 열린구간 $(1, 3)$에서 감소한다.",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "④",
    "solution": "$f(x)=x^3+Ax^2+Bx+C$ ($A, B, C$는 정수)라 두면 $(-3,1)$에서 증가하고 $(1,3)$에서 감소하므로 $x=1$에서 극대이고 $f'(1)=0$이다.\n\n\n$$\\begin{aligned} f'(x) &= 3x^2 + 2Ax + B \\\\ f'(1) &= 3 + 2A + B = 0 \\implies B = -3 - 2A \\end{aligned}$$\n\n\n$f'(x)=0$의 다른 근을 $r$이라 하면 $(1,3)$에서 $f'(x)\\le 0$이어야 하므로 $r \\ge 3$이다. 근과 계수의 관계에 의해\n\n\n$$\\begin{aligned} 1 \\cdot r &= \\frac{B}{3} = \\frac{-3-2A}{3} \\ge 3 \\\\ -3 - 2A &\\ge 9 \\implies A \\le -6 \\end{aligned}$$\n\n\n이제 $f(5)-f(2)$를 $A$로 나타내면\n\n\n$$\\begin{aligned} f(5) - f(2) &= (125 + 25A + 5B + C) - (8 + 4A + 2B + C) \\\\ &= 117 + 21A + 3B = 117 + 21A + 3(-3-2A) \\\\ &= 108 + 15A \\end{aligned}$$\n\n\n$A \\le -6$인 정수이므로 $A=-6$일 때 최댓값 $108 + 15(-6) = 18$을 갖는다. ($A=-6, B=9$일 때 $f'(x)=3(x-1)(x-3)$으로 조건 (나), (다)를 만족한다.)\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증가·감소와 극값 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극값 위치와 도함수의 근의 범위 부등식, 정수 조건을 모두 결합해 최적화해야 하는 상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "$x=1$ 극대 조건 $B=-3-2A$와 다른 극점 $r\\ge 3$ 조건에서 $A\\le -6$을 유도하고 $f(5)-f(2)=108+15A$의 최댓값 $18$을 구한다.",
    "decisiveStep": "근과 계수의 관계로 $r=\\frac{-3-2A}{3}\\ge 3$을 세워 정수 $A\\le -6$을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "증가·감소와 극값",
      "l4": "극대·극소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
      "templateKey": "TPL_LOCAL_DERIVATIVE_CONSTRAINT_FUNCTION_DETERMINE",
      "why": "증감 구간과 정수 계수 조건으로 삼차함수의 계수 범위를 한정해 최댓값을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q20",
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_FACTOR_LIMIT_AND_INFINITY",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "[주관식1 (서술형)] [6점] (부분점수 있음)\n\n\n두 함수 $f(x)=\\dfrac{x^2-4ax+3a^2}{x-a}$, $g(x)=\\dfrac{a}{bx+2}f(x)$가 $\\lim_{x\\to a}f(x)=-6$, $\\lim_{x\\to\\infty}g(x)=6$을 만족시키도록 하는 상수 $a$, $b$의 값을 구하는 풀이 과정을 자세히 서술하시오.",
    "choices": [],
    "answer": "$a=3$, $b=\\dfrac{1}{2}$",
    "solution": "$x\\ne a$에서 $f(x)$의 분자를 인수분해하여 약분하면\n\n\n$$\\begin{aligned} f(x) &= \\frac{(x-a)(x-3a)}{x-a} = x - 3a \\\\ \\lim_{x\\to a}f(x) &= a - 3a = -2a = -6 \\implies a = 3 \\end{aligned}$$\n\n\n따라서 $f(x)=x-9$ ($x\\ne 3$)이고, 이를 $g(x)$에 대입해 $x\\to\\infty$의 극한을 구하면\n\n\n$$\\begin{aligned} g(x) &= \\frac{3(x-9)}{bx+2} \\\\ \\lim_{x\\to\\infty}g(x) &= \\frac{3}{b} = 6 \\implies b = \\frac{1}{2} \\end{aligned}$$\n\n\n그러므로 $a=3$, $b=\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 극한과 무한대 극한 두 조건을 순차적으로 서술해 미정계수 둘을 구해야 한다.",
    "level": "상",
    "primaryMethod": "$f(x)$의 분자를 $(x-a)(x-3a)$로 인수분해해 $a=3$을 구한 뒤 $g(x)$의 무한대 극한 $\\frac{3}{b}=6$에서 $b=\\frac{1}{2}$을 구한다.",
    "decisiveStep": "$x-a$ 약분 후 $-2a=-6$으로 $a$를 먼저 확정하고 최고차항 비 $\\frac{3}{b}=6$을 푼다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "유리식의 약분 극한과 무한대 극한을 연쇄적으로 풀어 미정계수를 구하는 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q21",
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
    "conceptClusterKey": "CC_DERIVATIVE_LIMIT_POLY_DETERMINE",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "[주관식2 (서술형)] [7점] (부분점수 있음)\n\n\n함수 $f(x)=x^3+ax+b$가 $\\lim_{x\\to 1}\\dfrac{f(x+1)-5}{x^3-1}=4$를 만족할 때, $f(x)$를 구하고 $(2a+b)(a^2-b^2)$의 값을 구하는 풀이과정을 자세히 서술하시오. (단, $a$, $b$는 상수이다.)\n\n\n(1) 미분계수를 이용하여 함수 $f(x)$를 구하시오. [5점] (2) $(2a+b)(a^2-b^2)$의 값을 구하시오. [2점]",
    "choices": [],
    "answer": "$f(x)=x^3-3$, $27$",
    "solution": "(1) $x\\to 1$일 때 분모 $x^3-1\\to 0$이고 극한값이 존재하므로 분자도 $0$으로 수렴한다. 즉 $f(2)-5=0$에서 $f(2)=5$이다.\n\n\n$$\\begin{aligned} f(2) &= 8 + 2a + b = 5 \\implies 2a + b = -3 \\end{aligned}$$\n\n\n또한 분모 $x^3-1=(x-1)(x^2+x+1)$이므로 극한식을 미분계수 꼴로 변형하면\n\n\n$$\\begin{aligned} \\lim_{x\\to 1}\\frac{f(x+1)-f(2)}{(x+1)-2}\\cdot\\frac{1}{x^2+x+1} &= \\frac{f'(2)}{3} = 4 \\implies f'(2) = 12 \\end{aligned}$$\n\n\n$f'(x)=3x^2+a$이므로 $f'(2)=12+a=12$에서 $a=0$이고, $b=-3$이다. 따라서 $f(x)=x^3-3$이다.\n\n\n(2) $a=0$, $b=-3$을 대입하면\n\n\n$$\\begin{aligned} (2a+b)(a^2-b^2) &= (-3)\\\\ times(0 - 9) = 27 \\end{aligned}$$\n\n\n따라서 (1) $f(x)=x^3-3$, (2) $27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 분자와 세제곱차 분모를 미분계수 정의로 연결해 미정계수를 연립해야 한다.",
    "level": "상",
    "primaryMethod": "$0/0$ 조건에서 $f(2)=5$를 구하고 분모 $x^3-1$을 인수분해해 $\\frac{f'(2)}{3}=4$로부터 $a=0, b=-3$을 결정한다.",
    "decisiveStep": "$x^3-1=(x-1)(x^2+x+1)$ 인수를 분리해 미분계수 극한 $\\frac{f'(2)}{3}=4$를 도출한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_INFORMATION_SYSTEM",
      "why": "극한식에서 함숫값과 미분계수 정보를 동시에 추출해 다항함수를 결정하는 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q22",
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
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_PARALLEL_TANGENTS_PARALLELOGRAM",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접점 조건"
    ],
    "content": "[주관식3 (서술형)] [7점] (부분점수 있음)\n\n\n양수 $k$와 함수 $f(x)=x^3-2kx^2+3k^2x$에 대하여 곡선 $y=f(x)$ 위의 서로 다른 두 점 $A$, $B$에서의 접선 $l$, $m$의 기울기가 모두 $3k^2$이다. 두 점 $A$, $B$를 지나고 $y$축에 평행한 두 직선과 두 접선 $l$, $m$으로 둘러싸인 도형의 넓이가 $128$일 때, $k$의 값을 구하고 풀이과정을 자세히 서술하시오.",
    "choices": [],
    "answer": "$3$",
    "solution": "$f'(x)=3x^2-4kx+3k^2$이므로 접선의 기울기가 $3k^2$이 되는 접점의 $x$좌표는\n\n\n$$\\begin{aligned} 3x^2 - 4kx + 3k^2 &= 3k^2 \\implies x(3x-4k) = 0 \\implies x = 0 \\text{ 또는 } x = \\frac{4k}{3} \\end{aligned}$$\n\n\n점 $A(0, 0)$에서의 접선 $l$은 $y = 3k^2 x$이다. 점 $B$의 $y$좌표는\n\n\n$$\\begin{aligned} f\\left(\\frac{4k}{3}\\right) &= \\frac{64k^3}{27} - \\frac{32k^3}{9} + \\frac{12k^3}{3} = \\frac{64 - 96 + 108}{27}k^3 = \\frac{76k^3}{27} \\end{aligned}$$\n\n\n이므로 점 $B$에서의 접선 $m$은 다음과 같다.\n\n\n$$\\begin{aligned} y &= 3k^2\\left(x - \\frac{4k}{3}\\right) + \\frac{76k^3}{27} = 3k^2 x - \\frac{32k^3}{27} \\end{aligned}$$\n\n\n두 접선 $l, m$은 평행하고 세로 방향의 거리가 $\\frac{32k^3}{27}$이며, $y$축에 평행한 두 직선 사이의 가로 거리는 $\\frac{4k}{3}$이므로 둘러싸인 평행사변형의 넓이는\n\n\n$$\\begin{aligned} \\frac{4k}{3} \\times \\frac{32k^3}{27} &= \\frac{128k^4}{81} = 128 \\\\ k^4 &= 81 \\implies k = 3 \\quad(\\because k > 0)\\\\ end{aligned}$$\n\n\n따라서 구하는 $k$의 값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점 좌표, 두 접선 방정식, 평행사변형 넓이 공식을 연쇄적으로 연결해 사차방정식을 풀어야 한다.",
    "level": "상",
    "primaryMethod": "기울기가 $3k^2$인 두 접점 $x=0, \\frac{4k}{3}$에서 두 평행 접선의 $y$절편 차 $\\frac{32k^3}{27}$과 가로 폭 $\\frac{4k}{3}$을 곱해 평행사변형 넓이 방정식을 푼다.",
    "decisiveStep": "평행사변형 넓이 $\\frac{4k}{3}\\times\\frac{32k^3}{27}=\\frac{128k^4}{81}=128$에서 양수 $k=3$을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
      "why": "평행한 두 접선과 수직선이 이루는 평행사변형의 넓이 조건으로 미지수를 구하는 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_수학II_유사_Q23",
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
