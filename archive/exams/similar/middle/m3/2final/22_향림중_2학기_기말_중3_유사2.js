window.examTitle = "22_향림중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2022 향림중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "22_향림중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/22_향림중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "ans_seq": [
    5,
    5,
    4,
    1,
    3,
    2,
    4,
    4,
    1,
    3,
    4,
    2,
    5,
    2,
    2,
    5,
    3,
    1,
    3,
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
      "현의 수직이등분선",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 반지름의 길이가 $17\\text{ cm}$인 원 $O$에서 현 $AB$의 길이가 $30\\text{ cm}$일 때, 원의 중심 $O$에서 현 $AB$에 내린 수선 $\\overline{OM}$의 길이는? [3점]",
    "choices": [
      "$5\\text{ cm}$",
      "$6\\text{ cm}$",
      "$6.5\\text{ cm}$",
      "$7\\text{ cm}$",
      "$8\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "원의 중심 $O$에서 현 $AB$에 내린 수선 $\\overline{OM}$은 현 $AB$를 이등분하므로\n$$\\overline{AM} = \\dfrac{1}{2}\\overline{AB} = \\dfrac{1}{2} \\times 30 = 15\\text{ (cm)}$$\n입니다. 직각삼각형 $OAM$에서 $\\overline{OA} = 17\\text{ cm}$이므로 피타고라스 정리에 의해\n$$\\overline{OM} = \\sqrt{17^2 - 15^2} = \\sqrt{289 - 225} = \\sqrt{64} = 8\\text{ (cm)}$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 현의 길이가 주어졌을 때 중심에서 현까지의 거리를 구하는 역산 문항",
    "primaryMethod": "현의 이등분으로 AM=15를 구하고 직각삼각형 OAM에 피타고라스 정리를 적용한다.",
    "decisiveStep": "OM = sqrt(17^2 - 15^2) = 8",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q01-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_01"
    },
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
      "중심에서 같은 거리에 있는 현",
      "이등변삼각형"
    ],
    "content": "그림과 같이 원 $O$에서 중심 $O$로부터 두 현 $AB$, $AC$까지의 거리가 각각 $3\\text{ cm}$로 같고 $\\angle ABC = 64^\\circ$일 때, $\\angle BAC$의 크기는? [3점]",
    "choices": [
      "$64^\\circ$",
      "$60^\\circ$",
      "$58^\\circ$",
      "$56^\\circ$",
      "$52^\\circ$"
    ],
    "answer": "⑤",
    "solution": "한 원에서 중심으로부터 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{AB} = \\overline{AC}$입니다.\n따라서 $\\triangle ABC$는 이등변삼각형이고 $\\angle ACB = \\angle ABC = 64^\\circ$이므로\n$$\\angle BAC = 180^\\circ - (64^\\circ + 64^\\circ) = 52^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심에서 같은 거리에 있는 두 현으로 이등변삼각형을 판별하고 꼭지각을 구하는 문항",
    "primaryMethod": "AB=AC임을 이용해 밑각 64°로부터 꼭지각 ∠BAC=52°를 구한다.",
    "decisiveStep": "∠BAC = 180° - 2×64° = 52°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q02-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_02"
    },
    "rpmPrimaryRecordId": "M3-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
      "원주각과 중심각",
      "큰 호에 대한 원주각"
    ],
    "content": "그림과 같이 원 $O$ 위의 세 점 $A$, $B$, $P$에 대하여 점 $P$는 작은 호 $AB$ 위에 있고, 작은 호 $AB$에 대한 중심각 $\\angle AOB = 136^\\circ$일 때, $\\angle APB$의 크기는? [3점]",
    "choices": [
      "$68^\\circ$",
      "$96^\\circ$",
      "$108^\\circ$",
      "$112^\\circ$",
      "$122^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\angle APB$는 큰 호 $AB$에 대한 원주각입니다.\n작은 호 $AB$에 대한 중심각이 $136^\\circ$이므로 큰 호 $AB$에 대한 중심각의 크기는\n$$360^\\circ - 136^\\circ = 224^\\circ$$\n입니다. 원주각의 크기는 같은 호에 대한 중심각의 크기의 $\\dfrac{1}{2}$이므로\n$$\\angle APB = \\dfrac{1}{2} \\times 224^\\circ = 112^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "작은 호의 중심각이 주어졌을 때 큰 호의 원주각(둔각)을 구하는 문항",
    "primaryMethod": "큰 호 AB의 중심각 360°-136°=224°를 구하고 절반을 취한다.",
    "decisiveStep": "∠APB = (360° - 136°)/2 = 112°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q03-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_03"
    },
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
      "원의 넓이"
    ],
    "content": "그림의 원 $O$에서 반지름 $\\overline{OC}$와 현 $AB$가 점 $D$에서 수직으로 만나고, $\\overline{AB} = 16\\text{ cm}$, $\\overline{CD} = 4\\text{ cm}$일 때, 원 $O$의 넓이는? [4점]",
    "choices": [
      "$100\\pi\\text{ cm}^2$",
      "$96\\pi\\text{ cm}^2$",
      "$81\\pi\\text{ cm}^2$",
      "$64\\pi\\text{ cm}^2$",
      "$49\\pi\\text{ cm}^2$"
    ],
    "answer": "①",
    "solution": "원 $O$의 중심 $O$에서 현 $AB$에 내린 수선의 발이 $D$이므로 $\\overline{BD} = \\dfrac{1}{2}\\overline{AB} = 8\\text{ cm}$입니다.\n원 $O$의 반지름의 길이를 $r\\text{ cm}$라 하면 $\\overline{OB} = r$, $\\overline{OD} = r - 4$입니다.\n직각삼각형 $ODB$에서 피타고라스 정리에 의해\n$$r^2 = 8^2 + (r - 4)^2 = 64 + r^2 - 8r + 16$$\n이므로 $8r = 80$, 즉 $r = 10$입니다.\n따라서 원 $O$의 넓이는 $\\pi \\times 10^2 = 100\\pi\\text{ cm}^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 길이와 활꼴의 높이(CD)가 주어질 때 반지름을 구해 원의 넓이를 구하는 문항",
    "primaryMethod": "반지름 r에 대해 r^2 = 8^2 + (r-4)^2을 세워 r=10을 구하고 넓이 100π를 계산한다.",
    "decisiveStep": "8r = 80 => r = 10 => 넓이 100π",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q04-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_04"
    },
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "삼각형의 내접원",
      "접선의 길이"
    ],
    "content": "그림과 같이 $\\triangle ABC$는 원 $O$에 외접하고, 세 점 $P$, $Q$, $R$은 각각 변 $AB$, $BC$, $CA$ 위의 접점이다. $\\overline{AP} = 3\\text{ cm}$, $\\overline{BQ} = 5\\text{ cm}$이고 $\\triangle ABC$의 둘레의 길이가 $24\\text{ cm}$일 때, $\\overline{AC}$의 길이는? [4점]",
    "choices": [
      "$4\\text{ cm}$",
      "$6\\text{ cm}$",
      "$7\\text{ cm}$",
      "$8\\text{ cm}$",
      "$9\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로\n$$\\overline{AR} = \\overline{AP} = 3\\text{ cm}, \\quad \\overline{BP} = \\overline{BQ} = 5\\text{ cm}$$\n입니다. $\\overline{CR} = \\overline{CQ} = c\\text{ cm}$라 하면 $\\triangle ABC$의 둘레의 길이는\n$$2(3 + 5 + c) = 24$$\n이므로 $8 + c = 12$에서 $c = 4$입니다.\n따라서 $\\overline{AC} = \\overline{AR} + \\overline{CR} = 3 + 4 = 7\\text{ (cm)}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레와 두 접선 조각이 주어질 때 나머지 한 변의 길이를 역산하는 문항",
    "primaryMethod": "둘레=2(3+5+c)=24에서 c=4를 구하고 AC=3+4=7을 구한다.",
    "decisiveStep": "8 + c = 12 => c = 4 => AC = 7",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q05-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_05"
    },
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
      "지름에 대한 원주각",
      "중심각과 원주각"
    ],
    "content": "그림과 같이 $\\overline{AB}$를 지름으로 하는 반원 $O$ 위의 두 점 $C$, $D$가 $A$, $C$, $D$, $B$의 순서대로 놓여 있고, 두 현 $AC$, $BD$의 연장선이 반원 밖의 점 $P$에서 만난다. $\\angle APB = 58^\\circ$일 때, $\\angle COD$의 크기는? [4점]",
    "choices": [
      "$58^\\circ$",
      "$64^\\circ$",
      "$68^\\circ$",
      "$70^\\circ$",
      "$74^\\circ$"
    ],
    "answer": "②",
    "solution": "보조현 $\\overline{BC}$를 그으면 $\\overline{AB}$가 반원 $O$의 지름이므로 지름에 대한 원주각의 크기는 $\\angle ACB = 90^\\circ$입니다.\n따라서 $\\angle BCP = 180^\\circ - 90^\\circ = 90^\\circ$이고, 직각삼각형 $BCP$에서\n$$\\angle CBP = 90^\\circ - \\angle APB = 90^\\circ - 58^\\circ = 32^\\circ$$\n입니다. 이때 $\\angle CBD = \\angle CBP = 32^\\circ$는 호 $CD$에 대한 원주각이므로 같은 호 $CD$에 대한 중심각 $\\angle COD$의 크기는\n$$\\angle COD = 2 \\times 32^\\circ = 64^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름에 대한 원주각 90°와 직각삼각형 내각 합을 이용해 중심각 ∠COD를 역산하는 2015 개정 준수 문항",
    "primaryMethod": "보조선 BC를 그어 ∠BCP=90°임을 이용하고, ∠CBD=32°로부터 ∠COD=64°를 구한다.",
    "decisiveStep": "∠CBD = 90° - 58° = 32° => ∠COD = 64°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q06-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_06"
    },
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
      "호의 길이와 원주각",
      "비례식"
    ],
    "content": "그림과 같이 원 $O$ 위의 네 점 $A$, $B$, $C$, $P$가 이 순서대로 놓여 있다. 호 $AB$의 길이가 $4\\text{ cm}$, 호 $BC$의 길이가 $11\\text{ cm}$이고 원주각 $\\angle APC = 75^\\circ$일 때, 원 $O$의 둘레의 길이는? [4점]",
    "choices": [
      "$24\\text{ cm}$",
      "$28\\text{ cm}$",
      "$30\\text{ cm}$",
      "$36\\text{ cm}$",
      "$40\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "원주각 $\\angle APC = 75^\\circ$가 바라보는 호는 호 $ABC$이므로 호 $ABC$에 대한 중심각의 크기는\n$$2 \\times 75^\\circ = 150^\\circ$$\n입니다. 한편 호 $ABC$의 길이는 $4 + 11 = 15\\text{ (cm)}$입니다.\n한 원에서 호의 길이는 중심각의 크기에 정비례하므로 원 $O$의 둘레의 길이를 $L\\text{ cm}$라 하면\n$$15 : L = 150^\\circ : 360^\\circ$$\n이므로 $L = 15 \\times \\dfrac{360}{150} = 36\\text{ (cm)}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 호의 길이와 원주각으로부터 전체 원의 둘레를 역산하는 문항",
    "primaryMethod": "원주각 75°에서 중심각 150°를 구하고 비례식 15:L=150:360으로 원둘레 36cm를 구한다.",
    "decisiveStep": "중심각 150° => 원둘레 = 15 × 360/150 = 36",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q07-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_07"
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
      "접선과 현이 이루는 각"
    ],
    "content": "그림과 같이 원 $O$에 내접하는 $\\triangle ABC$의 꼭짓점 $A$를 지나는 접선 $AT$에 대하여 $\\angle BAT$의 내부에 작은 호 $AB$가 포함된다. $\\angle BAC = 48^\\circ$, $\\angle ABC = 57^\\circ$일 때, $\\angle BAT$의 크기는? [4점]",
    "choices": [
      "$48^\\circ$",
      "$57^\\circ$",
      "$65^\\circ$",
      "$75^\\circ$",
      "$85^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\triangle ABC$에서 세 내각의 크기의 합은 $180^\\circ$이므로\n$$\\angle ACB = 180^\\circ - (48^\\circ + 57^\\circ) = 75^\\circ$$\n입니다. 접선 $AT$와 현 $AB$가 이루는 각 $\\angle BAT$의 크기는 그 각의 내부에 있는 호 $AB$에 대한 원주각 $\\angle ACB$의 크기와 같으므로\n$$\\angle BAT = \\angle ACB = 75^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 내각으로 원주각을 먼저 구한 뒤 접선과 현이 이루는 각을 구하는 역할 전환 문항",
    "primaryMethod": "∠ACB = 180°-48°-57° = 75°를 구하고 접선과 현의 성질로 ∠BAT = 75°를 얻는다.",
    "decisiveStep": "∠BAT = ∠ACB = 75°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q08-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_08"
    },
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
      "네 점이 한 원 위에 있을 조건",
      "원주각"
    ],
    "content": "그림과 같이 사각형 $ABCD$의 네 꼭짓점이 한 원 위에 있고 두 대각선 $AC$, $BD$가 점 $P$에서 만난다. $\\angle BAC = 38^\\circ$, $\\angle CBD = 47^\\circ$, $\\angle ACD = 42^\\circ$일 때, $\\angle ADB$의 크기는? [4점]",
    "choices": [
      "$53^\\circ$",
      "$49^\\circ$",
      "$47^\\circ$",
      "$42^\\circ$",
      "$38^\\circ$"
    ],
    "answer": "①",
    "solution": "네 점 $A$, $B$, $C$, $D$가 한 원 위에 있으므로 같은 호 $CD$에 대한 원주각의 크기는 같아\n$$\\angle CAD = \\angle CBD = 47^\\circ$$\n입니다. $\\triangle ACD$에서 $\\angle ADC = 180^\\circ - (47^\\circ + 42^\\circ) = 91^\\circ$입니다.\n또한 같은 호 $BC$에 대한 원주각의 크기는 같으므로 $\\angle BDC = \\angle BAC = 38^\\circ$입니다.\n따라서 구하는 각의 크기는\n$$\\angle ADB = \\angle ADC - \\angle BDC = 91^\\circ - 38^\\circ = 53^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각의 성질을 이용해 사각형 내부의 두 원주각을 옮겨 각을 계산하는 문항",
    "primaryMethod": "호 CD의 원주각으로 ∠CAD=47°를 구해 ∠ADC=91°를 얻고, ∠BDC=38°를 뺀다.",
    "decisiveStep": "∠ADB = (180° - 47° - 42°) - 38° = 53°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q09-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_09"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "접선의 길이",
      "부채꼴의 넓이"
    ],
    "content": "그림과 같이 원 밖의 한 점 $P$에서 원 $O$에 그은 두 접선의 접점을 각각 $A$, $B$라 하자. $\\angle APB = 60^\\circ$이고 원 $O$의 반지름의 길이가 $6\\text{ cm}$일 때, 두 접선 $PA$, $PB$와 작은 호 $AB$로 둘러싸인 영역의 넓이는? [5점]",
    "choices": [
      "$(18\\sqrt{3}-6\\pi)\\text{ cm}^2$",
      "$(36\\sqrt{3}-14\\pi)\\text{ cm}^2$",
      "$(36\\sqrt{3} - 12\\pi)\\text{ cm}^2$",
      "$(36\\sqrt{3}-6\\pi)\\text{ cm}^2$",
      "$(72\\sqrt{3}-12\\pi)\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "원의 중심 $O$와 접점 $A$, $B$를 이으면 $\\angle OAP = \\angle OBP = 90^\\circ$이고, $\\overline{OP}$는 $\\angle APB$를 이등분하므로 $\\angle APO = 30^\\circ$입니다.\n직각삼각형 $OAP$에서 $\\overline{OA} = 6\\text{ cm}$이므로\n$$\\overline{PA} = \\sqrt{3}\\,\\overline{OA} = 6\\sqrt{3}\\text{ (cm)}$$\n입니다. 사각형 $PAOB$의 넓이는 $\\triangle OAP$의 넓이의 $2$배이므로\n$$2 \\times \\left(\\dfrac{1}{2} \\times 6 \\times 6\\sqrt{3}\\right) = 36\\sqrt{3}\\text{ (cm}^2\\text{)}$$\n입니다. 한편 $\\angle AOB = 180^\\circ - 60^\\circ = 120^\\circ$이므로 부채꼴 $OAB$의 넓이는\n$$\\pi \\times 6^2 \\times \\dfrac{120}{360} = 12\\pi\\text{ (cm}^2\\text{)}$$\n입니다. 따라서 영역의 넓이는 $(36\\sqrt{3} - 12\\pi)\\text{ cm}^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사각형 PAOB에서 부채꼴 OAB를 제외한 영역의 넓이를 구하는 심화 문항",
    "primaryMethod": "직각삼각형 OAP에서 PA=6√3을 구해 사각형 넓이 36√3에서 중심각 120° 부채꼴 넓이 12π를 뺀다.",
    "decisiveStep": "36√3 - 12π",
    "crossConceptKeys": [
      "M3-05-TRIG_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q10-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_10"
    },
    "rpmPrimaryRecordId": "M3-RPM-073",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "접선과 닮음",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 원 밖의 한 점 $P$에서 원 $O$에 그은 두 접선의 접점을 각각 $A$, $B$라 하자. 원 $O$의 반지름의 길이가 $5\\text{ cm}$이고 $\\overline{AB} = 8\\text{ cm}$일 때, $\\overline{PA}$의 길이는? [5점]",
    "choices": [
      "$\\dfrac{15}{4}\\text{ cm}$",
      "$\\dfrac{16}{3}\\text{ cm}$",
      "$6\\text{ cm}$",
      "$\\dfrac{20}{3}\\text{ cm}$",
      "$\\dfrac{25}{3}\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "$\\overline{OP}$와 $\\overline{AB}$의 교점을 $M$이라 하면 두 접선의 대칭성에 의해 $\\overline{OP} \\perp \\overline{AB}$이고 $\\overline{AM} = \\dfrac{1}{2}\\overline{AB} = 4\\text{ cm}$입니다.\n직각삼각형 $OAM$에서 $\\overline{OA} = 5\\text{ cm}$이므로\n$$\\overline{OM} = \\sqrt{5^2 - 4^2} = 3\\text{ (cm)}$$\n입니다. $\\triangle OMA$와 $\\triangle OAP$는 $\\angle OMA = \\angle OAP = 90^\\circ$이고 $\\angle AOM$이 공통이므로 닮음($AA$ 닮음)입니다. 따라서\n$$\\overline{OM} : \\overline{OA} = \\overline{AM} : \\overline{PA} \\implies 3 : 5 = 4 : \\overline{PA}$$\n이므로 $\\overline{PA} = \\dfrac{20}{3}\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 접점 사이 현의 길이가 주어질 때 접선의 길이를 닮음으로 역산하는 문항",
    "primaryMethod": "OM=3을 구하고 △OMA∽△OAP 닮음비 3:5=4:PA로 PA=20/3을 구한다.",
    "decisiveStep": "OM=3 => 3:5=4:PA => PA=20/3",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q11-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_11"
    },
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "접선과 현이 이루는 각",
      "지름에 대한 원주각",
      "평행선과 원주각"
    ],
    "content": "그림과 같이 직선 $TU$는 원 $O$ 위의 점 $B$에서의 접선이고, $\\overline{AC}$는 원 $O$의 지름이다(점 $T$는 $A$쪽, 점 $U$는 $C$쪽에 놓여 있다). 점 $D$는 원 위의 점으로 $\\overline{AD} \\parallel TU$이고 두 현 $AC$, $BD$가 점 $P$에서 만날 때, $\\angle CBU = 28^\\circ$이면 $\\angle BPC$의 크기는? [5점]",
    "choices": [
      "$76^\\circ$",
      "$84^\\circ$",
      "$90^\\circ$",
      "$96^\\circ$",
      "$112^\\circ$"
    ],
    "answer": "②",
    "solution": "접선 $TU$과 현 $BC$가 이루는 각 $\\angle CBU = 28^\\circ$이므로 접선과 현이 이루는 각의 성질에 의해 호 $BC$에 대한 원주각 $\\angle BAC = 28^\\circ$입니다.\n$\\overline{AC}$가 원 $O$의 지름이므로 $\\angle ABC = 90^\\circ$이고, $\\angle ACB = 90^\\circ - 28^\\circ = 62^\\circ$입니다.\n접선 $TU$과 현 $AB$가 이루는 각 $\\angle ABT$는 호 $AB$에 대한 원주각 $\\angle ACB$와 같으므로 $\\angle ABT = 62^\\circ$입니다.\n이때 $\\overline{AD} \\parallel TU$이므로 엇각의 성질에 의해 $\\angle DAB = \\angle ABT = 62^\\circ$이고, 호 $AB$에 대한 원주각 $\\angle ADB = \\angle ACB = 62^\\circ$입니다.\n$\\triangle ABD$에서 $\\angle ABD = 180^\\circ - (62^\\circ + 62^\\circ) = 56^\\circ$입니다.\n따라서 $\\triangle ABP$의 외각 $\\angle BPC$의 크기는\n$$\\angle BPC = \\angle BAP + \\angle ABP = 28^\\circ + 56^\\circ = 84^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름·접선·평행선 조건을 원주각과 삼각형의 외각 성질만으로 풀어내는 2015 개정 심화 문항",
    "primaryMethod": "∠BAC=28°, ∠ACB=62°를 구하고 평행선 엇각으로 ∠DAB=∠ADB=62° => ∠ABD=56°를 얻어 외각 ∠BPC=84°를 계산한다.",
    "decisiveStep": "∠BPC = ∠BAP + ∠ABP = 28° + 56° = 84°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONVERGENT",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q12-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_12"
    },
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_CORRELATION",
    "category": "통계 > 상관관계",
    "tags": [
      "음의 상관관계",
      "상관관계 판별"
    ],
    "content": "다음 &lt;보기&gt;의 두 변량 사이의 관계 중 음의 상관관계인 것을 모두 고른 것은? [3점]<br>&lt;보기&gt;<br>ㄱ. 어느 학교 학생들의 키와 수학 성적<br>ㄴ. 에어컨 사용 시간과 전기 요금<br>ㄷ. 산의 높이와 그 지점의 기온<br>ㄹ. 자동차의 연식(사용 기간)과 중고차 가격<br>ㅁ. 여름철 낮 최고 기온과 아이스크림 판매량",
    "choices": [
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄷ, ㅁ",
      "ㄹ, ㅁ",
      "ㄷ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "한 변량이 커질수록 다른 변량이 작아지는 경향이 있을 때 음의 상관관계라고 합니다.\nㄱ은 상관관계가 없고, ㄴ과 ㅁ은 한 변량이 커질수록 다른 변량도 커지는 양의 상관관계입니다.\nㄷ은 산이 높아질수록 기온이 내려가고, ㄹ은 사용 기간이 길어질수록 중고차 가격이 내려가므로 모두 음의 상관관계입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 두 변량 사이의 상관관계를 판별하는 문항",
    "primaryMethod": "x가 커질 때 y가 작아지는 경향인 ㄷ, ㄹ을 고른다.",
    "decisiveStep": "음의 상관관계: ㄷ, ㄹ",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_22_HR_2F_U2_13"
    },
    "rpmPrimaryRecordId": "M3-RPM-091",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값",
    "tags": [
      "줄기와 잎 그림",
      "중앙값",
      "최빈값"
    ],
    "content": "다음 줄기와 잎 그림은 어느 동아리 학생 $18$명의 하루 동안 독서 시간(단위: 분)을 조사하여 나타낸 것이다. 이 자료의 중앙값과 최빈값의 합은? [4점]<br>(단, $1\\,|\\,2$는 $12$분이다.)<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th style=\"padding:2px 4px\">줄기</th><th style=\"padding:2px 4px\">잎</th></tr><tr><td style=\"padding:2px 4px\">$1$</td><td style=\"padding:2px 4px\">$2 \\quad 5 \\quad 8 \\quad 9$</td></tr><tr><td style=\"padding:2px 4px\">$2$</td><td style=\"padding:2px 4px\">$1 \\quad 3 \\quad 4 \\quad 4 \\quad 7 \\quad 8$</td></tr><tr><td style=\"padding:2px 4px\">$3$</td><td style=\"padding:2px 4px\">$0 \\quad 2 \\quad 5 \\quad 5 \\quad 5 \\quad 9$</td></tr><tr><td style=\"padding:2px 4px\">$4$</td><td style=\"padding:2px 4px\">$2 \\quad 6$</td></tr></table>",
    "choices": [
      "$62$분",
      "$62.5$분",
      "$63$분",
      "$63.5$분",
      "$64$분"
    ],
    "answer": "②",
    "solution": "자료의 개수가 $18$개(짝수)이므로 작은 값부터 차례로 나열했을 때 $9$번째 값과 $10$번째 값의 평균이 중앙값입니다.\n$1$줄기에 $4$개, $2$줄기에 $6$개가 있으므로 $9$번째 값은 $27$, $10$번째 값은 $28$입니다. 따라서 중앙값은\n$$\\dfrac{27 + 28}{2} = 27.5\\text{ (분)}$$\n입니다. 한편 $35$가 $3$번으로 가장 많이 나타나므로 최빈값은 $35$분입니다.\n따라서 중앙값과 최빈값의 합은 $27.5 + 35 = 62.5$분입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "줄기와 잎 그림에서 짝수 개 자료의 중앙값과 최빈값을 구해 합을 구하는 문항",
    "primaryMethod": "9번째(27)와 10번째(28)의 평균 27.5와 최빈값 35를 더한다.",
    "decisiveStep": "27.5 + 35 = 62.5",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_22_HR_2F_U2_14"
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
      "평균",
      "중앙값"
    ],
    "content": "다음 $6$개의 변량 $2$, $4$, $8$, $16$, $a$, $b$ ($a > b$)의 평균이 $8$이고 중앙값이 $7$일 때, $a - b$의 값은? [4점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "변량이 $6$개이고 평균이 $8$이므로 전체 합은 $6 \\times 8 = 48$입니다.\n따라서 $2 + 4 + 8 + 16 + a + b = 48$에서 $a + b = 18$입니다.\n변량을 작은 값부터 순서대로 나열했을 때 중앙값은 $3$번째 값과 $4$번째 값의 평균이므로, 가운데 두 값의 합은 $2 \\times 7 = 14$여야 합니다.\n고정된 네 수 $2, 4, 8, 16$과 $a + b = 18$($a > b$)을 고려하면, 가운데 두 수가 $b$와 $8$일 때 $b + 8 = 14$에서 $b = 6$, $a = 12$가 되어 순서가 $2, 4, 6, 8, 12, 16$으로 조건을 만족합니다.\n(다른 배치는 가운데 두 수의 합이 $14$가 되면서 대소 관계와 $a+b=18$을 동시에 만족할 수 없습니다.)\n따라서 $a - b = 12 - 6 = 6$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 개 자료의 평균과 중앙값 조건으로 두 미지수를 유일하게 결정하는 문항",
    "primaryMethod": "a+b=18과 짝수 개 자료의 중앙값 7(가운데 두 수 합 14) 조건을 만족하는 순서 배치를 찾아 b=6, a=12를 구한다.",
    "decisiveStep": "b=6, a=12 => a - b = 6",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_22_HR_2F_U2_15"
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
    "conceptClusterKey": "STATISTICS_DISPERSION",
    "category": "통계 > 산포도",
    "tags": [
      "편차의 합",
      "분산"
    ],
    "content": "다음 표는 어느 농구 선수가 $5$경기 동안 넣은 3점 슛 개수의 편차를 나타낸 것이다. 3점 슛 개수의 평균이 $5$개일 때, 3경기에서 넣은 3점 슛의 개수와 $5$경기 3점 슛 개수의 분산의 합은? [4점]<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th style=\"padding:2px 4px\">경기</th><th style=\"padding:2px 4px\">1경기</th><th style=\"padding:2px 4px\">2경기</th><th style=\"padding:2px 4px\">3경기</th><th style=\"padding:2px 4px\">4경기</th><th style=\"padding:2px 4px\">5경기</th></tr><tr><td style=\"padding:2px 4px\">편차(개)</td><td style=\"padding:2px 4px\">$4$</td><td style=\"padding:2px 4px\">$-3$</td><td style=\"padding:2px 4px\">$x$</td><td style=\"padding:2px 4px\">$1$</td><td style=\"padding:2px 4px\">$0$</td></tr></table>",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "편차의 총합은 항상 $0$이므로\n$$4 + (-3) + x + 1 + 0 = 0 \\implies x = -2$$\n입니다. 평균이 $5$개이므로 3경기에서 넣은 3점 슛의 개수는 $5 + (-2) = 3$개입니다.\n또한 $5$경기의 분산은 편차의 제곱의 평균이므로\n$$\\dfrac{4^2 + (-3)^2 + (-2)^2 + 1^2 + 0^2}{5} = \\dfrac{16 + 9 + 4 + 1 + 0}{5} = \\dfrac{30}{5} = 6$$\n입니다. 따라서 구하는 합은 $3 + 6 = 9$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "편차의 합 0 성질로 미지수를 구하고 변량과 분산을 함께 계산하는 문항",
    "primaryMethod": "편차 합 0에서 x=-2를 구해 3경기 개수 3과 분산 6을 더해 9를 구한다.",
    "decisiveStep": "x=-2 => 3경기 3개, 분산 6 => 합 9",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_22_HR_2F_U2_16"
    },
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
      "평균과 분산의 해석",
      "자료의 고른 정도"
    ],
    "content": "다음 표는 학생 $5$명의 일주일 동안 하루 독서 시간(단위: 분)의 평균과 분산을 나타낸 것이다. 표에 대한 설명 중 옳지 않은 것은? [4점]<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th style=\"padding:2px 4px\">학생</th><th style=\"padding:2px 4px\">지수</th><th style=\"padding:2px 4px\">민호</th><th style=\"padding:2px 4px\">서연</th><th style=\"padding:2px 4px\">태오</th><th style=\"padding:2px 4px\">하은</th></tr><tr><td style=\"padding:2px 4px\">평균(분)</td><td style=\"padding:2px 4px\">$45$</td><td style=\"padding:2px 4px\">$52$</td><td style=\"padding:2px 4px\">$48$</td><td style=\"padding:2px 4px\">$52$</td><td style=\"padding:2px 4px\">$40$</td></tr><tr><td style=\"padding:2px 4px\">분산</td><td style=\"padding:2px 4px\">$16$</td><td style=\"padding:2px 4px\">$9$</td><td style=\"padding:2px 4px\">$25$</td><td style=\"padding:2px 4px\">$4$</td><td style=\"padding:2px 4px\">$12$</td></tr></table>",
    "choices": [
      "하루 독서 시간이 가장 고른 학생은 태오이다.",
      "하루 독서 시간이 가장 고르지 않은 학생은 서연이다.",
      "하은이의 독서 시간이 지수의 독서 시간보다 더 고르지 않다.",
      "민호의 독서 시간이 지수의 독서 시간보다 더 고르다.",
      "민호와 태오는 일주일 동안의 총 독서 시간이 같다."
    ],
    "answer": "③",
    "solution": "표준편차와 마찬가지로 분산이 작을수록 자료가 평균 주위에 모여 있어 분포 상태가 더 고릅니다.\n하은이의 분산은 $12$이고 지수의 분산은 $16$이므로 하은이의 독서 시간이 지수의 독서 시간보다 더 고릅니다.\n따라서 '하은이의 독서 시간이 지수의 독서 시간보다 더 고르지 않다.'는 설명은 옳지 않습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균과 분산 표를 해석해 옳지 않은 설명을 고르는 문항",
    "primaryMethod": "분산이 작을수록 고르므로 하은(12)이 지수(16)보다 더 고르다.",
    "decisiveStep": "하은(12) < 지수(16) => 하은이 더 고르다",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_22_HR_2F_U2_17"
    },
    "rpmPrimaryRecordId": "M3-RPM-086",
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
    "conceptClusterKey": "STATISTICS_DISPERSION",
    "category": "통계 > 산포도",
    "tags": [
      "대푯값과 산포도의 성질",
      "편차와 표준편차"
    ],
    "content": "다음 &lt;보기&gt;에서 대푯값과 산포도에 대한 설명으로 옳은 것을 모두 고른 것은? [4점]<br>&lt;보기&gt;<br>ㄱ. 어떤 자료의 모든 변량이 같으면 분산은 $1$이다.<br>ㄴ. 편차의 절댓값이 클수록 그 변량은 평균에서 멀리 떨어져 있다.<br>ㄷ. 자료의 각 변량에 똑같이 $5$를 더하면 표준편차도 $5$만큼 커진다.<br>ㄹ. 평균이 서로 다른 두 자료에서도 분산이나 표준편차로 산포도를 비교할 수 있다.<br>ㅁ. 변량이 $5$개인 자료에서 편차 $4$개가 모두 양수이면 나머지 $1$개의 편차도 양수일 수 있다.",
    "choices": [
      "ㄴ, ㄹ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄹ, ㅁ"
    ],
    "answer": "①",
    "solution": "ㄱ. 모든 변량이 같으면 모든 편차가 $0$이므로 분산은 $0$입니다. (거짓)\nㄴ. 편차는 $($변량$)-($평균$)$이므로 편차의 절댓값이 클수록 평균에서 멀리 떨어져 있습니다. (참)\nㄷ. 모든 변량에 $5$를 더하면 평균도 $5$만큼 커지므로 편차는 변하지 않고 표준편차도 변하지 않습니다. (거짓)\nㄹ. 분산과 표준편차는 각 자료의 자기 평균으로부터 흩어진 정도를 나타내므로 평균이 다른 두 자료에서도 산포도를 비교할 수 있습니다. (참)\nㅁ. 편차의 총합은 항상 $0$이므로 $4$개의 편차가 양수이면 나머지 $1$개의 편차는 반드시 음수여야 합니다. (거짓)\n따라서 옳은 것은 ㄴ, ㄹ입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산포도와 편차의 개념적 성질을 판별하는 문항",
    "primaryMethod": "상수 자료의 분산 0, 평행이동 불변, 편차 합 0 성질을 점검해 ㄴ, ㄹ을 고른다.",
    "decisiveStep": "옳은 보기: ㄴ, ㄹ",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_22_HR_2F_U2_18"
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
    "content": "그림은 어느 반 학생 $20$명의 수학 성적(가로축)과 과학 성적(세로축)에 대한 산점도의 개략도이다. (두 축의 시작점은 각각 30점이며, 다섯 학생 이외의 점은 분포를 나타내기 위한 예이다.) 점으로 표시된 다섯 학생의 좌표는 $A(60, 70)$, $B(50, 80)$, $C(80, 90)$, $D(90, 70)$, $E(70, 50)$이고, 전체 $20$명의 분포는 오른쪽 위를 향하며 수학 성적보다 과학 성적이 더 높은 학생이 $7$명, 두 성적이 같은 학생이 $4$명이다. 다음 설명 중 옳은 것은? [4점]",
    "choices": [
      "$D$와 $E$는 모두 수학 성적보다 과학 성적이 높다.",
      "$A$, $B$, $C$, $D$, $E$ 중에서 과학 성적이 가장 높은 학생은 $B$이다.",
      "수학 성적이 과학 성적보다 높은 학생은 $9$명이다.",
      "$A$, $B$, $C$, $D$, $E$ 중에서 두 성적의 합이 가장 큰 학생은 $D$이다.",
      "수학 성적과 과학 성적 사이에는 음의 상관관계가 있다."
    ],
    "answer": "③",
    "solution": "전체 $20$명 중 수학 성적보다 과학 성적이 높은 학생이 $7$명, 두 성적이 같은 학생이 $4$명이므로 수학 성적이 과학 성적보다 높은 학생은 $20 - 7 - 4 = 9$명입니다. (참)\n$D(90, 70)$과 $E(70, 50)$은 모두 수학 성적이 더 높고, 다섯 학생 중 과학 성적이 가장 높은 학생은 $C(80, 90)$이며, 두 성적의 합이 가장 큰 학생도 $C$($80+90=170$)입니다. 또한 전체 분포가 오른쪽 위를 향하므로 양의 상관관계가 있습니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산점도에서 직선 y=x 기준 분할과 점의 좌표를 해석하는 문항",
    "primaryMethod": "전체 20명에서 y>x 7명과 y=x 4명을 빼서 y<x 9명을 구한다.",
    "decisiveStep": "20 - 7 - 4 = 9명",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q19-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_19"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_DISPERSION",
    "category": "통계 > 산포도",
    "tags": [
      "평균과 분산",
      "곱셈 공식의 변형"
    ],
    "content": "다음 자료는 어느 지역의 $6$일 동안의 낮 최고 기온(단위: $^\\circ\\text{C}$)을 조사한 것이다.<br>$$11, \\quad 8, \\quad 12, \\quad a, \\quad b, \\quad 5 \\quad (a > b)$$<br>이 자료의 평균이 $8^\\circ\\text{C}$이고 분산이 $\\dfrac{22}{3}$일 때, $a - b$의 값은? [5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "자료가 $6$개이고 평균이 $8^\\circ\\text{C}$이므로 전체 합은 $6 \\times 8 = 48$입니다.\n$$11 + 8 + 12 + a + b + 5 = 48 \\implies a + b = 12$$\n또한 분산이 $\\dfrac{22}{3}$이므로 편차의 제곱의 합은 $6 \\times \\dfrac{22}{3} = 44$입니다.\n평균 $8$에 대한 네 값 $11, 8, 12, 5$의 편차는 각각 $3, 0, 4, -3$이고 그 제곱의 합은\n$$3^2 + 0^2 + 4^2 + (-3)^2 = 9 + 0 + 16 + 9 = 34$$\n이므로 나머지 두 변량 $a, b$의 편차의 제곱의 합은\n$$(a - 8)^2 + (b - 8)^2 = 44 - 34 = 10$$\n입니다. $u = a - 8$, $v = b - 8$이라 하면 $a > b$이므로 $u > v$이고,\n$$u + v = (a + b) - 16 = 12 - 16 = -4$$\n입니다. 따라서\n$$2uv = (u + v)^2 - (u^2 + v^2) = (-4)^2 - 10 = 6$$\n이므로\n$$(u - v)^2 = (u^2 + v^2) - 2uv = 10 - 6 = 4$$\n입니다. $u - v > 0$이므로 $a - b = u - v = 2$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균과 분산으로 두 미지수의 합과 편차 제곱 합을 구한 뒤 곱셈 공식 변형으로 차를 구하는 심화 문항",
    "primaryMethod": "a+b=12와 (a-8)^2+(b-8)^2=10에서 u=a-8, v=b-8의 차 u-v=2를 구한다.",
    "decisiveStep": "(u-v)^2 = 10 - 6 = 4 => a - b = 2",
    "crossConceptKeys": [
      "M3-02-POLY_MULT"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONVERGENT",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_22_HR_2F_U2_20"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "직각삼각형의 내접원",
      "피타고라스 정리"
    ],
    "content": "[서술형 1] 그림과 같이 $\\angle B = 90^\\circ$인 직각삼각형 $ABC$가 원 $O$에 외접하고, 세 점 $D$, $E$, $F$는 각각 변 $AB$, $BC$, $CA$ 위의 접점이다. $\\overline{AF} = 3\\text{ cm}$, $\\overline{CF} = 10\\text{ cm}$일 때, 원 $O$의 넓이를 구하시오. [5점]",
    "choices": [],
    "answer": "$4\\pi\\text{ cm}^2$",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로\n$$\\overline{AD} = \\overline{AF} = 3\\text{ cm}, \\quad \\overline{CE} = \\overline{CF} = 10\\text{ cm}$$\n입니다. 원 $O$의 반지름의 길이를 $r\\text{ cm}$라 하면 $\\angle B = 90^\\circ$이고 $\\angle ODB = \\angle OEB = 90^\\circ$, $\\overline{OD} = \\overline{OE} = r$이므로 사각형 $DBEO$는 정사각형이 되어 $\\overline{BD} = \\overline{BE} = r\\text{ cm}$입니다.\n따라서 $\\overline{AB} = r + 3$, $\\overline{BC} = r + 10$, $\\overline{AC} = 3 + 10 = 13\\text{ cm}$입니다.\n직각삼각형 $ABC$에서 피타고라스 정리에 의해\n$$(r + 3)^2 + (r + 10)^2 = 13^2$$\n이를 전개하여 정리하면 $2r^2 + 26r + 109 = 169$, 즉 $r^2 + 13r - 30 = 0$입니다.\n$(r + 15)(r - 2) = 0$이고 $r > 0$이므로 $r = 2\\text{ cm}$입니다.\n따라서 원 $O$의 넓이는 $\\pi \\times 2^2 = 4\\pi\\text{ cm}^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 내접원 접선 길이와 피타고라스 정리를 결합해 내접원의 넓이를 구하는 서술형",
    "primaryMethod": "(r+3)^2 + (r+10)^2 = 13^2을 풀어 r=2를 구하고 넓이 4π를 구한다.",
    "decisiveStep": "r^2 + 13r - 30 = 0 => r=2 => 4π",
    "crossConceptKeys": [
      "M3-03-QUAD_EQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONVERGENT",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q21-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_21"
    },
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
      "지름에 대한 원주각",
      "접선과 현이 이루는 각"
    ],
    "content": "[서술형 2] 그림과 같이 원 $O$의 지름 $\\overline{AC}$의 연장선 위의 점 $P$에서 원 $O$에 그은 접선의 접점을 $B$라 하자(점 $C$는 선분 $AP$ 위에 있다). $\\angle BPC = 26^\\circ$일 때, $\\angle BAC$의 크기를 구하시오. [5점]",
    "choices": [],
    "answer": "$32^\\circ$",
    "solution": "$\\angle BAC = x$라 하자. $\\overline{AC}$가 원 $O$의 지름이므로 $\\angle ABC = 90^\\circ$이고, 직각삼각형 $ABC$에서 $\\angle ACB = 90^\\circ - x$입니다.\n한편 접선 $PB$와 현 $BC$가 이루는 각의 크기는 호 $BC$에 대한 원주각의 크기와 같으므로 $\\angle PBC = \\angle BAC = x$입니다.\n$\\triangle BPC$에서 $\\angle ACB$는 외각이므로\n$$\\angle ACB = \\angle PBC + \\angle BPC$$\n즉, $90^\\circ - x = x + 26^\\circ$입니다.\n따라서 $2x = 64^\\circ$이므로 $\\angle BAC = x = 32^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_향림중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외부 교각이 주어졌을 때 접선과 현, 지름에 대한 원주각을 이용해 원주각을 역산하는 서술형",
    "primaryMethod": "∠BAC=x로 두고 외각 관계 90°-x = x+26°를 풀어 x=32°를 구한다.",
    "decisiveStep": "90° - x = x + 26° => x = 32°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/22_향림중_2학기_기말_중3_유사2/q22-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_22_HR_2F_U2_22"
    },
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
    "category": "통계 > 대푯값",
    "tags": [
      "중앙값",
      "평균"
    ],
    "content": "[서술형 3] $5$개의 변량 $12$, $18$, $25$, $29$, $x$의 중앙값이 $21$일 때, 이 $5$개의 변량의 평균을 구하시오. [5점]",
    "choices": [],
    "answer": "$21$",
    "solution": "변량이 $5$개(홀수)이므로 작은 값부터 차례로 나열했을 때 중앙값은 $3$번째 값입니다.\n이미 주어진 네 변량 $12, 18, 25, 29$ 중에는 $21$이 없으므로 중앙값이 $21$이 되려면 $x = 21$이어야 합니다($12 < 18 < 21 < 25 < 29$).\n따라서 $5$개의 변량의 평균은\n$$\\dfrac{12 + 18 + 21 + 25 + 29}{5} = \\dfrac{105}{5} = 21$$\n입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 개 자료의 중앙값 조건으로 미지수를 구한 뒤 평균을 구하는 서술형",
    "primaryMethod": "5개 자료의 중앙값은 3번째 값이므로 x=21이고 평균 (12+18+21+25+29)/5=21을 구한다.",
    "decisiveStep": "x = 21 => 평균 = 21",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_22_HR_2F_U2_23"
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
      "표준편차 계산",
      "고른 정도 비교"
    ],
    "content": "[서술형 4] 아래 표는 서준이와 예진이가 각각 $5$회의 양궁 경기에서 얻은 점수를 조사하여 나타낸 것이다. 서준이와 예진이의 점수의 평균이 각각 $42$점, $45$점일 때, 다음 물음에 답하시오. [5점]<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th style=\"padding:2px 4px\">구분</th><th style=\"padding:2px 4px\">1회</th><th style=\"padding:2px 4px\">2회</th><th style=\"padding:2px 4px\">3회</th><th style=\"padding:2px 4px\">4회</th><th style=\"padding:2px 4px\">5회</th></tr><tr><td style=\"padding:2px 4px\">서준(점)</td><td style=\"padding:2px 4px\">$39$</td><td style=\"padding:2px 4px\">$45$</td><td style=\"padding:2px 4px\">$42$</td><td style=\"padding:2px 4px\">$41$</td><td style=\"padding:2px 4px\">$43$</td></tr><tr><td style=\"padding:2px 4px\">예진(점)</td><td style=\"padding:2px 4px\">$43$</td><td style=\"padding:2px 4px\">$47$</td><td style=\"padding:2px 4px\">$45$</td><td style=\"padding:2px 4px\">$44$</td><td style=\"padding:2px 4px\">$46$</td></tr></table><br>(1) 서준이와 예진이의 점수의 표준편차를 각각 구하시오.<br>(2) 두 사람 중 점수의 변화가 더 작은 사람은 누구인지 쓰시오.",
    "choices": [],
    "answer": "(1) 서준: $2$점, 예진: $\\sqrt{2}$점 (2) 예진",
    "solution": "(1) 서준이의 평균이 $42$점이므로 각 회의 편차는 $-3, 3, 0, -1, 1$입니다.\n분산은 $\\dfrac{(-3)^2 + 3^2 + 0^2 + (-1)^2 + 1^2}{5} = \\dfrac{20}{5} = 4$이므로 서준이의 표준편차는 $\\sqrt{4} = 2$점입니다.\n예진이의 평균이 $45$점이므로 각 회의 편차는 $-2, 2, 0, -1, 1$입니다.\n분산은 $\\dfrac{(-2)^2 + 2^2 + 0^2 + (-1)^2 + 1^2}{5} = \\dfrac{10}{5} = 2$이므로 예진이의 표준편차는 $\\sqrt{2}$점입니다.\n(2) 표준편차가 작을수록 점수의 변화가 작고 고르므로, $\\sqrt{2} < 2$에 의해 점수의 변화가 더 작은 사람은 예진입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 자료의 표준편차를 각각 계산하고 점수의 고른 정도를 비교하는 서술형",
    "primaryMethod": "편차 제곱의 평균으로 분산(서준 4, 예진 2)을 구하고 양의 제곱근으로 표준편차를 구해 비교한다.",
    "decisiveStep": "서준 표준편차 2, 예진 표준편차 √2 => 예진",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_22_HR_2F_U2_24"
    },
    "rpmPrimaryRecordId": "M3-RPM-086",
    "problemTypeKey": null,
    "templateKey": null
  }
];
