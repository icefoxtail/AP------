window.examTitle = "25_신흥중_2학기_기말_중3_유사4";
window.examDisplayTitle = "2025 신흥중 2학기 기말고사 중3 수학 유사4";
window.examMeta = {
  "stem": "25_신흥중_2학기_기말_중3_유사4",
  "sourceArchiveFile": "original/middle/m3/2final/25_신흥중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 24,
  "totalScore": 100,
  "ans_seq": [
    3,
    1,
    5,
    1,
    3,
    1,
    4,
    4,
    2,
    4,
    1,
    5,
    5,
    4,
    5,
    2,
    3,
    2,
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
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각과 중심각",
    "tags": [
      "원주각",
      "중심각",
      "합 조건"
    ],
    "content": "원 $O$에서 호 $AB$에 대한 중심각 $\\angle AOB$와 원주각 $\\angle APB$의 크기의 합이 $114^\\circ$일 때, 원주각 $\\angle APB$의 크기는? (3점)",
    "choices": [
      "$34^\\circ$",
      "$36^\\circ$",
      "$38^\\circ$",
      "$40^\\circ$",
      "$42^\\circ$"
    ],
    "answer": "③",
    "solution": "한 호에 대한 중심각의 크기는 그 호에 대한 원주각의 크기의 $2$배입니다.\n$\\angle APB = x$라 하면 $\\angle AOB = 2x$이므로\n$$x + 2x = 114^\\circ \\implies 3x = 114^\\circ$$\n따라서 $\\angle APB = x = 38^\\circ$입니다.\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심각=2×원주각 관계를 일차방정식에 적용하는 기본 문항",
    "primaryMethod": "원주각을 x로 두고 중심각 2x와의 합이 114도임을 이용해 x=38도를 구한다.",
    "decisiveStep": "3x = 114° => x = 38°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_SUM_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q01-problem.svg",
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
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원에 내접하는 사각형",
    "tags": [
      "내접사각형",
      "대각",
      "외각",
      "비례배분"
    ],
    "content": "원 $O$에 내접하는 사각형 $ABCD$에서 $\\angle A$의 크기와 $\\angle B$의 크기의 비가 $3 : 4$이고, $\\angle D$의 외각의 크기가 $100^\\circ$일 때, $\\angle C - \\angle D$의 값은? (3점)",
    "choices": [
      "$25^\\circ$",
      "$27^\\circ$",
      "$29^\\circ$",
      "$31^\\circ$",
      "$33^\\circ$"
    ],
    "answer": "①",
    "solution": "원에 내접하는 사각형에서 한 내각의 외각의 크기는 그 내각의 대각의 크기와 같으므로\n$$\\angle B = 100^\\circ, \\quad \\angle D = 180^\\circ - 100^\\circ = 80^\\circ$$\n$\\angle A : \\angle B = 3 : 4$이고 $\\angle B = 100^\\circ$이므로 $\\angle A = 100^\\circ \\times \\dfrac{3}{4} = 75^\\circ$입니다.\n또한 마주 보는 두 내각의 합은 $180^\\circ$이므로\n$$\\angle C = 180^\\circ - 75^\\circ = 105^\\circ$$\n따라서 $\\angle C - \\angle D = 105^\\circ - 80^\\circ = 25^\\circ$입니다.\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형의 외각·대각 성질과 비례식을 결합한 기본 문항",
    "primaryMethod": "외각 100도에서 각 B=100도, 각 D=80도를 구하고 비 3:4로 각 A=75도, 각 C=105도를 구해 차를 계산한다.",
    "decisiveStep": "∠C - ∠D = 105° - 80° = 25°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-077",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각과 호의 길이",
    "tags": [
      "호의 길이 비",
      "중심각",
      "원주각"
    ],
    "content": "원 $O$ 위에 네 점 $A, B, C, D$가 이 순서대로 놓여 있고 $\\overset{\\frown}{AB} : \\overset{\\frown}{BC} : \\overset{\\frown}{CD} = 2 : 3 : 4$이다. 두 점 $B, C$를 포함하지 않는 호 $\\overset{\\frown}{AD}$에 대한 중심각의 크기가 $144^\\circ$일 때, 호 $\\overset{\\frown}{BC}$에 대한 원주각의 크기는? (4점)",
    "choices": [
      "$24^\\circ$",
      "$28^\\circ$",
      "$30^\\circ$",
      "$32^\\circ$",
      "$36^\\circ$"
    ],
    "answer": "⑤",
    "solution": "원 전체의 중심각 $360^\\circ$에서 호 $\\overset{\\frown}{AD}$에 대한 중심각 $144^\\circ$를 빼면, 호 $\\overset{\\frown}{ABCD}$에 대한 중심각의 크기는\n$$360^\\circ - 144^\\circ = 216^\\circ$$\n같은 원에서 호의 길이는 중심각의 크기에 비례하므로 $\\overset{\\frown}{BC}$에 대한 중심각의 크기는\n$$216^\\circ \\times \\dfrac{3}{2+3+4} = 216^\\circ \\times \\dfrac{3}{9} = 72^\\circ$$\n따라서 호 $\\overset{\\frown}{BC}$에 대한 원주각의 크기는 중심각의 절반인 $\\dfrac{72^\\circ}{2} = 36^\\circ$입니다.\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여사건 호의 중심각을 구한 뒤 비례배분으로 원주각을 구하는 중 난도 문항",
    "primaryMethod": "전체 360도에서 144도를 빼 216도를 얻고, 비례배분으로 호 BC의 중심각 72도와 원주각 36도를 구한다.",
    "decisiveStep": "216° × (3/9) ÷ 2 = 36°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "접선",
      "반지름",
      "지름의 연장선",
      "원주각"
    ],
    "content": "직선 $AT$가 점 $A$에서 원 $O$에 접하고, 원 $O$의 지름 $\\overline{BC}$의 연장선이 접선 $AT$와 점 $T$에서 만난다. 네 점 $B, O, C, T$가 이 순서대로 한 직선 위에 있고 $\\angle ATC = 28^\\circ$일 때, $\\angle ABC$의 크기는? (4점)",
    "choices": [
      "$31^\\circ$",
      "$33^\\circ$",
      "$35^\\circ$",
      "$37^\\circ$",
      "$39^\\circ$"
    ],
    "answer": "①",
    "solution": "접점 $A$를 지나는 반지름 $OA$는 접선 $AT$와 수직이므로 $\\angle OAT = 90^\\circ$입니다.\n직각삼각형 $OAT$에서 $\\angle OTA = 28^\\circ$이므로\n$$\\angle AOT = 90^\\circ - 28^\\circ = 62^\\circ$$\n$B, O, C, T$가 이 순서대로 한 직선 위에 있으므로 $\\angle AOC = \\angle AOT = 62^\\circ$입니다.\n$\\angle ABC$는 호 $\\overset{\\frown}{AC}$에 대한 원주각이고 $\\angle AOC$는 같은 호에 대한 중심각이므로\n$$\\angle ABC = \\dfrac{1}{2}\\angle AOC = \\dfrac{1}{2} \\times 62^\\circ = 31^\\circ$$\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 반지름의 수직 조건으로 중심각을 구한 뒤 원주각으로 연결하는 문항",
    "primaryMethod": "직각삼각형 OAT에서 중심각 AOC=62도를 구하고 호 AC의 원주각 ABC=31도를 도출한다.",
    "decisiveStep": "∠ABC = (90° - 28°) / 2 = 31°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-073",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각과 접선",
    "tags": [
      "두 접선",
      "내접사각형",
      "원주각"
    ],
    "content": "원 $O$ 밖의 한 점 $P$에서 이 원에 그은 두 접선의 접점을 각각 $A, B$라고 하자. $\\angle APB = 46^\\circ$이고, 큰 호 $\\overset{\\frown}{AB}$ 위의 한 점을 $C$, 작은 호 $\\overset{\\frown}{AB}$ 위의 한 점을 $D$라고 할 때, $\\angle ADB - \\angle ACB$의 값은? (4점)",
    "choices": [
      "$42^\\circ$",
      "$44^\\circ$",
      "$46^\\circ$",
      "$48^\\circ$",
      "$50^\\circ$"
    ],
    "answer": "③",
    "solution": "접점 $A, B$에서 반지름과 접선은 수직이므로 $\\angle OAP = \\angle OBP = 90^\\circ$입니다.\n사각형 $OAPB$에서 $\\angle AOB = 180^\\circ - 46^\\circ = 134^\\circ$입니다.\n$\\angle ACB$는 작은 호 $\\overset{\\frown}{AB}$에 대한 원주각이므로\n$$\\angle ACB = \\dfrac{1}{2}\\angle AOB = \\dfrac{1}{2} \\times 134^\\circ = 67^\\circ$$\n사각형 $ACBD$가 원 $O$에 내접하므로 마주 보는 두 각의 합은 $180^\\circ$입니다.\n$$\\angle ADB = 180^\\circ - 67^\\circ = 113^\\circ$$\n따라서 $\\angle ADB - \\angle ACB = 113^\\circ - 67^\\circ = 46^\\circ$입니다.\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선의 사잇각에서 두 원주각을 차례로 구해 차를 계산하는 문항",
    "primaryMethod": "중심각 AOB=134도에서 각 ACB=67도와 내접사각형 대각 각 ADB=113도를 구해 차를 계산한다.",
    "decisiveStep": "∠ADB - ∠ACB = 113° - 67° = 46°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 접선과 현이 이루는 각",
    "tags": [
      "반원",
      "접선과 현이 이루는 각",
      "호의 길이 비"
    ],
    "content": "$\\overline{AB}$를 지름으로 하는 큰 반원과 $\\overline{AB}$ 위의 한 점 $C$에 대하여 $\\overline{BC}$를 지름으로 하는 작은 반원이 있다. 점 $A$에서 작은 반원에 그은 접선이 작은 반원과 만나는 접점을 $D$라 하고, 큰 반원과 만나는 점을 $E$라고 하자. 큰 반원에서 $\\overset{\\frown}{AE} : \\overset{\\frown}{BE} = 11 : 4$일 때, $\\angle BDE$의 크기는? (5점)",
    "choices": [
      "$57^\\circ$",
      "$58^\\circ$",
      "$59^\\circ$",
      "$60^\\circ$",
      "$61^\\circ$"
    ],
    "answer": "①",
    "solution": "큰 반원 전체에 대한 중심각은 $180^\\circ$이고 $\\overset{\\frown}{AE} : \\overset{\\frown}{BE} = 11 : 4$이므로, 큰 반원에서 호 $\\overset{\\frown}{BE}$에 대한 중심각의 크기는\n$$180^\\circ \\times \\dfrac{4}{11+4} = 48^\\circ$$\n따라서 원주각 $\\angle BAE = \\angle BAD = \\dfrac{48^\\circ}{2} = 24^\\circ$입니다.\n이제 $\\angle BDE = x$라 하면, $AD$는 작은 반원의 접점이 $D$인 접선이므로 접선과 현이 이루는 각의 성질에 의해 $\\angle BCD = \\angle BDE = x$입니다.\n$\\overline{BC}$는 작은 반원의 지름이므로 $\\angle BDC = 90^\\circ$이고, 직각삼각형 $BCD$에서 $\\angle DBC = 90^\\circ - x$입니다.\n점 $A, D, E$가 한 직선 위에 있으므로 $\\angle BDA = 180^\\circ - x$입니다.\n삼각형 $ABD$의 세 내각의 합이 $180^\\circ$이므로\n$$24^\\circ + (180^\\circ - x) + (90^\\circ - x) = 180^\\circ \\implies 2x = 114^\\circ$$\n따라서 $\\angle BDE = x = 57^\\circ$입니다.\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 비례로 원주각을 구한 뒤 접선과 현이 이루는 각으로 역산하는 고난도 문항",
    "primaryMethod": "호의 비로 ∠BAD=24도를 구하고, ∠BDE=x로 두어 삼각형 ABD의 내각 합에서 x=57도를 푼다.",
    "decisiveStep": "24° + (180° - x) + (90° - x) = 180° => x = 57°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "COMPOSITE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q06-problem.svg",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원에 내접하는 사각형",
    "tags": [
      "내접사각형",
      "외각",
      "삼각형 내각의 합"
    ],
    "content": "원 $O$에 내접하는 사각형 $ABCD$에서 $\\overline{BA}$, $\\overline{CD}$의 연장선의 교점을 $E$, $\\overline{DA}$, $\\overline{CB}$의 연장선의 교점을 $F$라고 하자. (단, 점 $A$는 $\\overline{BE}$와 $\\overline{DF}$ 위에 있다.) $\\angle BCD = 72^\\circ$이고 $\\angle AFB = 2\\angle AED$일 때, $\\angle AED$의 크기는? (4점)",
    "choices": [
      "$9^\\circ$",
      "$10^\\circ$",
      "$11^\\circ$",
      "$12^\\circ$",
      "$13^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\angle AED = t$라 하면 $\\angle AFB = 2t$입니다.\n사각형 $ABCD$가 원에 내접하므로 한 내각의 외각의 크기는 그 내대각의 크기와 같습니다.\n따라서 $\\angle EAD = \\angle BCD = 72^\\circ$, $\\angle EDA = \\angle ABC$이고, $\\angle FAB = \\angle BCD = 72^\\circ$, $\\angle FBA = \\angle ADC$입니다.\n삼각형 $EAD$와 삼각형 $FAB$에서 세 내각의 합은 각각 $180^\\circ$이므로\n$$t + 72^\\circ + \\angle ABC = 180^\\circ, \\quad 2t + 72^\\circ + \\angle ADC = 180^\\circ$$\n두 식을 변끼리 더하면 $\\angle ABC + \\angle ADC = 180^\\circ$이므로\n$$3t + 144^\\circ + 180^\\circ = 360^\\circ \\implies 3t = 36^\\circ$$\n따라서 $\\angle AED = t = 12^\\circ$입니다.\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형의 외각 성질과 두 삼각형의 내각 합을 연립해 교점 각을 구하는 문항",
    "primaryMethod": "삼각형 EAD와 FAB의 내각 합을 더하고 ∠ABC+∠ADC=180도를 대입해 ∠AED=12도를 구한다.",
    "decisiveStep": "3t + 144° + 180° = 360° => t = 12°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-077",
    "problemTypeKey": null,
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각과 호의 길이",
    "tags": [
      "원주각",
      "호의 길이 비",
      "원 전체의 합"
    ],
    "content": "원 $O$ 위에 네 점 $A, B, C, D$가 이 순서대로 놓여 있고, $\\overset{\\frown}{AB} : \\overset{\\frown}{BC} = 2 : 3$이다. $\\angle ADB = 28^\\circ$, $\\angle ABD = 54^\\circ$일 때, $\\angle DAC$의 크기는? (4점)",
    "choices": [
      "$50^\\circ$",
      "$52^\\circ$",
      "$54^\\circ$",
      "$56^\\circ$",
      "$58^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\angle ADB = 28^\\circ$는 호 $\\overset{\\frown}{AB}$에 대한 원주각이므로 호 $\\overset{\\frown}{AB}$에 대한 중심각의 크기는 $2 \\times 28^\\circ = 56^\\circ$입니다.\n$\\overset{\\frown}{AB} : \\overset{\\frown}{BC} = 2 : 3$이므로 호 $\\overset{\\frown}{BC}$에 대한 중심각의 크기는\n$$56^\\circ \\times \\dfrac{3}{2} = 84^\\circ$$\n또 $\\angle ABD = 54^\\circ$는 호 $\\overset{\\frown}{AD}$에 대한 원주각이므로 호 $\\overset{\\frown}{AD}$에 대한 중심각의 크기는 $2 \\times 54^\\circ = 108^\\circ$입니다.\n원 전체의 중심각의 합은 $360^\\circ$이므로 남은 호 $\\overset{\\frown}{CD}$에 대한 중심각의 크기는\n$$360^\\circ - (56^\\circ + 84^\\circ + 108^\\circ) = 112^\\circ$$\n따라서 호 $\\overset{\\frown}{CD}$에 대한 원주각 $\\angle DAC$의 크기는 $\\dfrac{112^\\circ}{2} = 56^\\circ$입니다.\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각과 호의 비례를 이용해 남은 호의 원주각을 구하는 중 난도 문항",
    "primaryMethod": "호 AB, BC, AD의 중심각 56°, 84°, 108°를 구해 호 CD의 중심각 112°와 원주각 56°를 얻는다.",
    "decisiveStep": "(360° - (56° + 84° + 108°)) ÷ 2 = 56°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각과 접선",
    "tags": [
      "두 접선",
      "등분된 호",
      "현의 교각"
    ],
    "content": "원 $O$ 밖의 한 점 $P$에서 그은 두 접선의 접점을 $A, D$라 하고, 큰 호 $\\overset{\\frown}{AD}$ 위에 두 점 $B, C$를 $A$에서 $D$로 가는 순서대로, $\\overset{\\frown}{AB} = \\overset{\\frown}{BC} = \\overset{\\frown}{CD}$가 되도록 잡았다. 선분 $\\overline{AC}$와 $\\overline{BD}$의 교점을 $Q$라 할 때, $\\angle BQC = 104^\\circ$이다. 이때 $\\angle APD$의 크기는? (5점)",
    "choices": [
      "$44^\\circ$",
      "$48^\\circ$",
      "$52^\\circ$",
      "$56^\\circ$",
      "$60^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\overset{\\frown}{AB} = \\overset{\\frown}{BC} = \\overset{\\frown}{CD}$의 중심각의 크기를 각각 $\\alpha$라 하자.\n$\\angle QBC = \\angle DBC$는 호 $\\overset{\\frown}{CD}$에 대한 원주각이므로 $\\dfrac{\\alpha}{2}$이고, $\\angle QCB = \\angle ACB$는 호 $\\overset{\\frown}{AB}$에 대한 원주각이므로 $\\dfrac{\\alpha}{2}$입니다.\n삼각형 $BQC$에서\n$$\\angle BQC = 180^\\circ - \\left(\\dfrac{\\alpha}{2} + \\dfrac{\\alpha}{2}\\right) = 180^\\circ - \\alpha = 104^\\circ$$\n이므로 $\\alpha = 76^\\circ$입니다.\n따라서 큰 호 $\\overset{\\frown}{ABCD}$의 중심각은 $3 \\times 76^\\circ = 228^\\circ$이고, 작은 호 $\\overset{\\frown}{AD}$의 중심각은 $360^\\circ - 228^\\circ = 132^\\circ$입니다.\n사각형 $OAPD$에서 $\\angle OAP = \\angle ODP = 90^\\circ$이므로\n$$\\angle APD = 180^\\circ - 132^\\circ = 48^\\circ$$\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 교각에서 등분된 호의 크기를 역추론해 접선의 사잇각을 구하는 문항",
    "primaryMethod": "삼각형 BQC에서 한 호의 중심각 α=76도를 구해 작은 호 AD의 중심각 132도에서 ∠APD=48도를 구한다.",
    "decisiveStep": "180° - (360° - 3×76°) = 48°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q09-problem.svg",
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
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원에 내접하는 오각형",
    "tags": [
      "내접오각형",
      "원주각",
      "중심각",
      "비례배분"
    ],
    "content": "원 $O$에 내접하는 오각형 $ABCDE$에서 $\\angle BOC = 58^\\circ$이고, $\\angle BAE$와 $\\angle CDE$의 크기의 비가 $5 : 6$일 때, $\\angle BAE$의 크기는? (4점)",
    "choices": [
      "$85^\\circ$",
      "$90^\\circ$",
      "$92^\\circ$",
      "$95^\\circ$",
      "$100^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\angle BAE$는 호 $\\overset{\\frown}{BCDE}$에 대한 원주각이고, $\\angle CDE$는 호 $\\overset{\\frown}{CBAE}$에 대한 원주각입니다.\n이 두 호의 중심각을 더하면 원 전체의 중심각 $360^\\circ$에 호 $\\overset{\\frown}{BC}$의 중심각 $\\angle BOC = 58^\\circ$가 한 번 더 더해지므로\n$$2(\\angle BAE + \\angle CDE) = 360^\\circ + 58^\\circ = 418^\\circ \\implies \\angle BAE + \\angle CDE = 209^\\circ$$\n$\\angle BAE : \\angle CDE = 5 : 6$이므로\n$$\\angle BAE = 209^\\circ \\times \\dfrac{5}{5+6} = 209^\\circ \\times \\dfrac{5}{11} = 95^\\circ$$\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접오각형에서 두 각의 합과 중심각의 관계를 비례배분으로 푸는 문항",
    "primaryMethod": "두 내각의 합이 (360°+58°)/2=209°임을 구하고 5:6 비례배분으로 ∠BAE=95°를 도출한다.",
    "decisiveStep": "((360° + 58°) ÷ 2) × (5/11) = 95°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q10-problem.svg",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각과 삼각형",
    "tags": [
      "내접삼각형",
      "연립일차방정식",
      "중심각"
    ],
    "content": "원 $O$에 내접하는 삼각형 $ABC$에서 $2\\angle A = 3\\angle B$이고 $\\angle C - \\angle B = 40^\\circ$일 때, 호 $\\overset{\\frown}{AB}$에 대한 중심각의 크기는? (4점)",
    "choices": [
      "$160^\\circ$",
      "$140^\\circ$",
      "$120^\\circ$",
      "$100^\\circ$",
      "$80^\\circ$"
    ],
    "answer": "①",
    "solution": "$2\\angle A = 3\\angle B$이므로 $\\angle B = 2k$라 하면 $\\angle A = 3k$이고, $\\angle C = 2k + 40^\\circ$입니다.\n삼각형 $ABC$의 세 내각의 합은 $180^\\circ$이므로\n$$3k + 2k + (2k + 40^\\circ) = 180^\\circ \\implies 7k = 140^\\circ \\implies k = 20^\\circ$$\n따라서 $\\angle C = 2 \\times 20^\\circ + 40^\\circ = 80^\\circ$입니다.\n호 $\\overset{\\frown}{AB}$에 대한 원주각이 $\\angle C = 80^\\circ$이므로, 같은 호에 대한 중심각의 크기는 $2 \\times 80^\\circ = 160^\\circ$입니다.\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 내각의 관계식에서 각 C를 구한 뒤 호 AB의 중심각을 구하는 문항",
    "primaryMethod": "각 B=2k로 두고 세 내각 합 180도에서 ∠C=80도를 구한 뒤 2배하여 중심각 160도를 얻는다.",
    "decisiveStep": "7k + 40° = 180° => ∠C = 80° => 중심각 = 160°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값",
    "tags": [
      "평균",
      "중앙값",
      "최빈값",
      "보기형"
    ],
    "content": "다음 &lt;보기&gt;에서 대푯값에 대한 설명으로 옳은 것만을 모두 고른 것은? (4점)<br>&lt;보기&gt;<br>ㄱ. 변량 중 극단적인 값이 포함되어 있을 때는 평균보다 중앙값이 대푯값으로 더 적절할 수 있다.<br>ㄴ. 자료 $4, 7, 2, 9, 5, 7, 4$의 최빈값은 $4$와 $7$의 평균인 $5.5$이다.<br>ㄷ. 자료의 개수가 짝수일 때, 중앙값은 주어진 자료에 없는 값이 될 수도 있다.<br>ㄹ. 모든 변량에 똑같이 $3$을 더하면 평균, 중앙값, 최빈값은 모두 변하지 않는다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. 매우 크거나 작은 극단적인 값의 영향을 덜 받는 중앙값이 평균보다 대푯값으로 더 적절하므로 옳습니다.\nㄴ. $4$와 $7$이 각각 $2$번씩 가장 많이 나타나므로 최빈값은 $4$와 $7$ 두 개입니다. 평균을 내지 않으므로 옳지 않습니다.\nㄷ. 변량의 개수가 짝수일 때는 가운데 두 값의 평균을 중앙값으로 정하므로 자료에 없는 값이 될 수도 있습니다. 따라서 옳습니다.\nㄹ. 모든 변량에 $3$을 더하면 평균, 중앙값, 최빈값 모두 $3$만큼 커지므로 옳지 않습니다.\n따라서 옳은 것은 ㄱ, ㄷ입니다.\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대푯값의 개념과 성질을 <보기> 조합형으로 점검하는 개념 문항",
    "primaryMethod": "평균, 중앙값, 최빈값의 정의와 극단값/평행이동 성질을 보기별로 판별한다.",
    "decisiveStep": "옳은 보기: ㄱ, ㄷ",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "sourceVariationType": "FORMAT_CONVERT",
    "rpmPrimaryRecordId": "M3-RPM-082",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 산포도",
    "tags": [
      "편차",
      "분산",
      "표준편차",
      "변량 변화"
    ],
    "content": "다음 중 편차와 산포도에 대한 설명으로 옳지 않은 것은? (4점)",
    "choices": [
      "평균보다 큰 변량의 편차는 양수이다.",
      "편차의 총합은 자료의 개수와 관계없이 항상 $0$이다.",
      "분산이 클수록 자료는 평균으로부터 멀리 흩어져 있다.",
      "모든 변량이 같으면 분산과 표준편차는 모두 $0$이다.",
      "자료의 각 변량에서 모두 $2$를 빼면 평균은 $2$만큼 작아지고 분산도 $4$만큼 작아진다."
    ],
    "answer": "⑤",
    "solution": "① 편차는 (변량)$-$(평균)이므로 평균보다 큰 변량의 편차는 양수입니다.\n② 모든 자료에서 편차의 총합은 항상 $0$입니다.\n③ 분산이 클수록 변량들이 평균에서 멀리 흩어져 있음을 뜻합니다.\n④ 모든 변량이 같으면 모든 편차가 $0$이므로 분산과 표준편차도 모두 $0$입니다.\n⑤ 모든 변량에서 똑같이 $2$를 빼면 평균도 $2$만큼 작아지므로 각 변량의 편차는 변하지 않습니다. 따라서 분산과 표준편차는 변하지 않으므로 ⑤가 옳지 않습니다.\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "편차와 산포도의 기본 성질 및 변량 평행이동 불변성을 확인하는 문항",
    "primaryMethod": "각 보기의 편차·분산·표준편차 성질을 검증하여 변량 평행이동 시 분산 불변임을 판별한다.",
    "decisiveStep": "모든 변량에서 같은 수를 빼도 편차와 분산은 불변",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "rpmPrimaryRecordId": "M3-RPM-083",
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
    "layoutTag": "normal",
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
      "부등식",
      "자연수 합"
    ],
    "content": "두 자료 $A:\\ 6, 9, a, 14, 17$과 $B:\\ 3, 11, 7, a, 15$에 대하여 자료 $A$의 중앙값이 $a$이고, 자료 $B$의 중앙값이 $11$이다. 이를 모두 만족시키는 자연수 $a$의 값의 합은? (4점)",
    "choices": [
      "$42$",
      "$45$",
      "$48$",
      "$50$",
      "$52$"
    ],
    "answer": "④",
    "solution": "자료 $A$의 나머지 네 변량을 작은 순서대로 나열하면 $6, 9, 14, 17$입니다.\n자료 $A$의 중앙값이 $a$가 되려면 $a$가 크기순으로 $3$번째에 위치해야 하므로\n$$9 \\le a \\le 14$$\n자료 $B$의 나머지 네 변량을 작은 순서대로 나열하면 $3, 7, 11, 15$입니다.\n자료 $B$의 중앙값이 $11$이 되려면 $11$보다 크거나 같은 변량이 $11$을 포함해 $3$개 이상 있어야 하므로\n$$a \\ge 11$$\n두 조건을 모두 만족시키는 $a$의 범위는 $11 \\le a \\le 14$이므로 자연수 $a$는 $11, 12, 13, 14$입니다.\n따라서 구하는 합은 $11 + 12 + 13 + 14 = 50$입니다.\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 자료의 중앙값 조건을 부등식으로 세워 공통 범위의 합을 구하는 문항",
    "primaryMethod": "자료 A에서 9<=a<=14, 자료 B에서 a>=11을 얻어 11, 12, 13, 14의 합 50을 구한다.",
    "decisiveStep": "11 + 12 + 13 + 14 = 50",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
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
    "layoutTag": "normal",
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
      "평균",
      "분산",
      "표준편차",
      "자료 비교"
    ],
    "content": "다음은 어느 무선 이어폰의 음질, 착용감, 배터리 세 항목에 대하여 고객 $5$명이 매긴 만족도 점수(단위: 점)를 조사한 결과이다.<br>• 음질: $7, 5, 9, 6, 8$<br>• 착용감: $7, 7, 7, 7, 7$<br>• 배터리: $10, 4, 6, 8, 7$<br>이에 대한 설명으로 옳지 않은 것은? (4점)",
    "choices": [
      "세 항목의 만족도 평균은 모두 $7$점이다.",
      "착용감 만족도의 표준편차는 $0$점이다.",
      "음질 만족도의 분산은 $2$이다.",
      "배터리 만족도의 표준편차는 $2$점이다.",
      "음질과 배터리 만족도에서 편차의 제곱의 합은 서로 같다."
    ],
    "answer": "⑤",
    "solution": "세 항목의 평균을 각각 구하면\n음질: $\\dfrac{7+5+9+6+8}{5}=7$, 착용감: $7$, 배터리: $\\dfrac{10+4+6+8+7}{5}=7$로 모두 $7$점입니다.\n착용감은 모든 변량이 $7$이므로 분산과 표준편차가 모두 $0$점입니다.\n음질의 편차는 $0, -2, 2, -1, 1$이므로 편차의 제곱의 합은 $0+4+4+1+1=10$이고, 분산은 $\\dfrac{10}{5}=2$입니다.\n배터리의 편차는 $3, -3, -1, 1, 0$이므로 편차의 제곱의 합은 $9+9+1+1+0=20$이고, 분산은 $\\dfrac{20}{5}=4$, 표준편차는 $\\sqrt{4}=2$점입니다.\n따라서 편차의 제곱의 합은 음질이 $10$, 배터리가 $20$으로 서로 다르므로 ⑤가 옳지 않습니다.\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 자료의 평균, 편차 제곱합, 분산, 표준편차를 직접 계산해 비교하는 문항",
    "primaryMethod": "세 항목의 평균(7점)과 분산(음질 2, 착용감 0, 배터리 4)을 계산해 보기 정오를 판별한다.",
    "decisiveStep": "음질 편차제곱합 = 10, 배터리 편차제곱합 = 20",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "FORMAT_CONVERT",
    "rpmPrimaryRecordId": "M3-RPM-086",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "평균",
      "분산",
      "제곱의 합"
    ],
    "content": "$5$개의 자료 $x, y, 4, 6, 10$의 평균이 $6$이고 분산이 $6$일 때, $5$개의 자료 $x, y, 7, 9, 9$의 분산은? (4점)",
    "choices": [
      "$\\dfrac{22}{5}$",
      "$\\dfrac{24}{5}$",
      "$5$",
      "$\\dfrac{26}{5}$",
      "$\\dfrac{28}{5}$"
    ],
    "answer": "②",
    "solution": "첫 번째 자료의 평균이 $6$이므로\n$$\\dfrac{x+y+4+6+10}{5} = 6 \\implies x+y = 10$$\n분산이 $6$이므로 편차의 제곱의 합은 $5 \\times 6 = 30$입니다.\n$$(x-6)^2 + (y-6)^2 + (4-6)^2 + (6-6)^2 + (10-6)^2 = 30$$\n$$(x-6)^2 + (y-6)^2 + 4 + 0 + 16 = 30 \\implies (x-6)^2 + (y-6)^2 = 10$$\n이를 전개하면 $x^2 + y^2 - 12(x+y) + 72 = 10$이므로\n$$x^2 + y^2 = 10 + 120 - 72 = 58$$\n두 번째 자료 $x, y, 7, 9, 9$의 평균은 $\\dfrac{10+7+9+9}{5} = 7$이므로 분산은\n$$\\dfrac{(x-7)^2 + (y-7)^2 + 0^2 + 2^2 + 2^2}{5} = \\dfrac{x^2+y^2 - 14(x+y) + 98 + 8}{5} = \\dfrac{58 - 140 + 106}{5} = \\dfrac{24}{5}$$\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 변량의 합과 제곱의 합을 구해 평균이 달라진 새 자료의 분산을 구하는 고난도 문항",
    "primaryMethod": "x+y=10과 x^2+y^2=58을 도출해 평균이 7인 새 자료의 편차 제곱합 24를 구한다.",
    "decisiveStep": "(58 - 14×10 + 106) / 5 = 24/5",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPOSITE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
    "rpmPrimaryRecordId": "M3-RPM-084",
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
    "layoutTag": "normal",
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
      "가중평균",
      "전체 인원",
      "학생 수의 차"
    ],
    "content": "어느 중학교 $1$반과 $2$반 전체 학생 $35$명의 수학 성적의 평균은 $76$점이다. $1$반의 수학 성적의 평균이 $82$점이고 $2$반의 수학 성적의 평균이 $72$점일 때, $1$반과 $2$반의 학생 수의 차는? (4점)",
    "choices": [
      "$5$명",
      "$6$명",
      "$7$명",
      "$8$명",
      "$9$명"
    ],
    "answer": "③",
    "solution": "$1$반의 학생 수를 $a$명이라 하면 $2$반의 학생 수는 $(35-a)$명입니다.\n두 반 전체 점수의 총합을 이용하면\n$$82a + 72(35-a) = 76 \\times 35$$\n$$10a = (76 - 72) \\times 35 = 140 \\implies a = 14$$\n따라서 $1$반은 $14$명, $2$반은 $35 - 14 = 21$명이므로 두 반의 학생 수의 차는 $21 - 14 = 7$명입니다.\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 인원과 두 집단의 평균에서 각 집단의 학생 수 차를 구하는 문항",
    "primaryMethod": "1반 인원을 a로 두고 총점 방정식 82a+72(35-a)=76×35를 풀어 a=14, 차 7명을 구한다.",
    "decisiveStep": "10a = 140 => a = 14, 21 - 14 = 7",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 상관관계",
    "tags": [
      "산점도",
      "상관관계 없음"
    ],
    "content": "두 변량 $x, y$에 대한 산점도를 그렸을 때, $x$의 값이 증가함에 따라 $y$의 값이 대체로 증가하거나 감소하는 경향이 없는(상관관계가 없는) 것으로 가장 적절한 것은? (4점)",
    "choices": [
      "자동차의 속력과 제동 거리",
      "학생의 신발 크기와 수학 성적",
      "겨울철 기온과 난방비",
      "스마트폰 사용 시간과 배터리 잔량",
      "일조량과 과일의 당도"
    ],
    "answer": "②",
    "solution": "자동차의 속력과 제동 거리, 일조량과 과일의 당도는 양의 상관관계가 있습니다.\n겨울철 기온과 난방비, 스마트폰 사용 시간과 배터리 잔량은 음의 상관관계가 있습니다.\n반면 학생의 신발 크기와 수학 성적 사이에는 일정한 증가·감소 경향이 없으므로 상관관계가 없습니다.\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 두 변량 사이의 양·음·무상관 관계를 구분하는 기본 문항",
    "primaryMethod": "각 선지의 두 변량 관계가 양의 상관관계, 음의 상관관계, 무상관 중 어디에 해당하는지 판별한다.",
    "decisiveStep": "신발 크기와 수학 성적은 상관관계가 없다",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "rpmPrimaryRecordId": "M3-RPM-092",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 산점도 해석",
    "tags": [
      "순서쌍",
      "산점도",
      "비율",
      "최빈값"
    ],
    "content": "다음은 학생 $12$명의 역사 점수($x$점)와 지리 점수($y$점)를 조사하여 순서쌍 $(x, y)$로 나타낸 것이다.<br>$$(50, 60),\\ (60, 50),\\ (60, 60),\\ (60, 70),\\ (70, 70),\\ (70, 80),\\ (80, 70),\\ (80, 80),\\ (80, 90),\\ (90, 80),\\ (90, 100),\\ (100, 90)$$<br>이에 대한 설명으로 옳은 것은? (4점)",
    "choices": [
      "역사 점수의 최빈값은 $80$점 하나뿐이다.",
      "역사 점수가 지리 점수보다 높은 학생은 전체의 $\\dfrac{1}{3}$이다.",
      "역사 점수와 지리 점수가 같은 학생은 $4$명이다.",
      "두 과목의 점수가 모두 $80$점 이상인 학생은 $4$명이다.",
      "역사 점수와 지리 점수 사이에는 음의 상관관계가 있다."
    ],
    "answer": "②",
    "solution": "① 역사 점수는 $60$점과 $80$점이 각각 $3$명씩으로 가장 많으므로 최빈값은 $60$점, $80$점 두 개입니다.\n② 역사 점수($x$)가 지리 점수($y$)보다 높은 학생은 $(60, 50), (80, 70), (90, 80), (100, 90)$의 $4$명이므로 전체의 $\\dfrac{4}{12} = \\dfrac{1}{3}$입니다. 따라서 옳습니다.\n③ 두 점수가 같은 학생은 $(60, 60), (70, 70), (80, 80)$의 $3$명입니다.\n④ 두 점수가 모두 $80$점 이상인 학생은 $(80, 80), (80, 90), (90, 80), (90, 100), (100, 90)$의 $5$명입니다.\n⑤ $x$가 커질수록 $y$도 대체로 커지므로 양의 상관관계가 있습니다.\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "발문에 판단에 필요한 순서쌍을 모두 제시하였다."
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "순서쌍으로 직접 계산하였다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "12개의 순서쌍 자료에서 최빈값, 대소 비교, 조건부 인원, 상관관계를 판별하는 문항",
    "primaryMethod": "각 순서쌍을 조건별로 분류해 x>y인 학생 비율 4/12=1/3이 옳음을 확인한다.",
    "decisiveStep": "4 / 12 = 1/3",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "rpmPrimaryRecordId": "M3-RPM-088",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 산점도 해석",
    "tags": [
      "조건 만족 비율",
      "평균 조건",
      "차 조건"
    ],
    "content": "어느 양궁 동아리 학생 $20$명이 $1$차, $2$차 시기에 쏜 점수 $(x, y)$를 조사한 결과, 두 점수가 모두 $5$점 이상인 학생 $10$명의 점수는 다음과 같았다.<br>$$(5, 6),\\ (5, 9),\\ (6, 7),\\ (6, 9),\\ (7, 5),\\ (7, 9),\\ (8, 6),\\ (8, 9),\\ (9, 8),\\ (10, 9)$$<br>(단, 나머지 $10$명은 두 점수의 평균이 모두 $6$점 미만이다.)<br>전체 학생 $20$명 중에서 다음 두 조건을 모두 만족시키는 학생의 비율은? (4점)<br>(가) $2$차 점수가 $1$차 점수보다 $2$점 이상 높다.<br>(나) 두 점수의 평균이 $7$점 이상이다.",
    "choices": [
      "$\\dfrac{1}{20}$",
      "$\\dfrac{1}{10}$",
      "$\\dfrac{3}{20}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "③",
    "solution": "조건 (가)는 $y - x \\ge 2$이고, 조건 (나)는 $\\dfrac{x+y}{2} \\ge 7$, 즉 $x + y \\ge 14$입니다.\n나머지 $10$명은 평균이 $6$점 미만이므로 조건 (나)를 만족시킬 수 없습니다.\n주어진 $10$개의 순서쌍 중 $y - x \\ge 2$와 $x + y \\ge 14$를 모두 만족시키는 점은\n$$(5, 9),\\ (6, 9),\\ (7, 9)$$\n의 $3$명입니다.\n따라서 전체 학생 $20$명에 대한 비율은 $\\dfrac{3}{20}$입니다.\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "발문에 판단에 필요한 순서쌍을 모두 제시하였다."
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "순서쌍으로 직접 계산하였다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 부등식 조건을 모두 만족하는 점의 개수를 세어 전체 인원 대비 비율을 구하는 문항",
    "primaryMethod": "y-x>=2와 x+y>=14를 동시에 만족하는 3개 순서쌍을 찾아 3/20을 계산한다.",
    "decisiveStep": "만족 학생 3명 / 전체 20명 = 3/20",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [
      "COND_MULTI_FILTER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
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
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각과 정다각형",
    "tags": [
      "정구각형",
      "중심각",
      "원주각",
      "서술형"
    ],
    "content": "원 $O$에 내접하는 정구각형 $ABCDEFGHI$에서 $\\angle BAF$의 크기를 구하고, 그 과정을 서술하시오. (4점)",
    "choices": [],
    "answer": "$80^\\circ$",
    "solution": "정구각형 $ABCDEFGHI$가 원 $O$에 내접하므로 원둘레는 길이가 같은 $9$개의 호로 나누어집니다.\n따라서 이웃한 두 꼭짓점이 이루는 한 호에 대한 중심각의 크기는\n$$360^\\circ \\div 9 = 40^\\circ$$\n$\\angle BAF$는 꼭짓점 $A$를 포함하지 않는 호 $\\overset{\\frown}{BF}$에 대한 원주각이고, 호 $\\overset{\\frown}{BF}$는 정구각형의 변 $4$개($\\overline{BC}, \\overline{CD}, \\overline{DE}, \\overline{EF}$)에 해당하는 호로 이루어져 있습니다.\n그러므로 호 $\\overset{\\frown}{BF}$에 대한 중심각의 크기는 $4 \\times 40^\\circ = 160^\\circ$입니다.\n따라서 원주각의 성질에 의해\n$$\\angle BAF = \\dfrac{1}{2} \\times 160^\\circ = 80^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정구각형의 등분 호 중심각과 원주각 관계를 서술하는 기본 서술형 문항",
    "primaryMethod": "한 변 호의 중심각 40°를 구하고 4개 호를 보는 원주각 ∠BAF=80°를 도출한다.",
    "decisiveStep": "4 × (360° ÷ 9) ÷ 2 = 80°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각과 직각삼각형",
    "tags": [
      "지름",
      "피타고라스 정리",
      "특수각",
      "원의 넓이",
      "서술형"
    ],
    "content": "원 $O$에 내접하는 삼각형 $ABC$에서 $\\overline{AQ}$는 원 $O$의 지름이고, 꼭짓점 $A$에서 변 $BC$에 내린 수선의 발을 $H$라고 하자. $\\overline{AB} = 4$, $\\overline{AC} = 2\\sqrt{7}$, $\\overline{BH} = 2$일 때, 원 $O$의 넓이를 구하고, 그 과정을 서술하시오. (6점)",
    "choices": [],
    "answer": "$\\dfrac{28}{3}\\pi$",
    "solution": "$\\overline{AH} \\perp \\overline{BC}$이므로 삼각형 $ABH$는 직각삼각형입니다.\n피타고라스 정리에 의해 $\\overline{AH}^2 = \\overline{AB}^2 - \\overline{BH}^2 = 4^2 - 2^2 = 12$이므로 $\\overline{AH} = 2\\sqrt{3}$입니다.\n직각삼각형 $ABH$에서 세 변의 길이의 비가 $\\overline{BH} : \\overline{AH} : \\overline{AB} = 2 : 2\\sqrt{3} : 4 = 1 : \\sqrt{3} : 2$이므로 $\\angle ABC = \\angle ABH = 60^\\circ$입니다.\n$\\angle AQC$와 $\\angle ABC$는 모두 호 $\\overset{\\frown}{AC}$에 대한 원주각이므로 $\\angle AQC = 60^\\circ$입니다.\n또한 $\\overline{AQ}$가 원 $O$의 지름이므로 $\\angle ACQ = 90^\\circ$이고, 직각삼각형 $ACQ$에서 $\\angle CAQ = 30^\\circ$입니다.\n특수각의 직각삼각형의 변의 비에 의해 $\\overline{AC} : \\overline{AQ} = \\sqrt{3} : 2$이므로\n$$\\overline{AQ} = \\overline{AC} \\times \\dfrac{2}{\\sqrt{3}} = 2\\sqrt{7} \\times \\dfrac{2}{\\sqrt{3}} = \\dfrac{4\\sqrt{21}}{3}$$\n따라서 원 $O$의 반지름의 길이는 $r = \\dfrac{\\overline{AQ}}{2} = \\dfrac{2\\sqrt{21}}{3}$이므로, 원 $O$의 넓이는\n$$\\pi r^2 = \\pi \\left(\\dfrac{2\\sqrt{21}}{3}\\right)^2 = \\dfrac{28}{3}\\pi$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_신흥중_2학기_기말_중3_유사4_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선과 피타고라스 정리로 특수각 60도를 찾고 지름 원주각으로 반지름을 구하는 고난도 서술형",
    "primaryMethod": "직각삼각형 ABH에서 1:√3:2 비로 ∠B=60°를 구하고, 직각삼각형 ACQ에서 지름 AQ와 원 넓이를 구한다.",
    "decisiveStep": "r = 2√21/3 => 넓이 = 28π/3",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES",
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPOSITE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
    "image": "assets/images/25_신흥중_2학기_기말_중3_유사4/q22-problem.svg",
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
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "중앙값",
      "평균",
      "분산",
      "이차방정식",
      "서술형"
    ],
    "content": "세 수 $a, b, c$ ($a < b < c$)의 중앙값은 $6$, 평균은 $7$, 분산은 $14$일 때, $a, b, c$의 값을 각각 구하고, 그 과정을 서술하시오. (6점)",
    "choices": [],
    "answer": "$a=3,\\ b=6,\\ c=12$",
    "solution": "$a < b < c$이고 중앙값이 $6$이므로 $b = 6$입니다.\n세 수의 평균이 $7$이므로 $\\dfrac{a+6+c}{3} = 7$에서 $a + c = 15$, 즉 $c = 15 - a$입니다.\n분산이 $14$이므로 편차의 제곱의 합은 $3 \\times 14 = 42$입니다.\n$$(a-7)^2 + (6-7)^2 + (c-7)^2 = 42 \\implies (a-7)^2 + (c-7)^2 = 41$$\n여기에 $c = 15 - a$를 대입하면\n$$(a-7)^2 + (8-a)^2 = 41$$\n$$2a^2 - 30a + 113 = 41 \\implies a^2 - 15a + 36 = 0$$\n$$(a-3)(a-12) = 0$$\n$a < b = 6$이므로 $a = 3$이고, $c = 15 - 3 = 12$입니다.\n따라서 $a=3, b=6, c=12$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중앙값, 평균, 분산 조건을 이차방정식으로 연립해 세 수를 구하는 고난도 서술형",
    "primaryMethod": "b=6, a+c=15를 분산식에 대입하여 이차방정식 a^2-15a+36=0을 풀어 a=3, c=12를 구한다.",
    "decisiveStep": "(a-3)(a-12)=0 (a<6) => a=3, b=6, c=12",
    "crossConceptKeys": [
      "CC_STATISTICS",
      "CC_QUADRATIC_EQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPOSITE",
    "hold": false,
    "sourceVariationType": "NUMERIC_EVOLVE",
    "rpmPrimaryRecordId": "M3-RPM-084",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 산점도 해석",
    "tags": [
      "상위 비율",
      "평균 계산",
      "서술형"
    ],
    "content": "다음 자료는 읽기와 듣기를 각각 $10$점 만점으로 평가하는 영어 능력 시험에서 응시자 $12$명의 (읽기 점수, 듣기 점수)를 순서쌍으로 나타낸 것이다.<br>$$(10, 8),\\ (9, 9),\\ (8, 10),\\ (9, 7),\\ (7, 9),\\ (8, 8),\\ (7, 7),\\ (8, 5),\\ (6, 7),\\ (5, 7),\\ (6, 5),\\ (4, 6)$$<br>듣기 점수와 읽기 점수의 평균으로 등수를 매겨 상위 $50\\%$ 이내에 드는 사람을 합격시킨다고 할 때, 합격한 사람들의 듣기 점수의 평균을 구하고, 그 과정을 서술하시오. (4점)",
    "choices": [],
    "answer": "$8.5$",
    "solution": "두 점수의 평균이 높을수록 두 점수의 합도 크므로, 상위 $50\\%$인 $12 \\times \\dfrac{50}{100} = 6$명은 두 점수의 합이 큰 순서대로 $6$명입니다.\n각 순서쌍에서 (읽기 점수 $+$ 듣기 점수)를 계산하면 상위 $6$명의 점수는\n$(10, 8)$ 합 $18$, $(9, 9)$ 합 $18$, $(8, 10)$ 합 $18$, $(9, 7)$ 합 $16$, $(7, 9)$ 합 $16$, $(8, 8)$ 합 $16$입니다. (다음 순위 $(7, 7)$은 합 $14$)\n따라서 합격자 $6$명의 듣기 점수의 합은\n$$8 + 9 + 10 + 7 + 9 + 8 = 51$$\n그러므로 합격한 사람들의 듣기 점수의 평균은 $\\dfrac{51}{6} = 8.5$점입니다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "발문에 판단에 필요한 순서쌍을 모두 제시하였다."
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "순서쌍으로 직접 계산하였다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점수의 합으로 상위 50% 합격자를 가려낸 뒤 듣기 점수의 평균을 구하는 서술형",
    "primaryMethod": "점수 합이 큰 상위 6명(합 16 이상)을 선정하고 그들의 듣기 점수 합 51을 6으로 나누어 8.5를 구한다.",
    "decisiveStep": "(8+9+10+7+9+8) ÷ 6 = 8.5",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "rpmPrimaryRecordId": "M3-RPM-088",
    "problemTypeKey": null,
    "templateKey": null
  }
];
