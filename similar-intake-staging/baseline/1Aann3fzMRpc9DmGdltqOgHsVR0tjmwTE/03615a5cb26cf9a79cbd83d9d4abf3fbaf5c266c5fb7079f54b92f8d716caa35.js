window.examTitle = "22_순천고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "22_순천고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "22_순천고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/22_순천고_1학기_기말_고2_수학I.js",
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
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "함수 $y = \\cos x$의 그래프를 $x$축에 대하여 대칭이동한 후, $x$축의 방향으로 $\\dfrac{\\pi}{2}$만큼 평행이동한 함수의 그래프는?",
    "choices": [
      "$y = \\cos x$",
      "$y = -\\cos x$",
      "$y = -\\sin x$",
      "$y = \\sin x$",
      "$y = \\sin 2x$"
    ],
    "answer": "③",
    "solution": "함수 $y = \\cos x$의 그래프를 $x$축에 대하여 대칭이동하면\n$$y = -\\cos x$$\n다시 $x$축의 방향으로 $\\dfrac{\\pi}{2}$만큼 평행이동하면\n$$y = -\\cos\\left(x - \\dfrac{\\pi}{2}\\right) = -\\cos\\left(\\dfrac{\\pi}{2} - x\\right) = -\\sin x$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 삼각함수의 대칭·평행이동 식 변환 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 및 평행이동 후 각변환 공식으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$-\\cos\\left(x - \\frac{\\pi}{2}\\right) = -\\sin x$로 변환하는 단계",
    "level": "하",
    "primaryMethod": "$x$축 대칭이동($y \\to -y$) 후 $x$축 방향 $\\frac{\\pi}{2}$ 평행이동($x \\to x-\\frac{\\pi}{2}$)을 적용한다.",
    "decisiveStep": "$-\\cos\\left(x - \\frac{\\pi}{2}\\right) = -\\sin x$로 변환하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "대칭·평행이동"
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
        "그래프"
      ],
      "goal": [
        "함수식"
      ],
      "method": [
        "대칭이동",
        "평행이동",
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
    "content": "삼각형 $\\mathrm{ABC}$에서 $A = 45^\\circ$, $B = 60^\\circ$, $a = 3\\sqrt{2}$일 때, $b$의 값은?",
    "choices": [
      "$3$",
      "$2\\sqrt{3}$",
      "$3\\sqrt{2}$",
      "$4$",
      "$3\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "사인법칙에 의하여\n$$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} \\implies b = a \\cdot \\dfrac{\\sin 60^\\circ}{\\sin 45^\\circ}$$\n$$b = 3\\sqrt{2} \\cdot \\dfrac{\\frac{\\sqrt{3}}{2}}{\\frac{\\sqrt{2}}{2}} = 3\\sqrt{2} \\cdot \\dfrac{\\sqrt{3}}{\\sqrt{2}} = 3\\sqrt{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 사인법칙 변 길이 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 비례식 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각 삼각비 $\\sin 60^\\circ, \\sin 45^\\circ$를 대입해 $b=3\\sqrt{3}$을 얻는 단계",
    "level": "하",
    "primaryMethod": "사인법칙 $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$에 각과 변의 길이를 대입한다.",
    "decisiveStep": "특수각 삼각비 $\\sin 60^\\circ, \\sin 45^\\circ$를 대입해 $b=3\\sqrt{3}$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "변·각 계산"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 3.3,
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
    "content": "등차수열 $\\{a_n\\}$에서 $a_2 = 5$, $a_8 - a_5 = 12$일 때, $a_{11}$의 값은?",
    "choices": [
      "$41$",
      "$39$",
      "$37$",
      "$35$",
      "$33$"
    ],
    "answer": "①",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$라 하면\n$$a_8 - a_5 = 3d = 12 \\implies d = 4$$\n따라서 제$11$항은\n$$a_{11} = a_2 + 9d = 5 + 9 \\times 4 = 41$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열 일반항 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 항의 차로 공차를 구한 뒤 $a_{11}$을 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공차 $d = 4$를 구하고 $a_{11} = 5 + 36 = 41$을 얻는 단계",
    "level": "하",
    "primaryMethod": "$a_8 - a_5 = 3d$에서 공차 $d=4$를 구해 $a_{11} = a_2 + 9d$를 계산한다.",
    "decisiveStep": "공차 $d = 4$를 구하고 $a_{11} = 5 + 36 = 41$을 얻는 단계",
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
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "세 수 $x - 3$, $x + 1$, $2x + 3$이 이 순서대로 등비수열을 이룰 때, 모든 실수 $x$의 값의 합은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "세 수 $x - 3$, $x + 1$, $2x + 3$이 등비수열을 이루므로 등비중항에 의하여\n$$(x + 1)^2 = (x - 3)(2x + 3)$$\n$$x^2 + 2x + 1 = 2x^2 - 3x - 9 \\implies x^2 - 5x - 10 = 0$$\n판별식 $D = (-5)^2 - 4(1)(-10) = 65 > 0$이므로 서로 다른 두 실근을 갖는다.\n근과 계수의 관계에 의하여 모든 실수 $x$의 값의 합은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등비중항 이차방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항 방정식 정리 후 근과 계수의 관계로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 $D > 0$ 확인 후 두 근의 합 $5$를 구하는 단계",
    "level": "중하",
    "primaryMethod": "등비중항 공식 $(x+1)^2 = (x-3)(2x+3)$을 전개해 근과 계수의 관계를 적용한다.",
    "decisiveStep": "판별식 $D > 0$ 확인 후 두 근의 합 $5$를 구하는 단계",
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
        "등비수열"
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
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "모든 항이 양수인 등비수열 $\\{a_n\\}$에서 첫째항이 $2$이고 제$3$항이 $18$일 때, 첫째항부터 제$5$항까지의 합은?",
    "choices": [
      "$220$",
      "$242$",
      "$264$",
      "$286$",
      "$308$"
    ],
    "answer": "②",
    "solution": "공비를 $r$($r > 0$)이라 하면 $a_3 = a_1 r^2 = 2r^2 = 18$이므로 $r^2 = 9$, 즉 $r = 3$이다.\n따라서 첫째항부터 제$5$항까지의 합은\n$$S_5 = \\dfrac{2(3^5 - 1)}{3 - 1} = 3^5 - 1 = 243 - 1 = 242$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등비수열의 합 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공비 $r=3$을 구해 등비수열의 합 공식에 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$r > 0$ 조건으로 $r = 3$을 확정해 $S_5 = 242$를 계산하는 단계",
    "level": "하",
    "primaryMethod": "$a_3 = a_1 r^2$에서 공비 $r=3$을 구한 뒤 합 공식에 대입한다.",
    "decisiveStep": "$r > 0$ 조건으로 $r = 3$을 확정해 $S_5 = 242$를 계산하는 단계",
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
        "수열의합"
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
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "$\\displaystyle\\sum_{k=1}^{4} k(k + 1)(k + 3)$의 값은?",
    "choices": [
      "$210$",
      "$230$",
      "$250$",
      "$270$",
      "$290$"
    ],
    "answer": "③",
    "solution": "일반항을 전개하면 $k(k + 1)(k + 3) = k^3 + 4k^2 + 3k$이므로\n$$\\sum_{k=1}^{4}(k^3 + 4k^2 + 3k) = \\left(\\dfrac{4 \\times 5}{2}\\right)^2 + 4 \\cdot \\dfrac{4 \\times 5 \\times 9}{6} + 3 \\cdot \\dfrac{4 \\times 5}{2}$$\n$$= 100 + 120 + 30 = 250$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 거듭제곱의 합 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 후 자연수의 거듭제곱의 합 공식 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 항의 거듭제곱 합 $100, 120, 30$을 정확히 합산하는 단계",
    "level": "하",
    "primaryMethod": "다항식을 전개한 뒤 $\\sum k^3, \\sum k^2, \\sum k$ 공식을 적용한다.",
    "decisiveStep": "세 항의 거듭제곱 합 $100, 120, 30$을 정확히 합산하는 단계",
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
        "시그마"
      ],
      "goal": [
        "수열의합"
      ],
      "method": [
        "거듭제곱합",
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
    "points": 3.9,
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
    "content": "$-\\dfrac{\\pi}{2} < x < \\dfrac{\\pi}{2}$일 때, 부등식 $-\\dfrac{\\sqrt{3}}{3} \\le \\tan x \\le \\sqrt{3}$의 해는 $a\\pi \\le x \\le b\\pi$이다. 이때 $b - a$의 값은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{6}$"
    ],
    "answer": "①",
    "solution": "$-\\dfrac{\\pi}{2} < x < \\dfrac{\\pi}{2}$에서 함수 $y = \\tan x$는 증가함수이고,\n$\\tan\\left(-\\dfrac{\\pi}{6}\\right) = -\\dfrac{\\sqrt{3}}{3}$, $\\tan\\dfrac{\\pi}{3} = \\sqrt{3}$이므로 주어진 부등식의 해는\n$$-\\dfrac{\\pi}{6} \\le x \\le \\dfrac{\\pi}{3}$$\n따라서 $a = -\\dfrac{1}{6}$, $b = \\dfrac{1}{3}$이므로 $b - a = \\dfrac{1}{3} - \\left(-\\dfrac{1}{6}\\right) = \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 탄젠트 부등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 구간에서 탄젠트함수의 증가성과 특수각 경계만으로 해결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a = -\\frac{1}{6}, b = \\frac{1}{3}$에서 $b - a = \\frac{1}{2}$을 계산하는 단계",
    "level": "중하",
    "primaryMethod": "$\\tan x$의 증가성을 이용해 경계각 $-\\frac{\\pi}{6}, \\frac{\\pi}{3}$을 구한다.",
    "decisiveStep": "$a = -\\frac{1}{6}, b = \\frac{1}{3}$에서 $b - a = \\frac{1}{2}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "탄젠트 부등식"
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
        "삼각부등식"
      ],
      "goal": [
        "값"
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
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "함수 $f(x) = \\tan 2x$에 대한 설명으로 <보기>에서 옳은 것의 개수는?\n<br>\n<b>&lt;보 기&gt;</b><br>\nㄱ. 정의역은 실수 전체의 집합이다.<br>\nㄴ. 치역은 실수 전체의 집합이다.<br>\nㄷ. 그래프는 $y$축에 대하여 대칭이다.<br>\nㄹ. 정의역에 속하는 모든 실수 $x$에 대하여 $f\\left(x + \\dfrac{\\pi}{2}\\right) = f(x)$이다.<br>\nㅁ. 점근선의 방정식은 $x = n\\pi + \\dfrac{\\pi}{4}$($n$은 정수)이다.",
    "choices": [
      "$0$개",
      "$1$개",
      "$3$개",
      "$4$개",
      "$2$개"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $\\tan 2x$는 $2x = n\\pi + \\dfrac{\\pi}{2}$, 즉 $x = \\dfrac{n\\pi}{2} + \\dfrac{\\pi}{4}$($n$은 정수)에서 정의되지 않으므로 거짓이다.<br>\nㄴ. 탄젠트함수의 치역은 실수 전체의 집합이므로 참이다.<br>\nㄷ. $f(-x) = \\tan(-2x) = -\\tan 2x = -f(x)$이므로 원점에 대하여 대칭이다. 따라서 거짓이다.<br>\nㄹ. $f(x) = \\tan 2x$의 주기는 $\\dfrac{\\pi}{2}$이므로 $f\\left(x + \\dfrac{\\pi}{2}\\right) = f(x)$는 참이다.<br>\nㅁ. 점근선의 방정식은 $x = \\dfrac{n\\pi}{2} + \\dfrac{\\pi}{4}$($n$은 정수)이므로 거짓이다.<br>\n따라서 옳은 것은 ㄴ, ㄹ의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트함수의 성질 참·거짓 판별 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의역·치역·대칭성·주기·점근선의 기본 성질 점검으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㅁ의 점근선 주기 계수($n\\pi$가 아니라 $\\frac{n\\pi}{2}$) 오류를 정확히 가려내는 단계",
    "level": "중",
    "primaryMethod": "$f(x)=\\tan 2x$의 주기 $\\frac{\\pi}{2}$와 점근선 $x=\\frac{n\\pi}{2}+\\frac{\\pi}{4}$를 기준으로 각 보기를 판별한다.",
    "decisiveStep": "ㅁ의 점근선 주기 계수($n\\pi$가 아니라 $\\frac{n\\pi}{2}$) 오류를 정확히 가려내는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "탄젠트함수의 성질"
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
        "그래프"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "경우분류"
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
    "content": "$0 \\le x < 2\\pi$일 때, 방정식\n$$\\cos\\left(\\dfrac{\\pi}{2} - x\\right) + \\cos(\\pi + x) = \\sin(\\pi + x) - \\sin\\left(\\dfrac{\\pi}{2} + x\\right)$$\n를 만족시키는 모든 실수 $x$의 값의 합은?",
    "choices": [
      "$\\dfrac{\\pi}{2}$",
      "$\\pi$",
      "$\\dfrac{3\\pi}{2}$",
      "$2\\pi$",
      "$\\dfrac{5\\pi}{2}$"
    ],
    "answer": "②",
    "solution": "삼각함수의 성질에 의하여\n$$\\cos\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin x,\\quad \\cos(\\pi + x) = -\\cos x,\\quad \\sin(\\pi + x) = -\\sin x,\\quad \\sin\\left(\\dfrac{\\pi}{2} + x\\right) = \\cos x$$\n이를 주어진 방정식에 대입하면\n$$\\sin x - \\cos x = -\\sin x - \\cos x \\implies 2\\sin x = 0 \\implies \\sin x = 0$$\n$0 \\le x < 2\\pi$에서 $\\sin x = 0$의 해는 $x = 0, \\pi$이므로 모든 실수 $x$의 값의 합은 $0 + \\pi = \\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 각변환 삼각방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각변환 공식으로 식을 정리한 뒤 $\\sin x = 0$의 근을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$-\\cos x$가 양변에서 소거되어 $\\sin x = 0$만 남는 단계",
    "level": "중하",
    "primaryMethod": "네 항에 삼각함수의 성질을 적용해 식을 단순화한 뒤 해를 구한다.",
    "decisiveStep": "$-\\cos x$가 양변에서 소거되어 $\\sin x = 0$만 남는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 성질",
      "l3": "삼각방정식",
      "l4": "각변환과 삼각방정식"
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
        "삼각함수의성질"
      ],
      "condition": [
        "범위"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "그림과 같이 원 위의 네 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$에 대하여 $\\overline{\\mathrm{BD}} = 6$, $\\overline{\\mathrm{CD}} = 4$이고 $\\sin(\\angle\\mathrm{DAB}) = \\dfrac{3}{5}$일 때, $\\sin(\\angle\\mathrm{DAC})$의 값은?\n<svg viewBox=\"0 0 220 200\" width=\"200\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"110\" cy=\"100\" r=\"78\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><polygon points=\"62,40 42,138 178,138 165,45\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"62\" y1=\"40\" x2=\"178\" y2=\"138\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"42\" y1=\"138\" x2=\"165\" y2=\"45\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"52\" y=\"33\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"27\" y=\"145\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"182\" y=\"145\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"169\" y=\"38\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"108\" y=\"88\" font-size=\"11\" font-family=\"sans-serif\">6</text><text x=\"176\" y=\"95\" font-size=\"11\" font-family=\"sans-serif\">4</text></svg>",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{7}{20}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{9}{20}$"
    ],
    "answer": "④",
    "solution": "원의 반지름의 길이를 $R$이라 하자. 원에 내접하는 삼각형 $\\mathrm{ABD}$에서 사인법칙에 의하여\n$$2R = \\dfrac{\\overline{\\mathrm{BD}}}{\\sin(\\angle\\mathrm{DAB})} = \\dfrac{6}{\\frac{3}{5}} = 10$$\n또한 삼각형 $\\mathrm{ACD}$도 같은 원에 내접하므로 사인법칙에 의하여\n$$\\sin(\\angle\\mathrm{DAC}) = \\dfrac{\\overline{\\mathrm{CD}}}{2R} = \\dfrac{4}{10} = \\dfrac{2}{5}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "한 원에 내접하는 두 삼각형 ABD, ACD와 공유 외접원 관계를 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "같은 외접원의 지름 $2R$을 공유하는 두 삼각형에 사인법칙을 연속 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 원에 내접하므로 $2R = 10$을 공유함을 이용하는 단계",
    "level": "중하",
    "primaryMethod": "$\\triangle\\mathrm{ABD}$에서 $2R$을 구하고 $\\triangle\\mathrm{ACD}$에 사인법칙을 적용한다.",
    "decisiveStep": "같은 원에 내접하므로 $2R = 10$을 공유함을 이용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "내접삼각형과 사인법칙"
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
        "삼각비"
      ],
      "method": [
        "사인법칙"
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
    "content": "그림과 같이 반지름의 길이가 $10$인 원 $\\mathrm{O}$에 내접하는 삼각형 $\\mathrm{ABC}$에 대하여 $a = 12$일 때, $bc$의 최댓값은?\n<svg viewBox=\"0 0 220 200\" width=\"200\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"110\" cy=\"100\" r=\"78\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><circle cx=\"110\" cy=\"100\" r=\"2.8\" fill=\"#1e293b\"/><text x=\"114\" y=\"97\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">O</text><polygon points=\"105,23 48,146 172,146\" fill=\"rgba(16,185,129,0.05)\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"101\" y=\"16\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"34\" y=\"154\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"176\" y=\"154\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"105\" y=\"162\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">a</text></svg>",
    "choices": [
      "$360$",
      "$320$",
      "$288$",
      "$240$",
      "$180$"
    ],
    "answer": "①",
    "solution": "외접원의 반지름의 길이가 $R = 10$이므로 사인법칙에 의하여\n$$\\sin A = \\dfrac{a}{2R} = \\dfrac{12}{20} = \\dfrac{3}{5}$$\n따라서 $\\cos A = \\pm\\dfrac{4}{5}$이다. 코사인법칙 $a^2 = b^2 + c^2 - 2bc\\cos A$와 산술·기하 평균의 관계 $b^2 + c^2 \\ge 2bc$에 의하여\n$$144 = b^2 + c^2 - 2bc\\cos A \\ge 2bc(1 - \\cos A)$$\n1) $\\cos A = \\dfrac{4}{5}$(예각)일 때: $144 \\ge \\dfrac{2}{5}bc \\implies bc \\le 360$.<br>\n2) $\\cos A = -\\dfrac{4}{5}$(둔각)일 때: $144 \\ge \\dfrac{18}{5}bc \\implies bc \\le 40$.<br>\n등호는 $b = c$일 때 성립하므로 구하는 $bc$의 최댓값은 $360$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "원 O에 내접하는 삼각형 ABC와 변 BC=a의 배치를 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙으로 $\\cos A$를 구하고 코사인법칙과 산술·기하 평균을 결합하면 해결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "예각일 때 $\\cos A = \\frac{4}{5}$에서 $1 - \\cos A$가 최소가 되어 $bc$가 최대임을 판별하는 단계",
    "level": "중",
    "primaryMethod": "사인법칙으로 $\\cos A$를 구한 뒤 $a^2 \\ge 2bc(1-\\cos A)$ 부등식에서 $bc$의 최댓값을 찾는다.",
    "decisiveStep": "예각일 때 $\\cos A = \\frac{4}{5}$에서 $1 - \\cos A$가 최소가 되어 $bc$가 최대임을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "삼각형 변의 곱의 최댓값"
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
        "최댓값"
      ],
      "method": [
        "사인법칙",
        "코사인법칙",
        "산술기하평균"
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
    "content": "첫째항이 $1$인 등비수열 $\\{a_n\\}$이\n$$a_1 + a_3 + a_5 + \\cdots + a_{2k-1} = 21, \\qquad a_2 + a_4 + a_6 + \\cdots + a_{2k} = 42$$\n을 만족시킬 때, 자연수 $k$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "등비수열 $\\{a_n\\}$의 공비를 $r$이라 하면 두 번째 식은 첫 번째 식에 $r$을 곱한 것이므로\n$$42 = 21r \\implies r = 2$$\n홀수 번째 항 $a_1, a_3, \\dots, a_{2k-1}$은 첫째항이 $1$, 공비가 $r^2 = 4$인 등비수열을 이루므로\n$$\\dfrac{1 \\cdot (4^k - 1)}{4 - 1} = 21 \\implies 4^k - 1 = 63 \\implies 4^k = 64$$\n따라서 $k = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등비수열 홀짝항 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 합의 비로 공비를 구하고 공비 $r^2$인 등비수열의 합 공식에 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4^k = 64$에서 $k = 3$을 구하는 단계",
    "level": "중하",
    "primaryMethod": "짝수항 합과 홀수항 합의 비에서 $r=2$를 얻고 공비 $4$인 등비수열 합 공식으로 $k$를 구한다.",
    "decisiveStep": "$4^k = 64$에서 $k = 3$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비수열의 홀짝항 합"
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
    "content": "수열 $\\{a_n\\}$에 대하여 $\\displaystyle\\sum_{k=1}^{n} a_k = 2n^2 - n$일 때, $\\displaystyle\\sum_{k=1}^{2n} a_{2k}$는?",
    "choices": [
      "$8n^2$",
      "$8n^2 + 2n$",
      "$16n^2 - 2n$",
      "$16n^2$",
      "$16n^2 + 2n$"
    ],
    "answer": "⑤",
    "solution": "$S_n = 2n^2 - n$이라 하면 $n \\ge 2$일 때\n$$a_n = S_n - S_{n-1} = (2n^2 - n) - \\{2(n - 1)^2 - (n - 1)\\} = 4n - 3$$\n$a_1 = S_1 = 1$이므로 모든 자연수 $n$에 대하여 $a_n = 4n - 3$이다.\n따라서 $a_{2k} = 8k - 3$이므로\n$$\\sum_{k=1}^{2n} a_{2k} = \\sum_{k=1}^{2n}(8k - 3) = 8 \\cdot \\dfrac{2n(2n + 1)}{2} - 3(2n) = 16n^2 + 8n - 6n = 16n^2 + 2n$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수열의 합과 짝수항 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 $a_n = 4n-3$을 구한 뒤 $a_{2k}$를 $2n$항까지 합산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상한이 $2n$임에 주의하여 $\\sum_{k=1}^{2n} (8k-3)$을 정확히 계산하는 단계",
    "level": "중",
    "primaryMethod": "$S_n - S_{n-1}$로 $a_n = 4n-3$을 구해 $\\sum_{k=1}^{2n} a_{2k}$를 계산한다.",
    "decisiveStep": "상한이 $2n$임에 주의하여 $\\sum_{k=1}^{2n} (8k-3)$을 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "부분 수열의 합"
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
        "수열의합"
      ],
      "goal": [
        "수열의합"
      ],
      "method": [
        "시그마",
        "등차수열"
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
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "첫째항이 $0$이고 공차가 $0$이 아닌 등차수열 $\\{a_n\\}$에 대하여 수열 $\\{b_n\\}$이 모든 자연수 $n$에 대하여 $a_{n+1}b_n = \\displaystyle\\sum_{k=1}^{n} a_k$를 만족시킬 때, $b_{2025}$의 값은?",
    "choices": [
      "$1011$",
      "$1012$",
      "$1013$",
      "$1014$",
      "$1015$"
    ],
    "answer": "②",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$($d \\ne 0$)라 하면 $a_1 = 0$이므로 $a_n = (n - 1)d$이다.\n따라서 $a_{n+1} = nd$이고,\n$$\\sum_{k=1}^{n} a_k = \\sum_{k=1}^{n} (k - 1)d = d \\cdot \\dfrac{(n - 1)n}{2}$$\n이를 주어진 식에 대입하면 $nd \\cdot b_n = d \\cdot \\dfrac{n(n - 1)}{2}$이고 $nd \\ne 0$이므로 $b_n = \\dfrac{n - 1}{2}$이다.\n그러므로 $b_{2025} = \\dfrac{2025 - 1}{2} = 1012$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열 합과 일반항 관계식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_{n+1}=nd$와 $\\sum_{k=1}^n a_k$를 대입해 $b_n$을 구하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공차 $d \\ne 0$이 양변에서 약분되어 $b_n = \\frac{n-1}{2}$을 얻는 단계",
    "level": "중",
    "primaryMethod": "$a_n=(n-1)d$를 대입해 $b_n = \\frac{n-1}{2}$을 구한 뒤 $n=2025$를 대입한다.",
    "decisiveStep": "공차 $d \\ne 0$이 양변에서 약분되어 $b_n = \\frac{n-1}{2}$을 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "등차수열의 일반항과 합"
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
        "등차수열",
        "수열의합"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등차수열",
        "시그마"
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
    "points": 4.6,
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
    "content": "$2$ 이상의 자연수 $n$으로 나누었을 때, 몫과 나머지가 같아지는 자연수를 모두 더한 값을 $a_n$이라 하자. 예를 들어 $4$로 나누었을 때 몫과 나머지가 같아지는 자연수는 $5$, $10$, $15$이므로 $a_4 = 30$이다. 이때 $a_n > 300$을 만족시키는 자연수 $n$의 최솟값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "자연수 $N$을 $n$으로 나누었을 때의 몫과 나머지를 모두 $q$라 하면 $N = nq + q = (n + 1)q$이고, 나머지의 조건에 의해 $1 \\le q \\le n - 1$($q$는 자연수)이다.\n따라서 조건을 만족하는 모든 자연수의 합 $a_n$은\n$$a_n = \\sum_{q=1}^{n-1} (n + 1)q = (n + 1) \\cdot \\dfrac{(n - 1)n}{2} = \\dfrac{n(n^2 - 1)}{2}$$\n$a_8 = \\dfrac{8 \\times 63}{2} = 252 \\le 300$, $a_9 = \\dfrac{9 \\times 80}{2} = 360 > 300$이므로 자연수 $n$의 최솟값은 $9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 나눗셈의 몫과 나머지 조건 수열 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 $a_n = \\frac{n(n^2-1)}{2}$을 세워 부등식을 만족하는 최소 자연수를 찾는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_8 = 252$와 $a_9 = 360$을 비교하여 최솟값 $9$를 찾는 단계",
    "level": "중",
    "primaryMethod": "나머지 조건 $1 \\le q \\le n-1$을 세우고 $a_n = \\frac{n(n^2-1)}{2}$의 값을 비교한다.",
    "decisiveStep": "$a_8 = 252$와 $a_9 = 360$을 비교하여 최솟값 $9$를 찾는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "조건을 만족하는 수의 합"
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
        "자연수",
        "수열"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "시그마",
        "부등식"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "그림과 같이 시속 $30\\,\\mathrm{km}$로 곧은 길을 달리는 자전거가 있다. 길 위의 지점 $\\mathrm{P}$에서 두 건물 $\\mathrm{A}$, $\\mathrm{B}$를 바라본 각의 크기가 각각 진행 방향의 왼쪽으로 $15^\\circ$, 오른쪽으로 $45^\\circ$이었고, $1$시간을 달린 후 지점 $\\mathrm{Q}$에서 같은 방법으로 각도를 측정하였더니 두 건물 $\\mathrm{A}$, $\\mathrm{B}$를 바라본 각의 크기는 각각 진행 방향의 왼쪽으로 $60^\\circ$, 오른쪽으로 $90^\\circ$이었다. 두 건물 $\\mathrm{A}$와 $\\mathrm{B}$ 사이의 거리는? (단, $\\sqrt{3} = 1.7$, $\\sqrt{5} = 2.2$로 계산한다.)\n<svg viewBox=\"0 0 280 200\" width=\"260\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"25\" y1=\"115\" x2=\"255\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><polygon points=\"55,115 175,115 135,45\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><polygon points=\"55,115 175,115 175,180\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><line x1=\"135\" y1=\"45\" x2=\"175\" y2=\"180\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><circle cx=\"55\" cy=\"115\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"175\" cy=\"115\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"135\" cy=\"45\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"175\" cy=\"180\" r=\"3\" fill=\"#dc2626\"/><text x=\"44\" y=\"130\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">P</text><text x=\"180\" y=\"110\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">Q</text><text x=\"131\" y=\"36\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"180\" y=\"185\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"72\" y=\"108\" font-size=\"10\" font-family=\"sans-serif\">15°</text><text x=\"150\" y=\"108\" font-size=\"10\" font-family=\"sans-serif\">60°</text><text x=\"74\" y=\"130\" font-size=\"10\" font-family=\"sans-serif\">45°</text><text x=\"160\" y=\"130\" font-size=\"10\" font-family=\"sans-serif\">90°</text></svg>",
    "choices": [
      "$39.6\\,\\mathrm{km}$",
      "$37.4\\,\\mathrm{km}$",
      "$35.2\\,\\mathrm{km}$",
      "$33\\,\\mathrm{km}$",
      "$30.8\\,\\mathrm{km}$"
    ],
    "answer": "①",
    "solution": "자전거가 시속 $30\\,\\mathrm{km}$로 $1$시간 동안 이동했으므로 $\\overline{\\mathrm{PQ}} = 30\\,\\mathrm{km}$이다.\n삼각형 $\\mathrm{BPQ}$에서 $\\angle\\mathrm{BPQ} = 45^\\circ$, $\\angle\\mathrm{BQP} = 90^\\circ$이므로 직각이등변삼각형이고 $\\overline{\\mathrm{BP}} = 30\\sqrt{2}$이다.\n삼각형 $\\mathrm{APQ}$에서 $\\angle\\mathrm{APQ} = 15^\\circ$, $\\angle\\mathrm{AQP} = 180^\\circ - 60^\\circ = 120^\\circ$이므로 $\\angle\\mathrm{PAQ} = 45^\\circ$이다.\n사인법칙에 의하여\n$$\\dfrac{\\overline{\\mathrm{AP}}}{\\sin 120^\\circ} = \\dfrac{30}{\\sin 45^\\circ} \\implies \\overline{\\mathrm{AP}} = 30 \\cdot \\dfrac{\\frac{\\sqrt{3}}{2}}{\\frac{\\sqrt{2}}{2}} = 15\\sqrt{6}$$\n이제 삼각형 $\\mathrm{ABP}$에서 $\\angle\\mathrm{APB} = 15^\\circ + 45^\\circ = 60^\\circ$이므로 코사인법칙에 의하여\n$$\\overline{\\mathrm{AB}}^2 = (15\\sqrt{6})^2 + (30\\sqrt{2})^2 - 2(15\\sqrt{6})(30\\sqrt{2})\\cos 60^\\circ$$\n$$= 1350 + 1800 - 900\\sqrt{3} = 3150 - 900(1.7) = 1620$$\n따라서 $\\overline{\\mathrm{AB}} = \\sqrt{1620} = 18\\sqrt{5} = 18 \\times 2.2 = 39.6\\,\\mathrm{km}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "도로 PQ와 두 건물 A, B의 각도 측정 위치를 직관적으로 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙으로 $\\overline{\\mathrm{AP}}$를 구한 뒤 $\\triangle\\mathrm{ABP}$에 코사인법칙을 적용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\angle\\mathrm{PAQ}=45^\\circ$로부터 $\\overline{\\mathrm{AP}}=15\\sqrt{6}$을 구해 $\\triangle\\mathrm{ABP}$로 넘기는 단계",
    "level": "상",
    "primaryMethod": "$\\triangle\\mathrm{APQ}$에 사인법칙을, $\\triangle\\mathrm{ABP}$에 코사인법칙을 연속 적용해 $\\overline{\\mathrm{AB}}$를 구한다.",
    "decisiveStep": "$\\angle\\mathrm{PAQ}=45^\\circ$로부터 $\\overline{\\mathrm{AP}}=15\\sqrt{6}$을 구해 $\\triangle\\mathrm{ABP}$로 넘기는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "측량 활용"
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
        "각",
        "거리"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "사인법칙",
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
    "content": "그림과 같이 $\\overline{\\mathrm{AC}} = 6$, $\\angle\\mathrm{DAC} = 30^\\circ$, $\\angle\\mathrm{AEC} = \\angle\\mathrm{ACD} = 90^\\circ$이고 $\\overline{\\mathrm{EC}} = \\overline{\\mathrm{BD}}$일 때, 선분 $\\mathrm{BC}$의 길이는? (단, 세 점 $\\mathrm{A, D, B}$와 세 점 $\\mathrm{E, C, B}$는 각각 한 직선 위에 있다.)\n<svg viewBox=\"0 0 270 190\" width=\"250\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"40,150 230,150 40,40\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"40\" y1=\"40\" x2=\"145\" y2=\"150\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><line x1=\"145\" y1=\"150\" x2=\"112\" y2=\"82\" stroke=\"#dc2626\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><rect x=\"40\" y=\"140\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><text x=\"27\" y=\"38\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"27\" y=\"156\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">E</text><text x=\"142\" y=\"166\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"234\" y=\"156\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"115\" y=\"75\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"95\" y=\"96\" font-size=\"11\" font-family=\"sans-serif\">6</text><text x=\"53\" y=\"72\" font-size=\"10\" font-family=\"sans-serif\">30°</text></svg>",
    "choices": [
      "$\\sqrt{3}$",
      "$2\\sqrt{3}$",
      "$3$",
      "$4$",
      "$3\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ACD}$에서 $\\overline{\\mathrm{AC}} = 6$, $\\angle\\mathrm{DAC} = 30^\\circ$이므로\n$$\\overline{\\mathrm{AD}} = \\dfrac{6}{\\cos 30^\\circ} = 4\\sqrt{3}, \\qquad \\overline{\\mathrm{CD}} = 6\\tan 30^\\circ = 2\\sqrt{3}$$\n$x = \\overline{\\mathrm{BD}} = \\overline{\\mathrm{EC}}$, $y = \\overline{\\mathrm{BC}}$라 하자. 직각삼각형 $\\mathrm{AEC}$와 $\\mathrm{AEB}$에 피타고라스 정리를 적용하면\n$$\\overline{\\mathrm{AE}}^2 = 36 - x^2, \\qquad (4\\sqrt{3} + x)^2 = (36 - x^2) + (x + y)^2$$\n한편 $\\angle\\mathrm{CDA} = 60^\\circ$이므로 $\\angle\\mathrm{CDB} = 120^\\circ$이고, 삼각형 $\\mathrm{BCD}$에서 코사인법칙에 의하여\n$$y^2 = x^2 + (2\\sqrt{3})^2 - 2 \\cdot x \\cdot 2\\sqrt{3} \\cdot \\cos 120^\\circ = x^2 + 12 + 2\\sqrt{3}\\,x$$\n이를 앞의 식 $(48 + 8\\sqrt{3}\\,x + x^2) = 36 + 2xy + y^2$에 대입해 정리하면\n$$48 + 8\\sqrt{3}\\,x + x^2 = 36 + 2xy + x^2 + 12 + 2\\sqrt{3}\\,x \\implies 6\\sqrt{3}\\,x = 2xy$$\n$x > 0$이므로 $y = 3\\sqrt{3}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "두 직각삼각형 ACD, AEB와 선분 EC=BD 조건의 기하 배치를 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "피타고라스 정리와 $\\triangle\\mathrm{BCD}$의 코사인법칙을 연립하면 $x$가 소거되어 $y$가 구해진다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$과 상수항 $48$이 양변에서 소거되어 $6\\sqrt{3}\\,x = 2xy$만 남는 단계",
    "level": "상",
    "primaryMethod": "피타고라스 정리로 세운 방정식과 $\\triangle\\mathrm{BCD}$의 코사인법칙 식을 연립해 $y$를 구한다.",
    "decisiveStep": "$x^2$과 상수항 $48$이 양변에서 소거되어 $6\\sqrt{3}\\,x = 2xy$만 남는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "도형 방정식 연립"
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
        "직각삼각형"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "코사인법칙",
        "피타고라스정리"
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
    "points": 5.1,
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
    "content": "첫째항이 양수인 등차수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $|S_3| = |S_6| = |S_{12}| - 5$를 만족시키는 모든 수열 $\\{a_n\\}$의 첫째항들을 곱하면 $\\dfrac{p}{q}$이다. 이때 $p + q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$549$",
      "$551$",
      "$553$",
      "$555$",
      "$557$"
    ],
    "answer": "②",
    "solution": "첫째항을 $a$($a > 0$), 공차를 $d$라 하면 $S_3 = 3(a + d)$, $S_6 = 3(2a + 5d)$이다.\n$|S_3| = |S_6|$에서 $a + d = 2a + 5d$ 또는 $a + d = -(2a + 5d)$이므로\n$d = -\\dfrac{a}{4}$ 또는 $d = -\\dfrac{a}{2}$이다. 또 $S_{12} = 12a + 66d$이다.\n(1) $d = -\\dfrac{a}{4}$일 때: $|S_3| = \\dfrac{9a}{4}$, $S_{12} = 12a - \\dfrac{66a}{4} = -\\dfrac{9a}{2} < 0$이므로 $|S_{12}| = \\dfrac{9a}{2}$이다.\n$\\dfrac{9a}{2} - \\dfrac{9a}{4} = 5 \\implies \\dfrac{9a}{4} = 5 \\implies a = \\dfrac{20}{9}$.\n(2) $d = -\\dfrac{a}{2}$일 때: $|S_3| = \\dfrac{3a}{2}$, $S_{12} = 12a - 33a = -21a < 0$이므로 $|S_{12}| = 21a$이다.\n$21a - \\dfrac{3a}{2} = 5 \\implies \\dfrac{39a}{2} = 5 \\implies a = \\dfrac{10}{39}$.\n따라서 모든 첫째항의 곱은 $\\dfrac{20}{9} \\times \\dfrac{10}{39} = \\dfrac{200}{351}$이므로 $p + q = 200 + 351 = 551$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열 합 절댓값 조건 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$|S_3|=|S_6|$을 두 경우로 나누어 각각 $a$를 구하면 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a > 0$일 때 두 경우 모두 $S_{12} < 0$임을 확인해 절댓값을 벗기는 단계",
    "level": "상",
    "primaryMethod": "$|S_3|=|S_6|$에서 $d=-\\frac{a}{4}, -\\frac{a}{2}$ 두 경우를 분리하고 $|S_{12}| - |S_3|=5$에 대입한다.",
    "decisiveStep": "$a > 0$일 때 두 경우 모두 $S_{12} < 0$임을 확인해 절댓값을 벗기는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "절댓값과 등차수열의 합"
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
        "수열의합",
        "절댓값"
      ],
      "goal": [
        "곱",
        "합"
      ],
      "method": [
        "경우분류",
        "등차수열"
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
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "지수·로그",
    "tags": [
      "객관식",
      "지수·로그"
    ],
    "content": "$a > 1$인 실수 $a$에 대하여 $a^{\\log_2 25}$이 $5^n$($n = 1, 2, 3, \\cdots$)이 되도록 하는 $a$를 작은 수부터 순서대로 나열할 때, $k$번째 수를 $a_k$라 하자. 이때 $\\displaystyle\\sum_{k=1}^{16} \\log_2 a_k$의 값은?",
    "choices": [
      "$64$",
      "$66$",
      "$67$",
      "$68$",
      "$70$"
    ],
    "answer": "④",
    "solution": "주어진 식의 양변에 밑이 $2$인 로그를 취하면\n$$a^{\\log_2 25} = 5^n \\iff (\\log_2 25)(\\log_2 a) = n\\log_2 5$$\n$\\log_2 25 = 2\\log_2 5$($\\ne 0$)이므로 양변을 $\\log_2 5$로 나누면\n$$2\\log_2 a = n \\implies \\log_2 a = \\dfrac{n}{2}$$\n$a > 1$이므로 $n = 1, 2, 3, \\cdots$에 대응하는 $a_k$는 $k = n$일 때 $\\log_2 a_k = \\dfrac{k}{2}$를 만족한다.\n따라서 구하는 합은\n$$\\sum_{k=1}^{16} \\log_2 a_k = \\sum_{k=1}^{16} \\dfrac{k}{2} = \\dfrac{1}{2} \\cdot \\dfrac{16 \\times 17}{2} = 68$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 로그 성질과 수열의 합 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변에 로그를 취해 $\\log_2 a_k = \\frac{k}{2}$을 얻은 뒤 합산한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\log_2 25 = 2\\log_2 5$를 이용해 $\\log_2 a_k$를 $k$에 관한 등차수열로 바꾸는 단계",
    "level": "상",
    "primaryMethod": "등식 $a^{\\log_2 25} = 5^n$의 양변에 $\\log_2$를 취해 $\\log_2 a_k = \\frac{k}{2}$을 도출한다.",
    "decisiveStep": "$\\log_2 25 = 2\\log_2 5$를 이용해 $\\log_2 a_k$를 $k$에 관한 등차수열로 바꾸는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그와 수열의 합"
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
        "로그",
        "수열"
      ],
      "goal": [
        "수열의합"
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
    "content": "<서술형 1> 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_n = 3n^2 - 2n + 4$일 때, $a_1 + a_3 + a_4$의 값을 구하시오.",
    "choices": [],
    "answer": "$37$",
    "solution": "$n = 1$일 때 $a_1 = S_1 = 3(1)^2 - 2(1) + 4 = 5$이다.\n$n \\ge 2$일 때\n$$a_n = S_n - S_{n-1} = (3n^2 - 2n + 4) - \\{3(n - 1)^2 - 2(n - 1) + 4\\} = 6n - 5$$\n따라서 $a_3 = 6(3) - 5 = 13$, $a_4 = 6(4) - 5 = 19$이므로\n$$a_1 + a_3 + a_4 = 5 + 13 + 19 = 37$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수열의 합과 일반항 관계 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n=1$과 $n \\ge 2$를 구분해 항을 구하고 더하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$S_n$에 상수항 $4$가 있어 $a_1 = 5 \\ne 6(1)-5$임을 구분하는 단계",
    "level": "중하",
    "primaryMethod": "$a_1 = S_1$을 따로 구하고 $n \\ge 2$에서 $a_n = S_n - S_{n-1}$을 계산한다.",
    "decisiveStep": "$S_n$에 상수항 $4$가 있어 $a_1 = 5 \\ne 6(1)-5$임을 구분하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "Sn이 주어질 때의 an"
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
        "등차수열"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "<서술형 2> 그림과 같이 점 $\\mathrm{P}(3, 0)$에서 출발하여 원 $x^2 + y^2 = 9$ 위를 시계 반대 방향으로 움직이는 점 $\\mathrm{Q}$가 있다. 점 $\\mathrm{Q}$가 움직인 호의 길이(거리) $t$에 대하여 $f(t) = 3\\overline{\\mathrm{PQ}} - 2$라 하자. 함수 $f(t)$의 주기가 $a\\pi$이고 최댓값이 $b$, 최솟값이 $c$일 때, $a + b + c$의 값을 구하시오. (단, $a > 0$)\n<svg viewBox=\"0 0 220 200\" width=\"200\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"20\" y1=\"100\" x2=\"205\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"110\" y1=\"15\" x2=\"110\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.2\"/><circle cx=\"110\" cy=\"100\" r=\"68\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><circle cx=\"178\" cy=\"100\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"144\" cy=\"41\" r=\"3.5\" fill=\"#2563eb\"/><line x1=\"178\" y1=\"100\" x2=\"144\" y2=\"41\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/><text x=\"183\" y=\"114\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">P(3,0)</text><text x=\"148\" y=\"36\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#2563eb\">Q</text><text x=\"97\" y=\"113\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">O</text></svg>",
    "choices": [],
    "answer": "$20$",
    "solution": "점 $\\mathrm{Q}$가 반지름의 길이가 $3$인 원 위를 한 바퀴 도는 동안 움직인 거리는 원의 둘레의 길이인 $2\\pi \\times 3 = 6\\pi$이다.\n그때마다 점 $\\mathrm{Q}$의 위치와 선분 $\\mathrm{PQ}$의 길이가 주기적으로 반복되므로 함수 $f(t)$의 주기는 $6\\pi$이다. 따라서 $a = 6$이다.\n또한 원 위의 두 점 $\\mathrm{P}$, $\\mathrm{Q}$ 사이의 거리 $\\overline{\\mathrm{PQ}}$는 $\\mathrm{P} = \\mathrm{Q}$일 때 최솟값 $0$, 선분 $\\mathrm{PQ}$가 원의 지름일 때 최댓값 $6$을 가지므로\n$$0 \\le \\overline{\\mathrm{PQ}} \\le 6$$\n따라서 $f(t) = 3\\overline{\\mathrm{PQ}} - 2$의 최댓값은 $b = 3(6) - 2 = 16$, 최솟값은 $c = 3(0) - 2 = -2$이다.\n그러므로 $a + b + c = 6 + 16 + (-2) = 20$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "원 x²+y²=9 위의 고정점 P(3,0)과 동점 Q 사이의 거리 선분을 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원의 둘레로 주기를 구하고 현의 길이 범위 $0 \\le \\overline{\\mathrm{PQ}} \\le 6$으로 최대·최소를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(t)$의 주기가 반지름 $3$인 원의 둘레 $6\\pi$임을 파악하는 단계",
    "level": "중",
    "primaryMethod": "원의 둘레 $6\\pi$가 주기임을 파악하고 현의 길이 범위 $0 \\le \\overline{\\mathrm{PQ}} \\le 6$으로 $b, c$를 구한다.",
    "decisiveStep": "$f(t)$의 주기가 반지름 $3$인 원의 둘레 $6\\pi$임을 파악하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "원운동과 주기·최대최소"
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
        "거리"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "주기",
        "최댓값",
        "최솟값"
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
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "<서술형 3> 수열 $\\{a_n\\}$의 모든 항은 $0, 1, 2$ 중 어느 하나의 값을 갖고,\n$$\\sum_{k=1}^{n} a_k = 15, \\qquad \\sum_{k=1}^{n} a_k^2 = 25$$\n이 성립할 때, $\\displaystyle\\sum_{k=1}^{n} a_k^4$의 값을 구하시오.",
    "choices": [],
    "answer": "$85$",
    "solution": "$a_1, a_2, \\dots, a_n$ 중에서 값이 $1$인 항의 개수를 $x$, 값이 $2$인 항의 개수를 $y$라 하자. (값이 $0$인 항은 합에 영향을 주지 않는다.)\n주어진 두 식을 $x, y$로 나타내면\n$$\\sum_{k=1}^{n} a_k = 1 \\cdot x + 2 \\cdot y = x + 2y = 15$$\n$$\\sum_{k=1}^{n} a_k^2 = 1^2 \\cdot x + 2^2 \\cdot y = x + 4y = 25$$\n두 식을 연립하여 풀면 $2y = 10 \\implies y = 5$, $x = 5$이다.\n따라서 구하는 값은\n$$\\sum_{k=1}^{n} a_k^4 = 1^4 \\cdot x + 2^4 \\cdot y = 1 \\times 5 + 16 \\times 5 = 85$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 이산값 수열의 항 개수 연립 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$1$과 $2$의 개수를 $x, y$로 두어 연립일차방정식을 풀면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "값이 $0$인 항을 제외하고 $x+2y=15, x+4y=25$를 세우는 단계",
    "level": "중",
    "primaryMethod": "값이 $1, 2$인 항의 개수를 $x, y$로 두고 $\\sum a_k, \\sum a_k^2$을 연립한다.",
    "decisiveStep": "값이 $0$인 항을 제외하고 $x+2y=15, x+4y=25$를 세우는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "항의 개수 연립"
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
        "연립방정식",
        "시그마"
      ],
      "condition": []
    },
    "hold": ""
  }
];
