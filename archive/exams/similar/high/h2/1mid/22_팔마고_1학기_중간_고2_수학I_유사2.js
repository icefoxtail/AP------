window.examTitle = "22_팔마고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "22_팔마고_1학기_중간_고2_수학I_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.5,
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
      "H15-M1-02-LOG-DEF"
    ],
    "content": "$(2^{\\log_2 5})^{\\log_5 16}$의 값은? [3.5점]",
    "choices": [
      "$16$",
      "$12$",
      "$8$",
      "$4$",
      "$2$"
    ],
    "answer": "①",
    "solution": "로그의 정의에 의하여 $2^{\\log_2 5} = 5$이므로\n\n\n$$\\begin{aligned} (2^{\\log_2 5})^{\\log_5 16} &= 5^{\\log_5 16} \\\\ &= 16 \\end{aligned}$$\n\n\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 정의식 a^(log_a b)=b를 두 번 적용하면 바로 값이 구해지는 기초 계산 문항이다.",
    "primaryMethod": "로그의 기본 항등식 a^(log_a b)=b를 안쪽 거듭제곱부터 차례대로 적용한다.",
    "decisiveStep": "2^(log_2 5)=5로 바꾸어 5^(log_5 16)=16을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "지수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-007",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.6,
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
      "H15-M1-01-RATIONAL-EXP"
    ],
    "content": "$a > 1$일 때, 다음을 만족시키는 $k$의 값은? [3.6점]\n\n\n$$\\sqrt[3]{\\sqrt{a} \\times \\sqrt[5]{a^4}} \\div \\sqrt[5]{a \\times \\sqrt[3]{a^k}} = 1$$",
    "choices": [
      "$\\frac{5}{2}$",
      "$\\frac{11}{4}$",
      "$3$",
      "$\\frac{13}{4}$",
      "$\\frac{7}{2}$"
    ],
    "answer": "⑤",
    "solution": "거듭제곱근을 유리수 지수로 고쳐 정리하면\n\n\n$$\\begin{aligned} \\sqrt[3]{\\sqrt{a} \\times \\sqrt[5]{a^4}} &= \\left(a^{\\frac{1}{2}} \\cdot a^{\\frac{4}{5}}\\right)^{\\frac{1}{3}} = \\left(a^{\\frac{13}{10}}\\right)^{\\frac{1}{3}} = a^{\\frac{13}{30}} \\\\ \\sqrt[5]{a \\times \\sqrt[3]{a^k}} &= \\left(a^1 \\cdot a^{\\frac{k}{3}}\\right)^{\\frac{1}{5}} = a^{\\frac{3 + k}{15}} \\end{aligned}$$\n\n\n이다. 나눗셈의 결과가 $1$이고 $a > 1$이므로 두 수의 지수가 같다.\n\n\n$$\\frac{13}{30} = \\frac{3 + k}{15} \\implies 3 + k = \\frac{13}{2} \\implies k = \\frac{7}{2}$$\n\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 지수로의 변환과 분수 지수 합산 과정이 여러 단계여서 단순 계산보다 한 단계 높다.",
    "primaryMethod": "중첩된 거듭제곱근을 모두 밑 a의 유리수 지수로 변환한 뒤 나눗셈 결과가 1이므로 양쪽 지수를 같다고 놓는다.",
    "decisiveStep": "13/30 = (3+k)/15 일차방정식을 세워 k=7/2를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "방정식"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "지수법칙",
        "일차방정식"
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
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.7,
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
      "H15-M1-01-INT-COND"
    ],
    "content": "$\\left(\\frac{1}{243}\\right)^{\\frac{1}{n}}$이 자연수가 되도록 하는 모든 정수 $n$의 값의 합은? [3.7점]",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$\\frac{1}{243} = 3^{-5}$이므로\n\n\n$$\\left(\\frac{1}{243}\\right)^{\\frac{1}{n}} = \\left(3^{-5}\\right)^{\\frac{1}{n}} = 3^{-\\frac{5}{n}}$$\n\n\n이다. 이 값이 자연수가 되려면 지수 $-\\frac{5}{n}$이 $0$ 이상의 정수여야 하는데 $-\\frac{5}{n} \\ne 0$이므로 양의 정수여야 한다.\n\n\n따라서 $n$은 $-5$의 음의 약수인 $-1, -5$이고, 모든 정수 $n$의 값의 합은\n\n\n$$(-1) + (-5) = -6$$\n\n\n이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 지수를 양의 정수로 만들기 위해 음의 약수를 모두 찾아야 하는 기본 문항이다.",
    "primaryMethod": "(1/243)^(1/n) = 3^(-5/n)으로 밑을 3으로 정리한 뒤 결과가 자연수가 되도록 음의 약수 n을 모두 찾는다.",
    "decisiveStep": "지수 -5/n이 양의 정수가 되기 위해 n이 -1, -5여야 함을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "지수법칙",
        "약수"
      ],
      "condition": [
        "정수",
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-002",
    "problemTypeKey": "PT_ROOT_INTEGER_FEASIBILITY",
    "templateKey": "TPL_ROOT_INTEGER_FEASIBILITY_EXPONENT",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.6,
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
      "H15-M1-04-MONOTONE-EXTREMUM"
    ],
    "content": "정의역이 $\\{x \\mid 1 \\le x \\le 13\\}$인 함수 $y = \\log_{\\frac{1}{2}}(x + 3) + 5$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m$의 값은? [3.6점]",
    "choices": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "밑 $\\frac{1}{2}$이 $0 < \\frac{1}{2} < 1$이므로 주어진 함수는 감소함수이다.\n\n\n* $x = 1$일 때 최댓값 $M = \\log_{\\frac{1}{2}} 4 + 5 = -2 + 5 = 3$\n* $x = 13$일 때 최솟값 $m = \\log_{\\frac{1}{2}} 16 + 5 = -4 + 5 = 1$\n\n\n따라서 $M - m = 3 - 1 = 2$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단조감소 로그함수의 양 끝점 대입만으로 최대·최소가 바로 구해지는 기초 문항이다.",
    "primaryMethod": "밑 1/2<1인 로그함수의 감소 성질을 이용해 구간의 왼쪽 끝에서 최댓값, 오른쪽 끝에서 최솟값을 구한다.",
    "decisiveStep": "x=1에서 M=3, x=13에서 m=1을 구해 M-m=2를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "정의역"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "대입"
      ],
      "condition": [
        "닫힌구간"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-027",
    "problemTypeKey": "PT_LOG_FUNCTION_INEQUALITY",
    "templateKey": "TPL_LOG_FUNCTION_INEQUALITY_RANGE",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_GRAPH",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-POINT-SUB"
    ],
    "content": "함수 $y = a^{x-3} + b$의 그래프가 두 점 $(4, 0)$, $(6, 24)$를 지날 때, 두 상수 $a, b$에 대하여 $a + b$의 값은? (단, $a > 0, a \\ne 1$) [3.7점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "④",
    "solution": "두 점 $(4, 0)$, $(6, 24)$를 함수식에 대입하면\n\n\n$$a^{4-3} + b = 0 \\implies a + b = 0$$\n\n\n이다. (실제로 $b = -a$를 $a^3 + b = 24$에 대입하면 $a^3 - a = 24$에서 $a = 3, b = -3$이다.)\n\n\n따라서 $a + b = 0$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점의 좌표를 지수함수 식에 대입해 연립방정식을 푸는 기초 문항이다.",
    "primaryMethod": "두 점 (4, 0), (6, 24)를 대입해 연립방정식 a+b=0, a^3+b=24에서 a=3, b=-3을 구한다.",
    "decisiveStep": "x=4, y=0을 대입해 바로 a+b=0을 얻고 (6, 24)로 a=3을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "지나는 점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "점"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "대입",
        "연립방정식"
      ],
      "condition": [
        "상수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-013",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 그래프"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
      "H15-M1-04-GRAPH-PROP"
    ],
    "content": "다음 중 함수 $y = \\log_5(-x + 3) - 2$에 대한 설명으로 옳은 것은? [3.7점]",
    "choices": [
      "정의역은 ${x \\mid x > 3}$이다.",
      "치역은 ${y \\mid y > -2}$이다.",
      "$x$의 값이 증가하면 $y$의 값은 감소한다.",
      "그래프의 점근선은 직선 $y = -2$이다.",
      "그래프는 $y = \\log_5 x$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이다."
    ],
    "answer": "③",
    "solution": "진수 조건에서 $-x + 3 > 0 \\implies x < 3$이므로 정의역은 ${x \\mid x < 3}$, 치역은 실수 전체의 집합, 점근선은 직선 $x = 3$이다.\n\n\n또 $y = \\log_5(-(x - 3)) - 2$는 $y = \\log_5 x$의 그래프를 $y$축에 대하여 대칭이동한 뒤 $x$축 방향으로 $3$만큼, $y$축 방향으로 $-2$만큼 평행이동한 것이다.\n\n\n밑 $5 > 1$이고 $x$의 계수가 음수이므로 $x$의 값이 증가하면 $y$의 값은 감소한다. 따라서 옳은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 및 대칭이동된 로그함수의 기본 성질을 확인하는 기초 문항이다.",
    "primaryMethod": "y=log_5(-x+3)-2의 정의역, 치역, 점근선, 대칭·평행이동, 감소성을 차례로 판별한다.",
    "decisiveStep": "밑 5>1과 진수 내 -x 부호로 인해 감소함수임을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동·대칭이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "평행이동",
        "대칭이동"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-021",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 3.6,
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
      "H15-M1-05-RADIAN-CONV"
    ],
    "content": "다음 <보기>에서 옳은 것만을 있는 대로 고른 것은? [3.6점]\n\n\n<보기> ㄱ. $30^\\circ = \\frac{\\pi}{6}$ ㄴ. $-150^\\circ = -\\frac{5}{6}\\pi$ ㄷ. $\\frac{3}{4}\\pi = 150^\\circ$ ㄹ. $\\frac{3}{2}\\pi = 300^\\circ$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "$180^\\circ = \\pi$를 이용하여 각 보기를 환산하면\n\n\n* ㄱ. $30^\\circ = 30 \\times \\frac{\\pi}{180} = \\frac{\\pi}{6}$ (참)\n* ㄴ. $-150^\\circ = -150 \\times \\frac{\\pi}{180} = -\\frac{5}{6}\\pi$ (참)\n* ㄷ. $\\frac{3}{4}\\pi = \\frac{3}{4} \\times 180^\\circ = 135^\\circ \\ne 150^\\circ$ (거짓)\n* ㄹ. $\\frac{3}{2}\\pi = \\frac{3}{2} \\times 180^\\circ = 270^\\circ \\ne 300^\\circ$ (거짓)\n\n\n따라서 옳은 것은 ㄱ, ㄴ이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법과 육십분법 변환 공식만 적용하면 즉시 판별되는 기초 문항이다.",
    "primaryMethod": "180도 = pi 관계를 이용해 육십분법과 호도법을 상호 변환하여 참·거짓을 판별한다.",
    "decisiveStep": "각 보기에 pi/180 또는 180/pi를 곱해 ㄷ, ㄹ의 오류를 걸러내는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법",
      "l4": "호도법과 육십분법"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "각"
      ],
      "goal": [
        "호도법"
      ],
      "method": [
        "대입"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_RADIAN_DEGREE_QUADRANT_JUDGMENT",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
      "H15-M1-02-VIETA-BASE-CHANGE"
    ],
    "content": "이차방정식 $x^2 - 4x + 2 = 0$의 두 근이 $\\log\\alpha$, $\\log\\beta$일 때, $\\log_\\alpha \\beta^2 + \\log_\\beta \\alpha^2$의 값은? [4.2점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$u = \\log\\alpha$, $v = \\log\\beta$라 두면 근과 계수의 관계에 의하여 $u + v = 4$, $uv = 2$이다.\n\n\n밑 변환 공식을 적용하면\n\n\n$$\\begin{aligned} \\log_\\alpha \\beta^2 + \\log_\\beta \\alpha^2 &= 2\\left(\\frac{\\log\\beta}{\\log\\alpha} + \\frac{\\log\\alpha}{\\log\\beta}\\right) \\\\ &= 2\\left(\\frac{v}{u} + \\frac{u}{v}\\right) \\\\ &= 2\\cdot\\frac{u^2 + v^2}{uv} = 2\\cdot\\frac{(u + v)^2 - 2uv}{uv} \\\\ &= 2\\cdot\\frac{4^2 - 2 \\cdot 2}{2} = 12 \\end{aligned}$$\n\n\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계, 로그 밑변환, 곱셈공식 변형을 순서대로 적용하는 표준 문항이다.",
    "primaryMethod": "근과 계수의 관계로 log alpha + log beta = 4, log alpha * log beta = 2를 구하고 밑변환 후 대칭식을 계산한다.",
    "decisiveStep": "log_alpha(beta^2)+log_beta(alpha^2)을 2((u+v)^2-2uv)/(uv)로 변형하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환·근과 계수의 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "이차방정식",
        "로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "근과계수의관계",
        "밑변환",
        "곱셈공식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_SYMMETRIC",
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
    "score": 4.3,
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
      "H15-M1-02-COMMON-LOG-INT"
    ],
    "content": "양수 $x$가 다음 조건을 만족시킬 때, $6\\log x$의 값은? [4.3점]\n\n\n(가) $100 < x < 1000$ (나) $\\log(4x^2) - \\log\\frac{\\sqrt{x}}{25}$의 값은 정수이다.",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 $100 < x < 1000$이므로 $2 < \\log x < 3$이다.\n\n\n조건 (나)의 식을 정리하면\n\n\n$$\\log(4x^2) - \\log\\frac{\\sqrt{x}}{25} = \\log\\left(100x^{\\frac{3}{2}}\\right) = 2 + \\frac{3}{2}\\log x$$\n\n\n이다. 이 값이 정수이므로 $\\frac{3}{2}\\log x$도 정수이다.\n\n\n$2 < \\log x < 3$에서 $3 < \\frac{3}{2}\\log x < \\frac{9}{2}$이므로 가능한 정수는 $\\frac{3}{2}\\log x = 4$뿐이다.\n\n\n따라서 $\\log x = \\frac{8}{3}$이므로 $6\\log x = 6 \\times \\frac{8}{3} = 16$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그 계수 결합으로 상수 정수 2를 분리하고 부등식 범위 안의 정수를 특정해야 한다.",
    "primaryMethod": "조건 (나)의 식을 2 + (3/2)log x로 정리한 뒤 3 < (3/2)log x < 9/2 범위의 유일한 정수 4를 구한다.",
    "decisiveStep": "log(4*25*x^(3/2)) = 2 + (3/2)log x로 상수항 2를 분리해 정수 조건을 적용하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "정수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "상용로그",
        "구간"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그",
        "대소비교"
      ],
      "condition": [
        "정수",
        "구간"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_INTEGER_POWER",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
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
      "H15-M1-01-NTH-ROOT-COUNT"
    ],
    "content": "$2$ 이상의 자연수 $n$에 대하여 $-n^2 + 8n + 20$의 $n$제곱근 중 실수인 것의 개수가 $2$인 $n$의 개수는? [4.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$a = -n^2 + 8n + 20$이라 두면 $a$의 $n$제곱근 중 실수인 것의 개수가 $2$가 되려면 $n$이 짝수이고 $a > 0$이어야 한다.\n\n\n$$-n^2 + 8n + 20 = -(n - 10)(n + 2) > 0 \\implies -2 < n < 10$$\n\n\n이므로 $2 \\le n < 10$인 짝수 $n$은 $2, 4, 6, 8$의 $4$개이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "n의 홀짝과 이차식의 부호 조건을 결합해 짝수 자연수의 개수를 세는 표준 문항이다.",
    "primaryMethod": "n제곱근 중 실수가 2개인 조건(n은 짝수, a>0)을 이차부등식 -n^2+8n+20>0에 적용한다.",
    "decisiveStep": "실수근이 2개일 조건이 n이 짝수이고 -n^2+8n+20>0임을 파악하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실근의 개수"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "자연수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "인수분해",
        "경우분류"
      ],
      "condition": [
        "자연수",
        "실수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-002",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.3,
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-GRAPH-TRANSFORM"
    ],
    "content": "다음은 지수함수에 대한 설명이다. <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.3점]\n\n\n<보기> ㄱ. $y = 5^{x-3} + 4$의 그래프와 $y = \\log_5(x - 4) + 3$의 그래프는 직선 $y = x$에 대하여 대칭이다. ㄴ. $y = 5^x$의 그래프를 평행이동하면 $y = -5^x + 1$의 그래프와 겹쳐진다. ㄷ. $y = 5^x$의 그래프를 $y$축에 대하여 대칭이동한 후, $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $3$만큼 평행이동하면 $y = 5\\left(\\frac{1}{5}\\right)^x + 3$의 그래프와 겹쳐진다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "각 보기의 참·거짓을 판별하면\n\n\n* ㄱ. $y = 5^{x-3} + 4$에서 $x$와 $y$를 바꾸어 정리하면 $x - 4 = 5^{y-3} \\implies y = \\log_5(x - 4) + 3$이므로 두 그래프는 직선 $y = x$에 대하여 대칭이다. (참)\n* ㄴ. $y = 5^x$은 항상 양수이고, $y = -5^x + 1$은 $x$축에 대한 대칭이동이 필요하므로 평행이동만으로는 겹쳐지지 않는다. (거짓)\n* ㄷ. $y = 5^x$을 $y$축에 대하여 대칭이동하면 $y = 5^{-x}$이고, 이를 $x$축 방향으로 $1$만큼, $y$축 방향으로 $3$만큼 평행이동하면 $y = 5^{-(x-1)} + 3 = 5\\left(\\frac{1}{5}\\right)^x + 3$이다. (참)\n\n\n따라서 옳은 것은 ㄱ, ㄷ이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 대칭, 평행이동, 대칭이동에 의한 지수식 변형을 모두 정확히 확인해야 한다.",
    "primaryMethod": "역함수 변환, 평행이동, y축 대칭이동을 각각 식에 적용해 세 보기의 참·거짓을 판별한다.",
    "decisiveStep": "5^(-(x-1))+3 = 5*(1/5)^x+3임을 확인해 ㄷ이 참임을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동·대칭이동"
    },
    "crossConceptKeys": [
      "CC_INVERSE_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수"
      ],
      "goal": [
        "대칭이동",
        "평행이동"
      ],
      "method": [
        "역함수",
        "평행이동",
        "대칭이동"
      ],
      "condition": []
    },
    "hold": "BINDING_GAP",
    "rpmPrimaryRecordId": "H2-M1-RPM-013",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.4,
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
      "H15-M1-03-CONJUGATE-EXP-EQ"
    ],
    "content": "방정식 $(\\sqrt{5} + 2)^x + 4(\\sqrt{5} - 2)^x = 5$의 두 근을 $\\alpha, \\beta$라 할 때, $\\alpha + \\beta$의 값은? [4.4점]",
    "choices": [
      "$\\log_{\\sqrt{5}+2} 4$",
      "$\\log_{\\sqrt{5}-2} 4$",
      "$4$",
      "$5$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$(\\sqrt{5} + 2)(\\sqrt{5} - 2) = 1$이므로 $t = (\\sqrt{5} + 2)^x$ ($t > 0$)이라 두면 $(\\sqrt{5} - 2)^x = \\frac{1}{t}$이다.\n\n\n주어진 방정식은\n\n\n$$t + \\frac{4}{t} = 5 \\implies t^2 - 5t + 4 = 0 \\implies (t - 1)(t - 4) = 0$$\n\n\n이므로 $t_1 = 1, t_2 = 4$ (모두 양수)이다. 두 근의 곱은 $t_1 t_2 = (\\sqrt{5} + 2)^{\\alpha + \\beta} = 4$이므로\n\n\n$$\\alpha + \\beta = \\log_{\\sqrt{5}+2} 4$$\n\n\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 무리수의 역수 관계를 포착해 치환하고 두 근의 합을 지수-로그 변환으로 구해야 한다.",
    "primaryMethod": "켤레 무리수의 곱이 1임을 이용해 t=(sqrt(5)+2)^x로 치환하고 t_1*t_2=4에서 alpha+beta를 구한다.",
    "decisiveStep": "(sqrt(5)+2)^(alpha+beta) = t_1*t_2 = 4에서 로그 형태로 답을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "근과 계수의 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수방정식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "치환",
        "근과계수의관계"
      ],
      "condition": []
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
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.4,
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
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-REAL-LIFE-MEMORY"
    ],
    "content": "독일의 심리학자 에빙하우스(Ebbinghaus, H. 1850~1909)는 사람의 기억이 시간이 흐르면서 어떻게 감소하는지를 나타내는 망각의 법칙을 연구하였다. 이 법칙에 따르면 학습한 처음 기억 상태를 $P_0$, $t$개월 후 기억 상태를 $P$라고 할 때, $$P = \\frac{P_0}{(t + 1)^c}$$ 인 관계가 성립한다고 한다. 이때 $c$는 학습 종류에 따라 정해지는 상수이다. $c = 0.6$인 어느 학습에서 처음 기억 상태가 $120$일 때, 기억 상태가 $30$ 이하가 되는 것은 최소 몇 개월 후인가? (단, $\\log 2 = 0.30$으로 계산한다.) [4.4점]",
    "choices": [
      "$5$개월",
      "$6$개월",
      "$7$개월",
      "$8$개월",
      "$9$개월"
    ],
    "answer": "⑤",
    "solution": "$P_0 = 120$, $c = 0.6$, $P \\le 30$을 관계식에 대입하면\n\n\n$$\\frac{120}{(t + 1)^{0.6}} \\le 30 \\implies (t + 1)^{0.6} \\ge 4$$\n\n\n이다. 양변에 상용로그를 취하면\n\n\n$$0.6\\log(t + 1) \\ge \\log 4 = 2\\log 2 = 0.60 \\implies \\log(t + 1) \\ge 1 \\implies t + 1 \\ge 10$$\n\n\n이므로 $t \\ge 9$이다. 따라서 최소 $9$개월 후이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 관계식에 수치를 대입하고 상용로그를 취해 일차부등식을 푸는 기본 문항이다.",
    "primaryMethod": "관계식 120/(t+1)^0.6 <= 30을 (t+1)^0.6 >= 4로 정리하고 양변에 상용로그를 취해 t>=9를 구한다.",
    "decisiveStep": "0.6 log(t+1) >= 2 log 2 = 0.60에서 t+1 >= 10을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "실생활 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "부등식"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "대입",
        "상용로그"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-011",
    "problemTypeKey": "PT_LOG_APPLICATION",
    "templateKey": "TPL_LOG_APPLICATION_GROWTH",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "지수와 로그의 활용"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.5,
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
      "H15-M1-05-TAN-QUAD"
    ],
    "content": "$\\frac{\\pi}{2} < \\theta < \\pi$인 $\\theta$에 대하여 $\\tan\\theta - \\frac{15}{\\tan\\theta} = 2$일 때, $\\sin\\theta + \\cos\\theta$의 값은? [4.5점]",
    "choices": [
      "$-\\frac{\\sqrt{10}}{5}$",
      "$-\\frac{\\sqrt{10}}{10}$",
      "$\\frac{\\sqrt{10}}{5}$",
      "$\\frac{2\\sqrt{10}}{5}$",
      "$\\frac{3\\sqrt{10}}{5}$"
    ],
    "answer": "③",
    "solution": "주어진 식의 양변에 $\\tan\\theta$를 곱하여 정리하면\n\n\n$$\\tan^2\\theta - 2\\tan\\theta - 15 = 0 \\implies (\\tan\\theta - 5)(\\tan\\theta + 3) = 0$$\n\n\n이다. $\\frac{\\pi}{2} < \\theta < \\pi$이므로 $\\tan\\theta < 0$이고 따라서 $\\tan\\theta = -3$이다.\n\n\n제$2$사분면에서 $\\sin\\theta > 0$, $\\cos\\theta < 0$이고 직각삼각형의 두 직각변의 비가 $1 : 3$이므로 빗변은 $\\sqrt{1^2 + 3^2} = \\sqrt{10}$이다.\n\n\n$$\\sin\\theta = \\frac{3}{\\sqrt{10}}, \\qquad \\cos\\theta = -\\frac{1}{\\sqrt{10}}$$\n\n\n이므로 $\\sin\\theta + \\cos\\theta = \\frac{2}{\\sqrt{10}} = \\frac{\\sqrt{10}}{5}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근 중 사분면 부호에 맞는 탄젠트 값을 고르고 사인·코사인 부호를 함께 처리해야 한다.",
    "primaryMethod": "tan theta에 대한 이차방정식에서 제2사분면 조건으로 tan theta=-3을 구한 뒤 sin theta, cos theta를 계산한다.",
    "decisiveStep": "제2사분면 부호로 tan theta=-3을 선택하고 sin theta + cos theta = sqrt(10)/5를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 관계",
      "l4": "사분면과 삼각함수 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각함수",
        "구간"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "이차방정식",
        "사분면"
      ],
      "condition": [
        "구간",
        "사분면"
      ]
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
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-EXPONENT_LOG_APPLICATION",
      "H15-M1-02-EXP-LOG-COMB"
    ],
    "content": "네 양수 $a, b, c, k$가 다음 조건을 만족시킬 때, $k$의 값은? [4.7점]\n\n\n(가) $3^a = 5^b = k^c$ (나) $\\log\\frac{1}{c} = \\log(2a + 2b) - \\log(ab)$",
    "choices": [
      "$225$",
      "$180$",
      "$150$",
      "$135$",
      "$100$"
    ],
    "answer": "①",
    "solution": "조건 (나)에서\n\n\n$$\\log\\frac{1}{c} = \\log\\frac{2a + 2b}{ab} \\implies \\frac{1}{c} = \\frac{2a + 2b}{ab} = \\frac{2}{b} + \\frac{2}{a}$$\n\n\n이다. 조건 (가)에서 $3^a = 5^b = k^c = M$ ($M > 0, M \\ne 1$)이라 두면\n\n\n$$3 = M^{\\frac{1}{a}}, \\quad 5 = M^{\\frac{1}{b}}, \\quad k = M^{\\frac{1}{c}}$$\n\n\n이므로\n\n\n$$k = M^{\\frac{1}{c}} = M^{\\frac{2}{a} + \\frac{2}{b}} = \\left(M^{\\frac{1}{a}}\\right)^2 \\left(M^{\\frac{1}{b}}\\right)^2 = 3^2 \\cdot 5^2 = 225$$\n\n\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 방정식을 분수 합 관계로 변환한 뒤 지수 등식의 밑을 계산하는 복합 문항이다.",
    "primaryMethod": "조건 (나)를 1/c = 2/a + 2/b로 정리하고 3^a=5^b=k^c=M을 대입해 k=3^2*5^2=225를 구한다.",
    "decisiveStep": "로그 등식을 역수 합 1/c = 2/a + 2/b로 바꾸어 지수법칙에 연결하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "지수와 로그의 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수",
        "로그"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "지수법칙",
        "로그"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-010",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_EXPONENT_RECIPROCAL_CANCEL",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-NAT-ROOT-COUNT"
    ],
    "content": "$\\log_3(-x^2 + 2ax - 2)$의 값이 자연수가 되도록 하는 실수 $x$의 개수가 $4$일 때, 모든 자연수 $a$의 값의 합은? [4.8점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$g(x) = -x^2 + 2ax - 2 = -(x - a)^2 + a^2 - 2$라 두면 $\\log_3 g(x) = n$ ($n$은 자연수)은 $g(x) = 3^n$과 같다.\n\n\n위로 볼록한 이차함수 $g(x)$의 최댓값은 $a^2 - 2$이므로 직선 $y = 3^n$ ($n = 1, 2, 3, \\dots$)과 만나는 점의 개수가 전체 $4$개가 되려면 $y = 3$과 $y = 9$에서 각각 $2$개씩 만나고 $y = 27$과는 만나지 않아야 한다.\n\n\n$$9 < a^2 - 2 < 27 \\implies 11 < a^2 < 29$$\n\n\n이를 만족시키는 자연수 $a$는 $4, 5$이므로 합은 $4 + 5 = 9$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근이 4개라는 조건에서 등호 경계(9 또는 27이면 3개 또는 5개)를 제외해 엄격 부등식을 세워야 한다.",
    "primaryMethod": "이차식 진수의 최댓값 a^2-2가 3^2과 3^3 사이에 있어야 실근이 정확히 4개 생김을 이용한다.",
    "decisiveStep": "실근 개수가 4개이기 위한 부등식 9 < a^2-2 < 27을 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "방정식의 실근 개수"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "로그함수",
        "이차함수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "완전제곱식",
        "교점"
      ],
      "condition": [
        "자연수",
        "실수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-SCALED-AREA"
    ],
    "content": "$0 \\le x \\le 8$에서 정의된 함수 $f(x)$가 다음 조건을 만족시킨다. [4.8점]\n\n\n(가) $f(x) = \\begin{cases} 4^x - 1 & (0 \\le x \\le 1) \\\\ 4 - 4^{x-1} & (1 < x \\le 2) \\end{cases}$ (나) $n = 1, 2, 3$일 때, $4^n f(x) = f(x - 2n)$ ($2n < x \\le 2n + 2$)\n\n\n함수 $y = f(x)$의 그래프와 $x$축으로 둘러싸인 부분의 넓이를 $S$라 할 때, $64S$의 값은?",
    "choices": [
      "$251$",
      "$252$",
      "$253$",
      "$254$",
      "$255$"
    ],
    "answer": "⑤",
    "solution": "$0 \\le x \\le 1$에서 $f(x) = 4^x - 1$이고, $1 < x \\le 2$에서 $u = x - 1$ ($0 < u \\le 1$)로 두면 $f(1 + u) = 4 - 4^u$이다.\n\n\n모든 $u \\in [0, 1]$에 대하여\n\n\n$$f(u) + f(1 + u) = (4^u - 1) + (4 - 4^u) = 3$$\n\n\n이므로 $0 \\le x \\le 2$에서 $y = f(x)$와 $x$축으로 둘러싸인 부분의 넓이는 가로가 $1$, 세로가 $3$인 직사각형의 넓이 $3$과 같다.\n\n\n조건 (나)에 의하여 $[2n, 2n + 2]$ 구간에서의 넓이는 $[0, 2]$ 구간 넓이의 $\\frac{1}{4^n}$배이므로\n\n\n$$S = 3\\left(1 + \\frac{1}{4} + \\frac{1}{16} + \\frac{1}{64}\\right) = 3 \\cdot \\frac{64 + 16 + 4 + 1}{64} = \\frac{255}{64}$$\n\n\n이다. 따라서 $64S = 255$이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수 조각의 합이 상수 3임을 이용해 넓이를 구하고 구간별 축소 배율 1/4^n을 적용해야 한다.",
    "primaryMethod": "f(u)+f(1+u)=3 대칭성으로 첫 구간 넓이 3을 구하고 축소 비율 1/4^n을 4개 구간에 대해 합산한다.",
    "decisiveStep": "f(u)+f(1+u)=3을 이용해 적분 없이 [0, 2] 넓이 3을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "대칭성과 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PIECEWISE_DOMAIN_PARTITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "넓이"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "대칭성",
        "넓이"
      ],
      "condition": [
        "구간"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_FUNCTION_GRAPH_GEOMETRY_DERIVATION",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4.9,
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
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-DIST-ABS-INEQ"
    ],
    "content": "자연수 $n$에 대하여 직선 $y = 2$가 곡선 $y = 3^x - 1$, 직선 $y = -(1 + \\log_3 n)x + 8$과 만나는 점을 각각 $\\mathrm{P, Q}$라 하자. 두 점 $\\mathrm{P, Q}$ 사이의 거리를 $f(n)$이라 할 때, $|f(n) - 1| \\ge \\frac{2}{3}$을 만족시키는 $100$ 이하의 자연수 $n$의 개수는? [4.9점]",
    "choices": [
      "$55$",
      "$56$",
      "$57$",
      "$58$",
      "$59$"
    ],
    "answer": "③",
    "solution": "두 점 $\\mathrm{P, Q}$의 좌표를 구하면\n\n\n* $\\mathrm{P}$: $3^x - 1 = 2 \\implies x = 1$이므로 $\\mathrm{P}(1, 2)$\n* $\\mathrm{Q}$: $-(1 + \\log_3 n)x + 8 = 2 \\implies x = \\frac{6}{1 + \\log_3 n}$이므로 $\\mathrm{Q}\\left(\\frac{6}{1 + \\log_3 n}, 2\\right)$\n\n\n$u = \\frac{6}{1 + \\log_3 n}$ ($0 < u \\le 6$)이라 두면 $f(n) = |u - 1|$이다.\n\n\n부등식 $|f(n) - 1| \\ge \\frac{2}{3}$은 $f(n) \\ge \\frac{5}{3}$ 또는 $f(n) \\le \\frac{1}{3}$과 같다.\n\n\n1. $|u - 1| \\ge \\frac{5}{3}$ ($u > 0$): $u \\ge \\frac{8}{3} \\implies 1 + \\log_3 n \\le \\frac{9}{4} \\implies \\log_3 n \\le \\frac{5}{4} \\implies n \\le 3^{\\frac{5}{4}}$이다. $3^4=81<3^5=243<4^4=256$이므로 $3<3^{5/4}<4$이다. 따라서 $n = 1, 2, 3$의 $3$개이다.\n2. $|u - 1| \\le \\frac{1}{3}$: $\\frac{2}{3} \\le u \\le \\frac{4}{3} \\implies \\frac{9}{2} \\le 1 + \\log_3 n \\le 9 \\implies \\frac{7}{2} \\le \\log_3 n \\le 8$이다. $3^{\\frac{7}{2}} = 27\\sqrt{3}$이고 $46^2 = 2116 < 2187 = 27^2 \\cdot 3 < 2209 = 47^2$이므로 $46 < 27\\sqrt{3} < 47$이다. $n \\le 100$에서 $n = 47, 48, \\dots, 100$의 $54$개이다.\n\n\n따라서 구하는 자연수 $n$의 개수는 $3 + 54 = 57$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 절댓값 부등식을 두 범위로 나눈 뒤 3^(5/4)과 3^(7/2)의 정수 경계를 거듭제곱 비교로 판정해야 하는 최고난도 문항이다.",
    "primaryMethod": "P(1,2), Q(6/(1+log_3 n), 2)에서 거리 f(n)=|u-1|을 구하고 이중 절댓값 부등식 |f(n)-1|>=2/3의 자연수 해를 센다.",
    "decisiveStep": "3^(5/4)<4와 46 < 27*sqrt(3) < 47을 제곱 비교로 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "절댓값 부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_RANGE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "지수함수",
        "로그",
        "거리"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "부등식",
        "대소비교"
      ],
      "condition": [
        "자연수",
        "구간"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-026",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4.8,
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
      "H15-M1-05-RAY-SYM-TRIG"
    ],
    "content": "좌표평면에서 제$1$사분면에 점 $\\mathrm{P}$가 있다. 점 $\\mathrm{P}$를 $x$축에 대하여 대칭이동한 점을 $\\mathrm{Q}$라 하고, 점 $\\mathrm{Q}$를 $y$축에 대하여 대칭이동한 점을 $\\mathrm{R}$이라 할 때, 동경 $\\mathrm{OP, OQ, OR}$이 나타내는 각의 크기를 각각 $\\alpha, \\beta, \\gamma$라 하자. $\\sin\\alpha = \\frac{5}{13}$일 때, $\\cos\\beta \\times \\tan\\gamma$의 값은? (단, $\\mathrm{O}$는 원점이고, 시초선은 $x$축의 양의 방향이다.) [4.8점]",
    "choices": [
      "$\\frac{13}{12}$",
      "$\\frac{12}{13}$",
      "$\\frac{8}{13}$",
      "$\\frac{5}{12}$",
      "$\\frac{5}{13}$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{Q}$는 점 $\\mathrm{P}$를 $x$축에 대하여 대칭이동한 점이므로 $\\cos\\beta = \\cos\\alpha$이다.\n\n\n점 $\\mathrm{R}$은 점 $\\mathrm{P}$를 원점에 대하여 대칭이동한 점이므로 $\\tan\\gamma = \\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$이다.\n\n\n따라서\n\n\n$$\\cos\\beta \\times \\tan\\gamma = \\cos\\alpha \\times \\frac{\\sin\\alpha}{\\cos\\alpha} = \\sin\\alpha = \\frac{5}{13}$$\n\n\n이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점의 대칭이동이 동경의 코사인·탄젠트에 미치는 부호 변화만 파악하면 바로 약분되는 문항이다.",
    "primaryMethod": "x축 대칭과 원점 대칭에 따른 cos beta = cos alpha, tan gamma = tan alpha 관계를 이용해 sin alpha로 정리한다.",
    "decisiveStep": "cos beta * tan gamma = cos alpha * (sin alpha / cos alpha) = sin alpha임을 파악하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "대칭이동과 삼각함수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "점",
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "대칭이동",
        "삼각함수의상호관계"
      ],
      "condition": [
        "사분면"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION",
    "templateKey": "TPL_TRIGONOMETRIC_SYMMETRIC_EXPRESSION_EVALUATION",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-SECTOR-MAX"
    ],
    "content": "<서술형 1> 둘레의 길이가 $28$인 부채꼴의 넓이가 최대일 때, 이 부채꼴의 반지름의 길이가 $r$, 라디안으로 나타낸 중심각의 크기가 $\\theta$라 하자. 이때 $r + \\theta$의 값을 구하고, 그 풀이 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$9$",
    "solution": "부채꼴의 호의 길이를 $l$이라 하면 둘레의 길이가 $28$이므로 $2r + l = 28 \\implies l = 28 - 2r$이다.\n\n\n넓이 $S$는\n\n\n$$S = \\frac{1}{2}rl = \\frac{1}{2}r(28 - 2r) = r(14 - r) = -(r - 7)^2 + 49$$\n\n\n이므로 $r = 7$일 때 넓이가 최대이다. 이때 $l = 28 - 14 = 14$이므로 중심각의 크기는 $\\theta = \\frac{l}{r} = \\frac{14}{7} = 2$이다.\n\n\n따라서 $r + \\theta = 7 + 2 = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴의 둘레와 넓이 공식으로 이차함수의 최댓값을 구하고 호도법 중심각을 계산하는 기본 서술형이다.",
    "primaryMethod": "둘레 2r+l=28을 넓이 S=1/2 rl에 대입해 이차함수 -(r-7)^2+49의 최댓값 조건 r=7, theta=2를 구한다.",
    "decisiveStep": "r=7일 때 l=14, theta=2를 구해 r+theta=9를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법",
      "l4": "부채꼴의 호와 넓이"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "길이"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "완전제곱식",
        "넓이"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
    "templateKey": "TPL_RADIAN_SECTOR_GEOMETRY_COMPOSITE",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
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
      "H15-M1-03-HALF-LIFE"
    ],
    "content": "<서술형 2> 약물의 혈중 농도는 약물을 복용한 후 줄어들기 시작하는데 그 변화는 지수함수를 따른다고 한다. 어느 약물의 혈중 농도가 $5$시간마다 $\\frac{1}{2}$의 비율로 줄어든다고 할 때, 이 약물의 혈중 농도가 복용 직후의 $20\\%$가 되는 것은 약물을 복용하고 몇 시간 몇 분 후인지 구하고, 그 풀이 과정을 서술하시오. (단, $\\log 2 = 0.3$으로 계산한다.) [7점]",
    "choices": [],
    "answer": "$11$시간 $40$분",
    "solution": "현재 약물의 혈중 농도를 $A$라 하면 $t$시간 후의 혈중 농도는 $A\\left(\\frac{1}{2}\\right)^{\\frac{t}{5}}$이다.\n\n\n혈중 농도가 현재의 $20\\%$가 되는 시각을 $t$시간 후라 하면\n\n\n$$A\\left(\\frac{1}{2}\\right)^{\\frac{t}{5}} = 0.2A \\implies \\left(\\frac{1}{2}\\right)^{\\frac{t}{5}} = \\frac{1}{5}$$\n\n\n이다. 양변에 상용로그를 취하면\n\n\n$$-\\frac{t}{5}\\log 2 = -\\log 5 = -(1 - \\log 2)$$\n\n\n이므로 $\\log 2 = 0.3$을 대입하면\n\n\n$$\\frac{t}{5} \\times 0.3 = 0.7 \\implies t = \\frac{35}{3} = 11 + \\frac{2}{3}$$\n\n\n이다. 따라서 $11$시간 $40$분 후이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반감기 지수식을 세우고 상용로그 변환 후 분수 시간을 시간과 분으로 바꾸어야 하는 서술형이다.",
    "primaryMethod": "반감기 지수식 (1/2)^(t/5)=1/5의 양변에 상용로그를 취하고 log 5 = 1-log 2 = 0.7을 대입해 시간을 구한다.",
    "decisiveStep": "t = 35/3시간을 11시간 40분으로 환산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "실생활 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "상용로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "상용로그",
        "대입"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-015",
    "problemTypeKey": "PT_EXPONENTIAL_DECAY",
    "templateKey": "TPL_EXPONENTIAL_DECAY_HALF_LIFE",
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
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-TWO-LOG-SEG"
    ],
    "content": "<서술형 3> $1$보다 큰 실수 $a$에 대하여 두 곡선 $y = \\log_a x$, $y = \\log_{a+14} x$가 직선 $y = 4$와 만나는 점을 각각 $\\mathrm{A, B}$라 하자. 점 $\\mathrm{A}$를 지나고 $y$축에 평행한 직선이 곡선 $y = \\log_{a+14} x$와 만나는 점을 $\\mathrm{C}$, 점 $\\mathrm{B}$를 지나고 $y$축에 평행한 직선이 곡선 $y = \\log_a x$와 만나는 점을 $\\mathrm{D}$라 할 때, 다음 물음에 답하시오.\n\n\n(1) 다음 제시된 사항을 모두 반영하여, 문제의 조건을 그래프로 나타내시오. [3점]\n\n\n* 각 그래프의 끝에 그래프가 나타내는 함수식을 적기 ($y = \\log_a x$, $y = \\log_{a+14} x$, $y = 4$)\n* 그래프에 $x$절편 나타내기\n* 그래프에 점 $\\mathrm{A, B, C, D}$ 나타내기\n\n\n(2) $\\overline{\\mathrm{AC}} = 3$일 때, $\\overline{\\mathrm{BD}}$의 길이를 구하고, 그 풀이 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "(1) 해설 참조; (2) $12$",
    "solution": "(1) 좌표평면 위에 두 곡선 $y = \\log_a x$, $y = \\log_{a+14} x$를 모두 $(1, 0)$을 지나도록 그리고($x > 1$에서 $y = \\log_a x$가 위쪽), 수평선 $y = 4$와의 교점 $\\mathrm{A}(a^4, 4)$, $\\mathrm{B}((a+14)^4, 4)$ 및 수직선 $x = a^4$, $x = (a+14)^4$ 위의 점 $\\mathrm{C, D}$와 각 식의 이름을 표시한다.\n\n\n(2) $\\mathrm{A}(a^4, 4)$, $\\mathrm{B}((a+14)^4, 4)$이고 $\\mathrm{C}(a^4, \\log_{a+14} a^4)$, $\\mathrm{D}((a+14)^4, \\log_a (a+14)^4)$이다.\n\n\n$\\overline{\\mathrm{AC}} = 4 - \\log_{a+14} a^4 = 3$이므로 $\\log_{a+14} a^4 = 1$, 즉 $a^4 = a + 14$이다.\n\n\n$a > 1$에서 $a^4 - a$는 증가함수이고 $2^4 - 2 = 14$이므로 $a = 2$이다.\n\n\n따라서\n\n\n$$\\overline{\\mathrm{BD}} = \\log_2 (16^4) - 4 = 16 - 4 = 12$$\n\n\n이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "TWO_LOG_CURVES_INTERSECTION_GRAPH",
      "spec": "좌표평면 위에 두 로그함수 y=log_a(x)와 y=log_{a+14}(x)의 그래프 및 교점·보조선(x축, y축, 원점 O)을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그함수 위의 점 좌표를 대입해 선분 길이 조건을 연립하는 수식 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 로그곡선의 상대적 위치 작도와 사차방정식 a^4-a=14의 해 판정, 세로 길이 계산을 결합한 상 난도 서술형이다.",
    "primaryMethod": "선분 AC 길이 4 - log_{a+14}(a^4) = 3에서 a^4=a+14를 만족하는 a=2를 구하고 BD의 길이를 계산한다.",
    "decisiveStep": "a^4 = a + 14에서 유일한 해 a=2를 구해 log_2(16^4)-4 = 12를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "좌표와 선분의 길이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "점"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "대입",
        "그래프"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  }
];
