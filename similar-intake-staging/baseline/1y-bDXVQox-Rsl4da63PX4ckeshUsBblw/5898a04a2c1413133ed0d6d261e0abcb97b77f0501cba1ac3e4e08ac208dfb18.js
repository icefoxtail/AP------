window.examTitle = "22_팔마고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "22_팔마고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "22_팔마고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/22_팔마고_1학기_기말_고2_수학I.js",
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
    "sourceQuestionNo": 1,
    "displayNo": 1,
    "sourceOrdinal": 1,
    "points": 3.5,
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
    "content": "다음 식을 간단히 하면?\n$$2\\sin\\left(\\dfrac{7}{6}\\pi\\right) + \\sqrt{3}\\tan\\left(\\dfrac{11}{6}\\pi\\right) - 2\\cos\\left(\\dfrac{4}{3}\\pi\\right)$$",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "③",
    "solution": "각 변환을 이용하면 다음과 같다.\n$\\sin\\left(\\dfrac{7}{6}\\pi\\right) = \\sin\\left(\\pi + \\dfrac{\\pi}{6}\\right) = -\\sin\\dfrac{\\pi}{6} = -\\dfrac{1}{2}$\n$\\tan\\left(\\dfrac{11}{6}\\pi\\right) = \\tan\\left(2\\pi - \\dfrac{\\pi}{6}\\right) = -\\tan\\dfrac{\\pi}{6} = -\\dfrac{1}{\\sqrt{3}}$\n$\\cos\\left(\\dfrac{4}{3}\\pi\\right) = \\cos\\left(\\pi + \\dfrac{\\pi}{3}\\right) = -\\cos\\dfrac{\\pi}{3} = -\\dfrac{1}{2}$\n주어진 식에 대입하면\n$$2\\left(-\\dfrac{1}{2}\\right) + \\sqrt{3}\\left(-\\dfrac{1}{\\sqrt{3}}\\right) - 2\\left(-\\dfrac{1}{2}\\right) = -1 - 1 + 1 = -1$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 삼각함수 특수각 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환으로 특수각의 삼각함수 값을 구해 사칙연산으로 완결한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin\\frac{7\\pi}{6}=-\\frac{1}{2}$, $\\tan\\frac{11\\pi}{6}=-\\frac{1}{\\sqrt{3}}$, $\\cos\\frac{4\\pi}{3}=-\\frac{1}{2}$을 구하는 단계",
    "level": "하",
    "primaryMethod": "삼각함수의 성질로 각 사분면의 특수각 값을 구해 대입한다.",
    "decisiveStep": "$\\sin\\frac{7\\pi}{6}=-\\frac{1}{2}$, $\\tan\\frac{11\\pi}{6}=-\\frac{1}{\\sqrt{3}}$, $\\cos\\frac{4\\pi}{3}=-\\frac{1}{2}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "각 변환"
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
        "값"
      ],
      "method": [
        "삼각함수의성질"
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
    "points": 3.6,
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
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}} = 6$, $\\overline{\\mathrm{AC}} = 4\\sqrt{3}$, $\\angle\\mathrm{BAC} = 120^\\circ$인 삼각형 $\\mathrm{ABC}$의 넓이는?\n<svg viewBox=\"0 0 260 180\" width=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"90,45 45,145 220,145\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><path d=\"M 79,70 A 26,26 0 0,0 112,56\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"85\" y=\"34\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"30\" y=\"152\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"225\" y=\"152\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"50\" y=\"95\" font-size=\"12\" font-family=\"sans-serif\">6</text><text x=\"155\" y=\"88\" font-size=\"12\" font-family=\"sans-serif\">4√3</text><text x=\"95\" y=\"75\" font-size=\"12\" font-family=\"sans-serif\" fill=\"#dc2626\">120°</text></svg>",
    "choices": [
      "$18$",
      "$18\\sqrt{3}$",
      "$12\\sqrt{3}$",
      "$24$",
      "$36$"
    ],
    "answer": "①",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이는 두 변의 길이와 그 끼인각의 크기를 이용하여 구한다.\n$$S = \\dfrac{1}{2} \\cdot \\overline{\\mathrm{AB}} \\cdot \\overline{\\mathrm{AC}} \\cdot \\sin 120^\\circ = \\dfrac{1}{2} \\times 6 \\times 4\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{2} = 18$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "둔각삼각형 ABC의 두 변과 끼인각 120°의 배치를 시각적으로 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 넓이 공식 $\\frac{1}{2}bc\\sin A$에 직접 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{2} \\times 6 \\times 4\\sqrt{3} \\times \\sin 120^\\circ = 18$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "두 변과 끼인각을 이용한 삼각형 넓이 공식에 대입한다.",
    "decisiveStep": "$\\frac{1}{2} \\times 6 \\times 4\\sqrt{3} \\times \\sin 120^\\circ = 18$을 계산하는 단계",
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
        "삼각형"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 3.7,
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
    "content": "함수 $y = 2\\tan\\left(3x - \\dfrac{\\pi}{6}\\right)$의 주기를 $a$, $0 \\le x \\le \\dfrac{\\pi}{3}$에서의 점근선의 방정식을 $x = b$라 할 때, $a + 3b$의 값은?",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{4\\pi}{9}$",
      "$\\dfrac{2\\pi}{3}$",
      "$\\dfrac{5\\pi}{6}$",
      "$\\pi$"
    ],
    "answer": "⑤",
    "solution": "함수 $y = 2\\tan\\left(3x - \\dfrac{\\pi}{6}\\right)$의 주기는\n$$a = \\dfrac{\\pi}{3}$$\n점근선은 $3x - \\dfrac{\\pi}{6} = n\\pi + \\dfrac{\\pi}{2}$ ($n$은 정수)일 때이므로\n$$x = \\dfrac{n\\pi}{3} + \\dfrac{2\\pi}{9}$$\n$0 \\le x \\le \\dfrac{\\pi}{3}$ 범위에서 $n = 0$일 때 $b = \\dfrac{2\\pi}{9}$이다.\n따라서 $a + 3b = \\dfrac{\\pi}{3} + 3 \\cdot \\dfrac{2\\pi}{9} = \\dfrac{\\pi}{3} + \\dfrac{2\\pi}{3} = \\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 탄젠트함수의 주기와 점근선 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기와 점근선 공식을 차례로 적용해 $a, b$를 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3x - \\frac{\\pi}{6} = \\frac{\\pi}{2}$에서 $b = \\frac{2\\pi}{9}$를 결정하는 단계",
    "level": "중하",
    "primaryMethod": "탄젠트함수의 주기와 평행이동된 점근선 방정식을 구한다.",
    "decisiveStep": "$3x - \\frac{\\pi}{6} = \\frac{\\pi}{2}$에서 $b = \\frac{2\\pi}{9}$를 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 그래프",
      "l4": "탄젠트함수"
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
        "함수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각함수",
        "그래프"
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
    "sourceQuestionNo": 4,
    "displayNo": 4,
    "sourceOrdinal": 4,
    "points": 3.8,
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
    "content": "등차수열 $\\{a_n\\}$에 대하여 $a_4 + a_7 = 34$, $a_9 - a_5 = 16$일 때, $a_{12}$의 값은?",
    "choices": [
      "$39$",
      "$43$",
      "$47$",
      "$51$",
      "$55$"
    ],
    "answer": "②",
    "solution": "등차수열 $\\{a_n\\}$의 첫째항을 $a_1$, 공차를 $d$라 하면\n$a_9 - a_5 = 4d = 16 \\implies d = 4$이다.\n$a_4 + a_7 = (a_1 + 3d) + (a_1 + 6d) = 2a_1 + 9d = 34$에 $d = 4$를 대입하면\n$2a_1 + 36 = 34 \\implies a_1 = -1$이다.\n따라서 $a_{12} = a_1 + 11d = -1 + 11 \\times 4 = 43$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열 연립 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차 조건에서 공차 $d$를 먼저 구한 뒤 합 조건에서 $a_1$을 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_9 - a_5 = 4d = 16$에서 $d = 4$를 구하는 단계",
    "level": "하",
    "primaryMethod": "$a_9 - a_5 = 4d$로 공차를 구한 뒤 $a_4 + a_7$에 대입해 첫째항을 구한다.",
    "decisiveStep": "$a_9 - a_5 = 4d = 16$에서 $d = 4$를 구하는 단계",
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "객관식",
      "수열"
    ],
    "content": "세 수 $a, -3, b$는 이 순서대로 등차수열을 이루고, 세 수 $a - b, 12, a + b$는 이 순서대로 등비수열을 이룰 때, $|a| + |b|$의 값은?",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "④",
    "solution": "세 수 $a, -3, b$가 등차수열을 이루므로 등차중항에 의해\n$$a + b = 2 \\times (-3) = -6$$\n세 수 $a - b, 12, a + b$가 등비수열을 이루므로 등비중항에 의해\n$$(a - b)(a + b) = 12^2 = 144$$\n$a + b = -6$을 대입하면 $a - b = \\dfrac{144}{-6} = -24$이다.\n두 식 $a + b = -6$과 $a - b = -24$를 연립하면 $a = -15$, $b = 9$이므로\n$$|a| + |b| = |-15| + |9| = 15 + 9 = 24$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차중항과 등비중항 연립 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 중항 관계식으로 $a+b$와 $a-b$를 연립한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(a-b)(a+b)=144$에 $a+b=-6$을 대입해 $a=-15, b=9$를 구하는 단계",
    "level": "중하",
    "primaryMethod": "등차중항으로 $a+b=-6$을 구하고 등비중항 식에 대입해 $a-b$를 구한다.",
    "decisiveStep": "$(a-b)(a+b)=144$에 $a+b=-6$을 대입해 $a=-15, b=9$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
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
        "등비중항"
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
    "points": 3.9,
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
    "content": "다음 중 함수 $y = 3\\sin\\left(2x - \\dfrac{\\pi}{2}\\right) + 1$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "주기는 $\\pi$이다.",
      "최댓값은 $4$, 최솟값은 $-2$이다.",
      "그래프는 함수 $y = 3\\sin 2x$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{2}$만큼, $y$축의 방향으로 $1$만큼 평행이동한 것과 같다.",
      "그래프는 $y$축에 대하여 대칭이다.",
      "직선 $y = 1$과 무수히 많은 점에서 만난다."
    ],
    "answer": "③",
    "solution": "$y = 3\\sin\\left(2x - \\dfrac{\\pi}{2}\\right) + 1 = 3\\sin\\left(2\\left(x - \\dfrac{\\pi}{4}\\right)\\right) + 1$이다.\n① 주기는 $\\dfrac{2\\pi}{2} = \\pi$이다. (옳음)\n② 최댓값은 $3 + 1 = 4$, 최솟값은 $-3 + 1 = -2$이다. (옳음)\n③ 함수 $y = 3\\sin 2x$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{4}$만큼, $y$축의 방향으로 $1$만큼 평행이동한 것이므로 $\\dfrac{\\pi}{2}$만큼 평행이동했다는 설명은 옳지 않다.\n④ $3\\sin\\left(2x - \\dfrac{\\pi}{2}\\right) + 1 = -3\\cos 2x + 1$이므로 $y$축에 대하여 대칭이다. (옳음)\n⑤ 주기 $\\pi$마다 $y = 1$과 $2$번씩 만나므로 무수히 많은 점에서 만난다. (옳음)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 성질 판별 선택지 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차식의 계수로 묶어 평행이동량과 대칭성을 판별한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 방향 평행이동량이 $\\frac{\\pi}{2}$가 아니라 $\\frac{\\pi}{4}$임을 확인하는 단계",
    "level": "중하",
    "primaryMethod": "$2x - \\frac{\\pi}{2} = 2(x - \\frac{\\pi}{4})$로 변형해 평행이동량을 판별한다.",
    "decisiveStep": "$x$축 방향 평행이동량이 $\\frac{\\pi}{2}$가 아니라 $\\frac{\\pi}{4}$임을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 그래프",
      "l4": "사인함수의 평행이동"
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
        "함수"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "삼각함수",
        "그래프"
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
    "content": "함수 $y = a\\sin b\\pi(x - 1) + c$의 그래프가 다음 그림과 같을 때, $a + 4b + c$의 값은? (단, $a > 0$, $b > 0$, $c > 0$)\n<svg viewBox=\"0 0 320 190\" width=\"300\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"25\" y1=\"125\" x2=\"305\" y2=\"125\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"45\" y1=\"15\" x2=\"45\" y2=\"175\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"45\" y1=\"85\" x2=\"295\" y2=\"85\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"45\" y1=\"25\" x2=\"295\" y2=\"25\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"45\" y1=\"145\" x2=\"295\" y2=\"145\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><path d=\"M 45,145 C 62,145 73,115 90,85 C 107,55 118,25 135,25 C 152,25 163,55 180,85 C 197,115 208,145 225,145 C 242,145 253,115 270,85\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"135\" y1=\"25\" x2=\"135\" y2=\"125\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"225\" y1=\"125\" x2=\"225\" y2=\"145\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><circle cx=\"90\" cy=\"85\" r=\"2.8\" fill=\"#dc2626\"/><circle cx=\"135\" cy=\"25\" r=\"2.8\" fill=\"#dc2626\"/><circle cx=\"225\" cy=\"145\" r=\"2.8\" fill=\"#dc2626\"/><text x=\"32\" y=\"138\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"30\" y=\"29\" font-size=\"11\" font-family=\"sans-serif\">5</text><text x=\"30\" y=\"89\" font-size=\"11\" font-family=\"sans-serif\">2</text><text x=\"26\" y=\"149\" font-size=\"11\" font-family=\"sans-serif\">-1</text><text x=\"87\" y=\"138\" font-size=\"11\" font-family=\"sans-serif\">1</text><text x=\"132\" y=\"138\" font-size=\"11\" font-family=\"sans-serif\">2</text><text x=\"177\" y=\"138\" font-size=\"11\" font-family=\"sans-serif\">3</text><text x=\"222\" y=\"120\" font-size=\"11\" font-family=\"sans-serif\">4</text><text x=\"267\" y=\"138\" font-size=\"11\" font-family=\"sans-serif\">5</text></svg>",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "그래프에서 최댓값이 $5$, 최솟값이 $-1$이고 $a > 0$이므로\n$a + c = 5$, $-a + c = -1$에서 $a = 3$, $c = 2$이다.\n또한 그래프가 $x = 2$에서 최댓값 $5$를 갖고 $x = 4$에서 연속하여 최솟값 $-1$을 가지므로 주기의 절반이 $4 - 2 = 2$, 즉 주기는 $4$이다.\n$\\dfrac{2\\pi}{b\\pi} = 4$ ($b > 0$)에서 $b = \\dfrac{1}{2}$이다.\n따라서 $a + 4b + c = 3 + 4\\left(\\dfrac{1}{2}\\right) + 2 = 7$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "주기 4, 최댓값 5(x=2), 최솟값 -1(x=4)인 사인함수 그래프를 정확히 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최댓값·최솟값으로 $a, c$를, 주기 $4$로 $b$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 $\\frac{2}{b} = 4$에서 $b = \\frac{1}{2}$을 구하는 단계",
    "level": "중하",
    "primaryMethod": "그래프의 최댓값·최솟값과 주기에서 미정계수 $a, b, c$를 차례로 구한다.",
    "decisiveStep": "주기 $\\frac{2}{b} = 4$에서 $b = \\frac{1}{2}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 그래프",
      "l4": "그래프에서 미정계수 구하기"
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
        "그래프"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각함수",
        "그래프"
      ],
      "condition": [
        "부호"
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
    "points": 4.1,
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
    "content": "$0 \\le x < 2\\pi$일 때, 방정식 $\\cos x = -\\dfrac{1}{4}$의 두 근을 $\\alpha, \\beta$라 하자. $\\tan\\left(\\dfrac{\\alpha + \\beta}{3} + \\dfrac{\\pi}{6}\\right)$의 값은?",
    "choices": [
      "$-\\dfrac{\\sqrt{3}}{3}$",
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{3}$"
    ],
    "answer": "①",
    "solution": "$0 \\le x < 2\\pi$에서 함수 $y = \\cos x$의 그래프는 직선 $x = \\pi$에 대하여 대칭이다.\n따라서 $\\cos x = -\\dfrac{1}{4}$의 두 근 $\\alpha, \\beta$에 대하여 $\\dfrac{\\alpha + \\beta}{2} = \\pi$, 즉 $\\alpha + \\beta = 2\\pi$이다.\n이를 대입하면\n$$\\tan\\left(\\dfrac{2\\pi}{3} + \\dfrac{\\pi}{6}\\right) = \\tan\\dfrac{5\\pi}{6} = -\\dfrac{\\sqrt{3}}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인 방정식의 대칭성 이용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=\\pi$ 대칭으로 $\\alpha+\\beta=2\\pi$를 구해 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\alpha + \\beta = 2\\pi$를 $\\tan\\left(\\frac{\\alpha+\\beta}{3} + \\frac{\\pi}{6}\\right)$에 대입하는 단계",
    "level": "중",
    "primaryMethod": "코사인 그래프의 $x = \\pi$ 대칭성을 이용해 두 근의 합 $\\alpha + \\beta = 2\\pi$를 구한다.",
    "decisiveStep": "$\\alpha + \\beta = 2\\pi$를 $\\tan\\left(\\frac{\\alpha+\\beta}{3} + \\frac{\\pi}{6}\\right)$에 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식",
      "l4": "그래프의 대칭성"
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
        "삼각함수의성질",
        "대칭성"
      ],
      "condition": [
        "범위"
      ]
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "두 대각선의 길이가 각각 $x$, $2x$ ($x > 0$)이고 두 대각선이 이루는 각의 크기가 $\\dfrac{\\pi}{4}$인 사각형 $\\mathrm{ABCD}$의 넓이가 $12\\sqrt{2}$일 때, $x$의 값은?",
    "choices": [
      "$2\\sqrt{3}$",
      "$4$",
      "$4\\sqrt{2}$",
      "$2\\sqrt{6}$",
      "$4\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "두 대각선의 길이가 $x, 2x$이고 이루는 각의 크기가 $\\dfrac{\\pi}{4}$인 사각형의 넓이는\n$$\\dfrac{1}{2} \\cdot x \\cdot 2x \\cdot \\sin\\dfrac{\\pi}{4} = x^2 \\cdot \\dfrac{\\sqrt{2}}{2} = 12\\sqrt{2}$$\n따라서 $x^2 = 24$이고, $x > 0$이므로 $x = 2\\sqrt{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사각형 대각선 넓이 공식 직접 적용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 공식 $\\frac{1}{2}pq\\sin\\theta$에서 $x^2=24$를 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{2}\\cdot x\\cdot 2x\\cdot \\sin\\frac{\\pi}{4} = 12\\sqrt{2}$에서 $x=2\\sqrt{6}$을 구하는 단계",
    "level": "중",
    "primaryMethod": "두 대각선과 이루는 각을 이용한 사각형 넓이 공식을 적용한다.",
    "decisiveStep": "$\\frac{1}{2}\\cdot x\\cdot 2x\\cdot \\sin\\frac{\\pi}{4} = 12\\sqrt{2}$에서 $x=2\\sqrt{6}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사각형의 넓이",
      "l4": "두 대각선과 끼인각"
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
        "길이"
      ],
      "method": [
        "넓이"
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
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이\n$$S_n = 3n^2 + 2n - 4$$\n일 때, $a_1 + a_4$의 값은?",
    "choices": [
      "$21$",
      "$24$",
      "$27$",
      "$30$",
      "$33$"
    ],
    "answer": "②",
    "solution": "$a_1 = S_1 = 3(1)^2 + 2(1) - 4 = 1$이다.\n$a_4 = S_4 - S_3 = (3 \\cdot 16 + 8 - 4) - (3 \\cdot 9 + 6 - 4) = 52 - 29 = 23$이다.\n따라서 $a_1 + a_4 = 1 + 23 = 24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 $S_n$과 $a_n$의 관계 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_1 = S_1$과 $a_4 = S_4 - S_3$을 각각 계산해 더한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_1 = S_1 = 1$을 $S_n - S_{n-1}$ 공식과 혼동하지 않고 구하는 단계",
    "level": "중하",
    "primaryMethod": "상수항이 $0$이 아닌 $S_n$에서 $a_1 = S_1$과 $a_4 = S_4 - S_3$을 구분해 구한다.",
    "decisiveStep": "$a_1 = S_1 = 1$을 $S_n - S_{n-1}$ 공식과 혼동하지 않고 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "일반항 구하기"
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
        "수열의합"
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
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "등비수열 $\\{a_n\\}$에서\n$$\\begin{aligned} a_1 + a_2 + \\cdots + a_8 &= 3 \\\\ a_9 + a_{10} + \\cdots + a_{16} &= 12 \\end{aligned}$$\n일 때, $a_{17} + a_{18} + \\cdots + a_{32}$의 값은?",
    "choices": [
      "$48$",
      "$192$",
      "$204$",
      "$228$",
      "$240$"
    ],
    "answer": "⑤",
    "solution": "등비수열 $\\{a_n\\}$의 공비를 $r$라 하고, $8$개씩 묶은 합을 $A_1, A_2, A_3, A_4$라 하자.\n$A_1 = a_1 + \\cdots + a_8 = 3$, $A_2 = a_9 + \\cdots + a_{16} = r^8 A_1 = 12$이므로 $r^8 = 4$이다.\n수열 $A_1, A_2, A_3, A_4$는 공비가 $r^8 = 4$인 등비수열이므로\n$A_3 = a_{17} + \\cdots + a_{24} = 12 \\times 4 = 48$, $A_4 = a_{25} + \\cdots + a_{32} = 48 \\times 4 = 192$이다.\n따라서 $a_{17} + a_{18} + \\cdots + a_{32} = A_3 + A_4 = 48 + 192 = 240$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 부분합 블록의 등비성 이용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$8$항씩 묶은 합이 공비 $r^8=4$인 등비수열임을 이용해 $A_3+A_4$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A_3 + A_4 = 48 + 192 = 240$을 구하는 단계",
    "level": "중",
    "primaryMethod": "$8$항씩 묶은 부분합이 등비수열을 이룸을 이용해 공비 $r^8=4$를 구한다.",
    "decisiveStep": "$A_3 + A_4 = 48 + 192 = 240$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비수열의 합"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 4.4,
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
    "content": "반지름의 길이가 $6$인 원에 내접하는 삼각형 $\\mathrm{ABC}$에서 $B = 30^\\circ$, $C = 45^\\circ$일 때, 선분 $\\mathrm{BC}$의 길이는?",
    "choices": [
      "$3\\sqrt{2} + 3\\sqrt{3}$",
      "$3\\sqrt{3} + 3\\sqrt{6}$",
      "$3\\sqrt{2} + 3\\sqrt{6}$",
      "$6\\sqrt{2} + 3\\sqrt{3}$",
      "$6\\sqrt{3} + 3\\sqrt{6}$"
    ],
    "answer": "③",
    "solution": "외접원의 반지름의 길이가 $R = 6$이므로 사인법칙에 의해\n$\\overline{\\mathrm{AB}} = 2R\\sin C = 12\\sin 45^\\circ = 6\\sqrt{2}$, $\\overline{\\mathrm{AC}} = 2R\\sin B = 12\\sin 30^\\circ = 6$이다.\n점 $\\mathrm{A}$에서 선분 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 하면\n$\\overline{\\mathrm{BH}} = \\overline{\\mathrm{AB}}\\cos 30^\\circ = 6\\sqrt{2} \\times \\dfrac{\\sqrt{3}}{2} = 3\\sqrt{6}$\n$\\overline{\\mathrm{HC}} = \\overline{\\mathrm{AC}}\\cos 45^\\circ = 6 \\times \\dfrac{\\sqrt{2}}{2} = 3\\sqrt{2}$\n따라서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BH}} + \\overline{\\mathrm{HC}} = 3\\sqrt{2} + 3\\sqrt{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외접원 내접 삼각형에 사인법칙과 수선의 발 분할을 적용하는 문항이므로 텍스트로 충분하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙으로 두 변 $\\mathrm{AB}, \\mathrm{AC}$를 구한 뒤 수선의 발로 $\\mathrm{BC}$를 분할한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{\\mathrm{BH}} = 6\\sqrt{2}\\cos 30^\\circ$, $\\overline{\\mathrm{HC}} = 6\\cos 45^\\circ$로 분할하는 단계",
    "level": "중",
    "primaryMethod": "사인법칙으로 $\\overline{\\mathrm{AB}}, \\overline{\\mathrm{AC}}$를 구하고 수선의 발 $\\mathrm{H}$로 $\\overline{\\mathrm{BC}}$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{BH}} = 6\\sqrt{2}\\cos 30^\\circ$, $\\overline{\\mathrm{HC}} = 6\\cos 45^\\circ$로 분할하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "외접원과 변의 길이"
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "객관식",
      "수열"
    ],
    "content": "첫째항이 $1$, 공차가 $2$인 등차수열이 있다. 첫 번째 시행에서 이 수열의 홀수 번째 항을 지우고, 두 번째 시행에서 첫 번째 시행 후 남은 수열의 홀수 번째 항을 지운다. 이와 같은 시행을 반복할 때, $6$번째 시행 후 남은 수열의 첫째항의 값은?",
    "choices": [
      "$127$",
      "$129$",
      "$255$",
      "$257$",
      "$511$"
    ],
    "answer": "①",
    "solution": "처음 수열은 $1, 3, 5, 7, 9, 11, \\dots$ ($a_n = 2n - 1$)이다.\n홀수 번째 항을 지우면 항상 짝수 번째 항들만 남는다.\n· $1$번째 시행 후: $3, 7, 11, 15, \\dots$ (첫째항 $3 = 2^2 - 1$, 공차 $4 = 2^2$)\n· $2$번째 시행 후: $7, 15, 23, \\dots$ (첫째항 $7 = 2^3 - 1$, 공차 $8 = 2^3$)\n같은 규칙으로 $k$번째 시행 후 남은 수열의 첫째항은 $2^{k+1} - 1$이다.\n따라서 $6$번째 시행 후 남은 수열의 첫째항은 $2^7 - 1 = 127$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수열의 귀납적 소거 규칙 추론 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "초기 항들의 변화를 나열해 $k$회 시행 후 첫째항이 $2^{k+1}-1$임을 귀납적으로 찾는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$k$번째 시행 후 첫째항이 $2^{k+1}-1$임을 찾아 $k=6$을 대입하는 단계",
    "level": "중",
    "primaryMethod": "시행 횟수에 따른 첫째항의 변화($3, 7, 15, \\dots$)에서 일반항 $2^{k+1}-1$을 추론한다.",
    "decisiveStep": "$k$번째 시행 후 첫째항이 $2^{k+1}-1$임을 찾아 $k=6$을 대입하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "규칙성 추론"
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
        "규칙"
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
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "노트북을 구입하기 위하여 다음 달부터 매달 말에 일정한 금액을 적립하여 $10$개월 말까지 $880000$원을 마련하려고 한다. 월이율 $2\\%$, $1$개월마다 복리로 적립할 때, 매달 말에 얼마씩 적립해야 하는가? (단, $1.02^{10} = 1.22$로 계산한다.)",
    "choices": [
      "$65000$원",
      "$70000$원",
      "$75000$원",
      "$80000$원",
      "$85000$원"
    ],
    "answer": "④",
    "solution": "매달 말에 적립하는 금액을 $A$원이라 하면, $10$개월 말의 원리합계는\n$$A + A(1.02) + A(1.02)^2 + \\cdots + A(1.02)^9 = A \\cdot \\dfrac{1.02^{10} - 1}{1.02 - 1}$$\n$1.02^{10} = 1.22$를 대입하면\n$$A \\cdot \\dfrac{1.22 - 1}{0.02} = 11A = 880000$$\n따라서 $A = 80000$원이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 기말불 원리합계 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 합 공식으로 기말불 원리합계 방정식을 세워 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$11A = 880000$에서 $A = 80000$을 구하는 단계",
    "level": "중",
    "primaryMethod": "기말불 원리합계 공식 $A\\frac{(1+r)^n - 1}{r}$을 적용해 적립금을 구한다.",
    "decisiveStep": "$11A = 880000$에서 $A = 80000$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 활용",
      "l4": "등비수열"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 4.5,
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
    "content": "양수 $a$와 자연수 $n$에 대하여 $x$에 대한 이차방정식\n$$ax^2 - n(n + 1)x + n(n^2 - 4) = 0$$\n의 두 근을 $a_n, b_n$이라 하자. $\\displaystyle\\sum_{k=1}^{9} (a_k + b_k) = 66$일 때, $\\displaystyle\\sum_{k=1}^{9} a_k b_k$의 값은?",
    "choices": [
      "$360$",
      "$369$",
      "$375$",
      "$384$",
      "$405$"
    ],
    "answer": "②",
    "solution": "이차방정식의 근과 계수의 관계에 의해\n$a_k + b_k = \\dfrac{k(k + 1)}{a}$, $a_k b_k = \\dfrac{k(k^2 - 4)}{a} = \\dfrac{k^3 - 4k}{a}$이다.\n조건에서\n$$\\sum_{k=1}^{9} (a_k + b_k) = \\dfrac{1}{a} \\sum_{k=1}^{9} k(k + 1) = \\dfrac{1}{a} \\cdot \\dfrac{9 \\times 10 \\times 11}{3} = \\dfrac{330}{a} = 66$$\n이므로 $a = 5$이다.\n따라서\n$$\\sum_{k=1}^{9} a_k b_k = \\dfrac{1}{5} \\sum_{k=1}^{9} (k^3 - 4k) = \\dfrac{1}{5}\\left\\{\\left(\\dfrac{9 \\times 10}{2}\\right)^2 - 4 \\cdot \\dfrac{9 \\times 10}{2}\\right\\} = \\dfrac{2025 - 180}{5} = \\dfrac{1845}{5} = 369$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 거듭제곱의 합 공식 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 합 조건으로 $a=5$를 구한 뒤 두 근의 곱을 $\\sum k^3, \\sum k$로 계산한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sum_{k=1}^9 k(k+1) = 330$으로 $a=5$를 구한 뒤 $\\sum_{k=1}^9 (k^3-4k)$를 계산하는 단계",
    "level": "중상",
    "primaryMethod": "근과 계수의 관계로 $\\sum(a_k+b_k)$와 $\\sum a_k b_k$를 거듭제곱의 합으로 변환한다.",
    "decisiveStep": "$\\sum_{k=1}^9 k(k+1) = 330$으로 $a=5$를 구한 뒤 $\\sum_{k=1}^9 (k^3-4k)$를 계산하는 단계",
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
        "부호"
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
    "points": 4.6,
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
    "content": "한 변의 길이가 $4$인 정삼각형 $\\mathrm{ABC}$에서 변 $\\mathrm{BC}$를 $1:3$으로 내분하는 점을 $\\mathrm{P}$, $3:1$로 내분하는 점을 $\\mathrm{Q}$라 하고 $\\angle\\mathrm{PAQ} = \\theta$라 할 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$\\dfrac{7}{13}$",
      "$\\dfrac{8}{13}$",
      "$\\dfrac{9}{13}$",
      "$\\dfrac{10}{13}$",
      "$\\dfrac{11}{13}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{BC}} = 4$이므로 $\\overline{\\mathrm{BP}} = 1$, $\\overline{\\mathrm{PQ}} = 2$, $\\overline{\\mathrm{QC}} = 1$이다.\n삼각형 $\\mathrm{ABP}$에서 $\\overline{\\mathrm{AB}} = 4$, $\\overline{\\mathrm{BP}} = 1$, $\\angle\\mathrm{B} = 60^\\circ$이므로 코사인법칙에 의해\n$$\\overline{\\mathrm{AP}}^2 = 4^2 + 1^2 - 2 \\cdot 4 \\cdot 1 \\cdot \\cos 60^\\circ = 16 + 1 - 4 = 13$$\n대칭성에 의해 $\\overline{\\mathrm{AQ}}^2 = \\overline{\\mathrm{AP}}^2 = 13$이다.\n따라서 삼각형 $\\mathrm{APQ}$에서 코사인법칙을 적용하면\n$$\\cos\\theta = \\dfrac{\\overline{\\mathrm{AP}}^2 + \\overline{\\mathrm{AQ}}^2 - \\overline{\\mathrm{PQ}}^2}{2\\,\\overline{\\mathrm{AP}}\\,\\overline{\\mathrm{AQ}}} = \\dfrac{13 + 13 - 2^2}{2 \\cdot 13} = \\dfrac{22}{26} = \\dfrac{11}{13}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정삼각형 변의 내분점과 코사인법칙 결합 문항으로 텍스트 조건이 명확하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\triangle\\mathrm{ABP}$와 $\\triangle\\mathrm{APQ}$에 코사인법칙을 2회 적용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "덧셈정리 없이 $\\overline{\\mathrm{AP}}^2=\\overline{\\mathrm{AQ}}^2=13$과 $\\overline{\\mathrm{PQ}}=2$로 $\\cos\\theta$를 구하는 단계",
    "level": "상",
    "primaryMethod": "$\triangle\\mathrm{ABP}$에서 $\\overline{\\mathrm{AP}}^2=13$을 구한 뒤 $\\triangle\\mathrm{APQ}$에 코사인법칙을 적용한다.",
    "decisiveStep": "덧셈정리 없이 $\\overline{\\mathrm{AP}}^2=\\overline{\\mathrm{AQ}}^2=13$과 $\\overline{\\mathrm{PQ}}=2$로 $\\cos\\theta$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "도형 내 각의 코사인"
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
        "내분"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 4.6,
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
    "content": "어느 지역의 $x$월의 월평균 기온 $T(x)\\,(^\\circ\\mathrm{C})$가\n$$T(x) = 8 + 16\\sin\\dfrac{\\pi}{6}(x + 2)$$\n일 때, 이 지역의 월평균 기온이 영하인 달은 $m$월부터 $M$월까지이다. $M - m$의 값은? (단, $m, M$은 $12$ 이하의 자연수이다.)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "월평균 기온이 영하인 달은 $T(x) < 0$을 만족하는 자연수 $x$ ($1 \\le x \\le 12$)이다.\n$$8 + 16\\sin\\dfrac{\\pi}{6}(x + 2) < 0 \\iff \\sin\\dfrac{\\pi}{6}(x + 2) < -\\dfrac{1}{2}$$\n$1 \\le x \\le 12$일 때 $u = \\dfrac{\\pi}{6}(x + 2)$의 범위는 $\\dfrac{\\pi}{2} \\le u \\le \\dfrac{7\\pi}{3}$이다.\n이 범위에서 $\\sin u < -\\dfrac{1}{2}$을 만족하는 $u$의 범위는\n$$\\dfrac{7\\pi}{6} < \\dfrac{\\pi}{6}(x + 2) < \\dfrac{11\\pi}{6} \\iff 7 < x + 2 < 11 \\iff 5 < x < 9$$\n따라서 자연수 $x$는 $6, 7, 8$이므로 $m = 6$, $M = 8$이고 $M - m = 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각부등식 실생활 활용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 $u = \\frac{\\pi}{6}(x+2)$의 범위에서 $\\sin u < -\\frac{1}{2}$을 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{7\\pi}{6} < \\frac{\\pi}{6}(x+2) < \\frac{11\\pi}{6}$에서 $6 \\le x \\le 8$을 구하는 단계",
    "level": "중",
    "primaryMethod": "$u = \\frac{\\pi}{6}(x+2)$로 치환하여 삼각부등식 $\\sin u < -\\frac{1}{2}$의 해를 구한다.",
    "decisiveStep": "$\\frac{7\\pi}{6} < \\frac{\\pi}{6}(x+2) < \\frac{11\\pi}{6}$에서 $6 \\le x \\le 8$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각부등식",
      "l4": "실생활 활용"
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
        "값"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-SEQUENCE_TERM",
    "conceptClusterKey": "H15-M1-08-SEQUENCE_TERM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "등차수열 $\\{a_n\\}$과 공비가 $1$보다 큰 등비수열 $\\{b_n\\}$이\n$$a_3 + a_8 = 48, \\quad b_2 b_9 = 512, \\quad a_5 = b_5, \\quad a_6 = b_6$$\n을 모두 만족시킬 때, $a_1 b_1$의 값은?",
    "choices": [
      "$-64$",
      "$-56$",
      "$-48$",
      "$-32$",
      "$-16$"
    ],
    "answer": "③",
    "solution": "등차수열의 성질에 의해 $a_5 + a_6 = a_3 + a_8 = 48$이고,\n등비수열의 성질에 의해 $b_5 b_6 = b_2 b_9 = 512$이다.\n$a_5 = b_5$, $a_6 = b_6$이므로 $b_5, b_6$은 이차방정식 $t^2 - 48t + 512 = 0$의 두 근이다.\n$(t - 16)(t - 32) = 0$에서 두 근은 $16, 32$이고, $b_5 > 0$이며 공비 $r > 1$이므로\n$b_5 = a_5 = 16$, $b_6 = a_6 = 32$이다.\n등차수열의 공차는 $d = a_6 - a_5 = 16$이므로 $a_1 = 16 - 4 \\times 16 = -48$이고,\n등비수열의 공비는 $r = \\dfrac{32}{16} = 2$이므로 $b_1 = \\dfrac{16}{2^4} = 1$이다.\n따라서 $a_1 b_1 = -48 \\times 1 = -48$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차·등비수열 대칭 성질 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_5+a_6=48$과 $b_5 b_6=512$를 연립해 $b_5, b_6$을 구한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$t^2 - 48t + 512 = 0$에서 $r>1$ 조건으로 $b_5=16, b_6=32$를 확정하는 단계",
    "level": "상",
    "primaryMethod": "대칭항의 합과 곱을 이차방정식의 두 근으로 연결해 $a_5=b_5, a_6=b_6$을 결정한다.",
    "decisiveStep": "$t^2 - 48t + 512 = 0$에서 $r>1$ 조건으로 $b_5=16, b_6=32$를 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열과 등비수열",
      "l4": "대칭항의 성질"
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
        "등차수열",
        "등비수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등차수열",
        "등비수열"
      ],
      "condition": [
        "부호"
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "그림과 같이 한 변의 길이가 $1$인 정사각형 $\\mathrm{C}_1$이 있다. $\\mathrm{C}_1$의 네 변을 각각 삼등분하고, 가운데 선분 위에 다시 한 변의 길이가 $\\dfrac{1}{3}$인 작은 정사각형들을 바깥쪽으로 덧붙여 만든 도형을 $\\mathrm{C}_2$라 한다. 이와 같은 방법으로 도형 $\\mathrm{C}_n$의 각 변을 삼등분하고 가운데 선분 위에 작은 정사각형을 바깥쪽으로 덧붙여 만든 도형을 $\\mathrm{C}_{n+1}$이라 하자. 도형 $\\mathrm{C}_n$의 둘레의 길이를 $l_n$이라 할 때, $l_1 + l_2 + l_3 + l_4$의 값은?\n<svg viewBox=\"0 0 320 150\" width=\"300\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><rect x=\"35\" y=\"38\" width=\"66\" height=\"66\" fill=\"rgba(59,130,246,0.06)\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><text x=\"61\" y=\"128\" font-size=\"12\" font-family=\"serif\">C₁</text><polygon points=\"185,38 207,38 207,16 229,16 229,38 251,38 251,60 273,60 273,82 251,82 251,104 229,104 229,126 207,126 207,104 185,104 185,82 163,82 163,60 185,60\" fill=\"rgba(59,130,246,0.06)\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"211\" y=\"142\" font-size=\"12\" font-family=\"serif\">C₂</text></svg>",
    "choices": [
      "$\\dfrac{1024}{27}$",
      "$\\dfrac{1088}{27}$",
      "$\\dfrac{1152}{27}$",
      "$\\dfrac{1216}{27}$",
      "$\\dfrac{1280}{27}$"
    ],
    "answer": "②",
    "solution": "도형 $\\mathrm{C}_1$의 둘레의 길이는 $l_1 = 4$이다.\n$\\mathrm{C}_n$에서 $\\mathrm{C}_{n+1}$로 갈 때, 길이 $L$인 한 변은 길이 $\\dfrac{L}{3}$인 선분 $5$개로 바뀌므로 둘레의 길이는 $\\dfrac{5}{3}$배가 된다.\n즉, 수열 $\\{l_n\\}$은 첫째항이 $4$, 공비가 $\\dfrac{5}{3}$인 등비수열이다.\n따라서\n$$l_1 + l_2 + l_3 + l_4 = \\dfrac{4\\left\\{\\left(\\dfrac{5}{3}\\right)^4 - 1\\right\\}}{\\dfrac{5}{3} - 1} = 6\\left(\\dfrac{625}{81} - 1\\right) = 6 \\times \\dfrac{544}{81} = \\dfrac{1088}{27}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "정사각형 C1에서 각 변에 작은 정사각형을 덧붙인 도형 C2로의 변화를 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "한 변이 5개의 1/3 선분으로 변하므로 공비 5/3의 등비수열 합 공식을 적용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변이 $\\frac{5}{3}$배로 늘어남을 파악해 등비수열의 합 $S_4$를 계산하는 단계",
    "level": "상",
    "primaryMethod": "도형의 각 변이 $3$등분 후 $5$개의 작은 선분으로 변함에 따라 둘레의 공비가 $\\frac{5}{3}$임을 찾는다.",
    "decisiveStep": "한 변이 $\\frac{5}{3}$배로 늘어남을 파악해 등비수열의 합 $S_4$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 활용",
      "l4": "도형과 등비수열"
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
        "정사각형"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "등비수열",
        "규칙"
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
    "content": "<서술형 1> 수열 $\\{a_n\\}$의 일반항이 $a_n = \\displaystyle\\sum_{k=1}^{n} k(k + 1)$일 때, $\\displaystyle\\sum_{k=1}^{10} \\dfrac{1}{a_k}$의 값을 기약분수 $\\dfrac{q}{p}$로 나타낼 때 $p + q$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [],
    "answer": "$153$",
    "solution": "$a_n = \\displaystyle\\sum_{k=1}^{n} (k^2 + k) = \\dfrac{n(n+1)(2n+1)}{6} + \\dfrac{n(n+1)}{2} = \\dfrac{n(n+1)(n+2)}{3}$이다.\n따라서\n$$\\dfrac{1}{a_k} = \\dfrac{3}{k(k+1)(k+2)} = \\dfrac{3}{2}\\left(\\dfrac{1}{k(k+1)} - \\dfrac{1}{(k+1)(k+2)}\\right)$$\n이므로 $k = 1$부터 $10$까지 합하면 소거되어\n$$\\sum_{k=1}^{10} \\dfrac{1}{a_k} = \\dfrac{3}{2}\\left(\\dfrac{1}{1 \\cdot 2} - \\dfrac{1}{11 \\cdot 12}\\right) = \\dfrac{3}{2} \\cdot \\dfrac{65}{132} = \\dfrac{65}{88}$$\n$65$와 $88$은 서로소이므로 $p = 88$, $q = 65$이고, $p + q = 88 + 65 = 153$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 부분분수 소거 수열의 합 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_n$을 인수분해한 뒤 부분분수로 분해해 망원급수를 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{k(k+1)(k+2)} = \\frac{1}{2}(\\frac{1}{k(k+1)} - \\frac{1}{(k+1)(k+2)})$로 분해하는 단계",
    "level": "중",
    "primaryMethod": "$a_n = \\frac{n(n+1)(n+2)}{3}$을 구한 뒤 부분분수 변형으로 소거합을 구한다.",
    "decisiveStep": "$\\frac{1}{k(k+1)(k+2)} = \\frac{1}{2}(\\frac{1}{k(k+1)} - \\frac{1}{(k+1)(k+2)})$로 분해하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수 분해"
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
        "부분분수",
        "거듭제곱합"
      ],
      "condition": [
        "서로소"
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
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "서술형",
      "수열"
    ],
    "content": "<서술형 2> 첫째항이 $42$, 공차가 $-5$인 등차수열에서 첫째항부터 몇 번째 항까지의 합이 최대가 되는지 구하려고 한다. 다음 두 학생이 제시한 두 가지 방법으로 각각 최댓값을 구하고, 풀이 과정을 각각 서술하시오.\n지민 : 양수인 항만을 더하면 되겠네!\n서연 : 제$n$항까지의 합을 구한 후 그 최댓값을 구하면 되겠네!",
    "choices": [],
    "answer": "제$9$항까지, 최댓값 $198$",
    "solution": "[지민의 방법]\n일반항은 $a_n = 42 + (n - 1)(-5) = 47 - 5n$이다.\n$a_n > 0$에서 $47 - 5n > 0 \\implies n < 9.4$이므로 제$9$항까지 양수이고 제$10$항부터 음수이다.\n따라서 첫째항부터 제$9$항까지의 합이 최대이며, $a_9 = 47 - 45 = 2$이므로 최댓값은\n$$S_9 = \\dfrac{9(42 + 2)}{2} = 198$$\n[서연의 방법]\n제$n$항까지의 합은 $S_n = \\dfrac{n\\{2(42) + (n - 1)(-5)\\}}{2} = -\\dfrac{5}{2}n^2 + \\dfrac{89}{2}n = -\\dfrac{5}{2}\\left(n - \\dfrac{89}{10}\\right)^2 + \\dfrac{7921}{40}$이다.\n축 $n = 8.9$에 가장 가까운 자연수는 $n = 9$이므로 제$9$항까지의 합이 최대이고, 최댓값은 $S_9 = \\dfrac{9(84 - 40)}{2} = 198$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 합의 최댓값을 두 가지 관점으로 서술하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판별법과 이차함수의 꼭짓점 근사법을 각각 서술한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 방법 모두에서 $n = 9$일 때 $S_9 = 198$임을 도출하는 단계",
    "level": "중",
    "primaryMethod": "항의 부호 변화와 $S_n$의 이차식 완전제곱식으로 $n=9$와 최댓값 $198$을 구한다.",
    "decisiveStep": "두 방법 모두에서 $n = 9$일 때 $S_9 = 198$임을 도출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "등차수열의 합의 최대·최소"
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
        "최댓값"
      ],
      "method": [
        "등차수열"
      ],
      "condition": [
        "부호"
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
    "points": 7.0,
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
    "content": "<서술형 3> $0 < \\theta < 2\\pi$일 때, $x$에 대한 이차방정식\n$$x^2 + 4(\\sin\\theta)x - 2\\cos\\theta + 4 = 0$$\n이 실근을 갖도록 하는 $\\theta$의 값의 범위를 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{\\pi}{3} \\le \\theta \\le \\dfrac{\\pi}{2}$ 또는 $\\dfrac{3\\pi}{2} \\le \\theta \\le \\dfrac{5\\pi}{3}$",
    "solution": "이차방정식이 실근을 가지려면 판별식 $D \\ge 0$이어야 한다.\n$$\\dfrac{D}{4} = (2\\sin\\theta)^2 - (-2\\cos\\theta + 4) = 4\\sin^2\\theta + 2\\cos\\theta - 4 \\ge 0$$\n$\\sin^2\\theta = 1 - \\cos^2\\theta$를 대입해 정리하면\n$$4(1 - \\cos^2\\theta) + 2\\cos\\theta - 4 \\ge 0 \\iff -4\\cos^2\\theta + 2\\cos\\theta \\ge 0 \\iff 2\\cos\\theta(2\\cos\\theta - 1) \\le 0$$\n따라서 $0 \\le \\cos\\theta \\le \\dfrac{1}{2}$이다.\n$0 < \\theta < 2\\pi$ 범위에서 $y = \\cos\\theta$의 그래프를 이용하면\n$$\\dfrac{\\pi}{3} \\le \\theta \\le \\dfrac{\\pi}{2} \\quad \\text{또는} \\quad \\dfrac{3\\pi}{2} \\le \\theta \\le \\dfrac{5\\pi}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 판별식과 삼각부등식 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$D/4 \\ge 0$을 $\\cos\\theta$에 대한 이차부등식으로 바꿔 $0 < \\theta < 2\\pi$에서 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0 \\le \\cos\\theta \\le \\frac{1}{2}$에서 $0 < \\theta < 2\\pi$ 범위의 해를 구하는 단계",
    "level": "중상",
    "primaryMethod": "판별식 $D/4 \\ge 0$을 $\\sin^2\\theta = 1 - \\cos^2\\theta$로 통일해 삼각부등식을 푼다.",
    "decisiveStep": "$0 \\le \\cos\\theta \\le \\frac{1}{2}$에서 $0 < \\theta < 2\\pi$ 범위의 해를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각부등식",
      "l4": "판별식과의 결합"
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
        "범위"
      ],
      "method": [
        "판별식",
        "삼각부등식"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": ""
  }
];
