window.examTitle = "25_왕운중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2025 왕운중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "25_왕운중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/25_왕운중_2학기_기말_중3_기출.js",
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
    3,
    5,
    3,
    1,
    5,
    4,
    5,
    2,
    5,
    3,
    2,
    4,
    1,
    1,
    2,
    4,
    2,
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 현",
    "tags": [
      "현의 수직이등분선",
      "피타고라스 정리",
      "합 조건"
    ],
    "content": "원 $O$의 중심에서 길이가 $30\\,\\mathrm{cm}$인 현 $AB$에 내린 수선의 발을 $M$이라 하자. 원 $O$의 반지름의 길이와 선분 $\\overline{OM}$의 길이의 합이 $25\\,\\mathrm{cm}$일 때, $\\overline{OM}$의 길이는? (3점)",
    "choices": [
      "$5\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$",
      "$7\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$",
      "$9\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "원의 중심에서 현에 내린 수선은 그 현을 수직이등분하므로 $\\overline{AM} = \\dfrac{30}{2} = 15\\,\\mathrm{cm}$입니다.\n$\\overline{OM} = x\\,\\mathrm{cm}$라 하면 반지름의 길이는 $\\overline{OA} = (25 - x)\\,\\mathrm{cm}$입니다.\n직각삼각형 $OMA$에서 피타고라스 정리에 의해\n$$(25 - x)^2 = x^2 + 15^2 \\implies 625 - 50x + x^2 = x^2 + 225$$\n$$50x = 400 \\implies x = 8$$\n따라서 $\\overline{OM} = 8\\,\\mathrm{cm}$입니다.\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 중심거리의 합 조건에서 피타고라스 정리로 중심거리를 역산하는 문항",
    "primaryMethod": "AM=15와 반지름 25-x를 직각삼각형 OMA에 대입해 x=8을 구한다.",
    "decisiveStep": "(25 - x)² = x² + 15² => x = 8",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES",
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [
      "COND_SUM_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q01-problem.svg",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 접선",
    "tags": [
      "두 접선",
      "삼각형과 접선"
    ],
    "content": "원 $O$ 밖의 한 점 $P$에서 이 원에 그은 두 접선의 접점을 각각 $A, B$라고 하자. 작은 호 $AB$ 위의 한 점 $E$에서의 접선이 두 선분 $PA, PB$와 만나는 점을 각각 $C, D$라 할 때, $\\overline{PC} = 7\\,\\mathrm{cm}$, $\\overline{PD} = 9\\,\\mathrm{cm}$, $\\overline{CD} = 6\\,\\mathrm{cm}$이다. 이때 $\\overline{CA} - \\overline{DB}$의 값은? (3점)",
    "choices": [
      "$1\\,\\mathrm{cm}$",
      "$1.5\\,\\mathrm{cm}$",
      "$2\\,\\mathrm{cm}$",
      "$2.5\\,\\mathrm{cm}$",
      "$3\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "$\\overline{CA} = x\\,\\mathrm{cm}$라 하면, 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{CE} = x\\,\\mathrm{cm}$이고 $\\overline{DE} = \\overline{DB} = (6 - x)\\,\\mathrm{cm}$입니다.\n또 $\\overline{PA} = \\overline{PB}$이므로\n$$7 + x = 9 + (6 - x) \\implies 2x = 8 \\implies x = 4$$\n따라서 $\\overline{CA} = 4\\,\\mathrm{cm}$, $\\overline{DB} = 6 - 4 = 2\\,\\mathrm{cm}$이므로 $\\overline{CA} - \\overline{DB} = 4 - 2 = 2\\,\\mathrm{cm}$입니다.\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선 길이 같음을 이용해 두 접선 조각의 차를 구하는 문항",
    "primaryMethod": "PA=PB에서 7+x=9+(6-x)를 풀어 CA=4, DB=2와 차 2를 구한다.",
    "decisiveStep": "CA - DB = 4 - 2 = 2",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원에 외접하는 사각형",
    "tags": [
      "외접사각형",
      "둘레",
      "비례배분"
    ],
    "content": "원 $O$에 외접하는 사각형 $ABCD$의 둘레의 길이가 $36\\,\\mathrm{cm}$이고 $\\overline{AB} : \\overline{CD} = 4 : 5$, $\\overline{BC} = 11\\,\\mathrm{cm}$일 때, $\\overline{CD} - \\overline{AD}$의 값은? (3점)",
    "choices": [
      "$1\\,\\mathrm{cm}$",
      "$1.5\\,\\mathrm{cm}$",
      "$2\\,\\mathrm{cm}$",
      "$2.5\\,\\mathrm{cm}$",
      "$3\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "원에 외접하는 사각형에서 마주 보는 두 변의 길이의 합은 서로 같으므로\n$$\\overline{AB} + \\overline{CD} = \\overline{BC} + \\overline{AD} = \\dfrac{36}{2} = 18\\,\\mathrm{cm}$$\n$\\overline{AB} : \\overline{CD} = 4 : 5$이므로 $\\overline{CD} = 18 \\times \\dfrac{5}{4+5} = 10\\,\\mathrm{cm}$입니다.\n또한 $\\overline{AD} = 18 - \\overline{BC} = 18 - 11 = 7\\,\\mathrm{cm}$입니다.\n따라서 $\\overline{CD} - \\overline{AD} = 10 - 7 = 3\\,\\mathrm{cm}$입니다.\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외접사각형의 대변 합 성질과 둘레·비례배분을 결합한 문항",
    "primaryMethod": "대변의 합 18cm에서 비례배분으로 CD=10cm, AD=7cm를 구해 차 3cm를 계산한다.",
    "decisiveStep": "10 - 7 = 3",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "category": "원의 성질 > 원주각과 접선",
    "tags": [
      "두 접선",
      "원주각",
      "중심각"
    ],
    "content": "원 $O$ 밖의 한 점 $P$에서 이 원에 그은 두 접선의 접점을 각각 $A, B$라 하고, 큰 호 $\\overset{\\frown}{AB}$ 위의 한 점을 $C$라고 하자. $\\angle ACB = 68^\\circ$일 때, $\\angle APB$의 크기는? (3점)",
    "choices": [
      "$38^\\circ$",
      "$41^\\circ$",
      "$44^\\circ$",
      "$47^\\circ$",
      "$50^\\circ$"
    ],
    "answer": "③",
    "solution": "$\\angle ACB = 68^\\circ$는 작은 호 $\\overset{\\frown}{AB}$에 대한 원주각이므로 같은 호에 대한 중심각은\n$$\\angle AOB = 2 \\times 68^\\circ = 136^\\circ$$\n사각형 $OAPB$에서 $\\angle OAP = \\angle OBP = 90^\\circ$이므로\n$$\\angle APB = 180^\\circ - 136^\\circ = 44^\\circ$$\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각에서 중심각을 거쳐 두 접선이 이루는 각을 역산하는 문항",
    "primaryMethod": "∠AOB=136°를 구해 180°에서 빼서 ∠APB=44°를 구한다.",
    "decisiveStep": "180° - 2×68° = 44°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q04-problem.svg",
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
      "지름",
      "이등변삼각형",
      "외각"
    ],
    "content": "선분 $AB$가 원 $O$의 지름이고 점 $C$가 원 $O$ 위의 점일 때, $\\angle BCO = 26^\\circ$이다. 이때 $\\angle AOC$의 크기는? (3점)",
    "choices": [
      "$52^\\circ$",
      "$50^\\circ$",
      "$48^\\circ$",
      "$46^\\circ$",
      "$44^\\circ$"
    ],
    "answer": "①",
    "solution": "$\\overline{OB} = \\overline{OC}$이므로 $\\triangle OBC$는 이등변삼각형이고, $\\angle OBC = \\angle BCO = 26^\\circ$입니다.\n$\\angle AOC$는 $\\triangle OBC$의 한 외각이므로\n$$\\angle AOC = 26^\\circ + 26^\\circ = 52^\\circ$$\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등변삼각형의 밑각에서 외각(중심각)을 역산하는 문항",
    "primaryMethod": "OB=OC에서 ∠OBC=26°를 얻고 외각 성질로 ∠AOC=52°를 구한다.",
    "decisiveStep": "26° + 26° = 52°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-075",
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
      "삼각비",
      "사각형의 넓이"
    ],
    "content": "원 $O$에 내접하는 사각형 $ABCD$에서 $\\overline{AB} = 3$, $\\overline{BC} = 2$, $\\overline{CD} = 3$, $\\angle A = 60^\\circ$이고 사각형 $ABCD$의 넓이가 $\\dfrac{21\\sqrt{3}}{4}$일 때, $\\overline{AD}$의 길이는? (4점)",
    "choices": [
      "$3$",
      "$3.5$",
      "$4$",
      "$4.5$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "대각선 $\\overline{BD}$를 그으면 사각형 $ABCD$가 원에 내접하므로 $\\angle C = 180^\\circ - 60^\\circ = 120^\\circ$입니다.\n$\\triangle BCD$의 넓이는\n$$\\dfrac{1}{2} \\times 2 \\times 3 \\times \\sin(180^\\circ - 120^\\circ) = 3 \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{3\\sqrt{3}}{2}$$\n따라서 $\\triangle ABD$의 넓이는\n$$\\dfrac{21\\sqrt{3}}{4}-\\dfrac{3\\sqrt{3}}{2}=\\dfrac{15\\sqrt{3}}{4}$$\n한편 $\\angle A=60^\\circ$이므로\n$$\\dfrac12\\times 3\\times\\overline{AD}\\times\\dfrac{\\sqrt{3}}2=\\dfrac{15\\sqrt{3}}4$$\n따라서 $\\overline{AD}=5$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형의 넓이와 대각 성질을 이용해 미지 변의 길이를 역산하는 문항",
    "primaryMethod": "∠C=120°로 △BCD 넓이 3√3/2를 구하고, △ABD 넓이 5√3에서 AD=5를 역산한다.",
    "decisiveStep": "√3 × AD = 5√3 => AD = 5",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES",
      "CC_TRIGONOMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-077",
    "problemTypeKey": null,
    "templateKey": null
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
    "category": "원의 성질 > 원주각과 중심각",
    "tags": [
      "이등변삼각형",
      "중심각",
      "외심"
    ],
    "content": "원 $O$ 위의 세 점 $A, B, C$에 대하여 점 $O$가 $\\triangle ABC$의 내부에 있고, 작은 호 $\\overset{\\frown}{AB}$에 대한 중심각 $\\angle AOB = 116^\\circ$, $\\angle CAO = 22^\\circ$일 때, $\\angle CBO$의 크기는? (4점)",
    "choices": [
      "$28^\\circ$",
      "$32^\\circ$",
      "$34^\\circ$",
      "$36^\\circ$",
      "$38^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\overline{OA} = \\overline{OC}$이므로 $\\triangle AOC$는 이등변삼각형이고 $\\angle AOC = 180^\\circ - 2 \\times 22^\\circ = 136^\\circ$입니다.\n점 $O$ 둘레의 각의 합은 $360^\\circ$이므로\n$$\\angle BOC = 360^\\circ - (116^\\circ + 136^\\circ) = 108^\\circ$$\n$\\overline{OB} = \\overline{OC}$이므로 $\\triangle BOC$도 이등변삼각형이 되어\n$$\\angle CBO = \\dfrac{180^\\circ - 108^\\circ}{2} = 36^\\circ$$\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심각과 두 반지름 이등변삼각형의 관계를 역방향으로 구하는 문항",
    "primaryMethod": "∠AOC=136°에서 ∠BOC=108°를 구하고 이등변삼각형 BOC의 밑각 ∠CBO=36°를 계산한다.",
    "decisiveStep": "(180° - (360° - 116° - 136°)) ÷ 2 = 36°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q07-problem.svg",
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
      "원주각"
    ],
    "content": "원 $O$에 내접하는 오각형 $ABCDE$에서 $\\angle ABC - \\angle CAD = 74^\\circ$일 때, $\\angle AED$의 크기는? (4점)",
    "choices": [
      "$98^\\circ$",
      "$100^\\circ$",
      "$102^\\circ$",
      "$104^\\circ$",
      "$106^\\circ$"
    ],
    "answer": "⑤",
    "solution": "$\\angle ABC$는 호 $\\overset{\\frown}{CDEA}$에 대한 원주각이고 $\\angle CAD$는 호 $\\overset{\\frown}{CD}$에 대한 원주각이므로, 두 각의 차 $\\angle ABC - \\angle CAD$는 호 $\\overset{\\frown}{DEA}$에 대한 원주각과 같습니다.\n따라서 호 $\\overset{\\frown}{DEA}$의 중심각의 크기는 $2 \\times 74^\\circ = 148^\\circ$입니다.\n나머지 호 $\\overset{\\frown}{ABCD}$의 중심각의 크기는 $360^\\circ - 148^\\circ = 212^\\circ$이므로\n$$\\angle AED = \\dfrac{212^\\circ}{2} = 106^\\circ$$\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원주각의 차가 보는 호의 크기로부터 오각형의 내각을 역산하는 문항",
    "primaryMethod": "∠ABC-∠CAD=74°에서 호 DEA=148°, 호 ABCD=212°를 구해 ∠AED=106°를 도출한다.",
    "decisiveStep": "(360° - 2×74°) ÷ 2 = 106°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q08-problem.svg",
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
    "category": "원의 성질 > 원주각과 지름",
    "tags": [
      "지름",
      "원주각",
      "현의 교각"
    ],
    "content": "원 $O$의 지름 $\\overline{AC}$와 현 $\\overline{BD}$의 교점을 $P$라 하자(네 점 $A, B, C, D$는 원 위에 이 순서대로 있다). $\\angle ADB = 55^\\circ$이고 $\\angle BPC = 88^\\circ$일 때, $\\angle DBC$의 크기는? (5점)",
    "choices": [
      "$35^\\circ$",
      "$37^\\circ$",
      "$39^\\circ$",
      "$41^\\circ$",
      "$43^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\angle ADB = 55^\\circ$는 호 $\\overset{\\frown}{AB}$에 대한 원주각이므로 $\\overset{\\frown}{AB}$의 중심각은 $110^\\circ$입니다.\n$\\overline{AC}$가 원 $O$의 지름이므로 $\\overset{\\frown}{BC}$의 중심각은 $180^\\circ - 110^\\circ = 70^\\circ$이고, 원주각 $\\angle BDC = \\dfrac{70^\\circ}{2} = 35^\\circ$입니다.\n$\\triangle PDC$에서 $\\angle BPC$는 한 외각이므로 $\\angle BPC = \\angle BDC + \\angle ACD$에서\n$$88^\\circ = 35^\\circ + \\angle ACD \\implies \\angle ACD = 53^\\circ$$\n$\\angle ACD = 53^\\circ$는 호 $\\overset{\\frown}{AD}$에 대한 원주각이므로 $\\overset{\\frown}{AD}$의 중심각은 $106^\\circ$입니다.\n따라서 $\\overset{\\frown}{CD}$의 중심각은 $180^\\circ - 106^\\circ = 74^\\circ$이므로 $\\angle DBC = \\dfrac{74^\\circ}{2} = 37^\\circ$입니다.\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름의 반원 성질과 현의 교각 외각 관계를 역으로 추적하는 문항",
    "primaryMethod": "∠ADB=55°에서 ∠BDC=35°를 구하고 외각 88°에서 ∠ACD=53°를 구해 ∠DBC=37°를 얻는다.",
    "decisiveStep": "(180° - 2×(88° - 35°)) ÷ 2 = 37°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q09-problem.svg",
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
    "category": "원의 성질 > 원주각과 호의 길이",
    "tags": [
      "호의 길이",
      "두 현의 교각"
    ],
    "content": "반지름의 길이가 $12\\,\\mathrm{cm}$인 원 $O$에서 두 현 $AC$와 $BD$가 원 내부의 점 $P$에서 만날 때, $\\overset{\\frown}{AD} + \\overset{\\frown}{BC} = 14\\pi\\,\\mathrm{cm}$이다. 두 현 $AC$와 $BD$가 이루는 각 중 호 $\\overset{\\frown}{AD}$와 호 $\\overset{\\frown}{BC}$를 마주 보는 각 $\\angle APD$의 크기는? (4점)",
    "choices": [
      "$75^\\circ$",
      "$85^\\circ$",
      "$95^\\circ$",
      "$100^\\circ$",
      "$105^\\circ$"
    ],
    "answer": "⑤",
    "solution": "원 $O$의 둘레의 길이는 $2\\pi \\times 12 = 24\\pi\\,\\mathrm{cm}$입니다.\n$\\overset{\\frown}{AD} + \\overset{\\frown}{BC} = 14\\pi\\,\\mathrm{cm}$이므로 두 호 $\\overset{\\frown}{AD}$와 $\\overset{\\frown}{BC}$의 중심각의 크기의 합은\n$$360^\\circ \\times \\dfrac{14\\pi}{24\\pi} = 210^\\circ$$\n보조선 $\\overline{AB}$를 그으면 $\\angle APD$는 $\\triangle ABP$의 외각이므로 두 호에 대한 원주각의 합과 같습니다.\n따라서 $\\angle APD = \\dfrac{210^\\circ}{2} = 105^\\circ$입니다.\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 호의 길이 합에서 중심각 합을 구하고 두 현의 교각을 역산하는 문항",
    "primaryMethod": "원둘레 24π에서 14π의 중심각 합 210°를 구하고 절반인 105°를 얻는다.",
    "decisiveStep": "360° × (14π / 24π) ÷ 2 = 105°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q10-problem.svg",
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
    "category": "원의 성질 > 접선과 현이 이루는 각",
    "tags": [
      "접선과 현이 이루는 각",
      "호의 길이 비"
    ],
    "content": "직선 $TC$가 점 $C$에서 원 $O$에 접하고 점 $A$는 직선 $BC$를 기준으로 점 $T$의 반대쪽에 있다. 원 위의 세 점 $A, B, C$에 대하여 $\\overset{\\frown}{AB} : \\overset{\\frown}{BC} = 5 : 2$이고 $\\angle ABC = 75^\\circ$일 때, 예각 $\\angle BCT$의 크기는? (4점)",
    "choices": [
      "$24^\\circ$",
      "$27^\\circ$",
      "$30^\\circ$",
      "$33^\\circ$",
      "$36^\\circ$"
    ],
    "answer": "③",
    "solution": "$\\angle ABC = 75^\\circ$는 호 $\\overset{\\frown}{AC}$(점 $B$를 포함하지 않는 쪽)에 대한 원주각이므로 이 호의 중심각은 $2 \\times 75^\\circ = 150^\\circ$입니다.\n따라서 점 $B$를 포함하는 호 $\\overset{\\frown}{ABC}$의 중심각은 $360^\\circ - 150^\\circ = 210^\\circ$입니다.\n$\\overset{\\frown}{AB} : \\overset{\\frown}{BC} = 5 : 2$이므로 호 $\\overset{\\frown}{BC}$의 중심각은\n$$210^\\circ \\times \\dfrac{2}{5+2} = 60^\\circ$$\n접선과 현이 이루는 각의 성질에 의해 $\\angle BCT$는 호 $\\overset{\\frown}{BC}$에 대한 원주각과 같으므로 $\\angle BCT = \\dfrac{60^\\circ}{2} = 30^\\circ$입니다.\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 내각과 호의 비례를 이용해 접선과 현이 이루는 각을 구하는 문항",
    "primaryMethod": "호 ABC 중심각 210°를 5:2로 배분해 호 BC=60°를 구하고 절반인 ∠BCT=30°를 얻는다.",
    "decisiveStep": "(360° - 150°) × (2/7) ÷ 2 = 30°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 접선과 현이 이루는 각",
    "tags": [
      "지름",
      "평행선",
      "접선과 현이 이루는 각"
    ],
    "content": "원 $O$의 지름을 $CD$라 하자. 원 위의 점 $B$에서 $D$를 지나도록 그은 반직선 위에 점 $T$가 있고, $B$, $D$, $T$는 이 순서로 놓여 있다. 점 $T$에서 원에 그은 접선의 접점을 $A$라 할 때, $AT\\perp BT$이다. $\\angle BCD=42^\\circ$일 때, $\\angle ABC$의 크기는? (5점)",
    "choices": [
      "$64^\\circ$",
      "$66^\\circ$",
      "$68^\\circ$",
      "$70^\\circ$",
      "$72^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\overline{CD}$가 지름이므로 $\\angle CBD = 90^\\circ$이고, $B, D, T$가 한 직선 위에 있으므로 $\\overline{BC} \\perp \\overline{BT}$입니다.\n$\\overline{AT} \\perp \\overline{BT}$이므로 $\\overline{AT} \\parallel \\overline{BC}$이고, 엇각의 크기가 같으므로 $\\angle BAT = \\angle ABC = x$라 놓을 수 있습니다.\n접선과 현이 이루는 각의 성질에 의해 $\\angle BCA = \\angle BAT = x$입니다.\n한편 $\\angle ABD = 90^\\circ - x$이고, $\\angle ABD$와 $\\angle ACD$는 같은 호 $\\overset{\\frown}{AD}$에 대한 원주각이므로 $\\angle ACD = 90^\\circ - x$입니다.\n$\\angle BCD = \\angle BCA - \\angle ACD$이므로\n$$x - (90^\\circ - x) = 42^\\circ \\implies 2x = 132^\\circ \\implies x = 66^\\circ$$\n따라서 $\\angle ABC = 66^\\circ$입니다.\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행선 엇각과 접선-현 성질을 연립해 ∠ABC를 역산하는 문항",
    "primaryMethod": "∠ABC=x로 두고 ∠BCD = x - (90°-x) = 42°를 풀어 x=66°를 구한다.",
    "decisiveStep": "2x - 90° = 42° => x = 66°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q12-problem.svg",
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
      "분산",
      "최빈값",
      "편차",
      "표준편차",
      "중앙값"
    ],
    "content": "대푯값과 산포도에 대한 다음 &lt;보기&gt;의 설명 중 옳은 것만을 모두 고른 것은? (4점)<br>&lt;보기&gt;<br>ㄱ. 변량이 모두 같으면 분산은 $0$이다.<br>ㄴ. 최빈값은 항상 유일하게 하나만 존재한다.<br>ㄷ. 편차의 절댓값이 클수록 그 변량은 평균에서 멀리 떨어져 있다.<br>ㄹ. 표준편차가 작을수록 자료의 분포 상태가 고르지 않다.<br>ㅁ. 자료의 개수가 홀수일 때, 중앙값은 항상 자료 안에 있는 값이다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㅁ",
      "ㄱ, ㄷ, ㅁ",
      "ㄷ, ㄹ, ㅁ"
    ],
    "answer": "④",
    "solution": "ㄱ. 모든 변량이 같으면 평균과 모든 변량이 같아 편차가 모두 $0$이므로 분산은 $0$입니다. (참)\nㄴ. 최빈값은 없을 수도 있고 두 개 이상일 수도 있습니다. (거짓)\nㄷ. 편차는 변량에서 평균을 뺀 값이므로 절댓값이 클수록 평균에서 멀리 떨어져 있습니다. (참)\nㄹ. 표준편차가 작을수록 자료가 평균 가까이에 모여 있어 고르게 분포합니다. (거짓)\nㅁ. 홀수 개 자료를 크기순으로 나열하면 정가운데에 하나의 변량이 있으므로 중앙값은 자료 안에 있는 값입니다. (참)\n따라서 옳은 것은 ㄱ, ㄷ, ㅁ입니다.\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대푯값과 산포도의 핵심 개념을 새로운 명제 조합으로 판별하는 문항",
    "primaryMethod": "ㄱ(분산0), ㄷ(편차 절댓값), ㅁ(홀수 개 중앙값)이 참임을 판별한다.",
    "decisiveStep": "옳은 보기: ㄱ, ㄷ, ㅁ",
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
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "평균",
      "표준편차",
      "중앙값",
      "최빈값",
      "분산"
    ],
    "content": "다음 중 그 값이 가장 작은 것은? (4점)",
    "choices": [
      "$1, 3, 5, 7, 9$의 표준편차",
      "$3, 5, 7, 9, 11$의 평균",
      "$14, 4, 6, 2, 9$의 중앙값",
      "$3, 4, 4, 4, 8, 9$의 최빈값",
      "$2, 3, 6, 9, 10$의 분산"
    ],
    "answer": "①",
    "solution": "① $1, 3, 5, 7, 9$의 평균은 $5$이고 편차는 $-4, -2, 0, 2, 4$이므로 분산은 $\\dfrac{16+4+0+4+16}{5} = 8$, 표준편차는 $\\sqrt{8} = 2\\sqrt{2}$입니다.\n② 평균은 $7$입니다.\n③ 크기순으로 $2, 4, 6, 9, 14$이므로 중앙값은 $6$입니다.\n④ 최빈값은 $4$입니다.\n⑤ $2, 3, 6, 9, 10$의 평균은 $6$이고 편차는 $-4, -3, 0, 3, 4$이므로 분산은 $\\dfrac{16+9+0+9+16}{5} = 10$입니다.\n$2\\sqrt{2} < 4 < 6 < 7 < 10$이므로 가장 작은 값은 ①입니다.\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 통계량의 값을 구해 가장 작은 값(무리수 포함)을 비교하는 문항",
    "primaryMethod": "표준편차 2√2와 나머지 값 7, 6, 4, 10을 비교해 2√2가 가장 작음을 확인한다.",
    "decisiveStep": "2√2 < 4 < 6 < 7 < 10",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "rpmPrimaryRecordId": "M3-RPM-085",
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
      "일차방정식"
    ],
    "content": "작은 것부터 크기순으로 나열한 $6$개의 변량 $7, 9, x, 2x-3, 18, 20$의 평균이 $13$일 때, 이 자료의 중앙값은? (5점)",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$6$개 변량의 평균이 $13$이므로 총합은 $6 \\times 13 = 78$입니다.\n$$7 + 9 + x + (2x - 3) + 18 + 20 = 78 \\implies 3x + 51 = 78 \\implies 3x = 27 \\implies x = 9$$\n따라서 $3$번째 변량은 $9$, $4$번째 변량은 $2 \\times 9 - 3 = 15$입니다.\n자료가 $6$개이므로 중앙값은 $3$번째와 $4$번째 변량의 평균인 $\\dfrac{9 + 15}{2} = 12$입니다.\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균 조건으로 미지수를 구한 뒤 짝수 개 자료의 중앙값을 구하는 문항",
    "primaryMethod": "총합 78에서 x=9, 2x-3=15를 구하고 중앙값 (9+15)/2=12를 계산한다.",
    "decisiveStep": "3x + 51 = 78 => x = 9 => 중앙값 = 12",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "일차변환",
      "평균",
      "표준편차"
    ],
    "content": "$4$개의 변량 $3a+2,\\ 3b+2,\\ 3c+2,\\ 3d+2$의 평균이 $20$이고 분산이 $36$일 때, $4$개의 변량 $a, b, c, d$의 평균과 표준편차를 차례로 구하면? (4점)",
    "choices": [
      "$6,\\ 4$",
      "$6,\\ 2$",
      "$6,\\ 12$",
      "$18,\\ 2$",
      "$18,\\ 4$"
    ],
    "answer": "②",
    "solution": "$a, b, c, d$의 평균을 $m$, 표준편차를 $s$라 하자.\n$3a+2, 3b+2, 3c+2, 3d+2$의 평균은 $3m + 2 = 20$이므로 $3m = 18$, 즉 $m = 6$입니다.\n또한 각 변량에 $3$을 곱하고 $2$를 더하면 분산은 $3^2 = 9$배가 되므로 $9s^2 = 36$, 즉 $s^2 = 4$이고 표준편차 $s = 2$입니다.\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차변환된 자료의 평균과 분산에서 원 자료의 평균과 표준편차를 역산하는 문항",
    "primaryMethod": "3m+2=20에서 m=6, 9s²=36에서 s=2를 구한다.",
    "decisiveStep": "평균 6, 표준편차 2",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "rpmPrimaryRecordId": "M3-RPM-085",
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
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "도수분포표",
      "미지 도수",
      "분산"
    ],
    "content": "다음은 어느 학급 학생 $20$명의 일주일간 운동 시간을 조사하여 나타낸 것이다. 운동 시간의 평균이 $4$시간일 때, 이 자료의 분산은? (4점)<br>• $1$시간: $3$명<br>• $3$시간: $x$명<br>• $5$시간: $y$명<br>• $7$시간: $4$명<br>(합계: $20$명)",
    "choices": [
      "$\\dfrac{23}{5}$",
      "$\\dfrac{21}{5}$",
      "$4$",
      "$\\dfrac{19}{5}$",
      "$\\dfrac{17}{5}$"
    ],
    "answer": "④",
    "solution": "학생 수의 합이 $20$명이므로 $3 + x + y + 4 = 20$에서 $x + y = 13$입니다.\n평균이 $4$시간이므로 총 운동 시간은 $20 \\times 4 = 80$시간입니다.\n$$1 \\times 3 + 3x + 5y + 7 \\times 4 = 80 \\implies 3x + 5y = 49$$\n$x + y = 13$과 연립하면 $3(13 - y) + 5y = 49 \\implies 2y = 10 \\implies y = 5$, $x = 8$입니다.\n평균 $4$에 대한 편차의 제곱과 도수의 곱의 합은\n$$(-3)^2 \\times 3 + (-1)^2 \\times 8 + 1^2 \\times 5 + 3^2 \\times 4 = 27 + 8 + 5 + 36 = 76$$\n따라서 분산은 $\\dfrac{76}{20} = \\dfrac{19}{5}$입니다.\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균 조건으로 미지 도수 x, y를 먼저 구한 뒤 분산을 계산하는 문항",
    "primaryMethod": "x+y=13과 3x+5y=49를 연립해 x=8, y=5를 구한 뒤 분산 76/20=19/5를 계산한다.",
    "decisiveStep": "76 / 20 = 19/5",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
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
      "음의 상관관계"
    ],
    "content": "두 변량 $x, y$ 사이의 관계를 나타낸 산점도에서 $x$의 값이 증가함에 따라 $y$의 값이 대체로 감소하는 경향을 보이는 것은? (4점)",
    "choices": [
      "키와 몸무게",
      "산의 높이와 정상 부근의 기온",
      "통화 시간과 통화 요금",
      "혈액형과 수학 성적",
      "독서량과 어휘력"
    ],
    "answer": "②",
    "solution": "키와 몸무게, 통화 시간과 통화 요금, 독서량과 어휘력은 한 변량이 커지면 다른 변량도 대체로 커지는 양의 상관관계입니다.\n혈액형과 수학 성적은 상관관계가 없습니다.\n산의 높이가 높아질수록 정상 부근의 기온은 대체로 낮아지므로 음의 상관관계입니다.\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 상관관계에 해당하는 실생활 두 변량을 판별하는 문항",
    "primaryMethod": "x 증가 시 y 감소하는 음의 상관관계 사례로 산의 높이와 기온을 선택한다.",
    "decisiveStep": "산의 높이와 기온은 음의 상관관계",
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
    "points": 5,
    "score": 5,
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
      "편차",
      "분산",
      "이차식 연립"
    ],
    "content": "다음은 어느 학교 양궁부 선수 $5$명의 점수에 대한 편차를 조사하여 나타낸 것이다. $5$명의 점수의 평균이 $85$점이고 분산이 $12.8$일 때, $E$의 점수는? (단, $x > y$) (5점)<br>• $A$: $-3$, $B$: $2$, $C$: $-5$, $D$: $x$, $E$: $y$",
    "choices": [
      "$84$점",
      "$85$점",
      "$86$점",
      "$87$점",
      "$88$점"
    ],
    "answer": "③",
    "solution": "편차의 총합은 항상 $0$이므로\n$$(-3) + 2 + (-5) + x + y = 0 \\implies x + y = 6$$\n분산이 $12.8$이므로 편차의 제곱의 합은 $5 \\times 12.8 = 64$입니다.\n$$(-3)^2 + 2^2 + (-5)^2 + x^2 + y^2 = 64 \\implies x^2 + y^2 = 64 - 38 = 26$$\n$(x-y)^2 = 2(x^2 + y^2) - (x + y)^2 = 2 \\times 26 - 6^2 = 16$이고 $x > y$이므로 $x - y = 4$입니다.\n$x + y = 6$과 연립하면 $x = 5$, $y = 1$입니다.\n따라서 $E$의 점수는 $85 + 1 = 86$점입니다.\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "편차 합과 분산에서 두 미지 편차를 연립해 실제 점수를 구하는 문항",
    "primaryMethod": "x+y=6, x²+y²=26에서 x=5, y=1을 구해 E의 점수 85+1=86점을 계산한다.",
    "decisiveStep": "y = 1 => E = 85 + 1 = 86",
    "crossConceptKeys": [
      "CC_STATISTICS",
      "CC_ALGEBRA"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPOSITE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "rpmPrimaryRecordId": "M3-RPM-084",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 접선",
    "tags": [
      "지름",
      "접선",
      "평행선",
      "특수각",
      "삼각형 넓이"
    ],
    "content": "선분 $AB$를 지름으로 하는 원 $O$의 지름의 길이가 $12\\,\\mathrm{cm}$이다. 원 위의 점 $T$에서의 접선 $CT$에 대하여 점 $A$에서 직선 $CT$에 내린 수선의 발을 $H$라 할 때, $\\overline{AH} = 9\\,\\mathrm{cm}$이다. 이때 $\\triangle AHT$의 넓이는? (5점)",
    "choices": [
      "$\\dfrac{27\\sqrt{3}}{2}$",
      "$\\dfrac{25\\sqrt{3}}{2}$",
      "$12\\sqrt{3}$",
      "$10\\sqrt{3}$",
      "$9\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "지름의 길이가 $12\\,\\mathrm{cm}$이므로 원 $O$의 반지름의 길이는 $\\overline{OA} = \\overline{OT} = 6\\,\\mathrm{cm}$입니다.\n접점 $T$에서 $\\overline{OT} \\perp \\overline{CT}$이고 $\\overline{AH} \\perp \\overline{CT}$이므로 $\\overline{OT} \\parallel \\overline{AH}$입니다.\n점 $O$에서 선분 $\\overline{AH}$에 내린 수선의 발을 $K$라 하면 사각형 $OTHK$는 직사각형이므로 $\\overline{KH} = \\overline{OT} = 6\\,\\mathrm{cm}$, $\\overline{OK} = \\overline{HT}$이고 $\\overline{AK} = 9 - 6 = 3\\,\\mathrm{cm}$입니다.\n직각삼각형 $OAK$에서 피타고라스 정리에 의해 $\\overline{OK} = \\sqrt{6^2 - 3^2} = 3\\sqrt{3}\\,\\mathrm{cm}$이므로 $\\overline{HT} = 3\\sqrt{3}\\,\\mathrm{cm}$입니다.\n따라서 $\\triangle AHT$의 넓이는 $\\dfrac{1}{2} \\times 9 \\times 3\\sqrt{3} = \\dfrac{27\\sqrt{3}}{2}\\,\\mathrm{cm}^2$입니다.\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 수선의 평행 관계로 직각삼각형을 만들어 삼각형 넓이를 구하는 고난도 문항",
    "primaryMethod": "AK=9-6=3과 OA=6에서 HT=3√3을 구해 △AHT 넓이 27√3/2를 계산한다.",
    "decisiveStep": "(1/2) × 9 × 3√3 = 27√3/2",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES",
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPOSITE",
    "hold": false,
    "sourceVariationType": "NUMERIC_EVOLVE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 접선",
    "tags": [
      "반원",
      "접선",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서술형 1] 반원 $O$의 지름 $\\overline{AB}$의 연장선 위의 한 점 $P$에서 반원 $O$에 그은 접선의 접점을 $T$라고 하자(점 $B$는 $\\overline{OP}$ 위에 있다). 반원 $O$의 넓이가 $\\dfrac{25}{2}\\pi\\,\\mathrm{cm}^2$이고 $\\overline{BP} = 8\\,\\mathrm{cm}$일 때, $\\overline{PT}$의 길이를 구하는 과정을 서술하시오. [총 4점]",
    "choices": [],
    "answer": "$12\\,\\mathrm{cm}$",
    "solution": "반원 $O$의 반지름의 길이를 $r\\,\\mathrm{cm}$라 하면 $\\dfrac{1}{2}\\pi r^2 = \\dfrac{25}{2}\\pi$이므로 $r^2 = 25$, 즉 $r = 5\\,\\mathrm{cm}$입니다.\n따라서 $\\overline{OT} = 5\\,\\mathrm{cm}$, $\\overline{OP} = \\overline{OB} + \\overline{BP} = 5 + 8 = 13\\,\\mathrm{cm}$입니다.\n접선 $PT$는 접점 $T$에서 반지름 $OT$와 수직이므로 직각삼각형 $OPT$에서 피타고라스 정리에 의해\n$$\\overline{PT} = \\sqrt{\\overline{OP}^2 - \\overline{OT}^2} = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\,\\mathrm{cm}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원의 넓이에서 반지름을 구한 뒤 접선 수직 조건으로 접선 길이를 역산하는 서술형",
    "primaryMethod": "반원 넓이에서 r=5를 구하고 OP=13, OT=5인 직각삼각형에서 PT=12를 도출한다.",
    "decisiveStep": "PT = √(13² - 5²) = 12",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES",
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원에 내접하는 다각형",
    "tags": [
      "내접육각형",
      "원주각",
      "서술형"
    ],
    "content": "[서술형 2] 원 $O$에 내접하는 육각형 $ABCDEF$에서 $\\angle B = 115^\\circ$, $\\angle D = 128^\\circ$일 때, $\\angle F$의 크기를 구하고 그 과정을 서술하시오. [총 5점]",
    "choices": [],
    "answer": "$117^\\circ$",
    "solution": "원 둘레의 여섯 호 $\\overset{\\frown}{AB}, \\overset{\\frown}{BC}, \\overset{\\frown}{CD}, \\overset{\\frown}{DE}, \\overset{\\frown}{EF}, \\overset{\\frown}{FA}$의 중심각의 크기를 각각 $a, b, c, d, e, f$라 하자.\n원주각의 성질에 의해 $2\\angle B = c+d+e+f$, $2\\angle D = e+f+a+b$, $2\\angle F = a+b+c+d$입니다.\n세 식을 변끼리 더하면\n$$2(\\angle B + \\angle D + \\angle F) = 2(a+b+c+d+e+f) = 2 \\times 360^\\circ$$\n이므로 $\\angle B + \\angle D + \\angle F = 360^\\circ$입니다.\n따라서 $\\angle F = 360^\\circ - (115^\\circ + 128^\\circ) = 117^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접육각형의 격번 세 내각의 합이 360°임을 증명하고 미지 각을 구하는 서술형",
    "primaryMethod": "∠B+∠D+∠F=360°를 호의 합으로 유도하고 ∠F=360°-115°-128°=117°를 구한다.",
    "decisiveStep": "∠F = 360° - (115° + 128°) = 117°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q22-problem.svg",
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
      "외접원",
      "접선과 현이 이루는 각",
      "각의 이등분선",
      "서술형"
    ],
    "content": "[서술형 3] $\\triangle ABC$의 외접원 $O$에서 변 $AB$의 연장선과 점 $C$에서의 접선이 만나는 점을 $D$라 하자. 세 점 $A$, $B$, $D$는 이 순서로 한 직선 위에 있다. $\\angle ADC$의 이등분선이 변 $AC$와 만나는 점을 $E$라고 하자. $\\angle AED = 116^\\circ$일 때, $\\angle ACB$의 크기를 구하는 과정을 서술하시오. [총 5점]",
    "choices": [],
    "answer": "$52^\\circ$",
    "solution": "$\\angle BAC = \\alpha$, $\\angle ABC = \\beta$라 하자.\n접선과 현이 이루는 각의 성질에 의해 $\\angle BCD = \\angle BAC = \\alpha$입니다.\n$\\triangle BCD$에서 $\\angle ABC = \\beta$는 한 외각이므로 $\\beta = \\alpha + \\angle ADC$, 즉 $\\angle ADC = \\beta - \\alpha$입니다.\n$DE$가 $\\angle ADC$의 이등분선이므로 $\\angle ADE = \\dfrac{\\beta - \\alpha}{2}$입니다.\n$\\triangle AED$에서 $\\angle EAD = \\alpha$이므로\n$$\\angle AED = 180^\\circ - \\alpha - \\dfrac{\\beta - \\alpha}{2} = 180^\\circ - \\dfrac{\\alpha + \\beta}{2} = 116^\\circ$$\n따라서 $\\dfrac{\\alpha + \\beta}{2} = 64^\\circ$에서 $\\alpha + \\beta = 128^\\circ$입니다.\n그러므로 $\\triangle ABC$에서 $\\angle ACB = 180^\\circ - (\\alpha + \\beta) = 180^\\circ - 128^\\circ = 52^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_2학기_기말_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선-현 각과 삼각형 외각, 각의 이등분선을 연립해 ∠ACB를 역산하는 고난도 서술형",
    "primaryMethod": "∠AED=180°-(α+β)/2=116°에서 α+β=128°를 구해 ∠ACB=52°를 도출한다.",
    "decisiveStep": "180° - (α+β)/2 = 116° => ∠ACB = 52°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPOSITE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_왕운중_2학기_기말_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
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
      "극단값",
      "서술형"
    ],
    "content": "[서술형 4] 다음 자료의 대푯값으로 평균, 중앙값, 최빈값을 각각 구하고, 평균과 중앙값 중 이 자료의 중심을 더 잘 나타내는 값을 고른 뒤 그 이유를 서술하시오. [총 6점]<br>$$14,\\ 15,\\ 15,\\ 195,\\ 15,\\ 16$$<br>(1) 평균, 중앙값, 최빈값을 구하시오. [3점]<br>(2) 평균과 중앙값 중 이 자료의 중심을 더 잘 나타내는 값을 고르고, 그 이유를 서술하시오. [3점]",
    "choices": [],
    "answer": "(1) 평균 $45$, 중앙값 $15$, 최빈값 $15$ / (2) 중앙값",
    "solution": "(1) $6$개 자료의 합은 $14 + 15 + 15 + 195 + 15 + 16 = 270$이므로 평균은 $\\dfrac{270}{6} = 45$입니다.\n자료를 작은 수부터 나열하면 $14, 15, 15, 15, 16, 195$이므로 중앙값은 $\\dfrac{15 + 15}{2} = 15$입니다.\n$15$가 $3$번으로 가장 많이 나타나므로 최빈값은 $15$입니다.\n(2) $195$는 나머지 자료들에 비해 매우 큰 극단적인 값입니다. 이로 인해 평균 $45$는 대부분의 자료가 모여 있는 중심 경향을 잘 나타내지 못합니다. 따라서 극단적인 값의 영향을 받지 않는 중앙값 $15$가 대푯값으로 가장 적절합니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극단값이 포함된 6개 자료의 세 대푯값을 구하고 적절한 대푯값을 서술하는 문항",
    "primaryMethod": "평균 45, 중앙값 15, 최빈값 15를 구하고 극단값 195 때문에 중앙값이 적절함을 서술한다.",
    "decisiveStep": "평균 45, 중앙값 15, 최빈값 15 => 중앙값",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "NUMERIC_EVOLVE",
    "rpmPrimaryRecordId": "M3-RPM-082",
    "problemTypeKey": null,
    "templateKey": null
  }
];
