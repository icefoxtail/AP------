window.examTitle = "23_풍덕중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2023 풍덕중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "23_풍덕중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/23_풍덕중_2학기_기말_중3_기출.js",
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
    4,
    2,
    1,
    5,
    5,
    1,
    5,
    1,
    3,
    4,
    2,
    4,
    2,
    5,
    3,
    2,
    4,
    1,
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
      "현의 수직이등분선",
      "현의 길이",
      "삼각형의 합동"
    ],
    "content": "반지름의 길이가 $10$인 원 $O$에서 중심 $O$로부터 두 현 $\\overline{AB}$, $\\overline{CD}$에 내린 수선의 발을 각각 $M, N$이라 하자. $\\overline{OM} = \\overline{ON} = 6$일 때, 다음 중 옳지 않은 것은? [3점]",
    "choices": [
      "$\\overline{AM} = \\overline{CN}$",
      "$\\overline{AB} = \\overline{CD}$",
      "$\\overline{AB} = 12$",
      "$\\triangle OAM \\equiv \\triangle OCN$",
      "$\\angle OAB = \\angle OCD$"
    ],
    "answer": "③",
    "solution": "원의 중심에서 현에 내린 수선은 그 현을 이등분합니다.\n직각삼각형 $OAM$에서 $\\overline{OA} = 10$, $\\overline{OM} = 6$이므로 $\\overline{AM} = \\sqrt{10^2 - 6^2} = 8$이고, $\\overline{AB} = 2\\overline{AM} = 16$입니다.\n같은 방법으로 $\\overline{CN} = \\overline{DN} = 8$, $\\overline{CD} = 16$입니다.\n또한 $\\triangle OAM$과 $\\triangle OCN$은 $\\angle OMA = \\angle ONC = 90^\\circ$, $\\overline{OA} = \\overline{OC} = 10$, $\\overline{OM} = \\overline{ON} = 6$이므로 $\\text{RHS}$ 합동이고, $\\angle OAB = \\angle OCD$입니다.\n따라서 옳지 않은 것은 $\\overline{AB} = 12$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심에서 같은 거리에 있는 두 현의 수선 성질과 길이 계산, 합동을 함께 점검하는 기본 문항",
    "primaryMethod": "중심에서 현에 내린 수선과 피타고라스 정리로 반현 8, 현 16을 구하고 합동을 확인한다.",
    "decisiveStep": "AM = sqrt(10^2 - 6^2) = 8 => AB = 16",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_01"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q01-problem.svg",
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
      "원의 접선",
      "피타고라스 정리"
    ],
    "content": "원 밖의 한 점 $P$에서 원 $O$에 그은 두 접선의 접점을 각각 $A, B$라 하자. $\\overline{PA} = 15$이고 원 $O$의 반지름의 길이가 $8$일 때, $\\overline{OP}$의 길이는? [3점]",
    "choices": [
      "$7$",
      "$\\sqrt{161}$",
      "$16$",
      "$17$",
      "$23$"
    ],
    "answer": "④",
    "solution": "원의 접선은 접점을 지나는 반지름과 수직이므로 $\\angle OAP = 90^\\circ$입니다.\n직각삼각형 $OAP$에서 $\\overline{OA} = 8$, $\\overline{PA} = 15$이므로\n$$\\overline{OP} = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 반지름의 수직 성질을 이용해 선분 OP의 길이를 역으로 구하는 기본 문항",
    "primaryMethod": "직각삼각형 OAP에서 피타고라스 정리로 빗변 OP를 구한다.",
    "decisiveStep": "OP = sqrt(8^2 + 15^2) = 17",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_02"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q02-problem.svg",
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
      "이등변삼각형"
    ],
    "content": "원 $O$ 위의 세 점 $A, B, P$에 대하여 호 $\\overset{\\frown}{AB}$에 대한 원주각 $\\angle APB = 43^\\circ$일 때, $\\triangle OAB$에서 $\\angle OAB$의 크기는? [3점]",
    "choices": [
      "$43^\\circ$",
      "$47^\\circ$",
      "$54^\\circ$",
      "$68.5^\\circ$",
      "$86^\\circ$"
    ],
    "answer": "②",
    "solution": "같은 호 $\\overset{\\frown}{AB}$에 대한 중심각의 크기는 원주각의 크기의 $2$배이므로\n$$\\angle AOB = 2\\angle APB = 2 \\times 43^\\circ = 86^\\circ$$\n입니다.\n$\\triangle OAB$는 $\\overline{OA} = \\overline{OB}$인 이등변삼각형이므로\n$$\\angle OAB = \\dfrac{180^\\circ - 86^\\circ}{2} = \\dfrac{94^\\circ}{2} = 47^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각으로부터 중심각을 구하고 이등변삼각형의 밑각으로 연결하는 기본 문항",
    "primaryMethod": "중심각 ∠AOB=86°를 구한 뒤 이등변삼각형 OAB의 밑각 ∠OAB를 구한다.",
    "decisiveStep": "∠AOB = 86° => ∠OAB = (180° - 86°)/2 = 47°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_03"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q03-problem.svg",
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
      "접선과 현이 이루는 각",
      "삼각형의 내각"
    ],
    "content": "원 $O$ 위의 점 $P$에서 접하는 직선 $QR$(세 점 $Q, P, R$은 이 순서대로 한 직선 위에 있다)과 원 $O$ 위의 두 점 $A, B$에 대하여 $\\overline{PA}, \\overline{PB}$가 직선 $QR$의 같은 쪽에 놓여 있다. $\\angle QPA = 62^\\circ$, $\\angle APB = 64^\\circ$일 때, $\\angle PAB$의 크기는? [3점]",
    "choices": [
      "$54^\\circ$",
      "$58^\\circ$",
      "$62^\\circ$",
      "$64^\\circ$",
      "$116^\\circ$"
    ],
    "answer": "①",
    "solution": "접선과 현이 이루는 각의 성질에 의해\n$$\\angle PBA = \\angle QPA = 62^\\circ$$\n입니다.\n따라서 $\\triangle PAB$의 세 내각의 합이 $180^\\circ$이므로\n$$\\angle PAB = 180^\\circ - (\\angle APB + \\angle PBA) = 180^\\circ - (64^\\circ + 62^\\circ) = 54^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 현이 이루는 각과 삼각형 내각의 합을 결합해 각을 구하는 기본 문항",
    "primaryMethod": "접현각 성질로 ∠PBA=62°를 구한 뒤 △PAB에서 ∠PAB를 계산한다.",
    "decisiveStep": "∠PBA = ∠QPA = 62° => ∠PAB = 180° - 64° - 62° = 54°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_04"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "대푯값",
      "중앙값",
      "극단적인 값"
    ],
    "content": "다음은 $B$반 학생 $7$명의 일주일간 스마트폰 사용 시간(단위: 시간)을 조사한 자료이다. 이 자료의 중심 경향을 가장 잘 나타내는 대푯값과 그 값을 바르게 짝지은 것은? [3점]<br>$$4,\\ 6,\\ 7,\\ 8,\\ 9,\\ 10,\\ 54$$",
    "choices": [
      "평균, $14$",
      "중앙값, $7$",
      "중앙값, $9$",
      "최빈값, $8$",
      "중앙값, $8$"
    ],
    "answer": "⑤",
    "solution": "자료에 다른 값들보다 매우 큰 극단적인 값 $54$가 포함되어 있으므로, 극단적인 값의 영향을 크게 받는 평균보다 중앙값이 대푯값으로 적절합니다.\n자료를 작은 값부터 순서대로 나열한 $4, 6, 7, 8, 9, 10, 54$는 변량이 $7$개이므로 가운데인 $4$번째 값 $8$이 중앙값입니다.\n참고로 이 자료의 평균은 $\\dfrac{4+6+7+8+9+10+54}{7} = \\dfrac{98}{7} = 14$이고, 모든 변량이 $1$번씩만 나타나므로 최빈값은 없습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극단값이 있는 홀수 개 자료에서 적절한 대푯값(중앙값)을 선택하고 값을 구하는 문항",
    "primaryMethod": "극단값 54의 영향으로 중앙값을 택하고 7개 변량의 4번째 값 8을 찾는다.",
    "decisiveStep": "극단값 54 => 중앙값 선택 => 4번째 값 8",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_05"
    },
    "rpmPrimaryRecordId": "M3-RPM-082",
    "problemTypeKey": null,
    "templateKey": null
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
      "현의 길이",
      "삼각형의 넓이",
      "피타고라스 정리"
    ],
    "content": "원 $O$의 두 현 $\\overline{AB}, \\overline{CD}$에 대하여 $\\overline{AB} = \\overline{CD}$이고, 중심 $O$에서 현 $\\overline{AB}$에 내린 수선의 발을 $H$라 하자. $\\overline{OH} = 2$이고 $\\triangle OCD$의 넓이가 $6\\sqrt{5}$일 때, 원 $O$의 반지름의 길이는? [4점]",
    "choices": [
      "$6$",
      "$\\sqrt{39}$",
      "$\\sqrt{41}$",
      "$4\\sqrt{3}$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "길이가 같은 두 현 $\\overline{AB}, \\overline{CD}$는 원의 중심 $O$로부터 같은 거리에 있으므로 중심 $O$에서 현 $\\overline{CD}$까지의 거리도 $2$입니다.\n$\\triangle OCD$의 넓이가 $6\\sqrt{5}$이므로\n$$\\dfrac{1}{2} \\times \\overline{CD} \\times 2 = 6\\sqrt{5} \\implies \\overline{CD} = 6\\sqrt{5}$$\n입니다. 따라서 $\\overline{AB} = 6\\sqrt{5}$이고 $\\overline{HB} = \\dfrac{1}{2}\\overline{AB} = 3\\sqrt{5}$입니다.\n직각삼각형 $OHB$에서 원 $O$의 반지름의 길이는\n$$\\overline{OB} = \\sqrt{2^2 + (3\\sqrt{5})^2} = \\sqrt{4 + 45} = \\sqrt{49} = 7$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 넓이에서 역으로 현의 길이와 원의 반지름을 구하는 역산형 문항",
    "primaryMethod": "△OCD 넓이로 현 길이 6√5를 구하고, 반현 3√5와 거리 2로 반지름 7을 구한다.",
    "decisiveStep": "CD = 6√5 => HB = 3√5 => OB = sqrt(4+45) = 7",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_06"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "현의 수직이등분선",
      "접선",
      "원의 넓이"
    ],
    "content": "원 $O$의 원둘레의 일부가 원의 중심 $O$에 닿도록 접어서 생긴 현을 $\\overline{AB}$라 하자. 현 $\\overline{AB}$에 접하고 중심이 $O$인 작은 원이 있을 때, $\\overline{AB} = 8\\sqrt{3}$이면 큰 원 $O$와 작은 원 사이의 도넛 모양 부분의 넓이는? [4점]",
    "choices": [
      "$48\\pi$",
      "$40\\pi$",
      "$32\\pi$",
      "$24\\pi$",
      "$16\\pi$"
    ],
    "answer": "①",
    "solution": "큰 원 $O$의 반지름을 $R$, 작은 원의 반지름을 $r$이라 하자.\n원둘레가 중심 $O$에 오도록 접었으므로 중심 $O$에서 현 $\\overline{AB}$까지의 거리는 $\\dfrac{R}{2}$이고, 작은 원이 $\\overline{AB}$에 접하므로 $r = \\dfrac{R}{2}$입니다.\n중심 $O$에서 $\\overline{AB}$에 내린 수선의 발을 $H$라 하면 $\\overline{AH} = 4\\sqrt{3}$이므로 직각삼각형 $OAH$에서\n$$R^2 = (4\\sqrt{3})^2 + \\left(\\dfrac{R}{2}\\right)^2 \\implies \\dfrac{3}{4}R^2 = 48 \\implies R^2 = 64$$\n입니다. 따라서 $R = 8$, $r = 4$이므로 두 원 사이의 넓이는\n$$\\pi R^2 - \\pi r^2 = 64\\pi - 16\\pi = 48\\pi$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "종이접기 현 조건에서 두 동심원의 반지름을 구하고 두 원 사이의 넓이로 확장하는 문항",
    "primaryMethod": "r = R/2 관계로 R=8, r=4를 구한 뒤 두 원의 넓이 차를 계산한다.",
    "decisiveStep": "3/4 R^2 = 48 => R=8, r=4 => 64π - 16π = 48π",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_07"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "삼각형의 내접원",
      "접선의 길이"
    ],
    "content": "$\\triangle ABC$의 내접원이 세 변 $AB, BC, CA$와 만나는 접점을 각각 $D, E, F$라 하자. $\\overline{AD} = 4$, $\\overline{BE} = 7$, $\\overline{AC} = 13$일 때, $\\triangle ABC$의 둘레의 길이는? [4점]",
    "choices": [
      "$20$",
      "$32$",
      "$34$",
      "$38$",
      "$40$"
    ],
    "answer": "⑤",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로\n$$\\overline{AF} = \\overline{AD} = 4, \\quad \\overline{BD} = \\overline{BE} = 7$$\n입니다.\n$\\overline{AC} = 13$이므로 $\\overline{CF} = \\overline{AC} - \\overline{AF} = 13 - 4 = 9$이고, 따라서 $\\overline{CE} = \\overline{CF} = 9$입니다.\n그러므로 $\\triangle ABC$의 둘레의 길이는\n$$2(\\overline{AD} + \\overline{BE} + \\overline{CF}) = 2(4 + 7 + 9) = 40$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접원의 접선 길이 성질을 이용해 각 꼭짓점에서의 접선 길이를 구하고 둘레로 역산하는 문항",
    "primaryMethod": "AF=AD=4로 CF=CE=9를 구한 뒤 세 접선 길이 합의 2배로 둘레를 구한다.",
    "decisiveStep": "CF = 13 - 4 = 9 => 둘레 = 2(4 + 7 + 9) = 40",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_08"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "접선의 길이",
      "삼각형과 원"
    ],
    "content": "$\\triangle ABC$의 두 변 $AB, BC$의 연장선과 변 $AC$가 원 $O$와 각각 점 $R, P, Q$에서 접한다. 세 점 $B,A,R$과 세 점 $B,C,P$는 각각 이 순서로 한 직선 위에 있다. $\\overline{AB} = 8$, $\\overline{AC} = 6$, $\\overline{BR} = 12$일 때, $\\overline{BC}$의 길이는? [4점]",
    "choices": [
      "$10$",
      "$9$",
      "$8$",
      "$7$",
      "$6$"
    ],
    "answer": "①",
    "solution": "점 $A, B, C$에서 원 $O$에 그은 두 접선의 길이는 각각 같으므로\n$$\\overline{AR} = \\overline{AQ}, \\quad \\overline{BR} = \\overline{BP}, \\quad \\overline{CQ} = \\overline{CP}$$\n입니다.\n$\\overline{AR} = \\overline{BR} - \\overline{AB} = 12 - 8 = 4$이므로 $\\overline{AQ} = 4$이고,\n$$\\overline{CP} = \\overline{CQ} = \\overline{AC} - \\overline{AQ} = 6 - 4 = 2$$\n입니다.\n또한 $\\overline{BP} = \\overline{BR} = 12$이므로\n$$\\overline{BC} = \\overline{BP} - \\overline{CP} = 12 - 2 = 10$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 외부 접원 접선 길이 BR에서 역으로 변 BC의 길이를 구하는 역산형 문항",
    "primaryMethod": "AR=AQ=4에서 CP=CQ=2를 구하고, BP=BR=12에서 CP를 빼 BC를 구한다.",
    "decisiveStep": "AR=4 => CQ=CP=2 => BC = 12 - 2 = 10",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_09"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "사각형과 원",
      "접선의 길이",
      "사다리꼴의 넓이"
    ],
    "content": "평행한 두 반직선 $ED, GC$와 선분 $CD$에 동시에 접하는 원 $O$가 있다. $\\angle DEO = \\angle OGC = 90^\\circ$이고, 원 $O$의 반지름 $\\overline{OG} = 6$, $\\overline{CD} = 13$일 때, 사각형 $EGCD$의 넓이는? [4점]",
    "choices": [
      "$39$",
      "$72$",
      "$78$",
      "$84$",
      "$156$"
    ],
    "answer": "③",
    "solution": "반지름이 $6$이므로 $\\overline{OE} = \\overline{OG} = 6$이고, 평행한 두 접선 사이의 거리인 선분 $EG$의 길이는 $\\overline{EG} = 12$입니다.\n선분 $CD$와 원 $O$의 접점을 $H$라 하면 원 밖의 점에서 그은 접선의 길이가 같으므로 $\\overline{DH} = \\overline{DE}$, $\\overline{CH} = \\overline{CG}$입니다.\n따라서 사다리꼴 $EGCD$의 윗변과 아랫변의 합은\n$$\\overline{DE} + \\overline{CG} = \\overline{DH} + \\overline{CH} = \\overline{CD} = 13$$\n입니다.\n그러므로 사다리꼴 $EGCD$의 넓이는\n$$\\dfrac{1}{2} \\times (\\overline{DE} + \\overline{CG}) \\times \\overline{EG} = \\dfrac{1}{2} \\times 13 \\times 12 = 78$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사다리꼴의 두 평행변과 빗변에 접하는 원의 접선 길이 성질로 사다리꼴 넓이를 구하는 문항",
    "primaryMethod": "접선 길이 성질로 DE+CG=CD=13, 높이 EG=12를 구해 사다리꼴 넓이를 계산한다.",
    "decisiveStep": "(DE+CG) = CD = 13, EG = 12 => 넓이 = 1/2 * 13 * 12 = 78",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_10"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
      "원에 내접하는 사각형",
      "원주각"
    ],
    "content": "원에 내접하는 사각형 $ABCD$에서 $\\angle DAB = 115^\\circ$, $\\angle BDC = 28^\\circ$일 때, $\\angle CBD$의 크기는? [4점]",
    "choices": [
      "$28^\\circ$",
      "$65^\\circ$",
      "$77^\\circ$",
      "$87^\\circ$",
      "$93^\\circ$"
    ],
    "answer": "④",
    "solution": "원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로\n$$\\angle BCD = 180^\\circ - \\angle DAB = 180^\\circ - 115^\\circ = 65^\\circ$$\n입니다.\n$\\triangle BCD$의 세 내각의 합은 $180^\\circ$이므로\n$$\\angle CBD = 180^\\circ - (\\angle BCD + \\angle BDC) = 180^\\circ - (65^\\circ + 28^\\circ) = 87^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형의 대각 성질과 삼각형 내각 합을 결합해 각을 역산하는 문항",
    "primaryMethod": "∠BCD = 180° - 115° = 65°를 구한 뒤 △BCD에서 ∠CBD를 계산한다.",
    "decisiveStep": "∠BCD=65° => ∠CBD = 180° - 65° - 28° = 87°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_11"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-077",
    "problemTypeKey": null,
    "templateKey": null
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
      "원주각",
      "호의 길이",
      "삼각비"
    ],
    "content": "원 $O$ 위의 세 점 $A, B, C$와 현 $\\overline{AB}$의 중점 $M$에 대하여 $\\angle ACB = 45^\\circ$이고 호 $\\overset{\\frown}{AB}$의 길이가 $3\\pi$일 때, $\\overline{OM}$의 길이는? [4점]",
    "choices": [
      "$3$",
      "$3\\sqrt{2}$",
      "$3\\sqrt{3}$",
      "$6$",
      "$6\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "같은 호 $\\overset{\\frown}{AB}$에 대한 중심각은 원주각의 $2$배이므로 $\\angle AOB = 2 \\times 45^\\circ = 90^\\circ$입니다.\n원 $O$의 반지름을 $r$이라 하면 호 $\\overset{\\frown}{AB}$의 길이가 $3\\pi$이므로\n$$2\\pi r \\times \\dfrac{90^\\circ}{360^\\circ} = \\dfrac{\\pi r}{2} = 3\\pi \\implies r = 6$$\n입니다.\n$M$은 현 $\\overline{AB}$의 중점이므로 $\\overline{OM} \\perp \\overline{AB}$이고 $\\angle AOM = 45^\\circ$입니다.\n따라서 직각삼각형 $OAM$에서 $\\overline{OM} = 6 \\cos 45^\\circ = 6 \\times \\dfrac{\\sqrt{2}}{2} = 3\\sqrt{2}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 길이와 원주각에서 반지름을 역산하고 특수각 직각삼각형으로 OM을 구하는 문항",
    "primaryMethod": "∠AOB=90°와 호 길이 3π로 반지름 6을 구한 뒤 △OAM에서 OM=3√2를 구한다.",
    "decisiveStep": "r=6 => OM = 6 cos45° = 3√2",
    "crossConceptKeys": [
      "CC_TRIG_RATIOS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_12"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
      "외각"
    ],
    "content": "두 원이 두 점 $D, E$에서 만나고, 원 밖의 한 점 $A$에서 출발한 두 반직선이 왼쪽 원과 점 $B, C$에서, 두 원의 교점 $D, E$를 지나 오른쪽 원과 점 $F, G$에서 각각 만난다($A-B-D-F$, $A-C-E-G$ 순서). $\\angle CAB = 24^\\circ$, $\\angle EGF = 88^\\circ$일 때, $\\angle DEG$의 크기는? [4점]",
    "choices": [
      "$68^\\circ$",
      "$92^\\circ$",
      "$108^\\circ$",
      "$112^\\circ$",
      "$124^\\circ$"
    ],
    "answer": "④",
    "solution": "오른쪽 원에 내접하는 사각형 $DEGF$에서 $\\angle EGF = 88^\\circ$이므로 $\\angle EDF = 180^\\circ - 88^\\circ = 92^\\circ$입니다.\n세 점 $B, D, F$가 한 직선 위에 있으므로 $\\angle EDB = 180^\\circ - 92^\\circ = 88^\\circ$이고, 왼쪽 원의 내접사각형 $BCED$에서 $\\angle ECB = 180^\\circ - 88^\\circ = 92^\\circ$입니다.\n세 점 $A, C, E$가 한 직선 위에 있으므로 $\\angle ACB = 180^\\circ - 92^\\circ = 88^\\circ$입니다.\n$\\triangle ABC$에서 $\\angle ABC = 180^\\circ - (24^\\circ + 88^\\circ) = 68^\\circ$이므로 $\\angle CBD = 180^\\circ - 68^\\circ = 112^\\circ$입니다.\n왼쪽 원의 내접사각형 $BCED$에서 $\\angle CED = 180^\\circ - 112^\\circ = 68^\\circ$이고, 세 점 $C, E, G$가 한 직선 위에 있으므로\n$$\\angle DEG = 180^\\circ - 68^\\circ = 112^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 내접사각형 외각 성질을 연쇄적으로 역추적하여 각을 구하는 문항",
    "primaryMethod": "내접사각형의 외각=내대각 성질로 ∠ACB=88°를 구하고 △ABC에서 ∠ABC=68°를 거쳐 ∠DEG=112°를 구한다.",
    "decisiveStep": "∠ACB=88° => ∠ABC=68° => ∠CED=68° => ∠DEG=112°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_13"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-077",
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
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "대푯값",
      "산포도",
      "편차",
      "분산"
    ],
    "content": "대푯값과 산포도에 대한 설명 중 옳은 것은? [4점]",
    "choices": [
      "표준편차가 클수록 변량들이 평균 가까이에 모여 있다.",
      "변량들의 편차의 합은 항상 $0$이다.",
      "모든 변량에 똑같이 $3$을 더하면 분산도 $3$만큼 커진다.",
      "자료에 극단적인 값이 있을 때는 중앙값보다 평균이 대푯값으로 더 적절하다.",
      "최빈값은 자료의 값에 관계없이 항상 오직 $1$개만 존재한다."
    ],
    "answer": "②",
    "solution": "편차는 (변량) $-$ (평균)이므로 모든 변량의 편차의 합은 항상 $0$입니다.\n표준편차가 클수록 자료가 평균에서 멀리 흩어져 있으며, 모든 변량에 같은 수를 더해도 평균만 커지고 편차는 변하지 않으므로 분산은 그대로입니다.\n자료에 극단적인 값이 있을 때는 평균보다 중앙값이 적절하며, 최빈값은 $2$개 이상이거나 없을 수도 있습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대푯값과 산포도의 핵심 개념을 옳은 명제 찾기로 전환해 점검하는 문항",
    "primaryMethod": "편차의 합이 0임을 확인하고 나머지 산포도·대푯값 오개념을 가려낸다.",
    "decisiveStep": "편차의 총합 = 0 (참)",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_14"
    },
    "rpmPrimaryRecordId": "M3-RPM-083",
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
      "평균",
      "분산",
      "식 변형"
    ],
    "content": "네 변량 $a, b, c, d$에 대하여 $a + b + c + d = 28$이고 분산이 $3$일 때, $a^2 + b^2 + c^2 + d^2$의 값은? [4점]",
    "choices": [
      "$52$",
      "$184$",
      "$196$",
      "$200$",
      "$208$"
    ],
    "answer": "⑤",
    "solution": "네 변량의 평균은 $\\dfrac{a + b + c + d}{4} = \\dfrac{28}{4} = 7$입니다.\n분산이 $3$이므로 편차의 제곱의 합은 $3 \\times 4 = 12$입니다. 즉,\n$$(a - 7)^2 + (b - 7)^2 + (c - 7)^2 + (d - 7)^2 = 12$$\n입니다. 좌변을 전개하여 정리하면\n$$(a^2 + b^2 + c^2 + d^2) - 14(a + b + c + d) + 4 \\times 49 = 12$$\n이고, $a + b + c + d = 28$을 대입하면\n$$a^2 + b^2 + c^2 + d^2 = 12 + 392 - 196 = 208$$\n입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변량 4개의 합과 분산으로부터 제곱의 합을 구하도록 조건과 대상을 변형한 문항",
    "primaryMethod": "평균 7을 구하고 편차 제곱 합 12를 전개해 제곱의 합 208을 구한다.",
    "decisiveStep": "S - 14×28 + 196 = 12 => S = 208",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_15"
    },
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
      "현의 수직이등분선",
      "피타고라스 정리"
    ],
    "content": "지름의 길이가 $26$인 원형 접시가 깨져 그 일부가 남았다. 남은 조각에서 현 $\\overline{AB}$의 수직이등분선이 작은 호 $\\overset{\\frown}{AB}$와 만나는 점을 $C$, 현 $\\overline{AB}$와 만나는 점을 $H$라 하자. $\\overline{HC} = 8$일 때, 현 $\\overline{AB}$의 길이는? [5점]",
    "choices": [
      "$10$",
      "$12$",
      "$24$",
      "$25$",
      "$26$"
    ],
    "answer": "③",
    "solution": "원형 접시의 지름이 $26$이므로 반지름의 길이는 $13$입니다.\n원의 중심을 $O$라 하면 $\\overline{OC} = \\overline{OA} = 13$이고, $\\overline{HC} = 8$이므로\n$$\\overline{OH} = 13 - 8 = 5$$\n입니다.\n직각삼각형 $OHA$에서 $\\overline{AH} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12$입니다.\n중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{AB} = 2\\overline{AH} = 24$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름이 주어졌을 때 반지름과 HC를 이용해 거꾸로 현 AB의 길이를 구하는 역산형 문항",
    "primaryMethod": "반지름 13에서 OH=5를 구하고 피타고라스 정리로 반현 12, 현 AB=24를 구한다.",
    "decisiveStep": "OH = 13 - 8 = 5 => AH = 12 => AB = 24",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_16"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q16-problem.svg",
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
      "내접원",
      "접선",
      "삼각형의 넓이"
    ],
    "content": "세 변의 길이가 $\\overline{AB} = 13$, $\\overline{AC} = 15$, $\\overline{BC} = 14$인 $\\triangle ABC$의 내접원의 반지름을 $r$이라 하고, 두 변 $AB, AC$의 연장선과 변 $BC$에 동시에 접하는 원 $O$의 반지름을 $R$이라 하자. 이때 $R - r$의 값은? [5점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$16$"
    ],
    "answer": "②",
    "solution": "꼭짓점 $A$에서 변 $BC$에 내린 수선의 발을 $H$라 하고 $\\overline{BH} = x$라 하면 $\\overline{CH} = 14 - x$입니다.\n피타고라스 정리에 의해 $13^2 - x^2 = 15^2 - (14 - x)^2$이므로\n$$169 - x^2 = 225 - 196 + 28x - x^2 \\implies 28x = 140 \\implies x = 5$$\n이고 높이 $\\overline{AH} = \\sqrt{13^2 - 5^2} = 12$입니다. 따라서 $\\triangle ABC$의 넓이는 $\\dfrac{1}{2} \\times 14 \\times 12 = 84$입니다.\n내접원의 반지름 $r$에 대하여 $\\dfrac{1}{2}(13 + 14 + 15)r = 84 \\implies 21r = 84 \\implies r = 4$입니다.\n또한 원 $O$의 중심 $O$에 대하여 $\\triangle ABC$의 넓이는 $\\triangle OAB + \\triangle OAC - \\triangle OBC$이므로\n$$\\dfrac{1}{2}(13 + 15 - 14)R = 84 \\implies 7R = 84 \\implies R = 12$$\n입니다. 따라서 $R - r = 12 - 4 = 8$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이를 직접 구한 뒤 내접원 반지름 r과 외부 접원 반지름 R을 각각 구해 차를 묻는 고난도 문항",
    "primaryMethod": "13-14-15 삼각형의 높이 12와 넓이 84를 구한 뒤 r=4, R=12를 각각 계산해 차를 구한다.",
    "decisiveStep": "넓이=84 => r=4, R=12 => R-r=8",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_17"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q17-problem.svg",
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
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "원에 내접하는 사각형",
      "삼각형의 닮음"
    ],
    "content": "두 원이 두 점 $C, D$에서 만나고, 직선 $CD$ 위의 원 밖의 한 점 $P$($P-C-D$ 순서)에서 두 원에 그은 할선이 왼쪽 원과 점 $A, B$($P-A-B$ 순서), 오른쪽 원과 점 $E, F$($P-E-F$ 순서)에서 각각 만난다. $\\overline{PA} = 4$, $\\overline{AB} = 5$, $\\overline{PE} = 3$일 때, $\\overline{EF}$의 길이는? [5점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$12$"
    ],
    "answer": "④",
    "solution": "왼쪽 원에 내접하는 사각형 $ABDC$에서 외각 $\\angle PAC = \\angle PDB$이고 $\\angle P$가 공통이므로 $\\triangle PAC \\sim \\triangle PDB$($\\text{AA}$ 닮음)입니다.\n따라서 $\\overline{PA} : \\overline{PD} = \\overline{PC} : \\overline{PB}$이므로\n$$\\overline{PC} \\cdot \\overline{PD} = \\overline{PA} \\cdot \\overline{PB} = 4 \\times (4 + 5) = 36$$\n입니다.\n오른쪽 원에 내접하는 사각형 $EFDC$에서도 마찬가지로 $\\angle PEC = \\angle PDF$이고 $\\angle P$가 공통이므로 $\\triangle PEC \\sim \\triangle PDF$($\\text{AA}$ 닮음)입니다.\n따라서 $\\overline{PE} \\cdot \\overline{PF} = \\overline{PC} \\cdot \\overline{PD} = 36$이므로 $\\overline{PF} = \\dfrac{36}{3} = 12$이고,\n$$\\overline{EF} = \\overline{PF} - \\overline{PE} = 12 - 3 = 9$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원에 내접하는 사각형의 외각과 삼각형 AA닮음을 연쇄 적용해 선분 EF의 길이를 구하는 문항",
    "primaryMethod": "내접사각형 외각 성질로 △PAC∽△PDB, △PEC∽△PDF를 보여 PF=12, EF=9를 구한다.",
    "decisiveStep": "PA·PB = PC·PD = PE·PF => 36 = 3·PF => PF=12 => EF=9",
    "crossConceptKeys": [
      "CC_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_18"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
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
      "원에 내접하는 사각형"
    ],
    "content": "지름이 $\\overline{AB}$인 큰 원과 점 $B$에서 내접하는 작은 원(지름 $\\overline{CB}$)이 있다. 점 $A$에서 작은 원에 그은 접선이 작은 원과 접하는 점을 $T$, 큰 원과 만나는 점을 $D$라 하고, 점 $T$에서 $\\overline{AB}$에 내린 수선의 발을 $H$라 하자. 사각형 $THBD$가 원에 내접하고 $\\angle DHB = 61^\\circ$일 때, $\\angle DAB$의 크기는? [5점]",
    "choices": [
      "$32^\\circ$",
      "$31^\\circ$",
      "$29^\\circ$",
      "$26^\\circ$",
      "$24^\\circ$"
    ],
    "answer": "①",
    "solution": "사각형 $THBD$가 원에 내접하므로 같은 호 $\\overset{\\frown}{DB}$에 대한 원주각으로 $\\angle DTB = \\angle DHB = 61^\\circ$입니다.\n선분 $AD$가 작은 원의 점 $T$에서의 접선이므로 접선과 현이 이루는 각의 성질에 의해 $\\angle TCB = \\angle DTB = 61^\\circ$입니다.\n$\\overline{CB}$가 작은 원의 지름이므로 $\\angle CTB = 90^\\circ$이고, 직각삼각형 $CTB$에서\n$$\\angle TBC = 90^\\circ - 61^\\circ = 29^\\circ$$\n입니다.\n세 점 $A, T, D$가 한 직선 위에 있으므로 $\\angle ATB = 180^\\circ - 61^\\circ = 119^\\circ$이고, 세 점 $A, C, B$가 한 직선 위에 있으므로 $\\angle ABT = 29^\\circ$입니다.\n따라서 $\\triangle ABT$에서\n$$\\angle DAB = 180^\\circ - (119^\\circ + 29^\\circ) = 32^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형 원주각과 접현각, 지름 원주각을 역순으로 결합해 ∠DAB를 구하는 고난도 문항",
    "primaryMethod": "∠DTB=∠DHB=61°와 접현각 ∠TCB=61°로 ∠TBC=29°를 구하고 △ABT에서 ∠DAB=32°를 구한다.",
    "decisiveStep": "∠DTB=61° => ∠TCB=61° => ∠TBC=29° => ∠DAB=32°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_19"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q19-problem.svg",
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
    "content": "전체 학생 $12$명 중에서 $7$명은 수학 점수의 평균이 $75$점, 표준편차가 $2$점이고, 나머지 $5$명은 평균이 $75$점이다. $12$명 전체의 수학 점수 분산이 $9$일 때, 나머지 $5$명의 수학 점수 표준편차는? [5점]",
    "choices": [
      "$2\\sqrt{2}$",
      "$\\sqrt{14}$",
      "$4$",
      "$5$",
      "$16$"
    ],
    "answer": "③",
    "solution": "두 집단의 평균이 모두 $75$점이므로 전체 $12$명의 평균도 $75$점입니다.\n전체 $12$명의 분산이 $9$이므로 전체 편차 제곱의 합은 $12 \\times 9 = 108$입니다.\n앞의 $7$명의 표준편차가 $2$이므로 분산은 $2^2 = 4$이고, 편차 제곱의 합은 $7 \\times 4 = 28$입니다.\n따라서 나머지 $5$명의 편차 제곱의 합은 $108 - 28 = 80$이므로, 나머지 $5$명의 분산은 $\\dfrac{80}{5} = 16$이고 표준편차는 $\\sqrt{16} = 4$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 분산이 주어졌을 때 부분 집단의 표준편차를 거꾸로 구하는 역산형 문항",
    "primaryMethod": "전체 편차 제곱 합 108에서 7명의 합 28을 빼 나머지 5명의 분산 16과 표준편차 4를 구한다.",
    "decisiveStep": "(12×9 - 7×4) / 5 = 80 / 5 = 16 => sqrt(16) = 4",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_20"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "원과 직선",
      "접선의 길이",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서술형 1] 직사각형 $ABCD$에서 $\\overline{AB} = 16$, $\\overline{BC} = 24$이다. 변 $AD$ 위의 점 $E$에 대하여 사다리꼴 $ABCE$의 네 변 $AE, AB, BC, CE$에 모두 접하는 원이 있고, 그 접점을 각각 $P, S, R, Q$라 하자. $\\overline{PE} = x$라 할 때, $\\triangle CDE$의 넓이를 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$96$",
    "solution": "직사각형 $ABCD$에서 $\\overline{CD} = \\overline{AB} = 16$, $\\overline{AD} = \\overline{BC} = 24$입니다.\n원이 평행한 두 변 $AE, BC$에 동시에 접하므로 원의 지름은 $16$이고 반지름은 $8$입니다.\n따라서 $\\overline{AP} = \\overline{AS} = 8$, $\\overline{BS} = \\overline{BR} = 8$이므로\n$$\\overline{RC} = \\overline{BC} - \\overline{BR} = 24 - 8 = 16$$\n입니다.\n원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{EQ} = \\overline{PE} = x$, $\\overline{CQ} = \\overline{CR} = 16$입니다.\n따라서 $\\overline{EC} = x + 16$이고, $\\overline{AE} = 8 + x$이므로\n$$\\overline{ED} = \\overline{AD} - \\overline{AE} = 24 - (8 + x) = 16 - x$$\n입니다.\n직각삼각형 $CDE$에서 피타고라스 정리에 의해\n$$(x + 16)^2 = 16^2 + (16 - x)^2$$\n$$x^2 + 32x + 256 = 256 + 256 - 32x + x^2 \\implies 64x = 256 \\implies x = 4$$\n입니다.\n따라서 $\\overline{ED} = 16 - 4 = 12$이므로 $\\triangle CDE$의 넓이는\n$$\\dfrac{1}{2} \\times \\overline{CD} \\times \\overline{ED} = \\dfrac{1}{2} \\times 16 \\times 12 = 96$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 안의 사다리꼴 내접원 성질과 피타고라스 정리를 결합해 미지수 x와 삼각형 넓이를 구하는 고난도 서술형 문항",
    "primaryMethod": "접선 길이로 EC=x+16, ED=16-x를 세우고 피타고라스 정리로 x=4, 넓이 96을 구한다.",
    "decisiveStep": "(x+16)^2 = 16^2 + (16-x)^2 => x=4 => ED=12 => 넓이 96",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_21"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q21-problem.svg",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "원주각의 증명",
      "이등변삼각형",
      "삼각형의 외각",
      "서술형"
    ],
    "content": "[서술형 2] 원 $O$ 위의 세 점 $A,B,P$에 대하여 $\\angle APB$가 예각이고 중심 $O$가 $\\angle APB$의 내부에 있을 때, 점 $P$를 지나는 지름 $\\overline{PQ}$를 그어 $\\angle QPA = a$, $\\angle QPB = b$라 하자. $\\angle APB = x$라 할 때, $\\angle AOB = 2x$임을 증명하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$2x$",
    "solution": "원 $O$의 반지름이므로 $\\overline{OP} = \\overline{OA} = \\overline{OB}$입니다.\n$\\triangle AOP$는 $\\overline{OP} = \\overline{OA}$인 이등변삼각형이므로 $\\angle OAP = \\angle OPA = a$입니다.\n$\\triangle AOP$의 한 외각 $\\angle QOA$는 이웃하지 않은 두 내각의 합과 같으므로\n$$\\angle QOA = \\angle OPA + \\angle OAP = a + a = 2a$$\n입니다.\n같은 방법으로 $\\triangle BOP$는 $\\overline{OP} = \\overline{OB}$인 이등변삼각형이므로 $\\angle OBP = \\angle OPB = b$이고,\n$$\\angle QOB = \\angle OPB + \\angle OBP = b + b = 2b$$\n입니다.\n중심 $O$가 $\\angle APB$의 내부에 있으므로 $\\angle APB = a + b = x$이고,\n$$\\angle AOB = \\angle QOA + \\angle QOB = 2a + 2b = 2(a + b) = 2x$$\n가 성립합니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각 정리에서 중심 O가 각의 내부에 놓인 경우를 이등변삼각형과 외각 성질로 증명하는 서술형 문항",
    "primaryMethod": "△AOP, △BOP가 이등변삼각형임을 이용해 ∠QOA=2a, ∠QOB=2b를 보이고 합하여 2x를 유도한다.",
    "decisiveStep": "∠QOA=2a, ∠QOB=2b => ∠AOB = 2(a+b) = 2x",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_22"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-075",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "원주각",
      "부채꼴의 넓이",
      "직각이등변삼각형",
      "서술형"
    ],
    "content": "[서술형 3] 원 $O$ 위의 점 $P, Q$와 현 $\\overline{AB}$, 작은 호 $\\overset{\\frown}{CD}$에 대하여 호 $\\overset{\\frown}{CD}$에 대한 원주각 $\\angle CPD = 20^\\circ$이고 부채꼴 $OCD$의 넓이가 $16\\pi$이다. 또한 $\\overline{AB} = 12\\sqrt{2}$일 때, $\\angle AQB$의 크기를 구하는 과정을 서술하시오. (단, 점 $Q$는 중심 $O$와 같은 쪽의 큰 호 $\\overset{\\frown}{AB}$ 위에 있다.) [4점]",
    "choices": [],
    "answer": "$45^\\circ$",
    "solution": "호 $\\overset{\\frown}{CD}$에 대한 원주각이 $\\angle CPD = 20^\\circ$이므로 중심각은 $\\angle COD = 2 \\times 20^\\circ = 40^\\circ$입니다.\n원 $O$의 반지름을 $r$이라 하면 부채꼴 $OCD$의 넓이가 $16\\pi$이므로\n$$\\pi r^2 \\times \\dfrac{40^\\circ}{360^\\circ} = \\dfrac{1}{9}\\pi r^2 = 16\\pi \\implies r^2 = 144 \\implies r = 12$$\n입니다.\n$\\triangle OAB$에서 $\\overline{OA} = \\overline{OB} = 12$이고 $\\overline{AB} = 12\\sqrt{2}$이므로\n$$\\overline{OA}^2 + \\overline{OB}^2 = 12^2 + 12^2 = 288 = (12\\sqrt{2})^2 = \\overline{AB}^2$$\n이 성립합니다.\n따라서 $\\angle AOB = 90^\\circ$이고, 같은 호 $\\overset{\\frown}{AB}$에 대한 원주각 $\\angle AQB$의 크기는\n$$\\angle AQB = \\dfrac{1}{2}\\angle AOB = \\dfrac{1}{2} \\times 90^\\circ = 45^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_기말_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각과 부채꼴 넓이로 반지름을 구하고 직각이등변삼각형 판별로 원주각을 구하는 서술형 문항",
    "primaryMethod": "∠COD=40°와 부채꼴 넓이 16π로 r=12를 구하고, 피타고라스 정리 역으로 ∠AOB=90°, ∠AQB=45°를 구한다.",
    "decisiveStep": "r=12 => 12^2+12^2=(12√2)^2 => ∠AOB=90° => ∠AQB=45°",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_23"
    },
    "image": "assets/images/23_풍덕중_2학기_기말_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
      "분산",
      "표준편차",
      "서술형"
    ],
    "content": "[서술형 4] 다음은 학생 $6$명이 일주일 동안 푼 수학 문제집의 쪽수를 조사한 자료이다. 이 자료의 평균이 $16$쪽일 때, $x$의 값과 이 자료의 분산 및 표준편차를 구하는 과정을 각각 서술하시오. [6점]<br>$$\\text{변량 : } 12,\\ 15,\\ 18,\\ 14,\\ x,\\ 17$$",
    "choices": [],
    "answer": "$x = 20$, 분산 $7$, 표준편차 $\\sqrt{7}$",
    "solution": "자료의 평균이 $16$이므로\n$$\\dfrac{12 + 15 + 18 + 14 + x + 17}{6} = 16 \\implies 76 + x = 96 \\implies x = 20$$\n입니다.\n평균 $16$에 대한 각 변량의 편차는 순서대로\n$$-4,\\ -1,\\ 2,\\ -2,\\ 4,\\ 1$$\n이고, 편차의 제곱의 합은\n$$(-4)^2 + (-1)^2 + 2^2 + (-2)^2 + 4^2 + 1^2 = 16 + 1 + 4 + 4 + 16 + 1 = 42$$\n입니다.\n따라서 분산은 $\\dfrac{42}{6} = 7$이고, 표준편차는 $\\sqrt{7}$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균 조건으로 미지 변량 x를 먼저 구한 뒤 편차 제곱 평균으로 분산과 표준편차를 구하는 서술형 문항",
    "primaryMethod": "평균 16으로 x=20을 구하고, 편차 제곱 합 42를 6으로 나누어 분산 7과 표준편차 √7을 구한다.",
    "decisiveStep": "x=20 => 편차 제곱 합 42 => 분산 7, 표준편차 √7",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "ACTIVE",
      "uid": "PENDING_23_PD_2F_U2_24"
    },
    "rpmPrimaryRecordId": "M3-RPM-084",
    "problemTypeKey": null,
    "templateKey": null
  }
];
