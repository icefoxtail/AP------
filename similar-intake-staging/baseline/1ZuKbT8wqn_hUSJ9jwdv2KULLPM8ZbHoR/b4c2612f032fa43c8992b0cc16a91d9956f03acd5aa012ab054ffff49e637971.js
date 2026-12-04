window.examTitle = "22_효천고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "22_효천고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "22_효천고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/22_효천고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 25,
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
    "points": 2,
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
    "content": "등차수열 $\\{a_n\\}$에서 제$3$항이 $-5$, 제$7$항이 $11$일 때, 제$10$항은?",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "④",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$라 하면 $a_7 - a_3 = 4d = 11 - (-5) = 16$이므로 $d = 4$이다.\n따라서 $a_{10} = a_7 + 3d = 11 + 3 \\times 4 = 23$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 두 항으로 다른 항을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 항의 차 $4d=16$으로 공차를 구해 $a_{10}$을 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4d = 16$에서 $d = 4$를 구하는 단계",
    "level": "하",
    "primaryMethod": "$a_7 - a_3 = 4d$로 공차 $d=4$를 구한 뒤 $a_{10} = a_7 + 3d$를 계산한다.",
    "decisiveStep": "$4d = 16$에서 $d = 4$를 구하는 단계",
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
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": 2,
    "displayNo": 2,
    "sourceOrdinal": 2,
    "points": 2,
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
    "content": "첫째항이 $\\dfrac{1}{27}$이고, 공비가 $3$인 등비수열 $\\{a_n\\}$에서 $a_n = 81$을 만족시키는 자연수 $n$의 값은?",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "등비수열 $\\{a_n\\}$의 일반항은 $a_n = \\dfrac{1}{27} \\cdot 3^{n-1} = 3^{-3} \\cdot 3^{n-1} = 3^{n-4}$이다.\n$3^{n-4} = 81 = 3^4$이므로 $n - 4 = 4$, 즉 $n = 8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 일반항과 지수방정식 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 $3^{n-4}$을 $3^4$과 같다고 두어 $n$을 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3^{n-4} = 3^4$에서 $n = 8$을 구하는 단계",
    "level": "하",
    "primaryMethod": "등비수열의 일반항을 $3$의 거듭제곱으로 정리한 뒤 지수를 비교한다.",
    "decisiveStep": "$3^{n-4} = 3^4$에서 $n = 8$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 3,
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
    "content": "$\\displaystyle\\sum_{k=1}^{8} (2k^2 - 1)$의 값은?",
    "choices": [
      "$360$",
      "$376$",
      "$384$",
      "$392$",
      "$400$"
    ],
    "answer": "⑤",
    "solution": "$\\displaystyle\\sum_{k=1}^{8} (2k^2 - 1) = 2\\sum_{k=1}^{8} k^2 - \\sum_{k=1}^{8} 1 = 2 \\cdot \\dfrac{8 \\times 9 \\times 17}{6} - 8 = 2 \\times 204 - 8 = 400$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱의 합 공식 직접 적용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sum k^2$ 공식과 상수항 합을 선형성으로 분리 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2 \\cdot \\frac{8 \\times 9 \\times 17}{6} - 8 = 400$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "시그마의 성질로 분리한 뒤 $\\sum k^2$ 공식에 $n=8$을 대입한다.",
    "decisiveStep": "$2 \\cdot \\frac{8 \\times 9 \\times 17}{6} - 8 = 400$을 계산하는 단계",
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
        "수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "거듭제곱합"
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
    "points": 3,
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
    "content": "$\\dfrac{1}{1 \\times 3} + \\dfrac{1}{3 \\times 5} + \\dfrac{1}{5 \\times 7} + \\cdots + \\dfrac{1}{19 \\times 21}$의 값은?",
    "choices": [
      "$\\dfrac{10}{21}$",
      "$\\dfrac{11}{21}$",
      "$\\dfrac{19}{21}$",
      "$\\dfrac{20}{21}$",
      "$\\dfrac{9}{19}$"
    ],
    "answer": "①",
    "solution": "부분분수 분해 $\\dfrac{1}{(2k-1)(2k+1)} = \\dfrac{1}{2}\\left(\\dfrac{1}{2k-1} - \\dfrac{1}{2k+1}\\right)$를 적용하면\n$$\\dfrac{1}{2}\\left\\{\\left(1 - \\dfrac{1}{3}\\right) + \\left(\\dfrac{1}{3} - \\dfrac{1}{5}\\right) + \\cdots + \\left(\\dfrac{1}{19} - \\dfrac{1}{21}\\right)\\right\\} = \\dfrac{1}{2}\\left(1 - \\dfrac{1}{21}\\right) = \\dfrac{10}{21}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분분수 소거 수열의 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공차가 $2$인 분모를 $\\frac{1}{2}$을 곱해 부분분수로 분해한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{2}(1 - \\frac{1}{21}) = \\frac{10}{21}$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "부분분수 변형으로 이웃한 항들을 소거해 처음과 끝 항만 남긴다.",
    "decisiveStep": "$\\frac{1}{2}(1 - \\frac{1}{21}) = \\frac{10}{21}$을 계산하는 단계",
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
    "points": 3,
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
    "content": "연속된 $7$개의 수 $-4, a, b, c, d, e, 20$이 이 순서대로 등차수열을 이룰 때, $b + d$의 값은?",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$20$",
      "$24$"
    ],
    "answer": "③",
    "solution": "등차수열에서 양 끝으로부터 같은 거리에 있는 두 항의 합은 일정하므로\n$$b + d = (-4) + 20 = 16$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 대칭성 이용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭항의 합 $-4 + 20 = 16$으로 바로 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$b + d = -4 + 20 = 16$을 구하는 단계",
    "level": "하",
    "primaryMethod": "등차수열의 대칭항 합 성질 $b+d = a_1 + a_7$을 이용한다.",
    "decisiveStep": "$b + d = -4 + 20 = 16$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차중항"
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
        "등차중항"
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
    "points": 3,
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
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{BC}} = 5\\sqrt{2}$, $\\angle\\mathrm{ABC} = 45^\\circ$인 삼각형 $\\mathrm{ABC}$의 넓이는?\n<svg viewBox=\"0 0 260 170\" width=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"105,35 45,135 225,135\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><path d=\"M 62,107 A 28,28 0 0,1 73,135\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"102\" y=\"26\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"30\" y=\"142\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"230\" y=\"142\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"58\" y=\"82\" font-size=\"12\" font-family=\"sans-serif\">8</text><text x=\"125\" y=\"152\" font-size=\"12\" font-family=\"sans-serif\">5√2</text><text x=\"76\" y=\"128\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#dc2626\">45°</text></svg>",
    "choices": [
      "$10$",
      "$10\\sqrt{2}$",
      "$15$",
      "$15\\sqrt{2}$",
      "$20$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이는\n$$S = \\dfrac{1}{2} \\cdot \\overline{\\mathrm{AB}} \\cdot \\overline{\\mathrm{BC}} \\cdot \\sin 45^\\circ = \\dfrac{1}{2} \\times 8 \\times 5\\sqrt{2} \\times \\dfrac{\\sqrt{2}}{2} = 20$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC의 두 변 8, 5√2와 끼인각 45°를 시각적으로 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 넓이 공식 $\\frac{1}{2}ac\\sin B$에 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{2} \\times 8 \\times 5\\sqrt{2} \\times \\frac{\\sqrt{2}}{2} = 20$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "두 변의 길이와 끼인각의 사인값으로 삼각형의 넓이를 구한다.",
    "decisiveStep": "$\\frac{1}{2} \\times 8 \\times 5\\sqrt{2} \\times \\frac{\\sqrt{2}}{2} = 20$을 계산하는 단계",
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 3,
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
    "content": "다음 함수 중 주기가 나머지 넷과 다른 하나는?",
    "choices": [
      "$y = \\sin 4x$",
      "$y = \\cos 2x$",
      "$y = \\tan 2x$",
      "$y = |2\\sin 2x|$",
      "$y = |\\cos 2x|$"
    ],
    "answer": "②",
    "solution": "각 함수의 주기는 다음과 같다.\n① $y = \\sin 4x$의 주기는 $\\dfrac{2\\pi}{4} = \\dfrac{\\pi}{2}$이다.\n② $y = \\cos 2x$의 주기는 $\\dfrac{2\\pi}{2} = \\pi$이다.\n③ $y = \\tan 2x$의 주기는 $\\dfrac{\\pi}{2}$이다.\n④ $y = |2\\sin 2x|$의 주기는 $\\dfrac{\\pi}{2}$이다.\n⑤ $y = |\\cos 2x|$의 주기는 $\\dfrac{\\pi}{2}$이다.\n따라서 주기가 다른 하나는 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수와 절댓값 삼각함수의 주기 비교 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선지의 주기를 공식으로 구해 비교한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "② $y = \\cos 2x$의 주기만 $\\pi$이고 나머지는 모두 $\\frac{\\pi}{2}$임을 판별하는 단계",
    "level": "중하",
    "primaryMethod": "사인·코사인·탄젠트 및 절댓값 함수의 주기 공식을 각각 적용해 비교한다.",
    "decisiveStep": "② $y = \\cos 2x$의 주기만 $\\pi$이고 나머지는 모두 $\\frac{\\pi}{2}$임을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 그래프",
      "l4": "주기"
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
        "주기"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 3,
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
    "content": "다음 그림과 같이 두 양수 $a, b$에 대하여 함수 $y = a\\cos\\left(x - \\dfrac{\\pi}{2}\\right) + b$의 그래프가 $x = \\dfrac{\\pi}{2}$에서 최댓값 $7$을 갖고, $x = \\dfrac{3\\pi}{2}$에서 최솟값 $1$을 가질 때, $ab$의 값은?\n<svg viewBox=\"0 0 300 185\" width=\"280\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"25\" y1=\"150\" x2=\"285\" y2=\"150\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"45\" y1=\"15\" x2=\"45\" y2=\"170\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"45\" y1=\"30\" x2=\"275\" y2=\"30\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"45\" y1=\"80\" x2=\"275\" y2=\"80\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"45\" y1=\"130\" x2=\"275\" y2=\"130\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><path d=\"M 45,80 C 65,45 80,30 100,30 C 120,30 135,55 155,80 C 175,105 190,130 210,130 C 230,130 245,105 265,80\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"100\" y1=\"30\" x2=\"100\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"210\" y1=\"130\" x2=\"210\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><circle cx=\"100\" cy=\"30\" r=\"2.8\" fill=\"#dc2626\"/><circle cx=\"210\" cy=\"130\" r=\"2.8\" fill=\"#dc2626\"/><text x=\"32\" y=\"163\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"30\" y=\"34\" font-size=\"11\" font-family=\"sans-serif\">7</text><text x=\"30\" y=\"134\" font-size=\"11\" font-family=\"sans-serif\">1</text><text x=\"93\" y=\"164\" font-size=\"11\" font-family=\"serif\">π/2</text><text x=\"200\" y=\"164\" font-size=\"11\" font-family=\"serif\">3π/2</text></svg>",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$a > 0$이므로 최댓값은 $a + b = 7$, 최솟값은 $-a + b = 1$이다.\n두 식을 연립하면 $2b = 8 \\implies b = 4$, $a = 3$이다.\n따라서 $ab = 3 \\times 4 = 12$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "최댓값 7과 최솟값 1을 갖는 코사인 평행이동 그래프를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최댓값 $a+b=7$과 최솟값 $-a+b=1$을 연립한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a=3, b=4$를 구해 $ab=12$를 계산하는 단계",
    "level": "중하",
    "primaryMethod": "그래프의 최댓값과 최솟값으로부터 $a+b=7, -a+b=1$을 연립한다.",
    "decisiveStep": "$a=3, b=4$를 구해 $ab=12$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 그래프",
      "l4": "최대·최소"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": 9,
    "displayNo": 9,
    "sourceOrdinal": 9,
    "points": 4,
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
    "content": "첫째항부터 제$4$항까지의 합이 $-12$, 첫째항부터 제$8$항까지의 합이 $40$인 등차수열 $\\{a_n\\}$의 일반항은?",
    "choices": [
      "$a_n = 4n - 13$",
      "$a_n = 4n - 9$",
      "$a_n = 4n - 5$",
      "$a_n = 3n - 12$",
      "$a_n = 3n - 9$"
    ],
    "answer": "①",
    "solution": "등차수열 $\\{a_n\\}$의 첫째항을 $a_1$, 공차를 $d$라 하면\n$S_4 = \\dfrac{4(2a_1 + 3d)}{2} = 2(2a_1 + 3d) = -12 \\implies 2a_1 + 3d = -6$\n$S_8 = \\dfrac{8(2a_1 + 7d)}{2} = 4(2a_1 + 7d) = 40 \\implies 2a_1 + 7d = 10$\n두 식을 빼면 $4d = 16 \\implies d = 4$이고, $2a_1 + 12 = -6 \\implies a_1 = -9$이다.\n따라서 $a_n = -9 + (n - 1) \\cdot 4 = 4n - 13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 합 연립 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_4, S_8$ 식을 연립해 $a_1, d$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2a_1 + 3d = -6$과 $2a_1 + 7d = 10$에서 $d=4, a_1=-9$를 구하는 단계",
    "level": "중하",
    "primaryMethod": "등차수열의 합 공식에 $n=4, n=8$을 대입해 $a_1$과 $d$를 연립한다.",
    "decisiveStep": "$2a_1 + 3d = -6$과 $2a_1 + 7d = 10$에서 $d=4, a_1=-9$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "합과 일반항"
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
        "일반항"
      ],
      "method": [
        "등차수열"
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
    "points": 4,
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
    "content": "모든 항이 양수인 등비수열 $\\{a_n\\}$에 대하여 $\\log_2 a_6 - \\log_2 a_3 = 6$일 때, $\\log_2 a_{11} - \\log_2 a_7$의 값은?",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "등비수열 $\\{a_n\\}$의 공비를 $r$ ($r > 0$)이라 하면\n$\\log_2 a_6 - \\log_2 a_3 = \\log_2 \\dfrac{a_6}{a_3} = \\log_2 r^3 = 3\\log_2 r = 6 \\implies \\log_2 r = 2$이다.\n따라서\n$$\\log_2 a_{11} - \\log_2 a_7 = \\log_2 \\dfrac{a_{11}}{a_7} = \\log_2 r^4 = 4\\log_2 r = 4 \\times 2 = 8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 성질과 등비수열 일반항 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 차를 비의 로그로 바꾸어 $\\log_2 r$을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3\\log_2 r = 6$에서 $\\log_2 r = 2$를 구해 $4\\log_2 r$에 대입하는 단계",
    "level": "중",
    "primaryMethod": "로그의 성질 $\\log_2 a_m - \\log_2 a_n = (m-n)\\log_2 r$을 이용한다.",
    "decisiveStep": "$3\\log_2 r = 6$에서 $\\log_2 r = 2$를 구해 $4\\log_2 r$에 대입하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "등비수열과의 결합"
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
        "등비수열",
        "로그"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "로그",
        "등비수열"
      ],
      "condition": [
        "부호"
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
    "points": 4,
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
    "content": "$\\displaystyle\\sum_{k=1}^{n} (k^3 + 2k^2 + 3k - 1) - \\sum_{k=1}^{n} k(k^2 + 2k - 1) = 210$일 때, 자연수 $n$의 값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "두 시그마를 하나로 합쳐 정리하면\n$$\\sum_{k=1}^{n} \\{(k^3 + 2k^2 + 3k - 1) - (k^3 + 2k^2 - k)\\} = \\sum_{k=1}^{n} (4k - 1)$$\n$\\displaystyle\\sum_{k=1}^{n} (4k - 1) = 4 \\cdot \\dfrac{n(n+1)}{2} - n = 2n^2 + n = 210$이다.\n$2n^2 + n - 210 = (2n + 21)(n - 10) = 0$이고 $n$은 자연수이므로 $n = 10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 선형성과 이차방정식 풀이 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 시그마를 결합해 $3$차·$2$차항을 소거한 뒤 이차방정식을 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2n^2 + n - 210 = (2n+21)(n-10) = 0$에서 $n=10$을 구하는 단계",
    "level": "중",
    "primaryMethod": "두 시그마를 합쳐 $\\sum_{k=1}^n (4k-1) = 2n^2+n$으로 단순화한다.",
    "decisiveStep": "$2n^2 + n - 210 = (2n+21)(n-10) = 0$에서 $n=10$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "시그마의 성질"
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
        "거듭제곱합"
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
    "points": 4,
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
    "content": "다음 그림과 같이 지름 $\\overline{\\mathrm{AB}}$의 길이가 $10$인 원 $\\mathrm{O}$ 위의 한 점 $\\mathrm{P}$에 대하여 $\\overline{\\mathrm{BP}} = 6$이다. $\\angle\\mathrm{PAB} = \\theta$라 할 때, $\\sin\\theta + \\cos\\theta$의 값은?\n<svg viewBox=\"0 0 240 190\" width=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"120\" cy=\"95\" r=\"70\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"50\" y1=\"95\" x2=\"190\" y2=\"95\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"50,95 190,95 140,28\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><circle cx=\"120\" cy=\"95\" r=\"2.5\" fill=\"#1e293b\"/><path d=\"M 74,95 A 24,24 0 0,0 69,81\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"35\" y=\"99\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"195\" y=\"99\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"116\" y=\"111\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"142\" y=\"23\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">P</text><text x=\"172\" y=\"62\" font-size=\"12\" font-family=\"sans-serif\">6</text><text x=\"77\" y=\"90\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">θ</text></svg>",
    "choices": [
      "$\\dfrac{6}{5}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{8}{5}$",
      "$\\dfrac{9}{5}$",
      "$2$"
    ],
    "answer": "②",
    "solution": "선분 $\\mathrm{AB}$가 원 $\\mathrm{O}$의 지름이므로 원주각의 성질에 의해 $\\angle\\mathrm{APB} = 90^\\circ$이다.\n피타고라스 정리에 의해 $\\overline{\\mathrm{AP}} = \\sqrt{10^2 - 6^2} = 8$이다.\n직각삼각형 $\\mathrm{APB}$에서 $\\sin\\theta = \\dfrac{6}{10} = \\dfrac{3}{5}$, $\\cos\\theta = \\dfrac{8}{10} = \\dfrac{4}{5}$이므로\n$$\\sin\\theta + \\cos\\theta = \\dfrac{3}{5} + \\dfrac{4}{5} = \\dfrac{7}{5}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "지름 AB와 원 위의 점 P가 이루는 직각삼각형 배치를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지름에 대한 원주각 $90^\\circ$와 피타고라스 정리로 삼각비를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\angle\\mathrm{APB} = 90^\\circ$임을 파악해 $\\sin\\theta = \\frac{3}{5}, \\cos\\theta = \\frac{4}{5}$를 구하는 단계",
    "level": "중하",
    "primaryMethod": "지름에 대한 원주각이 직각임을 이용해 $\\overline{\\mathrm{AP}}=8$을 구하고 삼각비를 계산한다.",
    "decisiveStep": "$\\angle\\mathrm{APB} = 90^\\circ$임을 파악해 $\\sin\\theta = \\frac{3}{5}, \\cos\\theta = \\frac{4}{5}$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각비와 삼각함수",
      "l4": "직각삼각형의 삼각비"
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
        "합"
      ],
      "method": [
        "삼각비"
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
    "points": 4,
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
    "content": "효천이는 월이율이 $0.5\\%$이고, $1$개월마다 복리로 매월 초에 $30$만 원씩 $12$개월 동안 적립하려고 한다. $12$개월 말의 원리합계는? (단, $1.005^{12} = 1.06$으로 계산한다.)",
    "choices": [
      "$3,580,000$원",
      "$3,600,000$원",
      "$3,610,000$원",
      "$3,618,000$원",
      "$3,636,000$원"
    ],
    "answer": "④",
    "solution": "매월 초에 $300,000$원씩 $12$개월 동안 적립할 때 $12$개월 말의 원리합계는\n$$300000 \\times 1.005 \\times \\dfrac{1.005^{12} - 1}{1.005 - 1}$$\n$1.005^{12} = 1.06$을 대입하면\n$$300000 \\times 1.005 \\times \\dfrac{0.06}{0.005} = 300000 \\times 1.005 \\times 12 = 3,618,000\\text{원}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기수불 원리합계 실생활 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기수불 공식에 월이율 $0.005$와 $1.005^{12}=1.06$을 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$300000 \\times 1.005 \\times 12 = 3,618,000$을 정확히 계산하는 단계",
    "level": "중",
    "primaryMethod": "기수불 원리합계 공식 $a(1+r)\\frac{(1+r)^n - 1}{r}$을 적용한다.",
    "decisiveStep": "$300000 \\times 1.005 \\times 12 = 3,618,000$을 정확히 계산하는 단계",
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
    "points": 4,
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
    "content": "다음은 $n \\ge 2$인 모든 자연수 $n$에 대하여 부등식\n$$1 + \\dfrac{1}{2^2} + \\dfrac{1}{3^2} + \\cdots + \\dfrac{1}{n^2} < 2 - \\dfrac{1}{n} \\quad \\cdots\\cdots\\text{㉠}$$\n이 성립함을 수학적 귀납법으로 증명하는 과정이다.\n(i) $n = 2$일 때, (좌변) $= 1 + \\dfrac{1}{4} = \\dfrac{5}{4}$, (우변) $= 2 - \\dfrac{1}{2} = \\dfrac{3}{2}$이므로 ㉠이 성립한다.\n(ii) $n = k$ ($k \\ge 2$)일 때 ㉠이 성립한다고 가정하면\n$$1 + \\dfrac{1}{2^2} + \\cdots + \\dfrac{1}{k^2} < 2 - \\dfrac{1}{k}$$\n양변에 $\\boxed{\\text{ (가) }}$을(를) 더하면\n$$1 + \\dfrac{1}{2^2} + \\cdots + \\dfrac{1}{k^2} + \\boxed{\\text{ (가) }} < 2 - \\dfrac{1}{k} + \\boxed{\\text{ (가) }} = 2 - \\dfrac{1}{k+1} - \\boxed{\\text{ (나) }} < 2 - \\dfrac{1}{k+1}$$\n따라서 $n = k + 1$일 때도 ㉠이 성립한다.\n위의 (가), (나)에 알맞은 식을 각각 $f(k)$, $g(k)$라 할 때, $\\dfrac{f(3)}{g(2)}$의 값은?",
    "choices": [
      "$\\dfrac{3}{4}$",
      "$\\dfrac{7}{8}$",
      "$1$",
      "$\\dfrac{17}{16}$",
      "$\\dfrac{9}{8}$"
    ],
    "answer": "⑤",
    "solution": "$n = k + 1$일 때의 좌변을 만들기 위해 양변에 $\\dfrac{1}{(k+1)^2}$을 더해야 하므로 $f(k) = \\dfrac{1}{(k+1)^2}$이다.\n우변을 정리하면\n$$2 - \\dfrac{1}{k} + \\dfrac{1}{(k+1)^2} = 2 - \\dfrac{1}{k+1} - \\left(\\dfrac{1}{k} - \\dfrac{1}{k+1} - \\dfrac{1}{(k+1)^2}\\right)$$\n여기서 $\\dfrac{1}{k} - \\dfrac{1}{k+1} - \\dfrac{1}{(k+1)^2} = \\dfrac{1}{k(k+1)} - \\dfrac{1}{(k+1)^2} = \\dfrac{(k+1) - k}{k(k+1)^2} = \\dfrac{1}{k(k+1)^2}$이므로 $g(k) = \\dfrac{1}{k(k+1)^2}$이다.\n따라서 $f(3) = \\dfrac{1}{16}$, $g(2) = \\dfrac{1}{18}$이므로 $\\dfrac{f(3)}{g(2)} = \\dfrac{18}{16} = \\dfrac{9}{8}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 귀납법 빈칸 추론 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변에 더하는 항 (가)와 우변 차 (나)를 통분해 $f(k), g(k)$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{k(k+1)} - \\frac{1}{(k+1)^2} = \\frac{1}{k(k+1)^2}$로 $g(k)$를 구하는 단계",
    "level": "중",
    "primaryMethod": "귀납적 가정의 양변에 더할 항과 우변의 대소 비교 차를 통분으로 구한다.",
    "decisiveStep": "$\\frac{1}{k(k+1)} - \\frac{1}{(k+1)^2} = \\frac{1}{k(k+1)^2}$로 $g(k)$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "부등식의 증명"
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
        "수학적귀납법"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 4,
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
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하면 $S_n = 3^n - 2$이다. <보기>에서 옳은 것만을 있는 대로 고른 것은?\n<보기>\nㄱ. $a_1 + a_3 = 19$이다.\nㄴ. 수열 $\\{a_n\\}$은 첫째항부터 등비수열을 이룬다.\nㄷ. $\\displaystyle\\sum_{k=1}^{5} a_k = 241$이다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$a_1 = S_1 = 3^1 - 2 = 1$이고, $n \\ge 2$일 때 $a_n = S_n - S_{n-1} = (3^n - 2) - (3^{n-1} - 2) = 2 \\cdot 3^{n-1}$이다.\nㄱ. $a_1 + a_3 = 1 + 2 \\cdot 3^2 = 1 + 18 = 19$ (참)\nㄴ. $n = 1$을 $2 \\cdot 3^{n-1}$에 대입하면 $2 \\neq a_1$이므로 제$2$항부터 등비수열을 이룬다. (거짓)\nㄷ. $\\displaystyle\\sum_{k=1}^{5} a_k = S_5 = 3^5 - 2 = 243 - 2 = 241$ (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합 $S_n$과 일반항의 관계 합답형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_1=S_1$과 $n\\ge 2$ 일반항을 구분해 ㄱ, ㄴ, ㄷ을 판별한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㄴ에서 $n=1$일 때 규칙이 성립하지 않음을 확인하는 단계",
    "level": "중",
    "primaryMethod": "$S_n = 3^n - 2$에서 $a_1 = 1$과 $a_n = 2 \\cdot 3^{n-1}$ ($n \\ge 2$)을 구분한다.",
    "decisiveStep": "ㄴ에서 $n=1$일 때 규칙이 성립하지 않음을 확인하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "제2항부터 등비수열"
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
        "수열의합"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "수열의합",
        "등비수열"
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
    "points": 5,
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
    "content": "수열 $\\{a_n\\}$에 대하여 $a_1 = 5$, $a_4 = 12$이고 모든 자연수 $n$에 대하여 $a_{n+2} - a_n = 6$일 때, $a_{15} + a_{16}$의 값은?",
    "choices": [
      "$89$",
      "$92$",
      "$95$",
      "$98$",
      "$101$"
    ],
    "answer": "③",
    "solution": "점화식 $a_{n+2} - a_n = 6$에서 홀수 번째 항과 짝수 번째 항은 각각 공차가 $6$인 등차수열을 이룬다.\n홀수 번째 항에서 $a_{15} = a_1 + 7 \\times 6 = 5 + 42 = 47$이다.\n짝수 번째 항에서 $a_4 = a_2 + 6 = 12$이므로 $a_2 = 6$이고, $a_{16} = a_2 + 7 \\times 6 = 6 + 42 = 48$이다.\n따라서 $a_{15} + a_{16} = 47 + 48 = 95$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "격항 등차 점화식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "홀수 항과 짝수 항을 공차 $6$인 두 등차수열로 분리해 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_4 = a_2 + 6 = 12$에서 $a_2 = 6$을 구해 $a_{16}$을 계산하는 단계",
    "level": "중",
    "primaryMethod": "$a_{n+2} - a_n = 6$을 홀수 항 수열과 짝수 항 수열로 분리한다.",
    "decisiveStep": "$a_4 = a_2 + 6 = 12$에서 $a_2 = 6$을 구해 $a_{16}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "격항 점화식"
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
        "수열"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 5,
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
    "content": "$0 \\le x < 8$일 때, 방정식 $\\sin\\pi x = -\\dfrac{1}{4}x + 1$의 서로 다른 실근의 개수는?",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "방정식의 실근의 개수는 함수 $y = \\sin\\pi x$의 그래프와 직선 $y = -\\dfrac{1}{4}x + 1$의 교점의 개수와 같다.\n직선 $y = -\\dfrac{1}{4}x + 1$은 $(0, 1)$, $(4, 0)$, $(8, -1)$을 지나고, $y = \\sin\\pi x$의 주기는 $2$이다.\n· $[0, 1]$: $\\sin\\pi x \\ge 0$이고 직선이 $1$에서 $\\frac{3}{4}$으로 내려오므로 교점이 $2$개이다.\n· $[2, 3]$: 직선이 $\\frac{1}{2}$에서 $\\frac{1}{4}$로 내려오므로 교점이 $2$개이다.\n· $x = 4$: $\\sin 4\\pi = 0 = -\\frac{4}{4} + 1$이므로 교점 $(4, 0)$이 $1$개 생긴다.\n· $[5, 6]$: 직선이 $-\\frac{1}{4}$에서 $-\\frac{1}{2}$로 내려오므로 교점이 $2$개이다.\n· $[7, 8)$: 직선이 $-\\frac{3}{4}$에서 $-1$로 내려오며 $x=8$은 제외되므로 교점이 $2$개이다.\n나머지 구간에서는 만나지 않으므로 총 실근의 개수는 $2 \\times 4 + 1 = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "그래프 교점 개수 판별 문항으로 구간별 치역 비교만으로 명확히 풀이된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 $2$ 단위로 직선의 함숫값 범위를 비교해 교점 개수를 센다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$[0,1], [2,3], [5,6], [7,8)$에서 각각 $2$개씩과 $x=4$에서 $1$개를 합쳐 총 $9$개임을 확인하는 단계",
    "level": "중상",
    "primaryMethod": "주기 $2$마다 직선의 $y$값 범위가 $[-1, 1]$ 안에 들어오는 구간을 나누어 교점을 센다.",
    "decisiveStep": "$[0,1], [2,3], [5,6], [7,8)$에서 각각 $2$개씩과 $x=4$에서 $1$개를 합쳐 총 $9$개임을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식",
      "l4": "그래프의 교점 개수"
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
        "개수"
      ],
      "method": [
        "삼각방정식",
        "그래프"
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "그림과 같이 $x > 0$에서 함수 $y = \\cos 4kx$ ($k > 0$)의 그래프와 직선 $y = a$ ($0 < a < 1$)의 교점의 $x$좌표 중 가장 작은 두 수를 $\\alpha, \\beta$ ($\\alpha < \\beta$)라 하고, 직선 $y = -a$와의 교점의 $x$좌표 중 가장 작은 두 수를 $\\gamma, \\delta$ ($\\gamma < \\delta$)라 하자. $\\sin(\\alpha + \\beta + \\gamma + \\delta) = \\dfrac{\\sqrt{3}}{2}$를 만족시키는 양수 $k$의 최댓값은?\n<svg viewBox=\"0 0 320 180\" width=\"300\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"25\" y1=\"90\" x2=\"305\" y2=\"90\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"40\" y1=\"15\" x2=\"40\" y2=\"165\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"40\" y1=\"52\" x2=\"295\" y2=\"52\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"40\" y1=\"128\" x2=\"295\" y2=\"128\" stroke=\"#16a34a\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><path d=\"M 40,30 C 70,30 85,90 105,90 C 125,90 140,150 170,150 C 200,150 215,90 235,90 C 255,90 270,30 300,30\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"72\" cy=\"52\" r=\"2.6\" fill=\"#dc2626\"/><text x=\"68\" y=\"103\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">α</text><circle cx=\"268\" cy=\"52\" r=\"2.6\" fill=\"#dc2626\"/><text x=\"264\" y=\"103\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">β</text><circle cx=\"138\" cy=\"128\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"134\" y=\"83\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">γ</text><circle cx=\"202\" cy=\"128\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"198\" y=\"83\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">δ</text><text x=\"280\" y=\"47\" font-size=\"11\" font-family=\"serif\" fill=\"#dc2626\">y=a</text><text x=\"275\" y=\"142\" font-size=\"11\" font-family=\"serif\" fill=\"#16a34a\">y=-a</text></svg>",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$y = \\cos 4kx$의 주기는 $\\dfrac{2\\pi}{4k} = \\dfrac{\\pi}{2k}$이다.\n$0 < 4kx < 2\\pi$ 범위에서 $\\cos 4kx = a$의 두 근 $\\alpha, \\beta$는 직선 $x = \\dfrac{\\pi}{4k}$에 대하여 대칭이므로 $\\alpha + \\beta = \\dfrac{\\pi}{2k}$이다.\n마찬가지로 $\\cos 4kx = -a$의 두 근 $\\gamma, \\delta$도 직선 $x = \\dfrac{\\pi}{4k}$에 대하여 대칭이므로 $\\gamma + \\delta = \\dfrac{\\pi}{2k}$이다.\n따라서 $\\alpha + \\beta + \\gamma + \\delta = \\dfrac{\\pi}{k}$이다.\n$\\sin\\dfrac{\\pi}{k} = \\dfrac{\\sqrt{3}}{2}$에서 $k$가 최대가 되려면 양수 $\\dfrac{\\pi}{k}$가 최소여야 하므로 $\\dfrac{\\pi}{k} = \\dfrac{\\pi}{3}$, 즉 $k = 3$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "y=cos(4kx) 그래프와 두 직선 y=a, y=-a의 교점 α, γ, δ, β의 대칭 배치를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 $x=\\frac{\\pi}{4k}$를 이용해 네 근의 합을 $\\frac{\\pi}{k}$로 구한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin\\frac{\\pi}{k} = \\frac{\\sqrt{3}}{2}$에서 $k$의 최댓값은 $\\frac{\\pi}{k} = \\frac{\\pi}{3}$일 때임에 도달하는 단계",
    "level": "상",
    "primaryMethod": "코사인 그래프의 대칭성을 이용해 $\\alpha+\\beta = \\gamma+\\delta = \\frac{\\pi}{2k}$임을 구한다.",
    "decisiveStep": "$\\sin\\frac{\\pi}{k} = \\frac{\\sqrt{3}}{2}$에서 $k$의 최댓값은 $\\frac{\\pi}{k} = \\frac{\\pi}{3}$일 때임에 도달하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 그래프",
      "l4": "대칭성과 삼각방정식"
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
        "그래프"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "대칭성",
        "삼각방정식"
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
    "points": 5,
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
    "content": "자연수 $n$에 대하여 이차함수 $y = (x - n)^2$의 그래프와 직선 $y = 3(x - n) - 2$가 만나는 서로 다른 두 점의 $x$좌표를 $\\alpha_n, \\beta_n$ ($\\alpha_n < \\beta_n$)이라 할 때, $\\displaystyle\\sum_{n=3}^{14} \\dfrac{1}{\\sqrt{\\beta_n} + \\sqrt{\\alpha_n}}$의 값은?",
    "choices": [
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "④",
    "solution": "$(x - n)^2 = 3(x - n) - 2$에서 $t = x - n$이라 하면 $t^2 - 3t + 2 = (t - 1)(t - 2) = 0$이므로 $t = 1$ 또는 $t = 2$이다.\n따라서 $\\alpha_n = n + 1$, $\\beta_n = n + 2$이다.\n분모를 유리화하면\n$$\\dfrac{1}{\\sqrt{n+2} + \\sqrt{n+1}} = \\sqrt{n+2} - \\sqrt{n+1}$$\n이므로\n$$\\sum_{n=3}^{14} \\left(\\sqrt{n+2} - \\sqrt{n+1}\\right) = (\\sqrt{5} - \\sqrt{4}) + (\\sqrt{6} - \\sqrt{5}) + \\cdots + (\\sqrt{16} - \\sqrt{15}) = \\sqrt{16} - \\sqrt{4} = 4 - 2 = 2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 교점 및 무리식 소거합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환으로 $\\alpha_n, \\beta_n$을 구한 뒤 유리화하여 소거한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sum_{n=3}^{14}(\\sqrt{n+2}-\\sqrt{n+1}) = \\sqrt{16} - \\sqrt{4} = 2$를 계산하는 단계",
    "level": "중상",
    "primaryMethod": "치환 $t = x - n$으로 교점의 $x$좌표를 구한 뒤 분모를 유리화해 소거한다.",
    "decisiveStep": "$\\sum_{n=3}^{14}(\\sqrt{n+2}-\\sqrt{n+1}) = \\sqrt{16} - \\sqrt{4} = 2$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "무리식의 소거합"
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
        "합"
      ],
      "method": [
        "수열의합"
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
    "points": 5,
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
    "content": "$1$보다 큰 자연수 $k$에 대하여 다음 조건을 만족시키는 수열 $\\{a_n\\}$이 있다.\n$a_1 = 0$이고, 모든 자연수 $n$에 대하여\n$$a_{n+1} = \\begin{cases} a_n + \\dfrac{1}{k+2} & (a_n \\le 0) \\\\ a_n - \\dfrac{1}{k} & (a_n > 0) \\end{cases}$$\n이다. $a_{12} = 0$이 되도록 하는 자연수 $k$의 최솟값은?",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "①",
    "solution": "$b_n = k(k+2)a_n$이라 하면 $b_n$은 $a_n$과 부호가 같고, $b_1 = 0$이며\n$b_{n+1} = \\begin{cases} b_n + k & (b_n \\le 0) \\\\ b_n - (k+2) & (b_n > 0) \\end{cases}$이다.\n항을 나열하면 $b_1 = 0$, $b_2 = k$, $b_3 = -2$, $b_4 = k - 2$, $b_5 = -4$, $\\dots$이다.\n$k$가 짝수($k = 2m$)이면 $b_{2m+1} = -2m = -k$가 되고, 바로 다음 항 $b_{2m+2} = -k + k = 0$이 된다.\n한편 $k$가 홀수($k = 2m - 1$)이면 $b_{2m+1} = -2m < -k$이므로 계속 양수 구간과 음수 구간을 거쳐 $a_{12} = 0$이 되려면 더 큰 주기가 필요하다.\n따라서 $2m + 2 = 12$에서 $m = 5$, 즉 $k = 10$일 때 처음으로 $a_{12} = 0$이 된다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "분기 점화식의 주기성 탐구 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$k(k+2)$를 곱해 정수 점화식으로 바꾼 뒤 $0$으로 복귀하는 최소 짝수 $k$를 찾는다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$b_{2m+1} = -2m = -k$일 때 $b_{2m+2} = 0$이 됨을 이용해 $2m+2=12$를 푸는 단계",
    "level": "상",
    "primaryMethod": "정수 변환 $b_n = k(k+2)a_n$으로 홀수·짝수 항의 감소 규칙을 파악한다.",
    "decisiveStep": "$b_{2m+1} = -2m = -k$일 때 $b_{2m+2} = 0$이 됨을 이용해 $2m+2=12$를 푸는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "분기 점화식의 주기"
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
        "최솟값"
      ],
      "method": [
        "수학적귀납법",
        "규칙"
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
    "points": 5,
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
    "content": "두 점 $\\mathrm{O_1}, \\mathrm{O_2}$를 각각 중심으로 하고 반지름의 길이가 $\\overline{\\mathrm{O_1O_2}}$인 두 원 $C_1, C_2$가 있다. 그림과 같이 원 $C_1$ 위의 서로 다른 세 점 $\\mathrm{A, B, C}$와 원 $C_2$ 위의 점 $\\mathrm{D}$에 대하여 세 점 $\\mathrm{A, O_1, O_2}$와 세 점 $\\mathrm{C, O_2, D}$가 각각 한 직선 위에 있다. $\\angle\\mathrm{BO_1A} = \\theta_1$, $\\angle\\mathrm{O_2O_1C} = \\theta_2$, $\\angle\\mathrm{O_1O_2D} = \\theta_3$이라 할 때 $\\theta_3 = \\theta_1 + \\theta_2$를 만족한다. $\\overline{\\mathrm{AB}} = 2$, $\\overline{\\mathrm{O_1D}} = 4$일 때, $\\overline{\\mathrm{CD}}$의 길이는?\n<svg viewBox=\"0 0 280 185\" width=\"260\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"110\" cy=\"95\" r=\"55\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><circle cx=\"165\" cy=\"95\" r=\"55\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"55\" y1=\"95\" x2=\"165\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"110\" y1=\"95\" x2=\"72\" y2=\"55\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"55\" y1=\"95\" x2=\"72\" y2=\"55\" stroke=\"#1e293b\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"95\" x2=\"138\" y2=\"48\" stroke=\"#dc2626\" stroke-width=\"1.3\"/><line x1=\"138\" y1=\"48\" x2=\"192\" y2=\"142\" stroke=\"#dc2626\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"95\" x2=\"192\" y2=\"142\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><text x=\"41\" y=\"99\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"64\" y=\"49\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"136\" y=\"42\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"195\" y=\"150\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"103\" y=\"110\" font-size=\"11\" font-family=\"serif\">O₁</text><text x=\"167\" y=\"109\" font-size=\"11\" font-family=\"serif\">O₂</text></svg>",
    "choices": [
      "$\\dfrac{9\\sqrt{5}}{5}$",
      "$2\\sqrt{5}$",
      "$\\dfrac{11\\sqrt{5}}{5}$",
      "$\\dfrac{12\\sqrt{5}}{5}$",
      "$\\dfrac{13\\sqrt{5}}{5}$"
    ],
    "answer": "③",
    "solution": "두 원의 공통 반지름을 $r = \\overline{\\mathrm{O_1O_2}}$라 하자.\n$\\triangle\\mathrm{O_1CO_2}$는 $\\overline{\\mathrm{O_1C}} = \\overline{\\mathrm{O_1O_2}} = r$인 이등변삼각형이므로 $\\angle\\mathrm{O_1O_2C} = \\dfrac{\\pi - \\theta_2}{2}$이다.\n세 점 $\\mathrm{C, O_2, D}$가 한 직선 위에 있으므로 $\\theta_3 = \\pi - \\dfrac{\\pi - \\theta_2}{2} = \\dfrac{\\pi + \\theta_2}{2}$이다.\n조건 $\\theta_3 = \\theta_1 + \\theta_2$와 비교하면 $\\theta_1 = \\dfrac{\\pi - \\theta_2}{2}$이고 $\\theta_3 = \\pi - \\theta_1$이다.\n$\\triangle\\mathrm{O_1AB}$와 $\\triangle\\mathrm{O_1O_2D}$에 코사인법칙을 각각 적용하면\n$4 = 2r^2(1 - \\cos\\theta_1)$, $16 = 2r^2(1 - \\cos(\\pi - \\theta_1)) = 2r^2(1 + \\cos\\theta_1)$이다.\n두 식을 더하면 $4r^2 = 20 \\implies r = \\sqrt{5}$이고, 빼면 $4r^2\\cos\\theta_1 = 12 \\implies \\cos\\theta_1 = \\dfrac{3}{5}$이다.\n따라서 $\\sin\\dfrac{\\theta_2}{2} = \\cos\\theta_1 = \\dfrac{3}{5}$이므로 $\\overline{\\mathrm{CO_2}} = 2r\\sin\\dfrac{\\theta_2}{2} = \\dfrac{6\\sqrt{5}}{5}$이고,\n$$\\overline{\\mathrm{CD}} = \\overline{\\mathrm{CO_2}} + \\overline{\\mathrm{O_2D}} = \\dfrac{6\\sqrt{5}}{5} + \\sqrt{5} = \\dfrac{11\\sqrt{5}}{5}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "반지름이 같은 두 원 C1, C2와 점 A, B, C, D 및 중심각 θ1, θ2, θ3의 위치 관계를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이등변삼각형 각 관계로 $\\theta_3=\\pi-\\theta_1$을 유도한 뒤 코사인법칙을 연립한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4r^2 = 20$에서 $r = \\sqrt{5}$와 $\\cos\\theta_1 = \\frac{3}{5}$을 구해 $\\overline{\\mathrm{CD}}$를 계산하는 단계",
    "level": "상",
    "primaryMethod": "$\\theta_3 = \\pi - \\theta_1$을 유도하고 $\\triangle\\mathrm{O_1AB}, \\triangle\\mathrm{O_1O_2D}$에 코사인법칙을 연립한다.",
    "decisiveStep": "$4r^2 = 20$에서 $r = \\sqrt{5}$와 $\\cos\\theta_1 = \\frac{3}{5}$을 구해 $\\overline{\\mathrm{CD}}$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "두 원과 이등변삼각형"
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
        "코사인법칙",
        "이등변삼각형"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
    "points": 4,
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
    "content": "[서술형 1] 첫째항부터 제$3$항까지의 합이 $21$, 첫째항부터 제$6$항까지의 합이 $189$인 등비수열 $\\{a_n\\}$의 일반항을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$a_n = 3 \\cdot 2^{n-1}$",
    "solution": "등비수열 $\\{a_n\\}$의 첫째항을 $a_1$, 공비를 $r$라 하자. ($r \\neq 1$)\n$S_3 = \\dfrac{a_1(r^3 - 1)}{r - 1} = 21$, $S_6 = \\dfrac{a_1(r^6 - 1)}{r - 1} = \\dfrac{a_1(r^3 - 1)(r^3 + 1)}{r - 1} = 189$이다.\n따라서 $21(r^3 + 1) = 189 \\implies r^3 + 1 = 9 \\implies r^3 = 8$이므로 실수 공비는 $r = 2$이다.\n$S_3 = a_1(1 + 2 + 4) = 7a_1 = 21$에서 $a_1 = 3$이므로\n$$a_n = 3 \\cdot 2^{n-1}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 합 조건으로 일반항을 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_6 / S_3 = r^3 + 1$을 이용해 $r=2, a_1=3$을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$21(r^3 + 1) = 189$에서 $r = 2$를 구하는 단계",
    "level": "중하",
    "primaryMethod": "$r^6 - 1 = (r^3 - 1)(r^3 + 1)$ 인수분해로 공비 $r$을 먼저 구한다.",
    "decisiveStep": "$21(r^3 + 1) = 189$에서 $r = 2$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "합과 일반항"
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
        "일반항"
      ],
      "method": [
        "등비수열"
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
    "points": 4,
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
    "content": "[서술형 2] 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = 2n^2 - n$일 때, $\\displaystyle\\sum_{k=1}^{10} k a_k$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$1375$",
    "solution": "$a_1 = S_1 = 2(1)^2 - 1 = 1$이고, $n \\ge 2$일 때\n$a_n = S_n - S_{n-1} = (2n^2 - n) - \\{2(n-1)^2 - (n-1)\\} = 4n - 3$이다.\n$n = 1$일 때도 $4(1) - 3 = 1 = a_1$이 성립하므로 모든 자연수 $n$에 대하여 $a_n = 4n - 3$이다.\n따라서\n$$\\sum_{k=1}^{10} k a_k = \\sum_{k=1}^{10} (4k^2 - 3k) = 4 \\cdot \\dfrac{10 \\times 11 \\times 21}{6} - 3 \\cdot \\dfrac{10 \\times 11}{2} = 1540 - 165 = 1375$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n$으로 $a_n$을 구한 뒤 $\\sum k a_k$를 계산하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_n = 4n-3$을 구해 거듭제곱의 합 공식에 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_n = 4n - 3$을 구해 $\\sum k^2, \\sum k$ 공식을 적용하는 단계",
    "level": "중",
    "primaryMethod": "$S_n - S_{n-1}$로 $a_n = 4n-3$을 구한 뒤 $\\sum_{k=1}^{10}(4k^2 - 3k)$를 계산한다.",
    "decisiveStep": "$a_n = 4n - 3$을 구해 $\\sum k^2, \\sum k$ 공식을 적용하는 단계",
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
        "거듭제곱합"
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
    "points": 6,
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
    "content": "[서술형 3] $0 \\le x < 2\\pi$일 때, 부등식\n$$9^{\\sin^2 x} \\times 3^{-\\cos x} - 3 < 0$$\n의 해를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$0 \\le x < \\dfrac{\\pi}{3}$ 또는 $\\dfrac{5\\pi}{3} < x < 2\\pi$",
    "solution": "부등식을 정리하면 $3^{2\\sin^2 x - \\cos x} < 3^1$이고 밑이 $3 > 1$이므로\n$$2\\sin^2 x - \\cos x < 1$$\n$\\sin^2 x = 1 - \\cos^2 x$를 대입하면\n$$2(1 - \\cos^2 x) - \\cos x - 1 < 0 \\iff 2\\cos^2 x + \\cos x - 1 > 0 \\iff (2\\cos x - 1)(\\cos x + 1) > 0$$\n$-1 \\le \\cos x \\le 1$이므로 $\\cos x + 1 \\ge 0$이고, 부등식이 성립하려면 $\\cos x > \\dfrac{1}{2}$이어야 한다.\n$0 \\le x < 2\\pi$에서 $\\cos x > \\dfrac{1}{2}$의 해는\n$$0 \\le x < \\dfrac{\\pi}{3} \\quad \\text{또는} \\quad \\dfrac{5\\pi}{3} < x < 2\\pi$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수부등식과 삼각부등식 결합 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 $3$으로 통일한 뒤 $\\cos x$에 대한 이차부등식을 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(2\\cos x - 1)(\\cos x + 1) > 0$에서 $\\cos x > \\frac{1}{2}$을 도출하는 단계",
    "level": "중상",
    "primaryMethod": "지수부등식을 $2\\sin^2 x - \\cos x < 1$로 바꾼 뒤 $\\cos x$로 통일해 푼다.",
    "decisiveStep": "$(2\\cos x - 1)(\\cos x + 1) > 0$에서 $\\cos x > \\frac{1}{2}$을 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각부등식",
      "l4": "지수부등식과의 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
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
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": 25,
    "displayNo": 25,
    "sourceOrdinal": 25,
    "points": 6,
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
    "content": "[서술형 4] 그림과 같이 원에 내접하는 사각형 $\\mathrm{ABCD}$에 대하여\n$$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = 3, \\quad \\overline{\\mathrm{AD}} = 5, \\quad \\angle\\mathrm{BAD} = \\dfrac{\\pi}{3}$$\n이다. 두 직선 $\\mathrm{AD}, \\mathrm{BC}$의 교점을 $\\mathrm{E}$라 하고 $\\angle\\mathrm{AEB} = \\theta$라 할 때, 다음 제시된 조건을 활용하여 $\\sin\\theta$의 값을 구하는 과정을 서술하시오.\n조건 1. 삼각형 $\\mathrm{ABD}$와 삼각형 $\\mathrm{BCD}$에서 코사인법칙을 이용하여 $\\overline{\\mathrm{CD}}$의 길이를 구하시오.\n조건 2. 삼각형 $\\mathrm{EAB}$와 삼각형 $\\mathrm{ECD}$의 관계를 활용하여 $\\overline{\\mathrm{ED}}$의 길이를 구하시오.\n조건 3. 삼각형 $\\mathrm{ECD}$에서 사인법칙을 이용하여 $\\sin\\theta$의 값을 구하시오.\n<svg viewBox=\"0 0 290 190\" width=\"270\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"105\" cy=\"95\" r=\"65\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.3\"/><polygon points=\"48,125 100,159 155,136 142,42\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><line x1=\"142\" y1=\"42\" x2=\"265\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"155\" y1=\"136\" x2=\"265\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><path d=\"M 243,86 A 24,24 0 0,0 243,103\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"34\" y=\"131\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"95\" y=\"175\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"158\" y=\"150\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"139\" y=\"34\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"270\" y=\"99\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">E</text><text x=\"228\" y=\"98\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">θ</text></svg>",
    "choices": [],
    "answer": "$\\dfrac{5\\sqrt{3}}{38}$",
    "solution": "[조건 1] $\\triangle\\mathrm{ABD}$에서 코사인법칙에 의해\n$\\overline{\\mathrm{BD}}^2 = 3^2 + 5^2 - 2 \\cdot 3 \\cdot 5 \\cos\\dfrac{\\pi}{3} = 9 + 25 - 15 = 19$\n사각형 $\\mathrm{ABCD}$가 원에 내접하므로 $\\angle\\mathrm{BCD} = \\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}$이다.\n$\\triangle\\mathrm{BCD}$에서 $\\overline{\\mathrm{CD}} = t$ ($t > 0$)라 하면 $19 = 3^2 + t^2 - 2 \\cdot 3 \\cdot t \\cos\\dfrac{2\\pi}{3} = t^2 + 3t + 9$\n$t^2 + 3t - 10 = (t + 5)(t - 2) = 0$이므로 $\\overline{\\mathrm{CD}} = 2$이다.\n[조건 2] 원에 내접하는 사각형의 외각 성질에 의해 $\\angle\\mathrm{ECD} = \\angle\\mathrm{EAB} = \\dfrac{\\pi}{3}$이고 $\\angle\\mathrm{E}$가 공통이므로 $\\triangle\\mathrm{EAB} \\sim \\triangle\\mathrm{ECD}$이다.\n$\\overline{\\mathrm{ED}} = x$, $\\overline{\\mathrm{EC}} = y$라 하면 $\\overline{\\mathrm{EA}} = x + 5$, $\\overline{\\mathrm{EB}} = y + 3$이고 닮음비가 $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{CD}} = 3 : 2$이므로\n$$\\dfrac{x + 5}{y} = \\dfrac{y + 3}{x} = \\dfrac{3}{2}$$\n$2(x + 5) = 3y$, $2(y + 3) = 3x$를 연립하면 $x = \\overline{\\mathrm{ED}} = \\dfrac{38}{5}$, $y = \\overline{\\mathrm{EC}} = \\dfrac{42}{5}$이다.\n[조건 3] $\\triangle\\mathrm{ECD}$에서 사인법칙을 적용하면\n$$\\dfrac{\\overline{\\mathrm{CD}}}{\\sin\\theta} = \\dfrac{\\overline{\\mathrm{ED}}}{\\sin\\frac{\\pi}{3}} \\implies \\sin\\theta = \\dfrac{2 \\cdot \\frac{\\sqrt{3}}{2}}{\\frac{19}{5}} = \\dfrac{5\\sqrt{3}}{19}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "원에 내접하는 사각형 ABCD와 두 변 연장선의 교점 E, 각 θ의 배치를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙, 내접사각형 닮음, 사인법칙을 3단계로 적용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\triangle\\mathrm{EAB} \\sim \\triangle\\mathrm{ECD}$의 닮음비 $3:2$로 $\\overline{\\mathrm{ED}}$를 구해 사인법칙에 대입하는 단계",
    "level": "상",
    "primaryMethod": "내접사각형 대각·외각 성질로 $\\overline{\\mathrm{CD}}=2$, 닮음으로 $\\overline{\\mathrm{ED}}=\\frac{38}{5}$를 구한 뒤 사인법칙을 적용한다.",
    "decisiveStep": "$\\triangle\\mathrm{EAB} \\sim \\triangle\\mathrm{ECD}$의 닮음비 $3:2$로 $\\overline{\\mathrm{ED}}$를 구해 사인법칙에 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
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
        "값"
      ],
      "method": [
        "코사인법칙",
        "사인법칙"
      ],
      "condition": []
    },
    "hold": ""
  }
];
