/* 2023학년도 조대부고 고2 2학기 중간고사 수학II 유사시험지 */
window.examTitle = "23_조대부고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "23_조대부고_2학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "23_조대부고_2학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_조대부고_2학기_중간_고2_수학II.js",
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
    "conceptClusterKey": "CC_GRAPH_LIMIT_SUM_1",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "함수 $f$는 $-2<x\\le-1$에서 $f(x)=-2x-2$, $-1<x<0$에서 $f(x)=-x-1$이다. 이때 $\\lim_{x\\to -2+}f(x)+\\lim_{x\\to 0-}f(x)+\\lim_{x\\to -1}f(x)$의 값은? [3점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "주어진 그래프에서\n\n\n* $\\lim_{x\\to -2+}f(x) = 2$\n* $\\lim_{x\\to 0-}f(x) = -1$\n* $\\lim_{x\\to -1}f(x) = 0$ 따라서 구하는 합은 $2 + (-1) + 0 = 1$이다. 정답은 ②이다.",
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
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 세 점의 극한값을 직접 읽어 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 구간별 식에서 x=-2 우극한 2, x=0 좌극한 -1, x=-1 극한 0을 읽어 합산한다.",
    "decisiveStep": "2 + (-1) + 0 = 1을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "그래프에서 좌극한·우극한·극한값 읽기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q01",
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
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_조대부고_2학기_중간_고2_수학II_유사/q01-solution.plan.json",
    "solutionImage": "assets/images/23_조대부고_2학기_중간_고2_수학II_유사/q01-solution.svg",
    "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_IVT_VELOCITY_4_TIMES",
    "category": "함수의 연속 > 연속함수의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속함수의 성질",
      "사잇값 정리"
    ],
    "content": "지난 주말 영희는 승용차를 타고 드라이브를 나갔다. 영희가 출발한 지 $30$분 뒤에 승용차의 계기판을 보니 시속 $130,\\mathrm{km}$였다. 이후 휴게소에서 한 번 쉬었다가 다시 출발한 후 계기판을 보니 시속 $115,\\mathrm{km}$였다. 영희가 드라이브를 마치고 집에 도착할 때까지 승용차의 속력이 시속 $90\\,\\mathrm{km}$가 되는 경우는 적어도 몇 번인가? (단, 속력은 시간에 대해 연속이며 집과 휴게소에서 출발·도착할 때 속력은 각각 $0$이다.) [3.1점]",
    "choices": [
      "$1$번",
      "$2$번",
      "$3$번",
      "$4$번",
      "$5$번"
    ],
    "answer": "④",
    "solution": "속도는 시간에 따라 연속적으로 변하므로 사잇값 정리에 의하여\n\n\n* 출발($0$) $\\to$ $130,\\mathrm{km/h}$: 적어도 $1$번\n* $130,\\mathrm{km/h}$ $\\to$ 휴게소 정지($0$): 적어도 $1$번\n* 휴게소 출발($0$) $\\to$ $115,\\mathrm{km/h}$: 적어도 $1$번\n* $115,\\mathrm{km/h}$ $\\to$ 집 도착 정지($0$): 적어도 $1$번 따라서 시속 $90,\\mathrm{km}$가 되는 경우는 적어도 $4$번이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속함수의 성질 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "속도의 연속적 변화 구간 4개에 사잇값 정리를 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "속도의 연속성과 사잇값 정리를 이용해 0->130->0->115->0 구간마다 시속 90km 통과 횟수를 센다.",
    "decisiveStep": "4개의 단조 구간에서 각 1회 이상 총 4번을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속함수의 성질",
      "l4": "사잇값 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "실생활 속력 변화에 사잇값 정리 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q02",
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
    "templateKey": "TPL_IVT_MINIMUM_ROOT_COUNT",
    "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_IVT_ODD_SYMMETRY_7",
    "category": "함수의 연속 > 연속함수의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속함수의 성질",
      "사잇값 정리"
    ],
    "content": "연속함수 $f(x)$에 대하여 $f(-x)=-f(x)$, $f(1)f(2)<0$, $f(3)f(4)<0$, $f(5)f(6)<0$이 성립할 때, 방정식 $f(x)=0$의 실근은 적어도 몇 개인지 구하면? [3.2점]",
    "choices": [
      "$7$개",
      "$8$개",
      "$9$개",
      "$10$개",
      "$11$개"
    ],
    "answer": "①",
    "solution": "사잇값 정리에 의하여 열린구간 $(1,2)$, $(3,4)$, $(5,6)$에 각각 적어도 $1$개씩의 실근이 존재한다. $f(-x)=-f(x)$이므로 원점 대칭성에 의하여 $(-2,-1)$, $(-4,-3)$, $(-6,-5)$에도 각각 적어도 $1$개씩의 실근이 존재한다. 또한 $f(0)=-f(0)$에서 $f(0)=0$이므로 $x=0$도 실근이다. 따라서 서로 다른 실근은 적어도 $3 + 3 + 1 = 7$개이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속함수의 성질 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사잇값 정리와 기함수 성질 f(0)=0을 함께 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "양의 구간 3곳의 실근을 사잇값 정리로 찾고 기함수 대칭성과 f(0)=0을 더해 총 7개를 구한다.",
    "decisiveStep": "양수 3개 + 음수 3개 + x=0 = 7개를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속함수의 성질",
      "l4": "사잇값 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "기함수 대칭성과 사잇값 정리를 결합한 최소 실근 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q03",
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
    "templateKey": "TPL_IVT_MINIMUM_ROOT_COUNT",
    "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_POLY_DET_QUAD_2_16",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "다항함수 $f(x)$가 $\\lim_{x\\to\\infty}\\dfrac{f(x)}{2x^2-3x-2}=1$, $\\lim_{x\\to 1}\\dfrac{f(x)}{x^2-4x+3}=2$를 만족시킬 때, $f(-1)$의 값은? [3.2점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "③",
    "solution": "첫 번째 극한에서 $f(x)$는 최고차항이 $2x^2$인 이차함수이다. 두 번째 극한에서 분모 $x^2-4x+3=(x-1)(x-3)$이 $x\\to 1$일 때 $0$으로 수렴하므로 $f(1)=0$이다. $f(x)=(x-1)(2x+k)$라 하면 $$\\lim_{x\\to 1}\\dfrac{(x-1)(2x+k)}{(x-1)(x-3)} = \\lim_{x\\to 1}\\dfrac{2x+k}{x-3} = -\\dfrac{2+k}{2} = 2 \\implies k = -6$$ 따라서 $f(x)=(x-1)(2x-6)$이므로 $f(-1)=(-2)(-8)=16$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수와 인수정리를 결합해 다항식을 결정하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "무한대 극한으로 최고차항 2x^2을 정하고 x=1 극한에서 인수 (x-1)과 나머지 계수 k=-6을 구한다.",
    "decisiveStep": "-(2+k)/2 = 2에서 k=-6을 구해 f(-1)=16을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "무한대 극한과 유한점 극한 조건으로 이차함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q04",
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
    "templateKey": "TPL_LIMIT_POLYNOMIAL_RECONSTRUCTION",
    "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "CC_RADICAL_LIMIT_27_AND_4",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "$\\lim_{x\\to 27}\\dfrac{x-27}{\\sqrt[3]{x}-3}=a$, $\\lim_{x\\to 4}(\\sqrt{x}-2)\\left(1+\\dfrac{12}{x-4}\\right)=b$라 하자. 이때 $\\dfrac{a}{b}$의 값은? [3.3점]",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 극한에서 $u=\\sqrt[3]{x}$라 하면 $x\\to 27$일 때 $u\\to 3$이므로 $$a = \\lim_{u\\to 3}\\dfrac{u^3-27}{u-3} = \\lim_{u\\to 3}(u^2+3u+9) = 27$$ 두 번째 극한에서 $x-4=(\\sqrt{x}-2)(\\sqrt{x}+2)$이므로 $$b = \\lim_{x\\to 4}(\\sqrt{x}-2)\\dfrac{x+8}{x-4} = \\lim_{x\\to 4}\\dfrac{x+8}{\\sqrt{x}+2} = \\dfrac{12}{4} = 3$$ 따라서 $\\dfrac{a}{b} = \\dfrac{27}{3} = 9$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "세제곱 인수분해와 제곱근 약분을 각각 수행해 두 극한값의 비를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "세제곱근 치환과 제곱근 인수분해로 각각의 0/0 꼴 극한 a=27, b=3을 계산한다.",
    "decisiveStep": "a=27, b=3을 구해 a/b=9를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": null,
      "why": "세제곱근 치환과 무리식 약분을 이용한 극한값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q05",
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
    "templateKey": "TPL_LIMIT_VALUE_CALC_MULTI",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "CC_ABS_SQUEEZE_CUBE_27",
    "category": "함수의 극한 > 무한대에서의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "무한대에서의 극한",
      "다항·유리함수"
    ],
    "content": "함수 $f(x)$가 모든 양의 실수 $x$에 대하여 $|f(x)-3x|<4$를 만족시킬 때, $\\lim_{x\\to\\infty}\\dfrac{{f(x)}^3}{x^3-3x}$의 값은? [3.4점]",
    "choices": [
      "$9$",
      "$27$",
      "$36$",
      "$54$",
      "$81$"
    ],
    "answer": "②",
    "solution": "$x > 0$이므로 $|f(x)-3x|<4$의 양변을 $x$로 나누면 $\\left|\\dfrac{f(x)}{x}-3\\right|<\\dfrac{4}{x}$이다. $x\\to\\infty$일 때 $\\dfrac{4}{x}\\to 0$이므로 $\\lim_{x\\to\\infty}\\dfrac{f(x)}{x} = 3$이다. 따라서 $$\\lim_{x\\to\\infty}\\dfrac{{f(x)}^3}{x^3-3x} = \\lim_{x\\to\\infty}\\dfrac{\\left(\\dfrac{f(x)}{x}\\right)^3}{1-\\dfrac{3}{x^2}} = \\dfrac{3^3}{1} = 27$$ 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무한대에서의 극한 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양의 실수 x로 나눈 뒤 샌드위치 정리를 적용해 세제곱 극한을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "절댓값 부등식을 x로 나누어 f(x)/x->3을 얻은 뒤 분모·분자를 x^3으로 나누어 대입한다.",
    "decisiveStep": "lim f(x)/x = 3으로부터 3^3 = 27을 계산한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "무한대에서의 극한",
      "l4": "다항·유리함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "절댓값 부등식에서 극한비 f(x)/x를 구해 고차식 극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q06",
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
    "templateKey": "TPL_LIMIT_SQUEEZE",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_CONT_RATIONALIZE_AT_3",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "함수 $f(x)=\\begin{cases}\\dfrac{a\\sqrt{x+13}+b}{x-3}&(x\\ne 3)\\\\ 1&(x=3)\\end{cases}$이 $x=3$에서 연속일 때, 상수 $a, b$에 대하여 $a-b$의 값은? [3.4점]",
    "choices": [
      "$16$",
      "$24$",
      "$40$",
      "$48$",
      "$56$"
    ],
    "answer": "③",
    "solution": "$x=3$에서 연속이므로 $\\lim_{x\\to 3}f(x) = f(3) = 1$이다. 분모가 $0$으로 가므로 분자도 $0$이어야 하여 $4a+b=0$, 즉 $b=-4a$이다. 유리화를 적용하면 $$\\lim_{x\\to 3}\\dfrac{a(\\sqrt{x+13}-4)}{x-3} = \\lim_{x\\to 3}\\dfrac{a(x-3)}{(x-3)(\\sqrt{x+13}+4)} = \\dfrac{a}{8} = 1$$ 따라서 $a=8,\\ b=-32$이므로 $a-b = 8 - (-32) = 40$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0/0 조건과 유리화를 결합해 미정계수 a, b를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "x=3에서 0/0 수렴 조건으로 b=-4a를 얻고 분자를 유리화해 극한값 a/8=1에서 a, b를 구한다.",
    "decisiveStep": "a/8=1에서 a=8, b=-32를 구해 a-b=40을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": null,
      "why": "무리식이 포함된 분수함수의 연속 조건으로 미정계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q07",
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
    "templateKey": "TPL_CONTINUITY_FACTOR_CONDITION",
    "problemTypeKey": "PT_CONTINUITY_CONDITION"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_LIMIT_LAWS_TRUE_COUNT_1",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "두 함수 $f(x), g(x)$에 대하여 다음 <보기>에서 옳은 것의 개수는? [3.4점]\n\n\n<보기> ㄱ. $\\lim_{x\\to a}f(x)$, $\\lim_{x\\to a}g(x)$의 값이 모두 존재하지 않으면 $\\lim_{x\\to a}{f(x)+g(x)}$의 값도 존재하지 않는다. ㄴ. $\\lim_{x\\to a}f(x)=0$, $\\lim_{x\\to a}g(x)=\\infty$이면 $\\lim_{x\\to a}f(x)g(x)=0$이다. ㄷ. $\\lim_{x\\to a}f(x)$와 $\\lim_{x\\to a}f(x)g(x)$의 값이 각각 존재하면 $\\lim_{x\\to a}g(x)$의 값도 존재한다. ㄹ. $\\lim_{x\\to a}f(x)=\\infty$, $\\lim_{x\\to a}g(x)=\\infty$이면 $\\lim_{x\\to a}{f(x)-g(x)}=0$이다. ㅁ. $\\lim_{x\\to a}{f(x)+g(x)}$와 $\\lim_{x\\to a}{f(x)-g(x)}$의 값이 각각 존재하면 $\\lim_{x\\to a}g(x)$의 값도 존재한다.",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "①",
    "solution": "* ㄱ: $g(x)=-f(x)$이면 합은 $0$으로 수렴하므로 거짓이다.\n* ㄴ: $0\\cdot\\infty$ 꼴 부정형이므로 거짓이다.\n* ㄷ: $\\lim_{x\\to a}f(x)=0$인 경우 $\\lim_{x\\to a}g(x)$가 존재하지 않을 수 있으므로 거짓이다.\n* ㄹ: $\\infty-\\infty$ 꼴 부정형이므로 거짓이다.\n* ㅁ: $g(x) = \\dfrac{{f(x)+g(x)}-{f(x)-g(x)}}{2}$이므로 두 극한이 존재하면 $\\lim_{x\\to a}g(x)$도 존재한다. (참) 따라서 옳은 것은 ㅁ의 $1$개이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극한의 연산 법칙이 성립하는 전제 조건과 부정형 반례를 구별해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "극한의 성질 성립 조건과 부정형(0·∞, ∞-∞) 반례를 점검해 참인 명제 개수를 센다.",
    "decisiveStep": "선형결합 g={(f+g)-(f-g)}/2인 ㅁ만 참임을 판정한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "극한의 기본 성질 참·거짓 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q08",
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
    "templateKey": "TPL_LIMIT_STATEMENT_COUNTEREXAMPLE",
    "problemTypeKey": "PT_LIMIT_STATEMENT_LOGIC"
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
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_CUBIC_EXTREMA_2_M2",
    "category": "도함수의 활용(2) > 증가·감소와 극값",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "증가·감소와 극값",
      "극대·극소"
    ],
    "content": "함수 $f(x)=x^3+ax^2+bx+c$가 $x=2$에서 극솟값 $-11$을 갖고 $x=-2$에서 극댓값을 가질 때, $f(x)$의 극댓값은? [3.5점]",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "③",
    "solution": "$f'(x) = 3(x+2)(x-2) = 3x^2 - 12$이므로 $a=0,\\ b=-12$이다. $f(2) = 8 - 24 + c = -11$에서 $c = 5$이므로 $f(x) = x^3 - 12x + 5$이다. 따라서 $x=-2$에서의 극댓값은 $$f(-2) = -8 + 24 + 5 = 21$$ 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증가·감소와 극값 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도함수의 두 근으로 계수를 정하고 극솟값 조건으로 상수항을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "극값 위치 x=-2, 2로 도함수 f'(x)=3(x+2)(x-2)를 세우고 f(2)=-11로 c를 정한 뒤 f(-2)를 구한다.",
    "decisiveStep": "c=5를 구해 극댓값 f(-2)=21을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "증가·감소와 극값",
      "l4": "극대·극소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
      "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
      "why": "삼차함수의 극대·극소 위치에서 미정계수 결정 후 극댓값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q09",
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
    "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
    "problemTypeKey": "PT_DERIVATIVE_EXTREMA"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "CC_DERIV_DEF_X2F1_MINUS_FX2",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "다항함수 $f(x)$에 대하여 $f(1)=5$, $f'(1)=-2$일 때, $\\lim_{x\\to 1}\\dfrac{x^2f(1)-f(x^2)}{x^3-1}$의 값은? [3.6점]",
    "choices": [
      "$\\dfrac{8}{3}$",
      "$\\dfrac{10}{3}$",
      "$4$",
      "$\\dfrac{13}{3}$",
      "$\\dfrac{14}{3}$"
    ],
    "answer": "⑤",
    "solution": "분자를 변형하면 $$x^2f(1) - f(x^2) = f(1)(x^2-1) - {f(x^2)-f(1)}$$ 이므로 주어진 극한은 $$\\lim_{x\\to 1}\\dfrac{(x+1)\\left[f(1)-\\dfrac{f(x^2)-f(1)}{x^2-1}\\right]}{x^2+x+1} = \\dfrac{2{5-(-2)}}{3} = \\dfrac{14}{3}$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "x^2 f(1)-f(x^2)을 분리하고 x^2-1로 약분해 f'(1)로 연결해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "분자에 f(1)을 더하고 빼서 (x^2-1)을 묶어낸 뒤 미분계수 f'(1) 꼴로 정리한다.",
    "decisiveStep": "2{f(1)-f'(1)}/3 = 14/3을 계산한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "분자 항을 분리해 미분계수 정의 꼴로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q10",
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
    "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_EXT_TANGENT_CUBE_T2",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "점 $(0, -2)$에서 곡선 $y=x^3-9x+14$에 그은 접선이 점 $(k, 4)$를 지날 때, $k$의 값을 구하면? [3.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "접점의 좌표를 $(t, t^3-9t+14)$라 하면 접선의 기울기는 $3t^2-9$이고, 접선이 $(0, -2)$를 지나므로 $$-2 - (t^3-9t+14) = (3t^2-9)(0 - t)$$ 정리하면 $2t^3 = 16 \\implies t^3 = 8$이므로 실수 $t = 2$이다. 접점은 $(2, 4)$, 기울기는 $3(4)-9 = 3$이므로 접선의 방정식은 $y = 3x - 2$이다. 이 직선이 $(k, 4)$를 지나므로 $3k - 2 = 4 \\implies k = 2$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외부점을 지나는 접선 방정식에서 접점 좌표 t를 방정식으로 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "곡선 위 접점 (t, f(t))에서 세운 접선이 (0,-2)를 지난다는 식으로 t=2를 구한 뒤 (k,4)를 대입한다.",
    "decisiveStep": "2t^3 = 16에서 t=2를 구해 접선 y=3x-2를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "곡선 밖의 점에서 그은 접선의 방정식 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q11",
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
    "templateKey": "TPL_TANGENT_CONSTRUCTION",
    "problemTypeKey": "PT_TANGENT_DERIVATIVE"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_FUNC_EQ_DERIV_M4X",
    "category": "미분계수와 도함수 > 도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "도함수 계산"
    ],
    "content": "미분가능한 함수 $f(x)$가 모든 실수 $x, y$에 대하여 $f(x+y)=f(x)+f(y)-4xy+3$을 만족시킬 때, <보기> 중 옳은 것을 모두 고른 것은? [3.9점]\n\n\n<보기> ㄱ. $f(x)$는 항상 극솟값을 갖는다. ㄴ. $f'(0)=4$일 때, $f'(1)=0$이다. ㄷ. $f'(0)=2$일 때, $f'(a+b)=f'(a)+f'(b)$를 만족한다. ㄹ. $f'(0)$의 값에 관계없이 $f'(x)$는 임의의 실수 $x_1, x_2$에 대하여 $x_1 < x_2$이면 $f'(x_1) > f'(x_2)$이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "주어진 식의 양변을 $x$에 대하여 미분하면 $f'(x+y) = f'(x) - 4y$이고, $x=0$을 대입하면 $f'(y) = f'(0) - 4y$, 즉 $f'(x) = f'(0) - 4x$이다.\n\n\n* ㄱ: $f'(x)$의 기울기가 $-4<0$이므로 $f(x)$는 극댓값을 갖고 극솟값은 없다. (거짓)\n* ㄴ: $f'(0)=4$이면 $f'(1) = 4 - 4 = 0$이다. (참)\n* ㄷ: $f'(0)=2$이면 $f'(a+b) = 2-4(a+b)$이고 $f'(a)+f'(b) = 4-4(a+b)$이므로 같지 않다. (거짓)\n* ㄹ: $f'(x) = f'(0)-4x$는 기울기가 $-4<0$인 일차함수이므로 감소한다. (참) 따라서 옳은 것은 ㄴ, ㄹ이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수방정식을 미분해 일차도함수 f'(x)를 구하고 네 가지 성질을 판별해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "함수방정식에서 도함수 f'(x)=f'(0)-4x를 구한 뒤 각 보기의 극값·함숫값·단조성을 판정한다.",
    "decisiveStep": "f'(x)=f'(0)-4x로부터 ㄴ, ㄹ만 참임을 확인한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "함수방정식에서 도함수를 도출해 성질을 판별하는 합답형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q12",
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
    "templateKey": "TPL_DERIVATIVE_RELATION_FUNCTION_DETERMINE",
    "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "CC_PERIODIC_CONT_4_VAL",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "닫힌구간 $[0, 4]$에서 $f(x)=\\begin{cases}x+1&(0\\le x\\le 2)\\\\ a(x-2)^2+b&(2<x\\le 4)\\end{cases}$로 정의되고, 모든 실수 $x$에 대하여 $f(x)=f(x+4)$를 만족시키는 함수 $f(x)$가 실수 전체의 집합에서 연속일 때, $f(11)-f(9)$의 값은? [4.1점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "①",
    "solution": "$x=2$에서 연속이므로 $b = f(2) = 3$이다. 주기 $4$이고 실수 전체에서 연속이므로 $f(4) = f(0)$이어야 한다. $4a + 3 = 1 \\implies a = -\\dfrac{1}{2}$이다. 주기 $4$에 의하여 $f(11) = f(3) = -\\dfrac{1}{2}(3-2)^2 + 3 = \\dfrac{5}{2}$, $f(9) = f(1) = 2$이므로 $$f(11) - f(9) = \\dfrac{5}{2} - 2 = \\dfrac{1}{2}$$ 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내부 경계 x=2와 주기 끝점 x=0, 4의 연속 조건을 모두 세워야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "x=2 연속 조건과 주기 4의 양 끝 연결 조건 f(4)=f(0)으로 a, b를 구한 뒤 주기성으로 값을 계산한다.",
    "decisiveStep": "b=3, a=-1/2을 구해 f(3)-f(1) = 1/2를 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "주기함수의 구간 경계 및 주기 끝점 연속 조건 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q13",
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
    "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
    "problemTypeKey": "PT_CONTINUITY_CONDITION"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "CC_TANGENT_QUOTIENT_CONT_3",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "다항함수 $y=g(x)$의 그래프가 점 $(3, g(3))$에서 직선 $y=-2x+7$과 접한다. $(x^2-9)f(x)=g(x)-1$을 만족시키는 함수 $f(x)$가 $x=3$에서 미분가능할 때, $\\dfrac{g(3)}{f(3)}$의 값은? [4.1점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "접선 $y=-2x+7$에서 $g(3) = -6 + 7 = 1$, $g'(3) = -2$이다. $x \\ne 3$에서 $f(x) = \\dfrac{g(x)-1}{(x-3)(x+3)} = \\dfrac{g(x)-g(3)}{x-3}\\cdot\\dfrac{1}{x+3}$이고, $f$가 $x=3$에서 미분가능하므로 연속이다. $$f(3) = \\lim_{x\\to 3}f(x) = g'(3)\\cdot\\dfrac{1}{6} = -2 \\times \\dfrac{1}{6} = -\\dfrac{1}{3}$$ 따라서 $\\dfrac{g(3)}{f(3)} = \\dfrac{1}{-1/3} = -3$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선에서 g(3), g'(3)을 읽고 미분가능이면 연속이라는 성질로 f(3)을 극한 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "접선에서 g(3)=1, g'(3)=-2를 읽고 f(x)의 극한으로 f(3)=g'(3)/6을 구한다.",
    "decisiveStep": "f(3) = -1/3을 구해 g(3)/f(3) = -3을 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "접선 정보와 미분가능 함수의 연속성을 이용한 함숫값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q14",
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
    "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "CC_PAIR_LIMIT_DERIV_AB5",
    "category": "미분계수와 도함수 > 미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "두 다항함수 $f(x), g(x)$가 다음 조건을 만족시킨다.\n\n\n(가) $\\lim_{x\\to 1}\\dfrac{f(x)-g(x)}{x-1}=4$ (나) $\\lim_{x\\to 1}\\dfrac{f(x)+g(x)-2f(1)}{x-1}=16$\n\n\n두 실수 $a, b$에 대하여 $\\lim_{x\\to 1}\\dfrac{f(x)-a}{x-1}=2b\\times g(1)$일 때, $ab$의 값은? [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "(가)에서 분모가 $0$으로 가므로 $f(1) = g(1)$이고 $f'(1) - g'(1) = 4$이다. (나)에서 $f'(1) + g'(1) = 16$이므로 두 식을 더하면 $2f'(1) = 20 \\implies f'(1) = 10$이다. 마지막 극한이 유한하므로 $a = f(1) = g(1)$이고, 극한값은 $f'(1) = 10$이므로 $$10 = 2b,g(1) = 2ab \\implies ab = 5$$ 정답은 ⑤이다.",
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
    "difficultyReason": "세 개의 극한 식에서 함숫값 일치와 미분계수 연립을 거쳐 곱 ab를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "조건 (가),(나)에서 f(1)=g(1)과 f'(1)=10을 구한 뒤 마지막 극한 식 10=2ab에서 ab를 구한다.",
    "decisiveStep": "f'(1)=10과 a=g(1)로부터 2ab=10, ab=5를 얻는다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분계수 극한 조건 연립으로 미지수 곱 ab 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q15",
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
    "templateKey": "TPL_DERIVATIVE_LIMIT_INFORMATION_SYSTEM",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_PROD_GRAPH_NONDIFF_N",
    "category": "미분계수와 도함수 > 미분가능성과 연속",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "그래프에서 판정"
    ],
    "content": "두 함수를 다음과 같이 정의한다.\n$f(x)=\\begin{cases}x+1&(x<0)\\\\x-1&(0\\le x\\le1)\\\\x&(x>1)\\end{cases},\\qquad g(x)=\\begin{cases}-x&(x\\le1)\\\\x&(x>1)\\end{cases}$ 함수 $h(x)=f(x)g(x)$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.1점]\n\n\n<보기> ㄱ. $\\lim_{x\\to 0}h(x)=1$ ㄴ. 함수 $h(x)$는 $x=0$에서 미분 불가능하다. ㄷ. $\\lim_{x\\to 1-}h(x)+\\lim_{x\\to 1+}h(x)+h(1)=0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "주어진 구간별 식으로 곱함수를 구하면\n\n\n* $x < 0$일 때 $f(x)=x+1,\\ g(x)=-x$이므로 $h(x)=-x^2-x$\n* $0 \\le x \\le 1$일 때 $f(x)=x-1,\\ g(x)=-x$이므로 $h(x)=-x^2+x$\n* $x > 1$일 때 $f(x)=x,\\ g(x)=x$이므로 $h(x)=x^2$ 따라서\n* ㄱ: $\\lim_{x\\to 0-}h(x)=0,\\ \\lim_{x\\to 0+}h(x)=0$이므로 $\\lim_{x\\to 0}h(x)=0$이다. (거짓)\n* ㄴ: $x=0$에서 좌미분계수는 $-1$, 우미분계수는 $1$로 서로 다르므로 미분 불가능하다. (참)\n* ㄷ: $\\lim_{x\\to 1-}h(x)=0,\\ \\lim_{x\\to 1+}h(x)=1,\\ h(1)=0$이므로 합은 $1$이다. (거짓) 따라서 옳은 것은 ㄴ뿐이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 구간별 함수 y=f(x), y=g(x)의 곱의 극한·연속 판별용 좌표평면 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 구간별 직선식을 세워 곱함수의 좌·우미분계수와 좌·우극한을 모두 검증해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "주어진 구간별 식에서 구간별 일차식 f(x), g(x)를 읽어 곱 h(x)의 극한과 좌·우미분계수를 계산한다.",
    "decisiveStep": "x=0에서 좌미분계수 -1 != 우미분계수 1이므로 ㄴ만 참이다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "그래프에서 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
      "why": "두 그래프의 곱함수의 극한·미분가능성 합답형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q16",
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
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_조대부고_2학기_중간_고2_수학II_유사/q16-solution.plan.json",
    "solutionImage": "assets/images/23_조대부고_2학기_중간_고2_수학II_유사/q16-solution.svg",
    "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION"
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
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_MVT_AND_ROLLE_QUAD_1_3",
    "category": "도함수의 활용(1) > 평균값 정리 기초",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "평균값 정리 기초",
      "기울기 조건"
    ],
    "content": "다음 물음에 답하시오. [총 4점] (1) 함수 $f(x)=x^2-6x+5$에 대하여 닫힌구간 $[-1, 3]$에서 평균값 정리를 만족시키는 실수 $c$의 값을 구하시오. [2점] (2) 함수 $f(x)=x^2-6x+5$에 대하여 닫힌구간 $[0, 6]$에서 롤의 정리를 만족시키는 실수 $c$의 값을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) 1, (2) 3",
    "solution": "$f'(x) = 2x - 6$이다. (1) $f(-1) = 12,\\ f(3) = -4$이므로 평균변화율은 $\\dfrac{-4 - 12}{3 - (-1)} = -4$이다. $f'(c) = 2c - 6 = -4 \\implies c = 1$ ($-1 < 1 < 3$) (2) $f(0) = 5 = f(6)$이므로 롤의 정리에 의하여 $f'(c) = 2c - 6 = 0 \\implies c = 3$ ($0 < 3 < 6$)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평균값 정리 기초 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수에 평균값 정리와 롤의 정리 공식을 직접 적용하는 기초 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "구간 [-1,3]의 평균변화율 -4와 f'(c)=0을 각각 풀어 c=1, c=3을 구한다.",
    "decisiveStep": "2c-6=-4에서 c=1, 2c-6=0에서 c=3을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "평균값 정리 기초",
      "l4": "기울기 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "이차함수에서 평균값 정리와 롤의 정리 만족점 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q17",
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
    "templateKey": "TPL_MVT_ROLLE_DIRECT",
    "problemTypeKey": "PT_MEAN_VALUE_THEOREM"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "CC_DIV_REMAINDER_TANGENT_AT_2",
    "category": "도함수의 활용(1) > 접선",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접점 조건"
    ],
    "content": "다항함수 $y=f(x)$의 그래프 위의 점 $(2, 5)$에서의 접선의 기울기가 $3$이다. $f(x)$를 $(x-2)^2$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(-1)$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "-4",
    "solution": "$f(x) = (x-2)^2 Q(x) + R(x)$ ($R(x)$는 일차 이하의 다항식)로 놓자. 양변에 $x=2$를 대입하면 $R(2) = f(2) = 5$이고, 양변을 $x$에 대하여 미분한 뒤 $x=2$를 대입하면 $R'(2) = f'(2) = 3$이다. 따라서 $R(x) = 3(x-2) + 5 = 3x - 1$이므로 $$R(-1) = 3(-1) - 1 = -4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱식으로 나눈 나머지가 접선 방정식과 같음을 이용해 R(-1)을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "나머지 정리 항등식 f(x)=(x-2)^2 Q(x)+R(x)와 그 도함수에 x=2를 대입해 R(x)를 구한다.",
    "decisiveStep": "R(2)=5, R'(2)=3에서 R(x)=3x-1을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
      "why": "(x-a)^2으로 나눈 나머지와 접선 방정식의 동치성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q18",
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
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION"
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
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_SUBST_LIMIT_INF_7_3",
    "category": "함수의 극한 > 극한의 성질",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "두 함수 $f(x), g(x)$에 대하여 $\\lim_{x\\to\\infty}f(x)=\\infty$, $\\lim_{x\\to\\infty}{f(x)+3g(x)}=4$일 때, $\\lim_{x\\to\\infty}\\dfrac{2f(x)-g(x)}{f(x)}$의 값을 구하시오. [6점] (반드시 치환을 이용하여 풀 것. 치환 이외의 다른 풀이 인정 안 함)",
    "choices": [],
    "answer": "7/3",
    "solution": "$u(x) = f(x) + 3g(x)$로 치환하면 $\\lim_{x\\to\\infty}u(x) = 4$이고 $g(x) = \\dfrac{u(x) - f(x)}{3}$이다. 이를 주어진 식에 대입하면 $$\\dfrac{2f(x)-g(x)}{f(x)} = \\dfrac{2f(x) - \\dfrac{u(x)-f(x)}{3}}{f(x)} = \\dfrac{7f(x)-u(x)}{3f(x)} = \\dfrac{7}{3} - \\dfrac{u(x)}{3f(x)}$$ $x\\to\\infty$일 때 $u(x)\\to 4$, $f(x)\\to\\infty$이므로 $\\dfrac{u(x)}{3f(x)}\\to 0$이다. 따라서 구하는 극한값은 $\\dfrac{7}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 조건에 따라 u(x)=f(x)+3g(x)로 g(x)를 소거해 극한값을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "수렴하는 식 f(x)+3g(x)를 u(x)로 치환해 g(x)를 소거한 뒤 극한을 계산한다.",
    "decisiveStep": "{7f(x)-u(x)}/{3f(x)} -> 7/3을 도출한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "치환을 강제하여 수렴하는 식과 발산하는 식의 극한 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q19",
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
    "templateKey": "TPL_LIMIT_ASYMPTOTIC_RELATION",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC"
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
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_CUBIC_INJECTIVE_INT_8",
    "category": "도함수의 활용(2) > 증가·감소와 극값",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "증가·감소와 극값",
      "증감표"
    ],
    "content": "치역과 공역이 같은 함수 $f(x)=x^3+ax^2+(3a-2)x+10$이 임의의 실수 $x_1, x_2$에 대하여 $f(x_1)=f(x_2)$이면 $x_1=x_2$를 만족시킬 때, 정수 $a$의 개수를 구하시오. [6점]",
    "choices": [],
    "answer": "8",
    "solution": "삼차함수 $f(x)$가 일대일대응이고 최고차항의 계수가 양수이므로 실수 전체에서 증가해야 한다. 즉, 모든 실수 $x$에 대하여 $f'(x) = 3x^2 + 2ax + (3a - 2) \\ge 0$이어야 하므로 이차방정식 $f'(x)=0$의 판별식 $D$가 $D \\le 0$이어야 한다. $$\\dfrac{D}{4} = a^2 - 3(3a - 2) = a^2 - 9a + 6 \\le 0$$ 따라서 $\\dfrac{9-\\sqrt{57}}{2} \\le a \\le \\dfrac{9+\\sqrt{57}}{2}$이다. $7 < \\sqrt{57} < 8$이므로 $0 < \\dfrac{9-\\sqrt{57}}{2} < 1$, $8 < \\dfrac{9+\\sqrt{57}}{2} < 9$이다. 따라서 정수 $a$는 $1, 2, \\dots, 8$의 $8$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증가·감소와 극값 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일대일대응 조건을 도함수의 부호와 판별식으로 연결하고 무리수 근의 정수 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "일대일대응 조건을 모든 실수에서 f'(x)>=0으로 해석해 판별식 D/4 <= 0의 정수해를 센다.",
    "decisiveStep": "a^2-9a+6 <= 0에서 정수 a가 1~8의 8개임을 구한다.",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "증가·감소와 극값",
      "l4": "증감표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY",
      "templateKey": "TPL_MONOTONICITY_DIRECT",
      "why": "삼차함수의 일대일대응 조건과 이차도함수 판별식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q20",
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
    "templateKey": "TPL_MONOTONICITY_CONDITION",
    "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY"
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
    "conceptClusterKey": "CC_DOUBLE_ROOT_CONT_AT_3",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "미정계수"
    ],
    "content": "실수 전체의 집합에서 연속인 함수 $f(x)$가 $(x-3)^2f(x)=x^3-ax+b$를 만족시킬 때, $f(3)$의 값을 구하시오. (단, $a, b$는 상수이다.) [7점]",
    "choices": [],
    "answer": "9",
    "solution": "$P(x) = x^3 - ax + b$라 하면 $f(x)$가 $x=3$에서 연속이므로 $P(x)$는 $(x-3)^2$을 인수로 가져야 한다. 따라서 $P(3) = 0$이고 $P'(3) = 0$이다.\n\n\n* $P'(x) = 3x^2 - a$에서 $P'(3) = 27 - a = 0 \\implies a = 27$\n* $P(3) = 27 - 3a + b = 27 - 81 + b = 0 \\implies b = 54$ 그러므로 $P(x) = x^3 - 27x + 54 = (x-3)^2(x+6)$이고, $x \\ne 3$에서 $f(x) = x + 6$이다. 연속성에 의하여 $f(3) = \\lim_{x\\to 3}(x+6) = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱 인수를 갖는 조건 P(3)=P'(3)=0으로 미정계수를 정하고 극한으로 f(3)을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "우변 P(x)가 (x-3)^2으로 나누어떨어져야 하므로 P(3)=P'(3)=0으로 a, b를 구한 뒤 극한으로 f(3)을 구한다.",
    "decisiveStep": "P(x)=(x-3)^2(x+6)을 얻어 f(3)=9를 구한다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": null,
      "why": "제곱 인수를 분모로 갖는 함수의 연속성과 인수정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q21",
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
    "templateKey": "TPL_CONTINUITY_FACTOR_CONDITION",
    "problemTypeKey": "PT_CONTINUITY_CONDITION"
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_PROD_CONT_TWO_POINTS_PAIRS",
    "category": "함수의 연속 > 연속 조건",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "음이 아닌 정수 $a, b$에 대하여 두 함수 $f(x), g(x)$를 $f(x)=-x^2-2ax+a^2-a+1$, $g(x)=\\begin{cases}x+b&(1<x<3)\\\\ 9-b&(x\\le 1\\text{ 또는 }x\\ge 3)\\end{cases}$ 이라 하자. 함수 $f(x)g(x)$가 실수 전체의 집합에서 연속이 되도록 하는 순서쌍 $(a, b)$를 모두 구하시오. [7점]",
    "choices": [],
    "answer": "(0, 3), (3, 3), (8, 4)",
    "solution": "$g(x)$가 불연속일 수 있는 점은 $x=1$과 $x=3$이다.\n\n\n* $x=1$에서 연속 조건: $f(1)(1+b) = f(1)(9-b) \\iff f(1)(2b-8) = 0$ $f(1) = -1 - 2a + a^2 - a + 1 = a(a-3)$이므로 $a=0$ 또는 $a=3$ 또는 $b=4$\n* $x=3$에서 연속 조건: $f(3)(3+b) = f(3)(9-b) \\iff f(3)(2b-6) = 0$ $f(3) = -9 - 6a + a^2 - a + 1 = (a-8)(a+1)$이고 $a \\ge 0$이므로 $a=8$ 또는 $b=3$ 두 조건을 동시에 만족시키는 음이 아닌 정수 순서쌍 $(a, b)$는\n* $b=3$일 때 $x=1$ 조건에서 $a=0$ 또는 $a=3$ $\\implies (0, 3),\\ (3, 3)$\n* $b=4$일 때 $x=3$ 조건에서 $a=8$ $\\implies (8, 4)$ 따라서 구하는 순서쌍은 $(0, 3),\\ (3, 3),\\ (8, 4)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 극한·미분 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 극한·미분 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 경계점 x=1, 3에서의 연속 조건이 각각 인수분해되어 음이 아닌 정수 순서쌍을 논리적으로 교차 선택해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "g(x)의 불연속 후보 x=1, 3에서 곱함수 연속 조건 f(1)(2b-8)=0, f(3)(2b-6)=0을 연립한다.",
    "decisiveStep": "b=3일 때 a=0,3, b=4일 때 a=8을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "두 불연속점에서 곱함수가 연속이 되기 위한 정수해 순서쌍 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q22",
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
    "templateKey": "TPL_CONTINUITY_PRODUCT_ZERO_CANCELLATION",
    "problemTypeKey": "PT_CONTINUITY_CONDITION"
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
    "conceptClusterKey": "CC_GEOM_LIMIT_CD_AT_6",
    "category": "함수의 극한 > 함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "그림과 같이 직선 $y=\\sqrt{3}x$ 위의 점 $A(t, \\sqrt{3}t)\\ (t>0)$과 $x$축 위의 점 $B(2t, 0)$이 있다. 선분 $AB$의 중점을 $C$라 하고, 점 $C$를 지나고 선분 $AB$에 수직인 직선이 직선 $x=2t$와 만나는 점을 $D$라 하자. 선분 $CD$의 길이를 $f(t)$라 할 때, $\\lim_{t\\to 6}\\dfrac{t^2-36}{f(t)-2\\sqrt{3}}$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$12\\sqrt{3}$",
    "solution": "$A(t, \\sqrt{3}t),\\ B(2t, 0)$의 중점 $C$의 좌표는 $\\left(\\dfrac{3t}{2}, \\dfrac{\\sqrt{3}t}{2}\\right)$이다. 선분 $AB$의 기울기가 $\\dfrac{0-\\sqrt{3}t}{2t-t} = -\\sqrt{3}$이므로 수직인 직선 $CD$의 기울기는 $\\dfrac{1}{\\sqrt{3}}$이다. 점 $C$에서 $D$($x=2t$)까지의 $x$좌표 증가량은 $2t - \\dfrac{3t}{2} = \\dfrac{t}{2}$이므로 $y$좌표 증가량은 $\\dfrac{1}{\\sqrt{3}}\\cdot\\dfrac{t}{2} = \\dfrac{t}{2\\sqrt{3}}$이다. 따라서 $$f(t) = \\overline{CD} = \\sqrt{\\left(\\dfrac{t}{2}\\right)^2 + \\left(\\dfrac{t}{2\\sqrt{3}}\\right)^2} = \\sqrt{\\dfrac{t^2}{4}+\\dfrac{t^2}{12}} = \\dfrac{t}{\\sqrt{3}}$$ 이를 극한식에 대입하면 $$\\lim_{t\\to 6}\\dfrac{t^2-36}{\\dfrac{t}{\\sqrt{3}}-2\\sqrt{3}} = \\lim_{t\\to 6}\\dfrac{(t-6)(t+6)}{\\dfrac{t-6}{\\sqrt{3}}} = \\lim_{t\\to 6}\\sqrt{3}(t+6) = 12\\sqrt{3}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선 y=sqrt(3)x 위 점 A와 x축 위 점 B, 중점 C의 수직이등분선 좌표평면 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q23"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 함수 그래프·극한·도형 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q23"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표와 수직 조건으로 선분 CD의 길이 함수를 t로 표현한 뒤 약분해 극한을 구해야 하는 도형 활용 문항이다.",
    "level": "상",
    "primaryMethod": "중점 C와 수직이등분선 CD의 길이를 t의 식 t/sqrt(3)으로 나타낸 뒤 0/0 극한을 계산한다.",
    "decisiveStep": "f(t) = t/sqrt(3)을 구해 lim sqrt(3)(t+6) = 12sqrt(3)을 얻는다.",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": null,
      "why": "도형의 길이 함수를 세워 극한값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_조대부고_2학기_중간_고2_수학II_유사_Q23",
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
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_조대부고_2학기_중간_고2_수학II_유사/q23-problem.plan.json",
    "imageSizeOverride": "full",
    "image": "assets/images/23_조대부고_2학기_중간_고2_수학II_유사/q23-problem.svg",
    "templateKey": "TPL_LIMIT_GEOMETRY_PARAMETERIZATION",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC"
  }
];
