window.examTitle = "25_연향중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2025 연향중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "25_연향중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/25_연향중_2학기_기말_중3_기출.js",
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
    5,
    5,
    1,
    3,
    1,
    2,
    5,
    5,
    1,
    3,
    2,
    4,
    2,
    3,
    3,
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
      "동심원",
      "현",
      "접선",
      "피타고라스 정리"
    ],
    "content": "점 $O$를 중심으로 하는 두 동심원에서 작은 원에 접하는 직선이 큰 원과 만나는 두 점을 $A, B$라고 하자. 큰 원의 넓이에서 작은 원의 넓이를 뺀 도넛 모양 부분의 넓이가 $49\\pi\\,\\mathrm{cm}^2$일 때, 선분 $\\overline{AB}$의 길이는? (4점)",
    "choices": [
      "$7\\,\\mathrm{cm}$",
      "$10\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$",
      "$14\\,\\mathrm{cm}$",
      "$16\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "큰 원의 반지름을 $R$, 작은 원의 반지름을 $r$이라 하고, 직선 $AB$와 작은 원의 접점을 $M$이라 하자.\n접점에서 반지름은 접선에 수직이므로 $\\overline{OM} \\perp \\overline{AB}$이고, 큰 원의 중심에서 현 $AB$에 내린 수선은 현을 수직이등분하므로 $M$은 $\\overline{AB}$의 중점입니다.\n두 원의 넓이의 차가 $49\\pi\\,\\mathrm{cm}^2$이므로\n$$\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2) = 49\\pi \\implies R^2 - r^2 = 49$$\n직각삼각형 $OMA$에서 피타고라스 정리에 의해 $\\overline{AM}^2 = R^2 - r^2 = 49$이므로 $\\overline{AM} = 7\\,\\mathrm{cm}$입니다.\n따라서 $\\overline{AB} = 2\\overline{AM} = 14\\,\\mathrm{cm}$입니다.\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 동심원의 넓이 차에서 반지름 제곱 차를 구해 현의 길이를 역산하는 문항",
    "primaryMethod": "π(R²-r²)=49π에서 R²-r²=49를 얻고, 피타고라스 정리로 AM=7, AB=14를 구한다.",
    "decisiveStep": "AB = 2√(R² - r²) = 2×7 = 14",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES",
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q01-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "현의 길이",
      "이등변삼각형"
    ],
    "content": "원 $O$에 내접하는 삼각형 $ABC$에서 중심 $O$로부터 두 현 $\\overline{AB}, \\overline{AC}$에 내린 수선의 발을 각각 $M, N$이라 하자. $\\overline{OM} = \\overline{ON}$이고 $\\angle ABC = 67^\\circ$일 때, $\\angle BAC$의 크기는? (3점)",
    "choices": [
      "$38^\\circ$",
      "$40^\\circ$",
      "$42^\\circ$",
      "$44^\\circ$",
      "$46^\\circ$"
    ],
    "answer": "⑤",
    "solution": "원의 중심에서 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{OM} = \\overline{ON}$에서 $\\overline{AB} = \\overline{AC}$입니다.\n따라서 $\\triangle ABC$는 $\\overline{AB} = \\overline{AC}$인 이등변삼각형이므로 $\\angle ACB = \\angle ABC = 67^\\circ$입니다.\n삼각형 $ABC$의 세 내각의 합은 $180^\\circ$이므로\n$$\\angle BAC = 180^\\circ - 2 \\times 67^\\circ = 46^\\circ$$\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심에서 같은 거리에 있는 두 현의 성질로 이등변삼각형의 꼭지각을 구하는 문항",
    "primaryMethod": "OM=ON이므로 AB=AC인 이등변삼각형임을 파악하고 180°-2×67°=46°를 구한다.",
    "decisiveStep": "∠BAC = 180° - 134° = 46°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q02-problem.svg",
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "현의 수직이등분선",
      "특수각",
      "피타고라스 정리"
    ],
    "content": "원 $O$에 내접하는 이등변삼각형 $ABC$($\\overline{AB} = \\overline{AC}$)에서 $\\angle BAC = 120^\\circ$, $\\overline{OA} = \\overline{AB} = 12$이다. 원의 중심 $O$에서 변 $AB$에 내린 수선 $\\overline{OD}$(점 $D$는 원 $O$ 위의 점)가 변 $BC$와 만나는 점을 $E$라고 할 때, $\\overline{DE}$의 길이는? (5점)",
    "choices": [
      "$6 - 2\\sqrt{3}$",
      "$10 - 4\\sqrt{3}$",
      "$8 - 2\\sqrt{3}$",
      "$12 - 4\\sqrt{3.5}$",
      "$12 - 4\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\triangle ABC$는 $\\overline{AB}=\\overline{AC}=12$, $\\angle BAC=120^\\circ$인 이등변삼각형이므로 $\\angle ABC = 30^\\circ$입니다.\n점 $A$에서 $\\overline{BC}$에 내린 수선의 발을 $H$라 하면, 직각삼각형 $ABH$에서 $\\overline{AH} = 6$, $\\overline{BH} = 6\\sqrt{3}$입니다.\n외심 $O$는 $\\overline{BC}$의 수직이등분선 위에 있고 $\\overline{OB} = 12$이므로, 직각삼각형 $OBH$에서 $\\overline{OH} = \\sqrt{12^2 - (6\\sqrt{3})^2} = 6$입니다.\n$\\overline{OD} \\perp \\overline{AB}$이고 $\\overline{OD}$와 $\\overline{AB}$의 교점을 $M$이라 하면 $\\overline{AM} = 6$, $\\overline{OA} = 12$이므로 직각삼각형 $OAM$에서 $\\angle AOM = 30^\\circ$입니다.\n직각삼각형 $OHE$에서 $\\angle HOE = 30^\\circ$, $\\overline{OH} = 6$이므로 $\\overline{OE} = 6 \\times \\dfrac{2}{\\sqrt{3}} = 4\\sqrt{3}$입니다.\n따라서 $\\overline{OD} = 12$이므로 $\\overline{DE} = \\overline{OD} - \\overline{OE} = 12 - 4\\sqrt{3}$입니다.\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외심의 위치와 특수각 직각삼각형을 연계해 선분 DE의 길이를 구하는 문항",
    "primaryMethod": "OH=6과 ∠HOE=30°에서 OE=4√3을 구한 뒤 반지름 12에서 빼서 DE=12-4√3을 구한다.",
    "decisiveStep": "DE = 12 - 6 / (√3/2) = 12 - 4√3",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES",
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPOSITE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q03-problem.svg",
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
      "두 접선",
      "특수각",
      "원의 넓이"
    ],
    "content": "원 $O$ 밖의 한 점 $P$에서 이 원에 그은 두 접선의 접점을 각각 $A, B$라고 하자. $\\angle APB = 60^\\circ$이고 $\\overline{PA} + \\overline{PB} = 10\\sqrt{3}\\,\\mathrm{cm}$일 때, 원 $O$의 넓이는? (4점)",
    "choices": [
      "$25\\pi\\,\\mathrm{cm}^2$",
      "$20\\pi\\,\\mathrm{cm}^2$",
      "$15\\pi\\,\\mathrm{cm}^2$",
      "$10\\pi\\,\\mathrm{cm}^2$",
      "$5\\pi\\,\\mathrm{cm}^2$"
    ],
    "answer": "①",
    "solution": "원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{PA} = \\overline{PB} = 5\\sqrt{3}\\,\\mathrm{cm}$입니다.\n선분 $OP$는 $\\angle APB$를 이등분하므로 $\\angle BPO = \\dfrac{60^\\circ}{2} = 30^\\circ$입니다.\n접점 $B$에서 반지름 $OB$는 접선 $PB$와 수직이므로 $\\triangle PBO$는 $30^\\circ, 60^\\circ, 90^\\circ$인 직각삼각형입니다.\n따라서 $\\overline{OB} = \\overline{PB} \\times \\dfrac{1}{\\sqrt{3}} = 5\\sqrt{3} \\times \\dfrac{1}{\\sqrt{3}} = 5\\,\\mathrm{cm}$입니다.\n그러므로 원 $O$의 넓이는 $\\pi \\times 5^2 = 25\\pi\\,\\mathrm{cm}^2$입니다.\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선 길이 합에서 반지름을 역산해 원의 넓이를 구하는 문항",
    "primaryMethod": "PB=5√3과 ∠BPO=30°에서 반지름 OB=5를 구해 원의 넓이 25π를 계산한다.",
    "decisiveStep": "OB = 5√3 / √3 = 5 => 넓이 = 25π",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q04-problem.svg",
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 삼각형의 내접원",
    "tags": [
      "내접원",
      "접선의 길이",
      "세 변의 길이"
    ],
    "content": "원 $O$는 $\\triangle ABC$의 내접원이고 세 변 $AB, BC, CA$와의 접점을 각각 $D, E, F$라고 하자. $\\overline{AB} = 11\\,\\mathrm{cm}$, $\\overline{BC} = 9\\,\\mathrm{cm}$, $\\overline{CA} = 10\\,\\mathrm{cm}$일 때, $\\overline{AF}$의 길이는? (4점)",
    "choices": [
      "$4\\,\\mathrm{cm}$",
      "$5\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$",
      "$7\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "$\\overline{AF} = x\\,\\mathrm{cm}$라 하면, 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{AD} = x\\,\\mathrm{cm}$입니다.\n그러면 $\\overline{BD} = \\overline{BE} = (11 - x)\\,\\mathrm{cm}$, $\\overline{CF} = \\overline{CE} = (10 - x)\\,\\mathrm{cm}$입니다.\n$\\overline{BC} = \\overline{BE} + \\overline{CE} = 9\\,\\mathrm{cm}$이므로\n$$(11 - x) + (10 - x) = 9 \\implies 21 - 2x = 9 \\implies 2x = 12$$\n따라서 $\\overline{AF} = x = 6\\,\\mathrm{cm}$입니다.\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 세 변의 길이로부터 내접원 접선 선분의 길이를 방정식으로 구하는 문항",
    "primaryMethod": "AF=x로 두고 BC=(11-x)+(10-x)=9를 풀어 x=6을 구한다.",
    "decisiveStep": "21 - 2x = 9 => x = 6",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q05-problem.svg",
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
      "내접사각형",
      "접선과 현이 이루는 각",
      "등분된 호"
    ],
    "content": "원 $O$에 내접하는 사각형 $ABCD$에서 직선 $TU$는 점 $C$에서의 접선이고 점 $D$는 선분 $AC$를 기준으로 접선 $CU$ 쪽에 있다. $\\overset{\\frown}{AB} = \\overset{\\frown}{BC}$이고, $\\angle DCU$의 크기가 $46^\\circ$, $\\angle ACD = 62^\\circ$일 때, $\\angle BCA$의 크기는? (4점)",
    "choices": [
      "$36^\\circ$",
      "$38^\\circ$",
      "$40^\\circ$",
      "$42^\\circ$",
      "$44^\\circ$"
    ],
    "answer": "①",
    "solution": "접선과 현이 이루는 각의 성질에 의해 호 $\\overset{\\frown}{CD}$에 대한 원주각의 크기는 $46^\\circ$이므로 호 $\\overset{\\frown}{CD}$의 중심각의 크기는 $2 \\times 46^\\circ = 92^\\circ$입니다.\n또 $\\angle ACD = 62^\\circ$는 호 $\\overset{\\frown}{AD}$에 대한 원주각이므로 호 $\\overset{\\frown}{AD}$의 중심각의 크기는 $2 \\times 62^\\circ = 124^\\circ$입니다.\n원 전체의 중심각 $360^\\circ$에서 두 호의 중심각을 빼면\n$$\\overset{\\frown}{AB} + \\overset{\\frown}{BC}\\text{의 중심각} = 360^\\circ - (92^\\circ + 124^\\circ) = 144^\\circ$$\n$\\overset{\\frown}{AB} = \\overset{\\frown}{BC}$이므로 호 $\\overset{\\frown}{AB}$의 중심각의 크기는 $72^\\circ$입니다.\n따라서 호 $\\overset{\\frown}{AB}$에 대한 원주각 $\\angle BCA$의 크기는 $\\dfrac{72^\\circ}{2} = 36^\\circ$입니다.\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 현이 이루는 각에서 나머지 등분 호의 원주각을 역추론하는 문항",
    "primaryMethod": "접선-현 각 46°와 원주각 62°로 호 CD, AD의 중심각을 구해 남은 호 AB의 원주각 36°를 구한다.",
    "decisiveStep": "(360° - (92° + 124°)) ÷ 4 = 36°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q06-problem.svg",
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
    "category": "원의 성질 > 원주각과 현의 교점",
    "tags": [
      "원주각",
      "비례배분",
      "삼각형 외각"
    ],
    "content": "원 $O$에서 두 현 $AB, CD$가 원 내부의 점 $P$에서 만나고 $\\overset{\\frown}{AC} : \\overset{\\frown}{BD} = 3 : 2$이다. $\\angle APC = 75^\\circ$일 때, $\\angle ABC$의 크기는? (3점)",
    "choices": [
      "$40^\\circ$",
      "$45^\\circ$",
      "$50^\\circ$",
      "$55^\\circ$",
      "$60^\\circ$"
    ],
    "answer": "②",
    "solution": "보조선 $\\overline{BC}$를 그으면 $\\angle APC$는 $\\triangle PBC$의 한 외각이므로\n$$\\angle APC = \\angle PBC + \\angle PCB$$\n$\\angle PBC = \\angle ABC$는 호 $\\overset{\\frown}{AC}$에 대한 원주각이고, $\\angle PCB = \\angle DCB$는 호 $\\overset{\\frown}{BD}$에 대한 원주각입니다.\n같은 원에서 원주각의 크기는 호의 길이에 비례하므로 $\\angle PBC : \\angle PCB = 3 : 2$입니다.\n따라서 $\\angle ABC = 75^\\circ \\times \\dfrac{3}{3+2} = 75^\\circ \\times \\dfrac{3}{5} = 45^\\circ$입니다.\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 현의 교각과 호의 길이 비에서 원주각을 비례배분으로 구하는 문항",
    "primaryMethod": "삼각형 PBC의 외각 ∠APC=75°를 호의 비 3:2로 비례배분해 ∠ABC=45°를 구한다.",
    "decisiveStep": "75° × (3/5) = 45°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q07-problem.svg",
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
      "호의 길이 비",
      "중심각",
      "원주각"
    ],
    "content": "원 $O$ 위에 네 점 $A, B, C, Q$가 이 순서대로 놓여 있고 $\\overset{\\frown}{AB} : \\overset{\\frown}{BC} = 2 : 3$이다. 점 $Q$를 포함하지 않는 호 $\\overset{\\frown}{AC}$에 대한 중심각 $\\angle AOC = 110^\\circ$일 때, 호 $\\overset{\\frown}{BC}$에 대한 원주각 $\\angle BQC$의 크기는? (4점)",
    "choices": [
      "$22^\\circ$",
      "$25^\\circ$",
      "$28^\\circ$",
      "$30^\\circ$",
      "$33^\\circ$"
    ],
    "answer": "⑤",
    "solution": "호 $\\overset{\\frown}{AC}$에 대한 중심각이 $110^\\circ$이고 $\\overset{\\frown}{AB} : \\overset{\\frown}{BC} = 2 : 3$이므로, 호 $\\overset{\\frown}{BC}$에 대한 중심각의 크기는\n$$110^\\circ \\times \\dfrac{3}{2+3} = 110^\\circ \\times \\dfrac{3}{5} = 66^\\circ$$\n$\\angle BQC$는 호 $\\overset{\\frown}{BC}$에 대한 원주각이므로 중심각의 절반입니다.\n$$\\angle BQC = \\dfrac{66^\\circ}{2} = 33^\\circ$$\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 길이 비로 중심각을 배분한 뒤 절반으로 원주각을 구하는 문항",
    "primaryMethod": "110°를 2:3으로 비례배분해 호 BC의 중심각 66°와 원주각 33°를 구한다.",
    "decisiveStep": "110° × (3/5) ÷ 2 = 33°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q08-problem.svg",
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
      "반지름",
      "이등변삼각형"
    ],
    "content": "원 $O$에 내접하는 사각형 $ABCD$에서 선분 $BC$는 선분 $BA$와 선분 $BO$ 사이에 있다. $\\angle ADC = 132^\\circ$이고 $\\angle BAO = 76^\\circ$일 때, $\\angle BCO$의 크기는? (4점)",
    "choices": [
      "$20^\\circ$",
      "$22^\\circ$",
      "$24^\\circ$",
      "$26^\\circ$",
      "$28^\\circ$"
    ],
    "answer": "⑤",
    "solution": "사각형 $ABCD$가 원 $O$에 내접하므로 마주 보는 두 각의 합은 $180^\\circ$입니다.\n$$\\angle ABC = 180^\\circ - \\angle ADC = 180^\\circ - 132^\\circ = 48^\\circ$$\n또한 $\\overline{OA} = \\overline{OB}$이므로 $\\triangle OAB$는 이등변삼각형이고, $\\angle ABO = \\angle BAO = 76^\\circ$입니다.\n선분 $BC$가 선분 $BA$와 $BO$ 사이에 있으므로\n$$\\angle OBC = \\angle ABO - \\angle ABC = 76^\\circ - 48^\\circ = 28^\\circ$$\n$\\overline{OB} = \\overline{OC}$이므로 $\\triangle OBC$도 이등변삼각형이 되어 $\\angle BCO = \\angle OBC = 28^\\circ$입니다.\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형 대각과 두 이등변삼각형의 각 차를 역방향으로 추론하는 문항",
    "primaryMethod": "∠ABC=48°와 ∠ABO=76°의 차로 ∠OBC=28°를 구해 이등변삼각형에서 ∠BCO=28°를 구한다.",
    "decisiveStep": "76° - (180° - 132°) = 28°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q09-problem.svg",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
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
      "연립일차방정식"
    ],
    "content": "원 $O$에 내접하는 사각형 $ABCD$에서 두 변 $\\overline{AB}, \\overline{DC}$의 연장선의 교점을 $P$, 두 변 $\\overline{AD}, \\overline{BC}$의 연장선의 교점을 $Q$라고 하자. (단, 점 $A$는 $\\overline{PB}$와 $\\overline{QD}$ 위에 있다.) $\\angle BCD = 66^\\circ$이고 $\\angle Q - \\angle P = 14^\\circ$일 때, $\\angle P$의 크기는? (4점)",
    "choices": [
      "$17^\\circ$",
      "$19^\\circ$",
      "$21^\\circ$",
      "$23^\\circ$",
      "$25^\\circ$"
    ],
    "answer": "①",
    "solution": "사각형 $ABCD$가 원에 내접하므로 한 내각의 외각의 크기는 그 내대각의 크기와 같습니다.\n$\\triangle PAD$에서 $\\angle PAD = \\angle BCD = 66^\\circ$, $\\angle PDA = \\angle ABC$이므로\n$$\\angle P + 66^\\circ + \\angle ABC = 180^\\circ$$\n$\\triangle QAB$에서 $\\angle QAB = \\angle BCD = 66^\\circ$, $\\angle QBA = \\angle ADC$이므로\n$$\\angle Q + 66^\\circ + \\angle ADC = 180^\\circ$$\n두 식을 변끼리 더하면 $\\angle ABC + \\angle ADC = 180^\\circ$이므로\n$$\\angle P + \\angle Q + 132^\\circ + 180^\\circ = 360^\\circ \\implies \\angle P + \\angle Q = 48^\\circ$$\n$\\angle Q - \\angle P = 14^\\circ$와 연립하면 $2\\angle P = 34^\\circ$이므로 $\\angle P = 17^\\circ$입니다.\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형 외각 성질을 두 삼각형에 적용해 연립방정식으로 두 교각을 구하는 고난도 문항",
    "primaryMethod": "두 삼각형 내각 합에서 ∠P+∠Q=48°를 얻고 ∠Q-∠P=14°와 연립해 ∠P=17°를 구한다.",
    "decisiveStep": "∠P + ∠Q = 48°, ∠Q - ∠P = 14° => ∠P = 17°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPOSITE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-077",
    "problemTypeKey": null,
    "templateKey": null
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
      "두 접선",
      "접선과 현이 이루는 각"
    ],
    "content": "원 $O$ 밖의 한 점 $P$에서 이 원에 그은 두 접선의 접점을 각각 $A, B$라고 하자. 작은 호 $\\overset{\\frown}{AB}$ 위의 한 점 $C$에 대하여 $\\angle PAC + \\angle PBC = 62^\\circ$일 때, $\\angle APB$의 크기는? (4점)",
    "choices": [
      "$48^\\circ$",
      "$52^\\circ$",
      "$56^\\circ$",
      "$60^\\circ$",
      "$64^\\circ$"
    ],
    "answer": "③",
    "solution": "접선과 현이 이루는 각의 성질에 의해 $\\angle PAC$는 호 $\\overset{\\frown}{AC}$에 대한 원주각과 같고, $\\angle PBC$는 호 $\\overset{\\frown}{BC}$에 대한 원주각과 같습니다.\n점 $C$가 작은 호 $\\overset{\\frown}{AB}$ 위에 있으므로 두 호 $\\overset{\\frown}{AC}$와 $\\overset{\\frown}{BC}$를 합한 호는 작은 호 $\\overset{\\frown}{AB}$입니다.\n따라서 작은 호 $\\overset{\\frown}{AB}$에 대한 중심각 $\\angle AOB$의 크기는\n$$\\angle AOB = 2(\\angle PAC + \\angle PBC) = 2 \\times 62^\\circ = 124^\\circ$$\n사각형 $OAPB$에서 $\\angle OAP = \\angle OBP = 90^\\circ$이므로\n$$\\angle APB = 180^\\circ - 124^\\circ = 56^\\circ$$\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 현이 이루는 각의 합에서 두 접선 사잇각을 역추론하는 문항",
    "primaryMethod": "∠PAC+∠PBC=62°의 2배로 중심각 AOB=124°를 구하고 180°에서 빼서 ∠APB=56°를 구한다.",
    "decisiveStep": "180° - 2×62° = 56°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q11-problem.svg",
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
    "points": 3,
    "score": 3,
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
      "미지 변량"
    ],
    "content": "어느 모둠 학생 $8$명의 하루 독서 시간(단위: 분)을 조사하였더니 다음과 같았다.<br>$$25,\\ 32,\\ 40,\\ 28,\\ x,\\ 45,\\ 36,\\ 30$$<br>이 자료의 중앙값이 $33$분일 때, $x$의 값은? (3점)",
    "choices": [
      "$33$",
      "$34$",
      "$35$",
      "$36$",
      "$37$"
    ],
    "answer": "②",
    "solution": "$x$를 제외한 $7$개의 자료를 작은 값부터 순서대로 나열하면 $25, 28, 30, 32, 36, 40, 45$입니다.\n전체 $8$개 자료의 중앙값은 크기순으로 $4$번째 값과 $5$번째 값의 평균이므로, 중앙값이 $33$이 되려면 $32$와 $36$ 사이에 $x$가 위치하고 $32$와 $x$의 평균이 $33$이어야 합니다.\n$$\\dfrac{32 + x}{2} = 33 \\implies 32 + x = 66 \\implies x = 34$$\n실제로 $x=34$일 때 나열하면 $25, 28, 30, 32, 34, 36, 40, 45$로 중앙값이 $33$입니다.\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 개 자료의 중앙값 조건에서 빠진 변량을 역산하는 기본 문항",
    "primaryMethod": "나머지 7개를 정렬해 32와 x의 평균이 33임을 이용해 x=34를 구한다.",
    "decisiveStep": "(32 + x) / 2 = 33 => x = 34",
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
    "category": "통계 > 대푯값",
    "tags": [
      "평균",
      "중앙값",
      "최빈값"
    ],
    "content": "다음은 학생 $9$명이 2주 동안 줄넘기를 연습한 날수이다.<br>$$4,\\ 6,\\ 2,\\ 5,\\ 7,\\ 4,\\ 3,\\ 4,\\ 10$$<br>이 자료의 평균을 $a$, 중앙값을 $b$, 최빈값을 $c$라고 할 때, $a + b - c$의 값은? (4점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "전체 $9$개 자료의 합은 $4+6+2+5+7+4+3+4+10 = 45$이므로 평균은 $a = \\dfrac{45}{9} = 5$입니다.\n자료를 작은 값부터 나열하면 $2, 3, 4, 4, 4, 5, 6, 7, 10$이므로 가운데($5$번째) 값인 중앙값은 $b = 4$입니다.\n가장 많이 나타나는 값은 $3$번 등장한 $4$이므로 최빈값은 $c = 4$입니다.\n따라서 $a + b - c = 5 + 4 - 4 = 5$입니다.\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균, 중앙값, 최빈값을 모두 구해 식의 값을 계산하는 문항",
    "primaryMethod": "평균 5, 중앙값 4, 최빈값 4를 구해 a+b-c=5를 계산한다.",
    "decisiveStep": "5 + 4 - 4 = 5",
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
      "줄기와 잎 그림",
      "중앙값",
      "최빈값"
    ],
    "content": "어느 반 학생 $14$명의 과학 성적(단위: 점)을 조사하여 줄기와 잎 그림으로 나타내었더니 다음과 같았다.<br>• 줄기 $6$: $2,\\ 5,\\ 8$<br>• 줄기 $7$: $0,\\ 4,\\ 4,\\ 8$<br>• 줄기 $8$: $1,\\ 5,\\ 5,\\ 5,\\ 9$<br>• 줄기 $9$: $2,\\ 6$<br>이 자료의 중앙값을 $a$점, 최빈값을 $b$점이라고 할 때, $b - a$의 값은? (4점)",
    "choices": [
      "$4.5$",
      "$5.5$",
      "$6.5$",
      "$7.5$",
      "$8.5$"
    ],
    "answer": "②",
    "solution": "자료를 작은 값부터 나열하면 $62, 65, 68, 70, 74, 74, 78, 81, 85, 85, 85, 89, 92, 96$입니다.\n자료가 $14$개이므로 중앙값은 $7$번째 값 $78$과 $8$번째 값 $81$의 평균입니다.\n$$a = \\dfrac{78 + 81}{2} = 79.5$$\n가장 많이 나타나는 값은 $3$번 등장한 $85$이므로 최빈값은 $b = 85$입니다.\n따라서 $b - a = 85 - 79.5 = 5.5$입니다.\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "줄기와 잎 그림을 해석해 짝수 개 자료의 중앙값과 최빈값의 차를 구하는 문항",
    "primaryMethod": "7, 8번째 값 78, 81의 평균 79.5와 최빈값 85의 차 5.5를 계산한다.",
    "decisiveStep": "85 - (78 + 81)/2 = 5.5",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "FORMAT_CONVERT",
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
    "category": "통계 > 대푯값",
    "tags": [
      "평균",
      "중앙값",
      "최빈값",
      "자료 비교"
    ],
    "content": "다음 세 자료 $A, B, C$에 대한 설명으로 옳은 것은? (4점)<br>• 자료 $A$: $2, 4, 4, 8, 8, 12, 18$<br>• 자료 $B$: $5, 9, 11, 11, 13, 17$<br>• 자료 $C$: $4, 4, 4, 10, 10, 10$",
    "choices": [
      "자료 $A$의 평균은 $7$이다.",
      "자료 $A$의 최빈값은 $6$이다.",
      "자료 $B$의 평균, 중앙값, 최빈값은 모두 같다.",
      "자료 $C$의 중앙값은 $6$이다.",
      "자료 $C$의 최빈값은 없다."
    ],
    "answer": "③",
    "solution": "① 자료 $A$의 합은 $56$이므로 평균은 $56 \\div 7 = 8$입니다.\n② 자료 $A$에서 $4$와 $8$이 각각 $2$번씩 가장 많이 나타나므로 최빈값은 $4, 8$입니다.\n③ 자료 $B$의 합은 $66$이므로 평균은 $66 \\div 6 = 11$이고, 가운데 두 값이 $11, 11$이므로 중앙값도 $11$, 가장 많이 나타나는 값도 $11$입니다. 따라서 옳습니다.\n④ 자료 $C$의 중앙값은 $\\dfrac{4 + 10}{2} = 7$입니다.\n⑤ 자료 $C$에서는 $4$와 $10$이 각각 $3$번씩 나타나므로 최빈값은 $4, 10$입니다.\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 자료의 평균, 중앙값, 최빈값을 각각 계산해 옳은 설명을 찾는 문항",
    "primaryMethod": "자료 A, B, C의 각 대푯값을 산출해 자료 B의 평균·중앙값·최빈값이 모두 11로 같음을 확인한다.",
    "decisiveStep": "자료 B: 평균 = 중앙값 = 최빈값 = 11",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "rpmPrimaryRecordId": "M3-RPM-082",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
      "평균",
      "중앙값",
      "최빈값",
      "분산",
      "보기형"
    ],
    "content": "어느 모둠 학생 $8$명이 일주일 동안 마신 우유의 개수(단위: 개)를 조사하였더니 다음과 같았다.<br>$$1,\\ 3,\\ 4,\\ 5,\\ 5,\\ 5,\\ 7,\\ 10$$<br>다음 &lt;보기&gt;에서 옳은 것만을 모두 고른 것은? (5점)<br>&lt;보기&gt;<br>ㄱ. 평균은 $5$개이다.<br>ㄴ. 중앙값은 $5$개이다.<br>ㄷ. 최빈값은 $5$개이다.<br>ㄹ. 분산은 $6$이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ. 자료의 합은 $1+3+4+5+5+5+7+10 = 40$이므로 평균은 $40 \\div 8 = 5$개입니다. (참)\nㄴ. 크기순으로 $4$번째와 $5$번째 값이 모두 $5$이므로 중앙값은 $5$개입니다. (참)\nㄷ. $5$가 $3$번으로 가장 많이 나타나므로 최빈값은 $5$개입니다. (참)\nㄹ. 평균 $5$에 대한 편차는 $-4, -2, -1, 0, 0, 0, 2, 5$이므로 편차의 제곱의 합은 $16+4+1+0+0+0+4+25 = 50$이고, 분산은 $\\dfrac{50}{8} = 6.25$입니다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ입니다.\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대푯값과 분산을 한 자료에서 종합적으로 계산해 <보기> 조합을 고르는 문항",
    "primaryMethod": "평균, 중앙값, 최빈값이 모두 5임을 확인하고 분산이 50/8=6.25임을 계산해 ㄱ, ㄴ, ㄷ을 고른다.",
    "decisiveStep": "분산 = 50/8 = 6.25 ≠ 6",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "FORMAT_CONVERT",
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
      "평균",
      "분산",
      "곱셈 공식"
    ],
    "content": "$5$개의 수 $4, 8, x, y, 9$의 평균이 $7$이고 분산이 $4.4$일 때, $(x-y)^2$의 값은? (5점)",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "②",
    "solution": "평균이 $7$이므로 $5$개의 수의 합은 $35$입니다.\n$$4 + 8 + x + y + 9 = 35 \\implies x + y = 14$$\n분산이 $4.4 = \\dfrac{22}{5}$이므로 편차의 제곱의 합은 $22$입니다.\n$$(4-7)^2 + (8-7)^2 + (x-7)^2 + (y-7)^2 + (9-7)^2 = 22$$\n$$9 + 1 + (x-7)^2 + (y-7)^2 + 4 = 22 \\implies (x-7)^2 + (y-7)^2 = 8$$\n이를 전개하면 $x^2 + y^2 - 14(x+y) + 98 = 8$이고, $x+y=14$를 대입하면\n$$x^2 + y^2 = 8 + 196 - 98 = 106$$\n따라서 $(x-y)^2 = 2(x^2+y^2) - (x+y)^2 = 2 \\times 106 - 14^2 = 212 - 196 = 16$입니다.\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균과 분산 조건에서 x+y와 x²+y²을 구한 뒤 (x-y)²을 도출하는 문항",
    "primaryMethod": "x+y=14, x²+y²=106을 구해 2(x²+y²)-(x+y)²=16을 계산한다.",
    "decisiveStep": "(x-y)² = 2×106 - 196 = 16",
    "crossConceptKeys": [
      "CC_STATISTICS",
      "CC_ALGEBRA"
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
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "평균의 변화",
      "표준편차의 변화"
    ],
    "content": "$4$개의 변량 $a, b, c, d$의 평균이 $m$, 표준편차가 $s$일 때, $4$개의 변량 $2a-1,\\ 2b-1,\\ 2c-1,\\ 2d-1$의 평균과 표준편차를 바르게 나열한 것은? (단, $s > 0$) (4점)",
    "choices": [
      "$2m-1,\\ s$",
      "$2m,\\ 2s$",
      "$2m-1,\\ 4s$",
      "$2m-1,\\ 2s$",
      "$2m-1,\\ 2s-1$"
    ],
    "answer": "④",
    "solution": "각 변량을 $2$배 한 뒤 $1$을 빼면 평균도 $2$배 한 뒤 $1$을 뺀 값인 $2m - 1$이 됩니다.\n또한 각 변량에 같은 수 $-1$을 더하는 것은 표준편차에 영향을 주지 않으며, 각 변량을 $2$배 하면 편차도 $2$배가 되므로 분산은 $2^2 = 4$배, 표준편차는 $\\sqrt{4} = 2$배인 $2s$가 됩니다.\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변량의 일차 변환(ax+b)에 따른 평균과 표준편차의 변화를 묻는 문항",
    "primaryMethod": "2x-1 변환 시 평균은 2m-1, 표준편차는 2s가 됨을 도출한다.",
    "decisiveStep": "평균 2m-1, 표준편차 2s",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_COMPOSE",
    "rpmPrimaryRecordId": "M3-RPM-085",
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
      "산점도",
      "순서쌍",
      "최빈값",
      "보기형"
    ],
    "content": "다음은 학생 $12$명의 미술 필기 점수($x$점)와 실기 점수($y$점)를 조사하여 순서쌍 $(x, y)$로 나타낸 것이다.<br>$(60, 70),\\ (65, 65),\\ (70, 75),\\ (75, 70)$<br>$(75, 80),\\ (75, 85),\\ (80, 75),\\ (80, 85)$<br>$(85, 90),\\ (90, 85),\\ (90, 95),\\ (95, 90)$<br>다음 &lt;보기&gt;에서 옳은 것만을 모두 고른 것은? (4점)<br>&lt;보기&gt;<br>ㄱ. 필기 점수의 최빈값은 $75$점이다.<br>ㄴ. 필기 점수가 $80$점 이상이면서 실기 점수가 $85$점 미만인 학생은 전체의 $25\\%$이다.<br>ㄷ. 실기 점수가 $90$점 이상인 학생들의 필기 점수의 평균은 $90$점이다.<br>ㄹ. 두 점수가 모두 $75$점 미만인 학생은 $3$명이다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "ㄱ. 필기 점수 중 $75$점이 $3$명으로 가장 많으므로 최빈값은 $75$점입니다. (참)\nㄴ. 필기 점수 $80$점 이상이면서 실기 점수 $85$점 미만인 점은 $(80, 75)$의 $1$명뿐이므로 전체의 $\\dfrac{1}{12} \\times 100\\%$로 $25\\%$가 아닙니다. (거짓)\nㄷ. 실기 점수 $90$점 이상인 학생은 $(85, 90), (90, 95), (95, 90)$의 $3$명이고, 이들의 필기 점수의 평균은 $\\dfrac{85+90+95}{3} = 90$점입니다. (참)\nㄹ. 두 점수가 모두 $75$점 미만인 학생은 $(60, 70), (65, 65)$의 $2$명입니다. (거짓)\n따라서 옳은 것은 ㄱ, ㄷ입니다.\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "열두 학생의 순서쌍을 발문에 모두 제시하였다."
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "순서쌍을 직접 비교하였다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "12명의 순서쌍 자료를 최빈값, 조건부 비율, 조건부 평균, 구간 인원으로 다각 검증하는 문항",
    "primaryMethod": "12개 순서쌍을 조건별로 분류해 ㄱ, ㄷ만 옳음을 확인한다.",
    "decisiveStep": "옳은 보기: ㄱ, ㄷ",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [
      "COND_MULTI_FILTER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "FORMAT_CONVERT",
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
      "산점도",
      "직선 y=x",
      "대소 비교"
    ],
    "content": "어느 반 학생들의 국어 성적($x$축)과 사회 성적($y$축)을 나타낸 산점도에서 네 학생 $A, B, C, D$의 위치가 다음과 같다.<br>• $A$: $x$좌표가 가장 크고, 직선 $y=x$ 위에 있다.<br>• $B$: 직선 $y=x$보다 아래쪽에 있고, $C$보다 오른쪽에 있다.<br>• $C$: $x$좌표와 $y$좌표가 모두 가장 작다.<br>• $D$: 직선 $y=x$보다 위쪽에 있고, $B$보다 위쪽에 있다.<br>이에 대한 설명으로 옳은 것은? (4점) (그림에서 가로축은 $x$축, 세로축은 $y$축이고 직선은 $y=x$이다.)",
    "choices": [
      "$C$는 $B$보다 국어 성적이 높다.",
      "$B$는 사회 성적이 국어 성적보다 높다.",
      "$D$는 국어 성적이 사회 성적보다 높다.",
      "$A$는 국어 성적과 사회 성적이 서로 같다.",
      "$B$는 $D$보다 사회 성적이 높다."
    ],
    "answer": "④",
    "solution": "① $B$가 $C$보다 오른쪽에 있으므로 $B$의 국어 성적이 더 높습니다.\n② $B$는 직선 $y=x$보다 아래쪽에 있으므로 $y < x$, 즉 국어 성적이 사회 성적보다 높습니다.\n③ $D$는 직선 $y=x$보다 위쪽에 있으므로 $y > x$, 즉 사회 성적이 국어 성적보다 높습니다.\n④ $A$는 직선 $y=x$ 위에 있으므로 $x = y$, 즉 국어 성적과 사회 성적이 서로 같습니다. 따라서 옳습니다.\n⑤ $D$가 $B$보다 위쪽에 있으므로 $D$의 사회 성적이 더 높습니다.\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산점도에서 직선 y=x와 상대적 위치 조건을 해석해 옳은 설명을 찾는 문항",
    "primaryMethod": "직선 y=x 기준 위/아래와 상하좌우 위치를 해석해 A가 y=x 위임을 판별한다.",
    "decisiveStep": "A는 y=x 위 => 국어=사회",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q20-problem.svg",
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
      "원의 넓이",
      "서술형"
    ],
    "content": "[서·논술형 1] 넓이가 $169\\pi\\,\\mathrm{cm}^2$인 원 $O$에서 현 $\\overline{AB}$의 중점을 $M$이라 하고, 점 $M$을 지나며 $\\overline{AB}$에 수직인 직선이 원 $O$와 만나는 두 점 중 $M$에 가까운 점을 $C$라고 하자. $\\overline{CM} = 8\\,\\mathrm{cm}$일 때, $\\overline{AB}$의 길이를 구하고 그 과정을 서술하시오. (6점)",
    "choices": [],
    "answer": "$24\\,\\mathrm{cm}$",
    "solution": "원 $O$의 반지름의 길이를 $R\\,\\mathrm{cm}$라 하면 $\\pi R^2 = 169\\pi$이므로 $R = 13\\,\\mathrm{cm}$입니다.\n현 $AB$의 수직이등분선은 원의 중심 $O$를 지나므로 세 점 $O, M, C$는 한 직선 위에 있습니다.\n점 $C$가 원 위의 두 교점 중 $M$에 가까운 점이므로 점 $M$은 선분 $OC$ 위에 있고,\n$$\\overline{OM} = \\overline{OC} - \\overline{CM} = 13 - 8 = 5\\,\\mathrm{cm}$$\n직각삼각형 $OMA$에서 피타고라스 정리에 의해\n$$\\overline{AM} = \\sqrt{\\overline{OA}^2 - \\overline{OM}^2} = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\,\\mathrm{cm}$$\n따라서 $\\overline{AB} = 2\\overline{AM} = 24\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 넓이에서 반지름을 구한 뒤 현의 수직이등분선 성질로 현의 길이를 역산하는 서술형",
    "primaryMethod": "반지름 13cm에서 OM=13-8=5cm를 구하고 피타고라스 정리로 AM=12cm, AB=24cm를 도출한다.",
    "decisiveStep": "AB = 2√(13² - 5²) = 24",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES",
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q21-problem.svg",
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
    "points": 7,
    "score": 7,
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
    "category": "원의 성질 > 원주각과 할선",
    "tags": [
      "호의 길이",
      "중심각",
      "삼각형 외각",
      "서술형"
    ],
    "content": "[서·논술형 2] 반지름의 길이가 $15\\,\\mathrm{cm}$인 원 $O$에서 두 현 $AB$와 $CD$의 연장선의 교점을 $P$라 하자. (단, 네 점은 원 위에 $A$, $B$, $D$, $C$의 순서로 놓이며 점 $B$는 $\\overline{AP}$ 위에, 점 $D$는 $\\overline{CP}$ 위에 있다.) $\\overset{\\frown}{AB} = 10\\pi\\,\\mathrm{cm}$, $\\overset{\\frown}{CD} = 4\\pi\\,\\mathrm{cm}$, $\\overset{\\frown}{AC} = 11\\pi\\,\\mathrm{cm}$일 때, $\\angle APC$의 크기를 구하고 그 과정을 서술하시오. (7점)",
    "choices": [],
    "answer": "$36^\\circ$",
    "solution": "원 $O$의 둘레의 길이는 $2\\pi \\times 15 = 30\\pi\\,\\mathrm{cm}$입니다.\n나머지 호 $\\overset{\\frown}{BD}$의 길이는 $30\\pi - (10\\pi + 4\\pi + 11\\pi) = 5\\pi\\,\\mathrm{cm}$입니다.\n호 $\\overset{\\frown}{AC}$에 대한 중심각의 크기는 $360^\\circ \\times \\dfrac{11\\pi}{30\\pi} = 132^\\circ$이고, 호 $\\overset{\\frown}{BD}$에 대한 중심각의 크기는 $360^\\circ \\times \\dfrac{5\\pi}{30\\pi} = 60^\\circ$입니다.\n보조선 $\\overline{AD}$를 그으면 호 $\\overset{\\frown}{AC}$에 대한 원주각 $\\angle ADC = \\dfrac{132^\\circ}{2} = 66^\\circ$이고, 호 $\\overset{\\frown}{BD}$에 대한 원주각 $\\angle BAD = \\dfrac{60^\\circ}{2} = 30^\\circ$입니다.\n$\\triangle APD$에서 $\\angle ADC$는 한 외각이므로 $\\angle APC = \\angle ADC - \\angle BAD = 66^\\circ - 30^\\circ = 36^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_연향중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 호의 길이에서 남은 호를 구하고 중심각과 원주각, 삼각형 외각으로 교각을 구하는 고난도 서술형",
    "primaryMethod": "원둘레 30π에서 호 BD=5π를 구해 두 원주각 66°, 30°의 차로 ∠APC=36°를 도출한다.",
    "decisiveStep": "∠APC = 66° - 30° = 36°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPOSITE",
    "hold": false,
    "sourceVariationType": "STRUCTURE_REVERSE",
    "image": "assets/images/25_연향중_2학기_기말_중3_유사2/q22-problem.svg",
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
      "일차변환",
      "평균",
      "분산",
      "제곱의 합",
      "서술형"
    ],
    "content": "[서·논술형 3] $4$개의 수 $-2a+5,\\ -2b+5,\\ -2c+5,\\ -2d+5$의 평균이 $-3$이고 분산이 $12$일 때, $a^2 + b^2 + c^2 + d^2$의 값을 구하고 그 과정을 서술하시오. (7점)",
    "choices": [],
    "answer": "$76$",
    "solution": "네 수 $a, b, c, d$의 평균을 $m$이라 하면 $-2a+5, -2b+5, -2c+5, -2d+5$의 평균은 $-2m + 5$이므로\n$$-2m + 5 = -3 \\implies -2m = -8 \\implies m = 4$$\n따라서 $a + b + c + d = 4 \\times 4 = 16$입니다.\n각 변량에 $-2$를 곱하고 $5$를 더하면 분산은 $(-2)^2 = 4$배가 되므로, $a, b, c, d$의 분산은 $\\dfrac{12}{4} = 3$입니다.\n따라서 $a, b, c, d$의 편차의 제곱의 합은 $4 \\times 3 = 12$입니다.\n$$(a-4)^2 + (b-4)^2 + (c-4)^2 + (d-4)^2 = 12$$\n이를 전개하면 $a^2+b^2+c^2+d^2 - 8(a+b+c+d) + 64 = 12$이므로\n$$a^2+b^2+c^2+d^2 = 12 + 8 \\times 16 - 64 = 76$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 계수를 포함한 일차변환 자료의 평균과 분산에서 원 자료의 제곱합을 구하는 고난도 서술형",
    "primaryMethod": "m=4(합 16)와 원 분산 3(편차제곱합 12)을 구해 전개식에서 a²+b²+c²+d²=76을 도출한다.",
    "decisiveStep": "12 + 128 - 64 = 76",
    "crossConceptKeys": [
      "CC_STATISTICS",
      "CC_ALGEBRA"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPOSITE",
    "hold": false,
    "sourceVariationType": "NUMERIC_EVOLVE",
    "rpmPrimaryRecordId": "M3-RPM-084",
    "problemTypeKey": null,
    "templateKey": null
  }
];
