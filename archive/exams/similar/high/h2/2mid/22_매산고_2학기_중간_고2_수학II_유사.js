/* 2022학년도 매산고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "22_매산고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "22_매산고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "22_매산고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/22_매산고_2학기_중간_고2_수학II.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "수학II",
  "curriculum": "2015",
  "questionCount": 21,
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
    "conceptClusterKey": "CC_INF_RATIONAL_LEADING_RATIO",
    "category": "함수의 극한 > 무한대에서의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "무한대에서의 극한",
      "다항·유리함수"
    ],
    "content": "$\\lim_{x \\to \\infty} \\frac{5x^2-3x+7}{2x^2+9x-4}$의 값은? [3.4점]",
    "choices": [
      "$-\\frac{7}{4}$",
      "$-\\frac{1}{3}$",
      "$\\frac{2}{5}$",
      "$\\frac{5}{2}$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$x \\to \\infty$일 때 분자와 분모의 최고차항이 모두 $x^2$이므로 분자·분모를 $x^2$으로 나누면 $$\\lim_{x \\to \\infty} \\frac{5x^2-3x+7}{2x^2+9x-4} = \\lim_{x \\to \\infty} \\frac{5 - \\frac{3}{x} + \\frac{7}{x^2}}{2 + \\frac{9}{x} - \\frac{4}{x^2}} = \\frac{5}{2}$$이다. 정답은 ④이다.",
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
    "difficultyReason": "분자·분모의 차수가 같은 유리식의 무한대 극한을 최고차항 계수비로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분자와 분모의 최고차항 x^2으로 나누어 무한대에서의 유리식 극한값을 구한다.",
    "decisiveStep": "최고차항 계수비 5/2를 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "무한대에서의 극한",
      "l4": "다항·유리함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "무한대 극한에서 동차 다항식 비율 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q01",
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
    "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM"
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_CONT_FACTOR_CANCEL_PARAM",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "함수 $$f(x) = \\begin{cases} \\frac{x^2+px-10}{x-2} & (x \\ne 2) \\\\ q & (x = 2) \\end{cases}$$ 가 $x=2$에서 연속일 때, 상수 $q-p$의 값은? [3.5점]",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$x=2$에서 연속이려면 $\\lim_{x \\to 2} f(x) = f(2) = q$여야 한다. 분모 $x-2 \\to 0$이므로 분자도 $0$으로 수렴해야 한다. $$2^2 + 2p - 10 = 0 \\implies p = 3$$ $p=3$을 대입하면 $x^2+3x-10=(x-2)(x+5)$이므로 $x \\ne 2$에서 $f(x)=x+5$이고, $$q = \\lim_{x \\to 2}(x+5) = 7$$ 이다. 따라서 $q-p = 7 - 3 = 4$이다. 정답은 ④이다.",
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
    "difficultyReason": "한 점에서의 연속 조건을 0/0꼴 인수분해·약분과 결합해 두 미정계수를 구하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "x=2에서 분모가 0이므로 분자가 0이 되는 조건으로 p를 구하고 약분해 q를 구한다.",
    "decisiveStep": "4+2p-10=0에서 p=3을 구하고 x+5의 x->2 극한으로 q=7을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_FACTOR_CONDITION",
      "why": "0/0꼴 극한값과 함숫값 일치를 이용한 연속 미정계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q02",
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
    "templateKey": "TPL_CONTINUITY_FACTOR_CONDITION"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_AVG_RATE_PARAM_SOLVE",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "평균변화율·순간변화율"
    ],
    "content": "함수 $f(x)=x^3+ax-2$에서 $x$의 값이 $0$에서 $3$까지 변할 때, 평균변화율은 $4$이다. 이때 상수 $a$의 값은? [3.4점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$x$의 값이 $0$에서 $3$까지 변할 때의 평균변화율은 $$\\frac{f(3)-f(0)}{3-0} = \\frac{(27+3a-2)-(-2)}{3} = \\frac{27+3a}{3} = 9+a$$ 이다. 평균변화율이 $4$이므로 $9+a=4$, 즉 $a=-5$이다. 정답은 ①이다.",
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
    "difficultyReason": "평균변화율 공식에 구간의 양 끝값을 대입하여 미정계수를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "구간 [0, 3]에서의 평균변화율 정의식에 함숫값을 대입해 일차방정식으로 a를 구한다.",
    "decisiveStep": "(f(3)-f(0))/3 = 9+a = 4를 푼다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "평균변화율·순간변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
      "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
      "why": "주어진 구간에서의 평균변화율 정의 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q03",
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
    "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK"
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_GRAPH_ONE_SIDED_AND_VALUE",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "함수 $f(x)$를 $x<0$에서는 $x+2$, $0\\le x\\le 1$에서는 $0$, $x>1$에서는 $x$로 정의하자. 이때 $\\lim_{x \\to 0-} f(x) + \\lim_{x \\to 1+} f(x) + f(2)$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$x<0$에서 $f(x)=x+2$이므로 $\\lim_{x\\to0-}f(x)=2$이다. $x>1$에서 $f(x)=x$이므로 $\\lim_{x\\to1+}f(x)=1$이고 $f(2)=2$이다. 따라서 구하는 값은 $5$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 함수 y=f(x)의 좌극한·우극한·함숫값 판독용 좌표평면 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q04"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q04"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 그래프에서 접근 방향에 따른 극한값과 함숫값을 정확히 읽어 합산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "그래프의 열린 점과 채워진 점을 구분하여 좌극한, 우극한, 함숫값을 각각 읽고 더한다.",
    "decisiveStep": "2 + 1 + 2 = 5를 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "그래프에서 좌극한·우극한 및 함숫값 판독"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q04",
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
    "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH"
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
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_MVT_ENDPOINT_PARAM_SOLVE",
    "category": "도함수의 활용(1) > 평균값 정리 기초",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "평균값 정리 기초",
      "기울기 조건"
    ],
    "content": "함수 $f(x)=x^2-6x+5$에 대하여 닫힌구간 $[1, k]$에서 평균값정리를 만족시키는 실수 $c$의 값이 $3$일 때, $k$의 값은? (단, $k>1$) [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$f'(x)=2x-6$이므로 $f'(3)=0$이다. 평균값정리에 의하여 $$\\frac{f(k)-f(1)}{k-1} = f'(3) = 0$$ 이다. $f(1)=0$이고 $f(k)=(k-1)(k-5)$이므로 $k>1$에서 $$\\frac{(k-1)(k-5)}{k-1} = k-5 = 0 \\implies k=5$$ 이다. 이때 $3 \\in (1, 5)$를 만족시킨다. 정답은 ③이다.",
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
    "difficultyReason": "평균값정리의 식에 주어진 c와 구간 끝점을 대입해 미지수 k를 구하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "평균값정리 등식 (f(k)-f(1))/(k-1)=f'(3)을 세워 k에 대한 방정식을 푼다.",
    "decisiveStep": "f'(3)=0과 (k-1)(k-5)/(k-1)=0을 연립해 k=5를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "평균값 정리 기초",
      "l4": "기울기 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "평균값정리를 만족하는 c=3으로부터 구간 끝점 k 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q05",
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
    "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
    "templateKey": "TPL_MVT_ROLLE_DIRECT"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "CC_GRAPH_DISCONT_NONDIFF_COUNT",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "그래프에서 판정"
    ],
    "content": "열린구간 $(-2, 8)$에서 정의된 함수 $f(x)$가 다음과 같이 주어진다. $f(0)=1$이고, $-2<x\\le 2$인 $0$ 이외의 $x$에서는 $f(x)=2-\\dfrac{x}{2}$, $2<x<4$에서는 $f(x)=1$, $4\\le x<8$에서는 $f(x)=1+|x-6|$이다. 이때 함수 $f(x)$의 불연속점의 개수를 $m$, 미분가능하지 않은 점의 개수를 $n$이라 하자. $m+n$의 값은? [3.6점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "열린구간 $(-2, 8)$의 양 끝점 $-2, 8$은 제외하고 생각한다.\n\n\n* $x=0$은 극한값($2$)과 함숫값($1$)이 달라 불연속이고, $x=4$는 좌극한($1$)과 우극한($3$)이 달라 불연속이다. 따라서 불연속점의 개수는 $m=2$이다.\n* 불연속점 $x=0, 4$는 모두 미분가능하지 않으며, 연속이지만 뾰족한 점인 $x=2, 6$에서도 좌미분계수와 우미분계수가 달라 미분가능하지 않다. 따라서 미분가능하지 않은 점의 개수는 $n=4$이다. 그러므로 $m+n = 2+4 = 6$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "열린구간 (-2,8) 위 함수 y=f(x)의 불연속점·미분불가능점 판독용 좌표평면 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q06"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q06"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "열린구간 내 그래프의 구멍, 점프, 뾰족점을 구분해 불연속과 미분불가능을 판정하는 문항이다.",
    "level": "중하",
    "primaryMethod": "그래프에서 구멍·점프 불연속점과 연속인 뾰족점(첨점)을 구분해 개수를 센다.",
    "decisiveStep": "불연속점 m=2(x=0,4)와 비미분점 n=4(x=0,2,4,6)를 구해 합산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "그래프에서 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
      "why": "그래프에서 불연속점과 미분불가능점의 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q06",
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
    "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE"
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_INF_MINUS_INF_RATIONALIZE",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "$\\lim_{x \\to \\infty} (\\sqrt{4x^2+6x}+ax)=b$를 만족시키는 두 상수 $a, b$에 대하여 $a \\times b$의 값은? [3.7점]",
    "choices": [
      "$3$",
      "$2$",
      "$-1$",
      "$-2$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "$x \\to \\infty$일 때 $\\sqrt{4x^2+6x} \\approx 2x$이므로 극한이 유한한 실수 $b$로 수렴하려면 $a = -2$여야 한다. $a=-2$를 대입하여 분자를 유리화하면 $$b = \\lim_{x \\to \\infty} (\\sqrt{4x^2+6x}-2x) = \\lim_{x \\to \\infty} \\frac{6x}{\\sqrt{4x^2+6x}+2x} = \\frac{6}{2+2} = \\frac{3}{2}$$ 이다. 따라서 $a \\times b = (-2) \\times \\frac{3}{2} = -3$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "수렴 조건으로 일차항 계수 a를 먼저 찾고 켤레식 유리화로 극한값 b를 구하는 표준 문항이다.",
    "level": "중하",
    "primaryMethod": "무한대-무한대 꼴의 수렴 조건으로 a를 정하고 유리화해 b를 구한다.",
    "decisiveStep": "a=-2를 결정하고 6x/(sqrt(4x^2+6x)+2x)의 극한 3/2를 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_RATIONALIZATION",
      "why": "무리식 포함 무한대 빼기 무한대 극한의 수렴 조건과 유리화"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q07",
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
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_RATIONALIZATION"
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
    "conceptClusterKey": "CC_CUBED_POLY_PRODUCT_RULE",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "함수 $f(x)=(2x^2-5x+1)^3$에 대하여 $f'(0)+f'(1)$의 값은? [3.9점]",
    "choices": [
      "$-36$",
      "$-33$",
      "$-30$",
      "$-27$",
      "$-24$"
    ],
    "answer": "④",
    "solution": "$u(x)=2x^2-5x+1$이라 두면 $f(x)=u(x)u(x)u(x)$이므로 곱의 미분법에 의하여 $$f'(x) = 3{u(x)}^2 u'(x) = 3(2x^2-5x+1)^2(4x-5)$$ 이다.\n\n\n* $x=0$일 때 $f'(0) = 3 \\cdot 1^2 \\cdot (-5) = -15$\n* $x=1$일 때 $f'(1) = 3 \\cdot (-2)^2 \\cdot (-1) = -12$ 따라서 $f'(0)+f'(1) = -15 + (-12) = -27$이다. 정답은 ④이다.",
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
    "difficultyReason": "이차식의 세제곱을 곱의 미분법으로 미분해 두 점의 미분계수를 합산하는 문항이다.",
    "level": "중하",
    "primaryMethod": "세 다항식의 곱의 미분법을 적용해 도함수를 구한 뒤 x=0, 1을 대입한다.",
    "decisiveStep": "f'(x)=3(2x^2-5x+1)^2(4x-5)에서 f'(0)=-15, f'(1)=-12를 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "다항식의 거듭제곱 꼴에 대한 곱의 미분법 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q08",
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
    "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION"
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_CHIWHAN_INFINITE_RATIO",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "두 함수 $f(x), g(x)$가 다음 조건을 모두 만족시킨다.\n\n\n(가) $\\lim_{x \\to \\infty} f(x) = \\infty$ (나) $\\lim_{x \\to \\infty} {3f(x)-g(x)} = 5$\n\n\n$\\lim_{x \\to \\infty} \\frac{12f(x)+6g(x)}{12f(x)-2g(x)}$의 값은? [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$h(x) = 3f(x)-g(x)$라 하면 조건 (나)에 의해 $\\lim_{x \\to \\infty} h(x) = 5$이고, $g(x) = 3f(x) - h(x)$이다. 이를 주어진 식에 대입하면 $$\\frac{12f(x)+6(3f(x)-h(x))}{12f(x)-2(3f(x)-h(x))} = \\frac{30f(x)-6h(x)}{6f(x)+2h(x)}$$ 이다. 조건 (가)에 의해 $\\lim_{x \\to \\infty} \\frac{h(x)}{f(x)} = 0$이므로 분자·분모를 $f(x)$로 나누면 $$\\lim_{x \\to \\infty} \\frac{30 - 6\\frac{h(x)}{f(x)}}{6 + 2\\frac{h(x)}{f(x)}} = \\frac{30}{6} = 5$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "수렴하는 결합식을 치환하여 발산하는 함수로 나누는 극한 성질의 대표 중급 문항이다.",
    "level": "중",
    "primaryMethod": "수렴하는 식 3f(x)-g(x)를 h(x)로 치환해 g(x)를 소거한 뒤 f(x)로 나눈다.",
    "decisiveStep": "g=3f-h를 대입해 (30f-6h)/(6f+2h)의 극한 5를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "발산 함수와 수렴 관계식이 주어진 분수식의 극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q09",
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
    "templateKey": "TPL_LIMIT_OPERATION_LAWS"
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
    "conceptClusterKey": "CC_IVT_POINT_SYMMETRY_ROOT_COUNT",
    "category": "함수의 연속 > 연속함수의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속함수의 성질",
      "사잇값 정리"
    ],
    "content": "함수 $f(x)$가 구간 $(-\\infty, \\infty)$에서 연속이고 모든 실수 $x$에 대하여 $f(2-x)+f(2+x)=0$이 성립한다. 함수 $f(x)$가 $f(-3)f(-2)<0$, $f(4)f(5)<0$, $f(8)f(9)<0$을 만족할 때, 방정식 $f(x)=0$의 실근은 적어도 몇 개인지 구하면? [4.2점]",
    "choices": [
      "$3$개",
      "$5$개",
      "$7$개",
      "$9$개",
      "$11$개"
    ],
    "answer": "③",
    "solution": "주어진 항등식 $f(2-x)+f(2+x)=0$에 $x=0$을 대입하면 $2f(2)=0$, 즉 $f(2)=0$이므로 $x=2$는 반드시 실근이다. 또한 $f(r)=0$이면 $r=2-x$라 할 때 $f(4-r)=f(2+x)=-f(2-x)=0$이므로 점 $(2, 0)$에 대하여 대칭인 근이 함께 존재한다.\n\n\n* $f(-3)f(-2)<0$이므로 사잇값정리에 의해 $(-3, -2)$에 적어도 하나의 실근이 존재하고, 대칭구간 $(6, 7)$에도 적어도 하나의 실근이 존재한다.\n* $f(4)f(5)<0$이므로 $(4, 5)$와 대칭구간 $(-1, 0)$에 각각 적어도 하나의 실근이 존재한다.\n* $f(8)f(9)<0$이므로 $(8, 9)$와 대칭구간 $(-5, -4)$에 각각 적어도 하나의 실근이 존재한다. 여섯 개의 열린구간 $(-5,-4), (-3,-2), (-1,0), (4,5), (6,7), (8,9)$는 서로 겹치지 않고 어느 구간에도 $2$가 포함되지 않으므로 $f(x)=0$은 적어도 $6+1=7$개의 실근을 가진다. 정답은 ③이다.",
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
    "difficultyReason": "점대칭성으로부터 대칭점 x=2의 근과 대칭 구간들의 근을 누락 없이 세어야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "점대칭 조건에서 f(2)=0과 대칭 구간을 찾고 사잇값정리로 서로소인 구간의 근을 센다.",
    "decisiveStep": "점 (2,0) 대칭으로 6개의 서로소 열린구간과 중심 x=2를 합쳐 최소 7개를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속함수의 성질",
      "l4": "사잇값 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "점대칭 연속함수의 최소 실근 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q10",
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
    "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL"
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
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_ORTHOGONAL_TANGENT_AT_POINT",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접점 조건"
    ],
    "content": "두 곡선 $y=x^3-2x+1$, $y=ax^2+bx-2$가 점 $(1, 0)$에서 만난다. 점 $(1, 0)$에서 두 곡선에 각각 그은 접선이 서로 수직일 때, $b-a$의 값은? (단, $a, b$는 상수) [4.4점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "곡선 $y=ax^2+bx-2$가 점 $(1, 0)$을 지나므로 $a+b-2=0$, 즉 $a+b=2$이다. 두 곡선의 도함수는 각각 $y'=3x^2-2$, $y'=2ax+b$이다. $x=1$에서 첫 번째 곡선의 접선 기울기는 $3(1)^2-2=1$이고, 두 접선이 서로 수직이므로 두 번째 곡선의 접선 기울기는 $-1$이어야 한다. 따라서 $$2a+b = -1$$ 이다. $a+b=2$와 연립하여 빼면 $a=-3$, $b=5$이다. 그러므로 $b-a = 5 - (-3) = 8$이다. 정답은 ②이다.",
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
    "difficultyReason": "함숫값 일치 조건과 수직 접선 기울기 조건을 연립일차방정식으로 푸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "교점 대입 식과 x=1에서의 두 접선 기울기 곱이 -1인 조건을 연립한다.",
    "decisiveStep": "a+b=2와 2a+b=-1을 연립해 a=-3, b=5를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
      "why": "한 교점에서 두 곡선의 접선이 수직일 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q11",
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
    "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY"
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
    "conceptClusterKey": "CC_DERIV_DEF_H2_AND_H_SPLIT",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "함수 $f(x)=-x^3+ax^2+5x-1$에 대하여 $$\\lim_{h \\to 0} \\frac{f(1+h^2)-f(1-2h)}{h} = 8$$ 일 때, 상수 $a$의 값은? [4.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "분자에 $f(1)$을 빼고 더하여 정리하면 $$\\lim_{h \\to 0} \\left( \\frac{f(1+h^2)-f(1)}{h^2} \\cdot h + 2 \\cdot \\frac{f(1-2h)-f(1)}{-2h} \\right) = f'(1)\\cdot 0 + 2f'(1) = 2f'(1)$$ 이다. 따라서 $2f'(1)=8$에서 $f'(1)=4$이다. $f'(x)=-3x^2+2ax+5$이므로 $f'(1)=-3+2a+5=2a+2=4$, 즉 $a=1$이다. 정답은 ①이다.",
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
    "difficultyReason": "h^2 증분 항이 0으로 수렴함을 정확히 처리해 f'(1)로 환원해야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "f(1)을 가감해 h^2 항은 0으로 수렴시키고 -2h 항에서 2f'(1)을 추출한다.",
    "decisiveStep": "극한값이 2f'(1)=8이므로 f'(1)=2a+2=4를 푼다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "h^2과 -2h가 혼합된 미분계수 정의 극한 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q12",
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
    "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "CC_RATIONAL_PIECEWISE_CONT_PARAM",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "두 함수 $f(x), g(x)$가 $$f(x) = \\begin{cases} x^2-ax & (x < -1) \\\\ a^2-19 & (x \\ge -1) \\end{cases}, \\quad g(x) = ax+2$$ 일 때, 함수 $\\frac{g(x)}{f(x)}$가 실수 전체의 집합에서 연속이 되도록 하는 모든 정수 $a$의 값의 곱은? [4.7점]",
    "choices": [
      "$-20$",
      "$-8$",
      "$8$",
      "$10$",
      "$20$"
    ],
    "answer": "④",
    "solution": "함수 $\\frac{g(x)}{f(x)}$가 실수 전체의 집합에서 연속이 되려면 모든 실수 $x$에서 분모 $f(x) \\ne 0$이어야 하고, 경계 $x=-1$에서 연속이어야 한다.\n\n\n1. $x < -1$에서 $f(x)=x(x-a)$이다. 만약 정수 $a < -1$이면 $x=a$에서 $f(a)=0$이고 분자 $g(a)=a^2+2 > 0$이므로 발산하여 불연속이다. 또한 $a=-1$이면 $x=-1$에서 분모의 좌극한은 $0$이고 분자의 좌극한은 $3$이므로 연속이 아니다. 따라서 $a>-1$이다. 또한 $x \\ge -1$에서는 정수 $a$에 대해 $a^2-19 \\ne 0$이다.\n2. $x=-1$에서의 연속 조건을 확인한다. $g(-1)=2-a$이다.\n* $a=2$이면 $g(-1)=0$이고 $\\lim_{x \\to -1-} f(x) = 1+2 = 3 \\ne 0$, $f(-1)=4-19=-15 \\ne 0$이므로 좌극한과 함숫값이 모두 $0$이 되어 연속이다.\n* $a \\ne 2$이면 $g(-1) \\ne 0$이므로 $\\lim_{x \\to -1-} f(x) = f(-1)$이어야 한다. 즉 $1+a = a^2-19 \\iff a^2-a-20=(a-5)(a+4)=0$이다. $a>-1$이므로 $a=5$만 가능하다. 따라서 가능한 정수 $a$는 $2, 5$이고 그 곱은 $2 \\times 5 = 10$이다. 정답은 ④이다.",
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
    "difficultyReason": "구간 내 분모 0 배제 조건과 경계에서 분자가 0인 경우를 빠짐없이 경우 분류해야 하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "분모가 0이 되지 않을 정수 조건(a>=-1)과 x=-1 연속 조건을 분자 0 여부로 분류한다.",
    "decisiveStep": "a>=-1 범위에서 g(-1)=0인 a=2와 분모 일치 방정식 a^2-a-20=0의 근 a=5를 찾는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "구간별 분모 함수를 갖는 분수함수의 실수 전체 연속 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q13",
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
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "CC_TANGENT_NORMAL_TRIANGLE_LIMIT",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "그림과 같이 곡선 $y=2x^2$ 위의 점 $\\mathrm{P}(t, 2t^2)$에서의 접선이 $y$축과 만나는 점을 $\\mathrm{Q}$라 하고, 점 $\\mathrm{P}$를 지나고 이 접선에 수직인 직선이 $x$축과 만나는 점을 $\\mathrm{R}$이라 하자. 삼각형 $\\mathrm{PQR}$의 넓이를 $S(t)$라 할 때, $\\lim_{t \\to \\infty} \\frac{S(t)}{4t^5+1}$의 값은? (단, $t > 0$이다.) [4.8점]",
    "choices": [
      "$\\frac{1}{2}$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$y'=4x$이므로 점 $\\mathrm{P}(t, 2t^2)$에서의 접선의 기울기는 $4t$이고 방정식은 $$y - 2t^2 = 4t(x-t) \\iff y = 4tx - 2t^2$$ 이므로 $\\mathrm{Q}=(0, -2t^2)$이다. 점 $\\mathrm{P}$를 지나고 접선에 수직인 직선의 기울기는 $-\\frac{1}{4t}$이므로 방정식은 $$y - 2t^2 = -\\frac{1}{4t}(x-t)$$ 이다. $y=0$을 대입하면 $-8t^3 = -(x-t)$, 즉 $\\mathrm{R}=(t+8t^3, 0)$이다. 두 직선 $\\mathrm{PQ}$와 $\\mathrm{PR}$이 수직이므로 $$\\overline{\\mathrm{PQ}} = \\sqrt{t^2 + (4t^2)^2} = t\\sqrt{1+16t^2}, \\quad \\overline{\\mathrm{PR}} = \\sqrt{(8t^3)^2 + (-2t^2)^2} = 2t^2\\sqrt{1+16t^2}$$ 이고 넓이는 $$S(t) = \\frac{1}{2} \\overline{\\mathrm{PQ}} \\cdot \\overline{\\mathrm{PR}} = t^3(1+16t^2) = 16t^5 + t^3$$ 이다. 따라서 $\\lim_{t \\to \\infty} \\frac{16t^5+t^3}{4t^5+1} = \\frac{16}{4} = 4$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 y=2x^2 위 점 P에서의 접선과 수선의 발이 이루는 좌표평면 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 수선 방정식을 세워 절편을 t의 식으로 표현하고 넓이 극한까지 연결하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "접선과 수직인 직선의 절편 좌표를 t로 나타낸 뒤 직각삼각형 PQR의 넓이 S(t)를 구한다.",
    "decisiveStep": "Q(0,-2t^2), R(t+8t^3,0)으로부터 S(t)=16t^5+t^3을 구해 극한 4를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "접선과 법선의 축 절편으로 만든 삼각형 넓이의 무한대 극한"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q14",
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
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_매산고_2학기_중간_고2_수학II_유사/q14-problem.plan.json",
    "image": "assets/images/22_매산고_2학기_중간_고2_수학II_유사/q14-problem.svg",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_매산고_2학기_중간_고2_수학II_유사/q14-solution.plan.json",
    "solutionImage": "assets/images/22_매산고_2학기_중간_고2_수학II_유사/q14-solution.svg"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_POLY_DEGREE_FACTOR_LIMIT",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "최고차항의 계수가 $1$이고 상수함수가 아닌 두 다항함수 $f(x), g(x)$가 다음 조건을 만족시킨다.\n\n\n(가) $f(1)=f(2)+2$ (나) $\\lim_{x \\to \\infty} \\frac{f(x)g(x)}{x^n}$가 실수가 되기 위한 자연수 $n$의 최솟값은 $5$이다. (다) $\\lim_{x \\to 1} \\frac{f(x)g(x)}{(x-1)^m} = 0$을 만족시키는 자연수 $m$의 최댓값은 $3$이다.\n\n\n$g(4) > 10$일 때, $g(5)-f(5)$의 값은? [4.8점]",
    "choices": [
      "$52$",
      "$56$",
      "$60$",
      "$64$",
      "$68$"
    ],
    "answer": "③",
    "solution": "조건 (나)에서 $\\lim_{x \\to \\infty} \\frac{f(x)g(x)}{x^n}$가 실수가 되는 최소 자연수 $n$이 $5$이므로 $f(x)g(x)$는 최고차항의 계수가 $1$인 $5$차 다항식이다. 조건 (다)에서 $m=3$일 때 극한이 $0$이고 $m=4$일 때 $0$이 아니므로 $f(x)g(x)$는 $(x-1)$을 정확히 $4$개 인수로 가진다. 따라서 상수 $c$에 대하여 $$f(x)g(x) = (x-1)^4(x-c)$$ 이다. 만약 $f(x)$가 $x-1$을 인수로 갖지 않으면 $f(x)=x-c$여야 하는데 $f(1)-f(2)=-1 \\ne 2$이므로 조건 (가)에 모순이다. 또 $f(x)$가 $x-c$를 인수로 갖지 않으면 상수함수가 아니므로 $f(x)=(x-1)^k$ ($k\\ge1$)이고, 이 역시 $f(1)-f(2)=-1$로 모순이다. 따라서 $f(x)=(x-1)^k(x-c)$, $g(x)=(x-1)^{4-k}$ ($1 \\le k \\le 3$)의 꼴이다. 조건 (가)에서 $f(1)=0$이므로 $f(2)=-2$이고, $1^k(2-c)=-2$에서 $c=4$이다. 이제 $g(4)=3^{4-k} > 10$을 만족하는 $k \\in\\{1, 2, 3\\}$을 찾으면 $k=1$일 때만 $3^3=27 > 10$이다. 따라서 $f(x)=(x-1)(x-4)$, $g(x)=(x-1)^3$이고, $$g(5)-f(5) = 4^3 - (4 \\cdot 1) = 64 - 4 = 60$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극한 조건으로 곱 다항식의 식을 결정한 뒤 두 조건을 만족하는 인수 배분을 찾는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "무한대 극한으로 곱의 차수를, x=1 극한으로 (x-1)^4 인수를 확정한 뒤 조건 (가)와 g(4)>10으로 분배한다.",
    "decisiveStep": "f(x)=(x-1)^k(x-4), g(x)=(x-1)^{4-k}에서 g(4)>10으로 k=1을 확정한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "무한대와 유한점 극한 조건을 이용한 두 다항식의 차수·인수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q15",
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
    "hold": "",
    "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
    "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "CC_QUADRATIC_DENOM_CONTINUITY_CASES",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "최고차항의 계수가 $1$이고 $f(1)=4$인 이차함수 $f(x)$에 대하여 함수 $g(x)$를 $$g(x) = \\begin{cases} (f(x)-1)^2 & (x \\le -1) \\\\ \\frac{(x+1)^2}{f(x)} & (x > -1) \\end{cases}$$ 이라 하자. 함수 $g(x)$가 실수 전체의 집합에서 연속일 때, $f(3)$의 값이 될 수 있는 모든 실수의 합은? [4.9점]",
    "choices": [
      "$29$",
      "$31$",
      "$33$",
      "$35$",
      "$37$"
    ],
    "answer": "②",
    "solution": "$f(x)=x^2+bx+c$라 하면 $f(1)=1+b+c=4$이므로 $c=3-b$이다. 함수 $g(x)$가 실수 전체에서 연속이려면 $x > -1$에서 $f(x) \\ne 0$이고 $x=-1$에서 연속이어야 한다.\n\n\n1. $f(-1) \\ne 0$인 경우: $\\lim_{x \\to -1+} \\frac{(x+1)^2}{f(x)} = 0$이므로 $g(-1)=(f(-1)-1)^2=0$, 즉 $f(-1)=1$이어야 한다. $f(-1)=1-b+(3-b)=4-2b=1$에서 $b=\\frac{3}{2}$, $c=\\frac{3}{2}$이다. 이때 $f(x)=x^2+\\frac{3}{2}x+\\frac{3}{2}$의 판별식 $D=\\frac{9}{4}-6 < 0$이므로 $f(x) \\ne 0$이고 연속이다. 이때 $f(3)=9+\\frac{9}{2}+\\frac{3}{2}=15$이다.\n2. $f(-1) = 0$인 경우: $4-2b=0$에서 $b=2$, $c=1$이므로 $f(x)=(x+1)^2$이다. 그러면 $x > -1$에서 $f(x) \\ne 0$이고 $g(x)=\\frac{(x+1)^2}{(x+1)^2}=1$, $g(-1)=(0-1)^2=1$이므로 실수 전체에서 연속이다. 이때 $f(3)=(3+1)^2=16$이다. 따라서 가능한 $f(3)$의 값의 합은 $15+16=31$이다. 정답은 ②이다.",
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
    "difficultyReason": "경계에서의 분모가 0인 경우와 0이 아닌 경우를 모두 확인하고 판별식까지 검증하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "경계 x=-1에서 f(-1)!=0인 경우와 f(-1)=0인 경우로 나누어 이차함수 f(x)를 결정한다.",
    "decisiveStep": "f(-1)=1일 때 f(3)=15, f(-1)=0일 때 f(x)=(x+1)^2으로 f(3)=16을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_FUNCTION_BRANCH_SELECTION",
      "why": "분모가 이차함수인 구간별 함수의 실수 전체 연속 조건 분기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q16",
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
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "templateKey": "TPL_CONTINUITY_FUNCTION_BRANCH_SELECTION"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PRODUCT_RULE_EVAL_AT_POINT",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "미분법"
    ],
    "content": "[단답형 1] 함수 $f(x)=(x^3-2x)(x^2-4x+1)$에 대하여 $f'(2)$의 값을 구하시오. [4.0점]",
    "choices": [],
    "answer": "-30",
    "solution": "$u(x)=x^3-2x$, $v(x)=x^2-4x+1$이라 하면 곱의 미분법에 의해 $f'(x)=u'(x)v(x)+u(x)v'(x)$이다. $u(2)=8-4=4$, $u'(2)=3(2)^2-2=10$, $v(2)=4-8+1=-3$, $v'(2)=2(2)-4=0$이므로 $$f'(2) = 10 \\cdot (-3) + 4 \\cdot 0 = -30$$ 이다. 정답은 $-30$이다.",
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
    "difficultyReason": "전개하지 않고 곱의 미분법에 숫자를 바로 대입해 계산하는 기초 단답형 문항이다.",
    "level": "하",
    "primaryMethod": "두 다항식의 곱의 미분법 공식에 x=2에서의 함숫값과 미분계수를 대입한다.",
    "decisiveStep": "u'(2)v(2)+u(2)v'(2) = 10(-3)+4(0) = -30을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "곱의 미분법을 이용한 특정 점에서의 미분계수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q17",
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
    "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
    "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION"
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
    "conceptClusterKey": "CC_QUADRATIC_ROOT_DIFF_BY_LIMIT",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "[단답형 2] 최고차항의 계수가 $1$인 이차함수 $f(x)$가 $$\\lim_{x \\to a} \\frac{f(x)-(x-a)}{f(x)+(x-a)} = \\frac{9}{11}$$ 을 만족시킨다. 방정식 $f(x)=0$의 두 근을 $\\alpha, \\beta$라 할 때, $|\\beta-\\alpha|$의 값을 구하시오. (단, $a$는 상수이다.) [5.0점]",
    "choices": [],
    "answer": "10",
    "solution": "만약 $f(a) \\ne 0$이면 주어진 극한값은 $\\frac{f(a)}{f(a)} = 1$이 되어 $\\frac{9}{11}$과 모순이다. 따라서 $f(a)=0$이다. 최고차항의 계수가 $1$이므로 다른 한 근을 $b$라 두면 $f(x)=(x-a)(x-b)$이다. $x \\ne a$에서 $x-a$를 약분하면 $$\\lim_{x \\to a} \\frac{(x-a)(x-b-1)}{(x-a)(x-b+1)} = \\frac{a-b-1}{a-b+1} = \\frac{9}{11}$$ 이다. 대각선 곱셈을 하면 $11(a-b-1) = 9(a-b+1)$, 즉 $2(a-b)=20$이므로 $a-b=10$이다. 두 근이 $a, b$이므로 $|\\beta-\\alpha|=|a-b|=10$이다. 정답은 $10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극한값이 1이 아니라는 단서로 f(a)=0을 먼저 추론한 뒤 약분해야 하는 중급 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "극한값이 1이 아님을 이용해 f(a)=0을 도출하고 (x-a)를 약분해 두 근의 차를 구한다.",
    "decisiveStep": "(a-b-1)/(a-b+1)=9/11을 풀어 |a-b|=10을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_FACTOR_CANCEL",
      "why": "0/0꼴 판별 및 공통인수 약분을 통한 이차방정식 두 근의 차 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q18",
      "format": "서답형",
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
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_FACTOR_CANCEL"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "CC_FG_PRODUCT_CONTINUOUS_QUOTIENT",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "[단답형 3] 두 실수 $a, k$에 대하여 실수 전체의 집합에서 연속인 함수 $f(x)$가 다음과 같다. $$f(x) = \\begin{cases} x-k & (x < k) \\\\ x^2+ax & (x \\ge k) \\end{cases}$$ 실수 전체의 집합에서 연속인 함수 $g(x)$가 모든 실수 $x$에 대하여 $f(x)g(x)=x(x-1)(x-3)$을 만족시킬 때, $g(8)$의 최댓값을 구하시오. [6.0점]",
    "choices": [],
    "answer": "5",
    "solution": "$f(x)$가 $x=k$에서 연속이므로 $0 = k^2+ak = k(k+a)$이다. 또한 $x<k$에서 $g(x)=\\frac{x(x-1)(x-3)}{x-k}$가 $x=k$에서 발산하지 않고 연속이려면 분자도 $x=k$에서 $0$이어야 하므로 $k \\in\\{0, 1, 3\\}$이다.\n\n\n1. $k=0$일 때: $x<0$에서 $g(x)=(x-1)(x-3)$이므로 $\\lim_{x \\to 0-} g(x) = 3$이다. $x>0$에서 $f(x)=x(x+a)$이므로 $g(x)=\\frac{(x-1)(x-3)}{x+a}$이다. $x=0$에서 연속이려면 $a \\ne 0$이고 $\\frac{3}{a}=3$, 즉 $a=1$이다. 이때 $g(8)=\\frac{7 \\cdot 5}{9}=\\frac{35}{9}$이다.\n2. $k=1$일 때: $1+a=0$에서 $a=-1$이다. $x<1$에서 $g(x)=x(x-3)$, $x>1$에서 $g(x)=\\frac{x(x-1)(x-3)}{x(x-1)}=x-3$이며 $x=1$에서 좌우 극한이 모두 $-2$로 일치해 연속이다. 이때 $g(8)=8-3=5$이다.\n3. $k=3$일 때: $3+a=0$에서 $a=-3$이다. $x<3$에서 $g(x)=x(x-1)$, $x>3$에서 $g(x)=x-1$이므로 $x=3$에서 좌극한 $6$과 우극한 $2$가 달라 불연속이다. 따라서 가능한 $g(8)$은 $\\frac{35}{9}$와 $5$이므로 최댓값은 $5$이다. 정답은 $5$이다.",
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
    "difficultyReason": "경계 연속 조건과 분모 영점 소거 조건으로 가능한 k를 3개로 제한한 뒤 각각 검증하는 중상 단답형 문항이다.",
    "level": "중상",
    "primaryMethod": "f(x)의 연속 조건 k(k+a)=0과 x<k에서 g(x)의 발산 배제로 k 후보를 {0,1,3}으로 좁혀 각각 연속성을 검증한다.",
    "decisiveStep": "k=0일 때 a=1(g(8)=35/9), k=1일 때 a=-1(g(8)=5), k=3일 때 불연속임을 판별한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "곱 함수가 다항식일 때 나눗셈으로 정의되는 함수의 연속성 경우 분류"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q19",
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
    "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH"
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
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PIECEWISE_DIFF_CONT_AND_SLOPE",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "[서술형 1] 함수 $$f(x) = \\begin{cases} x^3+ax+b & (x < 1) \\\\ bx+5 & (x \\ge 1) \\end{cases}$$ 이 실수 전체의 집합에서 미분가능할 때, $a \\times b$의 값을 구하는 과정을 서술하시오. (단, $a, b$는 상수이다.) [10.0점]",
    "choices": [],
    "answer": "28",
    "solution": "구간별 다항함수 $f(x)$가 실수 전체에서 미분가능하려면 경계 $x=1$에서 연속이고 좌미분계수와 우미분계수가 같아야 한다. (1) 연속 조건: $\\lim_{x \\to 1-} f(x) = f(1)$에서 $$1 + a + b = b + 5 \\implies a = 4$$ (2) 미분가능 조건: $x<1$에서 도함수는 $3x^2+a$, $x>1$에서 도함수는 $b$이므로 $x=1$에서의 좌미분계수와 우미분계수가 같아야 한다. $$3(1)^2 + a = b \\implies b = 3 + 4 = 7$$ 따라서 $a \\times b = 4 \\times 7 = 28$이다. 정답은 $28$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계에서 연속과 좌우 미분계수 일치를 순차적으로 서술하는 기본 서술형 문항이다.",
    "level": "중하",
    "primaryMethod": "경계 x=1에서의 연속 조건과 좌·우미분계수 일치 조건을 차례로 적용해 a, b를 구한다.",
    "decisiveStep": "연속 조건으로 a=4를 먼저 구하고 좌우 미분계수 일치로 b=7을 결정한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "구간별 함수의 경계에서의 연속성과 미분가능성 서술"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q20",
      "format": "서답형",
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
    "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_COMPOSITE_CONTINUITY_AND_DIFF_PROD",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "[서술형 2] 최고차항의 계수가 $\\frac{1}{9}$인 삼차함수 $f(x)$와 상수 $a$에 대하여 함수 $$g(x) = \\begin{cases} |x| & (|x| \\le 1) \\\\ 3x+a & (|x| > 1) \\end{cases}$$ 는 다음 조건을 만족시킨다.\n\n\n(가) 방정식 $f'(x)=-1$의 실근이 존재한다. (나) 두 함수 $(g \\circ f')(x)$, $(f' \\circ g)(x)$는 모두 실수 전체의 집합에서 연속이다. (다) 함수 $f(x)g(x)$는 $x=1$에서 미분가능하다.\n\n\n$f'(1)$의 값을 구하는 과정을 서술하시오. [10.0점]",
    "choices": [],
    "answer": "2",
    "solution": "$h(x)=f'(x)$라 하면 $h(x)$는 최고차항의 계수가 $\\frac{1}{3}$인 아래로 볼록한 이차함수이다. (1) $(h \\circ g)(x)$의 연속성: $g(x)$는 $x=-1$에서 좌극한 $a-3$, 함숫값 $1$을 갖고, $x=1$에서 함숫값 $1$, 우극한 $a+3$을 갖는다. $h(g(x))$가 연속이려면 $$h(a-3) = h(1), \\qquad h(a+3) = h(1)$$ 이어야 한다. 만약 $a-3 \\ne 1$이고 $a+3 \\ne 1$이면 이차함수 $h$의 대칭축이 $\\frac{a-2}{2}$이면서 동시에 $\\frac{a+4}{2}$여야 하므로 모순이다. 따라서 $a-3=1$($a=4$) 또는 $a+3=1$($a=-2$)이다. (2) $(g \\circ h)(x)$의 연속성으로 $a$ 결정: 만약 $a=4$이면 $g(u)$는 $u=1$에서 좌극한 $1$, 우극한 $7$로 불연속이다. 그런데 조건 (가)에 의해 $h$의 최솟값은 $-1$ 이하이고 $\\lim_{x \\to \\infty} h(x) = \\infty$이므로 $h(x)$는 반드시 $u=1$을 가로지르며, 그 점에서 $(g \\circ h)(x)$가 불연속이 되어 모순이다. 따라서 $a=-2$이다. (3) $h(x)$ 결정: $a=-2$일 때 $g(u)$의 유일한 불연속점은 $u=-1$이고, $h(-5)=h(1)$이므로 $h(x)$의 대칭축은 $x=\\frac{-5+1}{2}=-2$이다. 즉 $$h(x) = \\frac{1}{3}(x+2)^2 + d$$ 이다. 조건 (가)에 의해 $d \\le -1$인데, 만약 $d < -1$이면 $h(x)$가 $u=-1$을 가로질러 $(g \\circ h)(x)$가 불연속이 되므로 모순이다. 따라서 $d = -1$이고, 이때 $h(x) \\ge -1$이므로 $(g \\circ h)(x)$는 실수 전체에서 연속이다. (4) 조건 (다) 확인 및 결론: $a=-2$일 때 $x=1$ 근처에서 $g(x)=x$($x \\le 1$), $g(x)=3x-2$($x > 1$)이다. 곱 $f(x)g(x)$의 $x=1$에서의 좌미분계수는 $f'(1)+f(1)$, 우미분계수는 $f'(1)+3f(1)$이므로 미분가능 조건은 $f(1)=0$이며 이는 $f(x)$의 적분상수를 정해 항상 만족시킬 수 있다. 따라서 $f'(1) = h(1) = \\frac{1}{3}(1+2)^2 - 1 = 2$이다. 정답은 $2$이다.",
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
    "difficultyReason": "두 방향 합성함수의 연속 조건을 이차함수 대칭축·치역과 결합해 도함수를 유일하게 결정하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "f'og 연속으로 a 후보를 {-2, 4}로 좁히고 gof' 연속과 조건 (가)로 a=-2 및 최솟값 d=-1을 확정한다.",
    "decisiveStep": "a=-2, 대칭축 x=-2, 최솟값 d=-1을 확정해 f'(x)=(1/3)(x+2)^2-1을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "합성함수의 연속성과 곱 함수의 미분가능성을 결합한 도함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고2_수학II_유사_Q21",
      "format": "서답형",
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
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
    "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION"
  }
];
