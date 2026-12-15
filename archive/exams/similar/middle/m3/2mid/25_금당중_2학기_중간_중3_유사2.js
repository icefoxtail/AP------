window.examTitle = "25_금당중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2025 금당중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "25_금당중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/25_금당중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    4,
    3,
    3,
    1,
    5,
    5,
    2,
    2,
    1,
    5,
    2,
    4,
    3,
    4,
    1,
    4,
    5,
    1,
    2
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "conceptClusterKey": "직각삼각형 세 변과 서로 다른 예각의 삼각비 차",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "피타고라스 정리",
      "직각삼각형"
    ],
    "content": "다음 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 15$, $\\overline{\\mathrm{AC}} = 9$일 때, $\\tan A - \\sin B$의 값은? (3점)",
    "choices": [
      "$\\dfrac{5}{15}$",
      "$\\dfrac{7}{15}$",
      "$\\dfrac{11}{15}$",
      "$\\dfrac{13}{15}$",
      "$\\dfrac{16}{15}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$이므로 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BC}} = \\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12$$\n따라서 $\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{12}{9} = \\dfrac{4}{3}$, $\\sin B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{9}{15} = \\dfrac{3}{5}$이므로\n$$\\tan A - \\sin B = \\dfrac{4}{3} - \\dfrac{3}{5} = \\dfrac{20 - 9}{15} = \\dfrac{11}{15}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 두 변으로 나머지 변을 구해 서로 다른 두 예각 $A, B$의 삼각비 차를 계산한다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=12$를 구해 $\\tan A = \\frac{4}{3}$, $\\sin B = \\frac{3}{5}$를 대입한다.",
    "decisiveStep": "기준각 $A$와 $B$에 따라 대변과 밑변을 정확히 구분하여 빼는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "특수각 삼각비 계산 결과 대소 비교",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "대소 비교"
    ],
    "content": "다음 중 계산한 값이 가장 작은 것은? (4점)",
    "choices": [
      "$\\sin 90^\\circ \\times \\tan 30^\\circ \\times \\tan 60^\\circ$",
      "$(\\sin 45^\\circ)^2 + (\\cos 60^\\circ)^2$",
      "$\\cos 0^\\circ \\div \\tan 60^\\circ$",
      "$\\tan 45^\\circ - \\sin 30^\\circ$",
      "$\\sin 60^\\circ \\times \\cos 30^\\circ$"
    ],
    "answer": "④",
    "solution": "각 보기의 값을 특수각의 삼각비 표를 이용해 계산하면 다음과 같다.\n• $\\tan 45^\\circ - \\sin 30^\\circ = 1 - \\dfrac{1}{2} = \\dfrac{1}{2} = 0.5$\n• $\\sin 60^\\circ \\times \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{3}{4} = 0.75$\n• $\\cos 0^\\circ \\div \\tan 60^\\circ = 1 \\div \\sqrt{3} = \\dfrac{\\sqrt{3}}{3} \\approx 0.577$\n• $(\\sin 45^\\circ)^2 + (\\cos 60^\\circ)^2 = \\left(\\dfrac{\\sqrt{2}}{2}\\right)^2 + \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{2} + \\dfrac{1}{4} = \\dfrac{3}{4} = 0.75$\n• $\\sin 90^\\circ \\times \\tan 30^\\circ \\times \\tan 60^\\circ = 1 \\times \\dfrac{\\sqrt{3}}{3} \\times \\sqrt{3} = 1$\n따라서 계산한 값이 가장 작은 것은 $\\tan 45^\\circ - \\sin 30^\\circ$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가장 큰 값을 찾던 문항에서 가장 작은 값을 찾도록 전환하고 무리수 근사 대소를 비교한다.",
    "primaryMethod": "다섯 식의 값을 구해 $\\frac{1}{2}$과 $\\frac{\\sqrt{3}}{3}$의 크기를 비교한다.",
    "decisiveStep": "$\\frac{1}{2} = \\frac{\\sqrt{3}}{2\\sqrt{3}} < \\frac{\\sqrt{3}}{3}$($\\sqrt{3} < 2$)을 판별하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "conceptClusterKey": "탄젠트 조건으로 사인·코사인 일차식 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "$12\\tan A = 5$일 때, $26\\sin A - 13\\cos A$의 값은? (단, $0^\\circ < A < 90^\\circ$) (4점)",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$12\\tan A = 5$에서 $\\tan A = \\dfrac{5}{12}$이다.\n밑변의 길이가 $12$, 높이의 길이가 $5$인 직각삼각형을 그리면 빗변의 길이는 $\\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = 13$이다.\n따라서 $\\sin A = \\dfrac{5}{13}$, $\\cos A = \\dfrac{12}{13}$이므로\n$$26\\sin A - 13\\cos A = 26 \\times \\dfrac{5}{13} - 13 \\times \\dfrac{12}{13} = 10 - 12 = -2$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$5$-$12$-$13$ 삼쌍에서 $\\tan A$ 조건으로 $\\sin A, \\cos A$를 구해 음수 값이 나오는 차를 계산한다.",
    "primaryMethod": "$\\tan A=\\frac{5}{12}$에서 $\\sin A=\\frac{5}{13}, \\cos A=\\frac{12}{13}$을 구해 식에 대입한다.",
    "decisiveStep": "두 항을 빼면 음수 $-2$가 됨을 부호 실수 없이 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "conceptClusterKey": "사분원 삼각비 읽기와 여각 변환 합차",
    "category": "삼각비",
    "tags": [
      "사분원",
      "여각의 삼각비"
    ],
    "content": "반지름이 $1$인 사분원에서 $\\angle AOT=41^\\circ$이다. $\\sin 41^\\circ$, $\\cos 41^\\circ$, $\\tan 41^\\circ$의 근삿값을 각각 $0.66$, $0.75$, $0.87$로 놓고 $\\cos 49^\\circ+\\tan 41^\\circ-\\sin 49^\\circ$의 값을 구하면? (4점)",
    "choices": [
      "$0.54$",
      "$0.68$",
      "$0.78$",
      "$0.88$",
      "$0.96$"
    ],
    "answer": "③",
    "solution": "$\\cos 49^\\circ=\\sin 41^\\circ$, $\\sin 49^\\circ=\\cos 41^\\circ$이므로 주어진 근삿값을 사용하면 $$\\cos 49^\\circ+\\tan 41^\\circ-\\sin 49^\\circ\\approx 0.66+0.87-0.75=0.78$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원에서 $41^\\circ$의 삼각비를 읽고 여각 $49^\\circ$로 변환하여 덧셈·뺄셈을 수행한다.",
    "primaryMethod": "$\\cos 49^\\circ = \\sin 41^\\circ = 0.66$, $\\sin 49^\\circ = \\cos 41^\\circ = 0.75$로 바꾸어 대입한다.",
    "decisiveStep": "$49^\\circ$의 사인·코사인을 $41^\\circ$의 코사인·사인으로 교차 변환하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "conceptClusterKey": "직각삼각형 수선 분할과 닮은 각의 삼각비 조합",
    "category": "삼각비",
    "tags": [
      "직각삼각형",
      "닮음",
      "삼각비"
    ],
    "content": "다음 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{CD}}$이고 $\\overline{\\mathrm{AC}} = 5$, $\\overline{\\mathrm{BC}} = 12$이다. $\\angle\\mathrm{ACD} = x^\\circ$, $\\angle\\mathrm{BCD} = y^\\circ$라 할 때, $\\dfrac{\\cos x^\\circ}{\\sin y^\\circ} + \\tan x^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{17}{12}$",
      "$\\dfrac{19}{12}$",
      "$\\dfrac{23}{12}$",
      "$\\dfrac{25}{12}$",
      "$\\dfrac{29}{12}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해 $\\overline{\\mathrm{AB}} = \\sqrt{5^2 + 12^2} = 13$이다.\n$\\angle\\mathrm{ACD} + \\angle\\mathrm{BCD} = 90^\\circ$이고 $\\triangle\\mathrm{ACD}$와 $\\triangle\\mathrm{CBD}$에서\n$x^\\circ = \\angle\\mathrm{B}$, $y^\\circ = \\angle\\mathrm{A}$이다.\n따라서 $\\cos x^\\circ = \\cos B = \\dfrac{12}{13}$, $\\sin y^\\circ = \\sin A = \\dfrac{12}{13}$, $\\tan x^\\circ = \\tan B = \\dfrac{5}{12}$이므로\n$$\\dfrac{\\cos x^\\circ}{\\sin y^\\circ} + \\tan x^\\circ = \\dfrac{\\frac{12}{13}}{\\frac{12}{13}} + \\dfrac{5}{12} = 1 + \\dfrac{5}{12} = \\dfrac{17}{12}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$5$-$12$-$13$ 직각삼각형 내부 수선에서 닮음 각 $x^\\circ=\\angle B, y^\\circ=\\angle A$를 찾아 식을 계산한다.",
    "primaryMethod": "$x^\\circ=\\angle\\mathrm{B}, y^\\circ=\\angle\\mathrm{A}$임을 이용해 $\\cos x^\\circ = \\sin y^\\circ$로 분수를 $1$로 단순화한다.",
    "decisiveStep": "$\\cos B = \\sin A$ 관계를 이용해 앞의 분수 항이 $1$이 됨을 파악하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE_TRIG",
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q05-problem.svg",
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
    "conceptClusterKey": "각의 이등분선과 특수각 삼각비로 삼각형 넓이 구하기",
    "category": "삼각비 활용",
    "tags": [
      "각의 이등분선",
      "삼각형의 넓이",
      "특수각의 삼각비"
    ],
    "content": "다음 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 30^\\circ$, $\\overline{\\mathrm{AC}} = 4\\,\\mathrm{cm}$이고 $\\angle\\mathrm{A}$의 이등분선이 변 $\\mathrm{BC}$와 만나는 점을 $\\mathrm{D}$라 할 때, $\\triangle\\mathrm{ABD}$의 넓이는? (4점)",
    "choices": [
      "$2\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$\\dfrac{8\\sqrt{3}}{3}\\,\\mathrm{cm}^2$",
      "$4\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$\\dfrac{14\\sqrt{3}}{3}\\,\\mathrm{cm}^2$",
      "$\\dfrac{16\\sqrt{3}}{3}\\,\\mathrm{cm}^2$"
    ],
    "answer": "⑤",
    "solution": "$\\angle\\mathrm{C} = 90^\\circ$, $\\angle\\mathrm{B} = 30^\\circ$이므로 $\\angle\\mathrm{CAB} = 60^\\circ$이다.\n$\\overline{\\mathrm{AD}}$가 $\\angle\\mathrm{A}$의 이등분선이므로 $\\angle\\mathrm{CAD} = \\angle\\mathrm{DAB} = 30^\\circ$이고, $\\triangle\\mathrm{ABD}$는 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{BD}}$인 이등변삼각형이다.\n직각삼각형 $\\mathrm{ACD}$에서 $\\overline{\\mathrm{AD}} = \\dfrac{4}{\\cos 30^\\circ} = \\dfrac{4}{\\frac{\\sqrt{3}}{2}} = \\dfrac{8\\sqrt{3}}{3}\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{BD}} = \\dfrac{8\\sqrt{3}}{3}\\,\\mathrm{cm}$이다.\n$\\triangle\\mathrm{ABD}$에서 밑변을 $\\overline{\\mathrm{BD}}$로 보면 높이는 $\\overline{\\mathrm{AC}} = 4\\,\\mathrm{cm}$이므로\n$$\\triangle\\mathrm{ABD} = \\dfrac{1}{2} \\times \\dfrac{8\\sqrt{3}}{3} \\times 4 = \\dfrac{16\\sqrt{3}}{3}\\,\\mathrm{cm}^2$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 $\\overline{\\mathrm{BD}}$의 길이를 구하는 것에서 나아가 $\\triangle\\mathrm{ABD}$의 넓이를 구하도록 목표를 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{BD}}=\\overline{\\mathrm{AD}}=\\frac{8\\sqrt{3}}{3}$을 구한 뒤 높이 $\\overline{\\mathrm{AC}}=4$를 곱해 넓이를 구한다.",
    "decisiveStep": "$\\triangle\\mathrm{ABD}$의 밑변 $\\overline{\\mathrm{BD}}$에 대한 높이가 $\\overline{\\mathrm{AC}}$임을 활용하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "conceptClusterKey": "연결된 두 특수각 직각삼각형에서 빗변 길이 역추적",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "직각삼각형"
    ],
    "content": "다음 그림에서 $\\angle\\mathrm{ABC} = \\angle\\mathrm{BDC} = 90^\\circ$, $\\angle\\mathrm{ACB} = 30^\\circ$, $\\angle\\mathrm{DBC} = 45^\\circ$, $\\overline{\\mathrm{BD}} = 5\\sqrt{2}\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$20\\,\\mathrm{cm}$",
      "$10\\sqrt{3}\\,\\mathrm{cm}$",
      "$\\dfrac{25\\sqrt{3}}{3}\\,\\mathrm{cm}$",
      "$10\\sqrt{2}\\,\\mathrm{cm}$",
      "$\\dfrac{20\\sqrt{3}}{3}\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{BDC}$에서 $\\angle\\mathrm{BDC} = 90^\\circ$, $\\angle\\mathrm{DBC} = 45^\\circ$이므로\n$$\\overline{\\mathrm{BC}} = \\dfrac{\\overline{\\mathrm{BD}}}{\\cos 45^\\circ} = \\dfrac{5\\sqrt{2}}{\\frac{\\sqrt{2}}{2}} = 10\\,\\mathrm{cm}$$\n직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{ABC} = 90^\\circ$, $\\angle\\mathrm{ACB} = 30^\\circ$이므로\n$$\\overline{\\mathrm{AC}} = \\dfrac{\\overline{\\mathrm{BC}}}{\\cos 30^\\circ} = \\dfrac{10}{\\frac{\\sqrt{3}}{2}} = \\dfrac{20}{\\sqrt{3}} = \\dfrac{20\\sqrt{3}}{3}\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 삼각형에서 작은 삼각형으로 가던 순서를 반대로 작은 삼각형의 변 $\\overline{\\mathrm{BD}}$에서 $\\overline{\\mathrm{AC}}$를 역추적한다.",
    "primaryMethod": "$\\triangle\\mathrm{BDC}$에서 $\\overline{\\mathrm{BC}}=10$을 먼저 구하고 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}}$를 구한다.",
    "decisiveStep": "두 번 모두 나눗셈 삼각비를 적용한 뒤 분모 $\\sqrt{3}$을 유리화하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "두 변과 끼인각 45°로 대변 길이 구하기",
    "category": "삼각비 활용",
    "tags": [
      "삼각비와 길이",
      "특수각의 삼각비"
    ],
    "content": "다음 그림과 같은 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 4\\sqrt{2}\\,\\mathrm{cm}$, $\\overline{\\mathrm{BC}} = 7\\,\\mathrm{cm}$, $\\angle\\mathrm{B} = 45^\\circ$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$4\\,\\mathrm{cm}$",
      "$5\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$",
      "$7\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 직각삼각형 $\\mathrm{ABH}$에서\n$$\\overline{\\mathrm{BH}} = 4\\sqrt{2}\\cos 45^\\circ = 4\\,\\mathrm{cm}, \\qquad \\overline{\\mathrm{AH}} = 4\\sqrt{2}\\sin 45^\\circ = 4\\,\\mathrm{cm}$$\n따라서 $\\overline{\\mathrm{CH}} = 7 - 4 = 3\\,\\mathrm{cm}$이므로 직각삼각형 $\\mathrm{ACH}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AC}} = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "끼인각 $45^\\circ$에서 수선을 내려 $3$-$4$-$5$ 직각삼각형으로 정수 길이를 구한다.",
    "primaryMethod": "수선 $\\mathrm{AH}$로 $\\overline{\\mathrm{BH}}=\\overline{\\mathrm{AH}}=4$를 구하고 $\\overline{\\mathrm{CH}}=3$으로 피타고라스 정리를 쓴다.",
    "decisiveStep": "보조선 $\\mathrm{AH}$를 내려 $\\triangle\\mathrm{ACH}$가 $3$-$4$-$5$ 직각삼각형임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각삼각형의 높이와 양 끝각으로 밑변 길이 구하기",
    "category": "삼각비 활용",
    "tags": [
      "삼각형의 높이",
      "둔각삼각형"
    ],
    "content": "다음 그림의 둔각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 45^\\circ$이고, 점 $\\mathrm{C}$에서의 외각의 크기가 $60^\\circ$이다. 꼭짓점 $\\mathrm{A}$에서 직선 $\\mathrm{BC}$의 연장선에 내린 수선의 발을 $\\mathrm{H}$라 할 때 $\\overline{\\mathrm{AH}} = 6\\,\\mathrm{cm}$이면 $\\overline{\\mathrm{BC}}$의 길이는? (4점)",
    "choices": [
      "$4\\sqrt{3}\\,\\mathrm{cm}$",
      "$(6 - 2\\sqrt{3})\\,\\mathrm{cm}$",
      "$(6\\sqrt{3} - 6)\\,\\mathrm{cm}$",
      "$(6 + 2\\sqrt{3})\\,\\mathrm{cm}$",
      "$(3 - \\sqrt{3})\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{B} = 45^\\circ$이므로\n$$\\overline{\\mathrm{BH}} = \\dfrac{\\overline{\\mathrm{AH}}}{\\tan 45^\\circ} = 6\\,\\mathrm{cm}$$\n점 $\\mathrm{C}$에서의 외각의 크기가 $60^\\circ$이므로 직각삼각형 $\\mathrm{ACH}$에서 $\\angle\\mathrm{ACH} = 60^\\circ$이고,\n$$\\overline{\\mathrm{CH}} = \\dfrac{\\overline{\\mathrm{AH}}}{\\tan 60^\\circ} = \\dfrac{6}{\\sqrt{3}} = 2\\sqrt{3}\\,\\mathrm{cm}$$\n따라서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BH}} - \\overline{\\mathrm{CH}} = (6 - 2\\sqrt{3})\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변 $\\overline{\\mathrm{BC}}$를 주고 높이 $\\overline{\\mathrm{AH}}$를 구하던 문항을 높이 $\\overline{\\mathrm{AH}}$를 주고 밑변 $\\overline{\\mathrm{BC}}$를 구하도록 역전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{BH}}=6$, $\\overline{\\mathrm{CH}}=2\\sqrt{3}$을 각각 구한 뒤 차 $\\overline{\\mathrm{BH}}-\\overline{\\mathrm{CH}}$를 계산한다.",
    "decisiveStep": "둔각삼각형이므로 $\\overline{\\mathrm{BC}}$가 $\\overline{\\mathrm{BH}} + \\overline{\\mathrm{CH}}$가 아니라 $\\overline{\\mathrm{BH}} - \\overline{\\mathrm{CH}}$임을 판별하는 단계",
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "정사각형 내부 삼각형 넓이와 sin x° 구하기",
    "category": "삼각비 활용",
    "tags": [
      "정사각형",
      "삼각형의 넓이",
      "삼각비"
    ],
    "content": "다음 그림에서 한 변의 길이가 $6$인 정사각형 $\\mathrm{ABCD}$의 변 $\\mathrm{AD}$, $\\mathrm{CD}$ 위에 각각 $\\overline{\\mathrm{AE}} = 2$, $\\overline{\\mathrm{CF}} = 3$이 되도록 두 점 $\\mathrm{E}$, $\\mathrm{F}$를 잡았다. $\\angle\\mathrm{EBF} = x^\\circ$라 할 때, $\\sin x^\\circ$의 값은? (5점)",
    "choices": [
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{5}}{5}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "①",
    "solution": "정사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{ED}} = 6 - 2 = 4$, $\\overline{\\mathrm{DF}} = 6 - 3 = 3$이다.\n직각삼각형 $\\mathrm{ABE}$, $\\mathrm{BCF}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BE}} = \\sqrt{6^2 + 2^2} = \\sqrt{40} = 2\\sqrt{10}, \\qquad \\overline{\\mathrm{BF}} = \\sqrt{6^2 + 3^2} = \\sqrt{45} = 3\\sqrt{5}$$\n정사각형의 넓이 $36$에서 세 직각삼각형의 넓이를 빼면 $\\triangle\\mathrm{EBF}$의 넓이는\n$$\\triangle\\mathrm{EBF} = 36 - \\left(\\dfrac{1}{2}\\cdot 6\\cdot 2 + \\dfrac{1}{2}\\cdot 4\\cdot 3 + \\dfrac{1}{2}\\cdot 6\\cdot 3\\right) = 36 - (6 + 6 + 9) = 15$$\n한편 삼각비 넓이 공식에 의해 $\\triangle\\mathrm{EBF} = \\dfrac{1}{2} \\cdot \\overline{\\mathrm{BE}} \\cdot \\overline{\\mathrm{BF}} \\sin x^\\circ$이므로\n$$\\dfrac{1}{2} \\times 2\\sqrt{10} \\times 3\\sqrt{5} \\times \\sin x^\\circ = 15 \\implies 3\\sqrt{50}\\sin x^\\circ = 15 \\implies 15\\sqrt{2}\\sin x^\\circ = 15$$\n따라서 $\\sin x^\\circ = \\dfrac{1}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비대칭 내분점 $\\overline{\\mathrm{AE}}=2, \\overline{\\mathrm{CF}}=3$을 설정해 넓이 등식으로 $\\sin x^\\circ$를 구하는 고난도 문항이다.",
    "primaryMethod": "정사각형 넓이에서 세 직각삼각형을 빼 $\\triangle\\mathrm{EBF}=15$를 구하고 $\\frac{1}{2}\\overline{\\mathrm{BE}}\\cdot\\overline{\\mathrm{BF}}\\sin x^\\circ = 15$를 푼다.",
    "decisiveStep": "$\\overline{\\mathrm{BE}}=2\\sqrt{10}, \\overline{\\mathrm{BF}}=3\\sqrt{5}$의 곱을 $\\sqrt{50}=5\\sqrt{2}$로 정리해 $\\sin x^\\circ = \\frac{\\sqrt{2}}{2}$를 얻는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "conceptClusterKey": "이등변삼각형의 넓이로 밑각의 크기 역산",
    "category": "삼각비 활용",
    "tags": [
      "이등변삼각형",
      "삼각형의 넓이"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 10\\,\\mathrm{cm}$인 이등변삼각형 $\\mathrm{ABC}$의 넓이가 $25\\,\\mathrm{cm}^2$이고 $\\angle\\mathrm{A}$가 예각일 때, $\\angle\\mathrm{B}$의 크기는? (4점)",
    "choices": [
      "$30^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$70^\\circ$",
      "$75^\\circ$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이 공식에 의해\n$$\\dfrac{1}{2} \\times 10 \\times 10 \\times \\sin A = 25 \\implies 50\\sin A = 25 \\implies \\sin A = \\dfrac{1}{2}$$\n$\\angle\\mathrm{A}$가 예각이므로 $\\angle\\mathrm{A} = 30^\\circ$이다.\n$\\triangle\\mathrm{ABC}$는 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$인 이등변삼각형이므로\n$$\\angle\\mathrm{B} = \\dfrac{180^\\circ - 30^\\circ}{2} = 75^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등변삼각형의 넓이에서 꼭지각을 구한 뒤 밑각 $\\angle\\mathrm{B}$까지 구하도록 전환했다.",
    "primaryMethod": "넓이 공식으로 $\\sin A = \\frac{1}{2}$($\\angle A=30^\\circ$)을 구하고 이등변삼각형 밑각 $75^\\circ$를 계산한다.",
    "decisiveStep": "꼭지각 $\\angle A=30^\\circ$에서 멈추지 않고 밑각 $\\angle B=75^\\circ$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q11-problem.svg",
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
    "conceptClusterKey": "종이띠 접기 삼각형의 넓이 조건으로 접는 선 길이 역산",
    "category": "삼각비 활용",
    "tags": [
      "종이접기",
      "이등변삼각형",
      "삼각형의 넓이"
    ],
    "content": "그림은 세로 길이가 $3\\,\\mathrm{cm}$인 직사각형 종이에 접는 선 $\\overline{AC}$를 표시한 것이다. 두 점 $A$, $B$는 아래쪽 변 위에 있고 점 $C$는 위쪽 변 위에 있다. $\\triangle\\mathrm{ABC}$가 이등변삼각형($\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$)이고 넓이가 $3\\sqrt{3}\\,\\mathrm{cm}^2$이며 $\\angle\\mathrm{ABC}$가 둔각일 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$3\\sqrt{3}\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$",
      "$4\\sqrt{3}\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$",
      "$9\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "$\\triangle\\mathrm{ABC}$의 밑변을 $\\overline{\\mathrm{AB}}$로 보면 높이는 종이의 세로 길이인 $3\\,\\mathrm{cm}$이므로\n$$\\dfrac{1}{2} \\times \\overline{\\mathrm{AB}} \\times 3 = 3\\sqrt{3} \\implies \\overline{\\mathrm{AB}} = 2\\sqrt{3}\\,\\mathrm{cm}$$\n$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = 2\\sqrt{3}\\,\\mathrm{cm}$이고 점 $\\mathrm{C}$에서 $\\overline{\\mathrm{AB}}$의 연장선에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{CH}} = 3\\,\\mathrm{cm}$이므로\n$\\sin(\\angle\\mathrm{CBH}) = \\dfrac{3}{2\\sqrt{3}} = \\dfrac{\\sqrt{3}}{2} \\implies \\angle\\mathrm{CBH} = 60^\\circ$이다.\n따라서 $\\angle\\mathrm{BAC} = \\angle\\mathrm{BCA} = 30^\\circ$이고, 직각삼각형 $\\mathrm{ACH}$에서 $\\overline{\\mathrm{AC}} = \\dfrac{\\overline{\\mathrm{CH}}}{\\sin 30^\\circ} = \\dfrac{3}{\\frac{1}{2}} = 6\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접는 선 $\\overline{\\mathrm{AC}}$를 주고 넓이를 구하던 문제를 넓이를 주고 $\\overline{\\mathrm{AC}}$를 역추적하도록 전환했다.",
    "primaryMethod": "넓이로 $\\overline{\\mathrm{AB}}=2\\sqrt{3}$을 구해 $\\angle\\mathrm{CBH}=60^\\circ$($\\angle\\mathrm{BAC}=30^\\circ$)를 찾은 뒤 $\\overline{\\mathrm{AC}}$를 구한다.",
    "decisiveStep": "$\n\\angle\\mathrm{CBH}=60^\\circ$로부터 $\\angle\\mathrm{BAC}=30^\\circ$를 구해 $\\overline{\\mathrm{AC}} = \\frac{3}{\\sin 30^\\circ}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_PAPER_FOLDING_SIMILARITY",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q12-problem.svg",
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
    "conceptClusterKey": "넓이와 끼인각 60° 조건으로 대변 길이 구하기",
    "category": "삼각비 활용",
    "tags": [
      "삼각형의 넓이",
      "삼각비와 길이"
    ],
    "content": "다음 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 4\\,\\mathrm{cm}$, $\\angle\\mathrm{B} = 60^\\circ$이고 $\\triangle\\mathrm{ABC}$의 넓이가 $6\\sqrt{3}\\,\\mathrm{cm}^2$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$4\\,\\mathrm{cm}$",
      "$2\\sqrt{5}\\,\\mathrm{cm}$",
      "$2\\sqrt{6}\\,\\mathrm{cm}$",
      "$2\\sqrt{7}\\,\\mathrm{cm}$",
      "$2\\sqrt{13}\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이 공식에 의해\n$$\\dfrac{1}{2} \\times 4 \\times \\overline{\\mathrm{BC}} \\times \\sin 60^\\circ = 6\\sqrt{3} \\implies \\sqrt{3}\\,\\overline{\\mathrm{BC}} = 6\\sqrt{3} \\implies \\overline{\\mathrm{BC}} = 6\\,\\mathrm{cm}$$\n점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면\n$$\\overline{\\mathrm{BH}} = 4\\cos 60^\\circ = 2\\,\\mathrm{cm}, \\qquad \\overline{\\mathrm{AH}} = 4\\sin 60^\\circ = 2\\sqrt{3}\\,\\mathrm{cm}$$\n따라서 $\\overline{\\mathrm{CH}} = 6 - 2 = 4\\,\\mathrm{cm}$이므로 직각삼각형 $\\mathrm{ACH}$에서\n$$\\overline{\\mathrm{AC}} = \\sqrt{4^2 + (2\\sqrt{3})^2} = \\sqrt{16 + 12} = \\sqrt{28} = 2\\sqrt{7}\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 공식으로 $\\overline{\\mathrm{BC}}=6$을 먼저 구한 뒤 수선을 내려 피타고라스 정리로 $\\overline{\\mathrm{AC}}$를 구한다.",
    "primaryMethod": "넓이에서 $\\overline{\\mathrm{BC}}=6$을 구하고 수선 $\\mathrm{AH}$를 내려 $\\triangle\\mathrm{ACH}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "넓이 조건으로 한 변을 먼저 구해 SAS 삼각형으로 만든 뒤 수선을 내리는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG",
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "중심거리가 같은 두 현의 길이의 합",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "다음 그림의 원 $\\mathrm{O}$에서 중심 $\\mathrm{O}$에서 두 현 $\\mathrm{AB}$, $\\mathrm{CD}$에 내린 수선의 발을 각각 $\\mathrm{M}$, $\\mathrm{N}$이라 하자. $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}} = 8\\,\\mathrm{cm}$이고 원 $\\mathrm{O}$의 반지름의 길이가 $10\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{AB}} + \\overline{\\mathrm{CD}}$의 길이는? (3점)",
    "choices": [
      "$16\\,\\mathrm{cm}$",
      "$18\\,\\mathrm{cm}$",
      "$24\\,\\mathrm{cm}$",
      "$28\\,\\mathrm{cm}$",
      "$32\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{OAM}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AM}} = \\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = 6\\,\\mathrm{cm}$$\n중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 12\\,\\mathrm{cm}$이다.\n중심으로부터 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{AB}} = 12\\,\\mathrm{cm}$이다.\n따라서 $\\overline{\\mathrm{AB}} + \\overline{\\mathrm{CD}} = 12 + 12 = 24\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심거리가 같은 두 현의 길이를 구해 두 현의 길이의 합을 계산한다.",
    "primaryMethod": "$\\overline{\\mathrm{AM}}=6$에서 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{CD}}=12$를 구해 합한다.",
    "decisiveStep": "반현 $6$을 $2$배해 한 현을 구하고 두 현의 합이므로 다시 $2$배하는 단계",
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE",
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "conceptClusterKey": "반지름과 현의 길이로 활꼴 높이 CM 역산",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $15\\,\\mathrm{cm}$인 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OC}}$이고 교점을 $\\mathrm{M}$이라 하자. $\\overline{\\mathrm{AB}} = 24\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{CM}}$의 길이는? (단, 점 $\\mathrm{M}$은 선분 $\\mathrm{OC}$ 위에 있다.) (4점)",
    "choices": [
      "$15\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$",
      "$9\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$",
      "$3\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{BM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = 12\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OBM}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{OM}} = \\sqrt{15^2 - 12^2} = \\sqrt{225 - 144} = \\sqrt{81} = 9\\,\\mathrm{cm}$$\n따라서 $\\overline{\\mathrm{CM}} = \\overline{\\mathrm{OC}} - \\overline{\\mathrm{OM}} = 15 - 9 = 6\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "활꼴 높이 $\\overline{\\mathrm{CM}}$으로 반지름을 구하던 문제를 반지름과 현의 길이로 $\\overline{\\mathrm{CM}}$을 구하도록 역전환했다.",
    "primaryMethod": "반현 $\\overline{\\mathrm{BM}}=12$와 반지름 $15$로 $\\overline{\\mathrm{OM}}=9$를 구해 반지름에서 뺀다.",
    "decisiveStep": "$\\overline{\\mathrm{OM}}=9$를 구한 뒤 $\\overline{\\mathrm{CM}}=15-9=6$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q15-problem.svg",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "정삼각형 상자에 외접하는 원기둥 3개의 한 변 길이",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "특수각의 삼각비",
      "정삼각형"
    ],
    "content": "다음 그림과 같이 밑면의 반지름의 길이가 $3\\,\\mathrm{cm}$인 원기둥 모양의 캔 $3$개가 서로 외접하면서 밑면이 정삼각형 모양인 상자에 꼭 맞게 들어가도록 상자를 만들려고 한다. 이때 이 상자의 밑면인 정삼각형의 한 변의 길이는? (4점)",
    "choices": [
      "$(6 + 6\\sqrt{3})\\,\\mathrm{cm}$",
      "$(6 + 3\\sqrt{3})\\,\\mathrm{cm}$",
      "$(3 + 6\\sqrt{3})\\,\\mathrm{cm}$",
      "$(12 + 6\\sqrt{3})\\,\\mathrm{cm}$",
      "$(6 + 4\\sqrt{3})\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "밑면의 두 원의 중심을 $\\mathrm{O}_1$, $\\mathrm{O}_2$라 하면 두 원이 서로 외접하므로 $\\overline{\\mathrm{O}_1\\mathrm{O}_2} = 3 + 3 = 6\\,\\mathrm{cm}$이다.\n정삼각형의 한 꼭짓점 $\\mathrm{A}$에서 가까운 원의 중심 $\\mathrm{O}_1$을 이으면 $\\overline{\\mathrm{AO}_1}$은 정삼각형의 한 내각 $60^\\circ$를 이등분하므로 $\\angle\\mathrm{O}_1\\mathrm{AH} = 30^\\circ$이다($\\mathrm{H}$는 접점).\n직각삼각형 $\\mathrm{AO}_1\\mathrm{H}$에서 $\\overline{\\mathrm{O}_1\\mathrm{H}} = 3\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{AH}} = \\dfrac{3}{\\tan 30^\\circ} = 3\\sqrt{3}\\,\\mathrm{cm}$$\n양쪽 꼭짓점 부근에 같은 길이 $3\\sqrt{3}\\,\\mathrm{cm}$가 각각 생기므로 정삼각형의 한 변의 길이는\n$$3\\sqrt{3} + 6 + 3\\sqrt{3} = (6 + 6\\sqrt{3})\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형 상자에서 정삼각형 상자로 도형을 바꾸어 $30^\\circ$ 탄젠트로 양 끝 접선 길이를 구해야 하는 심화 문항이다.",
    "primaryMethod": "중심거리 $6$과 꼭짓점 접선 길이 $\\frac{3}{\\tan 30^\\circ}=3\\sqrt{3}$의 $2$배를 합산한다.",
    "decisiveStep": "정삼각형 내각 $60^\\circ$의 이등분각 $30^\\circ$를 이용해 꼭짓점에서 접점까지의 길이를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "세 접선 삼각형 둘레 조건으로 중심거리 PO 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "삼각형의 둘레"
    ],
    "content": "다음 그림과 같이 원 $\\mathrm{O}$ 밖의 한 점 $\\mathrm{P}$에서 원 $\\mathrm{O}$에 그은 두 접선의 접점을 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 호 $\\mathrm{AB}$ 위의 한 점 $\\mathrm{T}$에서 그은 접선이 선분 $\\mathrm{PA}$, $\\mathrm{PB}$와 만나는 점을 각각 $\\mathrm{C}$, $\\mathrm{D}$라 하자. $\\triangle\\mathrm{PCD}$의 둘레의 길이가 $24\\,\\mathrm{cm}$이고 원 $\\mathrm{O}$의 반지름의 길이가 $5\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{PO}}$의 길이는? (4점)",
    "choices": [
      "$10\\,\\mathrm{cm}$",
      "$11\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$",
      "$13\\,\\mathrm{cm}$",
      "$15\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{CA}} = \\overline{\\mathrm{CT}}$, $\\overline{\\mathrm{DB}} = \\overline{\\mathrm{DT}}$, $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}}$이다.\n따라서 $\\triangle\\mathrm{PCD}$의 둘레의 길이는\n$$\\overline{\\mathrm{PC}} + \\overline{\\mathrm{CD}} + \\overline{\\mathrm{PD}} = (\\overline{\\mathrm{PC}} + \\overline{\\mathrm{CA}}) + (\\overline{\\mathrm{PD}} + \\overline{\\mathrm{DB}}) = \\overline{\\mathrm{PA}} + \\overline{\\mathrm{PB}} = 2\\overline{\\mathrm{PA}}$$\n$2\\overline{\\mathrm{PA}} = 24$이므로 $\\overline{\\mathrm{PA}} = 12\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OAP}$에서 $\\overline{\\mathrm{OA}} = 5\\,\\mathrm{cm}$이므로 피타고라스 정리에 의해\n$$\\overline{\\mathrm{PO}} = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = 13\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레를 구하던 문제에서 둘레 $24\\,\\mathrm{cm}$와 반지름 $5\\,\\mathrm{cm}$를 주고 $\\overline{\\mathrm{PO}}$를 구하도록 한 단계 확장했다.",
    "primaryMethod": "$2\\overline{\\mathrm{PA}}=24$에서 $\\overline{\\mathrm{PA}}=12$를 얻은 뒤 직각삼각형 $\\mathrm{OAP}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\triangle\\mathrm{PCD}$의 둘레가 $2\\overline{\\mathrm{PA}}$임을 먼저 찾아 $\\overline{\\mathrm{PA}}=12$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직각삼각형 내접원 반지름과 내심 삼각형 OBC 둘레",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "직각삼각형",
      "피타고라스 정리"
    ],
    "content": "그림에서 원 $\\mathrm{O}$는 $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 내접원이고, 세 점 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$는 각각 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$와의 접점이다. $\\overline{\\mathrm{BE}} = 6\\,\\mathrm{cm}$, $\\overline{\\mathrm{CE}} = 9\\,\\mathrm{cm}$일 때, $\\triangle\\mathrm{OBC}$의 둘레의 길이는? (5점)",
    "choices": [
      "$(3\\sqrt{5} + 4\\sqrt{10} + 15)\\,\\mathrm{cm}$",
      "$(3\\sqrt{5} + 2\\sqrt{10} + 15)\\,\\mathrm{cm}$",
      "$(2\\sqrt{5} + 3\\sqrt{10} + 15)\\,\\mathrm{cm}$",
      "$(4\\sqrt{5} + 3\\sqrt{10} + 15)\\,\\mathrm{cm}$",
      "$(3\\sqrt{5} + 3\\sqrt{10} + 15)\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이를 $r\\,\\mathrm{cm}$라 하면 $\\angle\\mathrm{A} = 90^\\circ$이므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AF}} = r\\,\\mathrm{cm}$이다.\n두 접선의 길이가 같으므로 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BE}} = 6\\,\\mathrm{cm}$, $\\overline{\\mathrm{CF}} = \\overline{\\mathrm{CE}} = 9\\,\\mathrm{cm}$이고,\n$\\overline{\\mathrm{AB}} = (r + 6)\\,\\mathrm{cm}$, $\\overline{\\mathrm{AC}} = (r + 9)\\,\\mathrm{cm}$, $\\overline{\\mathrm{BC}} = 6 + 9 = 15\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해\n$$(r + 6)^2 + (r + 9)^2 = 15^2 \\implies 2r^2 + 30r + 117 = 225 \\implies r^2 + 15r - 54 = 0$$\n$(r + 18)(r - 3) = 0$이고 $r > 0$이므로 $r = 3\\,\\mathrm{cm}$이다.\n두 직각삼각형 $\\mathrm{OBE}$, $\\mathrm{OCE}$에서 $\\overline{\\mathrm{OE}} = 3\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{OB}} = \\sqrt{6^2 + 3^2} = \\sqrt{45} = 3\\sqrt{5}\\,\\mathrm{cm}, \\qquad \\overline{\\mathrm{OC}} = \\sqrt{9^2 + 3^2} = \\sqrt{90} = 3\\sqrt{10}\\,\\mathrm{cm}$$\n따라서 $\\triangle\\mathrm{OBC}$의 둘레의 길이는 $(3\\sqrt{5} + 3\\sqrt{10} + 15)\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식으로 내접원 반지름 $r=3$을 먼저 구한 뒤 $\\triangle\\mathrm{OBC}$의 두 변 $\\overline{\\mathrm{OB}}, \\overline{\\mathrm{OC}}$를 피타고라스 정리로 구하는 심화 문항이다.",
    "primaryMethod": "$(r+6)^2+(r+9)^2=15^2$에서 $r=3$을 구해 $\\overline{\\mathrm{OB}}=3\\sqrt{5}, \\overline{\\mathrm{OC}}=3\\sqrt{10}$을 계산한다.",
    "decisiveStep": "내접원 반지름을 미지수 $r$로 놓아 이차방정식 $(r+18)(r-3)=0$을 푸는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "접선의 길이와 최단 거리 조건으로 원의 반지름 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 원 $\\mathrm{O}$ 밖의 한 점 $\\mathrm{P}$에서 원 $\\mathrm{O}$의 원주까지의 최단 거리가 $4\\,\\mathrm{cm}$이고, 점 $\\mathrm{P}$에서 원 $\\mathrm{O}$에 그은 접선의 접점을 $\\mathrm{A}$라 할 때 $\\overline{\\mathrm{PA}} = 8\\,\\mathrm{cm}$이다. 이때 원 $\\mathrm{O}$의 반지름의 길이는? (4점)",
    "choices": [
      "$6\\,\\mathrm{cm}$",
      "$7\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$",
      "$9\\,\\mathrm{cm}$",
      "$10\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이를 $r\\,\\mathrm{cm}$라 하면 $\\overline{\\mathrm{PO}} = (r + 4)\\,\\mathrm{cm}$이다.\n접점 $\\mathrm{A}$에 대해 $\\overline{\\mathrm{OA}} \\perp \\overline{\\mathrm{PA}}$이므로 직각삼각형 $\\mathrm{OAP}$에서 피타고라스 정리에 의해\n$$(r + 4)^2 = r^2 + 8^2 \\implies r^2 + 8r + 16 = r^2 + 64 \\implies 8r = 48 \\implies r = 6$$\n따라서 원 $\\mathrm{O}$의 반지름의 길이는 $6\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 주고 접선 길이를 구하던 문항을 접선 길이를 주고 반지름을 구하도록 역전환했다.",
    "primaryMethod": "반지름을 $r$로 두어 $(r+4)^2 = r^2 + 8^2$에서 $r=6$을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{PO}} = r + 4$로 놓아 이차항 $r^2$이 소거되는 방정식을 푸는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "conceptClusterKey": "현의 중심거리 삼각비 각도와 부채꼴 넓이 합",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "부채꼴의 넓이",
      "특수각의 삼각비"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $8\\,\\mathrm{cm}$인 원 $\\mathrm{O}$에서 두 현 $\\mathrm{AB}$, $\\mathrm{CD}$에 중심 $\\mathrm{O}$에서 내린 수선의 발을 각각 $\\mathrm{M}$, $\\mathrm{N}$이라 하자. $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}} = 4\\,\\mathrm{cm}$, $\\angle\\mathrm{MON} = 150^\\circ$일 때, 두 직각삼각형 $\\triangle\\mathrm{OAM}$, $\\triangle\\mathrm{OCN}$과 작은 호 $\\mathrm{BD}$에 대한 부채꼴 $\\mathrm{OBD}$의 넓이의 합은? (단, 두 점 $\\mathrm{A}$, $\\mathrm{C}$는 $\\angle\\mathrm{MON}$의 내부에 있다.) (4점)",
    "choices": [
      "$(12\\sqrt{3} + 16\\pi)\\,\\mathrm{cm}^2$",
      "$(16\\sqrt{3} + 16\\pi)\\,\\mathrm{cm}^2$",
      "$(16\\sqrt{3} + 24\\pi)\\,\\mathrm{cm}^2$",
      "$(16\\sqrt{3} + 8\\pi)\\,\\mathrm{cm}^2$",
      "$(8\\sqrt{3} + 16\\pi)\\,\\mathrm{cm}^2$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{OA}} = 8\\,\\mathrm{cm}$, $\\overline{\\mathrm{OM}} = 4\\,\\mathrm{cm}$이므로\n$$\\cos(\\angle\\mathrm{AOM}) = \\dfrac{4}{8} = \\dfrac{1}{2} \\implies \\angle\\mathrm{AOM} = 60^\\circ, \\qquad \\overline{\\mathrm{AM}} = \\sqrt{8^2 - 4^2} = 4\\sqrt{3}\\,\\mathrm{cm}$$\n같은 방법으로 직각삼각형 $\\mathrm{OCN}$에서 $\\angle\\mathrm{CON} = 60^\\circ$, $\\overline{\\mathrm{CN}} = 4\\sqrt{3}\\,\\mathrm{cm}$이다.\n따라서 두 직각삼각형의 넓이의 합은\n$$2 \\times \\left(\\dfrac{1}{2} \\times 4 \\times 4\\sqrt{3}\\right) = 16\\sqrt{3}\\,\\mathrm{cm}^2$$\n$\\angle\\mathrm{BOM}=\\angle\\mathrm{AOM}=60^\\circ$, $\\angle\\mathrm{DON}=\\angle\\mathrm{CON}=60^\\circ$이므로 부채꼴 $\\mathrm{OBD}$의 중심각의 크기는 $360^\\circ - (60^\\circ + 60^\\circ + 150^\\circ) = 90^\\circ$이므로 부채꼴의 넓이는\n$$\\pi \\times 8^2 \\times \\dfrac{90^\\circ}{360^\\circ} = 16\\pi\\,\\mathrm{cm}^2$$\n그러므로 구하는 넓이의 합은 $(16\\sqrt{3} + 16\\pi)\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 중심거리의 비 $\\frac{4}{8}=\\frac{1}{2}$로 특수각 $60^\\circ$를 찾아내어 남은 부채꼴 중심각 $90^\\circ$를 구하는 심화 문항이다.",
    "primaryMethod": "$\\cos(\\angle\\mathrm{AOM})=\\frac{1}{2}$로 $60^\\circ$를 찾고 $360^\\circ$에서 빼 부채꼴 중심각 $90^\\circ$를 구한다.",
    "decisiveStep": "중심에서 현까지의 거리와 반지름의 비로 두 각을 구해 작은 호 BD에 대한 중심각을 구한다.",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형1",
    "sourceOrdinal": 21,
    "points": 4.0,
    "score": 4.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "탄젠트 조건으로 직각삼각형 변의 길이와 사인 값 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서술형 1] 다음 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 6$, $\\tan A = \\dfrac{3}{4}$일 때, 아래 물음에 풀이 과정을 쓰고 답을 구하시오. (4점)<br>(1) $\\overline{\\mathrm{AC}}$의 길이를 구하시오. (2점, 부분점수 있음)<br>(2) $\\overline{\\mathrm{AB}}$의 길이와 $\\sin B$의 값을 구하시오. (2점, 부분점수 있음)",
    "choices": [],
    "answer": "(1) $8$ / (2) $\\overline{\\mathrm{AB}} = 10$, $\\sin B = \\dfrac{4}{5}$",
    "solution": "(1) 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$이므로 $\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{6}{\\overline{\\mathrm{AC}}} = \\dfrac{3}{4}$이다.\n따라서 $3\\overline{\\mathrm{AC}} = 24$이므로 $\\overline{\\mathrm{AC}} = 8$이다.\n(2) 피타고라스 정리에 의해 $\\overline{\\mathrm{AB}} = \\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = 10$이다.\n그러므로 $\\sin B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{8}{10} = \\dfrac{4}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\tan A$ 조건으로 밑변 $\\overline{\\mathrm{AC}}$를 먼저 구한 뒤 빗변 $\\overline{\\mathrm{AB}}$와 $\\sin B$를 구하는 서술형 문항이다.",
    "primaryMethod": "$\\tan A=\\frac{6}{\\overline{\\mathrm{AC}}}=\\frac{3}{4}$에서 $\\overline{\\mathrm{AC}}=8$을 구하고 $\\overline{\\mathrm{AB}}=10, \\sin B=\\frac{4}{5}$를 계산한다.",
    "decisiveStep": "(2)에서 $\\sin A$가 아니라 다른 예각인 $\\sin B$를 정확히 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형2",
    "sourceOrdinal": 22,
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "일차함수 절편 직각삼각형과 삼각비 식 계산",
    "category": "삼각비",
    "tags": [
      "일차함수",
      "삼각비",
      "서술형"
    ],
    "content": "[서술형 2] 다음 그림과 같이 일차함수 $y = -\\dfrac{5}{12}x + 5$의 그래프가 $x$축, $y$축과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\angle\\mathrm{OAB} = a^\\circ$, $\\angle\\mathrm{OBA} = b^\\circ$라 할 때, 다음 물음에 풀이 과정을 쓰고 답을 구하시오. (단, $\\mathrm{O}$는 원점이다.) (6점)<br>(1) $\\overline{\\mathrm{AB}}$의 길이를 구하시오. (2점, 부분점수 있음)<br>(2) $(\\sin a^\\circ)^2 + (\\sin b^\\circ)^2 + \\tan a^\\circ$의 값을 구하시오. (4점, 부분점수 있음)",
    "choices": [],
    "answer": "(1) $13$ / (2) $\\dfrac{17}{12}$",
    "solution": "(1) 일차함수 $y = -\\dfrac{5}{12}x + 5$의 그래프에서 $x$절편은 $\\mathrm{A}(12, 0)$, $y$절편은 $\\mathrm{B}(0, 5)$이다.\n직각삼각형 $\\mathrm{OAB}$에서 $\\overline{\\mathrm{OA}} = 12$, $\\overline{\\mathrm{OB}} = 5$이므로 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AB}} = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = 13$$\n(2) 직각삼각형 $\\mathrm{OAB}$에서 $\\sin a^\\circ = \\dfrac{5}{13}$, $\\sin b^\\circ = \\dfrac{12}{13}$, $\\tan a^\\circ = \\dfrac{5}{12}$이므로\n$$(\\sin a^\\circ)^2 + (\\sin b^\\circ)^2 + \\tan a^\\circ = \\left(\\dfrac{5}{13}\\right)^2 + \\left(\\dfrac{12}{13}\\right)^2 + \\dfrac{5}{12} = \\dfrac{25 + 144}{169} + \\dfrac{5}{12} = 1 + \\dfrac{5}{12} = \\dfrac{17}{12}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$5$-$12$-$13$ 직각삼각형 절편에서 $(\\sin a^\\circ)^2 + (\\sin b^\\circ)^2 = 1$이 되는 여각 성질을 포함해 식을 계산한다.",
    "primaryMethod": "절편 $12, 5$로 $\\overline{\\mathrm{AB}}=13$을 구한 뒤 세 삼각비를 대입한다.",
    "decisiveStep": "두 절편으로부터 $5$-$12$-$13$ 삼각형을 구하고 분모 $169$가 약분되어 $1$이 됨을 계산하는 단계",
    "crossConceptKeys": [
      "CC_LINE_SLOPE_TANGENT",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형3",
    "sourceOrdinal": 23,
    "points": 5.0,
    "score": 5.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "대각선으로 분할한 사각형의 넓이 단계별 서술",
    "category": "삼각비 활용",
    "tags": [
      "사각형의 넓이",
      "특수각의 삼각비",
      "서술형"
    ],
    "content": "[서술형 3] 다음 그림의 사각형 $\\mathrm{ABCD}$에서 $\\angle\\mathrm{B} = 90^\\circ$, $\\angle\\mathrm{BAC} = 60^\\circ$, $\\overline{\\mathrm{AB}} = 4\\,\\mathrm{cm}$이고 $\\angle\\mathrm{ACD} = 30^\\circ$, $\\overline{\\mathrm{CD}} = 6\\,\\mathrm{cm}$일 때, 다음 물음에 풀이 과정을 쓰고 답을 구하시오. (5점)<br>(1) $\\triangle\\mathrm{ABC}$의 넓이를 구하시오. (2점, 부분점수 있음)<br>(2) $\\triangle\\mathrm{ACD}$의 넓이를 구하시오. (2점, 부분점수 있음)<br>(3) 사각형 $\\mathrm{ABCD}$의 넓이를 구하시오. (1점)",
    "choices": [],
    "answer": "(1) $8\\sqrt{3}\\,\\mathrm{cm}^2$ / (2) $12\\,\\mathrm{cm}^2$ / (3) $(8\\sqrt{3} + 12)\\,\\mathrm{cm}^2$",
    "solution": "(1) 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 90^\\circ$, $\\angle\\mathrm{BAC} = 60^\\circ$, $\\overline{\\mathrm{AB}} = 4\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{BC}} = 4\\tan 60^\\circ = 4\\sqrt{3}\\,\\mathrm{cm}, \\qquad \\overline{\\mathrm{AC}} = \\dfrac{4}{\\cos 60^\\circ} = 8\\,\\mathrm{cm}$$\n따라서 $\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times 4 \\times 4\\sqrt{3} = 8\\sqrt{3}\\,\\mathrm{cm}^2$이다.\n(2) $\\triangle\\mathrm{ACD}$에서 $\\overline{\\mathrm{AC}} = 8\\,\\mathrm{cm}$, $\\overline{\\mathrm{CD}} = 6\\,\\mathrm{cm}$, $\\angle\\mathrm{ACD} = 30^\\circ$이므로\n$$\\triangle\\mathrm{ACD} = \\dfrac{1}{2} \\times 8 \\times 6 \\times \\sin 30^\\circ = 24 \\times \\dfrac{1}{2} = 12\\,\\mathrm{cm}^2$$\n(3) 따라서 사각형 $\\mathrm{ABCD}$의 넓이는 $\\triangle\\mathrm{ABC} + \\triangle\\mathrm{ACD} = (8\\sqrt{3} + 12)\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$60^\\circ$와 $30^\\circ$ 특수각을 조합해 대각선 $\\overline{\\mathrm{AC}}$를 구하고 두 삼각형의 넓이를 합산한다.",
    "primaryMethod": "$\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}}=4\\sqrt{3}$과 $\\overline{\\mathrm{AC}}=8$을 구해 $\\triangle\\mathrm{ACD}$의 넓이 공식을 적용한다.",
    "decisiveStep": "$\n\\overline{\\mathrm{AC}} = \\frac{4}{\\cos 60^\\circ} = 8$을 구해 두 번째 삼각형의 변으로 넘겨주는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형4",
    "sourceOrdinal": 24,
    "points": 5.0,
    "score": 5.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원 밖의 한 점에서 그은 두 접선의 길이 같음 증명",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "합동 증명",
      "서술형"
    ],
    "content": "[서술형 4] 다음 그림과 같이 원 $\\mathrm{O}$ 밖의 한 점 $\\mathrm{P}$에서 원 $\\mathrm{O}$에 그은 두 접선의 접점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 할 때, $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}}$임을 설명하려고 한다. 아래 물음에 풀이 과정을 쓰고 답을 구하시오. (5점)<br>(1) $\\triangle\\mathrm{OAP} \\equiv \\triangle\\mathrm{OBP}$임을 합동 조건을 포함하여 설명하시오. (3점, 부분점수 있음)<br>(2) (1)을 이용하여 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}}$임을 설명하시오. (2점, 부분점수 있음)",
    "choices": [],
    "answer": "(1) RHS 합동에 의해 $\\triangle\\mathrm{OAP} \\equiv \\triangle\\mathrm{OBP}$ / (2) 합동인 두 삼각형의 대응변이므로 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}}$",
    "solution": "(1) 원의 접선은 그 접점을 지나는 반지름에 수직이므로 $\\angle\\mathrm{OAP} = \\angle\\mathrm{OBP} = 90^\\circ$이다.\n두 직각삼각형 $\\mathrm{OAP}$와 $\\mathrm{OBP}$에서\n• $\\angle\\mathrm{OAP} = \\angle\\mathrm{OBP} = 90^\\circ$\n• $\\overline{\\mathrm{OP}}$는 공통 (빗변)\n• $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}}$ (원의 반지름)\n따라서 빗변의 길이와 다른 한 변의 길이가 각각 같으므로 $\\triangle\\mathrm{OAP} \\equiv \\triangle\\mathrm{OBP}$ (RHS 합동)이다.\n(2) 합동인 두 삼각형에서 대응변의 길이는 같으므로 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 성질 증명 대신 원 밖의 한 점에서 그은 두 접선의 길이가 같음을 RHS 합동으로 증명하도록 주제를 전환했다.",
    "primaryMethod": "$\\angle\\mathrm{OAP}=\\angle\\mathrm{OBP}=90^\\circ$, $\\overline{\\mathrm{OP}}$ 공통, $\\overline{\\mathrm{OA}}=\\overline{\\mathrm{OB}}$로 RHS 합동을 보인다.",
    "decisiveStep": "접선과 반지름의 수직 성질($90^\\circ$)과 RHS 합동 조건을 명확히 서술하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_CIRCLE_TANGENT_PROPERTY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_금당중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
