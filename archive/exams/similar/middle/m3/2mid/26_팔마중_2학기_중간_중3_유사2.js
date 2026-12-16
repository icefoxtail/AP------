window.examTitle = "26_팔마중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2026년 팔마중학교 2학기 중간고사 중3 유사2";
window.examMeta = {
  "stem": "26_팔마중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/26_팔마중_2학기_중간_중3_기출.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "generatedAt": "2026-12-05",
  "ans_seq": [
    5,
    2,
    1,
    1,
    3,
    2,
    5,
    2,
    4,
    4,
    2,
    3,
    1,
    3,
    5,
    3,
    1,
    4,
    5,
    4
  ]
};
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
    "conceptClusterKey": "직각삼각형 세 변과 삼각비 나눗셈 계산",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "피타고라스 정리",
      "직각삼각형"
    ],
    "content": "$\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 10$, $\\overline{\\mathrm{AC}} = 2\\sqrt{13}$일 때, $\\cos A \\div \\tan B$의 값은? (3점)",
    "choices": [
      "$\\dfrac{2\\sqrt{39}}{5}$",
      "$\\dfrac{5\\sqrt{3}}{6}$",
      "$\\dfrac{4\\sqrt3}{5}$",
      "$\\dfrac{13\\sqrt3}{30}$",
      "$\\dfrac{2\\sqrt3}{5}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$이므로 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BC}} = \\sqrt{10^2 - (2\\sqrt{13})^2} = \\sqrt{100 - 52} = \\sqrt{48} = 4\\sqrt{3}$$\n따라서 $\\cos A = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{2\\sqrt{13}}{10} = \\dfrac{\\sqrt{13}}{5}$, $\\tan B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\dfrac{2\\sqrt{13}}{4\\sqrt{3}} = \\dfrac{\\sqrt{13}}{2\\sqrt{3}}$이므로\n$$\\cos A \\div \\tan B = \\dfrac{\\sqrt{13}}{5} \\times \\dfrac{2\\sqrt{3}}{\\sqrt{13}} = \\dfrac{2\\sqrt{3}}{5}$$",
    "questionPlan": {
      "mode": "NONE",
      "reason": "직각과 빗변 및 한 변의 길이가 주어짐"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수 변이 포함된 직각삼각형에서 나머지 변을 구해 $\\cos A \\div \\tan B$를 계산한다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{BC}}=4\\sqrt{3}$을 구한 뒤 $\\cos A$와 $\\tan B$의 나눗셈에서 $\\sqrt{13}$을 약분한다.",
    "decisiveStep": "나눗셈을 역수 곱으로 바꾸어 $\\sqrt{13}$이 약분되는 것을 확인하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "conceptClusterKey": "직각삼각형 두 예각의 삼각비 제곱 합",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "피타고라스 정리"
    ],
    "content": "$\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 7$, $\\overline{\\mathrm{AC}} = 2\\sqrt{6}$일 때, $(\\sin A)^2 + (\\cos B)^2$의 값은? (3점)",
    "choices": [
      "$\\dfrac{10}{7}$",
      "$\\dfrac{50}{49}$",
      "$1$",
      "$\\dfrac{48}{49}$",
      "$\\dfrac{25}{49}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BC}} = \\sqrt{7^2 - (2\\sqrt{6})^2} = \\sqrt{49 - 24} = \\sqrt{25} = 5$$\n따라서 $\\sin A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{5}{7}$, $\\cos B = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{5}{7}$이므로\n$$(\\sin A)^2 + (\\cos B)^2 = \\left(\\dfrac{5}{7}\\right)^2 + \\left(\\dfrac{5}{7}\\right)^2 = \\dfrac{25}{49} + \\dfrac{25}{49} = \\dfrac{50}{49}$$",
    "questionPlan": {
      "mode": "NONE",
      "reason": "직각과 빗변 및 한 변의 길이가 주어짐"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여각 관계 $\\sin A = \\cos B$를 이용해 제곱의 합을 계산한다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=5$를 구해 $\\sin A = \\cos B = \\frac{5}{7}$를 제곱해 더한다.",
    "decisiveStep": "$\\sin A$와 $\\cos B$가 같은 변의 비 $\\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}}$임을 파악하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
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
    "conceptClusterKey": "코사인 조건으로 직각삼각형을 그려 다른 삼각비 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "직각삼각형"
    ],
    "content": "$4\\cos A - \\sqrt{7} = 0$일 때, $\\sin A \\times \\tan A$의 값은? (단, $\\angle\\mathrm{A}$는 예각) (4점)",
    "choices": [
      "$\\dfrac{9\\sqrt7}{28}$",
      "$\\dfrac{3\\sqrt7}{14}$",
      "$\\dfrac{3\\sqrt7}{16}$",
      "$\\dfrac{9}{28}$",
      "$\\dfrac{3\\sqrt7}{28}$"
    ],
    "answer": "①",
    "solution": "$4\\cos A - \\sqrt{7} = 0$에서 $\\cos A = \\dfrac{\\sqrt{7}}{4}$이다.\n빗변의 길이가 $4$, 밑변의 길이가 $\\sqrt{7}$인 직각삼각형을 그리면 높이의 길이는\n$$\\sqrt{4^2 - (\\sqrt{7})^2} = \\sqrt{16 - 7} = 3$$\n따라서 $\\sin A = \\dfrac{3}{4}$, $\\tan A = \\dfrac{3}{\\sqrt{7}} = \\dfrac{3\\sqrt{7}}{7}$이므로\n$$\\sin A \\times \\tan A = \\dfrac{3}{4} \\times \\dfrac{3\\sqrt{7}}{7} = \\dfrac{9\\sqrt{7}}{28}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 $\\cos A$ 방정식에서 직각삼각형을 만들어 $\\sin A \\times \\tan A$를 계산한다.",
    "primaryMethod": "$\\cos A = \\frac{\\sqrt{7}}{4}$로부터 높이 $3$을 구해 $\\sin A$와 $\\tan A$를 곱한다.",
    "decisiveStep": "빗변 $4$, 밑변 $\\sqrt{7}$로 높이 $3$을 구한 뒤 유리화해 곱하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [],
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
    "conceptClusterKey": "특수각 역추적 후 합차 삼각비 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비"
    ],
    "content": "$\\cos x = \\dfrac{1}{2}$이고 $\\sin y = \\dfrac{1}{2}$일 때, $\\tan(x - y) + \\sin(x + y)$의 값은? (단, $0^\\circ \\le x \\le 90^\\circ$, $0^\\circ \\le y \\le 90^\\circ$) (4점)",
    "choices": [
      "$\\dfrac{3+\\sqrt3}{3}$",
      "$1+\\dfrac{\\sqrt3}{6}$",
      "$1$",
      "$\\dfrac{\\sqrt3}{2}$",
      "$\\dfrac{\\sqrt3}{3}$"
    ],
    "answer": "①",
    "solution": "$0^\\circ \\le x, y \\le 90^\\circ$에서 $\\cos x = \\dfrac{1}{2}$이므로 $x = 60^\\circ$이고, $\\sin y = \\dfrac{1}{2}$이므로 $y = 30^\\circ$이다.\n따라서 $x - y = 30^\\circ$, $x + y = 90^\\circ$이므로\n$$\\tan(x - y) + \\sin(x + y) = \\tan 30^\\circ + \\sin 90^\\circ = \\dfrac{\\sqrt{3}}{3} + 1 = \\dfrac{3 + \\sqrt{3}}{3}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 특수각을 역추적한 뒤 차의 탄젠트와 합의 사인을 더해 계산한다.",
    "primaryMethod": "$x=60^\\circ, y=30^\\circ$를 구해 $\\tan 30^\\circ + \\sin 90^\\circ$를 계산한다.",
    "decisiveStep": "$\\cos x=\\frac{1}{2}$에서 $x=60^\\circ$, $\\sin y=\\frac{1}{2}$에서 $y=30^\\circ$를 구분해 대입하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [
      "COND_RANGE"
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
    "conceptClusterKey": "삼각형 내각 비와 두 각의 특수각 연비",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "비례배분"
    ],
    "content": "세 내각의 크기의 비가 $1 : 2 : 3$인 삼각형에서 가장 작은 내각의 크기를 $A$, 두 번째로 큰 내각의 크기를 $B$라 할 때, $\\sin A : \\cos B : \\tan B$의 값은? (4점)",
    "choices": [
      "$1 : \\sqrt{3} : 2$",
      "$2 : 1 : 2\\sqrt{3}$",
      "$1 : 1 : 2\\sqrt{3}$",
      "$1 : 2 : 2\\sqrt{3}$",
      "$1 : 1 : \\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "삼각형의 세 내각의 합은 $180^\\circ$이므로\n$$A = 180^\\circ \\times \\dfrac{1}{1 + 2 + 3} = 30^\\circ, \\qquad B = 180^\\circ \\times \\dfrac{2}{1 + 2 + 3} = 60^\\circ$$\n$\\sin 30^\\circ = \\dfrac{1}{2}$, $\\cos 60^\\circ = \\dfrac{1}{2}$, $\\tan 60^\\circ = \\sqrt{3}$이므로\n$$\\sin A : \\cos B : \\tan B = \\dfrac{1}{2} : \\dfrac{1}{2} : \\sqrt{3} = 1 : 1 : 2\\sqrt{3}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내각 비례배분으로 두 각 $A=30^\\circ, B=60^\\circ$를 구해 서로 다른 두 각의 삼각비 연비를 정리한다.",
    "primaryMethod": "비례배분으로 $A=30^\\circ, B=60^\\circ$를 구하고 각 항에 $2$를 곱해 가장 간단한 비로 나타낸다.",
    "decisiveStep": "$\\frac{1}{2} : \\frac{1}{2} : \\sqrt{3}$을 정수계수 비 $1 : 1 : 2\\sqrt{3}$로 정리하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "conceptClusterKey": "사분원 삼각비 읽기와 여각 합의 계산",
    "category": "삼각비",
    "tags": [
      "사분원",
      "여각의 삼각비"
    ],
    "content": "$\\cos42^\\circ\\approx0.74$, $\\tan42^\\circ\\approx0.90$이다. 주어진 근삿값을 사용하여 $\\cos42^\\circ+\\sin48^\\circ-\\tan42^\\circ$의 값을 구하면? (4점)",
    "choices": [
      "$0.51$",
      "$0.58$",
      "$0.63$",
      "$0.67$",
      "$0.90$"
    ],
    "answer": "②",
    "solution": "$\\sin48^\\circ=\\cos(90^\\circ-48^\\circ)=\\cos42^\\circ$이므로\n$$\\cos42^\\circ+\\sin48^\\circ-\\tan42^\\circ=2\\cos42^\\circ-\\tan42^\\circ$$\n주어진 근삿값을 대입하면\n$$2\\cos42^\\circ-\\tan42^\\circ\\approx 2\\times0.74-0.90=0.58$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여각이 서로 소거되던 구조에서 두 배로 합쳐지는 $\\cos 42^\\circ + \\sin 48^\\circ$ 구조로 전환했다.",
    "primaryMethod": "여각 관계 $\\sin48^\\circ=\\cos42^\\circ$를 이용하여 주어진 근삿값을 대입한다.",
    "decisiveStep": "두 항을 $2\\cos42^\\circ$로 묶은 후 $\\tan42^\\circ$의 근삿값을 뺀다.",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-060",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "건물 높이와 올려본각으로 수평 거리 역산",
    "category": "삼각비 활용",
    "tags": [
      "올려본각",
      "거리 구하기"
    ],
    "content": "다음 그림과 같이 눈높이가 $1.6\\,\\mathrm{m}$인 학생이 건물의 밑면과 같은 수평면에 서 있다. 학생의 눈이 있는 점 $\\mathrm{A}$에서 건물의 꼭대기 $\\mathrm{B}$를 올려본 각의 크기가 $34^\\circ$였다. 이 건물의 전체 높이가 $15.1\\,\\mathrm{m}$일 때, 점 $\\mathrm{A}$에서 건물까지의 수평 거리는? (단, $\\sin 34^\\circ = 0.560$, $\\cos 34^\\circ = 0.829$, $\\tan 34^\\circ = 0.675$로 계산한다.) (4점)",
    "choices": [
      "$16\\,\\mathrm{m}$",
      "$17\\,\\mathrm{m}$",
      "$18\\,\\mathrm{m}$",
      "$19\\,\\mathrm{m}$",
      "$20\\,\\mathrm{m}$"
    ],
    "answer": "⑤",
    "solution": "학생의 눈높이보다 위에 있는 건물의 높이는\n$$15.1 - 1.6 = 13.5\\,\\mathrm{m}$$\n학생과 건물 사이의 수평 거리를 $d\\,\\mathrm{m}$라 하면 $d\\tan 34^\\circ = 13.5$이므로\n$$d = \\dfrac{13.5}{0.675} = 20\\,\\mathrm{m}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리를 주고 높이를 구하던 문제를 전체 높이를 주고 수평 거리를 역산하도록 전환했다.",
    "primaryMethod": "전체 높이에서 눈높이 $1.6\\,\\mathrm{m}$를 뺀 $13.5\\,\\mathrm{m}$를 $\\tan 34^\\circ=0.675$로 나눈다.",
    "decisiveStep": "전체 높이 $15.1$에서 눈높이 $1.6$을 먼저 뺀 뒤 $\\tan 34^\\circ$로 나누는 단계",
    "crossConceptKeys": [
      "CC_ELEVATION_ANGLE",
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-063",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null,
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q07-problem.svg"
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
    "conceptClusterKey": "둔각 135°가 주어진 삼각형의 변의 길이",
    "category": "삼각비 활용",
    "tags": [
      "삼각비와 길이",
      "둔각삼각형"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AC}} = 6\\sqrt{2}$, $\\overline{\\mathrm{BC}} = 8$, $\\angle\\mathrm{ACB} = 135^\\circ$인 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$2\\sqrt{65}$",
      "$2\\sqrt{58}$",
      "$2\\sqrt{34}$",
      "$10$",
      "$2\\sqrt{13}$"
    ],
    "answer": "②",
    "solution": "점 $\\mathrm{A}$에서 직선 $\\mathrm{BC}$의 연장선에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\angle\\mathrm{ACH} = 180^\\circ - 135^\\circ = 45^\\circ$이다.\n직각삼각형 $\\mathrm{ACH}$에서\n$$\\overline{\\mathrm{CH}} = 6\\sqrt{2}\\cos 45^\\circ = 6, \\qquad \\overline{\\mathrm{AH}} = 6\\sqrt{2}\\sin 45^\\circ = 6$$\n따라서 $\\overline{\\mathrm{BH}} = \\overline{\\mathrm{BC}} + \\overline{\\mathrm{CH}} = 8 + 6 = 14$이므로 직각삼각형 $\\mathrm{ABH}$에서\n$$\\overline{\\mathrm{AB}} = \\sqrt{14^2 + 6^2} = \\sqrt{196 + 36} = \\sqrt{232} = 2\\sqrt{58}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "예각 $45^\\circ$에서 둔각 $135^\\circ$로 바꾸어 연장선에 수선을 내리는 구조로 발전시켰다.",
    "primaryMethod": "외각 $45^\\circ$로 $\\overline{\\mathrm{CH}}=\\overline{\\mathrm{AH}}=6$을 구하고 $\\overline{\\mathrm{BH}}=8+6=14$로 피타고라스 정리를 쓴다.",
    "decisiveStep": "연장선 위 수선으로 $\\overline{\\mathrm{BH}} = 8 + 6 = 14$를 구하는 단계",
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE",
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q08-problem.svg"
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
    "conceptClusterKey": "둔각삼각형의 넓이와 둔각 조건으로 변의 길이 역산",
    "category": "삼각비 활용",
    "tags": [
      "삼각형의 넓이",
      "둔각삼각형"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}} = 12\\,\\mathrm{cm}$, $\\angle\\mathrm{A} = 150^\\circ$인 둔각삼각형 $\\mathrm{ABC}$의 넓이가 $27\\,\\mathrm{cm}^2$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$\\dfrac92\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$",
      "$3\\sqrt{6}\\,\\mathrm{cm}$",
      "$9\\,\\mathrm{cm}$",
      "$9\\sqrt3\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "둔각삼각형 $\\mathrm{ABC}$의 넓이 공식에 의해\n$$27 = \\dfrac{1}{2} \\times 12 \\times \\overline{\\mathrm{AC}} \\times \\sin(180^\\circ - 150^\\circ) = 6\\overline{\\mathrm{AC}}\\sin 30^\\circ$$\n$\\sin 30^\\circ = \\dfrac{1}{2}$이므로 $3\\overline{\\mathrm{AC}} = 27 \\implies \\overline{\\mathrm{AC}} = 9\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 변과 넓이로 둔각을 구하던 문항을 둔각 $150^\\circ$와 넓이로 미지의 변을 구하도록 역전환했다.",
    "primaryMethod": "넓이 공식 $\\frac{1}{2} \\times 12 \\times \\overline{\\mathrm{AC}} \\times \\sin 30^\\circ = 27$을 푼다.",
    "decisiveStep": "$\\sin(180^\\circ - 150^\\circ) = \\sin 30^\\circ = \\frac{1}{2}$을 적용해 일차방정식을 푸는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG",
      "CC_OBLIQUE_TRIANGLE_MEASURE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null,
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q09-problem.svg"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "연속 수선이 만드는 작은 직각삼각형 ADE의 넓이",
    "category": "삼각비 활용",
    "tags": [
      "직각삼각형",
      "연속 수선",
      "특수각의 삼각비"
    ],
    "content": "$\\angle\\mathrm{B}=90^\\circ$, $\\angle\\mathrm{A}=60^\\circ$, $\\overline{\\mathrm{AC}}=16$인 직각삼각형 $\\mathrm{ABC}$에서 점 $\\mathrm{D}$는 선분 $\\mathrm{AC}$ 위에 있고 점 $\\mathrm{E}$는 선분 $\\mathrm{AB}$ 위에 있다. $\\overline{\\mathrm{AC}}\\perp\\overline{\\mathrm{BD}}$, $\\overline{\\mathrm{AB}}\\perp\\overline{\\mathrm{DE}}$일 때 삼각형 $\\mathrm{ADE}$의 넓이는? (4점)",
    "choices": [
      "$8\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$4\\sqrt{3}$",
      "$2\\sqrt{3}$",
      "$\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 16$, $\\angle\\mathrm{A} = 60^\\circ$이므로\n$$\\overline{\\mathrm{AB}} = 16\\cos 60^\\circ = 16 \\times \\dfrac{1}{2} = 8$$\n직각삼각형 $\\mathrm{ABD}$에서 $\\angle\\mathrm{ADB} = 90^\\circ$이므로\n$$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AB}}\\cos 60^\\circ = 8 \\times \\dfrac{1}{2} = 4$$\n다시 직각삼각형 $\\mathrm{ADE}$에서 $\\angle\\mathrm{AED} = 90^\\circ$이므로\n$$\\overline{\\mathrm{AE}} = 4\\cos 60^\\circ = 2, \\qquad \\overline{\\mathrm{DE}} = 4\\sin 60^\\circ = 2\\sqrt{3}$$\n따라서 $\\triangle\\mathrm{ADE} = \\dfrac{1}{2} \\times 2 \\times 2\\sqrt{3} = 2\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각비를 3단계 연속 적용해 안쪽 직각삼각형 $\\triangle\\mathrm{ADE}$의 넓이를 구하는 심화 문항이다.",
    "primaryMethod": "$\\overline{\\mathrm{AB}} \\to \\overline{\\mathrm{AD}} \\to (\\overline{\\mathrm{AE}}, \\overline{\\mathrm{DE}})$ 순으로 $60^\\circ$ 삼각비를 3회 연속 적용한다.",
    "decisiveStep": "원본의 $\\triangle\\mathrm{ABD}$가 아니라 한 단계 더 안쪽인 $\\triangle\\mathrm{ADE}$의 두 직각변을 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null,
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q10-problem.svg"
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
    "conceptClusterKey": "사각형 넓이와 둔각 조건으로 대각선 길이 역산",
    "category": "삼각비 활용",
    "tags": [
      "사각형의 넓이",
      "대각선"
    ],
    "content": "사각형 $\\mathrm{ABCD}$의 두 대각선 $\\mathrm{AC}$, $\\mathrm{BD}$가 이루는 각 중 둔각의 크기가 $120^\\circ$이고, $\\overline{\\mathrm{AC}} = 14\\,\\mathrm{cm}$, 사각형 $\\mathrm{ABCD}$의 넓이가 $28\\sqrt{3}\\,\\mathrm{cm}^2$일 때, 대각선 $\\mathrm{BD}$의 길이는? (4점)",
    "choices": [
      "$6\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$",
      "$4\\sqrt{6}\\,\\mathrm{cm}$",
      "$8\\sqrt{3}\\,\\mathrm{cm}$",
      "$16\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "두 대각선이 이루는 둔각의 크기가 $120^\\circ$이므로 예각의 크기는 $180^\\circ - 120^\\circ = 60^\\circ$이다.\n사각형 $\\mathrm{ABCD}$의 넓이 공식에 의해\n$$\\dfrac{1}{2} \\times 14 \\times \\overline{\\mathrm{BD}} \\times \\sin 60^\\circ = 28\\sqrt{3}$$\n$$7 \\times \\overline{\\mathrm{BD}} \\times \\dfrac{\\sqrt{3}}{2} = 28\\sqrt{3} \\implies \\overline{\\mathrm{BD}} = 8\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이를 구하는 순방향에서 둔각 $120^\\circ$와 넓이를 주고 다른 대각선 길이를 역추적하도록 전환했다.",
    "primaryMethod": "둔각 $120^\\circ$를 예각 $60^\\circ$로 바꾼 뒤 사각형 넓이 방정식에서 $\\overline{\\mathrm{BD}}$를 구한다.",
    "decisiveStep": "$\\sin(180^\\circ - 120^\\circ) = \\sin 60^\\circ$를 대입해 $\\overline{\\mathrm{BD}}$를 역산하는 단계",
    "crossConceptKeys": [
      "CC_QUADRILATERAL_AREA_TRIG",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "직사각형 대각선 수선 닮음과 삼각비 합",
    "category": "삼각비 활용",
    "tags": [
      "직사각형",
      "직각삼각형의 닮음",
      "삼각비"
    ],
    "content": "직사각형 $\\mathrm{ABCD}$에서 대각선 $\\mathrm{AC}$에 꼭짓점 $\\mathrm{D}$에서 내린 수선의 발을 $\\mathrm{E}$라 하자. $\\overline{\\mathrm{AE}} = 16$, $\\overline{\\mathrm{EC}} = 9$이고 $\\angle\\mathrm{ACB} = x^\\circ$일 때, $\\sin x^\\circ + \\cos x^\\circ$의 값은? (5점)",
    "choices": [
      "$\\dfrac35$",
      "$\\dfrac45$",
      "$\\dfrac75$",
      "$\\dfrac85$",
      "$\\dfrac95$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{AC}} = 16 + 9 = 25$이다.\n직각삼각형 $\\mathrm{ADC}$에서 $\\overline{\\mathrm{DE}} \\perp \\overline{\\mathrm{AC}}$이므로 직각삼각형의 닮음에 의해\n$$\\overline{\\mathrm{AD}}^2 = \\overline{\\mathrm{AE}} \\cdot \\overline{\\mathrm{AC}} = 16 \\times 25 = 400 \\implies \\overline{\\mathrm{AD}} = 20$$\n$$\\overline{\\mathrm{CD}}^2 = \\overline{\\mathrm{EC}} \\cdot \\overline{\\mathrm{AC}} = 9 \\times 25 = 225 \\implies \\overline{\\mathrm{CD}} = 15$$\n직사각형에서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{AD}} = 20$, $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}} = 15$이므로 직각삼각형 $\\mathrm{ABC}$에서\n$$\\sin x^\\circ = \\dfrac{15}{25} = \\dfrac{3}{5}, \\qquad \\cos x^\\circ = \\dfrac{20}{25} = \\dfrac{4}{5}$$\n따라서 $\\sin x^\\circ + \\cos x^\\circ = \\dfrac{3}{5} + \\dfrac{4}{5} = \\dfrac{7}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 닮음으로 두 변을 모두 구해 $\\sin x^\\circ + \\cos x^\\circ$를 계산한다.",
    "primaryMethod": "$\\overline{\\mathrm{AD}}^2 = 16\\times 25$, $\\overline{\\mathrm{CD}}^2 = 9\\times 25$로 세 변 $15, 20, 25$를 구한다.",
    "decisiveStep": "두 변 $\\overline{\\mathrm{AB}}=15, \\overline{\\mathrm{BC}}=20$을 구해 $\\sin x^\\circ$와 $\\cos x^\\circ$를 더하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE",
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q12-problem.svg"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "폭이 일정한 종이띠 접기와 30° 삼각비 넓이",
    "category": "삼각비 활용",
    "tags": [
      "종이접기",
      "이등변삼각형",
      "삼각형의 넓이"
    ],
    "content": "폭이 $5\\,\\mathrm{cm}$인 직사각형 모양의 종이를 선분 $\\mathrm{AC}$를 따라 접었다. 접힌 부분의 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}$이고 $\\angle\\mathrm{ABC}=30^\\circ$이다. 점 $\\mathrm{C}$에서 직선 $\\mathrm{AB}$까지의 거리가 $5\\,\\mathrm{cm}$일 때 삼각형 $\\mathrm{ABC}$의 넓이는? (5점)",
    "choices": [
      "$25\\,\\mathrm{cm}^2$",
      "$15\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$25\\sqrt{2}\\,\\mathrm{cm}^2$",
      "$25\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$50\\,\\mathrm{cm}^2$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}$이고 $\\angle\\mathrm{ABC}=30^\\circ$이다. 점 $\\mathrm{C}$에서 직선 $\\mathrm{AB}$까지의 거리를 이용하면\n$\\overline{\\mathrm{BC}}\\sin30^\\circ=5 \\implies \\overline{\\mathrm{BC}}=10\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{AB}}=10\\,\\mathrm{cm}$이므로 삼각형의 넓이는\n$\\dfrac12\\times10\\times5=25\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "등변과 끼인각 및 높이가 직접 제시됨"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 $45^\\circ$에서 $30^\\circ$로 전환해 $\\sin 30^\\circ$로 밑변을 구하고 넓이를 계산한다.",
    "primaryMethod": "주어진 높이와 $\\sin30^\\circ$로 $\\overline{BC}=10$을 구하고 같은 길이인 밑변과 높이를 이용한다.",
    "decisiveStep": "$\\overline{AB}=\\overline{BC}=5\\div\\sin30^\\circ$를 구한다.",
    "crossConceptKeys": [
      "CC_PAPER_FOLDING_SIMILARITY",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "현의 성질과 접선 직각삼각형 길이의 차",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질",
      "원의 접선"
    ],
    "content": "첫 번째 원은 반지름이 $10\\,\\mathrm{cm}$이고 중심에서 현까지의 거리가 $6\\,\\mathrm{cm}$이다. 이 현의 길이를 $x\\,\\mathrm{cm}$라 하자. 두 번째 원은 중심이 $\\mathrm{O}$이고 반지름이 $8\\,\\mathrm{cm}$이다. 점 $\\mathrm{P}$에서 그은 접선의 접점이 $\\mathrm{A}$이고 $\\overline{\\mathrm{PO}}=17\\,\\mathrm{cm}$이다. $\\overline{\\mathrm{PA}}=y\\,\\mathrm{cm}$일 때 $x-y$의 값은? (3점)",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$",
      "$7$"
    ],
    "answer": "③",
    "solution": "첫 번째 원의 중심에서 현에 내린 수선은 현을 이등분하므로 반현의 길이는 $\\sqrt{10^2 - 6^2} = 8\\,\\mathrm{cm}$이다. 따라서 현의 길이 $x = 2 \\times 8 = 16$이다.\n두 번째 원에서 접점 $\\mathrm{A}$에 대해 $\\overline{\\mathrm{OA}} \\perp \\overline{\\mathrm{PA}}$이므로 피타고라스 정리에 의해 접선의 길이 $y = \\overline{\\mathrm{PA}} = \\sqrt{17^2 - 8^2} = 15$이다.\n따라서 $x - y = 16 - 15 = 1$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "서로 독립인 두 원의 반지름과 거리, 구할 길이를 본문에서 각각 정의함"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원에서 각각 현의 길이 $x$와 접선의 길이 $y$를 피타고라스 정리로 구한 뒤 차 $x - y$를 계산한다.",
    "primaryMethod": "첫 번째 원에서 $x=2\\sqrt{10^2-6^2}=16$, 두 번째 원에서 $y=\\sqrt{17^2-8^2}=15$를 구해 뺀다.",
    "decisiveStep": "두 그림 모두 피타고라스 정리를 적용한 뒤 합이 아닌 차 $x - y$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE",
      "CC_CIRCLE_TANGENT_PROPERTY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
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
    "conceptClusterKey": "수직인 지름과 현의 길이 조건으로 분할 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "다음 그림과 같이 원 $\\mathrm{O}$의 지름 $\\mathrm{AB}$와 현 $\\mathrm{CD}$가 점 $\\mathrm{M}$에서 수직으로 만난다. $\\overline{\\mathrm{CD}} = 12\\,\\mathrm{cm}$, $\\overline{\\mathrm{MB}} = 2\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{AM}}$의 길이는? (4점)",
    "choices": [
      "$8\\,\\mathrm{cm}$",
      "$10\\,\\mathrm{cm}$",
      "$16\\,\\mathrm{cm}$",
      "$17\\,\\mathrm{cm}$",
      "$18\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "원의 반지름의 길이를 $r\\,\\mathrm{cm}$라 하면 $\\overline{\\mathrm{OM}} = (r - 2)\\,\\mathrm{cm}$이다.\n지름이 현에 수직이므로 $\\overline{\\mathrm{CM}} = \\dfrac{1}{2}\\overline{\\mathrm{CD}} = 6\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OMC}$에서 피타고라스 정리에 의해\n$$r^2 = (r - 2)^2 + 6^2 \\implies r^2 = r^2 - 4r + 4 + 36 \\implies 4r = 40 \\implies r = 10$$\n따라서 원의 지름은 $20\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{AM}} = 20 - 2 = 18\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분할된 지름에서 현을 구하던 문제를 현의 길이를 주고 나머지 분할 길이 $\\overline{\\mathrm{AM}}$을 역추적하도록 전환했다.",
    "primaryMethod": "반지름을 $r$로 두어 $r^2=(r-2)^2+6^2$에서 $r=10$을 구하고 지름 $20$에서 $2$를 뺀다.",
    "decisiveStep": "반지름 $r=10$을 구한 뒤 지름 $2r=20$에서 $\\overline{\\mathrm{MB}}=2$를 빼서 $\\overline{\\mathrm{AM}}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH",
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q15-problem.svg"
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
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "원주각 조건으로 같은 거리 두 현의 수선 사이각 역산",
    "category": "원의 성질",
    "tags": [
      "원주각",
      "중심각",
      "현의 성질"
    ],
    "content": "원 $\\mathrm{O}$ 위의 세 점 $\\mathrm{A,B,C}$에 대하여 점 $\\mathrm{M}$은 현 $\\mathrm{AB}$ 위에, 점 $\\mathrm{N}$은 현 $\\mathrm{BC}$ 위에 있다. $\\overline{\\mathrm{OM}}\\perp\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{ON}}\\perp\\overline{\\mathrm{BC}}$이고 $\\overline{\\mathrm{OM}}=\\overline{\\mathrm{ON}}$이다. $\\angle\\mathrm{ACB}=56^\\circ$일 때 $\\angle\\mathrm{MON}$의 크기는? (4점)",
    "choices": [
      "$56^\\circ$",
      "$68^\\circ$",
      "$112^\\circ$",
      "$124^\\circ$",
      "$136^\\circ$"
    ],
    "answer": "③",
    "solution": "원주각 $\\angle\\mathrm{ACB} = 56^\\circ$이므로 호 $\\mathrm{AB}$에 대한 중심각은 $\\angle\\mathrm{AOB} = 2\\angle\\mathrm{ACB} = 112^\\circ$이다.\n$\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$이고, 두 현에 대한 중심각도 $\\angle\\mathrm{BOC} = \\angle\\mathrm{AOB} = 112^\\circ$로 같다.\n중심에서 현에 내린 수선은 중심각을 이등분하므로\n$$\\angle\\mathrm{MOB} = \\dfrac{1}{2}\\angle\\mathrm{AOB} = 56^\\circ, \\qquad \\angle\\mathrm{NOB} = \\dfrac{1}{2}\\angle\\mathrm{BOC} = 56^\\circ$$\n따라서 $\\angle\\mathrm{MON} = \\angle\\mathrm{MOB} + \\angle\\mathrm{NOB} = 56^\\circ + 56^\\circ = 112^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\angle\\mathrm{MON}$에서 원주각을 구하던 문제를 원주각에서 $\\angle\\mathrm{MON}$을 역추적하도록 전환했다.",
    "primaryMethod": "원주각의 2배로 중심각 $\\angle\\mathrm{AOB}=112^\\circ$를 구하고, 중심각 이등분 성질로 $\\angle\\mathrm{MON}=112^\\circ$를 얻는다.",
    "decisiveStep": "두 현의 중심거리가 같아 $\\angle\\mathrm{AOB}=\\angle\\mathrm{BOC}$임을 이용해 $\\angle\\mathrm{MON}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE",
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q16-problem.svg"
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
    "conceptClusterKey": "중심각과 반지름이 주어진 두 접선 삼각형의 넓이",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "삼각형의 넓이"
    ],
    "content": "다음 그림에서 두 점 $\\mathrm{A}$와 $\\mathrm{B}$는 점 $\\mathrm{P}$에서 원 $\\mathrm{O}$에 그은 두 접선의 접점이다. 원 $\\mathrm{O}$의 반지름의 길이가 $4\\,\\mathrm{cm}$이고 $\\angle\\mathrm{AOB} = 120^\\circ$일 때, 삼각형 $\\mathrm{APB}$의 넓이는? (4점)",
    "choices": [
      "$12\\sqrt3\\,\\mathrm{cm}^2$",
      "$16\\sqrt3\\,\\mathrm{cm}^2$",
      "$20\\sqrt3\\,\\mathrm{cm}^2$",
      "$24\\sqrt3\\,\\mathrm{cm}^2$",
      "$28\\sqrt3\\,\\mathrm{cm}^2$"
    ],
    "answer": "①",
    "solution": "사각형 $\\mathrm{OAPB}$에서 $\\angle\\mathrm{OAP} = \\angle\\mathrm{OBP} = 90^\\circ$이므로 $\\angle\\mathrm{APB} = 180^\\circ - 120^\\circ = 60^\\circ$이다.\n$\\triangle\\mathrm{OAP} \\equiv \\triangle\\mathrm{OBP}$(RHS 합동)이므로 $\\angle\\mathrm{AOP} = 60^\\circ$이고, 직각삼각형 $\\mathrm{OAP}$에서\n$$\\overline{\\mathrm{PA}} = 4\\tan 60^\\circ = 4\\sqrt{3}\\,\\mathrm{cm}$$\n또한 $\\overline{\\mathrm{PB}} = \\overline{\\mathrm{PA}} = 4\\sqrt{3}\\,\\mathrm{cm}$이므로 $\\triangle\\mathrm{APB}$의 넓이는\n$$\\dfrac{1}{2} \\times 4\\sqrt{3} \\times 4\\sqrt{3} \\times \\sin 60^\\circ = 24 \\times \\dfrac{\\sqrt{3}}{2} = 12\\sqrt{3}\\,\\mathrm{cm}^2$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선의 길이를 직접 주지 않고 원의 반지름과 중심각 $\\angle\\mathrm{AOB}=120^\\circ$를 주어 한 단계 더 구하도록 발전시켰다.",
    "primaryMethod": "$\\angle\\mathrm{APB}=60^\\circ$, $\\angle\\mathrm{AOP}=60^\\circ$를 구해 $\\overline{\\mathrm{PA}}=4\\sqrt{3}$을 얻고 $\\triangle\\mathrm{APB}$ 넓이를 구한다.",
    "decisiveStep": "반지름 $4$와 $\\angle\\mathrm{AOP}=60^\\circ$로부터 접선 길이 $\\overline{\\mathrm{PA}}=4\\sqrt{3}$을 먼저 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH",
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q17-problem.svg"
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
    "conceptClusterKey": "원에 외접하는 사각형의 대변 합과 일차방정식",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "외접사각형"
    ],
    "content": "다음 그림에서 사각형 $\\mathrm{ABCD}$가 원 $\\mathrm{O}$에 외접할 때, $\\overline{\\mathrm{AB}} = (x + 3)\\,\\mathrm{cm}$, $\\overline{\\mathrm{BC}} = 12\\,\\mathrm{cm}$, $\\overline{\\mathrm{CD}} = (2x + 1)\\,\\mathrm{cm}$, $\\overline{\\mathrm{DA}} = 7\\,\\mathrm{cm}$이면 $\\overline{\\mathrm{CD}}$의 길이는? (4점)",
    "choices": [
      "$5\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$",
      "$10\\,\\mathrm{cm}$",
      "$11\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "원에 외접하는 사각형에서 마주 보는 두 변의 길이의 합은 서로 같으므로\n$$\\overline{\\mathrm{AB}} + \\overline{\\mathrm{CD}} = \\overline{\\mathrm{BC}} + \\overline{\\mathrm{DA}}$$\n$$(x + 3) + (2x + 1) = 12 + 7 \\implies 3x + 4 = 19 \\implies 3x = 15 \\implies x = 5$$\n따라서 $\\overline{\\mathrm{CD}} = 2 \\times 5 + 1 = 11\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 대변을 미지수 $x$에 대한 일차식으로 주어 $x$를 구한 뒤 $\\overline{\\mathrm{CD}}$까지 대입해 계산하도록 발전시켰다.",
    "primaryMethod": "대변 합 등식 $(x+3)+(2x+1)=12+7$에서 $x=5$를 구해 $2x+1$에 대입한다.",
    "decisiveStep": "$x=5$에서 멈추지 않고 $\\overline{\\mathrm{CD}} = 2x + 1 = 11$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCUMSCRIBED_POLYGON",
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH",
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q18-problem.svg"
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
    "conceptClusterKey": "반원 넓이와 외접 사다리꼴에서 변의 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "반원",
      "피타고라스 정리"
    ],
    "content": "반원 $\\mathrm{O}$의 지름은 $\\mathrm{BC}$이다. 두 끝점 $\\mathrm{B},\\mathrm{C}$에서 그은 접선 위에 각각 점 $\\mathrm{A}$, $\\mathrm{D}$가 있고, 선분 $\\mathrm{AD}$는 점 $\\mathrm{E}$에서 반원에 접한다. 반원의 넓이가 $\\dfrac{25\\pi}{2}\\,\\mathrm{cm}^2$이고 $\\overline{\\mathrm{AB}}=3\\,\\mathrm{cm}$일 때 $\\overline{\\mathrm{CD}}$의 길이는? (단, $\\overline{\\mathrm{CD}}>\\overline{\\mathrm{AB}}$) (4점)",
    "choices": [
      "$\\dfrac{13}{3}\\,\\mathrm{cm}$",
      "$\\dfrac{16}{3}\\,\\mathrm{cm}$",
      "$\\dfrac{19}{3}\\,\\mathrm{cm}$",
      "$\\dfrac{22}{3}\\,\\mathrm{cm}$",
      "$\\dfrac{25}{3}\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "반지름을 $r\\,\\mathrm{cm}$라 하면 $\\dfrac12\\pi r^2=\\dfrac{25\\pi}{2}$이므로 $r=5$이다.\n$\\overline{CD}=y\\,\\mathrm{cm}$라 하자. 두 접선의 길이가 같으므로 $\\overline{AD}=(3+y)\\,\\mathrm{cm}$이다.\n$\\overline{AD}$의 수평 성분은 $2r=10$이고 수직 성분은 $y-3$이므로\n$$(3+y)^2=10^2+(y-3)^2 \\implies 12y=100 \\implies y=\\dfrac{25}{3}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원의 넓이를 구하던 문제를 반원의 넓이로부터 한 변 $\\overline{\\mathrm{CD}}$를 역산하도록 전환했다.",
    "primaryMethod": "반원 넓이로 지름 $10$을 구한 뒤 두 접선의 길이와 피타고라스 정리로 $(y+3)^2=(y-3)^2+10^2$을 푼다.",
    "decisiveStep": "반원 넓이 $\\dfrac{25\\pi}{2}$에서 지름 $10$을 구해 평행한 두 접선 사이의 거리로 사용한다.",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH",
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q19-problem.svg"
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
    "conceptClusterKey": "동심원에서 작은 원에 접하는 수직 두 현의 짧은 선분 길이",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "동심원",
      "현의 성질"
    ],
    "content": "중심이 같은 두 원의 반지름은 각각 $8$, $17$이다. 큰 원의 두 현 $\\mathrm{AB}$, $\\mathrm{CD}$는 각각 작은 원에 점 $\\mathrm{Q}$, $\\mathrm{R}$에서 접하고 점 $\\mathrm{P}$에서 수직으로 만난다. $\\overline{\\mathrm{AP}}>\\overline{\\mathrm{PB}}$일 때 $\\overline{\\mathrm{PB}}$의 길이는? (5점)",
    "choices": [
      "$15$",
      "$12$",
      "$8$",
      "$7$",
      "$5$"
    ],
    "answer": "④",
    "solution": "두 현이 작은 원에 접하므로 중심 $\\mathrm{O}$에서 각 현까지의 거리는 모두 작은 원의 반지름 $8$이다.\n큰 원의 반지름이 $17$이므로 직각삼각형 $\\mathrm{OQB}$에서 반현의 길이는\n$$\\overline{\\mathrm{QB}} = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15$$\n$\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{CD}}$이고 $\\overline{\\mathrm{OQ}} = \\overline{\\mathrm{OR}} = 8$이므로 사각형 $\\mathrm{OQPR}$은 한 변의 길이가 $8$인 정사각형이고 $\\overline{\\mathrm{QP}} = 8$이다.\n$\\overline{\\mathrm{AP}} > \\overline{\\mathrm{PB}}$이므로 점 $\\mathrm{P}$는 선분 $\\mathrm{QB}$ 위에 있고,\n$$\\overline{\\mathrm{PB}} = \\overline{\\mathrm{QB}} - \\overline{\\mathrm{QP}} = 15 - 8 = 7$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$8$-$15$-$17$ 직각삼각형과 정사각형 성질을 결합해 긴 선분이 아닌 짧은 선분 $\\overline{\\mathrm{PB}}$를 구하는 심화 문항이다.",
    "primaryMethod": "반현 $\\overline{\\mathrm{QB}}=15$에서 정사각형 한 변 $\\overline{\\mathrm{QP}}=8$을 빼서 $\\overline{\\mathrm{PB}}=7$을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AP}} > \\overline{\\mathrm{PB}}$ 조건으로부터 $\\overline{\\mathrm{PB}}$가 합이 아닌 차($15-8$)임을 판별하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR",
      "CC_CIRCLE_TANGENT_PROPERTY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH",
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q20-problem.svg"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형1",
    "sourceOrdinal": 21,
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
    "conceptClusterKey": "직육면체 공간대각선과 삼각비 곱 계산",
    "category": "삼각비 활용",
    "tags": [
      "입체도형",
      "공간대각선",
      "서술형"
    ],
    "content": "다음 그림과 같이 밑면의 가로 길이가 $3$, 세로 길이가 $4$, 높이가 $5$인 직육면체 $\\mathrm{ABCD-EFGH}$에서 $\\angle\\mathrm{CEG} = x^\\circ$라 할 때, $\\sin x^\\circ \\times \\cos x^\\circ$의 값을 구하는 과정을 설명하시오. (5점, 부분점수 있음)",
    "choices": [],
    "answer": "$\\dfrac{1}{2}$",
    "solution": "밑면 $\\mathrm{EFGH}$는 가로 $3$, 세로 $4$인 직사각형이므로 밑면의 대각선 $\\overline{\\mathrm{EG}}$의 길이는\n$$\\overline{\\mathrm{EG}} = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$$\n직각삼각형 $\\mathrm{EGC}$에서 $\\angle\\mathrm{EGC} = 90^\\circ$이고 $\\overline{\\mathrm{EG}} = \\overline{\\mathrm{CG}} = 5$이므로 공간대각선 $\\overline{\\mathrm{EC}}$의 길이는\n$$\\overline{\\mathrm{EC}} = \\sqrt{5^2 + 5^2} = 5\\sqrt{2}$$\n따라서 $\\sin x^\\circ = \\dfrac{5}{5\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$, $\\cos x^\\circ = \\dfrac{5}{5\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$이므로\n$$\\sin x^\\circ \\times \\cos x^\\circ = \\dfrac{\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{2}}{2} = \\dfrac{1}{2}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "solid-figure-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육면체에서 직육면체로 바꾸어 밑면 대각선이 높이와 같아지는 구조를 서술한다.",
    "primaryMethod": "밑면 대각선 $\\overline{\\mathrm{EG}}=5$와 공간대각선 $\\overline{\\mathrm{EC}}=5\\sqrt{2}$를 구해 $\\sin x^\\circ \\cos x^\\circ$를 계산한다.",
    "decisiveStep": "밑면 대각선 $5$가 높이 $5$와 같아져 $x=45^\\circ$가 됨을 구해 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE",
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q21-problem.svg"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형2",
    "sourceOrdinal": 22,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 올려본각 45°, 60°와 이동 거리로 탑의 높이 구하기",
    "category": "삼각비 활용",
    "tags": [
      "올려본각",
      "무리수 유리화",
      "서술형"
    ],
    "content": "탑의 밑면과 같은 수평면 위의 점 $\\mathrm{A}$에서 탑의 꼭대기 $\\mathrm{B}$를 올려본 각은 $45^\\circ$이다. 탑 쪽으로 수평으로 $20\\,\\mathrm{m}$ 다가간 점 $\\mathrm{D}$에서 $\\mathrm{B}$를 올려본 각은 $60^\\circ$이다. 탑의 높이를 구하는 과정을 설명하시오. (5점, 부분점수 있음)",
    "choices": [],
    "answer": "$10(3 + \\sqrt{3})\\,\\mathrm{m}$",
    "solution": "탑의 밑점을 $\\mathrm{C}$, 탑의 높이를 $\\overline{\\mathrm{BC}} = h\\,\\mathrm{m}$라 하자.\n직각삼각형 $\\mathrm{BCA}$에서 $\\angle\\mathrm{BAC} = 45^\\circ$이므로 $\\overline{\\mathrm{AC}} = \\dfrac{h}{\\tan 45^\\circ} = h\\,\\mathrm{m}$이다.\n직각삼각형 $\\mathrm{BCD}$에서 $\\angle\\mathrm{BDC} = 60^\\circ$이므로 $\\overline{\\mathrm{CD}} = \\dfrac{h}{\\tan 60^\\circ} = \\dfrac{h}{\\sqrt{3}}\\,\\mathrm{m}$이다.\n$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AC}} - \\overline{\\mathrm{CD}} = 20$이므로\n$$h - \\dfrac{h}{\\sqrt{3}} = 20 \\implies \\left(\\dfrac{\\sqrt{3} - 1}{\\sqrt{3}}\\right)h = 20$$\n$$h = \\dfrac{20\\sqrt{3}}{\\sqrt{3} - 1} = \\dfrac{20\\sqrt{3}(\\sqrt{3} + 1)}{(\\sqrt{3} - 1)(\\sqrt{3} + 1)} = 10\\sqrt{3}(\\sqrt{3} + 1) = 10(3 + \\sqrt{3})\\,\\mathrm{m}$$",
    "questionPlan": {
      "mode": "NONE",
      "reason": "두 관측점의 수평 이동 거리와 올려본 각이 주어짐"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 조합을 $45^\\circ, 60^\\circ$로 전환해 분모에 $\\sqrt{3}$과 $\\sqrt{3}-1$이 동시에 나타나는 유리화 방정식을 푼다.",
    "primaryMethod": "$\\overline{\\mathrm{AC}}=h, \\overline{\\mathrm{CD}}=\\frac{h}{\\sqrt{3}}$을 세워 $h(1 - \\frac{1}{\\sqrt{3}}) = 20$을 풀고 유리화한다.",
    "decisiveStep": "$\\frac{20\\sqrt{3}}{\\sqrt{3}-1}$의 분모를 켤레무리수로 유리화하여 $10(3+\\sqrt{3})$으로 정리하는 단계",
    "crossConceptKeys": [
      "CC_ELEVATION_ANGLE",
      "CC_DENOMINATOR_RATIONALIZATION_CONJUGATE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-063",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형3",
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반지름과 활꼴 높이로 전체 현의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질",
      "서술형"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $13\\,\\mathrm{cm}$인 원 $\\mathrm{O}$에서 점 $\\mathrm{C}$는 원 위에 있다. $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OC}}$이고 두 선분의 교점을 $\\mathrm{M}$이라 하자. $\\overline{\\mathrm{CM}} = 8\\,\\mathrm{cm}$일 때, 현 $\\mathrm{AB}$의 길이를 구하는 과정을 설명하시오. (5점, 부분점수 있음)",
    "choices": [],
    "answer": "$24\\,\\mathrm{cm}$",
    "solution": "원의 반지름의 길이가 $13\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{OB}} = 13\\,\\mathrm{cm}$이고, $\\overline{\\mathrm{OM}} = 13 - 8 = 5\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OMB}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BM}} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\,\\mathrm{cm}$$\n원의 중심에서 현에 내린 수선은 현을 이등분하므로\n$$\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{BM}} = 2 \\times 12 = 24\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반현으로 반지름을 구하던 문제를 반지름 $13\\,\\mathrm{cm}$와 $\\overline{\\mathrm{CM}}=8\\,\\mathrm{cm}$로 전체 현의 길이를 구하도록 역전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{OM}}=13-8=5$를 구한 뒤 피타고라스 정리로 $\\overline{\\mathrm{BM}}=12$를 얻어 $2$배한다.",
    "decisiveStep": "반현 $\\overline{\\mathrm{BM}}=12$를 구한 뒤 전체 현 $\\overline{\\mathrm{AB}}=24$로 답하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH",
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q23-problem.svg"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형4",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직사각형 세 변에 접하는 원과 접선 DH로 가로 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "직사각형",
      "서술형"
    ],
    "content": "다음 그림에서 원 $\\mathrm{O}$는 직사각형 $\\mathrm{ABCD}$의 세 변 $\\mathrm{AD}$, $\\mathrm{AB}$, $\\mathrm{BC}$와 각각 점 $\\mathrm{E}$, $\\mathrm{F}$, $\\mathrm{G}$에서 접한다. 점 $\\mathrm{H}$는 점 $\\mathrm{G}$와 $\\mathrm{C}$ 사이에 있고, 선분 $\\overline{\\mathrm{DH}}$는 원 $\\mathrm{O}$의 접선이고 점 $\\mathrm{I}$는 접점이며 $\\overline{\\mathrm{DC}} = 12\\,\\mathrm{cm}$, $\\overline{\\mathrm{DH}} = 15\\,\\mathrm{cm}$일 때, 직사각형 $\\mathrm{ABCD}$의 가로 길이 $\\overline{\\mathrm{BC}}$를 구하는 과정을 설명하시오. (5점, 부분점수 있음)",
    "choices": [],
    "answer": "$18\\,\\mathrm{cm}$",
    "solution": "직각삼각형 $\\mathrm{DCH}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{CH}} = \\sqrt{15^2 - 12^2} = \\sqrt{225 - 144} = \\sqrt{81} = 9\\,\\mathrm{cm}$$\n원 $\\mathrm{O}$는 직사각형의 두 변 $\\mathrm{AD}$, $\\mathrm{BC}$에 접하므로 지름이 $\\overline{\\mathrm{DC}} = 12\\,\\mathrm{cm}$이고 반지름은 $6\\,\\mathrm{cm}$이다. 따라서 $\\overline{\\mathrm{AE}} = \\overline{\\mathrm{BG}} = 6\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{GH}} = x\\,\\mathrm{cm}$라 하면 $\\overline{\\mathrm{BC}} = 6 + x + 9 = (15 + x)\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{DE}} = \\overline{\\mathrm{AD}} - 6 = (15 + x) - 6 = (9 + x)\\,\\mathrm{cm}$$\n원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{DI}} = \\overline{\\mathrm{DE}} = 9 + x$, $\\overline{\\mathrm{HI}} = \\overline{\\mathrm{HG}} = x$이다.\n$$\\overline{\\mathrm{DH}} = (9 + x) + x = 15 \\implies 2x = 6 \\implies x = 3$$\n따라서 직사각형 $\\mathrm{ABCD}$의 가로 길이 $\\overline{\\mathrm{BC}} = 15 + 3 = 18\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 내접원 접선 문제에서 $\\overline{\\mathrm{GH}}$를 구한 뒤 직사각형 전체 가로 길이 $\\overline{\\mathrm{BC}}$까지 구하는 심화 서술형 문항이다.",
    "primaryMethod": "$\\overline{\\mathrm{CH}}=9$와 반지름 $6$을 구해 $\\overline{\\mathrm{DH}}=(9+x)+x=15$에서 $x=3$을 얻고 $\\overline{\\mathrm{BC}}=15+3=18$을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{GH}}=3$에서 멈추지 않고 $\\overline{\\mathrm{BC}}=6+3+9=18$까지 완결하는 단계",
    "crossConceptKeys": [
      "CC_RECTANGLE_INSCRIBED_CIRCLE_TANGENT",
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH",
    "image": "assets/images/26_팔마중_2학기_중간_중3_유사2/q24-problem.svg"
  }
];
