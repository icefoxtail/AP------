window.examTitle = "26_삼산중_2학기_중간_중3_유사2";
window.examDisplayTitle = "26_삼산중_2학기_중간_중3_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형에서 두 예각의 삼각비",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "삼각비의 뜻"
    ],
    "content": "1. 그림과 같이 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 13$, $\\overline{\\mathrm{AB}} = 5$일 때, 다음 중 옳지 않은 것은? (3점)",
    "choices": [
      "① $\\tan A = \\dfrac{12}{5}$",
      "② $\\sin C = \\dfrac{5}{13}$",
      "③ $\\sin A = \\dfrac{12}{13}$",
      "④ $\\tan C = \\dfrac{12}{5}$",
      "⑤ $\\cos A = \\dfrac{5}{13}$"
    ],
    "answer": "④",
    "solution": "피타고라스 정리에 의해 $\\overline{\\mathrm{BC}} = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$이다.\n• $\\sin A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{12}{13}$ (참)\n• $\\cos A = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\dfrac{5}{13}$ (참)\n• $\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{12}{5}$ (참)\n• $\\sin C = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\dfrac{5}{13}$ (참)\n• $\\tan C = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{BC}}} = \\dfrac{5}{12}$이므로 $\\tan C = \\dfrac{12}{5}$는 옳지 않다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "각B=90도, 빗변 AC=13, AB=5인 직각삼각형 ABC 작도 엔진 연동 대기",
      "diagramType": "right_triangle_abc",
      "elements": [
        "직각삼각형 ABC",
        "직각 기호 B",
        "AC=13",
        "AB=5"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리로 나머지 한 변을 구한 뒤 두 예각의 삼각비 값을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=12$를 구하고 각 $A$와 각 $C$의 대변·인접변을 구분해 삼각비를 확인한다.",
    "decisiveStep": "$\\tan C$의 밑변이 $\\overline{\\mathrm{BC}}=12$, 높이가 $\\overline{\\mathrm{AB}}=5$임을 구분하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "직각삼각형의 삼각비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "5-12-13 직각삼각형으로 수치를 바꾸고 옳지 않은 것 찾기로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          "직각삼각형 ABC",
          "각B=90도",
          "AC=13, AB=5"
        ],
        "condition": [
          "옳지 않은 것"
        ],
        "goal": [
          "거짓인 삼각비"
        ],
        "method": [
          "피타고라스 정리 후 삼각비 정의"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q01-problem.svg",
    "imageAlt": "직각이 B인 삼각형 ABC. 주어진 AB=5, AC=13만 표시한다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q01-solution.svg",
    "solutionImageCaption": "A와 C에서 바라보는 맞은편 변이 다르다."
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각의 삼각비 혼합 계산",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비"
    ],
    "content": "2. $(\\sqrt{2}\\sin 45^\\circ + \\tan 60^\\circ)(2\\sin 60^\\circ - \\tan 45^\\circ)$의 값은? (3점)",
    "choices": [
      "① $0$",
      "② $4$",
      "③ $1$",
      "④ $2$",
      "⑤ $-2$"
    ],
    "answer": "④",
    "solution": "$\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\tan 60^\\circ = \\sqrt{3}$, $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\tan 45^\\circ = 1$을 대입하면\n$$\\left(\\sqrt{2} \\times \\dfrac{\\sqrt{2}}{2} + \\sqrt{3}\\right)\\left(2 \\times \\dfrac{\\sqrt{3}}{2} - 1\\right) = (1 + \\sqrt{3})(\\sqrt{3} - 1)$$\n$$= (\\sqrt{3})^2 - 1^2 = 3 - 1 = 2$$\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각의 삼각비 값을 대입해 합차 공식으로 식을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "특수각 삼각비 값을 대입하고 $(1+\\sqrt{3})(\\sqrt{3}-1)$에 합차 공식을 적용한다.",
    "decisiveStep": "$\\sqrt{2} \\cdot \\frac{\\sqrt{2}}{2}=1$과 $2 \\cdot \\frac{\\sqrt{3}}{2}=\\sqrt{3}$을 정리하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "삼각비 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "특수각 조합을 새로 구성해 합차 공식이 적용되도록 설계했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          "특수각 삼각비 식"
        ],
        "condition": [],
        "goal": [
          "식의 값"
        ],
        "method": [
          "특수각 대입 및 합차 공식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_PROPERTY",
    "conceptClusterKey": "원의 성질과 현의 길이",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 길이"
    ],
    "content": "3. 넓이가 $100\\pi\\text{ cm}^2$인 원 $\\mathrm{O}$에서 원의 중심 $\\mathrm{O}$로부터 현 $\\mathrm{AB}$까지의 거리가 $6\\text{ cm}$일 때, 현 $\\mathrm{AB}$의 길이는? (3점)",
    "choices": [
      "① $14\\text{ cm}$",
      "② $8\\text{ cm}$",
      "③ $16\\text{ cm}$",
      "④ $12\\text{ cm}$",
      "⑤ $18\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이를 $r\\text{ cm}$라 하면 $\\pi r^2 = 100\\pi \\implies r = 10$이다.\n원의 중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{OM}} = 6\\text{ cm}$이고, $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{BM}}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{AM}} = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8(\\text{cm})$이다.\n따라서 현 $\\mathrm{AB}$의 길이는 $2 \\times 8 = 16\\text{ cm}$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 넓이로 반지름을 구한 뒤 중심에서 현에 내린 수선의 성질로 현의 길이를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\pi r^2 = 100\\pi$에서 $r=10$을 구하고 직각삼각형 $\\mathrm{OAM}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "현의 절반 길이 $8\\text{ cm}$를 $2$배하여 전체 현 $\\mathrm{AB}$의 길이를 구하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "현의 수직이등분",
      "l4": "현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "현의 길이에서 둘레를 구하던 문제를 넓이로부터 현의 길이를 역추적하도록 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          "원 O 넓이 100pi",
          "중심-현 거리 6cm"
        ],
        "condition": [],
        "goal": [
          "현 AB의 길이"
        ],
        "method": [
          "반지름 구하기 후 피타고라스 정리"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q03-problem.svg",
    "imageAlt": "원 O 안의 현 AB와 중심에서 이 현에 내린 길이 6의 수선을 나타낸다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q3-solution.svg"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "한 삼각비가 주어질 때 다른 예각의 삼각비",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "삼각비의 뜻"
    ],
    "content": "4. $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\cos A = \\dfrac{2}{5}$일 때, $\\tan B$의 값은? (4점)",
    "choices": [
      "① $\\dfrac{\\sqrt{21}}{2}$",
      "② $\\dfrac{5\\sqrt{21}}{21}$",
      "③ $\\dfrac{\\sqrt{21}}{5}$",
      "④ $\\dfrac{2\\sqrt{21}}{21}$",
      "⑤ $\\dfrac{2}{5}$"
    ],
    "answer": "④",
    "solution": "$\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\cos A = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{2}{5}$이므로 $\\overline{\\mathrm{AC}} = 2k$, $\\overline{\\mathrm{AB}} = 5k$($k > 0$)로 놓을 수 있다.\n피타고라스 정리에 의해 $\\overline{\\mathrm{BC}} = \\sqrt{(5k)^2 - (2k)^2} = \\sqrt{21}k$이다.\n따라서 $\\tan B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\dfrac{2k}{\\sqrt{21}k} = \\dfrac{2}{\\sqrt{21}} = \\dfrac{2\\sqrt{21}}{21}$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos A의 값으로 직각삼각형 세 변의 비를 구해 tan B를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{AC}}=2k, \\overline{\\mathrm{AB}}=5k$로 놓고 $\\overline{\\mathrm{BC}}=\\sqrt{21}k$를 구해 $\\tan B$를 구한다.",
    "decisiveStep": "각 $B$의 대변이 $\\overline{\\mathrm{AC}}$, 밑변이 $\\overline{\\mathrm{BC}}$임을 구분하고 유리화하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "삼각비 사이의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "주어진 삼각비를 cos A로, 구하는 삼각비를 tan B로 바꾸어 유리화를 포함시켰다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          "각C=90도",
          "cos A = 2/5"
        ],
        "condition": [],
        "goal": [
          "tan B"
        ],
        "method": [
          "변의 비 설정 후 피타고라스 정리"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q04-solution.svg",
    "solutionImageCaption": "빗변과 두 직각변의 상대 비"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비의 표를 이용한 변의 길이 계산",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "삼각비의 표"
    ],
    "content": "5. $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 5$, $\\angle\\mathrm{A} = 35^\\circ$일 때, 아래 삼각비의 표를 이용하여 $\\overline{\\mathrm{AC}} - \\overline{\\mathrm{BC}}$의 값을 구하면? (4점)\n\n• $35^\\circ$: $\\sin 35^\\circ = 0.5736$, $\\cos 35^\\circ = 0.8192$, $\\tan 35^\\circ = 0.7002$",
    "choices": [
      "① $6.9640$",
      "② $1.1480$",
      "③ $1.4122$",
      "④ $0.2456$",
      "⑤ $1.2280$"
    ],
    "answer": "⑤",
    "solution": "$\\angle\\mathrm{C} = 90^\\circ$이고 빗변의 길이가 $\\overline{\\mathrm{AB}} = 5$이므로\n$$\\overline{\\mathrm{AC}} = 5\\cos 35^\\circ = 5 \\times 0.8192 = 4.0960$$\n$$\\overline{\\mathrm{BC}} = 5\\sin 35^\\circ = 5 \\times 0.5736 = 2.8680$$\n따라서 $\\overline{\\mathrm{AC}} - \\overline{\\mathrm{BC}} = 4.0960 - 2.8680 = 1.2280$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각비의 표에서 sin, cos 값을 읽어 두 직각변의 길이의 차를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\overline{\\mathrm{AC}} = 5\\cos 35^\\circ$, $\\overline{\\mathrm{BC}} = 5\\sin 35^\\circ$를 각각 계산해 뺀다.",
    "decisiveStep": "발문에 제시된 삼각비의 표 값을 정확히 대응시켜 곱하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 표",
      "l4": "표를 이용한 길이 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "35도 표 값을 발문에 직접 제시하고 목표를 두 변의 차로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          "각C=90도, AB=5, 각A=35도",
          "삼각비의 표"
        ],
        "condition": [],
        "goal": [
          "AC - BC"
        ],
        "method": [
          "표 값 대입 후 계산"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q05-problem.svg",
    "imageAlt": "주어진 각과 빗변을 가진 직각삼각형. 빗변 5와 각 A=35도, 직각 C만 표시한다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q05-solution.svg",
    "solutionImageCaption": "표에서 얻은 두 직각변의 차"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 직각삼각형으로 이루어진 사각형의 넓이",
    "category": "삼각비 활용",
    "tags": [
      "삼각비",
      "도형의 넓이"
    ],
    "content": "6. 사각형 $\\mathrm{ABCD}$에서 $\\angle\\mathrm{A} = 60^\\circ$, $\\angle\\mathrm{C} = 30^\\circ$, $\\angle\\mathrm{ABD} = \\angle\\mathrm{BDC} = 90^\\circ$이고 $\\overline{\\mathrm{DC}} = 3$일 때, $\\square\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "① $2\\sqrt{3}$",
      "② $\\sqrt{3}$",
      "③ $3\\sqrt{3}$",
      "④ $\\dfrac{3\\sqrt{3}}{2}$",
      "⑤ $4\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{BDC}$에서 $\\angle\\mathrm{BDC} = 90^\\circ$, $\\angle\\mathrm{C} = 30^\\circ$, $\\overline{\\mathrm{DC}} = 3$이므로\n$$\\overline{\\mathrm{BD}} = \\overline{\\mathrm{DC}}\\tan 30^\\circ = 3 \\times \\dfrac{\\sqrt{3}}{3} = \\sqrt{3}$$\n직각삼각형 $\\mathrm{ABD}$에서 $\\angle\\mathrm{ABD} = 90^\\circ$, $\\angle\\mathrm{A} = 60^\\circ$이므로\n$$\\overline{\\mathrm{AB}} = \\dfrac{\\overline{\\mathrm{BD}}}{\\tan 60^\\circ} = \\dfrac{\\sqrt{3}}{\\sqrt{3}} = 1$$\n따라서 $\\square\\mathrm{ABCD}$의 넓이는\n$$\\triangle\\mathrm{ABD} + \\triangle\\mathrm{BDC} = \\dfrac{1}{2} \\times 1 \\times \\sqrt{3} + \\dfrac{1}{2} \\times 3 \\times \\sqrt{3} = 2\\sqrt{3}$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "각ABD=각BDC=90도, 각A=60도, 각C=30도, DC=3인 사각형 ABCD 작도 엔진 연동 대기",
      "diagramType": "quad_two_right_triangles",
      "elements": [
        "직각삼각형 ABD",
        "직각삼각형 BDC",
        "DC=3"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통변 BD를 기준으로 두 직각삼각형의 변의 길이를 삼각비로 구해 넓이를 합하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{BD}}=\\sqrt{3}$을 먼저 구한 뒤 $\\triangle\\mathrm{ABD}$에서 $\\overline{\\mathrm{AB}}=1$을 구한다.",
    "decisiveStep": "$\\triangle\\mathrm{BDC}$에서 $\\overline{\\mathrm{BD}}$를 구해 $\\triangle\\mathrm{ABD}$로 연결하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "길이와 넓이",
      "l4": "사각형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "특수각 30도, 60도 조합과 변 DC=3으로 바꾸어 깔끔한 넓이 2sqrt(3)을 얻도록 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          "각A=60도, 각C=30도",
          "각ABD=각BDC=90도",
          "DC=3"
        ],
        "condition": [],
        "goal": [
          "사각형 ABCD 넓이"
        ],
        "method": [
          "직각삼각형 삼각비 연쇄 적용"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q06-problem.svg",
    "imageAlt": "두 직각을 가진 사각형과 두 주어진 각. 주어진 각 60도와 30도 및 DC=3만 표기한다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q06-solution.svg",
    "solutionImageCaption": "공통 높이 BD의 두 직각삼각형"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비의 성질과 값의 크기 비교",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "삼각비의 성질"
    ],
    "content": "7. 다음 삼각비의 성질에 대한 설명 중 옳지 않은 것은? (4점)",
    "choices": [
      "① $\\sin 0^\\circ + \\cos 90^\\circ = 0$이다.",
      "② $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\sin A = \\sin B$가 항상 성립한다.",
      "③ $0^\\circ < x < 90^\\circ$일 때, $x$의 값이 커지면 $\\cos x$의 값은 작아진다.",
      "④ $\\tan 45^\\circ = \\sin 90^\\circ$이다.",
      "⑤ $0^\\circ < x < 45^\\circ$일 때, $\\sin x < \\cos x$이다."
    ],
    "answer": "②",
    "solution": "• $\\sin 0^\\circ = 0$, $\\cos 90^\\circ = 0$이므로 합은 $0$이다. (참)\n• $0^\\circ < x < 90^\\circ$에서 $x$가 커지면 $\\cos x$의 값은 $1$에서 $0$으로 작아진다. (참)\n• $0^\\circ < x < 45^\\circ$에서는 $\\sin x < \\cos x$가 성립한다. (참)\n• $\\tan 45^\\circ = 1$, $\\sin 90^\\circ = 1$이므로 같다. (참)\n• $\\sin A = \\sin B$는 $\\angle A = \\angle B = 45^\\circ$일 때만 성립하며 항상 성립하지 않는다. (거짓)\n따라서 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0도~90도 사이 삼각비의 값과 증감 성질 중 거짓인 진술을 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "특수각 값과 예각에서의 증감·대소 관계를 바탕으로 거짓인 명제를 찾는다.",
    "decisiveStep": "$\\sin A = \\sin B$는 $\\angle A=45^\\circ$일 때만 성립함을 반례로 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "예각의 삼각비",
      "l4": "삼각비의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "옳은 것 고르기에서 옳지 않은 것 고르기로 전환하고 5개 진술을 새로 작성했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          "삼각비 성질 5개"
        ],
        "condition": [
          "옳지 않은 것"
        ],
        "goal": [
          "거짓인 진술"
        ],
        "method": [
          "삼각비 성질 판별"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형의 변의 길이를 삼각비로 나타내기",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "삼각비와 변의 길이"
    ],
    "content": "8. 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$, $\\angle\\mathrm{A} = a^\\circ$이고 $\\overline{\\mathrm{AC}} = \\sqrt{7}$이다. (단, $a \\ne 45$) 이때 $\\overline{\\mathrm{BC}}$의 길이를 삼각비로 나타낸 것은? (4점)",
    "choices": [
      "① $\\dfrac{\\sqrt{7}}{\\tan a^\\circ}$",
      "② $\\sqrt{7}\\tan a^\\circ$",
      "③ $\\sqrt{7}\\sin a^\\circ$",
      "④ $\\dfrac{\\sqrt{7}}{\\cos a^\\circ}$",
      "⑤ $\\sqrt{7}\\cos a^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = a^\\circ$에 대한 탄젠트의 정의에 의해\n$$\\tan a^\\circ = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{\\overline{\\mathrm{BC}}}{\\sqrt{7}}$$\n따라서 $\\overline{\\mathrm{BC}} = \\sqrt{7}\\tan a^\\circ$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "각C=90도, 각A=a도, AC=sqrt(7)인 직각삼각형 ABC 작도 엔진 연동 대기",
      "diagramType": "right_triangle_ac_given",
      "elements": [
        "직각삼각형 ABC",
        "AC=sqrt(7)",
        "각A=a도"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변 AC와 각 A가 주어졌을 때 높이 BC를 tan로 표현하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\tan a^\\circ = \\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}}$를 $\\overline{\\mathrm{BC}}$에 대하여 정리한다.",
    "decisiveStep": "주어진 변이 빗변이 아니라 밑변 $\\overline{\\mathrm{AC}}$이므로 $\\tan$를 사용함을 구분하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "변의 길이",
      "l4": "삼각비로 변 표현"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "주어진 변을 빗변에서 밑변 AC로 바꾸어 tan 표현을 묻도록 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          "각C=90도",
          "각A=a도",
          "AC=sqrt(7)"
        ],
        "condition": [
          "a != 45"
        ],
        "goal": [
          "BC의 길이 표현"
        ],
        "method": [
          "tan 정의 적용"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q08-problem.svg",
    "imageAlt": "각 a와 인접한 변 AC가 주어진 직각삼각형. 각 a를 임의 수치로 표시하지 않고 AC의 주어진 값만 표시한다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q08-solution.svg",
    "solutionImageCaption": "각 a의 대변과 인접변으로 탄젠트를 읽는다."
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "빛의 반사와 두 점 사이의 거리 활용",
    "category": "삼각비 활용",
    "tags": [
      "삼각비",
      "활용",
      "거리 구하기"
    ],
    "content": "9. 높이가 $6\\text{ m}$인 직사각형 모양의 전시 공간이 있다. 바닥의 $\\mathrm{A}$지점에서 바닥과 $30^\\circ$의 각도로 수직 벽면의 거울이 있는 $\\mathrm{B}$지점에 레이저 빛을 쏘았을 때, 빛이 거울에 반사되어 천장의 $\\mathrm{C}$지점에 닿았다. $\\mathrm{B}$지점의 바닥으로부터의 높이가 $4\\text{ m}$일 때, $\\mathrm{A}$지점과 $\\mathrm{C}$지점 사이의 거리는? (단, 입사각과 반사각의 크기는 같다.) (4점)",
    "choices": [
      "① $6\\text{ m}$",
      "② $8\\text{ m}$",
      "③ $2\\sqrt{3}\\text{ m}$",
      "④ $6\\sqrt{3}\\text{ m}$",
      "⑤ $4\\sqrt{3}\\text{ m}$"
    ],
    "answer": "⑤",
    "solution": "벽면과 바닥, 천장이 서로 수직이고 입사각과 반사각이 같으므로 빛이 천장과 이루는 각도 $30^\\circ$이다.\n• $\\mathrm{A}$지점에서 벽면까지의 수평거리는 $\\dfrac{4}{\\tan 30^\\circ} = 4\\sqrt{3}(\\text{m})$이다.\n• $\\mathrm{B}$지점에서 천장까지의 높이는 $6 - 4 = 2(\\text{m})$이므로 $\\mathrm{C}$지점에서 벽면까지의 수평거리는 $\\dfrac{2}{\\tan 30^\\circ} = 2\\sqrt{3}(\\text{m})$이다.\n따라서 $\\mathrm{A}$지점과 $\\mathrm{C}$지점 사이의 수평거리의 차는 $4\\sqrt{3} - 2\\sqrt{3} = 2\\sqrt{3}(\\text{m})$이고 수직 거리는 $6\\text{ m}$이다.\n그러므로 $\\overline{\\mathrm{AC}} = \\sqrt{(2\\sqrt{3})^2 + 6^2} = \\sqrt{12 + 36} = \\sqrt{48} = 4\\sqrt{3}(\\text{m})$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "높이 6m 직사각형 공간 내 바닥 A, 벽면 거울 B(높이 4m), 천장 C 빛 반사 경로 도식 엔진 연동 대기",
      "diagramType": "mirror_reflection_room",
      "elements": [
        "높이 6m 공간",
        "B(높이 4m)",
        "30도 입사·반사 경로"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빛의 반사 경로에서 삼각비로 두 수평거리를 구한 뒤 피타고라스 정리로 두 지점 거리를 구하는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "$\\mathrm{A, C}$에서 벽까지의 수평거리 $4\\sqrt{3}, 2\\sqrt{3}$의 차와 전체 높이 $6$으로 직각삼각형을 만든다.",
    "decisiveStep": "두 지점이 벽의 같은 쪽(공간 내부)에 있으므로 수평거리의 차 $2\\sqrt{3}$을 이용하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "거리 활용",
      "l4": "빛의 반사와 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TRIG_APPLICATION",
      "templateKey": null,
      "why": "공간 높이 6m, 거울 높이 4m로 수치를 새롭게 설계했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          "높이 6m",
          "거울 높이 4m",
          "각도 30도"
        ],
        "condition": [
          "입사각=반사각"
        ],
        "goal": [
          "AC의 거리"
        ],
        "method": [
          "삼각비로 수평거리 구하기 후 피타고라스 정리"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q09-problem.svg",
    "imageAlt": "바닥에서 벽에 반사되어 천장으로 향하는 레이저. 바닥, 벽, 천장과 두 경로를 표시하고 AC 값은 쓰지 않는다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q09-solution.svg",
    "solutionImageCaption": "반사 경로와 A에서 C로 잰 직선거리"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "삼각비를 이용한 꺾인 이동 거리 계산",
    "category": "삼각비 활용",
    "tags": [
      "삼각비",
      "활용",
      "이동 거리"
    ],
    "content": "10. 배구 선수가 지면으로부터 높이 $3.5\\text{ m}$인 $\\mathrm{A}$지점에서 스파이크한 공이 높이 $2\\text{ m}$인 네트의 상단 끝 $\\mathrm{D}$지점에 걸린 후, 꺾여서 바닥의 $\\mathrm{B}$지점에 떨어졌다. $\\mathrm{AD}$는 수평선과 $30^\\circ$의 각을 이루고, $\\mathrm{DB}$는 수평선과 $60^\\circ$의 각을 이룰 때, 공이 이동한 총거리는? (단, 공은 $\\mathrm{D}$에 닿기 전과 후 모두 직선으로 움직인다.) (4점)",
    "choices": [
      "① $\\left(2 + \\dfrac{4\\sqrt{3}}{3}\\right)\\text{ m}$",
      "② $(3 + 2\\sqrt{3})\\text{ m}$",
      "③ $(3 + 4\\sqrt{3})\\text{ m}$",
      "④ $\\left(3 + \\dfrac{4\\sqrt{3}}{3}\\right)\\text{ m}$",
      "⑤ $\\left(\\dfrac{3\\sqrt{3}}{2} + 4\\right)\\text{ m}$"
    ],
    "answer": "④",
    "solution": "$\\mathrm{A}$지점과 $\\mathrm{D}$지점의 높이 차는 $3.5 - 2 = 1.5(\\text{m})$이고 $\\mathrm{AD}$가 수평선과 $30^\\circ$를 이루므로\n$$\\overline{\\mathrm{AD}} = \\dfrac{1.5}{\\sin 30^\\circ} = \\dfrac{1.5}{\\frac{1}{2}} = 3(\\text{m})$$\n$\\mathrm{D}$지점의 높이는 $2\\text{ m}$이고 $\\mathrm{DB}$가 수평선과 $60^\\circ$를 이루므로\n$$\\overline{\\mathrm{DB}} = \\dfrac{2}{\\sin 60^\\circ} = \\dfrac{2}{\\frac{\\sqrt{3}}{2}} = \\dfrac{4}{\\sqrt{3}} = \\dfrac{4\\sqrt{3}}{3}(\\text{m})$$\n따라서 공이 이동한 총거리는 $\\left(3 + \\dfrac{4\\sqrt{3}}{3}\\right)\\text{ m}$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "배구공 A(3.5m)->네트 D(2m)->바닥 B의 30도·60도 직선 경로 도식 엔진 연동 대기",
      "diagramType": "volleyball_net_path",
      "elements": [
        "A(3.5m)",
        "네트 D(2m)",
        "바닥 B",
        "30도, 60도"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선 구간 AD와 DB의 길이를 삼각비 sin으로 각각 구해 더하는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{AD}}=\\frac{1.5}{\\sin 30^\\circ}$, $\\overline{\\mathrm{DB}}=\\frac{2}{\\sin 60^\\circ}$를 각각 구해 더한다.",
    "decisiveStep": "$\\frac{2}{\\sin 60^\\circ} = \\frac{4}{\\sqrt{3}} = \\frac{4\\sqrt{3}}{3}$으로 유리화하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "거리 활용",
      "l4": "직선 이동 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TRIG_APPLICATION",
      "templateKey": null,
      "why": "타점 높이 3.5m와 하강 각도 60도로 바꾸어 유리화가 포함되도록 설계했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          "A 높이 3.5m, D 높이 2m",
          "각 30도, 60도"
        ],
        "condition": [
          "직선 이동"
        ],
        "goal": [
          "AD + DB"
        ],
        "method": [
          "각 구간 sin 적용 후 합"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q10-problem.svg",
    "imageAlt": "한 번 꺾이는 공의 두 직선 경로. 문제에서 주어진 높이 3.5와 2, 두 경로 각도만 적는다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q10-solution.svg",
    "solutionImageCaption": "두 높이 차와 두 빗변의 길이"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각삼각형의 넓이와 나머지 한 변의 길이",
    "category": "삼각비 활용",
    "tags": [
      "삼각비",
      "삼각형의 넓이"
    ],
    "content": "11. $\\triangle\\mathrm{ABC}$의 넓이가 $6\\text{ cm}^2$이고 $\\overline{\\mathrm{AB}} = 4\\text{ cm}$, $\\angle\\mathrm{A} = 135^\\circ$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (4점)",
    "choices": [
      "① $\\sqrt{62}\\text{ cm}$",
      "② $\\sqrt{58}\\text{ cm}$",
      "③ $8\\text{ cm}$",
      "④ $\\sqrt{50}\\text{ cm}$",
      "⑤ $\\sqrt{46}\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "둔각삼각형의 넓이 공식에 의해\n$$6 = \\dfrac{1}{2} \\times 4 \\times \\overline{\\mathrm{AC}} \\times \\sin(180^\\circ - 135^\\circ) = 2 \\times \\overline{\\mathrm{AC}} \\times \\dfrac{\\sqrt{2}}{2} = \\sqrt{2}\\,\\overline{\\mathrm{AC}}$$\n따라서 $\\overline{\\mathrm{AC}} = \\dfrac{6}{\\sqrt{2}} = 3\\sqrt{2}(\\text{cm})$이다.\n꼭짓점 $\\mathrm{C}$에서 변 $\\mathrm{BA}$의 연장선에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\angle\\mathrm{CAH} = 180^\\circ - 135^\\circ = 45^\\circ$이므로\n$$\\overline{\\mathrm{AH}} = \\overline{\\mathrm{CH}} = 3\\sqrt{2} \\times \\dfrac{\\sqrt{2}}{2} = 3(\\text{cm})$$\n직각삼각형 $\\mathrm{BCH}$에서 $\\overline{\\mathrm{BH}} = 4 + 3 = 7(\\text{cm})$이므로\n$$\\overline{\\mathrm{BC}} = \\sqrt{7^2 + 3^2} = \\sqrt{49 + 9} = \\sqrt{58}(\\text{cm})$$\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각삼각형 넓이 공식으로 AC를 구한 뒤 연장선에 수선의 발을 내려 BC의 길이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "넓이 $6$으로 $\\overline{\\mathrm{AC}}=3\\sqrt{2}$를 구하고 수선의 발 $\\mathrm{H}$로 직각삼각형 $\\mathrm{BCH}$를 만든다.",
    "decisiveStep": "둔각 $135^\\circ$의 외각 $45^\\circ$를 이용해 $\\overline{\\mathrm{AH}}=\\overline{\\mathrm{CH}}=3$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "삼각형의 넓이",
      "l4": "둔각삼각형 넓이와 변"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "예각삼각형에서 둔각(135도) 삼각형으로 확장했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          "넓이 6",
          "AB=4, 각A=135도"
        ],
        "condition": [],
        "goal": [
          "BC의 길이"
        ],
        "method": [
          "넓이 공식 후 수선의 발 피타고라스"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q11-solution.svg",
    "solutionImageCaption": "둔각삼각형을 밑변의 연장선에서 직각삼각형으로 바꾼다."
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "평행사변형과 대각선이 나누는 넓이",
    "category": "삼각비 활용",
    "tags": [
      "삼각비",
      "평행사변형의 넓이"
    ],
    "content": "12. 그림과 같이 평행사변형 $\\mathrm{ABCD}$에서 두 대각선의 교점을 $\\mathrm{O}$라 하자. $\\angle\\mathrm{A} : \\angle\\mathrm{B} = 1 : 5$이고 $\\overline{\\mathrm{BC}} = 14\\text{ cm}$, $\\overline{\\mathrm{CD}} = 8\\text{ cm}$일 때, 색칠된 두 삼각형 $\\triangle\\mathrm{OAB}$와 $\\triangle\\mathrm{OCD}$의 넓이의 합은? (4점)",
    "choices": [
      "① $14\\text{ cm}^2$",
      "② $24\\text{ cm}^2$",
      "③ $28\\text{ cm}^2$",
      "④ $56\\text{ cm}^2$",
      "⑤ $28\\sqrt{3}\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "평행사변형에서 $\\angle\\mathrm{A} + \\angle\\mathrm{B} = 180^\\circ$이고 $\\angle\\mathrm{A} : \\angle\\mathrm{B} = 1 : 5$이므로 $\\angle\\mathrm{A} = 30^\\circ$이다.\n평행사변형 $\\mathrm{ABCD}$의 넓이는\n$$14 \\times 8 \\times \\sin 30^\\circ = 112 \\times \\dfrac{1}{2} = 56(\\text{cm}^2)$$\n평행사변형의 두 대각선은 넓이를 $4$등분하므로 $\\triangle\\mathrm{OAB}$와 $\\triangle\\mathrm{OCD}$의 넓이의 합은 전체 넓이의 $\\dfrac{1}{2}$이다.\n따라서 구하는 넓이의 합은 $\\dfrac{1}{2} \\times 56 = 28(\\text{cm}^2)$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "평행사변형 ABCD의 두 대각선 교점 O와 마주 보는 두 삼각형 OAB, OCD 음영 도식 엔진 연동 대기",
      "diagramType": "parallelogram_diagonals_shaded",
      "elements": [
        "평행사변형 ABCD",
        "대각선 교점 O",
        "OAB, OCD 음영"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이웃각의 비로 내각을 구해 평행사변형 넓이를 계산하고 대각선 분할 성질을 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\angle A=30^\\circ$를 구해 전체 넓이 $56$을 구한 뒤 $\\frac{1}{2}$배한다.",
    "decisiveStep": "색칠된 영역이 두 삼각형의 합(전체의 $\\frac{1}{2}$)임을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "사각형의 넓이",
      "l4": "평행사변형과 대각선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "각의 비를 1:5(30도)로 바꾸고 마주 보는 두 삼각형 넓이의 합을 구하게 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          "평행사변형 ABCD",
          "각A:각B=1:5",
          "BC=14, CD=8"
        ],
        "condition": [
          "O는 대각선 교점"
        ],
        "goal": [
          "OAB+OCD 넓이"
        ],
        "method": [
          "평행사변형 넓이의 1/2"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q12-problem.svg",
    "imageAlt": "마주 보는 두 색칠 삼각형을 가진 평행사변형. 원문에서 묻는 OAB와 OCD만 색칠한다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q12-solution.svg",
    "solutionImageCaption": "대각선이 만든 네 조각 중 서로 마주 보는 둘"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "대각선을 그어 구하는 사각형의 넓이",
    "category": "삼각비 활용",
    "tags": [
      "삼각비",
      "사각형의 넓이"
    ],
    "content": "13. $\\square\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}} = 6$, $\\angle\\mathrm{A} = 60^\\circ$, $\\angle\\mathrm{BCD} = 90^\\circ$, $\\angle\\mathrm{CBD} = 30^\\circ$일 때, $\\square\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "① $9\\sqrt{3}$",
      "② $18\\sqrt{3}$",
      "③ $\\dfrac{27\\sqrt{3}}{2}$",
      "④ $12\\sqrt{3}$",
      "⑤ $27\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "대각선 $\\mathrm{BD}$를 그으면 $\\triangle\\mathrm{ABD}$는 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}} = 6$이고 $\\angle\\mathrm{A} = 60^\\circ$이므로 정삼각형이다.\n따라서 $\\overline{\\mathrm{BD}} = 6$이고, $\\triangle\\mathrm{ABD}$의 넓이는 $\\dfrac{1}{2} \\times 6 \\times 6 \\times \\sin 60^\\circ = 9\\sqrt{3}$이다.\n한편 직각삼각형 $\\mathrm{BCD}$에서 $\\angle\\mathrm{BCD} = 90^\\circ$, $\\angle\\mathrm{CBD} = 30^\\circ$이므로\n$$\\overline{\\mathrm{CD}} = 6\\sin 30^\\circ = 3, \\qquad \\overline{\\mathrm{BC}} = 6\\cos 30^\\circ = 3\\sqrt{3}$$\n이므로 $\\triangle\\mathrm{BCD}$의 넓이는 $\\dfrac{1}{2} \\times 3 \\times 3\\sqrt{3} = \\dfrac{9\\sqrt{3}}{2}$이다.\n그러므로 $\\square\\mathrm{ABCD}$의 넓이는 $9\\sqrt{3} + \\dfrac{9\\sqrt{3}}{2} = \\dfrac{27\\sqrt{3}}{2}$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "AB=AD=6, 각A=60도, 각BCD=90도, 각CBD=30도인 사각형 ABCD 작도 엔진 연동 대기",
      "diagramType": "quad_equilateral_plus_right",
      "elements": [
        "사각형 ABCD",
        "AB=AD=6",
        "각A=60도, 각C=90도"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 BD를 그어 정삼각형과 직각삼각형으로 분할해 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\triangle\\mathrm{ABD}$가 정삼각형임을 이용해 $\\overline{\\mathrm{BD}}=6$을 구한 뒤 $\\triangle\\mathrm{BCD}$의 넓이를 더한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AD}}$와 끼인각 $60^\\circ$로부터 정삼각형을 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "사각형의 넓이",
      "l4": "대각선 분할 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "정삼각형과 30-60-90 직각삼각형이 결합된 새로운 사각형 넓이 문제로 재설계했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          "AB=AD=6, 각A=60도",
          "각BCD=90도, 각CBD=30도"
        ],
        "condition": [],
        "goal": [
          "사각형 ABCD 넓이"
        ],
        "method": [
          "대각선 BD로 분할"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q13-problem.svg",
    "imageAlt": "대각선을 사이에 둔 두 삼각형. 주어진 길이와 각 조건을 표시한다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q13-solution.svg",
    "solutionImageCaption": "정삼각형과 직각삼각형의 공통변 BD"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_PROPERTY",
    "conceptClusterKey": "반지름을 수직이등분하는 현의 길이",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 길이"
    ],
    "content": "14. 반지름의 길이가 $8\\text{ cm}$인 원 $\\mathrm{O}$에서 현 $\\mathrm{AB}$가 반지름 $\\mathrm{OC}$를 수직이등분할 때, 현 $\\mathrm{AB}$의 길이는? (4점)",
    "choices": [
      "① $8\\sqrt{3}\\text{ cm}$",
      "② $12\\text{ cm}$",
      "③ $4\\sqrt{3}\\text{ cm}$",
      "④ $16\\text{ cm}$",
      "⑤ $6\\sqrt{3}\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "현 $\\mathrm{AB}$와 반지름 $\\mathrm{OC}$의 교점을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{OM}} = \\dfrac{1}{2}\\overline{\\mathrm{OC}} = 4(\\text{cm})$이고 $\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{OA}} = 8\\text{ cm}$이므로\n$$\\overline{\\mathrm{AM}} = \\sqrt{8^2 - 4^2} = \\sqrt{48} = 4\\sqrt{3}(\\text{cm})$$\n따라서 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 8\\sqrt{3}\\text{ cm}$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름이 주어졌을 때 반지름을 수직이등분하는 현의 길이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{OM}}=4$, $\\overline{\\mathrm{OA}}=8$인 직각삼각형에서 $\\overline{\\mathrm{AM}}$을 구해 $2$배한다.",
    "decisiveStep": "수직이등분 조건으로 중심에서 현까지의 거리가 반지름의 절반 $4\\text{ cm}$임을 구하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "현의 수직이등분",
      "l4": "현의 길이 역추적"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "현의 길이에서 반지름을 구하던 문제를 반지름에서 현의 길이를 구하도록 역전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          "반지름 8cm",
          "현 AB가 반지름 OC 수직이등분"
        ],
        "condition": [],
        "goal": [
          "현 AB의 길이"
        ],
        "method": [
          "피타고라스 정리 후 2배"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q14-problem.svg",
    "imageAlt": "현이 반지름의 중점을 직각으로 지나가는 원. 반지름 8과 수직이등분 관계만 나타낸다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q14-solution.svg",
    "solutionImageCaption": "반지름·중심부터의 거리·반쪽 현을 잇는 직각삼각형"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_PROPERTY",
    "conceptClusterKey": "같은 길이의 현과 삼각형의 넓이",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "15. 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OM}}$이고 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$이다. $\\overline{\\mathrm{OD}} = 9\\text{ cm}$, $\\overline{\\mathrm{OM}} = 5\\text{ cm}$일 때, $\\triangle\\mathrm{OCD}$의 넓이는? (단, 점 $\\mathrm{M}$은 현 $\\mathrm{AB}$ 위의 점이다.) (4점)",
    "choices": [
      "① $10\\sqrt{14}\\text{ cm}^2$",
      "② $5\\sqrt{14}\\text{ cm}^2$",
      "③ $20\\sqrt{14}\\text{ cm}^2$",
      "④ $40\\text{ cm}^2$",
      "⑤ $15\\sqrt{14}\\text{ cm}^2$"
    ],
    "answer": "①",
    "solution": "원의 반지름의 길이가 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OD}} = 9\\text{ cm}$이므로 직각삼각형 $\\mathrm{OMA}$에서\n$$\\overline{\\mathrm{AM}} = \\sqrt{9^2 - 5^2} = \\sqrt{56} = 2\\sqrt{14}(\\text{cm})$$\n따라서 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 4\\sqrt{14}\\text{ cm}$이고, $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{AB}} = 4\\sqrt{14}\\text{ cm}$이다.\n한 원에서 길이가 같은 두 현은 원의 중심으로부터 같은 거리에 있으므로 중심 $\\mathrm{O}$에서 현 $\\mathrm{CD}$까지의 거리도 $5\\text{ cm}$이다.\n그러므로 $\\triangle\\mathrm{OCD}$의 넓이는 $\\dfrac{1}{2} \\times 4\\sqrt{14} \\times 5 = 10\\sqrt{14}\\text{ cm}^2$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 O 내부 길이가 같은 두 현 AB, CD와 수선 OM(5cm), 반지름 OD(9cm) 작도 엔진 연동 대기",
      "diagramType": "circle_two_equal_chords",
      "elements": [
        "원 O",
        "현 AB, CD",
        "OM=5",
        "OD=9"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "길이가 같은 두 현은 중심으로부터 같은 거리에 있다는 성질을 이용해 삼각형의 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{CD}}=4\\sqrt{14}$와 높이 $5$를 구해 넓이를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}}=\\overline{\\mathrm{CD}}$이므로 중심에서 $\\overline{\\mathrm{CD}}$까지의 거리도 $\\overline{\\mathrm{OM}}=5$임을 적용하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "현의 길이와 거리",
      "l4": "삼각형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "반지름 9cm, 거리 5cm로 바꾸어 무리수 넓이 10sqrt(14)를 구하게 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          "AB perp OM",
          "AB=CD",
          "OD=9, OM=5"
        ],
        "condition": [],
        "goal": [
          "삼각형 OCD 넓이"
        ],
        "method": [
          "현의 길이 성질 및 넓이"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q15-problem.svg",
    "imageAlt": "길이가 같은 두 현을 가진 원의 한 배치. 임의로 평행하게 배치한 경우이며 주어진 OM과 OD만 수치로 보인다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q15-solution.svg",
    "solutionImageCaption": "두 현까지의 중심 거리가 같아 높이가 5이다."
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_PROPERTY",
    "conceptClusterKey": "서로 수직인 두 쌍의 평행한 현",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "16. 원 $\\mathrm{O}$ 내부에 길이가 각각 같은 두 쌍의 평행한 현 $\\mathrm{AB}$, $\\mathrm{CD}$와 현 $\\mathrm{EF}$, $\\mathrm{GH}$가 있다. 현 $\\mathrm{AB}$와 현 $\\mathrm{EF}$는 서로 수직이고, 두 현 $\\mathrm{AB}$, $\\mathrm{CD}$ 사이의 거리는 $12\\text{ cm}$, 두 현 $\\mathrm{EF}$, $\\mathrm{GH}$ 사이의 거리는 $16\\text{ cm}$이다. $\\overline{\\mathrm{AB}} = 16\\text{ cm}$일 때, $\\overline{\\mathrm{EF}}$의 길이는? (단, 원의 중심 $\\mathrm{O}$는 두 평행한 현 사이에 있다.) (4점)",
    "choices": [
      "① $6\\text{ cm}$",
      "② $16\\text{ cm}$",
      "③ $12\\text{ cm}$",
      "④ $10\\text{ cm}$",
      "⑤ $14\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "길이가 같은 평행한 두 현은 원의 중심을 사이에 두고 중심으로부터 같은 거리에 있다.\n• 중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$까지의 거리: $\\dfrac{12}{2} = 6(\\text{cm})$\n• 중심 $\\mathrm{O}$에서 현 $\\mathrm{EF}$까지의 거리: $\\dfrac{16}{2} = 8(\\text{cm})$\n$\\overline{\\mathrm{AB}} = 16\\text{ cm}$이므로 현 $\\mathrm{AB}$의 절반은 $8\\text{ cm}$이고, 원의 반지름 $r$은\n$$r = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10(\\text{cm})$$\n중심 $\\mathrm{O}$에서 현 $\\mathrm{EF}$까지의 거리가 $8\\text{ cm}$이므로 현 $\\mathrm{EF}$의 절반은\n$$\\sqrt{10^2 - 8^2} = \\sqrt{36} = 6(\\text{cm})$$\n따라서 $\\overline{\\mathrm{EF}} = 2 \\times 6 = 12\\text{ cm}$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 O 내부 서로 수직인 두 쌍의 평행 현 AB, CD 및 EF, GH 작도 엔진 연동 대기",
      "diagramType": "circle_perpendicular_parallel_chords",
      "elements": [
        "원 O",
        "AB//CD (거리 12)",
        "EF//GH (거리 16)"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행한 같은 길이 두 현 사이의 거리로 중심에서의 거리를 구해 다른 현의 길이를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "중심에서 $\\mathrm{AB}, \\mathrm{EF}$까지의 거리 $6, 8$을 구해 반지름 $10$을 찾고 $\\overline{\\mathrm{EF}}$를 구한다.",
    "decisiveStep": "두 평행 현 사이의 거리의 절반이 중심으로부터의 거리임을 적용하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "현의 길이와 거리",
      "l4": "평행한 두 쌍의 현"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "6-8-10 피타고라스 수 조합으로 수치를 재설계했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          "AB=CD, EF=GH 평행",
          "거리 12cm, 16cm",
          "AB=16cm"
        ],
        "condition": [
          "중심 O가 평행 현 사이"
        ],
        "goal": [
          "EF의 길이"
        ],
        "method": [
          "중심 거리 절반 후 피타고라스"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q16-solution.svg",
    "solutionImageCaption": "평행 현의 중간 중심에서 두 직각삼각형을 본다."
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원의 접선 성질과 삼각형의 넓이",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "접선의 길이",
      "삼각비 활용"
    ],
    "content": "17. 선분 $\\mathrm{AD}$, $\\mathrm{BC}$, $\\mathrm{AF}$가 각각 세 점 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$를 접점으로 하는 원 $\\mathrm{O}$의 접선이다. $\\overline{\\mathrm{AD}} = 15\\text{ cm}$, $\\overline{\\mathrm{AC}} = 10\\text{ cm}$, $\\overline{\\mathrm{AB}} = 10\\text{ cm}$, $\\angle\\mathrm{ACB} = 60^\\circ$일 때, $\\triangle\\mathrm{ACB}$의 넓이는? (단, 점 $\\mathrm{B}$는 선분 $\\mathrm{AD}$ 위에, 점 $\\mathrm{C}$는 선분 $\\mathrm{AF}$ 위에 있다.) (4점)",
    "choices": [
      "① $30\\sqrt{3}\\text{ cm}^2$",
      "② $15\\sqrt{3}\\text{ cm}^2$",
      "③ $20\\sqrt{3}\\text{ cm}^2$",
      "④ $50\\text{ cm}^2$",
      "⑤ $25\\sqrt{3}\\text{ cm}^2$"
    ],
    "answer": "⑤",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로\n• $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{AD}} - \\overline{\\mathrm{AB}} = 15 - 10 = 5(\\text{cm}) \\implies \\overline{\\mathrm{BE}} = \\overline{\\mathrm{BD}} = 5\\text{ cm}$\n• $\\overline{\\mathrm{AF}} = \\overline{\\mathrm{AD}} = 15\\text{ cm}$이므로 $\\overline{\\mathrm{CF}} = \\overline{\\mathrm{AF}} - \\overline{\\mathrm{AC}} = 15 - 10 = 5(\\text{cm}) \\implies \\overline{\\mathrm{CE}} = \\overline{\\mathrm{CF}} = 5\\text{ cm}$\n따라서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BE}} + \\overline{\\mathrm{CE}} = 5 + 5 = 10(\\text{cm})$이다.\n그러므로 $\\triangle\\mathrm{ACB}$의 넓이는\n$$\\dfrac{1}{2} \\times 10 \\times 10 \\times \\sin 60^\\circ = 50 \\times \\dfrac{\\sqrt{3}}{2} = 25\\sqrt{3}(\\text{cm}^2)$$\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼각형 ABC의 변 BC와 두 연장선 AD, AF에 접하는 원 O 도식 엔진 연동 대기",
      "diagramType": "excircle_triangle_abc",
      "elements": [
        "삼각형 ABC",
        "접선 AD, BC, AF",
        "접점 D, E, F"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방접원 접선의 길이 성질로 변 BC의 길이를 구한 뒤 삼각비로 삼각형의 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{BE}}=16-12=4$, $\\overline{\\mathrm{CE}}=16-10=6$을 구해 $\\overline{\\mathrm{BC}}=10$을 얻는다.",
    "decisiveStep": "$\\overline{\\mathrm{AD}}=\\overline{\\mathrm{AF}}=16$으로 두 접선 길이의 합이 $\\overline{\\mathrm{BC}}$임을 연결하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "접선의 길이",
      "l4": "삼각형과 접선 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "변의 길이를 16, 10, 12로 새로 설계해 이등변삼각형 넓이 25sqrt(3)을 도출하게 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          "접선 AD, BC, AF",
          "AD=16, AC=10, AB=12",
          "각ACB=60도"
        ],
        "condition": [],
        "goal": [
          "삼각형 ACB 넓이"
        ],
        "method": [
          "접선 길이 성질 후 삼각비 넓이"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q17-engine-upgrade.svg",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q17-solution.svg"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "이등변삼각형의 닮음과 cos 36°의 값",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "닮음",
      "황금비"
    ],
    "content": "18. $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$인 이등변삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 1$, $\\angle\\mathrm{A} = 36^\\circ$이고, $\\angle\\mathrm{B}$의 이등분선과 $\\overline{\\mathrm{AC}}$의 교점을 $\\mathrm{D}$라 할 때, $\\cos 36^\\circ$의 값은? (5점)",
    "choices": [
      "① $\\dfrac{\\sqrt{5} - 1}{4}$",
      "② $\\dfrac{1 + \\sqrt{5}}{4}$",
      "③ $\\dfrac{1 + \\sqrt{5}}{2}$",
      "④ $\\dfrac{\\sqrt{5}}{4}$",
      "⑤ $\\dfrac{\\sqrt{5} - 1}{2}$"
    ],
    "answer": "②",
    "solution": "$\\angle\\mathrm{B} = \\angle\\mathrm{C} = \\dfrac{180^\\circ - 36^\\circ}{2} = 72^\\circ$이고 $\\angle\\mathrm{ABD} = \\angle\\mathrm{DBC} = 36^\\circ$이므로 $\\triangle\\mathrm{ABD}$와 $\\triangle\\mathrm{BCD}$는 모두 이등변삼각형이다.\n따라서 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{BD}} = \\overline{\\mathrm{BC}} = 1$이다.\n$\\overline{\\mathrm{CD}} = x$라 하면 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 1 + x$이고, $\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{BCD}$이므로\n$$(1 + x) : 1 = 1 : x \\implies x^2 + x - 1 = 0 \\implies x = \\dfrac{-1 + \\sqrt{5}}{2} \\quad (x > 0)$$\n그러므로 $\\overline{\\mathrm{AB}} = 1 + x = \\dfrac{1 + \\sqrt{5}}{2}$이다.\n한편 이등변삼각형 $\\mathrm{ABD}$에서 꼭짓점 $\\mathrm{D}$로부터 변 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = \\dfrac{1 + \\sqrt{5}}{4}$이다.\n따라서 직각삼각형 $\\mathrm{ADM}$에서 $\\cos 36^\\circ = \\dfrac{\\overline{\\mathrm{AM}}}{\\overline{\\mathrm{AD}}} = \\dfrac{1 + \\sqrt{5}}{4}$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "AB=AC, BC=1, 각A=36도인 이등변삼각형과 각B의 이등분선 BD 작도 엔진 연동 대기",
      "diagramType": "isosceles_36_bisector",
      "elements": [
        "이등변삼각형 ABC",
        "각A=36도",
        "이등분선 BD"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "36도 이등변삼각형의 닮음으로 등변 AB의 길이를 구한 뒤 수선의 발을 내려 cos 36°를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{BCD}$로 $\\overline{\\mathrm{AB}}=\\frac{1+\\sqrt{5}}{2}$를 구하고 $\\triangle\\mathrm{ABD}$의 수선의 발 $\\mathrm{M}$을 이용한다.",
    "decisiveStep": "이등변삼각형 $\\mathrm{ABD}$에서 $\\overline{\\mathrm{AM}}=\\frac{1}{2}\\overline{\\mathrm{AB}}$임을 이용해 $\\cos 36^\\circ$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "예각의 삼각비",
      "l4": "36°·18° 삼각비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "sin 18°를 구하던 문제를 cos 36°를 구하도록 목표를 전환했다."
    },
    "crossConceptKeys": [
      "CC_GOLDEN_RATIO_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          "AB=AC, BC=1, 각A=36도",
          "각B 이등분선 D"
        ],
        "condition": [],
        "goal": [
          "cos 36도"
        ],
        "method": [
          "AA 닮음 및 이등변삼각형 수선"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q18-audit-rework.svg",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q18-solution.svg"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "정삼각형과 내접원의 넓이 차",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "내접원",
      "도형의 넓이"
    ],
    "content": "19. 그림과 같이 한 변의 길이가 $6\\sqrt{3}$인 정삼각형 $\\mathrm{ABC}$에 내접하는 원 $\\mathrm{O}$가 있다. 정삼각형 $\\mathrm{ABC}$의 내부에서 원 $\\mathrm{O}$의 내부를 제외한 색칠된 부분의 넓이는? (5점)",
    "choices": [
      "① $27\\sqrt{3} - 9\\pi$",
      "② $27\\sqrt{3} - 6\\pi$",
      "③ $18\\sqrt{3} - 6\\pi$",
      "④ $36\\sqrt{3} - 9\\pi$",
      "⑤ $27\\sqrt{3} - 12\\pi$"
    ],
    "answer": "①",
    "solution": "한 변의 길이가 $6\\sqrt{3}$인 정삼각형 $\\mathrm{ABC}$의 넓이는\n$$\\dfrac{\\sqrt{3}}{4} \\times (6\\sqrt{3})^2 = \\dfrac{\\sqrt{3}}{4} \\times 108 = 27\\sqrt{3}$$\n내접원 $\\mathrm{O}$의 반지름의 길이를 $r$이라 하면 정삼각형의 높이가 $6\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{2} = 9$이고, 내접원의 반지름은 높이의 $\\dfrac{1}{3}$이므로 $r = 3$이다.\n따라서 내접원 $\\mathrm{O}$의 넓이는 $\\pi \\times 3^2 = 9\\pi$이므로 색칠된 부분의 넓이는 $27\\sqrt{3} - 9\\pi$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "한 변 6sqrt(3)인 정삼각형 ABC와 내접원 O 사이의 모서리 음영 도식 엔진 연동 대기",
      "diagramType": "equilateral_incircle_shaded",
      "elements": [
        "정삼각형 ABC",
        "내접원 O",
        "세 꼭짓점 부근 음영"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정삼각형의 높이와 내접원 반지름의 관계를 이용해 두 도형의 넓이의 차를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "정삼각형 넓이 $27\\sqrt{3}$과 내접원 반지름 $r=3$을 구해 원의 넓이 $9\\pi$를 뺀다.",
    "decisiveStep": "정삼각형의 내접원 반지름이 높이 $9$의 $\\frac{1}{3}$인 $3$임을 구하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "삼각형의 내접원",
      "l4": "정삼각형과 내접원 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "한 변이 6sqrt(3)인 정삼각형과 내접원 사이의 여집합 영역 넓이로 재구성했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          "정삼각형 ABC 한 변 6sqrt(3)",
          "내접원 O"
        ],
        "condition": [],
        "goal": [
          "정삼각형 - 내접원 넓이"
        ],
        "method": [
          "높이의 1/3로 반지름 구하기"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q19-problem.svg",
    "imageAlt": "정삼각형 안에서 내접원을 제외한 부분. 정삼각형에서 원 내부를 색칠에서 뺀다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q19-solution.svg",
    "solutionImageCaption": "높이 9의 삼각형에 내접하는 원의 반지름은 3이다."
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직각삼각형 내접원과 중심에서 세 꼭짓점까지의 거리",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "내접원",
      "피타고라스 정리"
    ],
    "content": "20. 그림과 같이 원 $\\mathrm{O}$는 $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 내접원이고 세 점 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$는 각각 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{AC}$ 위의 접점이다. $\\overline{\\mathrm{BD}} = 4$, $\\overline{\\mathrm{CE}} = 6$일 때, $\\overline{\\mathrm{OA}} + \\overline{\\mathrm{OB}} + \\overline{\\mathrm{OC}}$의 값은? (5점)",
    "choices": [
      "① $2\\sqrt{2} + \\sqrt{5} + \\sqrt{10}$",
      "② $2\\sqrt{2} + 3\\sqrt{5} + 2\\sqrt{10}$",
      "③ $2\\sqrt{2} + 2\\sqrt{5} + 3\\sqrt{10}$",
      "④ $3\\sqrt{2} + 2\\sqrt{5} + 2\\sqrt{10}$",
      "⑤ $2\\sqrt{2} + 2\\sqrt{5} + 2\\sqrt{10}$"
    ],
    "answer": "⑤",
    "solution": "접선의 길이의 성질에 의해 $\\overline{\\mathrm{BE}} = \\overline{\\mathrm{BD}} = 4$, $\\overline{\\mathrm{CF}} = \\overline{\\mathrm{CE}} = 6$이므로 $\\overline{\\mathrm{BC}} = 4 + 6 = 10$이다.\n내접원의 반지름의 길이를 $r$이라 하면 $\\angle\\mathrm{A} = 90^\\circ$이므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AF}} = r$이다.\n$\\overline{\\mathrm{AB}} = r + 4$, $\\overline{\\mathrm{AC}} = r + 6$이므로 피타고라스 정리에 의해\n$$(r + 4)^2 + (r + 6)^2 = 10^2 \\implies 2r^2 + 20r + 52 = 100 \\implies r^2 + 10r - 24 = 0$$\n$(r + 12)(r - 2) = 0$이고 $r > 0$이므로 $r = 2$이다.\n따라서 세 직각삼각형 $\\mathrm{OAD}$, $\\mathrm{OBD}$, $\\mathrm{OCF}$에서\n• $\\overline{\\mathrm{OA}} = \\sqrt{2^2 + 2^2} = 2\\sqrt{2}$\n• $\\overline{\\mathrm{OB}} = \\sqrt{4^2 + 2^2} = \\sqrt{20} = 2\\sqrt{5}$\n• $\\overline{\\mathrm{OC}} = \\sqrt{6^2 + 2^2} = \\sqrt{40} = 2\\sqrt{10}$\n그러므로 $\\overline{\\mathrm{OA}} + \\overline{\\mathrm{OB}} + \\overline{\\mathrm{OC}} = 2\\sqrt{2} + 2\\sqrt{5} + 2\\sqrt{10}$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "직각삼각형 ABC 내접원 O와 접점 D, E, F (BD=4, CE=6) 작도 엔진 연동 대기",
      "diagramType": "right_triangle_incircle",
      "elements": [
        "직각삼각형 ABC",
        "내접원 O",
        "접점 D, E, F"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형 내접원의 접선 성질로 반지름을 구한 뒤 내심에서 세 꼭짓점까지의 거리를 모두 구해 더하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$(r+4)^2+(r+6)^2=10^2$으로 $r=2$를 구하고 각 직각삼각형에 피타고라스 정리를 적용한다.",
    "decisiveStep": "직각삼각형 내접원의 반지름 $r$이 $\\overline{\\mathrm{AD}}=\\overline{\\mathrm{AF}}$와 같음을 이용하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "삼각형의 내접원",
      "l4": "내심에서 꼭짓점까지 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "6-8-10 직각삼각형으로 수치를 바꾸어 세 거리의 합을 구하게 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          "각A=90도 직각삼각형 ABC",
          "내접원 O",
          "BD=4, CE=6"
        ],
        "condition": [
          "D, E, F는 접점"
        ],
        "goal": [
          "OA+OB+OC"
        ],
        "method": [
          "접선 길이 방정식 후 피타고라스"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q20-problem.svg",
    "imageAlt": "직각삼각형에 접하는 원과 세 접점. 주어진 접선 조각 4와 6만 표시한다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q20-solution.svg",
    "solutionImageCaption": "중심에서 세 꼭짓점으로 잰 세 직각삼각형"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "정삼각형 종이접기와 삼각비를 이용한 선분 길이",
    "category": "삼각비 활용",
    "tags": [
      "삼각비",
      "종이접기",
      "서술형"
    ],
    "content": "21. <서술형1> 정삼각형 $\\mathrm{ABC}$ 모양의 종이를 선분 $\\mathrm{EF}$를 접는 선으로 하여 꼭짓점 $\\mathrm{A}$가 변 $\\mathrm{BC}$ 위의 점 $\\mathrm{D}$에 오도록 접었더니 $\\overline{\\mathrm{CF}} = 4\\text{ cm}$, $\\angle\\mathrm{CDF} = 90^\\circ$이었다. 이때 선분 $\\mathrm{EF}$의 길이를 구하고, 풀이 과정을 서술하시오. (단, 점 $\\mathrm{E}$는 변 $\\mathrm{AB}$ 위에, 점 $\\mathrm{F}$는 변 $\\mathrm{AC}$ 위에 있다.) (5점)",
    "choices": [],
    "answer": "$3\\sqrt{2}\\text{ cm}$",
    "solution": "직각삼각형 $\\mathrm{CDF}$에서 $\\angle\\mathrm{C} = 60^\\circ$, $\\angle\\mathrm{CDF} = 90^\\circ$, $\\overline{\\mathrm{CF}} = 4\\text{ cm}$이므로\n$$\\overline{\\mathrm{DF}} = 4\\sin 60^\\circ = 4 \\times \\dfrac{\\sqrt{3}}{2} = 2\\sqrt{3}(\\text{cm})$$\n꼭짓점 $\\mathrm{A}$가 점 $\\mathrm{D}$로 접혀 옮겨졌으므로 $\\overline{\\mathrm{AF}} = \\overline{\\mathrm{DF}} = 2\\sqrt{3}\\text{ cm}$이고, $\\angle\\mathrm{AFE} = \\angle\\mathrm{DFE}$이다.\n또한 $\\angle\\mathrm{DFC} = 30^\\circ$이므로 $\\angle\\mathrm{AFD} = 180^\\circ - 30^\\circ = 150^\\circ$, 즉 $\\angle\\mathrm{AFE} = \\dfrac{150^\\circ}{2} = 75^\\circ$이다.\n$\\triangle\\mathrm{AEF}$에서 $\\angle\\mathrm{A} = 60^\\circ$이므로 $\\angle\\mathrm{AEF} = 180^\\circ - (60^\\circ + 75^\\circ) = 45^\\circ$이다.\n점 $\\mathrm{F}$에서 변 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 직각삼각형 $\\mathrm{AFH}$에서\n$$\\overline{\\mathrm{FH}} = \\overline{\\mathrm{AF}}\\sin 60^\\circ = 2\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{2} = 3(\\text{cm})$$\n직각삼각형 $\\mathrm{EFH}$는 $\\angle\\mathrm{FEH} = 45^\\circ$인 직각이등변삼각형이므로\n$$\\overline{\\mathrm{EF}} = \\dfrac{\\overline{\\mathrm{FH}}}{\\sin 45^\\circ} = \\dfrac{3}{\\frac{\\sqrt{2}}{2}} = 3\\sqrt{2}(\\text{cm})$$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "정삼각형 ABC에서 EF를 따라 접어 A가 BC 위 D에 놓인 도형 작도 엔진 연동 대기",
      "diagramType": "equilateral_fold_ef",
      "elements": [
        "정삼각형 ABC",
        "접는 선 EF",
        "점 D",
        "CF=4cm"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정삼각형 종이접기에서 각도 추적과 수선의 발을 이용해 접는 선의 길이를 구하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\mathrm{AF}}=\\overline{\\mathrm{DF}}=2\\sqrt{3}$과 $\\angle\\mathrm{AFE}=75^\\circ$, $\\angle\\mathrm{AEF}=45^\\circ$를 구한 뒤 수선의 발 $\\mathrm{H}$를 내린다.",
    "decisiveStep": "$\\angle\\mathrm{AEF}=45^\\circ$를 찾아 $\\overline{\\mathrm{FH}}=3$으로부터 $\\overline{\\mathrm{EF}}=3\\sqrt{2}$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "도형과 삼각비",
      "l4": "종이접기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TRIG_APPLICATION",
      "templateKey": null,
      "why": "CF=4cm로 설정해 AF=2sqrt(3), FH=3, EF=3sqrt(2)가 도출되도록 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          "정삼각형 ABC",
          "EF 접는 선",
          "CF=4cm, 각CDF=90도"
        ],
        "condition": [],
        "goal": [
          "EF의 길이"
        ],
        "method": [
          "각 추적 후 수선의 발 삼각비"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q21-problem.svg",
    "imageAlt": "A가 변 BC 위 D에 포개지는 접기. 접는 선 EF와 접힌 점 D 및 주어진 CF=4와 직각을 나타낸다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q21-solution.svg",
    "solutionImageCaption": "접는 선 위에서 양쪽 길이가 같고, 수선 FH는 3이다."
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "기울어진 건축물의 높이 구하기",
    "category": "삼각비 활용",
    "tags": [
      "삼각비",
      "활용",
      "높이 구하기",
      "서술형"
    ],
    "content": "22. <서술형2> 어느 탑은 지면의 수직선으로부터 $5^\\circ$만큼 기울어져 있다. 지면 위의 $\\mathrm{A}$지점에서 탑의 밑동인 $\\mathrm{B}$지점까지의 거리는 $55\\text{ m}$이고, $\\mathrm{A}$지점에서 탑의 꼭대기 $\\mathrm{C}$지점을 올려다본 각의 크기는 $45^\\circ$이다. 지면에서 $\\mathrm{C}$지점까지의 높이를 구하고 그 과정을 서술하시오. (단, 탑은 $\\mathrm{A}$지점의 반대쪽으로 기울어져 있으며, $\\tan 85^\\circ = 12$로 계산한다.) (5점)",
    "choices": [],
    "answer": "$60\\text{ m}$",
    "solution": "점 $\\mathrm{C}$에서 지면에 내린 수선의 발을 $\\mathrm{D}$라 하면 구하는 높이는 $\\overline{\\mathrm{CD}} = h\\text{ m}$이다.\n직각삼각형 $\\mathrm{ACD}$에서 $\\angle\\mathrm{CAD} = 45^\\circ$이므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{CD}} = h\\text{ m}$이다.\n탑이 수직선과 $5^\\circ$ 기울어져 있으므로 $\\angle\\mathrm{CBD} = 90^\\circ - 5^\\circ = 85^\\circ$이다.\n직각삼각형 $\\mathrm{BCD}$에서 $\\tan 85^\\circ = \\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{BD}}} = 12$이므로 $\\overline{\\mathrm{BD}} = \\dfrac{h}{12}\\text{ m}$이다.\n세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{D}$가 한 직선 위에 있고 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}} - \\overline{\\mathrm{BD}}$이므로\n$$h - \\dfrac{h}{12} = 55 \\implies \\dfrac{11}{12}h = 55 \\implies h = 60$$\n따라서 지면에서 $\\mathrm{C}$지점까지의 높이는 $60\\text{ m}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "5도 기울어진 탑 BC와 지면 위 관측점 A(AB=55m), 올려다본 각 45도 도식 엔진 연동 대기",
      "diagramType": "leaning_tower_height",
      "elements": [
        "탑 BC(기울기 5도)",
        "관측점 A",
        "AB=55m",
        "각CAD=45도"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직각삼각형 ACD와 BCD에서 공통 높이를 미지수로 놓고 삼각비를 세워 높이를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{AD}}=h$, $\\overline{\\mathrm{BD}}=\\frac{h}{12}$를 구해 $h - \\frac{h}{12} = 55$를 푼다.",
    "decisiveStep": "기울어진 각 $5^\\circ$로부터 지면과의 각 $85^\\circ$를 찾고 $\\overline{\\mathrm{AD}}-\\overline{\\mathrm{BD}}=55$를 세우는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "높이 구하기",
      "l4": "기울어진 물체의 높이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TRIG_APPLICATION",
      "templateKey": null,
      "why": "기울기 5도, tan85=12, 거리 55m로 바꾸어 정수 높이 60m가 나오도록 설계했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          "기울기 5도",
          "AB=55m",
          "올려다본 각 45도",
          "tan 85도=12"
        ],
        "condition": [],
        "goal": [
          "높이 CD"
        ],
        "method": [
          "두 직각삼각형 삼각비"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_삼산중_2학기_중간_중3_유사2/q22-problem.svg",
    "imageAlt": "A에서 멀어지는 방향으로 기운 탑. 수직선과 탑 사이 5도, 시선과 지면 사이 45도 및 55m만 표시한다.",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q22-solution.svg",
    "solutionImageCaption": "같은 높이 h를 갖는 두 직각삼각형"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "삼각비 넓이 공식과 변의 비를 이용한 삼각형 넓이",
    "category": "삼각비 활용",
    "tags": [
      "삼각비",
      "삼각형의 넓이",
      "서술형"
    ],
    "content": "23. <서술형3> $\\angle\\mathrm{A}$를 공유하는 두 삼각형 $\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ADE}$에 대하여 $\\overline{\\mathrm{AC}} : \\overline{\\mathrm{AE}} = 3 : 4$, $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{AD}} = 2 : 5$이고 $\\triangle\\mathrm{ABC}$의 넓이가 $18\\sqrt{3}$일 때, $\\triangle\\mathrm{ADE}$의 넓이를 구하고 <조건>에 맞게 풀이 과정을 서술하시오. (4점)\n<조건>\n• $\\triangle\\mathrm{ABC}$, $\\triangle\\mathrm{ADE}$의 넓이를 삼각비를 이용한 식으로 나타낼 것. (단, 문자를 사용할 때는 문자가 무엇을 뜻하는지 반드시 표현할 것.)\n• $\\triangle\\mathrm{ABC}$, $\\triangle\\mathrm{ADE}$의 넓이 사이의 관계식을 풀이 과정에 포함할 것.",
    "choices": [],
    "answer": "$60\\sqrt{3}$",
    "solution": "$\\angle\\mathrm{A}$의 크기를 $\\theta$($0^\\circ < \\theta < 180^\\circ$, 예각 기준 $\\sin\\theta$)라 하고, $\\overline{\\mathrm{AB}} = 2a$, $\\overline{\\mathrm{AD}} = 5a$, $\\overline{\\mathrm{AC}} = 3b$, $\\overline{\\mathrm{AE}} = 4b$($a > 0$, $b > 0$)라 하자.\n삼각비를 이용한 삼각형의 넓이 공식에 의해\n$$\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times \\overline{\\mathrm{AB}} \\times \\overline{\\mathrm{AC}} \\times \\sin\\theta = \\dfrac{1}{2}(2a)(3b)\\sin\\theta = 3ab\\sin\\theta$$\n$$\\triangle\\mathrm{ADE} = \\dfrac{1}{2} \\times \\overline{\\mathrm{AD}} \\times \\overline{\\mathrm{AE}} \\times \\sin\\theta = \\dfrac{1}{2}(5a)(4b)\\sin\\theta = 10ab\\sin\\theta$$\n따라서 두 삼각형의 넓이 사이의 관계식은 $\\triangle\\mathrm{ADE} = \\dfrac{10}{3}\\triangle\\mathrm{ABC}$이다.\n$\\triangle\\mathrm{ABC} = 18\\sqrt{3}$이므로 $\\triangle\\mathrm{ADE} = \\dfrac{10}{3} \\times 18\\sqrt{3} = 60\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "각 A를 공유하는 두 삼각형 ABC와 ADE 도식 엔진 연동 대기",
      "diagramType": "shared_angle_two_triangles",
      "elements": [
        "삼각형 ABC",
        "삼각형 ADE",
        "공유각 A"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공유각에 대한 삼각비 넓이 공식으로 두 삼각형의 넓이 비를 유도해 넓이를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "비례상수 $a, b$와 공유각 $\\theta$를 정의한 뒤 두 넓이의 비가 $\\frac{10}{3}$임을 유도한다.",
    "decisiveStep": "두 넓이 식을 나누어 $\\triangle\\mathrm{ADE} = \\frac{10}{3}\\triangle\\mathrm{ABC}$ 관계식을 서술하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "삼각형의 넓이",
      "l4": "닮음비와 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TRIG_APPLICATION",
      "templateKey": null,
      "why": "변의 비를 3:4와 2:5로 바꾸어 새로운 넓이 비 10/3을 유도하게 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          "AC:AE=3:4, AB:AD=2:5",
          "ABC 넓이 18sqrt(3)"
        ],
        "condition": [
          "삼각비 넓이 식 및 관계식 서술"
        ],
        "goal": [
          "ADE 넓이"
        ],
        "method": [
          "삼각비 넓이 공식 비례"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q23-solution.svg",
    "solutionImageCaption": "공통각 θ를 끼고 놓인 두 쌍의 변"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_PROPERTY",
    "conceptClusterKey": "원의 중심 작도 원리와 현의 수직이등분 증명",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질",
      "합동 증명",
      "서술형"
    ],
    "content": "24. <서술형4> 다음 물음에 답하시오. (6점)\n(1) 원 모양이었던 도자기 접시의 일부가 깨져 호의 일부분만 남아 있다. 이 접시를 원래대로 복원하기 위해 접시의 중심을 찾고자 한다. 이때 사용할 수 있는 원의 성질과 이를 이용해 접시의 중심을 작도하는 방법을 각각 한 문장으로 서술하시오. (각 1점, 단 원의 성질을 서술할 때 반드시 ‘현’, ‘원의 중심’을 포함하여 서술할 것.)\n(2) 원 $\\mathrm{O}$에서 중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 할 때, $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{BM}}$임을 삼각형의 합동 조건을 포함하여 논리적으로 설명하시오. (4점)",
    "choices": [],
    "answer": "(1) 원의 성질: 원에서 현의 수직이등분선은 그 원의 중심을 지난다. / 작도 방법: 깨진 접시의 원호 위에 서로 평행하지 않은 두 현을 긋고, 각 현의 수직이등분선을 작도하여 두 직선이 만나는 교점을 원의 중심으로 정한다. / (2) 현 $AB$가 지름이면 $M=O$이고 $AM=BM$이다(반지름). 지름이 아니면 두 직각삼각형 $\\mathrm{OMA}$와 $\\mathrm{OMB}$에서 $\\angle\\mathrm{OMA} = \\angle\\mathrm{OMB} = 90^\\circ$, $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}}$(반지름), $\\overline{\\mathrm{OM}}$은 공통이므로 $\\triangle\\mathrm{OMA} \\equiv \\triangle\\mathrm{OMB}$(RHS 합동)이고, 따라서 $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{BM}}$이다.",
    "solution": "(1) • 원의 성질: 원에서 현의 수직이등분선은 그 원의 중심을 지난다.\n• 작도 방법: 접시의 테두리(원호) 위에 서로 평행하지 않은 두 현을 그은 뒤, 각 현의 수직이등분선을 작도하여 두 수직이등분선의 교점을 원의 중심으로 정한다.\n(2) 현 $AB$가 지름이면 $M=O$이므로 $AM=BM$이다. $AB$가 지름이 아닐 때, 원 $\\mathrm{O}$의 중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 하고, 두 반지름 $\\overline{\\mathrm{OA}}$, $\\overline{\\mathrm{OB}}$를 긋는다.\n두 직각삼각형 $\\mathrm{OMA}$와 $\\mathrm{OMB}$에서\n• $\\angle\\mathrm{OMA} = \\angle\\mathrm{OMB} = 90^\\circ$\n• $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}}$ (원의 반지름)\n• $\\overline{\\mathrm{OM}}$은 공통\n따라서 빗변의 길이와 다른 한 변의 길이가 각각 같으므로 $\\triangle\\mathrm{OMA} \\equiv \\triangle\\mathrm{OMB}$(RHS 합동)이다.\n합동인 두 삼각형의 대응변의 길이는 같으므로 $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{BM}}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 O의 중심 O에서 현 AB에 내린 수선의 발 M과 반지름 OA, OB 도식 엔진 연동 대기",
      "diagramType": "circle_chord_perpendicular_rhs",
      "elements": [
        "원 O",
        "현 AB",
        "수선의 발 M",
        "반지름 OA, OB"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 성질을 이용한 중심 작도 방법과 현의 수직이등분 성질의 RHS 합동 증명을 서술하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 현의 수직이등분선 교점 작도 원리를 쓰고 $\\triangle\\mathrm{OMA} \\equiv \\triangle\\mathrm{OMB}$(RHS)를 보인다.",
    "decisiveStep": "‘현’, ‘원의 중심’ 필수 단어와 RHS 합동 조건을 빠뜨리지 않고 서술하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "현의 수직이등분",
      "l4": "작도 및 합동 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "유물 소재를 원형 도자기 접시로 바꾸고 조건에 맞는 작도·증명을 구성했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_2M_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          "깨진 원형 도자기 접시",
          "원 O, 현 AB, 수선의 발 M"
        ],
        "condition": [
          "현, 원의 중심 포함",
          "RHS 합동 조건"
        ],
        "goal": [
          "중심 작도 및 AM=BM 증명"
        ],
        "method": [
          "수직이등분선 성질 및 RHS 합동"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_삼산중_2학기_중간_중3_유사2/q24-solution.svg",
    "solutionImageCaption": "원의 중심 작도와 두 직각삼각형의 합동"
  }
];
