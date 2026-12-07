window.examTitle = "20_매산여고_1학기_기말_고2_수학I_유사2";
window.examDisplayTitle = "20_매산여고 1학기 기말 고2 수학I (유사2)";
window.examMeta = {
  "stem": "20_매산여고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/20_매산여고_1학기_기말_고2_수학I.js",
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
    "subUnitKey": "H15-M1-08-SEQUENCE_TERM",
    "conceptClusterKey": "H15-M1-08-SEQUENCE_TERM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "수열 $\\{a_n\\}$의 일반항이 $a_n = n^2 + 3$일 때, $a_3 + a_6$의 값은?",
    "choices": [
      "$45$",
      "$48$",
      "$51$",
      "$54$",
      "$57$"
    ],
    "answer": "③",
    "solution": "$a_3 = 3^2 + 3 = 12$, $a_6 = 6^2 + 3 = 39$이므로 $a_3 + a_6 = 12 + 39 = 51$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 대입 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n=3, 6$을 일반항에 대입해 합산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$12 + 39 = 51$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "주어진 일반항 식에 $n=3, 6$을 직접 대입한다.",
    "decisiveStep": "$12 + 39 = 51$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "수열의 뜻",
      "l4": "일반항 대입"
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
        "일반항"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_SEQUENCE_APPLICATION",
    "templateKey": "TPL_H22A_06_SEQUENCE_APPLICATION_121"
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
    "content": "$\\displaystyle\\sum_{k=1}^{12} \\dfrac{4k}{k + 5} + \\sum_{k=1}^{12} \\dfrac{20}{k + 5}$의 값은?",
    "choices": [
      "$48$",
      "$52$",
      "$56$",
      "$60$",
      "$64$"
    ],
    "answer": "①",
    "solution": "두 시그마를 합치면 $\\displaystyle\\sum_{k=1}^{12} \\dfrac{4(k + 5)}{k + 5} = \\sum_{k=1}^{12} 4 = 4 \\times 12 = 48$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 결합 약분 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 시그마를 하나로 합쳐 분모 $(k+5)$를 약분한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{4(k+5)}{k+5} = 4$로 단순화해 $48$을 구하는 단계",
    "level": "하",
    "primaryMethod": "시그마의 성질로 합친 뒤 분자를 묶어 약분한다.",
    "decisiveStep": "$\\frac{4(k+5)}{k+5} = 4$로 단순화해 $48$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "시그마의 뜻과 성질",
      "l4": "합치기와 약분"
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
    "hold": "",
    "problemTypeKey": "PT_H22A_07_SIGMA_NOTATION",
    "templateKey": "TPL_H22A_07_SIGMA_NOTATION_123"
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
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "첫째항이 $-5$이고, $a_6 = 15$인 등차수열 $\\{a_n\\}$에서 $a_{11}$의 값은?",
    "choices": [
      "$27$",
      "$29$",
      "$31$",
      "$33$",
      "$35$"
    ],
    "answer": "⑤",
    "solution": "공차를 $d$라 하면 $a_6 = -5 + 5d = 15 \\implies d = 4$이다.\n따라서 $a_{11} = -5 + 10 \\times 4 = 35$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 일반항 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공차 $d=4$를 구한 뒤 $a_{11}$을 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$d = 4$를 구해 $a_{11} = 35$를 도출하는 단계",
    "level": "하",
    "primaryMethod": "$a_6 = a_1 + 5d$에서 공차를 구해 $a_{11}$을 계산한다.",
    "decisiveStep": "$d = 4$를 구해 $a_{11} = 35$를 도출하는 단계",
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
    "hold": "",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_115"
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
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "수열 $\\{a_n\\}$은 첫째항이 $-2$, 공비가 $3$인 등비수열이다. 이 등비수열의 제$5$항 $a_5$의 값은?",
    "choices": [
      "$-486$",
      "$-162$",
      "$-54$",
      "$162$",
      "$486$"
    ],
    "answer": "②",
    "solution": "$a_5 = (-2) \\times 3^{5-1} = -2 \\times 81 = -162$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 일반항 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 공식 $a_1 r^{n-1}$에 직접 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$-2 \\times 3^4 = -162$를 계산하는 단계",
    "level": "하",
    "primaryMethod": "등비수열의 일반항 공식에 $a_1=-2, r=3, n=5$를 대입한다.",
    "decisiveStep": "$-2 \\times 3^4 = -162$를 계산하는 단계",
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
    "hold": "",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_GEOMETRIC_SEQUENCE_118"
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
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "첫째항이 $85$, 공차가 $-4$인 등차수열 $\\{a_n\\}$에서 처음으로 $5$보다 작게 되는 항은 제 몇 항인가?",
    "choices": [
      "제$19$항",
      "제$20$항",
      "제$21$항",
      "제$22$항",
      "제$23$항"
    ],
    "answer": "④",
    "solution": "일반항은 $a_n = 85 - 4(n - 1) = 89 - 4n$이다.\n$89 - 4n < 5 \\iff 4n > 84 \\iff n > 21$이므로 처음으로 $5$보다 작아지는 항은 제$22$항이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 부등식 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 $89 - 4n < 5$를 만족하는 최소 자연수 $n$을 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n > 21$에서 제$22$항임을 구하는 단계",
    "level": "하",
    "primaryMethod": "$a_n < 5$ 부등식을 풀어 최소 자연수 $n$을 구한다.",
    "decisiveStep": "$n > 21$에서 제$22$항임을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "부등식 조건"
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
    "hold": "",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_115"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 3.8,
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
    "content": "함수 $f(x)$가 다음 조건을 만족시킬 때, $f\\left(\\dfrac{43}{3}\\right)$의 값은?\n(가) 모든 실수 $x$에 대하여 $f(x + 2) = f(x)$이다.\n(나) $0 \\le x < 2$일 때, $f(x) = \\cos\\pi x$이다.",
    "choices": [
      "$-1$",
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "④",
    "solution": "주기가 $2$이고 $\\dfrac{43}{3}=7\\times 2+\\dfrac{1}{3}$이므로, $f\\left(\\dfrac{43}{3}\\right)=f\\left(\\dfrac{1}{3}\\right)=\\cos\\dfrac{\\pi}{3}=\\dfrac{1}{2}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주기함수와 코사인 특수각 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 $2$를 이용해 구간 $[0, 2)$의 값으로 환원한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 $2$로 환원하여 특수각 코사인 값을 구하는 단계",
    "level": "하",
    "primaryMethod": "주기 $2$를 빼서 $[0, 2)$ 구간으로 옮긴 뒤 함숫값을 계산한다.",
    "decisiveStep": "주기 $2$로 환원하여 특수각 코사인 값을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기함수"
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
        "주기"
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
    "content": "$7$개의 수 $\\sqrt{2},\\; a,\\; b,\\; c,\\; d,\\; e,\\; 6$이 이 순서대로 등차수열을 이룰 때, $a + 2b + 4c + 2d + e$의 값은?",
    "choices": [
      "$30 + 5\\sqrt{2}$",
      "$24 + 5\\sqrt{2}$",
      "$30 + 4\\sqrt{2}$",
      "$24 + 4\\sqrt{2}$",
      "$36 + 5\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "등차중항의 성질에 의해 $a + e = b + d = 2c$이고, $c = \\dfrac{\\sqrt{2} + 6}{2}$이다.\n따라서\n$$a + 2b + 4c + 2d + e = (a + e) + 2(b + d) + 4c = 2c + 4c + 4c = 10c = 5(\\sqrt{2} + 6) = 30 + 5\\sqrt{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항 대칭 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭항 쌍 $a+e=b+d=2c$로 묶어 $10c$를 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$10c = 5(\\sqrt{2} + 6) = 30 + 5\\sqrt{2}$를 구하는 단계",
    "level": "중하",
    "primaryMethod": "공차를 직접 구하지 않고 대칭항의 합 $a+e = b+d = 2c$를 이용한다.",
    "decisiveStep": "$10c = 5(\\sqrt{2} + 6) = 30 + 5\\sqrt{2}$를 구하는 단계",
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
        "값"
      ],
      "method": [
        "등차중항"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_116"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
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
    "content": "삼각형 $\\mathrm{ABC}$에서 등식 $\\sin^2 A + \\sin^2 B = 2\\sin A\\sin(A + C)$가 성립할 때, 삼각형 $\\mathrm{ABC}$는 어떤 삼각형인가?",
    "choices": [
      "정삼각형",
      "$A = 90^\\circ$인 직각삼각형",
      "$B = 90^\\circ$인 직각삼각형",
      "$b = c$인 이등변삼각형",
      "$a = b$인 이등변삼각형"
    ],
    "answer": "⑤",
    "solution": "삼각형 $\\mathrm{ABC}$에서 $A + B + C = \\pi$이므로 $\\sin(A + C) = \\sin(\\pi - B) = \\sin B$이다.\n주어진 식에 대입하면 $\\sin^2 A + \\sin^2 B = 2\\sin A\\sin B \\implies (\\sin A - \\sin B)^2 = 0$이다.\n따라서 $\\sin A = \\sin B$이고 사인법칙에 의해 $a = b$인 이등변삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 내각 관계와 사인법칙 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sin(A+C)=\\sin B$를 대입해 완전제곱식으로 정리한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin A = \\sin B$에서 $a = b$를 도출하는 단계",
    "level": "중하",
    "primaryMethod": "$\\sin(A+C) = \\sin B$를 이용해 $(\\sin A - \\sin B)^2 = 0$을 얻는다.",
    "decisiveStep": "$\\sin A = \\sin B$에서 $a = b$를 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "삼각형의 모양 결정"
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
        "성질"
      ],
      "method": [
        "사인법칙",
        "삼각함수의성질"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_05_SINE_LAW",
    "templateKey": "TPL_H22A_05_SINE_LAW_SHAPE"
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
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "등비수열 $\\{a_n\\}$에서 $a_1 + a_2 + \\cdots + a_8 = 20$, $a_9 + a_{10} + \\cdots + a_{16} = 30$일 때, $a_1 + a_2 + \\cdots + a_{24}$의 값은?",
    "choices": [
      "$90$",
      "$95$",
      "$100$",
      "$105$",
      "$110$"
    ],
    "answer": "②",
    "solution": "$8$항씩 묶은 합을 $A_1 = 20$, $A_2 = 30$, $A_3 = a_{17} + \\cdots + a_{24}$라 하자.\n$A_1, A_2, A_3$은 공비가 $r^8 = \\dfrac{30}{20} = \\dfrac{3}{2}$인 등비수열이므로 $A_3 = 30 \\times \\dfrac{3}{2} = 45$이다.\n따라서 $a_1 + a_2 + \\cdots + a_{24} = 20 + 30 + 45 = 95$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 부분합의 등비성 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$8$항씩 묶은 합이 공비 $\\frac{3}{2}$인 등비수열임을 이용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A_3 = 30 \\times \\frac{3}{2} = 45$를 더해 $95$를 구하는 단계",
    "level": "중하",
    "primaryMethod": "$8$항씩 묶은 합의 공비 $r^8 = \\frac{3}{2}$을 구해 $S_{24}$를 계산한다.",
    "decisiveStep": "$A_3 = 30 \\times \\frac{3}{2} = 45$를 더해 $95$를 구하는 단계",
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
    "hold": "",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_GEOMETRIC_SEQUENCE_120"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 6$, $\\overline{\\mathrm{AC}} = 3$이고 $A = 120^\\circ$이다. $\\angle\\mathrm{A}$의 이등분선이 변 $\\mathrm{BC}$와 만나는 점을 $\\mathrm{D}$라 할 때, $\\overline{\\mathrm{AD}}$의 길이는?",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$\\sqrt{3}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{AD}} = x$라 하면 $\\triangle\\mathrm{ABC} = \\triangle\\mathrm{ABD} + \\triangle\\mathrm{ACD}$이므로\n$$\\dfrac{1}{2} \\cdot 6 \\cdot 3\\sin 120^\\circ = \\dfrac{1}{2} \\cdot 6 \\cdot x\\sin 60^\\circ + \\dfrac{1}{2} \\cdot 3 \\cdot x\\sin 60^\\circ$$\n$18 = 9x \\implies x = 2$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "원문 AB=6과 AC=3, 실제 ∠A=120°를 보존하고 내부 이등분선을 BC까지 그린다. 전체 120°는 발문에 있고 그림은 두 각의 같음만 표시하며 AD의 길이는 숨긴다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 넓이 합 $\\triangle\\mathrm{ABC} = \\triangle\\mathrm{ABD} + \\triangle\\mathrm{ACD}$를 이용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$18 = 9x$에서 $\\overline{\\mathrm{AD}} = 2$를 구하는 단계",
    "level": "중하",
    "primaryMethod": "넓이 분할 공식을 이용해 각이등분선 $\\overline{\\mathrm{AD}}$의 길이를 구한다.",
    "decisiveStep": "$18 = 9x$에서 $\\overline{\\mathrm{AD}} = 2$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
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
        "삼각형넓이공식"
      ],
      "condition": []
    },
    "hold": "",
    "subUnit": "삼각함수의 관계",
    "problemTypeKey": "PT_H22A_05_TRIANGLE_AREA",
    "templateKey": "TPL_H22A_05_TRIANGLE_AREA_114",
    "image": "assets/images/20_매산여고_1학기_기말_고2_수학I_유사2/q10-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/20_매산여고_1학기_기말_고2_수학I_유사2/q10-problem.plan.json"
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
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "부등식 $\\sin^2 x - 6\\sin x - a + 10 \\ge 0$이 모든 실수 $x$에 대하여 항상 성립하도록 하는 실수 $a$의 최댓값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$t = \\sin x$라 하면 $-1 \\le t \\le 1$이고, 주어진 부등식은 $a \\le t^2 - 6t + 10 = (t - 3)^2 + 1$이다.\n$-1 \\le t \\le 1$에서 $(t - 3)^2 + 1$의 최솟값은 $t = 1$일 때 $(1 - 3)^2 + 1 = 5$이다.\n따라서 $a \\le 5$이므로 실수 $a$의 최댓값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각부등식 절대부등식 조건 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t = \\sin x \\in [-1, 1]$에서 이차함수의 최솟값을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 $t=3$이 범위 밖이므로 $t=1$에서 최솟값 $5$를 갖는 단계",
    "level": "중",
    "primaryMethod": "$t = \\sin x \\in [-1, 1]$로 치환해 이차함수의 최솟값을 구한다.",
    "decisiveStep": "축 $t=3$이 범위 밖이므로 $t=1$에서 최솟값 $5$를 갖는 단계",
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
    "hold": "",
    "standardUnitOrder": 7,
    "standardUnit": "삼각방정식과 삼각부등식",
    "subUnit": "삼각부등식",
    "problemTypeKey": "PT_TRIGONOMETRIC_INEQUALITY"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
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
    "content": "지면에 수직으로 서 있는 나무의 높이 $\\overline{\\mathrm{PQ}}$를 구하기 위하여 지면 위에서 $20\\,\\mathrm{m}$ 떨어진 두 지점 $\\mathrm{A, B}$에서 각의 크기를 측정하였더니 $\\angle\\mathrm{PAQ} = 30^\\circ$, $\\angle\\mathrm{QAB} = 75^\\circ$, $\\angle\\mathrm{QBA} = 60^\\circ$이었다. 나무의 높이 $\\overline{\\mathrm{PQ}}$는? (단, $Q$는 나무의 밑동, $P$는 꼭대기이다.)",
    "choices": [
      "$5\\sqrt{2}\\,\\mathrm{m}$",
      "$10\\,\\mathrm{m}$",
      "$5\\sqrt{6}\\,\\mathrm{m}$",
      "$10\\sqrt{2}\\,\\mathrm{m}$",
      "$10\\sqrt{3}\\,\\mathrm{m}$"
    ],
    "answer": "④",
    "solution": "지면 위의 $\\triangle\\mathrm{QAB}$에서 $\\angle\\mathrm{AQB} = 180^\\circ - (75^\\circ + 60^\\circ) = 45^\\circ$이다.\n사인법칙에 의해 $\\dfrac{\\overline{\\mathrm{AQ}}}{\\sin 60^\\circ} = \\dfrac{20}{\\sin 45^\\circ} \\implies \\overline{\\mathrm{AQ}} = \\dfrac{20 \\cdot \\frac{\\sqrt{3}}{2}}{\\frac{\\sqrt{2}}{2}} = 10\\sqrt{6}\\,(\\mathrm{m})$이다.\n직각삼각형 $\\mathrm{PQA}$에서 $\\overline{\\mathrm{PQ}} = \\overline{\\mathrm{AQ}}\\tan 30^\\circ = 10\\sqrt{6} \\cdot \\dfrac{1}{\\sqrt{3}} = 10\\sqrt{2}\\,(\\mathrm{m})$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "solid-figure-v1",
      "reason": "사인법칙과 지면에 수직인 고정 3차원 좌표로 주어진 AB=20m와 세 각을 실측 검증하며, 수직 나무 PQ의 계산 길이는 인쇄하지 않는다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\triangle\\mathrm{QAB}$에 사인법칙을 적용해 $\\overline{\\mathrm{AQ}}$를 구한 뒤 $\\tan 30^\\circ$를 곱한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{\\mathrm{AQ}} = 10\\sqrt{6}$에 $\\tan 30^\\circ$를 곱해 $10\\sqrt{2}$를 구하는 단계",
    "level": "중",
    "primaryMethod": "$\\angle\\mathrm{AQB} = 45^\\circ$를 구해 사인법칙으로 $\\overline{\\mathrm{AQ}}$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AQ}} = 10\\sqrt{6}$에 $\\tan 30^\\circ$를 곱해 $10\\sqrt{2}$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "입체 측량"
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
        "삼각비"
      ],
      "condition": []
    },
    "hold": "",
    "subUnit": "삼각함수의 관계",
    "problemTypeKey": "PT_H22A_05_SINE_LAW",
    "templateKey": "TPL_H22A_05_SINE_LAW_110",
    "image": "assets/images/20_매산여고_1학기_기말_고2_수학I_유사2/q12-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/20_매산여고_1학기_기말_고2_수학I_유사2/q12-problem.plan.json"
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
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "이차방정식 $x^2 - 4x - 3 = 0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\dfrac{1}{5}\\displaystyle\\sum_{k=1}^{12} k(k + \\alpha)(k + \\beta)$의 값은?",
    "choices": [
      "$1680$",
      "$1685$",
      "$1690$",
      "$1695$",
      "$1700$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의해 $\\alpha + \\beta = 4$, $\\alpha\\beta = -3$이다.\n따라서 $k(k + \\alpha)(k + \\beta) = k\\{k^2 + (\\alpha + \\beta)k + \\alpha\\beta\\} = k^3 + 4k^2 - 3k$이므로\n$$\\sum_{k=1}^{12} (k^3 + 4k^2 - 3k) = \\left(\\dfrac{12 \\times 13}{2}\\right)^2 + 4 \\cdot \\dfrac{12 \\times 13 \\times 25}{6} - 3 \\cdot \\dfrac{12 \\times 13}{2} = 6084 + 2600 - 234 = 8450$$\n따라서 발문의 식은 $\\dfrac{1}{5}\\times8450=1690$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 거듭제곱의 합 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$k^3 + 4k^2 - 3k$로 전개해 거듭제곱의 합 공식을 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sum_{k=1}^{12} (k^3 + 4k^2 - 3k)$를 계산하는 단계",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 피합식을 $k$의 $3$차 다항식으로 전개한다.",
    "decisiveStep": "$\\sum_{k=1}^{12} (k^3 + 4k^2 - 3k)$를 계산하는 단계",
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
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_07_SEQUENCE_SUM",
    "templateKey": "TPL_H22A_07_SEQUENCE_SUM_125"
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
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "모든 항이 양수인 수열 $a_1, a_2, a_3, \\dots, a_{12}$가 다음 조건을 만족시킨다.\n(가) $\\dfrac{a_2}{a_1} = \\dfrac{a_4}{a_3} = \\dfrac{a_6}{a_5} = \\dfrac{a_8}{a_7} = \\dfrac{a_{10}}{a_9} = \\dfrac{a_{12}}{a_{11}} = 4$\n(나) $a_{2n-1} = 3n - 2$ ($n = 1, 2, 3, 4, 5, 6$)\n첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, $S_{12}$의 값은?",
    "choices": [
      "$245$",
      "$255$",
      "$265$",
      "$275$",
      "$285$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 $a_{2n} = 4a_{2n-1}$이므로 $a_{2n-1} + a_{2n} = 5a_{2n-1} = 5(3n - 2)$이다.\n따라서\n$$S_{12} = \\sum_{n=1}^{6} (a_{2n-1} + a_{2n}) = 5\\sum_{n=1}^{6} (3n - 2) = 5\\left(3 \\cdot \\dfrac{6 \\times 7}{2} - 12\\right) = 5(63 - 12) = 255$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "군수열형 짝·홀수 항 결합 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_{2n-1} + a_{2n} = 5a_{2n-1}$로 묶어 $n=1\\sim 6$까지 합한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$5\\sum_{n=1}^6 (3n - 2) = 255$를 계산하는 단계",
    "level": "중",
    "primaryMethod": "$a_{2n} = 4a_{2n-1}$을 이용해 두 항씩 묶어 시그마 합으로 계산한다.",
    "decisiveStep": "$5\\sum_{n=1}^6 (3n - 2) = 255$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "짝수항과 홀수항의 합"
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
        "수열의합",
        "등차수열"
      ],
      "condition": [
        "부호"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_117"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "객관식",
      "삼각함수"
    ],
    "content": "$0 \\le x < \\pi$일 때, 방정식 $\\sin\\left\\{\\pi\\sin\\left(\\dfrac{\\pi}{2} + x\\right)\\right\\} = 0$의 모든 근의 합은?",
    "choices": [
      "$0$",
      "$\\dfrac{\\pi}{4}$",
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\pi$"
    ],
    "answer": "④",
    "solution": "$\\sin\\left(\\dfrac{\\pi}{2} + x\\right) = \\cos x$이므로 주어진 방정식은 $\\sin(\\pi\\cos x) = 0$이다.\n$0 \\le x < \\pi$에서 $-1 < \\cos x \\le 1$이므로 $-\\pi < \\pi\\cos x \\le \\pi$이다.\n이 범위에서 $\\sin(\\pi\\cos x) = 0$을 만족하는 값은 $\\pi\\cos x = 0$ 또는 $\\pi\\cos x = \\pi$, 즉 $\\cos x = 0$ 또는 $\\cos x = 1$이다.\n$0 \\le x < \\pi$에서 $\\cos x = 0 \\implies x = \\dfrac{\\pi}{2}$, $\\cos x = 1 \\implies x = 0$이므로 모든 근의 합은 $0 + \\dfrac{\\pi}{2} = \\dfrac{\\pi}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 삼각방정식 풀이 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환 후 $\\pi\\cos x \\in (-\\pi, \\pi]$에서 $\\sin$이 $0$이 되는 값을 찾는다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$-\\pi < \\pi\\cos x \\le \\pi$에서 $\\cos x = 0, 1$을 찾아 합하는 단계",
    "level": "중상",
    "primaryMethod": "각 변환 후 치환 범위 $(-\\pi, \\pi]$에서 $x = \\pi$가 제외됨을 확인해 근을 구한다.",
    "decisiveStep": "$-\\pi < \\pi\\cos x \\le \\pi$에서 $\\cos x = 0, 1$을 찾아 합하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식",
      "l4": "합성 삼각방정식"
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
        "삼각방정식",
        "삼각함수의성질"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_TRIGONOMETRIC_EQUATION",
    "templateKey": "TPL_TRIGONOMETRIC_EQUATION_SUBSTITUTION_ROOTS"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 4.1,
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
    "content": "$0 \\le x \\le \\pi$일 때, 함수 $f(x) = [2\\sin x]$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $[x]$는 $x$보다 크지 않은 최대의 정수이다.)\n<보기>\nㄱ. 치역은 $\\{0, 1, 2\\}$이다.\nㄴ. 함수 $y = f(x)$의 그래프는 직선 $x = \\dfrac{\\pi}{2}$에 대하여 대칭이다.\nㄷ. 방정식 $f(x) = 2$의 해는 무수히 많다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$0 \\le x \\le \\pi$에서 $0 \\le 2\\sin x \\le 2$이므로\nㄱ. $[2\\sin x]$의 값은 $0, 1, 2$만 가능하므로 치역은 $\\{0, 1, 2\\}$이다. (참)\nㄴ. $\\sin(\\pi - x) = \\sin x$이므로 $f(\\pi - x) = f(x)$가 성립하여 직선 $x = \\dfrac{\\pi}{2}$에 대하여 대칭이다. (참)\nㄷ. $f(x) = 2 \\iff 2 \\le 2\\sin x < 3 \\iff \\sin x = 1$이므로 $x = \\dfrac{\\pi}{2}$ 하나뿐이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "가우스 기호와 사인함수 합성 합답형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치역, $x=\\frac{\\pi}{2}$ 대칭성, $f(x)=2$의 해를 각각 판별한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㄷ에서 $2\\sin x = 2$인 점이 $x = \\frac{\\pi}{2}$ 한 개뿐임을 확인하는 단계",
    "level": "중상",
    "primaryMethod": "가우스 기호 $[2\\sin x]$의 치역과 대칭성, 최댓값 $2$를 갖는 $x$의 개수를 판별한다.",
    "decisiveStep": "ㄷ에서 $2\\sin x = 2$인 점이 $x = \\frac{\\pi}{2}$ 한 개뿐임을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 그래프",
      "l4": "가우스 기호와 삼각함수"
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
      "condition": [
        "범위"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 4.2,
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
    "content": "수열 $\\{a_n\\}$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은?\n<보기>\nㄱ. 수열 $\\{a_n\\}$이 등차수열이면 수열 $\\{a_{3n}\\}$도 등차수열이다.\nㄴ. 수열 $\\{a_n\\}$이 등비수열이면 수열 $\\{a_{n^2}\\}$도 등비수열이다.\nㄷ. 수열 $\\{a_n\\}$이 등비수열이면 수열 $\\{{a_n}^2\\}$도 등비수열이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. 등차수열 $\\{a_n\\}$의 공차를 $d$라 하면 $a_{3(n+1)} - a_{3n} = 3d$로 일정하므로 등차수열이다. (참)\nㄴ. $a_n = 2^n$이면 $a_1 = 2, a_4 = 16, a_9 = 512$에서 $\\frac{a_4}{a_1} = 8 \\neq \\frac{a_9}{a_4} = 32$이므로 등비수열이 아니다. (거짓)\nㄷ. 등비수열 $\\{a_n\\}$의 공비를 $r$이라 하면 $\\dfrac{{a_{n+1}}^2}{{a_n}^2} = r^2$으로 일정하므로 등비수열이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차·등비수열 성질 합답형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부분수열의 공차·공비 유지 여부를 반례와 식으로 판별한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㄴ에서 $a_n = 2^n$ 반례로 $a_{n^2}$이 등비수열이 아님을 확인하는 단계",
    "level": "중",
    "primaryMethod": "수열의 인덱스 변환 $3n, n^2$과 제곱에 따른 등차·등비성 유지 여부를 판별한다.",
    "decisiveStep": "ㄴ에서 $a_n = 2^n$ 반례로 $a_{n^2}$이 등비수열이 아님을 확인하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열과 등비수열",
      "l4": "수열의 성질 합답형"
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
        "성질"
      ],
      "method": [
        "등차수열",
        "등비수열"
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
    "points": 4.3,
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
    "category": "지수함수와 로그함수",
    "tags": [
      "객관식",
      "지수함수와 로그함수"
    ],
    "content": "수열 $\\{a_n\\}$에 대하여 $a_{4n-3} = \\dfrac{1}{2^n}$, $a_{4n-2} = 4^n$, $a_{4n-1} = 16^n$, $a_{4n} = 8$ ($n = 1, 2, 3, \\dots$)일 때,\n$$\\sum_{k=1}^{16} \\log_2 a_{2k-1} + \\sum_{k=1}^{16} \\log_2 a_{2k}$$\n의 값은?",
    "choices": [
      "$196$",
      "$204$",
      "$212$",
      "$220$",
      "$228$"
    ],
    "answer": "②",
    "solution": "주어진 식은 제$1$항부터 제$32$항까지 $\\log_2 a_m$을 모두 더한 것이므로 $n = 1$부터 $8$까지 $4$항씩 묶어 계산하면\n$$\\log_2 a_{4n-3} + \\log_2 a_{4n-2} + \\log_2 a_{4n-1} + \\log_2 a_{4n} = -n + 2n + 4n + 3 = 5n + 3$$\n따라서 구하는 값은\n$$\\sum_{n=1}^{8} (5n + 3) = 5 \\cdot \\dfrac{8 \\times 9}{2} + 3 \\times 8 = 180 + 24 = 204$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그와 주기형 군수열 합 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "홀수항과 짝수항의 합을 $\\sum_{m=1}^{32} \\log_2 a_m$으로 합쳐 $4$항씩 묶는다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\log_2 a_{4n-3} + \\dots + \\log_2 a_{4n} = 5n + 3$을 구해 $n=1\\sim 8$을 합하는 단계",
    "level": "상",
    "primaryMethod": "두 시그마가 $a_1 \\sim a_{32}$의 전체 합임을 파악해 $4$개 항 단위로 합산한다.",
    "decisiveStep": "$\\log_2 a_{4n-3} + \\dots + \\log_2 a_{4n} = 5n + 3$을 구해 $n=1\\sim 8$을 합하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "군수열과 로그의 합"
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
        "로그"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "로그",
        "거듭제곱합"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_INTEGER_POWER"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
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
    "content": "[단답형 1] 다음 두 학생 중 어느 학생의 적립금의 원리합계가 얼마나 더 많은지 구하시오. (단, $1.005^{24} = 1.12$, $1.004^{12} = 1.05$로 계산한다.) [4점]\n지호 : 월이율이 $0.5\\%$이고, $1$개월마다 복리로 매월 초에 $30$만 원씩 $24$개월 동안 적립할 때, $24$개월 말까지 적립금의 원리합계\n수아 : 월이율이 $0.4\\%$이고, $1$개월마다 복리로 매월 초에 $60$만 원씩 $12$개월 동안 적립할 때, $12$개월 말까지 적립금의 원리합계",
    "choices": [],
    "answer": "수아, $294,000$원",
    "solution": "· 지호의 원리합계: $300000 \\times 1.005 \\times \\dfrac{1.005^{24} - 1}{0.005} = 300000 \\times 1.005 \\times \\dfrac{0.12}{0.005} = 300000 \\times 1.005 \\times 24 = 7,236,000$원\n· 수아의 원리합계: $600000 \\times 1.004 \\times \\dfrac{1.004^{12} - 1}{0.004} = 600000 \\times 1.004 \\times \\dfrac{0.05}{0.004} = 600000 \\times 1.004 \\times 12.5 = 7,530,000$원\n따라서 수아의 적립금의 원리합계가 $7,530,000 - 7,236,000 = 294,000$원 더 많다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 기수불 원리합계 비교 문장제이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 학생의 기수불 원리합계를 각각 계산해 차이를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$7,530,000 - 7,236,000 = 294,000$원을 계산하는 단계",
    "level": "중",
    "primaryMethod": "기수불 원리합계 공식에 각각의 이율과 기간을 대입해 비교한다.",
    "decisiveStep": "$7,530,000 - 7,236,000 = 294,000$원을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 활용",
      "l4": "원리합계 비교"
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
    "hold": "",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_GEOMETRIC_SEQUENCE_120"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 4,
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
    "content": "[단답형 2] 첫째항이 $5$, 공차가 $6$인 등차수열의 첫째항부터 제$9$항까지의 합을 구하시오. [4점]",
    "choices": [],
    "answer": "$261$",
    "solution": "$S_9 = \\dfrac{9\\{2(5) + (9 - 1) \\cdot 6\\}}{2} = \\dfrac{9(10 + 48)}{2} = 9 \\times 29 = 261$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 합 공식 직접 적용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 합 공식에 $a_1=5, d=6, n=9$를 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$9 \\times 29 = 261$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "등차수열의 합 공식 $S_n = \\frac{n\\{2a_1 + (n-1)d\\}}{2}$를 적용한다.",
    "decisiveStep": "$9 \\times 29 = 261$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "합 공식 적용"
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
    "hold": "",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_117"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": 21,
    "displayNo": 21,
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "서술형",
      "삼각함수"
    ],
    "content": "[서술형 1] 삼각형 $\\mathrm{ABC}$에서 $a = 6$, $b = 8$, $c = 5$일 때, 다음 물음에 답하시오. [7점]\n(1) $\\cos B$의 값을 구하시오. [3점]\n(2) 삼각형 $\\mathrm{ABC}$의 넓이를 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $-\\dfrac{1}{20}$; (2) $\\dfrac{3\\sqrt{399}}{4}$",
    "solution": "(1) 코사인법칙에 의해 $\\cos B = \\dfrac{a^2 + c^2 - b^2}{2ac} = \\dfrac{6^2 + 5^2 - 8^2}{2 \\cdot 6 \\cdot 5} = \\dfrac{36 + 25 - 64}{60} = -\\dfrac{3}{60} = -\\dfrac{1}{20}$이다.\n(2) $0 < B < \\pi$이므로 $\\sin B = \\sqrt{1 - \\cos^2 B} = \\sqrt{1 - \\dfrac{1}{400}} = \\dfrac{\\sqrt{399}}{20}$이다.\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는 $S = \\dfrac{1}{2}ac\\sin B = \\dfrac{1}{2} \\cdot 6 \\cdot 5 \\cdot \\dfrac{\\sqrt{399}}{20} = \\dfrac{3\\sqrt{399}}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙과 삼각형 넓이 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙으로 $\\cos B$를 구한 뒤 $\\sin B$를 통해 넓이를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin B = \\frac{\\sqrt{399}}{20}$을 구해 넓이 $\\frac{3\\sqrt{399}}{4}$를 도출하는 단계",
    "level": "중하",
    "primaryMethod": "세 변으로 $\\cos B$를 구하고 $\\sin B = \\sqrt{1-\\cos^2 B}$로 넓이를 계산한다.",
    "decisiveStep": "$\\sin B = \\frac{\\sqrt{399}}{20}$을 구해 넓이 $\\frac{3\\sqrt{399}}{4}$를 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "삼각형의 넓이"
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
        "값",
        "넓이"
      ],
      "method": [
        "코사인법칙",
        "삼각형넓이공식"
      ],
      "condition": []
    },
    "hold": "",
    "subUnit": "삼각함수의 관계",
    "problemTypeKey": "PT_H22A_05_COSINE_LAW",
    "templateKey": "TPL_H22A_05_COSINE_LAW_111"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
    "points": 7,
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
    "content": "[서술형 2] 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하면 $S_n = 3n^2 + 2$이다. 다음 물음에 답하시오. [7점]\n(1) 일반항 $a_n$을 구하시오. [3점]\n(2) $10 \\le a_n \\le 50$을 만족시키는 자연수 $n$의 개수를 구하시오. [2점]\n(3) $10 \\le a_n \\le 50$을 만족시키는 모든 항 $a_n$의 합을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $a_1 = 5$, $a_n = 6n - 3$ ($n \\ge 2$); (2) $6$개; (3) $180$",
    "solution": "(1) $a_1 = S_1 = 3(1)^2 + 2 = 5$이고, $n \\ge 2$일 때 $a_n = S_n - S_{n-1} = (3n^2 + 2) - \\{3(n-1)^2 + 2\\} = 6n - 3$이다.\n  $n = 1$일 때 $6(1) - 3 = 3 \\neq a_1$이므로 $a_1 = 5$, $a_n = 6n - 3$ ($n \\ge 2$)이다.\n(2) $a_1 = 5$는 범위 밖이므로 $n \\ge 2$에서 $10 \\le 6n - 3 \\le 50 \\implies 13 \\le 6n \\le 53 \\implies 2.16\\cdots \\le n \\le 8.83\\cdots$이다.\n  따라서 자연수 $n$은 $3, 4, 5, 6, 7, 8$의 $6$개이다.\n(3) $a_3 = 15$, $a_8 = 45$이므로 모든 항의 합은 $\\dfrac{6(15 + 45)}{2} = 180$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n$과 $a_n$의 관계 및 등차수열 부분합 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n=1$ 예외를 분리해 $a_n$을 구하고 조건 부등식을 풀어 합산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n = 3 \\sim 8$의 $6$개 항 합 $\\frac{6(15+45)}{2} = 180$을 구하는 단계",
    "level": "중",
    "primaryMethod": "상수항이 $0$이 아닌 $S_n$에서 $a_1$을 분리하고 $10 \\le a_n \\le 50$인 항을 합한다.",
    "decisiveStep": "$n = 3 \\sim 8$의 $6$개 항 합 $\\frac{6(15+45)}{2} = 180$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "조건을 만족하는 항의 합"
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
        "일반항",
        "개수",
        "합"
      ],
      "method": [
        "수열의합",
        "등차수열"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_SEQUENCE_APPLICATION",
    "templateKey": "TPL_H22A_06_SEQUENCE_APPLICATION_121"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
    "points": 7,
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
    "content": "[서술형 3] 다음 물음에 답하시오. [7점]\n(1) 수열 $\\{a_n\\}$에 대하여 $a_n = \\dfrac{1}{\\sqrt{2n - 1} + \\sqrt{2n + 1}}$일 때, $\\displaystyle\\sum_{k=1}^{n} a_k = 6$이다. 이 식을 만족시키는 자연수 $n$의 값을 $p$라 할 때, $p$의 값을 구하시오. [3점]\n(2) (1)에서 구한 상수 $p$를 이용하여, 수열 $\\{b_n\\}$이 $\\displaystyle\\sum_{k=1}^{n} b_k = n^2 + 3n$을 만족시킬 때 $\\displaystyle\\sum_{k=1}^{p} \\dfrac{1}{b_k b_{k+1}}$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $p = 84$; (2) $\\dfrac{21}{172}$",
    "solution": "(1) 분모를 유리화하면 $a_k = \\dfrac{\\sqrt{2k+1} - \\sqrt{2k-1}}{2}$이므로\n  $\\displaystyle\\sum_{k=1}^{n} a_k = \\dfrac{\\sqrt{2n+1} - 1}{2} = 6 \\implies \\sqrt{2n+1} = 13 \\implies 2n + 1 = 169 \\implies n = 84$이다. 따라서 $p = 84$이다.\n(2) $b_1 = 1^2 + 3 = 4$이고, $n \\ge 2$일 때 $b_n = (n^2 + 3n) - \\{(n-1)^2 + 3(n-1)\\} = 2n + 2$이다. ($n=1$일 때도 성립)\n  따라서\n$$\\sum_{k=1}^{84} \\dfrac{1}{b_k b_{k+1}} = \\sum_{k=1}^{84} \\dfrac{1}{(2k+2)(2k+4)} = \\dfrac{1}{4}\\sum_{k=1}^{84} \\left(\\dfrac{1}{k+1} - \\dfrac{1}{k+2}\\right) = \\dfrac{1}{4}\\left(\\dfrac{1}{2} - \\dfrac{1}{86}\\right) = \\dfrac{1}{4} \\cdot \\dfrac{42}{86} = \\dfrac{21}{172}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 소거합과 부분분수 소거합이 연계된 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(1)에서 $p=84$를 구해 (2)의 부분분수 소거합 상한에 대입한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{4}(\\frac{1}{2} - \\frac{1}{86}) = \\frac{21}{172}$를 계산하는 단계",
    "level": "상",
    "primaryMethod": "두 소거합($\\sqrt{2k+1}-\\sqrt{2k-1}$과 부분분수)을 단계적으로 연결한다.",
    "decisiveStep": "$\\frac{1}{4}(\\frac{1}{2} - \\frac{1}{86}) = \\frac{21}{172}$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "유리화와 부분분수"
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
        "값",
        "합"
      ],
      "method": [
        "수열의합",
        "부분분수"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_07_SEQUENCE_SUM",
    "templateKey": "TPL_H22A_07_SEQUENCE_SUM_126"
  }
];
