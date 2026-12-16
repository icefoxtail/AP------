window.examTitle = "22_이수중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2022 이수중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "22_이수중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/22_이수중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    1,
    5,
    1,
    2,
    2,
    4,
    5,
    5,
    3,
    3,
    4,
    3,
    5,
    3,
    1,
    2,
    4,
    1,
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
    "conceptClusterKey": "직각삼각형에서 사인 값 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "8-15-17"
    ],
    "content": "다음 그림의 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{BC}} = 15$)에서 $\\sin x$의 값은? (단, $x = \\angle\\mathrm{C}$) (4점)",
    "choices": [
      "$\\dfrac{7}{17}$",
      "$\\dfrac{8}{17}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{15}{8}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해 빗변의 길이는\n$$\\overline{\\mathrm{AC}} = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17$$\n따라서 $\\sin x = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\dfrac{8}{17}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 삼각형에서 sin x를 구하도록 삼각비 종류와 수치를 변경했다.",
    "primaryMethod": "피타고라스 정리로 빗변 $\\overline{\\mathrm{AC}}=17$을 구한 뒤 $\\sin x$의 정의를 적용한다.",
    "decisiveStep": "각 $x=\\angle\\mathrm{C}$의 대변 $\\overline{\\mathrm{AB}}=8$을 빗변 $17$로 나누는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "빗변과 밑변으로 탄젠트 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\sqrt{13}$, $\\overline{\\mathrm{AC}} = 2$일 때, $\\tan A$의 값은? (3점)",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$1$",
      "$\\dfrac{3}{\\sqrt{13}}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{2}{\\sqrt{13}}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BC}} = \\sqrt{(\\sqrt{13})^2 - 2^2} = \\sqrt{13 - 4} = \\sqrt{9} = 3$$\n따라서 $\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{3}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변 √13과 밑변 2를 주어 대변 3과 tan A=3/2를 구하게 했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{BC}}=3$을 구한 뒤 $\\tan A = \\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}}$를 계산한다.",
    "decisiveStep": "$\\sqrt{13 - 4} = 3$을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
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
    "conceptClusterKey": "특수각의 삼각비 곱셈과 덧셈",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "계산"
    ],
    "content": "$\\sin 45^\\circ \\times \\cos 45^\\circ + \\tan 30^\\circ \\times \\tan 60^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "⑤",
    "solution": "$\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$, $\\tan 60^\\circ = \\sqrt{3}$이므로\n$$\\dfrac{\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{2}}{2} + \\dfrac{\\sqrt{3}}{3} \\times \\sqrt{3} = \\dfrac{1}{2} + 1 = \\dfrac{3}{2}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "45° 곱셈과 30°·60° 탄젠트 역수 곱을 결합해 계산하게 했다.",
    "primaryMethod": "특수각의 삼각비를 대입해 각 항을 곱한 뒤 더한다.",
    "decisiveStep": "$\\frac{\\sqrt{3}}{3} \\times \\sqrt{3} = 1$을 정리하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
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
    "conceptClusterKey": "0°~90° 특수각 삼각비 값의 참·거짓 판별",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "0°와 90°"
    ],
    "content": "다음 중 삼각비의 값이 옳은 것은? (4점)",
    "choices": [
      "$\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$",
      "$\\sin 90^\\circ = 0$",
      "$\\tan 0^\\circ = 1$",
      "$\\tan 60^\\circ = \\dfrac{\\sqrt{3}}{3}$",
      "$\\cos 0^\\circ = 0$"
    ],
    "answer": "①",
    "solution": "$\\sin 90^\\circ = 1$, $\\cos 0^\\circ = 1$, $\\tan 60^\\circ = \\sqrt{3}$, $\\tan 0^\\circ = 0$이므로 옳지 않다.\n$\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$이므로 옳은 것은 $\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 대신 옳은 것 고르기로 전환해 0°·90° 값을 정확히 구분하게 했다.",
    "primaryMethod": "$0^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$의 삼각비 값을 각각 확인한다.",
    "decisiveStep": "$\\sin 90^\\circ=1, \\cos 0^\\circ=1, \\tan 0^\\circ=0$과 구별하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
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
    "conceptClusterKey": "단위 사분원 좌표에서 탄젠트 어림값 구하기",
    "category": "삼각비",
    "tags": [
      "사분원",
      "탄젠트 값"
    ],
    "content": "그림은 반지름이 $1$인 사분원이다. $\\angle AOB=55^\\circ$이고 $C$는 $A$에서 반지름 $OB$에 내린 수선의 발이다. 반직선 $OA$와 점 $B$에서 그은 접선의 교점을 $D$라 하자. 세 선분 $BD$, $OC$, $AC$의 길이를 어림한 값은 순서에 관계없이 $0.5736$, $0.8192$, $1.4281$이다. $\\tan55^\\circ$의 근삿값은? (4점)",
    "choices": [
      "$1.8192$",
      "$1.4281$",
      "$1$",
      "$0.8192$",
      "$0.5736$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $OBD$에서 $OB=1$이므로\n$$\\tan55^\\circ=\\dfrac{BD}{OB}=BD$$\n$55^\\circ>45^\\circ$이므로 $\\tan55^\\circ>\\tan45^\\circ=1$이다.\n세 어림값 중 $1$보다 큰 값은 $1.4281$뿐이므로 $\\tan55^\\circ\\approx1.4281$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단위원에서 탄젠트의 의미와 예각의 크기에 따른 대소 관계를 이용한다.",
    "primaryMethod": "반지름이 1인 사분원에서 탄젠트를 나타내는 선분을 찾는다.",
    "decisiveStep": "$\\tan55^\\circ>\\tan45^\\circ=1$이므로 세 어림값 중 1보다 큰 값을 고른다.",
    "crossConceptKeys": [
      "CC_TRIG_QUADRANT"
    ],
    "conditionKeys": [
      "COND_RADIUS_1"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q05-problem.svg",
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
    "conceptClusterKey": "삼각비의 표를 이용한 코사인과 탄젠트의 합",
    "category": "삼각비",
    "tags": [
      "삼각비의 표",
      "덧셈"
    ],
    "content": "다음 삼각비의 표를 보고, $\\cos 22^\\circ + \\tan 24^\\circ$의 근삿값을 구하면? (3점)<br>$$\\begin{array}{|c|c|c|c|} \\hline \\text{각도} & \\text{사인}(\\sin) & \\text{코사인}(\\cos) & \\text{탄젠트}(\\tan) \\\\ \\hline 21^\\circ & 0.3584 & 0.9336 & 0.3839 \\\\ \\hline 22^\\circ & 0.3746 & 0.9272 & 0.4040 \\\\ \\hline 23^\\circ & 0.3907 & 0.9205 & 0.4245 \\\\ \\hline 24^\\circ & 0.4067 & 0.9135 & 0.4452 \\\\ \\hline 25^\\circ & 0.4226 & 0.9063 & 0.4663 \\\\ \\hline \\end{array}$$",
    "choices": [
      "$1.3935$",
      "$1.3724$",
      "$1.3517$",
      "$1.3179$",
      "$1.3020$"
    ],
    "answer": "②",
    "solution": "삼각비의 표에서 $\\cos 22^\\circ\\approx 0.9272$, $\\tan 24^\\circ\\approx 0.4452$이다.\n따라서 $\\cos 22^\\circ + \\tan 24^\\circ\\approx 0.9272 + 0.4452 = 1.3724$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "21°~25° 구간의 표에서 cos 22°와 tan 24°를 찾아 더하게 했다.",
    "primaryMethod": "표에서 $22^\\circ$의 $\\cos$ 값과 $24^\\circ$의 $\\tan$ 값을 읽어 더한다.",
    "decisiveStep": "$0.9272 + 0.4452 = 1.3724$를 정확히 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "30° 직각삼각형에서 두 변의 길이 합",
    "category": "삼각비",
    "tags": [
      "특수각",
      "변의 길이"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 5$이고 $\\angle\\mathrm{A} = 30^\\circ$일 때, $\\overline{\\mathrm{AC}} = x$, $\\overline{\\mathrm{AB}} = y$라 하면 $x + y$의 값은? (3점)",
    "choices": [
      "$5+5\\sqrt{3}$",
      "$15$",
      "$10\\sqrt{3}$",
      "$10 + 5\\sqrt{3}$",
      "$10+10\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 30^\\circ$, $\\overline{\\mathrm{BC}} = 5$이므로\n$$x = \\overline{\\mathrm{AC}} = \\dfrac{5}{\\tan 30^\\circ} = 5\\sqrt{3}, \\quad y = \\overline{\\mathrm{AB}} = \\dfrac{5}{\\sin 30^\\circ} = 10$$\n따라서 $x + y = 10 + 5\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 변을 BC=5, 각을 30°로 바꾸어 AC와 AB를 구하게 했다.",
    "primaryMethod": "$\\tan 30^\\circ$와 $\\sin 30^\\circ$를 이용해 $x$와 $y$를 각각 구한 뒤 더한다.",
    "decisiveStep": "$\\frac{5}{\\tan 30^\\circ} = 5\\sqrt{3}$, $\\frac{5}{\\sin 30^\\circ} = 10$을 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q07-problem.svg",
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
    "conceptClusterKey": "탄젠트를 이용한 직각삼각형 대변 길이",
    "category": "삼각비",
    "tags": [
      "특수각",
      "변의 길이"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 4\\sqrt{3}\\text{ cm}$이고 $\\angle\\mathrm{B} = 30^\\circ$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (3점)",
    "choices": [
      "$2\\text{ cm}$",
      "$2\\sqrt{2}\\text{ cm}$",
      "$3\\text{ cm}$",
      "$2\\sqrt{3}\\text{ cm}$",
      "$4\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 30^\\circ$이므로\n$$\\overline{\\mathrm{AC}} = \\overline{\\mathrm{BC}} \\tan 30^\\circ = 4\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{3} = 4\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변 BC=4√3과 ∠B=30°로 바꾸어 탄젠트로 AC를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{AC}} = \\overline{\\mathrm{BC}} \\tan 30^\\circ$를 적용한다.",
    "decisiveStep": "$4\\sqrt{3} \\times \\frac{\\sqrt{3}}{3} = 4$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "conceptClusterKey": "둔각삼각형의 넓이에서 한 변의 길이 역산",
    "category": "삼각비",
    "tags": [
      "둔각삼각형 넓이",
      "변의 길이 역산"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{BC}} = 8\\text{ cm}$, $\\angle\\mathrm{C} = 135^\\circ$이고 넓이가 $12\\sqrt{2}\\text{ cm}^2$인 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}}$의 길이는? (4점)",
    "choices": [
      "$12\\text{ cm}$",
      "$6\\sqrt{3}\\text{ cm}$",
      "$6\\sqrt{2}\\text{ cm}$",
      "$8\\text{ cm}$",
      "$6\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "둔각삼각형 $\\mathrm{ABC}$의 넓이 공식에 의해\n$$\\dfrac{1}{2} \\times \\overline{\\mathrm{BC}} \\times \\overline{\\mathrm{AC}} \\times \\sin(180^\\circ - 135^\\circ) = 12\\sqrt{2}$$\n$$\\dfrac{1}{2} \\times 8 \\times \\overline{\\mathrm{AC}} \\times \\dfrac{\\sqrt{2}}{2} = 12\\sqrt{2} \\implies 2\\sqrt{2}\\,\\overline{\\mathrm{AC}} = 12\\sqrt{2} \\implies \\overline{\\mathrm{AC}} = 6\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각을 135°로, BC=8, 넓이 12√2로 변경해 AC를 역산하게 했다.",
    "primaryMethod": "둔각삼각형 넓이 공식 $\\frac{1}{2}ab\\sin(180^\\circ-C)$에 값을 대입해 $\\overline{\\mathrm{AC}}$를 푼다.",
    "decisiveStep": "$\\sin(180^\\circ - 135^\\circ) = \\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$를 대입하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "conceptClusterKey": "측량 삼각형에서 수선과 유리화를 통한 두 지점 거리 구하기",
    "category": "삼각비",
    "tags": [
      "측량 활용",
      "수선 보조선",
      "분모 유리화"
    ],
    "content": "연못 가장자리의 두 지점 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리를 구하려고 연못의 바깥쪽 $\\mathrm{C}$ 지점에서 측량하였더니 $\\overline{\\mathrm{AC}} = 10\\text{ m}$, $\\angle\\mathrm{CAB} = 75^\\circ$, $\\angle\\mathrm{ACB} = 45^\\circ$이었다. 이때 두 지점 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리는? (5점)",
    "choices": [
      "$10\\sqrt{2}\\text{ m}$",
      "$5\\sqrt{6}\\text{ m}$",
      "$\\dfrac{10\\sqrt{6}}{3}\\text{ m}$",
      "$5\\sqrt{2}\\text{ m}$",
      "$\\dfrac{5\\sqrt{6}}{3}\\text{ m}$"
    ],
    "answer": "③",
    "solution": "삼각형의 세 내각의 합이 $180^\\circ$이므로 $\\angle\\mathrm{B} = 180^\\circ - (75^\\circ + 45^\\circ) = 60^\\circ$이다.\n점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 직각삼각형 $\\mathrm{AHC}$에서\n$$\\overline{\\mathrm{AH}} = 10 \\sin 45^\\circ = 10 \\times \\dfrac{\\sqrt{2}}{2} = 5\\sqrt{2}\\text{ (m)}$$\n직각삼각형 $\\mathrm{AHB}$에서 $\\angle\\mathrm{B} = 60^\\circ$이므로\n$$\\overline{\\mathrm{AB}} = \\dfrac{\\overline{\\mathrm{AH}}}{\\sin 60^\\circ} = \\dfrac{5\\sqrt{2}}{\\frac{\\sqrt{3}}{2}} = \\dfrac{10\\sqrt{2}}{\\sqrt{3}} = \\dfrac{10\\sqrt{6}}{3}\\text{ (m)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠ACB=45°로 바꾸어 ∠B=60°를 도출하고 분모 유리화까지 수행하게 했다.",
    "primaryMethod": "$\\angle\\mathrm{B}=60^\\circ$를 구한 뒤 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 수선 $\\overline{\\mathrm{AH}}$를 내려 두 직각삼각형을 푼다.",
    "decisiveStep": "$\\frac{5\\sqrt{2}}{\\sin 60^\\circ} = \\frac{10\\sqrt{6}}{3}$으로 유리화하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "conceptClusterKey": "밑각 75°인 이등변삼각형의 넓이",
    "category": "삼각비",
    "tags": [
      "이등변삼각형 넓이",
      "특수각"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$인 이등변삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 8\\text{ cm}$, $\\angle\\mathrm{B} = 75^\\circ$일 때, $\\triangle\\mathrm{ABC}$의 넓이는? (4점)",
    "choices": [
      "$8\\text{ cm}^2$",
      "$8\\sqrt{3}\\text{ cm}^2$",
      "$16\\text{ cm}^2$",
      "$16\\sqrt{2}\\text{ cm}^2$",
      "$32\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 8\\text{ cm}$이고 $\\angle\\mathrm{C} = \\angle\\mathrm{B} = 75^\\circ$이므로\n$$\\angle\\mathrm{A} = 180^\\circ - (75^\\circ + 75^\\circ) = 30^\\circ$$\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2} \\times 8 \\times 8 \\times \\sin 30^\\circ = 32 \\times \\dfrac{1}{2} = 16\\text{ (cm}^2\\text{)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등변 길이를 8cm로 변경해 정수 넓이 16 cm²가 되게 했다.",
    "primaryMethod": "꼭지각 $\\angle\\mathrm{A} = 30^\\circ$를 구하고 삼각형 넓이 공식 $\\frac{1}{2}ab\\sin 30^\\circ$를 적용한다.",
    "decisiveStep": "두 밑각 $75^\\circ$로부터 꼭지각 $30^\\circ$를 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q11-problem.svg",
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
    "conceptClusterKey": "대각선과 한 변이 주어진 평행사변형 넓이",
    "category": "삼각비",
    "tags": [
      "평행사변형 넓이",
      "삼각비"
    ],
    "content": "다음 그림의 평행사변형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AD}} = 12\\text{ cm}$, $\\overline{\\mathrm{BD}} = 7\\text{ cm}$, $\\angle\\mathrm{DBC} = 60^\\circ$일 때, $\\square\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "$21\\sqrt{3}\\text{ cm}^2$",
      "$42\\text{ cm}^2$",
      "$42\\sqrt{2}\\text{ cm}^2$",
      "$42\\sqrt{3}\\text{ cm}^2$",
      "$84\\sqrt{3}\\text{ cm}^2$"
    ],
    "answer": "④",
    "solution": "평행사변형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{AD}} = 12\\text{ cm}$이다.\n$\\triangle\\mathrm{DBC}$의 넓이는 $\\dfrac{1}{2} \\times 7 \\times 12 \\times \\sin 60^\\circ = 42 \\times \\dfrac{\\sqrt{3}}{2} = 21\\sqrt{3}\\text{ cm}^2$이다.\n평행사변형은 대각선 $\\overline{\\mathrm{BD}}$에 의해 넓이가 이등분되므로\n$$\\square\\mathrm{ABCD} = 2 \\times 21\\sqrt{3} = 42\\sqrt{3}\\text{ (cm}^2\\text{)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 60°로, 변을 12, 7로 바꾸어 대각선 분할 넓이의 2배를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=\\overline{\\mathrm{AD}}=12$를 이용해 $\\triangle\\mathrm{DBC}$의 넓이를 구한 뒤 $2$배한다.",
    "decisiveStep": "$\\triangle\\mathrm{DBC} = 21\\sqrt{3}$을 $2$배하여 평행사변형 넓이를 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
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
    "conceptClusterKey": "둔각이 주어진 마름모의 넓이",
    "category": "삼각비",
    "tags": [
      "마름모 넓이",
      "둔각 삼각비"
    ],
    "content": "다음 그림과 같이 한 변의 길이가 $6\\text{ cm}$이고 $\\angle\\mathrm{A} = 120^\\circ$인 마름모 $\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "$18\\text{ cm}^2$",
      "$18\\sqrt{2}\\text{ cm}^2$",
      "$18\\sqrt{3}\\text{ cm}^2$",
      "$36\\text{ cm}^2$",
      "$36\\sqrt{3}\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "마름모의 네 변의 길이는 모두 $6\\text{ cm}$이고 $\\angle\\mathrm{A} = 120^\\circ$이므로 넓이는\n$$6 \\times 6 \\times \\sin(180^\\circ - 120^\\circ) = 36 \\times \\sin 60^\\circ = 36 \\times \\dfrac{\\sqrt{3}}{2} = 18\\sqrt{3}\\text{ (cm}^2\\text{)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변 6cm, 둔각 120°인 마름모 넓이를 구하게 했다.",
    "primaryMethod": "마름모 넓이 공식 $a^2\\sin(180^\\circ - A)$를 적용한다.",
    "decisiveStep": "$\\sin(180^\\circ - 120^\\circ) = \\frac{\\sqrt{3}}{2}$을 적용하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q13-problem.svg",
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
    "conceptClusterKey": "원과 현, 접선의 성질 중 옳은 것 고르기",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "접선의 성질"
    ],
    "content": "다음 중 한 원에 대한 설명으로 옳은 것은? (4점)",
    "choices": [
      "접선과 접점을 지나는 반지름은 서로 평행하다.",
      "원 위의 한 점을 지나는 현 중 가장 짧은 현은 지름이다.",
      "원의 중심으로부터 서로 다른 거리에 있는 두 현의 길이는 같다.",
      "원 밖의 한 점에서 그 원에 그을 수 있는 접선은 오직 $1$개뿐이다.",
      "한 원에서 현의 수직이등분선은 항상 그 원의 중심을 지난다."
    ],
    "answer": "⑤",
    "solution": "원 밖의 한 점에서 원에 그을 수 있는 접선은 $2$개이고, 원에서 가장 긴 현은 지름이다.\n중심으로부터 같은 거리에 있는 두 현의 길이가 같고, 접선과 접점을 지나는 반지름은 서로 수직이다.\n따라서 옳은 것은 '한 원에서 현의 수직이등분선은 항상 그 원의 중심을 지난다.'이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳은 것 고르기로 전환하고 반례가 분명한 4개 오답 선지를 설계했다.",
    "primaryMethod": "현의 수직이등분선, 지름, 접선의 개수, 수직 관계를 점검한다.",
    "decisiveStep": "수직이등분선이 중심을 지난다는 명제가 참임을 고르는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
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
    "conceptClusterKey": "반지름과 중심거리로 현의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $12$인 원 $\\mathrm{O}$에서 중심 $\\mathrm{O}$로부터 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{C}$라 하자. $\\overline{\\mathrm{OC}} = 6$일 때, 현 $\\mathrm{AB}$의 길이 $x$는? (3점)",
    "choices": [
      "$6\\sqrt{3}$",
      "$12$",
      "$12\\sqrt{3}$",
      "$22$",
      "$24$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{OAC}$에서 $\\overline{\\mathrm{OA}} = 12$, $\\overline{\\mathrm{OC}} = 6$이므로\n$$\\overline{\\mathrm{AC}} = \\sqrt{12^2 - 6^2} = \\sqrt{144 - 36} = \\sqrt{108} = 6\\sqrt{3}$$\n중심에서 현에 내린 수선은 현을 이등분하므로 $x = \\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AC}} = 12\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 12, 중심거리 6으로 변경해 1:2:√3 비의 현 길이를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{AC}} = 6\\sqrt{3}$을 구한 뒤 $2$배하여 전체 현의 길이를 구한다.",
    "decisiveStep": "반현 $6\\sqrt{3}$을 $2$배하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q15-problem.svg",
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
    "conceptClusterKey": "현의 길이와 반지름으로 중심까지의 거리 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "중심거리"
    ],
    "content": "다음 그림의 원 $\\mathrm{O}$는 반지름의 길이가 $13\\text{ cm}$이다. 현 $\\mathrm{AB}$의 길이가 $24\\text{ cm}$일 때, 원의 중심 $\\mathrm{O}$와 현 $\\mathrm{AB}$ 사이의 거리는? (4점)",
    "choices": [
      "$5\\text{ cm}$",
      "$6\\text{ cm}$",
      "$7\\text{ cm}$",
      "$8\\text{ cm}$",
      "$9\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2} \\times 24 = 12\\text{ (cm)}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{OA}} = 13\\text{ cm}$이므로\n$$\\overline{\\mathrm{OM}} = \\sqrt{13^2 - 12^2} = \\sqrt{169 - 144} = \\sqrt{25} = 5\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 피타고라스 수로 중심과 현 사이의 거리를 구하게 했다.",
    "primaryMethod": "현의 길이 $24$의 절반 $12$와 반지름 $13$으로 직각삼각형 피타고라스 정리를 적용한다.",
    "decisiveStep": "현을 이등분한 $\\overline{\\mathrm{AM}}=12$를 먼저 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q16-problem.svg",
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
    "conceptClusterKey": "원 밖의 점에서 접선 길이 계산 및 두 접선 길이 같음",
    "category": "원의 성질",
    "tags": [
      "접선의 길이",
      "피타고라스 정리"
    ],
    "content": "다음 그림은 원 밖의 한 점 $\\mathrm{P}$에서 원 $\\mathrm{O}$에 두 접선 $\\mathrm{PT}$, $\\mathrm{PU}$를 그은 것이다. $\\overline{\\mathrm{OP}} = 17$이고 반지름 $\\overline{\\mathrm{OT}} = 8$일 때, 다른 한 접선 $\\overline{\\mathrm{PU}}$의 길이는? (3점)",
    "choices": [
      "$17$",
      "$15$",
      "$12$",
      "$9$",
      "$8$"
    ],
    "answer": "②",
    "solution": "접점 $\\mathrm{T}$에서 $\\overline{\\mathrm{OT}} \\perp \\overline{\\mathrm{PT}}$이므로 직각삼각형 $\\mathrm{OTP}$에서\n$$\\overline{\\mathrm{PT}} = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15$$\n원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{PU}} = \\overline{\\mathrm{PT}} = 15$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "PT 대신 OP=17을 주어 피타고라스 정리로 PT를 먼저 구한 뒤 PU를 답하게 했다.",
    "primaryMethod": "직각삼각형 $\\mathrm{OTP}$에서 $\\overline{\\mathrm{PT}}$를 구한 뒤 두 접선 길이가 같음을 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{PT}} = \\sqrt{17^2-8^2} = 15$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q17-problem.svg",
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
    "conceptClusterKey": "삼각형 내접원의 접점 분할 길이로 변의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "접선의 길이"
    ],
    "content": "다음 그림과 같이 $\\triangle\\mathrm{ABC}$의 내접원이 세 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$와 만나는 점을 각각 $\\mathrm{D, E, F}$라 하자. $\\overline{\\mathrm{AD}} = 5$, $\\overline{\\mathrm{DB}} = 7$, $\\overline{\\mathrm{BC}} = 13$일 때, $\\overline{\\mathrm{AC}}$의 길이 $x$는? (4점)",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "④",
    "solution": "원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{BE}} = \\overline{\\mathrm{DB}} = 7$이다.\n따라서 $\\overline{\\mathrm{EC}} = \\overline{\\mathrm{BC}} - \\overline{\\mathrm{BE}} = 13 - 7 = 6$이고, $\\overline{\\mathrm{CF}} = \\overline{\\mathrm{EC}} = 6$, $\\overline{\\mathrm{AF}} = \\overline{\\mathrm{AD}} = 5$이다.\n그러므로 $x = \\overline{\\mathrm{AC}} = \\overline{\\mathrm{AF}} + \\overline{\\mathrm{CF}} = 5 + 6 = 11$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AD=5, DB=7, BC=13으로 수치를 변경해 접선 분할 길이를 구하게 했다.",
    "primaryMethod": "각 꼭짓점에서 내접원까지의 두 접선 길이가 같음을 이용해 $\\overline{\\mathrm{AF}}, \\overline{\\mathrm{CF}}$를 차례로 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{EC}} = 13 - 7 = 6$을 구해 $\\overline{\\mathrm{CF}} = 6$으로 연결하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q18-problem.svg",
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
    "conceptClusterKey": "중심에서 같은 거리에 있는 현의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "등거리 현",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 원의 중심 $\\mathrm{O}$에서 두 현 $\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{CD}}$에 내린 수선의 발을 각각 $\\mathrm{M}$, $\\mathrm{N}$이라 하자. $\\overline{\\mathrm{OA}} = 9\\text{ cm}$, $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}} = 4\\sqrt{2}\\text{ cm}$일 때, $\\overline{\\mathrm{CD}}$의 길이는? (4점)",
    "choices": [
      "$14\\text{ cm}$",
      "$12\\text{ cm}$",
      "$7\\sqrt{2}\\text{ cm}$",
      "$8\\text{ cm}$",
      "$7\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{AM}} = \\sqrt{9^2 - (4\\sqrt{2})^2} = \\sqrt{81 - 32} = \\sqrt{49} = 7\\text{ (cm)}$이다.\n따라서 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 14\\text{ cm}$이고, $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이므로 $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{AB}} = 14\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "OA=9, OM=ON=4√2로 바꾸어 정수 현 길이 14cm가 나오게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{OAM}$에서 $\\overline{\\mathrm{AM}}=7$을 구하고 등거리 현 성질로 $\\overline{\\mathrm{CD}}=2\\overline{\\mathrm{AM}}$을 구한다.",
    "decisiveStep": "$9^2 - (4\\sqrt{2})^2 = 81 - 32 = 49$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "conceptClusterKey": "등거리 두 현으로 이루어진 이등변삼각형의 꼭지각",
    "category": "원의 성질",
    "tags": [
      "등거리 현",
      "이등변삼각형"
    ],
    "content": "다음 그림과 같이 원 $\\mathrm{O}$의 중심에서 두 현 $\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{AC}}$에 내린 수선의 발 $\\mathrm{M, N}$에 대하여 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이고 $\\angle\\mathrm{B} = 58^\\circ$일 때, $\\angle\\mathrm{A}$의 크기는? (5점)",
    "choices": [
      "$58^\\circ$",
      "$60^\\circ$",
      "$62^\\circ$",
      "$64^\\circ$",
      "$66^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이므로 중심으로부터 같은 거리에 있는 두 현의 길이는 같아 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이다.\n따라서 $\\triangle\\mathrm{ABC}$는 이등변삼각형이므로 $\\angle\\mathrm{C} = \\angle\\mathrm{B} = 58^\\circ$이다.\n그러므로 $\\angle\\mathrm{A} = 180^\\circ - (58^\\circ + 58^\\circ) = 64^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑각 ∠B=58°를 주고 꼭지각 ∠A를 구하도록 조건과 목표를 반전시켰다.",
    "primaryMethod": "$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$에서 $\\angle\\mathrm{C} = 58^\\circ$를 구해 내각 합 $180^\\circ$에서 뺀다.",
    "decisiveStep": "$180^\\circ - 2 \\times 58^\\circ = 64^\\circ$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "수선 보조선을 이용한 삼각형 변의 길이 구하기",
    "category": "삼각비",
    "tags": [
      "서술형",
      "수선 보조선",
      "특수각"
    ],
    "content": "【서술형 1】 다음 그림의 $\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{ABC} = 45^\\circ$, $\\angle\\mathrm{ACB} = 30^\\circ$, $\\overline{\\mathrm{AB}} = 8\\sqrt{2}\\text{ cm}$이고 $\\overline{\\mathrm{AD}} \\perp \\overline{\\mathrm{BC}}$이다. 이때 $\\overline{\\mathrm{AC}}$의 길이를 구하는 풀이 과정과 답을 쓰시오. (6점)",
    "choices": [],
    "answer": "$16\\text{ cm}$",
    "solution": "직각삼각형 $\\mathrm{ABD}$에서 $\\angle\\mathrm{ABD} = 45^\\circ$, $\\overline{\\mathrm{AB}} = 8\\sqrt{2}\\text{ cm}$이므로\n$$\\overline{\\mathrm{AD}} = 8\\sqrt{2} \\sin 45^\\circ = 8\\sqrt{2} \\times \\dfrac{\\sqrt{2}}{2} = 8\\text{ (cm)}$$\n직각삼각형 $\\mathrm{ACD}$에서 $\\angle\\mathrm{ACD} = 30^\\circ$이므로\n$$\\overline{\\mathrm{AC}} = \\dfrac{\\overline{\\mathrm{AD}}}{\\sin 30^\\circ} = \\dfrac{8}{\\frac{1}{2}} = 16\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠ACB=30°, AB=8√2로 변경해 수선 AD=8로부터 AC=16을 구하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{ABD}$에서 높이 $\\overline{\\mathrm{AD}}$를 구한 뒤 $\\triangle\\mathrm{ACD}$에서 $\\sin 30^\\circ$로 $\\overline{\\mathrm{AC}}$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AD}} = 8$에서 $\\overline{\\mathrm{AC}} = \\frac{8}{\\sin 30^\\circ} = 16$을 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 건물 사이의 거리와 올려다본·내려다본 각으로 높이 구하기",
    "category": "삼각비",
    "tags": [
      "서술형",
      "건물 높이",
      "탄젠트 활용"
    ],
    "content": "【서술형 2】 다음 그림과 같이 $15\\text{ m}$ 떨어진 두 건물 $\\mathrm{A}$, $\\mathrm{B}$가 있다. $\\mathrm{A}$ 건물의 옥상에서 $\\mathrm{B}$ 건물의 꼭대기를 올려다본 각도는 $60^\\circ$이고 밑부분을 내려다본 각도는 $30^\\circ$일 때, $\\mathrm{B}$ 건물의 높이를 구하는 풀이 과정과 답을 쓰시오. (6점)",
    "choices": [],
    "answer": "$20\\sqrt{3}\\text{ m}$",
    "solution": "$\\mathrm{A}$ 건물의 옥상에서 $\\mathrm{B}$ 건물에 내린 수선의 발을 $\\mathrm{H}$, $\\mathrm{B}$ 건물의 꼭대기를 $\\mathrm{P}$, 밑부분을 $\\mathrm{Q}$라 하자.\n두 건물 사이의 거리가 $15\\text{ m}$이므로 수평 거리 $\\overline{\\mathrm{AH}} = 15\\text{ m}$이다.\n직각삼각형 $\\mathrm{APH}$에서 $\\overline{\\mathrm{PH}} = 15 \\tan 60^\\circ = 15\\sqrt{3}\\text{ (m)}$이고,\n직각삼각형 $\\mathrm{AQH}$에서 $\\overline{\\mathrm{QH}} = 15 \\tan 30^\\circ = 15 \\times \\dfrac{\\sqrt{3}}{3} = 5\\sqrt{3}\\text{ (m)}$이다.\n따라서 $\\mathrm{B}$ 건물의 높이는 $\\overline{\\mathrm{PH}} + \\overline{\\mathrm{QH}} = 15\\sqrt{3} + 5\\sqrt{3} = 20\\sqrt{3}\\text{ (m)}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 15m, 올려다본 각 60°, 내려다본 각 30°로 바꾸어 두 탄젠트 항을 동류항으로 합산하게 했다.",
    "primaryMethod": "수평선 $\\overline{\\mathrm{AH}}=15$를 기준으로 위쪽 $\\overline{\\mathrm{PH}}$와 아래쪽 $\\overline{\\mathrm{QH}}$를 각각 구해 더한다.",
    "decisiveStep": "$15\\sqrt{3} + 5\\sqrt{3} = 20\\sqrt{3}$으로 동류항 정리하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q22-problem.svg",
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
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 변과 끼인각 45°로 삼각형 넓이 구하기",
    "category": "삼각비",
    "tags": [
      "서술형",
      "삼각형 넓이",
      "특수각"
    ],
    "content": "【서술형 3】 다음 그림과 같은 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 6\\sqrt{2}\\text{ cm}$, $\\overline{\\mathrm{BC}} = 5\\text{ cm}$, $\\angle\\mathrm{B} = 45^\\circ$일 때, $\\triangle\\mathrm{ABC}$의 넓이를 구하는 풀이 과정과 답을 쓰시오. (6점)",
    "choices": [],
    "answer": "$15\\text{ cm}^2$",
    "solution": "삼각형의 넓이 공식에 의해\n$$\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times \\overline{\\mathrm{AB}} \\times \\overline{\\mathrm{BC}} \\times \\sin 45^\\circ = \\dfrac{1}{2} \\times 6\\sqrt{2} \\times 5 \\times \\dfrac{\\sqrt{2}}{2} = 15\\text{ (cm}^2\\text{)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 45°와 변 6√2, 5를 주어 정수 넓이 15 cm²를 구하게 했다.",
    "primaryMethod": "삼각형 넓이 공식 $\\frac{1}{2}ab\\sin B$에 값을 대입한다.",
    "decisiveStep": "$\\sqrt{2} \\times \\sqrt{2} = 2$로 약분하여 $15$를 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 4",
    "sourceOrdinal": 24,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직사각형 내접 원의 접선과 피타고라스 정리 결합",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "원의 접선",
      "피타고라스 정리"
    ],
    "content": "【서술형 4】 점 $E$는 직사각형 $ABCD$의 변 $BC$ 위에 있다. 그림과 같이 원 $\\mathrm{O}$가 직사각형 $\\mathrm{ABCD}$의 세 변 $\\mathrm{AD, AB, BC}$와 접하고 $\\overline{\\mathrm{DE}}$가 원 $\\mathrm{O}$의 접선이다. $\\overline{\\mathrm{CD}} = 8\\text{ cm}$, $\\overline{\\mathrm{DE}} = 10\\text{ cm}$일 때, $\\overline{\\mathrm{BE}}$의 길이를 구하는 풀이 과정과 답을 쓰시오. (6점)",
    "choices": [],
    "answer": "$6\\text{ cm}$",
    "solution": "직각삼각형 $\\mathrm{DCE}$에서 $\\angle\\mathrm{C} = 90^\\circ$, $\\overline{\\mathrm{CD}} = 8\\text{ cm}$, $\\overline{\\mathrm{DE}} = 10\\text{ cm}$이므로\n$$\\overline{\\mathrm{CE}} = \\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = \\sqrt{36} = 6\\text{ (cm)}$$\n원 $\\mathrm{O}$가 세 변 $\\mathrm{AD, AB, BC}$에 접하므로 지름의 길이는 $\\overline{\\mathrm{CD}} = 8\\text{ cm}$, 반지름의 길이는 $4\\text{ cm}$이다.\n$\\overline{\\mathrm{BE}} = x\\text{ cm}$라 하면 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{BC}} = (x + 6)\\text{ cm}$이다.\n원 밖의 두 점 $\\mathrm{D, E}$에서 원 $\\mathrm{O}$에 그은 접선의 길이는 각각 $(x + 6 - 4)\\text{ cm}$, $(x - 4)\\text{ cm}$이므로\n$$\\overline{\\mathrm{DE}} = (x + 2) + (x - 4) = 2x - 2 = 10$$\n따라서 $2x = 12$이므로 $\\overline{\\mathrm{BE}} = x = 6\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_이수중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6-8-10 직각삼각형 DCE와 반지름 4cm 접선 길이 등식을 결합해 BE=6cm를 구하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{DCE}$에서 $\\overline{\\mathrm{CE}}=6$을 구한 뒤 $\\overline{\\mathrm{BE}}=x$로 놓고 두 접선 길이의 합이 $\\overline{\\mathrm{DE}}=10$임을 세운다.",
    "decisiveStep": "$\\overline{\\mathrm{DE}} = (x + 6 - 4) + (x - 4) = 10$ 방정식을 세우는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_이수중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
