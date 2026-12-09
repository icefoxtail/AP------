window.examTitle = "23_강남여고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "23_강남여고_1학기_기말_고2_수학I_유사3";
window.examMeta = {
  "stem": "23_강남여고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/23_강남여고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 25,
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
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수학I-수열",
    "tags": [
      "시그마",
      "선형성"
    ],
    "content": "$\\displaystyle\\sum_{k=1}^{10} (a_k + 2b_k) = 22$, $\\displaystyle\\sum_{k=1}^{10} b_k = 4$일 때, $\\displaystyle\\sum_{k=1}^{10} (3a_k - b_k)$의 값은?",
    "choices": [
      "$38$",
      "$41$",
      "$44$",
      "$47$",
      "$50$"
    ],
    "answer": "①",
    "solution": "시그마의 성질에 의하여 $\\displaystyle\\sum_{k=1}^{10} a_k + 2\\sum_{k=1}^{10} b_k = 22$이고 $\\displaystyle\\sum_{k=1}^{10} b_k = 4$이므로 $\\displaystyle\\sum_{k=1}^{10} a_k = 22 - 8 = 14$이다.\n따라서\n$$\\sum_{k=1}^{10} (3a_k - b_k) = 3(14) - 4 = 38$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 선형성을 이용한 일차 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차 연립과 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시그마 선형성을 이용해 부분합을 역산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 식에서 $\\sum a_k = 14$를 먼저 구한 뒤 $3\\sum a_k - \\sum b_k$를 계산한다.",
    "decisiveStep": "$\\sum a_k = 22 - 2(4) = 14$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호 Σ",
      "l4": "성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "시그마",
        "등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "시그마"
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
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수학I-수열",
    "tags": [
      "등비수열",
      "일반항"
    ],
    "content": "첫째항이 $\\dfrac{1}{27}$이고 공비가 $3$인 등비수열에서 제$6$항의 값은?",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "①",
    "solution": "첫째항이 $a_1 = \\dfrac{1}{27}$, 공비가 $r = 3$이므로 제$6$항은\n$$a_6 = a_1 r^5 = \\frac{1}{27} \\times 3^5 = 3^{-3} \\times 3^5 = 3^2 = 9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 일반항 공식 1회 적용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수 법칙 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째항과 공비가 주어진 등비수열의 특정 항을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "등비수열 일반항 $a_6 = a_1 r^5$에 값을 대입해 지수 법칙으로 계산한다.",
    "decisiveStep": "$\\frac{1}{27} \\cdot 3^5 = 9$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "일반항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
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
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수학I-수열",
    "tags": [
      "등차수열",
      "일반항"
    ],
    "content": "제$4$항이 $13$, 제$9$항이 $33$인 등차수열 $\\{a_n\\}$에 대하여 $a_k = 57$을 만족시키는 자연수 $k$의 값은?",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "등차수열의 공차를 $d$라 하면 $a_9 - a_4 = 5d = 33 - 13 = 20$이므로 $d = 4$이다.\n$a_4 = a_1 + 3(4) = 13$에서 $a_1 = 1$이므로 일반항은 $a_n = 4n - 3$이다.\n$4k - 3 = 57$에서 $4k = 60$이므로 $k = 15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 일반항을 구해 항 번호를 역산하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공차 계산 후 일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차수열의 두 항에서 일반항을 구해 특정 값의 항 번호를 찾는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "두 항의 차로 공차 $d=4$와 일반항 $4n-3$을 구해 $a_k=57$을 푼다.",
    "decisiveStep": "$4k - 3 = 57$에서 $k=15$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "일반항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열",
        "등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "일반항"
      ],
      "condition": [
        "자연수"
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수학I-수열",
    "tags": [
      "수열의 합과 일반항"
    ],
    "content": "첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = 4^{n-1} + 2$인 수열 $\\{a_n\\}$에 대하여 $a_1 + a_4$의 값은?",
    "choices": [
      "$45$",
      "$47$",
      "$49$",
      "$51$",
      "$53$"
    ],
    "answer": "④",
    "solution": "$a_1 = S_1 = 4^0 + 2 = 3$이고,\n$$a_4 = S_4 - S_3 = (4^3 + 2) - (4^2 + 2) = 66 - 18 = 48$$\n따라서 $a_1 + a_4 = 3 + 48 = 51$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n$ 지수식에서 $a_1$과 $a_4$를 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_1$과 $S_4 - S_3$ 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수 꼴 $S_n$에서 첫째항과 제4항의 합을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$a_1 = S_1$과 $a_4 = S_4 - S_3$을 각각 계산해 합한다.",
    "decisiveStep": "$a_1 = S_1 = 3$과 $a_4 = 48$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "특정 항 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수학I-수열",
    "tags": [
      "시그마",
      "자연수의 거듭제곱의 합"
    ],
    "content": "$\\displaystyle\\sum_{k=1}^{5} (k^2 + 2k)$의 값은?",
    "choices": [
      "$80$",
      "$85$",
      "$90$",
      "$95$",
      "$100$"
    ],
    "answer": "②",
    "solution": "자연수의 거듭제곱의 합 공식에 의하여\n$$\\sum_{k=1}^{5} (k^2 + 2k) = \\frac{5 \\cdot 6 \\cdot 11}{6} + 2 \\cdot \\frac{5 \\cdot 6}{2} = 55 + 30 = 85$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 제곱합과 일차합 공식을 적용하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대입과 덧셈으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수 제곱과 일차식의 시그마 합을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱의 합 공식을 항별로 적용해 $55 + 30$을 계산한다.",
    "decisiveStep": "$\\sum_{k=1}^5 k^2 = 55$와 $2\\sum_{k=1}^5 k = 30$을 더하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "자연수 거듭제곱의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "시그마"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "삼각형의 넓이",
      "삼각함수의 성질"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $a = 12$, $b = 15$, $\\sin(A + B) = \\dfrac{1}{5}$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$A + B + C = \\pi$이므로 $\\sin(A + B) = \\sin(\\pi - C) = \\sin C = \\dfrac{1}{5}$이다.\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는\n$$S = \\frac{1}{2} a b \\sin C = \\frac{1}{2} \\times 12 \\times 15 \\times \\frac{1}{5} = 18$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 내각의 합으로 $\\sin C$를 구해 넓이 공식에 대입하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "보각 관계와 넓이 공식 1회 적용으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 내각의 합 성질과 넓이 공식을 결합한 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sin(A+B) = \\sin C$임을 이용해 $S = \\frac{1}{2}ab\\sin C$를 계산한다.",
    "decisiveStep": "$\\sin(A+B) = \\sin(\\pi-C) = \\sin C = \\frac{1}{5}$로 바꾸는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "각 변환 연계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "길이",
        "등식"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "삼각형넓이공식",
        "삼각함수의성질"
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수학I-수열",
    "tags": [
      "등차수열",
      "부등식"
    ],
    "content": "첫째항이 $41$, 공차가 $-3$인 등차수열에서 처음으로 음수가 되는 항은?",
    "choices": [
      "제$15$항",
      "제$16$항",
      "제$17$항",
      "제$18$항",
      "제$19$항"
    ],
    "answer": "①",
    "solution": "일반항은 $a_n = 41 - 3(n - 1) = 44 - 3n$이다.\n$a_n < 0$에서 $44 - 3n < 0 \\implies n > \\dfrac{44}{3} = 14.\\overline{6}$이므로 처음으로 음수가 되는 항은 제$15$항이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 일반항의 일차부등식을 푸는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 공차를 갖는 등차수열에서 최초로 음수가 되는 항을 찾는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "일반항 $a_n = 44 - 3n$을 세워 $a_n < 0$을 만족하는 최소 자연수 $n$을 구한다.",
    "decisiveStep": "$n > \\frac{44}{3}$에서 최소 자연수 $n=15$를 찾는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "부등식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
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
        "일반항"
      ],
      "condition": [
        "음수"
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "사인법칙",
      "외접원"
    ],
    "content": "반지름의 길이가 $10$인 원에 내접하는 삼각형 $\\mathrm{ABC}$의 둘레의 길이가 $35$일 때, $\\sin A + \\sin B + \\sin C$의 값은?",
    "choices": [
      "$\\dfrac{4}{4}$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{6}{4}$",
      "$\\dfrac{7}{4}$",
      "$2$"
    ],
    "answer": "④",
    "solution": "사인법칙에 의해 $a = 2R\\sin A$, $b = 2R\\sin B$, $c = 2R\\sin C$이고 외접원의 반지름 $R = 10$이므로\n$$a + b + c = 20(\\sin A + \\sin B + \\sin C) = 35$$\n따라서 $\\sin A + \\sin B + \\sin C = \\dfrac{35}{20} = \\dfrac{7}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외접원 반지름과 삼각형 둘레를 사인법칙으로 연결하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 변형과 나눗셈만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인법칙을 이용해 삼각형 둘레로부터 세 사인값의 합을 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "둘레 $a+b+c = 2R(\\sin A + \\sin B + \\sin C)$를 이용해 사인 합을 구한다.",
    "decisiveStep": "$20(\\sin A + \\sin B + \\sin C) = 35$에서 $\\frac{7}{4}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "삼각형의 둘레"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "삼각형",
        "반지름"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "사인법칙"
      ],
      "condition": [
        "내접"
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수학I-수열",
    "tags": [
      "등차중항",
      "등비중항"
    ],
    "content": "두 자연수 $a, b$에 대하여 $-1, a, b$는 이 순서대로 등차수열을 이루고 $a, 6, b$는 이 순서대로 등비수열을 이룰 때, $a^2 + b^2$의 값은?",
    "choices": [
      "$93$",
      "$95$",
      "$97$",
      "$99$",
      "$101$"
    ],
    "answer": "③",
    "solution": "등차수열 조건에서 $2a = -1 + b$, 즉 $b = 2a + 1$이다.\n등비수열 조건에서 $ab = 6^2 = 36$이므로 대입하면\n$$a(2a + 1) = 36 \\implies 2a^2 + a - 36 = (2a + 9)(a - 4) = 0$$\n$a$는 자연수이므로 $a = 4$, $b = 9$이다. 따라서 $a^2 + b^2 = 16 + 81 = 97$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항과 등비중항을 연립하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차중항과 등비중항 조건을 연립해 두 자연수의 제곱합을 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "등차중항과 등비중항 식을 연립해 자연수 $a, b$를 구한다.",
    "decisiveStep": "$(2a+9)(a-4)=0$에서 자연수 $a=4, b=9$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차중항과 등비중항",
      "l4": "연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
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
        "등비중항",
        "이차방정식"
      ],
      "condition": [
        "자연수"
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수학I-수열",
    "tags": [
      "등차수열의 합",
      "등차중항"
    ],
    "content": "등차수열 $\\{a_n\\}$에 대하여 첫째항부터 제$5$항까지의 합이 $55$이고 첫째항부터 제$9$항까지의 합이 $153$일 때, $a_{11}$의 값은?",
    "choices": [
      "$27$",
      "$29$",
      "$31$",
      "$33$",
      "$35$"
    ],
    "answer": "⑤",
    "solution": "등차중항의 성질에 의하여 $S_5 = 5a_3 = 55 \\implies a_3 = 11$, $S_9 = 9a_5 = 153 \\implies a_5 = 17$이다.\n공차를 $d$라 하면 $2d = a_5 - a_3 = 6$이므로 $d = 3$이다.\n따라서 $a_{11} = a_5 + 6d = 17 + 18 = 35$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 홀수 개 항의 합과 등차중항을 연결하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중항 계산과 공차 도출만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분합 $S_5, S_9$에서 등차중항을 바로 읽어 $a_{11}$을 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "$S_5 = 5a_3$, $S_9 = 9a_5$로 $a_3, a_5$를 구해 공차와 $a_{11}$을 찾는다.",
    "decisiveStep": "$a_3=11, a_5=17$에서 $d=3$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "합과 일반항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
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
        "등차중항",
        "일반항"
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "사인법칙",
      "외접원"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 6$, $\\angle \\mathrm{CAB} = 95^\\circ$, $\\angle \\mathrm{ABC} = 25^\\circ$일 때, 삼각형 $\\mathrm{ABC}$의 외접원의 반지름의 길이는?",
    "choices": [
      "$2\\sqrt{1}$",
      "$2\\sqrt{2}$",
      "$2\\sqrt{3}$",
      "$4$",
      "$2\\sqrt{5}$"
    ],
    "answer": "③",
    "solution": "삼각형 내각의 합에 의하여 $\\angle \\mathrm{ACB} = 180^\\circ - 95^\\circ - 25^\\circ = 60^\\circ$이다.\n사인법칙에 의하여 외접원의 반지름 $R$은\n$$R = \\frac{\\overline{\\mathrm{AB}}}{2\\sin 60^\\circ} = \\frac{6}{2 \\cdot \\frac{\\sqrt{3}}{2}} = \\frac{6}{\\sqrt{3}} = 2\\sqrt{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 각에서 나머지 대각을 구해 사인법칙을 적용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내각 계산과 사인법칙 1회 적용으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각이 아닌 두 각의 합으로 대각 $60^\\circ$를 찾아 외접원 반지름을 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "$\\angle C = 60^\\circ$를 구한 뒤 사인법칙 $R = \\frac{c}{2\\sin C}$에 대입한다.",
    "decisiveStep": "$\\angle C = 60^\\circ$를 찾아 $\\frac{6}{2\\sin 60^\\circ} = 2\\sqrt{3}$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "외접원의 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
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
        "반지름"
      ],
      "method": [
        "사인법칙"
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수학I-수열",
    "tags": [
      "등비수열",
      "일반항"
    ],
    "content": "등비수열 $\\{a_n\\}$이\n$$a_4 = 16, \\quad a_2 a_3 = 32$$\n를 만족시킬 때, $a_7$의 값은?",
    "choices": [
      "$112$",
      "$128$",
      "$144$",
      "$160$",
      "$176$"
    ],
    "answer": "②",
    "solution": "첫째항을 $a_1$, 공비를 $r$이라 하면 $a_4 = a_1 r^3 = 16$, $a_2 a_3 = a_1^2 r^3 = 32$이다.\n두 식을 나누면 $a_1 = 2$이고, 따라서 $r^3 = 8$이다.\n그러므로 $a_7 = a_1 r^6 = a_1 (r^3)^2 = 2 \\times 8^2 = 128$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 두 항 조건식을 나누어 $a_1$과 $r^3$을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수의 거듭제곱 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공비의 세제곱 $r^3$을 직접 이용해 $a_7$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a_2 a_3 = a_1 (a_1 r^3) = a_1 a_4$를 이용해 $a_1=2$, $r^3=8$을 구한다.",
    "decisiveStep": "$a_7 = a_1 (r^3)^2 = 2 \\cdot 8^2 = 128$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "일반항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열",
        "등식"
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-SEQUENCE_TERM",
    "conceptClusterKey": "H15-M1-08-SEQUENCE_TERM",
    "category": "수학I-수열",
    "tags": [
      "점화식",
      "주기수열"
    ],
    "content": "첫째항이 $1$인 수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여\n$$a_{n+1} = \\begin{cases} a_n - 4 & (a_n \\ge 5) \\\\ a_n + 2 & (a_n < 5) \\end{cases}$$\n을 만족시킬 때, $a_n = 5$를 만족시키는 $30$ 이하의 자연수 $n$의 개수는?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "④",
    "solution": "점화식에 차례로 대입하면\n$a_1 = 1$, $a_2 = 3$, $a_3 = 5$, $a_4 = 1$, $a_5 = 3$, $a_6 = 5, \\cdots$\n이므로 수열 $\\{a_n\\}$은 주기 $3$으로 반복된다. $a_n = 5$인 자연수 $n$은 $3$의 배수이므로 $30$ 이하에서 $10$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부 점화식의 항 나열로 주기를 파악하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 3 확인 후 나눗셈만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건부 점화식의 순환 주기를 찾아 특정 값의 출현 횟수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "초항부터 항을 나열해 주기 $3$임을 확인하고 $30$ 이하의 $3$의 배수 개수를 센다.",
    "decisiveStep": "수열이 $1, 3, 5$의 주기 3으로 순환함을 파악하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "귀납적정의",
        "수열"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "원소나열법",
        "주기"
      ],
      "condition": [
        "자연수"
      ]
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수학I-수열",
    "tags": [
      "등차수열의 합",
      "부분분수"
    ],
    "content": "첫째항이 $3$이고 공차가 $3$인 등차수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $\\displaystyle\\sum_{k=1}^{14} \\frac{1}{S_k}$의 값은?",
    "choices": [
      "$\\dfrac{8}{15}$",
      "$\\dfrac{26}{45}$",
      "$\\dfrac{28}{45}$",
      "$\\dfrac{10}{15}$",
      "$\\dfrac{32}{45}$"
    ],
    "answer": "③",
    "solution": "등차수열의 합은 $S_k = 3(1 + 2 + \\cdots + k) = \\dfrac{3k(k + 1)}{2}$이므로\n$$\\sum_{k=1}^{14} \\frac{1}{S_k} = \\frac{2}{3} \\sum_{k=1}^{14} \\left(\\frac{1}{k} - \\frac{1}{k + 1}\\right) = \\frac{2}{3}\\left(1 - \\frac{1}{15}\\right) = \\frac{2}{3} \\cdot \\frac{14}{15} = \\frac{28}{45}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 합 $S_k$의 역수를 부분분수로 합산하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부분분수 망원합 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공차가 3인 등차수열의 합 역수를 부분분수로 합산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$S_k = \\frac{3k(k+1)}{2}$의 역수를 부분분수로 분해해 망원급수로 계산한다.",
    "decisiveStep": "$\\frac{2}{3}(1 - \\frac{1}{15}) = \\frac{28}{45}$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열",
        "수열의합",
        "시그마"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수학I-수열",
    "tags": [
      "이중시그마",
      "자연수의 거듭제곱의 합"
    ],
    "content": "$\\displaystyle\\sum_{k=1}^{n} \\left\\{ \\sum_{m=1}^{k} (4m - 2k) \\right\\} = 240$을 만족시키는 자연수 $n$의 값은?",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "④",
    "solution": "안쪽의 합을 먼저 계산하면\n$$\\sum_{m=1}^{k} (4m - 2k) = 4 \\cdot \\frac{k(k + 1)}{2} - 2k^2 = 2k$$\n따라서 바깥쪽 합은\n$$\\sum_{k=1}^{n} 2k = n(n + 1) = 240 = 15 \\times 16$$\n$n$은 자연수이므로 $n = 15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이중 시그마를 안쪽부터 계산해 방정식을 푸는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 공식 2회 적용과 인수분해로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 시그마의 변수를 구분해 안쪽 합부터 정리한 뒤 $n$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "안쪽 시그마 $\\sum_{m=1}^k (4m-2k) = 2k$를 정리한 뒤 $n(n+1)=240$을 푼다.",
    "decisiveStep": "안쪽 합이 $2k$로 단순화됨을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "이중 시그마"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "시그마",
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "사인법칙",
      "삼각형의 모양"
    ],
    "content": "삼각형 $\\mathrm{ABC}$가 $b \\ne c$, $b\\sin\\left(\\dfrac{\\pi}{2} - B\\right) = c\\sin\\left(\\dfrac{\\pi}{2} - C\\right)$를 만족시킬 때, 삼각형 $\\mathrm{ABC}$는 어떤 삼각형인가? (단, $\\overline{\\mathrm{BC}} = a$, $\\overline{\\mathrm{CA}} = b$, $\\overline{\\mathrm{AB}} = c$이다.)",
    "choices": [
      "$B = \\dfrac{\\pi}{2}$인 직각삼각형",
      "$C = \\dfrac{\\pi}{2}$인 직각삼각형",
      "$a = b$인 이등변삼각형",
      "$A = \\dfrac{\\pi}{2}$인 직각삼각형",
      "$a = c$인 이등변삼각형"
    ],
    "answer": "④",
    "solution": "$\\sin(\\pi/2-B)=\\cos B$, $\\sin(\\pi/2-C)=\\cos C$이므로 주어진 조건은 $b\\cos B=c\\cos C$이다.\n코사인법칙에서\n$\\cos B=\\dfrac{a^2+c^2-b^2}{2ac}$,\n$\\cos C=\\dfrac{a^2+b^2-c^2}{2ab}$이다.\n이를 대입하고 양변에 $2abc$를 곱하면\n$b^2(a^2+c^2-b^2)=c^2(a^2+b^2-c^2)$이다.\n정리하면 $a^2(b^2-c^2)-(b^4-c^4)=0$이다.\n따라서 $(b^2-c^2)(a^2-b^2-c^2)=0$이다.\n$b$, $c$는 양수이고 $b\\ne c$이므로 $b^2-c^2\\ne0$이다.\n그러므로 $a^2=b^2+c^2$이고, 피타고라스 정리의 역에 의해 $A=\\pi/2$인 직각삼각형이다.\n정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙으로 변을 각의 사인으로 바꾸어 삼각형 모양을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 각 변환과 사인법칙 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인법칙과 배각 관계로 직각삼각형 여부를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "사인법칙과 각 변환으로 $\\sin 2B = \\sin 2C$를 얻고 $B \\ne C$ 조건으로 $B+C=\\frac{\\pi}{2}$를 도출한다.",
    "decisiveStep": "$b \\ne c$이므로 $2B = 2C$를 배제하고 $2B + 2C = \\pi$를 선택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "삼각형의 모양 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "등식"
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
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수학I-수열",
    "tags": [
      "삼각함수",
      "시그마"
    ],
    "content": "수열 $\\{a_n\\}$의 일반항이 $a_n = -4\\cos n\\pi$일 때, $\\displaystyle\\sum_{k=1}^{m} (a_{2k-1} + 2) = 78$을 만족시키는 자연수 $m$의 값은?",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "①",
    "solution": "$2k - 1$은 홀수이므로 $\\cos\\{(2k - 1)\\pi\\} = -1$이고 $a_{2k-1} = -4(-1) = 4$이다.\n따라서 $a_{2k-1} + 2 = 6$이므로\n$$\\sum_{k=1}^{m} (a_{2k-1} + 2) = 6m = 78 \\implies m = 13$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "홀수 항의 코사인 값을 판별해 상수항의 합을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "홀수 판별 후 일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인 일반항의 홀수 번째 항이 상수임을 이용해 상한 $m$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$2k-1$이 홀수이므로 $a_{2k-1}=4$가 상수임을 이용해 $6m=78$을 푼다.",
    "decisiveStep": "$\\cos((2k-1)\\pi) = -1$에서 $a_{2k-1} = 4$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호 Σ",
      "l4": "주기 수열의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열",
        "삼각함수",
        "시그마"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "시그마",
        "대입"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "category": "수학I-수열",
    "tags": [
      "수학적 귀납법",
      "부등식의 증명"
    ],
    "content": "다음은 $n \\ge 2$인 모든 자연수 $n$에 대하여 부등식\n$$\\frac{1}{2^2} + \\frac{1}{3^2} + \\cdots + \\frac{1}{n^2} < 1 - \\frac{1}{n}$$\n이 성립함을 수학적 귀납법으로 증명한 것이다.\n\n(i) $n = 2$일 때, (좌변) $= \\dfrac{1}{4}$, (우변) $= 1 - \\dfrac{1}{2} = \\dfrac{1}{2}$이므로 성립한다.\n(ii) $n = k$ ($k \\ge 2$)일 때 성립한다고 가정하면\n$$\\frac{1}{2^2} + \\frac{1}{3^2} + \\cdots + \\frac{1}{k^2} < 1 - \\frac{1}{k}$$\n양변에 (가)를 더하면\n$$\\frac{1}{2^2} + \\frac{1}{3^2} + \\cdots + \\frac{1}{k^2} + \\text{(가)} < 1 - \\frac{1}{k} + \\text{(가)} = 1 - \\frac{\\text{(나)}}{k(k + 1)^2} < 1 - \\frac{k^2 + k}{k(k + 1)^2} = 1 - \\text{(다)}$$\n이므로 $n = k + 1$일 때도 성립한다.\n\n(가), (나), (다)에 알맞은 식을 각각 $f(k), g(k), h(k)$라 할 때, $f(2) \\cdot g(3) \\cdot h(12)$의 값은?",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{7}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{9}$"
    ],
    "answer": "⑤",
    "solution": "(가)에 알맞은 식은 $f(k) = \\dfrac{1}{(k + 1)^2}$이다.\n우변을 통분하여 정리하면\n$$1 - \\frac{1}{k} + \\frac{1}{(k + 1)^2} = 1 - \\frac{(k + 1)^2 - k}{k(k + 1)^2} = 1 - \\frac{k^2 + k + 1}{k(k + 1)^2}$$\n이므로 (나)는 $g(k) = k^2 + k + 1$이고, (다)는 $h(k) = \\dfrac{k^2 + k}{k(k + 1)^2} = \\dfrac{1}{k + 1}$이다.\n따라서 $f(2) = \\dfrac{1}{9}$, $g(3) = 13$, $h(12) = \\dfrac{1}{13}$이므로\n$$f(2) \\cdot g(3) \\cdot h(12) = \\frac{1}{9} \\times 13 \\times \\frac{1}{13} = \\frac{1}{9}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 귀납법 부등식 증명의 빈칸 식을 함수로 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리식 통분과 대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변형된 부등식의 귀납법 증명 빈칸에서 세 식의 곱을 구하는 발전형 문항이다.",
    "level": "중상",
    "primaryMethod": "양변에 더하는 항 $f(k)$를 찾고 통분해 $g(k), h(k)$를 구한 뒤 값을 대입한다.",
    "decisiveStep": "$\\frac{1}{k} - \\frac{1}{(k+1)^2} = \\frac{k^2+k+1}{k(k+1)^2}$에서 $g(k)$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "부등식의 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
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
        "곱"
      ],
      "method": [
        "수학적귀납법",
        "대입"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수학I-수열",
    "tags": [
      "원리합계",
      "등비수열의 합"
    ],
    "content": "다음 두 학생 중 어느 학생의 적립금의 원리합계가 얼마나 더 많은지 바르게 나타낸 것은? (단, $1.008^{24} = 1.21$, $1.005^{12} = 1.06$으로 계산한다.)\n\n지수: \"월이율이 $0.8\\%$이고, $1$개월마다 복리로 매월 초에 $10$만 원씩 $24$개월 동안 적립할 때, $24$개월 말까지 적립금의 원리합계\"\n태현: \"월이율이 $0.5\\%$이고, $1$개월마다 복리로 매월 초에 $20$만 원씩 $12$개월 동안 적립할 때, $12$개월 말까지 적립금의 원리합계\"",
    "choices": [
      "지수의 적립금의 원리합계와 태현이의 적립금의 원리합계는 같다.",
      "지수의 적립금의 원리합계가 태현이의 적립금의 원리합계보다 $234000$원 더 많다.",
      "태현이의 적립금의 원리합계가 지수의 적립금의 원리합계보다 $234000$원 더 많다.",
      "지수의 적립금의 원리합계가 태현이의 적립금의 원리합계보다 $214000$원 더 많다.",
      "태현이의 적립금의 원리합계가 지수의 적립금의 원리합계보다 $214000$원 더 많다."
    ],
    "answer": "②",
    "solution": "매월 초에 적립하므로 두 학생의 원리합계는 각각 다음과 같다.\n지수의 원리합계:\n$$100000 \\times 1.008 \\times \\frac{1.008^{24} - 1}{0.008} = 100000 \\times 1.008 \\times \\frac{0.21}{0.008} = 2646000\\text{ (원)}$$\n태현이의 원리합계:\n$$200000 \\times 1.005 \\times \\frac{1.005^{12} - 1}{0.005} = 200000 \\times 1.005 \\times \\frac{0.06}{0.005} = 2412000\\text{ (원)}$$\n따라서 지수의 원리합계가 태현이의 원리합계보다 $2646000 - 2412000 = 234000$원 더 많다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "서로 다른 이율·기간을 가진 두 기수불 적립금의 원리합계를 비교하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 등비수열 합 계산과 차 구하기로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이율과 적립 기간이 다른 두 적립금의 원리합계를 비교하는 발전형 문항이다.",
    "level": "중상",
    "primaryMethod": "두 학생의 기수불 원리합계를 각각 등비수열의 합 공식으로 계산해 차이를 구한다.",
    "decisiveStep": "$2646000 - 2412000 = 234000$원의 차이를 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 활용",
      "l4": "원리합계 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열",
        "비율"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "수열의합",
        "대소비교"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-SEQUENCE_TERM",
    "conceptClusterKey": "H15-M1-08-SEQUENCE_TERM",
    "category": "수학I-수열",
    "tags": [
      "점화식",
      "삼각형의 넓이"
    ],
    "content": "그림과 같이 격자 간격이 $1$인 정사각형 격자에서 점 $\\mathrm{A}_0, \\mathrm{A}_1, \\ldots, \\mathrm{A}_n$은 한 직선 위에 순서대로 놓이고 $\\overline{\\mathrm{A}_{i-1}\\mathrm{A}_i} = 1$ ($i = 1, 2, \\ldots, n$)이다. 점 $\\mathrm{C}$는 $\\mathrm{A}_0$에서 그 직선에 수직으로 위쪽 $2$만큼 떨어진 격자점이다. $\\mathrm{A}_0, \\mathrm{A}_n, \\mathrm{C}$를 이어 만든 삼각형 $P_n$의 넓이를 $S_n$이라 할 때, 모든 자연수 $n$에 대하여\n$$S_{n+1} = \\frac{a}{3}S_n - \\frac{b}{2}$$\n가 성립한다. 이때 $3a + 2b$의 값은? (단, 그림은 $n = 4$인 경우이다.)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $P_n$의 밑변의 길이는 $\\overline{\\mathrm{A}_0\\mathrm{A}_n} = n$, 높이는 $2$이므로 넓이는\n$$S_n = \\frac{1}{2} \\times n \\times 2 = n$$\n점화식 $S_{n+1} = \\dfrac{a}{3}S_n - \\dfrac{b}{2}$가 모든 자연수 $n$에 대하여 성립하므로\n$$n + 1 = \\frac{a}{3}n - \\frac{b}{2}$$\n계수를 비교하면 $\\dfrac{a}{3} = 1$, $-\\dfrac{b}{2} = 1$이므로 $a = 3$, $b = -2$이다.\n따라서 $3a + 2b = 3(3) + 2(-2) = 5$이다.",
    "image": "assets/images/23_강남여고_1학기_기말_고2_수학I_유사3/q20-problem.svg",
    "imageAlt": "일정한 간격의 점 A0부터 A4까지의 수평선분과 A0 위쪽 점 C를 이은 n=4 삼각형. 높이는 2이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "단위 격자 위의 밑변 A0..An과 높이 2인 점 C로 이루어진 삼각형 P_n 도형이 필요하다.",
      "geometry": {
        "type": "lattice_triangle",
        "base_n": 4,
        "height": 2
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 일반항 $S_n = n$ 도출 후 항등식 계수 비교로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "격자 위 삼각형의 넓이 일반항으로부터 점화식의 미정계수를 구하는 발전형 문항이다.",
    "level": "상",
    "primaryMethod": "격자 삼각형의 넓이 $S_n = n$을 구해 항등식 $n+1 = \\frac{a}{3}n - \\frac{b}{2}$의 계수를 비교한다.",
    "decisiveStep": "높이가 $2$이므로 $S_n = n$임을 구해 $a=3, b=-2$를 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "도형 점화식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "점",
        "등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "계수비교",
        "귀납적정의"
      ],
      "condition": [
        "항등식"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "사인법칙",
      "코사인법칙",
      "외접원"
    ],
    "content": "그림과 같이 $\\cos(\\angle \\mathrm{BAC}) = \\dfrac{1}{3}$인 삼각형 $\\mathrm{ABC}$가 있다. 삼각형 $\\mathrm{ABC}$의 외접원의 중심과 직선 $\\mathrm{BC}$ 사이의 거리가 $2$이고, $\\dfrac{\\sin(\\angle \\mathrm{ABC})}{\\sin(\\angle \\mathrm{ACB})} = \\dfrac{3}{4}$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는 $\\dfrac{b\\sqrt{2}}{a}$이다. 서로소인 두 자연수 $a, b$에 대하여 $a + b$의 값은?",
    "choices": [
      "$525$",
      "$527$",
      "$529$",
      "$531$",
      "$533$"
    ],
    "answer": "③",
    "solution": "외접원의 중심 $\\mathrm{O}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면 $\\angle \\mathrm{BOM} = \\angle \\mathrm{BAC} = A$이므로 $\\overline{\\mathrm{OM}} = R\\cos A = 2$이다.\n$\\cos A = \\dfrac{1}{3}$이므로 외접원의 반지름은 $R = 6$이고, $\\sin A = \\dfrac{2\\sqrt{2}}{3}$이다. 사인법칙에 의해\n$$\\overline{\\mathrm{BC}} = 2R\\sin A = 12 \\cdot \\frac{2\\sqrt{2}}{3} = 8\\sqrt{2}$$\n또한 $\\overline{\\mathrm{CA}} : \\overline{\\mathrm{AB}} = \\sin B : \\sin C = 3 : 4$이므로 $\\overline{\\mathrm{CA}} = 3t$, $\\overline{\\mathrm{AB}} = 4t$ ($t > 0$)라 두면 코사인법칙에 의하여\n$$(8\\sqrt{2})^2 = (3t)^2 + (4t)^2 - 2(3t)(4t) \\cdot \\frac{1}{3} \\implies 128 = 17t^2 \\implies t^2 = \\frac{128}{17}$$\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는\n$$S = \\frac{1}{2}(3t)(4t)\\sin A = 6t^2 \\cdot \\frac{2\\sqrt{2}}{3} = 4t^2\\sqrt{2} = \\frac{512\\sqrt{2}}{17}$$\n$a = 17$, $b = 512$는 서로소이므로 $a + b = 529$이다.",
    "image": "assets/images/23_강남여고_1학기_기말_고2_수학I_유사3/q21-problem.svg",
    "imageAlt": "삼각형 ABC와 외접원 O, O에서 BC로 내린 수선 OM 및 길이 2를 나타낸다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "외접원 O와 내접삼각형 ABC, 중심 O에서 변 BC에 내린 수선 OM=2의 기하 배치가 필요하다.",
      "geometry": {
        "type": "circle_inscribed_triangle_center_dist",
        "OM": 2,
        "cosA": "1/3"
      }
    },
    "solutionImage": "assets/images/23_강남여고_1학기_기말_고2_수학I_유사3/q21-solution.svg",
    "solutionImageAlt": "해설에서 쓰는 직각삼각형 OBM과 각 BOM을 나타낸다.",
    "solutionImageScale": 90,
    "solutionPlan": {
      "status": "ADD",
      "reason": "중심각 2A의 이등분 직각삼각형 OBM을 강조하는 보조 도해가 풀이에 유익하다.",
      "geometry": {
        "type": "triangle_OBM",
        "OM": 2,
        "angle": "A"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외심에서 현까지의 거리와 사인비·코사인법칙을 결합해 삼각형의 넓이를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\mathrm{OM}} = R\\cos A$로 $R=6$과 $\\overline{\\mathrm{BC}} = 8\\sqrt{2}$를 구한 뒤 변의 비 $3:4$에 코사인법칙을 적용한다.",
    "decisiveStep": "$128 = 17t^2$에서 $t^2 = \\frac{128}{17}$을 구해 넓이 $\\frac{512\\sqrt{2}}{17}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "외심과 현의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "삼각형",
        "길이",
        "비율"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "사인법칙",
        "코사인법칙"
      ],
      "condition": [
        "내접"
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "수학I-지수와 로그",
    "tags": [
      "등비수열",
      "로그의 성질"
    ],
    "content": "[서술형 1] 실수 $2, a, b$가 이 순서대로 등비수열을 이루고 $\\log_a 2b + \\log_2 b = 5$를 만족시킬 때, $a + b$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "세 수 $2, a, b$가 이 순서대로 등비수열을 이루므로 $a^2 = 2b$이다.\n또한 로그의 밑 조건에 의해 $a > 0$, $a \\ne 1$이고 진수 조건에 의해 $b > 0$이다.\n$2b = a^2$을 주어진 로그 방정식에 대입하면 $\\log_a(a^2) = 2$이므로\n$$2 + \\log_2 b = 5 \\implies \\log_2 b = 3 \\implies b = 2^3 = 8$$\n따라서 $a^2 = 2 \\times 8 = 16$이고 $a > 0$이므로 $a = 4$이다.\n그러므로 $a + b = 4 + 8 = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항과 로그 방정식을 결합한 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항 대입과 로그 정의만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등비중항과 로그 밑 조건을 결합해 미지수를 구하는 발전형 서술형 문항이다.",
    "level": "중상",
    "primaryMethod": "등비중항 $a^2=2b$를 이용해 $\\log_a 2b = 2$로 단순화한 뒤 $b=8, a=4$를 구한다.",
    "decisiveStep": "로그의 밑 조건 $a>0$을 확인해 $a^2=16$에서 $a=4$를 확정하는 단계",
    "rpm": {
      "majorUnit": "지수와 로그",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "등비중항 연계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열",
        "로그",
        "등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "등비중항",
        "로그"
      ],
      "condition": [
        "양수"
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "삼각형의 넓이",
      "각의 이등분선"
    ],
    "content": "[서술형 2] 그림과 같이 $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{AC}} = 12$, $\\angle \\mathrm{A} = 60^\\circ$인 삼각형 $\\mathrm{ABC}$에서 $\\angle \\mathrm{A}$의 이등분선이 변 $\\mathrm{BC}$와 만나는 점을 $\\mathrm{D}$라 할 때, 다음 물음에 답하시오.\n(1) 삼각형 $\\mathrm{ABC}$의 넓이를 구하시오.\n(2) 선분 $\\mathrm{AD}$의 길이를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "(1) $24\\sqrt{3}$, (2) $\\dfrac{24\\sqrt{3}}{5}$",
    "solution": "(1) 삼각형 $\\mathrm{ABC}$의 넓이는\n$$S = \\frac{1}{2} \\times 8 \\times 12 \\times \\sin 60^\\circ = 48 \\times \\frac{\\sqrt{3}}{2} = 24\\sqrt{3}$$\n(2) $\\overline{\\mathrm{AD}} = x$라 하면 $\\triangle \\mathrm{ABC} = \\triangle \\mathrm{ABD} + \\triangle \\mathrm{ACD}$이므로\n$$24\\sqrt{3} = \\frac{1}{2} \\cdot 8 \\cdot x \\sin 30^\\circ + \\frac{1}{2} \\cdot 12 \\cdot x \\sin 30^\\circ = 2x + 3x = 5x$$\n따라서 $\\overline{\\mathrm{AD}} = \\dfrac{24\\sqrt{3}}{5}$이다.",
    "image": "assets/images/23_강남여고_1학기_기말_고2_수학I_유사3/q23-problem.svg",
    "imageAlt": "삼각형 ABC와 각 A의 이등분선 AD를 나타낸다. AB는 8, AC는 12, 각 A는 60도이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "삼각형 ABC와 ∠A의 이등분선 AD의 기하 배치가 시각적으로 필요하다.",
      "geometry": {
        "type": "triangle_angle_bisector",
        "AB": 8,
        "AC": 12,
        "angleA": "60°"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 분할 등식으로 1차 방정식을 세워 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 분할을 이용해 삼각형의 내각 이등분선 길이를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "삼각형의 넓이를 두 부분 삼각형의 넓이 합으로 분해해 각의 이등분선 $\\overline{\\mathrm{AD}}$를 구한다.",
    "decisiveStep": "$24\\sqrt{3} = 2x + 3x = 5x$에서 $x = \\frac{24\\sqrt{3}}{5}$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "각의 이등분선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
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
        "넓이",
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": 24,
    "displayNo": 24,
    "sourceOrdinal": 24,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수학I-수열",
    "tags": [
      "등차수열",
      "유리화"
    ],
    "content": "[서술형 3] 첫째항이 $1$, 공차가 $4$인 등차수열 $\\{a_n\\}$이\n$$\\sum_{k=1}^{n} \\frac{1}{\\sqrt{a_k} + \\sqrt{a_{k+1}}} = \\frac{3}{2}$$\n를 만족시킬 때, 자연수 $n$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "등차수열 $\\{a_n\\}$의 일반항은 $a_k = 1 + 4(k - 1) = 4k - 3$이고 $a_{k+1} = 4k + 1$이다.\n분모를 유리화하면\n$$\\frac{1}{\\sqrt{4k - 3} + \\sqrt{4k + 1}} = \\frac{\\sqrt{4k + 1} - \\sqrt{4k - 3}}{4}$$\n따라서 좌변은\n$$\\sum_{k=1}^{n} \\frac{\\sqrt{4k + 1} - \\sqrt{4k - 3}}{4} = \\frac{\\sqrt{4n + 1} - 1}{4} = \\frac{3}{2}$$\n$\\sqrt{4n + 1} - 1 = 6$에서 $\\sqrt{4n + 1} = 7$, 즉 $4n + 1 = 49$이므로 $n = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 무리식 합의 유리화 소거 방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 망원 소거 후 무리방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차수열의 무리식 합의 유리화 소거로부터 항수 $n$을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "등차수열 일반항 $a_k = 4k-3$을 대입해 유리화 망원급수로 좌변을 정리한다.",
    "decisiveStep": "$\\frac{\\sqrt{4n+1}-1}{4} = \\frac{3}{2}$에서 $n=12$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "무리식 소거"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열",
        "시그마",
        "등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "유리화"
      ],
      "condition": [
        "자연수"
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "사인법칙",
      "코사인법칙"
    ],
    "content": "[서술형 4] 삼각형 $\\mathrm{ABC}$에서 $\\dfrac{\\sin A}{7} = \\dfrac{\\sin B}{6} = \\dfrac{\\sin C}{5}$일 때, $\\sin\\left(\\dfrac{B + C - A}{2}\\right) = \\dfrac{p}{15}$이다. 상수 $p$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$3$",
    "solution": "사인법칙에 의하여 $a : b : c = \\sin A : \\sin B : \\sin C = 7 : 6 : 5$이므로 $a = 7k, b = 6k, c = 5k$ ($k > 0$)라 하자.\n$A + B + C = \\pi$이므로 $B + C = \\pi - A$이고\n$$\\sin\\left(\\frac{B + C - A}{2}\\right) = \\sin\\left(\\frac{\\pi}{2} - A\\right) = \\cos A$$\n코사인법칙에 의하여\n$$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{36k^2 + 25k^2 - 49k^2}{2 \\cdot 6k \\cdot 5k} = \\frac{12}{60} = \\frac{1}{5} = \\frac{3}{15}$$\n따라서 $p = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 비례와 각 변환, 코사인법칙을 순차 적용하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "변의 비 설정 후 코사인법칙 1회 적용으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 사인 비로부터 변의 비를 세우고 각 변환과 코사인법칙을 적용하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "각 변환으로 $\\sin\\left(\\frac{B+C-A}{2}\\right) = \\cos A$임을 보인 뒤 코사인법칙으로 $\\cos A$를 구한다.",
    "decisiveStep": "$\\cos A = \\frac{12}{60} = \\frac{3}{15}$에서 $p=3$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "삼각비 연립"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "비율",
        "등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "사인법칙",
        "코사인법칙",
        "삼각함수의성질"
      ],
      "condition": []
    },
    "hold": ""
  }
];
