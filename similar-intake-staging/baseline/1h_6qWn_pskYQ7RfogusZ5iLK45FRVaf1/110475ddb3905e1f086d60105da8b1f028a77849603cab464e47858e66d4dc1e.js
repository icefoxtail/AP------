window.examTitle = "22_제일고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "22_제일고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "22_제일고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/22_제일고_1학기_기말_고2_수학I.js",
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
    "content": "첫째항이 $20$인 등차수열 $\\{a_n\\}$에 대하여 $a_1 + a_6 = a_{11}$일 때, 공차 $d$의 값은?",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "등차수열 $\\{a_n\\}$에서 $a_1 = 20$이므로 $a_6 = 20 + 5d$, $a_{11} = 20 + 10d$이다.\n주어진 등식 $a_1 + a_6 = a_{11}$에 대입하면\n$$20 + (20 + 5d) = 20 + 10d \\implies 5d = 20 \\implies d = 4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열 공차 구하기 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차방정식 $40 + 5d = 20 + 10d$ 풀이로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$20 + (20 + 5d) = 20 + 10d$에서 $d = 4$를 구하는 단계",
    "level": "하",
    "primaryMethod": "등차수열 일반항으로 $a_6, a_{11}$을 공차 $d$에 대해 나타낸 뒤 방정식을 푼다.",
    "decisiveStep": "$20 + (20 + 5d) = 20 + 10d$에서 $d = 4$를 구하는 단계",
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
        "공차"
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
    "content": "세 수 $\\dfrac{1}{\\alpha},\\; 15,\\; \\dfrac{1}{\\beta}$는 이 순서대로 등차수열을 이루고, 세 수 $\\alpha,\\; \\dfrac{1}{5},\\; \\beta$는 이 순서대로 등비수열을 이룰 때, $\\alpha + \\beta$의 값은?",
    "choices": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$",
      "$1$",
      "$\\dfrac{6}{5}$"
    ],
    "answer": "⑤",
    "solution": "세 수 $\\alpha, \\dfrac{1}{5}, \\beta$가 등비수열을 이루므로 등비중항에 의해\n$$\\alpha\\beta = \\left(\\dfrac{1}{5}\\right)^2 = \\dfrac{1}{25}$$\n또한 세 수 $\\dfrac{1}{\\alpha}, 15, \\dfrac{1}{\\beta}$가 등차수열을 이루므로 등차중항에 의해\n$$\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha + \\beta}{\\alpha\\beta} = 2 \\times 15 = 30$$\n따라서 $\\alpha + \\beta = 30 \\cdot \\alpha\\beta = 30 \\times \\dfrac{1}{25} = \\dfrac{6}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차중항과 등비중항 연립 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 중항 조건을 곱과 합으로 연결해 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\dfrac{\\alpha+\\beta}{\\alpha\\beta} = 30$에 $\\alpha\\beta = \\dfrac{1}{25}$을 대입하는 단계",
    "level": "중하",
    "primaryMethod": "등비중항으로 $\\alpha\\beta=\\frac{1}{25}$을 구하고 등차중항 식을 통분해 대입한다.",
    "decisiveStep": "$\\dfrac{\\alpha+\\beta}{\\alpha\\beta} = 30$에 $\\alpha\\beta = \\dfrac{1}{25}$을 대입하는 단계",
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
        "합"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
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
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_n = 2n^2 - n + 5$일 때, $a_1 + a_9$의 값은?",
    "choices": [
      "$39$",
      "$40$",
      "$41$",
      "$42$",
      "$43$"
    ],
    "answer": "①",
    "solution": "$a_1 = S_1 = 2(1)^2 - 1 + 5 = 6$이다.\n$a_9 = S_9 - S_8 = (2 \\cdot 9^2 - 9 + 5) - (2 \\cdot 8^2 - 8 + 5) = 158 - 125 = 33$이다.\n따라서 $a_1 + a_9 = 6 + 33 = 39$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 $S_n$과 $a_n$의 관계 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_1=S_1$과 $a_9=S_9-S_8$을 계산해 합산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $5$가 있어 $a_1=S_1=6$으로 따로 구하는 단계",
    "level": "하",
    "primaryMethod": "$a_1=S_1$을 구하고 $a_9=S_9-S_8$로 제$9$항을 구해 더한다.",
    "decisiveStep": "상수항 $5$가 있어 $a_1=S_1=6$으로 따로 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "Sn이 주어질 때의 항"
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
    "content": "삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 45^\\circ$, $\\angle\\mathrm{C} = 75^\\circ$이고 $\\overline{\\mathrm{BC}} = 6\\sqrt{2}$일 때, 선분 $\\mathrm{AC}$의 길이와 외접원의 반지름의 길이 $R$의 곱은?",
    "choices": [
      "$18\\sqrt{2}$",
      "$18\\sqrt{3}$",
      "$36\\sqrt{2}$",
      "$36\\sqrt{3}$",
      "$36\\sqrt{6}$"
    ],
    "answer": "④",
    "solution": "삼각형의 세 내각의 합이 $180^\\circ$이므로 $\\angle\\mathrm{B} = 180^\\circ - (45^\\circ + 75^\\circ) = 60^\\circ$이다.\n사인법칙에 의하여\n$$2R = \\dfrac{\\overline{\\mathrm{BC}}}{\\sin 45^\\circ} = \\dfrac{6\\sqrt{2}}{\\frac{\\sqrt{2}}{2}} = 12 \\implies R = 6$$\n$$\\overline{\\mathrm{AC}} = 2R\\sin 60^\\circ = 12 \\times \\dfrac{\\sqrt{3}}{2} = 6\\sqrt{3}$$\n따라서 $\\overline{\\mathrm{AC}} \\cdot R = 6\\sqrt{3} \\times 6 = 36\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원문 발문에 그림이 없는 사인법칙 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\angle\\mathrm{B}=60^\\circ$를 구한 뒤 사인법칙을 두 번 적용하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\angle\\mathrm{B} = 60^\\circ$를 구해 $\\overline{\\mathrm{AC}} = 2R\\sin 60^\\circ$를 계산하는 단계",
    "level": "중하",
    "primaryMethod": "$\\angle B=60^\\circ$를 구하고 사인법칙으로 $R$과 $\\overline{\\mathrm{AC}}$를 차례로 구한다.",
    "decisiveStep": "$\\angle\\mathrm{B} = 60^\\circ$를 구해 $\\overline{\\mathrm{AC}} = 2R\\sin 60^\\circ$를 계산하는 단계",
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
        "곱"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $\\sin B = \\sin A\\cos C$가 성립할 때, 이 삼각형은 어떤 삼각형인가?",
    "choices": [
      "$\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형",
      "$\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형",
      "$\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형",
      "$a = b$인 이등변삼각형",
      "$b = c$인 이등변삼각형"
    ],
    "answer": "③",
    "solution": "삼각형 $\\mathrm{ABC}$의 외접원의 반지름의 길이를 $R$이라 하면 사인법칙과 코사인법칙에 의하여\n$$\\dfrac{b}{2R} = \\dfrac{a}{2R} \\cdot \\dfrac{a^2 + b^2 - c^2}{2ab} = \\dfrac{a^2 + b^2 - c^2}{4Rb}$$\n양변에 $4Rb$를 곱하면 $2b^2 = a^2 + b^2 - c^2$, 즉 $b^2 + c^2 = a^2$이다.\n따라서 $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 삼각함수 등식 삼각형 판별 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙과 코사인법칙으로 피타고라스 관계식을 유도하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2b^2 = a^2 + b^2 - c^2$에서 $b^2 + c^2 = a^2$을 도출하는 단계",
    "level": "중하",
    "primaryMethod": "사인법칙과 코사인법칙을 대입해 변의 길이 관계식 $b^2+c^2=a^2$을 얻는다.",
    "decisiveStep": "$2b^2 = a^2 + b^2 - c^2$에서 $b^2 + c^2 = a^2$을 도출하는 단계",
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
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
    "content": "등차수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_{12} = 36$, $S_{36} = 12$일 때, $15a_2$의 값은?",
    "choices": [
      "$60$",
      "$64$",
      "$68$",
      "$72$",
      "$76$"
    ],
    "answer": "①",
    "solution": "첫째항을 $a$, 공차를 $d$라 하면 등차수열의 합 공식에 의하여\n$$S_{12} = \\dfrac{12(2a + 11d)}{2} = 36 \\implies 2a + 11d = 6$$\n$$S_{36} = \\dfrac{36(2a + 35d)}{2} = 12 \\implies 2a + 35d = \\dfrac{2}{3}$$\n두 식을 연립하여 빼면 $24d = -\\dfrac{16}{3} \\implies d = -\\dfrac{2}{9}$이고, 이를 첫 번째 식에 대입하면 $2a = 6 + \\dfrac{22}{9} = \\dfrac{76}{9} \\implies a = \\dfrac{38}{9}$이다.\n따라서 $a_2 = a + d = \\dfrac{38}{9} - \\dfrac{2}{9} = 4$이므로 $15a_2 = 15 \\times 4 = 60$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열 합 연립방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 합 식을 $a, d$에 대한 연립일차방정식으로 풀면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a = \\frac{38}{9}, d = -\\frac{2}{9}$에서 $a_2 = a + d = 4$가 정수로 떨어지는 단계",
    "level": "중",
    "primaryMethod": "$S_{12}, S_{36}$을 $a, d$의 일차식으로 세워 연립한 뒤 $a_2$를 구한다.",
    "decisiveStep": "$a = \\frac{38}{9}, d = -\\frac{2}{9}$에서 $a_2 = a + d = 4$가 정수로 떨어지는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "등차수열 합의 연립"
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
        "연립방정식",
        "등차수열"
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
    "content": "첫째항이 $5$인 등비수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $\\dfrac{S_{10} - S_6}{S_7 - S_3} = 3$일 때, $a_{10}$의 값은?",
    "choices": [
      "$45$",
      "$75$",
      "$90$",
      "$105$",
      "$135$"
    ],
    "answer": "⑤",
    "solution": "등비수열 $\\{a_n\\}$의 공비를 $r$이라 하면\n$$S_{10} - S_6 = a_7 + a_8 + a_9 + a_{10} = r^3(a_4 + a_5 + a_6 + a_7) = r^3(S_7 - S_3)$$\n이므로 $\\dfrac{S_{10} - S_6}{S_7 - S_3} = r^3 = 3$이다.\n따라서 제$10$항은\n$$a_{10} = a_1 r^9 = 5 \\cdot (r^3)^3 = 5 \\times 3^3 = 135$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등비수열 부분합의 비 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부분합의 비가 $r^3$임을 파악해 $a_{10} = a_1(r^3)^3$에 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$r$을 직접 구하지 않고 $r^9 = (r^3)^3 = 27$을 바로 대입하는 단계",
    "level": "중",
    "primaryMethod": "$S_{10}-S_6 = r^3(S_7-S_3)$으로부터 $r^3 = 3$을 구해 $a_{10}$을 계산한다.",
    "decisiveStep": "$r$을 직접 구하지 않고 $r^9 = (r^3)^3 = 27$을 바로 대입하는 단계",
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
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "모든 항이 양수이고 $a_1 = \\dfrac{1}{4}$, $a_2 + a_3 = 3$인 등비수열 $\\{a_n\\}$에 대하여 $a_n > 200$을 만족시키는 자연수 $n$의 최솟값은?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "②",
    "solution": "공비를 $r$($r > 0$)이라 하면 $a_2 + a_3 = \\dfrac{1}{4}r + \\dfrac{1}{4}r^2 = 3$이므로\n$$r^2 + r - 12 = 0 \\implies (r + 4)(r - 3) = 0$$\n$r > 0$이므로 $r = 3$이다. 따라서 일반항은 $a_n = \\dfrac{1}{4} \\cdot 3^{n-1}$이고,\n$a_n > 200$에서 $3^{n-1} > 800$이다.\n$3^6 = 729 < 800$, $3^7 = 2187 > 800$이므로 $n - 1 \\ge 7$, 즉 $n \\ge 8$이다. 최솟값은 $8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등비수열 부등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공비 $r=3$을 구한 뒤 거듭제곱 대소 비교로 최소 자연수 $n$을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3^6 = 729$와 $3^7 = 2187$을 비교해 $n - 1 \\ge 7$을 확정하는 단계",
    "level": "중",
    "primaryMethod": "이차방정식으로 공비 $r=3$을 구하고 $3^{n-1} > 800$을 만족하는 최소 자연수 $n$을 찾는다.",
    "decisiveStep": "$3^6 = 729$와 $3^7 = 2187$을 비교해 $n - 1 \\ge 7$을 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비수열과 부등식"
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
        "부등식"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "등비수열"
      ],
      "condition": [
        "양수",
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
    "content": "수열 $a_1, a_2, a_3, \\dots, a_{10}$이 다음 조건을 만족시킬 때, $\\displaystyle\\sum_{k=1}^{10} a_k$의 값은?\n<br>\n(가) $\\dfrac{a_2}{a_1} = \\dfrac{a_4}{a_3} = \\dfrac{a_6}{a_5} = \\dfrac{a_8}{a_7} = \\dfrac{a_{10}}{a_9} = 2$<br>\n(나) $a_{2n-1} = 4n - 3$($n = 1, 2, 3, 4, 5$)",
    "choices": [
      "$120$",
      "$125$",
      "$130$",
      "$135$",
      "$140$"
    ],
    "answer": "④",
    "solution": "조건 (가)에 의해 $a_{2n} = 2a_{2n-1}$($n = 1, 2, 3, 4, 5$)이므로\n$$a_{2n-1} + a_{2n} = 3a_{2n-1} = 3(4n - 3)$$\n따라서 $10$개 항의 합은\n$$\\sum_{k=1}^{10} a_k = \\sum_{n=1}^{5}(a_{2n-1} + a_{2n}) = 3\\sum_{n=1}^{5}(4n - 3) = 3(1 + 5 + 9 + 13 + 17) = 3 \\times 45 = 135$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 홀짝항 비례 관계 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이웃한 두 항 $(a_{2n-1}+a_{2n})$을 묶어 합산하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 항씩 짝지어 $3\\sum_{n=1}^5 (4n-3)$으로 단순화하는 단계",
    "level": "중",
    "primaryMethod": "$a_{2n-1} + a_{2n} = 3a_{2n-1}$로 묶어 $n=1\\sim 5$의 합을 계산한다.",
    "decisiveStep": "두 항씩 짝지어 $3\\sum_{n=1}^5 (4n-3)$으로 단순화하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "규칙성 있는 수열의 합"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
    "points": 5.1,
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
    "content": "수열 $\\{a_n\\}$에 대하여 수열 $\\{16^{a_n}\\}$이 공비가 $2$인 등비수열일 때, $a_{29} - a_5$의 값은?",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$16$"
    ],
    "answer": "①",
    "solution": "수열 $\\{16^{a_n}\\}$이 공비가 $2$인 등비수열이므로 모든 자연수 $n$에 대하여\n$$\\dfrac{16^{a_{n+1}}}{16^{a_n}} = 16^{a_{n+1} - a_n} = 2$$\n$2^{4(a_{n+1} - a_n)} = 2^1$이므로 $a_{n+1} - a_n = \\dfrac{1}{4}$이다.\n즉 수열 $\\{a_n\\}$은 공차가 $\\dfrac{1}{4}$인 등차수열이므로\n$$a_{29} - a_5 = (29 - 5) \\times \\dfrac{1}{4} = 24 \\times \\dfrac{1}{4} = 6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 지수 수열과 등차수열 변환 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이웃 항의 비 $16^{a_{n+1}-a_n}=2$에서 공차를 구하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수 비교 $4(a_{n+1}-a_n)=1$에서 공차 $\\frac{1}{4}$을 얻는 단계",
    "level": "중",
    "primaryMethod": "$16^{a_{n+1}-a_n} = 2$로부터 $a_{n+1}-a_n = \\frac{1}{4}$인 등차수열임을 도출한다.",
    "decisiveStep": "지수 비교 $4(a_{n+1}-a_n)=1$에서 공차 $\\frac{1}{4}$을 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "지수와 등차수열"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-01-EXPONENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "등비수열",
        "지수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등차수열",
        "지수"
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
    "points": 5.2,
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
    "content": "우주는 마라톤 대회를 준비하기 위해 매주 일요일마다 달리기를 하기로 하였다. 첫 번째 일요일에 $5\\,\\mathrm{km}$를 달리고, 매주 일주일 전보다 달릴 거리를 $10\\%$씩 늘려 나갈 계획이다. 달릴 거리의 총합이 처음으로 $550\\,\\mathrm{km}$ 이상이 되는 날은 몇 번째 일요일인가? (단, $\\log 2 = 0.3010$, $\\log 3 = 0.4771$, $\\log 1.1 = 0.0414$로 계산한다.)",
    "choices": [
      "$25$번째",
      "$26$번째",
      "$27$번째",
      "$28$번째",
      "$29$번째"
    ],
    "answer": "③",
    "solution": "$n$번째 일요일까지 달린 거리의 총합은 첫째항이 $5$, 공비가 $1.1$인 등비수열의 $n$항까지의 합이므로\n$$\\dfrac{5(1.1^n - 1)}{1.1 - 1} = 50(1.1^n - 1) \\ge 550$$\n$$1.1^n - 1 \\ge 11 \\implies 1.1^n \\ge 12$$\n양변에 상용로그를 취하면 $n\\log 1.1 \\ge \\log 12 = 2\\log 2 + \\log 3$이므로\n$$0.0414\\,n \\ge 2(0.3010) + 0.4771 = 1.0791 \\implies n \\ge \\dfrac{1.0791}{0.0414} \\approx 26.065$$\n따라서 처음으로 $550\\,\\mathrm{km}$ 이상이 되는 날은 $27$번째 일요일이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등비수열 실생활 활용 및 상용로그 부등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 합 부등식을 세운 뒤 상용로그를 취해 일차부등식을 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\log 12 = 2\\log 2 + \\log 3 = 1.0791$을 계산해 $n \\ge 26.065$를 얻는 단계",
    "level": "중",
    "primaryMethod": "등비수열 합 부등식 $50(1.1^n-1) \\ge 550$을 정리해 상용로그로 $n$을 구한다.",
    "decisiveStep": "$\\log 12 = 2\\log 2 + \\log 3 = 1.0791$을 계산해 $n \\ge 26.065$를 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비수열과 상용로그 활용"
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
        "등비수열",
        "상용로그",
        "부등식"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "등비수열",
        "로그"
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
    "content": "$\\displaystyle\\sum_{k=1}^{12}(k^2 + 3) - \\sum_{l=4}^{12}(l^2 + 2)$의 값은?",
    "choices": [
      "$24$",
      "$26$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "⑤",
    "solution": "합의 범위를 $1 \\sim 3$과 $4 \\sim 12$로 분리하면\n$$\\sum_{k=1}^{12}(k^2 + 3) - \\sum_{l=4}^{12}(l^2 + 2) = \\sum_{k=1}^{3}(k^2 + 3) + \\sum_{k=4}^{12}\\{(k^2 + 3) - (k^2 + 2)\\}$$\n$$= (4 + 7 + 12) + \\sum_{k=4}^{12} 1 = 23 + 9 = 32$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 시그마 구간 분리 및 소거 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통 구간 $4 \\sim 12$를 묶어 $k^2$을 소거하면 즉시 계산된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$k=4$부터 $12$까지의 항 개수가 $9$개임을 정확히 세는 단계",
    "level": "하",
    "primaryMethod": "$k=4\\sim 12$ 구간을 하나로 합쳐 $k^2$을 소거한다.",
    "decisiveStep": "$k=4$부터 $12$까지의 항 개수가 $9$개임을 정확히 세는 단계",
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
        "시그마"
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
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_n = n^2 + 3n$일 때, $\\displaystyle\\sum_{k=1}^{12}\\dfrac{1}{a_k a_{k+1}}$의 값은?",
    "choices": [
      "$\\dfrac{1}{14}$",
      "$\\dfrac{3}{28}$",
      "$\\dfrac{1}{7}$",
      "$\\dfrac{5}{28}$",
      "$\\dfrac{3}{14}$"
    ],
    "answer": "②",
    "solution": "$a_n = S_n - S_{n-1} = (n^2 + 3n) - \\{(n - 1)^2 + 3(n - 1)\\} = 2n + 2$($n \\ge 2$)이고 $a_1 = S_1 = 4$이므로 모든 자연수 $n$에 대해 $a_n = 2n + 2$이다.\n따라서 부분분수로 분해하면\n$$\\sum_{k=1}^{12}\\dfrac{1}{(2k + 2)(2k + 4)} = \\dfrac{1}{4}\\sum_{k=1}^{12}\\dfrac{1}{(k + 1)(k + 2)} = \\dfrac{1}{4}\\sum_{k=1}^{12}\\left(\\dfrac{1}{k + 1} - \\dfrac{1}{k + 2}\\right)$$\n$$= \\dfrac{1}{4}\\left(\\dfrac{1}{2} - \\dfrac{1}{14}\\right) = \\dfrac{1}{4} \\times \\dfrac{6}{14} = \\dfrac{3}{28}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 $S_n$과 부분분수 망원합 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 $a_n=2n+2$를 구한 뒤 부분분수 소거로 해결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 상수 $4$를 앞으로 꺼내 $\\frac{1}{4}(\\frac{1}{2}-\\frac{1}{14})$로 소거하는 단계",
    "level": "중",
    "primaryMethod": "$a_n = 2n + 2$를 구하고 $\\frac{1}{(2k+2)(2k+4)}$을 부분분수 분해한다.",
    "decisiveStep": "분모의 상수 $4$를 앞으로 꺼내 $\\frac{1}{4}(\\frac{1}{2}-\\frac{1}{14})$로 소거하는 단계",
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
        "수열의합",
        "시그마"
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
    "content": "공차가 $4$인 등차수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여\n$$a_{n+1}^2 = a_n^2 + 8(4n - 1)$$\n을 만족시킬 때, 등차수열 $\\{a_n\\}$의 첫째항부터 제$10$항까지의 합은?",
    "choices": [
      "$160$",
      "$170$",
      "$180$",
      "$190$",
      "$200$"
    ],
    "answer": "④",
    "solution": "등차수열 $\\{a_n\\}$의 공차가 $4$이므로 $a_{n+1} - a_n = 4$이고 $a_{n+1} + a_n = 2a_n + 4$이다.\n주어진 식을 변형하면\n$$a_{n+1}^2 - a_n^2 = (a_{n+1} - a_n)(a_{n+1} + a_n) = 4(2a_n + 4) = 8(4n - 1)$$\n따라서 $2a_n + 4 = 8n - 2$, 즉 $a_n = 4n - 3$이다.\n그러므로 첫째항부터 제$10$항까지의 합은\n$$\\sum_{n=1}^{10}(4n - 3) = \\dfrac{10(1 + 37)}{2} = 190$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차수열 제곱 차 항등식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_{n+1}^2 - a_n^2$을 합차 공식으로 인수분해해 $a_n$을 구하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4(2a_n + 4) = 8(4n - 1)$에서 $a_n = 4n - 3$을 바로 얻는 단계",
    "level": "중",
    "primaryMethod": "$a_{n+1}^2 - a_n^2 = (a_{n+1}-a_n)(a_{n+1}+a_n)$에 공차 $4$를 대입해 일반항을 구한다.",
    "decisiveStep": "$4(2a_n + 4) = 8(4n - 1)$에서 $a_n = 4n - 3$을 바로 얻는 단계",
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
        "인수분해",
        "등차수열"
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
    "content": "그림과 같이 좌표평면에서 두 직선 $y = 3x$와 $y = \\dfrac{1}{3}x$가 이루는 예각의 크기를 $\\theta$라 할 때, $\\cos\\theta$의 값은?\n<svg viewBox=\"0 0 220 200\" width=\"200\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"20\" y1=\"165\" x2=\"205\" y2=\"165\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"45\" y1=\"15\" x2=\"45\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"30\" y1=\"210\" x2=\"95\" y2=\"15\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"175\" x2=\"195\" y2=\"115\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><path d=\"M 65,105 A 45,45 0 0,1 88,151\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"32\" y=\"178\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"98\" y=\"30\" font-size=\"12\" font-family=\"serif\" fill=\"#1e293b\">y = 3x</text><text x=\"155\" y=\"110\" font-size=\"12\" font-family=\"serif\" fill=\"#2563eb\">y = (1/3)x</text><text x=\"84\" y=\"128\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">θ</text></svg>",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{3}{\\sqrt{10}}$"
    ],
    "answer": "③",
    "solution": "두 직선 $y = 3x$와 $y = \\dfrac{1}{3}x$ 위의 제$1$사분면의 점 $\\mathrm{A}(1, 3)$, $\\mathrm{B}(3, 1)$을 잡자.\n원점 $\\mathrm{O}(0, 0)$에 대하여\n$$\\overline{\\mathrm{OA}} = \\sqrt{1^2 + 3^2} = \\sqrt{10}, \\qquad \\overline{\\mathrm{OB}} = \\sqrt{3^2 + 1^2} = \\sqrt{10}$$\n$$\\overline{\\mathrm{AB}} = \\sqrt{(3 - 1)^2 + (1 - 3)^2} = \\sqrt{8} = 2\\sqrt{2}$$\n삼각형 $\\mathrm{OAB}$에서 $\\angle\\mathrm{AOB} = \\theta$이므로 코사인법칙에 의하여\n$$\\cos\\theta = \\dfrac{\\overline{\\mathrm{OA}}^2 + \\overline{\\mathrm{OB}}^2 - \\overline{\\mathrm{AB}}^2}{2 \\cdot \\overline{\\mathrm{OA}} \\cdot \\overline{\\mathrm{OB}}} = \\dfrac{10 + 10 - 8}{2 \\times \\sqrt{10} \\times \\sqrt{10}} = \\dfrac{12}{20} = \\dfrac{3}{5}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "두 직선 y=3x, y=(1/3)x가 원점에서 이루는 예각 θ를 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선 위의 점을 잡아 원점과 삼각형을 만들고 코사인법칙을 적용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표평면 위 두 직선 사이의 각을 $\\triangle\\mathrm{OAB}$의 코사인법칙으로 구하는 단계",
    "level": "중상",
    "primaryMethod": "두 직선 위의 점 $\\mathrm{A}(1,3), \\mathrm{B}(3,1)$을 잡아 $\\triangle\\mathrm{OAB}$에 코사인법칙을 적용한다.",
    "decisiveStep": "좌표평면 위 두 직선 사이의 각을 $\\triangle\\mathrm{OAB}$의 코사인법칙으로 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "좌표와 코사인법칙"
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
        "직선",
        "좌표"
      ],
      "goal": [
        "삼각비"
      ],
      "method": [
        "코사인법칙",
        "좌표"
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
    "content": "어떤 건강음료 전문점의 $10$일 동안의 판매량을 조사하였다. 첫째 날에는 $5^4\\,\\mathrm{L}$가 판매되었고, 둘째 날부터는 매일 오전에는 전날 판매량의 $15\\%$, 오후에는 전날 판매량의 $35\\%$, 야간에는 전날 판매량의 $30\\%$의 양이 판매되었다. $n$째 날의 판매량을 $a_n$이라 할 때 $a_{n+1} = k\\,a_n$($1 \\le n \\le 9$)이고, 다섯째 날까지의 총 판매량은 $5^5 - m^5$이다. $\\dfrac{20k}{m}$의 값은? (단, $k, m$은 상수이다.)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "둘째 날부터 매일 전날 판매량의 $15\\% + 35\\% + 30\\% = 80\\% = \\dfrac{4}{5}$가 판매되므로 $k = \\dfrac{4}{5}$이다.\n첫째항이 $5^4$, 공비가 $\\dfrac{4}{5}$인 등비수열의 다섯째 날까지의 합은\n$$\\sum_{n=1}^{5} a_n = \\dfrac{5^4\\left\\{1 - \\left(\\frac{4}{5}\\right)^5\\right\\}}{1 - \\frac{4}{5}} = 5^5\\left(1 - \\dfrac{4^5}{5^5}\\right) = 5^5 - 4^5$$\n따라서 $m = 4$이므로 $\\dfrac{20k}{m} = \\dfrac{20 \\times \\frac{4}{5}}{4} = 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등비수열 실생활 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일일 판매 비율 합 $0.8 = \\frac{4}{5}$로 등비수열 합을 계산하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$S_5 = 5^5 - 4^5$에서 $m = 4$를 읽어내는 단계",
    "level": "중",
    "primaryMethod": "오전·오후·야간 비율을 합해 공비 $k = \\frac{4}{5}$를 구하고 $S_5$를 계산한다.",
    "decisiveStep": "$S_5 = 5^5 - 4^5$에서 $m = 4$를 읽어내는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비수열의 합 활용"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 4.8,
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
    "content": "다음은 $n \\ge 2$인 모든 자연수 $n$에 대하여 부등식\n$$\\dfrac{1}{2^2} + \\dfrac{1}{3^2} + \\cdots + \\dfrac{1}{n^2} < 1 - \\dfrac{1}{n} \\qquad (\\star)$$\n이 성립함을 수학적 귀납법으로 증명한 것이다.\n<br>\n(i) $n = 2$일 때, $($좌변$) = \\dfrac{1}{4}$, $($우변$) = \\dfrac{1}{2}$이므로 $(\\star)$이 성립한다.<br>\n(ii) $n = k$($k \\ge 2$)일 때 $(\\star)$이 성립한다고 가정하면 $\\dfrac{1}{2^2} + \\dfrac{1}{3^2} + \\cdots + \\dfrac{1}{k^2} < 1 - \\dfrac{1}{k}$이다.<br>\n$n = k + 1$일 때,\n$$\\dfrac{1}{2^2} + \\dfrac{1}{3^2} + \\cdots + \\dfrac{1}{k^2} + \\text{(가)} < 1 - \\dfrac{1}{k} + \\text{(가)}$$\n이때 $k \\ge 2$이므로\n$$\\left\\{1 - \\dfrac{1}{k} + \\text{(가)}\\right\\} - \\text{(나)} = \\text{(다)} < 0$$\n에서 $1 - \\dfrac{1}{k} + \\text{(가)} < \\text{(나)}$이므로 $n = k + 1$일 때도 $(\\star)$이 성립한다.<br>\n위의 (가), (나), (다)에 알맞은 식을 각각 $f(k)$, $g(k)$, $h(k)$라 할 때, $f(1) + g(1) + h(1)$의 값은?",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "$n = k + 1$일 때 추가되는 항은 $\\text{(가)} = f(k) = \\dfrac{1}{(k + 1)^2}$이고, 목표로 하는 우변은 $\\text{(나)} = g(k) = 1 - \\dfrac{1}{k + 1}$이다.\n따라서\n$$\\text{(다)} = h(k) = \\left\\{1 - \\dfrac{1}{k} + \\dfrac{1}{(k + 1)^2}\\right\\} - \\left(1 - \\dfrac{1}{k + 1}\\right) = \\dfrac{1}{(k + 1)^2} - \\dfrac{1}{k(k + 1)} = -\\dfrac{1}{k(k + 1)^2}$$\n이므로 $f(1) = \\dfrac{1}{4}$, $g(1) = \\dfrac{1}{2}$, $h(1) = -\\dfrac{1}{4}$이고,\n$$f(1) + g(1) + h(1) = \\dfrac{1}{4} + \\dfrac{1}{2} - \\dfrac{1}{4} = \\dfrac{1}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수학적 귀납법 부등식 증명 빈칸 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n=k+1$의 추가 항과 목표 우변의 차를 통분하면 빈칸이 모두 확정된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\dfrac{1}{(k+1)^2} - \\left(\\dfrac{1}{k} - \\dfrac{1}{k+1}\\right) = -\\dfrac{1}{k(k+1)^2}$로 통분하는 단계",
    "level": "중",
    "primaryMethod": "$n=k+1$일 때 좌변 추가항과 목표 우변의 차를 계산해 $f(k), g(k), h(k)$를 구한다.",
    "decisiveStep": "$\\dfrac{1}{(k+1)^2} - \\left(\\dfrac{1}{k} - \\dfrac{1}{k+1}\\right) = -\\dfrac{1}{k(k+1)^2}$로 통분하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "부등식의 귀납적 증명"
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
        "수학적귀납법",
        "부등식"
      ],
      "goal": [
        "합"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 5.3,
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
    "content": "자연수 $n$에 대하여 함수 $f(n)$을\n$$f(n) = \\begin{cases} n^2 & (n\\text{이 홀수인 경우}) \\\\ -n^2 & (n\\text{이 짝수인 경우}) \\end{cases}$$\n라 하고 $a_n = f(n) + f(n + 1)$이라 하자. $\\displaystyle\\sum_{k=1}^{80} a_k$의 값은?",
    "choices": [
      "$76$",
      "$80$",
      "$84$",
      "$88$",
      "$92$"
    ],
    "answer": "②",
    "solution": "$k$가 홀수일 때 $a_k = k^2 - (k + 1)^2 = -(2k + 1)$이고,\n$k$가 짝수일 때 $a_k = -k^2 + (k + 1)^2 = 2k + 1$이다.\n따라서 $m = 1, 2, \\dots, 40$에 대하여 홀수 항과 다음 짝수 항을 짝지어 더하면\n$$a_{2m-1} + a_{2m} = -\\{2(2m - 1) + 1\\} + \\{2(2m) + 1\\} = -(4m - 1) + (4m + 1) = 2$$\n그러므로 $80$개 항은 $40$개의 쌍을 이루므로\n$$\\sum_{k=1}^{80} a_k = 2 \\times 40 = 80$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 부호 교대 수열 합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "홀수/짝수 항을 2개씩 묶어 상수 $2$가 $40$번 더해짐을 파악하면 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_{2m-1} + a_{2m} = -(4m-1) + (4m+1) = 2$로 일정함을 발견하는 단계",
    "level": "상",
    "primaryMethod": "$a_k$를 $k$의 홀짝으로 구분해 $a_{2m-1}+a_{2m}=2$가 됨을 도출한다.",
    "decisiveStep": "$a_{2m-1} + a_{2m} = -(4m-1) + (4m+1) = 2$로 일정함을 발견하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부호 교대 수열의 합"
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
        "경우분류",
        "시그마"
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
    "points": 6.0,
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
    "content": "<서술형 1> 등차수열 $\\{a_n\\}$과 첫째항이 $b_1 = -2$이고 공비가 $1$이 아닌 등비수열 $\\{b_n\\}$이 $a_1 = b_2$, $a_2 = b_1$, $a_3 = b_3$을 만족시킬 때, $a_{10}$의 값을 구하시오.",
    "choices": [],
    "answer": "$-50$",
    "solution": "등비수열 $\\{b_n\\}$의 공비를 $r$($r \\ne 1$)이라 하면 $b_1 = -2$, $b_2 = -2r$, $b_3 = -2r^2$이다.\n따라서 $a_1 = -2r$, $a_2 = -2$, $a_3 = -2r^2$이고, 세 수가 이 순서대로 등차수열을 이루므로 등차중항에 의하여\n$$2a_2 = a_1 + a_3 \\implies -4 = -2r - 2r^2 \\implies r^2 + r - 2 = 0$$\n$$(r + 2)(r - 1) = 0$$\n$r \\ne 1$이므로 $r = -2$이다. 그러므로 $a_1 = 4$, $a_2 = -2$이고 등차수열 $\\{a_n\\}$의 공차는 $d = -2 - 4 = -6$이다.\n따라서 $a_{10} = 4 + 9 \\times (-6) = -50$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 등차중항과 등비수열 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항 이차방정식에서 $r \\ne 1$인 공비를 구한 뒤 $a_{10}$을 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$r \\ne 1$ 조건으로 $r = -2$를 선택해 공차 $d = -6$을 구하는 단계",
    "level": "중",
    "primaryMethod": "$2a_2 = a_1 + a_3$에 등비수열 항을 대입해 $r=-2$를 구하고 $a_{10}$을 구한다.",
    "decisiveStep": "$r \\ne 1$ 조건으로 $r = -2$를 선택해 공차 $d = -6$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등차·등비수열 결합"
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
        "등차수열",
        "등비수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등차중항",
        "등비수열"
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
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "<서술형 2> $a_1 = 1$인 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, 모든 자연수 $n$에 대하여\n$$\\dfrac{S_{n+1}}{S_n} = \\dfrac{1}{4}$$\n이 성립한다. $\\dfrac{a_9}{S_{10}}$의 값을 구하시오.",
    "choices": [],
    "answer": "$-12$",
    "solution": "조건 $\\dfrac{S_{n+1}}{S_n} = \\dfrac{1}{4}$에서 수열 $\\{S_n\\}$은 첫째항이 $S_1 = a_1 = 1$, 공비가 $\\dfrac{1}{4}$인 등비수열이다.\n따라서 $S_n = \\left(\\dfrac{1}{4}\\right)^{n-1}$이다.\n$a_9 = S_9 - S_8 = \\left(\\dfrac{1}{4}\\right)^8 - \\left(\\dfrac{1}{4}\\right)^7 = \\left(\\dfrac{1}{4}\\right)^8 (1 - 4) = -3\\left(\\dfrac{1}{4}\\right)^8$이고,\n$S_{10} = \\left(\\dfrac{1}{4}\\right)^9$이므로\n$$\\dfrac{a_9}{S_{10}} = \\dfrac{-3\\left(\\frac{1}{4}\\right)^8}{\\left(\\frac{1}{4}\\right)^9} = -3 \\times 4 = -12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 $S_n$ 등비수열과 일반항 비 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\{S_n\\}$이 등비수열임을 이용해 $a_9 = S_9 - S_8$과 $S_{10}$의 비를 구한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_9 = S_9 - S_8$을 $S_{10}$으로 나누어 지수를 소거하는 단계",
    "level": "중상",
    "primaryMethod": "$\\{S_n\\}$의 일반항 $S_n = (\\frac{1}{4})^{n-1}$을 구해 $\\frac{S_9 - S_8}{S_{10}}$을 계산한다.",
    "decisiveStep": "$a_9 = S_9 - S_8$을 $S_{10}$으로 나누어 지수를 소거하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "수열의 합과 일반항"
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
        "수열의합"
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
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "<서술형 3> 그림과 같이 $\\angle\\mathrm{DAB} = \\angle\\mathrm{BCD} = \\dfrac{\\pi}{2}$이고 $\\overline{\\mathrm{AD}} = 2$인 사각형 $\\mathrm{ABCD}$가 있다. 점 $\\mathrm{A}$에서 선분 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{E}$, 선분 $\\mathrm{BD}$와 선분 $\\mathrm{AE}$의 교점을 $\\mathrm{F}$라 할 때, $\\angle\\mathrm{ABE} = \\dfrac{\\pi}{4}$, $\\angle\\mathrm{BDA} = \\dfrac{\\pi}{3}$이다. 삼각형 $\\mathrm{ABF}$와 삼각형 $\\mathrm{AFD}$의 외접원의 반지름의 길이를 각각 $R_1$, $R_2$라 할 때, $R_1 + R_2$의 값을 구하시오.\n<svg viewBox=\"0 0 270 210\" width=\"250\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"40,40 40,175 215,175 185,40\" fill=\"rgba(59,130,246,0.04)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"40\" y1=\"40\" x2=\"135\" y2=\"175\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"175\" x2=\"185\" y2=\"40\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><rect x=\"40\" y=\"40\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><rect x=\"125\" y=\"165\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><text x=\"26\" y=\"38\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"26\" y=\"182\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"219\" y=\"182\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"189\" y=\"38\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"132\" y=\"191\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#2563eb\">E</text><text x=\"103\" y=\"109\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">F</text><text x=\"110\" y=\"32\" font-size=\"12\" font-family=\"sans-serif\">2</text></svg>",
    "choices": [],
    "answer": "$2\\sqrt{2}$",
    "solution": "직각삼각형 $\\mathrm{ABD}$에서 $\\angle\\mathrm{DAB} = 90^\\circ$, $\\angle\\mathrm{BDA} = 60^\\circ$이므로 $\\angle\\mathrm{ABD} = 30^\\circ$이다.\n또한 직각삼각형 $\\mathrm{ABE}$에서 $\\angle\\mathrm{ABE} = 45^\\circ$이므로 $\\angle\\mathrm{BAE} = 45^\\circ$이고, 따라서 $\\angle\\mathrm{FAD} = 90^\\circ - 45^\\circ = 45^\\circ$이다.\n점 $\\mathrm{F}$에서 선분 $\\mathrm{AD}$에 내린 수선의 발을 $\\mathrm{H}$라 하고 $\\overline{\\mathrm{FH}} = h$라 하면\n$\\triangle\\mathrm{AFH}$는 직각이등변삼각형이므로 $\\overline{\\mathrm{AH}} = h$, $\\overline{\\mathrm{AF}} = \\sqrt{2}\\,h$이고,\n$\\triangle\\mathrm{FDH}$에서 $\\angle\\mathrm{FDH} = 60^\\circ$이므로 $\\overline{\\mathrm{HD}} = \\dfrac{h}{\\sqrt{3}}$이다.\n$\\overline{\\mathrm{AD}} = h + \\dfrac{h}{\\sqrt{3}} = 2$에서\n$$h = \\dfrac{2\\sqrt{3}}{\\sqrt{3} + 1} = \\sqrt{3}(\\sqrt{3} - 1) = 3 - \\sqrt{3}$$\n이므로 $\\overline{\\mathrm{AF}} = \\sqrt{2}(3 - \\sqrt{3}) = 3\\sqrt{2} - \\sqrt{6}$이다.\n삼각형 $\\mathrm{ABF}$에서 사인법칙에 의해 $2R_1 = \\dfrac{\\overline{\\mathrm{AF}}}{\\sin 30^\\circ} = 2\\overline{\\mathrm{AF}}$이므로 $R_1 = 3\\sqrt{2} - \\sqrt{6}$이고,\n삼각형 $\\mathrm{AFD}$에서 사인법칙에 의해 $2R_2 = \\dfrac{\\overline{\\mathrm{AF}}}{\\sin 60^\\circ} = \\dfrac{2\\overline{\\mathrm{AF}}}{\\sqrt{3}}$이므로 $R_2 = \\dfrac{\\overline{\\mathrm{AF}}}{\\sqrt{3}} = \\sqrt{6} - \\sqrt{2}$이다.\n따라서 $R_1 + R_2 = (3\\sqrt{2} - \\sqrt{6}) + (\\sqrt{6} - \\sqrt{2}) = 2\\sqrt{2}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "사각형 ABCD 내부의 수선 AE, 대각선 BD, 교점 F의 배치를 보여준다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통변 AF의 길이를 직각삼각형 분할로 구한 뒤 두 삼각형에 사인법칙을 적용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "덧셈정리 없이 $\\overline{\\mathrm{AH}} + \\overline{\\mathrm{HD}} = 2$로 $\\overline{\\mathrm{AF}}$를 구해 사인법칙에 대입하는 단계",
    "level": "상",
    "primaryMethod": "공통변 $\\overline{\\mathrm{AF}}$를 특수각 직각삼각형 분할로 구하고 두 삼각형에 사인법칙을 적용한다.",
    "decisiveStep": "덧셈정리 없이 $\\overline{\\mathrm{AH}} + \\overline{\\mathrm{HD}} = 2$로 $\\overline{\\mathrm{AF}}$를 구해 사인법칙에 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "도형 분할과 외접원"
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
        "사각형",
        "삼각형"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "사인법칙",
        "직각삼각형"
      ],
      "condition": []
    },
    "hold": ""
  }
];
