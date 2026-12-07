/* 2023학년도 복성고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "23_복성고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "23_복성고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "23_복성고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_복성고_2학기_중간_고2_수학II.js",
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
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_INF_LIMIT_DEGREE_RATIO",
    "category": "함수의 극한 > 함수의 극한값의 계산",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한값의 계산",
      "∞/∞ 꼴"
    ],
    "content": "$\\displaystyle\\lim_{x\\to\\infty}\\dfrac{3x^2+2}{x^2-4}$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "분자와 분모가 모두 $x$에 대한 이차식이므로 분모와 분자를 $x^2$으로 나누면 $$\\lim_{x\\to\\infty}\\dfrac{3x^2+2}{x^2-4} = \\lim_{x\\to\\infty}\\dfrac{3+\\dfrac{2}{x^2}}{1-\\dfrac{4}{x^2}} = \\dfrac{3+0}{1-0} = 3$$ 이다. 정답은 ③이다.",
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
    "difficultyReason": "이차식의 무한대 극한에서 최고차항 계수 비만 읽는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "이차 유리식 (3x^2+2)/(x^2-4)의 분모·분자를 x^2으로 나누어 최고차항 계수비 3/1을 구한다.",
    "decisiveStep": "2/x^2, 4/x^2 항이 0으로 수렴해 3을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한값의 계산",
      "l4": "∞/∞ 꼴"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "동차 무한대 유리식의 최고차항 계수비 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q01",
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
    "conceptClusterKey": "CC_SQUEEZE_INF_LIMIT",
    "category": "함수의 극한 > 함수의 극한에 대한 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한에 대한 성질",
      "극한의 대소 관계"
    ],
    "content": "모든 양의 실수 $x$에 대하여 $2-\\dfrac{3}{x}\\lt f(x)\\lt2+\\dfrac{7}{x}$일 때, $\\displaystyle\\lim_{x\\to\\infty}f(x)$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$x\\to\\infty$일 때 부등식 양 끝의 극한값을 구하면 $$\\lim_{x\\to\\infty}\\left(2-\\dfrac{3}{x}\\right) = 2, \\quad \\lim_{x\\to\\infty}\\left(2+\\dfrac{7}{x}\\right) = 2$$ 이다. 함수의 극한의 대소 관계에 의하여 $\\displaystyle\\lim_{x\\to\\infty}f(x)=2$이다. 정답은 ②이다.",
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
    "difficultyReason": "3/x, 7/x가 0으로 감을 확인하고 양 끝 극한값 2를 바로 읽는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "부등식 양변 2-3/x와 2+7/x의 x->infty 극한이 모두 2임을 이용해 샌드위치 정리를 적용한다.",
    "decisiveStep": "양변 극한이 모두 2로 수렴하므로 f(x)의 극한도 2이다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한에 대한 성질",
      "l4": "극한의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "무한대 극한의 대소 관계(샌드위치 정리) 직접 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q02",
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
    "conceptClusterKey": "CC_QUADRATIC_DERIVATIVE_EVAL",
    "category": "도함수 > 도함수",
    "tags": [
      "미분",
      "도함수",
      "미분법"
    ],
    "content": "$f(x)=5x^2-4x+1$에 대하여 $f'(2)$의 값은? [3.7점]",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "④",
    "solution": "$f(x)=5x^2-4x+1$을 미분하면 $$f'(x) = 10x - 4$$ 이므로 $f'(2) = 10 \\times 2 - 4 = 16$이다. 정답은 ④이다.",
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
    "difficultyReason": "이차다항식을 미분하고 x=2를 대입하는 단순 계산 문항이다.",
    "level": "하",
    "primaryMethod": "이차함수 5x^2-4x+1의 도함수 10x-4를 구한 뒤 x=2를 대입한다.",
    "decisiveStep": "f'(2)=10(2)-4=16을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수",
      "l3": "도함수",
      "l4": "미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "이차함수의 도함수 계산 및 x=2 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q03",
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
    "conceptClusterKey": "CC_AVERAGE_RATE_ADDITIVE",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "평균변화율"
    ],
    "content": "함수 $f(x)$에 대하여 $x$의 값이 $1$에서 $3$까지 변할 때 평균변화율은 $2$이고, $x$의 값이 $3$에서 $6$까지 변할 때 평균변화율은 $4$일 때, $x$의 값이 $1$에서 $6$까지 변할 때 평균변화율은? [3.7점]",
    "choices": [
      "$\\dfrac{12}{5}$",
      "$\\dfrac{13}{5}$",
      "$\\dfrac{14}{5}$",
      "$3$",
      "$\\dfrac{16}{5}$"
    ],
    "answer": "⑤",
    "solution": "두 구간에서의 함숫값의 변화량은 각각 $$\\begin{aligned} f(3) - f(1) &= 2 \\times (3 - 1) = 4 \\\\ f(6) - f(3) &= 4 \\times (6 - 3) = 12 \\end{aligned}$$ 이므로 $f(6) - f(1) = {f(6) - f(3)} + {f(3) - f(1)} = 12 + 4 = 16$이다. 따라서 $x$의 값이 $1$에서 $6$까지 변할 때의 평균변화율은 $$\\dfrac{f(6)-f(1)}{6-1} = \\dfrac{16}{5}$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "각 구간의 평균변화율에 구간 길이를 곱해 함숫값 차이를 합산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "두 구간 [1,3]과 [3,6]의 함숫값 증가량 4와 12를 더해 전체 구간 길이 5로 나눈다.",
    "decisiveStep": "f(6)-f(1)=4+12=16을 구간 길이 5로 나누어 16/5를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "평균변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
      "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
      "why": "인접 두 구간의 평균변화율을 합산해 전체 구간 평균변화율 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q04",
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_GRAPH_LIMIT_AND_DISCONT_COUNT",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "그래프에서 불연속점과 극한 판정"
    ],
    "content": "함수 $f$는 $(-3,3)$에서 다음과 같은 성질을 갖는다. $x=1$에서만 좌극한과 우극한이 서로 다르고, $x=-1$ 및 $x=2$에서는 양쪽 극한이 같지만 함숫값과 다르다. 그 밖의 점에서는 연속이다. 이때 열린구간 $(-3,3)$에서 극한값이 존재하지 않는 점의 $x$좌표를 $a$라 하고, 불연속인 점의 개수를 $b$라 하자. 이때 $a+b$의 값은? [3.9점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "열린구간 $(-3, 3)$에서 그래프를 관찰하면 다음과 같다. - 좌극한과 우극한이 다른 점은 $x=1$($\\lim_{x\\to1-}f(x)=1,\\ \\lim_{x\\to1+}f(x)=2$)뿐이므로 극한값이 존재하지 않는 점은 $a = 1$이다. - 불연속인 점은 극한값과 함숫값이 다른 $x=-1$, $x=2$와 극한값이 존재하지 않는 $x=1$의 총 $3$개이므로 $b = 3$이다. 따라서 $a + b = 1 + 3 = 4$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 함수 y=f(x)의 열린구간 (-3,3) 극한값·불연속점 판독용 좌표평면 그래프가 필요하다.",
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
    "difficultyReason": "점프 불연속(극한 비존재)과 구멍 불연속(극한 존재·불연속)을 그래프에서 정확히 구분해 세는 문항이다.",
    "level": "하",
    "primaryMethod": "그래프에서 좌·우극한이 다른 점 x=1(a=1)과 극한·함숫값 불일치 및 점프 지점 x=-1, 1, 2(b=3)를 판독한다.",
    "decisiveStep": "극한 비존재 점(a=1)과 제거가능 불연속점(x=-1, 2)을 합해 b=3을 센다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "그래프에서 불연속점과 극한 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
      "why": "그래프에서 극한 비존재 지점과 불연속점 개수 판독"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q05",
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
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_PIECEWISE_LIMIT_EXISTENCE_CHOICE",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "구간별 함수의 극한 존재 여부"
    ],
    "content": "함수 $f(x)=\\begin{cases}\\dfrac{1}{x}&(x\\gt1) \\\\ 3x^2-2&(-1\\le x\\le1) \\\\ \\dfrac{1}{x+1}+3&(x\\lt-1)\\end{cases}$에 대하여 다음 중 극한값이 존재하지 않는 것은? [4점]",
    "choices": [
      "$\\displaystyle\\lim_{x\\to-\\infty}f(x)$",
      "$\\displaystyle\\lim_{x\\to-1}f(x)$",
      "$\\displaystyle\\lim_{x\\to0}f(x)$",
      "$\\displaystyle\\lim_{x\\to1}f(x)$",
      "$\\displaystyle\\lim_{x\\to\\infty}f(x)$"
    ],
    "answer": "②",
    "solution": "각 보기의 극한값을 구하면 다음과 같다. ① $\\displaystyle\\lim_{x\\to-\\infty}f(x) = \\lim_{x\\to-\\infty}\\left(\\dfrac{1}{x+1}+3\\right) = 3$ ② $x\\to-1-$일 때 $x+1\\to0-$이므로 $\\dfrac{1}{x+1}+3\\to-\\infty$로 발산하고, $x\\to-1+$일 때 $3x^2-2\\to1$이므로 $\\displaystyle\\lim_{x\\to-1}f(x)$는 존재하지 않는다. ③ $\\displaystyle\\lim_{x\\to0}f(x) = 3(0)^2 - 2 = -2$ ④ $\\displaystyle\\lim_{x\\to1-}f(x) = 3(1)^2 - 2 = 1,\\ \\lim_{x\\to1+}f(x) = \\dfrac{1}{1} = 1$이므로 $\\displaystyle\\lim_{x\\to1}f(x) = 1$ ⑤ $\\displaystyle\\lim_{x\\to\\infty}f(x) = \\lim_{x\\to\\infty}\\dfrac{1}{x} = 0$\n\n\n따라서 극한값이 존재하지 않는 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 x=-1에서 유리함수 분모가 0이 되어 발산하는 지점을 5개 보기 중 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 극한 후보 중 x=-1에서 좌극한이 -infty로 발산하고 우극한이 1임을 확인해 비존재 극한을 찾는다.",
    "decisiveStep": "x->-1-에서 1/(x+1)->-infty로 발산함을 판정한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "구간별 함수의 극한 존재 여부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "구간별 유리·다항함수의 각 지점 및 무한대 극한 존재 여부 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q06",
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_CONTINUITY_SQRT_FACTOR_CANCEL",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "(x-a)f(x)=g(x) 꼴의 연속"
    ],
    "content": "$x\\ge0$인 모든 실수 $x$에서 연속인 함수 $f(x)$가 $(x-1)f(x)=a\\sqrt{x}+b$를 만족시키고 $f(1)=4$일 때, 상수 $a, b$에 대하여 $a-b$의 값은? [4.1점]",
    "choices": [
      "$4$",
      "$8$",
      "$10$",
      "$12$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "등식 $(x-1)f(x) = a\\sqrt{x} + b$에 $x=1$을 대입하면 좌변이 $0$이므로 $$a + b = 0 \\implies b = -a$$ 이다. 따라서 $x \\ne 1$일 때 $$f(x) = \\dfrac{a(\\sqrt{x}-1)}{x-1} = \\dfrac{a(\\sqrt{x}-1)}{(\\sqrt{x}-1)(\\sqrt{x}+1)} = \\dfrac{a}{\\sqrt{x}+1}$$ 이다. $f(x)$가 $x=1$에서 연속이므로 $$f(1) = \\lim_{x\\to1}f(x) = \\dfrac{a}{\\sqrt{1}+1} = \\dfrac{a}{2} = 4 \\implies a = 8$$ 이고 $b = -8$이다. 따라서 $a - b = 8 - (-8) = 16$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "x=1 대입과 무리식 인수분해 약분 후 연속 조건 f(1)=a/2를 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "x=1 대입으로 b=-a를 구한 뒤 x-1=(sqrt(x)-1)(sqrt(x)+1)로 약분해 f(1)=a/2=4를 푼다.",
    "decisiveStep": "x-1 인수분해 약분 후 연속성 lim f(x)=f(1)로 a=8을 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "(x-a)f(x)=g(x) 꼴의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "방정식 (x-1)f(x)=g(x)에서 약분 후 극한과 함숫값 일치"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q07",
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
    "conceptClusterKey": "CC_ABS_EXTREMUM_CLOSED_INTERVAL",
    "category": "함수의 연속 > 최대·최소 정리",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "최대·최소 정리",
      "닫힌구간에서 절댓값 함수의 최대·최소"
    ],
    "content": "닫힌구간 $[-4,1]$에서 $f(x)=|x+2|+3$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$은? [4.1점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "함수 $f(x) = |x+2| + 3$은 $x = -2 \\in [-4, 1]$에서 최솟값 $m = f(-2) = 0 + 3 = 3$을 갖는다. 구간의 양 끝점에서의 함숫값은 $$f(-4) = |-2| + 3 = 5, \\quad f(1) = |3| + 3 = 6$$ 이므로 최댓값은 $M = 6$이다. 따라서 $M + m = 6 + 3 = 9$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최대·최소 정리 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 일차함수의 꼭짓점과 구간 끝점 3개 값만 비교하면 되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "절댓값 함수 |x+2|+3의 꼭짓점 x=-2와 양 끝점 x=-4, 1의 함숫값을 비교해 M, m을 구한다.",
    "decisiveStep": "꼭짓점 x=-2에서 m=3, 오른쪽 끝점 x=1에서 M=6을 찾는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "최대·최소 정리",
      "l4": "닫힌구간에서 절댓값 함수의 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "닫힌구간 내 절댓값 꼭짓점과 양 끝점 함숫값 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q08",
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
    "variationType": "CONDITION",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_PROPOSITION_COUNTEREXAMPLE",
    "category": "함수의 극한 > 함수의 극한에 대한 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한에 대한 성질",
      "극한의 참·거짓 판별"
    ],
    "content": "다음 보기 중 두 함수 $f(x)$, $g(x)$에 대한 설명으로 옳은 것만을 있는 대로 고른 것은? [4.1점]\n\n\n<보기> ㄱ. $\\displaystyle\\lim_{x\\to1}\\dfrac{x-1}{f(x)}=0$이면 $\\displaystyle\\lim_{x\\to1}f(x)=0$이다. ㄴ. 모든 실수 $x$에 대하여 $f(x)\\lt g(x)$이면 $\\displaystyle\\lim_{x\\to a}f(x)\\lt\\lim_{x\\to a}g(x)$이다. ㄷ. 극한값 $\\displaystyle\\lim_{x\\to a}f(x)$, $\\displaystyle\\lim_{x\\to a}{f(x)-g(x)}$가 존재하면 $\\displaystyle\\lim_{x\\to a}g(x)$가 존재한다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ"
    ],
    "answer": "③",
    "solution": "각 명제의 참·거짓을 판별하면 다음과 같다.\n\n\nㄱ. 반례로 $f(x)=1$을 잡으면 $\\displaystyle\\lim_{x\\to1}\\dfrac{x-1}{1} = 0$이지만 $\\displaystyle\\lim_{x\\to1}f(x) = 1 \\ne 0$이다. (거짓)\n\n\nㄴ. 모든 실수 $x$에서 $f(x) \\lt g(x)$이더라도 두 극한이 존재할 때 등호가 성립할 수 있다. 예를 들어 $a=0$에서 $g(x)=1$, $f(x)=1-|x|,(x\\ne0),\\ f(0)=0$이면 항상 $f(x)\\lt g(x)$이지만 $\\displaystyle\\lim_{x\\to0}f(x)=\\lim_{x\\to0}g(x)=1$이다. (거짓)\n\n\nㄷ. $g(x) = f(x) - {f(x) - g(x)}$이고 두 함수 $f(x)$와 $f(x)-g(x)$의 $x\\to a$에서의 극한값이 모두 존재하므로 극한의 기본 성질에 의해 $\\displaystyle\\lim_{x\\to a}g(x)$도 존재한다. (참)\n\n\n따라서 옳은 것은 ㄷ뿐이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한에 대한 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극한의 성질이 성립하기 위한 수렴 전제와 엄격 부등식 극한에서의 등호 가능성을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "ㄱ·ㄴ은 반례(f=1 및 등호 수렴 사례)로 반증하고, ㄷ은 g=f-(f-g)의 차 성질로 증명한다.",
    "decisiveStep": "ㄱ은 상수함수 f(x)=1, ㄴ은 극한 대소 관계의 등호 성립 가능성으로 반증한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한에 대한 성질",
      "l4": "극한의 참·거짓 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "극한의 사칙연산 성질 및 대소 관계 등호 성립 여부의 진위 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q09",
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
    "conceptClusterKey": "CC_PIECEWISE_DIFF_LINEAR_CUBIC",
    "category": "미분계수와 도함수 > 미분가능성과 연속성",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속성",
      "경계점 미분가능 조건"
    ],
    "content": "$f(x)=\\begin{cases}x^3+bx^2+4&(x\\ge1)\\\\ ax-3&(x\\lt1)\\end{cases}$가 $x=1$에서 미분가능할 때, $a+b$의 값은? [4.1점]",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "$x=1$에서 연속이어야 하므로 $f(1) = \\lim_{x\\to1-}f(x)$에서 $$1 + b + 4 = a - 3 \\implies a - b = 8$$ 이다. 또한 좌미분계수와 우미분계수가 같아야 하므로 $$a = (3x^2 + 2bx)\\big|_{x=1} = 3 + 2b$$ 이다. 두 식을 연립하면 $(3 + 2b) - b = 8$에서 $b = 5$이고 $a = 13$이다. 따라서 $a + b = 13 + 5 = 18$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속성 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=1에서 연속식과 도함수 등식을 세워 일차연립방정식을 푸는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "x=1에서 연속 조건 a-b=8과 미분계수 일치 조건 a=3+2b를 연립해 a, b를 구한다.",
    "decisiveStep": "연립방정식 a-b=8, a=3+2b에서 b=5, a=13을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속성",
      "l4": "경계점 미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "x=1에서 연속 및 좌·우미분계수 일치 연립"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q10",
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
    "conceptClusterKey": "CC_DERIVATIVE_DEF_TWO_INCREMENTS",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "미분계수 정의 변형"
    ],
    "content": "$x=1$에서 미분가능한 함수 $f(x)$에 대하여 $\\displaystyle\\lim_{h\\to0}\\dfrac{f(1-3h)-f(1+h)}{2h}=6$일 때, $f'(1)$의 값은? [4.2점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "분자에 $f(1)$을 더하고 빼서 미분계수의 정의 꼴로 분리하면 $$\\begin{aligned} \\\\ lim_{h\\to0}\\dfrac{f(1-3h)-f(1+h)}{2h} &= \\\\ lim_{h\\to0}\\left(\\dfrac{f(1-3h)-f(1)}{2h} - \\dfrac{f(1+h)-f(1)}{2h}\\right) \\\\ &= -\\dfrac{3}{2}\\lim_{h\\to0}\\dfrac{f(1-3h)-f(1)}{-3h} - \\dfrac{1}{2}\\lim_{h\\to0}\\dfrac{f(1+h)-f(1)}{h} \\\\ &= -\\dfrac{3}{2}f'(1) - \\dfrac{1}{2}f'(1) = -2f'(1) \\end{aligned}$$ 이다. $-2f'(1) = 6$이므로 $f'(1) = -3$이다. 정답은 ①이다.",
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
    "difficultyReason": "분자에 f(1)을 가감한 뒤 각각의 증분 계수 비율을 맞춰 합산하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "분자에 f(1)을 가감하여 (-3/2)f'(1)-(1/2)f'(1)=-2f'(1)=6으로 정리한다.",
    "decisiveStep": "증분 계수 -3/2과 -1/2을 합해 -2f'(1)=6을 푼다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "미분계수 정의 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "두 증분 항을 f(1) 기준으로 분리해 미분계수로 환원"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q11",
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
    "conceptClusterKey": "CC_LIMIT_TO_TANGENT_INTERCEPT",
    "category": "도함수의 활용 > 접선의 방정식",
    "tags": [
      "미분",
      "도함수의 활용",
      "접선의 방정식",
      "미분계수 극한과 접선"
    ],
    "content": "미분가능한 함수 $f$에 대하여 $\\displaystyle\\lim_{x\\to3}\\dfrac{f(x)-4}{x^2-9}=2$일 때, 곡선 $y=f(x)$ 위의 점 $(3,f(3))$에서의 접선의 $y$절편은? [4.3점]",
    "choices": [
      "$-36$",
      "$-32$",
      "$-28$",
      "$-24$",
      "$-20$"
    ],
    "answer": "②",
    "solution": "$x\\to3$일 때 분모 $x^2-9\\to0$이고 극한값이 존재하므로 분자도 $0$으로 수렴해야 한다. 따라서 $f(3) - 4 = 0$, 즉 $f(3) = 4$이다. 이제 극한식을 변형하면 $$\\lim_{x\\to3}\\dfrac{f(x)-f(3)}{x-3} \\cdot \\dfrac{1}{x+3} = \\dfrac{f'(3)}{6} = 2 \\implies f'(3) = 12$$ 이다. 점 $(3, 4)$에서의 접선의 방정식은 $$y - 4 = 12(x - 3) \\implies y = 12x - 32$$ 이므로 $y$절편은 $-32$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선의 방정식 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0/0 극한에서 함숫값과 미분계수를 동시에 읽어 접선 방정식을 세우는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "0/0 극한에서 f(3)=4와 f'(3)/6=2(f'(3)=12)를 구해 접선 y=12x-32의 y절편을 구한다.",
    "decisiveStep": "f(3)=4와 f'(3)=12를 극한에서 추출해 접선 y=12x-32를 세운다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "접선의 방정식",
      "l4": "미분계수 극한과 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "0/0 극한에서 접점 좌표와 기울기를 얻어 접선 방정식 작성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q12",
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
    "conceptClusterKey": "CC_CUBIC_TANGENT_SECOND_INTERSECTION",
    "category": "도함수의 활용 > 접선의 방정식",
    "tags": [
      "미분",
      "도함수의 활용",
      "접선의 방정식",
      "접선과 곡선의 교점"
    ],
    "content": "곡선 $y=x^3-7x$ 위의 점 $A(1,-6)$에서의 접선이 곡선과 다시 만나는 점을 $B$라 할 때, 점 $B$에서의 접선의 기울기는? [4.3점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "①",
    "solution": "$y' = 3x^2 - 7$이므로 점 $A(1, -6)$에서의 접선의 기울기는 $3(1)^2 - 7 = -4$이고, 접선의 방정식은 $$y + 6 = -4(x - 1) \\implies y = -4x - 2$$ 이다. 이 접선과 곡선의 교점의 $x$좌표는 $$x^3 - 7x = -4x - 2 \\implies x^3 - 3x + 2 = 0 \\implies (x-1)^2(x+2) = 0$$ 이므로 점 $B$의 $x$좌표는 $-2$이다. 따라서 점 $B$에서의 접선의 기울기는 $3(-2)^2 - 7 = 12 - 7 = 5$이다. 정답은 ①이다.",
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
    "difficultyReason": "접선 방정식 작성, 삼차방정식 중근 인수분해, 재교점 미분계수 계산의 3단계를 거치는 문항이다.",
    "level": "중",
    "primaryMethod": "A(1,-6)에서의 접선 y=-4x-2와 곡선을 연립한 (x-1)^2(x+2)=0으로 B(-2,6)을 구해 기울기 y'(-2)=5를 계산한다.",
    "decisiveStep": "삼차방정식 x^3-3x+2=(x-1)^2(x+2)=0에서 B의 x좌표 -2를 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용",
      "l3": "접선의 방정식",
      "l4": "접선과 곡선의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
      "why": "삼차곡선 접선의 재교점 x좌표 추출 후 해당 점 접선 기울기 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q13",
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
    "conceptClusterKey": "CC_IVT_EXACT_MIN_ROOTS",
    "category": "함수의 연속 > 사잇값 정리",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "사잇값 정리",
      "연속함수의 방정식 최소 실근 개수"
    ],
    "content": "연속함수 $y=f(x)$의 그래프가 여섯 개의 점 $(-2,-1)$, $(-1,2)$, $(0,1)$, $(1,3)$, $(2,2)$, $(3,-1)$을 지날 때, 방정식 $x^2f(x)=2x+1$이 열린구간 $(-2,3)$에서 갖는 최소의 실근의 개수는? [4.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$h(x) = x^2 f(x) - 2x - 1$이라 하면 $h(x)$는 연속함수이고, 주어진 점에서의 함숫값은 $$\\begin{aligned} h(-2) &= 4(-1) + 4 - 1 = -1 \\lt 0 \\\\ h(-1) &= 1(2) + 2 - 1 = 3 \\gt 0 \\\\ h(0) &= 0 - 0 - 1 = -1 \\lt 0 \\\\ h(1) &= 1(3) - 2 - 1 = 0 \\\\ h(2) &= 4(2) - 4 - 1 = 3 \\gt 0 \\\\ h(3) &= 9(-1) - 6 - 1 = -16 \\lt 0 \\end{aligned}$$ 이다. 사잇값 정리에 의하여 열린구간 $(-2, -1)$, $(-1, 0)$, $(2, 3)$에 각각 적어도 하나의 실근이 존재하고, $h(1) = 0$이므로 $x=1$도 실근이다. 따라서 실근은 적어도 $4$개이다.\n\n\n실제로 주어진 여섯 점을 차례로 선분으로 이은 연속함수 $f(x)$를 잡으면\n\n\n* $[-2, -1]$에서 $f(x)=3x+5 \\implies h(x)=3x^3+5x^2-2x-1$은 한 번 극대 후 감소($h(-1)=3\\gt0$)하므로 근이 $1$개,\n* $[-1, 0]$에서 $f(x)=-x+1 \\implies h(x)=-x^3+x^2-2x-1$은 $h'(x)=-3x^2+2x-2\\lt0$으로 순감소하므로 근이 $1$개,\n* $[0, 1]$에서 $f(x)=2x+1 \\implies h(x)=(x-1)(2x+1)(x+1)$이므로 근이 $x=1$뿐,\n* $[1, 2]$에서 $f(x)=4-x \\implies h(x)=(x-1)(-x^2+3x+1)$이므로 근이 $x=1$뿐,\n* $[2, 3]$에서 $f(x)=8-3x \\implies h(x)=-3x^3+8x^2-2x-1$은 $h'(x)=-9x^2+16x-2\\lt0$으로 순감소하므로 근이 $1$개 이어서 정확히 $4$개의 실근을 갖는다. 따라서 최소 실근의 개수는 $4$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사잇값 정리 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사잇값 정리로 하한 4개를 찾을 뿐 아니라 구간별 직선 연결 함수가 실제로 정확히 4개 근만 가짐을 확인하는 문항이다.",
    "level": "상",
    "primaryMethod": "h(x)=x^2f(x)-2x-1의 부호 변화 3구간과 영점 x=1로 하한 4를 보이고 선분 연결 함수로 실현 가능성을 검증한다.",
    "decisiveStep": "부호 변화 3회와 h(1)=0을 합쳐 최소 4개임을 판정한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "사잇값 정리",
      "l4": "연속함수의 방정식 최소 실근 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "사잇값 정리 하한 계산과 구간별 선분 함수 구성 검증"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q14",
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_FUNCTIONAL_EQUATION_DERIVATIVE",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "함수방정식과 도함수"
    ],
    "content": "미분가능한 함수 $f$가 모든 실수 $x, y$에 대하여 $f(x+y)=f(x)+f(y)+3xy-f(0)$을 만족시킬 때, $f'(2)-f'(0)$의 값은? [4.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "주어진 항등식 $f(x+y) = f(x) + f(y) + 3xy - f(0)$의 양변을 $y$를 상수로 보고 $x$에 대하여 미분하면 $$f'(x+y) = f'(x) + 3y$$ 이다. 여기에 $x=0, y=2$를 대입하면 $$f'(2) = f'(0) + 6 \\implies f'(2) - f'(0) = 6$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "함수방정식의 양변을 미분한 뒤 x=0, y=2를 대입해 차이를 바로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "함수방정식 양변을 x에 대해 미분해 f'(x+y)=f'(x)+3y를 얻고 x=0, y=2를 대입한다.",
    "decisiveStep": "f'(x+y)=f'(x)+3y에 x=0, y=2를 대입해 6을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "함수방정식과 도함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "함수방정식에서 도함수 관계식 도출 및 값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q15",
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
    "conceptClusterKey": "CC_CUBIC_LIMIT_DERIVATIVE_COEFF",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "극한 조건을 이용한 다항함수 결정"
    ],
    "content": "다음 두 조건을 만족하는 다항함수 $f(x)$에 대하여, $f(1)$의 값은? [4.7점]\n\n\n(가) $\\displaystyle\\lim_{x\\to\\infty}\\dfrac{f(x)-x^3}{x^2}=-3$ (나) $\\displaystyle\\lim_{x\\to2}\\dfrac{f(x)}{x^2+x-6}=2$",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "①",
    "solution": "조건 (가)에서 $f(x) - x^3$은 최고차항의 계수가 $-3$인 이차식이므로 $$f(x) = x^3 - 3x^2 + ax + b$$ 로 놓을 수 있다. 조건 (나)에서 분모 $x^2+x-6=(x-2)(x+3)$이 $x\\to2$일 때 $0$으로 수렴하므로 분자도 $0$으로 수렴하여 $f(2) = 0$이다. 또한 $$\\lim_{x\\to2}\\dfrac{f(x)-f(2)}{(x-2)(x+3)} = \\dfrac{f'(2)}{5} = 2 \\implies f'(2) = 10$$ 이다. $f'(x) = 3x^2 - 6x + a$이므로 $f'(2) = 12 - 12 + a = 10 \\implies a = 10$이고, $f(2) = 8 - 12 + 20 + b = 0 \\implies b = -16$이다. 따라서 $f(x) = x^3 - 3x^2 + 10x - 16$이므로 $f(1) = 1 - 3 + 10 - 16 = -8$이다. 정답은 ①이다.",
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
    "difficultyReason": "무한대 차수 조건과 x=2에서의 함숫값·미분계수 조건을 결합해 삼차함수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "무한대 극한으로 f(x)=x^3-3x^2+ax+b를 세우고 x->2 극한에서 f(2)=0, f'(2)=10을 추출해 계수를 구한다.",
    "decisiveStep": "f'(2)/5=2에서 a=10을, f(2)=0에서 b=-16을 결정한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "극한 조건을 이용한 다항함수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
      "templateKey": "TPL_LOCAL_DERIVATIVE_CONSTRAINT_FUNCTION_DETERMINE",
      "why": "무한대·유한 극한 조건으로 삼차다항식 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q16",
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
    "conceptClusterKey": "CC_LIMIT_SUB_PRODUCT_COMBINATION",
    "category": "함수의 극한 > 함수의 극한에 대한 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "함수의 극한에 대한 성질",
      "수렴하는 식의 변형"
    ],
    "content": "두 함수 $f(x)$, $g(x)$가 $\\displaystyle\\lim_{x\\to0}{xf(x)-(x^2+4)}=2$, $\\displaystyle\\lim_{x\\to0}\\left\\{\\dfrac{g(x)}{x}+\\dfrac{2}{x^2+1}\\right\\}=5$를 만족시킬 때, $\\displaystyle\\lim_{x\\to0}{2f(x)g(x)-3xf(x)}$의 값은? [4.8점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "③",
    "solution": "첫 번째 조건에서 $\\displaystyle\\lim_{x\\to0}(x^2+4)=4$이므로 $$\\lim_{x\\to0}xf(x) = 2 + 4 = 6$$ 이다. 두 번째 조건에서 $\\displaystyle\\lim_{x\\to0}\\dfrac{2}{x^2+1}=2$이므로 $$\\lim_{x\\to0}\\dfrac{g(x)}{x} = 5 - 2 = 3$$ 이다. $f(x)g(x) = {xf(x)} \\cdot \\dfrac{g(x)}{x}$이므로 $$\\lim_{x\\to0}{2f(x)g(x)-3xf(x)} = 2 \\times (6 \\times 3) - 3 \\times 6 = 36 - 18 = 18$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한에 대한 성질 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "개별 f(x), g(x)가 아닌 xf(x)와 g(x)/x의 수렴값을 추출해 곱으로 결합하는 문항이다.",
    "level": "중",
    "primaryMethod": "수렴하는 덩어리 xf(x)->6과 g(x)/x->3을 먼저 분리해 구한 뒤 f(x)g(x)={xf(x)}{g(x)/x}에 대입한다.",
    "decisiveStep": "f(x)g(x)를 (xf(x))(g(x)/x)로 분해하여 극한의 곱 성질을 적용한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한에 대한 성질",
      "l4": "수렴하는 식의 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "수렴 덩어리 치환을 통한 극한의 사칙연산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q17",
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_DERIVATIVE_SQUARE_POLY_ID",
    "category": "도함수 > 도함수",
    "tags": [
      "미분",
      "도함수",
      "항등식과 도함수 계수 비교"
    ],
    "content": "최고차항의 계수가 $1$인 다항함수 $f$가 모든 실수 $x$에 대하여 $f(x)=9x^4-2x^3+4-{f'(x)}^2$을 만족할 때, $f(2)$의 값은? [4.9점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$f(x)$를 $n$차 다항식이라 하면 ${f'(x)}^2$은 $2(n-1)$차이다. 우변의 $9x^4$ 항이 좌변의 차수 $n$과 모순되지 않고 상쇄되려면 $2(n-1)=4$, 즉 $n=3$이어야 한다. $f(x) = x^3 + px^2 + qx + r$이라 하면 $f'(x) = 3x^2 + 2px + q$이므로 $${f'(x)}^2 = 9x^4 + 12px^3 + (4p^2+6q)x^2 + 4pqx + q^2$$ 이다. 우변의 항을 정리해 좌변 $x^3+px^2+qx+r$과 계수를 비교하면\n\n\n* $x^3$의 계수: $1 = -2 - 12p \\implies p = -\\dfrac{1}{4}$\n* $x^2$의 계수: $p = -(4p^2+6q) \\implies -\\dfrac{1}{4} = -\\dfrac{1}{4} - 6q \\implies q = 0$\n* 상수항: $r = 4 - q^2 = 4$\n\n\n따라서 $f(x) = x^3 - \\dfrac{1}{4}x^2 + 4$이므로 $f(2) = 8 - 1 + 4 = 11$이다. 정답은 ③이다.",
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
    "difficultyReason": "차수 추론(n=3) 후 도함수 제곱 전개의 각 차수 계수를 연쇄 비교하는 문항이다.",
    "level": "상",
    "primaryMethod": "차수 비교 2(n-1)=4로 삼차식을 확정한 뒤 항등식 계수 비교로 p, q, r을 구한다.",
    "decisiveStep": "9x^4 상쇄 조건으로 n=3을 결정하고 x^3, x^2, 상수항 계수를 차례로 비교한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수",
      "l3": "도함수",
      "l4": "항등식과 도함수 계수 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
      "templateKey": "TPL_LOCAL_DERIVATIVE_CONSTRAINT_FUNCTION_DETERMINE",
      "why": "도함수 제곱을 포함한 다항항등식의 차수 결정 및 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q18",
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "수학II",
    "curriculum": "2015",
    "standardUnitKey": null,
    "subUnitKey": null,
    "conceptClusterKey": null,
    "category": "수학II",
    "tags": [],
    "content": "다음 그림과 같이 $x$축 위의 점 $A(4,0)$, $y$축 위의 점 $B(0,2)$가 있다. 점 $P$는 $x$축을 따라 점 $A$의 왼쪽에서 점 $A$로, 점 $Q$는 $y$축을 따라 점 $B$의 위쪽에서 점 $B$로 한없이 가까워진다. $\\overline{PQ}$가 $\\overline{AP}=\\overline{BQ}$를 만족하면서 움직일 때, $\\overline{AB}$, $\\overline{PQ}$의 교점 $R$은 어떤 점에 한없이 가까워지는가? [5점]",
    "choices": [
      "$\\left(\\dfrac{7}{3}, \\dfrac{5}{6}\\right)$",
      "$\\left(\\dfrac{8}{3}, \\dfrac{2}{3}\\right)$",
      "$\\left(\\dfrac{5}{2}, \\dfrac{3}{4}\\right)$",
      "$\\left(\\dfrac{17}{6}, \\dfrac{7}{12}\\right)$",
      "$(3, \\dfrac{1}{2})$"
    ],
    "answer": "②",
    "solution": "$\\overline{AP} = \\overline{BQ} = t\\,(t \\gt 0)$라 하면 $P(4-t, 0)$, $Q(0, 2+t)$이다. 직선 $AB$의 방정식은 $\\dfrac{x}{4} + \\dfrac{y}{2} = 1$, 즉 $x + 2y = 4$이고, 직선 $PQ$의 방정식은 $$\\dfrac{x}{4-t} + \\dfrac{y}{2+t} = 1 \\implies (2+t)x + (4-t)y = (4-t)(2+t)$$ 이다. $x = 4 - 2y$를 직선 $PQ$의 식에 대입하면 $$\\begin{aligned} (2+t)(4-2y) + (4-t)y &= 8 + 2t - t^2 \\\\ 8 + 4t - 3ty &= 8 + 2t - t^2 \\\\ 3ty &= 2t + t^2 \\end{aligned}$$ 이므로 $t \\gt 0$에서 $y = \\dfrac{2+t}{3}$이다. $t\\to0+$일 때 $y \\to \\dfrac{2}{3}$이고 $x = 4 - 2y \\to 4 - \\dfrac{4}{3} = \\dfrac{8}{3}$이므로 점 $R$은 $\\left(\\dfrac{8}{3}, \\dfrac{2}{3}\\right)$에 한없이 가까워진다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 점 A(4,0), B(0,2)와 동점 P, Q가 이루는 직선 교점 R의 극한 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q19"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q19"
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
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q19",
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
    "hold": "",
    "image": "assets/images/23_복성고_2학기_중간_고2_수학II_유사/q19-problem.svg",
    "imageAlt": "A(4,0)과 B(0,2), t=1/2인 대표 위치의 P·Q, 직선 AB와 PQ의 교점 R을 나타낸 그림.",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_복성고_2학기_중간_고2_수학II_유사/q19-problem.plan.json"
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_DOUBLE_ROOT_DIVISIBILITY",
    "category": "미분계수와 도함수 > 미분법",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분법",
      "나머지정리와 미분"
    ],
    "content": "[서술형 1] 다항식 $f(x)=x^3+ax^2+b$가 $(x-2)^2$으로 나누어떨어질 때, 상수 $a, b$의 값을 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$a=-3,\\ b=4$",
    "solution": "다항식 $f(x) = x^3 + ax^2 + b$가 $(x-2)^2$으로 나누어떨어지므로 $f(2) = 0$이고 $f'(2) = 0$이다. $f'(x) = 3x^2 + 2ax$이므로 $$f'(2) = 12 + 4a = 0 \\implies a = -3$$ 이다. 이를 $f(2) = 0$에 대입하면 $$f(2) = 8 + 4(-3) + b = -4 + b = 0 \\implies b = 4$$ 이다. 따라서 $a = -3$, $b = 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분법 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리와 미분 조건 f(2)=0, f'(2)=0을 바로 연립하는 기본 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "(x-2)^2으로 나누어떨어지는 조건 f(2)=0, f'(2)=0을 연립하여 a, b를 구한다.",
    "decisiveStep": "f'(2)=12+4a=0에서 a=-3을 먼저 구해 f(2)=0에 대입한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분법",
      "l4": "나머지정리와 미분"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "완전제곱식 인수로 나누어떨어질 조건 f(a)=f'(a)=0 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q20",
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
    "conceptClusterKey": "CC_COMPOSITE_CONTINUITY_VALUE_MATCH",
    "category": "함수의 연속 > 함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "합성함수의 연속 조건"
    ],
    "content": "[서술형 2] 함수 $f(x)=\\begin{cases}-2x+6&(x\\gt1) \\\\ 3&(0\\lt x\\le1) \\\\ x+2&(x\\le0)\\end{cases}$의 그래프가 그림과 같다. 삼차함수 $g(x)=x^3+ax^2+bx$ ($a, b$는 상수)에 대하여 함수 $(g\\circ f)(x)$가 실수 전체의 집합에서 연속일 때, 상수 $a, b$의 값을 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$a=-9,\\ b=26$",
    "solution": "함수 $f(x)$는 $x=0$에서 좌극한 $2$, 우극한 $3$으로 불연속이고, $x=1$에서 좌극한 $3$, 우극한 $4$로 불연속이다. 그 외의 점에서는 $f(x)$와 다항함수 $g(x)$가 모두 연속이므로 합성함수 $(g\\circ f)(x)$도 연속이다. 따라서 $(g\\circ f)(x)$가 실수 전체에서 연속이 되려면 $x=0$과 $x=1$에서 연속이어야 하므로 $$g(2) = g(3), \\quad g(3) = g(4)$$ 가 성립해야 한다. $g(x) = x^3 + ax^2 + bx$에 대입하면 $$\\begin{aligned} g(2) &= 8 + 4a + 2b \\\\ g(3) &= 27 + 9a + 3b \\\\ g(4) &= 64 + 16a + 4b \\end{aligned}$$ 이므로 $g(3) - g(2) = 19 + 5a + b = 0$, $g(4) - g(3) = 37 + 7a + b = 0$이다. 두 식을 빼면 $18 + 2a = 0 \\implies a = -9$이고, 이를 첫 식에 대입하면 $b = -19 - 5(-9) = 26$이다. 따라서 $a = -9$, $b = 26$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 함수 y=f(x)의 불연속점과 합성함수 연속성 판독용 좌표평면 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q21"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q21"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수의 불연속 후보점 x=0, 1에서 f의 좌·우극한 값을 판독해 g(2)=g(3)=g(4)를 연립하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "내부 함수 f의 불연속점 x=0, 1에서의 좌·우극한 값 2, 3, 4에 대해 외부 삼차함수 g(2)=g(3)=g(4)를 연립한다.",
    "decisiveStep": "g(2)=g(3)=g(4) 두 연립방정식에서 2a=-18을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "함수의 연속",
      "l4": "합성함수의 연속 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "내부 함수 불연속점의 좌우 극한값들을 외부 다항함수에서 일치시킴"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q21",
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
    "hold": "",
    "image": "assets/images/23_복성고_2학기_중간_고2_수학II_유사/q21-problem.svg",
    "imageAlt": "x=0과 x=1에서 점프하는 세 조각 함수 f의 그래프.",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_복성고_2학기_중간_고2_수학II_유사/q21-problem.plan.json"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 8,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_CUBIC_THREE_ROOTS_DERIV_SUM",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "삼차함수의 인수와 미분계수의 합"
    ],
    "content": "[서술형 3] 삼차함수 $f(x)$가 다음 등식을 만족시킬 때, $f(0)$의 값을 구하고 그 과정을 서술하시오. [8점] $$\\lim_{x\\to1}\\dfrac{f(x)}{x-1}+\\lim_{x\\to1}\\dfrac{f(2x)}{x-1}+\\lim_{x\\to1}\\dfrac{f(3x)}{x-1}=18$$",
    "choices": [],
    "answer": "$-18$",
    "solution": "다항함수 $f(x)$에 대하여 좌변의 세 극한이 각각 유한한 값으로 수렴할 때(또는 세 항이 각각 미분계수 꼴이 될 때) 분모 $x-1\\to0$이므로 각 분자도 $0$으로 수렴해야 한다. 따라서 $$f(1) = 0, \\quad f(2) = 0, \\quad f(3) = 0$$ 이다. 삼차함수 $f(x)$는 $x=1, 2, 3$을 근으로 가지므로 $$f(x) = a(x-1)(x-2)(x-3) \\quad (a \\ne 0)$$ 으로 둘 수 있다. 각 극한값을 도함수로 계산하면 $$\\begin{aligned} \\\\ lim_{x\\to1}\\dfrac{f(x)}{x-1} &= f'(1) = a(1-2)(1-3) = 2a \\\\ \\\\ lim_{x\\to1}\\dfrac{f(2x)}{x-1} &= 2f'(2) = 2a(2-1)(2-3) = -2a \\\\ \\\\ lim_{x\\to1}\\dfrac{f(3x)}{x-1} &= 3f'(3) = 3a(3-1)(3-2) = 6a \\end{aligned}$$ 이므로 세 극한의 합은 $2a - 2a + 6a = 6a = 18$에서 $a = 3$이다.\n\n\n따라서 $f(0) = 3(-1)(-2)(-3) = -18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 극한·연속·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·연속·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 극한의 유한성으로 삼차함수의 세 근을 모두 찾고 각 항의 계수배 도함수 합으로 최고차항 계수를 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "세 0/0 극한에서 f(1)=f(2)=f(3)=0으로 f(x)=a(x-1)(x-2)(x-3)을 세우고 f'(1)+2f'(2)+3f'(3)=18을 푼다.",
    "decisiveStep": "2a-2a+6a=18에서 최고차항 계수 a=3을 구해 f(0)=-18을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "삼차함수의 인수와 미분계수의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
      "templateKey": "TPL_LOCAL_DERIVATIVE_CONSTRAINT_FUNCTION_DETERMINE",
      "why": "세 극한 조건에서 삼차함수 근 3개를 결정하고 도함수 합으로 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_2학기_중간_고2_수학II_유사_Q22",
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
