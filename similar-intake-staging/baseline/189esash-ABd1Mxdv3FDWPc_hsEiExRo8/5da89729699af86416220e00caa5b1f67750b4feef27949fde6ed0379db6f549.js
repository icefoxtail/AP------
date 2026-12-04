window.examTitle = "22_금당고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "22_금당고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "22_금당고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/22_금당고_1학기_기말_고2_수학I.js",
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "함수 $y = \\tan\\left(\\dfrac{x}{2} - \\dfrac{\\pi}{4}\\right) + 1$의 주기는?",
    "choices": [
      "$\\pi$",
      "$2\\pi$",
      "$3\\pi$",
      "$4\\pi$",
      "$5\\pi$"
    ],
    "answer": "②",
    "solution": "함수 $y = \\tan(ax + b) + c$의 주기는 $\\dfrac{\\pi}{|a|}$이다.\n주어진 함수에서 $x$의 계수가 $a = \\dfrac{1}{2}$이므로 구하는 주기는\n$$\\dfrac{\\pi}{\\left|\\dfrac{1}{2}\\right|} = 2\\pi$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 탄젠트함수의 주기 공식 적용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트함수 주기 공식 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인·코사인과 달리 탄젠트함수의 기본 주기가 $\\pi$임을 적용하는 단계",
    "level": "하",
    "primaryMethod": "탄젠트함수의 주기 공식 $\\dfrac{\\pi}{|a|}$에 $a=\\dfrac{1}{2}$을 대입한다.",
    "decisiveStep": "사인·코사인과 달리 탄젠트함수의 기본 주기가 $\\pi$임을 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "탄젠트함수의 주기"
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
        "삼각함수"
      ],
      "goal": [
        "주기"
      ],
      "method": [
        "공식"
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
    "points": 4.0,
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
    "content": "$0 \\le x < 3\\pi$일 때, 방정식 $\\cos x = \\dfrac{1}{2}$의 모든 실근의 합은?",
    "choices": [
      "$\\dfrac{7\\pi}{3}$",
      "$3\\pi$",
      "$\\dfrac{11\\pi}{3}$",
      "$\\dfrac{13\\pi}{3}$",
      "$5\\pi$"
    ],
    "answer": "④",
    "solution": "$0 \\le x < 3\\pi$에서 방정식 $\\cos x = \\dfrac{1}{2}$의 실근을 구하면\n$[0, 2\\pi)$에서 $x = \\dfrac{\\pi}{3},\\; \\dfrac{5\\pi}{3}$이고, $[2\\pi, 3\\pi)$에서 $x = \\dfrac{7\\pi}{3}$이다.\n따라서 모든 실근의 합은\n$$\\dfrac{\\pi}{3} + \\dfrac{5\\pi}{3} + \\dfrac{7\\pi}{3} = \\dfrac{13\\pi}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 삼각방정식 수식 문항이므로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 구간을 나누어 특수각 실근을 모두 찾아 더한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$[2\\pi, 3\\pi)$ 구간의 추가 근 $\\dfrac{7\\pi}{3}$을 빠뜨리지 않고 더하는 단계",
    "level": "하",
    "primaryMethod": "$[0, 3\\pi)$ 구간을 $[0, 2\\pi)$와 $[2\\pi, 3\\pi)$로 나누어 $\\cos x = \\frac{1}{2}$의 근을 구한다.",
    "decisiveStep": "$[2\\pi, 3\\pi)$ 구간의 추가 근 $\\dfrac{7\\pi}{3}$을 빠뜨리지 않고 더하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "삼각방정식의 해의 합"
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
        "삼각방정식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "단위원"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 4.0,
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
    "content": "그림과 같이 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{AC}} = 5$, $\\angle\\mathrm{BAC} = \\theta$($0 < \\theta < \\dfrac{\\pi}{2}$)라 할 때, $\\cos\\theta = \\dfrac{3}{5}$이다. 삼각형 $\\mathrm{ABC}$의 넓이는?\n<svg viewBox=\"0 0 240 160\" width=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"40,130 205,130 105,35\" fill=\"rgba(59,130,246,0.06)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><path d=\"M 62,130 A 22,22 0 0,0 56,115\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.4\"/><text x=\"26\" y=\"136\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">A</text><text x=\"210\" y=\"136\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">B</text><text x=\"100\" y=\"27\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">C</text><text x=\"120\" y=\"146\" font-size=\"12\" font-family=\"sans-serif\" fill=\"#1e293b\">8</text><text x=\"61\" y=\"77\" font-size=\"12\" font-family=\"sans-serif\" fill=\"#1e293b\">5</text><text x=\"68\" y=\"121\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">θ</text></svg>",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$24$",
      "$32$"
    ],
    "answer": "①",
    "solution": "$0 < \\theta < \\dfrac{\\pi}{2}$이므로 $\\sin\\theta > 0$이다. 따라서\n$$\\sin\\theta = \\sqrt{1 - \\cos^2\\theta} = \\sqrt{1 - \\left(\\dfrac{3}{5}\\right)^2} = \\dfrac{4}{5}$$\n그러므로 삼각형 $\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2} \\cdot \\overline{\\mathrm{AB}} \\cdot \\overline{\\mathrm{AC}} \\cdot \\sin\\theta = \\dfrac{1}{2} \\times 8 \\times 5 \\times \\dfrac{4}{5} = 16$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC의 두 변 8, 5와 끼인각 θ의 위치를 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sin^2\\theta + \\cos^2\\theta = 1$로 $\\sin\\theta$를 구해 넓이 공식에 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin\\theta = \\dfrac{4}{5}$를 구해 $\\dfrac{1}{2} \\cdot 8 \\cdot 5 \\cdot \\sin\\theta$를 계산하는 단계",
    "level": "하",
    "primaryMethod": "$\\cos\\theta$로부터 $\\sin\\theta$를 구한 뒤 삼각형의 넓이 공식을 적용한다.",
    "decisiveStep": "$\\sin\\theta = \\dfrac{4}{5}$를 구해 $\\dfrac{1}{2} \\cdot 8 \\cdot 5 \\cdot \\sin\\theta$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "두 변과 끼인각"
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
        "삼각형",
        "삼각비"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": 4,
    "displayNo": 4,
    "sourceOrdinal": 4,
    "points": 4.0,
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
    "content": "등차수열 $\\{a_n\\}$에 대하여 $a_3 = 5$, $a_8 = 20$일 때, $a_{12}$의 값은?",
    "choices": [
      "$26$",
      "$28$",
      "$29$",
      "$31$",
      "$32$"
    ],
    "answer": "⑤",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$라 하면\n$$a_8 - a_3 = 5d = 20 - 5 = 15 \\implies d = 3$$\n따라서 구하는 제$12$항은\n$$a_{12} = a_8 + 4d = 20 + 4 \\times 3 = 32$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열 일반항 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 항의 차로 공차를 구한 뒤 $a_{12}$를 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공차 $d = 3$을 구해 $a_{12} = 32$를 얻는 단계",
    "level": "하",
    "primaryMethod": "$a_8 - a_3 = 5d$에서 공차 $d$를 구하고 $a_{12} = a_8 + 4d$로 계산한다.",
    "decisiveStep": "공차 $d = 3$을 구해 $a_{12} = 32$를 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차수열의 일반항"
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
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "두 수열 $\\{a_n\\}$, $\\{b_n\\}$에 대하여\n$$\\sum_{k=1}^{10}(a_k + b_k) = 18, \\qquad \\sum_{k=1}^{10}(a_k - b_k) = 6$$\n일 때, $\\displaystyle\\sum_{k=1}^{10}(2a_k - 3b_k + 1)$의 값은?",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "③",
    "solution": "$A = \\displaystyle\\sum_{k=1}^{10} a_k$, $B = \\displaystyle\\sum_{k=1}^{10} b_k$라 두면 시그마의 성질에 의하여\n$$A + B = 18, \\qquad A - B = 6$$\n두 식을 연립하면 $A = 12$, $B = 6$이다. 따라서\n$$\\sum_{k=1}^{10}(2a_k - 3b_k + 1) = 2A - 3B + 10 = 2(12) - 3(6) + 10 = 16$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 시그마 선형성 연립 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "시그마의 성질과 연립일차방정식만으로 해결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $1$이 $10$번 더해져 $+10$이 됨을 정확히 계산하는 단계",
    "level": "중하",
    "primaryMethod": "$\\sum a_k$, $\\sum b_k$를 각각 구한 뒤 선형 결합과 상수항을 합산한다.",
    "decisiveStep": "상수항 $1$이 $10$번 더해져 $+10$이 됨을 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호 Σ",
      "l4": "Σ의 성질"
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
        "시그마",
        "수열"
      ],
      "goal": [
        "수열의합"
      ],
      "method": [
        "시그마",
        "연립방정식"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "함수 $y = a\\cos bx + c$의 최댓값과 최솟값이 각각 $7$, $-3$이고 주기가 $\\dfrac{\\pi}{2}$일 때, 세 상수 $a$, $b$, $c$에 대하여 $a + b + c$의 값은? (단, $a > 0$, $b < 0$)",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$a > 0$이므로 최댓값은 $a + c = 7$, 최솟값은 $-a + c = -3$이다.\n두 식을 연립하면 $2c = 4 \\implies c = 2$, $a = 5$이다.\n또한 주기가 $\\dfrac{\\pi}{2}$이고 $b < 0$이므로\n$$\\dfrac{2\\pi}{|b|} = \\dfrac{2\\pi}{-b} = \\dfrac{\\pi}{2} \\implies b = -4$$\n따라서 $a + b + c = 5 + (-4) + 2 = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 삼각함수의 최댓값·최솟값·주기 미정계수 결정 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진폭·평행이동·주기 공식을 연립해 미정계수를 확정한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$b < 0$ 조건으로부터 $|b| = -b = 4$, 즉 $b = -4$를 선택하는 단계",
    "level": "중하",
    "primaryMethod": "최댓값·최솟값으로 $a, c$를 구하고 주기 공식과 $b<0$ 조건으로 $b$를 결정한다.",
    "decisiveStep": "$b < 0$ 조건으로부터 $|b| = -b = 4$, 즉 $b = -4$를 선택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "미정계수 결정"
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
        "삼각함수",
        "최댓값",
        "최솟값",
        "주기"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "연립방정식"
      ],
      "condition": [
        "부호"
      ]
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
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$0 \\le x < \\pi$에서 함수 $y = \\cos^2 x + 2\\sin x - 3$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m$의 값은?",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{5}{4}$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$\\cos^2 x = 1 - \\sin^2 x$를 대입하고 $t = \\sin x$로 치환하면 $0 \\le x < \\pi$에서 $0 \\le t \\le 1$이다.\n$$y = (1 - t^2) + 2t - 3 = -t^2 + 2t - 2 = -(t - 1)^2 - 1$$\n이차함수 $y = -(t - 1)^2 - 1$은 $0 \\le t \\le 1$에서 $t = 1$일 때 최댓값 $M = -1$, $t = 0$일 때 최솟값 $m = -2$를 갖는다.\n따라서 $M - m = -1 - (-2) = 1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 삼각함수 치환 이차함수 최대·최소 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sin x = t$로 치환해 제한된 범위 $[0, 1]$에서 이차함수의 최대·최소를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환된 범위 $0 \\le t \\le 1$에서 꼭짓점 $t=1$과 경계 $t=0$을 대입하는 단계",
    "level": "중",
    "primaryMethod": "$\\cos^2 x = 1-\\sin^2 x$로 통일하고 $t=\\sin x \\in [0, 1]$에서 이차함수의 최댓값·최솟값을 구한다.",
    "decisiveStep": "치환된 범위 $0 \\le t \\le 1$에서 꼭짓점 $t=1$과 경계 $t=0$을 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수를 포함한 식의 최대·최소",
      "l4": "치환을 이용한 최대·최소"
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
        "삼각함수",
        "범위"
      ],
      "goal": [
        "최댓값",
        "최솟값"
      ],
      "method": [
        "치환",
        "이차함수"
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
    "content": "그림과 같이 삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{BAC} = 105^\\circ$, $\\angle\\mathrm{ABC} = 45^\\circ$, $\\overline{\\mathrm{AB}} = 5$일 때, 이 삼각형의 외접원의 반지름의 길이는?\n<svg viewBox=\"0 0 250 170\" width=\"230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"45,135 205,135 88,42\" fill=\"rgba(16,185,129,0.06)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><text x=\"31\" y=\"141\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">A</text><text x=\"210\" y=\"141\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">B</text><text x=\"84\" y=\"34\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">C</text><text x=\"122\" y=\"152\" font-size=\"12\" font-family=\"sans-serif\" fill=\"#1e293b\">5</text><text x=\"53\" y=\"127\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#2563eb\">105°</text><text x=\"165\" y=\"127\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#2563eb\">45°</text></svg>",
    "choices": [
      "$5$",
      "$5\\sqrt{2}$",
      "$\\dfrac{5\\sqrt{3}}{2}$",
      "$10$",
      "$10\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "삼각형의 세 내각의 합이 $180^\\circ$이므로\n$$\\angle\\mathrm{ACB} = 180^\\circ - (105^\\circ + 45^\\circ) = 30^\\circ$$\n외접원의 반지름의 길이를 $R$이라 하면 사인법칙에 의하여\n$$2R = \\dfrac{\\overline{\\mathrm{AB}}}{\\sin 30^\\circ} = \\dfrac{5}{\\frac{1}{2}} = 10$$\n따라서 $R = 5$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC의 두 내각 105°, 45°와 변 AB=5의 위치를 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 한 내각 $30^\\circ$를 구한 뒤 사인법칙에 대입하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\angle\\mathrm{ACB} = 30^\\circ$를 찾아 사인법칙에 대입하는 단계",
    "level": "중하",
    "primaryMethod": "$\\angle C = 30^\\circ$를 먼저 구한 뒤 사인법칙 $2R = \\dfrac{c}{\\sin C}$를 적용한다.",
    "decisiveStep": "$\\angle\\mathrm{ACB} = 30^\\circ$를 찾아 사인법칙에 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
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
        "사인법칙"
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
    "points": 4.2,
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
    "content": "세 수 $a$, $6$, $b$가 이 순서대로 등차수열을 이루고, 세 수 $2$, $a$, $b$가 이 순서대로 등비수열을 이룰 때, $b - 2a$의 값은? (단, $a < 0$)",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$30$",
      "$36$"
    ],
    "answer": "④",
    "solution": "세 수 $a, 6, b$가 등차수열을 이루므로 등차중항에 의해 $a + b = 12$, 즉 $b = 12 - a$이다.\n세 수 $2, a, b$가 등비수열을 이루므로 등비중항에 의해 $a^2 = 2b$이다.\n$b = 12 - a$를 대입하면\n$$a^2 = 2(12 - a) \\implies a^2 + 2a - 24 = 0 \\implies (a + 6)(a - 4) = 0$$\n$a < 0$이므로 $a = -6$, $b = 18$이다.\n따라서 $b - 2a = 18 - 2(-6) = 30$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차중항과 등비중항 연립 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 중항 조건을 연립해 이차방정식을 풀면 해결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2 + 2a - 24 = 0$에서 음수 해 $a = -6$을 선택하는 단계",
    "level": "중",
    "primaryMethod": "등차중항과 등비중항 식을 연립하고 $a<0$ 조건으로 유일해를 선택한다.",
    "decisiveStep": "$a^2 + 2a - 24 = 0$에서 음수 해 $a = -6$을 선택하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등차중항과 등비중항"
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
        "등비중항",
        "연립방정식"
      ],
      "condition": [
        "부호"
      ]
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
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
    "content": "$\\displaystyle\\sum_{k=1}^{10}\\dfrac{2}{4k^2 + 8k + 3}$의 값은?",
    "choices": [
      "$\\dfrac{16}{69}$",
      "$\\dfrac{18}{69}$",
      "$\\dfrac{20}{69}$",
      "$\\dfrac{22}{69}$",
      "$\\dfrac{25}{69}$"
    ],
    "answer": "③",
    "solution": "분모를 인수분해하면 $4k^2 + 8k + 3 = (2k + 1)(2k + 3)$이므로 부분분수로 분해하면\n$$\\dfrac{2}{(2k + 1)(2k + 3)} = \\dfrac{1}{2k + 1} - \\dfrac{1}{2k + 3}$$\n따라서 구하는 합은\n$$\\sum_{k=1}^{10}\\left(\\dfrac{1}{2k + 1} - \\dfrac{1}{2k + 3}\\right) = \\left(\\dfrac{1}{3} - \\dfrac{1}{5}\\right) + \\left(\\dfrac{1}{5} - \\dfrac{1}{7}\\right) + \\cdots + \\left(\\dfrac{1}{21} - \\dfrac{1}{23}\\right) = \\dfrac{1}{3} - \\dfrac{1}{23} = \\dfrac{20}{69}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 부분분수 망원합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 부분분수 소거만으로 해결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속한 홀수 역수 차로 분해되어 $\\dfrac{1}{3} - \\dfrac{1}{23}$만 남는 단계",
    "level": "중",
    "primaryMethod": "분모를 $(2k+1)(2k+3)$으로 인수분해한 뒤 부분분수 분해해 망원합을 구한다.",
    "decisiveStep": "연속한 홀수 역수 차로 분해되어 $\\dfrac{1}{3} - \\dfrac{1}{23}$만 남는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수를 이용한 수열의 합"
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
        "시그마",
        "분수식"
      ],
      "goal": [
        "수열의합"
      ],
      "method": [
        "부분분수",
        "망원합"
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$x$에 대한 이차방정식\n$$(\\sin C - \\sin A)x^2 - 2x\\sin B + (\\sin C + \\sin A) = 0$$\n이 중근을 가질 때, 삼각형 $\\mathrm{ABC}$는 어떤 삼각형인가? (단, $a \\ne c$)",
    "choices": [
      "$\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형",
      "$\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형",
      "$\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형",
      "$a = b$인 이등변삼각형",
      "정삼각형"
    ],
    "answer": "①",
    "solution": "$a \\ne c$이므로 사인법칙에 의해 $\\sin C - \\sin A \\ne 0$이다.\n이차방정식이 중근을 가지므로 판별식 $D = 0$이다.\n$$\\dfrac{D}{4} = \\sin^2 B - (\\sin C - \\sin A)(\\sin C + \\sin A) = \\sin^2 B - \\sin^2 C + \\sin^2 A = 0$$\n즉 $\\sin^2 A + \\sin^2 B = \\sin^2 C$이다. 삼각형 $\\mathrm{ABC}$의 외접원의 반지름을 $R$이라 하면 사인법칙에 의해\n$$\\left(\\dfrac{a}{2R}\\right)^2 + \\left(\\dfrac{b}{2R}\\right)^2 = \\left(\\dfrac{c}{2R}\\right)^2 \\implies a^2 + b^2 = c^2$$\n따라서 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 이차방정식 판별식과 사인법칙 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 $D=0$ 식에 사인법칙을 대입하면 피타고라스 관계식이 도출된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2 + b^2 = c^2$로부터 $\\angle\\mathrm{C} = 90^\\circ$임을 판별하는 단계",
    "level": "중",
    "primaryMethod": "판별식 $D/4=0$에서 $\\sin^2 A + \\sin^2 B = \\sin^2 C$를 얻고 사인법칙으로 변의 관계식으로 바꾼다.",
    "decisiveStep": "$a^2 + b^2 = c^2$로부터 $\\angle\\mathrm{C} = 90^\\circ$임을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "삼각형의 모양 판별"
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
        "이차방정식",
        "삼각형"
      ],
      "goal": [
        "삼각형"
      ],
      "method": [
        "판별식",
        "사인법칙"
      ],
      "condition": [
        "중근"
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
    "content": "수열 $\\{a_n\\}$이 첫째항이 $3$이고 공비가 $9$인 등비수열일 때, $\\displaystyle\\sum_{k=1}^{n}\\log_{27} a_k = 48$을 만족시키는 자연수 $n$의 값은?",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "등비수열 $\\{a_n\\}$의 일반항은\n$$a_k = 3 \\cdot 9^{k-1} = 3 \\cdot 3^{2k-2} = 3^{2k-1}$$\n이므로 로그의 성질에 의하여\n$$\\log_{27} a_k = \\log_{3^3} 3^{2k-1} = \\dfrac{2k - 1}{3}$$\n따라서\n$$\\sum_{k=1}^{n}\\log_{27} a_k = \\dfrac{1}{3}\\sum_{k=1}^{n}(2k - 1) = \\dfrac{n^2}{3} = 48$$\n$n^2 = 144$이고 $n$은 자연수이므로 $n = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등비수열·로그·시그마 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항을 $3$의 거듭제곱으로 정리해 로그를 없앤 뒤 홀수의 합 공식을 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sum_{k=1}^n (2k-1) = n^2$을 이용해 $\\dfrac{n^2}{3}=48$을 푸는 단계",
    "level": "중",
    "primaryMethod": "$a_k = 3^{2k-1}$로 나타내고 $\\log_{27} a_k = \\frac{2k-1}{3}$을 합산한다.",
    "decisiveStep": "$\\sum_{k=1}^n (2k-1) = n^2$을 이용해 $\\dfrac{n^2}{3}=48$을 푸는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "로그와 수열의 합"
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
        "등비수열",
        "로그",
        "시그마"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "로그",
        "시그마"
      ],
      "condition": [
        "자연수"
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
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "그림은 $0 \\le x \\le \\pi$에서 두 함수 $y = \\tan x$와 $y = a\\sin bx$의 그래프이다. 함수 $y = a\\sin bx$의 주기가 $\\pi$이고 두 함수의 그래프가 점 $\\left(\\dfrac{\\pi}{3}, c\\right)$에서 만날 때, 세 상수 $a$, $b$, $c$에 대하여 $2a + b + c^2$의 값은? (단, $a > 0$, $b > 0$)\n<svg viewBox=\"0 0 280 200\" width=\"260\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"20\" y1=\"110\" x2=\"265\" y2=\"110\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"40\" y1=\"15\" x2=\"40\" y2=\"190\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"130\" y1=\"15\" x2=\"130\" y2=\"190\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><path d=\"M 40,110 Q 85,105 118,20\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><path d=\"M 142,190 Q 175,115 220,110\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><path d=\"M 40,110 C 65,30 105,30 130,110 C 155,190 195,190 220,110\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><circle cx=\"100\" cy=\"48\" r=\"3.2\" fill=\"#dc2626\"/><line x1=\"100\" y1=\"48\" x2=\"100\" y2=\"110\" stroke=\"#dc2626\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"40\" y1=\"48\" x2=\"100\" y2=\"48\" stroke=\"#dc2626\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"26\" y=\"123\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"93\" y=\"124\" font-size=\"11\" font-family=\"serif\">π/3</text><text x=\"125\" y=\"124\" font-size=\"11\" font-family=\"serif\">π/2</text><text x=\"216\" y=\"124\" font-size=\"11\" font-family=\"serif\">π</text><text x=\"28\" y=\"52\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">c</text><text x=\"186\" y=\"34\" font-size=\"11\" font-family=\"serif\" fill=\"#1e293b\">y = tan x</text><text x=\"172\" y=\"178\" font-size=\"11\" font-family=\"serif\" fill=\"#2563eb\">y = a sin bx</text></svg>",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "함수 $y = a\\sin bx$의 주기가 $\\pi$이고 $b > 0$이므로\n$$\\dfrac{2\\pi}{b} = \\pi \\implies b = 2$$\n두 그래프가 점 $\\left(\\dfrac{\\pi}{3}, c\\right)$에서 만나므로 $y = \\tan x$에 대입하면\n$$c = \\tan\\dfrac{\\pi}{3} = \\sqrt{3}$$\n또한 점 $\\left(\\dfrac{\\pi}{3}, \\sqrt{3}\\right)$이 $y = a\\sin 2x$ 위의 점이므로\n$$a\\sin\\dfrac{2\\pi}{3} = \\sqrt{3} \\implies a \\cdot \\dfrac{\\sqrt{3}}{2} = \\sqrt{3} \\implies a = 2$$\n따라서 $2a + b + c^2 = 2(2) + 2 + (\\sqrt{3})^2 = 9$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "주기 π를 갖는 사인 곡선과 탄젠트 곡선의 교점 (π/3, c)를 시각적으로 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기로 $b$를 구하고 교점 좌표를 두 함수에 순차 대입해 $c, a$를 결정한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\tan\\dfrac{\\pi}{3} = \\sqrt{3}$과 $a\\sin\\dfrac{2\\pi}{3} = \\sqrt{3}$을 연결하는 단계",
    "level": "중",
    "primaryMethod": "주기로 $b=2$를 구하고 교점 $x=\\dfrac{\\pi}{3}$을 두 식에 대입해 $c, a$를 구한다.",
    "decisiveStep": "$\\tan\\dfrac{\\pi}{3} = \\sqrt{3}$과 $a\\sin\\dfrac{2\\pi}{3} = \\sqrt{3}$을 연결하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "그래프의 교점"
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
        "그래프",
        "삼각함수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "연립방정식"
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
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "그림과 같이 길이가 $6$인 선분 $\\mathrm{AB}$를 지름으로 하는 반원 위에 한 점 $\\mathrm{C}$가 있다. $\\angle\\mathrm{CAB} = \\alpha$, $\\angle\\mathrm{CBA} = \\beta$이고 $\\overline{\\mathrm{AC}} = 2\\sqrt{5}$일 때, $\\cos(\\alpha + 2\\beta)$의 값은?\n<svg viewBox=\"0 0 260 150\" width=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><path d=\"M 30,120 A 100,100 0 0,1 230,120 Z\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><polygon points=\"30,120 230,120 182,34\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"18\" y=\"128\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"234\" y=\"128\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"184\" y=\"27\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"62\" y=\"114\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">α</text><text x=\"200\" y=\"113\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">β</text><text x=\"125\" y=\"137\" font-size=\"12\" font-family=\"sans-serif\">6</text></svg>",
    "choices": [
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{\\sqrt{3}}{3}$",
      "$-\\dfrac{2\\sqrt{2}}{3}$",
      "$-\\dfrac{\\sqrt{5}}{3}$",
      "$-\\dfrac{\\sqrt{6}}{3}$"
    ],
    "answer": "④",
    "solution": "선분 $\\mathrm{AB}$가 반원의 지름이므로 원주각의 성질에 의해 $\\angle\\mathrm{ACB} = \\dfrac{\\pi}{2}$이다.\n따라서 $\\alpha + \\beta = \\dfrac{\\pi}{2}$이므로 $\\alpha + 2\\beta = \\dfrac{\\pi}{2} + \\beta$이다.\n삼각함수의 성질에 의하여\n$$\\cos(\\alpha + 2\\beta) = \\cos\\left(\\dfrac{\\pi}{2} + \\beta\\right) = -\\sin\\beta$$\n직각삼각형 $\\mathrm{ABC}$에서 $\\sin\\beta = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{2\\sqrt{5}}{6} = \\dfrac{\\sqrt{5}}{3}$이므로\n$$\\cos(\\alpha + 2\\beta) = -\\dfrac{\\sqrt{5}}{3}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "지름 AB=6인 반원 위의 점 C와 원주각 관계 α, β를 명확히 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지름에 대한 원주각 $90^\\circ$와 각변환 공식만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\cos\\left(\\dfrac{\\pi}{2} + \\beta\\right) = -\\sin\\beta$로 각변환하는 단계",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=\\frac{\\pi}{2}$를 이용해 $\\cos(\\alpha+2\\beta)=-\\sin\\beta$로 바꾼 뒤 직각삼각형 삼각비를 적용한다.",
    "decisiveStep": "$\\cos\\left(\\dfrac{\\pi}{2} + \\beta\\right) = -\\sin\\beta$로 각변환하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 성질",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수의 성질과 도형"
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
        "반원",
        "삼각형"
      ],
      "goal": [
        "삼각비"
      ],
      "method": [
        "삼각함수의성질"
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
    "content": "자연수 $n$에 대하여 $0 \\le x < 2^{n+1}$일 때, 부등식\n$$\\sin\\left(\\dfrac{\\pi}{2^n}x\\right) \\ge \\dfrac{\\sqrt{3}}{2}$$\n을 만족시키는 서로 다른 모든 자연수 $x$의 개수를 $a_n$이라 하자. $\\displaystyle\\sum_{n=1}^{8} a_n$의 값은?",
    "choices": [
      "$166$",
      "$168$",
      "$170$",
      "$172$",
      "$174$"
    ],
    "answer": "③",
    "solution": "$t = \\dfrac{\\pi}{2^n}x$라 하면 $0 \\le x < 2^{n+1}$에서 $0 \\le t < 2\\pi$이다.\n부등식 $\\sin t \\ge \\dfrac{\\sqrt{3}}{2}$의 해는 $\\dfrac{\\pi}{3} \\le t \\le \\dfrac{2\\pi}{3}$이므로\n$$\\dfrac{\\pi}{3} \\le \\dfrac{\\pi}{2^n}x \\le \\dfrac{2\\pi}{3} \\implies \\dfrac{2^n}{3} \\le x \\le \\dfrac{2^{n+1}}{3}$$\n$n = 1, 2, \\dots, 8$에 대하여 구간 $\\left[\\dfrac{2^n}{3}, \\dfrac{2^{n+1}}{3}\\right]$에 속하는 자연수 $x$의 개수 $a_n$을 구하면 다음과 같다.\n$n = 1$: $\\left[\\dfrac{2}{3}, \\dfrac{4}{3}\\right] \\to \\{1\\} \\implies a_1 = 1$\n$n = 2$: $\\left[\\dfrac{4}{3}, \\dfrac{8}{3}\\right] \\to \\{2\\} \\implies a_2 = 1$\n$n = 3$: $\\left[\\dfrac{8}{3}, \\dfrac{16}{3}\\right] \\to \\{3, 4, 5\\} \\implies a_3 = 3$\n$n = 4$: $\\left[\\dfrac{16}{3}, \\dfrac{32}{3}\\right] \\to \\{6, 7, 8, 9, 10\\} \\implies a_4 = 5$\n같은 방법으로 $a_5 = 11$, $a_6 = 21$, $a_7 = 43$, $a_8 = 85$이다.\n따라서 구하는 합은\n$$\\sum_{n=1}^{8} a_n = 1 + 1 + 3 + 5 + 11 + 21 + 43 + 85 = 170$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 삼각부등식과 정수 개수 수열 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x$의 부등식 구간에 속한 자연수 개수를 $n$별로 나열·규칙화하면 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2^n$을 $3$으로 나눈 나머지가 $n$의 홀짝에 따라 $2, 1$로 교대함을 파악해 개수를 세는 단계",
    "level": "상",
    "primaryMethod": "삼각부등식을 $x$의 구간 $\\frac{2^n}{3} \\le x \\le \\frac{2^{n+1}}{3}$으로 변환해 자연수 개수를 구한다.",
    "decisiveStep": "$2^n$을 $3$으로 나눈 나머지가 $n$의 홀짝에 따라 $2, 1$로 교대함을 파악해 개수를 세는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "삼각부등식과 수열의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "삼각부등식",
        "수열"
      ],
      "goal": [
        "개수",
        "수열의합"
      ],
      "method": [
        "치환",
        "삼각부등식"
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "공차가 $4$인 등차수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 다음 조건을 만족시킬 때, $S_{20}$의 값은?\n<br>\n(가) $S_l = S_m$($l < m$)을 만족시키는 두 자연수 $l$, $m$의 모든 순서쌍 $(l, m)$의 개수는 $8$이다.<br>\n(나) $S_n = 0$인 자연수 $n$은 짝수이다.",
    "choices": [
      "$80$",
      "$100$",
      "$120$",
      "$140$",
      "$160$"
    ],
    "answer": "①",
    "solution": "등차수열의 합 $S_n$은 $n$에 대한 이차식(상수항 $0$)이고 공차가 $4 > 0$이므로 아래로 볼록한 포물선 위의 점들이다.\n조건 (나)에 의해 $S_{2k} = 0$($k$는 자연수)이라 하면 대칭성에 의해 $S_l = S_m$($1 \\le l < m$)은 $l + m = 2k$일 때 성립한다.\n즉 $l = 1, 2, \\dots, k - 1$에 대응하는 $(k - 1)$개의 순서쌍이 존재하므로 조건 (가)에 의해 $k - 1 = 8$, 즉 $k = 9$이고 $S_{18} = 0$이다.\n등차수열의 합 공식과 대칭성에 의해 $a_1 + a_{18} = a_9 + a_{10} = 0$이고, 공차 $a_{10} - a_9 = 4$이므로\n$$a_9 = -2, \\qquad a_{10} = 2$$\n따라서 $a_1 = a_9 - 8 \\times 4 = -34$이므로\n$$S_{20} = \\dfrac{20(2 \\times (-34) + 19 \\times 4)}{2} = 10 \\times (-68 + 76) = 80$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열 합의 대칭성 추론 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순서쌍 개수로부터 $S_{18}=0$을 추론한 뒤 등차중항으로 $a_9, a_{10}$을 구한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$l+m=2k$의 순서쌍 개수가 $k-1=8$임을 통해 $S_{18}=0$을 확정하는 단계",
    "level": "상",
    "primaryMethod": "$S_l=S_m$의 순서쌍 개수 $8$로부터 $S_{18}=0$을 구하고 $a_9+a_{10}=0$을 이용한다.",
    "decisiveStep": "$l+m=2k$의 순서쌍 개수가 $k-1=8$임을 통해 $S_{18}=0$을 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "등차수열 합의 대칭성"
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
        "수열의합"
      ],
      "method": [
        "대칭성",
        "등차수열"
      ],
      "condition": [
        "개수"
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
    "points": 5.0,
    "questionType": "단답형",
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
      "단답형",
      "삼각함수"
    ],
    "content": "[단답형 1] 자연수 $n$에 대하여 $-n\\pi < x < n\\pi$에서 정의된 두 함수 $f(x) = \\tan x$, $g(x) = 2\\sin x$가 있다. 방정식 $f(x) = g(x)$의 서로 다른 실근의 개수를 $a_n$이라 할 때, $\\displaystyle\\sum_{k=1}^{10} a_k$의 값을 구하시오.",
    "choices": [],
    "answer": "$210$",
    "solution": "$\\tan x$가 정의되려면 $\\cos x \\ne 0$이어야 한다. 방정식 $\\tan x = 2\\sin x$에서\n$$\\dfrac{\\sin x}{\\cos x} = 2\\sin x \\implies \\sin x\\left(\\dfrac{1}{\\cos x} - 2\\right) = 0$$\n이므로 $\\sin x = 0$ 또는 $\\cos x = \\dfrac{1}{2}$이다. (두 경우 모두 $\\cos x \\ne 0$을 만족한다.)\n열린구간 $(-n\\pi, n\\pi)$에서:\n(1) $\\sin x = 0$의 해는 $x = m\\pi$($-(n-1) \\le m \\le n-1$인 정수)로 총 $2n - 1$개이다.\n(2) $\\cos x = \\dfrac{1}{2}$의 해는 길이 $2\\pi$인 각 주기마다 $2$개씩(양쪽 끝점 $\\pm n\\pi$는 해가 아님) 존재하므로 총 $2n$개이다.\n두 집합은 서로소이므로 $a_n = (2n - 1) + 2n = 4n - 1$이다. 따라서\n$$\\sum_{k=1}^{10} a_k = \\sum_{k=1}^{10}(4k - 1) = 4 \\cdot \\dfrac{10 \\times 11}{2} - 10 = 220 - 10 = 210$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 삼각방정식의 실근 개수 수열 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "방정식을 $\\sin x=0$과 $\\cos x=\\frac{1}{2}$로 분리해 구간 내 근의 개수를 센다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "열린구간 경계 $\\pm n\\pi$가 $\\sin x = 0$에서 제외되어 $2n-1$개가 됨을 정확히 세는 단계",
    "level": "중",
    "primaryMethod": "$\\tan x = 2\\sin x$를 $\\sin x=0$ 또는 $\\cos x=\\frac{1}{2}$로 정리해 열린구간 $(-n\\pi, n\\pi)$의 근 개수를 구한다.",
    "decisiveStep": "열린구간 경계 $\\pm n\\pi$가 $\\sin x = 0$에서 제외되어 $2n-1$개가 됨을 정확히 세는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "삼각방정식의 실근의 개수"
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
        "삼각방정식",
        "범위"
      ],
      "goal": [
        "개수",
        "수열의합"
      ],
      "method": [
        "삼각방정식",
        "시그마"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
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
      "단답형",
      "수열"
    ],
    "content": "[단답형 2] 다음 조건을 만족시키는 모든 수열 $\\{a_n\\}$에 대하여 $16a_1 + \\displaystyle\\sum_{k=5}^{25} a_k$의 최솟값을 구하시오.\n<br>\n(가) $a_5 = 4$<br>\n(나) 모든 자연수 $n$에 대하여\n$$a_{n+1} = \\begin{cases} \\dfrac{5}{a_n} & (a_n\\text{의 값이 정수인 경우}) \\\\[6pt] 2a_n - 1 & (a_n\\text{의 값이 정수가 아닌 경우}) \\end{cases}$$",
    "choices": [],
    "answer": "$68$",
    "solution": "먼저 $a_5 = 4$로부터 이후 항을 차례로 구하면 다음과 같다.\n$a_5 = 4$(정수) $\\implies a_6 = \\dfrac{5}{4}$, $a_7 = 2\\cdot\\dfrac{5}{4} - 1 = \\dfrac{3}{2}$, $a_8 = 2\\cdot\\dfrac{3}{2} - 1 = 2$(정수), $a_9 = \\dfrac{5}{2}$, $a_{10} = 2\\cdot\\dfrac{5}{2} - 1 = 4$.\n즉 $n \\ge 5$인 항은 주기가 $5$인 순환수열 $4, \\dfrac{5}{4}, \\dfrac{3}{2}, 2, \\dfrac{5}{2}, \\dots$이므로\n$$\\sum_{k=5}^{25} a_k = 4\\left(4 + \\dfrac{5}{4} + \\dfrac{3}{2} + 2 + \\dfrac{5}{2}\\right) + 4 = 4 \\times \\dfrac{45}{4} + 4 = 49$$\n이제 $a_5 = 4$에서 거꾸로 가능한 $a_1$을 찾자.\n1) $a_4$: $\\dfrac{5}{x} = 4$를 만족하는 정수는 없으므로 $2a_4 - 1 = 4 \\implies a_4 = \\dfrac{5}{2}$(유일).\n2) $a_3$: $\\dfrac{5}{x} = \\dfrac{5}{2}$에서 정수 $x = 2$, $2x - 1 = \\dfrac{5}{2}$에서 비정수 $x = \\dfrac{7}{4}$. 즉 $a_3 \\in \\left\\{2, \\dfrac{7}{4}\\right\\}$.\n3) $a_2$: 각 경우에서 $\\dfrac{5}{x}$ 꼴은 정수가 없으므로 $2x - 1 = 2 \\implies \\dfrac{3}{2}$, $2x - 1 = \\dfrac{7}{4} \\implies \\dfrac{11}{8}$.\n4) $a_1$: 마찬가지로 역추적하면 $a_1 \\in \\left\\{\\dfrac{5}{4}, \\dfrac{19}{16}\\right\\}$이다.\n따라서 $a_1$의 최솟값은 $\\dfrac{19}{16}$이므로 구하는 최솟값은\n$$16 \\times \\dfrac{19}{16} + 49 = 19 + 49 = 68$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 귀납적 정의 수열의 순환성 및 역추적 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n \\ge 5$의 주기 $5$ 순환성과 $a_5 \\to a_1$ 역추적 분기표로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_4 = \\dfrac{5}{2}$에서 $a_3$으로 역추적할 때 정수 분기($2$)와 비정수 분기($\\frac{7}{4}$)를 모두 찾는 단계",
    "level": "상",
    "primaryMethod": "$n \\ge 5$의 주기성을 먼저 구한 뒤 $a_5=4$에서 $a_1$을 역추적해 최솟값을 찾는다.",
    "decisiveStep": "$a_4 = \\dfrac{5}{2}$에서 $a_3$으로 역추적할 때 정수 분기($2$)와 비정수 분기($\\frac{7}{4}$)를 모두 찾는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "귀납적 정의의 역추적"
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
        "수열",
        "귀납적정의"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "경우분류",
        "계차수열"
      ],
      "condition": [
        "정수"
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
    "content": "[서술형 1] 자연수 $n$에 대하여 $0 < x < n\\pi$일 때, 방정식 $|\\cos x| = \\dfrac{4}{n}$의 모든 실근의 개수를 $a_n$이라 하자. $\\displaystyle\\sum_{n=1}^{8} a_n$의 값을 구하시오.",
    "choices": [],
    "answer": "$55$",
    "solution": "$0 < x < n\\pi$에서 $y = |\\cos x|$의 주기는 $\\pi$이고, 최댓값은 $1$, 최솟값은 $0$이다.\n(1) $n = 1, 2, 3$일 때: $\\dfrac{4}{n} > 1$이므로 방정식 $|\\cos x| = \\dfrac{4}{n}$의 실근은 없다. 따라서 $a_1 = a_2 = a_3 = 0$이다.\n(2) $n = 4$일 때: $0 < x < 4\\pi$에서 $|\\cos x| = 1$을 만족시키는 $x$는 $x = \\pi, 2\\pi, 3\\pi$이므로 $a_4 = 3$이다. (양쪽 끝점 $0, 4\\pi$는 포함되지 않는다.)\n(3) $n = 5, 6, 7, 8$일 때: $0 < \\dfrac{4}{n} < 1$이므로 각 구간 $(m\\pi, (m+1)\\pi)$($0 \\le m \\le n-1$)마다 $|\\cos x| = \\dfrac{4}{n}$의 실근이 $2$개씩 존재한다. 따라서 $a_n = 2n$이다.\n그러므로 $a_5 = 10$, $a_6 = 12$, $a_7 = 14$, $a_8 = 16$이고, 구하는 합은\n$$\\sum_{n=1}^{8} a_n = 0 + 0 + 0 + 3 + 10 + 12 + 14 + 16 = 55$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 절댓값 삼각방정식의 실근 개수 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n \\le 3$, $n=4$, $n \\ge 5$로 경우를 나누어 근의 개수를 합산하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n=4$일 때 열린구간 $(0, 4\\pi)$에서 $x=0, 4\\pi$가 제외되어 $a_4 = 3$임을 놓치지 않는 단계",
    "level": "중",
    "primaryMethod": "$\\dfrac{4}{n}$과 $1$의 대소 관계에 따라 $n \\le 3$, $n=4$, $n \\ge 5$로 나누어 $a_n$을 구한다.",
    "decisiveStep": "$n=4$일 때 열린구간 $(0, 4\\pi)$에서 $x=0, 4\\pi$가 제외되어 $a_4 = 3$임을 놓치지 않는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "삼각방정식의 실근의 개수"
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
        "삼각방정식",
        "절댓값",
        "범위"
      ],
      "goal": [
        "개수",
        "수열의합"
      ],
      "method": [
        "경우분류",
        "시그마"
      ],
      "condition": [
        "자연수"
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
    "variationType": "ADVANCED",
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
    "content": "[서술형 2] 모든 항이 양수인 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $a_1 = 4$이고, $2$ 이상의 모든 자연수 $n$에 대하여\n$$\\sqrt{S_{n-1}} + \\sqrt{S_n} = \\dfrac{a_n}{2}$$\n가 성립할 때, $a_{20}$의 값을 구하시오.",
    "choices": [],
    "answer": "$156$",
    "solution": "$n \\ge 2$일 때 $a_n = S_n - S_{n-1} = (\\sqrt{S_n} - \\sqrt{S_{n-1}})(\\sqrt{S_n} + \\sqrt{S_{n-1}})$이므로 주어진 등식은\n$$\\sqrt{S_{n-1}} + \\sqrt{S_n} = \\dfrac{(\\sqrt{S_n} - \\sqrt{S_{n-1}})(\\sqrt{S_n} + \\sqrt{S_{n-1}})}{2}$$\n모든 항이 양수이므로 $\\sqrt{S_n} + \\sqrt{S_{n-1}} > 0$이다. 양변을 $\\sqrt{S_n} + \\sqrt{S_{n-1}}$로 나누면\n$$\\sqrt{S_n} - \\sqrt{S_{n-1}} = 2 \\qquad (n \\ge 2)$$\n따라서 수열 $\\{\\sqrt{S_n}\\}$은 첫째항이 $\\sqrt{S_1} = \\sqrt{a_1} = 2$이고 공차가 $2$인 등차수열이다.\n$$\\sqrt{S_n} = 2 + 2(n - 1) = 2n \\implies S_n = 4n^2$$\n그러므로 제$20$항은\n$$a_{20} = S_{20} - S_{19} = 4(20^2 - 19^2) = 4 \\times 39 = 156$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수열의 합과 일반항 관계식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 공식 인수분해로 $\\{\\sqrt{S_n}\\}$이 등차수열임을 보이면 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{S_n} - \\sqrt{S_{n-1}} = 2$로부터 $S_n = 4n^2$을 도출하는 단계",
    "level": "상",
    "primaryMethod": "$a_n = S_n - S_{n-1}$을 $(\\sqrt{S_n}-\\sqrt{S_{n-1}})(\\sqrt{S_n}+\\sqrt{S_{n-1}})$로 인수분해한다.",
    "decisiveStep": "$\\sqrt{S_n} - \\sqrt{S_{n-1}} = 2$로부터 $S_n = 4n^2$을 도출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "Sn과 an의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-08-ARITHMETIC_SEQUENCE"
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
        "인수분해",
        "등차수열"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  }
];
