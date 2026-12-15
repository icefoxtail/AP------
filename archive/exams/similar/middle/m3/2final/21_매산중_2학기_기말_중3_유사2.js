window.examTitle = "21_매산중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2021 매산중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "21_매산중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/21_매산중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "ans_seq": [
    4,
    2,
    4,
    1,
    3,
    3,
    5,
    2,
    3,
    5,
    1,
    2,
    1,
    4,
    3,
    2,
    4,
    1,
    5,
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "원주각과 중심각"
    ],
    "content": "그림과 같이 원 $O$ 위의 세 점 $A$, $B$, $P$에 대하여 점 $P$가 작은 호 $AB$ 위에 있고, 작은 호 $AB$에 대한 중심각 $\\angle AOB = 148^\\circ$일 때, 원주각 $\\angle APB$의 크기는? [3점]",
    "choices": [
      "$74^\\circ$",
      "$96^\\circ$",
      "$102^\\circ$",
      "$106^\\circ$",
      "$112^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\angle APB$는 큰 호 $AB$에 대한 원주각입니다.\n작은 호 $AB$에 대한 중심각이 $148^\\circ$이므로 큰 호 $AB$에 대한 중심각의 크기는\n$$360^\\circ - 148^\\circ = 212^\\circ$$\n입니다. 원주각의 크기는 같은 호에 대한 중심각의 크기의 $\\dfrac{1}{2}$이므로\n$$\\angle APB = \\dfrac{1}{2} \\times 212^\\circ = 106^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_매산중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "작은 호 중심각에서 큰 호의 둔각 원주각을 구하는 문항",
    "primaryMethod": "큰 호 중심각 360°-148°=212°의 절반인 106°를 구한다.",
    "decisiveStep": "∠APB = (360° - 148°)/2 = 106°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_매산중_2학기_기말_중3_유사2/q01-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_MS_2F_U2_01"
    },
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "호의 길이와 원주각"
    ],
    "content": "원 $O$에서 길이가 $10\\text{ cm}$인 호 $AB$에 대한 원주각의 크기가 $45^\\circ$일 때, 길이가 $16\\text{ cm}$인 호 $CD$에 대한 원주각의 크기는? [4점]",
    "choices": [
      "$60^\\circ$",
      "$72^\\circ$",
      "$75^\\circ$",
      "$80^\\circ$",
      "$90^\\circ$"
    ],
    "answer": "②",
    "solution": "한 원에서 호의 길이는 그 호에 대한 원주각의 크기에 정비례합니다.\n호 $CD$에 대한 원주각의 크기를 $x^\\circ$라 하면\n$$10 : 16 = 45^\\circ : x^\\circ \\implies 10x = 720 \\implies x = 72$$\n입니다. 따라서 구하는 원주각의 크기는 $72^\\circ$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 호의 길이 비를 이용해 원주각의 크기를 역산하는 문항",
    "primaryMethod": "호의 길이와 원주각의 정비례 식 10:16 = 45:x에서 x=72°를 구한다.",
    "decisiveStep": "10 : 16 = 45° : x => x = 72°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_MS_2F_U2_02"
    },
    "rpmPrimaryRecordId": "M3-RPM-074",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "원에 내접하는 사각형"
    ],
    "content": "그림과 같이 사각형 $ABCD$가 원 $O$에 내접하고 $\\angle BAC = 46^\\circ$, $\\angle ACB = 38^\\circ$일 때, $\\angle ADC$의 크기는? [4점]",
    "choices": [
      "$74^\\circ$",
      "$78^\\circ$",
      "$82^\\circ$",
      "$84^\\circ$",
      "$96^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\triangle ABC$에서 세 내각의 크기의 합은 $180^\\circ$이므로\n$$\\angle ABC = 180^\\circ - (46^\\circ + 38^\\circ) = 96^\\circ$$\n입니다. 사각형 $ABCD$가 원 $O$에 내접하므로 마주 보는 두 대각의 크기의 합은 $180^\\circ$입니다. 따라서\n$$\\angle ADC = 180^\\circ - \\angle ABC = 180^\\circ - 96^\\circ = 84^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_매산중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접 사각형의 한 삼각형 내각으로부터 대각의 크기를 역산하는 문항",
    "primaryMethod": "∠ABC=96°를 먼저 구하고 내접 사각형 대각 합 180°에서 ∠ADC=84°를 구한다.",
    "decisiveStep": "∠ABC = 96° => ∠ADC = 180° - 96° = 84°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_매산중_2학기_기말_중3_유사2/q03-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_MS_2F_U2_03"
    },
    "rpmPrimaryRecordId": "M3-RPM-077",
    "problemTypeKey": null,
    "templateKey": null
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "길이가 같은 호와 원주각",
      "삼각형의 외각"
    ],
    "content": "그림과 같이 원 $O$에서 두 현 $AC$와 $BD$가 점 $P$에서 만나고 $\\overset{\\frown}{AB} = \\overset{\\frown}{CD}$이다. $\\angle APB = 54^\\circ$일 때, $\\angle ACB$의 크기는? [4점]",
    "choices": [
      "$27^\\circ$",
      "$29^\\circ$",
      "$36^\\circ$",
      "$45^\\circ$",
      "$54^\\circ$"
    ],
    "answer": "①",
    "solution": "한 원에서 길이가 같은 호에 대한 원주각의 크기는 같으므로 $\\overset{\\frown}{AB} = \\overset{\\frown}{CD}$에서\n$$\\angle ACB = \\angle DBC = x$$\n라 할 수 있습니다. $\\triangle PBC$에서 $\\angle APB$는 외각이므로\n$$\\angle APB = \\angle ACB + \\angle DBC = x + x = 2x$$\n입니다. $2x = 54^\\circ$이므로 $\\angle ACB = x = 27^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_매산중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 현의 교각이 주어질 때 같은 호에 대한 원주각과 삼각형의 외각 성질로 원주각을 역산하는 2015 개정 준수 문항",
    "primaryMethod": "∠ACB=∠DBC=x로 두고 △PBC의 외각 2x=54°에서 x=27°를 구한다.",
    "decisiveStep": "2x = 54° => ∠ACB = 27°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_매산중_2학기_기말_중3_유사2/q04-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_MS_2F_U2_04"
    },
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "호의 길이의 비",
      "원주각"
    ],
    "content": "원에 내접하는 $\\triangle ABC$에서 $\\overset{\\frown}{AB} : \\overset{\\frown}{BC} : \\overset{\\frown}{CA} = 4 : 5 : 3$일 때, $\\angle A - \\angle C$의 크기는? [4점]",
    "choices": [
      "$10^\\circ$",
      "$12^\\circ$",
      "$15^\\circ$",
      "$18^\\circ$",
      "$20^\\circ$"
    ],
    "answer": "③",
    "solution": "원 전체의 호에 대한 원주각의 합은 $180^\\circ$이고, 원주각의 크기는 호의 길이에 정비례하므로\n$$\\angle A = 180^\\circ \\times \\dfrac{5}{4 + 5 + 3} = 180^\\circ \\times \\dfrac{5}{12} = 75^\\circ$$\n$$\\angle C = 180^\\circ \\times \\dfrac{4}{4 + 5 + 3} = 180^\\circ \\times \\dfrac{4}{12} = 60^\\circ$$\n입니다. 따라서 $\\angle A - \\angle C = 75^\\circ - 60^\\circ = 15^\\circ$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 호의 길이 비로 내접 삼각형의 두 각의 차를 구하는 문항",
    "primaryMethod": "전체 원주각 합 180°를 4:5:3으로 비례배분해 ∠A=75°, ∠C=60°의 차 15°를 구한다.",
    "decisiveStep": "75° - 60° = 15°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_MS_2F_U2_05"
    },
    "rpmPrimaryRecordId": "M3-RPM-074",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "접선과 현이 이루는 각",
      "원에 내접하는 사각형"
    ],
    "content": "그림과 같이 사각형 $ABCD$가 원 $O$에 내접하고, 직선 $AT$는 점 $A$에서의 접선이다(접점 $A$ 기준 $T$는 $D$쪽에 놓여 $\\angle TAD$ 내부에 호 $AD$가 포함된다). $\\angle TAD = 52^\\circ$, $\\angle ADB = 43^\\circ$일 때, $\\angle BCD$의 크기는? [4점]",
    "choices": [
      "$85^\\circ$",
      "$92^\\circ$",
      "$95^\\circ$",
      "$98^\\circ$",
      "$105^\\circ$"
    ],
    "answer": "③",
    "solution": "접선 $AT$와 현 $AD$가 이루는 각 $\\angle TAD = 52^\\circ$이므로 접선과 현이 이루는 각의 성질에 의해 $\\angle ABD = 52^\\circ$입니다.\n$\\triangle ABD$에서 $\\angle ADB = 43^\\circ$이므로\n$$\\angle BAD = 180^\\circ - (52^\\circ + 43^\\circ) = 85^\\circ$$\n입니다. 사각형 $ABCD$는 원 $O$에 내접하므로 마주 보는 두 내각의 합은 $180^\\circ$입니다. 따라서\n$$\\angle BCD = 180^\\circ - \\angle BAD = 180^\\circ - 85^\\circ = 95^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_매산중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 현의 각으로부터 내접 사각형의 대각을 구하는 역할 전환 문항",
    "primaryMethod": "∠ABD=52°로부터 ∠BAD=85°를 구하고 보각 ∠BCD=95°를 구한다.",
    "decisiveStep": "∠BAD = 85° => ∠BCD = 180° - 85° = 95°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_매산중_2학기_기말_중3_유사2/q06-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_MS_2F_U2_06"
    },
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "두 접선",
      "중심각과 원주각"
    ],
    "content": "그림과 같이 원 밖의 점 $T$에서 원 $O$에 그은 두 접선의 접점을 각각 $A$, $B$라 하고, 큰 호 $AB$ 위의 점 $C$에 대하여 $\\angle ACB = 68^\\circ$일 때, $\\angle ATB$의 크기는? [4점]",
    "choices": [
      "$68^\\circ$",
      "$56^\\circ$",
      "$48^\\circ$",
      "$46^\\circ$",
      "$44^\\circ$"
    ],
    "answer": "⑤",
    "solution": "원주각 $\\angle ACB = 68^\\circ$가 바라보는 작은 호 $AB$에 대한 중심각의 크기는\n$$\\angle AOB = 2\\angle ACB = 2 \\times 68^\\circ = 136^\\circ$$\n입니다. 원의 중심 $O$와 접점 $A$, $B$를 이으면 $\\angle OAT = \\angle OBT = 90^\\circ$이므로 사각형 $OATB$에서\n$$\\angle ATB = 180^\\circ - \\angle AOB = 180^\\circ - 136^\\circ = 44^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_매산중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각이 주어졌을 때 두 접선이 이루는 각을 역산하는 문항",
    "primaryMethod": "중심각 ∠AOB=136°를 구하고 180°에서 빼서 ∠ATB=44°를 구한다.",
    "decisiveStep": "∠ATB = 180° - 2×68° = 44°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_매산중_2학기_기말_중3_유사2/q07-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_MS_2F_U2_07"
    },
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "지름에 대한 원주각",
      "접선과 현이 이루는 각"
    ],
    "content": "그림과 같이 원 $O$의 지름 $\\overline{AB}$의 연장선 위의 점 $P$($B$가 $A$와 $P$ 사이에 있음)에서 원 $O$에 그은 접선의 접점을 $C$라 하자. $\\angle APC = 26^\\circ$일 때, $\\angle BAC$의 크기는? [4점]",
    "choices": [
      "$26^\\circ$",
      "$32^\\circ$",
      "$34^\\circ$",
      "$38^\\circ$",
      "$64^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\angle BAC = x$라 하자. $\\overline{AB}$가 원 $O$의 지름이므로 지름에 대한 원주각 $\\angle ACB = 90^\\circ$이고, 직각삼각형 $ABC$에서 $\\angle ABC = 90^\\circ - x$입니다.\n따라서 $\\angle CBP = 180^\\circ - (90^\\circ - x) = 90^\\circ + x$입니다.\n한편 접선 $PC$와 현 $BC$가 이루는 각의 크기는 호 $BC$에 대한 원주각의 크기와 같으므로 $\\angle PCB = \\angle BAC = x$입니다.\n$\\triangle PBC$에서 세 내각의 크기의 합은 $180^\\circ$이므로\n$$26^\\circ + x + (90^\\circ + x) = 180^\\circ \\implies 2x = 64^\\circ \\implies x = 32^\\circ$$\n입니다. 따라서 $\\angle BAC = 32^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_매산중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외부 접선과 지름 연장선이 이루는 각이 주어졌을 때 원주각 ∠BAC를 구하는 문항",
    "primaryMethod": "∠BAC=x로 두고 △PBC의 내각 합 26°+x+(90°+x)=180°를 풀어 x=32°를 구한다.",
    "decisiveStep": "2x + 116° = 180° => ∠BAC = 32°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_매산중_2학기_기말_중3_유사2/q08-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_MS_2F_U2_08"
    },
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "삼각형의 내접원",
      "원주각"
    ],
    "content": "그림과 같이 원 $O$는 $\\triangle ABC$의 내접원인 동시에 $\\triangle DEF$의 외접원이다(세 접점 $D$, $E$, $F$는 각각 변 $BC$, $CA$, $AB$ 위에 있다). $\\angle A = 54^\\circ$, $\\angle DEF = 62^\\circ$일 때, $\\angle ACB$의 크기는? [4점]",
    "choices": [
      "$56^\\circ$",
      "$62^\\circ$",
      "$70^\\circ$",
      "$76^\\circ$",
      "$82^\\circ$"
    ],
    "answer": "③",
    "solution": "원 $O$에 내접하는 $\\triangle DEF$에서 $\\angle DEF = 62^\\circ$이므로 호 $DF$에 대한 중심각의 크기는\n$$\\angle DOF = 2 \\times 62^\\circ = 124^\\circ$$\n입니다. $\\overline{OD} \\perp \\overline{BC}$, $\\overline{OF} \\perp \\overline{AB}$이므로 사각형 $DBFO$에서\n$$\\angle ABC = 180^\\circ - 124^\\circ = 56^\\circ$$\n입니다. 따라서 $\\triangle ABC$에서 $\\angle A = 54^\\circ$이므로\n$$\\angle ACB = 180^\\circ - (54^\\circ + 56^\\circ) = 70^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_매산중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접원의 접점 삼각형 원주각과 한 내각으로부터 다른 내각을 구하는 문항",
    "primaryMethod": "∠DOF=124°에서 ∠ABC=56°를 구하고 삼각형 내각 합으로 ∠ACB=70°를 구한다.",
    "decisiveStep": "∠ABC = 56° => ∠ACB = 180° - 54° - 56° = 70°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_매산중_2학기_기말_중3_유사2/q09-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_MS_2F_U2_09"
    },
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "길이가 같은 호",
      "원주각과 삼각형의 외각"
    ],
    "content": "그림과 같이 원 $O$ 위의 네 점 $A$, $B$, $C$, $D$($A, B, C, D$ 순)에 대하여 $\\overset{\\frown}{AB} = \\overset{\\frown}{AD} = \\overset{\\frown}{CD}$이고, 두 현 $AB$, $DC$의 연장선이 원 밖의 점 $P$에서 만난다. 이때 두 직선 위의 점은 각각 $P,B,A$ 순, $P,C,D$ 순으로 놓여 있다. $\\angle BPC = 24^\\circ$일 때, 호 $BC$에 대한 원주각 $\\angle BDC$의 크기는? [5점]",
    "choices": [
      "$51^\\circ$",
      "$42^\\circ$",
      "$36^\\circ$",
      "$30^\\circ$",
      "$27^\\circ$"
    ],
    "answer": "⑤",
    "solution": "호 $BC$에 대한 원주각 $\\angle BDC = x$라 하고, 길이가 같은 세 호 $AB$, $AD$, $CD$ 각각에 대한 원주각의 크기를 $y$라 하자.\n원 전체에 대한 원주각의 크기의 합은 $180^\\circ$이므로\n$$3y + x = 180^\\circ$$\n입니다. 한편 $\\triangle PBD$에서 $\\overline{PB}$의 연장선 위에 점 $A$가 있으므로 외각 $\\angle ABD$에 대하여\n$$\\angle ABD = \\angle BPD + \\angle BDP$$\n입니다. $\\angle ABD$는 호 $AD$에 대한 원주각이므로 $y = 24^\\circ + x$입니다.\n이를 $3y + x = 180^\\circ$에 대입하면 $3(24^\\circ + x) + x = 180^\\circ$, 즉 $4x = 108^\\circ$이므로 $\\angle BDC = x = 27^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_매산중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각과 삼각형의 외각 성질만으로 연립방정식을 세워 원주각을 구하는 2015 개정 준수 심화 문항",
    "primaryMethod": "3y+x=180°와 △PBD 외각 y=24°+x를 연립해 x=27°를 구한다.",
    "decisiveStep": "3(24° + x) + x = 180° => x = 27°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONVERGENT",
    "image": "assets/images/21_매산중_2학기_기말_중3_유사2/q10-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_MS_2F_U2_10"
    },
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "호의 길이와 원주각",
      "삼각형의 외각"
    ],
    "content": "그림과 같이 원 $O$에서 호 $AB$의 길이는 원의 둘레의 길이의 $\\dfrac{1}{6}$이고, $\\overset{\\frown}{AB} : \\overset{\\frown}{CD} = 3 : 5$이다. 두 현 $AC$와 $BD$가 원 안의 점 $P$에서 만날 때, $\\angle APB$의 크기는? [4점]",
    "choices": [
      "$80^\\circ$",
      "$84^\\circ$",
      "$90^\\circ$",
      "$96^\\circ$",
      "$100^\\circ$"
    ],
    "answer": "①",
    "solution": "원 전체에 대한 원주각의 크기는 $180^\\circ$이고 호 $AB$의 길이가 원둘레의 $\\dfrac{1}{6}$이므로, 호 $AB$에 대한 원주각의 크기는\n$$\\angle ACB = 180^\\circ \\times \\dfrac{1}{6} = 30^\\circ$$\n입니다. 한 원에서 원주각의 크기는 호의 길이에 정비례하므로 $\\overset{\\frown}{AB} : \\overset{\\frown}{CD} = 3 : 5$에서 호 $CD$에 대한 원주각의 크기는\n$$\\angle DBC = 30^\\circ \\times \\dfrac{5}{3} = 50^\\circ$$\n입니다. $\\triangle PBC$에서 $\\angle APB$는 외각이므로\n$$\\angle APB = \\angle ACB + \\angle DBC = 30^\\circ + 50^\\circ = 80^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_매산중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원둘레 비율과 호의 비, 삼각형 외각만으로 교각을 구하는 2015 개정 준수 문항",
    "primaryMethod": "원주각 ∠ACB=30°, ∠DBC=50°를 구하고 △PBC 외각 ∠APB=80°를 구한다.",
    "decisiveStep": "∠APB = 30° + 50° = 80°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_매산중_2학기_기말_중3_유사2/q11-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_MS_2F_U2_11"
    },
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값",
    "tags": [
      "최빈값"
    ],
    "content": "다음 표는 어느 학급 학생 $25$명이 방과 후에 가장 즐겨 하는 활동을 조사하여 나타낸 것이다. 이 자료의 최빈값은? [3점]<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th style=\"padding:2px 4px\">활동</th><th style=\"padding:2px 4px\">독서</th><th style=\"padding:2px 4px\">운동</th><th style=\"padding:2px 4px\">음악 감상</th><th style=\"padding:2px 4px\">게임</th><th style=\"padding:2px 4px\">그림 그리기</th></tr><tr><td style=\"padding:2px 4px\">학생 수(명)</td><td style=\"padding:2px 4px\">$4$</td><td style=\"padding:2px 4px\">$9$</td><td style=\"padding:2px 4px\">$6$</td><td style=\"padding:2px 4px\">$4$</td><td style=\"padding:2px 4px\">$2$</td></tr></table>",
    "choices": [
      "독서",
      "운동",
      "음악 감상",
      "게임",
      "그림 그리기"
    ],
    "answer": "②",
    "solution": "최빈값은 자료에서 가장 많이 나타나는 값(도수가 가장 큰 항목)입니다.\n도수가 $9$명으로 가장 큰 활동은 '운동'이므로 이 자료의 최빈값은 운동입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "범주형 도수분포표에서 최빈값을 찾는 문항",
    "primaryMethod": "가장 도수가 큰 9명의 항목인 '운동'을 고른다.",
    "decisiveStep": "최빈값: 운동 (9명)",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_MS_2F_U2_12"
    },
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
    "templateKey": null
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값",
    "tags": [
      "도수분포표의 평균",
      "중앙값"
    ],
    "content": "다음 표는 학생 $10$명의 수학 수행평가 점수($10$점 만점)를 조사하여 나타낸 것이다. 점수의 평균이 $8.1$점일 때, 이 자료의 중앙값은? [4점]<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th style=\"padding:2px 4px\">점수(점)</th><th style=\"padding:2px 4px\">$6$</th><th style=\"padding:2px 4px\">$7$</th><th style=\"padding:2px 4px\">$8$</th><th style=\"padding:2px 4px\">$9$</th><th style=\"padding:2px 4px\">$10$</th><th style=\"padding:2px 4px\">합계</th></tr><tr><td style=\"padding:2px 4px\">학생 수(명)</td><td style=\"padding:2px 4px\">$x$</td><td style=\"padding:2px 4px\">$2$</td><td style=\"padding:2px 4px\">$3$</td><td style=\"padding:2px 4px\">$y$</td><td style=\"padding:2px 4px\">$1$</td><td style=\"padding:2px 4px\">$10$</td></tr></table>",
    "choices": [
      "$8$점",
      "$8.5$점",
      "$9$점",
      "$9.5$점",
      "$10$점"
    ],
    "answer": "①",
    "solution": "전체 학생 수가 $10$명이므로\n$$x + 2 + 3 + y + 1 = 10 \\implies x + y = 4$$\n입니다. 평균이 $8.1$점이므로 총점은 $8.1 \\times 10 = 81$점입니다.\n$$6x + 7 \\times 2 + 8 \\times 3 + 9y + 10 \\times 1 = 81 \\implies 6x + 9y = 33$$\n양변을 $3$으로 나누면 $2x + 3y = 11$입니다. 여기에 $2x + 2y = 8$을 빼면 $y = 3$이고 $x = 1$입니다.\n자료를 작은 점수부터 나열할 때 $10$개 자료의 중앙값은 $5$번째 값과 $6$번째 값의 평균이며, $6$점 $1$명, $7$점 $2$명 다음 $8$점이 $3$명이므로 $5$번째와 $6$번째 값은 모두 $8$점입니다. 따라서 중앙값은 $8$점입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균 조건으로 미지수 도수를 구한 뒤 중앙값을 구하는 문항",
    "primaryMethod": "x+y=4와 2x+3y=11을 연립해 x=1, y=3을 구하고 5,6번째 값 8점으로 중앙값 8점을 구한다.",
    "decisiveStep": "x=1, y=3 => 중앙값 = 8점",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_MS_2F_U2_13"
    },
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값",
    "tags": [
      "도수 표 해석",
      "중앙값과 최빈값 비교"
    ],
    "content": "다음 표는 세 학생 $A$, $B$, $C$가 다트를 각각 $9$회 던져서 얻은 점수의 횟수를 조사하여 나타낸 것이다. 이 자료에 대한 설명 중 옳은 것은? [4점]<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th style=\"padding:2px 4px\">점수(점)</th><th style=\"padding:2px 4px\">$5$</th><th style=\"padding:2px 4px\">$6$</th><th style=\"padding:2px 4px\">$7$</th><th style=\"padding:2px 4px\">$8$</th><th style=\"padding:2px 4px\">$9$</th><th style=\"padding:2px 4px\">합계</th></tr><tr><td style=\"padding:2px 4px\">$A$(회)</td><td style=\"padding:2px 4px\">$1$</td><td style=\"padding:2px 4px\">$2$</td><td style=\"padding:2px 4px\">$4$</td><td style=\"padding:2px 4px\">$1$</td><td style=\"padding:2px 4px\">$1$</td><td style=\"padding:2px 4px\">$9$</td></tr><tr><td style=\"padding:2px 4px\">$B$(회)</td><td style=\"padding:2px 4px\">$2$</td><td style=\"padding:2px 4px\">$1$</td><td style=\"padding:2px 4px\">$2$</td><td style=\"padding:2px 4px\">$4$</td><td style=\"padding:2px 4px\">$0$</td><td style=\"padding:2px 4px\">$9$</td></tr><tr><td style=\"padding:2px 4px\">$C$(회)</td><td style=\"padding:2px 4px\">$0$</td><td style=\"padding:2px 4px\">$1$</td><td style=\"padding:2px 4px\">$3$</td><td style=\"padding:2px 4px\">$3$</td><td style=\"padding:2px 4px\">$2$</td><td style=\"padding:2px 4px\">$9$</td></tr></table>",
    "choices": [
      "학생 $B$의 중앙값과 최빈값은 같다.",
      "학생 $C$의 최빈값은 $8$점 하나뿐이다.",
      "세 학생 중 중앙값이 가장 작은 학생은 $C$이다.",
      "학생 $A$의 중앙값과 최빈값은 모두 $7$점으로 같다.",
      "학생 $B$의 중앙값은 $8$점이다."
    ],
    "answer": "④",
    "solution": "각 학생이 $9$회씩 던졌으므로 중앙값은 작은 순서로 $5$번째 점수입니다.\n학생 $A$는 $5$점 $1$회, $6$점 $2$회, $7$점 $4$회이므로 $5$번째 값은 $7$점이고, 가장 많이 나온 점수도 $7$점($4$회)이므로 중앙값과 최빈값이 모두 $7$점으로 같습니다. (참)\n학생 $B$는 중앙값이 $7$점, 최빈값이 $8$점으로 서로 다르고, 학생 $C$는 중앙값이 $8$점이며 최빈값은 $7$점과 $8$점($3$회)으로 $2$개입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 학생의 다트 점수 분포 표에서 중앙값과 최빈값을 종합 비교하는 문항",
    "primaryMethod": "9회 자료의 5번째 값(중앙값)과 최다 도수(최빈값)를 학생별로 구해 비교한다.",
    "decisiveStep": "A: 중앙값 7, 최빈값 7 (일치)",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONVERGENT",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_MS_2F_U2_14"
    },
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값",
    "tags": [
      "평균의 변화"
    ],
    "content": "민수가 $5$회까지의 수학 시험을 본 후, $6$회째 시험에서 $92$점을 받았더니 전체 $6$회 시험의 평균이 기존 $5$회 평균보다 $2$점 올라갔다. 기존 $5$회 시험의 평균은? [4점]",
    "choices": [
      "$76$점",
      "$78$점",
      "$80$점",
      "$82$점",
      "$84$점"
    ],
    "answer": "③",
    "solution": "기존 $5$회 시험의 평균을 $x$점이라 하면 $5$회까지의 총점은 $5x$점입니다.\n$6$회째에 $92$점을 받아 $6$회 평균이 $(x + 2)$점이 되었으므로\n$$5x + 92 = 6(x + 2) \\implies 5x + 92 = 6x + 12$$\n에서 $x = 80$입니다. 따라서 기존 $5$회 시험의 평균은 $80$점입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새 점수가 추가된 후 평균의 변화량으로부터 기존 평균을 역산하는 문항",
    "primaryMethod": "5x + 92 = 6(x + 2) 일차방정식을 풀어 기존 평균 x=80을 구한다.",
    "decisiveStep": "5x + 92 = 6x + 12 => x = 80",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_MS_2F_U2_15"
    },
    "rpmPrimaryRecordId": "M3-RPM-087",
    "problemTypeKey": null,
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "편차",
      "중앙값과 최빈값"
    ],
    "content": "다음 $5$회의 과학 수행평가 점수 $76$, $84$, $79$, $a$, $85$의 평균이 $80$점이고 $a$의 편차가 $-4$일 때, 이 자료의 중앙값과 최빈값의 차는? [4점]",
    "choices": [
      "$1$점",
      "$3$점",
      "$4$점",
      "$5$점",
      "$6$점"
    ],
    "answer": "②",
    "solution": "평균이 $80$점이고 $a$의 편차가 $-4$이므로 $a = 80 + (-4) = 76$입니다.\n따라서 다섯 점수를 작은 값부터 차례로 나열하면\n$$76, \\quad 76, \\quad 79, \\quad 84, \\quad 85$$\n입니다. 중앙값은 $3$번째 값인 $79$점이고 최빈값은 $2$번 나타난 $76$점이므로 두 값의 차는 $79 - 76 = 3$점입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "편차로부터 미지수 변량을 구한 뒤 중앙값과 최빈값의 차를 구하는 문항",
    "primaryMethod": "a=80-4=76을 구하고 정렬해 중앙값 79와 최빈값 76의 차 3을 구한다.",
    "decisiveStep": "a = 76 => 중앙값 79 - 최빈값 76 = 3",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_MS_2F_U2_16"
    },
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_DISPERSION",
    "category": "통계 > 산포도",
    "tags": [
      "편차의 성질",
      "분산"
    ],
    "content": "어떤 자료의 $5$개 변량에 대한 편차가 다음과 같을 때, 이 자료의 분산은? [4점]<br>$$4, \\quad -3, \\quad x, \\quad 0, \\quad 1$$",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "편차의 총합은 항상 $0$이므로\n$$4 + (-3) + x + 0 + 1 = 0 \\implies x + 2 = 0 \\implies x = -2$$\n입니다. 분산은 편차의 제곱의 평균이므로\n$$\\dfrac{4^2 + (-3)^2 + (-2)^2 + 0^2 + 1^2}{5} = \\dfrac{16 + 9 + 4 + 0 + 1}{5} = \\dfrac{30}{5} = 6$$\n입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수 편차를 구한 뒤 분산을 계산하는 문항",
    "primaryMethod": "편차 합 0에서 x=-2를 구하고 제곱의 평균으로 분산 6을 구한다.",
    "decisiveStep": "x = -2 => 분산 = 30/5 = 6",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_MS_2F_U2_17"
    },
    "rpmPrimaryRecordId": "M3-RPM-084",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_DISPERSION",
    "category": "통계 > 산포도",
    "tags": [
      "변량의 변환과 평균·분산"
    ],
    "content": "$4$개의 변량 $a$, $b$, $c$, $d$의 평균이 $10$, 분산이 $6$일 때, $4$개의 변량 $a - 3$, $b - 3$, $c - 3$, $d - 3$의 평균과 분산의 합은? [5점]",
    "choices": [
      "$13$",
      "$12$",
      "$10$",
      "$9$",
      "$7$"
    ],
    "answer": "①",
    "solution": "모든 변량에서 똑같이 $3$을 빼면 평균도 $3$만큼 작아지므로 새 자료의 평균은 $10 - 3 = 7$입니다.\n또한 모든 변량에서 같은 수를 빼도 각 변량과 평균의 차(편차)는 변하지 않으므로 분산은 그대로 $6$입니다.\n따라서 구하는 평균과 분산의 합은 $7 + 6 = 13$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 변량에 같은 수를 뺄 때 평균과 분산의 변화를 구하는 문항",
    "primaryMethod": "평균은 10-3=7, 분산은 불변 6이므로 합 13을 구한다.",
    "decisiveStep": "새 평균 7 + 분산 6 = 13",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_MS_2F_U2_18"
    },
    "rpmPrimaryRecordId": "M3-RPM-084",
    "problemTypeKey": null,
    "templateKey": null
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_CORRELATION",
    "category": "통계 > 상관관계",
    "tags": [
      "음의 상관관계"
    ],
    "content": "다음 중 두 변량 사이에 대체로 음의 상관관계가 있는 것은? [4점]",
    "choices": [
      "공부 시간과 모의고사 성적",
      "학생의 키와 몸무게",
      "한 개에 $1500$원인 빵의 개수와 총 가격",
      "학생의 시력과 학번",
      "겨울철 평균 기온과 난방비"
    ],
    "answer": "⑤",
    "solution": "음의 상관관계는 한 변량이 커질수록 다른 변량이 대체로 작아지는 관계입니다.\n겨울철 평균 기온이 높아질수록 난방 사용이 줄어 난방비는 대체로 감소하므로 음의 상관관계입니다.\n(공부 시간과 성적, 키와 몸무게, 빵의 개수와 가격은 양의 상관관계이고, 시력과 학번은 상관관계가 없습니다.)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 두 변량 중 음의 상관관계를 찾는 문항",
    "primaryMethod": "기온이 오를수록 난방비가 감소하는 음의 상관관계를 고른다.",
    "decisiveStep": "음의 상관관계: 겨울철 기온과 난방비",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_MS_2F_U2_19"
    },
    "rpmPrimaryRecordId": "M3-RPM-091",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_CORRELATION",
    "category": "통계 > 상관관계",
    "tags": [
      "산점도 해석"
    ],
    "content": "어느 반 학생들의 키($x\\text{ cm}$)와 발의 크기($y\\text{ mm}$)를 조사하여 나타낸 산점도에서 두 축의 교점은 $(150,235)$이다. 다섯 학생의 위치가 $A(155, 255)$, $B(162, 245)$, $C(168, 250)$, $D(175, 240)$, $E(172, 265)$일 때, 키에 비해 발의 크기가 가장 작은 학생은? [4점]",
    "choices": [
      "$A$",
      "$B$",
      "$C$",
      "$E$",
      "$D$"
    ],
    "answer": "⑤",
    "solution": "산점도에서 키($x$좌표)가 클수록 오른쪽에, 발의 크기($y$좌표)가 작을수록 아래쪽에 놓입니다.\n다섯 학생 중 $D(175, 240)$는 키가 $175\\text{ cm}$로 가장 크면서 발의 크기는 $240\\text{ mm}$로 가장 작아 오른쪽 아래에 치우쳐 있으므로 키에 비해 발의 크기가 비교적 가장 작습니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_매산중_2학기_기말_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산점도에서 특정 방향(오른쪽 아래)에 놓인 학생을 판별하는 문항",
    "primaryMethod": "x가 가장 크고 y가 가장 작은 D(175, 240)를 찾는다.",
    "decisiveStep": "가장 오른쪽 아래: D(175, 240)",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_매산중_2학기_기말_중3_유사2/q20-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_MS_2F_U2_20"
    },
    "rpmPrimaryRecordId": "M3-RPM-088",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "지름에 대한 원주각",
      "삼각형의 닮음",
      "반원의 넓이"
    ],
    "content": "[서답형 1] 그림과 같이 큰 반원의 지름 $\\overline{AB}$ 위의 점 $C$에 대하여 $\\overline{AC}$, $\\overline{CB}$를 각각 지름으로 하는 두 작은 반원을 큰 반원 내부에 그렸다. 점 $C$를 지나고 $\\overline{AB}$에 수직인 직선이 큰 반원의 호 $AB$와 만나는 점을 $G$라 하고 $\\overline{CG} = 6\\text{ cm}$일 때, 큰 반원에서 두 작은 반원을 제외한 나머지 부분의 넓이를 구하시오. (풀이 과정을 반드시 쓰시오.) [6점]",
    "choices": [],
    "answer": "$9\\pi\\text{ cm}^2$",
    "solution": "$\\overline{AC} = m\\text{ cm}$, $\\overline{CB} = n\\text{ cm}$라 하자. $\\overline{AB}$가 큰 반원의 지름이므로 지름에 대한 원주각 $\\angle AGB = 90^\\circ$입니다.\n$\\overline{CG} \\perp \\overline{AB}$이므로 $\\triangle ACG$와 $\\triangle GCB$에서 $\\angle ACG = \\angle GCB = 90^\\circ$이고, $\\angle CAG = 90^\\circ - \\angle AGC = \\angle CGB$이므로 $\\triangle ACG \\sim \\triangle GCB$ ($AA$ 닮음)입니다.\n따라서 $\\overline{AC} : \\overline{CG} = \\overline{CG} : \\overline{CB}$에서 $mn = \\overline{CG}^2 = 6^2 = 36$입니다.\n한편 큰 반원의 반지름은 $\\dfrac{m + n}{2}$이고 두 작은 반원의 반지름은 각각 $\\dfrac{m}{2}$, $\\dfrac{n}{2}$이므로 색칠한 부분의 넓이는\n$$\\dfrac{1}{2}\\pi\\left(\\dfrac{m + n}{2}\\right)^2 - \\dfrac{1}{2}\\pi\\left(\\dfrac{m}{2}\\right)^2 - \\dfrac{1}{2}\\pi\\left(\\dfrac{n}{2}\\right)^2 = \\dfrac{\\pi}{8}\\{(m + n)^2 - m^2 - n^2\\} = \\dfrac{\\pi}{4}mn$$\n입니다. 여기에 $mn = 36$을 대입하면 구하는 넓이는 $\\dfrac{\\pi}{4} \\times 36 = 9\\pi\\text{ cm}^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_매산중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름에 대한 원주각 90°와 직각삼각형 AA 닮음을 결합해 아르벨로스 영역의 넓이를 구하는 심화 서술형",
    "primaryMethod": "△ACG∽△GCB (AA 닮음)으로 mn=36을 얻고 넓이 (π/4)mn=9π를 계산한다.",
    "decisiveStep": "넓이 = (π/4)CG^2 = (π/4)×36 = 9π",
    "crossConceptKeys": [
      "M2-06-SIMILARITY",
      "M3-02-POLY_MULT"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONVERGENT",
    "image": "assets/images/21_매산중_2학기_기말_중3_유사2/q21-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_MS_2F_U2_21"
    },
    "rpmPrimaryRecordId": "M3-RPM-076",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "지름에 대한 원주각",
      "평행사변형",
      "삼각형의 중점연결정리"
    ],
    "content": "[서답형 2] 그림과 같이 예각삼각형 $ABC$의 외접원 $O$의 중심 $O$에서 변 $BC$에 내린 수선의 발을 $D$라 하고, $\\overline{OD} = 3\\text{ cm}$이다. 두 꼭짓점 $A$, $C$에서 각각 변 $BC$, $AB$에 내린 수선의 발을 $E$, $F$라 하고 $\\overline{AE}$와 $\\overline{CF}$의 교점을 $G$, $\\overline{BO}$의 연장선이 원 $O$와 만나는 점을 $H$라 할 때, 다음 물음에 답하시오. [5점]<br>(1) 사각형 $AGCH$는 어떤 사각형인지 이유와 함께 말하시오. (2점)<br>(2) $\\overline{OD} : \\overline{HC}$의 길이의 비를 구하시오. (1점)<br>(3) $\\overline{AG}$의 길이를 구하시오. (2점)",
    "choices": [],
    "answer": "(1) 평행사변형 (2) $1 : 2$ (3) $6\\text{ cm}$",
    "solution": "(1) $\\overline{BH}$가 원 $O$의 지름이므로 지름에 대한 원주각 $\\angle BAH = 90^\\circ$, $\\angle BCH = 90^\\circ$입니다. 즉 $\\overline{AH} \\perp \\overline{AB}$이고 $\\overline{CF} \\perp \\overline{AB}$이므로 $\\overline{AH} \\parallel \\overline{GC}$입니다. 마찬가지로 $\\overline{CH} \\perp \\overline{BC}$이고 $\\overline{AE} \\perp \\overline{BC}$이므로 $\\overline{AG} \\parallel \\overline{CH}$입니다. 두 쌍의 대변이 각각 평행하므로 사각형 $AGCH$는 평행사변형입니다.\n(2) 원의 중심 $O$는 지름 $\\overline{BH}$의 중점이고, 중심에서 현 $BC$에 내린 수선 $\\overline{OD}$는 현을 이등분하므로 $D$는 $\\overline{BC}$의 중점입니다. 따라서 $\\triangle BHC$에서 삼각형의 중점연결정리에 의해 $\\overline{OD} = \\dfrac{1}{2}\\overline{HC}$이므로 $\\overline{OD} : \\overline{HC} = 1 : 2$입니다.\n(3) $\\overline{OD} = 3\\text{ cm}$이므로 $\\overline{HC} = 6\\text{ cm}$이고, 평행사변형 $AGCH$의 대변의 길이는 같으므로 $\\overline{AG} = \\overline{HC} = 6\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_매산중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름에 대한 원주각 90°와 중점연결정리로 사각형의 성질과 길이를 단계적으로 논증하는 심화 서술형",
    "primaryMethod": "지름 원주각 90°로 두 쌍의 대변 평행을 보여 평행사변형임을 밝히고 중점연결정리로 AG=2OD=6을 구한다.",
    "decisiveStep": "(1) 평행사변형 (2) 1:2 (3) 6cm",
    "crossConceptKeys": [
      "M2-06-SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONVERGENT",
    "image": "assets/images/21_매산중_2학기_기말_중3_유사2/q22-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_MS_2F_U2_22"
    },
    "rpmPrimaryRecordId": "M3-RPM-076",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값",
    "tags": [
      "중앙값",
      "최빈값"
    ],
    "content": "[서답형 3] 다음 $10$개의 자료의 중앙값을 $a$, 최빈값을 $b$라 할 때, $a \\times b$의 값을 구하시오. [4점]<br>$$8, \\quad 2, \\quad 6, \\quad 4, \\quad 9, \\quad 6, \\quad 3, \\quad 2, \\quad 6, \\quad 4$$",
    "choices": [],
    "answer": "$30$",
    "solution": "자료를 작은 값부터 순서대로 나열하면\n$$2, \\quad 2, \\quad 3, \\quad 4, \\quad 4, \\quad 6, \\quad 6, \\quad 6, \\quad 8, \\quad 9$$\n입니다. 자료가 $10$개(짝수)이므로 중앙값은 $5$번째 값과 $6$번째 값의 평균인 $a = \\dfrac{4 + 6}{2} = 5$이고, 가장 많이 나타난 값은 $6$($3$번)이므로 최빈값은 $b = 6$입니다.\n따라서 $a \\times b = 5 \\times 6 = 30$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "10개 자료의 중앙값과 최빈값을 구해 곱하는 서술형",
    "primaryMethod": "정렬 후 5,6번째 평균 a=5와 최빈값 b=6을 곱해 30을 구한다.",
    "decisiveStep": "a = 5, b = 6 => a × b = 30",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_MS_2F_U2_23"
    },
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_DISPERSION",
    "category": "통계 > 산포도",
    "tags": [
      "도수분포표의 평균과 분산"
    ],
    "content": "[서답형 4] 다음 표는 어느 무선 충전기를 구매한 고객 $10$명의 평점($5$점 만점)을 조사하여 나타낸 것이다. 이 자료의 평균과 분산을 각각 구하시오. [5점]<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th style=\"padding:2px 4px\">평점(점)</th><th style=\"padding:2px 4px\">$1$</th><th style=\"padding:2px 4px\">$2$</th><th style=\"padding:2px 4px\">$3$</th><th style=\"padding:2px 4px\">$4$</th><th style=\"padding:2px 4px\">$5$</th><th style=\"padding:2px 4px\">합계</th></tr><tr><td style=\"padding:2px 4px\">고객 수(명)</td><td style=\"padding:2px 4px\">$2$</td><td style=\"padding:2px 4px\">$1$</td><td style=\"padding:2px 4px\">$4$</td><td style=\"padding:2px 4px\">$1$</td><td style=\"padding:2px 4px\">$2$</td><td style=\"padding:2px 4px\">$10$</td></tr></table>",
    "choices": [],
    "answer": "평균: $3$점, 분산: $1.8$",
    "solution": "자료의 평균은\n$$\\dfrac{1 \\times 2 + 2 \\times 1 + 3 \\times 4 + 4 \\times 1 + 5 \\times 2}{10} = \\dfrac{2 + 2 + 12 + 4 + 10}{10} = \\dfrac{30}{10} = 3\\text{ (점)}$$\n입니다. 평균 $3$점에 대한 각 평점의 편차는 $-2, -1, 0, 1, 2$이므로 분산은\n$$\\dfrac{2 \\times (-2)^2 + 1 \\times (-1)^2 + 4 \\times 0^2 + 1 \\times 1^2 + 2 \\times 2^2}{10} = \\dfrac{8 + 1 + 0 + 1 + 8}{10} = \\dfrac{18}{10} = 1.8$$\n입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도수분포표에서 평균과 분산을 구하는 서술형",
    "primaryMethod": "평균 3점을 구하고 각 평점별 편차 제곱에 도수를 곱한 합 18을 10으로 나눠 분산 1.8을 구한다.",
    "decisiveStep": "평균 3점, 분산 1.8",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_MS_2F_U2_24"
    },
    "rpmPrimaryRecordId": "M3-RPM-084",
    "problemTypeKey": null,
    "templateKey": null
  }
];
