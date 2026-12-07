window.examTitle = "24_팔마고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "24_팔마고_1학기_중간_고2_수학I_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.8,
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
      "H15-M1-01-RADICAL-DEF"
    ],
    "content": "다음 설명 중 옳은 것은?",
    "choices": [
      "$16$의 제곱근은 $4$이다.",
      "$-13$의 다섯제곱근 중 실수인 것은 $-\\sqrt[5]{13}$이다.",
      "복소수 범위에서 방정식 $x^3=-64$의 해는 $-4$ 하나뿐이다.",
      "$\\sqrt[4]{625} = -5$",
      "$-10$의 네제곱근 중 실수인 것은 $-\\sqrt[4]{10}$이다."
    ],
    "answer": "②",
    "solution": "각 보기에서 거듭제곱근의 정의와 실수인 거듭제곱근의 개수를 확인한다.\n\n\n$$\\begin{aligned} \\text{① } & x^2 = 16 \\implies x = \\pm 4 \\quad (\\text{거짓}) \\ \\text{② } & 5\\text{는 홀수이므로 } (-\\sqrt[5]{13})^5 = -13 \\quad (\\text{참}) \\ \\text{③ } & x^3 + 64 = (x+4)(x^2-4x+16) = 0 \\implies x = -4, ; 2\\pm 2\\sqrt{3}i \\quad (\\text{거짓}) \\ \\text{④ } & \\sqrt[4]{625} = \\sqrt[4]{5^4} = 5 > 0 \\quad (\\text{거짓}) \\ \\text{⑤ } & 4\\text{는 짝수이고 } -10 < 0\\text{이므로 실수인 네제곱근은 } 0\\text{개} \\quad (\\text{거짓}) \\end{aligned}$$\n\n\n따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근과 $n$제곱근의 정의 및 실근 개수 판별만으로 즉시 답이 결정되는 1단계 문항이다.",
    "primaryMethod": "방정식 $x^2=16$, $x^3=-64$의 근과 홀수·짝수 거듭제곱근의 실수 존재 조건을 비교하여 참인 진술을 판별한다.",
    "decisiveStep": "홀수 제곱근 $-\\sqrt[5]{13}$의 실수 유일성과 음수의 짝수 제곱근 부재를 구분하는 단계",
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
        "판정"
      ],
      "method": [
        "거듭제곱근"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY: H2-M1-RPM-001 ACTIVE PT/TPL 키 미확정",
    "rpmPrimaryRecordId": "H2-M1-RPM-001",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.9,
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
      "H15-M1-04-LOGFUNC-PROP"
    ],
    "content": "다음 중 함수 $y = \\log_5 \\frac{1}{5}(x-3)$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "정의역은 ${x \\mid x > 3}$이다.",
      "그래프의 점근선은 직선 $x=3$이다.",
      "그래프는 점 $(8, 0)$을 지난다.",
      "$y=\\log_{\\frac{1}{5}} x$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 그래프이다. (단, $m, n$은 상수)",
      "$x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "④",
    "solution": "주어진 함수를 로그의 성질로 변형한다.\n\n\n$$\\begin{aligned} y &= \\log_5 \\left(\\frac{x-3}{5}\\right) = \\log_5 (x-3) - 1 \\end{aligned}$$\n\n\n각 성질을 확인하면 다음과 같다.\n\n\n$$\\begin{aligned} \\text{① 진수 조건: } & x - 3 > 0 \\iff x > 3 \\quad (\\text{참}) \\ \\text{② 점근선: } & x = 3 \\quad (\\text{참}) \\ \\text{③ } x = 8 \\text{일 때: } & y = \\log_5 (8-3) - 1 = 1 - 1 = 0 \\quad (\\text{참}) \\ \\text{④ 밑 비교: } & y = \\log_5(x-3)-1\\text{은 증가함수, } y = \\log_{\\frac{1}{5}} x = -\\log_5 x\\text{는 감소함수} \\ & \\text{평행이동은 증감을 바꾸지 못하므로 겹칠 수 없다.} \\quad (\\text{거짓}) \\ \\text{⑤ } & \\text{밑이 } 5 > 1\\text{이므로 } x\\text{가 증가하면 } y\\text{도 증가한다.} \\quad (\\text{참}) \\end{aligned}$$\n\n\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그식의 상수항 분리를 거쳐 정의역, 점근선, 평행이동 불변 성질을 함께 판별하는 기본 문항이다.",
    "primaryMethod": "식 $y=\\log_5\\frac{1}{5}(x-3)$을 $\\log_5(x-3)-1$로 변형한 뒤 정의역, 점근선, 지나는 점 및 밑이 $\\frac{1}{5}$인 함수와의 평행이동 가능 여부를 판별한다.",
    "decisiveStep": "밑이 $5>1$인 증가함수는 밑이 $\\frac{1}{5}<1$인 감소함수의 평행이동으로 얻을 수 없음을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "성질 판별"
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
        "로그함수",
        "평행이동",
        "점근선",
        "정의역"
      ],
      "condition": []
    },
    "hold": "BINDING_GAP: H2-M1-RPM-021 high2-math1-algebra.json subUnitKey null",
    "rpmPrimaryRecordId": "H2-M1-RPM-021",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 4,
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
      "H15-M1-03-EXPFUNC-MAXMIN"
    ],
    "content": "정의역이 ${x \\mid -3 \\le x \\le 1}$인 함수 $y=2^{x+3}+4$는 $x=p$일 때 최솟값 $m$을 갖는다. 이때 $p+m$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$5$",
      "$8$"
    ],
    "answer": "②",
    "solution": "함수 $y = 2^{x+3} + 4$는 밑이 $2 > 1$이므로 증가함수이다.\n\n\n따라서 닫힌구간 $-3 \\le x \\le 1$에서 최솟값은 $x = -3$일 때 갖는다.\n\n\n$$\\begin{aligned} p &= -3 \\\\ m &= 2^{-3+3} + 4 = 2^0 + 4 = 1 + 4 = 5 \\ p + m &= -3 + 5 = 2 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증가하는 지수함수의 닫힌구간 왼쪽 끝점 대입만으로 최솟값과 좌표를 구하는 1단계 문항이다.",
    "primaryMethod": "밑이 $2>1$인 지수함수 $y=2^{x+3}+4$의 단조 증가성을 이용해 구간 $[-3,1]$의 왼쪽 끝점 $x=-3$에서 최솟값을 구한다.",
    "decisiveStep": "$x=-3$에서 최솟값 $m=2^0+4=5$를 얻어 $p+m=2$를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 최대·최소",
      "l4": "구간 최솟값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "정의역"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "최솟값"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY: H2-M1-RPM-015 high2-math1-algebra.json subUnitKey null",
    "rpmPrimaryRecordId": "H2-M1-RPM-019",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_PARAMETER_MODEL",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 4.1,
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
      "H15-M1-05-GENERAL-ANGLE-RADIAN"
    ],
    "content": "다음 <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기> ㄱ. $\\frac{7}{6}\\pi = 210^\\circ$ ㄴ. 시초선 $\\mathrm{OX}$를 고정된 것으로 생각할 때, 동경 $\\mathrm{OP}$의 위치가 정해지면 $\\angle \\mathrm{XOP}$의 크기는 유일하게 결정된다. ㄷ. $\\theta = 360^\\circ \\times n + 310^\\circ$ ($n$은 정수)는 제$4$사분면의 각이다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "각 보기의 참·거짓을 판별한다.\n\n\n$$\\begin{aligned} \\text{ㄱ. } & \\frac{7}{6}\\pi \\times \\frac{180^\\circ}{\\pi} = 210^\\circ \\quad (\\text{참}) \\ \\text{ㄴ. } & \\text{동경 } \\mathrm{OP}\\text{의 위치가 같아도 회전 바퀴 수 } n\\text{에 따라 } \\angle \\mathrm{XOP} = 360^\\circ \\times n + \\alpha\\text{로 무수히 많다.} \\quad (\\text{거짓}) \\ \\text{ㄷ. } & 270^\\circ < 310^\\circ < 360^\\circ\\text{이므로 동경은 제}4\\text{사분면에 있다.} \\quad (\\text{참}) \\end{aligned}$$\n\n\n따라서 옳은 것은 ㄱ, ㄷ이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법 환산, 일반각의 정의, 사분면 판별 등 세 가지 기초 개념의 참·거짓을 함께 확인하는 문항이다.",
    "primaryMethod": "호도법 $\\frac{7}{6}\\pi$의 육십분법 변환, 일반각의 비유일성, $310^\\circ$의 사분면 위치를 차례로 판별한다.",
    "decisiveStep": "동경의 위치가 고정되어도 회전수 $n$에 의해 각의 크기는 유일하지 않음을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "사분면 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "일반각",
        "호도법"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "변환",
        "일반각"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY: H2-M1-RPM-031 ACTIVE PT/TPL 키 미확정",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_RADIAN_DEGREE_QUADRANT_JUDGMENT",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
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
    "content": "$\\log_{(x+3)} (56-x-x^2)$이 정의되도록 하는 정수 $x$의 개수는?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "②",
    "solution": "로그 $\\log_{(x+3)} (56-x-x^2)$이 정의되려면 밑 조건과 진수 조건을 모두 만족해야 한다.\n\n\n$$\\begin{aligned} \\text{밑 조건: } & x + 3 > 0 \\text{이고 } x + 3 \\ne 1 \\implies x > -3, ; x \\ne -2 \\ \\text{진수 조건: } & 56 - x - x^2 > 0 \\implies x^2 + x - 56 < 0 \\ & (x+8)(x-7) < 0 \\implies -8 < x < 7 \\end{aligned}$$\n\n\n두 조건의 공통 범위는 $-3 < x < 7$ ($x \\ne -2$)이므로 이를 만족시키는 정수 $x$는\n\n\n$$x = -1, ; 0, ; 1, ; 2, ; 3, ; 4, ; 5, ; 6$$\n\n\n의 $8$개이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 밑 조건과 이차식 진수 조건을 동시에 연립해 예외값 $x=-2$를 걸러내는 표준 문항이다.",
    "primaryMethod": "밑 조건($x+3>0, x+3\\ne 1$)과 이차부등식 형태의 진수 조건($(x+8)(x-7)<0$)을 연립해 정수 해의 개수를 구한다.",
    "decisiveStep": "공통 범위 $-3<x<7$에서 밑이 $1$이 되는 $x=-2$를 제외해 $8$개를 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 정의",
      "l4": "밑·진수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "이차부등식",
        "연립부등식"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-008",
    "problemTypeKey": "PT_LOG_DOMAIN_ELIGIBILITY",
    "templateKey": "TPL_LOG_BASE_ARGUMENT_INTEGER_DOMAIN",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 4.3,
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
      "H15-M1-01-EXP-RECIPROCAL"
    ],
    "content": "세 양수 $a, b, c$가 $a^x = b^{2y} = c^{4z} = 3$, $abc = 27$을 만족시킬 때, $\\frac{4}{x} + \\frac{2}{y} + \\frac{1}{z}$의 값은?",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "주어진 식에서 $a, b, c$를 각각 $3$의 거듭제곱으로 나타낸다. ($xyz \\ne 0$)\n\n\n$$\\begin{aligned} a &= 3^{\\frac{1}{x}}, \\quad b = 3^{\\frac{1}{2y}}, \\quad c = 3^{\\frac{1}{4z}} \\\\ abc &= 3^{\\frac{1}{x} + \\frac{1}{2y} + \\frac{1}{4z}} = 27 = 3^3 \\end{aligned}$$\n\n\n지수를 비교하면 다음과 같다.\n\n\n$$\\begin{aligned} \\frac{1}{x} + \\frac{1}{2y} + \\frac{1}{4z} &= 3 \\ \\frac{4}{x} + \\frac{2}{y} + \\frac{1}{z} &= 4 \\times 3 = 12 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 양수를 공통 밑 $3$으로 통일해 지수의 역수 합을 구하는 표준 지수법칙 문항이다.",
    "primaryMethod": "$a^x=b^{2y}=c^{4z}=3$에서 $a, b, c$를 $3$의 거듭제곱으로 바꾼 뒤 $abc=27$에 대입해 지수의 합을 구한다.",
    "decisiveStep": "$\\frac{1}{x}+\\frac{1}{2y}+\\frac{1}{4z}=3$의 양변에 $4$를 곱해 $12$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "지수법칙 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수",
        "곱"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-005",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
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
      "H15-M1-02-LOG-BASE-SUM"
    ],
    "content": "$x = \\log_5 7 + \\log_{25} 9$일 때, $5^x$의 값은?",
    "choices": [
      "$16$",
      "$19$",
      "$21$",
      "$28$",
      "$63$"
    ],
    "answer": "③",
    "solution": "밑이 $25 = 5^2$인 로그를 밑이 $5$인 로그로 정리한다.\n\n\n$$\\begin{aligned} x &= \\log_5 7 + \\log_{5^2} 3^2 \\\\ &= \\log_5 7 + \\frac{2}{2}\\log_5 3 \\\\ &= \\log_5 (7 \\times 3) = \\log_5 21 \\end{aligned}$$\n\n\n따라서 $5^x = 5^{\\log_5 21} = 21$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑의 거듭제곱 성질을 이용해 밑을 $5$로 맞추고 로그의 합을 계산하는 기본 문항이다.",
    "primaryMethod": "$\\log_{25} 9 = \\log_5 3$으로 밑을 통일해 $x=\\log_5 21$을 구한 뒤 $5^x$의 값을 계산한다.",
    "decisiveStep": "밑 변환 $\\log_{5^2} 3^2 = \\log_5 3$으로 단일 로그 $\\log_5 21$로 합치는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "로그",
        "밑변환"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-010",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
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
      "H15-M1-02-LOG-TELESCOPING"
    ],
    "content": "함수 $f(x) = \\log_2 \\left(1 + \\frac{1}{x+4}\\right)$에서 $$f(1) + f(2) + f(3) + \\cdots + f(n) = 3$$ 을 만족시키는 자연수 $n$의 값은?",
    "choices": [
      "$35$",
      "$36$",
      "$37$",
      "$38$",
      "$40$"
    ],
    "answer": "①",
    "solution": "$f(x)$의 진수를 통분한 뒤 로그의 덧셈을 곱셈으로 바꾼다.\n\n\n$$\\begin{aligned} f(x) &= \\log_2 \\left(\\frac{x+5}{x+4}\\right) \\ \\sum_{k=1}^{n} f(k) &= \\log_2 \\left(\\frac{6}{5} \\cdot \\frac{7}{6} \\cdot \\frac{8}{7} \\cdots \\frac{n+5}{n+4}\\right) \\\\ &= \\log_2 \\left(\\frac{n+5}{5}\\right) = 3 \\end{aligned}$$\n\n\n따라서\n\n\n$$\\begin{aligned} \\frac{n+5}{5} &= 2^3 = 8 \\ n + 5 &= 40 \\implies n = 35 \\end{aligned}$$\n\n\n정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 진수를 통분한 뒤 $n$항의 로그 합을 연쇄 약분해 방정식을 푸는 3단계 문항이다.",
    "primaryMethod": "진수 $1+\\frac{1}{x+4}$를 $\\frac{x+5}{x+4}$로 통분해 로그의 합을 진수의 망원곱 $\\frac{n+5}{5}$로 축약한다.",
    "decisiveStep": "망원 약분 결과 $\\log_2\\frac{n+5}{5}=3$에서 $n=35$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그의 덧셈·망원곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "함수",
        "급수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "로그",
        "소거"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_TELESCOPING",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.5,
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
      "H15-M1-01-EXP-DIOPHANTINE"
    ],
    "content": "$2$ 이상의 두 자연수 $m$, $n$에 대하여 등식 $$\\sqrt[m]{16} \\times \\sqrt[n]{2} = \\sqrt{2}$$ 가 성립할 때, $m-n$의 최솟값은?",
    "choices": [
      "$3$",
      "$0$",
      "$-3$",
      "$-6$",
      "$-9$"
    ],
    "answer": "⑤",
    "solution": "주어진 등식의 양변을 밑이 $2$인 유리수 지수로 나타낸다.\n\n\n$$\\begin{aligned} 2^{\\frac{4}{m}} \\times 2^{\\frac{1}{n}} &= 2^{\\frac{1}{2}} \\ \\frac{4}{m} + \\frac{1}{n} &= \\frac{1}{2} \\end{aligned}$$\n\n\n$n$을 $m$에 대한 식으로 정리하면 다음과 같다.\n\n\n$$\\begin{aligned} \\frac{1}{n} &= \\frac{1}{2} - \\frac{4}{m} = \\frac{m-8}{2m} \\\\ n &= \\frac{2m}{m-8} = 2 + \\frac{16}{m-8} \\end{aligned}$$\n\n\n$m, n$이 $2$ 이상의 자연수이므로 $m - 8$은 $16$의 양의 약수여야 한다.\n\n\n$$\\begin{aligned} m - 8 = 1 &\\implies m = 9, ; n = 18 \\implies m - n = -9 \\ m - 8 = 2 &\\implies m = 10, ; n = 10 \\implies m - n = 0 \\ m - 8 = 4 &\\implies m = 12, ; n = 6 \\implies m - n = 6 \\ m - 8 = 8 &\\implies m = 16, ; n = 4 \\implies m - n = 12 \\ m - 8 = 16 &\\implies m = 24, ; n = 3 \\implies m - n = 21 \\end{aligned}$$\n\n\n따라서 $m-n$의 최솟값은 $-9$이고, 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 지수 등식을 분수형 부정방정식으로 변형하고 16의 양의 약수를 전수 조사해 최솟값을 찾는 심화 문항이다.",
    "primaryMethod": "거듭제곱근을 유리수 지수 방정식 $\\frac{4}{m}+\\frac{1}{n}=\\frac{1}{2}$로 바꾼 뒤 $n=2+\\frac{16}{m-8}$에서 약수 조건으로 $(m,n)$을 구한다.",
    "decisiveStep": "$m-8$이 $16$의 양의 약수임을 이용해 $m=9, n=18$일 때 $m-n=-9$가 최소임을 찾는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근의 성질",
      "l4": "부정방정식"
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
        "최솟값"
      ],
      "method": [
        "부정방정식",
        "약수"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_ROOT_INTEGER_FEASIBILITY",
    "templateKey": "TPL_ROOT_INTEGER_FEASIBILITY_EXPONENT",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-ORDER"
    ],
    "content": "$1$이 아닌 두 양수 $a, b$에 대하여 두 함수 $f(x)=a^x$, $g(x)=b^x$가 음수 $m$에 대하여 $f(m) < g(m)$을 만족시킬 때, 옳은 것만을 <보기>에서 있는 대로 고른 것은?\n\n\n<보기> ㄱ. $a > 1$이면 $b > 1$이다. ㄴ. $b > 1$이면 $a > 1$이다. ㄷ. $ab < 1$이면 $0 < b < 1$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "음수 $m$에 대하여 $a^m < b^m$이므로 $-m > 0$을 이용해 양변을 비교하면\n\n\n$$\\begin{aligned} \\left(\\frac{1}{a}\\right)^{-m} < \\left(\\frac{1}{b}\\right)^{-m} &\\iff \\frac{1}{a} < \\frac{1}{b} \\iff a > b > 0 \\end{aligned}$$\n\n\n즉 $a > b > 0$ ($a \\ne 1, b \\ne 1$)이다. 각 보기를 판별하면 다음과 같다.\n\n\n$$\\begin{aligned} \\text{ㄱ. } & a = 2, ; b = \\frac{1}{2}\\text{이면 } a > b\\text{이고 } a > 1\\text{이지만 } b < 1\\text{이다.} \\quad (\\text{거짓}) \\ \\text{ㄴ. } & b > 1\\text{이고 } a > b\\text{이므로 } a > 1\\text{이다.} \\quad (\\text{참}) \\ \\text{ㄷ. } & \\text{만약 } b > 1\\text{이면 } a > b > 1\\text{이므로 } ab > 1\\text{이 되어 모순이다. 따라서 } 0 < b < 1\\text{이다.} \\quad (\\text{참}) \\end{aligned}$$\n\n\n따라서 옳은 것은 ㄴ, ㄷ이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 지수에서의 함숫값 비교로부터 밑의 대소 관계를 도출하고 3개 명제의 진위를 논증하는 3단계 문항이다.",
    "primaryMethod": "음수 $m$에 대한 부등식 $a^m<b^m$에서 밑의 대소 관계 $a>b>0$을 끌어낸 뒤 반례와 귀류법으로 각 보기를 판정한다.",
    "decisiveStep": "음의 지수 부등식 $a^m < b^m$ ($m<0$)이 $a > b$와 동치임을 이끌어 내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "밑의 대소 관계"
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
        "대소비교",
        "반례",
        "귀류법"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "BINDING_GAP: H2-M1-RPM-013 high2-math1-algebra.json subUnitKey null",
    "rpmPrimaryRecordId": "H2-M1-RPM-013",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.5,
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
      "H15-M1-05-SYMMETRIC-RAY"
    ],
    "content": "반지름의 길이가 $6$이고 중심각의 크기가 $\\theta$인 부채꼴이 있다. $\\theta$가 다음 <조건>을 만족시킬 때, 이 부채꼴의 호의 길이의 최댓값은?\n\n\n<조건> (가) $0 < \\theta < \\pi$ (나) 좌표평면에서 각 $\\theta$를 나타내는 동경과 $6\\theta$를 나타내는 동경이 $y$축에 대하여 대칭이다.",
    "choices": [
      "$\\frac{6}{7}\\pi$",
      "$\\frac{12}{7}\\pi$",
      "$\\frac{18}{7}\\pi$",
      "$\\frac{24}{7}\\pi$",
      "$\\frac{30}{7}\\pi$"
    ],
    "answer": "⑤",
    "solution": "두 동경 $\\theta$와 $6\\theta$가 $y$축에 대하여 대칭이므로 두 각의 합이 $(2n+1)\\pi$ ($n$은 정수)이다.\n\n\n$$\\begin{aligned} \\theta + 6\\theta &= (2n+1)\\pi \\ 7\\theta &= (2n+1)\\pi \\implies \\theta = \\frac{2n+1}{7}\\pi \\end{aligned}$$\n\n\n조건 (가) $0 < \\theta < \\pi$를 만족시키는 정수 $n$은 $0, 1, 2$이므로\n\n\n$$\\theta = \\frac{\\pi}{7}, ; \\frac{3\\pi}{7}, ; \\frac{5\\pi}{7}$$\n\n\n따라서 $\\theta$의 최댓값은 $\\frac{5\\pi}{7}$이고, 부채꼴의 호의 길이 $l = r\\theta$의 최댓값은\n\n\n$$l = 6 \\times \\frac{5\\pi}{7} = \\frac{30}{7}\\pi$$\n\n\n정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동경의 $y$축 대칭 일반각 식에서 범위 내 후보각을 모두 구해 최대 호 길이를 선택하는 3단계 문항이다.",
    "primaryMethod": "$y$축 대칭인 두 동경 $\\theta, 6\\theta$의 합 $(2n+1)\\pi$로부터 $0<\\theta<\\pi$인 최대의 $\\theta=\\frac{5}{7}\\pi$를 찾아 호의 길이 $6\\theta$를 구한다.",
    "decisiveStep": "$7\\theta = (2n+1)\\pi$에서 $0<\\theta<\\pi$의 최대 각 $\\theta=\\frac{5}{7}\\pi$를 선택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "동경의 위치 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "부채꼴",
        "각",
        "반지름"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "일반각",
        "대칭성"
      ],
      "condition": [
        "부등식"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-029",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_COTERMINAL_ANGLES_SYMMETRY_SYSTEM",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-INEQ-COMPARE"
    ],
    "content": "두 실수 $a, b$에 대하여 $a^2 < a < 2b$일 때, 옳은 것만을 <보기>에서 있는 대로 고른 것은?\n\n\n<보기> ㄱ. $a^a > a^{2b}$ ㄴ. $\\log_a (2b) > 1$ ㄷ. $\\log_{b+1} a \\times \\log_{b+1} (a+1) < 0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "먼저 $a^2 < a$에서 $a(a-1) < 0$이므로 $0 < a < 1$이다. 또한 $a < 2b$이므로 $b > \\frac{a}{2} > 0$이고 $b+1 > 1$이다.\n\n\n$$\\begin{aligned} \\text{ㄱ. } & 0 < a < 1\\text{이고 } a < 2b\\text{이므로 } a^a > a^{2b} \\quad (\\text{참}) \\ \\text{ㄴ. } & 0 < a < 1\\text{이고 } 2b > a\\text{이므로 } \\log_a (2b) < \\log_a a = 1 \\quad (\\text{거짓}) \\ \\text{ㄷ. } & b+1 > 1\\text{이고 } 0 < a < 1 < a+1\\text{이므로} \\ & \\log_{b+1} a < 0, \\quad \\log_{b+1}(a+1) > 0 \\implies \\log_{b+1} a \\times \\log_{b+1}(a+1) < 0 \\quad (\\text{참}) \\end{aligned}$$\n\n\n따라서 옳은 것은 ㄱ, ㄷ이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식에서 밑의 범위 $0<a<1$을 파악하고 지수·로그 부등식의 방향과 부호를 동시에 판별하는 3단계 문항이다.",
    "primaryMethod": "$a^2<a<2b$에서 $0<a<1$과 $b>0$을 얻은 뒤 밑이 $1$보다 작은 지수·로그의 감소성과 $b+1>1$에서의 부호 변화를 적용한다.",
    "decisiveStep": "$0<a<1<a+1$과 $b+1>1$을 결합해 두 로그의 부호가 반대임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "대소 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "부등식"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "대소비교",
        "부등식"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY: H2-M1-RPM-012 ACTIVE PT/TPL 키 미확정",
    "rpmPrimaryRecordId": "H2-M1-RPM-021",
    "problemTypeKey": "PT_LOG_FUNCTION_INEQUALITY",
    "templateKey": "TPL_LOG_VALUE_ORDER_COMPARISON",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.6,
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
      "H15-M1-05-SECTOR-CIRCLE"
    ],
    "content": "길이가 $16$인 선분 $\\mathrm{AB}$를 지름으로 하는 반원의 호 위에 점 $\\mathrm{P}$가 있다. 선분 $\\mathrm{AB}$ 위에 점 $\\mathrm{Q}$를 $\\overline{\\mathrm{AP}}=\\overline{\\mathrm{AQ}}$가 되도록 잡고 부채꼴 $\\mathrm{APQ}$의 호 $\\mathrm{PQ}$를 그린다. 호 $\\mathrm{BP}$의 길이가 $\\frac{8}{3}\\pi$일 때, 부채꼴 $\\mathrm{APQ}$의 넓이는?",
    "choices": [
      "$12\\pi$",
      "$14\\pi$",
      "$16\\pi$",
      "$18\\pi$",
      "$20\\pi$"
    ],
    "answer": "③",
    "solution": "반원의 지름 $\\overline{\\mathrm{AB}} = 16$이므로 반원의 중심을 $\\mathrm{O}$라 하면 반지름의 길이는 $8$이다.\n\n\n호 $\\mathrm{BP}$의 길이가 $\\frac{8}{3}\\pi$이므로 중심각 $\\angle \\mathrm{BOP}$의 크기는\n\n\n$$\\begin{aligned} \\angle \\mathrm{BOP} &= \\frac{\\frac{8}{3}\\pi}{8} = \\frac{\\pi}{3} \\end{aligned}$$\n\n\n호 $\\mathrm{BP}$에 대한 원주각 $\\angle \\mathrm{PAB}$는 중심각 $\\angle \\mathrm{BOP}$의 절반이고, 선분 $\\mathrm{AB}$가 지름이므로 $\\angle \\mathrm{APB} = \\frac{\\pi}{2}$이다.\n\n\n$$\\begin{aligned} \\angle \\mathrm{PAQ} &= \\frac{1}{2}\\angle \\mathrm{BOP} = \\frac{\\pi}{6} \\ \\overline{\\mathrm{AP}} &= \\overline{\\mathrm{AB}} \\cos \\frac{\\pi}{6} = 16 \\times \\frac{\\sqrt{3}}{2} = 8\\sqrt{3} \\end{aligned}$$\n\n\n따라서 반지름이 $8\\sqrt{3}$, 중심각이 $\\frac{\\pi}{6}$인 부채꼴 $\\mathrm{APQ}$의 넓이 $S$는\n\n\n$$S = \\frac{1}{2} \\times (8\\sqrt{3})^2 \\times \\frac{\\pi}{6} = \\frac{1}{2} \\times 192 \\times \\frac{\\pi}{6} = 16\\pi$$\n\n\n정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "SEMICIRCLE_SECTOR_INSCRIBED_APQ",
      "spec": "지름 AB(길이 16)인 반원 위의 점 P와 지름 AB 위의 점 Q(AP=AQ)를 잡아 현 AP, 호 PQ로 이루어진 부채꼴 APQ를 그리고 A, B, P, Q, 16을 표시한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "SEMICIRCLE_SECTOR_INSCRIBED_APQ",
      "spec": "해설용으로 지름 AB의 중점 O와 반지름 OP, 현 BP를 점선으로 연결하고 중심각 BOP = pi/3과 원주각 OAP = pi/6을 추가 표시한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 길이에서 중심각·원주각을 구하고 반원의 지름 원주각($90^\\circ$)을 이용해 부채꼴 반지름과 넓이를 계산하는 3단계 문항이다.",
    "primaryMethod": "호 $\\mathrm{BP}$의 길이 $\\frac{8}{3}\\pi$로 중심각 $\\frac{\\pi}{3}$과 원주각 $\\frac{\\pi}{6}$을 구하고 지름 $\\mathrm{AB}=16$의 직각삼각형에서 $\\overline{\\mathrm{AP}}=8\\sqrt{3}$을 얻어 부채꼴 넓이를 계산한다.",
    "decisiveStep": "원주각 $\\angle \\mathrm{PAQ}=\\frac{\\pi}{6}$과 현 $\\overline{\\mathrm{AP}}=8\\sqrt{3}$을 함께 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "부채꼴의 호의 길이와 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "반원",
        "부채꼴",
        "길이"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "원주각",
        "직각삼각형",
        "부채꼴"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
    "templateKey": "TPL_RADIAN_SECTOR_GEOMETRY_COMPOSITE",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.7,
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
      "H15-M1-03-EXP-EQ-ROOT-SIGN"
    ],
    "content": "실수 $x$에 대하여 방정식 $k \\times 2^x = 4^x + 2^x + 9$가 서로 다른 두 개의 실근을 갖도록 하는 정수 $k$ 중 절댓값이 $15$보다 작은 것의 개수는?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$t = 2^x$ ($t > 0$)이라 치환하면 주어진 방정식은 다음과 같다.\n\n\n$$\\begin{aligned} kt &= t^2 + t + 9 \\ t^2 - (k-1)t + 9 &= 0 \\end{aligned}$$\n\n\n$x$에 대한 방정식이 서로 다른 두 실근을 가지려면 $t$에 대한 이차방정식이 서로 다른 두 양의 실근을 가져야 한다.\n\n\n$$\\begin{aligned} \\text{판별식: } & D = (k-1)^2 - 36 > 0 \\iff k > 7 \\text{ 또는 } k < -5 \\ \\text{두 근의 합: } & k - 1 > 0 \\iff k > 1 \\ \\text{두 근의 곱: } & 9 > 0 \\quad (\\text{항상 성립}) \\end{aligned}$$\n\n\n따라서 $k > 7$이고 $|k| < 15$인 정수 $k$는 $8, 9, 10, 11, 12, 13, 14$의 $7$개이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수 치환 후 근과 계수의 관계 및 판별식을 결합해 양근 조건을 판정하는 3단계 문항이다.",
    "primaryMethod": "$t=2^x>0$ 치환으로 얻은 $t^2-(k-1)t+9=0$이 서로 다른 두 양근을 가질 조건($D>0$, 합$>0$, 곱$>0$)을 연립한다.",
    "decisiveStep": "치환 변수 $t>0$에 맞추어 판별식뿐 아니라 두 근의 합 $k-1>0$까지 확인해 $k>7$을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "근의 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수방정식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "치환",
        "판별식",
        "근과계수의관계"
      ],
      "condition": [
        "정수",
        "실근"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-016",
    "problemTypeKey": "PT_EXPONENTIAL_EQUATION",
    "templateKey": "TPL_EXPONENTIAL_EQUATION_QUADRATIC_FORM_ROOTS",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.7,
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
      "H15-M1-01-EXP-PAIR-COUNT"
    ],
    "content": "$2$보다 큰 두 자연수 $a, b$에 대하여 두 양수 $x, y$가 다음 <조건>을 만족시킬 때, 순서쌍 $(a, b)$의 개수는?\n\n\n<조건> (가) $\\sqrt[a]{x} = \\sqrt[b]{y^2} = 216$ (나) $\\sqrt[3]{xy} = 2^{16} \\times 3^{16}$",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 $216 = 6^3$이므로 $x, y$를 $6$의 거듭제곱으로 나타낸다.\n\n\n$$\\begin{aligned} x &= 216^a = 6^{3a}, \\quad y^2 = 216^b = 6^{3b} \\implies y = 6^{\\frac{3b}{2}} \\end{aligned}$$\n\n\n조건 (나)에서 $xy = (2^{16} \\times 3^{16})^3 = 6^{48}$이므로\n\n\n$$\\begin{aligned} 6^{3a + \\frac{3b}{2}} &= 6^{48} \\ 3a + \\frac{3b}{2} &= 48 \\implies 2a + b = 32 \\end{aligned}$$\n\n\n$a \\ge 3$, $b = 32 - 2a \\ge 3$이므로 $2a \\le 29$, 즉 $3 \\le a \\le 14$이다. 따라서 자연수 $a$는 $3, 4, \\dots, 14$의 $12$개이고, 각 $a$마다 $b = 32 - 2a$가 유일하게 정해지므로 순서쌍 $(a, b)$는 $12$개이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 $6$으로 통일해 지수 방정식 $2a+b=32$를 세우고 하한 조건 $a,b\\ge 3$으로 순서쌍을 세는 3단계 문항이다.",
    "primaryMethod": "$216=6^3$으로 $x=6^{3a}, y=6^{\\frac{3b}{2}}$를 표현하고 $\\sqrt[3]{xy}=6^{16}$에 대입해 일차부정방정식 $2a+b=32$의 $a,b\\ge 3$ 해 개수를 센다.",
    "decisiveStep": "지수 비교로 얻은 $2a+b=32$에서 $a\\ge 3, b\\ge 3$ 범위의 정수해 $12$쌍을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "지수법칙 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "순서쌍"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "지수법칙",
        "부정방정식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_ROOT_INTEGER_FEASIBILITY",
    "templateKey": "TPL_ROOT_INTEGER_FEASIBILITY_EXPONENT",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.8,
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
      "H15-M1-03-INTERSECTION-LOC"
    ],
    "content": "좌표평면 위의 두 곡선 $y=3^{|x-1|}+1$과 $y=\\log_2 (x+k)$가 만나는 서로 다른 두 점의 $x$좌표를 $x_1, x_2$ ($x_1 < x_2$)라고 할 때, $0 < x_1 < 1$, $1 < x_2 < 2$를 만족시키는 자연수 $k$의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "$f(x) = 3^{|x-1|} + 1$, $g(x) = \\log_2(x+k)$라 하자. $f(x)$는 $x=1$에서 최솟값 $2$를 갖고 $x<1$에서 감소, $x>1$에서 증가하며 $g(x)$는 정의역에서 증가한다.\n\n\n교점의 $x$좌표가 $0 < x_1 < 1$, $1 < x_2 < 2$에 각각 존재하려면 경계 $x = 0, 1, 2$에서의 대소가 다음과 같아야 한다.\n\n\n$$\\begin{aligned} f(0) > g(0) &\\implies 4 > \\log_2 k \\implies k < 16 \\ f(1) < g(1) &\\implies 2 < \\log_2 (1+k) \\implies 1 + k > 4 \\implies k > 3 \\ f(2) > g(2) &\\implies 4 > \\log_2 (2+k) \\implies 2 + k < 16 \\implies k < 14 \\end{aligned}$$\n\n\n세 부등식의 공통 범위는 $3 < k < 14$이므로 자연수 $k$는 $4, 5, \\dots, 13$의 $10$개이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수와 로그함수의 교점 구간 조건을 경계 함숫값 대소 부등식 3개로 번역해야 하는 고난도 문항이다.",
    "primaryMethod": "꺾인 지수함수 $3^{|x-1|}+1$과 로그함수 $\\log_2(x+k)$의 증감을 파악해 $x=0, 1, 2$에서의 함숫값 대소 부등식을 연립한다.",
    "decisiveStep": "$f(0)>g(0)$, $f(1)<g(1)$, $f(2)>g(2)$ 세 부등식을 모두 만족하는 자연수 $k$의 범위 $3<k<14$를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "교점의 위치"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "교점"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "함숫값",
        "부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "BINDING_GAP: H2-M1-RPM-020 high2-math1-algebra.json subUnitKey null",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_ABSOLUTE_PIECEWISE",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "단답형",
    "score": 3,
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
      "H15-M1-01-EXP-CUBIC-ID"
    ],
    "content": "[서답형1(단답형1)] $x = 5^{\\frac{1}{3}} + 5^{-\\frac{1}{3}}$일 때, $5x^3 - 15x - 7$의 값을 구하시오.",
    "choices": [],
    "answer": "$19$",
    "solution": "$x = 5^{\\frac{1}{3}} + 5^{-\\frac{1}{3}}$의 양변을 세제곱하면 다음과 같다.\n\n\n$$\\begin{aligned} x^3 &= \\left(5^{\\frac{1}{3}}\\right)^3 + \\left(5^{-\\frac{1}{3}}\\right)^3 + 3 \\cdot 5^{\\frac{1}{3}} \\cdot 5^{-\\frac{1}{3}} \\left(5^{\\frac{1}{3}} + 5^{-\\frac{1}{3}}\\right) \\\\ &= 5 + \\frac{1}{5} + 3x \\end{aligned}$$\n\n\n양변에 $5$를 곱하여 정리하면\n\n\n$$\\begin{aligned} 5x^3 &= 25 + 1 + 15x \\ 5x^3 - 15x &= 26 \\ 5x^3 - 15x - 7 &= 26 - 7 = 19 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱 곱셈 공식을 적용해 $5x^3-15x$를 상수로 환원하는 정형화된 지수 계산 문항이다.",
    "primaryMethod": "$x=5^{1/3}+5^{-1/3}$의 양변을 세제곱해 $x^3=5+\\frac{1}{5}+3x$를 얻은 뒤 $5$를 곱해 $5x^3-15x=26$을 계산한다.",
    "decisiveStep": "세제곱 항등식에서 교차항이 $3x$로 단순화됨을 이용해 $5x^3-15x=26$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "곱셈 공식의 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "곱셈공식"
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
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "단답형",
    "score": 3,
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
      "H15-M1-04-LOGEXP-INV"
    ],
    "content": "[서답형2(단답형2)] 함수 $y=\\log_{\\frac{1}{5}} kx$ ($k$는 양의 실수)의 그래프를 $x$축의 방향으로 $m$만큼 평행이동한 후 $y=x$에 대하여 대칭이동시킨 함수 $y=f(x)$를 생각하자. 함수 $y=f(x)$의 그래프가 점 $(1, 0)$을 지나고, $y=f(x)$의 그래프의 점근선이 직선 $y=-2$일 때, $k+m$의 값을 구하시오.",
    "choices": [],
    "answer": "$-\\frac{19}{10}$",
    "solution": "$y = \\log_{\\frac{1}{5}} kx$를 $x$축의 방향으로 $m$만큼 평행이동하면 $y = \\log_{\\frac{1}{5}} k(x-m)$이다. 이 식을 직선 $y=x$에 대하여 대칭이동하면 $x$와 $y$가 서로 바뀌므로\n\n\n$$\\begin{aligned} x &= \\log_{\\frac{1}{5}} k(y-m) \\ k(y-m) &= \\left(\\frac{1}{5}\\right)^x \\ f(x) &= m + \\frac{1}{k}\\left(\\frac{1}{5}\\right)^x \\end{aligned}$$\n\n\n점근선이 직선 $y = -2$이므로 $m = -2$이다. 또한 그래프가 점 $(1, 0)$을 지나므로\n\n\n$$\\begin{aligned} 0 &= -2 + \\frac{1}{k}\\left(\\frac{1}{5}\\right)^1 \\ \\frac{1}{5k} &= 2 \\implies k = \\frac{1}{10} \\end{aligned}$$\n\n\n따라서 $k + m = \\frac{1}{10} - 2 = -\\frac{19}{10}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "EXP_CURVE_HORIZONTAL_ASYMPTOTE_INTERCEPT",
      "spec": "좌표평면 위에 점근선 y = -2(가로 점선)와 x절편 (1, 0)을 지나는 감소 지수함수 y = 10*(1/5)^x - 2의 그래프를 그리고 눈금 1(x축), -2(y축)을 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동과 역함수 식을 구한 뒤 점근선과 (1,0)을 대입하는 수식 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동과 역함수($y=x$ 대칭)를 연속 적용해 지수함수의 미정계수 두 개를 구하는 3단계 문항이다.",
    "primaryMethod": "로그함수를 $x$축 방향으로 $m$ 평행이동한 뒤 역함수 $f(x)=m+\\frac{1}{k}(\\frac{1}{5})^x$를 구해 점근선 $y=-2$와 점 $(1,0)$ 조건을 대입한다.",
    "decisiveStep": "역함수 $f(x)$의 점근선에서 $m=-2$를 먼저 확정하고 $(1,0)$을 대입해 $k=\\frac{1}{10}$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동과 대칭이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "점근선",
        "점"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "평행이동",
        "역함수"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "BINDING_GAP: H2-M1-RPM-022 high2-math1-algebra.json subUnitKey null",
    "rpmPrimaryRecordId": "H2-M1-RPM-022",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION_REFLECTION",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "단답형",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-LOG-POWER"
    ],
    "content": "[서답형3(단답형3)] $25$ 이하의 양수 $a$에 대하여 $a^{\\log_5 4}$의 값이 $2^n$ 꼴($n$은 양의 정수)이 되도록 하는 모든 $a$의 값의 곱을 구하시오.",
    "choices": [],
    "answer": "$3125$",
    "solution": "로그의 성질을 이용해 $a^{\\log_5 4}$를 밑이 $2$인 거듭제곱으로 바꾼다.\n\n\n$$\\begin{aligned} a^{\\log_5 4} &= 4^{\\log_5 a} = 2^{2\\log_5 a} = 2^n \\end{aligned}$$\n\n\n따라서 지수를 비교하면\n\n\n$$\\begin{aligned} 2\\log_5 a &= n \\implies \\log_5 a = \\frac{n}{2} \\implies a = 5^{\\frac{n}{2}} \\end{aligned}$$\n\n\n$0 < a \\le 25 = 5^2$이고 $n$은 양의 정수이므로\n\n\n$$\\begin{aligned} \\frac{n}{2} \\le 2 &\\implies 1 \\le n \\le 4 \\quad (n = 1, 2, 3, 4) \\end{aligned}$$\n\n\n따라서 구하는 모든 $a$의 값의 곱은\n\n\n$$5^{\\frac{1}{2}} \\times 5^{\\frac{2}{2}} \\times 5^{\\frac{3}{2}} \\times 5^{\\frac{4}{2}} = 5^{\\frac{1+2+3+4}{2}} = 5^5 = 3125$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수의 밑과 진수 자리를 바꾸어 $2^{2\\log_5 a}=2^n$을 세우고 범위 내 모든 $a$의 곱을 계산하는 3단계 문항이다.",
    "primaryMethod": "$a^{\\log_5 4}=4^{\\log_5 a}=2^{2\\log_5 a}$로 밑을 바꾼 뒤 $a=5^{\\frac{n}{2}} \\le 25$를 만족하는 양의 정수 $n$을 모두 구해 곱한다.",
    "decisiveStep": "밑 교환 $a^{\\log_5 4}=2^{2\\log_5 a}$로 $a=5^{n/2}$를 얻고 $1\\le n\\le 4$를 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "로그와의 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수",
        "로그"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "밑변환",
        "지수법칙"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-010",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_INTEGER_POWER",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서술형",
    "score": 6,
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
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-QUAD-MAX"
    ],
    "content": "[서답형4(서술형1)] 함수 $y=\\log_2 (x-3) + \\log_2 (11-x)$는 $x=p$일 때 최댓값 $m$을 갖는다. $p$와 $m$의 값을 각각 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$p=7$, $m=4$",
    "solution": "진수 조건에서 $x - 3 > 0$이고 $11 - x > 0$이므로 정의역은 $3 < x < 11$이다.\n\n\n$$\\begin{aligned} y &= \\log_2 (x-3)(11-x) \\\\ &= \\log_2 \\left(-x^2 + 14x - 33\\right) \\\\ &= \\log_2 \\left\\{-(x-7)^2 + 16\\right\\} \\end{aligned}$$\n\n\n밑이 $2 > 1$이므로 진수 $-(x-7)^2 + 16$이 최대일 때 $y$가 최대가 된다. $x = 7$은 정의역 $3 < x < 11$에 속하므로 $x = 7$일 때 진수의 최댓값은 $16$이고, 함수의 최댓값은\n\n\n$$m = \\log_2 16 = 4$$\n\n\n따라서 $p = 7$, $m = 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건의 정의역 확인, 로그 합치기, 이차함수 완전제곱식 변형을 순서대로 서술하는 3단계 서술형 문항이다.",
    "primaryMethod": "진수 조건 $3<x<11$을 구한 뒤 두 로그의 합을 $\\log_2\\{-(x-7)^2+16\\}$으로 합쳐 이차식의 꼭짓점에서 최댓값을 구한다.",
    "decisiveStep": "진수 이차식 $-(x-7)^2+16$의 최댓값 $16$이 정의역 $3<x<11$ 안에 있음을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 최대·최소",
      "l4": "진수가 이차식인 경우"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "최댓값",
        "값"
      ],
      "method": [
        "이차함수",
        "완전제곱식"
      ],
      "condition": [
        "진수조건"
      ]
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
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서술형",
    "score": 7,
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
      "H15-M1-03-EXP-WORD-PROBLEM"
    ],
    "content": "[서답형5(서술형2)] 어느 기업에서 올해 기업의 부채가 자기 자본의 $8$배에 이르자, 내년부터 매년 부채를 전년도에 비해 $10\\%$씩 줄이고, 자기 자본은 $20\\%$씩 늘리는 계획을 세웠다. 이 계획대로 진행될 때, 이 기업의 자기 자본이 처음으로 부채보다 많아지는 해는 올해로부터 몇 년 후인지 구하는 과정을 서술하시오. (단, $\\log 2 = 0.30$, $\\log 3 = 0.48$로 계산한다.)",
    "choices": [],
    "answer": "$8$년 후",
    "solution": "올해 기업의 자기 자본을 $A$ ($A > 0$)라 하면 올해 부채는 $8A$이다. $n$년 후의 자기 자본과 부채는 각각 $A(1.2)^n$, $8A(0.9)^n$이므로 구하는 부등식은 다음과 같다.\n\n\n$$\\begin{aligned} A(1.2)^n &> 8A(0.9)^n \\ \\left(\\frac{1.2}{0.9}\\right)^n &> 8 \\ \\left(\\frac{4}{3}\\right)^n &> 2^3 \\end{aligned}$$\n\n\n양변에 상용로그를 취하면\n\n\n$$\\begin{aligned} n(\\log 4 - \\log 3) &> 3\\log 2 \\ n(2\\log 2 - \\log 3) &> 3\\log 2 \\ n(0.60 - 0.48) &> 0.90 \\ 0.12n &> 0.90 \\implies n > 7.5 \\end{aligned}$$\n\n\n따라서 자연수 $n$의 최솟값은 $8$이므로 $8$년 후이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 증감률 문장을 지수부등식으로 모델링하고 상용로그를 이용해 최소 자연수를 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "$n$년 후 자기 자본 $A(1.2)^n$과 부채 $8A(0.9)^n$의 부등식 $(\\frac{4}{3})^n>8$에 상용로그를 취해 $0.12n>0.90$을 푼다.",
    "decisiveStep": "부등식 $(\\frac{4}{3})^n > 8$에 상용로그 근삿값을 대입해 $n > 7.5$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "실생활 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "비율",
        "부등식"
      ],
      "goal": [
        "자연수",
        "최솟값"
      ],
      "method": [
        "지수부등식",
        "상용로그"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-017",
    "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
    "templateKey": "TPL_VARIABLE_EXPONENT_LOG_INEQUALITY",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서술형",
    "score": 7,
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
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-PARAM-INEQ"
    ],
    "content": "[서답형6(서술형3)] $x$에 대한 부등식 $$(\\log_2 x)^2 - (\\log_2 n + 2)\\log_2 x + 4(\\log_2 n - 2) < 0$$ 을 만족시키는 정수 $x$의 개수가 $3$이 되도록 하는 모든 자연수 $n$의 값의 합을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$512$",
    "solution": "진수 조건에서 $x > 0$이다. 주어진 부등식의 좌변을 인수분해하면\n\n\n$$\\begin{aligned} (\\log_2 x - 4)\\left\\{\\log_2 x - (\\log_2 n - 2)\\right\\} &< 0 \\ (\\log_2 x - 4)\\left(\\log_2 x - \\log_2 \\frac{n}{4}\\right) &< 0 \\end{aligned}$$\n\n\n밑이 $2 > 1$이므로 $\\frac{n}{4}$와 $16$의 대소에 따라 경우를 나눈다.\n\n\n(i) $\\frac{n}{4} < 16$ ($1 \\le n < 64$)일 때: 부등식의 해는 $\\frac{n}{4} < x < 16$이다. 이를 만족시키는 정수 $x$가 $3$개이려면 $x = 13, 14, 15$여야 하므로\n\n\n$$\\begin{aligned} 12 \\le \\frac{n}{4} < 13 \\implies 48 \\le n < 52 \\end{aligned}$$\n\n\n따라서 $n = 48, 49, 50, 51$이고 그 합은 $48 + 49 + 50 + 51 = 198$이다.\n\n\n(ii) $\\frac{n}{4} = 16$ ($n = 64$)일 때: $(\\log_2 x - 4)^2 < 0$이 되어 해가 존재하지 않는다.\n\n\n(iii) $\\frac{n}{4} > 16$ ($n > 64$)일 때: 부등식의 해는 $16 < x < \\frac{n}{4}$이다. 이를 만족시키는 정수 $x$가 $3$개이려면 $x = 17, 18, 19$여야 하므로\n\n\n$$\\begin{aligned} 19 < \\frac{n}{4} \\le 20 \\implies 76 < n \\le 80 \\end{aligned}$$\n\n\n따라서 $n = 77, 78, 79, 80$이고 그 합은 $77 + 78 + 79 + 80 = 314$이다.\n\n\n(i), (ii), (iii)에 의하여 구하는 모든 자연수 $n$의 값의 합은\n\n\n$$198 + 314 = 512$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·논증 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $n$의 크기에 따른 부등호 구간 분기와 열린구간 경계의 등호 포함 여부를 엄밀히 판정하는 최고난도 서술형 문항이다.",
    "primaryMethod": "로그 이차부등식을 $(\\log_2 x - 4)(\\log_2 x - \\log_2 \\frac{n}{4}) < 0$으로 인수분해하고 $\\frac{n}{4}$와 $16$의 대소에 따라 경우를 나누어 정수 $x$가 $3$개인 $n$의 범위를 구한다.",
    "decisiveStep": "$\\frac{n}{4} < 16$과 $\\frac{n}{4} > 16$으로 경우를 나누어 등호 경계($12\\le \\frac{n}{4}<13$, $19<\\frac{n}{4}\\le 20$)를 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정수해 개수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "인수분해",
        "경우분류"
      ],
      "condition": [
        "정수",
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-026",
    "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
    "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  }
];
