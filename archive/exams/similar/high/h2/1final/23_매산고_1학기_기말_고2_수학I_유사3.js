window.examTitle = "23_매산고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "23_매산고_1학기_기말_고2_수학I_유사3";
window.examMeta = {
  "stem": "23_매산고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/23_매산고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 20,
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
    "points": 3.9,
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
      "공차"
    ],
    "content": "등차수열 $\\{a_n\\}$에 대하여 $a_3 = 11$, $a_{11} = 59$일 때, $a_1 + d$의 값은? (단, $d$는 공차이다.)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "공차를 $d$라 하면 $a_{11} - a_3 = 8d = 59 - 11 = 48$이므로 $d = 6$이다.\n$a_3 = a_1 + 2(6) = 11$에서 $a_1 = -1$이므로 $a_1 + d = -1 + 6 = 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 두 항으로부터 첫째항과 공차를 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 항으로부터 공차와 첫째항을 구해 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$a_{11} - a_3 = 8d$로 공차 $d=6$을 구하고 $a_1 = -1$을 찾아 합산한다.",
    "decisiveStep": "$8d = 48$에서 $d=6$, $a_1=-1$을 구하는 단계",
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
        "합"
      ],
      "method": [
        "일반항"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": 2,
    "displayNo": 2,
    "sourceOrdinal": 2,
    "points": 3.9,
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
      "자연수의 합"
    ],
    "content": "$\\displaystyle\\sum_{k=1}^{10} (3k - 1)$의 값은?",
    "choices": [
      "$145$",
      "$150$",
      "$155$",
      "$160$",
      "$165$"
    ],
    "answer": "③",
    "solution": "시그마의 성질에 의하여\n$$\\sum_{k=1}^{10} (3k - 1) = 3 \\cdot \\frac{10 \\times 11}{2} - 10 = 165 - 10 = 155$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차식의 시그마 합을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 공식 1회 적용으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식의 시그마 합을 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "시그마 선형성과 자연수의 합 공식을 적용해 계산한다.",
    "decisiveStep": "$3 \\cdot 55 - 10 = 155$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호 Σ",
      "l4": "자연수의 합"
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
        "시그마"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_07_SIGMA_NOTATION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "category": "수학I-수열",
    "tags": [
      "수학적 귀납법",
      "증명 원리"
    ],
    "content": "$3$ 이상의 모든 자연수 $n$에 대하여 명제 $p(n)$이 성립함을 증명하려면 다음을 보이면 된다.\n\n(i) $n =$ (가)일 때, 명제 $p(n)$이 성립한다.\n(ii) $n = k$ ($k \\ge$ (가))일 때 명제 $p(n)$이 성립한다고 가정하면 $n =$ (나)일 때도 명제 $p(n)$이 성립한다.\n이와 같이 증명하는 방법을 (다)이라 한다.\n\n위의 (가), (나), (다)에 알맞은 것은?",
    "choices": [
      "(가): $3$, (나): $k + 1$, (다): 수열의 귀납적 정의",
      "(가): $1$, (나): $k + 1$, (다): 수학적 귀납법",
      "(가): $3$, (나): $k - 1$, (다): 수학적 귀납법",
      "(가): $3$, (나): $k + 1$, (다): 수학적 귀납법",
      "(가): $1$, (나): $k$, (다): 수열의 귀납적 정의"
    ],
    "answer": "④",
    "solution": "$3$ 이상의 모든 자연수에 대한 명제이므로 시작 단계는 $n = 3$이고, 귀납 단계는 $n = k$일 때의 가정으로부터 $n = k + 1$일 때 성립함을 보이는 것이다. 이러한 증명 방법을 수학적 귀납법이라 한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 귀납법의 기본 구조를 묻는 개념 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "개념 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시작 조건이 $n \\ge 3$인 경우의 수학적 귀납법 원리를 확인하는 문항이다.",
    "level": "하",
    "primaryMethod": "시작 조건 $n \\ge 3$에 맞는 기초 단계와 귀납 단계, 증명법 명칭을 확인한다.",
    "decisiveStep": "$3$ 이상의 자연수에 대해 기초 단계가 $n=3$임을 파악하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "원리"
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
        "수학적귀납법"
      ],
      "goal": [
        "복원"
      ],
      "method": [
        "수학적귀납법"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_08_MATHEMATICAL_INDUCTION"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": 4,
    "displayNo": 4,
    "sourceOrdinal": 4,
    "points": 4,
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
      "등차수열의 합"
    ],
    "content": "등차수열 $\\{a_n\\}$의 첫째항이 $-4$, 공차가 $5$일 때, 수열 $\\{a_n\\}$의 첫째항부터 제$9$항까지의 합은?",
    "choices": [
      "$144$",
      "$153$",
      "$162$",
      "$171$",
      "$180$"
    ],
    "answer": "①",
    "solution": "등차수열의 합 공식에 의하여\n$$S_9 = \\frac{9\\{2(-4) + (9 - 1) \\cdot 5\\}}{2} = \\frac{9 \\times 32}{2} = 144$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 합 공식을 직접 적용하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합 공식 1회 적용으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 첫째항을 갖는 등차수열의 부분합을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "첫째항 $-4$, 공차 $5$, 항수 $9$를 등차수열 합 공식에 대입한다.",
    "decisiveStep": "$\\frac{9(-8 + 40)}{2} = 144$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "합"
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
        "합"
      ],
      "method": [
        "수열의합"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
    "points": 4.1,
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
      "점화식",
      "등비수열의 합"
    ],
    "content": "귀납적으로 정의된 수열 $\\{a_n\\}$이 $a_1 = 2$, $a_{n+1} = 4a_n$ ($n = 1, 2, 3, \\cdots$)을 만족시킬 때, 수열 $\\{a_n\\}$의 첫째항부터 제$15$항까지의 합은?",
    "choices": [
      "$\\dfrac{2(4^{15} - 1)}{3}$",
      "$\\dfrac{2(4^{14} - 1)}{3}$",
      "$\\dfrac{4^{15} - 1}{3}$",
      "$\\dfrac{2(4^{16} - 1)}{3}$",
      "$2(4^{15} - 1)$"
    ],
    "answer": "①",
    "solution": "점화식에서 수열 $\\{a_n\\}$은 첫째항이 $2$, 공비가 $4$인 등비수열이므로 제$15$항까지의 합은\n$$S_{15} = \\frac{2(4^{15} - 1)}{4 - 1} = \\frac{2(4^{15} - 1)}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 점화식을 읽어 합 공식을 적용하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합 공식 1회 적용으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "귀납적 정의로부터 등비수열을 파악해 합을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "점화식에서 첫째항 $2$, 공비 $4$를 읽어 등비수열의 합 공식에 대입한다.",
    "decisiveStep": "$\\frac{2(4^{15}-1)}{4-1}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "합"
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
        "등비수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "수열의합"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 4.1,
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
      "둔각삼각형"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 6$, $\\overline{\\mathrm{BC}} = 5$, $\\angle \\mathrm{ABC} = 135^\\circ$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$\\dfrac{7\\sqrt{2}}{2}$",
      "$\\dfrac{9\\sqrt{2}}{2}$",
      "$\\dfrac{11\\sqrt{2}}{2}$",
      "$\\dfrac{13\\sqrt{2}}{2}$",
      "$\\dfrac{15\\sqrt{2}}{2}$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이는\n$$S = \\frac{1}{2} \\times 6 \\times 5 \\times \\sin 135^\\circ = 15 \\times \\frac{\\sqrt{2}}{2} = \\frac{15\\sqrt{2}}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 변과 둔각 끼인각이 주어진 삼각형 넓이 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 공식 1회 대입으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각 $135^\\circ$를 끼인각으로 갖는 삼각형의 넓이 기초 문항이다.",
    "level": "하",
    "primaryMethod": "두 변과 끼인각 $135^\\circ$를 넓이 공식에 대입한다.",
    "decisiveStep": "$\\sin 135^\\circ = \\frac{\\sqrt{2}}{2}$를 대입해 $\\frac{15\\sqrt{2}}{2}$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "두 변과 끼인각"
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
        "넓이"
      ],
      "method": [
        "삼각형넓이공식"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_05_TRIANGLE_AREA"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 4.2,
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
    "content": "그림과 같이 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 3\\sqrt{3}$, $\\angle \\mathrm{C} = 60^\\circ$이다. 삼각형 $\\mathrm{ABC}$의 외접원의 반지름의 길이를 $R$이라 할 때, $R^2$의 값은?",
    "choices": [
      "$0$",
      "$3$",
      "$6$",
      "$9$",
      "$12$"
    ],
    "answer": "④",
    "solution": "사인법칙에 의하여\n$$2R = \\frac{\\overline{\\mathrm{AB}}}{\\sin 60^\\circ} = \\frac{3\\sqrt{3}}{\\frac{\\sqrt{3}}{2}} = 6 \\implies R = 3$$\n따라서 $R^2 = 3^2 = 9$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "삼각형 ABC와 변 AB, 대각 C=60°가 표시된 도해가 필요하다.",
      "geometry": {
        "type": "triangle",
        "labels": [
          "A",
          "B",
          "C"
        ],
        "sides": {
          "AB": "3√3"
        },
        "angles": {
          "C": "60°"
        }
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 1회 적용과 제곱 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인법칙으로 외접원 반지름의 제곱을 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "사인법칙 $\\frac{\\overline{\\mathrm{AB}}}{\\sin C} = 2R$로 반지름 $R=3$을 구한다.",
    "decisiveStep": "$2R = 6$에서 $R=3$, $R^2=9$를 구하는 단계",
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
        "값"
      ],
      "method": [
        "사인법칙"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_05_SINE_LAW",
    "image": "assets/images/23_매산고_1학기_기말_고2_수학I_유사3/q7-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고2_수학I_유사3/q7-problem.plan.json"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 4.3,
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
      "점화식"
    ],
    "content": "수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여 $a_n a_{n+1} = 4n$이고 $a_3 = 2$일 때, $a_1 + a_4$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "점화식 $a_n a_{n+1} = 4n$에 $n = 2, 1, 3$을 차례로 대입하면\n$n = 2$: $a_2 a_3 = 8 \\implies 2a_2 = 8 \\implies a_2 = 4$\n$n = 1$: $a_1 a_2 = 4 \\implies 4a_1 = 4 \\implies a_1 = 1$\n$n = 3$: $a_3 a_4 = 12 \\implies 2a_4 = 12 \\implies a_4 = 6$\n따라서 $a_1 + a_4 = 1 + 6 = 7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인접 두 항의 곱 점화식에 $n$을 대입해 역추적하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순차 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인접항 곱 점화식에서 중간 항으로부터 앞뒤 항을 역산하는 문항이다.",
    "level": "중하",
    "primaryMethod": "$a_3=2$를 기준으로 $n=2, 1, 3$을 대입해 $a_2, a_1, a_4$를 차례로 구한다.",
    "decisiveStep": "$a_2=4, a_1=1, a_4=6$을 차례로 역산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "항의 계산"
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
        "합"
      ],
      "method": [
        "대입"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_SEQUENCE_APPLICATION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": 9,
    "displayNo": 9,
    "sourceOrdinal": 9,
    "points": 4.3,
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
      "등비수열의 합"
    ],
    "content": "등비수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_6 = 28S_3$이고 $S_4 = 5a_1 + 35$일 때, $a_2$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "공비를 $r$이라 하자. $r = 1$이면 $S_6 = 6a_1$, $S_3 = 3a_1$이고, $a_1 = 0$이면 $S_4 = 0 \\ne 35$이므로 $a_1 \\ne 0$, $r \\ne 1$이다.\n$S_6 = (1 + r^3)S_3$이고 $1 + r + r^2 = \\left(r + \\dfrac{1}{2}\\right)^2 + \\dfrac{3}{4} > 0$이므로 $S_3 \\ne 0$이다. 따라서\n$$1 + r^3 = 28 \\implies r^3 = 27 \\implies r = 3$$\n$S_4 = a_1(1 + 3 + 9 + 27) = 40a_1 = 5a_1 + 35$에서 $35a_1 = 35$, 즉 $a_1 = 1$이다.\n그러므로 $a_2 = a_1 r = 1 \\times 3 = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 부분합 비와 항 등식을 연립하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부분합 인수분해와 일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분합 비율과 $S_4$ 조건을 연립해 등비수열의 둘째항을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$S_6 = (1+r^3)S_3$에서 $r=3$을 구한 뒤 $S_4 = 40a_1$을 이용해 $a_1=1$을 찾는다.",
    "decisiveStep": "$S_3 \\ne 0$ 확인 후 $1 + r^3 = 28$에서 $r=3$을 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "합"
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
        "수열의합",
        "등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "수열의합",
        "인수분해"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
    "points": 4.4,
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
      "나머지정리"
    ],
    "content": "첫째항이 $-5$인 등차수열 $\\{a_n\\}$과 $x$에 대한 사차식\n$$f(x) = a_{11}x^4 + a_9 x^3 + a_7 x^2 + a_5 x + a_3$$\n를 $x + 1$로 나누었을 때의 나머지가 $25$일 때, $\\displaystyle\\sum_{k=1}^{11} a_k$의 값은?",
    "choices": [
      "$209$",
      "$220$",
      "$231$",
      "$242$",
      "$253$"
    ],
    "answer": "②",
    "solution": "나머지정리에 의하여 $f(-1) = a_{11} - a_9 + a_7 - a_5 + a_3 = 25$이다.\n공차를 $d$라 하면 $a_n = -5 + (n - 1)d$이므로\n$$(-5 + 10d) - (-5 + 8d) + (-5 + 6d) - (-5 + 4d) + (-5 + 2d) = -5 + 6d = 25$$\n따라서 $6d = 30$, 즉 $d = 5$이다.\n그러므로 $\\displaystyle\\sum_{k=1}^{11} a_k = 11 a_6 = 11(-5 + 5 \\cdot 5) = 11 \\times 20 = 220$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 등차수열의 합을 결합한 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$f(-1)$ 계산으로 공차를 구해 합을 계산하면 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리 조건으로 등차수열의 공차를 찾아 제11항까지의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "나머지정리 $f(-1)=25$를 공차 $d$에 대한 식으로 정리해 $d=5$를 구한다.",
    "decisiveStep": "$a_{11}-a_9+a_7-a_5+a_3 = -5 + 6d = 25$에서 $d=5$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "합과 나머지정리"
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
        "다항식",
        "시그마"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "나머지정리",
        "수열의합"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 4.5,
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
      "수열의 합과 일반항",
      "부분분수"
    ],
    "content": "수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여 $\\displaystyle\\sum_{k=1}^{n} \\frac{k + 1}{a_k} = 90(n + 1)$을 만족시킬 때, $\\displaystyle\\sum_{k=1}^{13} \\frac{1}{a_k(k + 2)}$의 값은?",
    "choices": [
      "$36$",
      "$42$",
      "$45$",
      "$48$",
      "$54$"
    ],
    "answer": "⑤",
    "solution": "$T_n = \\displaystyle\\sum_{k=1}^{n} \\frac{k + 1}{a_k} = 90(n + 1)$이라 하자.\n$n = 1$일 때 $\\dfrac{2}{a_1} = T_1 = 180$이므로 $\\dfrac{1}{a_1} = 90$이다.\n$n \\ge 2$일 때 $\\dfrac{n + 1}{a_n} = T_n - T_{n-1} = 90(n + 1) - 90n = 90$이므로 $\\dfrac{1}{a_n} = \\dfrac{90}{n + 1}$이다.\n따라서 첫 항은 $\\dfrac{90}{3}=30$이고, 나머지는 부분분수로 정리하면\n$$90\\sum_{k=2}^{13}\\frac{1}{(k+1)(k+2)}=90\\left(\\frac{1}{3}-\\frac{1}{15}\\right)=24$$\n이므로 구하는 값은 $30+24=54$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합 식에서 $\\frac{1}{a_n}$을 복원해 부분분수로 합산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$T_n - T_{n-1}$ 계산과 망원 소거만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수열의 합에서 일반항을 복원해 부분분수 망원합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$T_1$에서 첫 항을 구하고, $n\\ge2$에서는 $T_n-T_{n-1}$에서 일반항을 구해 부분분수로 합산한다.",
    "decisiveStep": "첫 항 $30$과 부분분수의 합 $90(\\frac13-\\frac1{15})=24$를 더한다.",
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
        "시그마",
        "등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "일반항",
        "부분분수"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_07_SEQUENCE_SUM"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "수학I-지수와 로그",
    "tags": [
      "지수함수와 로그함수",
      "점근선"
    ],
    "content": "두 실수 $a, b$ ($0 < a < 1$, $b > 1$)에 대하여 두 함수 $f(x) = a^x + t$와 $g(x) = \\log_b(2x - 2b)$의 그래프의 교점을 $\\mathrm{P}$라 하고, 두 함수의 그래프의 점근선의 교점을 $\\mathrm{Q}$라 하자. 점 $\\mathrm{Q}$가 원점 $\\mathrm{O}$와 점 $\\mathrm{P}$를 잇는 선분 $\\mathrm{OP}$를 $2 : 1$로 내분하는 점일 때, 실수 $t$의 값은?",
    "choices": [
      "$\\dfrac{0}{3}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$"
    ],
    "answer": "③",
    "solution": "$y = a^x + t$의 점근선은 $y = t$이고, $y = \\log_b(2x - 2b)$의 점근선은 $x = b$이므로 점근선의 교점은 $\\mathrm{Q}(b, t)$이다.\n점 $\\mathrm{Q}$가 선분 $\\mathrm{OP}$를 $2 : 1$로 내분하므로 $\\overrightarrow{\\mathrm{OP}}$의 좌표, 즉 $\\mathrm{P}$의 좌표는 $\\mathrm{P}\\left(\\dfrac{3}{2}b,\\ \\dfrac{3}{2}t\\right)$이다.\n점 $\\mathrm{P}$가 곡선 $y = \\log_b(2x - 2b)$ 위의 점이므로\n$$\\frac{3}{2}t = \\log_b\\left(2 \\cdot \\frac{3}{2}b - 2b\\right) = \\log_b b = 1 \\implies t = \\frac{2}{3}$$\n(이때 $f\\left(\\dfrac{3}{2}b\\right) = a^{\\frac{3}{2}b} + \\dfrac{2}{3} = 1$에서 $a^{\\frac{3}{2}b} = \\dfrac{1}{3} \\in (0, 1)$이므로 조건 $0 < a < 1$, $b > 1$을 만족한다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수·로그함수의 점근선 교점과 내분점 조건을 대수적으로 연립하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내분점 좌표 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그함수의 점근선 교점과 선분 내분 조건을 결합한 문항이다.",
    "level": "중상",
    "primaryMethod": "점근선 교점 $\\mathrm{Q}(b, t)$와 $2:1$ 내분 조건으로 $\\mathrm{P}(\\frac{3}{2}b, \\frac{3}{2}t)$를 구해 로그함수에 대입한다.",
    "decisiveStep": "$\\log_b(3b - 2b) = \\log_b b = 1$을 얻어 $\\frac{3}{2}t = 1$을 푸는 단계",
    "rpm": {
      "majorUnit": "지수와 로그",
      "midUnit": "지수함수와 로그함수",
      "l3": "로그함수의 그래프",
      "l4": "점근선과 교점"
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
        "지수함수",
        "로그함수",
        "점근선",
        "점"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "대입",
        "로그"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 4.8,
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
      "점화식",
      "등비수열의 합"
    ],
    "content": "모든 항이 양수인 수열 $\\{a_n\\}$의 첫째항이 $1$이고, 모든 자연수 $n$에 대하여\n$$\\sum_{k=1}^{n} (a_{n+1} a_k) = \\sum_{k=1}^{n+1} (2^n a_k) - a_{n+1}^2$$\n이 성립할 때, $\\displaystyle\\sum_{k=1}^{8} a_k$의 값은?",
    "choices": [
      "$247$",
      "$249$",
      "$251$",
      "$253$",
      "$255$"
    ],
    "answer": "⑤",
    "solution": "$S_n = \\displaystyle\\sum_{k=1}^{n} a_k$, $x = a_{n+1}$이라 두면 주어진 식은 $x S_n = 2^n(S_n + x) - x^2$이다.\n좌변으로 이항하여 인수분해하면\n$$x^2 + (S_n - 2^n)x - 2^n S_n = (x - 2^n)(x + S_n) = 0$$\n모든 항이 양수이므로 $x + S_n > 0$이고, 따라서 $a_{n+1} = x = 2^n$이다. ($a_1 = 1 = 2^0$)\n그러므로 $\\displaystyle\\sum_{k=1}^{8} a_k = \\sum_{k=1}^{8} 2^{k-1} = 2^8 - 1 = 255$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점화식의 인수분해로 일반항 $a_n = 2^{n-1}$을 도출하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 인수분해와 등비수열 합 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합이 포함된 관계식을 인수분해해 등비수열을 도출하는 문항이다.",
    "level": "중상",
    "primaryMethod": "$S_n = \\sum_{k=1}^n a_k$로 치환해 $(a_{n+1}-2^n)(a_{n+1}+S_n)=0$으로 인수분해한다.",
    "decisiveStep": "양수 조건으로 $a_{n+1} + S_n \\ne 0$임을 확인해 $a_{n+1} = 2^n$을 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "점화식 인수분해"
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
        "시그마",
        "등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "인수분해",
        "수열의합"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 4.9,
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
      "등차수열의 합"
    ],
    "content": "수열 $\\{a_n\\}$과 등차수열 $\\{b_n\\}$에 대하여 $a_{10} = b_{10}$이고 $2$보다 큰 모든 자연수 $n$에 대하여 $\\displaystyle\\sum_{k=1}^{n-1} b_k = -a_n$을 만족시킨다. $a_6 = 25$일 때, $b_{14}$의 값은?",
    "choices": [
      "$16$",
      "$17$",
      "$18$",
      "$19$",
      "$20$"
    ],
    "answer": "②",
    "solution": "등차수열 $\\{b_n\\}$의 공차를 $d$라 하자.\n$n = 6$일 때 $\\displaystyle\\sum_{k=1}^{5} b_k = -a_6 = -25$이므로 $5b_3 = -25 \\implies b_1 + 2d = -5$이다.\n$n = 10$일 때 $\\displaystyle\\sum_{k=1}^{9} b_k = -a_{10} = -b_{10}$이므로\n$$\\frac{9(2b_1 + 8d)}{2} = -(b_1 + 9d) \\implies 9b_1 + 36d = -b_1 - 9d \\implies 10b_1 + 45d = 0 \\implies 2b_1 + 9d = 0$$\n두 식 $b_1 + 2d = -5$와 $2b_1 + 9d = 0$을 연립하면 $d = 2$, $b_1 = -9$이다.\n따라서 $b_{14} = -9 + 13 \\times 2 = 17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 수열의 합 관계식을 연립일차방정식으로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n=6, 10$ 대입과 일차연립방정식 풀이로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차수열의 부분합과 다른 수열의 항 관계식에서 일반항을 구하는 문항이다.",
    "level": "중상",
    "primaryMethod": "주어진 관계식에 $n=6, 10$을 대입해 $b_1$과 $d$에 대한 연립방정식을 푼다.",
    "decisiveStep": "$b_1 + 2d = -5$와 $2b_1 + 9d = 0$을 연립해 $d=2, b_1=-9$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "합과 항의 관계"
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
        "연립방정식",
        "수열의합"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "수학I-지수와 로그",
    "tags": [
      "지수함수와 로그함수",
      "삼각형의 넓이"
    ],
    "content": "곡선 $y = \\dfrac{1}{8}x^2$ 위의 점 $\\mathrm{A}$를 지나고 $x$축에 평행한 직선이 곡선 $y = 2^x$과 만나는 점을 $\\mathrm{B}$, 점 $\\mathrm{A}$를 지나고 $y$축에 평행한 직선이 곡선 $y = \\log_2 x$와 만나는 점을 $\\mathrm{C}$라 하면 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이다. 삼각형 $\\mathrm{ABC}$의 넓이를 $S$라 할 때, $20S$의 값은? (단, 점 $\\mathrm{A}$의 $x$좌표는 $4$보다 크다.)",
    "choices": [
      "$160$",
      "$190$",
      "$220$",
      "$250$",
      "$280$"
    ],
    "answer": "④",
    "solution": "$A=(u,v)$라 하면 $u>4$, $v=u^2/8>2$이다.\n$B=(\\log_2v,v)$, $C=(u,\\log_2u)$이므로\n$AB=|u-\\log_2v|$, $AC=|v-\\log_2u|$이다.\n\n모든 양수 $z$에서 $z>\\log_2z$임을 먼저 보이자.\n$0<z\\le1$이면 $2^z>1\\ge z$이다.\n$z>1$이면 $m\\le z<m+1$인 자연수 $m$을 잡는다.\n$2^1=2\\ge1+1$이고, $2^m\\ge m+1$이면 $2^{m+1}\\ge2(m+1)\\ge m+2$이다.\n수학적 귀납법에 의해 모든 자연수 $m$에서 $2^m\\ge m+1$이다.\n따라서 $2^z\\ge2^m\\ge m+1>z$이다.\n양변에 밑이 $2$인 로그를 취하면 $z>\\log_2z$이다.\n\n두 절댓값 안의 식의 합은\n$(u-\\log_2v)+(v-\\log_2u)=(u-\\log_2u)+(v-\\log_2v)>0$이다.\n$AB=AC$에서 두 식이 부호만 반대라면 그 합이 $0$이 되어 모순이다.\n따라서 $u-\\log_2v=v-\\log_2u$이다.\n정리하면 $u+\\log_2u=v+\\log_2v$이다.\n함수 $x+\\log_2x$는 $x>0$에서 증가하므로 $u=v$이다.\n$u=u^2/8$, $u>4$에서 $u=8$이다.\n따라서 $A=(8,8)$, $B=(3,8)$, $C=(8,3)$이고 $AB=AC=5$이다.\n$S=\\dfrac12\\cdot5\\cdot5=\\dfrac{25}{2}$이므로 $20S=250$이다.\n정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 지수·로그함수의 역함수 대칭을 이용하는 해석 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 설정 후 방정식 해 $u=8$ 도출과 직각삼각형 넓이 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 관계인 지수·로그함수와 이차함수 위 점의 수평·수직 교점 거리를 이용한 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "점 $\\mathrm{A}(u, \\frac{u^2}{8})$에서 $\\mathrm{B}, \\mathrm{C}$의 좌표를 구해 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}$ 방정식의 해 $u=8$을 찾는다.",
    "decisiveStep": "$u > 4$에서 증가성을 이용해 $u=8$을 유일 해로 확정하고 $S = \\frac{25}{2}$를 구하는 단계",
    "rpm": {
      "majorUnit": "지수와 로그",
      "midUnit": "지수함수와 로그함수",
      "l3": "지수함수와 로그함수의 관계",
      "l4": "그래프와 도형 넓이"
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
        "함수",
        "지수함수",
        "로그함수",
        "삼각형"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "좌표",
        "삼각형넓이공식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 4,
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
      "코사인법칙"
    ],
    "content": "[단답형 1] 그림과 같이 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 4$, $\\overline{\\mathrm{BC}} = 6\\sqrt{2}$, $\\angle \\mathrm{B} = 135^\\circ$일 때, 선분 $\\mathrm{AC}$의 길이를 구하시오.",
    "choices": [],
    "answer": "$2\\sqrt{34}$",
    "solution": "삼각형 $\\mathrm{ABC}$에 코사인법칙을 적용하면\n$$\\overline{\\mathrm{AC}}^2 = 4^2 + (6\\sqrt{2})^2 - 2 \\cdot 4 \\cdot 6\\sqrt{2} \\cos 135^\\circ = 16 + 72 - 48\\sqrt{2}\\left(-\\frac{\\sqrt{2}}{2}\\right) = 88 + 48 = 136$$\n따라서 $\\overline{\\mathrm{AC}} = \\sqrt{136} = 2\\sqrt{34}$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "둔각 135°와 두 변의 길이가 주어진 삼각형 ABC 도해가 필요하다.",
      "geometry": {
        "type": "triangle",
        "labels": [
          "A",
          "B",
          "C"
        ],
        "sides": {
          "AB": "4",
          "BC": "6√2"
        },
        "angles": {
          "B": "135°"
        }
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙 1회 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각삼각형에서 코사인법칙으로 대변의 길이를 구하는 단답형 문항이다.",
    "level": "중하",
    "primaryMethod": "두 변과 둔각 끼인각 $135^\\circ$에 코사인법칙을 적용해 $\\overline{\\mathrm{AC}}$를 구한다.",
    "decisiveStep": "$\\cos 135^\\circ = -\\frac{\\sqrt{2}}{2}$를 대입해 $\\overline{\\mathrm{AC}}^2 = 136$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "변의 길이"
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
        "길이"
      ],
      "method": [
        "코사인법칙"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_05_COSINE_LAW",
    "image": "assets/images/23_매산고_1학기_기말_고2_수학I_유사3/q16-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고2_수학I_유사3/q16-problem.plan.json"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 5,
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
      "원에 내접하는 사각형",
      "코사인법칙",
      "사인법칙"
    ],
    "content": "[단답형 2] 그림과 같이 원에 내접하는 사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{BC}} = 5$, $\\overline{\\mathrm{CD}} = 2$, $\\sin(\\angle \\mathrm{BAD}) = \\dfrac{2\\sqrt{6}}{5}$일 때, 삼각형 $\\mathrm{BCD}$의 외접원의 반지름의 길이를 구하시오. (단, $\\angle \\mathrm{BAD} < \\dfrac{\\pi}{2}$이다.)",
    "choices": [],
    "answer": "$\\dfrac{5\\sqrt{22}}{8}$",
    "solution": "$\\angle \\mathrm{BAD} < \\dfrac{\\pi}{2}$이고 $\\sin(\\angle \\mathrm{BAD}) = \\dfrac{2\\sqrt{6}}{5}$이므로 $\\cos(\\angle \\mathrm{BAD}) = \\dfrac{1}{5}$이다.\n사각형 $\\mathrm{ABCD}$가 원에 내접하므로 $\\angle \\mathrm{BCD} = \\pi - \\angle \\mathrm{BAD}$이고, 따라서\n$$\\cos(\\angle \\mathrm{BCD}) = -\\frac{1}{5}, \\quad \\sin(\\angle \\mathrm{BCD}) = \\frac{2\\sqrt{6}}{5}$$\n$\\triangle \\mathrm{BCD}$에서 코사인법칙에 의하여\n$$\\overline{\\mathrm{BD}}^2 = 5^2 + 2^2 - 2 \\cdot 5 \\cdot 2 \\left(-\\frac{1}{5}\\right) = 25 + 4 + 4 = 33 \\implies \\overline{\\mathrm{BD}} = \\sqrt{33}$$\n따라서 $\\triangle \\mathrm{BCD}$의 외접원의 반지름 $R$은 사인법칙에 의하여\n$$R = \\frac{\\overline{\\mathrm{BD}}}{2\\sin(\\angle \\mathrm{BCD})} = \\frac{\\sqrt{33}}{2 \\cdot \\frac{2\\sqrt{6}}{5}} = \\frac{5\\sqrt{33}}{4\\sqrt{6}} = \\frac{5\\sqrt{22}}{8}$$",
    "questionPlan": {
      "status": "ADD",
      "reason": "원에 내접하는 사각형 ABCD와 변 BC, CD, 대각 ∠BAD를 나타내는 도해가 필요하다.",
      "geometry": {
        "type": "inscribed_quadrilateral_diag",
        "BC": 5,
        "CD": 2,
        "angleA": "BAD"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내접사각형 보각 성질과 코사인·사인법칙 적용으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형의 대각 성질과 코사인·사인법칙을 결합한 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "보각 관계로 $\\cos(\\angle \\mathrm{BCD})$를 구해 $\\overline{\\mathrm{BD}}$를 찾은 뒤 사인법칙으로 외접원 반지름을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{BD}} = \\sqrt{33}$을 구해 사인법칙으로 $R = \\frac{5\\sqrt{22}}{8}$을 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "원에 내접하는 사각형"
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
        "사각형",
        "길이",
        "각"
      ],
      "goal": [
        "반지름"
      ],
      "method": [
        "코사인법칙",
        "사인법칙"
      ],
      "condition": [
        "내접"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_05_TRIANGLE_AREA",
    "image": "assets/images/23_매산고_1학기_기말_고2_수학I_유사3/q17-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_1학기_기말_고2_수학I_유사3/q17-problem.plan.json"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "수학I-삼각함수",
    "tags": [
      "절댓값 삼각함수",
      "실근의 개수"
    ],
    "content": "[단답형 3] 자연수 $n$에 대하여 $0 \\le x \\le 2\\pi$에서 정의된 함수 $f(x) = \\left|\\sin x - \\dfrac{n}{8}\\right| + \\dfrac{n}{8}$이 있다. 실수 $t$에 대하여 방정식 $f(x) = t$의 서로 다른 실근의 개수를 $g(t)$라 할 때, 함수 $g(t)$의 치역의 원소의 개수가 $6$이 되도록 하는 모든 자연수 $n$의 값의 합을 구하시오.",
    "choices": [],
    "answer": "$6$",
    "solution": "$c = \\dfrac{n}{8}$, $y = \\sin x$라 두면 $f(x) = \\begin{cases} y & (y \\ge c) \\\\ 2c - y & (y < c) \\end{cases}$이다.\n$0 \\le x \\le 2\\pi$에서 $\\sin x = k$의 실근 개수는 $k = 0$일 때 $3$개($0, \\pi, 2\\pi$), $-1 < k < 1$ ($k \\ne 0$)일 때 $2$개, $k = \\pm 1$일 때 $1$개이다.\n(1) $0 < c < \\dfrac{1}{2}$ ($n = 1, 2, 3$)일 때: $2c < 1$이므로\n- $t = c$: $y = c$ ($2$개) $\\implies g(t) = 2$\n- $c < t < 2c$ 또는 $2c < t < 1$: $y=t$ ($2$개), $y=2c-t$ ($2$개) $\\implies g(t) = 4$\n- $t = 2c$: $y = 2c$ ($2$개), $y = 0$ ($3$개) $\\implies g(t) = 5$\n- $t = 1$: $y = 1$ ($1$개), $y = 2c - 1$ ($2$개) $\\implies g(t) = 3$\n- $1 < t < 1 + 2c$: $y = 2c - t$ ($2$개) $\\implies g(t) = 2$\n- $t = 1 + 2c$: $y = -1$ ($1$개) $\\implies g(t) = 1$\n- $t < c$ 또는 $t > 1 + 2c$: 실근이 없으므로 $g(t) = 0$.\n따라서 치역은 $\\{0, 1, 2, 3, 4, 5\\}$로 원소가 $6$개이다.\n(2) $c \\ge \\dfrac{1}{2}$ ($n \\ge 4$)일 때는 $y = 0$에 해당하는 $t = 2c$가 $1$ 이상이 되어 최대 실근 개수가 $4$ 이하가 되므로 치역의 원소 개수가 $5$ 이하이다.\n따라서 가능한 $n$은 $1, 2, 3$이고 그 합은 $1 + 2 + 3 = 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 절댓값 꺾기 그래프의 교점 개수 치역을 분석하는 해석 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$y=\\sin x$ 치환 후 경우 분류만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 양 끝점이 포함된 $[0, 2\\pi]$에서 절댓값 사인함수의 실근 개수 치역을 분석하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$c = \\frac{n}{8}$의 범위를 $0 < c < \\frac{1}{2}$과 $c \\ge \\frac{1}{2}$로 나누어 $y = 0$의 3중 근 발생 여부를 따진다.",
    "decisiveStep": "$0 \\le x \\le 2\\pi$에서 $\\sin x = 0$이 $3$개의 근을 가져 $t=2c < 1$일 때만 $g(t)=5$가 나옴을 파악하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "사인함수의 그래프",
      "l4": "절댓값과 실근 개수"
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
        "삼각함수",
        "절댓값",
        "방정식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "치환",
        "경우분류"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_TRIG_ABSOLUTE_PERIOD_COMBINATION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "수학I-삼각함수",
    "tags": [
      "삼각방정식",
      "등차수열의 합"
    ],
    "content": "[서술형 1] 함수\n$$f(x) = \\begin{cases} \\sin\\pi x & (\\sin\\pi x \\ge \\cos\\pi x) \\\\ \\cos\\pi x & (\\sin\\pi x < \\cos\\pi x) \\end{cases}$$\n에 대하여 $0 \\le x \\le \\dfrac{n}{8}$에서 방정식 $\\{f(x)\\}^2 = \\dfrac{1}{2}$의 모든 실근의 합이 $36$이 되도록 하는 모든 자연수 $n$의 값의 합을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$190$",
    "solution": "$\\theta = \\pi x$라 두자. $\\sin^2\\theta + \\cos^2\\theta = 1$이므로 $\\{f(x)\\}^2 = \\dfrac{1}{2}$이 성립할 때 $\\sin^2\\theta = \\cos^2\\theta = \\dfrac{1}{2}$, 즉 $|\\sin\\theta| = |\\cos\\theta| = \\dfrac{\\sqrt{2}}{2}$이다.\n이는 $\\sin\\theta = \\cos\\theta$ 또는 $\\sin\\theta = -\\cos\\theta$인 모든 $\\theta \\ge 0$에서 항상 만족하므로, 양의 실근을 작은 순서대로 나열하면\n$$\\theta = \\frac{\\pi}{4},\\ \\frac{3\\pi}{4},\\ \\frac{5\\pi}{4},\\ \\frac{7\\pi}{4},\\ \\cdots \\implies x = \\frac{1}{4},\\ \\frac{3}{4},\\ \\frac{5}{4},\\ \\frac{7}{4},\\ \\cdots$$\n따라서 $m$번째 실근까지의 합은\n$$\\sum_{j=1}^{m} \\frac{2j - 1}{4} = \\frac{m^2}{4} = 36 \\implies m^2 = 144 \\implies m = 12$$\n$12$번째 실근은 $\\dfrac{23}{4} = \\dfrac{46}{8}$, $13$번째 실근은 $\\dfrac{25}{4} = \\dfrac{50}{8}$이므로\n$$\\frac{46}{8} \\le \\frac{n}{8} < \\frac{50}{8} \\implies 46 \\le n < 50$$\n가능한 자연수 $n$은 $46, 47, 48, 49$이므로 그 합은 $46 + 47 + 48 + 49 = 190$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식의 실근 등차수열 합 조건으로 구간 상한을 구하는 해석 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\sin^2\\theta = \\cos^2\\theta = 1/2$ 동치 변환과 홀수 합 공식으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값 삼각함수의 방정식 실근이 등차수열을 이룸을 이용해 구간 상한을 구하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$\\{f(x)\\}^2 = \\frac{1}{2}$이 $|\\sin\\pi x| = |\\cos\\pi x| = \\frac{\\sqrt{2}}{2}$와 동치임을 이용해 실근 수열의 합을 구한다.",
    "decisiveStep": "$m$개 실근의 합 $\\frac{m^2}{4} = 36$에서 $m=12$를 구해 $46 \\le n < 50$을 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "실근의 합"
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
        "삼각함수",
        "방정식",
        "범위"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "수열의합",
        "삼각방정식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_TRIGONOMETRIC_EQUATION",
    "templateKey": "TPL_TRIGONOMETRIC_EQUATION_COUNT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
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
      "역추적",
      "최댓값"
    ],
    "content": "[서술형 2] 수열 $\\{a_n\\}$에 대하여 $a_n = 8$을 만족시키는 $18$ 이하의 자연수 $n$의 개수가 $7$개이고, 모든 자연수 $n$에 대하여\n$$a_{n+1} = \\begin{cases} a_n + 1 & (a_n\\text{이 홀수인 경우}) \\\\ \\dfrac{1}{2}a_n + 3 & (a_n\\text{이 짝수인 경우}) \\end{cases}$$\n이다. $\\displaystyle\\sum_{n=1}^{25} a_n$의 최댓값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$304$",
    "solution": "점화식에 의해 $7 \\to 8 \\to 7$이 반복되므로 한 번 $8$이 나타나면 이후 $2$칸마다 $8$이 나타난다.\n$18$ 이하의 항 중 $a_n = 8$인 항이 정확히 $7$개이려면 첫 번째 $8$의 항 번호 $p$가 $p + 12 \\le 18 < p + 14$를 만족해야 하므로 $p = 5$ 또는 $p = 6$이다.\n어떤 항 $y$의 바로 앞 항 $x$는 $x = y - 1$ ($x$ 홀수) 또는 $x = 2y - 6$ ($x$ 짝수)이다. 뒤 항의 상한을 짝수 $M\\ge8$이라 하고 실제 뒤 항을 $y\\le M$이라 하자.\n두 역후보에 대하여 $y-1\\le M-1\\le2M-6$, $2y-6\\le2M-6$이다.\n따라서 앞 항의 상한은 $2M-6$이다.\n이 상한은 짝수이며 다음 항이 $M$이 되므로 실제로 가능하다.\n$M=8$에서 $10,14,22,38,70,\\dots$으로 역추적하면 각 앞 항의 상한을 동시에 달성한다.\n이 앞 항들은 모두 $8$보다 크므로 첫 $8$의 위치도 유지된다. 따라서 그 합이 최대이다.\n(1) $p = 5$ ($a_5 = 8$)일 때: 역추적 최댓값은 $a_4 = 10$, $a_3 = 14$, $a_2 = 22$, $a_1 = 38$ (합 $84$)이고, $a_5 \\sim a_{25}$ ($8$이 $11$개, $7$이 $10$개)의 합은 $88 + 70 = 158$이므로 총합은 $84 + 158 = 242$이다.\n(2) $p = 6$ ($a_6 = 8$)일 때: 역추적 최댓값은 $a_5 = 10$, $a_4 = 14$, $a_3 = 22$, $a_2 = 38$, $a_1 = 70$ (합 $154$)이고, $a_6 \\sim a_{25}$ ($8$이 $10$개, $7$이 $10$개)의 합은 $80 + 70 = 150$이므로 총합은 $154 + 150 = 304$이다.\n따라서 구하는 최댓값은 $304$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "홀짝 점화식의 순환 주기와 역추적 최대화를 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역추적 분기 최댓값 선택과 순환 합산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀짝 분기 점화식에서 특정 항 출현 횟수 조건으로 첫 출현 위치를 찾고 역추적 합을 최대화하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "순환 $7 \\leftrightarrow 8$로부터 첫 $8$의 위치 $p=5, 6$을 특정한 뒤 역추적 최댓값을 비교한다.",
    "decisiveStep": "$p=6$일 때 $2y-6$ 경로를 연속 선택해 $a_1=70$과 총합 $304$를 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "역추적 최적화"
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
        "최댓값"
      ],
      "method": [
        "귀납적정의",
        "경우분류"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_H22A_06_SEQUENCE_APPLICATION"
  }
];
