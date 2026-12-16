window.examTitle = "백발백중 대수(상) 실전 모의고사 4회 P180-183 유사 20문항";
window.examDisplayTitle = "백발백중 대수(상) 실전 모의고사 4회 (P180~183) 1:1 유사문항 20제";
window.examMeta = {
  "stem": "백발백중_대수_실전모의고사4회_P180-183_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P180-183",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 20,
  "generatedAt": "2026-12-03"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P180-Q01",
    "sourceLocation": "P180 #01",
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
      "유리수지수"
    ],
    "content": "$a > 0$, $a \\ne 1$일 때, $\\sqrt[4]{\\dfrac{\\sqrt[3]{a^4}}{\\sqrt{a^2}}} \\times \\sqrt[3]{\\dfrac{\\sqrt{a^3}}{\\sqrt[4]{a}}} = a^k$을 만족시키는 유리수 $k$의 값은?",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "④",
    "solution": "거듭제곱근을 유리수 지수로 나타내면\n$$\\begin{aligned}\\sqrt[4]{\\dfrac{\\sqrt[3]{a^4}}{\\sqrt{a^2}}} \\times \\sqrt[3]{\\dfrac{\\sqrt{a^3}}{\\sqrt[4]{a}}} &= \\left(\\dfrac{a^{\\frac{4}{3}}}{a}\\right)^{\\frac{1}{4}} \\times \\left(\\dfrac{a^{\\frac{3}{2}}}{a^{\\frac{1}{4}}}\\right)^{\\frac{1}{3}} \\\\ &= \\left(a^{\\frac{1}{3}}\\right)^{\\frac{1}{4}} \\times \\left(a^{\\frac{5}{4}}\\right)^{\\frac{1}{3}} \\\\ &= a^{\\frac{1}{12}} \\times a^{\\frac{5}{12}} = a^{\\frac{1}{12} + \\frac{5}{12}} = a^{\\frac{1}{2}}\\end{aligned}$$\n따라서 $k = \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 유리수 지수 계산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근을 분수 지수로 고쳐 지수법칙으로 합산하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다중 거듭제곱근 분수식을 유리수 지수로 바꾸어 지수법칙으로 k를 구하는 기본 문항이다.",
    "primaryMethod": "안쪽 거듭제곱근부터 분수 지수로 바꾸어 지수의 차와 곱, 합을 계산한다.",
    "decisiveStep": "두 인수를 각각 a^(1/12), a^(5/12)로 정리해 지수를 더하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "양수",
        "src": "stem",
        "quote": "a > 0, a != 1"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_EXPONENT_EXTENSION",
    "templateKey": "TPL_H22A_01_EXPONENT_EXTENSION_069",
    "rpmPrimaryRecordId": "H2-M1-RPM-069"
  },
  {
    "id": 2,
    "sourceQid": "P180-Q02",
    "sourceLocation": "P180 #02",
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
    "category": "지수법칙",
    "tags": [
      "지수함수",
      "지수법칙"
    ],
    "content": "함수 $f(x) = 2^x$에 대하여 $f(3) = p$, $f(-2) = q$이고 $f(k) = p^4 q^3$일 때, $k$의 값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$p = f(3) = 2^3$, $q = f(-2) = 2^{-2}$이므로\n$$f(k) = 2^k = p^4 q^3 = (2^3)^4 \\times (2^{-2})^3 = 2^{12} \\times 2^{-6} = 2^6$$\n따라서 $k = 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 지수함숫값과 지수법칙 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱의 지수법칙으로 2^k=2^6을 구하는 풀이"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(x)=2^x의 함숫값을 거듭제곱 꼴로 대입해 지수법칙으로 k를 구하는 기본 문항이다.",
    "primaryMethod": "p=2^3, q=2^(-2)를 p^4 q^3에 대입해 밑이 2인 지수를 비교한다.",
    "decisiveStep": "(2^3)^4 × (2^(-2))^3 = 2^(12-6) = 2^6으로 지수를 합산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_071",
    "rpmPrimaryRecordId": "H2-M1-RPM-071"
  },
  {
    "id": 3,
    "sourceQid": "P180-Q03",
    "sourceLocation": "P180 #03",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
      "삼각형판정"
    ],
    "content": "삼각형 $\\mathrm{ABC}$의 세 변의 길이 $a$, $b$, $c$에 대하여\n$$\\log(a^2 + b^2 + c^2) = \\log(ab + bc + ca)$$\n가 성립할 때, 삼각형 $\\mathrm{ABC}$는 어떤 삼각형인가?",
    "choices": [
      "$a = b$인 이등변삼각형",
      "정삼각형",
      "$b = c$인 이등변삼각형",
      "빗변의 길이가 $b$인 직각삼각형",
      "빗변의 길이가 $c$인 직각삼각형"
    ],
    "answer": "②",
    "solution": "로그의 진수가 같으므로\n$$a^2 + b^2 + c^2 = ab + bc + ca$$\n$a^2 + b^2 + c^2 - ab - bc - ca = 0$의 양변에 $2$를 곱하여 완전제곱식으로 묶으면\n$$\\dfrac{1}{2}\\left\\{(a - b)^2 + (b - c)^2 + (c - a)^2\\right\\} = 0$$\n$a$, $b$, $c$는 실수이므로 $a = b = c$이다.\n따라서 삼각형 $\\mathrm{ABC}$는 정삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 등식에서 세 변의 대수 관계식을 유도해 삼각형을 판정하는 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 등치 후 완전제곱식의 합이 0임을 이용하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 진수가 같음을 이용해 a^2+b^2+c^2=ab+bc+ca를 얻고 완전제곱식 합으로 변형해 정삼각형임을 판정하는 문항이다.",
    "primaryMethod": "진수 등치 후 (a-b)^2+(b-c)^2+(c-a)^2=0으로 변형해 a=b=c를 얻는다.",
    "decisiveStep": "a^2+b^2+c^2-ab-bc-ca=0을 세 완전제곱식의 합 꼴로 변형하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
    "rpmPrimaryRecordId": "H2-M1-RPM-075"
  },
  {
    "id": 4,
    "sourceQid": "P180-Q04",
    "sourceLocation": "P180 #04",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
      "최대최소"
    ],
    "content": "정의역이 $\\{x \\mid 0 \\le x \\le 12\\}$인 함수 $y = 2\\log_{\\frac{1}{2}}(x + k)$의 최댓값이 $-4$, 최솟값이 $m$일 때, $k - m$의 값은? (단, $k$는 상수이다.)",
    "choices": [
      "$-4$",
      "$4$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": "③",
    "solution": "함수 $y = 2\\log_{\\frac{1}{2}}(x + k)$ ($0 \\le x \\le 12$)는 밑이 $\\dfrac{1}{2} < 1$이므로 감소함수이다.\n따라서 $x = 0$일 때 최댓값, $x = 12$일 때 최솟값을 갖는다.\n최댓값이 $-4$이므로\n$$2\\log_{\\frac{1}{2}} k = -4 \\implies \\log_{\\frac{1}{2}} k = -2 \\implies k = \\left(\\dfrac{1}{2}\\right)^{-2} = 4$$\n따라서 최솟값은\n$$m = 2\\log_{\\frac{1}{2}}(12 + 4) = 2\\log_{\\frac{1}{2}} 16 = 2 \\times (-4) = -8$$\n그러므로 $k - m = 4 - (-8) = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그함수 구간 최대·최소 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 1/2<1인 감소함수의 양 끝점 함숫값으로 k와 m을 구하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 1/2인 로그함수의 감소성을 이용해 x=0에서 최댓값으로 k를 구하고 x=12에서 최솟값 m을 계산하는 문항이다.",
    "primaryMethod": "감소함수이므로 x=0에서 최댓값 -4로부터 k=4를 구하고 x=12를 대입해 m=-8을 얻는다.",
    "decisiveStep": "밑 1/2<1이므로 최댓값이 구간의 왼쪽 끝 x=0에서 발생함을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "정의역제한",
        "src": "stem",
        "quote": "0 <= x <= 12"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-093"
  },
  {
    "id": 5,
    "sourceQid": "P180-Q05",
    "sourceLocation": "P180 #05",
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
    "category": "로그의 뜻",
    "tags": [
      "로그정의",
      "자연수조건"
    ],
    "content": "$2$ 이상의 자연수 $n$에 대하여 $4\\log_n 2$의 값이 자연수가 되도록 하는 모든 $n$의 값의 합은?",
    "choices": [
      "$22$",
      "$18$",
      "$20$",
      "$24$",
      "$26$"
    ],
    "answer": "①",
    "solution": "$4\\log_n 2 = k$ ($k$는 자연수)라 하면 $\\log_n 2 = \\dfrac{k}{4}$에서 $n^{\\frac{k}{4}} = 2$, 즉 $n = 2^{\\frac{4}{k}}$이다.\n$n$이 $2$ 이상의 자연수이려면 $\\dfrac{4}{k}$이 자연수이어야 하므로 $k$는 $4$의 양의 약수이다.\n따라서 $k = 1, 2, 4$일 때\n- $k = 1 \\implies n = 2^4 = 16$\n- $k = 2 \\implies n = 2^2 = 4$\n- $k = 4 \\implies n = 2^1 = 2$\n이므로 모든 $n$의 값의 합은 $16 + 4 + 2 = 22$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그 자연수 조건 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "n=2^(4/k) 꼴로 고쳐 4의 약수 k를 열거하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4log_n 2 = k(자연수)를 n = 2^(4/k)로 고쳐 k가 4의 양의 약수임을 이용해 n의 합을 구하는 문항이다.",
    "primaryMethod": "4log_n 2 = k에서 n = 2^(4/k)를 얻고 4/k이 자연수가 되는 k=1,2,4를 대입한다.",
    "decisiveStep": "n=2^(4/k)이 자연수가 되려면 지수 4/k이 자연수여야 함을 포착하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_DEFINITION",
    "templateKey": "TPL_H22A_01_LOG_DEFINITION_073",
    "rpmPrimaryRecordId": "H2-M1-RPM-073"
  },
  {
    "id": 6,
    "sourceQid": "P180-Q06",
    "sourceLocation": "P180 #06",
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
      "평행이동"
    ],
    "content": "함수 $y = \\left(\\dfrac{1}{2}\\right)^x$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 그래프가 직선 $x = 1$과 만나는 점의 $y$좌표를 $p$, $y$축과 만나는 점의 $y$좌표를 $q$라 할 때, $p + q$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "함수 $y = \\left(\\dfrac{1}{2}\\right)^x$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 그래프의 식은\n$$y = \\left(\\dfrac{1}{2}\\right)^{x-3} - 2$$\n직선 $x = 1$과 만나는 점의 $y$좌표는 $p = \\left(\\dfrac{1}{2}\\right)^{1-3} - 2 = 4 - 2 = 2$이고,\n$y$축($x = 0$)과 만나는 점의 $y$좌표는 $q = \\left(\\dfrac{1}{2}\\right)^{0-3} - 2 = 8 - 2 = 6$이다.\n따라서 $p + q = 2 + 6 = 8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 평행이동 후 x=1, x=0 대입값을 구하는 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 식을 세워 x=1과 x=0을 대입하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수를 평행이동한 식을 구한 뒤 x=1, x=0을 각각 대입해 p+q를 구하는 문항이다.",
    "primaryMethod": "평행이동 식 y=(1/2)^(x-3)-2를 세워 x=1과 x=0을 대입한다.",
    "decisiveStep": "x축 방향 3, y축 방향 -2 평행이동식을 정확히 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 7,
    "sourceQid": "P181-Q07",
    "sourceLocation": "P181 #07",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수의 뜻",
    "tags": [
      "삼각함수부호",
      "절댓값"
    ],
    "content": "$\\sin\\theta + \\cos\\theta < 0$, $\\sin\\theta\\cos\\theta > 0$을 동시에 만족시키는 각 $\\theta$에 대하여\n$$|\\cos\\theta| - \\sqrt{\\tan^2\\theta} + |\\cos\\theta - \\tan\\theta|$$\n를 간단히 하면?",
    "choices": [
      "$-2\\cos\\theta - 2\\tan\\theta$",
      "$-2\\cos\\theta$",
      "$-2\\tan\\theta$",
      "$2\\cos\\theta$",
      "$2\\tan\\theta$"
    ],
    "answer": "②",
    "solution": "$\\sin\\theta\\cos\\theta > 0$이고 $\\sin\\theta + \\cos\\theta < 0$이므로 $\\sin\\theta < 0$, $\\cos\\theta < 0$이다.\n따라서 $\\theta$는 제$3$사분면의 각이므로 $\\tan\\theta > 0$이고, $\\cos\\theta - \\tan\\theta < 0$이다.\n그러므로 구하는 식을 간단히 하면\n$$\\begin{aligned}|\\cos\\theta| - \\sqrt{\\tan^2\\theta} + |\\cos\\theta - \\tan\\theta| &= |\\cos\\theta| - |\\tan\\theta| + |\\cos\\theta - \\tan\\theta| \\\\ &= -\\cos\\theta - \\tan\\theta - (\\cos\\theta - \\tan\\theta) \\\\ &= -2\\cos\\theta\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 부호 조건으로 절댓값과 제곱근을 정리하는 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제3사분면 부호 판정 후 각 절댓값을 벗겨 동류항을 정리하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sinθ+cosθ<0과 sinθcosθ>0에서 제3사분면임을 판정하고 절댓값과 √tan²θ의 부호를 벗겨 간단히 하는 문항이다.",
    "primaryMethod": "θ가 제3사분면이므로 cosθ<0, tanθ>0임을 이용해 절댓값을 벗긴다.",
    "decisiveStep": "cosθ<0, tanθ>0으로부터 cosθ-tanθ<0임을 판정해 부호를 반전시키는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
    "rpmPrimaryRecordId": "H2-M1-RPM-098"
  },
  {
    "id": 8,
    "sourceQid": "P181-Q08",
    "sourceLocation": "P181 #08",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수의 그래프",
    "tags": [
      "로그함수",
      "그래프개형"
    ],
    "content": "직선 $y = ax + b$가 다음 조건을 만족한다. 직선은 오른쪽 아래로 향하고 $y$절편은 $1$보다 크다. 이때 다음 중 함수 $y = \\log_b(ax)$의 그래프에 대한 설명으로 알맞은 것은? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "정의역은 $\\{x \\mid x > 0\\}$이고, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "정의역은 $\\{x \\mid x < 0\\}$이고, $x$의 값이 증가하면 $y$의 값은 감소한다.",
      "정의역은 $\\{x \\mid x < 0\\}$이고, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "정의역은 $\\{x \\mid x > 0\\}$이고, $x$의 값이 증가하면 $y$의 값은 감소한다.",
      "그래프의 점근선은 직선 $y = 0$이다."
    ],
    "answer": "②",
    "solution": "직선 $y = ax + b$의 그래프에서 기울기가 음수이므로 $a < 0$이고, $y$절편이 $1$보다 크므로 $b > 1$이다.\n함수 $y = \\log_b(ax)$가 정의되려면 진수의 조건에서 $ax > 0$이어야 하므로 $a < 0$에서 정의역은 $\\{x \\mid x < 0\\}$이다.\n또한 $b > 1$이고 $x$의 값이 증가하면 $ax$의 값은 감소하므로 $y = \\log_b(ax)$의 값도 감소한다.\n따라서 옳은 설명은 ②이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.5,
        3
      ],
      "yRange": [
        -1,
        3
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-0.8*x + 1.8",
          "domain": [
            -1.2,
            2.8
          ],
          "style": "solid",
          "label": "y=ax+b"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 0,
          "y": 1,
          "style": "filled",
          "label": "1"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직선 그래프에서 a<0, b>1 부호를 판정한 뒤 로그함수의 정의역과 증감을 해석하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수 그래프에서 a<0, b>1을 읽어 y=log_b(ax)의 진수 조건(x<0)과 증감(감소)을 판정하는 문항이다.",
    "primaryMethod": "직선에서 a<0, b>1을 읽고 진수 조건 ax>0으로 정의역 x<0과 감소성을 판정한다.",
    "decisiveStep": "a<0이므로 진수 조건 ax>0에서 정의역이 x<0이 되고 ax가 감소해 y도 감소함을 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "진수조건",
        "src": "solution",
        "quote": "ax > 0이어야 하므로 x < 0"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 9,
    "sourceQid": "P181-Q09",
    "sourceLocation": "P181 #09",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "category": "지수법칙",
    "tags": [
      "지수법칙",
      "실생활활용"
    ],
    "content": "맨눈으로 보이는 별 중에서 가장 밝은 별을 $1$등성, 가장 어두운 별을 $6$등성으로 분류한다. $1$등성에서 $6$등성까지의 밝기는 일정한 비율로 감소하고, $1$등성의 밝기는 $6$등성의 밝기의 $1000$배라 할 때, $2$등성의 밝기는 $5$등성의 밝기의 $10^P$배이다. $P$의 값은?",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{6}{5}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{9}{5}$"
    ],
    "answer": "⑤",
    "solution": "$n$등성의 밝기를 $(n+1)$등성의 밝기의 $r$배라 하고, $6$등성의 밝기를 $a$라 하면 $1$등성의 밝기는 $ar^5$이다.\n$1$등성의 밝기가 $6$등성의 밝기의 $1000$배이므로\n$$ar^5 = 1000a \\implies r^5 = 10^3 \\implies r = 10^{\\frac{3}{5}}$$\n따라서 $2$등성의 밝기는 $5$등성의 밝기의 $r^3$배, 즉 $\\left(10^{\\frac{3}{5}}\\right)^3 = 10^{\\frac{9}{5}}$배이므로 $P = \\dfrac{9}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "별의 등급과 밝기 비율 조건이 텍스트로 주어진 실생활 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비 관계 r^5=10^3에서 공비 r을 구하고 r^3의 지수를 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "별의 등급 차가 1일 때 밝기 비를 r로 두어 r^5=10^3에서 r=10^(3/5)을 구하고 r^3의 지수 P를 구하는 문항이다.",
    "primaryMethod": "1등급 차 밝기 비를 r로 놓아 r^5=10^3에서 r=10^(3/5)을 구하고 r^3을 계산한다.",
    "decisiveStep": "2등성과 5등성의 등급 차가 3이므로 r^3=(10^(3/5))^3=10^(9/5)임을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "일정",
        "src": "stem",
        "quote": "일정한 비율로 감소"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
    "rpmPrimaryRecordId": "H2-M1-RPM-072"
  },
  {
    "id": 10,
    "sourceQid": "P181-Q10",
    "sourceLocation": "P181 #10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
      "삼각방정식",
      "대칭성",
      "근의합"
    ],
    "content": "$0 \\le x < 2\\pi$일 때, 함수 $y = \\sin 4x$의 그래프와 직선 $y = -\\dfrac{1}{4}$의 모든 교점의 $x$좌표의 합은?",
    "choices": [
      "$5\\pi$",
      "$6\\pi$",
      "$7\\pi$",
      "$8\\pi$",
      "$9\\pi$"
    ],
    "answer": "⑤",
    "solution": "함수 $y = \\sin 4x$의 주기는 $\\dfrac{2\\pi}{4} = \\dfrac{\\pi}{2}$이므로 $0 \\le x < 2\\pi$에서 $y = \\sin 4x$의 그래프와 직선 $y = -\\dfrac{1}{4}$의 교점은 각 주기마다 $2$개씩 총 $8$개이다.\n각 주기의 두 교점은 차례대로 직선 $x = \\dfrac{3}{8}\\pi$, $x = \\dfrac{7}{8}\\pi$, $x = \\dfrac{11}{8}\\pi$, $x = \\dfrac{15}{8}\\pi$에 대하여 대칭이므로\n$$\\begin{aligned}(\\text{모든 교점의 }x\\text{좌표의 합}) &= 2\\left(\\dfrac{3}{8}\\pi + \\dfrac{7}{8}\\pi + \\dfrac{11}{8}\\pi + \\dfrac{15}{8}\\pi\\right) \\\\ &= 2 \\times \\dfrac{36}{8}\\pi = 9\\pi\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 삼각방정식 근의 합 대칭성 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        6.5
      ],
      "yRange": [
        -1.3,
        1.3
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "sin(4*x)",
          "domain": [
            0,
            6.283
          ],
          "style": "solid",
          "label": "y=sin 4x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            -0.25
          ],
          "to": [
            6.283,
            -0.25
          ],
          "style": "solid",
          "label": "y=-1/4"
        }
      ],
      "points": []
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 π/2인 사인함수의 4개 주기에서 음수 선분 y=-1/4와의 교점 8개를 각 주기의 대칭축 x=(3+4k)π/8로 합산하는 문항이다.",
    "primaryMethod": "4개 주기의 두 교점 쌍이 대칭인 직선 x=3π/8, 7π/8, 11π/8, 15π/8의 2배를 모두 더한다.",
    "decisiveStep": "각 주기에서 y=-1/4와의 두 교점이 골짜기 대칭축 x=(3+4k)π/8에 대칭임을 이용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "대칭성",
        "src": "solution",
        "quote": "대칭이므로"
      },
      {
        "term": "정의역제한",
        "src": "stem",
        "quote": "0 <= x < 2π"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-107"
  },
  {
    "id": 11,
    "sourceQid": "P181-Q11",
    "sourceLocation": "P181 #11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
      "망원곱"
    ],
    "content": "함수 $f(x) = \\log_3\\left(\\dfrac{2}{2x - 1} + 1\\right)$에 대하여\n$$f(1) + f(2) + f(3) + \\cdots + f(n) = 3$$\n을 만족시키는 자연수 $n$의 값은?",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$f(x) = \\log_3\\left(\\dfrac{2}{2x - 1} + 1\\right) = \\log_3 \\dfrac{2x + 1}{2x - 1}$이므로\n$$\\begin{aligned}f(1) + f(2) + \\cdots + f(n) &= \\log_3 \\dfrac{3}{1} + \\log_3 \\dfrac{5}{3} + \\log_3 \\dfrac{7}{5} + \\cdots + \\log_3 \\dfrac{2n + 1}{2n - 1} \\\\ &= \\log_3\\left(\\dfrac{3}{1} \\times \\dfrac{5}{3} \\times \\dfrac{7}{5} \\times \\cdots \\times \\dfrac{2n + 1}{2n - 1}\\right) \\\\ &= \\log_3(2n + 1)\\end{aligned}$$\n따라서 $\\log_3(2n + 1) = 3$에서 $2n + 1 = 3^3 = 27$이므로 $2n = 26$, 즉 $n = 13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그 합 망원곱 계산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수를 통분해 연속 약분되는 망원곱으로 정리하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수를 (2x+1)/(2x-1)로 통분한 뒤 로그의 합을 진수의 망원곱으로 약분해 n을 구하는 문항이다.",
    "primaryMethod": "f(x)=log_3((2x+1)/(2x-1))로 통분해 합을 진수의 곱으로 바꾸어 연속 약분한다.",
    "decisiveStep": "3/1 × 5/3 × ... × (2n+1)/(2n-1)이 약분되어 log_3(2n+1)만 남는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
    "rpmPrimaryRecordId": "H2-M1-RPM-075"
  },
  {
    "id": 12,
    "sourceQid": "P182-Q12",
    "sourceLocation": "P182 #12",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수의 성질",
    "tags": [
      "삼각방정식",
      "삼각형내각"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $4\\cos^2 A - 9\\cos A + 2 = 0$이 성립할 때, $\\sin(B + C)$의 값은?",
    "choices": [
      "$-\\dfrac{\\sqrt{15}}{4}$",
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{\\sqrt{15}}{4}$"
    ],
    "answer": "⑤",
    "solution": "$4\\cos^2 A - 9\\cos A + 2 = 0$에서 $(4\\cos A - 1)(\\cos A - 2) = 0$이다.\n$0 < A < \\pi$에서 $-1 < \\cos A < 1$이므로 $\\cos A = \\dfrac{1}{4}$이다.\n한편 삼각형 $\\mathrm{ABC}$에서 $A + B + C = \\pi$, 즉 $B + C = \\pi - A$이고 $0 < A < \\pi$에서 $\\sin A > 0$이므로\n$$\\sin(B + C) = \\sin(\\pi - A) = \\sin A = \\sqrt{1 - \\cos^2 A} = \\sqrt{1 - \\left(\\dfrac{1}{4}\\right)^2} = \\dfrac{\\sqrt{15}}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 내각의 합과 삼각함수 이차식 조건으로 구성된 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해로 cos A=1/4을 구하고 sin(π-A)=sin A>0으로 값을 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식을 풀어 cos A=1/4을 얻고, 삼각형 내각 조건 B+C=π-A와 sin A>0을 적용하는 문항이다.",
    "primaryMethod": "이차방정식에서 cos A=1/4을 구하고 sin(B+C)=sin A=√(1-cos²A)를 계산한다.",
    "decisiveStep": "0<A<π 범위에서 cos A=2를 버리고 sin A>0을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 13,
    "sourceQid": "P182-Q13",
    "sourceLocation": "P182 #13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
      "산술기하평균",
      "최솟값"
    ],
    "content": "두 실수 $x$, $y$에 대하여 $x + 2y = 8$일 때, $2^x + 4^y$의 최솟값은?",
    "choices": [
      "$16$",
      "$24$",
      "$32$",
      "$40$",
      "$48$"
    ],
    "answer": "③",
    "solution": "$x + 2y = 8$에서 $2y = 8 - x$이고 $2^x > 0$, $4^y = 2^{2y} > 0$이므로 산술평균과 기하평균의 관계에 의하여\n$$\\begin{aligned}2^x + 4^y &= 2^x + 2^{2y} = 2^x + 2^{8-x} \\\\ &\\ge 2\\sqrt{2^x \\times 2^{8-x}} = 2\\sqrt{2^8} = 2 \\times 16 = 32\\end{aligned}$$\n(단, 등호는 $2^x = 2^{8-x}$, 즉 $x = 4$, $y = 2$일 때 성립한다.)\n따라서 $2^x + 4^y$의 최솟값은 $32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 지수식의 산술·기하 평균 최솟값 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양수 조건 2^x>0, 4^y>0에 산술·기하 평균 부등식을 적용하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4^y=2^(2y)로 밑을 통일하고 x+2y=8 조건과 산술·기하 평균 부등식으로 최솟값을 구하는 문항이다.",
    "primaryMethod": "2^x>0, 2^(8-x)>0에 산술·기하 평균 부등식을 적용한다.",
    "decisiveStep": "두 양수 항의 곱 2^x × 2^(8-x) = 2^8이 상수가 됨을 확인하고 등호 조건 x=4를 검증하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
    "rpmPrimaryRecordId": "H2-M1-RPM-072"
  },
  {
    "id": 14,
    "sourceQid": "P182-Q14",
    "sourceLocation": "P182 #14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
      "접선",
      "부채꼴넓이"
    ],
    "content": "중심이 $\\mathrm{O}$이고 반지름의 길이가 $3\\sqrt{3}$인 원 밖의 한 점 $\\mathrm{P}$에서 원에 그은 두 접선의 접점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\angle\\mathrm{AOB} = \\dfrac{\\pi}{3}$일 때, 두 선분 $PA$, $PB$와 작은 호 $AB$로 둘러싸인 도형의 넓이는 $a\\sqrt{3} + b\\pi$이다. 유리수 $a$, $b$에 대하여 $a + b$의 값은?",
    "choices": [
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{OA}} = 3\\sqrt{3}$, $\\angle\\mathrm{POA} = \\dfrac{\\pi}{6}$, $\\angle\\mathrm{PAO} = \\dfrac{\\pi}{2}$이므로 직각삼각형 $\\mathrm{APO}$에서\n$$\\overline{\\mathrm{AP}} = \\overline{\\mathrm{OA}}\\tan\\dfrac{\\pi}{6} = 3\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{3} = 3$$\n사각형 $\\mathrm{APBO}$의 넓이는 $2\\triangle\\mathrm{APO} = 2 \\times \\left(\\dfrac{1}{2} \\times 3 \\times 3\\sqrt{3}\\right) = 9\\sqrt{3}$이고,\n부채꼴 $\\mathrm{AOB}$의 넓이는 $\\dfrac{1}{2} \\times (3\\sqrt{3})^2 \\times \\dfrac{\\pi}{3} = \\dfrac{9}{2}\\pi$이다.\n따라서 색칠한 도형의 넓이는 $9\\sqrt{3} - \\dfrac{9}{2}\\pi$이므로 $a = 9$, $b = -\\dfrac{9}{2}$이고,\n$$a + b = 9 + \\left(-\\dfrac{9}{2}\\right) = \\dfrac{9}{2}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 밖의 점 P에서 그은 두 접선과 호 AB로 둘러싸인 음영 영역 도형으로 전용 기하 엔진 지원 대기"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직각삼각형 APO의 접선 길이 3을 구해 사각형 넓이에서 부채꼴 넓이를 빼는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 밖 접선 사각형 APBO에서 접선 길이 AP=3√3 tan(π/6)=3을 구한 뒤 사각형과 부채꼴 넓이의 차를 구하는 문항이다.",
    "primaryMethod": "직각삼각형 APO에서 AP=3을 구해 사각형 APBO 넓이에서 부채꼴 AOB 넓이를 뺀다.",
    "decisiveStep": "중심각 π/3의 절반 π/6을 이용해 접선 길이 AP=3을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "직각",
        "src": "solution",
        "quote": "∠PAO = π/2"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 15,
    "sourceQid": "P182-Q15",
    "sourceLocation": "P182 #15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "content": "양수 $a$, $b$에 대하여 $a^2 < a < b < b^2$일 때, 보기에서 옳은 것만을 있는 대로 고른 것은?\n\n[보기]\nㄱ. $a^b < a^a$\nㄴ. $\\log_b a > 0$\nㄷ. $\\log_{a+1} b \\times \\log_a (b + 1) > 0$",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$a > 0$이고 $a^2 < a$에서 $a(a - 1) < 0$이므로 $0 < a < 1$이다. 또 $b > 0$이고 $b < b^2$에서 $b(b - 1) > 0$이므로 $b > 1$이다.\nㄱ. 밑 $a$가 $0 < a < 1$이고 $a < b$이므로 $a^b < a^a$이다. (참)\nㄴ. 밑 $b > 1$이고 $0 < a < 1$이므로 $\\log_b a < \\log_b 1 = 0$이다. 따라서 $\\log_b a > 0$은 거짓이다.\nㄷ. $0 < a < 1$에서 $a + 1 > 1$이고 $b > 1$이므로 $\\log_{a+1} b > 0$이다. 한편 $0 < a < 1$이고 $b + 1 > 2 > 1$이므로 $\\log_a(b + 1) < 0$이다. 따라서 두 수의 곱은 음수이므로 ㄷ은 거짓이다.\n그러므로 옳은 것은 ㄱ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대소 부등식 a^2<a<b<b^2으로부터 밑의 범위를 결정해 지수·로그 대소를 판별하는 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "0<a<1, b>1 범위를 확정한 뒤 지수·로그함수의 단조성으로 참거짓을 판별하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a^2<a<b<b^2에서 0<a<1과 b>1을 먼저 도출한 뒤 지수·로그의 단조성으로 ㄱ, ㄴ, ㄷ을 판별하는 고난도 합답형 문항이다.",
    "primaryMethod": "a^2<a에서 0<a<1, b<b^2에서 b>1을 구한 뒤 각 보기의 밑과 진수 범위로 부호를 판정한다.",
    "decisiveStep": "0<a<1로부터 a+1>1과 a<1을 동시에 이끌어 내어 ㄷ의 두 로그 부호를 판정하는 단계",
    "crossConceptKeys": [
      "H22-A-02"
    ],
    "conditionKeys": [
      {
        "term": "양수",
        "src": "stem",
        "quote": "양수 a, b"
      }
    ],
    "integrationPattern": "CONCEPT_BLEND",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 16,
    "sourceQid": "P182-Q16",
    "sourceLocation": "P182 #16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
      "이차함수",
      "항상성립"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $\\cos^2 x - 6\\sin x \\le a$가 성립하도록 하는 실수 $a$의 최솟값은?",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$\\cos^2 x - 6\\sin x \\le a$에서 $(1 - \\sin^2 x) - 6\\sin x \\le a$이므로\n$$\\sin^2 x + 6\\sin x + a - 1 \\ge 0$$\n$\\sin x = t$로 놓으면 $-1 \\le t \\le 1$이고, $-1 \\le t \\le 1$에서 $t^2 + 6t + a - 1 \\ge 0$이 항상 성립해야 한다.\n$f(t) = t^2 + 6t + a - 1 = (t + 3)^2 + a - 10$이라 하면 $-1 \\le t \\le 1$에서 $f(t)$는 $t = -1$일 때 최솟값 $f(-1) = 1 - 6 + a - 1 = a - 6$을 갖는다.\n따라서 $a - 6 \\ge 0$에서 $a \\ge 6$이므로 실수 $a$의 최솟값은 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 삼각부등식 절대부등식 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -4,
        2
      ],
      "yRange": [
        -4,
        8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "(x+3)^2 - 4",
          "domain": [
            -4,
            1.5
          ],
          "style": "solid",
          "label": "y=(t+3)^2+a-10"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -1,
            -4
          ],
          "to": [
            -1,
            0
          ],
          "style": "dashed",
          "label": "t=-1"
        },
        {
          "type": "segment",
          "from": [
            1,
            -4
          ],
          "to": [
            1,
            8
          ],
          "style": "dashed",
          "label": "t=1"
        }
      ],
      "points": [
        {
          "x": -1,
          "y": 0,
          "style": "filled",
          "label": "(-1, a-6)"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos²x=1-sin²x 변환 후 sin x=t∈[-1, 1]로 치환하여 축 t=-3 바깥 구간 [-1, 1]에서의 최솟값 조건을 세우는 문항이다.",
    "primaryMethod": "sin x=t∈[-1, 1]로 치환한 이차함수의 최솟값이 t=-1에서 발생함을 이용해 a-6≥0을 푼다.",
    "decisiveStep": "꼭짓점 t=-3이 [-1, 1]의 왼쪽에 있어 최솟값이 구간의 왼쪽 끝 t=-1에서 발생함을 포착하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "항상성립",
        "src": "stem",
        "quote": "모든 실수 x에 대하여 성립"
      },
      {
        "term": "범위",
        "src": "solution",
        "quote": "-1 <= t <= 1"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 17,
    "sourceQid": "P183-Q17",
    "sourceLocation": "P183 #17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "서술형",
    "layoutTag": "full",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수법칙",
    "tags": [
      "지수법칙",
      "실생활활용"
    ],
    "content": "부패로 인한 식품의 손상을 나타내는 부패지수는 상대 습도와 평균 온도의 영향을 받는다. 하루 동안의 평균 상대 습도가 $H\\,\\%$, 평균 온도가 $t\\,^\\circ\\mathrm{C}$일 때 부패지수를 $G$라 하면\n$$G = \\dfrac{H - 60}{12} \\times 1.054^t$$\n인 관계가 성립한다. 하루 동안의 평균 온도를 일정하게 유지할 때, 하루 동안의 평균 상대 습도가 $n\\,\\%$일 때의 부패지수는 하루 동안의 평균 상대 습도가 $68\\,\\%$일 때의 부패지수의 $3$배이다. $n$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$84$",
    "solution": "평균 온도가 일정하므로 평균 온도를 $a\\,^\\circ\\mathrm{C}$라 하면\n- 평균 상대 습도가 $68\\,\\%$일 때의 부패지수: $G_1 = \\dfrac{68 - 60}{12} \\times 1.054^a = \\dfrac{8}{12} \\times 1.054^a$\n- 평균 상대 습도가 $n\\,\\%$일 때의 부패지수: $G_2 = \\dfrac{n - 60}{12} \\times 1.054^a$\n$G_2 = 3G_1$이므로\n$$\\dfrac{n - 60}{12} \\times 1.054^a = 3 \\times \\left(\\dfrac{8}{12} \\times 1.054^a\\right)$$\n양변에서 $\\dfrac{1.054^a}{12}$을 약분하면 $n - 60 = 24$, 따라서 $n = 84$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부패지수 지수 관계식이 텍스트로 주어진 실생활 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동일 온도에서 1.054^a 인수를 약분해 일차방정식으로 n을 구하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일정 온도에서 지수 인수가 약분됨을 이용해 상대 습도 비율 방정식을 푸는 서술형 문항이다.",
    "primaryMethod": "일정 온도 a에서 G2=3G1 식을 세워 1.054^a/12를 약분한다.",
    "decisiveStep": "양변의 공통 지수항 1.054^a를 약분해 n-60=24로 단순화하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "일정",
        "src": "stem",
        "quote": "평균 온도를 일정하게 유지할 때"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
    "rpmPrimaryRecordId": "H2-M1-RPM-072"
  },
  {
    "id": 18,
    "sourceQid": "P183-Q18",
    "sourceLocation": "P183 #18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
      "치환",
      "계수결정"
    ],
    "content": "부등식 $\\left(\\log_{\\frac{1}{3}} x\\right)^2 + a\\log_3 x + b > 0$의 해가 $0 < x < \\dfrac{1}{9}$ 또는 $x > 27$일 때, 상수 $a$, $b$에 대하여 $a - b$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$5$",
    "solution": "$\\log_{\\frac{1}{3}} x = -\\log_3 x$이므로 주어진 부등식은 $(\\log_3 x)^2 + a\\log_3 x + b > 0$이다.\n$\\log_3 x = t$로 놓으면 $t^2 + at + b > 0$ …… ㉠\n주어진 해 $0 < x < \\dfrac{1}{9}$ 또는 $x > 27$을 $t = \\log_3 x$의 범위로 바꾸면\n$$t < -2 \\quad \\text{또는} \\quad t > 3$$\n이를 해로 갖고 $t^2$의 계수가 $1$인 이차부등식은 $(t + 2)(t - 3) > 0$, 즉 $t^2 - t - 6 > 0$이다.\n㉠과 일치해야 하므로 $a = -1$, $b = -6$이고, $a - b = -1 - (-6) = 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 치환형 로그부등식 미정계수 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "t=log_3 x로 치환한 뒤 해의 경계를 이차부등식으로 역산하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그부등식의 해를 t=log_3 x의 해 t<-2 또는 t>3으로 바꾸어 이차부등식 계수 a, b를 역산하는 서술형 문항이다.",
    "primaryMethod": "t=log_3 x로 치환하고 x의 해를 t<-2 또는 t>3으로 변환해 (t+2)(t-3)>0과 계수 비교한다.",
    "decisiveStep": "0<x<1/9, x>27을 t<-2, t>3으로 변환해 이차부등식을 역구성하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_092",
    "rpmPrimaryRecordId": "H2-M1-RPM-092"
  },
  {
    "id": 19,
    "sourceQid": "P183-Q19",
    "sourceLocation": "P183 #19",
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
    "content": "두 함수 $f(x) = x^2 + 4x + 3$, $g(x) = x^2 - 3x - 4$에 대하여 부등식 $\\log_2\\{2f(x)\\} < \\log_2 g(x) - 1$을 만족시키는 모든 정수 $x$의 값의 합을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$-9$",
    "solution": "진수의 조건에서 $f(x) > 0$, $g(x) > 0$이어야 하므로\n- $f(x) = (x + 1)(x + 3) > 0 \\implies x < -3$ 또는 $x > -1$\n- $g(x) = (x + 1)(x - 4) > 0 \\implies x < -1$ 또는 $x > 4$\n공통부분은 $x < -3$ 또는 $x > 4$이다. …… ㉠\n주어진 부등식은 $\\log_2\\{2f(x)\\} < \\log_2 \\dfrac{g(x)}{2}$이고 밑 $2 > 1$이므로\n$$2f(x) < \\dfrac{g(x)}{2} \\implies 4f(x) - g(x) < 0$$\n$$4(x^2 + 4x + 3) - (x^2 - 3x - 4) = 3x^2 + 19x + 16 = (3x + 16)(x + 1) < 0$$\n$$\\therefore\\ -\\dfrac{16}{3} < x < -1 \\quad \\text{…… ㉡}$$\n㉠, ㉡의 공통부분은 $-\\dfrac{16}{3} < x < -3$이므로 정수 $x$는 $-5$, $-4$이고, 그 합은 $-5 + (-4) = -9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식이 진수에 들어간 로그부등식 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 연립이차부등식과 본 부등식의 교집합에서 정수를 찾는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식의 진수 조건(x<-3 또는 x>4)과 본 로그부등식 해(-16/3<x<-1)의 교집합에서 정수의 합을 구하는 서술형 문항이다.",
    "primaryMethod": "진수 조건 f(x)>0, g(x)>0의 교집합과 4f(x)<g(x)의 해의 공통범위를 구한다.",
    "decisiveStep": "로그 상수 -1을 진수의 나눗셈 1/2로 합쳐 4f(x) - g(x) < 0을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "진수조건",
        "src": "solution",
        "quote": "진수의 조건에서 f(x)>0, g(x)>0"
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
    "sourceQid": "P183-Q20",
    "sourceLocation": "P183 #20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각방정식",
    "tags": [
      "삼각방정식",
      "실근개수"
    ],
    "content": "$0 < x \\le \\dfrac{3}{2}\\pi$일 때, 방정식 $\\sin x - \\cos\\left(\\dfrac{\\pi}{2} + x\\right) - a = 0$이 오직 한 개의 실근을 갖도록 하는 정수 $a$의 개수를 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$4$",
    "solution": "$\\cos\\left(\\dfrac{\\pi}{2} + x\\right) = -\\sin x$이므로 주어진 방정식은\n$$\\sin x - (-\\sin x) - a = 0 \\implies \\sin x = \\dfrac{a}{2}$$\n$0 < x \\le \\dfrac{3}{2}\\pi$에서 함수 $y = \\sin x$의 그래프와 직선 $y = \\dfrac{a}{2}$가 오직 한 점에서 만나려면\n$$-1 \\le \\dfrac{a}{2} \\le 0 \\quad \\text{또는} \\quad \\dfrac{a}{2} = 1$$\n이어야 하므로 $-2 \\le a \\le 0$ 또는 $a = 2$이다.\n따라서 정수 $a$는 $-2$, $-1$, $0$, $2$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식의 실근 1개 조건을 구하는 서술형 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        5.2
      ],
      "yRange": [
        -1.3,
        1.3
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "sin(x)",
          "domain": [
            0,
            4.712
          ],
          "style": "solid",
          "label": "y=sin x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            1
          ],
          "to": [
            5,
            1
          ],
          "style": "dashed",
          "label": "y=1"
        },
        {
          "type": "segment",
          "from": [
            0,
            -0.5
          ],
          "to": [
            5,
            -0.5
          ],
          "style": "dashed",
          "label": "y=a/2"
        }
      ],
      "points": [
        {
          "x": 1.571,
          "y": 1,
          "style": "filled",
          "label": "π/2"
        },
        {
          "x": 4.712,
          "y": -1,
          "style": "filled",
          "label": "3π/2"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환 후 sin x = a/2가 (0, 3π/2] 구간에서 오직 하나의 교점을 가질 y=a/2의 범위를 구하는 서술형 문항이다.",
    "primaryMethod": "sin x=a/2로 정리하고 (0, 3π/2]에서 y=sin x와 y=a/2의 교점이 1개인 범위를 구한다.",
    "decisiveStep": "열린 경계 x=0이 제외되므로 y=a/2=0일 때도 교점이 x=π 1개뿐임을 놓치지 않는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "정의역제한",
        "src": "stem",
        "quote": "0 < x <= 3π/2"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  }
];
