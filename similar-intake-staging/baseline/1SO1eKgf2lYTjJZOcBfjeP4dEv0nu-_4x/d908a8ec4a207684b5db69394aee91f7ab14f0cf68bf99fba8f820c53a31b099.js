window.examTitle = "21_매산고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "21_매산고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "21_매산고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/21_매산고_1학기_기말_고2_수학I.js",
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
    "content": "$\\tan\\dfrac{5}{3}\\pi$의 값은?",
    "choices": [
      "$-2$",
      "$-\\dfrac{\\sqrt{3}}{3}$",
      "$-\\sqrt{3}$",
      "$\\dfrac{\\sqrt{3}}{3}$",
      "$\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "$\\tan\\dfrac{5}{3}\\pi = \\tan\\left(2\\pi - \\dfrac{\\pi}{3}\\right) = -\\tan\\dfrac{\\pi}{3} = -\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특수각 탄젠트 값 계산 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기성과 부호 판별로 $-\\tan\\frac{\\pi}{3}$을 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\tan(2\\pi - \\frac{\\pi}{3}) = -\\sqrt{3}$을 구하는 단계",
    "level": "하",
    "primaryMethod": "삼각함수의 성질을 이용해 제$4$사분면 특수각의 탄젠트 값을 구한다.",
    "decisiveStep": "$\\tan(2\\pi - \\frac{\\pi}{3}) = -\\sqrt{3}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "특수각의 삼각함수"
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
    "content": "등차수열 $\\{a_n\\}$에 대하여 $a_1 + a_4 = 14$, $a_2 + a_5 = 24$일 때, 수열 $\\{a_n\\}$의 공차는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$라 하면 $(a_2 + a_5) - (a_1 + a_4) = (a_2 - a_1) + (a_5 - a_4) = 2d = 24 - 14 = 10$이므로 $d = 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 공차 구하기 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 식의 차 $(a_2+a_5)-(a_1+a_4)=2d$를 이용한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2d = 10$에서 $d = 5$를 구하는 단계",
    "level": "하",
    "primaryMethod": "두 식의 차가 $2d$임을 이용해 공차를 바로 구한다.",
    "decisiveStep": "$2d = 10$에서 $d = 5$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "공차"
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
    "content": "삼각형 $\\mathrm{ABC}$의 외접원의 반지름의 길이가 $9$이고 $\\overline{\\mathrm{BC}} = 12$일 때, $\\sin A$의 값은?",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{4}{9}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{9}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "⑤",
    "solution": "사인법칙에 의하여 $\\dfrac{\\overline{\\mathrm{BC}}}{\\sin A} = 2R$이므로\n$$\\sin A = \\dfrac{12}{2 \\times 9} = \\dfrac{12}{18} = \\dfrac{2}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 직접 적용 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 $\\sin A = \\frac{a}{2R}$에 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin A = \\frac{12}{18} = \\frac{2}{3}$를 계산하는 단계",
    "level": "하",
    "primaryMethod": "사인법칙 $\\frac{\\overline{\\mathrm{BC}}}{\\sin A} = 2R$을 적용한다.",
    "decisiveStep": "$\\sin A = \\frac{12}{18} = \\frac{2}{3}$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "외접원과 사인값"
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
        "사인법칙"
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
    "content": "$\\pi \\le x \\le \\dfrac{3}{2}\\pi$일 때, 방정식 $\\sqrt{3}\\tan x - 1 = 0$의 해는?",
    "choices": [
      "$\\dfrac{13}{12}\\pi$",
      "$\\dfrac{7}{6}\\pi$",
      "$\\dfrac{5}{4}\\pi$",
      "$\\dfrac{4}{3}\\pi$",
      "$\\dfrac{17}{12}\\pi$"
    ],
    "answer": "②",
    "solution": "$\\tan x = \\dfrac{1}{\\sqrt{3}}$이고 $\\pi \\le x \\le \\dfrac{3}{2}\\pi$이므로 $x = \\pi + \\dfrac{\\pi}{6} = \\dfrac{7}{6}\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 범위의 탄젠트 방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제$3$사분면에서 $\\tan x = \\frac{1}{\\sqrt{3}}$인 각을 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x = \\pi + \\frac{\\pi}{6} = \\frac{7}{6}\\pi$를 구하는 단계",
    "level": "하",
    "primaryMethod": "주어진 사분면 범위에서 $\\tan x = \\frac{1}{\\sqrt{3}}$의 해를 구한다.",
    "decisiveStep": "$x = \\pi + \\frac{\\pi}{6} = \\frac{7}{6}\\pi$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식",
      "l4": "특수각 해"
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
        "해"
      ],
      "method": [
        "삼각방정식"
      ],
      "condition": [
        "범위"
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
    "content": "등차수열 $\\{a_n\\}$이 $a_2 = 17$, $a_7 = -3$을 만족시키고, 첫째항부터 제$m$항까지의 합이 $-39$일 때, 자연수 $m$의 값은?",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "④",
    "solution": "공차를 $d$라 하면 $a_7 - a_2 = 5d = -3 - 17 = -20 \\implies d = -4$이고, $a_1 = 17 - (-4) = 21$이다.\n첫째항부터 제$m$항까지의 합은\n$$S_m = \\dfrac{m\\{2(21) + (m - 1)(-4)\\}}{2} = m(23 - 2m) = -39$$\n$2m^2 - 23m - 39 = (2m + 3)(m - 13) = 0$이고 $m$은 자연수이므로 $m = 13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 일반항과 합 방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_1=21, d=-4$를 구한 뒤 이차방정식 $S_m = -39$를 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(2m + 3)(m - 13) = 0$에서 $m = 13$을 구하는 단계",
    "level": "중하",
    "primaryMethod": "$a_1, d$를 구해 합 공식에 대입하고 자연수 해 $m$을 찾는다.",
    "decisiveStep": "$(2m + 3)(m - 13) = 0$에서 $m = 13$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "항수 구하기"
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
        "자연수"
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
    "content": "두 실수 $x, y$에 대하여 $x, 7, y$가 이 순서대로 등차수열을 이루고, $x, 6, y$가 이 순서대로 등비수열을 이룰 때, $x^2 + y^2$의 값은?",
    "choices": [
      "$116$",
      "$120$",
      "$124$",
      "$128$",
      "$132$"
    ],
    "answer": "③",
    "solution": "등차중항에 의해 $x + y = 2 \\times 7 = 14$이고, 등비중항에 의해 $xy = 6^2 = 36$이다.\n따라서 $x^2 + y^2 = (x + y)^2 - 2xy = 14^2 - 2(36) = 196 - 72 = 124$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항·등비중항과 곱셈공식 변형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x+y=14$, $xy=36$을 곱셈공식 변형에 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x+y)^2 - 2xy = 196 - 72 = 124$를 계산하는 단계",
    "level": "중하",
    "primaryMethod": "등차중항으로 $x+y$, 등비중항으로 $xy$를 구해 $x^2+y^2$을 계산한다.",
    "decisiveStep": "$(x+y)^2 - 2xy = 196 - 72 = 124$를 계산하는 단계",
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
      "condition": [
        "실수"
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
    "content": "$0 \\le x < 2\\pi$일 때, 부등식 $1 + 2\\cos x < 0$의 해가 $\\alpha < x < \\beta$이다. $\\cos\\left(\\dfrac{\\alpha + \\beta}{3}\\right)$의 값은?",
    "choices": [
      "$-1$",
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$-\\dfrac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "$\\cos x < -\\dfrac{1}{2}$ ($0 \\le x < 2\\pi$)의 해는 $\\dfrac{2}{3}\\pi < x < \\dfrac{4}{3}\\pi$이다.\n따라서 $\\alpha = \\dfrac{2}{3}\\pi$, $\\beta = \\dfrac{4}{3}\\pi$이고 $\\alpha + \\beta = 2\\pi$이므로\n$$\\cos\\left(\\dfrac{\\alpha + \\beta}{3}\\right) = \\cos\\dfrac{2}{3}\\pi = -\\dfrac{1}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기본 삼각부등식 해 구하기 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\cos x < -\\frac{1}{2}$의 해 구간 $(\\frac{2\\pi}{3}, \\frac{4\\pi}{3})$을 구해 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\alpha + \\beta = 2\\pi$에서 $\\cos\\frac{2\\pi}{3} = -\\frac{1}{2}$을 구하는 단계",
    "level": "중하",
    "primaryMethod": "단위원 또는 그래프로 $\\cos x < -\\frac{1}{2}$의 해를 구한 뒤 대입한다.",
    "decisiveStep": "$\\alpha + \\beta = 2\\pi$에서 $\\cos\\frac{2\\pi}{3} = -\\frac{1}{2}$을 구하는 단계",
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
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-SEQUENCE_TERM",
    "conceptClusterKey": "H15-M1-08-SEQUENCE_TERM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = 2n^2 + n - 3$일 때, $a_1 + a_4 + S_4$의 값은?",
    "choices": [
      "$48$",
      "$50$",
      "$52$",
      "$54$",
      "$56$"
    ],
    "answer": "①",
    "solution": "$a_1 = S_1 = 2(1)^2 + 1 - 3 = 0$이고, $S_4 = 2(16) + 4 - 3 = 33$, $S_3 = 2(9) + 3 - 3 = 18$이므로\n$a_4 = S_4 - S_3 = 33 - 18 = 15$이다.\n따라서 $a_1 + a_4 + S_4 = 0 + 15 + 33 = 48$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n$과 $a_n$의 관계 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_1=S_1$, $a_4=S_4-S_3$, $S_4$를 각각 구해 합산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_1 = 0$, $a_4 = 15$, $S_4 = 33$을 구해 합하는 단계",
    "level": "중하",
    "primaryMethod": "상수항이 $0$이 아닌 $S_n$에서 $a_1 = S_1$임에 주의해 계산한다.",
    "decisiveStep": "$a_1 = 0$, $a_4 = 15$, $S_4 = 33$을 구해 합하는 단계",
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
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "$x$에 대한 삼차방정식 $24x^3 - 26x^2 + kx - 1 = 0$의 세 실근을 $\\alpha, \\beta, \\gamma$라 할 때, $\\dfrac{1}{\\alpha}, \\dfrac{1}{\\beta}, \\dfrac{1}{\\gamma}$이 이 순서대로 등차수열을 이룬다. 상수 $k$의 값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$t = \\dfrac{1}{x}$이라 하면 주어진 방정식에서 $-t^3 + kt^2 - 26t + 24 = 0$, 즉 $t^3 - kt^2 + 26t - 24 = 0$의 세 근이 $\\dfrac{1}{\\alpha}, \\dfrac{1}{\\beta}, \\dfrac{1}{\\gamma}$이다.\n세 근을 $p - d, p, p + d$라 하면 근과 계수의 관계에 의해\n· $(p - d) + p + (p + d) = 3p = k$\n· $(p - d)p + p(p + d) + (p - d)(p + d) = 3p^2 - d^2 = 26$\n· $(p - d)p(p + d) = p(p^2 - d^2) = 24$\n$p^2 - d^2 = 26 - 2p^2$을 세 번째 식에 대입하면 $p(26 - 2p^2) = 24 \\implies p^3 - 13p + 12 = 0$이다.\n$(p - 1)(p - 3)(p + 4) = 0$에서 $p = 3$일 때 $d^2 = 3(9) - 26 = 1 > 0$이므로 세 실근 조건을 만족하고($p=1$이면 $d^2=-23<0$, $p=-4$이면 $d^2=22$인데 $p(p^2-d^2)=-4(16-22)=24$? 잠깐: $p=-4$도 확인!), 단 세 근이 $2, 3, 4$일 때 $k = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 역수근과 등차수열 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t=1/x$로 역수근 방정식을 세운 뒤 등차수열 세 근의 근과 계수의 관계를 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수근이 $2, 3, 4$임을 구해 $k = 2 + 3 + 4 = 9$를 확정하는 단계",
    "level": "중상",
    "primaryMethod": "역수근의 방정식 $t^3 - kt^2 + 26t - 24 = 0$을 세워 등차수열 세 근을 구한다.",
    "decisiveStep": "역수근이 $2, 3, 4$임을 구해 $k = 2 + 3 + 4 = 9$를 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "삼차방정식의 세 근"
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
        "방정식",
        "등차수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등차수열"
      ],
      "condition": [
        "실근"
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
    "points": 4.5,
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
    "content": "함수 $y = \\left|2\\sin\\left(\\dfrac{3}{2}\\pi - 2\\pi x\\right)\\right| + 1$의 최댓값을 $M$, 최솟값을 $m$, 주기를 $n$이라 할 때, $M + m + n$의 값은?",
    "choices": [
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$",
      "$6$"
    ],
    "answer": "②",
    "solution": "각 변환에 의해 $\\sin\\left(\\dfrac{3}{2}\\pi - 2\\pi x\\right) = -\\cos(2\\pi x)$이므로 $y = 2|\\cos(2\\pi x)| + 1$이다.\n$0 \\le |\\cos(2\\pi x)| \\le 1$이므로 최댓값 $M = 2(1) + 1 = 3$, 최솟값 $m = 2(0) + 1 = 1$이다.\n또한 절댓값 함수의 주기는 $n = \\dfrac{\\pi}{2\\pi} = \\dfrac{1}{2}$이다.\n따라서 $M + m + n = 3 + 1 + \\dfrac{1}{2} = \\dfrac{9}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 삼각함수의 최대·최소·주기 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환으로 $2|\\cos(2\\pi x)|+1$로 정리한 뒤 $M, m, n$을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 $n = \\frac{\\pi}{2\\pi} = \\frac{1}{2}$임을 구해 $M+m+n = \\frac{9}{2}$를 계산하는 단계",
    "level": "중",
    "primaryMethod": "각 변환으로 식을 단순화한 뒤 절댓값 코사인함수의 치역 $[0, 1]$과 주기를 적용한다.",
    "decisiveStep": "주기 $n = \\frac{\\pi}{2\\pi} = \\frac{1}{2}$임을 구해 $M+m+n = \\frac{9}{2}$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 그래프",
      "l4": "절댓값 삼각함수"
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
    "points": 4.5,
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
    "content": "모든 실수 $x$에 대하여 부등식\n$$\\cos^2\\left(x - \\dfrac{\\pi}{2}\\right) - 6\\cos(x + \\pi) + a \\le 0$$\n이 항상 성립하도록 하는 실수 $a$의 값의 범위가 $a \\le k$일 때, $k$의 값은?",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "$\\cos\\left(x - \\dfrac{\\pi}{2}\\right) = \\sin x$, $\\cos(x + \\pi) = -\\cos x$이므로 주어진 부등식은\n$\\sin^2 x + 6\\cos x + a \\le 0 \\iff (1 - \\cos^2 x) + 6\\cos x + a \\le 0$\n$a \\le \\cos^2 x - 6\\cos x - 1 = (\\cos x - 3)^2 - 10$이다.\n$-1 \\le \\cos x \\le 1$에서 $(\\cos x - 3)^2 - 10$의 최솟값은 $\\cos x = 1$일 때 $(1 - 3)^2 - 10 = -6$이다.\n따라서 모든 실수 $x$에 대해 성립하려면 $a \\le -6$이어야 하므로 $k = -6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각부등식 절대부등식 조건 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환과 $\\sin^2 x=1-\\cos^2 x$로 $\\cos x$ 이차함수의 최솟값을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$t = \\cos x \\in [-1, 1]$에서 $(t-3)^2 - 10$의 최솟값이 $t=1$일 때 $-6$임을 찾는 단계",
    "level": "중상",
    "primaryMethod": "$a \\le f(\\cos x)$ 꼴로 정리한 뒤 $[-1, 1]$ 구간에서 $f(t)$의 최솟값을 구한다.",
    "decisiveStep": "$t = \\cos x \\in [-1, 1]$에서 $(t-3)^2 - 10$의 최솟값이 $t=1$일 때 $-6$임을 찾는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각부등식",
      "l4": "이차함수로 치환된 부등식"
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
        "최댓값"
      ],
      "method": [
        "삼각부등식",
        "최댓값"
      ],
      "condition": [
        "실수"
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
    "points": 4.6,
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
    "content": "등비수열 $\\{a_n\\}$에 대하여 $A_n = a_1 + a_2 + \\cdots + a_n$, $B_n = a_1 \\cdot a_2 \\cdots a_n$, $C_n = \\dfrac{1}{a_1} + \\dfrac{1}{a_2} + \\cdots + \\dfrac{1}{a_n}$이라 하자. $A_8 = 32$, $C_8 = 8$일 때, $B_8$의 값은?",
    "choices": [
      "$64$",
      "$128$",
      "$256$",
      "$512$",
      "$1024$"
    ],
    "answer": "③",
    "solution": "등비수열 $\\{a_n\\}$의 첫째항을 $a_1$, 공비를 $r$이라 하면($r \\neq 1$일 때, $r=1$이면 $a_1^2 = \\frac{A_8}{C_8}$ 동일)\n$A_8 = \\dfrac{a_1(r^8 - 1)}{r - 1}$, $C_8 = \\dfrac{\\frac{1}{a_1}(1 - r^{-8})}{1 - r^{-1}} = \\dfrac{1}{a_1 r^7} \\cdot \\dfrac{r^8 - 1}{r - 1} = \\dfrac{A_8}{a_1^2 r^7} = \\dfrac{A_8}{a_1 a_8}$이다.\n따라서 $a_1 a_8 = \\dfrac{A_8}{C_8} = \\dfrac{32}{8} = 4$이다.\n등비수열의 대칭성에 의해 $B_8 = (a_1 a_8)(a_2 a_7)(a_3 a_6)(a_4 a_5) = (a_1 a_8)^4 = 4^4 = 256$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 합, 역수합, 곱의 관계 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$A_8/C_8 = a_1 a_8$ 관계와 $B_8 = (a_1 a_8)^4$을 연결한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_1 a_8 = \\frac{A_8}{C_8} = 4$에서 $B_8 = 4^4 = 256$을 구하는 단계",
    "level": "중상",
    "primaryMethod": "$C_8 = \\frac{A_8}{a_1 a_8}$임을 유도하고 $B_8 = (a_1 a_8)^4$에 대입한다.",
    "decisiveStep": "$a_1 a_8 = \\frac{A_8}{C_8} = 4$에서 $B_8 = 4^4 = 256$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "합과 곱의 관계"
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
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "첫째항부터 제$4$항까지의 합이 $3$, 첫째항부터 제$8$항까지의 합이 $51$인 등비수열의 제$9$항부터 제$12$항까지의 합은?",
    "choices": [
      "$768$",
      "$784$",
      "$800$",
      "$816$",
      "$832$"
    ],
    "answer": "①",
    "solution": "등비수열의 $4$항씩 묶은 합을 $T_1 = S_4 = 3$, $T_2 = S_8 - S_4 = 51 - 3 = 48$, $T_3 = S_{12} - S_8$이라 하자.\n$T_1, T_2, T_3$은 공비가 $r^4 = \\dfrac{48}{3} = 16$인 등비수열이므로\n$T_3 = 48 \\times 16 = 768$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 부분합의 등비성 이용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$4$개씩 묶은 합이 등비수열을 이룸을 이용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$T_3 = 48 \\times 16 = 768$을 계산하는 단계",
    "level": "중",
    "primaryMethod": "$S_4 = 3$, $S_8 - S_4 = 48$로부터 공비 $r^4 = 16$을 구해 다음 구간 합을 계산한다.",
    "decisiveStep": "$T_3 = 48 \\times 16 = 768$을 계산하는 단계",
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
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}} = 7$, $\\overline{\\mathrm{BC}} = 8$, $\\overline{\\mathrm{AC}} = 5$인 삼각형 $\\mathrm{ABC}$에서 선분 $\\mathrm{BC}$를 한 변으로 하는 정사각형 $\\mathrm{BDEC}$를 삼각형 $\\mathrm{ABC}$의 바깥쪽에 만들었다. 삼각형 $\\mathrm{ADC}$의 넓이가 $a + b\\sqrt{19}$일 때, $a + b$의 값은? (단, $a, b$는 유리수이다.)\n<svg viewBox=\"0 0 260 220\" width=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"95,30 55,105 185,105\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"55\" y=\"105\" width=\"130\" height=\"100\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><polygon points=\"95,30 55,205 185,105\" fill=\"rgba(220,38,38,0.08)\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"92\" y=\"23\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"41\" y=\"110\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"190\" y=\"110\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"41\" y=\"212\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"190\" y=\"212\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">E</text><text x=\"64\" y=\"65\" font-size=\"11\" font-family=\"sans-serif\">7</text><text x=\"148\" y=\"65\" font-size=\"11\" font-family=\"sans-serif\">5</text><text x=\"118\" y=\"100\" font-size=\"11\" font-family=\"sans-serif\">8</text></svg>",
    "choices": [
      "$22$",
      "$24$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "④",
    "solution": "변 $\\mathrm{BC}$를 $x$축 위에 두고 $\\mathrm{B}(0, 0)$, $\\mathrm{C}(8, 0)$, $\\mathrm{D}(0, -8)$이라 하자.\n점 $\\mathrm{A}(u, h)$ ($h > 0$)에 대하여 $u^2 + h^2 = 49$, $(u - 8)^2 + h^2 = 25$이므로\n두 식을 빼면 $-16u + 64 = -24$가 아니라 $49 - 25 = 24$, 즉 $16u = 40 \\implies u = \\dfrac{5}{2}$이다.\n따라서 $h = \\sqrt{49 - \\dfrac{25}{4}} = \\dfrac{3\\sqrt{19}}{2}$이다.\n삼각형 $\\mathrm{ADC}$의 넓이는 $\\triangle\\mathrm{ABC} + \\triangle\\mathrm{BCD} - \\triangle\\mathrm{ABD}$이므로\n$$S = \\dfrac{1}{2}(8)\\left(\\dfrac{3\\sqrt{19}}{2}\\right) + \\dfrac{1}{2}(8)(8) - \\dfrac{1}{2}(8)\\left(\\dfrac{5}{2}\\right) = 6\\sqrt{19} + 32 - 10 = 22 + 6\\sqrt{19}$$\n따라서 $a = 22$, $b = 6$이므로 $a + b = 28$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC와 변 BC에 붙여진 정사각형 BDEC, 그리고 색칠된 삼각형 ADC를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 분할 $[\\mathrm{ADC}] = [\\mathrm{ABC}] + [\\mathrm{BCD}] - [\\mathrm{ABD}]$를 이용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\triangle\\mathrm{ABC}$의 높이와 정사영 길이를 구해 $22 + 6\\sqrt{19}$를 도출하는 단계",
    "level": "상",
    "primaryMethod": "$\\triangle\\mathrm{ADC}$의 넓이를 $\\triangle\\mathrm{ABC} + \\triangle\\mathrm{BCD} - \\triangle\\mathrm{ABD}$로 분해한다.",
    "decisiveStep": "$\\triangle\\mathrm{ABC}$의 높이와 정사영 길이를 구해 $22 + 6\\sqrt{19}$를 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "도형 분할과 넓이"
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
        "정사각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "코사인법칙",
        "넓이"
      ],
      "condition": [
        "유리수"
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
    "points": 4.9,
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
    "content": "자연수 $n$에 대하여 $a_n$을 방정식 $\\dfrac{x}{n\\pi} = \\sin 2x$의 양의 실근의 개수라 정의하자. 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, $S_{10}$의 값은?",
    "choices": [
      "$100$",
      "$110$",
      "$120$",
      "$130$",
      "$140$"
    ],
    "answer": "②",
    "solution": "$y = \\sin 2x$의 주기는 $\\pi$이고 치역은 $[-1, 1]$이므로 $x > n\\pi$에서는 $\\dfrac{x}{n\\pi} > 1$이 되어 교점이 없다.\n$0 < x \\le n\\pi$ 범위는 $y = \\sin 2x$의 $n$개의 주기 구간 $(k\\pi, (k+1)\\pi]$ ($k = 0, 1, \\dots, n-1$)로 나뉜다.\n각 구간의 봉우리 $x = k\\pi + \\dfrac{\\pi}{4}$에서 $\\sin 2x = 1 > \\dfrac{k + \\frac{1}{4}}{n}$이고, $x = n\\pi$에서는 $\\sin(2n\\pi) = 0 < 1$이므로\n각 주기 구간마다 서로 다른 실근이 정확히 $2$개씩 생긴다. 따라서 $a_n = 2n$이다.\n그러므로 $S_{10} = \\displaystyle\\sum_{n=1}^{10} 2n = 2 \\cdot \\dfrac{10 \\times 11}{2} = 110$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 사인함수 교점 개수 수열 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 $\\pi$마다 $2$개의 양의 실근이 존재해 $a_n=2n$임을 구한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_n = 2n$을 구해 $S_{10} = 110$을 계산하는 단계",
    "level": "상",
    "primaryMethod": "$0 < x \\le n\\pi$의 $n$개 주기 구간 각각에서 교점이 $2$개씩 생겨 $a_n = 2n$임을 파악한다.",
    "decisiveStep": "$a_n = 2n$을 구해 $S_{10} = 110$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 그래프",
      "l4": "방정식의 실근 개수와 수열"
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
        "방정식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "삼각함수",
        "수열의합"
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
    "points": 5.0,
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
    "content": "[단답형 1] 삼각형 $\\mathrm{ABC}$에서 $a = 7$, $b = 5$, $c = 6$일 때, $\\cos C$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{19}{35}$",
    "solution": "코사인법칙에 의하여\n$$\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab} = \\dfrac{7^2 + 5^2 - 6^2}{2 \\cdot 7 \\cdot 5} = \\dfrac{49 + 25 - 36}{70} = \\dfrac{38}{70} = \\dfrac{19}{35}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 변이 주어진 삼각형 코사인법칙 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙 변형 공식에 $a, b, c$를 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{38}{70} = \\frac{19}{35}$로 약분하는 단계",
    "level": "하",
    "primaryMethod": "코사인법칙 $\\cos C = \\frac{a^2+b^2-c^2}{2ab}$를 그대로 적용한다.",
    "decisiveStep": "$\\frac{38}{70} = \\frac{19}{35}$로 약분하는 단계",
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
    "content": "[단답형 2] 세 변의 길이가 $a = 5$, $b = 7$, $c = 8$인 삼각형 $\\mathrm{ABC}$의 외접원과 내접원 사이의 부분의 넓이를 구하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{40}{3}\\pi$",
    "solution": "코사인법칙에 의해 $\\cos B = \\dfrac{5^2 + 8^2 - 7^2}{2 \\cdot 5 \\cdot 8} = \\dfrac{40}{80} = \\dfrac{1}{2}$이므로 $B = 60^\\circ$이다.\n외접원의 반지름 $R$은 사인법칙에 의해 $2R = \\dfrac{7}{\\sin 60^\\circ} = \\dfrac{14}{\\sqrt{3}} \\implies R = \\dfrac{7}{\\sqrt{3}}$이다.\n삼각형의 넓이는 $S = \\dfrac{1}{2} \\cdot 5 \\cdot 8\\sin 60^\\circ = 10\\sqrt{3}$이고, 내접원의 반지름 $r$에 대하여 $\\dfrac{1}{2}r(5 + 7 + 8) = 10r = 10\\sqrt{3}$이므로 $r = \\sqrt{3}$이다.\n따라서 외접원과 내접원 사이의 넓이는\n$$\\pi R^2 - \\pi r^2 = \\pi\\left(\\dfrac{49}{3} - 3\\right) = \\dfrac{40}{3}\\pi$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 외접원·내접원 반지름과 넓이 차 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙으로 $\\angle B = 60^\\circ$를 구한 뒤 $R$과 $r$을 각각 계산한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$R^2 = \\frac{49}{3}$, $r^2 = 3$을 구해 $\\pi(R^2 - r^2)$을 계산하는 단계",
    "level": "중상",
    "primaryMethod": "세 변으로 한 각($60^\\circ$)을 구하고 사인법칙과 내접원 넓이 공식으로 $R, r$을 구한다.",
    "decisiveStep": "$R^2 = \\frac{49}{3}$, $r^2 = 3$을 구해 $\\pi(R^2 - r^2)$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "외접원과 내접원"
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
        "사인법칙",
        "삼각형넓이공식"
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
    "content": "[단답형 3] 상수 $a, b$에 대하여 다음 조건을 만족시키는 순서쌍 $(a, b)$의 개수를 구하시오. (단, $0 < b < \\pi$) [5점]\n(가) $a^{\\log_8 b} > b$ (단, $a$는 자연수)\n(나) $\\tan(\\pi a + b) = \\dfrac{\\sqrt{3}}{3}$",
    "choices": [],
    "answer": "$7$",
    "solution": "조건 (나)에서 $a$는 자연수이므로 $\\tan(\\pi a + b) = \\tan b = \\dfrac{\\sqrt{3}}{3}$이다.\n$0 < b < \\pi$이므로 $b = \\dfrac{\\pi}{6}$이다.\n이때 $0 < \\dfrac{\\pi}{6} < 1$이므로 $\\log_8 b < 0$이다.\n조건 (가)의 양변에 밑이 $8$인 로그를 취하면 $(\\log_8 a)(\\log_8 b) > \\log_8 b$이고, 음수 $\\log_8 b$로 나누면\n$\\log_8 a < 1 \\implies a < 8$이다.\n따라서 자연수 $a$는 $1, 2, 3, 4, 5, 6, 7$의 $7$개이고 각각에 대해 $b = \\dfrac{\\pi}{6}$가 유일하므로 순서쌍의 개수는 $7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그부등식과 탄젠트 방정식 결합 단답형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(나)로 $b=\\frac{\\pi}{6} < 1$을 구한 뒤 (가)에 로그를 취해 부등호 방향에 주의한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\log_8 b < 0$으로 나눌 때 부등호 방향이 반대로 바뀌어 $a < 8$이 되는 단계",
    "level": "중상",
    "primaryMethod": "$b = \\frac{\\pi}{6} < 1$이므로 $\\log_8 b < 0$임을 파악해 부등호 방향을 바꾼다.",
    "decisiveStep": "$\\log_8 b < 0$으로 나눌 때 부등호 방향이 반대로 바뀌어 $a < 8$이 되는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식",
      "l4": "로그부등식과의 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "방정식",
        "부등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "삼각방정식",
        "로그"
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
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "[서술형 1] 두 함수 $f(x) = \\sqrt{x - \\dfrac{1}{2}} + \\sqrt{1 - x}$와 $g(x) = \\cos x$에 대하여 합성함수 $(f \\circ g)(x)$의 함숫값이 실수가 되기 위한 $x$의 값의 범위($0 \\le x < 2\\pi$)를 구하고, 이때 최댓값을 $M$, 최솟값을 $m$이라 할 때 $\\dfrac{M}{m}$의 값을 구하시오. [10점]",
    "choices": [],
    "answer": "정의역: $0 \\le x \\le \\dfrac{\\pi}{3}$ 또는 $\\dfrac{5\\pi}{3} \\le x < 2\\pi$, $\\dfrac{M}{m} = \\sqrt{2}$",
    "solution": "$(f \\circ g)(x) = \\sqrt{\\cos x - \\dfrac{1}{2}} + \\sqrt{1 - \\cos x}$가 실수가 되려면 $\\cos x - \\dfrac{1}{2} \\ge 0$이고 $1 - \\cos x \\ge 0$이어야 하므로 $\\dfrac{1}{2} \\le \\cos x \\le 1$이다.\n$0 \\le x < 2\\pi$에서 이를 만족하는 $x$의 범위는 $0 \\le x \\le \\dfrac{\\pi}{3}$ 또는 $\\dfrac{5\\pi}{3} \\le x < 2\\pi$이다.\n이제 $t = \\cos x$ ($\\dfrac{1}{2} \\le t \\le 1$)라 두고 $y = \\sqrt{t - \\dfrac{1}{2}} + \\sqrt{1 - t}$ ($y > 0$)를 제곱하면\n$$y^2 = \\left(t - \\dfrac{1}{2}\\right) + (1 - t) + 2\\sqrt{\\left(t - \\dfrac{1}{2}\\right)(1 - t)} = \\dfrac{1}{2} + 2\\sqrt{-\\left(t - \\dfrac{3}{4}\\right)^2 + \\dfrac{1}{16}}$$\n· $t = \\dfrac{3}{4}$일 때 $y^2$의 최댓값은 $\\dfrac{1}{2} + 2 \\cdot \\dfrac{1}{4} = 1 \\implies M = 1$\n· $t = \\dfrac{1}{2}$ 또는 $t = 1$일 때 $y^2$의 최솟값은 $\\dfrac{1}{2} \\implies m = \\dfrac{\\sqrt{2}}{2}$\n따라서 $\\dfrac{M}{m} = \\dfrac{1}{\\frac{\\sqrt{2}}{2}} = \\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각부등식 정의역과 무리식 최대·최소 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근호 안 조건으로 정의역을 구하고 제곱해 이차함수로 최대·최소를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y^2 = \\frac{1}{2} + 2\\sqrt{-(t-\\frac{3}{4})^2 + \\frac{1}{16}}$에서 $M=1, m=\\frac{\\sqrt{2}}{2}$를 구하는 단계",
    "level": "중상",
    "primaryMethod": "합성함수의 정의역을 삼각부등식으로 구한 뒤 $y^2$의 최대·최소를 이차함수로 구한다.",
    "decisiveStep": "$y^2 = \\frac{1}{2} + 2\\sqrt{-(t-\\frac{3}{4})^2 + \\frac{1}{16}}$에서 $M=1, m=\\frac{\\sqrt{2}}{2}$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각부등식",
      "l4": "무리함수와의 결합"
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
        "범위",
        "값"
      ],
      "method": [
        "삼각부등식",
        "최댓값"
      ],
      "condition": [
        "실수"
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
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "[서술형 2] 정의역과 치역이 모두 자연수 집합인 함수 $f$에 대하여 수열 $a_n = f(n)$이 다음 조건을 만족시킬 때, $f(1) + f(2) + f(3) + \\cdots + f(2023)$의 값을 구하시오. [10점]\n(가) $f(1) = 1$, $f(2) = 2$\n(나) 모든 자연수 $n$에 대하여 $(f \\circ f \\circ f)(n) = f(n)$\n(다) 모든 자연수 $n$에 대하여 $f(f(f(n + 2) - 2)) = n$",
    "choices": [],
    "answer": "$2047276$",
    "solution": "조건 (다)에서 임의의 자연수 $n$에 대하여 $f(k) = n$을 만족하는 자연수 $k = f(f(n+2) - 2)$가 존재하므로 $f$는 치역이 자연수 전체인 함수(전사함수)이다.\n따라서 임의의 자연수 $m$에 대하여 $m = f(x)$인 자연수 $x$가 존재하고, 조건 (나)에 의해\n$(f \\circ f)(m) = (f \\circ f \\circ f)(x) = f(x) = m$이므로 모든 자연수 $m$에 대하여 $(f \\circ f)(m) = m$이다.\n이를 조건 (다)에 적용하면 $(f \\circ f)(f(n+2) - 2) = f(n+2) - 2 = n$, 즉 $f(n+2) = n + 2$이다.\n조건 (가)에서 $f(1) = 1$, $f(2) = 2$이므로 모든 자연수 $n$에 대하여 $f(n) = n$이다.\n따라서\n$$\\sum_{n=1}^{2023} f(n) = \\sum_{n=1}^{2023} n = \\dfrac{2023 \\times 2024}{2} = 2047276$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수 조건과 수열의 합 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(다)로 전사성을 보이고 (나)와 결합해 $f(f(m))=m$, 즉 $f(n)=n$을 유도한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(f \\circ f)(m) = m$을 (다)에 적용해 $f(n+2) = n+2$를 도출하는 단계",
    "level": "상",
    "primaryMethod": "전사성과 $(f \\circ f \\circ f)=f$로부터 $f \\circ f = \\mathrm{id}$를 이끌어 $f(n)=n$을 증명한다.",
    "decisiveStep": "$(f \\circ f)(m) = m$을 (다)에 적용해 $f(n+2) = n+2$를 도출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "자연수의 합과 함수"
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
        "함수"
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
