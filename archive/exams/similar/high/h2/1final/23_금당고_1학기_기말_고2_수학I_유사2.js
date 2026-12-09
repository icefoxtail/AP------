window.examTitle = "23_금당고_1학기_기말_고2_수학I_유사2";
window.examDisplayTitle = "23_금당고_1학기_기말_고2_수학I_유사2";
window.examMeta = {
  "stem": "23_금당고_1학기_기말_고2_수학I_유사2",
  "sourceArchiveFile": "original/high/h2/1final/23_금당고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 18,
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
      "삼각형의 넓이",
      "둔각삼각형"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $b = 8$, $c = 5$, $A = 150^\\circ$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이는\n$$S = \\frac{1}{2} b c \\sin A = \\frac{1}{2} \\times 8 \\times 5 \\times \\sin 150^\\circ = 20 \\times \\frac{1}{2} = 10$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 변과 끼인각이 주어진 삼각형 넓이 공식 적용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 공식 1회 적용으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각이 끼인각인 삼각형의 넓이를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "두 변 $b=8, c=5$와 끼인각 $A=150^\\circ$를 넓이 공식 $\\frac{1}{2}bc\\sin A$에 대입한다.",
    "decisiveStep": "$\\sin 150^\\circ = \\frac{1}{2}$을 대입해 $10$을 구하는 단계",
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
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": 2,
    "displayNo": 2,
    "sourceOrdinal": 2,
    "points": 4.2,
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
    "content": "$a_1 = 12$인 등차수열 $\\{a_n\\}$이 $\\dfrac{a_3}{a_5} = 2$를 만족시킬 때, $a_{12}$의 값은?",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$"
    ],
    "answer": "②",
    "solution": "공차를 $d$라 하면 $a_3 = 12 + 2d$, $a_5 = 12 + 4d$이므로\n$$\\frac{12 + 2d}{12 + 4d} = 2 \\implies 12 + 2d = 24 + 8d \\implies 6d = -12 \\implies d = -2$$\n따라서 $a_{12} = 12 + 11(-2) = -10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 항 비율 방정식으로 공차를 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차방정식 풀이 후 일반항 대입으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째항과 두 항의 비로부터 공차를 구해 제12항을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$a_3 = 12+2d$, $a_5 = 12+4d$를 비례식에 대입해 공차 $d=-2$를 구한다.",
    "decisiveStep": "$6d = -12$에서 $d = -2$를 구해 $a_{12} = -10$을 얻는 단계",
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 4.4,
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
      "정육각형",
      "코사인법칙"
    ],
    "content": "그림과 같이 한 변의 길이가 $6$인 정육각형 $\\mathrm{ABCDEF}$에서 변 $\\mathrm{CD}$의 중점을 $\\mathrm{M}$이라 할 때, 선분 $\\mathrm{AM}$의 길이는? (단, 꼭짓점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}, \\mathrm{E}, \\mathrm{F}$는 정육각형의 둘레를 따라 순서대로 놓여 있다.)",
    "choices": [
      "$3\\sqrt{13}$",
      "$3\\sqrt{14}$",
      "$3\\sqrt{15}$",
      "$3\\sqrt{16}$",
      "$3\\sqrt{17}$"
    ],
    "answer": "①",
    "solution": "정육각형의 중심을 원점 $\\mathrm{O}$로 두고 좌표평면 위에 꼭짓점을 $\\mathrm{A}(-3, 3\\sqrt{3})$, $\\mathrm{C}(-3, -3\\sqrt{3})$, $\\mathrm{D}(3, -3\\sqrt{3})$으로 놓으면 변 $\\mathrm{CD}$의 중점은 $\\mathrm{M}(0, -3\\sqrt{3})$이다.\n따라서 선분 $\\mathrm{AM}$의 길이는\n$$\\overline{\\mathrm{AM}} = \\sqrt{(-3 - 0)^2 + (3\\sqrt{3} - (-3\\sqrt{3}))^2} = \\sqrt{9 + 108} = \\sqrt{117} = 3\\sqrt{13}$$",
    "image": "assets/images/23_금당고_1학기_기말_고2_수학I_유사2/q03-problem.svg",
    "imageAlt": "한 변의 길이와 중점 M, 구하려는 선분을 표시한 정육각형.",
    "imageCaption": "정육각형과 변의 중점에서 마주한 꼭짓점으로 이어지는 선분을 나타낸다.",
    "imageSizeOverride": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_금당고_1학기_기말_고2_수학I_유사2/q03-problem.plan.json",

    "questionPlan": {
      "status": "ADD",
      "reason": "한 변의 길이가 6인 정육각형 ABCDEF와 변 CD의 중점 M, 선분 AM 도해가 필요하다.",
      "geometry": {
        "type": "regular_hexagon_midpoint",
        "side": 6,
        "midpoint_edge": "CD",
        "target_segment": "AM"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 설정 후 두 점 사이의 거리 공식만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육각형의 한 꼭짓점에서 대변의 중점까지의 거리를 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "정육각형의 대칭성을 이용해 꼭짓점 좌표를 잡고 중점 $\\mathrm{M}$까지의 거리를 구한다.",
    "decisiveStep": "$\\mathrm{A}(-3, 3\\sqrt{3})$과 $\\mathrm{M}(0, -3\\sqrt{3})$ 사이의 거리 $\\sqrt{117} = 3\\sqrt{13}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "도형 활용"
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
        "정육각형",
        "중점",
        "길이"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "좌표",
        "피타고라스정리"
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
    "points": 4.6,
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
      "삼각형의 모양"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 등식\n$$a\\cos B - b\\cos A = c$$\n이 성립할 때, 삼각형 $\\mathrm{ABC}$는 어떤 삼각형인가? (단, $a = \\overline{\\mathrm{BC}}$, $b = \\overline{\\mathrm{CA}}$, $c = \\overline{\\mathrm{AB}}$이다.)",
    "choices": [
      "$B = 90^\\circ$인 직각삼각형",
      "$C = 90^\\circ$인 직각삼각형",
      "$A = 90^\\circ$인 직각삼각형",
      "$a = b$인 이등변삼각형",
      "$b = c$인 이등변삼각형"
    ],
    "answer": "③",
    "solution": "코사인법칙을 적용하면\n$$a \\cdot \\frac{a^2 + c^2 - b^2}{2ac} - b \\cdot \\frac{b^2 + c^2 - a^2}{2bc} = c$$\n$$\\frac{(a^2 + c^2 - b^2) - (b^2 + c^2 - a^2)}{2c} = c \\implies \\frac{2(a^2 - b^2)}{2c} = c$$\n따라서 $a^2 - b^2 = c^2$, 즉 $a^2 = b^2 + c^2$이므로 $A = 90^\\circ$인 직각삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 변과 각의 코사인 관계식을 변의 관계로 바꾸는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙 대입과 식 정리만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인법칙을 적용해 변의 관계식 $a^2=b^2+c^2$을 도출하는 문항이다.",
    "level": "중",
    "primaryMethod": "코사인법칙으로 $\\cos B, \\cos A$를 세 변의 길이 식으로 치환해 정리한다.",
    "decisiveStep": "$\\frac{a^2 - b^2}{c} = c$에서 $a^2 = b^2 + c^2$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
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
        "코사인법칙"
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
    "points": 4.6,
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
      "사각형의 넓이",
      "코사인법칙"
    ],
    "content": "그림과 같이 볼록사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = 5$, $\\overline{\\mathrm{BC}} = 7$, $\\overline{\\mathrm{CD}} = 3$, $\\overline{\\mathrm{DA}} = 5$이고 $\\angle \\mathrm{CDA} = 60^\\circ$일 때, 사각형 $\\mathrm{ABCD}$의 넓이는?",
    "choices": [
      "$4\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$8\\sqrt{3}$",
      "$10\\sqrt{3}$",
      "$12\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "대각선 $\\overline{\\mathrm{AC}}$를 그으면 $\\triangle \\mathrm{ADC}$에서 코사인법칙에 의하여\n$$\\overline{\\mathrm{AC}}^2 = 5^2 + 3^2 - 2 \\cdot 5 \\cdot 3 \\cos 60^\\circ = 25 + 9 - 15 = 19$$\n또한 $\\triangle \\mathrm{ADC}$의 넓이는 $\\dfrac{1}{2} \\cdot 5 \\cdot 3 \\sin 60^\\circ = \\dfrac{15\\sqrt{3}}{4}$이다.\n이제 $\\triangle \\mathrm{ABC}$에서 코사인법칙에 의하여\n$$\\cos B = \\frac{5^2 + 7^2 - 19}{2 \\cdot 5 \\cdot 7} = \\frac{55}{70} = \\frac{11}{14}$$\n$\\sin B = \\sqrt{1 - \\left(\\dfrac{11}{14}\\right)^2} = \\dfrac{5\\sqrt{3}}{14}$이므로 $\\triangle \\mathrm{ABC}$의 넓이는\n$$\\frac{1}{2} \\cdot 5 \\cdot 7 \\cdot \\frac{5\\sqrt{3}}{14} = \\frac{25\\sqrt{3}}{4}$$\n따라서 사각형 $\\mathrm{ABCD}$의 넓이는 $\\dfrac{15\\sqrt{3}}{4} + \\dfrac{25\\sqrt{3}}{4} = 10\\sqrt{3}$이다.",
    "image": "assets/images/23_금당고_1학기_기말_고2_수학I_유사2/q05-problem.svg",
    "imageAlt": "ABCD의 네 변, 길이 표식과 꼭짓점 D의 60° 각을 나타낸 도형.",
    "imageCaption": "주어진 네 변의 길이와 ∠CDA=60°를 표시한 볼록사각형.",
    "imageSizeOverride": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_금당고_1학기_기말_고2_수학I_유사2/q05-problem.plan.json",

    "questionPlan": {
      "status": "ADD",
      "reason": "사각형 ABCD의 네 변의 길이와 ∠CDA = 60°를 나타내는 도형이 필요하다.",
      "geometry": {
        "type": "quadrilateral_one_angle",
        "sides": {
          "AB": 5,
          "BC": 7,
          "CD": 3,
          "DA": 5
        },
        "angleD": "60°"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대각선 AC 분할 후 코사인법칙과 넓이 공식 적용으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 변과 한 각이 주어진 사각형을 대각선으로 분할해 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "대각선 $\\mathrm{AC}$로 사각형을 두 삼각형으로 나누어 코사인법칙으로 넓이를 각각 구한다.",
    "decisiveStep": "$\\cos B = \\frac{11}{14}$로부터 $\\triangle \\mathrm{ABC}$ 넓이 $\\frac{25\\sqrt{3}}{4}$를 구해 합산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "사각형의 넓이"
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
        "사각형",
        "길이",
        "각"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 4.6,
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
      "시그마"
    ],
    "content": "수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여 $\\displaystyle\\sum_{k=1}^{n} a_k = 2n^2 - n$을 만족시킬 때, $\\displaystyle\\sum_{k=1}^{8} k a_{2k}$의 값은?",
    "choices": [
      "$1500$",
      "$1512$",
      "$1524$",
      "$1536$",
      "$1548$"
    ],
    "answer": "③",
    "solution": "$S_n = 2n^2 - n$이라 하면 $a_1 = S_1 = 1$이고, $n \\ge 2$일 때\n$$a_n = S_n - S_{n-1} = (2n^2 - n) - \\{2(n - 1)^2 - (n - 1)\\} = 4n - 3$$\n$n = 1$일 때도 성립하므로 $a_{2k} = 8k - 3$이다.\n따라서\n$$\\sum_{k=1}^{8} k a_{2k} = \\sum_{k=1}^{8} (8k^2 - 3k) = 8 \\cdot \\frac{8 \\cdot 9 \\cdot 17}{6} - 3 \\cdot \\frac{8 \\cdot 9}{2} = 1632 - 108 = 1524$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n$에서 일반항 $a_n$을 복원해 시그마 합을 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반항 도출 후 거듭제곱 합 공식 적용으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분합 식에서 일반항을 구한 뒤 짝수 항 가중 합을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a_n = S_n - S_{n-1} = 4n - 3$을 구해 $a_{2k} = 8k - 3$을 시그마에 대입한다.",
    "decisiveStep": "$\\sum_{k=1}^8 (8k^2 - 3k) = 1632 - 108 = 1524$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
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
        "수열의합",
        "시그마"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "일반항",
        "거듭제곱합"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 4.6,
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
    "content": "그림과 같이 함수 $y = \\sqrt{2x}$의 그래프와 $x$축이 두 직선 $x = k$, $x = k + 1$과 만나는 네 점을 꼭짓점으로 하는 사다리꼴의 넓이를 $S_k$라 할 때, $\\displaystyle\\sum_{k=1}^{99} \\frac{1}{S_k}$의 값은? (단, $k$는 자연수이다.)",
    "choices": [
      "$8\\sqrt{2}$",
      "$9\\sqrt{2}$",
      "$10\\sqrt{2}$",
      "$11\\sqrt{2}$",
      "$12\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "사다리꼴의 평행한 두 변의 길이는 각각 $\\sqrt{2k}$, $\\sqrt{2k + 2}$이고 높이는 $1$이므로 넓이는\n$$S_k = \\frac{\\sqrt{2k} + \\sqrt{2k + 2}}{2}$$\n역수를 취해 유리화하면\n$$\\frac{1}{S_k} = \\frac{2}{\\sqrt{2}(\\sqrt{k + 1} + \\sqrt{k})} = \\sqrt{2}(\\sqrt{k + 1} - \\sqrt{k})$$\n따라서 $k = 1$부터 $99$까지 더하면\n$$\\sum_{k=1}^{99} \\frac{1}{S_k} = \\sqrt{2}(\\sqrt{100} - \\sqrt{1}) = 9\\sqrt{2}$$",
    "image": "assets/images/23_금당고_1학기_기말_고2_수학I_유사2/q07-problem.svg",
    "imageAlt": "y=√(2x) 그래프와 x축, 대표 예 k=1의 x=1과 x=2 세로 경계가 만드는 사다리꼴.",
    "imageCaption": "대표 예 k=1에서 x=k와 x=k+1의 세로 경계를 표시한 사다리꼴. 모든 k의 합을 뜻하는 그림은 아니다.",
    "imageSizeOverride": "tall",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_금당고_1학기_기말_고2_수학I_유사2/q07-problem.plan.json",

    "questionPlan": {
      "status": "ADD",
      "reason": "무리함수 y=√(2x) 아래 두 직선 x=k, x=k+1 사이의 사다리꼴 영역을 시각화할 필요가 있다.",
      "geometry": {
        "type": "curve_trapezoid_area",
        "fn": "sqrt(2*x)",
        "interval": [
          "k",
          "k+1"
        ]
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사다리꼴 넓이 식의 유리화 후 망원 소거로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수 아래 사다리꼴 넓이의 역수를 유리화해 합산하는 문항이다.",
    "level": "중",
    "primaryMethod": "사다리꼴 넓이 $S_k$를 구한 뒤 역수를 유리화해 망원급수로 합산한다.",
    "decisiveStep": "$\\frac{1}{S_k} = \\sqrt{2}(\\sqrt{k+1} - \\sqrt{k})$로 변형하는 단계",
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
        "함수",
        "사다리꼴",
        "시그마"
      ],
      "goal": [
        "합"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 4.8,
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
      "거리 활용"
    ],
    "content": "그림과 같이 세 지점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}$가 이 순서대로 한 직선 위에 있다. 강 건너편 지점 $\\mathrm{P}$에서 속력이 $10\\,\\mathrm{m/s}$인 모형 보트를 출발시켰더니 두 지점 $\\mathrm{B}, \\mathrm{C}$에 도착할 때까지 걸린 시간이 각각 $40$초, $50$초였다. 두 지점 $\\mathrm{A}, \\mathrm{B}$ 사이의 거리는 $400\\,\\mathrm{m}$, 두 지점 $\\mathrm{B}, \\mathrm{C}$ 사이의 거리는 $300\\,\\mathrm{m}$일 때, 지점 $\\mathrm{P}$에서 출발한 모형 보트가 지점 $\\mathrm{A}$에 도착할 때까지 걸린 시간은? (단, 모형 보트는 각각의 지점까지 직선으로 움직이고 속력은 일정하며, 강물의 속력은 고려하지 않는다.)",
    "choices": [
      "$35\\sqrt{2}\\text{ 초}$",
      "$40\\sqrt{2}\\text{ 초}$",
      "$45\\sqrt{2}\\text{ 초}$",
      "$50\\sqrt{2}\\text{ 초}$",
      "$55\\sqrt{2}\\text{ 초}$"
    ],
    "answer": "②",
    "solution": "속력이 $10\\,\\mathrm{m/s}$이므로 $\\overline{\\mathrm{PB}} = 400\\,\\mathrm{m}$, $\\overline{\\mathrm{PC}} = 500\\,\\mathrm{m}$이다.\n$\\triangle \\mathrm{PBC}$에서 세 변의 길이가 $\\overline{\\mathrm{BC}} = 300$, $\\overline{\\mathrm{PB}} = 400$, $\\overline{\\mathrm{PC}} = 500$이므로 $300^2 + 400^2 = 500^2$이 성립해 $\\angle \\mathrm{PBC} = 90^\\circ$이다.\n세 점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}$가 한 직선 위에 있으므로 $\\angle \\mathrm{PBA} = 90^\\circ$이고, 직각삼각형 $\\mathrm{PBA}$에서\n$$\\overline{\\mathrm{PA}} = \\sqrt{400^2 + 400^2} = 400\\sqrt{2}\\,\\mathrm{m}$$\n따라서 걸린 시간은 $\\dfrac{400\\sqrt{2}}{10} = 40\\sqrt{2}$초이다.",
    "image": "assets/images/23_금당고_1학기_기말_고2_수학I_유사2/q08-problem.svg",
    "imageAlt": "한 직선의 세 지점과 반대편 P에서 각 지점까지 뻗은 직선 거리 그림.",
    "imageCaption": "세 지점 A, B, C가 놓인 강변과 맞은편 P에서 각 지점까지의 직선 이동을 나타낸다.",
    "imageSizeOverride": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_금당고_1학기_기말_고2_수학I_유사2/q08-problem.plan.json",

    "questionPlan": {
      "status": "ADD",
      "reason": "일직선상의 세 지점 A, B, C와 강 건너편 점 P의 거리 관계를 나타내는 도형이 필요하다.",
      "geometry": {
        "type": "collinear_boat_distances",
        "AB": 400,
        "BC": 300,
        "PB": 400,
        "PC": 500
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "피타고라스 역정리로 직각을 확인한 뒤 직각삼각형 빗변 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일직선상의 세 지점과 보트의 이동 시간으로 거리를 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "속력과 시간으로 $\\overline{\\mathrm{PB}}=400, \\overline{\\mathrm{PC}}=500$을 구하고 $\\angle \\mathrm{PBC}=90^\\circ$를 확인해 $\\overline{\\mathrm{PA}}$를 구한다.",
    "decisiveStep": "$300^2 + 400^2 = 500^2$에서 $\\angle \\mathrm{PBA} = 90^\\circ$를 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "실생활 거리 활용"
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
        "직선",
        "삼각형",
        "길이"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "피타고라스정리",
        "코사인법칙"
      ],
      "condition": [
        "일직선"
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
    "points": 5.1,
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
      "원의 교점",
      "부분분수"
    ],
    "content": "자연수 $n$에 대하여 좌표평면 위의 두 원\n$$C_1 : x^2 + y^2 = 16, \\quad C_2 : x^2 + (y - 4)^2 = \\frac{8}{n^2}$$\n의 교점 중 $x$좌표가 양수인 교점의 $y$좌표를 $a_n$이라 하자. 이때 $\\displaystyle\\sum_{k=1}^{15} \\frac{1}{k^2 a_k}$의 값은?",
    "choices": [
      "$\\dfrac{12}{31}$",
      "$\\dfrac{13}{31}$",
      "$\\dfrac{14}{31}$",
      "$\\dfrac{15}{31}$",
      "$\\dfrac{16}{31}$"
    ],
    "answer": "④",
    "solution": "두 원의 방정식을 변끼리 빼면 교점의 $y$좌표 $a_n$은\n$$(y - 4)^2 - y^2 = \\frac{8}{n^2} - 16 \\implies -8y + 16 = \\frac{8}{n^2} - 16 \\implies a_n = 4 - \\frac{1}{n^2}$$\n따라서 $k^2 a_k = 4k^2 - 1 = (2k - 1)(2k + 1)$이므로\n$$\\sum_{k=1}^{15} \\frac{1}{k^2 a_k} = \\frac{1}{2} \\sum_{k=1}^{15} \\left(\\frac{1}{2k - 1} - \\frac{1}{2k + 1}\\right) = \\frac{1}{2}\\left(1 - \\frac{1}{31}\\right) = \\frac{15}{31}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 원의 교점 방정식에서 $a_n$을 구해 부분분수 합으로 연결하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 원 방정식의 차와 부분분수 소거만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 교점의 $y$좌표로 정의된 수열을 부분분수로 합산하는 문항이다.",
    "level": "중상",
    "primaryMethod": "두 원 방정식의 차로 $a_n = 4 - \\frac{1}{n^2}$을 구한 뒤 부분분수 망원급수를 계산한다.",
    "decisiveStep": "$k^2 a_k = (2k-1)(2k+1)$로 인수분해해 망원급수로 합산하는 단계",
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
        "원",
        "교점",
        "시그마"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "부분분수",
        "연립방정식"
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
    "points": 5.1,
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
      "자릿수"
    ],
    "content": "수열 $\\{a_n\\}$에서 $a_n$은 $n$자리의 자연수이고, $a_n$의 각 자리의 숫자는 $2$ 또는 $0$이며 같은 숫자끼리 이웃하지 않는다. 예를 들어 $a_1 = 2$, $a_2 = 20$, $a_3 = 202$, $a_4 = 2020$이다. 이때 $a_{30}$의 값은?",
    "choices": [
      "$\\dfrac{2(10^{30} - 1)}{99}$",
      "$\\dfrac{2(10^{30} - 10)}{99}$",
      "$\\dfrac{2(10^{31} - 1)}{99}$",
      "$\\dfrac{2(10^{32} - 10)}{99}$",
      "$\\dfrac{2(10^{31} - 10)}{99}$"
    ],
    "answer": "⑤",
    "solution": "$a_{30}$은 $30$자리의 자연수이고 맨 앞자리가 $2$이므로 $2$와 $0$이 번갈아 나타나는 $2020\\cdots20$이다.\n즉,\n$$a_{30} = 20 + 20 \\cdot 10^2 + 20 \\cdot 10^4 + \\cdots + 20 \\cdot 10^{28}$$\n첫째항이 $20$, 공비가 $100$, 항수가 $15$인 등비수열의 합이므로\n$$a_{30} = \\frac{20(100^{15} - 1)}{100 - 1} = \\frac{20(10^{30} - 1)}{99} = \\frac{2(10^{31} - 10)}{99}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자리수 규칙으로 수열의 항을 등비수열의 합으로 표현하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 합 공식 1회 적용으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2와 0이 교대하는 $30$자리 자연수를 공비 $100$인 등비수열의 합으로 표현하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a_{30}$을 첫째항 $20$, 공비 $100$, 항수 $15$인 등비수열의 합으로 나타낸다.",
    "decisiveStep": "$\\frac{20(10^{30}-1)}{99} = \\frac{2(10^{31}-10)}{99}$로 정리하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "합과 자릿수"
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
        "자연수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "수열의합"
      ],
      "condition": [
        "자릿수"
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
    "points": 5.4,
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
      "점화식",
      "부등식"
    ],
    "content": "수열 $\\{a_n\\}$은 첫째항이 $2$이고, 모든 자연수 $n$에 대하여\n$$2a_{n+1} = a_n^2 - 4a_n$$\n을 만족시킨다. $\\displaystyle\\sum_{k=2}^{m} a_k > 89$가 되도록 하는 자연수 $m$의 최솟값은?",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "④",
    "solution": "점화식에 $a_1 = 2$를 차례로 대입하면\n$$a_2 = \\frac{2^2 - 4(2)}{2} = -2, \\quad a_3 = \\frac{(-2)^2 - 4(-2)}{2} = 6, \\quad a_4 = \\frac{6^2 - 4(6)}{2} = 6$$\n따라서 $n \\ge 3$인 모든 자연수 $n$에 대하여 $a_n = 6$이다.\n$$\\sum_{k=2}^{m} a_k = -2 + 6(m - 2) = 6m - 14 > 89 \\implies 6m > 103 \\implies m > 17.1\\cdots$$\n그러므로 자연수 $m$의 최솟값은 $18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점화식의 고정점 수렴을 파악해 일차부등식을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "초기 몇 항 대입과 일차부등식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 점화식이 제3항부터 상수로 고정됨을 파악해 부분합 부등식을 푸는 문항이다.",
    "level": "중상",
    "primaryMethod": "점화식에 항을 대입해 $n \\ge 3$부터 상수 $6$이 됨을 확인하고 부등식을 푼다.",
    "decisiveStep": "$a_3 = 6$이 고정점임을 확인해 $6m - 14 > 89$를 푸는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "상수 수렴"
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
        "부등식",
        "시그마"
      ],
      "goal": [
        "최솟값"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 5.4,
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
      "등비수열"
    ],
    "content": "$a_1 = 0$, $a_{n+1} = 5a_n + 2 \\cdot 3^n$으로 정의된 수열 $\\{a_n\\}$에 대하여 $b_n = a_n + 3^n$이라 할 때, $\\langle$보기$\\rangle$에서 옳은 것만을 있는 대로 고른 것은? (단, $n = 1, 2, 3, \\cdots$)\n\n$\\langle$보기$\\rangle$\nㄱ. $\\displaystyle\\sum_{k=1}^{n} (b_k - a_k) = \\frac{3}{2}(3^n - 1)$\nㄴ. 수열 $\\{b_n\\}$은 공비가 $5$인 등비수열이다.\nㄷ. 수열 $\\{b_{n+1} - b_n\\}$은 공비가 $3$인 등비수열이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ"
    ],
    "answer": "⑤",
    "solution": "$b_n - a_n = 3^n$이므로\nㄱ. $\\displaystyle\\sum_{k=1}^{n} (b_k - a_k) = \\sum_{k=1}^{n} 3^k = \\frac{3(3^n - 1)}{3 - 1} = \\frac{3}{2}(3^n - 1)$. (참)\nㄴ. $b_{n+1} = a_{n+1} + 3^{n+1} = 5a_n + 2 \\cdot 3^n + 3 \\cdot 3^n = 5(a_n + 3^n) = 5b_n$이고 $b_1 = 0 + 3 = 3$이므로 $\\{b_n\\}$은 첫째항이 $3$, 공비가 $5$인 등비수열이다. (참)\nㄷ. $b_{n+1} - b_n = 5b_n - b_n = 4b_n$이므로 공비는 $5$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환된 수열 $b_n$의 등비수열 여부와 합을 판별하는 합답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점화식 변형과 등비수열 합 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 수열 $b_n$의 등비수열 구조와 합을 판별하는 합답형 문항이다.",
    "level": "중상",
    "primaryMethod": "$b_{n+1} = 5b_n$을 유도해 $\\{b_n\\}$의 일반항과 계차 수열의 공비를 판별한다.",
    "decisiveStep": "$b_{n+1} - b_n = 4b_n$에서 공비가 $3$이 아니라 $5$임을 판별하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "점화식 치환"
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
        "성질"
      ],
      "method": [
        "치환",
        "수열의합"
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
    "points": 5.6,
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
      "원의 거리"
    ],
    "content": "좌표평면 위의 $12$개의 점 $\\mathrm{A}_k(x_k, y_k)$ ($k = 1, 2, \\cdots, 12$)가 다음 조건을 만족시킨다.\n\n(가) $\\displaystyle\\sum_{k=1}^{12} x_k^2 = 60$, $\\displaystyle\\sum_{k=1}^{12} y_k^2 = 35$\n(나) $\\overline{\\mathrm{OA}_k} > 2$ ($k = 1, 2, \\cdots, 12$)\n\n원 $x^2 + y^2 = 4$ 위의 점 $\\mathrm{P}$에 대하여 선분 $\\mathrm{PA}_k$의 길이의 최댓값을 $M_k$, 최솟값을 $m_k$라 할 때, $\\displaystyle\\sum_{k=1}^{12} (M_k^2 + m_k^2)$의 값은? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$286$",
      "$290$",
      "$294$",
      "$298$",
      "$302$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{OA}_k} = r_k > 2$라 하면 원 $x^2 + y^2 = 4$ (반지름 $2$) 위의 점 $\\mathrm{P}$까지의 거리의 최댓값과 최솟값은 각각 $M_k = r_k + 2$, $m_k = r_k - 2$이다.\n따라서\n$$M_k^2 + m_k^2 = (r_k + 2)^2 + (r_k - 2)^2 = 2r_k^2 + 8 = 2(x_k^2 + y_k^2) + 8$$\n양변을 $k=1$부터 $12$까지 더하면\n$$\\sum_{k=1}^{12} (M_k^2 + m_k^2) = 2\\left(\\sum_{k=1}^{12} x_k^2 + \\sum_{k=1}^{12} y_k^2\\right) + 8 \\times 12 = 2(60 + 35) + 96 = 286$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위 점까지의 최대·최소 거리 공식과 시그마 성질을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수적 제곱 합 전개와 시그마 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 2인 원 위 점까지의 최대·최소 거리 제곱합을 시그마로 계산하는 문항이다.",
    "level": "중상",
    "primaryMethod": "$M_k = r_k + 2$, $m_k = r_k - 2$에서 $M_k^2 + m_k^2 = 2r_k^2 + 8$을 얻어 시그마로 합산한다.",
    "decisiveStep": "$M_k^2 + m_k^2 = 2(x_k^2 + y_k^2) + 8$을 세워 $190 + 96 = 286$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호 Σ",
      "l4": "좌표와 거리의 합"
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
        "점",
        "시그마"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "시그마",
        "최댓값",
        "최솟값"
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
    "points": 5.6,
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
    "content": "다음은 $n \\ge 2$인 모든 자연수 $n$에 대하여 부등식\n$$\\frac{1}{n + 1} + \\frac{1}{n + 2} + \\cdots + \\frac{1}{2n} > \\frac{1}{2}$$\n이 성립함을 수학적 귀납법으로 증명한 것이다.\n\n(i) $n = 2$일 때, (좌변) $= \\dfrac{1}{3} + \\dfrac{1}{4} = \\dfrac{7}{12} > \\dfrac{1}{2}$이므로 성립한다.\n(ii) $n = k$ ($k \\ge 2$)일 때 성립한다고 가정하고 $a_k = \\dfrac{1}{k+1} + \\cdots + \\dfrac{1}{2k} > \\dfrac{1}{2}$이라 하자.\n$n = k + 1$일 때,\n$$a_{k+1} = \\frac{1}{k+2} + \\cdots + \\frac{1}{2k+2} = a_k + \\frac{1}{2k+1} + \\frac{1}{2k+2} - \\text{(가)}$$\n$$= a_k + \\text{(나)} > \\frac{1}{2}$$\n이므로 $n = k + 1$일 때도 성립한다.\n\n위의 과정에서 (가), (나)에 알맞은 것은?",
    "choices": [
      "(가): $\\dfrac{1}{k+1}$, (나): $\\dfrac{1}{(2k+1)(2k+2)}$",
      "(가): $\\dfrac{1}{k+1}$, (나): $\\dfrac{1}{(2k+1)(2k+3)}$",
      "(가): $\\dfrac{1}{k}$, (나): $\\dfrac{1}{(2k+1)(2k+2)}$",
      "(가): $\\dfrac{1}{k+1}$, (나): $\\dfrac{2}{(2k+1)(2k+2)}$",
      "(가): $\\dfrac{1}{2k+1}$, (나): $\\dfrac{1}{(2k+1)(2k+2)}$"
    ],
    "answer": "①",
    "solution": "$a_{k+1}$은 $a_k$에서 첫 항 $\\dfrac{1}{k+1}$이 빠지고 $\\dfrac{1}{2k+1}$, $\\dfrac{1}{2k+2}$가 추가된 식이므로 (가)는 $\\dfrac{1}{k+1}$이다.\n또한\n$$\\frac{1}{2k+1} + \\frac{1}{2k+2} - \\frac{1}{k+1} = \\frac{1}{2k+1} - \\frac{1}{2k+2} = \\frac{1}{(2k+1)(2k+2)}$$\n이므로 (나)는 $\\dfrac{1}{(2k+1)(2k+2)}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조화수열 부분합 부등식의 수학적 귀납법 빈칸 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리식 차분 정리만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조화급수 형태 부등식의 귀납법 증명에서 항 차분 식을 추론하는 발전형 문항이다.",
    "level": "상",
    "primaryMethod": "$a_{k+1} - a_k$의 항 변화를 추적해 (가)를 구하고 통분해 (나)를 도출한다.",
    "decisiveStep": "$\\frac{1}{2k+2} - \\frac{1}{k+1} = -\\frac{1}{2k+2}$로 단순화해 $\\frac{1}{(2k+1)(2k+2)}$를 얻는 단계",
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
        "복원"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 5.8,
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
      "삼각형의 넓이",
      "코사인법칙"
    ],
    "content": "그림과 같이 $\\overline{\\mathrm{AB}} = 5$, $\\overline{\\mathrm{AC}} = 7$인 삼각형 $\\mathrm{ABC}$의 내부의 한 점 $\\mathrm{P}$에서 세 변 $\\mathrm{BC}, \\mathrm{CA}, \\mathrm{AB}$에 내린 수선의 발을 각각 $\\mathrm{D}, \\mathrm{E}, \\mathrm{F}$라 하자. $\\sin A \\cdot \\sin(B + C) = \\dfrac{16}{25}$이고 $\\overline{\\mathrm{PD}} = 2\\sqrt{2}$, $\\overline{\\mathrm{PE}} = \\dfrac{6}{7}$일 때, 삼각형 $\\mathrm{EFP}$의 넓이는 $\\dfrac{q}{p}$이다. 서로소인 두 자연수 $p, q$에 대하여 $p + q$의 값은?",
    "choices": [
      "$231$",
      "$235$",
      "$239$",
      "$243$",
      "$247$"
    ],
    "answer": "⑤",
    "solution": "$B + C = \\pi - A$이므로 $\\sin A \\cdot \\sin(B + C) = \\sin^2 A = \\dfrac{16}{25}$에서 $\\sin A = \\dfrac{4}{5}$이다.\n만약 $A$가 둔각이면 $\\cos A = -\\dfrac{3}{5}$이고 $\\overline{\\mathrm{BC}}^2 = 25 + 49 + 42 = 116$이 되어 $\\triangle \\mathrm{PBC} = \\dfrac{1}{2}\\sqrt{116} \\cdot 2\\sqrt{2} = 2\\sqrt{58} > 14 = \\triangle \\mathrm{ABC}$이므로 모순이다.\n따라서 $A$는 예각($\\cos A = \\dfrac{3}{5}$)이고 $\\overline{\\mathrm{BC}}^2 = 25 + 49 - 42 = 32$, 즉 $\\overline{\\mathrm{BC}} = 4\\sqrt{2}$이다.\n전체 넓이 $\\triangle \\mathrm{ABC} = \\dfrac{1}{2} \\cdot 5 \\cdot 7 \\cdot \\dfrac{4}{5} = 14$, $\\triangle \\mathrm{PBC} = \\dfrac{1}{2} \\cdot 4\\sqrt{2} \\cdot 2\\sqrt{2} = 8$, $\\triangle \\mathrm{PAC} = \\dfrac{1}{2} \\cdot 7 \\cdot \\dfrac{6}{7} = 3$이므로 $\\triangle \\mathrm{PAB} = 14 - 8 - 3 = 3$이다.\n그러므로 $\\dfrac{1}{2} \\cdot 5 \\cdot \\overline{\\mathrm{PF}} = 3 \\implies \\overline{\\mathrm{PF}} = \\dfrac{6}{5}$이다.\n사각형 $\\mathrm{AFPE}$에서 $\\angle \\mathrm{AEP} = \\angle \\mathrm{AFP} = 90^\\circ$이므로 $\\angle \\mathrm{EPF} = \\pi - A$이고 $\\sin(\\angle \\mathrm{EPF}) = \\sin A = \\dfrac{4}{5}$이다.\n따라서 $\\triangle \\mathrm{EFP}$의 넓이는 $\\dfrac{1}{2} \\cdot \\dfrac{6}{7} \\cdot \\dfrac{6}{5} \\cdot \\dfrac{4}{5} = \\dfrac{72}{175}$이므로 $p + q = 175 + 72 = 247$이다.",
    "image": "assets/images/23_금당고_1학기_기말_고2_수학I_유사2/q15-problem.svg",
    "imageAlt": "삼각형 ABC 안의 점 P에서 각 변에 내린 수선 PD, PE, PF와 발 D, E, F를 나타낸 그림.",
    "imageCaption": "삼각형 ABC의 내부 점 P와 세 변에 내린 수선의 발 D, E, F를 나타낸다.",
    "imageSizeOverride": "tall",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_금당고_1학기_기말_고2_수학I_유사2/q15-problem.plan.json",

    "questionPlan": {
      "status": "ADD",
      "reason": "삼각형 ABC 내부 점 P에서 세 변에 내린 수선의 발 D, E, F와 △EFP의 배치가 필요하다.",
      "geometry": {
        "type": "triangle_pedal_point",
        "AB": 5,
        "AC": 7,
        "pedal_triangle": "DEF"
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "사각형 AFPE에서 ∠EPF = π - A 관계를 표시하는 보조 도해가 풀이에 유익하다.",
      "geometry": {
        "type": "quad_AFPE_angles",
        "angleA": "A",
        "angleEPF": "pi-A"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 내부 점의 수선 길이와 넓이 분할, 예각/둔각 판별을 결합한 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "넓이 분할로 $\\overline{\\mathrm{PF}} = \\frac{6}{5}$을 구한 뒤 내접 사각형 $\\mathrm{AFPE}$의 대각 합으로 $\\triangle \\mathrm{EFP}$ 넓이를 계산한다.",
    "decisiveStep": "둔각 $A$ 경우 모순을 배제하고 $\\triangle \\mathrm{PAB}=3$에서 $\\overline{\\mathrm{PF}}=\\frac{6}{5}$를 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "수선의 발과 넓이 분할"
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
        "수선",
        "길이"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "삼각형넓이공식",
        "코사인법칙"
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
    "points": 6.0,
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
      "산술기하평균"
    ],
    "content": "그림과 같이 반지름의 길이가 $15$인 원 $\\mathrm{O}$에 내접하는 삼각형 $\\mathrm{ABC}$에 대하여 $a = 18$일 때, $bc$의 최댓값은? (단, $a = \\overline{\\mathrm{BC}}$, $b = \\overline{\\mathrm{CA}}$, $c = \\overline{\\mathrm{AB}}$이다.)",
    "choices": [
      "$780$",
      "$810$",
      "$840$",
      "$870$",
      "$900$"
    ],
    "answer": "②",
    "solution": "사인법칙에 의하여 $\\sin A = \\dfrac{a}{2R} = \\dfrac{18}{30} = \\dfrac{3}{5}$이다.\n코사인법칙과 산술·기하 평균의 관계에 의하여\n$$18^2 = b^2 + c^2 - 2bc\\cos A \\ge 2bc - 2bc\\cos A = 2bc(1 - \\cos A)$$\n즉, $bc \\le \\dfrac{324}{2(1 - \\cos A)} = \\dfrac{162}{1 - \\cos A}$이다.\n$\\sin A = \\dfrac{3}{5}$일 때 $\\cos A = \\pm\\dfrac{4}{5}$이며, $bc$가 최대가 되려면 분모 $1 - \\cos A$가 최소인 $\\cos A = \\dfrac{4}{5}$이어야 한다.\n두 등호 조건이 동시에 가능한지도 확인한다.\n점 $A$를 큰 호 $BC$의 중점으로 잡으면 $AB=AC$, 즉 $b=c$이다.\n이때 $\\angle A$는 작은 호 $BC$를 보는 예각이므로 $\\cos A=4/5$이다.\n따라서 산술·기하 평균의 등호와 $\\cos A=4/5$가 동시에 성립한다.\n그러므로 $bc$의 최댓값은 $\\dfrac{162}{1 - \\frac{4}{5}} = 162 \\times 5 = 810$이다.",
    "image": "assets/images/23_금당고_1학기_기말_고2_수학I_유사2/q16-problem.svg",
    "imageAlt": "원 O 위의 삼각형 ABC, 반지름 OA와 고정된 변 BC를 나타낸 개략도.",
    "imageCaption": "반지름 15인 원과 길이 18인 현 BC를 가진 내접삼각형의 대표 배치. A의 위치는 최대 조건을 표시하지 않는다.",
    "imageSizeOverride": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_금당고_1학기_기말_고2_수학I_유사2/q16-problem.plan.json",

    "questionPlan": {
      "status": "ADD",
      "reason": "반지름 15인 원 O에 내접하는 삼각형 ABC와 변 a=18을 표시하는 도형이 필요하다.",
      "geometry": {
        "type": "circle_inscribed_triangle_side",
        "R": 15,
        "a": 18
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙과 산술·기하 평균 부등식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인법칙과 산술·기하 평균으로 내접삼각형의 두 변의 곱 최댓값을 구하는 문항이다.",
    "level": "중상",
    "primaryMethod": "사인법칙으로 $\\sin A=\\frac{3}{5}$을 구하고 코사인법칙에 산술·기하 평균을 적용해 $bc$ 최댓값을 구한다.",
    "decisiveStep": "$\\cos A = \\frac{4}{5}$일 때 $1 - \\cos A = \\frac{1}{5}$이 최소가 되어 $bc \\le 810$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "곱의 최댓값"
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
        "반지름",
        "길이"
      ],
      "goal": [
        "최댓값"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 8.0,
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
      "점화식",
      "절댓값"
    ],
    "content": "<서술형 1> 첫째항이 $1$인 수열 $\\{a_n\\}$이 다음 조건을 만족시킨다.\n\n(가) $\\displaystyle\\sum_{k=1}^{41} a_k = 851$\n(나) 모든 자연수 $n$에 대하여 $|a_{n+1}| + |a_n| = 2n + 1$이다.\n(다) $a_k < 0$인 자연수 $k$는 단 $1$개 존재한다.\n\n이때 $\\displaystyle\\sum_{k=1}^{10} a_k$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$45$",
    "solution": "$b_n = |a_n|$이라 두면 $b_1 = 1$이고 $b_{n+1} = 2n + 1 - b_n$이다.\n$b_2 = 3 - 1 = 2$, $b_3 = 5 - 2 = 3, \\cdots$이므로 모든 자연수 $n$에 대하여 $|a_n| = n$, 즉 $a_n = \\pm n$이다.\n모든 항이 양수라면 합은 $\\displaystyle\\sum_{k=1}^{41} k = \\frac{41 \\times 42}{2} = 861$이다.\n조건 (가)의 합 $851$과의 차이는 $861 - 851 = 10$이므로 음수 항들의 절댓값의 합은 $\\dfrac{10}{2} = 5$이다.\n조건 (다)에 의해 음수인 항이 단 $1$개이므로 $a_5 = -5$이고 나머지 항은 모두 양수이다.\n따라서\n$$\\sum_{k=1}^{10} a_k = \\sum_{k=1}^{10} k - 2 \\times 5 = 55 - 10 = 45$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 점화식과 총합 조건으로 음수 항의 위치를 역산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "귀납적 추론과 차액 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 점화식과 총합으로부터 음수 항을 확정해 부분합을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$|a_n|=n$을 추론한 뒤 전체 양수 합 $861$과 실제 합 $851$의 차에서 $a_5 = -5$를 확정한다.",
    "decisiveStep": "총합 차이 $10$의 절반인 $5$가 유일한 음수 항의 크기임을 파악하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부호 추론"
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
        "귀납적정의"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "귀납적정의",
        "시그마"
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
    "points": 12.0,
    "questionType": "서술형",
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
      "부채꼴",
      "내접원",
      "삼각형의 넓이"
    ],
    "content": "<서술형 2> $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}} = 1$이고 $\\angle \\mathrm{AOB} = \\theta$ $\\left(0 < \\theta < \\dfrac{\\pi}{2}\\right)$인 부채꼴 $\\mathrm{AOB}$에 대하여 부채꼴 내부에 놓이고 선분 $\\mathrm{OA}$, 선분 $\\mathrm{OB}$ 및 호 $\\mathrm{AB}$에 각각 접하는 원을 $C$라 하자. 점 $\\mathrm{A}$에서 선분 $\\mathrm{OB}$에 내린 수선의 발을 $\\mathrm{H}$라 하고, 선분 $\\mathrm{OA}$와 원 $C$가 만나는 점을 $\\mathrm{P}$라 하자. $\\cos\\theta = \\dfrac{7}{25}$일 때, 삼각형 $\\mathrm{OPH}$의 넓이를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{42}{625}$",
    "solution": "$\\cos\\theta = \\dfrac{7}{25}$이고 $0 < \\theta < \\dfrac{\\pi}{2}$이므로 $\\sin\\theta = \\dfrac{24}{25}$이다.\n이등변삼각형 $\\triangle \\mathrm{OAB}$에서 코사인법칙에 의하여\n$$\\overline{\\mathrm{AB}}^2 = 1^2 + 1^2 - 2 \\cdot 1 \\cdot 1 \\cdot \\frac{7}{25} = \\frac{36}{25} \\implies \\overline{\\mathrm{AB}} = \\frac{6}{5}$$\n선분 $\\mathrm{AB}$의 중점을 $\\mathrm{M}$이라 하면 원 $C$의 중심은 각의 이등분선 $\\mathrm{OM}$ 위에 있고 $\\overline{\\mathrm{AM}} = \\dfrac{3}{5}$, $\\overline{\\mathrm{OM}} = \\sqrt{1 - \\left(\\dfrac{3}{5}\\right)^2} = \\dfrac{4}{5}$이다.\n원 $C$의 중심을 $\\mathrm{C}$, 반지름을 $r$이라 하면 $\\overline{\\mathrm{OC}} = 1 - r$이고 $\\triangle \\mathrm{OCP} \\sim \\triangle \\mathrm{OAM}$이므로\n$$\\frac{r}{1 - r} = \\frac{\\overline{\\mathrm{AM}}}{\\overline{\\mathrm{OA}}} = \\frac{3}{5} \\implies 5r = 3 - 3r \\implies r = \\frac{3}{8}$$\n따라서 $\\overline{\\mathrm{OC}} = 1 - \\dfrac{3}{8} = \\dfrac{5}{8}$이고, $\\overline{\\mathrm{OP}} = \\overline{\\mathrm{OC}} \\cdot \\dfrac{\\overline{\\mathrm{OM}}}{\\overline{\\mathrm{OA}}} = \\dfrac{5}{8} \\cdot \\dfrac{4}{5} = \\dfrac{1}{2}$이다.\n또한 $\\overline{\\mathrm{OH}} = \\overline{\\mathrm{OA}}\\cos\\theta = \\dfrac{7}{25}$이므로 구하는 삼각형 $\\mathrm{OPH}$의 넓이는\n$$S = \\frac{1}{2} \\cdot \\overline{\\mathrm{OP}} \\cdot \\overline{\\mathrm{OH}} \\cdot \\sin\\theta = \\frac{1}{2} \\cdot \\frac{1}{2} \\cdot \\frac{7}{25} \\cdot \\frac{24}{25} = \\frac{42}{625}$$",
    "questionPlan": {
      "status": "ADD",
      "reason": "부채꼴 OAB에 내접하는 원 C와 수선의 발 H, 접점 P의 정밀 기하 배치가 필요하다.",
      "geometry": {
        "type": "sector_inscribed_circle",
        "radius": 1,
        "cos_theta": "7/25",
        "points": [
          "O",
          "A",
          "B",
          "C",
          "P",
          "H"
        ]
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "각의 이등분선 OM과 닮음 직각삼각형 OCP ~ OAM을 표시하는 보조 도해가 풀이에 유익하다.",
      "geometry": {
        "type": "bisector_similarity",
        "triangles": [
          "OCP",
          "OAM"
        ]
      }
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 내접원의 반지름과 접점 거리를 닮음과 코사인법칙으로 구해 넓이를 계산하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "이등변삼각형 $\\triangle \\mathrm{OAB}$의 밑변 중점 $\\mathrm{M}$으로 닮음비 $\\frac{3}{5}$를 구해 $\\overline{\\mathrm{OP}} = \\frac{1}{2}$을 찾은 뒤 $\\triangle \\mathrm{OPH}$ 넓이를 계산한다.",
    "decisiveStep": "반각 공식 대신 $\\triangle \\mathrm{OCP} \\sim \\triangle \\mathrm{OAM}$ 닮음비 $\\frac{3}{5}$로 $r = \\frac{3}{8}$과 $\\overline{\\mathrm{OP}} = \\frac{1}{2}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이와 코사인법칙",
      "l4": "부채꼴 내접원"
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
        "부채꼴",
        "원",
        "수선",
        "길이"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "코사인법칙",
        "닮음",
        "삼각형넓이공식"
      ],
      "condition": [
        "내접"
      ]
    },
    "hold": ""
  }
];
