window.examTitle = "22_연향중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2022 연향중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "22_연향중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/22_연향중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    5,
    2,
    1,
    5,
    1,
    3,
    5,
    1,
    1,
    4,
    2,
    3,
    2,
    4,
    3,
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
    "conceptClusterKey": "직각삼각형에서 두 예각의 삼각비 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "7-24-25"
    ],
    "content": "다음 그림의 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{C} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 25$, $\\overline{\\mathrm{AC}} = 24$, $\\overline{\\mathrm{BC}} = 7$)에서 $\\sin A$, $\\tan B$의 값을 각각 구하면? (4점)",
    "choices": [
      "$\\sin A = \\dfrac{24}{25}$, $\\tan B = \\dfrac{24}{7}$",
      "$\\sin A = \\dfrac{7}{25}$, $\\tan B = \\dfrac{7}{24}$",
      "$\\sin A = \\dfrac{7}{24}$, $\\tan B = \\dfrac{24}{25}$",
      "$\\sin A = \\dfrac{7}{25}$, $\\tan B = \\dfrac{24}{7}$",
      "$\\sin A = \\dfrac{24}{25}$, $\\tan B = \\dfrac{7}{24}$"
    ],
    "answer": "④",
    "solution": "$\\angle\\mathrm{C} = 90^\\circ$이므로 빗변은 $\\overline{\\mathrm{AB}} = 25$이다.\n각 $A$의 대변은 $\\overline{\\mathrm{BC}} = 7$이므로 $\\sin A = \\dfrac{7}{25}$이고,\n각 $B$의 대변은 $\\overline{\\mathrm{AC}} = 24$, 밑변은 $\\overline{\\mathrm{BC}} = 7$이므로 $\\tan B = \\dfrac{24}{7}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7-24-25 삼각형에서 기준각 A와 B를 번갈아 물어 정의 혼동을 방지하게 했다.",
    "primaryMethod": "기준각 $A$와 $B$에 따라 대변과 밑변을 구별하여 $\\sin A$와 $\\tan B$를 구한다.",
    "decisiveStep": "$\\tan B = \\frac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\frac{24}{7}$를 구분하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "0°와 90°를 포함한 특수각 삼각비 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "0°와 90°"
    ],
    "content": "다음을 계산하면? (3점)<br>$$\\sin 90^\\circ \\times \\cos 60^\\circ + \\cos 0^\\circ \\times \\sin 30^\\circ - \\tan 0^\\circ$$",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$\\sin 90^\\circ = 1$, $\\cos 60^\\circ = \\dfrac{1}{2}$, $\\cos 0^\\circ = 1$, $\\sin 30^\\circ = \\dfrac{1}{2}$, $\\tan 0^\\circ = 0$이므로\n$$1 \\times \\dfrac{1}{2} + 1 \\times \\dfrac{1}{2} - 0 = \\dfrac{1}{2} + \\dfrac{1}{2} = 1$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0°·90°와 30°·60°의 곱셈·덧셈 혼합식으로 재구성했다.",
    "primaryMethod": "$0^\\circ, 30^\\circ, 60^\\circ, 90^\\circ$의 삼각비 값을 대입하여 계산한다.",
    "decisiveStep": "$\\sin 90^\\circ=1, \\cos 0^\\circ=1, \\tan 0^\\circ=0$을 정확히 대입하는 단계",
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
    "conceptClusterKey": "직각삼각형의 수선으로 생긴 닮은 삼각형의 삼각비",
    "category": "삼각비",
    "tags": [
      "직각삼각형 닮음",
      "삼각비"
    ],
    "content": "다음 그림에서 $\\angle\\mathrm{A} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 15$, $\\overline{\\mathrm{AC}} = 8$, $\\overline{\\mathrm{BC}} = 17$이고 $\\overline{\\mathrm{AH}} \\perp \\overline{\\mathrm{BC}}$이다. $\\angle\\mathrm{BAH} = x$라 할 때, $\\sin x$의 값은? (4점)",
    "choices": [
      "$\\dfrac{8}{17}$",
      "$\\dfrac{15}{17}$",
      "$1$",
      "$\\dfrac{17}{15}$",
      "$\\dfrac{15}{8}$"
    ],
    "answer": "②",
    "solution": "$\\triangle\\mathrm{ABH}$에서 $\\angle\\mathrm{AHB} = 90^\\circ$이므로 $\\angle\\mathrm{B} + x = 90^\\circ$이다.\n또한 $\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 90^\\circ$이므로 $\\angle\\mathrm{B} + \\angle\\mathrm{C} = 90^\\circ$이다.\n따라서 $\\angle\\mathrm{C} = x$이므로 큰 직각삼각형 $\\mathrm{ABC}$에서\n$$\\sin x = \\sin C = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{BC}}} = \\dfrac{15}{17}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형에서 기준각을 ∠BAH로 옮기고 sin x를 묻도록 변형했다.",
    "primaryMethod": "$\\angle\\mathrm{BAH} = \\angle\\mathrm{C}$임을 이용해 $\\triangle\\mathrm{ABC}$의 변의 비로 $\\sin x$를 구한다.",
    "decisiveStep": "$\\angle\\mathrm{B} + x = 90^\\circ$와 $\\angle\\mathrm{B} + \\angle\\mathrm{C} = 90^\\circ$에서 $x = \\angle\\mathrm{C}$를 이끌어내는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION",
      "CC_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q03-problem.svg",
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
    "conceptClusterKey": "삼각비 사이의 관계식을 이용한 식의 값",
    "category": "삼각비",
    "tags": [
      "삼각비의 관계"
    ],
    "content": "$\\cos A = \\dfrac{8}{17}$일 때, $\\sin A \\div \\tan A$의 값은? (단, $0^\\circ < A < 90^\\circ$) (4점)",
    "choices": [
      "$\\dfrac{8}{17}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{17}{15}$",
      "$\\dfrac{15}{8}$"
    ],
    "answer": "①",
    "solution": "빗변의 길이가 $17$, 밑변의 길이가 $8$인 직각삼각형을 생각하면 대변의 길이는 $\\sqrt{17^2 - 8^2} = \\sqrt{225} = 15$이다.\n따라서 $\\sin A = \\dfrac{15}{17}$, $\\tan A = \\dfrac{15}{8}$이므로\n$$\\sin A \\div \\tan A = \\dfrac{15}{17} \\div \\dfrac{15}{8} = \\dfrac{15}{17} \\times \\dfrac{8}{15} = \\dfrac{8}{17}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos A=8/17과 나눗셈 식 sin A ÷ tan A로 변형해 계산하게 했다.",
    "primaryMethod": "직각삼각형으로 $\\sin A, \\tan A$를 구해 나눗셈을 계산한다.",
    "decisiveStep": "$\\frac{15}{17} \\times \\frac{8}{15} = \\frac{8}{17}$로 약분하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "단위 사분원에서 여각과 선분 길이의 대응",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 값"
    ],
    "content": "그림에서 중심이 $A$인 사분원의 반지름은 $1$이고, 점 $C$는 호 위에 있다. 점 $B$는 $C$에서 반지름 $AD$에 내린 수선의 발이고, 점 $E$는 반직선 $AC$와 점 $D$에서 그은 접선의 교점이다. $\\angle CAB=x$, $\\angle ACB=y$, $\\angle AED=z$일 때, 다음 중 항상 옳은 것은? (5점)",
    "choices": [
      "$\\cos x = \\overline{\\mathrm{BC}}$",
      "$\\sin x = \\overline{\\mathrm{AB}}$",
      "$\\cos z = \\overline{\\mathrm{DE}}$",
      "$\\tan y = \\overline{\\mathrm{DE}}$",
      "$\\sin z = \\overline{\\mathrm{AB}}$"
    ],
    "answer": "⑤",
    "solution": "반지름의 길이가 $1$이므로 $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{AD}} = 1$이다.\n$\\sin x = \\overline{\\mathrm{BC}}$, $\\cos x = \\overline{\\mathrm{AB}}$, $\\tan x = \\overline{\\mathrm{DE}}$이다.\n한편 $\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{AED}$에서 $\\angle\\mathrm{ABC} = \\angle\\mathrm{ADE} = 90^\\circ$이고 $\\overline{\\mathrm{BC}} \\parallel \\overline{\\mathrm{DE}}$이므로 $y = z$이다.\n따라서 $\\sin z = \\sin y = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\overline{\\mathrm{AB}}$이다.<br>①, ②, ④는 $x=45^\\circ$일 때만 성립한다. ③에서 $\\cos z=\\sin x$이고 $DE=\\tan x$이므로 예각 $x$에 대해 두 값은 다르다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 대신 옳은 것 고르기로 전환해 여각 z의 사인 값을 정확히 찾게 했다.",
    "primaryMethod": "사분원의 두 직각삼각형에서 $\\overline{\\mathrm{AC}}=\\overline{\\mathrm{AD}}=1$과 $y=z$ 관계를 이용해 각 선분을 대응시킨다.",
    "decisiveStep": "$\\sin z = \\sin y = \\frac{\\overline{\\mathrm{AB}}}{1} = \\overline{\\mathrm{AB}}$임을 연결하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUADRANT"
    ],
    "conditionKeys": [
      "COND_RADIUS_1"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q05-problem.svg",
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
    "conceptClusterKey": "특수각 삼각비 계산 결과의 참·거짓 판별",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "사칙연산"
    ],
    "content": "다음 중 계산이 옳은 것은? (4점)",
    "choices": [
      "$\\tan 60^\\circ \\times \\cos 30^\\circ = \\dfrac{3}{2}$",
      "$\\cos 0^\\circ + \\tan 30^\\circ \\times \\sqrt{3} = 1$",
      "$\\sin 45^\\circ \\div \\cos 45^\\circ = \\sqrt{2}$",
      "$\\tan 45^\\circ - \\sin 90^\\circ = 1$",
      "$\\sin 30^\\circ + \\cos 60^\\circ = \\dfrac{1}{2}$"
    ],
    "answer": "①",
    "solution": "$\\sin 30^\\circ + \\cos 60^\\circ = \\dfrac{1}{2} + \\dfrac{1}{2} = 1$, $\\sin 45^\\circ \\div \\cos 45^\\circ = 1$,\n$\\tan 45^\\circ - \\sin 90^\\circ = 1 - 1 = 0$, $\\cos 0^\\circ + \\tan 30^\\circ \\times \\sqrt{3} = 1 + 1 = 2$이다.\n한편 $\\tan 60^\\circ \\times \\cos 30^\\circ = \\sqrt{3} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{3}{2}$이므로 옳다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳은 식 찾기 형태로 전환해 5개 특수각 식을 모두 계산하게 했다.",
    "primaryMethod": "각 보기의 특수각 삼각비 값을 대입하여 등호가 성립하는 식을 찾는다.",
    "decisiveStep": "$\\sqrt{3} \\times \\frac{\\sqrt{3}}{2} = \\frac{3}{2}$임을 확인하는 단계",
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "주어진 삼각비 어림값으로 직각삼각형 둘레 구하기",
    "category": "삼각비",
    "tags": [
      "직각삼각형 둘레",
      "삼각비 어림값"
    ],
    "content": "그림과 같이 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 10$, $\\angle\\mathrm{A} = 40^\\circ$일 때, $\\triangle\\mathrm{ABC}$의 둘레의 길이는? (단, $\\sin 40^\\circ = 0.64$, $\\cos 40^\\circ = 0.77$로 계산한다.) (5점)",
    "choices": [
      "$14.1$",
      "$23.1$",
      "$24.1$",
      "$25.1$",
      "$26.1$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서\n$$\\overline{\\mathrm{BC}} = 10 \\sin 40^\\circ = 10 \\times 0.64 = 6.4$$\n$$\\overline{\\mathrm{AB}} = 10 \\cos 40^\\circ = 10 \\times 0.77 = 7.7$$\n따라서 $\\triangle\\mathrm{ABC}$의 둘레의 길이는 $10 + 6.4 + 7.7 = 24.1$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 40°와 빗변 10으로 바꾸어 소수 변의 길이 합을 구하게 했다.",
    "primaryMethod": "빗변 $10$에 $\\sin 40^\\circ, \\cos 40^\\circ$를 곱해 두 직각변을 구한 뒤 세 변을 더한다.",
    "decisiveStep": "두 변 $6.4, 7.7$에 빗변 $10$을 빠뜨리지 않고 더하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_DEFINITION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q07-problem.svg",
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
    "conceptClusterKey": "부러진 막대의 원래 높이 구하기",
    "category": "삼각비",
    "tags": [
      "부러진 막대",
      "특수각 삼각비"
    ],
    "content": "지면에 수직으로 서 있던 막대가 그림과 같이 부러져 꼭대기 부분이 지면과 $60^\\circ$의 각을 이루었다. 막대의 밑동에서 꼭대기가 지면에 닿은 지점까지의 수평 거리가 $4\\text{ m}$일 때, 부러지기 전 막대의 높이는? (5점)",
    "choices": [
      "$(4 + 4\\sqrt{3})\\text{ m}$",
      "$(8 + 2\\sqrt{3})\\text{ m}$",
      "$12\\text{ m}$",
      "$8\\sqrt{3}\\text{ m}$",
      "$(8 + 4\\sqrt{3})\\text{ m}$"
    ],
    "answer": "⑤",
    "solution": "부러진 지점까지의 수직 높이를 $h$, 부러져 기울어진 부분의 길이를 $l$이라 하면\n$$h = 4 \\tan 60^\\circ = 4\\sqrt{3}\\text{ (m)}, \\quad l = \\dfrac{4}{\\cos 60^\\circ} = \\dfrac{4}{\\frac{1}{2}} = 8\\text{ (m)}$$\n따라서 부러지기 전 막대의 높이는 $h + l = (8 + 4\\sqrt{3})\\text{ m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지면과 이루는 각을 60°로 바꾸어 수직 부분과 빗변의 합을 구하게 했다.",
    "primaryMethod": "수평거리 $4\\text{ m}$와 $60^\\circ$로 수직 부분($4\\tan 60^\\circ$)과 빗변($\\frac{4}{\\cos 60^\\circ}$)을 각각 구해 더한다.",
    "decisiveStep": "$\\cos 60^\\circ = \\frac{1}{2}$로 빗변 $8\\text{ m}$를 구해 $4\\sqrt{3}\\text{ m}$와 더하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-063",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "내각의 합과 수선으로 삼각형 변의 길이 구하기",
    "category": "삼각비",
    "tags": [
      "특수각",
      "수선 보조선",
      "분모 유리화"
    ],
    "content": "그림과 같은 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 10\\text{ cm}$, $\\angle\\mathrm{B} = 75^\\circ$, $\\angle\\mathrm{C} = 60^\\circ$일 때, $\\overline{\\mathrm{BC}}$의 길이는? (5점)",
    "choices": [
      "$\\dfrac{10\\sqrt{6}}{3}\\text{ cm}$",
      "$5\\sqrt{2}\\text{ cm}$",
      "$\\dfrac{5\\sqrt{6}}{3}\\text{ cm}$",
      "$\\dfrac{5\\sqrt{3}}{3}\\text{ cm}$",
      "$\\sqrt{6}\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "삼각형의 세 내각의 크기의 합이 $180^\\circ$이므로\n$$\\angle\\mathrm{A} = 180^\\circ - (75^\\circ + 60^\\circ) = 45^\\circ$$\n꼭짓점 $\\mathrm{B}$에서 변 $\\mathrm{AC}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 직각삼각형 $\\mathrm{ABH}$에서\n$$\\overline{\\mathrm{BH}} = 10 \\sin 45^\\circ = 10 \\times \\dfrac{\\sqrt{2}}{2} = 5\\sqrt{2}\\text{ (cm)}$$\n직각삼각형 $\\mathrm{CBH}$에서 $\\angle\\mathrm{C} = 60^\\circ$이므로\n$$\\overline{\\mathrm{BC}} = \\dfrac{\\overline{\\mathrm{BH}}}{\\sin 60^\\circ} = \\dfrac{5\\sqrt{2}}{\\frac{\\sqrt{3}}{2}} = \\dfrac{10\\sqrt{2}}{\\sqrt{3}} = \\dfrac{10\\sqrt{6}}{3}\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "75°-60°에서 ∠A=45°를 찾고 60° 나눗셈과 분모 유리화까지 요구하는 심화 문항이다.",
    "primaryMethod": "$\\angle\\mathrm{A}=45^\\circ$를 먼저 구한 뒤 $\\mathrm{B}$에서 $\\overline{\\mathrm{AC}}$에 수선을 내려 두 직각삼각형을 푼다.",
    "decisiveStep": "$\\overline{\\mathrm{BC}} = \\frac{5\\sqrt{2}}{\\sin 60^\\circ} = \\frac{10\\sqrt{6}}{3}$으로 유리화하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-060",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "conceptClusterKey": "양쪽 관측 지점의 각도로 탑의 높이 구하기",
    "category": "삼각비",
    "tags": [
      "탑의 높이",
      "삼각형 내부 수선",
      "유리화"
    ],
    "content": "그림과 같이 $10\\text{ m}$ 떨어진 두 지점 $\\mathrm{B, C}$ 사이에 있는 탑의 밑 $\\mathrm{D}$에 대하여, $\\mathrm{B, C}$에서 탑의 꼭대기 $\\mathrm{A}$를 올려다본 각의 크기가 각각 $60^\\circ, 45^\\circ$일 때, 탑의 높이 $\\overline{\\mathrm{AD}}$는? (5점)",
    "choices": [
      "$5(3 - \\sqrt{3})\\text{ m}$",
      "$10(\\sqrt{3} - 1)\\text{ m}$",
      "$5\\sqrt{3}\\text{ m}$",
      "$10(3 - \\sqrt{3})\\text{ m}$",
      "$5(3 + \\sqrt{3})\\text{ m}$"
    ],
    "answer": "①",
    "solution": "탑의 높이 $\\overline{\\mathrm{AD}} = x\\text{ m}$라 하면\n$\\overline{\\mathrm{BD}} = \\dfrac{x}{\\tan 60^\\circ} = \\dfrac{x}{\\sqrt{3}}$, $\\overline{\\mathrm{CD}} = \\dfrac{x}{\\tan 45^\\circ} = x$이다.\n$\\overline{\\mathrm{BD}} + \\overline{\\mathrm{CD}} = 10$이므로\n$$\\dfrac{x}{\\sqrt{3}} + x = 10 \\implies \\dfrac{\\sqrt{3}+1}{\\sqrt{3}}x = 10$$\n따라서 $x = \\dfrac{10\\sqrt{3}}{\\sqrt{3}+1} = \\dfrac{10\\sqrt{3}(\\sqrt{3}-1)}{2} = 5(3 - \\sqrt{3})\\text{ (m)}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 관측점 사이 거리 10m로 바꾸어 유리화 계산을 수행하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{BD}} + \\overline{\\mathrm{CD}} = 10$을 $x$에 대한 식으로 세우고 분모를 유리화한다.",
    "decisiveStep": "$\\frac{10\\sqrt{3}}{\\sqrt{3}+1}$을 $5(3-\\sqrt{3})$으로 유리화하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q10-problem.svg",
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
    "conceptClusterKey": "둔각 이등변삼각형의 넓이 구하기",
    "category": "삼각비",
    "tags": [
      "이등변삼각형 넓이",
      "둔각 삼각비"
    ],
    "content": "그림과 같이 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 12\\text{ cm}$, $\\angle\\mathrm{B} = 15^\\circ$인 이등변삼각형 $\\mathrm{ABC}$의 넓이는? (5점)",
    "choices": [
      "$36\\sqrt{3}\\text{ cm}^2$",
      "$36\\sqrt{2}\\text{ cm}^2$",
      "$42\\text{ cm}^2$",
      "$36\\text{ cm}^2$",
      "$18\\sqrt{3}\\text{ cm}^2$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이므로 $\\angle\\mathrm{C} = \\angle\\mathrm{B} = 15^\\circ$이고,\n$$\\angle\\mathrm{A} = 180^\\circ - (15^\\circ + 15^\\circ) = 150^\\circ$$\n따라서 이등변삼각형 $\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2} \\times 12 \\times 12 \\times \\sin(180^\\circ - 150^\\circ) = 72 \\times \\sin 30^\\circ = 72 \\times \\dfrac{1}{2} = 36\\text{ (cm}^2\\text{)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑각을 15°로 바꾸어 꼭지각 150°의 둔각 삼각형 넓이 공식을 적용하게 했다.",
    "primaryMethod": "이등변삼각형의 꼭지각 $\\angle\\mathrm{A} = 150^\\circ$를 구하고 둔각 삼각형 넓이 공식을 적용한다.",
    "decisiveStep": "$\\angle\\mathrm{A}=150^\\circ$에 대해 $\\sin(180^\\circ-150^\\circ) = \\sin 30^\\circ$를 적용하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q11-problem.svg",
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
    "conceptClusterKey": "평행사변형과 변의 중점이 이루는 삼각형 넓이",
    "category": "삼각비",
    "tags": [
      "평행사변형 넓이",
      "중점",
      "둔각 삼각비"
    ],
    "content": "그림과 같은 평행사변형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{BC}}$의 중점을 $\\mathrm{M}$이라 하자. $\\overline{\\mathrm{AB}} = 6\\text{ cm}$, $\\overline{\\mathrm{AD}} = 10\\text{ cm}$, $\\angle\\mathrm{D} = 135^\\circ$일 때, $\\triangle\\mathrm{AMC}$의 넓이는? (4점)",
    "choices": [
      "$\\dfrac{15}{2}\\text{ cm}^2$",
      "$\\dfrac{15\\sqrt{2}}{2}\\text{ cm}^2$",
      "$15\\sqrt{2}\\text{ cm}^2$",
      "$15\\sqrt{3}\\text{ cm}^2$",
      "$30\\sqrt{2}\\text{ cm}^2$"
    ],
    "answer": "②",
    "solution": "평행사변형 $\\mathrm{ABCD}$에서 $\\angle\\mathrm{D} = 135^\\circ$이므로 넓이는\n$$\\square\\mathrm{ABCD} = 6 \\times 10 \\times \\sin(180^\\circ - 135^\\circ) = 60 \\times \\dfrac{\\sqrt{2}}{2} = 30\\sqrt{2}\\text{ (cm}^2\\text{)}$$\n$\\triangle\\mathrm{ABC} = \\dfrac{1}{2}\\square\\mathrm{ABCD}$이고, $\\mathrm{M}$이 $\\overline{\\mathrm{BC}}$의 중점이므로 $\\triangle\\mathrm{AMC} = \\dfrac{1}{2}\\triangle\\mathrm{ABC} = \\dfrac{1}{4}\\square\\mathrm{ABCD}$이다.\n따라서 $\\triangle\\mathrm{AMC}$의 넓이는 $\\dfrac{1}{4} \\times 30\\sqrt{2} = \\dfrac{15\\sqrt{2}}{2}\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각 135°와 변 6, 10으로 평행사변형의 1/4 넓이를 계산하게 했다.",
    "primaryMethod": "평행사변형의 넓이를 둔각 공식으로 구한 뒤 중점 성질로 $\\frac{1}{4}$배 한다.",
    "decisiveStep": "$\\triangle\\mathrm{AMC} = \\frac{1}{4}\\square\\mathrm{ABCD}$ 관계를 파악하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q12-problem.svg",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원과 현, 접선의 성질 진위 판별",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "접선의 성질"
    ],
    "content": "다음 원과 직선에 관한 설명 중 옳지 않은 것은? (4점)",
    "choices": [
      "한 원에서 중심으로부터 같은 거리에 있는 두 현의 길이는 같다.",
      "현의 수직이등분선은 그 원의 중심을 지난다.",
      "한 원에서 현의 길이가 $2$배가 되면 중심으로부터 그 현까지의 거리는 $\\dfrac{1}{2}$배가 된다.",
      "원 밖의 한 점에서 그 원에 그은 두 접선의 길이는 같다.",
      "원의 중심에서 현에 내린 수선은 그 현을 이등분한다."
    ],
    "answer": "③",
    "solution": "원의 중심에서 현에 내린 수선은 현을 이등분하고, 현의 수직이등분선은 원의 중심을 지난다.\n또한 한 원에서 중심으로부터 같은 거리에 있는 두 현의 길이는 같으며, 원 밖의 한 점에서 그 원에 그은 두 접선의 길이는 같다.\n그러나 한 원에서 현의 길이와 중심으로부터 그 현까지의 거리는 반비례하지 않으므로, 현의 길이가 $2$배가 된다고 해서 거리가 $\\dfrac{1}{2}$배가 되는 것은 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대표적인 오개념(현의 길이와 중심거리의 반비례)을 오답 선지로 배치했다.",
    "primaryMethod": "현의 수직이등분선, 등거리 현, 접선 길이 성질과 현-거리 비례 오개념을 구별한다.",
    "decisiveStep": "현의 길이가 중심으로부터의 거리에 반비례하지 않음을 판별하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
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
    "conceptClusterKey": "반지름과 중심거리로 현의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 현",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $13\\text{ cm}$인 원 $\\mathrm{O}$에서 중심 $\\mathrm{O}$로부터 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 할 때, $\\overline{\\mathrm{OM}} = 5\\text{ cm}$이다. $\\overline{\\mathrm{AB}} = x\\text{ cm}$라 할 때, $x$의 값은? (4점)",
    "choices": [
      "$26$",
      "$24$",
      "$20$",
      "$16$",
      "$12$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{OA}} = 13\\text{ cm}$, $\\overline{\\mathrm{OM}} = 5\\text{ cm}$이므로 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AM}} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ (cm)}$$\n원의 중심에서 현에 내린 수선은 그 현을 이등분하므로\n$$x = \\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = 2 \\times 12 = 24$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 주고 현의 길이를 묻는 역방향 문항으로 5-12-13 수를 활용했다.",
    "primaryMethod": "$\\triangle\\mathrm{OAM}$에서 반현 $\\overline{\\mathrm{AM}}=12$를 구한 뒤 $2$배하여 현의 길이를 구한다.",
    "decisiveStep": "반현 $12$를 $2$배하여 전체 현의 길이 $24$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q14-problem.svg",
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
    "conceptClusterKey": "중심에서 같은 거리에 있는 두 현과 이등변삼각형의 밑각",
    "category": "원의 성질",
    "tags": [
      "등거리 현",
      "이등변삼각형"
    ],
    "content": "다음 그림과 같이 원 $\\mathrm{O}$의 중심에서 두 현 $\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{AC}}$까지의 거리가 같고 $\\angle\\mathrm{A} = 48^\\circ$일 때, $\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{B}$의 크기는? (5점)",
    "choices": [
      "$48^\\circ$",
      "$60^\\circ$",
      "$64^\\circ$",
      "$66^\\circ$",
      "$68^\\circ$"
    ],
    "answer": "④",
    "solution": "한 원에서 중심으로부터 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이다.\n따라서 $\\triangle\\mathrm{ABC}$는 이등변삼각형이므로 $\\angle\\mathrm{B} = \\angle\\mathrm{C}$이다.\n$$\\angle\\mathrm{B} = \\dfrac{180^\\circ - 48^\\circ}{2} = \\dfrac{132^\\circ}{2} = 66^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭지각 ∠A=48°를 주고 밑각 ∠B를 구하도록 조건과 목표를 맞바꾸었다.",
    "primaryMethod": "등거리 현의 성질로 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}$임을 보이고 이등변삼각형 밑각을 구한다.",
    "decisiveStep": "$\\frac{180^\\circ - 48^\\circ}{2} = 66^\\circ$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q15-problem.svg",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "중심거리와 현의 길이 관계 증명 빈칸 추론",
    "category": "원의 성질",
    "tags": [
      "증명 빈칸",
      "삼각형 합동"
    ],
    "content": "그림과 같이 원 $\\mathrm{O}$의 중심에서 두 현 $\\overline{\\mathrm{AB}}$와 $\\overline{\\mathrm{CD}}$에 내린 수선의 발을 각각 $\\mathrm{M}$과 $\\mathrm{N}$이라 하자. 다음은 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이면 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$임을 보이는 과정이다.<br>두 직각삼각형 $\\mathrm{OAM}$과 $\\mathrm{OCN}$에서 $\\angle\\mathrm{OMA} = \\angle\\mathrm{ONC} = 90^\\circ$이고, $\\overline{\\mathrm{OA}}$와 $\\overline{\\mathrm{OC}}$는 원의 (㉮)이므로 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OC}}$, 가정에 의해 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이므로 $\\triangle\\mathrm{OAM} \\equiv \\triangle\\mathrm{OCN}$ ((㉯) 합동)이다.<br>따라서 $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{CN}}$이고, 원의 중심에서 현에 내린 수선은 그 현을 이등분하므로<br>$$\\overline{\\mathrm{AB}} = (㉰)\\overline{\\mathrm{AM}} = (㉰)\\overline{\\mathrm{CN}} = \\overline{\\mathrm{CD}}$$<br>빈칸 ㉮, ㉯, ㉰에 들어갈 알맞은 것끼리 짝지어진 것은? (4점)",
    "choices": [
      "㉮: 현, ㉯: $\\mathrm{RHS}$, ㉰: $2$",
      "㉮: 반지름, ㉯: $\\mathrm{RHS}$, ㉰: $\\dfrac{1}{2}$",
      "㉮: 반지름, ㉯: $\\mathrm{RHS}$, ㉰: $2$",
      "㉮: 반지름, ㉯: $\\mathrm{SAS}$, ㉰: $2$",
      "㉮: 지름, ㉯: $\\mathrm{ASA}$, ㉰: $\\dfrac{1}{2}$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{OA}}$와 $\\overline{\\mathrm{OC}}$는 원 $\\mathrm{O}$의 반지름이므로 길이가 같다. (㉮: 반지름)\n두 직각삼각형에서 빗변의 길이($\\overline{\\mathrm{OA}}=\\overline{\\mathrm{OC}}$)와 다른 한 변의 길이($\\overline{\\mathrm{OM}}=\\overline{\\mathrm{ON}}$)가 같으므로 $\\mathrm{RHS}$ 합동이다. (㉯: $\\mathrm{RHS}$)\n중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}}$이다. (㉰: $2$)",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본·유사1의 역명제(OM=ON → AB=CD) 증명 과정으로 재구성했다.",
    "primaryMethod": "역명제 증명 흐름에서 반지름 조건, $\\mathrm{RHS}$ 합동, 이등분 배수 $2$를 차례로 추론한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}}$의 계수 $2$와 $\\frac{1}{2}$을 구별하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "삼각형 내접원과 접선의 길이로 둘레 구하기",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "접선의 길이",
      "삼각형 둘레"
    ],
    "content": "그림에서 원 $\\mathrm{O}$는 $\\triangle\\mathrm{ABC}$의 내접원이다. 두 점 $D$, $E$는 각각 변 $AB$, $BC$ 위에 있고, 선분 $DE$는 점 $B$와 원 $O$ 사이에서 원 $O$에 접한다. $\\overline{\\mathrm{AB}} = 10\\text{ cm}$, $\\overline{\\mathrm{AC}} = 6\\text{ cm}$, $\\overline{\\mathrm{BC}} = 8\\text{ cm}$일 때, $\\triangle\\mathrm{BED}$의 둘레의 길이는? (5점)",
    "choices": [
      "$10\\text{ cm}$",
      "$12\\text{ cm}$",
      "$14\\text{ cm}$",
      "$16\\text{ cm}$",
      "$18\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "원 $\\mathrm{O}$와 $\\overline{\\mathrm{AB}}, \\overline{\\mathrm{BC}}, \\overline{\\mathrm{CA}}$의 접점을 각각 $\\mathrm{P, Q, R}$이라 하고 $\\overline{\\mathrm{BP}} = \\overline{\\mathrm{BQ}} = x\\text{ cm}$라 하자.\n원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{AP}} = \\overline{\\mathrm{AR}} = (10 - x)\\text{ cm}$, $\\overline{\\mathrm{CQ}} = \\overline{\\mathrm{CR}} = (8 - x)\\text{ cm}$이다.\n$\\overline{\\mathrm{AC}} = \\overline{\\mathrm{AR}} + \\overline{\\mathrm{CR}} = 6$이므로\n$$(10 - x) + (8 - x) = 6 \\implies 18 - 2x = 6 \\implies 2x = 12$$\n선분 $DE$와 원의 접점을 $T$라 하면 $DT=DP$, $ET=EQ$이다.\n따라서 $\\triangle BED$의 둘레의 길이는\n$$BD+DE+EB=(BD+DP)+(EQ+EB)=BP+BQ=2x=12\\text{ cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6-8-10 삼각형 세 변을 사용해 ΔBED의 둘레가 12cm가 되도록 수치를 교체했다.",
    "primaryMethod": "접선의 길이 성질을 이용해 $\\triangle\\mathrm{BED}$의 둘레가 $2\\overline{\\mathrm{BP}}$와 같음을 이용한다.",
    "decisiveStep": "$\\overline{\\mathrm{BP}} + \\overline{\\mathrm{BQ}} = \\overline{\\mathrm{AB}} + \\overline{\\mathrm{BC}} - \\overline{\\mathrm{AC}} = 12$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q17-problem.svg",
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
    "conceptClusterKey": "두 접선의 접점을 잇는 현의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "두 접선",
      "피타고라스 정리",
      "직각삼각형 넓이"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{PA}}, \\overline{\\mathrm{PB}}$는 원 $\\mathrm{O}$의 접선이고 두 점 $\\mathrm{A, B}$는 접점이다. $\\overline{\\mathrm{PA}} = 15\\text{ cm}$, $\\overline{\\mathrm{OA}} = 8\\text{ cm}$일 때, $\\overline{\\mathrm{AB}}$의 길이는? (5점)",
    "choices": [
      "$12\\text{ cm}$",
      "$14\\text{ cm}$",
      "$\\dfrac{240}{17}\\text{ cm}$",
      "$\\dfrac{255}{17}\\text{ cm}$",
      "$16\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "접선과 반지름은 접점에서 수직이므로 $\\angle\\mathrm{OAP} = 90^\\circ$이다.\n직각삼각형 $\\mathrm{OAP}$에서 $\\overline{\\mathrm{OP}} = \\sqrt{15^2 + 8^2} = \\sqrt{289} = 17\\text{ (cm)}$이다.\n$\\overline{\\mathrm{OP}}$와 $\\overline{\\mathrm{AB}}$의 교점을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{OP}} \\perp \\overline{\\mathrm{AB}}$이고 $\\overline{\\mathrm{AH}} = \\overline{\\mathrm{BH}}$이다.\n$\\triangle\\mathrm{OAP}$의 넓이를 두 가지로 나타내면 $\\dfrac{1}{2} \\times 15 \\times 8 = \\dfrac{1}{2} \\times 17 \\times \\overline{\\mathrm{AH}}$이므로 $\\overline{\\mathrm{AH}} = \\dfrac{120}{17}\\text{ cm}$이다.\n따라서 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AH}} = \\dfrac{240}{17}\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형으로 빗변 17과 소공식을 이용해 현 AB의 길이를 구하게 했다.",
    "primaryMethod": "$\\triangle\\mathrm{OAP}$에서 $\\overline{\\mathrm{OP}}=17$을 구한 뒤 넓이 등식(소공식)으로 $\\overline{\\mathrm{AH}}$를 구하고 $2$배한다.",
    "decisiveStep": "$\\overline{\\mathrm{AH}} = \\frac{120}{17}$을 구한 뒤 $2$배하여 $\\overline{\\mathrm{AB}} = \\frac{240}{17}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "서술형 1",
    "sourceOrdinal": 19,
    "points": 7.0,
    "score": 7.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 직각삼각형 교점에서 내린 수선의 길이",
    "category": "삼각비",
    "tags": [
      "서술형",
      "두 직각삼각형 교점",
      "유리화"
    ],
    "content": "【서술형 1】 다음 그림과 같이 $\\angle\\mathrm{ABC} = \\angle\\mathrm{BCD} = 90^\\circ$인 두 직각삼각형 $\\mathrm{ABC}$와 $\\mathrm{DBC}$에서 $\\angle\\mathrm{ACB} = 45^\\circ$, $\\angle\\mathrm{BDC} = 60^\\circ$, $\\overline{\\mathrm{CD}} = 12$이고, $\\overline{\\mathrm{AC}}$와 $\\overline{\\mathrm{BD}}$의 교점 $\\mathrm{E}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $\\overline{\\mathrm{EH}}$의 길이를 삼각비를 이용하여 구하여라. (7점)",
    "choices": [],
    "answer": "$18 - 6\\sqrt{3}$",
    "solution": "직각삼각형 $\\mathrm{DBC}$에서 $\\angle\\mathrm{BCD} = 90^\\circ$, $\\angle\\mathrm{BDC} = 60^\\circ$, $\\overline{\\mathrm{CD}} = 12$이므로\n$$\\overline{\\mathrm{BC}} = 12 \\tan 60^\\circ = 12\\sqrt{3}, \\quad \\angle\\mathrm{DBC} = 30^\\circ$$\n$\\overline{\\mathrm{EH}} = x$라 하면,\n직각삼각형 $\\mathrm{EBH}$에서 $\\angle\\mathrm{EBH} = 30^\\circ$이므로 $\\overline{\\mathrm{BH}} = \\dfrac{x}{\\tan 30^\\circ} = \\sqrt{3}x$이고,\n직각삼각형 $\\mathrm{ECH}$에서 $\\angle\\mathrm{ECH} = 45^\\circ$이므로 $\\overline{\\mathrm{CH}} = \\dfrac{x}{\\tan 45^\\circ} = x$이다.\n$\\overline{\\mathrm{BH}} + \\overline{\\mathrm{CH}} = \\overline{\\mathrm{BC}}$이므로\n$$\\sqrt{3}x + x = 12\\sqrt{3} \\implies (\\sqrt{3} + 1)x = 12\\sqrt{3}$$\n따라서 $x = \\dfrac{12\\sqrt{3}}{\\sqrt{3}+1} = \\dfrac{12\\sqrt{3}(\\sqrt{3}-1)}{2} = 6(3 - \\sqrt{3}) = 18 - 6\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "CD=12로 변경해 BC=12√3을 구하고 연립방정식과 유리화로 EH를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}} = 12\\sqrt{3}$을 먼저 구한 뒤 $\\overline{\\mathrm{EH}}=x$로 놓고 $\\overline{\\mathrm{BH}}+\\overline{\\mathrm{CH}}=\\overline{\\mathrm{BC}}$ 방정식을 푼다.",
    "decisiveStep": "$(\\sqrt{3}+1)x = 12\\sqrt{3}$을 유리화해 $18 - 6\\sqrt{3}$을 얻는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "서술형 2",
    "sourceOrdinal": 20,
    "points": 7.0,
    "score": 7.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "수선을 내려 삼각형의 한 변 길이 구하기",
    "category": "삼각비",
    "tags": [
      "서술형",
      "수선 보조선",
      "피타고라스 정리"
    ],
    "content": "【서술형 2】 다음 그림과 같이 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 6\\text{ cm}$, $\\overline{\\mathrm{BC}} = 10\\text{ cm}$, $\\angle\\mathrm{B} = 60^\\circ$일 때, $\\overline{\\mathrm{AC}}$의 길이를 구하시오. (7점)",
    "choices": [],
    "answer": "$2\\sqrt{19}\\text{ cm}$",
    "solution": "꼭짓점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 하자.\n직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{B} = 60^\\circ$, $\\overline{\\mathrm{AB}} = 6\\text{ cm}$이므로\n$$\\overline{\\mathrm{BH}} = 6 \\cos 60^\\circ = 6 \\times \\dfrac{1}{2} = 3\\text{ (cm)}, \\quad \\overline{\\mathrm{AH}} = 6 \\sin 60^\\circ = 6 \\times \\dfrac{\\sqrt{3}}{2} = 3\\sqrt{3}\\text{ (cm)}$$\n따라서 $\\overline{\\mathrm{CH}} = \\overline{\\mathrm{BC}} - \\overline{\\mathrm{BH}} = 10 - 3 = 7\\text{ (cm)}$이다.\n직각삼각형 $\\mathrm{ACH}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AC}} = \\sqrt{(3\\sqrt{3})^2 + 7^2} = \\sqrt{27 + 49} = \\sqrt{76} = 2\\sqrt{19}\\text{ (cm)}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도를 60°로, BC를 정수 10cm로 바꾸어 수선과 피타고라스 정리를 적용하게 했다.",
    "primaryMethod": "점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 수선 $\\overline{\\mathrm{AH}}$를 내려 $\\overline{\\mathrm{BH}}, \\overline{\\mathrm{AH}}$를 구한 뒤 피타고라스 정리를 쓴다.",
    "decisiveStep": "$\\overline{\\mathrm{CH}} = 10 - 3 = 7$을 구해 $\\sqrt{27 + 49} = 2\\sqrt{19}$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형 3",
    "sourceOrdinal": 21,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직각삼각형 내접원의 반지름과 넓이",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "직각삼각형 내접원",
      "원의 넓이"
    ],
    "content": "【서술형 3】 다음 그림에서 원 $\\mathrm{O}$는 $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 내접원이고, 세 점 $\\mathrm{D, E, F}$는 각각 변 $\\mathrm{AB, BC, CA}$ 위의 접점이다. $\\overline{\\mathrm{BE}} = 5\\text{ cm}$, $\\overline{\\mathrm{CE}} = 12\\text{ cm}$일 때, $\\triangle\\mathrm{ABC}$의 내접원의 넓이를 구하여라. (6점)",
    "choices": [],
    "answer": "$9\\pi\\text{ cm}^2$",
    "solution": "내접원 $\\mathrm{O}$의 반지름의 길이를 $r\\text{ cm}$라 하자.\n$\\angle\\mathrm{A} = 90^\\circ$이고 $\\mathrm{OD} \\perp \\mathrm{AB}$, $\\mathrm{OF} \\perp \\mathrm{AC}$이므로 사각형 $\\mathrm{ADOF}$는 한 변의 길이가 $r\\text{ cm}$인 정사각형이다. 즉 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AF}} = r\\text{ cm}$이다.\n원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BE}} = 5\\text{ cm}$, $\\overline{\\mathrm{CF}} = \\overline{\\mathrm{CE}} = 12\\text{ cm}$이고 $\\overline{\\mathrm{BC}} = 5 + 12 = 17\\text{ cm}$이다.\n직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해\n$$(r + 5)^2 + (r + 12)^2 = 17^2 \\implies 2r^2 + 34r + 169 = 289$$\n$$2r^2 + 34r - 120 = 0 \\implies r^2 + 17r - 60 = 0 \\implies (r + 20)(r - 3) = 0$$\n$r > 0$이므로 $r = 3\\text{ cm}$이다.\n따라서 내접원의 넓이는 $\\pi \\times 3^2 = 9\\pi\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형에 대응하는 BE=5, CE=12로 바꾸어 반지름 r=3을 구하게 했다.",
    "primaryMethod": "정사각형 $\\mathrm{ADOF}$와 접선의 길이 성질로 세 변을 $r+5, r+12, 17$로 나타낸 뒤 피타고라스 정리를 세운다.",
    "decisiveStep": "$r^2 + 17r - 60 = 0$에서 $r = 3$을 구해 넓이 $9\\pi$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/22_연향중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
