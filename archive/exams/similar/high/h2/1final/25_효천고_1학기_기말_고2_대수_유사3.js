window.examTitle = "25_효천고_1학기_기말_고2_대수_유사3";
window.examDisplayTitle = "25_효천고_1학기_기말_고2_대수_유사3";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": 1,
    "displayNo": 1,
    "sourceOrdinal": 1,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "대수-수열",
    "tags": [
      "등차수열",
      "일반항"
    ],
    "content": "등차수열 $\\{a_n\\}$에 대하여 $a_3 + a_7 = 10$, $a_8 - a_5 = 9$일 때, $a_{10}$의 값은?",
    "choices": [
      "$14$",
      "$17$",
      "$20$",
      "$23$",
      "$26$"
    ],
    "answer": "③",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$라 하면\n$$a_8 - a_5 = 3d = 9 \\implies d = 3$$\n또, 등차중항의 성질에 의하여\n$$a_3 + a_7 = 2a_5 = 10 \\implies a_5 = 5$$\n따라서\n$$a_{10} = a_5 + 5d = 5 + 5 \\times 3 = 20$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 항 관계식만으로 해결되는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항과 공차 계산만으로 완결되는 기본 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 항의 합과 차를 이용해 기준항과 공차를 구하는 기초 문항이다.",
    "primaryMethod": "$a_8-a_5=3d$와 $a_3+a_7=2a_5$로 $a_5$와 공차 $d$를 구해 $a_{10}$을 계산한다.",
    "decisiveStep": "$a_5=5$와 $d=3$을 구해 $a_{10}=a_5+5d$에 대입하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "일반항"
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
        "등차중항",
        "일반항"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-115",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_115",
    "standardUnit": "등차수열과 등비수열",
    "standardUnitOrder": 6,
    "subUnit": "수열의 기본"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": 2,
    "displayNo": 2,
    "sourceOrdinal": 2,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "대수-수열",
    "tags": [
      "등비수열",
      "일반항"
    ],
    "content": "첫째항부터 차례로 $2, -6, 18, -54, \\cdots$인 등비수열 $\\{a_n\\}$의 일반항은?",
    "choices": [
      "$a_n = -6n + 8$",
      "$a_n = 2 \\cdot 3^{n-1}$",
      "$a_n = 2 \\cdot (-3)^n$",
      "$a_n = 2 \\cdot (-3)^{n-1}$",
      "$a_n = (-6)^{n-1}$"
    ],
    "answer": "④",
    "solution": "첫째항이 $a_1 = 2$, 공비가 $r = \\dfrac{-6}{2} = -3$인 등비수열이므로 일반항은\n$$a_n = 2 \\cdot (-3)^{n-1}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나열된 수에서 첫째항과 공비를 읽는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 일반항 공식 1회 대입으로 끝나는 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 공비를 갖는 등비수열의 일반항을 구하는 기초 문항이다.",
    "primaryMethod": "나열된 항에서 첫째항 $2$와 공비 $-3$을 읽어 일반항 $a_1 r^{n-1}$을 세운다.",
    "decisiveStep": "공비가 음수인 $-3$임을 파악해 $2 \\cdot (-3)^{n-1}$로 쓰는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "일반항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열"
      ],
      "goal": [
        "복원"
      ],
      "method": [
        "일반항"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-118",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_GEOMETRIC_SEQUENCE_118",
    "standardUnit": "등차수열과 등비수열",
    "standardUnitOrder": 6,
    "subUnit": "수열의 기본"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-07-SEQUENCE_BASIC",
    "category": "대수-수열",
    "tags": [
      "수열의 합",
      "일반항"
    ],
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_n = 2n^2 - 5n + k$이고 $a_1 = 4$일 때, $a_3 + k$의 값은? (단, $k$는 상수이다.)",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$a_1 = S_1$이므로\n$$2(1)^2 - 5(1) + k = 4 \\implies k = 7$$\n따라서 $S_n = 2n^2 - 5n + 7$이고,\n$$a_3 = S_3 - S_2 = (18 - 15 + 7) - (8 - 10 + 7) = 10 - 5 = 5$$\n그러므로 $a_3 + k = 5 + 7 = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합의 식 $S_n$의 미정계수와 특정 항을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_1=S_1$과 $a_3=S_3-S_2$ 계산만으로 완결되는 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$S_n$에서 미정계수 $k$를 역산해 $a_3+k$를 구하는 기초 문항이다.",
    "primaryMethod": "$a_1 = S_1$으로 상수 $k=7$을 구한 뒤 $a_3 = S_3 - S_2$를 계산한다.",
    "decisiveStep": "$k=7$을 구해 $a_3 = S_3 - S_2 = 5$를 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호 Σ",
      "l4": "성질"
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
        "일반항"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-128",
    "problemTypeKey": "PT_H22A_07_DIFFERENCE_SEQUENCE",
    "templateKey": "TPL_H22A_07_DIFFERENCE_SEQUENCE_PARTIAL_SUM",
    "standardUnit": "수열의 합",
    "standardUnitOrder": 7,
    "subUnit": "수열의 기본"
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
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "대수-수열",
    "tags": [
      "등차수열",
      "등차수열의 합"
    ],
    "content": "첫째항이 $4$, 제$m$항이 $44$인 등차수열의 첫째항부터 제$m$항까지의 합이 $384$일 때, 자연수 $m$의 값은?",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "②",
    "solution": "등차수열의 합 공식에 의하여\n$$S_m = \\frac{m(4 + 44)}{2} = 24m = 384$$\n따라서 $m = \\dfrac{384}{24} = 16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 합 공식에서 항수 $m$을 역산하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합 공식 1회 적용만으로 끝나는 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째항, 끝항, 합이 주어졌을 때 항수 $m$을 역산하는 기초 문항이다.",
    "primaryMethod": "등차수열의 합 공식 $\\frac{m(a_1+a_m)}{2}=384$에 값을 대입해 $m$을 구한다.",
    "decisiveStep": "$24m = 384$에서 $m=16$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "합"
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
        "수열의합"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-117",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_117",
    "standardUnit": "등차수열과 등비수열",
    "standardUnitOrder": 6,
    "subUnit": "수열의 기본"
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
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "대수-삼각함수",
    "tags": [
      "삼각형의 넓이",
      "사인법칙"
    ],
    "content": "$\\overline{\\mathrm{AB}} = 6$, $\\overline{\\mathrm{BC}} = 7$, $\\angle \\mathrm{B} = 120^\\circ$인 삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$\\dfrac{11\\sqrt{3}}{2}$",
      "$\\dfrac{13\\sqrt{3}}{2}$",
      "$\\dfrac{15\\sqrt{3}}{2}$",
      "$\\dfrac{21\\sqrt{3}}{2}$",
      "$\\dfrac{23\\sqrt{3}}{2}$"
    ],
    "answer": "④",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이 $S$는\n$$S = \\frac{1}{2} \\times \\overline{\\mathrm{AB}} \\times \\overline{\\mathrm{BC}} \\times \\sin 120^\\circ = \\frac{1}{2} \\times 6 \\times 7 \\times \\frac{\\sqrt{3}}{2} = \\frac{21\\sqrt{3}}{2}$$",
    "questionPlan": {
      "status": "ADD",
      "reason": "삼각형 ABC의 두 변과 둔각 120°가 주어져 도형 시각화가 필요하다.",
      "geometry": {
        "type": "triangle",
        "labels": [
          "A",
          "B",
          "C"
        ],
        "sides": {
          "AB": "6",
          "BC": "7"
        },
        "angles": {
          "B": "120°"
        }
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 $1/2 \\cdot ab \\sin B$의 단순 대입 계산으로 도해가 불필요하다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각을 끼인각으로 갖는 삼각형의 넓이 기초 문항이다.",
    "primaryMethod": "두 변의 길이와 끼인각 $\\angle B = 120^\\circ$를 넓이 공식에 대입한다.",
    "decisiveStep": "$\\sin 120^\\circ = \\frac{\\sqrt{3}}{2}$을 대입해 $\\frac{21\\sqrt{3}}{2}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "두 변과 끼인각"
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
    "rpmPrimaryRecordId": "H2-M1-RPM-113",
    "problemTypeKey": "PT_H22A_05_TRIANGLE_AREA",
    "templateKey": "TPL_H22A_05_TRIANGLE_AREA_113",
    "standardUnit": "사인법칙과 코사인법칙",
    "standardUnitOrder": 5,
    "subUnit": "사인법칙과 코사인법칙 핵심 개념"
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
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_SUM",
    "conceptClusterKey": "H22-A-07-SEQUENCE_SUM",
    "category": "대수-수열",
    "tags": [
      "합의 기호",
      "시그마의 성질"
    ],
    "content": "다음 중 합의 기호 $\\sum$의 성질로 항상 옳은 것은? (단, $c$는 상수이고 $a_k, b_k$는 수열이다.)",
    "choices": [
      "$\\displaystyle\\sum_{k=1}^{n} (2a_k - 3b_k) = 2\\sum_{k=1}^{n} a_k - 3\\sum_{k=1}^{n} b_k$",
      "$\\displaystyle\\sum_{k=1}^{n} a_k b_k = \\left(\\sum_{k=1}^{n} a_k\\right)\\left(\\sum_{k=1}^{n} b_k\\right)$",
      "$\\displaystyle\\sum_{k=1}^{n} c = c$",
      "$\\displaystyle\\sum_{k=1}^{n} \\dfrac{a_k}{b_k} = \\dfrac{\\sum_{k=1}^{n} a_k}{\\sum_{k=1}^{n} b_k}$ (단, $b_k \\ne 0$, $\\sum_{k=1}^{n} b_k \\ne 0$)",
      "$\\displaystyle\\sum_{k=1}^{n} a_k^2 = \\left(\\sum_{k=1}^{n} a_k\\right)^2$"
    ],
    "answer": "①",
    "solution": "합의 기호 $\\sum$는 덧셈, 뺄셈, 실수배에 대하여 선형성이 성립하므로\n$$\\sum_{k=1}^{n} (2a_k - 3b_k) = 2\\sum_{k=1}^{n} a_k - 3\\sum_{k=1}^{n} b_k$$\n는 항상 옳다. 반면 수열의 곱, 나눗셈, 거듭제곱에는 분배되지 않으며 $\\displaystyle\\sum_{k=1}^{n} c = cn$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합의 기호 $\\sum$의 기본 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "선형성 개념 판별만으로 완결되는 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시그마 기호의 선형성과 자주 틀리는 연산 오류를 구별하는 기초 문항이다.",
    "primaryMethod": "합의 기호 $\\sum$가 덧셈·뺄셈·실수배에만 분배됨을 이용해 참인 등식을 찾는다.",
    "decisiveStep": "곱셈·나눗셈·제곱 등 거짓 명제를 소거하고 선형성 공식을 선택하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호 Σ",
      "l4": "성질"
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
        "성질"
      ],
      "method": [
        "시그마"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-124",
    "problemTypeKey": "PT_H22A_07_SIGMA_NOTATION",
    "templateKey": "TPL_H22A_07_SIGMA_NOTATION_124",
    "standardUnit": "수열의 합",
    "standardUnitOrder": 7,
    "subUnit": "수열의 합"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "대수-수열",
    "tags": [
      "등차수열의 합",
      "일반항"
    ],
    "content": "공차가 $-4$인 등차수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_n = pn^2 + 18n$일 때, $a_6$의 값은? (단, $p$는 상수이다.)",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "공차가 $d = -4$인 등차수열의 합은\n$$S_n = \\frac{d}{2}n^2 + \\left(a_1 - \\frac{d}{2}\\right)n = -2n^2 + (a_1 + 2)n$$\n주어진 식 $S_n = pn^2 + 18n$과 비교하면 $p = -2$이고 $a_1 + 2 = 18$에서 $a_1 = 16$이다.\n따라서\n$$a_6 = a_1 + 5d = 16 + 5(-4) = -4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 합 이차식 계수를 비교하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교 후 일반항 대입으로 끝나는 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 공차를 갖는 등차수열의 합 $S_n$의 계수로부터 첫째항을 구하는 문항이다.",
    "primaryMethod": "$S_n = \\frac{d}{2}n^2 + (a_1 - \\frac{d}{2})n$의 계수를 비교해 $a_1$을 구한 뒤 $a_6$을 계산한다.",
    "decisiveStep": "$a_1 + 2 = 18$에서 $a_1 = 16$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "등차수열의 합",
      "l4": "계수 비교"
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
        "계수비교",
        "일반항"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-117",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_117",
    "standardUnit": "등차수열과 등비수열",
    "standardUnitOrder": 6,
    "subUnit": "수열의 기본"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_SUM",
    "conceptClusterKey": "H22-A-07-SEQUENCE_SUM",
    "category": "대수-수열",
    "tags": [
      "시그마",
      "자연수의 거듭제곱의 합"
    ],
    "content": "$\\displaystyle\\sum_{k=5}^{12} k(k - 1)$의 값은?",
    "choices": [
      "$528$",
      "$534$",
      "$540$",
      "$546$",
      "$552$"
    ],
    "answer": "⑤",
    "solution": "주어진 합을 $k=1$부터의 합으로 나타내면\n$$\\begin{aligned} \\sum_{k=5}^{12} (k^2 - k) &= \\sum_{k=1}^{12} (k^2 - k) - \\sum_{k=1}^{4} (k^2 - k) \\\\ &= \\left(\\frac{12 \\cdot 13 \\cdot 25}{6} - \\frac{12 \\cdot 13}{2}\\right) - \\left(\\frac{4 \\cdot 5 \\cdot 9}{6} - \\frac{4 \\cdot 5}{2}\\right) \\\\ &= (650 - 78) - (30 - 10) = 572 - 20 = 552 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 거듭제곱의 합 공식을 적용하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 공식 대입과 뺄셈으로 완결되는 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시작 인덱스가 5인 이차식의 시그마 합을 구하는 문항이다.",
    "primaryMethod": "$\\sum_{k=5}^{12} = \\sum_{k=1}^{12} - \\sum_{k=1}^{4}$로 분리해 거듭제곱 합 공식을 적용한다.",
    "decisiveStep": "$(650 - 78) - (30 - 10) = 552$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "자연수 거듭제곱의 합"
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
        "시그마",
        "거듭제곱합"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-125",
    "problemTypeKey": "PT_H22A_07_SEQUENCE_SUM",
    "templateKey": "TPL_H22A_07_SEQUENCE_SUM_125",
    "standardUnit": "수열의 합",
    "standardUnitOrder": 7,
    "subUnit": "수열의 합"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": 9,
    "displayNo": 9,
    "sourceOrdinal": 9,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "대수-삼각함수",
    "tags": [
      "원주각",
      "삼각함수의 성질"
    ],
    "content": "다음 그림과 같이 지름 $\\overline{\\mathrm{AB}}$의 길이가 $17$인 원 $\\mathrm{O}$ 위의 한 점 $\\mathrm{P}$에 대하여 $\\overline{\\mathrm{AP}} = 15$이다. $\\angle \\mathrm{PAB} = \\theta$라 할 때, $\\cos 2\\theta$의 값은?",
    "choices": [
      "$\\dfrac{153}{289}$",
      "$\\dfrac{161}{289}$",
      "$\\dfrac{169}{289}$",
      "$\\dfrac{177}{289}$",
      "$\\dfrac{185}{289}$"
    ],
    "answer": "②",
    "solution": "선분 $\\mathrm{AB}$가 원 $\\mathrm{O}$의 지름이므로 $\\angle \\mathrm{APB} = 90^\\circ$이다. 직각삼각형 $\\mathrm{APB}$에서\n$$\\cos \\theta = \\frac{\\overline{\\mathrm{AP}}}{\\overline{\\mathrm{AB}}} = \\frac{15}{17}$$\n삼각형 $\\mathrm{OAP}$는 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OP}} = \\dfrac{17}{2}$인 이등변삼각형이므로 $\\angle \\mathrm{POB} = 2\\theta$이다. 따라서 삼각형 $\\mathrm{OAP}$에 코사인법칙을 적용하면\n$$\\cos(\\pi - 2\\theta) = \\frac{\\left(\\frac{17}{2}\\right)^2 + \\left(\\frac{17}{2}\\right)^2 - 15^2}{2 \\cdot \\frac{17}{2} \\cdot \\frac{17}{2}} = \\frac{\\frac{289}{2} - 225}{\\frac{289}{2}} = -\\frac{161}{289}$$\n그러므로 $\\cos 2\\theta = -\\cos(\\pi - 2\\theta) = \\dfrac{161}{289}$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "지름 AB와 원 위의 점 P, 중심 O가 이루는 각 2θ의 기하 구조가 필요하다.",
      "geometry": {
        "type": "circle_inscribed_triangle",
        "diameter": "AB=17",
        "chord": "AP=15",
        "angle": "PAB=theta"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원주각과 중심각 관계로 2θ를 잡으면 코사인법칙 한 번으로 해결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각과 중심각 관계를 이용해 2022 개정 대수 범위 내 코사인법칙으로 $\\cos 2\\theta$를 구하는 문항이다.",
    "primaryMethod": "지름에 대한 원주각이 $90^\\circ$임을 이용해 $\\cos\\theta = \\frac{15}{17}$을 찾고, 중심각 $2\\theta$에 코사인법칙을 적용한다.",
    "decisiveStep": "이등변삼각형 $\\mathrm{OAP}$의 중심각 $\\pi - 2\\theta$에서 코사인법칙으로 $\\cos 2\\theta = \\frac{161}{289}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "원과 삼각형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "지름",
        "길이",
        "각"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "원주각",
        "코사인법칙"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-111",
    "problemTypeKey": "PT_H22A_05_COSINE_LAW",
    "templateKey": "TPL_H22A_05_COSINE_LAW_111",
    "standardUnit": "사인법칙과 코사인법칙",
    "standardUnitOrder": 5,
    "subUnit": "사인법칙과 코사인법칙 핵심 개념"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-08",
    "subUnitKey": "H22-A-08-CORE",
    "conceptClusterKey": "H22-A-08-CORE",
    "category": "대수-수열",
    "tags": [
      "귀납적정의",
      "주기수열"
    ],
    "content": "다음과 같이 정의되는 수열 $\\{a_n\\}$이 있다.\n$$\\begin{cases} a_1 = 2,\\ a_2 = 6,\\ a_3 = 18 \\\\ a_{n-1}a_{n+1} = a_n a_{n+2} \\quad (n = 2, 3, 4, \\cdots) \\end{cases}$$\n이때 $\\displaystyle\\sum_{k=1}^{25} a_k$의 값은?",
    "choices": [
      "$182$",
      "$186$",
      "$190$",
      "$194$",
      "$198$"
    ],
    "answer": "④",
    "solution": "주어진 점화식에서 $a_{n+2} = \\dfrac{a_{n-1}a_{n+1}}{a_n}$이므로 차례로 항을 구하면\n$$a_4 = \\frac{a_1 a_3}{a_2} = \\frac{2 \\times 18}{6} = 6, \\quad a_5 = \\frac{a_2 a_4}{a_3} = \\frac{6 \\times 6}{18} = 2$$\n$$a_6 = \\frac{a_3 a_5}{a_4} = \\frac{18 \\times 2}{6} = 6, \\quad a_7 = \\frac{a_4 a_6}{a_5} = \\frac{6 \\times 6}{2} = 18$$\n따라서 수열 $\\{a_n\\}$은 $2, 6, 18, 6$이 주기 $4$로 반복된다. 한 주기의 합은 $2 + 6 + 18 + 6 = 32$이고, $25 = 4 \\times 6 + 1$이므로\n$$\\sum_{k=1}^{25} a_k = 6 \\times 32 + a_1 = 192 + 2 = 194$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "귀납적 정의의 항 나열로 주기성을 찾는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 4를 파악한 뒤 나눗셈과 합으로 완결되는 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "귀납적으로 정의된 수열의 주기 4를 발견해 25항까지의 합을 구하는 문항이다.",
    "primaryMethod": "점화식에 $n=2, 3, 4, 5$를 대입해 수열이 주기 $4$로 반복됨을 확인한다.",
    "decisiveStep": "한 주기 합 $32$를 $6$번 더하고 첫째항 $2$를 더해 $194$를 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "주기"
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
        "귀납적정의",
        "주기"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-129",
    "problemTypeKey": "PT_H22A_08_RECURSIVE_SEQUENCE",
    "templateKey": "TPL_H22A_08_RECURSIVE_SEQUENCE_BRANCH",
    "standardUnit": "수학적 귀납법",
    "standardUnitOrder": 8,
    "subUnit": "수학적 귀납법 핵심 개념"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "대수-수열",
    "tags": [
      "등비수열",
      "절댓값"
    ],
    "content": "첫째항이 음수인 등비수열 $\\{a_n\\}$에 대하여\n$$a_2 a_6 = 27a_8, \\quad a_1 + |2a_2| + |3a_3| = 0$$\n일 때, $a_2 - a_3$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "등비수열 $\\{a_n\\}$의 공비를 $r$이라 하면 $a_2 a_6 = a_1^2 r^6$, $27a_8 = 27a_1 r^7$이다. $a_1 < 0$이고 $r=0$이면 $a_1 = 0$이 되어 모순이므로 양변을 $a_1 r^6$으로 나누면\n$$a_1 = 27r$$\n$a_1 < 0$이므로 $r < 0$이다. 또한 $a_1 + |2a_2| + |3a_3| = 0$에서 $a_1 < 0$이므로 양변을 $-a_1 (> 0)$으로 나누면\n$$-1 + 2|r| + 3r^2 = 0$$\n$r < 0$이므로 $|r| = -r$을 대입하면 $3r^2 - 2r - 1 = (3r + 1)(r - 1) = 0$에서 $r = -\\dfrac{1}{3}$이다.\n따라서 $a_1 = 27 \\times \\left(-\\dfrac{1}{3}\\right) = -9$이고 $a_2 = 3$, $a_3 = -1$이므로\n$$a_2 - a_3 = 3 - (-1) = 4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 일반항과 절댓값 방정식을 푸는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판별 후 이차방정식 풀이로 완결되는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째항과 공비의 부호 조건을 절댓값 등식에 결합해 푸는 문항이다.",
    "primaryMethod": "$a_2 a_6 = 27a_8$에서 $a_1 = 27r$과 $r < 0$을 도출해 절댓값 식을 $r$에 대한 이차방정식으로 바꾼다.",
    "decisiveStep": "$(3r+1)(r-1)=0$과 $r<0$으로부터 $r = -\\frac{1}{3}$을 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "일반항과 조건"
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
        "일반항",
        "이차방정식"
      ],
      "condition": [
        "부호"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-118",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_GEOMETRIC_SEQUENCE_118",
    "standardUnit": "등차수열과 등비수열",
    "standardUnitOrder": 6,
    "subUnit": "수열의 기본"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "대수-지수와 로그",
    "tags": [
      "상용로그",
      "자릿수"
    ],
    "content": "수열 $\\{a_n\\}$을 $a_n = $ (자연수 $n$을 $n$번 이어 붙여 만든 자연수)라 하자. 예를 들어 $a_2 = 22$, $a_{10} = 10101010101010101010$이다. $\\log a_n$의 정수 부분을 $b_n$이라 할 때, $\\displaystyle\\sum_{n=1}^{12} b_n$의 값은? (단, $\\log$는 상용로그이다.)",
    "choices": [
      "$95$",
      "$97$",
      "$99$",
      "$101$",
      "$103$"
    ],
    "answer": "③",
    "solution": "자연수 $a_n$이 $k$자리 수이면 $\\log a_n$의 정수 부분 $b_n$은 $k - 1$이다.\n$1 \\le n \\le 9$일 때 $n$은 $1$자리 수이므로 $a_n$은 $n$자리 수이고, $b_n = n - 1$이다.\n$10 \\le n \\le 12$일 때 $n$은 $2$자리 수이므로 $a_n$은 $2n$자리 수이고, $b_n = 2n - 1$이다.\n따라서\n$$\\begin{aligned} \\sum_{n=1}^{12} b_n &= \\sum_{n=1}^{9} (n - 1) + (b_{10} + b_{11} + b_{12}) \\\\ &= \\frac{8 \\times 9}{2} + (19 + 21 + 23) = 36 + 63 = 99 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그의 정수 부분과 자릿수 관계를 묻는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "자릿수 분류 후 합 계산만으로 끝나는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그의 정수 부분과 자연수의 자릿수 성질을 수열의 합과 결합한 문항이다.",
    "primaryMethod": "$1 \\le n \\le 9$와 $10 \\le n \\le 12$로 나누어 $a_n$의 자릿수로부터 $b_n$을 구한다.",
    "decisiveStep": "$b_{10}=19, b_{11}=21, b_{12}=23$임을 파악해 총합 $99$를 구하는 단계",
    "rpm": {
      "majorUnit": "지수와 로그",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "정수 부분과 자릿수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열",
        "상용로그"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "자릿수",
        "시그마"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-077",
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_077",
    "standardUnit": "지수와 로그",
    "standardUnitOrder": 1,
    "subUnit": "지수와 로그"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-08",
    "subUnitKey": "H22-A-08-CORE",
    "conceptClusterKey": "H22-A-08-CORE",
    "category": "대수-수열",
    "tags": [
      "수학적 귀납법",
      "부등식의 증명"
    ],
    "content": "다음은 $n \\ge 5$인 모든 자연수 $n$에 대하여 부등식 $2^n > n^2$ ($\\cdots$ ㉠)이 성립함을 수학적 귀납법으로 증명하는 과정이다.\n\n(i) $n =$ ①일 때, (좌변) $= 32 > 25 =$ (우변)이므로 부등식 ㉠이 성립한다.\n(ii) $n = k$ ($k \\ge$ ①)일 때, $2^k > k^2$이 성립한다고 가정하자. 양변에 $2$를 곱하면\n$$2^{k+1} > \\text{②}$$\n그런데 $k \\ge 5$이므로\n$$\\text{②} - (k+1)^2 = \\text{④} = (k - 1)^2 - \\text{③} \\ge 16 - 2 > 0$$\n따라서 $2^{k+1} > (k+1)^2$이므로 $n =$ ⑤일 때도 부등식 ㉠이 성립한다.\n(i), (ii)에 의하여 $n \\ge 5$인 모든 자연수 $n$에 대하여 부등식 ㉠이 성립한다.\n\n다음 중 빈칸과 그 안에 들어갈 식을 짝지은 것 중 옳지 않은 것은?",
    "choices": [
      "(④) $k^2 - 2k + 1$",
      "(①) $5$",
      "(②) $2k^2$",
      "(③) $2$",
      "(⑤) $k + 1$"
    ],
    "answer": "①",
    "solution": "(i) 시작 자연수는 $5$이므로 ①은 $5$이다.\n(ii) $2^k > k^2$의 양변에 $2$를 곱하면 $2^{k+1} > 2k^2$이므로 ②는 $2k^2$이다.\n또,\n$$2k^2 - (k + 1)^2 = k^2 - 2k - 1 = (k - 1)^2 - 2$$\n이므로 ③은 $2$, ④는 $k^2 - 2k - 1$이다. 따라서 상수항의 부호가 다른 $k^2 - 2k + 1$은 옳지 않다. 마지막으로 ⑤는 $k + 1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 귀납법 증명 과정의 빈칸 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 및 완전제곱식 정리만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식의 수학적 귀납법 증명 과정을 빈칸으로 추론하는 문항이다.",
    "primaryMethod": "수학적 귀납법의 단계에 따라 $2k^2 - (k+1)^2 = k^2 - 2k - 1$을 정리해 빈칸을 검증한다.",
    "decisiveStep": "$2k^2 - (k+1)^2 = k^2 - 2k - 1$에서 ④의 부호 오류를 찾아내는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "부등식의 증명"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부등식",
        "수학적귀납법"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "수학적귀납법",
        "완전제곱식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-132",
    "problemTypeKey": "PT_H22A_08_MATHEMATICAL_INDUCTION",
    "templateKey": "TPL_H22A_08_MATHEMATICAL_INDUCTION_132",
    "standardUnit": "수학적 귀납법",
    "standardUnitOrder": 8,
    "subUnit": "수학적 귀납법 핵심 개념"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "대수-삼각함수",
    "tags": [
      "원에 내접하는 사각형",
      "코사인법칙",
      "사인법칙"
    ],
    "content": "원에 내접하는 사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = 3$, $\\overline{\\mathrm{BC}} = 3$, $\\overline{\\mathrm{CD}} = 4$, $\\overline{\\mathrm{DA}} = 5$이다. 이 사각형의 넓이를 $S$, 외접원의 반지름의 길이를 $R$이라 할 때, $S \\cdot R$의 값은?",
    "choices": [
      "$\\dfrac{19\\sqrt{29}}{4}$",
      "$\\dfrac{21\\sqrt{29}}{4}$",
      "$\\dfrac{23\\sqrt{29}}{4}$",
      "$\\dfrac{25\\sqrt{29}}{4}$",
      "$\\dfrac{27\\sqrt{29}}{4}$"
    ],
    "answer": "⑤",
    "solution": "대각선 $\\overline{\\mathrm{AC}}$를 긋고 $\\angle \\mathrm{B} = \\theta$라 하면 원에 내접하므로 $\\angle \\mathrm{D} = 180^\\circ - \\theta$이다. 두 삼각형 $\\mathrm{ABC}$, $\\mathrm{ADC}$에 코사인법칙을 적용하면\n$$\\overline{\\mathrm{AC}}^2 = 3^2 + 3^2 - 2 \\cdot 3 \\cdot 3 \\cos\\theta = 18 - 18\\cos\\theta$$\n$$\\overline{\\mathrm{AC}}^2 = 4^2 + 5^2 - 2 \\cdot 4 \\cdot 5 \\cos(180^\\circ - \\theta) = 41 + 40\\cos\\theta$$\n두 식을 연립하면 $58\\cos\\theta = -23$에서 $\\cos\\theta = -\\dfrac{23}{58}$이다. $\\sin\\theta > 0$이므로\n$$\\sin\\theta = \\sqrt{1 - \\left(-\\frac{23}{58}\\right)^2} = \\frac{\\sqrt{2835}}{58} = \\frac{9\\sqrt{35}}{58}$$\n따라서 사각형의 넓이 $S$와 대각선 $\\overline{\\mathrm{AC}}$는\n$$S = \\left(\\frac{1}{2} \\cdot 3 \\cdot 3 + \\frac{1}{2} \\cdot 4 \\cdot 5\\right)\\sin\\theta = \\frac{29}{2} \\cdot \\frac{9\\sqrt{35}}{58} = \\frac{9\\sqrt{35}}{4}$$\n$$\\overline{\\mathrm{AC}}^2 = 18 - 18\\left(-\\frac{23}{58}\\right) = \\frac{729}{29} \\implies \\overline{\\mathrm{AC}} = \\frac{27}{\\sqrt{29}}$$\n삼각형 $\\mathrm{ABC}$의 외접원이 사각형 $\\mathrm{ABCD}$의 외접원과 같으므로 사인법칙에 의하여\n$$R = \\frac{\\overline{\\mathrm{AC}}}{2\\sin\\theta} = \\frac{\\frac{27}{\\sqrt{29}}}{\\frac{18\\sqrt{35}}{58}} = \\frac{3\\sqrt{29}}{\\sqrt{35}}$$\n그러므로 $S \\cdot R = \\dfrac{9\\sqrt{35}}{4} \\cdot \\dfrac{3\\sqrt{29}}{\\sqrt{35}} = \\dfrac{27\\sqrt{29}}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사각형의 넓이 공식만으로도 계산 가능하나 대각선 보조선을 통한 코사인·사인법칙 결합이 핵심이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대각선 AC를 공통변으로 두는 대수적 연립으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원에 내접하는 사각형의 넓이에서 나아가 외접원 반지름과의 곱을 구하는 발전형 문항이다.",
    "primaryMethod": "대각선 $\\mathrm{AC}$에 대해 코사인법칙을 연립해 $\\cos\\theta$, $S$, $\\overline{\\mathrm{AC}}$를 구하고 사인법칙으로 $R$을 구한다.",
    "decisiveStep": "두 코사인법칙에서 $\\cos\\theta = -\\frac{23}{58}$과 $\\overline{\\mathrm{AC}} = \\frac{27}{\\sqrt{29}}$을 구해 $S \\cdot R$에서 $\\sqrt{35}$가 소거되는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙과 사인법칙",
      "l4": "원에 내접하는 사각형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "사각형",
        "길이"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "코사인법칙",
        "사인법칙",
        "삼각형넓이공식"
      ],
      "condition": [
        "내접"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-111",
    "problemTypeKey": "PT_H22A_05_COSINE_LAW",
    "templateKey": "TPL_H22A_05_COSINE_LAW_111",
    "standardUnit": "사인법칙과 코사인법칙",
    "standardUnitOrder": 5,
    "subUnit": "사인법칙과 코사인법칙 핵심 개념"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_SUM",
    "conceptClusterKey": "H22-A-07-SEQUENCE_SUM",
    "category": "대수-수열",
    "tags": [
      "등차수열",
      "시그마"
    ],
    "content": "공차가 $4$인 등차수열 $\\{a_n\\}$과 자연수 $m$이\n$$\\sum_{k=1}^{m} a_{k+1} = 270, \\quad \\sum_{k=1}^{m} (a_k + 2m) = 396$$\n을 만족시킬 때, $m$의 값은?",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "두 번째 식에서 $\\displaystyle\\sum_{k=1}^{m} 2m = 2m^2$이므로\n$$\\sum_{k=1}^{m} a_k = 396 - 2m^2$$\n첫 번째 식에서 두 번째 식의 합을 빼면\n$$\\sum_{k=1}^{m} (a_{k+1} - a_k) = 270 - (396 - 2m^2) = 2m^2 - 126$$\n등차수열의 공차가 $4$이므로 $a_{k+1} - a_k = 4$이고 좌변은 $4m$이다.\n$$4m = 2m^2 - 126 \\implies m^2 - 2m - 63 = (m - 9)(m + 7) = 0$$\n$m$은 자연수이므로 $m = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 시그마 식의 차로 $m$에 대한 이차방정식을 세우는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상수합 분리 및 이차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 시그마 식의 차가 공차의 합 $4m$임을 이용해 미지수 $m$을 구하는 문항이다.",
    "primaryMethod": "두 합 식의 차 $\\sum_{k=1}^m (a_{k+1}-a_k) = 4m$을 이용해 $m$에 대한 이차방정식을 세운다.",
    "decisiveStep": "$4m = 2m^2 - 126$을 인수분해해 자연수 $m=9$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호 Σ",
      "l4": "등차수열의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열",
        "시그마"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "시그마",
        "이차방정식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-124",
    "problemTypeKey": "PT_H22A_07_SIGMA_NOTATION",
    "templateKey": "TPL_H22A_07_SIGMA_NOTATION_124",
    "standardUnit": "수열의 합",
    "standardUnitOrder": 7,
    "subUnit": "수열의 합"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "대수-수열",
    "tags": [
      "등차수열",
      "등비수열",
      "직선의 기울기"
    ],
    "content": "좌표축 위의 다섯 개의 점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}, \\mathrm{E}$중 $\\mathrm{A},\\mathrm{E}$는 음의 $x$축 위에 있고 $\\mathrm{E}$가 $\\mathrm{A}$보다 왼쪽에 있다. $\\mathrm{C}$는 양의 $x$축, $\\mathrm{B}$는 양의 $y$축, $\\mathrm{D}$는 음의 $y$축 위에 있다. 이 점들에 대하여 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{BC}} \\perp \\overline{\\mathrm{CD}}$, $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{DE}}$가 성립한다. $\\overline{\\mathrm{AO}}$, $4\\overline{\\mathrm{OC}}$, $\\overline{\\mathrm{EA}}$가 이 순서대로 등차수열을 이룰 때, 직선 $\\mathrm{CD}$의 기울기는? (단, $\\mathrm{O}$는 원점이고 $\\overline{\\mathrm{OA}} < \\overline{\\mathrm{OB}}$이다.)",
    "choices": [
      "$\\sqrt{3}$",
      "$\\sqrt{5}$",
      "$\\sqrt{6}$",
      "$\\sqrt{7}$",
      "$2\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "다섯 점의 좌표를 $\\mathrm{A}(-a, 0)$, $\\mathrm{B}(0, b)$, $\\mathrm{C}(c, 0)$, $\\mathrm{D}(0, -d)$, $\\mathrm{E}(-e, 0)$ ($a, b, c, d, e > 0$)이라 하면 수직 조건에 의하여\n$$b^2 = ac, \\quad c^2 = bd, \\quad d^2 = ce$$\n또한 $\\overline{\\mathrm{AO}} = a$, $\\overline{\\mathrm{OC}} = c$, $\\overline{\\mathrm{EA}} = e - a$가 등차수열을 이루므로\n$$2(4c) = a + (e - a) \\implies e = 8c$$\n직선 $\\mathrm{CD}$의 기울기를 $k = \\dfrac{d}{c} > 0$이라 두면 $d = kc$이고, $c^2 = bd$에서 $b = \\dfrac{c}{k}$, $b^2 = ac$에서 $a = \\dfrac{c}{k^2}$이다.\n이를 $d^2 = ce$에 대입하면\n$$(kc)^2 = c(8c) \\implies k^2 = 8$$\n$k > 0$이므로 직선 $\\mathrm{CD}$의 기울기는 $2\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "좌표축 위의 다섯 점 A, B, C, D, E가 연속 수직으로 연결된 기하 배치가 필요하다.",
      "geometry": {
        "type": "coordinate_spiral_segments",
        "points": [
          "A(-a,0)",
          "B(0,b)",
          "C(c,0)",
          "D(0,-d)",
          "E(-e,0)"
        ],
        "perpendiculars": [
          "AB⊥BC",
          "BC⊥CD",
          "CD⊥DE"
        ]
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 설정 후 직각삼각형 비례식 $b^2=ac, c^2=bd, d^2=ce$ 연립으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 선분들의 비례식과 등차수열 조건을 결합해 직선 CD의 기울기를 구하는 발전형 문항이다.",
    "primaryMethod": "수직 조건에서 $b^2=ac, c^2=bd, d^2=ce$를 얻고, 등차중항으로 $e=8c$를 구해 직선 $\\mathrm{CD}$의 기울기 $k=d/c$를 구한다.",
    "decisiveStep": "$d=kc$와 $e=8c$를 $d^2=ce$에 대입해 $k^2=8$을 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차중항과 등비중항",
      "l4": "도형 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "직각",
        "등차수열",
        "좌표"
      ],
      "goal": [
        "기울기"
      ],
      "method": [
        "등차중항",
        "연립방정식"
      ],
      "condition": [
        "직각"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-116",
    "problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_116",
    "standardUnit": "등차수열과 등비수열",
    "standardUnitOrder": 6,
    "subUnit": "수열의 기본"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_SUM",
    "conceptClusterKey": "H22-A-07-SEQUENCE_SUM",
    "category": "대수-수열",
    "tags": [
      "등차수열",
      "부분분수"
    ],
    "content": "공차가 양수인 등차수열 $\\{a_n\\}$에 대하여\n$$a_5 + a_9 = 0, \\quad \\sum_{k=1}^{5} \\frac{1}{a_k a_{k+1}} = \\frac{5}{96}$$\n일 때, $a_{10}$의 값은?",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "①",
    "solution": "등차중항에 의해 $a_5 + a_9 = 2a_7 = 0$이므로 $a_7 = a_1 + 6d = 0$, 즉 $a_1 = -6d$이고 $a_6 = -d$이다.\n부분분수 분해를 적용하면\n$$\\sum_{k=1}^{5} \\frac{1}{a_k a_{k+1}} = \\frac{1}{d}\\left(\\frac{1}{a_1} - \\frac{1}{a_6}\\right) = \\frac{1}{d}\\left(-\\frac{1}{6d} + \\frac{1}{d}\\right) = \\frac{5}{6d^2}$$\n조건에서 $\\dfrac{5}{6d^2} = \\dfrac{5}{96}$이므로 $d^2 = 16$이고, $d > 0$이므로 $d = 4$, $a_1 = -24$이다.\n따라서 $a_{10} = -24 + 9 \\times 4 = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분분수 소거형 수열의 합을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "망원급수 소거와 이차방정식 풀이로 완결되는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차중항으로 기준항이 0임을 파악하고 부분분수 합으로 공차를 구하는 문항이다.",
    "primaryMethod": "$a_7=0$으로 $a_1=-6d$를 얻고 부분분수로 합을 $\\frac{5}{6d^2}$로 정리한다.",
    "decisiveStep": "$\\frac{5}{6d^2} = \\frac{5}{96}$에서 공차 $d=4$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열",
        "시그마"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "부분분수",
        "등차중항"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-126",
    "problemTypeKey": "PT_H22A_07_SEQUENCE_SUM",
    "templateKey": "TPL_H22A_07_SEQUENCE_SUM_126",
    "standardUnit": "수열의 합",
    "standardUnitOrder": 7,
    "subUnit": "수열의 합"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "대수-삼각함수",
    "tags": [
      "사인법칙",
      "코사인법칙",
      "원의 성질"
    ],
    "content": "그림과 같이 반지름의 길이가 $R$인 원 $C$에 내접하는 삼각형 $\\mathrm{ABC}$가 다음 조건을 만족한다. (단, 점 $\\mathrm{E}$는 직선 $\\mathrm{AD}$와 변 $\\mathrm{BC}$의 교점이고, 점 $\\mathrm{D}$는 원 $C$ 위의 점이다.)\n\n(가) $\\angle \\mathrm{DBE} = \\dfrac{\\pi}{6}$\n(나) $\\overline{\\mathrm{BD}} = R = 2$\n(다) $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} = \\overline{\\mathrm{BE}} : \\overline{\\mathrm{CE}}$\n(라) $\\overline{\\mathrm{AB}}^2 + \\overline{\\mathrm{AC}}^2 = \\overline{\\mathrm{AB}} \\cdot \\overline{\\mathrm{AC}} + 12$\n\n삼각형 $\\mathrm{ABC}$의 넓이가 삼각형 $\\mathrm{BDE}$의 넓이의 $4$배가 되도록 하는 모든 $\\overline{\\mathrm{BE}}$의 값들의 곱은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "③",
    "solution": "조건 (다)에 의해 $\\overline{\\mathrm{AE}}$는 $\\angle \\mathrm{A}$의 이등분선이므로 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{CD}} = 2$이다. 반지름 $R = 2$인 원에서 현 $\\overline{\\mathrm{BD}} = 2$의 중심각은 $60^\\circ$이므로 원주각 $\\angle \\mathrm{BAD} = \\angle \\mathrm{CAD} = 30^\\circ$, 즉 $\\angle \\mathrm{BAC} = 60^\\circ$이다.\n조건 (라)와 코사인법칙에서 $\\overline{\\mathrm{BC}}^2 = \\overline{\\mathrm{AB}}^2 + \\overline{\\mathrm{AC}}^2 - \\overline{\\mathrm{AB}} \\cdot \\overline{\\mathrm{AC}} = 12$이므로 $\\overline{\\mathrm{BC}} = 2\\sqrt{3}$이다.\n$\\overline{\\mathrm{AC}} = b$, $\\overline{\\mathrm{AB}} = c$라 하면 $\\triangle \\mathrm{ACE} \\sim \\triangle \\mathrm{BDE}$ (AA 닮음)이고 닮음비는 $b : 2$이므로\n$$\\triangle \\mathrm{BDE} = \\triangle \\mathrm{ACE} \\cdot \\frac{4}{b^2} = \\triangle \\mathrm{ABC} \\cdot \\frac{b}{b+c} \\cdot \\frac{4}{b^2} = \\frac{4}{b(b+c)}\\triangle \\mathrm{ABC}$$\n$\\triangle \\mathrm{ABC} = 4\\triangle \\mathrm{BDE}$에서 $b(b+c) = 16$, 즉 $c = \\dfrac{16 - b^2}{b}$이다. 이를 $b^2 + c^2 - bc = 12$에 대입해 정리하면\n$$3b^4 - 60b^2 + 256 = 0$$\n$t = b^2$이라 하면 두 실근 $t_1, t_2$에 대해 $t_1 + t_2 = 20$, $t_1 t_2 = \\dfrac{256}{3}$ (모두 $0 < t < 16$ 만족)이다.\n구하는 $\\overline{\\mathrm{BE}} = \\dfrac{2\\sqrt{3}\\,c}{b+c} = \\dfrac{2\\sqrt{3}(16 - t)}{16} = \\dfrac{\\sqrt{3}}{8}(16 - t)$이므로 모든 $\\overline{\\mathrm{BE}}$의 곱은\n$$\\frac{3}{64}(16 - t_1)(16 - t_2) = \\frac{3}{64}\\left(256 - 16(t_1 + t_2) + t_1 t_2\\right) = \\frac{3}{64}\\left(256 - 320 + \\frac{256}{3}\\right) = 1$$",
    "questionPlan": {
      "status": "ADD",
      "reason": "원 C에 내접하는 삼각형 ABC와 각의 이등분선 AE, 원 위의 점 D의 연결 구조가 필요하다.",
      "geometry": {
        "type": "circle_inscribed_angle_bisector",
        "radius": "2",
        "chord": "BD=2",
        "angle": "DBE=pi/6"
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "닮음인 두 삼각형 ACE와 BDE의 대응각을 표시해 넓이 비를 설명하는 도해가 유익하다.",
      "geometry": {
        "type": "triangle_similarity_highlight",
        "pair": [
          "ACE",
          "BDE"
        ]
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각·각의 이등분선·닮음·코사인법칙과 이차방정식 근과 계수의 관계를 결합한 고난도 문항이다.",
    "primaryMethod": "내접삼각형의 각 이등분선과 원주각 닮음($\\triangle \\mathrm{ACE} \\sim \\triangle \\mathrm{BDE}$)을 이용해 $b(b+c)=16$을 세운 뒤 근과 계수의 관계로 $\\overline{\\mathrm{BE}}$의 곱을 구한다.",
    "decisiveStep": "$3b^4 - 60b^2 + 256 = 0$에서 $\\overline{\\mathrm{BE}} = \\frac{\\sqrt{3}}{8}(16 - b^2)$으로 치환해 근과 계수의 관계를 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙과 원의 닮음",
      "l4": "근과 계수의 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "삼각형",
        "각",
        "비율"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "코사인법칙",
        "닮음",
        "근과계수의관계"
      ],
      "condition": [
        "내접"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-111",
    "problemTypeKey": "PT_H22A_05_COSINE_LAW",
    "templateKey": "TPL_H22A_05_COSINE_LAW_111",
    "standardUnit": "사인법칙과 코사인법칙",
    "standardUnitOrder": 5,
    "subUnit": "사인법칙과 코사인법칙 핵심 개념"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-08",
    "subUnitKey": "H22-A-08-CORE",
    "conceptClusterKey": "H22-A-08-CORE",
    "category": "대수-수열",
    "tags": [
      "귀납적정의",
      "역추적"
    ],
    "content": "수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여 다음 조건을 만족시킬 때, $a_2$의 값은?\n\n(가) $1 < a_1 < 2$\n(나) $a_{2n} = a_3 \\cdot a_n + 2$\n(다) $a_{2n+1} = a_3 \\cdot a_n - 2$\n(라) $a_{12} - a_{15} = 16$",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "조건 (나)에서 $a_6 = a_3^2 + 2$이므로 $a_{12} = a_3 a_6 + 2 = a_3^3 + 2a_3 + 2$이다.\n조건 (다)에서 $a_7 = a_3^2 - 2$이므로 $a_{15} = a_3 a_7 - 2 = a_3^3 - 2a_3 - 2$이다.\n조건 (라)에 대입하면\n$$a_{12} - a_{15} = (a_3^3 + 2a_3 + 2) - (a_3^3 - 2a_3 - 2) = 4a_3 + 4 = 16 \\implies a_3 = 3$$\n조건 (다)에 $n=1$을 대입하면 $a_3 = a_3 a_1 - 2$에서 $3 = 3a_1 - 2$, 즉 $a_1 = \\dfrac{5}{3}$ (조건 (가) 만족).\n따라서 조건 (나)에 $n=1$을 대입하면\n$$a_2 = a_3 a_1 + 2 = 3 \\times \\frac{5}{3} + 2 = 7$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "짝수·홀수 항 점화식을 연쇄 전개해 $a_3$을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 대입과 역추적만으로 완결되는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수·홀수 항의 점화식을 연쇄 대입해 $a_3$을 먼저 찾고 역추적하는 문항이다.",
    "primaryMethod": "$a_{12}$와 $a_{15}$를 $a_3$에 대한 다항식으로 표현해 $a_3=3$을 구한 뒤 $a_1, a_2$를 역추적한다.",
    "decisiveStep": "$a_{12} - a_{15} = 4a_3 + 4 = 16$에서 $a_3 = 3$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "짝수·홀수 항 점화식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "귀납적정의",
        "부등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "귀납적정의",
        "대입"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-129",
    "problemTypeKey": "PT_H22A_08_RECURSIVE_SEQUENCE",
    "templateKey": "TPL_H22A_08_RECURSIVE_SEQUENCE_BRANCH",
    "standardUnit": "수학적 귀납법",
    "standardUnitOrder": 8,
    "subUnit": "수학적 귀납법 핵심 개념"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "대수-수열",
    "tags": [
      "등비수열의 합",
      "일반항"
    ],
    "content": "첫째항부터 제$2$항까지의 합이 $8$, 첫째항부터 제$4$항까지의 합이 $80$인 등비수열 $\\{a_n\\}$의 일반항 $a_n$과 제$5$항 $a_5$의 값을 구하는 과정을 서술하시오. (단, 공비는 자연수이다.)",
    "choices": [],
    "answer": "$a_n = 2 \\cdot 3^{n-1}$, $a_5 = 162$",
    "solution": "등비수열 $\\{a_n\\}$의 첫째항을 $a$, 공비를 $r$이라 하자. $r = 1$이면 $S_4 = 2S_2 = 16 \\ne 80$이므로 $r \\ne 1$이다.\n$$S_2 = \\frac{a(r^2 - 1)}{r - 1} = a(r + 1) = 8 \\quad \\cdots \\text{㉠}$$\n$$S_4 = \\frac{a(r^4 - 1)}{r - 1} = \\frac{a(r^2 - 1)(r^2 + 1)}{r - 1} = S_2(r^2 + 1) = 80$$\n따라서 $8(r^2 + 1) = 80$에서 $r^2 = 9$이고, 공비 $r$이 자연수이므로 $r = 3$이다.\n이를 ㉠에 대입하면 $a(3 + 1) = 8 \\implies a = 2$이다.\n그러므로 일반항은 $a_n = 2 \\cdot 3^{n-1}$이고, $a_5 = 2 \\cdot 3^4 = 162$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 부분합 조건 $S_2, S_4$를 연립하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합 공식 인수분해와 대입만으로 완결되는 서술형 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등비수열의 $S_2, S_4$ 비율 관계로 공비와 일반항을 구하는 서술형 문항이다.",
    "primaryMethod": "$S_4 = S_2(r^2 + 1)$ 관계를 이용해 공비 $r=3$을 먼저 구하고 첫째항 $a=2$를 찾는다.",
    "decisiveStep": "$8(r^2 + 1) = 80$에서 자연수 공비 $r = 3$을 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "합"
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
        "일반항",
        "값"
      ],
      "method": [
        "수열의합",
        "인수분해"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-120",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_GEOMETRIC_SEQUENCE_120",
    "standardUnit": "등차수열과 등비수열",
    "standardUnitOrder": 6,
    "subUnit": "수열의 기본"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": 21,
    "displayNo": 21,
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "대수-삼각함수",
    "tags": [
      "사인법칙",
      "코사인법칙",
      "외접원"
    ],
    "content": "그림과 같이 삼각형 $\\mathrm{ABC}$가 다음 조건을 만족한다.\n\n(가) 변 $\\overline{\\mathrm{BC}}$ 위에 두 점 $\\mathrm{P}, \\mathrm{Q}$를 잡아 $\\overline{\\mathrm{BP}} : \\overline{\\mathrm{PQ}} : \\overline{\\mathrm{QC}} = 2 : 1 : 3$이 되도록 한다.\n(나) $\\sin(\\angle \\mathrm{QAP}) : \\sin(\\angle \\mathrm{APQ}) = 1 : \\sqrt{10}$\n(다) $\\overline{\\mathrm{AB}} = 5$, $\\overline{\\mathrm{AQ}} = \\sqrt{10}$\n\n삼각형 $\\mathrm{ABC}$의 외접원의 반지름의 길이를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{5\\sqrt{13}}{6}$",
    "solution": "조건 (나)와 (다)에 의해 $\\triangle \\mathrm{APQ}$에서 사인법칙을 적용하면\n$$\\frac{\\overline{\\mathrm{PQ}}}{\\sin(\\angle \\mathrm{QAP})} = \\frac{\\overline{\\mathrm{AQ}}}{\\sin(\\angle \\mathrm{APQ})} \\implies \\overline{\\mathrm{PQ}} = \\sqrt{10} \\times \\frac{1}{\\sqrt{10}} = 1$$\n조건 (가)에 의해 $\\overline{\\mathrm{BP}} = 2$, $\\overline{\\mathrm{PQ}} = 1$, $\\overline{\\mathrm{QC}} = 3$이므로 $\\overline{\\mathrm{BQ}} = 3$, $\\overline{\\mathrm{BC}} = 6$이다.\n$\\triangle \\mathrm{ABQ}$에서 코사인법칙을 적용하면\n$$\\cos \\mathrm{B} = \\frac{5^2 + 3^2 - (\\sqrt{10})^2}{2 \\cdot 5 \\cdot 3} = \\frac{24}{30} = \\frac{4}{5}$$\n$\\sin \\mathrm{B} > 0$이므로 $\\sin \\mathrm{B} = \\sqrt{1 - \\left(\\dfrac{4}{5}\\right)^2} = \\dfrac{3}{5}$이다.\n$\\triangle \\mathrm{ABC}$에서 코사인법칙을 적용하면\n$$\\overline{\\mathrm{AC}}^2 = 5^2 + 6^2 - 2 \\cdot 5 \\cdot 6 \\cdot \\frac{4}{5} = 61 - 48 = 13 \\implies \\overline{\\mathrm{AC}} = \\sqrt{13}$$\n따라서 $\\triangle \\mathrm{ABC}$의 외접원의 반지름을 $R$이라 하면 사인법칙에 의하여\n$$R = \\frac{\\overline{\\mathrm{AC}}}{2\\sin \\mathrm{B}} = \\frac{\\sqrt{13}}{2 \\cdot \\frac{3}{5}} = \\frac{5\\sqrt{13}}{6}$$",
    "questionPlan": {
      "status": "ADD",
      "reason": "삼각형 ABC의 변 BC 위 내분점 P, Q의 위치와 각 QAP, APQ 관계가 시각적으로 필요하다.",
      "geometry": {
        "type": "triangle_cevians",
        "vertices": [
          "A",
          "B",
          "C"
        ],
        "points_on_BC": [
          "P",
          "Q"
        ],
        "ratio": "2:1:3"
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "△APQ, △ABQ, △ABC 단계별 법칙 적용을 구분하는 보조 도해가 풀이에 유익하다.",
      "geometry": {
        "type": "triangle_step_highlight",
        "subtriangles": [
          "APQ",
          "ABQ",
          "ABC"
        ]
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 내부 내분점에서의 사인법칙과 코사인법칙을 연쇄 적용하는 서술형 문항이다.",
    "primaryMethod": "$\\triangle \\mathrm{APQ}$의 사인법칙으로 $\\overline{\\mathrm{PQ}}=1$을 구한 뒤 $\\triangle \\mathrm{ABQ}$와 $\\triangle \\mathrm{ABC}$에 코사인법칙과 사인법칙을 순차 적용한다.",
    "decisiveStep": "$\\cos \\mathrm{B} = \\frac{4}{5}$로부터 $\\overline{\\mathrm{AC}} = \\sqrt{13}$과 $R = \\frac{5\\sqrt{13}}{6}$을 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "외접원의 반지름"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "비율",
        "길이",
        "각"
      ],
      "goal": [
        "반지름"
      ],
      "method": [
        "사인법칙",
        "코사인법칙"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-109",
    "problemTypeKey": "PT_H22A_05_SINE_LAW",
    "templateKey": "TPL_H22A_05_SINE_LAW_109",
    "standardUnit": "사인법칙과 코사인법칙",
    "standardUnitOrder": 5,
    "subUnit": "사인법칙과 코사인법칙 핵심 개념"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "대수-수열",
    "tags": [
      "등차수열",
      "등비수열",
      "부등식"
    ],
    "content": "세 수 $\\dfrac{a}{b}$, $ab$, $9b$는 적당히 배열하면 등차수열이 되고, 또한 적당히 배열하면 등비수열이 된다. 다음 조건을 만족할 때 상수 $a, b$의 값을 구하는 과정을 서술하시오.\n\n(가) $a < 0 < b < 1$\n(나) 등차수열, 등비수열이 되는 세 수의 배열 순서를 각각 명시한 뒤 풀이하시오.",
    "choices": [],
    "answer": "$a = -\\dfrac{9}{2},\\ b = \\dfrac{1}{2}$",
    "solution": "조건 (가)에서 $a < 0 < b < 1$이므로 $\\dfrac{1}{b} > 1$이고, 따라서\n$$\\frac{a}{b} < a < ab < 0 < 9b$$\n(1) 등차수열의 배열: 세 수가 등차수열을 이루려면 대소 순서인 $\\dfrac{a}{b},\\ ab,\\ 9b$ (또는 역순)로 배열되어야 하므로 등차중항에 의해\n$$2ab = \\frac{a}{b} + 9b \\quad \\cdots \\text{㉠}$$\n(2) 등비수열의 배열: 음수 $2$개와 양수 $1$개가 등비수열을 이루려면 공비가 음수여야 하므로 유일한 양수 $9b$가 가운데에 위치하는 $\\dfrac{a}{b},\\ 9b,\\ ab$ (또는 역순)로 배열되어야 한다. 등비중항에 의해\n$$(9b)^2 = \\frac{a}{b} \\cdot ab = a^2$$\n$a < 0 < b$이므로 $a = -9b$이다. 이를 ㉠에 대입하면\n$$2(-9b)b = \\frac{-9b}{b} + 9b \\implies 2b^2 + b - 1 = (2b - 1)(b + 1) = 0$$\n$0 < b < 1$이므로 $b = \\dfrac{1}{2}$이고, $a = -9 \\cdot \\dfrac{1}{2} = -\\dfrac{9}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부호와 대소 관계로 수열 배열을 판별하는 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 대소 판별과 중항 연립만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호와 크기 범위로부터 세 수의 등차·등비 배열 순서를 추론하는 서술형 문항이다.",
    "primaryMethod": "대소 관계 $\\frac{a}{b} < ab < 0 < 9b$와 부호 교대 조건으로 등차·등비 배열을 유일하게 확정한다.",
    "decisiveStep": "부호 조건으로 등비중항이 $9b$임을 확정해 $a=-9b$를 도출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차중항과 등비중항",
      "l4": "배열 순서 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부등식",
        "등차수열",
        "등비수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등차중항",
        "등비중항",
        "대소비교"
      ],
      "condition": [
        "부호"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-119",
    "problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE",
    "templateKey": "TPL_H22A_06_GEOMETRIC_SEQUENCE_119",
    "standardUnit": "등차수열과 등비수열",
    "standardUnitOrder": 6,
    "subUnit": "수열의 기본"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "대수-삼각함수",
    "tags": [
      "코사인법칙",
      "원의 성질",
      "삼각함수의 성질"
    ],
    "content": "두 점 $\\mathrm{O}_1, \\mathrm{O}_2$를 각각 중심으로 하고 반지름의 길이가 $\\overline{\\mathrm{O}_1\\mathrm{O}_2}$인 두 원 $C_1, C_2$가 있다. 원 $C_1$ 위의 서로 다른 세 점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}$와 원 $C_2$ 위의 점 $\\mathrm{D}$가 주어져 있고, 세 점 $\\mathrm{A}, \\mathrm{O}_1, \\mathrm{O}_2$와 세 점 $\\mathrm{C}, \\mathrm{O}_2, \\mathrm{D}$가 각각 한 직선 위에 있다. 점 $\\mathrm{O}_2$는 선분 $\\mathrm{CD}$의 내부에 있다.\n$\\angle \\mathrm{BO}_1\\mathrm{A} = \\theta_1$, $\\angle \\mathrm{O}_2\\mathrm{O}_1\\mathrm{C} = \\theta_2$, $\\angle \\mathrm{O}_1\\mathrm{O}_2\\mathrm{D} = \\theta_3$이라 할 때 $\\theta_3 = \\theta_1 + \\theta_2$를 만족한다. $\\overline{\\mathrm{AB}} = 2\\sqrt{3}$, $\\overline{\\mathrm{O}_1\\mathrm{D}} = 6$일 때, $\\overline{\\mathrm{CO}_2} \\times \\overline{\\mathrm{O}_2\\mathrm{D}}$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "두 원 $C_1, C_2$의 공통 반지름을 $R = \\overline{\\mathrm{O}_1\\mathrm{O}_2}$라 하자. 세 점 $\\mathrm{C}, \\mathrm{O}_2, \\mathrm{D}$가 한 직선 위에 있고 $\\triangle \\mathrm{O}_1\\mathrm{O}_2\\mathrm{C}$는 $\\overline{\\mathrm{O}_1\\mathrm{C}} = \\overline{\\mathrm{O}_1\\mathrm{O}_2} = R$인 이등변삼각형이므로\n$$\\angle \\mathrm{O}_1\\mathrm{O}_2\\mathrm{C} = 90^\\circ - \\frac{\\theta_2}{2}, \\quad \\theta_3 = 180^\\circ - \\left(90^\\circ - \\frac{\\theta_2}{2}\\right) = 90^\\circ + \\frac{\\theta_2}{2}$$\n조건 $\\theta_3 = \\theta_1 + \\theta_2$와 연립하면 $\\theta_1 + \\dfrac{\\theta_2}{2} = 90^\\circ$이고 $\\theta_3 = 180^\\circ - \\theta_1$이다.\n$\\triangle \\mathrm{O}_1\\mathrm{O}_2\\mathrm{C}$에서 $\\overline{\\mathrm{CO}_2} = 2R\\sin\\dfrac{\\theta_2}{2} = 2R\\cos\\theta_1$이고 $\\overline{\\mathrm{O}_2\\mathrm{D}} = R$이므로\n$$\\overline{\\mathrm{CO}_2} \\times \\overline{\\mathrm{O}_2\\mathrm{D}} = 2R^2\\cos\\theta_1 \\quad \\cdots \\text{㉠}$$\n한편 $\\triangle \\mathrm{O}_1\\mathrm{AB}$와 $\\triangle \\mathrm{O}_1\\mathrm{O}_2\\mathrm{D}$에 코사인법칙을 각각 적용하면\n$$(2\\sqrt{3})^2 = 12 = 2R^2(1 - \\cos\\theta_1) \\quad \\cdots \\text{㉡}$$\n$$6^2 = 36 = 2R^2(1 - \\cos\\theta_3) = 2R^2(1 + \\cos\\theta_1) \\quad \\cdots \\text{㉢}$$\n㉢에서 ㉡을 빼면 $4R^2\\cos\\theta_1 = 24$이므로 $2R^2\\cos\\theta_1 = 12$이다.\n따라서 ㉠에 의해 구하는 값은 $12$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "반지름이 같은 두 원 C1, C2의 교차 구조와 일직선상의 점 A-O1-O2, C-O2-D 배치가 필수적이다.",
      "geometry": {
        "type": "two_equal_circles",
        "centers": [
          "O1",
          "O2"
        ],
        "angles": [
          "theta1",
          "theta2",
          "theta3"
        ]
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "이등변삼각형 O1O2C의 외각 θ3와 코사인법칙 삼각형 O1AB, O1O2D를 구분 표시하는 도해가 유익하다.",
      "geometry": {
        "type": "two_circles_angle_chase",
        "triangles": [
          "O1O2C",
          "O1AB",
          "O1O2D"
        ]
      }
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 대칭과 각 추적, 코사인법칙 연립을 결합한 고난도 서술형 문항이다.",
    "primaryMethod": "이등변삼각형 $\\triangle \\mathrm{O}_1\\mathrm{O}_2\\mathrm{C}$의 외각 관계로 $\\theta_3 = 180^\\circ - \\theta_1$을 도출하고 두 코사인법칙의 차를 이용한다.",
    "decisiveStep": "두 식 $12 = 2R^2(1-\\cos\\theta_1)$과 $36 = 2R^2(1+\\cos\\theta_1)$의 차에서 $2R^2\\cos\\theta_1 = 12$를 바로 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "두 원과 각 추적"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "반지름",
        "각",
        "길이"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "코사인법칙",
        "이등변삼각형"
      ],
      "condition": [
        "일직선"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-111",
    "problemTypeKey": "PT_H22A_05_COSINE_LAW",
    "templateKey": "TPL_H22A_05_COSINE_LAW_111",
    "standardUnit": "사인법칙과 코사인법칙",
    "standardUnitOrder": 5,
    "subUnit": "사인법칙과 코사인법칙 핵심 개념"
  }
];
