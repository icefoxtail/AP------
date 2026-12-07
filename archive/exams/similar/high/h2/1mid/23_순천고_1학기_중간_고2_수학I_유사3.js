/* 23_순천고_1학기_중간_고2_수학I_유사3 */
window.examTitle = "23_순천고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "23_순천고_1학기_중간_고2_수학I_유사3";
window.examMeta = {
  "stem": "23_순천고_1학기_중간_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/23_순천고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-25",
  "round": 2
};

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
    "conceptClusterKey": "H15-M1-01-RADICAL-CALC",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-CALC"
    ],
    "content": "$\\sqrt[4]{(-7)^4} + \\sqrt[3]{(-2)^3} \\times \\sqrt{\\sqrt[3]{15625}}$의 값은?",
    "choices": [
      "$-17$",
      "$-7$",
      "$-3$",
      "$3$",
      "$17$"
    ],
    "answer": "③",
    "solution": "짝수 제곱근과 홀수 제곱근의 성질에 의해 $$\\begin{aligned} \\sqrt[4]{(-7)^4} &= |-7| = 7 \\\\ \\sqrt[3]{(-2)^3} &= -2 \\\\ \\sqrt{\\sqrt[3]{15625}} &= \\sqrt[6]{5^6} = 5 \\end{aligned}$$ 이다. 따라서 구하는 값은 $$7 + (-2) \\times 5 = 7 - 10 = -3$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근의 기본 부호 규칙과 소인수분해만으로 바로 계산되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "짝수 제곱근 |-7|=7, 홀수 제곱근 -2, 거듭제곱근 성질 5를 각각 계산해 사칙연산한다.",
    "decisiveStep": "sqrt[4]((-7)^4) = 7과 sqrt(sqrt[3](5^6)) = 5를 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-001 (RPM_ONLY): 거듭제곱근의 부호와 중첩 제곱근을 계산하는 기초 문항"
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
    "hold": "RPM_ONLY (H2-M1-RPM-001: NO_ACTIVE_MAPPING)",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-001"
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
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-PROP"
    ],
    "content": "다음 중 함수 $y = 5^{x-1} + 2$에 대한 설명으로 옳은 것은?",
    "choices": [
      "그래프의 점근선은 직선 $y = 2$이다.",
      "정의역은 $\\{x \\mid x > 1\\}$이다.",
      "치역은 $\\{y \\mid y > 0\\}$이다.",
      "$x$의 값이 증가하면 $y$의 값은 감소한다.",
      "그래프는 함수 $y = 5^x$의 그래프를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $2$만큼 평행이동한 것이다."
    ],
    "answer": "①",
    "solution": "함수 $y = 5^{x-1} + 2$의 그래프는 함수 $y = 5^x$의 그래프를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $2$만큼 평행이동한 것이다.\n\n\n* 정의역은 실수 전체의 집합이고, $5^{x-1} > 0$이므로 치역은 ${y \\mid y > 2}$이다.\n* 밑이 $5 > 1$이므로 $x$의 값이 증가하면 $y$의 값도 증가한다.\n* 그래프의 점근선은 직선 $y = 2$이다. 따라서 옳은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 평행이동과 치역·단조성을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_순천고_1학기_중간_고2_수학I_유사3/q2-solution.plan.json"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 평행이동과 점근선·치역 개념을 묻는 기초 판별 문항이다.",
    "level": "하",
    "primaryMethod": "지수함수 y=5^(x-1)+2의 정의역, 치역, 점근선, 증감, 평행이동을 선지별로 판별한다.",
    "decisiveStep": "5^(x-1) > 0으로부터 치역 y > 2와 점근선 y = 2를 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-013 (DIRECT_BINDING_GAP): 지수함수 그래프의 기본 성질과 점근선을 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "점근선",
        "평행이동"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-013)",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "solutionImage": "assets/images/23_순천고_1학기_중간_고2_수학I_유사3/q2-solution.svg",
    "solutionImageAlt": "y=5^(x−1)+2의 그래프는 오른쪽으로 증가하고 y=2보다 항상 위에 있다. y=2는 수평 점근선이다.",
    "solutionImageSize": "medium"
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
    "conceptClusterKey": "H15-M1-04-LOGFUNC-VAL",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGFUNC-VAL"
    ],
    "content": "직선 $y = x$ 위의 점 $\\left(\\frac{1}{2}, \\frac{1}{2}\\right)$을 지나고 $x$축에 평행한 직선이 곡선 $y = \\log_{\\frac{1}{5}} x$와 만나는 점의 $x$좌표를 $a$라 할 때, 실수 $a$의 값은?",
    "choices": [
      "$\\frac{1}{5}$",
      "$\\frac{1}{\\sqrt{10}}$",
      "$\\frac{2}{5}$",
      "$\\frac{1}{\\sqrt{5}}$",
      "$\\frac{1}{2}$"
    ],
    "answer": "④",
    "solution": "점 $\\left(\\frac{1}{2}, \\frac{1}{2}\\right)$을 지나고 $x$축에 평행한 직선의 방정식은 $y = \\frac{1}{2}$이다. 이 직선과 곡선 $y = \\log_{\\frac{1}{5}} x$의 교점의 $x$좌표가 $a$이므로 $$\\log_{\\frac{1}{5}} a = \\frac{1}{2} \\implies a = \\left(\\frac{1}{5}\\right)^{\\frac{1}{2}} = \\frac{1}{\\sqrt{5}}$$ 이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 로그곡선의 교점 좌표를 대입해 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_순천고_1학기_중간_고2_수학I_유사3/q3-solution.plan.json"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=1/2을 로그함수에 대입해 지수로 변환하면 바로 답이 나오는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "수평선 y=1/2와 로그함수 y=log_(1/5) x의 교점 x좌표 a=(1/5)^(1/2)을 구한다.",
    "decisiveStep": "log_(1/5) a = 1/2로부터 a = 1/sqrt(5)를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 수평선과 로그함수 그래프의 교점 좌표를 구하는 기초 문항"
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
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "solutionImage": "assets/images/23_순천고_1학기_중간_고2_수학I_유사3/q3-solution.svg",
    "solutionImageAlt": "감소 로그곡선과 수평선 y=1/2가 만나는 점 E의 x좌표는 1/√5이다. 수평선을 정하는 보조 직선 y=x는 생략했다.",
    "solutionImageSize": "full"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-DOMAIN",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-DOMAIN"
    ],
    "content": "함수 $f(x) = \\log_2 x^2$ ($x \\neq 0$)일 때, 다음 중 항상 옳은 것은?",
    "choices": [
      "$f(1) = 1$",
      "$f(\\sqrt{x}) = \\log_2 x$ (단, $x > 0$)",
      "$f(x) = 2\\log_2 x$",
      "$f(xy) = f(x)f(y)$",
      "$f(-x) = -f(x)$"
    ],
    "answer": "②",
    "solution": "각 선지를 로그의 성질과 정의역 조건에 따라 확인한다. ① $f(1) = \\log_2 1^2 = 0$이다. (거짓) ② $x > 0$일 때 $(\\sqrt{x})^2 = x$이므로 $f(\\sqrt{x}) = \\log_2 (\\sqrt{x})^2 = \\log_2 x$이다. (참) ③ $x < 0$일 때 $\\log_2 x$가 정의되지 않으므로 $f(x) = 2\\log_2 |x|$이다. (거짓) ④ $f(xy) = \\log_2 (xy)^2 = \\log_2 x^2 + \\log_2 y^2 = f(x) + f(y)$이다. (거짓) ⑤ $f(-x) = \\log_2 (-x)^2 = \\log_2 x^2 = f(x)$이다. (거짓) 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(x) = 2 log_2 |x|와 2 log_2 x의 정의역 차이를 정확히 구별해야 하는 개념 문항이다.",
    "level": "하",
    "primaryMethod": "f(x)=log_2(x^2)의 진수 조건 x!=0과 로그 성질을 대조해 항상 성립하는 등식을 고른다.",
    "decisiveStep": "x>0에서 (sqrt(x))^2 = x이므로 f(sqrt(x)) = log_2 x가 참이고, f(x)=2log_2 x는 음수에서 거짓임을 가르는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-008 (DIRECT_ACTIVE): 진수의 제곱이 포함된 로그함수의 정의역과 연산 성질을 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "진수조건",
        "로그"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_DEFINITION_CONDITION",
    "templateKey": "TPL_LOG_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-008"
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
    "conceptClusterKey": "H15-M1-05-GENERAL-ANGLE",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-GENERAL-ANGLE"
    ],
    "content": "크기가 $-600^\\circ$인 각은 제몇 사분면의 각인가?",
    "choices": [
      "제$1$사분면의 각",
      "제$2$사분면의 각",
      "제$3$사분면의 각",
      "제$4$사분면의 각",
      "$좌표축 위의 각$"
    ],
    "answer": "②",
    "solution": "일반각의 표현을 이용하면 $$-600^\\circ = 360^\\circ \\times (-2) + 120^\\circ$$ 이다. $90^\\circ < 120^\\circ < 180^\\circ$이므로 $-600^\\circ$는 제$2$사분면의 각이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "360도의 배수를 더해 0도 이상 360도 미만의 동경 각을 찾으면 바로 해결된다.",
    "level": "하",
    "primaryMethod": "-600도를 360도×(-2) + 120도로 나타내어 동경의 사분면을 판정한다.",
    "decisiveStep": "0 <= alpha < 360 범위의 각 120도가 제2사분면에 있음을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-029 (DIRECT_ACTIVE): 음의 각도를 일반각 360n+alpha 꼴로 고쳐 사분면을 판정하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "일반각"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "일반각",
        "사분면"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_GENERAL_ANGLE_DIRECTION",
    "templateKey": "TPL_GENERAL_ANGLE_SAME_QUADRANT",
    "rpmPrimaryRecordId": "H2-M1-RPM-029"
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
    "conceptClusterKey": "H15-M1-05-RADIAN-DEG",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RADIAN-DEG"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$\\frac{7}{5}\\pi = 240^\\circ$",
      "$-15^\\circ = -\\frac{\\pi}{12}$",
      "$\\frac{4}{9}\\pi = 80^\\circ$",
      "$\\frac{45^\\circ}{\\pi} = \\frac{1}{4}$",
      "$-300^\\circ = -\\frac{5}{3}\\pi$"
    ],
    "answer": "①",
    "solution": "$\\pi = 180^\\circ$를 이용해 각 선지를 확인한다. ① $\\frac{7}{5}\\pi = \\frac{7}{5} \\times 180^\\circ = 252^\\circ \\neq 240^\\circ$ (거짓) ② $-15^\\circ = -15 \\times \\frac{\\pi}{180} = -\\frac{\\pi}{12}$ (참) ③ $\\frac{4}{9}\\pi = \\frac{4}{9} \\times 180^\\circ = 80^\\circ$ (참) ④ $\\frac{45^\\circ}{\\pi} = \\frac{\\frac{\\pi}{4}}{\\pi} = \\frac{1}{4}$ (참) ⑤ $-300^\\circ = -300 \\times \\frac{\\pi}{180} = -\\frac{5}{3}\\pi$ (참) 따라서 옳지 않은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법과 육십분법의 기본 환산을 5개 보기에 적용하는 기초 계산 문항이다.",
    "level": "하",
    "primaryMethod": "pi 라디안 = 180도 환산식을 5개 선지에 각각 적용해 옳지 않은 등식을 찾는다.",
    "decisiveStep": "(7/5)pi = 252도임을 계산해 240도와 다름을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-030 (DIRECT_ACTIVE): 호도법과 육십분법 사이의 환산이 옳은지 판별하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "각"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "호도법"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_RADIAN_DEGREE_QUADRANT_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-030"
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-NTH-ROOT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NTH-ROOT"
    ],
    "content": "다음 중 옳은 것은?",
    "choices": [
      "$a < 0$일 때, $(\\sqrt[4]{-a})^4 = a$이다.",
      "$\\sqrt{6561}$의 네제곱근 중 실수인 것은 $\\pm 3$이다.",
      "$(-3)^2$의 제곱근은 $3$이다.",
      "$n$이 홀수이고 $a < 0$일 때, $x^n = a$를 만족시키는 실수 $x$의 값은 $n$개이다.",
      "$n$이 짝수일 때, $-5$의 $n$제곱근 중 실수인 것은 $\\sqrt[n]{-5}$이다."
    ],
    "answer": "②",
    "solution": "① $a < 0$이므로 $-a > 0$이고 $(\\sqrt[4]{-a})^4 = -a$이다. (거짓) ② $\\sqrt{6561} = 81$이고, $81$의 네제곱근 중 실수인 것은 방정식 $x^4 = 81$의 실근이므로 $\\pm 3$이다. (참) ③ $(-3)^2 = 9$의 제곱근은 $\\pm 3$이다. (거짓) ④ $n$이 홀수이고 $a < 0$일 때, $x^n = a$의 실근은 $1$개이다. (거짓) ⑤ $n$이 짝수일 때 음수 $-5$의 $n$제곱근 중 실수인 것은 존재하지 않는다. (거짓) 따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sqrt(6561) = 81로 먼저 계산한 뒤 네제곱근을 구하는 함정과 부호 조건을 구별해야 한다.",
    "level": "중",
    "primaryMethod": "거듭제곱근의 정의와 실수인 n제곱근의 개수·부호를 5개 선지에 적용해 참인 문장을 고른다.",
    "decisiveStep": "sqrt(6561) = 81의 네제곱근 중 실수가 +-3임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-002 (DIRECT_ACTIVE): n제곱근의 정의와 실수 조건에 관한 함정 선지를 가려내는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "거듭제곱근",
        "실근"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
    "rpmPrimaryRecordId": "H2-M1-RPM-002"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-SIGN",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-SIGN"
    ],
    "content": "$1$보다 큰 자연수 $n$과 음의 정수 $a$에 대하여 <보기> 중 옳은 것의 개수는?\n\n\n<보기> ㄱ. $\\sqrt[n]{(-a)^{2n}} = a^2$ ㄴ. $\\sqrt[n]{(-a)^n} = -a$ ㄷ. $\\sqrt[2n]{(-a)^{2n}} = -a$ ㄹ. ${\\sqrt[n]{(-a)^2}}^n = a^2$ ㅁ. $(\\sqrt[n]{-a})^n = a$ (단, $n$은 홀수)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$a$가 음의 정수이므로 $-a > 0$이다. ㄱ. $-a > 0$이므로 $\\sqrt[n]{(-a)^{2n}} = (-a)^2 = a^2$이다. (참) ㄴ. $-a > 0$이므로 $n$의 홀짝에 관계없이 $\\sqrt[n]{(-a)^n} = -a$이다. (참) ㄷ. $2n$은 짝수이고 $-a > 0$이므로 $\\sqrt[2n]{(-a)^{2n}} = |-a| = -a$이다. (참) ㄹ. $(-a)^2 = a^2 > 0$이므로 ${\\sqrt[n]{(-a)^2}}^n = a^2$이다. (참) ㅁ. $(\\sqrt[n]{-a})^n = -a \\neq a$이다. (거짓) 따라서 옳은 것은 ㄱ, ㄴ, ㄷ, ㄹ의 $4$개이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a<0일 때 -a>0임을 혼동하지 않고 5개 식의 부호와 짝수·홀수 지수를 모두 검증해야 한다.",
    "level": "중",
    "primaryMethod": "a<0이므로 -a>0임을 기준으로 5개 거듭제곱근 항등식의 부호를 각각 판정한다.",
    "decisiveStep": "-a > 0인 양수 조건에서 ㄴ, ㄷ이 모두 -a가 되고 ㅁ만 거짓임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-002 (DIRECT_ACTIVE): 음수 a에 대한 -a의 거듭제곱근 부호 판별 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "정수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "거듭제곱근",
        "부호"
      ],
      "condition": [
        "음수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
    "rpmPrimaryRecordId": "H2-M1-RPM-002"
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
    "conceptClusterKey": "H15-M1-01-EXP-ALGEBRA",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-ALGEBRA"
    ],
    "content": "$x = \\frac{1}{2}\\left(3^{\\frac{1}{8}} + 3^{-\\frac{1}{8}}\\right)$일 때, $\\left(x + \\sqrt{x^2 - 1}\\right)^8$의 값은?",
    "choices": [
      "$\\frac{1}{9}$",
      "$\\frac{1}{3}$",
      "$3$",
      "$9$",
      "$27$"
    ],
    "answer": "③",
    "solution": "먼저 $x^2 - 1$을 계산하면 $$\\begin{aligned} x^2 - 1 &= \\frac{1}{4}\\left(3^{\\frac{1}{8}} + 3^{-\\frac{1}{8}}\\right)^2 - 1 \\\\ &= \\frac{1}{4}\\left(3^{\\frac{1}{4}} + 2 + 3^{-\\frac{1}{4}} - 4\\right) \\\\ &= \\frac{1}{4}\\left(3^{\\frac{1}{4}} - 2 + 3^{-\\frac{1}{4}}\\right) \\\\ &= \\left\\{\\frac{1}{2}\\left(3^{\\frac{1}{8}} - 3^{-\\frac{1}{8}}\\right)\\right\\}^2 \\end{aligned}$$ 이다. $3^{\\frac{1}{8}} > 1 > 3^{-\\frac{1}{8}}$이므로 $\\frac{1}{2}\\left(3^{\\frac{1}{8}} - 3^{-\\frac{1}{8}}\\right) > 0$이고 $$\\sqrt{x^2 - 1} = \\frac{1}{2}\\left(3^{\\frac{1}{8}} - 3^{-\\frac{1}{8}}\\right)$$ 이다. 따라서 $$x + \\sqrt{x^2 - 1} = 3^{\\frac{1}{8}}$$ 이므로 $$\\left(x + \\sqrt{x^2 - 1}\\right)^8 = \\left(3^{\\frac{1}{8}}\\right)^8 = 3$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^2 - 1이 완전제곱식이 됨을 유도하고 양의 제곱근 부호를 판정해야 하는 변형 문항이다.",
    "level": "중",
    "primaryMethod": "x^2-1을 완전제곱식 (1/2(3^(1/8)-3^(-1/8)))^2으로 정리해 x+sqrt(x^2-1)=3^(1/8)을 얻는다.",
    "decisiveStep": "3^(1/8) > 3^(-1/8) 부호 확인 후 x + sqrt(x^2-1) = 3^(1/8)의 8제곱을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-003 (RPM_ONLY): 대칭 유리수 지수식으로 주어진 x에서 x+sqrt(x^2-1)의 거듭제곱을 구하는 문항"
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
    "hold": "RPM_ONLY (H2-M1-RPM-003: NO_ACTIVE_MAPPING)",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
    "rpmPrimaryRecordId": "H2-M1-RPM-003"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-GRAPH-TRANS"
    ],
    "content": "다음 <보기>의 함수의 그래프 중에서 함수 $y = \\log_{\\sqrt{5}} x$의 그래프를 평행이동 또는 대칭이동하여 겹쳐지는 것만을 있는 대로 고른 것은?\n\n\n<보기> ㄱ. $y = \\log_{\\sqrt{5}}(3 - 4x)$ ㄴ. $y = \\left(\\frac{\\sqrt{5}}{5}\\right)^x$ ㄷ. $y = 5^{\\frac{x}{2} - 1} + 2$ ㄹ. $y = 2\\log_{\\sqrt{5}}(x - 3)$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "함수 $y = \\log_{\\sqrt{5}} x$의 역함수는 $y = (\\sqrt{5})^x$이므로, 밑이 $\\sqrt{5}$ 또는 $(\\sqrt{5})^{-1}$인 로그함수·지수함수가 평행이동 또는 대칭이동으로 겹쳐진다. ㄱ. $y = \\log_{\\sqrt{5}}\\left\\{-4\\left(x - \\frac{3}{4}\\right)\\right\\} = \\log_{\\sqrt{5}}\\left\\{-\\left(x - \\frac{3}{4}\\right)\\right\\} + \\log_{\\sqrt{5}} 4$이므로 $y$축 대칭이동 후 $x$축으로 $\\frac{3}{4}$, $y$축으로 $\\log_{\\sqrt{5}} 4$만큼 평행이동하면 겹쳐진다. (참) ㄴ. $y = \\left(\\frac{1}{\\sqrt{5}}\\right)^x = (\\sqrt{5})^{-x}$이므로 직선 $y = x$ 대칭이동 후 $y$축 대칭이동하면 겹쳐진다. (참) ㄷ. $y = 5^{\\frac{x}{2} - 1} + 2 = (\\sqrt{5})^{x - 2} + 2$이므로 직선 $y = x$ 대칭이동 후 $x$축으로 $2$, $y$축으로 $2$만큼 평행이동하면 겹쳐진다. (참) ㄹ. $y = 2\\log_{\\sqrt{5}}(x - 3) = \\log_{\\sqrt[4]{5}}(x - 3)$이므로 밑이 달라 겹쳐지지 않는다. (거짓) 따라서 옳은 것은 ㄱ, ㄴ, ㄷ이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 안의 상수배와 로그 앞의 실수배의 기하학적 차이 및 역함수 대칭을 모두 점검해야 한다.",
    "level": "중",
    "primaryMethod": "y=log_sqrt(5) x와 그 역함수 y=(sqrt(5))^x의 밑을 기준으로 평행·대칭이동 가능 여부를 판별한다.",
    "decisiveStep": "진수의 x계수 4는 y축 평행이동으로 흡수되지만, 로그 앞의 계수 2는 밑을 바꾸어 겹쳐지지 않음을 가르는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-022 (DIRECT_BINDING_GAP): 로그함수의 평행이동·대칭이동 및 역함수로 겹쳐지는 함수를 판별하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-03"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "item4slot": {
      "given": [
        "로그함수",
        "지수함수"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "평행이동",
        "역함수"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-022)",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION_REFLECTION"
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
    "conceptClusterKey": "H15-M1-04-LOG-MAXMIN",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-MAXMIN"
    ],
    "content": "함수 $y = 10 \\cdot x^{4 - \\log x}$ ($x > 0$)은 $x = a$일 때 최댓값 $b$를 갖는다. 이때 $\\frac{b}{a}$의 값은?",
    "choices": [
      "$\\frac{1}{1000}$",
      "$1$",
      "$10$",
      "$100$",
      "$1000$"
    ],
    "answer": "⑤",
    "solution": "$x > 0$, $y > 0$이므로 양변에 상용로그를 취하면 $$\\begin{aligned} \\log y &= \\log 10 + (4 - \\log x)\\log x \\\\ &= -(\\log x)^2 + 4\\log x + 1 \\\\ &= -(\\log x - 2)^2 + 5 \\end{aligned}$$ 이다. 따라서 $\\log x = 2$, 즉 $x = 10^2 = 100$일 때 $\\log y$의 최댓값이 $5$이므로 $y$의 최댓값은 $b = 10^5$이다. 그러므로 $a = 10^2$, $b = 10^5$에서 $$\\frac{b}{a} = \\frac{10^5}{10^2} = 10^3 = 1000$$ 이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수에 로그가 포함된 식에 양변 로그를 취해 이차함수의 최댓값으로 변환해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "양변에 상용로그를 취해 log y = -(log x - 2)^2 + 5의 꼭짓점에서 a=10^2, b=10^5을 구한다.",
    "decisiveStep": "log x = 2에서 최댓값 log y = 5를 얻어 b/a = 10^5 / 10^2 = 1000을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-027 (FAMILY_ACTIVE): 밑과 지수에 모두 변수가 있는 함수의 최대·최소를 상용로그로 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "상용로그"
      ],
      "goal": [
        "최댓값",
        "식의값"
      ],
      "method": [
        "로그",
        "완전제곱식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_QUADRATIC",
    "rpmPrimaryRecordId": "H2-M1-RPM-027"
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
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-TRANS-AREA"
    ],
    "content": "두 곡선 $y = \\log_2 8(x + 2)$, $y = \\log_2(x - 1) - 1$과 두 직선 $4x + 3y = 6$, $4x + 3y = 30$으로 둘러싸인 부분의 넓이는?",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "④",
    "solution": "두 곡선의 식을 정리하면 $$y = \\log_2(x + 2) + 3, \\qquad y = \\log_2(x - 1) - 1$$ 이므로, 곡선 $y = \\log_2(x + 2) + 3$을 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-4$만큼 평행이동하면 곡선 $y = \\log_2(x - 1) - 1$과 일치한다. 한편 두 직선 $4x + 3y = 6$, $4x + 3y = 30$의 기울기는 $-\\frac{4}{3}$로, 평행이동 방향 벡터 $(3, -4)$의 기울기와 같다. 따라서 곡선 위의 대응되는 두 점을 잇는 선분은 두 직선과 평행하고 그 길이는 $\\sqrt{3^2 + (-4)^2} = 5$이다. 두 평행선 $4x + 3y - 6 = 0$, $4x + 3y - 30 = 0$ 사이의 거리는 $$h = \\frac{|30 - 6|}{\\sqrt{4^2 + 3^2}} = \\frac{24}{5}$$ 이므로 둘러싸인 부분의 넓이는 밑변의 길이가 $5$, 높이가 $\\frac{24}{5}$인 평행사변형의 넓이와 같아 $$5 \\times \\frac{24}{5} = 24$$ 이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 두 로그곡선과 두 평행 직선으로 둘러싸인 넓이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_순천고_1학기_중간_고2_수학I_유사3/q12-solution.plan.json"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 방향과 직선의 기울기가 일치함을 포착해 곡선 넓이를 평행사변형 넓이로 변환해야 한다.",
    "level": "상",
    "primaryMethod": "두 로그곡선의 평행이동 벡터 (3, -4)가 직선 4x+3y=k의 방향과 일치함을 이용해 평행사변형 넓이로 환산한다.",
    "decisiveStep": "평행이동 선분 길이 5와 두 직선 사이의 거리 24/5를 곱해 넓이 24를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-022 (DIRECT_BINDING_GAP): 평행이동으로 겹쳐지는 두 로그곡선과 평행선으로 둘러싸인 넓이를 구하는 문항"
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
        "넓이"
      ],
      "method": [
        "평행이동",
        "점과직선사이의거리"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-022)",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "solutionImage": "assets/images/23_순천고_1학기_중간_고2_수학I_유사3/q12-solution.svg",
    "solutionImageAlt": "두 로그곡선의 대응점 P와 Q는 (3, −4)만큼 떨어져 있다. 선분 PQ는 직선 4x+3y=6 및 4x+3y=30과 평행이다.",
    "solutionImageSize": "full"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXPINEQ-VARBASE",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPINEQ-VARBASE"
    ],
    "content": "부등식 $x^{3x - 2} > x^{x + 2}$을 만족시키는 $x$의 값의 범위는? (단, $x > 0$)",
    "choices": [
      "$x > 2$",
      "$0 < x < 1$ 또는 $x > 2$",
      "$0 < x < 1$",
      "$1 < x < 2$",
      "$x > 1$"
    ],
    "answer": "②",
    "solution": "밑 $x$의 범위를 $0 < x < 1$, $x = 1$, $x > 1$로 나누어 푼다. (i) $0 < x < 1$일 때: 지수의 부등호 방향이 반대로 바뀌므로 $$3x - 2 < x + 2 \\implies 2x < 4 \\implies x < 2$$ 이고 $0 < x < 1$과의 공통범위는 $0 < x < 1$이다. (ii) $x = 1$일 때: $1^1 > 1^3$ 즉 $1 > 1$이므로 성립하지 않는다. (iii) $x > 1$일 때: 지수의 부등호 방향이 유지되므로 $$3x - 2 > x + 2 \\implies 2x > 4 \\implies x > 2$$ 이고 $x > 1$과의 공통범위는 $x > 2$이다. (i)~(iii)에서 구하는 $x$의 값의 범위는 $0 < x < 1$ 또는 $x > 2$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 x가 1보다 큰 경우와 0과 1 사이인 경우, x=1인 경우를 나누어 풀어야 하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "밑 x의 범위를 0<x<1, x=1, x>1의 세 구간으로 나누어 지수부등식을 푼다.",
    "decisiveStep": "0<x<1에서 부등호가 뒤집혀 0<x<1 전체가 해가 되고 x>1에서 x>2가 됨을 합치는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-017 (FAMILY_ACTIVE): 밑에 미지수 x가 포함된 지수부등식을 범위 분류로 푸는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수부등식"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "분류",
        "지수부등식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-017"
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
    "conceptClusterKey": "H15-M1-05-IDENTITY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-IDENTITY"
    ],
    "content": "$16\\cos^2\\theta + \\frac{1}{\\cos^2\\theta} = 8$일 때, $3\\left\\{\\left(\\sin\\theta - \\frac{1}{\\sin\\theta}\\right)^2 + \\left(\\cos\\theta - \\frac{1}{\\cos\\theta}\\right)^2\\right\\}$의 값은?",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "③",
    "solution": "주어진 등식을 완전제곱식으로 정리하면 $$16\\cos^2\\theta - 8 + \\frac{1}{\\cos^2\\theta} = 0 \\implies \\left(4\\cos\\theta - \\frac{1}{\\cos\\theta}\\right)^2 = 0$$ 이므로 $4\\cos\\theta = \\frac{1}{\\cos\\theta}$, 즉 $\\cos^2\\theta = \\frac{1}{4}$이다. 또 $\\sin^2\\theta = 1 - \\cos^2\\theta = \\frac{3}{4}$이다. 이제 구하는 식을 전개하여 대입하면 $$\\begin{aligned} 3\\left\\{\\left(\\sin\\theta - \\frac{1}{\\sin\\theta}\\right)^2 + \\left(\\cos\\theta - \\frac{1}{\\cos\\theta}\\right)^2\\right\\} &= 3\\left(\\sin^2\\theta + \\cos^2\\theta - 4 + \\frac{1}{\\sin^2\\theta} + \\frac{1}{\\cos^2\\theta}\\right) \\\\ &= 3\\left(1 - 4 + \\frac{4}{3} + 4\\right) \\\\ &= 3 \\times \\frac{7}{3} = 7 \\end{aligned}$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식으로 cos^2 값을 먼저 확정한 뒤 전개식에 sin^2+cos^2=1을 대입해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "16cos^2 theta + 1/cos^2 theta = 8을 완전제곱식으로 묶어 cos^2 theta=1/4, sin^2 theta=3/4을 구해 대입한다.",
    "decisiveStep": "(4cos theta - 1/cos theta)^2 = 0에서 cos^2 theta = 1/4을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-034 (FAMILY_ACTIVE): 산술·기하 등호 조건(완전제곱식)과 삼각함수 상호관계를 결합한 문항"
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
        "완전제곱식",
        "삼각함수의상호관계"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
    "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
    "rpmPrimaryRecordId": "H2-M1-RPM-034"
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
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-ABS-QUAD-COUNT",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-ABS-QUAD-COUNT"
    ],
    "content": "$\\log_3(-|x|^2 + a|x| + 4)$의 값이 자연수가 되도록 하는 실수 $x$의 개수가 $6$일 때, 모든 자연수 $a$의 값의 합은?",
    "choices": [
      "$35$",
      "$39$",
      "$40$",
      "$44$",
      "$45$"
    ],
    "answer": "①",
    "solution": "$t = |x|$ ($t \\ge 0$)라 두고, $f(t) = -t^2 + at + 4 = -\\left(t - \\frac{a}{2}\\right)^2 + \\frac{a^2}{4} + 4$라 하자. $t = 0$이면 $x = 0$으로 $1$개, $t > 0$이면 $x = \\pm t$로 $2$개의 실수 $x$가 대응된다. $\\log_3 f(t) = k$ ($k$는 자연수)가 되려면 $f(t) = 3^k$ ($k = 1, 2, 3, \\dots$), 즉 $f(t) \\in \\{3, 9, 27, \\dots\\}$이어야 한다. $a > 0$이므로 $y = f(t)$ ($t \\ge 0$)의 그래프는 $t = 0$에서 $f(0) = 4$이고, 꼭짓점 $t = \\frac{a}{2} > 0$에서 최댓값 $M = \\frac{a^2}{4} + 4$를 갖는다.\n\n\n* $f(t) = 3$ ($< 4$): $t > 0$에서 항상 $1$개의 해를 가지므로 실수 $x$는 $2$개이다.\n* 따라서 전체 실수 $x$의 개수가 $6$개가 되려면 $f(t) = 9$에서 실수 $x$가 $4$개(즉 $t > 0$에서 서로 다른 두 해), $f(t) = 27$에서는 해가 없어야 한다. 그러므로 $$9 < \\frac{a^2}{4} + 4 < 27 \\implies 5 < \\frac{a^2}{4} < 23 \\implies 20 < a^2 < 92$$ 이다. 이를 만족시키는 자연수 $a$는 $5, 6, 7, 8, 9$이므로 그 합은 $$5 + 6 + 7 + 8 + 9 = 35$$ 이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "t=0과 t>0에 대응하는 x의 개수 차이(1개 대 2개)와 y=3^k 수평선들과의 교점 개수를 정밀하게 따져야 한다.",
    "level": "상",
    "primaryMethod": "t=|x|>=0으로 치환한 이차함수 f(t)=-t^2+at+4와 수평선 y=3^k의 교점 개수를 분석해 M의 범위를 9<M<27로 제한한다.",
    "decisiveStep": "f(0)=4이므로 y=3에서 x 2개, y=9에서 x 4개가 나오도록 9 < a^2/4 + 4 < 27을 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-023 (DIRECT_ACTIVE): 절댓값 이차식의 로그 값이 자연수가 되는 실수해 개수 조건으로 매개변수 합을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "자연수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "치환",
        "교점",
        "최댓값"
      ],
      "condition": [
        "실근"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_ABSOLUTE_PIECEWISE",
    "rpmPrimaryRecordId": "H2-M1-RPM-023"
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
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-MODEL",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-MODEL"
    ],
    "content": "액체의 끓는 온도 $T$ ($^\\circ\\mathrm{C}$)와 증기압력 $P$ ($\\mathrm{mmHg}$) 사이에 $\\log P = a + \\frac{b}{c+T}$ ($a, b, c$는 상수이고 $T > -c$)인 관계가 성립한다. 다음 표는 어떤 액체의 끓는 온도에 대한 증기압력을 나타낸 것이다.\n\n<table style='width:100%;border-collapse:collapse;text-align:center;margin:8px 0;'><tr><th style='border:1px solid #000;padding:3px;'>끓는 온도($^\\circ\\mathrm C$)</th><th style='border:1px solid #000;padding:3px;'>$0$</th><th style='border:1px solid #000;padding:3px;'>$5$</th><th style='border:1px solid #000;padding:3px;'>$10$</th></tr><tr><td style='border:1px solid #000;padding:3px;'>증기압력($\\mathrm{mmHg}$)</td><td style='border:1px solid #000;padding:3px;'>$4.4$</td><td style='border:1px solid #000;padding:3px;'>$6.2$</td><td style='border:1px solid #000;padding:3px;'>$8.4$</td></tr></table>\n\n이 표를 이용할 때, <보기>에서 옳은 것의 개수는? (단, $\\log 2 = 0.301$로 계산한다.)\n\n\n<보기> ㄱ. $0.602 < a + \\frac{b}{c} < 0.699$ ㄴ. $b > 0$ ㄷ. $c < 0$ ㄹ. $P > 10^a$",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "ㄱ. $T = 0$일 때 $P = 4.4$이므로 $a + \\frac{b}{c} = \\log 4.4$이다. $4 < 4.4 < 5$이므로 $\\log 4 < \\log 4.4 < \\log 5$, 즉 $$2\\log 2 < a + \\frac{b}{c} < 1 - \\log 2 \\implies 0.602 < a + \\frac{b}{c} < 0.699$$ 이다. (참) ㄴ, ㄷ. $T = 0, 5, 10$에서의 $\\log P$의 증가량을 비교하면 $$\\begin{aligned} \\log 6.2 - \\log 4.4 &= \\log \\frac{6.2}{4.4} = \\log \\frac{31}{22} \\quad (\\approx \\log 1.409) \\\\ \\log 8.4 - \\log 6.2 &= \\log \\frac{8.4}{6.2} = \\log \\frac{42}{31} \\quad (\\approx \\log 1.355) \\end{aligned}$$ 이므로 $T$가 증가할수록 $\\log P$는 증가하지만 증가 폭은 감소한다. 한편 $\\left(a + \\frac{b}{c+5}\\right) - \\left(a + \\frac{b}{c}\\right) = \\frac{-5b}{c(c+5)} > 0$이고, $\\left(a + \\frac{b}{c+10}\\right) - \\left(a + \\frac{b}{c+5}\\right) = \\frac{-5b}{(c+5)(c+10)} > 0$이다. $T \\ge 0 > -c$에서 $c > 0$, $c+5 > 0$, $c+10 > 0$이므로 $-5b > 0$, 즉 $b < 0$이다. (또는 두 증가량의 비 $\\frac{c}{c+10} < 1$로부터 $c > 0$을 확인할 수 있다.) 따라서 ㄴ($b > 0$)과 ㄷ($c < 0$)은 모두 거짓이다. ㄹ. $b < 0$이고 $c + T > 0$이므로 $\\frac{b}{c+T} < 0$이다. 따라서 $\\log P = a + \\frac{b}{c+T} < a$이므로 $P < 10^a$이다. (거짓) 그러므로 옳은 것은 ㄱ의 $1$개이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수함수 형태의 로그 관계식에서 차분값의 부호와 크기 비교로 상수 b, c의 부호를 추론해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "표의 세 데이터로 log P의 증가율 감소를 파악해 b<0, c>0을 유도하고 ㄱ~ㄹ의 참거짓을 판별한다.",
    "decisiveStep": "log(6.2/4.4) > log(8.4/6.2)로부터 T가 커질수록 증가폭이 줄어 b < 0, c > 0임을 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-011 (RPM_ONLY): 실생활 로그 모델 표에서 상수의 부호와 값의 범위를 추론하는 문항"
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
    "hold": "RPM_ONLY (H2-M1-RPM-011: NO_ACTIVE_MAPPING)"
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
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "로그",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-02-HALF-LIFE"
    ],
    "content": "어떤 양이 처음 값의 절반이 되는 데에 걸리는 시간을 반감기라 한다. 방사성 동위원소 ${}^{14}\\mathrm{C}$의 반감기는 $5400$년이다. 어느 지층에서 발굴된 나무 조각의 ${}^{14}\\mathrm{C}$의 양을 재어보니 남아 있는 양이 원래 양의 $15\\%$이었을 때, 이 지층은 몇 년 전의 지층인가? (단, $\\log 2 = 0.3$, $\\log 3 = 0.48$로 계산한다.)",
    "choices": [
      "$14400\\text{년}$",
      "$14580\\text{년}$",
      "$14760\\text{년}$",
      "$14940\\text{년}$",
      "$15120\\text{년}$"
    ],
    "answer": "③",
    "solution": "처음 양을 $A$, 구하는 시간을 $t$년이라 하면 반감기가 $5400$년이므로 $$A\\left(\\frac{1}{2}\\right)^{\\frac{t}{5400}} = 0.15A \\implies \\left(\\frac{1}{2}\\right)^{\\frac{t}{5400}} = \\frac{3}{20}$$ 이다. 양변에 상용로그를 취하면 $$\\begin{aligned} -\\frac{t}{5400}\\log 2 &= \\log 3 - \\log 20 \\\\ &= \\log 3 - (\\log 2 + 1) \\\\ &= 0.48 - 0.3 - 1 = -0.82 \\end{aligned}$$ 이므로 $$\\frac{t}{5400} \\times 0.3 = 0.82 \\implies t = \\frac{0.82}{0.3} \\times 5400 = 0.82 \\times 18000 = 14760$$ 이다. 따라서 $14760$년 전의 지층이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반감기 지수 식을 세우고 상용로그를 취해 log(3/20)을 분해 계산하는 표준 문장제이다.",
    "level": "중",
    "primaryMethod": "(1/2)^(t/5400) = 3/20의 양변에 상용로그를 취하고 log 2=0.3, log 3=0.48을 대입해 t를 구한다.",
    "decisiveStep": "log(3/20) = log 3 - log 2 - 1 = -0.82를 계산해 t = 14760을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-011 (RPM_ONLY): 반감기 지수 감소 식을 상용로그로 푸는 문장제 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "비율"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "지수법칙",
        "로그"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-011: NO_ACTIVE_MAPPING)",
    "problemTypeKey": "PT_EXPONENTIAL_DECAY",
    "templateKey": "TPL_EXPONENTIAL_DECAY_HALF_LIFE"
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
    "conceptClusterKey": "H15-M1-04-CIRCLE-INTERSECT",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-CIRCLE-INTERSECT"
    ],
    "content": "$a > 1$인 실수 $a$에 대하여 곡선 $y = \\log_a x$와 원 $C: \\left(x - \\frac{13}{5}\\right)^2 + y^2 = \\frac{169}{25}$의 두 교점을 양 끝점으로 하는 선분이 원 $C$의 지름일 때, $a$의 값은?",
    "choices": [
      "$3$",
      "$\\frac{7}{2}$",
      "$4$",
      "$5$",
      "$\\frac{11}{2}$"
    ],
    "answer": "④",
    "solution": "두 교점을 $\\mathrm{P}(x_1, y_1)$, $\\mathrm{Q}(x_2, y_2)$ ($x_1 < x_2$)라 하면 선분 $\\mathrm{PQ}$가 원 $C$의 지름이므로 두 교점의 중점이 원의 중심 $\\left(\\frac{13}{5}, 0\\right)$이다. 따라서 $$\\frac{x_1 + x_2}{2} = \\frac{13}{5} \\implies x_1 + x_2 = \\frac{26}{5}, \\qquad \\frac{y_1 + y_2}{2} = 0 \\implies y_1 + y_2 = 0$$ 이다. 두 점이 $y = \\log_a x$ 위의 점이므로 $$\\log_a x_1 + \\log_a x_2 = 0 \\implies \\log_a(x_1 x_2) = 0 \\implies x_1 x_2 = 1$$ 이다. $x_1 + x_2 = \\frac{26}{5}$, $x_1 x_2 = 1$이고 $x_1 < x_2$이므로 $$x_1 = \\frac{1}{5}, \\qquad x_2 = 5$$ 이다. 점 $\\mathrm{Q}(5, y_2)$가 원 $C$ 위의 점이므로 $$\\left(5 - \\frac{13}{5}\\right)^2 + y_2^2 = \\frac{169}{25} \\implies \\frac{144}{25} + y_2^2 = \\frac{169}{25} \\implies y_2^2 = 1$$ 이고, $a > 1$, $x_2 = 5 > 1$이므로 $y_2 = \\log_a 5 > 0$, 즉 $y_2 = 1$이다. 따라서 $\\log_a 5 = 1$에서 $a = 5$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그곡선과 원의 두 교점이 지름을 이룰 때 밑 a를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_순천고_1학기_중간_고2_수학I_유사3/q18-solution.plan.json"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 중심 대칭(중점) 조건을 로그의 합 y_1+y_2=0으로 연결해 x_1 x_2 = 1을 이끌어내야 한다.",
    "level": "상",
    "primaryMethod": "지름의 중점이 원의 중심 (13/5, 0)임을 이용해 y_1+y_2=0에서 x_1*x_2=1, x_1+x_2=26/5를 연립해 a를 구한다.",
    "decisiveStep": "x_2 = 5를 원에 대입해 y_2 = 1을 구하고 log_a 5 = 1에서 a = 5를 결정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 원의 지름 성질과 로그함수의 교점을 결합해 밑 a를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "item4slot": {
      "given": [
        "로그함수",
        "원",
        "교점"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "중점",
        "로그"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "solutionImage": "assets/images/23_순천고_1학기_중간_고2_수학I_유사3/q18-solution.svg",
    "solutionImageAlt": "교점 P(1/5, −1), Q(5, 1)를 이은 선분이 원의 중심 M(13/5, 0)을 지나는 지름이다. 로그곡선의 식과 검산은 해설에 두었다.",
    "solutionImageSize": "full"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIG-CIRCLE-SUM",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG-CIRCLE-SUM"
    ],
    "content": "$7$ 이상의 자연수 $n$에 대하여 원 $(x-n)^2 + (y-n)^2 = 18$ 위의 점 $\\mathrm{P}_n$에서 원 $x^2 + y^2 = 18$에 그은 접선의 접점을 $\\mathrm{A}$라 하자. $\\sin(\\angle \\mathrm{AP}_n\\mathrm{O})$의 최댓값과 최솟값의 곱을 $f(n)$이라 할 때, $f(8) + f(14) + f(20) + f(26) = \\frac{q}{p}$이다. $p + q$의 값은? (단, $\\mathrm{O}$는 원점이고, $p, q$는 서로소인 두 자연수이다.)",
    "choices": [
      "$177$",
      "$179$",
      "$181$",
      "$183$",
      "$185$"
    ],
    "answer": "③",
    "solution": "원 $x^2 + y^2 = 18$의 반지름의 길이는 $3\\sqrt{2}$이고 $\\angle \\mathrm{OAP}_n = 90^\\circ$이므로 직각삼각형 $\\mathrm{OAP}_n$에서 $$\\sin(\\angle \\mathrm{AP}_n\\mathrm{O}) = \\frac{\\overline{\\mathrm{OA}}}{\\overline{\\mathrm{OP}_n}} = \\frac{3\\sqrt{2}}{\\overline{\\mathrm{OP}_n}}$$ 이다. 원 $(x-n)^2 + (y-n)^2 = 18$의 중심을 $\\mathrm{C}(n, n)$이라 하면 반지름이 $3\\sqrt{2}$이고 $\\overline{\\mathrm{OC}} = \\sqrt{2}n$이다. $n \\ge 7$이므로 $\\overline{\\mathrm{OP}_n}$의 최댓값은 $\\sqrt{2}n + 3\\sqrt{2}$, 최솟값은 $\\sqrt{2}n - 3\\sqrt{2}$ ($> 3\\sqrt{2}$)이다. 따라서 $\\sin(\\angle \\mathrm{AP}_n\\mathrm{O})$의 최댓값과 최솟값은 각각 $\\frac{3\\sqrt{2}}{\\sqrt{2}(n - 3)} = \\frac{3}{n - 3}$, $\\frac{3}{n + 3}$이므로 $$f(n) = \\frac{9}{(n - 3)(n + 3)} = \\frac{3}{2}\\left(\\frac{1}{n - 3} - \\frac{1}{n + 3}\\right)$$ 이다. 이를 $n = 8, 14, 20, 26$에 대하여 합하면 $$\\begin{aligned} f(8) + f(14) + f(20) + f(26) &= \\frac{3}{2}\\left\\{\\left(\\frac{1}{5} - \\frac{1}{11}\\right) + \\left(\\frac{1}{11} - \\frac{1}{17}\\right) + \\left(\\frac{1}{17} - \\frac{1}{23}\\right) + \\left(\\frac{1}{23} - \\frac{1}{29}\\right)\\right\\} \\\\ &= \\frac{3}{2}\\left(\\frac{1}{5} - \\frac{1}{29}\\right) \\\\ &= \\frac{3}{2} \\times \\frac{24}{145} = \\frac{36}{145} \\end{aligned}$$ 이다. $p = 145$, $q = 36$ (서로소)이므로 $p + q = 145 + 36 = 181$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 밖의 원 위의 점에서 그은 접선의 사인값 최댓값·최솟값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_순천고_1학기_중간_고2_수학I_유사3/q19-solution.plan.json"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 위치 관계에서 OP_n의 최대·최소를 구하고 sin 값의 곱을 부분분수 망원합으로 처리해야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "sin(∠AP_n O) = 3sqrt(2)/OP_n의 최대·최소 곱 f(n) = 9/((n-3)(n+3))을 부분분수로 분해해 망원합을 구한다.",
    "decisiveStep": "f(n) = (3/2)(1/(n-3) - 1/(n+3))으로 변형해 네 항이 소거되며 36/145를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-032 (DIRECT_ACTIVE): 원 위 점에서의 접선 삼각비 최대·최소 곱을 부분분수로 합산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "item4slot": {
      "given": [
        "원",
        "접선",
        "삼각비",
        "자연수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "최댓값",
        "최솟값",
        "부분분수"
      ],
      "condition": [
        "서로소"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-032",
    "solutionImage": "assets/images/23_순천고_1학기_중간_고2_수학I_유사3/q19-solution.svg",
    "solutionImageAlt": "n=8일 때 두 원의 반지름은 3√2이다. O로부터 원 위 최근점 N과 최원점 F는 중심 C를 지나는 직선 위에 있다. 점 P에서 그은 접선의 OA와 AP는 수직이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-EXP",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-EXP"
    ],
    "content": "서답형 1. (서술형) $a > 0$, $a \\neq 1$인 실수 $a$에 대하여 $\\left(\\sqrt[4]{a^3}\\right)^3 = \\sqrt[3]{a\\sqrt{a^k}}$일 때, 유리수 $k$에 대하여 $12k$의 값을 구하는 풀이 과정과 답을 서술하시오.",
    "choices": [],
    "answer": "$138$",
    "solution": "주어진 등식의 좌변과 우변을 각각 $a$의 유리수 지수 꼴로 나타낸다. $$\\begin{aligned} (\\text{좌변}) &= \\left(a^{\\frac{3}{4}}\\right)^3 = a^{\\frac{9}{4}} \\\\ (\\text{우변}) &= \\left(a \\cdot a^{\\frac{k}{2}}\\right)^{\\frac{1}{3}} = \\left(a^{1 + \\frac{k}{2}}\\right)^{\\frac{1}{3}} = a^{\\frac{1}{3} + \\frac{k}{6}} \\end{aligned}$$ $a > 0$, $a \\neq 1$이므로 지수가 같아야 한다. $$\\frac{9}{4} = \\frac{1}{3} + \\frac{k}{6} \\implies \\frac{k}{6} = \\frac{9}{4} - \\frac{1}{3} = \\frac{27 - 4}{12} = \\frac{23}{12}$$ 따라서 $k = \\frac{23}{2}$이므로 구하는 값은 $$12k = 12 \\times \\frac{23}{2} = 138$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근을 유리수 지수로 고쳐 일차방정식을 푸는 기본 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "양변의 거듭제곱근을 유리수 지수로 변환한 뒤 지수 비교 방정식 9/4 = 1/3 + k/6을 푼다.",
    "decisiveStep": "중첩 근호 sqrt[3](a*sqrt(a^k))을 a^(1/3 + k/6)으로 정리해 k=23/2를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-003 (RPM_ONLY): 중첩 거듭제곱근 등식을 유리수 지수로 바꾸어 미정 지수를 구하는 서술형 문항"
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
        "지수법칙"
      ],
      "condition": [
        "유리수"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-003: NO_ACTIVE_MAPPING)",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-003"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP-SQ-AREA"
    ],
    "content": "서답형 2. (서술형) 함수 $y = 5^{-x}$의 그래프 위의 점 $\\mathrm{A}$에 대하여 점 $\\mathrm{A}$에서 $x$축에 내린 수선의 발을 $\\mathrm{B}$라 하자. 선분 $\\mathrm{AB}$를 한 변으로 하고 $x$축 위의 점 $\\mathrm{C}$의 $x$좌표가 점 $\\mathrm{B}$의 $x$좌표보다 작도록 정사각형 $\\mathrm{ABCD}$를 그린다. 직선 $\\mathrm{CD}$와 함수 $y = 5^{-x}$의 그래프가 만나는 점을 $\\mathrm{E}$라 하고, 삼각형 $\\mathrm{EDA}$의 넓이를 $S_1$, 정사각형 $\\mathrm{ABCD}$의 넓이를 $S_2$라 하자. $3S_2 = 4S_1$일 때, 점 $\\mathrm{A}$의 $x$좌표는 $\\log_5(\\log_a 5)$이다. $a$의 값을 구하는 풀이 과정과 답을 서술하시오.",
    "choices": [],
    "answer": "$\\frac{5}{2}$",
    "solution": "점 $\\mathrm{A}$의 좌표를 $(t, 5^{-t})$이라 하고, 정사각형 $\\mathrm{ABCD}$의 한 변의 길이를 $L$이라 하면 $L = 5^{-t} > 0$이다. 점 $\\mathrm{C}$의 $x$좌표가 점 $\\mathrm{B}(t, 0)$의 $x$좌표보다 작으므로 각 점의 좌표는 $$\\mathrm{B}(t, 0), \\qquad \\mathrm{C}(t - L, 0), \\qquad \\mathrm{D}(t - L, L)$$ 이다. 직선 $\\mathrm{CD}$의 방정식은 $x = t - L$이므로 점 $\\mathrm{E}$의 좌표는 $$\\mathrm{E}(t - L, 5^{-(t - L)}) = (t - L, L \\cdot 5^L)$$ 이다. 따라서 정사각형과 삼각형의 넓이는 각각 $$S_2 = L^2, \\qquad S_1 = \\frac{1}{2} \\overline{\\mathrm{AD}} \\cdot \\overline{\\mathrm{ED}} = \\frac{1}{2} L (L \\cdot 5^L - L) = \\frac{1}{2} L^2 (5^L - 1)$$ 이다. 조건 $3S_2 = 4S_1$에 대입하면 $$3L^2 = 4 \\cdot \\frac{1}{2} L^2 (5^L - 1) \\implies 3 = 2(5^L - 1) \\implies 5^L = \\frac{5}{2}$$ 이므로 $L = \\log_5 \\frac{5}{2}$이다. 한편 $L = 5^{-t}$이므로 $$5^t = \\frac{1}{L} = \\frac{1}{\\log_5 \\frac{5}{2}} = \\log_{\\frac{5}{2}} 5$$ 이고, 따라서 $$t = \\log_5 \\left(\\log_{\\frac{5}{2}} 5\\right)$$ 이다. 그러므로 $a = \\frac{5}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수곡선 위의 점과 x축 수선의 발로 만든 정사각형 넓이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_순천고_1학기_중간_고2_수학I_유사3/q21-solution.plan.json"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형의 넓이 비에서 지수방정식 5^L=5/2를 풀고 다시 로그의 밑 변환을 적용해야 하는 고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "정사각형 한 변 L=5^(-t)로 넓이 비 3S_2=4S_1에서 5^L=5/2를 구한 뒤 t = log_5(1/L)을 밑 변환해 a=5/2를 구한다.",
    "decisiveStep": "L = log_5(5/2)와 5^t = 1/L을 밑 변환 공식으로 연결해 t = log_5(log_(5/2) 5)를 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-020 (DIRECT_BINDING_GAP): 지수함수 그래프 위의 정사각형·삼각형 넓이 비로부터 좌표를 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "item4slot": {
      "given": [
        "지수함수",
        "정사각형",
        "삼각형",
        "넓이"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "넓이",
        "밑변환",
        "지수방정식"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-020)",
    "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_FUNCTION_GRAPH_GEOMETRY_DERIVATION",
    "solutionImage": "assets/images/23_순천고_1학기_중간_고2_수학I_유사3/q21-solution.svg",
    "solutionImageAlt": "정사각형의 한 변 L을 1로 놓은 비례도다. 점 E는 점 D의 위에 있고, ED는 한 변의 3/2이다. 함수의 그래프와 실제 좌표는 나타내지 않는다.",
    "solutionImageSize": "full"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG-AMGM",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-AMGM"
    ],
    "content": "서답형 3. (서술형) 원점 $\\mathrm{O}$와 곡선 $y = \\frac{9}{x}$ ($x > 0$) 위의 점 $\\mathrm{P}$에 대하여 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 할 때, $\\sin\\theta + \\cos\\theta$의 최댓값을 구하는 풀이 과정과 답을 서술하시오.",
    "choices": [],
    "answer": "$\\sqrt{2}$",
    "solution": "점 $\\mathrm{P}(x, y)$는 $x > 0$, $y = \\frac{9}{x} > 0$인 제$1$사분면 위의 점이므로 $0 < \\theta < \\frac{\\pi}{2}$이고 $\\sin\\theta > 0$, $\\cos\\theta > 0$이다. $\\overline{\\mathrm{OP}} = r = \\sqrt{x^2 + y^2}$이라 하면 $\\sin\\theta = \\frac{y}{r}$, $\\cos\\theta = \\frac{x}{r}$이므로 $$(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta = 1 + \\frac{2xy}{x^2 + y^2}$$ 이다. $x > 0$, $y > 0$이므로 산술·기하 평균의 관계에 의해 $$x^2 + y^2 \\ge 2\\sqrt{x^2 y^2} = 2xy$$ (단, 등호는 $x = y = 3$일 때 성립)이므로 $$\\frac{2xy}{x^2 + y^2} \\le 1$$ 이다. 따라서 $(\\sin\\theta + \\cos\\theta)^2 \\le 1 + 1 = 2$이고, $\\sin\\theta + \\cos\\theta > 0$이므로 $$\\sin\\theta + \\cos\\theta \\le \\sqrt{2}$$ 이다. 그러므로 $\\sin\\theta + \\cos\\theta$의 최댓값은 $\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "반비례 곡선 위의 점과 동경 OP의 삼각함수 합 최댓값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_순천고_1학기_중간_고2_수학I_유사3/q22-solution.plan.json"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동경의 삼각함수 정의를 제곱식과 산술·기하 평균에 연결해 최댓값과 등호 조건을 논증해야 하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "(sin theta + cos theta)^2 = 1 + 2xy/(x^2+y^2)에 산술·기하 평균 x^2+y^2 >= 2xy를 적용해 최댓값 sqrt(2)를 구한다.",
    "decisiveStep": "x=y=3일 때 등호가 성립함을 확인해 (sin+cos)^2 <= 2를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-034 (FAMILY_ACTIVE): 반비례 곡선 위 동경의 삼각함수 합의 최댓값을 산술·기하 평균으로 구하는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "일반각"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "삼각함수의상호관계",
        "산술기하평균"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "solutionImage": "assets/images/23_순천고_1학기_중간_고2_수학I_유사3/q22-solution.svg",
    "solutionImageAlt": "곡선 y=9/x의 제1사분면 부분과 y=x가 점 P(3,3)에서 만난다. 이때 OP와 x축의 각이 π/4이다.",
    "solutionImageSize": "full"
  }
];
