window.examTitle = "25_풍덕중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2025 풍덕중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "25_풍덕중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/25_풍덕중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    1,
    3,
    1,
    3,
    5,
    4,
    5,
    4,
    5,
    5,
    2,
    2,
    4,
    3,
    3,
    1,
    1,
    2,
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
    "conceptClusterKey": "직각삼각형 세 변과 두 예각의 탄젠트 합",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "그림과 같은 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{B} = 90^\\circ$)에서 $\\overline{\\mathrm{AC}} = 5$, $\\overline{\\mathrm{AB}} = 3$일 때, $\\tan A + \\tan C$의 값은? (3점)",
    "choices": [
      "$\\dfrac{7}{3}$",
      "$\\dfrac{25}{12}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{13}{12}$",
      "$\\dfrac{7}{12}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 90^\\circ$이므로 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BC}} = \\sqrt{5^2 - 3^2} = \\sqrt{25 - 9} = 4$$\n따라서 $\\tan A = \\dfrac{4}{3}$, $\\tan C = \\dfrac{3}{4}$이므로\n$$\\tan A + \\tan C = \\dfrac{4}{3} + \\dfrac{3}{4} = \\dfrac{16 + 9}{12} = \\dfrac{25}{12}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리로 나머지 변을 구한 뒤 두 예각의 탄젠트 합을 계산한다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=4$를 구해 $\\tan A = \\frac{4}{3}$와 $\\tan C = \\frac{3}{4}$를 더한다.",
    "decisiveStep": "기준각 $A, C$에 따라 분자·분모가 역수 관계임을 확인해 통분하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "직각삼각형 한 변과 60°로 나머지 두 변의 곱 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비와 길이",
      "특수각의 삼각비"
    ],
    "content": "다음 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{C} = 90^\\circ$)에서 $\\overline{\\mathrm{BC}} = 4$, $\\angle\\mathrm{B} = 60^\\circ$, $\\overline{\\mathrm{AC}} = x$, $\\overline{\\mathrm{AB}} = y$일 때, $xy$의 값은? (4점)",
    "choices": [
      "$32\\sqrt{3}$",
      "$32$",
      "$16\\sqrt{3}$",
      "$16$",
      "$8\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 4$, $\\angle\\mathrm{B} = 60^\\circ$이므로\n$$x = \\overline{\\mathrm{AC}} = 4\\tan 60^\\circ = 4\\sqrt{3}, \\qquad y = \\overline{\\mathrm{AB}} = \\dfrac{4}{\\cos 60^\\circ} = \\dfrac{4}{\\frac{1}{2}} = 8$$\n따라서 $xy = 4\\sqrt{3} \\times 8 = 32\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변을 주던 문제에서 밑변 $\\overline{\\mathrm{BC}}=4$와 $\\angle\\mathrm{B}=60^\\circ$를 주고 나머지 두 변의 곱을 구하게 했다.",
    "primaryMethod": "$\\tan 60^\\circ$로 $\\overline{\\mathrm{AC}}$를, $\\cos 60^\\circ$ 나눗셈으로 빗변 $\\overline{\\mathrm{AB}}$를 구해 곱한다.",
    "decisiveStep": "밑변이 주어졌으므로 $\\tan$와 나눗셈 $\\cos$을 정확히 선택하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q02-problem.svg",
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
    "conceptClusterKey": "거듭제곱과 나눗셈이 포함된 특수각 삼각비 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "사칙연산"
    ],
    "content": "$(\\cos 30^\\circ)^2 \\div \\sin 30^\\circ + \\tan 45^\\circ \\times \\sin 90^\\circ$를 바르게 계산한 것은? (4점)",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "③",
    "solution": "$\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\sin 30^\\circ = \\dfrac{1}{2}$, $\\tan 45^\\circ = 1$, $\\sin 90^\\circ = 1$이므로\n$$(\\cos 30^\\circ)^2 \\div \\sin 30^\\circ + \\tan 45^\\circ \\times \\sin 90^\\circ = \\left(\\dfrac{\\sqrt{3}}{2}\\right)^2 \\div \\dfrac{1}{2} + 1 \\times 1 = \\dfrac{3}{4} \\times 2 + 1 = \\dfrac{3}{2} + 1 = \\dfrac{5}{2}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각 제곱과 분수 나눗셈이 결합된 혼합 식을 계산한다.",
    "primaryMethod": "$(\\cos 30^\\circ)^2 = \\frac{3}{4}$을 $\\frac{1}{2}$로 나눈 뒤 $1$을 더한다.",
    "decisiveStep": "제곱을 먼저 계산하고 나눗셈을 역수 곱으로 처리하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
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
    "conceptClusterKey": "단위 사분원 좌표에서 여각 삼각비 합차 구하기",
    "category": "삼각비",
    "tags": [
      "사분원",
      "여각의 삼각비"
    ],
    "content": "그림의 반지름이 $1$인 사분원에서 $\\angle AOP=53^\\circ$이다. 점 $P$의 좌표를 $(0.60, 0.80)$으로 보고 $\\cos 53^\\circ+\\sin 37^\\circ-\\tan 37^\\circ$의 근삿값을 구하면? (단, $O$는 원점이고 $A$는 양의 $x$축 위에 있다.) (4점)",
    "choices": [
      "$0.45$",
      "$0.55$",
      "$0.65$",
      "$0.75$",
      "$0.95$"
    ],
    "answer": "①",
    "solution": "반지름의 길이가 $1$인 사분원 위 점의 좌표를 $(0.60, 0.80)$으로 보면\n$$\\cos 53^\\circ\\approx 0.60, \\qquad \\sin 53^\\circ\\approx 0.80$$\n$37^\\circ + 53^\\circ = 90^\\circ$이므로 여각 관계에 의해 $\\sin 37^\\circ = \\cos 53^\\circ\\approx 0.60$이고,\n$\\tan 37^\\circ = \\dfrac{\\cos 53^\\circ}{\\sin 53^\\circ}\\approx \\dfrac{0.60}{0.80} = 0.75$이다.\n따라서 $\\cos 53^\\circ + \\sin 37^\\circ - \\tan 37^\\circ\\approx 0.60 + 0.60 - 0.75 = 0.45$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표를 $(0.60, 0.80)$($53^\\circ$)으로 바꾸고 여각 $37^\\circ$의 사인·탄젠트를 결합한 합차를 구한다.",
    "primaryMethod": "$\\cos 53^\\circ=0.60, \\sin 53^\\circ=0.80$에서 $\\sin 37^\\circ=0.60, \\tan 37^\\circ=0.75$를 구해 계산한다.",
    "decisiveStep": "좌표에서 $\\tan 37^\\circ = \\frac{0.60}{0.80} = 0.75$를 도출하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q04-problem.svg",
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
    "conceptClusterKey": "예각 삼각비 값의 증감과 범위 참·거짓 판별",
    "category": "삼각비",
    "tags": [
      "삼각비의 대소 관계"
    ],
    "content": "$\\angle\\mathrm{A}$의 크기가 예각일 때, 다음 중 옳은 것은? (4점)",
    "choices": [
      "$\\cos 0^\\circ = 0$이고 $\\sin 90^\\circ = 1$이다.",
      "$0^\\circ < \\angle\\mathrm{A} < 45^\\circ$일 때 $\\sin A > \\cos A$이다.",
      "$\\angle\\mathrm{A}$의 크기가 커질수록 $\\cos A$의 값은 작아진다.",
      "$0^\\circ < \\angle\\mathrm{A} < 90^\\circ$일 때 $\\tan A$의 값은 항상 $0$과 $1$ 사이에 있다.",
      "$\\angle\\mathrm{A} = 60^\\circ$일 때 $\\sin A < \\cos A$이다."
    ],
    "answer": "③",
    "solution": "• $0^\\circ < A < 90^\\circ$일 때 $\\tan A$는 $0$보다 큰 모든 양수 값을 가질 수 있고, $45^\\circ < A < 90^\\circ$에서는 $1$보다 크다.\n• $\\angle\\mathrm{A}$의 크기가 $0^\\circ$에서 $90^\\circ$로 커질수록 $\\cos A$의 값은 $1$에서 $0$으로 작아진다. (옳음)\n• $0^\\circ < A < 45^\\circ$에서는 $\\sin A < \\cos A$이고, $45^\\circ < A < 90^\\circ$에서는 $\\sin A > \\cos A$이다.\n• $\\cos 0^\\circ = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 전환해 예각 삼각비 성질을 점검한다.",
    "primaryMethod": "$0^\\circ$에서 $90^\\circ$까지 $\\sin, \\cos, \\tan$의 증감과 경계값을 대조한다.",
    "decisiveStep": "코사인은 각이 커질수록 감소($1 \\to 0$)함을 판별하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_ORDER"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "코사인 조건으로 여각의 사인·탄젠트 곱 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "$\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\cos A = \\dfrac{\\sqrt{11}}{6}$일 때, $\\sin C \\times \\tan C$의 값은? (4점)",
    "choices": [
      "$\\dfrac{5}{6}$",
      "$\\dfrac{6\\sqrt{11}}{25}$",
      "$\\dfrac{5\\sqrt{11}}{30}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{11}{30}$"
    ],
    "answer": "⑤",
    "solution": "$\\angle\\mathrm{B} = 90^\\circ$이므로 $\\cos A = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\dfrac{\\sqrt{11}}{6}$이다.\n$\\overline{\\mathrm{AB}} = \\sqrt{11}$, $\\overline{\\mathrm{AC}} = 6$이라 두면 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BC}} = \\sqrt{6^2 - (\\sqrt{11})^2} = \\sqrt{36 - 11} = \\sqrt{25} = 5$$\n따라서 $\\sin C = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\dfrac{\\sqrt{11}}{6}$, $\\tan C = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{BC}}} = \\dfrac{\\sqrt{11}}{5}$이므로\n$$\\sin C \\times \\tan C = \\dfrac{\\sqrt{11}}{6} \\times \\dfrac{\\sqrt{11}}{5} = \\dfrac{11}{30}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin A$에서 $\\cos A$ 조건으로 바꾸고 여각 $C$의 $\\sin C \\times \\tan C$를 구하도록 발전시켰다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=5$를 구해 $\\sin C = \\frac{\\sqrt{11}}{6}, \\tan C = \\frac{\\sqrt{11}}{5}$를 곱한다.",
    "decisiveStep": "두 삼각비의 분자 $\\sqrt{11}$이 곱해져 유리수 $\\frac{11}{30}$이 됨을 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "공통변 직각삼각형에서 AC로 BD 길이 역산",
    "category": "삼각비 활용",
    "tags": [
      "특수각의 삼각비",
      "직각삼각형"
    ],
    "content": "다음 그림과 같이 공통변 $\\overline{\\mathrm{BC}}$를 갖는 두 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{B} = 90^\\circ, \\angle\\mathrm{A} = 45^\\circ$)와 $\\mathrm{BCD}$($\\angle\\mathrm{C} = 90^\\circ, \\angle\\mathrm{D} = 60^\\circ$)에서 $\\overline{\\mathrm{AC}} = 6\\sqrt{2}$일 때, $\\overline{\\mathrm{BD}}$의 길이는? (4점)",
    "choices": [
      "$2\\sqrt{3}$",
      "$3\\sqrt{3}$",
      "$6$",
      "$4\\sqrt{3}$",
      "$6\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 90^\\circ$, $\\angle\\mathrm{A} = 45^\\circ$, $\\overline{\\mathrm{AC}} = 6\\sqrt{2}$이므로\n$$\\overline{\\mathrm{BC}} = 6\\sqrt{2}\\sin 45^\\circ = 6\\sqrt{2} \\times \\dfrac{\\sqrt{2}}{2} = 6$$\n직각삼각형 $\\mathrm{BCD}$에서 $\\angle\\mathrm{C} = 90^\\circ$, $\\angle\\mathrm{D} = 60^\\circ$이므로\n$$\\overline{\\mathrm{BD}} = \\dfrac{\\overline{\\mathrm{BC}}}{\\sin 60^\\circ} = \\dfrac{6}{\\frac{\\sqrt{3}}{2}} = \\dfrac{12}{\\sqrt{3}} = 4\\sqrt{3}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{\\mathrm{CD}}$에서 $\\overline{\\mathrm{AC}}$를 구하던 문제를 반대로 $\\overline{\\mathrm{AC}}$에서 $\\overline{\\mathrm{BD}}$를 역산하도록 전환했다.",
    "primaryMethod": "$\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}}=6$을 먼저 구하고 $\\triangle\\mathrm{BCD}$에서 $\\overline{\\mathrm{BD}}$를 구한다.",
    "decisiveStep": "공통변 $\\overline{\\mathrm{BC}}=6$을 구한 뒤 $\\sin 60^\\circ$로 나누어 유리화하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비의 대소 관계 옳은 부등식 찾기",
    "category": "삼각비",
    "tags": [
      "삼각비의 대소 관계"
    ],
    "content": "다음 삼각비의 대소 관계 중 옳은 것은? (4점)",
    "choices": [
      "$\\tan 30^\\circ > \\cos 30^\\circ$",
      "$\\sin 35^\\circ > \\cos 35^\\circ$",
      "$\\tan 40^\\circ > \\sin 90^\\circ$",
      "$\\sin 45^\\circ > \\cos 45^\\circ$",
      "$\\cos 0^\\circ < \\tan 50^\\circ$"
    ],
    "answer": "⑤",
    "solution": "• $35^\\circ < 45^\\circ$이므로 $\\sin 35^\\circ < \\cos 35^\\circ$이다.\n• $40^\\circ < 45^\\circ$이므로 $\\tan 40^\\circ < 1 = \\sin 90^\\circ$이다.\n• $\\cos 0^\\circ = 1$이고 $50^\\circ > 45^\\circ$에서 $\\tan 50^\\circ > 1$이므로 $\\cos 0^\\circ < \\tan 50^\\circ$이다. (옳음)\n• $\\sin 45^\\circ = \\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$이다.\n• $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3} < \\dfrac{\\sqrt{3}}{2} = \\cos 30^\\circ$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 부등식 찾기에서 옳은 부등식 찾기로 전환하고 새로운 각 조합을 배치했다.",
    "primaryMethod": "기준값 $1$과 $45^\\circ$를 이용해 각 부등식의 참·거짓을 판별한다.",
    "decisiveStep": "$\\cos 0^\\circ = 1 < \\tan 50^\\circ$임을 판별하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_ORDER"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-056",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "닮은 직각삼각형에서 사인과 코사인의 곱 구하기",
    "category": "삼각비",
    "tags": [
      "직각삼각형",
      "닮음",
      "삼각비"
    ],
    "content": "다음 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{B} = 90^\\circ$)에서 $\\overline{\\mathrm{AB}} = 3$, $\\overline{\\mathrm{BC}} = 6$이고, 변 $\\mathrm{BC}$ 위의 한 점 $\\mathrm{D}$에서 변 $\\mathrm{AC}$에 내린 수선의 발을 $\\mathrm{E}$라 하자. $\\angle\\mathrm{CDE} = x^\\circ$라 할 때, $\\sin x^\\circ \\times \\cos x^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{4}{5}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{\\sqrt{5}}{5}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{5}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 3$, $\\overline{\\mathrm{BC}} = 6$이므로 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AC}} = \\sqrt{3^2 + 6^2} = \\sqrt{45} = 3\\sqrt{5}$$\n$\\overline{\\mathrm{DE}} \\perp \\overline{\\mathrm{AC}}$, $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{BC}}$이고 $\\angle\\mathrm{C}$가 공통이므로 $\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{EDC}$이다.\n따라서 $\\angle\\mathrm{CDE} = \\angle\\mathrm{A} = x^\\circ$이므로\n$$\\sin x^\\circ = \\sin A = \\dfrac{6}{3\\sqrt{5}} = \\dfrac{2}{\\sqrt{5}}, \\qquad \\cos x^\\circ = \\cos A = \\dfrac{3}{3\\sqrt{5}} = \\dfrac{1}{\\sqrt{5}}$$\n그러므로 $\\sin x^\\circ \\times \\cos x^\\circ = \\dfrac{2}{\\sqrt{5}} \\times \\dfrac{1}{\\sqrt{5}} = \\dfrac{2}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "닮음으로 각 $x^\\circ = \\angle\\mathrm{A}$를 찾은 뒤 $\\sin x^\\circ$와 $\\cos x^\\circ$의 곱을 구하는 심화 문항이다.",
    "primaryMethod": "$\\overline{\\mathrm{AC}}=3\\sqrt{5}$와 닮음 각 $\\angle\\mathrm{CDE}=\\angle\\mathrm{A}$를 구해 $\\sin x^\\circ \\cos x^\\circ$를 계산한다.",
    "decisiveStep": "두 삼각비의 분모 $\\sqrt{5}$가 곱해져 유리수 $\\frac{2}{5}$가 됨을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q09-problem.svg",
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
    "conceptClusterKey": "코사인과 삼각비의 표를 이용한 각도 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 표",
      "직각삼각형"
    ],
    "content": "아래 삼각비의 표를 이용하여 다음 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{AC}} = 50$, $\\overline{\\mathrm{AB}} = 44.94$, $\\angle\\mathrm{A} = x^\\circ$)에서 $x^\\circ$의 크기를 일의 자리까지 반올림하여 구하면? (4점)<br><table style=\"margin-top:6px;\"><tr><th>각도</th><th>$\\sin$</th><th>$\\cos$</th><th>$\\tan$</th></tr><tr><td>$24^\\circ$</td><td>$0.4067$</td><td>$0.9135$</td><td>$0.4452$</td></tr><tr><td>$25^\\circ$</td><td>$0.4226$</td><td>$0.9063$</td><td>$0.4663$</td></tr><tr><td>$26^\\circ$</td><td>$0.4384$</td><td>$0.8988$</td><td>$0.4877$</td></tr></table>",
    "choices": [
      "$22^\\circ$",
      "$23^\\circ$",
      "$24^\\circ$",
      "$25^\\circ$",
      "$26^\\circ$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\cos x^\\circ = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\dfrac{44.94}{50} = \\dfrac{89.88}{100} = 0.8988$이다.\n삼각비의 표에서 $\\cos 26^\\circ \\approx 0.8988$이므로 $x^\\circ \\approx 26^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sin$ 대신 $\\cos$과 빗변 $50$을 주어 분수 계산 후 표에서 각도를 찾도록 전환했다.",
    "primaryMethod": "$\\cos x^\\circ = \\frac{44.94}{50} = 0.8988$을 계산해 표에서 $26^\\circ$를 찾는다.",
    "decisiveStep": "분모 $50$을 $100$으로 확장해 소수 $0.8988$을 얻는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q10-problem.svg",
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
    "conceptClusterKey": "x축 양의 방향 각도와 x절편으로 직선의 방정식 구하기",
    "category": "삼각비",
    "tags": [
      "일차함수",
      "삼각비"
    ],
    "content": "다음 그림과 같이 $x$축의 양의 방향과 이루는 각의 크기가 $30^\\circ$이고, $x$절편이 $6$인 직선의 방정식을 구하면? (4점)",
    "choices": [
      "$y = \\sqrt{3}x - 6\\sqrt{3}$",
      "$y = \\dfrac{\\sqrt{3}}{3}x + 2\\sqrt{3}$",
      "$y = \\dfrac{\\sqrt{3}}{3}x - 6$",
      "$y = \\sqrt{3}x - 2\\sqrt{3}$",
      "$y = \\dfrac{\\sqrt{3}}{3}x - 2\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "직선이 $x$축의 양의 방향과 이루는 각의 크기가 $30^\\circ$이므로 기울기는 $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$이다.\n$x$절편이 $6$이므로 이 직선은 점 $(6, 0)$을 지난다.\n직선의 방정식을 $y = \\dfrac{\\sqrt{3}}{3}x + b$라 하고 $(6, 0)$을 대입하면\n$$0 = \\dfrac{\\sqrt{3}}{3} \\times 6 + b \\implies b = -2\\sqrt{3}$$\n따라서 구하는 직선의 방정식은 $y = \\dfrac{\\sqrt{3}}{3}x - 2\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$절편 대신 $x$절편을 주어 직선의 방정식의 $y$절편을 한 번 더 구하도록 발전시켰다.",
    "primaryMethod": "기울기 $\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$과 점 $(6, 0)$을 대입해 $y$절편 $-2\\sqrt{3}$을 구한다.",
    "decisiveStep": "$6$을 $y$절편으로 착각하지 않고 점 $(6, 0)$을 대입해 $b$를 구하는 단계",
    "crossConceptKeys": [
      "CC_LINE_SLOPE_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "45°<A<90°에서 삼각비 부호 판정과 세 제곱근 식",
    "category": "삼각비",
    "tags": [
      "삼각비의 대소 관계",
      "제곱근의 성질"
    ],
    "content": "$45^\\circ < A < 90^\\circ$일 때, 다음 식을 간단히 하면? (4점)<br>$$\\sqrt{(\\cos A - \\sin A)^2} + \\sqrt{(1 - \\tan A)^2} - \\sqrt{(\\sin A - 1)^2}$$",
    "choices": [
      "$\\tan A - \\cos A$",
      "$2\\sin A - \\cos A + \\tan A - 2$",
      "$2\\sin A - \\cos A - \\tan A$",
      "$\\cos A + \\tan A - 2$",
      "$2\\sin A + \\cos A - \\tan A$"
    ],
    "answer": "②",
    "solution": "$45^\\circ < A < 90^\\circ$이면 $0 < \\cos A < \\sin A < 1 < \\tan A$이다.\n따라서 $\\cos A - \\sin A < 0$, $1 - \\tan A < 0$, $\\sin A - 1 < 0$이므로\n$$\\sqrt{(\\cos A - \\sin A)^2} = \\sin A - \\cos A$$\n$$\\sqrt{(1 - \\tan A)^2} = \\tan A - 1$$\n$$\\sqrt{(\\sin A - 1)^2} = 1 - \\sin A$$\n그러므로 주어진 식은\n$$(\\sin A - \\cos A) + (\\tan A - 1) - (1 - \\sin A) = 2\\sin A - \\cos A + \\tan A - 2$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "범위를 $45^\\circ < A < 90^\\circ$로 바꾸고 세 항의 제곱근 부호를 판별해 정리한다.",
    "primaryMethod": "$\\cos A < \\sin A < 1 < \\tan A$로 세 식 모두 음수임을 판별해 부호를 바꾸어 푼다.",
    "decisiveStep": "세 번째 항 앞의 뺄셈 부호를 분배할 때 $-1 + \\sin A$로 정확히 처리하는 단계",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_TRIG_RATIO_ORDER"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "conceptClusterKey": "터널 길이와 양 끝각 조건으로 능선 길이 AC 역산",
    "category": "삼각비 활용",
    "tags": [
      "삼각비와 길이",
      "측정 문제"
    ],
    "content": "다음 그림과 같이 산을 통과하는 터널 $\\mathrm{BC}$의 길이가 $(6 + 6\\sqrt{3})\\,\\mathrm{km}$이다. 산꼭대기를 $\\mathrm{A}$라 하고 $\\angle\\mathrm{B} = 30^\\circ$, $\\angle\\mathrm{C} = 45^\\circ$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (5점)",
    "choices": [
      "$6\\,\\mathrm{km}$",
      "$6\\sqrt{2}\\,\\mathrm{km}$",
      "$6\\sqrt{3}\\,\\mathrm{km}$",
      "$12\\,\\mathrm{km}$",
      "$12\\sqrt{2}\\,\\mathrm{km}$"
    ],
    "answer": "②",
    "solution": "산꼭대기 $\\mathrm{A}$에서 터널 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 하고, 산의 높이 $\\overline{\\mathrm{AH}} = h\\,\\mathrm{km}$라 하자.\n직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{B} = 30^\\circ$이므로 $\\overline{\\mathrm{BH}} = \\dfrac{h}{\\tan 30^\\circ} = h\\sqrt{3}\\,\\mathrm{km}$이고,\n직각삼각형 $\\mathrm{AHC}$에서 $\\angle\\mathrm{C} = 45^\\circ$이므로 $\\overline{\\mathrm{HC}} = \\dfrac{h}{\\tan 45^\\circ} = h\\,\\mathrm{km}$이다.\n$\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BH}} + \\overline{\\mathrm{HC}} = h(\\sqrt{3} + 1) = 6(\\sqrt{3} + 1)$이므로 $h = 6\\,\\mathrm{km}$이다.\n따라서 직각삼각형 $\\mathrm{AHC}$에서 $\\overline{\\mathrm{AC}} = \\dfrac{h}{\\sin 45^\\circ} = 6\\sqrt{2}\\,\\mathrm{km}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "터널 길이를 주고 산의 높이를 미지수 $h$로 세워 높이와 능선 $\\overline{\\mathrm{AC}}$를 역추적하는 심화 문항이다.",
    "primaryMethod": "높이 $h$로 $h(\\sqrt{3}+1)=6(\\sqrt{3}+1)$에서 $h=6$을 구하고 $\\overline{\\mathrm{AC}}=6\\sqrt{2}$를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{BC}}$를 $h$에 관한 식으로 세워 $h=6$을 먼저 구하는 단계",
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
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
    "conceptClusterKey": "반지름과 중심거리로 다른 현의 전체 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "다음 원 $\\mathrm{O}$에서 아래쪽 현의 절반의 길이가 $12$이고 중심 $\\mathrm{O}$에서 이 현까지의 거리가 $5$이다. 중심 $\\mathrm{O}$에서 위쪽 현까지의 거리가 $12$일 때, 위쪽 현의 전체 길이 $x$의 값은? (3점)",
    "choices": [
      "$24$",
      "$18$",
      "$12$",
      "$10$",
      "$5$"
    ],
    "answer": "④",
    "solution": "아래쪽 현의 절반의 길이가 $12$이고 중심까지의 거리가 $5$이므로 원 $\\mathrm{O}$의 반지름의 길이 $r$은\n$$r = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = 13$$\n위쪽 현의 절반의 길이를 $m$이라 하면 중심거리 $12$와 반지름 $13$에 의해\n$$m = \\sqrt{13^2 - 12^2} = \\sqrt{169 - 144} = 5$$\n따라서 위쪽 현의 전체 길이 $x = 2m = 10$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심거리 $x$를 구하던 문제에서 반지름 $13$을 구해 위쪽 현의 전체 길이 $x$를 구하도록 전환했다.",
    "primaryMethod": "아래 현으로 반지름 $13$을 구하고 위 현의 반길이 $5$를 구해 $2$배한다.",
    "decisiveStep": "반현 $5$에서 멈추지 않고 전체 현의 길이 $10$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q14-problem.svg",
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
    "conceptClusterKey": "현의 수직이등분선과 원의 중심 성질 이해",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "원의 중심"
    ],
    "content": "원 모양의 깨진 접시 조각에서 원호 위에 서로 평행하지 않은 두 현을 긋고 각 현의 수직이등분선이 만나는 교점을 구하면 원래 원의 중심이 되는 이유로 옳은 것은? (4점)",
    "choices": [
      "한 원에서 길이가 같은 두 현은 원의 중심으로부터 같은 거리에 있기 때문에",
      "원 위의 두 점을 이은 선분 중 가장 긴 현은 지름이기 때문에",
      "원에서 현의 수직이등분선은 그 원의 중심을 지나기 때문에",
      "원 밖의 한 점에서 그 원에 그은 두 접선의 길이는 같기 때문에",
      "원의 접선은 그 접점을 지나는 반지름에 수직이기 때문에"
    ],
    "answer": "③",
    "solution": "원 위의 임의의 현에 대하여 그 현의 수직이등분선은 항상 원의 중심을 지난다.\n따라서 서로 다른 두 현의 수직이등분선을 그으면 두 직선 모두 원의 중심을 지나므로 그 교점이 곧 원래 원의 중심이 된다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 길이 현의 중점 자취 이유에서 깨진 원의 중심 작도 이유를 묻는 개념 문항으로 전환했다.",
    "primaryMethod": "현의 수직이등분선이 항상 원의 중심을 지난다는 핵심 성질을 선택한다.",
    "decisiveStep": "두 현의 수직이등분선 교점 작도 원리에 대응하는 성질을 고르는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CENTER_CONSTRUCTION",
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-068",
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
    "conceptClusterKey": "깨진 접시의 넓이 조건으로 활꼴 높이 CD 역산",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "현의 성질"
    ],
    "content": "그림은 원 모양의 접시의 깨진 조각이다. $\\overline{\\mathrm{AB}} = 24\\,\\mathrm{cm}$, $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{AB}}$($\\mathrm{D}$는 $\\overline{\\mathrm{AB}}$의 중점, $\\mathrm{C}$는 호 $\\mathrm{AB}$ 위)이고, 깨지기 전 원 모양 접시의 넓이가 $169\\pi\\,\\mathrm{cm}^2$일 때, $\\overline{\\mathrm{CD}}$의 길이는? (단, $\\overline{\\mathrm{CD}}$의 길이는 반지름보다 짧다.) (4점)",
    "choices": [
      "$4\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$",
      "$10\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "접시의 반지름의 길이를 $r\\,\\mathrm{cm}$라 하면 $\\pi r^2 = 169\\pi$이므로 $r = 13\\,\\mathrm{cm}$이다.\n점 $\\mathrm{D}$가 $\\overline{\\mathrm{AB}}$의 중점이므로 $\\overline{\\mathrm{AD}} = \\dfrac{24}{2} = 12\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{ODA}$에서 피타고라스 정리에 의해 $\\overline{\\mathrm{OD}} = \\sqrt{13^2 - 12^2} = 5\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{CD}} = 13 - 5 = 8\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레를 구하던 문제를 넓이 $169\\pi$를 주고 활꼴 높이 $\\overline{\\mathrm{CD}}$를 역추적하도록 전환했다.",
    "primaryMethod": "접시 넓이로 반지름 $13$을 구하고 $\\overline{\\mathrm{OD}}=5$를 얻어 $13 - 5 = 8$을 계산한다.",
    "decisiveStep": "$\n\\overline{\\mathrm{OD}} = 5$에서 $\\overline{\\mathrm{CD}} = r - \\overline{\\mathrm{OD}} = 8$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q16-problem.svg",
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
    "conceptClusterKey": "중심거리가 같은 두 현의 외각으로 꼭지각 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 직선",
      "이등변삼각형"
    ],
    "content": "그림의 원 $\\mathrm{O}$에서 중심 $\\mathrm{O}$로부터 두 현 $\\mathrm{AB}$, $\\mathrm{AC}$까지의 거리가 서로 같고, 변 $\\mathrm{BC}$의 연장선 위의 점 $\\mathrm{D}$에 대하여 $\\angle\\mathrm{ACD} = 116^\\circ$일 때, $\\angle\\mathrm{BAC}$의 크기는? (4점)",
    "choices": [
      "$52^\\circ$",
      "$55^\\circ$",
      "$58^\\circ$",
      "$61^\\circ$",
      "$64^\\circ$"
    ],
    "answer": "①",
    "solution": "외각 $\\angle\\mathrm{ACD} = 116^\\circ$이므로 $\\angle\\mathrm{ACB} = 180^\\circ - 116^\\circ = 64^\\circ$이다.\n원 $\\mathrm{O}$의 중심에서 두 현 $\\mathrm{AB}$, $\\mathrm{AC}$까지의 거리가 같으므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이고 $\\triangle\\mathrm{ABC}$는 이등변삼각형이다.\n따라서 $\\angle\\mathrm{ABC} = \\angle\\mathrm{ACB} = 64^\\circ$이므로\n$$\\angle\\mathrm{BAC} = 180^\\circ - (64^\\circ + 64^\\circ) = 52^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭지각을 주고 밑각을 구하던 문항을 밑각의 외각 $116^\\circ$를 주고 꼭지각을 구하도록 역전환했다.",
    "primaryMethod": "외각 $116^\\circ$에서 내각 $64^\\circ$를 구하고 이등변삼각형 꼭지각 $52^\\circ$를 계산한다.",
    "decisiveStep": "외각으로부터 밑각 $\\angle\\mathrm{ACB}=64^\\circ$를 먼저 구하는 단계",
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE"
    ],
    "conditionKeys": [
      "COND_TRIANGLE_SIDES"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q17-problem.svg",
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
    "conceptClusterKey": "삼각형 내접원 두 접선 길이의 곱 구하기",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "원의 접선"
    ],
    "content": "다음 그림과 같이 $\\triangle\\mathrm{ABC}$가 원 $\\mathrm{O}$에 외접하고 세 점 $\\mathrm{P}$, $\\mathrm{Q}$, $\\mathrm{R}$은 각각 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$와의 접점이다. $\\overline{\\mathrm{AB}} = 7$, $\\overline{\\mathrm{AC}} = 10$, $\\overline{\\mathrm{BC}} = 11$일 때, $\\overline{\\mathrm{AP}} \\times \\overline{\\mathrm{CQ}}$의 값은? (4점)",
    "choices": [
      "$21$",
      "$18$",
      "$15$",
      "$12$",
      "$9$"
    ],
    "answer": "①",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{BP}} = \\overline{\\mathrm{BQ}} = u$, $\\overline{\\mathrm{AP}} = \\overline{\\mathrm{AR}} = w$, $\\overline{\\mathrm{CQ}} = \\overline{\\mathrm{CR}} = x$라 하면\n$$u + w = 7, \\qquad w + x = 10, \\qquad u + x = 11$$\n세 식을 모두 더하면 $2(u + w + x) = 28$, 즉 $u + w + x = 14$이다.\n따라서 $\\overline{\\mathrm{AP}} = w = 14 - 11 = 3$, $\\overline{\\mathrm{CQ}} = x = 14 - 7 = 7$이므로\n$$\\overline{\\mathrm{AP}} \\times \\overline{\\mathrm{CQ}} = 3 \\times 7 = 21$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 하나의 길이를 구하던 문항에서 두 접선 길이 $\\overline{\\mathrm{AP}}$와 $\\overline{\\mathrm{CQ}}$를 모두 구해 곱하도록 확장했다.",
    "primaryMethod": "세 식의 합 $u+w+x=14$를 구한 뒤 $w=3, x=7$을 얻어 곱한다.",
    "decisiveStep": "반둘레 $14$에서 대변 길이를 빼서 두 접선 길이를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_INSCRIBED_CIRCLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "반원에 외접하는 사다리꼴에서 빗변 CD의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "반원",
      "피타고라스 정리"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{AD}}$, $\\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{CD}}$는 지름이 $\\overline{\\mathrm{AB}}$인 반원 $\\mathrm{O}$의 접선이고, 세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{E}$는 그 접점이다. $\\overline{\\mathrm{AB}} = 12$, $\\overline{\\mathrm{BC}} = 9$일 때, $\\overline{\\mathrm{CD}}$의 길이는? (5점)",
    "choices": [
      "$15$",
      "$13$",
      "$11$",
      "$8$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{AD}} = x$라 하면 두 접선의 길이는 같으므로 $\\overline{\\mathrm{DE}} = \\overline{\\mathrm{AD}} = x$, $\\overline{\\mathrm{CE}} = \\overline{\\mathrm{BC}} = 9$이고 $\\overline{\\mathrm{CD}} = x + 9$이다.\n점 $\\mathrm{D}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{DH}} = \\overline{\\mathrm{AB}} = 12$, $\\overline{\\mathrm{CH}} = 9 - x$이므로 직각삼각형 $\\mathrm{DHC}$에서 피타고라스 정리에 의해\n$$(x + 9)^2 = 12^2 + (9 - x)^2 \\implies x^2 + 18x + 81 = 144 + 81 - 18x + x^2 \\implies 36x = 144 \\implies x = 4$$\n따라서 $\\overline{\\mathrm{CD}} = 4 + 9 = 13$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{\\mathrm{AD}}=4$를 구한 뒤 빗변 $\\overline{\\mathrm{CD}}$의 길이까지 구하도록 목표를 확장한 심화 문항이다.",
    "primaryMethod": "직각삼각형 $\\mathrm{DHC}$에서 $(x+9)^2 = 12^2 + (9-x)^2$으로 $x=4$를 구한 뒤 $\\overline{\\mathrm{CD}}=4+9=13$을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AD}}=4$에서 멈추지 않고 $\\overline{\\mathrm{CD}} = x + 9 = 13$까지 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "두 접선 길이 같음 증명 빈칸의 합동 조건 판별",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "합동 증명"
    ],
    "content": "다음은 원 $\\mathrm{O}$ 밖의 한 점 $\\mathrm{P}$에서 그 원에 그은 두 접선의 길이가 같음을 설명하는 과정의 일부이다. ㉮~㉲에 들어갈 내용으로 알맞지 않은 것은? (4점)<br><div class=\"note-box\">$\\triangle\\mathrm{PAO}$와 $\\triangle\\mathrm{PBO}$에서 $\\angle\\mathrm{PAO} = \\angle\\mathrm{PBO} =$ ㉮, ㉯ 는 공통, ㉰ 는 원 $\\mathrm{O}$의 반지름으로 같으므로 $\\triangle\\mathrm{PAO} \\equiv$ ㉱ (㉲)</div>",
    "choices": [
      "㉯: $\\overline{\\mathrm{OP}}$",
      "㉰: $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}}$",
      "㉮: $90^\\circ$",
      "㉲: $\\mathrm{SAS}$ 합동",
      "㉱: $\\triangle\\mathrm{PBO}$"
    ],
    "answer": "④",
    "solution": "접점에서 반지름과 접선은 수직이므로 ㉮는 $90^\\circ$, ㉯는 공통인 빗변 $\\overline{\\mathrm{OP}}$, ㉰는 반지름 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}}$이다.\n빗변의 길이와 다른 한 변의 길이가 각각 같으므로 합동 조건은 $\\mathrm{RHS}$ 합동이다.\n따라서 ㉲에 $\\mathrm{SAS}$ 합동이라고 한 것이 알맞지 않다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "오답 빈칸을 ㉰에서 ㉲(합동 조건)로 바꾸어 $\\mathrm{RHS}$ 합동의 의미를 정확히 판별하게 했다.",
    "primaryMethod": "직각삼각형 빗변 $\\overline{\\mathrm{OP}}$와 반지름 $\\overline{\\mathrm{OA}}=\\overline{\\mathrm{OB}}$가 같으므로 $\\mathrm{RHS}$ 합동임을 판별한다.",
    "decisiveStep": "두 직각삼각형의 합동 조건이 $\\mathrm{SAS}$가 아니라 $\\mathrm{RHS}$ 합동임을 구분하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q20-problem.svg",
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
    "points": 3.0,
    "score": 3.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각 삼각비 합차 공식 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "합차 공식",
      "서술형"
    ],
    "content": "[서술형 1] $(\\sin 45^\\circ + \\cos 30^\\circ)(\\sin 45^\\circ - \\cos 30^\\circ)$의 값을 계산하시오. (3점)",
    "choices": [],
    "answer": "$-\\dfrac{1}{4}$",
    "solution": "합차 공식 $(a + b)(a - b) = a^2 - b^2$과 $\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$를 이용하면\n$$(\\sin 45^\\circ + \\cos 30^\\circ)(\\sin 45^\\circ - \\cos 30^\\circ) = (\\sin 45^\\circ)^2 - (\\cos 30^\\circ)^2 = \\left(\\dfrac{\\sqrt{2}}{2}\\right)^2 - \\left(\\dfrac{\\sqrt{3}}{2}\\right)^2 = \\dfrac{1}{2} - \\dfrac{3}{4} = -\\dfrac{1}{4}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 $\\tan$ 합차에서 서로 다른 두 특수각 $\\sin 45^\\circ$와 $\\cos 30^\\circ$의 합차 곱으로 발전시켰다.",
    "primaryMethod": "합차 공식으로 $(\\sin 45^\\circ)^2 - (\\cos 30^\\circ)^2$을 만든 뒤 특수각 값을 대입한다.",
    "decisiveStep": "$\\frac{1}{2} - \\frac{3}{4} = -\\frac{1}{4}$의 부호를 정확히 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "고양이 높이와 올려본각으로 수평 거리 역산",
    "category": "삼각비 활용",
    "tags": [
      "올려본각",
      "거리 구하기",
      "서술형"
    ],
    "content": "[서술형 2] 다음 그림과 같이 민수가 나무 위에 올라간 고양이를 구출하려고 한다. 고양이가 있는 $\\mathrm{C}$ 지점에서 지면에 수선을 내려 만나는 점을 $\\mathrm{E}$라 하자. 고양이가 지면으로부터 떨어진 높이 $\\overline{\\mathrm{CE}}$가 $8.64\\,\\mathrm{m}$이고, 민수의 눈높이가 $1.5\\,\\mathrm{m}$, 민수가 점 $\\mathrm{C}$를 올려다본 각의 크기가 $50^\\circ$일 때, $\\tan 50^\\circ = 1.19$를 이용하여 민수가 서 있는 점 $A$와 점 $\\mathrm{E}$ 사이의 거리 $\\overline{\\mathrm{AE}}$를 구하시오. (4점)",
    "choices": [],
    "answer": "$6\\,\\mathrm{m}$",
    "solution": "민수의 눈높이와 같은 높이의 나무 위의 점을 $\\mathrm{D}$라 하면 $\\overline{\\mathrm{DE}} = 1.5\\,\\mathrm{m}$이므로\n$$\\overline{\\mathrm{CD}} = \\overline{\\mathrm{CE}} - \\overline{\\mathrm{DE}} = 8.64 - 1.5 = 7.14\\,\\mathrm{m}$$\n직각삼각형 $\\mathrm{CBD}$에서 $\\angle\\mathrm{CBD} = 50^\\circ$이고 $\\tan 50^\\circ = \\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{BD}}} = 1.19$이므로\n$$\\overline{\\mathrm{AE}} = \\overline{\\mathrm{BD}} = \\dfrac{7.14}{1.19} = 6\\,\\mathrm{m}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리를 주고 높이를 구하던 문제를 높이를 주고 수평 거리 $\\overline{\\mathrm{AE}}$를 역산하도록 전환했다.",
    "primaryMethod": "전체 높이 $8.64$에서 눈높이 $1.5$를 뺀 $7.14$를 $\\tan 50^\\circ = 1.19$로 나눈다.",
    "decisiveStep": "눈높이 $1.5\\,\\mathrm{m}$를 먼저 뺀 뒤 $\\tan 50^\\circ$로 나누어 거리를 구하는 단계",
    "crossConceptKeys": [
      "CC_ELEVATION_ANGLE",
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 3",
    "sourceOrdinal": 23,
    "points": 5.0,
    "score": 5.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "대각선 분할 사각형에서 45°·30° 특수각으로 정수 넓이 구하기",
    "category": "삼각비 활용",
    "tags": [
      "사각형의 넓이",
      "특수각의 삼각비",
      "서술형"
    ],
    "content": "[서술형 3] 다음 $\\square\\mathrm{ABCD}$에서 $\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{BC}} = 6\\,\\mathrm{cm}$, $\\overline{\\mathrm{CD}} = 8\\sqrt{2}\\,\\mathrm{cm}$이고 $\\angle\\mathrm{CAB} = 45^\\circ$, $\\angle\\mathrm{ACD} = 30^\\circ$일 때, $\\square\\mathrm{ABCD}$의 넓이를 구하시오. (5점)",
    "choices": [],
    "answer": "$42\\,\\mathrm{cm}^2$",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 90^\\circ$, $\\angle\\mathrm{CAB} = 45^\\circ$, $\\overline{\\mathrm{BC}} = 6\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{AB}} = 6\\,\\mathrm{cm}, \\qquad \\overline{\\mathrm{AC}} = 6\\sqrt{2}\\,\\mathrm{cm}$$\n따라서 $\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times 6 \\times 6 = 18\\,\\mathrm{cm}^2$이다.\n$\\triangle\\mathrm{ACD}$에서 $\\overline{\\mathrm{AC}} = 6\\sqrt{2}\\,\\mathrm{cm}$, $\\overline{\\mathrm{CD}} = 8\\sqrt{2}\\,\\mathrm{cm}$, $\\angle\\mathrm{ACD} = 30^\\circ$이므로\n$$\\triangle\\mathrm{ACD} = \\dfrac{1}{2} \\times 6\\sqrt{2} \\times 8\\sqrt{2} \\times \\sin 30^\\circ = 48 \\times \\dfrac{1}{2} = 24\\,\\mathrm{cm}^2$$\n그러므로 $\\square\\mathrm{ABCD}$의 넓이는 $18 + 24 = 42\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$45^\\circ$ 직각이등변삼각형과 $\\sin 30^\\circ$를 결합해 무리수 변들로부터 정수 넓이 $42\\,\\mathrm{cm}^2$를 구하는 심화 서술형 문항이다.",
    "primaryMethod": "$\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}}=6\\sqrt{2}$를 구하고 $\\triangle\\mathrm{ACD}$ 넓이 공식에 대입해 두 삼각형 넓이를 더한다.",
    "decisiveStep": "두 무리수 변 $6\\sqrt{2}, 8\\sqrt{2}$의 곱과 $\\sin 30^\\circ = \\frac{1}{2}$을 결합해 정수 $24$를 구하는 단계",
    "crossConceptKeys": [
      "CC_QUADRILATERAL_AREA_TRIG",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 4",
    "sourceOrdinal": 24,
    "points": 4.0,
    "score": 4.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "접선 사각형 APBO 넓이 조건으로 선분 PO 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "삼각비",
      "서술형"
    ],
    "content": "[서술형 4] 다음 그림에서 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 점 $\\mathrm{P}$에서 원 $\\mathrm{O}$에 그은 두 접선의 접점이다. $\\angle\\mathrm{APO} = 30^\\circ$이고 $\\square\\mathrm{APBO}$의 넓이가 $25\\sqrt{3}\\,\\mathrm{cm}^2$일 때, $\\overline{\\mathrm{PO}}$의 길이를 구하시오. (4점)",
    "choices": [],
    "answer": "$10\\,\\mathrm{cm}$",
    "solution": "$\\overline{\\mathrm{PO}} = d\\,\\mathrm{cm}$라 하자. $\\overline{\\mathrm{OA}} \\perp \\overline{\\mathrm{AP}}$이므로 직각삼각형 $\\mathrm{AOP}$에서 $\\angle\\mathrm{APO} = 30^\\circ$에 의해\n$$\\overline{\\mathrm{OA}} = d\\sin 30^\\circ = \\dfrac{1}{2}d\\,\\mathrm{cm}, \\qquad \\overline{\\mathrm{AP}} = d\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}d\\,\\mathrm{cm}$$\n$\\triangle\\mathrm{AOP} \\equiv \\triangle\\mathrm{BOP}$이므로 $\\square\\mathrm{APBO}$의 넓이는\n$$2 \\times \\left(\\dfrac{1}{2} \\times \\dfrac{1}{2}d \\times \\dfrac{\\sqrt{3}}{2}d\\right) = \\dfrac{\\sqrt{3}}{4}d^2 = 25\\sqrt{3}$$\n따라서 $d^2 = 100$이고 $d > 0$이므로 $\\overline{\\mathrm{PO}} = 10\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{\\mathrm{PO}}$로 넓이를 구하던 문제를 넓이 $25\\sqrt{3}$으로 $\\overline{\\mathrm{PO}}$를 역추적하도록 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{PO}}=d$로 두어 $\\frac{\\sqrt{3}}{4}d^2 = 25\\sqrt{3}$을 풀어 $d=10$을 구한다.",
    "decisiveStep": "두 변을 미지수 $d$로 나타낸 뒤 이차방정식 $d^2 = 100$을 푸는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-073",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "서술형 5",
    "sourceOrdinal": 25,
    "points": 4.0,
    "score": 4.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "세 접선 삼각형 PCD 둘레 성질로 접선 CD 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "삼각형의 둘레",
      "서술형"
    ],
    "content": "[서술형 5] 다음 그림에서 $\\overline{\\mathrm{PA}}$, $\\overline{\\mathrm{PB}}$, $\\overline{\\mathrm{CD}}$는 원 $\\mathrm{O}$의 접선이고 세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{E}$는 그 접점이다. $\\overline{\\mathrm{PB}} = 15$, $\\overline{\\mathrm{PC}} = 11$, $\\overline{\\mathrm{PD}} = 10$일 때, $\\overline{\\mathrm{CD}}$의 길이를 구하시오. (4점)",
    "choices": [],
    "answer": "$9$",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}} = 15$, $\\overline{\\mathrm{CA}} = \\overline{\\mathrm{CE}}$, $\\overline{\\mathrm{DB}} = \\overline{\\mathrm{DE}}$이다.\n따라서 $\\triangle\\mathrm{PCD}$의 둘레의 길이는\n$$\\overline{\\mathrm{PC}} + \\overline{\\mathrm{CD}} + \\overline{\\mathrm{PD}} = (\\overline{\\mathrm{PC}} + \\overline{\\mathrm{CE}}) + (\\overline{\\mathrm{PD}} + \\overline{\\mathrm{DE}}) = \\overline{\\mathrm{PA}} + \\overline{\\mathrm{PB}} = 15 + 15 = 30$$\n$\\overline{\\mathrm{PC}} = 11$, $\\overline{\\mathrm{PD}} = 10$이므로\n$$11 + \\overline{\\mathrm{CD}} + 10 = 30 \\implies \\overline{\\mathrm{CD}} = 9$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_풍덕중_2학기_중간_중3_유사2_plans/q25-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{\\mathrm{CD}}$를 주고 $\\overline{\\mathrm{PD}}$를 구하던 문제를 $\\overline{\\mathrm{PC}}, \\overline{\\mathrm{PD}}$를 주고 $\\overline{\\mathrm{CD}}$를 역산하도록 전환했다.",
    "primaryMethod": "$\\triangle\\mathrm{PCD}$의 둘레가 $2\\overline{\\mathrm{PB}}=30$임을 이용해 $30 - (11 + 10) = 9$를 구한다.",
    "decisiveStep": "$\\triangle\\mathrm{PCD}$ 둘레 성질 $2\\overline{\\mathrm{PB}}=30$을 적용해 $\\overline{\\mathrm{CD}}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_풍덕중_2학기_중간_중3_유사2/q25-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
