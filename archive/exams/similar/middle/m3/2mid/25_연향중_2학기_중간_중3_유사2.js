window.examTitle = "25_연향중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2025 연향중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "25_연향중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/25_연향중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    3,
    1,
    3,
    2,
    3,
    2,
    2,
    5,
    5,
    4,
    4,
    1,
    3,
    1,
    1,
    4,
    4,
    2,
    5
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 변의 내분점과 코사인 삼각비",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "다음 그림의 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{B} = 90^\\circ$)에서 $\\overline{\\mathrm{AB}} = 6$, $\\overline{\\mathrm{AC}} = 9$이고, 변 $\\mathrm{BC}$ 위에 $\\overline{\\mathrm{BD}} : \\overline{\\mathrm{DC}} = 1 : 2$가 되도록 점 $\\mathrm{D}$를 잡았다. $\\angle\\mathrm{BAD} = x$일 때, $\\cos x$의 값은? (4점)",
    "choices": [
      "$\\dfrac{\\sqrt{205}}{41}$",
      "$\\dfrac{3\\sqrt{41}}{41}$",
      "$\\dfrac{4\\sqrt{41}}{41}$",
      "$\\dfrac{5\\sqrt{41}}{41}$",
      "$\\dfrac{6\\sqrt{41}}{41}$"
    ],
    "answer": "⑤",
    "solution": "$\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 6$, $\\overline{\\mathrm{AC}} = 9$이므로 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BC}} = \\sqrt{9^2 - 6^2} = \\sqrt{81 - 36} = \\sqrt{45} = 3\\sqrt{5}$$\n$\\overline{\\mathrm{BD}} : \\overline{\\mathrm{DC}} = 1 : 2$이므로 $\\overline{\\mathrm{BD}} = \\dfrac{1}{3} \\times 3\\sqrt{5} = \\sqrt{5}$이다.\n직각삼각형 $\\mathrm{ABD}$에서 $\\overline{\\mathrm{AD}} = \\sqrt{6^2 + (\\sqrt{5})^2} = \\sqrt{36 + 5} = \\sqrt{41}$이므로\n$$\\cos x = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AD}}} = \\dfrac{6}{\\sqrt{41}} = \\dfrac{6\\sqrt{41}}{41}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 조건에서 $1:2$ 내분점 조건으로 바꾸고 구하는 대상을 $\\cos x$로 전환했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{BC}}=3\\sqrt{5}$를 구해 $\\overline{\\mathrm{BD}}=\\sqrt{5}$, $\\overline{\\mathrm{AD}}=\\sqrt{41}$을 얻고 $\\cos x$를 계산한다.",
    "decisiveStep": "$1:2$ 비례배분으로 $\\overline{\\mathrm{BD}}=\\sqrt{5}$를 구해 $\\triangle\\mathrm{ABD}$의 빗변을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q01-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비 방정식과 여각 관계 식 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "여각의 삼각비"
    ],
    "content": "$\\angle\\mathrm{A} + \\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $7\\cos A = 2\\cos A + 3$일 때, $\\tan B \\times \\cos A + \\dfrac{\\sin A}{\\cos B}$의 값은? (4점)",
    "choices": [
      "$\\dfrac{19}{20}$",
      "$\\dfrac{23}{20}$",
      "$\\dfrac{29}{20}$",
      "$\\dfrac{31}{20}$",
      "$\\dfrac{33}{20}$"
    ],
    "answer": "③",
    "solution": "$7\\cos A = 2\\cos A + 3$에서 $5\\cos A = 3$이므로 $\\cos A = \\dfrac{3}{5}$이다.\n$A$는 예각이므로 $\\sin A = \\dfrac{4}{5}$, $\\tan A = \\dfrac{4}{3}$이고,\n$\\angle\\mathrm{A} + \\angle\\mathrm{B} = 90^\\circ$이므로 $\\cos B = \\sin A = \\dfrac{4}{5}$, $\\tan B = \\dfrac{3}{4}$이다.\n따라서\n$$\\tan B \\times \\cos A + \\dfrac{\\sin A}{\\cos B} = \\dfrac{3}{4} \\times \\dfrac{3}{5} + \\dfrac{\\frac{4}{5}}{\\frac{4}{5}} = \\dfrac{9}{20} + 1 = \\dfrac{29}{20}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\cos A$ 일차방정식에서 출발하여 $\\tan B \\cos A + \\frac{\\sin A}{\\cos B}$를 여각 관계로 계산한다.",
    "primaryMethod": "$\\cos A=\\frac{3}{5}$에서 나머지 삼각비와 여각 $B$의 삼각비를 구해 대입한다.",
    "decisiveStep": "$\\cos B = \\sin A$를 이용해 뒤의 분수 항이 $1$이 됨을 확인하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE_TRIG",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각 코사인 분수식 통분 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "식의 계산"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{B} = 60^\\circ$, $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\dfrac{1}{1 - \\cos A} + \\dfrac{1}{1 + \\cos A}$의 값은? (4점)",
    "choices": [
      "$8$",
      "$4\\sqrt{3}$",
      "$6$",
      "$4$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$\\angle\\mathrm{A} = 180^\\circ - 60^\\circ - 90^\\circ = 30^\\circ$이므로 $\\cos A = \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$이다.\n주어진 식을 통분하여 정리하면\n$$\\dfrac{1}{1 - \\cos A} + \\dfrac{1}{1 + \\cos A} = \\dfrac{(1 + \\cos A) + (1 - \\cos A)}{1 - (\\cos A)^2} = \\dfrac{2}{1 - \\left(\\frac{\\sqrt{3}}{2}\\right)^2} = \\dfrac{2}{1 - \\frac{3}{4}} = \\dfrac{2}{\\frac{1}{4}} = 8$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\tan A$ 대신 $\\cos A$를 포함한 분수식을 통분하여 특수각 $30^\\circ$ 값을 대입한다.",
    "primaryMethod": "통분하여 $\\frac{2}{1 - (\\cos A)^2}$을 만든 뒤 $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$를 대입한다.",
    "decisiveStep": "합차 공식으로 분모를 $1 - (\\cos A)^2$로 정리한 뒤 번분수를 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각 탄젠트 일차방정식 풀기",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비"
    ],
    "content": "$\\tan(3x - 15^\\circ) = \\sqrt{3}$일 때, $x$의 크기는? (단, $10^\\circ < x < 35^\\circ$이다.) (4점)",
    "choices": [
      "$15^\\circ$",
      "$20^\\circ$",
      "$25^\\circ$",
      "$28^\\circ$",
      "$30^\\circ$"
    ],
    "answer": "③",
    "solution": "$10^\\circ < x < 35^\\circ$이므로 $15^\\circ < 3x - 15^\\circ < 90^\\circ$이다.\n이 범위에서 $\\tan 60^\\circ = \\sqrt{3}$이므로\n$$3x - 15^\\circ = 60^\\circ \\implies 3x = 75^\\circ \\implies x = 25^\\circ$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin, \\cos$에서 $\\tan$으로 삼각비를 바꾸고 일차식 $3x - 15^\\circ$를 풀도록 구성했다.",
    "primaryMethod": "$\\tan 60^\\circ = \\sqrt{3}$임을 이용해 $3x - 15^\\circ = 60^\\circ$를 푼다.",
    "decisiveStep": "주어진 $x$의 범위에서 $3x-15^\\circ$가 예각임을 확인하고 $60^\\circ$를 대입하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-057",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "단위 사분원에서 접선과 높이 선분의 차 표현",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비와 길이"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $1$이고 중심각의 크기가 $50^\\circ$인 부채꼴 $\\mathrm{AOB}$에서 $\\overline{\\mathrm{AH}} \\perp \\overline{\\mathrm{OB}}$이고, 점 $\\mathrm{B}$에서의 접선이 반직선 $\\mathrm{OA}$와 만나는 점을 $\\mathrm{T}$라 할 때, $\\overline{\\mathrm{BT}} - \\overline{\\mathrm{AH}}$의 값은? (4점)",
    "choices": [
      "$\\cos 50^\\circ - \\sin 50^\\circ$",
      "$\\tan 50^\\circ - \\sin 50^\\circ$",
      "$1 - \\cos 50^\\circ$",
      "$\\sin 50^\\circ + \\tan 50^\\circ$",
      "$\\tan 50^\\circ - \\cos 50^\\circ$"
    ],
    "answer": "②",
    "solution": "반지름의 길이가 $1$이므로 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}} = 1$이다.\n직각삼각형 $\\mathrm{AOH}$에서 $\\overline{\\mathrm{AH}} = \\overline{\\mathrm{OA}}\\sin 50^\\circ = \\sin 50^\\circ$이고,\n직각삼각형 $\\mathrm{TOB}$에서 $\\overline{\\mathrm{BT}} = \\overline{\\mathrm{OB}}\\tan 50^\\circ = \\tan 50^\\circ$이다.\n따라서 $\\overline{\\mathrm{BT}} - \\overline{\\mathrm{AH}} = \\tan 50^\\circ - \\sin 50^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{\\mathrm{BH}}$ 길이 단일 표현에서 접선 $\\overline{\\mathrm{BT}}$와 수선 $\\overline{\\mathrm{AH}}$의 차를 표현하도록 발전시켰다.",
    "primaryMethod": "$\\overline{\\mathrm{BT}}=\\tan 50^\\circ$, $\\overline{\\mathrm{AH}}=\\sin 50^\\circ$를 각각 구해 뺀다.",
    "decisiveStep": "두 직각삼각형에서 반지름 $1$이 빗변($\\triangle\\mathrm{AOH}$)인지 밑변($\\triangle\\mathrm{TOB}$)인지 구분하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "두 특수각의 합과 차에 대한 삼각비 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비"
    ],
    "content": "$\\sin x = \\dfrac{\\sqrt{3}}{2}$이고 $\\cos y = \\dfrac{\\sqrt{3}}{2}$일 때, $\\cos(x + y) + \\tan(x - y)$의 값은? (단, $0^\\circ < x < 90^\\circ$, $0^\\circ < y < 90^\\circ$이다.) (4점)",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{3}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "$x$, $y$가 예각이므로 $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$에서 $x = 60^\\circ$, $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$에서 $y = 30^\\circ$이다.\n따라서 $x + y = 90^\\circ$, $x - y = 30^\\circ$이므로\n$$\\cos(x + y) + \\tan(x - y) = \\cos 90^\\circ + \\tan 30^\\circ = 0 + \\dfrac{\\sqrt{3}}{3} = \\dfrac{\\sqrt{3}}{3}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 삼각비 계산에서 $\\cos(x+y)$와 $\\tan(x-y)$의 합으로 확장했다.",
    "primaryMethod": "$x=60^\\circ, y=30^\\circ$를 구해 $\\cos 90^\\circ + \\tan 30^\\circ$를 계산한다.",
    "decisiveStep": "$\\cos 90^\\circ = 0$을 정확히 대입하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "다섯 개 삼각비 대소 비교와 큰 것부터 나열",
    "category": "삼각비",
    "tags": [
      "삼각비의 대소 관계"
    ],
    "content": "다음 〈보기〉의 삼각비의 값을 큰 것부터 차례로 나열한 것은? (4점)<br><div class=\"note-box\"><b>&lt;보기&gt;</b><br>ㄱ. $\\sin 35^\\circ$　ㄴ. $\\cos 20^\\circ$　ㄷ. $\\sin 45^\\circ$<br>ㄹ. $\\tan 60^\\circ$　ㅁ. $\\sin 90^\\circ$</div>",
    "choices": [
      "ㄹ-ㄴ-ㅁ-ㄷ-ㄱ",
      "ㄹ-ㅁ-ㄴ-ㄷ-ㄱ",
      "ㄱ-ㄷ-ㄴ-ㅁ-ㄹ",
      "ㄹ-ㅁ-ㄷ-ㄴ-ㄱ",
      "ㅁ-ㄹ-ㄴ-ㄷ-ㄱ"
    ],
    "answer": "②",
    "solution": "각 삼각비의 값을 비교하면 다음과 같다.\n• ㄹ: $\\tan 60^\\circ = \\sqrt{3} > 1$\n• ㅁ: $\\sin 90^\\circ = 1$\n• ㄴ: $\\cos 20^\\circ = \\sin 70^\\circ$ ($45^\\circ < 70^\\circ < 90^\\circ$이므로 $\\dfrac{\\sqrt{2}}{2} < \\sin 70^\\circ < 1$)\n• ㄷ: $\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$\n• ㄱ: $\\sin 35^\\circ < \\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$\n따라서 큰 것부터 차례로 나열하면 ㄹ-ㅁ-ㄴ-ㄷ-ㄱ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "오름차순에서 내림차순(큰 것부터)으로 바꾸고 $\\cos 20^\\circ = \\sin 70^\\circ$ 변환을 포함했다.",
    "primaryMethod": "$\\cos 20^\\circ=\\sin 70^\\circ$로 통일하고 $1$과 $\\frac{\\sqrt{2}}{2}$를 기준으로 큰 순서로 배열한다.",
    "decisiveStep": "‘큰 것부터’ 조건을 확인하고 $\\cos 20^\\circ$를 $\\sin 70^\\circ$로 변환하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_ORDER",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비 표를 이용한 각도와 10배 값 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 표"
    ],
    "content": "다음 표에서 $\\sin x^\\circ$의 근삿값이 $0.2756$인 각을 찾고, $\\tan 14^\\circ$의 표에 주어진 값을 $y$라 하자. $x+10y$의 값은? (3점)<br><table style=\"margin-top:6px;\"><tr><th>각도</th><th>$\\sin$</th><th>$\\cos$</th><th>$\\tan$</th></tr><tr><td>$14^\\circ$</td><td>$0.2419$</td><td>$0.9703$</td><td>$0.2493$</td></tr><tr><td>$15^\\circ$</td><td>$0.2588$</td><td>$0.9659$</td><td>$0.2679$</td></tr><tr><td>$16^\\circ$</td><td>$0.2756$</td><td>$0.9613$</td><td>$0.2867$</td></tr></table>",
    "choices": [
      "$17.493$",
      "$18.493$",
      "$18.679$",
      "$18.867$",
      "$19.493$"
    ],
    "answer": "②",
    "solution": "삼각비의 표에서 $\\sin 16^\\circ\\approx 0.2756$이므로 $x = 16$이다.\n또 $\\tan 14^\\circ\\approx 0.2493$이므로 $y = 0.2493$이다.\n따라서 $x + 10y = 16 + 10 \\times 0.2493 = 16 + 2.493 = 18.493$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표에서 $\\sin$으로 각도를 역추적하고 $y$에 $10$을 곱해 더하는 연산으로 전환했다.",
    "primaryMethod": "$x=16, y=0.2493$을 표에서 찾아 $16 + 10(0.2493)$을 계산한다.",
    "decisiveStep": "소수점 한 자리를 이동해 $10y = 2.493$을 정확히 더하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 두 직각변 길이의 차 삼각비 계산",
    "category": "삼각비",
    "tags": [
      "삼각비와 길이",
      "직각삼각형"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 10$, $\\angle\\mathrm{B} = 38^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = a$, $\\overline{\\mathrm{BC}} = b$라 할 때, $b - a$의 값은? (단, $\\sin 38^\\circ = 0.62$, $\\cos 38^\\circ = 0.79$, $\\tan 38^\\circ = 0.78$로 계산한다.) (4점)",
    "choices": [
      "$1.2$",
      "$1.3$",
      "$1.5$",
      "$1.6$",
      "$1.7$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 빗변이 $\\overline{\\mathrm{AB}} = 10$이고 $\\angle\\mathrm{B} = 38^\\circ$이므로\n$$a = 10\\sin 38^\\circ = 10 \\times 0.62 = 6.2, \\qquad b = 10\\cos 38^\\circ = 10 \\times 0.79 = 7.9$$\n따라서 $b - a = 7.9 - 6.2 = 1.7$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 $38^\\circ$로 바꾸고 두 직각변의 합 $a+b$가 아니라 차 $b-a$를 구하도록 전환했다.",
    "primaryMethod": "$a=10\\sin 38^\\circ=6.2$, $b=10\\cos 38^\\circ=7.9$를 구해 뺀다.",
    "decisiveStep": "$a$와 $b$의 순서를 확인해 $b - a = 7.9 - 6.2$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_APPLICATION",
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "전망대 내려본각과 높이 조건으로 수평 거리 역산",
    "category": "삼각비 활용",
    "tags": [
      "내려본각",
      "거리 구하기"
    ],
    "content": "다음 그림과 같이 지면에 수직으로 서 있는 높이 $29.5\\,\\mathrm{m}$의 전망대 위에서 눈높이가 $1.5\\,\\mathrm{m}$인 관측자가 지면 위의 자동차를 내려다본 각의 크기가 $32^\\circ$이었다. 자동차에서 전망대 밑점까지의 수평 거리는? (그림에서 $A$는 관측자의 눈, $E$는 전망대 꼭대기, $B$는 전망대 밑점, $C$는 자동차의 위치이다. $\\sin 32^\\circ = 0.53$, $\\cos 32^\\circ = 0.85$, $\\tan 32^\\circ = 0.62$로 계산한다.) (4점)",
    "choices": [
      "$42\\,\\mathrm{m}$",
      "$44\\,\\mathrm{m}$",
      "$46\\,\\mathrm{m}$",
      "$48\\,\\mathrm{m}$",
      "$50\\,\\mathrm{m}$"
    ],
    "answer": "⑤",
    "solution": "지면에서 관측자의 눈까지의 전체 높이는 $29.5 + 1.5 = 31\\,\\mathrm{m}$이다.\n내려본각의 크기가 $32^\\circ$이므로 엇각에 의해 자동차에서 관측자의 눈을 올려본 각의 크기도 $32^\\circ$이다.\n구하는 수평 거리를 $d\\,\\mathrm{m}$라 하면 $\\tan 32^\\circ = \\dfrac{31}{d}$이므로\n$$0.62 = \\dfrac{31}{d} \\implies d = \\dfrac{31}{0.62} = 50\\,\\mathrm{m}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "올려본각 높이 구하기에서 내려본각 수평 거리 구하기로 상황과 목표를 모두 전환했다.",
    "primaryMethod": "전체 높이 $31\\,\\mathrm{m}$와 엇각 $32^\\circ$를 이용해 $d = \\frac{31}{\\tan 32^\\circ} = 50$을 구한다.",
    "decisiveStep": "전망대 높이 $29.5\\,\\mathrm{m}$에 눈높이 $1.5\\,\\mathrm{m}$를 더한 $31\\,\\mathrm{m}$로 나누는 단계",
    "crossConceptKeys": [
      "CC_ELEVATION_ANGLE",
      "CC_TRIG_MEASUREMENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각삼각형의 넓이 공식 적용",
    "category": "삼각비 활용",
    "tags": [
      "삼각형의 넓이",
      "둔각삼각형"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}} = 8\\,\\mathrm{cm}$, $\\overline{\\mathrm{BC}} = 9\\,\\mathrm{cm}$, $\\angle\\mathrm{B} = 120^\\circ$인 $\\triangle\\mathrm{ABC}$의 넓이는? (3점)",
    "choices": [
      "$9\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$18\\,\\mathrm{cm}^2$",
      "$12\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$18\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$36\\sqrt{3}\\,\\mathrm{cm}^2$"
    ],
    "answer": "④",
    "solution": "둔각삼각형 $\\mathrm{ABC}$에서 두 변의 길이 $8\\,\\mathrm{cm}$, $9\\,\\mathrm{cm}$와 끼인 둔각 $120^\\circ$가 주어졌으므로 넓이는\n$$\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times 8 \\times 9 \\times \\sin(180^\\circ - 120^\\circ) = 36 \\times \\sin 60^\\circ = 36 \\times \\dfrac{\\sqrt{3}}{2} = 18\\sqrt{3}\\,\\mathrm{cm}^2$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "예각삼각형 넓이에서 둔각 $120^\\circ$ 삼각형의 넓이로 전환했다.",
    "primaryMethod": "$\\frac{1}{2} \\times 8 \\times 9 \\times \\sin(180^\\circ - 120^\\circ)$를 계산한다.",
    "decisiveStep": "둔각 $120^\\circ$를 $180^\\circ - 120^\\circ = 60^\\circ$로 바꾸어 넓이 공식에 대입하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "호의 비 3:4:5로 분할된 둔각 중심각 삼각형 넓이",
    "category": "삼각비 활용",
    "tags": [
      "원의 성질",
      "삼각형의 넓이"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $8\\,\\mathrm{cm}$인 원 $\\mathrm{O}$에 내접하는 $\\triangle\\mathrm{ABC}$에서 $\\widehat{\\mathrm{AB}} : \\widehat{\\mathrm{BC}} : \\widehat{\\mathrm{CA}} = 3 : 4 : 5$일 때, $\\triangle\\mathrm{CAO}$의 넓이는? (5점)",
    "choices": [
      "$8\\,\\mathrm{cm}^2$",
      "$6\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$8\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$16\\,\\mathrm{cm}^2$",
      "$32\\,\\mathrm{cm}^2$"
    ],
    "answer": "④",
    "solution": "한 원에서 호의 길이의 비는 중심각의 크기의 비와 같으므로\n$$\\angle\\mathrm{AOC} = 360^\\circ \\times \\dfrac{5}{3 + 4 + 5} = 360^\\circ \\times \\dfrac{5}{12} = 150^\\circ$$\n$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OC}} = 8\\,\\mathrm{cm}$이므로 둔각삼각형 $\\mathrm{CAO}$의 넓이는\n$$\\triangle\\mathrm{CAO} = \\dfrac{1}{2} \\times 8 \\times 8 \\times \\sin(180^\\circ - 150^\\circ) = 32 \\times \\sin 30^\\circ = 32 \\times \\dfrac{1}{2} = 16\\,\\mathrm{cm}^2$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 비를 $3:4:5$로 바꾸고 가장 큰 호 $\\widehat{\\mathrm{CA}}$에 대한 둔각 중심각 $150^\\circ$ 삼각형의 넓이를 구한다.",
    "primaryMethod": "비례배분으로 $\\angle\\mathrm{AOC}=150^\\circ$를 구한 뒤 둔각삼각형 넓이 공식으로 $16\\,\\mathrm{cm}^2$를 구한다.",
    "decisiveStep": "둔각 중심각 $150^\\circ$에 $\\sin(180^\\circ - 150^\\circ) = \\sin 30^\\circ$를 적용하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG",
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "수선과 두 특수각(60°, 45°)을 이용한 사각형 넓이",
    "category": "삼각비 활용",
    "tags": [
      "사각형의 넓이",
      "특수각의 삼각비",
      "보조선"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}} = 4$, $\\overline{\\mathrm{BC}} = 8$, $\\overline{\\mathrm{CD}} = 6$, $\\angle\\mathrm{ABC} = 60^\\circ$, $\\angle\\mathrm{ACD} = 45^\\circ$인 사각형 $\\mathrm{ABCD}$의 넓이는? (5점)",
    "choices": [
      "$8\\sqrt{3} + 6\\sqrt{6}$",
      "$8\\sqrt{3} + 3\\sqrt{6}$",
      "$8\\sqrt{3} + 6\\sqrt{3}$",
      "$16\\sqrt{3} + 6\\sqrt{6}$",
      "$4\\sqrt{3} + 6\\sqrt{6}$"
    ],
    "answer": "①",
    "solution": "꼭짓점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 직각삼각형 $\\mathrm{ABH}$에서\n$$\\overline{\\mathrm{BH}} = 4\\cos 60^\\circ = 2, \\qquad \\overline{\\mathrm{AH}} = 4\\sin 60^\\circ = 2\\sqrt{3}$$\n$\\overline{\\mathrm{BC}} = 8$이므로 $\\overline{\\mathrm{HC}} = 8 - 2 = 6$이고, 직각삼각형 $\\mathrm{AHC}$에서\n$$\\overline{\\mathrm{AC}} = \\sqrt{6^2 + (2\\sqrt{3})^2} = \\sqrt{36 + 12} = \\sqrt{48} = 4\\sqrt{3}$$\n따라서 $\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ACD}$의 넓이는 각각\n$$\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times 8 \\times 2\\sqrt{3} = 8\\sqrt{3}, \\qquad \\triangle\\mathrm{ACD} = \\dfrac{1}{2} \\times 4\\sqrt{3} \\times 6 \\times \\sin 45^\\circ = 6\\sqrt{6}$$\n그러므로 사각형 $\\mathrm{ABCD}$의 넓이는 $8\\sqrt{3} + 6\\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선을 내려 대각선 $\\overline{\\mathrm{AC}}=4\\sqrt{3}$을 구한 뒤 두 특수각 $60^\\circ, 45^\\circ$로 두 삼각형의 넓이를 합산하는 심화 문항이다.",
    "primaryMethod": "수선 $\\mathrm{AH}$로 $\\overline{\\mathrm{AC}}=4\\sqrt{3}$을 구하고 $\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ACD}$의 넓이를 각각 구해 더한다.",
    "decisiveStep": "$\n\\overline{\\mathrm{AC}} = 4\\sqrt{3}$을 구한 뒤 $\\triangle\\mathrm{ACD}$에 $\\sin 45^\\circ$를 적용하는 단계",
    "crossConceptKeys": [
      "CC_QUADRILATERAL_AREA_TRIG",
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "현의 길이와 중심거리로 원의 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "다음 그림의 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OM}}$이고 $\\overline{\\mathrm{AB}} = 12\\sqrt{2}\\,\\mathrm{cm}$, $\\overline{\\mathrm{OM}} = 3\\,\\mathrm{cm}$일 때, 원 $\\mathrm{O}$의 넓이는? (4점)",
    "choices": [
      "$36\\pi\\,\\mathrm{cm}^2$",
      "$72\\pi\\,\\mathrm{cm}^2$",
      "$81\\pi\\,\\mathrm{cm}^2$",
      "$90\\pi\\,\\mathrm{cm}^2$",
      "$99\\pi\\,\\mathrm{cm}^2$"
    ],
    "answer": "③",
    "solution": "원의 중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2} \\times 12\\sqrt{2} = 6\\sqrt{2}\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 원 $\\mathrm{O}$의 반지름의 길이를 $r\\,\\mathrm{cm}$라 하면\n$$r^2 = (6\\sqrt{2})^2 + 3^2 = 72 + 9 = 81$$\n따라서 원 $\\mathrm{O}$의 넓이는 $\\pi r^2 = 81\\pi\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 길이를 구하는 문제에서 반대로 현의 길이와 중심거리를 주고 원의 넓이를 구하도록 전환했다.",
    "primaryMethod": "반현 $6\\sqrt{2}$와 중심거리 $3$으로 $r^2=81$을 구해 원의 넓이 $81\\pi$를 구한다.",
    "decisiveStep": "$r$을 구한 뒤 제곱해 원의 넓이 $\\pi r^2$까지 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "활꼴의 반지름과 높이 조건으로 현의 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "다음 그림에서 $\\widehat{\\mathrm{AB}}$는 반지름의 길이가 $10$인 원의 일부분이다. $\\overline{\\mathrm{CD}}$가 현 $\\mathrm{AB}$의 수직이등분선($\\mathrm{D}$는 $\\overline{\\mathrm{AB}}$ 위, $\\mathrm{C}$는 $\\widehat{\\mathrm{AB}}$ 위)이고 $\\overline{\\mathrm{CD}} = 4$일 때, 현 $\\mathrm{AB}$의 길이는? (4점)",
    "choices": [
      "$16$",
      "$14$",
      "$12$",
      "$10$",
      "$8$"
    ],
    "answer": "①",
    "solution": "현 $\\mathrm{AB}$의 수직이등분선 위에 원의 중심 $\\mathrm{O}$가 있으므로 $\\overline{\\mathrm{OA}} = 10$, $\\overline{\\mathrm{OD}} = 10 - 4 = 6$이다.\n직각삼각형 $\\mathrm{OAD}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AD}} = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8$$\n따라서 현 $\\mathrm{AB}$의 길이는 $2\\overline{\\mathrm{AD}} = 16$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 구하던 문제를 반지름 $10$과 $\\overline{\\mathrm{CD}}=4$로 현 $\\overline{\\mathrm{AB}}$를 구하도록 역전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{OD}}=10-4=6$과 반지름 $10$으로 반현 $8$을 구해 $2$배한다.",
    "decisiveStep": "반현 $\\overline{\\mathrm{AD}}=8$을 구한 뒤 전체 현 $\\overline{\\mathrm{AB}}=16$으로 답하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원 접기 현의 길이로 원래 원의 반지름 역산",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "종이접기"
    ],
    "content": "다음 그림과 같이 원 $\\mathrm{O}$ 위의 한 점이 원의 중심 $\\mathrm{O}$에 오도록 접었더니 접히는 선분 $\\mathrm{AB}$의 길이가 $10\\sqrt{3}\\,\\mathrm{cm}$가 되었다. 이때 원 $\\mathrm{O}$의 반지름의 길이는? (4점)",
    "choices": [
      "$10\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$",
      "$14\\,\\mathrm{cm}$",
      "$16\\,\\mathrm{cm}$",
      "$20\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이를 $r\\,\\mathrm{cm}$라 하고, 접는 선 $\\mathrm{AB}$와 중심 $\\mathrm{O}$에서 원 위의 점 $\\mathrm{P}$를 이은 선분의 교점을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{OM}} = \\dfrac{r}{2}$, $\\overline{\\mathrm{OA}} = r$이다.\n수선은 현을 이등분하므로 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2} \\times 10\\sqrt{3} = 5\\sqrt{3}\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 피타고라스 정리에 의해\n$$r^2 = \\left(\\dfrac{r}{2}\\right)^2 + (5\\sqrt{3})^2 \\implies \\dfrac{3}{4}r^2 = 75 \\implies r^2 = 100 \\implies r = 10\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름으로 접힌 현을 구하던 문제를 접힌 현 $\\overline{\\mathrm{AB}}=10\\sqrt{3}$으로 반지름을 역추적하도록 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{OM}}=\\frac{r}{2}$, $\\overline{\\mathrm{AM}}=5\\sqrt{3}$으로 피타고라스 방정식 $\\frac{3}{4}r^2=75$를 푼다.",
    "decisiveStep": "중심거리 $\\overline{\\mathrm{OM}}$이 반지름의 절반 $\\frac{r}{2}$임을 식에 세우는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR",
      "CC_PAPER_FOLDING_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "중심거리가 같은 두 현의 밑각으로 수선 사이각 역산",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "이등변삼각형"
    ],
    "content": "다음 그림과 같이 두 현 $\\mathrm{AB}$와 $\\mathrm{AC}$가 원 $\\mathrm{O}$의 중심으로부터 같은 거리에 있다($\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{ON}} \\perp \\overline{\\mathrm{AC}}$). $\\angle\\mathrm{B} = 58^\\circ$일 때, $\\angle\\mathrm{MON}$의 크기는? (3점)",
    "choices": [
      "$58^\\circ$",
      "$64^\\circ$",
      "$90^\\circ$",
      "$116^\\circ$",
      "$122^\\circ$"
    ],
    "answer": "④",
    "solution": "원의 중심에서 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이다.\n$\\triangle\\mathrm{ABC}$는 이등변삼각형이므로 $\\angle\\mathrm{C} = \\angle\\mathrm{B} = 58^\\circ$이고,\n$$\\angle\\mathrm{A} = 180^\\circ - (58^\\circ + 58^\\circ) = 64^\\circ$$\n사각형 $\\mathrm{AMON}$에서 $\\angle\\mathrm{AMO} = \\angle\\mathrm{ANO} = 90^\\circ$이므로\n$$\\angle\\mathrm{MON} = 180^\\circ - 64^\\circ = 116^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\angle\\mathrm{MON}$으로 $\\angle\\mathrm{B}$를 구하던 문제를 $\\angle\\mathrm{B}=58^\\circ$로 $\\angle\\mathrm{MON}$을 역추적하도록 전환했다.",
    "primaryMethod": "이등변삼각형으로 $\\angle\\mathrm{A}=64^\\circ$를 구한 뒤 사각형 내각합으로 $\\angle\\mathrm{MON}=116^\\circ$를 구한다.",
    "decisiveStep": "$\\angle\\mathrm{A}$를 먼저 구하고 사각형 $\\mathrm{AMON}$에서 $180^\\circ - \\angle\\mathrm{A}$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE"
    ],
    "conditionKeys": [
      "COND_TRIANGLE_SIDES"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "접선 사각형 APBO의 넓이로 원의 반지름 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "삼각비"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{PA}}$, $\\overline{\\mathrm{PB}}$는 원 $\\mathrm{O}$의 접선이고 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 접점이다. $\\angle\\mathrm{APB} = 60^\\circ$이고 사각형 $\\mathrm{APBO}$의 넓이가 $16\\sqrt{3}\\,\\mathrm{cm}^2$일 때, 원 $\\mathrm{O}$의 반지름의 길이는? (4점)",
    "choices": [
      "$2\\,\\mathrm{cm}$",
      "$3\\,\\mathrm{cm}$",
      "$2\\sqrt{3}\\,\\mathrm{cm}$",
      "$4\\,\\mathrm{cm}$",
      "$4\\sqrt{3}\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이를 $r\\,\\mathrm{cm}$라 하면 $\\overline{\\mathrm{OA}} \\perp \\overline{\\mathrm{PA}}$, $\\overline{\\mathrm{OB}} \\perp \\overline{\\mathrm{PB}}$이고 $\\angle\\mathrm{APO} = \\dfrac{1}{2}\\angle\\mathrm{APB} = 30^\\circ$이다.\n직각삼각형 $\\mathrm{AOP}$에서 $\\overline{\\mathrm{PA}} = \\dfrac{r}{\\tan 30^\\circ} = \\sqrt{3}\\,r\\,\\mathrm{cm}$이다.\n사각형 $\\mathrm{APBO}$는 합동인 두 직각삼각형 $\\mathrm{AOP}$, $\\mathrm{BOP}$로 이루어져 있으므로 넓이는\n$$2 \\times \\left(\\dfrac{1}{2} \\times r \\times \\sqrt{3}\\,r\\right) = \\sqrt{3}\\,r^2 = 16\\sqrt{3}$$\n따라서 $r^2 = 16$이므로 $r = 4\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름으로 사각형 넓이를 구하던 문제를 사각형 넓이 $16\\sqrt{3}$으로 반지름을 역추적하도록 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{PA}}=\\sqrt{3}r$로 넓이 식 $\\sqrt{3}r^2 = 16\\sqrt{3}$을 세워 $r=4$를 구한다.",
    "decisiveStep": "합동인 두 직각삼각형의 넓이 합이 $\\sqrt{3}r^2$임을 식에 세우는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-073",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "접선 삼각형 둘레와 AO 길이로 원의 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "원의 넓이",
      "피타고라스 정리"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{AT}}$, $\\overline{\\mathrm{AU}}$, $\\overline{\\mathrm{BC}}$는 원 $\\mathrm{O}$의 접선이고 세 점 $\\mathrm{T}$, $\\mathrm{U}$, $\\mathrm{E}$는 접점이다. $\\triangle\\mathrm{ABC}$의 둘레의 길이가 $30\\,\\mathrm{cm}$이고 $\\overline{\\mathrm{AO}} = 17\\,\\mathrm{cm}$일 때, 원 $\\mathrm{O}$의 넓이는? (4점)",
    "choices": [
      "$100\\pi\\,\\mathrm{cm}^2$",
      "$64\\pi\\,\\mathrm{cm}^2$",
      "$60\\pi\\,\\mathrm{cm}^2$",
      "$49\\pi\\,\\mathrm{cm}^2$",
      "$32\\pi\\,\\mathrm{cm}^2$"
    ],
    "answer": "②",
    "solution": "접선의 성질에 의해 $\\overline{\\mathrm{BT}} = \\overline{\\mathrm{BE}}$, $\\overline{\\mathrm{CU}} = \\overline{\\mathrm{CE}}$, $\\overline{\\mathrm{AT}} = \\overline{\\mathrm{AU}}$이므로 $\\triangle\\mathrm{ABC}$의 둘레의 길이는 $2\\overline{\\mathrm{AT}}$이다.\n$2\\overline{\\mathrm{AT}} = 30\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{AT}} = 15\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{AOT}$에서 $\\overline{\\mathrm{AO}} = 17\\,\\mathrm{cm}$이므로 원 $\\mathrm{O}$의 반지름 $\\overline{\\mathrm{OT}}$의 길이는\n$$\\overline{\\mathrm{OT}} = \\sqrt{17^2 - 15^2} = \\sqrt{289 - 225} = \\sqrt{64} = 8\\,\\mathrm{cm}$$\n따라서 원 $\\mathrm{O}$의 넓이는 $\\pi \\times 8^2 = 64\\pi\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\triangle\\mathrm{ABC}$ 둘레를 주고 접선 길이를 구한 뒤 피타고라스 정리로 반지름과 원의 넓이까지 연결하는 심화 문항이다.",
    "primaryMethod": "$2\\overline{\\mathrm{AT}}=30$에서 $\\overline{\\mathrm{AT}}=15$를 구하고 $\\triangle\\mathrm{AOT}$에서 반지름 $8$을 얻어 원의 넓이를 구한다.",
    "decisiveStep": "$\\triangle\\mathrm{ABC}$의 둘레가 $2\\overline{\\mathrm{AT}}$임을 역으로 적용해 반지름까지 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반원에 외접하는 사다리꼴 둘레 조건으로 빗변 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "사각형의 둘레"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{DA}}$, $\\overline{\\mathrm{CB}}$, $\\overline{\\mathrm{CD}}$는 지름이 $\\overline{\\mathrm{AB}}$인 반원 $\\mathrm{O}$의 접선이고 세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{E}$는 접점이다. $\\overline{\\mathrm{AO}} = 7\\,\\mathrm{cm}$이고 사각형 $\\mathrm{ABCD}$의 둘레의 길이가 $50\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{DC}}$의 길이는? (5점)",
    "choices": [
      "$10\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$",
      "$14\\,\\mathrm{cm}$",
      "$16\\,\\mathrm{cm}$",
      "$18\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{AO}} = 7\\,\\mathrm{cm}$이므로 반원의 지름 $\\overline{\\mathrm{AB}} = 14\\,\\mathrm{cm}$이다.\n접선의 길이는 같으므로 $\\overline{\\mathrm{DA}} = \\overline{\\mathrm{DE}}$, $\\overline{\\mathrm{CB}} = \\overline{\\mathrm{CE}}$이고, 따라서 $\\overline{\\mathrm{AD}} + \\overline{\\mathrm{BC}} = \\overline{\\mathrm{DE}} + \\overline{\\mathrm{CE}} = \\overline{\\mathrm{DC}}$이다.\n사각형 $\\mathrm{ABCD}$의 둘레의 길이가 $50\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{AB}} + (\\overline{\\mathrm{AD}} + \\overline{\\mathrm{BC}}) + \\overline{\\mathrm{CD}} = 14 + 2\\overline{\\mathrm{DC}} = 50 \\implies 2\\overline{\\mathrm{DC}} = 36 \\implies \\overline{\\mathrm{DC}} = 18\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사각형 둘레를 구하는 순방향에서 둘레 $50\\,\\mathrm{cm}$와 반지름 $7\\,\\mathrm{cm}$를 주고 $\\overline{\\mathrm{DC}}$를 역산하도록 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{AD}}+\\overline{\\mathrm{BC}}=\\overline{\\mathrm{DC}}$를 이용해 $14 + 2\\overline{\\mathrm{DC}} = 50$을 푼다.",
    "decisiveStep": "지름 $\\overline{\\mathrm{AB}}=14$와 $2\\overline{\\mathrm{DC}}$의 합으로 둘레 방정식을 세우는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "직육면체 공간대각선과 두 삼각비의 합",
    "category": "삼각비 활용",
    "tags": [
      "직육면체",
      "공간대각선",
      "서술형"
    ],
    "content": "[서술형 1] 다음 그림과 같이 $\\overline{\\mathrm{EF}} = 6\\,\\mathrm{cm}$, $\\overline{\\mathrm{FG}} = 8\\,\\mathrm{cm}$, $\\overline{\\mathrm{AE}} = 24\\,\\mathrm{cm}$인 직육면체 $\\mathrm{ABCD-EFGH}$에서 $\\angle\\mathrm{AGE} = x$라 할 때, $\\sin x + \\cos x$의 값을 구하시오. (6점)",
    "choices": [],
    "answer": "$\\dfrac{17}{13}$",
    "solution": "밑면 $\\mathrm{EFGH}$는 가로 $6\\,\\mathrm{cm}$, 세로 $8\\,\\mathrm{cm}$인 직사각형이므로 대각선 $\\overline{\\mathrm{EG}}$의 길이는\n$$\\overline{\\mathrm{EG}} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\,\\mathrm{cm}$$\n$\\overline{\\mathrm{AE}} = 24\\,\\mathrm{cm}$이고 $\\overline{\\mathrm{AE}} \\perp \\overline{\\mathrm{EG}}$이므로 직각삼각형 $\\mathrm{AEG}$에서 공간대각선 $\\overline{\\mathrm{AG}}$의 길이는\n$$\\overline{\\mathrm{AG}} = \\sqrt{10^2 + 24^2} = \\sqrt{100 + 576} = \\sqrt{676} = 26\\,\\mathrm{cm}$$\n따라서 $\\sin x = \\dfrac{24}{26} = \\dfrac{12}{13}$, $\\cos x = \\dfrac{10}{26} = \\dfrac{5}{13}$이므로\n$$\\sin x + \\cos x = \\dfrac{12}{13} + \\dfrac{5}{13} = \\dfrac{17}{13}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 피타고라스 정수가 연쇄적으로 떨어지는 $6$-$8$-$10$과 $10$-$24$-$26$ 직육면체에서 $\\sin x + \\cos x$를 구한다.",
    "primaryMethod": "$\\overline{\\mathrm{EG}}=10$, $\\overline{\\mathrm{AG}}=26$을 구해 $\\sin x=\\frac{12}{13}, \\cos x=\\frac{5}{13}$을 더한다.",
    "decisiveStep": "두 번의 피타고라스 정리로 정수 공간대각선 $26$을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
    "points": 7.0,
    "score": 7.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "좌표평면 세 점 삼각형에서 수선 방정식과 sin B 구하기",
    "category": "삼각비 활용",
    "tags": [
      "좌표평면",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서술형 2] 좌표평면 위의 세 점 $\\mathrm{A}(3, 6)$, $\\mathrm{B}(-1, 2)$, $\\mathrm{C}(3, -1)$을 꼭짓점으로 하는 $\\triangle\\mathrm{ABC}$에 대하여 $\\sin B$의 값을 구하시오. (7점)",
    "choices": [],
    "answer": "$\\dfrac{7\\sqrt{2}}{10}$",
    "solution": "좌표평면 위의 두 점 사이의 거리 공식에 의해 $\\triangle\\mathrm{ABC}$의 세 변의 길이는\n$$\\overline{\\mathrm{AB}} = \\sqrt{(3 - (-1))^2 + (6 - 2)^2} = \\sqrt{16 + 16} = \\sqrt{32} = 4\\sqrt{2}$$\n$$\\overline{\\mathrm{BC}} = \\sqrt{(3 - (-1))^2 + (-1 - 2)^2} = \\sqrt{16 + 9} = 5$$\n$$\\overline{\\mathrm{AC}} = \\sqrt{(3 - 3)^2 + (6 - (-1))^2} = 7$$\n점 $\\mathrm{A}$에서 직선 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 하고 $\\overline{\\mathrm{BH}} = t$, $\\overline{\\mathrm{AH}} = h$라 하면 두 직각삼각형 $\\mathrm{ABH}$, $\\mathrm{ACH}$에서\n$$h^2 + t^2 = 32, \\qquad h^2 + (5 - t)^2 = 49$$\n두 식을 변끼리 빼면 $t^2 - (5 - t)^2 = -17$, 즉 $10t - 25 = -17$이므로 $10t = 8$, $t = \\dfrac{4}{5}$이다.\n따라서 $h^2 = 32 - \\left(\\dfrac{4}{5}\\right)^2 = \\dfrac{800 - 16}{25} = \\dfrac{784}{25}$이므로 $h = \\dfrac{28}{5}$이다.\n그러므로 $\\sin B = \\dfrac{\\overline{\\mathrm{AH}}}{\\overline{\\mathrm{AB}}} = \\dfrac{\\frac{28}{5}}{4\\sqrt{2}} = \\dfrac{7}{5\\sqrt{2}} = \\dfrac{7\\sqrt{2}}{10}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표평면 세 점으로 세 변의 길이를 구한 뒤 연립 피타고라스 방정식으로 높이를 구해 $\\sin B$를 구하는 심화 서술형 문항이다.",
    "primaryMethod": "세 변 $\\overline{\\mathrm{AB}}=4\\sqrt{2}, \\overline{\\mathrm{BC}}=5, \\overline{\\mathrm{AC}}=7$을 구해 연립방정식으로 높이 $h=\\frac{28}{5}$를 구하고 $\\sin B$를 계산한다.",
    "decisiveStep": "두 식을 빼서 일차방정식 $10t - 25 = -17$을 얻어 유리수 $h = \\frac{28}{5}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_COORDINATE_TRIG",
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 3",
    "sourceOrdinal": 23,
    "points": 7.0,
    "score": 7.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직각삼각형 내접원 반지름과 색칠한 부분 넓이",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "직각삼각형",
      "넓이",
      "서술형"
    ],
    "content": "[서술형 3] 다음 그림에서 원 $\\mathrm{O}$는 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 내접원이고, 세 점 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$는 접점이다. $\\overline{\\mathrm{AF}} = 5\\,\\mathrm{cm}$, $\\overline{\\mathrm{CF}} = 12\\,\\mathrm{cm}$일 때, $\\triangle\\mathrm{ABC}$에서 원 $\\mathrm{O}$를 제외한 남은 부분의 넓이를 구하시오. (7점)",
    "choices": [],
    "answer": "$(60 - 9\\pi)\\,\\mathrm{cm}^2$",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AF}} = 5\\,\\mathrm{cm}$, $\\overline{\\mathrm{CE}} = \\overline{\\mathrm{CF}} = 12\\,\\mathrm{cm}$이다.\n내접원 $\\mathrm{O}$의 반지름의 길이를 $r\\,\\mathrm{cm}$라 하면 $\\angle\\mathrm{B} = 90^\\circ$이므로 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BE}} = r\\,\\mathrm{cm}$이다.\n따라서 $\\overline{\\mathrm{AB}} = (5 + r)\\,\\mathrm{cm}$, $\\overline{\\mathrm{BC}} = (12 + r)\\,\\mathrm{cm}$, $\\overline{\\mathrm{AC}} = 5 + 12 = 17\\,\\mathrm{cm}$이므로 직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해\n$$(5 + r)^2 + (12 + r)^2 = 17^2 \\implies 2r^2 + 34r + 169 = 289 \\implies r^2 + 17r - 60 = 0$$\n$(r + 20)(r - 3) = 0$이고 $r > 0$이므로 $r = 3\\,\\mathrm{cm}$이다.\n그러므로 $\\overline{\\mathrm{AB}} = 8\\,\\mathrm{cm}$, $\\overline{\\mathrm{BC}} = 15\\,\\mathrm{cm}$이므로 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 8 \\times 15 = 60\\,\\mathrm{cm}^2$, 원 $\\mathrm{O}$의 넓이는 $\\pi \\times 3^2 = 9\\pi\\,\\mathrm{cm}^2$이다.\n따라서 남은 부분의 넓이는 $(60 - 9\\pi)\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$8$-$15$-$17$ 직각삼각형 구조에서 이차방정식으로 내접원 반지름 $r=3$을 구해 넓이 차를 구하는 심화 서술형 문항이다.",
    "primaryMethod": "$(5+r)^2+(12+r)^2=17^2$에서 $r=3$을 구해 삼각형 넓이 $60$에서 원 넓이 $9\\pi$를 뺀다.",
    "decisiveStep": "이차방정식 $r^2 + 17r - 60 = 0$을 인수분해하여 $r=3$을 구하는 단계",
    "crossConceptKeys": [
      "CC_INSCRIBED_CIRCLE",
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_연향중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
