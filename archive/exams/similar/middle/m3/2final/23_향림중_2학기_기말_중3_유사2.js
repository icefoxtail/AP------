window.examTitle = "23_향림중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2023 향림중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "23_향림중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/23_향림중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "ans_seq": [
    3,
    2,
    5,
    1,
    3,
    5,
    2,
    1,
    4,
    5,
    1,
    1,
    3,
    2,
    4,
    4,
    5,
    4,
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
    "layoutTag": "grid",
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
      "현의 길이",
      "이등변삼각형"
    ],
    "content": "원 $O$에서 중심 $O$로부터 두 현 $\\overline{AB}, \\overline{AC}$에 내린 수선의 길이가 서로 같다. $\\angle BAC = 64^\\circ$일 때, $\\angle ABC$의 크기는? [3점]",
    "choices": [
      "$32^\\circ$",
      "$52^\\circ$",
      "$58^\\circ$",
      "$64^\\circ$",
      "$116^\\circ$"
    ],
    "answer": "③",
    "solution": "원의 중심에서 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{AB} = \\overline{AC}$입니다.\n따라서 $\\triangle ABC$는 이등변삼각형이므로\n$$\\angle ABC = \\dfrac{180^\\circ - 64^\\circ}{2} = \\dfrac{116^\\circ}{2} = 58^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심에서 같은 거리에 있는 두 현의 성질로 이등변삼각형의 밑각을 구하는 기본 문항",
    "primaryMethod": "AB=AC임을 이용해 이등변삼각형 ABC의 밑각 ∠ABC를 구한다.",
    "decisiveStep": "(180° - 64°) / 2 = 58°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_01"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q01-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "현의 수직이등분선",
      "원의 둘레"
    ],
    "content": "원 $O$에서 현 $\\overline{AB}$의 길이가 $10\\sqrt{3}\\,\\mathrm{cm}$이고, 중심 $O$에서 현 $\\overline{AB}$까지의 거리가 $5\\,\\mathrm{cm}$일 때, 원 $O$의 둘레의 길이는? [4점]",
    "choices": [
      "$10\\pi\\,\\mathrm{cm}$",
      "$20\\pi\\,\\mathrm{cm}$",
      "$25\\pi\\,\\mathrm{cm}$",
      "$30\\pi\\,\\mathrm{cm}$",
      "$100\\pi\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "중심 $O$에서 현 $\\overline{AB}$에 내린 수선의 발을 $M$이라 하면 $\\overline{AM} = \\dfrac{1}{2}\\overline{AB} = 5\\sqrt{3}\\,\\mathrm{cm}$입니다.\n직각삼각형 $OAM$에서 반지름의 길이는\n$$\\overline{OA} = \\sqrt{5^2 + (5\\sqrt{3})^2} = \\sqrt{25 + 75} = \\sqrt{100} = 10\\,\\mathrm{cm}$$\n입니다. 따라서 원 $O$의 둘레의 길이는 $2\\pi \\times 10 = 20\\pi\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 길이와 중심으로부터의 거리로 반지름과 원의 둘레를 구하는 문항",
    "primaryMethod": "반현 5√3과 거리 5로 반지름 10을 구한 뒤 원의 둘레 20π를 계산한다.",
    "decisiveStep": "r = sqrt(25 + 75) = 10 => 둘레 20π",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_02"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "현의 수직이등분선",
      "피타고라스 정리"
    ],
    "content": "반지름의 길이가 $10\\,\\mathrm{cm}$인 원의 일부분에서 현 $\\overline{AB}$의 길이가 $16\\,\\mathrm{cm}$이다. 현 $\\overline{AB}$의 중점 $M$에서 수직으로 올려 작은 호 $\\overset{\\frown}{AB}$와 만나는 점을 $C$라 할 때, $\\overline{CM}$의 길이는? [4점]",
    "choices": [
      "$2\\,\\mathrm{cm}$",
      "$2.5\\,\\mathrm{cm}$",
      "$3\\,\\mathrm{cm}$",
      "$3.5\\,\\mathrm{cm}$",
      "$4\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "원의 중심을 $O$라 하면 현 $\\overline{AB}$의 수직이등분선 위에 중심 $O$가 있고 $\\overline{AM} = 8\\,\\mathrm{cm}$, $\\overline{OA} = 10\\,\\mathrm{cm}$입니다.\n직각삼각형 $OAM$에서 $\\overline{OM} = \\sqrt{10^2 - 8^2} = \\sqrt{36} = 6\\,\\mathrm{cm}$입니다.\n따라서 $\\overline{CM} = \\overline{OC} - \\overline{OM} = 10 - 6 = 4\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 현의 길이가 주어졌을 때 활꼴의 높이 CM을 역산하는 문항",
    "primaryMethod": "직각삼각형 OAM에서 OM=6을 구한 뒤 반지름 10에서 빼 CM=4를 구한다.",
    "decisiveStep": "OM = sqrt(10^2 - 8^2) = 6 => CM = 10 - 6 = 4",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_03"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "삼각형의 내접원",
      "삼각형의 넓이",
      "피타고라스 정리"
    ],
    "content": "원 $O$가 $\\triangle ABC$의 세 변 $AB, BC, CA$와 각각 점 $D, E, F$에서 접하는 내접원이다. $\\overline{AD} = 6$, $\\overline{BC} = 14$이고 $\\triangle ABC$의 넓이가 $40\\sqrt{3}$일 때, $\\overline{OA}$의 길이는? [4점]",
    "choices": [
      "$4\\sqrt{3}$",
      "$6$",
      "$5$",
      "$4$",
      "$2\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{AF} = \\overline{AD} = 6$, $\\overline{BD} = \\overline{BE}$, $\\overline{CF} = \\overline{CE}$입니다.\n따라서 $\\triangle ABC$의 반둘레는 $\\overline{AD} + \\overline{BE} + \\overline{CE} = \\overline{AD} + \\overline{BC} = 6 + 14 = 20$입니다.\n내접원의 반지름을 $r$이라 하면 삼각형의 넓이에서\n$$20r = 40\\sqrt{3} \\implies r = 2\\sqrt{3}$$\n입니다. $\\overline{OD} \\perp \\overline{AB}$이므로 직각삼각형 $OAD$에서\n$$\\overline{OA} = \\sqrt{(2\\sqrt{3})^2 + 6^2} = \\sqrt{12 + 36} = \\sqrt{48} = 4\\sqrt{3}$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이와 반둘레로 내접원 반지름을 구하고 중심에서 꼭짓점까지의 거리를 역산하는 문항",
    "primaryMethod": "반둘레 20과 넓이 40√3으로 r=2√3을 구한 뒤 △OAD에서 OA=4√3을 구한다.",
    "decisiveStep": "r = 40√3 / 20 = 2√3 => OA = sqrt(12 + 36) = 4√3",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_04"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
      "접선과 현이 이루는 각",
      "중심각"
    ],
    "content": "원 밖의 점 $P$에서 원 $O$에 그은 두 접선의 접점을 각각 $A, B$라 하자. 원 위의 점 $C$에 대하여 $\\angle OAC = 28^\\circ$, $\\angle APB = 56^\\circ$이고 점 $B$에서의 접선 $BF$($P$와 반대쪽)가 현 $BC$와 이루는 예각이 $\\angle CBF$일 때, $\\angle CBF$의 크기는? [4점]",
    "choices": [
      "$28^\\circ$",
      "$48^\\circ$",
      "$56^\\circ$",
      "$62^\\circ$",
      "$112^\\circ$"
    ],
    "answer": "③",
    "solution": "$\\overline{OA} \\perp \\overline{PA}$, $\\overline{OB} \\perp \\overline{PB}$이므로 사각형 $OAPB$에서 작은 호 $\\overset{\\frown}{AB}$의 중심각은 $\\angle AOB = 180^\\circ - 56^\\circ = 124^\\circ$입니다.\n$\\triangle AOC$는 $\\overline{OA} = \\overline{OC}$인 이등변삼각형이므로 $\\angle OCA = \\angle OAC = 28^\\circ$이고, $\\angle AOC = 180^\\circ - 2 \\times 28^\\circ = 124^\\circ$입니다.\n따라서 호 $\\overset{\\frown}{BC}$에 대한 중심각은 $\\angle BOC = 360^\\circ - (124^\\circ + 124^\\circ) = 112^\\circ$입니다.\n접선과 현이 이루는 각의 성질에 의해 $\\angle CBF$는 호 $\\overset{\\frown}{BC}$에 대한 원주각과 같으므로 $\\angle CBF = \\dfrac{112^\\circ}{2} = 56^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선 사이의 각 ∠APB로부터 중심각과 접현각을 거꾸로 구하는 역산형 문항",
    "primaryMethod": "∠AOB=124°, ∠AOC=124°에서 ∠BOC=112°를 구하고 절반으로 ∠CBF=56°를 구한다.",
    "decisiveStep": "∠BOC = 360° - 124° - 124° = 112° => ∠CBF = 56°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_05"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q05-problem.svg",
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
      "원주각",
      "지름에 대한 원주각"
    ],
    "content": "원 $O$의 지름 $\\overline{AB}$의 양 끝점 $A, B$와 원 위의 두 점 $C, D$에 대하여 두 직선 $AC, BD$가 원 밖의 점 $P$에서 만난다($P-C-A$, $P-D-B$ 순서). $\\angle CPD = 62^\\circ$일 때, 중심각 $\\angle COD$의 크기는? [4점]",
    "choices": [
      "$28^\\circ$",
      "$31^\\circ$",
      "$42^\\circ$",
      "$50^\\circ$",
      "$56^\\circ$"
    ],
    "answer": "⑤",
    "solution": "선분 $\\overline{BC}$를 그으면 $\\overline{AB}$가 원 $O$의 지름이므로 지름에 대한 원주각으로 $\\angle ACB = 90^\\circ$이고, 따라서 $\\angle PCB = 90^\\circ$입니다.\n직각삼각형 $PCB$에서 $\\angle PBC = 90^\\circ - 62^\\circ = 28^\\circ$입니다.\n$\\angle DBC$($= \\angle PBC$)는 호 $\\overset{\\frown}{CD}$에 대한 원주각이므로 같은 호 $\\overset{\\frown}{CD}$에 대한 중심각은\n$$\\angle COD = 2\\angle DBC = 2 \\times 28^\\circ = 56^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름에 대한 원주각(90°)을 보조선을 그어 적용하고 ∠CPD에서 중심각 ∠COD를 역산하는 문항",
    "primaryMethod": "보조선 BC로 ∠PCB=90°를 잡고 ∠DBC=28°를 구해 중심각 ∠COD=56°를 구한다.",
    "decisiveStep": "∠DBC = 90° - 62° = 28° => ∠COD = 56°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_06"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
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
      "원주각과 호의 길이",
      "비례"
    ],
    "content": "원 $O$에서 원주각의 크기가 $18^\\circ$인 호의 길이가 $5\\,\\mathrm{cm}$이다. 같은 원에서 중심각의 크기가 $108^\\circ$인 호의 길이를 $a\\,\\mathrm{cm}$, 길이가 $15\\,\\mathrm{cm}$인 호에 대한 원주각의 크기를 $b^\\circ$라 할 때, $a + b$의 값은? [4점]",
    "choices": [
      "$42$",
      "$69$",
      "$75$",
      "$87$",
      "$123$"
    ],
    "answer": "②",
    "solution": "원주각이 $18^\\circ$인 호의 중심각은 $2 \\times 18^\\circ = 36^\\circ$이고, 이 호의 길이가 $5\\,\\mathrm{cm}$입니다.\n같은 원에서 호의 길이는 중심각의 크기에 정비례하므로 중심각 $108^\\circ$($= 36^\\circ \\times 3$)인 호의 길이는 $a = 5 \\times 3 = 15$입니다.\n또한 원주각의 크기도 호의 길이에 정비례하므로 호의 길이가 $15\\,\\mathrm{cm}$($= 5\\,\\mathrm{cm} \\times 3$)일 때 원주각은 $b = 18 \\times 3 = 54$입니다.\n따라서 $a + b = 15 + 54 = 69$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 길이와 중심각·원주각의 정비례 관계를 이용해 호의 길이와 원주각을 함께 구하는 문항",
    "primaryMethod": "중심각 36°에 호 5cm가 대응함을 이용해 a=15, b=54를 구한다.",
    "decisiveStep": "a = 5×3 = 15, b = 18×3 = 54 => a+b = 69",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_07"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q07-problem.svg",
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
      "원주각",
      "삼각형의 외각",
      "호의 길이"
    ],
    "content": "반지름의 길이가 $12$인 원 $O$ 내부의 한 점 $P$에서 두 현 $\\overline{AB}$와 $\\overline{CD}$가 만난다. 두 호의 길이가 각각 $\\overset{\\frown}{AD} = 4\\pi$, $\\overset{\\frown}{BC} = 6\\pi$일 때, $\\angle APD$의 크기는? [4점]",
    "choices": [
      "$75^\\circ$",
      "$67.5^\\circ$",
      "$60^\\circ$",
      "$45^\\circ$",
      "$30^\\circ$"
    ],
    "answer": "①",
    "solution": "반지름이 $12$이므로 원 $O$의 둘레는 $24\\pi$입니다.\n호 $\\overset{\\frown}{AD} = 4\\pi$의 중심각은 $360^\\circ \\times \\dfrac{4\\pi}{24\\pi} = 60^\\circ$이므로 원주각 $\\angle ABD = 30^\\circ$입니다.\n호 $\\overset{\\frown}{BC} = 6\\pi$의 중심각은 $360^\\circ \\times \\dfrac{6\\pi}{24\\pi} = 90^\\circ$이므로 원주각 $\\angle BDC = 45^\\circ$입니다.\n$\\triangle PBD$에서 $\\angle APD$는 한 외각이므로\n$$\\angle APD = \\angle ABD + \\angle BDC = 30^\\circ + 45^\\circ = 75^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 호의 길이에서 원주각을 구하고 삼각형의 외각 성질로 두 현의 교각을 구하는 문항",
    "primaryMethod": "원주 24π 대비 비율로 두 원주각 30°, 45°를 구하고 △PBD 외각으로 ∠APD=75°를 구한다.",
    "decisiveStep": "∠ABD=30°, ∠BDC=45° => ∠APD = 30°+45° = 75°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_08"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q08-problem.svg",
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
      "원주각",
      "중심각",
      "이등변삼각형"
    ],
    "content": "원 $O$의 원주 위에 네 점 $A, B, C, D$가 순서대로 있다. $\\angle ACD = 72^\\circ$, $\\angle ABC = 116^\\circ$일 때, $\\angle ODC$의 크기는? [4점]",
    "choices": [
      "$58^\\circ$",
      "$52^\\circ$",
      "$48^\\circ$",
      "$46^\\circ$",
      "$44^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\angle ABC = 116^\\circ$는 큰 호 $\\overset{\\frown}{ADC}$에 대한 원주각이므로 큰 호 $\\overset{\\frown}{ADC}$의 중심각 크기는 $2 \\times 116^\\circ = 232^\\circ$입니다.\n또한 $\\angle ACD = 72^\\circ$는 호 $\\overset{\\frown}{AD}$에 대한 원주각이므로 호 $\\overset{\\frown}{AD}$의 중심각 크기는 $2 \\times 72^\\circ = 144^\\circ$입니다.\n따라서 호 $\\overset{\\frown}{DC}$의 중심각 $\\angle DOC = 232^\\circ - 144^\\circ = 88^\\circ$입니다.\n$\\triangle ODC$는 $\\overline{OD} = \\overline{OC}$인 이등변삼각형이므로\n$$\\angle ODC = \\dfrac{180^\\circ - 88^\\circ}{2} = 46^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각 ∠ACD와 ∠ABC로부터 중심각 ∠DOC를 구해 이등변삼각형 밑각 ∠ODC를 역산하는 문항",
    "primaryMethod": "큰 호 ADC(232°)에서 호 AD(144°)를 빼 ∠DOC=88°를 구하고 밑각 46°를 구한다.",
    "decisiveStep": "∠DOC = 232° - 144° = 88° => ∠ODC = 46°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_09"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-077",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "접선과 현이 이루는 각",
      "원에 내접하는 사각형"
    ],
    "content": "직선 $BT$는 원 $O$의 점 $B$에서의 접선이다. $\\overline{AD}$가 원 $O$의 지름이고 원에 내접하는 사각형 $ABCD$에서 $\\angle ABT = 38^\\circ$일 때, $\\angle BCD$의 크기는? [4점]",
    "choices": [
      "$52^\\circ$",
      "$76^\\circ$",
      "$104^\\circ$",
      "$118^\\circ$",
      "$128^\\circ$"
    ],
    "answer": "⑤",
    "solution": "접선 $BT$와 현 $\\overline{AB}$가 이루는 각은 같은 현 $\\overline{AB}$에 대한 원주각과 같으므로 $\\angle ADB = \\angle ABT = 38^\\circ$입니다.\n$\\overline{AD}$가 지름이므로 $\\angle ABD = 90^\\circ$이고, 직각삼각형 $ABD$에서 $\\angle BAD = 90^\\circ - 38^\\circ = 52^\\circ$입니다.\n원에 내접하는 사각형에서 마주 보는 두 내각의 합은 $180^\\circ$이므로\n$$\\angle BCD = 180^\\circ - 52^\\circ = 128^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접현각 ∠ABT에서 출발해 지름 원주각과 내접사각형 성질을 거쳐 대각 ∠BCD를 역산하는 문항",
    "primaryMethod": "∠ADB=38°로 ∠BAD=52°를 구하고 내접사각형 대각 합 180°로 ∠BCD=128°를 구한다.",
    "decisiveStep": "∠ADB=38° => ∠BAD=52° => ∠BCD=128°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_10"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "현의 길이",
      "정삼각형",
      "삼각비"
    ],
    "content": "원 $O$에 내접하는 $\\triangle ABC$에서 중심 $O$로부터 세 변 $AB, BC, CA$에 내린 수선의 발을 각각 $M, N, L$이라 하자. $\\overline{OM} = \\overline{ON} = \\overline{OL}$이고 원 $O$의 넓이가 $27\\pi\\,\\mathrm{cm}^2$일 때, $\\triangle ABC$의 둘레의 길이는? [5점]",
    "choices": [
      "$27\\,\\mathrm{cm}$",
      "$24\\,\\mathrm{cm}$",
      "$18\\,\\mathrm{cm}$",
      "$9\\sqrt{3}\\,\\mathrm{cm}$",
      "$9\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "원 $O$의 반지름을 $r$이라 하면 $\\pi r^2 = 27\\pi$이므로 $r = 3\\sqrt{3}\\,\\mathrm{cm}$입니다.\n중심 $O$에서 세 현까지의 거리가 같으므로 $\\overline{AB} = \\overline{BC} = \\overline{CA}$이고 $\\triangle ABC$는 정삼각형입니다.\n따라서 중심각 $\\angle AOB = 120^\\circ$이고, $M$은 $\\overline{AB}$의 중점이므로 $\\angle AOM = 60^\\circ$입니다.\n직각삼각형 $OAM$에서\n$$\\overline{AM} = 3\\sqrt{3} \\sin 60^\\circ = 3\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{9}{2}\\,\\mathrm{cm}$$\n이므로 $\\overline{AB} = 9\\,\\mathrm{cm}$이고, $\\triangle ABC$의 둘레의 길이는 $3 \\times 9 = 27\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 넓이로부터 정삼각형 한 변과 둘레의 길이를 역산하는 문항",
    "primaryMethod": "원 넓이 27π로 반지름 3√3을 구하고 정삼각형 한 변 9를 구해 둘레 27을 계산한다.",
    "decisiveStep": "r=3√3 => AM=9/2 => AB=9 => 둘레=27",
    "crossConceptKeys": [
      "CC_TRIG_RATIOS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_11"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "접선의 길이",
      "부채꼴의 호의 길이",
      "직각이등변삼각형"
    ],
    "content": "밑면의 반지름이 $6\\,\\mathrm{cm}$인 원기둥을 한 고리의 실로 한 바퀴 감고, 밑면과 같은 평면에서 점 $P$까지 실을 팽팽하게 당겼다. 실은 두 선분 $PA$, $PB$와 큰 호 $AB$를 따라 놓여 있고 $A$, $B$는 접점이다. 밑면의 중심 $O$에서 $P$까지의 거리가 $6\\sqrt{2}\\,\\mathrm{cm}$일 때, 실 전체의 길이는? [5점]",
    "choices": [
      "$(12 + 9\\pi)\\,\\mathrm{cm}$",
      "$(12 + 6\\pi)\\,\\mathrm{cm}$",
      "$(12 + 3\\pi)\\,\\mathrm{cm}$",
      "$6\\pi\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "실이 원기둥에 접하는 두 점을 $A, B$라 하면 접선과 반지름이 수직이므로 $\\angle OAP = \\angle OBP = 90^\\circ$입니다.\n직각삼각형 $OAP$에서 $\\overline{OA} = 6$, $\\overline{OP} = 6\\sqrt{2}$이므로\n$$\\overline{PA} = \\sqrt{(6\\sqrt{2})^2 - 6^2} = \\sqrt{72 - 36} = 6\\,\\mathrm{cm}$$\n이고 $\\overline{PB} = 6\\,\\mathrm{cm}$입니다.\n$\\triangle OAP$와 $\\triangle OBP$가 직각이등변삼각형이므로 $\\angle AOP = \\angle BOP = 45^\\circ$, 즉 $\\angle AOB = 90^\\circ$입니다.\n실이 원기둥에 감긴 큰 호의 중심각은 $360^\\circ - 90^\\circ = 270^\\circ$이므로 큰 호의 길이는\n$$2\\pi \\times 6 \\times \\dfrac{270^\\circ}{360^\\circ} = 9\\pi\\,\\mathrm{cm}$$\n입니다. 따라서 실 전체의 길이는 $6 + 6 + 9\\pi = (12 + 9\\pi)\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각이등변삼각형(45°) 조건으로 특수각을 변형하여 접선 길이와 큰 호의 길이를 구하는 고난도 문항",
    "primaryMethod": "OP=6√2에서 직각이등변삼각형을 파악해 PA=PB=6, ∠AOB=90°, 큰 호 9π를 구한다.",
    "decisiveStep": "PA=PB=6, 큰 호=12π×(270/360)=9π => 12+9π",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_12"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-073",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "산포도",
      "분산"
    ],
    "content": "다음은 지민이가 $5$회에 걸쳐 실시한 $5$개 과목 모의고사 점수의 평균과 분산을 조사하여 나타낸 표이다. 성적이 가장 고른 과목은? [3점]<br><table style=\"border-collapse: collapse; width: 100%; text-align: center;\" border=\"1\"><tr><th>과목</th><th>국어</th><th>영어</th><th>수학</th><th>사회</th><th>과학</th></tr><tr><td>평균(점)</td><td>$85$</td><td>$82$</td><td>$88$</td><td>$90$</td><td>$84$</td></tr><tr><td>분산</td><td>$4.2$</td><td>$2.8$</td><td>$1.9$</td><td>$3.5$</td><td>$5.1$</td></tr></table>",
    "choices": [
      "국어",
      "영어",
      "수학",
      "사회",
      "과학"
    ],
    "answer": "③",
    "solution": "성적이 가장 고르다는 것은 자료가 평균 가까이에 모여 있어 산포도(분산 또는 표준편차)가 가장 작다는 뜻입니다.\n표에서 분산이 가장 작은 과목은 $1.9$인 수학입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균이 아닌 분산의 크기를 비교해 성적의 고른 정도를 판단하는 문항",
    "primaryMethod": "분산이 가장 작은 과목(수학, 1.9)을 찾는다.",
    "decisiveStep": "분산 최솟값 = 1.9 (수학)",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_13"
    },
    "rpmPrimaryRecordId": "M3-RPM-086",
    "problemTypeKey": null,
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
      "음의 상관관계"
    ],
    "content": "두 변량 $x, y$ 사이의 산점도가 오른쪽 아래로 향하는 모양(음의 상관관계)을 나타내는 것을 보기에서 모두 고른 것은? [3점]<br><div style=\"border: 1px solid #999; padding: 10px; margin: 8px 0;\">ㄱ. 여름철 에어컨 사용 시간과 전기 요금<br>ㄴ. 휴대전화 사용 시간과 남은 배터리 잔량<br>ㄷ. 자동차의 주행 거리와 연료 탱크에 남은 연료량<br>ㄹ. 하루 영어 공부 시간과 암기한 단어 수<br>ㅁ. 학생의 신발 크기와 수학 점수</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㅁ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "음의 상관관계는 한 변량이 커질수록 다른 변량이 대체로 작아지는 관계입니다.\nㄱ과 ㄹ은 한 변량이 커질수록 다른 변량도 커지는 양의 상관관계이고, ㅁ은 뚜렷한 상관관계가 없습니다.\nㄴ(사용 시간이 늘수록 남은 배터리가 줄어듦)과 ㄷ(주행 거리가 늘수록 남은 연료량이 줄어듦)이 음의 상관관계입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양의 상관관계에서 음의 상관관계로 묻는 목표를 전환한 문항",
    "primaryMethod": "x가 증가할 때 y가 감소하는 ㄱ~ㅁ 중 ㄴ, ㄷ을 고른다.",
    "decisiveStep": "음의 상관관계: ㄴ, ㄷ",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_14"
    },
    "rpmPrimaryRecordId": "M3-RPM-091",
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
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "중앙값",
      "최빈값"
    ],
    "content": "다음은 학생 $9$명의 줄넘기 $2$단 뛰기 횟수를 조사한 자료이다. 이 자료의 중앙값과 최빈값의 합은? [4점]<br>$$16,\\ 22,\\ 28,\\ 19,\\ 22,\\ 31,\\ 25,\\ 29,\\ 33$$",
    "choices": [
      "$44$",
      "$45$",
      "$46$",
      "$47$",
      "$48$"
    ],
    "answer": "④",
    "solution": "자료를 작은 값부터 순서대로 나열하면\n$$16,\\ 19,\\ 22,\\ 22,\\ 25,\\ 28,\\ 29,\\ 31,\\ 33$$\n입니다.\n자료가 $9$개이므로 중앙값은 가운데인 $5$번째 값 $25$입니다.\n가장 많이 나타나는 값은 $2$번 나타난 $22$이므로 최빈값은 $22$입니다.\n따라서 중앙값과 최빈값의 합은 $25 + 22 = 47$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 개 자료의 중앙값과 최빈값을 구해 합을 계산하는 문항",
    "primaryMethod": "정렬 후 5번째 값 25와 최빈값 22를 더해 47을 구한다.",
    "decisiveStep": "중앙값=25, 최빈값=22 => 합=47",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_15"
    },
    "rpmPrimaryRecordId": "M3-RPM-081",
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
      "평균",
      "중앙값"
    ],
    "content": "$5$개의 자료 $-3,\\ 6,\\ a,\\ b,\\ 1$의 평균과 중앙값이 모두 $3$일 때, $b - a$의 값은? (단, $a < b$) [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "자료가 $5$개이고 평균이 $3$이므로 다섯 변량의 합은 $3 \\times 5 = 15$입니다.\n따라서 $-3 + 6 + 1 + a + b = 15$에서 $a + b = 11$입니다.\n또한 중앙값이 $3$이고 $a < b$이므로, 다섯 수 $-3, 1, 6, a, b$를 크기 순서로 나열했을 때 가운데($3$번째) 값이 $3$이 되려면 $a = 3$이어야 합니다.\n그러므로 $b = 11 - 3 = 8$이고($-3, 1, 3, 6, 8$의 중앙값은 $3$), 따라서 $b - a = 8 - 3 = 5$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균과 중앙값 조건을 연립해 두 미지수를 결정하고 차를 구하는 문항",
    "primaryMethod": "평균으로 a+b=11을 구하고 중앙값 3 조건으로 a=3, b=8을 결정해 b-a=5를 구한다.",
    "decisiveStep": "a+b=11, 중앙값=3 => a=3, b=8 => b-a=5",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_16"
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
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "편차",
      "분산",
      "표준편차"
    ],
    "content": "대푯값과 산포도에 대한 설명 중 옳지 않은 것은? [4점]",
    "choices": [
      "평균보다 작은 변량의 편차는 음수이다.",
      "편차의 절댓값이 클수록 그 변량은 평균에서 멀리 떨어져 있다.",
      "표준편차는 분산의 음이 아닌 제곱근이다.",
      "모든 변량의 값이 같으면 분산과 표준편차는 모두 $0$이다.",
      "평균이 클수록 표준편차도 반드시 커진다."
    ],
    "answer": "⑤",
    "solution": "평균은 자료의 중심 위치를, 표준편차는 자료가 평균 주위에 흩어진 정도를 나타내므로 평균이 크다고 해서 표준편차가 반드시 큰 것은 아닙니다.\n나머지 보기는 모두 편차, 분산, 표준편차의 성질에 대한 옳은 설명입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳은 것 고르기에서 옳지 않은 것 고르기로 전환해 산포도 오개념을 점검하는 문항",
    "primaryMethod": "평균의 크기와 산포도(표준편차)의 크기는 무관함을 판별한다.",
    "decisiveStep": "평균 크기 ≠ 표준편차 크기",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_17"
    },
    "rpmPrimaryRecordId": "M3-RPM-083",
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
      "분산"
    ],
    "content": "다음 표는 준호네 모둠 $5$명의 윗몸일으키기 횟수에 대한 편차를 나타낸 것이다. 이 모둠의 평균이 $42$회일 때, 보기에서 옳은 것만을 있는 대로 고른 것은? [4점]<br><table style=\"border-collapse: collapse; width: 100%; text-align: center;\" border=\"1\"><tr><th>학생</th><th>$A$</th><th>$B$</th><th>$C$</th><th>$D$</th><th>$E$</th></tr><tr><td>편차(회)</td><td>$-4$</td><td>$2$</td><td>$x$</td><td>$-1$</td><td>$5$</td></tr></table><br><div style=\"border: 1px solid #999; padding: 10px; margin: 8px 0;\">ㄱ. $x = -2$이다.<br>ㄴ. 학생 $C$의 윗몸일으키기 횟수는 $40$회이다.<br>ㄷ. $5$명의 윗몸일으키기 횟수의 분산은 $10$이다.<br>ㄹ. $A$와 $E$의 윗몸일으키기 횟수의 차는 $1$회이다.</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "편차의 총합은 항상 $0$이므로 $-4 + 2 + x - 1 + 5 = 0 \\implies x = -2$입니다. (ㄱ 참)\n평균이 $42$회이므로 학생 $C$의 횟수는 $42 + (-2) = 40$회입니다. (ㄴ 참)\n분산은 편차의 제곱의 평균이므로\n$$\\dfrac{(-4)^2 + 2^2 + (-2)^2 + (-1)^2 + 5^2}{5} = \\dfrac{16 + 4 + 4 + 1 + 25}{5} = \\dfrac{50}{5} = 10$$\n입니다. (ㄷ 참)\n$A$와 $E$의 횟수 차는 $|5 - (-4)| = 9$회입니다. (ㄹ 거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "편차 표에 평균 조건을 추가해 실제 변량과 분산을 함께 판단하는 합답형 문항",
    "primaryMethod": "편차 합=0으로 x=-2, 실제 횟수 40회, 분산 10을 차례로 검증한다.",
    "decisiveStep": "x=-2, C=40, 분산=50/5=10, |E-A|=9",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_18"
    },
    "rpmPrimaryRecordId": "M3-RPM-083",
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
    "variationType": "ADVANCED",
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
    "content": "다음은 학생 $10$명의 $1$차 실험 점수($x$점)와 $2$차 실험 점수($y$점)를 순서쌍 $(x, y)$로 나타낸 자료이다. 이 자료의 산점도에 대한 설명으로 옳은 것은? [4점]<br>$(50, 60), (60, 50), (60, 70)$<br>$(70, 70), (70, 80), (80, 70)$<br>$(80, 80), (80, 90), (90, 80)$<br>$(90, 100)$",
    "choices": [
      "두 실험의 점수가 같은 학생은 $3$명이다.",
      "$1$차 실험보다 $2$차 실험 점수가 더 높은 학생은 전체의 $50\\%$이다.",
      "두 실험의 평균이 $85$점 이상인 학생은 $4$명이다.",
      "두 실험 점수의 차가 가장 큰 학생의 점수 차는 $20$점이다.",
      "$2$차 실험 점수가 $80$점 미만인 학생은 $4$명이다."
    ],
    "answer": "②",
    "solution": "전체 학생은 $10$명입니다.\n$y > x$인 학생은 $(50, 60), (60, 70), (70, 80), (80, 90), (90, 100)$의 $5$명이므로 전체의 $\\dfrac{5}{10} \\times 100 = 50\\%$입니다.\n두 점수가 같은 학생($x = y$)은 $(70, 70), (80, 80)$의 $2$명이고, 두 실험의 평균이 $85$점 이상($x + y \\ge 170$)인 학생은 $(80, 90), (90, 80), (90, 100)$의 $3$명입니다.\n두 점수의 차 $|x - y|$의 최댓값은 $10$점이고, $2$차 점수가 $80$점 미만인 학생은 $5$명입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산점도 순서쌍 자료에서 5가지 조건을 모두 정확히 카운트해야 하는 고난도 자료 해석 문항",
    "primaryMethod": "10개 순서쌍에서 y>x, x=y, x+y>=170, |x-y|, y<80 조건을 각각 정확히 센다.",
    "decisiveStep": "y>x: 5명 (50%), x=y: 2명, 평균>=85: 3명",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_19"
    },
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
      "표준편차",
      "분산",
      "전체 집단의 산포도"
    ],
    "content": "$A$반 학생 $8$명의 줄넘기 횟수의 평균은 $45$회, 분산은 $11$이고, $B$반 학생 $4$명의 줄넘기 횟수의 평균은 $45$회, 분산은 $2$이다. $A, B$ 두 반 학생 $12$명 전체의 줄넘기 횟수의 평균과 표준편차를 바르게 짝지은 것은? [5점]",
    "choices": [
      "$30$회, $2\\sqrt{2}$회",
      "$45$회, $4$회",
      "$45$회, $2\\sqrt{2}$회",
      "$45$회, $8$회",
      "$45$회, $\\sqrt{6.5}$회"
    ],
    "answer": "③",
    "solution": "두 반의 평균이 모두 $45$회이므로 전체 $12$명의 평균도 $45$회입니다.\n$A$반 $8$명의 편차 제곱의 합은 $8 \\times 11 = 88$이고, $B$반 $4$명의 편차 제곱의 합은 $4 \\times 2 = 8$입니다.\n따라서 전체 $12$명의 편차 제곱의 합은 $88 + 8 = 96$이므로 전체 분산은 $\\dfrac{96}{12} = 8$이고, 표준편차는 $\\sqrt{8} = 2\\sqrt{2}$회입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균이 같은 두 집단의 분산으로부터 전체 평균과 표준편차를 구하는 문항",
    "primaryMethod": "편차 제곱 합 88과 8을 더해 12로 나누어 전체 분산 8과 표준편차 2√2를 구한다.",
    "decisiveStep": "(8×11 + 4×2) / 12 = 8 => 표준편차 2√2",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_20"
    },
    "rpmPrimaryRecordId": "M3-RPM-085",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
      "접선과 현이 이루는 각",
      "호의 길이의 비",
      "서술형"
    ],
    "content": "[서술형 1] 직선 $TA$는 원 $O$의 점 $A$에서의 접선이다. 원 $O$ 위의 세 점 $A, B, C$에 대하여 $\\overline{AB} = \\overline{BC}$이고, 원을 세 부분으로 나누는 작은 호의 길이의 비가 $\\overset{\\frown}{AB} : \\overset{\\frown}{AC} = 5 : 2$이다. 점 $T$가 직선 $AB$를 기준으로 점 $C$와 같은 쪽에 있을 때, $\\angle BAT$의 크기를 구하고 풀이 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$105^\\circ$",
    "solution": "$\\overline{AB} = \\overline{BC}$이므로 같은 길이의 현에 대한 작은 호의 길이도 같아 $\\overset{\\frown}{AB} = \\overset{\\frown}{BC}$입니다.\n따라서 $\\overset{\\frown}{AB} : \\overset{\\frown}{BC} : \\overset{\\frown}{AC} = 5 : 5 : 2$입니다.\n호 $\\overset{\\frown}{AC}$의 중심각 크기를 $2t^\\circ$라 하면 $\\overset{\\frown}{AB}, \\overset{\\frown}{BC}$의 중심각 크기는 각각 $5t^\\circ$이므로\n$$5t + 5t + 2t = 360 \\implies 12t = 360 \\implies t = 30$$\n입니다. 따라서 호 $\\overset{\\frown}{AC}$의 중심각은 $60^\\circ$, 호 $\\overset{\\frown}{BC}$의 중심각은 $150^\\circ$입니다.\n접선 $AT$와 현 $\\overline{AB}$가 이루는 둔각 $\\angle BAT$의 내부에는 두 호 $\\overset{\\frown}{AC}$와 $\\overset{\\frown}{BC}$($\\overset{\\frown}{ACB}$, 중심각 $60^\\circ + 150^\\circ = 210^\\circ$)가 포함됩니다.\n구체적으로 $\\angle CAT = \\dfrac{60^\\circ}{2} = 30^\\circ$이고, $\\angle ABC = 30^\\circ$인 이등변삼각형 $\\triangle ABC$에서 $\\angle BAC = \\dfrac{180^\\circ - 30^\\circ}{2} = 75^\\circ$이므로\n$$\\angle BAT = \\angle BAC + \\angle CAT = 75^\\circ + 30^\\circ = 105^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 비와 이등변삼각형 성질, 접현각을 결합해 둔각 ∠BAT를 구하는 고난도 서술형 문항",
    "primaryMethod": "호 비 5:5:2로 각 호의 크기를 구한 뒤 ∠CAT=30°, ∠BAC=75°를 더해 ∠BAT=105°를 구한다.",
    "decisiveStep": "∠CAT=30°, ∠BAC=75° => ∠BAT=105°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_21"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "원에 내접하는 오각형",
      "원주각",
      "서술형"
    ],
    "content": "[서술형 2] 원 $O$에 내접하는 오각형 $ABCDE$에서 $\\angle B = 114^\\circ$, $\\angle E = 92^\\circ$일 때, 중심각 $\\angle COD$의 크기를 구하고 풀이 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$52^\\circ$",
    "solution": "원주각 $\\angle B = 114^\\circ$가 바라보는 큰 호 $\\overset{\\frown}{ADC}$의 중심각 크기는 $2 \\times 114^\\circ = 228^\\circ$입니다.\n원주각 $\\angle E = 92^\\circ$가 바라보는 호 $\\overset{\\frown}{ABCD}$의 중심각 크기는 $2 \\times 92^\\circ = 184^\\circ$이므로, 나머지 호 $\\overset{\\frown}{AED}$의 중심각 크기는 $360^\\circ - 184^\\circ = 176^\\circ$입니다.\n큰 호 $\\overset{\\frown}{ADC}$는 호 $\\overset{\\frown}{AED}$와 호 $\\overset{\\frown}{CD}$를 합한 것이므로 호 $\\overset{\\frown}{CD}$의 중심각 크기는\n$$\\angle COD = 228^\\circ - 176^\\circ = 52^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_향림중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접 오각형의 두 내각으로부터 역으로 중심각 ∠COD를 구하는 서술형 문항",
    "primaryMethod": "큰 호 ADC(228°)와 호 AED(176°)의 차로 ∠COD=52°를 구한다.",
    "decisiveStep": "228° - (360° - 184°) = 52°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_22"
    },
    "image": "assets/images/23_향림중_2학기_기말_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "중앙값",
      "최빈값",
      "서술형"
    ],
    "content": "[서술형 3] $8$개의 자료 $1,\\ 4,\\ 4,\\ 6,\\ a,\\ b,\\ c,\\ 10$의 중앙값이 $6.5$이고 최빈값이 $8$일 때, $a + b + c$의 값을 구하고 풀이 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$23$",
    "solution": "주어진 자료에 이미 $4$가 $2$번 나타나므로 최빈값이 $8$이 되려면 $a, b, c$ 중 적어도 $2$개는 $8$이어야 합니다.\n만약 $a, b, c$가 모두 $8$이라면 자료는 $1, 4, 4, 6, 8, 8, 8, 10$이 되어 중앙값이 $\\dfrac{6 + 8}{2} = 7$이 되므로 조건에 맞지 않습니다.\n따라서 $a, b, c$ 중 정확히 $2$개만 $8$이고 나머지 한 값을 $t$라 하면, 자료가 $8$개일 때 중앙값이 $6.5$가 되려면 $4$번째와 $5$번째 값의 평균이 $6.5$(즉, 두 값의 합이 $13$)여야 합니다.\n$t$가 $6$과 $8$ 사이인 $7$일 때 자료는 $1, 4, 4, 6, 7, 8, 8, 10$이 되어 중앙값이 $\\dfrac{6 + 7}{2} = 6.5$로 조건을 만족합니다.\n그러므로 $a, b, c$는 $7, 8, 8$이고 $a + b + c = 7 + 8 + 8 = 23$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최빈값과 중앙값 조건으로 세 미지수의 값을 논리적으로 좁혀 결정하는 서술형 문항",
    "primaryMethod": "최빈값 8 조건으로 두 값이 8임을 밝히고, 중앙값 6.5 조건으로 나머지 값 7을 확정한다.",
    "decisiveStep": "두 값 8 + 나머지 값 7 => 합 23",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_23"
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
      "표준편차",
      "곱셈 공식",
      "서술형"
    ],
    "content": "[서술형 4] $6$개의 변량 $x,\\ 4,\\ 6,\\ 7,\\ y,\\ 9$의 평균이 $7$이고 표준편차가 $\\sqrt{5}$일 때, $xy$의 값을 구하고 풀이 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$57$",
    "solution": "자료가 $6$개이고 평균이 $7$이므로 모든 변량의 합은 $6 \\times 7 = 42$입니다.\n따라서 $x + 4 + 6 + 7 + y + 9 = 42$에서 $x + y = 16$입니다.\n표준편차가 $\\sqrt{5}$이므로 분산은 $5$이고, 편차의 제곱의 합은 $6 \\times 5 = 30$입니다.\n평균 $7$에 대한 $4, 6, 7, 9$의 편차는 각각 $-3, -1, 0, 2$이므로 그 제곱의 합은 $(-3)^2 + (-1)^2 + 0^2 + 2^2 = 14$입니다.\n따라서 $(x - 7)^2 + (y - 7)^2 = 30 - 14 = 16$입니다.\n이를 전개하여 정리하면\n$$x^2 + y^2 - 14(x + y) + 98 = 16$$\n이고, $x + y = 16$을 대입하면 $x^2 + y^2 = 16 + 224 - 98 = 142$입니다.\n그러므로 $(x + y)^2 = x^2 + y^2 + 2xy$에서 $16^2 = 142 + 2xy$, 즉 $2xy = 256 - 142 = 114$이므로 $xy = 57$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균과 표준편차 조건으로 x+y와 x²+y²을 구한 뒤 곱셈 공식으로 xy를 구하는 고난도 서술형 문항",
    "primaryMethod": "x+y=16과 편차 제곱 합으로 x²+y²=142를 구한 뒤 곱셈 공식으로 xy=57을 구한다.",
    "decisiveStep": "x+y=16, x^2+y^2=142 => xy = (256-142)/2 = 57",
    "crossConceptKeys": [
      "CC_ALGEBRA_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_HR_2F_U2_24"
    },
    "rpmPrimaryRecordId": "M3-RPM-085",
    "problemTypeKey": null,
    "templateKey": null
  }
];
