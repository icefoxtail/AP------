window.examTitle = "24_신흥중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2024 신흥중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "24_신흥중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/24_신흥중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "ans_seq": [
    1,
    5,
    3,
    1,
    4,
    2,
    2,
    1,
    4,
    3,
    2,
    5,
    4,
    5,
    1,
    4,
    3,
    5,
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
    "category": "원의 성질 > 원주각과 중심각",
    "tags": [
      "원주각",
      "중심각",
      "일차방정식"
    ],
    "content": "원 $O$ 위의 세 점 $A, B, P$에 대하여 호 $\\overset{\\frown}{AB}$에 대한 원주각이 $\\angle APB = (2x - 10)^\\circ$이고, 같은 호에 대한 중심각이 $\\angle AOB = (3x + 25)^\\circ$일 때, 중심각 $\\angle AOB$의 크기를 구하면? (3점)",
    "choices": [
      "$160^\\circ$",
      "$150^\\circ$",
      "$140^\\circ$",
      "$135^\\circ$",
      "$130^\\circ$"
    ],
    "answer": "①",
    "solution": "한 원에서 같은 호에 대한 중심각의 크기는 원주각의 크기의 $2$배이므로\n$$3x + 25 = 2(2x - 10)$$\n$$3x + 25 = 4x - 20 \\implies x = 45$$\n따라서 구하는 중심각의 크기는 $\\angle AOB = 3 \\times 45^\\circ + 25^\\circ = 160^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각과 중심각의 1:2 관계에 일차식을 결합해 중심각을 구하는 기본 문항",
    "primaryMethod": "중심각 = 2 × 원주각 식 3x+25 = 2(2x-10)에서 x=45를 구해 ∠AOB=160°를 얻는다.",
    "decisiveStep": "3x + 25 = 4x - 20 => x = 45 => ∠AOB = 160°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_기말_중3_유사2/q01-problem.svg",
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
      "원주각",
      "보기판별"
    ],
    "content": "사각형 $ABCD$가 원에 내접하는 경우만을 &lt;보기&gt;에서 있는 대로 고른 것은? (4점)<br>&lt;보기&gt;<br>• ㄱ. 두 대각선 $\\overline{AC}, \\overline{BD}$에 대하여 $\\angle ABD = 38^\\circ$, $\\angle ACD = 38^\\circ$이다.<br>• ㄴ. $\\angle A = 108^\\circ$이고, 꼭짓점 $C$에서의 외각의 크기가 $72^\\circ$이다.<br>• ㄷ. $\\angle B = 84^\\circ$, $\\angle D = 96^\\circ$이다.<br>• ㄹ. $\\angle DAC = 42^\\circ$, $\\angle DBC = 42^\\circ$이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "• ㄱ. 같은 선분 $AD$에 대하여 같은 쪽에 있는 두 각 $\\angle ABD = \\angle ACD = 38^\\circ$이므로 네 점 $A, B, C, D$는 한 원 위에 있습니다. (참)\n• ㄴ. 꼭짓점 $C$에서의 외각이 $72^\\circ$이면 내각 $\\angle BCD = 180^\\circ - 72^\\circ = 108^\\circ$이므로 $\\angle A + \\angle BCD = 108^\\circ + 108^\\circ = 216^\\circ \\neq 180^\\circ$입니다. (거짓)\n• ㄷ. 한 쌍의 대각의 크기의 합이 $\\angle B + \\angle D = 84^\\circ + 96^\\circ = 180^\\circ$이므로 원에 내접합니다. (참)\n• ㄹ. 같은 선분 $DC$에 대하여 같은 쪽에 있는 두 각 $\\angle DAC = \\angle DBC = 42^\\circ$이므로 네 점 $A, B, C, D$는 한 원 위에 있습니다. (참)\n따라서 원에 내접하는 경우는 ㄱ, ㄷ, ㄹ입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원에 내접하는 사각형의 조건(원주각·대각의 합·외각)을 보기 형태로 판별하는 문항",
    "primaryMethod": "같은 현을 보는 원주각 일치(ㄱ, ㄹ)와 대각 합 180°(ㄷ)는 참, 외각=내대각 함정(ㄴ)은 거짓으로 판별한다.",
    "decisiveStep": "ㄱ, ㄷ, ㄹ 참 / ㄴ: 108°+108°≠180° 거짓",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-078",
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
    "layoutTag": "grid",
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
      "비례배분"
    ],
    "content": "원 $O$ 위의 다섯 점 $A, B, C, Q, P$가 시계 반대 방향으로 이 순서대로 놓여 있다. 중심각 $\\angle BOC$와 원주각 $\\angle APB$의 크기의 비가 $5 : 1$이고 $\\angle AQC = 63^\\circ$일 때, 중심각 $\\angle AOB$의 크기를 구하면? (4점)",
    "choices": [
      "$28^\\circ$",
      "$32^\\circ$",
      "$36^\\circ$",
      "$40^\\circ$",
      "$44^\\circ$"
    ],
    "answer": "③",
    "solution": "$\\angle APB = k$라 하면 $\\angle BOC = 5k$이고, 호 $\\overset{\\frown}{AB}$에 대한 중심각은 원주각 $\\angle APB$의 $2$배이므로 $\\angle AOB = 2k$입니다.\n점 $A, B, C$가 시계 반대 방향으로 이 순서대로 놓여 있으므로 작은 호 $\\overset{\\frown}{AC}$에 대한 중심각의 크기는\n$$\\angle AOC = \\angle AOB + \\angle BOC = 2k + 5k = 7k$$\n한편 $\\angle AQC = 63^\\circ$는 호 $\\overset{\\frown}{AC}$에 대한 원주각이므로 $\\angle AOC = 2 \\times 63^\\circ = 126^\\circ$입니다.\n따라서 $7k = 126^\\circ$에서 $k = 18^\\circ$이므로 $\\angle AOB = 2 \\times 18^\\circ = 36^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각과 중심각의 비에서 전체 호의 중심각을 세워 부분 중심각 ∠AOB를 역산하는 문항",
    "primaryMethod": "∠APB=k, ∠AOB=2k, ∠BOC=5k로 두어 ∠AOC=7k=126°에서 k=18°, ∠AOB=36°를 구한다.",
    "decisiveStep": "7k = 126° => k = 18° => ∠AOB = 36°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_기말_중3_유사2/q03-problem.svg",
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
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원에 내접하는 다각형",
    "tags": [
      "내접오각형",
      "원주각",
      "중심각"
    ],
    "content": "원 $O$에 내접하는 오각형 $ABCDE$에서 원의 중심 $O$가 오각형 내부에 있고 $\\angle BAE + \\angle CDE = 224^\\circ$일 때, 호 $\\overset{\\frown}{BC}$에 대한 중심각 $\\angle BOC$의 크기를 구하면? (4점)",
    "choices": [
      "$88^\\circ$",
      "$76^\\circ$",
      "$68^\\circ$",
      "$56^\\circ$",
      "$44^\\circ$"
    ],
    "answer": "①",
    "solution": "$\\angle BAE$는 호 $\\overset{\\frown}{BCDE}$에 대한 원주각이고, $\\angle CDE$는 호 $\\overset{\\frown}{CBAE}$에 대한 원주각입니다.\n호 $\\overset{\\frown}{BCDE}$와 호 $\\overset{\\frown}{CBAE}$의 길이의 합은 원주 전체의 길이에 호 $\\overset{\\frown}{BC}$의 길이를 더한 것과 같으므로, 두 호에 대한 중심각의 합은 $360^\\circ + \\angle BOC$입니다.\n원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로\n$$\\angle BAE + \\angle CDE = \\dfrac{1}{2}(360^\\circ + \\angle BOC) = 180^\\circ + \\dfrac{1}{2}\\angle BOC$$\n$180^\\circ + \\dfrac{1}{2}\\angle BOC = 224^\\circ$에서 $\\dfrac{1}{2}\\angle BOC = 44^\\circ$이므로 $\\angle BOC = 88^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각의 합에서 내접오각형의 공통 호 중심각 ∠BOC를 역추론하는 문항",
    "primaryMethod": "∠BAE+∠CDE = 180° + (1/2)∠BOC = 224°를 풀어 ∠BOC=88°를 구한다.",
    "decisiveStep": "180° + (1/2)∠BOC = 224° => ∠BOC = 88°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_기말_중3_유사2/q04-problem.svg",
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
    "category": "원의 성질 > 반원에 대한 원주각",
    "tags": [
      "지름",
      "호의 중점",
      "원주각"
    ],
    "content": "선분 $AB$가 원 $O$의 지름이고, 점 $D$는 작은 호 $\\overset{\\frown}{BC}$의 중점이다. $\\angle ABC = 54^\\circ$일 때, $\\angle ACD$의 크기를 구하면? (4점)",
    "choices": [
      "$98^\\circ$",
      "$102^\\circ$",
      "$104^\\circ$",
      "$108^\\circ$",
      "$112^\\circ$"
    ],
    "answer": "④",
    "solution": "선분 $AB$가 원 $O$의 지름이므로 지름에 대한 원주각은 $\\angle ACB = 90^\\circ$입니다.\n$\\triangle ABC$에서 $\\angle CAB = 90^\\circ - 54^\\circ = 36^\\circ$입니다.\n점 $D$가 호 $\\overset{\\frown}{BC}$의 중점이므로 $\\overset{\\frown}{BD} = \\overset{\\frown}{DC}$이고, 같은 길이의 호에 대한 원주각의 크기는 같으므로\n$$\\angle DAB = \\angle CAD = \\dfrac{1}{2}\\angle CAB = 18^\\circ$$\n또한 호 $\\overset{\\frown}{BD}$에 대한 원주각이므로 $\\angle BCD = \\angle DAB = 18^\\circ$입니다.\n따라서 $\\angle ACD = \\angle ACB + \\angle BCD = 90^\\circ + 18^\\circ = 108^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름의 원주각 90°와 호의 중점 성질을 결합해 ∠ACD를 구하는 문항",
    "primaryMethod": "∠ACB=90°에서 ∠CAB=36°, 호 중점으로 ∠BCD=∠DAB=18°를 얻어 ∠ACD=108°를 구한다.",
    "decisiveStep": "90° + 18° = 108°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_기말_중3_유사2/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-076",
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
    "layoutTag": "grid",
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
      "중심각",
      "호의 길이"
    ],
    "content": "원 $O$에서 호 $\\overset{\\frown}{AB}$에 대한 원주각의 크기가 $24^\\circ$이고, 호 $\\overset{\\frown}{CD}$에 대한 중심각의 크기가 $108^\\circ$이다. 호 $\\overset{\\frown}{CD}$의 길이가 호 $\\overset{\\frown}{AB}$의 길이보다 $10\\rm\\,cm$ 더 길 때, 호 $\\overset{\\frown}{AB}$의 길이를 구하면? (4점)",
    "choices": [
      "$6\\rm\\,cm$",
      "$8\\rm\\,cm$",
      "$10\\rm\\,cm$",
      "$12\\rm\\,cm$",
      "$18\\rm\\,cm$"
    ],
    "answer": "②",
    "solution": "호 $\\overset{\\frown}{AB}$에 대한 중심각의 크기는 원주각의 크기의 $2$배이므로 $2 \\times 24^\\circ = 48^\\circ$입니다.\n한 원에서 호의 길이는 중심각의 크기에 정비례하므로\n$$\\overset{\\frown}{AB} : \\overset{\\frown}{CD} = 48^\\circ : 108^\\circ = 4 : 9$$\n$\\overset{\\frown}{AB} = 4k$, $\\overset{\\frown}{CD} = 9k$ ($k > 0$)라 하면 길이의 차가 $10\\rm\\,cm$이므로\n$$9k - 4k = 10 \\implies 5k = 10 \\implies k = 2$$\n따라서 호 $\\overset{\\frown}{AB}$의 길이는 $4 \\times 2 = 8\\rm\\,cm$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각과 중심각을 통일한 뒤 호의 길이 차 조건으로 비례배분하는 문항",
    "primaryMethod": "중심각 비 48°:108°=4:9에서 길이 차 5k=10으로 k=2, 호 AB=8cm를 구한다.",
    "decisiveStep": "48° : 108° = 4 : 9 => 5k = 10 => AB = 8",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 접선과 현이 이루는 각",
    "tags": [
      "접선현각",
      "내접사각형",
      "비례배분"
    ],
    "content": "직선 $AT$가 원 $O$ 위의 점 $A$에서의 접선이고, 사각형 $ABCD$가 원 $O$에 내접한다(단, 점 $T$는 직선 $AB$에 대하여 점 $C, D$와 반대쪽에 있다). $\\angle BAT = 38^\\circ$, $\\angle ADC = 110^\\circ$이고 $\\angle CBD : \\angle ABD = 3 : 2$일 때, $\\angle BDC$의 크기를 구하면? (4점)",
    "choices": [
      "$68^\\circ$",
      "$72^\\circ$",
      "$74^\\circ$",
      "$76^\\circ$",
      "$80^\\circ$"
    ],
    "answer": "②",
    "solution": "사각형 $ABCD$가 원에 내접하므로 대각의 크기의 합은 $180^\\circ$입니다. 따라서\n$$\\angle ABC = 180^\\circ - \\angle ADC = 180^\\circ - 110^\\circ = 70^\\circ$$\n$\\angle CBD : \\angle ABD = 3 : 2$이므로\n$$\\angle ABD = 70^\\circ \\times \\dfrac{2}{3+2} = 28^\\circ, \\quad \\angle CBD = 70^\\circ \\times \\dfrac{3}{3+2} = 42^\\circ$$\n직선 $AT$가 접선이므로 접선과 현이 이루는 각의 성질에 의해 호 $\\overset{\\frown}{AB}$에 대한 원주각은 $\\angle ADB = \\angle BAT = 38^\\circ$입니다.\n$\\triangle ABD$의 내각의 합에서 $\\angle BAD = 180^\\circ - (28^\\circ + 38^\\circ) = 114^\\circ$이고, 내접사각형 $ABCD$에서 $\\angle BCD = 180^\\circ - 114^\\circ = 66^\\circ$입니다.\n따라서 $\\triangle BCD$에서 $\\angle BDC = 180^\\circ - (42^\\circ + 66^\\circ) = 72^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형 대각의 보각, 각의 비례배분, 접선과 현이 이루는 각을 연쇄 적용하는 고난도 문항",
    "primaryMethod": "∠ABC=70°를 3:2로 배분하고 접선현각 ∠ADB=38°를 결합해 ∠BCD=66°를 거쳐 ∠BDC=72°를 구한다.",
    "decisiveStep": "∠CBD=42°, ∠BCD=66° => ∠BDC=72°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_기말_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
    "category": "원의 성질 > 접선과 현이 이루는 각",
    "tags": [
      "접선현각",
      "이등변삼각형",
      "특수각삼각비"
    ],
    "content": "점 $D$는 원 $O$ 위의 점 $C$에서의 접선과 지름 $\\overline{AB}$의 연장선(점 $B$ 방향)의 교점이다. $\\angle CAB = 30^\\circ$이고 $\\overline{AD} = 18\\rm\\,cm$일 때, 원 $O$의 둘레의 길이를 구하면? (4점)",
    "choices": [
      "$12\\pi\\rm\\,cm$",
      "$10\\pi\\rm\\,cm$",
      "$9\\pi\\rm\\,cm$",
      "$8\\pi\\rm\\,cm$",
      "$6\\pi\\rm\\,cm$"
    ],
    "answer": "①",
    "solution": "원 $O$의 반지름의 길이를 $r\\rm\\,cm$라 하면 지름 $\\overline{AB} = 2r\\rm\\,cm$입니다.\n$\\overline{AB}$가 지름이므로 $\\angle ACB = 90^\\circ$이고 $\\angle ABC = 60^\\circ$입니다.\n접선 $CD$와 현 $BC$가 이루는 각은 호 $\\overset{\\frown}{BC}$에 대한 원주각과 같으므로 $\\angle BCD = \\angle CAB = 30^\\circ$입니다.\n$\\triangle BCD$에서 $\\angle ABC = 60^\\circ$는 한 외각이므로 $\\angle BDC = 60^\\circ - 30^\\circ = 30^\\circ$이고, 따라서 $\\triangle BCD$는 $\\overline{BC} = \\overline{BD}$인 이등변삼각형입니다.\n직각삼각형 $ABC$에서 $\\angle CAB = 30^\\circ$이므로 $\\overline{BC} = \\overline{AB}\\sin 30^\\circ = 2r \\times \\dfrac{1}{2} = r\\rm\\,cm$입니다.\n$\\overline{AD} = \\overline{AB} + \\overline{BD} = 2r + r = 3r = 18$에서 $r = 6\\rm\\,cm$이므로 원 $O$의 둘레의 길이는 $2\\pi \\times 6 = 12\\pi\\rm\\,cm$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 AD의 길이에서 접선현각·이등변삼각형·30° 직각삼각형으로 반지름과 둘레를 역산하는 문항",
    "primaryMethod": "∠BCD=∠BDC=30°로 BC=BD=r을 얻어 AD=3r=18에서 r=6, 둘레 12π를 구한다.",
    "decisiveStep": "3r = 18 => r = 6 => 둘레 = 12π",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES",
      "CC_TRIG_RATIOS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_기말_중3_유사2/q08-problem.svg",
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
      "원주각",
      "직각삼각형 닮음",
      "지름"
    ],
    "content": "깨진 원 모양의 접시 테두리 위의 세 점 $A, B, C$에 대하여 $\\overline{AC} = 15\\rm\\,cm$, $\\overline{BC} = 8\\rm\\,cm$이고, 원래 접시의 지름의 길이가 $20\\rm\\,cm$일 때, 점 $C$에서 현 $\\overline{AB}$에 내린 수선 $\\overline{CD}$의 길이를 구하면? (5점)",
    "choices": [
      "$4.5\\rm\\,cm$",
      "$5\\rm\\,cm$",
      "$5.5\\rm\\,cm$",
      "$6\\rm\\,cm$",
      "$6.5\\rm\\,cm$"
    ],
    "answer": "④",
    "solution": "원래 접시의 중심을 $O$라 하고 점 $C$를 지나는 지름 $\\overline{CE}$를 그으면 $\\overline{CE} = 20\\rm\\,cm$이고, 지름에 대한 원주각이므로 $\\angle CBE = 90^\\circ$입니다.\n호 $\\overset{\\frown}{BC}$에 대한 원주각의 크기는 같으므로 $\\angle CAD = \\angle CEB$이고, $\\angle ADC = \\angle EBC = 90^\\circ$이므로\n$$\\triangle ADC \\backsim \\triangle EBC \\quad (\\text{AA 닮음})$$\n닮음비에 의해 $\\overline{AC} : \\overline{EC} = \\overline{CD} : \\overline{BC}$이므로\n$$15 : 20 = \\overline{CD} : 8 \\implies 20\\overline{CD} = 120 \\implies \\overline{CD} = 6\\rm\\,cm$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원래 원의 지름이 주어졌을 때 지름 보조선을 그어 AA 닮음으로 수선 CD의 길이를 역산하는 고난도 문항",
    "primaryMethod": "지름 CE=20을 그어 △ADC∽△EBC (AA 닮음)를 세워 15:20=CD:8에서 CD=6을 구한다.",
    "decisiveStep": "15 : 20 = CD : 8 => CD = 6",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_기말_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-076",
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
      "최빈값",
      "미지수 구하기"
    ],
    "content": "다음 $8$개의 자료의 평균과 최빈값이 서로 같을 때, 상수 $A$의 값을 구하면? (4점)<br><div class=\"question-table-wrap\"><table class=\"question-table\"><tbody><tr><td>$9$</td><td>$11$</td><td>$10$</td><td>$9$</td><td>$8$</td><td>$9$</td><td>$12$</td><td>$A$</td></tr></tbody></table></div>",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "주어진 자료에서 $9$가 이미 $3$번 나타나고 나머지 수들은 각각 $1$번씩만 나타나므로, $A$의 값에 관계없이 최빈값은 $9$입니다.\n평균과 최빈값이 서로 같으므로 $8$개 자료의 평균도 $9$입니다.\n$$\\dfrac{9 + 11 + 10 + 9 + 8 + 9 + 12 + A}{8} = 9$$\n$$68 + A = 72 \\implies A = 4$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자료 개수와 최빈값을 바꾼 뒤 평균=최빈값 조건으로 미지수 A를 구하는 문항",
    "primaryMethod": "최빈값이 9로 고정됨을 파악하고 8개 자료의 합 68+A=72에서 A=4를 구한다.",
    "decisiveStep": "68 + A = 72 => A = 4",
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
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 대푯값",
    "tags": [
      "중앙값",
      "자료 추가",
      "순서 추론"
    ],
    "content": "배드민턴 동아리 학생 $6$명의 한 달간 경기 횟수를 작은 값에서부터 차례로 나열할 때, 중앙값은 $12$회이다. 여기에 경기 횟수가 $4$회인 학생 $1$명을 새로 포함한 $7$명의 경기 횟수의 중앙값이 $10$회일 때, 처음 $6$명 중 $3$번째로 적은 학생의 경기 횟수를 구하면? (단, 처음 $6$명의 경기 횟수는 모두 $4$회 이상이다.) (4점)",
    "choices": [
      "$8$회",
      "$10$회",
      "$11$회",
      "$12$회",
      "$14$회"
    ],
    "answer": "②",
    "solution": "처음 $6$명의 경기 횟수를 작은 값부터 차례로 $a_1 \\le a_2 \\le a_3 \\le a_4 \\le a_5 \\le a_6$이라 하면 모두 $4$회 이상이므로 $4 \\le a_1$입니다.\n여기에 $4$회인 학생 $1$명을 추가하여 $7$명의 경기 횟수를 작은 값부터 차례로 나열하면 $4, a_1, a_2, a_3, a_4, a_5, a_6$이 됩니다.\n자료가 $7$개이므로 중앙값은 작은 쪽에서 $4$번째 값인 $a_3$입니다.\n따라서 처음 $6$명 중 $3$번째로 적은 학생의 경기 횟수 $a_3$은 $10$회입니다. (이때 $\\dfrac{a_3+a_4}{2} = 12$에서 $a_4 = 14$로 크기 순서에 모순이 없습니다.)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가장 작은 쪽에 자료가 추가될 때 중앙값 변화로부터 기존 3번째 자료값을 역추론하는 문항",
    "primaryMethod": "최솟값 이하인 4회가 추가되면 7개 자료의 4번째 값이 기존 3번째 값 a3가 됨을 이용해 10회를 구한다.",
    "decisiveStep": "4, a1, a2, a3, ... => 4번째 값 a3 = 10",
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
    "category": "통계 > 대푯값",
    "tags": [
      "평균",
      "중앙값",
      "최빈값"
    ],
    "content": "다음은 볼링 동아리 두 회원 A와 B가 각각 $6$경기씩 치른 점수를 조사하여 나타낸 것이다. 다음 설명 중 옳지 않은 것을 고르면? (4점)<br>• A의 점수: $110, 120, 120, 130, 140, 160$ (단위: 점)<br>• B의 점수: $100, 120, 130, 130, 140, 160$ (단위: 점)",
    "choices": [
      "A와 B의 평균은 서로 같다.",
      "B의 중앙값과 최빈값은 서로 같다.",
      "A의 중앙값은 $125$점이다.",
      "A와 B의 최빈값은 각각 $1$개씩이다.",
      "A의 평균은 최빈값보다 작다."
    ],
    "answer": "⑤",
    "solution": "• A의 점수($110, 120, 120, 130, 140, 160$): 평균 $= \\dfrac{780}{6} = 130$점, 중앙값 $= \\dfrac{120+130}{2} = 125$점, 최빈값 $= 120$점($1$개).\n• B의 점수($100, 120, 130, 130, 140, 160$): 평균 $= \\dfrac{780}{6} = 130$점, 중앙값 $= \\dfrac{130+130}{2} = 130$점, 최빈값 $= 130$점($1$개).\nA의 평균은 $130$점이고 최빈값은 $120$점이므로 A의 평균은 최빈값보다 큽니다.\n따라서 옳지 않은 것은 ⑤입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집단의 평균·중앙값·최빈값을 각각 계산해 대소 및 일치 진술을 판별하는 문항",
    "primaryMethod": "A(평균130, 중앙125, 최빈120)와 B(평균130, 중앙130, 최빈130)를 구해 거짓 진술을 찾는다.",
    "decisiveStep": "A 평균 130 > 최빈값 120",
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
      "편차",
      "산포도"
    ],
    "content": "다음 중 대푯값과 산포도에 대한 설명으로 옳은 것을 고르면? (3점)",
    "choices": [
      "최빈값은 자료에 따라 항상 단 하나만 존재한다.",
      "중앙값은 자료에 매우 큰 극단적인 값이 있으면 크게 변한다.",
      "자료의 모든 변량에 $3$씩 더하면 표준편차도 $3$만큼 커진다.",
      "편차의 절댓값이 클수록 그 변량은 평균에서 멀리 떨어져 있다.",
      "분산은 편차의 총합을 변량의 개수로 나눈 값이다."
    ],
    "answer": "④",
    "solution": "• 최빈값은 자료에 따라 $2$개 이상이거나 없을 수도 있습니다.\n• 극단적인 값에 크게 영향을 받는 것은 평균이며, 중앙값은 극단적인 값의 영향을 거의 받지 않습니다.\n• 자료의 모든 변량에 같은 수를 더하면 평균도 같은 수만큼 커지므로 각 변량의 편차는 변하지 않아 표준편차도 변하지 않습니다.\n• 분산은 편차의 제곱의 평균(편차 제곱의 합을 변량의 개수로 나눈 값)입니다.\n• 편차의 절댓값이 클수록 평균과의 차이가 크므로 변량이 평균에서 멀리 떨어져 있습니다.\n따라서 옳은 것은 ④입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대푯값과 산포도의 개념 오개념을 짚어 옳은 명제를 고르게 하는 문항",
    "primaryMethod": "최빈값 개수, 극단값 영향, 변량 평행이동 시 표준편차 불변, 분산 정의의 오류를 걸러 참 명제를 선택한다.",
    "decisiveStep": "편차의 절댓값이 클수록 평균에서 멀리 떨어져 있다",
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
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "통계 > 산포도",
    "tags": [
      "중앙값",
      "분산",
      "표준편차"
    ],
    "content": "다음 자료는 학생 $6$명이 일주일 동안 줄넘기를 한 횟수를 조사한 것이다. 이 자료의 중앙값이 $8$백 회일 때, 줄넘기 횟수의 표준편차를 구하면? (단, 표준편차는 반올림하여 소수점 아래 첫째 자리까지 구한다.) (5점)<br>(단위: 백 회)<br><div class=\"question-table-wrap\"><table class=\"question-table\"><tbody><tr><td>$5$</td><td>$14$</td><td>$x$</td><td>$7$</td><td>$13$</td><td>$6$</td></tr></tbody></table></div>",
    "choices": [
      "$3.0$백 회",
      "$3.1$백 회",
      "$3.2$백 회",
      "$3.3$백 회",
      "$3.4$백 회"
    ],
    "answer": "⑤",
    "solution": "$x$를 제외한 $5$개의 자료를 작은 값부터 나열하면 $5, 6, 7, 13, 14$입니다.\n$6$개 자료의 중앙값이 $8$이 되려면 가운데 두 수 $7$과 $x$의 평균이 $8$이어야 하므로\n$$\\dfrac{7 + x}{2} = 8 \\implies x = 9$$\n($7 \\le 9 \\le 13$이므로 조건을 만족합니다.)\n$6$개의 자료 $5, 6, 7, 9, 13, 14$의 평균은\n$$\\dfrac{5 + 6 + 7 + 9 + 13 + 14}{6} = \\dfrac{54}{6} = 9$$\n편차는 $-4, -3, -2, 0, 4, 5$이므로 분산은\n$$\\dfrac{(-4)^2 + (-3)^2 + (-2)^2 + 0^2 + 4^2 + 5^2}{6} = \\dfrac{70}{6} = \\dfrac{35}{3}$$\n표준편차는 $\\sqrt{\\dfrac{35}{3}} \\approx \\sqrt{11.67} \\approx 3.415\\cdots$이므로 반올림하여 소수점 아래 첫째 자리까지 구하면 $3.4$백 회입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 자료의 중앙값에서 미지수 x=9를 확정한 뒤 분산과 표준편차를 근삿값으로 구하는 문항",
    "primaryMethod": "(7+x)/2=8에서 x=9, 평균 9, 분산 35/3을 구하고 3.4^2=11.56, 3.45^2=11.9025 비교로 3.4를 얻는다.",
    "decisiveStep": "x = 9, 분산 = 35/3 => 표준편차 ≈ 3.4",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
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
    "category": "통계 > 산포도",
    "tags": [
      "분산",
      "이차방정식",
      "미지 변량"
    ],
    "content": "$5$개의 변량 $6, 9, 11, x, 14-x$의 분산이 $6.8$일 때, 이를 만족시키는 모든 실수 $x$의 값의 곱을 구하면? (4점)",
    "choices": [
      "$40$",
      "$36$",
      "$24$",
      "$20$",
      "$14$"
    ],
    "answer": "①",
    "solution": "$5$개의 변량의 합은 $6 + 9 + 11 + x + (14 - x) = 40$이므로 평균은 $\\dfrac{40}{5} = 8$입니다.\n각 변량의 편차는 $-2, 1, 3, x-8, 6-x$이고, 분산이 $6.8$이므로 편차의 제곱의 합은 $5 \\times 6.8 = 34$입니다.\n$$(-2)^2 + 1^2 + 3^2 + (x-8)^2 + (6-x)^2 = 34$$\n$$14 + (x^2 - 16x + 64) + (x^2 - 12x + 36) = 34$$\n$$2x^2 - 28x + 80 = 0 \\implies x^2 - 14x + 40 = 0$$\n$$(x - 4)(x - 10) = 0 \\implies x = 4 \\text{ 또는 } x = 10$$\n따라서 만족시키는 모든 실수 $x$의 값의 곱은 $4 \\times 10 = 40$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 미지 변량을 포함한 자료의 분산 식을 이차방정식으로 풀어 두 해의 곱을 구하는 문항",
    "primaryMethod": "평균 8을 먼저 고정하고 편차 제곱합 34에서 이차방정식 x^2-14x+40=0을 풀어 두 해의 곱 40을 얻는다.",
    "decisiveStep": "x^2 - 14x + 40 = 0 => 4 × 10 = 40",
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
    "category": "통계 > 산포도",
    "tags": [
      "전체 분산",
      "표준편차",
      "가중평균"
    ],
    "content": "어느 중학교 $3$학년 A반 $24$명과 B반 $16$명의 수학 수행평가 점수의 평균은 서로 같다. A반 점수의 분산이 $45$이고, A반과 B반을 합친 전체 $40$명 점수의 분산이 $51$일 때, B반 점수의 표준편차를 구하면? (4점)",
    "choices": [
      "$4\\sqrt{15}$",
      "$3\\sqrt{15}$",
      "$10$",
      "$2\\sqrt{15}$",
      "$\\sqrt{15}$"
    ],
    "answer": "④",
    "solution": "A반과 B반의 평균이 서로 같으므로 전체 $40$명의 평균도 두 반의 평균과 같습니다.\nB반 점수의 분산을 $V$라 하면 전체 학생의 편차의 제곱의 합은 각 반의 편차의 제곱의 합의 합과 같으므로\n$$24 \\times 45 + 16 \\times V = 40 \\times 51$$\n$$1080 + 16V = 2040 \\implies 16V = 960 \\implies V = 60$$\n따라서 B반 점수의 표준편차는 $\\sqrt{60} = 2\\sqrt{15}$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균이 같은 두 집단의 전체 분산에서 한 집단의 분산과 표준편차를 역산하는 문항",
    "primaryMethod": "24×45 + 16V = 40×51에서 B반 분산 V=60을 얻고 제곱근으로 표준편차 2√15를 구한다.",
    "decisiveStep": "16V = 960 => V = 60 => √60 = 2√15",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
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
    "layoutTag": "grid",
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
      "음의 상관관계",
      "실생활 해석"
    ],
    "content": "다음 그림은 두 변량 $x, y$ 사이의 산점도에서 점들이 전체적으로 왼쪽 위에서 오른쪽 아래로 향하는 직선 주위에 띠 모양으로 모여 있는 것을 나타낸 것이다. 이와 같은 상관관계를 갖는 두 변량의 짝으로 가장 적절한 것을 고르면? (4점) (그림은 분포의 경향을 나타낸 개략도이다.)",
    "choices": [
      "사람의 키와 몸무게",
      "여름철 기온과 아이스크림 판매량",
      "산의 높이와 그 지점의 기온",
      "시력과 수학 시험 성적",
      "공부 시간과 시험 성적"
    ],
    "answer": "③",
    "solution": "점들이 왼쪽 위에서 오른쪽 아래로 향하는 띠 모양으로 분포하므로 $x$가 증가할수록 $y$는 대체로 감소하는 음의 상관관계를 나타냅니다.\n• 키와 몸무게, 기온과 아이스크림 판매량, 공부 시간과 시험 성적은 대체로 양의 상관관계입니다.\n• 시력과 수학 시험 성적 사이에는 상관관계가 없습니다.\n• 산의 높이가 높아질수록 그 지점의 기온은 대체로 내려가므로 음의 상관관계입니다.\n따라서 정답은 ③입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_기말_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우하향 산점도를 음의 상관관계로 읽고 대응하는 실생활 변량을 고르는 문항",
    "primaryMethod": "우하향 띠 모양이 음의 상관관계임을 파악해 고도와 기온의 관계를 선택한다.",
    "decisiveStep": "음의 상관관계 => 산의 높이와 그 지점의 기온",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_기말_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-091",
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
    "category": "통계 > 상관관계",
    "tags": [
      "상관관계",
      "산점도 해석",
      "개념 판별"
    ],
    "content": "두 변량 $x, y$의 산점도와 상관관계에 대한 설명 중 옳지 않은 것을 고르면? (3점)",
    "choices": [
      "$x$의 값이 증가함에 따라 $y$의 값도 대체로 증가하면 양의 상관관계가 있다.",
      "점들이 오른쪽 위로 향하는 직선 가까이에 좁은 띠 모양으로 모일수록 양의 상관관계가 강하다.",
      "점들이 전체적으로 오른쪽 아래로 향하는 띠 모양이면 음의 상관관계가 있다.",
      "두 변량 사이에 양의 상관관계가 있어도 $x$가 커질 때 $y$가 작아지는 자료가 있을 수 있다.",
      "산점도에서 점들이 오른쪽 아래로 향하는 띠 모양이면 $x$와 $y$ 사이에는 상관관계가 없다."
    ],
    "answer": "⑤",
    "solution": "산점도에서 점들이 오른쪽 아래(왼쪽 위에서 오른쪽 아래)로 향하는 띠 모양으로 분포하면 $x$가 증가할 때 $y$는 대체로 감소하므로 음의 상관관계가 있습니다.\n따라서 상관관계가 없다고 설명한 ⑤는 옳지 않습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산점도 형태별 상관관계의 성질과 예외에 관한 개념 판별 문항",
    "primaryMethod": "우하향 띠 모양이 음의 상관관계임을 근거로 무상관이라 한 거짓 선지를 골라낸다.",
    "decisiveStep": "우하향 띠 모양 = 음의 상관관계",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-090",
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
      "백분율",
      "조건부 평균"
    ],
    "content": "다음은 학생 $20$명의 $1$차 지필평가 점수($x$점)와 $2$차 지필평가 점수($y$점)를 조사하여 나타낸 산점도의 모든 점의 좌표 $(x, y)$이다. 같은 좌표도 학생 수만큼 반복하여 표시하였다. 다음 설명 중 옳지 않은 것을 고르면? (4점)<br>$(50, 50), (50, 60), (50, 70), (60, 50)$<br>$(60, 60), (60, 60), (60, 70), (60, 80)$<br>$(70, 50), (70, 60), (70, 70), (70, 70)$<br>$(70, 80), (70, 90), (80, 70), (80, 80)$<br>$(80, 90), (90, 70), (90, 80), (90, 90)$",
    "choices": [
      "$1$차 점수와 $2$차 점수 사이에는 양의 상관관계가 있다.",
      "$1$차 점수와 $2$차 점수가 같은 학생 수는 $7$명이다.",
      "$1$차와 $2$차 점수가 모두 $80$점 미만인 학생은 전체의 $65\\%$이다.",
      "$1$차보다 $2$차 점수가 더 높은 학생은 전체의 $35\\%$이다.",
      "$1$차 점수가 $80$점 이상인 학생의 $2$차 점수 평균은 $80$점이다."
    ],
    "answer": "③",
    "solution": "• $1$차 점수가 높아질수록 $2$차 점수도 대체로 높아지므로 양의 상관관계가 있습니다. (참)\n• $x = y$인 점은 $(50, 50), (60, 60)$ $2$명, $(70, 70)$ $2$명, $(80, 80), (90, 90)$으로 모두 $7$명입니다. (참)\n• $y > x$인 점은 $(50, 60), (50, 70), (60, 70), (60, 80), (70, 80), (70, 90), (80, 90)$으로 $7$명이므로 $\\dfrac{7}{20} \\times 100 = 35\\%$입니다. (참)\n• $x \\ge 80$인 학생은 $(80, 70), (80, 80), (80, 90), (90, 70), (90, 80), (90, 90)$의 $6$명이고, $2$차 점수의 평균은 $\\dfrac{70+80+90+70+80+90}{6} = \\dfrac{480}{6} = 80$점입니다. (참)\n• 두 점수가 모두 $80$점 미만인 학생은 1차 점수가 $50$점인 학생 중 $3$명, $60$점인 학생 중 $4$명, $70$점인 학생 중 $4$명입니다. 따라서 총 $11$명으로 전체의 $\\dfrac{11}{20}\\times100=55\\%$입니다. 따라서 ③이 옳지 않습니다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "점수 순서쌍 전부를 본문에 제시하였다."
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "순서쌍을 직접 비교하였다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "20개 산점도 자료에서 y=x, y>x, 조건부 평균, 80점 미만 비율을 정밀하게 세어 판정하는 문항",
    "primaryMethod": "x<80, y<80을 만족하는 점 11개를 세어 55%임을 확인하고 65% 선지를 거짓으로 고른다.",
    "decisiveStep": "11/20 = 55% ≠ 65%",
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
      "평균 조건",
      "비율"
    ],
    "content": "다음은 미술 실기 점수($x$점, $10$점 만점)와 필기 점수($y$점, $10$점 만점) 평가에 응시한 $16$명의 점수를 순서쌍으로 나타낸 것이다. 실기 점수와 필기 점수의 평균이 $7.5$점 이상인 학생의 비율을 구하면? (4점)<br>$(4, 5), (5, 6), (5, 7), (6, 6)$<br>$(6, 7), (6, 8), (6, 9), (7, 6)$<br>$(7, 7), (7, 8), (8, 5), (8, 6)$<br>$(8, 8), (9, 7), (9, 9), (10, 8)$",
    "choices": [
      "$\\dfrac{5}{16}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{7}{16}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{9}{16}$"
    ],
    "answer": "②",
    "solution": "실기 점수와 필기 점수의 평균이 $7.5$점 이상이려면 두 점수의 합이 $x + y \\ge 7.5 \\times 2 = 15$이어야 합니다.\n주어진 $16$개의 점 중에서 $x + y \\ge 15$를 만족시키는 점은\n$$(6, 9),\\ (7, 8),\\ (8, 8),\\ (9, 7),\\ (9, 9),\\ (10, 8)$$\n으로 모두 $6$명입니다.\n따라서 구하는 학생의 비율은 $\\dfrac{6}{16} = \\dfrac{3}{8}$입니다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "점수 순서쌍 전부를 본문에 제시하였다."
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "순서쌍을 직접 비교하였다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균 7.5점 이상 조건을 x+y≥15로 바꾸어 해당하는 점의 비율을 구하는 문항",
    "primaryMethod": "평균 ≥ 7.5를 x+y ≥ 15로 변환해 6개 점을 찾고 전체 16명으로 나누어 3/8을 구한다.",
    "decisiveStep": "x+y ≥ 15 인 점 6개 => 6/16 = 3/8",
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
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "TRIG_RATIO_APPLICATION",
    "category": "삼각비의 활용 > 삼각형의 넓이",
    "tags": [
      "호의 길이 비",
      "삼각비",
      "서술형"
    ],
    "content": "서술형1. 반지름의 길이가 $r$인 원 $O$ 위의 세 점 $A, B, C$가 $\\overset{\\frown}{AB} : \\overset{\\frown}{BC} : \\overset{\\frown}{CA} = 5 : 4 : 3$을 만족시킨다. $\\triangle ABC$의 넓이가 $27 + 9\\sqrt{3}$일 때, 원 $O$의 반지름의 길이 $r$을 구하는 과정과 답을 쓰시오. (5점)",
    "choices": [],
    "answer": "$6$",
    "solution": "원 $O$의 중심에서 각 호에 대한 중심각의 크기를 호의 길이 비 $5 : 4 : 3$으로 비례배분하면\n$$\\angle AOB = 360^\\circ \\times \\dfrac{5}{12} = 150^\\circ, \\quad \\angle BOC = 360^\\circ \\times \\dfrac{4}{12} = 120^\\circ, \\quad \\angle COA = 360^\\circ \\times \\dfrac{3}{12} = 90^\\circ$$\n$\\triangle ABC$의 넓이는 세 삼각형 $\\triangle AOB$, $\\triangle BOC$, $\\triangle COA$의 넓이의 합과 같습니다.\n• $\\triangle AOB = \\dfrac{1}{2} r^2 \\sin(180^\\circ - 150^\\circ) = \\dfrac{1}{2} r^2 \\sin 30^\\circ = \\dfrac{1}{4} r^2$\n• $\\triangle BOC = \\dfrac{1}{2} r^2 \\sin(180^\\circ - 120^\\circ) = \\dfrac{1}{2} r^2 \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{4} r^2$\n• $\\triangle COA = \\dfrac{1}{2} r^2 = \\dfrac{2}{4} r^2$\n따라서 $\\triangle ABC$의 넓이는\n$$\\left(\\dfrac{1}{4} + \\dfrac{\\sqrt{3}}{4} + \\dfrac{2}{4}\\right) r^2 = \\dfrac{3 + \\sqrt{3}}{4} r^2 = 27 + 9\\sqrt{3} = 9(3 + \\sqrt{3})$$\n$\\dfrac{r^2}{4} = 9$에서 $r^2 = 36$이고 $r > 0$이므로 $r = 6$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 비와 삼각형 넓이로부터 삼각비를 이용해 원의 반지름 r을 역산하는 고난도 서술형",
    "primaryMethod": "세 중심각 150°, 120°, 90°에 대한 세 삼각형 넓이의 합 (3+√3)r^2/4 = 27+9√3을 풀어 r=6을 구한다.",
    "decisiveStep": "(3+√3)r^2 / 4 = 9(3+√3) => r = 6",
    "crossConceptKeys": [
      "CC_TRIG_RATIOS",
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RATIO_GIVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_기말_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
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
    "category": "원의 성질 > 원의 접선과 원주각",
    "tags": [
      "두 접선",
      "원주각",
      "서술형"
    ],
    "content": "서술형2. 점 $A$에서 원 $O$에 그은 두 접선의 접점을 각각 $B, C$라고 하자. $\\angle BAC = 64^\\circ$이고, 원 $O$ 위의 점 $D$가 중심 $O$에 대하여 점 $A$와 반대쪽 호(큰 호 $\\overset{\\frown}{BC}$) 위에 있을 때, $\\angle BDC$의 크기를 구하는 과정과 답을 쓰시오. (5점)",
    "choices": [],
    "answer": "$58^\\circ$",
    "solution": "원의 접선은 접점을 지나는 반지름과 수직이므로 $\\angle ABO = \\angle ACO = 90^\\circ$입니다.\n사각형 $ABOC$의 내각의 크기의 합은 $360^\\circ$이므로\n$$\\angle BOC = 360^\\circ - (90^\\circ + 90^\\circ + 64^\\circ) = 116^\\circ$$\n점 $D$가 큰 호 $\\overset{\\frown}{BC}$ 위에 있으므로 $\\angle BDC$는 작은 호 $\\overset{\\frown}{BC}$에 대한 원주각입니다.\n따라서 $\\angle BDC = \\dfrac{1}{2}\\angle BOC = \\dfrac{1}{2} \\times 116^\\circ = 58^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선의 끼인각에서 중심각을 구한 뒤 원주각 ∠BDC를 구하는 서술형",
    "primaryMethod": "사각형 ABOC에서 ∠BOC=180°-64°=116°를 구하고 절반을 취해 ∠BDC=58°를 얻는다.",
    "decisiveStep": "∠BOC = 116° => ∠BDC = 58°",
    "crossConceptKeys": [
      "CC_CIRCLE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_기말_중3_유사2/q22-problem.svg",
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
    "category": "통계 > 대푯값",
    "tags": [
      "평균",
      "중앙값",
      "최빈값",
      "서술형"
    ],
    "content": "서술형3. 평균, 중앙값, 최빈값 중에서 다음 각 자료의 특징을 가장 잘 나타낼 수 있는 대푯값을 선택하여 구하고, 그 대푯값으로 선택한 이유를 작성하시오. (6점)<br>(1) 학생 $10$명이 한 달 동안 관람한 영화 편수 (단위: 편)<br><div class=\"question-table-wrap\"><table class=\"question-table\"><tbody><tr><td>$1$</td><td>$2$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$25$</td></tr></tbody></table></div><br>(2) 어느 가게에서 하루 동안 판매한 티셔츠 $10$벌의 치수 (단위: 호)<br><div class=\"question-table-wrap\"><table class=\"question-table\"><tbody><tr><td>$90$</td><td>$95$</td><td>$95$</td><td>$100$</td><td>$100$</td><td>$100$</td><td>$100$</td><td>$100$</td><td>$105$</td><td>$110$</td></tr></tbody></table></div><br>(3) 학생 $10$명의 $100\\rm\\,m$ 달리기 기록 (단위: 초)<br><div class=\"question-table-wrap\"><table class=\"question-table\"><tbody><tr><td>$14$</td><td>$15$</td><td>$16$</td><td>$15$</td><td>$17$</td><td>$13$</td><td>$14$</td><td>$16$</td><td>$15$</td><td>$15$</td></tr></tbody></table></div>",
    "choices": [],
    "answer": "(1) 중앙값 $4$편 / (2) 최빈값 $100$호 / (3) 평균 $15$초",
    "solution": "(1) 자료에 $25$편이라는 매우 큰 극단적인 값이 포함되어 있어 평균은 자료 전체의 중심 경향을 잘 나타내지 못하므로 **중앙값**이 가장 적절합니다. 작은 값부터 나열할 때 $5$번째와 $6$번째 값이 모두 $4$이므로 중앙값은 $\\dfrac{4+4}{2} = 4$편입니다.\n(2) 가장 수요가 많은 치수를 파악하는 것이 목적이므로 **최빈값**이 가장 적절합니다. $100$호가 $5$번으로 가장 많이 판매되었으므로 최빈값은 $100$호입니다.\n(3) 극단적인 값이 없이 자료가 고르게 분포하고 있으므로 **평균**이 가장 적절합니다. 평균은 $\\dfrac{14+15+16+15+17+13+14+16+15+15}{10} = \\dfrac{150}{10} = 15$초입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극단값 유무와 자료 목적에 따라 중앙값·최빈값·평균을 각각 선택해 계산하고 근거를 서술하는 문항",
    "primaryMethod": "(1) 극단값 25로 중앙값 4편, (2) 가장 많이 팔린 치수로 최빈값 100호, (3) 고른 분포로 평균 15초를 선택·서술한다.",
    "decisiveStep": "(1) 중앙값 4편, (2) 최빈값 100호, (3) 평균 15초",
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
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "통계 > 상관관계",
    "tags": [
      "산점도",
      "상관관계",
      "서술형"
    ],
    "content": "서술형4. 다음은 학생 $40$명의 일주일 운동 시간(가로축)과 체력 측정 점수(세로축)를 조사하여 나타낸 산점도에 대한 설명이다. 점들은 전체적으로 왼쪽 아래에서 오른쪽 위로 향하는 띠 모양을 이루고 있고, 점 $P$는 운동 시간은 많은 편이지만 체력 측정 점수는 낮은 위치에 있으며, 점 $Q$는 운동 시간과 체력 측정 점수가 모두 가장 높은 위치에 있다.<br>&lt;보기&gt;<br>• ㄱ. 운동 시간과 체력 측정 점수 사이에는 양의 상관관계가 있다.<br>• ㄴ. 운동 시간이 길수록 대체로 체력 측정 점수는 낮아진다.<br>• ㄷ. 점 $P$에 해당하는 학생은 운동 시간에 비해 체력 측정 점수가 높은 편이다.<br>(1) &lt;보기&gt;에서 옳지 않은 설명을 모두 고르고, 각각 바르게 고쳐 쓰시오.<br>(2) 점 $Q$에 해당하는 학생의 운동 시간과 체력 측정 점수를 산점도에서 해석하여 서술하시오. (5점) (그림은 서술된 경향을 나타낸 개략도이다.)",
    "choices": [],
    "answer": "(1) ㄴ, ㄷ / ㄴ. 운동 시간이 길수록 대체로 체력 측정 점수는 높아진다. ㄷ. 점 P에 해당하는 학생은 운동 시간에 비해 체력 측정 점수가 낮은 편이다. / (2) 운동 시간도 많고 체력 측정 점수도 높은 편이다.",
    "solution": "(1) 점들이 왼쪽 아래에서 오른쪽 위로 향하는 띠 모양으로 분포하므로 양의 상관관계가 있습니다. 따라서 옳지 않은 것은 **ㄴ, ㄷ**입니다.\n• ㄴ: 운동 시간이 길수록 대체로 체력 측정 점수는 **높아집니다**.\n• ㄷ: 점 $P$에 해당하는 학생은 운동 시간에 비해 체력 측정 점수가 **낮은 편**입니다.\n(2) 점 $Q$는 가로축과 세로축의 값이 모두 큰 위치에 있으므로, 일주일 운동 시간도 많고 체력 측정 점수도 높은 편입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "24_신흥중_2학기_기말_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우상향 산점도의 상관관계 방향과 개별 점 P, Q의 상대 위치를 해석해 서술하는 문항",
    "primaryMethod": "우상향 경향으로 양의 상관관계를 확인해 ㄴ·ㄷ을 고치고, 점 Q의 두 변량 위치를 서술한다.",
    "decisiveStep": "(1) ㄴ, ㄷ 수정 (2) 운동 시간·체력 점수 모두 높음",
    "crossConceptKeys": [
      "CC_STATISTICS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/24_신흥중_2학기_기말_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-091",
    "problemTypeKey": null,
    "templateKey": null
  }
];
