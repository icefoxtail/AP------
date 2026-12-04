/* 23_순천고_1학기_중간_고2_수학I_유사 */
window.examTitle = "23_순천고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "23_순천고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "23_순천고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_순천고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-19",
  "round": 1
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
    "content": "$\\sqrt[4]{(-5)^4} + \\sqrt[3]{(-2)^3} \\times \\sqrt{\\sqrt[3]{729}}$의 값은?",
    "choices": [
      "$-5$",
      "$-1$",
      "$1$",
      "$5$",
      "$11$"
    ],
    "answer": "②",
    "solution": "짝수 제곱근의 부호에 주의하여 각 항을 계산한다.\n$$\\begin{aligned}\n\\sqrt[4]{(-5)^4} &= |-5| = 5 \\\\\n\\sqrt[3]{(-2)^3} &= -2 \\\\\n\\sqrt{\\sqrt[3]{729}} &= \\sqrt{\\sqrt[3]{9^3}} = \\sqrt{9} = 3\n\\end{aligned}$$\n따라서 구하는 값은 $5 + (-2) \\times 3 = 5 - 6 = -1$이다. 정답은 ②이다.",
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
    "difficultyReason": "거듭제곱근의 기본 부호 규칙만으로 바로 계산되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "짝수 제곱근 |-5|=5와 홀수 제곱근 -2, 중첩 제곱근 sqrt(9)=3을 각각 계산해 합산한다.",
    "decisiveStep": "sqrt[4]((-5)^4)=5로 양수 값을 택하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I 지수>거듭제곱근>n제곱근 (RPM_ONLY)"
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
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-03-EXPFUNC-PROP",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-PROP"
    ],
    "content": "다음 중 함수 $y = 3^{x-2} + 4$에 대한 설명으로 옳은 것은?",
    "choices": [
      "정의역은 $\\{x \\mid x > 2\\}$이다.",
      "치역은 실수 전체의 집합이다.",
      "$x$의 값이 증가하면 $y$의 값은 감소한다.",
      "그래프의 점근선은 직선 $y = 4$이다.",
      "그래프는 함수 $y = 3^x$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-4$만큼 평행이동한 것이다."
    ],
    "answer": "④",
    "solution": "함수 $y = 3^{x-2} + 4$의 그래프는 함수 $y = 3^x$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $4$만큼 평행이동한 것이다.\n- 정의역은 실수 전체의 집합이고, $3^{x-2} > 0$이므로 치역은 $\\{y \\mid y > 4\\}$이다.\n- 밑이 $3 > 1$이므로 $x$의 값이 증가하면 $y$의 값도 증가한다.\n- 그래프의 점근선은 직선 $y = 4$이다.\n\n\n따라서 옳은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 평행이동과 치역·단조성을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_GRAPH",
      "elements": [
        "곡선 y=3^(x-2)+4 증가 개형",
        "점근선 y=4 점선",
        "점 (2, 5) 표시"
      ],
      "reason": "점근선 y=4와 치역 y>4, 증가 개형을 그래프로 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 기본 그래프 성질을 선지별로 판별하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "지수함수 y=3^(x-2)+4의 평행이동, 정의역, 치역, 점근선, 증가성을 확인한다.",
    "decisiveStep": "3^(x-2)>0으로부터 치역 y>4와 점근선 y=4를 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "2015 수학I 지수함수>지수함수의 그래프>증가·감소 (DIRECT_BINDING_GAP)"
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
        "지수함수",
        "점근선",
        "평행이동"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP: RPM_PRIMARY_MIGRATION_GAP (exact curriculum+L1+L2 binding 없음)"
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
    "content": "직선 $y = x$ 위의 점 $\\left(\\frac{1}{2}, \\frac{1}{2}\\right)$을 지나고 $x$축에 평행한 직선이 곡선 $y = \\log_{\\frac{1}{3}} x$와 만나는 점의 $x$좌표를 $a$라 할 때, 실수 $a$의 값은?",
    "choices": [
      "$\\frac{1}{\\sqrt{3}}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{1}{\\sqrt{2}}$"
    ],
    "answer": "①",
    "solution": "점 $\\left(\\frac{1}{2}, \\frac{1}{2}\\right)$을 지나고 $x$축에 평행한 직선의 방정식은 $y = \\frac{1}{2}$이다.\n이 직선과 곡선 $y = \\log_{\\frac{1}{3}} x$가 만나는 점의 $x$좌표가 $a$이므로\n$$\\log_{\\frac{1}{3}} a = \\frac{1}{2} \\implies a = \\left(\\frac{1}{3}\\right)^{\\frac{1}{2}} = \\frac{1}{\\sqrt{3}}$$\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 로그곡선의 교점 좌표를 대입해 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "직선 y=x 위 점 (1/2, 1/2)",
        "수평선 y=1/2",
        "감소곡선 y=log_(1/3)(x)와 교점 (a, 1/2)"
      ],
      "reason": "수평선 y=1/2과 로그곡선의 교점 x좌표가 a임을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수 그래프 위의 점 좌표에서 로그 방정식으로 미지수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "수평선 y=1/2과 로그함수 y=log_(1/3) x의 교점 x좌표 a=(1/3)^(1/2)을 구한다.",
    "decisiveStep": "log_(1/3) a = 1/2로부터 a=1/sqrt(3)을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "2015 수학I 로그함수>로그함수의 활용>그래프 교점 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "직선",
        "교점"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "로그",
        "교점"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": ""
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
    "variationType": "NUMERIC",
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
    "content": "함수 $f(x) = \\log x^2$에 대하여 다음 중 옳은 것은?",
    "choices": [
      "$f(10) = 1$",
      "$f(x) = 2\\log x$",
      "$f(x+y) = f(x) \\times f(y)$",
      "$f(-x) = -f(x)$",
      "$x > 0$일 때, $f(\\sqrt{x}) = \\log x$이다."
    ],
    "answer": "⑤",
    "solution": "함수 $f(x) = \\log x^2$의 정의역은 $\\{x \\mid x \\ne 0\\}$이다.\n- ① $f(10) = \\log 100 = 2$ (거짓)\n- ② $f(x) = 2\\log|x|$이므로 $x < 0$일 때 $2\\log x$는 정의되지 않는다. (거짓)\n- ③ 로그는 덧셈을 곱셈으로 분배하지 않는다. (거짓)\n- ④ $f(-x) = \\log(-x)^2 = \\log x^2 = f(x)$이다. (거짓)\n- ⑤ $x > 0$일 때 $(\\sqrt{x})^2 = x$이므로 $f(\\sqrt{x}) = \\log(\\sqrt{x})^2 = \\log x$이다. (참)\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "진수의 제곱과 정의역 제한을 정확히 구분해야 하는 로그 성질 판별 문항이다.",
    "level": "중",
    "primaryMethod": "f(x)=log x^2의 정의역 x!=0과 절댓값 성질 log x^2 = 2log|x|를 바탕으로 참인 선지를 판별한다.",
    "decisiveStep": "f(x)=2log x가 x>0에서만 성립함을 구별하고 f(sqrt(x))=log x를 참으로 고르는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_DOMAIN_ELIGIBILITY",
      "templateKey": "TPL_LOG_BASE_ARGUMENT_INTEGER_DOMAIN",
      "why": "2015 수학I 로그>로그의 뜻>밑과 진수 조건 (DIRECT_ACTIVE)"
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
        "로그",
        "정의역"
      ],
      "condition": []
    },
    "hold": ""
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
    "content": "크기가 $-510^\\circ$인 각은 제몇 사분면의 각인가?",
    "choices": [
      "제$1$사분면",
      "제$2$사분면",
      "제$3$사분면",
      "제$4$사분면",
      "어느 사분면에도 속하지 않는다."
    ],
    "answer": "③",
    "solution": "일반각은 $360^\\circ$의 정수배를 더하거나 빼도 동경의 위치가 같다.\n$$-510^\\circ = 360^\\circ \\times (-2) + 210^\\circ$$\n$180^\\circ < 210^\\circ < 270^\\circ$이므로 $-510^\\circ$는 제$3$사분면의 각이다. 정답은 ③이다.",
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
    "difficultyReason": "음의 일반각을 양의 최소각으로 바꾸어 사분면을 찾는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "-510도를 360도*n + alpha (0<=alpha<360도) 꼴로 고쳐 사분면을 판정한다.",
    "decisiveStep": "-510도 + 720도 = 210도에서 제3사분면임을 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_GENERAL_ANGLE_DIRECTION",
      "templateKey": "TPL_OPPOSITE_RAYS_GENERAL_ANGLE",
      "why": "2015 수학I 삼각함수>일반각과 호도법>일반각 (DIRECT_ACTIVE)"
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
        "일반각"
      ],
      "condition": []
    },
    "hold": ""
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
    "conceptClusterKey": "H15-M1-05-RADIAN-CONV",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RADIAN-CONV"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$\\frac{7}{6}\\pi = 200^\\circ$",
      "$-15^\\circ = -\\frac{\\pi}{12}$",
      "$\\frac{2}{5}\\pi = 72^\\circ$",
      "$\\frac{45^\\circ}{\\pi} = \\frac{1}{4}$",
      "$-135^\\circ = -\\frac{3}{4}\\pi$"
    ],
    "answer": "①",
    "solution": "$\\pi = 180^\\circ$를 이용해 각 선지를 변환한다.\n- ① $\\frac{7}{6}\\pi = \\frac{7}{6} \\times 180^\\circ = 210^\\circ \\ne 200^\\circ$ (옳지 않음)\n- ② $-15^\\circ = -15 \\times \\frac{\\pi}{180} = -\\frac{\\pi}{12}$ (옳음)\n- ③ $\\frac{2}{5}\\pi = \\frac{2}{5} \\times 180^\\circ = 72^\\circ$ (옳음)\n- ④ $\\frac{45^\\circ}{\\pi} = \\frac{45^\\circ}{180^\\circ} = \\frac{1}{4}$ (옳음)\n- ⑤ $-135^\\circ = -135 \\times \\frac{\\pi}{180} = -\\frac{3}{4}\\pi$ (옳음)\n\n\n따라서 옳지 않은 것은 ①이다.",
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
    "difficultyReason": "호도법과 육십분법 사이의 단위 환산 계산을 점검하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "pi = 180도 환산 공식으로 호도법과 육십분법 등식의 참·거짓을 판별한다.",
    "decisiveStep": "7pi/6 = 210도이므로 200도라고 한 ①이 거짓임을 찾는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "2015 수학I 삼각함수>일반각과 호도법>호도법 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "호도법"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "호도법"
      ],
      "condition": []
    },
    "hold": ""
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
    "conceptClusterKey": "H15-M1-01-RADICAL-TF",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-TF"
    ],
    "content": "다음 중 옳은 것은?",
    "choices": [
      "$a < 0$일 때, $(\\sqrt[4]{-a})^4 = a$이다.",
      "$(-3)^2$의 제곱근은 $3$이다.",
      "$n$이 홀수이고 $a < 0$일 때, $x^n = a$를 만족시키는 실수 $x$의 값은 $n$개이다.",
      "$\\sqrt{81}$의 네제곱근 중 실수인 것은 $\\pm\\sqrt{3}$이다.",
      "$n$이 짝수일 때, $-5$의 $n$제곱근 중 실수인 것은 $\\sqrt[n]{-5}$이다."
    ],
    "answer": "④",
    "solution": "각 선지를 거듭제곱근의 정의와 실수 조건으로 판별한다.\n- ① $a < 0$이면 $-a > 0$이므로 $(\\sqrt[4]{-a})^4 = -a$이다. (거짓)\n- ② $(-3)^2 = 9$의 제곱근은 $3$과 $-3$ 두 개이다. (거짓)\n- ③ $n$이 홀수이면 실수 $x$는 오직 $1$개 존재한다. (거짓)\n- ④ $\\sqrt{81} = 9$이고 $9$의 네제곱근 중 실수인 것은 $\\pm\\sqrt[4]{9} = \\pm\\sqrt{3}$이다. (참)\n- ⑤ 음수의 짝수 제곱근 중 실수인 것은 존재하지 않는다. (거짓)\n\n\n따라서 옳은 것은 ④이다.",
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
    "difficultyReason": "거듭제곱근 기호의 부호와 실근 개수를 종합 판별하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "음수의 짝수·홀수 거듭제곱근 및 sqrt(81)=9의 네제곱근 성질을 비교해 참인 선지를 고른다.",
    "decisiveStep": "sqrt(81)=9로 먼저 계산해 9의 실수 네제곱근이 +-sqrt(3)임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I 지수>거듭제곱근>n제곱근 (RPM_ONLY)"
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
        "거듭제곱근"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "variationType": "NUMERIC",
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
    "content": "$1$보다 큰 자연수 $n$과 음의 정수 $a$에 대하여 <보기> 중 옳은 것의 개수는?\n\n\n<보기>\nㄱ. $\\sqrt[n]{(-a)^{2n}} = a^2$\nㄴ. $\\sqrt[n]{(-a)^n} = a$\nㄷ. $\\sqrt[2n]{(-a)^{2n}} = a$\nㄹ. $\\{\\sqrt[n]{(-a)^2}\\}^n = -a^2$\nㅁ. $(\\sqrt[n]{-a})^n = a$ (단, $n$은 홀수)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$a$가 음의 정수이므로 $-a > 0$이다.\n- ㄱ. $-a > 0$이므로 $\\sqrt[n]{(-a)^{2n}} = (-a)^2 = a^2$이다. (참)\n- ㄴ. $-a > 0$이므로 $\\sqrt[n]{(-a)^n} = -a \\ne a$이다. (거짓)\n- ㄷ. $2n$은 짝수이고 $-a > 0$이므로 $\\sqrt[2n]{(-a)^{2n}} = |-a| = -a \\ne a$이다. (거짓)\n- ㄹ. $(-a)^2 > 0$이므로 $\\{\\sqrt[n]{(-a)^2}\\}^n = (-a)^2 = a^2 \\ne -a^2$이다. (거짓)\n- ㅁ. $n$이 홀수이든 짝수이든 $(\\sqrt[n]{-a})^n = -a \\ne a$이다. (거짓)\n\n\n따라서 옳은 것은 ㄱ으로 $1$개이다. 정답은 ②이다.",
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
    "difficultyReason": "음수 문자 a에 대한 부호 판정 혼동을 집중적으로 점검하는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "음의 정수 a에 대해 -a>0임을 이용해 5개 거듭제곱근 식의 부호를 판별한다.",
    "decisiveStep": "a<0이므로 -a가 양수임을 기준으로 각 근호의 결과를 -a 또는 a^2로 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I 지수>거듭제곱근>n제곱근 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "개수",
        "판정"
      ],
      "method": [
        "거듭제곱근"
      ],
      "condition": [
        "자연수",
        "정수"
      ]
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "conceptClusterKey": "H15-M1-01-EXP-SQRT-SYM",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-SQRT-SYM"
    ],
    "content": "$x = \\frac{1}{2}\\left(7^{\\frac{1}{4}} + 7^{-\\frac{1}{4}}\\right)$일 때, $\\left(x + \\sqrt{x^2 - 1}\\right)^4$의 값은?",
    "choices": [
      "$\\frac{1}{49}$",
      "$\\frac{1}{7}$",
      "$\\frac{1}{\\sqrt{7}}$",
      "$\\sqrt{7}$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$t = 7^{\\frac{1}{4}}$이라 두면 $t > 1$이고 $x = \\frac{t + t^{-1}}{2}$이다.\n$$x^2 - 1 = \\left(\\frac{t + t^{-1}}{2}\\right)^2 - 1 = \\frac{t^2 + 2 + t^{-2} - 4}{4} = \\left(\\frac{t - t^{-1}}{2}\\right)^2$$\n$t > 1$이므로 $t - t^{-1} > 0$이어서 $\\sqrt{x^2 - 1} = \\frac{t - t^{-1}}{2}$이다. 따라서\n$$x + \\sqrt{x^2 - 1} = \\frac{t + t^{-1}}{2} + \\frac{t - t^{-1}}{2} = t = 7^{\\frac{1}{4}}$$\n이므로 구하는 값은\n$$\\left(x + \\sqrt{x^2 - 1}\\right)^4 = \\left(7^{\\frac{1}{4}}\\right)^4 = 7$$\n이다. 정답은 ⑤이다.",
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
    "difficultyReason": "지수 역수 합의 제곱에서 1을 빼 완전제곱식을 만드는 대수적 변형 문항이다.",
    "level": "상",
    "primaryMethod": "t=7^(1/4)(>1)로 치환해 x^2-1=((t-t^(-1))/2)^2 완전제곱식을 만들어 근호를 벗긴다.",
    "decisiveStep": "t>1이므로 sqrt(x^2-1)=(t-t^(-1))/2의 양수 부호를 택해 합이 t가 되는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "2015 수학I 지수>지수법칙>지수식 계산 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "치환",
        "곱셈공식",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": ""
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
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-04-LOGFUNC-TRANS",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGFUNC-TRANS"
    ],
    "content": "<보기>의 함수의 그래프 중에서 함수 $y = \\log_{\\sqrt{3}} x$의 그래프를 평행이동 또는 대칭이동하여 겹쳐지는 것만을 있는 대로 고른 것은?\n\n\n<보기>\nㄱ. $y = \\log_{\\sqrt{3}}(4 - 5x)$\nㄴ. $y = \\left(\\frac{\\sqrt{3}}{3}\\right)^x$\nㄷ. $y = 3^{\\frac{x}{2}-2} + 1$\nㄹ. $y = 2\\log_{\\sqrt{3}}(x - 2)$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "각 함수의 식을 변형하여 $y = \\log_{\\sqrt{3}} x$와의 평행·대칭이동 관계를 확인한다.\n\n\n- ㄱ. $y = \\log_{\\sqrt{3}}\\left\\{-5\\left(x - \\frac{4}{5}\\right)\\right\\} = \\log_{\\sqrt{3}}\\left(-\\left(x - \\frac{4}{5}\\right)\\right) + \\log_{\\sqrt{3}} 5$이므로 $y = \\log_{\\sqrt{3}} x$를 $y$축 대칭이동한 뒤 평행이동하여 겹쳐진다. (참)\n- ㄴ. $y = \\left(\\frac{\\sqrt{3}}{3}\\right)^x = (\\sqrt{3})^{-x}$는 $y = \\log_{\\sqrt{3}} x$를 직선 $y = x$에 대하여 대칭이동한 $y = (\\sqrt{3})^x$을 다시 $y$축 대칭이동하여 얻는다. (참)\n- ㄷ. $y = 3^{\\frac{x}{2}-2} + 1 = (\\sqrt{3})^{x-4} + 1$이므로 $y = \\log_{\\sqrt{3}} x$를 직선 $y = x$에 대하여 대칭이동한 뒤 평행이동하여 얻는다. (참)\n- ㄹ. $y = 2\\log_{\\sqrt{3}}(x-2) = \\log_{\\sqrt{3}}(x-2)^2$ ($x>2$)으로 밑이 $\\sqrt{3}$이 아닌 $\\sqrt[4]{3}$인 함수와 같으므로 평행·대칭이동만으로 겹쳐질 수 없다. (거짓)\n\n\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이므로 정답은 ③이다.",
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
    "difficultyReason": "로그함수와 지수함수의 평행·대칭이동 불변량(밑 보존 여부)을 판별하는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "진수의 계수 -5를 로그 밖 평행이동으로 분리하고 지수함수는 y=x 대칭이동 가능 여부로 판별한다.",
    "decisiveStep": "진수 계수 5는 y축 평행이동으로 흡수되지만 로그 앞 실수배 2는 밑을 바꾸므로 불가능함을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "2015 수학I 로그함수>로그함수의 그래프>평행이동 (DIRECT_BINDING_GAP)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
        "대칭이동",
        "역함수"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP: RPM_PRIMARY_MIGRATION_GAP (exact curriculum+L1+L2 binding 없음)"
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
    "conceptClusterKey": "H15-M1-04-EXP-LOG-MAX",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-EXP-LOG-MAX"
    ],
    "content": "함수 $y = \\frac{x^{6 - \\log x}}{100}$은 $x = a$일 때 최댓값 $b$를 갖는다. 이때 $\\frac{b}{a}$의 값은?",
    "choices": [
      "$10^3$",
      "$10^4$",
      "$10^5$",
      "$10^6$",
      "$10^7$"
    ],
    "answer": "②",
    "solution": "진수 조건에 의해 $x > 0$이다. $t = \\log x$라 두면 $x = 10^t$ ($t$는 실수)이고 주어진 함수는\n$$y = \\frac{\\left(10^t\\right)^{6-t}}{10^2} = 10^{t(6-t) - 2} = 10^{-t^2 + 6t - 2} = 10^{-(t-3)^2 + 7}$$\n이다. 밑이 $10 > 1$이므로 지수 $-(t-3)^2 + 7$이 최대일 때 $y$도 최대가 된다.\n따라서 $t = 3$일 때 최댓값 $b = 10^7$을 갖고, 이때 $a = x = 10^3$이다.\n\n\n그러므로 $\\frac{b}{a} = \\frac{10^7}{10^3} = 10^4$이다. 정답은 ②이다.",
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
    "difficultyReason": "밑과 지수에 모두 x가 들어있는 식을 상용로그 치환으로 이차식 최대·최소로 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "t=log x로 치환해 x=10^t를 대입하고 지수 -(t-3)^2+7의 최댓값에서 a, b를 구한다.",
    "decisiveStep": "지수를 -(t-3)^2+7로 완전제곱하여 t=3에서 b=10^7, a=10^3을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_PARAMETER_MODEL",
      "why": "2015 수학I 로그함수>로그함수의 활용>최대·최소 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "상용로그",
        "지수함수"
      ],
      "goal": [
        "최댓값",
        "식의값"
      ],
      "method": [
        "치환",
        "완전제곱식",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": ""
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
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-04-LOGFUNC-AREA",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGFUNC-AREA"
    ],
    "content": "두 곡선 $y = \\log_3 9(x+1)$, $y = \\log_3(x-2) - 2$와 두 직선 $4x + 3y = 5$, $4x + 3y = 20$으로 둘러싸인 부분의 넓이는?",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$15$",
      "$20$"
    ],
    "answer": "④",
    "solution": "첫째 곡선의 식을 정리하면\n$$y = \\log_3 9 + \\log_3(x+1) = \\log_3(x+1) + 2$$\n이다. 이 곡선을 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-4$만큼 평행이동하면\n$$y = \\log_3(x - 3 + 1) + 2 - 4 = \\log_3(x-2) - 2$$\n가 되어 둘째 곡선과 일치한다.\n\n\n한편 두 직선 $4x + 3y = 5$와 $4x + 3y = 20$의 기울기는 $-\\frac{4}{3}$이고, 평행이동 벡터 $(3, -4)$가 나타내는 직선의 기울기 역시 $-\\frac{4}{3}$로 서로 평행하다.\n따라서 두 곡선 사이의 부분을 평행이동 벡터 방향으로 잘라 맞추면, 밑변의 길이가 이동 거리 $\\sqrt{3^2 + (-4)^2} = 5$이고 높이가 두 평행선 사이의 거리\n$$d = \\frac{|20 - 5|}{\\sqrt{4^2 + 3^2}} = \\frac{15}{5} = 3$$\n인 평행사변형의 넓이와 같다. 그러므로 구하는 넓이는 $5 \\times 3 = 15$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 두 로그곡선과 두 평행 직선으로 둘러싸인 넓이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_3(x+1)+2",
        "곡선 y=log_3(x-2)-2",
        "두 직선 4x+3y=5, 4x+3y=20",
        "평행이동 벡터 (3, -4) 표시"
      ],
      "reason": "평행이동 방향 (3, -4)가 직선 4x+3y=c의 방향과 일치하여 평행사변형 넓이와 같음을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 평행이동 벡터와 직선의 기울기가 일치함을 이용해 곡선 영역 넓이를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 로그곡선의 평행이동 벡터 (3, -4)가 직선 4x+3y=c와 평행함을 이용해 평행사변형 넓이 5*3을 구한다.",
    "decisiveStep": "평행이동 벡터 (3, -4)의 크기 5와 평행선 사이 거리 3의 곱으로 넓이를 환원하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "2015 수학I 로그함수>로그함수의 그래프>평행이동 (DIRECT_BINDING_GAP)"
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
        "평행이동",
        "평행사변형",
        "거리"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP: RPM_PRIMARY_MIGRATION_GAP (exact curriculum+L1+L2 binding 없음)"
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
    "conceptClusterKey": "H15-M1-03-EXPINEQ-VARBASE",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPINEQ-VARBASE"
    ],
    "content": "부등식 $x^{4x+3} > x^{2x-1}$을 만족시키는 $x$의 값의 범위는? (단, $x > 0$)",
    "choices": [
      "$x > 1$",
      "$x > 0$",
      "$0 < x < 1$",
      "$0 < x < 2$",
      "$x > 2$"
    ],
    "answer": "①",
    "solution": "밑 $x > 0$의 범위에 따라 경우를 나누어 부등식을 푼다.\n- **(i) $0 < x < 1$일 때**: 지수의 부등호 방향이 반대로 바뀌므로 $4x + 3 < 2x - 1 \\implies 2x < -4 \\implies x < -2$이다. $0 < x < 1$과 공통부분이 없으므로 해가 없다.\n- **(ii) $x = 1$일 때**: 좌변은 $1^7 = 1$, 우변은 $1^1 = 1$이므로 $1 > 1$이 되어 성립하지 않는다.\n- **(iii) $x > 1$일 때**: 지수의 부등호 방향이 유지되므로 $4x + 3 > 2x - 1 \\implies 2x > -4 \\implies x > -2$이다. $x > 1$과 연립하면 $x > 1$이다.\n\n\n따라서 구하는 $x$의 값의 범위는 $x > 1$이다. 정답은 ①이다.",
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
    "difficultyReason": "밑이 미지수인 지수부등식을 밑의 범위에 따라 3분류하여 푸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "미지수 밑 x>0을 0<x<1, x=1, x>1 세 경우로 나누어 지수부등식을 푼다.",
    "decisiveStep": "0<x<1에서 부등호 반전 시 x<-2가 되어 해가 없음을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_VARIABLE_EXPONENT_LOG_INEQUALITY",
      "why": "2015 수학I 지수함수>지수부등식>밑의 범위에 따른 부등호 (FAMILY_ACTIVE)"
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
        "지수부등식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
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
    "conceptClusterKey": "H15-M1-05-TRIG-RECIP-SQ",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-RECIP-SQ"
    ],
    "content": "$4\\cos^2\\theta + \\frac{1}{\\cos^2\\theta} = 4$일 때, $2\\left\\{\\left(\\sin\\theta - \\frac{1}{\\sin\\theta}\\right)^2 + \\left(\\cos\\theta - \\frac{1}{\\cos\\theta}\\right)^2\\right\\}$의 값은?",
    "choices": [
      "$\\frac{1}{2}$",
      "$1$",
      "$2$",
      "$4$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$c = \\cos\\theta$, $s = \\sin\\theta$라 하자. 주어진 등식에서\n$$4c^2 + \\frac{1}{c^2} - 4 = 0 \\implies \\left(2c - \\frac{1}{c}\\right)^2 = 0 \\implies 2c = \\frac{1}{c} \\implies c^2 = \\frac{1}{2}$$\n이다. 따라서 $s^2 = 1 - c^2 = \\frac{1}{2}$이다. 이를 구하는 식에 대입하면\n$$\\begin{aligned}\n\\left(s - \\frac{1}{s}\\right)^2 &= s^2 + \\frac{1}{s^2} - 2 = \\frac{1}{2} + 2 - 2 = \\frac{1}{2} \\\\\n\\left(c - \\frac{1}{c}\\right)^2 &= c^2 + \\frac{1}{c^2} - 2 = \\frac{1}{2} + 2 - 2 = \\frac{1}{2}\n\\end{aligned}$$\n이므로 구하는 값은 $2\\left(\\frac{1}{2} + \\frac{1}{2}\\right) = 2$이다. 정답은 ③이다.",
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
    "difficultyReason": "역수 합의 완전제곱식으로 cos^2 theta 값을 구한 뒤 대칭 식에 대입하는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "4cos^2 theta + 1/cos^2 theta = 4를 완전제곱식으로 정리해 cos^2 theta = 1/2을 구하고 식의 값을 계산한다.",
    "decisiveStep": "(2cos theta - 1/cos theta)^2 = 0으로부터 cos^2 theta=sin^2 theta=1/2을 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "2015 수학I 삼각함수>삼각함수의 성질>삼각함수 관계 (FAMILY_ACTIVE)"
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
    "hold": ""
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
    "conceptClusterKey": "H15-M1-04-LOGFUNC-ABS-COUNT",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGFUNC-ABS-COUNT"
    ],
    "content": "$\\log_3(-|x|^2 + a|x| + 5)$의 값이 자연수가 되도록 하는 실수 $x$의 개수가 $6$일 때, 모든 자연수 $a$의 값의 합은?",
    "choices": [
      "$24$",
      "$27$",
      "$30$",
      "$32$",
      "$35$"
    ],
    "answer": "⑤",
    "solution": "$t = |x|$ ($t \\ge 0$)라 두고 $F(t) = -t^2 + at + 5$라 하자. $\\log_3 F(t)$가 자연수가 되려면 $F(t) = 3^k$ ($k$는 자연수), 즉 $F(t) = 3, 9, 27, \\ldots$이어야 한다.\n\n\n$t \\ge 0$에서 $t > 0$인 근 하나마다 $x = \\pm t$로 실수 $x$가 $2$개씩 대응하고, $t = 0$은 $F(0) = 5$가 $3$의 거듭제곱이 아니므로 해가 될 수 없다.\n- $F(t) = 3$: $F(0) = 5 > 3$이고 위로 볼록한 포물선이므로 $t > 0$인 교점이 항상 $1$개 존재한다. (실수 $x$ $2$개)\n- 따라서 전체 실수 $x$의 개수가 $6$이 되려면 $F(t) = 9$가 $t > 0$에서 서로 다른 두 교점을 가져야 하고 ($4$개 추가), $F(t) = 27$과는 만나지 않아야 한다.\n\n\n대칭축 $t = \\frac{a}{2} > 0$에서 최댓값은 $F\\left(\\frac{a}{2}\\right) = \\frac{a^2}{4} + 5$이므로\n$$9 < \\frac{a^2}{4} + 5 < 27 \\implies 4 < \\frac{a^2}{4} < 22 \\implies 16 < a^2 < 88$$\n이다. 이를 만족하는 자연수 $a$는 $5, 6, 7, 8, 9$이므로 모든 자연수 $a$의 값의 합은\n$$5 + 6 + 7 + 8 + 9 = 35$$\n이다. 정답은 ⑤이다.",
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
    "difficultyReason": "절댓값 이차함수 진수가 3의 거듭제곱이 되는 실근 개수를 포물선 최댓값 부등식으로 푸는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "t=|x|>=0으로 치환해 F(t)=3, 9, 27의 양근 개수로 실수 x가 6개인 꼭짓점 최댓값 범위를 구한다.",
    "decisiveStep": "F(0)=5에서 F(t)=3이 1개(x 2개)를 주므로 F(t)=9에서 2개(x 4개)를 얻도록 9 < F_max < 27을 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "2015 수학I 로그함수>로그함수의 활용>그래프 교점 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "given": [
        "로그함수",
        "절댓값"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "치환",
        "이차함수",
        "최댓값",
        "교점"
      ],
      "condition": [
        "실수",
        "자연수"
      ]
    },
    "hold": ""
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
    "conceptClusterKey": "H15-M1-02-COMMONLOG-TABLE",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMONLOG-TABLE"
    ],
    "content": "액체의 끓는 온도 $T\\,(^\\circ\\mathrm{C})$와 증기압력 $P\\,(\\mathrm{mmHg})$ 사이에 $\\log P = a + \\frac{b}{c+T}$ ($a, b, c$는 상수이고 $T > -c$)인 관계가 성립한다. 다음 표는 어떤 액체의 끓는 온도에 대한 증기압력을 나타낸 것이다.\n\n\n| 끓는 온도($^\\circ\\mathrm{C}$) | $0$ | $5$ | $10$ |\n| :---: | :---: | :---: | :---: |\n| 증기압력($\\mathrm{mmHg}$) | $4.5$ | $6.2$ | $8.5$ |\n\n\n이 표를 이용할 때, <보기>에서 옳은 것의 개수는? (단, $\\log 2 = 0.301$로 계산한다.)\n\n\n<보기>\nㄱ. $0.602 < a + \\frac{b}{c} < 0.699$\nㄴ. $b > 0$\nㄷ. $c > 0$\nㄹ. $P > 10^a$",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$0$"
    ],
    "answer": "②",
    "solution": "표에서 $T = 0$일 때 압력 $P$가 정의되므로 조건 $T > -c$에 대입하면 $0 > -c \\implies c > 0$이다. (ㄷ 참)\n또한 표에서 $T$가 $0, 5, 10$으로 증가할 때 $P$가 $4.5, 6.2, 8.5$로 증가하므로 $\\log P = a + \\frac{b}{c+T}$도 증가한다. $c + T > 0$이므로 $T$가 커지면 $\\frac{1}{c+T}$는 감소한다. 따라서 $a + \\frac{b}{c+T}$가 증가하려면 $b < 0$이어야 한다. (ㄴ 거짓)\n\n\n- ㄱ. $T = 0$일 때 $\\log 4.5 = a + \\frac{b}{c}$이다. $4 < 4.5 < 5$이므로\n$$\\log 4 = 2\\log 2 = 0.602 < \\log 4.5 < \\log 5 = 1 - \\log 2 = 0.699$$\n이다. 따라서 참이다.\n- ㄹ. $b < 0$이고 $c + T > 0$이므로 $\\frac{b}{c+T} < 0$이다. 따라서 $\\log P = a + \\frac{b}{c+T} < a \\implies P < 10^a$이다. (거짓)\n\n\n그러므로 옳은 것은 ㄱ, ㄷ의 $2$개이다. 정답은 ②이다.",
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
    "difficultyReason": "실생활 표 데이터에서 유리식 분수의 단조성과 상용로그 값 부등식을 함께 추론하는 문항이다.",
    "level": "상",
    "primaryMethod": "T=0 정의 조건으로 c>0을, T 증가 시 P 증가 단조성으로 b<0을 추론해 각 보기를 판정한다.",
    "decisiveStep": "T 증가 시 1/(c+T)가 감소하므로 전체가 증가하려면 b<0이어야 함을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I 로그>상용로그>상용로그표·자릿수 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "상용로그",
        "등식"
      ],
      "goal": [
        "개수",
        "판정"
      ],
      "method": [
        "상용로그",
        "대소비교"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-COMMONLOG-HALFLIFE",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMONLOG-HALFLIFE"
    ],
    "content": "어떤 양이 처음 값의 절반이 되는 데 걸리는 시간을 반감기라 한다. 방사성 동위원소 ${}^{14}\\mathrm{C}$의 반감기는 $5700$년이다. 어느 지층에서 발굴된 나무 조각의 ${}^{14}\\mathrm{C}$의 양을 재어보니 남아 있는 양이 원래 양의 $20\\%$이었을 때, 이 지층은 몇 년 전의 지층인가? (단, $\\log 2 = 0.3$으로 계산한다.)",
    "choices": [
      "$11400$년",
      "$12000$년",
      "$12600$년",
      "$13300$년",
      "$14000$년"
    ],
    "answer": "④",
    "solution": "반감기가 $5700$년이므로 $t$년 후 남아 있는 양의 비율은 $\\left(\\frac{1}{2}\\right)^{\\frac{t}{5700}}$이다.\n남아 있는 양이 원래 양의 $20\\%$이므로\n$$\\left(\\frac{1}{2}\\right)^{\\frac{t}{5700}} = 0.2 = \\frac{1}{5}$$\n이다. 양변에 상용로그를 취하면\n$$\\begin{aligned}\n\\frac{t}{5700}\\log\\frac{1}{2} &= \\log\\frac{1}{5} \\\\\n\\frac{t}{5700}(-\\log 2) &= -(1 - \\log 2) \\\\\n\\frac{t}{5700}(-0.3) &= -0.7 \\\\\nt &= 5700 \\times \\frac{7}{3} = 1900 \\times 7 = 13300\n\\end{aligned}$$\n이다. 따라서 $13300$년 전의 지층이다. 정답은 ④이다.",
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
    "difficultyReason": "반감기 지수 방정식에 상용로그를 적용해 경과 연수를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "반감기 모델 (1/2)^(t/5700)=0.2에 상용로그를 취해 log 5 = 1-log 2 = 0.7로 t를 구한다.",
    "decisiveStep": "log 0.2 = -(1 - log 2) = -0.7로 변환하여 t=5700*(7/3)을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I 로그>상용로그>상용로그표·자릿수 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "지수방정식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "상용로그",
        "지수방정식"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "conceptClusterKey": "H15-M1-04-LOGFUNC-DIAMETER",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGFUNC-DIAMETER"
    ],
    "content": "$a > 1$인 실수 $a$에 대하여 곡선 $y = \\log_a x$와 원 $C: \\left(x - \\frac{17}{8}\\right)^2 + y^2 = \\frac{289}{64}$의 두 교점을 양 끝점으로 하는 선분이 원 $C$의 지름일 때, $a$의 값은?",
    "choices": [
      "$4$",
      "$\\frac{7}{2}$",
      "$3$",
      "$\\frac{9}{2}$",
      "$5$"
    ],
    "answer": "①",
    "solution": "원 $C$의 중심은 $\\left(\\frac{17}{8}, 0\\right)$이다. 두 교점 $\\mathrm{P}(x_1, y_1)$, $\\mathrm{Q}(x_2, y_2)$ ($x_1 < x_2$)를 이은 선분이 원 $C$의 지름이므로 선분 $\\mathrm{PQ}$의 중점이 원의 중심이다.\n$$\\frac{x_1 + x_2}{2} = \\frac{17}{8} \\implies x_1 + x_2 = \\frac{17}{4}, \\quad \\frac{y_1 + y_2}{2} = 0 \\implies y_1 + y_2 = 0$$\n두 점이 곡선 $y = \\log_a x$ 위에 있으므로\n$$y_1 + y_2 = \\log_a x_1 + \\log_a x_2 = \\log_a(x_1 x_2) = 0 \\implies x_1 x_2 = 1$$\n이다. 따라서 $x_1, x_2$는 이차방정식 $t^2 - \\frac{17}{4}t + 1 = 0$, 즉 $4t^2 - 17t + 4 = (4t-1)(t-4) = 0$의 두 근이므로 $x_1 = \\frac{1}{4}$, $x_2 = 4$이다.\n\n\n점 $\\mathrm{Q}(4, y_2)$가 원 $C$ 위의 점이고 $a > 1$이므로 $y_2 = \\log_a 4 > 0$이다. 원의 방정식에 $x = 4$를 대입하면\n$$\\left(4 - \\frac{17}{8}\\right)^2 + y_2^2 = \\frac{289}{64} \\implies \\frac{225}{64} + y_2^2 = \\frac{289}{64} \\implies y_2^2 = 1$$\n이므로 $y_2 = 1$이다. 따라서 $\\log_a 4 = 1$, 즉 $a = 4$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그곡선과 원의 두 교점이 지름을 이룰 때 밑 a를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "원 (x-17/8)^2+y^2=(17/8)^2 중심 (17/8, 0)",
        "곡선 y=log_a(x)",
        "지름 양 끝점 P, Q 및 중점 (17/8, 0) 표시"
      ],
      "reason": "두 교점 P, Q의 중점이 원의 중심 (17/8, 0)이 됨을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 지름 중점 조건과 로그의 합 성질을 결합해 교점과 밑 a를 찾는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "원의 중심이 지름 양 끝 교점의 중점임을 이용해 x_1+x_2=17/4, y_1+y_2=0에서 x_1x_2=1을 구한다.",
    "decisiveStep": "y_1+y_2=log_a(x_1x_2)=0으로부터 x_1x_2=1을 끌어내 이차방정식으로 교점 좌표를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "2015 수학I 로그함수>로그함수의 활용>그래프 교점 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
        "로그",
        "중점",
        "이차방정식"
      ],
      "condition": [
        "실수",
        "범위"
      ]
    },
    "hold": ""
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
    "conceptClusterKey": "H15-M1-05-CIRCLE-SIN-TELESCOPE",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-CIRCLE-SIN-TELESCOPE"
    ],
    "content": "$5$ 이상의 자연수 $n$에 대하여 원 $(x-n)^2 + (y-n)^2 = 2$ 위의 점 $\\mathrm{P}_n$에서 원 $x^2 + y^2 = 2$에 그은 접선의 접점을 $\\mathrm{A}$라 하자. $\\sin(\\angle \\mathrm{AP}_n\\mathrm{O})$의 최댓값과 최솟값의 곱을 $f(n)$이라 할 때, $f(5) + f(7) + f(9) + \\cdots + f(19) = \\frac{q}{p}$이다. $p + q$의 값은? (단, $\\mathrm{O}$는 원점이고, $p, q$는 서로소인 두 자연수이다.)",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "③",
    "solution": "접점 $\\mathrm{A}$에서 $\\mathrm{OA} \\perp \\mathrm{AP}_n$이고 $\\overline{\\mathrm{OA}} = \\sqrt{2}$이므로 직각삼각형 $\\mathrm{OAP}_n$에서\n$$\\sin(\\angle \\mathrm{AP}_n\\mathrm{O}) = \\frac{\\overline{\\mathrm{OA}}}{\\overline{\\mathrm{OP}_n}} = \\frac{\\sqrt{2}}{\\overline{\\mathrm{OP}_n}}$$\n이다. 점 $\\mathrm{P}_n$은 중심이 $\\mathrm{C}_n(n, n)$이고 반지름의 길이가 $\\sqrt{2}$인 원 위의 점이므로 $\\overline{\\mathrm{OC}_n} = \\sqrt{2}n$에서 $\\overline{\\mathrm{OP}_n}$의 최솟값과 최댓값은 각각\n$$\\sqrt{2}n - \\sqrt{2} = \\sqrt{2}(n-1), \\quad \\sqrt{2}n + \\sqrt{2} = \\sqrt{2}(n+1)$$\n이다. 따라서 $\\sin(\\angle \\mathrm{AP}_n\\mathrm{O})$의 최댓값은 $\\frac{1}{n-1}$, 최솟값은 $\\frac{1}{n+1}$이므로\n$$f(n) = \\frac{1}{(n-1)(n+1)} = \\frac{1}{2}\\left(\\frac{1}{n-1} - \\frac{1}{n+1}\\right)$$\n이다. 홀수 $n = 5, 7, 9, \\ldots, 19$에 대하여 합을 구하면\n$$\\begin{aligned}\nf(5) + f(7) + \\cdots + f(19) &= \\frac{1}{2}\\left\\{\\left(\\frac{1}{4} - \\frac{1}{6}\\right) + \\left(\\frac{1}{6} - \\frac{1}{8}\\right) + \\cdots + \\left(\\frac{1}{18} - \\frac{1}{20}\\right)\\right\\} \\\\\n&= \\frac{1}{2}\\left(\\frac{1}{4} - \\frac{1}{20}\\right) = \\frac{1}{2} \\times \\frac{4}{20} = \\frac{1}{10}\n\\end{aligned}$$\n이다. $p = 10$, $q = 1$은 서로소이므로 $p + q = 10 + 1 = 11$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 밖의 원 위의 점에서 그은 접선의 사인값 최댓값·최솟값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_TANGENT",
      "elements": [
        "원 x^2+y^2=2 (중심 O, 반지름 sqrt(2))",
        "원 (x-n)^2+(y-n)^2=2 (중심 C(n,n))",
        "접점 A 및 직각삼각형 OAP_n (∠OAP_n=90°)"
      ],
      "reason": "중심 거리 OC=n*sqrt(2)와 직각삼각형 OAP_n의 비로 sin(∠AP_nO)의 최대·최소를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 위의 점 거리 최대·최소, 접선 직각삼각형 삼각비, 부분분수 망원합을 종합하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "직각삼각형 OAP_n에서 sin(∠AP_n O)=sqrt(2)/OP_n의 최대·최소를 구한 뒤 부분분수 망원합으로 계산한다.",
    "decisiveStep": "f(n)=1/((n-1)(n+1))을 부분분수 분해해 홀수 항의 망원합을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "2015 수학I 삼각함수>삼각함수의 뜻>삼각함수 값 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "given": [
        "원",
        "접선"
      ],
      "goal": [
        "합",
        "최댓값",
        "최솟값"
      ],
      "method": [
        "삼각비",
        "부분분수",
        "거리"
      ],
      "condition": [
        "자연수",
        "서로소"
      ]
    },
    "hold": ""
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
    "conceptClusterKey": "H15-M1-01-RADICAL-EXP-EQ",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-EXP-EQ"
    ],
    "content": "서답형 1. (서술형) $a > 0$, $a \\ne 1$인 실수 $a$에 대하여 $\\left(\\sqrt[5]{a^3}\\right)^2 = \\sqrt[3]{a\\sqrt{a^k}}$일 때, 유리수 $k$에 대하여 $15k$의 값을 구하는 풀이 과정과 답을 서술하시오.",
    "choices": [],
    "answer": "$78$",
    "solution": "$a > 0$, $a \\ne 1$이므로 양변을 밑이 $a$인 유리수 지수 꼴로 나타내면 다음과 같다.\n$$\\begin{aligned}\n(\\text{좌변}) &= \\left(a^{\\frac{3}{5}}\\right)^2 = a^{\\frac{6}{5}} \\\\\n(\\text{우변}) &= \\left(a \\cdot a^{\\frac{k}{2}}\\right)^{\\frac{1}{3}} = \\left(a^{1 + \\frac{k}{2}}\\right)^{\\frac{1}{3}} = a^{\\frac{1}{3} + \\frac{k}{6}}\n\\end{aligned}$$\n밑이 같고 $a > 0, a \\ne 1$이므로 지수를 비교하면\n$$\\frac{6}{5} = \\frac{1}{3} + \\frac{k}{6} \\implies \\frac{k}{6} = \\frac{6}{5} - \\frac{1}{3} = \\frac{13}{15} \\implies k = \\frac{78}{15} = \\frac{26}{5}$$\n이다. 따라서 $15k = 15 \\times \\frac{26}{5} = 78$이다.",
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
    "difficultyReason": "중첩된 거듭제곱근을 유리수 지수로 고쳐 일차방정식을 푸는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "양변의 거듭제곱근을 밑 a의 유리수 지수로 정리해 지수 등식 6/5 = 1/3 + k/6을 푼다.",
    "decisiveStep": "중첩 근호 sqrt[3](a*sqrt(a^k))를 a^(1/3 + k/6)으로 변환하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I 지수>지수의 확장>유리수 지수 (RPM_ONLY)"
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
        "양수",
        "유리수"
      ]
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-03-EXPFUNC-SQUARE",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-SQUARE"
    ],
    "content": "서답형 2. (서술형) 함수 $y = 2^{-x}$의 그래프 위의 점 $\\mathrm{A}$에 대하여 점 $\\mathrm{A}$에서 $x$축에 내린 수선의 발을 $\\mathrm{B}$라 하자. 선분 $\\mathrm{AB}$를 한 변으로 하고 $x$축 위의 점 $\\mathrm{C}$의 $x$좌표가 점 $\\mathrm{B}$의 $x$좌표보다 작도록 정사각형 $\\mathrm{ABCD}$를 그린다. 직선 $\\mathrm{CD}$와 함수 $y = 2^{-x}$의 그래프가 만나는 점을 $\\mathrm{E}$라 하고, 삼각형 $\\mathrm{EDA}$의 넓이를 $S_1$, 정사각형 $\\mathrm{ABCD}$의 넓이를 $S_2$라 하자. $2S_2 = 3S_1$일 때, 점 $\\mathrm{A}$의 $x$좌표는 $\\log_2(\\log_a 2)$이다. $a$의 값을 구하는 풀이 과정과 답을 서술하시오.",
    "choices": [],
    "answer": "$\\frac{7}{3}$",
    "solution": "점 $\\mathrm{A}$의 $x$좌표를 $t$, $y$좌표를 $h$라 하면 $h = 2^{-t} > 0$이다.\n정사각형 $\\mathrm{ABCD}$의 한 변의 길이가 $h$이고 점 $\\mathrm{C}$의 $x$좌표가 점 $\\mathrm{B}(t, 0)$보다 작으므로\n$$\\mathrm{B}(t, 0), \\quad \\mathrm{C}(t-h, 0), \\quad \\mathrm{D}(t-h, h)$$\n이다. 점 $\\mathrm{E}$는 직선 $\\mathrm{CD}$ ($x = t-h$)와 곡선 $y = 2^{-x}$의 교점이므로 점 $\\mathrm{E}$의 $y$좌표는\n$$2^{-(t-h)} = 2^{-t} \\cdot 2^h = h \\cdot 2^h$$\n이다. ($2^h > 1$이므로 $\\overline{\\mathrm{DE}} = h \\cdot 2^h - h = h(2^h - 1)$이다.)\n\n\n따라서 정사각형과 삼각형의 넓이는 각각\n$$S_2 = h^2, \\quad S_1 = \\frac{1}{2} \\cdot \\overline{\\mathrm{AD}} \\cdot \\overline{\\mathrm{DE}} = \\frac{1}{2} h \\cdot h(2^h - 1) = \\frac{1}{2}h^2(2^h - 1)$$\n이다. 조건 $2S_2 = 3S_1$에 대입하고 $h^2 > 0$으로 양변을 나누면\n$$2h^2 = \\frac{3}{2}h^2(2^h - 1) \\implies 2^h - 1 = \\frac{4}{3} \\implies 2^h = \\frac{7}{3} \\implies h = \\log_2\\frac{7}{3}$$\n이다. 한편 $2^{-t} = h$에서 $-t = \\log_2 h$이므로\n$$t = -\\log_2 h = \\log_2 \\frac{1}{h} = \\log_2 \\left(\\frac{1}{\\log_2 \\frac{7}{3}}\\right) = \\log_2\\left(\\log_{\\frac{7}{3}} 2\\right)$$\n이다. 따라서 $a = \\frac{7}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수곡선 위의 점과 x축 수선의 발로 만든 정사각형 넓이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "감소곡선 y=2^(-x)",
        "점 A(t, 2^(-t))와 수선의 발 B(t, 0)",
        "정사각형 ABCD (C가 B 왼쪽) 및 직각 표식"
      ],
      "reason": "정사각형 ABCD의 한 변의 길이 h=2^(-t)와 꼭짓점 좌표를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 위 도형 좌표화와 넓이비 방정식, 로그 밑변환 역수 표현을 결합한 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "A(t, h)에서 정사각형 넓이 h^2과 삼각형 넓이 (1/2)h^2(2^h-1)을 세워 2^h=7/3을 구한 뒤 밑변환으로 a를 찾는다.",
    "decisiveStep": "2S_2=3S_1에서 h^2이 소거되어 h=log_2(7/3)을 얻고 1/h=log_(7/3) 2로 변환하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "2015 수학I 지수함수>지수함수의 활용>그래프 교점 (DIRECT_BINDING_GAP)"
    },
    "crossConceptKeys": [],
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
        "매개변수"
      ],
      "method": [
        "정사각형",
        "삼각형",
        "넓이",
        "밑변환"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP: RPM_PRIMARY_MIGRATION_GAP (exact curriculum+L1+L2 binding 없음)"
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
    "conceptClusterKey": "H15-M1-05-TRIG-MAX",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-MAX"
    ],
    "content": "서답형 3. (서술형) 원점 $\\mathrm{O}$와 곡선 $y = \\frac{5}{x}$ ($x > 0$) 위의 점 $\\mathrm{P}$에 대하여 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 할 때, $\\sin\\theta + \\cos\\theta$의 최댓값을 구하는 풀이 과정과 답을 서술하시오.",
    "choices": [],
    "answer": "$\\sqrt{2}$",
    "solution": "곡선 $y = \\frac{5}{x}$ ($x > 0$) 위의 점 $\\mathrm{P}(x, y)$는 $x > 0, y > 0$이므로 제$1$사분면 위의 점이고, $0 < \\theta < \\frac{\\pi}{2}$이다.\n먼저 임의의 각 $\\theta$에 대하여 $(\\sin\\theta - \\cos\\theta)^2 \\ge 0$이므로\n$$\\sin^2\\theta + \\cos^2\\theta \\ge 2\\sin\\theta\\cos\\theta \\implies 2\\sin\\theta\\cos\\theta \\le 1$$\n이다. 따라서\n$$(\\sin\\theta + \\cos\\theta)^2 = \\sin^2\\theta + \\cos^2\\theta + 2\\sin\\theta\\cos\\theta = 1 + 2\\sin\\theta\\cos\\theta \\le 2$$\n이고 $\\sin\\theta + \\cos\\theta > 0$이므로 $\\sin\\theta + \\cos\\theta \\le \\sqrt{2}$이다.\n\n\n등호는 $\\sin\\theta = \\cos\\theta$ ($0 < \\theta < \\frac{\\pi}{2}$), 즉 $\\theta = \\frac{\\pi}{4}$일 때 성립하며, 실제로 곡선 $y = \\frac{5}{x}$ 위의 점 $\\mathrm{P}(\\sqrt{5}, \\sqrt{5})$에서 동경 $\\mathrm{OP}$가 나타내는 각이 $\\theta = \\frac{\\pi}{4}$이므로 최댓값이 존재한다.\n\n\n따라서 $\\sin\\theta + \\cos\\theta$의 최댓값은 $\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "반비례 곡선 위의 점과 동경 OP의 삼각함수 합 최댓값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "제1사분면 곡선 y=5/x",
        "원점 O와 점 P(x, y) 동경 OP",
        "각 θ 및 수선의 발 표시"
      ],
      "reason": "제1사분면 위 동경 OP의 각 θ와 좌표 (x, 5/x)의 관계를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 합의 제곱 상한과 등호 성립 점의 존재성을 확인하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "제1사분면 동경에서 (sin theta + cos theta)^2 <= 2를 보이고 P(sqrt(5), sqrt(5))에서 등호 성립을 확인한다.",
    "decisiveStep": "(sin theta - cos theta)^2 >= 0을 이용해 최댓값 상한 sqrt(2)를 보이고 실제 점 존재를 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_IDENTITY_ROOT_FEASIBILITY",
      "why": "2015 수학I 삼각함수>삼각함수의 성질>삼각함수 관계 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "유리함수",
        "점"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "삼각함수의상호관계",
        "부등식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  }
];
