window.examTitle = "23_팔마고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "23_팔마고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "23_팔마고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/23_팔마고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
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
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "삼각부등식 $2\\sin x + \\sqrt{3} \\le 0$의 해는? (단, $0 \\le x < 2\\pi$)",
    "choices": [
      "$\\dfrac{\\pi}{3} \\le x \\le \\dfrac{2\\pi}{3}$",
      "$\\dfrac{7\\pi}{6} \\le x \\le \\dfrac{11\\pi}{6}$",
      "$\\dfrac{4\\pi}{3} \\le x \\le \\dfrac{5\\pi}{3}$",
      "$\\dfrac{5\\pi}{4} \\le x \\le \\dfrac{7\\pi}{4}$",
      "$\\dfrac{5\\pi}{3} \\le x < 2\\pi$"
    ],
    "answer": "③",
    "solution": "주어진 부등식을 정리하면\n$$\\sin x \\le -\\dfrac{\\sqrt{3}}{2}$$\n$0 \\le x < 2\\pi$에서 방정식 $\\sin x = -\\dfrac{\\sqrt{3}}{2}$의 두 실근은 $x = \\dfrac{4\\pi}{3}$, $\\dfrac{5\\pi}{3}$이다.\n$y = \\sin x$의 그래프에서 직선 $y = -\\dfrac{\\sqrt{3}}{2}$보다 아래쪽에 있거나 만나는 $x$의 범위는\n$$\\dfrac{4\\pi}{3} \\le x \\le \\dfrac{5\\pi}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 삼각부등식 수식 문항이므로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기본 사인 부등식의 특수각 경계 판별만으로 해결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin x = -\\dfrac{\\sqrt{3}}{2}$의 두 근 $\\dfrac{4\\pi}{3}, \\dfrac{5\\pi}{3}$ 사이의 구간을 선택하는 단계",
    "level": "하",
    "primaryMethod": "$\\sin x \\le -\\dfrac{\\sqrt{3}}{2}$의 해를 단위원 또는 사인 그래프에서 구한다.",
    "decisiveStep": "$\\sin x = -\\dfrac{\\sqrt{3}}{2}$의 두 근 $\\dfrac{4\\pi}{3}, \\dfrac{5\\pi}{3}$ 사이의 구간을 선택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "기본 삼각부등식"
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
        "범위"
      ],
      "method": [
        "단위원"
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
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "모든 항이 양수인 등비수열 $\\{a_n\\}$에 대하여 $a_2 + a_3 = 12$, $a_4 + a_5 = 48$일 때, 공비 $r$의 값은?",
    "choices": [
      "$2$",
      "$\\sqrt{6}$",
      "$3$",
      "$2\\sqrt{3}$",
      "$4$"
    ],
    "answer": "①",
    "solution": "등비수열 $\\{a_n\\}$의 공비를 $r$이라 하면 모든 항이 양수이므로 $r > 0$이다.\n$$a_4 + a_5 = r^2(a_2 + a_3)$$\n이므로 주어진 조건을 대입하면\n$$48 = 12r^2 \\implies r^2 = 4$$\n$r > 0$이므로 $r = 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등비수열 공비 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항의 비로 $r^2$을 구하는 기본 연산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_4 + a_5 = r^2(a_2 + a_3)$ 관계를 도출하는 단계",
    "level": "하",
    "primaryMethod": "인접한 두 항의 합을 공비의 거듭제곱으로 묶어 $r^2$을 구한다.",
    "decisiveStep": "$a_4 + a_5 = r^2(a_2 + a_3)$ 관계를 도출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비수열의 일반항"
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
        "공비"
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
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "두 수열 $\\{a_n\\}$, $\\{b_n\\}$에 대하여\n$$\\sum_{k=1}^{8}(2a_k + b_k) = 24, \\qquad \\sum_{k=1}^{8}(a_k - b_k) = 3$$\n일 때, $\\displaystyle\\sum_{k=1}^{8}(a_k + 2b_k + 1)$의 값은?",
    "choices": [
      "$21$",
      "$23$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "⑤",
    "solution": "$A = \\displaystyle\\sum_{k=1}^{8} a_k$, $B = \\displaystyle\\sum_{k=1}^{8} b_k$라 두면 시그마의 성질에 의해\n$$2A + B = 24, \\qquad A - B = 3$$\n두 식을 변끼리 더하면 $3A = 27$이므로 $A = 9$, $B = 6$이다.\n따라서 구하는 값은\n$$\\sum_{k=1}^{8}(a_k + 2b_k + 1) = A + 2B + 8 = 9 + 12 + 8 = 29$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 시그마 선형성 연립 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합의 기호의 기본 성질과 연립일차방정식만으로 해결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $1$을 $8$번 더해 $+8$을 누락하지 않는 단계",
    "level": "하",
    "primaryMethod": "$\\sum a_k$, $\\sum b_k$를 미지수로 두고 연립하여 선형 결합을 계산한다.",
    "decisiveStep": "상수항 $1$을 $8$번 더해 $+8$을 누락하지 않는 단계",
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
    "content": "외접원의 넓이가 $36\\pi$인 삼각형 $ABC$에서 $A = 135^\\circ$일 때, 이 삼각형의 가장 긴 변의 길이는?",
    "choices": [
      "$6$",
      "$6\\sqrt{2}$",
      "$6\\sqrt{3}$",
      "$12$",
      "$12\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "외접원의 반지름의 길이를 $R$이라 하면 $\\pi R^2 = 36\\pi$이므로 $R = 6$이다.\n$A = 135^\\circ$는 둔각이므로 삼각형 $ABC$에서 가장 큰 각은 $\\angle A$이고, 가장 긴 변은 $BC$이다.\n사인법칙에 의하여\n$$\\overline{BC} = 2R\\sin 135^\\circ = 2 \\times 6 \\times \\dfrac{\\sqrt{2}}{2} = 6\\sqrt{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원문 발문에 그림이 없는 외접원과 사인법칙 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 대입만으로 완결되는 기본 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각 $135^\\circ$의 대변이 가장 긴 변임을 파악하고 $2R\\sin 135^\\circ$를 계산하는 단계",
    "level": "하",
    "primaryMethod": "외접원의 넓이에서 반지름 $R$을 구한 뒤 사인법칙으로 대변의 길이를 계산한다.",
    "decisiveStep": "둔각 $135^\\circ$의 대변이 가장 긴 변임을 파악하고 $2R\\sin 135^\\circ$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "사인법칙의 적용"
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
        "원"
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
    "content": "이차방정식 $x^2 - 4x + 1 = 0$의 서로 다른 두 실근 $\\alpha$, $\\beta$에 대하여 세 수 $\\dfrac{1}{\\alpha}$, $k$, $\\dfrac{1}{\\beta}$이 이 순서대로 등차수열을 이룰 때, $k$의 값은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의하여 $\\alpha + \\beta = 4$, $\\alpha\\beta = 1$이다.\n세 수 $\\dfrac{1}{\\alpha}$, $k$, $\\dfrac{1}{\\beta}$이 순서대로 등차수열을 이루므로 등차중항의 성질에 의해\n$$2k = \\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha + \\beta}{\\alpha\\beta} = \\dfrac{4}{1} = 4$$\n따라서 $k = 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 이차방정식과 등차중항 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 등차중항 공식의 직접 결합으로 해결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수의 합 $\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha+\\beta}{\\alpha\\beta}$를 정리하는 단계",
    "level": "중하",
    "primaryMethod": "근과 계수의 관계로 $\\alpha+\\beta, \\alpha\\beta$를 구하고 등차중항 공식 $2k = \\frac{1}{\\alpha}+\\frac{1}{\\beta}$에 대입한다.",
    "decisiveStep": "역수의 합 $\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha+\\beta}{\\alpha\\beta}$를 정리하는 단계",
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
        "이차방정식",
        "등차수열"
      ],
      "goal": [
        "미지수"
      ],
      "method": [
        "근과계수의관계",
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
    "content": "삼각형 $ABC$에서 $a = \\sqrt{13}$, $b = 3$, $A = 120^\\circ$일 때, 삼각형 $ABC$의 넓이는?",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{2\\sqrt{3}}{3}$",
      "$\\dfrac{3\\sqrt{3}}{4}$",
      "$\\sqrt{3}$",
      "$\\dfrac{3\\sqrt{3}}{2}$"
    ],
    "answer": "③",
    "solution": "변 $AB$의 길이를 $c$($c > 0$)이라 하면 코사인법칙에 의하여\n$$a^2 = b^2 + c^2 - 2bc\\cos A$$\n$$13 = 9 + c^2 - 2 \\cdot 3 \\cdot c \\cdot \\left(-\\dfrac{1}{2}\\right) = c^2 + 3c + 9$$\n$$c^2 + 3c - 4 = 0 \\implies (c + 4)(c - 1) = 0$$\n$c > 0$이므로 $c = 1$이다. 따라서 삼각형 $ABC$의 넓이는\n$$\\dfrac{1}{2}bc\\sin 120^\\circ = \\dfrac{1}{2} \\times 3 \\times 1 \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{3\\sqrt{3}}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원문 발문에 그림이 없는 코사인법칙·삼각형 넓이 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙으로 나머지 한 변을 구한 뒤 넓이 공식에 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$c^2 + 3c - 4 = 0$에서 $c=1$을 얻어 넓이 공식에 대입하는 단계",
    "level": "중하",
    "primaryMethod": "코사인법칙으로 $c$를 구하고 $\\dfrac{1}{2}bc\\sin A$로 넓이를 계산한다.",
    "decisiveStep": "$c^2 + 3c - 4 = 0$에서 $c=1$을 얻어 넓이 공식에 대입하는 단계",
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "삼각형 $ABC$에서 $\\sin C = 2\\sin A\\cos B$가 성립할 때, 다음 중 삼각형 $ABC$의 모양으로 항상 옳은 것은?",
    "choices": [
      "정삼각형",
      "$b = c$인 이등변삼각형",
      "$c = a$인 이등변삼각형",
      "$C = 90^\\circ$인 직각삼각형",
      "$a = b$인 이등변삼각형"
    ],
    "answer": "⑤",
    "solution": "삼각형 $ABC$의 외접원의 반지름의 길이를 $R$이라 하면 사인법칙과 코사인법칙에 의하여\n$$\\sin C = \\dfrac{c}{2R}, \\qquad \\sin A = \\dfrac{a}{2R}, \\qquad \\cos B = \\dfrac{a^2 + c^2 - b^2}{2ac}$$\n이를 주어진 등식에 대입하면\n$$\\dfrac{c}{2R} = 2 \\cdot \\dfrac{a}{2R} \\cdot \\dfrac{a^2 + c^2 - b^2}{2ac} = \\dfrac{a^2 + c^2 - b^2}{2Rc}$$\n양변에 $2Rc$를 곱하면 $c^2 = a^2 + c^2 - b^2$이므로 $a^2 = b^2$이다.\n$a > 0$, $b > 0$이므로 $a = b$인 이등변삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 삼각함수 등식으로부터 삼각형 모양을 판별하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙과 코사인법칙으로 변의 길이 관계식을 유도하면 완료된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$c^2 = a^2 + c^2 - b^2$에서 $a=b$를 도출하는 단계",
    "level": "중하",
    "primaryMethod": "사인법칙과 코사인법칙을 대입하여 각의 관계식을 변의 길이 관계식으로 변환한다.",
    "decisiveStep": "$c^2 = a^2 + c^2 - b^2$에서 $a=b$를 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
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
        "삼각형",
        "삼각함수"
      ],
      "goal": [
        "삼각형"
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
    "content": "첫째항이 양수이고 공차가 $-3$인 등차수열 $\\{a_n\\}$이 $|a_6| = |a_8|$을 만족시킬 때, $\\displaystyle\\sum_{k=1}^{12}|a_k|$의 값은?",
    "choices": [
      "$108$",
      "$112$",
      "$116$",
      "$120$",
      "$124$"
    ],
    "answer": "①",
    "solution": "공차가 $-3$($\\ne 0$)이므로 $a_6 \\ne a_8$이다. 따라서 $|a_6| = |a_8|$에서 $a_6 + a_8 = 0$이고,\n등차중항에 의해 $a_7 = 0$이다.\n그러므로 $a_n = a_7 + (n - 7)(-3) = 21 - 3n$이다.\n$1 \\le k \\le 6$일 때 $a_k > 0$, $k = 7$일 때 $a_7 = 0$, $8 \\le k \\le 12$일 때 $a_k < 0$이므로\n$$\\sum_{k=1}^{12}|a_k| = \\sum_{k=1}^{6}(21 - 3k) + 0 + \\sum_{k=8}^{12}(3k - 21)$$\n$$= (18 + 15 + 12 + 9 + 6 + 3) + (3 + 6 + 9 + 12 + 15) = 63 + 45 = 108$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열 절댓값 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 전환 항 $a_7 = 0$을 찾고 양수/음수 구간을 나누어 합산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_7 = 0$을 기준으로 $k=1\\sim 6$과 $k=8\\sim 12$로 나누어 더하는 단계",
    "level": "중하",
    "primaryMethod": "$|a_6|=|a_8|$과 $d \\ne 0$으로부터 $a_7=0$을 구하고 부호 구간별로 합을 계산한다.",
    "decisiveStep": "$a_7 = 0$을 기준으로 $k=1\\sim 6$과 $k=8\\sim 12$로 나누어 더하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차수열의 절댓값의 합"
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
        "절댓값"
      ],
      "goal": [
        "수열의합"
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
    "content": "$0 \\le \\theta < 2\\pi$일 때, 모든 실수 $x$에 대하여 이차부등식 $x^2 + (2\\cos\\theta)x + \\dfrac{3}{2}\\sin\\theta > 0$이 성립하도록 하는 $\\theta$의 값의 범위가 $\\alpha < \\theta < \\beta$일 때, $\\beta - \\alpha$의 값은?",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{7\\pi}{12}$",
      "$\\dfrac{2\\pi}{3}$",
      "$\\pi$"
    ],
    "answer": "④",
    "solution": "모든 실수 $x$에 대하여 $x^2 + (2\\cos\\theta)x + \\dfrac{3}{2}\\sin\\theta > 0$이 성립하려면 판별식 $D < 0$이어야 한다.\n$$\\dfrac{D}{4} = \\cos^2\\theta - \\dfrac{3}{2}\\sin\\theta < 0$$\n$\\cos^2\\theta = 1 - \\sin^2\\theta$를 대입하여 정리하면\n$$2\\sin^2\\theta + 3\\sin\\theta - 2 > 0 \\implies (2\\sin\\theta - 1)(\\sin\\theta + 2) > 0$$\n$\\sin\\theta + 2 > 0$이므로 $\\sin\\theta > \\dfrac{1}{2}$이다.\n$0 \\le \\theta < 2\\pi$에서 해는 $\\dfrac{\\pi}{6} < \\theta < \\dfrac{5\\pi}{6}$이므로 $\\alpha = \\dfrac{\\pi}{6}$, $\\beta = \\dfrac{5\\pi}{6}$이고,\n$$\\beta - \\alpha = \\dfrac{5\\pi}{6} - \\dfrac{\\pi}{6} = \\dfrac{2\\pi}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 이차부등식 판별식과 삼각부등식 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식을 사인에 관한 이차부등식으로 변환해 특수각 구간을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(2\\sin\\theta - 1)(\\sin\\theta + 2) > 0$에서 $\\sin\\theta > \\dfrac{1}{2}$을 도출하는 단계",
    "level": "중",
    "primaryMethod": "판별식 $D/4 < 0$을 세운 뒤 $\\cos^2\\theta = 1-\\sin^2\\theta$로 통일하여 삼각부등식을 푼다.",
    "decisiveStep": "$(2\\sin\\theta - 1)(\\sin\\theta + 2) > 0$에서 $\\sin\\theta > \\dfrac{1}{2}$을 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "이차식 꼴의 삼각부등식"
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
        "이차부등식",
        "삼각함수"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "판별식",
        "삼각부등식"
      ],
      "condition": [
        "실수"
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
    "content": "첫째항이 $2$이고 공비가 $r$($r > 1$)인 등비수열 $\\{a_n\\}$과 자연수 $k$가 다음 조건을 만족시킬 때, $r + 2k$의 값은?\n<br>\n(가) $a_1 + a_2 + \\cdots + a_k = 26$<br>\n(나) $a_{k+1} + a_{k+2} + \\cdots + a_{2k} = 702$",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "조건 (나)의 좌변은 조건 (가)의 좌변에 $r^k$을 곱한 것과 같으므로\n$$a_{k+1} + a_{k+2} + \\cdots + a_{2k} = r^k(a_1 + a_2 + \\cdots + a_k)$$\n$$702 = 26r^k \\implies r^k = 27$$\n또한 등비수열의 합 공식에 의하여\n$$a_1 + a_2 + \\cdots + a_k = \\dfrac{2(r^k - 1)}{r - 1} = \\dfrac{2(27 - 1)}{r - 1} = 26$$\n이므로 $r - 1 = 2$, 즉 $r = 3$이다. $3^k = 27$에서 $k = 3$이므로\n$$r + 2k = 3 + 2 \\times 3 = 9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등비수열 부분합의 비 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부분합의 비로 $r^k$을 먼저 구하고 합 공식에 대입해 $r, k$를 확정한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$702 = 26r^k$에서 $r^k = 27$을 즉시 얻는 단계",
    "level": "중",
    "primaryMethod": "두 부분합의 비로부터 $r^k = 27$을 구하고 등비수열의 합 공식에 대입한다.",
    "decisiveStep": "$702 = 26r^k$에서 $r^k = 27$을 즉시 얻는 단계",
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
    "points": 4.0,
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
    "content": "$\\displaystyle\\sum_{k=1}^{9}(k^2+k) + \\sum_{k=2}^{9}(k^2+k) + \\sum_{k=3}^{9}(k^2+k) + \\cdots + \\sum_{k=9}^{9}(k^2+k)$의 값은?",
    "choices": [
      "$1980$",
      "$2060$",
      "$2140$",
      "$2220$",
      "$2310$"
    ],
    "answer": "⑤",
    "solution": "$1 \\le k \\le 9$인 각 자연수 $k$에 대하여 $(k^2 + k)$는 첫 번째 시그마부터 $k$번째 시그마까지 총 $k$번 더해지므로\n$$\\sum_{j=1}^{9}\\sum_{k=j}^{9}(k^2 + k) = \\sum_{k=1}^{9} k(k^2 + k) = \\sum_{k=1}^{9} k^3 + \\sum_{k=1}^{9} k^2$$\n거듭제곱의 합 공식에 의하여\n$$\\sum_{k=1}^{9} k^3 = \\left(\\dfrac{9 \\times 10}{2}\\right)^2 = 45^2 = 2025, \\qquad \\sum_{k=1}^{9} k^2 = \\dfrac{9 \\times 10 \\times 19}{6} = 285$$\n따라서 구하는 값은 $2025 + 285 = 2310$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 이중 시그마 합산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 항 $k^2+k$의 등장 횟수가 $k$번임을 파악해 거듭제곱의 합 공식을 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합의 순서를 바꾸어 $\\sum_{k=1}^9 k(k^2+k)$로 정리하는 단계",
    "level": "중",
    "primaryMethod": "$k^2+k$가 등장하는 횟수를 세어 $\\sum_{k=1}^9 (k^3+k^2)$로 바꾼다.",
    "decisiveStep": "합의 순서를 바꾸어 $\\sum_{k=1}^9 k(k^2+k)$로 정리하는 단계",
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
    "content": "연이율 $4\\%$이고 $1$년마다 복리로 매년 초에 $10$년 동안 적립하려고 한다. 첫해에 $100$만 원을 적립하고 그다음 해부터는 전년도보다 $4\\%$ 많은 금액을 적립한다고 할 때, $10$년 말까지 적립한 금액의 원리합계는? (단, $1.04^{10} = 1.48$로 계산한다.)",
    "choices": [
      "$1480$만 원",
      "$1520$만 원",
      "$1560$만 원",
      "$1600$만 원",
      "$1640$만 원"
    ],
    "answer": "①",
    "solution": "$k$번째 해($1 \\le k \\le 10$) 초에 적립하는 금액은 $100(1.04)^{k-1}$만 원이고,\n$10$년 말까지 $(11 - k)$년 동안 연이율 $4\\%$의 복리로 이자가 붙는다.\n따라서 $k$번째 해에 적립한 금액의 $10$년 말 원리합계는\n$$100(1.04)^{k-1} \\cdot (1.04)^{11-k} = 100(1.04)^{10}$$\n모든 회차의 만기 시 원리합계가 동일하므로 $10$년 말 전체 원리합계는\n$$10 \\times 100 \\times 1.48 = 1480\\text{만 원}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 복리 적립 원리합계 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "증액 비율과 이율이 같아 각 회차의 만기 금액이 같아지는 성질을 이용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(1.04)^{k-1}(1.04)^{11-k} = (1.04)^{10}$으로 지수가 상수로 정리되는 단계",
    "level": "중",
    "primaryMethod": "각 회차 적립금의 만기 시 원리합계를 식으로 세워 $100(1.04)^{10}$이 $10$번 더해짐을 확인한다.",
    "decisiveStep": "$(1.04)^{k-1}(1.04)^{11-k} = (1.04)^{10}$으로 지수가 상수로 정리되는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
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
        "등비수열",
        "등비수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "등비수열"
      ],
      "condition": [
        "등비수열"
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
    "content": "$0 \\le x < 3\\pi$일 때, 방정식 $2\\cos 2x - 3\\tan 2x = 0$을 만족시키는 모든 실수 $x$의 개수는 $p$이고, 모든 실수 $x$의 값의 합은 $k\\pi$이다. $p + 2k$의 값은?",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "③",
    "solution": "$\\tan 2x$가 정의되려면 $\\cos 2x \\ne 0$이어야 한다. 양변에 $\\cos 2x$를 곱하면\n$$2\\cos^2 2x - 3\\sin 2x = 0$$\n$\\cos^2 2x = 1 - \\sin^2 2x$를 대입해 정리하면\n$$2\\sin^2 2x + 3\\sin 2x - 2 = 0 \\implies (2\\sin 2x - 1)(\\sin 2x + 2) = 0$$\n$\\sin 2x \\ge -1$이므로 $\\sin 2x = \\dfrac{1}{2}$이고, 이때 $\\cos 2x = \\pm\\dfrac{\\sqrt{3}}{2} \\ne 0$이다.\n$t = 2x$라 하면 $0 \\le t < 6\\pi$에서 방정식 $\\sin t = \\dfrac{1}{2}$의 실근은 각 주기 $[0, 2\\pi)$, $[2\\pi, 4\\pi)$, $[4\\pi, 6\\pi)$마다 $2$개씩 총 $p = 6$개이다.\n각 주기에서 두 실근의 합은 대칭성에 의해 각각 $2\\cdot\\dfrac{\\pi}{2} = \\pi$, $2\\cdot\\dfrac{5\\pi}{2} = 5\\pi$, $2\\cdot\\dfrac{9\\pi}{2} = 9\\pi$이므로 $t$의 총합은 $\\pi + 5\\pi + 9\\pi = 15\\pi$이다.\n따라서 모든 $x = \\dfrac{t}{2}$의 합은 $\\dfrac{15}{2}\\pi$이므로 $k = \\dfrac{15}{2}$이고,\n$$p + 2k = 6 + 2 \\times \\dfrac{15}{2} = 21$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 치환 삼각방정식 문항이므로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t = 2x$ 치환 후 사인함수의 대칭성을 이용하면 그림 없이도 근의 합이 즉시 구해진다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$t = 2x \\in [0, 6\\pi)$의 각 주기에서 두 근의 합이 $\\pi, 5\\pi, 9\\pi$임을 대칭성으로 구하는 단계",
    "level": "중상",
    "primaryMethod": "$\\tan 2x$ 정의역 조건을 확인한 뒤 $\\sin 2x = \\frac{1}{2}$의 근의 개수와 대칭합을 구한다.",
    "decisiveStep": "$t = 2x \\in [0, 6\\pi)$의 각 주기에서 두 근의 합이 $\\pi, 5\\pi, 9\\pi$임을 대칭성으로 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "삼각방정식의 근의 개수와 합"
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
        "개수",
        "합"
      ],
      "method": [
        "치환",
        "대칭성"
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
    "points": 5.0,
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
    "content": "첫째항이 $2$이고 공차가 $3$인 등차수열 $\\{a_n\\}$에 대하여 부등식\n$$\\sum_{k=1}^{m}\\dfrac{1}{a_k a_{k+1}} \\ge \\dfrac{4}{25}$$\n을 만족시키는 자연수 $m$의 최솟값은?",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "④",
    "solution": "$a_k = 2 + 3(k - 1) = 3k - 1$이고 $a_{k+1} - a_k = 3$이므로 부분분수로 분해하면\n$$\\sum_{k=1}^{m}\\dfrac{1}{a_k a_{k+1}} = \\dfrac{1}{3}\\sum_{k=1}^{m}\\left(\\dfrac{1}{3k - 1} - \\dfrac{1}{3k + 2}\\right) = \\dfrac{1}{3}\\left(\\dfrac{1}{2} - \\dfrac{1}{3m + 2}\\right)$$\n부등식 $\\dfrac{1}{3}\\left(\\dfrac{1}{2} - \\dfrac{1}{3m + 2}\\right) \\ge \\dfrac{4}{25}$에서\n$$\\dfrac{1}{2} - \\dfrac{1}{3m + 2} \\ge \\dfrac{12}{25} \\implies \\dfrac{1}{3m + 2} \\le \\dfrac{1}{50}$$\n따라서 $3m + 2 \\ge 50$, 즉 $m \\ge 16$이므로 자연수 $m$의 최솟값은 $16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 부분분수 망원합 부등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부분분수 소거 후 일차부등식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\dfrac{1}{3}\\left(\\dfrac{1}{2} - \\dfrac{1}{3m+2}\\right) \\ge \\dfrac{4}{25}$를 $3m+2 \\ge 50$으로 정리하는 단계",
    "level": "중",
    "primaryMethod": "부분분수 분해로 망원합을 구한 뒤 분수부등식을 풀어 자연수 $m$의 최솟값을 찾는다.",
    "decisiveStep": "$\\dfrac{1}{3}\\left(\\dfrac{1}{2} - \\dfrac{1}{3m+2}\\right) \\ge \\dfrac{4}{25}$를 $3m+2 \\ge 50$으로 정리하는 단계",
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
        "등차수열",
        "시그마",
        "부등식"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "부분분수"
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
    "points": 5.0,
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
    "content": "$a_1 = 3$인 수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여\n$$3(a_1 + a_2 + \\cdots + a_n) = (n + 2)a_n$$\n을 만족시킬 때, $a_{25}$의 값은?",
    "choices": [
      "$900$",
      "$975$",
      "$1050$",
      "$1125$",
      "$1200$"
    ],
    "answer": "②",
    "solution": "$S_n = a_1 + a_2 + \\cdots + a_n$이라 하면 $3S_n = (n + 2)a_n$이다.\n$n$ 대신 $n + 1$을 대입하면 $3S_{n+1} = (n + 3)a_{n+1}$이므로 두 식을 변끼리 빼면\n$$3a_{n+1} = (n + 3)a_{n+1} - (n + 2)a_n \\implies n a_{n+1} = (n + 2)a_n$$\n즉 $\\dfrac{a_{n+1}}{a_n} = \\dfrac{n + 2}{n}$이다. $n = 1, 2, \\dots, 24$를 대입해 변끼리 곱하면\n$$a_{25} = a_1 \\cdot \\dfrac{3}{1} \\cdot \\dfrac{4}{2} \\cdot \\dfrac{5}{3} \\cdots \\dfrac{25}{23} \\cdot \\dfrac{26}{24} = 3 \\cdot \\dfrac{25 \\times 26}{1 \\times 2} = 3 \\times 325 = 975$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수열의 합과 일반항 점화식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_{n+1}-S_n = a_{n+1}$로 이웃 항의 비를 구한 뒤 망원곱으로 해결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n a_{n+1} = (n+2)a_n$에서 분수 망원곱 $\\dfrac{25 \\times 26}{1 \\times 2}$을 약분하는 단계",
    "level": "중",
    "primaryMethod": "$3S_{n+1}-3S_n=3a_{n+1}$을 이용해 $\\frac{a_{n+1}}{a_n}$의 비를 얻고 축차대입한다.",
    "decisiveStep": "$n a_{n+1} = (n+2)a_n$에서 분수 망원곱 $\\dfrac{25 \\times 26}{1 \\times 2}$을 약분하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "점화식 변형"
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
        "값"
      ],
      "method": [
        "계차수열",
        "망원합"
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
    "points": 5.0,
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
    "content": "$0 \\le x < 2\\pi$에서 부등식\n$$2\\cos^2\\left(\\dfrac{x}{2}\\right) + \\cos\\left(\\dfrac{x + \\pi}{2}\\right) < 1$$\n의 해가 $\\alpha < x < \\beta$일 때, $3\\alpha + \\beta$의 값은?",
    "choices": [
      "$\\dfrac{8\\pi}{3}$",
      "$3\\pi$",
      "$\\dfrac{10\\pi}{3}$",
      "$\\dfrac{11\\pi}{3}$",
      "$4\\pi$"
    ],
    "answer": "①",
    "solution": "$t = \\dfrac{x}{2}$라 하면 $0 \\le x < 2\\pi$이므로 $0 \\le t < \\pi$이다.\n또한 $\\dfrac{x + \\pi}{2} = t + \\dfrac{\\pi}{2}$이므로 삼각함수의 성질에 의해 $\\cos\\left(t + \\dfrac{\\pi}{2}\\right) = -\\sin t$이다.\n$\\cos^2 t = 1 - \\sin^2 t$를 주어진 부등식에 대입하면\n$$2(1 - \\sin^2 t) - \\sin t < 1 \\implies 2\\sin^2 t + \\sin t - 1 > 0$$\n$$(2\\sin t - 1)(\\sin t + 1) > 0$$\n$0 \\le t < \\pi$에서 $\\sin t \\ge 0$이므로 $\\sin t + 1 > 0$이다. 따라서 $\\sin t > \\dfrac{1}{2}$이고,\n$$\\dfrac{\\pi}{6} < t < \\dfrac{5\\pi}{6} \\implies \\dfrac{\\pi}{3} < x < \\dfrac{5\\pi}{3}$$\n그러므로 $\\alpha = \\dfrac{\\pi}{3}$, $\\beta = \\dfrac{5\\pi}{3}$이고, $3\\alpha + \\beta = \\pi + \\dfrac{5\\pi}{3} = \\dfrac{8\\pi}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 각변환 치환 삼각부등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 성질로 각을 통일한 뒤 이차 삼각부등식을 풀어 해결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0 \\le t < \\pi$에서 $\\sin t + 1 > 0$임을 이용해 $\\sin t > \\dfrac{1}{2}$만 남기는 단계",
    "level": "중상",
    "primaryMethod": "$t = \\dfrac{x}{2}$로 치환하고 $\\cos\\left(t+\\dfrac{\\pi}{2}\\right) = -\\sin t$를 적용해 부등식을 푼다.",
    "decisiveStep": "$0 \\le t < \\pi$에서 $\\sin t + 1 > 0$임을 이용해 $\\sin t > \\dfrac{1}{2}$만 남기는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "치환을 이용한 삼각부등식"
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
        "치환",
        "삼각함수의성질",
        "삼각부등식"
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
    "content": "그림과 같이 중심이 $O$인 원 위에 세 점 $A$, $B$, $C$가 있고, 세 현 $AB$, $BC$, $CA$의 길이가 각각 $2$, $4$, $5$이다.\n세 현 $AB$, $BC$, $CA$에 대한 중심각의 크기를 각각 $\\theta_1$, $\\theta_2$, $\\theta_3$이라 할 때, $\\theta_3 = \\theta_1 + \\theta_2$($\\theta_3 < 180^\\circ$)가 성립한다. $\\cos\\theta_2$의 값은?\n<svg viewBox=\"0 0 260 220\" width=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"130\" cy=\"110\" r=\"82\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><circle cx=\"130\" cy=\"110\" r=\"3\" fill=\"#1e293b\"/><text x=\"134\" y=\"125\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">O</text><polygon points=\"59,151 123,28 209,89\" fill=\"rgba(59,130,246,0.06)\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"130\" y1=\"110\" x2=\"59\" y2=\"151\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"130\" y1=\"110\" x2=\"123\" y2=\"28\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"130\" y1=\"110\" x2=\"209\" y2=\"89\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"45\" y=\"160\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">A</text><text x=\"119\" y=\"20\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">B</text><text x=\"214\" y=\"92\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">C</text><text x=\"78\" y=\"83\" font-size=\"12\" font-family=\"sans-serif\" fill=\"#1d4ed8\">2</text><text x=\"171\" y=\"53\" font-size=\"12\" font-family=\"sans-serif\" fill=\"#1d4ed8\">4</text><text x=\"134\" y=\"136\" font-size=\"12\" font-family=\"sans-serif\" fill=\"#1d4ed8\">5</text><text x=\"108\" y=\"102\" font-size=\"11\" font-family=\"serif\" fill=\"#475569\">θ₁</text><text x=\"143\" y=\"86\" font-size=\"11\" font-family=\"serif\" fill=\"#475569\">θ₂</text></svg>",
    "choices": [
      "$-\\dfrac{41}{200}$",
      "$-\\dfrac{37}{200}$",
      "$-\\dfrac{33}{200}$",
      "$-\\dfrac{7}{40}$",
      "$-\\dfrac{31}{200}$"
    ],
    "answer": "⑤",
    "solution": "$\\theta_3 = \\theta_1 + \\theta_2 < 180^\\circ$이므로 점 $B$는 중심각이 $\\theta_3$인 짧은 호 $AC$ 위에 있다.\n삼각형 $ABC$에서 코사인법칙을 적용하면\n$$\\cos B = \\dfrac{2^2 + 4^2 - 5^2}{2 \\cdot 2 \\cdot 4} = \\dfrac{4 + 16 - 25}{16} = -\\dfrac{5}{16}$$\n따라서 $\\sin^2 B = 1 - \\cos^2 B = 1 - \\dfrac{25}{256} = \\dfrac{231}{256}$이다.\n원의 반지름의 길이를 $R$이라 하면 삼각형 $ABC$에서 사인법칙에 의해\n$$4R^2 = \\left(\\dfrac{5}{\\sin B}\\right)^2 = \\dfrac{25}{231/256} = \\dfrac{6400}{231} \\implies R^2 = \\dfrac{1600}{231}$$\n이제 삼각형 $OBC$에서 $\\overline{OB} = \\overline{OC} = R$, $\\overline{BC} = 4$, $\\angle BOC = \\theta_2$이므로 코사인법칙에 의하여\n$$\\cos\\theta_2 = \\dfrac{R^2 + R^2 - 4^2}{2R^2} = 1 - \\dfrac{8}{R^2} = 1 - \\dfrac{8 \\times 231}{1600} = 1 - \\dfrac{231}{200} = -\\dfrac{31}{200}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "원 위에 세 현과 중심각 θ₁, θ₂, θ₃의 위치 관계를 명확히 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙으로 외접원 반지름 $R^2$을 구한 뒤 $\\triangle OBC$의 코사인법칙으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 $OBC$의 코사인법칙으로 $\\cos\\theta_2 = 1 - \\dfrac{8}{R^2}$을 세우는 단계",
    "level": "상",
    "primaryMethod": "$\\triangle ABC$에서 $\\cos B$와 사인법칙으로 $R^2$을 구하고, $\\triangle OBC$에 코사인법칙을 적용한다.",
    "decisiveStep": "삼각형 $OBC$의 코사인법칙으로 $\\cos\\theta_2 = 1 - \\dfrac{8}{R^2}$을 세우는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "원에 내접하는 삼각형"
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
        "현",
        "삼각형"
      ],
      "goal": [
        "삼각비"
      ],
      "method": [
        "코사인법칙",
        "사인법칙"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "단답형",
      "삼각함수"
    ],
    "content": "[서답형1(단답형1)] 삼각형 $ABC$가 다음 조건을 만족시킨다.\n<br>\n(가) $\\sin^2 A + \\sin^2 B - \\sin^2 C = 0$<br>\n(나) $\\tan(\\pi + A) + 2\\tan\\left(\\dfrac{\\pi}{2} - B\\right) + \\tan\\left(\\dfrac{\\pi}{4} - C\\right) = 0$<br>\n삼각형 $ABC$의 넓이가 $6$일 때, 삼각형 $ABC$의 외접원의 넓이를 구하시오.",
    "choices": [],
    "answer": "$10\\pi$",
    "solution": "조건 (가)에 사인법칙 $\\sin A = \\dfrac{a}{2R}$, $\\sin B = \\dfrac{b}{2R}$, $\\sin C = \\dfrac{c}{2R}$을 대입하면\n$$a^2 + b^2 = c^2$$\n이므로 $\\angle C = 90^\\circ$인 직각삼각형이다. 따라서 $A + B = \\dfrac{\\pi}{2}$이다.\n조건 (나)에서 삼각함수의 성질과 $C = \\dfrac{\\pi}{2}$, $B = \\dfrac{\\pi}{2} - A$를 적용하면\n$$\\tan(\\pi + A) = \\tan A, \\qquad \\tan\\left(\\dfrac{\\pi}{2} - B\\right) = \\tan A, \\qquad \\tan\\left(\\dfrac{\\pi}{4} - \\dfrac{\\pi}{2}\\right) = \\tan\\left(-\\dfrac{\\pi}{4}\\right) = -1$$\n이므로 $\\tan A + 2\\tan A - 1 = 0$, 즉 $\\tan A = \\dfrac{1}{3}$이다.\n직각삼각형 $ABC$에서 $\\dfrac{a}{b} = \\tan A = \\dfrac{1}{3}$이므로 $b = 3a$이고, 넓이 조건 $\\dfrac{1}{2}ab = 6$에서 $3a^2 = 12$, 즉 $a = 2$, $b = 6$이다.\n빗변의 길이는 $c = \\sqrt{a^2 + b^2} = \\sqrt{40}$이고 외접원의 지름이 $c$이므로 $R^2 = \\dfrac{c^2}{4} = 10$이다.\n따라서 외접원의 넓이는 $\\pi R^2 = 10\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 삼각함수 성질과 직각삼각형 외접원 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙과 삼각함수의 성질 변환 후 직각삼각형 넓이 조건으로 해결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 빗변 $c$가 외접원의 지름 $2R$과 같음을 이용하는 단계",
    "level": "중",
    "primaryMethod": "조건 (가)에서 $\\angle C=90^\\circ$를 얻고 조건 (나)에서 $\\tan A$를 구해 변의 길이를 결정한다.",
    "decisiveStep": "직각삼각형의 빗변 $c$가 외접원의 지름 $2R$과 같음을 이용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "삼각형의 넓이와 외접원"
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
        "삼각함수"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "사인법칙",
        "삼각함수의성질",
        "삼각형넓이공식"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "단답형",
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
      "단답형",
      "수열"
    ],
    "content": "[서답형2(단답형2)] 모든 항이 자연수인 등차수열 $\\{a_n\\}$의 첫째항을 $a$, 공차를 $d$($d \\ne 0$)이라 하자. $a_2 + a_4 + a_6 + a_8 + a_{10} = 180$일 때, $a \\times d$의 최댓값을 구하시오.",
    "choices": [],
    "answer": "$64$",
    "solution": "등차중항의 성질에 의하여\n$$a_2 + a_4 + a_6 + a_8 + a_{10} = 5a_6 = 180 \\implies a_6 = a + 5d = 36$$\n모든 항이 자연수이고 $d \\ne 0$이므로 공차 $d$는 양의 정수($d \\ge 1$)이어야 한다. (만약 $d < 0$이면 충분히 큰 $n$에 대해 $a_n < 0$이 되어 모순이다.)\n또한 $a = 36 - 5d \\ge 1$이므로 $1 \\le d \\le 7$인 자연수이다.\n$$a \\times d = (36 - 5d)d = -5\\left(d - \\dfrac{18}{5}\\right)^2 + \\dfrac{324}{5}$$\n$d$는 자연수이고 $\\dfrac{18}{5} = 3.6$에 가장 가까운 자연수 $d = 3, 4$를 비교하면\n$$d = 3 \\implies a = 21,\\; ad = 63; \\qquad d = 4 \\implies a = 16,\\; ad = 64$$\n따라서 $a \\times d$의 최댓값은 $64$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 자연수 조건 등차수열 최댓값 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차식의 꼭짓점 주변 자연수 대입 비교로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $d=3.6$ 부근에서 $d=3$과 $d=4$의 값을 비교해 $64$를 선택하는 단계",
    "level": "중",
    "primaryMethod": "등차중항으로 $a+5d=36$을 세운 뒤 자연수 조건을 만족하는 $d$에 대해 $ad$의 최댓값을 찾는다.",
    "decisiveStep": "꼭짓점 $d=3.6$ 부근에서 $d=3$과 $d=4$의 값을 비교해 $64$를 선택하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차수열의 활용"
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
        "등차중항",
        "이차함수"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "[서답형3(서술형1)] 그림과 같이 $\\overline{AB} = 5$, $\\overline{BC} = 9$, $\\overline{CA} = 7$인 삼각형 $ABC$에서 변 $BC$를 $2 : 1$로 내분하는 점을 $D$라 할 때, $\\overline{AD}$의 길이를 구하시오.\n<svg viewBox=\"0 0 280 180\" width=\"260\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"40,145 240,145 102,45\" fill=\"rgba(16,185,129,0.06)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"102\" y1=\"45\" x2=\"173\" y2=\"145\" stroke=\"#dc2626\" stroke-width=\"1.6\" stroke-dasharray=\"4,3\"/><text x=\"96\" y=\"36\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">A</text><text x=\"26\" y=\"152\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">B</text><text x=\"245\" y=\"152\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#1e293b\">C</text><text x=\"169\" y=\"162\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">D</text><text x=\"58\" y=\"88\" font-size=\"12\" font-family=\"sans-serif\" fill=\"#1e293b\">5</text><text x=\"180\" y=\"88\" font-size=\"12\" font-family=\"sans-serif\" fill=\"#1e293b\">7</text><text x=\"135\" y=\"164\" font-size=\"12\" font-family=\"sans-serif\" fill=\"#1e293b\">9</text></svg>",
    "choices": [],
    "answer": "$\\sqrt{23}$",
    "solution": "변 $BC$를 $2 : 1$로 내분하는 점이 $D$이므로 $\\overline{BD} = 9 \\times \\dfrac{2}{3} = 6$이다.\n삼각형 $ABC$에서 코사인법칙을 적용하면\n$$\\cos B = \\dfrac{\\overline{AB}^2 + \\overline{BC}^2 - \\overline{CA}^2}{2 \\cdot \\overline{AB} \\cdot \\overline{BC}} = \\dfrac{5^2 + 9^2 - 7^2}{2 \\times 5 \\times 9} = \\dfrac{25 + 81 - 49}{90} = \\dfrac{57}{90} = \\dfrac{19}{30}$$\n이제 삼각형 $ABD$에서 코사인법칙을 적용하면\n$$\\overline{AD}^2 = \\overline{AB}^2 + \\overline{BD}^2 - 2 \\cdot \\overline{AB} \\cdot \\overline{BD} \\cdot \\cos B = 25 + 36 - 2 \\times 5 \\times 6 \\times \\dfrac{19}{30} = 61 - 38 = 23$$\n따라서 $\\overline{AD} = \\sqrt{23}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC와 변 BC의 2:1 내분점 D, 선분 AD의 위치를 시각적으로 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 삼각형 $ABC$와 $ABD$에 코사인법칙을 연속 적용하면 해결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통각 $\\angle B$의 코사인 값을 두 삼각형에서 공유하는 단계",
    "level": "중",
    "primaryMethod": "$\\triangle ABC$에서 $\\cos B$를 구한 뒤 $\\triangle ABD$에 코사인법칙을 적용해 $\\overline{AD}$를 구한다.",
    "decisiveStep": "공통각 $\\angle B$의 코사인 값을 두 삼각형에서 공유하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "코사인법칙의 활용"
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
        "선분"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "코사인법칙"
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
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "[서답형4(서술형2)] 이차함수 $f(x) = x^2 - x\\cos\\theta + \\sin\\theta - 1$의 그래프와 $x$축의 교점의 $x$좌표가 모두 $-1$보다 크고 $1$보다 작을 때, $\\theta$의 값의 범위는 $\\alpha < \\theta < \\beta$이다. $3\\beta + \\alpha$의 값을 구하시오. (단, $0 \\le \\theta < 2\\pi$)",
    "choices": [],
    "answer": "$\\dfrac{5\\pi}{2}$",
    "solution": "이차방정식 $f(x) = 0$의 두 실근(중근 포함)이 모두 열린구간 $(-1, 1)$에 속할 조건은 다음과 같다.\n(1) 판별식 $D \\ge 0$: $D = \\cos^2\\theta - 4(\\sin\\theta - 1) = (1 - \\sin^2\\theta) - 4\\sin\\theta + 4 = -(\\sin\\theta + 5)(\\sin\\theta - 1) \\ge 0$. $\\sin\\theta \\in [-1, 1]$이므로 모든 $\\theta$에 대하여 항상 성립한다.\n(2) 대칭축: $x = \\dfrac{\\cos\\theta}{2}$는 $-\\dfrac{1}{2} \\le \\dfrac{\\cos\\theta}{2} \\le \\dfrac{1}{2}$이므로 항상 $(-1, 1)$에 속한다.\n(3) 경계 함숫값: $f(1) > 0$이고 $f(-1) > 0$이어야 한다.\n$$f(1) = 1 - \\cos\\theta + \\sin\\theta - 1 = \\sin\\theta - \\cos\\theta > 0 \\implies \\sin\\theta > \\cos\\theta$$\n$$f(-1) = 1 + \\cos\\theta + \\sin\\theta - 1 = \\sin\\theta + \\cos\\theta > 0 \\implies \\sin\\theta > -\\cos\\theta$$\n따라서 $\\sin\\theta > |\\cos\\theta|$이고, $0 \\le \\theta < 2\\pi$에서 이 부등식의 해는\n$$\\dfrac{\\pi}{4} < \\theta < \\dfrac{3\\pi}{4}$$\n그러므로 $\\alpha = \\dfrac{\\pi}{4}$, $\\beta = \\dfrac{3\\pi}{4}$이고,\n$$3\\beta + \\alpha = \\dfrac{9\\pi}{4} + \\dfrac{\\pi}{4} = \\dfrac{5\\pi}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 이차함수 근의 분리와 삼각부등식 결합 문항이므로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식·축·경계값 3조건으로 $\\sin\\theta > |\\cos\\theta|$를 유도하면 해결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(1)>0, f(-1)>0$이 $\\sin\\theta > |\\cos\\theta|$로 통합되는 단계",
    "level": "상",
    "primaryMethod": "근의 분리 조건($D \\ge 0$, 축, $f(\\pm 1)>0$)을 세워 $\\sin\\theta > |\\cos\\theta|$의 범위를 구한다.",
    "decisiveStep": "$f(1)>0, f(-1)>0$이 $\\sin\\theta > |\\cos\\theta|$로 통합되는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "근의 분리와 삼각부등식"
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
        "이차함수",
        "삼각함수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "근의분리",
        "판별식",
        "삼각부등식"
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
    "content": "[서답형5(서술형3)] 수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여 $\\displaystyle\\sum_{k=1}^{n}a_k = 2n^2 + 3n + 4$를 만족시킬 때, $\\displaystyle\\sum_{k=1}^{10}k a_k$의 값을 구하시오.",
    "choices": [],
    "answer": "$1599$",
    "solution": "$S_n = \\displaystyle\\sum_{k=1}^{n}a_k = 2n^2 + 3n + 4$라 하자.\n$n = 1$일 때 $a_1 = S_1 = 2 + 3 + 4 = 9$이다.\n$n \\ge 2$일 때\n$$a_n = S_n - S_{n-1} = (2n^2 + 3n + 4) - \\{2(n - 1)^2 + 3(n - 1) + 4\\} = 4n + 1$$\n($n=1$을 대입하면 $5 \\ne 9$이므로 $a_1$은 따로 계산해야 한다.)\n따라서 구하는 값은\n$$\\sum_{k=1}^{10}k a_k = 1 \\cdot a_1 + \\sum_{k=2}^{10} k(4k + 1) = 9 + \\left\\{\\sum_{k=1}^{10}(4k^2 + k) - 5\\right\\}$$\n$$= 4 + 4 \\cdot \\dfrac{10 \\times 11 \\times 21}{6} + \\dfrac{10 \\times 11}{2} = 4 + 4 \\times 385 + 55 = 1599$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수열의 합과 일반항 관계 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n=1$과 $n \\ge 2$를 구분해 일반항을 구한 뒤 거듭제곱의 합 공식을 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$S_n$에 상수항 $4$가 있어 $a_1 = 9 \\ne 4(1)+1$임을 놓치지 않고 분리하는 단계",
    "level": "중",
    "primaryMethod": "$a_n = S_n - S_{n-1}$로 $n \\ge 2$의 일반항을 구하고 $a_1$을 분리해 $\\sum k a_k$를 계산한다.",
    "decisiveStep": "$S_n$에 상수항 $4$가 있어 $a_1 = 9 \\ne 4(1)+1$임을 놓치지 않고 분리하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "Sn이 주어질 때의 Σ kak"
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
        "수열의합"
      ],
      "method": [
        "거듭제곱합",
        "시그마"
      ],
      "condition": []
    },
    "hold": ""
  }
];
