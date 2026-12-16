window.examTitle = "백발백중 대수(상) 실전 모의고사 1회 P168-171 유사 20문항";
window.examDisplayTitle = "백발백중 대수(상) 실전 모의고사 1회 (P168~171) 1:1 유사문항 20제";
window.examMeta = {
  "stem": "백발백중_대수_실전모의고사1회_P168-171_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P168-171",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 20,
  "generatedAt": "2026-12-02"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P168-Q01",
    "sourceLocation": "P168 #01",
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
    "category": "거듭제곱근",
    "tags": [
      "거듭제곱근",
      "실수조건"
    ],
    "content": "제곱근 $49$를 $a$, $\\sqrt{6561}$의 네제곱근 중 음의 실수인 것을 $b$라 할 때, $ab$의 값은?",
    "choices": [
      "$-63$",
      "$-27$",
      "$-24$",
      "$-21$",
      "$21$"
    ],
    "answer": "④",
    "solution": "제곱근 $49$는 $\\sqrt{49} = 7$이므로 $a = 7$이다.\n$\\sqrt{6561} = 81$의 네제곱근 중 음의 실수인 것은\n$$-\\sqrt[4]{81} = -\\sqrt[4]{3^4} = -3$$\n이므로 $b = -3$이다.\n따라서 $ab = 7 \\times (-3) = -21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 거듭제곱근 계산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 정의를 이용한 단순 대수 계산 풀이"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근과 n제곱근 중 음의 실수의 정의를 각각 적용해 두 수의 곱을 구하는 기본 계산 문항이다.",
    "primaryMethod": "제곱근 49와 √6561의 음의 네제곱근을 각각 구해 곱한다.",
    "decisiveStep": "√6561=81을 3^4으로 고쳐 네제곱근 중 음의 실수 b=-3을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_ROOT_REAL",
    "templateKey": "TPL_H22A_01_ROOT_REAL_067",
    "rpmPrimaryRecordId": "H2-M1-RPM-067"
  },
  {
    "id": 2,
    "sourceQid": "P168-Q02",
    "sourceLocation": "P168 #02",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
      "삼각함수",
      "상호관계"
    ],
    "content": "$\\sin\\theta + \\cos\\theta = \\dfrac{1}{2}$일 때, $(2\\sin\\theta - \\cos\\theta)(\\sin\\theta - 2\\cos\\theta)$의 값은?",
    "choices": [
      "$\\dfrac{15}{4}$",
      "$\\dfrac{29}{8}$",
      "$\\dfrac{15}{8}$",
      "$\\dfrac{31}{8}$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$\\sin\\theta + \\cos\\theta = \\dfrac{1}{2}$의 양변을 제곱하면\n$$\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = \\dfrac{1}{4}$$\n$1 + 2\\sin\\theta\\cos\\theta = \\dfrac{1}{4}$이므로 $\\sin\\theta\\cos\\theta = -\\dfrac{3}{8}$이다.\n따라서 구하는 식의 값은\n$$\\begin{aligned}(2\\sin\\theta - \\cos\\theta)(\\sin\\theta - 2\\cos\\theta) &= 2\\sin^2\\theta - 5\\sin\\theta\\cos\\theta + 2\\cos^2\\theta \\\\ &= 2(\\sin^2\\theta + \\cos^2\\theta) - 5\\sin\\theta\\cos\\theta \\\\ &= 2 - 5 \\times \\left(-\\dfrac{3}{8}\\right) = \\dfrac{31}{8}\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 삼각함수 항등식 변형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "sin^2+cos^2=1 항등식과 전개 대입만으로 완결되는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sinθ+cosθ의 양변을 제곱해 sinθcosθ를 구한 뒤 전개식에 대입하는 2단계 계산 문항이다.",
    "primaryMethod": "sinθ+cosθ=1/2을 제곱해 sinθcosθ=-3/8을 얻고 전개식에 대입한다.",
    "decisiveStep": "sin²θ+cos²θ=1을 이용해 sinθcosθ=-3/8을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 3,
    "sourceQid": "P168-Q03",
    "sourceLocation": "P168 #03",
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
      "밑변환",
      "대소비교"
    ],
    "content": "세 수\n$$A = \\dfrac{\\log_2 20}{\\log_2 5}, \\quad B = 5^{\\log_5 2}, \\quad C = \\dfrac{1}{\\log_3 5} + 1$$\n의 대소 관계로 옳은 것은?",
    "choices": [
      "$A < B < C$",
      "$A < C < B$",
      "$C < A < B$",
      "$B < A < C$",
      "$B < C < A$"
    ],
    "answer": "③",
    "solution": "로그의 밑의 변환에 의하여\n$$A = \\dfrac{\\log_2 20}{\\log_2 5} = \\log_5 20$$\n$$B = 5^{\\log_5 2} = 2 = \\log_5 5^2 = \\log_5 25$$\n$$C = \\dfrac{1}{\\log_3 5} + 1 = \\log_5 3 + \\log_5 5 = \\log_5 15$$\n$15 < 20 < 25$이고 함수 $y = \\log_5 x$는 $x$의 값이 증가하면 $y$의 값도 증가하는 함수이므로\n$$\\log_5 15 < \\log_5 20 < \\log_5 25$$\n따라서 $C < A < B$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그 대소 비교 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 5인 로그로 통일해 진수만 비교하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변환 공식으로 세 수를 모두 밑이 5인 로그로 통일한 뒤 진수의 크기를 비교하는 문항이다.",
    "primaryMethod": "밑변환 공식으로 A, B, C를 모두 밑이 5인 로그로 바꾼다.",
    "decisiveStep": "B=2=log_5 25, C=log_5 3 + 1 = log_5 15로 변형해 진수를 비교하는 단계",
    "crossConceptKeys": [
      "H22-A-03"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 4,
    "sourceQid": "P168-Q04",
    "sourceLocation": "P168 #04",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "주기",
      "최대최소"
    ],
    "content": "함수 $y = a\\sin bx + c$의 최댓값이 $5$, 최솟값이 $-3$이고, 주기가 $\\dfrac{2}{3}\\pi$일 때, 상수 $a$, $b$, $c$에 대하여 $abc$의 값은? (단, $a > 0$, $b > 0$)",
    "choices": [
      "$12$",
      "$8$",
      "$6$",
      "$-8$",
      "$-12$"
    ],
    "answer": "①",
    "solution": "함수 $y = a\\sin bx + c$의 최댓값이 $5$, 최솟값이 $-3$이므로\n$$|a| + c = 5, \\quad -|a| + c = -3$$\n두 식을 더하면 $2c = 2$에서 $c = 1$이고, $|a| = 4$이다. 이때 $a > 0$이므로 $a = 4$이다.\n또한 주기가 $\\dfrac{2}{3}\\pi$이고 $b > 0$이므로\n$$\\dfrac{2\\pi}{b} = \\dfrac{2}{3}\\pi \\implies b = 3$$\n따라서 $abc = 4 \\times 3 \\times 1 = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "그래프 없이 최댓값·최솟값·주기 조건만 주어진 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차방정식과 주기 공식으로 계수를 결정하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 최대·최소 조건과 주기 공식을 연립해 미정계수 a, b, c를 구하는 문항이다.",
    "primaryMethod": "최댓값·최솟값 연립으로 a, c를 구하고 주기 2π/b=2π/3으로 b를 구한다.",
    "decisiveStep": "a+c=5, -a+c=-3에서 a=4, c=1을 확정하고 2π/b=2π/3에서 b=3을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "양수",
        "src": "stem",
        "quote": "a > 0, b > 0"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 5,
    "sourceQid": "P168-Q05",
    "sourceLocation": "P168 #05",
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
    "category": "로그의 성질",
    "tags": [
      "로그",
      "근과계수의관계"
    ],
    "content": "이차방정식 $x^2 - 5x + 3 = 0$의 두 근을 $\\log a$, $\\log b$라 할 때, $\\log_a b + \\log_b a$의 값은?",
    "choices": [
      "$\\dfrac{16}{3}$",
      "$6$",
      "$\\dfrac{20}{3}$",
      "$\\dfrac{19}{3}$",
      "$7$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2 - 5x + 3 = 0$의 두 근이 $\\log a$, $\\log b$이므로 근과 계수의 관계에 의하여\n$$\\log a + \\log b = 5, \\quad (\\log a)(\\log b) = 3$$\n로그의 밑의 변환에 의하여\n$$\\begin{aligned}\\log_a b + \\log_b a &= \\dfrac{\\log b}{\\log a} + \\dfrac{\\log a}{\\log b} \\\\ &= \\dfrac{(\\log a)^2 + (\\log b)^2}{(\\log a)(\\log b)} \\\\ &= \\dfrac{(\\log a + \\log b)^2 - 2(\\log a)(\\log b)}{(\\log a)(\\log b)} \\\\ &= \\dfrac{5^2 - 2 \\times 3}{3} = \\dfrac{19}{3}\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그와 이차방정식 근과 계수의 관계 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형과 밑변환으로 식의 값을 구하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근과 계수의 관계로 두 상용로그의 합과 곱을 구하고 밑변환으로 대칭식을 계산하는 문항이다.",
    "primaryMethod": "근과 계수의 관계로 log a + log b=5, (log a)(log b)=3을 구한 뒤 밑변환으로 대칭식을 계산한다.",
    "decisiveStep": "log_a b + log_b a를 상용로그로 밑변환해 (log a + log b)^2 - 2(log a)(log b) 꼴로 정리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 6,
    "sourceQid": "P168-Q06",
    "sourceLocation": "P168 #06",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
      "동경",
      "일반각"
    ],
    "content": "각 $\\theta$를 나타내는 동경과 각 $6\\theta$를 나타내는 동경이 일직선 위에 있고 방향이 반대일 때, 각 $\\theta$의 크기는? (단, $\\dfrac{\\pi}{2} < \\theta < \\pi$)",
    "choices": [
      "$\\dfrac{4}{7}\\pi$",
      "$\\dfrac{3}{5}\\pi$",
      "$\\dfrac{7}{10}\\pi$",
      "$\\dfrac{4}{5}\\pi$",
      "$\\dfrac{9}{10}\\pi$"
    ],
    "answer": "②",
    "solution": "각 $\\theta$를 나타내는 동경과 각 $6\\theta$를 나타내는 동경이 일직선 위에 있고 방향이 반대이므로\n$$6\\theta - \\theta = 2n\\pi + \\pi \\quad (n\\text{은 정수})$$\n$5\\theta = (2n + 1)\\pi$이므로 $\\theta = \\dfrac{2n + 1}{5}\\pi$이다.\n이때 $\\dfrac{\\pi}{2} < \\theta < \\pi$이므로\n$$\\dfrac{1}{2} < \\dfrac{2n + 1}{5} < 1 \\implies \\dfrac{5}{2} < 2n + 1 < 5 \\implies \\dfrac{3}{4} < n < 2$$\n$n$은 정수이므로 $n = 1$이다.\n따라서 $\\theta = \\dfrac{2 \\times 1 + 1}{5}\\pi = \\dfrac{3}{5}\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동경의 위치 관계 수식 조건만 주어진 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 동경의 차가 (2n+1)π임을 이용해 정수 n을 찾는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일직선 위 반대 방향인 두 동경의 차가 (2n+1)π임을 세워 범위 내 정수 n을 구하는 문항이다.",
    "primaryMethod": "6θ - θ = (2n+1)π를 세우고 π/2 < θ < π 부등식에서 정수 n=1을 찾는다.",
    "decisiveStep": "두 동경이 일직선 위 반대 방향이므로 차가 2nπ+π임을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "일직선",
        "src": "stem",
        "quote": "일직선 위에 있고 방향이 반대"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_095",
    "rpmPrimaryRecordId": "H2-M1-RPM-095"
  },
  {
    "id": 7,
    "sourceQid": "P169-Q07",
    "sourceLocation": "P169 #07",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
      "지수법칙",
      "조건식"
    ],
    "content": "실수 $x$, $y$, $z$에 대하여 $12^x = 8$, $\\left(\\dfrac{1}{3}\\right)^y = 16$, $a^z = 2$이고 $\\dfrac{3}{x} + \\dfrac{4}{y} - \\dfrac{1}{z} = -4$일 때, 양수 $a$의 값은?",
    "choices": [
      "$32$",
      "$64$",
      "$128$",
      "$16$",
      "$256$"
    ],
    "answer": "②",
    "solution": "$12^x = 8 = 2^3$에서 $12 = 2^{\\frac{3}{x}}$ …… ㉠\n$\\left(\\dfrac{1}{3}\\right)^y = 16 = 2^4$에서 $\\dfrac{1}{3} = 2^{\\frac{4}{y}}$ …… ㉡\n$a^z = 2$에서 $a = 2^{\\frac{1}{z}}$ …… ㉢\n㉠$\\times$㉡$\\div$㉢을 하면\n$$\\dfrac{12 \\times \\dfrac{1}{3}}{a} = 2^{\\frac{3}{x} + \\frac{4}{y} - \\frac{1}{z}}$$\n$\\dfrac{4}{a} = 2^{-4} = \\dfrac{1}{16}$이므로 $a = 4 \\times 16 = 64$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 지수 조건식 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수의 역수 꼴로 변형한 뒤 곱과 나눗셈으로 결합하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 등식에서 밑이 2인 지수 꼴로 정리한 뒤 조건식의 부호에 맞게 곱하고 나누어 a를 구하는 문항이다.",
    "primaryMethod": "12=2^(3/x), 1/3=2^(4/y), a=2^(1/z)로 고쳐 변변 곱하고 나눈다.",
    "decisiveStep": "조건식 3/x + 4/y - 1/z = -4를 만들기 위해 ㉠×㉡÷㉢을 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "양수",
        "src": "stem",
        "quote": "양수 a의 값은?"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
    "rpmPrimaryRecordId": "H2-M1-RPM-072"
  },
  {
    "id": 8,
    "sourceQid": "P169-Q08",
    "sourceLocation": "P169 #08",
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
    "category": "삼각함수의 성질",
    "tags": [
      "삼각함수",
      "여각공식"
    ],
    "content": "$\\sin^2 10^\\circ + \\sin^2 20^\\circ + \\sin^2 30^\\circ + \\cdots + \\sin^2 80^\\circ$의 값은?",
    "choices": [
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$\\sin(90^\\circ - \\theta) = \\cos\\theta$이므로\n$$\\begin{aligned}&\\sin^2 10^\\circ + \\sin^2 20^\\circ + \\sin^2 30^\\circ + \\cdots + \\sin^2 80^\\circ \\\\ &= (\\sin^2 10^\\circ + \\sin^2 80^\\circ) + (\\sin^2 20^\\circ + \\sin^2 70^\\circ) + (\\sin^2 30^\\circ + \\sin^2 60^\\circ) + (\\sin^2 40^\\circ + \\sin^2 50^\\circ) \\\\ &= (\\sin^2 10^\\circ + \\cos^2 10^\\circ) + (\\sin^2 20^\\circ + \\cos^2 20^\\circ) + (\\sin^2 30^\\circ + \\cos^2 30^\\circ) + (\\sin^2 40^\\circ + \\cos^2 40^\\circ) \\\\ &= 1 + 1 + 1 + 1 = 4\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 삼각함수 제곱합 계산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "여각 공식으로 짝을 지어 각 쌍의 합이 1임을 이용하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin(90°-θ)=cosθ를 이용해 합이 90°가 되는 두 항씩 짝지어 sin²θ+cos²θ=1로 계산하는 문항이다.",
    "primaryMethod": "합이 90°인 두 각씩 4쌍으로 묶고 sin(90°-θ)=cosθ를 적용한다.",
    "decisiveStep": "sin²80°=cos²10° 등으로 변환해 4개의 쌍이 각각 1이 됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 9,
    "sourceQid": "P169-Q09",
    "sourceLocation": "P169 #09",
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
    "content": "폭약에 의한 수중 폭발이 일어나면 폭발 지점에서 가스버블이 생긴다. 수면으로부터 폭발 지점까지의 깊이가 $D\\,\\mathrm{m}$인 지점에서 무게가 $W\\,\\mathrm{kg}$인 폭약이 폭발했을 때의 가스버블의 최대반경을 $R\\,\\mathrm{m}$라 하면\n$$R = k\\left(\\dfrac{W}{D + 10}\\right)^{\\frac{1}{3}} \\quad (k\\text{는 양의 상수})$$\n과 같은 관계식이 성립한다고 한다. 수면으로부터 깊이가 $d\\,\\mathrm{m}$인 지점에서 무게가 $540\\,\\mathrm{kg}$인 폭약이 폭발했을 때의 가스버블의 최대반경을 $R_1$이라 하고, 같은 폭발 지점에서 무게가 $p\\,\\mathrm{kg}$인 폭약이 폭발했을 때의 가스버블의 최대반경을 $R_2$라 하자. $\\dfrac{R_1}{R_2} = 3$일 때, $p$의 값은? (단, 폭약의 종류는 같다.)",
    "choices": [
      "$10$",
      "$12$",
      "$15$",
      "$18$",
      "$20$"
    ],
    "answer": "⑤",
    "solution": "깊이가 $d\\,\\mathrm{m}$로 같으므로\n$$R_1 = k\\left(\\dfrac{540}{d + 10}\\right)^{\\frac{1}{3}}, \\quad R_2 = k\\left(\\dfrac{p}{d + 10}\\right)^{\\frac{1}{3}}$$\n따라서\n$$\\dfrac{R_1}{R_2} = \\dfrac{k\\left(\\dfrac{540}{d + 10}\\right)^{\\frac{1}{3}}}{k\\left(\\dfrac{p}{d + 10}\\right)^{\\frac{1}{3}}} = \\left(\\dfrac{540}{p}\\right)^{\\frac{1}{3}}$$\n$\\dfrac{R_1}{R_2} = 3$이므로 $\\left(\\dfrac{540}{p}\\right)^{\\frac{1}{3}} = 3$의 양변을 세제곱하면\n$$\\dfrac{540}{p} = 27 \\implies p = 20$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수중 폭발 관계식이 텍스트로 주어진 실생활 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 식의 비를 구해 상수와 깊이를 소거하는 대수 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 거듭제곱 관계식에 두 조건을 대입해 비율식을 세우고 세제곱하여 미지수 p를 구하는 문항이다.",
    "primaryMethod": "R1/R2=(540/p)^(1/3)=3을 세워 양변을 세제곱한다.",
    "decisiveStep": "같은 깊이 d에서 k와 (d+10)이 약분되어 (540/p)^(1/3)=3만 남는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "일정",
        "src": "stem",
        "quote": "같은 폭발 지점에서"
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
    "sourceQid": "P169-Q10",
    "sourceLocation": "P169 #10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
      "지수함수",
      "로그함수",
      "사각형넓이"
    ],
    "content": "두 곡선 $y = 3^{x+1} - 2$, $y = \\log_3(x+1) - 1$이 $y$축과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. 점 $\\mathrm{A}$를 지나고 $x$축에 평행한 직선이 곡선 $y = \\log_3(x+1) - 1$과 만나는 점을 $\\mathrm{C}$, 점 $\\mathrm{B}$를 지나고 $x$축에 평행한 직선이 곡선 $y = 3^{x+1} - 2$와 만나는 점을 $\\mathrm{D}$라 할 때, 사각형 $\\mathrm{ADBC}$의 넓이는?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$y = 3^{x+1} - 2$에 $x = 0$을 대입하면 $y = 3^1 - 2 = 1$이므로 $\\mathrm{A}(0,\\, 1)$이다.\n점 $\\mathrm{C}$의 $y$좌표가 $1$이므로 $1 = \\log_3(x + 1) - 1$에서\n$$\\log_3(x + 1) = 2 \\implies x + 1 = 9 \\implies x = 8$$\n이므로 $\\mathrm{C}(8,\\, 1)$이다.\n또 $y = \\log_3(x + 1) - 1$에 $x = 0$을 대입하면 $y = \\log_3 1 - 1 = -1$이므로 $\\mathrm{B}(0,\\, -1)$이다.\n점 $\\mathrm{D}$의 $y$좌표가 $-1$이므로 $-1 = 3^{x+1} - 2$에서\n$$3^{x+1} = 1 \\implies x + 1 = 0 \\implies x = -1$$\n이므로 $\\mathrm{D}(-1,\\, -1)$이다.\n따라서 $\\overline{\\mathrm{AC}} = 8$, $\\overline{\\mathrm{DB}} = 1$, $\\overline{\\mathrm{AB}} = 1 - (-1) = 2$이므로 사다리꼴 $\\mathrm{ADBC}$의 넓이는\n$$\\dfrac{1}{2} \\times (\\overline{\\mathrm{AC}} + \\overline{\\mathrm{DB}}) \\times \\overline{\\mathrm{AB}} = \\dfrac{1}{2} \\times (8 + 1) \\times 2 = 9$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2.2,
        9.5
      ],
      "yRange": [
        -2.2,
        2.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "3^(x+1)-2",
          "domain": [
            -1.8,
            0.45
          ],
          "style": "solid",
          "label": "y=3^{x+1}-2"
        },
        {
          "expr": "log(x+1)/log(3)-1",
          "domain": [
            -0.7,
            9.2
          ],
          "style": "solid",
          "label": "y=log_3(x+1)-1"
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
            8,
            1
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            -1,
            -1
          ],
          "to": [
            0,
            -1
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0,
            1
          ],
          "to": [
            -1,
            -1
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            8,
            1
          ],
          "to": [
            0,
            -1
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 1,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 0,
          "y": -1,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 8,
          "y": 1,
          "style": "filled",
          "label": "C"
        },
        {
          "x": -1,
          "y": -1,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그림의 네 꼭짓점 좌표를 직접 구해 사다리꼴 넓이를 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수·로그함수의 y절편과 수평선 교점 좌표를 차례로 구해 사다리꼴 넓이를 계산하는 문항이다.",
    "primaryMethod": "y절편 A(0,1), B(0,-1)을 구한 뒤 수평 교점 C(8,1), D(-1,-1)을 구해 사다리꼴 넓이를 계산한다.",
    "decisiveStep": "두 쌍의 대변 AC와 DB가 x축에 평행한 사다리꼴임을 파악해 넓이 공식을 적용하는 단계",
    "crossConceptKeys": [
      "H22-A-02"
    ],
    "conditionKeys": [
      {
        "term": "평행",
        "src": "stem",
        "quote": "x축에 평행한 직선"
      }
    ],
    "integrationPattern": "CONCEPT_BLEND",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  },
  {
    "id": 11,
    "sourceQid": "P169-Q11",
    "sourceLocation": "P169 #11",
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
    "category": "로그함수의 그래프",
    "tags": [
      "로그함수",
      "평행이동",
      "대칭이동"
    ],
    "content": "보기에서 함수 $y = 3\\log_2 x$의 그래프를 평행이동 또는 대칭이동하여 겹칠 수 있는 함수의 그래프의 식의 개수는?\n\n[보기]\nㄱ. $y = \\log_2 \\dfrac{8}{x}$\nㄴ. $y = \\log_2 x^2$\nㄷ. $y = 2\\log_2 3x$\nㄹ. $y = 2^{3x}$\nㅁ. $y = \\log_{\\sqrt[3]{2}}(x - 2) + 1$",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "ㄱ. $y = \\log_2 \\dfrac{8}{x} = 3 - \\log_2 x$이므로 앞 계수의 절댓값이 $1 \\ne 3$이어서 겹칠 수 없다.\nㄴ. $y = \\log_2 x^2 = 2\\log_2 |x|$ ($x \\ne 0$)이므로 정의역과 계수가 달라 겹칠 수 없다.\nㄷ. $y = 2\\log_2 3x = 2\\log_2 x + 2\\log_2 3$이므로 계수가 $2 \\ne 3$이어서 겹칠 수 없다.\nㄹ. $y = 2^{3x}$의 역함수는 $y = \\dfrac{1}{3}\\log_2 x$이므로 계수가 $\\dfrac{1}{3} \\ne 3$이어서 겹칠 수 없다.\nㅁ. $y = \\log_{2^{\\frac{1}{3}}}(x - 2) + 1 = 3\\log_2(x - 2) + 1$이므로 $y = 3\\log_2 x$의 그래프를 $x$축 방향으로 $2$만큼, $y$축 방향으로 $1$만큼 평행이동한 것이다.\n따라서 겹칠 수 있는 함수의 식은 ㅁ의 $1$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "보기 5개 식의 평행·대칭이동 판별 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 식을 표준형으로 변형해 밑과 계수, 정의역을 판별하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그식 5개를 표준형으로 정리해 밑·계수·정의역이 평행·대칭이동과 일치하는지 판별하는 문항이다.",
    "primaryMethod": "각 보기를 a·log_2(x-p)+q 또는 지수함수 역변환 꼴로 고쳐 계수 3 일치 여부를 판정한다.",
    "decisiveStep": "log_{2^(1/3)}(x-2)+1 = 3log_2(x-2)+1로 밑의 지수를 앞 계수로 꺼내는 단계",
    "crossConceptKeys": [
      "H22-A-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 12,
    "sourceQid": "P170-Q12",
    "sourceLocation": "P170 #12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "category": "지수부등식",
    "tags": [
      "지수부등식",
      "조각함수"
    ],
    "content": "함수 $f(x) = \\begin{cases} 4x - 3 & (x < 2) \\\\ -4x + 13 & (x \\ge 2) \\end{cases}$에 대하여 부등식 $2^{f(x)} \\ge \\left(\\dfrac{1}{4}\\right)^{-x}$을 만족시키는 $x$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M + m$의 값은?",
    "choices": [
      "$\\dfrac{10}{3}$",
      "$\\dfrac{7}{2}$",
      "$\\dfrac{11}{3}$",
      "$\\dfrac{23}{6}$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$\\left(\\dfrac{1}{4}\\right)^{-x} = (2^{-2})^{-x} = 2^{2x}$이므로 주어진 부등식은\n$$2^{f(x)} \\ge 2^{2x}$$\n밑 $2 > 1$이므로 지수의 대소 관계에서 $f(x) \\ge 2x$이다.\n(i) $x < 2$일 때: $4x - 3 \\ge 2x \\implies 2x \\ge 3 \\implies \\dfrac{3}{2} \\le x < 2$\n(ii) $x \\ge 2$일 때: $-4x + 13 \\ge 2x \\implies 6x \\le 13 \\implies 2 \\le x \\le \\dfrac{13}{6}$\n따라서 부등식의 해는 $\\dfrac{3}{2} \\le x \\le \\dfrac{13}{6}$이므로 $M = \\dfrac{13}{6}$, $m = \\dfrac{3}{2}$이다.\n그러므로 $M + m = \\dfrac{13}{6} + \\dfrac{9}{6} = \\dfrac{22}{6} = \\dfrac{11}{3}$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        4
      ],
      "yRange": [
        -3.5,
        6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "4*x-3",
          "domain": [
            0,
            2
          ],
          "style": "solid",
          "label": "y=f(x)"
        },
        {
          "expr": "-4*x+13",
          "domain": [
            2,
            3.6
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            2,
            0
          ],
          "to": [
            2,
            5
          ],
          "style": "dashed",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0,
            5
          ],
          "to": [
            2,
            5
          ],
          "style": "dashed",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 5,
          "style": "filled",
          "label": "(2, 5)"
        },
        {
          "x": 0,
          "y": -3,
          "style": "filled",
          "label": "-3"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 구간에서 직선 f(x)와 2x의 교점을 구하는 대수 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수부등식을 밑 2로 통일해 f(x)≥2x로 바꾼 뒤 구간별 일차부등식을 풀어 해의 양 끝값을 구하는 문항이다.",
    "primaryMethod": "(1/4)^(-x)=2^(2x)로 밑을 통일해 f(x)≥2x를 x<2와 x≥2로 나누어 푼다.",
    "decisiveStep": "밑 2>1이므로 부등호 방향이 유지되어 f(x)≥2x로 전환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_083",
    "rpmPrimaryRecordId": "H2-M1-RPM-083"
  },
  {
    "id": 13,
    "sourceQid": "P170-Q13",
    "sourceLocation": "P170 #13",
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
      "삼각함수그래프",
      "절댓값",
      "교점개수"
    ],
    "content": "함수 $y = |\\sin 2x|$의 그래프와 직선 $y = \\dfrac{1}{2\\pi}x + \\dfrac{1}{4}$의 교점의 개수는?",
    "choices": [
      "$9$",
      "$7$",
      "$8$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "함수 $y = |\\sin 2x|$의 주기는 $\\dfrac{\\pi}{2}$이고 치역은 $\\{y \\mid 0 \\le y \\le 1\\}$이다.\n직선 $y = \\dfrac{1}{2\\pi}x + \\dfrac{1}{4}$에서\n- $y = 0$일 때: $\\dfrac{1}{2\\pi}x + \\dfrac{1}{4} = 0 \\implies x = -\\dfrac{\\pi}{2}$\n- $y = 1$일 때: $\\dfrac{1}{2\\pi}x + \\dfrac{1}{4} = 1 \\implies x = \\dfrac{3}{2}\\pi$\n$x < -\\dfrac{\\pi}{2}$일 때 직선의 $y$좌표는 음수이고 $x > \\dfrac{3}{2}\\pi$일 때 직선의 $y$좌표는 $1$보다 크므로, 교점은 $-\\dfrac{\\pi}{2} \\le x \\le \\dfrac{3}{2}\\pi$에서만 존재한다.\n이때 $x = -\\dfrac{\\pi}{2}$에서 $|\\sin(-\\pi)| = 0$이므로 교점 $1$개가 생기고, $4$개의 구간 $\\left(-\\dfrac{\\pi}{2},\\, 0\\right)$, $\\left(0,\\, \\dfrac{\\pi}{2}\\right)$, $\\left(\\dfrac{\\pi}{2},\\, \\pi\\right)$, $\\left(\\pi,\\, \\dfrac{3}{2}\\pi\\right)$에서 각각 $y = |\\sin 2x|$의 최댓값 $1$이 직선의 $y$좌표보다 크므로 각 구간에서 $2$개씩 교점이 생긴다.\n따라서 교점의 개수는 $1 + 2 \\times 4 = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그래프 없이 삼각함수와 직선의 교점 개수를 추론하는 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2,
        5.2
      ],
      "yRange": [
        -0.2,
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
          "expr": "abs(sin(2*x))",
          "domain": [
            -1.8,
            5
          ],
          "style": "solid",
          "label": "y=|sin 2x|"
        },
        {
          "expr": "x/(2*pi)+0.25",
          "domain": [
            -1.8,
            5
          ],
          "style": "solid",
          "label": "y=x/(2π)+1/4"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -1.8,
            1
          ],
          "to": [
            5,
            1
          ],
          "style": "dashed",
          "label": "y=1"
        }
      ],
      "points": [
        {
          "x": -1.571,
          "y": 0,
          "style": "filled",
          "label": "(-π/2, 0)"
        },
        {
          "x": 4.712,
          "y": 1,
          "style": "filled",
          "label": "(3π/2, 1)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 사인함수의 치역 [0, 1]과 주기 π/2를 이용해 직선과 만나는 구간을 특정하고 교점 수를 세는 문항이다.",
    "primaryMethod": "직선이 y=0과 y=1을 지나는 x=-π/2, 3π/2를 경계로 구간별 봉우리당 교점 2개씩을 센다.",
    "decisiveStep": "직선이 y=0과 y=1을 지나는 (-π/2, 0), (3π/2, 1)과 각 주기 봉우리의 높이를 비교하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-107"
  },
  {
    "id": 14,
    "sourceQid": "P170-Q14",
    "sourceLocation": "P170 #14",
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
      "부채꼴",
      "호도법",
      "접하는원"
    ],
    "content": "반지름의 길이가 $2\\sqrt{2} + 2$이고 중심각의 크기가 $\\dfrac{\\pi}{4}$인 부채꼴 $\\mathrm{AOB}$가 있다. 선분 $\\mathrm{OA}$ 위의 점 $\\mathrm{P}$에 대하여 선분 $\\mathrm{PA}$를 지름으로 하는 반원이 선분 $\\mathrm{OB}$에 접할 때, 호 $AB$, 선분 $OB$ 위의 접점 $H$에서 $B$까지의 선분, 반원의 호 $HA$로 둘러싸인 부분의 넓이는?",
    "choices": [
      "$\\dfrac{\\sqrt{2}}{2}\\pi - 1$",
      "$\\sqrt{2}\\pi - 2$",
      "$\\sqrt{2}\\pi - 1$",
      "$2\\sqrt{2}\\pi - 2$",
      "$2\\sqrt{2}\\pi - 4$"
    ],
    "answer": "②",
    "solution": "반원의 중심을 $\\mathrm{M}$, 점 $\\mathrm{M}$에서 선분 $\\mathrm{OB}$에 내린 수선의 발을 $\\mathrm{H}$라 하고, 반원의 반지름의 길이를 $r$이라 하자.\n$\\overline{\\mathrm{MA}} = r$이므로\n$$\\overline{\\mathrm{OM}} = \\overline{\\mathrm{OA}} - \\overline{\\mathrm{MA}} = 2\\sqrt{2} + 2 - r$$\n또 직각삼각형 $\\mathrm{HOM}$에서 $\\angle\\mathrm{HOM} = \\dfrac{\\pi}{4}$이므로 $\\triangle\\mathrm{HOM}$은 $\\overline{\\mathrm{OH}} = \\overline{\\mathrm{HM}} = r$인 직각이등변삼각형이다. 따라서 $\\overline{\\mathrm{OM}} = \\sqrt{2}r$이므로\n$$2\\sqrt{2} + 2 - r = \\sqrt{2}r \\implies (\\sqrt{2} + 1)r = 2(\\sqrt{2} + 1) \\implies r = 2$$\n부채꼴 $\\mathrm{AOB}$의 넓이는 $\\dfrac{1}{2}(2\\sqrt{2} + 2)^2 \\times \\dfrac{\\pi}{4} = \\dfrac{3 + 2\\sqrt{2}}{2}\\pi$이고,\n직각삼각형 $\\mathrm{HOM}$의 넓이는 $\\dfrac{1}{2} \\times 2 \\times 2 = 2$이다.\n또한 $\\angle\\mathrm{HMA} = \\pi - \\dfrac{\\pi}{4} = \\dfrac{3}{4}\\pi$이므로 부채꼴 $\\mathrm{AMH}$의 넓이는\n$$\\dfrac{1}{2} \\times 2^2 \\times \\dfrac{3}{4}\\pi = \\dfrac{3}{2}\\pi$$\n따라서 색칠한 부분의 넓이는\n$$\\dfrac{3 + 2\\sqrt{2}}{2}\\pi - 2 - \\dfrac{3}{2}\\pi = \\sqrt{2}\\pi - 2$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "부채꼴 AOB 내부에 선분 OB와 접하는 반원이 겹쳐진 음영 영역 도형으로 전용 기하 엔진 지원 대기"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "반원 중심 M에서 접점 H로 내린 수선만으로 반지름 r=2와 영역 분할이 계산됨"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점 H로 내린 수선으로 직각이등변삼각형 HOM을 찾아 반원의 반지름 r=2를 구하고 세 도형의 넓이 차를 계산하는 고난도 문항이다.",
    "primaryMethod": "접점 H에 수선을 내려 OM=√2 r과 OA-r를 등치해 r=2를 구한 뒤 부채꼴 AOB에서 △HOM과 부채꼴 AMH를 뺀다.",
    "decisiveStep": "중심각 π/4로 인해 △HOM이 직각이등변삼각형이 되어 2√2+2-r=√2 r이 성립하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "접함",
        "src": "stem",
        "quote": "선분 OB에 접할 때"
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
    "sourceQid": "P170-Q15",
    "sourceLocation": "P170 #15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "content": "어떤 지역에서 생산되는 딸기의 소비자 가격은 유통 과정을 한 번 거칠 때마다 일정한 비율로 인상된다. 유통 과정을 네 번 거친 후 딸기의 소비자 가격이 원산지 가격의 $2$배가 되었다고 할 때, 이 딸기가 유통 과정을 세 번만 거쳐 소비자에게 공급된다면 이때의 소비자 가격은 유통 과정을 네 번 거쳤을 때의 소비자 가격의 $n\\%$이다. $n$의 값을 소수점 아래 첫 번째 자리에서 반올림하여 나타내면? (단, $\\log 2 = 0.30$, $\\log 1.19 = 0.075$로 계산한다.)",
    "choices": [
      "$83$",
      "$84$",
      "$85$",
      "$86$",
      "$87$"
    ],
    "answer": "②",
    "solution": "원산지 가격을 $A$원이라 하고, 유통 과정을 한 번 거칠 때마다 소비자 가격이 $r\\%$씩 인상된다고 하면 유통 과정을 네 번 거쳤을 때의 소비자 가격이 원산지 가격의 $2$배가 되므로\n$$A\\left(1 + \\dfrac{r}{100}\\right)^4 = 2A \\implies \\left(1 + \\dfrac{r}{100}\\right)^4 = 2$$\n양변에 상용로그를 취하면\n$$4\\log\\left(1 + \\dfrac{r}{100}\\right) = \\log 2 = 0.30 \\implies \\log\\left(1 + \\dfrac{r}{100}\\right) = 0.075$$\n이때 $\\log 1.19 = 0.075$이므로 $1 + \\dfrac{r}{100} = 1.19$이다.\n따라서 유통 과정을 세 번 거쳤을 때의 가격은 $A \\times 1.19^3$, 네 번 거쳤을 때의 가격은 $A \\times 1.19^4$이므로\n$$n = \\dfrac{A \\times 1.19^3}{A \\times 1.19^4} \\times 100 = \\dfrac{100}{1.19} = 84.03\\cdots$$\n소수점 아래 첫 번째 자리에서 반올림하면 $n = 84$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수치 조건만 주어진 상용로그 실생활 응용 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그로 인상률 1.19를 구하고 나눗셈으로 백분율을 계산하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등비 인상 모델에서 상용로그를 이용해 1회 인상 배율 1.19를 찾고 비율의 백분율을 계산하는 문항이다.",
    "primaryMethod": "(1+r/100)^4=2에 상용로그를 취해 1+r/100=1.19를 구한 뒤 100/1.19를 계산한다.",
    "decisiveStep": "4log(1+r/100)=0.30에서 log1.19=0.075와 연결해 1+r/100=1.19를 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "일정",
        "src": "stem",
        "quote": "일정한 비율로 인상"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_077",
    "rpmPrimaryRecordId": "H2-M1-RPM-077"
  },
  {
    "id": 16,
    "sourceQid": "P170-Q16",
    "sourceLocation": "P170 #16",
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
    "category": "로그함수의 그래프",
    "tags": [
      "지수함수",
      "로그함수",
      "합답형"
    ],
    "content": "함수 $y = \\left(\\dfrac{1}{b}\\right)^x$의 그래프가 두 함수 $y = \\log_a x$, $y = \\log_b x$의 그래프와 만나는 점의 $x$좌표를 각각 $p$, $q$라 할 때, 보기에서 옳은 것만을 있는 대로 고른 것은? (단, $0 < a < b < 1$)\n\n[보기]\nㄱ. $q < b$\nㄴ. $p\\log_a q < q\\log_b p$\nㄷ. $pb^q < qb^p$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$0 < a < b < 1$이므로 $0 < x < 1$에서 $\\log_a x < \\log_b x$이고, $y = \\left(\\dfrac{1}{b}\\right)^x$는 증가함수이며 $x > 0$에서 $\\left(\\dfrac{1}{b}\\right)^x > 1$이다. 따라서 두 교점의 $x$좌표는 $0 < p < q < 1$을 만족시킨다.\nㄱ. $\\log_b q = \\left(\\dfrac{1}{b}\\right)^q > 1 = \\log_b b$이고 $0 < b < 1$이므로 $q < b$이다. (참)\nㄴ. $0 < x < 1$에서 $\\log_a q < \\log_a p < \\log_b p$이고 모두 양수이며 $0 < p < q$이므로 $p\\log_a q < q\\log_b p$이다. (참)\nㄷ. $0 < b < 1$이고 $0 < p < q$이므로 $0 < b^q < b^p$이다. 여기에 $0 < p < q$를 곱하면 $pb^q < qb^p$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        1.3
      ],
      "yRange": [
        -0.3,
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
          "expr": "(2)^x",
          "domain": [
            -0.25,
            1.2
          ],
          "style": "solid",
          "label": "y=(1/b)^x"
        },
        {
          "expr": "log(x)/log(0.25)",
          "domain": [
            0.05,
            1.2
          ],
          "style": "solid",
          "label": "y=log_a x"
        },
        {
          "expr": "log(x)/log(0.5)",
          "domain": [
            0.15,
            1.2
          ],
          "style": "solid",
          "label": "y=log_b x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0.22,
            0
          ],
          "to": [
            0.22,
            1.16
          ],
          "style": "dashed",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0.4,
            0
          ],
          "to": [
            0.4,
            1.32
          ],
          "style": "dashed",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0.22,
          "y": 0,
          "style": "filled",
          "label": "p"
        },
        {
          "x": 0.4,
          "y": 0,
          "style": "filled",
          "label": "q"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문의 그래프 위치 관계를 이용해 ㄱ, ㄴ, ㄷ 부등식을 판별하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0<a<b<1 조건에서 지수·로그함수의 교점 p, q의 대소(0<p<q<1)를 먼저 확정한 뒤 세 부등식의 참거짓을 판별하는 합답형 문항이다.",
    "primaryMethod": "0<a<b<1에서 0<p<q<1과 함숫값 >1을 그래프에서 읽어 ㄱ, ㄴ, ㄷ을 모두 판별한다.",
    "decisiveStep": "(0, 1)에서 log_b x > log_a x이므로 증가함수 (1/b)^x와의 교점이 0<p<q<1임을 확정하는 단계",
    "crossConceptKeys": [
      "H22-A-02"
    ],
    "conditionKeys": [
      {
        "term": "범위",
        "src": "stem",
        "quote": "0 < a < b < 1"
      }
    ],
    "integrationPattern": "CONCEPT_BLEND",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 17,
    "sourceQid": "P171-Q17",
    "sourceLocation": "P171 #17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수방정식",
    "tags": [
      "지수방정식",
      "연립방정식",
      "치환"
    ],
    "content": "연립방정식 $\\begin{cases} 2^x + 2^y = 24 \\\\ 2^{x - 2y} = \\dfrac{1}{4} \\end{cases}$의 해가 $x = \\alpha$, $y = \\beta$일 때, $\\alpha + \\beta$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$7$",
    "solution": "$2^{x - 2y} = \\dfrac{1}{4} = 2^{-2}$에서 $x - 2y = -2$이므로\n$$x = 2y - 2 \\quad \\text{…… ㉠}$$\n㉠을 $2^x + 2^y = 24$에 대입하면\n$$2^{2y - 2} + 2^y = 24 \\implies \\dfrac{1}{4}(2^y)^2 + 2^y = 24$$\n이때 $2^y = t$ ($t > 0$)으로 놓으면\n$$\\dfrac{1}{4}t^2 + t = 24 \\implies t^2 + 4t - 96 = 0 \\implies (t + 12)(t - 8) = 0$$\n$t > 0$이므로 $t = 8$이고, $2^y = 8 = 2^3$에서 $y = 3$이다.\n이를 ㉠에 대입하면 $x = 2 \\times 3 - 2 = 4$이다.\n따라서 $\\alpha = 4$, $\\beta = 3$이므로 $\\alpha + \\beta = 4 + 3 = 7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 연립 지수방정식 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "선형 관계식 대입과 t=2^y 치환으로 이차방정식을 푸는 대수 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 번째 식에서 x=2y-2를 얻어 첫 번째 식에 대입하고 2^y=t로 치환해 푸는 서술형 문항이다.",
    "primaryMethod": "x=2y-2를 대입하고 2^y=t(>0)로 치환해 이차방정식을 푼다.",
    "decisiveStep": "t=2^y>0 조건으로 음수 근 t=-12를 제외하고 y=3, x=4를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_082",
    "rpmPrimaryRecordId": "H2-M1-RPM-082"
  },
  {
    "id": 18,
    "sourceQid": "P171-Q18",
    "sourceLocation": "P171 #18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "category": "삼각부등식",
    "tags": [
      "삼각부등식",
      "이차부등식",
      "항상성립"
    ],
    "content": "모든 실수 $x$에 대하여 부등식\n$$\\cos^2(\\pi + x) - 2k\\cos\\left(\\dfrac{3}{2}\\pi + x\\right) + k + 3 \\ge 0$$\n이 성립하도록 하는 모든 정수 $k$의 개수를 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$5$",
    "solution": "$\\cos(\\pi + x) = -\\cos x$, $\\cos\\left(\\dfrac{3}{2}\\pi + x\\right) = \\sin x$이므로 주어진 부등식은\n$$\\cos^2 x - 2k\\sin x + k + 3 \\ge 0$$\n$1 - \\sin^2 x - 2k\\sin x + k + 3 \\ge 0$에서\n$$\\sin^2 x + 2k\\sin x - k - 4 \\le 0$$\n$\\sin x = t$로 놓으면 $-1 \\le t \\le 1$이고, $-1 \\le t \\le 1$에서 $f(t) = t^2 + 2kt - k - 4 \\le 0$이 항상 성립해야 한다.\n아래로 볼록한 이차함수 $f(t)$가 닫힌구간 $[-1,\\, 1]$에서 항상 $0$ 이하이려면 양 끝값 $f(-1) \\le 0$, $f(1) \\le 0$이어야 한다.\n- $f(-1) = 1 - 2k - k - 4 = -3k - 3 \\le 0 \\implies k \\ge -1$\n- $f(1) = 1 + 2k - k - 4 = k - 3 \\le 0 \\implies k \\le 3$\n따라서 $-1 \\le k \\le 3$이므로 정수 $k$는 $-1$, $0$, $1$, $2$, $3$의 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각부등식의 절대부등식 조건을 치환으로 푸는 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "아래로 볼록 이차함수의 구간 양 끝값 조건 f(-1)<=0, f(1)<=0으로 완결되는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환 후 sin x=t로 치환해 [-1, 1]에서 이차함수가 항상 0 이하일 양 끝값 조건을 세우는 서술형 문항이다.",
    "primaryMethod": "각 변환 후 sin x=t∈[-1,1]로 치환하고 f(-1)≤0, f(1)≤0을 동시에 푼다.",
    "decisiveStep": "아래로 볼록 이차함수 f(t)가 [-1, 1]에서 0 이하일 조건이 f(-1)≤0, f(1)≤0임을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "항상성립",
        "src": "stem",
        "quote": "모든 실수 x에 대하여 성립"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 19,
    "sourceQid": "P171-Q19",
    "sourceLocation": "P171 #19",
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
    "category": "로그함수의 활용",
    "tags": [
      "로그함수",
      "사분면",
      "평행이동"
    ],
    "content": "두 함수 $y = \\log_{\\frac{1}{2}}\\left(x + \\dfrac{n}{2}\\right)$, $y = \\log_2(x + 4) - 3$의 그래프가 제$4$사분면에서 만나도록 하는 모든 정수 $n$의 값의 합을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$-9$",
    "solution": "함수 $y = \\log_2(x + 4) - 3$은 증가함수이며\n- $y = 0$일 때: $\\log_2(x + 4) = 3 \\implies x = 4$이므로 점 $(4,\\, 0)$을 지난다.\n- $x = 0$일 때: $y = \\log_2 4 - 3 = -1$이므로 점 $(0,\\, -1)$을 지난다.\n한편 감소함수 $y = \\log_{\\frac{1}{2}}\\left(x + \\dfrac{n}{2}\\right)$의 그래프가 $y = \\log_2(x + 4) - 3$의 그래프와 제$4$사분면에서 만나려면 두 점 $(0,\\, -1)$과 $(4,\\, 0)$ 사이를 지나야 한다.\n(i) 점 $(4,\\, 0)$을 지날 때: $\\log_{\\frac{1}{2}}\\left(4 + \\dfrac{n}{2}\\right) = 0 \\implies 4 + \\dfrac{n}{2} = 1 \\implies n = -6$\n(ii) 점 $(0,\\, -1)$을 지날 때: $\\log_{\\frac{1}{2}}\\left(\\dfrac{n}{2}\\right) = -1 \\implies \\dfrac{n}{2} = 2 \\implies n = 4$\n따라서 $-6 < n < 4$이므로 정수 $n$은 $-5, -4, \\dots, 2, 3$이고, 그 합은\n$$(-5) + (-4) + (-3 + \\cdots + 3) = -9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식만 제시되어 그래프 교점의 사분면 조건을 구하는 서술형 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -4.5,
        6
      ],
      "yRange": [
        -3,
        2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "log(x+4)/log(2)-3",
          "domain": [
            -3.5,
            5.5
          ],
          "style": "solid",
          "label": "y=log_2(x+4)-3"
        },
        {
          "expr": "-log(x-3)/log(2)",
          "domain": [
            3.1,
            5.5
          ],
          "style": "dashed",
          "label": "n=-6"
        },
        {
          "expr": "-log(x+2)/log(2)",
          "domain": [
            -1.8,
            5.5
          ],
          "style": "dashed",
          "label": "n=4"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 4,
          "y": 0,
          "style": "filled",
          "label": "(4, 0)"
        },
        {
          "x": 0,
          "y": -1,
          "style": "filled",
          "label": "(0, -1)"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증가·감소 두 로그함수가 제4사분면에서 만날 조건을 기준 곡선의 x절편 (4,0)과 y절편 (0,-1) 경계로 부등식을 세우는 서술형 문항이다.",
    "primaryMethod": "y=log_2(x+4)-3의 x절편 (4,0)과 y절편 (0,-1)을 구하고 감소 로그함수가 그 사이를 지나는 n 범위를 구한다.",
    "decisiveStep": "제4사분면 교점 조건이 점 (4,0)과 (0,-1)에서의 경계값 사이(-6<n<4)임을 포착하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "경계조건",
        "src": "solution",
        "quote": "두 점 (0,-1)과 (4,0) 사이"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  },
  {
    "id": 20,
    "sourceQid": "P171-Q20",
    "sourceLocation": "P171 #20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수와 절댓값",
    "tags": [
      "지수함수",
      "절댓값",
      "역함수"
    ],
    "content": "함수 $f(x) = 2^{x+a} + b$가 다음 조건을 만족시킨다.\n\n(가) $x$에 대한 방정식 $|f(x)| = k$가 서로 다른 두 실근을 갖도록 하는 모든 실수 $k$의 값의 범위는 $0 < k < 3$이다.\n(나) $f^{-1}(5) = f(-a) + 5$\n\n$f(5)$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $a$, $b$는 상수이다.)",
    "choices": [],
    "answer": "$29$",
    "solution": "조건 (가)에서 $b \\ge 0$이면 모든 실수 $x$에 대하여 $f(x) > 0$이므로 $|f(x)| = f(x)$가 되어 방정식 $|f(x)| = k$의 실근의 개수는 $0$ 또는 $1$이다.\n따라서 $b < 0$이어야 하며, $y = f(x)$의 점근선 $y = b$가 $x$축 대칭으로 꺾여 올라가므로 $y = |f(x)|$의 점근선은 $y = -b$이다.\n그러므로 $|f(x)| = k$가 서로 다른 두 실근을 갖도록 하는 $k$의 범위는 $0 < k < -b$이므로 $-b = 3$, 즉 $b = -3$이다.\n조건 (나)에서 $f(-a) = 2^{-a + a} - 3 = 1 - 3 = -2$이므로\n$$f^{-1}(5) = -2 + 5 = 3 \\implies f(3) = 5$$\n$f(3) = 2^{3 + a} - 3 = 5$에서 $2^{3 + a} = 8 = 2^3$이므로 $3 + a = 3$, 즉 $a = 0$이다.\n따라서 $f(x) = 2^x - 3$이므로 $f(5) = 2^5 - 3 = 32 - 3 = 29$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 절댓값과 역함수 조건이 문장으로 주어진 서술형 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2.5,
        3.5
      ],
      "yRange": [
        -0.5,
        5.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "abs(2^x - 3)",
          "domain": [
            -2.5,
            3
          ],
          "style": "solid",
          "label": "y=|f(x)|"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -2.5,
            3
          ],
          "to": [
            3.5,
            3
          ],
          "style": "dashed",
          "label": "y=-b=3"
        },
        {
          "type": "segment",
          "from": [
            -2.5,
            1.8
          ],
          "to": [
            3.5,
            1.8
          ],
          "style": "dashed",
          "label": "y=k"
        }
      ],
      "points": [
        {
          "x": 1.585,
          "y": 0,
          "style": "filled",
          "label": ""
        }
      ]
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수의 꺾임과 점근선 y=-b를 통해 b=-3을 확정하고 역함수 성질로 a=0을 구하는 킬러 서술형 문항이다.",
    "primaryMethod": "|f(x)|=k가 2실근을 갖는 범위 0<k<-b로부터 b=-3을 구하고 f^(-1)(5)=3으로 a=0을 확정한다.",
    "decisiveStep": "b<0일 때 y=|f(x)|의 점근선이 y=-b임을 이용해 -b=3을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "실근",
        "src": "stem",
        "quote": "서로 다른 두 실근"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  }
];
