window.examTitle = "19_순천여고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "19_순천여고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "19_순천여고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/19_순천여고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "generatedAt": "2026-12-03"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": null,
    "category": "로그방정식",
    "tags": [
      "로그방정식"
    ],
    "content": "방정식 $\\log_2(3x - 5) + \\log_2 4 = 6$의 해는? [4.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "진수 조건에서 $3x - 5 > 0 \\implies x > \\dfrac{5}{3}$이다.\n로그의 성질에 의하여 $\\log_2\\{4(3x - 5)\\} = 6$이므로 $12x - 20 = 2^6 = 64$이다.\n$12x = 84 \\implies x = 7$이며 진수 조건을 만족시킨다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 합을 결합해 일차방정식으로 푸는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 확인 후 $4(3x-5)=64$를 푼다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 덧셈 성질과 로그의 정의를 적용한다.",
    "level": "하",
    "primaryMethod": "로그의 덧셈 성질과 로그의 정의를 적용한다.",
    "decisiveStep": "$12x - 20 = 64$에서 $x=7$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그방정식"
      ],
      "goal": [
        "해"
      ],
      "method": [
        "로그"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": null,
    "category": "지수부등식",
    "tags": [
      "지수부등식"
    ],
    "content": "부등식 $\\left(\\dfrac{1}{3}\\right)^{x^2 - 2x} > \\dfrac{1}{27}$을 만족시키는 모든 정수 $x$의 값의 합은? [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{1}{27} = \\left(\\dfrac{1}{3}\\right)^3$이고 밑이 $0 < \\dfrac{1}{3} < 1$이므로 지수의 부등호 방향이 바뀐다.\n$x^2 - 2x < 3 \\implies (x - 3)(x + 1) < 0 \\implies -1 < x < 3$이다.\n이를 만족시키는 정수 $x$는 $0, 1, 2$이므로 구하는 합은 $0 + 1 + 2 = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 1보다 작은 지수부등식의 정수 해의 합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등호 방향을 반전해 이차부등식 $-1<x<3$을 푼다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 $1$보다 작으므로 지수의 부등호를 반전해 정수 해를 구한다.",
    "level": "하",
    "primaryMethod": "밑이 $1$보다 작으므로 지수의 부등호를 반전해 정수 해를 구한다.",
    "decisiveStep": "정수 해 $0, 1, 2$의 합을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수부등식",
        "정수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "부등식"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": null,
    "category": "로그부등식",
    "tags": [
      "로그부등식"
    ],
    "content": "부등식 $\\log_{\\frac{1}{3}}(2x - 4) > \\log_{\\frac{1}{3}}(x + 2)$의 해가 $a < x < b$일 때, $a^2 + b^2$의 값은? [4.3점]",
    "choices": [
      "$20$",
      "$25$",
      "$32$",
      "$36$",
      "$40$"
    ],
    "answer": "⑤",
    "solution": "진수 조건에서 $2x - 4 > 0$이고 $x + 2 > 0$이므로 $x > 2$이다.\n밑이 $0 < \\dfrac{1}{3} < 1$이므로 부등호 방향이 바뀌어 $2x - 4 < x + 2 \\implies x < 6$이다.\n따라서 해는 $2 < x < 6$이고 $a = 2, b = 6$이므로 $a^2 + b^2 = 4 + 36 = 40$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 1보다 작은 로그부등식의 해의 양 끝점을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 $x>2$와 반전된 부등식 $x<6$의 교집합을 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건과 밑 $\\frac{1}{3}$의 감소성을 동시에 적용한다.",
    "level": "하",
    "primaryMethod": "진수 조건과 밑 $\\frac{1}{3}$의 감소성을 동시에 적용한다.",
    "decisiveStep": "$2 < x < 6$에서 $a=2, b=6$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "부등식"
      ],
      "condition": [
        "범위"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": null,
    "category": "사각형의 넓이",
    "tags": [
      "사각형의 넓이"
    ],
    "content": "<p>그림과 같이 사각형 $\\mathrm{ABCD}$의 두 대각선 $\\mathrm{AC, BD}$가 이루는 각의 크기가 $\\dfrac{\\pi}{4}$이고, $\\overline{\\mathrm{AC}} = 8$이다. 사각형 $\\mathrm{ABCD}$의 넓이가 $20\\sqrt{2}$일 때, 대각선 $\\mathrm{BD}$의 길이는? [4.3점]</p><svg viewBox=\"0 0 240 165\" width=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"65,30 185,40 165,135 45,120\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><line x1=\"65\" y1=\"30\" x2=\"165\" y2=\"135\" stroke=\"#dc2626\" stroke-width=\"1.4\"/><line x1=\"185\" y1=\"40\" x2=\"45\" y2=\"120\" stroke=\"#dc2626\" stroke-width=\"1.4\"/><text x=\"53\" y=\"25\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"31\" y=\"125\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"168\" y=\"145\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"190\" y=\"42\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"122\" y=\"76\" font-size=\"11\" font-family=\"serif\" fill=\"#dc2626\">π/4</text></svg>",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "두 대각선의 길이가 $p, q$이고 이루는 각이 $\\theta$인 사각형의 넓이는 $\\dfrac{1}{2}pq\\sin\\theta$이다.\n$\\dfrac{1}{2} \\times 8 \\times \\overline{\\mathrm{BD}} \\times \\sin\\dfrac{\\pi}{4} = 20\\sqrt{2}$에서 $2\\sqrt{2}\\,\\overline{\\mathrm{BD}} = 20\\sqrt{2}$이므로 $\\overline{\\mathrm{BD}} = 10$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "두 대각선이 각 π/4로 만나는 사각형 ABCD를 시각화한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대각선을 이용한 사각형 넓이 공식에서 다른 대각선 길이를 역산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사각형의 넓이 공식 $\\frac{1}{2}pq\\sin\\theta$에 대입해 $\\overline{\\mathrm{BD}}$를 구한다.",
    "level": "중",
    "primaryMethod": "사각형의 넓이 공식 $\\frac{1}{2}pq\\sin\\theta$에 대입해 $\\overline{\\mathrm{BD}}$를 구한다.",
    "decisiveStep": "$2\\sqrt{2}\\,\\overline{\\mathrm{BD}} = 20\\sqrt{2}$를 푸는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사각형의 넓이",
      "l4": "대각선과 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "사각형",
        "넓이"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "넓이"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": null,
    "category": "삼각형의 넓이",
    "tags": [
      "삼각형의 넓이"
    ],
    "content": "<p>그림과 같은 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{AC}} = 4$이고 $\\angle\\mathrm{BAD} = \\angle\\mathrm{DAC} = 30^\\circ$일 때, 선분 $\\mathrm{AD}$의 길이는? [4.5점]</p><svg viewBox=\"0 0 240 155\" width=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"95,28 35,125 195,125\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><line x1=\"95\" y1=\"28\" x2=\"135\" y2=\"125\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"92\" y=\"20\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"22\" y=\"132\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"200\" y=\"132\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"132\" y=\"140\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">D</text><text x=\"48\" y=\"78\" font-size=\"11\" font-family=\"sans-serif\">8</text><text x=\"155\" y=\"78\" font-size=\"11\" font-family=\"sans-serif\">4</text></svg>",
    "choices": [
      "$2\\sqrt{3}$",
      "$\\dfrac{7\\sqrt{3}}{3}$",
      "$\\dfrac{8\\sqrt{3}}{3}$",
      "$3\\sqrt{3}$",
      "$\\dfrac{10\\sqrt{3}}{3}$"
    ],
    "answer": "③",
    "solution": "$\\triangle\\mathrm{ABC} = \\triangle\\mathrm{ABD} + \\triangle\\mathrm{ACD}$이므로\n$\\dfrac{1}{2} \\cdot 8 \\cdot 4 \\sin 60^\\circ = \\dfrac{1}{2} \\cdot 8 \\cdot \\overline{\\mathrm{AD}} \\sin 30^\\circ + \\dfrac{1}{2} \\cdot 4 \\cdot \\overline{\\mathrm{AD}} \\sin 30^\\circ$이다.\n$8\\sqrt{3} = 3\\,\\overline{\\mathrm{AD}}$이므로 $\\overline{\\mathrm{AD}} = \\dfrac{8\\sqrt{3}}{3}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "꼭짓각이 60도인 삼각형 ABC와 각의 이등분선 AD를 시각화한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전체 넓이가 분할된 두 삼각형 넓이의 합과 같음을 이용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각의 이등분선 길이를 넓이 등식으로 구한다.",
    "level": "중",
    "primaryMethod": "각의 이등분선 길이를 넓이 등식으로 구한다.",
    "decisiveStep": "$8\\sqrt{3} = 3\\,\\overline{\\mathrm{AD}}$를 정리하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "각의 이등분선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "각",
        "변"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "넓이"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": null,
    "category": "삼각형의 넓이",
    "tags": [
      "삼각형의 넓이"
    ],
    "content": "<p>해안가의 $\\mathrm{A}$ 지점과 $\\mathrm{B}$ 지점을 연결하는 방조제를 쌓아 간척지를 건설하려고 한다. $\\mathrm{C}$ 지점에서 측정한 결과 $\\overline{\\mathrm{CA}} = 6\\,\\mathrm{km}$, $\\overline{\\mathrm{CB}} = 15\\,\\mathrm{km}$, $\\angle\\mathrm{ACB} = 53^\\circ$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는? (단, $\\sin 53^\\circ = 0.8$로 계산한다.) [4.4점]</p><svg viewBox=\"0 0 240 150\" width=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"40,120 205,120 140,35\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><text x=\"27\" y=\"127\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"210\" y=\"127\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"137\" y=\"27\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"115\" y=\"135\" font-size=\"10\" font-family=\"sans-serif\">15 km</text><text x=\"68\" y=\"72\" font-size=\"10\" font-family=\"sans-serif\">6 km</text><text x=\"68\" y=\"112\" font-size=\"10\" font-family=\"sans-serif\" fill=\"#dc2626\">53°</text></svg>",
    "choices": [
      "$36\\,\\mathrm{km}^2$",
      "$38\\,\\mathrm{km}^2$",
      "$40\\,\\mathrm{km}^2$",
      "$42\\,\\mathrm{km}^2$",
      "$45\\,\\mathrm{km}^2$"
    ],
    "answer": "①",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이는\n$\\dfrac{1}{2} \\times \\overline{\\mathrm{CA}} \\times \\overline{\\mathrm{CB}} \\times \\sin 53^\\circ = \\dfrac{1}{2} \\times 6 \\times 15 \\times 0.8 = 36\\,(\\mathrm{km}^2)$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "해안가 세 지점 A, B, C의 거리와 사잇각 53도를 시각화한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 변과 끼인각의 사인값을 넓이 공식에 직접 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 공식 $\\frac{1}{2}ab\\sin C$를 실생활에 적용한다.",
    "level": "하",
    "primaryMethod": "삼각형 넓이 공식 $\\frac{1}{2}ab\\sin C$를 실생활에 적용한다.",
    "decisiveStep": "$\\frac{1}{2}\\times 6\\times 15\\times 0.8 = 36$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "실생활 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "거리",
        "각"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "넓이"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": null,
    "category": "코사인법칙의 증명",
    "tags": [
      "코사인법칙의 증명"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 꼭짓점 $\\mathrm{A}$로부터 대변 $\\mathrm{BC}$ 또는 그 연장선에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $B < 90^\\circ$이면 $\\angle\\mathrm{C}$의 크기에 따라 다음과 같이 코사인법칙 $c^2 = a^2 + b^2 - 2ab\\cos C$를 유도할 수 있다. (가), (나), (다)에 알맞은 것은? [4.3점]<div class=\"box-content\">(i) $C < 90^\\circ$일 때: $\\overline{\\mathrm{CH}} = b\\cos C$이므로 $\\overline{\\mathrm{BH}} = \\text{(가)}$이다.<br>(ii) $C = 90^\\circ$일 때: $\\cos C = \\text{(나)}$이므로 $c^2 = a^2 + b^2$이 성립한다.<br>(iii) $C > 90^\\circ$일 때: $\\overline{\\mathrm{CH}} = b\\cos(180^\\circ - C) = \\text{(다)}$이므로 $\\overline{\\mathrm{BH}} = a + \\overline{\\mathrm{CH}} = a - b\\cos C$이다.</div>",
    "choices": [
      "$a + b\\cos C$, $\\quad 0$, $\\quad -b\\cos C$",
      "$a - b\\cos C$, $\\quad 1$, $\\quad -b\\cos C$",
      "$a - b\\cos C$, $\\quad 0$, $\\quad b\\cos C$",
      "$a - b\\cos C$, $\\quad 0$, $\\quad -b\\cos C$",
      "$b\\cos C - a$, $\\quad 0$, $\\quad -b\\cos C$"
    ],
    "answer": "④",
    "solution": "$C < 90^\\circ$일 때 점 $\\mathrm{H}$가 선분 $\\mathrm{BC}$ 위에 있으므로 $\\overline{\\mathrm{BH}} = a - \\overline{\\mathrm{CH}} = a - b\\cos C$이다.\n$C = 90^\\circ$일 때 $\\cos 90^\\circ = 0$이다.\n$C > 90^\\circ$일 때 $\\cos(180^\\circ - C) = -\\cos C$이므로 $\\overline{\\mathrm{CH}} = -b\\cos C$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙의 각 범위별 증명 과정을 빈칸 추론으로 묻는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "예각·직각·둔각 각각에서 선분 길이와 보각 변환을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "예각·직각·둔각 삼각형에서 수선의 발 위치와 $\\cos(180^\\circ-C)$를 확인한다.",
    "level": "중",
    "primaryMethod": "예각·직각·둔각 삼각형에서 수선의 발 위치와 $\\cos(180^\\circ-C)$를 확인한다.",
    "decisiveStep": "$C>90^\\circ$일 때 $\\overline{\\mathrm{CH}} = -b\\cos C > 0$임을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "코사인법칙의 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "각"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "코사인법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": null,
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수의 그래프"
    ],
    "content": "<p>직선 $y = \\dfrac{2}{9}x$와 함수 $y = \\cos\\pi x$의 그래프의 교점의 개수는? [4.6점]</p><svg viewBox=\"0 0 280 130\" width=\"260\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"15\" y1=\"65\" x2=\"265\" y2=\"65\" stroke=\"#94a3b8\" stroke-width=\"1.1\"/><line x1=\"140\" y1=\"10\" x2=\"140\" y2=\"120\" stroke=\"#94a3b8\" stroke-width=\"1.1\"/><path d=\"M 20,65 Q 35,25 50,65 T 80,65 T 110,65 T 140,25 Q 155,25 170,65 T 200,65 T 230,65 T 260,65\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"108\" x2=\"255\" y2=\"22\" stroke=\"#dc2626\" stroke-width=\"1.4\"/><text x=\"144\" y=\"18\" font-size=\"10\" font-family=\"serif\" font-style=\"italic\">y</text><text x=\"266\" y=\"69\" font-size=\"10\" font-family=\"serif\" font-style=\"italic\">x</text></svg>",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$|\\cos\\pi x| \\le 1$이므로 교점은 $-\\dfrac{9}{2} \\le x \\le \\dfrac{9}{2}$에서 발생한다.\n· $x \\ge 0$에서: $(0, 0.5)$에 $1$개, $[1, 3]$에서 $2$개, $[3, 4.5]$에서 $2$개($x=4$에서 $1 > \\frac{8}{9}$, $x=4.5$에서 $0 < 1$)로 총 $5$개이다.\n· $x < 0$에서: $(-1, -0.5)$, $(-2, -1)$, $(-3, -2)$, $(-4, -3)$에 각각 $1$개씩 총 $4$개이며, $[-4.5, -4]$에서는 $\\cos\\pi x \\ge 0 > \\frac{2}{9}x$이므로 교점이 없다.\n따라서 전체 교점은 $5 + 4 = 9$개이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "주기 2인 코사인 그래프와 원점을 지나는 직선의 교점 상황을 개략적으로 시각화한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양수와 음수 구간을 나누어 극값 및 끝점에서의 대소 비교로 교점을 센다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=\\pm 1$ 경계점 $\\pm 4.5$를 기준으로 반주기마다 부호 변화를 확인한다.",
    "level": "상",
    "primaryMethod": "$y=\\pm 1$ 경계점 $\\pm 4.5$를 기준으로 반주기마다 부호 변화를 확인한다.",
    "decisiveStep": "$x=-4.5$에서 직선값이 $-1$이고 $\\cos(-4.5\\pi)=0 > -1$이므로 음수 쪽 교점이 3개임을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "그래프의 교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "그래프",
        "방정식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "삼각함수",
        "경우분류"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": null,
    "category": "사인법칙",
    "tags": [
      "사인법칙"
    ],
    "content": "<p>그림과 같은 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 12$, $\\angle\\mathrm{CAB} = 75^\\circ$, $\\angle\\mathrm{ABC} = 60^\\circ$이고, 변 $\\mathrm{BC}$ 위의 점 $\\mathrm{O}$에 대하여 $\\angle\\mathrm{CAO} = 45^\\circ$일 때, 선분 $\\mathrm{CO}$의 길이는? [4.7점]</p><svg viewBox=\"0 0 250 155\" width=\"230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"95,28 35,125 215,125\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><line x1=\"95\" y1=\"28\" x2=\"125\" y2=\"125\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"92\" y=\"20\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"22\" y=\"132\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"220\" y=\"132\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"122\" y=\"140\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">O</text><text x=\"48\" y=\"78\" font-size=\"11\" font-family=\"sans-serif\">12</text></svg>",
    "choices": [
      "$4\\sqrt{3}$",
      "$4\\sqrt{6}$",
      "$5\\sqrt{3}$",
      "$5\\sqrt{6}$",
      "$6\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 180^\\circ - (75^\\circ + 60^\\circ) = 45^\\circ$이다.\n사인법칙에 의하여 $\\dfrac{\\overline{\\mathrm{AC}}}{\\sin 60^\\circ} = \\dfrac{12}{\\sin 45^\\circ}$이므로 $\\overline{\\mathrm{AC}} = 12 \\cdot \\dfrac{\\sqrt{3}/2}{\\sqrt{2}/2} = 6\\sqrt{6}$이다.\n삼각형 $\\mathrm{AOC}$에서 $\\angle\\mathrm{CAO} = 45^\\circ$, $\\angle\\mathrm{C} = 45^\\circ$이므로 $\\angle\\mathrm{AOC} = 90^\\circ$인 직각이등변삼각형이다.\n따라서 $\\overline{\\mathrm{CO}} = \\overline{\\mathrm{AC}}\\cos 45^\\circ = 6\\sqrt{6} \\cdot \\dfrac{\\sqrt{2}}{2} = 6\\sqrt{3}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC와 변 BC 위의 점 O로 나뉜 두 삼각형을 시각화한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 ABC에서 사인법칙으로 AC를 구한 뒤 직각이등변삼각형 AOC를 푼다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내각의 합으로 $\\angle C = 45^\\circ$를 구하고 사인법칙과 직각삼각형 비를 연쇄 적용한다.",
    "level": "상",
    "primaryMethod": "내각의 합으로 $\\angle C = 45^\\circ$를 구하고 사인법칙과 직각삼각형 비를 연쇄 적용한다.",
    "decisiveStep": "$\\angle\\mathrm{AOC} = 90^\\circ$임을 파악해 $\\overline{\\mathrm{CO}}$를 바로 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "도형과 사인법칙"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "각",
        "변"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "사인법칙"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": null,
    "category": "코사인법칙",
    "tags": [
      "코사인법칙"
    ],
    "content": "삼각형 $\\mathrm{ABC}$의 세 변의 길이 $a, b, c$에 대하여 $b^2 + c^2 - a^2 = \\sqrt{2}\\,bc$가 성립할 때, $\\sin A + \\cos A$의 값은? [4.4점]",
    "choices": [
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$1$",
      "$\\sqrt{2}$",
      "$\\dfrac{3\\sqrt{2}}{2}$",
      "$2$"
    ],
    "answer": "③",
    "solution": "코사인법칙에 의하여 $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc} = \\dfrac{\\sqrt{2}\\,bc}{2bc} = \\dfrac{\\sqrt{2}}{2}$이다.\n$0^\\circ < A < 180^\\circ$이므로 $A = 45^\\circ$이고 $\\sin A = \\dfrac{\\sqrt{2}}{2}$이다.\n따라서 $\\sin A + \\cos A = \\dfrac{\\sqrt{2}}{2} + \\dfrac{\\sqrt{2}}{2} = \\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙 관계식으로부터 각을 구해 삼각함수 값의 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\cos A = \\frac{\\sqrt{2}}{2}$에서 $A = 45^\\circ$를 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인법칙 변형식에 대입해 $\\cos A$와 $\\sin A$를 구한다.",
    "level": "하",
    "primaryMethod": "코사인법칙 변형식에 대입해 $\\cos A$와 $\\sin A$를 구한다.",
    "decisiveStep": "$A = 45^\\circ$를 확정해 $\\sin A + \\cos A$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "변·각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "변"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "코사인법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": null,
    "category": "코사인법칙",
    "tags": [
      "코사인법칙"
    ],
    "content": "<p>그림과 같이 원에 내접하는 사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AD}} = 6$, $\\overline{\\mathrm{CD}} = 8$, $\\cos B = -\\dfrac{3}{8}$일 때, 대각선 $\\mathrm{AC}$의 길이는? [4.5점]</p><svg viewBox=\"0 0 210 180\" width=\"195\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"105\" cy=\"90\" r=\"68\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"65,35 165,45 155,140 50,130\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"65\" y1=\"35\" x2=\"155\" y2=\"140\" stroke=\"#dc2626\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/><text x=\"53\" y=\"31\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"37\" y=\"138\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"158\" y=\"150\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"170\" y=\"45\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">D</text></svg>",
    "choices": [
      "$8$",
      "$6\\sqrt{2}$",
      "$9$",
      "$4\\sqrt{5}$",
      "$10$"
    ],
    "answer": "①",
    "solution": "원에 내접하는 사각형에서 $B + D = 180^\\circ$이므로 $\\cos D = -\\cos B = \\dfrac{3}{8}$이다.\n삼각형 $\\mathrm{ACD}$에 코사인법칙을 적용하면\n$\\overline{\\mathrm{AC}}^2 = 6^2 + 8^2 - 2 \\cdot 6 \\cdot 8 \\cdot \\dfrac{3}{8} = 36 + 64 - 36 = 64$이다.\n따라서 $\\overline{\\mathrm{AC}} = 8$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "원에 내접하는 사각형 ABCD와 대각선 AC를 시각화한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대각의 합 $180^\\circ$로 $\\cos D = -\\cos B$를 구해 코사인법칙을 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 내접 사각형의 대각 성질로 $\\cos D$를 구한 뒤 $\\overline{\\mathrm{AC}}$를 계산한다.",
    "level": "중",
    "primaryMethod": "원 내접 사각형의 대각 성질로 $\\cos D$를 구한 뒤 $\\overline{\\mathrm{AC}}$를 계산한다.",
    "decisiveStep": "$\\cos D = \\frac{3}{8}$을 대입해 $\\overline{\\mathrm{AC}}^2 = 64$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "원에 내접하는 사각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "사각형",
        "원"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "코사인법칙"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": null,
    "category": "등차수열",
    "tags": [
      "등차수열"
    ],
    "content": "첫째항이 $8$인 등차수열 $\\{a_n\\}$에서 제$3$항과 제$7$항은 절댓값이 같고 부호가 서로 다를 때, 이 수열의 첫째항부터 제$10$항까지의 합은? [4.3점]",
    "choices": [
      "$-20$",
      "$-18$",
      "$-15$",
      "$-12$",
      "$-10$"
    ],
    "answer": "⑤",
    "solution": "제$3$항과 제$7$항의 절댓값이 같고 부호가 반대이므로 $a_3 + a_7 = 0$이다.\n등차중항에 의해 $2a_5 = 0 \\implies a_5 = 0$이고, $a_1 = 8$이므로 $4d = a_5 - a_1 = -8 \\implies d = -2$이다.\n따라서 첫째항부터 제$10$항까지의 합은 $S_{10} = \\dfrac{10\\{2 \\times 8 + 9(-2)\\}}{2} = 5(-2) = -10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값이 같고 부호가 반대인 두 항 조건으로 등차수열의 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_3+a_7=2a_5=0$으로 $a_5=0$과 공차를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_3+a_7=0$에서 $a_5=0$, 공차 $d=-2$를 구해 $S_{10}$을 계산한다.",
    "level": "중",
    "primaryMethod": "$a_3+a_7=0$에서 $a_5=0$, 공차 $d=-2$를 구해 $S_{10}$을 계산한다.",
    "decisiveStep": "$a_5 = 0$과 $a_1 = 8$로 $d = -2$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "등차중항"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "등차수열",
        "등차중항"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": null,
    "category": "등비수열의 합",
    "tags": [
      "등비수열의 합"
    ],
    "content": "공비가 양수인 등비수열 $\\{a_n\\}$에서 $a_1 + a_4 = 18$, $a_3 + a_6 = 72$일 때, 수열 $\\{a_n\\}$의 첫째항부터 제$5$항까지의 합은? [4.4점]",
    "choices": [
      "$30$",
      "$62$",
      "$94$",
      "$126$",
      "$158$"
    ],
    "answer": "②",
    "solution": "공비를 $r$ ($r > 0$)이라 하면 $a_3 + a_6 = r^2(a_1 + a_4)$이므로 $72 = 18r^2 \\implies r^2 = 4$, 즉 $r = 2$이다.\n$a_1(1 + r^3) = 18$에서 $9a_1 = 18$이므로 $a_1 = 2$이다.\n따라서 $S_5 = \\dfrac{2(2^5 - 1)}{2 - 1} = 2 \\times 31 = 62$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 두 항의 합 관계로 공비와 첫째항을 구해 부분합을 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$r^2 = 4$에서 양수 공비 $r=2$를 구해 $S_5$를 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 식의 비로 공비 $r=2$를 구하고 등비수열 합 공식에 대입한다.",
    "level": "중",
    "primaryMethod": "두 식의 비로 공비 $r=2$를 구하고 등비수열 합 공식에 대입한다.",
    "decisiveStep": "$a_1(1+2^3)=18$에서 $a_1=2$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "등비수열의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "등비수열"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": null,
    "category": "수열의 합",
    "tags": [
      "수열의 합"
    ],
    "content": "함수 $f(x)$가 $f(1) = 150$, $f(2) = 250$, $f(11) = 1200$, $f(12) = 1500$을 만족시킬 때,\n$$\\sum_{k=1}^{10} f(k+2) - \\sum_{k=3}^{12} f(k-2)$$\n의 값은? [4.3점]",
    "choices": [
      "$2000$",
      "$2100$",
      "$2200$",
      "$2300$",
      "$2400$"
    ],
    "answer": "④",
    "solution": "$\\displaystyle\\sum_{k=1}^{10} f(k+2) = f(3) + f(4) + \\cdots + f(12)$이고,\n$\\displaystyle\\sum_{k=3}^{12} f(k-2) = f(1) + f(2) + f(3) + \\cdots + f(10)$이다.\n두 식을 빼면 $f(3) + \\cdots + f(10)$이 모두 소거되므로\n$\\{f(11) + f(12)\\} - \\{f(1) + f(2)\\} = (1200 + 1500) - (150 + 250) = 2300$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마의 인덱스 평행이동을 통해 겹치는 항을 소거하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 합의 전개식에서 $f(3)\\sim f(10)$을 소거한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 시그마의 인덱스 범위를 맞추어 겹치는 항을 소거한다.",
    "level": "중",
    "primaryMethod": "두 시그마의 인덱스 범위를 맞추어 겹치는 항을 소거한다.",
    "decisiveStep": "남는 네 항 $f(11)+f(12)-f(1)-f(2)$를 정확히 추출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호",
      "l4": "시그마의 인덱스 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "함수",
        "수열의합"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "수열의합"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": null,
    "category": "원리합계",
    "tags": [
      "원리합계"
    ],
    "content": "매년 말에 $3$만 원씩 $1$년마다 연이율 $5\\%$의 복리로 $10$회 적립할 때, $10$년 말의 적립금의 원리합계는? (단, $1.05^{10} = 1.6$으로 계산한다.) [4.5점]",
    "choices": [
      "$36$만 원",
      "$37.8$만 원",
      "$38.4$만 원",
      "$39.6$만 원",
      "$40.2$만 원"
    ],
    "answer": "①",
    "solution": "매년 말 적립(기말불)이므로 $10$년 말 원리합계는 첫째항이 $3$, 공비가 $1.05$, 항수가 $10$인 등비수열의 합이다.\n$\\dfrac{3(1.05^{10} - 1)}{1.05 - 1} = \\dfrac{3 \\times 0.6}{0.05} = 3 \\times 12 = 36$(만 원)이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기말불 적립금의 원리합계를 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기말불 공식에 첫째항 $3$과 $1.05^{10}=1.6$을 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기말불 원리합계 공식에 대입해 계산한다.",
    "level": "중",
    "primaryMethod": "기말불 원리합계 공식에 대입해 계산한다.",
    "decisiveStep": "$\\frac{3\\times 0.6}{0.05} = 36$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "등비수열"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열",
        "합"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등비수열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": null,
    "category": "수학적 귀납법",
    "tags": [
      "수학적 귀납법"
    ],
    "content": "$n \\ge m_0$인 모든 자연수 $n$에 대하여 부등식\n$$2^n > n^2 + 3 \\quad \\cdots\\cdots (*)$$\n이 성립함을 수학적 귀납법으로 증명한 것이다.<div class=\"box-content\">(i) $n = m_0$일 때, $(*)$에서 $($좌변$) = a$, $($우변$) = b$이므로 성립한다.<br>(ii) $n = k$ ($k \\ge m_0$)일 때 $(*)$이 성립한다고 가정하면 $2^k > k^2 + 3$이다.<br>$n = k + 1$일 때 $2^{k+1} = 2 \\times 2^k > f(k)$이고,<br>$f(k) - g(k) = (k - 1)^2 + 1 > 0$이므로 $2^{k+1} > f(k) > g(k)$이다.<br>따라서 $n = k + 1$일 때도 $(*)$이 성립한다.</div><br>(단, $m_0$는 $(*)$이 모든 자연수 $n \\ge m_0$에서 성립하게 하는 가장 작은 자연수이고, $f(k) = 2k^2 + 6$, $g(k) = (k+1)^2 + 3$이다.)<br>위의 과정에서 $m_0 + a + b + f(1) + g(1)$의 값은? [4.7점]",
    "choices": [
      "$76$",
      "$78$",
      "$80$",
      "$82$",
      "$84$"
    ],
    "answer": "③",
    "solution": "$n = 4$일 때 $2^4 = 16 < 4^2 + 3 = 19$이므로 성립하지 않는다.\n$n = 5$일 때 $2^5 = 32 > 5^2 + 3 = 28$이므로 $m_0 = 5$, $a = 32$, $b = 28$이다.\n또한 $f(1) = 2(1)^2 + 6 = 8$, $g(1) = (1+1)^2 + 3 = 7$이므로\n$m_0 + a + b + f(1) + g(1) = 5 + 32 + 28 + 8 + 7 = 80$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부등식의 귀납법 증명에서 시작 자연수 $m_0$와 양변 식을 찾는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n=4$에서 거짓, $n=5$에서 참임을 확인해 $m_0=5$를 확정한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식이 성립하는 최소 자연수 $m_0=5$와 $a, b, f(1), g(1)$을 구한다.",
    "level": "상",
    "primaryMethod": "부등식이 성립하는 최소 자연수 $m_0=5$와 $a, b, f(1), g(1)$을 구한다.",
    "decisiveStep": "$n=4$일 때 $16 < 19$이므로 $m_0=5$임을 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "부등식의 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부등식",
        "수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "수학적귀납법"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": null,
    "category": "수열의 귀납적 정의",
    "tags": [
      "수열의 귀납적 정의"
    ],
    "content": "수열 $\\{a_n\\}$이 다음 조건을 만족시킨다.<div class=\"box-content\">(가) $a_1 = \\sqrt{3}$<br>(나) $a_{n+1} = a_n + \\dfrac{1}{\\sqrt{n+2} + \\sqrt{n+3}}$ ($n = 1, 2, 3, \\cdots$)</div><br>이때 $a_{79}$의 값은? [4.6점]",
    "choices": [
      "$7$",
      "$\\sqrt{79}$",
      "$8$",
      "$\\sqrt{83}$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "분모를 유리화하면 $a_{n+1} - a_n = \\sqrt{n+3} - \\sqrt{n+2}$이다.\n$n = 1$부터 $78$까지 변끼리 더하면\n$a_{79} - a_1 = \\sum_{k=1}^{78}(\\sqrt{k+3} - \\sqrt{k+2}) = \\sqrt{81} - \\sqrt{3} = 9 - \\sqrt{3}$이다.\n따라서 $a_{79} = \\sqrt{3} + (9 - \\sqrt{3}) = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계차수열의 분모를 유리화해 망원합으로 일반항을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 후 $n=1$부터 $78$까지 축차대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 유리화 후 축차대입법으로 $a_{79}$를 구한다.",
    "level": "중",
    "primaryMethod": "분모의 유리화 후 축차대입법으로 $a_{79}$를 구한다.",
    "decisiveStep": "$a_{79} = \\sqrt{3} + (\\sqrt{81}-\\sqrt{3}) = 9$로 정리하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "계차와 망원합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [
      "H15-M1-10-SEQUENCE_SUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "수열의합"
      ],
      "condition": []
    },
    "hold": ""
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
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": null,
    "category": "수열의 합",
    "tags": [
      "수열의 합"
    ],
    "content": "어느 회사의 부부 동반 모임에 참석한 사람들은 서로 악수를 할 때 다음 규칙을 따른다고 한다.<div class=\"box-content\">(가) 부부끼리는 악수하지 않는다.<br>(나) 부부가 아닌 사람끼리는 반드시 한 번씩 악수한다.</div><br>$n$쌍의 부부가 모인 모임에서 이루어진 악수의 총 횟수를 $a_n$이라 할 때, $\\displaystyle\\sum_{k=1}^{15} \\dfrac{2}{a_{k+1}} = \\dfrac{q}{p}$이다. 서로소인 두 자연수 $p, q$에 대하여 $p + q$의 값은? [4.8점]",
    "choices": [
      "$29$",
      "$31$",
      "$33$",
      "$35$",
      "$37$"
    ],
    "answer": "②",
    "solution": "$n$쌍의 부부, 즉 $2n$명 중 $2$명을 택하는 전체 경우의 수 $\\dfrac{2n(2n-1)}{2} = n(2n-1)$에서 부부끼리 악수하는 $n$회를 빼면\n$a_n = 2n^2 - n - n = 2n(n - 1)$이다.\n따라서 $a_{k+1} = 2(k + 1)k$이므로 $\\dfrac{2}{a_{k+1}} = \\dfrac{1}{k(k+1)} = \\dfrac{1}{k} - \\dfrac{1}{k+1}$이다.\n그러므로 $\\displaystyle\\sum_{k=1}^{15} \\dfrac{2}{a_{k+1}} = 1 - \\dfrac{1}{16} = \\dfrac{15}{16}$이고, $p + q = 16 + 15 = 31$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "악수 횟수를 수열 $a_n$으로 세운 뒤 역수 합을 부분분수로 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_n = 2n(n-1)$을 구해 $a_{k+1}$에 대입한 뒤 망원소거한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 악수 횟수에서 부부 쌍을 제외해 $a_n$을 구하고 부분분수로 합한다.",
    "level": "상",
    "primaryMethod": "전체 악수 횟수에서 부부 쌍을 제외해 $a_n$을 구하고 부분분수로 합한다.",
    "decisiveStep": "$a_{k+1} = 2k(k+1)$에서 $\\frac{2}{a_{k+1}} = \\frac{1}{k} - \\frac{1}{k+1}$을 도출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열",
        "수열의합"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "부분분수",
        "수열의합"
      ],
      "condition": [
        "자연수"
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
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": null,
    "category": "로그부등식",
    "tags": [
      "로그부등식"
    ],
    "content": "[서술형 1] 부등식 $\\log_3(x - 2) + \\log_3(x + 4) \\le 3$을 푸시오. [4점]",
    "choices": [],
    "answer": "$2 < x \\le 5$",
    "solution": "진수 조건에서 $x - 2 > 0$이고 $x + 4 > 0$이므로 $x > 2$이다.\n주어진 부등식은 $\\log_3\\{(x - 2)(x + 4)\\} \\le \\log_3 27$이고 밑 $3 > 1$이므로\n$(x - 2)(x + 4) \\le 27 \\implies x^2 + 2x - 35 \\le 0 \\implies (x + 7)(x - 5) \\le 0$에서 $-7 \\le x \\le 5$이다.\n진수 조건 $x > 2$와 연립하면 구하는 해는 $2 < x \\le 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 합으로 주어진 로그부등식을 푸는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 이차부등식 해의 공통 범위를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건과 이차부등식의 해를 교집합한다.",
    "level": "중",
    "primaryMethod": "진수 조건과 이차부등식의 해를 교집합한다.",
    "decisiveStep": "진수 조건 $x > 2$를 반영해 $2 < x \\le 5$로 답을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "진수 조건과 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "부등식"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": null,
    "category": "사인법칙",
    "tags": [
      "사인법칙"
    ],
    "content": "[서술형 2] 삼각형 $\\mathrm{ABC}$에서 $a = 4\\sqrt{3}$, $b = 4$, $A = 60^\\circ$일 때, $\\angle\\mathrm{B}$의 크기를 구하시오. [5점]",
    "choices": [],
    "answer": "$30^\\circ$",
    "solution": "사인법칙에 의하여 $\\dfrac{b}{\\sin B} = \\dfrac{a}{\\sin A}$이므로\n$\\sin B = \\dfrac{b\\sin A}{a} = \\dfrac{4 \\times \\sin 60^\\circ}{4\\sqrt{3}} = \\dfrac{4 \\times \\frac{\\sqrt{3}}{2}}{4\\sqrt{3}} = \\dfrac{1}{2}$이다.\n$b = 4 < 4\\sqrt{3} = a$이므로 $B < A = 60^\\circ$이다.\n따라서 $B = 30^\\circ$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙으로 각을 구할 때 변의 대소로 예각·둔각을 판별하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sin B = \\frac{1}{2}$에서 $b<a \\implies B < 60^\\circ$임을 서술한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인법칙으로 $\\sin B$를 구하고 대변의 대소 관계로 각을 확정한다.",
    "level": "중",
    "primaryMethod": "사인법칙으로 $\\sin B$를 구하고 대변의 대소 관계로 각을 확정한다.",
    "decisiveStep": "$b < a$이므로 $B = 150^\\circ$가 불가능함을 밝히는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "변·각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "변",
        "각"
      ],
      "goal": [
        "각"
      ],
      "method": [
        "사인법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": null,
    "category": "수열의 합",
    "tags": [
      "수열의 합"
    ],
    "content": "[서술형 3] 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = 2n^2 + 3n$일 때, $\\displaystyle\\sum_{k=1}^{10} \\dfrac{4}{a_k a_{k+1}} = \\dfrac{q}{p}$를 만족시키는 서로소인 자연수 $p, q$에 대하여 $p - q$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$37$",
    "solution": "$n = 1$일 때 $a_1 = S_1 = 5$이고, $n \\ge 2$일 때 $a_n = S_n - S_{n-1} = (2n^2 + 3n) - \\{2(n-1)^2 + 3(n-1)\\} = 4n + 1$이다. ($n=1$일 때도 성립)\n따라서 $\\dfrac{4}{a_k a_{k+1}} = \\dfrac{4}{(4k+1)(4k+5)} = \\dfrac{1}{4k+1} - \\dfrac{1}{4k+5}$이다.\n$\\displaystyle\\sum_{k=1}^{10} \\left(\\dfrac{1}{4k+1} - \\dfrac{1}{4k+5}\\right) = \\dfrac{1}{5} - \\dfrac{1}{45} = \\dfrac{8}{45}$이다.\n$8$과 $45$는 서로소이므로 $p = 45, q = 8$이고, $p - q = 37$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n$에서 $a_n$을 구한 뒤 부분분수로 망원급수를 계산하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 $a_n = 4n+1$을 도출한 뒤 부분분수 소거를 수행한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$S_n - S_{n-1}$로 $a_n$을 구하고 부분분수로 분해해 합한다.",
    "level": "중",
    "primaryMethod": "$S_n - S_{n-1}$로 $a_n$을 구하고 부분분수로 분해해 합한다.",
    "decisiveStep": "$\\frac{1}{5} - \\frac{1}{45} = \\frac{8}{45}$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [
      "H15-M1-08-ARITHMETIC_SEQUENCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "수열의합"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "수열의합",
        "부분분수"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": null,
    "category": "수열의 합",
    "tags": [
      "수열의 합"
    ],
    "content": "[서술형 4] 다음 식의 값을 구하는 과정과 함께 답을 쓰시오. [6점]\n$$1 \\times 3 + (1 + 3) \\times 5 + (1 + 3 + 5) \\times 7 + \\cdots + (1 + 3 + 5 + \\cdots + 19) \\times 21$$",
    "choices": [],
    "answer": "$6435$",
    "solution": "제$k$항 ($1 \\le k \\le 10$)은 첫째항부터 $k$개의 홀수의 합에 $(2k+1)$을 곱한 것이다.\n$1 + 3 + 5 + \\cdots + (2k - 1) = k^2$이므로 제$k$항은 $k^2(2k + 1) = 2k^3 + k^2$이다.\n따라서 구하는 합은\n$\\displaystyle\\sum_{k=1}^{10}(2k^3 + k^2) = 2\\left(\\dfrac{10 \\times 11}{2}\\right)^2 + \\dfrac{10 \\times 11 \\times 21}{6} = 2 \\times 3025 + 385 = 6050 + 385 = 6435$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "괄호 안의 홀수 합을 $k^2$으로 정리해 거듭제곱의 합으로 계산하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 $a_k = k^2(2k+1)$을 구해 $\\sum k^3, \\sum k^2$ 공식을 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 항의 일반항을 $k^2(2k+1)$로 나타낸 뒤 거듭제곱의 합 공식을 사용한다.",
    "level": "중",
    "primaryMethod": "각 항의 일반항을 $k^2(2k+1)$로 나타낸 뒤 거듭제곱의 합 공식을 사용한다.",
    "decisiveStep": "$k=1$부터 $k=10$까지임을 $19 = 2(10)-1$에서 확인하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "자연수의 거듭제곱의 합",
      "l4": "거듭제곱의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열의합"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "거듭제곱합"
      ],
      "condition": []
    },
    "hold": ""
  }
];
