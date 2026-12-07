/* 2022학년도 효천고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "22_효천고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "22_효천고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "22_효천고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/22_효천고_2학기_중간_고2_수학II.js",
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
    "points": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_BASIC_LIMIT_TRUE_FALSE_CHOICE",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "다음 중 옳은 것은? [2점]",
    "choices": [
      "$\\lim_{x \\to \\infty}(x^2+3)=3$",
      "$\\lim_{x \\to 2}(3x-1)=5$",
      "$\\lim_{x \\to 4}\\left(4-\\frac{1}{x-3}\\right)=4$",
      "$\\lim_{x \\to -\\infty}(2-x)=0$",
      "$\\lim_{x \\to \\infty}\\frac{1}{x+2}=\\infty$"
    ],
    "answer": "②",
    "solution": "* ① $\\lim_{x \\to \\infty}(x^2+3)=\\infty$ (거짓)\n* ② $\\lim_{x \\to 2}(3x-1)=3(2)-1=5$ (참)\n* ③ $\\lim_{x \\to 4}\\left(4-\\frac{1}{x-3}\\right)=4-1=3$ (거짓)\n* ④ $\\lim_{x \\to -\\infty}(2-x)=\\infty$ (거짓)\n* ⑤ $\\lim_{x \\to \\infty}\\frac{1}{x+2}=0$ (거짓) 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식과 분수식의 극한을 직접 대입과 무한대 성질로 판별하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "다항식·유리식의 극한값을 대입 또는 무한대 발산 판정으로 구해 참인 보기를 찾는다.",
    "decisiveStep": "lim_{x->2}(3x-1)=5만 참임을 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECT_SUBSTITUTION",
      "why": "기본 극한값 계산 참·거짓 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q01",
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
    "points": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_INF_QUADRATIC_RATIO_3",
    "category": "함수의 극한 > 무한대에서의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "무한대에서의 극한",
      "다항·유리함수"
    ],
    "content": "$\\lim_{x \\to \\infty}\\frac{3x^2-x+4}{x^2+2x-1}$의 값은? [2점]",
    "choices": [
      "$0$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{2}$",
      "$3$",
      "$\\infty$"
    ],
    "answer": "④",
    "solution": "분자·분모를 $x^2$으로 나누면 $\\lim_{x \\to \\infty}\\frac{3-\\frac{1}{x}+\\frac{4}{x^2}}{1+\\frac{2}{x}-\\frac{1}{x^2}} = \\frac{3}{1} = 3$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무한대에서의 극한 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자·분모가 모두 이차식인 무한대 극한의 최고차항 계수비를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분자·분모를 최고차항 x^2으로 나누어 계수비를 구한다.",
    "decisiveStep": "최고차항 계수비 3/1 = 3을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "무한대에서의 극한",
      "l4": "다항·유리함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "무한대에서의 동차 유리식 극한"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q02",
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
    "hold": "",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
    "rpmPrimaryRecordId": "H2-M2-RPM-005"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_ROLLE_THM_QUAD_C_EQ_1",
    "category": "도함수의 활용(1) > 평균값 정리 기초",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "평균값 정리 기초",
      "기울기 조건"
    ],
    "content": "함수 $f(x)=x^2-2x$에 대하여 닫힌구간 $[0, 2]$에서 롤의 정리를 만족시키는 실수 $c$의 값은? [2.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$f(0)=f(2)=0$이고 $f'(x)=2x-2$이므로 $f'(c)=2c-2=0$에서 $c=1 \\in (0, 2)$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평균값 정리 기초 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "롤의 정리에 따라 f'(c)=0을 만족하는 일차방정식을 푸는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "f'(c)=2c-2=0을 풀어 열린구간 (0, 2) 안의 실수 c를 구한다.",
    "decisiveStep": "2c - 2 = 0에서 c = 1을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "평균값 정리 기초",
      "l4": "기울기 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "이차함수에서 롤의 정리를 만족하는 c 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q03",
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
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "CC_FACTOR_CANCEL_LIMIT_AT_2",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "$\\lim_{x \\to 2}\\frac{x^2+x-6}{x-2}$의 값은? [3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$\\lim_{x \\to 2}\\frac{(x-2)(x+3)}{x-2} = \\lim_{x \\to 2}(x+3) = 5$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식을 인수분해하여 분모를 약분한 뒤 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분자 x^2+x-6을 (x-2)(x+3)으로 인수분해해 약분한 뒤 x=2를 대입한다.",
    "decisiveStep": "(x+3)에 x=2를 대입해 5를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_FACTOR_CANCEL",
      "why": "0/0꼴 유리식 극한의 인수분해 및 약분"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q04",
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
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_FACTOR_CANCEL",
    "rpmPrimaryRecordId": "H2-M2-RPM-002"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "CC_GRAPH_READ_R1_L3_V5",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "함수 $f(x)=\\begin{cases}0 & (x\\le 1)\\\\ \\dfrac{3x-5}{2} & (1<x<3)\\\\ 2 & (x\\ge3)\\end{cases}$에 대하여 $\\lim_{x \\to 1+}f(x) + \\lim_{x \\to 3-}f(x) + f(5)$의 값은? [3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "구간별 식에서 $\\lim_{x \\to 1+}f(x) = -1$, $\\lim_{x \\to 3-}f(x) = 2$, $f(5) = 2$이므로 구하는 합은 $-1 + 2 + 2 = 3$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 구간별 식과 경계 부호가 완전하다. 풀이 전에 극한값을 그림에 넣지 않았다."
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_효천고_2학기_중간_고2_수학II_유사/q5-solution.plan.json"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "열린 점과 채워진 점을 구분해 세 값을 읽어 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "그래프에서 x=1 우극한(-1), x=3 좌극한(2), 함숫값 f(5)(2)를 읽어 더한다.",
    "decisiveStep": "-1 + 2 + 2 = 3을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "그래프에서 우극한, 좌극한, 함숫값 읽기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q05",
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
    "rpmPrimaryRecordId": "H2-M2-RPM-001",
    "solutionImage": "assets/images/22_효천고_2학기_중간_고2_수학II_유사/q5-solution.svg",
    "solutionImageAlt": "x=1에는 실제 값 0의 닫힌 점과 오른쪽 극한 −1의 열린 점이 있다. x=3에 왼쪽과 오른쪽 조각이 같은 높이 2로 이어지고 x=5에서도 높이 2이다.",
    "solutionImageSize": "medium"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "CC_SQUEEZE_THM_LINEAR_RATIONAL_HALF",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "함수 $f(x)$가 모든 $x\\ge0$에 대하여 $\\frac{x}{2x+3} \\le f(x) \\le \\frac{x+2}{2x+5}$를 만족시킬 때, $\\lim_{x \\to \\infty}f(x)$의 값은? [3점]",
    "choices": [
      "$1$",
      "$\\frac{1}{2}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{5}$"
    ],
    "answer": "②",
    "solution": "$\\lim_{x \\to \\infty}\\frac{x}{2x+3} = \\frac{1}{2}$이고 $\\lim_{x \\to \\infty}\\frac{x+2}{2x+5} = \\frac{1}{2}$이므로 극한의 대소 관계(조임 정리)에 의해 $\\lim_{x \\to \\infty}f(x) = \\frac{1}{2}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝 일차유리식의 무한대 극한이 같음을 이용해 바로 극한값을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "양쪽 유리함수의 x->∞ 극한이 모두 1/2로 같음을 보여 조임 정리를 적용한다.",
    "decisiveStep": "양 끝 극한이 1/2로 일치함을 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "부등식 양 끝 유리함수의 극한 일치를 이용한 조임 정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q06",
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
    "hold": "",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_OPERATION_LAWS",
    "rpmPrimaryRecordId": "H2-M2-RPM-003"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_SIGN_CHART_CUBIC_EXTREMA_ERROR",
    "category": "도함수의 활용(2) > 증가·감소와 극값",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "증가·감소와 극값",
      "증감표"
    ],
    "content": "함수 $f(x)=2x^3-3x^2+2$의 극값을 구하는 과정이다. 다음 증감표의 ①~⑤에 들어갈 것으로 틀린 것은? [3점]\n\n<table class='archive-table' style='width:100%;border-collapse:collapse;text-align:center;margin:8px 0;'><tr><th style='border:1px solid #888;padding:3px 2px;'>$x$</th><th style='border:1px solid #888;padding:3px 2px;'>$\\cdots$</th><th style='border:1px solid #888;padding:3px 2px;'>$0$</th><th style='border:1px solid #888;padding:3px 2px;'>$\\cdots$</th><th style='border:1px solid #888;padding:3px 2px;'>$1$</th><th style='border:1px solid #888;padding:3px 2px;'>$\\cdots$</th></tr><tr><td style='border:1px solid #888;padding:3px 2px;'>$f'(x)$</td><td style='border:1px solid #888;padding:3px 2px;'>①</td><td style='border:1px solid #888;padding:3px 2px;'>$0$</td><td style='border:1px solid #888;padding:3px 2px;'>$-$</td><td style='border:1px solid #888;padding:3px 2px;'>②</td><td style='border:1px solid #888;padding:3px 2px;'>$+$</td></tr><tr><td style='border:1px solid #888;padding:3px 2px;'>$f(x)$</td><td style='border:1px solid #888;padding:3px 2px;'>$\\nearrow$</td><td style='border:1px solid #888;padding:3px 2px;'>$2$</td><td style='border:1px solid #888;padding:3px 2px;'>③</td><td style='border:1px solid #888;padding:3px 2px;'>④</td><td style='border:1px solid #888;padding:3px 2px;'>⑤</td></tr></table>",
    "choices": [
      "$+$",
      "$0$",
      "$\\searrow$",
      "$2$",
      "$\\nearrow$"
    ],
    "answer": "④",
    "solution": "$f'(x)=6x^2-6x=6x(x-1)$이므로 $x<0$에서 $f'(x)>0$($+$), $0<x<1$에서 $f'(x)<0$($-$), $x>1$에서 $f'(x)>0$($+$)이다. 따라서 ①은 $+$, ②는 $0$, ③은 $\\searrow$, ⑤는 $\\nearrow$이고, 극솟값 $f(1)=2-3+2=1$이므로 ④는 $2$가 아니라 $1$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증가·감소와 극값 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차함수의 도함수 부호와 극값 계산으로 증감표를 완성해 틀린 항을 찾는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "도함수 f'(x)=6x(x-1)의 부호와 극솟값 f(1)=1을 계산해 증감표 빈칸의 오류를 찾는다.",
    "decisiveStep": "극솟값 f(1)=2-3+2=1이므로 ④가 2가 아님을 확인한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "증가·감소와 극값",
      "l4": "증감표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY",
      "templateKey": "TPL_MONOTONICITY_DIRECT",
      "why": "삼차함수 증감표의 도함수 부호 및 극값 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": "극소",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY",
    "templateKey": "TPL_MONOTONICITY_DIRECT",
    "rpmPrimaryRecordId": "H2-M2-RPM-023"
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
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_TANGENT_COEFF_SUM_AT_1",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "곡선 $y=x^3-3x^2+1$ 위의 점 $(1, a)$에서의 접선의 방정식이 $y=mx+n$일 때, 세 상수 $a, m, n$에 대하여 $a+m+n$의 값은? [3.5점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "②",
    "solution": "$a = 1-3+1 = -1$이고 $y'=3x^2-6x$에서 $m = 3-6 = -3$이다. 접선이 점 $(1, -1)$을 지나므로 $y+1 = -3(x-1) \\iff y = -3x+2$, 즉 $n=2$이다. 따라서 $a+m+n = -1-3+2 = -2$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점의 y좌표와 미분계수를 구해 직선 방정식을 세우는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "x=1 함숫값 a와 미분계수 m을 구한 뒤 접선의 방정식 절편 n을 계산해 더한다.",
    "decisiveStep": "a=-1, m=-3에서 y=-3x+2(n=2)를 구해 합 -2를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "삼차곡선 위의 점에서의 접선 방정식 계수 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q08",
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
    "conceptClusterKey": "CC_POINT_CONT_PARAM_X_EQ_5",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "함수 $$f(x)=\\begin{cases} \\frac{x^2-ax+5}{x-5} & (x \\ne 5) \\\\ b & (x = 5) \\end{cases}$$ 가 모든 실수 $x$에서 연속이 되도록 하는 상수 $a, b$의 합 $a+b$는? [4점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "$x=5$에서 연속이려면 $\\lim_{x \\to 5} f(x) = b$여야 한다. 분모 $x-5 \\to 0$이므로 분자도 $0$으로 수렴해 $25-5a+5=0 \\implies a=6$이다. 이때 $x^2-6x+5=(x-1)(x-5)$이므로 $b = \\lim_{x \\to 5}(x-1) = 4$이다. 따라서 $a+b = 6+4 = 10$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0/0꼴 조건과 인수분해·약분으로 두 상수 a, b를 구하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "x=5에서 분자 0 조건으로 a=6을 구하고 약분 극한으로 b=4를 구한다.",
    "decisiveStep": "25-5a+5=0에서 a=6, (x-1)의 x->5 극한으로 b=4를 얻는다.",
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
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q09",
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
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "CC_IVT_SIGN_CHANGE_3_ROOTS",
    "category": "함수의 연속 > 연속함수의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속함수의 성질",
      "사잇값 정리"
    ],
    "content": "연속함수 $f(x)$에 대하여 $f(-2)=-1$, $f(-1)=2$, $f(0)=1$, $f(1)=-3$, $f(2)=2$일 때, 방정식 $f(x)=0$은 열린구간 $(-2, 2)$에서 적어도 몇 개의 실근을 갖는가? [3.5점]",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "③",
    "solution": "이웃한 점의 함숫값 부호가 바뀌는 구간은 $(-2, -1)$, $(0, 1)$, $(1, 2)$의 $3$개이며 서로 겹치지 않으므로 사잇값정리에 의해 적어도 $3$개의 실근을 갖는다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속함수의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 다섯 함숫값의 부호가 바뀌는 인접 구간 개수를 세는 기초 사잇값정리 문항이다.",
    "level": "하",
    "primaryMethod": "연속인 다섯 함숫값의 부호 변화 구간 개수를 사잇값정리로 센다.",
    "decisiveStep": "(-2,-1), (0,1), (1,2) 세 구간에서 부호가 반전됨을 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속함수의 성질",
      "l4": "사잇값 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "함숫값 부호 변화를 이용한 최소 실근 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q10",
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_CHIWHAN_3G_RATIO_7",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "두 함수 $f(x), g(x)$가 $\\lim_{x \\to \\infty}g(x)=\\infty$, $\\lim_{x \\to \\infty}{f(x)-3g(x)}=2$를 만족시킬 때, $\\lim_{x \\to \\infty}\\frac{2f(x)+g(x)}{f(x)-2g(x)}$의 값은? [4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$u(x)=f(x)-3g(x)$라 두면 $\\lim_{x \\to \\infty}u(x)=2$이고 $f(x)=3g(x)+u(x)$이다. 이를 대입해 분자·분모를 $g(x)$로 나누면 $$\\lim_{x \\to \\infty}\\frac{7g(x)+2u(x)}{g(x)+u(x)} = \\lim_{x \\to \\infty}\\frac{7+2\\frac{u(x)}{g(x)}}{1+\\frac{u(x)}{g(x)}} = 7$$ 이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수렴식을 치환해 분자·분모를 발산 함수 g(x)로 나누는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "f(x)-3g(x)=u(x)로 치환해 f(x)를 소거한 뒤 발산 함수 g(x)로 분자·분모를 나눈다.",
    "decisiveStep": "(7g+2u)/(g+u)의 g->∞ 극한 7을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "발산 함수와 수렴 관계식이 주어진 분수식의 극한"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": "극한의성질",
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
    "templateKey": "TPL_LIMIT_OPERATION_LAWS",
    "rpmPrimaryRecordId": "H2-M2-RPM-003"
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_PARAM_LIMIT_QUADRATIC_MAX",
    "category": "함수의 극한 > 무한대에서의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "무한대에서의 극한",
      "다항·유리함수"
    ],
    "content": "닫힌구간 $[1, 4]$에서 정의된 함수 $f(x)$가 $f(x)=\\lim_{t \\to -\\infty}\\frac{2+xt}{1-t}(x-6)$일 때, 함수 $f(x)$의 최댓값은? [4점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$t \\to -\\infty$일 때 $\\lim_{t \\to -\\infty}\\frac{2+xt}{1-t} = \\lim_{t \\to -\\infty}\\frac{\\frac{2}{t}+x}{\\frac{1}{t}-1} = -x$이므로 $f(x) = -x(x-6) = -(x-3)^2 + 9$이다. 꼭짓점 $x=3$이 구간 $[1, 4]$에 속하므로 최댓값은 $9$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무한대에서의 극한 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "t에 대한 무한대 극한으로 함수를 먼저 확정한 뒤 닫힌구간 최댓값을 구하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "t->-∞ 극한을 먼저 계산해 f(x)=-x(x-6)을 얻고 구간 [1,4]에서 최댓값을 구한다.",
    "decisiveStep": "극한값이 -x이므로 f(x)=-(x-3)^2+9의 최댓값 9를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "무한대에서의 극한",
      "l4": "다항·유리함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "매개변수 극한으로 정의된 이차함수의 최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q12",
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
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_DERIV_DEF_SIGN_ERROR_IDENTIFY",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "곡선 $y=x^2+2x$ 위의 점 $(1, 3)$에서 접하는 접선의 기울기를 구하는 과정이다. 다음 ①~⑤ 중 처음 잘못된 단계는? [4점]\n\n\n$f(x)=x^2+2x$라 하면 구하는 접선의 기울기는 ① $= \\lim_{\\Delta x \\to 0}\\frac{f(1+\\Delta x)+f(1)}{\\Delta x}$ ② $= \\lim_{\\Delta x \\to 0}\\frac{{(1+\\Delta x)^2+2(1+\\Delta x)}-3}{\\Delta x}$ ③ $= \\lim_{\\Delta x \\to 0}\\frac{4\\Delta x + (\\Delta x)^2}{\\Delta x}$ ④ $= \\lim_{\\Delta x \\to 0}(4+\\Delta x)$ ⑤ $= 4$",
    "choices": [
      "첫 번째 등식",
      "두 번째 등식",
      "세 번째 등식",
      "네 번째 등식",
      "다섯 번째 등식"
    ],
    "answer": "①",
    "solution": "미분계수의 정의는 $f'(1) = \\lim_{\\Delta x \\to 0}\\frac{f(1+\\Delta x)-f(1)}{\\Delta x}$이다. 따라서 첫 번째 등식에서 $+f(1)$이 아니라 $-f(1)$이어야 하므로 ①이 옳지 않다. ②~⑤는 올바른 전개이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미분계수의 정의 식과 대입 전개를 단계별로 검산해 부호 오류를 찾는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "미분계수 정의의 분자 부호와 전개 과정을 단계별로 대조해 틀린 등식을 찾는다.",
    "decisiveStep": "첫 번째 등식의 +f(1)이 미분계수 정의 -f(1)에 어긋남을 확인한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분계수 정의 전개 과정의 오류 단계 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q13",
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
    "rpmPrimaryRecordId": "H2-M2-RPM-014"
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
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_DERIV_DEF_3H_AND_MINUS_2H",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "함수 $f(x)=x^3+3x^2-ax+5$가 $\\lim_{h \\to 0}\\frac{f(1+3h)-f(1-2h)}{h}=20$을 만족시킬 때, $a$의 값은? [4.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "주어진 극한은 $3f'(1) + 2f'(1) = 5f'(1) = 20$이므로 $f'(1)=4$이다. $f'(x)=3x^2+6x-a$에서 $f'(1)=9-a=4$, 즉 $a=5$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3h와 -2h 증분을 미분계수 정의로 변환해 5f'(1)=20을 푸는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "f(1)을 가감하여 극한식을 5f'(1)=20으로 정리한 뒤 도함수에 x=1을 대입한다.",
    "decisiveStep": "5f'(1) = 20에서 f'(1)=9-a=4를 풀어 a=5를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분계수 정의 차분몫 극한을 이용한 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q14",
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_SELF_REF_DERIV_AT_1_CUBIC",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "다항함수 $f(x)$가 $f(x)=2x^3-5x^2-xf'(1)$을 만족시킬 때, $f(-1)$의 값은? [4.5점]",
    "choices": [
      "$-13$",
      "$-11$",
      "$-9$",
      "$-7$",
      "$-5$"
    ],
    "answer": "③",
    "solution": "$c = f'(1)$이라 두면 $f(x)=2x^3-5x^2-cx$이고 $f'(x)=6x^2-10x-c$이다. $x=1$을 대입하면 $c = 6-10-c \\implies 2c=-4 \\implies c=-2$이다. 따라서 $f(x)=2x^3-5x^2+2x$이므로 $f(-1) = -2-5-2 = -9$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 취급한 f'(1)을 미분 후 x=1 대입으로 자기 일관 방정식을 풀어 구하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "f'(1)=c로 치환해 양변을 미분하고 x=1을 대입해 c를 구한 뒤 f(-1)을 계산한다.",
    "decisiveStep": "c = 6 - 10 - c에서 c = -2를 구해 f(-1) = -9를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "상수 f'(1)을 포함한 다항함수의 미분과 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q15",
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
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_DERIV_GRAPH_LOCAL_MIN_EQ_GLOBAL_MIN",
    "category": "도함수의 활용(2) > 최대·최소",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "다항함수 $f(x)$는 극솟값과 최솟값이 모두 존재하고 그 값이 일치한다. 다음 중 도함수 $f'(x)$가 될 수 있는 식은? (정답 $2$개) [4.5점]",
    "choices": [
      "$x$",
      "$x^2-1$",
      "$1-x^2$",
      "$(x+1)(x-1)^2$",
      "$-x^3$"
    ],
    "answer": "①, ④",
    "solution": "다항함수 $f(x)$의 극솟값과 최솟값이 모두 존재해 일치하려면 $x \\to \\pm\\infty$에서 모두 $+\\infty$로 발산하고 극솟값이 $1$개뿐이거나 가장 작은 극솟값이 전체 최솟값이어야 한다.\n\n\n* ①: $f'(x)$가 음에서 양으로 한 번 바뀌므로 $f(x)$는 이차함수 형태로 극솟값이 곧 최솟값이다. (가능)\n* ②, ③: $f'(x)$가 이차함수이므로 $f(x)$는 삼차함수가 되어 최솟값이 존재하지 않는다. (불가)\n* ④: $f'(x)$가 최고차항 계수가 양수인 삼차함수이고 왼쪽 근에서만 음에서 양으로 바뀌고 오른쪽은 접하므로 $f(x)$는 최고차항 계수가 양수인 사차함수이며 유일한 극솟값이 최솟값이다. (가능)\n* ⑤: $f'(x)$가 최고차항 계수가 음수인 삼차함수이므로 $f(x)$는 양끝에서 $-\\infty$로 발산해 최솟값이 없다. (불가) 따라서 정답은 ①, ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 선택지 다섯 식이 정확히 표기되며 그림 없이 조건을 판정할 수 있다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수·최고차항의 부호·도함수의 부호 변화만으로 풀이가 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도함수의 차수·최고차항 부호·중근 부호 유지 여부를 종합해 원함수의 전역 최솟값을 판정하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "도함수 그래프의 차수와 최고차항 부호, 영점에서의 부호 변화로부터 원함수 f(x)의 최솟값 존재 여부를 판정한다.",
    "decisiveStep": "짝수차 원함수(① 이차, ④ 양의 사차)만 최솟값이 존재함을 판별한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MAX_MIN",
      "templateKey": "TPL_FUNCTION_DOMAIN_OPTIMIZATION",
      "why": "도함수 그래프로부터 원함수의 극소·최소 일치 여부 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": "극소",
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
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_DERIV_GRAPH_ODD_SYM_EXTREMA_MAX",
    "category": "도함수의 활용(2) > 증가·감소와 극값",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "증가·감소와 극값",
      "극대·극소"
    ],
    "content": "함수 $f(x)$의 도함수가 $f'(x)=\\begin{cases}-(x+3)&(x<-3)\\\\ x(9-x^2)&(-3\\le x\\le3)\\\\ x-3&(x>3)\\end{cases}$일 때, <보기> 중 옳은 것을 모두 고른 것은? (단, $[-3, 3]$에서 $y=f'(x)$의 그래프는 원점에 대하여 대칭이다.) [5점]\n\n\n<보기> ㄱ. $f(x)$는 닫힌구간 $[-3, 0]$에서 감소한다. ㄴ. $f(x)$는 $x=-3$에서 극대이다. ㄷ. $f(x)$는 $x=3$에서 극소이다. ㄹ. 닫힌구간 $[-4, 4]$에서 $f(x)$의 극값은 $3$개다. ㅁ. $f(x)$는 $x=-3$일 때 최댓값을 갖는다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄹ",
      "ㄷ, ㄹ, ㅁ",
      "ㄱ, ㄴ, ㄷ, ㄹ, ㅁ"
    ],
    "answer": "②",
    "solution": "* ㄱ: $-3 < x < 0$에서 $f'(x) < 0$이므로 $[-3, 0]$에서 감소한다. (참)\n* ㄴ: $x=-3$에서 $f'(x)$가 양에서 음으로 바뀌므로 극대이다. (참)\n* ㄷ: $x=3$에서는 $f'(x)$가 양에서 양으로 부호가 바뀌지 않으므로 극값이 아니다. (거짓)\n* ㄹ: 극값은 $x=-3, 0$의 $2$개이다. (거짓)\n* ㅁ: $[-3, 3]$에서 $f'(x)$가 원점 대칭이므로 $f(3)=f(-3)$이고, $(3, 4]$에서 $f'(x)>0$이므로 $f(4) > f(3) = f(-3)$이다. 따라서 $x=-3$이 최댓값이 아니다. (거짓) 따라서 옳은 것은 ㄱ, ㄴ이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수의 모든 구간식이 완전하므로 문제에는 부호 판정용 해설 그림을 넣지 않았다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 영점과 모든 구간의 도함수 부호가 본문에서 판정 가능하다. 그림 시도는 장부에 별도 기록한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도함수의 중근 비극값 판정과 원점 대칭 구간 넓이 상쇄를 통한 최댓값 비교가 필요한 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "도함수 부호 변화로 극대·극소를 판정하고 [-3,3] 대칭성으로 f(3)=f(-3)<f(4)를 비교한다.",
    "decisiveStep": "x=3에서 부호 불변(비극값)과 대칭성에 의한 f(4)>f(-3)을 판별한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "증가·감소와 극값",
      "l4": "극대·극소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
      "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
      "why": "도함수 그래프의 부호 변화와 대칭성을 이용한 극값·최댓값 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": "극대",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DERIVATIVE_GRAPH_ANALYSIS",
    "templateKey": "TPL_DERIVATIVE_GRAPH_QUALITATIVE_ANALYSIS",
    "rpmPrimaryRecordId": "H2-M2-RPM-024"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "CC_DISCRIMINANT_STEP_FUNC_DISCONT_PROD",
    "category": "함수의 연속 > 연속의 뜻",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속의 뜻",
      "구간에서의 연속"
    ],
    "content": "집합 $\\{x \\mid x^2-2ax+2a+3=0\\}$ ($x$는 실수)의 원소의 개수를 $f(a)$라 할 때, $f$가 $a$에서 불연속인 모든 실수 $a$의 값의 곱은? [5점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2-2ax+2a+3=0$의 판별식 $\\frac{D}{4} = a^2 - 2a - 3 = (a-3)(a+1)$에 따라\n\n\n* $a < -1$ 또는 $a > 3$: $f(a)=2$\n* $a = -1$ 또는 $a = 3$: $f(a)=1$\n* $-1 < a < 3$: $f(a)=0$ 따라서 불연속점 $a$는 $-1, 3$이고, 그 곱은 $(-1) \\times 3 = -3$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속의 뜻 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식의 부호에 따라 계단함수가 바뀌는 경계점을 불연속점으로 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "이차방정식의 판별식 D/4=(a-3)(a+1)의 부호 변화 경계 a=-1, 3을 불연속점으로 구해 곱한다.",
    "decisiveStep": "(a-3)(a+1)=0의 두 근 -1, 3을 곱해 -3을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속의 뜻",
      "l4": "구간에서의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
      "why": "판별식으로 정의된 실근 개수 함수의 불연속점 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": "이차방정식",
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
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_GRAPH_SECANT_VS_TANGENT_MVT",
    "category": "도함수의 활용(1) > 평균값 정리 기초",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "평균값 정리 기초",
      "기울기 조건"
    ],
    "content": "다항함수 $f(x)=x^3-\\dfrac12x^2+\\dfrac12x$에 대하여 $0 < a < 1 < b$일 때, <보기> 중 옳은 것을 모두 고른 것은? [5점]\n\n\n<보기> ㄱ. $f(b)-f(a) > b-a$ ㄴ. $\\frac{f(a)}{a} < \\frac{f(b)}{b}$ ㄷ. $f'(b) > 1$ ㄹ. 닫힌구간 $[0, 1]$에서 $f'(c)=1$인 $c$가 열린구간 $(0, 1)$에 적어도 하나 존재한다. ㅁ. $0 < a < 1$에 대하여 항상 $f(a) < af'(a)$이다.",
    "choices": [
      "ㄱ, ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄹ, ㅁ",
      "ㄴ, ㄷ, ㄹ, ㅁ",
      "ㄱ, ㄴ, ㄷ, ㅁ"
    ],
    "answer": "①",
    "solution": "$f(x)-x=x(x-1)\\left(x+\\dfrac12\\right)$이다.\n\n* ㄱ: $f(b)>b$, $f(a)<a$이므로 $f(b)-f(a) > b-a$ (참)\n* ㄴ: $a, b > 0$이고 $\\frac{f(a)}{a} < 1 < \\frac{f(b)}{b}$ (참)\n* ㄷ: $x=b$에서의 접선 기울기는 $f'(b)=3b^2-b+\\dfrac12>1$이므로 $f'(b)>1$ (참)\n* ㄹ: $f(0)=0, f(1)=1$이므로 평균값정리에 의해 $(0, 1)$에 $f'(c)=1$인 $c$가 존재한다. (참)\n* ㅁ: $0 < a < 1$에서 $a=\\dfrac18$이면 $f(a)-af'(a)=a^2\\left(\\dfrac12-2a\\right)>0$이므로 항상 성립하지 않는다. (거짓) 따라서 옳은 것은 ㄱ, ㄴ, ㄷ, ㄹ이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명시된 식과 범위가 완전하다. 비교 결론을 담는 그림은 해설에만 둔다."
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_효천고_2학기_중간_고2_수학II_유사/q19-solution.plan.json"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수값 차, 원점 할선 기울기, 접선 기울기, 평균값정리를 그래프에서 모두 해석해야 하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "그래프와 y=x의 대소, 원점 할선 기울기 f(x)/x, 접선 기울기 f'(x), 평균값정리를 종합 판별한다.",
    "decisiveStep": "평균값정리(ㄹ)는 참이고, (0,1) 내 위로 볼록 구간에서 f'(a)<=f(a)/a가 되어 ㅁ은 거짓임을 판별한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "평균값 정리 기초",
      "l4": "기울기 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "그래프의 기하적 기울기 비교와 평균값정리 진위 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q19",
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
    "hold": "",
    "solutionImage": "assets/images/22_효천고_2학기_중간_고2_수학II_유사/q19-solution.svg",
    "solutionImageAlt": "양의 구간에서 0과 1에서 만나며, 0<x<1에서는 f가 기준선 아래, x>1에서는 위에 있다.",
    "solutionImageSize": "full"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_TANGENT_Y_INT_SPLICE_DIFF_AB",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "함수 $f(x)=2x^3-3x^2+x$ 위의 점 $(t, f(t))$ ($t < 1$)에서의 접선의 $y$절편을 $g(t)$라 하자. 함수 $$h(t)=\\begin{cases} g(t) & (t < 1) \\\\ at+b & (t \\ge 1) \\end{cases}$$ 가 실수 전체의 집합에서 미분가능하도록 하는 두 상수 $a, b$의 곱 $ab$의 값은? [5점]",
    "choices": [
      "$-12$",
      "$-18$",
      "$-24$",
      "$-27$",
      "$-30$"
    ],
    "answer": "⑤",
    "solution": "$f'(t)=6t^2-6t+1$이므로 접선의 $y$절편은 $$g(t) = f(t) - tf'(t) = (2t^3-3t^2+t) - t(6t^2-6t+1) = -4t^3 + 3t^2$$ 이다. $g(1) = -4+3 = -1$, $g'(t) = -12t^2+6t$이므로 $g'(1) = -6$이다. $h(t)$가 $t=1$에서 미분가능하려면 $a = g'(1) = -6$이고 $a+b = g(1) = -1$이어야 하므로 $b=5$이다. 따라서 $ab = (-6) \\times 5 = -30$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선의 y절편 함수 g(t)를 먼저 도출한 뒤 경계 t=1의 미분가능 조건을 연립하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "접선의 y절편 g(t)=f(t)-tf'(t)를 구하고 t=1에서의 연속과 미분계수 일치로 a, b를 결정한다.",
    "decisiveStep": "g(t)=-4t^3+3t^2에서 g(1)=-1, g'(1)=-6을 구해 a=-6, b=5를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "접선의 y절편 함수와 일차함수의 매끄러운 연결 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q20",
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
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_SYMMETRIC_COMPOSITE_ONE_SIDED_MATCH",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "$-2 \\le x \\le 6$에서 정의된 함수 $f(x), g(x)$에 대하여 $[-2,2]$에서 $f(x)$는 $-1\\le x<1$이면 $1$, 그 밖이면 $-1$이고, $g(x)$는 $-1\\le x<0$이면 $1$, 그 밖이면 $-1$이다. 두 함수의 그래프는 각각 직선 $x=2$에 대하여 대칭이다. 이때 $\\lim_{x \\to a-}f(g(x)) = \\lim_{x \\to a+}g(f(x))$를 만족하는 정수 $a$의 개수는? (단, $-2 < a < 6$) [5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$[2,6]$에서는 대칭 조건으로 $f(x)=f(4-x)$, $g(x)=g(4-x)$이다. 각 정수 $a$에서 왼쪽과 오른쪽의 구간별 함숫값을 대입한다.\n\n<table class='archive-table' style='width:100%;border-collapse:collapse;text-align:center;margin:8px 0;'><tr><th style='border:1px solid #888;padding:3px 2px;'>$a$</th><th style='border:1px solid #888;padding:3px 2px;'>$\\lim_{x\\to a-}f(g(x))$</th><th style='border:1px solid #888;padding:3px 2px;'>$\\lim_{x\\to a+}g(f(x))$</th></tr><tr><td style='border:1px solid #888;padding:3px 2px;'>$-1$</td><td style='border:1px solid #888;padding:3px 2px;'>$1$</td><td style='border:1px solid #888;padding:3px 2px;'>$-1$</td></tr><tr><td style='border:1px solid #888;padding:3px 2px;'>$0$</td><td style='border:1px solid #888;padding:3px 2px;'>$-1$</td><td style='border:1px solid #888;padding:3px 2px;'>$-1$</td></tr><tr><td style='border:1px solid #888;padding:3px 2px;'>$1$</td><td style='border:1px solid #888;padding:3px 2px;'>$1$</td><td style='border:1px solid #888;padding:3px 2px;'>$1$</td></tr><tr><td style='border:1px solid #888;padding:3px 2px;'>$2$</td><td style='border:1px solid #888;padding:3px 2px;'>$1$</td><td style='border:1px solid #888;padding:3px 2px;'>$1$</td></tr><tr><td style='border:1px solid #888;padding:3px 2px;'>$3$</td><td style='border:1px solid #888;padding:3px 2px;'>$1$</td><td style='border:1px solid #888;padding:3px 2px;'>$-1$</td></tr><tr><td style='border:1px solid #888;padding:3px 2px;'>$4$</td><td style='border:1px solid #888;padding:3px 2px;'>$1$</td><td style='border:1px solid #888;padding:3px 2px;'>$-1$</td></tr><tr><td style='border:1px solid #888;padding:3px 2px;'>$5$</td><td style='border:1px solid #888;padding:3px 2px;'>$-1$</td><td style='border:1px solid #888;padding:3px 2px;'>$1$</td></tr></table>\n\n두 값이 같은 정수는 $0,1,2$로 모두 $3$개이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_효천고_2학기_중간_고2_수학II_유사/q21-problem.plan.json"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌우극한 일곱 쌍은 원래의 해설 표를 그대로 전치한 Archive 표로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=2 대칭 복원과 7개 정수에서의 상수 접근·방향 접근 합성 극한을 모두 구분해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "x=2 대칭으로 그래프를 복원하고 각 정수 a에서 안쪽 함수 접근 방향까지 고려해 합성 좌·우극한을 비교한다.",
    "decisiveStep": "a=-1..5를 전수 조사해 a=0,1,2 세 점만 양쪽 합성 극한이 일치함을 확인한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "선대칭 그래프에서 합성함수의 좌·우극한 일치 정수 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q21",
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
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
    "rpmPrimaryRecordId": "H2-M2-RPM-001",
    "image": "assets/images/22_효천고_2학기_중간_고2_수학II_유사/q21-problem.svg",
    "imageAlt": "위는 함수 f, 아래는 함수 g이다. 두 그래프 모두 x=2에 대칭이며 열린 점과 닫힌 점을 구분한다. 합성함수나 등식 답은 표시하지 않는다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_효천고_2학기_중간_고2_수학II_유사/q21-problem.plan.json"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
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
    "conceptClusterKey": "CC_LIMIT_0_OVER_0_QUAD_AB_PROD",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "[서술형 1] $\\lim_{x \\to 2}\\frac{3x^2+ax+b}{x-2}=5$일 때, 두 상수 $a, b$의 곱 $ab$를 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "-14",
    "solution": "$P(x)=3x^2+ax+b$라 하자. $x \\to 2$일 때 분모가 $0$이므로 분자도 $0$으로 수렴하여 $P(2)=12+2a+b=0$이다. 또한 $P'(x)=6x+a$에서 $\\lim_{x \\to 2}\\frac{P(x)-P(2)}{x-2}=P'(2)=12+a=5$이므로 $a=-7$이다. $12+2(-7)+b=0$에서 $b=2$이므로 $ab = (-7) \\times 2 = -14$이다. 정답은 $-14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0/0꼴 분자 영점 조건과 극한값 조건을 연립해 두 상수를 구하는 기본 서술형 문항이다.",
    "level": "중하",
    "primaryMethod": "분자 0 조건 P(2)=0과 미분계수 극한 P'(2)=5를 연립해 a, b의 곱을 구한다.",
    "decisiveStep": "12+a=5에서 a=-7, 12-14+b=0에서 b=2를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "0/0꼴 수렴 조건을 이용한 이차식 미정계수 곱 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q22",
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
    "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
    "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
    "rpmPrimaryRecordId": "H2-M2-RPM-004"
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "conceptClusterKey": "CC_CUBIC_EXTREMA_AT_1_AND_A_SUM",
    "category": "도함수의 활용(2) > 증가·감소와 극값",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "증가·감소와 극값",
      "극대·극소"
    ],
    "content": "[서술형 2] 함수 $f(x)=x^3-2ax^2+3ax+2a$가 $x=1$, $x=a$에서 극값을 가질 때, 상수 $a$를 구하고 함수 $f(x)$의 극댓값 $m$과 극솟값 $n$의 합 $m+n$을 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$a=3, m+n=16$",
    "solution": "$f'(x)=3x^2-4ax+3a$이고 $x=1, x=a$에서 극값을 가지므로 $f'(x)=0$의 두 근이 $1, a$이다. (단, $a \\ne 1$) 근과 계수의 관계에 의해 $1+a = \\frac{4a}{3} \\implies 3+3a=4a \\implies a=3$이다. 따라서 $f(x)=x^3-6x^2+9x+6$이고 $f'(x)=3(x-1)(x-3)$이므로 극댓값 $m=f(1)=1-6+9+6=10$, 극솟값 $n=f(3)=27-54+27+6=6$이다. 그러므로 $a=3$, $m+n=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증가·감소와 극값 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도함수 이차방정식의 두 근 조건에 근과 계수의 관계를 적용해 극값을 구하는 기본 서술형 문항이다.",
    "level": "중하",
    "primaryMethod": "도함수 f'(x)=3x^2-4ax+3a=0의 두 근이 1, a임을 근과 계수의 관계로 풀어 극값을 더한다.",
    "decisiveStep": "1+a=4a/3에서 a=3을 구해 f(1)=10, f(3)=6을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "증가·감소와 극값",
      "l4": "극대·극소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
      "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
      "why": "극값 위치 조건으로 미정계수를 구한 뒤 극댓값·극솟값 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": "극대",
        "goal": [],
        "method": [],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
    "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
    "rpmPrimaryRecordId": "H2-M2-RPM-024"
  },
  {
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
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
    "conceptClusterKey": "CC_RADICAL_LIMIT_NONEXIST_ZERO_SET",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "[서술형 3] 함수 $f(x)$와 $g(x)$가 다음 조건을 만족한다.\n\n\n(가) $f(x)$는 최고차항의 계수가 $1$인 이차함수이다. (나) $f(x)$와 $g(x)$는 실수 전체의 집합에서 연속이다. (다) 양수 $a$에 대하여 $g(x)=\\begin{cases} (x+1)f(x) & (x < 0) \\\\ (x+a)f(x-2) & (x \\ge 0) \\end{cases}$ (라) $\\lim_{x \\to -1}\\frac{\\sqrt{|g(x)|+{g(t)}^2}-|g(t)|}{(x+1)^2}$의 값이 존재하지 않는 실수 $t$의 값은 $-1$과 $1$뿐이다.\n\n\n함수 $f(x)$와 양수 $a$를 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$f(x)=(x+1)^2, a=1$",
    "solution": "$g(t) \\ne 0$인 $t$에 대해 분자를 유리화하면 $\\frac{|g(x)|}{(x+1)^2(\\sqrt{|g(x)|+{g(t)}^2}+|g(t)|)}$이므로 $x \\to -1$ 극한이 존재하려면 $g(x)=(x+1)f(x)$가 $(x+1)^2$을 인수로 가져야 한다. 즉 $f(-1)=0$이므로 $f(x)=(x+1)(x-r)$이라 둘 수 있다. 한편 $g(t)=0$인 $t$에 대해서는 식이 $\\frac{\\sqrt{|g(x)|}}{(x+1)^2}$이 되어 발산하므로 조건 (라)는 $g(x)=0$의 실근이 $-1$과 $1$뿐임을 뜻한다.\n\n\n* $x<0$에서 $g(x)=(x+1)^2(x-r)$이므로 $r < 0$이고 $r \\ne -1$이면 추가 근이 생겨 모순이다.\n* $x \\ge 0$에서 $g(x)=(x+a)(x-1)(x-2-r)$이고 $a>0$이므로 유일한 양의 근 $1$만 남으려면 $2+r = 1$, 즉 $r=-1$이어야 한다. 따라서 $f(x)=(x+1)^2$이다. 또한 조건 (나)에 의해 $x=0$에서 연속이어야 하므로 $1\\cdot f(0) = a\\cdot f(-2) \\implies 1 = a\\cdot 1 \\implies a=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "g(t)=0 여부에 따른 극한의 수렴·발산 분기를 통해 f의 중근과 경계 연속을 모두 도출하는 고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "g(t)!=0일 때 유리화 수렴 조건으로 f(-1)=0을 얻고, g(t)=0 해집합 {-1,1}과 x=0 연속으로 f, a를 확정한다.",
    "decisiveStep": "2+r=1에서 r=-1(f(x)=(x+1)^2)을 구하고 x=0 연속으로 a=1을 결정한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "유리화 극한 비존재 조건과 연속 조건을 결합한 이차함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q24",
      "format": "서답형",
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
    "id": 25,
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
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
    "conceptClusterKey": "CC_ABS_CUBIC_PLUS_ORIGIN_TANGENT",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접점 조건"
    ],
    "content": "[서술형 4] 삼차함수 $f(x)$의 곡선 $y=f(x)$ 위의 점 $(0, 0)$에서의 접선의 방정식을 $y=g(x)$라 하고, $$h(x)=\\begin{cases} f(x)+g(x) & (f(x) \\ge 0) \\\\ -f(x)+g(x) & (f(x) < 0) \\end{cases}$$ 라 하자.\n\n\n(가) 곡선 $y=h(x)$ 위의 점 $(k, 0)$ ($k \\ne 0$)에서의 접선의 방정식은 $y=0$이다. (나) 방정식 $h(x)=0$의 실근 중에서 가장 큰 값은 $8$이다. (다) $h(2) = -160$이다.\n\n\n$f(x)=ax^3+bx^2+cx$라고 할 때 $h(9)$의 값을 구하는 과정을 서술하시오. (단, $a, b, c, k$는 상수이다.) [6점]",
    "choices": [],
    "answer": "1620",
    "solution": "원점에서의 접선은 $g(x)=cx$이다.\n\n\n* $f(x) \\ge 0$일 때: $h(x)=x(ax^2+bx+2c)$\n* $f(x) < 0$일 때: $h(x)=-x^2(ax+b)$ 만약 $f(k) < 0$인 점 $k \\ne 0$에서 $h(k)=h'(k)=0$이면 $ak+b=0$과 $3ak+2b=0$에서 $a=b=0$이 되어 모순이므로 $f(k) \\ge 0$이고 $ax^2+bx+2c = a(x-k)^2$이다. 즉 $b=-2ak$, $c=\\frac{ak^2}{2}$이다. 또 $h(2)=|f(2)|+2c<0$이므로 $c<0$이다. $h(k)=0$에서 $|f(k)|=-ck$이므로 $k>0$이며 $f(k)>0$이다. 따라서 $a<0$이고, 두 구간의 식에서 가능한 0이 아닌 근은 $k,2k$뿐이다. 이제 $x=2k$에서 $a(2k)+b=0$이고 $f(2k)=2kc < 0$이므로 $h(2k)=0$이다. 따라서 $h(x)=0$의 가장 큰 근 $2k=8$, 즉 $k=4$이므로 $b=-8a$, $c=8a$이다. 이제 $f(2) = (8-32+16)a = -8a > 0$($a<0$)이므로 $h(2) = f(2)+2c = -8a+16a = 8a = -160$, 즉 $a=-20$이다. $x=9$에서는 $f(9) = 9(81-72+8)a = 153a < 0$이므로 $h(9) = -9^2(9a - 8a) = -81a = -81(-20) = 1620$이다. 정답은 $1620$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "a,b,c를 정해야 하므로 계산된 그래프·접점을 문제에 공개하지 않는다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 분기, 중근, 최대 실근과 값 대입이 정확히 명시되며 추가 그래프가 필요하지 않다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(x) 부호 구간별 다항식 분해 후 수평 접선 중근 조건과 최대 실근 2k 조건을 결합하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "f(x) 부호별 h(x) 식에서 수평 접선 중근 k와 나머지 근 2k=8을 찾아 h(2)=-160으로 a를 결정한다.",
    "decisiveStep": "ax^2+bx+2c=a(x-k)^2과 2k=8(k=4), 8a=-160(a=-20)을 연립한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
      "why": "절댓값 삼차함수와 원점 접선의 합 함수의 중근·실근 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고2_수학II_유사_Q25",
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
