window.examTitle = "22_신흥중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2022 신흥중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "22_신흥중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/22_신흥중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100,
  "ans_seq": [
    2,
    4,
    1,
    2,
    1,
    1,
    3,
    2,
    5,
    5,
    3,
    5,
    4,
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
      "피타고라스 정리",
      "지름"
    ],
    "content": "원 모양의 쟁반 위에 길이가 $12\\,\\mathrm{cm}$인 젓가락의 양 끝이 쟁반의 가장자리 위에 놓여 있다. 쟁반의 중심에서 젓가락의 중점까지의 거리가 $2\\sqrt{7}\\,\\mathrm{cm}$일 때, 이 쟁반의 지름의 길이는? (단, 젓가락의 두께는 무시한다.) [4점]",
    "choices": [
      "$8\\,\\mathrm{cm}$",
      "$16\\,\\mathrm{cm}$",
      "$18\\,\\mathrm{cm}$",
      "$20\\,\\mathrm{cm}$",
      "$2\\sqrt{105}\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "원의 중심에서 현의 중점을 이은 선분은 현과 수직이므로, 젓가락 길이의 절반은 $\\dfrac{12}{2} = 6\\,\\mathrm{cm}$입니다.\n쟁반의 반지름의 길이를 $r\\,\\mathrm{cm}$라 하면 직각삼각형에서 피타고라스 정리에 의해\n$$r^2 = 6^2 + (2\\sqrt{7})^2 = 36 + 28 = 64$$\n이므로 $r = 8$입니다.\n따라서 구하는 쟁반의 지름의 길이는 $2 \\times 8 = 16\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 길이와 중심까지의 거리가 주어졌을 때 지름을 역산하는 문항",
    "primaryMethod": "현의 절반 6과 거리 2√7로 반지름 8을 구한 뒤 2배하여 지름 16을 구한다.",
    "decisiveStep": "r² = 6² + (2√7)² = 64 => 지름 = 16",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_01"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q01-problem.svg",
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
      "현의 길이",
      "직각삼각형의 합동"
    ],
    "content": "그림과 같이 원 $O$의 중심에서 두 현 $\\overline{AB}, \\overline{CD}$에 내린 수선의 발을 각각 $M, N$이라 할 때, 다음은 $\\overline{OM} = \\overline{ON}$이면 $\\overline{AB} = \\overline{CD}$임을 설명하는 과정이다. 각 단계에 대한 설명으로 옳지 않은 것은? [4점]<br>$\\triangle OAM$과 $\\triangle OCN$에서<br>$\\angle OMA = \\angle ONC = 90^\\circ$, $\\overline{OA} = \\overline{OC}$, $\\overline{OM} = \\overline{ON}$<br>이므로 $\\triangle OAM \\equiv \\triangle OCN$이다. 따라서 $\\overline{AM} = \\overline{CN}$이고, $\\overline{AB} = 2\\overline{AM}$, $\\overline{CD} = 2\\overline{CN}$이므로 $\\overline{AB} = \\overline{CD}$이다.",
    "choices": [
      "$\\overline{OA}$와 $\\overline{OC}$는 원 $O$의 반지름이므로 길이가 같다.",
      "중심 $O$에서 현에 내린 수선은 그 현을 이등분하므로 $\\overline{AB} = 2\\overline{AM}$이다.",
      "$\\triangle OAM$과 $\\triangle OCN$에서 대응변 $\\overline{AM}$과 $\\overline{CN}$의 길이가 같다.",
      "합동 조건은 ASA 합동이다.",
      "두 현이 중심으로부터 같은 거리에 있으면 두 현의 길이는 같다."
    ],
    "answer": "④",
    "solution": "두 직각삼각형 $\\triangle OAM$과 $\\triangle OCN$에서 빗변인 반지름 $\\overline{OA} = \\overline{OC}$이고, 다른 한 변 $\\overline{OM} = \\overline{ON}$이므로 합동 조건은 RHS 합동입니다.\n따라서 ASA 합동이라는 설명은 옳지 않습니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심에서 같은 거리에 있는 두 현의 길이가 같음을 RHS 합동으로 증명하는 역방향 판별 문항",
    "primaryMethod": "직각삼각형의 빗변(반지름)과 한 변(OM=ON)이 같으므로 RHS 합동임을 확인한다.",
    "decisiveStep": "OA=OC, OM=ON, 직각 => RHS 합동",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_02"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q02-problem.svg",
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
      "현의 길이",
      "이등변삼각형"
    ],
    "content": "그림과 같이 원 $O$의 중심에서 두 현 $\\overline{AB}, \\overline{AC}$에 내린 수선의 발을 각각 $M, N$이라 하자. $\\overline{OM} = \\overline{ON}$이고 점 $C$에서의 외각 $\\angle ACD = 113^\\circ$일 때, $\\angle A$의 크기는? (단, 점 $D$는 $\\overline{BC}$의 연장선 위의 점이다.) [4점]",
    "choices": [
      "$46^\\circ$",
      "$52^\\circ$",
      "$67^\\circ$",
      "$92^\\circ$",
      "$134^\\circ$"
    ],
    "answer": "①",
    "solution": "외각 $\\angle ACD = 113^\\circ$이므로 내각 $\\angle ACB = 180^\\circ - 113^\\circ = 67^\\circ$입니다.\n원 $O$의 중심에서 두 현 $\\overline{AB}, \\overline{AC}$에 이르는 거리가 같으므로 $\\overline{AB} = \\overline{AC}$입니다.\n따라서 $\\triangle ABC$는 $\\overline{AB} = \\overline{AC}$인 이등변삼각형이므로 $\\angle ABC = \\angle ACB = 67^\\circ$입니다.\n그러므로 $\\angle A = 180^\\circ - (67^\\circ + 67^\\circ) = 46^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등변삼각형의 한 외각이 주어졌을 때 꼭지각 ∠A를 역산하는 문항",
    "primaryMethod": "외각 113°에서 밑각 67°를 구하고 이등변삼각형 성질로 ∠A=46°를 구한다.",
    "decisiveStep": "∠ACB = 67° => ∠A = 180° - 134° = 46°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_03"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-068",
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
      "현의 길이",
      "피타고라스 정리"
    ],
    "content": "그림의 원 $O$에서 $\\overline{OM} \\perp \\overline{AB}$, $\\overline{ON} \\perp \\overline{CD}$이고 $\\overline{OM} = \\overline{ON} = 6\\,\\mathrm{cm}$이다. $\\overline{OA} = 10\\,\\mathrm{cm}$일 때, $\\triangle OCD$의 둘레의 길이는? [4점]",
    "choices": [
      "$32\\,\\mathrm{cm}$",
      "$36\\,\\mathrm{cm}$",
      "$40\\,\\mathrm{cm}$",
      "$44\\,\\mathrm{cm}$",
      "$48\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $OAM$에서 $\\overline{OA} = 10\\,\\mathrm{cm}$, $\\overline{OM} = 6\\,\\mathrm{cm}$이므로\n$$\\overline{AM} = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\,\\mathrm{cm}$$\n입니다.\n중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{AB} = 2\\overline{AM} = 16\\,\\mathrm{cm}$입니다.\n또한 $\\overline{OM} = \\overline{ON}$이므로 $\\overline{CD} = \\overline{AB} = 16\\,\\mathrm{cm}$입니다.\n$\\overline{OC} = \\overline{OD} = \\overline{OA} = 10\\,\\mathrm{cm}$이므로 $\\triangle OCD$의 둘레의 길이는 $10 + 10 + 16 = 36\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 대신 △OCD의 둘레 길이를 구하도록 요구 대상을 전환한 문항",
    "primaryMethod": "피타고라스 정리로 AM=8을 구해 CD=16을 얻고 반지름 10과 합해 둘레 36을 구한다.",
    "decisiveStep": "AM = 8 => CD = 16 => 둘레 = 10+10+16 = 36",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_04"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "content": "그림과 같이 원 $O$는 $\\triangle ABC$의 내접원이고 세 점 $P, Q, R$는 각각 변 $AB, BC, CA$ 위의 접점이다. $\\triangle ABC$의 둘레의 길이가 $48\\,\\mathrm{cm}$이고 $\\overline{AB} = 15\\,\\mathrm{cm}$, $\\overline{BC} = 17\\,\\mathrm{cm}$일 때, $\\overline{AP}$의 길이는? [3점]",
    "choices": [
      "$7\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$",
      "$9\\,\\mathrm{cm}$",
      "$10\\,\\mathrm{cm}$",
      "$11\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "$\\triangle ABC$의 둘레의 길이가 $48\\,\\mathrm{cm}$이므로 $\\overline{CA} = 48 - 15 - 17 = 16\\,\\mathrm{cm}$입니다.\n$\\overline{AP} = \\overline{AR} = x\\,\\mathrm{cm}$라 하면 $\\overline{BP} = \\overline{BQ} = (15 - x)\\,\\mathrm{cm}$, $\\overline{CR} = \\overline{CQ} = (16 - x)\\,\\mathrm{cm}$입니다.\n$\\overline{BC} = \\overline{BQ} + \\overline{CQ}$이므로\n$$(15 - x) + (16 - x) = 17 \\implies 31 - 2x = 17 \\implies 2x = 14$$\n따라서 $x = 7$이므로 $\\overline{AP} = 7\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 둘레와 두 변의 길이가 주어졌을 때 꼭짓점에서의 접선 길이를 역산하는 기본 문항",
    "primaryMethod": "CA=16을 구하고 접선 길이 x로 BC=(15-x)+(16-x)=17 식을 세워 x=7을 구한다.",
    "decisiveStep": "31 - 2x = 17 => x = 7",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_05"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q05-problem.svg",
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "원의 접선",
      "부채꼴의 넓이",
      "특수각의 삼각비"
    ],
    "content": "그림과 같이 반지름의 길이가 $6\\,\\mathrm{cm}$인 원 $O$ 밖의 한 점 $P$에서 원 $O$에 그은 두 접선의 접점을 각각 $A, B$라 하자. $\\angle APB = 120^\\circ$일 때, 사각형 $OAPB$의 넓이에서 부채꼴 $OAB$의 넓이를 뺀 부분의 넓이는? [4점]",
    "choices": [
      "$(12\\sqrt{3} - 6\\pi)\\,\\mathrm{cm}^2$",
      "$(24\\sqrt{3}-12\\pi)\\,\\mathrm{cm}^2$",
      "$(12\\sqrt{3}-5\\pi)\\,\\mathrm{cm}^2$",
      "$(12\\sqrt{3}-4\\pi)\\,\\mathrm{cm}^2$",
      "$(18\\sqrt{3}-6\\pi)\\,\\mathrm{cm}^2$"
    ],
    "answer": "①",
    "solution": "$\\overline{OA} \\perp \\overline{PA}$, $\\overline{OB} \\perp \\overline{PB}$이고 $\\angle APB = 120^\\circ$이므로 $\\angle APO = 60^\\circ$, $\\angle AOB = 360^\\circ - 90^\\circ - 90^\\circ - 120^\\circ = 60^\\circ$입니다.\n직각삼각형 $AOP$에서 $\\overline{OA} = 6\\,\\mathrm{cm}$이므로\n$$\\overline{PA} = \\dfrac{\\overline{OA}}{\\tan 60^\\circ} = \\dfrac{6}{\\sqrt{3}} = 2\\sqrt{3}\\,\\mathrm{cm}$$\n입니다.\n사각형 $OAPB$의 넓이는 $2 \\times \\left(\\dfrac{1}{2} \\times 6 \\times 2\\sqrt{3}\\right) = 12\\sqrt{3}\\,\\mathrm{cm}^2$이고, 부채꼴 $OAB$의 넓이는 $\\pi \\times 6^2 \\times \\dfrac{60^\\circ}{360^\\circ} = 6\\pi\\,\\mathrm{cm}^2$입니다.\n따라서 구하는 구하는 부분의 넓이는 $(12\\sqrt{3} - 6\\pi)\\,\\mathrm{cm}^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 120°로 변환하고 사각형에서 부채꼴을 뺀 여집합 넓이를 구하는 문항",
    "primaryMethod": "∠APO=60°에서 PA=2√3을 구하고 사각형 OAPB 넓이에서 중심각 60° 부채꼴 넓이를 뺀다.",
    "decisiveStep": "사각형 12√3 - 부채꼴 6π = 12√3 - 6π",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_06"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-073",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
      "원의 외접",
      "정사각형",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 정사각형 안에 크기가 같은 큰 원 4개와 반지름의 길이가 $2(\\sqrt{2} - 1)\\,\\mathrm{cm}$인 작은 원 1개가 서로 접하며 꼭 맞게 들어 있다. 이때 바깥쪽 정사각형의 넓이는? [5점]",
    "choices": [
      "$16\\,\\mathrm{cm}^2$",
      "$32\\,\\mathrm{cm}^2$",
      "$64\\,\\mathrm{cm}^2$",
      "$96\\,\\mathrm{cm}^2$",
      "$128\\,\\mathrm{cm}^2$"
    ],
    "answer": "③",
    "solution": "큰 원 1개의 반지름의 길이를 $R\\,\\mathrm{cm}$라 하면, 큰 원 4개의 중심을 이어 만든 사각형은 한 변의 길이가 $2R\\,\\mathrm{cm}$인 정사각형입니다.\n이 정사각형의 대각선의 길이는 $2\\sqrt{2}R\\,\\mathrm{cm}$이므로, 큰 원의 중심에서 가운데 작은 원의 중심까지의 거리는 $\\sqrt{2}R\\,\\mathrm{cm}$입니다.\n한편 큰 원과 작은 원이 외접하므로 중심 사이의 거리는 $R + 2(\\sqrt{2} - 1)\\,\\mathrm{cm}$와 같습니다.\n$$\\sqrt{2}R = R + 2(\\sqrt{2} - 1) \\implies (\\sqrt{2} - 1)R = 2(\\sqrt{2} - 1)$$\n이므로 $R = 2$입니다.\n바깥쪽 정사각형의 한 변의 길이는 $4R = 8\\,\\mathrm{cm}$이므로 넓이는 $8^2 = 64\\,\\mathrm{cm}^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가운데 작은 원의 반지름이 주어졌을 때 큰 원의 반지름과 바깥 정사각형 넓이를 역산하는 고난도 문항",
    "primaryMethod": "큰 원 중심 사각형의 반대각선 √2R과 중심거리 R+r을 등치시켜 R=2를 구한 뒤 정사각형 넓이 64를 구한다.",
    "decisiveStep": "(√2-1)R = 2(√2-1) => R=2 => 한 변 8 => 넓이 64",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_07"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
      "원주각"
    ],
    "content": "그림에서 네 점 $A, B, C, D$는 이 순서로 원 위에 있고 $\\overline{AC}$는 원 $O$의 지름이고, $\\angle DBC = 32^\\circ$일 때, $\\angle ACD$의 크기는? [4점]",
    "choices": [
      "$48^\\circ$",
      "$58^\\circ$",
      "$62^\\circ$",
      "$64^\\circ$",
      "$68^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\angle DAC$와 $\\angle DBC$는 모두 호 $\\overset{\\frown}{DC}$에 대한 원주각이므로 $\\angle DAC = \\angle DBC = 32^\\circ$입니다.\n한편 $\\overline{AC}$가 원 $O$의 지름이므로 $\\angle ADC = 90^\\circ$입니다.\n따라서 직각삼각형 $ADC$에서\n$$\\angle ACD = 90^\\circ - 32^\\circ = 58^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름에 대한 원주각 90°와 같은 호의 원주각 성질을 역방향으로 적용하는 문항",
    "primaryMethod": "같은 호 DC의 원주각 ∠DAC=32°와 지름의 원주각 ∠ADC=90°로 ∠ACD=58°를 구한다.",
    "decisiveStep": "∠DAC = 32°, ∠ADC = 90° => ∠ACD = 58°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_08"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-076",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "원주각의 성질",
      "네 점이 한 원 위에 있을 조건"
    ],
    "content": "두 조명 $A$, $B$와 무대 중앙 $O$에 대하여 $OA=OB$, $\\angle AOB=90^\\circ$이다. 다섯 학생은 모두 직선 $AB$를 기준으로 $O$와 같은 쪽에 있다. 그림은 학생들의 위치를 나타낸 개략도이다.<br>민수($M$), 수진($S$), 지훈($J$), 예린($Y$), 태호($T$)가 두 조명을 바라본 각은 차례로 $45^\\circ$, $45^\\circ$, $52^\\circ$, $38^\\circ$, $45^\\circ$이다. 다음 설명 중 옳지 않은 것은? [4점]",
    "choices": [
      "수진이는 민수와 지점 $O$로부터 같은 거리에 있다.",
      "지훈이는 민수와 태호를 지나는 원 $O$의 내부에 있다.",
      "예린이는 수진이보다 지점 $O$로부터 더 멀리 떨어져 있다.",
      "수진이의 위치에서 두 조명 $A, B$를 바라본 각의 크기는 $45^\\circ$이다.",
      "지훈이는 민수보다 지점 $O$로부터 더 멀리 떨어져 있다."
    ],
    "answer": "⑤",
    "solution": "지점 $O$를 중심으로 하고 민수와 태호를 지나는 원 $O$를 생각하면, $\\angle AOB = 90^\\circ$이므로 호 $\\overset{\\frown}{AB}$에 대한 원주각의 크기는 $\\dfrac{90^\\circ}{2} = 45^\\circ$입니다.\n그림에서 수진이의 시야각은 $45^\\circ$이므로 수진이는 원 $O$ 위에 있어 민수, 태호와 $O$로부터 같은 거리에 있습니다.\n지훈이의 시야각은 $52^\\circ > 45^\\circ$이므로 원 $O$의 내부에 있고, 따라서 민수보다 지점 $O$에 더 가깝습니다.\n예린이의 시야각은 $38^\\circ < 45^\\circ$이므로 원 $O$의 외부에 있어 수진이보다 $O$에서 더 멉니다.\n따라서 옳지 않은 설명은 '지훈이는 민수보다 지점 $O$로부터 더 멀리 떨어져 있다.'입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무대 시야각 맥락에서 원주각 크기로 원 내부/위/외부 위치를 판별하는 고난도 문항",
    "primaryMethod": "중심각 90°의 절반인 45°를 기준으로 시야각이 크면 원 내부(가까움), 작으면 원 외부(멀어짐)임을 판별한다.",
    "decisiveStep": "원주각 45° 기준: 지훈(52°)은 원 내부 -> 더 가까움",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_09"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "원주각",
      "삼각형의 외각"
    ],
    "content": "그림과 같이 원 위의 네 점 $A, B, C, D$에 대하여 두 직선 $AB, CD$의 교점을 $P$, 두 현 $AD, BC$의 교점을 $Q$라 하자. 세 점 $P,A,B$와 세 점 $P,C,D$는 각각 이 순서로 한 직선 위에 있다. $\\angle P = 28^\\circ$, $\\angle CDA = 24^\\circ$일 때, $\\angle BQD$의 크기는? [4점]",
    "choices": [
      "$28^\\circ$",
      "$48^\\circ$",
      "$52^\\circ$",
      "$68^\\circ$",
      "$76^\\circ$"
    ],
    "answer": "⑤",
    "solution": "호 $\\overset{\\frown}{AC}$에 대한 원주각의 크기는 같으므로 $\\angle CBA = \\angle CDA = 24^\\circ$입니다.\n$\\triangle PBC$에서 점 $D$는 선분 $PC$의 연장선 위에 있으므로 외각의 성질에 의해\n$$\\angle BCD = \\angle P + \\angle PBC = 28^\\circ + 24^\\circ = 52^\\circ$$\n입니다.\n이제 $\\triangle QCD$에서 $\\angle BQD$는 한 외각이므로\n$$\\angle BQD = \\angle QDC + \\angle QCD = 24^\\circ + 52^\\circ = 76^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각과 삼각형의 외각 성질만을 연쇄 적용해 교각 ∠BQD를 구하는 2015 개정 교육과정 준수 고난도 문항",
    "primaryMethod": "같은 호 원주각 ∠CBA=24°를 구하고 △PBC와 △QCD의 외각 성질을 차례로 적용한다.",
    "decisiveStep": "∠BCD = 28°+24° = 52° => ∠BQD = 24°+52° = 76°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_10"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q10-problem.svg",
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
      "원주 전체의 중심각"
    ],
    "content": "그림과 같이 원에 내접하는 사각형 $ABCD$에서 $\\overset{\\frown}{AB} = \\overset{\\frown}{BC} = \\overset{\\frown}{CD}$이고 $\\angle ABD = 54^\\circ$일 때, $\\angle DAC$의 크기는? [4점]",
    "choices": [
      "$36^\\circ$",
      "$38^\\circ$",
      "$42^\\circ$",
      "$44^\\circ$",
      "$48^\\circ$"
    ],
    "answer": "③",
    "solution": "$\\angle ABD = 54^\\circ$는 호 $\\overset{\\frown}{AD}$에 대한 원주각이므로 호 $\\overset{\\frown}{AD}$에 대한 중심각의 크기는 $2 \\times 54^\\circ = 108^\\circ$입니다.\n원 전체의 중심각의 크기는 $360^\\circ$이므로\n$$\\overset{\\frown}{AB} + \\overset{\\frown}{BC} + \\overset{\\frown}{CD} \\text{에 대한 중심각의 합} = 360^\\circ - 108^\\circ = 252^\\circ$$\n입니다.\n세 호의 길이가 모두 같으므로 호 $\\overset{\\frown}{CD}$에 대한 중심각의 크기는 $\\dfrac{252^\\circ}{3} = 84^\\circ$입니다.\n따라서 호 $\\overset{\\frown}{CD}$에 대한 원주각인 $\\angle DAC$의 크기는 $\\dfrac{84^\\circ}{2} = 42^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 호의 개수를 3개로 확장하고 나머지 호의 원주각을 구하도록 변형한 문항",
    "primaryMethod": "∠ABD=54°로 호 AD 중심각 108°를 구하고, 나머지 252°를 3등분해 호 CD 원주각 42°를 구한다.",
    "decisiveStep": "호 AD=108° => 호 CD=84° => ∠DAC=42°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_11"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q11-problem.svg",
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
      "네 점이 한 원 위에 있을 조건"
    ],
    "content": "예각삼각형 $ABC$의 세 꼭짓점 $A, B, C$에서 대변에 내린 수선의 발을 각각 $D, E, F$라 하고 세 수선의 교점을 $H$라 하자. 다음 중 표시된 네 점이 항상 한 원 위에 있는 것은? [4점]",
    "choices": [
      "$F, D, C, E$",
      "$A, E, F, D$",
      "$B, H, D, C$",
      "$C, H, F, A$",
      "$B, D, H, F$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{CF} \\perp \\overline{AB}$이고 $\\overline{AD} \\perp \\overline{BC}$이므로 $\\angle BFH = 90^\\circ$, $\\angle BDH = 90^\\circ$입니다.\n따라서 사각형 $BDHF$에서 마주 보는 두 내각의 합이\n$$\\angle BFH + \\angle BDH = 90^\\circ + 90^\\circ = 180^\\circ$$\n이므로 사각형 $BDHF$는 항상 원에 내접합니다.\n③은 $B,D,C$가, ④는 $C,H,F$가 한 직선 위에 있습니다. ①과 ②에서 세 점 $D,E,F$를 지나는 원은 일반적으로 $A$나 $C$를 지나지 않습니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수심 도형에서 원에 내접하지 않는 것 대신 내접하는 사각형을 찾도록 질문 방향을 전환한 문항",
    "primaryMethod": "수선의 발에서 직각이 두 개 마주 보는 사각형 BDHF(∠BFH+∠BDH=180°)를 찾는다.",
    "decisiveStep": "∠BFH = ∠BDH = 90° => 합 180° => □BDHF 내접",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_12"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-078",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "원에 내접하는 사각형",
      "접선과 현이 이루는 각"
    ],
    "content": "그림에서 사각형 $ABCD$는 원에 내접하고 직선 $BE$는 원의 접선이고 점 $B$는 접점이다. $\\angle DAB = 112^\\circ$, $\\angle CBE = 58^\\circ$일 때, $\\angle DBC$의 크기는? [4점]",
    "choices": [
      "$78^\\circ$",
      "$68^\\circ$",
      "$58^\\circ$",
      "$54^\\circ$",
      "$44^\\circ$"
    ],
    "answer": "④",
    "solution": "사각형 $ABCD$가 원에 내접하므로 마주 보는 내각의 합은 $180^\\circ$입니다.\n따라서 $\\angle DCB = 180^\\circ - 112^\\circ = 68^\\circ$입니다.\n한편 접선 $BE$와 현 $BC$가 이루는 각의 크기는 그 각의 내부에 있는 호 $\\overset{\\frown}{BC}$에 대한 원주각의 크기와 같으므로\n$$\\angle BDC = \\angle CBE = 58^\\circ$$\n입니다.\n그러므로 $\\triangle DBC$에서 $\\angle DBC = 180^\\circ - (68^\\circ + 58^\\circ) = 54^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 현이 이루는 각 ∠CBE가 주어졌을 때 내부 삼각형의 각 ∠DBC를 역산하는 문항",
    "primaryMethod": "내접 사각형 대각 합으로 ∠DCB=68°, 접선-현 각으로 ∠BDC=58°를 구해 ∠DBC=54°를 얻는다.",
    "decisiveStep": "∠DCB=68°, ∠BDC=58° => ∠DBC=54°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_13"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "원에 내접하는 다각형",
      "원주각과 중심각"
    ],
    "content": "그림과 같이 오각형 $ABCDE$가 원 $O$에 내접하고 $\\angle BAE + \\angle CDE = 226^\\circ$일 때, $\\angle BOC$의 크기는? [4점]",
    "choices": [
      "$46^\\circ$",
      "$64^\\circ$",
      "$92^\\circ$",
      "$106^\\circ$",
      "$134^\\circ$"
    ],
    "answer": "③",
    "solution": "오각형 $ABCDE$에서 $\\angle BAE$는 점 $A$를 포함하지 않는 호 $\\overset{\\frown}{BCDE}$에 대한 원주각이므로 호 $\\overset{\\frown}{BC} + \\overset{\\frown}{CD} + \\overset{\\frown}{DE}$에 대한 중심각의 크기는 $2\\angle BAE$입니다.\n마찬가지로 $\\angle CDE$는 점 $D$를 포함하지 않는 호 $\\overset{\\frown}{CBAE}$에 대한 원주각이므로 호 $\\overset{\\frown}{CB} + \\overset{\\frown}{BA} + \\overset{\\frown}{AE}$에 대한 중심각의 크기는 $2\\angle CDE$입니다.\n두 식을 더하면 원 전체의 중심각 $360^\\circ$에 호 $\\overset{\\frown}{BC}$의 중심각 $\\angle BOC$가 한 번 더 더해지므로\n$$360^\\circ + \\angle BOC = 2(\\angle BAE + \\angle CDE) = 2 \\times 226^\\circ = 452^\\circ$$\n입니다. 따라서 $\\angle BOC = 452^\\circ - 360^\\circ = 92^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 내각의 합이 주어졌을 때 겹치는 호 BC의 중심각 ∠BOC를 역산하는 고난도 문항",
    "primaryMethod": "두 원주각의 2배 합이 360°+∠BOC임을 이용해 ∠BOC=92°를 역산한다.",
    "decisiveStep": "360° + ∠BOC = 2 × 226° = 452° => ∠BOC = 92°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_14"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "접선과 현이 이루는 각",
      "지름에 대한 원주각"
    ],
    "content": "그림과 같이 점 $B$는 원 위에 있고 원 $O$의 중심을 지나는 할선 $AB$가 원과 만나는 점 중 $A$에 가까운 점을 $C$라 하고, 점 $A$에서 원 $O$에 그은 접선의 접점을 $T$라 하자. $\\angle BAT = 36^\\circ$일 때, 직선 $AT$의 $T$ 너머 연장선 위의 점 $D$에 대하여 $\\angle BTD$의 크기는? [4점]",
    "choices": [
      "$27^\\circ$",
      "$54^\\circ$",
      "$60^\\circ$",
      "$63^\\circ$",
      "$117^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\overline{CB}$는 원 $O$의 지름이므로 $\\angle CTB = 90^\\circ$입니다.\n$\\angle ATC = \\alpha$라 하면 접선과 현이 이루는 각의 성질에 의해 $\\angle CBT = \\angle ATC = \\alpha$입니다.\n점 $C$가 선분 $AB$ 위에 있으므로 $\\angle ABT = \\alpha$이고, $\\angle ATB = 90^\\circ + \\alpha$입니다.\n$\\triangle ABT$의 세 내각의 합에서\n$$36^\\circ + \\alpha + (90^\\circ + \\alpha) = 180^\\circ \\implies 2\\alpha = 54^\\circ \\implies \\alpha = 27^\\circ$$\n입니다. 따라서 $\\angle ATB = 90^\\circ + 27^\\circ = 117^\\circ$이므로 구하는 각 $\\angle BTD = 180^\\circ - 117^\\circ = 63^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠BAT가 주어졌을 때 접선과 현이 이루는 각 ∠BTD를 역산하는 문항",
    "primaryMethod": "지름 원주각 90°와 접선-현 각 α를 미지수로 두어 △ABT 내각 합으로 α=27°를 구한 뒤 ∠BTD=63°를 구한다.",
    "decisiveStep": "36° + α + (90° + α) = 180° => α=27° => ∠BTD=63°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_15"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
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
      "삼각형의 합동",
      "서술형"
    ],
    "content": "[서술형 1]<br>(1) 다음 순서대로 원 $O$에 그림을 그리시오. [3점]<br>① 중심이 $O$인 원에 지름이 아닌 현 $AB$를 그린다.<br>② 현 $AB$의 중점 $M$을 잡고, 선분 $OM$을 그린다.<br>③ 두 반지름 $OA, OB$를 그린다.<br>(2) 위에서 그린 그림을 이용하여 원의 중심 $O$와 현 $AB$의 중점 $M$을 이은 선분 $OM$이 현 $AB$에 수직($\\overline{OM} \\perp \\overline{AB}$)임을 삼각형의 합동 조건을 밝혀 설명하시오. [4점]",
    "choices": [],
    "answer": "작도 및 $\\triangle OAM \\equiv \\triangle OBM$ (SSS 합동)이므로 $\\angle OMA = \\angle OMB = 90^\\circ$, 따라서 $\\overline{OM} \\perp \\overline{AB}$",
    "solution": "(1) 원 $O$ 위에 지름이 아닌 현 $AB$와 그 중점 $M$을 잡고 세 선분 $OM, OA, OB$를 그립니다.\n(2) $\\triangle OAM$과 $\\triangle OBM$에서\n$\\overline{OA} = \\overline{OB}$ (원 $O$의 반지름),\n$\\overline{AM} = \\overline{BM}$ (점 $M$이 현 $AB$의 중점),\n$\\overline{OM}$은 공통입니다.\n따라서 대응하는 세 변의 길이가 각각 같으므로 $\\triangle OAM \\equiv \\triangle OBM$ (SSS 합동)입니다.\n합동인 두 삼각형의 대응각의 크기는 같으므로 $\\angle OMA = \\angle OMB$이고, $\\angle OMA + \\angle OMB = 180^\\circ$이므로 $\\angle OMA = \\angle OMB = 90^\\circ$입니다.\n따라서 $\\overline{OM} \\perp \\overline{AB}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선에서 이등분을 보이는 원본의 역으로, 중점 연결에서 수직임을 SSS 합동으로 증명하는 서술형 문항",
    "primaryMethod": "반지름(OA=OB), 중점(AM=BM), 공통변(OM)으로 SSS 합동을 보이고 평각의 절반 90°를 도출한다.",
    "decisiveStep": "SSS 합동 => ∠OMA=∠OMB=90°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_16"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q16-problem.svg",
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
    "points": 4,
    "score": 4,
    "questionType": "서술형",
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
      "원의 중심 찾기",
      "서술형"
    ],
    "content": "[서술형 2] 깨진 원 모양 접시의 테두리(호) 일부분만 남아 있을 때, 두 개의 현을 이용하여 원래 접시의 중심을 찾는 방법을 서술하시오. [4점]",
    "choices": [],
    "answer": "남아 있는 호 위에 세 점을 잡아 평행하지 않은 두 현을 긋고, 두 현의 수직이등분선의 교점을 원의 중심으로 정한다.",
    "solution": "남아 있는 접시의 호 위에 서로 다른 세 점 $A, B, C$를 잡아 두 현 $\\overline{AB}, \\overline{BC}$를 그립니다.\n원의 중심은 모든 현의 수직이등분선 위에 있으므로 $\\overline{AB}$와 $\\overline{BC}$의 수직이등분선을 각각 작도합니다.\n두 현 $\\overline{AB}$와 $\\overline{BC}$는 한 점 $B$를 공유하여 평행하지 않으므로 두 수직이등분선은 반드시 한 점에서 만나며, 이 교점이 원래 접시의 중심입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 원의 중심 찾기 맥락을 깨진 원형 접시 호로 실생활화한 서술형 문항",
    "primaryMethod": "호 위의 세 점으로 두 현을 만들고 각 수직이등분선의 교점이 원의 중심임을 서술한다.",
    "decisiveStep": "세 점 -> 두 현 -> 수직이등분선 교점 = 중심",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_17"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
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
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서술형 3] 다음 그림과 같이 반지름의 길이가 $10\\,\\mathrm{cm}$인 원 $O$에서 현 $AB$의 중점 $M$을 지나고 현 $AB$에 수직인 반직선 $OM$이 원과 만나는 점을 $C$라 하자. $\\overline{MC} = 4\\,\\mathrm{cm}$일 때, 현 $AB$의 길이를 구하는 풀이 과정과 답을 쓰시오. (단, 답을 쓸 때 반드시 단위를 쓰시오.) [4점]",
    "choices": [],
    "answer": "$16\\,\\mathrm{cm}$",
    "solution": "반지름 $\\overline{OC} = 10\\,\\mathrm{cm}$이고 $\\overline{MC} = 4\\,\\mathrm{cm}$이므로 중심 $O$에서 현 $AB$까지의 거리는\n$$\\overline{OM} = 10 - 4 = 6\\,\\mathrm{cm}$$\n입니다.\n직각삼각형 $OAM$에서 $\\overline{OA} = 10\\,\\mathrm{cm}$이므로\n$$\\overline{AM} = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\,\\mathrm{cm}$$\n입니다.\n중심에서 현에 내린 수선은 현을 이등분하므로 구하는 현 $AB$의 길이는 $2 \\times 8 = 16\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 구하는 원본과 반대로 반지름과 활꼴 높이가 주어졌을 때 현의 길이를 구하는 서술형 문항",
    "primaryMethod": "OM = 10 - 4 = 6을 구한 뒤 피타고라스 정리로 AM=8, AB=16을 구한다.",
    "decisiveStep": "OM=6, OA=10 => AM=8 => AB=16 cm",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_18"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 3,
    "score": 3,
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
      "원에 내접하는 사각형",
      "서술형"
    ],
    "content": "[서술형 4] 그림의 사각형 $ABCD$에서 $\\angle A = 72^\\circ$이고 꼭짓점 $C$에서의 외각의 크기가 $72^\\circ$일 때, 이 사각형이 ① 원에 내접하는지 판단하고 ② 그 이유를 설명하시오. [3점]",
    "choices": [],
    "answer": "① 원에 내접한다. ② 꼭짓점 $C$의 외각이 $72^\\circ$이므로 내각 $\\angle BCD = 108^\\circ$이고, 마주 보는 두 내각의 합이 $72^\\circ + 108^\\circ = 180^\\circ$이기 때문이다.",
    "solution": "① 판정: 사각형 $ABCD$는 원에 내접합니다.\n② 이유: 꼭짓점 $C$에서의 외각의 크기가 $72^\\circ$이므로 내각 $\\angle BCD = 180^\\circ - 72^\\circ = 108^\\circ$입니다.\n따라서 마주 보는 두 내각의 크기의 합이 $\\angle A + \\angle BCD = 72^\\circ + 108^\\circ = 180^\\circ$이므로 사각형 $ABCD$는 원에 내접합니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접하지 않는 원본과 달리 외각이 주어졌을 때 원에 내접함을 판정·서술하는 문항",
    "primaryMethod": "외각 72°에서 내각 108°를 구해 대각의 합이 180°임을 확인한다.",
    "decisiveStep": "72° + (180° - 72°) = 180° => 내접",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_19"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-077",
    "problemTypeKey": null,
    "templateKey": null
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
      "지름에 대한 원주각",
      "서술형"
    ],
    "content": "[서술형 5] 원 $O$ 위의 점 $A$를 지나는 접선 $AT$와 현 $AB$가 이루는 각 $\\angle BAT$가 예각일 때, $\\angle BAT = \\angle BCA$임을 설명하시오. (단, 점 $C$는 큰 호 $AB$ 위의 점으로 $\\angle BCA$는 호 $\\overset{\\frown}{AB}$에 대한 원주각이다.) [7점]",
    "choices": [],
    "answer": "$A$를 지나는 지름 $AD$를 그으면 $\\angle ABD = 90^\\circ$, $\\angle DAT = 90^\\circ$이므로 $\\angle BAT = 90^\\circ - \\angle DAB = \\angle BDA = \\angle BCA$",
    "solution": "점 $A$를 지나는 원 $O$의 지름 $AD$를 긋고, 두 점 $B$와 $D$를 연결합니다.\n$\\overline{AD}$가 지름이므로 $\\angle ABD = 90^\\circ$이고, 직각삼각형 $ABD$에서 $\\angle BDA = 90^\\circ - \\angle DAB$입니다.\n한편 접선 $AT$는 접점 $A$를 지나는 반지름 $OA$와 수직이므로 $\\angle DAT = 90^\\circ$입니다.\n따라서 $\\angle BAT = 90^\\circ - \\angle DAB$이므로 $\\angle BAT = \\angle BDA$입니다.\n또한 $\\angle BCA$와 $\\angle BDA$는 모두 같은 호 $\\overset{\\frown}{AB}$에 대한 원주각이므로 $\\angle BCA = \\angle BDA$입니다.\n그러므로 $\\angle BAT = \\angle BCA$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_신흥중_2학기_기말_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각인 원본을 예각인 경우의 접선-현 각 성질 증명으로 전환한 서술형 문항",
    "primaryMethod": "지름 AD를 그어 90°-∠DAB를 매개로 ∠BAT=∠BDA=∠BCA임을 증명한다.",
    "decisiveStep": "∠BAT = 90°-∠DAB = ∠BDA = ∠BCA",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_20"
    },
    "image": "assets/images/22_신흥중_2학기_기말_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
      "서술형"
    ],
    "content": "[서술형 6] 다음은 학생 $9$명의 한 달간 독서 시간(단위: 시간)을 조사하여 나타낸 것이다.<br>$$4,\\; 5,\\; 6,\\; 6,\\; 7,\\; 8,\\; 9,\\; 10,\\; 80$$<br>① 이 자료의 평균, 중앙값, 최빈값을 각각 구하시오. [4점]<br>② 이 자료의 대푯값으로 가장 적절한 것을 고르고, 그 이유를 설명하시오. [3점]",
    "choices": [],
    "answer": "① 평균: $15$시간, 중앙값: $7$시간, 최빈값: $6$시간 ② 대푯값: 중앙값 (극단값 $80$의 영향을 받지 않고 자료의 중심 경향을 가장 잘 나타내기 때문)",
    "solution": "① 주어진 $9$개 자료의 총합은 $4 + 5 + 6 + 6 + 7 + 8 + 9 + 10 + 80 = 135$이므로 평균은 $\\dfrac{135}{9} = 15$(시간)입니다.\n자료를 작은 값부터 순서대로 나열했을 때 $5$번째 값이 중앙값이므로 중앙값은 $7$(시간)입니다.\n가장 많이 나타난 값은 $2$번 등장한 $6$이므로 최빈값은 $6$(시간)입니다.\n② 극단적으로 큰 값인 $80$ 때문에 평균 $15$는 대부분의 학생들의 독서 시간보다 지나치게 크게 나타납니다.\n또한 최빈값 $6$은 전체에서 가운데보다 작은 쪽에 치우쳐 있으므로, 극단값의 영향을 받지 않고 자료의 중심을 잘 나타내는 중앙값($7$시간)이 대푯값으로 가장 적절합니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자료 개수와 수치를 변경해 평균·중앙값·최빈값을 구하고 극단값 존재 시 적절한 대푯값을 고르는 서술형 문항",
    "primaryMethod": "평균 15, 중앙값 7, 최빈값 6을 각각 구한 뒤 극단값 80의 영향을 피하는 중앙값을 선택한다.",
    "decisiveStep": "평균 15, 중앙값 7, 최빈값 6 => 중앙값 적절",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_21"
    },
    "rpmPrimaryRecordId": "M3-RPM-082",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 8,
    "score": 8,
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
      "분산",
      "표준편차",
      "서술형"
    ],
    "content": "[서술형 7] 다음은 학생 $6$명의 턱걸이 횟수를 조사하여 나타낸 것이다.<br>$$9,\\; 11,\\; 11,\\; 12,\\; 14,\\; 15$$<br>이 자료의 분산과 표준편차를 구하는 풀이 과정과 답을 쓰시오. (단, 표준편차에는 반드시 단위를 쓰시오.) [8점]",
    "choices": [],
    "answer": "분산: $4$, 표준편차: $2$회",
    "solution": "먼저 $6$명 학생의 턱걸이 횟수의 평균을 구하면\n$$\\dfrac{9 + 11 + 11 + 12 + 14 + 15}{6} = \\dfrac{72}{6} = 12\\text{(회)}$$\n입니다.\n각 변량에서 평균 $12$를 뺀 편차는 차례대로 $-3, -1, -1, 0, 2, 3$입니다.\n따라서 분산은 편차의 제곱의 평균이므로\n$$\\dfrac{(-3)^2 + (-1)^2 + (-1)^2 + 0^2 + 2^2 + 3^2}{6} = \\dfrac{9 + 1 + 1 + 0 + 4 + 9}{6} = \\dfrac{24}{6} = 4$$\n입니다.\n표준편차는 분산의 양의 제곱근이므로 $\\sqrt{4} = 2$(회)입니다.\n따라서 구하는 분산은 $4$, 표준편차는 $2$회입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자료 개수를 6개로 변경해 편차 제곱합으로부터 분산과 표준편차를 구하는 서술형 문항",
    "primaryMethod": "평균 12를 구하고 편차(-3,-1,-1,0,2,3) 제곱의 평균으로 분산 4와 표준편차 2회를 구한다.",
    "decisiveStep": "평균 12 => 편차 제곱합 24 => 분산 4, 표준편차 2회",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_SH_2F_U2_22"
    },
    "rpmPrimaryRecordId": "M3-RPM-085",
    "problemTypeKey": null,
    "templateKey": null
  }
];
