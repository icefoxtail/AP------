window.examTitle = "백발백중 대수(상) 실전 모의고사 2회 P172-175 유사 20문항";
window.examDisplayTitle = "백발백중 대수(상) 실전 모의고사 2회 (P172~175) 1:1 유사문항 20제";
window.examMeta = {
  "stem": "백발백중_대수_실전모의고사2회_P172-175_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P172-175",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 20,
  "generatedAt": "2026-12-02"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P172-Q01",
    "sourceLocation": "P172 #01",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수의 확장",
    "tags": [
      "지수법칙",
      "거듭제곱근"
    ],
    "content": "$27^{-1} \\times \\left(\\sqrt{27} \\div \\sqrt[6]{9}\\right)^3$의 값은?",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{\\sqrt{3}}$",
      "$\\dfrac{1}{\\sqrt[3]{3}}$",
      "$\\sqrt[3]{3}$",
      "$\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "주어진 식의 모든 항을 밑이 $3$인 거듭제곱으로 나타내면\n$$\\begin{aligned}27^{-1} \\times \\left(\\sqrt{27} \\div \\sqrt[6]{9}\\right)^3 &= (3^3)^{-1} \\times \\left(3^{\\frac{3}{2}} \\div 3^{\\frac{2}{6}}\\right)^3 \\\\ &= 3^{-3} \\times \\left(3^{\\frac{3}{2} - \\frac{1}{3}}\\right)^3 \\\\ &= 3^{-3} \\times \\left(3^{\\frac{7}{6}}\\right)^3 \\\\ &= 3^{-3} \\times 3^{\\frac{7}{2}} = 3^{-3 + \\frac{7}{2}} = 3^{\\frac{1}{2}} = \\sqrt{3}\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 유리수 지수 계산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 3으로 통일해 지수법칙으로 간단히 하는 풀이"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근을 유리수 지수로 고치고 밑을 3으로 통일해 지수법칙을 적용하는 기본 계산 문항이다.",
    "primaryMethod": "모든 거듭제곱근을 밑이 3인 유리수 지수로 바꾸어 지수법칙으로 계산한다.",
    "decisiveStep": "√27÷⁶√9 = 3^(3/2-1/3)=3^(7/6)으로 정리한 뒤 세제곱하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_EXPONENT_EXTENSION",
    "templateKey": "TPL_H22A_01_EXPONENT_EXTENSION_069",
    "rpmPrimaryRecordId": "H2-M1-RPM-069"
  },
  {
    "id": 2,
    "sourceQid": "P172-Q02",
    "sourceLocation": "P172 #02",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그의 성질",
    "tags": [
      "로그",
      "밑변환"
    ],
    "content": "$\\log_7 2 = a$, $\\log_7 3 = b$라 할 때, $\\log_{14} 36$을 $a$, $b$에 대한 식으로 나타내면?",
    "choices": [
      "$\\dfrac{2a + 2b}{a + 1}$",
      "$\\dfrac{2a + b}{a + 1}$",
      "$\\dfrac{a + 2b}{b + 1}$",
      "$\\dfrac{2a + 2b}{b + 1}$",
      "$\\dfrac{3a + 2b}{a + b + 1}$"
    ],
    "answer": "①",
    "solution": "로그의 밑의 변환에 의하여 밑이 $7$인 로그로 바꾸면\n$$\\begin{aligned}\\log_{14} 36 &= \\dfrac{\\log_7 36}{\\log_7 14} = \\dfrac{\\log_7(2^2 \\times 3^2)}{\\log_7(2 \\times 7)} \\\\ &= \\dfrac{2\\log_7 2 + 2\\log_7 3}{\\log_7 2 + \\log_7 7} = \\dfrac{2a + 2b}{a + 1}\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그 밑변환 문자 표현 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑변환 공식과 소인수분해로 분자·분모를 a, b로 나타내는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변환 공식으로 밑을 7로 통일한 뒤 36과 14를 소인수분해해 a, b로 나타내는 문항이다.",
    "primaryMethod": "log_14 36을 밑이 7인 로그의 비로 바꾼 뒤 소인수분해해 대입한다.",
    "decisiveStep": "log_7 14 = log_7 2 + log_7 7 = a + 1로 정리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 3,
    "sourceQid": "P172-Q03",
    "sourceLocation": "P172 #03",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그방정식",
    "tags": [
      "로그방정식",
      "진수조건"
    ],
    "content": "방정식 $\\log_{\\frac{1}{3}} x(x - 8) = -2$를 풀면?",
    "choices": [
      "$x = -1$",
      "$x = 9$",
      "$x = -1$ 또는 $x = 9$",
      "$x = 1$ 또는 $x = 9$",
      "$x = -3$ 또는 $x = 3$"
    ],
    "answer": "③",
    "solution": "진수의 조건에서 $x(x - 8) > 0$이므로\n$$x < 0 \\quad \\text{또는} \\quad x > 8 \\quad \\text{…… ㉠}$$\n$\\log_{\\frac{1}{3}} x(x - 8) = -2$에서\n$$x(x - 8) = \\left(\\dfrac{1}{3}\\right)^{-2} = 9$$\n$x^2 - 8x - 9 = 0$, $(x + 1)(x - 9) = 0$이므로 $x = -1$ 또는 $x = 9$이다.\n두 값 모두 ㉠을 만족시키므로 구하는 해는 $x = -1$ 또는 $x = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그방정식 풀이 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 확인 후 이차방정식으로 풀어 해를 확정하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건 x(x-8)>0을 먼저 확인하고 로그의 정의로 이차방정식을 풀어 해를 검증하는 문항이다.",
    "primaryMethod": "진수 조건 x<0 또는 x>8을 확인한 뒤 x(x-8)=9를 푼다.",
    "decisiveStep": "두 근 x=-1, 9가 진수 조건 x(x-8)>0을 모두 만족시킴을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "진수조건",
        "src": "solution",
        "quote": "진수의 조건에서 x(x-8)>0"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_03_LOG_EQUATION",
    "templateKey": "TPL_H22A_03_LOG_EQUATION_089",
    "rpmPrimaryRecordId": "H2-M1-RPM-089"
  },
  {
    "id": 4,
    "sourceQid": "P172-Q04",
    "sourceLocation": "P172 #04",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "일반각과 호도법",
    "tags": [
      "일반각",
      "동경일치"
    ],
    "content": "보기의 각을 나타내는 동경 중 $\\dfrac{4}{3}\\pi$를 나타내는 동경과 일치하는 것의 개수는?\n\n[보기]\nㄱ. $-\\dfrac{20}{3}\\pi$ \\quad ㄴ. $-\\dfrac{2}{3}\\pi$ \\quad ㄷ. $-\\dfrac{11}{3}\\pi$\nㄹ. $\\dfrac{7}{3}\\pi$ \\quad ㅁ. $\\dfrac{14}{3}\\pi$",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "각 보기의 각을 $2n\\pi + \\alpha$ ($n$은 정수, $0 \\le \\alpha < 2\\pi$)의 꼴로 나타내면 다음과 같다.\nㄱ. $-\\dfrac{20}{3}\\pi = 2\\pi \\times (-4) + \\dfrac{4}{3}\\pi$\nㄴ. $-\\dfrac{2}{3}\\pi = 2\\pi \\times (-1) + \\dfrac{4}{3}\\pi$\nㄷ. $-\\dfrac{11}{3}\\pi = 2\\pi \\times (-2) + \\dfrac{1}{3}\\pi$\nㄹ. $\\dfrac{7}{3}\\pi = 2\\pi \\times 1 + \\dfrac{1}{3}\\pi$\nㅁ. $\\dfrac{14}{3}\\pi = 2\\pi \\times 2 + \\dfrac{2}{3}\\pi$\n따라서 $\\dfrac{4}{3}\\pi$를 나타내는 동경과 일치하는 것은 ㄱ, ㄴ의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "호도법 각들의 일반각 동경 일치 판별 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 각도를 2nπ+α 꼴로 분해해 양의 최소 각 α를 비교하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 호도법 각을 2nπ+α(0≤α<2π) 꼴로 고쳐 α=4π/3과 일치하는 개수를 세는 문항이다.",
    "primaryMethod": "각 보기의 각을 2nπ+α(0≤α<2π)로 분해해 α=4π/3인지 확인한다.",
    "decisiveStep": "-20π/3 = 2π(-4)+4π/3, -2π/3 = 2π(-1)+4π/3으로 2π의 정수배를 분리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_095",
    "rpmPrimaryRecordId": "H2-M1-RPM-095"
  },
  {
    "id": 5,
    "sourceQid": "P172-Q05",
    "sourceLocation": "P172 #05",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수법칙",
    "tags": [
      "유리수지수",
      "곱셈공식변형"
    ],
    "content": "$x^{\\frac{1}{3}} - x^{-\\frac{1}{3}} = 4$일 때, $x - x^{-1}$의 값은? (단, $x > 1$)",
    "choices": [
      "$64$",
      "$76$",
      "$80$",
      "$84$",
      "$88$"
    ],
    "answer": "②",
    "solution": "곱셈 공식의 변형 $a^3 - b^3 = (a - b)^3 + 3ab(a - b)$를 이용하면\n$$\\begin{aligned}x - x^{-1} &= \\left(x^{\\frac{1}{3}}\\right)^3 - \\left(x^{-\\frac{1}{3}}\\right)^3 \\\\ &= \\left(x^{\\frac{1}{3}} - x^{-\\frac{1}{3}}\\right)^3 + 3 \\times x^{\\frac{1}{3}} \\times x^{-\\frac{1}{3}} \\times \\left(x^{\\frac{1}{3}} - x^{-\\frac{1}{3}}\\right) \\\\ &= 4^3 + 3 \\times 1 \\times 4 = 64 + 12 = 76\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 유리수 지수 곱셈공식 변형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a^3-b^3=(a-b)^3+3ab(a-b) 항등식에 직접 대입하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^(1/3)과 x^(-1/3)의 곱이 1임을 이용해 세제곱 차의 곱셈공식 변형으로 값을 구하는 문항이다.",
    "primaryMethod": "a=x^(1/3), b=x^(-1/3)로 보아 a^3-b^3=(a-b)^3+3ab(a-b)에 대입한다.",
    "decisiveStep": "x^(1/3)·x^(-1/3)=1임을 이용해 4^3+3×4=76을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_EXPONENT_EXTENSION",
    "templateKey": "TPL_H22A_01_EXPONENT_EXTENSION_069",
    "rpmPrimaryRecordId": "H2-M1-RPM-069"
  },
  {
    "id": 6,
    "sourceQid": "P172-Q06",
    "sourceLocation": "P172 #06",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수의 그래프",
    "tags": [
      "지수함수",
      "점근선",
      "증가감소"
    ],
    "content": "다음 중 함수 $y = 2^{-x+3} - 1$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "그래프의 점근선은 직선 $y = -1$이다.",
      "정의역은 실수 전체의 집합이다.",
      "치역은 $\\{y \\mid y > -1\\}$이다.",
      "그래프는 점 $(0,\\, 7)$을 지난다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "⑤",
    "solution": "$y = 2^{-x+3} - 1 = 2^{-(x-3)} - 1 = \\left(\\dfrac{1}{2}\\right)^{x-3} - 1$이므로 이 함수의 그래프는 $y = \\left(\\dfrac{1}{2}\\right)^x$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 것이다.\n①, ②, ③ 점근선은 $y = -1$, 정의역은 실수 전체, 치역은 $\\{y \\mid y > -1\\}$이다. (참)\n④ $x = 0$일 때 $y = 2^3 - 1 = 7$이므로 점 $(0,\\, 7)$을 지난다. (참)\n⑤ 밑이 $\\dfrac{1}{2}$($0 < \\dfrac{1}{2} < 1$)이므로 $x$의 값이 증가하면 $y$의 값은 감소한다. (거짓)\n따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 식의 기본 성질 5지선다 판별 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 (1/2)^x의 평행이동 형태로 고쳐 성질을 판별하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=2^(-x+3)-1을 (1/2)^(x-3)-1로 고쳐 점근선, 정의역, 치역, 절편, 증감을 판별하는 문항이다.",
    "primaryMethod": "y=(1/2)^(x-3)-1로 변형해 밑이 1/2<1인 감소함수임을 확인한다.",
    "decisiveStep": "지수 부호 -x를 밑 1/2로 변환해 감소함수임을 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 7,
    "sourceQid": "P173-Q07",
    "sourceLocation": "P173 #07",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "미정계수"
    ],
    "content": "함수 $y = a\\sin(bx - c)$의 그래프가 다음 조건을 만족한다. 최댓값은 $2$이며 연속한 세 영점은 $-\\pi/6$, $\\pi/12$, $\\pi/3$이다. 이때 상수 $a$, $b$, $c$에 대하여 $abc$의 값은? (단, $a > 0$, $b > 0$, $0 \\le c < \\dfrac{\\pi}{2}$)",
    "choices": [
      "$\\dfrac{8}{3}\\pi$",
      "$2\\pi$",
      "$\\dfrac{4}{3}\\pi$",
      "$4\\pi$",
      "$\\dfrac{10}{3}\\pi$"
    ],
    "answer": "①",
    "solution": "그래프에서 최댓값이 $2$, 최솟값이 $-2$이고 $a > 0$이므로 $a = 2$이다.\n또 그래프의 주기는 $\\dfrac{\\pi}{3} - \\left(-\\dfrac{\\pi}{6}\\right) = \\dfrac{\\pi}{2}$이므로 $b > 0$에서\n$$\\dfrac{2\\pi}{b} = \\dfrac{\\pi}{2} \\implies b = 4$$\n따라서 $y = 2\\sin(4x - c)$이고, 이 그래프가 점 $\\left(\\dfrac{\\pi}{12},\\, 0\\right)$을 지나므로\n$$0 = 2\\sin\\left(\\dfrac{\\pi}{3} - c\\right) \\implies \\sin\\left(\\dfrac{\\pi}{3} - c\\right) = 0$$\n$0 \\le c < \\dfrac{\\pi}{2}$에서 $-\\dfrac{\\pi}{6} < \\dfrac{\\pi}{3} - c \\le \\dfrac{\\pi}{3}$이므로 $\\dfrac{\\pi}{3} - c = 0$, 즉 $c = \\dfrac{\\pi}{3}$이다.\n따라서 $abc = 2 \\times 4 \\times \\dfrac{\\pi}{3} = \\dfrac{8}{3}\\pi$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.8,
        1.3
      ],
      "yRange": [
        -2.5,
        2.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2*sin(4*x - pi/3)",
          "domain": [
            -0.7,
            1.2
          ],
          "style": "solid",
          "label": "y=a sin(bx-c)"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": -0.524,
          "y": 0,
          "style": "filled",
          "label": "-π/6"
        },
        {
          "x": 0.262,
          "y": 0,
          "style": "filled",
          "label": "π/12"
        },
        {
          "x": 1.047,
          "y": 0,
          "style": "filled",
          "label": "π/3"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 진폭·주기·x절편을 읽어 미정계수를 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인함수 그래프에서 진폭 a, 주기에서 b를 구하고 x절편과 c의 범위로 위상 c를 확정하는 문항이다.",
    "primaryMethod": "최댓값 2에서 a=2, 주기 π/2에서 b=4를 구한 뒤 점 (π/12, 0) 대입과 c 범위로 c=π/3을 결정한다.",
    "decisiveStep": "0≤c<π/2 조건을 이용해 π/3 - c = 0으로 c를 유일하게 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "범위",
        "src": "stem",
        "quote": "0 <= c < π/2"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 8,
    "sourceQid": "P173-Q08",
    "sourceLocation": "P173 #08",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "호도법과 부채꼴",
    "tags": [
      "부채꼴",
      "호의길이",
      "넓이"
    ],
    "content": "두 점 $C$, $D$는 각각 선분 $OA$, $OB$ 위에 있다. 부채꼴 $\\mathrm{AOB}$에서 호 $\\mathrm{AB}$의 길이가 $12\\pi\\,\\mathrm{m}$, 부채꼴 $\\mathrm{COD}$에서 호 $\\mathrm{CD}$의 길이가 $4\\pi\\,\\mathrm{m}$이고 $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{BD}} = 12\\,\\mathrm{m}$일 때, 이 공연장의 객석 부분인 도형 $\\mathrm{ABDC}$의 넓이는?",
    "choices": [
      "$96\\pi\\,\\mathrm{m}^2$",
      "$100\\pi\\,\\mathrm{m}^2$",
      "$104\\pi\\,\\mathrm{m}^2$",
      "$108\\pi\\,\\mathrm{m}^2$",
      "$112\\pi\\,\\mathrm{m}^2$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{OC}} = \\overline{\\mathrm{OD}} = r\\,\\mathrm{m}$라 하면 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}} = r + 12\\,(\\mathrm{m})$이다.\n부채꼴 $\\mathrm{AOB}$의 중심각의 크기를 $\\theta$라 하면 호 $\\mathrm{CD}$의 길이가 $4\\pi\\,\\mathrm{m}$, 호 $\\mathrm{AB}$의 길이가 $12\\pi\\,\\mathrm{m}$이므로\n$$r\\theta = 4\\pi \\quad \\text{…… ㉠}, \\qquad (r + 12)\\theta = 12\\pi \\quad \\text{…… ㉡}$$\n㉡$-$㉠을 하면 $12\\theta = 8\\pi$이므로 $\\theta = \\dfrac{2}{3}\\pi$이고, 이를 ㉠에 대입하면 $r = 6$이다.\n따라서 $\\overline{\\mathrm{OA}} = 6 + 12 = 18\\,(\\mathrm{m})$이므로 도형 $\\mathrm{ABDC}$의 넓이는\n$$\\begin{aligned}(\\text{부채꼴 }\\mathrm{AOB}\\text{의 넓이}) - (\\text{부채꼴 }\\mathrm{COD}\\text{의 넓이}) &= \\dfrac{1}{2} \\times 18 \\times 12\\pi - \\dfrac{1}{2} \\times 6 \\times 4\\pi \\\\ &= 108\\pi - 12\\pi = 96\\pi\\,(\\mathrm{m}^2)\\end{aligned}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "동심 부채꼴 두 개로 이루어진 공연장 무대 및 객석 환형 도형으로 전용 기하 엔진 지원 대기"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 부채꼴의 호의 길이 연립방정식으로 반지름과 넓이 차를 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동심 부채꼴의 호의 길이 공식 l=rθ를 연립해 반지름과 중심각을 구한 뒤 두 부채꼴 넓이의 차를 구하는 문항이다.",
    "primaryMethod": "rθ=4π와 (r+12)θ=12π를 연립해 r=6을 구하고 S=(1/2)rl로 넓이 차를 계산한다.",
    "decisiveStep": "두 식을 빼서 12θ=8π를 얻고 반지름 r=6과 18을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 9,
    "sourceQid": "P173-Q09",
    "sourceLocation": "P173 #09",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수의 뜻",
    "tags": [
      "삼각함수의정의",
      "동경",
      "제3사분면"
    ],
    "content": "두 원 $x^2 + y^2 = 5$, $x^2 + y^2 = 10$이 직선 $y = -1$과 제$3$사분면에서 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. 두 동경 $\\mathrm{OA}$, $\\mathrm{OB}$가 나타내는 각의 크기를 각각 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\cos\\alpha}{\\tan\\beta}$의 값은?",
    "choices": [
      "$-\\dfrac{4\\sqrt{5}}{5}$",
      "$-\\sqrt{5}$",
      "$-\\dfrac{6\\sqrt{5}}{5}$",
      "$-\\dfrac{7\\sqrt{5}}{5}$",
      "$-\\dfrac{8\\sqrt{5}}{5}$"
    ],
    "answer": "③",
    "solution": "$x^2 + y^2 = 5$에 $y = -1$을 대입하면 $x^2 + 1 = 5$, $x^2 = 4$이므로 $x = -2$ 또는 $x = 2$이다.\n점 $\\mathrm{A}$는 제$3$사분면의 점이므로 $\\mathrm{A}(-2,\\, -1)$이고 $\\overline{\\mathrm{OA}} = \\sqrt{5}$이므로\n$$\\cos\\alpha = \\dfrac{-2}{\\sqrt{5}} = -\\dfrac{2\\sqrt{5}}{5}$$\n또 $x^2 + y^2 = 10$에 $y = -1$을 대입하면 $x^2 + 1 = 10$, $x^2 = 9$이므로 제$3$사분면의 점 $\\mathrm{B}$의 좌표는 $\\mathrm{B}(-3,\\, -1)$이다.\n따라서 $\\tan\\beta = \\dfrac{-1}{-3} = \\dfrac{1}{3}$이므로\n$$\\dfrac{\\cos\\alpha}{\\tan\\beta} = \\dfrac{-\\dfrac{2\\sqrt{5}}{5}}{\\dfrac{1}{3}} = -\\dfrac{6\\sqrt{5}}{5}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3.8,
        3.8
      ],
      "yRange": [
        -3.8,
        3.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "sqrt(5 - x^2)",
          "domain": [
            -2.236,
            2.236
          ],
          "style": "solid",
          "label": "x^2+y^2=5"
        },
        {
          "expr": "-sqrt(5 - x^2)",
          "domain": [
            -2.236,
            2.236
          ],
          "style": "solid",
          "label": ""
        },
        {
          "expr": "sqrt(10 - x^2)",
          "domain": [
            -3.162,
            3.162
          ],
          "style": "solid",
          "label": "x^2+y^2=10"
        },
        {
          "expr": "-sqrt(10 - x^2)",
          "domain": [
            -3.162,
            3.162
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -3.6,
            -1
          ],
          "to": [
            3.6,
            -1
          ],
          "style": "solid",
          "label": "y=-1"
        },
        {
          "type": "segment",
          "from": [
            0,
            0
          ],
          "to": [
            -2,
            -1
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0,
            0
          ],
          "to": [
            -3,
            -1
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": -2,
          "y": -1,
          "style": "filled",
          "label": "A"
        },
        {
          "x": -3,
          "y": -1,
          "style": "filled",
          "label": "B"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제3사분면 교점 좌표 A(-2,-1), B(-3,-1)을 구해 삼각함수 정의에 대입하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 x^2+y^2=r^2과 직선 y=-1의 제3사분면 교점 좌표를 구해 삼각함수의 정의로 값을 계산하는 문항이다.",
    "primaryMethod": "y=-1을 두 원의 방정식에 대입해 제3사분면 점 A(-2,-1), B(-3,-1)을 구하고 삼각함수 정의에 대입한다.",
    "decisiveStep": "제3사분면 조건으로 x<0을 선택해 A(-2,-1), B(-3,-1)을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
    "rpmPrimaryRecordId": "H2-M1-RPM-098"
  },
  {
    "id": 10,
    "sourceQid": "P173-Q10",
    "sourceLocation": "P173 #10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "layoutTag": "full",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "상용로그",
    "tags": [
      "상용로그",
      "실생활활용"
    ],
    "content": "고속철도의 최고소음도 $L\\,\\mathrm{dB}$을 예측하는 모형에 따르면 한 지점에서 가까운 선로 중앙 지점까지의 거리를 $d\\,\\mathrm{m}$, 열차가 가까운 선로 중앙 지점을 통과할 때의 속력을 $v\\,\\mathrm{km/h}$라 할 때, 다음과 같은 관계식이 성립한다고 한다.\n$$L = 75 + 24\\log\\dfrac{v}{100} - 12\\log\\dfrac{d}{20}$$\n가까운 선로 중앙 지점 $\\mathrm{P}$까지의 거리가 $40\\,\\mathrm{m}$인 한 지점에서 속력이 서로 다른 두 열차 $\\mathrm{A}$, $\\mathrm{B}$의 최고소음도를 예측하고자 한다. 열차 $\\mathrm{B}$가 지점 $\\mathrm{P}$를 통과할 때의 속력이 열차 $\\mathrm{A}$가 지점 $\\mathrm{P}$를 통과할 때의 속력의 $0.8$배일 때, 두 열차 $\\mathrm{A}$, $\\mathrm{B}$의 예측 최고소음도를 각각 $L_A$, $L_B$라 하자. $L_A - L_B$의 값은?",
    "choices": [
      "$24 - 48\\log 2$",
      "$24 - 72\\log 2$",
      "$24 - 24\\log 2$",
      "$48 - 72\\log 2$",
      "$48 - 48\\log 2$"
    ],
    "answer": "②",
    "solution": "$d = 40$이고 두 열차 $\\mathrm{A}$, $\\mathrm{B}$가 지점 $\\mathrm{P}$를 통과할 때의 속력을 각각 $v_A\\,\\mathrm{km/h}$, $v_B\\,\\mathrm{km/h}$라 하면 $v_B = 0.8v_A$이므로\n$$L_A = 75 + 24\\log\\dfrac{v_A}{100} - 12\\log\\dfrac{40}{20}$$\n$$L_B = 75 + 24\\log\\dfrac{0.8v_A}{100} - 12\\log\\dfrac{40}{20}$$\n두 식을 변변 빼면\n$$\\begin{aligned}L_A - L_B &= 24\\left(\\log\\dfrac{v_A}{100} - \\log\\dfrac{0.8v_A}{100}\\right) \\\\ &= 24\\log\\dfrac{1}{0.8} = 24\\log\\dfrac{10}{8} \\\\ &= 24(\\log 10 - \\log 2^3) = 24(1 - 3\\log 2) = 24 - 72\\log 2\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고속철도 소음도 로그 관계식이 텍스트로 주어진 실생활 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 식을 빼서 상수항과 거리항을 소거하고 상용로그 성질로 정리하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동일 거리 d=40에서 두 열차의 소음도 식을 빼고 v_B=0.8v_A를 대입해 log(10/8)을 1-3log2로 정리하는 문항이다.",
    "primaryMethod": "L_A - L_B를 세워 상수와 거리항을 소거하고 24log(10/8)을 1-3log2로 정리한다.",
    "decisiveStep": "log(1/0.8) = log(10/8) = 1 - 3log 2로 변형하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "일정",
        "src": "stem",
        "quote": "거리가 40 m인 한 지점에서"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
    "rpmPrimaryRecordId": "H2-M1-RPM-075"
  },
  {
    "id": 11,
    "sourceQid": "P173-Q11",
    "sourceLocation": "P173 #11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수의 활용",
    "tags": [
      "로그함수",
      "치환",
      "최대최소"
    ],
    "content": "정의역이 $\\{x \\mid 2 \\le x \\le a\\}$인 함수\n$$y = (\\log_2 x)\\left(\\log_{\\frac{1}{2}} x\\right) + \\log_2 x^6 + 1$$\n의 최댓값과 최솟값의 합이 $11$일 때, 실수 $a$의 값은? (단, $a > 2$)",
    "choices": [
      "$8$",
      "$16$",
      "$32$",
      "$64$",
      "$128$"
    ],
    "answer": "④",
    "solution": "$x > 0$에서 $\\log_{\\frac{1}{2}} x = -\\log_2 x$, $\\log_2 x^6 = 6\\log_2 x$이므로\n$$y = -(\\log_2 x)^2 + 6\\log_2 x + 1$$\n$\\log_2 x = t$로 놓으면 $2 \\le x \\le a$에서 $1 \\le t \\le \\log_2 a$이고,\n$$y = -t^2 + 6t + 1 = -(t - 3)^2 + 10$$\n(i) $\\log_2 a \\ge 3$, 즉 $a \\ge 8$일 때: $t = 3$에서 최댓값 $10$을 가지므로 최솟값은 $11 - 10 = 1$이어야 한다. $t = 1$일 때 $y = 6 \\ne 1$이므로 최솟값은 $t = \\log_2 a$에서 갖는다.\n$$-(\\log_2 a - 3)^2 + 10 = 1 \\implies (\\log_2 a - 3)^2 = 9$$\n$\\log_2 a \\ge 3$이므로 $\\log_2 a - 3 = 3 \\implies \\log_2 a = 6 \\implies a = 64$.\n(ii) $1 < \\log_2 a < 3$, 즉 $2 < a < 8$일 때: 최솟값은 $t = 1$에서 $6$이므로 최댓값은 $11 - 6 = 5$가 되어 최댓값이 최솟값보다 작아지므로 성립하지 않는다.\n따라서 $a = 64$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그함수 치환 최대·최소 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        0,
        7
      ],
      "yRange": [
        -1,
        11.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-(x-3)^2+10",
          "domain": [
            1,
            6
          ],
          "style": "solid",
          "label": "y=-(t-3)^2+10"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            1,
            0
          ],
          "to": [
            1,
            6
          ],
          "style": "dashed",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            3,
            0
          ],
          "to": [
            3,
            10
          ],
          "style": "dashed",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            6,
            0
          ],
          "to": [
            6,
            1
          ],
          "style": "dashed",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 6,
          "style": "filled",
          "label": "(1, 6)"
        },
        {
          "x": 3,
          "y": 10,
          "style": "filled",
          "label": "(3, 10)"
        },
        {
          "x": 6,
          "y": 1,
          "style": "filled",
          "label": "(6, 1)"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "log_2 x=t로 치환한 이차함수의 축 t=3이 구간 [1, log_2 a]에 포함되는지 경우 분류해 a를 구하는 문항이다.",
    "primaryMethod": "t=log_2 x로 치환해 y=-(t-3)^2+10을 만들고 log_2 a≥3과 <3으로 나누어 최댓값·최솟값 합 11을 푼다.",
    "decisiveStep": "t=1에서의 함숫값 6이 최솟값 1보다 크므로 최솟값이 t=log_2 a에서 발생함을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "정의역제한",
        "src": "stem",
        "quote": "2 <= x <= a"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-093"
  },
  {
    "id": 12,
    "sourceQid": "P174-Q12",
    "sourceLocation": "P174 #12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각부등식",
    "tags": [
      "삼각부등식",
      "치환"
    ],
    "content": "$0 \\le x < \\pi$에서 부등식 $\\cos\\left(2x - \\dfrac{\\pi}{6}\\right) < -\\dfrac{\\sqrt{3}}{2}$의 해가 $\\alpha < x < \\beta$일 때, $\\beta - \\alpha$의 값은?",
    "choices": [
      "$\\dfrac{\\pi}{12}$",
      "$\\dfrac{\\pi}{10}$",
      "$\\dfrac{\\pi}{8}$",
      "$\\dfrac{\\pi}{6}$",
      "$\\dfrac{\\pi}{4}$"
    ],
    "answer": "④",
    "solution": "$2x - \\dfrac{\\pi}{6} = t$로 놓으면 $0 \\le x < \\pi$에서 $-\\dfrac{\\pi}{6} \\le t < \\dfrac{11}{6}\\pi$이다.\n이 구간에서 $\\cos t < -\\dfrac{\\sqrt{3}}{2}$을 만족시키는 $t$의 값의 범위는\n$$\\dfrac{5}{6}\\pi < t < \\dfrac{7}{6}\\pi$$\n이므로\n$$\\dfrac{5}{6}\\pi < 2x - \\dfrac{\\pi}{6} < \\dfrac{7}{6}\\pi \\implies \\pi < 2x < \\dfrac{4}{3}\\pi \\implies \\dfrac{\\pi}{2} < x < \\dfrac{2}{3}\\pi$$\n따라서 $\\alpha = \\dfrac{\\pi}{2}$, $\\beta = \\dfrac{2}{3}\\pi$이므로 $\\beta - \\alpha = \\dfrac{2}{3}\\pi - \\dfrac{\\pi}{2} = \\dfrac{\\pi}{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 삼각부등식 해 구간 계산 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.8,
        6
      ],
      "yRange": [
        -1.3,
        1.3
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "cos(x)",
          "domain": [
            -0.524,
            5.76
          ],
          "style": "solid",
          "label": "y=cos t"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -0.8,
            -0.866
          ],
          "to": [
            6,
            -0.866
          ],
          "style": "dashed",
          "label": "y=-√3/2"
        },
        {
          "type": "segment",
          "from": [
            2.618,
            0
          ],
          "to": [
            2.618,
            -0.866
          ],
          "style": "dashed",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            3.665,
            0
          ],
          "to": [
            3.665,
            -0.866
          ],
          "style": "dashed",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 2.618,
          "y": -0.866,
          "style": "filled",
          "label": "5π/6"
        },
        {
          "x": 3.665,
          "y": -0.866,
          "style": "filled",
          "label": "7π/6"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2x-π/6=t로 치환한 뒤 변환된 범위 [-π/6, 11π/6)에서 cos t < -√3/2의 해 구간을 구하는 문항이다.",
    "primaryMethod": "2x-π/6=t로 치환해 [-π/6, 11π/6)에서 cos t < -√3/2의 해 5π/6 < t < 7π/6을 구해 x로 복원한다.",
    "decisiveStep": "cos t = -√3/2이 되는 두 각 5π/6, 7π/6을 찾아 x 구간으로 되돌리는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "정의역제한",
        "src": "stem",
        "quote": "0 <= x < π"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 13,
    "sourceQid": "P174-Q13",
    "sourceLocation": "P174 #13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프 활용",
    "tags": [
      "삼각함수",
      "절댓값",
      "최대최소"
    ],
    "content": "함수 $f(x) = 4\\sin x - |2\\sin x| + k$의 최솟값이 $-5$일 때, 최댓값은? (단, $k$는 상수이다.)",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$g(x) = 4\\sin x - |2\\sin x|$로 놓으면\n$$g(x) = \\begin{cases} 4\\sin x - 2\\sin x = 2\\sin x & (\\sin x \\ge 0) \\\\ 4\\sin x - (-2\\sin x) = 6\\sin x & (\\sin x < 0) \\end{cases}$$\n$\\sin x \\ge 0$일 때 $0 \\le 2\\sin x \\le 2$이고, $\\sin x < 0$일 때 $-6 \\le 6\\sin x < 0$이므로 $g(x)$의 최댓값은 $2$, 최솟값은 $-6$이다.\n따라서 $f(x) = g(x) + k$의 최솟값은 $-6 + k = -5$이므로 $k = 1$이고, 최댓값은 $2 + 1 = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 포함 삼각함수의 최댓값·최솟값 계산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "sin x의 부호에 따라 2sin x와 6sin x로 구간 분할하여 최댓값·최솟값을 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin x의 부호로 절댓값을 풀어 2sin x와 6sin x의 치역 합집합 [-6, 2]를 구하고 k를 결정하는 문항이다.",
    "primaryMethod": "sin x≥0과 sin x<0으로 나누어 치역 [-6, 2]를 구한 뒤 -6+k=-5에서 k=1을 얻는다.",
    "decisiveStep": "sin x<0 구간에서 6sin x의 최솟값이 -6임을 포착하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-108"
  },
  {
    "id": 14,
    "sourceQid": "P174-Q14",
    "sourceLocation": "P174 #14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수의 그래프",
    "tags": [
      "지수함수",
      "로그함수",
      "합답형"
    ],
    "content": "직선 $y = -x + 4$가 두 곡선 $y = 2^x$, $y = \\log_3 x$와 만나는 점을 각각 $\\mathrm{A}(x_1, y_1)$, $\\mathrm{B}(x_2, y_2)$라 할 때, 보기에서 옳은 것만을 있는 대로 고른 것은?\n\n[보기]\nㄱ. $y_2 < x_1$\nㄴ. $x_1 + x_2 < 4$\nㄷ. $\\dfrac{y_2}{x_2} < \\dfrac{x_1}{y_1}$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "함수 $y = 2^x$의 역함수는 $y = \\log_2 x$이고 직선 $y = -x + 4$는 직선 $y = x$에 대하여 대칭이므로 곡선 $y = \\log_2 x$와 직선 $y = -x + 4$의 교점을 $\\mathrm{C}$라 하면 $\\mathrm{C}(y_1, x_1)$이다.\nㄱ. $x > 1$에서 $\\log_3 x < \\log_2 x$이므로 점 $\\mathrm{B}(x_2, y_2)$는 점 $\\mathrm{C}(y_1, x_1)$보다 오른쪽 아래에 있어 $y_2 < x_1$이다. (참)\nㄴ. ㄱ에서 $y_2 < x_1$이고 점 $\\mathrm{B}(x_2, y_2)$가 $y = -x + 4$ 위의 점이므로 $y_2 + x_2 = 4$이다. 따라서 $x_1 + x_2 > y_2 + x_2 = 4$이다. (거짓)\nㄷ. $\\dfrac{y_2}{x_2}$는 원점 $\\mathrm{O}$와 점 $\\mathrm{B}(x_2, y_2)$를 잇는 직선의 기울기이고 $\\dfrac{x_1}{y_1}$은 원점 $\\mathrm{O}$와 점 $\\mathrm{C}(y_1, x_1)$을 잇는 직선의 기울기이므로 $\\dfrac{y_2}{x_2} < \\dfrac{x_1}{y_1}$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        4.5
      ],
      "yRange": [
        -0.5,
        4.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^x",
          "domain": [
            -0.4,
            2.2
          ],
          "style": "solid",
          "label": "y=2^x"
        },
        {
          "expr": "log(x)/log(3)",
          "domain": [
            0.6,
            4.3
          ],
          "style": "solid",
          "label": "y=log_3 x"
        },
        {
          "expr": "-x+4",
          "domain": [
            -0.2,
            4.2
          ],
          "style": "solid",
          "label": "y=-x+4"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 1.386,
          "y": 2.614,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 2.91,
          "y": 1.09,
          "style": "filled",
          "label": "B"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에 y=x 대칭점 C(y1, x1)을 설정해 좌표와 기울기를 비교하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=2^x의 역함수 y=log_2 x와의 교점 C(y1, x1)을 도입해 점 B(x2, y2)와의 위치·기울기를 비교하는 합답형 문항이다.",
    "primaryMethod": "직선 y=-x+4와 y=log_2 x의 교점 C(y1, x1)을 잡아 B(x2, y2)와 좌표 및 원점 기울기를 비교한다.",
    "decisiveStep": "A(x1, y1)의 y=x 대칭점 C(y1, x1)이 y=log_2 x와 y=-x+4의 교점임을 포착하는 단계",
    "crossConceptKeys": [
      "H22-A-02"
    ],
    "conditionKeys": [
      {
        "term": "대칭성",
        "src": "solution",
        "quote": "직선 y = x에 대하여 대칭이므로"
      }
    ],
    "integrationPattern": "CONCEPT_BLEND",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 15,
    "sourceQid": "P174-Q15",
    "sourceLocation": "P174 #15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수의 그래프",
    "tags": [
      "지수함수",
      "점근선",
      "정수좌표"
    ],
    "content": "함수 $f(x) = \\begin{cases} 2^x & (x < 3) \\\\ \\left(\\dfrac{1}{5}\\right)^{x+a} - \\left(\\dfrac{1}{5}\\right)^{3+a} + 8 & (x \\ge 3) \\end{cases}$에 대하여 $y = f(x)$의 그래프 위의 점 중에서 $y$좌표가 정수인 점의 개수가 $11$일 때, 모든 실수 $a$의 값의 범위는?",
    "choices": [
      "$-4 \\le a < -3 - \\log_5 4$",
      "$-4 < a \\le -3 - \\log_5 3$",
      "$-3 - \\log_5 3 \\le a < -3$",
      "$-3 - \\log_5 4 < a \\le -3 - \\log_5 3$",
      "$-3 - \\log_5 4 \\le a < -3 - \\log_5 3$"
    ],
    "answer": "⑤",
    "solution": "$x < 3$에서 $0 < 2^x < 8$이므로 $y$좌표가 정수인 점은 $y = 1, 2, \\dots, 7$일 때 각각 $1$개씩 총 $7$개다.\n한편 $x \\ge 3$에서 $f(x) = \\left(\\dfrac{1}{5}\\right)^{x+a} - \\left(\\dfrac{1}{5}\\right)^{3+a} + 8$은 감소함수이고 점 $(3,\\, 8)$을 지나며 점근선은 $y = -\\left(\\dfrac{1}{5}\\right)^{3+a} + 8$이다.\n전체 $y$좌표가 정수인 점이 $11$개이려면 $x \\ge 3$에서 $y = 8, 7, 6, 5$의 $4$개가 존재해야 하므로 점근선이 $4$ 이상 $5$ 미만이어야 한다.\n$$4 \\le -\\left(\\dfrac{1}{5}\\right)^{3+a} + 8 < 5 \\implies 3 < \\left(\\dfrac{1}{5}\\right)^{3+a} \\le 4$$\n밑이 $\\dfrac{1}{5} < 1$인 로그를 취하면\n$$-\\log_5 4 \\le 3 + a < -\\log_5 3 \\implies -3 - \\log_5 4 \\le a < -3 - \\log_5 3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 주어진 조각 지수함수의 정수 y좌표 개수 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        5.5
      ],
      "yRange": [
        -0.5,
        9
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^x",
          "domain": [
            -1,
            3
          ],
          "style": "solid",
          "label": "y=2^x"
        },
        {
          "expr": "0.2^(x-3.8)-0.2^(-0.8)+8",
          "domain": [
            3,
            5.5
          ],
          "style": "solid",
          "label": "x>=3"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -1,
            4.38
          ],
          "to": [
            5.5,
            4.38
          ],
          "style": "dashed",
          "label": "점근선"
        }
      ],
      "points": [
        {
          "x": 3,
          "y": 8,
          "style": "filled",
          "label": "(3, 8)"
        }
      ]
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x<3 구간의 정수 y좌표 7개를 제외한 나머지 4개가 x≥3에서 나오도록 점근선의 범위 4≤점근선<5를 세우는 고난도 문항이다.",
    "primaryMethod": "x<3에서 7개를 확보하고 x≥3에서 y=8,7,6,5의 4개가 나오도록 점근선 범위를 4≤점근선<5로 설정한다.",
    "decisiveStep": "감소함수 x≥3의 치역 경계(점근선)에 등호 포함 여부(4 포함, 5 제외)를 정확히 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "경계조건",
        "src": "solution",
        "quote": "4 <= 점근선 < 5"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 16,
    "sourceQid": "P174-Q16",
    "sourceLocation": "P174 #16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수의 활용",
    "tags": [
      "로그함수",
      "직선과교점",
      "삼각형넓이"
    ],
    "content": "기울기가 $-\\dfrac{1}{12}$인 직선 $l$이 두 곡선 $y = \\log_2 2x$, $y = \\log_2 16x$와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = \\sqrt{145}$이고 점 $\\mathrm{B}$에서 $x$축에 내린 수선의 발을 $\\mathrm{C}$라 할 때, 삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$24$",
      "$30$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "③",
    "solution": "$\\mathrm{A}(a,\\, \\log_2 2a)$, $\\mathrm{B}(b,\\, \\log_2 16b)$라 하면 ($a > b$) 직선 $\\mathrm{AB}$의 기울기가 $-\\dfrac{1}{12}$이므로\n$$\\dfrac{\\log_2 16b - \\log_2 2a}{b - a} = -\\dfrac{1}{12} \\implies \\log_2 16b - \\log_2 2a = \\dfrac{a - b}{12} \\quad \\text{…… ㉠}$$\n또 $\\overline{\\mathrm{AB}} = \\sqrt{145}$이므로\n$$\\sqrt{(a - b)^2 + \\left(\\dfrac{a - b}{12}\\right)^2} = \\dfrac{\\sqrt{145}}{12}(a - b) = \\sqrt{145} \\implies a - b = 12$$\n이를 ㉠에 대입하면 $\\log_2 \\dfrac{16b}{2a} = 1$, 즉 $\\dfrac{8b}{a} = 2$에서 $a = 4b$이다.\n$a - b = 12$와 연립하면 $b = 4$, $a = 16$이므로 $\\mathrm{B}(4,\\, 6)$, $\\mathrm{C}(4,\\, 0)$, $\\mathrm{A}(16,\\, 5)$이다.\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2} \\times \\overline{\\mathrm{BC}} \\times (a - b) = \\dfrac{1}{2} \\times 6 \\times 12 = 36$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        18
      ],
      "yRange": [
        -0.8,
        7.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "log(2*x)/log(2)",
          "domain": [
            0.6,
            17.5
          ],
          "style": "solid",
          "label": "y=log_2 2x"
        },
        {
          "expr": "log(16*x)/log(2)",
          "domain": [
            0.1,
            17.5
          ],
          "style": "solid",
          "label": "y=log_2 16x"
        },
        {
          "expr": "-x/12+19/3",
          "domain": [
            0,
            17.5
          ],
          "style": "solid",
          "label": "l"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            4,
            6
          ],
          "to": [
            4,
            0
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            4,
            0
          ],
          "to": [
            16,
            5
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 16,
          "y": 5,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 4,
          "y": 6,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 4,
          "y": 0,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그림에서 기울기와 선분 길이로 A(16,5), B(4,6), C(4,0) 좌표를 구해 넓이를 계산하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 -1/12과 선분 길이 √145로 두 교점의 x좌표 차 a-b=12를 구한 뒤 로그식으로 a=4b를 얻어 좌표를 확정하는 문항이다.",
    "primaryMethod": "기울기와 거리를 결합해 a-b=12를 먼저 구하고 로그 차가 1임을 이용해 a=4b와 연립한다.",
    "decisiveStep": "두 점 사이의 거리 √((a-b)^2+((a-b)/12)^2)=√145에서 a-b=12를 바로 추출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  },
  {
    "id": 17,
    "sourceQid": "P175-Q17",
    "sourceLocation": "P175 #17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수의 성질",
    "tags": [
      "삼각함수",
      "각변환",
      "사분면"
    ],
    "content": "$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$인 $\\theta$에 대하여 $\\sin\\theta = -\\dfrac{5}{13}$일 때,\n$$-\\sin\\left(\\dfrac{\\pi}{2} + \\theta\\right) + \\cos(\\pi - \\theta) - \\tan\\left(\\dfrac{3}{2}\\pi - \\theta\\right) = k$$\n이다. $65k$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$36$",
    "solution": "$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$에서 $\\theta$는 제$4$사분면의 각이므로 $\\cos\\theta > 0$이다.\n$$\\cos\\theta = \\sqrt{1 - \\sin^2\\theta} = \\sqrt{1 - \\left(-\\dfrac{5}{13}\\right)^2} = \\dfrac{12}{13}$$\n$$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{-\\dfrac{5}{13}}{\\dfrac{12}{13}} = -\\dfrac{5}{12}$$\n한편 $\\sin\\left(\\dfrac{\\pi}{2} + \\theta\\right) = \\cos\\theta$, $\\cos(\\pi - \\theta) = -\\cos\\theta$, $\\tan\\left(\\dfrac{3}{2}\\pi - \\theta\\right) = \\dfrac{1}{\\tan\\theta}$이므로\n$$\\begin{aligned}k &= -\\cos\\theta - \\cos\\theta - \\dfrac{1}{\\tan\\theta} = -2\\cos\\theta - \\dfrac{1}{\\tan\\theta} \\\\ &= -2 \\times \\dfrac{12}{13} - \\left(-\\dfrac{12}{5}\\right) = -\\dfrac{24}{13} + \\dfrac{12}{5} = \\dfrac{36}{65}\\end{aligned}$$\n따라서 $65k = 65 \\times \\dfrac{36}{65} = 36$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 삼각함수 각 변환 및 사분면 부호 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사분면 부호로 cosθ, tanθ를 구하고 각 변환 식에 대입하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면 부호로 cosθ, tanθ를 구한 뒤 각 변환 공식으로 식을 간단히 하여 대입하는 서술형 문항이다.",
    "primaryMethod": "4사분면 조건으로 cosθ=12/13, tanθ=-5/12를 구하고 각 변환 식 -2cosθ-1/tanθ에 대입한다.",
    "decisiveStep": "tan(3π/2 - θ) = 1/tanθ로 정확히 변환해 -2cosθ - 1/tanθ를 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "범위",
        "src": "stem",
        "quote": "3π/2 < θ < 2π"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 18,
    "sourceQid": "P175-Q18",
    "sourceLocation": "P175 #18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그의 뜻",
    "tags": [
      "로그정의조건",
      "밑조건",
      "진수조건"
    ],
    "content": "$\\log_{(x-1)^2}(-x^2 + 2x + 8)$이 정의되도록 하는 모든 정수 $x$의 값의 합을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$2$",
    "solution": "밑의 조건에서 $(x - 1)^2 > 0$이고 $(x - 1)^2 \\ne 1$이어야 하므로\n$x \\ne 1$이고 $x - 1 \\ne \\pm 1$, 즉 $x \\ne 0$, $x \\ne 1$, $x \\ne 2$이다. …… ㉠\n진수의 조건에서 $-x^2 + 2x + 8 > 0$이므로\n$$x^2 - 2x - 8 < 0 \\implies (x + 2)(x - 4) < 0 \\implies -2 < x < 4 \\quad \\text{…… ㉡}$$\n㉠, ㉡의 공통범위는 $-2 < x < 0$ 또는 $0 < x < 1$ 또는 $1 < x < 2$ 또는 $2 < x < 4$이다.\n따라서 만족시키는 정수 $x$는 $-1$, $3$이므로 모든 정수 $x$의 값의 합은 $-1 + 3 = 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그의 밑·진수 조건 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 조건 3개 제외값과 이차부등식 진수 조건의 교집합을 구하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 밑 조건((x-1)^2>0, ≠1)과 진수 조건(-x^2+2x+8>0)을 동시에 만족시키는 정수를 찾는 서술형 문항이다.",
    "primaryMethod": "밑 조건에서 x≠0, 1, 2를 제외하고 진수 이차부등식 -2<x<4 안의 정수를 합한다.",
    "decisiveStep": "(x-1)^2≠1에서 x=0과 x=2를 모두 제외하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "진수조건",
        "src": "solution",
        "quote": "진수의 조건에서 -x^2+2x+8>0"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_DEFINITION",
    "templateKey": "TPL_H22A_01_LOG_DEFINITION_074",
    "rpmPrimaryRecordId": "H2-M1-RPM-074"
  },
  {
    "id": 19,
    "sourceQid": "P175-Q19",
    "sourceLocation": "P175 #19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그부등식",
    "tags": [
      "로그부등식",
      "진수조건"
    ],
    "content": "부등식 $\\log_{\\frac{1}{2}}\\{\\log_{\\frac{1}{3}}(\\log_{27} x)\\} > 0$을 만족시키는 모든 정수 $x$의 개수를 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$23$",
    "solution": "진수의 조건에서 $\\log_{\\frac{1}{3}}(\\log_{27} x) > 0$, $\\log_{27} x > 0$, $x > 0$이어야 한다.\n- $\\log_{\\frac{1}{3}}(\\log_{27} x) > \\log_{\\frac{1}{3}} 1 \\implies \\log_{27} x < 1 \\implies x < 27$\n- $\\log_{27} x > \\log_{27} 1 \\implies x > 1$\n따라서 진수의 조건은 $1 < x < 27$이다. …… ㉠\n주어진 부등식 $\\log_{\\frac{1}{2}}\\{\\log_{\\frac{1}{3}}(\\log_{27} x)\\} > \\log_{\\frac{1}{2}} 1$에서\n$$\\log_{\\frac{1}{3}}(\\log_{27} x) < 1 = \\log_{\\frac{1}{3}} \\dfrac{1}{3} \\implies \\log_{27} x > \\dfrac{1}{3} \\implies x > 27^{\\frac{1}{3}} = 3 \\quad \\text{…… ㉡}$$\n㉠, ㉡의 공통부분은 $3 < x < 27$이므로 정수 $x$는 $4, 5, \\dots, 26$의 $23$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 3중 합성 로그부등식 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "바깥쪽에서 안쪽으로 진수 조건과 부등식을 차례로 풀어 공통범위를 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3중 로그의 진수 조건(1<x<27)과 밑이 1보다 작은 부등호 방향 반전을 단계별로 풀어 정수 개수를 구하는 서술형 문항이다.",
    "primaryMethod": "진수 조건 1<x<27을 먼저 구한 뒤 2단계 로그부등식을 풀어 x>3과의 교집합을 구한다.",
    "decisiveStep": "밑 1/2, 1/3이 1보다 작으므로 부등식을 풀 때마다 부등호 방향을 반전시키는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "진수조건",
        "src": "solution",
        "quote": "진수의 조건에서 1 < x < 27"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 20,
    "sourceQid": "P175-Q20",
    "sourceLocation": "P175 #20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "거듭제곱근",
    "tags": [
      "거듭제곱근",
      "자연수조건",
      "실근개수"
    ],
    "content": "$2$ 이상 $15$ 미만의 자연수 $n$이 다음 조건을 만족시킨다.\n\n(가) $(\\sqrt[n]{64})^3$의 값이 자연수이다.\n(나) $n^2 - 8n + 12$의 $n$제곱근 중 음의 실수인 것이 존재한다.\n\n자연수 $n$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$3$",
    "solution": "조건 (가)에서 $(\\sqrt[n]{64})^3 = (2^{\\frac{6}{n}})^3 = 2^{\\frac{18}{n}}$의 값이 자연수이므로 $n$은 $18$의 양의 약수이다.\n$2 \\le n < 15$인 자연수 중 $18$의 약수는 $n = 2, 3, 6, 9$이다.\n조건 (나)에서 $A = n^2 - 8n + 12 = (n - 2)(n - 6)$이라 할 때,\n(i) $n = 2$ 또는 $n = 6$일 때: $A = 0$이므로 $n$제곱근은 $0$뿐이어서 음의 실수가 존재하지 않는다.\n(ii) $n = 3$일 때: $A = (3 - 2)(3 - 6) = -3 < 0$이고 $n = 3$은 홀수이므로 $-3$의 세제곱근 중 음의 실수 $\\sqrt[3]{-3} = -\\sqrt[3]{3}$이 존재한다.\n(iii) $n = 9$일 때: $A = (9 - 2)(9 - 6) = 21 > 0$이고 $n = 9$는 홀수이므로 $21$의 아홉제곱근 중 실수는 양수 $\\sqrt[9]{21}$뿐이어서 음의 실수가 존재하지 않는다.\n따라서 조건을 만족시키는 자연수 $n$의 값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 조건과 거듭제곱근 실근 존재 조건으로 구성된 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "약수 후보 4개를 n의 홀짝과 식의 부호로 경우 분류해 검증하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 지수의 자연수 조건으로 n의 약수 후보를 좁힌 뒤 n의 홀짝과 부호에 따른 음의 실수 존재성을 판정하는 서술형 문항이다.",
    "primaryMethod": "2^(18/n)이 자연수인 후보 n∈{2,3,6,9}를 구한 뒤 각각 n제곱근 중 음의 실수 존재 여부를 판정한다.",
    "decisiveStep": "n이 홀수일 때 음수의 n제곱근만 음의 실수이고 양수의 n제곱근은 양수임을 구별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "음수",
        "src": "stem",
        "quote": "음의 실수인 것이 존재한다"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_ROOT_REAL",
    "templateKey": "TPL_H22A_01_ROOT_REAL_068",
    "rpmPrimaryRecordId": "H2-M1-RPM-068"
  }
];
