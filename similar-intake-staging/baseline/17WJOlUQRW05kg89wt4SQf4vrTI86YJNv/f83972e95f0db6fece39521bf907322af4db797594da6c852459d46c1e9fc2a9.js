window.examTitle = "21_금당고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "21_금당고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "21_금당고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/21_금당고_1학기_기말_고2_수학I.js",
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
    "points": 3.8,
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
    "content": "$0 \\le x < 2\\pi$일 때, 방정식 $\\cos x - \\dfrac{\\sqrt{3}}{2} = 0$의 모든 실근의 합은?",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\pi$",
      "$\\dfrac{3\\pi}{2}$",
      "$2\\pi$",
      "$\\dfrac{5\\pi}{2}$"
    ],
    "answer": "④",
    "solution": "$\\cos x = \\dfrac{\\sqrt{3}}{2}$ ($0 \\le x < 2\\pi$)의 실근은 $x = \\dfrac{\\pi}{6}$ 또는 $x = \\dfrac{11\\pi}{6}$이다.\n따라서 모든 실근의 합은 $\\dfrac{\\pi}{6} + \\dfrac{11\\pi}{6} = 2\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기본 삼각방정식 풀이 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "특수각 코사인 방정식의 두 근을 구해 합한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근 $\\frac{\\pi}{6}, \\frac{11\\pi}{6}$의 합이 $2\\pi$임을 구하는 단계",
    "level": "하",
    "primaryMethod": "$\\cos x = \\frac{\\sqrt{3}}{2}$의 두 실근을 구하거나 $x=\\pi$ 대칭성을 이용한다.",
    "decisiveStep": "두 근 $\\frac{\\pi}{6}, \\frac{11\\pi}{6}$의 합이 $2\\pi$임을 구하는 단계",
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
        "합"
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
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$0 \\le x \\le 6$일 때, 부등식 $\\tan\\dfrac{\\pi}{3}x \\ge \\sqrt{3}$을 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$x = 0, 1, 2, 3, 4, 5, 6$을 각각 대입하면\n· $x = 0, 3, 6$: $\\tan\\dfrac{\\pi}{3}x = 0 < \\sqrt{3}$\n· $x = 1, 4$: $\\tan\\dfrac{\\pi}{3} = \\tan\\dfrac{4\\pi}{3} = \\sqrt{3} \\ge \\sqrt{3}$\n· $x = 2, 5$: $\\tan\\dfrac{2\\pi}{3} = \\tan\\dfrac{5\\pi}{3} = -\\sqrt{3} < \\sqrt{3}$\n따라서 조건을 만족시키는 정수 $x$는 $1, 4$의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수 대입으로 탄젠트 부등식 해 개수를 구하는 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수 $0 \\sim 6$을 직접 대입해 함숫값을 판별한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x = 1, 4$일 때만 $\\tan\\frac{\\pi}{3}x = \\sqrt{3}$이 성립함을 확인하는 단계",
    "level": "하",
    "primaryMethod": "구간 내 정수 $x = 0, 1, \\dots, 6$의 탄젠트 값을 계산해 $\\sqrt{3}$ 이상인 것을 고른다.",
    "decisiveStep": "$x = 1, 4$일 때만 $\\tan\\frac{\\pi}{3}x = \\sqrt{3}$이 성립함을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각부등식",
      "l4": "정수 해의 개수"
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
        "개수"
      ],
      "method": [
        "삼각부등식"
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
    "content": "$\\cos\\left(\\pi - \\dfrac{\\pi}{6}\\right) + \\sin\\left(\\dfrac{\\pi}{2} + \\dfrac{\\pi}{3}\\right)$의 값은?",
    "choices": [
      "$-\\dfrac{\\sqrt{3} + 1}{2}$",
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$0$",
      "$\\dfrac{\\sqrt{3} - 1}{2}$",
      "$\\dfrac{1 - \\sqrt{3}}{2}$"
    ],
    "answer": "⑤",
    "solution": "$\\cos\\left(\\pi - \\dfrac{\\pi}{6}\\right) = -\\cos\\dfrac{\\pi}{6} = -\\dfrac{\\sqrt{3}}{2}$, $\\sin\\left(\\dfrac{\\pi}{2} + \\dfrac{\\pi}{3}\\right) = \\cos\\dfrac{\\pi}{3} = \\dfrac{1}{2}$이다.\n따라서 합은 $-\\dfrac{\\sqrt{3}}{2} + \\dfrac{1}{2} = \\dfrac{1 - \\sqrt{3}}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 각 변환 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환 공식으로 특수각 값으로 바꾼 뒤 더한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$-\\frac{\\sqrt{3}}{2} + \\frac{1}{2}$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "각 변환 $\\cos(\\pi-\\theta)=-\\cos\\theta$, $\\sin(\\frac{\\pi}{2}+\\theta)=\\cos\\theta$를 적용한다.",
    "decisiveStep": "$-\\frac{\\sqrt{3}}{2} + \\frac{1}{2}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "각 변환"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$a = 8$, $b = 5$, $\\cos C = \\dfrac{4}{5}$인 삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "삼각형의 내각 $C$에 대하여 $\\sin C > 0$이므로 $\\sin C = \\sqrt{1 - \\cos^2 C} = \\sqrt{1 - \\dfrac{16}{25}} = \\dfrac{3}{5}$이다.\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2}ab\\sin C = \\dfrac{1}{2} \\times 8 \\times 5 \\times \\dfrac{3}{5} = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인값이 주어진 삼각형 넓이 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sin C = \\sqrt{1-\\cos^2 C}$를 구한 뒤 넓이 공식에 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin C = \\frac{3}{5}$을 구해 $\\frac{1}{2} \\times 8 \\times 5 \\times \\frac{3}{5} = 12$를 계산하는 단계",
    "level": "하",
    "primaryMethod": "$\\sin^2 C + \\cos^2 C = 1$로 $\\sin C = \\frac{3}{5}$을 구한 뒤 넓이 공식을 적용한다.",
    "decisiveStep": "$\\sin C = \\frac{3}{5}$을 구해 $\\frac{1}{2} \\times 8 \\times 5 \\times \\frac{3}{5} = 12$를 계산하는 단계",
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
        "삼각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "삼각형넓이공식",
        "삼각함수의상호관계"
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
    "content": "등차수열 $\\{a_n\\}$에 대하여 $a_3 + a_7 = 28$일 때, $a_5$의 값은?",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "등차중항의 성질에 의해 $2a_5 = a_3 + a_7 = 28$이므로 $a_5 = 14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항 직접 적용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_3 + a_7 = 2a_5$를 이용해 한 단계로 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2a_5 = 28$에서 $a_5 = 14$를 구하는 단계",
    "level": "하",
    "primaryMethod": "등차수열의 대칭항 합 성질 $a_3 + a_7 = 2a_5$를 이용한다.",
    "decisiveStep": "$2a_5 = 28$에서 $a_5 = 14$를 구하는 단계",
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
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-SEQUENCE_TERM",
    "conceptClusterKey": "H15-M1-08-SEQUENCE_TERM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = 2^{n+1} - 3$일 때, $a_1 + a_4$의 값은?",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "⑤",
    "solution": "$a_1 = S_1 = 2^2 - 3 = 1$이고, $a_4 = S_4 - S_3 = (2^5 - 3) - (2^4 - 3) = 29 - 13 = 16$이다.\n따라서 $a_1 + a_4 = 1 + 16 = 17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n$과 $a_n$의 관계 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_1=S_1$과 $a_4=S_4-S_3$을 각각 계산해 더한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_1 = 1$, $a_4 = 16$을 구해 합하는 단계",
    "level": "하",
    "primaryMethod": "$a_1 = S_1$과 $a_4 = S_4 - S_3$의 정의를 그대로 적용한다.",
    "decisiveStep": "$a_1 = 1$, $a_4 = 16$을 구해 합하는 단계",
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
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "두 수 $2$와 $162$ 사이에 $3$개의 실수 $x_1, x_2, x_3$을 넣어 만든 수열 $2, x_1, x_2, x_3, 162$가 이 순서대로 등비수열을 이룰 때, $x_1 + x_2 + x_3$의 최솟값은?",
    "choices": [
      "$-48$",
      "$-42$",
      "$-36$",
      "$42$",
      "$78$"
    ],
    "answer": "②",
    "solution": "등비수열의 공비를 $r$이라 하면 $2r^4 = 162 \\implies r^4 = 81$이므로 실수 $r$은 $r = 3$ 또는 $r = -3$이다.\n· $r = 3$일 때: $x_1 = 6, x_2 = 18, x_3 = 54$이므로 $x_1 + x_2 + x_3 = 78$\n· $r = -3$일 때: $x_1 = -6, x_2 = 18, x_3 = -54$이므로 $x_1 + x_2 + x_3 = -42$\n따라서 최솟값은 $-42$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 공비 부호 판별 등비수열 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$r^4 = 81$의 두 실근 $r = \\pm 3$ 중 합이 최소인 $r=-3$을 선택한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$r = -3$일 때 $-6 + 18 - 54 = -42$를 계산하는 단계",
    "level": "중하",
    "primaryMethod": "짝수 거듭제곱 $r^4 = 81$에서 음의 공비 $r = -3$을 고려해 최솟값을 구한다.",
    "decisiveStep": "$r = -3$일 때 $-6 + 18 - 54 = -42$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "두 수 사이에 항 넣기"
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
        "최솟값"
      ],
      "method": [
        "등비수열"
      ],
      "condition": [
        "실수"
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
    "content": "첫째항이 $14$인 등차수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, $S_5 = S_{11}$이다. $S_n$이 최대가 되는 자연수 $n$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$S_{11} - S_5 = a_6 + a_7 + a_8 + a_9 + a_{10} + a_{11} = 3(a_8 + a_9) = 0$이므로 $a_8 + a_9 = 0$이다.\n첫째항이 $14 > 0$이고 항의 합이 다시 감소하므로 $a_8 > 0$, $a_9 < 0$이다.\n따라서 첫째항부터 양수인 제$8$항까지의 합 $S_8$이 최대이므로 $n = 8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 합의 대칭성과 최댓값 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_5=S_{11}$로부터 $a_8+a_9=0$임을 이끌어 $n=8$을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_8 + a_9 = 0$에서 제$8$항까지 양수임을 확인하는 단계",
    "level": "중",
    "primaryMethod": "$S_{11} - S_5 = 0$을 대칭항 합으로 바꾸어 $a_8 > 0, a_9 < 0$을 판별한다.",
    "decisiveStep": "$a_8 + a_9 = 0$에서 제$8$항까지 양수임을 확인하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "합의 최대·최소"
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
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "$\\displaystyle\\sum_{k=1}^{9} \\dfrac{2}{(k + 1)(k + 2)}$의 값은?",
    "choices": [
      "$\\dfrac{9}{11}$",
      "$\\dfrac{10}{11}$",
      "$\\dfrac{8}{11}$",
      "$\\dfrac{9}{22}$",
      "$\\dfrac{5}{11}$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{2}{(k+1)(k+2)} = 2\\left(\\dfrac{1}{k+1} - \\dfrac{1}{k+2}\\right)$이므로\n$$\\sum_{k=1}^{9} \\dfrac{2}{(k+1)(k+2)} = 2\\left(\\dfrac{1}{2} - \\dfrac{1}{11}\\right) = 2 \\cdot \\dfrac{9}{22} = \\dfrac{9}{11}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분분수 소거합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상수 $2$를 묶어내고 부분분수 소거를 적용한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2(\\frac{1}{2} - \\frac{1}{11}) = \\frac{9}{11}$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "부분분수 분해 후 $k=1$부터 $9$까지 대입해 소거한다.",
    "decisiveStep": "$2(\\frac{1}{2} - \\frac{1}{11}) = \\frac{9}{11}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수"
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
        "부분분수"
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
    "content": "삼각형 $\\mathrm{ABC}$에 대하여 $x$에 대한 이차방정식\n$$b x^2 - 2\\sqrt{a}\\,x\\sin A + \\sin^2 B = 0$$\n이 중근을 가질 때, 삼각형 $\\mathrm{ABC}$는 어떤 삼각형인가?",
    "choices": [
      "$A = 90^\\circ$인 직각삼각형",
      "$B = 90^\\circ$인 직각삼각형",
      "$a = b$인 이등변삼각형",
      "$b = c$인 이등변삼각형",
      "정삼각형"
    ],
    "answer": "③",
    "solution": "이차방정식이 중근을 가지므로 판별식 $\\dfrac{D}{4} = a\\sin^2 A - b\\sin^2 B = 0$이다.\n삼각형 $\\mathrm{ABC}$의 외접원의 반지름을 $R$이라 하면 사인법칙에 의해 $\\sin A = \\dfrac{a}{2R}$, $\\sin B = \\dfrac{b}{2R}$이다.\n이를 대입하면\n$$a\\left(\\dfrac{a}{2R}\\right)^2 - b\\left(\\dfrac{b}{2R}\\right)^2 = 0 \\implies a^3 - b^3 = 0 \\implies (a - b)(a^2 + ab + b^2) = 0$$\n$a > 0, b > 0$이므로 $a = b$인 이등변삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 판별식과 사인법칙 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중근 조건 $D/4=0$에 사인법칙 $\\sin A = \\frac{a}{2R}$을 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^3 = b^3$에서 양수 조건으로 $a = b$를 확정하는 단계",
    "level": "중",
    "primaryMethod": "판별식 $D/4 = a\\sin^2 A - b\\sin^2 B = 0$에 사인법칙을 대입해 변의 관계식으로 바꾼다.",
    "decisiveStep": "$a^3 = b^3$에서 양수 조건으로 $a = b$를 확정하는 단계",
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
        "삼각형",
        "방정식"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "판별식",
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
    "content": "등차수열 $\\{a_n\\}$에 대하여 $a_1 + a_2 = 5$, $a_3 + a_4 = 13$일 때, $a_{17} + a_{18}$의 값은?",
    "choices": [
      "$53$",
      "$57$",
      "$61$",
      "$65$",
      "$69$"
    ],
    "answer": "⑤",
    "solution": "$b_n = a_{2n-1} + a_{2n}$이라 하면 수열 $\\{b_n\\}$은 첫째항 $b_1 = 5$, 공차 $13 - 5 = 8$인 등차수열이다.\n따라서 $a_{17} + a_{18} = b_9 = 5 + 8 \\times 8 = 69$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 항씩 묶은 등차수열 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 항의 합이 공차 $4d = 8$인 등차수열임을 이용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$b_9 = 5 + 8 \\times 8 = 69$를 계산하는 단계",
    "level": "중하",
    "primaryMethod": "이웃한 두 항의 합 $b_n = a_{2n-1} + a_{2n}$이 등차수열을 이룸을 이용한다.",
    "decisiveStep": "$b_9 = 5 + 8 \\times 8 = 69$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차수열의 성질"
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
    "content": "지수는 $20$일 동안 걷기 계획을 세웠다. 첫째 날에는 $20\\,\\mathrm{km}$를 걷고 둘째 날부터는 걷는 거리를 전날보다 $10\\%$씩 줄여서 걸을 때, $20$일 동안 지수가 걸은 총 거리는? (단, $0.9^{20} = 0.12$로 계산한다.)",
    "choices": [
      "$164\\,\\mathrm{km}$",
      "$176\\,\\mathrm{km}$",
      "$180\\,\\mathrm{km}$",
      "$184\\,\\mathrm{km}$",
      "$192\\,\\mathrm{km}$"
    ],
    "answer": "②",
    "solution": "$n$일째에 걸은 거리는 첫째항 $20$, 공비 $1 - 0.1 = 0.9$인 등비수열이다.\n$20$일 동안 걸은 총 거리는\n$$\\dfrac{20(1 - 0.9^{20})}{1 - 0.9} = \\dfrac{20(1 - 0.12)}{0.1} = 200 \\times 0.88 = 176\\,(\\mathrm{km})$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 합 실생활 문장제이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공비 $0.9$인 등비수열의 합 공식에 $0.9^{20}=0.12$를 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$200 \\times (1 - 0.12) = 176$을 계산하는 단계",
    "level": "중하",
    "primaryMethod": "전날보다 $10\\%$ 줄어든 거리가 공비 $0.9$인 등비수열임을 파악한다.",
    "decisiveStep": "$200 \\times (1 - 0.12) = 176$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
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
    "content": "원에 내접하는 사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = 2$, $\\overline{\\mathrm{BC}} = 4$, $\\overline{\\mathrm{CD}} = 4$, $\\overline{\\mathrm{DA}} = 6$일 때, 사각형 $\\mathrm{ABCD}$의 넓이는?",
    "choices": [
      "$8\\sqrt{3}$",
      "$9\\sqrt{3}$",
      "$10\\sqrt{3}$",
      "$12$",
      "$12\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "사각형 $\\mathrm{ABCD}$가 원에 내접하므로 $B + D = \\pi$, 즉 $\\cos D = -\\cos B$이다.\n$\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ADC}$에 코사인법칙을 적용하면\n$\\overline{\\mathrm{AC}}^2 = 2^2 + 4^2 - 2 \\cdot 2 \\cdot 4\\cos B = 20 - 16\\cos B$\n$\\overline{\\mathrm{AC}}^2 = 4^2 + 6^2 - 2 \\cdot 4 \\cdot 6\\cos D = 52 + 48\\cos B$\n두 식을 같다고 두면 $64\\cos B = -32 \\implies \\cos B = -\\dfrac{1}{2}$이고, $0 < B < \\pi$이므로 $\\sin B = \\sin D = \\dfrac{\\sqrt{3}}{2}$이다.\n따라서 사각형 $\\mathrm{ABCD}$의 넓이는\n$$\\dfrac{1}{2} \\cdot 2 \\cdot 4\\sin B + \\dfrac{1}{2} \\cdot 4 \\cdot 6\\sin D = 4 \\cdot \\dfrac{\\sqrt{3}}{2} + 12 \\cdot \\dfrac{\\sqrt{3}}{2} = 8\\sqrt{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원에 내접하는 사각형의 대각선 분할 및 코사인법칙 문항이므로 텍스트로 충분하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대각선 $\\overline{\\mathrm{AC}}^2$에 코사인법칙을 두 번 적용해 $\\cos B$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$20 - 16\\cos B = 52 + 48\\cos B$에서 $\\cos B = -\\frac{1}{2}$을 구하는 단계",
    "level": "중",
    "primaryMethod": "내접사각형 대각 성질 $\\cos D = -\\cos B$로 $\\overline{\\mathrm{AC}}^2$을 연립해 $\\cos B$를 구한다.",
    "decisiveStep": "$20 - 16\\cos B = 52 + 48\\cos B$에서 $\\cos B = -\\frac{1}{2}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "원에 내접하는 사각형의 넓이"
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
    "content": "넓이가 $16$이고 $B = 30^\\circ$인 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}}$의 길이가 최소가 되도록 하는 $\\overline{\\mathrm{AB}} + \\overline{\\mathrm{BC}}$의 값은?",
    "choices": [
      "$8$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{AB}} = c$, $\\overline{\\mathrm{BC}} = a$라 하면 넓이 조건에서 $\\dfrac{1}{2}ac\\sin 30^\\circ = \\dfrac{1}{4}ac = 16 \\implies ac = 64$이다.\n코사인법칙에 의해 $\\overline{\\mathrm{AC}}^2 = a^2 + c^2 - 2ac\\cos 30^\\circ = a^2 + c^2 - 64\\sqrt{3}$이다.\n산술평균과 기하평균의 관계에 의해 $a^2 + c^2 \\ge 2ac = 128$이고 등호는 $a = c$일 때 성립한다.\n따라서 $a = c = 8$일 때 $\\overline{\\mathrm{AC}}$가 최소이므로 $\\overline{\\mathrm{AB}} + \\overline{\\mathrm{BC}} = 8 + 8 = 16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 넓이 조건과 코사인법칙, 산술·기하평균 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이로 $ac=64$를 구한 뒤 코사인법칙 식에 산술·기하평균을 적용한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2 + c^2 \\ge 2ac$의 등호 조건 $a = c = 8$을 찾는 단계",
    "level": "중",
    "primaryMethod": "코사인법칙 식 $a^2 + c^2 - 64\\sqrt{3}$의 최솟값 조건이 $a = c$임을 산술·기하평균으로 판별한다.",
    "decisiveStep": "$a^2 + c^2 \\ge 2ac$의 등호 조건 $a = c = 8$을 찾는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "최솟값과 산술기하"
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
        "합"
      ],
      "method": [
        "코사인법칙",
        "산술기하평균"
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
    "content": "$n$개의 항으로 이루어진 등차수열 $a_1, a_2, a_3, \\dots, a_n$이 다음 조건을 만족시킨다.\n(가) 처음 $5$개 항의 합은 $35$이다.\n(나) 마지막 $5$개 항의 합은 $165$이다.\n(다) $a_1 + a_2 + \\cdots + a_n = 400$\n이때 자연수 $n$의 값은?",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "③",
    "solution": "조건 (가), (나)를 더하면 등차수열의 대칭성에 의해\n$$(a_1 + a_2 + a_3 + a_4 + a_5) + (a_{n-4} + a_{n-3} + a_{n-2} + a_{n-1} + a_n) = 5(a_1 + a_n) = 35 + 165 = 200$$\n이므로 $a_1 + a_n = 40$이다.\n조건 (다)에서 $\\dfrac{n(a_1 + a_n)}{2} = \\dfrac{40n}{2} = 20n = 400$이므로 $n = 20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 대칭성과 합 공식 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(가)+(나)로 $a_1+a_n=40$을 구한 뒤 전체 합에 대입한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$5(a_1 + a_n) = 200$에서 $a_1 + a_n = 40$을 구해 $20n = 400$을 푸는 단계",
    "level": "중",
    "primaryMethod": "처음 $5$항과 마지막 $5$항의 합이 $5(a_1+a_n)$임을 이용해 $a_1+a_n$을 구한다.",
    "decisiveStep": "$5(a_1 + a_n) = 200$에서 $a_1 + a_n = 40$을 구해 $20n = 400$을 푸는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "대칭성과 항수"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 4.0,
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
    "content": "$0 \\le x \\le 8\\pi$에서 함수 $y = 2\\sin\\dfrac{1}{3}(x - \\pi)$의 그래프와 직선 $y = \\sqrt{3}$이 만나는 점 중 서로 다른 두 점 $\\mathrm{A, B}$와 이 곡선 위의 점 $\\mathrm{P}$에 대하여 삼각형 $\\mathrm{PAB}$의 넓이의 최댓값은?",
    "choices": [
      "$3(1 + \\sqrt{3})\\pi$",
      "$3(2 + \\sqrt{3})\\pi$",
      "$4(2 + \\sqrt{3})\\pi$",
      "$6(1 + \\sqrt{3})\\pi$",
      "$6(2 + \\sqrt{3})\\pi$"
    ],
    "answer": "②",
    "solution": "$2\\sin\\dfrac{1}{3}(x - \\pi) = \\sqrt{3} \\iff \\sin\\dfrac{1}{3}(x - \\pi) = \\dfrac{\\sqrt{3}}{2}$이다.\n$0 \\le x \\le 8\\pi$에서 $-\\dfrac{\\pi}{3} \\le \\dfrac{1}{3}(x - \\pi) \\le \\dfrac{7\\pi}{3}$이므로 만족하는 각은 $\\dfrac{\\pi}{3}, \\dfrac{2\\pi}{3}, \\dfrac{7\\pi}{3}$이다.\n따라서 교점의 $x$좌표는 $x = 2\\pi, 3\\pi, 8\\pi$이고, 선분 $\\mathrm{AB}$의 길이의 최댓값은 $8\\pi - 2\\pi = 6\\pi$이다.\n점 $\\mathrm{P}$에서 직선 $y = \\sqrt{3}$까지의 거리의 최댓값은 곡선의 최솟값 $y = -2$일 때 $\\sqrt{3} - (-2) = 2 + \\sqrt{3}$이다.\n따라서 삼각형 $\\mathrm{PAB}$의 넓이의 최댓값은 $\\dfrac{1}{2} \\times 6\\pi \\times (2 + \\sqrt{3}) = 3(2 + \\sqrt{3})\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수 그래프와 직선의 교점 삼각형 최대 넓이 문항이므로 텍스트로 충분하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최대 밑변 $\\overline{\\mathrm{AB}}$와 최솟값 $y=-2$에서의 최대 높이를 곱한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 $x = 2\\pi, 3\\pi, 8\\pi$에서 최대 밑변 $6\\pi$와 최대 높이 $2+\\sqrt{3}$을 구하는 단계",
    "level": "중상",
    "primaryMethod": "주어진 범위의 양 끝 교점을 잡아 밑변을 최대화하고 곡선의 최솟값으로 높이를 최대화한다.",
    "decisiveStep": "교점 $x = 2\\pi, 3\\pi, 8\\pi$에서 최대 밑변 $6\\pi$와 최대 높이 $2+\\sqrt{3}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 그래프",
      "l4": "교점과 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "함수"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "삼각함수",
        "삼각방정식"
      ],
      "condition": [
        "범위"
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
    "points": 4.2,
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
    "content": "그림과 같이 점 $\\mathrm{A}(-2, 0)$과 원 $x^2 + y^2 = 4$ 위의 제$1$사분면에 있는 점 $\\mathrm{P}$에 대하여 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PQ}}$가 되도록 하는 원 위의 점 $\\mathrm{Q}$를 잡는다. 다음은 $\\angle\\mathrm{APQ} = \\theta$라 할 때, 삼각형 $\\mathrm{AQP}$의 넓이 $S(\\theta)$를 구하는 과정이다.\n점 $\\mathrm{P}$가 제$1$사분면의 점이므로 $0 < \\theta < \\dfrac{\\pi}{2}$이다. 원의 중심 $\\mathrm{O}$에 대하여 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OP}} = \\overline{\\mathrm{OQ}} = 2$이고 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PQ}}$이므로 선분 $\\mathrm{OP}$는 각 $\\mathrm{APQ}$를 이등분한다.\n따라서 $\\angle\\mathrm{APO} = \\angle\\mathrm{OAP} = \\dfrac{\\theta}{2}$이므로 $\\angle\\mathrm{AOP} =$ (가) 이고, 삼각형 $\\mathrm{AOP}$에서 코사인법칙에 의하여 $\\overline{\\mathrm{PA}}^2 =$ (나) 이다.\n그러므로 삼각형 $\\mathrm{AQP}$의 넓이는 $S(\\theta) = \\dfrac{1}{2} \\times$ (나) $\\times \\sin\\theta$이다.\n위의 (가), (나)에 알맞은 식을 각각 $f(\\theta)$, $g(\\theta)$라 할 때, $f\\left(\\dfrac{\\pi}{3}\\right) \\cdot g\\left(\\dfrac{\\pi}{3}\\right)$의 값은?\n<svg viewBox=\"0 0 240 200\" width=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"20\" y1=\"100\" x2=\"220\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.2\"/><line x1=\"120\" y1=\"15\" x2=\"120\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.2\"/><circle cx=\"120\" cy=\"100\" r=\"68\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><polygon points=\"52,100 154,41 180,132\" fill=\"rgba(59,130,246,0.06)\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><line x1=\"120\" y1=\"100\" x2=\"154\" y2=\"41\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/><circle cx=\"52\" cy=\"100\" r=\"2.6\" fill=\"#1e293b\"/><circle cx=\"154\" cy=\"41\" r=\"2.6\" fill=\"#dc2626\"/><circle cx=\"180\" cy=\"132\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"32\" y=\"94\" font-size=\"11\" font-family=\"serif\">A(-2,0)</text><text x=\"158\" y=\"37\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">P</text><text x=\"184\" y=\"140\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#2563eb\">Q</text><text x=\"108\" y=\"114\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"143\" y=\"65\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\" fill=\"#2563eb\">θ</text></svg>",
    "choices": [
      "$4\\pi$",
      "$5\\pi$",
      "$6\\pi$",
      "$7\\pi$",
      "$8\\pi$"
    ],
    "answer": "⑤",
    "solution": "$\\triangle\\mathrm{AOP}$에서 내각의 합이 $\\pi$이므로 $\\angle\\mathrm{AOP} = \\pi - \\dfrac{\\theta}{2} - \\dfrac{\\theta}{2} = \\pi - \\theta$, 즉 $f(\\theta) = \\pi - \\theta$이다.\n또한 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OP}} = 2$이므로 $\\triangle\\mathrm{AOP}$에 코사인법칙을 적용하면\n$\\overline{\\mathrm{PA}}^2 = 2^2 + 2^2 - 2 \\cdot 2 \\cdot 2\\cos(\\pi - \\theta) = 8(1 + \\cos\\theta)$, 즉 $g(\\theta) = 8(1 + \\cos\\theta)$이다.\n따라서 $f\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{2\\pi}{3}$, $g\\left(\\dfrac{\\pi}{3}\\right) = 8\\left(1 + \\dfrac{1}{2}\\right) = 12$이므로\n$$f\\left(\\dfrac{\\pi}{3}\\right) \\cdot g\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{2\\pi}{3} \\times 12 = 8\\pi$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "반지름 2인 원 위의 점 A, P, Q와 이등변삼각형 APQ의 각 θ를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이등변삼각형 대칭성으로 $\\angle\\mathrm{AOP}=\\pi-\\theta$를 구하고 코사인법칙을 적용한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\cos(\\pi - \\theta) = -\\cos\\theta$를 이용해 $g(\\theta) = 8(1+\\cos\\theta)$를 구하는 단계",
    "level": "중상",
    "primaryMethod": "반지름과 현의 대칭성으로 $\\angle\\mathrm{AOP} = \\pi - \\theta$를 유도한 뒤 코사인법칙을 적용한다.",
    "decisiveStep": "$\\cos(\\pi - \\theta) = -\\cos\\theta$를 이용해 $g(\\theta) = 8(1+\\cos\\theta)$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "원 위의 이등변삼각형"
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
        "이등변삼각형"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "코사인법칙"
      ],
      "condition": [
        "범위"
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
    "points": 4.2,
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
    "content": "어느 기업에서 이달 초에 퇴직하는 사원의 퇴직금 $240$만 원을 이달 말부터 일정한 금액씩 $12$개월에 걸쳐 분할 지급하기로 하였다. 월이율 $0.5\\%$, $1$개월마다 복리로 계산할 때, 매달 말에 지급해야 하는 금액은? (단, $1.005^{12} = 1.06$으로 계산한다.)",
    "choices": [
      "$212,000$원",
      "$210,000$원",
      "$208,000$원",
      "$206,000$원",
      "$200,000$원"
    ],
    "answer": "①",
    "solution": "매달 말에 지급하는 금액을 $A$원이라 하면, $12$개월 말 기준 일시금의 원리합계와 분할금의 원리합계가 같아야 하므로\n$$2400000 \\times 1.005^{12} = A \\cdot \\dfrac{1.005^{12} - 1}{1.005 - 1}$$\n$1.005^{12} = 1.06$을 대입하면\n$$2400000 \\times 1.06 = A \\cdot \\dfrac{0.06}{0.005} = 12A$$\n따라서 $A = 200000 \\times 1.06 = 212,000$원이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "할부 상환 원리합계 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$12$개월 말 시점에서 원금의 원리합계와 상환금 합을 같다고 둔다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2400000 \\times 1.06 = 12A$에서 $A = 212,000$을 구하는 단계",
    "level": "중",
    "primaryMethod": "일시금 $240$만 원의 $12$개월 후 원리합계와 기말불 적립액의 합을 등치시킨다.",
    "decisiveStep": "$2400000 \\times 1.06 = 12A$에서 $A = 212,000$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 활용",
      "l4": "상환과 원리합계"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
    "points": 4.2,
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
    "content": "닫힌구간 $[0, \\pi]$에서 $x$에 대한 방정식\n$$2 - 4\\sin^2 x + 2\\sin x - k = 0$$\n의 서로 다른 실근의 개수가 $4$가 되도록 하는 실수 $k$의 값의 범위가 $a \\le k < b$일 때, $a + 8b$의 값은?",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "④",
    "solution": "$\\sin x = t$라 하면 $0 \\le x \\le \\pi$에서 $0 \\le t \\le 1$이다.\n이때 $0 \\le t < 1$인 각 $t$에 대하여 $\\sin x = t$를 만족하는 $x$는 $[0, \\pi]$에서 각각 $2$개씩 존재하고($t=0$일 때 $0, \\pi$), $t = 1$일 때는 $x = \\frac{\\pi}{2}$로 $1$개만 존재한다.\n따라서 주어진 방정식의 서로 다른 실근이 $4$개이려면 이차방정식\n$$-4t^2 + 2t + 2 = k$$\n가 $0 \\le t < 1$ 범위에서 서로 다른 두 실근을 가져야 한다.\n$f(t) = -4t^2 + 2t + 2 = -4\\left(t - \\dfrac{1}{4}\\right)^2 + \\dfrac{9}{4}$에서 $f(0) = 2$, $f\\left(\\dfrac{1}{4}\\right) = \\dfrac{9}{4}$, $f(1) = 0$이므로,\n그래프와 직선 $y = k$가 $0 \\le t < 1$에서 두 번 만나는 범위는 $2 \\le k < \\dfrac{9}{4}$이다.\n즉 $a = 2$, $b = \\dfrac{9}{4}$이므로 $a + 8b = 2 + 18 = 20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환된 이차함수와 삼각방정식 실근 개수 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t=\\sin x$ 치환 후 $0 \\le t < 1$에서 서로 다른 두 실근을 갖도록 $k$ 범위를 잡는다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(0)=2$와 꼭짓점 $\\frac{9}{4}$ 사이에서 $2 \\le k < \\frac{9}{4}$를 도출하는 단계",
    "level": "상",
    "primaryMethod": "$[0, \\pi]$에서 $t=0$도 $x=0, \\pi$의 $2$개 실근에 대응됨을 반영해 $0 \\le t < 1$ 구간을 잡는다.",
    "decisiveStep": "$f(0)=2$와 꼭짓점 $\\frac{9}{4}$ 사이에서 $2 \\le k < \\frac{9}{4}$를 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식",
      "l4": "이차함수로 치환된 삼각방정식"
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
        "값"
      ],
      "method": [
        "삼각방정식",
        "그래프"
      ],
      "condition": [
        "범위"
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
    "points": 4.2,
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
    "content": "그림과 같이 $\\overline{\\mathrm{AB}} = 3$, $\\overline{\\mathrm{BC}} = 5$이고 넓이가 $12$인 평행사변형 $\\mathrm{ABCD}$가 있다. $\\angle A, \\angle B$의 이등분선의 교점을 $\\mathrm{P}$, $\\angle A, \\angle D$의 이등분선의 교점을 $\\mathrm{Q}$, $\\angle C, \\angle D$의 이등분선의 교점을 $\\mathrm{R}$, $\\angle B, \\angle C$의 이등분선의 교점을 $\\mathrm{S}$라 할 때, 사각형 $\\mathrm{PQRS}$의 넓이는 $\\dfrac{q}{p}$이다. $p + q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)\n<svg viewBox=\"0 0 290 175\" width=\"270\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"70,35 235,35 195,135 30,135\" fill=\"rgba(59,130,246,0.04)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><line x1=\"70\" y1=\"35\" x2=\"155\" y2=\"112\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"30\" y1=\"135\" x2=\"122\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"235\" y1=\"35\" x2=\"143\" y2=\"115\" stroke=\"#dc2626\" stroke-width=\"1.2\"/><line x1=\"195\" y1=\"135\" x2=\"110\" y2=\"58\" stroke=\"#dc2626\" stroke-width=\"1.2\"/><text x=\"64\" y=\"27\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"20\" y=\"145\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"198\" y=\"147\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"238\" y=\"33\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"92\" y=\"88\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">P</text><text x=\"120\" y=\"69\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">Q</text><text x=\"163\" y=\"88\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">R</text><text x=\"135\" y=\"106\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">S</text></svg>",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "③",
    "solution": "평행사변형에서 $\\angle A + \\angle B = \\pi$이므로 $\\angle\\mathrm{PAB} + \\angle\\mathrm{PBA} = \\dfrac{\\pi}{2}$이고, 따라서 $\\angle\\mathrm{APB} = \\dfrac{\\pi}{2}$이다. 같은 이유로 사각형 $\\mathrm{PQRS}$는 직사각형이다.\n$\\angle A = \\alpha$라 하면 평행사변형 넓이 $3 \\cdot 5\\sin\\alpha = 12$에서 $\\sin\\alpha = \\dfrac{4}{5}$이다.\n직각삼각형 $\\mathrm{ABP}$에서 $\\overline{\\mathrm{AP}} = 3\\cos\\dfrac{\\alpha}{2}$, $\\overline{\\mathrm{BP}} = 3\\sin\\dfrac{\\alpha}{2}$이고,\n직각삼각형 $\\mathrm{ADQ}$와 $\\mathrm{BCS}$에서 각각 $\\overline{\\mathrm{AQ}} = 5\\cos\\dfrac{\\alpha}{2}$, $\\overline{\\mathrm{BS}} = 5\\sin\\dfrac{\\alpha}{2}$이다.\n따라서 $\\overline{\\mathrm{PQ}} = \\overline{\\mathrm{AQ}} - \\overline{\\mathrm{AP}} = 2\\cos\\dfrac{\\alpha}{2}$, $\\overline{\\mathrm{PS}} = \\overline{\\mathrm{BS}} - \\overline{\\mathrm{BP}} = 2\\sin\\dfrac{\\alpha}{2}$이므로\n직사각형 $\\mathrm{PQRS}$의 넓이는\n$$\\overline{\\mathrm{PQ}} \\cdot \\overline{\\mathrm{PS}} = 4\\sin\\dfrac{\\alpha}{2}\\cos\\dfrac{\\alpha}{2} = 2\\sin\\alpha = 2 \\cdot \\dfrac{4}{5} = \\dfrac{8}{5}$$\n그러므로 $p = 5, q = 8$이고 $p + q = 13$이다. (참고: 닮음비 $\\triangle\\mathrm{ABP} \\sim \\triangle\\mathrm{ADQ}$와 넓이 공식 $\\frac{1}{2}\\cdot 3\\sin\\alpha \\cdot 3$의 결합으로도 $2\\sin\\alpha$를 바로 얻을 수 있다.)",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "평행사변형 ABCD 내부의 네 각의 이등분선 교점 P, Q, R, S가 만드는 직사각형을 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 직각삼각형의 변 차로 $\\overline{\\mathrm{PQ}}, \\overline{\\mathrm{PS}}$를 구해 넓이 $2\\sin\\alpha$를 계산한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반각 공식 없이도 직각삼각형의 넓이 합·차 또는 $2\\sin\\frac{\\alpha}{2}\\cos\\frac{\\alpha}{2}=\\sin\\alpha$ 구조로 $\\frac{8}{5}$을 도출하는 단계",
    "level": "상",
    "primaryMethod": "각의 이등분선으로 직각삼각형들을 찾고, 변의 길이 차 $(5-3)$로 직사각형 변을 표현한다.",
    "decisiveStep": "반각 공식 없이도 직각삼각형의 넓이 합·차 또는 $2\\sin\\frac{\\alpha}{2}\\cos\\frac{\\alpha}{2}=\\sin\\alpha$ 구조로 $\\frac{8}{5}$을 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "평행사변형과 각의 이등분선"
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
        "평행사변형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "삼각형넓이공식",
        "삼각비"
      ],
      "condition": [
        "서로소"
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
    "content": "[서술형 1] 첫째항이 $2$이고 공차가 $3$인 등차수열 $\\{a_n\\}$에 대하여 $\\displaystyle\\sum_{n=1}^{8} \\dfrac{1}{a_n a_{n+1}}$의 값을 구하는 과정을 서술하고 답을 구하시오. [10점]",
    "choices": [],
    "answer": "$\\dfrac{2}{13}$",
    "solution": "등차수열 $\\{a_n\\}$의 일반항은 $a_n = 2 + (n - 1) \\cdot 3 = 3n - 1$이다.\n부분분수 분해를 이용하면\n$$\\dfrac{1}{a_n a_{n+1}} = \\dfrac{1}{(3n - 1)(3n + 2)} = \\dfrac{1}{3}\\left(\\dfrac{1}{3n - 1} - \\dfrac{1}{3n + 2}\\right)$$\n이므로 $n = 1$부터 $8$까지 합하면\n$$\\sum_{n=1}^{8} \\dfrac{1}{a_n a_{n+1}} = \\dfrac{1}{3}\\left\\{\\left(\\dfrac{1}{2} - \\dfrac{1}{5}\\right) + \\left(\\dfrac{1}{5} - \\dfrac{1}{8}\\right) + \\cdots + \\left(\\dfrac{1}{23} - \\dfrac{1}{26}\\right)\\right\\} = \\dfrac{1}{3}\\left(\\dfrac{1}{2} - \\dfrac{1}{26}\\right) = \\dfrac{1}{3} \\cdot \\dfrac{12}{26} = \\dfrac{2}{13}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 일반항과 부분분수 소거합 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 $a_n=3n-1$을 구한 뒤 부분분수 분해로 소거한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{3}(\\frac{1}{2} - \\frac{1}{26}) = \\frac{2}{13}$을 도출하는 단계",
    "level": "중하",
    "primaryMethod": "일반항 $a_n = 3n - 1$을 구해 부분분수 소거합을 계산한다.",
    "decisiveStep": "$\\frac{1}{3}(\\frac{1}{2} - \\frac{1}{26}) = \\frac{2}{13}$을 도출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수 분해"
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
        "등차수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "부분분수",
        "등차수열"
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
    "points": 10.0,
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
    "content": "[서술형 2] 좌표평면에서 함수\n$$f(x) = \\begin{cases} 2x^2 & (x < 0) \\\\ \\sqrt{x} & (x \\ge 0) \\end{cases}$$\n와 자연수 $n$에 대하여 세 점 $\\mathrm{P}_n(n, 0)$, $\\mathrm{Q}_n(0, n)$, $\\mathrm{R}_n(-n, 0)$을 꼭짓점으로 하는 삼각형 $\\mathrm{P}_n\\mathrm{Q}_n\\mathrm{R}_n$이 있다. 삼각형 $\\mathrm{P}_n\\mathrm{Q}_n\\mathrm{R}_n$의 둘레 및 내부에 있는 $x$좌표와 $y$좌표가 모두 정수인 점 중에서 $y \\ge f(x)$를 만족시키는 점의 개수를 $A_n$이라 할 때, $\\displaystyle\\sum_{n=1}^{8} A_n$의 값을 구하는 과정을 서술하고 답을 구하시오. [10점]",
    "choices": [],
    "answer": "$125$",
    "solution": "삼각형 $\\mathrm{P}_n\\mathrm{Q}_n\\mathrm{R}_n$의 둘레 및 내부의 정수점은 $-n \\le x \\le n$, $0 \\le y \\le n - |x|$를 만족시킨다.\n$1 \\le n \\le 8$에 대하여 $x$의 부호별로 $y \\ge f(x)$인 정수 $y$의 개수를 세면 다음과 같다.\n[1] $x < 0$일 때: $2x^2 \\le y \\le n + x$\n· $x = -1$: $2 \\le y \\le n - 1$이므로 $n \\ge 3$일 때 $n - 2$개 ($n=3\\sim 8$ 합: $1+2+3+4+5+6 = 21$)\n· $x = -2$: $8 \\le y \\le n - 2$이므로 $n \\le 8$에서 해가 없다. ($x \\le -2$ 모두 없음)\n[2] $x = 0$일 때: $0 \\le y \\le n$이므로 각 $n$마다 $n + 1$개 ($n=1\\sim 8$ 합: $2+3+\\cdots+9 = 44$)\n[3] $x > 0$일 때: $\\sqrt{x} \\le y \\le n - x$\n· $x = 1$: $1 \\le y \\le n - 1 \\implies n - 1$개 ($n=2\\sim 8$ 합: $1+2+\\cdots+7 = 28$)\n· $x = 2$: $2 \\le y \\le n - 2 \\implies n - 3$개 ($n=4\\sim 8$ 합: $1+2+3+4+5 = 15$)\n· $x = 3$: $2 \\le y \\le n - 3 \\implies n - 4$개 ($n=5\\sim 8$ 합: $1+2+3+4 = 10$)\n· $x = 4$: $2 \\le y \\le n - 4 \\implies n - 5$개 ($n=6\\sim 8$ 합: $1+2+3 = 6$)\n· $x = 5$: $3 \\le y \\le n - 5 \\implies n - 7$개 ($n=8$일 때 $1$개)\n· $x \\ge 6$: $\\lceil\\sqrt{x}\\rceil = 3 > 8 - 6 = 2$이므로 없다.\n따라서 $\\displaystyle\\sum_{n=1}^{8} A_n = 21 + 44 + (28 + 15 + 10 + 6 + 1) = 125$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 영역 내 격자점 개수 합산 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x<0$, $x=0$, $x>0$으로 나누어 정수 $x$별 $y$의 개수를 합산한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x<0$, $x=0$, $x>0$ 각 정수 $x$에 대해 유효한 $n$의 범위를 빠짐없이 합산하는 단계",
    "level": "상",
    "primaryMethod": "$x$좌표를 고정하고 부등식 $f(x) \\le y \\le n - |x|$를 만족하는 정수 $y$의 개수를 합산한다.",
    "decisiveStep": "$x<0$, $x=0$, $x>0$ 각 정수 $x$에 대해 유효한 $n$의 범위를 빠짐없이 합산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "격자점의 개수"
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
        "함수",
        "삼각형"
      ],
      "goal": [
        "합"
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
