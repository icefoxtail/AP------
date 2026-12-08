/* 2022학년도 순천고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "22_순천고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "22_순천고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "22_순천고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/22_순천고_2학기_중간_고2_수학II.js",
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
    "conceptClusterKey": "CC_LIMIT_RATIONALIZE_DENOM_0_OVER_0",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "$\\lim_{x \\to 4}\\frac{x^2-16}{\\sqrt{x+5}-3}$의 값은? [3점]",
    "choices": [
      "$48$",
      "$50$",
      "$54$",
      "$60$",
      "$64$"
    ],
    "answer": "①",
    "solution": "분모의 켤레식 $\\sqrt{x+5}+3$을 분자·분모에 곱하여 유리화하면 $$\\lim_{x \\to 4}\\frac{(x-4)(x+4)(\\sqrt{x+5}+3)}{x-4} = \\lim_{x \\to 4}(x+4)(\\sqrt{x+5}+3) = 8 \\times 6 = 48$$ 이다. 정답은 ①이다.",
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
    "difficultyReason": "분모를 유리화해 공통인수 x-4를 약분하고 바로 대입하는 기초 극한 문항이다.",
    "level": "하",
    "primaryMethod": "분모의 켤레식 sqrt(x+5)+3을 곱해 유리화하고 (x-4)를 약분한 뒤 x=4를 대입한다.",
    "decisiveStep": "(x+4)(sqrt(x+5)+3)에 x=4를 대입해 48을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_RATIONALIZATION",
      "why": "분모에 근호가 있는 0/0꼴 유리식 극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q01",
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_INF_LIMIT_RADICAL_LEADING_RATIO",
    "category": "함수의 극한 > 무한대에서의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "무한대에서의 극한",
      "다항·유리함수"
    ],
    "content": "$\\lim_{x \\to \\infty}\\frac{\\sqrt{4x^2+5}+3x}{2x+7}$의 값은? [3점]",
    "choices": [
      "$1$",
      "$\\frac{3}{2}$",
      "$\\frac{5}{2}$",
      "$3$",
      "$\\frac{7}{2}$"
    ],
    "answer": "③",
    "solution": "$x > 0$이므로 분자·분모를 $x$로 나누면 $$\\lim_{x \\to \\infty}\\frac{\\sqrt{4+\\frac{5}{x^2}}+3}{2+\\frac{7}{x}} = \\frac{\\sqrt{4}+3}{2} = \\frac{5}{2}$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무한대에서의 극한 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자·분모를 x로 나누어 무한대에서의 최고차항 계수비를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "x>0 범위에서 분자·분모를 x로 나누어 최고차항 계수비를 구한다.",
    "decisiveStep": "(sqrt(4)+3)/2 = 5/2를 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "무한대에서의 극한",
      "l4": "다항·유리함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "무리식 포함 무한대 분수식 극한의 최고차항 계수비 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": "무한대",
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_EXISTENCE_ABS_AND_FLOOR",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "극한값이 존재하는 것만을 <보기>에서 있는 대로 고른 것은? (단, $[x]$는 $x$보다 크지 않은 최대의 정수이다.) [3.5점]\n\n\n<보기> ㄱ. $\\lim_{x \\to 2}|x-2|$ ㄴ. $\\lim_{x \\to 2}\\frac{|x-2|}{x^2-4}$ ㄷ. $\\lim_{x \\to 2}\\frac{[x]^2}{x+2}$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ"
    ],
    "answer": "①",
    "solution": "* ㄱ: $\\lim_{x \\to 2}|x-2| = 0$으로 극한값이 존재한다.\n* ㄴ: $x \\to 2-$일 때 $\\frac{-(x-2)}{(x-2)(x+2)} \\to -\\frac{1}{4}$, $x \\to 2+$일 때 $\\frac{x-2}{(x-2)(x+2)} \\to \\frac{1}{4}$이므로 극한값이 존재하지 않는다.\n* ㄷ: $x \\to 2-$일 때 $[x]=1$이므로 $\\frac{1}{4}$, $x \\to 2+$일 때 $[x]=2$이므로 $\\frac{4}{4}=1$로 극한값이 존재하지 않는다. 따라서 옳은 것은 ㄱ뿐이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값과 가우스 기호에서 좌·우극한을 각각 계산해 일치 여부를 판정하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "절댓값과 가우스 기호 식의 좌극한과 우극한을 각각 구해 일치 여부를 판정한다.",
    "decisiveStep": "ㄴ의 좌우 부호 차(±1/4)와 ㄷ의 가우스 값 차(1/4 vs 1)를 확인해 ㄱ만 존재함을 판별한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "절댓값 및 가우스 기호 함수의 극한 존재 여부 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": "절댓값",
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
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_AVG_RATE_EQUALS_INSTANT_RATE",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "평균변화율·순간변화율"
    ],
    "content": "함수 $f(x)=x^2+3$에 대하여 $x=1$에서 $x=9$까지의 평균변화율과 $x=a$에서의 미분계수가 같을 때, $a$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$x=1$에서 $x=9$까지의 평균변화율은 $\\frac{f(9)-f(1)}{9-1} = \\frac{84-4}{8} = 10$이다. 한편 $f'(x)=2x$이므로 $f'(a)=2a=10$, 즉 $a=5$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "평균변화율과 미분계수를 각각 구해 일차방정식으로 연결하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "구간 [1, 9]의 평균변화율 10과 도함수 f'(a)=2a를 같게 놓고 a를 구한다.",
    "decisiveStep": "(f(9)-f(1))/8 = 10 = 2a에서 a=5를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "평균변화율·순간변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
      "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
      "why": "평균변화율과 순간변화율이 같아지는 지점 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q04",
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_MIN_DERIVATIVE_AT_ZERO_CHOICES",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "다음 함수 중 $x=0$에서 미분계수가 가장 작은 것은? [3.5점]",
    "choices": [
      "$f(x)=3x+1$",
      "$f(x)=-2x^2+x-1$",
      "$f(x)=-7x+4$",
      "$f(x)=-3x^3-x^2$",
      "$f(x)=x^5+2x^4$"
    ],
    "answer": "③",
    "solution": "각 보기의 $f'(0)$을 구하면 ① $3$, ② $1$, ③ $-7$, ④ $0$, ⑤ $0$이다. 따라서 가장 작은 것은 ③이다. 정답은 ③이다.",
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
    "difficultyReason": "다항함수의 도함수에 x=0을 대입해 일차항 계수를 바로 비교하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 다항함수를 미분해 x=0을 대입한 일차항 계수를 비교한다.",
    "decisiveStep": "각 함수의 일차항 계수(3, 1, -7, 0, 0) 중 최솟값 -7을 찾는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "여러 다항함수의 x=0에서의 미분계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q05",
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
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_MVT_CUBIC_C_SQRT3",
    "category": "도함수의 활용(1) > 평균값 정리 기초",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "평균값 정리 기초",
      "변화율"
    ],
    "content": "함수 $f(x)=x^3+2$에 대하여 $f(3)-f(0)=3f'(c)$ ($0 < c < 3$)를 만족시키는 상수 $c$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$\\frac{2\\sqrt{3}}{3}$",
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$f(3)-f(0) = 29 - 2 = 27$이고 $f'(x)=3x^2$이므로 $3f'(c) = 9c^2 = 27$, 즉 $c^2 = 3$이다. $0 < c < 3$이므로 $c = \\sqrt{3}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평균값 정리 기초 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 평균값정리 관계식에 함수를 대입해 이차방정식 c^2=3을 푸는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "등식 f(3)-f(0)=3f'(c)에 함숫값과 f'(c)=3c^2을 대입해 구간 내 양수 해를 구한다.",
    "decisiveStep": "9c^2 = 27에서 0<c<3인 c=sqrt(3)을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "평균값 정리 기초",
      "l4": "변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "평균값 정리 관계식을 만족하는 c의 값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": "평균값정리",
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
    "variationType": "CONTEXT",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_LIMIT_AND_CONT_PROPOSITION_TF",
    "category": "함수의 연속 > 연속의 뜻",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속의 뜻",
      "구간에서의 연속"
    ],
    "content": "다음 <보기> 중 옳은 것의 개수는? [3.8점]\n\n\n<보기> ㄱ. 두 함수 $f(x), g(x)$에 대하여 극한값 $\\lim_{x \\to a} f(x)$, $\\lim_{x \\to a}{f(x)+g(x)}$가 존재하면 극한값 $\\lim_{x \\to a} g(x)$가 존재한다. ㄴ. $y=f(x)$가 $x=0$에서 연속이면 $y=|f(x)|$도 $x=0$에서 연속이다. ㄷ. 두 함수 $f(x), g(x)$에 대하여 모든 실수 $x$에서 $f(x) < g(x)$이면 $\\lim_{x \\to a} f(x) < \\lim_{x \\to a} g(x)$이다. ㄹ. 함수 $f(x)$에 대하여 $\\lim_{x \\to 0}\\frac{x}{f(x)}=0$이면 $\\lim_{x \\to 0} f(x)=0$이다. ㅁ. 함수 $f(x)$가 $x=0$에서 연속이면 $f(f(x))$도 $x=0$에서 연속이다.",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "②",
    "solution": "* ㄱ: $g(x)={f(x)+g(x)}-f(x)$이므로 극한 성질에 의해 참이다.\n* ㄴ: $y=f(x)$가 $x=0$에서 연속이면 $\\lim_{x \\to 0}|f(x)| = |\\lim_{x \\to 0}f(x)| = |f(0)|$이므로 참이다.\n* ㄷ: $f(x) < g(x)$여도 극한값은 같을 수 있으므로 거짓이다.\n* ㄹ: $f(x)=1$이면 $\\lim_{x \\to 0}\\frac{x}{1}=0$이지만 $\\lim_{x \\to 0}f(x)=1 \\ne 0$이므로 거짓이다.\n* ㅁ: 바깥함수 $f$가 $f(0)$에서 연속이라는 보장이 없으므로 거짓이다. 따라서 옳은 것은 ㄱ, ㄴ의 $2$개이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속의 뜻 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극한의 대소 관계 등호 여부, 0/f(x) 꼴 반례, 합성함수 연속 조건을 종합 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "극한의 사칙연산·대소 관계와 절댓값·합성함수의 연속 조건을 반례와 정리로 각각 판별한다.",
    "decisiveStep": "ㄱ, ㄴ만 참이고 ㄷ(등호 가능), ㄹ(f(x)=1 반례), ㅁ(f(0) 연속 미보장)이 거짓임을 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속의 뜻",
      "l4": "구간에서의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUOUS_OPERATION_JUDGMENT",
      "why": "극한과 연속성에 관한 기본 명제 참·거짓 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q07",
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_ODD_FUNC_SYMMETRY_ONE_SIDED_LIMIT",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "정의역이 $[-2,2]$인 함수 $y=f(x)$는 $0\\le x<1$에서 $f(x)=2x$, $x=1$에서 $f(1)=2$, $1<x\\le 2$에서 $f(x)=x-3$이다. 또한 정의역에 속하는 모든 실수 $x$에 대하여 $f(-x)=-f(x)$이다. $\\lim_{x \\to -1+} f(x) + \\lim_{x \\to -2+} f(x)$의 값은? [3.8점]",
    "choices": [
      "$-1$",
      "$-\\frac{1}{2}$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": "①",
    "solution": "주어진 구간별 식으로부터 $\\lim_{t \\to 1-} f(t) = 2$, $\\lim_{t \\to 2-} f(t) = -1$이다. $t=-x$로 치환하면\n\n\n* $x \\to -1+$일 때 $t \\to 1-$이므로 $\\lim_{x \\to -1+} f(x) = \\lim_{t \\to 1-} (-f(t)) = -2$\n* $x \\to -2+$일 때 $t \\to 2-$이므로 $\\lim_{x \\to -2+} f(x) = \\lim_{t \\to 2-} (-f(t)) = 1$ 따라서 구하는 값은 $-2 + 1 = -1$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간 [0,2]에서 정의된 우함수 y=f(x)의 대칭 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q08"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "t=-x 치환 시 접근 방향이 반대로 바뀜을 그래프 대칭성과 함께 처리하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "원점 대칭성 f(-x)=-f(x)와 t=-x 치환으로 음수 쪽 우극한을 [0,2] 그래프의 좌극한으로 바꾼다.",
    "decisiveStep": "-lim_{t->1-}f(t) - lim_{t->2-}f(t) = -2 - (-1) = -1을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "기함수 대칭성과 반쪽 그래프를 이용한 좌·우극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q08",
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
    "conceptClusterKey": "CC_COMPOSITE_PIECEWISE_DISCONT_3",
    "category": "함수의 연속 > 연속의 뜻",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속의 뜻",
      "한 점에서의 연속"
    ],
    "content": "함수 $$f(x)=\\begin{cases} (x-2)^2-3 & (x < 2) \\\\ 2 & (x = 2) \\\\ -(x-2)^2+3 & (x > 2) \\end{cases}$$ 에 대한 설명 중 <보기>에서 옳은 것을 모두 고른 것은? [4점]\n\n\n<보기> ㄱ. $\\lim_{x \\to 2}|f(x)| = 3$ ㄴ. $\\lim_{x \\to 3+} f(f(x)) = -3$ ㄷ. 함수 $y=f(f(x))$의 불연속점의 개수는 $3$개이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "* ㄱ: $x \\to 2-$일 때 $f(x) \\to -3$, $x \\to 2+$일 때 $f(x) \\to 3$이므로 $\\lim_{x \\to 2}|f(x)| = 3$이다. (참)\n* ㄴ: $x \\to 3+$일 때 $f(x) = -(x-2)^2+3 \\to 2-$이므로 바깥함수에 $x<2$인 식을 적용하면 $\\lim_{x \\to 3+}f(f(x)) = (2-2)^2-3 = -3$이다. (참)\n* ㄷ: $f$의 불연속점은 $x=2$뿐이므로 $f(f(x))$의 불연속 후보는 $x=2$와 $f(x)=2$인 점이다. $f(x)=2$를 풀면 $x<2$에서 $(x-2)^2=5 \\implies x=2-\\sqrt{5}$, $x>2$에서 $(x-2)^2=1 \\implies x=3$이다. 세 점 $x=2-\\sqrt{5}, 2, 3$에서 모두 좌우 극한이 달라 불연속점은 $3$개이다. (참) 따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다. 정답은 ⑤이다.",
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
    "difficultyReason": "합성함수 f(f(x))의 방향 극한과 안쪽·바깥쪽 불연속점 조건을 모두 추적해야 하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "안쪽 함수 불연속점(x=2)과 바깥 함수 불연속 입력(f(x)=2)을 모두 찾아 합성함수의 극한과 불연속점을 판정한다.",
    "decisiveStep": "f(x)=2의 해 x=2-sqrt(5), 3과 x=2에서 모두 불연속임을 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속의 뜻",
      "l4": "한 점에서의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
      "why": "구간별 불연속 함수의 합성함수 극한 및 불연속점 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q09",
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
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_EXTERNAL_POINT_TWO_TANGENTS_SUM",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "점 $(2, -1)$에서 곡선 $y=x^2-2x$에 그은 두 접선의 방정식은 $y=ax+b$, $y=cx+d$이다. $a+b+c+d$의 값은? [4점]",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "접점을 $(t, t^2-2t)$라 하면 $y'=2x-2$이므로 접선의 방정식은 $y-(t^2-2t)=(2t-2)(x-t)$이다. 이 직선이 점 $(2, -1)$을 지나므로 $$-1 - (t^2-2t) = (2t-2)(2-t) \\implies t^2 - 4t + 3 = (t-1)(t-3) = 0$$ 이다.\n\n\n* $t=1$일 때: 접선은 $y = -1$\n* $t=3$일 때: 접선은 $y - 3 = 4(x-3) \\iff y = 4x - 9$ 따라서 $a+b+c+d = (0-1) + (4-9) = -6$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "곡선 밖의 점 조건으로 접점 좌표 t의 이차방정식을 풀어 두 접선을 구하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "곡선 위의 접점 (t, t^2-2t)에서 접선 식을 세우고 (2,-1)을 대입해 두 접점을 구한다.",
    "decisiveStep": "(t-1)(t-3)=0으로 두 접선 y=-1, y=4x-9를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "곡선 밖의 점에서 그은 두 접선의 방정식 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q10",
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
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_TANGENT_PRODUCT_RULE_AT_ROOT",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "곡선 $y=(x+1)(x^2-10)$ 위의 $x=-1$인 점에서의 접선이 점 $(-2, a)$를 지날 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$f(x)=(x+1)(x^2-10)$이라 하면 $f(-1)=0$이다. 곱의 미분법에 의해 $f'(x)=(x^2-10)+2x(x+1)$이므로 $x=-1$에서의 접선의 기울기는 $f'(-1)=1-10+0=-9$이다. 따라서 접선의 방정식은 $y=-9(x+1)$이고, 점 $(-2, a)$를 대입하면 $a = -9(-2+1) = 9$이다. 정답은 ④이다.",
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
    "difficultyReason": "곱으로 주어진 삼차함수의 접선 기울기를 구해 지나는 점의 y좌표를 계산하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "곱의 미분법으로 f'(-1)=-9를 구하고 접선 y=-9(x+1)에 x=-2를 대입한다.",
    "decisiveStep": "f'(-1)=-9에서 접선 y=-9(x+1)을 구하고 a=9를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "곱의 미분법을 이용한 접선의 방정식과 지나는 점의 좌표 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q11",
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
    "variationType": "CONTEXT",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_SQUARED_FUNC_DECREASE_INTERVAL",
    "category": "도함수의 활용(2) > 증가·감소와 극값",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "증가·감소와 극값",
      "증감표"
    ],
    "content": "$a<b<c<d<e<f<g$인 실수에 대하여 다항함수 $y=f(x)$와 도함수 $f'(x)$의 부호가 다음과 같다. 다음 중 함수 $y=(f(x))^2$이 감소하는 구간은? [4.6점]\n\n| 구간 | $f(x)$의 부호 | $f'(x)$의 부호 |\n|:---:|:---:|:---:|\n| $a<x<b$ | $+$ | $+$ |\n| $c<x<d$ | $-$ | $-$ |\n| $d<x<e$ | $-$ | $-$ |\n| $e<x<f$ | $-$ | $+$ |\n| $x>g$ | $+$ | $+$ |",
    "choices": [
      "$a < x < b$",
      "$c < x < d$",
      "$d < x < e$",
      "$e < x < f$",
      "$x > g$"
    ],
    "answer": "④",
    "solution": "$g(x)=(f(x))^2$이라 하면 $g'(x) = 2f(x)f'(x)$이므로 $g(x)$가 감소하려면 $f(x)$와 $f'(x)$의 부호가 서로 달라야 한다. 표에서 각 구간의 부호를 확인하면\n\n\n* $a < x < b$: $f(x) > 0, f'(x) > 0 \\implies g'(x) > 0$ (증가)\n* $c < x < d$: $f(x) < 0, f'(x) < 0 \\implies g'(x) > 0$ (증가)\n* $d < x < e$: $f(x) < 0, f'(x) < 0 \\implies g'(x) > 0$ (증가)\n* $e < x < f$: $f(x) < 0, f'(x) > 0 \\implies g'(x) < 0$ (감소)\n* $x > g$: $f(x) > 0, f'(x) > 0 \\implies g'(x) > 0$ (증가) 따라서 감소하는 구간은 $e < x < f$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "다항함수 y=f(x)의 부호·증감과 {f(x)}^2 감소 구간 판별용 좌표평면 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q12"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱함수 도함수 2f(x)f'(x)의 부호를 그래프의 함숫값 부호와 증감으로 동시에 판독하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "{f(x)^2}' = 2f(x)f'(x) < 0 조건을 그래프에서 함숫값 부호와 접선 기울기 부호가 반대인 구간으로 판독한다.",
    "decisiveStep": "e<x<f에서 f(x)<0이고 f'(x)>0이어서 2f(x)f'(x)<0임을 판별한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "증가·감소와 극값",
      "l4": "증감표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY",
      "templateKey": "TPL_MONOTONICITY_DIRECT",
      "why": "도함수 부호 판별을 통한 합성 제곱함수의 감소 구간 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q12",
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
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_INF_RADICAL_AND_RATIONAL_LIMIT_POLY",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "다항함수 $f(x)$가 다음 조건을 만족시킬 때, $f(1)$의 값은? [4.6점]\n\n\n(가) 모든 실수 $a$에 대하여 $\\lim_{x \\to a}\\frac{f(x)-3x}{x^2-9}$의 값이 존재한다. (나) $\\lim_{x \\to \\infty}(\\sqrt{f(x)}-2x+1)$의 값이 존재한다.",
    "choices": [
      "$-33$",
      "$-31$",
      "$-29$",
      "$-27$",
      "$-25$"
    ],
    "answer": "③",
    "solution": "조건 (나)에서 극한값이 유한하려면 $\\sqrt{f(x)}$의 최고차항이 $2x$여야 하므로 $f(x)$는 최고차항이 $4x^2$인 이차함수이다. $f(x) = 4x^2+bx+c$라 두자. 조건 (가)에서 $a=3, -3$일 때 분모 $x^2-9 \\to 0$이므로 분자도 $0$으로 수렴해야 한다.\n\n\n* $a=3$: $f(3)-9 = 36+3b+c-9 = 0 \\implies 3b+c = -27$\n* $a=-3$: $f(-3)+9 = 36-3b+c+9 = 0 \\implies -3b+c = -45$ 두 식을 더하면 $2c = -72 \\implies c = -36$이고, $3b = 9 \\implies b = 3$이다. 따라서 $f(x) = 4x^2+3x-36$이므로 $f(1) = 4+3-36 = -29$이다. 정답은 ③이다.",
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
    "difficultyReason": "무리식 무한대 극한으로 차수·최고차항을 잡고 두 분모 영점 조건으로 연립방정식을 푸는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "무한대 극한으로 f(x)=4x^2+bx+c를 정하고 x=±3의 0/0꼴 조건을 연립해 계수를 구한다.",
    "decisiveStep": "f(3)=9, f(-3)=-9를 연립해 b=3, c=-36을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "무한대와 유한점 극한 수렴 조건을 이용한 다항함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q13",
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
    "hold": ""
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_INTERSECTION_COUNT_QUAD_CONT",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "실수 $t$에 대하여 직선 $y=t$가 곡선 $y=|x^2-4x|$와 만나는 점의 개수를 $f(t)$라 하자. 최고차항의 계수가 $1$인 이차함수 $g(t)$에 대하여 함수 $f(t)g(t)$가 모든 실수 $t$에서 연속일 때, $\\lim_{t \\to 4-} f(t) + g(6)$의 값은? [4.6점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "곡선 $y=|x^2-4x|$는 $x=0, 4$에서 $x$축과 만나고 $x=2$에서 극댓값 $4$를 가지므로 교점 개수 함수 $f(t)$는 $$f(t) = \\begin{cases} 0 & (t < 0) \\\\ 2 & (t = 0) \\\\ 4 & (0 < t < 4) \\\\ 3 & (t = 4) \\\\ 2 & (t > 4) \\end{cases}$$ 이다. $f(t)$는 $t=0$과 $t=4$에서 불연속이므로 $f(t)g(t)$가 실수 전체에서 연속이 되려면 $g(0)=g(4)=0$이어야 한다. 따라서 $g(t)=t(t-4)$이다. 그러므로 $\\lim_{t \\to 4-} f(t) + g(6) = 4 + 6(6-4) = 4 + 12 = 16$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "절댓값 이차함수와 수평선의 교점 개수 함수를 작성하고 불연속점 0, 4를 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "y=|x^2-4x|와 y=t의 교점 개수 f(t)의 불연속점 t=0, 4를 g(t)의 근으로 둔다.",
    "decisiveStep": "불연속점 0, 4에서 g(t)=t(t-4)를 결정하고 lim_{t->4-}f(t)=4를 더한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUOUS_OPERATION_JUDGMENT",
      "why": "교점 개수 함수의 불연속점을 이차함수로 상쇄하는 연속 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q14",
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
    "hold": ""
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "CC_SUBADDITIVE_BOUND_SQUEEZE_LINEAR",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "함수 $f(x)$가 모든 실수 $x, y$에 대하여 $f(x+y) \\ge f(x)+f(y)$, $f(x) \\ge 2x$를 만족시킬 때, $f'(4)+f(0)$의 값은? [4.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "첫 번째 부등식에 $x=y=0$을 대입하면 $f(0) \\ge 2f(0) \\implies f(0) \\le 0$이고, 두 번째 부등식에서 $f(0) \\ge 0$이므로 $f(0)=0$이다. 이제 $y=-x$를 대입하면 $0 = f(0) \\ge f(x)+f(-x)$이다. 한편 $f(x) \\ge 2x$, $f(-x) \\ge -2x$이므로 $f(x)+f(-x) \\ge 0$이다. 따라서 등호가 성립하여 모든 실수 $x$에 대해 $f(x)=2x$이다. 그러므로 $f'(4)+f(0) = 2 + 0 = 2$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=-x를 대입해 두 부등식이 서로 맞물려 등호만 남음을 추론해야 하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "x=y=0으로 f(0)=0을 구한 뒤 y=-x 대입과 부등식 샌드위치로 f(x)=2x를 강제한다.",
    "decisiveStep": "0 >= f(x)+f(-x) >= 2x-2x = 0으로부터 f(x)=2x를 도출한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "부등식 함수방정식으로부터 일차함수 유일 결정 후 미분계수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": "함수방정식",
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
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_RECIPROCAL_ARG_ABS_LIMIT_QUAD",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "최고차항의 계수가 $1$인 이차함수 $f(x)$가 $\\lim_{x \\to 0}|x|\\left(f\\left(\\frac{1}{x}\\right)-f\\left(-\\frac{1}{x}\\right)\\right)=k$, $\\lim_{x \\to \\infty}f\\left(\\frac{1}{x}\\right)=5$를 만족시킬 때, $f(2)$의 값은? (단, $k$는 상수이다.) [5.5점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$f(x)=x^2+ax+b$라 두면 $f\\left(\\frac{1}{x}\\right)-f\\left(-\\frac{1}{x}\\right) = \\frac{2a}{x}$이다. 따라서 첫 번째 극한은 $\\lim_{x \\to 0} 2a\\frac{|x|}{x} = k$가 되는데, $x \\to 0+$에서 $2a$, $x \\to 0-$에서 $-2a$이므로 극한이 존재하려면 $a=0$이어야 한다. 두 번째 조건에서 $x \\to \\infty$일 때 $\\frac{1}{x} \\to 0$이므로 $f(0) = b = 5$이다. 따라서 $f(x)=x^2+5$이고 $f(2)=4+5=9$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1/x 치환과 |x|/x의 좌·우극한 일치 조건을 결합해 일차항 계수 0을 도출하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "f(x)=x^2+ax+b를 대입해 첫 극한의 좌·우극한 일치 조건으로 a=0, 둘째 극한으로 b=5를 구한다.",
    "decisiveStep": "lim_{x->0} 2a|x|/x 존재 조건에서 a=0, f(0)=5에서 f(x)=x^2+5를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "절댓값 극한 존재 조건과 무한대 치환 극한으로 이차함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q16",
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
    "hold": ""
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_INVERSE_3_INTERSECTIONS_DECREASING",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "함수 $$f(x)=\\begin{cases} ax+b & (x < 1) \\\\ cx^2+dx & (x \\ge 1) \\end{cases}$$ 이 실수 전체의 집합에서 연속이고 역함수를 갖는다. 함수 $y=f(x)$의 그래프와 역함수 $y=f^{-1}(x)$의 그래프의 교점의 개수가 $3$이고, 그 교점의 $x$좌표가 각각 $-2, 1, 2$일 때, $3a+3b-c$의 값은? (단, $a, b, c, d$는 상수이고 $c < 0$이다.) [5.5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$f$가 연속이고 역함수를 가지며 $c<0$이므로 $f$는 실수 전체에서 순감소해야 한다. 순감소 함수와 역함수의 교점은 $y=x$ 위의 고정점 $1$개와 $y=x$에 대칭인 한 쌍으로 이루어진다. 교점의 $x$좌표가 $-2, 1, 2$이므로 $y=x$ 위의 고정점은 $(1, 1)$이고, 나머지 두 교점은 $(-2, 2)$와 $(2, -2)$이다.\n\n\n* $x \\ge 1$에서 $f(1)=c+d=1$, $f(2)=4c+2d=-2$를 연립하면 $c=-2$, $d=3$이다. (대칭축 $x=\\frac{3}{4} < 1$이므로 $[1, \\infty)$에서 순감소한다.)\n* $x < 1$에서 연속성으로 $a+b=f(1)=1$이고 $f(-2)=-2a+b=2$이므로 $a=-\\frac{1}{3}$, $b=\\frac{4}{3}$이다. 따라서 $3a+3b-c = 3(a+b)-c = 3(1)-(-2) = 5$이다. 정답은 ④이다.",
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
    "difficultyReason": "감소함수의 역함수 교점 구조를 파악해 고정점과 대칭쌍을 분류하고 계수를 연립하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "순감소 함수와 역함수의 3교점이 고정점 (1,1)과 대칭쌍 (-2,2),(2,-2)임을 파악해 계수를 구한다.",
    "decisiveStep": "f(1)=1, f(2)=-2에서 c=-2, d=3을 구하고 a+b=1을 이용해 3(1)-(-2)=5를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "역함수를 갖는 구간별 연속함수의 교점 대칭성 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": "역함수",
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
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_SANDWICH_TANGENCY_AT_1_CUBIC",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "최고차항의 계수가 $1$인 다항함수 $f(x)$가 다음 조건을 만족시킬 때, $f(2)$의 값은? [5.5점]\n\n\n(가) $f(0)=-3$ (나) 모든 양의 실수 $x$에 대하여 $6x-6 \\le f(x) \\le 2x^3-2$",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "③",
    "solution": "조건 (나)에 $x=1$을 대입하면 $0 \\le f(1) \\le 0$이므로 $f(1)=0$이다. 또한 $h(x)=f(x)-(6x-6)$은 $x>0$에서 $h(x) \\ge 0$이고 $h(1)=0$이므로 $x=1$에서 극솟값을 가져 $h'(1)=0$, 즉 $f'(1)=6$이다. $x \\to \\infty$에서 $f(x) \\le 2x^3-2$이고 최고차항 계수가 $1$이므로 $f$는 $3$차 이하의 다항함수이다. 일차($x-3$)와 이차($x^2+2x-3$)는 $f'(1)=6$을 만족하지 않으므로 $f(x)=x^3+ax^2+bx-3$이다.\n\n\n* $f(1)=0 \\implies 1+a+b-3=0 \\implies a+b=2$\n* $f'(1)=6 \\implies 3+2a+b=6 \\implies 2a+b=3$ 연립하면 $a=1$, $b=1$이므로 $f(x)=x^3+x^2+x-3$이고 $f(2)=8+4+2-3=11$이다. 정답은 ③이다.",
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
    "difficultyReason": "두 다항식 사이의 부등식으로부터 차수 제한과 x=1에서의 접선 조건을 추론해야 하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "부등식 양쪽 경계가 x=1에서 0이므로 f(1)=0과 접선 조건 f'(1)=6을 도출해 삼차함수를 결정한다.",
    "decisiveStep": "f(1)=0, f'(1)=6과 f(0)=-3을 연립해 f(x)=x^3+x^2+x-3을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "부등식 접촉점에서의 극솟값 조건을 이용한 다항함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q18",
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
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_QUARTIC_TO_LINE_AB_MIN_AREA",
    "category": "도함수의 활용(2) > 최대·최소",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "최대·최소",
      "도형 활용"
    ],
    "content": "두 점 $\\mathrm{A}(2, -10)$, $\\mathrm{B}(4, -2)$와 곡선 $f(x)=\\frac{1}{2}x^4-3x^2+4$ 위의 임의의 점 $\\mathrm{P}$에 대하여 삼각형 $\\mathrm{ABP}$의 넓이의 최솟값은? [5.5점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "두 점 $\\mathrm{A}(2,-10), \\mathrm{B}(4,-2)$에 대해 $\\overline{\\mathrm{AB}} = \\sqrt{2^2+8^2} = 2\\sqrt{17}$이고, 직선 $\\mathrm{AB}$의 방정식은 $4x-y-18=0$이다. 곡선 위의 점 $\\mathrm{P}(x, f(x))$에서 직선 $\\mathrm{AB}$까지의 거리는 $\\frac{|4x-f(x)-18|}{\\sqrt{17}}$이므로 삼각형 $\\mathrm{ABP}$의 넓이는 $$S(x) = \\frac{1}{2} \\cdot 2\\sqrt{17} \\cdot \\frac{|f(x)-4x+18|}{\\sqrt{17}} = |g(x)|$$ 이다. 여기서 $g(x) = f(x)-4x+18 = \\frac{1}{2}x^4-3x^2-4x+22$라 두면 $g'(x)=2x^3-6x-4 = 2(x-2)(x+1)^2$이므로 $g(x)$는 $x=2$에서 최솟값 $$g(2) = 8 - 12 - 8 + 22 = 10 > 0$$ 을 갖는다. 따라서 넓이의 최솟값은 $10$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "사차곡선 y=f(x)와 두 점 A(2,-10), B(4,-2)가 이루는 삼각형 넓이 최댓값 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q19"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선 사이 거리를 사차함수로 세워 도함수의 인수분해 (x-2)(x+1)^2로 최솟값을 구하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "고정 선분 AB의 길이와 점과 직선 사이 거리로 넓이를 |g(x)|로 나타내고 도함수로 최솟값을 구한다.",
    "decisiveStep": "g'(x)=2(x-2)(x+1)^2에서 x=2일 때 최솟값 g(2)=10을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "최대·최소",
      "l4": "도형 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MAX_MIN",
      "templateKey": "TPL_MODELED_QUANTITY_OPTIMIZATION",
      "why": "사차곡선 위의 점과 고정 두 점이 이루는 삼각형 넓이 최적화"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q19",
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
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_FUNC_EQ_DERIV_MINUS_2XY",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "<서술형1> 미분가능한 함수 $f(x)$가 임의의 실수 $x, y$에서 다음 등식을 만족시킨다. $$f(x+y)=f(x)+f(y)-2xy$$ $f'(0)=4$일 때, $f'(4)$의 값을 구하는 풀이 과정과 답을 서술하시오. [6점]",
    "choices": [],
    "answer": "-4",
    "solution": "주어진 식에 $x=y=0$을 대입하면 $f(0)=0$이다. 도함수의 정의에 의하여 $$f'(x) = \\lim_{h \\to 0} \\frac{f(x+h)-f(x)}{h} = \\lim_{h \\to 0} \\frac{f(h)-2xh}{h} = f'(0) - 2x$$ 이다. $f'(0)=4$이므로 $f'(x) = 4 - 2x$이고, 따라서 $f'(4) = 4 - 2(4) = -4$이다. 정답은 $-4$이다.",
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
    "difficultyReason": "함수방정식에 도함수의 정의를 직접 적용해 도함수 식을 유도하고 값을 구하는 중급 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "도함수의 정의에 함수방정식 f(x+h)-f(x)=f(h)-2xh를 대입해 f'(x)=f'(0)-2x를 유도한다.",
    "decisiveStep": "f'(x)=4-2x에 x=4를 대입해 -4를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분가능한 함수방정식에서 도함수를 유도하는 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": "함수방정식",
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
    "conceptClusterKey": "CC_CONT_RATIONAL_PARAM_RATIO_B_OVER_A",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "<서술형2> 함수 $$f(x)=\\begin{cases} \\frac{3x^2+ax-b}{x-a} & (x \\ne a) \\\\ b & (x = a) \\end{cases}$$ 가 모든 실수 $x$에서 연속일 때, 상수 $a, b$에 대하여 $\\frac{b}{a}$의 값을 구하는 풀이 과정과 답을 서술하시오. (단, $a \\ne 0$) [7점]",
    "choices": [],
    "answer": "7",
    "solution": "$x=a$에서 연속이려면 $\\lim_{x \\to a} \\frac{3x^2+ax-b}{x-a} = b$여야 한다. 분모가 $0$으로 수렴하므로 분자도 $0$으로 수렴해야 한다. $$3a^2 + a^2 - b = 0 \\implies b = 4a^2$$ 이때 $3x^2+ax-4a^2 = (x-a)(3x+4a)$이므로 $x \\ne a$에서 약분하면 $$\\lim_{x \\to a}(3x+4a) = 7a = b$$ 이다. $7a = 4a^2$이고 $a \\ne 0$이므로 $a = \\frac{7}{4}$, $b = \\frac{49}{4}$이다. 따라서 $\\frac{b}{a} = 7$이다. 정답은 $7$이다.",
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
    "difficultyReason": "문자로 된 경계 x=a에서 0/0꼴 인수분해와 함숫값 일치 조건을 연립하는 중급 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "0/0꼴 조건으로 b=4a^2을 구하고 (x-a)를 약분한 극한 7a와 b를 같게 놓아 b/a를 구한다.",
    "decisiveStep": "b=4a^2 대입 후 인수분해·약분으로 7a=b를 얻어 b/a=7을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_FACTOR_CONDITION",
      "why": "0/0꼴 연속 조건으로 미지수 비율 구하기 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q21",
      "format": "서답형",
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
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_PARABOLA_TWO_TANGENTS_XINT_MIN",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "<서술형3> 양수 $k$에 대하여 곡선 $f(x)=x^2-2kx+3k^2+4$가 $y$축과 만나는 점을 $\\mathrm{P}$, 직선 $x=2k$와 만나는 점을 $\\mathrm{Q}$라고 하자. 두 점 $\\mathrm{P, Q}$에서의 이 곡선에 대한 접선이 $x$축과 만나는 점을 각각 $\\mathrm{A, B}$라고 할 때, 선분 $\\mathrm{AB}$의 길이의 최솟값을 구하는 풀이 과정과 답을 서술하시오. [7점]",
    "choices": [],
    "answer": "4",
    "solution": "$f'(x) = 2x-2k$이고, $\\mathrm{P}(0, 3k^2+4)$, $\\mathrm{Q}(2k, 3k^2+4)$이다.\n\n\n* 점 $\\mathrm{P}$에서의 접선은 기울기가 $f'(0)=-2k$이므로 $y - (3k^2+4) = -2kx$이다. $y=0$을 대입하면 $\\mathrm{A}$의 $x$좌표는 $\\frac{3k^2+4}{2k}$이다.\n* 점 $\\mathrm{Q}$에서의 접선은 기울기가 $f'(2k)=2k$이므로 $y - (3k^2+4) = 2k(x-2k)$이다. $y=0$을 대입하면 $\\mathrm{B}$의 $x$좌표는 $2k - \\frac{3k^2+4}{2k} = \\frac{k^2-4}{2k}$이다. 따라서 선분 $\\mathrm{AB}$의 길이는 $$\\overline{\\mathrm{AB}} = \\left|\\frac{3k^2+4}{2k} - \\frac{k^2-4}{2k}\\right| = \\frac{2k^2+8}{2k} = k + \\frac{4}{k}$$ 이다. $k > 0$이므로 산술·기하 평균의 관계에 의해 $k + \\frac{4}{k} \\ge 2\\sqrt{k \\cdot \\frac{4}{k}} = 4$ (등호는 $k=2$일 때 성립)이므로 최솟값은 $4$이다. 정답은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 k로 두 접선의 x절편을 계산하고 길이 식에 산술·기하 평균을 적용하는 중상 서술형 문항이다.",
    "level": "중상",
    "primaryMethod": "P, Q에서의 두 접선의 x절편을 k로 나타낸 뒤 선분 AB=k+4/k에 산술·기하 평균을 적용한다.",
    "decisiveStep": "AB = k + 4/k >= 4 (k=2일 때 등호)를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "대칭 두 점의 접선 x절편 거리 최솟값 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_수학II_유사_Q22",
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
    "hold": ""
  }
];
