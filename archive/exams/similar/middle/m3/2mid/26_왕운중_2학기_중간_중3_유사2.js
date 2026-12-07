window.examTitle = "26_왕운중_2학기_중간_중3_유사2";
window.examDisplayTitle = "26_왕운중_2학기_중간_중3_유사2";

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
    "conceptClusterKey": "삼각비 조건과 피타고라스 정리를 이용한 다른 삼각비 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "피타고라스 정리",
      "직각삼각형"
    ],
    "content": "1. $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\cos C = \\dfrac{9}{41}$이고 $\\overline{\\mathrm{AB}} = 40$일 때, $\\tan B$의 값은? (3점)",
    "choices": [
      "① $\\dfrac{9}{40}$",
      "② $\\dfrac{40}{9}$",
      "③ $\\dfrac{9}{41}$",
      "④ $\\dfrac{32}{41}$",
      "⑤ $\\dfrac{40}{41}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\cos C = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\dfrac{9}{41}$이므로 $\\overline{\\mathrm{AC}} = 9k$, $\\overline{\\mathrm{BC}} = 41k$($k > 0$)라 두면 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AB}} = \\sqrt{(41k)^2 - (9k)^2} = \\sqrt{1681 - 81}\\,k = 40k$$\n$\\overline{\\mathrm{AB}} = 40$이므로 $k = 1$이고 $\\overline{\\mathrm{AC}} = 9$이다.\n따라서 $\\tan B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{9}{40}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "∠A=90°, AB=40인 직각삼각형 ABC 도식 엔진 연동 대기",
      "diagramType": "right_triangle_trig",
      "elements": [
        "직각삼각형 ABC",
        "∠A=90°",
        "AB=40"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 코사인 비로부터 직각삼각형의 변의 길이를 구해 다른 예각의 탄젠트 값을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\cos C = \\frac{9}{41}$에서 $\\overline{\\mathrm{AC}}=9k, \\overline{\\mathrm{BC}}=41k$를 두고 피타고라스 정리로 $\\overline{\\mathrm{AB}}=40k$를 구해 $\\tan B$를 계산한다.",
    "decisiveStep": "빗변과 밑변의 비로 나머지 변을 구한 뒤 기준각을 $C$에서 $B$로 바꾸어 $\\tan B$를 읽는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "한 삼각비가 주어질 때 다른 삼각비"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "변의 길이를 직접 주던 방식에서 삼각비 조건을 주고 다른 각의 삼각비를 구하도록 역전환했다."
    },
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          "직각삼각형 ABC",
          "cos C = 9/41",
          "AB = 40"
        ],
        "condition": [],
        "goal": [
          "tan B"
        ],
        "method": [
          "피타고라스 정리 및 삼각비 정의"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "conceptClusterKey": "특수각의 삼각비 나눗셈과 제곱 혼합 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "사칙연산"
    ],
    "content": "2. $\\dfrac{\\tan 60^\\circ}{\\cos 30^\\circ} - (\\sin 45^\\circ)^2 \\times \\tan 45^\\circ$를 계산하면? (3점)",
    "choices": [
      "① $\\sqrt{3}-\\dfrac{1}{2}$",
      "② $\\dfrac{3-\\sqrt{2}}{2}$",
      "③ $\\dfrac{3}{2}$",
      "④ $1$",
      "⑤ $\\dfrac{5}{2}$"
    ],
    "answer": "③",
    "solution": "$\\tan 60^\\circ = \\sqrt{3}$, $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\tan 45^\\circ = 1$이므로\n$$\\dfrac{\\tan 60^\\circ}{\\cos 30^\\circ} - (\\sin 45^\\circ)^2 \\times \\tan 45^\\circ = \\dfrac{\\sqrt{3}}{\\frac{\\sqrt{3}}{2}} - \\left(\\dfrac{\\sqrt{2}}{2}\\right)^2 \\times 1 = 2 - \\dfrac{1}{2} = \\dfrac{3}{2}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각 $30^\\circ, 45^\\circ, 60^\\circ$의 삼각비 값을 대입해 나눗셈과 거듭제곱을 계산한다.",
    "level": "하",
    "primaryMethod": "특수각 삼각비 값을 대입하고 번분수와 제곱을 차례로 계산한다.",
    "decisiveStep": "$\\frac{\\sqrt{3}}{\\sqrt{3}/2} = 2$와 $(\\frac{\\sqrt{2}}{2})^2 = \\frac{1}{2}$을 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "단순 덧셈에서 나눗셈과 제곱이 포함된 혼합 식으로 발전시켰다."
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_02",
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
          "특수각 삼각비 대입 및 유리수 연산"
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
    "conceptClusterKey": "단위 사분원에서 삼각비 선분과 여각 읽기",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 값"
    ],
    "content": "3. 중심이 $O$이고 반지름이 $1$인 사분원에서 호의 한 끝을 $A$라 하자. $A$를 지나 $OA$에 수직인 직선과 만나는 반직선 $OB$가 $\\angle AOB=38^\\circ$를 이룬다. 이 반직선과 호의 교점을 $C$, $C$에서 $OA$에 내린 수선의 발을 $D$라 하자. $\\overline{OD}\\approx0.79$, $\\overline{CD}\\approx0.62$, $\\overline{AB}\\approx0.78$일 때, 보기에서 옳은 것만을 있는 대로 고른 것은? (단, 소수는 소수점 아래 셋째 자리에서 반올림한 값이다.) (4점)<br><div class=\"note-box\"><div style=\"text-align:center;font-weight:600;margin-bottom:4px;\">보기</div>ㄱ. $\\sin 38^\\circ \\approx 0.62$<br>ㄴ. $\\cos 52^\\circ \\approx 0.79$<br>ㄷ. $\\tan 38^\\circ \\approx 0.78$</div>",
    "choices": [
      "① ㄱ",
      "② ㄱ, ㄷ",
      "③ ㄴ, ㄷ",
      "④ ㄴ",
      "⑤ ㄱ, ㄴ"
    ],
    "answer": "②",
    "solution": "반지름의 길이가 $1$인 사분원에서 $\\overline{\\mathrm{OC}} = \\overline{\\mathrm{OA}} = 1$이다.\n직각삼각형 $\\mathrm{OCD}$에서 $\\sin 38^\\circ = \\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{OC}}} \\approx 0.62$이므로 ㄱ은 옳다.\n또한 $\\angle\\mathrm{OCD} = 90^\\circ - 38^\\circ = 52^\\circ$이므로 $\\cos 52^\\circ = \\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{OC}}} \\approx 0.62$이다. 따라서 ㄴ은 옳지 않다.\n직각삼각형 $\\mathrm{OAB}$에서 $\\tan 38^\\circ = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{OA}}} \\approx 0.78$이므로 ㄷ은 옳다.\n그러므로 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "반지름 1 사분원에 중심각 38°, 직각삼각형 OCD 및 접선 AB 도식 엔진 연동 대기",
      "diagramType": "unit_quarter_circle_trig",
      "elements": [
        "사분원 반지름 1",
        "각 38°",
        "OD=0.79",
        "CD=0.62",
        "AB=0.78"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원에서 $\\sin, \\cos, \\tan$에 대응하는 선분과 여각 $52^\\circ$의 삼각비를 함께 판별한다.",
    "level": "중",
    "primaryMethod": "반지름 $1$인 사분원의 높이 $\\overline{\\mathrm{CD}}=\\sin 38^\\circ=\\cos 52^\\circ$, 접선 $\\overline{\\mathrm{AB}}=\\tan 38^\\circ$임을 구분한다.",
    "decisiveStep": "여각 $\\angle\\mathrm{OCD}=52^\\circ$를 찾아 $\\cos 52^\\circ = 0.62$임을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "사분원과 삼각비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "단일 각 읽기에서 여각 52도의 코사인을 섞어 선분 대응 이해도를 점검했다."
    },
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          "반지름 1인 사분원",
          "∠AOB=38°",
          "OD=0.79, CD=0.62, AB=0.78"
        ],
        "condition": [],
        "goal": [
          "옳은 보기 고르기"
        ],
        "method": [
          "사분원 삼각비 선분 대응 및 여각"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "conceptClusterKey": "직각삼각형 내부 수선과 여각의 코사인",
    "category": "삼각비",
    "tags": [
      "직각삼각형",
      "닮음",
      "삼각비"
    ],
    "content": "4. 오른쪽 그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$, $\\overline{\\mathrm{BC}} = 7$, $\\overline{\\mathrm{AB}} = 25$인 직각삼각형 $\\mathrm{ABC}$에서 변 $\\mathrm{AB}$ 위의 점 $\\mathrm{D}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{E}$라 하자. $\\angle\\mathrm{BDE} = \\alpha$일 때, $\\cos\\alpha$의 값은? (4점)",
    "choices": [
      "① $\\dfrac{7}{24}$",
      "② $\\dfrac{24}{7}$",
      "③ $\\dfrac{17}{25}$",
      "④ $\\dfrac{7}{25}$",
      "⑤ $\\dfrac{24}{25}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AC}} = \\sqrt{25^2 - 7^2} = \\sqrt{625 - 49} = \\sqrt{576} = 24$$\n$\\triangle\\mathrm{DBE}$에서 $\\angle\\mathrm{DEB} = 90^\\circ$이므로 $\\alpha = 90^\\circ - \\angle\\mathrm{B} = \\angle\\mathrm{A}$이다.\n따라서 $\\cos\\alpha = \\cos A = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{24}{25}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "∠C=90°, BC=7, AB=25인 △ABC 내부 DE⊥BC 도식 엔진 연동 대기",
      "diagramType": "triangle_internal_perpendicular",
      "elements": [
        "△ABC(∠C=90°)",
        "BC=7",
        "AB=25",
        "DE⊥BC",
        "∠BDE=α"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각의 위치와 구하는 삼각비를 $\\cos\\alpha$로 바꾸어 피타고라스 정리와 여각 관계를 적용한다.",
    "level": "중",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{AC}}=24$를 구한 뒤 $\\alpha = \\angle\\mathrm{A}$임을 이용해 $\\cos A$를 구한다.",
    "decisiveStep": "$\n\\alpha = 90^\\circ - \\angle\\mathrm{B} = \\angle\\mathrm{A}$임을 파악하고 빗변 $25$를 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "닮은 직각삼각형 삼각비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직각 꼭짓점을 C로 옮기고 빗변·한 변을 준 뒤 cos alpha를 묻도록 변형했다."
    },
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE_TRIG",
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          "직각삼각형 ABC(∠C=90°)",
          "BC=7, AB=25",
          "DE⊥BC, ∠BDE=α"
        ],
        "condition": [],
        "goal": [
          "cos α"
        ],
        "method": [
          "피타고라스 정리 및 여각 변환"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q04-problem.svg",
    "imageAlt": "빗변 AB 위 D에서 BC에 수선을 내려 E를 잡았다. 각 BDE를 α로 표시했다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q04-solution.svg",
    "solutionImageAlt": "B를 공유하는 두 직각삼각형에서 α는 각 A와 같다. AC의 길이는 24이다.",
    "solutionImageCaption": "B를 공유하는 두 직각삼각형에서 α는 각 A와 같다. AC의 길이는 24이다."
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
    "conceptClusterKey": "삼각비 대소 관계와 세 제곱근 식 간단히 하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 크기",
      "제곱근의 성질"
    ],
    "content": "5. $45^\\circ < \\angle\\mathrm{A} < 90^\\circ$일 때, 다음 식을 간단히 한 것으로 옳은 것은? (4점)<br>$$\\sqrt{(\\sin A - \\cos A)^2} + \\sqrt{(\\cos A - \\tan A)^2} - \\sqrt{(1 - \\sin A)^2}$$",
    "choices": [
      "① $\\tan A - 2\\cos A + 1$",
      "② $2\\cos A - 2\\sin A + \\tan A - 1$",
      "③ $2\\sin A - 2\\cos A + \\tan A - 1$",
      "④ $1 - \\tan A$",
      "⑤ $2\\sin A + \\tan A - 1$"
    ],
    "answer": "③",
    "solution": "$45^\\circ < A < 90^\\circ$일 때 $\\cos A < \\sin A < 1 < \\tan A$이므로\n$\\sin A - \\cos A > 0$, $\\cos A - \\tan A < 0$, $1 - \\sin A > 0$이다.\n따라서 각 근호를 풀면\n$$\\sqrt{(\\sin A - \\cos A)^2} = \\sin A - \\cos A$$\n$$\\sqrt{(\\cos A - \\tan A)^2} = -(\\cos A - \\tan A) = \\tan A - \\cos A$$\n$$\\sqrt{(1 - \\sin A)^2} = 1 - \\sin A$$\n그러므로 주어진 식은\n$$(\\sin A - \\cos A) + (\\tan A - \\cos A) - (1 - \\sin A) = 2\\sin A - 2\\cos A + \\tan A - 1$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$45^\\circ < A < 90^\\circ$에서 $\\cos A < \\sin A < 1 < \\tan A$인 대소 관계를 이용해 세 근호를 푼다.",
    "level": "중",
    "primaryMethod": "각 범위에서 $\\cos A < \\sin A < 1 < \\tan A$로 부호를 판정해 절댓값 기호를 벗긴다.",
    "decisiveStep": "$\\sin A - \\cos A > 0$과 $\\cos A - \\tan A < 0$의 부호를 정확히 구분하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 대소 관계",
      "l4": "제곱근과 삼각비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 항 근호에서 sin A와 cos A의 차를 포함한 세 항 근호 식으로 발전시켰다."
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_TRIG_RATIO_ORDER"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          "45°<∠A<90°",
          "제곱근 식"
        ],
        "condition": [],
        "goal": [
          "식 간단히 하기"
        ],
        "method": [
          "삼각비 크기 비교 후 근호 풀기"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비 대소 비교와 큰 것부터 나열하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 대소 관계"
    ],
    "content": "6. <보기>의 삼각비의 값을 **큰 것부터** 차례로 나열한 것은? (4점)<br><div class=\"note-box\"><div style=\"text-align:center;font-weight:600;margin-bottom:4px;\">보기</div>ㄱ. $\\sin 25^\\circ$　ㄴ. $\\cos 40^\\circ$　ㄷ. $\\sin 40^\\circ$　ㄹ. $\\tan 50^\\circ$</div>",
    "choices": [
      "① ㄹ, ㄴ, ㄷ, ㄱ",
      "② ㄴ, ㄹ, ㄷ, ㄱ",
      "③ ㄹ, ㄴ, ㄱ, ㄷ",
      "④ ㄹ, ㄷ, ㄴ, ㄱ",
      "⑤ ㄱ, ㄷ, ㄴ, ㄹ"
    ],
    "answer": "①",
    "solution": "$\\cos 40^\\circ = \\sin(90^\\circ - 40^\\circ) = \\sin 50^\\circ$이다.\n$0^\\circ < 25^\\circ < 40^\\circ < 50^\\circ < 90^\\circ$에서 $\\sin x$의 값은 각이 클수록 커지고 모두 $1$보다 작으므로\n$$\\sin 25^\\circ < \\sin 40^\\circ < \\sin 50^\\circ = \\cos 40^\\circ < 1$$\n한편 $50^\\circ > 45^\\circ$이므로 $\\tan 50^\\circ > \\tan 45^\\circ = 1$이다.\n따라서 큰 것부터 차례로 나열하면 ㄹ, ㄴ, ㄷ, ㄱ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여각 변환 $\\cos 40^\\circ = \\sin 50^\\circ$와 기준값 $1$을 이용해 내림차순으로 나열한다.",
    "level": "중",
    "primaryMethod": "$\\cos 40^\\circ = \\sin 50^\\circ$로 통일하고 $\\tan 50^\\circ > 1$을 비교해 큰 순서로 배열한다.",
    "decisiveStep": "‘큰 것부터’ 조건을 확인하고 $\\cos 40^\\circ$와 $\\sin 40^\\circ$의 대소를 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 대소 관계",
      "l4": "삼각비 순서 나열"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "작은 순서 나열에서 큰 순서 나열 및 같은 각의 sin·cos 비교로 전환했다."
    },
    "crossConceptKeys": [
      "CC_TRIG_RATIO_ORDER",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          "보기 네 삼각비"
        ],
        "condition": [
          "큰 것부터 나열"
        ],
        "goal": [
          "순서 나열"
        ],
        "method": [
          "여각 변환 및 1 기준 비교"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "직각삼각형의 외심·무게중심과 삼각비 역추적",
    "category": "삼각비 활용",
    "tags": [
      "무게중심",
      "외심",
      "삼각비"
    ],
    "content": "7. 오른쪽 그림과 같이 $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 점 $\\mathrm{G}$는 삼각형 $\\mathrm{ABC}$의 무게중심이고, 점 $\\mathrm{D}$는 빗변 $\\mathrm{BC}$의 중점이다. $\\overline{\\mathrm{AB}} = 16\\,\\mathrm{cm}$이고 $\\cos B = \\dfrac{4}{5}$일 때, $\\overline{\\mathrm{GD}}$의 길이는? (4점)",
    "choices": [
      "① $\\dfrac{8}{3}\\,\\mathrm{cm}$",
      "② $4\\,\\mathrm{cm}$",
      "③ $\\dfrac{10}{3}\\,\\mathrm{cm}$",
      "④ $\\dfrac{16}{3}\\,\\mathrm{cm}$",
      "⑤ $\\dfrac{20}{3}\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\cos B = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{BC}}} = \\dfrac{16}{\\overline{\\mathrm{BC}}} = \\dfrac{4}{5}$이므로 $\\overline{\\mathrm{BC}} = 20\\,\\mathrm{cm}$이다.\n점 $\\mathrm{D}$는 직각삼각형 $\\mathrm{ABC}$의 빗변의 중점(외심)이므로\n$$\\overline{\\mathrm{AD}} = \\dfrac{1}{2}\\overline{\\mathrm{BC}} = 10\\,\\mathrm{cm}$$\n무게중심 $\\mathrm{G}$는 중선 $\\mathrm{AD}$를 꼭짓점 $\\mathrm{A}$로부터 $2 : 1$로 나누므로\n$$\\overline{\\mathrm{GD}} = \\dfrac{1}{3}\\overline{\\mathrm{AD}} = \\dfrac{10}{3}\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "∠A=90°, AB=16cm, 무게중심 G, 빗변 중점 D 도식 엔진 연동 대기",
      "diagramType": "right_triangle_centroid_circumcenter",
      "elements": [
        "직각삼각형 ABC",
        "중점 D",
        "무게중심 G",
        "AB=16cm"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각비 조건으로 빗변 길이를 먼저 구한 뒤 직각삼각형의 외심과 무게중심 성질로 $\\overline{\\mathrm{GD}}$를 역추적한다.",
    "level": "중",
    "primaryMethod": "$\\cos B = \\frac{4}{5}$로 $\\overline{\\mathrm{BC}}=20$을 구하고, 외심($\\overline{\\mathrm{AD}}=10$)과 무게중심($\\overline{\\mathrm{GD}}=\\frac{1}{3}\\overline{\\mathrm{AD}}$)을 차례로 적용한다.",
    "decisiveStep": "$\n\\overline{\\mathrm{AD}} = \\frac{1}{2}\\overline{\\mathrm{BC}}$와 $\\overline{\\mathrm{GD}} = \\frac{1}{3}\\overline{\\mathrm{AD}}$를 연결하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "삼각형의 오심과 삼각비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "GD를 주고 sin B를 구하던 원본과 반대로 cos B를 주고 GD를 구하도록 역할을 바꿨다."
    },
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          "직각삼각형 ABC(∠A=90°)",
          "무게중심 G, 중점 D",
          "AB=16cm",
          "cos B = 4/5"
        ],
        "condition": [],
        "goal": [
          "선분 GD의 길이"
        ],
        "method": [
          "삼각비→외심→무게중심"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q07-problem.svg",
    "imageAlt": "A가 직각이고 빗변 BC의 중점 D와 무게중심 G가 중선 AD 위에 놓인다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q07-solution.svg",
    "solutionImageAlt": "빗변 BC는 20이다. 중선 AD 위에서 AG와 GD는 2 대 1로 나뉜다.",
    "solutionImageCaption": "빗변 BC는 20이다. 중선 AD 위에서 AG와 GD는 2 대 1로 나뉜다."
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
    "conceptClusterKey": "사분원 내 직각삼각형 둘레의 삼각비 표현",
    "category": "삼각비",
    "tags": [
      "사분원",
      "여각의 삼각비"
    ],
    "content": "8. 제$1$사분면에 중심이 원점 $O$이고 반지름이 $1$인 사분원이 있다. $A$는 양의 $x$축 위 호의 끝점, $B$는 호 내부의 점, $C$는 $B$에서 $x$축에 내린 수선의 발이다. $\\angle\\mathrm{AOB} = a^\\circ$, $\\angle\\mathrm{OBC} = b^\\circ$($\\overline{\\mathrm{BC}}\\perp x\\text{축}$)이다. 이때 $\\triangle\\mathrm{OBC}$의 둘레의 길이를 $b^\\circ$의 삼각비를 사용하여 나타낸 것은? (4점)",
    "choices": [
      "① $1 + \\cos b^\\circ + \\tan b^\\circ$",
      "② $\\sin b^\\circ + \\cos b^\\circ$",
      "③ $1 + \\sin b^\\circ + \\tan b^\\circ$",
      "④ $1 + \\sin b^\\circ + \\cos b^\\circ$",
      "⑤ $2(\\sin b^\\circ + \\cos b^\\circ)$"
    ],
    "answer": "④",
    "solution": "반지름의 길이가 $1$이므로 $\\overline{\\mathrm{OB}} = 1$이다.\n직각삼각형 $\\mathrm{OBC}$에서 $\\angle\\mathrm{OCB} = 90^\\circ$이고 $\\angle\\mathrm{OBC} = b^\\circ$이므로\n$$\\overline{\\mathrm{OC}} = \\overline{\\mathrm{OB}}\\sin b^\\circ = \\sin b^\\circ, \\qquad \\overline{\\mathrm{BC}} = \\overline{\\mathrm{OB}}\\cos b^\\circ = \\cos b^\\circ$$\n따라서 $\\triangle\\mathrm{OBC}$의 둘레의 길이는\n$$\\overline{\\mathrm{OB}} + \\overline{\\mathrm{OC}} + \\overline{\\mathrm{BC}} = 1 + \\sin b^\\circ + \\cos b^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "좌표평면 위 반지름 1 사분원과 △OBC(∠AOB=a°, ∠OBC=b°) 도식 엔진 연동 대기",
      "diagramType": "coordinate_quarter_circle",
      "elements": [
        "원점 O",
        "호 위 점 B",
        "수선의 발 C",
        "∠AOB=a°",
        "∠OBC=b°"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표 대신 $\\triangle\\mathrm{OBC}$의 둘레의 길이를 각 $b^\\circ$에 대한 삼각비로 표현하도록 목표를 전환했다.",
    "level": "중",
    "primaryMethod": "기준각 $b^\\circ$의 대변 $\\overline{\\mathrm{OC}}=\\sin b^\\circ$, 밑변 $\\overline{\\mathrm{BC}}=\\cos b^\\circ$를 구해 빗변 $1$과 더한다.",
    "decisiveStep": "$\\angle\\mathrm{OBC}=b^\\circ$를 기준으로 대변과 밑변을 정확히 매칭하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "사분원과 변의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "점 B의 좌표 표현에서 삼각형 OBC의 둘레 표현으로 목표를 전환했다."
    },
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          "반지름 1 사분원",
          "∠AOB=a°, ∠OBC=b°"
        ],
        "condition": [],
        "goal": [
          "△OBC 둘레의 길이"
        ],
        "method": [
          "기준각 b°에 대한 sin, cos 정의"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q08-solution.svg",
    "solutionImageAlt": "각 b의 맞은편 OC는 sin b, 이웃한 BC는 cos b이고, 빗변 OB는 1이다.",
    "solutionImageCaption": "각 b의 맞은편 OC는 sin b, 이웃한 BC는 cos b이고, 빗변 OB는 1이다.",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q08-problem.svg"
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
    "conceptClusterKey": "내접 정십이각형의 넓이로 원의 반지름 구하기",
    "category": "삼각비 활용",
    "tags": [
      "다각형의 넓이",
      "정십이각형",
      "삼각비"
    ],
    "content": "9. 다음 그림과 같이 원 $\\mathrm{O}$에 내접하는 정십이각형의 넓이가 $108\\,\\mathrm{cm}^2$일 때, 이 원의 반지름의 길이는? (4점)",
    "choices": [
      "① $6\\,\\mathrm{cm}$",
      "② $3\\sqrt{2}\\,\\mathrm{cm}$",
      "③ $4\\,\\mathrm{cm}$",
      "④ $3\\,\\mathrm{cm}$",
      "⑤ $12\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "원의 반지름의 길이를 $r\\,\\mathrm{cm}$($r > 0$)라 하자.\n정십이각형은 꼭짓각이 $\\dfrac{360^\\circ}{12} = 30^\\circ$이고 두 변의 길이가 $r\\,\\mathrm{cm}$인 합동인 이등변삼각형 $12$개로 나누어진다.\n따라서 정십이각형의 넓이는\n$$12 \\times \\left(\\dfrac{1}{2} \\times r \\times r \\times \\sin 30^\\circ\\right) = 12 \\times \\dfrac{1}{2} r^2 \\times \\dfrac{1}{2} = 3r^2$$\n$3r^2 = 108$에서 $r^2 = 36$이므로 $r = 6\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 O에 내접하는 정십이각형 도식 엔진 연동 대기",
      "diagramType": "inscribed_regular_dodecagon",
      "elements": [
        "원 O",
        "내접 정십이각형"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름에서 넓이를 구하던 정팔각형 문제를 넓이에서 반지름을 구하는 정십이각형 역방향 문제로 발전시켰다.",
    "level": "중",
    "primaryMethod": "중심각 $\\frac{360^\\circ}{12}=30^\\circ$인 삼각형 $12$개의 넓이 합 $3r^2=108$을 푼다.",
    "decisiveStep": "정십이각형 한 중심각이 $30^\\circ$임을 구하고 방정식 $3r^2=108$을 세우는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "다각형의 길이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "정팔각형 넓이 순방향 계산에서 정십이각형 반지름 역추적으로 발전시켰다."
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          "원 O에 내접하는 정십이각형",
          "넓이 108 cm²"
        ],
        "condition": [],
        "goal": [
          "원의 반지름 길이"
        ],
        "method": [
          "12개 이등변삼각형 분할 넓이 공식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q09-problem.svg",
    "imageAlt": "원 O에 정십이각형이 내접한다. 반지름 값은 표시하지 않았다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q09-solution.svg",
    "solutionImageAlt": "한 조각은 중심각 30도이고 두 변의 길이가 r인 이등변삼각형이다.",
    "solutionImageCaption": "한 조각은 중심각 30도이고 두 변의 길이가 r인 이등변삼각형이다."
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
    "conceptClusterKey": "제1사분면을 지나는 직선의 절편·기울기와 삼각비",
    "category": "삼각비 활용",
    "tags": [
      "일차함수",
      "삼각비",
      "피타고라스 정리"
    ],
    "content": "10. 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 각각 직선 $y = mx + n$과 $x$축, $y$축의 교점이고 $\\overline{\\mathrm{AB}}\\perp\\overline{\\mathrm{OH}}$, $\\overline{\\mathrm{OH}} = \\dfrac{24}{5}$이다. $\\angle\\mathrm{BAO} = \\alpha$라 할 때 $\\sin\\alpha = \\dfrac{4}{5}$이면 상수 $m$, $n$에 대하여 $m + n$의 값은? (단, $\\mathrm{O}$는 원점이고, $A$, $B$는 각각 $x$축과 $y$축의 양의 부분 위에 있고, $H$는 $O$에서 $AB$에 내린 수선의 발이다.) (4점)",
    "choices": [
      "① $\\dfrac{32}{3}$",
      "② $\\dfrac{20}{3}$",
      "③ $\\dfrac{28}{3}$",
      "④ $\\dfrac{16}{3}$",
      "⑤ $\\dfrac{22}{3}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{OAB}$에서 $\\sin\\alpha = \\dfrac{\\overline{\\mathrm{OB}}}{\\overline{\\mathrm{AB}}} = \\dfrac{4}{5}$이므로 $\\overline{\\mathrm{OB}} = 4k$, $\\overline{\\mathrm{AB}} = 5k$($k > 0$)라 두면 피타고라스 정리에 의해 $\\overline{\\mathrm{OA}} = 3k$이다.\n$\\triangle\\mathrm{OAB}$의 넓이를 두 가지 방법으로 나타내면\n$$\\dfrac{1}{2} \\times 3k \\times 4k = \\dfrac{1}{2} \\times 5k \\times \\dfrac{24}{5} \\implies 6k^2 = 12k \\implies k = 2$$\n따라서 $\\overline{\\mathrm{OA}} = 6$, $\\overline{\\mathrm{OB}} = 8$이고 두 절편이 양수이므로 $\\mathrm{A}(6, 0)$, $\\mathrm{B}(0, 8)$이다.\n그러므로 기울기 $m = -\\dfrac{8}{6} = -\\dfrac{4}{3}$, $y$절편 $n = 8$이므로 $m + n = -\\dfrac{4}{3} + 8 = \\dfrac{20}{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "제1사분면을 지나는 직선 y=mx+n과 절편 A(6,0), B(0,8), 수선 OH 도식 엔진 연동 대기",
      "diagramType": "line_intercept_altitude",
      "elements": [
        "직선 y=mx+n",
        "A(6,0)",
        "B(0,8)",
        "수선 OH=24/5",
        "∠BAO=α"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면 통과 조건(음의 기울기)과 $\\sin\\alpha$ 조건으로 전환하여 넓이 등식으로 직선 식을 구한다.",
    "level": "중",
    "primaryMethod": "$\\sin\\alpha=\\frac{4}{5}$에서 $3k, 4k, 5k$를 두고 넓이 등식으로 $k=2$를 구한 뒤 음의 기울기 부호에 주의한다.",
    "decisiveStep": "직선이 제1사분면을 지나므로 기울기 $m = -\\frac{4}{3} < 0$임을 부호에 반영하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "좌표평면과 삼각비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제2사분면·tan 조건에서 제1사분면·sin 조건으로 바꾸어 기울기 부호 판단을 추가했다."
    },
    "crossConceptKeys": [
      "CC_LINE_SLOPE_TANGENT",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          "직선 y=mx+n",
          "OH=24/5",
          "sin α = 4/5",
          "제1사분면 통과"
        ],
        "condition": [],
        "goal": [
          "m + n"
        ],
        "method": [
          "비례상수 설정 및 삼각형 넓이 등식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q10-problem.svg",
    "imageAlt": "양의 두 축과 직선 AB가 만드는 삼각형에서 원점 O의 수선이 AB와 H에서 만난다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q10-solution.svg",
    "solutionImageAlt": "밑변을 OA로 잡으면 높이 OB이고, 밑변을 AB로 잡으면 높이 OH이다.",
    "solutionImageCaption": "밑변을 OA로 잡으면 높이 OB이고, 밑변을 AB로 잡으면 높이 OH이다."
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
    "conceptClusterKey": "둔각삼각형에서 수선 연장선과 피타고라스 정리로 거리 구하기",
    "category": "삼각비 활용",
    "tags": [
      "삼각비와 길이",
      "둔각삼각형",
      "피타고라스 정리"
    ],
    "content": "11. 다음 그림과 같이 $\\overline{\\mathrm{AC}} = 8\\,\\mathrm{m}$, $\\overline{\\mathrm{BC}} = 12\\,\\mathrm{m}$, $\\angle\\mathrm{ACB} = 120^\\circ$일 때, 두 지점 $\\mathrm{A}$와 $\\mathrm{B}$ 사이의 거리는? (4점)",
    "choices": [
      "① $4\\sqrt{7}\\,\\mathrm{m}$",
      "② $4\\sqrt{17}\\,\\mathrm{m}$",
      "③ $4\\sqrt{21}\\,\\mathrm{m}$",
      "④ $4\\sqrt{13}\\,\\mathrm{m}$",
      "⑤ $4\\sqrt{19}\\,\\mathrm{m}$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{A}$에서 직선 $\\mathrm{BC}$의 연장선에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\angle\\mathrm{ACH} = 180^\\circ - 120^\\circ = 60^\\circ$이다.\n직각삼각형 $\\mathrm{ACH}$에서\n$$\\overline{\\mathrm{CH}} = 8\\cos 60^\\circ = 4\\,\\mathrm{m}, \\qquad \\overline{\\mathrm{AH}} = 8\\sin 60^\\circ = 4\\sqrt{3}\\,\\mathrm{m}$$\n따라서 $\\overline{\\mathrm{BH}} = \\overline{\\mathrm{BC}} + \\overline{\\mathrm{CH}} = 12 + 4 = 16\\,\\mathrm{m}$이므로 직각삼각형 $\\mathrm{ABH}$에서\n$$\\overline{\\mathrm{AB}} = \\sqrt{16^2 + (4\\sqrt{3})^2} = \\sqrt{256 + 48} = \\sqrt{304} = 4\\sqrt{19}\\,\\mathrm{m}$$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "AC=8m, BC=12m, ∠ACB=120°인 둔각삼각형 ABC 도식 엔진 연동 대기",
      "diagramType": "obtuse_triangle_distance",
      "elements": [
        "△ABC",
        "AC=8m",
        "BC=12m",
        "∠ACB=120°"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "예각 $60^\\circ$에서 둔각 $120^\\circ$로 전환해 연장선 위에 수선을 내려 길이를 더하는 구조를 적용한다.",
    "level": "중",
    "primaryMethod": "외각 $60^\\circ$로 $\\overline{\\mathrm{CH}}=4, \\overline{\\mathrm{AH}}=4\\sqrt{3}$을 구한 뒤 $\\overline{\\mathrm{BH}}=12+4=16$을 적용한다.",
    "decisiveStep": "예각과 달리 $\\overline{\\mathrm{BH}}$를 차가 아닌 합($12+4$)으로 구하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "삼각비와 길이",
      "l4": "둔각삼각형의 변의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "끼인각 60도를 둔각 120도로 바꾸어 연장선 수선 보조선이 필요하도록 발전시켰다."
    },
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          "AC=8m, BC=12m, ∠ACB=120°"
        ],
        "condition": [],
        "goal": [
          "A와 B 사이의 거리"
        ],
        "method": [
          "연장선 수선 및 피타고라스 정리"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q11-problem.svg",
    "imageAlt": "C의 각이 120도인 삼각형에서 AC는 8 m, BC는 12 m이다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q11-solution.svg",
    "solutionImageAlt": "A에서 내린 수선은 BC의 연장선 위 H에 닿는다. BH는 BC와 CH의 합이다.",
    "solutionImageCaption": "A에서 내린 수선은 BC의 연장선 위 H에 닿는다. BH는 BC와 CH의 합이다."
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
    "conceptClusterKey": "삼각형 넓이 변화율 조건으로부터 한 변의 감소율 역추적",
    "category": "삼각비 활용",
    "tags": [
      "삼각형의 넓이",
      "백분율"
    ],
    "content": "12. 그림과 같이 넓이가 $S$인 삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B}$의 크기는 유지한 채 $\\overline{\\mathrm{AB}}$의 길이를 $25\\%$ 늘리고 $\\overline{\\mathrm{BC}}$의 길이를 $x\\%$ 줄였더니 새로운 삼각형 $\\mathrm{A}'\\mathrm{BC}'$의 넓이가 $0.9S$가 되었다. 이때 $x$의 값은? (4점)",
    "choices": [
      "① $30$",
      "② $28$",
      "③ $20$",
      "④ $25$",
      "⑤ $24$"
    ],
    "answer": "②",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이는 $S = \\dfrac{1}{2}\\overline{\\mathrm{AB}}\\cdot\\overline{\\mathrm{BC}}\\sin B$이다.\n$\\overline{\\mathrm{A}'\\mathrm{B}} = 1.25\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{BC}'} = \\left(1 - \\dfrac{x}{100}\\right)\\overline{\\mathrm{BC}}$이므로\n$$\\triangle\\mathrm{A}'\\mathrm{BC}' = \\dfrac{1}{2} \\times 1.25\\overline{\\mathrm{AB}} \\times \\left(1 - \\dfrac{x}{100}\\right)\\overline{\\mathrm{BC}}\\sin B = 1.25\\left(1 - \\dfrac{x}{100}\\right)S$$\n따라서 $1.25\\left(1 - \\dfrac{x}{100}\\right) = 0.9$이므로\n$$1 - \\dfrac{x}{100} = \\dfrac{0.9}{1.25} = 0.72 \\implies \\dfrac{x}{100} = 0.28 \\implies x = 28$$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "∠B를 공유하고 AB를 25% 늘린 뒤 BC를 x% 줄인 △A'BC' 도식 엔진 연동 대기",
      "diagramType": "scaled_triangle_area",
      "elements": [
        "△ABC",
        "△A'BC'",
        "공유각 B"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 변화율을 구하는 순방향에서 목표 넓이 $0.9S$를 주고 감소율 $x$를 역산하도록 전환했다.",
    "level": "중",
    "primaryMethod": "배율 곱 등식 $1.25(1 - \\frac{x}{100}) = 0.9$를 풀어 $x=28$을 구한다.",
    "decisiveStep": "$\n\\frac{0.9}{1.25} = 0.72$를 정확히 계산해 $1 - 0.72 = 0.28$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "삼각형의 넓이 변화"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "넓이 결과식을 주고 변의 증감률 x를 구하는 역추적형으로 발전시켰다."
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          "△ABC 넓이 S",
          "AB 25% 증가, BC x% 감소",
          "새 넓이 0.9S"
        ],
        "condition": [
          "∠B 유지"
        ],
        "goal": [
          "x의 값"
        ],
        "method": [
          "삼각비 넓이 공식 비례 방정식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q12-problem.svg",
    "imageAlt": "같은 각 B를 유지할 때 A′는 A보다 멀어지고 C′는 C보다 가까워진다. 길이를 재기 위한 그림은 아니다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q12-solution.svg",
    "solutionImageAlt": "같은 끼인각에서 A′B는 AB의 1.25배, BC′는 BC의 0.72배이다.",
    "solutionImageCaption": "같은 끼인각에서 A′B는 AB의 1.25배, BC′는 BC의 0.72배이다."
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
    "conceptClusterKey": "삼각비 표를 이용한 안전 장치 높이 계산",
    "category": "삼각비 활용",
    "tags": [
      "삼각비의 표",
      "높이 구하기"
    ],
    "content": "13. 수직 기둥 $AC$의 길이는 $10\\,\\mathrm{m}$이고, $A$는 위쪽 끝점, $C$는 아래쪽 끝점이다. $A$에 연결된 길이 $10\\,\\mathrm{m}$인 안전 줄 $AB$의 끝 $B$에 의자가 있다. $B$에서 선분 $AC$에 내린 수선의 발을 $H$라 할 때 $\\angle BAH=37^\\circ$이다. 기둥의 끝점 $\\mathrm{C}$가 지면으로부터 $0.5\\,\\mathrm{m}$ 높이에 있을 때, 의자 $\\mathrm{B}$의 지면으로부터의 높이 $h$는? (단, $\\sin 37^\\circ = 0.60$, $\\cos 37^\\circ = 0.80$, $\\tan 37^\\circ = 0.75$로 계산한다.) (4점)",
    "choices": [
      "① $8.5\\,\\mathrm{m}$",
      "② $2.5\\,\\mathrm{m}$",
      "③ $3.0\\,\\mathrm{m}$",
      "④ $4.5\\,\\mathrm{m}$",
      "⑤ $2.0\\,\\mathrm{m}$"
    ],
    "answer": "②",
    "solution": "점 $\\mathrm{B}$에서 연직선 $\\mathrm{AC}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 직각삼각형 $\\mathrm{ABH}$에서\n$$\\overline{\\mathrm{AH}} = 10\\cos 37^\\circ = 10 \\times 0.80 = 8.0\\,\\mathrm{m}$$\n점 $\\mathrm{A}$의 지면으로부터의 높이는 $\\overline{\\mathrm{AC}} + 0.5 = 10 + 0.5 = 10.5\\,\\mathrm{m}$이므로\n$$h = 10.5 - 8.0 = 2.5\\,\\mathrm{m}$$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "수직 기둥 AC=10m, 안전줄 AB=10m, ∠BAH=37°, 지면 높이 0.5m 도식 엔진 연동 대기",
      "diagramType": "pendulum_height_measurement",
      "elements": [
        "AC=10m",
        "AB=10m",
        "∠BAH=37°",
        "C 지면 높이 0.5m"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 소재와 각도($37^\\circ$)를 새로 구성해 코사인 값으로 수직 거리를 구해 높이를 계산한다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{AH}} = 10\\cos 37^\\circ = 8.0$을 구해 기준 높이 $10.5\\,\\mathrm{m}$에서 뺀다.",
    "decisiveStep": "표에서 $\\cos 37^\\circ = 0.80$을 선택하고 지면 높이 $0.5\\,\\mathrm{m}$를 더한 값에서 빼는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "삼각비의 표 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "소재와 각도(37도) 및 기준 길이를 새롭게 구성했다."
    },
    "crossConceptKeys": [
      "CC_TRIG_MEASUREMENT",
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          "AB=AC=10m",
          "∠BAH=37°",
          "C 지면 높이 0.5m",
          "37° 삼각비 표"
        ],
        "condition": [],
        "goal": [
          "지면 높이 h"
        ],
        "method": [
          "직각삼각형 cos 37° 적용"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q13-problem.svg",
    "imageAlt": "기둥 아래 C는 지면보다 0.5 m 위이고 의자 B는 수평선 BH 위에 있다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q13-solution.svg",
    "solutionImageAlt": "A에서 H까지 연직 거리 8 m를 A의 지면 기준 높이에서 빼야 한다.",
    "solutionImageCaption": "A에서 H까지 연직 거리 8 m를 A의 지면 기준 높이에서 빼야 한다."
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "직사각형 종이접기와 코사인 삼각비",
    "category": "삼각비 활용",
    "tags": [
      "종이접기",
      "피타고라스 정리",
      "삼각비"
    ],
    "content": "14. 직사각형 모양의 색종이 $\\mathrm{ABCD}$를 두 꼭짓점 $\\mathrm{A}$와 $\\mathrm{C}$가 겹치도록 접었다. 접은 선이 변 $AD$, $BC$와 만나는 점을 각각 $P$, $Q$라 하자. $\\overline{\\mathrm{AB}} = 8\\,\\mathrm{cm}$, $\\overline{\\mathrm{AP}} = 17\\,\\mathrm{cm}$이고 $\\angle\\mathrm{CPQ} = x$라 할 때, $\\cos x$의 값은? (5점)",
    "choices": [
      "① $\\dfrac{2\\sqrt{17}}{17}$",
      "② $\\dfrac{4}{17}$",
      "③ $\\dfrac{\\sqrt{17}}{17}$",
      "④ $\\dfrac{4\\sqrt{17}}{17}$",
      "⑤ $\\dfrac{\\sqrt{17}}{8}$"
    ],
    "answer": "③",
    "solution": "두 점 $\\mathrm{A}$와 $\\mathrm{C}$가 겹치도록 접었으므로 $\\overline{\\mathrm{PC}} = \\overline{\\mathrm{PA}} = 17\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{PDC}$에서 $\\overline{\\mathrm{DC}} = \\overline{\\mathrm{AB}} = 8\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{PD}} = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15\\,\\mathrm{cm}$$\n따라서 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AP}} + \\overline{\\mathrm{PD}} = 17 + 15 = 32\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{CQ}} = \\overline{\\mathrm{AQ}} = t\\,\\mathrm{cm}$라 두면 $\\overline{\\mathrm{BQ}} = (32 - t)\\,\\mathrm{cm}$이므로 직각삼각형 $\\mathrm{ABQ}$에서\n$$t^2 = 8^2 + (32 - t)^2 \\implies t^2 = 64 + 1024 - 64t + t^2 \\implies 64t = 1088 \\implies t = 17$$\n점 $\\mathrm{Q}$에서 $\\overline{\\mathrm{AD}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{AH}} = \\overline{\\mathrm{BQ}} = 32 - 17 = 15\\,\\mathrm{cm}$, $\\overline{\\mathrm{QH}} = 8\\,\\mathrm{cm}$이고 $\\overline{\\mathrm{PH}} = 17 - 15 = 2\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{PHQ}$에서 $\\overline{\\mathrm{PQ}} = \\sqrt{2^2 + 8^2} = \\sqrt{68} = 2\\sqrt{17}\\,\\mathrm{cm}$이다.\n접힌 각에 의해 $\\angle\\mathrm{APQ} = \\angle\\mathrm{CPQ} = x$이므로 $\\cos x = \\dfrac{\\overline{\\mathrm{PH}}}{\\overline{\\mathrm{PQ}}} = \\dfrac{2}{2\\sqrt{17}} = \\dfrac{\\sqrt{17}}{17}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "A와 C가 겹치도록 접은 직사각형 ABCD(AB=8, AP=17, ∠CPQ=x) 도식 엔진 연동 대기",
      "diagramType": "rectangle_fold_trig",
      "elements": [
        "직사각형 ABCD",
        "접선 PQ",
        "AB=8",
        "AP=17",
        "∠CPQ=x"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$8:15:17$ 직각삼각형 구조에서 두 번의 피타고라스 정리와 보조선 수선을 거쳐 $\\cos x$를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\mathrm{PD}}=15$와 $\\overline{\\mathrm{BQ}}=15$를 구해 $\\overline{\\mathrm{PH}}=2$, $\\overline{\\mathrm{PQ}}=2\\sqrt{17}$을 얻고 $\\cos x$를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{PH}} = \\overline{\\mathrm{AP}} - \\overline{\\mathrm{BQ}} = 17 - 15 = 2$를 찾아내어 $\\cos x = \\frac{\\overline{\\mathrm{PH}}}{\\overline{\\mathrm{PQ}}}$를 쓰는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "종이접기와 피타고라스 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "8:15:17 삼쌍으로 수치를 바꾸고 목표를 sin x에서 cos x로 전환했다."
    },
    "crossConceptKeys": [
      "CC_PAPER_FOLDING_SIMILARITY",
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          "직사각형 ABCD 종이접기",
          "AB=8cm, AP=17cm",
          "∠CPQ=x"
        ],
        "condition": [
          "A와 C가 겹침"
        ],
        "goal": [
          "cos x"
        ],
        "method": [
          "접힌 길이 합동 + 피타고라스 2회 + 수선"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q14-problem.svg",
    "imageAlt": "P와 Q를 잇는 선은 A와 C가 겹치도록 접은 선이고, x는 CP와 PQ 사이 각이다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q14-solution.svg",
    "solutionImageAlt": "같은 각 x를 직각삼각형 PHQ 안에서 읽는다. PH와 QH의 길이는 각각 2와 8이다.",
    "solutionImageCaption": "같은 각 x를 직각삼각형 PHQ 안에서 읽는다. PH와 QH의 길이는 각각 2와 8이다."
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "삼각비 좌표화와 넓이 비를 이용한 점의 좌표",
    "category": "삼각비 활용",
    "tags": [
      "좌표평면",
      "삼각형의 넓이 비",
      "삼각비"
    ],
    "content": "15. 그림의 $\\triangle\\mathrm{OAC}$에서 $\\angle\\mathrm{A} = 90^\\circ$, $\\overline{\\mathrm{OB}} = 15$, $\\cos\\angle\\mathrm{AOB} = \\dfrac{4}{5}$이고 점 $\\mathrm{B}$는 $x$축 양의 부분 위의 점이다. 선분 $\\mathrm{OB}$가 $\\triangle\\mathrm{OAC}$의 넓이를 $\\triangle\\mathrm{OAB} : \\triangle\\mathrm{OBC} = 2 : 1$로 나눌 때, 점 $\\mathrm{C}$의 좌표는? (단, $\\mathrm{O}$는 원점이고 점 $\\mathrm{A}$는 제$1$사분면 위의 점이다.) (5점)",
    "choices": [
      "① $\\left(\\dfrac{177}{10}, -\\dfrac{18}{5}\\right)$",
      "② $\\left(\\dfrac{183}{10}, -\\dfrac{18}{5}\\right)$",
      "③ $\\left(\\dfrac{102}{5}, -\\dfrac{36}{5}\\right)$",
      "④ $\\left(\\dfrac{171}{10}, -\\dfrac{18}{5}\\right)$",
      "⑤ $\\left(\\dfrac{177}{10}, -\\dfrac{24}{5}\\right)$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{OAB}$에서 $\\overline{\\mathrm{OB}} = 15$, $\\cos\\angle\\mathrm{AOB} = \\dfrac{4}{5}$이므로\n$$\\overline{\\mathrm{OA}} = 15 \\times \\dfrac{4}{5} = 12, \\qquad \\overline{\\mathrm{AB}} = \\sqrt{15^2 - 12^2} = 9$$\n$\\angle\\mathrm{AOB} = \\theta$라 하면 $\\sin\\theta = \\dfrac{3}{5}$이므로 점 $\\mathrm{A}$의 좌표는\n$$\\mathrm{A}(12\\cos\\theta,\\ 12\\sin\\theta) = \\left(12 \\times \\dfrac{4}{5},\\ 12 \\times \\dfrac{3}{5}\\right) = \\left(\\dfrac{48}{5},\\ \\dfrac{36}{5}\\right)$$\n두 삼각형 $\\triangle\\mathrm{OAB}$와 $\\triangle\\mathrm{OBC}$는 높이가 같고 넓이의 비가 $2 : 1$이므로 밑변의 비도 $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}} = 2 : 1$이다.\n따라서 점 $\\mathrm{B}(15, 0)$에 대하여 $\\mathrm{C}(x, y)$는\n$$x - 15 = \\dfrac{1}{2}\\left(15 - \\dfrac{48}{5}\\right) = \\dfrac{27}{10} \\implies x = 15 + \\dfrac{27}{10} = \\dfrac{177}{10}$$\n$$y - 0 = \\dfrac{1}{2}\\left(0 - \\dfrac{36}{5}\\right) = -\\dfrac{18}{5}$$\n그러므로 점 $\\mathrm{C}$의 좌표는 $\\left(\\dfrac{177}{10}, -\\dfrac{18}{5}\\right)$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "좌표평면 위 ∠A=90°, OB=15, △OAB:△OBC=2:1인 △OAC 도식 엔진 연동 대기",
      "diagramType": "coordinate_triangle_area_ratio",
      "elements": [
        "원점 O",
        "A(9.6, 7.2)",
        "B(15, 0)",
        "C(17.7, -3.6)"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\cos\\angle\\mathrm{AOB}$ 조건과 $2:1$ 넓이 비를 결합해 점 $\\mathrm{A}$의 좌표와 점 $\\mathrm{C}$의 좌표를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "점 $\\mathrm{A}(\\frac{48}{5}, \\frac{36}{5})$을 구한 뒤 $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}} = 2 : 1$을 이용해 $\\mathrm{C}$의 좌표를 구한다.",
    "decisiveStep": "넓이 이등분($1:1$)이 아닌 $2:1$ 분할로부터 $\\overline{\\mathrm{BC}} = \\frac{1}{2}\\overline{\\mathrm{AB}}$를 좌표 차에 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "삼각비와 길이",
      "l4": "좌표평면과 넓이 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "넓이 이등분(1:1)에서 2:1 분할로 발전시켜 좌표 비율 계산이 필요하게 했다."
    },
    "crossConceptKeys": [
      "CC_COORDINATE_TRIG",
      "CC_SHARED_HEIGHT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          "∠A=90°, OB=15",
          "cos ∠AOB = 4/5",
          "△OAB:△OBC = 2:1"
        ],
        "condition": [
          "B는 x축 양의 부분"
        ],
        "goal": [
          "점 C의 좌표"
        ],
        "method": [
          "삼각비 좌표화 + 밑변 비 2:1"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q15-problem.svg",
    "imageAlt": "OB가 삼각형 OAC를 두 삼각형으로 나눈다. A와 C의 좌표는 표시하지 않았다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q15-solution.svg",
    "solutionImageAlt": "두 삼각형 OAB와 OBC의 높이가 같으므로 밑변 AB와 BC의 비도 2 대 1이다.",
    "solutionImageCaption": "두 삼각형 OAB와 OBC의 높이가 같으므로 밑변 AB와 BC의 비도 2 대 1이다."
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "중심거리와 현의 길이로 원의 반지름 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "16. 다음 그림의 원 $\\mathrm{O}$에서 중심 $\\mathrm{O}$에서 두 현 $\\mathrm{AB}$, $\\mathrm{CD}$에 내린 수선의 발을 각각 $\\mathrm{M}$, $\\mathrm{N}$이라 하자. $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}} = 5\\,\\mathrm{cm}$이고 $\\overline{\\mathrm{AB}} = 24\\,\\mathrm{cm}$일 때, 이 원의 반지름의 길이는? (3점)",
    "choices": [
      "① $14\\,\\mathrm{cm}$",
      "② $10\\,\\mathrm{cm}$",
      "③ $12\\,\\mathrm{cm}$",
      "④ $13\\,\\mathrm{cm}$",
      "⑤ $11\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "원의 중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$에 내린 수선은 그 현을 이등분하므로\n$$\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = \\dfrac{24}{2} = 12\\,\\mathrm{cm}$$\n직각삼각형 $\\mathrm{OAM}$에서 피타고라스 정리에 의해 원의 반지름의 길이 $r$은\n$$r = \\overline{\\mathrm{OA}} = \\sqrt{\\overline{\\mathrm{OM}}^2 + \\overline{\\mathrm{AM}}^2} = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 O에서 중심거리 OM=ON=5cm인 두 현 AB=24cm, CD 도식 엔진 연동 대기",
      "diagramType": "circle_chords_equal_distance",
      "elements": [
        "원 O",
        "현 AB=24cm",
        "현 CD",
        "OM=ON=5cm"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 주고 중심거리를 구하던 문제에서 중심거리를 주고 반지름을 구하도록 전환했다.",
    "level": "하",
    "primaryMethod": "현을 이등분해 반현 $12\\,\\mathrm{cm}$를 얻고 중심거리 $5\\,\\mathrm{cm}$와 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{AM}}=12$를 구해 $5^2+12^2=13^2$으로 반지름을 구하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "현의 수직이등분"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "구하는 대상을 중심거리 x에서 원의 반지름으로 바꾸었다."
    },
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          "원 O",
          "OM=ON=5cm",
          "AB=24cm"
        ],
        "condition": [],
        "goal": [
          "원의 반지름 길이"
        ],
        "method": [
          "현 이등분 + 피타고라스 정리"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q16-problem.svg",
    "imageAlt": "원 O의 두 현에 내린 수선의 발은 M과 N이다. 두 수선의 길이는 각각 5 cm이다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q16-solution.svg",
    "solutionImageAlt": "직각삼각형 OAM의 두 직각변은 5와 12이며, 반지름 OA가 빗변이다.",
    "solutionImageCaption": "직각삼각형 OAM의 두 직각변은 5와 12이며, 반지름 OA가 빗변이다."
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
    "conceptClusterKey": "중심거리가 같은 두 현과 이등변삼각형 외각",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 길이",
      "이등변삼각형"
    ],
    "content": "17. 원 $\\mathrm{O}$의 중심에서 두 현 $\\mathrm{AB}$와 $\\mathrm{AC}$에 이르는 거리가 같고 $\\angle\\mathrm{A} = 48^\\circ$일 때, 선분 $\\mathrm{AB}$를 점 $\\mathrm{B}$ 너머로 연장한 반직선 위의 점 $\\mathrm{D}$에 대하여 $\\angle\\mathrm{CBD}$의 크기는? (4점)",
    "choices": [
      "① $66^\\circ$",
      "② $112^\\circ$",
      "③ $132^\\circ$",
      "④ $114^\\circ$",
      "⑤ $108^\\circ$"
    ],
    "answer": "④",
    "solution": "원 $\\mathrm{O}$의 중심에서 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이다.\n$\\triangle\\mathrm{ABC}$는 이등변삼각형이므로\n$$\\angle\\mathrm{ABC} = \\angle\\mathrm{ACB} = \\dfrac{180^\\circ - 48^\\circ}{2} = 66^\\circ$$\n따라서 $\\angle\\mathrm{CBD}$는 $\\angle\\mathrm{ABC}$의 외각이므로\n$$\\angle\\mathrm{CBD} = 180^\\circ - 66^\\circ = 114^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 O 내접 △ABC(중심거리 같음, ∠A=48°) 및 AB 연장선 D 도식 엔진 연동 대기",
      "diagramType": "circle_equal_chords_exterior_angle",
      "elements": [
        "원 O",
        "△ABC",
        "∠A=48°",
        "연장선 D"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑각을 주고 꼭지각을 구하던 문항을 꼭지각을 주고 밑각의 외각을 구하도록 전환했다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}$에서 $\\angle\\mathrm{ABC}=66^\\circ$를 구한 뒤 외각 $180^\\circ - 66^\\circ = 114^\\circ$를 구한다.",
    "decisiveStep": "내각 $\\angle\\mathrm{ABC}$가 아니라 외각 $\\angle\\mathrm{CBD}$를 구하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심거리와 현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭지각 48도로 조건을 바꾸고 외각의 크기를 묻도록 목표를 전환했다."
    },
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          "원 O",
          "중심에서 AB, AC까지 거리 같음",
          "∠A=48°"
        ],
        "condition": [],
        "goal": [
          "외각 ∠CBD"
        ],
        "method": [
          "이등변삼각형 밑각 + 외각"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q17-solution.svg",
    "solutionImageAlt": "두 현 AB와 AC의 길이가 같아 삼각형 ABC가 이등변이다. D 쪽으로 연장할 때 나오는 바깥각은 114도이다.",
    "solutionImageCaption": "두 현 AB와 AC의 길이가 같아 삼각형 ABC가 이등변이다. D 쪽으로 연장할 때 나오는 바깥각은 114도이다."
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "두 접선 길이의 합 조건으로 중심거리 OP 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "삼각비"
    ],
    "content": "18. 다음 그림과 같이 $\\overline{\\mathrm{PA}}$, $\\overline{\\mathrm{PB}}$는 원 $\\mathrm{O}$의 접선이고 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 그 접점이다. $\\overline{\\mathrm{PA}} + \\overline{\\mathrm{PB}} = 10\\sqrt{3}$이고 $\\angle\\mathrm{APB} = 60^\\circ$일 때, $\\overline{\\mathrm{OP}}$의 길이는? (4점)",
    "choices": [
      "① $5\\sqrt{2}$",
      "② $5$",
      "③ $15$",
      "④ $10\\sqrt{3}$",
      "⑤ $10$"
    ],
    "answer": "⑤",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}} = 5\\sqrt{3}$이다.\n또한 $\\overline{\\mathrm{OA}} \\perp \\overline{\\mathrm{PA}}$, $\\overline{\\mathrm{OB}} \\perp \\overline{\\mathrm{PB}}$이고 $\\triangle\\mathrm{OAP} \\equiv \\triangle\\mathrm{OBP}$(RHS 합동)이므로\n$$\\angle\\mathrm{APO} = \\dfrac{1}{2}\\angle\\mathrm{APB} = 30^\\circ$$\n직각삼각형 $\\mathrm{OAP}$에서 $\\cos 30^\\circ = \\dfrac{\\overline{\\mathrm{PA}}}{\\overline{\\mathrm{OP}}}$이므로\n$$\\dfrac{\\sqrt{3}}{2} = \\dfrac{5\\sqrt{3}}{\\overline{\\mathrm{OP}}} \\implies \\overline{\\mathrm{OP}} = 10$$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 O와 외부 점 P에서 그은 두 접선 PA, PB(∠APB=60°) 도식 엔진 연동 대기",
      "diagramType": "circle_two_tangents",
      "elements": [
        "원 O",
        "점 P",
        "접점 A, B",
        "∠APB=60°"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 주고 두 접선의 합을 구하던 문제에서 두 접선의 합을 주고 $\\overline{\\mathrm{OP}}$를 구하도록 역전환했다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{PA}}=5\\sqrt{3}$과 $\\angle\\mathrm{APO}=30^\\circ$를 이용해 $\\cos 30^\\circ = \\frac{\\overline{\\mathrm{PA}}}{\\overline{\\mathrm{OP}}}$를 푼다.",
    "decisiveStep": "$\n\\tan 30^\\circ$가 아닌 $\\cos 30^\\circ$를 선택해 빗변 $\\overline{\\mathrm{OP}}$를 구하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "한 점에서 그은 두 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 접선의 합을 조건으로 주고 빗변 OP를 구하도록 역할을 전환했다."
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          "접선 PA, PB",
          "PA+PB=10√3",
          "∠APB=60°"
        ],
        "condition": [],
        "goal": [
          "선분 OP의 길이"
        ],
        "method": [
          "접선 길이 같음 + 직각삼각형 cos 30°"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q18-problem.svg",
    "imageAlt": "점 P에서 그은 두 접선이 원과 A와 B에서 만나고, 두 접선 사이 각은 60도이다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q18-solution.svg",
    "solutionImageAlt": "두 반지름이 접선과 수직이다. OP가 전체 각을 이등분하여 한쪽 각은 30도이다.",
    "solutionImageCaption": "두 반지름이 접선과 수직이다. OP가 전체 각을 이등분하여 한쪽 각은 30도이다."
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "원의 중심 작도 원리 판별(외심·내심·현의 수직이등분선)",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "원의 중심",
      "외심과 내심"
    ],
    "content": "19. <보기>에서 원의 중심을 찾기 위한 세 사람의 대화를 읽고 옳은 것만을 있는 대로 고른 것은? (4점)<br><div class=\"note-box\"><div style=\"text-align:center;font-weight:600;margin-bottom:4px;\">보기</div>서준: 원 위에 세 점을 잡아 삼각형을 만든 뒤, 두 변의 수직이등분선의 교점을 찾으면 돼.<br>하린: 원에 외접하는 삼각형을 그리고, 두 내각의 이등분선이 만나는 점을 찾으면 돼.<br>도윤: 원 위에 서로 다른 두 현을 긋고, 두 현의 중점을 연결한 선분의 중점을 찾으면 돼.</div>",
    "choices": [
      "① 서준",
      "② 서준, 도윤",
      "③ 서준, 하린, 도윤",
      "④ 서준, 하린",
      "⑤ 하린"
    ],
    "answer": "④",
    "solution": "• 서준: 원 위에 세 점을 잡아 만든 삼각형은 원에 내접하므로, 원은 이 삼각형의 외접원이다. 따라서 두 변의 수직이등분선의 교점(외심)이 곧 원의 중심이 된다. (옳음)\n• 하린: 원에 외접하는 삼각형에서 원은 이 삼각형의 내접원이다. 따라서 두 내각의 이등분선의 교점(내심)이 곧 원의 중심이 된다. (옳음)\n• 도윤: 서로 다른 두 현의 중점을 연결한 선분의 중점은 일반적으로 원의 중심이 아니다. 원을 복원하려면 서로 평행하지 않은 두 현을 택하고, 그 수직이등분선의 교점을 찾으면 된다. (옳지 않음)\n따라서 옳은 것은 서준, 하린이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 외심·내심과 원의 중심의 관계를 연결하여 옳은 대화 두 명을 판별한다.",
    "level": "하",
    "primaryMethod": "내접삼각형의 외심(서준)과 외접삼각형의 내심(하린)이 모두 원의 중심과 일치함을 판별한다.",
    "decisiveStep": "두 내접/외접 삼각형의 오심 조건이 원의 중심과 일치하는지 구분하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "원의 중심 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "단순 현의 수직이등분선 1명 정답에서 외접/내접 삼각형의 외심·내심 개념으로 확장해 2명이 참이 되도록 설계했다."
    },
    "crossConceptKeys": [
      "CC_CIRCLE_CENTER_CONSTRUCTION",
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          "세 사람의 대화 보기"
        ],
        "condition": [],
        "goal": [
          "옳은 대화 고르기"
        ],
        "method": [
          "외심·내심 및 수직이등분선 개념 판별"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q19-solution.svg",
    "solutionImageAlt": "내접삼각형의 두 변의 수직이등분선과 외접삼각형의 두 내각 이등분선은 중심 O에서 만난다. 두 현의 중점을 잇는 선분의 중점 K는 반례에서 O가 아니다.",
    "solutionImageCaption": "내접삼각형의 두 변의 수직이등분선과 외접삼각형의 두 내각 이등분선은 중심 O에서 만난다. 두 현의 중점을 잇는 선분의 중점 K는 반례에서 O가 아니다."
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
    "conceptClusterKey": "직사각형 내접원과 접선 DE의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "직사각형",
      "피타고라스 정리"
    ],
    "content": "20. 직사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AD}}=15\\,\\mathrm{cm}$, $\\overline{\\mathrm{AB}}=10\\,\\mathrm{cm}$이다. 원 $\\mathrm{O}$는 세 변 $\\mathrm{AB},\\mathrm{BC},\\mathrm{AD}$에 접하고, 점 $\\mathrm{E}$는 변 $\\mathrm{BC}$ 위에 있다. 선분 $\\mathrm{DE}$가 원 $\\mathrm{O}$에 접할 때, $\\overline{\\mathrm{DE}}$의 길이는? (5점)",
    "choices": [
      "① $10\\,\\mathrm{cm}$",
      "② $\\dfrac{23}{2}\\,\\mathrm{cm}$",
      "③ $15\\,\\mathrm{cm}$",
      "④ $\\dfrac{15}{2}\\,\\mathrm{cm}$",
      "⑤ $\\dfrac{25}{2}\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "직사각형의 세로의 길이가 $10\\,\\mathrm{cm}$이므로 내접하는 원 $\\mathrm{O}$의 반지름의 길이는 $5\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{DE}}$와 원 $\\mathrm{O}$의 접점을 $\\mathrm{T}$, 변 $\\mathrm{BC}$와의 접점을 $\\mathrm{V}$, 변 $\\mathrm{AD}$와의 접점을 $\\mathrm{U}$라 하자.\n점 $\\mathrm{D}$에서 원 $\\mathrm{O}$에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{DT}} = \\overline{\\mathrm{DU}} = 15 - 5 = 10\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{EC}} = x\\,\\mathrm{cm}$라 하면 $\\overline{\\mathrm{ET}} = \\overline{\\mathrm{EV}} = (15 - 5) - x = (10 - x)\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{DE}} = 10 + (10 - x) = (20 - x)\\,\\mathrm{cm}$$\n직각삼각형 $\\mathrm{ECD}$에서 피타고라스 정리에 의해\n$$10^2 + x^2 = (20 - x)^2 \\implies 100 + x^2 = 400 - 40x + x^2 \\implies 40x = 300 \\implies x = \\dfrac{15}{2}$$\n따라서 $\\overline{\\mathrm{DE}} = 20 - \\dfrac{15}{2} = \\dfrac{25}{2}\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "15x10 직사각형 세 변에 내접하는 원 O와 접선 DE 도식 엔진 연동 대기",
      "diagramType": "rectangle_three_side_incircle_tangent",
      "elements": [
        "직사각형 ABCD(15x10)",
        "원 O(r=5)",
        "접선 DE"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접원의 반지름과 두 접선 길이 같음을 이용해 $\\overline{\\mathrm{EC}}$를 먼저 구한 뒤 $\\overline{\\mathrm{DE}}$의 길이를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\mathrm{EC}}=x$로 두고 $\\overline{\\mathrm{DE}}=20-x$를 세워 직각삼각형 $\\mathrm{ECD}$에서 $x=\\frac{15}{2}$를 구한 뒤 $\\overline{\\mathrm{DE}}$를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{EC}}=\\frac{15}{2}$에서 멈추지 않고 $\\overline{\\mathrm{DE}}=20-\\frac{15}{2}=\\frac{25}{2}$까지 구하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선과 피타고라스 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "EC를 묻던 기존 문항에서 한 단계 더 나아가 빗변 DE의 길이를 구하도록 목표를 전환했다."
    },
    "crossConceptKeys": [
      "CC_RECTANGLE_INSCRIBED_CIRCLE_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          "가로 15cm, 세로 10cm 직사각형 ABCD",
          "세 변에 내접하는 원 O",
          "접선 DE"
        ],
        "condition": [],
        "goal": [
          "선분 DE의 길이"
        ],
        "method": [
          "접선 길이 같음 + 피타고라스 정리"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q20-problem.svg",
    "imageAlt": "직사각형의 세 변과 선분 DE에 원이 접하고 E는 BC 위에 있다. 그림은 축척 없는 예시이고 변의 길이는 표시된 10 cm와 15 cm를 따른다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q20-solution.svg",
    "solutionImageAlt": "D에서 DT와 DU가 같고, E에서 ET와 EV가 같은 접선 길이이다.",
    "solutionImageCaption": "D에서 DT와 DU가 같고, E에서 ET와 EV가 같은 접선 길이이다."
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형1",
    "sourceOrdinal": 21,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "삼각형 내접원 둘레 조건으로부터 접선 길이 역추적",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "원의 접선",
      "서술형"
    ],
    "content": "21. <서술형1> 원 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$에 내접하고, 점 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$는 각각 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$ 위의 접점이다. $\\triangle\\mathrm{ABC}$의 둘레의 길이가 $42\\,\\mathrm{cm}$이고 $\\overline{\\mathrm{AB}} = 15\\,\\mathrm{cm}$, $\\overline{\\mathrm{BD}} = 8\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{CF}}$의 길이를 구하시오. (7점)<br>($\\overline{\\mathrm{AD}}$의 길이 구하기 2점, 삼각형 둘레의 절반 이용 과정 2점, $\\overline{\\mathrm{CF}}$의 길이 구하기 3점)",
    "choices": [],
    "answer": "$6\\,\\mathrm{cm}$",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로\n$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AF}} = x$, $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BE}} = y$, $\\overline{\\mathrm{CE}} = \\overline{\\mathrm{CF}} = z$라 하자.\n$\\overline{\\mathrm{BD}} = 8\\,\\mathrm{cm}$, $\\overline{\\mathrm{AB}} = 15\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AB}} - \\overline{\\mathrm{BD}} = 15 - 8 = 7\\,\\mathrm{cm}$$\n따라서 $x = 7$, $y = 8$이다.\n$\\triangle\\mathrm{ABC}$의 둘레의 길이가 $42\\,\\mathrm{cm}$이므로\n$$2(x + y + z) = 42 \\implies x + y + z = 21$$\n여기에 $x = 7$, $y = 8$을 대입하면 $7 + 8 + z = 21$이므로 $z = 6$이다.\n따라서 $\\overline{\\mathrm{CF}} = 6\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "△ABC의 내접원 O와 접점 D, E, F(AB=15, BD=8) 도식 엔진 연동 대기",
      "diagramType": "triangle_incircle_tangents",
      "elements": [
        "△ABC",
        "내접원 O",
        "접점 D, E, F",
        "AB=15cm",
        "BD=8cm"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변으로 둘레를 구하던 문항을 둘레와 두 선분 길이로부터 미지 접선 $\\overline{\\mathrm{CF}}$를 구하도록 역전환했다.",
    "level": "중",
    "primaryMethod": "반둘레 $x+y+z=21$과 $\\overline{\\mathrm{AD}}=7, \\overline{\\mathrm{BD}}=8$을 이용해 $\\overline{\\mathrm{CF}}=z=6$을 구한다.",
    "decisiveStep": "둘레의 절반이 세 접선 길이의 합 $x+y+z$임을 식에 적용하는 단계",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "삼각형의 내접원"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "둘레 구하기 순방향에서 둘레가 주어졌을 때 접선 길이를 구하는 역방향 서술형으로 발전시켰다."
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          "내접원 O, 접점 D, E, F",
          "둘레 42cm, AB=15cm, BD=8cm"
        ],
        "condition": [],
        "goal": [
          "CF의 길이"
        ],
        "method": [
          "접선 길이 같음 + 반둘레 합"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q21-solution.svg",
    "solutionImageAlt": "삼각형의 같은 꼭짓점에서 그은 접선 길이는 서로 같다. 같은 눈금으로 표시된 두 조각을 한 쌍으로 읽는다.",
    "solutionImageCaption": "삼각형의 같은 꼭짓점에서 그은 접선 길이는 서로 같다. 같은 눈금으로 표시된 두 조각을 한 쌍으로 읽는다."
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형2",
    "sourceOrdinal": 22,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "대각선으로 분할한 사각형의 넓이와 특수각 삼각비",
    "category": "삼각비 활용",
    "tags": [
      "사각형의 넓이",
      "특수각의 삼각비",
      "서술형"
    ],
    "content": "22. <서술형2> 다음 그림과 같이 $\\angle\\mathrm{ABD} = 90^\\circ$, $\\overline{\\mathrm{AD}} = 8\\,\\mathrm{cm}$, $\\angle\\mathrm{DAB} = 30^\\circ$, $\\overline{\\mathrm{DC}} = 6\\sqrt{2}\\,\\mathrm{cm}$, $\\angle\\mathrm{BDC} = 45^\\circ$인 $\\square\\mathrm{ABCD}$의 넓이를 구하시오. (7점)<br>($\\overline{\\mathrm{BD}}$와 $\\overline{\\mathrm{AB}}$의 길이를 구한 경우 2점, $\\triangle\\mathrm{ABD}$의 넓이를 구한 경우 2점, $\\triangle\\mathrm{DBC}$의 넓이를 구한 경우 2점, $\\square\\mathrm{ABCD}$의 넓이를 구한 경우 1점)",
    "choices": [],
    "answer": "$(8\\sqrt{3} + 12)\\,\\mathrm{cm}^2$",
    "solution": "직각삼각형 $\\mathrm{ABD}$에서 $\\overline{\\mathrm{AD}} = 8\\,\\mathrm{cm}$, $\\angle\\mathrm{DAB} = 30^\\circ$이므로\n$$\\overline{\\mathrm{BD}} = 8\\sin 30^\\circ = 8 \\times \\dfrac{1}{2} = 4\\,\\mathrm{cm}, \\qquad \\overline{\\mathrm{AB}} = 8\\cos 30^\\circ = 8 \\times \\dfrac{\\sqrt{3}}{2} = 4\\sqrt{3}\\,\\mathrm{cm}$$\n따라서 $\\triangle\\mathrm{ABD}$의 넓이는\n$$\\triangle\\mathrm{ABD} = \\dfrac{1}{2} \\times \\overline{\\mathrm{AB}} \\times \\overline{\\mathrm{BD}} = \\dfrac{1}{2} \\times 4\\sqrt{3} \\times 4 = 8\\sqrt{3}\\,\\mathrm{cm}^2$$\n다음으로 $\\triangle\\mathrm{DBC}$에서 $\\overline{\\mathrm{BD}} = 4\\,\\mathrm{cm}$, $\\overline{\\mathrm{DC}} = 6\\sqrt{2}\\,\\mathrm{cm}$, $\\angle\\mathrm{BDC} = 45^\\circ$이므로\n$$\\triangle\\mathrm{DBC} = \\dfrac{1}{2} \\times 4 \\times 6\\sqrt{2} \\times \\sin 45^\\circ = 12\\sqrt{2} \\times \\dfrac{\\sqrt{2}}{2} = 12\\,\\mathrm{cm}^2$$\n그러므로 $\\square\\mathrm{ABCD} = \\triangle\\mathrm{ABD} + \\triangle\\mathrm{DBC} = (8\\sqrt{3} + 12)\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "대각선 BD로 나뉜 □ABCD(∠ABD=90°, AD=8, ∠DAB=30°, DC=6√2, ∠BDC=45°) 도식 엔진 연동 대기",
      "diagramType": "quadrilateral_diagonal_split_trig",
      "elements": [
        "□ABCD",
        "대각선 BD",
        "∠ABD=90°",
        "AD=8",
        "∠DAB=30°",
        "DC=6√2",
        "∠BDC=45°"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각을 $30^\\circ$와 $45^\\circ$로 조합해 무리수 항과 유리수 항이 함께 나오는 사각형의 넓이를 구하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$\\triangle\\mathrm{ABD}$에서 $\\overline{\\mathrm{BD}}=4, \\overline{\\mathrm{AB}}=4\\sqrt{3}$을 구하고 $\\triangle\\mathrm{DBC}$에 $\\frac{1}{2}ab\\sin 45^\\circ$를 적용해 더한다.",
    "decisiveStep": "두 삼각형의 넓이를 각각 $8\\sqrt{3}$과 $12$로 구해 합을 정확히 표현하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "사각형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "60도와 30도 조합에서 30도와 45도 조합으로 바꾸어 두 종류의 특수각 삼각비를 모두 활용하게 했다."
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          "∠ABD=90°, AD=8cm, ∠DAB=30°",
          "DC=6√2cm, ∠BDC=45°"
        ],
        "condition": [],
        "goal": [
          "□ABCD의 넓이"
        ],
        "method": [
          "직각삼각형 변 구하기 + 삼각비 넓이 공식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q22-problem.svg",
    "imageAlt": "사각형 ABCD의 대각선 BD 양쪽에 삼각형 ABD와 BDC가 있다. 주어진 두 각과 두 변을 표시했다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q22-solution.svg",
    "solutionImageAlt": "직각삼각형 ABD의 직각변을 먼저 계산한 뒤, 공통변 BD를 BDC의 넓이에도 이용한다.",
    "solutionImageCaption": "직각삼각형 ABD의 직각변을 먼저 계산한 뒤, 공통변 BD를 BDC의 넓이에도 이용한다."
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형3",
    "sourceOrdinal": 23,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "클리노미터 올려본각을 이용한 건물 높이 측정",
    "category": "삼각비 활용",
    "tags": [
      "클리노미터",
      "올려본각",
      "서술형"
    ],
    "content": "23. <서술형3> 물체를 올려본각 또는 내려본각의 크기를 측정하는 기구를 ‘클리노미터(clinometer)’라고 한다. 측정자의 눈높이는 $1.5\\,\\mathrm{m}$, 측정자와 건물 사이의 거리는 $18\\,\\mathrm{m}$이고, 측정자가 건물 꼭대기를 빨대 구멍으로 바라보았을 때 빨대와 연직 방향으로 늘어진 실이 이루는 각이 $30^\\circ$였다. 측정자가 측정한 건물의 높이를 구하시오. (6점)<br>(올려본각을 구하는 과정 2점, 올바른 삼각비를 이용하는 과정 2점, 건물의 높이를 구하는 과정 2점)",
    "choices": [],
    "answer": "$(1.5 + 18\\sqrt{3})\\,\\mathrm{m}$",
    "solution": "빨대와 연직 방향으로 늘어진 실이 이루는 각이 $30^\\circ$이므로 빨대가 수평선과 이루는 올려본각의 크기는\n$$90^\\circ - 30^\\circ = 60^\\circ$$\n눈높이보다 위에 있는 건물의 높이를 $x\\,\\mathrm{m}$라 하면\n$$x = 18\\tan 60^\\circ = 18\\sqrt{3}\\,\\mathrm{m}$$\n여기에 측정자의 눈높이 $1.5\\,\\mathrm{m}$를 더하면 측정한 건물의 높이는 $(1.5 + 18\\sqrt{3})\\,\\mathrm{m}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "눈높이 1.5m, 거리 18m, 클리노미터 각 30°(올려본각 60°) 건물 높이 측정 도식 엔진 연동 대기",
      "diagramType": "clinometer_height_measurement",
      "elements": [
        "눈높이 1.5m",
        "거리 18m",
        "실과 빨대 각 30°",
        "건물 높이"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "클리노미터 실과 빨대의 각 $30^\\circ$로부터 올려본각 $60^\\circ$를 구해 건물의 높이를 계산한다.",
    "level": "중",
    "primaryMethod": "올려본각 $90^\\circ - 30^\\circ = 60^\\circ$를 구해 $18\\tan 60^\\circ$에 눈높이 $1.5\\,\\mathrm{m}$를 더한다.",
    "decisiveStep": "추 실이 이루는 각 $30^\\circ$를 그대로 쓰지 않고 올려본각 $60^\\circ$로 변환하는 단계",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "앙각·부각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "나무를 건물로, 추 실의 각을 30도(올려본각 60도)로 바꾸어 새롭게 구성했다."
    },
    "crossConceptKeys": [
      "CC_CLINOMETER_ELEVATION_ANGLE",
      "CC_ELEVATION_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_2M_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          "눈높이 1.5m",
          "건물까지 거리 18m",
          "실과 빨대 각 30°"
        ],
        "condition": [],
        "goal": [
          "건물의 높이"
        ],
        "method": [
          "올려본각 변환 + tan 60° + 눈높이 합산"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_2학기_중간_중3_유사2/q23-problem.svg",
    "imageAlt": "시선과 연직 방향은 30도를 이룬다. 눈높이와 건물까지의 수평거리는 각각 1.5 m와 18 m이다.",
    "solutionImage": "assets/images/26_왕운중_2학기_중간_중3_유사2/q23-solution.svg",
    "solutionImageAlt": "수평선 기준의 올려본각은 60도이다. 눈높이 위 높이에 1.5 m를 더한다.",
    "solutionImageCaption": "수평선 기준의 올려본각은 60도이다. 눈높이 위 높이에 1.5 m를 더한다."
  }
];
