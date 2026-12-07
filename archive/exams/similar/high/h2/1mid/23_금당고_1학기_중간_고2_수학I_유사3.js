window.examTitle = "23_금당고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "23_금당고_1학기_중간_고2_수학I_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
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
      "H15-M1-01-NEG-EXP"
    ],
    "content": "$\\left(\\frac{1}{4}\\right)^{-2}$의 값은?",
    "choices": [
      "$8$",
      "$16$",
      "$24$",
      "$32$",
      "$64$"
    ],
    "answer": "②",
    "solution": "음의 정수 지수는 밑의 역수의 양의 정수 지수와 같으므로\n\n\n$$\\left(\\frac{1}{4}\\right)^{-2} = \\left(4^{-1}\\right)^{-2} = 4^2 = 16$$\n\n\n이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "음의 지수 정의만 적용하면 즉시 계산되는 기초 문항이다.",
    "primaryMethod": "음의 지수 정의 (1/4)^(-2)=4^2을 적용해 거듭제곱의 값을 계산한다.",
    "decisiveStep": "밑 1/4을 4^(-1)로 고쳐 지수법칙을 적용하는 단계",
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
        "거듭제곱"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "지수법칙"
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
    "points": 4,
    "questionType": "객관식",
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
      "H15-M1-02-LOG-CALC"
    ],
    "content": "$\\log_8 4 - \\log_{\\frac{1}{4}} 8$의 값은?",
    "choices": [
      "$\\frac{13}{6}$",
      "$\\frac{11}{6}$",
      "$\\frac{7}{6}$",
      "$\\frac{5}{6}$",
      "$-\\frac{5}{6}$"
    ],
    "answer": "①",
    "solution": "각 로그의 밑과 진수를 $2$의 거듭제곱으로 나타내어 계산한다.\n\n\n$$\\begin{aligned} \\log_8 4 &= \\log_{2^3} 2^2 = \\frac{2}{3} \\\\ \\log_{\\frac{1}{4}} 8 &= \\log_{2^{-2}} 2^3 = -\\frac{3}{2} \\end{aligned}$$\n\n\n따라서 구하는 값은\n\n\n$$\\log_8 4 - \\log_{\\frac{1}{4}} 8 = \\frac{2}{3} - \\left(-\\frac{3}{2}\\right) = \\frac{4 + 9}{6} = \\frac{13}{6}$$\n\n\n이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "로그의 기본 성질만으로 두 항의 값을 구해 빼는 기초 문항이다.",
    "primaryMethod": "두 로그의 밑과 진수를 모두 2의 거듭제곱으로 바꾸어 각각의 값을 구한 뒤 차를 계산한다.",
    "decisiveStep": "log_(1/4) 8 = -3/2의 부호를 정확히 처리해 2/3 - (-3/2)를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그",
        "밑변환"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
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
      "H15-M1-05-TRIG-ANGLE"
    ],
    "content": "$\\cos\\frac{19}{6}\\pi$의 값은?",
    "choices": [
      "$\\frac{\\sqrt{3}}{2}$",
      "$\\frac{1}{2}$",
      "$-\\frac{1}{2}$",
      "$-\\frac{\\sqrt{2}}{2}$",
      "$-\\frac{\\sqrt{3}}{2}$"
    ],
    "answer": "⑤",
    "solution": "코사인함수의 주기 $2\\pi$와 각 변환 성질을 이용하면\n\n\n$$\\cos\\frac{19}{6}\\pi = \\cos\\left(2\\pi + \\frac{7}{6}\\pi\\right) = \\cos\\frac{7}{6}\\pi = \\cos\\left(\\pi + \\frac{\\pi}{6}\\right) = -\\cos\\frac{\\pi}{6} = -\\frac{\\sqrt{3}}{2}$$\n\n\n이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "일반각에 대한 단일 삼각함숫값을 각 변환 공식으로 구하는 기초 문항이다.",
    "primaryMethod": "주기 2pi를 이용해 19pi/6을 7pi/6으로 줄인 뒤 cos(pi + pi/6) = -cos(pi/6)을 계산한다.",
    "decisiveStep": "7pi/6이 제3사분면 각이므로 코사인의 부호가 음수임을 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의성질",
        "주기"
      ],
      "condition": []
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-EXTREMUM"
    ],
    "content": "정의역이 ${x \\mid 0 \\le x \\le 3}$일 때, 함수 $y=\\log_{\\frac{1}{2}}(2x+2)+3$의 최댓값과 최솟값의 합은?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "밑이 $\\frac{1}{2}$ ($0 < \\frac{1}{2} < 1$)이고 진수 $2x+2$가 $x$의 증가에 따라 증가하므로 함수 $y = \\log_{\\frac{1}{2}}(2x+2)+3$은 닫힌구간 $[0, 3]$에서 감소한다.\n\n\n따라서 최댓값은 $x = 0$일 때, 최솟값은 $x = 3$일 때 가진다.\n\n\n$$\\begin{aligned} (\\text{최댓값}) &= \\log_{\\frac{1}{2}}(0 + 2) + 3 = \\log_{\\frac{1}{2}} 2 + 3 = -1 + 3 = 2 \\\\ (\\text{최솟값}) &= \\log_{\\frac{1}{2}}(6 + 2) + 3 = \\log_{\\frac{1}{2}} 8 + 3 = -3 + 3 = 0 \\end{aligned}$$\n\n\n그러므로 최댓값과 최솟값의 합은 $2 + 0 = 2$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "로그함수의 단조성만 판별해 구간의 양 끝값을 대입하는 기본 문항이다.",
    "primaryMethod": "밑이 1/2인 로그함수의 감소성을 이용해 구간의 양 끝점 x=0, x=3에서 최댓값과 최솟값을 각각 구해 더한다.",
    "decisiveStep": "0<밑<1이므로 x=0에서 최대, x=3에서 최소임을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 최대·최소",
      "l4": "단조성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "정의역"
      ],
      "goal": [
        "합",
        "최댓값",
        "최솟값"
      ],
      "method": [
        "로그함수"
      ],
      "condition": [
        "닫힌구간"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-027",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_PARAMETER_MODEL",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
      "H15-M1-04",
      "H15-M1-04-LOG-INEQ"
    ],
    "content": "부등식 $(\\log_2 x)^2 - \\log_2 x^5 + 6 \\le 0$을 만족시키는 자연수 $x$의 개수는?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "진수 조건에 의하여 $x > 0$이다. $\\log_2 x^5 = 5\\log_2 x$이므로 $t = \\log_2 x$라 하면 주어진 부등식은\n\n\n$$t^2 - 5t + 6 \\le 0 \\implies (t - 2)(t - 3) \\le 0$$\n\n\n이므로 $2 \\le t \\le 3$, 즉 $2 \\le \\log_2 x \\le 3$이다.\n\n\n밑이 $2 > 1$이므로 $4 \\le x \\le 8$이다. 이 범위를 만족시키는 자연수 $x$는 $4, 5, 6, 7, 8$로 총 $5$개이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "로그식의 거듭제곱을 내리고 t로 치환해 이차부등식을 푸는 표준 문항이다.",
    "primaryMethod": "t=log_2 x로 치환해 이차부등식 t^2-5t+6<=0을 푼 뒤 x의 범위에서 자연수 개수를 센다.",
    "decisiveStep": "2<=log_2 x<=3에서 4<=x<=8을 얻고 자연수 개수를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "치환형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "치환",
        "이차부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-026",
    "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
    "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.4,
    "questionType": "객관식",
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
      "H15-M1-03-EXP-TRANS"
    ],
    "content": "함수 $y=2^{2x}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 함수 $y=64 \\times 2^{2x} + 1$의 그래프와 겹쳐졌다. 상수 $m, n$에 대하여 $m+n$의 값은?",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "④",
    "solution": "함수 $y = 2^{2x}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 함수의 식은\n\n\n$$y = 2^{2(x-m)} + n = 2^{-2m} \\cdot 2^{2x} + n$$\n\n\n이다. 이 식이 $y = 64 \\times 2^{2x} + 1$과 같아야 하므로\n\n\n$$2^{-2m} = 64 = 2^6 \\implies -2m = 6 \\implies m = -3, \\qquad n = 1$$\n\n\n따라서 $m + n = -3 + 1 = -2$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "평행이동 식을 세워 지수법칙으로 계수를 비교하는 표준 문항이다.",
    "primaryMethod": "y=2^{2x}을 평행이동한 식 y=2^{-2m}·2^{2x}+n과 주어진 식의 계수를 비교해 m, n을 구한다.",
    "decisiveStep": "64=2^6을 이용해 2^{-2m}=2^6에서 m=-3을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행·대칭이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "평행이동",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-014",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 그래프"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG-GRAPH"
    ],
    "content": "두 함수 $y=3^x$, $y=\\log_3 x$의 그래프와 네 양수 $a, b, c, d$에 대하여, 점 $(a, 0)$은 곡선 $y=\\log_3 x$ 위의 점이고, 점 $(a, c)$는 곡선 $y=3^x$ 위의 점이며, 점 $(b, c)$는 곡선 $y=\\log_3 x$ 위의 점이고, 점 $(b, d)$는 곡선 $y=3^x$ 위의 점이다. 이때 $abcd$의 값은?",
    "choices": [
      "$3^{28}$",
      "$3^{29}$",
      "$3^{30}$",
      "$3^{31}$",
      "$3^{32}$"
    ],
    "answer": "④",
    "solution": "주어진 점들이 각 그래프 위에 있음을 차례로 대입하여 $a, c, b, d$를 구한다.\n\n\n$$\\begin{aligned} \\log_3 a = 0 &\\implies a = 3^0 = 1 \\\\ c = 3^a &\\implies c = 3^1 = 3 \\\\ \\log_3 b = c &\\implies b = 3^3 = 27 \\\\ d = 3^b &\\implies d = 3^{27} \\end{aligned}$$\n\n\n따라서 구하는 값은\n\n\n$$abcd = 1 \\times 3 \\times 27 \\times 3^{27} = 3^0 \\cdot 3^1 \\cdot 3^3 \\cdot 3^{27} = 3^{31}$$\n\n\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수와 로그함수 위의 네 점 좌표를 순차 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=3^x",
        "곡선 y=log_3(x)",
        "점 (a,0), (a,c), (b,c), (b,d) 수직·수평 점선 연결"
      ],
      "reason": "두 곡선 위의 점들을 수직·수평선으로 따라가며 좌표를 구하는 과정을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수와 로그함수의 함숫값을 네 단계로 연쇄 추적하여 곱을 구하는 표준 문항이다.",
    "primaryMethod": "지수함수 y=3^x와 로그함수 y=log_3 x 위의 점 좌표를 연쇄적으로 대입해 a, c, b, d를 구한 뒤 곱한다.",
    "decisiveStep": "a=1로부터 c=3, b=27, d=3^27을 차례로 구해 지수법칙으로 곱하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "역함수·대칭"
    },
    "crossConceptKeys": [
      "CC_EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "점"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "지수법칙",
        "로그"
      ],
      "condition": [
        "양수"
      ]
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.4,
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
      "H15-M1-05-TRIG-DEF"
    ],
    "content": "좌표평면에서 시초선을 원점에서 $x$축의 양의 방향으로 잡을 때, 각 $\\theta$를 나타내는 동경과 원점을 중심으로 하고 반지름의 길이가 $5$인 원이 만나는 점의 좌표가 $(a, b)$이다. $\\cos\\theta \\times \\tan\\theta = -\\frac{4}{5}$일 때, $|ab|$의 값은?",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$20$"
    ],
    "answer": "③",
    "solution": "점 $(a, b)$는 반지름의 길이가 $5$인 원 $x^2 + y^2 = 25$ 위의 점이므로 $a^2 + b^2 = 25$이다.\n\n\n한편 $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$이므로\n\n\n$$\\cos\\theta \\times \\tan\\theta = \\sin\\theta = -\\frac{4}{5}$$\n\n\n이다. 삼각함수의 정의에 의하여 $\\sin\\theta = \\frac{b}{5}$이므로\n\n\n$$\\frac{b}{5} = -\\frac{4}{5} \\implies b = -4$$\n\n\n이다. 이를 $a^2 + b^2 = 25$에 대입하면 $a^2 + 16 = 25 \\implies a^2 = 9$이므로 $|a| = 3$이다.\n\n\n따라서 $|ab| = |a| \\cdot |b| = 3 \\times 4 = 12$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "반지름 5인 원 위의 점 좌표와 삼각함수 값 관계를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "원 x^2+y^2=25 (반지름 5)",
        "제3·4사분면 동경 끝점 (a,b)",
        "y좌표 b=-4 표기"
      ],
      "reason": "반지름 5인 원 위에서 sinθ=-4/5를 만족하는 점 (a, b)의 위치를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 상호관계와 원 위 점의 정의를 결합한 표준 문항이다.",
    "primaryMethod": "cos(theta)*tan(theta)=sin(theta)=b/5임을 이용해 b=-4를 구하고 원의 방정식에서 |a|=3을 찾는다.",
    "decisiveStep": "삼각함수의 정의 sin(theta)=b/5와 a^2+b^2=25를 연립하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "동경과 좌표"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "일반각",
        "점"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의상호관계",
        "삼각함수"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-032",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
    "questionType": "객관식",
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
    "content": "$\\log_{a-1}(-a^2+8a-7)$이 정의되기 위한 모든 정수 $a$의 값의 합은?",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "①",
    "solution": "로그가 정의되기 위한 밑 조건과 진수 조건을 모두 구한다.\n\n\n1. 밑 조건: $a - 1 > 0$이고 $a - 1 \\ne 1$이므로 $a > 1$이고 $a \\ne 2$이다.\n2. 진수 조건: $-a^2 + 8a - 7 > 0$이므로\n\n\n$$a^2 - 8a + 7 < 0 \\implies (a - 1)(a - 7) < 0 \\implies 1 < a < 7$$\n\n\n두 조건을 모두 만족시키는 정수 $a$는 $3, 4, 5, 6$이므로 그 합은\n\n\n$$3 + 4 + 5 + 6 = 18$$\n\n\n이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "로그의 밑 조건과 이차부등식 형태의 진수 조건을 동시에 확인하는 표준 문항이다.",
    "primaryMethod": "밑 조건(a-1>0, a-1!=1)과 진수 조건(-a^2+8a-7>0)을 연립해 정수 a를 구한다.",
    "decisiveStep": "진수 조건 1<a<7에서 밑 조건 a!=2를 제외하여 정수 3,4,5,6을 추리는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑·진수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "진수조건",
        "이차부등식"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.4,
    "questionType": "객관식",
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
      "H15-M1-02-LOG-BASE-CHANGE"
    ],
    "content": "$a, b$는 $1$보다 큰 양수이고, $x = \\log_a 5$, $y = \\log_b 5$라 하자. $x+y=3$, $(\\log_5 a)^2 + (\\log_5 b)^2 = 7$일 때, $x^3+y^3$의 값은?",
    "choices": [
      "$15$",
      "$18$",
      "$21$",
      "$24$",
      "$27$"
    ],
    "answer": "②",
    "solution": "$a > 1$, $b > 1$이므로 $x > 0$, $y > 0$이고 밑 변환 공식에 의하여 $\\log_5 a = \\frac{1}{x}$, $\\log_5 b = \\frac{1}{y}$이다.\n\n\n주어진 조건 $(\\log_5 a)^2 + (\\log_5 b)^2 = 7$은\n\n\n$$\\frac{1}{x^2} + \\frac{1}{y^2} = \\frac{x^2 + y^2}{(xy)^2} = \\frac{(x+y)^2 - 2xy}{(xy)^2} = 7$$\n\n\n이다. $xy = p$ ($p > 0$)라 두고 $x + y = 3$을 대입하면\n\n\n$$\\frac{9 - 2p}{p^2} = 7 \\implies 7p^2 + 2p - 9 = 0 \\implies (7p + 9)(p - 1) = 0$$\n\n\n이므로 $p = xy = 1$이다. 따라서 구하는 값은\n\n\n$$x^3 + y^3 = (x+y)^3 - 3xy(x+y) = 3^3 - 3(1)(3) = 27 - 9 = 18$$\n\n\n이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "로그의 역수 관계와 대칭식 곱셈 공식 변형을 결합해 2단계 추론이 필요한 문항이다.",
    "primaryMethod": "밑 변환 공식으로 log_5 a = 1/x, log_5 b = 1/y로 치환해 xy=1을 구한 뒤 곱셈 공식 변형으로 x^3+y^3을 계산한다.",
    "decisiveStep": "1/x^2+1/y^2=7에 x+y=3을 대입해 xy=1을 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑변환 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "밑변환",
        "곱셈공식",
        "이차방정식"
      ],
      "condition": [
        "양수",
        "범위"
      ]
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.4,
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
    "category": "상용로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-WORD"
    ],
    "content": "충전된 전하량이 $Q_0$인 축전기에 전구를 연결한 지 $t$초 후에 남아 있는 전하량을 $Q_t$라 하면 $$\\log Q_t - \\log Q_0 = kt \\quad (\\text{단, } k\\text{는 상수})$$ 가 성립한다. 충전된 전하량이 $Q_0$인 축전기에 전구를 연결한 지 $2$초 후에 남아 있는 전하량은 $\\frac{1}{4}Q_0$이고, $6$초 후에 남아 있는 전하량은 $Q_p$이다. $8$초 후에 남아 있는 전하량이 $a \\times Q_p$일 때, 상수 $a$의 값은? (단, 전하량의 단위는 쿨롱($\\mathrm{C}$)이다.)",
    "choices": [
      "$\\frac{1}{16}$",
      "$\\frac{1}{8}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{3}{4}$"
    ],
    "answer": "③",
    "solution": "주어진 식은 $\\log \\frac{Q_t}{Q_0} = kt$이다. $t = 2$일 때 $Q_2 = \\frac{1}{4}Q_0$이므로\n\n\n$$2k = \\log \\frac{1}{4} \\implies k = \\log \\frac{1}{2}$$\n\n\n이다. 따라서 $t = 6$일 때와 $t = 8$일 때의 전하량은 각각\n\n\n$$\\begin{aligned} \\log \\frac{Q_6}{Q_0} &= 6k = 6\\log\\frac{1}{2} = \\log\\left(\\frac{1}{2}\\right)^6 \\implies Q_p = Q_6 = \\frac{1}{64}Q_0 \\\\ \\log \\frac{Q_8}{Q_0} &= 8k = 8\\log\\frac{1}{2} = \\log\\left(\\frac{1}{2}\\right)^8 \\implies Q_8 = \\frac{1}{256}Q_0 \\end{aligned}$$\n\n\n이므로 $Q_8 = \\frac{1}{4}Q_6 = \\frac{1}{4}Q_p$이다. 따라서 상수 $a$의 값은 $\\frac{1}{4}$이고, 정답은 ③이다.",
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
    "difficultyReason": "로그 관계식에 시각 t=2, 6, 8을 대입해 상수의 배수 관계를 구하는 실생활 문항이다.",
    "primaryMethod": "t=2 조건으로 k=log(1/2)을 구한 뒤 t=6과 t=8일 때의 전하량의 비 Q_8/Q_6을 계산한다.",
    "decisiveStep": "log(Q_8/Q_6) = 8k - 6k = 2k = log(1/4)에서 비율 a=1/4을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "상용로그",
      "l3": "상용로그의 활용",
      "l4": "실생활 문장제"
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
        "매개변수"
      ],
      "method": [
        "로그",
        "상용로그"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_APPLICATION",
    "templateKey": "TPL_LOG_APPLICATION_LOG_MODEL",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "지수와 로그의 활용"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.6,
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
      "H15-M1-03-EXP-EXTREMUM"
    ],
    "content": "$0 \\le x \\le 4$에서 함수 $y=\\left(\\frac{1}{2}\\right)^{x^2-6x+5}$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $Mm$의 값은?",
    "choices": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "지수 부분을 $f(x) = x^2 - 6x + 5 = (x - 3)^2 - 4$라 하면 $0 \\le x \\le 4$에서\n\n\n* $x = 3$일 때 $f(x)$의 최솟값은 $-4$\n* $x = 0$일 때 $f(0) = 5$, $x = 4$일 때 $f(4) = -3$이므로 $f(x)$의 최댓값은 $5$\n\n\n이다. 밑이 $\\frac{1}{2}$ ($0 < \\frac{1}{2} < 1$)이므로 지수함수는 감소함수이다. 따라서\n\n\n$$M = \\left(\\frac{1}{2}\\right)^{-4} = 16, \\qquad m = \\left(\\frac{1}{2}\\right)^5 = \\frac{1}{32}$$\n\n\n그러므로 $Mm = 16 \\times \\frac{1}{32} = \\frac{1}{2}$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "이차함수의 제한 범위 최대·최소와 밑이 1보다 작은 지수함수의 단조성을 결합한 표준 문항이다.",
    "primaryMethod": "지수 f(x)=x^2-6x+5의 구간 [0,4]에서의 최댓값 5와 최솟값 -4를 구한 뒤 감소성을 적용해 M과 m을 구한다.",
    "decisiveStep": "0<밑<1이므로 f(x)의 최솟값 -4에서 M, 최댓값 5에서 m을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 최대·최소",
      "l4": "이차함수 합성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "이차함수"
      ],
      "goal": [
        "곱",
        "최댓값",
        "최솟값"
      ],
      "method": [
        "완전제곱식",
        "지수함수"
      ],
      "condition": [
        "닫힌구간"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-019",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_PARAMETER_MODEL",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-GRAPH"
    ],
    "content": "함수 $y=\\sin\\frac{\\pi}{8}x$ ($0 \\le x \\le 8$)의 그래프와 $x$축으로 둘러싸인 도형에 직사각형 $\\mathrm{ABCD}$가 내접하고 있다. 두 점 $\\mathrm{B}$, $\\mathrm{C}$는 $x$축 위에 있고, 두 점 $\\mathrm{A}$, $\\mathrm{D}$는 곡선 $y=\\sin\\frac{\\pi}{8}x$ 위에 있으며 $\\overline{\\mathrm{BC}} = \\frac{16}{3}$일 때, 직사각형 $\\mathrm{ABCD}$의 넓이는?",
    "choices": [
      "$\\frac{8}{3}$",
      "$3$",
      "$\\frac{10}{3}$",
      "$4$",
      "$\\frac{14}{3}$"
    ],
    "answer": "①",
    "solution": "함수 $y = \\sin\\frac{\\pi}{8}x$ ($0 \\le x \\le 8$)의 그래프는 반주기로서 직선 $x = 4$에 대하여 대칭이다.\n\n\n직사각형 $\\mathrm{ABCD}$의 $x$축 위 두 꼭짓점을 $\\mathrm{B}(t, 0)$, $\\mathrm{C}(8-t, 0)$ ($0 < t < 4$)이라 두면 밑변의 길이가 $\\frac{16}{3}$이므로\n\n\n$$(8 - t) - t = \\frac{16}{3} \\implies 8 - 2t = \\frac{16}{3} \\implies 2t = \\frac{8}{3} \\implies t = \\frac{4}{3}$$\n\n\n이다. 따라서 직사각형의 높이는 $x = \\frac{4}{3}$일 때의 함숫값과 같다.\n\n\n$$\\overline{\\mathrm{AB}} = \\sin\\left(\\frac{\\pi}{8} \\times \\frac{4}{3}\\right) = \\sin\\frac{\\pi}{6} = \\frac{1}{2}$$\n\n\n그러므로 직사각형 $\\mathrm{ABCD}$의 넓이는 $\\frac{16}{3} \\times \\frac{1}{2} = \\frac{8}{3}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=sin(πx/8) (0<=x<=8)",
        "내접 직사각형 ABCD (B, C는 x축 위, A, D는 곡선 위)"
      ],
      "reason": "사인함수 그래프에 내접하는 직사각형의 위치 조건을 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=sin(πx/8) (0<=x<=8)",
        "대칭축 x=4 점선",
        "직사각형 ABCD 꼭짓점 B(t,0), C(8-t,0), BC=16/3 표기"
      ],
      "reason": "x=4 대칭성을 이용해 꼭짓점 x좌표와 높이를 구하는 과정을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인함수 반주기 그래프의 대칭성을 이용해 내접 직사각형의 높이와 넓이를 구하는 문항이다.",
    "primaryMethod": "y=sin(pi*x/8)의 축 x=4 대칭성을 이용해 B(t,0), C(8-t,0)을 잡고 가로 길이에서 t=4/3을 구해 높이를 계산한다.",
    "decisiveStep": "(8-t)-t=16/3에서 t=4/3을 구해 sin(pi/6)=1/2을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "주기·대칭 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "직사각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "대칭성",
        "삼각함수"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-041",
    "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_SINE_INSCRIBED_RECTANGLE_AREA",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIG-EQ"
    ],
    "content": "$-\\pi \\le x \\le \\frac{3}{2}\\pi$에서 방정식 $\\sin^2\\left(x+\\frac{\\pi}{2}\\right) - \\cos(x+\\pi) - 2\\sin^2 x = 0$의 서로 다른 실근의 개수는?",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$1$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$\\sin\\left(x + \\frac{\\pi}{2}\\right) = \\cos x$, $\\cos(x + \\pi) = -\\cos x$, $\\sin^2 x = 1 - \\cos^2 x$이므로 주어진 방정식은\n\n\n$$\\cos^2 x - (-\\cos x) - 2(1 - \\cos^2 x) = 0 \\implies 3\\cos^2 x + \\cos x - 2 = 0$$\n\n\n인수분해하면 $(3\\cos x - 2)(\\cos x + 1) = 0$이므로 $\\cos x = \\frac{2}{3}$ 또는 $\\cos x = -1$이다.\n\n\n주어진 범위 $-\\pi \\le x \\le \\frac{3}{2}\\pi$에서 $y = \\cos x$의 그래프와 두 직선 $y = \\frac{2}{3}$, $y = -1$의 교점의 개수를 세면 다음과 같다.\n\n\n* $\\cos x = -1$: $x = -\\pi, \\pi$로 $2$개\n* $\\cos x = \\frac{2}{3}$: 구간 $[-\\pi, 0]$에서 $1$개, $[0, \\pi]$에서 $1$개, $[\\pi, \\frac{3}{2}\\pi]$에서는 $\\cos x \\le 0$이므로 $0$개로 총 $2$개\n\n\n따라서 서로 다른 실근의 개수는 $2 + 2 = 4$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식을 코사인 이차식으로 치환해 실근 개수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=cos(x) (-π<=x<=3π/2)",
        "수평선 y=2/3 교점 2개",
        "수평선 y=-1 교점 1개"
      ],
      "reason": "주어진 구간에서 cos(x)=2/3과 cos(x)=-1의 실근 개수를 그래프로 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환, 삼각함수 항등식, 이차방정식, 구간별 그래프 교점 개수를 종합하는 문항이다.",
    "primaryMethod": "각 변환과 sin^2 x + cos^2 x = 1로 cos x에 대한 이차방정식을 만든 뒤 [-pi, 3pi/2]에서 교점 개수를 센다.",
    "decisiveStep": "(3cos x - 2)(cos x + 1) = 0을 얻어 주어진 범위에서 교점 4개를 정확히 세는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "근의 개수·합"
    },
    "crossConceptKeys": [
      "CC_TRIGONOMETRIC_IDENTITY"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각방정식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "삼각함수의상호관계",
        "인수분해",
        "그래프"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-036",
    "problemTypeKey": "PT_TRIGONOMETRIC_EQUATION",
    "templateKey": "TPL_TRIGONOMETRIC_EQUATION_COUNT",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각방정식"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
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
      "H15-M1-05-TRIG-ID"
    ],
    "content": "$\\frac{\\pi}{2} < \\theta < \\frac{3}{4}\\pi$일 때, $\\sqrt{1+2\\sin\\theta\\cos\\theta} - \\sqrt{1-2\\sin\\theta\\cos\\theta}$를 간단히 하면?",
    "choices": [
      "$2\\sin\\theta$",
      "$-2\\sin\\theta$",
      "$2\\cos\\theta$",
      "$-2\\cos\\theta$",
      "$0$"
    ],
    "answer": "③",
    "solution": "$1 = \\sin^2\\theta + \\cos^2\\theta$이므로\n\n\n$$\\begin{aligned} 1 + 2\\sin\\theta\\cos\\theta &= (\\sin\\theta + \\cos\\theta)^2 \\\\ 1 - 2\\sin\\theta\\cos\\theta &= (\\sin\\theta - \\cos\\theta)^2 \\end{aligned}$$\n\n\n이다. $\\frac{\\pi}{2} < \\theta < \\frac{3}{4}\\pi$에서 $\\sin\\theta > \\frac{\\sqrt{2}}{2} > 0$, $-\\frac{\\sqrt{2}}{2} < \\cos\\theta < 0$이므로 $|\\sin\\theta| > |\\cos\\theta|$이다.\n\n\n따라서 $\\sin\\theta + \\cos\\theta > 0$, $\\sin\\theta - \\cos\\theta > 0$이므로\n\n\n$$\\sqrt{1+2\\sin\\theta\\cos\\theta} - \\sqrt{1-2\\sin\\theta\\cos\\theta} = (\\sin\\theta + \\cos\\theta) - (\\sin\\theta - \\cos\\theta) = 2\\cos\\theta$$\n\n\n이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "완전제곱식 변형 후 각 범위에 따른 절댓값 부호 판정을 수행하는 기본 문항이다.",
    "primaryMethod": "1=sin^2+cos^2으로 근호 안을 완전제곱식으로 고친 뒤 pi/2<theta<3pi/4에서 부호를 판정한다.",
    "decisiveStep": "sin(theta)+cos(theta)>0과 sin(theta)-cos(theta)>0의 부호를 정확히 판정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "제곱근·부호"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "제곱근"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의상호관계",
        "대소비교"
      ],
      "condition": [
        "범위"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.8,
    "questionType": "객관식",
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
      "H15-M1-03-EXP-COMP"
    ],
    "content": "$0 < a < 1$, $k > 1$인 두 실수 $a, k$에 대하여 $(a^2)^k$, $a^k$, $\\left(\\frac{1}{a}\\right)^k$, $\\left(\\frac{1}{a}\\right)^{\\frac{1}{k}}$의 대소를 옳게 비교한 것은?",
    "choices": [
      "$(a^2)^k > a^k > \\left(\\frac{1}{a}\\right)^k > \\left(\\frac{1}{a}\\right)^{\\frac{1}{k}}$",
      "$(a^2)^k > a^k > \\left(\\frac{1}{a}\\right)^{\\frac{1}{k}} > \\left(\\frac{1}{a}\\right)^k$",
      "$\\left(\\frac{1}{a}\\right)^k > a^k > \\left(\\frac{1}{a}\\right)^{\\frac{1}{k}} > (a^2)^k$",
      "$\\left(\\frac{1}{a}\\right)^{\\frac{1}{k}} > \\left(\\frac{1}{a}\\right)^k > a^k > (a^2)^k$",
      "$\\left(\\frac{1}{a}\\right)^k > \\left(\\frac{1}{a}\\right)^{\\frac{1}{k}} > a^k > (a^2)^k$"
    ],
    "answer": "⑤",
    "solution": "$0 < a < 1$이고 $k > 1$이므로\n\n\n* 밑이 $a$ ($0 < a < 1$)인 지수함수 $y = a^x$는 감소함수이고 $2k > k > 0$이므로 $0 < a^{2k} < a^k < 1$이다.\n* $\\frac{1}{a} > 1$이므로 지수함수 $y = \\left(\\frac{1}{a}\\right)^x$는 증가함수이고 $k > \\frac{1}{k} > 0$이므로 $1 < \\left(\\frac{1}{a}\\right)^{\\frac{1}{k}} < \\left(\\frac{1}{a}\\right)^k$이다.\n\n\n따라서 네 수의 대소 관계는 $\\left(\\frac{1}{a}\\right)^k > \\left(\\frac{1}{a}\\right)^{\\frac{1}{k}} > a^k > (a^2)^k$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "문자로 주어진 밑과 지수의 범위에 따라 지수함수의 증감을 판별하는 문항이다.",
    "primaryMethod": "0<a<1, k>1 조건에서 a^x의 감소성과 (1/a)^x의 증가성을 이용해 지수끼리 비교한다.",
    "decisiveStep": "0<a<1일 때 2k>k>0과 1/a>1일 때 k>1/k>0을 각각 적용하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 성질",
      "l4": "대소 비교"
    },
    "crossConceptKeys": [
      "CC_EXPONENT_RULES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "거듭제곱"
      ],
      "goal": [
        "대소비교"
      ],
      "method": [
        "지수함수",
        "대소비교"
      ],
      "condition": [
        "실수",
        "범위"
      ]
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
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
      "H15-M1-03-EXP-INTERSECT"
    ],
    "content": "두 함수 $f(x) = -2^{-2x+4} + k$, $g(x) = \\left(\\frac{1}{3}\\right)^x + 3$의 그래프가 제$2$사분면에서 만나도록 하는 자연수 $k$의 최솟값은?",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "④",
    "solution": "$f(x) = -16 \\cdot 4^{-x} + k$는 실수 전체에서 증가하는 함수이고 $\\lim_{x \\to -\\infty} f(x) = -\\infty$이다.\n\n\n$g(x) = \\left(\\frac{1}{3}\\right)^x + 3$은 실수 전체에서 감소하는 함수이고 모든 실수 $x$에 대하여 $g(x) > 3 > 0$이며 $\\lim_{x \\to -\\infty} g(x) = +\\infty$이다.\n\n\n따라서 두 곡선의 교점이 제$2$사분면($x < 0, y > 0$)에 존재할 필요충분조건은 $x = 0$에서 $f(0) > g(0)$인 것이다.\n\n\n$$f(0) = -2^4 + k = -16 + k, \\qquad g(0) = \\left(\\frac{1}{3}\\right)^0 + 3 = 4$$\n\n\n이므로 $-16 + k > 4 \\implies k > 20$이다. 따라서 구하는 자연수 $k$의 최솟값은 $21$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수가 제2사분면에서 만나는 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "증가곡선 f(x)=-16·4^(-x)+k",
        "감소곡선 g(x)=(1/3)^x+3",
        "y축 절편 f(0)>g(0) 교점 제2사분면 표시"
      ],
      "reason": "제2사분면 교점 조건이 y절편 대소 비교 f(0)>g(0)과 동치임을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수의 단조성과 점근선, 경계값 f(0)>g(0)을 종합해 사분면 조건을 해석하는 문항이다.",
    "primaryMethod": "증가함수 f(x)와 감소함수 g(x)의 교점이 제2사분면(x<0, y>0)에 있을 조건 f(0)>g(0)을 푼다.",
    "decisiveStep": "g(x)>3이므로 x<0에서 만나기만 하면 자동으로 y>0임을 확인하고 f(0)>g(0)을 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "사분면 조건"
    },
    "crossConceptKeys": [
      "CC_QUADRANT_CONDITION"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "교점"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "지수함수",
        "대소비교"
      ],
      "condition": [
        "자연수",
        "범위",
        "사분면"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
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
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ"
    ],
    "content": "$1$보다 큰 실수 $a$에 대하여 부등식 $$\\left|\\log_a m - \\log_a 9\\right| + \\log_a \\frac{n}{2} \\le \\log_a \\frac{3}{2}$$ 을 만족시키는 자연수 $m, n$의 모든 순서쌍 $(m, n)$의 개수는?",
    "choices": [
      "$32$",
      "$34$",
      "$36$",
      "$38$",
      "$40$"
    ],
    "answer": "②",
    "solution": "밑이 $a > 1$이므로 $\\log_a x$는 증가함수이다. 절댓값을 분리하면\n\n\n$$\\left|\\log_a m - \\log_a 9\\right| = \\begin{cases} \\log_a \\frac{9}{m} & (m \\le 9) \\\\ \\log_a \\frac{m}{9} & (m \\ge 9) \\end{cases}$$\n\n\n이므로 주어진 부등식은 다음과 같이 정리된다.\n\n\n(i) $1 \\le m \\le 9$일 때\n\n\n$$\\log_a \\left(\\frac{9}{m} \\cdot \\frac{n}{2}\\right) \\le \\log_a \\frac{3}{2} \\implies \\frac{9n}{2m} \\le \\frac{3}{2} \\implies n \\le \\frac{m}{3}$$\n\n\n각 자연수 $m$에 대하여 가능한 자연수 $n$의 개수는\n\n\n* $m = 1, 2$: $0$개\n* $m = 3, 4, 5$: 각 $1$개 ($n = 1$)\n* $m = 6, 7, 8$: 각 $2$개 ($n = 1, 2$)\n* $m = 9$: $3$개 ($n = 1, 2, 3$)\n\n\n이므로 총 $0 + 3 \\times 1 + 3 \\times 2 + 3 = 12$개이다.\n\n\n(ii) $m > 9$일 때\n\n\n$$\\log_a \\left(\\frac{m}{9} \\cdot \\frac{n}{2}\\right) \\le \\log_a \\frac{3}{2} \\implies \\frac{mn}{18} \\le \\frac{3}{2} \\implies mn \\le 27$$\n\n\n자연수 $n$의 값에 따라 $m > 9$인 자연수 $m$의 개수를 세면\n\n\n* $n = 1$: $10 \\le m \\le 27$ ($18$개)\n* $n = 2$: $10 \\le m \\le 13$ ($4$개)\n* $n \\ge 3$: $m \\le 9$이므로 $0$개\n\n\n이므로 총 $18 + 4 = 22$개이다.\n\n\n(i), (ii)에 의하여 구하는 순서쌍 $(m, n)$의 개수는 $12 + 22 = 34$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "절댓값이 포함된 로그부등식을 m=9 기준으로 분류하고 자연수 격자점 개수를 세는 고난도 문항이다.",
    "primaryMethod": "m<=9와 m>9로 절댓값을 나누어 각 경우의 로그부등식을 n<=m/3, mn<=27로 정리한 뒤 자연수 순서쌍을 센다.",
    "decisiveStep": "밑 a>1 조건으로 로그를 벗겨 얻은 두 부등식의 격자점을 빠짐없이 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정수·자연수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식",
        "절댓값"
      ],
      "goal": [
        "순서쌍",
        "개수"
      ],
      "method": [
        "경우분류",
        "로그부등식"
      ],
      "condition": [
        "자연수",
        "실수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-025",
    "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
    "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 12,
    "questionType": "서술형",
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
      "H15-M1-04-LOG-GRAPH"
    ],
    "content": "<서술형 1> $a \\ge 1$을 만족하는 실수 $a$에 대하여 곡선 $y = 2^{x+a}$가 $y$축과 만나는 점을 $\\mathrm{A}$, 곡선 $y = \\log_2(x+9) - a$가 $x$축과 만나는 점을 $\\mathrm{B}$라 하자. 세 점 $\\mathrm{A, B, O}$를 지나는 원의 넓이가 $\\frac{65}{4}\\pi$일 때, $a$의 값을 풀이과정과 함께 구하시오. (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [],
    "answer": "$3$",
    "solution": "$t = 2^a$이라 두면 $a \\ge 1$이므로 $t \\ge 2$이다.\n\n\n점 $\\mathrm{A}$는 곡선 $y = 2^{x+a}$의 $y$절편이므로 $x = 0$을 대입하면\n\n\n$$\\mathrm{A}(0, 2^a) = (0, t)$$\n\n\n이다. 점 $\\mathrm{B}$는 곡선 $y = \\log_2(x+9) - a$의 $x$절편이므로 $y = 0$을 대입하면\n\n\n$$\\log_2(x+9) = a \\implies x + 9 = 2^a = t \\implies x = t - 9$$\n\n\n이므로 $\\mathrm{B}(t-9, 0)$이다.\n\n\n점 $\\mathrm{A}$는 $y$축 위에, 점 $\\mathrm{B}$는 $x$축 위에 있으므로 $\\angle \\mathrm{AOB} = 90^\\circ$이다. 따라서 세 점 $\\mathrm{A, B, O}$를 지나는 원의 지름은 선분 $\\mathrm{AB}$이다.\n\n\n원의 반지름의 길이를 $R$이라 하면 원의 넓이가 $\\frac{65}{4}\\pi$이므로\n\n\n$$\\pi R^2 = \\frac{65}{4}\\pi \\implies R^2 = \\frac{65}{4} \\implies \\overline{\\mathrm{AB}}^2 = (2R)^2 = 4R^2 = 65$$\n\n\n이다. 두 점 $\\mathrm{A}(0, t)$, $\\mathrm{B}(t-9, 0)$ 사이의 거리의 제곱은\n\n\n$$\\overline{\\mathrm{AB}}^2 = (t-9)^2 + t^2 = 2t^2 - 18t + 81 = 65$$\n\n\n이므로\n\n\n$$2t^2 - 18t + 16 = 0 \\implies t^2 - 9t + 8 = 0 \\implies (t - 1)(t - 8) = 0$$\n\n\n이다. $t \\ge 2$이므로 $t = 8$이고, 따라서 $2^a = 8$에서 $a = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수·로그 절편과 원점을 지나는 원의 넓이 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "직각삼각형 AOB (O 원점, A(0, t), B(t-9, 0))",
        "O에서의 직각 표식",
        "외접원 지름 AB 표기"
      ],
      "reason": "∠AOB=90°이므로 선분 AB가 외접원의 지름이 됨을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그함수의 절편 좌표와 직각삼각형 외접원의 지름 성질을 결합해 이차방정식으로 푸는 서술형 고난도 문항이다.",
    "primaryMethod": "A(0, 2^a)와 B(2^a-9, 0)이 직각삼각형 AOB를 이룸을 이용해 지름 AB^2=65에서 t=2^a=8을 구한다.",
    "decisiveStep": "각 AOB=90도이므로 선분 AB가 외접원의 지름임을 파악해 피타고라스 정리를 적용하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "지수·로그함수 활용",
      "l4": "도형·넓이 결합"
    },
    "crossConceptKeys": [
      "CC_EXPONENTIAL_FUNCTION_GRAPH",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [
      "COND_LOWER_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "원"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "치환",
        "직각삼각형",
        "원",
        "이차방정식"
      ],
      "condition": [
        "실수",
        "범위"
      ]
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 8,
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
      "H15-M1-05-TRIG-ID"
    ],
    "content": "<서술형 2> $$\\frac{\\sin(\\pi+\\theta)}{\\cos\\left(\\frac{3}{2}\\pi+\\theta\\right)\\cos^2(\\pi-\\theta)} + \\frac{\\cos\\left(\\frac{\\pi}{2}+\\theta\\right)\\tan^2(\\pi-\\theta)}{\\sin(\\pi+\\theta)}$$ 의 값을 풀이과정과 함께 구하시오. (단, 분모가 $0$이 되지 않는 $\\theta$에 대하여 구한다.)",
    "choices": [],
    "answer": "$-1$",
    "solution": "삼각함수의 각 변환 공식을 각 항에 적용하면 다음과 같다.\n\n\n$$\\begin{aligned} \\sin(\\pi + \\theta) &= -\\sin\\theta \\\\ \\cos\\left(\\frac{3}{2}\\pi + \\theta\\right) &= \\sin\\theta \\\\ \\cos(\\pi - \\theta) &= -\\cos\\theta \\\\ \\cos\\left(\\frac{\\pi}{2} + \\theta\\right) &= -\\sin\\theta \\\\ \\tan(\\pi - \\theta) &= -\\tan\\theta \\end{aligned}$$\n\n\n이를 주어진 식에 대입하여 정리하면\n\n\n$$\\begin{aligned} \\frac{-\\sin\\theta}{\\sin\\theta \\cdot (-\\cos\\theta)^2} + \\frac{(-\\sin\\theta)(-\\tan\\theta)^2}{-\\sin\\theta} &= -\\frac{1}{\\cos^2\\theta} + \\tan^2\\theta \\\\ &= -\\frac{1}{\\cos^2\\theta} + \\frac{\\sin^2\\theta}{\\cos^2\\theta} \\\\ &= \\frac{\\sin^2\\theta - 1}{\\cos^2\\theta} \\\\ &= \\frac{-\\cos^2\\theta}{\\cos^2\\theta} = -1 \\end{aligned}$$\n\n\n이다. 따라서 구하는 값은 $-1$이다.",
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
    "difficultyReason": "다섯 개의 각 변환 공식과 삼각함수 제곱 관계를 연쇄 적용하는 서술형 문항이다.",
    "primaryMethod": "각 변환 공식으로 분수식을 sin, cos, tan로 정리한 뒤 통분해 (sin^2-1)/cos^2=-1을 구한다.",
    "decisiveStep": "tan^2(theta)=sin^2(theta)/cos^2(theta)로 통분하고 sin^2(theta)-1=-cos^2(theta)를 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "각 변환·식 정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의성질",
        "삼각함수의상호관계",
        "통분"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION",
    "templateKey": "TPL_TRIGONOMETRIC_SYMMETRIC_EXPRESSION_EVALUATION",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
  }
];
