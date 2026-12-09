window.examTitle = "25_금당고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "25_금당고_1학기_기말_고2_수학I_유사3";
window.examMeta = {
  "stem": "25_금당고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/25_금당고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 21,
  "totalScore": 100,
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "generatedAt": "2026-12-02"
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
    "content": "여섯 개의 수 $3, 10, x, 24, y, 38$이 이 순서대로 등차수열을 이룰 때, $y - x$의 값은? [3.5점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "주어진 수열의 첫째항이 $3$, 둘째항이 $10$이므로 공차 $d$는\n$$d = 10 - 3 = 7$$\n따라서 $x = 10 + 7 = 17$, $y = 24 + 7 = 31$이므로\n$$y - x = 31 - 17 = 14$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 공차를 구해 두 미지수의 차를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공차 계산과 덧셈·뺄셈만으로 완결되는 순수 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속한 두 항의 차로 공차를 구하면 미지수 차가 즉시 풀린다.",
    "level": "하",
    "primaryMethod": "인접한 두 항 $3, 10$에서 공차 $d=7$을 구한 뒤 $x, y$를 계산해 차를 구한다.",
    "decisiveStep": "공차 $d=7$을 구해 $y-x=2d=14$를 얻는 단계",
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
        "차"
      ],
      "method": [
        "일반항"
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
    "points": 3.5,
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
    "content": "다음 등차수열의 제$15$항은? [3.5점]<br><div class=\"note-box\">$-2,\\ 4,\\ 10,\\ 16,\\ \\cdots$</div>",
    "choices": [
      "$64$",
      "$70$",
      "$76$",
      "$80$",
      "$82$"
    ],
    "answer": "⑤",
    "solution": "첫째항이 $a_1 = -2$, 공차가 $d = 4 - (-2) = 6$이므로 일반항은\n$$a_n = -2 + 6(n - 1) = 6n - 8$$\n따라서 제$15$항은 $a_{15} = 6(15) - 8 = 82$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나열된 등차수열의 제15항을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 공식 대입만으로 완결되는 순수 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수열에서 첫째항과 공차를 읽어 일반항 공식에 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "첫째항 $-2$와 공차 $6$을 일반항 공식 $a_n=a_1+(n-1)d$에 대입해 $a_{15}$를 구한다.",
    "decisiveStep": "$a_{15} = -2 + 14 \\times 6 = 82$를 계산하는 단계",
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
        "등차수열",
        "첫째항",
        "공차"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "일반항"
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
    "points": 3.5,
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
    "content": "첫째항이 $5$, 공비가 $2$인 등비수열의 첫째항부터 제$6$항까지의 합은? [3.5점]",
    "choices": [
      "$155$",
      "$255$",
      "$310$",
      "$315$",
      "$320$"
    ],
    "answer": "④",
    "solution": "등비수열의 합 공식에 $a_1 = 5$, $r = 2$, $n = 6$을 대입하면\n$$S_6 = \\frac{5(2^6 - 1)}{2 - 1} = 5(64 - 1) = 315$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "첫째항과 공비가 주어진 등비수열의 부분합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 합 공식 대입만으로 끝나는 순수 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등비수열 합 공식 1회 적용으로 바로 구해지는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "등비수열 합 공식 $S_n=\\frac{a_1(r^n-1)}{r-1}$에 $a_1=5, r=2, n=6$을 대입한다.",
    "decisiveStep": "$5(2^6-1)=315$를 계산하는 단계",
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
        "등비수열",
        "첫째항",
        "공비"
      ],
      "goal": [
        "수열의합"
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
    "content": "$\\triangle\\mathrm{ABC}$에서 $a = 10$, $A = \\dfrac{\\pi}{6}$, $B = \\dfrac{\\pi}{3}$일 때, $b$의 값과 외접원의 반지름의 길이 $R$의 값을 알맞게 짝지은 것은? [4점]",
    "choices": [
      "$b = 5\\sqrt{3},\\ R = 5$",
      "$b = 5\\sqrt{3},\\ R = 10$",
      "$b = 10\\sqrt{3},\\ R = 10$",
      "$b = 10\\sqrt{3},\\ R = 20$",
      "$b = 20,\\ R = 10$"
    ],
    "answer": "③",
    "solution": "사인법칙에 의하여\n$$2R = \\frac{a}{\\sin A} = \\frac{10}{\\sin\\frac{\\pi}{6}} = \\frac{10}{1/2} = 20 \\implies R = 10$$\n또한 $\\frac{b}{\\sin B} = 2R = 20$이므로\n$$b = 20\\sin\\frac{\\pi}{3} = 20 \\cdot \\frac{\\sqrt{3}}{2} = 10\\sqrt{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 두 각과 한 변으로 다른 변과 외접원 반지름을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 공식 적용만으로 $R$과 $b$를 계산하는 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인법칙을 2회 적용해 외접원 반지름과 대변의 길이를 차례로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "사인법칙 $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=2R$로 외접원 반지름 $R=10$과 변 $b=10\\sqrt{3}$을 구한다.",
    "decisiveStep": "$2R=20$에서 $R=10$과 $b=20\\sin\\frac{\\pi}{3}=10\\sqrt{3}$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "사인법칙"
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
        "길이",
        "각"
      ],
      "goal": [
        "길이",
        "반지름"
      ],
      "method": [
        "사인법칙"
      ],
      "condition": [
        "외접"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q04-solution.svg",
    "solutionImageCaption": "직각삼각형에서 AB는 외접원의 지름이며, 두 각 맞은편에 각각 BC와 AC가 놓인다."
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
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
    "content": "$\\triangle\\mathrm{ABC}$에서 $a = 14$, $b = 10$, $c = 16$일 때, $\\cos A$의 값은? [4점]",
    "choices": [
      "$-\\dfrac{\\sqrt{2}}{2}$",
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "코사인법칙에 의하여\n$$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{10^2 + 16^2 - 14^2}{2 \\times 10 \\times 16} = \\frac{100 + 256 - 196}{320} = \\frac{160}{320} = \\frac{1}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 변 길이가 주어진 삼각형에서 한 내각의 코사인값을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙 공식에 세 변을 대입해 약분하는 순수 계산 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인법칙 기본 공식에 세 변 길이를 대입해 각의 코사인을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "코사인법칙 $\\cos A=\\frac{b^2+c^2-a^2}{2bc}$에 세 변의 길이를 대입한다.",
    "decisiveStep": "$\\frac{160}{320}=\\frac{1}{2}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "세 변과 코사인값"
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
        "길이"
      ],
      "goal": [
        "코사인"
      ],
      "method": [
        "코사인법칙"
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
    "content": "그림과 같이 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 14$, $\\overline{\\mathrm{BC}} = 9$, $\\angle C = \\dfrac{\\pi}{6}$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는? [4점]",
    "choices": [
      "$28$",
      "$\\dfrac{63}{2}$",
      "$35$",
      "$\\dfrac{77}{2}$",
      "$42$"
    ],
    "answer": "②",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이 $S$는\n$$S = \\frac{1}{2} \\cdot \\overline{\\mathrm{AC}} \\cdot \\overline{\\mathrm{BC}} \\cdot \\sin C = \\frac{1}{2} \\times 14 \\times 9 \\times \\sin\\frac{\\pi}{6} = 63 \\times \\frac{1}{2} = \\frac{63}{2}$$",
    "questionPlan": {
      "status": "ADD",
      "kind": "TRIANGLE_SAS_AREA",
      "domain": "[-10, 16]",
      "elements": [
        "삼각형 ABC",
        "변 AC=14, BC=9",
        "각 ∠ACB=pi/6 표식"
      ],
      "reason": "원본에 그림이 포함된 문항으로 두 변의 길이와 끼인각 pi/6이 표시된 삼각형을 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 변과 끼인각을 넓이 공식에 1회 대입하는 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그림에 주어진 두 변과 끼인각을 넓이 공식에 바로 대입하면 된다.",
    "level": "하",
    "primaryMethod": "두 변 $\\overline{\\mathrm{AC}}=14, \\overline{\\mathrm{BC}}=9$와 끼인각 $\\frac{\\pi}{6}$를 넓이 공식에 대입한다.",
    "decisiveStep": "$63 \\times \\frac{1}{2} = \\frac{63}{2}$를 계산하는 단계",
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
        "길이",
        "각"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "삼각형넓이공식"
      ],
      "condition": [
        "끼인각"
      ]
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q06-problem.svg",
    "imageAlt": "삼각형 ABC에서 C에 맞닿은 두 변과 끼인각을 나타낸다."
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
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
    "content": "두 수열 $\\{a_n\\}$, $\\{b_n\\}$에 대하여 $\\displaystyle\\sum_{k=1}^{20}(4a_k - b_k + 2) = 52$, $\\displaystyle\\sum_{k=1}^{20}(a_k + 3b_k) = 42$일 때, $\\displaystyle\\sum_{k=1}^{20} b_k$의 값은? [4.4점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "$A = \\displaystyle\\sum_{k=1}^{20} a_k$, $B = \\displaystyle\\sum_{k=1}^{20} b_k$라 놓으면\n$$\\begin{aligned} 4A - B + 2 \\times 20 &= 52 \\implies 4A - B = 12 \\\\ A + 3B &= 42 \\end{aligned}$$\n두 번째 식의 양변에 $4$를 곱한 식에서 첫 번째 식을 빼면\n$$13B = 168 - 12 = 156 \\implies B = 12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마의 선형성과 연립일차방정식을 결합한 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상수항 $2\\times 20$ 분리 후 연립방정식 풀이만으로 끝나는 계산 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항의 합을 누락하지 않고 이원일차연립방정식을 풀어야 한다.",
    "level": "중",
    "primaryMethod": "상수항 $40$을 이항해 $4A-B=12, A+3B=42$를 연립해 $B$를 구한다.",
    "decisiveStep": "$\\sum_{k=1}^{20} 2 = 40$을 정확히 처리해 $13B=156$을 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호",
      "l4": "시그마 성질과 연립"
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
        "시그마"
      ],
      "goal": [
        "수열의합"
      ],
      "method": [
        "시그마",
        "연립일차방정식"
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
    "content": "다음 그림과 같이 높이가 $15$인 원기둥이 있다. 윗면인 원의 둘레에 세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$를 잡아 삼각형 $\\mathrm{ABC}$를 만들었더니 $c = 8$, $A = 65^\\circ$, $B = 55^\\circ$였다. 이 원기둥의 부피는? [4.4점]",
    "choices": [
      "$280\\pi$",
      "$300\\pi$",
      "$320\\pi$",
      "$340\\pi$",
      "$360\\pi$"
    ],
    "answer": "③",
    "solution": "삼각형 $\\mathrm{ABC}$에서 $C = 180^\\circ - (65^\\circ + 55^\\circ) = 60^\\circ$이다.\n윗면 원의 반지름의 길이를 $R$이라 하면 사인법칙에 의하여\n$$2R = \\frac{c}{\\sin C} = \\frac{8}{\\sin 60^\\circ} = \\frac{16}{\\sqrt{3}} \\implies R = \\frac{8}{\\sqrt{3}}$$\n따라서 원기둥의 부피 $V$는\n$$V = \\pi R^2 \\cdot h = \\pi \\left(\\frac{8}{\\sqrt{3}}\\right)^2 \\times 15 = \\pi \\cdot \\frac{64}{3} \\times 15 = 320\\pi$$",
    "questionPlan": {
      "status": "ADD",
      "kind": "CYLINDER_INSCRIBED_TRIANGLE_VOLUME",
      "domain": "[-8, 18]",
      "elements": [
        "높이 15인 원기둥",
        "윗면 원주 위 내접 삼각형 ABC",
        "변 AB=8, ∠A=65°, ∠B=55° 표식"
      ],
      "reason": "원본에 그림이 포함된 입체도형 문항으로 원기둥과 윗면 내접 삼각형 ABC를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내각 $C=60^\\circ$와 사인법칙으로 $R$을 구해 부피 공식에 대입하는 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 각에서 $C=60^\\circ$를 구한 뒤 사인법칙과 원기둥 부피 공식을 연결해야 한다.",
    "level": "중",
    "primaryMethod": "나머지 한 각 $C=60^\\circ$를 구해 사인법칙으로 밑면 반지름 $R=\\frac{8}{\\sqrt{3}}$을 구하고 원기둥 부피를 계산한다.",
    "decisiveStep": "$C=180^\\circ-(65^\\circ+55^\\circ)=60^\\circ$을 구해 $R^2=\\frac{64}{3}$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "원기둥과 사인법칙"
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
        "원기둥",
        "높이",
        "삼각형",
        "각"
      ],
      "goal": [
        "부피"
      ],
      "method": [
        "사인법칙"
      ],
      "condition": [
        "내접"
      ]
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q08-problem.svg",
    "imageAlt": "첫 그림은 높이 15인 원기둥이다. 두 번째 그림은 윗면의 원과 내접삼각형으로, AB=8, 각 A=65도, 각 B=55도를 표시하고 반지름과 각 C의 수치는 표시하지 않는다.",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q08-solution.svg",
    "solutionImageCaption": "구한 각 C와 윗면의 반지름을 표시해, 사인법칙에 필요한 현과 반지름을 구분한다."
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": 9,
    "displayNo": 9,
    "sourceOrdinal": 9,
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
    "content": "세 변의 길이가 $24, 32, 40$인 $\\triangle\\mathrm{ABC}$의 내접원의 반지름의 길이는? [4.4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$24^2 + 32^2 = 576 + 1024 = 1600 = 40^2$이므로 $\\triangle\\mathrm{ABC}$는 빗변이 $40$인 직각삼각형이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이 $S$는 $S = \\frac{1}{2} \\times 24 \\times 32 = 384$이다.\n내접원의 반지름의 길이를 $r$이라 하면\n$$S = \\frac{1}{2}r(24 + 32 + 40) = 48r = 384 \\implies r = 8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 변 길이가 주어진 삼각형의 내접원 반지름을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직각삼각형 판별 후 넓이 등식 $S=\\frac{1}{2}r(a+b+c)$ 풀이만으로 끝나는 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변의 비 $3:4:5$로 직각삼각형을 확인하고 넓이 공식으로 내접원 반지름을 구한다.",
    "level": "중",
    "primaryMethod": "$24^2+32^2=40^2$으로 직각삼각형 넓이 $384$를 구해 내접원 반지름 공식 $S=\\frac{1}{2}r(a+b+c)$에 대입한다.",
    "decisiveStep": "피타고라스 성립으로 넓이 $384$를 구해 $48r=384$를 푸는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "내접원의 반지름"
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
        "길이"
      ],
      "goal": [
        "반지름"
      ],
      "method": [
        "피타고라스정리",
        "삼각형넓이공식"
      ],
      "condition": [
        "내접"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q09-solution.svg",
    "solutionImageCaption": "직각삼각형의 내심에서 세 변에 이르는 수선은 모두 내접원의 반지름이다."
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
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
    "content": "다음 그림과 같이 한 변의 길이가 $12$인 정육각형 $\\mathrm{ABCDEF}$에서 변 $\\mathrm{EF}$의 중점을 $\\mathrm{M}$이라 하자. $\\angle\\mathrm{AMF} = \\theta$라 할 때, $21\\cos\\theta$의 값은? [4.4점]",
    "choices": [
      "$5\\sqrt{7}$",
      "$6\\sqrt{7}$",
      "$7\\sqrt{7}$",
      "$8\\sqrt{7}$",
      "$9\\sqrt{7}$"
    ],
    "answer": "②",
    "solution": "정육각형의 한 내각의 크기는 $120^\\circ$이고 $\\overline{\\mathrm{AF}} = 12$, $\\overline{\\mathrm{FM}} = 6$이다.\n$\\triangle\\mathrm{AFM}$에서 코사인법칙에 의하여\n$$\\overline{\\mathrm{AM}}^2 = 12^2 + 6^2 - 2 \\cdot 12 \\cdot 6 \\cos 120^\\circ = 144 + 36 + 72 = 252 \\implies \\overline{\\mathrm{AM}} = 6\\sqrt{7}$$\n다시 $\\triangle\\mathrm{AFM}$에서 코사인법칙에 의하여\n$$\\cos\\theta = \\frac{\\overline{\\mathrm{FM}}^2 + \\overline{\\mathrm{AM}}^2 - \\overline{\\mathrm{AF}}^2}{2\\overline{\\mathrm{FM}} \\cdot \\overline{\\mathrm{AM}}} = \\frac{36 + 252 - 144}{2 \\cdot 6 \\cdot 6\\sqrt{7}} = \\frac{144}{72\\sqrt{7}} = \\frac{2}{\\sqrt{7}}$$\n따라서 $21\\cos\\theta = 21 \\cdot \\frac{2}{\\sqrt{7}} = 6\\sqrt{7}$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "REGULAR_HEXAGON_MIDPOINT_ANGLE",
      "domain": "[-14, 14]",
      "elements": [
        "한 변 길이 12인 정육각형 ABCDEF",
        "변 EF의 중점 M",
        "선분 AM 및 각 ∠AMF=θ 표식"
      ],
      "reason": "원본에 그림이 포함된 문항으로 정육각형 ABCDEF, 변 EF 중점 M, 각 θ를 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "REGULAR_HEXAGON_MIDPOINT_ANGLE",
      "domain": "[-14, 14]",
      "elements": [
        "△AFM 강조 및 ∠AFM=120° 표식",
        "AF=12, FM=6, AM=6sqrt(7)"
      ],
      "reason": "정육각형 한 내각 120°와 삼각형 AFM에서 코사인법칙 2회 적용 구조를 시각화한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육각형 내각 $120^\\circ$를 파악해 코사인법칙을 두 번 연속 적용해야 한다.",
    "level": "중",
    "primaryMethod": "정육각형 내각 $120^\\circ$를 이용해 $\\triangle\\mathrm{AFM}$에서 코사인법칙으로 $\\overline{\\mathrm{AM}}=6\\sqrt{7}$을 구하고 다시 코사인법칙으로 $\\cos\\theta$를 구한다.",
    "decisiveStep": "코사인법칙 2회 적용으로 $\\overline{\\mathrm{AM}}=6\\sqrt{7}$과 $\\cos\\theta=\\frac{2}{\\sqrt{7}}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "정다각형과 코사인법칙"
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
        "정육각형",
        "중점",
        "각",
        "길이"
      ],
      "goal": [
        "코사인",
        "값"
      ],
      "method": [
        "코사인법칙"
      ],
      "condition": []
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q10-problem.svg",
    "imageAlt": "한 변이 12인 정육각형의 변 EF 중점 M과 각 AMF를 나타낸다.",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q10-solution.svg",
    "solutionImageCaption": "삼각형 AFM에서 정육각형의 내각과 중점으로 얻은 길이를 표시한다."
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 4.7,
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
    "content": "$\\displaystyle\\sum_{k=1}^{14} (k + 1)^2 - \\sum_{k=1}^{14} k(k - 2)$의 값은? [4.7점]",
    "choices": [
      "$414$",
      "$424$",
      "$434$",
      "$444$",
      "$454$"
    ],
    "answer": "③",
    "solution": "두 시그마의 합의 범위가 같으므로 하나로 묶어 정리하면\n$$\\begin{aligned} \\sum_{k=1}^{14} \\{(k + 1)^2 - k(k - 2)\\} &= \\sum_{k=1}^{14} \\{(k^2 + 2k + 1) - (k^2 - 2k)\\} \\\\ &= \\sum_{k=1}^{14} (4k + 1) \\\\ &= 4 \\cdot \\frac{14 \\times 15}{2} + 14 \\\\ &= 420 + 14 = 434 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 시그마의 차를 하나의 시그마로 합쳐 계산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 소거와 자연수 합 공식 적용만으로 끝나는 계산 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합의 범위가 같은 두 시그마를 결합해 일차식으로 정리한 뒤 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 시그마를 결합해 이차항을 소거한 뒤 $\\sum_{k=1}^{14}(4k+1)$을 계산한다.",
    "decisiveStep": "$(k+1)^2 - k(k-2) = 4k + 1$로 이차항을 소거하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호",
      "l4": "시그마 결합 계산"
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
        "시그마"
      ],
      "goal": [
        "수열의합"
      ],
      "method": [
        "시그마",
        "전개"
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
    "points": 4.7,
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
    "content": "모든 항이 양수인 등비수열 $\\{a_n\\}$에 대하여 $\\dfrac{a_2 a_6}{a_5} = 4$, $a_3 + a_7 = 68$일 때, $a_{11}$의 값은? [4.7점]",
    "choices": [
      "$1024$",
      "$512$",
      "$256$",
      "$128$",
      "$64$"
    ],
    "answer": "①",
    "solution": "등비수열 $\\{a_n\\}$의 공비를 $r$ ($r > 0$)이라 하면 $\\frac{a_6}{a_5} = r$이므로\n$$a_3 = a_2 r = \\frac{a_2 a_6}{a_5} = 4$$\n$a_3 + a_7 = 68$이므로 $a_7 = 68 - 4 = 64$이다.\n따라서\n$$r^4 = \\frac{a_7}{a_3} = \\frac{64}{4} = 16 \\implies a_{11} = a_7 \\cdot r^4 = 64 \\times 16 = 1024$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 항의 비와 합 조건으로 제11항을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_3=4, a_7=64$를 구해 $r^4=16$을 곱하는 순수 계산 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등비수열의 비율 성질로 $a_3$을 먼저 구하고 $r^4$을 통해 $a_{11}$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{a_2 a_6}{a_5}=a_3=4$를 구해 $a_7=64$와 $r^4=16$을 얻고 $a_{11}=a_7 r^4$를 계산한다.",
    "decisiveStep": "$\\frac{a_2 a_6}{a_5}=a_3$임을 간파해 $r^4=16$을 바로 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비수열의 성질"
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
        "양수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "일반항",
        "공비"
      ],
      "condition": [
        "양수"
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
    "points": 4.7,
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
    "content": "그림과 같이 반지름의 길이가 $R$인 원 $O$에 내접하는 삼각형 $\\mathrm{ABC}$가 있다. $\\overline{\\mathrm{AB}} = 5$, $\\overline{\\mathrm{AC}} = 8$, $\\cos A = \\dfrac{4}{5}$일 때, $24R$의 값은? [4.7점]",
    "choices": [
      "$100$",
      "$110$",
      "$120$",
      "$130$",
      "$140$"
    ],
    "answer": "①",
    "solution": "삼각형 $\\mathrm{ABC}$에서 코사인법칙에 의하여\n$$\\overline{\\mathrm{BC}}^2 = 5^2 + 8^2 - 2 \\cdot 5 \\cdot 8 \\cdot \\frac{4}{5} = 25 + 64 - 64 = 25 \\implies \\overline{\\mathrm{BC}} = 5$$\n한편 $0 < A < \\pi$이므로 $\\sin A = \\sqrt{1 - \\left(\\frac{4}{5}\\right)^2} = \\frac{3}{5}$이다.\n사인법칙에 의하여\n$$2R = \\frac{\\overline{\\mathrm{BC}}}{\\sin A} = \\frac{5}{3/5} = \\frac{25}{3} \\implies R = \\frac{25}{6}$$\n따라서 $24R = 24 \\times \\frac{25}{6} = 100$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_INSCRIBED_TRIANGLE_LAW_OF_SINES",
      "domain": "[-6, 6]",
      "elements": [
        "반지름 R인 원 O",
        "내접 삼각형 ABC",
        "AB=5, AC=8 표식"
      ],
      "reason": "원본에 그림이 포함된 문항으로 원 O에 내접하는 삼각형 ABC와 변 AB, AC 길이를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙으로 BC를 구한 뒤 사인법칙으로 R을 구하는 계산 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인법칙으로 대변을 구하고 사인법칙으로 외접원 반지름을 구하는 2단계 활용 문항이다.",
    "level": "중",
    "primaryMethod": "코사인법칙으로 $\\overline{\\mathrm{BC}}=5$를 구하고 $\\sin A=\\frac{3}{5}$와 함께 사인법칙에 대입해 $R$을 구한다.",
    "decisiveStep": "코사인법칙으로 $\\overline{\\mathrm{BC}}=5$를 먼저 구해 사인법칙에 연결하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "코사인법칙 후 사인법칙"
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
        "삼각형",
        "길이",
        "코사인"
      ],
      "goal": [
        "반지름",
        "값"
      ],
      "method": [
        "코사인법칙",
        "사인법칙"
      ],
      "condition": [
        "내접"
      ]
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q13-problem.svg",
    "imageAlt": "원 O에 내접한 삼각형과 주어진 두 변의 길이, 원의 반지름 R을 표시한다."
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 5.1,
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
    "content": "아래 그림과 같이 가로와 세로의 길이가 각각 $2n$, $2\\sqrt{3}n$인 직사각형에서 두 대각선의 교점을 $\\mathrm{O}$, 길이가 $2n$인 한 변의 양 끝점을 $\\mathrm{P}$, $\\mathrm{Q}$라 하여 삼각형 $A_n = \\triangle\\mathrm{OPQ}$를 만들자. 이 삼각형 $A_n$에 외접하는 원의 넓이를 $a_n$이라 할 때, $\\displaystyle\\sum_{k=1}^{9} a_k = \\dfrac{p}{3}\\pi$이다. 상수 $p$의 값은? [5.1점]",
    "choices": [
      "$380$",
      "$570$",
      "$760$",
      "$950$",
      "$1140$"
    ],
    "answer": "⑤",
    "solution": "가로가 $2n$, 세로가 $2\\sqrt{3}n$인 직사각형의 대각선 길이는 $\\sqrt{(2n)^2 + (2\\sqrt{3}n)^2} = 4n$이므로 $\\overline{\\mathrm{OP}} = \\overline{\\mathrm{OQ}} = 2n$이다.\n또한 $\\overline{\\mathrm{PQ}} = 2n$이므로 $\\triangle\\mathrm{OPQ}$는 한 변의 길이가 $2n$인 정삼각형이다.\n정삼각형 $A_n$의 외접원의 반지름 $R_n$은 사인법칙에 의하여\n$$2R_n = \\frac{2n}{\\sin 60^\\circ} = \\frac{4n}{\\sqrt{3}} \\implies R_n = \\frac{2n}{\\sqrt{3}}$$\n따라서 외접원의 넓이 $a_n = \\pi R_n^2 = \\frac{4\\pi}{3}n^2$이므로\n$$\\sum_{k=1}^{9} a_k = \\frac{4\\pi}{3}\\sum_{k=1}^{9} k^2 = \\frac{4\\pi}{3} \\cdot \\frac{9 \\times 10 \\times 19}{6} = \\frac{4 \\times 285}{3}\\pi = \\frac{1140}{3}\\pi$$\n그러므로 $p = 1140$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "RECTANGLE_DIAGONALS_CIRCUMCIRCLE_SEQ",
      "domain": "[-2, 8]",
      "elements": [
        "가로 2n, 세로 2sqrt(3)n 직사각형",
        "두 대각선 교점 O",
        "가로변 양 끝점 P, Q 및 △OPQ 외접원"
      ],
      "reason": "원본에 그림이 포함된 문항으로 직사각형 대각선으로 만들어진 △OPQ와 외접원을 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "RECTANGLE_DIAGONALS_CIRCUMCIRCLE_SEQ",
      "domain": "[-2, 8]",
      "elements": [
        "정삼각형 △OPQ (변 2n, 각 60°) 표식",
        "외접원 반지름 R_n = 2n/sqrt(3)"
      ],
      "reason": "피타고라스로 대각선 4n, 즉 △OPQ가 정삼각형임을 보이고 R_n=2n/sqrt(3)을 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형에서 정삼각형을 찾아 외접원 넓이 일반항을 세우고 제곱합 공식을 적용해야 한다.",
    "level": "상",
    "primaryMethod": "직사각형 대각선 길이 $4n$으로 $\\triangle\\mathrm{OPQ}$가 정삼각형임을 확인하고 외접원 넓이 $a_n=\\frac{4\\pi}{3}n^2$의 제곱합을 구한다.",
    "decisiveStep": "$\\triangle\\mathrm{OPQ}$가 한 변 $2n$인 정삼각형임을 파악해 $R_n=\\frac{2n}{\\sqrt{3}}$을 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "도형 외접원 넓이의 합"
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
        "직사각형",
        "대각선",
        "삼각형",
        "넓이"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "사인법칙",
        "제곱합"
      ],
      "condition": [
        "외접"
      ]
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q14-problem.svg",
    "imageAlt": "가로가 2n이고 세로가 2√3n인 직사각형의 대각선 교점 O와 변 PQ, 삼각형 OPQ의 외접원을 나타낸다.",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q14-solution.svg",
    "solutionImageCaption": "정삼각형 OPQ의 세 변은 2n이며, 원의 중심에서 꼭짓점으로 이은 선분이 반지름이다."
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 5.1,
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
    "content": "모든 항이 양수인 등차수열 $\\{a_n\\}$이 $\\sqrt{9a_1} = \\sqrt{a_{17}}$, $\\displaystyle\\sum_{k=1}^{16} \\dfrac{1}{\\sqrt{a_{k+1}} + \\sqrt{a_k}} = \\dfrac{1}{3}$을 만족시킬 때, $a_1$의 값은? [5.1점]",
    "choices": [
      "$121$",
      "$144$",
      "$169$",
      "$196$",
      "$225$"
    ],
    "answer": "②",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$라 하자. $\\sqrt{9a_1} = \\sqrt{a_{17}}$의 양변을 제곱하면\n$$a_{17} = 9a_1 \\implies a_1 + 16d = 9a_1 \\implies d = \\frac{a_1}{2}$$\n($a_1 > 0$이므로 $d > 0$이다.)\n분모를 유리화하면\n$$\\frac{1}{\\sqrt{a_{k+1}} + \\sqrt{a_k}} = \\frac{\\sqrt{a_{k+1}} - \\sqrt{a_k}}{a_{k+1} - a_k} = \\frac{\\sqrt{a_{k+1}} - \\sqrt{a_k}}{d}$$\n따라서 망원합에 의하여\n$$\\sum_{k=1}^{16} \\frac{1}{\\sqrt{a_{k+1}} + \\sqrt{a_k}} = \\frac{\\sqrt{a_{17}} - \\sqrt{a_1}}{d} = \\frac{3\\sqrt{a_1} - \\sqrt{a_1}}{a_1 / 2} = \\frac{4}{\\sqrt{a_1}} = \\frac{1}{3}$$\n그러므로 $\\sqrt{a_1} = 12 \\implies a_1 = 144$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 항 관계와 무리식 망원합 조건으로 첫째항을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공차 $d=a_1/2$ 표현과 분모 유리화 망원합 계산만으로 완결되는 문항이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공차를 $a_1$로 표현한 뒤 무리식 분모 유리화 망원합과 결합해 $a_1$을 역산해야 한다.",
    "level": "상",
    "primaryMethod": "$a_{17}=9a_1$에서 $d=\\frac{a_1}{2}$를 구하고 분모 유리화 망원합으로 $\\frac{4}{\\sqrt{a_1}}=\\frac{1}{3}$을 푼다.",
    "decisiveStep": "분모를 유리화해 분모가 공차 $d=a_1/2$로 통일됨을 이용해 $\\sqrt{a_1}=12$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "등차수열 무리식 망원합"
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
        "양수",
        "시그마"
      ],
      "goal": [
        "첫째항"
      ],
      "method": [
        "유리화",
        "망원합"
      ],
      "condition": [
        "양수"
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
    "points": 5.1,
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
    "content": "그림과 같이 반지름의 길이가 $4\\sqrt{7}$인 원에 내접하고 $\\angle A = \\dfrac{\\pi}{3}$인 삼각형 $\\mathrm{ABC}$가 있다. 점 $\\mathrm{A}$를 포함하지 않는 호 $\\mathrm{BC}$ 위의 점 $\\mathrm{D}$에 대하여 $\\sin(\\angle\\mathrm{BCD}) = \\dfrac{2\\sqrt{7}}{7}$일 때, $\\overline{\\mathrm{BD}} - \\overline{\\mathrm{CD}}$의 값은? [5.1점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "원의 반지름의 길이가 $R = 4\\sqrt{7}$이므로 사인법칙에 의하여\n$$\\begin{aligned} \\overline{\\mathrm{BC}} &= 2R\\sin\\frac{\\pi}{3} = 8\\sqrt{7} \\cdot \\frac{\\sqrt{3}}{2} = 4\\sqrt{21} \\\\ \\overline{\\mathrm{BD}} &= 2R\\sin(\\angle\\mathrm{BCD}) = 8\\sqrt{7} \\cdot \\frac{2\\sqrt{7}}{7} = 16 \\end{aligned}$$\n사각형 $\\mathrm{ABDC}$가 원에 내접하므로 $\\angle\\mathrm{BDC} = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$이다.\n$\\overline{\\mathrm{CD}} = x$ ($x > 0$)라 놓고 $\\triangle\\mathrm{BCD}$에 코사인법칙을 적용하면\n$$\\begin{aligned} (4\\sqrt{21})^2 &= 16^2 + x^2 - 2 \\cdot 16 \\cdot x \\cos\\frac{2\\pi}{3} \\\\ 336 &= 256 + x^2 + 16x \\\\ x^2 + 16x - 80 &= 0 \\\\ (x + 20)(x - 4) &= 0 \\end{aligned}$$\n$x > 0$이므로 $\\overline{\\mathrm{CD}} = 4$이고, 따라서 $\\overline{\\mathrm{BD}} - \\overline{\\mathrm{CD}} = 16 - 4 = 12$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_INSCRIBED_QUAD_TWO_CHORDS",
      "domain": "[-12, 12]",
      "elements": [
        "반지름 4sqrt(7)인 원",
        "내접 삼각형 ABC (∠A=pi/3)",
        "반대편 호 BC 위 점 D, 선분 BD, CD"
      ],
      "reason": "원본에 그림이 포함된 문항으로 외접원 위 내접사각형 ABDC와 각 A=pi/3을 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_INSCRIBED_QUAD_TWO_CHORDS",
      "domain": "[-12, 12]",
      "elements": [
        "대각 표식 ∠BDC=2pi/3",
        "BC=4sqrt(21), BD=16, CD=4"
      ],
      "reason": "내접사각형 대각의 합 180°로 ∠BDC=2pi/3을 구해 △BCD에 코사인법칙을 적용함을 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인법칙 2회 적용, 내접사각형 대각, 코사인법칙 이차방정식 풀이를 모두 결합해야 한다.",
    "level": "상",
    "primaryMethod": "사인법칙으로 $\\overline{\\mathrm{BC}}=4\\sqrt{21}, \\overline{\\mathrm{BD}}=16$을 구하고, 내접사각형 대각 $\\angle\\mathrm{BDC}=\\frac{2\\pi}{3}$를 이용해 코사인법칙으로 $\\overline{\\mathrm{CD}}=4$를 구한다.",
    "decisiveStep": "내접사각형 성질로 $\\angle\\mathrm{BDC}=\\frac{2\\pi}{3}$를 구해 코사인법칙 이차방정식을 푸는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "내접사각형 대각과 코사인법칙"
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
        "삼각형",
        "호",
        "사인"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "사인법칙",
        "코사인법칙"
      ],
      "condition": [
        "내접"
      ]
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q16-problem.svg",
    "imageAlt": "반지름이 4√7인 원에 내접하는 삼각형 ABC와, A를 지나지 않는 호 BC 위의 D를 나타낸다.",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q16-solution.svg",
    "solutionImageCaption": "삼각형 BCD에서 원주각 A의 보각과 사인법칙으로 얻은 두 현의 길이를 표시한다."
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 5.1,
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
    "content": "모든 항이 자연수이고 다음 조건을 만족시키는 수열 $\\{a_n\\}$에 대하여 가능한 모든 $a_1$의 값의 합은? [5.1점]<br>(가) 모든 자연수 $n$에 대하여<br><div class=\"question-table-wrap\"><table class=\"question-table\"><tbody><tr><td rowspan=\"2\">$a_{n+1}=$</td><td>$\\dfrac{a_n}{5}$</td><td>($a_n$이 $5$의 배수인 경우)</td></tr><tr><td>$a_n + 4$</td><td>($a_n$이 $5$의 배수가 아닌 경우)</td></tr></tbody></table></div>이다.<br>(나) $n \\ge p$인 모든 자연수 $n$에 대하여 $a_{n+3} = a_n$이 성립하는 자연수 $p$의 최솟값은 $3$이다.",
    "choices": [
      "$412$",
      "$472$",
      "$532$",
      "$592$",
      "$652$"
    ],
    "answer": "②",
    "solution": "길이 $3$의 순환에서 나누기 $5$ 연산의 횟수를 나누어 본다.\n① $0$회이면 세 번 모두 $4$를 더하므로 원래 값보다 $12$가 커져 순환할 수 없다.\n② $1$회이면 시작 위치를 돌려 $5u\\to u\\to u+4\\to u+8=5u$로 쓸 수 있다.\n$u=2$이므로 $10\\to2\\to6\\to10$이고 각 단계의 배수 조건도 만족한다.\n③ $2$회이면 시작 위치를 돌려 $25u\\to5u\\to u\\to u+4=25u$로 쓸 수 있다.\n$24u=4$이므로 자연수 $u$가 존재하지 않는다.\n④ $3$회이면 양수인 출발값이 $125$로 나누어진 뒤 원래 값과 같을 수 없다.\n따라서 유일한 순환 마디는 $2\\to6\\to10\\to2$이다.\n조건 (나)에서 $p$의 최솟값이 $3$이므로 $a_3, a_4, a_5$는 순환 마디 $\\{2, 6, 10\\}$에 속하고 $a_2$는 이 순환 마디에 속하지 않아야 하며($a_2 \\ne a_5$), $a_3 = a_6$이 성립해야 한다.\n- $a_3 = 2$인 경우: $a_4 = 6, a_5 = 10$. $a_2 \\ne 10$이므로 $a_2 = 10$이 아닌 $a_2 \\to 2$ 전 단계는 없다. (불가능)\n- $a_3 = 6$인 경우: $a_4 = 10, a_5 = 2$. $a_2 \\to 6$에서 $a_2 \\ne 2$인 것은 $a_2/5=6$에서 얻는 $a_2=30$뿐이다.\n  $a_2 = 30$을 만드는 $a_1$은:\n  - $5$의 배수일 때: $a_1 = 150$\n  - $5$의 배수가 아닐 때: $a_1 = 26$\n- $a_3 = 10$인 경우: $a_4 = 2, a_5 = 6$. $a_2 \\to 10$에서 $a_2 \\ne 6$인 것은 $a_2 = 50$뿐이다.\n  $a_2 = 50$을 만드는 $a_1$은:\n  - $5$의 배수일 때: $a_1 = 250$\n  - $5$의 배수가 아닐 때: $a_1 = 46$\n\n따라서 가능한 $a_1$은 $26, 46, 150, 250$이므로 그 합은\n$$26 + 46 + 150 + 250 = 472$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부 점화식의 주기 3 순환 마디와 진입 시점 조건으로 첫째항을 역추적하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순환 마디 {2, 6, 10} 탐색과 $a_2 \\ne a_5$ 역산만으로 완결되는 이산 추론 문항이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건부 점화식의 유일한 3주기 마디를 찾고 진입 최솟값 $p=3$ 조건으로 모든 $a_1$을 역추적해야 한다.",
    "level": "상",
    "primaryMethod": "주기 $3$ 순환 마디가 $\\{2, 6, 10\\}$임을 찾고 $p_{\\min}=3$ ($a_2 \\ne a_5$) 조건으로 $a_2=30, 50$을 역산해 $a_1$을 구한다.",
    "decisiveStep": "주기 $3$ 마디 $\\{2, 6, 10\\}$에서 $a_2 \\ne a_5$ 조건을 만족하는 진입 항 $a_2=30, 50$을 찾아내는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "주기성 점화식 역추적"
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
        "귀납적정의",
        "주기",
        "자연수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "경우분류",
        "수형도"
      ],
      "condition": [
        "자연수",
        "배수"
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
    "points": 5.4,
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
    "content": "그림과 같이 선분 $\\mathrm{AB}$를 지름으로 하는 반원의 호 $\\mathrm{AB}$ 위에 두 점 $\\mathrm{C}$, $\\mathrm{D}$가 있다. 선분 $\\mathrm{AB}$의 중점 $\\mathrm{O}$에 대하여 두 선분 $\\mathrm{AD}$, $\\mathrm{CO}$가 점 $\\mathrm{E}$에서 만나고, $\\angle\\mathrm{CEA} = \\dfrac{3}{4}\\pi$, $\\overline{\\mathrm{ED}} = 5\\sqrt{2}$, $\\overline{\\mathrm{CE}} = 6$이다. $\\overline{\\mathrm{AC}}^2 - \\overline{\\mathrm{CD}}^2$의 값은? [5.4점]",
    "choices": [
      "$412$",
      "$422$",
      "$432$",
      "$442$",
      "$452$"
    ],
    "answer": "④",
    "solution": "$\\angle\\mathrm{CED} = \\pi - \\frac{3\\pi}{4} = \\frac{\\pi}{4}$이므로 $\\triangle\\mathrm{CED}$에서 코사인법칙에 의하여\n$$\\overline{\\mathrm{CD}}^2 = 6^2 + (5\\sqrt{2})^2 - 2 \\cdot 6 \\cdot 5\\sqrt{2} \\cos\\frac{\\pi}{4} = 36 + 50 - 60 = 26$$\n즉 $\\overline{\\mathrm{CD}} = \\sqrt{26}$이다. 다시 $\\triangle\\mathrm{CED}$에서\n$$\\cos(\\angle\\mathrm{ECD}) = \\frac{6^2 + 26 - 50}{2 \\cdot 6 \\cdot \\sqrt{26}} = \\frac{12}{12\\sqrt{26}} = \\frac{1}{\\sqrt{26}}$$\n이등변삼각형 $\\triangle\\mathrm{OCD}$에서 $\\overline{\\mathrm{OC}} = \\overline{\\mathrm{OD}} = R$이라 하면 밑변 $\\overline{\\mathrm{CD}}$의 중점에 내린 수선으로부터\n$$\\cos(\\angle\\mathrm{ECD}) = \\frac{\\overline{\\mathrm{CD}}/2}{R} = \\frac{\\sqrt{26}/2}{R} = \\frac{1}{\\sqrt{26}} \\implies R = 13$$\n따라서 $\\overline{\\mathrm{OA}} = 13$, $\\overline{\\mathrm{OE}} = 13 - 6 = 7$이다.\n$\\angle\\mathrm{AEO} = \\frac{\\pi}{4}$이므로 $\\triangle\\mathrm{AEO}$에서 $\\overline{\\mathrm{AE}} = x$ ($x > 0$)라 놓고 코사인법칙을 적용하면\n$$13^2 = x^2 + 7^2 - 2 \\cdot x \\cdot 7 \\cos\\frac{\\pi}{4} \\implies x^2 - 7\\sqrt{2}x - 120 = 0$$\n$(x - 12\\sqrt{2})(x + 5\\sqrt{2}) = 0$이므로 $\\overline{\\mathrm{AE}} = 12\\sqrt{2}$이다.\n이제 $\\triangle\\mathrm{AEC}$에서 $\\angle\\mathrm{CEA} = \\frac{3\\pi}{4}$이므로\n$$\\overline{\\mathrm{AC}}^2 = (12\\sqrt{2})^2 + 6^2 - 2 \\cdot 12\\sqrt{2} \\cdot 6 \\cos\\frac{3\\pi}{4} = 288 + 36 + 144 = 468$$\n따라서 $\\overline{\\mathrm{AC}}^2 - \\overline{\\mathrm{CD}}^2 = 468 - 26 = 442$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "SEMICIRCLE_CHORDS_INTERSECTION",
      "domain": "[-15, 15]",
      "elements": [
        "AB 지름 반원, 중점 O",
        "호 위 점 C, D",
        "AD와 CO의 교점 E",
        "∠CEA=3pi/4, CE=6, ED=5sqrt(2)"
      ],
      "reason": "원본에 그림이 포함된 문항으로 반원 위 두 선분 AD, CO의 교점 E와 주어진 길이·각을 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SEMICIRCLE_CHORDS_INTERSECTION",
      "domain": "[-15, 15]",
      "elements": [
        "보조선 AC, CD, OD",
        "이등변삼각형 △OCD (R=13) 및 O에서 CD에 내린 수선",
        "AE=12sqrt(2) 표식"
      ],
      "reason": "△CED에서 CD와 cos∠ECD를 구해 이등변삼각형 △OCD 반지름 R=13을 찾고 △AEO, △AEC로 연결함을 시각화한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인법칙을 여러 삼각형에 연쇄 적용하고 반지름 이등변성으로 $R$을 결정해야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$\\triangle\\mathrm{CED}$에서 $\\overline{\\mathrm{CD}}$와 $\\cos(\\angle\\mathrm{ECD})$를 구해 이등변삼각형 $\\triangle\\mathrm{OCD}$의 반지름 $R=13$을 구한 뒤 $\\triangle\\mathrm{AEO}$, $\\triangle\\mathrm{AEC}$에 코사인법칙을 적용한다.",
    "decisiveStep": "$\\triangle\\mathrm{OCD}$가 이등변삼각형임을 이용해 반지름 $R=13$을 확정하고 $\\overline{\\mathrm{AE}}$ 이차방정식을 푸는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "반원 현 교점 코사인법칙 연쇄"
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
        "지름",
        "호",
        "교점",
        "각",
        "길이"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "코사인법칙",
        "이등변삼각형"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q18-problem.svg",
    "imageAlt": "지름 AB인 반원에서 AD와 CO가 E에서 만나고, 각 CEA와 두 주어진 선분의 길이를 표시한다.",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q18-solution.svg",
    "solutionImageCaption": "삼각형 CED의 끼인각은 π/4이고, 계산한 CD와 AE의 길이를 반원 위에 표시한다."
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_n = 3n^2 + 2n + 4$일 때, $a_1 + a_3 + a_5$의 값을 풀이과정과 함께 상세하게 서술하시오. [5점]",
    "choices": [],
    "answer": "$55$",
    "solution": "$n = 1$일 때: $a_1 = S_1 = 3(1)^2 + 2(1) + 4 = 9$\n$n \\ge 2$일 때:\n$$\\begin{aligned} a_n &= S_n - S_{n-1} \\\\ &= (3n^2 + 2n + 4) - \\{3(n - 1)^2 + 2(n - 1) + 4\\} \\\\ &= 6n - 1 \\end{aligned}$$\n따라서 $a_3 = 6(3) - 1 = 17$, $a_5 = 6(5) - 1 = 29$이므로\n$$a_1 + a_3 + a_5 = 9 + 17 + 29 = 55$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상수항이 있는 $S_n$에서 세 항의 합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_1=S_1$과 $n\\ge 2$ 일반항 분리 계산만으로 끝나는 서술형 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n=1$과 $n\\ge 2$를 구분해 일반항을 구하는 서술형 기본 문항이다.",
    "level": "중",
    "primaryMethod": "$a_1=S_1=9$와 $n\\ge 2$에서 $a_n=S_n-S_{n-1}=6n-1$을 구해 $a_1+a_3+a_5$를 계산한다.",
    "decisiveStep": "상수항 $+4$ 때문에 $a_1=9$를 따로 구하고 $a_3, a_5$는 $6n-1$에서 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "상수항이 0이 아닌 S_n"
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
        "수열의합"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "일반항"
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
    "points": 7.0,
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
    "content": "집합 $A = \\left\\{x \\;\\middle|\\; 2\\sin^2\\dfrac{\\pi x}{2} < 1 + \\sin\\dfrac{\\pi x}{2}\\right\\}$에 대하여 실수 전체의 집합에서 정의된 함수 $f(x) = \\begin{cases} 2 & (x \\in A) \\\\ 0 & (x \\notin A) \\end{cases}$가 있다. $\\displaystyle\\sum_{k=1}^{n} k f(k) = 420$을 만족시키는 자연수 $n$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M + m$의 값을 풀이과정과 함께 상세하게 서술하시오. [7점]",
    "choices": [],
    "answer": "$57$",
    "solution": "부등식 $2\\sin^2\\frac{\\pi x}{2} - \\sin\\frac{\\pi x}{2} - 1 < 0$을 인수분해하면\n$$\\left(2\\sin\\frac{\\pi x}{2} + 1\\right)\\left(\\sin\\frac{\\pi x}{2} - 1\\right) < 0 \\iff -\\frac{1}{2} < \\sin\\frac{\\pi x}{2} < 1$$\n자연수 $k$에 대하여 $\\sin\\frac{\\pi k}{2}$의 값은\n- $k$가 홀수일 때: $\\pm 1$ (부등식 불만족, $f(k) = 0$)\n- $k$가 짝수일 때: $0$ (부등식 만족, $f(k) = 2$)\n\n따라서 $k$가 짝수($k = 2j$)일 때만 $k f(k) = 4j$로 더해진다.\n$1$부터 $n$까지의 짝수 개수를 $r$이라 하면\n$$\\sum_{j=1}^{r} 4j = 2r(r + 1) = 420 \\implies r(r + 1) = 210 = 14 \\times 15$$\n$r$은 자연수이므로 $r = 14$이다.\n$1$부터 $n$까지의 자연수 중 짝수가 정확히 $14$개이려면 $28 \\le n < 30$, 즉 자연수 $n$은 $28$ 또는 $29$이다.\n그러므로 최솟값 $m = 28$, 최댓값 $M = 29$이고\n$$M + m = 29 + 28 = 57$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각부등식의 정수 해 판별과 짝수 합 방정식을 결합한 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차 삼각부등식 인수분해와 짝수 합 $2r(r+1)=420$ 풀이로 완결되는 문항이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 삼각부등식 해에서 자연수 홀짝 조건을 추출하고 홀수 항에서 합이 유지되는 최댓값·최솟값을 구해야 한다.",
    "level": "상",
    "primaryMethod": "삼각부등식을 풀어 자연수 중 짝수만 집합 $A$에 속함을 밝히고 $2r(r+1)=420$으로 $n$의 범위를 구한다.",
    "decisiveStep": "$k$가 짝수일 때만 $f(k)=2$임을 파악해 $r=14$에서 $n=28, 29$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각방정식과 삼각부등식",
      "l3": "삼각부등식",
      "l4": "삼각부등식과 수열 합 융합"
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
        "삼각부등식",
        "집합",
        "시그마"
      ],
      "goal": [
        "합",
        "최댓값",
        "최솟값"
      ],
      "method": [
        "인수분해",
        "홀짝",
        "수열의합"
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
    "points": 8.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "서술형",
      "수열"
    ],
    "content": "아래 그림과 같이 $\\angle\\mathrm{ABC} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에 대하여, 세 정사각형 $\\mathrm{ABED}$, $\\mathrm{BCGF}$, $\\mathrm{ACHI}$는 서로 겹치지 않는다. 선분 $\\mathrm{AC}$의 길이가 $3$이고 세 선분 $\\mathrm{EF}$, $\\mathrm{DI}$, $\\mathrm{GH}$의 길이가 순서대로 등비수열을 이룬다. 세 삼각형 $\\mathrm{BEF}$, $\\mathrm{ADI}$, $\\mathrm{CGH}$의 넓이를 각각 $S_1$, $S_2$, $S_3$이라 할 때, $(S_1 + S_2 + S_3)^2 = p + q\\sqrt{21}$이다. $p + 8q$의 값을 풀이과정과 함께 상세하게 서술하시오. (단, 모든 점은 같은 평면 위에 있고, $p, q$는 유리수이다.) [8점]",
    "choices": [],
    "answer": "$243$",
    "solution": "$\\mathrm{B}(0, 0)$, $\\mathrm{C}(a, 0)$, $\\mathrm{A}(0, b)$ ($a > 0, b > 0$)라 놓으면 $a^2 + b^2 = \\overline{\\mathrm{AC}}^2 = 9$이다.\n세 정사각형의 바깥쪽 꼭짓점 좌표를 잡으면 $\\mathrm{E}(-b, 0)$, $\\mathrm{D}(-b, b)$, $\\mathrm{F}(0, -a)$, $\\mathrm{G}(a, -a)$, $\\mathrm{I}(b, b + a)$, $\\mathrm{H}(a + b, a)$이므로\n$$\\overline{\\mathrm{EF}}^2 = a^2 + b^2 = 9, \\quad \\overline{\\mathrm{DI}}^2 = 4b^2 + a^2, \\quad \\overline{\\mathrm{GH}}^2 = b^2 + 4a^2$$\n세 길이가 순서대로 등비수열을 이루므로 $\\overline{\\mathrm{DI}}^2 = \\overline{\\mathrm{EF}} \\cdot \\overline{\\mathrm{GH}}$에서\n$$a^2 + 4b^2 = 3\\sqrt{4a^2 + b^2}$$\n$b^2 = 9 - a^2$을 대입하면\n$$36 - 3a^2 = 3\\sqrt{3a^2 + 9} \\implies 12 - a^2 = \\sqrt{3a^2 + 9}$$\n$0 < a^2 < 9$이므로 양변을 제곱하여 정리하면\n$$a^4 - 27a^2 + 135 = 0 \\implies a^2 = \\frac{27 - 3\\sqrt{21}}{2}, \\quad b^2 = \\frac{3\\sqrt{21} - 9}{2}$$\n한편 세 삼각형 $\\mathrm{BEF}, \\mathrm{ADI}, \\mathrm{CGH}$의 넓이는 각각 $S_1 = S_2 = S_3 = \\frac{ab}{2}$이므로\n$$(S_1 + S_2 + S_3)^2 = \\frac{9}{4}a^2 b^2 = \\frac{9}{4} \\cdot \\frac{(27 - 3\\sqrt{21})(3\\sqrt{21} - 9)}{4} = -243 + \\frac{243}{4}\\sqrt{21}$$\n따라서 $p = -243$, $q = \\frac{243}{4}$이므로\n$$p + 8q = -243 + 8 \\cdot \\frac{243}{4} = 243$$",
    "questionPlan": {
      "status": "ADD",
      "kind": "PYTHAGORAS_THREE_SQUARES_GEOM_SEQ",
      "domain": "[-5, 7]",
      "elements": [
        "직각삼각형 ABC (∠B=90°, AC=3)",
        "세 정사각형 ABED, BCGF, ACHI",
        "세 선분 EF, DI, GH 및 삼각형 BEF, ADI, CGH"
      ],
      "reason": "원본에 그림이 포함된 문항으로 직각삼각형 각 변 위의 세 정사각형과 연결 삼각형을 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "PYTHAGORAS_THREE_SQUARES_GEOM_SEQ",
      "domain": "[-5, 7]",
      "elements": [
        "좌표축 설정 B(0,0), C(a,0), A(0,b)",
        "꼭짓점 E(-b,0), D(-b,b), F(0,-a), G(a,-a), I(b,a+b), H(a+b,a)"
      ],
      "reason": "좌표평면에 세 정사각형 꼭짓점을 배치해 EF, DI, GH 길이와 세 삼각형 넓이가 ab/2임을 시각화한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형의 정사각형 꼭짓점을 좌표화해 등비중항 무리방정식을 풀고 세 삼각형 넓이 합을 계산하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "직각삼각형 꼭짓점을 좌표로 설정해 $\\overline{\\mathrm{DI}}^2=\\overline{\\mathrm{EF}}\\cdot\\overline{\\mathrm{GH}}$ 방정식을 세워 $a^2, b^2$을 구하고 $S_1=S_2=S_3=\\frac{ab}{2}$를 대입한다.",
    "decisiveStep": "좌표 설정으로 $\\overline{\\mathrm{DI}}^2=a^2+4b^2$, $\\overline{\\mathrm{GH}}^2=b^2+4a^2$와 세 넓이 $\\frac{ab}{2}$를 유도하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "피타고라스 도형과 등비중항"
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
        "직각삼각형",
        "정사각형",
        "등비수열",
        "넓이"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "좌표",
        "등비중항",
        "이차방정식"
      ],
      "condition": [
        "유리수"
      ]
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q21-problem.svg",
    "imageAlt": "직각삼각형 ABC 바깥의 세 정사각형과 세 비교 선분 EF, DI, GH를 나타낸다.",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고2_수학I_유사3/q21-solution.svg",
    "solutionImageCaption": "B를 기준으로 두 직각변의 길이를 a와 b로 놓고, 넓이를 비교하는 세 바깥 삼각형을 표시한다."
  }
];
