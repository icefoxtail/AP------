window.examTitle = "22_연향중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2022 연향중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "22_연향중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/22_연향중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100,
  "ans_seq": [
    4,
    2,
    1,
    3,
    2,
    5,
    1,
    1,
    2,
    3,
    3,
    5,
    4,
    4,
    5,
    1,
    3,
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
      "원주각",
      "중심각",
      "큰 호"
    ],
    "content": "그림의 원 $O$에서 점 $C$는 작은 호 $\\overset{\\frown}{AB}$ 위의 점이고, 큰 호 $\\overset{\\frown}{AB}$에 대한 원주각 $\\angle ACB = 128^\\circ$일 때, 작은 호 $\\overset{\\frown}{AB}$에 대한 중심각 $\\angle AOB$의 크기는? [3점]",
    "choices": [
      "$64^\\circ$",
      "$96^\\circ$",
      "$100^\\circ$",
      "$104^\\circ$",
      "$128^\\circ$"
    ],
    "answer": "④",
    "solution": "원주각 $\\angle ACB = 128^\\circ$는 점 $C$를 포함하지 않는 큰 호 $\\overset{\\frown}{AB}$에 대한 원주각이므로, 큰 호 $\\overset{\\frown}{AB}$에 대한 중심각의 크기는\n$$2 \\times 128^\\circ = 256^\\circ$$\n입니다.\n원 전체의 중심각의 크기는 $360^\\circ$이므로 작은 호 $\\overset{\\frown}{AB}$에 대한 중심각의 크기는\n$$\\angle AOB = 360^\\circ - 256^\\circ = 104^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 호의 원주각으로부터 작은 호의 중심각을 역산하는 기본 문항",
    "primaryMethod": "큰 호의 중심각 2×128°=256°를 구하고 360°에서 빼서 ∠AOB=104°를 구한다.",
    "decisiveStep": "360° - 2×128° = 104°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_01"
    },
    "image": "assets/images/22_연향중_2학기_기말_중3_유사2/q01-problem.svg",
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
      "접선과 현이 이루는 각",
      "각의 이등분선"
    ],
    "content": "그림에서 $\\overline{AB}$는 반원 $O$의 지름이고 직선 $BP$는 점 $B$에서의 접선이다. $\\overline{PD}$가 $\\angle APB$의 이등분선이고 $\\angle CAB = 34^\\circ$일 때, $\\angle CED$의 크기는? (단, 점 $E$는 두 선분 $BC, PD$의 교점이고, 점 $C$는 선분 $AP$가 반원과 만나는 $A$ 이외의 점이고 $D$는 지름 $AB$ 위의 점이다.) [4점]",
    "choices": [
      "$104^\\circ$",
      "$118^\\circ$",
      "$120^\\circ$",
      "$124^\\circ$",
      "$132^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\overline{AB}$가 반원 $O$의 지름이므로 $\\angle ACB = 90^\\circ$이고, 직선 $BP$는 점 $B$에서의 접선이므로 $\\angle ABP = 90^\\circ$입니다.\n직각삼각형 $ABP$에서 $\\angle APB = 90^\\circ - 34^\\circ = 56^\\circ$이고, $\\overline{PD}$가 $\\angle APB$의 이등분선이므로 $\\angle EPB = \\dfrac{56^\\circ}{2} = 28^\\circ$입니다.\n또한 접선 $BP$와 현 $BC$가 이루는 각은 호 $\\overset{\\frown}{BC}$에 대한 원주각 $\\angle BAC$와 같으므로 $\\angle CBP = 34^\\circ$입니다.\n$\\triangle BEP$에서 $\\angle BEP = 180^\\circ - (34^\\circ + 28^\\circ) = 118^\\circ$이고, 맞꼭지각의 크기는 같으므로 $\\angle CED = \\angle BEP = 118^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_기말_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠CAB가 주어졌을 때 지름 원주각, 접선-현 각, 각의 이등분선, 맞꼭지각을 거쳐 ∠CED를 구하는 역산 심화 문항",
    "primaryMethod": "∠APB=56°의 절반 28°와 접선-현 각 34°로 △BEP의 ∠BEP=118°를 구한다.",
    "decisiveStep": "∠EPB=28°, ∠CBP=34° => ∠CED = 180° - 62° = 118°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_02"
    },
    "image": "assets/images/22_연향중_2학기_기말_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 5,
    "score": 5,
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
      "접선과 중심각",
      "원주각"
    ],
    "content": "그림의 원 $O$에서 두 점 $A, B$는 원 밖의 점 $P$에서 원 $O$에 그은 두 접선의 접점이다. 큰 호 $\\overset{\\frown}{AB}$ 위의 점 $C$에 대하여 $\\angle ACB = 68^\\circ$일 때, $\\angle APB$의 크기는? [5점]",
    "choices": [
      "$44^\\circ$",
      "$48^\\circ$",
      "$52^\\circ$",
      "$56^\\circ$",
      "$68^\\circ$"
    ],
    "answer": "①",
    "solution": "작은 호 $\\overset{\\frown}{AB}$에 대한 원주각 $\\angle ACB = 68^\\circ$이므로 중심각 $\\angle AOB = 2 \\times 68^\\circ = 136^\\circ$입니다.\n점 $A, B$가 접점이므로 $\\angle OAP = \\angle OBP = 90^\\circ$입니다.\n사각형 $OAPB$의 네 내각의 크기의 합은 $360^\\circ$이므로\n$$\\angle APB = 180^\\circ - \\angle AOB = 180^\\circ - 136^\\circ = 44^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각 ∠ACB가 주어졌을 때 두 접선이 이루는 각 ∠APB를 역산하는 문항",
    "primaryMethod": "중심각 ∠AOB=136°를 구한 뒤 사각형 OAPB 내각 합으로 ∠APB=44°를 구한다.",
    "decisiveStep": "∠AOB = 2×68° = 136° => ∠APB = 180° - 136° = 44°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_03"
    },
    "image": "assets/images/22_연향중_2학기_기말_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 5,
    "score": 5,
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
      "원에 내접하는 사각형",
      "삼각형의 내각"
    ],
    "content": "그림에서 $\\square ABCD$는 원에 내접하고, 점 $P$는 두 선분 $AD$와 $BC$의 연장선의 교점이다. 세 점 $P,D,A$와 세 점 $P,C,B$는 각각 이 순서로 한 직선 위에 있다. $\\angle ABC = 74^\\circ$, $\\angle APB = 26^\\circ$일 때, $\\angle BCD$의 크기는? [5점]",
    "choices": [
      "$80^\\circ$",
      "$96^\\circ$",
      "$100^\\circ$",
      "$104^\\circ$",
      "$106^\\circ$"
    ],
    "answer": "③",
    "solution": "$\\triangle ABP$에서 세 내각의 크기의 합은 $180^\\circ$이므로\n$$\\angle BAD = 180^\\circ - (74^\\circ + 26^\\circ) = 80^\\circ$$\n입니다.\n사각형 $ABCD$가 원에 내접하므로 마주 보는 두 내각의 합은 $180^\\circ$입니다.\n따라서 $\\angle BCD = 180^\\circ - 80^\\circ = 100^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 P의 각 ∠APB가 주어졌을 때 내접 사각형의 내각 ∠BCD를 역산하는 문항",
    "primaryMethod": "△ABP에서 ∠BAD=80°를 구한 뒤 내접 사각형 대각 합 180°로 ∠BCD=100°를 구한다.",
    "decisiveStep": "∠BAD = 180° - (74° + 26°) = 80° => ∠BCD = 100°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_04"
    },
    "image": "assets/images/22_연향중_2학기_기말_중3_유사2/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-077",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
      "접선과 현이 이루는 각",
      "원주각"
    ],
    "content": "그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이며, 세 점 $P, C, A$는 이 순서로 한 직선 위에 있고 $A,C$는 원 위의 점이다. $\\angle APT = 36^\\circ$, $\\angle CAT = 30^\\circ$일 때, 작은 호 $\\overset{\\frown}{AT}$ 위의 점 $B$에 대하여 $\\angle ABT$의 크기는? [5점]",
    "choices": [
      "$96^\\circ$",
      "$114^\\circ$",
      "$120^\\circ$",
      "$124^\\circ$",
      "$132^\\circ$"
    ],
    "answer": "②",
    "solution": "접선 $PT$와 현 $CT$가 이루는 각 $\\angle PTC$는 호 $\\overset{\\frown}{CT}$에 대한 원주각 $\\angle CAT$와 같으므로 $\\angle PTC = 30^\\circ$입니다.\n$\\triangle PCT$의 세 내각의 합에서\n$$\\angle PCT = 180^\\circ - (36^\\circ + 30^\\circ) = 114^\\circ$$\n이고, $P, C, A$가 한 직선 위에 있으므로 $\\angle ACT = 180^\\circ - 114^\\circ = 66^\\circ$입니다.\n사각형 $ACBT$가 원에 내접하므로 마주 보는 두 내각의 합은 $180^\\circ$입니다.\n따라서 $\\angle ABT = 180^\\circ - 66^\\circ = 114^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠APT가 주어졌을 때 접선-현 각과 내접 사각형 성질을 이용해 둔각 원주각 ∠ABT를 역산하는 심화 문항",
    "primaryMethod": "접선-현 각 ∠PTC=30°로 ∠PCT=114°, ∠ACT=66°를 구한 뒤 내접 사각형 ACBT로 ∠ABT=114°를 구한다.",
    "decisiveStep": "∠PTC=30° => ∠ACT=66° => ∠ABT=114°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_05"
    },
    "image": "assets/images/22_연향중_2학기_기말_중3_유사2/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 6,
    "score": 6,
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
      "접선과 현이 이루는 각",
      "이등변삼각형"
    ],
    "content": "원 $O$ 위의 한 점 $C$에서의 접선과 지름 $\\overline{AB}$의 연장선의 교점을 $P$라 하자. $\\angle BAC = 30^\\circ$이고 $\\overline{CP} = 8\\sqrt{3}$일 때, 원 $O$의 지름 $\\overline{AB}$의 길이는? [6점]",
    "choices": [
      "$8$",
      "$12$",
      "$8\\sqrt{3}$",
      "$15$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{AB}$가 원 $O$의 지름이므로 $\\angle ACB = 90^\\circ$이고, 직각삼각형 $ABC$에서 $\\angle ABC = 60^\\circ$입니다.\n접선 $CP$와 현 $CB$가 이루는 각 $\\angle BCP$는 호 $\\overset{\\frown}{BC}$에 대한 원주각 $\\angle BAC$와 같으므로 $\\angle BCP = 30^\\circ$입니다.\n$\\triangle BCP$에서 외각 $\\angle ABC = 60^\\circ$이므로 $\\angle BPC = 60^\\circ - 30^\\circ = 30^\\circ$입니다.\n따라서 $\\triangle BCP$는 $\\overline{BC} = \\overline{BP}$인 이등변삼각형이고, 직각삼각형 $ACP$에서 $\\angle CAP = 30^\\circ$, $\\angle ACP = 90^\\circ + 30^\\circ = 120^\\circ$이므로 $\\overline{AC} = \\overline{CP} = 8\\sqrt{3}$입니다.\n직각삼각형 $ABC$에서 $\\overline{AB} = \\dfrac{\\overline{AC}}{\\cos 30^\\circ} = 8\\sqrt{3} \\times \\dfrac{2}{\\sqrt{3}} = 16$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 길이 CP가 주어졌을 때 원의 지름 AB를 역산하는 문항",
    "primaryMethod": "∠ACP=120°, ∠CAP=30°, ∠CPA=30°인 이등변삼각형에서 AC=CP=8√3을 얻고 AB=16을 구한다.",
    "decisiveStep": "AC = CP = 8√3 => AB = 8√3 / cos30° = 16",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_06"
    },
    "image": "assets/images/22_연향중_2학기_기말_중3_유사2/q06-problem.svg",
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
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "중앙값",
      "대푯값"
    ],
    "content": "다음 $6$개의 자료의 중앙값이 $19$일 때, $x$의 값은? [4점]<br>$$11,\\; 15,\\; 18,\\; 22,\\; 25,\\; x$$",
    "choices": [
      "$20$",
      "$19$",
      "$18$",
      "$17$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$x$를 제외한 $5$개의 자료를 작은 값부터 나열하면 $11, 15, 18, 22, 25$입니다.\n전체 $6$개 자료의 중앙값은 작은 순서로 $3$번째 값과 $4$번째 값의 평균이므로, 만약 $x \\le 18$이면 중앙값은 $\\dfrac{15 + 18}{2} = 16.5$이고, $x \\ge 22$이면 중앙값은 $\\dfrac{18 + 22}{2} = 20$이 되어 $19$가 될 수 없습니다.\n따라서 $18 < x < 22$이고, 중앙값은 $\\dfrac{18 + x}{2} = 19$이므로 $18 + x = 38$, 즉 $x = 20$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중앙값이 주어졌을 때 미지 변량 x의 값을 경우를 나누어 역산하는 문항",
    "primaryMethod": "x의 위치에 따른 3·4번째 값의 평균을 비교해 18<x<22임을 확인하고 (18+x)/2=19에서 x=20을 구한다.",
    "decisiveStep": "(18 + x)/2 = 19 => x = 20",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_07"
    },
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "대푯값의 뜻과 성질"
    ],
    "content": "대푯값에 대한 설명으로 옳은 것은? [5점]",
    "choices": [
      "자료에 매우 큰 값이 포함되어 있을 때는 평균보다 중앙값이 대푯값으로 더 적절할 수 있다.",
      "최빈값은 자료에 관계없이 항상 $1$개만 존재한다.",
      "평균은 자료에 포함된 극단적인 값의 영향을 받지 않는다.",
      "변량이 $9$개일 때 중앙값은 크기순으로 나열한 $4$번째 값과 $5$번째 값의 평균이다.",
      "모든 변량이 같은 수로 이루어진 자료에서는 평균과 중앙값이 서로 다르다."
    ],
    "answer": "①",
    "solution": "최빈값은 여러 개가 존재하거나 없을 수도 있으며, 평균은 극단값의 영향을 크게 받습니다.\n변량이 $9$개(홀수 개)일 때 중앙값은 크기순으로 나열한 $5$번째 값이며, 모든 변량이 같으면 평균과 중앙값은 모두 그 값으로 같습니다.\n반면 자료에 매우 큰 값이 포함되어 있을 때는 평균이 크게 치우치므로 중앙값이 대푯값으로 더 적절할 수 있습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것을 고르는 원본에서 옳은 설명 1개를 고르는 형식으로 전환한 문항",
    "primaryMethod": "평균·중앙값·최빈값의 정의와 극단값 영향 여부를 대조해 참인 진술을 판별한다.",
    "decisiveStep": "극단값 포함 시 중앙값이 평균보다 적절",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_08"
    },
    "rpmPrimaryRecordId": "M3-RPM-082",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "최빈값",
      "대푯값"
    ],
    "content": "다음 $8$개의 자료의 최빈값이 $11$ 하나뿐일 때, $x$의 값은? [4점]<br>$$5,\\; 8,\\; 11,\\; 6,\\; 8,\\; 11,\\; 4,\\; x$$",
    "choices": [
      "$12$",
      "$11$",
      "$8$",
      "$6$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$x$를 제외한 $7$개의 자료에서 $8$과 $11$이 각각 $2$번씩 나타나고, $4, 5, 6$은 각각 $1$번씩 나타납니다.\n이 자료의 최빈값이 $11$ 하나뿐이려면 $11$의 도수가 다른 모든 값의 도수보다 커야 하므로 $x = 11$이어야 합니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유일한 최빈값 조건으로부터 미지 변량 x를 구하는 역산 문항",
    "primaryMethod": "8과 11이 각각 2회씩인 상태에서 최빈값이 11 하나뿐이려면 x=11이어야 함을 확인한다.",
    "decisiveStep": "8(2회), 11(2회) => x=11이어야 11이 3회로 유일한 최빈값",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_09"
    },
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
    "templateKey": null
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
      "산포도",
      "편차",
      "분산",
      "표준편차"
    ],
    "content": "편차와 산포도에 대한 설명으로 옳은 것은? [4점]",
    "choices": [
      "편차의 총합은 자료의 크기에 따라 양수가 될 수도 있다.",
      "분산이 클수록 자료가 평균에 가까이 모여 있다.",
      "편차의 절댓값이 클수록 그 변량은 평균에서 멀리 떨어져 있다.",
      "표준편차는 항상 음의 값을 가진다.",
      "편차가 양수인 변량은 평균보다 작은 값이다."
    ],
    "answer": "③",
    "solution": "편차의 총합은 항상 $0$이고, 분산이 작을수록 자료가 평균에 가까이 모여 있습니다.\n표준편차는 분산의 음이 아닌 제곱근이므로 $0$ 이상의 값이고, 편차는 $(\\text{변량}) - (\\text{평균})$이므로 편차가 양수이면 그 변량은 평균보다 큽니다.\n편차의 절댓값은 변량과 평균 사이의 거리를 뜻하므로 절댓값이 클수록 평균에서 멀리 떨어져 있습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것을 고르는 원본에서 산포도·편차의 옳은 성질을 고르는 형식으로 전환한 문항",
    "primaryMethod": "편차의 정의와 합 0, 분산·표준편차의 의미를 대조해 참인 진술을 고른다.",
    "decisiveStep": "|편차| = |변량-평균| => 클수록 평균에서 멀다",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_10"
    },
    "rpmPrimaryRecordId": "M3-RPM-083",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "편차",
      "분산",
      "표준편차"
    ],
    "content": "어떤 자료의 $5$개 변량에 대한 편차가 차례대로 다음과 같을 때, 이 자료의 표준편차는? [5점]<br>$$-5,\\; 1,\\; 2,\\; -1,\\; a$$",
    "choices": [
      "$\\sqrt{2}$",
      "$\\sqrt{6}$",
      "$2\\sqrt{2}$",
      "$2\\sqrt{3}$",
      "$8$"
    ],
    "answer": "③",
    "solution": "편차의 총합은 항상 $0$이므로\n$$(-5) + 1 + 2 + (-1) + a = 0 \\implies -3 + a = 0 \\implies a = 3$$\n입니다.\n분산은 편차의 제곱의 평균이므로\n$$\\dfrac{(-5)^2 + 1^2 + 2^2 + (-1)^2 + 3^2}{5} = \\dfrac{25 + 1 + 4 + 1 + 9}{5} = \\dfrac{40}{5} = 8$$\n입니다.\n따라서 구하는 표준편차는 $\\sqrt{8} = 2\\sqrt{2}$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분산을 묻는 원본에서 편차 합으로 미지 편차를 구한 뒤 표준편차까지 구하도록 목표를 확장한 문항",
    "primaryMethod": "편차 합 0에서 a=3을 구하고 분산 8을 계산한 뒤 양의 제곱근 2√2를 구한다.",
    "decisiveStep": "a=3 => 분산 40/5=8 => 표준편차 2√2",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_11"
    },
    "rpmPrimaryRecordId": "M3-RPM-085",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 6,
    "score": 6,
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
      "평균과 표준편차의 성질"
    ],
    "content": "세 변량 $2a - 3$, $2b - 3$, $2c - 3$의 평균이 $11$이고 표준편차가 $6$일 때, 세 변량 $a, b, c$의 평균을 $m$, 표준편차를 $s$라 하자. $m + s$의 값은? [6점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "세 변량 $a, b, c$의 평균이 $m$, 표준편차가 $s$이면, $2a - 3, 2b - 3, 2c - 3$의 평균은 $2m - 3$이고 표준편차는 $2s$입니다.\n따라서\n$$2m - 3 = 11 \\implies 2m = 14 \\implies m = 7$$\n$$2s = 6 \\implies s = 3$$\n이므로 $m + s = 7 + 3 = 10$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변환된 자료의 평균과 표준편차가 주어졌을 때 원래 자료의 평균·표준편차를 역산하는 문항",
    "primaryMethod": "2m-3=11과 2s=6에서 원래 평균 m=7, 표준편차 s=3을 역산해 합 10을 구한다.",
    "decisiveStep": "2m-3=11 => m=7, 2s=6 => s=3 => m+s=10",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_12"
    },
    "rpmPrimaryRecordId": "M3-RPM-085",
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
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 산점도와 상관관계",
    "tags": [
      "산점도",
      "자료 해석"
    ],
    "content": "[13~14] 다음은 학생 $20$명의 $1$차($x$), $2$차($y$) 수학 퀴즈 점수(각 $20$점 만점)의 순서쌍 $(x, y)$를 나타낸 것이다. 물음에 답하시오.<br>$(10, 11), (11, 10), (11, 14), (12, 12)$<br>$(12, 16), (13, 11), (13, 17), (14, 13)$<br>$(14, 18), (15, 12), (15, 15), (15, 19)$<br>$(16, 14), (16, 17), (16, 19), (17, 14)$<br>$(17, 15), (18, 13), (18, 16), (19, 17)$<br>$2$차 점수가 $1$차 점수보다 $3$점 이상 높은 학생 수는? [4점]",
    "choices": [
      "$3$명",
      "$4$명",
      "$5$명",
      "$6$명",
      "$7$명"
    ],
    "answer": "④",
    "solution": "$2$차 점수 $y$가 $1$차 점수 $x$보다 $3$점 이상 높은 경우는 $y - x \\ge 3$을 만족하는 순서쌍입니다.\n주어진 $20$개의 순서쌍에서 $y - x \\ge 3$인 것을 찾으면\n$$(11, 14),\\; (12, 16),\\; (13, 17),\\; (14, 18),\\; (15, 19),\\; (16, 19)$$\n의 모두 $6$명입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 y>x 비교에서 y-x>=3이라는 차이 조건으로 발전시킨 산점도 해석 문항",
    "primaryMethod": "주어진 20개 순서쌍 중 y-x>=3을 만족하는 쌍을 빠짐없이 세어 6명임을 구한다.",
    "decisiveStep": "y - x >= 3인 점 6개",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_13"
    },
    "rpmPrimaryRecordId": "M3-RPM-088",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 산점도와 상관관계",
    "tags": [
      "산점도",
      "백분율"
    ],
    "content": "다음 순서쌍 (1차 점수, 2차 점수) 자료의 학생 $20$명 중에서 $1$차 점수와 $2$차 점수의 평균이 $16$점 이상인 학생은 전체의 몇 $\\%$인가? [5점]<br>$(10, 11), (11, 10), (11, 14), (12, 12)$<br>$(12, 16), (13, 11), (13, 17), (14, 13)$<br>$(14, 18), (15, 12), (15, 15), (15, 19)$<br>$(16, 14), (16, 17), (16, 19), (17, 14)$<br>$(17, 15), (18, 13), (18, 16), (19, 17)$",
    "choices": [
      "$20\\%$",
      "$25\\%$",
      "$30\\%$",
      "$35\\%$",
      "$40\\%$"
    ],
    "answer": "④",
    "solution": "$1$차 점수 $x$와 $2$차 점수 $y$의 평균이 $16$점 이상이려면 $\\dfrac{x + y}{2} \\ge 16$, 즉 $x + y \\ge 32$이어야 합니다.\n주어진 $20$개의 순서쌍 중 $x + y \\ge 32$인 것을 찾으면\n$$(14, 18),\\; (15, 19),\\; (16, 17),\\; (16, 19),\\; (17, 15),\\; (18, 16),\\; (19, 17)$$\n의 모두 $7$명입니다.\n따라서 전체 $20$명 중 비율은 $\\dfrac{7}{20} \\times 100 = 35\\%$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균 16점 이상 조건을 합 32 이상 부등식으로 변환해 백분율을 구하는 문항",
    "primaryMethod": "x+y>=32인 순서쌍 7개를 찾아 7/20 × 100 = 35%를 구한다.",
    "decisiveStep": "x+y >= 32 (7명) => 7/20 × 100 = 35%",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_14"
    },
    "rpmPrimaryRecordId": "M3-RPM-088",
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
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 산점도와 상관관계",
    "tags": [
      "산점도",
      "중앙값"
    ],
    "content": "다음은 학생 $12$명이 평가한 수업 흥미도($x$점)와 만족도($y$점)의 순서쌍 $(x, y)$를 나타낸 것이다. 만족도에 $4$점 이상을 준 학생들의 흥미도 점수의 중앙값은? [4점]<br>$(1, 2), (1, 3), (2, 2), (2, 4)$<br>$(3, 2), (3, 3), (3, 4), (4, 4)$<br>$(4, 5), (5, 3), (5, 4), (5, 5)$",
    "choices": [
      "$2$점",
      "$2.5$점",
      "$3$점",
      "$3.5$점",
      "$4$점"
    ],
    "answer": "⑤",
    "solution": "만족도 점수 $y$가 $4$점 이상인 학생의 순서쌍은\n$$(2, 4),\\; (3, 4),\\; (4, 4),\\; (4, 5),\\; (5, 4),\\; (5, 5)$$\n의 $6$명입니다.\n이 $6$명의 흥미도 점수 $x$를 작은 값부터 순서대로 나열하면 $2, 3, 4, 4, 5, 5$입니다.\n자료의 개수가 $6$개이므로 중앙값은 가운데 두 값의 평균인 $\\dfrac{4 + 4}{2} = 4$점입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x<=2 조건의 평균을 구하는 원본과 반대로 y>=4 조건의 흥미도 중앙값을 구하도록 전환한 문항",
    "primaryMethod": "y>=4인 6개의 순서쌍에서 x값 2,3,4,4,5,5를 추출해 중앙값 4점을 구한다.",
    "decisiveStep": "y>=4 => x: 2,3,4,4,5,5 => 중앙값 4",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_15"
    },
    "rpmPrimaryRecordId": "M3-RPM-088",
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
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 산점도와 상관관계",
    "tags": [
      "상관관계",
      "양의 상관관계"
    ],
    "content": "다음 중 두 변량 사이의 산점도를 그렸을 때 대체로 양의 상관관계를 나타내는 것은? [4점]",
    "choices": [
      "여름철 낮 최고 기온과 냉방 전력 사용량",
      "산의 높이와 정상에서의 기온",
      "자동차의 주행 속력과 같은 거리를 가는 데 걸리는 시간",
      "학생의 생일과 수학 성적",
      "거주 지역의 강수량과 도서관 장서 수"
    ],
    "answer": "①",
    "solution": "양의 상관관계는 한 변량이 커질수록 다른 변량도 대체로 커지는 관계입니다.\n여름철 낮 최고 기온이 올라갈수록 냉방 기기 사용이 늘어 냉방 전력 사용량도 함께 증가하므로 양의 상관관계가 나타납니다.\n산의 높이와 기온, 속력과 소요 시간은 음의 상관관계이며, 생일과 수학 성적, 강수량과 장서 수는 상관관계가 없습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 상관관계를 묻는 원본에서 양의 상관관계를 판별하도록 질문 방향을 전환한 문항",
    "primaryMethod": "x가 증가할 때 y도 증가하는 실생활 두 변량 쌍을 찾는다.",
    "decisiveStep": "여름 기온 상승 -> 냉방 전력 증가 (양의 상관관계)",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_16"
    },
    "rpmPrimaryRecordId": "M3-RPM-090",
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
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 산점도와 상관관계",
    "tags": [
      "산점도",
      "상관관계 해석"
    ],
    "content": "다음은 학생 $5$명의 주당 운동 시간($x$시간)과 체지방률($y\\%$)을 조사하여 순서쌍 $(x, y)$로 나타낸 것이다. 운동 시간에 비하여 체지방률이 상대적으로 가장 낮은 학생은? [4점]<br>$$A(2, 24),\\quad B(4, 21),\\quad C(6, 13),\\quad D(8, 17),\\quad E(10, 14)$$",
    "choices": [
      "$A$",
      "$B$",
      "$C$",
      "$D$",
      "$E$"
    ],
    "answer": "③",
    "solution": "전체적으로 운동 시간 $x$가 길수록 체지방률 $y$가 낮아지는 음의 상관관계 경향을 보입니다.\n학생 $C(6, 13)$은 운동 시간이 $6$시간임에도 체지방률이 $13\\%$로, 더 오래 운동한 $D(8, 17)$과 $E(10, 14)$보다도 체지방률이 낮아 전체 추세에서 가장 아래쪽에 위치합니다.\n따라서 운동 시간에 비하여 체지방률이 상대적으로 가장 낮은 학생은 $C$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "운동 시간과 체지방률의 음의 상관관계에서 추세 대비 가장 아래쪽에 있는 점을 찾는 문항",
    "primaryMethod": "음의 상관관계 추세에서 x에 비해 y가 가장 아래로 벗어난 점 C(6, 13)를 판별한다.",
    "decisiveStep": "C(6, 13)는 D(8, 17), E(10, 14)보다도 y가 낮음",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_17"
    },
    "rpmPrimaryRecordId": "M3-RPM-088",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 산점도와 상관관계",
    "tags": [
      "상관관계",
      "음의 상관관계"
    ],
    "content": "다음 보기 중 두 변량 사이에 음의 상관관계가 있는 것만을 있는 대로 고른 것은? [3점]<br>ㄱ. 정가가 같은 상품의 할인율과 판매 가격<br>ㄴ. 학생의 발 크기와 독서량<br>ㄷ. 완전히 충전한 휴대 전화를 재충전하지 않고 사용한 시간과 남은 배터리 잔량<br>ㄹ. 농구 경기에서 $3$점 슛 성공 횟수와 득점",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "ㄱ. 할인율이 높아질수록 판매 가격은 낮아지므로 음의 상관관계가 있습니다.\nㄴ. 발 크기와 독서량 사이에는 상관관계가 없습니다.\nㄷ. 휴대 전화 사용 시간이 길어질수록 남은 배터리 잔량은 줄어들므로 음의 상관관계가 있습니다.\nㄹ. $3$점 슛 성공 횟수가 많을수록 득점이 높아지므로 양의 상관관계가 있습니다.\n따라서 음의 상관관계가 있는 것은 ㄱ, ㄷ입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상관관계 없는 보기를 고르는 원본에서 음의 상관관계 보기를 고르도록 전환한 문항",
    "primaryMethod": "ㄱ~ㄹ의 증감 방향을 각각 판정해 x가 증가할 때 y가 감소하는 ㄱ, ㄷ을 고른다.",
    "decisiveStep": "ㄱ(음), ㄴ(없음), ㄷ(음), ㄹ(양) => ㄱ, ㄷ",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_18"
    },
    "rpmPrimaryRecordId": "M3-RPM-091",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 7,
    "score": 7,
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
      "접선과 현이 이루는 각",
      "접선의 길이",
      "서술형"
    ],
    "content": "[서술형 1] 그림과 같이 직선 $TU$는 점 $A$에서 두 원에 동시에 접하는 공통접선이고, 큰 원의 현 $BC$는 점 $D$에서 작은 원에 접한다. 직선 $BC$와 접선 $TU$의 교점을 $E$라 하자. 점 $B,D,C,E$가 이 순서로 한 직선 위에 있고 $\\angle BCA = 68^\\circ$, $\\angle CAD = 36^\\circ$이면 $\\angle CBA$의 크기는 몇 도인지 풀이 과정과 답을 쓰시오. [7점]",
    "choices": [],
    "answer": "$40^\\circ$",
    "solution": "$\\angle CBA = \\alpha$라 하자.\n큰 원에서 접선 $AE$와 현 $AC$가 이루는 각은 호 $\\overset{\\frown}{AC}$에 대한 원주각 $\\angle CBA$와 같으므로 $\\angle EAC = \\alpha$입니다.\n직선 $BC$ 위의 점 $E$에 대하여 $\\angle ACE = 180^\\circ - \\angle BCA = 180^\\circ - 68^\\circ = 112^\\circ$이므로 $\\triangle AEC$에서\n$$\\angle AEC = 180^\\circ - \\alpha - 112^\\circ = 68^\\circ - \\alpha$$\n입니다.\n한편 $EA$와 $ED$는 점 $E$에서 작은 원에 그은 두 접선이므로 $\\overline{EA} = \\overline{ED}$입니다. 따라서 이등변삼각형 $AED$에서\n$$\\angle EAD = \\dfrac{180^\\circ - (68^\\circ - \\alpha)}{2} = 56^\\circ + \\dfrac{\\alpha}{2}$$\n입니다.\n그림에서 $\\angle EAD = \\angle EAC + \\angle CAD = \\alpha + 36^\\circ$이므로\n$$\\alpha + 36^\\circ = 56^\\circ + \\dfrac{\\alpha}{2} \\implies \\dfrac{\\alpha}{2} = 20^\\circ \\implies \\alpha = 40^\\circ$$\n따라서 구하는 $\\angle CBA$의 크기는 $40^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_연향중_2학기_기말_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 ∠y-∠x를 묻는 대신 ∠BCA와 ∠CAD가 주어졌을 때 ∠CBA를 방정식으로 역산하는 심화 서술형 문항",
    "primaryMethod": "∠CBA=α로 두고 접선-현 각과 작은 원 두 접선 길이 같음(이등변삼각형 AED)을 이용해 α+36°=56°+α/2 방정식을 푼다.",
    "decisiveStep": "α + 36° = 56° + α/2 => α = 40°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_19"
    },
    "image": "assets/images/22_연향중_2학기_기말_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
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
      "분산",
      "이차방정식",
      "서술형"
    ],
    "content": "[서술형 2] 다음 $5$개의 변량의 분산이 $8$일 때, 양수 $a$의 값을 구하는 풀이 과정과 답을 쓰시오. [7점]<br>$$a + 1,\\; 5,\\; 2a + 5,\\; 1,\\; 2a + 3$$",
    "choices": [],
    "answer": "$2$",
    "solution": "먼저 $5$개 변량의 평균을 구하면\n$$\\dfrac{(a + 1) + 5 + (2a + 5) + 1 + (2a + 3)}{5} = \\dfrac{5a + 15}{5} = a + 3$$\n입니다.\n각 변량에서 평균 $a + 3$을 뺀 편차는 차례대로\n$$-2,\\; 2 - a,\\; a + 2,\\; -a - 2,\\; a$$\n입니다.\n분산이 $8$이므로 편차의 제곱의 평균을 식으로 세우면\n$$\\dfrac{(-2)^2 + (2 - a)^2 + (a + 2)^2 + (-a - 2)^2 + a^2}{5} = 8$$\n분자를 정리하면 $4 + (a^2 - 4a + 4) + (a^2 + 4a + 4) + (a^2 + 4a + 4) + a^2 = 4a^2 + 4a + 16$이므로\n$$4a^2 + 4a + 16 = 40 \\implies 4a^2 + 4a - 24 = 0 \\implies a^2 + a - 6 = 0$$\n$$(a + 3)(a - 2) = 0$$\n$a$는 양수이므로 구하는 $a$의 값은 $2$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수 a가 포함된 5개 변량의 평균과 편차를 문자로 나타낸 뒤 분산 방정식(이차방정식)으로 양수 a를 구하는 심화 서술형 문항",
    "primaryMethod": "평균 a+3과 각 편차를 구한 뒤 분산=8 식 4a²+4a+16=40을 풀어 양수 a=2를 구한다.",
    "decisiveStep": "평균 a+3 => 4a²+4a-24=0 => a=2",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_20"
    },
    "rpmPrimaryRecordId": "M3-RPM-084",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 산점도와 상관관계",
    "tags": [
      "산점도",
      "자료 해석",
      "서술형"
    ],
    "content": "[서술형 3] 다음은 학생 $20$명의 과학 점수($x$)와 사회 점수($y$)를 조사하여 순서쌍 $(x, y)$로 나타낸 것이다. 다음 물음에 답하시오. (각 2점, 총 6점)<br>$(40, 80), (50, 50), (50, 60), (50, 70)$<br>$(60, 50), (60, 60), (60, 80), (70, 40)$<br>$(70, 60), (70, 70), (70, 90), (80, 50)$<br>$(80, 70), (80, 80), (80, 90), (90, 60)$<br>$(90, 80), (90, 100), (100, 70), (100, 90)$<br>(1) 과학 점수와 사회 점수가 모두 $80$점 이상인 학생 수를 $a$라 할 때, $a$의 값을 구하시오.<br>(2) 두 과목 점수의 차가 가장 큰 학생의 과학 점수를 $b$라 할 때, $b$의 값을 구하시오.<br>(3) 사회 점수가 과학 점수보다 높은 학생은 전체의 $c\\%$일 때, $c$의 값을 구하시오.",
    "choices": [],
    "answer": "$a = 5$, $b = 40$, $c = 35$",
    "solution": "(1) $x \\ge 80$이고 $y \\ge 80$인 순서쌍을 찾으면 $(80, 80), (80, 90), (90, 80), (90, 100), (100, 90)$의 $5$명이므로 $a = 5$입니다.\n(2) 각 학생의 두 과목 점수의 차 $|x - y|$를 비교하면 $(40, 80)$의 차가 $|40 - 80| = 40$점으로 가장 큽니다. 이때 과학 점수는 $40$점이므로 $b = 40$입니다.\n(3) 사회 점수가 과학 점수보다 높은($y > x$) 순서쌍은 $(40, 80), (50, 60), (50, 70), (60, 80), (70, 90), (80, 90), (90, 100)$의 $7$명입니다.\n전체 $20$명 중 비율은 $\\dfrac{7}{20} \\times 100 = 35\\%$이므로 $c = 35$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "과목 기준(80점 이상)과 수치 구성을 새롭게 바꾼 산점도 종합 서술형 문항",
    "primaryMethod": "세 조건(x>=80∧y>=80, max|x-y|, y>x 비율)에 해당하는 순서쌍을 각각 분류해 a=5, b=40, c=35를 구한다.",
    "decisiveStep": "a=5, b=40, c=35",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_YH_2F_U2_21"
    },
    "rpmPrimaryRecordId": "M3-RPM-088",
    "problemTypeKey": null,
    "templateKey": null
  }
];
