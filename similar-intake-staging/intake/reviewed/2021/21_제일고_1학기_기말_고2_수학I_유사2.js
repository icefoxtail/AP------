window.examTitle = "21_제일고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "21_제일고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "21_제일고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/21_제일고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 24,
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
    "points": 3.0,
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
    "content": "두 수열 $\\{a_n\\}, \\{b_n\\}$에 대하여 $\\displaystyle\\sum_{k=1}^{15} a_k = 11$, $\\displaystyle\\sum_{k=1}^{15} b_k = 7$일 때, $\\displaystyle\\sum_{k=1}^{15} (2a_k - b_k + 2)$의 값은?",
    "choices": [
      "$30$",
      "$45$",
      "$48$",
      "$51$",
      "$60$"
    ],
    "answer": "②",
    "solution": "$\\displaystyle\\sum_{k=1}^{15} (2a_k - b_k + 2) = 2\\sum_{k=1}^{15} a_k - \\sum_{k=1}^{15} b_k + \\sum_{k=1}^{15} 2 = 2(11) - 7 + 30 = 45$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마의 기본 성질 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "선형성과 상수항 합 $\\sum_{k=1}^{15} 2 = 30$을 적용한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$22 - 7 + 30 = 45$를 계산하는 단계",
    "level": "하",
    "primaryMethod": "시그마의 선형성을 적용하고 상수 $2$를 $15$번 더한다.",
    "decisiveStep": "$22 - 7 + 30 = 45$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "시그마의 뜻과 성질",
      "l4": "선형성"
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
        "시그마"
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
    "points": 3.1,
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
    "content": "수열 $\\{a_n\\}$에 대하여 $a_1 = 2$, $a_{n+1} = 2a_n - 1$ ($n = 1, 2, 3, \\dots$)일 때, $a_7$의 값은?",
    "choices": [
      "$33$",
      "$49$",
      "$57$",
      "$63$",
      "$65$"
    ],
    "answer": "⑤",
    "solution": "주어진 점화식에 $n = 1, 2, \\dots, 6$을 차례로 대입하면\n$a_1 = 2$, $a_2 = 3$, $a_3 = 5$, $a_4 = 9$, $a_5 = 17$, $a_6 = 33$, $a_7 = 65$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점화식 축차 대입 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점화식에 $n=1\\sim 6$을 순차 대입해 $a_7$을 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_6 = 33$에서 $a_7 = 65$를 계산하는 단계",
    "level": "하",
    "primaryMethod": "점화식 $a_{n+1} = 2a_n - 1$에 차례로 대입한다.",
    "decisiveStep": "$a_6 = 33$에서 $a_7 = 65$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "항의 계산"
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
    "points": 3.2,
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
    "content": "등차수열 $\\{a_n\\}$에 대하여 $a_1 = 3$, $a_4 + a_6 = 38$일 때, $a_{10}$의 값은?",
    "choices": [
      "$39$",
      "$41$",
      "$43$",
      "$45$",
      "$47$"
    ],
    "answer": "①",
    "solution": "등차수열의 공차를 $d$라 하면 $a_4 + a_6 = (3 + 3d) + (3 + 5d) = 6 + 8d = 38 \\implies 8d = 32 \\implies d = 4$이다.\n따라서 $a_{10} = 3 + 9 \\times 4 = 39$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 일반항 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_4 + a_6 = 2a_1 + 8d$에서 공차 $d=4$를 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$d = 4$를 구해 $a_{10} = 3 + 36 = 39$를 도출하는 단계",
    "level": "하",
    "primaryMethod": "$a_4 + a_6 = 6 + 8d = 38$에서 공차 $d$를 구해 $a_{10}$을 계산한다.",
    "decisiveStep": "$d = 4$를 구해 $a_{10} = 3 + 36 = 39$를 도출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "일반항"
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
        "값"
      ],
      "method": [
        "등차수열"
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
    "points": 3.3,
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
    "content": "그림과 같이 $\\mathrm{A}$지점과 강 건너편의 $\\mathrm{P}$지점을 잇는 직선 다리를 건설하려고 한다. $\\mathrm{A}$지점에서 $30\\,\\mathrm{m}$ 떨어진 $\\mathrm{B}$지점에서 측량하였더니 $\\angle\\mathrm{PAB} = 75^\\circ$, $\\angle\\mathrm{PBA} = 45^\\circ$이었다. 두 지점 $\\mathrm{A, P}$ 사이의 거리는?\n<svg viewBox=\"0 0 260 175\" width=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"145,30 45,135 215,135\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><text x=\"143\" y=\"22\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">P</text><text x=\"31\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"220\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"64\" y=\"128\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#dc2626\">75°</text><text x=\"180\" y=\"128\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#2563eb\">45°</text><text x=\"118\" y=\"152\" font-size=\"11\" font-family=\"sans-serif\">30m</text></svg>",
    "choices": [
      "$10\\sqrt{2}\\,\\mathrm{m}$",
      "$10\\sqrt{3}\\,\\mathrm{m}$",
      "$15\\sqrt{2}\\,\\mathrm{m}$",
      "$10\\sqrt{6}\\,\\mathrm{m}$",
      "$15\\sqrt{6}\\,\\mathrm{m}$"
    ],
    "answer": "④",
    "solution": "삼각형 $\\mathrm{PAB}$에서 $\\angle\\mathrm{APB} = 180^\\circ - (75^\\circ + 45^\\circ) = 60^\\circ$이다.\n사인법칙에 의하여 $\\dfrac{\\overline{\\mathrm{AP}}}{\\sin 45^\\circ} = \\dfrac{30}{\\sin 60^\\circ}$이므로\n$$\\overline{\\mathrm{AP}} = \\dfrac{30 \\cdot \\frac{\\sqrt{2}}{2}}{\\frac{\\sqrt{3}}{2}} = \\dfrac{30\\sqrt{2}}{\\sqrt{3}} = 10\\sqrt{6}\\,(\\mathrm{m})$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "두 지점 A, B와 강 건너편 P가 이루는 삼각형의 각도와 거리를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\angle\\mathrm{APB} = 60^\\circ$를 구한 뒤 사인법칙으로 $\\overline{\\mathrm{AP}}$를 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{\\overline{\\mathrm{AP}}}{\\sin 45^\\circ} = \\frac{30}{\\sin 60^\\circ}$에서 $10\\sqrt{6}$을 구하는 단계",
    "level": "하",
    "primaryMethod": "삼각형 내각의 합으로 $\\angle\\mathrm{APB} = 60^\\circ$를 구하고 사인법칙을 적용한다.",
    "decisiveStep": "$\\frac{\\overline{\\mathrm{AP}}}{\\sin 45^\\circ} = \\frac{30}{\\sin 60^\\circ}$에서 $10\\sqrt{6}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "실생활 측량"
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
        "사인법칙"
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
    "points": 3.4,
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
    "content": "삼각형 $\\mathrm{ABC}$에서 $a = 4$, $b = 5$, $c = 6$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$\\dfrac{15\\sqrt{3}}{4}$",
      "$\\dfrac{15\\sqrt{5}}{4}$",
      "$\\dfrac{15\\sqrt{7}}{4}$",
      "$\\dfrac{15\\sqrt{7}}{2}$",
      "$15\\sqrt{7}$"
    ],
    "answer": "③",
    "solution": "코사인법칙에 의하여 $\\cos C = \\dfrac{4^2 + 5^2 - 6^2}{2 \\cdot 4 \\cdot 5} = \\dfrac{16 + 25 - 36}{40} = \\dfrac{1}{8}$이다.\n$0 < C < \\pi$이므로 $\\sin C = \\sqrt{1 - \\left(\\dfrac{1}{8}\\right)^2} = \\dfrac{\\sqrt{63}}{8} = \\dfrac{3\\sqrt{7}}{8}$이다.\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\cdot 4 \\cdot 5 \\cdot \\dfrac{3\\sqrt{7}}{8} = \\dfrac{15\\sqrt{7}}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 변이 주어진 삼각형 넓이 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙으로 $\\cos C$를 구한 뒤 $\\sin C$를 통해 넓이를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin C = \\frac{3\\sqrt{7}}{8}$을 구해 $\\frac{1}{2}ab\\sin C$에 대입하는 단계",
    "level": "중하",
    "primaryMethod": "세 변의 길이에서 코사인법칙으로 $\\cos C = \\frac{1}{8}$을 구해 넓이를 계산한다.",
    "decisiveStep": "$\\sin C = \\frac{3\\sqrt{7}}{8}$을 구해 $\\frac{1}{2}ab\\sin C$에 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "세 변의 길이와 넓이"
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
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 3.5,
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
    "content": "$\\displaystyle\\sum_{k=1}^{63} \\log_2\\left(1 + \\dfrac{1}{k}\\right)$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$\\log_2\\left(1 + \\dfrac{1}{k}\\right) = \\log_2\\dfrac{k+1}{k}$이므로\n$$\\sum_{k=1}^{63} \\log_2\\dfrac{k+1}{k} = \\log_2\\left(\\dfrac{2}{1} \\cdot \\dfrac{3}{2} \\cdots \\dfrac{64}{63}\\right) = \\log_2 64 = 6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 성질과 망원곱 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수를 $\\frac{k+1}{k}$로 통분한 뒤 로그의 합을 진수의 곱으로 바꾼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\log_2 64 = 6$을 계산하는 단계",
    "level": "중하",
    "primaryMethod": "로그의 합을 진수의 곱으로 바꾸어 연쇄 약분한다.",
    "decisiveStep": "$\\log_2 64 = 6$을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "시그마와 로그"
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
        "시그마"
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
    "points": 3.6,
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
    "content": "첫째항이 $9$이고 공차가 $d$인 등차수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, $a_6 - a_3 = S_6 - S_4$가 성립한다. $d$의 값은?",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$2$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$a_6 - a_3 = 3d$이고, $S_6 - S_4 = a_5 + a_6 = (9 + 4d) + (9 + 5d) = 18 + 9d$이다.\n$3d = 18 + 9d \\implies 6d = -18 \\implies d = -3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 항 차와 부분합 관계 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_6 - S_4 = a_5 + a_6$임을 이용해 $d$에 대한 일차방정식을 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3d = 18 + 9d$에서 $d = -3$을 구하는 단계",
    "level": "중하",
    "primaryMethod": "$S_6 - S_4 = a_5 + a_6$임을 이용해 양변을 공차 $d$로 나타낸다.",
    "decisiveStep": "$3d = 18 + 9d$에서 $d = -3$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "합과 일반항의 관계"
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
        "등차수열",
        "수열의합"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등차수열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 3.7,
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
    "content": "세 수 $x, 5, y$가 이 순서대로 등차수열을 이루고, 세 수 $x, -4, y$가 이 순서대로 등비수열을 이룰 때, $x^2 + y^2$의 값은?",
    "choices": [
      "$62$",
      "$64$",
      "$66$",
      "$68$",
      "$70$"
    ],
    "answer": "④",
    "solution": "등차중항에 의해 $x + y = 2 \\times 5 = 10$이고, 등비중항에 의해 $xy = (-4)^2 = 16$이다.\n따라서 $x^2 + y^2 = (x + y)^2 - 2xy = 10^2 - 2(16) = 100 - 32 = 68$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항·등비중항과 곱셈공식 변형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x+y=10, xy=16$을 구해 $x^2+y^2$을 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$10^2 - 2(16) = 68$을 계산하는 단계",
    "level": "중하",
    "primaryMethod": "등차중항과 등비중항으로 합과 곱을 구한 뒤 곱셈공식 변형에 대입한다.",
    "decisiveStep": "$10^2 - 2(16) = 68$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차중항과 등비중항",
      "l4": "곱셈공식 변형"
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
        "등차수열",
        "등비수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등차중항",
        "등비중항"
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
    "points": 3.8,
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
    "content": "삼각형 $\\mathrm{ABC}$에서 세 변의 길이의 곱이 $24\\sqrt{14}$이고, 넓이가 $6\\sqrt{2}$일 때, 이 삼각형의 외접원의 반지름의 길이는?",
    "choices": [
      "$\\sqrt{7}$",
      "$2\\sqrt{2}$",
      "$3$",
      "$\\sqrt{10}$",
      "$2\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "외접원의 반지름의 길이를 $R$이라 하면 $S = \\dfrac{abc}{4R}$이므로\n$$R = \\dfrac{abc}{4S} = \\dfrac{24\\sqrt{14}}{4 \\cdot 6\\sqrt{2}} = \\sqrt{7}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외접원 반지름과 삼각형 넓이 공식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 $S = \\frac{abc}{4R}$에 대입해 $R$을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$R = \\frac{24\\sqrt{14}}{24\\sqrt{2}} = \\sqrt{7}$을 계산하는 단계",
    "level": "중하",
    "primaryMethod": "삼각형 넓이 공식 $S = \\frac{abc}{4R}$을 이용한다.",
    "decisiveStep": "$R = \\frac{24\\sqrt{14}}{24\\sqrt{2}} = \\sqrt{7}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "외접원의 반지름"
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
        "사인법칙",
        "삼각형넓이공식"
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
    "content": "두 수 $-3$과 $33$ 사이에 $n$개의 수를 넣어 만든 수열 $-3, a_1, a_2, \\dots, a_n, 33$이 이 순서대로 등차수열을 이루고 이 수열의 합이 $150$일 때, $a_5$의 값은?",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "③",
    "solution": "전체 항의 개수는 $n + 2$개이므로 합 공식에 의해 $\\dfrac{(n + 2)(-3 + 33)}{2} = 15(n + 2) = 150 \\implies n + 2 = 10$, 즉 $n = 8$이다.\n공차를 $d$라 하면 $33 = -3 + 9d \\implies 9d = 36 \\implies d = 4$이다.\n따라서 $a_5$는 전체 수열의 제$6$항이므로 $a_5 = -3 + 5 \\times 4 = 17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 수 사이에 항을 넣은 등차수열 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전체 항수 $n+2=10$을 먼저 구한 뒤 공차 $d=4$로 $a_5$를 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_5$가 전체 수열의 $6$번째 항이므로 $-3 + 5d = 17$임을 구하는 단계",
    "level": "중",
    "primaryMethod": "전체 항의 개수가 $n+2$개임을 이용해 $n=8, d=4$를 구한다.",
    "decisiveStep": "$a_5$가 전체 수열의 $6$번째 항이므로 $-3 + 5d = 17$임을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "두 수 사이에 항 넣기"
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
        "값"
      ],
      "method": [
        "등차수열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 4.1,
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
    "content": "첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = 3 \\cdot 2^{n+1} + 3k$인 수열 $\\{a_n\\}$이 첫째항부터 등비수열을 이룰 때, 상수 $k$의 값은?",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$S_2-S_1=12$, $S_3-S_2=24$이므로 $a_2=12$, $a_3=24$이다. 따라서 공비는 $2$이고 $a_1=a_2/2=6$이다. $S_1=a_1$이므로 $12+3k=6$에서 $k=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 합 $S_n$의 상수항 조건 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n = A r^n + B$에서 첫째항부터 등비수열 조건 $A+B=0$을 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$6 + 3k = 0$에서 $k = -2$를 구하는 단계",
    "level": "중",
    "primaryMethod": "$S_n = 6 \\cdot 2^n + 3k$에서 계수의 합 $6 + 3k = 0$ 조건을 적용한다.",
    "decisiveStep": "$6 + 3k = 0$에서 $k = -2$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "첫째항부터 등비수열 조건"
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
        "수열의합",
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 4.2,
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
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = \\dfrac{n}{n + 2}$일 때, $\\dfrac{1}{a_4}$의 값은?",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$a_4 = S_4 - S_3 = \\dfrac{4}{6} - \\dfrac{3}{5} = \\dfrac{2}{3} - \\dfrac{3}{5} = \\dfrac{1}{15}$이므로 $\\dfrac{1}{a_4} = 15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n$으로 특정 항 $a_4$를 구하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_4 = S_4 - S_3$을 계산한 뒤 역수를 취한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{2}{3} - \\frac{3}{5} = \\frac{1}{15}$에서 $\\frac{1}{a_4} = 15$를 구하는 단계",
    "level": "중하",
    "primaryMethod": "$a_4 = S_4 - S_3$으로 분수를 통분해 구하고 역수를 취한다.",
    "decisiveStep": "$\\frac{2}{3} - \\frac{3}{5} = \\frac{1}{15}$에서 $\\frac{1}{a_4} = 15$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "특정 항 구하기"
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
        "수열의합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 4.3,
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
    "content": "연이율이 $3\\%$이고 $1$년마다 복리로 매년 초에 $30$만 원씩 $10$년 동안 적립할 때, $10$년 말까지 적립금의 원리합계는? (단, $1.03^{10} = 1.3$으로 계산한다.)",
    "choices": [
      "$309$만 원",
      "$312$만 원",
      "$315$만 원",
      "$320$만 원",
      "$330$만 원"
    ],
    "answer": "①",
    "solution": "매년 초에 $30$만 원씩 $10$년간 적립한 $10$년 말의 원리합계는\n$$30 \\times 1.03 \\times \\dfrac{1.03^{10} - 1}{1.03 - 1} = 30 \\times 1.03 \\times \\dfrac{0.3}{0.03} = 30 \\times 1.03 \\times 10 = 309\\,(\\text{만 원})$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기수불 원리합계 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기수불 공식에 $a=30, r=0.03, 1.03^{10}=1.3$을 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$30 \\times 1.03 \\times 10 = 309$를 계산하는 단계",
    "level": "중",
    "primaryMethod": "기수불 원리합계 공식 $a(1+r)\\frac{(1+r)^n - 1}{r}$을 적용한다.",
    "decisiveStep": "$30 \\times 1.03 \\times 10 = 309$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 활용",
      "l4": "원리합계"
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
        "합"
      ],
      "method": [
        "등비수열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 4.4,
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
    "content": "수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여 $a_n + a_{n+1} = 2n + 1$을 만족시킬 때, $\\displaystyle\\sum_{k=1}^{20} a_k$의 값은?",
    "choices": [
      "$180$",
      "$190$",
      "$200$",
      "$210$",
      "$220$"
    ],
    "answer": "④",
    "solution": "$\\displaystyle\\sum_{k=1}^{20} a_k = (a_1 + a_2) + (a_3 + a_4) + \\cdots + (a_{19} + a_{20})$으로 두 항씩 묶어 $n = 1, 3, 5, \\dots, 19$를 대입하면\n$$\\sum_{k=1}^{20} a_k = \\sum_{j=1}^{10} \\{2(2j - 1) + 1\\} = \\sum_{j=1}^{10} (4j - 1) = 4 \\cdot \\dfrac{10 \\times 11}{2} - 10 = 220 - 10 = 210$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이웃한 두 항의 합 점화식 수열 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$2$항씩 $10$쌍으로 묶어 시그마 합을 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sum_{j=1}^{10}(4j - 1) = 210$을 계산하는 단계",
    "level": "중",
    "primaryMethod": "$20$개 항을 $(a_{2j-1}+a_{2j})$ $10$쌍으로 묶어 등차수열의 합으로 계산한다.",
    "decisiveStep": "$\\sum_{j=1}^{10}(4j - 1) = 210$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "쌍으로 묶기"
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
        "시그마",
        "거듭제곱합"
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
    "points": 4.5,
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
    "content": "그림과 같이 $\\overline{\\mathrm{AB}} = 4$, $\\overline{\\mathrm{AD}} = 6$, $\\overline{\\mathrm{AE}} = 2$인 직육면체 $\\mathrm{ABCD-EFGH}$에서 변 $\\mathrm{EF}$의 중점을 $\\mathrm{I}$라 할 때, $\\cos(\\angle\\mathrm{AIG})$의 값은?\n<svg viewBox=\"0 0 250 180\" width=\"230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"45,55 155,55 195,30 85,30\" fill=\"rgba(59,130,246,0.04)\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"45,55 155,55 155,135 45,135\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"155,55 195,30 195,110 155,135\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"85\" y1=\"30\" x2=\"85\" y2=\"110\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"45\" y1=\"135\" x2=\"85\" y2=\"110\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"85\" y1=\"110\" x2=\"195\" y2=\"110\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><polygon points=\"45,55 100,135 195,110\" fill=\"rgba(220,38,38,0.06)\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><circle cx=\"100\" cy=\"135\" r=\"2.6\" fill=\"#dc2626\"/><text x=\"32\" y=\"55\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"158\" y=\"60\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"199\" y=\"30\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"73\" y=\"28\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"32\" y=\"142\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">E</text><text x=\"158\" y=\"144\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">F</text><text x=\"199\" y=\"114\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">G</text><text x=\"72\" y=\"112\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">H</text><text x=\"97\" y=\"150\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">I</text></svg>",
    "choices": [
      "$-\\dfrac{\\sqrt{5}}{5}$",
      "$-\\dfrac{\\sqrt{10}}{10}$",
      "$-\\dfrac{\\sqrt{5}}{10}$",
      "$\\dfrac{\\sqrt{5}}{10}$",
      "$\\dfrac{\\sqrt{5}}{5}$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{EI}} = \\overline{\\mathrm{IF}} = 2$이므로 직각삼각형들에서 세 변의 길이를 구하면\n· $\\overline{\\mathrm{AI}}^2 = \\overline{\\mathrm{AE}}^2 + \\overline{\\mathrm{EI}}^2 = 2^2 + 2^2 = 8$\n· $\\overline{\\mathrm{IG}}^2 = \\overline{\\mathrm{IF}}^2 + \\overline{\\mathrm{FG}}^2 = 2^2 + 6^2 = 40$\n· $\\overline{\\mathrm{AG}}^2 = 4^2 + 6^2 + 2^2 = 16 + 36 + 4 = 56$\n따라서 $\\triangle\\mathrm{AIG}$에서 코사인법칙에 의해\n$$\\cos(\\angle\\mathrm{AIG}) = \\dfrac{8 + 40 - 56}{2\\sqrt{8}\\sqrt{40}} = \\dfrac{-8}{2 \\cdot 8\\sqrt{5}} = -\\dfrac{\\sqrt{5}}{10}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "직육면체 ABCD-EFGH 내부의 삼각형 AIG를 시각적으로 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "피타고라스 정리로 $\\triangle\\mathrm{AIG}$의 세 변 제곱을 구한 뒤 코사인법칙을 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{8 + 40 - 56}{2\\sqrt{8}\\sqrt{40}} = -\\frac{\\sqrt{5}}{10}$을 계산하는 단계",
    "level": "중상",
    "primaryMethod": "직육면체에서 $\\overline{\\mathrm{AI}}^2, \\overline{\\mathrm{IG}}^2, \\overline{\\mathrm{AG}}^2$을 구해 코사인법칙에 대입한다.",
    "decisiveStep": "$\\frac{8 + 40 - 56}{2\\sqrt{8}\\sqrt{40}} = -\\frac{\\sqrt{5}}{10}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "직육면체와 코사인법칙"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "다음은 모든 자연수 $n$에 대하여\n$$\\sum_{k=1}^{n} \\dfrac{k}{3^k} = \\dfrac{3}{4} - \\dfrac{2n + 3}{4 \\cdot 3^n} \\quad \\cdots\\cdots\\,(\\star)$$\n가 성립함을 수학적 귀납법으로 증명한 것이다.\n(i) $n = 1$일 때, (좌변) $= \\boxed{\\text{ (가) }}$, (우변) $= \\boxed{\\text{ (가) }}$이므로 $(\\star)$이 성립한다.\n(ii) $n = m$일 때 $(\\star)$이 성립한다고 가정하면\n$$\\sum_{k=1}^{m} \\dfrac{k}{3^k} = \\dfrac{3}{4} - \\dfrac{2m + 3}{4 \\cdot 3^m}$$\n양변에 $\\boxed{\\text{ (나) }}$을(를) 더하면\n$$\\sum_{k=1}^{m+1} \\dfrac{k}{3^k} = \\dfrac{3}{4} - \\dfrac{2m + 3}{4 \\cdot 3^m} + \\boxed{\\text{ (나) }} = \\dfrac{3}{4} - \\boxed{\\text{ (다) }}$$\n이므로 $n = m + 1$일 때도 $(\\star)$이 성립한다.\n(가)에 알맞은 수를 $p$, (나)와 (다)에 알맞은 식을 각각 $f(m), g(m)$이라 할 때, $p \\cdot \\dfrac{f(2)}{g(3)}$의 값은?",
    "choices": [
      "$\\dfrac{8}{11}$",
      "$\\dfrac{9}{11}$",
      "$\\dfrac{10}{11}$",
      "$1$",
      "$\\dfrac{12}{11}$"
    ],
    "answer": "⑤",
    "solution": "(i) $n = 1$일 때 좌변은 $\\dfrac{1}{3}$이므로 $p = \\dfrac{1}{3}$이다.\n(ii) $n = m + 1$번째 항은 $\\dfrac{m + 1}{3^{m+1}}$이므로 $f(m) = \\dfrac{m + 1}{3^{m+1}}$이고,\n$\\dfrac{2m + 3}{4 \\cdot 3^m} - \\dfrac{m + 1}{3^{m+1}} = \\dfrac{3(2m + 3) - 4(m + 1)}{4 \\cdot 3^{m+1}} = \\dfrac{2m + 5}{4 \\cdot 3^{m+1}}$이므로 $g(m) = \\dfrac{2m + 5}{4 \\cdot 3^{m+1}}$이다.\n따라서 $f(2) = \\dfrac{3}{27} = \\dfrac{1}{9}$, $g(3) = \\dfrac{11}{4 \\cdot 81} = \\dfrac{11}{324}$이므로\n$$p \\cdot \\dfrac{f(2)}{g(3)} = \\dfrac{1}{3} \\cdot \\dfrac{\\frac{1}{9}}{\\frac{11}{324}} = \\dfrac{1}{3} \\cdot \\dfrac{36}{11} = \\dfrac{12}{11}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 귀납법 등식 증명 빈칸 추론 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$p=\\frac{1}{3}$과 $f(m), g(m)$을 통분으로 구해 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{3} \\cdot \\frac{1/9}{11/324} = \\frac{12}{11}$을 계산하는 단계",
    "level": "중상",
    "primaryMethod": "귀납 단계에서 분모 $4 \\cdot 3^{m+1}$로 통분해 $g(m)$을 구한다.",
    "decisiveStep": "$\\frac{1}{3} \\cdot \\frac{1/9}{11/324} = \\frac{12}{11}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "등식의 증명"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 4.7,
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
    "content": "그림과 같이 지름 $\\mathrm{AB}$의 길이가 $8$이고 중심이 $\\mathrm{O}$인 원 위의 점 $\\mathrm{C}$에 대하여 $\\overline{\\mathrm{AC}}^2 = 32 + 16\\sqrt{2}$일 때, 부채꼴 $\\mathrm{OBC}$에서 호 $\\mathrm{BC}$의 길이는? (단, 부채꼴 $\\mathrm{OBC}$의 중심각의 크기는 $90^\\circ$보다 작다.)\n<svg viewBox=\"0 0 240 165\" width=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"120\" cy=\"100\" r=\"70\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><line x1=\"50\" y1=\"100\" x2=\"190\" y2=\"100\" stroke=\"#1e293b\" stroke-width=\"1.4\"/><path d=\"M 120,100 L 169.5,50.5 A 70,70 0 0,1 190,100 Z\" fill=\"rgba(59,130,246,0.12)\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"100\" x2=\"169.5\" y2=\"50.5\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><circle cx=\"120\" cy=\"100\" r=\"2.5\" fill=\"#1e293b\"/><text x=\"36\" y=\"104\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"195\" y=\"104\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"172\" y=\"45\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"116\" y=\"115\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">O</text></svg>",
    "choices": [
      "$\\dfrac{3}{4}\\pi$",
      "$\\pi$",
      "$\\dfrac{5}{4}\\pi$",
      "$\\dfrac{3}{2}\\pi$",
      "$2\\pi$"
    ],
    "answer": "②",
    "solution": "원의 반지름은 $4$이고, $\\angle\\mathrm{BOC} = \\theta$ ($0 < \\theta < \\dfrac{\\pi}{2}$)라 하면 $\\angle\\mathrm{AOC} = \\pi - \\theta$이다.\n$\\triangle\\mathrm{AOC}$에 코사인법칙을 적용하면\n$\\overline{\\mathrm{AC}}^2 = 4^2 + 4^2 - 2 \\cdot 4 \\cdot 4\\cos(\\pi - \\theta) = 32 + 32\\cos\\theta$\n조건에서 $32 + 32\\cos\\theta = 32 + 16\\sqrt{2} \\implies \\cos\\theta = \\dfrac{\\sqrt{2}}{2}$이므로 $\\theta = \\dfrac{\\pi}{4}$이다.\n따라서 호 $\\mathrm{BC}$의 길이는 $l = r\\theta = 4 \\cdot \\dfrac{\\pi}{4} = \\pi$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "지름 AB인 반원 위의 점 C와 부채꼴 OBC를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\triangle\\mathrm{AOC}$에 코사인법칙을 적용해 $\\angle\\mathrm{BOC}=\\frac{\\pi}{4}$를 구한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$32 + 32\\cos\\theta = 32 + 16\\sqrt{2}$에서 $\\theta = \\frac{\\pi}{4}$를 구하는 단계",
    "level": "중상",
    "primaryMethod": "$\\angle\\mathrm{AOC} = \\pi - \\theta$를 이용해 코사인법칙으로 $\\cos\\theta$를 구한다.",
    "decisiveStep": "$32 + 32\\cos\\theta = 32 + 16\\sqrt{2}$에서 $\\theta = \\frac{\\pi}{4}$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "부채꼴의 호의 길이"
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
        "원",
        "부채꼴"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "코사인법칙",
        "부채꼴"
      ],
      "condition": [
        "범위"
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
    "content": "수열 $\\{a_n\\}$은 모든 자연수 $n$에 대하여\n$$a_{n+1} = \\begin{cases} a_n - 3 & (a_n \\ge 0) \\\\ -a_n & (a_n < 0) \\end{cases}$$\n을 만족시킨다. $0 < a_1 < 6$이고 $\\displaystyle\\sum_{k=1}^{18} a_k = 5$일 때, $a_1$의 값은?",
    "choices": [
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "①",
    "solution": "$a_1 = x$ ($0 < x < 6$)라 하고 $x = 3$을 경계로 경우를 나눈다.\n(1) $0 < x < 3$일 때: $a_1 = x, a_2 = x - 3 < 0, a_3 = 3 - x > 0, a_4 = -x < 0, a_5 = x$로 $4$개 항이 반복되고 한 주기 합은 $0$이다.\n  따라서 $S_{18} = 4 \\cdot 0 + x + (x - 3) = 2x - 3 < 3$이므로 $5$가 될 수 없다.\n(2) $x = 3$일 때: $3, 0, -3, 3, 0, -3, \\dots$로 $3$주기 합이 $0$이므로 $S_{18} = 0$이다.\n(3) $3 < x < 6$일 때: $a_1 = x$, 그 뒤로 $a_2 = x - 3 > 0, a_3 = x - 6 < 0, a_4 = 6 - x > 0, a_5 = 3 - x < 0, a_6 = x - 3 = a_2$로 $4$개 항이 반복되고 한 주기 합은 $0$이다.\n  따라서 $S_{18} = x + 4 \\cdot 0 + (x - 3) = 2x - 3 = 5 \\implies x = 4$ ($3 < 4 < 6$)이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간 분기 점화식의 주기성 탐구 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=3$을 경계로 세 경우를 나누어 $4$주기 합이 $0$임을 이용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3 < x < 6$일 때 $a_2 \\sim a_{17}$이 $4$주기로 소거되어 $2x - 3 = 5$가 되는 단계",
    "level": "상",
    "primaryMethod": "$a_1 = 3$을 경계로 $0 < a_1 < 3$과 $3 < a_1 < 6$의 주기 구조를 분류해 $S_{18}=5$를 푼다.",
    "decisiveStep": "$3 < x < 6$일 때 $a_2 \\sim a_{17}$이 $4$주기로 소거되어 $2x - 3 = 5$가 되는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "경우 분류와 주기"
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
        "경우분류",
        "규칙"
      ],
      "condition": [
        "범위"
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
    "points": 4.9,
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
    "content": "그림과 같이 $\\overline{\\mathrm{AB}} = 9$, $\\overline{\\mathrm{BC}} = 12$이고 $\\angle\\mathrm{ABC} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 내부에 $\\overline{\\mathrm{AP}} = 10$인 점 $\\mathrm{P}$가 있다. 점 $\\mathrm{P}$에서 선분 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{Q}$, 선분 $\\mathrm{CA}$에 내린 수선의 발을 $\\mathrm{R}$이라 할 때, 선분 $\\mathrm{QR}$의 길이는?\n<svg viewBox=\"0 0 250 175\" width=\"230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"50,30 50,140 205,140\" fill=\"rgba(59,130,246,0.04)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"50\" y=\"128\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"50\" y1=\"30\" x2=\"108\" y2=\"102\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"108\" y1=\"102\" x2=\"50\" y2=\"102\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/><line x1=\"108\" y1=\"102\" x2=\"132\" y2=\"85\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/><line x1=\"50\" y1=\"102\" x2=\"132\" y2=\"85\" stroke=\"#dc2626\" stroke-width=\"1.6\"/><circle cx=\"108\" cy=\"102\" r=\"2.5\" fill=\"#2563eb\"/><text x=\"46\" y=\"23\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"37\" y=\"147\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"210\" y=\"147\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"108\" y=\"115\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\" fill=\"#2563eb\">P</text><text x=\"37\" y=\"106\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">Q</text><text x=\"135\" y=\"83\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">R</text></svg>",
    "choices": [
      "$6$",
      "$\\dfrac{20}{3}$",
      "$\\dfrac{15}{2}$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$\\angle\\mathrm{AQP} = \\angle\\mathrm{ARP} = 90^\\circ$이므로 네 점 $\\mathrm{A, Q, P, R}$은 선분 $\\mathrm{AP}$를 지름으로 하는 한 원 위에 있다.\n즉, 삼각형 $\\mathrm{AQR}$의 외접원의 지름이 $\\overline{\\mathrm{AP}} = 10$이다.\n직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = \\sqrt{9^2 + 12^2} = 15$이므로 $\\sin A = \\dfrac{12}{15} = \\dfrac{4}{5}$이다.\n삼각형 $\\mathrm{AQR}$에 사인법칙을 적용하면\n$$\\overline{\\mathrm{QR}} = \\overline{\\mathrm{AP}} \\cdot \\sin A = 10 \\times \\dfrac{4}{5} = 8$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "직각삼각형 ABC 내부의 점 P와 두 변에 내린 수선의 발 Q, R을 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "네 점 $\\mathrm{A, Q, P, R}$이 $\\overline{\\mathrm{AP}}$를 지름으로 하는 원 위에 있음을 이용해 사인법칙을 적용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\triangle\\mathrm{AQR}$의 외접원 지름이 $\\overline{\\mathrm{AP}}=10$임을 이용해 $\\overline{\\mathrm{QR}} = 10\\sin A$를 구하는 단계",
    "level": "상",
    "primaryMethod": "두 직각 $\\angle\\mathrm{AQP} = \\angle\\mathrm{ARP} = 90^\\circ$로부터 네 점이 공원점임을 파악한다.",
    "decisiveStep": "$\triangle\\mathrm{AQR}$의 외접원 지름이 $\\overline{\\mathrm{AP}}=10$임을 이용해 $\\overline{\\mathrm{QR}} = 10\\sin A$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "지름과 원주각"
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
        "직각삼각형"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "사인법칙",
        "원"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "모든 자연수 $k$에 대하여 $a_k \\in \\{0, 1, 3\\}$이고, $\\displaystyle\\sum_{k=1}^{n} a_k = 19$, $\\displaystyle\\sum_{k=1}^{n} {a_k}^2 = 49$일 때, $\\displaystyle\\sum_{k=1}^{n} {a_k}^3$의 값은?",
    "choices": [
      "$129$",
      "$134$",
      "$139$",
      "$144$",
      "$149$"
    ],
    "answer": "③",
    "solution": "$a_1, a_2, \\dots, a_n$ 중에서 $1$의 개수를 $x$, $3$의 개수를 $y$라 하면\n$$\\sum_{k=1}^{n} a_k = x + 3y = 19, \\qquad \\sum_{k=1}^{n} {a_k}^2 = x + 9y = 49$$\n두 식을 빼면 $6y = 30 \\implies y = 5$이고, $x = 19 - 15 = 4$이다.\n따라서 $\\displaystyle\\sum_{k=1}^{n} {a_k}^3 = 1^3 \\cdot x + 3^3 \\cdot y = 4 + 27 \\times 5 = 139$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유한 집합 원소 빈도 연립방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$1$과 $3$의 개수를 $x, y$로 놓고 연립방정식을 푼다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$6y = 30$에서 $y = 5, x = 4$를 구해 세제곱의 합을 계산하는 단계",
    "level": "중상",
    "primaryMethod": "$a_k \\in \\{0, 1, 3\\}$ 조건에서 $1$과 $3$의 개수를 미지수로 설정해 합 조건을 연립한다.",
    "decisiveStep": "$6y = 30$에서 $y = 5, x = 4$를 구해 세제곱의 합을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "원소 개수와 거듭제곱합"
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
        "시그마"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": 21,
    "displayNo": 21,
    "sourceOrdinal": 21,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "서술형",
      "수열"
    ],
    "content": "[서술형 1] 등비수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$에 대하여 $\\dfrac{S_6}{S_3} = 28$일 때, $\\dfrac{a_6}{a_3}$의 값을 구하시오. (단, 모든 항은 실수이고 $S_3 \\neq 0$이다.) [4.0점]",
    "choices": [],
    "answer": "$27$",
    "solution": "공비를 $r$이라 하면 $\\dfrac{S_6}{S_3} = 28$이므로 $r \\neq 1$이다. ($r=1$이면 $\\frac{S_6}{S_3}=2$)\n$\\dfrac{S_6}{S_3} = \\dfrac{\\frac{a_1(r^6 - 1)}{r - 1}}{\\frac{a_1(r^3 - 1)}{r - 1}} = r^3 + 1 = 28 \\implies r^3 = 27$이다.\n따라서 $\\dfrac{a_6}{a_3} = r^3 = 27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 합의 비와 항의 비 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_6/S_3 = r^3 + 1 = 28$에서 $r^3 = 27$을 바로 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$r^3 + 1 = 28$에서 $r^3 = 27$을 구하는 단계",
    "level": "중하",
    "primaryMethod": "$\\frac{S_6}{S_3} = r^3 + 1$과 $\\frac{a_6}{a_3} = r^3$을 연결한다.",
    "decisiveStep": "$r^3 + 1 = 28$에서 $r^3 = 27$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "합과 항의 비"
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
      "condition": [
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "서술형",
      "삼각함수"
    ],
    "content": "[서술형 2] 그림과 같이 원에 내접하는 사각형 $\\mathrm{ABCD}$가 있다. $\\overline{\\mathrm{AD}} = 4$, $\\overline{\\mathrm{CD}} = 6$, $\\angle\\mathrm{B} = 60^\\circ$일 때, 삼각형 $\\mathrm{ACD}$의 넓이를 구하시오. [4.0점]\n<svg viewBox=\"0 0 230 190\" width=\"210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"115\" cy=\"95\" r=\"70\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><polygon points=\"48,75 88,159 175,131 148,33\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><line x1=\"48\" y1=\"75\" x2=\"175\" y2=\"131\" stroke=\"#dc2626\" stroke-width=\"1.4\" stroke-dasharray=\"4,2\"/><text x=\"35\" y=\"75\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"82\" y=\"175\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"180\" y=\"138\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"150\" y=\"28\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"85\" y=\"145\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#2563eb\">60°</text><text x=\"95\" y=\"47\" font-size=\"11\" font-family=\"sans-serif\">4</text><text x=\"169\" y=\"82\" font-size=\"11\" font-family=\"sans-serif\">6</text></svg>",
    "choices": [],
    "answer": "$6\\sqrt{3}$",
    "solution": "사각형 $\\mathrm{ABCD}$가 원에 내접하므로 $\\angle\\mathrm{D} = 180^\\circ - \\angle\\mathrm{B} = 180^\\circ - 60^\\circ = 120^\\circ$이다.\n따라서 삼각형 $\\mathrm{ACD}$의 넓이는\n$$S = \\dfrac{1}{2} \\cdot \\overline{\\mathrm{AD}} \\cdot \\overline{\\mathrm{CD}} \\cdot \\sin 120^\\circ = \\dfrac{1}{2} \\times 4 \\times 6 \\times \\dfrac{\\sqrt{3}}{2} = 6\\sqrt{3}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "원에 내접하는 사각형 ABCD와 대각선 AC로 나뉜 삼각형 ACD를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내접사각형 대각의 합 $180^\\circ$로 $\\angle D = 120^\\circ$를 구해 넓이를 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{2} \\times 4 \\times 6 \\times \\sin 120^\\circ = 6\\sqrt{3}$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "원에 내접하는 사각형의 대각 성질로 $\\angle\\mathrm{D} = 120^\\circ$를 구한다.",
    "decisiveStep": "$\\frac{1}{2} \\times 4 \\times 6 \\times \\sin 120^\\circ = 6\\sqrt{3}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "원에 내접하는 사각형"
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
        "원",
        "사각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "삼각형넓이공식"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "서술형",
      "삼각함수"
    ],
    "content": "[서술형 3] 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 6$이고 $4\\cos(B + C)\\cos A = -1$일 때, 삼각형 $\\mathrm{ABC}$의 외접원의 넓이를 구하시오. [6.0점]",
    "choices": [],
    "answer": "$12\\pi$",
    "solution": "삼각형 $\\mathrm{ABC}$에서 $A + B + C = \\pi$이므로 $\\cos(B + C) = \\cos(\\pi - A) = -\\cos A$이다.\n주어진 식에 대입하면 $-4\\cos^2 A = -1 \\implies \\cos^2 A = \\dfrac{1}{4}$이다.\n$0 < A < \\pi$에서 $\\sin A > 0$이므로 $\\sin A = \\sqrt{1 - \\cos^2 A} = \\dfrac{\\sqrt{3}}{2}$이다.\n외접원의 반지름을 $R$이라 하면 사인법칙에 의해 $2R = \\dfrac{6}{\\sin A} = \\dfrac{6}{\\frac{\\sqrt{3}}{2}} = 4\\sqrt{3} \\implies R = 2\\sqrt{3}$이다.\n따라서 외접원의 넓이는 $\\pi R^2 = \\pi (2\\sqrt{3})^2 = 12\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 내각 관계와 사인법칙 결합 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\cos(B+C)=-\\cos A$로 $\\sin A$를 구한 뒤 사인법칙으로 외접원 넓이를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin A = \\frac{\\sqrt{3}}{2}$에서 $R = 2\\sqrt{3}$, 외접원 넓이 $12\\pi$를 구하는 단계",
    "level": "중",
    "primaryMethod": "$B + C = \\pi - A$를 이용해 $\\cos^2 A = \\frac{1}{4}$을 구하고 사인법칙을 적용한다.",
    "decisiveStep": "$\\sin A = \\frac{\\sqrt{3}}{2}$에서 $R = 2\\sqrt{3}$, 외접원 넓이 $12\\pi$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "내각의 합과 외접원"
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
        "사인법칙",
        "삼각함수의성질"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": 24,
    "displayNo": 24,
    "sourceOrdinal": 24,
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
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "[서술형 4] 수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여 $\\displaystyle\\sum_{k=1}^{n} k^2 a_k = 2n^2 + 2n$을 만족시킬 때, $\\displaystyle\\sum_{k=1}^{11} \\dfrac{3a_k}{k + 1}$의 값을 구하시오. [6.0점]",
    "choices": [],
    "answer": "$11$",
    "solution": "$n = 1$일 때 $1^2 a_1 = 4 \\implies a_1 = 4$이다.\n$n \\ge 2$일 때 $n^2 a_n = (2n^2 + 2n) - \\{2(n - 1)^2 + 2(n - 1)\\} = 4n$이므로 $a_n = \\dfrac{4}{n}$이다. ($n = 1$일 때도 성립)\n따라서\n$$\\sum_{k=1}^{11} \\dfrac{3a_k}{k + 1} = \\sum_{k=1}^{11} \\dfrac{12}{k(k + 1)} = 12\\left(1 - \\dfrac{1}{12}\\right) = 11$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수열의 합과 부분분수 소거 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n - S_{n-1}$로 $a_n = \\frac{4}{n}$을 구한 뒤 부분분수 소거를 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$12\\left(1 - \\frac{1}{12}\\right) = 11$을 계산하는 단계",
    "level": "중",
    "primaryMethod": "$n^2 a_n = 4n$에서 $a_n = \\frac{4}{n}$을 구해 부분분수 소거합을 계산한다.",
    "decisiveStep": "$12\\left(1 - \\frac{1}{12}\\right) = 11$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "수열의 합과 일반항"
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
        "합"
      ],
      "method": [
        "수열의합",
        "부분분수"
      ],
      "condition": []
    },
    "hold": ""
  }
];
