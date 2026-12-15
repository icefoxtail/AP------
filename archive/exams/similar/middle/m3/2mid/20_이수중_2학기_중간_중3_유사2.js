window.examTitle = "20_이수중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2020 이수중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "20_이수중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/20_이수중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100,
  "ans_seq": [
    3,
    4,
    2,
    2,
    5,
    5,
    1,
    4,
    4,
    5,
    3,
    2,
    1,
    1,
    3,
    1,
    2,
    3
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "conceptClusterKey": "8-15-17 직각삼각형에서 옳은 삼각비 식 고르기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "8-15-17"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{AC}} = 17$인 직각삼각형 $\\mathrm{ABC}$에서 삼각비의 값으로 옳은 것은? (4점)",
    "choices": [
      "$\\sin A = \\dfrac{8}{17}$",
      "$\\cos A = \\dfrac{15}{17}$",
      "$\\tan C = \\dfrac{8}{15}$",
      "$\\tan A = \\dfrac{8}{15}$",
      "$\\cos C = \\dfrac{8}{17}$"
    ],
    "answer": "③",
    "solution": "피타고라스 정리에 의해 $\\overline{\\mathrm{BC}} = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = 15$이다.\n$\\sin A = \\dfrac{15}{17}$, $\\cos A = \\dfrac{8}{17}$, $\\tan A = \\dfrac{15}{8}$, $\\cos C = \\dfrac{15}{17}$이고, $\\tan C = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{BC}}} = \\dfrac{8}{15}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 삼각형에서 빗변과 한 변만 주어 BC=15를 먼저 구하게 했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{BC}}=15$를 구한 뒤 다섯 보기를 대조한다.",
    "decisiveStep": "$\\tan C = \\frac{8}{15}$가 참임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "탄젠트 값과 한 변 길이로 직각삼각형 빗변 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비와 길이",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 15\\,\\text{cm}$, $\\tan A = \\dfrac{3}{4}$일 때, $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$12\\,\\text{cm}$",
      "$20\\,\\text{cm}$",
      "$24\\,\\text{cm}$",
      "$25\\,\\text{cm}$",
      "$28\\,\\text{cm}$"
    ],
    "answer": "④",
    "solution": "$\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{15}{\\overline{\\mathrm{AC}}} = \\dfrac{3}{4}$이므로 $\\overline{\\mathrm{AC}} = 20\\,\\text{cm}$이다.\n피타고라스 정리에 의해 $\\overline{\\mathrm{AB}} = \\sqrt{15^2 + 20^2} = \\sqrt{225 + 400} = 25\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "BC=15와 tan A=3/4를 주어 15-20-25 직각삼각형의 빗변을 구하게 했다.",
    "primaryMethod": "$\\tan A$로 $\\overline{\\mathrm{AC}}=20$을 구하고 피타고라스 정리로 $\\overline{\\mathrm{AB}}=25$를 구한다.",
    "decisiveStep": "$15-20-25$에서 $\\overline{\\mathrm{AB}} = 25\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "conceptClusterKey": "특수각 및 0°·90° 삼각비 값의 진위 판별",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "0°와 90°"
    ],
    "content": "다음 중 삼각비의 값이 옳은 것은? (4점)",
    "choices": [
      "$\\sin 30^\\circ = \\dfrac{\\sqrt{3}}{2}$",
      "$\\cos 0^\\circ = 1$",
      "$\\tan 60^\\circ = \\dfrac{\\sqrt{3}}{3}$",
      "$\\sin 90^\\circ = 0$",
      "$\\tan 45^\\circ = \\dfrac{\\sqrt{2}}{2}$"
    ],
    "answer": "②",
    "solution": "$\\cos 0^\\circ = 1$은 옳다.\n나머지는 각각 $\\sin 30^\\circ = \\dfrac{1}{2}$, $\\tan 60^\\circ = \\sqrt{3}$, $\\sin 90^\\circ = 1$, $\\tan 45^\\circ = 1$이므로 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 질문 방향을 전환했다.",
    "primaryMethod": "특수각과 $0^\\circ, 90^\\circ$의 삼각비 값을 대조해 참인 보기를 고른다.",
    "decisiveStep": "$\\cos 0^\\circ = 1$만 참임을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-057",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "conceptClusterKey": "특수각 45°·60° 삼각비 식의 값 구하기",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비"
    ],
    "content": "$\\tan 45^\\circ + \\sqrt{2}\\sin 45^\\circ - 2\\cos 60^\\circ$를 계산하면? (4점)",
    "choices": [
      "$0$",
      "$1$",
      "$\\sqrt{2}$",
      "$2$",
      "$1 + \\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "$\\tan 45^\\circ = 1$, $\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\cos 60^\\circ = \\dfrac{1}{2}$이므로\n$1 + \\sqrt{2} \\times \\dfrac{\\sqrt{2}}{2} - 2 \\times \\dfrac{1}{2} = 1 + 1 - 1 = 1$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "45° 무리수 소거와 60° 계산으로 새로운 특수각 식을 구성했다.",
    "primaryMethod": "특수각 값을 대입해 유리수 연산을 수행한다.",
    "decisiveStep": "$1 + 1 - 1 = 1$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "conceptClusterKey": "직각삼각형 빗변 수선으로 분할된 두 각의 삼각비 합",
    "category": "삼각비",
    "tags": [
      "직각삼각형 닮음",
      "5-12-13"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AH}} \\perp \\overline{\\mathrm{BC}}$이고 $\\overline{\\mathrm{BC}} = 13\\,\\text{cm}$, $\\overline{\\mathrm{AB}} = 5\\,\\text{cm}$이다. $\\angle\\mathrm{BAH} = x^\\circ$, $\\angle\\mathrm{CAH} = y^\\circ$일 때, $\\sin x^\\circ + \\cos y^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{24}{13}$",
      "$\\dfrac{17}{13}$",
      "$1$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{10}{13}$"
    ],
    "answer": "⑤",
    "solution": "피타고라스 정리에 의해 $\\overline{\\mathrm{AC}} = \\sqrt{13^2 - 5^2} = 12\\,\\text{cm}$이다.\n$\\overline{\\mathrm{AH}} \\perp \\overline{\\mathrm{BC}}$이므로 $\\angle\\mathrm{BAH} = \\angle\\mathrm{C} = x^\\circ$, $\\angle\\mathrm{CAH} = \\angle\\mathrm{B} = y^\\circ$이다.\n따라서 $\\sin x^\\circ = \\sin C = \\dfrac{5}{13}$, $\\cos y^\\circ = \\cos B = \\dfrac{5}{13}$이므로 $\\sin x^\\circ + \\cos y^\\circ = \\dfrac{5}{13} + \\dfrac{5}{13} = \\dfrac{10}{13}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 직각삼각형으로 수치를 바꾸어 닮음 각 이동을 적용하게 했다.",
    "primaryMethod": "닮음으로 $x^\\circ=\\angle\\mathrm{C}, y^\\circ=\\angle\\mathrm{B}$를 찾아 $\\overline{\\mathrm{AC}}=12$와 함께 삼각비를 계산한다.",
    "decisiveStep": "$\\frac{5}{13} + \\frac{5}{13} = \\frac{10}{13}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "conceptClusterKey": "45° 직각이등변삼각형에서 빗변으로 직각변 구하기",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "변의 길이"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 14$, $\\angle\\mathrm{B} = 45^\\circ$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$\\dfrac{7\\sqrt{2}}{2}$",
      "$7$",
      "$8$",
      "$9$",
      "$7\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "$\\angle\\mathrm{C} = 90^\\circ$, $\\angle\\mathrm{B} = 45^\\circ$이므로 $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{AB}} \\sin 45^\\circ = 14 \\times \\dfrac{\\sqrt{2}}{2} = 7\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각변에서 빗변을 구하던 문제를 빗변 14에서 직각변 AC를 구하도록 방향을 바꿨다.",
    "primaryMethod": "빗변 $14$에 $\\sin 45^\\circ$를 곱해 $\\overline{\\mathrm{AC}}$를 구한다.",
    "decisiveStep": "$14 \\times \\frac{\\sqrt{2}}{2} = 7\\sqrt{2}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "45°·60° 수선 분할 삼각형에서 높이로부터 밑변 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 활용",
      "변의 길이"
    ],
    "content": "다음 그림과 같은 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AH}} \\perp \\overline{\\mathrm{BC}}$이고 $\\angle\\mathrm{BAC} = 75^\\circ$, $\\angle\\mathrm{ACB} = 60^\\circ$, $\\overline{\\mathrm{AH}} = 6\\,\\text{cm}$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (4점)",
    "choices": [
      "$(6 + 2\\sqrt{3})\\,\\text{cm}$",
      "$(6+3\\sqrt{3})\\,\\text{cm}$",
      "$(6\\sqrt{2}+2\\sqrt{3})\\,\\text{cm}$",
      "$12\\,\\text{cm}$",
      "$(6+6\\sqrt{3})\\,\\text{cm}$"
    ],
    "answer": "①",
    "solution": "$\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 180^\\circ - (75^\\circ + 60^\\circ) = 45^\\circ$이다.\n직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{B} = 45^\\circ$이므로 $\\overline{\\mathrm{BH}} = \\overline{\\mathrm{AH}} = 6\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{ACH}$에서 $\\angle\\mathrm{C} = 60^\\circ$이므로 $\\overline{\\mathrm{CH}} = \\dfrac{6}{\\tan 60^\\circ} = \\dfrac{6}{\\sqrt{3}} = 2\\sqrt{3}\\,\\text{cm}$이다.\n따라서 $\\overline{\\mathrm{BC}} = 6 + 2\\sqrt{3}\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변에서 높이를 구하던 문제를 높이 6을 주고 밑변 BC를 구하도록 역전시켰다.",
    "primaryMethod": "$\\angle\\mathrm{B}=45^\\circ$를 찾고 $\\overline{\\mathrm{BH}}=6$, $\\overline{\\mathrm{CH}}=2\\sqrt{3}$을 구해 더한다.",
    "decisiveStep": "$6 + \\frac{6}{\\sqrt{3}} = 6 + 2\\sqrt{3}\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_ACUTE_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 직각삼각형이 변을 공유할 때 대각선 길이 구하기",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "복합도형"
    ],
    "content": "그림에서 $\\angle\\mathrm{ABC} = \\angle\\mathrm{BCD} = 90^\\circ$, $\\angle\\mathrm{BAC} = 30^\\circ$, $\\angle\\mathrm{BDC} = 45^\\circ$이고 $\\overline{\\mathrm{AB}} = 6$일 때, $\\overline{\\mathrm{BD}}$의 길이는? (4점)",
    "choices": [
      "$2\\sqrt{3}$",
      "$4$",
      "$3\\sqrt{2}$",
      "$2\\sqrt{6}$",
      "$4\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 30^\\circ$, $\\overline{\\mathrm{AB}} = 6$이므로 $\\overline{\\mathrm{BC}} = 6 \\tan 30^\\circ = 6 \\times \\dfrac{\\sqrt{3}}{3} = 2\\sqrt{3}$이다.\n직각삼각형 $\\mathrm{BCD}$에서 $\\angle\\mathrm{BCD} = 90^\\circ$, $\\angle\\mathrm{D} = 45^\\circ$이므로 직각이등변삼각형이 되어 $\\overline{\\mathrm{BD}} = \\dfrac{\\overline{\\mathrm{BC}}}{\\sin 45^\\circ} = 2\\sqrt{3} \\times \\sqrt{2} = 2\\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠A를 60°에서 30°로 바꾸어 탄젠트 유리수와 45° 빗변 계산을 연결했다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=6\\tan 30^\\circ=2\\sqrt{3}$을 구한 뒤 $45^\\circ$ 직각삼각형의 빗변 $\\overline{\\mathrm{BD}}$를 구한다.",
    "decisiveStep": "$2\\sqrt{3} \\times \\sqrt{2} = 2\\sqrt{6}$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "반지름 1 사분원에서 여각의 탄젠트 역수 관계 판별",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 뜻"
    ],
    "content": "그림은 반지름의 길이가 $1$인 사분원이다. 점 $A$는 호 위에 있고 $B$는 반지름 $OD$ 위에 있다. 반직선 $OA$와 점 $D$에서의 접선이 만나는 점을 $C$라 하자. $\\angle\\mathrm{AOB} = x$, $\\angle\\mathrm{OAB} = y$이고 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OD}}$, $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{OD}}$일 때, 다음 중 항상 옳은 것은? (4점)",
    "choices": [
      "$\\sin x = \\overline{\\mathrm{OB}}$",
      "$\\cos y = \\overline{\\mathrm{OB}}$",
      "$\\tan x = \\overline{\\mathrm{AB}}$",
      "$\\tan y = \\dfrac{1}{\\overline{\\mathrm{CD}}}$",
      "$\\cos x = \\overline{\\mathrm{CD}}$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OD}} = 1$이므로 $\\sin x = \\overline{\\mathrm{AB}}$, $\\cos x = \\overline{\\mathrm{OB}}$, $\\tan x = \\overline{\\mathrm{CD}}$이다.\n또한 $x + y = 90^\\circ$이므로 $\\cos y = \\sin x = \\overline{\\mathrm{AB}}$이고, $\\tan y = \\dfrac{\\overline{\\mathrm{OB}}}{\\overline{\\mathrm{AB}}} = \\dfrac{1}{\\tan x} = \\dfrac{1}{\\overline{\\mathrm{CD}}}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 바꾸고 여각 탄젠트 역수 관계 tan y = 1/CD를 묻는다.",
    "primaryMethod": "사분원 선분 대응과 여각의 탄젠트 역수 관계 $\\tan y = \\frac{1}{\\tan x}$를 대조한다.",
    "decisiveStep": "$\\tan y = \\frac{1}{\\overline{\\mathrm{CD}}}$가 참임을 판별하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE"
    ],
    "conditionKeys": [
      "COND_UNIT_CIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "좌표평면 사분원 점의 좌표로 코사인·사인 합 구하기",
    "category": "삼각비",
    "tags": [
      "사분원",
      "좌표"
    ],
    "content": "그림은 반지름의 길이가 $1$인 사분원을 좌표평면 위에 나타낸 것이다. 제1사분면에서 반지름 $OA$가 $x$축의 양의 방향과 이루는 각의 크기가 $40^\\circ$이고 점 $\\mathrm{A}$의 좌표가 약 $(0.7660,\\ 0.6428)$일 때, $\\cos 40^\\circ + \\sin 40^\\circ$의 근삿값은? (4점)",
    "choices": [
      "$0.1232$",
      "$0.6428$",
      "$0.7660$",
      "$1.3088$",
      "$1.4088$"
    ],
    "answer": "⑤",
    "solution": "반지름이 $1$인 사분원에서 중심각 $40^\\circ$에 대응하는 호 위의 점 $\\mathrm{A}$의 좌표는 $(\\cos 40^\\circ, \\sin 40^\\circ)$이다.\n따라서 $\\cos 40^\\circ = 0.7660$, $\\sin 40^\\circ = 0.6428$이므로 $\\cos 40^\\circ + \\sin 40^\\circ = 0.7660 + 0.6428 = 1.4088$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "40° 좌표 (0.7660, 0.6428)에서 cos 40° + sin 40°의 합을 구하게 했다.",
    "primaryMethod": "단위원 호 위의 점의 $x$좌표가 $\\cos 40^\\circ$, $y$좌표가 $\\sin 40^\\circ$임을 읽어 더한다.",
    "decisiveStep": "$0.7660 + 0.6428 = 1.4088$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIT_CIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "예각 범위에서 삼각비의 증감과 최댓값·최솟값 판별",
    "category": "삼각비",
    "tags": [
      "삼각비의 대소 변화"
    ],
    "content": "다음 중 옳은 것은? (단, $0^\\circ \\le A \\le 90^\\circ$) (4점)",
    "choices": [
      "$\\tan A$의 최댓값은 $1$이다.",
      "$A$의 값이 커지면 $\\cos A$의 값도 커진다.",
      "$0^\\circ \\le A < 90^\\circ$일 때, $A$의 값이 커지면 $\\tan A$의 값도 커진다.",
      "$0^\\circ < A < 45^\\circ$일 때, $\\sin A > \\cos A$이다.",
      "$\\sin A$와 $\\cos A$의 값이 같아지는 예각은 $60^\\circ$이다."
    ],
    "answer": "③",
    "solution": "$0^\\circ \\le A < 90^\\circ$일 때 $A$의 값이 커지면 $\\tan A$의 값은 $0$부터 한없이 커지므로 첫 번째 설명이 옳다.\n$\\tan A$는 최댓값이 없고, $A$가 커지면 $\\cos A$는 작아지며, $0^\\circ < A < 45^\\circ$에서는 $\\sin A < \\cos A$이고, $\\sin A = \\cos A$인 각은 $45^\\circ$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 전환하고 대소·증감 오개념을 판별하게 했다.",
    "primaryMethod": "삼각비의 증감 방향, 최댓값 유무, $45^\\circ$ 기준 대소 역전 성질을 대조한다.",
    "decisiveStep": "$\\tan A$의 증가 성질과 정의역($A < 90^\\circ$)이 참임을 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비의 표를 이용한 세 값의 가감 연산",
    "category": "삼각비",
    "tags": [
      "삼각비의 표"
    ],
    "content": "다음 삼각비의 표를 이용하여 $\\cos 21^\\circ + \\tan 24^\\circ - \\sin 22^\\circ$의 근삿값을 구하면? (4점)<br><table style=\"border-collapse: collapse; text-align: center; margin: 10px auto; border: 1px solid #333;\"><tr><th>각도</th><th>사인($\\sin$)</th><th>코사인($\\cos$)</th><th>탄젠트($\\tan$)</th></tr><tr><td>$21^\\circ$</td><td>$0.3584$</td><td>$0.9336$</td><td>$0.3839$</td></tr><tr><td>$22^\\circ$</td><td>$0.3746$</td><td>$0.9272$</td><td>$0.4040$</td></tr><tr><td>$23^\\circ$</td><td>$0.3907$</td><td>$0.9205$</td><td>$0.4245$</td></tr><tr><td>$24^\\circ$</td><td>$0.4067$</td><td>$0.9135$</td><td>$0.4452$</td></tr></table>",
    "choices": [
      "$0.9942$",
      "$1.0042$",
      "$1.0142$",
      "$1.3788$",
      "$1.7534$"
    ],
    "answer": "②",
    "solution": "표에서 $\\cos 21^\\circ = 0.9336$, $\\tan 24^\\circ = 0.4452$, $\\sin 22^\\circ = 0.3746$이므로\n$0.9336 + 0.4452 - 0.3746 = 1.3788 - 0.3746 = 1.0042$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "21°~24° 표에서 cos, tan, sin을 읽어 가감 연산하게 했다.",
    "primaryMethod": "표에서 세 값을 정확히 읽어 덧셈과 뺄셈을 수행한다.",
    "decisiveStep": "$0.9336 + 0.4452 - 0.3746 = 1.0042$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "conceptClusterKey": "경사로의 수평 거리와 경사각으로 높이 차 표현하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 활용",
      "경사로"
    ],
    "content": "그림과 같이 수평면에 대하여 $25^\\circ$ 기울어진 비탈길 위의 두 지점 $\\mathrm{A}$, $\\mathrm{C}$에 대하여 $\\mathrm{A}$에서 $\\mathrm{C}$까지의 수평 거리가 $150\\,\\text{m}$일 때, $\\mathrm{C}$ 지점은 $\\mathrm{A}$ 지점보다 몇 $\\text{m}$ 높은지 구하는 식으로 알맞은 것은? (4점)",
    "choices": [
      "$150\\tan 25^\\circ$",
      "$150\\sin 25^\\circ$",
      "$150\\cos 25^\\circ$",
      "$\\dfrac{150}{\\tan 25^\\circ}$",
      "$\\dfrac{\\tan 25^\\circ}{150}$"
    ],
    "answer": "①",
    "solution": "수평 거리 $150\\,\\text{m}$는 직각삼각형의 밑변이고, 구하는 높이 차 $h\\,\\text{m}$는 $25^\\circ$의 대변이므로\n$\\tan 25^\\circ = \\dfrac{h}{150} \\implies h = 150\\tan 25^\\circ$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변 거리 대신 수평 거리를 주어 sin이 아닌 tan 25°를 선택하게 했다.",
    "primaryMethod": "주어진 변이 밑변이고 구하는 변이 높이므로 탄젠트 식을 세운다.",
    "decisiveStep": "$\\tan 25^\\circ = \\frac{h}{150}$에서 $150\\tan 25^\\circ$를 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-063",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 건물 옥상에서 올려다본 각과 내려다본 각으로 건물 높이 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 활용",
      "높이 측정"
    ],
    "content": "그림과 같이 $60\\,\\text{m}$ 떨어진 우체국과 백화점이 있다. 우체국의 옥상 $\\mathrm{A}$에서 백화점의 옥상 $\\mathrm{B}$를 올려다본 각의 크기가 $30^\\circ$이고, 백화점 밑동 $\\mathrm{C}$ 지점을 내려다본 각의 크기가 $45^\\circ$일 때, 백화점의 높이는? (단, $\\sqrt{3} \\approx 1.7$로 계산하고 지면은 수평이며 두 건물은 지면에 수직이다.) (4점)",
    "choices": [
      "$94\\,\\text{m}$",
      "$96\\,\\text{m}$",
      "$102\\,\\text{m}$",
      "$120\\,\\text{m}$",
      "$162\\,\\text{m}$"
    ],
    "answer": "①",
    "solution": "점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{AH}} = 60\\,\\text{m}$이다.\n$\\overline{\\mathrm{BH}} = 60 \\tan 30^\\circ = 60 \\times \\dfrac{\\sqrt{3}}{3} = 20\\sqrt{3} \\approx 20 \\times 1.7 = 34\\,\\text{m}$\n$\\overline{\\mathrm{CH}} = 60 \\tan 45^\\circ = 60\\,\\text{m}$\n따라서 백화점의 높이는 $\\overline{\\mathrm{BC}} = 34 + 60 = 94\\,\\text{m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "올려다본 각 30°와 거리 60m로 바꾸어 유리화를 거쳐 정수 높이 94m를 구하게 했다.",
    "primaryMethod": "수선 $\\mathrm{AH}=60$으로 $\\overline{\\mathrm{BH}}=20\\sqrt{3}$과 $\\overline{\\mathrm{CH}}=60$을 각각 구해 더한다.",
    "decisiveStep": "$20(1.7) + 60 = 34 + 60 = 94\\,\\text{m}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "눈 높이와 올려다본 각을 이용한 나무의 높이 구하기",
    "category": "삼각비",
    "tags": [
      "높이 측정",
      "삼각비의 활용"
    ],
    "content": "다음 그림과 같이 나무로부터 $20\\,\\text{m}$ 떨어진 $\\mathrm{A}$ 지점에서 나무 꼭대기 $\\mathrm{C}$ 지점을 올려다본 각의 크기가 $25^\\circ$이다. 사람의 눈높이가 $1.5\\,\\text{m}$일 때, 이 나무의 높이는? (단, 지면은 수평이고 나무는 지면에 수직이며, $\\sin 25^\\circ \\approx 0.42$, $\\cos 25^\\circ \\approx 0.91$, $\\tan 25^\\circ \\approx 0.47$로 계산한다.) (4점)",
    "choices": [
      "$9.4\\,\\text{m}$",
      "$9.9\\,\\text{m}$",
      "$10.9\\,\\text{m}$",
      "$11.4\\,\\text{m}$",
      "$19.7\\,\\text{m}$"
    ],
    "answer": "③",
    "solution": "눈높이 위쪽 나무 높이를 $h\\,\\text{m}$라 하면 $h = 20 \\tan 25^\\circ = 20 \\times 0.47 = 9.4\\,\\text{m}$이다.\n눈높이 $1.5\\,\\text{m}$를 더하면 나무의 높이는 $9.4 + 1.5 = 10.9\\,\\text{m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 20m, 각 25°, 눈높이 1.5m로 수치를 새로 구성했다.",
    "primaryMethod": "$20\\tan 25^\\circ$에 눈높이 $1.5\\,\\text{m}$를 더한다.",
    "decisiveStep": "$9.4 + 1.5 = 10.9\\,\\text{m}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각 150° 삼각형의 넓이 구하기",
    "category": "삼각비",
    "tags": [
      "삼각형의 넓이",
      "150°"
    ],
    "content": "다음 그림과 같은 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 12\\,\\text{cm}$, $\\overline{\\mathrm{AC}} = 10\\,\\text{cm}$, $\\angle\\mathrm{A} = 150^\\circ$일 때, $\\triangle\\mathrm{ABC}$의 넓이는? (4점)",
    "choices": [
      "$30\\,\\text{cm}^2$",
      "$30\\sqrt{2}\\,\\text{cm}^2$",
      "$45\\,\\text{cm}^2$",
      "$30\\sqrt{3}\\,\\text{cm}^2$",
      "$60\\,\\text{cm}^2$"
    ],
    "answer": "①",
    "solution": "$\\angle\\mathrm{A} = 150^\\circ$이므로 $\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times 12 \\times 10 \\times \\sin(180^\\circ - 150^\\circ) = 60 \\times \\dfrac{1}{2} = 30\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "예각 30°를 둔각 150°로 바꾸어 둔각삼각형 넓이 공식을 적용하게 했다.",
    "primaryMethod": "둔각 넓이 공식 $\\frac{1}{2}bc\\sin(180^\\circ-A)$를 사용한다.",
    "decisiveStep": "$60 \\times \\sin 30^\\circ = 30\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_OBTUSE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 대각선과 끼인각 60°로 사각형 넓이 구하기",
    "category": "삼각비",
    "tags": [
      "사각형의 넓이",
      "대각선"
    ],
    "content": "다음 그림과 같이 두 대각선의 길이가 각각 $14\\,\\text{cm}$, $10\\,\\text{cm}$이고 두 대각선이 이루는 예각의 크기가 $60^\\circ$인 $\\square\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "$35\\sqrt{2}\\,\\text{cm}^2$",
      "$35\\sqrt{3}\\,\\text{cm}^2$",
      "$70\\,\\text{cm}^2$",
      "$70\\sqrt{2}\\,\\text{cm}^2$",
      "$70\\sqrt{3}\\,\\text{cm}^2$"
    ],
    "answer": "②",
    "solution": "$\\square\\mathrm{ABCD}$의 넓이는 $\\dfrac{1}{2} \\times 14 \\times 10 \\times \\sin 60^\\circ = 70 \\times \\dfrac{\\sqrt{3}}{2} = 35\\sqrt{3}\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "끼인각을 60°로, 대각선을 14cm, 10cm로 바꾸어 넓이를 구하게 했다.",
    "primaryMethod": "대각선 사각형 넓이 공식 $\\frac{1}{2}ab\\sin\\theta$를 적용한다.",
    "decisiveStep": "$70 \\times \\frac{\\sqrt{3}}{2} = 35\\sqrt{3}\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUAD_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "대각선을 공유하는 예각·둔각 삼각형 분할 사각형 넓이",
    "category": "삼각비",
    "tags": [
      "사각형의 넓이",
      "둔각삼각형 넓이"
    ],
    "content": "다음 그림과 같은 사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = 2\\,\\text{cm}$, $\\overline{\\mathrm{BC}} = 8\\,\\text{cm}$, $\\angle\\mathrm{ABC} = 60^\\circ$이고 $\\overline{\\mathrm{AD}} = 2\\sqrt{3}\\,\\text{cm}$, $\\overline{\\mathrm{DC}} = 4\\,\\text{cm}$, $\\angle\\mathrm{ADC} = 150^\\circ$일 때, 사각형 $\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "$4\\sqrt{3}\\,\\text{cm}^2$",
      "$5\\sqrt{3}\\,\\text{cm}^2$",
      "$6\\sqrt{3}\\,\\text{cm}^2$",
      "$8\\sqrt{3}\\,\\text{cm}^2$",
      "$10\\sqrt{3}\\,\\text{cm}^2$"
    ],
    "answer": "③",
    "solution": "대각선 $\\mathrm{AC}$를 그어 사각형 $\\mathrm{ABCD}$를 $\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ADC}$로 나누자.\n$\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times 2 \\times 8 \\times \\sin 60^\\circ = 8 \\times \\dfrac{\\sqrt{3}}{2} = 4\\sqrt{3}\\,\\text{cm}^2$\n$\\triangle\\mathrm{ADC} = \\dfrac{1}{2} \\times 2\\sqrt{3} \\times 4 \\times \\sin(180^\\circ - 150^\\circ) = 4\\sqrt{3} \\times \\dfrac{1}{2} = 2\\sqrt{3}\\,\\text{cm}^2$\n따라서 사각형 $\\mathrm{ABCD}$의 넓이는 $4\\sqrt{3} + 2\\sqrt{3} = 6\\sqrt{3}\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 AC=2√13이 일치하는 2-8-60°와 2√3-4-150° 사각형으로 정합성을 맞추어 설계했다.",
    "primaryMethod": "대각선 $\\mathrm{AC}$로 분할해 두 삼각형 넓이를 각각 구해 더한다.",
    "decisiveStep": "$4\\sqrt{3} + 2\\sqrt{3} = 6\\sqrt{3}\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_QUAD_SPLIT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "서답형 1",
    "sourceOrdinal": 19,
    "points": 7,
    "score": 7,
    "questionType": "서답형",
    "layoutTag": "fullwidth",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "9-12-15 직각삼각형에서 세 삼각비의 합 구하기",
    "category": "삼각비",
    "tags": [
      "서답형",
      "9-12-15"
    ],
    "content": "【서답형 1】 그림과 같이 $\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 9\\,\\text{cm}$, $\\overline{\\mathrm{BC}} = 12\\,\\text{cm}$인 직각삼각형 $\\mathrm{ABC}$에서 $\\sin A + \\cos C + \\tan A$의 값을 구하시오. (7점)",
    "choices": [],
    "answer": "$\\dfrac{44}{15}$",
    "solution": "피타고라스 정리에 의해 $\\overline{\\mathrm{AC}} = \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = 15\\,\\text{cm}$이다.\n$\\sin A = \\dfrac{12}{15} = \\dfrac{4}{5}$, $\\cos C = \\dfrac{12}{15} = \\dfrac{4}{5}$, $\\tan A = \\dfrac{12}{9} = \\dfrac{4}{3}$이다.\n따라서 $\\sin A + \\cos C + \\tan A = \\dfrac{4}{5} + \\dfrac{4}{5} + \\dfrac{4}{3} = \\dfrac{8}{5} + \\dfrac{4}{3} = \\dfrac{24 + 20}{15} = \\dfrac{44}{15}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "9-12-15 직각삼각형으로 바꾸어 세 삼각비의 통분 합을 구하게 했다.",
    "primaryMethod": "빗변 $15$를 구한 뒤 $\\sin A, \\cos C, \\tan A$를 더해 통분한다.",
    "decisiveStep": "$\\frac{8}{5} + \\frac{4}{3} = \\frac{44}{15}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "서답형 2",
    "sourceOrdinal": 20,
    "points": 7,
    "score": 7,
    "questionType": "서답형",
    "layoutTag": "fullwidth",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "30°와 60°가 겹쳐진 직각삼각형에서 밑변 일부 길이 구하기",
    "category": "삼각비",
    "tags": [
      "서답형",
      "특수각의 삼각비"
    ],
    "content": "【서답형 2】 다음 그림에서 $\\angle\\mathrm{ABC} = 30^\\circ$, $\\angle\\mathrm{ADC} = 60^\\circ$, $\\angle\\mathrm{ACD} = 90^\\circ$, $\\overline{\\mathrm{AC}} = 6\\,\\text{cm}$일 때, $\\overline{\\mathrm{BD}}$의 길이를 구하시오. (단, 세 점 $\\mathrm{B, D, C}$는 이 순서로 일직선 위에 있다.) (7점)",
    "choices": [],
    "answer": "$4\\sqrt{3}\\,\\text{cm}$",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{ABC} = 30^\\circ$, $\\overline{\\mathrm{AC}} = 6\\,\\text{cm}$이므로 $\\overline{\\mathrm{BC}} = \\dfrac{6}{\\tan 30^\\circ} = 6\\sqrt{3}\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{ADC}$에서 $\\angle\\mathrm{ADC} = 60^\\circ$, $\\overline{\\mathrm{AC}} = 6\\,\\text{cm}$이므로 $\\overline{\\mathrm{CD}} = \\dfrac{6}{\\tan 60^\\circ} = \\dfrac{6}{\\sqrt{3}} = 2\\sqrt{3}\\,\\text{cm}$이다.\n따라서 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BC}} - \\overline{\\mathrm{CD}} = 6\\sqrt{3} - 2\\sqrt{3} = 4\\sqrt{3}\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "45° 대신 60°를 도입해 두 무리수 길이의 차 4√3을 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=6\\sqrt{3}$과 $\\overline{\\mathrm{CD}}=2\\sqrt{3}$을 각각 탄젠트로 구해 뺀다.",
    "decisiveStep": "$6\\sqrt{3} - 2\\sqrt{3} = 4\\sqrt{3}\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서답형 3",
    "sourceOrdinal": 21,
    "points": 7,
    "score": 7,
    "questionType": "서답형",
    "layoutTag": "fullwidth",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "45°·60°·75° 삼각형에서 다리 길이 구하기",
    "category": "삼각비",
    "tags": [
      "서답형",
      "거리 측정"
    ],
    "content": "【서답형 3】 다음 그림과 같이 두 지점 $\\mathrm{B}$, $\\mathrm{C}$를 잇는 다리를 건설하려고 한다. $\\overline{\\mathrm{AB}} = 400\\,\\text{m}$, $\\angle\\mathrm{ABC} = 45^\\circ$, $\\angle\\mathrm{BAC} = 75^\\circ$일 때, 두 지점 $\\mathrm{B}$, $\\mathrm{C}$ 사이의 거리를 구하시오. (7점)",
    "choices": [],
    "answer": "$\\left(200\\sqrt{2} + \\dfrac{200\\sqrt{6}}{3}\\right)\\,\\text{m}$",
    "solution": "$\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 180^\\circ - (45^\\circ + 75^\\circ) = 60^\\circ$이다.\n점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{B} = 45^\\circ$이므로\n$\\overline{\\mathrm{BH}} = \\overline{\\mathrm{AH}} = 400 \\sin 45^\\circ = 200\\sqrt{2}\\,\\text{m}$\n직각삼각형 $\\mathrm{ACH}$에서 $\\angle\\mathrm{C} = 60^\\circ$이므로\n$\\overline{\\mathrm{CH}} = \\dfrac{200\\sqrt{2}}{\\tan 60^\\circ} = \\dfrac{200\\sqrt{2}}{\\sqrt{3}} = \\dfrac{200\\sqrt{6}}{3}\\,\\text{m}$\n따라서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BH}} + \\overline{\\mathrm{CH}} = \\left(200\\sqrt{2} + \\dfrac{200\\sqrt{6}}{3}\\right)\\,\\text{m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_이수중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "60°·45° 역할을 맞바꾸어 45° 수선 200√2에서 60° 탄젠트 유리화를 수행하게 했다.",
    "primaryMethod": "$\\angle\\mathrm{C}=60^\\circ$를 찾고 수선 $\\mathrm{AH}=200\\sqrt{2}$를 구해 $\\overline{\\mathrm{BH}}+\\overline{\\mathrm{CH}}$를 합산한다.",
    "decisiveStep": "$200\\sqrt{2} + \\frac{200\\sqrt{6}}{3}\\,\\text{m}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_ACUTE_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_이수중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-063",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서답형 4",
    "sourceOrdinal": 22,
    "points": 7,
    "score": 7,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "건물 밑동에 접근할 수 없을 때 삼각비로 높이 구하는 방법 서술",
    "category": "삼각비",
    "tags": [
      "서답형",
      "높이 측정",
      "실생활 활용"
    ],
    "content": "【서답형 4】 줄자와 각도기(클리노미터)를 이용하여 삼각비를 활용해 건물의 높이를 구하려고 한다. 건물 바로 아래까지 장애물이 있어 수평 거리를 직접 잴 수 없을 때, 두 지점에서 측정하여 건물의 높이를 구하는 방법을 서술하시오. (단, 두 관측점은 건물의 같은 쪽에 있고 지면은 수평이다. 측정 기구의 눈높이는 무시한다.) (7점)",
    "choices": [],
    "answer": "건물 밑동과 일직선 위에 있는 두 지점 $\\mathrm{B}$, $\\mathrm{C}$ 사이의 거리 $d$와 각 지점에서 꼭대기를 올려다본 각 $\\alpha$, $\\beta$ ($\\alpha < \\beta$)를 측정한 뒤 $h = \\dfrac{d}{\\frac{1}{\\tan\\alpha} - \\frac{1}{\\tan\\beta}}$로 구한다.",
    "solution": "건물의 꼭대기를 $\\mathrm{A}$, 지면에 내린 수선의 발을 $\\mathrm{H}$라 하자.\n세 점 $B$, $C$, $H$가 이 순서로 한 직선 위에 있도록 두 지점 $\\mathrm{B}$, $\\mathrm{C}$($\\mathrm{C}$가 $\\mathrm{H}$에 더 가까움)를 잡는다.\n줄자로 두 지점 사이의 거리 $\\overline{\\mathrm{BC}} = d$를 재고, 각도기로 $\\mathrm{B}$, $\\mathrm{C}$에서 꼭대기 $\\mathrm{A}$를 올려다본 각의 크기 $\\alpha$, $\\beta$를 각각 측정한다.\n건물의 높이를 $h$라 하면 $\\overline{\\mathrm{BH}} = \\dfrac{h}{\\tan\\alpha}$, $\\overline{\\mathrm{CH}} = \\dfrac{h}{\\tan\\beta}$이므로\n$d = \\overline{\\mathrm{BH}} - \\overline{\\mathrm{CH}} = \\left(\\dfrac{1}{\\tan\\alpha} - \\dfrac{1}{\\tan\\beta}\\right)h \\implies h = \\dfrac{d}{\\frac{1}{\\tan\\alpha} - \\frac{1}{\\tan\\beta}}$로 높이를 구할 수 있다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "건물 밑동까지 직접 잴 수 없는 제약 조건을 추가해 두 지점 각도 차 측정법을 서술하게 했다.",
    "primaryMethod": "일직선상 두 지점 사이 거리 $d$와 두 앙각 $\\alpha, \\beta$를 이용해 $\\overline{\\mathrm{BH}}-\\overline{\\mathrm{CH}}=d$ 식을 유도한다.",
    "decisiveStep": "$\\left(\\frac{1}{\\tan\\alpha}-\\frac{1}{\\tan\\beta}\\right)h = d$ 관계를 명확히 제시하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COLLINEAR_POINTS"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  }
];
