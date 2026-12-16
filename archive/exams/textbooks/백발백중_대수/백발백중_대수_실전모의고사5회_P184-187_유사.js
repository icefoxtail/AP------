window.examTitle = "백발백중 대수(상) 실전 모의고사 5회 P184-187 유사 20문항";
window.examDisplayTitle = "백발백중 대수(상) 실전 모의고사 5회 (P184~187) 1:1 유사문항 20제";
window.examMeta = {
  "stem": "백발백중_대수_실전모의고사5회_P184-187_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P184-187",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 20,
  "generatedAt": "2026-12-03"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P184-Q01",
    "sourceLocation": "P184 #01",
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
    "category": "로그의 성질",
    "tags": [
      "로그",
      "로그함수"
    ],
    "content": "함수 $f(x) = \\log_2 x$에 대하여 $f(9) = a$, $f(81) = b$라 할 때, $f(k) = \\dfrac{a + b}{6}$를 만족시키는 실수 $k$의 값은?",
    "choices": [
      "$3$",
      "$\\sqrt{3}$",
      "$2$",
      "$\\sqrt{6}$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$a = f(9) = \\log_2 9$, $b = f(81) = \\log_2 81$이므로 $f(k) = \\dfrac{a + b}{6}$에서\n$$\\log_2 k = \\dfrac{\\log_2 9 + \\log_2 81}{6} = \\dfrac{\\log_2(9 \\times 81)}{6} = \\dfrac{\\log_2 3^6}{6} = \\log_2 3$$\n따라서 $k = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그 성질 계산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 합을 진수의 곱 3^6으로 묶어 지수를 6으로 나누는 풀이"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 성질로 a+b=log_2(3^6)을 구한 뒤 6으로 나누어 k를 구하는 기본 계산 문항이다.",
    "primaryMethod": "log_2 9 + log_2 81 = log_2(3^6)을 6으로 나누어 log_2 k = log_2 3을 얻는다.",
    "decisiveStep": "9×81=3^6으로 묶어 지수 6을 분모 6과 약분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
    "rpmPrimaryRecordId": "H2-M1-RPM-075"
  },
  {
    "id": 2,
    "sourceQid": "P184-Q02",
    "sourceLocation": "P184 #02",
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
    "content": "$1$이 아닌 세 양수 $a$, $b$, $c$에 대하여 $\\log_a b = 2$, $\\log_c a = 3$일 때, $7\\log_{\\sqrt{bc}} a$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "로그의 밑의 변환에 의하여\n$$\\begin{aligned}7\\log_{\\sqrt{bc}} a &= \\dfrac{7}{\\log_a \\sqrt{bc}} = \\dfrac{7}{\\dfrac{1}{2}\\log_a(bc)} \\\\ &= \\dfrac{14}{\\log_a b + \\log_a c} = \\dfrac{14}{\\log_a b + \\dfrac{1}{\\log_c a}} \\\\ &= \\dfrac{14}{2 + \\dfrac{1}{3}} = \\dfrac{14}{\\dfrac{7}{3}} = 6\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그 밑변환 식 계산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역수 성질과 밑변환 공식으로 밑을 a로 통일해 대입하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변환 공식으로 밑과 진수를 바꾸어 모두 밑이 a인 로그로 통일한 뒤 값을 대입하는 문항이다.",
    "primaryMethod": "7log_{√(bc)} a = 14 / (log_a b + 1/log_c a)로 변환해 대입한다.",
    "decisiveStep": "log_a c = 1 / log_c a 역수 관계로 밑을 a로 통일하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "양수",
        "src": "stem",
        "quote": "1이 아닌 세 양수 a, b, c"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 3,
    "sourceQid": "P184-Q03",
    "sourceLocation": "P184 #03",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
      "상용로그표"
    ],
    "content": "$\\log x = 1.7160$, $\\log y = -1.2907$일 때, $x + y$의 값을 다음 상용로그표를 이용하여 구하면?\n\n| 수 | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|\n| 5.1 | .7076 | .7084 | .7093 | .7101 |\n| 5.2 | .7160 | .7168 | .7177 | .7185 |",
    "choices": [
      "$5.2512$",
      "$51.512$",
      "$52.00512$",
      "$52.512$",
      "$52.0512$"
    ],
    "answer": "⑤",
    "solution": "$1.7160 = 1 + 0.7160$이고 상용로그표에서 $\\log 5.20 = 0.7160$이므로\n$$\\log x = 1 + 0.7160 = \\log 10^1 + \\log 5.20 = \\log 52$$\n따라서 $x = 52$이다.\n또 $-1.2907 = -2 + 0.7093$이고 상용로그표에서 $\\log 5.12 = 0.7093$이므로\n$$\\log y = -2 + 0.7093 = \\log 10^{-2} + \\log 5.12 = \\log 0.0512$$\n따라서 $y = 0.0512$이므로 $x + y = 52 + 0.0512 = 52.0512$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그표가 마크다운 표로 주어지는 계산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수부분과 양의 소수부분으로 분리해 상용로그표를 읽는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그 값을 정수부분과 양의 소수부분(0≤α<1)으로 분리해 표에서 진수의 숫자를 읽는 문항이다.",
    "primaryMethod": "-1.2907을 -2+0.7093으로 고쳐 상용로그표에서 5.20과 5.12를 읽는다.",
    "decisiveStep": "음수 로그 -1.2907을 정수부분 -2와 양의 소수부분 0.7093으로 분리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_077",
    "rpmPrimaryRecordId": "H2-M1-RPM-077"
  },
  {
    "id": 4,
    "sourceQid": "P184-Q04",
    "sourceLocation": "P184 #04",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
      "자연수조건"
    ],
    "content": "$\\left(\\dfrac{1}{8^{10}}\\right)^{\\frac{1}{n}}$이 자연수가 되도록 하는 정수 $n$의 개수는?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$\\left(\\dfrac{1}{8^{10}}\\right)^{\\frac{1}{n}} = (2^{-30})^{\\frac{1}{n}} = 2^{-\\frac{30}{n}}$\n이 값이 자연수가 되려면 $-\\dfrac{30}{n}$이 $0$ 이상의 정수이어야 하므로 $-n$은 $30$의 양의 약수이어야 한다.\n따라서 $-n = 1, 2, 3, 5, 6, 10, 15, 30$이므로 정수 $n$은 $-1, -2, -3, -5, -6, -10, -15, -30$의 $8$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 음의 유리수 지수 자연수 조건 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 2로 고쳐 지수 -30/n이 자연수가 되는 약수 개수를 세는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2^(-30/n)이 자연수가 되려면 -n이 30의 양의 약수여야 함을 이용해 정수 n의 개수를 세는 문항이다.",
    "primaryMethod": "밑을 2로 고쳐 2^(-30/n)이 자연수가 되도록 30의 양의 약수 개수를 구한다.",
    "decisiveStep": "지수 -30/n이 0 이상의 정수이려면 -n이 30의 양의 약수여야 함을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_EXPONENT_EXTENSION",
    "templateKey": "TPL_H22A_01_EXPONENT_EXTENSION_069",
    "rpmPrimaryRecordId": "H2-M1-RPM-069"
  },
  {
    "id": 5,
    "sourceQid": "P184-Q05",
    "sourceLocation": "P184 #05",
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
      "지수법칙",
      "분수식"
    ],
    "content": "실수 $m$에 대하여 $\\dfrac{a^m - a^{-m}}{a^m + a^{-m}} = \\dfrac{3}{5}$일 때, $\\dfrac{a^{\\frac{m}{2}} - a^{-\\frac{3}{2}m}}{a^{\\frac{3}{2}m} - a^{-\\frac{m}{2}}}$의 값은? (단, $a > 0$)",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{a^m - a^{-m}}{a^m + a^{-m}} = \\dfrac{a^m(a^m - a^{-m})}{a^m(a^m + a^{-m})} = \\dfrac{a^{2m} - 1}{a^{2m} + 1} = \\dfrac{3}{5}$에서\n$$5a^{2m} - 5 = 3a^{2m} + 3 \\implies 2a^{2m} = 8 \\implies a^{2m} = 4$$\n$a^m > 0$이므로 $a^m = 2$이다.\n따라서 구하는 식의 분자·분모에 $a^{\\frac{m}{2}}$를 곱하면\n$$\\dfrac{a^{\\frac{m}{2}} - a^{-\\frac{3}{2}m}}{a^{\\frac{3}{2}m} - a^{-\\frac{m}{2}}} = \\dfrac{a^{\\frac{m}{2}}\\left(a^{\\frac{m}{2}} - a^{-\\frac{3}{2}m}\\right)}{a^{\\frac{m}{2}}\\left(a^{\\frac{3}{2}m} - a^{-\\frac{m}{2}}\\right)} = \\dfrac{a^m - a^{-m}}{a^{2m} - 1} = \\dfrac{2 - \\dfrac{1}{2}}{4 - 1} = \\dfrac{\\dfrac{3}{2}}{3} = \\dfrac{1}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 지수 분수식 변형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분자·분모에 a^m과 a^(m/2)를 곱해 a^m=2를 구하고 대입하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자·분모에 적절한 거듭제곱을 곱해 a^(2m)=4, a^m=2를 구한 뒤 구하는 식에 대입하는 문항이다.",
    "primaryMethod": "분자·분모에 a^m을 곱해 a^(2m)=4를 구하고, 구하는 식에 a^(m/2)를 곱해 대입한다.",
    "decisiveStep": "구하는 식의 분자·분모에 a^(m/2)를 곱해 (a^m - a^(-m))/(a^(2m) - 1)로 변형하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "양수",
        "src": "stem",
        "quote": "a > 0"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_071",
    "rpmPrimaryRecordId": "H2-M1-RPM-071"
  },
  {
    "id": 6,
    "sourceQid": "P184-Q06",
    "sourceLocation": "P184 #06",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
      "평행이동"
    ],
    "content": "함수 $y = \\log_3(x - 2) - 4$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $5$만큼 평행이동한 그래프가 함수 $y = \\log_3(3x + 12) + n$의 그래프와 일치할 때, 상수 $m$, $n$에 대하여 $m + n$의 값은?",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "함수 $y = \\log_3(x - 2) - 4$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $5$만큼 평행이동한 그래프의 식은\n$$y = \\log_3(x - m - 2) - 4 + 5 = \\log_3(x - m - 2) + 1 \\quad \\text{…… ㉠}$$\n한편\n$$y = \\log_3(3x + 12) + n = \\log_3\\{3(x + 4)\\} + n = \\log_3(x + 4) + n + 1 \\quad \\text{…… ㉡}$$\n㉠과 ㉡이 서로 일치하므로 $-m - 2 = 4$, $1 = n + 1$에서 $m = -6$, $n = 0$이다.\n따라서 $m + n = -6 + 0 = -6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그함수 평행이동 계수 비교 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log_3(3x+12)를 log_3(x+4)+1로 분해해 평행이동 식과 계수 비교하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동한 식과 log_3(3(x+4))+n을 표준형으로 정리해 계수를 비교하는 문항이다.",
    "primaryMethod": "log_3(3x+12)+n = log_3(x+4)+n+1로 분리해 평행이동식과 비교한다.",
    "decisiveStep": "진수의 계수 3을 로그의 덧셈 log_3 3 = 1로 분리해 상수항에 합치는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 7,
    "sourceQid": "P185-Q07",
    "sourceLocation": "P185 #07",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "로그부등식",
    "tags": [
      "연립부등식",
      "지수부등식",
      "로그부등식"
    ],
    "content": "연립부등식 $\\begin{cases} \\left(\\dfrac{1}{2}\\right)^{x - 1} > \\dfrac{1}{32} \\\\ \\log_2(x - 2) < \\log_4(4x - 3) \\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "③",
    "solution": "(i) $\\left(\\dfrac{1}{2}\\right)^{x - 1} > \\left(\\dfrac{1}{2}\\right)^5$에서 밑 $\\dfrac{1}{2} < 1$이므로 $x - 1 < 5 \\implies x < 6$.\n(ii) $\\log_2(x - 2) < \\log_4(4x - 3)$에서 진수의 조건에 의하여 $x - 2 > 0$, $4x - 3 > 0$이므로 $x > 2$이다.\n또 $\\log_4(x - 2)^2 < \\log_4(4x - 3)$에서 밑 $4 > 1$이므로\n$$(x - 2)^2 < 4x - 3 \\implies x^2 - 8x + 7 < 0 \\implies (x - 1)(x - 7) < 0 \\implies 1 < x < 7$$\n진수 조건과의 공통부분은 $2 < x < 7$이다.\n(i), (ii)의 공통부분은 $2 < x < 6$이므로 정수 $x$는 $3, 4, 5$이고, 그 합은 $3 + 4 + 5 = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 지수·로그 연립부등식 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수부등식과 로그부등식을 각각 풀어 교집합을 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수부등식(x<6)과 진수 조건이 포함된 로그부등식(2<x<7)을 연립해 정수 해의 합을 구하는 문항이다.",
    "primaryMethod": "지수부등식 해 x<6과 로그부등식 해 2<x<7의 교집합을 구한다.",
    "decisiveStep": "log_2(x-2) = log_4(x-2)^2로 밑을 4로 통일하고 진수 조건 x>2를 적용하는 단계",
    "crossConceptKeys": [
      "H22-A-02"
    ],
    "conditionKeys": [
      {
        "term": "진수조건",
        "src": "solution",
        "quote": "x - 2 > 0, 4x - 3 > 0"
      }
    ],
    "integrationPattern": "CONCEPT_BLEND",
    "hold": false,
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 8,
    "sourceQid": "P185-Q08",
    "sourceLocation": "P185 #08",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "코사인함수",
      "평행이동",
      "주기"
    ],
    "content": "다음 중 함수 $f(x) = 2\\cos\\left(3x + \\dfrac{\\pi}{3}\\right) + 1$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "최솟값은 $-1$이다.",
      "최댓값은 $3$이다.",
      "함수 $y = f(x)$의 그래프는 점 $\\left(0,\\, 2\\right)$를 지난다.",
      "함수 $y = f(x)$의 그래프는 함수 $y = 2\\cos 3x$의 그래프를 $x$축의 방향으로 $-\\dfrac{\\pi}{3}$만큼, $y$축의 방향으로 $1$만큼 평행이동한 것이다.",
      "모든 실수 $x$에 대하여 $f\\left(x + \\dfrac{2}{3}\\pi\\right) = f(x)$이다."
    ],
    "answer": "④",
    "solution": "① 최솟값은 $-2 + 1 = -1$이다. (참)\n② 최댓값은 $2 + 1 = 3$이다. (참)\n③ $f(0) = 2\\cos\\dfrac{\\pi}{3} + 1 = 2 \\times \\dfrac{1}{2} + 1 = 2$이므로 점 $(0,\\, 2)$를 지난다. (참)\n④ $f(x) = 2\\cos\\left\\{3\\left(x + \\dfrac{\\pi}{9}\\right)\\right\\} + 1$이므로 $y = 2\\cos 3x$의 그래프를 $x$축 방향으로 $-\\dfrac{\\pi}{9}$만큼, $y$축 방향으로 $1$만큼 평행이동한 것이다. (거짓)\n⑤ 주기는 $\\dfrac{2\\pi}{3}$이므로 $f\\left(x + \\dfrac{2}{3}\\pi\\right) = f(x)$이다. (참)\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인 변환 함수의 성질 5지선다 판별 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x의 계수 3으로 묶어 x축 평행이동량을 확인하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2cos(3x+π/3)+1의 최댓값·최솟값·y절편·주기·평행이동량을 5지선다로 판별하는 문항이다.",
    "primaryMethod": "3x+π/3 = 3(x+π/9)로 묶어 x축 평행이동량이 -π/9임을 확인한다.",
    "decisiveStep": "x의 계수 3을 묶어내어 평행이동량 -π/3의 함정을 걸러내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-106"
  },
  {
    "id": 9,
    "sourceQid": "P185-Q09",
    "sourceLocation": "P185 #09",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "category": "로그부등식",
    "tags": [
      "이차부등식",
      "판별식",
      "로그부등식"
    ],
    "content": "모든 실수 $x$에 대하여 부등식\n$$x^2 + 2(1 + \\log_2 a)x + 7\\log_2 a - 5 > 0$$\n이 성립하도록 하는 정수 $a$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m$의 값은?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "모든 실수 $x$에 대하여 이차부등식 $x^2 + 2(1 + \\log_2 a)x + 7\\log_2 a - 5 > 0$이 성립해야 하므로 판별식 $D < 0$이어야 한다.\n$$\\dfrac{D}{4} = (1 + \\log_2 a)^2 - (7\\log_2 a - 5) < 0$$\n$$(\\log_2 a)^2 - 5\\log_2 a + 6 < 0 \\implies (\\log_2 a - 2)(\\log_2 a - 3) < 0$$\n$$\\therefore\\ 2 < \\log_2 a < 3 \\implies 4 < a < 8$$\n따라서 정수 $a$는 $5, 6, 7$이므로 $M = 7$, $m = 5$이고, $M - m = 7 - 5 = 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 판별식과 로그부등식 결합 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x에 대한 이차식 판별식 D/4<0을 풀어 log_2 a의 범위를 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 실수 x에 대한 이차부등식 성립 조건 D<0을 적용해 log_2 a에 대한 이차부등식을 푸는 문항이다.",
    "primaryMethod": "판별식 D/4 < 0을 세워 2 < log_2 a < 3에서 4 < a < 8을 구한다.",
    "decisiveStep": "D/4 = (log_2 a)^2 - 5 log_2 a + 6 < 0으로 인수분해해 4<a<8을 얻는 단계",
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
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_092",
    "rpmPrimaryRecordId": "H2-M1-RPM-092"
  },
  {
    "id": 10,
    "sourceQid": "P185-Q10",
    "sourceLocation": "P185 #10",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수의 성질",
    "tags": [
      "삼각함수",
      "항등식"
    ],
    "content": "보기에서 옳은 것만을 있는 대로 고른 것은?\n\n[보기]\nㄱ. $(1 - \\cos^2\\theta)\\left(1 + \\dfrac{1}{\\tan^2\\theta}\\right) = 1$\nㄴ. $\\left(1 + \\dfrac{1}{\\cos\\theta}\\right)\\left(1 - \\dfrac{1}{\\cos\\theta}\\right) = \\tan^2\\theta$\nㄷ. $\\sin^4\\theta - \\cos^4\\theta = 1 - 2\\sin^2\\theta$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. $(1 - \\cos^2\\theta)\\left(1 + \\dfrac{1}{\\tan^2\\theta}\\right) = \\sin^2\\theta\\left(1 + \\dfrac{\\cos^2\\theta}{\\sin^2\\theta}\\right) = \\sin^2\\theta + \\cos^2\\theta = 1$ (참)\nㄴ. $\\left(1 + \\dfrac{1}{\\cos\\theta}\\right)\\left(1 - \\dfrac{1}{\\cos\\theta}\\right) = 1 - \\dfrac{1}{\\cos^2\\theta} = \\dfrac{\\cos^2\\theta - 1}{\\cos^2\\theta} = -\\dfrac{\\sin^2\\theta}{\\cos^2\\theta} = -\\tan^2\\theta$ (거짓)\nㄷ. $\\sin^4\\theta - \\cos^4\\theta = (\\sin^2\\theta + \\cos^2\\theta)(\\sin^2\\theta - \\cos^2\\theta) = \\sin^2\\theta - (1 - \\sin^2\\theta) = 2\\sin^2\\theta - 1$ (거짓)\n따라서 옳은 것은 ㄱ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 항등식 3개의 진위 판별 합답형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "sin²θ+cos²θ=1과 tanθ=sinθ/cosθ로 각 식을 전개해 판별하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 상호관계 sin²θ+cos²θ=1과 tanθ=sinθ/cosθ를 이용해 3개 항등식의 참거짓을 판별하는 문항이다.",
    "primaryMethod": "sin²θ+cos²θ=1과 tanθ=sinθ/cosθ로 각 보기를 전개해 부호를 검증한다.",
    "decisiveStep": "ㄴ과 ㄷ의 부호가 각각 -tan²θ, 2sin²θ-1로 반대임을 정확히 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 11,
    "sourceQid": "P185-Q11",
    "sourceLocation": "P185 #11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "content": "$\\tan\\theta + \\dfrac{1}{\\tan\\theta} = 4$일 때, $\\dfrac{1}{\\sin^2\\theta} + \\dfrac{1}{\\cos^2\\theta}$의 값은?",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$\\tan\\theta + \\dfrac{1}{\\tan\\theta} = \\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta} = \\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\dfrac{1}{\\sin\\theta\\cos\\theta}$이므로\n$$\\dfrac{1}{\\sin\\theta\\cos\\theta} = 4$$\n따라서 구하는 식의 값은\n$$\\dfrac{1}{\\sin^2\\theta} + \\dfrac{1}{\\cos^2\\theta} = \\dfrac{\\cos^2\\theta + \\sin^2\\theta}{\\sin^2\\theta\\cos^2\\theta} = \\dfrac{1}{(\\sin\\theta\\cos\\theta)^2} = 4^2 = 16$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 삼각함수 통분 계산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "tanθ를 sinθ/cosθ로 고쳐 통분한 뒤 제곱해 대입하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tanθ+1/tanθ를 통분해 1/(sinθcosθ)=4를 얻고 구하는 식을 통분해 제곱값 16을 구하는 문항이다.",
    "primaryMethod": "두 식을 모두 통분하고 sin²θ+cos²θ=1을 적용해 1/(sinθcosθ)의 제곱으로 계산한다.",
    "decisiveStep": "tanθ+1/tanθ = 1/(sinθcosθ)임을 통분으로 바로 이끌어 내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 12,
    "sourceQid": "P186-Q12",
    "sourceLocation": "P186 #12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
      "선분길이비"
    ],
    "content": "세 함수 $y = \\log_a x$, $y = \\log_b x$, $y = -\\log_a x$의 그래프가 직선 $x = 2$와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$라 하자. $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}} = 1 : 3$일 때, $\\log_b a$의 값은? (단, $1 < a < b$)",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "①",
    "solution": "$\\mathrm{A}(2,\\, \\log_a 2)$, $\\mathrm{B}(2,\\, \\log_b 2)$, $\\mathrm{C}(2,\\, -\\log_a 2)$이므로\n$$\\overline{\\mathrm{AB}} = \\log_a 2 - \\log_b 2, \\quad \\overline{\\mathrm{BC}} = \\log_b 2 - (-\\log_a 2) = \\log_b 2 + \\log_a 2$$\n$\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}} = 1 : 3$에서 $\\overline{\\mathrm{BC}} = 3\\overline{\\mathrm{AB}}$이므로\n$$\\log_b 2 + \\log_a 2 = 3(\\log_a 2 - \\log_b 2) \\implies 4\\log_b 2 = 2\\log_a 2 \\implies \\dfrac{2}{\\log_2 b} = \\dfrac{1}{\\log_2 a}$$\n따라서 $\\log_b a = \\dfrac{\\log_2 a}{\\log_2 b} = \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        3.2
      ],
      "yRange": [
        -2.2,
        2.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "log(x)/log(1.414)",
          "domain": [
            0.4,
            3
          ],
          "style": "solid",
          "label": "y=log_a x"
        },
        {
          "expr": "log(x)/log(2)",
          "domain": [
            0.3,
            3
          ],
          "style": "solid",
          "label": "y=log_b x"
        },
        {
          "expr": "-log(x)/log(1.414)",
          "domain": [
            0.4,
            3
          ],
          "style": "solid",
          "label": "y=-log_a x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            2,
            -2
          ],
          "to": [
            2,
            2
          ],
          "style": "solid",
          "label": "x=2"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 2,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 2,
          "y": 1,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 2,
          "y": -2,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=2에서의 세 점 y좌표 차로 비례식을 세워 밑변환으로 log_b a를 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 로그함수와 x=2의 교점 y좌표 차를 이용해 AB:BC=1:3 비례식을 세우고 밑변환으로 log_b a를 구하는 문항이다.",
    "primaryMethod": "x=2에서의 y좌표로 AB와 BC 길이를 나타낸 뒤 BC=3AB와 밑변환 공식을 적용한다.",
    "decisiveStep": "4log_b 2 = 2log_a 2에서 밑변환으로 log_b a = log_2 a / log_2 b = 1/2을 구하는 단계",
    "crossConceptKeys": [
      "H22-A-01"
    ],
    "conditionKeys": [
      {
        "term": "범위",
        "src": "stem",
        "quote": "1 < a < b"
      }
    ],
    "integrationPattern": "CONCEPT_BLEND",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  },
  {
    "id": 13,
    "sourceQid": "P186-Q13",
    "sourceLocation": "P186 #13",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각방정식",
    "tags": [
      "삼각방정식",
      "탄젠트"
    ],
    "content": "방정식 $\\sqrt{3}\\sin x = -\\cos x$의 서로 다른 두 근을 $\\alpha$, $\\beta$라 할 때, $\\sin(\\alpha + \\beta)$의 값은? (단, $0 \\le x < 2\\pi$)",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "②",
    "solution": "$\\cos x = 0$이면 $\\sin x = \\pm 1$이므로 방정식 $\\sqrt{3}\\sin x = -\\cos x$의 해가 존재하지 않는다.\n따라서 $\\cos x \\ne 0$이므로 양변을 $\\sqrt{3}\\cos x$로 나누면\n$$\\tan x = -\\dfrac{1}{\\sqrt{3}}$$\n$0 \\le x < 2\\pi$에서 방정식 $\\tan x = -\\dfrac{1}{\\sqrt{3}}$의 두 근은 $x = \\dfrac{5}{6}\\pi$ 또는 $x = \\dfrac{11}{6}\\pi$이다.\n따라서 $\\alpha + \\beta = \\dfrac{5}{6}\\pi + \\dfrac{11}{6}\\pi = \\dfrac{8}{3}\\pi$이므로\n$$\\sin(\\alpha + \\beta) = \\sin\\dfrac{8}{3}\\pi = \\sin\\left(2\\pi + \\dfrac{2}{3}\\pi\\right) = \\sin\\dfrac{2}{3}\\pi = \\dfrac{\\sqrt{3}}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 삼각방정식 두 근의 합 삼각함숫값 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        6.5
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
          "expr": "tan(x)",
          "domain": [
            0,
            1.3
          ],
          "style": "solid",
          "label": "y=tan x"
        },
        {
          "expr": "tan(x)",
          "domain": [
            1.85,
            4.4
          ],
          "style": "solid",
          "label": ""
        },
        {
          "expr": "tan(x)",
          "domain": [
            5,
            6.283
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            -0.577
          ],
          "to": [
            6.283,
            -0.577
          ],
          "style": "solid",
          "label": "y=-1/√3"
        }
      ],
      "points": [
        {
          "x": 2.618,
          "y": -0.577,
          "style": "filled",
          "label": "5π/6"
        },
        {
          "x": 5.76,
          "y": -0.577,
          "style": "filled",
          "label": "11π/6"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos x≠0을 확인한 뒤 tan x=-1/√3의 [0, 2π) 내 두 근을 구해 sin(α+β)를 계산하는 문항이다.",
    "primaryMethod": "양변을 √3 cos x로 나누어 tan x=-1/√3의 두 근 5π/6, 11π/6을 구해 sin(α+β)를 계산한다.",
    "decisiveStep": "cos x=0일 때 해가 없음을 확인한 뒤 tan x=-1/√3으로 변환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "정의역제한",
        "src": "stem",
        "quote": "0 <= x < 2π"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 14,
    "sourceQid": "P186-Q14",
    "sourceLocation": "P186 #14",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "탄젠트함수",
      "평행이동",
      "넓이"
    ],
    "content": "두 곡선 $y = \\tan x$, $y = \\tan x + 4$와 $y$축 및 직선 $x = \\dfrac{\\pi}{3}$으로 둘러싸인 도형의 넓이는?",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{2}{3}\\pi$",
      "$\\pi$",
      "$\\dfrac{7}{6}\\pi$",
      "$\\dfrac{4}{3}\\pi$"
    ],
    "answer": "⑤",
    "solution": "$y = \\tan x + 4$의 그래프는 $y = \\tan x$의 그래프를 $y$축의 방향으로 $4$만큼 평행이동한 것이므로, 두 곡선과 $y$축, 직선 $x = \\dfrac{\\pi}{3}$으로 둘러싸인 도형을 잘라 옮기면 가로의 길이가 $\\dfrac{\\pi}{3}$, 세로의 길이가 $4$인 직사각형과 넓이가 같다.\n따라서 구하는 도형의 넓이는 $\\dfrac{\\pi}{3} \\times 4 = \\dfrac{4}{3}\\pi$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        1.5
      ],
      "yRange": [
        -0.5,
        6.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "tan(x)",
          "domain": [
            0,
            1.047
          ],
          "style": "solid",
          "label": "y=tan x"
        },
        {
          "expr": "tan(x)+4",
          "domain": [
            0,
            1.047
          ],
          "style": "solid",
          "label": "y=tan x+4"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            1.047,
            0
          ],
          "to": [
            1.047,
            5.732
          ],
          "style": "solid",
          "label": "x=π/3"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 4,
          "style": "filled",
          "label": "4"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 관계로 둘러싸인 영역을 직사각형으로 등적변형하여 넓이를 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=tan x+4가 y=tan x의 y축 평행이동임을 이용해 두 곡선 사이 넓이를 직사각형 넓이로 등적변형하는 문항이다.",
    "primaryMethod": "y축 평행이동량 4와 구간 너비 π/3을 곱해 직사각형 넓이를 구한다.",
    "decisiveStep": "두 곡선이 y축 방향으로 4만큼 평행이동 관계이므로 잘라 붙이면 직사각형이 됨을 포착하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-106"
  },
  {
    "id": 15,
    "sourceQid": "P186-Q15",
    "sourceLocation": "P186 #15",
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
    "category": "지수부등식",
    "tags": [
      "지수부등식",
      "치환",
      "합성함수"
    ],
    "content": "함수 $f(x) = x^2 - 4x - 2$에 대하여 부등식 $4^{f(x)} - 2^{2 + f(x)} < 32$를 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$4^{f(x)} - 2^{2 + f(x)} < 32$에서 $(2^{f(x)})^2 - 4 \\times 2^{f(x)} - 32 < 0$이다.\n$2^{f(x)} = t$ ($t > 0$)로 놓으면\n$$t^2 - 4t - 32 < 0 \\implies (t - 8)(t + 4) < 0$$\n$t > 0$이므로 $0 < t < 8$, 즉 $2^{f(x)} < 2^3$이다.\n밑 $2 > 1$이므로 $f(x) < 3$에서\n$$x^2 - 4x - 2 < 3 \\implies x^2 - 4x - 5 < 0 \\implies (x + 1)(x - 5) < 0 \\implies -1 < x < 5$$\n따라서 정수 $x$는 $0, 1, 2, 3, 4$의 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 지수부등식 치환 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2^f(x)=t 치환 후 f(x)<3 이차부등식을 풀어 정수를 세는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2^f(x)=t로 치환해 0<t<8을 구한 뒤 f(x)<3 이차부등식으로 정수 x의 개수를 세는 문항이다.",
    "primaryMethod": "2^f(x)=t(>0)로 치환해 t<8에서 f(x)<3을 유도하고 이차부등식을 푼다.",
    "decisiveStep": "t=2^f(x)>0 조건으로 (t-8)(t+4)<0에서 0<t<8, 즉 f(x)<3만 남기는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_084",
    "rpmPrimaryRecordId": "H2-M1-RPM-084"
  },
  {
    "id": 16,
    "sourceQid": "P186-Q16",
    "sourceLocation": "P186 #16",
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
    "category": "로그부등식",
    "tags": [
      "지수함수",
      "로그방정식",
      "합답형"
    ],
    "content": "함수 $y = 2^x - 4$의 그래프가 $x$축과 만나는 점을 $\\mathrm{A}$, 직선 $y = x + \\log_2 a$가 $x$축과 만나는 점을 $\\mathrm{B}$라 하자. 두 점 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리를 $f(a)$라 할 때, 보기에서 옳은 것만을 있는 대로 고른 것은? (단, $a > 0$)\n\n[보기]\nㄱ. $f(4) = 2$\nㄴ. $f(a) = 3$을 만족시키는 모든 양수 $a$의 값의 곱은 $\\dfrac{1}{16}$이다.\nㄷ. $f(a) \\le 3$을 만족시키는 모든 양수 $a$의 값의 범위는 $\\dfrac{1}{32} \\le a \\le 2$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{A}$의 $x$좌표는 $0 = 2^x - 4$에서 $x = 2$이므로 $\\mathrm{A}(2,\\, 0)$이다.\n점 $\\mathrm{B}$의 $x$좌표는 $0 = x + \\log_2 a$에서 $x = -\\log_2 a$이므로 $\\mathrm{B}(-\\log_2 a,\\, 0)$이다.\n따라서 $f(a) = \\overline{\\mathrm{AB}} = |2 - (-\\log_2 a)| = |2 + \\log_2 a|$이다.\nㄱ. $f(4) = |2 + \\log_2 4| = |2 + 2| = 4 \\ne 2$ (거짓)\nㄴ. $f(a) = 3$에서 $|2 + \\log_2 a| = 3$이므로 $2 + \\log_2 a = -3$ 또는 $2 + \\log_2 a = 3$, 즉 $\\log_2 a = -5$ 또는 $\\log_2 a = 1$에서 $a = \\dfrac{1}{32}$ 또는 $a = 2$이다. 따라서 모든 양수 $a$의 값의 곱은 $\\dfrac{1}{32} \\times 2 = \\dfrac{1}{16}$이다. (참)\nㄷ. $f(a) \\le 3$에서 $|2 + \\log_2 a| \\le 3$이므로 $-3 \\le 2 + \\log_2 a \\le 3$, 즉 $-5 \\le \\log_2 a \\le 1$에서 $\\dfrac{1}{32} \\le a \\le 2$이다. (참)\n따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 절댓값 로그 방정식·부등식 합답형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 x절편 사이의 거리 f(a)=|2+log_2 a|를 구해 방정식과 부등식을 푸는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 x절편의 거리 f(a)=|2+log_2 a|를 세운 뒤 절댓값 방정식과 부등식으로 ㄱ, ㄴ, ㄷ을 판별하는 합답형 문항이다.",
    "primaryMethod": "A(2,0), B(-log_2 a, 0)에서 f(a)=|2+log_2 a|를 세워 절댓값 방정식·부등식을 푼다.",
    "decisiveStep": "두 점 A, B의 거리를 절댓값 식 |2+log_2 a|로 표현해 양수 a의 두 근과 범위를 구하는 단계",
    "crossConceptKeys": [
      "H22-A-02"
    ],
    "conditionKeys": [
      {
        "term": "양수",
        "src": "stem",
        "quote": "a > 0"
      }
    ],
    "integrationPattern": "CONCEPT_BLEND",
    "hold": false,
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 17,
    "sourceQid": "P187-Q17",
    "sourceLocation": "P187 #17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "category": "로그의 성질",
    "tags": [
      "로그",
      "소인수분해",
      "자연수조건"
    ],
    "content": "자연수 $a$, $b$, $c$가 다음 조건을 만족시킬 때, $a + b + c$의 값을 구하고, 그 풀이 과정을 서술하시오.\n\n(가) $a\\log_{72} 2 + b\\log_{72} 3 = c$\n(나) $\\log_6 a + \\log_6 b + \\log_6 c = 4$",
    "choices": [],
    "answer": "$36$",
    "solution": "조건 (가)에서 $\\log_{72}(2^a \\times 3^b) = c$이므로 $2^a \\times 3^b = 72^c = (2^3 \\times 3^2)^c = 2^{3c} \\times 3^{2c}$이다.\n$a$, $b$, $c$가 자연수이므로 소인수분해의 유일성에 의하여 $a = 3c$, $b = 2c$이다. …… ㉠\n조건 (나)에서 $\\log_6(abc) = 4$이므로 $abc = 6^4$이다. …… ㉡\n㉠을 ㉡에 대입하면 $(3c)(2c)c = 6c^3 = 6^4$이므로 $c^3 = 6^3$이고, $c > 0$에서 $c = 6$이다.\n따라서 $a = 18$, $b = 12$, $c = 6$이므로 $a + b + c = 18 + 12 + 6 = 36$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 조건의 로그 연립방정식 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해로 a=3c, b=2c를 구한 뒤 abc=6^4에 대입하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "72=2^3×3^2 소인수분해로 a=3c, b=2c 비례식을 얻고 abc=6^4에 대입해 세 자연수를 구하는 서술형 문항이다.",
    "primaryMethod": "2^a 3^b = 72^c에서 a=3c, b=2c를 얻고 abc=6^4에 대입한다.",
    "decisiveStep": "자연수 조건과 소인수분해 유일성을 이용해 2^a 3^b = 2^(3c) 3^(2c)에서 a=3c, b=2c를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
    "rpmPrimaryRecordId": "H2-M1-RPM-075"
  },
  {
    "id": 18,
    "sourceQid": "P187-Q18",
    "sourceLocation": "P187 #18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "category": "지수함수의 활용",
    "tags": [
      "지수함수",
      "최대최소"
    ],
    "content": "정의역이 $\\{x \\mid 1 \\le x \\le 4\\}$인 함수 $y = 3^{x^2 - 4x + 5}$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $\\dfrac{M}{m}$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$81$",
    "solution": "지수 $f(x) = x^2 - 4x + 5 = (x - 2)^2 + 1$이라 하면 밑 $3 > 1$이므로 $y = 3^{f(x)}$는 $f(x)$가 최대일 때 최댓값, 최소일 때 최솟값을 갖는다.\n$1 \\le x \\le 4$에서 $f(x)$는 $x = 4$일 때 최댓값 $(4 - 2)^2 + 1 = 5$, $x = 2$일 때 최솟값 $1$을 갖는다.\n따라서 $M = 3^5$, $m = 3^1$이므로 $\\dfrac{M}{m} = \\dfrac{3^5}{3^1} = 3^4 = 81$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식이 지수에 들어간 지수함수의 구간 최대·최소 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수 이차함수의 꼭짓점 x=2와 양 끝점 함숫값을 비교하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 3>1인 합성 지수함수에서 지수 이차함수 (x-2)^2+1의 구간 [1,4] 내 최대·최소를 구해 M/m을 계산하는 서술형 문항이다.",
    "primaryMethod": "지수 (x-2)^2+1의 [1,4] 내 최댓값 5와 최솟값 1을 구해 3^5/3^1을 계산한다.",
    "decisiveStep": "축 x=2가 구간 [1,4]에 포함되므로 최솟값이 x=2에서 발생함을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "정의역제한",
        "src": "stem",
        "quote": "1 <= x <= 4"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 19,
    "sourceQid": "P187-Q19",
    "sourceLocation": "P187 #19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "category": "지수함수의 활용",
    "tags": [
      "지수함수",
      "좌표설정",
      "미정계수"
    ],
    "content": "곡선 $y = 2^{-x}$ 위의 점이면서 제$2$사분면에 있는 점 $\\mathrm{A}$를 지나고 $x$축에 평행한 직선이 곡선 $y = a^x$ ($a > 1$)과 만나는 점을 $\\mathrm{B}$, 점 $\\mathrm{B}$를 지나고 $y$축에 평행한 직선이 곡선 $y = 2^{-x}$과 만나는 점을 $\\mathrm{C}$라 하자. $\\overline{\\mathrm{AB}} = 4$, $\\overline{\\mathrm{BC}} = \\dfrac{15}{4}$일 때, 상수 $a$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$2$",
    "solution": "점 $\\mathrm{B}$의 좌표를 $\\mathrm{B}(m,\\, a^m)$ ($m > 0$)이라 하면 점 $\\mathrm{C}$의 좌표는 $\\mathrm{C}(m,\\, 2^{-m})$이고, $\\overline{\\mathrm{AB}} = 4$이므로 점 $\\mathrm{A}$의 좌표는 $\\mathrm{A}(m - 4,\\, 2^{4 - m})$이다.\n두 점 $\\mathrm{A}$, $\\mathrm{B}$의 $y$좌표가 같으므로 $a^m = 2^{4 - m}$ …… ㉠\n또 $\\overline{\\mathrm{BC}} = \\dfrac{15}{4}$이므로 $a^m - 2^{-m} = \\dfrac{15}{4}$ …… ㉡\n㉠을 ㉡에 대입하면\n$$2^{4 - m} - 2^{-m} = \\dfrac{15}{4} \\implies 2^{-m}(2^4 - 1) = \\dfrac{15}{4} \\implies 15 \\times 2^{-m} = \\dfrac{15}{4} \\implies 2^{-m} = \\dfrac{1}{4}$$\n따라서 $m = 2$이고, 이를 ㉠에 대입하면 $a^2 = 2^{4 - 2} = 4$이다. $a > 1$이므로 $a = 2$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2.8,
        3
      ],
      "yRange": [
        -0.3,
        4.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^(-x)",
          "domain": [
            -2.3,
            2.8
          ],
          "style": "solid",
          "label": "y=2^{-x}"
        },
        {
          "expr": "2^x",
          "domain": [
            -1.5,
            2.3
          ],
          "style": "solid",
          "label": "y=a^x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -2,
            4
          ],
          "to": [
            2,
            4
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            2,
            4
          ],
          "to": [
            2,
            0.25
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": -2,
          "y": 4,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 2,
          "y": 4,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 2,
          "y": 0.25,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 B(m, a^m)을 기준으로 A, C 좌표를 m으로 표현해 연립하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 B(m, a^m)에서 선분 길이 조건으로 A, C 좌표를 매개변수 m으로 세우고 지수방정식을 풀어 a를 구하는 서술형 문항이다.",
    "primaryMethod": "B(m, a^m)에서 A(m-4, 2^(4-m)), C(m, 2^(-m))을 세워 2^(4-m)-2^(-m)=15/4를 푼다.",
    "decisiveStep": "두 식 a^m=2^(4-m)과 a^m-2^(-m)=15/4를 연립해 2^(-m)=1/4을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "평행",
        "src": "stem",
        "quote": "x축에 평행한 직선, y축에 평행한 직선"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 20,
    "sourceQid": "P187-Q20",
    "sourceLocation": "P187 #20",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수의 성질",
    "tags": [
      "삼각함수",
      "근과계수의관계"
    ],
    "content": "이차방정식 $4x^2 + 2x + k = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$일 때, $\\dfrac{1}{\\sin\\theta}$, $\\dfrac{1}{\\cos\\theta}$을 두 근으로 하고 $x^2$의 계수가 $3$인 이차방정식은 $3x^2 + ax + b = 0$이다. $kab$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $k$, $a$, $b$는 상수이다.)",
    "choices": [],
    "answer": "$-48$",
    "solution": "이차방정식 $4x^2 + 2x + k = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$이므로 근과 계수의 관계에 의하여\n$$\\sin\\theta + \\cos\\theta = -\\dfrac{1}{2}, \\quad \\sin\\theta\\cos\\theta = \\dfrac{k}{4}$$\n$\\sin\\theta + \\cos\\theta = -\\dfrac{1}{2}$의 양변을 제곱하면\n$$1 + 2\\sin\\theta\\cos\\theta = \\dfrac{1}{4} \\implies \\sin\\theta\\cos\\theta = -\\dfrac{3}{8}$$\n따라서 $\\dfrac{k}{4} = -\\dfrac{3}{8}$에서 $k = -\\dfrac{3}{2}$이다.\n또 $3x^2 + ax + b = 0$의 두 근이 $\\dfrac{1}{\\sin\\theta}$, $\\dfrac{1}{\\cos\\theta}$이므로\n$$-\\dfrac{a}{3} = \\dfrac{1}{\\sin\\theta} + \\dfrac{1}{\\cos\\theta} = \\dfrac{\\sin\\theta + \\cos\\theta}{\\sin\\theta\\cos\\theta} = \\dfrac{-\\dfrac{1}{2}}{-\\dfrac{3}{8}} = \\dfrac{4}{3} \\implies a = -4$$\n$$\\dfrac{b}{3} = \\dfrac{1}{\\sin\\theta\\cos\\theta} = -\\dfrac{8}{3} \\implies b = -8$$\n따라서 $kab = \\left(-\\dfrac{3}{2}\\right) \\times (-4) \\times (-8) = -48$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 삼각함수와 이차방정식 근과 계수의 관계 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "sinθ+cosθ 제곱으로 k를 구하고 역수 근의 합·곱으로 a, b를 구하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계와 sin²θ+cos²θ=1로 k를 구한 뒤 역수 근의 이차방정식 계수 a, b를 구하는 서술형 문항이다.",
    "primaryMethod": "근과 계수의 관계로 sinθcosθ=-3/8과 k=-3/2를 구하고 역수 근의 합·곱으로 a, b를 결정한다.",
    "decisiveStep": "sinθ+cosθ=-1/2을 제곱해 sinθcosθ=-3/8을 얻어 k와 역수 근의 합·곱에 연쇄 대입하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  }
];
