window.examTitle = "23_순천고_1학기_중간_고2_수학I_유사5";
window.examDisplayTitle = "23_순천고_1학기_중간_고2_수학I_유사3";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-CALC"
    ],
    "content": "$\\sqrt[4]{(-6)^4} + \\sqrt[3]{(-3)^3} \\times \\sqrt{\\sqrt[3]{4096}}$의 값은?",
    "choices": [
      "$-24$",
      "$-18$",
      "$-12$",
      "$-6$",
      "$0$"
    ],
    "answer": "④",
    "solution": "짝수 제곱근과 홀수 제곱근의 성질에 의하여 각 항을 계산한다.\n$$\n\\begin{aligned}\n\\sqrt[4]{(-6)^4} &= |-6| = 6 \\\\\n\\sqrt[3]{(-3)^3} &= -3 \\\\\n\\sqrt{\\sqrt[3]{4096}} &= \\sqrt[6]{4^6} = 4\n\\end{aligned}\n$$\n따라서 구하는 값은 다음과 같다.\n$$6 + (-3) \\times 4 = 6 - 12 = -6$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 부호와 중첩 근호 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 항의 값 계산 및 사칙연산으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근의 기본 부호 규칙과 소인수분해만으로 바로 풀리는 기초 문항이다.",
    "primaryMethod": "짝수 제곱근 |-6|=6, 홀수 제곱근 -3, 중첩 제곱근 4096^(1/6)=4를 각각 계산해 합산한다.",
    "decisiveStep": "sqrt[4]((-6)^4) = 6과 sqrt(sqrt[3](4^6)) = 4를 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "거듭제곱근"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXPFUNC-PROP"
    ],
    "content": "다음 중 함수 $y = 4^{x-1} + 3$에 대한 설명으로 옳은 것은?",
    "choices": [
      "정의역은 $\\{x \\mid x > 1\\}$이다.",
      "치역은 $\\{y \\mid y > 0\\}$이다.",
      "$x$의 값이 증가하면 $y$의 값은 감소한다.",
      "그래프의 점근선은 직선 $y = 3$이다.",
      "그래프는 함수 $y = 4^x$의 그래프를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $3$만큼 평행이동한 것이다."
    ],
    "answer": "④",
    "solution": "함수 $y = 4^{x-1} + 3$의 그래프는 함수 $y = 4^x$의 그래프를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $3$만큼 평행이동한 것이다. (⑤ 거짓)\n- 정의역은 실수 전체의 집합이다. (① 거짓)\n- $4^{x-1} > 0$이므로 $y > 3$, 즉 치역은 $\\{y \\mid y > 3\\}$이다. (② 거짓)\n- 밑이 $4 > 1$이므로 $x$의 값이 증가하면 $y$의 값도 증가한다. (③ 거짓)\n- 그래프의 점근선은 직선 $y = 3$이다. (④ 참)\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 지수함수의 성질을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_GRAPH",
      "domain": "[-1, 3]",
      "elements": [
        "y = 4^(x-1) + 3 증가 곡선",
        "점근선 y = 3 점선",
        "점 (1, 4) 표시"
      ],
      "reason": "점근선 y=3과 치역 y>3, 증가 성질을 그래프 개형으로 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 기본 그래프 성질을 판별하는 기초 문항이다.",
    "primaryMethod": "y = 4^(x-1) + 3의 평행이동, 정의역, 치역, 점근선, 단조증가 성질을 선지별로 판별한다.",
    "decisiveStep": "4^(x-1) > 0에서 치역 y > 3과 점근선 y = 3을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "증가·감소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수"
      ],
      "goal": [
        "점근선"
      ],
      "method": [
        "평행이동",
        "점근선"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-013",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGFUNC-VAL"
    ],
    "content": "직선 $y = x$ 위의 점 $\\left(\\frac{1}{3}, \\frac{1}{3}\\right)$을 지나고 $x$축에 평행한 직선이 곡선 $y = \\log_{\\frac{1}{8}} x$와 만나는 점의 $x$좌표를 $a$라 할 때, 실수 $a$의 값은?",
    "choices": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{4}$",
      "$1$"
    ],
    "answer": "②",
    "solution": "점 $\\left(\\frac{1}{3}, \\frac{1}{3}\\right)$을 지나고 $x$축에 평행한 직선의 방정식은 $y = \\frac{1}{3}$이다.\n이 직선과 곡선 $y = \\log_{\\frac{1}{8}} x$가 만나는 점의 $x$좌표가 $a$이므로\n$$\\log_{\\frac{1}{8}} a = \\frac{1}{3} \\implies a = \\left(\\frac{1}{8}\\right)^{\\frac{1}{3}} = \\left(\\frac{1}{2^3}\\right)^{\\frac{1}{3}} = \\frac{1}{2}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "LOG_LINE_INTERSECT",
      "domain": "[0, 1.5]",
      "elements": [
        "y = log_(1/8) x 감소 곡선",
        "직선 y = x",
        "점 (1/3, 1/3)에서 수평선 y = 1/3 점선",
        "교점 x좌표 a 라벨"
      ],
      "reason": "원본에 그림이 포함된 문항으로 직선 y=x 위의 점과 로그함수 곡선의 수평선 교점을 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "LOG_LINE_INTERSECT",
      "domain": "[0, 1.5]",
      "elements": [
        "y = log_(1/8) x 곡선",
        "직선 y = x",
        "수평선 y = 1/3",
        "교점 (1/2, 1/3) 및 a = 1/2 표시"
      ],
      "reason": "수평선 y=1/3과 곡선의 교점 x좌표 a = 1/2를 그래프로 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 y=x 위의 점의 y좌표 1/3을 로그함수에 대입하면 바로 답이 나온다.",
    "primaryMethod": "수평선 y = 1/3과 y = log_(1/8) x의 교점 x좌표 a = (1/8)^(1/3)을 계산한다.",
    "decisiveStep": "log_(1/8) a = 1/3으로부터 a = 1/2을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "직선"
      ],
      "goal": [
        "좌표"
      ],
      "method": [
        "교점",
        "로그"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONCEPT_REWRITE",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-DOMAIN"
    ],
    "content": "함수 $f(x) = \\log_3 x^2$ ($x \\ne 0$)일 때, 다음 중 항상 옳은 것은?",
    "choices": [
      "$f(1) = 1$",
      "$f(x) = 2\\log_3 x$ (단, $x \\ne 0$)",
      "$f(x + y) = f(x) \\times f(y)$ (단, $xy \\ne 0,\\ x + y \\ne 0$)",
      "$f(-x) = -f(x)$ (단, $x \\ne 0$)",
      "$f(\\sqrt{x}) = \\log_3 x$ (단, $x > 0$)"
    ],
    "answer": "⑤",
    "solution": "각 선지를 차례로 확인한다.\n$$\n\\begin{aligned}\n&\\text{① } f(1) = \\log_3 1^2 = 0 \\ne 1 \\quad (\\text{거짓}) \\\\\n&\\text{② } f(x) = \\log_3 x^2 = 2\\log_3 |x|\\text{이므로 } x < 0\\text{일 때 } \\log_3 x\\text{가 정의되지 않는다. (거짓)} \\\\\n&\\text{③ } f(1) = 0,\\\\ f(2) = \\log_3 4\\text{이지만 } f(3) = \\log_3 9 = 2 \\ne 0 \\quad (\\text{거짓}) \\\\\n&\\text{④ } f(-x) = \\log_3(-x)^2 = \\log_3 x^2 = f(x)\\text{ (우함수)이므로 거짓이다.} \\\\\n&\\text{⑤ } x > 0\\text{일 때 } f(\\sqrt{x}) = \\log_3(\\sqrt{x})^2 = \\log_3 x \\quad (\\text{참})\n\\end{aligned}\n$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 정의역과 진수의 제곱 성질을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수의 절댓값 처리와 반례 확인으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "log_3(x^2)을 2log_3 x로 착각하기 쉬운 정의역 함정을 정확히 피해 가야 한다.",
    "primaryMethod": "log_3(x^2) = 2log_3|x|임을 이용해 음수 정의역에서의 오개념을 거르고 x>0일 때 f(sqrt(x))=log_3 x를 확인한다.",
    "decisiveStep": "x < 0에서 2log_3 x가 정의되지 않음(② 거짓)과 우함수 성질(④ 거짓)을 구별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "진수 조건과 로그 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "등식"
      ],
      "method": [
        "로그",
        "진수조건"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_DEFINITION_CONDITION",
    "templateKey": "TPL_LOG_PROPERTY_JUDGMENT",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-GEN-ANGLE"
    ],
    "content": "크기가 $-470^\\circ$인 각은 제몇 사분면의 각인가?",
    "choices": [
      "제$1$사분면",
      "제$2$사분면",
      "제$3$사분면",
      "제$4$사분면",
      "어느 사분면에도 속하지 않는다"
    ],
    "answer": "③",
    "solution": "$-470^\\circ$를 $360^\\circ \\times n + \\alpha$ ($0^\\circ \\le \\alpha < 360^\\circ$) 꼴로 나타내면\n$$-470^\\circ = 360^\\circ \\times (-2) + 250^\\circ$$\n$180^\\circ < 250^\\circ < 270^\\circ$이므로 동경은 제$3$사분면에 위치한다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음의 일반각이 속한 사분면을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "360°의 배수를 더해 0°~360° 범위 각으로 환원하면 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "360°×(-2)를 더해 0° 이상 360° 미만 각으로 바꾸면 바로 판별된다.",
    "primaryMethod": "-470° = 360°×(-2) + 250°로 나타내어 동경의 사분면을 판별한다.",
    "decisiveStep": "180° < 250° < 270°에서 제3사분면임을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "사분면의 각"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "일반각"
      ],
      "goal": [
        "사분면"
      ],
      "method": [
        "일반각"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-029",
    "problemTypeKey": "PT_GENERAL_ANGLE_DIRECTION",
    "templateKey": "TPL_GENERAL_ANGLE_SAME_QUADRANT",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RADIAN-DEG"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$\\frac{5}{4}\\pi = 215^\\circ$",
      "$-18^\\circ = -\\frac{\\pi}{10}$",
      "$\\frac{4}{5}\\pi = 144^\\circ$",
      "$\\frac{45^\\circ}{\\pi} = \\frac{1}{4}$",
      "$-210^\\circ = -\\frac{7}{6}\\pi$"
    ],
    "answer": "①",
    "solution": "$\\pi\\,\\text{라디안} = 180^\\circ$를 이용해 각 선지를 확인한다.\n$$\n\\begin{aligned}\n&\\text{① } \\frac{5}{4}\\pi = \\frac{5}{4} \\times 180^\\circ = 225^\\circ \\ne 215^\\circ \\quad (\\text{거짓}) \\\\\n&\\text{② } -18^\\circ = -18 \\times \\frac{\\pi}{180} = -\\frac{\\pi}{10} \\quad (\\text{참}) \\\\\n&\\text{③ } \\frac{4}{5}\\pi = \\frac{4}{5} \\times 180^\\circ = 144^\\circ \\quad (\\text{참}) \\\\\n&\\text{④ } \\frac{45^\\circ}{\\pi} = \\frac{\\frac{\\pi}{4}}{\\pi} = \\frac{1}{4} \\quad (\\text{참}) \\\\\n&\\text{⑤ } -210^\\circ = -210 \\times \\frac{\\pi}{180} = -\\frac{7}{6}\\pi \\quad (\\text{참})\n\\end{aligned}\n$$\n따라서 옳지 않은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "호도법과 육십분법의 단위 환산 진위 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "π = 180° 환산 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 각도 변환 식을 하나씩 검산해야 한다.",
    "primaryMethod": "π = 180°를 이용해 호도법과 육십분법 사이의 변환 등식 5개를 검산한다.",
    "decisiveStep": "(5/4)×180° = 225° ≠ 215°임을 찾아내는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법과 육십분법"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "호도법"
      ],
      "goal": [
        "등식"
      ],
      "method": [
        "비례"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_RADIAN_DEGREE_QUADRANT_JUDGMENT",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONCEPT_REWRITE",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NTH-ROOT"
    ],
    "content": "다음 중 옳은 것은?",
    "choices": [
      "$a < 0$일 때, $(\\sqrt[4]{-a})^4 = a$이다.",
      "$(-5)^2$의 제곱근은 $5$이다.",
      "$n$이 홀수이고 $a < 0$일 때, $x^n = a$를 만족시키는 실수 $x$는 $n$개이다.",
      "$\\sqrt{625}$의 네제곱근 중 실수인 것은 $\\pm\\sqrt{5}$이다.",
      "$n$이 짝수일 때, $-7$의 $n$제곱근 중 실수인 것은 $\\sqrt[n]{-7}$이다."
    ],
    "answer": "④",
    "solution": "각 선지를 거듭제곱근의 정의로 판별한다.\n$$\n\\begin{aligned}\n&\\text{① } a < 0\\text{이면 } -a > 0\\text{이므로 } (\\sqrt[4]{-a})^4 = -a \\ne a\\text{이다. (거짓)} \\\\\n&\\text{② } (-5)^2 = 25\\text{의 제곱근은 } \\pm 5\\text{이다. (거짓)} \\\\\n&\\text{③ } n\\text{이 홀수이면 } x^n = a\\text{의 실근은 } 1\\text{개뿐이다. (거짓)} \\\\\n&\\text{④ } \\sqrt{625} = 25\\text{이고, } 25\\text{의 네제곱근 중 실수인 것은 } \\pm\\sqrt[4]{25} = \\pm\\sqrt{5}\\text{이다. (참)} \\\\\n&\\text{⑤ } n\\text{이 짝수일 때 음수 } -7\\text{의 } n\\text{제곱근 중 실수인 것은 존재하지 않는다. (거짓)}\n\\end{aligned}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 개념과 근호 계산의 진위를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의에 따른 선지별 반례 확인으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "√625를 25로 먼저 계산해야 하는 함정과 (-5)^2의 제곱근 ±5를 정확히 가려야 한다.",
    "primaryMethod": "거듭제곱근의 정의와 √625 = 25의 이중 함정을 파악해 참인 선지를 고른다.",
    "decisiveStep": "√625가 25임을 먼저 계산한 뒤 25의 실수 네제곱근이 ±sqrt[4](25) = ±√5임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "거듭제곱근의 뜻과 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "등식"
      ],
      "method": [
        "거듭제곱근"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-001",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONCEPT_REWRITE",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-SIGN"
    ],
    "content": "$1$보다 큰 자연수 $n$과 음의 정수 $a$에 대하여 <보기> 중 옳은 것의 개수는?\n\n\n<보기>\nㄱ. $\\sqrt[n]{(-a)^{2n}} = a^2$\nㄴ. $\\sqrt[n]{(-a)^n} = -a$\nㄷ. $\\sqrt[2n]{(-a)^{2n}} = a$\nㄹ. $\\{\\sqrt[n]{(-a)^2}\\}^n = -a^2$\nㅁ. $(\\sqrt[n]{-a})^n = -a$ (단, $n$은 홀수)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$a < 0$이므로 $-a > 0$이다. 양수 $-a$의 성질을 이용해 각 보기를 판별한다.\n$$\n\\begin{aligned}\n\\text{ㄱ. } & (-a)^{2n} = ((-a)^2)^n = (a^2)^n\\text{이고 } a^2 > 0\\text{이므로 } \\sqrt[n]{(a^2)^n} = a^2 \\quad (\\text{참}) \\\\\n\\text{ㄴ. } & -a > 0\\text{이므로 } n\\text{의 홀짝에 관계없이 } \\sqrt[n]{(-a)^n} = -a \\quad (\\text{참}) \\\\\n\\text{ㄷ. } & -a > 0\\text{이므로 } \\sqrt[2n]{(-a)^{2n}} = |-a| = -a \\ne a \\quad (\\text{거짓}) \\\\\n\\text{ㄹ. } & \\{\\sqrt[n]{(-a)^2}\\}^n = (-a)^2 = a^2 \\ne -a^2 \\quad (\\text{거짓}) \\\\\n\\text{ㅁ. } & -a > 0\\text{이고 } n\\text{이 홀수이므로 } (\\sqrt[n]{-a})^n = -a \\quad (\\text{참})\n\\end{aligned}\n$$\n따라서 옳은 것은 ㄱ, ㄴ, ㅁ으로 $3$개이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음의 정수 a에 대하여 양수 -a의 거듭제곱근 식 진위를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "-a > 0 부호 판별과 거듭제곱근 정의 적용으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 a와 양수 -a의 부호 혼동을 유발하는 5개 보기를 모두 정확히 가려야 한다.",
    "primaryMethod": "a < 0이므로 -a > 0임을 기준으로 각 거듭제곱근 식의 부호를 판별해 참인 보기를 센다.",
    "decisiveStep": "-a > 0이므로 sqrt[n]{(-a)^n}과 sqrt[2n]{(-a)^{2n}} 모두 양수 -a가 됨을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "문자가 포함된 거듭제곱근의 부호"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "정수",
        "자연수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "거듭제곱근"
      ],
      "condition": [
        "부등식"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-001",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-SYM"
    ],
    "content": "$x = \\frac{1}{2}\\left(11^{\\frac{1}{5}} + 11^{-\\frac{1}{5}}\\right)$일 때, $\\left(x + \\sqrt{x^2 - 1}\\right)^5$의 값은?",
    "choices": [
      "$11$",
      "$5$",
      "$11^{\\frac{1}{5}}$",
      "$25$",
      "$121$"
    ],
    "answer": "①",
    "solution": "$x^2 - 1$을 먼저 계산하면 완전제곱식으로 정리된다.\n$$\n\\begin{aligned}\nx^2 - 1 &= \\frac{1}{4}\\left(11^{\\frac{2}{5}} + 2 + 11^{-\\frac{2}{5}}\\right) - 1 \\\\\n&= \\frac{1}{4}\\left(11^{\\frac{2}{5}} - 2 + 11^{-\\frac{2}{5}}\\right) \\\\\n&= \\left\\{\\frac{1}{2}\\left(11^{\\frac{1}{5}} - 11^{-\\frac{1}{5}}\\right)\\right\\}^2\n\\end{aligned}\n$$\n$11^{\\frac{1}{5}} > 1 > 11^{-\\frac{1}{5}}$이므로 $\\sqrt{x^2 - 1} = \\frac{1}{2}\\left(11^{\\frac{1}{5}} - 11^{-\\frac{1}{5}}\\right)$이다.\n따라서\n$$x + \\sqrt{x^2 - 1} = \\frac{1}{2}\\left(11^{\\frac{1}{5}} + 11^{-\\frac{1}{5}}\\right) + \\frac{1}{2}\\left(11^{\\frac{1}{5}} - 11^{-\\frac{1}{5}}\\right) = 11^{\\frac{1}{5}}$$\n그러므로 구하는 값은 $\\left(11^{\\frac{1}{5}}\\right)^5 = 11$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "쌍곡선 형태의 지수 치환식에서 거듭제곱 값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x^2-1의 완전제곱식 정리와 부호 확인만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^2 - 1을 완전제곱식으로 묶어 근호를 벗길 때 부호를 정확히 판별해야 한다.",
    "primaryMethod": "x^2 - 1이 {1/2(11^(1/5) - 11^(-1/5))}^2임을 이용해 x + sqrt(x^2 - 1) = 11^(1/5)로 간단히 한다.",
    "decisiveStep": "11^(1/5) > 11^(-1/5)이므로 sqrt(x^2-1)의 부호가 양임을 확인하고 5제곱하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "곱셈공식과 지수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "곱셈공식",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-006",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG-TRANSFORM"
    ],
    "content": "<보기>의 함수의 그래프 중에서 함수 $y = \\log_{\\sqrt{7}} x$의 그래프를 평행이동 또는 대칭이동하여 겹쳐지는 것만을 있는 대로 고른 것은?\n\n\n<보기>\nㄱ. $y = \\log_{\\sqrt{7}}(5 - 2x)$\nㄴ. $y = \\left(\\frac{\\sqrt{7}}{7}\\right)^x$\nㄷ. $y = 7^{\\frac{x}{2} - 1} + 2$\nㄹ. $y = 2\\log_{\\sqrt{7}}(x - 3)$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ, ㄹ",
      "ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "함수 $y = \\log_{\\sqrt{7}} x$와 그 역함수 $y = (\\sqrt{7})^x = 7^{\\frac{x}{2}}$의 그래프를 기준으로 평행이동 및 대칭이동 가능 여부를 판별한다.\n$$\n\\begin{aligned}\n\\text{ㄱ. } & y = \\log_{\\sqrt{7}}(5 - 2x) = \\log_{\\sqrt{7}}\\left\\{-(x - \\tfrac{5}{2})\\right\\} + \\log_{\\sqrt{7}} 2 \\\\[-2pt]\n& \\quad y\\text{축 대칭이동 후 } x\\text{축으로 } \\frac{5}{2},\\\\ y\\text{축으로 } \\log_{\\sqrt{7}} 2\\text{만큼 평행이동하면 겹쳐진다. (참)} \\\\\n\\text{ㄴ. } & y = \\left(\\frac{1}{\\sqrt{7}}\\right)^x = (\\sqrt{7})^{-x}\\text{는 } y = \\log_{\\sqrt{7}} x\\text{를 직선 } y=x\\text{ 대칭 후 } y\\text{축 대칭한 것이다. (참)} \\\\\n\\text{ㄷ. } & y = 7^{\\frac{x-2}{2}} + 2 = (\\sqrt{7})^{x-2} + 2\\text{는 } y = (\\sqrt{7})^x\\text{를 평행이동한 것이다. (참)} \\\\\n\\text{ㄹ. } & y = 2\\log_{\\sqrt{7}}(x - 3) = \\log_{7^{\\frac{1}{4}}}(x - 3)\\text{은 밑이 다르므로 겹쳐지지 않는다. (거짓)}\n\\end{aligned}\n$$\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수와 평행·대칭이동(역함수 포함)으로 겹쳐지는 그래프를 고르는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 통일과 진수의 상수곱 분리 식 변형만으로 판별된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 내 x 계수 2와 로그 밖 계수 2의 결정적 차이를 구분하고 역함수 대칭까지 확인해야 한다.",
    "primaryMethod": "y=log_sqrt(7) x와 역함수 y=(sqrt(7))^x의 밑을 기준으로 평행·대칭이동 가능 여부를 판별한다.",
    "decisiveStep": "ㄱ에서 진수 5-2x의 계수 2가 y축 평행이동 log_sqrt(7) 2로 흡수되고 ㄹ의 앞 계수 2는 밑을 바꿈을 구분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동과 대칭이동"
    },
    "crossConceptKeys": [
      "CC_EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "대칭이동"
      ],
      "method": [
        "평행이동",
        "대칭이동",
        "역함수"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-022",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION_REFLECTION",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-POWER-MAX"
    ],
    "content": "함수 $y = \\frac{x^{8 - \\log x}}{1000}$은 $x = a$일 때 최댓값 $b$를 갖는다. 이때 $\\frac{b}{a}$의 값은?",
    "choices": [
      "$10^8$",
      "$10^9$",
      "$10^{10}$",
      "$10^{11}$",
      "$10^{12}$"
    ],
    "answer": "②",
    "solution": "진수 조건에 의하여 $x > 0$이고 $y > 0$이므로 양변에 상용로그를 취한다.\n$$\n\\begin{aligned}\n\\log y &= \\log x^{8 - \\log x} - \\log 1000 \\\\\n&= (8 - \\log x)\\log x - 3 \\\\\n&= -(\\log x)^2 + 8\\log x - 3 \\\\\n&= -(\\log x - 4)^2 + 13\n\\end{aligned}\n$$\n따라서 $\\log x = 4$, 즉 $x = 10^4$일 때 $\\log y$가 최댓값 $13$을 가지므로 $y$의 최댓값은 $b = 10^{13}$이다.\n그러므로 $a = 10^4$, $b = 10^{13}$에서 $\\frac{b}{a} = \\frac{10^{13}}{10^4} = 10^9$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수에 로그가 포함된 함수의 최댓값을 양변 상용로그로 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 상용로그 취하기와 이차식 완전제곱식 정리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변에 상용로그를 취해야 이차함수로 바뀐다는 아이디어를 떠올리고 지수 환원을 해야 한다.",
    "primaryMethod": "양변에 상용로그를 취해 log y = -(log x - 4)^2 + 13을 얻고 최대 위치 a와 최댓값 b를 구한다.",
    "decisiveStep": "log x = 4일 때 log y = 13이므로 a = 10^4, b = 10^13임을 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 최대·최소",
      "l4": "양변에 로그를 취하는 최대·최소"
    },
    "crossConceptKeys": [
      "CC_LOG_RULES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "상용로그"
      ],
      "goal": [
        "비"
      ],
      "method": [
        "상용로그",
        "이차함수"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-027",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_QUADRATIC",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-SHIFT-AREA"
    ],
    "content": "두 곡선 $y = \\log_2 16(x + 2)$, $y = \\log_2(x - 1) - 1$과 두 직선 $5x + 3y = 6$, $5x + 3y = 36$으로 둘러싸인 부분의 넓이는?",
    "choices": [
      "$20$",
      "$25$",
      "$30$",
      "$35$",
      "$40$"
    ],
    "answer": "③",
    "solution": "$y = \\log_2 16(x + 2) = \\log_2(x + 2) + 4$이므로 곡선 $y = \\log_2(x - 1) - 1$은 곡선 $y = \\log_2(x + 2) + 4$를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이다.\n이 평행이동 방향 벡터 $(3, -5)$의 기울기는 $-\\frac{5}{3}$이며, 이는 두 직선 $5x + 3y = 6$과 $5x + 3y = 36$의 기울기 $-\\frac{5}{3}$과 같다.\n따라서 곡선 $y = \\log_2(x + 2) + 4$ 위의 한 점 $(x_0, y_0)$을 지나고 기울기가 $-\\frac{5}{3}$인 직선은 곡선 $y = \\log_2(x - 1) - 1$ 위의 점 $(x_0 + 3, y_0 - 5)$를 지난다.\n구하는 영역의 넓이는 두 직선 $5x + 3y = 6$, $5x + 3y = 36$과 평행이동으로 대응되는 두 선분이 이루는 평행사변형의 넓이와 같다.\n두 직선 $y = -\\frac{5}{3}x + 2$와 $y = -\\frac{5}{3}x + 12$의 $y$절편의 차가 $12 - 2 = 10$이고, 두 곡선의 $x$축 방향 평행이동 거리가 $3$이므로 넓이는 다음과 같다.\n$$S = 10 \\times 3 = 30$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "LOG_SHIFT_PARALLELOGRAM",
      "domain": "[-2, 10]",
      "elements": [
        "y = log_2(16(x+2)) 곡선",
        "y = log_2(x-1) - 1 곡선",
        "직선 5x+3y=6, 5x+3y=36",
        "둘러싸인 영역(연한 음영)"
      ],
      "reason": "원본에 그림이 포함된 문항으로 두 로그곡선과 두 평행선으로 둘러싸인 영역을 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "LOG_SHIFT_PARALLELOGRAM",
      "domain": "[-2, 10]",
      "elements": [
        "두 로그곡선",
        "두 직선 5x+3y=6, 5x+3y=36",
        "평행이동 벡터 (3, -5) 화살표",
        "등적 평행사변형(밑변 y절편 차 10, 높이 3) 보조선"
      ],
      "reason": "평행이동 방향 (3, -5)가 두 직선과 평행하여 평행사변형 넓이 10×3으로 환원됨을 시각화한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 벡터 (3, -5)와 직선 기울기 -5/3의 일치를 파악해 곡선 영역을 평행사변형 넓이로 바꾸는 고난도 문항이다.",
    "primaryMethod": "y = log_2(x+2)+4가 (3, -5) 평행이동으로 y = log_2(x-1)-1이 되고, 기울기 -5/3이 두 직선과 같음을 이용해 평행사변형 넓이를 구한다.",
    "decisiveStep": "평행이동 벡터 (3, -5)가 직선 5x+3y=c와 평행함을 포착해 y절편 차 10과 x이동 거리 3의 곱으로 넓이 30을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동과 도형의 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "직선"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "평행이동"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-INEQ-VARBASE"
    ],
    "content": "부등식 $x^{4x+1} > x^{2x+2}$을 만족시키는 $x$의 값의 범위는? (단, $x > 0$)",
    "choices": [
      "$x > \\frac{1}{2}$",
      "$0 < x < \\frac{1}{2}$",
      "$0 < x < \\frac{1}{2}$ 또는 $x > 1$",
      "$\\frac{1}{2} < x < 1$",
      "$x > 1$"
    ],
    "answer": "③",
    "solution": "밑 $x > 0$의 범위를 세 경우로 나누어 푼다.\n$$\n\\begin{aligned}\n&\\text{(i) } x > 1\\text{일 때: 부등호 방향이 유지되므로} \\\\\n&\\quad 4x + 1 > 2x + 2 \\implies 2x > 1 \\implies x > \\frac{1}{2} \\quad\\therefore x > 1 \\\\[6pt]\n&\\text{(ii) } x = 1\\text{일 때: } 1^5 > 1^4\\text{은 성립하지 않는다.} \\\\[6pt]\n&\\text{(iii) } 0 < x < 1\\text{일 때: 부등호 방향이 바뀌므로} \\\\\n&\\quad 4x + 1 < 2x + 2 \\implies 2x < 1 \\implies x < \\frac{1}{2} \\quad\\therefore 0 < x < \\frac{1}{2}\n\\end{aligned}\n$$\n이상에서 구하는 $x$의 값의 범위는 $0 < x < \\frac{1}{2}$ 또는 $x > 1$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 미지수 x인 지수부등식의 해를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x > 1, x = 1, 0 < x < 1 경우 분류로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0 < x < 1, x = 1, x > 1로 밑의 범위를 빠짐없이 나누어 풀어야 한다.",
    "primaryMethod": "밑 x > 0을 x > 1, x = 1, 0 < x < 1의 세 구간으로 나누어 지수부등식을 푼다.",
    "decisiveStep": "0 < x < 1에서 부등호 방향이 바뀌어 0 < x < 1/2이 해에 추가됨을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑에 미지수가 있는 지수부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "지수부등식"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "경우분류",
        "일차부등식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-017",
    "problemTypeKey": "PT_EXPONENTIAL_MONOTONIC_INEQUALITY",
    "templateKey": "TPL_EXP_BASE_BELOW_ONE_COMPARISON",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-IDENTITY"
    ],
    "content": "$25\\cos^2\\theta + \\frac{1}{\\cos^2\\theta} = 10$일 때, $4\\left\\{\\left(\\sin\\theta - \\frac{1}{\\sin\\theta}\\right)^2 + \\left(\\cos\\theta - \\frac{1}{\\cos\\theta}\\right)^2\\right\\}$의 값은?",
    "choices": [
      "$10$",
      "$13$",
      "$16$",
      "$19$",
      "$25$"
    ],
    "answer": "②",
    "solution": "$\\cos^2\\theta > 0$이므로 산술평균과 기하평균의 관계(또는 완전제곱식)에 의하여\n$$25\\cos^2\\theta + \\frac{1}{\\cos^2\\theta} - 10 = \\left(5\\cos\\theta - \\frac{1}{\\cos\\theta}\\right)^2 = 0$$\n따라서 $5\\cos^2\\theta = 1$, 즉 $\\cos^2\\theta = \\frac{1}{5}$이고 $\\sin^2\\theta = 1 - \\frac{1}{5} = \\frac{4}{5}$이다.\n구하는 식을 전개하여 정리하면 다음과 같다.\n$$\n\\begin{aligned}\n&4\\left\\{\\left(\\sin\\theta - \\frac{1}{\\sin\\theta}\\right)^2 + \\left(\\cos\\theta - \\frac{1}{\\cos\\theta}\\right)^2\\right\\} \\\\\n&= 4\\left(\\sin^2\\theta - 2 + \\frac{1}{\\sin^2\\theta} + \\cos^2\\theta - 2 + \\frac{1}{\\cos^2\\theta}\\right) \\\\\n&= 4\\left(1 - 4 + \\frac{1}{\\sin^2\\theta} + \\frac{1}{\\cos^2\\theta}\\right) \\\\\n&= 4\\left(-3 + \\frac{5}{4} + 5\\right) \\\\\n&= 4 \\times \\frac{13}{4} = 13\n\\end{aligned}\n$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 등식에서 sin^2θ와 cos^2θ를 구해 식의 값을 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 정리 및 sin^2+cos^2=1 대입 전개로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 등식에서 10을 이항해 완전제곱식을 만들고, 분수식을 정리해 대입해야 한다.",
    "primaryMethod": "(5cosθ - 1/cosθ)^2 = 0에서 cos^2θ=1/5, sin^2θ=4/5를 구해 대입한다.",
    "decisiveStep": "25cos^2θ + 1/cos^2θ = 10이 완전제곱식 (5cosθ - 1/cosθ)^2 = 0임을 파악하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 항등식과 식 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "곱셈공식",
        "삼각함수의상호관계"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
    "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-INT-GRAPH"
    ],
    "content": "$\\log_3(-|x|^2 + a|x| + 6)$의 값이 자연수가 되도록 하는 실수 $x$의 개수가 $6$일 때, 모든 자연수 $a$의 값의 합은?",
    "choices": [
      "$33$",
      "$39$",
      "$42$",
      "$45$",
      "$48$"
    ],
    "answer": "②",
    "solution": "$t = |x|$ ($t \\ge 0$)이라 하고 $g(t) = -t^2 + at + 6$이라 하자.\n$\\log_3 g(|x|) = k$ ($k$는 자연수)가 되려면 $g(t) = 3^k$ ($k = 1, 2, 3, \\dots$)이어야 하며, $t > 0$인 근 하나당 $x = \\pm t$로 실수 $x$가 $2$개씩 대응된다.\n먼저 $g(0) = 6$이므로:\n- $k = 1$ ($3^1 = 3 < 6$)일 때: $g(0) = 6 > 3$이고 $\\lim_{t \\to \\infty} g(t) = -\\infty$이므로 $t > 0$인 근은 항상 $1$개(즉 실수 $x$는 $2$개) 존재한다.\n- 따라서 전체 실수 $x$의 개수가 $6$이 되려면 $k \\ge 2$($3^2=9, 3^3=27, \\dots$)에서 $t \\ge 0$인 근으로 실수 $x$가 정확히 $4$개 더 나와야 한다.\n이차함수 $g(t) = -\\left(t - \\frac{a}{2}\\right)^2 + \\frac{a^2}{4} + 6$의 축 $t = \\frac{a}{2} > 0$이고 $g(0) = 6 < 9$이므로, $k = 2$($3^2 = 9$)에서 $2$개의 양근(실수 $x$ $4$개)을 갖고 $k = 3$($3^3 = 27$)에서는 근이 없어야 한다.\n(참고: 최댓값이 $27$에 딱 닿으면 $k=2$에서 $4$개, $k=3$에서 $2$개 되어 총 $8$개가 되므로 불가하다.)\n따라서 최댓값 조건은 다음과 같다.\n$$9 < \\frac{a^2}{4} + 6 < 27 \\implies 3 < \\frac{a^2}{4} < 21 \\implies 12 < a^2 < 84$$\n이를 만족시키는 자연수 $a$는 $4, 5, 6, 7, 8, 9$이므로 그 합은 다음과 같다.\n$$4 + 5 + 6 + 7 + 8 + 9 = 39$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "우함수 로그식의 값이 자연수가 되는 실근 개수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "QUADRATIC_LEVEL_SETS",
      "domain": "[0, 10]",
      "elements": [
        "g(t) = -t^2 + at + 6 (t >= 0) 포물선",
        "y = 3 (교점 1개)",
        "y = 9 (교점 2개)",
        "y = 27 (교점 0개, 꼭짓점 위)"
      ],
      "reason": "t >= 0에서 g(0)=6을 기준으로 수평선 y=3, y=9, y=27과의 교점 개수가 총 6개의 실수 x를 만드는 높이를 시각화한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "|x| 대칭으로 양근 하나당 x가 2개 생김과 y절편 g(0)=6의 위치를 이용해 3^k 수평선과의 교점 수를 정확히 통제해야 한다.",
    "primaryMethod": "t=|x|>=0에서 g(t)=-t^2+at+6이 g(0)=6이므로 y=3과 1개(x 2개), y=9와 2개(x 4개) 만나고 y=27과 안 만나도록 최댓값 범위를 구한다.",
    "decisiveStep": "g(0)=6이므로 k=1(y=3)에서 이미 x가 2개 확보되어 9 < g_max < 27이어야 함을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그가 자연수가 될 실수의 개수"
    },
    "crossConceptKeys": [
      "CC_LOG_RULES"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "로그",
        "절댓값",
        "자연수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "치환",
        "그래프",
        "부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_ABSOLUTE_PIECEWISE",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15_M1_02_EXPONENT_LOG_APPLICATION",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMON-LOG-MODEL"
    ],
    "content": "액체의 끓는 온도 $T\\,(^\\circ\\mathrm{C})$와 증기압력 $P\\,(\\mathrm{mmHg})$ 사이에 $\\log P = a + \\frac{b}{c+T}$ ($a, b, c$는 상수이고 $T > -c$)인 관계가 성립한다. 다음 표는 어떤 액체의 끓는 온도에 대한 증기압력을 나타낸 것이다.\n\n\n| 끓는 온도($^\\circ\\mathrm{C}$) | $0$ | $5$ | $10$ |\n| :---: | :---: | :---: | :---: |\n| 증기압력($\\mathrm{mmHg}$) | $4.6$ | $8.1$ | $11.1$ |\n\n\n이 표를 이용할 때, <보기>에서 옳은 것의 개수는? (단, $\\log 2 = 0.301$로 계산한다.)\n\n\n<보기>\nㄱ. $0.602 < a + \\frac{b}{c} < 0.699$\nㄴ. $b < 0$\nㄷ. $c > 0$\nㄹ. $P < 10^a$",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$T = 0, 5, 10$에서의 $\\log P$ 값을 각각 $y_0 = \\log 4.6$, $y_1 = \\log 8.1$, $y_2 = \\log 11.1$이라 하자.\n$$\n\\begin{aligned}\n\\text{ㄱ. } & T = 0\\text{일 때 } a + \\frac{b}{c} = \\log 4.6\\text{이고, } 4 < 4.6 < 5\\text{이므로} \\\\\n& \\log 4 < \\log 4.6 < \\log 5 \\implies 2\\log 2 < a + \\frac{b}{c} < 1 - \\log 2 \\\\\n& 0.602 < a + \\frac{b}{c} < 0.699 \\quad (\\text{참}) \\\\[6pt]\n\\text{ㄴ, ㄷ. } & y_1 - y_0 = \\log\\frac{8.1}{4.6} = \\log\\frac{81}{46},\\quad y_2 - y_1 = \\log\\frac{11.1}{8.1} = \\log\\frac{37}{27} \\\\\n& \\frac{81}{46} \\approx 1.76 > \\frac{37}{27} \\approx 1.37\\text{이므로 } y_1 - y_0 > y_2 - y_1 > 0\\text{이다.} \\\\\n& \\text{한편 } y_1 - y_0 = \\frac{-5b}{c(c+5)} > 0,\\quad y_2 - y_1 = \\frac{-5b}{(c+5)(c+10)} > 0\\text{에서} \\\\\n& \\frac{y_1 - y_0}{y_2 - y_1} = \\frac{c + 10}{c} > 1 \\implies \\frac{10}{c} > 0 \\implies c > 0 \\quad (\\text{ㄷ 참}) \\\\\n& c > 0\\text{이고 } \\frac{-5b}{c(c+5)} > 0\\text{이므로 } b < 0 \\quad (\\text{ㄴ 참}) \\\\[6pt]\n\\text{ㄹ. } & T > -c\\text{에서 } c + T > 0\\text{이고 } b < 0\\text{이므로 } \\log P = a + \\frac{b}{c+T} < a\\text{, 즉 } P < 10^a \\quad (\\text{ㄹ 참})\n\\end{aligned}\n$$\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ, ㄹ의 $4$개이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실험 표 자료를 로그·유리함수 모형에 대입해 상수 부호를 추론하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차분 비율 (c+10)/c 비교와 부호 추론으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그의 차분 비율을 유리함수 차분과 연결해 c>0과 b<0을 연역해야 하는 고난도 추론 문항이다.",
    "primaryMethod": "표의 세 점에서 log P의 차분 y1-y0 > y2-y1 > 0을 계산해 (c+10)/c > 1로부터 c > 0, b < 0을 추론한다.",
    "decisiveStep": "(y1 - y0)/(y2 - y1) = (c+10)/c > 1임을 이용해 c > 0과 b < 0을 동시에 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그와 유리식 모델링"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "로그",
        "부등식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_APPLICATION",
    "templateKey": "TPL_LOG_APPLICATION_LOG_MODEL",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "지수와 로그의 활용"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "로그",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-HALF-LIFE"
    ],
    "content": "어떤 양이 처음 값의 절반이 되는 데에 걸리는 시간을 반감기라 한다. 방사성 동위원소 ${}^{14}\\mathrm{C}$의 반감기는 $5700$년이다. 어느 지층에서 발굴된 나무 조각의 ${}^{14}\\mathrm{C}$의 양을 재어보니 남아 있는 양이 원래 양의 $40\\%$이었을 때, 이 지층은 몇 년 전의 지층인가? (단, $\\log 2 = 0.3$으로 계산한다.)",
    "choices": [
      "$6800$년 전",
      "$7000$년 전",
      "$7200$년 전",
      "$7400$년 전",
      "$7600$년 전"
    ],
    "answer": "⑤",
    "solution": "원래 ${}^{14}\\mathrm{C}$의 양을 $A$라 하면 $t$년 후 남아 있는 양은 $A\\left(\\frac{1}{2}\\right)^{\\frac{t}{5700}}$이다.\n남아 있는 양이 원래 양의 $40\\%$, 즉 $0.4A$이므로\n$$\\left(\\frac{1}{2}\\right)^{\\frac{t}{5700}} = 0.4 = \\frac{2}{5}$$\n양변에 상용로그를 취하면 $\\log\\frac{2}{5} = \\log\\frac{4}{10} = 2\\log 2 - 1 = 2(0.3) - 1 = -0.4$이므로\n$$\n\\begin{aligned}\n\\frac{t}{5700}(-\\log 2) &= -0.4 \\\\\n\\frac{t}{5700}(-0.3) &= -0.4 \\\\\nt &= 5700 \\times \\frac{4}{3} = 7600\n\\end{aligned}\n$$\n따라서 이 지층은 $7600$년 전의 지층이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "반감기 지수 감쇠 공식에 상용로그를 적용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 변환 및 일차방정식 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반감기 식을 세우고 log 0.4 = 2log 2 - 1 변환을 정확히 수행해야 한다.",
    "primaryMethod": "(1/2)^(t/5700) = 0.4의 양변에 상용로그를 취해 log 0.4 = 2log 2 - 1 = -0.4로 t를 구한다.",
    "decisiveStep": "log(2/5) = 2log 2 - 1 = -0.4로 정리해 t = 5700 × 4/3 = 7600을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "반감기 실생활 활용"
    },
    "crossConceptKeys": [
      "CC_LOG_RULES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "상용로그",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그",
        "방정식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-015",
    "problemTypeKey": "PT_EXPONENTIAL_DECAY",
    "templateKey": "TPL_EXPONENTIAL_DECAY_HALF_LIFE",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-CIRCLE"
    ],
    "content": "$a > 1$인 실수 $a$에 대하여 곡선 $y = \\log_a x$와 원 $C: \\left(x - \\frac{5}{4}\\right)^2 + y^2 = \\frac{25}{16}$의 두 교점을 양 끝점으로 하는 선분이 원 $C$의 지름일 때, $a$의 값은?",
    "choices": [
      "$2$",
      "$\\frac{5}{2}$",
      "$3$",
      "$\\frac{7}{2}$",
      "$4$"
    ],
    "answer": "①",
    "solution": "두 교점을 $\\mathrm{P}(x_1, \\log_a x_1)$, $\\mathrm{Q}(x_2, \\log_a x_2)$ ($x_1 < x_2$)라 하자.\n선분 $\\mathrm{PQ}$가 원 $C$의 지름이므로 $\\mathrm{PQ}$의 중점이 원 $C$의 중심 $\\left(\\frac{5}{4}, 0\\right)$이다. 따라서\n$$\n\\begin{aligned}\n\\frac{x_1 + x_2}{2} &= \\frac{5}{4} \\implies x_1 + x_2 = \\frac{5}{2} \\\\\n\\frac{\\log_a x_1 + \\log_a x_2}{2} &= 0 \\implies \\log_a(x_1 x_2) = 0 \\implies x_1 x_2 = 1\n\\end{aligned}\n$$\n$x_1, x_2$는 이차방정식 $t^2 - \\frac{5}{2}t + 1 = 0$, 즉 $(2t - 1)(t - 2) = 0$의 두 근이므로 $x_1 = \\frac{1}{2}$, $x_2 = 2$이다.\n점 $\\mathrm{Q}(2, \\log_a 2)$가 원 $C$ 위의 점이므로 원의 방정식에 대입하면\n$$\\left(2 - \\frac{5}{4}\\right)^2 + (\\log_a 2)^2 = \\frac{25}{16} \\implies \\frac{9}{16} + (\\log_a 2)^2 = \\frac{25}{16} \\implies (\\log_a 2)^2 = 1$$\n$a > 1$, $x_2 = 2 > 1$이므로 $\\log_a 2 > 0$이고, 따라서 $\\log_a 2 = 1$에서 $a = 2$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수와 원의 두 교점이 원의 지름의 양 끝점일 때 밑을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "LOG_CIRCLE_DIAMETER",
      "domain": "[0, 3]",
      "elements": [
        "원 C: 중심 (5/4, 0), 반지름 5/4",
        "y = log_2 x 곡선",
        "지름 양 끝점 P(1/2, -1), Q(2, 1)",
        "중점 (5/4, 0) 표시"
      ],
      "reason": "지름의 중점이 x축 위 (5/4, 0)이므로 두 교점의 y좌표가 ±1로 부호 반대이고 x1*x2=1이 됨을 시각화한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름의 중점 조건을 x의 합과 로그의 합(=0, 즉 x의 곱=1)으로 번역해 이차방정식으로 교점을 찾아야 한다.",
    "primaryMethod": "지름 중점 (5/4, 0) 조건으로 x1+x2 = 5/2와 x1x2 = 1을 얻어 교점 (2, 1)을 구한 뒤 밑 a=2를 결정한다.",
    "decisiveStep": "y좌표 중점이 0이므로 log_a(x1*x2) = 0, 즉 x1*x2 = 1을 끌어내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "로그함수와 원의 교점"
    },
    "crossConceptKeys": [
      "CC_LOG_RULES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "원",
        "지름"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "원의방정식",
        "이차방정식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG-CIRCLE-TAN"
    ],
    "content": "$5$ 이상의 자연수 $n$에 대하여 원 $(x - n)^2 + (y - n)^2 = 2$ 위의 점 $\\mathrm{P}_n$에서 원 $x^2 + y^2 = 2$에 그은 접선의 접점을 $\\mathrm{A}$라 하자. $\\sin(\\angle \\mathrm{AP}_n\\mathrm{O})$의 최댓값과 최솟값의 곱을 $f(n)$이라 할 때, $f(6) + f(8) + f(10) + \\cdots + f(20) = \\frac{q}{p}$이다. $p + q$의 값은? (단, $\\mathrm{O}$는 원점이고, $p, q$는 서로소인 두 자연수이다.)",
    "choices": [
      "$109$",
      "$111$",
      "$112$",
      "$113$",
      "$115$"
    ],
    "answer": "④",
    "solution": "접점 $\\mathrm{A}$에 대하여 $\\overline{\\mathrm{OA}} \\perp \\overline{\\mathrm{AP}_n}$이고 $\\overline{\\mathrm{OA}} = \\sqrt{2}$이므로 직각삼각형 $\\mathrm{OAP}_n$에서\n$$\\sin(\\angle \\mathrm{AP}_n\\mathrm{O}) = \\frac{\\overline{\\mathrm{OA}}}{\\overline{\\mathrm{OP}_n}} = \\frac{\\sqrt{2}}{\\overline{\\mathrm{OP}_n}}$$\n점 $\\mathrm{P}_n$은 중심이 $\\mathrm{C}_n(n, n)$이고 반지름이 $\\sqrt{2}$인 원 위의 점이므로 $\\overline{\\mathrm{OC}_n} = \\sqrt{2}n$에서 $\\overline{\\mathrm{OP}_n}$의 최댓값과 최솟값은 각각 다음과 같다.\n$$\n\\begin{aligned}\n\\overline{\\mathrm{OP}_n}\\text{의 최댓값} &= \\sqrt{2}n + \\sqrt{2} = \\sqrt{2}(n + 1) \\\\\n\\overline{\\mathrm{OP}_n}\\text{의 최솟값} &= \\sqrt{2}n - \\sqrt{2} = \\sqrt{2}(n - 1)\n\\end{aligned}\n$$\n따라서 $\\sin(\\angle \\mathrm{AP}_n\\mathrm{O})$의 최댓값과 최솟값의 곱 $f(n)$은 다음과 같다.\n$$f(n) = \\frac{\\sqrt{2}}{\\sqrt{2}(n - 1)} \\times \\frac{\\sqrt{2}}{\\sqrt{2}(n + 1)} = \\frac{1}{(n - 1)(n + 1)} = \\frac{1}{2}\\left(\\frac{1}{n - 1} - \\frac{1}{n + 1}\\right)$$\n구하는 합을 망원급수로 계산하면 다음과 같다.\n$$\n\\begin{aligned}\nf(6) + f(8) + \\cdots + f(20) &= \\frac{1}{2}\\left\\{\\left(\\frac{1}{5} - \\frac{1}{7}\\right) + \\left(\\frac{1}{7} - \\frac{1}{9}\\right) + \\cdots + \\left(\\frac{1}{19} - \\frac{1}{21}\\right)\\right\\} \\\\\n&= \\frac{1}{2}\\left(\\frac{1}{5} - \\frac{1}{21}\\right) = \\frac{1}{2} \\times \\frac{16}{105} = \\frac{8}{105}\n\\end{aligned}\n$$\n따라서 $p = 105$, $q = 8$($105$와 $8$은 서로소)이므로 $p + q = 105 + 8 = 113$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "TWO_CIRCLES_TANGENT",
      "domain": "[-3, 9]",
      "elements": [
        "원 x^2+y^2=2 (중심 O)",
        "원 (x-n)^2+(y-n)^2=2 (중심 C_n)",
        "원 위 점 P_n과 접선 P_nA",
        "직각삼각형 OAP_n 직각표식"
      ],
      "reason": "원본에 그림이 포함된 문항으로 두 원의 위치 관계와 접선 각도 구조를 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TWO_CIRCLES_TANGENT",
      "domain": "[-3, 9]",
      "elements": [
        "원 O와 원 C_n",
        "직선 OC_n 위의 최단점과 최장점 표시",
        "직각삼각형 OAP_n (OA=sqrt(2), 직각표식)"
      ],
      "reason": "OP_n의 최대·최소가 중심거리 √2 n ± √2임을 직선 OC_n 위에서 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 접선 직각삼각형에서 삼각비의 최대·최소 곱을 구하고 부분분수 망원합까지 결합해야 하는 최고난도 문항이다.",
    "primaryMethod": "직각삼각형 OAP_n에서 sin(∠AP_n O) = √2/OP_n임을 이용해 OP_n의 최대·최소로 f(n)을 구하고 망원합을 계산한다.",
    "decisiveStep": "f(n) = 1/((n-1)(n+1))을 부분분수로 분해해 짝수 항 합을 소거하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "원의 접선과 삼각비"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "원",
        "접선",
        "자연수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "삼각비",
        "부분분수"
      ],
      "condition": [
        "서로소"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-060",
    "problemTypeKey": "PT_H22A_07_SEQUENCE_SUM",
    "templateKey": "TPL_H22A_07_SEQUENCE_SUM_126",
    "standardUnit": "수열의 합",
    "standardUnitOrder": 10,
    "subUnit": "수열의 합"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-EXP"
    ],
    "content": "서답형 1. (서술형) $a > 0$, $a \\ne 1$인 실수 $a$에 대하여 $\\left(\\sqrt[5]{a^4}\\right)^2 = \\sqrt[3]{a\\sqrt{a^k}}$일 때, 유리수 $k$에 대하여 $10k$의 값을 구하는 풀이 과정과 답을 서술하시오. [부분 점수 있음]",
    "choices": [],
    "answer": "$76$",
    "solution": "양변을 각각 유리수 지수를 써서 밑이 $a$인 거듭제곱으로 나타낸다.\n$$\n\\begin{aligned}\n\\text{(좌변)} &= \\left(a^{\\frac{4}{5}}\\right)^2 = a^{\\frac{8}{5}} \\\\\n\\text{(우변)} &= \\left(a \\cdot a^{\\frac{k}{2}}\\right)^{\\frac{1}{3}} = a^{\\frac{1}{3}\\left(1 + \\frac{k}{2}\\right)}\n\\end{aligned}\n$$\n$a > 0$, $a \\ne 1$이므로 지수가 같아야 한다.\n$$\n\\begin{aligned}\n\\frac{8}{5} &= \\frac{1}{3}\\left(1 + \\frac{k}{2}\\right) \\\\\n1 + \\frac{k}{2} &= \\frac{24}{5} \\\\\n\\frac{k}{2} &= \\frac{19}{5} \\\\\nk &= \\frac{38}{5}\n\\end{aligned}\n$$\n따라서 구하는 값은 $10k = 10 \\times \\frac{38}{5} = 76$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 등식에서 유리수 지수 미지수를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수 변환과 지수 비교 일차방정식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중첩 근호 내부의 지수 덧셈을 정확히 처리해 일차방정식을 풀어야 한다.",
    "primaryMethod": "좌변과 우변을 모두 밑 a의 유리수 지수로 고친 뒤 지수를 같다고 놓고 k를 구한다.",
    "decisiveStep": "8/5 = (1 + k/2)/3에서 k = 38/5를 구해 10k = 76을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "거듭제곱근과 유리수 지수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "지수법칙",
        "일차방정식"
      ],
      "condition": [
        "유리수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXP-GEOM-AREA"
    ],
    "content": "서답형 2. (서술형) 함수 $y = 4^{-x}$의 그래프 위의 점 $\\mathrm{A}$에 대하여 점 $\\mathrm{A}$에서 $x$축에 내린 수선의 발을 $\\mathrm{B}$라 하자. 선분 $\\mathrm{AB}$를 한 변으로 하고 $x$축 위의 점 $\\mathrm{C}$의 $x$좌표가 점 $\\mathrm{B}$의 $x$좌표보다 작도록 정사각형 $\\mathrm{ABCD}$를 그린다. 직선 $\\mathrm{CD}$와 함수 $y = 4^{-x}$의 그래프가 만나는 점을 $\\mathrm{E}$라 하고, 삼각형 $\\mathrm{EDA}$의 넓이를 $S_1$, 정사각형 $\\mathrm{ABCD}$의 넓이를 $S_2$라 하자. $4S_2 = 3S_1$일 때, 점 $\\mathrm{A}$의 $x$좌표는 $\\log_4(\\log_a 4)$이다. $a$의 값을 구하는 풀이 과정과 답을 서술하시오. [부분 점수 있음]",
    "choices": [],
    "answer": "$\\frac{11}{3}$",
    "solution": "점 $\\mathrm{A}$의 좌표를 $(t, 4^{-t})$이라 하고 정사각형 $\\mathrm{ABCD}$의 한 변의 길이를 $s = 4^{-t} > 0$이라 하자.\n그러면 각 점의 좌표는 다음과 같다.\n$$\\mathrm{B}(t, 0), \\quad \\mathrm{C}(t - s, 0), \\quad \\mathrm{D}(t - s, s)$$\n점 $\\mathrm{E}$는 직선 $\\mathrm{CD}$(즉, 직선 $x = t - s$)와 곡선 $y = 4^{-x}$의 교점이므로\n$$y_{\\mathrm{E}} = 4^{-(t-s)} = 4^{-t} \\cdot 4^s = s \\cdot 4^s$$\n따라서 정사각형 $\\mathrm{ABCD}$의 넓이 $S_2$와 삼각형 $\\mathrm{EDA}$의 넓이 $S_1$은 각각 다음과 같다.\n$$\n\\begin{aligned}\nS_2 &= s^2 \\\\\nS_1 &= \\frac{1}{2} \\times \\overline{\\mathrm{AD}} \\times \\overline{\\mathrm{ED}} = \\frac{1}{2} \\cdot s \\cdot (s \\cdot 4^s - s) = \\frac{1}{2}s^2(4^s - 1)\n\\end{aligned}\n$$\n조건 $4S_2 = 3S_1$에 대입하면 ($s > 0$)\n$$4s^2 = \\frac{3}{2}s^2(4^s - 1) \\implies 4^s - 1 = \\frac{8}{3} \\implies 4^s = \\frac{11}{3}$$\n따라서 $s = \\log_4 \\frac{11}{3}$이고, $4^{-t} = s$이므로 점 $\\mathrm{A}$의 $x$좌표 $t$는 다음과 같다.\n$$t = -\\log_4 s = \\log_4\\frac{1}{s} = \\log_4\\left(\\frac{1}{\\log_4 \\frac{11}{3}}\\right) = \\log_4\\left(\\log_{\\frac{11}{3}} 4\\right)$$\n그러므로 $a = \\frac{11}{3}$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "EXP_SQUARE_TRIANGLE",
      "domain": "[-2, 2]",
      "elements": [
        "y = 4^(-x) 감소 곡선",
        "점 A와 수선의 발 B",
        "정사각형 ABCD (C는 B 왼쪽)",
        "직선 CD와 곡선 교점 E",
        "삼각형 EDA"
      ],
      "reason": "원본에 그림이 포함된 문항으로 지수곡선 위의 정사각형 ABCD와 삼각형 EDA의 기하 배치를 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_SQUARE_TRIANGLE",
      "domain": "[-2, 2]",
      "elements": [
        "y = 4^(-x) 곡선",
        "A(t, s), B(t,0), C(t-s,0), D(t-s,s)",
        "E(t-s, s*4^s)",
        "높이 ED = s(4^s - 1) 및 밑변 AD = s 표시"
      ],
      "reason": "한 변의 길이 s = 4^(-t)로 각 점의 좌표를 설정하고 S1, S2의 비가 4^s - 1로 표현됨을 시각화한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변 길이 s=4^(-t) 치환으로 넓이 식을 간단히 세우고 마지막에 이중 로그 밑변환 역수를 정확히 처리해야 하는 최고난도 문항이다.",
    "primaryMethod": "s = 4^(-t)로 두고 S2 = s^2, S1 = 1/2 s^2(4^s - 1)을 구한 뒤 4S2 = 3S1에서 4^s = 11/3을 얻어 밑변환한다.",
    "decisiveStep": "t = -log_4(log_4(11/3)) = log_4(log_{11/3} 4)로 로그 밑변환 역수 공식을 적용하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "지수함수 그래프와 도형의 넓이"
    },
    "crossConceptKeys": [
      "CC_LOG_RULES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "정사각형",
        "삼각형",
        "넓이"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "좌표",
        "밑변환"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_FUNCTION_GRAPH_GEOMETRY_DERIVATION",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-AMGM"
    ],
    "content": "서답형 3. (서술형) 원점 $\\mathrm{O}$와 곡선 $y = \\frac{11}{x}$ ($x > 0$) 위의 점 $\\mathrm{P}$에 대하여 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 할 때, $\\sin\\theta + \\cos\\theta$의 최댓값을 구하는 풀이 과정과 답을 서술하시오. [부분 점수 있음]",
    "choices": [],
    "answer": "$\\sqrt{2}$",
    "solution": "점 $\\mathrm{P}(x, y)$는 곡선 $y = \\frac{11}{x}$ ($x > 0$) 위의 점이므로 $x > 0$, $y > 0$, 즉 동경 $\\mathrm{OP}$는 제$1$사분면 위에 있다.\n따라서 $0 < \\theta < \\frac{\\pi}{2}$이고 $\\sin\\theta > 0$, $\\cos\\theta > 0$이다.\n$(\\sin\\theta + \\cos\\theta)^2$을 전개하면 $\\sin^2\\theta + \\cos^2\\theta = 1$이므로\n$$(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta$$\n산술평균과 기하평균의 관계에 의하여\n$$1 = \\sin^2\\theta + \\cos^2\\theta \\ge 2\\sqrt{\\sin^2\\theta\\cos^2\\theta} = 2\\sin\\theta\\cos\\theta$$\n이므로 $2\\sin\\theta\\cos\\theta \\le 1$이고, 따라서\n$$(\\sin\\theta + \\cos\\theta)^2 \\le 1 + 1 = 2$$\n$\\sin\\theta + \\cos\\theta > 0$이므로 $\\sin\\theta + \\cos\\theta \\le \\sqrt{2}$이다.\n등호는 $\\sin\\theta = \\cos\\theta$일 때, 즉 $x = y = \\sqrt{11}$ ($\\theta = \\frac{\\pi}{4}$)일 때 성립한다.\n따라서 $\\sin\\theta + \\cos\\theta$의 최댓값은 $\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제1사분면 유리함수 위의 점에 대한 삼각함수 합의 최댓값 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_HYPERBOLA_MAX",
      "domain": "[0, 8]",
      "elements": [
        "곡선 y = 11/x (x > 0)",
        "점 P(sqrt(11), sqrt(11)) 및 동경 OP",
        "각 theta = pi/4 표시"
      ],
      "reason": "제1사분면 모든 각 θ ∈ (0, π/2)가 곡선 y=11/x와 만나며 θ=π/4에서 최대가 됨을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면 조건과 산술·기하 평균 등호 성립 점의 존재성까지 서술해야 한다.",
    "primaryMethod": "x>0, y>0에서 0<θ<π/2임을 확인한 뒤 (sinθ+cosθ)^2 = 1+2sinθcosθ <= 2에 산술·기하 평균을 적용한다.",
    "decisiveStep": "sin^2θ + cos^2θ = 1 >= 2sinθcosθ로부터 (sinθ+cosθ)^2 <= 2와 등호 조건 x=y=√11을 밝히는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각함수",
        "유리함수"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "산술기하평균",
        "삼각함수의상호관계"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
  }
];
