window.examTitle = "24_강남여고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "24_강남여고_1학기_기말_고2_수학I_유사3";
window.examMeta = {
  "stem": "24_강남여고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/24_강남여고_1학기_기말_고2_수학I.js",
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
      "일반항"
    ],
    "content": "수열 $\\{a_n\\}$의 일반항이 $a_n = 3n - 5$이고 $a_k = 22$일 때, 자연수 $k$의 값은?",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "일반항 $a_n = 3n - 5$에 $n = k$를 대입하면\n$$3k - 5 = 22 \\implies 3k = 27 \\implies k = 9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차식 일반항에 대한 단순 대입 방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차방정식 1회 풀이로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반항 식이 주어졌을 때 특정 항의 번호를 역산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "일반항 $a_n = 3n-5$에 $n=k$를 대입해 일차방정식 $3k-5=22$를 푼다.",
    "decisiveStep": "$3k = 27$에서 $k=9$를 구하는 단계",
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
        "수열",
        "일반항",
        "등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "대입"
      ],
      "condition": [
        "자연수"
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
      "선형성"
    ],
    "content": "두 수열 $\\{a_n\\}, \\{b_n\\}$에 대하여\n$$\\sum_{k=1}^{10} (a_k + b_k) = 18, \\quad \\sum_{k=1}^{10} (a_k - b_k) = 4$$\n일 때, $\\displaystyle\\sum_{k=1}^{10} (2a_k + 3b_k)$의 값은?",
    "choices": [
      "$39$",
      "$41$",
      "$43$",
      "$45$",
      "$47$"
    ],
    "answer": "③",
    "solution": "$A = \\displaystyle\\sum_{k=1}^{10} a_k$, $B = \\displaystyle\\sum_{k=1}^{10} b_k$라 하면\n$$A + B = 18, \\quad A - B = 4$$\n두 식을 연립하면 $A = 11$, $B = 7$이다. 따라서\n$$\\sum_{k=1}^{10} (2a_k + 3b_k) = 2A + 3B = 2(11) + 3(7) = 43$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 선형성을 이용한 연립일차방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 합의 연립과 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 차의 시그마 값으로부터 선형결합의 값을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "시그마의 선형성으로 두 합을 연립해 $\\sum a_k = 11$, $\\sum b_k = 7$을 구한다.",
    "decisiveStep": "$2(11) + 3(7) = 43$을 계산하는 단계",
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
        "시그마",
        "연립방정식"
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
      "일반항"
    ],
    "content": "첫째항이 $-5$인 등차수열 $\\{a_n\\}$에 대하여 $a_{11} - a_6 = 20$일 때, $a_7$의 값은?",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "③",
    "solution": "공차를 $d$라 하면 $a_{11} - a_6 = 5d = 20$이므로 $d = 4$이다. 따라서\n$$a_7 = a_1 + 6d = -5 + 6 \\times 4 = 19$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 두 항의 차로 공차를 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공차 계산 후 일반항 대입으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 첫째항과 두 항의 차가 주어진 등차수열의 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$a_{11} - a_6 = 5d$로 공차 $d=4$를 구해 $a_7 = a_1 + 6d$를 계산한다.",
    "decisiveStep": "$5d = 20$에서 $d=4$를 구하는 단계",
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
    "content": "$\\displaystyle\\sum_{k=1}^{n} (2k + 1) = 120$을 만족시키는 자연수 $n$의 값은?",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "①",
    "solution": "좌변을 시그마 공식으로 정리하면\n$$\\sum_{k=1}^{n} (2k + 1) = 2 \\cdot \\frac{n(n+1)}{2} + n = n^2 + 2n$$\n$n^2 + 2n = 120$에서 $(n + 12)(n - 10) = 0$이고 $n$은 자연수이므로 $n = 10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 합 공식과 이차방정식으로 항수를 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 전개 후 인수분해로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합이 주어졌을 때 시그마 공식으로 상한 $n$을 역산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "시그마 합을 $n^2 + 2n$으로 정리해 이차방정식 $n^2 + 2n = 120$을 푼다.",
    "decisiveStep": "$(n+12)(n-10)=0$에서 자연수 $n=10$을 선택하는 단계",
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
        "시그마",
        "등식"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "삼각형의 넓이",
      "둔각삼각형"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}} = 10$, $\\overline{\\mathrm{BC}} = 6$, $\\angle \\mathrm{B} = 150^\\circ$인 삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "②",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이 $S$는\n$$S = \\frac{1}{2} \\times 10 \\times 6 \\times \\sin 150^\\circ = 30 \\times \\frac{1}{2} = 15$$",
    "questionPlan": {
      "status": "ADD",
      "reason": "둔각 150°와 두 변의 길이가 표시된 삼각형 ABC 도형이 필요하다.",
      "geometry": {
        "type": "triangle",
        "labels": [
          "A",
          "B",
          "C"
        ],
        "sides": {
          "AB": "10",
          "BC": "6"
        },
        "angles": {
          "B": "150°"
        }
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 공식 1회 적용만으로 끝나는 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각이 끼인각인 삼각형의 넓이를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "두 변과 둔각 끼인각 $150^\\circ$를 삼각형 넓이 공식에 대입한다.",
    "decisiveStep": "$\\sin 150^\\circ = \\frac{1}{2}$을 대입해 $15$를 구하는 단계",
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
      "사인법칙",
      "외접원"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 6\\sqrt{3}$, $\\angle \\mathrm{A} = \\dfrac{\\pi}{3}$일 때, 삼각형 $\\mathrm{ABC}$의 외접원의 넓이는?",
    "choices": [
      "$24\\pi$",
      "$30\\pi$",
      "$36\\pi$",
      "$42\\pi$",
      "$48\\pi$"
    ],
    "answer": "③",
    "solution": "사인법칙에 의하여 외접원의 반지름을 $R$이라 하면\n$$2R = \\frac{\\overline{\\mathrm{BC}}}{\\sin A} = \\frac{6\\sqrt{3}}{\\sin\\frac{\\pi}{3}} = \\frac{6\\sqrt{3}}{\\frac{\\sqrt{3}}{2}} = 12$$\n따라서 $R = 6$이므로 외접원의 넓이는 $\\pi R^2 = 36\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대변과 대각이 주어져 사인법칙 1회 적용으로 해결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 계산과 원의 넓이 공식 적용으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인법칙으로 외접원의 반지름을 구해 넓이로 연결하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "사인법칙 $\\frac{a}{\\sin A} = 2R$로 외접원의 반지름 $R=6$을 구한다.",
    "decisiveStep": "$R = 6$으로부터 외접원의 넓이 $36\\pi$를 구하는 단계",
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
        "넓이"
      ],
      "method": [
        "사인법칙"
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
    "points": 3.8,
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
      "코사인법칙",
      "이차방정식"
    ],
    "content": "그림과 같이 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 5$, $\\overline{\\mathrm{BC}} = 7$, $\\angle \\mathrm{A} = 60^\\circ$일 때, 선분 $\\mathrm{AC}$의 길이는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{AC}} = x$ ($x > 0$)라 두고 코사인법칙을 적용하면\n$$7^2 = x^2 + 5^2 - 2 \\cdot x \\cdot 5 \\cos 60^\\circ \\implies 49 = x^2 + 25 - 5x$$\n$$x^2 - 5x - 24 = (x - 8)(x + 3) = 0$$\n$x > 0$이므로 $\\overline{\\mathrm{AC}} = 8$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "변 AB, BC와 각 A가 주어진 삼각형 ABC의 배치를 시각화할 필요가 있다.",
      "geometry": {
        "type": "triangle",
        "labels": [
          "A",
          "B",
          "C"
        ],
        "sides": {
          "AB": "5",
          "BC": "7"
        },
        "angles": {
          "A": "60°"
        }
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙 이차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인법칙으로 미지의 변을 구하는 이차방정식 문항이다.",
    "level": "중하",
    "primaryMethod": "$\\overline{\\mathrm{AC}}=x$로 두고 코사인법칙을 적용해 이차방정식을 푼다.",
    "decisiveStep": "$(x-8)(x+3)=0$에서 양수 해 $x=8$을 구하는 단계",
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
        "코사인법칙",
        "이차방정식"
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
    "points": 3.8,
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
      "등비중항"
    ],
    "content": "공비가 양수인 등비수열 $\\{a_n\\}$의 제$3$항이 $12$, 제$7$항이 $\\dfrac{3}{4}$일 때, $a_5$의 값은?",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "공비를 $r$ ($r > 0$)라 하면 $a_3 = 12 > 0$이므로 모든 항이 양수이다. 등비중항의 성질에 의하여\n$$a_5^2 = a_3 a_7 = 12 \\times \\frac{3}{4} = 9$$\n$a_5 > 0$이므로 $a_5 = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항 또는 공비 거듭제곱으로 해결되는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항 제곱근 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공비가 양수인 등비수열의 두 항으로부터 등비중항을 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "등비중항 $a_5^2 = a_3 a_7$과 $a_5 > 0$ 조건을 이용해 $a_5$를 구한다.",
    "decisiveStep": "$a_5^2 = 9$에서 양수 조건으로 $a_5 = 3$을 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비중항"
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
        "등비중항"
      ],
      "condition": [
        "양수"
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
    "points": 3.8,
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
    "content": "삼각형 $\\mathrm{ABC}$에서 $b = 10\\sin B$이고 $\\angle \\mathrm{C} = \\dfrac{\\pi}{4}$일 때, 선분 $\\mathrm{AB}$의 길이는?",
    "choices": [
      "$0\\sqrt{2}$",
      "$1\\sqrt{2}$",
      "$2\\sqrt{2}$",
      "$3\\sqrt{2}$",
      "$5\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "사인법칙에 의하여 외접원의 반지름을 $R$이라 하면\n$$2R = \\frac{b}{\\sin B} = 10$$\n따라서 $\\overline{\\mathrm{AB}} = c = 2R\\sin C = 10\\sin\\dfrac{\\pi}{4} = 10 \\times \\dfrac{\\sqrt{2}}{2} = 5\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 관계식 $b=2R\\sin B$와 $c=2R\\sin C$를 연결하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙 2회 적용으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인법칙으로 $2R$을 먼저 읽고 다른 변의 길이를 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "$\\frac{b}{\\sin B} = 2R = 10$을 구한 뒤 $c = 2R\\sin C$에 대입한다.",
    "decisiveStep": "$2R = 10$과 $\\sin\\frac{\\pi}{4}$를 곱해 $5\\sqrt{2}$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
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
        "등식",
        "각"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
    "points": 3.8,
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
      "이차방정식"
    ],
    "content": "제$4$항이 $11$이고 제$10$항이 $-13$인 등차수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합이 $-75$일 때, 자연수 $n$의 값은?",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "②",
    "solution": "공차를 $d$라 하면 $a_{10} - a_4 = 6d = -13 - 11 = -24$이므로 $d = -4$이다.\n$a_4 = a_1 + 3(-4) = 11$에서 $a_1 = 23$이므로 첫째항부터 제$n$항까지의 합은\n$$S_n = \\frac{n\\{46 - 4(n - 1)\\}}{2} = n(25 - 2n) = -75$$\n$$2n^2 - 25n - 75 = (2n + 5)(n - 15) = 0$$\n$n$은 자연수이므로 $n = 15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 항으로부터 공차와 첫째항을 구해 등차수열 합 방정식을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 공차를 갖는 등차수열의 합이 음수가 되는 항수를 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "공차 $d=-4$와 $a_1=23$을 구해 $S_n = -75$에 대한 이차방정식을 푼다.",
    "decisiveStep": "$(2n+5)(n-15)=0$에서 자연수 해 $n=15$을 구하는 단계",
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
        "등차수열",
        "수열의합"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "수열의합",
        "이차방정식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 3.8,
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
      "등비수열의 합",
      "공비"
    ],
    "content": "등비수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $\\dfrac{S_8}{S_4} = 17$일 때, $\\dfrac{a_7}{a_3}$의 값은?",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "②",
    "solution": "등비수열의 공비를 $r$이라 하자. $r = 1$이면 $S_8 = 8a_1$, $S_4 = 4a_1$이므로 $\\dfrac{S_8}{S_4} = 2 \\ne 17$이 되어 모순이다. 따라서 $r \\ne 1$이고\n$$\\frac{S_8}{S_4} = \\frac{a_1(r^8 - 1)/(r - 1)}{a_1(r^4 - 1)/(r - 1)} = r^4 + 1 = 17 \\implies r^4 = 16$$\n그러므로 $\\dfrac{a_7}{a_3} = r^4 = 16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 부분합 비율 식을 인수분해하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$r=1$ 배제 후 $r^4+1=17$ 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분합의 비 $S_8/S_4$로부터 공비의 거듭제곱 $r^4$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$r \\ne 1$을 확인한 뒤 $\\frac{S_8}{S_4} = r^4 + 1$임을 이용해 $r^4$을 구한다.",
    "decisiveStep": "$r^4 + 1 = 17$에서 $\\frac{a_7}{a_3} = r^4 = 16$을 바로 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "합과 일반항의 비"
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
        "수열의합"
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
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 3.8,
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
      "코사인법칙",
      "삼각형의 각"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $(a + b)^2 = c^2 + (2 - \\sqrt{2})ab$가 성립할 때, 각 $C$의 크기는?",
    "choices": [
      "$30^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$120^\\circ$",
      "$135^\\circ$"
    ],
    "answer": "⑤",
    "solution": "주어진 등식을 전개하면\n$$a^2 + 2ab + b^2 = c^2 + 2ab - \\sqrt{2}ab \\implies a^2 + b^2 - c^2 = -\\sqrt{2}ab$$\n코사인법칙에 의하여\n$$\\cos C = \\frac{a^2 + b^2 - c^2}{2ab} = -\\frac{\\sqrt{2}}{2}$$\n$0^\\circ < C < 180^\\circ$이므로 $C = 135^\\circ$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "변의 길이 관계식에서 코사인법칙으로 각을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 정리 후 특수각 코사인 값 판정으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변의 길이 관계식을 정리해 둔각 $C$의 크기를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "등식을 $a^2+b^2-c^2 = -\\sqrt{2}ab$로 변형해 코사인법칙으로 $\\cos C$를 구한다.",
    "decisiveStep": "$\\cos C = -\\frac{\\sqrt{2}}{2}$에서 둔각 $C=135^\\circ$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "각의 크기"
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
        "각"
      ],
      "method": [
        "코사인법칙"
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
    "points": 3.8,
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
      "유리화",
      "망원급수"
    ],
    "content": "$\\displaystyle\\sum_{k=1}^{17} \\frac{4}{\\sqrt{4k + 4} + \\sqrt{4k + 8}} = 2\\sqrt{a} - 2\\sqrt{b}$를 만족시키는 두 자연수 $a, b$에 대하여 $a + b$의 값은? (단, $a, b$는 소수이다.)",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "④",
    "solution": "각 항의 분모를 유리화하면\n$$\\frac{4}{\\sqrt{4k + 8} + \\sqrt{4k + 4}} = \\sqrt{4k + 8} - \\sqrt{4k + 4}$$\n따라서 $k = 1$부터 $17$까지 차례로 더하면 인접한 항이 소거되어\n$$\\sum_{k=1}^{17} \\left(\\sqrt{4k + 8} - \\sqrt{4k + 4}\\right) = \\sqrt{76} - \\sqrt{8} = 2\\sqrt{19} - 2\\sqrt{2}$$\n$a = 19$, $b = 2$이므로 $a + b = 21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리식 분모의 유리화를 이용한 망원급수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 후 연속 소거 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리식 합의 유리화 소거 후 소수 인수를 분리하는 문항이다.",
    "level": "중",
    "primaryMethod": "분모를 유리화해 인접항이 소거되는 망원급수로 만든다.",
    "decisiveStep": "처음과 끝 항만 남겨 $2\\sqrt{19} - 2\\sqrt{2}$를 얻는 단계",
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
        "시그마",
        "등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "유리화"
      ],
      "condition": [
        "자연수",
        "소수"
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
    "points": 3.8,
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
      "비율",
      "등비수열의 합"
    ],
    "content": "매년 초에 일정한 금액 $a$만 원씩 적립하여 $8$년 후 연말까지 $252$만 원을 만들려고 한다. 연이율이 $5\\%$이고 $1$년마다 복리로 계산할 때, $a$의 값은? (단, $1.05^8 = 1.48$로 계산한다.)",
    "choices": [
      "$25$",
      "$27$",
      "$29$",
      "$31$",
      "$33$"
    ],
    "answer": "①",
    "solution": "매년 초에 $a$만 원씩 $8$회 적립하면 $8$년 후 연말의 원리합계는\n$$a \\cdot 1.05 + a \\cdot 1.05^2 + \\cdots + a \\cdot 1.05^8 = a \\cdot 1.05 \\cdot \\frac{1.05^8 - 1}{1.05 - 1}$$\n$1.05^8 = 1.48$을 대입하면\n$$a \\cdot 1.05 \\cdot \\frac{0.48}{0.05} = a \\cdot 1.05 \\cdot 9.6 = 10.08a = 252$$\n따라서 $a = \\dfrac{252}{10.08} = 25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매년 초 적립금의 복리 원리합계 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 합 공식 대입과 나눗셈으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근사값 $1.05^8=1.48$을 이용해 기수불 적립금을 역산하는 발전형 문항이다.",
    "level": "중상",
    "primaryMethod": "기수불 원리합계 $a \\cdot 1.05 \\cdot \\frac{1.05^8-1}{0.05} = 252$를 세워 $a$를 구한다.",
    "decisiveStep": "$10.08a = 252$에서 $a=25$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 활용",
      "l4": "비율"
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
        "값"
      ],
      "method": [
        "수열의합"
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
    "points": 3.8,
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
      "귀납적정의",
      "등비수열의 합"
    ],
    "content": "$a_1 = 6$, $a_{n+1} = 3a_n$ ($n = 1, 2, 3, \\cdots$)으로 정의된 수열 $\\{a_n\\}$에 대하여 $\\displaystyle\\sum_{k=4}^{9} a_k = a(3^b - 1)$일 때, 두 자연수 $a, b$에 대하여 $a + b$의 값은? (단, $b$는 이 등식을 만족시키는 자연수 중 가장 크다.)",
    "choices": [
      "$75$",
      "$78$",
      "$81$",
      "$84$",
      "$87$"
    ],
    "answer": "⑤",
    "solution": "수열 $\\{a_n\\}$은 첫째항이 $6$, 공비가 $3$인 등비수열이므로 $a_k = 6 \\cdot 3^{k-1}$이다.\n$$\\sum_{k=4}^{9} a_k = a_4 + a_5 + \\cdots + a_9 = \\frac{a_4(3^6 - 1)}{3 - 1}$$\n여기서 $a_4 = 6 \\cdot 3^3 = 162$이므로\n$$\\sum_{k=4}^{9} a_k = \\frac{162}{2}(3^6 - 1) = 81(3^6 - 1)$$\n$3^b-1$은 $3$의 배수가 아니므로 $81$과 서로소이다. 따라서 $a(3^b-1)=81(3^6-1)$에서 $3^b-1$은 $3^6-1$의 약수이며 $b\\le6$이다. $b=6$일 때 $a=81$이 가능하므로 $a + b = 87$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 점화식과 부분합 공식을 적용하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "첫째항과 항수 확인 후 합 공식 대입으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시작 인덱스가 4인 등비수열의 합을 거듭제곱 형태로 표현하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a_4 = 162$, 항수 $6$개인 등비수열의 합을 계산해 $81(3^6 - 1)$ 꼴로 정리한다.",
    "decisiveStep": "$\\frac{162}{2}(3^6 - 1) = 81(3^6 - 1)$에서 $a=81, b=6$을 읽는 단계",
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
        "시그마"
      ],
      "goal": [
        "합"
      ],
      "method": [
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
    "points": 3.8,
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
      "부분분수",
      "망원급수"
    ],
    "content": "$\\dfrac{1}{1 \\times 4} + \\dfrac{1}{4 \\times 7} + \\dfrac{1}{7 \\times 10} + \\cdots + \\dfrac{1}{(3n - 2)(3n + 1)} = \\dfrac{30}{91}$일 때, 자연수 $n$의 값은?",
    "choices": [
      "$28$",
      "$29$",
      "$30$",
      "$31$",
      "$32$"
    ],
    "answer": "③",
    "solution": "부분분수 분해 $\\dfrac{1}{(3k - 2)(3k + 1)} = \\dfrac{1}{3}\\left(\\dfrac{1}{3k - 2} - \\dfrac{1}{3k + 1}\\right)$을 적용하면 좌변은\n$$\\frac{1}{3}\\left(1 - \\frac{1}{3n + 1}\\right) = \\frac{1}{3} \\cdot \\frac{3n}{3n + 1} = \\frac{n}{3n + 1}$$\n따라서 $\\dfrac{n}{3n + 1} = \\dfrac{30}{91}$에서 $91n = 90n + 30$, 즉 $n = 30$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분분수 분해를 이용한 망원급수 방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "망원급수 소거 후 일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공차가 3인 분모의 부분분수 합에서 항수 $n$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "부분분수로 좌변을 $\\frac{n}{3n+1}$로 정리해 방정식 $\\frac{n}{3n+1} = \\frac{30}{91}$을 푼다.",
    "decisiveStep": "망원 소거 후 $\\frac{n}{3n+1} = \\frac{30}{91}$에서 $n=30$을 구하는 단계",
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
        "수열의합",
        "등식"
      ],
      "goal": [
        "값"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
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
      "코사인법칙",
      "내분점"
    ],
    "content": "그림과 같이 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 4$, $\\overline{\\mathrm{BC}} = 6$, $\\overline{\\mathrm{AC}} = 5$이고 점 $\\mathrm{D}$가 변 $\\mathrm{BC}$를 $1 : 2$로 내분할 때, 선분 $\\mathrm{AD}$의 길이는?",
    "choices": [
      "$\\sqrt{7}$",
      "$\\sqrt{8}$",
      "$3$",
      "$\\sqrt{10}$",
      "$\\sqrt{11}$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{D}$가 변 $\\mathrm{BC}$를 $1 : 2$로 내분하므로 $\\overline{\\mathrm{BD}} = 2$, $\\overline{\\mathrm{DC}} = 4$이다.\n$\\triangle \\mathrm{ABC}$에서 코사인법칙을 적용하면\n$$\\cos B = \\frac{4^2 + 6^2 - 5^2}{2 \\cdot 4 \\cdot 6} = \\frac{27}{48} = \\frac{9}{16}$$\n이제 $\\triangle \\mathrm{ABD}$에서 코사인법칙을 적용하면\n$$\\overline{\\mathrm{AD}}^2 = 4^2 + 2^2 - 2 \\cdot 4 \\cdot 2 \\cdot \\frac{9}{16} = 16 + 4 - 9 = 11$$\n따라서 $\\overline{\\mathrm{AD}} = \\sqrt{11}$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "삼각형 ABC와 변 BC의 1:2 내분점 D, 선분 AD의 배치가 시각적으로 필요하다.",
      "geometry": {
        "type": "triangle_cevian",
        "vertices": [
          "A",
          "B",
          "C"
        ],
        "point_on_BC": "D",
        "ratio": "1:2"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙 2회 연속 적용으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 세 변과 내분점이 주어졌을 때 코사인법칙으로 중선/내분선 길이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\triangle \\mathrm{ABC}$에서 $\\cos B = \\frac{9}{16}$을 구한 뒤 $\\triangle \\mathrm{ABD}$에 코사인법칙을 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{AD}}^2 = 16 + 4 - 9 = 11$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "내분선 길이"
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
        "비율"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 4.2,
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
      "귀납적정의",
      "경우분류"
    ],
    "content": "수열 $\\{a_n\\}$은 $2 < a_1 < 3$이고, 모든 자연수 $n$에 대하여\n$$a_{n+1} = \\begin{cases} -2a_n & (a_n < 0) \\\\ a_n - 3 & (a_n \\ge 0) \\end{cases}$$\n을 만족시킨다. $a_7 = -1$일 때, $a_1$의 값은?",
    "choices": [
      "$\\dfrac{10}{4}$",
      "$\\dfrac{11}{4}$",
      "$3$",
      "$\\dfrac{13}{4}$",
      "$\\dfrac{14}{4}$"
    ],
    "answer": "②",
    "solution": "$2 < a_1 < 3$이므로 각 항의 식과 부호 범위를 차례로 구하면\n$a_2 = a_1 - 3$ ($-1 < a_2 < 0$), $a_3 = -2a_2 = 6 - 2a_1$ ($0 < a_3 < 2$),\n$a_4 = a_3 - 3 = 3 - 2a_1$ ($-3 < a_4 < -1$), $a_5 = -2a_4 = 4a_1 - 6$ ($2 < a_5 < 6$),\n$a_6 = a_5 - 3 = 4a_1 - 9$ ($-1 < a_6 < 3$)이다.\n(i) $a_6 < 0$이면 $a_7 = -2(4a_1 - 9) = -8a_1 + 18 = -1$에서 $a_1 = \\dfrac{19}{8}$이나, 이때 $a_6 = \\dfrac{19}{2} - 9 = \\dfrac{1}{2} > 0$이므로 모순이다.\n(ii) $a_6 \\ge 0$이면 $a_7 = (4a_1 - 9) - 3 = 4a_1 - 12 = -1$에서 $a_1 = \\dfrac{11}{4}$이고, $a_6 = 11 - 9 = 2 \\ge 0$으로 조건을 만족한다.\n따라서 $a_1 = \\dfrac{11}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간 조건에 따른 조각별 점화식의 부호 추적 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 범위 추적과 2가지 경우 분기로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호에 따라 분기하는 점화식에서 초기 범위로 모순 경로를 제거하는 발전형 문항이다.",
    "level": "중상",
    "primaryMethod": "$2 < a_1 < 3$으로부터 $a_2 \\sim a_6$의 부호를 추적한 뒤 $a_6$의 부호에 따라 경우를 나눈다.",
    "decisiveStep": "$a_6 < 0$인 경우의 모순을 밝히고 $a_6 \\ge 0$에서 $a_1 = \\frac{11}{4}$을 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "조건부 점화식"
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
        "부등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "귀납적정의",
        "경우분류"
      ],
      "condition": [
        "부호"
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
    "points": 4.2,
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
      "등비수열의 합",
      "도형과 수열"
    ],
    "content": "그림과 같이 한 변의 길이가 $1$인 정삼각형 모양의 종이가 있다. 이 정삼각형을 합동인 $4$개의 정삼각형으로 나눈 후 가운데 $1$개의 정삼각형을 색칠하여 얻은 그림을 $R_1$이라 하자. 그림 $R_1$에서 색칠되지 않은 $3$개의 정삼각형을 각각 같은 방법으로 $4$등분한 후 가운데 $1$개의 정삼각형을 색칠하여 얻은 그림을 $R_2$라 하자. 이와 같은 과정을 계속하여 $n$번째 얻은 그림 $R_n$에서 색칠된 부분의 넓이를 $S_n$이라 할 때, $S_8$의 값은?",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{4}\\left\\{1 - \\left(\\dfrac{1}{4}\\right)^8\\right\\}$",
      "$\\dfrac{\\sqrt{3}}{4}\\left\\{1 - \\left(\\dfrac{3}{4}\\right)^7\\right\\}$",
      "$\\dfrac{\\sqrt{3}}{4}\\left\\{1 - \\left(\\dfrac{3}{4}\\right)^9\\right\\}$",
      "$\\dfrac{\\sqrt{3}}{4}\\left\\{1 - \\left(\\dfrac{3}{4}\\right)^8\\right\\}$",
      "$\\sqrt{3}\\left\\{1 - \\left(\\dfrac{3}{4}\\right)^8\\right\\}$"
    ],
    "answer": "④",
    "solution": "한 변의 길이가 $1$인 정삼각형의 넓이는 $\\dfrac{\\sqrt{3}}{4}$이다. 매 단계마다 색칠되지 않은 각 정삼각형의 넓이 중 $\\dfrac{1}{4}$이 새로 색칠되고 $\\dfrac{3}{4}$이 남으므로, $R_n$에서 색칠되지 않은 부분의 넓이 $U_n$은\n$$U_n = \\frac{\\sqrt{3}}{4}\\left(\\frac{3}{4}\\right)^n$$\n따라서 색칠된 부분의 넓이 $S_8$은\n$$S_8 = \\frac{\\sqrt{3}}{4} - U_8 = \\frac{\\sqrt{3}}{4}\\left\\{1 - \\left(\\frac{3}{4}\\right)^8\\right\\}$$",
    "questionPlan": {
      "status": "ADD",
      "reason": "정삼각형을 4등분해 가운데 삼각형을 반복 색칠하는 R1, R2 단계 도형이 필요하다.",
      "geometry": {
        "type": "sierpinski_steps",
        "stages": [
          "R1",
          "R2"
        ],
        "shape": "equilateral_triangle"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "여집합 넓이 $U_n$의 공비 $\\frac{3}{4}$ 추론만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정삼각형의 반복 분할에서 여집합의 등비수열로 색칠된 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "색칠되지 않은 넓이 $U_n$이 매 단계 $\\frac{3}{4}$배가 됨을 이용해 전체 넓이에서 $U_8$을 뺀다.",
    "decisiveStep": "$U_8 = \\frac{\\sqrt{3}}{4}(\\frac{3}{4})^8$을 구해 $S_8$을 도출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 활용",
      "l4": "도형 넓이 반복"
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
        "정삼각형",
        "넓이"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "여사건",
        "수열의합"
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
    "points": 4.2,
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
      "집합의 원소"
    ],
    "content": "자연수 $n$에 대하여 명제 $p(n)$이 다음 조건을 만족시킨다.\n\n(가) $p(1)$은 참이다.\n(나) $p(k)$가 참이면 $p(2k)$와 $p(3k + 1)$도 참이다.\n(다) 집합 $P$는 (가), (나)를 만족하는 명제 $p(k)$들로 이루어진 가장 작은 집합이다.\n\n다음 $\\langle$보기$\\rangle$에서 옳은 것만을 있는 대로 고른 것은?\n\n$\\langle$보기$\\rangle$\n(가) $p(13)$은 집합 $P$의 원소이다.\n(나) $k \\le 25$일 때, 집합 $P$의 원소 $p(k)$의 개수는 $11$개다.\n(다) $p(43)$은 집합 $P$의 원소이다.",
    "choices": [
      "(가), (다)",
      "(가)",
      "(가), (나)",
      "(나), (다)",
      "(가), (나), (다)"
    ],
    "answer": "①",
    "solution": "가장 작은 집합 $P$는 $1$에서 시작해 연산 $k \\mapsto 2k$, $k \\mapsto 3k+1$로 생성되는 원소들로만 이루어진다.\n$1 \\to 2, 4$ ($1, 2, 4 \\in P$).\n$2 \\to 4, 7$, $4 \\to 8, 13$ ($7, 8, 13 \\in P$, 보기 (가) 참).\n$7 \\to 14, 22$, $8 \\to 16, 25$, $13 \\to 26, 40$ ($14, 16, 22, 25 \\in P$).\n그 이후 $14, 16, 22, 25$에서 생성되는 수는 $28$ 이상이므로 $k \\le 25$인 원소는 $1, 2, 4, 7, 8, 13, 14, 16, 22, 25$로 총 $10$개이다. 따라서 보기 (나)는 거짓이다.\n또한 $14 \\in P$이므로 $3 \\cdot 14 + 1 = 43 \\in P$이다. 따라서 보기 (다)는 참이다.\n그러므로 옳은 것은 (가), (다)이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "귀납적 생성 규칙에 따른 집합 원소 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "생성 트리 나열만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시작 원소와 생성 규칙이 바뀐 귀납적 집합의 원소 개수와 포함 여부를 판별하는 발전형 문항이다.",
    "level": "상",
    "primaryMethod": "$1$에서 시작하여 $2k, 3k+1$ 규칙으로 $25$ 이하의 원소를 빠짐없이 생성한다.",
    "decisiveStep": "$k \\le 25$인 원소가 $10$개임을 정확히 세어 보기 (나)의 거짓을 판별하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "귀납적 집합 생성"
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
        "집합",
        "귀납적정의"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "귀납적정의",
        "원소나열법"
      ],
      "condition": [
        "자연수"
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
    "points": 4.2,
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
      "코사인법칙",
      "원의 성질"
    ],
    "content": "그림과 같은 삼각형 $\\mathrm{ABC}$에서 선분 $\\mathrm{BC}$ 위의 점 $\\mathrm{D}$에 대하여 $\\overline{\\mathrm{BD}} = 4$, $\\overline{\\mathrm{CD}} = 4$이다. 점 $\\mathrm{A}$를 중심으로 하고 반지름의 길이가 $r$인 원이 세 선분 $\\mathrm{AB}, \\mathrm{AD}, \\mathrm{AC}$와 만나는 점을 각각 $\\mathrm{P}, \\mathrm{Q}, \\mathrm{R}$이라 할 때, $\\overline{\\mathrm{PB}} = 2$, $\\overline{\\mathrm{QD}} = 1$, $\\overline{\\mathrm{RC}} = 3$이다. $r$의 값은?",
    "choices": [
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$"
    ],
    "answer": "③",
    "solution": "점 $\\mathrm{A}$가 원의 중심이므로 $\\overline{\\mathrm{AP}} = \\overline{\\mathrm{AQ}} = \\overline{\\mathrm{AR}} = r$이고, 따라서 $\\overline{\\mathrm{AB}} = r + 2$, $\\overline{\\mathrm{AD}} = r + 1$, $\\overline{\\mathrm{AC}} = r + 3$이다.\n$\\mathrm{D}(0, 0)$, $\\mathrm{B}(-4, 0)$, $\\mathrm{C}(4, 0)$, $\\mathrm{A}(x, y)$로 좌표평면 위에 놓으면\n$$\\overline{\\mathrm{AD}}^2 = x^2 + y^2 = (r + 1)^2$$\n$$\\overline{\\mathrm{AB}}^2 = (x + 4)^2 + y^2 = (r + 2)^2$$\n$$\\overline{\\mathrm{AC}}^2 = (x - 4)^2 + y^2 = (r + 3)^2$$\n두 번째 식에서 첫 번째 식을 빼면 $8x + 16 = 2r + 3$, 즉 $2r = 8x + 13$이다.\n세 번째 식에서 첫 번째 식을 빼면 $-8x + 16 = 4r + 8$, 즉 $2r = -4x + 4$이다.\n두 식을 연립하면 $8x + 13 = -4x + 4$에서 $12x = -9$, $x = -\\dfrac{3}{4}$이다.\n따라서 $2r = -4\\left(-\\dfrac{3}{4}\\right) + 4 = 7$이므로 $r = \\dfrac{7}{2}$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "꼭짓점 A를 중심으로 하는 원이 세 선분 AB, AD, AC와 만나는 점 P, Q, R의 기하 배치가 필요하다.",
      "geometry": {
        "type": "triangle_circle_center_A",
        "vertices": [
          "A",
          "B",
          "C"
        ],
        "cevian": "AD",
        "intersections": [
          "P",
          "Q",
          "R"
        ]
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "점 D를 원점으로 한 좌표 설정과 세 반지름 관계식을 표시하는 도해가 풀이에 유익하다.",
      "geometry": {
        "type": "coordinate_overlay",
        "origin": "D",
        "B": "(-4,0)",
        "C": "(4,0)"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 내부 중선과 원의 반지름 조건을 좌표 연립으로 해결하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "원의 반지름 $r$로 세 선분 길이를 표현하고 $\\mathrm{D}$를 원점으로 좌표를 잡아 두 거리식의 차를 연립한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}}^2 - \\overline{\\mathrm{AD}}^2$과 $\\overline{\\mathrm{AC}}^2 - \\overline{\\mathrm{AD}}^2$을 연립해 $x = -\\frac{3}{4}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙과 중선정리",
      "l4": "원과의 교점"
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
        "길이"
      ],
      "goal": [
        "반지름"
      ],
      "method": [
        "좌표",
        "연립방정식"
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
      "등차중항"
    ],
    "content": "[서술형 1] 아래 표에서 각 가로줄의 세 수(왼쪽에서 오른쪽 순서)와 각 세로줄의 세 수(위에서 아래 순서)가 모두 등차수열을 이룰 때, $a, b, c, d$의 값을 각각 구하는 과정을 서술하시오.\n\n| | | |\n| :---: | :---: | :---: |\n| $a$ | $4$ | $b$ |\n| $1$ | $c$ | $15$ |\n| $d$ | $12$ | $27$ |",
    "choices": [],
    "answer": "$a = 5,\\ b = 3,\\ c = 8,\\ d = -3$",
    "solution": "둘째 세로줄 $4, c, 12$가 등차수열이므로 등차중항에 의하여\n$$c = \\frac{4 + 12}{2} = 8$$\n(둘째 가로줄 $1, 8, 15$도 공차가 $7$인 등차수열로 일치한다.)\n셋째 가로줄 $d, 12, 27$이 등차수열이므로 $2 \\times 12 = d + 27 \\implies d = -3$이다.\n첫째 세로줄 $a, 1, d$에서 $d = -3$이므로 $2 \\times 1 = a + (-3) \\implies a = 5$이다.\n첫째 가로줄 $a, 4, b$에서 $a = 5$이므로 $2 \\times 4 = 5 + b \\implies b = 3$이다. (셋째 세로줄 $3, 15, 27$도 공차 $12$인 등차수열이다.)",
    "questionPlan": {
      "status": "ADD",
      "reason": "3×3 격자 표에 미지수와 숫자가 배치된 시각적 표 구성이 필요하다.",
      "geometry": {
        "type": "grid_3x3",
        "rows": [
          [
            "a",
            "4",
            "b"
          ],
          [
            "1",
            "c",
            "15"
          ],
          [
            "d",
            "12",
            "27"
          ]
        ]
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항 공식의 순차 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3×3 격자의 가로·세로 등차수열 조건에서 미지수를 연쇄 추론하는 서술형 문항이다.",
    "level": "중하",
    "primaryMethod": "이미 두 수가 주어진 줄부터 등차중항 공식을 차례로 적용해 $c, d, a, b$를 구한다.",
    "decisiveStep": "둘째 열에서 $c=8$, 셋째 행에서 $d=-3$을 먼저 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차중항"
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
        "정수"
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
      "코사인법칙",
      "삼각형의 풀이"
    ],
    "content": "[서술형 2] 삼각형 $\\mathrm{ABC}$에서 $b = 4\\sqrt{3}$, $c = 4$, $A = 30^\\circ$일 때, $a$, $B$, $C$의 값을 각각 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$a = 4,\\ B = 120^\\circ,\\ C = 30^\\circ$",
    "solution": "삼각형 $\\mathrm{ABC}$에 코사인법칙을 적용하면\n$$a^2 = b^2 + c^2 - 2bc\\cos A = (4\\sqrt{3})^2 + 4^2 - 2 \\cdot 4\\sqrt{3} \\cdot 4 \\cdot \\frac{\\sqrt{3}}{2} = 48 + 16 - 48 = 16$$\n$a > 0$이므로 $a = 4$이다.\n$a = c = 4$인 이등변삼각형이므로 $C = A = 30^\\circ$이고, 삼각형 내각의 합에 의해\n$$B = 180^\\circ - (30^\\circ + 30^\\circ) = 120^\\circ$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 변과 끼인각이 주어진 삼각형의 나머지 요소를 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙 1회 적용 후 이등변삼각형 성질로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인법칙으로 나머지 한 변과 두 각을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "코사인법칙으로 $a=4$를 구한 뒤 $a=c$임을 이용해 $C$와 $B$를 구한다.",
    "decisiveStep": "$a^2 = 16$에서 $a=c=4$인 이등변삼각형을 확인해 $B=120^\\circ, C=30^\\circ$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "삼각형의 결정"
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
        "길이",
        "각"
      ],
      "method": [
        "코사인법칙",
        "이등변삼각형"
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
    "variationType": "ADVANCED",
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
    "content": "[서술형 3] 수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여\n$$\\sum_{k=1}^{n} \\frac{2}{(3k - 2)a_k} = 3n^2 + 5n$$\n을 만족시킬 때, 일반항 $a_n$과 $\\displaystyle\\sum_{k=1}^{10} a_k$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$a_n = \\dfrac{1}{(3n - 2)(3n + 1)},\\ \\displaystyle\\sum_{k=1}^{10} a_k = \\dfrac{10}{31}$",
    "solution": "$S_n = \\displaystyle\\sum_{k=1}^{n} \\frac{2}{(3k - 2)a_k} = 3n^2 + 5n$이라 하자.\n$n = 1$일 때 $\\dfrac{2}{a_1} = 3 + 5 = 8$이므로 $a_1 = \\dfrac{1}{4}$이다.\n$n \\ge 2$일 때\n$$\\frac{2}{(3n - 2)a_n} = S_n - S_{n-1} = (3n^2 + 5n) - \\{3(n - 1)^2 + 5(n - 1)\\} = 6n + 2 = 2(3n + 1)$$\n따라서 $a_n = \\dfrac{1}{(3n - 2)(3n + 1)}$이고, $n = 1$일 때도 $\\dfrac{1}{1 \\cdot 4} = \\dfrac{1}{4}$로 성립한다.\n이제 부분분수 분해를 적용하면\n$$\\sum_{k=1}^{10} a_k = \\frac{1}{3}\\sum_{k=1}^{10} \\left(\\frac{1}{3k - 2} - \\frac{1}{3k + 1}\\right) = \\frac{1}{3}\\left(1 - \\frac{1}{31}\\right) = \\frac{10}{31}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합 $S_n$과 일반항 관계로 $a_n$을 구해 부분분수 합까지 연결하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n - S_{n-1}$ 계산과 망원급수 소거만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수열의 합으로부터 일반항을 복원하고 부분분수 합까지 확장한 발전형 서술형 문항이다.",
    "level": "중상",
    "primaryMethod": "$S_n - S_{n-1}$로 일반항 $a_n = \\frac{1}{(3n-2)(3n+1)}$을 구한 뒤 부분분수로 $\\sum_{k=1}^{10} a_k$를 계산한다.",
    "decisiveStep": "$n=1$ 성립 확인 후 $a_n$을 부분분수로 분해해 $\\frac{10}{31}$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "부분분수 연계"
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
        "일반항",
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
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수학I-수열",
    "tags": [
      "이차부등식",
      "자연수의 거듭제곱의 합"
    ],
    "content": "[서술형 4] 자연수 $n$에 대하여 $x$에 대한 이차부등식 $x^2 - (2n + 1)x < 0$을 만족시키는 모든 자연수 $x$의 값의 합을 $S_n$이라 할 때, $\\displaystyle\\sum_{k=1}^{8} S_k$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$444$",
    "solution": "이차부등식 $x\\{x - (2n + 1)\\} < 0$의 해는 $0 < x < 2n + 1$이다. 이를 만족시키는 자연수 $x$는 $1, 2, \\cdots, 2n$이므로\n$$S_n = \\sum_{m=1}^{2n} m = \\frac{2n(2n + 1)}{2} = 2n^2 + n$$\n따라서\n$$\\sum_{k=1}^{8} S_k = \\sum_{k=1}^{8} (2k^2 + k) = 2 \\cdot \\frac{8 \\cdot 9 \\cdot 17}{6} + \\frac{8 \\cdot 9}{2} = 408 + 36 = 444$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식의 자연수 해의 합을 시그마 공식으로 계산하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 해 구하기와 거듭제곱 합 공식 대입으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식의 자연수 해의 합을 일반화해 시그마로 합산하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "부등식 $0 < x < 2n+1$의 자연수 해 합 $S_n = 2n^2+n$을 구해 시그마 공식을 적용한다.",
    "decisiveStep": "$S_n = 2n^2 + n$을 세워 $408 + 36 = 444$를 계산하는 단계",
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
        "부등식",
        "수열의합"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "시그마",
        "거듭제곱합"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  }
];
