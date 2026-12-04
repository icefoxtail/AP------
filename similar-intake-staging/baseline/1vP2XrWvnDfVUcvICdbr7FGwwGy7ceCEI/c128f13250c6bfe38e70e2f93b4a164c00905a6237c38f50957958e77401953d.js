/* 23_금당고_1학기_중간_고2_수학I_유사 */
window.examTitle = "23_금당고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "23_금당고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "23_금당고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_금당고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 20,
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
    "conceptClusterKey": "H15-M1-01-NEG-EXP",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NEG-EXP"
    ],
    "content": "$\\left(\\frac{1}{3}\\right)^{-3}$의 값은?",
    "choices": [
      "$\\frac{1}{27}$",
      "$\\frac{1}{9}$",
      "$27$",
      "$9$",
      "$81$"
    ],
    "answer": "③",
    "solution": "음의 정수 지수는 밑의 역수의 양의 정수 지수와 같으므로\n$$\\left(\\frac{1}{3}\\right)^{-3} = \\left(3^{-1}\\right)^{-3} = 3^3 = 27$$\n이다. 따라서 정답은 ③이다.",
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
    "level": "하",
    "primaryMethod": "음의 지수 정의 (1/3)^(-3)=3^3을 적용해 거듭제곱의 값을 계산한다.",
    "decisiveStep": "밑 1/3을 3^(-1)로 고쳐 지수법칙을 적용하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "H2-M1-RPM-005 (FAMILY_ACTIVE): high2-math1-algebra.json 정본 기준 키 확정"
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
    "hold": ""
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
    "conceptClusterKey": "H15-M1-02-LOG-CALC",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-CALC"
    ],
    "content": "$\\log_9 27 - \\log_{\\frac{1}{3}} 9$의 값은?",
    "choices": [
      "$\\frac{7}{2}$",
      "$\\frac{5}{2}$",
      "$\\frac{3}{2}$",
      "$\\frac{1}{2}$",
      "$-\\frac{1}{2}$"
    ],
    "answer": "①",
    "solution": "각 로그의 밑을 $3$의 거듭제곱으로 나타내어 계산한다.\n\n\n$$\\begin{aligned}\n\\log_9 27 &= \\log_{3^2} 3^3 = \\frac{3}{2} \\\\\n\\log_{\\frac{1}{3}} 9 &= \\log_{3^{-1}} 3^2 = -2\n\\end{aligned}$$\n\n\n따라서 구하는 값은\n$$\\log_9 27 - \\log_{\\frac{1}{3}} 9 = \\frac{3}{2} - (-2) = \\frac{7}{2}$$\n이다. 정답은 ①이다.",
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
    "level": "하",
    "primaryMethod": "두 로그의 밑과 진수를 모두 3의 거듭제곱으로 바꾸어 각각의 값을 구한 뒤 차를 계산한다.",
    "decisiveStep": "log_(1/3) 9 = -2의 부호를 정확히 처리해 3/2 - (-2)를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "H2-M1-RPM-009 (DIRECT_ACTIVE): high2-math1-algebra.json 정본 기준 키 확정"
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
    "hold": ""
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
    "conceptClusterKey": "H15-M1-05-TRIG-ANGLE",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-ANGLE"
    ],
    "content": "$\\cos\\frac{17}{6}\\pi$의 값은?",
    "choices": [
      "$\\frac{\\sqrt{3}}{2}$",
      "$\\frac{1}{2}$",
      "$-\\frac{1}{2}$",
      "$-\\frac{\\sqrt{3}}{2}$",
      "$-\\frac{\\sqrt{2}}{2}$"
    ],
    "answer": "④",
    "solution": "코사인함수의 주기 $2\\pi$와 각 변환 성질을 이용하면\n\n\n$$\\cos\\frac{17}{6}\\pi = \\cos\\left(2\\pi + \\frac{5}{6}\\pi\\right) = \\cos\\frac{5}{6}\\pi = \\cos\\left(\\pi - \\frac{\\pi}{6}\\right) = -\\cos\\frac{\\pi}{6} = -\\frac{\\sqrt{3}}{2}$$\n\n\n이다. 따라서 정답은 ④이다.",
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
    "level": "하",
    "primaryMethod": "주기 2pi를 이용해 17pi/6을 5pi/6으로 줄인 뒤 cos(pi - pi/6) = -cos(pi/6)을 계산한다.",
    "decisiveStep": "5pi/6이 제2사분면 각이므로 코사인의 부호가 음수임을 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-033 (RPM_ONLY): 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "hold": "RPM_ONLY"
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
    "conceptClusterKey": "H15-M1-04-LOGFUNC-MAXMIN",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGFUNC-MAXMIN"
    ],
    "content": "정의역이 $\\{x \\mid -1 \\le x \\le 2\\}$일 때, 함수 $y=\\log_{\\frac{1}{3}}(2x+5)+4$의 최댓값과 최솟값의 합은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "밑이 $\\frac{1}{3}$ ($0 < \\frac{1}{3} < 1$)이고 진수 $2x+5$가 증가하므로 함수 $y = \\log_{\\frac{1}{3}}(2x+5) + 4$는 정의역 $-1 \\le x \\le 2$에서 감소한다.\n\n\n따라서 양 끝점에서 최댓값과 최솟값을 갖는다.\n$$\\begin{aligned}\nx = -1\\text{일 때 (최댓값): } & y = \\log_{\\frac{1}{3}}(2(-1)+5) + 4 = \\log_{\\frac{1}{3}} 3 + 4 = -1 + 4 = 3 \\\\\nx = 2\\text{일 때 (최솟값): } & y = \\log_{\\frac{1}{3}}(2(2)+5) + 4 = \\log_{\\frac{1}{3}} 9 + 4 = -2 + 4 = 2\n\\end{aligned}$$\n\n\n그러므로 최댓값과 최솟값의 합은 $3 + 2 = 5$이다. 정답은 ②이다.",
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
    "difficultyReason": "감소하는 로그함수의 닫힌구간 내 최대·최소 계산을 묻는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "밑이 1/3인 로그함수의 감소성을 이용해 닫힌구간 [-1, 2]의 양 끝점에서 최댓값과 최솟값을 구한다.",
    "decisiveStep": "0<1/3<1이므로 왼쪽 끝 x=-1에서 최대, 오른쪽 끝 x=2에서 최소임을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "H2-M1-RPM-027 (FAMILY_ACTIVE): high2-math1-algebra.json 정본 기준 키 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "hold": ""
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
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-04-LOGINEQ-QUAD",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGINEQ-QUAD"
    ],
    "content": "부등식 $(\\log_3 x)^2 - \\log_3 x^4 + 3 \\le 0$을 만족시키는 자연수 $x$의 개수는?",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "⑤",
    "solution": "진수 조건에 의해 $x > 0$이다. $t = \\log_3 x$로 치환하면 $\\log_3 x^4 = 4\\log_3 x = 4t$이므로 주어진 부등식은\n\n\n$$\\begin{aligned}\nt^2 - 4t + 3 &\\le 0 \\\\\n(t-1)(t-3) &\\le 0 \\\\\n1 \\le t &\\le 3\n\\end{aligned}$$\n\n\n이다. 즉 $1 \\le \\log_3 x \\le 3$이고 밑이 $3 > 1$이므로\n$$3^1 \\le x \\le 3^3 \\implies 3 \\le x \\le 27$$\n이다. 이 범위에 속하는 자연수 $x$의 개수는 $27 - 3 + 1 = 25$개이다.\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "로그 이차부등식 치환 풀이의 기본 구조를 점검하는 중위 문항이다.",
    "level": "중",
    "primaryMethod": "t=log_3 x로 치환해 이차부등식 t^2-4t+3<=0을 푼 뒤 밑 3>1의 단조성으로 x의 자연수 개수를 구한다.",
    "decisiveStep": "1<=log_3 x<=3에서 3<=x<=27로 환원해 자연수 25개를 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-026 (RPM_ONLY): 현재 ACTIVE에 안전한 대응 machine key 미확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "hold": "RPM_ONLY"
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
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXPFUNC-SHIFT",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-SHIFT"
    ],
    "content": "함수 $y=2^{3x}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 함수 $y=64 \\times 2^{3x} - 5$의 그래프와 겹쳐졌다. 상수 $m, n$에 대하여 $m+n$의 값은?",
    "choices": [
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$"
    ],
    "answer": "③",
    "solution": "함수 $y = 2^{3x}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 함수의 식은\n$$y = 2^{3(x-m)} + n = 2^{3x - 3m} + n$$\n이다. 한편 $64 = 2^6$이므로 목표 함수의 식을 변형하면\n$$y = 64 \\times 2^{3x} - 5 = 2^{3x+6} - 5$$\n이다. 두 식이 같으므로 $-3m = 6$, $n = -5$에서 $m = -2$, $n = -5$이다.\n\n\n따라서 $m + n = -2 + (-5) = -7$이다. 정답은 ③이다.",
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
    "difficultyReason": "지수함수의 평행이동 식과 계수 64의 지수 합병을 연결하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동한 식 y=2^(3x-3m)+n과 64*2^(3x)-5=2^(3x+6)-5의 계수를 비교해 m, n을 구한다.",
    "decisiveStep": "64를 2^6으로 바꿔 -3m=6에서 m=-2를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "H2-M1-RPM-014 (DIRECT_BINDING_GAP): PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 없음 (RPM_PRIMARY_MIGRATION_GAP)"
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
    "hold": "BINDING_GAP (DIRECT_BINDING_GAP)"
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
    "conceptClusterKey": "H15-M1-04-EXPLOG-COORDS",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-EXPLOG-COORDS"
    ],
    "content": "두 함수 $y=2^x$, $y=\\log_2 x$의 그래프와 네 양수 $a, b, c, d$에 대하여, 점 $(a, 0)$은 곡선 $y=\\log_2 x$ 위의 점이고, 점 $(a, c)$는 곡선 $y=2^x$ 위의 점이며, 점 $(b, c)$는 곡선 $y=\\log_2 x$ 위의 점이고, 점 $(b, d)$는 곡선 $y=2^x$ 위의 점이다. 이때 $abcd$의 값은?",
    "choices": [
      "$2^7$",
      "$2^8$",
      "$2^9$",
      "$2^{10}$",
      "$2^{11}$"
    ],
    "answer": "①",
    "solution": "주어진 점들이 각 그래프 위에 있음을 차례로 대입하여 $a, c, b, d$를 구한다.\n\n\n$$\\begin{aligned}\n\\log_2 a = 0 &\\implies a = 2^0 = 1 \\\\\nc = 2^a &\\implies c = 2^1 = 2 \\\\\n\\log_2 b = c &\\implies b = 2^2 = 4 \\\\\nd = 2^b &\\implies d = 2^4 = 16\n\\end{aligned}$$\n\n\n따라서 구하는 값은\n$$abcd = 1 \\times 2 \\times 4 \\times 16 = 2^0 \\cdot 2^1 \\cdot 2^2 \\cdot 2^4 = 2^7$$\n이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수와 로그함수 위의 네 점 좌표를 순차 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=2^x",
        "곡선 y=log_2(x)",
        "점 (a,0), (a,c), (b,c), (b,d) 수직·수평 점선 연결"
      ],
      "reason": "두 곡선 위의 점들을 수직·수평선으로 따라가며 좌표를 구하는 과정을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원문 그림의 수직·수평 점선 추적을 좌표 대입으로 그대로 옮긴 표준 문항이다.",
    "level": "중",
    "primaryMethod": "역함수 관계인 두 그래프 y=2^x와 y=log_2 x 위의 점 좌표를 순서대로 대입해 a, c, b, d를 결정한다.",
    "decisiveStep": "a=1에서 시작해 c=2, b=4, d=16을 연쇄적으로 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): high2-math1-algebra.json 정본 기준 키 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "hold": ""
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
    "conceptClusterKey": "H15-M1-05-TRIG-DEF",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG-DEF"
    ],
    "content": "좌표평면에서 시초선을 원점에서 $x$축의 양의 방향으로 잡을 때, 각 $\\theta$를 나타내는 동경과 원점을 중심으로 하고 반지름의 길이가 $5$인 원이 만나는 점의 좌표가 $(a, b)$이다. $\\cos\\theta \\times \\tan\\theta = -\\frac{3}{5}$일 때, $|ab|$의 값은?",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$15$"
    ],
    "answer": "④",
    "solution": "점 $(a, b)$는 반지름이 $5$인 원 $x^2 + y^2 = 25$ 위의 점이므로 $a^2 + b^2 = 25$이다.\n한편 $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$이므로\n$$\\cos\\theta \\times \\tan\\theta = \\sin\\theta = -\\frac{3}{5}$$\n이다. 삼각함수의 정의에 의해 $\\sin\\theta = \\frac{b}{5}$이므로\n$$\\frac{b}{5} = -\\frac{3}{5} \\implies b = -3$$\n이다. 이를 $a^2 + b^2 = 25$에 대입하면 $a^2 + 9 = 25 \\implies a^2 = 16$이므로 $|a| = 4$이다.\n\n\n따라서 $|ab| = |a| \\cdot |b| = 4 \\times 3 = 12$이다. 정답은 ④이다.",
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
        "y좌표 b=-3 표기"
      ],
      "reason": "반지름 5인 원 위에서 sinθ=-3/5를 만족하는 점 (a, b)의 위치를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 상호관계와 원 위의 점 좌표를 연결하는 기본적인 중위 문항이다.",
    "level": "중",
    "primaryMethod": "cos theta * tan theta = sin theta = b/5임을 이용해 b=-3을 구하고 원의 방정식 a^2+b^2=25로 |a|를 찾는다.",
    "decisiveStep": "cos theta * tan theta = sin theta로 정리해 y좌표 b=-3을 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "H2-M1-RPM-032 (DIRECT_ACTIVE): high2-math1-algebra.json 정본 기준 키 확정"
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
    "hold": ""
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
    "conceptClusterKey": "H15-M1-02-LOG-DEF",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-DEF"
    ],
    "content": "$\\log_{a-3}(-a^2+11a-24)$가 정의되기 위한 모든 정수 $a$의 값의 합은?",
    "choices": [
      "$15$",
      "$18$",
      "$21$",
      "$22$",
      "$24$"
    ],
    "answer": "②",
    "solution": "로그가 정의되려면 밑 조건과 진수 조건을 모두 만족해야 한다.\n\n\n$$\\begin{aligned}\n\\text{밑 조건: } & a - 3 > 0 \\text{ 이고 } a - 3 \\ne 1 \\implies a > 3, \\; a \\ne 4 \\\\\n\\text{진수 조건: } & -a^2 + 11a - 24 > 0 \\iff a^2 - 11a + 24 < 0 \\\\\n& \\iff (a-3)(a-8) < 0 \\iff 3 < a < 8\n\\end{aligned}$$\n\n\n두 조건을 모두 만족하는 $a$의 범위는 $3 < a < 8$, $a \\ne 4$이다. 이 범위에 속하는 정수 $a$는 $5, 6, 7$이므로 그 합은\n$$5 + 6 + 7 = 18$$\n이다. 정답은 ②이다.",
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
    "difficultyReason": "로그의 정의 조건을 이차부등식과 결합해 정수 합을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "로그의 밑 조건 a-3>0, a-3!=1과 진수 조건 -a^2+11a-24>0을 연립해 정수 a의 합을 구한다.",
    "decisiveStep": "3<a<8에서 밑이 1이 되는 a=4를 제외하고 5, 6, 7만 남기는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_DOMAIN_ELIGIBILITY",
      "templateKey": "TPL_LOG_BASE_ARGUMENT_INTEGER_DOMAIN",
      "why": "H2-M1-RPM-008 (DIRECT_ACTIVE): high2-math1-algebra.json 정본 기준 키 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "hold": ""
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
    "conceptClusterKey": "H15-M1-02-LOG-SYMMETRIC",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-SYMMETRIC"
    ],
    "content": "$a, b$는 $1$보다 큰 양수이고, $x = \\log_a 3$, $y = \\log_b 3$이라 하자. $x+y=5$, $(\\log_3 a)^2 + (\\log_3 b)^2 = 23$일 때, $x^3+y^3$의 값은?",
    "choices": [
      "$95$",
      "$100$",
      "$105$",
      "$108$",
      "$110$"
    ],
    "answer": "⑤",
    "solution": "$a, b > 1$이므로 $x > 0$, $y > 0$이고 밑변환 공식에 의해 $\\log_3 a = \\frac{1}{x}$, $\\log_3 b = \\frac{1}{y}$이다.\n주어진 제곱합 조건은\n$$\\frac{1}{x^2} + \\frac{1}{y^2} = \\frac{x^2 + y^2}{(xy)^2} = 23$$\n이다. $p = xy$ ($p > 0$)라 두면 $x + y = 5$이므로 $x^2 + y^2 = (x+y)^2 - 2xy = 25 - 2p$이다.\n\n\n$$\\begin{aligned}\n\\frac{25 - 2p}{p^2} &= 23 \\\\\n23p^2 + 2p - 25 &= 0 \\\\\n(23p + 25)(p - 1) &= 0\n\\end{aligned}$$\n\n\n$p > 0$이므로 $p = xy = 1$이다. ($x+y=5$, $xy=1$을 만족하는 두 수 $x, y$는 $u^2-5u+1=0$의 두 양근 $\\frac{5\\pm\\sqrt{21}}{2}$로 실제로 존재한다.)\n따라서 곱셈 공식의 변형을 이용하면\n$$x^3 + y^3 = (x+y)^3 - 3xy(x+y) = 5^3 - 3 \\cdot 1 \\cdot 5 = 125 - 15 = 110$$\n이다. 정답은 ⑤이다.",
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
    "difficultyReason": "로그의 역수 관계와 대칭식 곱셈 공식을 연쇄 적용해야 하는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "log_3 a=1/x, log_3 b=1/y로 치환해 대칭식 조건에서 xy=1을 구한 뒤 x^3+y^3 값을 계산한다.",
    "decisiveStep": "1/x^2+1/y^2=23을 xy=p에 관한 이차방정식으로 풀어 p=1을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "H2-M1-RPM-010 (FAMILY_ACTIVE): high2-math1-algebra.json 정본 기준 키 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "hold": ""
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
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-COMMONLOG-APP",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMONLOG-APP"
    ],
    "content": "충전된 전하량이 $Q_0$인 축전기에 전구를 연결한 지 $t$초 후에 남아 있는 전하량을 $Q_t$라 하면\n$$\\log Q_t - \\log Q_0 = kt \\quad (\\text{단, } k\\text{는 상수})$$\n가 성립한다. 충전된 전하량이 $Q_0$인 축전기에 전구를 연결한 지 $4$초 후에 남아 있는 전하량은 $\\frac{1}{2}Q_0$이고, $12$초 후에 남아 있는 전하량은 $Q_p$이다. $16$초 후에 남아 있는 전하량이 $a \\times Q_p$일 때, 상수 $a$의 값은? (단, 전하량의 단위는 쿨롱($\\mathrm{C}$)이다.)",
    "choices": [
      "$\\frac{1}{2}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{8}$",
      "$\\frac{3}{4}$",
      "$\\frac{3}{2}$"
    ],
    "answer": "①",
    "solution": "주어진 식은 $\\log \\frac{Q_t}{Q_0} = kt$이다. $t = 4$일 때 $Q_4 = \\frac{1}{2}Q_0$이므로\n$$4k = \\log \\frac{1}{2}$$\n이다. 따라서 $t = 12$일 때와 $t = 16$일 때의 전하량은 각각\n$$\\begin{aligned}\n\\log \\frac{Q_{12}}{Q_0} &= 12k = 3(4k) = 3\\log\\frac{1}{2} = \\log\\frac{1}{8} \\implies Q_{12} = \\frac{1}{8}Q_0 \\\\\n\\log \\frac{Q_{16}}{Q_0} &= 16k = 4(4k) = 4\\log\\frac{1}{2} = \\log\\frac{1}{16} \\implies Q_{16} = \\frac{1}{16}Q_0\n\\end{aligned}$$\n이다. $Q_p = Q_{12} = \\frac{1}{8}Q_0$이므로\n$$Q_{16} = \\frac{1}{2} \\left(\\frac{1}{8}Q_0\\right) = \\frac{1}{2} Q_p$$\n이다. 따라서 $a = \\frac{1}{2}$이고 정답은 ①이다.",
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
    "difficultyReason": "상용로그 실생활 모델에서 시간 차이에 따른 비율을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "t=4일 때 4k=log(1/2)을 이용해 t=12와 t=16에서의 전하량 비율을 구한다.",
    "decisiveStep": "16k - 12k = 4k = log(1/2)이므로 Q_16/Q_12 = 1/2임을 바로 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-011 (RPM_ONLY): 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "hold": "RPM_ONLY"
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
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXPFUNC-COMP",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-COMP"
    ],
    "content": "$1 \\le x \\le 5$에서 함수 $y=\\left(\\frac{1}{2}\\right)^{x^2-4x+1}$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $Mm$의 값은?",
    "choices": [
      "$\\frac{1}{32}$",
      "$\\frac{1}{16}$",
      "$\\frac{1}{8}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$"
    ],
    "answer": "③",
    "solution": "지수 $f(x) = x^2 - 4x + 1$을 완전제곱식으로 정리하면\n$$f(x) = (x-2)^2 - 3$$\n이다. 정의역 $1 \\le x \\le 5$에서 $x = 2$일 때 $f(x)$의 최솟값은 $-3$이고, $x = 5$일 때 $f(x)$의 최댓값은 $(5-2)^2 - 3 = 6$이다.\n\n\n밑 $\\frac{1}{2}$이 $0 < \\frac{1}{2} < 1$이므로 지수가 최소일 때 전체 함숫값이 최대, 지수가 최대일 때 전체 함숫값이 최소가 된다.\n$$\\begin{aligned}\nM &= \\left(\\frac{1}{2}\\right)^{-3} = 2^3 = 8 \\\\\nm &= \\left(\\frac{1}{2}\\right)^6 = \\frac{1}{64}\n\\end{aligned}$$\n\n\n따라서 $Mm = 8 \\times \\frac{1}{64} = \\frac{1}{8}$이다. 정답은 ③이다.",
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
    "difficultyReason": "이차함수가 지수에 합성된 지수함수의 구간 최대·최소를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "지수 x^2-4x+1=(x-2)^2-3의 구간 [1, 5] 내 최솟값·최댓값을 구하고 감소하는 밑 1/2에 적용해 Mm을 구한다.",
    "decisiveStep": "밑 1/2<1이므로 지수 최솟값 -3에서 M, 지수 최댓값 6에서 m이 결정되는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "H2-M1-RPM-019 (FAMILY_BINDING_GAP): PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 없음 (RPM_PRIMARY_MIGRATION_GAP)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "hold": "BINDING_GAP (FAMILY_BINDING_GAP)"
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
    "conceptClusterKey": "H15-M1-06-SIN-RECT",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-SIN-RECT"
    ],
    "content": "함수 $y=\\sin\\frac{\\pi}{6}x$ ($0 \\le x \\le 6$)의 그래프와 $x$축으로 둘러싸인 도형에 직사각형 $\\mathrm{ABCD}$가 내접하고 있다. 두 점 $\\mathrm{B}$, $\\mathrm{C}$는 $x$축 위에 있고, 두 점 $\\mathrm{A}$, $\\mathrm{D}$는 곡선 $y=\\sin\\frac{\\pi}{6}x$ 위에 있으며 $\\overline{\\mathrm{BC}} = 4$일 때, 직사각형 $\\mathrm{ABCD}$의 넓이는?",
    "choices": [
      "$1$",
      "$2$",
      "$\\frac{5}{2}$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "함수 $y = \\sin\\frac{\\pi}{6}x$ ($0 \\le x \\le 6$)의 그래프는 반주기로서 직선 $x = 3$에 대하여 대칭이다.\n직사각형 $\\mathrm{ABCD}$의 두 밑변 꼭짓점 $\\mathrm{B}(t, 0)$, $\\mathrm{C}(6-t, 0)$ ($0 < t < 3$)이라 두면 밑변의 길이가 $4$이므로\n$$(6 - t) - t = 4 \\implies 6 - 2t = 4 \\implies t = 1$$\n이다. 따라서 직사각형의 높이는 $x = 1$일 때의 함숫값과 같다.\n$$\\overline{\\mathrm{AB}} = \\sin\\left(\\frac{\\pi}{6} \\times 1\\right) = \\sin\\frac{\\pi}{6} = \\frac{1}{2}$$\n\n\n그러므로 직사각형 $\\mathrm{ABCD}$의 넓이는 $4 \\times \\frac{1}{2} = 2$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=sin(πx/6) (0<=x<=6)",
        "내접 직사각형 ABCD (B, C는 x축 위, A, D는 곡선 위)"
      ],
      "reason": "사인함수 그래프에 내접하는 직사각형의 위치 조건을 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=sin(πx/6) (0<=x<=6)",
        "대칭축 x=3 점선",
        "직사각형 ABCD 꼭짓점 표기"
      ],
      "reason": "x=3 대칭성을 이용해 꼭짓점 x좌표와 높이를 구하는 과정을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인함수 그래프의 선대칭성을 이용해 내접 직사각형의 좌표를 구해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "y=sin(pi*x/6)의 대칭축 x=3을 이용해 BC=4인 밑변의 왼쪽 끝점 x=1을 찾고 높이 sin(pi/6)으로 넓이를 구한다.",
    "decisiveStep": "사인 곡선의 대칭성 (6-t)-t=4로부터 꼭짓점 x좌표 t=1을 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "기본 그래프",
      "l4": "sin·cos"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "H2-M1-RPM-037 (DIRECT_BINDING_GAP): PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 없음 (RPM_PRIMARY_MIGRATION_GAP)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "hold": "BINDING_GAP (DIRECT_BINDING_GAP)"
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
    "conceptClusterKey": "H15-M1-06-TRIGEQ-COUNT",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-06-TRIGEQ-COUNT"
    ],
    "content": "$-\\frac{3}{2}\\pi \\le x \\le 2\\pi$에서 방정식 $\\cos^2\\left(x-\\frac{\\pi}{2}\\right) + \\sin(x-\\pi) - 2\\cos^2 x = 0$의 서로 다른 실근의 개수는?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "삼각함수의 각 변환 공식과 $\\cos^2 x = 1 - \\sin^2 x$를 이용해 식을 $\\sin x$에 관한 식으로 정리한다.\n\n\n$$\\begin{aligned}\n\\cos\\left(x - \\frac{\\pi}{2}\\right) &= \\sin x \\implies \\cos^2\\left(x - \\frac{\\pi}{2}\\right) = \\sin^2 x \\\\\n\\sin(x - \\pi) &= -\\sin x\n\\end{aligned}$$\n\n\n대입하면\n$$\\begin{aligned}\n\\sin^2 x - \\sin x - 2(1 - \\sin^2 x) &= 0 \\\\\n3\\sin^2 x - \\sin x - 2 &= 0 \\\\\n(3\\sin x + 2)(\\sin x - 1) &= 0\n\\end{aligned}$$\n이므로 $\\sin x = -\\frac{2}{3}$ 또는 $\\sin x = 1$이다.\n\n\n주어진 구간 $-\\frac{3}{2}\\pi \\le x \\le 2\\pi$에서 각 방정식의 실근의 개수를 세면:\n- $\\sin x = 1$: $x = -\\frac{3}{2}\\pi$, $\\frac{\\pi}{2}$ ($2$개)\n- $\\sin x = -\\frac{2}{3}$: 구간 $(-\\pi, 0)$에서 $2$개, 구간 $(\\pi, 2\\pi)$에서 $2$개 ($4$개)\n\n\n두 집합의 근은 서로 겹치지 않으므로 구하는 서로 다른 실근의 개수는 $2 + 4 = 6$개이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식을 사인 이차식으로 치환해 실근 개수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=sin(x) (-3π/2<=x<=2π)",
        "수평선 교점 표시"
      ],
      "reason": "주어진 구간에서 사인함수의 실근 개수를 그래프로 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환, 이차방정식 인수분해, 비대칭 구간 근 개수 판정이 결합된 문항이다.",
    "level": "중",
    "primaryMethod": "각 변환과 cos^2 x=1-sin^2 x로 (3sin x+2)(sin x-1)=0을 얻고 구간 [-3pi/2, 2pi]에서 교점 개수를 센다.",
    "decisiveStep": "비대칭 구간 [-3pi/2, 2pi]에서 경계 x=-3pi/2 포함 여부와 사분면별 근 개수를 빠짐없이 세는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-035 (RPM_ONLY): 현재 ACTIVE에 안전한 대응 machine key 미확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "hold": "RPM_ONLY"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG-SQRT",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-SQRT"
    ],
    "content": "$\\frac{\\pi}{4} < \\theta < \\frac{\\pi}{2}$일 때, $\\sqrt{1+2\\sin\\theta\\cos\\theta} + \\sqrt{1-2\\sin\\theta\\cos\\theta}$를 간단히 하면?",
    "choices": [
      "$2\\cos\\theta$",
      "$2\\sin\\theta$",
      "$\\sin\\theta - \\cos\\theta$",
      "$\\cos\\theta - \\sin\\theta$",
      "$2\\sin\\theta\\cos\\theta$"
    ],
    "answer": "②",
    "solution": "$1 = \\sin^2\\theta + \\cos^2\\theta$를 대입하면 각 근호 안이 완전제곱식이 된다.\n\n\n$$\\begin{aligned}\n1 + 2\\sin\\theta\\cos\\theta &= (\\sin\\theta + \\cos\\theta)^2 \\\\\n1 - 2\\sin\\theta\\cos\\theta &= (\\sin\\theta - \\cos\\theta)^2\n\\end{aligned}$$\n\n\n$\\frac{\\pi}{4} < \\theta < \\frac{\\pi}{2}$에서 $\\sin\\theta > \\cos\\theta > 0$이므로 $\\sin\\theta + \\cos\\theta > 0$, $\\sin\\theta - \\cos\\theta > 0$이다. 따라서\n$$\\sqrt{(\\sin\\theta + \\cos\\theta)^2} + \\sqrt{(\\sin\\theta - \\cos\\theta)^2} = (\\sin\\theta + \\cos\\theta) + (\\sin\\theta - \\cos\\theta) = 2\\sin\\theta$$\n이다. 정답은 ②이다.",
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
    "difficultyReason": "삼각함수 제곱 관계와 구간 내 사인·코사인 대소 비교로 근호를 정리하는 문항이다.",
    "level": "하",
    "primaryMethod": "1=sin^2 theta+cos^2 theta로 근호 안을 완전제곱식으로 고친 뒤 pi/4<theta<pi/2에서 sin theta > cos theta 부호를 적용한다.",
    "decisiveStep": "pi/4 < theta < pi/2에서 sin theta - cos theta > 0임을 판별해 근호를 벗기는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_IDENTITY_ROOT_FEASIBILITY",
      "why": "H2-M1-RPM-034 (FAMILY_ACTIVE): high2-math1-algebra.json 정본 기준 키 확정"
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
    "hold": ""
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXP-ORDER",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP-ORDER"
    ],
    "content": "$1$보다 큰 실수 $a, k$에 대하여 $(a^3)^k$, $a^k$, $\\left(\\frac{1}{a}\\right)^k$, $\\left(\\frac{1}{a}\\right)^{\\frac{1}{k}}$의 대소를 옳게 비교한 것은?",
    "choices": [
      "$(a^3)^k \\ge a^k \\ge \\left(\\frac{1}{a}\\right)^{\\frac{1}{k}} \\ge \\left(\\frac{1}{a}\\right)^k$",
      "$(a^3)^k \\ge a^k \\ge \\left(\\frac{1}{a}\\right)^k \\ge \\left(\\frac{1}{a}\\right)^{\\frac{1}{k}}$",
      "$\\left(\\frac{1}{a}\\right)^k \\ge (a^3)^k \\ge a^k \\ge \\left(\\frac{1}{a}\\right)^{\\frac{1}{k}}$",
      "$\\left(\\frac{1}{a}\\right)^k \\ge \\left(\\frac{1}{a}\\right)^{\\frac{1}{k}} \\ge (a^3)^k \\ge a^k$",
      "$\\left(\\frac{1}{a}\\right)^{\\frac{1}{k}} \\ge \\left(\\frac{1}{a}\\right)^k \\ge (a^3)^k \\ge a^k$"
    ],
    "answer": "①",
    "solution": "$a > 1$, $k > 1$이므로 $3k > k > 0$이고 밑이 $a > 1$이므로\n$$(a^3)^k = a^{3k} > a^k > a^0 = 1$$\n이다. 한편 $0 < \\frac{1}{a} < 1$이고 $k > \\frac{1}{k} > 0$이므로 밑이 $0$과 $1$ 사이일 때 지수가 클수록 값은 작아진다.\n$$1 = \\left(\\frac{1}{a}\\right)^0 > \\left(\\frac{1}{a}\\right)^{\\frac{1}{k}} > \\left(\\frac{1}{a}\\right)^k$$\n따라서 전체 대소 관계는\n$$(a^3)^k \\ge a^k \\ge \\left(\\frac{1}{a}\\right)^{\\frac{1}{k}} \\ge \\left(\\frac{1}{a}\\right)^k$$\n이다. 정답은 ①이다.",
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
    "difficultyReason": "지수함수의 밑 범위에 따른 증가·감소 성질로 네 수의 대소를 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "a>1, k>1 조건에서 밑이 1보다 큰 두 항과 1보다 작은 두 항을 1을 기준으로 분리한 뒤 지수 대소를 비교한다.",
    "decisiveStep": "0<1/a<1에서 k > 1/k이므로 (1/a)^(1/k) > (1/a)^k임을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "H2-M1-RPM-013 (DIRECT_BINDING_GAP): PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 없음 (RPM_PRIMARY_MIGRATION_GAP)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "hold": "BINDING_GAP (DIRECT_BINDING_GAP)"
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
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXPEQ-QUADRANT",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPEQ-QUADRANT"
    ],
    "content": "두 함수 $f(x) = -2^{-2x+3} + k$, $g(x) = \\left(\\frac{1}{3}\\right)^x + 4$의 그래프가 제$2$사분면에서 만나도록 하는 자연수 $k$의 최솟값은?",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "④",
    "solution": "두 곡선이 제$2$사분면에서 만나려면 $x < 0$에서 방정식 $f(x) = g(x)$가 실근을 가져야 한다. ($x < 0$이면 $g(x) = 3^{-x} + 4 > 0$이므로 교점의 $y$좌표는 항상 양수이다.)\n\n\n$$\\begin{aligned}\n-2^{-2x+3} + k &= 3^{-x} + 4 \\\\\nk &= 2^{-2x+3} + 3^{-x} + 4\n\\end{aligned}$$\n\n\n$h(x) = 2^{-2x+3} + 3^{-x} + 4$라 하면 $x < 0$에서 $x$가 감소할수록 $-2x+3$과 $-x$가 모두 증가하므로 $h(x)$는 엄밀히 감소하는 연속함수이다.\n$x = 0$일 때의 값 $h(0) = 2^3 + 3^0 + 4 = 8 + 1 + 4 = 13$보다 큰 모든 실수 $k$에 대하여 $x < 0$인 교점이 존재한다. (반대로 $x < 0$이면 $h(x) > h(0) = 13$이므로 $k > 13$이어야 한다.)\n\n\n따라서 자연수 $k$의 최솟값은 $14$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수가 제2사분면에서 만나는 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "증가곡선 f(x)=-8·4^(-x)+k",
        "감소곡선 g(x)=(1/3)^x+4",
        "y축 절편 f(0)>g(0) 교점 제2사분면 표시"
      ],
      "reason": "제2사분면 교점 조건이 y절편 대소 비교 f(0)>g(0)과 동치임을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B34",
    "difficultyReason": "서로 다른 밑을 가진 지수방정식의 교점 사분면 조건을 함수의 단조성으로 해결하는 준킬러 문항이다.",
    "level": "상",
    "primaryMethod": "교점 방정식을 k = 2^(-2x+3)+3^(-x)+4로 분리한 뒤 x<0에서의 감소성과 경계값 h(0)=13을 이용해 k>13을 구한다.",
    "decisiveStep": "x<0에서 h(x)가 감소하므로 치역이 (h(0), inf) = (13, inf)임을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-020 (DIRECT_BINDING_GAP): PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 없음 (RPM_PRIMARY_MIGRATION_GAP)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "hold": "BINDING_GAP (DIRECT_BINDING_GAP)"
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
    "conceptClusterKey": "H15-M1-04-LOGINEQ-PAIRS",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGINEQ-PAIRS"
    ],
    "content": "$1$보다 큰 실수 $a$에 대하여 부등식\n$$\\left|\\log_a m - \\log_a 6\\right| + \\log_a \\frac{n}{2} \\le \\log_a \\frac{3}{2}$$\n을 만족시키는 자연수 $m, n$의 모든 순서쌍 $(m, n)$의 개수는?",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$26$",
      "$28$"
    ],
    "answer": "③",
    "solution": "밑이 $a > 1$이므로 $\\log_a x$는 증가함수이다. 절댓값을 분리하면\n$$\\left|\\log_a m - \\log_a 6\\right| = \\begin{cases} \\log_a \\frac{6}{m} & (m \\le 6) \\\\ \\log_a \\frac{m}{6} & (m \\ge 6) \\end{cases}$$\n이므로 주어진 부등식은 다음과 같이 정리된다.\n\n\n**(i) $1 \\le m \\le 6$일 때**\n$$\\log_a \\left(\\frac{6}{m} \\cdot \\frac{n}{2}\\right) \\le \\log_a \\frac{3}{2} \\implies \\frac{3n}{m} \\le \\frac{3}{2} \\implies n \\le \\frac{m}{2}$$\n각 자연수 $m$에 대하여 가능한 자연수 $n$의 개수는\n- $m=1$: $0$개\n- $m=2, 3$: 각 $1$개 ($n=1$)\n- $m=4, 5$: 각 $2$개 ($n=1, 2$)\n- $m=6$: $3$개 ($n=1, 2, 3$)\n이므로 총 $0 + 1 + 1 + 2 + 2 + 3 = 9$개이다.\n\n\n**(ii) $m \\ge 6$일 때**\n$$\\log_a \\left(\\frac{m}{6} \\cdot \\frac{n}{2}\\right) \\le \\log_a \\frac{3}{2} \\implies \\frac{mn}{12} \\le \\frac{3}{2} \\implies mn \\le 18$$\n각 $m \\ge 6$에 대하여 가능한 자연수 $n$의 개수는\n- $m=6$: $n=1, 2, 3$ ($3$개)\n- $m=7, 8, 9$: 각 $2$개 ($n=1, 2$) $\\to 6$개\n- $m=10, 11, \\ldots, 18$: 각 $1$개 ($n=1$) $\\to 9$개\n이므로 총 $3 + 6 + 9 = 18$개이다.\n\n\n두 경우에서 중복된 $m=6$일 때의 $3$쌍을 한 번 빼면 전체 순서쌍의 개수는\n$$9 + 18 - 3 = 24$$\n개이다. 정답은 ③이다.",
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
    "difficultyReason": "절댓값이 포함된 로그부등식을 경우 분류하여 자연수 순서쌍을 빠짐없이 세어야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "m<=6과 m>=6으로 절댓값을 벗긴 뒤 밑 a>1의 증가성으로 n<=m/2 및 mn<=18의 자연수 순서쌍을 각각 센다.",
    "decisiveStep": "절댓값 로그를 m=6 기준으로 나누어 두 부등식 n<=m/2와 mn<=18의 격자점을 전수 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "H2-M1-RPM-025 (DIRECT_ACTIVE): high2-math1-algebra.json 정본 기준 키 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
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
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 12,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-EXPLOG-CIRCUMCIRCLE",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-EXPLOG-CIRCUMCIRCLE"
    ],
    "content": "<서술형 1>\n$a \\ge 1$을 만족하는 실수 $a$에 대하여 곡선 $y = 2^{x+a}$가 $y$축과 만나는 점을 $\\mathrm{A}$, 곡선 $y = \\log_2(x+7) - a$가 $x$축과 만나는 점을 $\\mathrm{B}$라 하자. 세 점 $\\mathrm{A, B, O}$를 지나는 원의 넓이가 $\\frac{37}{4}\\pi$일 때, $a$의 값을 풀이과정과 함께 구하시오. (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [],
    "answer": "$\\log_2 6$",
    "solution": "$t = 2^a$이라 두면 $a \\ge 1$이므로 $t \\ge 2$이다.\n\n\n점 $\\mathrm{A}$는 곡선 $y = 2^{x+a}$의 $y$절편이므로 $x = 0$을 대입하면\n$$\\mathrm{A}(0, 2^a) = (0, t)$$\n이다. 점 $\\mathrm{B}$는 곡선 $y = \\log_2(x+7) - a$의 $x$절편이므로 $y = 0$을 대입하면\n$$\\log_2(x+7) = a \\implies x + 7 = 2^a = t \\implies x = t - 7$$\n이므로 $\\mathrm{B}(t-7, 0)$이다.\n\n\n점 $\\mathrm{A}$는 $y$축 위에, 점 $\\mathrm{B}$는 $x$축 위에 있으므로 $\\angle \\mathrm{AOB} = 90^\\circ$이다. 따라서 세 점 $\\mathrm{A, B, O}$를 지나는 원의 지름은 선분 $\\mathrm{AB}$이다.\n원의 반지름의 길이를 $R$이라 하면 원의 넓이가 $\\frac{37}{4}\\pi$이므로 $R^2 = \\frac{37}{4}$이고, $\\overline{\\mathrm{AB}}^2 = (2R)^2 = 4R^2 = 37$이다.\n\n\n$$\\begin{aligned}\nt^2 + (t-7)^2 &= 37 \\\\\n2t^2 - 14t + 49 &= 37 \\\\\n2t^2 - 14t + 12 &= 0 \\\\\nt^2 - 7t + 6 &= 0 \\\\\n(t-1)(t-6) &= 0\n\\end{aligned}$$\n\n\n$t \\ge 2$이므로 $t = 6$이다. 즉 $2^a = 6$이므로\n$$a = \\log_2 6$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수·로그 절편과 원점을 지나는 원의 넓이 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "직각삼각형 AOB (O 원점, A(0, 2^a), B(2^a-7, 0))",
        "O에서의 직각 표식",
        "외접원 지름 AB 표기"
      ],
      "reason": "∠AOB=90°이므로 선분 AB가 외접원의 지름이 됨을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그 절편 좌표화, 직각삼각형 외접원 성질, 범위 제한 이차방정식을 결합한 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "t=2^a(>=2)로 치환해 A(0,t), B(t-7,0)을 구하고 직각삼각형 AOB의 빗변이 외접원 지름임을 이용해 t를 구한다.",
    "decisiveStep": "∠AOB=90°에서 AB^2 = 4R^2 = 37 식을 세우고 t>=2 조건으로 t=6만 택하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): high2-math1-algebra.json 정본 기준 키 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 8,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG-REDUCTION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-REDUCTION"
    ],
    "content": "<서술형 2>\n$$\\frac{\\cos\\left(\\frac{\\pi}{2}-\\theta\\right)}{\\sin(\\pi-\\theta)\\sin^2(\\pi+\\theta)} - \\frac{\\cos(\\pi-\\theta)}{\\cos(\\pi+\\theta)\\tan^2(\\pi-\\theta)}$$\n의 값을 풀이과정과 함께 구하시오. (단, 분모가 $0$이 되지 않는 $\\theta$에 대하여 구한다.)",
    "choices": [],
    "answer": "$1$",
    "solution": "삼각함수의 각 변환 공식을 각 항에 적용하면 다음과 같다.\n\n\n$$\\begin{aligned}\n\\cos\\left(\\frac{\\pi}{2} - \\theta\\right) &= \\sin\\theta \\\\\n\\sin(\\pi - \\theta) &= \\sin\\theta, \\quad \\sin(\\pi + \\theta) = -\\sin\\theta \\\\\n\\cos(\\pi - \\theta) &= -\\cos\\theta, \\quad \\cos(\\pi + \\theta) = -\\cos\\theta \\\\\n\\tan(\\pi - \\theta) &= -\\tan\\theta\n\\end{aligned}$$\n\n\n이를 주어진 식에 대입하여 정리하면\n$$\\begin{aligned}\n\\frac{\\sin\\theta}{\\sin\\theta \\cdot (-\\sin\\theta)^2} - \\frac{-\\cos\\theta}{(-\\cos\\theta) \\cdot (-\\tan\\theta)^2} &= \\frac{1}{\\sin^2\\theta} - \\frac{1}{\\tan^2\\theta} \\\\\n&= \\frac{1}{\\sin^2\\theta} - \\frac{\\cos^2\\theta}{\\sin^2\\theta} \\\\\n&= \\frac{1 - \\cos^2\\theta}{\\sin^2\\theta} \\\\\n&= \\frac{\\sin^2\\theta}{\\sin^2\\theta} = 1\n\\end{aligned}$$\n이다. 따라서 구하는 값은 $1$이다.",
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
    "difficultyReason": "여러 각 변환 공식과 삼각함수의 상호관계를 오류 없이 전개해 서술하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 변환 공식으로 두 분수식을 1/sin^2 theta - 1/tan^2 theta로 정리한 뒤 1-cos^2 theta = sin^2 theta로 약분한다.",
    "decisiveStep": "tan^2 theta = sin^2 theta / cos^2 theta를 대입해 분모 sin^2 theta로 통분하여 1을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "H2-M1-RPM-034 (FAMILY_ACTIVE): high2-math1-algebra.json 정본 기준 키 확정"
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
    "hold": ""
  }
];
