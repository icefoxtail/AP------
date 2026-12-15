window.examTitle = "22_팔마중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2022 팔마중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "22_팔마중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/22_팔마중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100,
  "ans_seq": [
    4,
    2,
    1,
    5,
    2,
    3,
    1,
    1,
    2,
    4,
    1,
    3,
    1,
    3,
    5,
    3,
    2,
    4,
    5,
    4,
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
      "원주각",
      "중심각"
    ],
    "content": "그림의 원 $O$에서 두 점 $P, Q$가 큰 호 $\\overset{\\frown}{AB}$ 위에 있고 $\\angle AOB + \\angle APB + \\angle AQB = 148^\\circ$일 때, 중심각 $\\angle AOB$의 크기는? [3점]",
    "choices": [
      "$37^\\circ$",
      "$54^\\circ$",
      "$68^\\circ$",
      "$74^\\circ$",
      "$111^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\angle APB$와 $\\angle AQB$는 모두 작은 호 $\\overset{\\frown}{AB}$에 대한 원주각이므로 $\\angle APB = \\angle AQB = \\alpha$라 하면, 같은 호에 대한 중심각은 원주각의 $2$배이므로 $\\angle AOB = 2\\alpha$입니다.\n주어진 조건에서\n$$2\\alpha + \\alpha + \\alpha = 148^\\circ \\implies 4\\alpha = 148^\\circ \\implies \\alpha = 37^\\circ$$\n입니다. 따라서 $\\angle AOB = 2 \\times 37^\\circ = 74^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심각과 두 원주각의 합이 주어졌을 때 중심각을 방정식으로 구하는 문항",
    "primaryMethod": "원주각을 α로 두면 중심각이 2α이므로 4α=148°에서 ∠AOB=74°를 구한다.",
    "decisiveStep": "4α = 148° => α = 37° => ∠AOB = 74°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_01"
    },
    "image": "assets/images/22_팔마중_2학기_기말_중3_유사2/q01-problem.svg",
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
      "현의 길이",
      "원주각"
    ],
    "content": "그림의 원 위에 다섯 점 $A,B,C,D,E$가 이 순서로 놓여 있다. $\\overline{BC} = \\overline{CD}$이고 호 $\\overset{\\frown}{BCD}$에 대한 원주각 $\\angle BED = 64^\\circ$일 때, $\\angle BAC$의 크기는? [3점]",
    "choices": [
      "$16^\\circ$",
      "$32^\\circ$",
      "$40^\\circ$",
      "$48^\\circ$",
      "$64^\\circ$"
    ],
    "answer": "②",
    "solution": "길이가 같은 두 현에 대한 호의 크기는 같으므로 $\\overset{\\frown}{BC} = \\overset{\\frown}{CD}$입니다.\n따라서 두 호 $\\overset{\\frown}{BC}, \\overset{\\frown}{CD}$에 대한 원주각의 크기는 같고,\n$$\\angle BAC = \\angle CAD = \\dfrac{1}{2}\\angle BAD$$\n입니다. 한편 $\\angle BAD$와 $\\angle BED$는 모두 호 $\\overset{\\frown}{BCD}$에 대한 원주각이므로 $\\angle BAD = \\angle BED = 64^\\circ$입니다.\n그러므로 $\\angle BAC = \\dfrac{1}{2} \\times 64^\\circ = 32^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_기말_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호 BCD의 원주각이 주어졌을 때 같은 현에 대응하는 원주각 ∠BAC를 역산하는 문항",
    "primaryMethod": "∠BAD=∠BED=64°를 구하고 BC=CD이므로 절반인 ∠BAC=32°를 구한다.",
    "decisiveStep": "∠BAD = 64° => ∠BAC = 32°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_02"
    },
    "image": "assets/images/22_팔마중_2학기_기말_중3_유사2/q02-problem.svg",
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
      "접선과 현이 이루는 각"
    ],
    "content": "그림과 같이 직선 $AT$가 점 $A$에서 원 $O$에 접하고, $\\triangle ABC$가 원 $O$에 내접한다. $\\angle BAC = 48^\\circ$, $\\angle ACB = 57^\\circ$일 때, 접선 $AT$의 $C$쪽 방향과 현 $AC$가 이루는 예각 $\\angle CAT$의 크기는? [3점]",
    "choices": [
      "$75^\\circ$",
      "$65^\\circ$",
      "$57^\\circ$",
      "$48^\\circ$",
      "$42^\\circ$"
    ],
    "answer": "①",
    "solution": "$\\triangle ABC$의 세 내각의 크기의 합은 $180^\\circ$이므로\n$$\\angle ABC = 180^\\circ - (48^\\circ + 57^\\circ) = 75^\\circ$$\n입니다.\n접선 $AT$와 현 $AC$가 이루는 각의 크기는 그 각의 내부에 있는 호 $\\overset{\\frown}{AC}$에 대한 원주각의 크기와 같으므로\n$$\\angle CAT = \\angle ABC = 75^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 두 내각이 주어졌을 때 접선과 현이 이루는 각을 역으로 구하는 문항",
    "primaryMethod": "△ABC에서 ∠ABC=75°를 구한 뒤 접선-현 각 성질로 ∠CAT=75°를 구한다.",
    "decisiveStep": "∠ABC = 180° - (48°+57°) = 75° = ∠CAT",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_03"
    },
    "image": "assets/images/22_팔마중_2학기_기말_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
      "호의 길이와 원주각"
    ],
    "content": "그림의 원에서 $\\overset{\\frown}{BC} = \\overset{\\frown}{CD}$이고, $\\overline{CB}$의 연장선 위의 점 $E$에 대하여 $\\angle EBA = 82^\\circ$, $\\angle BAC = 36^\\circ$일 때, $\\angle ACD$의 크기는? [4점]",
    "choices": [
      "$36^\\circ$",
      "$46^\\circ$",
      "$54^\\circ$",
      "$58^\\circ$",
      "$62^\\circ$"
    ],
    "answer": "⑤",
    "solution": "$E, B, C$가 한 직선 위에 있으므로 $\\angle ABC = 180^\\circ - 82^\\circ = 98^\\circ$입니다.\n$\\angle ABC$는 호 $\\overset{\\frown}{ADC}$에 대한 원주각이므로 호 $\\overset{\\frown}{ADC}$에 대한 중심각의 크기는 $2 \\times 98^\\circ = 196^\\circ$입니다.\n한편 $\\angle BAC = 36^\\circ$는 호 $\\overset{\\frown}{BC}$에 대한 원주각이고 $\\overset{\\frown}{BC} = \\overset{\\frown}{CD}$이므로, 호 $\\overset{\\frown}{CD}$에 대한 중심각의 크기는 $2 \\times 36^\\circ = 72^\\circ$입니다.\n따라서 호 $\\overset{\\frown}{AD}$에 대한 중심각의 크기는 $196^\\circ - 72^\\circ = 124^\\circ$이므로 $\\angle ACD = \\dfrac{124^\\circ}{2} = 62^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외각 ∠EBA가 주어졌을 때 같은 호 조건을 이용해 원주각 ∠ACD를 역산하는 문항",
    "primaryMethod": "∠ABC=98°에서 호 ADC 중심각 196°를 구하고, 호 CD 중심각 72°를 빼서 ∠ACD=62°를 구한다.",
    "decisiveStep": "호 AD = 196° - 72° = 124° => ∠ACD = 62°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_04"
    },
    "image": "assets/images/22_팔마중_2학기_기말_중3_유사2/q04-problem.svg",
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
      "접선과 현이 이루는 각",
      "원에 내접하는 사각형"
    ],
    "content": "그림과 같이 사각형 $ABCD$가 원 $O$에 내접하고 직선 $LM$은 점 $A$에서의 접선이다. $\\overline{AD} = \\overline{BD}$이고 $\\angle BCD - \\angle ABD = 64^\\circ$일 때, 접선 $LM$과 현 $AD$가 이루는 예각의 크기는? [4점]",
    "choices": [
      "$52^\\circ$",
      "$58^\\circ$",
      "$62^\\circ$",
      "$64^\\circ$",
      "$68^\\circ$"
    ],
    "answer": "②",
    "solution": "접선 $l$과 현 $AD$가 이루는 예각의 크기를 $x$라 하면, 접선과 현이 이루는 각의 성질에 의해 $\\angle ABD = x$입니다.\n$\\overline{AD} = \\overline{BD}$이므로 $\\triangle ABD$는 이등변삼각형이고 $\\angle BAD = \\angle ABD = x$입니다.\n사각형 $ABCD$가 원에 내접하므로 $\\angle BCD = 180^\\circ - \\angle BAD = 180^\\circ - x$입니다.\n주어진 조건 $\\angle BCD - \\angle ABD = 64^\\circ$에 대입하면\n$$(180^\\circ - x) - x = 64^\\circ \\implies 2x = 116^\\circ \\implies x = 58^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 각의 차가 주어졌을 때 접선-현 각을 미지수 x로 놓고 일차방정식으로 역산하는 심화 문항",
    "primaryMethod": "접선-현 각 x로 ∠ABD=x, ∠BCD=180°-x를 표현하고 차 64° 방정식을 풀어 x=58°를 구한다.",
    "decisiveStep": "(180° - x) - x = 64° => x = 58°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_05"
    },
    "image": "assets/images/22_팔마중_2학기_기말_중3_유사2/q05-problem.svg",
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
    "variationType": "ADVANCED",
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
    "content": "그림과 같이 $\\square ABCD$는 원 $O$에 내접하고, $\\overline{CD}$의 연장선과 점 $A$에서의 접선의 교점을 $P$라 하자. 세 점 $C,D,P$는 이 순서로 한 직선 위에 있다. $\\angle CAD = 36^\\circ$, $\\angle APD = 42^\\circ$일 때, $\\angle ABC$의 크기는? [4점]",
    "choices": [
      "$78^\\circ$",
      "$81^\\circ$",
      "$87^\\circ$",
      "$90^\\circ$",
      "$93^\\circ$"
    ],
    "answer": "③",
    "solution": "$\\angle ABC = \\theta$라 하자. 사각형 $ABCD$가 원에 내접하므로 $\\angle ADC = 180^\\circ - \\theta$이고, $C, D, P$가 한 직선 위에 있으므로 $\\angle ADP = \\theta$입니다.\n$\\triangle APD$에서 $\\angle PAD = 180^\\circ - \\theta - 42^\\circ = 138^\\circ - \\theta$입니다.\n접선 $PA$와 현 $AD$가 이루는 각은 호 $\\overset{\\frown}{AD}$에 대한 원주각과 같으므로 $\\angle ACD = \\angle PAD = 138^\\circ - \\theta$입니다.\n이제 $\\triangle ACD$의 세 내각의 합에서\n$$\\angle CAD = 180^\\circ - (180^\\circ - \\theta) - (138^\\circ - \\theta) = 2\\theta - 138^\\circ$$\n이고 $\\angle CAD = 36^\\circ$이므로 $2\\theta - 138^\\circ = 36^\\circ \\implies 2\\theta = 174^\\circ \\implies \\theta = 87^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠CAD가 주어졌을 때 내접 사각형 대각, 접선-현 각, 삼각형 내각 합을 연립해 ∠ABC를 역산하는 심화 문항",
    "primaryMethod": "∠ABC=θ로 두어 ∠PAD=∠ACD=138°-θ를 구하고 △ACD 내각 합으로 2θ-138°=36°을 풀어 θ=87°를 구한다.",
    "decisiveStep": "2θ - 138° = 36° => θ = 87°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_06"
    },
    "image": "assets/images/22_팔마중_2학기_기말_중3_유사2/q06-problem.svg",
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
      "호의 길이와 원주각",
      "삼각형의 외각"
    ],
    "content": "그림과 같이 원 위의 네 점 $A, B, C, D$에 대하여 두 직선 $AD$, $BC$의 교점을 $P$라 하자. 세 점 $P,D,A$와 세 점 $P,C,B$는 각각 이 순서로 한 직선 위에 있다. $\\overset{\\frown}{AB}$, $\\overset{\\frown}{CD}$의 길이가 각각 원주의 $\\dfrac{1}{3}$, $\\dfrac{1}{9}$일 때, $\\angle APB$의 크기는? [4점]",
    "choices": [
      "$40^\\circ$",
      "$36^\\circ$",
      "$30^\\circ$",
      "$25^\\circ$",
      "$20^\\circ$"
    ],
    "answer": "①",
    "solution": "$\\overset{\\frown}{AB}$는 원주의 $\\dfrac{1}{3}$이므로 중심각의 크기는 $360^\\circ \\times \\dfrac{1}{3} = 120^\\circ$이고, 이에 대한 원주각 $\\angle ADB = 60^\\circ$입니다.\n$\\overset{\\frown}{CD}$는 원주의 $\\dfrac{1}{9}$이므로 중심각의 크기는 $360^\\circ \\times \\dfrac{1}{9} = 40^\\circ$이고, 이에 대한 원주각 $\\angle DBC = 20^\\circ$입니다.\n$\\triangle PBD$에서 $\\angle ADB$는 한 외각이므로\n$$\\angle ADB = \\angle APB + \\angle DBC \\implies 60^\\circ = \\angle APB + 20^\\circ$$\n따라서 $\\angle APB = 40^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주 비율이 다른 두 호에 대해 2015 개정 교육과정에 맞게 원주각과 삼각형의 외각으로 할선 교각을 구하는 문항",
    "primaryMethod": "호 AB 원주각 60°와 호 CD 원주각 20°를 구한 뒤 △PBD의 외각 성질로 ∠APB=40°를 구한다.",
    "decisiveStep": "∠ADB=60°, ∠DBC=20° => ∠APB = 60°-20° = 40°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_07"
    },
    "image": "assets/images/22_팔마중_2학기_기말_중3_유사2/q07-problem.svg",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "접선과 중심각",
      "호의 길이 비와 원주각"
    ],
    "content": "그림과 같이 원 $O$ 밖의 점 $P$에서 원 $O$에 그은 두 접선의 접점을 각각 $A, B$라 하자. $\\angle APB = 60^\\circ$이고 큰 호 $\\overset{\\frown}{AB}$ 위의 점 $C$에 대하여 $\\overset{\\frown}{AC} : \\overset{\\frown}{BC} = 3 : 5$일 때, $\\angle BAC$의 크기는? [4점]",
    "choices": [
      "$75^\\circ$",
      "$72^\\circ$",
      "$60^\\circ$",
      "$50^\\circ$",
      "$45^\\circ$"
    ],
    "answer": "①",
    "solution": "접점에서 반지름과 접선은 수직이므로 $\\angle OAP = \\angle OBP = 90^\\circ$이고, 사각형 $OAPB$에서 중심각 $\\angle AOB = 180^\\circ - 60^\\circ = 120^\\circ$입니다.\n따라서 큰 호 $\\overset{\\frown}{ACB}$에 대한 중심각의 크기는 $360^\\circ - 120^\\circ = 240^\\circ$입니다.\n$\\overset{\\frown}{AC} : \\overset{\\frown}{BC} = 3 : 5$이므로 호 $\\overset{\\frown}{BC}$에 대한 중심각의 크기는\n$$240^\\circ \\times \\dfrac{5}{3 + 5} = 150^\\circ$$\n입니다. $\\angle BAC$는 호 $\\overset{\\frown}{BC}$에 대한 원주각이므로 $\\angle BAC = \\dfrac{150^\\circ}{2} = 75^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선이 이루는 각 60°와 비 3:5를 이용해 큰 쪽 호 BC에 대한 원주각 ∠BAC를 구하는 심화 문항",
    "primaryMethod": "큰 호 ACB 중심각 240°를 3:5로 비례배분해 호 BC=150°를 구하고 절반인 ∠BAC=75°를 구한다.",
    "decisiveStep": "큰 호 240° × 5/8 = 150° => ∠BAC = 75°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_08"
    },
    "image": "assets/images/22_팔마중_2학기_기말_중3_유사2/q08-problem.svg",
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
    "variationType": "ADVANCED",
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
    "content": "그림과 같이 $\\square ABCD$가 원 $O$에 내접하고, 두 직선 $BA$와 $CD$의 연장선의 교점을 $E$, 두 직선 $AD$와 $BC$의 연장선의 교점을 $F$라 하자. 점 $A,D$는 각각 선분 $BE,CE$ 위에 있고, 점 $D,C$는 각각 선분 $AF,BF$ 위에 있다. $\\angle E = 42^\\circ$, $\\angle F = 24^\\circ$일 때, $\\angle ABC$의 크기는? [4점]",
    "choices": [
      "$51^\\circ$",
      "$57^\\circ$",
      "$60^\\circ$",
      "$62^\\circ$",
      "$66^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\angle ABC = x$라 하자.\n$\\triangle EBC$에서 $\\angle E = 42^\\circ$, $\\angle EBC = x$이므로 $\\angle BCD = 180^\\circ - 42^\\circ - x = 138^\\circ - x$입니다.\n$B, C, F$가 한 직선 위에 있으므로 $\\angle FCD = 180^\\circ - \\angle BCD = 42^\\circ + x$입니다.\n한편 $\\square ABCD$가 원에 내접하므로 $\\angle ADC = 180^\\circ - x$이고, $A, D, F$가 한 직선 위에 있으므로 $\\angle FDC = 180^\\circ - \\angle ADC = x$입니다.\n따라서 $\\triangle FCD$의 세 내각의 합에서\n$$24^\\circ + x + (42^\\circ + x) = 180^\\circ \\implies 2x = 114^\\circ \\implies x = 57^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 연장선 교각이 주어졌을 때 내접 사각형 대각과 삼각형 내각 합만으로 ∠ABC를 구하는 2015 개정 교육과정 준수 심화 문항",
    "primaryMethod": "∠ABC=x로 두고 △EBC와 △FCD의 내각 합, 내접 사각형 외각 성질로 2x+66°=180°을 풀어 x=57°를 구한다.",
    "decisiveStep": "24° + x + (42° + x) = 180° => x = 57°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_09"
    },
    "image": "assets/images/22_팔마중_2학기_기말_중3_유사2/q09-problem.svg",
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
      "네 점이 한 원 위에 있을 조건",
      "지름에 대한 원주각",
      "삼각형의 외각"
    ],
    "content": "그림과 같이 두 선분 $AC, BD$의 교점을 $P$, $\\overline{BC}$의 중점을 $Q$라 하자. $\\angle BAC = \\angle BDC = 90^\\circ$이고 $\\angle AQD = 64^\\circ$일 때, $\\angle APD$의 크기는? [4점]",
    "choices": [
      "$110^\\circ$",
      "$116^\\circ$",
      "$118^\\circ$",
      "$122^\\circ$",
      "$128^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\angle BAC = \\angle BDC = 90^\\circ$이므로 네 점 $A, B, C, D$는 $\\overline{BC}$를 지름으로 하는 한 원 위에 있고, $\\overline{BC}$의 중점 $Q$는 이 원의 중심입니다.\n중심각 $\\angle AQD = 64^\\circ$이므로 호 $\\overset{\\frown}{AD}$에 대한 원주각 $\\angle ACD = \\dfrac{64^\\circ}{2} = 32^\\circ$입니다.\n$\\triangle PDC$에서 $\\angle PDC = \\angle BDC = 90^\\circ$이고 $\\angle PCD = \\angle ACD = 32^\\circ$이므로 외각의 성질에 의해\n$$\\angle APD = \\angle PDC + \\angle PCD = 90^\\circ + 32^\\circ = 122^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심각 ∠AQD가 주어졌을 때 지름 원주각과 삼각형 외각으로 ∠APD를 역산하는 문항",
    "primaryMethod": "A,B,C,D가 BC를 지름으로 하는 원 위 점임을 확인하고 ∠ACD=32°와 외각 성질로 ∠APD=122°를 구한다.",
    "decisiveStep": "∠ACD=32°, ∠PDC=90° => ∠APD=122°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_10"
    },
    "image": "assets/images/22_팔마중_2학기_기말_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-076",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
      "평균",
      "대푯값"
    ],
    "content": "다음 표는 학생 $6$명이 한 달 동안 한 봉사활동 시간을 조사하여 나타낸 것이다. $6$명의 봉사활동 시간의 평균이 $11$시간일 때, 학생 $C$의 봉사활동 시간은? [3점]<br>학생 $A$: $8$시간, 학생 $B$: $12$시간, 학생 $C$: $x$시간, 학생 $D$: $15$시간, 학생 $E$: $9$시간, 학생 $F$: $10$시간",
    "choices": [
      "$12$시간",
      "$11$시간",
      "$10$시간",
      "$9$시간",
      "$8$시간"
    ],
    "answer": "①",
    "solution": "$6$명의 봉사활동 시간의 평균이 $11$시간이므로 전체 합은 $11 \\times 6 = 66$시간입니다.\n학생 $C$를 제외한 다섯 학생의 봉사활동 시간의 합은 $8 + 12 + 15 + 9 + 10 = 54$시간이므로, 학생 $C$의 봉사활동 시간은 $66 - 54 = 12$시간입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6명의 평균 조건으로부터 미지 학생의 값을 구하는 기본 문항",
    "primaryMethod": "평균×6=66에서 나머지 5명의 합 54를 빼서 12시간을 구한다.",
    "decisiveStep": "66 - 54 = 12시간",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_11"
    },
    "rpmPrimaryRecordId": "M3-RPM-081",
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
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "평균",
      "대푯값"
    ],
    "content": "$3$개의 변량 $3a + 1$, $3b + 4$, $3c + 7$의 평균이 $22$일 때, $3$개의 변량 $a, b, c$의 평균은? [4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$3$개의 변량 $3a + 1$, $3b + 4$, $3c + 7$의 평균이 $22$이므로 세 변량의 합은 $22 \\times 3 = 66$입니다.\n$$(3a + 1) + (3b + 4) + (3c + 7) = 3(a + b + c) + 12 = 66$$\n이므로 $3(a + b + c) = 54$, 즉 $a + b + c = 18$입니다.\n따라서 $a, b, c$의 평균은 $\\dfrac{18}{3} = 6$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변형된 세 변량의 평균이 주어졌을 때 원래 세 변량의 평균을 역산하는 문항",
    "primaryMethod": "총합 3(a+b+c)+12=66에서 a+b+c=18을 구해 평균 6을 얻는다.",
    "decisiveStep": "3(a+b+c)+12=66 => (a+b+c)/3 = 6",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_12"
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
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "중앙값",
      "최빈값"
    ],
    "content": "다음 $9$개의 자료의 중앙값을 $a$, 모든 최빈값의 합을 $b$라 할 때, $a + b$의 값은? [4점]<br>$$7,\\; 14,\\; 9,\\; 11,\\; 14,\\; 18,\\; 9,\\; 12,\\; 16$$",
    "choices": [
      "$35$",
      "$34$",
      "$32$",
      "$28$",
      "$23$"
    ],
    "answer": "①",
    "solution": "자료를 작은 값부터 순서대로 나열하면\n$$7,\\; 9,\\; 9,\\; 11,\\; 12,\\; 14,\\; 14,\\; 16,\\; 18$$\n입니다.\n자료의 개수가 $9$개이므로 중앙값 $a$는 $5$번째 값인 $12$입니다.\n가장 많이 나타나는 값은 각각 $2$번씩 등장하는 $9$와 $14$이므로 모든 최빈값의 합 $b = 9 + 14 = 23$입니다.\n따라서 $a + b = 12 + 23 = 35$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 개 자료에서 중앙값과 복수 최빈값의 합을 구해 더하는 문항",
    "primaryMethod": "정렬 후 5번째 값 a=12와 2회 등장한 최빈값 9, 14의 합 b=23을 구해 35를 얻는다.",
    "decisiveStep": "a=12, b=9+14=23 => a+b=35",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_13"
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
      "최빈값"
    ],
    "content": "다음은 두 카페 $A$와 $B$에서 각각 손님 $6$명이 음료를 주문하고 기다린 시간(단위: 분)을 조사하여 나타낸 것이다. 다음 설명 중 옳은 것은? [4점]<br>카페 $A$: $3,\\; 4,\\; 4,\\; 6,\\; 7,\\; 12$<br>카페 $B$: $4,\\; 5,\\; 5,\\; 6,\\; 8,\\; 8$",
    "choices": [
      "카페 $A$의 중앙값은 카페 $B$의 중앙값보다 크다.",
      "카페 $B$의 최빈값은 $5$분 하나뿐이다.",
      "카페 $A$와 카페 $B$의 평균은 서로 같다.",
      "카페 $A$의 중앙값과 최빈값은 서로 같다.",
      "카페 $A$와 카페 $B$의 중앙값의 합은 $11$분이다."
    ],
    "answer": "③",
    "solution": "카페 $A$의 자료 $3, 4, 4, 6, 7, 12$의 평균은 $\\dfrac{36}{6} = 6$분, 중앙값은 $\\dfrac{4 + 6}{2} = 5$분, 최빈값은 $4$분입니다.\n카페 $B$의 자료 $4, 5, 5, 6, 8, 8$의 평균은 $\\dfrac{36}{6} = 6$분, 중앙값은 $\\dfrac{5 + 6}{2} = 5.5$분, 최빈값은 $5$분과 $8$분입니다.\n따라서 카페 $A$와 카페 $B$의 평균은 모두 $6$분으로 서로 같습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집단의 평균·중앙값·최빈값을 비교하여 옳은 진술을 고르는 문항",
    "primaryMethod": "A(평균6, 중앙값5, 최빈값4)와 B(평균6, 중앙값5.5, 최빈값5·8)를 비교해 평균이 같음을 확인한다.",
    "decisiveStep": "A 평균=6, B 평균=6",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_14"
    },
    "rpmPrimaryRecordId": "M3-RPM-082",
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
      "중앙값"
    ],
    "content": "다음 두 조건을 모두 만족시키는 두 자연수 $a, b$에 대하여 $a + b$의 값은? (단, $a < b$) [4점]<br>(가) $5$개의 자료 $4, 8, 15, a, b$의 중앙값은 $9$이다.<br>(나) $6$개의 자료 $3, 6, 14, 18, a, b$의 중앙값은 $10.5$이다.",
    "choices": [
      "$17$",
      "$18$",
      "$19$",
      "$20$",
      "$21$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에서 $5$개 자료의 중앙값이 $9$이고 $4, 8, 15$에는 $9$가 없으므로 $a$ 또는 $b$ 중 하나가 $9$입니다.\n만약 $b = 9$라면 $a < 9$이므로 두 번째 자료 $3, 6, a, 9, 14, 18$의 중앙값은 $\\dfrac{a + 9}{2} < 9$가 되어 조건 (나)의 $10.5$가 될 수 없습니다.\n따라서 $a = 9$입니다.\n이제 두 번째 자료는 $3, 6, 9, 14, 18, b$이고 중앙값이 $10.5$이려면 가운데 두 값의 합이 $21$이어야 하므로 $9 < b < 14$이고 $\\dfrac{9 + b}{2} = 10.5$, 즉 $b = 12$입니다.\n그러므로 $a + b = 9 + 12 = 21$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 자료의 중앙값 조건을 동시에 만족하는 자연수 쌍을 경우 나누기로 좁혀 합을 구하는 문항",
    "primaryMethod": "조건 (가)에서 a=9임을 확정한 뒤 조건 (나)의 짝수 개 중앙값 (9+b)/2=10.5에서 b=12를 구한다.",
    "decisiveStep": "a=9, (9+b)/2=10.5 => b=12 => a+b=21",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_15"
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
      "최빈값"
    ],
    "content": "다음 $7$개의 자료의 평균이 $7$이고 $a = 2b$일 때, 이 자료의 최빈값은? [4점]<br>$$5,\\; 6,\\; 8,\\; 5,\\; 10,\\; a,\\; b$$",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$7$개 자료의 평균이 $7$이므로 총합은 $7 \\times 7 = 49$입니다.\n이미 주어진 다섯 수의 합은 $5 + 6 + 8 + 5 + 10 = 34$이므로 $a + b = 49 - 34 = 15$입니다.\n$a = 2b$를 대입하면 $3b = 15$이므로 $b = 5$, $a = 10$입니다.\n따라서 전체 자료는 $5, 5, 5, 6, 8, 10, 10$이고, 가장 많이 나타나는 값은 $5$이므로 최빈값은 $5$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균 조건과 비례식 조건(a=2b)을 연립해 미지수를 구한 뒤 최빈값을 판별하는 문항",
    "primaryMethod": "총합 49에서 a+b=15를 구하고 a=2b와 연립해 b=5, a=10을 얻은 뒤 최빈값 5를 찾는다.",
    "decisiveStep": "a+b=15, a=2b => b=5, a=10 => 최빈값 5",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_16"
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
      "편차"
    ],
    "content": "다음은 학생 $5$명의 과학 성적의 편차를 나타낸 것이다. 평균이 $80$점일 때, 성적이 가장 높은 학생과 가장 낮은 학생의 점수 차는? (단, $x$는 정수이다.) [4점]<br>$-3,\\quad x,\\quad x^2 - 1,\\quad 2,\\quad x^2 - 4$",
    "choices": [
      "$5$점",
      "$6$점",
      "$7$점",
      "$8$점",
      "$9$점"
    ],
    "answer": "②",
    "solution": "편차의 총합은 항상 $0$이므로\n$$-3 + x + (x^2 - 1) + 2 + (x^2 - 4) = 0 \\implies 2x^2 + x - 6 = 0$$\n$$(2x - 3)(x + 2) = 0$$\n$x$는 정수이므로 $x = -2$입니다.\n따라서 $5$명의 편차는 차례대로 $-3, -2, 3, 2, 0$이고, 가장 높은 편차와 가장 낮은 편차의 차는 $3 - (-3) = 6$이므로 점수 차는 $6$점입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식을 만족하는 정수 x를 구한 뒤 최고점과 최저점의 차를 구하도록 목표를 전환한 문항",
    "primaryMethod": "편차 합 0으로 2x²+x-6=0을 풀어 정수 x=-2를 구하고 최대 편차 3과 최소 편차 -3의 차 6점을 구한다.",
    "decisiveStep": "x=-2 => 편차 -3,-2,3,2,0 => 차 3-(-3)=6점",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_17"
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
      "표준편차",
      "분산"
    ],
    "content": "다음 $5$개의 자료의 표준편차는? (단, $m > 0$) [4점]<br>$$m,\\; 3m,\\; 5m,\\; 7m,\\; 9m$$",
    "choices": [
      "$\\sqrt{2}m$",
      "$2m$",
      "$\\sqrt{6}m$",
      "$2\\sqrt{2}m$",
      "$4m$"
    ],
    "answer": "④",
    "solution": "자료 $m, 3m, 5m, 7m, 9m$의 평균은 $\\dfrac{25m}{5} = 5m$입니다.\n각 변량의 편차는 $-4m, -2m, 0, 2m, 4m$이므로 분산은\n$$\\dfrac{(-4m)^2 + (-2m)^2 + 0^2 + (2m)^2 + (4m)^2}{5} = \\dfrac{40m^2}{5} = 8m^2$$\n입니다.\n$m > 0$이므로 구하는 표준편차는 $\\sqrt{8m^2} = 2\\sqrt{2}m$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자 m을 포함한 등차 수열 자료의 표준편차를 구하는 문항",
    "primaryMethod": "평균 5m에서 편차(-4m,-2m,0,2m,4m) 제곱 평균으로 분산 8m²와 표준편차 2√2m을 구한다.",
    "decisiveStep": "평균 5m => 분산 8m² => 표준편차 2√2m",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_18"
    },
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
      "곱셈 공식의 변형"
    ],
    "content": "$3$개의 자료 $4, 8, 11$에 $2$개의 자료 $a, b$를 추가하여 $5$개의 자료의 평균과 분산을 구하였더니 평균이 $7$, 분산이 $6$이었다. $|a - b|$의 값은? [4점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$5$개 자료의 평균이 $7$이므로 총합은 $35$이고, $a + b = 35 - (4 + 8 + 11) = 12$입니다.\n분산이 $6$이므로 편차 제곱의 총합은 $6 \\times 5 = 30$입니다.\n기존 세 자료 $4, 8, 11$의 편차는 $-3, 1, 4$이므로 편차 제곱의 합은 $(-3)^2 + 1^2 + 4^2 = 26$입니다.\n따라서 $(a - 7)^2 + (b - 7)^2 = 30 - 26 = 4$이고, $(a - 7) + (b - 7) = (a + b) - 14 = -2$입니다.\n$u = a - 7$, $v = b - 7$이라 하면 $u + v = -2$, $u^2 + v^2 = 4$이므로 $2uv = (-2)^2 - 4 = 0$, 즉 $uv = 0$입니다.\n그러므로 $|a - b| = |u - v| = \\sqrt{(u + v)^2 - 4uv} = \\sqrt{4 - 0} = 2$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "추가된 두 자료의 곱 대신 두 자료의 차 |a-b|를 구하도록 목표를 전환한 문항",
    "primaryMethod": "a+b=12와 잔여 편차 제곱합 (a-7)²+(b-7)²=4를 연립해 |a-b|=2를 구한다.",
    "decisiveStep": "u+v=-2, u²+v²=4 => |u-v| = 2",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_19"
    },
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
      "조건부 비율"
    ],
    "content": "다음은 학생 $20$명의 $1$차($x$회), $2$차($y$회) 줄넘기 기록의 순서쌍 $(x, y)$를 나타낸 것이다. $1$차 기록이 $10$회 이상인 학생 중에서 $2$차 기록이 $12$회 이상인 학생의 비율은? [4점]<br>$(7, 9), (8, 10), (8, 11), (8, 12)$<br>$(9, 8), (9, 10), (9, 12), (9, 13)$<br>$(10, 9), (10, 12), (10, 14), (11, 10)$<br>$(11, 13), (11, 15), (12, 11), (12, 12)$<br>$(12, 14), (13, 10), (13, 13), (14, 15)$",
    "choices": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "④",
    "solution": "전체 $20$개의 순서쌍 중 $1$차 기록 $x$가 $10$회 이상($x \\ge 10$)인 학생은\n$$(10, 9),\\; (10, 12),\\; (10, 14),\\; (11, 10),\\; (11, 13),\\; (11, 15),\\; (12, 11),\\; (12, 12),\\; (12, 14),\\; (13, 10),\\; (13, 13),\\; (14, 15)$$\n의 $12$명입니다.\n이 $12$명 중에서 $2$차 기록 $y$가 $12$회 이상($y \\ge 12$)인 학생은\n$$(10, 12),\\; (10, 14),\\; (11, 13),\\; (11, 15),\\; (12, 12),\\; (12, 14),\\; (13, 13),\\; (14, 15)$$\n의 $8$명입니다.\n따라서 구하는 비율은 $\\dfrac{8}{12} = \\dfrac{2}{3}$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "줄넘기 기록 순서쌍 자료에서 조건부 비율을 직접 산출하는 문항",
    "primaryMethod": "x>=10인 12명을 먼저 추려낸 뒤 그중 y>=12인 8명의 비율 8/12=2/3를 구한다.",
    "decisiveStep": "x>=10 (12명) 중 y>=12 (8명) => 8/12 = 2/3",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_20"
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
      "상관관계"
    ],
    "content": "다음 보기 중 두 변량 사이에 상관관계가 없는 것만을 있는 대로 고른 것은? [4점]<br>ㄱ. 학생의 출석 번호와 수학 성적<br>ㄴ. 산의 해발 고도와 기온<br>ㄷ. 자동차의 주행 거리와 연료 소비량<br>ㄹ. 거주 지역의 우편번호와 평균 통학 시간<br>ㅁ. 독서 시간과 어휘력 점수",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㅁ",
      "ㄱ, ㄹ, ㅁ",
      "ㄱ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. 출석 번호와 수학 성적 사이에는 뚜렷한 상관관계가 없습니다.\nㄴ. 해발 고도가 높아질수록 기온이 낮아지므로 음의 상관관계가 있습니다.\nㄷ. 주행 거리가 길어질수록 연료 소비량이 늘어나므로 양의 상관관계가 있습니다.\nㄹ. 우편번호와 평균 통학 시간 사이에는 뚜렷한 상관관계가 없습니다.\nㅁ. 독서 시간이 많을수록 어휘력 점수가 높아지는 경향이 있으므로 양의 상관관계가 있습니다.\n따라서 상관관계가 없는 것은 ㄱ, ㄹ입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 상관관계를 묻는 원본에서 상관관계가 없는 변량 쌍을 판별하도록 전환한 문항",
    "primaryMethod": "ㄱ~ㅁ의 상관관계 유무와 부호를 판정해 관계가 없는 ㄱ, ㄹ을 고른다.",
    "decisiveStep": "ㄱ(없음), ㄴ(음), ㄷ(양), ㄹ(없음), ㅁ(양) => ㄱ, ㄹ",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_21"
    },
    "rpmPrimaryRecordId": "M3-RPM-092",
    "problemTypeKey": null,
    "templateKey": null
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
      "접선과 중심각",
      "원주각",
      "서술형"
    ],
    "content": "[서술형 1] 원 $O$ 밖의 한 점 $P$에서 이 원에 그은 두 접선의 접점을 $A, B$라 하고, $\\angle APB = 64^\\circ$라 하자. 작은 호 $\\overset{\\frown}{AB}$ 위의 한 점 $C$에 대하여 $\\angle ACB$의 크기를 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$122^\\circ$",
    "solution": "접점에서 반지름과 접선은 수직이므로 $\\angle OAP = \\angle OBP = 90^\\circ$입니다.\n사각형 $OAPB$의 네 내각의 합은 $360^\\circ$이므로 작은 호 $\\overset{\\frown}{AB}$에 대한 중심각은\n$$\\angle AOB = 180^\\circ - 64^\\circ = 116^\\circ$$\n입니다.\n점 $C$가 작은 호 $\\overset{\\frown}{AB}$ 위에 있으므로 $\\angle ACB$는 큰 호 $\\overset{\\frown}{AB}$에 대한 원주각입니다.\n큰 호 $\\overset{\\frown}{AB}$에 대한 중심각의 크기는 $360^\\circ - 116^\\circ = 244^\\circ$이므로 구하는 각의 크기는\n$$\\angle ACB = \\dfrac{244^\\circ}{2} = 122^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 ∠ACB에서 ∠P를 구하는 과정을 역전시켜 ∠P=64°에서 둔각 원주각 ∠ACB를 구하는 서술형 문항",
    "primaryMethod": "사각형 OAPB에서 ∠AOB=116°를 구한 뒤 큰 호 중심각 244°의 절반 122°를 구한다.",
    "decisiveStep": "∠AOB=116° => 큰 호=244° => ∠ACB=122°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_22"
    },
    "image": "assets/images/22_팔마중_2학기_기말_중3_유사2/q22-problem.svg",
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
      "각의 이등분선",
      "서술형"
    ],
    "content": "[서술형 2] 원에 내접하는 $\\triangle ABC$에서 $\\overline{BC}$의 연장선과 원 위의 점 $A$를 지나는 접선의 교점을 $D$라 하자. 세 점 $B,C,D$는 이 순서로 한 직선 위에 있다. $\\angle ADB$의 이등분선과 $\\overline{AB}$의 교점을 $E$라 할 때, $\\angle AED = 62^\\circ$이면 $\\angle BAC$의 크기는 몇 도인지 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$56^\\circ$",
    "solution": "$\\angle BAC = \\alpha$, $\\angle ABC = \\beta$라 하자.\n$\\triangle ABC$에서 $\\angle ACB = 180^\\circ - (\\alpha + \\beta)$이고, 접선 $AD$와 현 $AC$가 이루는 각은 호 $\\overset{\\frown}{AC}$에 대한 원주각과 같으므로 $\\angle DAC = \\beta$입니다.\n따라서 $\\angle DAB = \\alpha + \\beta$입니다.\n한편 $\\triangle ABD$에서 $\\angle ABD = \\beta$, $\\angle DAB = \\alpha + \\beta$이므로\n$$\\angle ADB = 180^\\circ - (\\alpha + 2\\beta)$$\n입니다.\n$\\overline{DE}$가 $\\angle ADB$의 이등분선이므로 $\\angle ADE = 90^\\circ - \\dfrac{\\alpha}{2} - \\beta$입니다.\n이제 $\\triangle ADE$의 세 내각의 합에서\n$$\\angle AED = 180^\\circ - (\\alpha + \\beta) - \\left(90^\\circ - \\dfrac{\\alpha}{2} - \\beta\\right) = 90^\\circ - \\dfrac{\\alpha}{2}$$\n입니다. $\\angle AED = 62^\\circ$이므로 $90^\\circ - \\dfrac{\\alpha}{2} = 62^\\circ \\implies \\dfrac{\\alpha}{2} = 28^\\circ \\implies \\alpha = 56^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_팔마중_2학기_기말_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 ∠AED 계산을 역전시켜 ∠AED=62°가 주어졌을 때 미지수 β가 소거되며 ∠BAC가 구해지는 심화 서술형 문항",
    "primaryMethod": "∠BAC=α, ∠ABC=β로 두어 ∠AED=90°-α/2임을 유도한 뒤 62°와 등치시켜 α=56°를 구한다.",
    "decisiveStep": "∠AED = 90° - α/2 = 62° => α = 56°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_23"
    },
    "image": "assets/images/22_팔마중_2학기_기말_중3_유사2/q23-problem.svg",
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
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "편차",
      "분산",
      "서술형"
    ],
    "content": "[서술형 3] 다음은 어느 학생이 $6$회에 걸쳐 $100\\,\\mathrm{m}$ 달리기를 한 기록(단위: 초)을 나타낸 것이다. 다음 물음에 대하여 풀이 과정을 자세히 쓰고 답을 구하시오. [4점]<br>$$12,\\; 18,\\; 14,\\; 20,\\; 15,\\; 17$$<br>(1) 이 자료의 평균을 구하고, 각 기록에 대한 편차를 차례대로 구하시오. [2점]<br>(2) 이 자료의 분산을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) 평균: $16$초, 편차: $-4, 2, -2, 4, -1, 1$ / (2) 분산: $7$",
    "solution": "(1) $6$회 기록의 평균은 $\\dfrac{12 + 18 + 14 + 20 + 15 + 17}{6} = \\dfrac{96}{6} = 16$(초)입니다.\n각 변량에서 평균 $16$을 뺀 편차는 차례대로 $-4, 2, -2, 4, -1, 1$입니다.\n(2) 분산은 편차의 제곱의 평균이므로\n$$\\dfrac{(-4)^2 + 2^2 + (-2)^2 + 4^2 + (-1)^2 + 1^2}{6} = \\dfrac{16 + 4 + 4 + 16 + 1 + 1}{6} = \\dfrac{42}{6} = 7$$\n입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6회 달리기 기록 자료에서 평균·편차·분산을 단계별로 서술하는 문항",
    "primaryMethod": "평균 16초와 편차(-4,2,-2,4,-1,1)를 구한 뒤 편차 제곱 평균으로 분산 7을 계산한다.",
    "decisiveStep": "평균 16 => 분산 42/6 = 7",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_24"
    },
    "rpmPrimaryRecordId": "M3-RPM-084",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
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
    "content": "[서술형 4] $4$개의 변량 $a, b, c, d$의 평균이 $0$, 분산이 $5$이고, $2$개의 변량 $e, f$의 평균이 $0$, 분산이 $2$일 때, $6$개의 변량 $a, b, c, d, e, f$의 표준편차를 구하려고 한다. 다음 물음에 답하시오. [6점]<br>(1) $a^2 + b^2 + c^2 + d^2$의 값을 구하시오. [2점]<br>(2) $e^2 + f^2$의 값을 구하시오. [2점]<br>(3) $6$개의 변량 $a, b, c, d, e, f$의 표준편차를 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $20$ / (2) $4$ / (3) $2$",
    "solution": "(1) $a, b, c, d$의 평균이 $0$이므로 각 변량의 편차는 변량 그 자체와 같습니다. 분산이 $5$이므로 $\\dfrac{a^2 + b^2 + c^2 + d^2}{4} = 5$, 즉 $a^2 + b^2 + c^2 + d^2 = 20$입니다.\n(2) 마찬가지로 $e, f$의 평균이 $0$이고 분산이 $2$이므로 $\\dfrac{e^2 + f^2}{2} = 2$, 즉 $e^2 + f^2 = 4$입니다.\n(3) $6$개 변량의 총합은 $0 + 0 = 0$이므로 평균도 $0$입니다. 따라서 $6$개 변량의 분산은 $\\dfrac{20 + 4}{6} = 4$이고, 구하는 표준편차는 $\\sqrt{4} = 2$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집단의 변량 개수를 4개와 2개로 비대칭화하여 전체 표준편차를 구하는 서술형 문항",
    "primaryMethod": "평균 0인 두 집단의 분산에서 제곱합 20과 4를 각각 구한 뒤 전체 분산 24/6=4와 표준편차 2를 구한다.",
    "decisiveStep": "제곱합 20+4=24 => 분산 24/6=4 => 표준편차 2",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_PM_2F_U2_25"
    },
    "rpmPrimaryRecordId": "M3-RPM-085",
    "problemTypeKey": null,
    "templateKey": null
  }
];
