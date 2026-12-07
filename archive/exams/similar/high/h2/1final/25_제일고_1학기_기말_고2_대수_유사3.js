window.examTitle = "25_제일고_1학기_기말_고2_대수_유사3";
window.examDisplayTitle = "25_제일고_1학기_기말_고2_대수_유사3";
window.examMeta = {
  "stem": "25_제일고_1학기_기말_고2_대수_유사3",
  "sourceArchiveFile": "original/high/h2/1final/25_제일고_1학기_기말_고2_대수c.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 23,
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
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "함수 $y = 5\\sin 6x$의 주기는? [3.5점]",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2\\pi}{3}$",
      "$\\pi$",
      "$2\\pi$"
    ],
    "answer": "①",
    "solution": "함수 $y = a\\sin bx$의 주기는 $\\frac{2\\pi}{|b|}$이므로\n$$T = \\frac{2\\pi}{|6|} = \\frac{\\pi}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수의 주기를 공식으로 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 공식 1회 적용만으로 끝나는 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진폭 계수 $5$를 배제하고 $x$의 계수 $6$으로 주기를 바로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "사인함수 $y=5\\sin 6x$의 주기 공식 $\\frac{2\\pi}{|b|}$에 $b=6$을 대입한다.",
    "decisiveStep": "$x$의 계수 $6$으로 $2\\pi$를 나누어 $\\frac{\\pi}{3}$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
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
        "삼각함수",
        "사인"
      ],
      "goal": [
        "주기"
      ],
      "method": [
        "주기"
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
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "함수 $y = \\tan\\dfrac{3}{4}x$의 점근선의 방정식은? (단, $n$은 정수이다.) [3.5점]",
    "choices": [
      "$x = \\dfrac{4n\\pi}{3}$",
      "$x = \\dfrac{2n\\pi}{3}$",
      "$x = \\dfrac{2(2n + 1)\\pi}{3}$",
      "$x = \\dfrac{(2n + 1)\\pi}{3}$",
      "$x = n\\pi + \\dfrac{2\\pi}{3}$"
    ],
    "answer": "③",
    "solution": "$y = \\tan u$의 점근선은 $u = n\\pi + \\frac{\\pi}{2}$ ($n$은 정수)이므로\n$$\\frac{3}{4}x = n\\pi + \\frac{\\pi}{2} \\implies x = \\frac{4n\\pi}{3} + \\frac{2\\pi}{3} = \\frac{2(2n + 1)\\pi}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트함수의 점근선 방정식을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점근선 기본식 대입 후 일차식 정리만으로 완결되는 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 기본 점근선 식에 $\\frac{3}{4}x$를 대입해 $x$에 대하여 정리하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "탄젠트 점근선 공식 $\\frac{3}{4}x=n\\pi+\\frac{\\pi}{2}$의 양변에 $\\frac{4}{3}$를 곱해 정리한다.",
    "decisiveStep": "양변에 $\\frac{4}{3}$를 곱해 $\\frac{2(2n+1)\\pi}{3}$로 통분하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "탄젠트 점근선"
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
        "탄젠트"
      ],
      "goal": [
        "방정식구하기"
      ],
      "method": [
        "점근선"
      ],
      "condition": [
        "정수"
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
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$\\overline{\\mathrm{AC}} = 12\\sqrt{2}$, $\\overline{\\mathrm{BC}} = a$, $A = 60^\\circ$, $B = 45^\\circ$인 $\\triangle\\mathrm{ABC}$의 외접원의 반지름의 길이가 $R$일 때, $a + R$의 값은? [4점]",
    "choices": [
      "$12 + 6\\sqrt{3}$",
      "$12 + 12\\sqrt{3}$",
      "$12 + 12\\sqrt{5}$",
      "$12 + 12\\sqrt{6}$",
      "$48$"
    ],
    "answer": "②",
    "solution": "사인법칙에 의하여\n$$\\begin{aligned} 2R &= \\frac{\\overline{\\mathrm{AC}}}{\\sin B} = \\frac{12\\sqrt{2}}{\\sin 45^\\circ} = \\frac{12\\sqrt{2}}{\\sqrt{2}/2} = 24 \\implies R = 12 \\\\ a &= 2R\\sin A = 24\\sin 60^\\circ = 24 \\cdot \\frac{\\sqrt{3}}{2} = 12\\sqrt{3} \\end{aligned}$$\n따라서 $a + R = 12 + 12\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_INSCRIBED_TRIANGLE_LAW_OF_SINES",
      "domain": "[-14, 14]",
      "elements": [
        "원 O",
        "내접 삼각형 ABC",
        "AC=12sqrt(2), BC=a, ∠A=60°, ∠B=45° 표식"
      ],
      "reason": "원본에 그림이 포함된 문항으로 외접원에 내접하는 삼각형 ABC와 변·각 조건을 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙을 두 번 적용해 R과 a를 구해 더하는 계산 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인법칙을 연속 적용해 외접원 반지름과 대변의 길이를 모두 구해야 한다.",
    "level": "중",
    "primaryMethod": "사인법칙 $\\frac{\\overline{\\mathrm{AC}}}{\\sin B}=2R=\\frac{a}{\\sin A}$로 $R=12$와 $a=12\\sqrt{3}$을 차례로 구한다.",
    "decisiveStep": "$2R=24$에서 $R=12$와 $a=12\\sqrt{3}$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "외접원 반지름과 변 길이"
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
        "원",
        "길이",
        "각"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "사인법칙"
      ],
      "condition": [
        "외접"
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "등차수열 $\\{a_n\\}$에 대하여 $a_1 = 5$, $a_{16} = 45$일 때, 첫째항부터 제$16$항까지의 합 $S_{16}$의 값은? [3.5점]",
    "choices": [
      "$340$",
      "$360$",
      "$380$",
      "$400$",
      "$420$"
    ],
    "answer": "④",
    "solution": "등차수열의 합 공식에 의하여\n$$S_{16} = \\frac{16(a_1 + a_{16})}{2} = \\frac{16(5 + 45)}{2} = 8 \\times 50 = 400$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "첫째항과 끝항이 주어진 등차수열의 합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 합 공식 대입만으로 완결되는 순수 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째항과 제16항이 직접 주어져 등차수열의 합 공식 1회 적용으로 풀린다.",
    "level": "하",
    "primaryMethod": "등차수열 합 공식 $S_n=\\frac{n(a_1+a_n)}{2}$에 $n=16, a_1=5, a_{16}=45$를 대입한다.",
    "decisiveStep": "$8 \\times 50 = 400$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "등차수열의 합"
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
        "첫째항"
      ],
      "goal": [
        "수열의합"
      ],
      "method": [
        "일반항"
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "세 수 $5$, $x$, $5x - 20$이 이 순서대로 등비수열을 이룰 때, 가능한 모든 실수 $x$의 값의 합은? [3.5점]",
    "choices": [
      "$25$",
      "$26$",
      "$27$",
      "$28$",
      "$29$"
    ],
    "answer": "①",
    "solution": "등비중항의 성질에 의하여\n$$x^2 = 5(5x - 20) \\implies x^2 - 25x + 100 = 0$$\n판별식 $D = 25^2 - 400 = 225 > 0$이므로 두 실근을 가지며, 근과 계수의 관계에 의해 모든 실수 $x$의 값의 합은 $25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항 이차방정식의 두 실근의 합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항 식 정리와 근과 계수의 관계 적용만으로 끝나는 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등비중항 이차방정식의 실근 존재 확인 후 근과 계수의 관계를 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "등비중항 $x^2=5(5x-20)$을 이차방정식으로 정리해 근과 계수의 관계로 실근의 합을 구한다.",
    "decisiveStep": "판별식 $D>0$을 확인하고 이차방정식 $x^2-25x+100=0$에서 합 $25$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비중항"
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
        "실수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "등비중항",
        "근과계수의관계"
      ],
      "condition": [
        "실수"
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-07-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "두 수열 $\\{a_n\\}$, $\\{b_n\\}$에 대하여 $\\displaystyle\\sum_{k=1}^{15} a_k = 8$, $\\displaystyle\\sum_{k=1}^{15} (5a_k - b_k) = 23$일 때, $\\displaystyle\\sum_{k=1}^{15} b_k$의 값은? [3.5점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "④",
    "solution": "시그마의 선형성에 의하여\n$$5\\sum_{k=1}^{15} a_k - \\sum_{k=1}^{15} b_k = 23$$\n$5(8) - \\displaystyle\\sum_{k=1}^{15} b_k = 23$이므로 $\\displaystyle\\sum_{k=1}^{15} b_k = 40 - 23 = 17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마의 선형성을 이용해 다른 수열의 합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 분배 후 일차방정식 대입만으로 끝나는 순수 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시그마의 선형성으로 값을 바로 대입해 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "시그마를 분배해 $5\\sum a_k - \\sum b_k = 23$에 $\\sum a_k=8$을 대입한다.",
    "decisiveStep": "$40 - \\sum b_k = 23$에서 $\\sum b_k = 17$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호",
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
        "수열",
        "시그마"
      ],
      "goal": [
        "수열의합"
      ],
      "method": [
        "시그마",
        "분배"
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
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$\\sin\\theta = \\dfrac{\\sqrt{26}}{26}$ $\\left(0 < \\theta < \\dfrac{\\pi}{2}\\right)$일 때, 다음 식의 값은? [4점]<br>$$\\dfrac{\\cos\\theta}{\\sin(\\pi - \\theta)} + \\dfrac{\\sin\\left(\\dfrac{\\pi}{2} + \\theta\\right)}{\\cos\\left(\\dfrac{\\pi}{2} - \\theta\\right)}$$",
    "choices": [
      "$-10$",
      "$-5$",
      "$5$",
      "$10$",
      "$15$"
    ],
    "answer": "④",
    "solution": "삼각함수의 성질에 의하여 $\\sin(\\pi - \\theta) = \\sin\\theta$, $\\sin\\left(\\frac{\\pi}{2} + \\theta\\right) = \\cos\\theta$, $\\cos\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$이므로\n$$\\frac{\\cos\\theta}{\\sin\\theta} + \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{2\\cos\\theta}{\\sin\\theta}$$\n$0 < \\theta < \\frac{\\pi}{2}$이므로 $\\cos\\theta = \\sqrt{1 - \\frac{1}{26}} = \\frac{5}{\\sqrt{26}}$이고, $\\sin\\theta = \\frac{1}{\\sqrt{26}}$이다.\n따라서 구하는 식의 값은 $\\frac{2(5/\\sqrt{26})}{1/\\sqrt{26}} = 10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 각 변환 후 식의 값을 계산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환과 삼각함수 상호관계 대입만으로 완결되는 계산 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "보각과 여각 변환을 정확히 적용한 뒤 제1사분면 코사인값을 구해 대입해야 한다.",
    "level": "중",
    "primaryMethod": "보각·여각 변환으로 식을 $\\frac{2\\cos\\theta}{\\sin\\theta}$로 정리하고 $\\cos\\theta=\\frac{5}{\\sqrt{26}}$을 대입한다.",
    "decisiveStep": "세 각 변환을 적용해 $\\frac{2\\cos\\theta}{\\sin\\theta}$로 간단히 묶는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "각 변환과 식의 값"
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
        "사인",
        "각"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의성질",
        "삼각함수의상호관계"
      ],
      "condition": [
        "범위"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "넓이가 $216$인 $\\triangle\\mathrm{ABC}$에서 $\\sin A : \\sin B : \\sin C = 3 : 4 : 5$일 때, $\\triangle\\mathrm{ABC}$의 둘레의 길이는? [4점]",
    "choices": [
      "$48$",
      "$60$",
      "$72$",
      "$84$",
      "$96$"
    ],
    "answer": "③",
    "solution": "사인법칙에 의하여 $a : b : c = \\sin A : \\sin B : \\sin C = 3 : 4 : 5$이므로 $a = 3k, b = 4k, c = 5k$ ($k > 0$)라 하자.\n$(3k)^2 + (4k)^2 = (5k)^2$이므로 $\\angle C = 90^\\circ$인 직각삼각형이고, 넓이는\n$$\\frac{1}{2}(3k)(4k) = 6k^2 = 216 \\implies k^2 = 36 \\implies k = 6$$\n따라서 둘레의 길이는 $3k + 4k + 5k = 12k = 72$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 각의 사인 비와 넓이로 삼각형의 둘레를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직각삼각형 비 $3:4:5$ 판별과 넓이 방정식 풀이만으로 끝나는 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인 비를 변의 비로 바꾸고 직각삼각형 넓이 공식으로 $k$를 구해 둘레를 계산한다.",
    "level": "중",
    "primaryMethod": "사인법칙으로 세 변을 $3k, 4k, 5k$로 놓고 직각삼각형 넓이 $6k^2=216$에서 $k=6$을 구한다.",
    "decisiveStep": "$3:4:5$에서 직각삼각형임을 확인해 $6k^2=216$을 푸는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 삼각형 넓이",
      "l4": "변의 비와 넓이"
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
        "넓이",
        "비",
        "사인"
      ],
      "goal": [
        "둘레"
      ],
      "method": [
        "사인법칙",
        "피타고라스정리"
      ],
      "condition": [
        "양수"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "한 지점 $\\mathrm{P}$에서 두 조각상 $\\mathrm{A}$, $\\mathrm{B}$까지의 거리와 두 조각상 $\\mathrm{A}$, $\\mathrm{B}$를 바라본 각의 크기를 측정하였더니 $\\overline{\\mathrm{AP}} = 7\\text{m}$, $\\overline{\\mathrm{BP}} = 10\\text{m}$, $\\angle\\mathrm{APB} = 60^\\circ$이었다. 두 조각상 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리는? [4점]",
    "choices": [
      "$\\sqrt{73}\\text{m}$",
      "$\\sqrt{77}\\text{m}$",
      "$\\sqrt{79}\\text{m}$",
      "$9\\text{m}$",
      "$\\sqrt{83}\\text{m}$"
    ],
    "answer": "③",
    "solution": "삼각형 $\\mathrm{PAB}$에서 코사인법칙에 의하여\n$$\\begin{aligned} \\overline{\\mathrm{AB}}^2 &= 7^2 + 10^2 - 2 \\cdot 7 \\cdot 10 \\cos 60^\\circ \\\\ &= 49 + 100 - 70 = 79 \\end{aligned}$$\n따라서 두 조각상 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리는 $\\sqrt{79}\\text{m}$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "TRIANGLE_SAS_DISTANCE_APPLICATION",
      "domain": "[-2, 12]",
      "elements": [
        "삼각형 PAB",
        "AP=7m, BP=10m",
        "끼인각 ∠APB=60° 표식"
      ],
      "reason": "원본에 그림이 포함된 실생활 측량 문항으로 지점 P와 두 조각상 A, B의 거리·각을 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 변과 끼인각을 코사인법칙에 1회 대입하는 계산 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 두 거리와 사잇각을 코사인법칙에 1회 대입해 거리를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "삼각형 $\\mathrm{PAB}$에 코사인법칙 $\\overline{\\mathrm{AB}}^2 = 7^2 + 10^2 - 2\\cdot 7\\cdot 10\\cos 60^\\circ$를 적용한다.",
    "decisiveStep": "$49 + 100 - 70 = 79$에서 $\\sqrt{79}$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "실생활 거리 측정"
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
        "거리",
        "각"
      ],
      "goal": [
        "거리"
      ],
      "method": [
        "코사인법칙"
      ],
      "condition": [
        "끼인각"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "양수 $a,b,c$에 대하여 함수 $y = a\\cos b(x - c) + 2$의 그래프의 최댓값은 $8$, 최솟값은 $-4$이고, 최댓값을 갖는 서로 이웃한 두 점의 $x$좌표는 각각 $\\dfrac{\\pi}{6}$, $\\dfrac{7\\pi}{6}$일 때, $\\dfrac{abc}{\\pi}$의 최솟값은? [4점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "함수의 최댓값이 $8$, 최솟값이 $-4$이고 $a > 0$이므로\n$$a + 2 = 8 \\implies a = 6$$\n최댓값을 갖는 이웃한 두 점의 $x$좌표 차가 주기이므로 주기 $T = \\frac{7\\pi}{6} - \\frac{\\pi}{6} = \\pi$이다.\n$b > 0$이므로 $\\frac{2\\pi}{b} = \\pi \\implies b = 2$이다.\n$x = \\frac{\\pi}{6}$에서 최댓값을 가지므로 $\\cos\\left\\{2\\left(\\frac{\\pi}{6} - c\\right)\\right\\} = 1$, 즉 $c = \\frac{\\pi}{6} + k\\pi$ ($k$는 정수)이다.\n$c > 0$인 최솟값은 $c = \\frac{\\pi}{6}$이므로\n$$\\frac{abc}{\\pi} = \\frac{6 \\cdot 2 \\cdot \\frac{\\pi}{6}}{\\pi} = 2$$",
    "questionPlan": {
      "status": "ADD",
      "kind": "COS_GRAPH_MAX_MIN_PARAMS",
      "domain": "[0, 2pi]",
      "elements": [
        "y = a cos b(x-c) + 2 그래프",
        "최댓값 y=8, 최솟값 y=-4 점선",
        "이웃한 최댓값 x좌표 pi/6, 7pi/6 표시"
      ],
      "reason": "원본에 그래프가 포함된 문항으로 최댓값·최솟값과 이웃한 두 극대점 x좌표를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "그래프에서 읽은 최대·최소·주기·위상 이동으로 미정계수를 구하는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 진폭, 주기, 최소 양의 평행이동량을 모두 읽어 $\\frac{abc}{\\pi}$의 최솟값을 구해야 한다.",
    "level": "중",
    "primaryMethod": "최댓값 $8$에서 $a=6$, 두 극대점 간격 $\\pi$에서 $b=2$, 양수 위상 최소 $c=\\frac{\\pi}{6}$를 구한다.",
    "decisiveStep": "양수 $c$의 최솟값이 첫 양의 극대점 $\\frac{\\pi}{6}$임을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "코사인 미정계수 결정"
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
        "코사인",
        "그래프",
        "최댓값",
        "최솟값"
      ],
      "goal": [
        "최솟값",
        "값"
      ],
      "method": [
        "주기",
        "평행이동"
      ],
      "condition": [
        "양수"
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
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "공차가 $0$이 아닌 등차수열 $\\{a_n\\}$에 대하여 $a_5 - 2a_{14} = a_k - 3a_{18} = 0$일 때, 자연수 $k$의 값은? [4점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "①",
    "solution": "첫째항을 $a$, 공차를 $d$ ($d \\ne 0$)라 하자. $a_5 - 2a_{14} = 0$에서\n$$a + 4d = 2(a + 13d) \\implies a = -22d$$\n이를 $a_k = 3a_{18}$에 대입하면\n$$\\begin{aligned} -22d + (k - 1)d &= 3(-22d + 17d) \\\\ (k - 23)d &= -15d \\end{aligned}$$\n$d \\ne 0$이므로 양변을 $d$로 나누면 $k - 23 = -15 \\implies k = 8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 항 사이 관계식 두 개로부터 항 번호를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a$를 $d$로 소거한 뒤 $d \\ne 0$으로 약분해 $k$를 구하는 계산 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째항을 공차 $d$로 표현한 뒤 $d\\ne 0$ 조건을 이용해 $k$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a_5=2a_{14}$에서 $a=-22d$를 구해 $a_k=3a_{18}$에 대입한 뒤 $d\\ne 0$으로 약분한다.",
    "decisiveStep": "$a=-22d$를 대입해 $(k-23)d=-15d$에서 $k=8$을 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차수열 항 관계식"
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
        "공차"
      ],
      "goal": [
        "항",
        "값"
      ],
      "method": [
        "일반항",
        "소거"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "한 변의 길이가 $1$인 정사각형 모양의 종이가 있다. 첫 번째 시행에서 마주 보는 두 변의 중점을 잇는 선분 두 개로 종이를 네 등분하여 만든 정사각형 네 개 중에서 왼쪽 위의 정사각형을 색칠한다. 두 번째 시행에서 첫 번째 시행 후 남은 오른쪽 아래의 정사각형에서 같은 방법으로 정사각형을 색칠한다. 이와 같은 시행을 반복할 때, $n$번째 시행에서 색칠하는 정사각형의 넓이를 $a_n$이라 하자. 색칠한 정사각형의 넓이의 합 $\\displaystyle\\sum_{k=1}^{n} a_k$가 처음으로 $\\dfrac{85}{256}$보다 커지는 $n$은? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$n$번째 시행에서 색칠하는 정사각형의 넓이는 $a_n = \\left(\\frac{1}{4}\\right)^n$이므로\n$$\\sum_{k=1}^{n} a_k = \\frac{\\frac{1}{4}\\left(1 - \\left(\\frac{1}{4}\\right)^n\\right)}{1 - \\frac{1}{4}} = \\frac{1}{3}\\left(1 - \\frac{1}{4^n}\\right)$$\n- $n = 4$일 때: $\\frac{1}{3}\\left(1 - \\frac{1}{256}\\right) = \\frac{85}{256}$ (크지 않음)\n- $n = 5$일 때: $\\frac{85}{256} + \\frac{1}{1024} > \\frac{85}{256}$\n\n따라서 처음으로 $\\frac{85}{256}$보다 커지는 자연수 $n$은 $5$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "SQUARE_QUADRANT_FRACTAL_FILL",
      "domain": "[0, 1]",
      "elements": [
        "한 변 1인 정사각형",
        "1회차 왼쪽 위 1/4 색칠",
        "2회차 오른쪽 아래의 왼쪽 위 1/16 색칠"
      ],
      "reason": "원본에 그림이 포함된 도형 등비수열 문항으로 정사각형 4등분 반복 색칠 과정을 제시한다.",
      "fillPolicy": "발문이 '색칠한 정사각형'을 직접 지칭하므로 해당 1/4, 1/16 영역만 제한적 채움을 허용한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "첫째항 1/4, 공비 1/4 등비수열 합과 분수 대소 비교만으로 끝나는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 $n=4$에서 정확히 $\\frac{85}{256}$이 되므로 엄격 부등호 조건에 따라 $n=5$를 골라야 한다.",
    "level": "중",
    "primaryMethod": "매 시행 넓이가 $\\frac{1}{4}$배가 되므로 등비수열 합 $\\frac{1}{3}(1-\\frac{1}{4^n}) > \\frac{85}{256}$을 만족하는 최소 $n$을 구한다.",
    "decisiveStep": "$n=4$일 때 합이 정확히 $\\frac{85}{256}$과 같아 등호가 성립하지 않음을 확인하고 $n=5$를 택하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "도형 등비수열 합 부등식"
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
        "정사각형",
        "넓이",
        "등비수열"
      ],
      "goal": [
        "항",
        "값"
      ],
      "method": [
        "등비수열",
        "대소비교"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "공차가 $4$인 등차수열 $\\{a_n\\}$에 대하여 세 항 $a_2$, $a_5$, $a_{14}$가 이 순서대로 등비수열을 이룰 때, $a_{10}$의 값은? [4점]",
    "choices": [
      "$34$",
      "$38$",
      "$42$",
      "$46$",
      "$50$"
    ],
    "answer": "②",
    "solution": "공차가 $4$이므로 $a_5 = a_2 + 12$, $a_{14} = a_2 + 48$이다.\n세 항이 이 순서대로 등비수열을 이루므로 등비중항에 의하여\n$$\\begin{aligned} (a_2 + 12)^2 &= a_2(a_2 + 48) \\\\ a_2^2 + 24a_2 + 144 &= a_2^2 + 48a_2 \\\\ 24a_2 &= 144 \\implies a_2 = 6 \\end{aligned}$$\n따라서 $a_{10} = a_2 + 8 \\times 4 = 6 + 32 = 38$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 세 항이 등비수열을 이룰 때 다른 항을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항 방정식에서 이차항 소거 후 일차방정식 풀이만으로 끝나는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공차를 이용해 세 항을 $a_2$로 나타낸 뒤 등비중항 방정식을 푸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "$a_5=a_2+12, a_{14}=a_2+48$을 등비중항 식 $(a_2+12)^2=a_2(a_2+48)$에 대입해 $a_2=6$을 구한다.",
    "decisiveStep": "등비중항 식에서 $a_2^2$이 소거되어 $a_2=6$을 바로 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등차·등비중항 결합"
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
        "공차",
        "등비수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등비중항",
        "일반항"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_SUM",
    "conceptClusterKey": "H22-A-07-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "$\\displaystyle\\sum_{k=1}^{7} \\left(\\dfrac{k}{k + 1} + \\dfrac{k + 1}{k}\\right) = \\dfrac{a}{8}$일 때, $a$의 값은? [4점]",
    "choices": [
      "$119$",
      "$121$",
      "$123$",
      "$125$",
      "$127$"
    ],
    "answer": "①",
    "solution": "가분수를 대분수 꼴로 변형하면\n$$\\frac{k}{k + 1} + \\frac{k + 1}{k} = \\left(1 - \\frac{1}{k + 1}\\right) + \\left(1 + \\frac{1}{k}\\right) = 2 + \\left(\\frac{1}{k} - \\frac{1}{k + 1}\\right)$$\n따라서\n$$\\begin{aligned} \\sum_{k=1}^{7} \\left(\\frac{k}{k + 1} + \\frac{k + 1}{k}\\right) &= 2 \\times 7 + \\sum_{k=1}^{7} \\left(\\frac{1}{k} - \\frac{1}{k + 1}\\right) \\\\ &= 14 + \\left(1 - \\frac{1}{8}\\right) = 15 - \\frac{1}{8} = \\frac{119}{8} \\end{aligned}$$\n그러므로 $a = 119$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "분수식 수열의 합을 대분수 변형과 망원합으로 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리식 분리 후 상수항 합과 망원합 계산만으로 완결되는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가분수를 분리해 망원합 꼴 $\\frac{1}{k}-\\frac{1}{k+1}$을 스스로 만들어내야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 분수를 $1-\\frac{1}{k+1}$과 $1+\\frac{1}{k}$로 분리해 상수항 $2$와 망원합 $\\frac{1}{k}-\\frac{1}{k+1}$을 더한다.",
    "decisiveStep": "$2 + (\\frac{1}{k}-\\frac{1}{k+1})$로 변형해 망원합을 적용하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "유리식 변형 망원합"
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
        "시그마",
        "분수식"
      ],
      "goal": [
        "수열의합",
        "값"
      ],
      "method": [
        "시그마",
        "망원합"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$0 \\le x < 2\\pi$일 때, 두 부등식<br>$$\\sin x < -\\dfrac{1}{2}, \\quad \\cos x > \\dfrac{\\sqrt{2}}{2}$$<br>을 동시에 만족시키는 $x$의 값의 범위는 $a\\pi < x < b\\pi$이다. $ab$의 값은? [4점]",
    "choices": [
      "$\\dfrac{7}{12}$",
      "$\\dfrac{7}{6}$",
      "$\\dfrac{77}{48}$",
      "$\\dfrac{77}{36}$",
      "$\\dfrac{77}{24}$"
    ],
    "answer": "⑤",
    "solution": "$0 \\le x < 2\\pi$에서 두 부등식을 각각 풀면\n- $\\sin x < -\\frac{1}{2} \\implies \\frac{7\\pi}{6} < x < \\frac{11\\pi}{6}$\n- $\\cos x > \\frac{\\sqrt{2}}{2} \\implies 0 \\le x < \\frac{\\pi}{4}$ 또는 $\\frac{7\\pi}{4} < x < 2\\pi$\n\n두 범위의 공통부분은 $\\frac{7\\pi}{4} < x < \\frac{11\\pi}{6}$이므로 $a = \\frac{7}{4}$, $b = \\frac{11}{6}$이다.\n따라서 $ab = \\frac{7}{4} \\times \\frac{11}{6} = \\frac{77}{24}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 연립 삼각부등식의 공통 해 구간을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_SIMULTANEOUS_INEQUALITIES",
      "domain": "[0, 2pi]",
      "elements": [
        "y=sin x와 y=-1/2 (7pi/6 < x < 11pi/6)",
        "y=cos x와 y=sqrt(2)/2 (0 <= x < pi/4, 7pi/4 < x < 2pi)",
        "공통 구간 (7pi/4, 11pi/6) 강조"
      ],
      "reason": "두 삼각부등식 해 구간의 교집합이 (7pi/4, 11pi/6)임을 그래프로 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 삼각부등식의 해를 모두 구하고 분수 크기 비교로 공통 구간을 정확히 찾아야 한다.",
    "level": "중",
    "primaryMethod": "두 삼각부등식의 해를 각각 구한 뒤 수직선에서 공통부분 $\\frac{7\\pi}{4}<x<\\frac{11\\pi}{6}$을 찾는다.",
    "decisiveStep": "$\\frac{7}{4} > \\frac{7}{6}$과 $\\frac{11}{6} < 2$를 비교해 교집합을 정확히 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각방정식과 삼각부등식",
      "l3": "삼각부등식",
      "l4": "연립 삼각부등식"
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
        "사인",
        "코사인"
      ],
      "goal": [
        "곱",
        "해"
      ],
      "method": [
        "그래프",
        "교집합"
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
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "함수 $y = \\sin\\dfrac{k}{5}x$ ($x > 0$)의 그래프와 직선 $y = a$ ($0 < a < 1$)의 교점의 $x$좌표 중 가장 작은 수를 $\\alpha$, 두 번째로 작은 수를 $\\beta$라 하고, 직선 $y = -a$와의 교점의 $x$좌표 중 가장 작은 수를 $\\gamma$, 두 번째로 작은 수를 $\\delta$라 하자. $\\tan(\\alpha + \\beta + \\gamma + \\delta) = \\sqrt{3}$을 만족시키는 양수 $k$의 최댓값은? [4.3점]",
    "choices": [
      "$15$",
      "$30$",
      "$45$",
      "$60$",
      "$75$"
    ],
    "answer": "④",
    "solution": "함수 $y = \\sin\\frac{k}{5}x$의 주기는 $T = \\frac{2\\pi}{k/5} = \\frac{10\\pi}{k}$이다.\n사인함수의 대칭성에 의하여\n- $\\alpha, \\beta$는 직선 $x = \\frac{T}{4} = \\frac{5\\pi}{2k}$에 대하여 대칭이므로 $\\alpha + \\beta = \\frac{5\\pi}{k}$\n- $\\gamma, \\delta$는 직선 $x = \\frac{3T}{4} = \\frac{15\\pi}{2k}$에 대하여 대칭이므로 $\\gamma + \\delta = \\frac{15\\pi}{k}$\n\n따라서 $\\alpha + \\beta + \\gamma + \\delta = \\frac{20\\pi}{k}$이다.\n$\\tan\\left(\\frac{20\\pi}{k}\\right) = \\sqrt{3}$이고 $k > 0$이므로\n$$\\frac{20\\pi}{k} = \\frac{\\pi}{3} + m\\pi \\quad (m = 0, 1, 2, \\cdots)$$\n$k$가 최대이려면 $\\frac{20\\pi}{k}$가 최소여야 하므로 $m = 0$일 때\n$$\\frac{20\\pi}{k} = \\frac{\\pi}{3} \\implies k = 60$$",
    "questionPlan": {
      "status": "ADD",
      "kind": "SIN_GRAPH_SYMMETRY_ALPHA_BETA_GAMMA_DELTA",
      "domain": "[0, 10pi/k]",
      "elements": [
        "y = sin(k/5 * x) 한 주기 그래프",
        "직선 y=a 교점 α, β 및 직선 y=-a 교점 γ, δ",
        "대칭축 T/4, 3T/4 표시"
      ],
      "reason": "원본에 그림이 포함된 문항으로 사인 그래프와 두 수평선 y=a, y=-a의 교점 α, β, γ, δ를 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SIN_GRAPH_SYMMETRY_ALPHA_BETA_GAMMA_DELTA",
      "domain": "[0, 10pi/k]",
      "elements": [
        "대칭축 x=5pi/(2k), x=15pi/(2k)",
        "α+β=5pi/k, γ+δ=15pi/k 관계"
      ],
      "reason": "그래프의 선대칭성을 이용해 네 교점 좌표의 합이 20pi/k임을 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 선대칭성으로 네 교점의 합을 $k$로 표현한 뒤 탄젠트 방정식의 최소 양수 해에서 최대 $k$를 구해야 한다.",
    "level": "상",
    "primaryMethod": "사인 그래프의 대칭성으로 $\\alpha+\\beta=\\frac{5\\pi}{k}$, $\\gamma+\\delta=\\frac{15\\pi}{k}$를 구하고 $\\tan(\\frac{20\\pi}{k})=\\sqrt{3}$에서 최소 양각 $\\frac{\\pi}{3}$을 택한다.",
    "decisiveStep": "대칭축을 이용해 네 근의 합 $\\frac{20\\pi}{k}$를 구하고 $m=0$일 때 $k$가 최대임을 판정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "사인 그래프 대칭성과 삼각방정식"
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
        "사인",
        "직선",
        "교점"
      ],
      "goal": [
        "최댓값",
        "값"
      ],
      "method": [
        "대칭성",
        "주기",
        "탄젠트"
      ],
      "condition": [
        "양수"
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "선분 $\\mathrm{AB}$를 지름으로 하는 반원의 호 $\\mathrm{AB}$ 위의 점 $\\mathrm{C}$에 대하여 호 $\\mathrm{BC}$의 사등분점 중 점 $\\mathrm{B}$에 가장 가까운 점을 $\\mathrm{D}$라 하고, 호 $\\mathrm{CD}$를 이등분하는 점을 $\\mathrm{E}$라 하자. $\\angle\\mathrm{BAC} = \\dfrac{\\pi}{3}$이고 $\\overline{\\mathrm{CD}}^2 = \\overline{\\mathrm{CE}}^2 + 16\\sqrt{2}$일 때, $\\overline{\\mathrm{BC}}^2$의 값은? [4.8점]",
    "choices": [
      "$36$",
      "$48$",
      "$54$",
      "$64$",
      "$72$"
    ],
    "answer": "②",
    "solution": "반원의 중심을 $\\mathrm{O}$, 반지름의 길이를 $R$이라 하자.\n원주각 $\\angle\\mathrm{BAC} = \\frac{\\pi}{3}$이므로 호 $\\mathrm{BC}$에 대한 중심각은 $\\angle\\mathrm{BOC} = \\frac{2\\pi}{3}$이다.\n점 $\\mathrm{D}$는 호 $\\mathrm{BC}$의 사등분점 중 $\\mathrm{B}$에 가장 가까운 점이므로\n$$\\angle\\mathrm{BOD} = \\frac{1}{4} \\cdot \\frac{2\\pi}{3} = \\frac{\\pi}{6}, \\quad \\angle\\mathrm{COD} = \\frac{2\\pi}{3} - \\frac{\\pi}{6} = \\frac{\\pi}{2}$$\n점 $\\mathrm{E}$는 호 $\\mathrm{CD}$의 중점이므로 $\\angle\\mathrm{COE} = \\frac{\\pi}{4}$이다.\n두 이등변삼각형 $\\triangle\\mathrm{OCD}$, $\\triangle\\mathrm{OCE}$에 코사인법칙을 적용하면\n$$\\begin{aligned} \\overline{\\mathrm{CD}}^2 &= R^2 + R^2 - 2R^2\\cos\\frac{\\pi}{2} = 2R^2 \\\\ \\overline{\\mathrm{CE}}^2 &= R^2 + R^2 - 2R^2\\cos\\frac{\\pi}{4} = (2 - \\sqrt{2})R^2 \\end{aligned}$$\n$\\overline{\\mathrm{CD}}^2 - \\overline{\\mathrm{CE}}^2 = 16\\sqrt{2}$이므로\n$$\\sqrt{2}R^2 = 16\\sqrt{2} \\implies R^2 = 16$$\n한편 $\\triangle\\mathrm{OBC}$에서 $\\angle\\mathrm{BOC} = \\frac{2\\pi}{3}$이므로\n$$\\overline{\\mathrm{BC}}^2 = R^2 + R^2 - 2R^2\\cos\\frac{2\\pi}{3} = 3R^2 = 3 \\times 16 = 48$$",
    "questionPlan": {
      "status": "ADD",
      "kind": "SEMICIRCLE_ARC_SUBDIVISION_CHORDS",
      "domain": "[-5, 5]",
      "elements": [
        "AB 지름 반원, 중심 O",
        "호 AB 위 점 C (∠BAC=pi/3)",
        "호 BC 사등분점 D, 호 CD 이등분점 E",
        "현 CD, CE, BC"
      ],
      "reason": "원본에 그림이 포함된 문항으로 반원 위의 호 분할점 D, E와 현들을 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SEMICIRCLE_ARC_SUBDIVISION_CHORDS",
      "domain": "[-5, 5]",
      "elements": [
        "중심각 표식 ∠BOC=2pi/3, ∠COD=pi/2, ∠COE=pi/4",
        "반지름 OC, OD, OE 연결"
      ],
      "reason": "중심각이 2pi/3, pi/2, pi/4로 분할됨을 보조선으로 표시해 코사인법칙 적용을 시각화한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각을 중심각으로 전환하고 호 분할 중심각과 코사인법칙을 결합해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "원주각 $\\frac{\\pi}{3}$에서 중심각 $\\angle\\mathrm{BOC}=\\frac{2\\pi}{3}$를 구해 $\\angle\\mathrm{COD}=\\frac{\\pi}{2}, \\angle\\mathrm{COE}=\\frac{\\pi}{4}$를 얻고 코사인법칙으로 $R^2=16$을 구한다.",
    "decisiveStep": "호 분할 비율로 중심각 $\\frac{\\pi}{2}, \\frac{\\pi}{4}$를 찾아 $\\overline{\\mathrm{CD}}^2-\\overline{\\mathrm{CE}}^2=\\sqrt{2}R^2$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "원주각·중심각 분할과 현 길이"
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
        "각"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "원주각",
        "중심각",
        "코사인법칙"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "$1$이 아닌 양의 실수 $a$, $b$, $c$가 순서대로 등비수열을 이룰 때, $\\langle$보기$\\rangle$에서 항상 옳은 것만을 모두 고른 것은? [4.7점]<br><div class=\"note-box\">㉠ $b$를 고정하면 $a + c$의 최솟값은 $2b$이다.<br>㉡ $\\log_7 a$, $\\log_7 b$, $\\log_7 c$는 순서대로 등차수열을 이룬다.<br>㉢ $\\log_a x = \\log_b y = \\log_c z = 4$이면, $x$, $y$, $z$는 순서대로 등비수열을 이룬다.</div>",
    "choices": [
      "㉠",
      "㉡, ㉢",
      "㉠, ㉡",
      "㉠, ㉢",
      "㉠, ㉡, ㉢"
    ],
    "answer": "⑤",
    "solution": "$a, b, c$가 이 순서대로 등비수열을 이루므로 $b^2 = ac$이다.\n- ㉠ $a > 0, c > 0$이므로 산술·기하평균의 관계에 의해 $a + c \\ge 2\\sqrt{ac} = 2\\sqrt{b^2} = 2b$ (단, 등호는 $a = c$일 때 성립). 따라서 최솟값은 $2b$이다. (참)\n- ㉡ $2\\log_7 b = \\log_7 b^2 = \\log_7(ac) = \\log_7 a + \\log_7 c$이므로 등차중항이 성립해 순서대로 등차수열을 이룬다. (참)\n- ㉢ $x = a^4, y = b^4, z = c^4$이므로 $y^2 = b^8 = (b^2)^4 = (ac)^4 = a^4 c^4 = xz$가 성립하여 $x, y, z$는 순서대로 등비수열을 이룬다. (참)\n\n따라서 옳은 것은 ㉠, ㉡, ㉢이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열과 산술기하·로그·거듭제곱의 성질을 판별하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항 $b^2=ac$를 각 보기에 대입해 대수적으로 검증하는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등비중항 성질과 로그·산술기하 부등식을 결합해 세 명제의 참·거짓을 판별해야 한다.",
    "level": "중",
    "primaryMethod": "등비중항 $b^2=ac$를 이용해 산술·기하평균(㉠), 로그 등차중항(㉡), 거듭제곱 등비중항(㉢)을 각각 검증한다.",
    "decisiveStep": "로그를 취하면 등비수열이 등차수열이 되고, 같은 지수 $4$제곱을 해도 등비수열이 유지됨을 확인하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비수열과 로그·부등식 진위"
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
        "실수",
        "로그"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "등비중항",
        "산술기하평균"
      ],
      "condition": [
        "양수"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "첫째항이 $5$이고 공비가 음수인 등비수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하고, 수열 $\\{(a_n)^2\\}$의 첫째항부터 제$n$항까지의 합을 $T_n$이라 하자. $T_4 = 375$일 때, $S_4 = p + q\\sqrt{r}$이다. $\\dfrac{p}{q} + r$의 값을 구하면? (단, $p, q$는 유리수이고 $r$은 $2$ 이상의 자연수 중 최솟값이다.) [4.3점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "등비수열 $\\{a_n\\}$의 공비를 $r_0$ ($r_0 < 0$)이라 하면 수열 $\\{(a_n)^2\\}$은 첫째항이 $5^2 = 25$, 공비가 $r_0^2$인 등비수열이다.\n$T_4 = 375$이므로\n$$25(1 + r_0^2 + r_0^4 + r_0^6) = 375 \\implies 1 + r_0^2 + r_0^4 + r_0^6 = 15$$\n$t = r_0^2$ ($t > 0$)이라 하면 $(t - 2)(t^2 + 3t + 7) = 0$이므로 $t = 2$, 즉 $r_0 = -\\sqrt{2}$이다.\n따라서\n$$S_4 = 5(1 + r_0 + r_0^2 + r_0^3) = 5(1 - \\sqrt{2} + 2 - 2\\sqrt{2}) = 15 - 15\\sqrt{2}$$\n그러므로 $p = 15$, $q = -15$, $r = 2$이고\n$$\\frac{p}{q} + r = \\frac{15}{-15} + 2 = -1 + 2 = 1$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 수열의 합 조건으로 음의 공비를 구해 원래 등비수열의 합을 계산하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "고차방정식 인수분해로 $r_0=-\\sqrt{2}$를 구해 $S_4$를 전개하는 문항이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱 수열 합 방정식의 실근을 구하고 음수 공비로 무리수 합의 계수를 분리해야 한다.",
    "level": "중",
    "primaryMethod": "$T_4=25(1+r_0^2+r_0^4+r_0^6)=375$에서 양의 실근 $r_0^2=2$와 음의 공비 $r_0=-\\sqrt{2}$를 구해 $S_4$를 계산한다.",
    "decisiveStep": "$1+t+t^2+t^3=15$를 인수분해해 유일한 양수 $t=2$, 즉 $r_0=-\\sqrt{2}$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "제곱 수열 합과 무리수 공비"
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
        "수열의합"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "인수분해",
        "공비"
      ],
      "condition": [
        "음수",
        "유리수"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_SUM",
    "conceptClusterKey": "H22-A-07-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "다음 조건을 만족시키는 모든 수열 $\\{a_n\\}$에 대하여 $|a_5|$의 최댓값과 최솟값을 각각 $M$, $m$이라 할 때, $\\dfrac{M}{m}$의 값은? [4.4점]<br><div class=\"note-box\">(가) $a_2 = 16$, $a_3 \\times a_4 > 0$<br>(나) $2$ 이상의 모든 자연수 $n$에 대하여 $\\displaystyle\\sum_{k=1}^{n} a_k = 3|a_n|$이다.</div>",
    "choices": [
      "$2$",
      "$4$",
      "$8$",
      "$16$",
      "$32$"
    ],
    "answer": "③",
    "solution": "$n \\ge 3$인 자연수 $n$에 대하여 $S_n = \\sum_{k=1}^n a_k$라 하면\n$$a_n = S_n - S_{n-1} = 3|a_n| - 3|a_{n-1}|$$\n- $a_n > 0$일 때: $a_n = 3a_n - 3|a_{n-1}| \\implies |a_n| = \\frac{3}{2}|a_{n-1}|$\n- $a_n < 0$일 때: $a_n = -3a_n - 3|a_{n-1}| \\implies |a_n| = \\frac{3}{4}|a_{n-1}|$\n\n(참고: $a_n = 0$이면 $|a_{n-1}| = 0$이 되어 $a_2 = 16$에 모순이므로 $a_n \\ne 0$이다.)\n$a_2 = 16$에서 $|a_2| = 16$이므로 각 단계마다 $|a_n|$은 이전 항 절댓값의 $\\frac{3}{2}$배 또는 $\\frac{3}{4}$배가 된다.\n- $a_3, a_4, a_5$가 모두 양수일 때 최댓값 $M = 16 \\times \\left(\\frac{3}{2}\\right)^3 = 54$\n- $a_3, a_4, a_5$가 모두 음수일 때 ($a_3 a_4 > 0$ 충족) 최솟값 $m = 16 \\times \\left(\\frac{3}{4}\\right)^3 = \\frac{27}{4}$\n\n따라서 $\\frac{M}{m} = \\left(\\frac{3/2}{3/4}\\right)^3 = 2^3 = 8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합과 절댓값의 관계식에서 부호 분기로 항의 절댓값 최댓값·최솟값 비를 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차분 식 $a_n=3|a_n|-3|a_{n-1}|$의 양·음수 분기 비율 도출만으로 완결되는 문항이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 절댓값 관계식의 차분에서 부호별 두 가지 비율을 도출하고 부호 조건을 검증해야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$a_n = 3|a_n| - 3|a_{n-1}|$에서 $a_n$의 부호에 따라 절댓값 공비가 $\\frac{3}{2}$ 또는 $\\frac{3}{4}$임을 구한다.",
    "decisiveStep": "모든 단계에서 $a_3 a_4 > 0$을 만족하며 $\\frac{3}{2}$배와 $\\frac{3}{4}$배가 가능함을 확인하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "절댓값 포함 합 관계식 추론"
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
        "수열의합",
        "절댓값"
      ],
      "goal": [
        "비",
        "최댓값",
        "최솟값"
      ],
      "method": [
        "일반항",
        "경우분류"
      ],
      "condition": [
        "부호"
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
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "※ 다음 조건을 만족시키는 두 실수 $\\alpha$, $\\beta$에 대하여 $\\dfrac{12}{\\pi}(\\beta - \\alpha)$의 최댓값을 구하려고 한다. 다음 물음에 답하시오. (총 10점)<br><br>$0 \\le x < 2\\pi$에서 함수<br>$$f(x) = \\cos^2\\left(\\dfrac{5}{4}\\pi - 2x\\right) + \\cos\\left(2x - \\dfrac{3}{4}\\pi\\right) - 1$$<br>은 $x = \\alpha$일 때 최댓값을 갖고, $x = \\beta$일 때 최솟값을 갖는다.<br><br>(1) $\\sin\\left(2x - \\dfrac{\\pi}{4}\\right)$를 $t$로 치환하여 함수 $f(x)$를 $t$에 대한 함수 $g(t)$로 나타내시오. (단, $t$의 범위도 함께 나타내시오.) [4점]<br>(2) $\\alpha$의 최솟값과 $\\beta$의 최댓값을 각각 구하시오. [4점]<br>(3) $\\dfrac{12}{\\pi}(\\beta - \\alpha)$의 최댓값을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $g(t) = -t^2 + t$ (단, $-1 \\le t \\le 1$)  (2) $\\alpha$의 최솟값: $\\dfrac{5\\pi}{24}$, $\\beta$의 최댓값: $\\dfrac{15\\pi}{8}$  (3) $20$",
    "solution": "(1) $\\frac{5}{4}\\pi - 2x = \\pi - \\left(2x - \\frac{\\pi}{4}\\right)$, $2x - \\frac{3}{4}\\pi = \\left(2x - \\frac{\\pi}{4}\\right) - \\frac{\\pi}{2}$이므로\n$$\\cos\\left(\\frac{5}{4}\\pi - 2x\\right) = -\\cos\\left(2x - \\frac{\\pi}{4}\\right), \\quad \\cos\\left(2x - \\frac{3}{4}\\pi\\right) = \\sin\\left(2x - \\frac{\\pi}{4}\\right)$$\n따라서 $t = \\sin\\left(2x - \\frac{\\pi}{4}\\right)$라 놓으면 $0 \\le x < 2\\pi$에서 $-\\frac{\\pi}{4} \\le 2x - \\frac{\\pi}{4} < \\frac{15}{4}\\pi$이므로 $-1 \\le t \\le 1$이고\n$$g(t) = 1 - t^2 + t - 1 = -t^2 + t \\quad (-1 \\le t \\le 1)$$\n\n(2) $g(t) = -\\left(t - \\frac{1}{2}\\right)^2 + \\frac{1}{4}$ ($-1 \\le t \\le 1$)이므로\n- 최댓값은 $t = \\frac{1}{2}$일 때: $\\sin\\left(2x - \\frac{\\pi}{4}\\right) = \\frac{1}{2}$에서 가장 작은 $x$는 $2x - \\frac{\\pi}{4} = \\frac{\\pi}{6} \\implies \\alpha_{\\min} = \\frac{5\\pi}{24}$\n- 최솟값은 $t = -1$일 때: $\\sin\\left(2x - \\frac{\\pi}{4}\\right) = -1$에서 $-\\frac{\\pi}{4} \\le 2x - \\frac{\\pi}{4} < \\frac{15\\pi}{4}$ 안의 가장 큰 각은 $\\frac{7\\pi}{2}$이므로 $2x - \\frac{\\pi}{4} = \\frac{7\\pi}{2} \\implies \\beta_{\\max} = \\frac{15\\pi}{8}$\n\n(3) $\\beta - \\alpha$의 최댓값은 $\\beta_{\\max} - \\alpha_{\\min} = \\frac{15\\pi}{8} - \\frac{5\\pi}{24} = \\frac{40\\pi}{24} = \\frac{5\\pi}{3}$이므로\n$$\\frac{12}{\\pi}(\\beta - \\alpha)_{\\max} = \\frac{12}{\\pi} \\cdot \\frac{5\\pi}{3} = 20$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 각 변환 후 이차함수 치환 최대·최소를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환, 치환 범위 확인, 이차함수 꼭짓점·양끝값 판별만으로 완결되는 서술형 문항이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환, 치환 범위 확인, 삼각방정식의 최소·최대 해 구하기를 단계별로 서술해야 한다.",
    "level": "상",
    "primaryMethod": "각 변환으로 $t=\\sin(2x-\\frac{\\pi}{4})$에 대한 이차함수 $g(t)=-t^2+t$를 세워 최대·최소 $x$좌표의 양 끝값을 구한다.",
    "decisiveStep": "$0\\le x<2\\pi$에서 $2x-\\frac{\\pi}{4}$의 범위를 구해 $\\alpha$ 최솟값과 $\\beta$ 최댓값을 각각 푸는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 최대·최소",
      "l4": "치환형 이차 삼각함수 최대·최소"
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
        "구간",
        "최댓값",
        "최솟값"
      ],
      "goal": [
        "함수식",
        "최솟값",
        "최댓값"
      ],
      "method": [
        "치환",
        "삼각함수의성질",
        "삼각방정식"
      ],
      "condition": [
        "범위"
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "다항식 $P(x) = x^{11} + x^{10} + \\cdots + x^2 + x + 1$을 $x - 2$로 나눈 몫을 $Q(x)$라 할 때, $Q(x)$를 $x - 1$로 나눈 나머지를 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$4083$",
    "solution": "다항식 $P(x) = \\sum_{k=0}^{11} x^k$를 $x - 2$로 나눈 몫이 $Q(x)$이므로 나머지정리에 의해\n$$P(x) = (x - 2)Q(x) + P(2)$$\n등비수열의 합 공식에 의하여\n$$P(2) = 1 + 2 + 2^2 + \\cdots + 2^{11} = \\frac{2^{12} - 1}{2 - 1} = 4096 - 1 = 4095$$\n또한 $P(1) = 1 + 1 + \\cdots + 1 = 12$이다.\n$Q(x)$를 $x - 1$로 나눈 나머지는 $Q(1)$이므로 위 항등식에 $x = 1$을 대입하면\n$$P(1) = (1 - 2)Q(1) + P(2) \\implies 12 = -Q(1) + 4095 \\implies Q(1) = 4083$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 합으로 나타나는 다항식의 나눗셈 몫 함숫값을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 항등식에 $x=2, x=1$을 대입하는 계산만으로 끝나는 서술형 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등비수열 합 공식을 이용해 $P(2)$를 구하고 항등식 수치대입으로 $Q(1)$을 구하는 서술형이다.",
    "level": "중",
    "primaryMethod": "나눗셈 항등식 $P(x)=(x-2)Q(x)+P(2)$에서 $P(2)=2^{12}-1$을 등비수열 합으로 구한 뒤 $x=1$을 대입한다.",
    "decisiveStep": "등비수열 합으로 $P(2)=4095$를 구하고 $x=1$ 대입으로 $Q(1)$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "등비수열 합과 나머지정리"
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
        "다항식",
        "등비수열",
        "나머지"
      ],
      "goal": [
        "나머지"
      ],
      "method": [
        "등비수열",
        "나머지정리"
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_SUM",
    "conceptClusterKey": "H22-A-07-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "모든 자연수 $n$에 대하여 등식<br>$$1 \\times (n + 3) + 2 \\times (n + 2) + 3 \\times (n + 1) + \\cdots + n \\times 4 = \\dfrac{n(n + a)(n + b)}{6}$$<br>이 성립할 때, 상수 $a$, $b$를 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$a = 1,\\ b = 11$ 또는 $a = 11,\\ b = 1$",
    "solution": "주어진 좌변을 합의 기호 $\\sum$로 나타내면 제$k$항은 $k(n + 4 - k)$이므로\n$$\\begin{aligned} \\sum_{k=1}^{n} k(n + 4 - k) &= (n + 4)\\sum_{k=1}^{n} k - \\sum_{k=1}^{n} k^2 \\\\ &= (n + 4) \\cdot \\frac{n(n + 1)}{2} - \\frac{n(n + 1)(2n + 1)}{6} \\\\ &= \\frac{n(n + 1)}{6}\\{3(n + 4) - (2n + 1)\\} \\\\ &= \\frac{n(n + 1)(n + 11)}{6} \\end{aligned}$$\n따라서 상수 $a, b$는 $a = 1, b = 11$ 또는 $a = 11, b = 1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수열의 합을 시그마 공식으로 정리해 항등식의 미정계수를 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱 합 공식 대입과 공통인수 인수분해만으로 완결되는 서술형 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "규칙을 시그마 식으로 세우고 자연수 합·제곱합 공식을 공통인수로 인수분해해야 한다.",
    "level": "중",
    "primaryMethod": "일반항 $k(n+4-k)$를 $\\sum_{k=1}^n$으로 전개해 $n(n+1)/6$으로 묶어 인수분해한다.",
    "decisiveStep": "$\\frac{n(n+1)}{6}\\{3(n+4)-(2n+1)\\}$로 공통인수를 묶어 $n+11$을 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "자연수 거듭제곱 합 인수분해"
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
        "수열의합",
        "등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "시그마",
        "인수분해"
      ],
      "condition": [
        "항등식"
      ]
    },
    "hold": ""
  }
];
