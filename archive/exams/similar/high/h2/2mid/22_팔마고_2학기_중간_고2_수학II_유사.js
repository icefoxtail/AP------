/* 2022학년도 팔마고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "22_팔마고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "22_팔마고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "22_팔마고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/22_팔마고_2학기_중간_고2_수학II.js",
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
    "points": 3.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_POLY_DIRECT_SUBSTITUTION_7",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "$\\lim_{x \\to 2}(2x^2-3x+5)$의 값은? [3.3점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "다항함수는 실수 전체에서 연속이므로 $x=2$를 직접 대입하면 $$\\lim_{x \\to 2}(2x^2-3x+5) = 2(4) - 3(2) + 5 = 7$$ 이다. 정답은 ②이다.",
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
    "difficultyReason": "이차다항식에 x=2를 바로 대입해 극한값을 구하는 가장 기초적인 문항이다.",
    "primaryMethod": "다항식의 연속성을 이용해 x=2를 식에 직접 대입한다.",
    "decisiveStep": "2(4) - 3(2) + 5 = 7을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECT_SUBSTITUTION",
      "why": "이차다항식의 극한 직접 대입 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": "다항식",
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
    "templateKey": "TPL_LIMIT_DIRECT_SUBSTITUTION",
    "rpmPrimaryRecordId": "H2-M2-RPM-002"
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
    "variationType": "CONTEXT",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_CONVERGENCE_COUNT_6",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "다음 중 극한값이 존재하는 것의 개수는? [3.6점]\n\n\n<보기> • $\\lim_{x \\to 2}(x-1)^2$ • $\\lim_{x \\to 4} 5$ • $\\lim_{x \\to 1}\\frac{1}{(x-1)^2}$ • $\\lim_{x \\to \\infty}\\frac{3}{(x+1)^2}$ • $\\lim_{x \\to -\\infty}\\frac{1}{\\sqrt{2-x}}$ • $\\lim_{x \\to \\infty}\\frac{2}{x}$",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "유한한 실수로 수렴하는 극한을 찾으면 다음과 같다.\n\n\n* $\\lim_{x \\to 2}(x-1)^2 = 1$ (수렴)\n* $\\lim_{x \\to 4} 5 = 5$ (수렴)\n* $\\lim_{x \\to 1}\\frac{1}{(x-1)^2} = \\infty$ (발산)\n* $\\lim_{x \\to \\infty}\\frac{3}{(x+1)^2} = 0$ (수렴)\n* $\\lim_{x \\to -\\infty}\\frac{1}{\\sqrt{2-x}} = 0$ (수렴)\n* $\\lim_{x \\to \\infty}\\frac{2}{x} = 0$ (수렴) 따라서 극한값이 존재하는 것은 $5$개이다. 정답은 ④이다.",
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
    "difficultyReason": "다항·상수·분수·무리식 극한의 수렴과 무한대 발산을 각각 확인하는 기초 문항이다.",
    "primaryMethod": "여섯 극한 중 유한 실수로 수렴하는 것과 양의 무한대로 발산하는 것을 구분해 개수를 센다.",
    "decisiveStep": "1/(x-1)^2만 +∞로 발산하고 나머지 5개는 수렴함을 판별한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECT_SUBSTITUTION",
      "why": "여러 기본 함수 극한의 수렴·발산 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": "발산",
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
    "templateKey": "TPL_LIMIT_DIRECT_SUBSTITUTION",
    "rpmPrimaryRecordId": "H2-M2-RPM-002"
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_CONTINUITY_AT_ZERO_4_FUNCS",
    "category": "함수의 연속 > 연속의 뜻",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속의 뜻",
      "한 점에서의 연속"
    ],
    "content": "다음 <보기> 중 $x=0$에서 연속인 함수를 있는 대로 고른 것은? [3.7점]\n\n\n<보기> ㄱ. $y=x^2-3x+2$ ㄴ. $y=\\frac{3}{x}-1$ ㄷ. $y=\\sqrt{x+4}$ ㄹ. $y=\\begin{cases} x^2+1 & (x \\ge 0) \\\\ -x+3 & (x < 0) \\end{cases}$",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "* ㄱ: 다항함수이므로 $x=0$에서 연속이다.\n* ㄴ: $x=0$에서 분모가 $0$으로 정의되지 않아 불연속이다.\n* ㄷ: $x \\ge -4$에서 연속이므로 $x=0$에서 연속이다.\n* ㄹ: 좌극한은 $3$, 우극한과 함숫값은 $1$로 달라 불연속이다. 따라서 $x=0$에서 연속인 것은 ㄱ, ㄷ이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속의 뜻 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항·유리·무리·구간별 함수의 x=0 연속 여부를 바로 판별하는 기초 문항이다.",
    "primaryMethod": "네 함수의 x=0에서의 정의 여부와 좌·우극한 일치 여부를 확인한다.",
    "decisiveStep": "ㄴ의 미정의와 ㄹ의 좌·우극한 불일치(3 vs 1)를 확인해 ㄱ, ㄷ만 고른다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속의 뜻",
      "l4": "한 점에서의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
      "why": "기본 함수들의 x=0에서의 연속성 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q03",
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
    "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
    "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M2-RPM-007"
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_CLOSED_INTERVAL_QUAD_MAX_MIN",
    "category": "함수의 연속 > 연속함수의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속함수의 성질",
      "최대·최소 정리"
    ],
    "content": "닫힌구간 $[0, 4]$에서 함수 $f(x)=-x^2+2x+5$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$f'(x) = -2x+2 = 0$에서 $x=1 \\in [0, 4]$이다. $f(0)=5$, $f(1)=6$, $f(4)=-16+8+5=-3$이므로 최댓값 $M=6$, 최솟값 $m=-3$이다. 따라서 $M-m = 6 - (-3) = 9$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "닫힌구간 내 꼭짓점과 양 끝점 함숫값을 비교해 최댓값·최솟값을 구하는 기초 문항이다.",
    "primaryMethod": "닫힌구간 [0, 4]의 양 끝점과 꼭짓점 x=1의 함숫값을 비교해 M, m을 구한다.",
    "decisiveStep": "f(1)=6, f(4)=-3으로부터 M-m=9를 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속함수의 성질",
      "l4": "최대·최소 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "닫힌구간에서 이차함수의 최댓값과 최솟값 차 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q04",
      "format": "객관식",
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
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M2-RPM-011"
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
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_QUADRATIC_AVG_RATE_PARAM_A",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "평균변화율·순간변화율"
    ],
    "content": "함수 $f(x)=3x^2+ax-2$에서 $x$의 값이 $-1$에서 $2$까지 변할 때, 평균변화율이 $5$이다. 이때 상수 $a$의 값은? [3.8점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$f(2) = 12+2a-2 = 10+2a$, $f(-1) = 3-a-2 = 1-a$이므로 평균변화율은 $$\\frac{f(2)-f(-1)}{2-(-1)} = \\frac{9+3a}{3} = 3+a$$ 이다. $3+a=5$이므로 $a=2$이다. 정답은 ③이다.",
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
    "difficultyReason": "평균변화율 정의에 구간 양 끝값을 대입해 일차방정식을 푸는 기초 문항이다.",
    "primaryMethod": "구간 [-1, 2]에서의 평균변화율 식 (f(2)-f(-1))/3 = 5를 풀어 a를 구한다.",
    "decisiveStep": "(9+3a)/3 = 3+a = 5에서 a=2를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "평균변화율·순간변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
      "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
      "why": "주어진 평균변화율 값으로 미정계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q05",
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
    "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
    "rpmPrimaryRecordId": "H2-M2-RPM-013"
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_CUBIC_DERIV_AT_ONE",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "미분법"
    ],
    "content": "함수 $f(x)=x^3-3x^2+5x-1$에 대하여 $f'(1)$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$f'(x)=3x^2-6x+5$이므로 $f'(1)=3-6+5=2$이다. 정답은 ②이다.",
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
    "difficultyReason": "삼차다항식의 도함수를 구해 x=1을 바로 대입하는 기초 문항이다.",
    "primaryMethod": "삼차함수를 미분해 도함수 f'(x)를 구한 뒤 x=1을 대입한다.",
    "decisiveStep": "f'(1) = 3(1)^2 - 6(1) + 5 = 2를 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "삼차다항식의 미분계수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q06",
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
    "hold": "",
    "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
    "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
    "rpmPrimaryRecordId": "H2-M2-RPM-015"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "CC_ROLLE_THM_QUARTIC_C_EQ_2",
    "category": "도함수의 활용(1) > 평균값 정리 기초",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "평균값 정리 기초",
      "기울기 조건"
    ],
    "content": "함수 $f(x)=x^4-8x^2+5$에 대하여 닫힌구간 $[1, \\sqrt{7}]$에서 롤의 정리를 만족시키는 실수 $c$의 값은? [3.9점]",
    "choices": [
      "$1$",
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$2$",
      "$\\sqrt{5}$"
    ],
    "answer": "④",
    "solution": "다항함수 $f(x)$는 $[1, \\sqrt{7}]$에서 연속, $(1, \\sqrt{7})$에서 미분가능하며 $f(1)=-2$, $f(\\sqrt{7})=49-56+5=-2$로 같다. $f'(x)=4x^3-16x=4x(x^2-4)=0$에서 $1 < c < \\sqrt{7}$인 해는 $c=2$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평균값 정리 기초 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차함수의 도함수를 인수분해해 열린구간 내부에 속하는 근 c=2를 고르는 기본 문항이다.",
    "primaryMethod": "양 끝 함숫값 일치 확인 후 f'(c)=4c(c^2-4)=0에서 열린구간 (1, sqrt(7)) 안의 근을 찾는다.",
    "decisiveStep": "4c(c^2-4)=0의 근 중 구간 (1, sqrt(7))에 속하는 c=2를 선택한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "평균값 정리 기초",
      "l4": "기울기 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "닫힌구간에서 롤의 정리를 만족하는 c의 값 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": "롤의정리",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
    "templateKey": "TPL_MVT_ROLLE_DIRECT",
    "rpmPrimaryRecordId": "H2-M2-RPM-022"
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_FLOOR_GRAPH_LIMIT_AND_LEFT_G",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "두 함수 $f(x),g(x)$에 대하여, 어떤 양수 $\\delta$가 있어 $2<t<2+\\delta$이면 $1<f(t)<2$이고, $0<t<1$이면 $g(t)=-t$이다. 이때 $\\lim_{x \\to 1+}[f(x+1)] + \\lim_{x \\to 1-} g(x)$의 값은? (단, $[x]$는 $x$보다 크지 않은 최대의 정수이다.) [4.1점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$x \\to 1+$일 때 $t = x+1 \\to 2+$이다. 주어진 조건에서 $t \\to 2+$이면 $1 < f(t) < 2$이므로 $[f(t)] = 1$이다. 따라서 $\\lim_{x \\to 1+}[f(x+1)] = 1$이다. 또한 $0<x<1$에서 $g(x)=-x$이므로 $\\lim_{x \\to 1-} g(x) = -1$이다. 그러므로 구하는 값은 $1 + (-1) = 0$이다. 정답은 ①이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(x+1)의 접근 방향(1보다 큰지 작은지)까지 그래프에서 읽어 최대정수함수를 계산해야 하는 중급 문항이다.",
    "primaryMethod": "x->1+일 때 f(x+1)이 1보다 큰 쪽에서 1로 접근함을 읽어 [f(x+1)]=1을 구하고 g(1-)를 더한다.",
    "decisiveStep": "1 < f(2+) < 2에서 [f(2+)]=1과 g(1-)=-1을 읽어 합산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "가우스 기호가 포함된 합성 극한의 그래프 방향 판독"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q08",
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
    "id": 9,
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_RATIONALIZATION",
    "rpmPrimaryRecordId": "H2-M2-RPM-002",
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_TRIPLE_LIMIT_RATIONALIZE_NEG_INF_SQUEEZE",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "다음은 극한값에 대한 설명이다.\n\n\n(가) $\\lim_{x \\to \\infty}\\left(\\sqrt{x^2+5x}-\\sqrt{x^2-2x}\\right)=p$ (나) $\\lim_{x \\to -\\infty}\\frac{x+3}{x-\\sqrt{x^2+2x}}=q$ (다) 함수 $f(x)$가 모든 양수 $x$에 대하여 $5x+1 \\le xf(x) < \\frac{5x^2+3x+2}{x}$을 만족시킬 때, $\\lim_{x \\to \\infty} f(x) = r$\n\n\n위에서 $p, q, r$에 대하여 $p+q+r$의 값은? [4.3점]",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "①",
    "solution": "* (가): 분자를 유리화하면 $\\lim_{x \\to \\infty}\\frac{7x}{\\sqrt{x^2+5x}+\\sqrt{x^2-2x}} = \\frac{7}{1+1} = \\frac{7}{2}$이므로 $p=\\frac{7}{2}$이다.\n* (나): $x \\to -\\infty$일 때 $x < 0$이므로 $\\sqrt{x^2+2x} = -x\\sqrt{1+\\frac{2}{x}}$이다. 분자·분모를 $x$로 나누면 $\\lim_{x \\to -\\infty}\\frac{1+\\frac{3}{x}}{1+\\sqrt{1+\\frac{2}{x}}} = \\frac{1}{2}$이므로 $q=\\frac{1}{2}$이다.\n* (다): 부등식을 양수 $x$로 나누면 $5+\\frac{1}{x} \\le f(x) < 5+\\frac{3}{x}+\\frac{2}{x^2}$이므로 $r=5$이다. 따라서 $p+q+r = \\frac{7}{2}+\\frac{1}{2}+5 = 9$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 무한대에서 근호 밖 음수 부호 처리와 유리화, 조임 정리를 모두 정확히 수행해야 하는 중급 문항이다.",
    "primaryMethod": "유리화, x<0일 때 sqrt(x^2)=-x 처리, 부등식 나눗셈 조임 정리를 각각 적용해 p, q, r을 더한다.",
    "decisiveStep": "p=7/2, q=1/2, r=5를 각각 구해 합 9를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_RATIONALIZATION",
      "why": "유리화·음의 무한대·조임 정리 세 유형 종합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q09",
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
    "conceptClusterKey": "CC_POINT_CONT_PARAM_X_EQ_3",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "함수 $$f(x)=\\begin{cases} \\frac{x^2-7x+a}{x-3} & (x \\ne 3) \\\\ b & (x = 3) \\end{cases}$$ 가 모든 실수 $x$에서 연속이 되도록 하는 상수 $a, b$에 대하여 $a+b$의 값은? [4.3점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$x=3$에서 연속이려면 $\\lim_{x \\to 3} f(x) = b$여야 한다. 분모 $x-3 \\to 0$이므로 분자도 $0$으로 수렴하여 $9-21+a=0$, 즉 $a=12$이다. 이때 $x^2-7x+12=(x-3)(x-4)$이므로 $b = \\lim_{x \\to 3}(x-4) = -1$이다. 따라서 $a+b = 12 + (-1) = 11$이다. 정답은 ③이다.",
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
    "difficultyReason": "0/0꼴 조건과 이차식 인수분해 약분으로 두 상수 a, b를 구하는 기본 문항이다.",
    "primaryMethod": "x=3에서 분자 0 조건으로 a=12를 구하고 인수분해·약분으로 극한값 b=-1을 구한다.",
    "decisiveStep": "9-21+a=0에서 a=12, (x-4)의 x->3 극한으로 b=-1을 얻는다.",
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
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q10",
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
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_IVT_SIGN_CHANGES_FOUR_POINTS",
    "category": "함수의 연속 > 연속함수의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속함수의 성질",
      "사잇값 정리"
    ],
    "content": "연속함수 $y=f(x)$가 네 점 $\\mathrm{A}(-1, 1)$, $\\mathrm{B}(0, -1)$, $\\mathrm{C}(1, 3)$, $\\mathrm{D}(2, 1)$을 지난다고 할 때, 다음 <보기>의 설명 중 옳은 것만을 있는 대로 고른 것은? [4.4점]\n\n\n<보기> ㄱ. 방정식 $f(x)=0$은 구간 $(-1, 2)$에서 적어도 세 실근을 갖는다. ㄴ. 방정식 $f(x)-x=0$은 구간 $(-1, 2)$에서 적어도 세 실근을 갖는다. ㄷ. 방정식 $f(x)-x^2=0$은 구간 $(-1, 2)$에서 적어도 세 실근을 갖는다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ과 ㄷ의 반례로 주어진 네 점을 순서대로 선분으로 이은 연속함수를 생각하자. ㄴ은 모든 연속함수에 대하여 사잇값 정리를 적용한다.\n\n\n* ㄱ: $f(-1)=1, f(0)=-1, f(1)=3, f(2)=1$이므로 각 선분의 기울기가 0이 아니므로 이 예의 근은 $(-1,0)$과 $(0,1)$에 하나씩, 정확히 $2$개이다. (거짓)\n* ㄴ: $g(x)=f(x)-x$라 하면 $g(-1)=2, g(0)=-1, g(1)=2, g(2)=-1$이므로 $(-1,0), (0,1), (1,2)$에 각각 적어도 $1$개씩 총 $3$개의 실근이 보장된다. (참)\n* ㄷ: $h(x)=f(x)-x^2$이라 하면 $h(-1)=0, h(0)=-1, h(1)=2, h(2)=-3$이므로 선분으로 이은 예에서는 $[-1,0]$에서 $h(x)=-(x+1)^2$이고, $[0,1]$에서 증가, $[1,2]$에서 감소한다. 따라서 열린구간에서의 근은 $(0,1)$과 $(1,2)$에 하나씩, 정확히 $2$개이다. ($x=-1$은 열린구간 $(-1,2)$에 포함되지 않는다.) (거짓) 따라서 옳은 것은 ㄴ뿐이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속함수의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "열린구간 경계점 x=-1의 근을 제외하고 부호 변화 횟수를 정확히 세어야 하는 중급 문항이다.",
    "primaryMethod": "보조함수를 정의해 네 점 x=-1,0,1,2에서의 부호 변화를 조사하고 열린구간 (-1,2) 내 최소 실근 개수를 판정한다.",
    "decisiveStep": "f(x)-x의 부호가 +, -, +, -로 3번 바뀌어 최소 3실근이 보장됨을 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속함수의 성질",
      "l4": "사잇값 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "주어진 점들을 이용한 사잇값정리 최소 실근 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q11",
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
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "conceptClusterKey": "CC_DERIV_DEF_COEFF_COMBINATION_3H",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "함수 $f(x)=x^3+ax^2+3x-7$이 $\\lim_{h \\to 0}\\frac{f(1-h)-f(1+2h)}{3h}=2$를 만족시킬 때, 상수 $a$의 값은? [4.5점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "②",
    "solution": "주어진 극한의 분자에 $f(1)$을 빼고 더하여 정리하면 $$\\lim_{h \\to 0}\\left(\\frac{f(1-h)-f(1)}{-h}\\cdot\\left(-\\frac{1}{3}\\right) - \\frac{f(1+2h)-f(1)}{2h}\\cdot\\frac{2}{3}\\right) = -\\frac{1}{3}f'(1) - \\frac{2}{3}f'(1) = -f'(1)$$ 이다. $-f'(1)=2$이므로 $f'(1)=-2$이다. $f'(x)=3x^2+2ax+3$이므로 $f'(1)=6+2a=-2$, 즉 $a=-4$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미분계수의 정의 꼴로 계수를 맞추어 -f'(1)=2를 도출하는 기본 문항이다.",
    "primaryMethod": "f(1)을 가감하여 극한식을 -f'(1)로 정리한 뒤 도함수에 x=1을 대입해 a를 구한다.",
    "decisiveStep": "극한값이 -f'(1)=2이므로 f'(1)=6+2a=-2를 푼다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분계수 정의를 이용한 차분몫 극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q12",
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
    "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
    "rpmPrimaryRecordId": "H2-M2-RPM-014"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PRODUCT_RULE_WITH_QUAD_FACTOR",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "다항함수 $f(x)$에 대하여 곡선 $y=f(x)$ 위의 점 $(1, 4)$에서의 접선의 기울기가 $3$이다. $g(x)=(x+2)^2f(x)$일 때, $g'(1)$의 값은? [4.4점]",
    "choices": [
      "$51$",
      "$53$",
      "$55$",
      "$57$",
      "$59$"
    ],
    "answer": "①",
    "solution": "주어진 조건으로부터 $f(1)=4$, $f'(1)=3$이다. 곱의 미분법에 의해 $$g'(x) = 2(x+2)f(x) + (x+2)^2f'(x)$$ 이므로 $x=1$을 대입하면 $g'(1) = 6f(1) + 9f'(1) = 6(4) + 9(3) = 24 + 27 = 51$이다. 정답은 ①이다.",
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
    "difficultyReason": "기하 조건을 f(1), f'(1)로 해석해 곱의 미분법에 대입하는 기본 문항이다.",
    "primaryMethod": "점 (1,4)와 접선 기울기 3에서 f(1)=4, f'(1)=3을 읽고 g(x)에 곱의 미분법을 적용한다.",
    "decisiveStep": "g'(1) = 6f(1) + 9f'(1) = 24 + 27 = 51을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "곱의 미분법과 접점·기울기 조건 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q13",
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
    "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
    "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
    "rpmPrimaryRecordId": "H2-M2-RPM-016"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "CC_CUBIC_TANGENT_SECOND_INTERSECTION_LEN",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "곡선 $y=x^3-5x$ 위의 점 $\\mathrm{P}(-1, 4)$에서 접하는 접선이 곡선 $y=x^3-5x$와 다시 만나는 점을 $\\mathrm{Q}$라고 할 때, 선분 $\\mathrm{PQ}$의 길이는? [4.6점]",
    "choices": [
      "$3$",
      "$3\\sqrt{2}$",
      "$3\\sqrt{3}$",
      "$6$",
      "$3\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=x^3-5x$라 하면 $f'(x)=3x^2-5$이므로 점 $\\mathrm{P}(-1, 4)$에서의 접선의 기울기는 $f'(-1)=-2$이다. 따라서 접선의 방정식은 $y-4 = -2(x+1) \\iff y = -2x+2$이다. 곡선과 연립하면 $x^3-5x = -2x+2 \\iff x^3-3x-2 = (x+1)^2(x-2) = 0$이므로 다른 교점은 $\\mathrm{Q}(2, -2)$이다. 따라서 $\\overline{\\mathrm{PQ}} = \\sqrt{(2-(-1))^2 + (-2-4)^2} = \\sqrt{9+36} = 3\\sqrt{5}$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "접선과 삼차함수를 연립해 중근 (x+1)^2으로 인수분해하고 두 점 거리를 구하는 중급 문항이다.",
    "primaryMethod": "접선 y=-2x+2를 구해 삼차함수와 연립하고 중근 인수 (x+1)^2을 이용해 교점 Q(2,-2)까지의 거리를 구한다.",
    "decisiveStep": "(x+1)^2(x-2)=0에서 Q(2,-2)를 구해 PQ=3sqrt(5)를 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "삼차곡선 접선의 다른 교점 좌표와 두 점 사이 거리 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q14",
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
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_MAX_FUNC_ONE_SIDED_DERIV_SUM",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "$\\max(a, b)$를 두 실수 $a, b$ 중 작지 않은 수라고 정의할 때, $f(x)=\\max(x, 3)-\\frac{x}{3+x}$에 대하여 다음 식의 값은? [4.7점] $$\\lim_{x \\to 3-}\\frac{f(x)-f(3)}{x-3} + \\lim_{x \\to 3+}\\frac{f(x)-f(3)}{x-3}$$",
    "choices": [
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{5}{6}$",
      "$1$",
      "$\\frac{7}{6}$"
    ],
    "answer": "③",
    "solution": "* $x < 3$일 때 $f(x) = 3 - \\frac{x}{x+3}$이고 $f(3)=\\frac{5}{2}$이므로 $$\\lim_{x \\to 3-}\\frac{\\left(3-\\frac{x}{x+3}\\right)-\\frac{5}{2}}{x-3} = \\lim_{x \\to 3-}\\frac{\\frac{1}{2}-\\frac{x}{x+3}}{x-3} = \\lim_{x \\to 3-}\\frac{3-x}{2(x+3)(x-3)} = -\\frac{1}{12}$$\n* $x > 3$일 때 $f(x) = x - \\frac{x}{x+3}$이므로 좌극한 식에 $x-3$이 추가되어 우미분계수는 $1 - \\frac{1}{12} = \\frac{11}{12}$이다. 따라서 구하는 합은 $-\\frac{1}{12} + \\frac{11}{12} = \\frac{10}{12} = \\frac{5}{6}$이다. 정답은 ③이다.",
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
    "difficultyReason": "max(x,3) 구간 분리 후 분수식의 좌·우미분계수를 극한 약분으로 계산해야 하는 중급 문항이다.",
    "primaryMethod": "x<3과 x>3 구간에서 max(x,3)을 분리한 뒤 x=3 좌·우미분계수를 극한 정의로 각각 계산해 더한다.",
    "decisiveStep": "좌미분계수 -1/12와 우미분계수 11/12를 구해 합 5/6을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "max 함수로 나뉜 분수식의 좌미분계수와 우미분계수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q15",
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
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
    "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
    "rpmPrimaryRecordId": "H2-M2-RPM-014"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "CC_CUBIC_SMOOTH_SPLICE_0_TO_1",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "두 반직선 $y=2$ ($x\\le 0$)와 $y=0$ ($x\\ge 1$)을 연결하려고 한다. 두 점 $\\mathrm{A}(0, 2)$, $\\mathrm{B}(1, 0)$ 사이를 삼차함수 $y=f(x)$의 그래프를 이용하여 연결하였다. 이와 같이 연결한 그래프 전체를 나타내는 함수가 모든 실수에서 미분가능할 때, $f(2)$의 값은? [4.7점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "전체 함수가 $x=0$과 $x=1$에서 미분가능하려면 $$f(0)=2, \\quad f'(0)=0, \\quad f(1)=0, \\quad f'(1)=0$$ 이어야 한다. $f(x)=ax^3+bx^2+cx+d$라 두면 $d=2, c=0$이고 $a+b=-2$, $3a+2b=0$이다. 연립하면 $a=4$, $b=-6$이므로 $f(x)=4x^3-6x^2+2$이다. 따라서 $f(2) = 32 - 24 + 2 = 10$이다. 정답은 ②이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접합점의 연속성과 기울기 0 조건을 연립해 삼차함수를 구하는 중급 문항이다.",
    "primaryMethod": "양 끝점 (0,2)와 (1,0)의 함숫값 및 수평 기울기 0 조건 4개로 삼차함수 계수를 결정한다.",
    "decisiveStep": "f(0)=2, f'(0)=0, f(1)=0, f'(1)=0으로부터 f(x)=4x^3-6x^2+2를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "상수함수를 잇는 삼차함수의 미분가능 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q16",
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
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
    "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
    "rpmPrimaryRecordId": "H2-M2-RPM-017"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "CC_AVG_RATE_INTEGER_RANGE_COUNT",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "평균변화율·순간변화율"
    ],
    "content": "함수 $f(x)=x^3+3x-2$에 대하여 집합 $S$를 $$S = \\left\\{k\\,\\middle|\\, k = \\frac{f(x_2)-f(x_1)}{x_2-x_1}, \\ 0 < x_1 < x_2 < 2\\right\\}$$ 라 하자. 집합 $S$에 속하는 정수 $k$의 개수는? [4.8점]",
    "choices": [
      "$8$개",
      "$9$개",
      "$10$개",
      "$11$개",
      "$12$개"
    ],
    "answer": "④",
    "solution": "$k = \\frac{(x_2^3+3x_2-2)-(x_1^3+3x_1-2)}{x_2-x_1} = x_1^2 + x_1x_2 + x_2^2 + 3$이다. $0 < x_1 < x_2 < 2$이므로 $3 < k < 2^2 + 2\\cdot 2 + 2^2 + 3 = 15$이다. 또한 $x_1=t$, $x_2=t+\\frac{1}{10}$ ($0 < t < \\frac{19}{10}$)으로 두면 $k(t)=3t^2+\\frac{3}{10}t+\\frac{1}{100}+3$은 연속이고, $k(0+)=3.01 < 4$, $k(\\frac{19}{10}-)=14.41 > 14$이므로 사잇값정리에 의해 $4$부터 $14$까지의 모든 정수가 집합 $S$에 속한다. 따라서 정수 $k$의 개수는 $14 - 4 + 1 = 11$개이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균변화율의 대수적 상하한을 구한 뒤 열린구간 제약 하에서 모든 정수가 도달 가능함을 확인하는 중상 문항이다.",
    "primaryMethod": "평균변화율을 x1^2+x1x2+x2^2+3으로 인수분해해 상하한 (3, 15)를 구하고 연속성으로 모든 정수 실현을 확인한다.",
    "decisiveStep": "3 < k < 15 범위 내 정수 4~14(11개)가 모두 실현됨을 확인한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "평균변화율·순간변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
      "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
      "why": "열린구간 위 두 점의 평균변화율이 취하는 정수 값의 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q17",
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
    "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
    "rpmPrimaryRecordId": "H2-M2-RPM-013"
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_QUAD_ROOT_COUNT_FUNC_COMPOSITE_CONT",
    "category": "함수의 연속 > 연속의 뜻",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속의 뜻",
      "구간에서의 연속"
    ],
    "content": "실수 $a$에 대하여 집합 ${x \\mid ax^2-2(a-2)x-4a+5=0, \\ x\\text{는 실수}}$의 원소의 개수를 $f(a)$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.8점]\n\n\n<보기> ㄱ. $\\lim_{a \\to 0-} f(a) = \\lim_{a \\to 0+} f(a)$ ㄴ. $\\lim_{a \\to c-} f(a) \\ne \\lim_{a \\to c+} f(a)$인 실수 $c$는 $3$개다. ㄷ. $f(f(a)) \\times g(a)$가 실수 전체에서 연속이 되도록 하는 이차함수 $g(a)$가 존재한다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$a=0$이면 일차방정식 $4x+5=0$이므로 $f(0)=1$이다. $a \\ne 0$일 때 판별식 $\\frac{D}{4} = (a-2)^2 - a(-4a+5) = 5a^2-9a+4 = (5a-4)(a-1)$이므로\n\n\n* $a < \\frac{4}{5}$ ($a \\ne 0$) 또는 $a > 1$: $f(a)=2$\n* $a = \\frac{4}{5}, 1$: $f(a)=1$\n* $\\frac{4}{5} < a < 1$: $f(a)=0$ 따라서\n* ㄱ: $\\lim_{a \\to 0-} f(a) = \\lim_{a \\to 0+} f(a) = 2$ (참)\n* ㄴ: 좌·우극한이 다른 실수 $c$는 $\\frac{4}{5}, 1$의 $2$개뿐이다. (거짓)\n* ㄷ: $f(0)=1, f(1)=1, f(2)=2$이므로 $f(f(a))$는 $a=0, \\frac{4}{5}, 1$의 세 점에서 모두 불연속이다. 영이 아닌 이차함수 $g(a)$는 서로 다른 세 근을 가질 수 없으므로 존재하지 않는다. (거짓) 따라서 옳은 것은 ㄱ뿐이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속의 뜻 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수 0과 판별식 부호로 f(a)를 구간 분할한 뒤 f(f(a))의 불연속점 3개를 추적하는 중상 문항이다.",
    "primaryMethod": "a=0(일차)과 a!=0(판별식 부호)으로 실근 개수 함수 f(a)를 구한 뒤 f(f(a))의 불연속점을 판별한다.",
    "decisiveStep": "f(a) 불연속점 {0, 4/5, 1}에서 f(f(a))도 모두 불연속이어서 이차함수 g(a)가 존재 불가함을 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속의 뜻",
      "l4": "구간에서의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUOUS_OPERATION_JUDGMENT",
      "why": "이차방정식 실근 개수 함수와 합성함수의 불연속점 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": "합성함수",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
    "templateKey": "TPL_CONTINUOUS_OPERATION_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M2-RPM-008"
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_ABS_PIECEWISE_SMOOTHING_CUBIC_PROD",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "함수 $f(x)=|2x-8|$에 대하여 함수 $g(x)$는 $$g(x)=\\begin{cases} 2f(x+a) & (x < 0) \\\\ f(x) & (x \\ge 0) \\end{cases}$$ 이다. 최고차항의 계수가 $1$인 삼차함수 $h(x)$가 다음 조건을 만족시킬 때, 모든 $h(a)$의 값의 곱은? (단, $a > 0$) [4.8점]\n\n\n(가) 함수 $g(x)h(x)$는 실수 전체의 집합에서 미분가능하다. (나) $h'(4) = 24$",
    "choices": [
      "$-1560$",
      "$-1548$",
      "$-1536$",
      "$-1524$",
      "$-1512$"
    ],
    "answer": "③",
    "solution": "$x \\ge 0$에서 $g(x)=2|x-4|$이므로 $x=4$에서 첨점을 가져 $h(4)=0$이어야 한다.\n\n\n1. $0 < a < 4$일 때: $g$는 $x<0$에서 미분가능하고 $x=0$에서 좌극한 $4(4-a)$, 우극한 $8$이다.\n* $a=2$이면 $g$는 $x=0$에서 연속(좌기울기 $-4$, 우기울기 $-2$)이므로 $h(0)=0$이 필요하다. $h(x)=x(x-4)(x-r)$이라 두면 $h'(4)=4(4-r)=24 \\implies r=-2$이다. 따라서 $h(x)=x(x-4)(x+2)$이고 $h(2)=-16$이다.\n* $a \\ne 2$이면 $g$가 $x=0$에서 불연속이므로 $h(0)=h'(0)=0$이 필요해 $h(x)=x^2(x-4)$가 되는데 $h'(4)=16 \\ne 24$로 모순이다.\n2. $a=4$일 때: 마찬가지로 $h(0)=h'(0)=0$이 되어 모순이다.\n3. $a > 4$일 때: $x=4-a < 0$에서 첨점을 가지므로 $h(4-a)=0$이 필요하다. $a \\ne 6$이면 $x=0$ 불연속으로 $h(0)=h'(0)=0$까지 필요해 삼차함수에 모순이다. $a=6$이면 $g$는 $x=0$에서 연속이고 $h(-2)=h(0)=h(4)=0$에서 $h(x)=x(x+2)(x-4)$가 되어 $h'(4)=24$를 만족하며 $h(6)=96$이다. 따라서 가능한 $h(a)$의 곱은 $(-16) \\times 96 = -1536$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 a의 범위에 따른 첨점 위치와 x=0 불연속·첨점 여부의 다중 경우 분류가 필요한 고난도 문항이다.",
    "primaryMethod": "g(x)의 첨점(x=4, x=4-a)과 x=0의 연속 여부에 따라 a를 경우 분류하고 h(x)의 근과 중복도를 결정한다.",
    "decisiveStep": "0<a<4에서 a=2(h(2)=-16), a>4에서 a=6(h(6)=96)만 h'(4)=24를 만족함을 보인다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "절댓값 구간별 함수와 삼차함수 곱의 실수 전체 미분가능 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q19",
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
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_TANGENT_COUNT_FROM_3_K_PARABOLA",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "서술형 1. 점 $(3, k)$에서 곡선 $y=x^2-9$에 그은 접선의 개수를 $k$의 값의 범위에 따라 구하고, 그 풀이 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$k < 0$일 때 $2$개, $k = 0$일 때 $1$개, $k > 0$일 때 $0$개",
    "solution": "곡선 $y=x^2-9$ 위의 접점을 $(t, t^2-9)$라 하면 $y'=2x$이므로 접선의 방정식은 $$y - (t^2-9) = 2t(x-t) \\iff y = 2tx - t^2 - 9$$ 이다. 이 직선이 점 $(3, k)$를 지나므로 $$k = 6t - t^2 - 9 \\iff (t-3)^2 = -k$$ 이다. 접선의 개수는 이 $t$에 관한 방정식의 실근의 개수와 같으므로\n\n\n* $k < 0$일 때: $-k > 0$이므로 서로 다른 두 실근이 존재하여 접선은 $2$개이다.\n* $k = 0$일 때: 중근 $t=3$ 하나만 존재하므로 접선은 $1$개이다.\n* $k > 0$일 때: $-k < 0$이므로 실근이 존재하지 않아 접선은 $0$개이다.",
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
    "difficultyReason": "접선 방정식에 (3,k)를 대입한 이차방정식의 실근 개수를 k의 부호에 따라 서술하는 기본 서술형이다.",
    "primaryMethod": "접점 (t, t^2-9)에서의 접선에 (3, k)를 대입해 얻은 (t-3)^2=-k의 실근 개수를 k 부호로 분류한다.",
    "decisiveStep": "(t-3)^2 = -k의 실근 개수를 k<0, k=0, k>0으로 나눈다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "매개변수 점 (3,k)에서 포물선에 그은 접선의 개수 분류"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q20",
      "format": "서답형",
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
    "conceptClusterKey": "CC_RECIPROCAL_SWITCH_SET_A_CONTINUITY",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "서술형 2. 집합 $A = \\{x \\mid 8x^2-6x-9 \\le 0\\}$과 함수 $f(x)=\\frac{ax}{x-a}$에 대하여 함수 $g(x)$를 $$g(x)=\\begin{cases} f(x) & (x \\in A) \\\\ \\frac{x-a}{ax} & (x \\notin A) \\end{cases}$$ 로 정의하자. 함수 $g(x)$가 실수 전체의 집합에서 연속일 때, 상수 $a$의 값을 구하고 그 풀이 과정을 서술하시오. (단, $a \\ne 0$) [7점]",
    "choices": [],
    "answer": "-3",
    "solution": "$8x^2-6x-9 = (4x+3)(2x-3) \\le 0$이므로 $A = \\left[-\\frac{3}{4}, \\frac{3}{2}\\right]$이다. $g(x)$가 실수 전체에서 연속이려면 $A$에서 분모 $x-a \\ne 0$, 즉 $a \\notin A$여야 하고(바깥 구간 $x \\notin A$에서는 $0 \\in A$이므로 $ax \\ne 0$), 경계점 $x=-\\frac{3}{4}, \\frac{3}{2}$에서 두 식의 값이 같아야 한다.\n\n\n1. $x=\\frac{3}{2}$에서 연속: $\\frac{\\frac{3}{2}a}{\\frac{3}{2}-a} = \\frac{\\frac{3}{2}-a}{\\frac{3}{2}a} \\implies (3a)^2 = (3-2a)^2$, 즉 $3a = 3-2a$ 또는 $3a = -(3-2a)$이므로 $a = \\frac{3}{5}$ 또는 $a = -3$이다.\n2. $x=-\\frac{3}{4}$에서 연속: $\\frac{-\\frac{3}{4}a}{-\\frac{3}{4}-a} = \\frac{-\\frac{3}{4}-a}{-\\frac{3}{4}a} \\implies (3a)^2 = (3+4a)^2$, 즉 $3a = 3+4a$ 또는 $3a = -(3+4a)$이므로 $a = -3$ 또는 $a = -\\frac{3}{7}$이다. 두 조건을 모두 만족하며 $a \\notin \\left[-\\frac{3}{4}, \\frac{3}{2}\\right]$인 값은 $a = -3$뿐이다. 정답은 $-3$이다.",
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
    "difficultyReason": "두 경계에서 역수 일치 방정식을 풀고 분모가 0이 되는 구간 내부 값을 배제해야 하는 중상 서술형 문항이다.",
    "primaryMethod": "집합 A=[-3/4, 3/2]의 두 경계에서 f(x)=1/f(x) (즉 f(x)=±1) 조건을 풀고 분모 0 배제 조건을 확인한다.",
    "decisiveStep": "x=3/2와 x=-3/4의 경계 방정식 공통근 a=-3을 구하고 a∉A를 검증한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "이차부등식 집합 안팎에서 역수로 정의된 함수의 연속 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q21",
      "format": "서답형",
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
    "conceptClusterKey": "CC_SHIFTED_CUBIC_0_OVER_0_PARAM_AB",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "서술형 3. 함수 $f(x)=x^3+ax+b$가 $\\lim_{x \\to 1}\\frac{f(x+1)-5}{x^2-1}=7$을 만족시킬 때, 상수 $a, b$의 값을 구하고 그 풀이 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$a=2, b=-7$",
    "solution": "$x \\to 1$일 때 분모 $x^2-1 \\to 0$이고 극한값이 존재하므로 분자도 $0$으로 수렴해야 한다. 따라서 $f(2)=5$이므로 $$8 + 2a + b = 5 \\implies 2a + b = -3$$ 이다. $5=f(2)$를 대입하면 $$\\lim_{x \\to 1}\\frac{f(x+1)-f(2)}{(x-1)(x+1)} = \\frac{f'(2)}{2} = 7 \\implies f'(2) = 14$$ 이다. $f'(x)=3x^2+a$이므로 $f'(2)=12+a=14$에서 $a=2$이고, $2(2)+b=-3$에서 $b=-7$이다. 정답은 $a=2, b=-7$이다.",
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
    "difficultyReason": "0/0꼴에서 f(2)=5를 먼저 찾고 x^2-1 인수분해를 이용해 f'(2)/2=7로 연결하는 중급 서술형이다.",
    "primaryMethod": "0/0꼴 조건 f(2)=5와 미분계수 극한 f'(2)/2=7을 연립해 a, b를 구한다.",
    "decisiveStep": "f(2)=8+2a+b=5와 f'(2)=12+a=14를 연립해 a=2, b=-7을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "0/0꼴과 미분계수 정의를 결합한 삼차함수 미정계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고2_수학II_유사_Q22",
      "format": "서답형",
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
    "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
    "rpmPrimaryRecordId": "H2-M2-RPM-014"
  }
];
