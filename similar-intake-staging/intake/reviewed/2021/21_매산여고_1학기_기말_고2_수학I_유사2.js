window.examTitle = "21_매산여고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "21_매산여고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "21_매산여고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/21_매산여고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 23,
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
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "첫째항이 $-35$, 공차가 $6$인 등차수열에서 처음으로 양수가 되는 항은 제 몇 항인가?",
    "choices": [
      "제$6$항",
      "제$7$항",
      "제$8$항",
      "제$9$항",
      "제$10$항"
    ],
    "answer": "②",
    "solution": "일반항은 $a_n = -35 + 6(n - 1) = 6n - 41$이다.\n$a_n > 0$에서 $6n - 41 > 0 \\implies n > \\dfrac{41}{6} = 6.83\\cdots$이므로 처음으로 양수가 되는 항은 제$7$항이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 부호 변화 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 $6n-41 > 0$을 만족하는 최소 자연수 $n$을 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$6n > 41$에서 $n = 7$을 구하는 단계",
    "level": "하",
    "primaryMethod": "등차수열의 일반항을 구해 $a_n > 0$인 최소 자연수 $n$을 찾는다.",
    "decisiveStep": "$6n > 41$에서 $n = 7$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "항의 부호"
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
      "condition": [
        "부호"
      ]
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
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "$\\displaystyle\\sum_{n=1}^{10} a_n = 15$, $\\displaystyle\\sum_{n=1}^{10} {a_n}^2 = 95$일 때, $\\displaystyle\\sum_{n=1}^{10} (a_n + 3)(a_n - 2)$의 값은?",
    "choices": [
      "$30$",
      "$35$",
      "$40$",
      "$45$",
      "$50$"
    ],
    "answer": "⑤",
    "solution": "$(a_n + 3)(a_n - 2) = {a_n}^2 + a_n - 6$이므로\n$$\\sum_{n=1}^{10} (a_n + 3)(a_n - 2) = \\sum_{n=1}^{10} {a_n}^2 + \\sum_{n=1}^{10} a_n - \\sum_{n=1}^{10} 6 = 95 + 15 - 60 = 50$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 선형성 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식을 전개한 뒤 시그마의 성질로 분리 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sum_{n=1}^{10} 6 = 60$을 빠뜨리지 않고 $50$을 구하는 단계",
    "level": "하",
    "primaryMethod": "피합식을 전개하고 상수항 $-6$에 $10$을 곱해 계산한다.",
    "decisiveStep": "$\\sum_{n=1}^{10} 6 = 60$을 빠뜨리지 않고 $50$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "시그마의 뜻과 성질",
      "l4": "전개와 합"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 3.6,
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
    "content": "$\\displaystyle\\sum_{k=1}^{n} a_k = 4^{n+1} - 4$일 때, $\\displaystyle\\sum_{k=1}^{4} a_k$의 값은?",
    "choices": [
      "$1020$",
      "$1024$",
      "$1028$",
      "$252$",
      "$256$"
    ],
    "answer": "①",
    "solution": "주어진 식에 $n = 4$를 바로 대입하면\n$$\\sum_{k=1}^{4} a_k = 4^{4+1} - 4 = 4^5 - 4 = 1024 - 4 = 1020$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 식에 $n=4$를 대입하는 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n=4$를 직접 대입해 $4^5 - 4$를 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4^5 - 4 = 1020$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "구하는 식이 $n=4$일 때의 합 그 자체임을 파악해 대입한다.",
    "decisiveStep": "$4^5 - 4 = 1020$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합",
      "l4": "합의 값 구하기"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": 4,
    "displayNo": 4,
    "sourceOrdinal": 4,
    "points": 3.6,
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
    "content": "$\\displaystyle\\sum_{k=1}^{9} (k^2 + k + 4)$의 값은?",
    "choices": [
      "$330$",
      "$348$",
      "$356$",
      "$366$",
      "$375$"
    ],
    "answer": "④",
    "solution": "$$\\sum_{k=1}^{9} (k^2 + k + 4) = \\dfrac{9 \\times 10 \\times 19}{6} + \\dfrac{9 \\times 10}{2} + 4 \\times 9 = 285 + 45 + 36 = 366$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수의 거듭제곱의 합 공식 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sum k^2, \\sum k, \\sum 4$를 각각 계산해 더한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$285 + 45 + 36 = 366$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "자연수 거듭제곱의 합 공식에 $n = 9$를 대입한다.",
    "decisiveStep": "$285 + 45 + 36 = 366$을 계산하는 단계",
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
    "points": 3.7,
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
    "content": "다음 그림과 같이 $A = 60^\\circ$, $B = 45^\\circ$, $\\overline{\\mathrm{BC}} = 2\\sqrt{6}$인 삼각형 $\\mathrm{ABC}$에서 변 $\\mathrm{AC}$의 길이는?\n<svg viewBox=\"0 0 250 170\" width=\"230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"85,35 40,135 205,135\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><text x=\"81\" y=\"26\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"27\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"210\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"81\" y=\"57\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#dc2626\">60°</text><text x=\"58\" y=\"128\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#2563eb\">45°</text><text x=\"115\" y=\"152\" font-size=\"11\" font-family=\"sans-serif\">2√6</text></svg>",
    "choices": [
      "$2$",
      "$2\\sqrt{2}$",
      "$4$",
      "$4\\sqrt{2}$",
      "$6$"
    ],
    "answer": "③",
    "solution": "사인법칙에 의하여 $\\dfrac{\\overline{\\mathrm{AC}}}{\\sin 45^\\circ} = \\dfrac{2\\sqrt{6}}{\\sin 60^\\circ}$이므로\n$$\\overline{\\mathrm{AC}} = \\dfrac{2\\sqrt{6} \\cdot \\frac{\\sqrt{2}}{2}}{\\frac{\\sqrt{3}}{2}} = 2\\sqrt{6} \\cdot \\dfrac{\\sqrt{2}}{\\sqrt{3}} = 4$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "두 각 60°, 45°와 한 변 2√6이 주어진 삼각형 ABC를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 $\\frac{b}{\\sin B} = \\frac{a}{\\sin A}$에 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{\\mathrm{AC}} = 2\\sqrt{6} \\cdot \\frac{\\sin 45^\\circ}{\\sin 60^\\circ} = 4$를 계산하는 단계",
    "level": "하",
    "primaryMethod": "두 각과 한 대변의 길이가 주어졌을 때 사인법칙을 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{AC}} = 2\\sqrt{6} \\cdot \\frac{\\sin 45^\\circ}{\\sin 60^\\circ} = 4$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "변의 길이 구하기"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 3.7,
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
    "content": "삼각형 $\\mathrm{ABC}$의 세 변의 길이가 $a = 3, b = 4, c = 6$일 때, $\\cos A = \\dfrac{p}{q}$라 하자. $p + q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$91$",
      "$89$",
      "$87$",
      "$85$",
      "$83$"
    ],
    "answer": "①",
    "solution": "코사인법칙에 의하여\n$$\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc} = \\dfrac{4^2 + 6^2 - 3^2}{2 \\cdot 4 \\cdot 6} = \\dfrac{16 + 36 - 9}{48} = \\dfrac{43}{48}$$\n$43$과 $48$은 서로소이므로 $p = 43$, $q = 48$이고 $p + q = 91$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 변이 주어진 코사인법칙 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙으로 $\\cos A = \\frac{43}{48}$을 구해 기약분수 합을 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{43}{48}$이 기약분수임을 확인해 $43 + 48 = 91$을 구하는 단계",
    "level": "하",
    "primaryMethod": "코사인법칙 변형 공식 $\\cos A = \\frac{b^2+c^2-a^2}{2bc}$를 적용한다.",
    "decisiveStep": "$\\frac{43}{48}$이 기약분수임을 확인해 $43 + 48 = 91$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "각의 코사인"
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
      "condition": [
        "서로소"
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
    "points": 3.8,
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
    "content": "지름의 길이가 $4$인 원에 내접하는 삼각형 $\\mathrm{ABC}$가 있다. $\\sin A + \\sin B + \\sin C = \\dfrac{5}{2}$일 때, 삼각형 $\\mathrm{ABC}$의 둘레의 길이는?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "④",
    "solution": "외접원의 지름이 $2R = 4$이므로 사인법칙에 의해 $a = 4\\sin A$, $b = 4\\sin B$, $c = 4\\sin C$이다.\n따라서 삼각형 $\\mathrm{ABC}$의 둘레의 길이는\n$$a + b + c = 4(\\sin A + \\sin B + \\sin C) = 4 \\times \\dfrac{5}{2} = 10$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙과 삼각형 둘레의 길이 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 $a=2R\\sin A$를 세 변에 적용해 합산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2R = 4$를 곱해 $4 \\times \\frac{11}{4} = 11$을 구하는 단계",
    "level": "하",
    "primaryMethod": "사인법칙으로 $\\sin A + \\sin B + \\sin C = \\frac{a+b+c}{2R}$임을 이용한다.",
    "decisiveStep": "$2R = 4$를 곱해 $4 \\times \\frac{11}{4} = 11$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "외접원과 둘레"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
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
    "content": "각 항이 양수인 등비수열 $2, x_1, x_2, x_3, x_4, x_5, 128$에 대하여 $10\\log_2 x_4$의 값은?",
    "choices": [
      "$40$",
      "$50$",
      "$60$",
      "$70$",
      "$80$"
    ],
    "answer": "②",
    "solution": "등비수열의 공비를 $r$ ($r > 0$)이라 하면 $2r^6 = 128 \\implies r^6 = 64 = 2^6$이므로 $r = 2$이다.\n$x_4 = 2 \\cdot 2^4 = 2^5 = 32$이므로 $10\\log_2 x_4 = 10\\log_2 2^5 = 50$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열과 로그 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공비 $r=2$를 구해 $x_4 = 2^5$을 로그에 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x_4 = 2 \\cdot r^4 = 2^5$임을 정확히 계산해 $50$을 구하는 단계",
    "level": "중하",
    "primaryMethod": "$2r^6 = 128$에서 공비 $r=2$를 구하고 $x_4$의 항 번호에 주의해 대입한다.",
    "decisiveStep": "$x_4 = 2 \\cdot r^4 = 2^5$임을 정확히 계산해 $50$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "로그와의 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02-LOGARITHM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "등비수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등비수열",
        "로그"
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
    "points": 4.1,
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
    "content": "등차수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. 모든 자연수 $n$에 대하여 $S_{2n} - S_{2n-1} = 8n - 1$일 때, $a_8$의 값은?",
    "choices": [
      "$25$",
      "$27$",
      "$29$",
      "$31$",
      "$33$"
    ],
    "answer": "④",
    "solution": "$S_{2n} - S_{2n-1} = a_{2n}$이므로 $a_{2n} = 8n - 1$이다.\n$n = 4$를 대입하면 $a_8 = 8(4) - 1 = 31$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$S_{2n}-S_{2n-1}=a_{2n}$ 성질 이용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_{2n}-S_{2n-1}=a_{2n}$에 $n=4$를 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_{2n} = 8n - 1$에 $n = 4$를 대입해 $a_8 = 31$을 구하는 단계",
    "level": "중하",
    "primaryMethod": "$S_{2n} - S_{2n-1} = a_{2n}$임을 파악해 $n = 4$를 바로 대입한다.",
    "decisiveStep": "$a_{2n} = 8n - 1$에 $n = 4$를 대입해 $a_8 = 31$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "짝수항 구하기"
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
        "수열의합"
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
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "각 항이 실수인 등비수열 $\\{a_n\\}$에서 $a_1 + a_2 = 12$, $a_6 + a_7 = 384$일 때, $a_9$의 값은?",
    "choices": [
      "$512$",
      "$768$",
      "$1024$",
      "$1536$",
      "$2048$"
    ],
    "answer": "③",
    "solution": "공비를 $r$이라 하면 $a_6 + a_7 = r^5(a_1 + a_2)$이므로 $12r^5 = 384 \\implies r^5 = 32$이다.\n$r$이 실수이므로 $r = 2$이고, $a_1(1 + 2) = 12 \\implies a_1 = 4$이다.\n따라서 $a_9 = 4 \\cdot 2^8 = 1024$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 연립 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 식의 비로 $r^5 = 32$를 구해 $a_1=4, r=2$를 찾는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$r = 2, a_1 = 4$를 구해 $a_9 = 1024$를 계산하는 단계",
    "level": "중하",
    "primaryMethod": "$a_6 + a_7 = r^5(a_1 + a_2)$를 이용해 공비 $r=2$를 구한다.",
    "decisiveStep": "$r = 2, a_1 = 4$를 구해 $a_9 = 1024$를 계산하는 단계",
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
      "condition": [
        "실수"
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
    "content": "수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여 $2a_{n+1} = a_n + a_{n+2}$를 만족시킨다. $a_2 = -1$, $a_3 = 3$일 때, 수열 $\\{a_n\\}$의 첫째항부터 제$20$항까지의 합은?",
    "choices": [
      "$660$",
      "$670$",
      "$680$",
      "$690$",
      "$700$"
    ],
    "answer": "①",
    "solution": "조건 $2a_{n+1} = a_n + a_{n+2}$에서 수열 $\\{a_n\\}$은 등차수열이다.\n공차는 $d = a_3 - a_2 = 3 - (-1) = 4$이고, 첫째항은 $a_1 = -1 - 4 = -5$이다.\n따라서 첫째항부터 제$20$항까지의 합은\n$$S_{20} = \\dfrac{20\\{2(-5) + 19 \\cdot 4\\}}{2} = 10(-10 + 76) = 660$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항 관계식과 합 공식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$2a_{n+1}=a_n+a_{n+2}$로 등차수열임을 파악해 $S_{20}$을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$S_{20} = 10(-10 + 76) = 660$을 계산하는 단계",
    "level": "중하",
    "primaryMethod": "등차수열 점화식에서 $a_1=-5, d=4$를 구해 합 공식에 대입한다.",
    "decisiveStep": "$S_{20} = 10(-10 + 76) = 660$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "등차중항 점화식"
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
        "등차수열",
        "등차중항"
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
    "points": 4.0,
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
    "content": "첫째항부터 제$5$항까지의 합이 $6$, 첫째항부터 제$10$항까지의 합이 $30$인 등비수열의 첫째항부터 제$15$항까지의 합은?",
    "choices": [
      "$114$",
      "$118$",
      "$120$",
      "$122$",
      "$126$"
    ],
    "answer": "⑤",
    "solution": "$5$항씩 묶은 합을 $A_1 = S_5 = 6$, $A_2 = S_{10} - S_5 = 30 - 6 = 24$, $A_3 = S_{15} - S_{10}$이라 하자.\n$A_1, A_2, A_3$은 공비가 $r^5 = \\dfrac{24}{6} = 4$인 등비수열이므로 $A_3 = 24 \\times 4 = 96$이다.\n따라서 $S_{15} = 6 + 24 + 96 = 126$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 부분합의 등비성 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$5$항씩 묶은 합이 등비수열임을 이용해 $S_{15}$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A_3 = 24 \\times 4 = 96$을 더해 $S_{15} = 126$을 구하는 단계",
    "level": "중하",
    "primaryMethod": "$S_5 = 6$, $S_{10} - S_5 = 24$에서 공비 $r^5 = 4$를 구한다.",
    "decisiveStep": "$A_3 = 24 \\times 4 = 96$을 더해 $S_{15} = 126$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "부분합의 성질"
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 4.1,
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
    "content": "다음 그림의 삼각형 $\\mathrm{ABC}$에서 선분 $\\mathrm{BC}$ 위에 점 $\\mathrm{D}$가 있다. $\\overline{\\mathrm{AB}} = 7$, $\\overline{\\mathrm{BD}} = 2$, $\\overline{\\mathrm{AC}} = 6$, $\\overline{\\mathrm{CD}} = 4$, $\\overline{\\mathrm{AD}} = x$일 때, $x^2$의 값은?\n<svg viewBox=\"0 0 260 170\" width=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"105,30 40,135 220,135\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"105\" y1=\"30\" x2=\"100\" y2=\"135\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"102\" y=\"22\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"26\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"225\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"96\" y=\"150\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"58\" y=\"80\" font-size=\"11\" font-family=\"sans-serif\">7</text><text x=\"172\" y=\"80\" font-size=\"11\" font-family=\"sans-serif\">6</text><text x=\"68\" y=\"149\" font-size=\"11\" font-family=\"sans-serif\">2</text><text x=\"155\" y=\"149\" font-size=\"11\" font-family=\"sans-serif\">4</text><text x=\"107\" y=\"95\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">x</text></svg>",
    "choices": [
      "$36$",
      "$\\dfrac{110}{3}$",
      "$\\dfrac{112}{3}$",
      "$38$",
      "$\\dfrac{116}{3}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BD}} + \\overline{\\mathrm{CD}} = 2 + 4 = 6$이다.\n삼각형 $\\mathrm{ABC}$에서 코사인법칙에 의해 $\\cos B = \\dfrac{7^2 + 6^2 - 6^2}{2 \\cdot 7 \\cdot 6} = \\dfrac{49}{84} = \\dfrac{7}{12}$이다.\n이제 삼각형 $\\mathrm{ABD}$에 코사인법칙을 적용하면\n$$x^2 = 7^2 + 2^2 - 2 \\cdot 7 \\cdot 2 \\cdot \\dfrac{7}{12} = 49 + 4 - \\dfrac{49}{3} = 53 - \\dfrac{49}{3} = \\dfrac{110}{3}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC와 변 BC 위의 내분점 D 및 선분 AD=x를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\triangle\\mathrm{ABC}$에서 $\\cos B$를 구한 뒤 $\\triangle\\mathrm{ABD}$에 코사인법칙을 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\cos B = \\frac{7}{12}$를 $\\triangle\\mathrm{ABD}$에 대입해 $x^2 = \\frac{110}{3}$을 구하는 단계",
    "level": "중",
    "primaryMethod": "$\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ABD}$가 각 $B$를 공유함을 이용해 코사인법칙을 2회 적용한다.",
    "decisiveStep": "$\\cos B = \\frac{7}{12}$를 $\\triangle\\mathrm{ABD}$에 대입해 $x^2 = \\frac{110}{3}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "공통각과 내분 선분"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 4.1,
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
    "content": "다음은 $2$ 이상의 자연수 $n$에 대하여 $n^3 + 2n$이 $3$의 배수임을 수학적 귀납법으로 증명한 것이다.\n(i) $n = 2$일 때, $2^3 + 2 \\cdot 2 = 12$이므로 $3$의 배수이다.\n(ii) $n = k$ ($k \\ge 2$)일 때 $k^3 + 2k$가 $3$의 배수라고 가정하면 $k^3 + 2k = 3m$ ($m$은 자연수)로 놓을 수 있다.\n$n = k + 1$일 때,\n$$(k + 1)^3 + 2(k + 1) = (k^3 + 2k) + 3(\\boxed{\\text{ (가) }}) = 3(m + \\boxed{\\text{ (가) }})$$\n이므로 $(k+1)^3 + 2(k+1)$도 $3$의 배수이다.\n위의 (가)에 알맞은 식을 $f(k)$라 할 때, $f(5)$의 값은?",
    "choices": [
      "$21$",
      "$25$",
      "$29$",
      "$31$",
      "$35$"
    ],
    "answer": "④",
    "solution": "$(k+1)^3 + 2(k+1) = (k^3 + 3k^2 + 3k + 1) + (2k + 2) = (k^3 + 2k) + 3(k^2 + k + 1)$이다.\n따라서 $f(k) = k^2 + k + 1$이므로 $f(5) = 25 + 5 + 1 = 31$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 귀납법 배수 증명 빈칸 추론 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$(k+1)^3 + 2(k+1)$을 전개해 $k^3+2k$를 분리한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(k) = k^2 + k + 1$을 찾아 $f(5) = 31$을 계산하는 단계",
    "level": "중하",
    "primaryMethod": "귀납 가정 $k^3+2k$를 분리한 나머지 항을 $3$으로 묶어 $f(k)$를 구한다.",
    "decisiveStep": "$f(k) = k^2 + k + 1$을 찾아 $f(5) = 31$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "배수의 증명"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 4.2,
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
    "content": "반지름의 길이가 $8$인 원에 내접하고 넓이가 $16\\sqrt{3}$인 삼각형 $\\mathrm{ABC}$에서 세 변의 길이의 곱 $abc$의 값은?",
    "choices": [
      "$384\\sqrt{3}$",
      "$448\\sqrt{3}$",
      "$512\\sqrt{3}$",
      "$576\\sqrt{3}$",
      "$640\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "외접원의 반지름이 $R$인 삼각형의 넓이 공식 $S = \\dfrac{abc}{4R}$에 $R = 8$, $S = 16\\sqrt{3}$을 대입하면\n$$abc = 4RS = 4 \\times 8 \\times 16\\sqrt{3} = 512\\sqrt{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외접원 반지름과 삼각형 넓이 공식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 $S = \\frac{abc}{4R}$에 직접 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$abc = 4 \\times 8 \\times 16\\sqrt{3} = 512\\sqrt{3}$을 계산하는 단계",
    "level": "중하",
    "primaryMethod": "사인법칙에서 유도되는 넓이 공식 $S = \\frac{abc}{4R}$을 적용한다.",
    "decisiveStep": "$abc = 4 \\times 8 \\times 16\\sqrt{3} = 512\\sqrt{3}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "외접원과 세 변의 곱"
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
        "값"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "세 수 $4, p, 18$이 이 순서대로 등차수열을 이루고, 등차수열 $\\{a_n\\}$에 대하여 $a_4 = p$, $a_{20} = 59$일 때, 첫째항부터 제$23$항까지의 합 $S_{23}$의 값은?",
    "choices": [
      "$805$",
      "$815$",
      "$825$",
      "$835$",
      "$845$"
    ],
    "answer": "①",
    "solution": "세 수 $4, p, 18$이 등차수열을 이루므로 $p = \\dfrac{4 + 18}{2} = 11$이다.\n등차수열 $\\{a_n\\}$의 공차를 $d$라 하면 $a_{20} - a_4 = 16d = 59 - 11 = 48 \\implies d = 3$이다.\n$a_{12} = a_4 + 8d = 11 + 24 = 35$이므로 등차수열의 대칭성에 의해\n$$S_{23} = 23 \\cdot a_{12} = 23 \\times 35 = 805$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항과 등차수열의 합 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$p=11$을 구한 뒤 $a_{12} = 35$를 이용해 $S_{23} = 23a_{12}$로 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$S_{23} = 23 \\cdot a_{12} = 23 \\times 35 = 805$를 계산하는 단계",
    "level": "중",
    "primaryMethod": "등차중항으로 $a_4 = 11$을 구하고 중앙항 $a_{12}$를 이용해 $S_{23}$을 구한다.",
    "decisiveStep": "$S_{23} = 23 \\cdot a_{12} = 23 \\times 35 = 805$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "중앙항과 합"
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
        "등차수열",
        "등차중항"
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
    "points": 4.4,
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
    "content": "첫째항이 $1$인 수열 $\\{a_n\\}$이 다음 조건을 만족시킨다.\n(가) $\\displaystyle\\sum_{k=1}^{25} a_k = 321$\n(나) 모든 자연수 $n$에 대하여 $|a_{n+1}| + |a_n| = 2n + 1$이다.\n이때 $a_2 + a_9$의 값은?",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "조건 (나)와 $|a_1| = 1$에서 수학적 귀납법에 의해\n$|a_2| = 3 - 1 = 2$, $|a_3| = 5 - 2 = 3$, $\\dots$, 즉 모든 자연수 $n$에 대하여 $|a_n| = n$이다.\n따라서 $\\displaystyle\\sum_{k=1}^{25} |a_k| = \\sum_{k=1}^{25} k = \\dfrac{25 \\times 26}{2} = 325$이다.\n조건 (가)와 비교하면 $\\displaystyle\\sum_{k=1}^{25} (|a_k| - a_k) = 325 - 321 = 4$이고,\n$a_k < 0$인 항들에 대해서만 $|a_k| - a_k = 2|a_k|$가 되므로 $\\displaystyle\\sum_{a_k < 0} |a_k| = 2$이다.\n$a_1 = 1 > 0$이므로 $a_2 = -2$만이 음수이고, 나머지 항은 모두 $a_k = k$이다.\n따라서 $a_2 + a_9 = -2 + 9 = 7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 점화식과 부호 판별 수열 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$|a_n|=n$을 구한 뒤 $\\sum(|a_k|-a_k)=4$로 유일한 음수 항을 확정한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2\\sum_{a_k < 0} |a_k| = 325 - 321 = 4$에서 $a_2 = -2$를 유일하게 결정하는 단계",
    "level": "상",
    "primaryMethod": "$|a_n| = n$임을 도출한 뒤 전체 절댓값 합 $325$와의 차 $4$로부터 음수 항이 $a_2=-2$뿐임을 추론한다.",
    "decisiveStep": "$2\\sum_{a_k < 0} |a_k| = 325 - 321 = 4$에서 $a_2 = -2$를 유일하게 결정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "절댓값 조건과 부호 추론"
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
        "수열",
        "수열의합"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "수열의합",
        "규칙"
      ],
      "condition": [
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "$\\cos 2\\theta = \\dfrac{1}{2}$인 실수 $\\theta$ ($0 < \\theta < \\dfrac{\\pi}{4}$)에 대하여 그림과 같이 $\\overline{\\mathrm{AD}} = 4$, $\\angle\\mathrm{ABC} = \\theta$, $\\angle\\mathrm{CAB} = 3\\theta$인 삼각형 $\\mathrm{ABC}$가 있다. 선분 $\\mathrm{BC}$ 위에 점 $\\mathrm{D}$를 $\\angle\\mathrm{DAC} = \\theta$가 되도록 잡고, 선분 $\\mathrm{AC}$ 위에 점 $\\mathrm{E}$를 $\\angle\\mathrm{EDC} = \\theta$가 되도록 잡는다. 삼각형 $\\mathrm{ADE}$의 넓이를 $S$라 할 때, $10S$의 값은?\n<svg viewBox=\"0 0 280 175\" width=\"260\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"115,35 35,140 245,140\" fill=\"rgba(59,130,246,0.04)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"115\" y1=\"35\" x2=\"175\" y2=\"140\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><line x1=\"175\" y1=\"140\" x2=\"205\" y2=\"109\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"112\" y=\"26\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"22\" y=\"147\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"250\" y=\"147\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"171\" y=\"154\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"210\" y=\"106\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">E</text><text x=\"132\" y=\"95\" font-size=\"11\" font-family=\"sans-serif\">4</text></svg>",
    "choices": [
      "$10\\sqrt{2}$",
      "$10\\sqrt{3}$",
      "$15\\sqrt{2}$",
      "$15\\sqrt{3}$",
      "$20\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$0 < 2\\theta < \\dfrac{\\pi}{2}$에서 $\\cos 2\\theta = \\dfrac{1}{2}$이므로 $2\\theta = \\dfrac{\\pi}{3}$, 즉 $\\theta = \\dfrac{\\pi}{6}$ ($30^\\circ$)이다.\n따라서 $\\angle\\mathrm{ABC} = 30^\\circ$, $\\angle\\mathrm{CAB} = 90^\\circ$, $\\angle\\mathrm{ACB} = 60^\\circ$이다.\n$\\angle\\mathrm{DAC} = 30^\\circ$이므로 $\\angle\\mathrm{BAD} = 90^\\circ - 30^\\circ = 60^\\circ$이고, $\\triangle\\mathrm{ABD}$에서 $\\angle\\mathrm{ADB} = 90^\\circ$, 즉 $\\angle\\mathrm{ADC} = 90^\\circ$이다.\n$\\angle\\mathrm{EDC} = 30^\\circ$이므로 $\\angle\\mathrm{ADE} = 90^\\circ - 30^\\circ = 60^\\circ$이고, $\\triangle\\mathrm{ADE}$에서 $\\angle\\mathrm{AED} = 90^\\circ$이다.\n$\\overline{\\mathrm{AD}} = 4$이므로 $\\overline{\\mathrm{DE}} = 4\\cos 60^\\circ = 2$, $\\overline{\\mathrm{AE}} = 4\\sin 60^\\circ = 2\\sqrt{3}$이다.\n따라서 $S = \\dfrac{1}{2} \\cdot 2 \\cdot 2\\sqrt{3} = 2\\sqrt{3}$이고 $10S = 20\\sqrt{3}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC 내부의 점 D, E와 각 θ의 관계를 시각적으로 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\theta=30^\\circ$를 구해 $\\triangle\\mathrm{ADE}$가 직각삼각형임을 찾아 넓이를 계산한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\angle\\mathrm{AED} = 90^\\circ$인 특수각 직각삼각형을 찾아 $S = 2\\sqrt{3}$을 구하는 단계",
    "level": "중상",
    "primaryMethod": "$\\cos 2\\theta = \\frac{1}{2}$에서 $\\theta = 30^\\circ$를 구하고 각 추적으로 직각삼각형 $\\mathrm{ADE}$를 찾는다.",
    "decisiveStep": "$\\angle\\mathrm{AED} = 90^\\circ$인 특수각 직각삼각형을 찾아 $S = 2\\sqrt{3}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "각 추적과 직각삼각형"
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
        "삼각비",
        "삼각형넓이공식"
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
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "[주관식 1] 다음 그림과 같이 한 변의 길이가 $2\\sqrt{3}$인 정육각형 $\\mathrm{ABCDEF}$에서 변 $\\mathrm{BC}$의 중점을 $\\mathrm{M}$이라 하자. $\\angle\\mathrm{DME} = \\theta$라 할 때, $\\cos\\theta$의 값을 구하시오. [4.0점]\n<svg viewBox=\"0 0 240 200\" width=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"75,35 165,35 210,100 165,165 75,165 30,100\" fill=\"rgba(59,130,246,0.04)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><polygon points=\"187.5,132.5 75,165 30,100\" fill=\"rgba(220,38,38,0.07)\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><circle cx=\"187.5\" cy=\"132.5\" r=\"2.6\" fill=\"#dc2626\"/><text x=\"68\" y=\"28\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">F</text><text x=\"167\" y=\"28\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"214\" y=\"104\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"167\" y=\"179\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"67\" y=\"179\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"17\" y=\"104\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">E</text><text x=\"193\" y=\"141\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">M</text></svg>",
    "choices": [],
    "answer": "$\\dfrac{8\\sqrt{91}}{91}$",
    "solution": "정육각형의 한 내각은 $120^\\circ$이고 한 변의 길이가 $2\\sqrt{3}$이다.\n· $\\triangle\\mathrm{MCD}$에서 $\\overline{\\mathrm{MC}} = \\sqrt{3}$, $\\overline{\\mathrm{CD}} = 2\\sqrt{3}$, $\\angle\\mathrm{C} = 120^\\circ$이므로 코사인법칙에 의해\n  $\\overline{\\mathrm{DM}}^2 = (\\sqrt{3})^2 + (2\\sqrt{3})^2 - 2(\\sqrt{3})(2\\sqrt{3})\\cos 120^\\circ = 3 + 12 + 6 = 21$\n· 정육각형에서 $\\overline{\\mathrm{CE}} = 2 \\cdot (2\\sqrt{3})\\sin 60^\\circ = 6$이고 $\\angle\\mathrm{BCE} = 90^\\circ$이므로 직각삼각형 $\\mathrm{MCE}$에서\n  $\\overline{\\mathrm{EM}}^2 = (\\sqrt{3})^2 + 6^2 = 3 + 36 = 39$\n· $\\triangle\\mathrm{DME}$에서 $\\overline{\\mathrm{DE}} = 2\\sqrt{3}$이므로 코사인법칙에 의해\n$$\\cos\\theta = \\dfrac{21 + 39 - 12}{2\\sqrt{21}\\sqrt{39}} = \\dfrac{48}{2 \\cdot 3\\sqrt{91}} = \\dfrac{8\\sqrt{91}}{91}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "정육각형 ABCDEF와 변 BC의 중점 M, 삼각형 DME를 시각적으로 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\overline{\\mathrm{DM}}^2, \\overline{\\mathrm{EM}}^2$을 구한 뒤 $\\triangle\\mathrm{DME}$에 코사인법칙을 적용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{\\mathrm{DM}}^2 = 21$, $\\overline{\\mathrm{EM}}^2 = 39$를 구해 $\\cos\\theta$를 계산하는 단계",
    "level": "상",
    "primaryMethod": "정육각형의 내각과 대각선 성질로 $\\overline{\\mathrm{DM}}, \\overline{\\mathrm{EM}}$을 구한 뒤 코사인법칙을 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{DM}}^2 = 21$, $\\overline{\\mathrm{EM}}^2 = 39$를 구해 $\\cos\\theta$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "정육각형과 각의 코사인"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 4.0,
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
    "content": "[주관식 2] 첫째항이 $2$인 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $\\displaystyle\\sum_{k=1}^{6} \\dfrac{a_{k+1}}{S_k S_{k+1}} = \\dfrac{1}{6}$일 때, $\\dfrac{1}{S_7}$의 값을 구하시오. (단, $S_n \\neq 0$) [4.0점]",
    "choices": [],
    "answer": "$\\dfrac{1}{3}$",
    "solution": "$a_{k+1} = S_{k+1} - S_k$이므로\n$$\\dfrac{a_{k+1}}{S_k S_{k+1}} = \\dfrac{S_{k+1} - S_k}{S_k S_{k+1}} = \\dfrac{1}{S_k} - \\dfrac{1}{S_{k+1}}$$\n$k = 1$부터 $6$까지 합하면 소거되어 $\\dfrac{1}{S_1} - \\dfrac{1}{S_7} = \\dfrac{1}{6}$이다.\n$S_1 = a_1 = 2$이므로 $\\dfrac{1}{2} - \\dfrac{1}{S_7} = \\dfrac{1}{6} \\implies \\dfrac{1}{S_7} = \\dfrac{1}{2} - \\dfrac{1}{6} = \\dfrac{1}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합과 일반항의 관계 부분분수 소거 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_{k+1} = S_{k+1} - S_k$를 대입해 망원급수로 소거한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{S_1} - \\frac{1}{S_7} = \\frac{1}{6}$에 $S_1 = 2$를 대입하는 단계",
    "level": "중",
    "primaryMethod": "$a_{k+1} = S_{k+1} - S_k$를 분자에 대입해 $\\frac{1}{S_k} - \\frac{1}{S_{k+1}}$로 분해한다.",
    "decisiveStep": "$\\frac{1}{S_1} - \\frac{1}{S_7} = \\frac{1}{6}$에 $S_1 = 2$를 대입하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수 변형"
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
        "부분분수",
        "수열의합"
      ],
      "condition": []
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
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "[주관식 3] 다음 그림과 같이 $\\overline{\\mathrm{AB}} = 4$, $\\overline{\\mathrm{AC}} = 8$이고 $\\angle\\mathrm{BAC} = \\dfrac{2}{3}\\pi$인 삼각형 $\\mathrm{ABC}$가 있다. $\\angle\\mathrm{BAC}$의 이등분선이 변 $\\mathrm{BC}$와 만나는 점을 $\\mathrm{P}$라 할 때, 다음 물음에 답하시오. [7.0점]\n(1) 선분 $\\mathrm{AP}$의 길이를 구하시오. [3.0점]\n(2) 선분 $\\mathrm{PC}$의 길이를 구하시오. [2.0점]\n(3) 삼각형 $\\mathrm{APC}$의 외접원의 반지름의 길이를 구하시오. [2.0점]\n<svg viewBox=\"0 0 260 175\" width=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"95,35 45,135 225,135\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"95\" y1=\"35\" x2=\"105\" y2=\"135\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"92\" y=\"26\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"31\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"230\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"102\" y=\"150\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">P</text><text x=\"58\" y=\"82\" font-size=\"11\" font-family=\"sans-serif\">4</text><text x=\"165\" y=\"82\" font-size=\"11\" font-family=\"sans-serif\">8</text></svg>",
    "choices": [],
    "answer": "(1) $\\dfrac{8}{3}$; (2) $\\dfrac{8\\sqrt{7}}{3}$; (3) $\\dfrac{8\\sqrt{21}}{9}$",
    "solution": "(1) $\\overline{\\mathrm{AP}} = x$라 하면 $\\triangle\\mathrm{ABC} = \\triangle\\mathrm{ABP} + \\triangle\\mathrm{APC}$이므로\n$$\\dfrac{1}{2} \\cdot 4 \\cdot 8 \\sin 120^\\circ = \\dfrac{1}{2} \\cdot 4 \\cdot x \\sin 60^\\circ + \\dfrac{1}{2} \\cdot 8 \\cdot x \\sin 60^\\circ$$\n$32 = 12x \\implies \\overline{\\mathrm{AP}} = \\dfrac{8}{3}$이다.\n(2) $\\triangle\\mathrm{ABC}$에서 코사인법칙에 의해 $\\overline{\\mathrm{BC}}^2 = 4^2 + 8^2 - 2 \\cdot 4 \\cdot 8\\cos 120^\\circ = 16 + 64 + 32 = 112$이므로 $\\overline{\\mathrm{BC}} = 4\\sqrt{7}$이다.\n각의 이등분선 정리에 의해 $\\overline{\\mathrm{BP}} : \\overline{\\mathrm{PC}} = 4 : 8 = 1 : 2$이므로 $\\overline{\\mathrm{PC}} = \\dfrac{2}{3} \\cdot 4\\sqrt{7} = \\dfrac{8\\sqrt{7}}{3}$이다.\n(3) $\\triangle\\mathrm{APC}$에서 사인법칙에 의해 $2R = \\dfrac{\\overline{\\mathrm{PC}}}{\\sin 60^\\circ} = \\dfrac{\\frac{8\\sqrt{7}}{3}}{\\frac{\\sqrt{3}}{2}} = \\dfrac{16\\sqrt{21}}{9}$이므로 $R = \\dfrac{8\\sqrt{21}}{9}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC와 각 BAC의 이등분선 AP를 시각적으로 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 분할로 $\\overline{\\mathrm{AP}}$, 코사인법칙·내분비로 $\\overline{\\mathrm{PC}}$, 사인법칙으로 $R$을 구한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 등식 $32 = 12x$로 $\\overline{\\mathrm{AP}}$를 구하고 내분비 $1:2$로 $\\overline{\\mathrm{PC}}$를 구하는 단계",
    "level": "상",
    "primaryMethod": "넓이 등식으로 각이등분선 $\\overline{\\mathrm{AP}}$를 구한 뒤 코사인법칙과 사인법칙을 순차 적용한다.",
    "decisiveStep": "넓이 등식 $32 = 12x$로 $\\overline{\\mathrm{AP}}$를 구하고 내분비 $1:2$로 $\\overline{\\mathrm{PC}}$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "각의 이등분선"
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
        "삼각형넓이공식",
        "코사인법칙",
        "사인법칙"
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
    "content": "[주관식 4] 공차가 음수인 등차수열 $\\{a_n\\}$에 대하여 $|a_6| = |a_{12}|$, $|a_5| + |a_{10}| + |a_{16}| = 36$이다. 다음 물음에 답하시오. [7.0점]\n(1) 등차수열 $\\{a_n\\}$의 첫째항과 공차를 구하시오. [4.0점]\n(2) 등차수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, $S_n < -500$을 만족시키는 자연수 $n$의 최솟값을 구하시오. [3.0점]",
    "choices": [],
    "answer": "(1) $a_1 = 24$, $d = -3$; (2) $29$",
    "solution": "(1) 공차가 음수($d < 0$)이고 $|a_6| = |a_{12}|$이므로 $a_6 > 0$, $a_{12} < 0$이고 $a_6 + a_{12} = 0$, 즉 $a_9 = 0$이다.\n따라서 $a_1 + 8d = 0 \\implies a_1 = -8d$이고 $a_n = (n - 9)d$이다.\n$a_5 = -4d > 0$, $a_{10} = d < 0$, $a_{16} = 7d < 0$이므로\n$|a_5| + |a_{10}| + |a_{16}| = -4d - d - 7d = -12d = 36 \\implies d = -3$, $a_1 = 24$이다.\n(2) $S_n = \\dfrac{n\\{48 + (n - 1)(-3)\\}}{2} = \\dfrac{n(51 - 3n)}{2} < -500$에서 $3n^2 - 51n - 1000 > 0$이다.\n$n = 28$일 때 $S_{28} = 14(51 - 84) = -462 > -500$, $n = 29$일 때 $S_{29} = \\dfrac{29(51 - 87)}{2} = 29(-18) = -522 < -500$이다.\n따라서 구하는 자연수 $n$의 최솟값은 $29$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 조건이 포함된 등차수열 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_9=0$으로 일반항을 $(n-9)d$로 단순화한 뒤 부등식을 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$S_{28} = -462$, $S_{29} = -522$를 비교해 최솟값 $n = 29$를 구하는 단계",
    "level": "중상",
    "primaryMethod": "$|a_6|=|a_{12}|$에서 $a_9=0$임을 파악해 모든 항을 $d$ 하나로 표현한다.",
    "decisiveStep": "$S_{28} = -462$, $S_{29} = -522$를 비교해 최솟값 $n = 29$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "절댓값과 합의 부등식"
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
        "값",
        "최솟값"
      ],
      "method": [
        "등차수열"
      ],
      "condition": [
        "부호",
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "서술형",
      "수열"
    ],
    "content": "[주관식 5] 첫째항이 $4$인 수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여 $a_{n+1} = \\dfrac{(n + 1)a_n + 5}{n + 2}$를 만족시킨다. 다음 물음에 답하시오. [7.0점]\n(1) 수열 $\\{a_n\\}$의 일반항이 $a_n = \\dfrac{5n + 3}{n + 1}$임을 수학적 귀납법으로 증명하시오. [5.0점]\n(2) $\\displaystyle\\sum_{n=1}^{8} (n + 1)a_n$의 값을 구하시오. [2.0점]",
    "choices": [],
    "answer": "(1) 귀납법 증명, (2) $204$",
    "solution": "(1) (i) $n = 1$일 때, 좌변 $a_1 = 4$, 우변 $\\dfrac{5(1) + 3}{1 + 1} = 4$이므로 성립한다.\n(ii) $n = k$ ($k \\ge 1$)일 때 $a_k = \\dfrac{5k + 3}{k + 1}$이 성립한다고 가정하면,\n$a_{k+1} = \\dfrac{(k + 1)a_k + 5}{k + 2} = \\dfrac{(5k + 3) + 5}{k + 2} = \\dfrac{5k + 8}{k + 2} = \\dfrac{5(k + 1) + 3}{(k + 1) + 1}$이므로 $n = k + 1$일 때도 성립한다.\n따라서 모든 자연수 $n$에 대하여 $a_n = \\dfrac{5n + 3}{n + 1}$이다.\n(2) $(n + 1)a_n = 5n + 3$이므로\n$$\\sum_{n=1}^{8} (n + 1)a_n = \\sum_{n=1}^{8} (5n + 3) = 5 \\cdot \\dfrac{8 \\times 9}{2} + 3 \\times 8 = 180 + 24 = 204$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점화식 일반항의 수학적 귀납법 증명 및 시그마 합 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(1) 귀납 가정 대입으로 증명하고 (2) $(n+1)a_n = 5n+3$을 합산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(n+1)a_n = 5n+3$으로 변환해 $\\sum_{n=1}^8 (5n+3) = 204$를 구하는 단계",
    "level": "중",
    "primaryMethod": "점화식에 귀납 가정을 대입해 분모 $(k+1)$을 약분하고 일반항을 합산한다.",
    "decisiveStep": "$(n+1)a_n = 5n+3$으로 변환해 $\\sum_{n=1}^8 (5n+3) = 204$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "점화식 증명과 합"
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
        "수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "수학적귀납법",
        "거듭제곱합"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  }
];
