window.examTitle = "24_연향중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2024 연향중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "24_연향중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/24_연향중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100,
  "ans_seq": [
    4,
    1,
    3,
    2,
    5,
    4,
    3,
    5,
    1,
    2,
    5,
    2,
    2,
    3,
    1,
    5,
    4,
    1,
    3,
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
      "피타고라스",
      "반지름"
    ],
    "content": "원 $O$의 중심에서 길이가 $10\\rm\\,cm$인 현 $\\overline{AB}$까지의 거리가 $4\\rm\\,cm$일 때, 원 $O$의 반지름의 길이를 구하면? (3점)",
    "choices": [
      "$6\\rm\\,cm$",
      "$\\sqrt{38}\\rm\\,cm$",
      "$\\sqrt{39}\\rm\\,cm$",
      "$\\sqrt{41}\\rm\\,cm$",
      "$\\sqrt{43}\\rm\\,cm$"
    ],
    "answer": "④",
    "solution": "원 $O$의 중심에서 현 $\\overline{AB}$에 내린 수선의 발을 $M$이라 하면 현이 수직이등분되므로 $\\overline{AM} = \\dfrac{1}{2}\\overline{AB} = 5\\rm\\,cm$입니다.\n직각삼각형 $OAM$에서 $\\overline{OM} = 4\\rm\\,cm$이므로 반지름의 길이는\n$$\\overline{OA} = \\sqrt{4^2 + 5^2} = \\sqrt{16 + 25} = \\sqrt{41}\\rm\\,cm$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심거리와 현의 길이에서 피타고라스 정리로 원의 반지름을 역산하는 문항",
    "primaryMethod": "반현 AM=5와 중심거리 OM=4에 피타고라스 정리를 적용해 반지름 √41을 구한다.",
    "decisiveStep": "√(4^2 + 5^2) = √41",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q01-problem.svg",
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
    "category": "원의 성질 > 원의 접선",
    "tags": [
      "접선의 길이",
      "피타고라스"
    ],
    "content": "원 $O$ 밖의 점 $P$에서 원 $O$에 그은 두 접선의 접점을 각각 $A, B$라 하자. 반지름의 길이 $\\overline{OA} = 5\\rm\\,cm$이고 $\\overline{PB} = 2\\sqrt{14}\\rm\\,cm$일 때, 선분 $\\overline{OP}$의 길이를 구하면? (3점)",
    "choices": [
      "$9\\rm\\,cm$",
      "$\\sqrt{80}\\rm\\,cm$",
      "$\\sqrt{73}\\rm\\,cm$",
      "$8\\rm\\,cm$",
      "$7\\rm\\,cm$"
    ],
    "answer": "①",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{PA} = \\overline{PB} = 2\\sqrt{14}\\rm\\,cm$입니다.\n접선과 반지름은 접점에서 수직이므로 $\\angle OAP = 90^\\circ$이고, 직각삼각형 $OAP$에서\n$$\\overline{OP} = \\sqrt{\\overline{OA}^2 + \\overline{PA}^2} = \\sqrt{5^2 + (2\\sqrt{14})^2} = \\sqrt{25 + 56} = \\sqrt{81} = 9\\rm\\,cm$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 접선 길이에서 직각삼각형 빗변 OP의 길이를 구하는 기본 문항",
    "primaryMethod": "PA=PB=2√14와 OA=5에 피타고라스 정리를 적용해 OP=9를 구한다.",
    "decisiveStep": "√(25 + 56) = 9",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "category": "원의 성질 > 원의 접선",
    "tags": [
      "반원 외접사각형",
      "둘레",
      "반지름"
    ],
    "content": "사각형 $ABCD$에서 $\\overline{AD}, \\overline{BC}, \\overline{CD}$는 선분 $\\overline{AB}$를 지름으로 하는 반원 $O$에 접하고 세 점 $A, B, E$는 각각 $AD$, $BC$, $CD$와의 접점이다. 사각형 $ABCD$의 둘레의 길이가 $38\\rm\\,cm$이고 $\\overline{CD} = 14\\rm\\,cm$일 때, 반원 $O$의 반지름의 길이를 구하면? (4점)",
    "choices": [
      "$3\\rm\\,cm$",
      "$4\\rm\\,cm$",
      "$5\\rm\\,cm$",
      "$6\\rm\\,cm$",
      "$7\\rm\\,cm$"
    ],
    "answer": "③",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{DA} = \\overline{DE}$, $\\overline{CB} = \\overline{CE}$입니다.\n따라서 $\\overline{DA} + \\overline{CB} = \\overline{DE} + \\overline{CE} = \\overline{CD} = 14\\rm\\,cm$입니다.\n사각형 $ABCD$의 둘레의 길이가 $38\\rm\\,cm$이므로\n$$\\overline{AB} + \\overline{BC} + \\overline{CD} + \\overline{DA} = \\overline{AB} + 14 + 14 = 38 \\implies \\overline{AB} = 10\\rm\\,cm$$\n선분 $\\overline{AB}$가 반원 $O$의 지름이므로 반지름의 길이는 $\\dfrac{10}{2} = 5\\rm\\,cm$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원에 접하는 사각형의 둘레와 변 CD 길이에서 지름과 반지름을 역산하는 문항",
    "primaryMethod": "DA+CB=CD=14임을 이용해 AB=38-28=10을 구하고 반지름 5cm를 얻는다.",
    "decisiveStep": "AB = 38 - 28 = 10 => r = 5",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "category": "원의 성질 > 원에 내접하는 사각형",
    "tags": [
      "내접사각형",
      "외각",
      "연장선 교점"
    ],
    "content": "사각형 $ABCD$가 원 $O$에 내접하고, 두 선분 $AD$와 $BC$의 연장선의 교점을 $P$(단, 점 $D$는 선분 $AP$ 위에, 점 $C$는 선분 $BP$ 위에 있다)라 하자. $\\angle ABC = 82^\\circ$, $\\angle PCD = 56^\\circ$일 때, $\\angle P$의 크기를 구하면? (4점)",
    "choices": [
      "$38^\\circ$",
      "$42^\\circ$",
      "$44^\\circ$",
      "$46^\\circ$",
      "$48^\\circ$"
    ],
    "answer": "②",
    "solution": "사각형 $ABCD$가 원 $O$에 내접하므로 한 외각의 크기는 그 내대각의 크기와 같습니다. 따라서\n$$\\angle PDC = \\angle ABC = 82^\\circ$$\n$\\triangle PCD$의 세 내각의 크기의 합은 $180^\\circ$이므로\n$$\\angle P = 180^\\circ - (\\angle PDC + \\angle PCD) = 180^\\circ - (82^\\circ + 56^\\circ) = 42^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형의 외각 성질과 삼각형 내각의 합으로 연장선 교각 ∠P를 역산하는 문항",
    "primaryMethod": "내접사각형의 외각 ∠PDC=∠ABC=82°를 구해 △PCD에서 ∠P=42°를 얻는다.",
    "decisiveStep": "∠PDC = 82° => ∠P = 180° - 138° = 42°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q04-problem.svg",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "현의 성질",
      "활꼴",
      "피타고라스"
    ],
    "content": "반지름의 길이가 $17\\rm\\,m$인 원 모양의 아치 일부인 호 $\\overset{\\frown}{AB}$에서 호의 중점 $C$로부터 현 $\\overline{AB}$에 내린 수선의 발을 $D$라 하자. $\\overline{CD} = 2\\rm\\,m$일 때, 현 $\\overline{AB}$의 길이를 구하면? (5점)",
    "choices": [
      "$8\\rm\\,m$",
      "$10\\rm\\,m$",
      "$12\\rm\\,m$",
      "$14\\rm\\,m$",
      "$16\\rm\\,m$"
    ],
    "answer": "⑤",
    "solution": "원의 중심을 $O$라 하면 현 $\\overline{AB}$의 수직이등분선 위에 호의 중점 $C$와 원의 중심 $O$가 모두 놓이므로 세 점 $O, D, C$는 일직선 위에 있습니다.\n$\\overline{OC} = \\overline{OA} = 17\\rm\\,m$이고 $\\overline{CD} = 2\\rm\\,m$이므로 $\\overline{OD} = 17 - 2 = 15\\rm\\,m$입니다.\n직각삼각형 $OAD$에서\n$$\\overline{AD} = \\sqrt{17^2 - 15^2} = \\sqrt{289 - 225} = \\sqrt{64} = 8\\rm\\,m$$\n따라서 현 $\\overline{AB}$의 길이는 $2\\overline{AD} = 2 \\times 8 = 16\\rm\\,m$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 활꼴 높이에서 수직이등분선 직각삼각형으로 현의 길이를 구하는 문항",
    "primaryMethod": "OD=17-2=15를 구하고 직각삼각형 OAD에서 AD=8, 현 AB=16m를 얻는다.",
    "decisiveStep": "AD = √(17^2 - 15^2) = 8 => AB = 16",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원의 접선",
    "tags": [
      "내접원",
      "이등변삼각형",
      "각도 역산"
    ],
    "content": "$\\triangle ABC$의 내접원 $O$가 세 변 $AB, BC, CA$와 각각 세 점 $D, E, F$에서 접한다. $\\angle A = 56^\\circ$, $\\angle CEF = 58^\\circ$일 때, $\\angle B$의 크기를 구하면? (4점)",
    "choices": [
      "$54^\\circ$",
      "$56^\\circ$",
      "$58^\\circ$",
      "$60^\\circ$",
      "$64^\\circ$"
    ],
    "answer": "④",
    "solution": "원 밖의 한 점 $C$에서 내접원 $O$에 그은 두 접선의 길이는 같으므로 $\\overline{CE} = \\overline{CF}$입니다.\n$\\triangle CEF$는 이등변삼각형이므로 $\\angle CFE = \\angle CEF = 58^\\circ$이고,\n$$\\angle C = 180^\\circ - (58^\\circ + 58^\\circ) = 64^\\circ$$\n$\\triangle ABC$의 세 내각의 합은 $180^\\circ$이므로\n$$\\angle B = 180^\\circ - (\\angle A + \\angle C) = 180^\\circ - (56^\\circ + 64^\\circ) = 60^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접원 접선 이등변삼각형 밑각으로부터 꼭짓점 각 ∠C를 복원해 ∠B를 구하는 문항",
    "primaryMethod": "CE=CF에서 ∠C=180°-2×58°=64°를 구하고 △ABC에서 ∠B=60°를 얻는다.",
    "decisiveStep": "∠C = 64° => ∠B = 180° - 120° = 60°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "category": "원의 성질 > 원주각과 접선",
    "tags": [
      "두 접선",
      "지름",
      "원주각"
    ],
    "content": "두 반직선 $\\overrightarrow{PA}, \\overrightarrow{PB}$는 원 $O$의 접선이고 두 점 $A, B$는 그 접점이다. 선분 $\\overline{AC}$가 원 $O$의 지름이고 $\\angle APB = 52^\\circ$일 때, $\\angle BCA$의 크기를 구하면? (4점)",
    "choices": [
      "$52^\\circ$",
      "$58^\\circ$",
      "$64^\\circ$",
      "$66^\\circ$",
      "$68^\\circ$"
    ],
    "answer": "③",
    "solution": "원의 접선은 접점을 지나는 반지름과 수직이므로 $\\angle OAP = \\angle OBP = 90^\\circ$입니다.\n사각형 $OAPB$에서 $\\angle AOB = 180^\\circ - \\angle APB = 180^\\circ - 52^\\circ = 128^\\circ$입니다.\n호 $\\overset{\\frown}{AB}$에 대한 중심각이 $\\angle AOB = 128^\\circ$이므로 같은 호에 대한 원주각은\n$$\\angle BCA = \\dfrac{1}{2}\\angle AOB = \\dfrac{1}{2} \\times 128^\\circ = 64^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선의 끼인각에서 중심각 ∠AOB를 구하고 원주각 ∠BCA를 도출하는 문항",
    "primaryMethod": "∠AOB=180°-52°=128°를 구해 호 AB의 원주각 ∠BCA=64°를 얻는다.",
    "decisiveStep": "∠AOB = 128° => ∠BCA = 64°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원의 접선",
    "tags": [
      "접선",
      "30도 직각삼각형",
      "중심거리"
    ],
    "content": "선분 $\\overline{PT}$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\angle TPO = 30^\\circ$이고 선분 $\\overline{PO}$가 원 $O$와 만나는 점을 $A$라 할 때, $\\overline{PT} = 9\\sqrt{3}\\rm\\,cm$이다. 이때 선분 $\\overline{PA}$의 길이를 구하면? (4점)",
    "choices": [
      "$5\\rm\\,cm$",
      "$6\\rm\\,cm$",
      "$7\\rm\\,cm$",
      "$8\\rm\\,cm$",
      "$9\\rm\\,cm$"
    ],
    "answer": "⑤",
    "solution": "접선과 반지름은 접점에서 수직이므로 $\\angle OTP = 90^\\circ$입니다.\n직각삼각형 $OTP$에서 $\\angle TPO = 30^\\circ$이므로\n$$\\overline{OT} = \\overline{PT}\\tan 30^\\circ = 9\\sqrt{3} \\times \\dfrac{1}{\\sqrt{3}} = 9\\rm\\,cm$$\n또한 $\\overline{OP} = 2\\overline{OT} = 18\\rm\\,cm$이고 $\\overline{OA} = \\overline{OT} = 9\\rm\\,cm$이므로\n$$\\overline{PA} = \\overline{OP} - \\overline{OA} = 18 - 9 = 9\\rm\\,cm$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "30° 직각삼각형의 접선 길이에서 반지름과 중심거리를 구해 원 밖 선분 PA를 역산하는 문항",
    "primaryMethod": "tan30°로 반지름 OT=9, OP=18을 구해 PA=18-9=9cm를 얻는다.",
    "decisiveStep": "OT = 9, OP = 18 => PA = 9",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES",
      "CC_TRIG_RATIOS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 직각삼각형의 내접원",
    "tags": [
      "직각삼각형 내접원",
      "피타고라스",
      "원의 넓이"
    ],
    "content": "$\\angle C = 90^\\circ$인 직각삼각형 $ABC$의 내접원 $I$가 세 변 $AB, BC, CA$와 각각 세 점 $D, E, F$에서 접한다. $\\overline{AB} = 37\\rm\\,cm$, $\\overline{BC} = 35\\rm\\,cm$일 때, 내접원 $I$의 넓이를 구하면? (4점)",
    "choices": [
      "$25\\pi\\rm\\,cm^2$",
      "$20\\pi\\rm\\,cm^2$",
      "$16\\pi\\rm\\,cm^2$",
      "$12\\pi\\rm\\,cm^2$",
      "$9\\pi\\rm\\,cm^2$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $ABC$에서 피타고라스 정리에 의해\n$$\\overline{AC} = \\sqrt{37^2 - 35^2} = \\sqrt{(37+35)(37-35)} = \\sqrt{72 \\times 2} = 12\\rm\\,cm$$\n내접원 $I$의 반지름의 길이를 $r\\rm\\,cm$라 하면 $\\square IECF$는 한 변의 길이가 $r$인 정사각형이므로 $\\overline{CE} = \\overline{CF} = r\\rm\\,cm$입니다.\n접선의 길이가 같으므로 $\\overline{AD} = \\overline{AF} = 12 - r$, $\\overline{BD} = \\overline{BE} = 35 - r$이고,\n$$(12 - r) + (35 - r) = 37 \\implies 47 - 2r = 37 \\implies 2r = 10 \\implies r = 5\\rm\\,cm$$\n따라서 내접원 $I$의 넓이는 $\\pi \\times 5^2 = 25\\pi\\rm\\,cm^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 두 변에서 나머지 변을 구하고 접선 조각 합으로 내접원 넓이를 구하는 문항",
    "primaryMethod": "AC=12를 구하고 (12-r)+(35-r)=37에서 r=5, 넓이 25π를 얻는다.",
    "decisiveStep": "AC = 12, r = 5 => 넓이 = 25π",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "category": "원의 성질 > 원주각과 호의 등분",
    "tags": [
      "반원 등분",
      "원주각"
    ],
    "content": "선분 $\\overline{AB}$가 원 $O$의 지름이고, 반원 위의 호 $\\overset{\\frown}{AB}$가 다섯 개의 점 $C, D, E, F, G$에 의해 $6$등분되어 $\\overset{\\frown}{AC} = \\overset{\\frown}{CD} = \\overset{\\frown}{DE} = \\overset{\\frown}{EF} = \\overset{\\frown}{FG} = \\overset{\\frown}{GB}$가 성립한다. 호 $\\overset{\\frown}{CE}$에 대한 원주각을 $\\angle CBE=x^\\circ$, 호 $\\overset{\\frown}{DG}$에 대한 원주각을 $\\angle DAG=y^\\circ$라 할 때, $x^\\circ+y^\\circ$의 크기를 구하면? (4점)",
    "choices": [
      "$60^\\circ$",
      "$75^\\circ$",
      "$80^\\circ$",
      "$90^\\circ$",
      "$105^\\circ$"
    ],
    "answer": "②",
    "solution": "반원 $\\overset{\\frown}{AB}$에 대한 중심각의 크기는 $180^\\circ$이고 호 $\\overset{\\frown}{AB}$를 $6$등분하였으므로 각 작은 호에 대한 중심각의 크기는 $\\dfrac{180^\\circ}{6} = 30^\\circ$입니다.\n• 호 $\\overset{\\frown}{CE}$는 작은 호 $2$개의 합이므로 중심각은 $60^\\circ$, 원주각 $x^\\circ = 30^\\circ$입니다.\n• 호 $\\overset{\\frown}{DG}$는 작은 호 $3$개의 합이므로 중심각은 $90^\\circ$, 원주각 $y^\\circ = 45^\\circ$입니다.\n따라서 $x^\\circ + y^\\circ = 30^\\circ + 45^\\circ = 75^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원 6등분 조건에서 두 호의 원주각을 구해 합하는 문항",
    "primaryMethod": "6등분 1칸 원주각 15°를 이용해 2칸(30°)과 3칸(45°)을 합하여 75°를 구한다.",
    "decisiveStep": "30° + 45° = 75°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각과 삼각형의 닮음",
    "tags": [
      "외접원",
      "지름",
      "AA 닮음"
    ],
    "content": "원 $O$는 $\\triangle ABC$의 외접원이고 선분 $\\overline{AQ}$는 원 $O$의 지름이다. 꼭짓점 $A$에서 변 $\\overline{BC}$에 내린 수선의 발을 $H$라 할 때, $\\overline{AB} = 14$, $\\overline{AC} = 10$, $\\overline{CH} = 6$이다. 이때 원 $O$의 반지름의 길이를 구하면? (5점)",
    "choices": [
      "$\\dfrac{31}{4}$",
      "$8$",
      "$\\dfrac{33}{4}$",
      "$\\dfrac{17}{2}$",
      "$\\dfrac{35}{4}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $ACH$에서 피타고라스 정리에 의해\n$$\\overline{AH} = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = 8$$\n$\\overline{AQ}$가 원 $O$의 지름이므로 $\\angle ABQ = 90^\\circ$이고, 호 $\\overset{\\frown}{AB}$에 대한 원주각의 크기는 같으므로 $\\angle AQB = \\angle ACH$입니다.\n$\\angle ABQ = \\angle AHC = 90^\\circ$, $\\angle AQB = \\angle ACH$이므로 $\\triangle ABQ \\backsim \\triangle AHC$ (AA 닮음)입니다.\n닮음비에 의해 $\\overline{AQ} : \\overline{AC} = \\overline{AB} : \\overline{AH}$이므로\n$$\\overline{AQ} : 10 = 14 : 8 \\implies 8\\overline{AQ} = 140 \\implies \\overline{AQ} = \\dfrac{35}{2}$$\n따라서 원 $O$의 반지름의 길이는 $\\dfrac{1}{2}\\overline{AQ} = \\dfrac{35}{4}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "높이를 피타고라스로 구한 뒤 외접원 지름과 AA 닮음을 연결해 반지름을 구하는 고난도 문항",
    "primaryMethod": "AH=8을 구하고 △ABQ∽△AHC 비례식 AQ:10=14:8에서 지름 35/2, 반지름 35/4를 얻는다.",
    "decisiveStep": "AH = 8 => AQ = 35/2 => R = 35/4",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-076",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "category": "통계 > 대푯값의 선택",
    "tags": [
      "중앙값",
      "평균",
      "극단값"
    ],
    "content": "다음 자료 중 대푯값으로 평균보다 중앙값이 자료의 중심적인 경향을 가장 잘 나타낸다고 볼 수 있는 것을 고르면? (3점)",
    "choices": [
      "$12, 14, 15, 16, 18$",
      "$5, 7, 5, 8, 5, 9, 100$",
      "$0.2, 0.4, 0.5, 0.6, 0.8$",
      "$-3, -1, 0, 2, 4$",
      "$21, 22, 23, 24, 25$"
    ],
    "answer": "②",
    "solution": "자료에 다른 값들과 동떨어진 매우 크거나 작은 극단적인 값이 포함되어 있을 때는 평균이 그 값의 영향을 크게 받으므로 중앙값이 자료의 중심적인 경향을 더 잘 나타냅니다.\n②의 자료 $5, 7, 5, 8, 5, 9, 100$에는 극단적인 값 $100$이 포함되어 있으므로 평균보다 중앙값이 적절합니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극단값이 포함된 자료를 식별해 중앙값이 평균보다 적합한 경우를 고르는 문항",
    "primaryMethod": "극단값 100이 포함된 ②를 찾아 중앙값이 중심 경향을 더 잘 나타냄을 판별한다.",
    "decisiveStep": "극단값 100 포함 => ②",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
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
      "도수분포표",
      "중앙값",
      "최빈값"
    ],
    "content": "다음 표는 어느 반 학생 $30$명의 일주일 동안의 운동 시간을 조사하여 나타낸 것이다. 운동 시간의 중앙값을 $a$시간, 최빈값을 $b$시간이라 할 때, $a + b$의 값을 구하면? (4점)<br><div class=\"question-table-wrap\"><table class=\"question-table\"><thead><tr><th>운동 시간(시간)</th><th>$2$</th><th>$3$</th><th>$4$</th><th>$5$</th><th>$6$</th><th>합계</th></tr></thead><tbody><tr><td>학생 수(명)</td><td>$3$</td><td>$8$</td><td>$5$</td><td>$10$</td><td>$4$</td><td>$30$</td></tr></tbody></table></div>",
    "choices": [
      "$8$",
      "$9$",
      "$9.5$",
      "$10$",
      "$10.5$"
    ],
    "answer": "②",
    "solution": "전체 학생 수가 $30$명이므로 작은 값부터 나열할 때 중앙값은 $15$번째와 $16$번째 값의 평균입니다.\n누적 학생 수는 $2$시간까지 $3$명, $3$시간까지 $11$명, $4$시간까지 $16$명이므로 $15$번째와 $16$번째 학생의 운동 시간은 모두 $4$시간입니다. 따라서 $a = 4$입니다.\n학생 수가 $10$명으로 가장 많은 운동 시간은 $5$시간이므로 최빈값 $b = 5$입니다.\n따라서 $a + b = 4 + 5 = 9$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표로 주어진 30명 자료의 누적도수에서 중앙값과 최빈값을 구해 합산하는 문항",
    "primaryMethod": "누적도수로 15·16번째 값 a=4를 읽고 최다 도수 b=5와 더해 9를 구한다.",
    "decisiveStep": "a = 4, b = 5 => a + b = 9",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값",
    "tags": [
      "최빈값",
      "평균",
      "중앙값"
    ],
    "content": "어느 봉사 동아리 회원 $4$명의 나이를 조사한 자료의 최빈값은 $23$살이고 가장 나이가 많은 회원은 $29$살이다. $4$명의 평균 나이가 $25$살일 때, 회원들의 나이의 중앙값을 구하면? (단, 최빈값은 유일하고, $4$명의 나이는 모두 자연수이다.) (4점)",
    "choices": [
      "$23$살",
      "$23.5$살",
      "$24$살",
      "$24.5$살",
      "$25$살"
    ],
    "answer": "③",
    "solution": "최빈값이 유일하게 $23$살이고 가장 나이가 많은 회원이 $29$살이므로, $4$명의 나이 중 $23$살은 $2$번 이상 나타나야 합니다. 만약 $23$살이 $3$명이라면 평균이 $\\dfrac{23 \\times 3 + 29}{4} = 24.5$살이 되어 조건에 맞지 않습니다.\n따라서 $4$명의 나이는 $23, 23, x, 29$ ($x$는 자연수)이고 평균이 $25$살이므로\n$$23 + 23 + x + 29 = 4 \\times 25 = 100 \\implies x = 25$$\n작은 순서대로 나열하면 $23, 23, 25, 29$이므로 중앙값은 $\\dfrac{23 + 25}{2} = 24$살입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유일한 최빈값·최댓값·평균 조건으로 4명의 나이를 복원해 중앙값을 구하는 문항",
    "primaryMethod": "23이 2명임을 확정하고 합 100에서 나머지 1명 나이 25를 구해 중앙값 24를 얻는다.",
    "decisiveStep": "23, 23, 25, 29 => (23+25)/2 = 24",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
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
      "평균",
      "중앙값",
      "분산"
    ],
    "content": "다음은 학생 $8$명이 일주일 동안 푼 수학 서술형 문제 수를 조사한 자료이다. 이 자료에 대한 설명 중 옳지 않은 것을 고르면? (5점)<br>$$4,\\ 6,\\ 7,\\ 9,\\ 10,\\ 10,\\ 12,\\ 14$$",
    "choices": [
      "분산은 $9$이다.",
      "평균은 $9$이다.",
      "중앙값은 $9.5$이다.",
      "평균보다 큰 값의 변량은 $4$개이다.",
      "각 변량의 편차의 제곱의 합은 $74$이다."
    ],
    "answer": "①",
    "solution": "• 평균은 $\\dfrac{4+6+7+9+10+10+12+14}{8} = \\dfrac{72}{8} = 9$입니다.\n• 중앙값은 $4$번째와 $5$번째 값의 평균인 $\\dfrac{9+10}{2} = 9.5$입니다.\n• 평균 $9$보다 큰 변량은 $10, 10, 12, 14$의 $4$개입니다.\n• 각 변량의 편차는 $-5, -3, -2, 0, 1, 1, 3, 5$이므로 편차의 제곱의 합은\n$$25 + 9 + 4 + 0 + 1 + 1 + 9 + 25 = 74$$\n• 따라서 분산은 $\\dfrac{74}{8} = \\dfrac{37}{4} = 9.25$입니다.\n그러므로 분산이 $9$라고 한 ①은 옳지 않습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8개 자료의 평균·중앙값·편차제곱합·분산을 계산해 거짓 진술을 고르는 문항",
    "primaryMethod": "평균 9, 편차제곱합 74에서 분산이 37/4=9.25임을 구해 ①을 거짓으로 고른다.",
    "decisiveStep": "분산 = 74/8 = 9.25 ≠ 9",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-084",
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
    "category": "통계 > 편차",
    "tags": [
      "편차의 합",
      "평균 역산"
    ],
    "content": "다음 표는 어느 도서관에서 학생 $5$명의 도서 반납까지 걸린 일수에 대한 편차를 조사하여 나타낸 것이다. 학생 C가 책을 반납하는 데 걸린 기간이 $10$일일 때, 학생 D가 책을 반납하는 데 걸린 기간을 구하면? (4점)<br><div class=\"question-table-wrap\"><table class=\"question-table\"><thead><tr><th>학생</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr></thead><tbody><tr><td>편차(일)</td><td>$-3$</td><td>$5$</td><td>$-2$</td><td>$x$</td><td>$4$</td></tr></tbody></table></div>",
    "choices": [
      "$4$일",
      "$5$일",
      "$6$일",
      "$7$일",
      "$8$일"
    ],
    "answer": "⑤",
    "solution": "편차의 총합은 항상 $0$이므로\n$$(-3) + 5 + (-2) + x + 4 = 0 \\implies x + 4 = 0 \\implies x = -4$$\n학생 C의 편차가 $-2$일이고 반납 기간이 $10$일이므로 전체 평균은 $10 - (-2) = 12$일입니다.\n따라서 학생 D의 반납 기간은 $12 + (-4) = 8$일입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "편차의 합 0 조건과 한 학생의 실제 값에서 평균을 역산해 다른 학생의 값을 구하는 문항",
    "primaryMethod": "편차 합 0에서 x=-4, 학생 C 값 10과 편차 -2에서 평균 12일을 구해 D의 기간 8일을 얻는다.",
    "decisiveStep": "x = -4, 평균 = 12 => D = 8일",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-083",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값",
    "tags": [
      "중앙값",
      "평균",
      "연립조건"
    ],
    "content": "다음 두 조건을 모두 만족시키는 두 정수 $a, b$에 대하여 $a + b$의 값을 구하면? (4점)<br>• (가) $5$개의 변량 $4, 7, 11, 15, a$의 중앙값은 $11$이다.<br>• (나) $5$개의 변량 $5, 13, 18, a, b$의 중앙값은 $13$이고, 평균은 $b - 1$이다.",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "④",
    "solution": "조건 (가)에서 $4, 7, 11, 15, a$의 중앙값이 $11$이려면 $a \\ge 11$이어야 합니다.\n조건 (나)에서 평균이 $b - 1$이므로\n$$\\dfrac{5 + 13 + 18 + a + b}{5} = b - 1 \\implies 36 + a + b = 5b - 5 \\implies a = 4b - 41$$\n$a \\ge 11$이므로 $4b - 41 \\ge 11 \\implies 4b \\ge 52 \\implies b \\ge 13$입니다.\n이때 (나)의 다섯 변량 $5, 13, 18, a, b$에서 $a \\ge 11$이고 $b \\ge 13$이므로 중앙값이 $13$이 되려면 $a \\le 13$ 또는 $b = 13$이어야 합니다.\n$b = 13$이면 $a = 52 - 41 = 11$이고, 변량 $5, 11, 13, 13, 18$의 중앙값은 $13$으로 성립합니다. ($b$가 정수이므로 $b > 13$이면 $b\\ge14$이고 $a = 4b - 41 \\ge 15$가 되어 중앙값이 $13$보다 커지므로 모순입니다.)\n따라서 $a = 11, b = 13$이므로 $a + b = 11 + 13 = 24$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 중앙값 부등식 범위와 평균 등식을 결합해 유일한 순서쌍 (a, b)를 결정하는 고난도 문항",
    "primaryMethod": "(가)에서 a≥11, (나) 평균식 a=4b-41에서 b≥13을 얻고 중앙값 13 조건으로 b=13, a=11을 확정한다.",
    "decisiveStep": "a = 4b - 41, b ≥ 13, 중앙값 13 => b = 13, a = 11 => a+b = 24",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 산점도와 대푯값",
    "tags": [
      "산점도",
      "최빈값",
      "공통자료"
    ],
    "content": "※ 다음은 코딩 평가에서 실기 점수($x$점)와 필기 점수($y$점)를 각각 $10$점 만점으로 평가한 응시자 $15$명의 점수를 순서쌍으로 나타낸 것이다. [18~19]<br>$(4, 5), (5, 6), (5, 7)$<br>$(6, 6), (6, 8), (7, 6)$<br>$(7, 7), (7, 8), (8, 7)$<br>$(8, 8), (8, 9), (9, 7)$<br>$(9, 9), (10, 9), (10, 10)$<br>응시자 $15$명의 필기 점수($y$점)의 최빈값을 구하면? (4점)",
    "choices": [
      "$7$점",
      "$6$점",
      "$5$점",
      "$4$점",
      "$3$점"
    ],
    "answer": "①",
    "solution": "응시자 $15$명의 필기 점수($y$점)를 점수별로 세어 보면\n• $5$점: $1$명\n• $6$점: $3$명\n• $7$점: $4$명\n• $8$점: $3$명\n• $9$점: $3$명\n• $10$점: $1$명\n도수가 가장 큰 값은 $7$점($4$명)이므로 필기 점수의 최빈값은 $7$점입니다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "응시자별 두 점수를 모두 순서쌍으로 제시하였다."
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "순서쌍을 직접 비교하였다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산점도의 y좌표 도수를 세어 필기 점수의 최빈값을 구하는 문항",
    "primaryMethod": "y좌표별 빈도를 세어 가장 많은 4명이 분포한 7점을 최빈값으로 고른다.",
    "decisiveStep": "y=7이 4명으로 최다 => 최빈값 7점",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-081",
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
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 산점도 해석",
    "tags": [
      "산점도",
      "조건 영역",
      "공통자료"
    ],
    "content": "[18~19 공통자료] 다음 순서쌍에서 실기 점수($x$점)와 필기 점수($y$점)가 모두 $8$점 이상인 사람을 합격시킨다고 할 때, 합격자는 몇 명인가? (4점)<br>$(4, 5), (5, 6), (5, 7)$<br>$(6, 6), (6, 8), (7, 6)$<br>$(7, 7), (7, 8), (8, 7)$<br>$(8, 8), (8, 9), (9, 7)$<br>$(9, 9), (10, 9), (10, 10)$",
    "choices": [
      "$3$명",
      "$4$명",
      "$5$명",
      "$6$명",
      "$7$명"
    ],
    "answer": "③",
    "solution": "$x \\ge 8$이고 $y \\ge 8$인 조건을 만족시키는 점은\n$$(8, 8),\\ (8, 9),\\ (9, 9),\\ (10, 9),\\ (10, 10)$$\n으로 모두 $5$명입니다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "응시자별 두 점수를 모두 순서쌍으로 제시하였다."
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "순서쌍을 직접 비교하였다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산점도에서 두 변량이 모두 8점 이상인 영역의 점 개수를 세는 문항",
    "primaryMethod": "x≥8, y≥8을 동시에 만족하는 5개 좌표를 세어 합격자 수를 구한다.",
    "decisiveStep": "(8,8), (8,9), (9,9), (10,9), (10,10) => 5명",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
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
    "layoutTag": "grid",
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
      "산점도",
      "대각선 영역",
      "비율"
    ],
    "content": "다음은 학생 $15$명의 체육 점수($x$점)와 국어 점수($y$점)를 조사하여 나타낸 산점도의 모든 점의 좌표이다. 체육 점수보다 국어 점수가 더 낮은 학생의 비율을 구하면? (4점)<br>$(5, 5), (5, 7), (6, 5)$<br>$(6, 6), (6, 8), (7, 5)$<br>$(7, 6), (7, 9), (8, 6)$<br>$(8, 8), (8, 9), (9, 7)$<br>$(9, 9), (9, 10), (10, 8)$",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{4}{15}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{7}{15}$"
    ],
    "answer": "④",
    "solution": "체육 점수보다 국어 점수가 더 낮은 학생은 $y < x$인 점이므로\n$$(6, 5),\\ (7, 5),\\ (7, 6),\\ (8, 6),\\ (9, 7),\\ (10, 8)$$\n의 $6$명입니다.\n따라서 전체 $15$명 중 비율은 $\\dfrac{6}{15} = \\dfrac{2}{5}$입니다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "응시자별 두 점수를 모두 순서쌍으로 제시하였다."
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "순서쌍을 직접 비교하였다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 y=x 아래쪽(y<x)에 속하는 점의 개수를 세어 전체 대비 비율을 구하는 문항",
    "primaryMethod": "y<x를 만족하는 6개 점을 찾아 전체 15명으로 나누어 2/5를 구한다.",
    "decisiveStep": "y < x 인 점 6개 => 6/15 = 2/5",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "정사각형",
      "접선",
      "현의 길이",
      "서술형"
    ],
    "content": "서술형1. 한 변의 길이가 $15\\rm\\,cm$인 정사각형 $ABCD$에서 원 $O$가 두 변 $AB, AD$에 접하고 나머지 두 변 $BC, DC$와 각각 두 점에서 만난다. 원 $O$와 변 $\\overline{BC}$의 두 교점을 $P, Q$(점 $P$가 점 $B$에 더 가깝다)라 하고 $\\overline{BP} = 3\\rm\\,cm$일 때, 선분 $\\overline{PQ}$의 길이를 구하는 과정과 답을 쓰시오. (7점)",
    "choices": [],
    "answer": "$30 - 6\\sqrt{10}\\rm\\,cm$",
    "solution": "원 $O$의 반지름의 길이를 $r\\rm\\,cm$라 하고, 원의 중심 $O$에서 변 $\\overline{BC}$에 내린 수선의 발을 $H$라 하자.\n원 $O$가 두 변 $AB, AD$에 접하므로 중심 $O$에서 변 $AB$까지의 거리는 $r\\rm\\,cm$이고, 변 $BC$까지의 거리 $\\overline{OH}$는 $15 - r\\rm\\,cm$입니다.\n또한 $\\overline{BH} = r\\rm\\,cm$이고 $\\overline{BP} = 3\\rm\\,cm$이므로 $\\overline{PH} = r - 3\\rm\\,cm$입니다.\n직각삼각형 $OPH$에서 피타고라스 정리에 의해\n$$r^2 = (15 - r)^2 + (r - 3)^2$$\n$$r^2 = (225 - 30r + r^2) + (r^2 - 6r + 9) \\implies r^2 - 36r + 234 = 0$$\n$$r = 18 \\pm \\sqrt{18^2 - 234} = 18 \\pm \\sqrt{90} = 18 \\pm 3\\sqrt{10}$$\n원 $O$가 정사각형의 두 변 $BC, DC$와 두 점에서 만나므로 $r < 15$여야 합니다. 따라서 $r = 18 - 3\\sqrt{10}$입니다.\n그러므로 $\\overline{PH} = (18 - 3\\sqrt{10}) - 3 = 15 - 3\\sqrt{10}\\rm\\,cm$이고,\n$$\\overline{PQ} = 2\\overline{PH} = 30 - 6\\sqrt{10}\\rm\\,cm$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형 내 접선 거리와 수선으로 반지름에 대한 이차방정식을 세워 현 PQ를 구하는 고난도 서술형",
    "primaryMethod": "r^2=(15-r)^2+(r-3)^2에서 r=18-3√10을 구하고 PQ=2(r-3)=30-6√10을 얻는다.",
    "decisiveStep": "r = 18 - 3√10 => PQ = 30 - 6√10",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES",
      "CC_QUADRATIC_EQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각과 사각형",
    "tags": [
      "등분된 호",
      "내접사각형",
      "서술형"
    ],
    "content": "서술형2. 원 $O$ 위의 네 점 $A, B, C, D$가 시계 반대 방향으로 이 순서대로 놓여 있고 $\\overset{\\frown}{AB} = \\overset{\\frown}{BC} = \\overset{\\frown}{CD}$이다. 두 현 $\\overline{AC}$와 $\\overline{BD}$의 교점을 $F$, 두 직선 $AB$와 $DC$의 연장선(점 $B$와 점 $C$ 방향)의 교점을 $E$라 하자. $\\angle AFB = 68^\\circ$일 때, $\\angle E$의 크기를 구하는 과정과 답을 쓰시오. (6점)",
    "choices": [],
    "answer": "$44^\\circ$",
    "solution": "길이가 같은 세 호 $\\overset{\\frown}{AB}, \\overset{\\frown}{BC}, \\overset{\\frown}{CD}$에 대한 원주각의 크기를 각각 $x$라 하자.\n호 $\\overset{\\frown}{CD}$에 대한 원주각은 $\\angle FBC = x$이고, 호 $\\overset{\\frown}{AB}$에 대한 원주각은 $\\angle FCB = x$입니다.\n$\\triangle FBC$에서 $\\angle AFB$는 한 외각이므로\n$$\\angle AFB = \\angle FBC + \\angle FCB = x + x = 2x$$\n$2x = 68^\\circ$에서 $x = 34^\\circ$입니다.\n한편 $\\angle EAD = \\angle BAD$는 호 $\\overset{\\frown}{BCD}$에 대한 원주각이므로 $2x = 68^\\circ$이고, $\\angle EDA = \\angle CDA$는 호 $\\overset{\\frown}{ABC}$에 대한 원주각이므로 $2x = 68^\\circ$입니다.\n따라서 $\\triangle EAD$의 내각의 합에서\n$$\\angle E = 180^\\circ - (68^\\circ + 68^\\circ) = 44^\\circ$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_연향중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내부 현 교각 ∠AFB에서 호의 원주각을 구한 뒤 외부 연장선 삼각형으로 ∠E를 역산하는 고난도 서술형",
    "primaryMethod": "∠AFB=2x=68°에서 x=34°를 구하고 △EAD의 두 밑각이 2x=68°임을 이용해 ∠E=44°를 구한다.",
    "decisiveStep": "2x = 68° => ∠E = 180° - 136° = 44°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/24_연향중_2학기_기말_중3_유사2/q22-problem.svg",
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
    "points": 7,
    "score": 7,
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
    "category": "통계 > 산포도",
    "tags": [
      "분산",
      "평균",
      "이차방정식",
      "서술형"
    ],
    "content": "서술형3. 양수 $a$에 대하여 다음 $5$개의 자료의 분산이 $6$일 때, 이 자료의 평균을 구하는 과정과 답을 쓰시오. (7점)<br>$$2,\\ a-1,\\ a,\\ a+4,\\ 2a$$",
    "choices": [],
    "answer": "$2 + 2\\sqrt{2}$",
    "solution": "주어진 $5$개의 자료의 평균을 $m$이라 하면\n$$m = \\dfrac{2 + (a - 1) + a + (a + 4) + 2a}{5} = \\dfrac{5a + 5}{5} = a + 1$$\n각 변량의 편차는 차례대로\n$$2 - (a + 1) = 1 - a, \\quad (a - 1) - (a + 1) = -2, \\quad a - (a + 1) = -1, \\quad (a + 4) - (a + 1) = 3, \\quad 2a - (a + 1) = a - 1$$\n분산이 $6$이므로 편차의 제곱의 합은 $5 \\times 6 = 30$입니다.\n$$(1 - a)^2 + (-2)^2 + (-1)^2 + 3^2 + (a - 1)^2 = 30$$\n$$2(a - 1)^2 + 14 = 30 \\implies 2(a - 1)^2 = 16 \\implies (a - 1)^2 = 8$$\n$a - 1 = \\pm 2\\sqrt{2}$에서 $a = 1 \\pm 2\\sqrt{2}$이고, $a > 0$이므로 $a = 1 + 2\\sqrt{2}$입니다.\n따라서 구하는 자료의 평균은 $m = a + 1 = 2 + 2\\sqrt{2}$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수 a가 포함된 5개 자료의 평균을 a+1로 표현하고 분산 방정식을 풀어 평균을 구하는 서술형",
    "primaryMethod": "평균 m=a+1을 구하고 편차제곱합 2(a-1)^2+14=30에서 양수 a=1+2√2, 평균 2+2√2를 구한다.",
    "decisiveStep": "2(a-1)^2 = 16 => a = 1+2√2 => 평균 = 2+2√2",
    "crossConceptKeys": [
      "CC_STATISTICS",
      "CC_QUADRATIC_EQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-084",
    "problemTypeKey": null,
    "templateKey": null
  }
];
