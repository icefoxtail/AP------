window.examTitle = "22_매산고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "22_매산고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "22_매산고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/22_매산고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 21,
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
    "points": 3.4,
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
    "content": "넓이가 $6\\sqrt{3}$인 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 4$, $\\angle\\mathrm{B} = 60^\\circ$일 때, 선분 $\\mathrm{BC}$의 길이는?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이 공식에 의하여\n$$\\dfrac{1}{2} \\cdot \\overline{\\mathrm{AB}} \\cdot \\overline{\\mathrm{BC}} \\cdot \\sin 60^\\circ = 6\\sqrt{3}$$\n$$\\dfrac{1}{2} \\times 4 \\times \\overline{\\mathrm{BC}} \\times \\dfrac{\\sqrt{3}}{2} = \\sqrt{3}\\,\\overline{\\mathrm{BC}} = 6\\sqrt{3}$$\n따라서 $\\overline{\\mathrm{BC}} = 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "넓이와 한 변·끼인각이 주어진 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 넓이 공식 역산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{3}\\,\\overline{\\mathrm{BC}} = 6\\sqrt{3}$에서 $\\overline{\\mathrm{BC}} = 6$을 구하는 단계",
    "level": "하",
    "primaryMethod": "삼각형 넓이 공식 $\\dfrac{1}{2}ac\\sin B$에 넓이를 대입해 $\\overline{\\mathrm{BC}}$를 역산한다.",
    "decisiveStep": "$\\sqrt{3}\\,\\overline{\\mathrm{BC}} = 6\\sqrt{3}$에서 $\\overline{\\mathrm{BC}} = 6$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "삼각형 넓이의 역산"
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
        "넓이"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "삼각형넓이공식"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $a = 7$, $b = 5$, $c = 8$일 때, $\\cos B$의 값은?",
    "choices": [
      "$\\dfrac{11}{14}$",
      "$\\dfrac{5}{7}$",
      "$\\dfrac{9}{14}$",
      "$\\dfrac{4}{7}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "①",
    "solution": "세 변의 길이가 주어졌으므로 코사인법칙에 의하여\n$$\\cos B = \\dfrac{a^2 + c^2 - b^2}{2ac} = \\dfrac{7^2 + 8^2 - 5^2}{2 \\times 7 \\times 8} = \\dfrac{49 + 64 - 25}{112} = \\dfrac{88}{112} = \\dfrac{11}{14}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 변이 주어진 코사인법칙 기본 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙 변형식에 대입하면 완료된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\dfrac{88}{112}$을 기약분수 $\\dfrac{11}{14}$로 약분하는 단계",
    "level": "하",
    "primaryMethod": "코사인법칙 $\\cos B = \\dfrac{a^2+c^2-b^2}{2ac}$에 세 변의 길이를 대입한다.",
    "decisiveStep": "$\\dfrac{88}{112}$을 기약분수 $\\dfrac{11}{14}$로 약분하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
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
        "삼각비"
      ],
      "method": [
        "코사인법칙"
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
    "points": 3.4,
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
    "content": "첫째항이 $-41$, 공차가 $5$인 등차수열 $\\{a_n\\}$에서 처음으로 양수가 되는 항은?",
    "choices": [
      "제$6$항",
      "제$7$항",
      "제$8$항",
      "제$9$항",
      "제$10$항"
    ],
    "answer": "⑤",
    "solution": "등차수열 $\\{a_n\\}$의 일반항은\n$$a_n = -41 + (n - 1) \\cdot 5 = 5n - 46$$\n$a_n > 0$에서 $5n - 46 > 0$, 즉 $n > \\dfrac{46}{5} = 9.2$이다.\n따라서 처음으로 양수가 되는 항은 제$10$항이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열 일반항 부등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식 $5n - 46 > 0$ 풀이로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n > 9.2$를 만족하는 최소 자연수 $n = 10$을 찾는 단계",
    "level": "하",
    "primaryMethod": "일반항 $a_n = 5n - 46$을 세운 뒤 $a_n > 0$인 최소 자연수 $n$을 구한다.",
    "decisiveStep": "$n > 9.2$를 만족하는 최소 자연수 $n = 10$을 찾는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "부호 변화 항"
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
        "양수"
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
    "content": "수열 $\\{a_n\\}$에 대하여 $\\displaystyle\\sum_{k=1}^{8}(a_k - 1) = 4$, $\\displaystyle\\sum_{k=1}^{8} a_k^2 = 24$일 때, $\\displaystyle\\sum_{k=1}^{8}(2a_k + 1)^2$의 값은?",
    "choices": [
      "$144$",
      "$152$",
      "$160$",
      "$168$",
      "$176$"
    ],
    "answer": "②",
    "solution": "$\\displaystyle\\sum_{k=1}^{8}(a_k - 1) = \\sum_{k=1}^{8} a_k - 8 = 4$이므로 $\\displaystyle\\sum_{k=1}^{8} a_k = 12$이다.\n따라서 구하는 값은\n$$\\sum_{k=1}^{8}(2a_k + 1)^2 = \\sum_{k=1}^{8}(4a_k^2 + 4a_k + 1) = 4\\sum_{k=1}^{8} a_k^2 + 4\\sum_{k=1}^{8} a_k + 8$$\n$$= 4(24) + 4(12) + 8 = 96 + 48 + 8 = 152$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 시그마 전개 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "시그마의 선형성 전개로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $1$의 합이 $8$임을 놓치지 않고 더하는 단계",
    "level": "하",
    "primaryMethod": "$\\sum a_k = 12$를 먼저 구한 뒤 $(2a_k+1)^2$을 전개해 대입한다.",
    "decisiveStep": "상수항 $1$의 합이 $8$임을 놓치지 않고 더하는 단계",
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
        "시그마"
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
    "points": 3.6,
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
    "content": "네 수 $a$, $9$, $15$, $b$가 이 순서대로 등차수열을 이루고, 네 수 $a$, $x$, $y$, $b$가 이 순서대로 등비수열을 이룰 때, $xy$의 값은?",
    "choices": [
      "$45$",
      "$54$",
      "$63$",
      "$72$",
      "$81$"
    ],
    "answer": "③",
    "solution": "네 수 $a, 9, 15, b$가 순서대로 등차수열을 이루므로 공차는 $15 - 9 = 6$이다.\n따라서 $a = 9 - 6 = 3$, $b = 15 + 6 = 21$이다.\n한편 네 수 $a, x, y, b$가 순서대로 등비수열을 이루므로 공비를 $r$이라 하면 $x = ar$, $y = ar^2$, $b = ar^3$이고,\n$$xy = (ar)(ar^2) = a(ar^3) = ab = 3 \\times 21 = 63$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열과 등비수열 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭 항의 곱 $xy = ab$ 성질을 이용하면 즉시 계산된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$xy = ab$임을 파악해 $3 \\times 21 = 63$을 구하는 단계",
    "level": "중하",
    "primaryMethod": "등차수열에서 $a, b$를 구하고 등비수열의 성질 $xy = ab$를 적용한다.",
    "decisiveStep": "$xy = ab$임을 파악해 $3 \\times 21 = 63$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등차·등비수열의 성질"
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
        "등차수열",
        "등비수열"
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
    "points": 3.6,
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
    "content": "수열 $\\{a_n\\}$이 $a_1 = 243$, $a_{n+1} = \\dfrac{1}{3}a_n$($n = 1, 2, 3, \\cdots$)으로 정의될 때, $\\dfrac{1}{9}$을 값으로 하는 항은?",
    "choices": [
      "제$8$항",
      "제$7$항",
      "제$6$항",
      "제$5$항",
      "제$4$항"
    ],
    "answer": "①",
    "solution": "수열 $\\{a_n\\}$은 첫째항이 $243 = 3^5$, 공비가 $\\dfrac{1}{3} = 3^{-1}$인 등비수열이므로\n$$a_n = 3^5 \\cdot \\left(\\dfrac{1}{3}\\right)^{n-1} = 3^{6-n}$$\n$a_n = \\dfrac{1}{9} = 3^{-2}$에서 $6 - n = -2$이므로 $n = 8$이다.\n따라서 $\\dfrac{1}{9}$을 값으로 하는 항은 제$8$항이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등비수열 귀납적 정의 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수 법칙으로 $3^{6-n}=3^{-2}$를 풀면 완료된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수를 비교하여 $6 - n = -2 \\implies n = 8$을 구하는 단계",
    "level": "중하",
    "primaryMethod": "귀납적 정의로부터 일반항 $a_n = 3^{6-n}$을 구해 $a_n = 3^{-2}$을 푼다.",
    "decisiveStep": "지수를 비교하여 $6 - n = -2 \\implies n = 8$을 구하는 단계",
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 3.7,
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
    "content": "삼각형 $\\mathrm{ABC}$에서 $A = 45^\\circ$, $a = 4\\sqrt{2}$, $b = 4$일 때, 둔각 $\\mathrm{C}$의 크기는?",
    "choices": [
      "$95^\\circ$",
      "$100^\\circ$",
      "$102^\\circ$",
      "$105^\\circ$",
      "$120^\\circ$"
    ],
    "answer": "④",
    "solution": "사인법칙에 의하여\n$$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} \\implies \\dfrac{4\\sqrt{2}}{\\sin 45^\\circ} = \\dfrac{4}{\\sin B}$$\n$$\\sin B = \\dfrac{4 \\cdot \\frac{\\sqrt{2}}{2}}{4\\sqrt{2}} = \\dfrac{1}{2}$$\n$b < a$이므로 $B < A = 45^\\circ$이어야 한다. 따라서 $B = 30^\\circ$이고,\n$$C = 180^\\circ - (45^\\circ + 30^\\circ) = 105^\\circ$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 사인법칙 각 구하기 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙으로 $\\sin B$를 구한 뒤 대변 길이 비교로 예각 $B$를 확정한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$b < a$이므로 $B < 45^\\circ$임을 이용해 $B = 30^\\circ$를 선택하는 단계",
    "level": "중",
    "primaryMethod": "사인법칙으로 $\\sin B = \\frac{1}{2}$을 구하고 $b < a$ 조건으로 $B=30^\\circ$를 확정한다.",
    "decisiveStep": "$b < a$이므로 $B < 45^\\circ$임을 이용해 $B = 30^\\circ$를 선택하는 단계",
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
        "삼각형"
      ],
      "goal": [
        "각"
      ],
      "method": [
        "사인법칙"
      ],
      "condition": [
        "둔각"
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
    "points": 3.9,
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
    "content": "$\\displaystyle\\sum_{k=1}^{n}\\left(\\sum_{i=1}^{k}(2i - 1)\\right) = 385$를 만족시키는 자연수 $n$의 값은?",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "②",
    "solution": "안쪽 시그마를 먼저 계산하면 홀수의 합에 의해 $\\displaystyle\\sum_{i=1}^{k}(2i - 1) = k^2$이다.\n따라서 주어진 식은\n$$\\sum_{k=1}^{n} k^2 = \\dfrac{n(n + 1)(2n + 1)}{6} = 385$$\n$n(n + 1)(2n + 1) = 2310 = 10 \\times 11 \\times 21$이므로 $n = 10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 이중 시그마 방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "안쪽 합 $k^2$을 구한 뒤 거듭제곱의 합 공식에 대입해 자연수 $n$을 찾는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속한 세 수의 곱 구조 $10 \\times 11 \\times 21 = 2310$에서 $n=10$을 찾는 단계",
    "level": "중",
    "primaryMethod": "$\\sum_{i=1}^k (2i-1) = k^2$으로 정리한 뒤 $\\sum_{k=1}^n k^2 = 385$를 푼다.",
    "decisiveStep": "연속한 세 수의 곱 구조 $10 \\times 11 \\times 21 = 2310$에서 $n=10$을 찾는 단계",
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
        "값"
      ],
      "method": [
        "거듭제곱합",
        "시그마"
      ],
      "condition": [
        "자연수"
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
    "content": "두 수 $-\\dfrac{5}{3}$과 $\\dfrac{43}{3}$ 사이에 $23$개의 수 $a_1, a_2, \\dots, a_{23}$을 써넣어 만든 수열 $-\\dfrac{5}{3}, a_1, a_2, \\dots, a_{23}, \\dfrac{43}{3}$이 등차수열일 때, $a_1 + a_3 + a_5 + \\cdots + a_{23}$의 값은?",
    "choices": [
      "$64$",
      "$68$",
      "$72$",
      "$74$",
      "$76$"
    ],
    "answer": "⑤",
    "solution": "등차수열의 대칭성에 의하여 $a_1 + a_{23} = a_3 + a_{21} = \\cdots = -\\dfrac{5}{3} + \\dfrac{43}{3} = \\dfrac{38}{3}$이다.\n구하는 합 $a_1 + a_3 + a_5 + \\cdots + a_{23}$은 총 $12$개 항의 등차수열의 합이므로\n$$a_1 + a_3 + a_5 + \\cdots + a_{23} = \\dfrac{12(a_1 + a_{23})}{2} = 6 \\times \\dfrac{38}{3} = 76$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열 삽입 및 홀수번째 항 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 양 끝 대칭 합과 등차수열 합 공식만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공차를 직접 구하지 않고도 대칭 합 $\\dfrac{38}{3}$과 항수 $12$로 합을 구하는 단계",
    "level": "중",
    "primaryMethod": "삽입된 $23$개 항 중 홀수 첨자 $12$개 항의 합을 대칭성 $a_1+a_{23} = -\\frac{5}{3}+\\frac{43}{3}$으로 계산한다.",
    "decisiveStep": "공차를 직접 구하지 않고도 대칭 합 $\\dfrac{38}{3}$과 항수 $12$로 합을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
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
        "등차수열"
      ],
      "goal": [
        "수열의합"
      ],
      "method": [
        "등차수열",
        "대칭성"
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
    "content": "수열 $\\{a_n\\}$이 $8,\\; 12,\\; 98,\\; 102,\\; 998,\\; 1002,\\; \\cdots$일 때, $\\displaystyle\\sum_{n=1}^{30} a_n$의 값은?",
    "choices": [
      "$\\dfrac{10}{9}(10^{15} - 1)$",
      "$\\dfrac{20}{9}(10^{14} - 1)$",
      "$\\dfrac{20}{9}(10^{15} - 1)$",
      "$\\dfrac{10}{9}(10^{30} - 1)$",
      "$\\dfrac{20}{9}(10^{30} - 1)$"
    ],
    "answer": "③",
    "solution": "주어진 수열을 두 항씩 묶으면 다음과 같다.\n$$a_1 + a_2 = 8 + 12 = 20 = 2 \\cdot 10^1$$\n$$a_3 + a_4 = 98 + 102 = 200 = 2 \\cdot 10^2$$\n$$a_5 + a_6 = 998 + 1002 = 2000 = 2 \\cdot 10^3$$\n따라서 $30$개의 항을 $15$쌍으로 묶어 더하면 첫째항이 $20$, 공비가 $10$인 등비수열의 $15$항까지의 합이므로\n$$\\sum_{n=1}^{30} a_n = \\sum_{k=1}^{15} 2 \\cdot 10^k = \\dfrac{20(10^{15} - 1)}{10 - 1} = \\dfrac{20}{9}(10^{15} - 1)$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수열의 규칙성 및 등비수열 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 항씩 묶어 $2 \\cdot 10^k$ 꼴의 등비수열로 정리하면 완료된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$30$개 항이 $15$개 쌍의 합 $\\sum_{k=1}^{15} 2 \\cdot 10^k$가 됨을 파악하는 단계",
    "level": "중",
    "primaryMethod": "두 항씩 묶어 상수 오차 $-2, +2$를 상쇄하고 등비수열의 합 공식을 적용한다.",
    "decisiveStep": "$30$개 항이 $15$개 쌍의 합 $\\sum_{k=1}^{15} 2 \\cdot 10^k$가 됨을 파악하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "등비수열과 수열의 합"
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
        "수열",
        "시그마"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "한 변의 길이가 $6$인 정삼각형 $\\mathrm{ABC}$에서 점 $\\mathrm{P}$가 선분 $\\mathrm{AC}$ 위를 움직일 때, $\\overline{\\mathrm{BP}}^2 + \\overline{\\mathrm{AP}}^2$의 최솟값은?",
    "choices": [
      "$\\dfrac{63}{2}$",
      "$32$",
      "$\\dfrac{65}{2}$",
      "$33$",
      "$36$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{AP}} = x$($0 \\le x \\le 6$)이라 하자. 정삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 6$, $\\angle\\mathrm{A} = 60^\\circ$이므로 삼각형 $\\mathrm{ABP}$에 코사인법칙을 적용하면\n$$\\overline{\\mathrm{BP}}^2 = 6^2 + x^2 - 2 \\cdot 6 \\cdot x \\cdot \\cos 60^\\circ = x^2 - 6x + 36$$\n따라서\n$$\\overline{\\mathrm{BP}}^2 + \\overline{\\mathrm{AP}}^2 = (x^2 - 6x + 36) + x^2 = 2x^2 - 6x + 36 = 2\\left(x - \\dfrac{3}{2}\\right)^2 + \\dfrac{63}{2}$$\n$x = \\dfrac{3}{2} \\in [0, 6]$일 때 최솟값은 $\\dfrac{63}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정삼각형 변 위 동점 거리 제곱 합 문항으로 그림 없이도 명료하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙으로 이차식을 세워 완전제곱식으로 최솟값을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2\\left(x - \\frac{3}{2}\\right)^2 + \\frac{63}{2}$에서 꼭짓점 $x=\\frac{3}{2}$이 구간 $[0, 6]$에 속함을 확인하는 단계",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{AP}}=x$로 두고 $\\triangle\\mathrm{ABP}$에서 코사인법칙으로 이차함수를 세운다.",
    "decisiveStep": "$2\\left(x - \\frac{3}{2}\\right)^2 + \\frac{63}{2}$에서 꼭짓점 $x=\\frac{3}{2}$이 구간 $[0, 6]$에 속함을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "코사인법칙과 최솟값"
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
        "정삼각형",
        "선분"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "코사인법칙",
        "이차함수"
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
    "content": "수열 $\\{a_n\\}$에 대하여 $\\displaystyle\\sum_{k=1}^{n} a_k = 3n^2 - 2n$일 때, $-a_3 + a_4 - a_5 + a_6 - \\cdots - a_{49} + a_{50}$의 값은?",
    "choices": [
      "$126$",
      "$132$",
      "$138$",
      "$144$",
      "$150$"
    ],
    "answer": "④",
    "solution": "$S_n = 3n^2 - 2n$이라 하면 $n \\ge 2$일 때\n$$a_n = S_n - S_{n-1} = (3n^2 - 2n) - \\{3(n - 1)^2 - 2(n - 1)\\} = 6n - 5$$\n($a_1 = S_1 = 1$이므로 모든 자연수 $n$에 대하여 $a_n = 6n - 5$이다.)\n따라서 공차가 $6$인 등차수열이므로 임의의 자연수 $k$에 대해 $-a_{2k+1} + a_{2k+2} = 6$이다.\n주어진 식은 $(-a_3 + a_4) + (-a_5 + a_6) + \\cdots + (-a_{49} + a_{50})$으로 총 $24$개의 쌍이므로\n$$6 \\times 24 = 144$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수열의 합과 교대합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 공차가 $6$임을 구한 뒤 두 항씩 짝지어 더한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3$부터 $50$까지 $48$개 항이 $24$개의 쌍을 이룸을 세는 단계",
    "level": "중",
    "primaryMethod": "$a_n = 6n - 5$를 구한 뒤 이웃한 두 항의 차 $a_{2k+2}-a_{2k+1}=6$이 $24$쌍임을 이용한다.",
    "decisiveStep": "$3$부터 $50$까지 $48$개 항이 $24$개의 쌍을 이룸을 세는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "교대합"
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
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "수열 $\\{a_n\\}$의 일반항은 $a_n = (2^{2n} - 1)\\cdot 2^{n(n-1)} - (n - 1)\\cdot 2^{-n}$이다. 다음은 모든 자연수 $n$에 대하여\n$$\\sum_{k=1}^{n} a_k = 2^{n(n+1)} + (n + 1)\\cdot 2^{-n} \\qquad (\\star)$$\n이 성립함을 수학적 귀납법으로 증명한 것이다.\n<br>\n(i) $n = 1$일 때, $($좌변$) = 5$, $($우변$) = 5$이므로 $(\\star)$이 성립한다.<br>\n(ii) $n = m$일 때 $(\\star)$이 성립한다고 가정하면\n$$\\sum_{k=1}^{m} a_k = 2^{m(m+1)} + (m + 1)\\cdot 2^{-m}$$\n이다. $n = m + 1$일 때,\n$$\\sum_{k=1}^{m+1} a_k = 2^{m(m+1)} + (m + 1)\\cdot 2^{-m} + (2^{2m+2} - 1) \\cdot \\text{(가)} - m \\cdot 2^{-m-1}$$\n$$= \\text{(가)} \\cdot \\text{(나)} + \\dfrac{m + 2}{2} \\cdot 2^{-m}$$\n$$= 2^{(m+1)(m+2)} + (m + 2)\\cdot 2^{-(m+1)}$$\n이므로 $n = m + 1$일 때도 $(\\star)$이 성립한다.<br>\n위의 (가), (나)에 알맞은 식을 각각 $f(m)$, $g(m)$이라 할 때, $\\dfrac{f(4)}{g(6)}$의 값은?",
    "choices": [
      "$4$",
      "$8$",
      "$16$",
      "$32$",
      "$64$"
    ],
    "answer": "⑤",
    "solution": "$a_{m+1} = (2^{2m+2} - 1) \\cdot 2^{(m+1)m} - m \\cdot 2^{-(m+1)}$이므로 $\\text{(가)} = f(m) = 2^{m(m+1)}$이다.\n또한 $2^{m(m+1)} + (2^{2m+2} - 1)\\cdot 2^{m(m+1)} = 2^{m(m+1)}\\cdot (1 + 2^{2m+2} - 1) = 2^{m(m+1)}\\cdot 2^{2m+2}$이므로 $\\text{(나)} = g(m) = 2^{2m+2}$이다.\n따라서 $f(4) = 2^{4 \\times 5} = 2^{20}$, $g(6) = 2^{2 \\times 6 + 2} = 2^{14}$이므로\n$$\\dfrac{f(4)}{g(6)} = \\dfrac{2^{20}}{2^{14}} = 2^6 = 64$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수학적 귀납법 증명 빈칸 추론 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "귀납법의 $n=m+1$ 항 대입 및 지수 동류항 정리로 빈칸이 확정된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2^{m(m+1)} + (2^{2m+2}-1)2^{m(m+1)}$을 묶어 $2^{2m+2}$를 도출하는 단계",
    "level": "중",
    "primaryMethod": "$a_{m+1}$의 식과 지수항 인수분해로 $f(m)=2^{m(m+1)}$, $g(m)=2^{2m+2}$를 찾는다.",
    "decisiveStep": "$2^{m(m+1)} + (2^{2m+2}-1)2^{m(m+1)}$을 묶어 $2^{2m+2}$를 도출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "등식의 귀납적 증명"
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
        "수학적귀납법"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "수학적귀납법"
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
    "content": "자연수 $n$에 대하여 좌표평면 위의 점 $\\mathrm{P}_n$을 다음 규칙에 따라 정한다.\n<br>\n(가) 점 $\\mathrm{P}_1$의 좌표는 $(1, 1)$이다.<br>\n(나) 점 $\\mathrm{P}_n$에서 $x$축에 내린 수선의 발을 $\\mathrm{Q}_n$이라 할 때, 선분 $\\mathrm{P}_n\\mathrm{Q}_n$을 $1 : 2$로 내분하는 점을 $\\mathrm{M}_n$이라 한다.<br>\n(다) 점 $\\mathrm{M}_n$을 지나고 $x$축에 평행한 직선이 곡선 $y = x^2$과 제$1$사분면에서 만나는 점을 $\\mathrm{P}_{n+1}$이라 한다.<br><br>\n점 $\\mathrm{P}_n$의 $x$좌표를 $a_n$이라 할 때, $\\displaystyle\\sum_{n=1}^{10} a_n^2 = S$라 하자. $\\dfrac{1}{3}S$의 값은?",
    "choices": [
      "$1 - \\left(\\dfrac{2}{3}\\right)^9$",
      "$1 - \\left(\\dfrac{2}{3}\\right)^{10}$",
      "$1 - \\left(\\dfrac{2}{3}\\right)^{11}$",
      "$3\\left\\{1 - \\left(\\dfrac{2}{3}\\right)^{10}\\right\\}$",
      "$\\dfrac{3}{2}\\left\\{1 - \\left(\\dfrac{2}{3}\\right)^{10}\\right\\}$"
    ],
    "answer": "②",
    "solution": "점 $\\mathrm{P}_n$이 곡선 $y = x^2$ 위의 점이므로 $\\mathrm{P}_n(a_n, a_n^2)$, $\\mathrm{Q}_n(a_n, 0)$이다.\n선분 $\\mathrm{P}_n\\mathrm{Q}_n$을 $1 : 2$로 내분하는 점 $\\mathrm{M}_n$의 $y$좌표는 $\\dfrac{2 \\cdot a_n^2 + 1 \\cdot 0}{1 + 2} = \\dfrac{2}{3}a_n^2$이다.\n점 $\\mathrm{P}_{n+1}$의 $y$좌표가 점 $\\mathrm{M}_n$의 $y$좌표와 같으므로\n$$a_{n+1}^2 = \\dfrac{2}{3}a_n^2$$\n즉 수열 $\\{a_n^2\\}$은 첫째항이 $a_1^2 = 1$, 공비가 $\\dfrac{2}{3}$인 등비수열이다. 따라서\n$$S = \\sum_{n=1}^{10} a_n^2 = \\dfrac{1 - \\left(\\frac{2}{3}\\right)^{10}}{1 - \\frac{2}{3}} = 3\\left\\{1 - \\left(\\dfrac{2}{3}\\right)^{10}\\right\\}$$\n그러므로 $\\dfrac{1}{3}S = 1 - \\left(\\dfrac{2}{3}\\right)^{10}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "좌표와 내분점 규칙이 텍스트로 완결되어 그림 없이도 관계식이 도출된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "선분 $1:2$ 내분으로 $a_{n+1}^2 = \\frac{2}{3}a_n^2$ 등비수열을 얻어 합산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\mathrm{P}_n\\mathrm{Q}_n$의 $1:2$ 내분점의 $y$좌표가 $\\dfrac{2}{3}a_n^2$임을 정확히 구하는 단계",
    "level": "중",
    "primaryMethod": "$1:2$ 내분점의 $y$좌표로부터 $a_{n+1}^2 = \\frac{2}{3}a_n^2$임을 구해 등비수열의 합 공식을 적용한다.",
    "decisiveStep": "$\\mathrm{P}_n\\mathrm{Q}_n$의 $1:2$ 내분점의 $y$좌표가 $\\dfrac{2}{3}a_n^2$임을 정확히 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "도형과 등비수열의 합"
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
        "좌표",
        "이차함수",
        "내분"
      ],
      "goal": [
        "수열의합"
      ],
      "method": [
        "등비수열",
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
    "content": "공차가 서로 다른 두 등차수열 $\\{a_n\\}$, $\\{b_n\\}$의 첫째항부터 제$n$항까지의 합을 각각 $S_n$, $T_n$이라 하자. 다음 조건을 만족시킬 때, $(a_{13} - b_{13})(a_{13} + b_{13})$의 값은?\n<br>\n(가) $S_1 = T_1 + 2$<br>\n(나) $S_n^2 - T_n^2 = n^2(n - 5)$",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "③",
    "solution": "두 등차수열 $\\{a_n\\}$, $\\{b_n\\}$의 공차를 각각 $d_1$, $d_2$($d_1 \\ne d_2$)라 하면 $S_n - T_n$은 상수항이 $0$이고 $n^2$의 계수가 $\\dfrac{d_1 - d_2}{2} \\ne 0$인 $n$에 대한 이차식이다.\n조건 (나)에서 $(S_n - T_n)(S_n + T_n) = n^2(n - 5)$이고 $S_n + T_n$은 최고차항이 최대 $2$차인 다항식(상수항 $0$)이므로,\n$S_n - T_n = c\\,n(n - 5)$, $S_n + T_n = \\dfrac{1}{c}n$($c \\ne 0$) 꼴이어야 한다.\n조건 (가)에서 $n = 1$일 때 $S_1 - T_1 = -4c = 2$이므로 $c = -\\dfrac{1}{2}$이다.\n따라서 $S_n - T_n = -\\dfrac{1}{2}n^2 + \\dfrac{5}{2}n$, $S_n + T_n = -2n$이므로\n$$a_{13} - b_{13} = (S_{13} - T_{13}) - (S_{12} - T_{12}) = (-52) - (-42) = -10$$\n$$a_{13} + b_{13} = (S_{13} + T_{13}) - (S_{12} + T_{12}) = (-26) - (-24) = -2$$\n그러므로 $(a_{13} - b_{13})(a_{13} + b_{13}) = (-10)(-2) = 20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 두 등차수열 합의 다항식 인수분해 추론 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$(S_n-T_n)(S_n+T_n)$ 인수 분배로 두 합을 결정하면 완료된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$S_n - T_n = c\\,n(n-5)$, $S_n + T_n = \\frac{1}{c}n$으로 분배하는 단계",
    "level": "상",
    "primaryMethod": "$d_1 \\ne d_2$ 조건으로 $S_n-T_n$이 $n$의 이차식임을 파악해 $n^2(n-5)$를 인수 분배한다.",
    "decisiveStep": "$S_n - T_n = c\\,n(n-5)$, $S_n + T_n = \\frac{1}{c}n$으로 분배하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "등차수열 합의 인수분해 추론"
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
        "인수분해",
        "계차수열"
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
    "content": "그림과 같이 반지름의 길이가 $3$인 $5$개의 원 $C_1, C_2, C_3, C_4, C_5$가 삼각형 $\\mathrm{ABC}$의 내부에 있고 다음 조건을 만족시킨다.\n<br>\n(가) 원 $C_1$은 두 선분 $\\mathrm{AB}$, $\\mathrm{CA}$와 접하고, 원 $C_2$는 두 선분 $\\mathrm{AB}$, $\\mathrm{BC}$와 접하고, 원 $C_5$는 두 선분 $\\mathrm{BC}$, $\\mathrm{CA}$와 접한다.<br>\n(나) 두 원 $C_3$, $C_4$는 선분 $\\mathrm{BC}$와 접한다.<br>\n(다) 두 원 $C_1$, $C_5$는 외접하고, 원 $C_4$는 두 원 $C_1$, $C_5$와 각각 외접하며, 원 $C_3$은 두 원 $C_2$, $C_4$와 각각 외접한다.<br><br>\n$\\overline{\\mathrm{AB}} = m$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는? (단, $m$은 양의 상수이다.)\n<svg viewBox=\"0 0 300 200\" width=\"280\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"25,170 280,170 98,42\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><circle cx=\"70\" cy=\"152\" r=\"18\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><circle cx=\"106\" cy=\"152\" r=\"18\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><circle cx=\"142\" cy=\"152\" r=\"18\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><circle cx=\"178\" cy=\"152\" r=\"18\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><circle cx=\"88\" cy=\"121\" r=\"18\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"95\" y=\"34\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"283\" y=\"176\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"12\" y=\"176\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"82\" y=\"125\" font-size=\"10\" font-family=\"serif\">C₁</text><text x=\"172\" y=\"156\" font-size=\"10\" font-family=\"serif\">C₂</text><text x=\"136\" y=\"156\" font-size=\"10\" font-family=\"serif\">C₃</text><text x=\"100\" y=\"156\" font-size=\"10\" font-family=\"serif\">C₄</text><text x=\"64\" y=\"156\" font-size=\"10\" font-family=\"serif\">C₅</text></svg>",
    "choices": [
      "$\\dfrac{3\\sqrt{3}}{28}m^2$",
      "$\\dfrac{3\\sqrt{3}}{14}m^2$",
      "$\\dfrac{\\sqrt{3}}{7}m^2$",
      "$\\dfrac{3\\sqrt{3}}{7}m^2$",
      "$\\dfrac{6\\sqrt{3}}{7}m^2$"
    ],
    "answer": "①",
    "solution": "다섯 원의 중심을 각각 $O_1, O_2, O_3, O_4, O_5$라 하자. 원 $C_1, C_4, C_5$는 서로 외접하므로 $\\triangle O_1 O_4 O_5$는 한 변의 길이가 $6$인 정삼각형이다.\n원 $C_4, C_5$는 모두 변 $\\mathrm{BC}$에 접하므로 $\\overline{O_4 O_5} \\parallel \\overline{\\mathrm{BC}}$이고, 원 $C_1, C_5$는 모두 변 $\\mathrm{CA}$에 접하므로 $\\overline{O_1 O_5} \\parallel \\overline{\\mathrm{CA}}$이다. 따라서 $\\angle\\mathrm{C} = \\angle O_1 O_5 O_4 = 60^\\circ$이다.\n또한 변 $\\mathrm{BC}$를 $x$축, 점 $\\mathrm{C}$를 원점으로 놓고 중심의 좌표를 구하면 $O_5(3\\sqrt{3}, 3)$, $O_4(3\\sqrt{3}+6, 3)$, $O_2(3\\sqrt{3}+18, 3)$, $O_1(3\\sqrt{3}+3, 3+3\\sqrt{3})$이다.\n두 벡터 $\\overrightarrow{O_1 O_2} = (15, -3\\sqrt{3})$에 평행하고 거리가 $3$인 직선 $\\mathrm{AB}$의 절편을 비교하면 $\\overline{\\mathrm{BC}} = 3\\overline{\\mathrm{AC}}$가 성립한다.\n$\\overline{\\mathrm{AC}} = t$라 하면 $\\overline{\\mathrm{BC}} = 3t$이므로 삼각형 $\\mathrm{ABC}$에서 코사인법칙에 의하여\n$$m^2 = \\overline{\\mathrm{AB}}^2 = t^2 + (3t)^2 - 2\\cdot t\\cdot 3t\\cdot \\cos 60^\\circ = 7t^2 \\implies t^2 = \\dfrac{m^2}{7}$$\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2}\\cdot t\\cdot 3t\\cdot \\sin 60^\\circ = \\dfrac{3\\sqrt{3}}{4}t^2 = \\dfrac{3\\sqrt{3}}{28}m^2$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC 내부에 접하는 5개 원의 배치와 외접 관계를 직관적으로 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원 중심들의 정삼각형 배치로 $\\angle C=60^\\circ$와 $\\overline{BC}=3\\overline{AC}$를 얻고 코사인법칙으로 마무리한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{\\mathrm{AB}}^2 = 7t^2$에서 $t^2 = \\dfrac{m^2}{7}$을 구해 넓이 공식에 대입하는 단계",
    "level": "상",
    "primaryMethod": "원 중심이 이루는 정삼각형에서 $\\angle C=60^\\circ$와 변의 비 $\\overline{BC}=3\\overline{AC}$를 도출한 뒤 코사인법칙을 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}}^2 = 7t^2$에서 $t^2 = \\dfrac{m^2}{7}$을 구해 넓이 공식에 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "원과 접선·삼각형의 넓이"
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
        "접선"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 4.0,
    "questionType": "단답형",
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
      "단답형",
      "수열"
    ],
    "content": "<단답형 1> 수열 $\\{a_n\\}$의 일반항이 $a_n = 5 \\times 3^{n-1}$일 때, 첫째항과 공비의 합을 구하시오.",
    "choices": [],
    "answer": "$8$",
    "solution": "등비수열 $a_n = a_1 r^{n-1}$과 비교하면 첫째항은 $a_1 = 5$, 공비는 $r = 3$이다.\n따라서 첫째항과 공비의 합은 $5 + 3 = 8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등비수열 일반항 판독 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항에서 첫째항과 공비를 읽어 더하면 완료된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째항 $5$와 공비 $3$을 정확히 분리해 합하는 단계",
    "level": "하",
    "primaryMethod": "일반항 $a_n = 5 \\times 3^{n-1}$에서 첫째항 $5$와 공비 $3$을 찾아 더한다.",
    "decisiveStep": "첫째항 $5$와 공비 $3$을 정확히 분리해 합하는 단계",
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
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "단답형",
      "수열"
    ],
    "content": "<단답형 2> 다음 수열의 첫째항부터 제$14$항까지의 합을 구하시오.\n$$1,\\; \\dfrac{1}{1 + 2},\\; \\dfrac{1}{1 + 2 + 3},\\; \\cdots,\\; \\dfrac{1}{1 + 2 + 3 + \\cdots + n}$$",
    "choices": [],
    "answer": "$\\dfrac{28}{15}$",
    "solution": "제$k$항을 $a_k$라 하면 $1 + 2 + \\cdots + k = \\dfrac{k(k + 1)}{2}$이므로\n$$a_k = \\dfrac{2}{k(k + 1)} = 2\\left(\\dfrac{1}{k} - \\dfrac{1}{k + 1}\\right)$$\n따라서 첫째항부터 제$14$항까지의 합은\n$$\\sum_{k=1}^{14} a_k = 2\\sum_{k=1}^{14}\\left(\\dfrac{1}{k} - \\dfrac{1}{k + 1}\\right) = 2\\left(1 - \\dfrac{1}{15}\\right) = \\dfrac{28}{15}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 분수 수열의 일반항과 부분분수 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 합 공식과 부분분수 소거만으로 해결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_k = 2\\left(\\frac{1}{k}-\\frac{1}{k+1}\\right)$로 분해해 망원합을 구하는 단계",
    "level": "중",
    "primaryMethod": "분모 $1+2+\\cdots+k=\\frac{k(k+1)}{2}$로 일반항을 정리한 뒤 부분분수 합을 구한다.",
    "decisiveStep": "$a_k = 2\\left(\\frac{1}{k}-\\frac{1}{k+1}\\right)$로 분해해 망원합을 구하는 단계",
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
        "수열"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
    "points": 6.0,
    "questionType": "단답형",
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
      "단답형",
      "삼각함수"
    ],
    "content": "<단답형 3> 그림과 같이 반지름의 길이가 $R$($6 < R < 6\\sqrt{5}$)인 원에 내접하는 사각형 $\\mathrm{ABCD}$가 다음 조건을 만족시킨다.\n<br>\n(가) $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}}$이고 $\\overline{\\mathrm{AC}} = 13$이다.<br>\n(나) 사각형 $\\mathrm{ABCD}$의 넓이는 $78$이다.<br><br>\n선분 $\\mathrm{BD}$의 길이와 반지름 $R$의 길이의 비를 가장 간단한 자연수의 비로 나타내면 $p : q$이다. $p + q$의 값을 구하시오.\n<svg viewBox=\"0 0 240 220\" width=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"120\" cy=\"110\" r=\"85\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><polygon points=\"120,25 46,152 120,195 194,152\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"25\" x2=\"120\" y2=\"195\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"46\" y1=\"152\" x2=\"194\" y2=\"152\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"115\" y=\"18\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"32\" y=\"158\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"115\" y=\"212\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"198\" y=\"158\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">D</text></svg>",
    "choices": [],
    "answer": "$37$",
    "solution": "$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}}$이므로 호 $\\mathrm{AB}$와 호 $\\mathrm{AD}$의 길이가 같고, 따라서 원주각에 의해 $\\angle\\mathrm{BCA} = \\angle\\mathrm{DCA}$이다.\n또한 원에 내접하는 사각형 $\\mathrm{ABCD}$에서 대각의 합이 $180^\\circ$이고 $\\triangle\\mathrm{ABD}$가 이등변삼각형이므로 대각선 $\\mathrm{AC}$와 $\\mathrm{BD}$는 서로 수직으로 만나며, 교점을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{BM}} = \\overline{\\mathrm{MD}}$이다.\n사각형 $\\mathrm{ABCD}$의 넓이 조건에 의해\n$$\\dfrac{1}{2} \\cdot \\overline{\\mathrm{AC}} \\cdot \\overline{\\mathrm{BD}} = \\dfrac{1}{2} \\times 13 \\times \\overline{\\mathrm{BD}} = 78 \\implies \\overline{\\mathrm{BD}} = 12$$\n따라서 $\\overline{\\mathrm{BM}} = 6$이다. 원주각의 성질에 의해 $\\angle\\mathrm{ABD} = \\angle\\mathrm{ACD}$이고 $\\angle\\mathrm{AMB} = \\angle\\mathrm{CMD} = 90^\\circ$이므로 $\\triangle\\mathrm{ABM} \\sim \\triangle\\mathrm{DCM}$($\\overline{\\mathrm{DM}} = \\overline{\\mathrm{BM}}$)에서\n$$\\overline{\\mathrm{AM}} \\cdot \\overline{\\mathrm{CM}} = \\overline{\\mathrm{BM}}^2 = 36$$\n$\\overline{\\mathrm{AM}} + \\overline{\\mathrm{CM}} = 13$이므로 $\\overline{\\mathrm{AM}} = 9$, $\\overline{\\mathrm{CM}} = 4$ (또는 $4, 9$)이다.\n직각삼각형 $\\mathrm{ABM}$에서 $\\overline{\\mathrm{AB}} = \\sqrt{9^2 + 6^2} = 3\\sqrt{13}$이고, $\\sin(\\angle\\mathrm{BAM}) = \\dfrac{6}{3\\sqrt{13}} = \\dfrac{2}{\\sqrt{13}}$, $\\overline{\\mathrm{BC}} = \\sqrt{4^2 + 6^2} = 2\\sqrt{13}$이다.\n삼각형 $\\mathrm{ABC}$에 사인법칙을 적용하면\n$$2R = \\dfrac{\\overline{\\mathrm{BC}}}{\\sin(\\angle\\mathrm{BAC})} = \\dfrac{2\\sqrt{13}}{2/\\sqrt{13}} = 13 \\implies R = \\dfrac{13}{2}$$\n따라서 $\\overline{\\mathrm{BD}} : R = 12 : \\dfrac{13}{2} = 24 : 13$이므로 $p + q = 24 + 13 = 37$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "원에 내접하는 사각형 ABCD와 대각선 AC, BD의 직교 구조를 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대각선 직교와 닮음비 $\\overline{\\mathrm{AM}}\\cdot\\overline{\\mathrm{CM}}=\\overline{\\mathrm{BM}}^2$을 거쳐 사인법칙으로 $R$을 구한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{\\mathrm{AC}} \\perp \\overline{\\mathrm{BD}}$를 파악해 $\\overline{\\mathrm{BD}} = 12$와 $R = \\dfrac{13}{2}$을 연결하는 단계",
    "level": "상",
    "primaryMethod": "대각선 직교로 $\\overline{\\mathrm{BD}}=12$를 구하고, 닮음과 사인법칙으로 외접원 반지름 $R=\\frac{13}{2}$을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AC}} \\perp \\overline{\\mathrm{BD}}$를 파악해 $\\overline{\\mathrm{BD}} = 12$와 $R = \\dfrac{13}{2}$을 연결하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "내접사각형과 사인법칙"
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
        "사각형",
        "넓이"
      ],
      "goal": [
        "비율",
        "합"
      ],
      "method": [
        "사인법칙",
        "닮음"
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
    "points": 10.0,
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
    "content": "<서술형 1> 그림과 같은 원 모양의 호수의 넓이를 구하기 위하여 호수의 가장자리 세 지점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$에서 거리와 각을 측정하였더니 $\\overline{\\mathrm{AB}} = 12\\,\\mathrm{m}$, $\\overline{\\mathrm{AC}} = 6\\,\\mathrm{m}$, $\\angle\\mathrm{BAC} = 60^\\circ$이었다. 다음 물음에 답하시오.\n<svg viewBox=\"0 0 240 210\" width=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"120\" cy=\"105\" r=\"80\" fill=\"rgba(14,165,233,0.08)\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><polygon points=\"62,50 45,134 198,120\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><text x=\"54\" y=\"42\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"30\" y=\"142\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"202\" y=\"126\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"34\" y=\"92\" font-size=\"11\" font-family=\"sans-serif\">12 m</text><text x=\"132\" y=\"76\" font-size=\"11\" font-family=\"sans-serif\">6 m</text><text x=\"64\" y=\"74\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#dc2626\">60°</text></svg><br>\n(1) $\\overline{\\mathrm{BC}}$의 길이를 구하시오. [4.0점]<br>\n(2) $\\triangle\\mathrm{ABC}$의 외접원의 반지름의 길이를 구하시오. [4.0점]<br>\n(3) 호수의 넓이를 구하시오. [2.0점]",
    "choices": [],
    "answer": "(1) $6\\sqrt{3}\\,\\mathrm{m}$, (2) $6\\,\\mathrm{m}$, (3) $36\\pi\\,\\mathrm{m}^2$",
    "solution": "(1) 삼각형 $\\mathrm{ABC}$에서 코사인법칙에 의하여\n$$\\overline{\\mathrm{BC}}^2 = 12^2 + 6^2 - 2 \\times 12 \\times 6 \\times \\cos 60^\\circ = 144 + 36 - 72 = 108$$\n따라서 $\\overline{\\mathrm{BC}} = \\sqrt{108} = 6\\sqrt{3}\\,\\mathrm{m}$이다.\n(2) 외접원의 반지름의 길이를 $R$이라 하면 사인법칙에 의하여\n$$2R = \\dfrac{\\overline{\\mathrm{BC}}}{\\sin 60^\\circ} = \\dfrac{6\\sqrt{3}}{\\frac{\\sqrt{3}}{2}} = 12 \\implies R = 6\\,\\mathrm{m}$$\n(3) 호수의 넓이는 $\\pi R^2 = \\pi \\times 6^2 = 36\\pi\\,\\mathrm{m}^2$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "원 모양 호수 위의 세 지점 A, B, C와 측정 거리·각을 시각적으로 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙으로 $\\overline{\\mathrm{BC}}$를 구하고 사인법칙으로 외접원 반지름과 넓이를 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2R = \\dfrac{6\\sqrt{3}}{\\sin 60^\\circ} = 12$에서 $R = 6$을 구하는 단계",
    "level": "중",
    "primaryMethod": "코사인법칙으로 $\\overline{\\mathrm{BC}}$를 구한 뒤 사인법칙으로 외접원의 반지름과 넓이를 구한다.",
    "decisiveStep": "$2R = \\dfrac{6\\sqrt{3}}{\\sin 60^\\circ} = 12$에서 $R = 6$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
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
        "삼각형",
        "원"
      ],
      "goal": [
        "길이",
        "넓이"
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
    "content": "<서술형 2> 모든 항이 정수인 수열 $\\{a_n\\}$이 다음 조건을 만족시킨다.\n<br>\n(가) 모든 자연수 $n$에 대하여\n$$a_{n+1} = \\begin{cases} a_n - 5 & \\left(\\dfrac{a_n}{4}\\text{이 정수인 경우}\\right) \\\\[8pt] a_n + 1 & \\left(\\dfrac{a_n}{4}\\text{이 정수가 아닌 경우}\\right) \\end{cases}$$\n(나) 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합의 최댓값은 $76$이다.<br><br>\n$a_5 \\times a_6$의 값을 구하시오.",
    "choices": [],
    "answer": "$56$",
    "solution": "규칙 (가)에 의해 $a_n$이 $4$의 배수가 아니면 $+1$씩 증가하다가 $4$의 배수에 도달하면 $-5$가 되어 $4$로 나눈 나머지가 $3$인 수로 바뀌고, 이후 $+1$씩 $1$번 증가해 다시 $4$의 배수가 되므로 결국 $2$항마다 전체 값이 $4$씩 감소한다.\n수열의 합 $S_n$이 최댓값을 가지는 순간은 마지막 양수 항까지 더했을 때이다.\n$a_1 = 4k + r$($r \\in \\{0, 1, 2, 3\\}$)이라 놓고 합의 최댓값이 $76$이 되는 $a_1$을 찾자.\n만약 $a_1 = 15$이면 수열은 다음과 같이 진행된다.\n$$a_1 = 15,\\; a_2 = 16,\\; a_3 = 11,\\; a_4 = 12,\\; a_5 = 7,\\; a_6 = 8,\\; a_7 = 3,\\; a_8 = 4,\\; a_9 = -1,\\; a_{10} = 0,\\; a_{11} = -5, \\dots$$\n$n = 8$까지가 양수 항이고, $n \\ge 9$부터는 모든 항이 $0$ 이하이므로 $S_n$의 최댓값은\n$$S_8 = 15 + 16 + 11 + 12 + 7 + 8 + 3 + 4 = 76$$\n으로 조건 (나)와 일치한다. (다른 나머지 $r$이나 다른 $k$에서는 합의 최댓값이 $76$이 될 수 없다.)\n따라서 $a_5 = 7$, $a_6 = 8$이므로 $a_5 \\times a_6 = 7 \\times 8 = 56$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 귀납적 정의 수열의 합의 최댓값 역추적 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$4$의 배수 주기에 따라 항이 $2$칸마다 $4$씩 감소함을 이용해 최댓값 $76$인 첫째항을 확정한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "마지막 양수 항 $a_8 = 4$까지의 합이 $76$임을 통해 $a_1 = 15$를 확정하는 단계",
    "level": "상",
    "primaryMethod": "$4$로 나눈 나머지에 따라 수열이 감소하는 주기를 파악하고 양수 항의 합이 $76$인 $a_1=15$를 찾는다.",
    "decisiveStep": "마지막 양수 항 $a_8 = 4$까지의 합이 $76$임을 통해 $a_1 = 15$를 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "수열의 합의 최댓값"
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
        "귀납적정의",
        "최댓값"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "경우분류",
        "수열의합"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": ""
  }
];
