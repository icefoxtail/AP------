window.examTitle = "23_연향중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2023 연향중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "23_연향중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/23_연향중_2학기_중간_중3_수학.js",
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
    5,
    4,
    5,
    4,
    2,
    1,
    3,
    1,
    1,
    2,
    5,
    2,
    5,
    2,
    3,
    1,
    4,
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
    "conceptClusterKey": "직각삼각형에서 문자 변 길이를 이용한 삼각비 판별",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻"
    ],
    "content": "다음 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{B}=90^\\circ$, $\\overline{\\mathrm{AC}}=p$, $\\overline{\\mathrm{AB}}=q$, $\\overline{\\mathrm{BC}}=r$)에서 삼각비의 값으로 옳지 않은 것은? (3점)",
    "choices": [
      "$\\cos C=\\dfrac{r}{p}$",
      "$\\sin C=\\dfrac{q}{p}$",
      "$\\tan C=\\dfrac{r}{q}$",
      "$\\cos A=\\dfrac{q}{p}$",
      "$\\sin A=\\dfrac{r}{p}$"
    ],
    "answer": "③",
    "solution": "$\\angle\\mathrm{B}=90^\\circ$이므로 빗변은 $\\overline{\\mathrm{AC}}=p$이고, 각 $C$의 대변은 $\\overline{\\mathrm{AB}}=q$, 이웃한 변은 $\\overline{\\mathrm{BC}}=r$이다.\n따라서 $\\tan C = \\dfrac{q}{r}$이므로 $\\tan C = \\dfrac{r}{q}$라고 한 선지가 옳지 않다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각 위치를 ∠B로 바꾸고 변 문자를 p, q, r로 교체해 옳지 않은 식을 찾게 했다.",
    "primaryMethod": "직각이 $\\angle\\mathrm{B}$일 때 빗변과 대변·이웃변을 구분해 $\\tan C=\\frac{q}{r}$임을 확인한다.",
    "decisiveStep": "기준각 $C$의 대변이 $q$, 이웃변이 $r$임을 구분하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "한 삼각비의 값으로 다른 삼각비 차 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "예각 $A$에 대하여 $\\tan A=\\dfrac{8}{15}$일 때, $\\cos A-\\sin A$의 값은? (4점)",
    "choices": [
      "$\\dfrac{23}{17}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{8}{17}$",
      "$\\dfrac{7}{17}$",
      "$\\dfrac{1}{17}$"
    ],
    "answer": "④",
    "solution": "$\\tan A = \\dfrac{8}{15}$이므로 밑변의 비가 $15$, 높이의 비가 $8$인 직각삼각형에서 빗변의 비는 $\\sqrt{15^2 + 8^2} = \\sqrt{289} = 17$이다.\n따라서 $\\cos A = \\dfrac{15}{17}$, $\\sin A = \\dfrac{8}{17}$이므로 $\\cos A - \\sin A = \\dfrac{15}{17} - \\dfrac{8}{17} = \\dfrac{7}{17}$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형과 cos A - sin A 차 계산으로 수치를 변경했다.",
    "primaryMethod": "피타고라스 수 $8:15:17$로 $\\cos A, \\sin A$를 구해 차를 계산한다.",
    "decisiveStep": "빗변 $17$을 구해 $\\frac{15}{17}-\\frac{8}{17}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_RADICAL_GEOMETRIC_APPLICATION"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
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
    "conceptClusterKey": "직각삼각형 수선 분할 닮음과 tan B 계산",
    "category": "삼각비",
    "tags": [
      "직각삼각형의 닮음",
      "삼각비의 뜻"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{ACB}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{AB}}$이고 $\\overline{\\mathrm{AD}}=4$, $\\overline{\\mathrm{DB}}=9$일 때, $\\tan B$의 값은? (4점)",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$\\dfrac{4}{3}$",
      "$1$",
      "$\\dfrac{3\\sqrt{13}}{13}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\triangle\\mathrm{ACD} \\sim \\triangle\\mathrm{CBD}$(AA 닮음)이므로 $\\overline{\\mathrm{CD}}^2 = \\overline{\\mathrm{AD}} \\times \\overline{\\mathrm{DB}} = 4 \\times 9 = 36$에서 $\\overline{\\mathrm{CD}} = 6$이다.\n따라서 직각삼각형 $\\mathrm{CDB}$에서 $\\tan B = \\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{DB}}} = \\dfrac{6}{9} = \\dfrac{2}{3}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AD=4, DB=9로 수치를 변경하고 목표 삼각비를 cos A에서 tan B로 전환했다.",
    "primaryMethod": "직각삼각형 닮음 공식 $\\overline{\\mathrm{CD}}^2=\\overline{\\mathrm{AD}}\\cdot\\overline{\\mathrm{DB}}$로 $\\overline{\\mathrm{CD}}=6$을 구한 뒤 $\\tan B$를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{CD}}=6$을 구해 직각삼각형 $\\mathrm{CDB}$에 $\\tan B$를 적용하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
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
    "conceptClusterKey": "특수각 삼각비로 직각삼각형 빗변 길이 구하기",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "직각삼각형의 변의 길이"
    ],
    "content": "다음 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{C}=90^\\circ$, $\\overline{\\mathrm{AC}}=8$, $\\angle\\mathrm{B}=30^\\circ$)에서 빗변 $\\overline{\\mathrm{AB}}$의 길이 $x$는? (4점)",
    "choices": [
      "$4\\sqrt{3}$",
      "$8$",
      "$8\\sqrt{3}$",
      "$16$",
      "$16\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "$\\angle\\mathrm{B}=30^\\circ$에 대하여 대변이 $\\overline{\\mathrm{AC}}=8$, 빗변이 $\\overline{\\mathrm{AB}}=x$이므로\n$$\\sin 30^\\circ = \\dfrac{8}{x} \\implies \\dfrac{1}{2} = \\dfrac{8}{x} \\implies x = 16$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 30°로 바꾸고 대변 AC=8에서 빗변 AB를 구하도록 변의 역할을 변경했다.",
    "primaryMethod": "$\\sin 30^\\circ = \\frac{8}{x}$ 식을 세워 빗변 $x$를 구한다.",
    "decisiveStep": "대변과 빗변의 관계인 $\\sin 30^\\circ$를 선택하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "conceptClusterKey": "특수각의 삼각비 크기 비교",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "대소 비교"
    ],
    "content": "다음 중 삼각비의 값이 두 번째로 작은 것은? (4점)",
    "choices": [
      "$\\cos 30^\\circ$",
      "$\\sin 45^\\circ$",
      "$\\tan 45^\\circ$",
      "$\\cos 60^\\circ$",
      "$\\tan 30^\\circ$"
    ],
    "answer": "⑤",
    "solution": "각 삼각비의 값을 구해 크기를 비교하면 다음과 같다.\n$\\cos 60^\\circ = \\dfrac{1}{2} = 0.5$, $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3} \\approx 0.577$, $\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2} \\approx 0.707$, $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2} \\approx 0.866$, $\\tan 45^\\circ = 1$.\n따라서 크기 순서는 $\\cos 60^\\circ < \\tan 30^\\circ < \\sin 45^\\circ < \\cos 30^\\circ < \\tan 45^\\circ$이므로 두 번째로 작은 것은 $\\tan 30^\\circ$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값/최댓값 찾기에서 두 번째로 작은 값 찾기로 전환해 전체 대소 비교를 요구했다.",
    "primaryMethod": "다섯 개의 특수각 삼각비 값을 각각 구한 뒤 제곱 비교 또는 근삿값으로 순서를 정한다.",
    "decisiveStep": "$\\frac{1}{2} < \\frac{\\sqrt{3}}{3} < \\frac{\\sqrt{2}}{2}$ 크기를 정확히 비교하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO",
      "CC_TRIG_ORDER"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-057",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "conceptClusterKey": "0°와 90°를 포함한 특수각의 삼각비 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "혼합 계산"
    ],
    "content": "$\\cos 0^\\circ \\times \\tan 45^\\circ - \\sin 30^\\circ \\times \\sin 90^\\circ + \\tan 0^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$1$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{1}{2}$",
      "$0$"
    ],
    "answer": "④",
    "solution": "$\\cos 0^\\circ = 1$, $\\tan 45^\\circ = 1$, $\\sin 30^\\circ = \\dfrac{1}{2}$, $\\sin 90^\\circ = 1$, $\\tan 0^\\circ = 0$이므로\n$$1 \\times 1 - \\dfrac{1}{2} \\times 1 + 0 = 1 - \\dfrac{1}{2} = \\dfrac{1}{2}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0°, 45°, 30°, 90°의 새로운 곱셈·뺄셈 혼합식을 구성했다.",
    "primaryMethod": "$0^\\circ, 30^\\circ, 45^\\circ, 90^\\circ$의 삼각비 값을 대입해 사칙연산을 수행한다.",
    "decisiveStep": "$\\cos 0^\\circ=1, \\sin 90^\\circ=1, \\tan 0^\\circ=0$을 정확히 대입하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO",
      "CC_ARITHMETIC_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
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
    "conceptClusterKey": "단위 사분원에서 여각의 탄젠트 근삿값 구하기",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 관계"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\angle AOB=52^\\circ$이다. $\\sin 52^\\circ \\approx 0.79$, $\\cos 52^\\circ \\approx 0.62$일 때, $\\tan 38^\\circ$의 값에 가장 가까운 것은? (4점)",
    "choices": [
      "$0.62$",
      "$0.78$",
      "$0.79$",
      "$1.27$",
      "$1.44$"
    ],
    "answer": "②",
    "solution": "$38^\\circ = 90^\\circ - 52^\\circ$이므로 $\\sin 38^\\circ = \\cos 52^\\circ \\approx 0.62$, $\\cos 38^\\circ = \\sin 52^\\circ \\approx 0.79$이다.\n따라서 $\\tan 38^\\circ = \\dfrac{\\sin 38^\\circ}{\\cos 38^\\circ} \\approx \\dfrac{0.62}{0.79} \\approx 0.7848$이므로 가장 가까운 값은 $0.78$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "52°의 사인·코사인 값만 주고 여각인 38°의 탄젠트를 구하도록 한 단계 추론을 추가했다.",
    "primaryMethod": "여각 관계로 $\\sin 38^\\circ, \\cos 38^\\circ$를 구한 뒤 $\\tan 38^\\circ=\\frac{\\sin 38^\\circ}{\\cos 38^\\circ}$를 나눈다.",
    "decisiveStep": "$\\tan 38^\\circ = \\frac{\\cos 52^\\circ}{\\sin 52^\\circ}$로 여각을 변환하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q07-problem.svg",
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
    "conceptClusterKey": "삼각비의 표를 이용한 두 삼각비의 차 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 표"
    ],
    "content": "다음 삼각비의 표를 이용하여 $\\tan 26^\\circ - \\sin 24^\\circ$의 근삿값을 구하면? (3점)<br><table class=\"question-table\" style=\"width:100%;border-collapse:collapse;text-align:center\"><tr><td style=\"padding:4px;border:1px solid black\">각도</td><td style=\"padding:4px;border:1px solid black\">$\\sin$</td><td style=\"padding:4px;border:1px solid black\">$\\cos$</td><td style=\"padding:4px;border:1px solid black\">$\\tan$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">$24^\\circ$</td><td style=\"padding:4px;border:1px solid black\">$0.4067$</td><td style=\"padding:4px;border:1px solid black\">$0.9135$</td><td style=\"padding:4px;border:1px solid black\">$0.4452$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">$25^\\circ$</td><td style=\"padding:4px;border:1px solid black\">$0.4226$</td><td style=\"padding:4px;border:1px solid black\">$0.9063$</td><td style=\"padding:4px;border:1px solid black\">$0.4663$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">$26^\\circ$</td><td style=\"padding:4px;border:1px solid black\">$0.4384$</td><td style=\"padding:4px;border:1px solid black\">$0.8988$</td><td style=\"padding:4px;border:1px solid black\">$0.4877$</td></tr></table>",
    "choices": [
      "$0.0810$",
      "$0.0910$",
      "$0.1001$",
      "$0.4877$",
      "$0.8944$"
    ],
    "answer": "①",
    "solution": "삼각비의 표에서 $\\tan 26^\\circ\\approx 0.4877$, $\\sin 24^\\circ\\approx 0.4067$이므로\n$$\\tan 26^\\circ - \\sin 24^\\circ\\approx 0.4877 - 0.4067 = 0.0810$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 표 1개 읽기에서 서로 다른 두 각의 삼각비 값을 읽어 뺄셈하도록 확장했다.",
    "primaryMethod": "표에서 $26^\\circ$의 $\\tan$과 $24^\\circ$의 $\\sin$ 값을 찾아 뺀다.",
    "decisiveStep": "두 행·열을 정확히 교차해 읽고 소수 뺄셈을 수행하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "수선을 내려 피타고라스 정리로 대변 길이 구하기",
    "category": "삼각비",
    "tags": [
      "일반 삼각형의 변의 길이",
      "수선 내리기"
    ],
    "content": "다음 그림과 같이 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}}=10$, $\\overline{\\mathrm{BC}}=12$, $\\angle\\mathrm{B}=60^\\circ$이고 꼭짓점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $D$라 할 때, $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$2\\sqrt{19}$",
      "$4\\sqrt{7}$",
      "$2\\sqrt{31}$",
      "$2\\sqrt{37}$",
      "$4\\sqrt{10}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{ABD}$($\\angle\\mathrm{B}=60^\\circ$)에서\n$$\\overline{\\mathrm{BD}} = 10\\cos 60^\\circ = 5, \\qquad \\overline{\\mathrm{AD}} = 10\\sin 60^\\circ = 5\\sqrt{3}$$\n따라서 $\\overline{\\mathrm{DC}} = 12 - 5 = 7$이므로 직각삼각형 $\\mathrm{ADC}$에서\n$$\\overline{\\mathrm{AC}} = \\sqrt{(5\\sqrt{3})^2 + 7^2} = \\sqrt{75 + 49} = \\sqrt{124} = 2\\sqrt{31}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 변 길이를 10, 12로 변경해 새로운 무리수 길이 2√31을 구하도록 했다.",
    "primaryMethod": "$\\triangle\\mathrm{ABD}$에서 $\\overline{\\mathrm{BD}}, \\overline{\\mathrm{AD}}$를 구한 뒤 $\\triangle\\mathrm{ADC}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{DC}}=12-5=7$을 구해 $\\sqrt{75+49}$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "conceptClusterKey": "x축과 이루는 각과 x절편으로 일차함수 식 구하기",
    "category": "삼각비",
    "tags": [
      "직선의 기울기",
      "특수각의 삼각비"
    ],
    "content": "다음 일차함수의 그래프가 $x$축의 양의 방향과 이루는 각의 크기가 $30^\\circ$이고 $x$절편이 $9$일 때, 이 일차함수의 식은? (4점)",
    "choices": [
      "$y=\\dfrac{\\sqrt{3}}{3}x-3\\sqrt{3}$",
      "$y=\\dfrac{\\sqrt{3}}{3}x+3\\sqrt{3}$",
      "$y=\\sqrt{3}x-3\\sqrt{3}$",
      "$y=\\sqrt{3}x-9\\sqrt{3}$",
      "$y=-\\dfrac{\\sqrt{3}}{3}x+3\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "직선이 $x$축의 양의 방향과 이루는 각의 크기가 $30^\\circ$이므로 기울기는 $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$이다.\n$x$절편이 $9$, 즉 점 $(9, 0)$을 지나므로 일차함수의 식은\n$$y = \\dfrac{\\sqrt{3}}{3}(x - 9) = \\dfrac{\\sqrt{3}}{3}x - 3\\sqrt{3}$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x절편을 양수 9로 바꾸어 음의 y절편 -3√3이 나오도록 설계했다.",
    "primaryMethod": "기울기 $\\tan 30^\\circ=\\frac{\\sqrt{3}}{3}$과 점 $(9, 0)$을 이용해 직선의 방정식을 세운다.",
    "decisiveStep": "$x$절편 $9$를 $y=m(x-9)$ 형태로 대입해 전개하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_SLOPE",
      "CC_LINEAR_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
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
    "conceptClusterKey": "둔각삼각형의 넓이 공식 적용",
    "category": "삼각비",
    "tags": [
      "삼각형의 넓이",
      "둔각삼각형"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}}=6\\,\\mathrm{cm}$, $\\overline{\\mathrm{AC}}=8\\,\\mathrm{cm}$, $\\angle\\mathrm{BAC}=150^\\circ$인 $\\triangle\\mathrm{ABC}$의 넓이는? (4점)",
    "choices": [
      "$12\\,\\mathrm{cm}^2$",
      "$12\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$24\\,\\mathrm{cm}^2$",
      "$18\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$24\\sqrt{3}\\,\\mathrm{cm}^2$"
    ],
    "answer": "①",
    "solution": "$\\angle\\mathrm{BAC}=150^\\circ$이므로 $\\triangle\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2} \\times 6 \\times 8 \\times \\sin(180^\\circ - 150^\\circ) = 24 \\times \\sin 30^\\circ = 24 \\times \\dfrac{1}{2} = 12\\,\\mathrm{cm}^2$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각을 120°에서 150°로, 변을 6, 8로 바꾸어 유리수 넓이 12를 구하게 했다.",
    "primaryMethod": "둔각삼각형 넓이 공식 $\\frac{1}{2}ab\\sin(180^\\circ-A)$에 대입한다.",
    "decisiveStep": "$\\sin(180^\\circ-150^\\circ)=\\sin 30^\\circ=\\frac{1}{2}$을 적용하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q11-problem.svg",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 지점에서 올려본각을 이용한 건물 높이 계산",
    "category": "삼각비",
    "tags": [
      "측량과 삼각비",
      "높이 구하기"
    ],
    "content": "다음 그림과 같이 $24\\,\\mathrm{m}$ 떨어진 두 지점 $\\mathrm{A}$, $\\mathrm{B}$에서 건물의 꼭대기를 올려본각의 크기가 각각 $30^\\circ$, $60^\\circ$일 때, 이 건물의 높이는? (단, 두 지점 $A$, $B$와 건물의 밑점 $C$는 이 순서로 한 직선 위에 있다.) (4점)",
    "choices": [
      "$12\\,\\mathrm{m}$",
      "$12\\sqrt{3}\\,\\mathrm{m}$",
      "$24\\,\\mathrm{m}$",
      "$12(\\sqrt{3}+1)\\,\\mathrm{m}$",
      "$24\\sqrt{3}\\,\\mathrm{m}$"
    ],
    "answer": "②",
    "solution": "건물의 높이를 $h\\,\\mathrm{m}$, $\\overline{\\mathrm{BC}} = x\\,\\mathrm{m}$라 하자.\n직각삼각형에서 $\\tan 60^\\circ = \\dfrac{h}{x} = \\sqrt{3}$이므로 $h = \\sqrt{3}x$이다.\n또한 $\\overline{\\mathrm{AC}} = x + 24$이고 $\\tan 30^\\circ = \\dfrac{h}{x + 24} = \\dfrac{1}{\\sqrt{3}}$이므로 $\\sqrt{3}h = x + 24$이다.\n$h = \\sqrt{3}x$를 대입하면 $3x = x + 24 \\implies 2x = 24 \\implies x = 12$이므로 건물의 높이는 $h = 12\\sqrt{3}\\,\\mathrm{m}$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 쌍을 (30°, 45°)에서 (30°, 60°)로, 거리를 24m로 변경했다.",
    "primaryMethod": "$h=\\sqrt{3}x$와 $\\sqrt{3}h=x+24$를 연립해 $x=12$를 구한 뒤 $h$를 계산한다.",
    "decisiveStep": "$3x = x + 24$에서 $x=12$를 구해 $h=12\\sqrt{3}$을 얻는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 대각선과 끼인각을 이용한 사각형의 넓이",
    "category": "삼각비",
    "tags": [
      "사각형의 넓이",
      "대각선"
    ],
    "content": "다음 사각형 $\\mathrm{ABCD}$의 두 대각선의 길이가 각각 $8\\,\\mathrm{cm}$, $10\\,\\mathrm{cm}$이고 두 대각선이 이루는 각의 크기가 $45^\\circ$일 때, 사각형 $\\mathrm{ABCD}$의 넓이는? (5점)",
    "choices": [
      "$10\\sqrt{2}\\,\\mathrm{cm}^2$",
      "$10\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$20\\,\\mathrm{cm}^2$",
      "$15\\sqrt{2}\\,\\mathrm{cm}^2$",
      "$20\\sqrt{2}\\,\\mathrm{cm}^2$"
    ],
    "answer": "⑤",
    "solution": "두 대각선의 길이가 $8\\,\\mathrm{cm}$, $10\\,\\mathrm{cm}$이고 이루는 각의 크기가 $45^\\circ$이므로 사각형 $\\mathrm{ABCD}$의 넓이는\n$$\\dfrac{1}{2} \\times 8 \\times 10 \\times \\sin 45^\\circ = 40 \\times \\dfrac{\\sqrt{2}}{2} = 20\\sqrt{2}\\,\\mathrm{cm}^2$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교각을 60°에서 45°로, 대각선 길이를 8, 10으로 변경했다.",
    "primaryMethod": "일반 사각형 대각선 넓이 공식 $\\frac{1}{2}pq\\sin\\theta$에 대입한다.",
    "decisiveStep": "$\\sin 45^\\circ=\\frac{\\sqrt{2}}{2}$를 대입하는 단계",
    "crossConceptKeys": [
      "CC_QUADRILATERAL_DIAGONAL_AREA",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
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
    "conceptClusterKey": "정사각뿔의 높이와 부피 계산",
    "category": "삼각비",
    "tags": [
      "입체도형과 삼각비",
      "정사각뿔의 부피"
    ],
    "content": "다음 그림과 같이 밑면이 한 변의 길이가 $6\\,\\mathrm{cm}$인 정사각형 $\\mathrm{ABCD}$이고 $\\angle\\mathrm{OAH}=45^\\circ$인 정사각뿔 $\\mathrm{O-ABCD}$의 부피는? (단, $H$는 꼭짓점 $\\mathrm{O}$에서 밑면에 내린 수선의 발이다.) (5점)",
    "choices": [
      "$24\\sqrt{2}\\,\\mathrm{cm}^3$",
      "$36\\sqrt{2}\\,\\mathrm{cm}^3$",
      "$36\\sqrt{3}\\,\\mathrm{cm}^3$",
      "$72\\sqrt{2}\\,\\mathrm{cm}^3$",
      "$108\\sqrt{2}\\,\\mathrm{cm}^3$"
    ],
    "answer": "②",
    "solution": "밑면인 정사각형 $\\mathrm{ABCD}$의 대각선의 길이는 $6\\sqrt{2}\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{AH}} = \\dfrac{1}{2} \\times 6\\sqrt{2} = 3\\sqrt{2}\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{OAH}$($\\angle\\mathrm{OAH}=45^\\circ$)는 직각이등변삼각형이므로 높이 $\\overline{\\mathrm{OH}} = \\overline{\\mathrm{AH}}\\tan 45^\\circ = 3\\sqrt{2}\\,\\mathrm{cm}$이다.\n따라서 정사각뿔의 부피는\n$$\\dfrac{1}{3} \\times 6^2 \\times 3\\sqrt{2} = 36\\sqrt{2}\\,\\mathrm{cm}^3$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 60°에서 45°로 바꾸어 직각이등변삼각형으로 높이를 구하게 했다.",
    "primaryMethod": "밑면 대각선의 절반 $\\overline{\\mathrm{AH}}=3\\sqrt{2}$로 높이 $\\overline{\\mathrm{OH}}$를 구한 뒤 뿔의 부피를 계산한다.",
    "decisiveStep": "$\\angle\\mathrm{OAH}=45^\\circ$에서 $\\overline{\\mathrm{OH}}=\\overline{\\mathrm{AH}}=3\\sqrt{2}$를 얻는 단계",
    "crossConceptKeys": [
      "CC_PYRAMID_VOLUME",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "반지름과 중심거리로 등거리 현의 길이 역산",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "다음 그림의 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OM}}$, $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{ON}}$이고 $\\overline{\\mathrm{OM}}=\\overline{\\mathrm{ON}}=6$, 반지름 $\\overline{\\mathrm{OA}}=10$일 때, 현 $\\overline{\\mathrm{CD}}$의 길이는? (3점)",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{OMA}$에서 $\\overline{\\mathrm{AM}} = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = 8$이다.\n중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 16$이다.\n중심에서 같은 거리($\\overline{\\mathrm{OM}}=\\overline{\\mathrm{ON}}=6$)에 있는 두 현의 길이는 같으므로 $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{AB}} = 16$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 구하던 방향을 역전해 반지름 10, 중심거리 6으로 현 CD를 역산하게 했다.",
    "primaryMethod": "6-8-10 직각삼각형으로 $\\overline{\\mathrm{AM}}=8$을 구하고 등거리 현 성질로 $\\overline{\\mathrm{CD}}=16$을 구한다.",
    "decisiveStep": "중심거리 $\\overline{\\mathrm{OM}}=\\overline{\\mathrm{ON}}$이므로 $\\overline{\\mathrm{CD}}=\\overline{\\mathrm{AB}}$임을 연결하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_EQUAL_CHORDS",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "삼각형 내접원의 접선 길이 역산",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "원의 접선"
    ],
    "content": "다음 그림에서 원 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 내접원이고 세 점 $D$, $E$, $F$는 각각 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$와의 접점이다. $\\overline{\\mathrm{AB}}=9\\,\\mathrm{cm}$, $\\overline{\\mathrm{AC}}=8\\,\\mathrm{cm}$, $\\overline{\\mathrm{BC}}=11\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{AD}}$의 길이는? (3점)",
    "choices": [
      "$2\\,\\mathrm{cm}$",
      "$3\\,\\mathrm{cm}$",
      "$4\\,\\mathrm{cm}$",
      "$5\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{AD}}=\\overline{\\mathrm{AF}}=x\\,\\mathrm{cm}$라 하면 $\\overline{\\mathrm{BD}}=\\overline{\\mathrm{BE}}=9-x$, $\\overline{\\mathrm{CF}}=\\overline{\\mathrm{CE}}=8-x$이다.\n$\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BE}} + \\overline{\\mathrm{CE}} = 11$이므로 $(9 - x) + (8 - x) = 11 \\implies 17 - 2x = 11 \\implies x = 3\\,\\mathrm{cm}$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변의 길이를 (9, 8, 11)로 주고 거꾸로 AD의 길이를 역산하도록 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{AD}}=x$로 두어 대변 $\\overline{\\mathrm{BC}}=11$에 대한 일차방정식을 푼다.",
    "decisiveStep": "$(9-x)+(8-x)=11$ 방정식을 세우는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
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
    "conceptClusterKey": "접은 원의 현 길이 조건으로 반지름 역산",
    "category": "원의 성질",
    "tags": [
      "접은 원",
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 원 $\\mathrm{O}$의 원주 위의 한 점이 원의 중심 $\\mathrm{O}$에 겹쳐지도록 현 $\\mathrm{AB}$를 접는 선으로 하여 접었을 때, $\\overline{\\mathrm{AB}}=12\\sqrt{3}$이었다. 이때 원 $\\mathrm{O}$의 반지름의 길이는? (4점)",
    "choices": [
      "$6$",
      "$6\\sqrt{3}$",
      "$12$",
      "$8\\sqrt{3}$",
      "$12\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "원 $\\mathrm{O}$의 반지름의 길이를 $r$라 하면, 접은 선 $\\overline{\\mathrm{AB}}$는 원주 위의 점과 중심 $\\mathrm{O}$를 잇는 반지름의 수직이등분선이므로 중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$까지의 거리는 $\\dfrac{r}{2}$이다.\n현의 절반의 길이는 $\\dfrac{1}{2}\\overline{\\mathrm{AB}} = 6\\sqrt{3}$이므로 피타고라스 정리에 의해\n$$r^2 = \\left(\\dfrac{r}{2}\\right)^2 + (6\\sqrt{3})^2 \\implies \\dfrac{3}{4}r^2 = 108 \\implies r^2 = 144 \\implies r = 12\\,(r > 0)$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름으로 현 길이를 구하던 문제를 현 AB=12√3으로 반지름을 역산하도록 전환했다.",
    "primaryMethod": "중심거리 $\\frac{r}{2}$와 반현 $6\\sqrt{3}$으로 피타고라스 방정식을 풀어 반지름 $r$을 구한다.",
    "decisiveStep": "접힌 수직이등분선에 의해 중심거리가 $\\frac{r}{2}$임을 세우는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_BISECTOR",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "conceptClusterKey": "사각형 내각의 합과 등거리 현을 이용한 삼각형 각도 역산",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "이등변삼각형"
    ],
    "content": "다음 그림의 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{ON}}$, $\\overline{\\mathrm{AC}} \\perp \\overline{\\mathrm{OM}}$이고 $\\overline{\\mathrm{OM}}=\\overline{\\mathrm{ON}}$이다. $\\angle\\mathrm{MON}=136^\\circ$일 때, $\\angle\\mathrm{C}$의 크기는? (4점)",
    "choices": [
      "$68^\\circ$",
      "$62^\\circ$",
      "$54^\\circ$",
      "$44^\\circ$",
      "$34^\\circ$"
    ],
    "answer": "①",
    "solution": "사각형 $\\mathrm{AMON}$에서 $\\angle\\mathrm{AMO}=\\angle\\mathrm{ANO}=90^\\circ$이므로\n$$\\angle\\mathrm{A} = 360^\\circ - (90^\\circ + 90^\\circ + 136^\\circ) = 44^\\circ$$\n중심에서 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이고, $\\triangle\\mathrm{ABC}$는 이등변삼각형이다.\n따라서 $\\angle\\mathrm{C} = \\dfrac{180^\\circ - 44^\\circ}{2} = 68^\\circ$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠C에서 ∠MON을 구하던 방향을 역전해 ∠MON=136°에서 ∠C를 역산하게 했다.",
    "primaryMethod": "사각형 $\\mathrm{AMON}$에서 $\\angle\\mathrm{A}=44^\\circ$를 구한 뒤 이등변삼각형 밑각 $\\angle\\mathrm{C}$를 계산한다.",
    "decisiveStep": "등거리 현 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}$로부터 이등변삼각형 성질을 적용하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_EQUAL_CHORDS",
      "CC_ISOSCELES_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직각삼각형 내접원의 넓이 계산",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "피타고라스 정리",
      "원의 넓이"
    ],
    "content": "다음 그림에서 원 $I$는 $\\angle\\mathrm{C}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 내접원이고 $\\overline{\\mathrm{AB}}=20\\,\\mathrm{cm}$, $\\overline{\\mathrm{BC}}=16\\,\\mathrm{cm}$일 때, 원 $I$의 넓이는? (5점)",
    "choices": [
      "$8\\pi\\,\\mathrm{cm}^2$",
      "$9\\pi\\,\\mathrm{cm}^2$",
      "$12\\pi\\,\\mathrm{cm}^2$",
      "$16\\pi\\,\\mathrm{cm}^2$",
      "$25\\pi\\,\\mathrm{cm}^2$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{C}=90^\\circ$)에서 $\\overline{\\mathrm{AC}} = \\sqrt{20^2 - 16^2} = \\sqrt{400 - 256} = 12\\,\\mathrm{cm}$이다.\n$\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 12 \\times 16 = 96\\,\\mathrm{cm}^2$이고, 내접원의 반지름을 $r\\,\\mathrm{cm}$라 하면\n$$\\dfrac{1}{2}r(12 + 16 + 20) = 96 \\implies 24r = 96 \\implies r = 4\\,\\mathrm{cm}$$\n따라서 원 $I$의 넓이는 $\\pi \\times 4^2 = 16\\pi\\,\\mathrm{cm}^2$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "12-16-20 직각삼각형으로 수치를 변경해 내접원 반지름 r=4와 넓이 16π를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{AC}}=12$를 구하고 넓이 공식 $\\frac{1}{2}r(a+b+c)=96$으로 반지름 $4$를 구한다.",
    "decisiveStep": "넓이 등식 $24r=96$에서 $r=4$를 구하는 단계",
    "crossConceptKeys": [
      "CC_INCIRCLE_RADIUS",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q19-problem.svg",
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
    "conceptClusterKey": "반원의 세 접선과 사다리꼴 수선 분할을 이용한 지름 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "반원의 접선",
      "피타고라스 정리"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{AD}}$, $\\overline{\\mathrm{CD}}$, $\\overline{\\mathrm{BC}}$는 지름이 $\\overline{\\mathrm{AB}}$인 반원 $\\mathrm{O}$의 접선이고 세 점 $\\mathrm{A}$, $\\mathrm{E}$, $\\mathrm{B}$는 접점이다. $\\overline{\\mathrm{AD}}=12\\,\\mathrm{cm}$, $\\overline{\\mathrm{CD}}=16\\,\\mathrm{cm}$일 때, $\\overline{\\mathrm{AB}}$의 길이는? (5점)",
    "choices": [
      "$8\\sqrt{2}\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$",
      "$8\\sqrt{3}\\,\\mathrm{cm}$",
      "$16\\,\\mathrm{cm}$",
      "$12\\sqrt{3}\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "원 밖의 한 점에서 반원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{DE}}=\\overline{\\mathrm{DA}}=12\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{CE}} = \\overline{\\mathrm{CD}} - \\overline{\\mathrm{DE}} = 16 - 12 = 4\\,\\mathrm{cm}$이므로 $\\overline{\\mathrm{CB}} = \\overline{\\mathrm{CE}} = 4\\,\\mathrm{cm}$이다.\n점 $\\mathrm{C}$에서 $\\overline{\\mathrm{AD}}$에 내린 수선의 발을 $H$라 하면 사각형 $\\mathrm{ABCH}$는 직사각형이므로 $\\overline{\\mathrm{CH}}=\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{DH}} = 12 - 4 = 8\\,\\mathrm{cm}$이다.\n직각삼각형 $\\mathrm{CDH}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CH}} = \\sqrt{16^2 - 8^2} = \\sqrt{256 - 64} = \\sqrt{192} = 8\\sqrt{3}\\,\\mathrm{cm}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AD=12, CD=16으로 수치를 바꾸어 빗변과 높이 비가 2:1인 직각삼각형에서 지름 8√3을 구하게 했다.",
    "primaryMethod": "접선 길이 성질로 $\\overline{\\mathrm{BC}}=4$를 구한 뒤 수선을 내려 $\\triangle\\mathrm{CDH}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\n\\overline{\\mathrm{DH}} = \\overline{\\mathrm{AD}} - \\overline{\\mathrm{BC}} = 8$을 구해 $\\sqrt{16^2-8^2}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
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
    "conceptClusterKey": "삼각비 표를 이용한 연의 높이 서술형",
    "category": "삼각비",
    "tags": [
      "실생활 활용",
      "삼각비의 값",
      "서술형"
    ],
    "content": "[서술형 1] 다음 그림에서 지은이의 손에서 연을 향한 직선과 수평선이 이루는 각의 크기는 $53^\\circ$이고, 지은이의 손에서 연까지의 거리는 $50\\,\\mathrm{m}$이다. 지면에서 지은이의 손까지의 높이가 $1.4\\,\\mathrm{m}$일 때, 지면에서 연까지의 높이는 몇 $\\mathrm{m}$인지 구하고, 그 과정을 서술하시오. (단, $\\sin 53^\\circ=0.80$, $\\cos 53^\\circ=0.60$, $\\tan 53^\\circ=1.33$으로 계산한다.) (5점)",
    "choices": [],
    "answer": "$41.4\\,\\mathrm{m}$",
    "solution": "지은이의 손에서 연까지의 거리 $50\\,\\mathrm{m}$는 직각삼각형의 빗변이므로 손높이에서 연까지의 수직 높이 차는\n$$50 \\times \\sin 53^\\circ = 50 \\times 0.80 = 40\\,\\mathrm{m}$$\n여기에 지면에서 손까지의 높이 $1.4\\,\\mathrm{m}$를 더하면 지면에서 연까지의 높이는\n$$40 + 1.4 = 41.4\\,\\mathrm{m}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 53°, 손 높이를 1.4m로 변경해 sin 53°=0.80을 선택하고 합산하는 과정을 확인한다.",
    "primaryMethod": "$50\\sin 53^\\circ$로 높이 차 $40\\,\\mathrm{m}$를 구한 뒤 손 높이 $1.4\\,\\mathrm{m}$를 더한다.",
    "decisiveStep": "빗변이 $50\\,\\mathrm{m}$이므로 $\\sin 53^\\circ=0.80$을 적용하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직사각형 종이 접기에서 이등변삼각형과 삼각비 계산",
    "category": "삼각비",
    "tags": [
      "종이접기",
      "피타고라스 정리",
      "삼각비",
      "서술형"
    ],
    "content": "[서술형 2] 세로 길이가 $5\\,\\mathrm{cm}$인 직사각형 종이에서 윗변 위의 점 $A$와 아랫변 위의 점 $C$를 이은 접는 선 $AC$의 길이는 $13\\,\\mathrm{cm}$이다. 그림과 같이 $AC$를 따라 오른쪽 부분을 접었을 때 접힌 윗변이 원래 아랫변과 만나는 점을 $B$, 종이의 왼쪽 아래 꼭짓점을 $D$라 하자. $\\angle ABD=a$일 때, $\\sin a$의 값을 구하고 그 과정을 서술하시오. (5점)",
    "choices": [],
    "answer": "$\\dfrac{120}{169}$",
    "solution": "접기에 의해 $\\angle\\mathrm{BAC}$와 윗변이 $\\overline{\\mathrm{AC}}$와 이루는 각의 크기가 같고, 윗변과 아랫변이 평행하므로 엇각에 의해 $\\angle\\mathrm{BAC}=\\angle\\mathrm{ACB}$이다. 따라서 $\\triangle\\mathrm{ABC}$는 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}$인 이등변삼각형이다.\n점 $\\mathrm{A}$에서 아랫변에 내린 수선의 발을 $H$라 하면 $\\overline{\\mathrm{AH}}=5\\,\\mathrm{cm}$, $\\overline{\\mathrm{AC}}=13\\,\\mathrm{cm}$이므로\n$$\\overline{\\mathrm{HC}} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = 12\\,\\mathrm{cm}$$\n$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = x\\,\\mathrm{cm}$라 하면 $\\overline{\\mathrm{HB}} = 12 - x\\,\\mathrm{cm}$이므로 직각삼각형 $\\mathrm{ABH}$에서 피타고라스 정리에 의해\n$$x^2 = (12 - x)^2 + 5^2 \\implies x^2 = 144 - 24x + x^2 + 25 \\implies 24x = 169 \\implies x = \\dfrac{169}{24}\\,\\mathrm{cm}$$\n따라서 직각삼각형 $\\mathrm{ABH}$에서 $\\sin a = \\dfrac{\\overline{\\mathrm{AH}}}{\\overline{\\mathrm{AB}}} = \\dfrac{5}{\\frac{169}{24}} = \\dfrac{120}{169}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 직각삼각형이 형성되도록 세로 5cm, AC=13cm로 수치를 변경해 새로운 분수 답 120/169를 도출하게 했다.",
    "primaryMethod": "접기·엇각으로 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}=x$임을 밝히고 수선 $AH$로 피타고라스 방정식을 풀어 $\\sin a$를 구한다.",
    "decisiveStep": "$x^2 = (12-x)^2 + 5^2$에서 $x=\\frac{169}{24}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_ISOSCELES_TRIANGLE",
      "CC_PYTHAGOREAN_THEOREM",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반원 내부에 내접·외접하는 원들의 중심거리와 반지름 방정식",
    "category": "원의 성질",
    "tags": [
      "두 원의 위치 관계",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서술형 3] 큰 반원 $O$ 안에 지름이 $12$인 원 $P$가 있다. 원 $P$는 큰 반원의 지름에 점 $O$에서 접하고 큰 반원의 호에도 접한다. 작은 반원 $Q$의 지름은 큰 반원의 지름 위에 있으며 오른쪽 끝점은 서로 같다. 원 $P$와 반원 $Q$가 외접할 때, 반원 $Q$의 반지름의 길이를 구하고 그 과정을 서술하시오. (5점)",
    "choices": [],
    "answer": "$4$",
    "solution": "원 $P$의 반지름은 $6$이다. 원 $P$가 큰 반원의 지름에 점 $O$에서 접하므로 $OP=6$이고 $OP\\perp OQ$이다. 원 $P$가 큰 반원의 호에도 접하므로 큰 반원의 반지름은 $6+6=12$이다.\n반원 $Q$의 반지름의 길이를 $r$라 하면, 두 반원이 지름의 오른쪽 끝점을 공유하므로 $\\overline{\\mathrm{OQ}} = 12 - r$이고, 원 $P$와 반원 $Q$가 외접하므로 $\\overline{\\mathrm{PQ}} = 6 + r$이다.\n직각삼각형 $\\mathrm{OPQ}$($\\angle\\mathrm{POQ}=90^\\circ$)에서 피타고라스 정리에 의해\n$$(6 + r)^2 = 6^2 + (12 - r)^2 \\implies 36 + 12r + r^2 = 36 + 144 - 24r + r^2$$\n$$36r = 144 \\implies r = 4$$\n따라서 반원 $Q$의 반지름의 길이는 $4$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 P의 지름을 12로 변경하고 PQ 대신 반원 Q의 반지름을 구하도록 목표를 바꿨다.",
    "primaryMethod": "내접·외접 조건으로 $\\overline{\\mathrm{OQ}}=12-r$, $\\overline{\\mathrm{PQ}}=6+r$을 세워 직각삼각형 $\\mathrm{OPQ}$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$(6+r)^2 = 6^2 + (12-r)^2$에서 $r^2$이 소거되어 $r=4$를 얻는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENCY_CENTERS",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 4",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "원기둥을 감은 실의 길이 계산(접선 + 호)",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "부채꼴 호의 길이",
      "서술형"
    ],
    "content": "[서술형 4] 다음 그림과 같이 밑면인 원의 반지름의 길이가 $9\\,\\mathrm{cm}$인 원기둥을 실로 한 바퀴 감아 점 $P$의 위치에서 팽팽하게 들어 올렸다. 점 $P$와 원기둥 사이의 최단 거리가 $9\\,\\mathrm{cm}$일 때, 실의 길이를 구하고, 그 과정을 서술하시오. (5점)",
    "choices": [],
    "answer": "$(18\\sqrt{3}+12\\pi)\\,\\mathrm{cm}$",
    "solution": "원기둥 단면인 원의 중심을 $\\mathrm{O}$, 두 접점을 $T$, $U$라 하면 $\\overline{\\mathrm{OT}}=\\overline{\\mathrm{OU}}=9\\,\\mathrm{cm}$이고 $\\overline{\\mathrm{OP}} = 9 + 9 = 18\\,\\mathrm{cm}$이다.\n$\\overline{\\mathrm{OT}} \\perp \\overline{\\mathrm{PT}}$이므로 직각삼각형 $\\mathrm{OTP}$에서\n$$\\overline{\\mathrm{PT}} = \\sqrt{18^2 - 9^2} = \\sqrt{324 - 81} = \\sqrt{243} = 9\\sqrt{3}\\,\\mathrm{cm}$$\n두 접선 부분의 길이의 합은 $2\\overline{\\mathrm{PT}} = 18\\sqrt{3}\\,\\mathrm{cm}$이다.\n또한 $\\cos(\\angle\\mathrm{TOP}) = \\dfrac{9}{18} = \\dfrac{1}{2}$이므로 $\\angle\\mathrm{TOP} = 60^\\circ$, 따라서 $\\angle\\mathrm{TOU} = 120^\\circ$이다.\n실이 원기둥에 감긴 큰 호 $TU$의 중심각은 $360^\\circ - 120^\\circ = 240^\\circ$이므로 호의 길이는\n$$2\\pi \\times 9 \\times \\dfrac{240^\\circ}{360^\\circ} = 12\\pi\\,\\mathrm{cm}$$\n따라서 구하는 실의 길이는 $(18\\sqrt{3} + 12\\pi)\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_연향중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원기둥 반지름과 최단 거리를 9cm로 바꾸어 접선과 호의 길이를 새로 계산하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{PT}}=9\\sqrt{3}$과 중심각 $240^\\circ$의 호 길이 $12\\pi$를 각각 구해 합산한다.",
    "decisiveStep": "$\\cos(\\angle\\mathrm{TOP})=\\frac{1}{2}$에서 큰 호 중심각 $240^\\circ$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PERPENDICULAR",
      "CC_ARC_LENGTH",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_연향중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  }
];
