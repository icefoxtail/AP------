window.examTitle = "22_팔마중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2022 팔마중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "22_팔마중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/22_팔마중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    4,
    5,
    1,
    3,
    2,
    2,
    3,
    1,
    4,
    4,
    5,
    2,
    1,
    2,
    3,
    5,
    3,
    1,
    5,
    1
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
    "conceptClusterKey": "직각삼각형에서 두 예각의 삼각비 곱",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "그림의 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 4$, $\\overline{\\mathrm{BC}} = 1$일 때, $\\sin A \\times \\tan B$의 값은? (3점)",
    "choices": [
      "$\\dfrac{\\sqrt{15}}{16}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{\\sqrt{15}}{15}$",
      "$\\dfrac{\\sqrt{15}}{4}$",
      "$\\dfrac{15}{4}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = \\sqrt{4^2 - 1^2} = \\sqrt{15}$이다.\n$\\sin A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{1}{4}$, $\\tan B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\dfrac{\\sqrt{15}}{1} = \\sqrt{15}$이므로\n$$\\sin A \\times \\tan B = \\dfrac{1}{4} \\times \\sqrt{15} = \\dfrac{\\sqrt{15}}{4}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB=4, BC=1에서 sin A · tan B를 구하도록 삼각비 종류와 수치를 변경했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{AC}} = \\sqrt{15}$를 구한 뒤 $\\sin A$와 $\\tan B$를 곱한다.",
    "decisiveStep": "$\\sin A = \\frac{1}{4}, \\tan B = \\sqrt{15}$를 각각 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "코사인 값과 대변의 길이로 빗변 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비와 변의 길이",
      "피타고라스 정리"
    ],
    "content": "그림의 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{BC}} = 9$이고 $\\cos A = \\dfrac{4}{5}$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (3점)",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$15$",
      "$20$"
    ],
    "answer": "④",
    "solution": "$\\cos A = \\dfrac{4}{5}$이므로 빗변과 밑변의 비를 $5k : 4k$ ($k > 0$)로 두면 대변 $\\overline{\\mathrm{BC}} = 3k$이다.\n$3k = 9 \\implies k = 3$이므로 $\\overline{\\mathrm{AC}} = 5k = 15$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tan 대신 cos A=4/5와 대변 BC=9를 주어 3-4-5 비로 빗변을 구하게 했다.",
    "primaryMethod": "$\\cos A = \\frac{4}{5}$에서 3-4-5 직각삼각형 비를 이용해 $\\overline{\\mathrm{AC}}$를 구한다.",
    "decisiveStep": "대변 비 $3k = 9$에서 $k = 3$을 구해 빗변 $5k = 15$를 찾는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q02-problem.svg",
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
    "conceptClusterKey": "이웃한 두 직각삼각형에서 변의 길이 곱",
    "category": "삼각비",
    "tags": [
      "특수각",
      "연속 직각삼각형"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{A} = \\angle\\mathrm{C} = 90^\\circ$이고 $\\angle\\mathrm{ABD} = 60^\\circ$, $\\angle\\mathrm{BDC} = 45^\\circ$, $\\overline{\\mathrm{AB}} = 4$일 때, $\\overline{\\mathrm{AD}} \\times \\overline{\\mathrm{BC}}$의 값은? (4점)",
    "choices": [
      "$8\\sqrt{6}$",
      "$16\\sqrt{3}$",
      "$12\\sqrt{6}$",
      "$32$",
      "$16\\sqrt{6}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{ABD}$에서 $\\angle\\mathrm{ABD} = 60^\\circ$, $\\overline{\\mathrm{AB}} = 4$이므로\n$$\\overline{\\mathrm{AD}} = 4 \\tan 60^\\circ = 4\\sqrt{3}, \\quad \\overline{\\mathrm{BD}} = \\dfrac{4}{\\cos 60^\\circ} = 8$$\n직각삼각형 $\\mathrm{BCD}$에서 $\\angle\\mathrm{BDC} = 45^\\circ$이므로 $\\overline{\\mathrm{BC}} = 8 \\sin 45^\\circ = 4\\sqrt{2}$이다.\n따라서 $\\overline{\\mathrm{AD}} \\times \\overline{\\mathrm{BC}} = 4\\sqrt{3} \\times 4\\sqrt{2} = 16\\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB=4로 변경해 AD와 BC의 곱 16√6을 계산하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{ABD}$에서 $\\overline{\\mathrm{AD}}$와 $\\overline{\\mathrm{BD}}$를 구한 뒤 $\\triangle\\mathrm{BCD}$에서 $\\overline{\\mathrm{BC}}$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{BD}}=8$을 연결해 $\\overline{\\mathrm{BC}}=4\\sqrt{2}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "conceptClusterKey": "특수각 삼각비 계산 값의 크기 비교",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "대소 비교"
    ],
    "content": "다음 중 계산한 값이 가장 작은 것은? (4점)",
    "choices": [
      "$\\cos 90^\\circ + \\sin 0^\\circ - \\cos 60^\\circ$",
      "$\\sin 45^\\circ \\times \\cos 45^\\circ + \\cos 0^\\circ$",
      "$\\sin 60^\\circ \\times \\cos 30^\\circ$",
      "$\\tan 60^\\circ \\div \\tan 30^\\circ - 2$",
      "$\\tan 45^\\circ - \\sin 30^\\circ$"
    ],
    "answer": "①",
    "solution": "각 식의 값을 계산하면 다음과 같다.\n$\\sin 60^\\circ \\times \\cos 30^\\circ = \\dfrac{3}{4}$, $\\tan 45^\\circ - \\sin 30^\\circ = \\dfrac{1}{2}$,\n$\\cos 90^\\circ + \\sin 0^\\circ - \\cos 60^\\circ = 0 + 0 - \\dfrac{1}{2} = -\\dfrac{1}{2}$,\n$\\tan 60^\\circ \\div \\tan 30^\\circ - 2 = 3 - 2 = 1$, $\\sin 45^\\circ \\times \\cos 45^\\circ + \\cos 0^\\circ = \\dfrac{3}{2}$.\n따라서 가장 작은 것은 $\\cos 90^\\circ + \\sin 0^\\circ - \\cos 60^\\circ$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가장 큰 것 대신 가장 작은 것 찾기로 목표를 전환하고 음수 결과를 포함했다.",
    "primaryMethod": "다섯 식의 값을 모두 계산한 뒤 최솟값을 찾는다.",
    "decisiveStep": "$-\\frac{1}{2}$이 유일한 음수임을 확인하는 단계",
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
    "conceptClusterKey": "삼각형 내각의 비와 특수각 삼각비 계산",
    "category": "삼각비",
    "tags": [
      "내각의 비",
      "특수각의 삼각비"
    ],
    "content": "삼각형 $\\mathrm{ABC}$의 세 내각의 크기의 비가 $1 : 1 : 2$이고, 세 내각 중 가장 작은 크기의 각을 $\\mathrm{A}$라 할 때, $\\sin A \\times \\cos A + \\tan A$의 값은? (4점)",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "③",
    "solution": "삼각형의 세 내각의 합이 $180^\\circ$이고 크기 비가 $1 : 1 : 2$이므로\n$$\\angle\\mathrm{A} = 180^\\circ \\times \\dfrac{1}{1+1+2} = 45^\\circ$$\n따라서 $\\sin 45^\\circ \\times \\cos 45^\\circ + \\tan 45^\\circ = \\dfrac{\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{2}}{2} + 1 = \\dfrac{1}{2} + 1 = \\dfrac{3}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내각의 비를 1:1:2(45°)로 바꾸어 45° 삼각비 혼합식을 계산하게 했다.",
    "primaryMethod": "비례배분으로 $\\angle\\mathrm{A} = 45^\\circ$를 구한 뒤 식에 대입한다.",
    "decisiveStep": "$\\sin 45^\\circ \\cdot \\cos 45^\\circ = \\frac{1}{2}$에 $\\tan 45^\\circ=1$을 더하는 단계",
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
    "conceptClusterKey": "단위 사분원과 삼각비의 표 결합",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 표"
    ],
    "content": "중심이 $O$이고 반지름의 길이가 $1$인 사분원에서 호 위의 점 $B$로부터 반지름 $OC$에 내린 수선의 발을 $A$라 하자. 반직선 $OB$와 점 $C$에서 그은 접선의 교점을 $D$라 한다. $AC\\approx0.26$이고 $\\angle BOC$의 크기가 아래 표의 각 중 하나일 때, 표를 이용하여 $a=AB$, $b=CD$에 대하여 $a+b$의 근삿값을 구하면? (4점)<br>$$\\begin{array}{|c|c|c|c|} \\hline \\text{각도} & \\text{사인}(\\sin) & \\text{코사인}(\\cos) & \\text{탄젠트}(\\tan) \\\\ \\hline 41^\\circ & 0.66 & 0.75 & 0.87 \\\\ \\hline 42^\\circ & 0.67 & 0.74 & 0.90 \\\\ \\hline 43^\\circ & 0.68 & 0.73 & 0.93 \\\\ \\hline \\end{array}$$",
    "choices": [
      "$1.53$",
      "$1.57$",
      "$1.61$",
      "$1.64$",
      "$1.68$"
    ],
    "answer": "②",
    "solution": "$\\angle BOC=x$라 하면\n$$\\cos x=\\dfrac{OA}{OB}=1-AC\\approx1-0.26=0.74$$\n표에서 $x=42^\\circ$이므로 $a=\\sin42^\\circ\\approx0.67$, $b=\\tan42^\\circ\\approx0.90$이다.\n$$a+b\\approx0.67+0.90=1.57$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "41°~43° 표와 AC=0.26을 통해 42°를 역추적해 a+b를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{OA}} = 1 - 0.26 = 0.74$로 각도 $42^\\circ$를 먼저 찾은 뒤 $\\sin 42^\\circ + \\tan 42^\\circ$를 계산한다.",
    "decisiveStep": "$\\cos x = 1 - 0.26 = 0.74$에서 $x = 42^\\circ$를 찾는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUADRANT",
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_RADIUS_1"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q06-problem.svg",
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
    "conceptClusterKey": "정육면체 대각선이 이루는 각의 삼각비",
    "category": "삼각비",
    "tags": [
      "정육면체",
      "삼각비 곱"
    ],
    "content": "그림과 같이 한 모서리의 길이가 $8$인 정육면체 $\\mathrm{ABCD-EFGH}$에서 $\\angle\\mathrm{CEG} = x^\\circ$라 할 때, $\\sin x^\\circ \\times \\cos x^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{\\sqrt{2}}{3}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{\\sqrt{2}}{6}$",
      "$\\dfrac{1}{6}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{CEG}$에서 $\\overline{\\mathrm{CG}} = 8$, 밑면 정사각형의 대각선 $\\overline{\\mathrm{EG}} = 8\\sqrt{2}$이므로 정육면체의 대각선 길이는\n$$\\overline{\\mathrm{CE}} = \\sqrt{8^2 + (8\\sqrt{2})^2} = \\sqrt{64 + 128} = \\sqrt{192} = 8\\sqrt{3}$$\n따라서 $\\sin x^\\circ = \\dfrac{8}{8\\sqrt{3}} = \\dfrac{1}{\\sqrt{3}}$, $\\cos x^\\circ = \\dfrac{8\\sqrt{2}}{8\\sqrt{3}} = \\dfrac{\\sqrt{2}}{\\sqrt{3}}$이므로\n$$\\sin x^\\circ \\times \\cos x^\\circ = \\dfrac{1}{\\sqrt{3}} \\times \\dfrac{\\sqrt{2}}{\\sqrt{3}} = \\dfrac{\\sqrt{2}}{3}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모서리 길이를 8로 바꾸고 묻는 식을 sin x° × cos x°로 전환했다.",
    "primaryMethod": "$\\overline{\\mathrm{EG}}=8\\sqrt{2}$, $\\overline{\\mathrm{CE}}=8\\sqrt{3}$을 구해 $\\sin x^\\circ$와 $\\cos x^\\circ$를 곱한다.",
    "decisiveStep": "$\\frac{1}{\\sqrt{3}} \\times \\frac{\\sqrt{2}}{\\sqrt{3}} = \\frac{\\sqrt{2}}{3}$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q07-problem.svg",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각 120°와 수선으로 두 지점 사이의 거리 구하기",
    "category": "삼각비",
    "tags": [
      "측량 거리",
      "둔각 삼각형"
    ],
    "content": "그림은 어느 공원에 있는 호수의 양 끝 지점 $\\mathrm{P}$, $\\mathrm{Q}$ 사이의 거리를 구하기 위하여 거리와 각을 측정하여 나타낸 것이다. $\\overline{\\mathrm{OP}} = 6\\text{ m}$, $\\overline{\\mathrm{OQ}} = 10\\text{ m}$이고 $\\angle\\mathrm{O} = 120^\\circ$일 때, 두 지점 $\\mathrm{P}$, $\\mathrm{Q}$ 사이의 거리는? (4점)",
    "choices": [
      "$12\\text{ m}$",
      "$13\\text{ m}$",
      "$14\\text{ m}$",
      "$16\\text{ m}$",
      "$18\\text{ m}$"
    ],
    "answer": "③",
    "solution": "점 $\\mathrm{P}$에서 직선 $\\mathrm{OQ}$의 연장선에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\angle\\mathrm{POH} = 180^\\circ - 120^\\circ = 60^\\circ$이다.\n직각삼각형 $\\mathrm{POH}$에서\n$$\\overline{\\mathrm{OH}} = 6 \\cos 60^\\circ = 3\\text{ (m)}, \\quad \\overline{\\mathrm{PH}} = 6 \\sin 60^\\circ = 3\\sqrt{3}\\text{ (m)}$$\n따라서 $\\overline{\\mathrm{QH}} = 10 + 3 = 13\\text{ m}$이므로 직각삼각형 $\\mathrm{PQH}$에서\n$$\\overline{\\mathrm{PQ}} = \\sqrt{(3\\sqrt{3})^2 + 13^2} = \\sqrt{27 + 169} = \\sqrt{196} = 14\\text{ (m)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "끼인각을 둔각 120°로 바꾸어 연장선 위 수선과 피타고라스 정리를 적용하게 했다.",
    "primaryMethod": "둔각의 외각 $60^\\circ$를 이용해 연장선에 수선 $\\overline{\\mathrm{PH}}$를 내리고 피타고라스 정리를 쓴다.",
    "decisiveStep": "$\\overline{\\mathrm{QH}} = 10 + 3 = 13$과 $\\sqrt{27 + 169} = 14$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q08-problem.svg",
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
    "conceptClusterKey": "내각의 합과 수선으로 강의 두 지점 거리 구하기",
    "category": "삼각비",
    "tags": [
      "측량 거리",
      "수선 보조선"
    ],
    "content": "그림은 강의 양쪽에 있는 두 지점 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리를 구하기 위하여 거리와 각을 측량하여 나타낸 것이다. $\\angle\\mathrm{A} = 45^\\circ$, $\\angle\\mathrm{B} = 75^\\circ$이고 $\\overline{\\mathrm{BC}} = 40\\text{ m}$일 때, 두 지점 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리는? (4점)",
    "choices": [
      "$20\\sqrt{6}\\text{ m}$",
      "$40\\text{ m}$",
      "$20\\sqrt{3}\\text{ m}$",
      "$20\\sqrt{2}\\text{ m}$",
      "$20\\text{ m}$"
    ],
    "answer": "①",
    "solution": "$\\angle\\mathrm{C} = 180^\\circ - (45^\\circ + 75^\\circ) = 60^\\circ$이다.\n점 $\\mathrm{B}$에서 $\\overline{\\mathrm{AC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 직각삼각형 $\\mathrm{BCH}$에서\n$$\\overline{\\mathrm{BH}} = 40 \\sin 60^\\circ = 40 \\times \\dfrac{\\sqrt{3}}{2} = 20\\sqrt{3}\\text{ (m)}$$\n직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{A} = 45^\\circ$이므로\n$$\\overline{\\mathrm{AB}} = \\dfrac{\\overline{\\mathrm{BH}}}{\\sin 45^\\circ} = \\dfrac{20\\sqrt{3}}{\\frac{\\sqrt{2}}{2}} = 20\\sqrt{6}\\text{ (m)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠A=45°, BC=40으로 변경해 ∠C=60°를 먼저 구하고 유리화하게 했다.",
    "primaryMethod": "$\\angle\\mathrm{C}=60^\\circ$를 구한 뒤 $\\mathrm{B}$에서 $\\overline{\\mathrm{AC}}$에 수선을 내려 푼다.",
    "decisiveStep": "$\\frac{20\\sqrt{3}}{\\sin 45^\\circ} = 20\\sqrt{6}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q09-problem.svg",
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
    "conceptClusterKey": "30°·45° 관측각으로 건물 높이 구하기",
    "category": "삼각비",
    "tags": [
      "건물 높이",
      "유리화"
    ],
    "content": "그림과 같이 $100\\text{ m}$ 떨어진 두 지점 $\\mathrm{A}$와 $\\mathrm{B}$에서 이 건물의 꼭대기 $\\mathrm{D}$ 지점을 올려다본 각의 크기가 각각 $30^\\circ$, $45^\\circ$이다. 이 건물의 높이 $\\overline{\\mathrm{CD}}$의 길이는? (단, 세 점 $\\mathrm{A, B, C}$는 이 순서로 한 직선 위에 있다.) (4점)",
    "choices": [
      "$50(\\sqrt{3}-1)\\text{ m}$",
      "$100(\\sqrt{3}-1)\\text{ m}$",
      "$100(3-\\sqrt{3})\\text{ m}$",
      "$50(\\sqrt{3} + 1)\\text{ m}$",
      "$50(3+\\sqrt{3})\\text{ m}$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{CD}} = h\\text{ m}$라 하면 $\\overline{\\mathrm{AC}} = \\dfrac{h}{\\tan 30^\\circ} = \\sqrt{3}h$, $\\overline{\\mathrm{BC}} = \\dfrac{h}{\\tan 45^\\circ} = h$이다.\n$\\overline{\\mathrm{AC}} - \\overline{\\mathrm{BC}} = 100$이므로\n$$(\\sqrt{3} - 1)h = 100 \\implies h = \\dfrac{100}{\\sqrt{3}-1} = \\dfrac{100(\\sqrt{3}+1)}{2} = 50(\\sqrt{3} + 1)\\text{ (m)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "관측각을 30°·45°, 거리 100m로 변경해 유리화 결과를 50(√3+1)로 만들었다.",
    "primaryMethod": "$\\overline{\\mathrm{AC}} - \\overline{\\mathrm{BC}} = 100$을 높이 $h$의 방정식으로 세우고 분모를 유리화한다.",
    "decisiveStep": "$\\frac{100}{\\sqrt{3}-1} = 50(\\sqrt{3}+1)$로 유리화하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_COLLINEAR_ABC"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q10-problem.svg",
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
    "conceptClusterKey": "대각선과 둔각 교각이 주어진 사각형 넓이",
    "category": "삼각비",
    "tags": [
      "사각형 넓이",
      "대각선 교각"
    ],
    "content": "$\\overline{\\mathrm{AC}} = 12\\text{ cm}$, $\\overline{\\mathrm{BD}} = 8\\sqrt{2}\\text{ cm}$이고, 두 대각선 $\\overline{\\mathrm{AC}}$와 $\\overline{\\mathrm{BD}}$가 이루는 각의 크기가 $135^\\circ$일 때, $\\square\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "$24\\text{ cm}^2$",
      "$24\\sqrt{2}\\text{ cm}^2$",
      "$36\\text{ cm}^2$",
      "$48\\text{ cm}^2$",
      "$48\\sqrt{2}\\text{ cm}^2$"
    ],
    "answer": "④",
    "solution": "사각형의 두 대각선 길이와 교각이 주어졌으므로 넓이는\n$$\\dfrac{1}{2} \\times 12 \\times 8\\sqrt{2} \\times \\sin(180^\\circ - 135^\\circ) = 48\\sqrt{2} \\times \\dfrac{\\sqrt{2}}{2} = 48\\text{ (cm}^2\\text{)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교각을 둔각 135°로 바꾸어 정수 넓이 48 cm²가 나오도록 했다.",
    "primaryMethod": "대각선 사각형 넓이 공식 $\\frac{1}{2}pq\\sin(180^\\circ - \\theta)$를 적용한다.",
    "decisiveStep": "$\\sin(180^\\circ - 135^\\circ) = \\frac{\\sqrt{2}}{2}$를 대입하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q11-problem.svg",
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
    "conceptClusterKey": "정사각형 내부 이등변삼각형 넓이로 정사각형 넓이 구하기",
    "category": "삼각비",
    "tags": [
      "정사각형 넓이",
      "이등변삼각형",
      "삼각비"
    ],
    "content": "그림에서 $\\square\\mathrm{ABCD}$는 정사각형이고, $\\triangle\\mathrm{EBF}$는 $\\overline{\\mathrm{BE}} = \\overline{\\mathrm{BF}}$인 이등변삼각형이다. 점 $\\mathrm{E, F}$가 각각 변 $\\mathrm{AD, CD}$ 위에 있고 $\\angle\\mathrm{EBF} = 30^\\circ$, $\\triangle\\mathrm{EBF}$의 넓이가 $6\\text{ cm}^2$일 때, 정사각형 $\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "$6\\text{ cm}^2$",
      "$12\\text{ cm}^2$",
      "$8\\sqrt{3}\\text{ cm}^2$",
      "$15\\text{ cm}^2$",
      "$18\\text{ cm}^2$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{BE}} = \\overline{\\mathrm{BF}} = x\\text{ cm}$라 하면 $\\triangle\\mathrm{EBF}$의 넓이가 $6\\text{ cm}^2$이므로\n$$\\dfrac{1}{2} x^2 \\sin 30^\\circ = \\dfrac{1}{4} x^2 = 6 \\implies x^2 = 24$$\n직각삼각형 $\\mathrm{ABE}$와 $\\mathrm{CBF}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CB}}$, $\\overline{\\mathrm{BE}} = \\overline{\\mathrm{BF}}$이므로 $\\triangle\\mathrm{ABE} \\equiv \\triangle\\mathrm{CBF}$ ($\\mathrm{RHS}$ 합동)이다.\n따라서 $\\angle\\mathrm{ABE} = \\dfrac{90^\\circ - 30^\\circ}{2} = 30^\\circ$이고, $\\overline{\\mathrm{AB}} = x \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2} x$이다.\n그러므로 정사각형 $\\mathrm{ABCD}$의 넓이는 $\\overline{\\mathrm{AB}}^2 = \\dfrac{3}{4} x^2 = \\dfrac{3}{4} \\times 24 = 18\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 6 cm²에서 x²=24를 구하고 RHS 합동과 cos 30°로 정사각형 넓이 18 cm²를 도출한다.",
    "primaryMethod": "$\\triangle\\mathrm{EBF}$ 넓이로 $\\overline{\\mathrm{BE}}^2=24$를 구한 뒤 합동인 직각삼각형에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BE}}\\cos 30^\\circ$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}}^2 = \\frac{3}{4}x^2$에 $x^2 = 24$를 바로 대입하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q12-problem.svg",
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
    "conceptClusterKey": "등거리 세 현 정삼각형의 둘레에서 한 변 절반 구하기",
    "category": "원의 성질",
    "tags": [
      "등거리 현",
      "삼각형 둘레"
    ],
    "content": "그림과 같이 원 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 외접원이고 $\\overline{\\mathrm{OD}} \\perp \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{OE}} \\perp \\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{OF}} \\perp \\overline{\\mathrm{CA}}$, $\\overline{\\mathrm{OD}} = \\overline{\\mathrm{OE}} = \\overline{\\mathrm{OF}}$이다. $\\triangle\\mathrm{ABC}$의 둘레의 길이가 $42\\text{ cm}$일 때, $\\overline{\\mathrm{AD}}$의 길이는? (3점)",
    "choices": [
      "$6\\text{ cm}$",
      "$7\\text{ cm}$",
      "$8\\text{ cm}$",
      "$14\\text{ cm}$",
      "$21\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "원 $\\mathrm{O}$의 중심에서 세 현 $\\overline{\\mathrm{AB}}, \\overline{\\mathrm{BC}}, \\overline{\\mathrm{CA}}$까지의 거리가 모두 같으므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = \\overline{\\mathrm{CA}}$이다.\n따라서 $\\overline{\\mathrm{AB}} = 42 \\div 3 = 14\\text{ cm}$이고, 중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{AD}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = 7\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레 42cm를 주고 반현 AD를 역으로 구하도록 조건과 목표를 맞바꾸었다.",
    "primaryMethod": "등거리 현 성질로 정삼각형임을 확인해 한 변 $14\\text{ cm}$를 구하고 절반을 취한다.",
    "decisiveStep": "둘레 $42\\text{ cm}$를 $6$등분하여 $\\overline{\\mathrm{AD}}=7\\text{ cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "conceptClusterKey": "현의 수선과 등거리 현의 성질 결합 계산",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "그림의 두 원에서 왼쪽 원은 반지름의 길이가 $13\\text{ cm}$, 중심에서 현까지의 거리가 $12\\text{ cm}$일 때 현의 길이가 $x\\text{ cm}$이고, 오른쪽 원은 중심에서 두 현까지의 거리가 같고 한 현의 길이가 $14\\text{ cm}$일 때 다른 현의 절반의 길이가 $y\\text{ cm}$이다. $x + y$의 값은? (3점)",
    "choices": [
      "$17$",
      "$15$",
      "$13$",
      "$12$",
      "$10$"
    ],
    "answer": "①",
    "solution": "왼쪽 원에서 반현의 길이는 $\\sqrt{13^2 - 12^2} = \\sqrt{169 - 144} = 5\\text{ cm}$이므로 $x = 2 \\times 5 = 10$이다.\n오른쪽 원에서 중심으로부터 같은 거리에 있는 두 현의 길이는 같으므로 다른 현의 길이도 $14\\text{ cm}$이고, 그 절반인 $y = \\dfrac{14}{2} = 7$이다.\n따라서 $x + y = 10 + 7 = 17$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 수와 현의 길이/절반 역할을 반전시켜 x+y를 구하게 했다.",
    "primaryMethod": "피타고라스 정리로 $x=10$, 등거리 현 이등분으로 $y=7$을 각각 구해 더한다.",
    "decisiveStep": "왼쪽은 $2$배($x=10$), 오른쪽은 절반($y=7$)임을 구분하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q14-problem.svg",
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
    "conceptClusterKey": "등거리 두 현에서 밑각으로 중심 사잇각 구하기",
    "category": "원의 성질",
    "tags": [
      "등거리 현",
      "사각형 내각의 합"
    ],
    "content": "그림의 원 $\\mathrm{O}$ 위의 세 점 $\\mathrm{A, B, C}$에 대하여 $\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{ON}} \\perp \\overline{\\mathrm{BC}}$이고 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이다. $\\angle\\mathrm{ACB} = 68^\\circ$일 때, $\\angle\\mathrm{MON}$의 크기는? (4점)",
    "choices": [
      "$144^\\circ$",
      "$136^\\circ$",
      "$132^\\circ$",
      "$124^\\circ$",
      "$112^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$이고, $\\triangle\\mathrm{ABC}$는 이등변삼각형이므로 $\\angle\\mathrm{BAC} = \\angle\\mathrm{ACB} = 68^\\circ$이다.\n따라서 $\\angle\\mathrm{ABC} = 180^\\circ - (68^\\circ + 68^\\circ) = 44^\\circ$이다.\n사각형 $\\mathrm{MBNO}$에서 $\\angle\\mathrm{OMB} = \\angle\\mathrm{ONB} = 90^\\circ$이므로\n$$\\angle\\mathrm{MON} = 180^\\circ - 44^\\circ = 136^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠ACB=68°를 주고 ∠MON을 구하도록 조건과 목표를 반전시켰다.",
    "primaryMethod": "이등변삼각형 $\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = 44^\\circ$를 먼저 구한 뒤 사각형 내각 합으로 $\\angle\\mathrm{MON}$을 구한다.",
    "decisiveStep": "$\\angle\\mathrm{MON} = 180^\\circ - \\angle\\mathrm{B} = 136^\\circ$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q15-problem.svg",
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
    "conceptClusterKey": "원의 호를 중심에 닿게 접었을 때 현의 길이",
    "category": "원의 성질",
    "tags": [
      "원 접기",
      "피타고라스 정리"
    ],
    "content": "그림은 반지름의 길이가 $12\\text{ cm}$인 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}}$를 접는 선으로 하여 작은 호 $AB$의 중점 $P$가 원의 중심 $\\mathrm{O}$를 지나도록 접은 것이다. $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$6\\sqrt{3}\\text{ cm}$",
      "$16\\text{ cm}$",
      "$12\\sqrt{3}\\text{ cm}$",
      "$22\\text{ cm}$",
      "$24\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "중심 $\\mathrm{O}$에서 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면, 호가 중심 $\\mathrm{O}$를 지나도록 접었으므로 $\\overline{\\mathrm{OM}} = \\dfrac{1}{2} \\times 12 = 6\\text{ cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{OA}} = 12\\text{ cm}$이므로\n$$\\overline{\\mathrm{AM}} = \\sqrt{12^2 - 6^2} = \\sqrt{144 - 36} = \\sqrt{108} = 6\\sqrt{3}\\text{ (cm)}$$\n따라서 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 12\\sqrt{3}\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 12cm로 변경해 접힌 거리 6cm와 현의 길이 12√3 cm를 구하게 했다.",
    "primaryMethod": "접힌 선분에서 중심까지의 거리 $\\overline{\\mathrm{OM}} = \\frac{r}{2} = 6$을 찾고 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{OM}} = 6$을 도출해 $\\overline{\\mathrm{AM}} = 6\\sqrt{3}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q16-problem.svg",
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
    "conceptClusterKey": "삼각형 내접원의 접선 분할 길이로 변 구하기",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "접선의 길이"
    ],
    "content": "그림에서 원 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 내접원이고, 세 점 $\\mathrm{D, E, F}$는 각각 변 $\\mathrm{AB, BC, CA}$ 위의 접점이다. $\\overline{\\mathrm{AD}} = 5$, $\\overline{\\mathrm{BD}} = 9$, $\\overline{\\mathrm{BC}} = 16$일 때, $x = \\overline{\\mathrm{AC}}$의 값은? (4점)",
    "choices": [
      "$16$",
      "$15$",
      "$14$",
      "$13$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{BE}} = \\overline{\\mathrm{BD}} = 9$, $\\overline{\\mathrm{AF}} = \\overline{\\mathrm{AD}} = 5$이다.\n$\\overline{\\mathrm{CE}} = \\overline{\\mathrm{BC}} - \\overline{\\mathrm{BE}} = 16 - 9 = 7$이므로 $\\overline{\\mathrm{CF}} = \\overline{\\mathrm{CE}} = 7$이다.\n따라서 $x = \\overline{\\mathrm{AC}} = \\overline{\\mathrm{AF}} + \\overline{\\mathrm{CF}} = 5 + 7 = 12$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AD=5, BD=9, BC=16을 주어 AC의 길이를 구하도록 수치를 변경했다.",
    "primaryMethod": "접선의 길이 성질을 이용해 $\\overline{\\mathrm{CE}}=7$을 구하고 $\\overline{\\mathrm{AF}}=5$와 더한다.",
    "decisiveStep": "$\\overline{\\mathrm{CE}} = 16 - 9 = 7$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q17-problem.svg",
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
    "conceptClusterKey": "내접원 접선으로 잘린 삼각형 둘레 구하기",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "접선의 길이",
      "삼각형 둘레"
    ],
    "content": "그림에서 원 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 내접원이고, $\\overline{\\mathrm{PQ}}$는 변 $\\mathrm{AB}$ 위의 점 $\\mathrm{P}$와 변 $\\mathrm{BC}$ 위의 점 $\\mathrm{Q}$를 잇는 선분으로, 점 $B$와 원 $O$ 사이에서 원 $O$에 접한다. $\\overline{\\mathrm{AB}} = 11\\text{ cm}$, $\\overline{\\mathrm{BC}} = 12\\text{ cm}$, $\\overline{\\mathrm{CA}} = 13\\text{ cm}$일 때, $\\triangle\\mathrm{PBQ}$의 둘레의 길이는? (4점)",
    "choices": [
      "$8\\text{ cm}$",
      "$9\\text{ cm}$",
      "$10\\text{ cm}$",
      "$11\\text{ cm}$",
      "$12\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "원 $\\mathrm{O}$와 $\\overline{\\mathrm{AB}}, \\overline{\\mathrm{BC}}$의 접점을 각각 $\\mathrm{D, E}$라 하면 $\\triangle\\mathrm{PBQ}$의 둘레의 길이는 $\\overline{\\mathrm{BD}} + \\overline{\\mathrm{BE}} = 2\\overline{\\mathrm{BD}}$와 같다.\n$\\overline{\\mathrm{BD}} = \\dfrac{\\overline{\\mathrm{AB}} + \\overline{\\mathrm{BC}} - \\overline{\\mathrm{CA}}}{2} = \\dfrac{11 + 12 - 13}{2} = 5\\text{ (cm)}$이므로\n$\\triangle\\mathrm{PBQ}$의 둘레의 길이는 $2 \\times 5 = 10\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변을 11, 12, 13으로 변경해 둘레가 10cm가 되게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{PBQ}$의 둘레가 $2\\overline{\\mathrm{BD}} = \\overline{\\mathrm{AB}} + \\overline{\\mathrm{BC}} - \\overline{\\mathrm{CA}}$임을 이용한다.",
    "decisiveStep": "$11 + 12 - 13 = 10$을 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q18-problem.svg",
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
    "conceptClusterKey": "원에 외접하는 직각사다리꼴에서 빗변 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원 외접 사각형",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 $\\square\\mathrm{ABCD}$는 원 $\\mathrm{O}$에 외접하고 $\\angle\\mathrm{C} = \\angle\\mathrm{D} = 90^\\circ$, $\\overline{\\mathrm{BC}} = 12$, $\\overline{\\mathrm{CD}} = 8$일 때, $\\overline{\\mathrm{AB}}$의 길이는? (4점)",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{AD}} = t$라 하자. 원 $\\mathrm{O}$에 외접하는 사각형의 마주 보는 두 변의 길이의 합은 같으므로\n$$\\overline{\\mathrm{AB}} + 8 = 12 + t \\implies \\overline{\\mathrm{AB}} = t + 4$$\n점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{AH}} = \\overline{\\mathrm{CD}} = 8$, $\\overline{\\mathrm{BH}} = 12 - t$이다.\n직각삼각형 $\\mathrm{ABH}$에서 피타고라스 정리에 의해\n$$(12 - t)^2 + 8^2 = (t + 4)^2 \\implies 144 - 24t + t^2 + 64 = t^2 + 8t + 16$$\n$$32t = 192 \\implies t = 6$$\n따라서 $\\overline{\\mathrm{AB}} = 6 + 4 = 10$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6-8-10 직각삼각형이 형성되도록 BC=12, CD=8로 수치를 재설계했다.",
    "primaryMethod": "외접 사각형 성질로 $\\overline{\\mathrm{AB}} = t + 4$를 세운 뒤 수선 $\\overline{\\mathrm{AH}}$로 피타고라스 방정식을 푼다.",
    "decisiveStep": "$(12-t)^2 + 8^2 = (t+4)^2$에서 $t=6$을 구하는 단계",
    "crossConceptKeys": [
      "CC_TANGENTIAL_QUADRILATERAL",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q19-problem.svg",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원 위 정삼각형 두 개의 현 중점이 이루는 삼각형 넓이",
    "category": "원의 성질",
    "tags": [
      "현의 중점",
      "정삼각형",
      "삼각비 넓이"
    ],
    "content": "그림과 같이 반지름의 길이가 $10$인 원 $\\mathrm{O}$ 위의 서로 다른 세 점 $A,B,C$에 대하여 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = 10$이고, 점 $\\mathrm{P}$, $\\mathrm{Q}$가 각각 $\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{BC}}$의 중점일 때, $\\triangle\\mathrm{OPQ}$의 넓이는? (4점)",
    "choices": [
      "$\\dfrac{25\\sqrt{3}}{4}$",
      "$10\\sqrt{3}$",
      "$\\dfrac{25\\sqrt{3}}{2}$",
      "$15\\sqrt{3}$",
      "$\\dfrac{75\\sqrt{3}}{4}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}} = \\overline{\\mathrm{OC}} = 10$이므로 $\\triangle\\mathrm{OAB}$와 $\\triangle\\mathrm{OBC}$는 모두 한 변의 길이가 $10$인 정삼각형이다.\n중점 $\\mathrm{P, Q}$에 대하여 $\\overline{\\mathrm{OP}}$와 $\\overline{\\mathrm{OQ}}$는 각 정삼각형의 높이이자 각의 이등분선이므로\n$$\\overline{\\mathrm{OP}} = \\overline{\\mathrm{OQ}} = \\dfrac{\\sqrt{3}}{2} \\times 10 = 5\\sqrt{3}, \\quad \\angle\\mathrm{POQ} = 30^\\circ + 30^\\circ = 60^\\circ$$\n따라서 $\\triangle\\mathrm{OPQ}$의 넓이는\n$$\\dfrac{1}{2} \\times 5\\sqrt{3} \\times 5\\sqrt{3} \\times \\sin 60^\\circ = \\dfrac{75}{2} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{75\\sqrt{3}}{4}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 10에서 두 정삼각형의 높이와 사잇각 60°로 △OPQ 넓이를 구하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{OAB}, \\triangle\\mathrm{OBC}$가 정삼각형임을 파악해 $\\overline{\\mathrm{OP}}=\\overline{\\mathrm{OQ}}=5\\sqrt{3}$, $\\angle\\mathrm{POQ}=60^\\circ$를 얻는다.",
    "decisiveStep": "$\\angle\\mathrm{POQ} = 30^\\circ + 30^\\circ = 60^\\circ$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "conceptClusterKey": "두 반지름 원의 공통 접선과 닮음으로 현이 이루는 삼각형 넓이",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "닮음",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 길이가 $48$인 선분 $\\mathrm{AB}$의 중점 $\\mathrm{C}$에 대하여 $\\overline{\\mathrm{AC}}$와 $\\overline{\\mathrm{CB}}$를 각각 지름으로 하는 두 원 $\\mathrm{O}$, $\\mathrm{R}$이 있다. $\\overline{\\mathrm{AP}}$가 원 $\\mathrm{R}$의 접선이고(단, $\\mathrm{P}$는 접점), $\\overline{\\mathrm{AP}}$와 원 $\\mathrm{O}$의 교점 중 $A$가 아닌 점을 $\\mathrm{Q}$라 할 때, $\\triangle\\mathrm{AOQ}$의 넓이는? (4점)",
    "choices": [
      "$32\\sqrt{2}$",
      "$24\\sqrt{2}$",
      "$16\\sqrt{3}$",
      "$16\\sqrt{2}$",
      "$12\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "두 원 $\\mathrm{O}, \\mathrm{R}$의 반지름의 길이는 $\\dfrac{24}{2} = 12$이므로 $\\overline{\\mathrm{AO}} = \\overline{\\mathrm{OQ}} = \\overline{\\mathrm{R}\\mathrm{P}} = 12$, $\\overline{\\mathrm{AR}} = 36$이다.\n점 $\\mathrm{O}$에서 현 $\\mathrm{AQ}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면 $\\triangle\\mathrm{AOM} \\sim \\triangle\\mathrm{AR}\\mathrm{P}$ ($\\mathrm{AA}$ 닮음)이고 닮음비는 $\\overline{\\mathrm{AO}} : \\overline{\\mathrm{AR}} = 12 : 36 = 1 : 3$이다.\n따라서 $\\overline{\\mathrm{OM}} = \\dfrac{1}{3}\\overline{\\mathrm{R}\\mathrm{P}} = 4$이고, 피타고라스 정리에 의해 $\\overline{\\mathrm{AM}} = \\sqrt{12^2 - 4^2} = \\sqrt{128} = 8\\sqrt{2}$이다.\n$\\overline{\\mathrm{AQ}} = 2\\overline{\\mathrm{AM}} = 16\\sqrt{2}$이므로 $\\triangle\\mathrm{AOQ}$의 넓이는\n$$\\dfrac{1}{2} \\times 16\\sqrt{2} \\times 4 = 32\\sqrt{2}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB=48로 확장해 1:3 닮음과 피타고라스 정리로 △AOQ 넓이 32√2를 구하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{AOM} \\sim \\triangle\\mathrm{AR}\\mathrm{P}$ ($1:3$)으로 수선 $\\overline{\\mathrm{OM}}=4$를 구한 뒤 피타고라스 정리로 $\\overline{\\mathrm{AQ}}$를 구한다.",
    "decisiveStep": "닮음비 $12 : 36 = 1 : 3$으로 $\\overline{\\mathrm{OM}} = 4$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT",
      "CC_CIRCLE_CHORD",
      "CC_SIMILARITY",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 1",
    "sourceOrdinal": 22,
    "points": 4.0,
    "score": 4.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "수선으로 나뉜 두 직각삼각형 단계별 풀이",
    "category": "삼각비",
    "tags": [
      "서술형",
      "수선 보조선",
      "특수각"
    ],
    "content": "【서술형 1】 그림과 같이 $\\triangle\\mathrm{ABC}$의 꼭짓점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $\\overline{\\mathrm{AB}} = 10$, $\\angle\\mathrm{ABH} = 30^\\circ$, $\\angle\\mathrm{ACH} = 45^\\circ$이다. $\\overline{\\mathrm{AC}}$의 길이를 구하려고 한다. (4점)<br>(1) $\\triangle\\mathrm{ABH}$에서 $\\overline{\\mathrm{AH}}$의 길이를 삼각비를 이용하여 풀이 과정을 자세히 쓰고 답을 구하시오. (2점)<br>(2) $\\triangle\\mathrm{ACH}$에서 $\\overline{\\mathrm{AC}}$의 길이를 삼각비를 이용하여 풀이 과정을 자세히 쓰고 답을 구하시오. (2점)",
    "choices": [],
    "answer": "(1) $5$; (2) $5\\sqrt{2}$",
    "solution": "(1) 직각삼각형 $\\mathrm{ABH}$에서 $\\sin 30^\\circ = \\dfrac{\\overline{\\mathrm{AH}}}{\\overline{\\mathrm{AB}}}$이므로\n$$\\overline{\\mathrm{AH}} = 10 \\sin 30^\\circ = 10 \\times \\dfrac{1}{2} = 5$$\n\n(2) 직각삼각형 $\\mathrm{ACH}$에서 $\\sin 45^\\circ = \\dfrac{\\overline{\\mathrm{AH}}}{\\overline{\\mathrm{AC}}}$이므로\n$$\\overline{\\mathrm{AC}} = \\dfrac{5}{\\sin 45^\\circ} = \\dfrac{5}{\\frac{\\sqrt{2}}{2}} = 5\\sqrt{2}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB=10, 30°, 45°로 수치를 변경해 단계별 서술형 풀이를 작성하게 했다.",
    "primaryMethod": "$\\sin 30^\\circ$로 높이 $\\overline{\\mathrm{AH}}$를 구한 뒤 $\\sin 45^\\circ$로 $\\overline{\\mathrm{AC}}$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AH}}=5$에서 $\\overline{\\mathrm{AC}} = \\frac{5}{\\sin 45^\\circ} = 5\\sqrt{2}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 2",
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비 등식에서 예각 x를 구하고 식의 값 계산",
    "category": "삼각비",
    "tags": [
      "서술형",
      "특수각 방정식"
    ],
    "content": "【서술형 2】 $\\cos 30^\\circ \\times \\tan x^\\circ = \\sin 60^\\circ$일 때, $\\sin x^\\circ \\times \\cos x^\\circ$의 값을 구하려고 한다. (단, $0^\\circ \\le x^\\circ < 90^\\circ$) (6점)<br>(1) $\\cos 30^\\circ \\times \\tan x^\\circ = \\sin 60^\\circ$에서 $x$의 값을 구하는 과정을 자세히 서술하고 답을 구하시오. (4점)<br>(2) 위 (1)에서 구한 $x$ 값을 이용하여 $\\sin x^\\circ \\times \\cos x^\\circ$의 값을 구하는 과정을 자세히 서술하고 답을 구하시오. (2점)",
    "choices": [],
    "answer": "(1) $x = 45$; (2) $\\dfrac{1}{2}$",
    "solution": "(1) $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$이므로 주어진 식에 대입하면\n$$\\dfrac{\\sqrt{3}}{2} \\times \\tan x^\\circ = \\dfrac{\\sqrt{3}}{2} \\implies \\tan x^\\circ = 1$$\n$0^\\circ \\le x^\\circ < 90^\\circ$이므로 $x = 45$이다.\n\n(2) $x = 45$를 대입하면 $\\sin 45^\\circ \\times \\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{2}}{2} = \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등식을 변형해 x=45가 나오도록 하고 sin 45°·cos 45°를 구하게 했다.",
    "primaryMethod": "특수각 값을 대입해 $\\tan x^\\circ = 1$에서 $x = 45$를 구한 뒤 $\\sin 45^\\circ \\cos 45^\\circ$를 계산한다.",
    "decisiveStep": "$\\tan x^\\circ = 1$로부터 $x = 45$를 결정하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_ACUTE_OR_ZERO"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 3",
    "sourceOrdinal": 24,
    "points": 5.0,
    "score": 5.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "종이 테이프 접기에서 각도와 삼각형 넓이 구하기",
    "category": "삼각비",
    "tags": [
      "서술형",
      "종이접기",
      "삼각형 넓이"
    ],
    "content": "【서술형 3】 그림과 같이 폭이 $6\\text{ cm}$인 종이 테이프를 $\\overline{\\mathrm{AC}}$를 접는 선으로 하여 오른쪽 부분을 접었다. 점 $A$, $C$는 각각 윗변과 아랫변 위에 있고, 점 $B$는 접힌 윗변과 아랫변의 교점이다. $\\angle\\mathrm{ABC} = 45^\\circ$일 때, $\\triangle\\mathrm{ABC}$의 넓이를 구하려고 한다. (5점)<br>(1) $\\angle\\mathrm{ACB}$의 크기를 구하는 과정을 자세히 서술하고 답을 구하시오. (2점)<br>(2) $\\triangle\\mathrm{ABC}$의 넓이를 구하는 과정을 자세히 서술하고 답을 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $67.5^\\circ$; (2) $18\\sqrt{2}\\text{ cm}^2$",
    "solution": "(1) 접기 전 윗변에서 $A$의 오른쪽에 점 $P$를 잡으면 접은 각의 성질에 의해 $\\angle BAC=\\angle CAP$이다. 윗변과 아랫변은 평행하므로 엇각 $\\angle CAP$와 $\\angle ACB$의 크기가 같다.\n따라서 $AB=BC$이고\n$$\\angle ACB=\\dfrac{180^\\circ-45^\\circ}{2}=67.5^\\circ$$\n(2) 점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 테이프의 폭이 $6\\text{ cm}$이므로 $\\overline{\\mathrm{AH}} = 6\\text{ cm}$이다.\n직각삼각형 $\\mathrm{ABH}$에서 $\\overline{\\mathrm{AB}} = \\dfrac{6}{\\sin 45^\\circ} = 6\\sqrt{2}\\text{ (cm)}$이고 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{AB}} = 6\\sqrt{2}\\text{ cm}$이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 6\\sqrt{2} \\times 6 = 18\\sqrt{2}\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "폭 6cm 종이 테이프에서 이등변삼각형 각도 67.5°와 넓이 18√2 cm²를 구하게 했다.",
    "primaryMethod": "접은 각과 엇각으로 $\\overline{\\mathrm{BA}}=\\overline{\\mathrm{BC}}$임을 보이고, 폭 $6\\text{ cm}$와 $\\sin 45^\\circ$로 밑변을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{BC}} = \\frac{6}{\\sin 45^\\circ} = 6\\sqrt{2}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "서술형 4",
    "sourceOrdinal": 25,
    "points": 5.0,
    "score": 5.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "깨진 원형 접시 조각에서 원의 중심 작도와 반지름 구하기",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "현의 수직이등분선",
      "피타고라스 정리"
    ],
    "content": "【서술형 4】 그림은 원 모양의 접시의 깨진 조각 중 하나이다. (5점)<br>(1) 깨진 접시의 원의 중심을 찾으려고 한다. 사용한 원의 성질을 한 문장으로 서술하시오. (2점)<br>(2) 깨진 접시의 조각에서 현 $\\mathrm{AB}$의 길이가 $24\\text{ cm}$이고, 현 $\\mathrm{AB}$의 중점 $\\mathrm{M}$을 지나고 현 $\\mathrm{AB}$에 수직인 직선이 원호와 만나는 점을 $\\mathrm{C}$라 할 때 $\\overline{\\mathrm{CM}} = 8\\text{ cm}$이다. 이 접시의 반지름의 길이를 구하는 과정을 자세히 서술하고 답을 구하시오. (3점)",
    "choices": [],
    "answer": "(1) 원의 중심은 서로 평행하지 않은 두 현의 수직이등분선의 교점이다.; (2) $13\\text{ cm}$",
    "solution": "(1) 원에서 현의 수직이등분선은 그 원의 중심을 지나므로, 원의 중심은 서로 평행하지 않은 두 현의 수직이등분선의 교점이다.\n\n(2) 접시의 반지름의 길이를 $r\\text{ cm}$라 하면 원의 중심 $\\mathrm{O}$에 대하여 $\\overline{\\mathrm{OM}} = (r - 8)\\text{ cm}$, $\\overline{\\mathrm{AM}} = \\dfrac{24}{2} = 12\\text{ cm}$이다.\n직각삼각형 $\\mathrm{OAM}$에서 피타고라스 정리에 의해\n$$r^2 = (r - 8)^2 + 12^2 \\implies r^2 = r^2 - 16r + 64 + 144$$\n$$16r = 208 \\implies r = 13\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_중간_중3_유사2_plans/q25-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 수에 해당하는 AB=24, CM=8로 변경해 반지름 13cm를 구하게 했다.",
    "primaryMethod": "현의 수직이등분선 성질을 서술하고, $\\overline{\\mathrm{OM}} = r - 8$, $\\overline{\\mathrm{AM}} = 12$로 피타고라스 방정식을 푼다.",
    "decisiveStep": "$r^2 = (r-8)^2 + 12^2$에서 $16r = 208$을 푸는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_팔마중_2학기_중간_중3_유사2/q25-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  }
];
