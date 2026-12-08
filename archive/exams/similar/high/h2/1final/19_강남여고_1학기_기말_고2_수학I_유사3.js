window.examTitle = "19_강남여고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "19_강남여고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "19_강남여고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/19_강남여고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 30,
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
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": null,
    "category": "지수와 로그",
    "tags": [
      "지수와 로그"
    ],
    "content": "$a = \\sqrt[3]{16} \\times 2^{\\frac{5}{3}}$, $b = \\log_6 18 + \\log_6 2$일 때, $\\log_2 a + 3b$의 값은? [2점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$a = 2^{\\frac{4}{3}} \\times 2^{\\frac{5}{3}} = 2^3 = 8$이므로 $\\log_2 a = 3$이다.\n$b = \\log_6 (18 \\times 2) = \\log_6 36 = 2$이다.\n따라서 $\\log_2 a + 3b = 3 + 3 \\times 2 = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수와 로그의 기본 성질을 결합해 계산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근을 지수로 고치고 로그의 덧셈을 합친다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수법칙으로 $\\log_2 a$를 구하고 로그의 합으로 $b$를 계산한다.",
    "level": "하",
    "primaryMethod": "지수법칙으로 $\\log_2 a$를 구하고 로그의 합으로 $b$를 계산한다.",
    "decisiveStep": "$a=2^3$, $b=2$를 구해 $\\log_2 a + 3b = 9$를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수",
        "로그"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "",
    "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-005",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": null,
    "category": "지수함수",
    "tags": [
      "지수함수"
    ],
    "content": "지수함수 $y = 2^{3x-1}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 함수 $y = 32 \\times 8^x - 5$의 그래프와 일치하였다. $m - 2n$의 값은? [2점]",
    "choices": [
      "$8$",
      "$6$",
      "$4$",
      "$-6$",
      "$-8$"
    ],
    "answer": "①",
    "solution": "평행이동한 그래프의 식은 $y = 2^{3(x-m)-1} + n = 2^{-3m-1} \\cdot 8^x + n$이다.\n이를 $y = 32 \\times 8^x - 5$와 비교하면 $n = -5$이고 $2^{-3m-1} = 2^5$에서 $-3m - 1 = 5$, 즉 $m = -2$이다.\n따라서 $m - 2n = -2 - 2(-5) = 8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 평행이동을 계수 비교로 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 식의 밑과 지수를 정리해 계수를 비교한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 식 $2^{-3m-1}\\cdot 8^x + n$을 비교해 $m, n$을 구한다.",
    "level": "하",
    "primaryMethod": "평행이동 식 $2^{-3m-1}\\cdot 8^x + n$을 비교해 $m, n$을 구한다.",
    "decisiveStep": "$-3m-1=5$에서 $m=-2$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "평행이동"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-014"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": null,
    "category": "삼각함수",
    "tags": [
      "삼각함수"
    ],
    "content": "$\\pi < \\theta < \\dfrac{3}{2}\\pi$이고 $\\cos\\theta = -\\dfrac{5}{13}$일 때, $\\sin\\theta + \\tan\\theta$의 값은? [2점]",
    "choices": [
      "$-\\dfrac{96}{65}$",
      "$-\\dfrac{36}{65}$",
      "$\\dfrac{36}{65}$",
      "$\\dfrac{64}{65}$",
      "$\\dfrac{96}{65}$"
    ],
    "answer": "⑤",
    "solution": "$\\sin^2\\theta = 1 - \\cos^2\\theta = 1 - \\dfrac{25}{169} = \\dfrac{144}{169}$이고, $\\theta$가 제$3$사분면의 각이므로 $\\sin\\theta = -\\dfrac{12}{13}$이다.\n따라서 $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{-12/13}{-5/13} = \\dfrac{12}{5}$이다.\n그러므로 $\\sin\\theta + \\tan\\theta = -\\dfrac{12}{13} + \\dfrac{12}{5} = \\dfrac{96}{65}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 상호관계와 사분면 부호를 이용하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제3사분면에서 $\\sin\\theta < 0$, $\\tan\\theta > 0$임을 적용한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin^2\\theta+\\cos^2\\theta=1$과 $\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$를 이용한다.",
    "level": "하",
    "primaryMethod": "$\\sin^2\\theta+\\cos^2\\theta=1$과 $\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$를 이용한다.",
    "decisiveStep": "제3사분면 부호를 반영해 $\\sin\\theta=-\\frac{12}{13}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "사분면"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각함수"
      ],
      "condition": [
        "사분면"
      ]
    },
    "hold": "",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
    "rpmPrimaryRecordId": "H2-M1-RPM-032",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": null,
    "category": "등차수열",
    "tags": [
      "등차수열"
    ],
    "content": "등차수열 $\\{a_n\\}$에 대하여 $a_3 + a_7 = 28$, $a_5 - a_2 = 12$일 때, $a_{10}$의 값은? [2.5점]",
    "choices": [
      "$30$",
      "$34$",
      "$38$",
      "$42$",
      "$46$"
    ],
    "answer": "②",
    "solution": "등차중항의 성질에 의하여 $a_3 + a_7 = 2a_5 = 28$이므로 $a_5 = 14$이다.\n공차를 $d$라 하면 $a_5 - a_2 = 3d = 12$이므로 $d = 4$이다.\n따라서 $a_{10} = a_5 + 5d = 14 + 20 = 34$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항과 공차의 관계를 이용하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_3+a_7=2a_5$로 $a_5$를 구하고 $3d=12$로 공차를 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차중항과 두 항의 차를 이용해 $a_{10}$을 구한다.",
    "level": "하",
    "primaryMethod": "등차중항과 두 항의 차를 이용해 $a_{10}$을 구한다.",
    "decisiveStep": "$a_5=14$, $d=4$를 구해 $a_{10}=34$를 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차수열의 일반항"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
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
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_115",
    "rpmPrimaryRecordId": "H2-M1-RPM-049",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": null,
    "category": "등비수열",
    "tags": [
      "등비수열"
    ],
    "content": "공비가 양수인 등비수열 $\\{a_n\\}$이 $a_2 + a_4 = 30$, $a_3 + a_5 = 90$을 만족시킬 때, $a_6$의 값은? [2.5점]",
    "choices": [
      "$81$",
      "$162$",
      "$216$",
      "$243$",
      "$729$"
    ],
    "answer": "④",
    "solution": "등비수열 $\\{a_n\\}$의 공비를 $r$이라 하면 $a_3 + a_5 = r(a_2 + a_4)$이므로 $90 = 30r$, 즉 $r = 3$이다.\n$a_2(1 + r^2) = 30$에서 $10a_2 = 30$이므로 $a_2 = 3$이고 $a_1 = 1$이다.\n따라서 $a_6 = a_1 r^5 = 1 \\times 3^5 = 243$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 이웃한 두 항의 합 관계로 공비를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 식의 비로 공비 $r=3$을 구하고 $a_6$을 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_3+a_5=r(a_2+a_4)$를 이용해 공비와 첫째항을 구한다.",
    "level": "하",
    "primaryMethod": "$a_3+a_5=r(a_2+a_4)$를 이용해 공비와 첫째항을 구한다.",
    "decisiveStep": "$r=3$과 $a_2=3$을 구해 $a_6=243$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비수열의 일반항"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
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
    "templateKey": "TPL_H22A_06_GEOMETRIC_SEQUENCE_118",
    "rpmPrimaryRecordId": "H2-M1-RPM-052",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": null,
    "category": "수열의 합",
    "tags": [
      "수열의 합"
    ],
    "content": "두 수열 $\\{a_n\\}, \\{b_n\\}$에 대하여 $\\displaystyle\\sum_{k=1}^{8}(a_k + 2b_k) = 40$, $\\displaystyle\\sum_{k=1}^{8}(2a_k - b_k) = 5$일 때, $\\displaystyle\\sum_{k=1}^{8}(a_k - b_k)$의 값은? [2.5점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$0$",
      "$3$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$A = \\displaystyle\\sum_{k=1}^{8} a_k$, $B = \\displaystyle\\sum_{k=1}^{8} b_k$라 하면\n$A + 2B = 40$, $2A - B = 5$이다.\n두 번째 식에 $2$를 곱하여 첫 번째 식과 더하면 $5A = 50$이므로 $A = 10$, $B = 15$이다.\n따라서 $\\displaystyle\\sum_{k=1}^{8}(a_k - b_k) = A - B = 10 - 15 = -5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마의 선형성과 연립일차방정식을 결합한 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 합을 $A, B$로 치환해 연립방정식을 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시그마의 성질로 연립일차방정식을 세워 $\\sum a_k, \\sum b_k$를 구한다.",
    "level": "중하",
    "primaryMethod": "시그마의 성질로 연립일차방정식을 세워 $\\sum a_k, \\sum b_k$를 구한다.",
    "decisiveStep": "$A=10, B=15$를 구해 $A-B=-5$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호",
      "l4": "시그마의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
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
        "수열의합"
      ],
      "condition": []
    },
    "hold": "",
    "templateKey": "TPL_H22A_07_SIGMA_NOTATION_124",
    "rpmPrimaryRecordId": "H2-M1-RPM-058",
    "problemTypeKey": "PT_H22A_07_SIGMA_NOTATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": null,
    "category": "수열의 귀납적 정의",
    "tags": [
      "수열의 귀납적 정의"
    ],
    "content": "수열 $\\{a_n\\}$은 $a_1 = 2$이고, 모든 자연수 $n$에 대하여\n$$a_{n+1} = (-1)^n a_n + 3$$\n을 만족시킨다. $a_{25} + a_{26}$의 값은? [2.5점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "점화식에 $n = 1, 2, 3, 4$를 차례로 대입하면\n$a_1 = 2$, $a_2 = -2 + 3 = 1$, $a_3 = 1 + 3 = 4$, $a_4 = -4 + 3 = -1$, $a_5 = -1 + 3 = 2$이다.\n즉 수열 $\\{a_n\\}$은 주기 $4$로 $2, 1, 4, -1$이 반복된다.\n$25 = 4 \\times 6 + 1$이므로 $a_{25} = a_1 = 2$, $a_{26} = a_2 = 1$이다.\n따라서 $a_{25} + a_{26} = 2 + 1 = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수열의 귀납적 정의에서 주기성을 찾는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "처음 몇 항을 구해 주기 $4$를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항을 차례로 나열해 주기 $4$를 파악하고 $a_{25}+a_{26}$을 구한다.",
    "level": "중하",
    "primaryMethod": "항을 차례로 나열해 주기 $4$를 파악하고 $a_{25}+a_{26}$을 구한다.",
    "decisiveStep": "$a_5 = a_1 = 2$임을 확인해 주기 $4$를 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "점화식과 주기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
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
        "수열"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-063"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-SEQUENCE_TERM",
    "conceptClusterKey": null,
    "category": "등차수열과 등비수열",
    "tags": [
      "등차수열과 등비수열"
    ],
    "content": "서로 다른 두 양수 $a, b$가 다음 조건을 만족시킬 때, $a^2 + b^2$의 값은? [3점]<br><br>&lt;조건&gt;<br>(가) 세 수 $a, 4, b$는 이 순서대로 등차수열을 이룬다.<br>(나) 세 수 $a, b, 18$은 이 순서대로 등비수열을 이룬다.",
    "choices": [
      "$34$",
      "$40$",
      "$44$",
      "$50$",
      "$58$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 등차중항에 의해 $a + b = 8$, 즉 $b = 8 - a$이다.\n조건 (나)에서 등비중항에 의해 $b^2 = 18a$이므로 $(8 - a)^2 = 18a$이다.\n$a^2 - 34a + 64 = (a - 2)(a - 32) = 0$이므로 $a = 2$ 또는 $a = 32$이다.\n$b > 0$이어야 하므로 $a = 2, b = 6$이다. 따라서 $a^2 + b^2 = 2^2 + 6^2 = 40$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항과 등비중항을 연립해 두 양수를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양수 조건으로 유일한 해 $(2, 6)$을 선택한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차중항과 등비중항 식을 연립하고 양수 조건을 적용한다.",
    "level": "중",
    "primaryMethod": "등차중항과 등비중항 식을 연립하고 양수 조건을 적용한다.",
    "decisiveStep": "$a=32$일 때 $b=-24<0$이므로 $a=2, b=6$을 택하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등차중항과 등비중항"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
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
        "등비중항"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "templateKey": "TPL_H22A_06_SEQUENCE_APPLICATION_121",
    "rpmPrimaryRecordId": "H2-M1-RPM-055",
    "problemTypeKey": "PT_H22A_06_SEQUENCE_APPLICATION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": null,
    "category": "수열의 합",
    "tags": [
      "수열의 합"
    ],
    "content": "$\\displaystyle\\sum_{k=3}^{n}(4k - 2) = 280$을 만족시키는 자연수 $n$ ($n \\ge 3$)의 값은? [3점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$\\displaystyle\\sum_{k=1}^{n}(4k - 2) = 4 \\cdot \\dfrac{n(n+1)}{2} - 2n = 2n^2$이다.\n$k = 1, 2$일 때의 항의 합은 $2 + 6 = 8$이므로 $\\displaystyle\\sum_{k=3}^{n}(4k - 2) = 2n^2 - 8$이다.\n$2n^2 - 8 = 280$에서 $n^2 = 144$이고 $n$은 자연수이므로 $n = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시작 인덱스가 $k=3$인 등차수열의 합 방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$k=1$부터 $n$까지의 합에서 $k=1, 2$항을 빼고 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sum_{k=1}^n(4k-2)=2n^2$에서 첫 두 항을 빼 방정식을 세운다.",
    "level": "중",
    "primaryMethod": "$\\sum_{k=1}^n(4k-2)=2n^2$에서 첫 두 항을 빼 방정식을 세운다.",
    "decisiveStep": "$2n^2 - 8 = 280$에서 $n = 12$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "자연수의 거듭제곱의 합",
      "l4": "거듭제곱의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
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
        "수열의합"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_117",
    "rpmPrimaryRecordId": "H2-M1-RPM-051",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": null,
    "category": "등비수열",
    "tags": [
      "등비수열"
    ],
    "content": "모든 항이 실수인 등비수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $\\dfrac{S_6}{S_3} = 28$일 때, $\\dfrac{a_5}{a_1}$의 값은? [3점]",
    "choices": [
      "$9$",
      "$27$",
      "$81$",
      "$243$",
      "$729$"
    ],
    "answer": "③",
    "solution": "공비 $r = 1$이면 $\\dfrac{S_6}{S_3} = 2$가 되어 모순이므로 $r \\ne 1$이다.\n$\\dfrac{S_6}{S_3} = \\dfrac{r^6 - 1}{r^3 - 1} = r^3 + 1 = 28$이므로 $r^3 = 27$, 즉 $r = 3$이다.\n따라서 $\\dfrac{a_5}{a_1} = r^4 = 3^4 = 81$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 합 비를 인수분해해 공비를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$r^6-1=(r^3-1)(r^3+1)$로 공비 $r=3$을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{S_6}{S_3}=r^3+1$을 이용해 공비 $r=3$을 구한 뒤 $r^4$을 계산한다.",
    "level": "중",
    "primaryMethod": "$\\frac{S_6}{S_3}=r^3+1$을 이용해 공비 $r=3$을 구한 뒤 $r^4$을 계산한다.",
    "decisiveStep": "$r^3=27$에서 실수 공비 $r=3$을 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비수열의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열",
        "합"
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
    "templateKey": "TPL_H22A_06_GEOMETRIC_SEQUENCE_120",
    "rpmPrimaryRecordId": "H2-M1-RPM-054",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": null,
    "category": "수열의 합",
    "tags": [
      "수열의 합"
    ],
    "content": "$\\displaystyle\\sum_{k=1}^{19} \\dfrac{2}{(2k-1)(2k+1)} = \\dfrac{q}{p}$일 때, $p + q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.) [3점]",
    "choices": [
      "$75$",
      "$77$",
      "$79$",
      "$81$",
      "$83$"
    ],
    "answer": "②",
    "solution": "부분분수 분해에 의하여 $\\dfrac{2}{(2k-1)(2k+1)} = \\dfrac{1}{2k-1} - \\dfrac{1}{2k+1}$이다.\n따라서 구하는 합은\n$\\left(1 - \\dfrac{1}{3}\\right) + \\left(\\dfrac{1}{3} - \\dfrac{1}{5}\\right) + \\cdots + \\left(\\dfrac{1}{37} - \\dfrac{1}{39}\\right) = 1 - \\dfrac{1}{39} = \\dfrac{38}{39}$이다.\n$38$과 $39$는 서로소이므로 $p = 39, q = 38$이고, $p + q = 77$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분분수 분해를 이용한 망원급수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이웃한 항이 소거되어 처음과 끝 항만 남는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분분수 공식으로 항을 분리해 망원소거한다.",
    "level": "중",
    "primaryMethod": "부분분수 공식으로 항을 분리해 망원소거한다.",
    "decisiveStep": "$1 - \\frac{1}{39} = \\frac{38}{39}$로 기약분수를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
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
        "부분분수"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "templateKey": "TPL_H22A_07_SEQUENCE_SUM_126",
    "rpmPrimaryRecordId": "H2-M1-RPM-060",
    "problemTypeKey": "PT_H22A_07_SEQUENCE_SUM"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": null,
    "category": "호도법과 부채꼴",
    "tags": [
      "호도법과 부채꼴"
    ],
    "content": "<p>아래 풀이는 반지름의 길이가 $3$인 두 원 $\\mathrm{O, O'}$이 서로의 중심을 지날 때, 두 원의 교점을 $\\mathrm{P, Q}$라 하고 두 원이 겹쳐진 부분의 넓이를 구하는 과정이다.</p><svg viewBox=\"0 0 260 155\" width=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"100\" cy=\"78\" r=\"46\" fill=\"rgba(59,130,246,0.06)\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><circle cx=\"146\" cy=\"78\" r=\"46\" fill=\"rgba(59,130,246,0.06)\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><line x1=\"100\" y1=\"78\" x2=\"146\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"1.3\" stroke-dasharray=\"3,2\"/><line x1=\"100\" y1=\"78\" x2=\"123\" y2=\"38\" stroke=\"#1e293b\" stroke-width=\"1.3\"/><line x1=\"146\" y1=\"78\" x2=\"123\" y2=\"38\" stroke=\"#1e293b\" stroke-width=\"1.3\"/><line x1=\"100\" y1=\"78\" x2=\"123\" y2=\"118\" stroke=\"#1e293b\" stroke-width=\"1.3\"/><circle cx=\"100\" cy=\"78\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"146\" cy=\"78\" r=\"2.2\" fill=\"#1e293b\"/><text x=\"86\" y=\"82\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"151\" y=\"82\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">O'</text><text x=\"119\" y=\"31\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">P</text><text x=\"119\" y=\"133\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">Q</text></svg><div class=\"box-content\">&lt;풀이&gt;<br>(가) $\\overline{\\mathrm{PO}} = \\overline{\\mathrm{OO'}} = \\overline{\\mathrm{O'P}} = 3$이므로 삼각형 $\\mathrm{POO'}$은 정삼각형이다.<br>(나) 따라서 $\\angle\\mathrm{POO'} = 60^\\circ$이고 $\\angle\\mathrm{POQ} = 120^\\circ = \\dfrac{2\\pi}{3}$이다.<br>(다) 부채꼴 $\\mathrm{OPQ}$의 넓이는 $\\dfrac{1}{2} \\times 3^2 \\times \\dfrac{2\\pi}{3} = 3\\pi$이다.<br>(라) 삼각형 $\\mathrm{OPQ}$의 넓이는 $\\dfrac{1}{2} \\times 3 \\times 3 \\times \\sin 120^\\circ = \\dfrac{9\\sqrt{3}}{4}$이다.<br>(마) 따라서 두 원이 겹쳐진 부분의 넓이는 $2 \\times 3\\pi - \\dfrac{9\\sqrt{3}}{4} = 6\\pi - \\dfrac{9\\sqrt{3}}{4}$이다.</div><br>위의 풀이 중 처음으로 틀린 부분은? [3점]",
    "choices": [
      "(가)",
      "(나)",
      "(다)",
      "(라)",
      "(마)"
    ],
    "answer": "⑤",
    "solution": "(가)~(라)는 모두 옳다. 두 원이 겹쳐진 부분의 넓이는 활꼴 $\\mathrm{PQ}$의 넓이의 $2$배이므로\n$2 \\times \\left(\\text{부채꼴 } \\mathrm{OPQ}\\text{의 넓이} - \\triangle\\mathrm{OPQ}\\text{의 넓이}\\right) = 2\\left(3\\pi - \\dfrac{9\\sqrt{3}}{4}\\right) = 6\\pi - \\dfrac{9\\sqrt{3}}{2}$이다.\n(마)에서는 $\\triangle\\mathrm{OPQ}$의 넓이를 $2$배 하지 않고 한 번만 빼서 틀렸다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "서로의 중심을 지나는 반지름 3인 두 원과 정삼각형·교점을 시각화한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "활꼴 넓이 2배 계산에서 삼각형 넓이 2배 누락 오류를 판별한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 단계의 부채꼴 넓이와 활꼴 넓이 식의 타당성을 점검한다.",
    "level": "중",
    "primaryMethod": "각 단계의 부채꼴 넓이와 활꼴 넓이 식의 타당성을 점검한다.",
    "decisiveStep": "활꼴 넓이의 2배에서 $\\triangle\\mathrm{OPQ}$의 넓이도 2배를 빼야 함을 찾는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "부채꼴의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "삼각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "넓이"
      ],
      "condition": []
    },
    "hold": "",
    "templateKey": "TPL_RADIAN_SECTOR_GEOMETRY_COMPOSITE",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": null,
    "category": "상용로그의 활용",
    "tags": [
      "상용로그의 활용"
    ],
    "content": "소리의 세기가 $I\\,(\\mathrm{W/m^2})$인 음원으로부터 $r\\,(\\mathrm{m})$만큼 떨어진 지점에서 측정된 소리의 상대적 세기 $P$(데시벨)는\n$$P = 10\\left(12 + \\log\\dfrac{I}{r^2}\\right)$$\n이다. 어떤 음원으로부터 $2\\mathrm{m}$ 떨어진 지점에서 측정된 소리의 상대적 세기가 $60$데시벨일 때, 소리의 세기가 처음의 $400$배인 음원으로부터 $4\\mathrm{m}$ 떨어진 지점에서 측정된 소리의 상대적 세기(데시벨)는? [3점]",
    "choices": [
      "$80$",
      "$82$",
      "$84$",
      "$86$",
      "$88$"
    ],
    "answer": "①",
    "solution": "처음 조건에서 $60 = 10\\left(12 + \\log\\dfrac{I}{2^2}\\right) = 10\\left(12 + \\log\\dfrac{I}{4}\\right)$이다.\n새 음원의 세기가 $400I$, 거리가 $4\\mathrm{m}$일 때 상대적 세기 $P'$은\n$P' = 10\\left(12 + \\log\\dfrac{400I}{4^2}\\right) = 10\\left(12 + \\log\\left(100 \\cdot \\dfrac{I}{4}\\right)\\right) = 10\\left(12 + \\log\\dfrac{I}{4} + 2\\right) = 60 + 20 = 80$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 실생활 식에서 두 변수가 동시에 변할 때의 값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\frac{400I}{16} = 100\\cdot\\frac{I}{4}$로 변형해 $\\log 100 = 2$를 분리한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 조건식의 $\\log$ 항을 비교해 증가량을 구한다.",
    "level": "중",
    "primaryMethod": "두 조건식의 $\\log$ 항을 비교해 증가량을 구한다.",
    "decisiveStep": "$\\log\\left(100\\cdot\\frac{I}{4}\\right) = \\log\\frac{I}{4} + 2$를 이용하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "상용로그",
      "l3": "상용로그의 활용",
      "l4": "실생활 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "로그"
      ],
      "condition": []
    },
    "hold": "",
    "templateKey": "TPL_LOG_SOUND_DISTANCE_DECIBEL",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": null,
    "category": "등비수열",
    "tags": [
      "등비수열"
    ],
    "content": "연이율 $5\\%$이고 $1$년마다 복리로 매년 초에 일정한 금액 $a$만 원씩 $10$년 동안 적립할 때, $10$년 말까지 적립금의 원리합계가 $252$만 원이었다. $a$의 값은? (단, $1.05^{10} = 1.6$으로 계산한다.) [3점]",
    "choices": [
      "$16$(만 원)",
      "$18$(만 원)",
      "$19$(만 원)",
      "$20$(만 원)",
      "$22$(만 원)"
    ],
    "answer": "④",
    "solution": "매년 초에 $a$만 원씩 적립(기수불)하므로 $10$년 말 원리합계는 첫째항이 $1.05a$, 공비가 $1.05$, 항수가 $10$인 등비수열의 합이다.\n$\\dfrac{1.05a(1.05^{10} - 1)}{1.05 - 1} = 252$에서 $1.05^{10} = 1.6$을 대입하면\n$\\dfrac{1.05a \\times 0.6}{0.05} = 12.6a = 252$이므로 $a = 20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기수불 적립금의 원리합계에서 매회 적립액을 역산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "첫째항이 $1.05a$인 등비수열의 합 공식을 세워 $a$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기수불 원리합계 공식 $\\frac{a(1+r)\\{(1+r)^n-1\\}}{r}$에 대입한다.",
    "level": "중",
    "primaryMethod": "기수불 원리합계 공식 $\\frac{a(1+r)\\{(1+r)^n-1\\}}{r}$에 대입한다.",
    "decisiveStep": "$12.6a = 252$에서 $a = 20$을 역산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "등비수열"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열",
        "합"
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
    "templateKey": "TPL_H22A_06_GEOMETRIC_SEQUENCE_120",
    "rpmPrimaryRecordId": "H2-M1-RPM-054",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": null,
    "category": "삼각방정식",
    "tags": [
      "삼각방정식"
    ],
    "content": "$0 \\le x < 2\\pi$일 때, 방정식 $\\cos x = -\\dfrac{2}{5}$의 두 근을 $\\alpha, \\beta$라 하자. $\\cos\\left(\\dfrac{\\alpha + \\beta}{2} + \\dfrac{\\pi}{6}\\right)$의 값은? [3점]",
    "choices": [
      "$-1$",
      "$-\\dfrac{\\sqrt{21}}{5}$",
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "③",
    "solution": "함수 $y = \\cos x$의 그래프는 $0 \\le x < 2\\pi$에서 직선 $x = \\pi$에 대하여 대칭이므로 $\\cos x = -\\dfrac{2}{5}$의 두 근 $\\alpha, \\beta$의 평균은 $\\pi$이다.\n즉 $\\dfrac{\\alpha + \\beta}{2} = \\pi$이다.\n따라서 $\\cos\\left(\\dfrac{\\alpha + \\beta}{2} + \\dfrac{\\pi}{6}\\right) = \\cos\\left(\\pi + \\dfrac{\\pi}{6}\\right) = -\\cos\\dfrac{\\pi}{6} = -\\dfrac{\\sqrt{3}}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인 함수 그래프의 대칭성으로 두 근의 합을 구해 각변환하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=\\pi$ 대칭성을 이용해 $\\frac{\\alpha+\\beta}{2}=\\pi$를 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인 그래프의 $x=\\pi$ 대칭성을 이용해 식의 값을 구한다.",
    "level": "중",
    "primaryMethod": "코사인 그래프의 $x=\\pi$ 대칭성을 이용해 식의 값을 구한다.",
    "decisiveStep": "$\\alpha+\\beta=2\\pi$를 구해 $\\cos(\\pi+\\frac{\\pi}{6})$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "그래프의 대칭성"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [
      "H15-M1-06-TRIGONOMETRIC_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "삼각방정식",
        "그래프"
      ],
      "goal": [
        "값"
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
    "templateKey": "TPL_TRIGONOMETRIC_SYMMETRIC_EXPRESSION_EVALUATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-033",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "conceptClusterKey": null,
    "category": "삼각부등식",
    "tags": [
      "삼각부등식"
    ],
    "content": "모든 실수 $x$에 대하여 이차부등식\n$$x^2 - (2\\sqrt{2}\\cos\\theta)x + 1 > 0$$\n이 성립하도록 하는 $\\theta$ ($0 \\le \\theta \\le 2\\pi$)의 값의 범위가 $a < \\theta < b$ 또는 $c < \\theta < d$일 때, $(b - a) + (d - c)$의 값은? [3점]",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2\\pi}{3}$",
      "$\\dfrac{3\\pi}{4}$",
      "$\\pi$"
    ],
    "answer": "⑤",
    "solution": "모든 실수 $x$에 대해 이차부등식이 성립하려면 판별식 $D < 0$이어야 한다.\n$\\dfrac{D}{4} = 2\\cos^2\\theta - 1 < 0 \\implies -\\dfrac{\\sqrt{2}}{2} < \\cos\\theta < \\dfrac{\\sqrt{2}}{2}$이다.\n$0 \\le \\theta \\le 2\\pi$에서 이를 만족시키는 범위는 $\\dfrac{\\pi}{4} < \\theta < \\dfrac{3\\pi}{4}$ 또는 $\\dfrac{5\\pi}{4} < \\theta < \\dfrac{7\\pi}{4}$이다.\n따라서 $(b - a) + (d - c) = \\dfrac{\\pi}{2} + \\dfrac{\\pi}{2} = \\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식의 판별식과 $[0, 2\\pi]$에서의 삼각부등식을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\cos^2\\theta < \\frac{1}{2}$의 두 구간 길이를 구해 더한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 $D<0$ 조건을 삼각부등식으로 바꾸어 구간의 길이를 구한다.",
    "level": "중",
    "primaryMethod": "판별식 $D<0$ 조건을 삼각부등식으로 바꾸어 구간의 길이를 구한다.",
    "decisiveStep": "$0\\le\\theta\\le 2\\pi$에서 $\\frac{\\pi}{4}<\\theta<\\frac{3\\pi}{4}$와 $\\frac{5\\pi}{4}<\\theta<\\frac{7\\pi}{4}$를 찾는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "판별식과 삼각부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각부등식",
        "이차부등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "삼각부등식",
        "판별식"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "",
    "templateKey": "TPL_TRIGONOMETRIC_INEQUALITY_INTERVAL_SOLVE",
    "rpmPrimaryRecordId": "H2-M1-RPM-036",
    "problemTypeKey": "PT_TRIGONOMETRIC_INEQUALITY"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": null,
    "category": "삼각함수와 수열",
    "tags": [
      "삼각함수와 수열"
    ],
    "content": "수열 $\\{a_n\\}$에서 $a_n = 2 + (-1)^n$일 때, 좌표평면 위의 점 $\\mathrm{P}_n$을\n$$\\mathrm{P}_n\\left(a_n\\cos\\dfrac{n\\pi}{3},\\ a_n\\sin\\dfrac{n\\pi}{3}\\right)$$\n이라 하자. 두 점 $\\mathrm{P}_{2019}$와 $\\mathrm{P}_{2020}$ 사이의 거리는? [3.5점]",
    "choices": [
      "$\\sqrt{5}$",
      "$\\sqrt{7}$",
      "$3$",
      "$\\sqrt{11}$",
      "$\\sqrt{13}$"
    ],
    "answer": "②",
    "solution": "$n = 2019$는 홀수이므로 $a_{2019} = 2 - 1 = 1$이고, $\\dfrac{2019\\pi}{3} = 673\\pi$이므로 $\\mathrm{P}_{2019} = (-1, 0)$이다.\n$n = 2020$은 짝수이므로 $a_{2020} = 2 + 1 = 3$이고, $\\dfrac{2020\\pi}{3} = 672\\pi + \\dfrac{4\\pi}{3}$이므로 $\\mathrm{P}_{2020} = \\left(-\\dfrac{3}{2}, -\\dfrac{3\\sqrt{3}}{2}\\right)$이다.\n따라서 두 점 사이의 거리는 $\\sqrt{\\left(-1 + \\dfrac{3}{2}\\right)^2 + \\left(0 + \\dfrac{3\\sqrt{3}}{2}\\right)^2} = \\sqrt{\\dfrac{1}{4} + \\dfrac{27}{4}} = \\sqrt{7}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 주기성과 수열의 홀짝성을 결합해 두 점 사이 거리를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각각의 극좌표 각도를 동경으로 환원해 직교좌표를 구한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀짝성에 따른 $a_n$과 삼각함수의 주기성으로 두 점의 좌표를 구한다.",
    "level": "중상",
    "primaryMethod": "홀짝성에 따른 $a_n$과 삼각함수의 주기성으로 두 점의 좌표를 구한다.",
    "decisiveStep": "$\\mathrm{P}_{2019}(-1,0)$과 $\\mathrm{P}_{2020}(-\\frac{3}{2}, -\\frac{3\\sqrt{3}}{2})$의 거리를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 성질",
      "l4": "주기성과 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열",
        "좌표"
      ],
      "goal": [
        "거리"
      ],
      "method": [
        "삼각함수",
        "주기"
      ],
      "condition": []
    },
    "hold": "",
    "templateKey": "TPL_COTERMINAL_ANGLES_SYMMETRY_SYSTEM",
    "rpmPrimaryRecordId": "H2-M1-RPM-029",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": null,
    "category": "등차수열",
    "tags": [
      "등차수열"
    ],
    "content": "두 등차수열 $\\{a_n\\}, \\{b_n\\}$에 대하여 $a_3 + b_3 = 7$, $\\displaystyle\\sum_{k=1}^{11}(a_k + b_k) = 165$일 때, $a_9 + b_9$의 값은? [3.5점]",
    "choices": [
      "$19$",
      "$21$",
      "$22$",
      "$23$",
      "$25$"
    ],
    "answer": "④",
    "solution": "수열 $c_n = a_n + b_n$도 등차수열이므로 첫째항부터 제$11$항까지의 합은 $11c_6 = 165$, 즉 $c_6 = 15$이다.\n$c_3, c_6, c_9$가 이 순서대로 등차수열을 이루므로 $c_3 + c_9 = 2c_6 = 30$이다.\n따라서 $c_9 = 30 - 7 = 23$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 등차수열의 합 수열이 등차수열임을 이용하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭항의 합 성질 $c_3+c_9=2c_6$을 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$c_n=a_n+b_n$의 등차수열 성질과 중앙항 $c_6$을 이용한다.",
    "level": "중",
    "primaryMethod": "$c_n=a_n+b_n$의 등차수열 성질과 중앙항 $c_6$을 이용한다.",
    "decisiveStep": "$\\sum_{k=1}^{11} c_k = 11c_6$에서 $c_6=15$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "등차수열의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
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
        "등차중항"
      ],
      "condition": []
    },
    "hold": "",
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_117",
    "rpmPrimaryRecordId": "H2-M1-RPM-051",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": null,
    "category": "거듭제곱근",
    "tags": [
      "거듭제곱근"
    ],
    "content": "$10$ 이하의 자연수 $n$에 대하여 $n^2 - 7n + 10$의 세제곱근 중 실수인 것의 개수를 $f(n)$, 네제곱근 중 실수인 것의 개수를 $g(n)$이라 하자. $f(n) \\le g(n)$을 만족시키는 모든 자연수 $n$의 값의 합은? [3.5점]",
    "choices": [
      "$48$",
      "$50$",
      "$52$",
      "$53$",
      "$55$"
    ],
    "answer": "①",
    "solution": "실수의 세제곱근 중 실수인 것은 항상 $1$개이므로 모든 $n$에 대하여 $f(n) = 1$이다.\n$n^2 - 7n + 10 = (n - 2)(n - 5)$에서 네제곱근 중 실수인 것의 개수 $g(n)$은 음수일 때 $0$개, $0$일 때 $1$개, 양수일 때 $2$개이다.\n따라서 $f(n) \\le g(n)$이려면 $(n - 2)(n - 5) \\ge 0$이어야 하므로 $10$ 이하의 자연수 중 $n = 3, 4$를 제외한 $1, 2, 5, 6, 7, 8, 9, 10$이 조건을 만족시킨다.\n구하는 합은 $(1 + 2 + \\cdots + 10) - (3 + 4) = 55 - 7 = 48$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 실수 개수 판정과 이차부등식을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 $1 \\le g(n)$이 $n^2-7n+10 \\ge 0$과 동치임을 이용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 제곱근과 짝수 제곱근의 실수 개수 조건을 비교한다.",
    "level": "중",
    "primaryMethod": "홀수 제곱근과 짝수 제곱근의 실수 개수 조건을 비교한다.",
    "decisiveStep": "$n=2, 5$일 때 $g(n)=1$이므로 등호 조건에 포함됨을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수인 거듭제곱근의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "자연수",
        "거듭제곱근"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "거듭제곱근",
        "부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
    "rpmPrimaryRecordId": "H2-M1-RPM-002",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": null,
    "category": "사인법칙",
    "tags": [
      "사인법칙"
    ],
    "content": "<p>그림과 같은 사각형 $\\mathrm{ABCD}$에서 삼각형 $\\mathrm{ABD}$의 외접원의 반지름의 길이 $R_1$과 삼각형 $\\mathrm{BCD}$의 외접원의 반지름의 길이 $R_2$의 비가 $R_1 : R_2 = 2 : 3$이다. $\\sin\\mathrm{A} = \\dfrac{1}{2}$일 때, $\\sin\\mathrm{C}$의 값은? [3.5점]</p><svg viewBox=\"0 0 250 165\" width=\"230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"60,40 35,120 140,135 205,60\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.7\"/><line x1=\"35\" y1=\"120\" x2=\"205\" y2=\"60\" stroke=\"#dc2626\" stroke-width=\"1.4\" stroke-dasharray=\"4,2\"/><text x=\"53\" y=\"33\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"22\" y=\"127\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"142\" y=\"150\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"210\" y=\"60\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">D</text></svg>",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "③",
    "solution": "삼각형 $\\mathrm{ABD}$와 삼각형 $\\mathrm{BCD}$에서 공통변 $\\mathrm{BD}$에 사인법칙을 적용하면\n$\\overline{\\mathrm{BD}} = 2R_1 \\sin\\mathrm{A} = 2R_2 \\sin\\mathrm{C}$이다.\n따라서 $\\dfrac{\\sin\\mathrm{C}}{\\sin\\mathrm{A}} = \\dfrac{R_1}{R_2} = \\dfrac{2}{3}$이므로 $\\sin\\mathrm{C} = \\dfrac{2}{3} \\times \\dfrac{1}{2} = \\dfrac{1}{3}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "대각선 BD를 공유하는 사각형 ABCD의 기하 구성을 시각화한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통 대각선 BD에 두 삼각형의 사인법칙을 등치시킨다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 삼각형의 공통변 $\\mathrm{BD}$를 이용해 $R_1\\sin A = R_2\\sin C$를 세운다.",
    "level": "중",
    "primaryMethod": "두 삼각형의 공통변 $\\mathrm{BD}$를 이용해 $R_1\\sin A = R_2\\sin C$를 세운다.",
    "decisiveStep": "$\\frac{\\sin C}{\\sin A} = \\frac{R_1}{R_2}$ 비례식을 세우는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "외접원의 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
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
        "값"
      ],
      "method": [
        "사인법칙"
      ],
      "condition": []
    },
    "hold": "",
    "templateKey": "TPL_H22A_05_SINE_LAW_109",
    "rpmPrimaryRecordId": "H2-M1-RPM-043",
    "problemTypeKey": "PT_H22A_05_SINE_LAW"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": null,
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수의 그래프"
    ],
    "content": "명제 ‘$0 \\le a \\le 2\\pi$인 실수 $a$에 대하여 $x$에 대한 방정식 $x = \\cos(x + a)$를 만족시키는 실수 $x$는 오직 $1$개 존재한다.’는 참이라고 한다. 방정식 $x = \\cos(x + a)$를 만족시키는 실수 $x$를 $f(a)$라 할 때, 함수 $f(a)$가 최댓값을 갖는 $a$의 값을 $\\alpha$, 최솟값을 갖는 $a$의 값을 $\\beta$라 하자. $\\dfrac{12(\\alpha + \\beta)}{\\pi}$의 값은? [3.5점]",
    "choices": [
      "$24$",
      "$28$",
      "$32$",
      "$36$",
      "$40$"
    ],
    "answer": "④",
    "solution": "$f(a) = \\cos(f(a) + a)$이므로 모든 $a$에 대하여 $-1 \\le f(a) \\le 1$이다.\n$f(a) = 1$이 되려면 $\\cos(1 + a) = 1$이어야 하며, $1 \\le 1 + a \\le 1 + 2\\pi$에서 $1 + a = 2\\pi$, 즉 $\\alpha = 2\\pi - 1$이다.\n$f(a) = -1$이 되려면 $\\cos(-1 + a) = -1$이어야 하며, $-1 \\le -1 + a \\le 2\\pi - 1$에서 $-1 + a = \\pi$, 즉 $\\beta = \\pi + 1$이다.\n따라서 $\\alpha + \\beta = 3\\pi$이므로 $\\dfrac{12(\\alpha + \\beta)}{\\pi} = 36$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인의 치역 $[-1, 1]$을 이용해 암묵적 함수 $f(a)$의 극값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$f(a)=1$과 $f(a)=-1$을 만족하는 $a$가 $[0, 2\\pi]$에 존재함을 보인다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값의 최댓값 $1$, 최솟값 $-1$을 대입해 역으로 $a$의 값을 구한다.",
    "level": "상",
    "primaryMethod": "함숫값의 최댓값 $1$, 최솟값 $-1$을 대입해 역으로 $a$의 값을 구한다.",
    "decisiveStep": "$\\alpha = 2\\pi - 1$, $\\beta = \\pi + 1$에서 상수항 $1$이 소거되어 $3\\pi$가 됨을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 최대·최소",
      "l4": "삼각함수의 치역"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "방정식",
        "함수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각함수",
        "최댓값"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "",
    "templateKey": "TPL_TRIGONOMETRIC_EQUATION_BASIC_ROOTS",
    "rpmPrimaryRecordId": "H2-M1-RPM-042",
    "problemTypeKey": "PT_TRIGONOMETRIC_EQUATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": null,
    "category": "수학적 귀납법",
    "tags": [
      "수학적 귀납법"
    ],
    "content": "다음은 모든 자연수 $n$에 대하여\n$$\\dfrac{2}{3} + \\dfrac{4}{3^2} + \\dfrac{6}{3^3} + \\cdots + \\dfrac{2n}{3^n} = \\dfrac{3}{2} - \\dfrac{2n+3}{2\\cdot 3^n} \\quad \\cdots\\cdots (*)$$\n이 성립함을 수학적 귀납법으로 증명한 것이다.<div class=\"box-content\">(1) $n=1$일 때, $($좌변$) = \\dfrac{2}{3}$, $($우변$) = \\dfrac{3}{2} - \\dfrac{5}{6} = \\dfrac{2}{3}$이므로 $(*)$이 성립한다.<br>(2) $n=k$일 때, $(*)$이 성립한다고 가정하면<br>$\\dfrac{2}{3} + \\dfrac{4}{3^2} + \\cdots + \\dfrac{2k}{3^k} = \\dfrac{3}{2} - \\dfrac{2k+3}{2\\cdot 3^k}$이다.<br>양변에 $\\dfrac{2(k+1)}{3^{k+1}}$을 더하여 정리하면<br>$\\dfrac{2}{3} + \\dfrac{4}{3^2} + \\cdots + \\dfrac{2k}{3^k} + \\dfrac{2(k+1)}{3^{k+1}}$<br>$= \\dfrac{3}{2} - \\dfrac{1}{2\\cdot 3^k}\\left\\{(2k+3) - \\fbox{ (가) }\\right\\}$<br>$= \\dfrac{3}{2} - \\dfrac{\\fbox{ (나) }}{2\\cdot 3^{k+1}}$<br>따라서 $n=k+1$일 때도 $(*)$이 성립한다.</div><br>위의 (가), (나)에 알맞은 식을 각각 $f(k), g(k)$라 할 때, $f(2) \\times g(3)$의 값은? [3.5점]",
    "choices": [
      "$44$",
      "$48$",
      "$52$",
      "$56$",
      "$60$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{2(k+1)}{3^{k+1}} = \\dfrac{1}{2\\cdot 3^k} \\cdot \\dfrac{4(k+1)}{3}$이므로 $\\text{(가)} = f(k) = \\dfrac{4(k+1)}{3}$이다.\n통분하면 $3(2k+3) - 4(k+1) = 6k + 9 - 4k - 4 = 2k + 5$이므로 $\\text{(나)} = g(k) = 2k + 5$이다.\n따라서 $f(2) = \\dfrac{4 \\times 3}{3} = 4$, $g(3) = 2 \\times 3 + 5 = 11$이므로 $f(2) \\times g(3) = 4 \\times 11 = 44$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 귀납법 증명의 빈칸 추론 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통인수 $-\\frac{1}{2\\cdot 3^k}$로 묶어 $f(k), g(k)$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등식 양변에 $n=k+1$번째 항을 더한 뒤 공통인수로 묶어 정리한다.",
    "level": "중",
    "primaryMethod": "등식 양변에 $n=k+1$번째 항을 더한 뒤 공통인수로 묶어 정리한다.",
    "decisiveStep": "$f(k)=\\frac{4(k+1)}{3}$과 $g(k)=2k+5$를 정확히 도출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "등식의 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열",
        "방정식"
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
    "hold": "",
    "templateKey": "TPL_H22A_08_MATHEMATICAL_INDUCTION_131",
    "rpmPrimaryRecordId": "H2-M1-RPM-065",
    "problemTypeKey": "PT_H22A_08_MATHEMATICAL_INDUCTION"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": null,
    "category": "수열의 합",
    "tags": [
      "수열의 합"
    ],
    "content": "자연수 $n$에 대하여 좌표평면 위의 두 점 $\\mathrm{A}_n(3n, 2\\sqrt{n})$, $\\mathrm{B}_n(3n, 4\\sqrt{n})$과 원점 $\\mathrm{O}$를 꼭짓점으로 하는 삼각형 $\\mathrm{A}_n\\mathrm{OB}_n$의 무게중심을 $\\mathrm{G}_n$, 선분 $\\mathrm{OG}_n$의 길이를 $a_n$이라 하자. $m \\le a_n < m+1$을 만족시키는 정수 $m$에 대하여 $b_n = a_n - m$이라 할 때, $\\displaystyle\\sum_{k=1}^{99} \\dfrac{b_k}{\\sqrt{k}}$의 값은? [4점]",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "무게중심 $\\mathrm{G}_n$의 좌표는 $\\left(\\dfrac{0 + 3n + 3n}{3},\\ \\dfrac{0 + 2\\sqrt{n} + 4\\sqrt{n}}{3}\\right) = (2n, 2\\sqrt{n})$이다.\n따라서 $a_n = \\sqrt{(2n)^2 + (2\\sqrt{n})^2} = \\sqrt{4n^2 + 4n}$이다.\n모든 자연수 $n$에 대하여 $(2n)^2 < 4n^2 + 4n < (2n+1)^2$이므로 $2n < a_n < 2n+1$이고, $m = 2n$이다.\n그러므로 $b_n = 2\\sqrt{n^2 + n} - 2n = 2\\sqrt{n}(\\sqrt{n+1} - \\sqrt{n})$이다.\n따라서 $\\displaystyle\\sum_{k=1}^{99} \\dfrac{b_k}{\\sqrt{k}} = 2\\sum_{k=1}^{99}(\\sqrt{k+1} - \\sqrt{k}) = 2(\\sqrt{100} - 1) = 18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심의 거리에서 정수 부분과 소수 부분을 분리해 망원급수로 합산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$2n < \\sqrt{4n^2+4n} < 2n+1$로 $m=2n$을 확정하고 망원소거한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심 $\\mathrm{G}_n$의 좌표로 $a_n$을 구하고 정수 부분 $2n$을 뺀다.",
    "level": "상",
    "primaryMethod": "무게중심 $\\mathrm{G}_n$의 좌표로 $a_n$을 구하고 정수 부분 $2n$을 뺀다.",
    "decisiveStep": "$b_k = 2\\sqrt{k}(\\sqrt{k+1}-\\sqrt{k})$로 정리해 망원합을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "무리식 망원급수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "좌표"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "수열의합"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": "",
    "templateKey": "TPL_H22A_07_SEQUENCE_SUM_126",
    "rpmPrimaryRecordId": "H2-M1-RPM-060",
    "problemTypeKey": "PT_H22A_07_SEQUENCE_SUM"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": null,
    "category": "로그와 수열의 합",
    "tags": [
      "로그와 수열의 합"
    ],
    "content": "임의의 두 자연수 $m, n$에 대하여 함수 $f(x)$가 다음 조건을 만족시킨다.<div class=\"box-content\">(가) $f(5) = 1$<br>(나) $f(m) - f(n) = f\\left(\\dfrac{m}{n}\\right)$<br>(다) $5\\le k\\le125$인 모든 자연수 $k$에 대하여 $f(k)\\ne 0$</div><br>$\\displaystyle\\sum_{k=5}^{124} \\dfrac{f\\left(\\dfrac{k+1}{k}\\right)}{f(k)f(k+1)}$의 값은? [4점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$"
    ],
    "answer": "②",
    "solution": "조건 (나)에 의해 $f\\left(\\dfrac{k+1}{k}\\right) = f(k+1) - f(k)$이다.\n따라서 $\\dfrac{f\\left(\\frac{k+1}{k}\\right)}{f(k)f(k+1)} = \\dfrac{f(k+1) - f(k)}{f(k)f(k+1)} = \\dfrac{1}{f(k)} - \\dfrac{1}{f(k+1)}$이다.\n$k = 5$부터 $124$까지 합하면 $\\dfrac{1}{f(5)} - \\dfrac{1}{f(125)}$이다.\n조건 (가), (나)에서 $f(1) = f(5) - f(5) = 0$, $f(25) = f(5) + f(5) = 2$, $f(125) = f(25) + f(5) = 3$이므로\n구하는 값은 $1 - \\dfrac{1}{3} = \\dfrac{2}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수적 함수방정식과 역수 망원급수를 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$f((k+1)/k) = f(k+1) - f(k)$로 분자를 바꾸어 부분분수처럼 소거한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수방정식을 이용해 각 항을 $\\frac{1}{f(k)} - \\frac{1}{f(k+1)}$로 분해한다.",
    "level": "상",
    "primaryMethod": "함수방정식을 이용해 각 항을 $\\frac{1}{f(k)} - \\frac{1}{f(k+1)}$로 분해한다.",
    "decisiveStep": "$f(125) = 3f(5) = 3$을 구해 $1 - \\frac{1}{3}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수와 망원급수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [
      "H15-M1-02-LOGARITHM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "함수",
        "수열의합"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "수열의합",
        "로그"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "templateKey": "TPL_H22A_07_SEQUENCE_SUM_126",
    "rpmPrimaryRecordId": "H2-M1-RPM-060",
    "problemTypeKey": "PT_H22A_07_SEQUENCE_SUM"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": null,
    "category": "코사인법칙과 각의 이등분선",
    "tags": [
      "코사인법칙과 각의 이등분선"
    ],
    "content": "<p>중심이 $\\mathrm{O}_1$이고 반지름의 길이가 $1$인 원 $C_1$이 중심이 $\\mathrm{O}_2$이고 반지름의 길이가 $5$인 원 $C_2$에 내접하고 있다. 중심이 $\\mathrm{O}_3$인 원 $C_3$이 원 $C_1$과 외접하고 원 $C_2$에 내접할 때, $\\angle\\mathrm{O}_1\\mathrm{O}_3\\mathrm{O}_2$의 이등분선이 선분 $\\mathrm{O}_1\\mathrm{O}_2$와 만나는 점을 $\\mathrm{A}$라 하자. $\\overline{\\mathrm{O}_1\\mathrm{A}} = 2\\,\\overline{\\mathrm{O}_2\\mathrm{A}}$일 때, 선분 $\\mathrm{O}_3\\mathrm{A}$의 길이는? [4점]</p>",
    "choices": [
      "$\\dfrac{\\sqrt{10}}{3}$",
      "$\\dfrac{4\\sqrt{10}}{9}$",
      "$\\dfrac{2\\sqrt{10}}{3}$",
      "$\\dfrac{5\\sqrt{10}}{6}$",
      "$\\sqrt{10}$"
    ],
    "answer": "③",
    "solution": "원 $C_3$의 반지름의 길이를 $r$이라 하면 $\\overline{\\mathrm{O}_1\\mathrm{O}_2} = 5 - 1 = 4$, $\\overline{\\mathrm{O}_1\\mathrm{O}_3} = 1 + r$, $\\overline{\\mathrm{O}_2\\mathrm{O}_3} = 5 - r$이다.\n각의 이등분선의 정리에 의해 $\\dfrac{\\overline{\\mathrm{O}_1\\mathrm{O}_3}}{\\overline{\\mathrm{O}_2\\mathrm{O}_3}} = \\dfrac{\\overline{\\mathrm{O}_1\\mathrm{A}}}{\\overline{\\mathrm{O}_2\\mathrm{A}}} = 2$이므로 $\\dfrac{1+r}{5-r} = 2$, 즉 $r = 3$이다.\n따라서 $\\overline{\\mathrm{O}_1\\mathrm{O}_3} = 4$, $\\overline{\\mathrm{O}_2\\mathrm{O}_3} = 2$이고, $\\overline{\\mathrm{O}_1\\mathrm{A}} = \\dfrac{8}{3}$, $\\overline{\\mathrm{O}_2\\mathrm{A}} = \\dfrac{4}{3}$이다.\n이등변삼각형 $\\mathrm{O}_1\\mathrm{O}_2\\mathrm{O}_3$에서 $\\cos(\\angle\\mathrm{O}_1\\mathrm{O}_2\\mathrm{O}_3) = \\dfrac{1}{4}$이므로 삼각형 $\\mathrm{O}_2\\mathrm{O}_3\\mathrm{A}$에 코사인법칙을 적용하면\n$\\overline{\\mathrm{O}_3\\mathrm{A}}^2 = 2^2 + \\left(\\dfrac{4}{3}\\right)^2 - 2 \\cdot 2 \\cdot \\dfrac{4}{3} \\cdot \\dfrac{1}{4} = 4 + \\dfrac{16}{9} - \\dfrac{4}{3} = \\dfrac{40}{9}$이다.\n따라서 $\\overline{\\mathrm{O}_3\\mathrm{A}} = \\dfrac{2\\sqrt{10}}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 원의 접촉 관계와 중심의 조건이 발문에 모두 있으며, 원본 SVG는 접촉 관계와 불일치하여 제외했다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각의 이등분선 비례로 원 C3의 반지름을 구한 뒤 코사인법칙을 적용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 내접·외접 조건과 각의 이등분선 정리로 세 변의 길이를 확정하고 코사인법칙으로 길이를 구한다.",
    "level": "상",
    "primaryMethod": "원의 내접·외접 조건과 각의 이등분선 정리로 세 변의 길이를 확정하고 코사인법칙으로 길이를 구한다.",
    "decisiveStep": "$r=3$을 구해 삼각형 $\\mathrm{O}_2\\mathrm{O}_3\\mathrm{A}$에 코사인법칙을 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "도형과 코사인법칙"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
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
        "코사인법칙",
        "비례"
      ],
      "condition": []
    },
    "hold": "",
    "templateKey": "TPL_H22A_05_COSINE_LAW_111",
    "rpmPrimaryRecordId": "H2-M1-RPM-045",
    "problemTypeKey": "PT_H22A_05_COSINE_LAW"
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": null,
    "category": "로그",
    "tags": [
      "로그"
    ],
    "content": "자연수 $k$에 대하여 집합 $A_k$를\n$$A_k = \\left\\{(a, b)\\ \\middle|\\ \\log_a b = \\dfrac{k}{4},\\ a\\text{와 }b\\text{는 }2\\text{ 이상 }100\\text{ 이하의 자연수}\\right\\}$$\n라 할 때, $n(A_k) = 1$인 모든 자연수 $k$의 값의 합은? [4점]",
    "choices": [
      "$58$",
      "$59$",
      "$60$",
      "$61$",
      "$62$"
    ],
    "answer": "②",
    "solution": "$\\log_a b = \\dfrac{k}{4} \\iff b^4 = a^k$ ($2 \\le a, b \\le 100$)이다.\n· $k = 1$일 때 $a = b^4 \\le 100$인 $b \\ge 2$는 $b = 2, 3$ ($2$개).\n· $k = 2$일 때 $a = b^2 \\le 100$인 $b \\ge 2$는 $b = 2, \\ldots, 10$ ($9$개).\n· $k = 3$일 때 $a = t^4, b = t^3$ ($t \\ge 2$)에서 $t^4 \\le 100 \\implies t = 2, 3$ ($2$개).\n· $k = 4$일 때 $a = b$ ($99$개).\n· $k = 5$일 때 $a = t^4, b = t^5 \\le 100 \\implies t = 2$만 가능 ($1$개).\n· $k = 6$일 때 $b^2 = a^3 \\implies a = t^2, b = t^3 \\le 100 \\implies t = 2, 3, 4$ ($3$개).\n· $k = 7$일 때 $b = 2^7 = 128 > 100$ ($0$개).\n· $k = 8$일 때 $b = a^2 \\le 100 \\implies a = 2, \\ldots, 10$ ($9$개).\n· $k = 10$일 때 $b^2 = a^5 \\implies a = t^2, b = t^5 \\le 100 \\implies t = 2$만 가능 ($1$개).\n· $k = 12$일 때 $b = a^3 \\le 100 \\implies a = 2, 3, 4$ ($3$개).\n· $k = 16$일 때 $b = a^4 \\le 100 \\implies a = 2, 3$ ($2$개).\n· $k = 20$일 때 $b = a^5 \\le 100 \\implies a = 2$만 가능 ($1$개).\n· $k = 24$일 때 $b = a^6 \\le 100 \\implies a = 2$만 가능 ($1$개).\n$k/4=p/q$를 기약분수로 쓰면 $a=t^q$, $b=t^p$ ($t\\ge2$인 자연수)이다. 가능한 $t$가 딱 하나이려면 $2^{\\max(p,q)}\\le100<3^{\\max(p,q)}$여야 하므로 $\\max(p,q)=5$ 또는 $6$이다. 위에서 센 경우 중 $n(A_k) = 1$인 $k$는 $5, 10, 20, 24$이다.\n따라서 구하는 합은 $5 + 10 + 20 + 24 = 59$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 조건 $b^4=a^k$를 기약분수별로 정수 격자점 개수로 분류하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$k$와 $4$의 최대공약수에 따라 $a, b$의 거듭제곱 표현을 분류한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\gcd(k, 4)$에 따라 $(a, b)$의 매개변수 표현을 세워 $n(A_k)=1$인 $k$를 찾는다.",
    "level": "상",
    "primaryMethod": "$\\gcd(k, 4)$에 따라 $(a, b)$의 매개변수 표현을 세워 $n(A_k)=1$인 $k$를 찾는다.",
    "decisiveStep": "$k=5, 10, 20, 24$일 때만 $(a, b)$가 유일함을 빠짐없이 분류하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그와 정수 격자점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "집합",
        "로그"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "로그",
        "경우분류"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_INTEGER_POWER",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS"
  },
  {
    "id": 27,
    "sourceQid": "27",
    "sourceQuestionNo": "27",
    "displayNo": "27",
    "sourceOrdinal": 27,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": null,
    "category": "삼각비와 거듭제곱",
    "tags": [
      "삼각비와 거듭제곱"
    ],
    "content": "[서술형 1] 다음 물음에 답하시오. [총 5점]<br>(1) $\\sin 30^\\circ \\times \\tan 60^\\circ \\times \\cos 30^\\circ$의 값을 구하시오. [2점]<br>(2) $a > 0$일 때, $\\sqrt[3]{\\dfrac{a^4 + a^7 + a^{10}}{a^{-8} + a^{-5} + a^{-2}}}$을 간단히 하시오. [3점]",
    "choices": [],
    "answer": "(1) $\\dfrac{3}{4}$, (2) $a^4$",
    "solution": "(1) $\\sin 30^\\circ = \\dfrac{1}{2}$, $\\tan 60^\\circ = \\sqrt{3}$, $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$이므로\n$\\dfrac{1}{2} \\times \\sqrt{3} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{3}{4}$이다.\n(2) 분모와 분자에 각각 $a^8$을 곱하거나 공통인수로 묶으면\n$\\dfrac{a^4(1 + a^3 + a^6)}{a^{-8}(1 + a^3 + a^6)} = a^{12}$이다.\n따라서 $\\sqrt[3]{a^{12}} = a^4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특수각 삼각비 곱과 지수식 약분을 묻는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통인수 $(1+a^3+a^6)$을 약분해 세제곱근을 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각 삼각비를 대입하고 지수식의 공통인수를 약분한다.",
    "level": "하",
    "primaryMethod": "특수각 삼각비를 대입하고 지수식의 공통인수를 약분한다.",
    "decisiveStep": "분모에서 $a^{-8}$을 묶어 공통인수를 약분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "거듭제곱근과 지수법칙"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "지수",
        "삼각함수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_EXPONENT_CALCULATION"
  },
  {
    "id": 28,
    "sourceQid": "28",
    "sourceQuestionNo": "28",
    "displayNo": "28",
    "sourceOrdinal": 28,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": null,
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수의 그래프"
    ],
    "content": "[서술형 2] 함수 $f(x) = a\\tan(bx + c) + d$가 다음 조건을 만족시킬 때, 상수 $a, b, c, d$에 대하여 $abcd$의 값을 구하시오. (단, $b > 0$, $-\\pi \\le c < 0$) [5점]<div class=\"box-content\">&lt;조건&gt;<br>(가) 최소 양의 주기가 $\\dfrac{\\pi}{3}$인 주기함수이다.<br>(나) $f(x)$의 그래프는 $y = a\\tan bx$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{6}$만큼, $y$축의 방향으로 $2$만큼 평행이동한 것이다.<br>(다) $f\\left(\\dfrac{5\\pi}{18}\\right) = 2\\sqrt{3} + 2$</div>",
    "choices": [],
    "answer": "$-6\\pi$",
    "solution": "조건 (가)에서 $\\dfrac{\\pi}{b} = \\dfrac{\\pi}{3}$ ($b > 0$)이므로 $b = 3$이다.\n조건 (나)에서 $f(x) = a\\tan 3\\left(x - \\dfrac{\\pi}{6}\\right) + 2 = a\\tan\\left(3x - \\dfrac{\\pi}{2}\\right) + 2$이므로 $c = -\\dfrac{\\pi}{2}$, $d = 2$이다. ($-\\pi \\le c < 0$ 만족)\n조건 (다)에서 $f\\left(\\dfrac{5\\pi}{18}\\right) = a\\tan\\left(\\dfrac{5\\pi}{6} - \\dfrac{\\pi}{2}\\right) + 2 = a\\tan\\dfrac{\\pi}{3} + 2 = \\sqrt{3}a + 2 = 2\\sqrt{3} + 2$이므로 $a = 2$이다.\n따라서 $abcd = 2 \\times 3 \\times \\left(-\\dfrac{\\pi}{2}\\right) \\times 2 = -6\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트 함수의 주기, 평행이동, 함숫값으로 미정계수를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기로 $b$, 평행이동으로 $c, d$, 함숫값으로 $a$를 차례로 결정한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기와 평행이동 조건으로 $b, c, d$를 구한 뒤 함숫값으로 $a$를 구한다.",
    "level": "중",
    "primaryMethod": "주기와 평행이동 조건으로 $b, c, d$를 구한 뒤 함숫값으로 $a$를 구한다.",
    "decisiveStep": "$c = -\\frac{\\pi}{2}$가 범위 $-\\pi\\le c<0$에 속함을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "탄젠트함수의 그래프",
      "l4": "주기와 평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "평행이동",
        "주기"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각함수",
        "평행이동"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-040",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM"
  },
  {
    "id": 29,
    "sourceQid": "29",
    "sourceQuestionNo": "29",
    "displayNo": "29",
    "sourceOrdinal": 29,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": null,
    "category": "수열의 합과 일반항",
    "tags": [
      "수열의 합과 일반항"
    ],
    "content": "[서술형 3] 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = 2n^2 + 3n - 4$일 때, 일반항 $a_n$과 $a_8 - a_1$의 값을 구하시오. (단, $a_n$과 $S_n$ 사이의 관계를 이용하여 풀이과정을 작성할 것) [5점]",
    "choices": [],
    "answer": "$a_1 = 1$, $a_n = 4n + 1$ $(n \\ge 2)$, $a_8 - a_1 = 32$",
    "solution": "$n = 1$일 때 $a_1 = S_1 = 2(1)^2 + 3(1) - 4 = 1$이다.\n$n \\ge 2$일 때 $a_n = S_n - S_{n-1} = (2n^2 + 3n - 4) - \\{2(n-1)^2 + 3(n-1) - 4\\} = 4n + 1$이다.\n$n = 1$을 $4n + 1$에 대입하면 $5 \\ne 1$이므로 일반항은 $a_1 = 1$, $a_n = 4n + 1$ $(n \\ge 2)$이다.\n따라서 $a_8 = 4 \\times 8 + 1 = 33$이므로 $a_8 - a_1 = 33 - 1 = 32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상수항이 0이 아닌 $S_n$에서 일반항 $a_n$을 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n=1$과 $n\\ge 2$를 반드시 분리하여 $a_n$을 서술한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_1=S_1$과 $a_n=S_n-S_{n-1}$ ($n\\ge 2$)의 관계를 적용한다.",
    "level": "중",
    "primaryMethod": "$a_1=S_1$과 $a_n=S_n-S_{n-1}$ ($n\\ge 2$)의 관계를 적용한다.",
    "decisiveStep": "$a_1=1$과 $4(1)+1=5$가 다름을 확인해 $n=1$을 분리 표기하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "Sn과 an의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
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
        "값"
      ],
      "method": [
        "수열의합"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-062"
  },
  {
    "id": 30,
    "sourceQid": "30",
    "sourceQuestionNo": "30",
    "displayNo": "30",
    "sourceOrdinal": 30,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": null,
    "category": "등차수열의 합의 최솟값",
    "tags": [
      "등차수열의 합의 최솟값"
    ],
    "content": "[서술형 4] 등차수열 $\\{a_n\\}$이 다음 조건을 모두 만족시킨다.<div class=\"box-content\">&lt;조건&gt;<br>(가) $a_9 = 0$<br>(나) 모든 자연수 $n$에 대하여 $a_{n+1} > a_n$이다.<br>(다) $a_4 a_{14} = -100$</div><br>수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, $S_n$의 최솟값을 구하시오. [5점]",
    "choices": [],
    "answer": "$-72$",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$라 하면 조건 (나)에 의해 $d > 0$이다.\n조건 (가)에서 $a_9 = 0$이므로 $a_4 = -5d$, $a_{14} = 5d$이다.\n조건 (다)에 대입하면 $(-5d)(5d) = -25d^2 = -100$이므로 $d^2 = 4$, 즉 $d = 2$이다.\n따라서 $a_1 = a_9 - 8d = -16$이고 $a_8 = -2 < 0$, $a_9 = 0$, $a_{10} = 2 > 0$이므로\n$S_n$은 $n = 8$ 또는 $n = 9$일 때 최소가 되며, 최솟값은 $S_9 = \\dfrac{9(-16 + 0)}{2} = -72$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 부호 변화 지점에서 합의 최솟값을 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공차 $d>0$을 구하고 음수 항까지의 합으로 최솟값을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_9=0$을 기준으로 $a_4, a_{14}$를 공차 $d$로 나타내어 $d$를 구한다.",
    "level": "중",
    "primaryMethod": "$a_9=0$을 기준으로 $a_4, a_{14}$를 공차 $d$로 나타내어 $d$를 구한다.",
    "decisiveStep": "$a_8 < 0$, $a_9 = 0$, $a_{10} > 0$에서 최솟값이 $S_8 = S_9 = -72$임을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "등차수열 합의 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학I RPM_ONLY 상태"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "등차수열"
      ],
      "condition": []
    },
    "hold": "",
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_117",
    "rpmPrimaryRecordId": "H2-M1-RPM-051",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE"
  }
];
