window.examTitle = "20_매산고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "20_매산고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "20_매산고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/20_매산고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 20,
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
    "sourceQuestionNo": 1,
    "displayNo": 1,
    "sourceOrdinal": 1,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "아래 삼각형 $\\mathrm{ABC}$와 같이 $\\overline{\\mathrm{AB}} = 4\\sqrt{3}$, $\\angle\\mathrm{C} = \\dfrac{\\pi}{3}$일 때, 삼각형 $\\mathrm{ABC}$의 외접원의 넓이는?\n<svg viewBox=\"0 0 240 165\" width=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"105,30 45,130 195,130\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><text x=\"102\" y=\"22\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"31\" y=\"137\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"200\" y=\"137\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"48\" y=\"80\" font-size=\"11\" font-family=\"sans-serif\">4√3</text><text x=\"160\" y=\"122\" font-size=\"11\" font-family=\"serif\" fill=\"#dc2626\">π/3</text></svg>",
    "choices": [
      "$8\\pi$",
      "$10\\pi$",
      "$12\\pi$",
      "$16\\pi$",
      "$20\\pi$"
    ],
    "answer": "④",
    "solution": "외접원의 반지름을 $R$이라 하면 사인법칙에 의해 $2R = \\dfrac{4\\sqrt{3}}{\\sin\\frac{\\pi}{3}} = \\dfrac{4\\sqrt{3}}{\\frac{\\sqrt{3}}{2}} = 8$이므로 $R = 4$이다.\n따라서 외접원의 넓이는 $\\pi R^2 = 16\\pi$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "변 AB=4√3과 대각 C=π/3이 주어진 삼각형 ABC를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙으로 $R=4$를 구해 원의 넓이를 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$R = 4$에서 외접원 넓이 $16\\pi$를 구하는 단계",
    "level": "하",
    "primaryMethod": "사인법칙 $\\frac{c}{\\sin C} = 2R$로 외접원의 반지름을 구한다.",
    "decisiveStep": "$R = 4$에서 외접원 넓이 $16\\pi$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "외접원의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "사인법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": 2,
    "displayNo": 2,
    "sourceOrdinal": 2,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "등차수열 $\\{a_n\\}$이 $a_1 = -4$, $a_5 = 12$일 때, 첫째항부터 제$5$항까지의 합 $S_5$는?",
    "choices": [
      "$15$",
      "$20$",
      "$25$",
      "$30$",
      "$35$"
    ],
    "answer": "②",
    "solution": "$S_5 = \\dfrac{5(a_1 + a_5)}{2} = \\dfrac{5(-4 + 12)}{2} = 20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 합 공식 직접 적용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "첫째항과 끝항을 합 공식에 바로 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{5(-4+12)}{2} = 20$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "등차수열의 합 공식 $S_n = \\frac{n(a_1 + a_n)}{2}$을 적용한다.",
    "decisiveStep": "$\\frac{5(-4+12)}{2} = 20$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "첫째항과 끝항"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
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
        "등차수열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "$a_3 = 16$, $a_6 = -128$을 만족시키는 등비수열 $\\{a_n\\}$에서 $1024$는 제 몇 항인가?",
    "choices": [
      "제$6$항",
      "제$7$항",
      "제$8$항",
      "제$10$항",
      "제$9$항"
    ],
    "answer": "⑤",
    "solution": "공비를 $r$이라 하면 $r^3 = \\dfrac{a_6}{a_3} = \\dfrac{-128}{16} = -8 \\implies r = -2$이다.\n$a_3 = a_1(-2)^2 = 4a_1 = 16$이므로 $a_1 = 4$이다.\n$4(-2)^{n-1} = 1024 \\implies (-2)^{n-1} = 256 = (-2)^8$이므로 $n - 1 = 8$, 즉 $n = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 항 번호 구하기 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$r=-2, a_1=4$를 구해 $4(-2)^{n-1} = 1024$를 푼다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(-2)^{n-1} = 256 = (-2)^8$에서 $n = 9$를 구하는 단계",
    "level": "하",
    "primaryMethod": "$a_6 / a_3 = r^3$으로 공비 $r = -2$를 구하고 일반항 방정식을 푼다.",
    "decisiveStep": "$(-2)^{n-1} = 256 = (-2)^8$에서 $n = 9$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "일반항과 항 번호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": 4,
    "displayNo": 4,
    "sourceOrdinal": 4,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "$\\displaystyle\\sum_{k=4}^{9} \\dfrac{2}{(2k - 1)(2k + 1)}$의 값은?",
    "choices": [
      "$\\dfrac{12}{133}$",
      "$\\dfrac{14}{133}$",
      "$\\dfrac{16}{133}$",
      "$\\dfrac{6}{133}$",
      "$\\dfrac{18}{133}$"
    ],
    "answer": "①",
    "solution": "부분분수 분해 $\\dfrac{2}{(2k-1)(2k+1)} = \\dfrac{1}{2k-1} - \\dfrac{1}{2k+1}$을 적용하면\n$$\\sum_{k=4}^{9} \\left(\\dfrac{1}{2k-1} - \\dfrac{1}{2k+1}\\right) = \\dfrac{1}{7} - \\dfrac{1}{19} = \\dfrac{12}{133}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분분수 소거합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부분분수 분해 후 $k=4$의 첫 항과 $k=9$의 끝 항만 남긴다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{7} - \\frac{1}{19} = \\frac{12}{133}$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "부분분수 분해로 소거한 뒤 $\\frac{1}{7} - \\frac{1}{19}$을 통분한다.",
    "decisiveStep": "$\\frac{1}{7} - \\frac{1}{19} = \\frac{12}{133}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "부분분수"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$0 \\le x < 2\\pi$일 때, 부등식 $\\sqrt{3} - 2\\sin x < 0$의 해는?",
    "choices": [
      "$\\dfrac{\\pi}{6} < x < \\dfrac{5\\pi}{6}$",
      "$\\dfrac{\\pi}{4} < x < \\dfrac{3\\pi}{4}$",
      "$\\dfrac{\\pi}{3} < x < \\dfrac{2\\pi}{3}$",
      "$0 \\le x < \\dfrac{\\pi}{3}$ 또는 $\\dfrac{2\\pi}{3} < x < 2\\pi$",
      "$\\dfrac{4\\pi}{3} < x < \\dfrac{5\\pi}{3}$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{3} - 2\\sin x < 0 \\iff \\sin x > \\dfrac{\\sqrt{3}}{2}$이다.\n$0 \\le x < 2\\pi$에서 사인함수의 그래프를 이용하면 해는 $\\dfrac{\\pi}{3} < x < \\dfrac{2\\pi}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기본 삼각부등식 풀이 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sin x > \\frac{\\sqrt{3}}{2}$을 만족하는 구간을 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{\\pi}{3} < x < \\frac{2\\pi}{3}$를 확정하는 단계",
    "level": "하",
    "primaryMethod": "$\\sin x > \\frac{\\sqrt{3}}{2}$의 해를 $[0, 2\\pi)$에서 구한다.",
    "decisiveStep": "$\\frac{\\pi}{3} < x < \\frac{2\\pi}{3}$를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각부등식",
      "l4": "특수각 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부등식"
      ],
      "goal": [
        "해"
      ],
      "method": [
        "삼각부등식"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "아래 그림과 같이 $\\overline{\\mathrm{AB}} = 2k$, $\\overline{\\mathrm{BC}} = 2k + 1$, $\\angle\\mathrm{B} = \\dfrac{\\pi}{6}$인 삼각형 $\\mathrm{ABC}$의 넓이를 $S_k$라 하자. $\\displaystyle\\sum_{k=1}^{4} S_k$의 값은?\n<svg viewBox=\"0 0 250 155\" width=\"230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"105,35 40,125 215,125\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><text x=\"102\" y=\"27\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"27\" y=\"132\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"220\" y=\"132\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"53\" y=\"75\" font-size=\"11\" font-family=\"serif\">2k</text><text x=\"115\" y=\"142\" font-size=\"11\" font-family=\"serif\">2k+1</text><text x=\"64\" y=\"118\" font-size=\"11\" font-family=\"serif\" fill=\"#dc2626\">π/6</text></svg>",
    "choices": [
      "$35$",
      "$38$",
      "$40$",
      "$42$",
      "$45$"
    ],
    "answer": "①",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이는 $S_k = \\dfrac{1}{2}(2k)(2k + 1)\\sin\\dfrac{\\pi}{6} = \\dfrac{k(2k + 1)}{2} = k^2 + \\dfrac{k}{2}$이다.\n$S_1 = \\dfrac{3}{2}$, $S_2 = 5$, $S_3 = \\dfrac{21}{2}$, $S_4 = 18$이므로\n$$\\sum_{k=1}^{4} S_k = \\dfrac{3}{2} + 5 + \\dfrac{21}{2} + 18 = 12 + 23 = 35$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "두 변 2k, 2k+1과 끼인각 π/6이 주어진 삼각형 ABC를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 $S_k = \\frac{k(2k+1)}{2}$를 구해 $k=1\\sim 4$까지 합한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$S_k = \\frac{k(2k+1)}{2}$를 구해 $k=1\\sim 4$의 합 $35$를 계산하는 단계",
    "level": "중하",
    "primaryMethod": "삼각형 넓이 공식으로 $S_k$를 구한 뒤 시그마 합을 계산한다.",
    "decisiveStep": "$S_k = \\frac{k(2k+1)}{2}$를 구해 $k=1\\sim 4$의 합 $35$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "수열의 합과의 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-10-SEQUENCE_SUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "삼각형"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "삼각형넓이공식",
        "거듭제곱합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "모든 자연수 $n$에 대하여 명제 $p(n)$이 다음 조건을 만족시킬 때, 다음 중 반드시 참인 것은?\n(가) $p(1)$이 참이다.\n(나) $p(n)$이 참이면 $p(2n)$도 참이다.\n(다) $p(n)$이 참이면 $p(5n)$도 참이다.",
    "choices": [
      "$p(15)$",
      "$p(24)$",
      "$p(75)$",
      "$p(200)$",
      "$p(300)$"
    ],
    "answer": "④",
    "solution": "$p(1)$이 참이고 $2$배, $5$배 연산을 반복할 수 있으므로 음이 아닌 정수 $a, b$에 대하여 $p(2^a \\cdot 5^b)$는 모두 참이다.\n소인수분해하면 $15 = 3 \\cdot 5$, $24 = 2^3 \\cdot 3$, $75 = 3 \\cdot 5^2$, $200 = 2^3 \\cdot 5^2$, $300 = 2^2 \\cdot 3 \\cdot 5^2$이므로 $2$와 $5$만을 소인수로 갖는 것은 $p(200)$뿐이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "귀납적 명제 전파 조건 판별 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선택지를 소인수분해하여 $2^a \\cdot 5^b$ 꼴인 것을 찾는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$200 = 2^3 \\cdot 5^2$만 $2$와 $5$의 곱으로 이루어짐을 판별하는 단계",
    "level": "중하",
    "primaryMethod": "조건 (가), (나), (다)로부터 $2^a \\cdot 5^b$ 꼴의 자연수만 반드시 참임을 파악한다.",
    "decisiveStep": "$200 = 2^3 \\cdot 5^2$만 $2$와 $5$의 곱으로 이루어짐을 판별하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "명제의 참·거짓"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열"
      ],
      "goal": [
        "성질"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "아래 그림과 같이 $\\angle\\mathrm{PAB} = \\angle\\mathrm{PAC} = 90^\\circ$, $\\overline{\\mathrm{PA}} = 6$인 사면체 $\\mathrm{PABC}$에 대하여 $\\angle\\mathrm{ABP} = 30^\\circ$, $\\angle\\mathrm{ACP} = 45^\\circ$, $\\angle\\mathrm{BAC} = 30^\\circ$일 때, 선분 $\\mathrm{BC}$의 길이는?\n<svg viewBox=\"0 0 250 185\" width=\"230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"75,25 75,135 205,145\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><polygon points=\"75,25 75,135 130,100\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"100\" x2=\"205\" y2=\"145\" stroke=\"#dc2626\" stroke-width=\"1.6\"/><rect x=\"75\" y=\"125\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><text x=\"72\" y=\"19\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">P</text><text x=\"62\" y=\"143\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"210\" y=\"152\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"133\" y=\"96\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"55\" y=\"84\" font-size=\"11\" font-family=\"sans-serif\">6</text></svg>",
    "choices": [
      "$3\\sqrt{2}$",
      "$6$",
      "$6\\sqrt{2}$",
      "$6\\sqrt{3}$",
      "$12$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{PAB}$에서 $\\overline{\\mathrm{AB}} = \\dfrac{6}{\\tan 30^\\circ} = 6\\sqrt{3}$이고,\n직각삼각형 $\\mathrm{PAC}$에서 $\\overline{\\mathrm{AC}} = \\dfrac{6}{\\tan 45^\\circ} = 6$이다.\n삼각형 $\\mathrm{ABC}$에 코사인법칙을 적용하면\n$\\overline{\\mathrm{BC}}^2 = (6\\sqrt{3})^2 + 6^2 - 2(6\\sqrt{3})(6)\\cos 30^\\circ = 108 + 36 - 108 = 36$\n따라서 $\\overline{\\mathrm{BC}} = 6$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "수직 모서리 PA를 공유하는 두 직각삼각형과 밑면 삼각형 ABC를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 직각삼각형에서 $\\overline{\\mathrm{AB}}, \\overline{\\mathrm{AC}}$를 구한 뒤 밑면 $\\triangle\\mathrm{ABC}$에 코사인법칙을 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$108 + 36 - 108 = 36$에서 $\\overline{\\mathrm{BC}} = 6$을 구하는 단계",
    "level": "중",
    "primaryMethod": "두 직각삼각형의 삼각비로 밑면 두 변을 구하고 $\\triangle\\mathrm{ABC}$에 코사인법칙을 적용한다.",
    "decisiveStep": "$108 + 36 - 108 = 36$에서 $\\overline{\\mathrm{BC}} = 6$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "입체도형과 코사인법칙"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "코사인법칙",
        "삼각비"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": 9,
    "displayNo": 9,
    "sourceOrdinal": 9,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "삼각형 $\\mathrm{ABC}$의 세 내각 $A, B, C$의 대변의 길이를 각각 $a, b, c$라 하자. 세 변의 길이 $a, b, c$가 이 순서대로 등비수열을 이루고, $\\sin A, \\sin B, \\sin C$가 이 순서대로 등차수열을 이룰 때, 삼각형 $\\mathrm{ABC}$는 어떤 삼각형인가?",
    "choices": [
      "$A = 90^\\circ$인 직각삼각형",
      "$B = 90^\\circ$인 직각삼각형",
      "$a = b \\neq c$인 이등변삼각형",
      "$b = c \\neq a$인 이등변삼각형",
      "정삼각형"
    ],
    "answer": "⑤",
    "solution": "등비중항에 의해 $b^2 = ac$이다.\n또한 사인법칙에 의해 $\\sin A : \\sin B : \\sin C = a : b : c$이므로 $a, b, c$는 등차수열도 이룬다. 즉 $2b = a + c$이다.\n$(a + c)^2 = 4b^2 = 4ac \\implies (a - c)^2 = 0 \\implies a = c$이고, $2b = 2a \\implies a = b = c$이다.\n따라서 삼각형 $\\mathrm{ABC}$는 정삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항·등차중항과 사인법칙 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙으로 $a, b, c$가 등차수열이자 등비수열임을 보여 $a=b=c$를 유도한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(a + c)^2 = 4ac$에서 $a = b = c$를 도출하는 단계",
    "level": "중",
    "primaryMethod": "사인법칙으로 $\\sin A, \\sin B, \\sin C$의 등차 조건을 변의 길이 등차 조건으로 바꾼다.",
    "decisiveStep": "$(a + c)^2 = 4ac$에서 $a = b = c$를 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "등차·등비수열과 삼각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-08-ARITHMETIC_SEQUENCE",
      "H15-M1-09-GEOMETRIC_SEQUENCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "삼각형",
        "등비수열"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "사인법칙",
        "등차중항",
        "등비중항"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "자연수 $n$에 대하여 이차방정식 $x^2 - 2nx + 2n - 4 = 0$의 두 근을 $a_n, b_n$이라 할 때, $\\displaystyle\\sum_{k=1}^{4} ({a_k}^3 + {b_k}^3)$의 값은?",
    "choices": [
      "$640$",
      "$660$",
      "$680$",
      "$700$",
      "$720$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의해 $a_k + b_k = 2k$, $a_k b_k = 2k - 4$이다.\n${a_k}^3 + {b_k}^3 = (a_k + b_k)^3 - 3a_k b_k(a_k + b_k) = 8k^3 - 6k(2k - 4) = 8k^3 - 12k^2 + 24k$\n따라서\n$$\\sum_{k=1}^{4} (8k^3 - 12k^2 + 24k) = 8(100) - 12(30) + 24(10) = 800 - 360 + 240 = 680$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 거듭제곱의 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_k^3+b_k^3$을 $k$에 대한 다항식으로 정리해 $\\sum_{k=1}^4$를 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$8\\sum k^3 - 12\\sum k^2 + 24\\sum k = 680$을 계산하는 단계",
    "level": "중",
    "primaryMethod": "곱셈공식 변형으로 ${a_k}^3 + {b_k}^3$을 $k$의 $3$차 다항식으로 나타낸다.",
    "decisiveStep": "$8\\sum k^3 - 12\\sum k^2 + 24\\sum k = 680$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "자연수의 거듭제곱의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "방정식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "거듭제곱합"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "다음은 모든 자연수 $n$에 대하여\n$$\\sum_{k=1}^{n} k^2 = \\dfrac{n(n + 1)(2n + 1)}{6} \\quad \\cdots\\cdots\\,(*)$$\n이 성립함을 수학적 귀납법으로 증명한 것이다.\n(i) $n = 1$일 때, (좌변) $= 1^2 = 1$, (우변) $= \\dfrac{1 \\cdot 2 \\cdot 3}{6} = 1$이므로 $(*)$이 성립한다.\n(ii) $n = m$일 때 $(*)$이 성립한다고 가정하면\n$$\\sum_{k=1}^{m+1} k^2 = \\dfrac{m(m + 1)(2m + 1)}{6} + \\boxed{\\text{ (가) }} = \\dfrac{(m + 1)\\{m(2m + 1) + 6(m + 1)\\}}{6} = \\dfrac{(m + 1)(m + 2)(\\boxed{\\text{ (나) }})}{6}$$\n이므로 $n = m + 1$일 때도 $(*)$이 성립한다.\n위의 (가), (나)에 알맞은 식을 각각 $f(m), g(m)$이라 할 때, $f(3) + g(4)$의 값은?",
    "choices": [
      "$25$",
      "$27$",
      "$29$",
      "$31$",
      "$33$"
    ],
    "answer": "②",
    "solution": "$n = m + 1$번째 항은 $(m + 1)^2$이므로 $f(m) = (m + 1)^2$이다.\n중괄호 안을 인수분해하면 $2m^2 + 7m + 6 = (m + 2)(2m + 3)$이므로 $g(m) = 2m + 3$이다.\n따라서 $f(3) + g(4) = 4^2 + (8 + 3) = 16 + 11 = 27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 귀납법 등식 증명 빈칸 추론 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$(m+1)^2$을 더한 뒤 $2m^2+7m+6$을 인수분해해 $f(m), g(m)$을 찾는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2m^2 + 7m + 6 = (m + 2)(2m + 3)$에서 $g(m) = 2m + 3$을 구하는 단계",
    "level": "중",
    "primaryMethod": "귀납 단계에서 공통인수 $(m+1)$을 묶고 남은 이차식을 인수분해한다.",
    "decisiveStep": "$2m^2 + 7m + 6 = (m + 2)(2m + 3)$에서 $g(m) = 2m + 3$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "거듭제곱의 합 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열"
      ],
      "goal": [
        "값"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, 모든 자연수 $n$ ($n \\ge 2$)에 대하여\n$$(S_{n+1} - S_{n-1})^2 = 4a_n a_{n+1} + 4^n$$\n이 성립한다. $a_3 = 5$일 때, $a_{10}$의 값은? (단, 모든 자연수 $n$에 대하여 $a_{n+1} > a_n$이다.)",
    "choices": [
      "$1015$",
      "$1017$",
      "$1019$",
      "$1020$",
      "$1021$"
    ],
    "answer": "⑤",
    "solution": "$S_{n+1} - S_{n-1} = a_n + a_{n+1}$이므로\n$(a_n + a_{n+1})^2 - 4a_n a_{n+1} = (a_{n+1} - a_n)^2 = 4^n$\n$a_{n+1} > a_n$이므로 $a_{n+1} - a_n = 2^n$ ($n \\ge 2$)이다.\n따라서 $a_{10} = a_3 + \\displaystyle\\sum_{k=3}^{9} 2^k = 5 + \\dfrac{8(2^7 - 1)}{2 - 1} = 5 + 1016 = 1021$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계차수열 점화식 유도 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형으로 $a_{n+1} - a_n = 2^n$을 이끌어 $a_{10}$을 구한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_{n+1} - a_n = 2^n$에서 $a_{10} = a_3 + \\sum_{k=3}^9 2^k = 1021$을 구하는 단계",
    "level": "상",
    "primaryMethod": "$(a_n + a_{n+1})^2 - 4a_n a_{n+1} = (a_{n+1} - a_n)^2$을 이용해 계차수열을 찾는다.",
    "decisiveStep": "$a_{n+1} - a_n = 2^n$에서 $a_{10} = a_3 + \\sum_{k=3}^9 2^k = 1021$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "계차수열 점화식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-09-GEOMETRIC_SEQUENCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "수열",
        "수열의합"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "계차수열",
        "등비수열"
      ],
      "condition": [
        "부등식"
      ]
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "아래 그림과 같이 $\\overline{\\mathrm{AC}} = 10$인 삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A}$의 이등분선이 변 $\\mathrm{BC}$와 만나는 점을 $\\mathrm{D}$라 하자. $\\angle\\mathrm{BAD} = \\theta$라 할 때 $\\cos\\theta = \\dfrac{7}{8}$이고, $\\triangle\\mathrm{ABD}$의 넓이 $S_1$과 $\\triangle\\mathrm{ACD}$의 넓이 $S_2$의 비가 $S_1 : S_2 = 3 : 5$이다. $\\overline{\\mathrm{AD}} : \\overline{\\mathrm{BD}} = 2 : 1$일 때, $S_2$의 값은? (단, $\\overline{\\mathrm{AD}} > \\overline{\\mathrm{AB}}$)\n<svg viewBox=\"0 0 260 170\" width=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"105,30 45,135 220,135\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"105\" y1=\"30\" x2=\"112\" y2=\"135\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"102\" y=\"22\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"31\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"225\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"108\" y=\"150\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">D</text><text x=\"168\" y=\"80\" font-size=\"11\" font-family=\"sans-serif\">10</text><text x=\"95\" y=\"65\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">θ</text></svg>",
    "choices": [
      "$5\\sqrt{15}$",
      "$6\\sqrt{15}$",
      "$10\\sqrt{3}$",
      "$8\\sqrt{15}$",
      "$10\\sqrt{15}$"
    ],
    "answer": "①",
    "solution": "$S_1 : S_2 = \\overline{\\mathrm{BD}} : \\overline{\\mathrm{DC}} = 3 : 5$이고, 각의 이등분선 정리에 의해 $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} = \\overline{\\mathrm{BD}} : \\overline{\\mathrm{DC}} = 3 : 5$이다.\n$\\overline{\\mathrm{AC}} = 10$이므로 $\\overline{\\mathrm{AB}} = 6$이다.\n$\\overline{\\mathrm{BD}} = t$, $\\overline{\\mathrm{AD}} = 2t$라 두고 $\\triangle\\mathrm{ABD}$에 코사인법칙을 적용하면\n$t^2 = 6^2 + (2t)^2 - 2 \\cdot 6 \\cdot 2t \\cdot \\dfrac{7}{8} \\implies 3t^2 - 21t + 36 = 0 \\implies t^2 - 7t + 12 = 0$\n$(t - 3)(t - 4) = 0$에서 $\\overline{\\mathrm{AD}} = 2t > \\overline{\\mathrm{AB}} = 6$이므로 $t = 4$, 즉 $\\overline{\\mathrm{AD}} = 8$이다.\n$\\sin\\theta = \\sqrt{1 - \\left(\\dfrac{7}{8}\\right)^2} = \\dfrac{\\sqrt{15}}{8}$이므로 $S_1 = \\dfrac{1}{2} \\cdot 6 \\cdot 8 \\cdot \\dfrac{\\sqrt{15}}{8} = 3\\sqrt{15}$이고, $S_2 = \\dfrac{5}{3} S_1 = 5\\sqrt{15}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC와 각 A의 이등분선 AD, 각 θ를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각의 이등분선 정리로 $\\overline{\\mathrm{AB}}=6$을 구한 뒤 코사인법칙으로 $\\overline{\\mathrm{AD}}=8$을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$t^2 - 7t + 12 = 0$에서 $\\overline{\\mathrm{AD}} > \\overline{\\mathrm{AB}}$ 조건으로 $t=4$를 선택하는 단계",
    "level": "중상",
    "primaryMethod": "넓이 비와 각의 이등분선 정리로 $\\overline{\\mathrm{AB}}=6$을 구하고 코사인법칙으로 $\\overline{\\mathrm{AD}}$를 구한다.",
    "decisiveStep": "$t^2 - 7t + 12 = 0$에서 $\\overline{\\mathrm{AD}} > \\overline{\\mathrm{AB}}$ 조건으로 $t=4$를 선택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "각의 이등분선과 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "코사인법칙",
        "삼각형넓이공식"
      ],
      "condition": [
        "부등식"
      ]
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "아래 그림과 같이 $\\triangle\\mathrm{ABC}$에서 변 $\\mathrm{BC}$ 위의 한 점을 $\\mathrm{D}$라 할 때, $\\overline{\\mathrm{AB}} = 4\\sqrt{6}$, $\\overline{\\mathrm{AC}} = 8$, $\\overline{\\mathrm{AD}} = 7$, $\\angle\\mathrm{C} = 60^\\circ$이다. 이때 가능한 모든 $\\overline{\\mathrm{BD}}$의 길이의 합은?\n<svg viewBox=\"0 0 260 170\" width=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"95,30 40,135 215,135\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"95\" y1=\"30\" x2=\"140\" y2=\"135\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"92\" y=\"22\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"26\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"220\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"136\" y=\"150\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">D</text><text x=\"43\" y=\"80\" font-size=\"11\" font-family=\"sans-serif\">4√6</text><text x=\"162\" y=\"80\" font-size=\"11\" font-family=\"sans-serif\">8</text><text x=\"118\" y=\"95\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#dc2626\">7</text><text x=\"180\" y=\"128\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#2563eb\">60°</text></svg>",
    "choices": [
      "$4\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$8$",
      "$8\\sqrt{3}$",
      "$12\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "$\\triangle\\mathrm{ACD}$에서 $\\overline{\\mathrm{CD}} = x$라 두고 코사인법칙을 적용하면\n$7^2 = 8^2 + x^2 - 2 \\cdot 8 \\cdot x \\cos 60^\\circ \\implies x^2 - 8x + 15 = (x - 3)(x - 5) = 0$\n이므로 $\\overline{\\mathrm{CD}} = 3$ 또는 $5$이다.\n$\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = y$ ($y > 0$)라 두고 코사인법칙을 적용하면\n$(4\\sqrt{6})^2 = 8^2 + y^2 - 2 \\cdot 8 \\cdot y \\cos 60^\\circ \\implies y^2 - 8y - 32 = 0 \\implies y = 4 + 4\\sqrt{3}$\n$3 < 5 < 4 + 4\\sqrt{3}$이므로 두 값 모두 변 $\\mathrm{BC}$ 위에 존재한다.\n따라서 가능한 모든 $\\overline{\\mathrm{BD}}$의 길이의 합은 $(y - 3) + (y - 5) = 2(4 + 4\\sqrt{3}) - 8 = 8\\sqrt{3}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC와 변 BC 위의 점 D, 주어진 변들과 각 C=60°를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\triangle\\mathrm{ACD}$와 $\\triangle\\mathrm{ABC}$에 각각 코사인법칙을 적용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(y-3)+(y-5) = 2y - 8 = 8\\sqrt{3}$을 계산하는 단계",
    "level": "상",
    "primaryMethod": "두 삼각형에 코사인법칙을 적용해 $\\overline{\\mathrm{CD}}$ 두 값과 $\\overline{\\mathrm{BC}}$를 구한다.",
    "decisiveStep": "$(y-3)+(y-5) = 2y - 8 = 8\\sqrt{3}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "이차방정식의 두 근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "코사인법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "지수함수와 로그함수",
    "tags": [
      "객관식",
      "지수함수와 로그함수"
    ],
    "content": "실수 $a$ ($a > 1$)에 대하여 $a^{\\log_9 27}$이 $27^n$ ($n = 1, 2, 3, \\dots$)이 되도록 하는 $a$를 작은 수부터 순서대로 나열할 때, $k$번째 수를 $a_k$라 하자. $\\displaystyle\\sum_{k=1}^{15} \\log_3 a_k$의 값은?",
    "choices": [
      "$210$",
      "$225$",
      "$240$",
      "$255$",
      "$270$"
    ],
    "answer": "③",
    "solution": "$\\log_9 27 = \\dfrac{3}{2}$이므로 $a^{\\frac{3}{2}} = 27^n = 3^{3n}$에서 $a = (3^{3n})^{\\frac{2}{3}} = 3^{2n}$이다.\n$a > 1$이므로 $n = 1, 2, 3, \\dots$에 대응하여 $a_k = 3^{2k}$이고, $\\log_3 a_k = 2k$이다.\n따라서 $\\displaystyle\\sum_{k=1}^{15} \\log_3 a_k = \\sum_{k=1}^{15} 2k = 2 \\cdot \\dfrac{15 \\times 16}{2} = 240$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 지수 방정식과 시그마 합 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\log_9 27 = \\frac{3}{2}$로 $a_k = 3^{2k}$를 구해 로그를 취한 뒤 합한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\log_3 a_k = 2k$를 구해 $\\sum_{k=1}^{15} 2k = 240$을 계산하는 단계",
    "level": "중",
    "primaryMethod": "$a^{3/2} = 3^{3n}$에서 $a_k = 3^{2k}$를 구해 $\\sum 2k$를 계산한다.",
    "decisiveStep": "$\\log_3 a_k = 2k$를 구해 $\\sum_{k=1}^{15} 2k = 240$을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "수열의 합과의 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-10-SEQUENCE_SUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "로그",
        "거듭제곱합"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-SEQUENCE_TERM",
    "conceptClusterKey": "H15-M1-08-SEQUENCE_TERM",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "[단답형 1] 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = 3n^2 - 7n + 5$일 때, 일반항 $a_n$을 구하시오. [4점]",
    "choices": [],
    "answer": "$a_1 = 1$, $a_n = 6n - 10$ ($n \\ge 2$)",
    "solution": "$a_1 = S_1 = 3(1)^2 - 7(1) + 5 = 1$이다.\n$n \\ge 2$일 때 $a_n = S_n - S_{n-1} = (3n^2 - 7n + 5) - \\{3(n - 1)^2 - 7(n - 1) + 5\\} = 6n - 10$이다.\n$n = 1$일 때 $6(1) - 10 = -4 \\neq a_1$이므로 $a_1 = 1$, $a_n = 6n - 10$ ($n \\ge 2$)이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n$으로 일반항 $a_n$을 구하는 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상수항이 $0$이 아니므로 $n=1$과 $n\\ge 2$를 분리해 답한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n=1$일 때 $a_1 = 1$과 $n \\ge 2$일 때 $a_n = 6n - 10$을 구분하는 단계",
    "level": "하",
    "primaryMethod": "$a_1 = S_1$과 $n \\ge 2$에서의 $S_n - S_{n-1}$을 분리하여 표기한다.",
    "decisiveStep": "$n=1$일 때 $a_1 = 1$과 $n \\ge 2$일 때 $a_n = 6n - 10$을 구분하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "제2항부터 등차수열"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열의합"
      ],
      "goal": [
        "일반항"
      ],
      "method": [
        "수열의합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "[단답형 2] $\\pi < x < \\dfrac{3}{2}\\pi$에서 방정식 $2\\sin^2 x - 3\\sin x\\cos x - 2\\cos^2 x = 0$을 만족시키는 $x$에 대하여 $\\sin^2 x - \\cos^2 x$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{3}{5}$",
    "solution": "주어진 방정식을 인수분해하면 $(2\\sin x + \\cos x)(\\sin x - 2\\cos x) = 0$이다.\n$\\pi < x < \\dfrac{3}{2}\\pi$이므로 $\\sin x < 0$, $\\cos x < 0$이고, 따라서 $2\\sin x + \\cos x < 0$이다.\n그러므로 $\\sin x = 2\\cos x$, 즉 $\\tan x = 2$이다.\n$\\sin^2 x + \\cos^2 x = 1$에 $\\sin x = 2\\cos x$를 대입하면 $5\\cos^2 x = 1 \\implies \\cos^2 x = \\dfrac{1}{5}$, $\\sin^2 x = \\dfrac{4}{5}$이다.\n따라서 $\\sin^2 x - \\cos^2 x = \\dfrac{4}{5} - \\dfrac{1}{5} = \\dfrac{3}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식 인수분해와 삼각함수 상호관계 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 제$3$사분면 부호 조건으로 $\\sin x = 2\\cos x$를 확정한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin x = 2\\cos x$를 $\\sin^2 x + \\cos^2 x = 1$에 대입해 $\\cos^2 x = \\frac{1}{5}$을 구하는 단계",
    "level": "중",
    "primaryMethod": "동차 이차식을 인수분해하고 사분면 부호 조건으로 유효한 근을 선택한다.",
    "decisiveStep": "$\\sin x = 2\\cos x$를 $\\sin^2 x + \\cos^2 x = 1$에 대입해 $\\cos^2 x = \\frac{1}{5}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식",
      "l4": "삼각함수의 상호관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "방정식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각방정식",
        "삼각함수의상호관계"
      ],
      "condition": [
        "범위",
        "부호"
      ]
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "[단답형 3] 아래 그림과 같이 $\\overline{\\mathrm{AD}} = 6$, $\\overline{\\mathrm{BC}} = 4$, $\\overline{\\mathrm{CD}} = 2(1 + \\sqrt{3})$, $\\angle\\mathrm{BCD} = 30^\\circ$, $\\angle\\mathrm{ADC} = 105^\\circ$인 사각형 $\\mathrm{ABCD}$의 넓이가 $a + b\\sqrt{3} + c\\sqrt{6}$이다. $a + b + c$의 값을 구하시오. (단, $a, b, c$는 유리수이다.) [6점]\n<svg viewBox=\"0 0 280 180\" width=\"260\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"40,45 140,80 245,140 85,140\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><text x=\"27\" y=\"45\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"142\" y=\"75\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"250\" y=\"145\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"73\" y=\"152\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"48\" y=\"102\" font-size=\"11\" font-family=\"sans-serif\">6</text><text x=\"195\" y=\"105\" font-size=\"11\" font-family=\"sans-serif\">4</text><text x=\"145\" y=\"156\" font-size=\"11\" font-family=\"sans-serif\">2(1+√3)</text><text x=\"210\" y=\"134\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#dc2626\">30°</text><text x=\"86\" y=\"132\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#2563eb\">105°</text></svg>",
    "choices": [],
    "answer": "$7$",
    "solution": "점 $\\mathrm{B}$에서 변 $\\mathrm{CD}$에 내린 수선의 발을 $\\mathrm{F}$라 하면 $\\triangle\\mathrm{BCF}$에서 $\\overline{\\mathrm{BF}} = 4\\sin 30^\\circ = 2$, $\\overline{\\mathrm{FC}} = 4\\cos 30^\\circ = 2\\sqrt{3}$이다.\n따라서 $\\overline{\\mathrm{DF}} = 2(1 + \\sqrt{3}) - 2\\sqrt{3} = 2$이므로 직각삼각형 $\\mathrm{BDF}$는 직각이등변삼각형이고, $\\overline{\\mathrm{BD}} = 2\\sqrt{2}$, $\\angle\\mathrm{BDC} = 45^\\circ$이다.\n그러므로 $\\angle\\mathrm{ADB} = 105^\\circ - 45^\\circ = 60^\\circ$이다.\n사각형 $\\mathrm{ABCD}$의 넓이는\n$\\triangle\\mathrm{ABD} + \\triangle\\mathrm{BCD} = \\dfrac{1}{2} \\cdot 6 \\cdot 2\\sqrt{2}\\sin 60^\\circ + \\dfrac{1}{2} \\cdot 2(1 + \\sqrt{3}) \\cdot 2 = 3\\sqrt{6} + 2 + 2\\sqrt{3}$\n따라서 $a = 2, b = 2, c = 3$이므로 $a + b + c = 7$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "사각형 ABCD의 네 변과 두 내각 30°, 105°의 배치를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수선의 발 $\\mathrm{F}$를 내려 $\\angle\\mathrm{BDC} = 45^\\circ$를 찾아 사각형을 두 삼각형으로 분할한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\angle\\mathrm{BDC} = 45^\\circ$를 분리해 $\\angle\\mathrm{ADB} = 60^\\circ$ 특수각을 얻는 단계",
    "level": "상",
    "primaryMethod": "수선 $\\overline{\\mathrm{BF}}$로 직각이등변삼각형 $\\mathrm{BDF}$를 찾아 $\\angle\\mathrm{ADB} = 60^\\circ$를 도출한다.",
    "decisiveStep": "$\\angle\\mathrm{BDC} = 45^\\circ$를 분리해 $\\angle\\mathrm{ADB} = 60^\\circ$ 특수각을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "사각형의 분할"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "사각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "삼각형넓이공식",
        "직각이등변삼각형"
      ],
      "condition": [
        "유리수"
      ]
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "[서술형 1] 함수 $f : \\{x \\mid 0 \\le x \\le 3\\} \\to \\{y \\mid 0 \\le y \\le 3\\}$는 아래 그림과 같이 네 점 $(0, 0), (1, 2), (2, \\frac{1}{2}), (2.5, 2), (3, 0)$을 차례로 선분으로 이은 그래프를 갖는다. $0 < x < 2\\pi$에서 방정식 $f(2\\cos x) - 1 = 0$의 서로 다른 실근의 개수를 $\\alpha$라 하자. $0 < x < 2\\pi$에서 방정식 $3\\cos^2 x + \\sin x - 3 = k$가 서로 다른 $\\alpha$개의 실근을 갖도록 하는 실수 $k$의 값의 범위를 구하는 과정을 서술하시오. [10점]\n<svg viewBox=\"0 0 300 185\" width=\"280\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"35\" y1=\"150\" x2=\"275\" y2=\"150\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"45\" y1=\"20\" x2=\"45\" y2=\"165\" stroke=\"#334155\" stroke-width=\"1.2\"/><polyline points=\"45,150 115,60 185,128 220,60 255,150\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"115\" y1=\"60\" x2=\"115\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"185\" y1=\"128\" x2=\"185\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"220\" y1=\"60\" x2=\"220\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><circle cx=\"115\" cy=\"60\" r=\"2.6\" fill=\"#dc2626\"/><circle cx=\"185\" cy=\"128\" r=\"2.6\" fill=\"#dc2626\"/><circle cx=\"220\" cy=\"60\" r=\"2.6\" fill=\"#dc2626\"/><text x=\"32\" y=\"163\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"33\" y=\"64\" font-size=\"11\" font-family=\"sans-serif\">2</text><text x=\"27\" y=\"132\" font-size=\"11\" font-family=\"sans-serif\">1/2</text><text x=\"112\" y=\"164\" font-size=\"11\" font-family=\"sans-serif\">1</text><text x=\"182\" y=\"164\" font-size=\"11\" font-family=\"sans-serif\">2</text><text x=\"213\" y=\"164\" font-size=\"11\" font-family=\"sans-serif\">2.5</text><text x=\"252\" y=\"164\" font-size=\"11\" font-family=\"sans-serif\">3</text></svg>",
    "choices": [],
    "answer": "$-2 < k < 0$ 또는 $0 < k < \\dfrac{1}{12}$",
    "solution": "$t = 2\\cos x$라 하면 $0 < x < 2\\pi$에서 $-2 \\le t < 2$이고, $f$의 정의역이 $[0, 3]$이므로 $0 \\le t < 2$이다.\n$[0, 2)$에서 $f(t) = 1$을 풀면\n· $[0, 1]$: $f(t) = 2t = 1 \\implies t = \\dfrac{1}{2}$\n· $[1, 2)$: $f(t) = 2 - \\dfrac{3}{2}(t - 1) = 1 \\implies t = \\dfrac{5}{3}$\n각각 $2\\cos x = \\dfrac{1}{2}, \\dfrac{5}{3}$은 $(0, 2\\pi)$에서 서로 다른 실근을 $2$개씩 가지므로 $\\alpha = 4$이다.\n이제 $s = \\sin x$라 하면 $0 < x < 2\\pi$에서 $-1 \\le s \\le 1$이고, $s = 0$일 때 $x = \\pi$로 $1$개, $s = \\pm 1$일 때 각각 $1$개, $s \\in (-1, 0) \\cup (0, 1)$일 때 각각 $2$개의 실근을 갖는다.\n방정식 $3(1 - s^2) + s - 3 = k \\iff -3s^2 + s = k$가 서로 다른 $4$개의 실근을 가지려면 $s \\in (-1, 0) \\cup (0, 1)$에서 서로 다른 두 실근을 가져야 한다.\n$g(s) = -3s^2 + s = -3\\left(s - \\dfrac{1}{6}\\right)^2 + \\dfrac{1}{12}$에서 $g(-1) = -4$, $g(0) = 0$, $g\\left(\\dfrac{1}{6}\\right) = \\dfrac{1}{12}$, $g(1) = -2$이므로\n구하는 $k$의 범위는 $-2 < k < 0$ 또는 $0 < k < \\dfrac{1}{12}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "구간 [0, 3]에서 정의된 꺾은선 함수 f(x)의 그래프를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$f(2\\cos x)=1$에서 $\\alpha=4$를 구한 뒤 $-3s^2+s=k$의 교점 조건을 푼다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$s = 0$과 $s = 1$이 각각 $1$개의 실근만 대응하므로 $k = 0$과 $k \\le -2$를 제외하는 단계",
    "level": "상",
    "primaryMethod": "$s = \\sin x$의 값에 따른 $(0, 2\\pi)$ 내 실근 개수 대응을 이용해 $k$의 범위를 구한다.",
    "decisiveStep": "$s = 0$과 $s = 1$이 각각 $1$개의 실근만 대응하므로 $k = 0$과 $k \\le -2$를 제외하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식",
      "l4": "합성방정식과 실근 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-06-TRIGONOMETRIC_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "그래프",
        "방정식"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "삼각방정식",
        "경우분류"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "[서술형 2] $p < q$를 만족시키고 $0$이 아닌 두 정수 $p, q$와 두 수열 $\\{a_n\\}, \\{b_n\\}$에 대하여\n$$\\sum_{k=1}^{n} a_k = p n^2 + p n, \\qquad \\sum_{k=1}^{n} b_k = q n^2 - p n + q$$\n이고 $\\displaystyle\\sum_{k=1}^{n} a_k b_k = -8n^3 - 15n^2 - 7n - 12$ ($n \\ge 1$)일 때, $p, q$의 값을 각각 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$p = -3$, $q = 2$",
    "solution": "$a_1 = 2p$, $n \\ge 2$일 때 $a_n = (pn^2 + pn) - \\{p(n-1)^2 + p(n-1)\\} = 2pn$이다. ($n=1$일 때도 성립)\n$b_1 = 2q - p$, $n \\ge 2$일 때 $b_n = q(2n - 1) - p = 2qn - (p + q)$이다.\n$k\\ge2$에서 $a_kb_k=4pqk^2-2p(p+q)k$이다. $\\sum_{k=2}^n k^2$에서 $n^3$의 계수가 $\\dfrac13$이므로 $\\sum_{k=1}^n a_kb_k$에서 $n^3$의 계수는 $\\dfrac{4pq}{3}$이다.\n즉 $\\dfrac{4pq}{3} = -8 \\implies pq = -6$이다.\n또한 $n = 1$을 대입하면 $a_1 b_1 = 2p(2q - p) = 4pq - 2p^2 = -24 - 2p^2 = -8 - 15 - 7 - 12 = -42$이다.\n$2p^2 = 18 \\implies p^2 = 9$이므로 $p = 3$ 또는 $p = -3$이다.\n$p < q$이고 $pq = -6$이므로 $p = -3$, $q = 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 수열의 합과 곱의 합 항등식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n^3$ 계수로 $pq=-6$을 구하고 $n=1$ 대입으로 $p, q$를 결정한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{4pq}{3} = -8$과 $a_1 b_1 = -42$를 연립해 $p=-3, q=2$를 확정하는 단계",
    "level": "중상",
    "primaryMethod": "$a_n = 2pn$, $b_n = 2qn - (p+q)$ ($n\\ge 2$)를 구해 $n^3$ 계수와 $n=1$ 조건을 연립한다.",
    "decisiveStep": "$\\frac{4pq}{3} = -8$과 $a_1 b_1 = -42$를 연립해 $p=-3, q=2$를 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "수열의 합과 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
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
        "수열의합",
        "거듭제곱합"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": ""
  }
];
